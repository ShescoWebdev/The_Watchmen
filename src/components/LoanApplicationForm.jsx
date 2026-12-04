import { useState } from 'react'
import { Send, Check } from 'lucide-react'
import ApprovalStatus from './ApprovalStatus'

const INTEREST_PERCENT = 20
const MIN_LOAN = 500

// Cycle months for payout choice
const payoutMonths = [
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
].map((month) => `${month} 2026`)

// Approval slots, filled on approval page
const pendingSlots = ['Member 1', 'Member 2', 'Member 3', 'President (Final Approval)'].map(
  (role) => ({ role }),
)

// Fields in on-screen order
const fieldOrder = [
  'name',
  'amount',
  'payoutMonth',
  'purpose',
  'repaymentPlan',
  'repaymentDate',
  'signature',
  'witness',
]

const today = () => new Date().toLocaleDateString('en-CA')
const naira = (n) => `₦${n.toLocaleString('en-NG', { maximumFractionDigits: 2 })}`
const round2 = (n) => Math.round(n * 100) / 100
const normalize = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase()
const longDate = (iso) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

const emptyForm = () => ({
  date: today(),
  name: '',
  amount: '',
  payoutMonth: '',
  purpose: '',
  repaymentPlan: '',
  repaymentDate: '',
  signature: '',
  witness: '',
})

// Shared input styling
const baseInput =
  'w-full rounded-lg border px-3 py-2.5 placeholder:text-slate-400 focus:outline-none focus:ring-2'
const inputClass = (error) =>
  `${baseInput} bg-white text-slate-900 ${
    error
      ? 'border-rose-400 focus:ring-rose-200'
      : 'border-slate-300 focus:border-sky-500 focus:ring-sky-200'
  }`
const readOnlyClass = `${baseInput} cursor-not-allowed border-slate-200 bg-slate-100 text-slate-500`
const cardClass = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8'
const headingClass = 'text-sm font-bold uppercase tracking-widest text-slate-500'

function validate(v) {
  const errors = {}
  const amount = Number(v.amount)

  if (!v.name.trim()) errors.name = 'Enter your full name'

  if (!v.amount) {
    errors.amount = 'Enter the amount you need'
  } else if (!Number.isInteger(amount) || amount < MIN_LOAN) {
    errors.amount = `Enter a whole amount of ${naira(MIN_LOAN)} or more`
  }

  if (!v.payoutMonth) errors.payoutMonth = 'Select your expected payout month'
  if (!v.purpose.trim()) errors.purpose = 'State the purpose of the loan'
  if (!v.repaymentPlan.trim()) errors.repaymentPlan = 'Describe how you will repay'

  if (!v.repaymentDate) {
    errors.repaymentDate = 'Choose a repayment date'
  } else if (v.repaymentDate < v.date) {
    errors.repaymentDate = 'Repayment date cannot be in the past'
  }

  if (!v.signature.trim()) {
    errors.signature = 'Type your full name to sign'
  } else if (normalize(v.signature) !== normalize(v.name)) {
    errors.signature = 'Signature must match the applicant name'
  }

  if (!v.witness.trim()) errors.witness = 'Enter your witness’s name'

  return errors
}

// Label, input slot and error text
function Field({ label, htmlFor, error, hint, children }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="text-xs font-semibold uppercase tracking-widest text-slate-500"
      >
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint && !error && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
      {error && (
        <p role="alert" className="mt-1 text-sm text-rose-600">
          {error}
        </p>
      )}
    </div>
  )
}

// Underlined blank in agreement
function Blank({ text }) {
  return (
    <span className="mx-1 inline-block min-w-24 border-b-2 border-slate-300 px-1 text-center font-semibold text-slate-900">
      {text || '\u00A0'}
    </span>
  )
}

export default function LoanApplicationForm({ onSubmit }) {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [view, setView] = useState('form')

  const amount = Number(values.amount)
  const hasAmount = values.amount !== '' && Number.isFinite(amount) && amount > 0
  const interest = hasAmount ? round2((amount * INTEREST_PERCENT) / 100) : 0
  const total = hasAmount ? round2(amount + interest) : 0
  const show = (n) => (hasAmount ? naira(n) : '—')

  // Switch screen, return to top
  const goTo = (next) => {
    setView(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)

    const first = fieldOrder.find((key) => found[key])
    if (first) {
      document.getElementById(first)?.focus()
      return
    }

    // For Backend hookup
    onSubmit?.({ ...values, amount, interest, total })
    goTo('done')
  }

  const startNew = () => {
    setValues(emptyForm())
    setErrors({})
    goTo('form')
  }

  if (view === 'done') {
    // To show confirmation and next steps
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-sky-200 bg-white p-8 text-center shadow-sm">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-600">
          <Check size={28} />
        </span>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900">Application complete</h2>
        <p className="mt-2 text-slate-600">
          {values.name}, your request for {naira(amount)} (total repayment {naira(total)}) is
          filled in and signed.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => goTo('status')}
            className="cursor-pointer rounded-full bg-sky-500 px-6 py-2.5 font-semibold text-slate-900 transition hover:bg-sky-400"
          >
            View approval status
          </button>
          <button
            type="button"
            onClick={startNew}
            className="cursor-pointer rounded-full border border-slate-300 px-6 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Start a new application
          </button>
        </div>
      </div>
    )
  }

  if (view === 'status') {
    // To show approval status and summary of loan details
    const received = pendingSlots.filter((slot) => slot.status === 'approved').length
    const allApproved = received === pendingSlots.length
    const summary = [
      ['Applicant', values.name.trim()],
      ['Amount Requested', naira(amount)],
      [`Interest (${INTEREST_PERCENT}%)`, naira(interest)],
      ['Total Repayment', naira(total)],
      ['Expected Payout Month', values.payoutMonth],
      ['Proposed Repayment Date', longDate(values.repaymentDate)],
    ]

    // Loan summary and approval status
    return (
      <div className="mx-auto max-w-3xl space-y-8">
        <section className={cardClass}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className={headingClass}>Application Status</h2>
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${
                allApproved ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
              }`}
            >
              {allApproved ? 'Approved' : 'Pending'}
            </span>
          </div>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            {summary.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  {label}
                </dt>
                <dd className="mt-1 font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={cardClass}>
          <h2 className={headingClass}>Approval Signatures</h2>
          <p className="mt-1 text-sm text-slate-500">
            {received} of {pendingSlots.length} approvals received. Requires 3 out of 8 members,
            then the President’s final approval.
          </p>
          <div className="mt-4">
            <ApprovalStatus slots={pendingSlots} />
          </div>
        </section>

        <button
          type="button"
          onClick={() => goTo('done')}
          className="cursor-pointer rounded-full border border-slate-300 px-6 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Back
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-3xl space-y-8">
      {/* Applicant details */}
      <section className={cardClass}>
        <h2 className={headingClass}>Applicant</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Date" htmlFor="date">
            <input
              id="date"
              name="date"
              value={longDate(values.date)}
              readOnly
              className={readOnlyClass}
            />
          </Field>
          <Field label="Applicant Name" htmlFor="name" error={errors.name}>
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={update}
              autoComplete="name"
              placeholder="Full name"
              className={inputClass(errors.name)}
            />
          </Field>
        </div>
      </section>

      {/* Loan details and live calculation */}
      <section className={cardClass}>
        <h2 className={headingClass}>Loan Details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field
            label="Amount Requested"
            htmlFor="amount"
            error={errors.amount}
            hint={`Minimum ${naira(MIN_LOAN)}. Approval depends on what the purse can spare.`}
          >
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              >
                ₦
              </span>
              <input
                id="amount"
                name="amount"
                type="number"
                inputMode="numeric"
                min={MIN_LOAN}
                step="1"
                value={values.amount}
                onChange={update}
                placeholder="0"
                className={`${inputClass(errors.amount)} pl-8`}
              />
            </div>
          </Field>

          <Field label="Expected Payout Month" htmlFor="payoutMonth" error={errors.payoutMonth}>
            <select
              id="payoutMonth"
              name="payoutMonth"
              value={values.payoutMonth}
              onChange={update}
              className={inputClass(errors.payoutMonth)}
            >
              <option value="">Select month</option>
              {payoutMonths.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
          </Field>

          <div className="sm:col-span-2">
            <Field label="Purpose" htmlFor="purpose" error={errors.purpose}>
              <textarea
                id="purpose"
                name="purpose"
                rows={3}
                value={values.purpose}
                onChange={update}
                placeholder="What is the loan for?"
                className={inputClass(errors.purpose)}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field label="Repayment Plan" htmlFor="repaymentPlan" error={errors.repaymentPlan}>
              <textarea
                id="repaymentPlan"
                name="repaymentPlan"
                rows={3}
                value={values.repaymentPlan}
                onChange={update}
                placeholder="How will you pay it back?"
                className={inputClass(errors.repaymentPlan)}
              />
            </Field>
          </div>

          <Field
            label="Proposed Repayment Date"
            htmlFor="repaymentDate"
            error={errors.repaymentDate}
          >
            <input
              id="repaymentDate"
              name="repaymentDate"
              type="date"
              min={values.date}
              value={values.repaymentDate}
              onChange={update}
              className={inputClass(errors.repaymentDate)}
            />
          </Field>
        </div>

        {/* Live interest and total */}
        <div className="mt-6 grid gap-4 rounded-xl bg-slate-900 p-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Interest ({INTEREST_PERCENT}%)
            </p>
            <p className="mt-1 text-2xl font-extrabold text-white">{show(interest)}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Total Repayment
            </p>
            <p className="mt-1 text-2xl font-extrabold text-sky-400">{show(total)}</p>
          </div>
        </div>
      </section>

      {/* Agreement, signature and witness */}
      <section className={cardClass}>
        <h2 className={headingClass}>Loan Agreement</h2>
        <p className="mt-5 leading-9 text-slate-700">
          I,
          <Blank text={values.name.trim()} />, agree to borrow
          <Blank text={hasAmount ? naira(amount) : ''} />
          with {INTEREST_PERCENT}% interest (<Blank text={hasAmount ? naira(interest) : ''} />)
          totaling
          <Blank text={hasAmount ? naira(total) : ''} />
          to be repaid in full by
          <Blank text={longDate(values.repaymentDate)} />. I understand failure to repay will
          result in forfeiture of my future payout and possible legal action.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field
            label="Signature"
            htmlFor="signature"
            error={errors.signature}
            hint={`Type your full name. Signed ${longDate(values.date)}.`}
          >
            <input
              id="signature"
              name="signature"
              value={values.signature}
              onChange={update}
              placeholder="Your full name"
              className={`${inputClass(errors.signature)} font-semibold italic`}
            />
          </Field>
          <Field label="Witness" htmlFor="witness" error={errors.witness}>
            <input
              id="witness"
              name="witness"
              value={values.witness}
              onChange={update}
              placeholder="Witness’s full name"
              className={inputClass(errors.witness)}
            />
          </Field>
        </div>
      </section>

      {/* Approval slots, display only */}
      <section className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 sm:p-8">
        <h2 className={headingClass}>Approval Signatures</h2>
        <p className="mt-1 text-sm text-slate-500">
          Requires 3 out of 8 members, then the President’s final approval. Approvers sign off
          on the approval page once your application is sent.
        </p>
        <div className="mt-4">
          <ApprovalStatus slots={pendingSlots} />
        </div>
      </section>

      <button
        type="submit"
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3 font-semibold text-white transition hover:bg-sky-500 hover:text-slate-900 sm:w-auto"
      >
        <Send size={18} />
        Submit application
      </button>
    </form>
  )
}