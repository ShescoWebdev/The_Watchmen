import { useState } from 'react'
import {
  Percent,
  ArrowDownToLine,
  ArrowUpToLine,
  ShieldCheck,
  ClipboardCheck,
  CalendarClock,
  TriangleAlert,
  Landmark,
  Check,
} from 'lucide-react'
import LoanApplicationForm from '../components/LoanApplicationForm'

// Headline loan terms
const terms = [
  { label: 'Interest Rate', value: '20%', note: 'of principal amount', icon: Percent },
  { label: 'Minimum Amount', value: '₦500', icon: ArrowDownToLine },
  {
    label: 'Maximum Amount',
    value: 'Purse-based',
    note: 'Whatever the purse can spare, keeping the reserve',
    icon: ArrowUpToLine,
  },
]

// Repayment example
const example = [
  { label: 'Loan', value: '₦1,000' },
  { label: 'Interest', value: '₦200', op: '+' },
  { label: 'Total Repayment', value: '₦1,200', op: '=' },
]

// Rules protecting the purse
const purseRules = [
  'The purse must never be empty, because a member may need urgent help in an emergency at any time.',
  'A loan request equal to or greater than the amount in the purse will not be approved, and the reserve must stay untouched after any loan is paid out.',
  'If a request is too high, the Committee may approve a smaller amount instead.',
]

// Who can borrow
const eligibility = [
  'Must be a member in good standing (no outstanding fines or defaults, all contributions paid up to date)',
  'Must have contributed for at least 3 months',
  'Must not have an active loan',
]

// Steps from request to approval
const approvalSteps = [
  'Member submits written application to Committee at least 7 days before meeting',
  'Committee reviews application at monthly meeting',
  'Requires approval from one-third of members (3 out of 8 members)',
  'President gives final authorization',
  'Loan agreement signed by borrower and all Committee members',
]

// Repayment rules
const repayment = [
  'To be repaid in full before meeting month',
  'Loan repayment with interest is added back before distribution',
]

// Consequences of loan default
const defaults = [
  'Member’s future payout withheld to cover loan and interest',
  'Additional 10% penalty on outstanding amount',
  'Possible removal from group',
  'Legal action for recovery in Nigerian courts',
  'Blacklisted from future membership',
]

const tabs = [
  { id: 'policy', label: 'Loan Policy' },
  { id: 'apply', label: 'Apply for a Loan' },
]

// Titled card
function PolicyCard({ title, icon: Icon, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sky-400">
          <Icon size={20} />
        </span>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function Policy({ onApply }) {
  return (
    <div className="space-y-12">
      {/* Headline loan terms */}
      <dl className="grid gap-5 md:grid-cols-3">
        {terms.map(({ label, value, note, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sky-400">
                <Icon size={18} />
              </span>
              <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {label}
              </dt>
            </div>
            <dd className="mt-4">
              <span className="block text-3xl font-extrabold text-slate-900">{value}</span>
              {note && <span className="mt-1 block text-sm text-slate-500">{note}</span>}
            </dd>
          </div>
        ))}
      </dl>

      {/* Repayment example */}
      <div className="rounded-2xl bg-slate-900 p-6 sm:p-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
          Example
        </p>
        <div className="mt-5 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          {example.map(({ label, value, op }) => (
            <div key={label} className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              {op && (
                <span aria-hidden="true" className="text-3xl font-bold text-slate-500">
                  {op}
                </span>
              )}
              <div className="min-w-40 rounded-xl border border-slate-700 bg-slate-800 px-6 py-4 text-center">
                <p className="text-3xl font-extrabold text-white">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Purse reserve rule */}
      <section className="overflow-hidden rounded-2xl border border-amber-300 bg-white shadow-sm">
        <div className="flex items-center gap-3 bg-amber-100 px-6 py-4 text-amber-900">
          <Landmark size={24} className="shrink-0" />
          <h2 className="text-lg font-extrabold leading-tight">Purse Reserve</h2>
        </div>
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:p-8">
          <div className="shrink-0 rounded-xl bg-slate-900 px-8 py-5 text-center">
            <p className="text-3xl font-extrabold text-amber-400">₦20,000</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Always left untouched
            </p>
          </div>
          <ul className="space-y-3">
            {purseRules.map((rule) => (
              <li key={rule} className="flex gap-3 text-slate-700">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-amber-200 bg-amber-50 px-6 py-3 text-sm italic text-amber-800">
          The reserve amount is provisional until the group confirms the final figure.
        </p>
      </section>

      {/* Eligibility and repayment */}
      <div className="grid gap-5 lg:grid-cols-2">
        <PolicyCard title="Eligibility" icon={ShieldCheck}>
          <ul className="space-y-3">
            {eligibility.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700">
                <Check size={18} className="mt-0.5 shrink-0 text-sky-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </PolicyCard>

        <PolicyCard title="Repayment" icon={CalendarClock}>
          <ul className="space-y-3">
            {repayment.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </PolicyCard>
      </div>

      <PolicyCard title="Loan Approval Process" icon={ClipboardCheck}>
        <ol className="space-y-4">
          {approvalSteps.map((step, index) => (
            <li key={step} className="flex gap-4 text-slate-700">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sm font-bold text-sky-700">
                {index + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </PolicyCard>

      {/* Default card */}
      <section className="overflow-hidden rounded-2xl border border-rose-300 bg-white shadow-sm">
        <div className="flex items-center gap-3 bg-rose-100 px-6 py-4 text-rose-800">
          <TriangleAlert size={24} className="shrink-0" />
          <h2 className="text-lg font-extrabold leading-tight">Default on Loan</h2>
        </div>
        <ul className="space-y-3 p-6">
          {defaults.map((item) => (
            <li key={item} className="flex gap-3 text-slate-700">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Call to apply */}
      <aside className="rounded-2xl bg-slate-900 p-2 shadow-lg">
        <div className="flex flex-col items-center gap-5 rounded-xl border-2 border-dashed border-sky-400/60 px-6 py-8 text-center sm:flex-row sm:text-left">
          <div className="flex-1">
            <h3 className="text-xl font-extrabold text-white">Ready to apply?</h3>
            <p className="mt-1 text-slate-300">Fill in the loan application form.</p>
          </div>
          <button
            type="button"
            onClick={onApply}
            className="cursor-pointer rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-sky-300"
          >
            Apply for a Loan
          </button>
        </div>
      </aside>
    </div>
  )
}

export default function Loans() {
  const [tab, setTab] = useState('policy')

  // Switch tab, return to top
  const switchTab = (id) => {
    setTab(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section>
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Loan Provision for Members
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-sky-500" />
      </header>

      {/* Tabs: policy or form */}
      <div
        role="tablist"
        aria-label="Loan sections"
        className="mx-auto mb-10 flex w-fit rounded-full bg-slate-200 p-1"
      >
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => switchTab(id)}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === id
                ? 'bg-slate-900 text-sky-300 shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'policy' ? (
        <Policy onApply={() => switchTab('apply')} />
      ) : (
        <LoanApplicationForm />
      )}
    </section>
  )
}