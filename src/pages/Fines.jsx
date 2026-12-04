import { Wallet, Timer, UserX, TriangleAlert, Gavel, HandCoins } from 'lucide-react'

// The three fines and their rules
const fines = [
  {
    title: 'Late Payment Fine',
    amount: '₦250',
    words: 'Two Hundred Fifty Naira',
    icon: Wallet,
    details: [
      { label: 'When Applied', value: 'If payment is not made by the start of the monthly meeting' },
      { label: 'Payment Due', value: 'Immediately at the meeting in cash or transfer' },
      { label: 'Record', value: 'Treasurer records in fine collection log' },
    ],
  },
  {
    title: 'Lateness to Meeting Fine',
    amount: '₦200',
    words: 'Two Hundred Naira',
    icon: Timer,
    details: [
      { label: 'When Applied', value: 'If member arrives after meeting start time' },
      {
        label: 'Grace Period',
        value: '10 minutes, after which fine is applied',
      },
      { label: 'Payment Due', value: 'Immediately upon arrival in cash' },
    ],
  },
  {
    title: 'Absenteeism Fine',
    amount: '₦500',
    words: 'Five Hundred Naira',
    icon: UserX,
    details: [
      { label: 'When Applied', value: 'If member misses meeting without valid excuse' },
      {
        label: 'Valid Excuse',
        value: 'Medical emergency (with doctor’s note), death in family (with proof), other emergencies',
      },
      { label: 'Payment Due', value: 'Before next meeting or added to next month’s contribution' },
      { label: 'Note', value: 'Absence affects quorum - payout may be delayed until fine is paid' },
      { label: 'Chronic Absenteeism', value: '3 unexcused absences may lead to removal' },
    ],
  },
]

// Default stages, stage 1 and 2
const stages = [
  {
    title: 'Stage 1',
    subtitle: 'Late Payment at Meeting',
    icon: TriangleAlert,
    tone: {
      border: 'border-amber-300',
      header: 'bg-amber-100 text-amber-800',
      dot: 'bg-amber-500',
    },
    items: [
      'Warning issued by Committee',
      'Payment of contribution and fine must be completed before payout is made',
    ],
  },
  {
    title: 'Stage 2',
    subtitle: 'Failure to Pay by Meeting End',
    icon: Gavel,
    tone: {
      border: 'border-rose-300',
      header: 'bg-rose-100 text-rose-800',
      dot: 'bg-rose-500',
    },
    items: [
      'Scheduled “Hand” forfeited for that month',
      'Position offered to next member in line',
      'Defaulting member moved to last position',
      'Additional penalty of ₦1,000',
      'Legal liability remains for unpaid contribution',
      'Committee initiates recovery process',
      'Possible removal from group',
      'Small claims court action for recovery of owed funds',
    ],
  },
]

// What collected fines pay for
const fineFund = [
  'Group social events/end-of-year party',
  'Administrative costs (meeting venue, refreshments)',
  'Charity donation',
  'Emergency fund for members in crisis',
  'Distributed equally among members at cycle end',
]

export default function Fines() {
  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Fines and Penalties
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-rose-500" />
      </header>

      {/* Fine cards */}
      <ul className="grid gap-5 lg:grid-cols-3">
        {fines.map(({ title, amount, words, icon: Icon, details }) => (
          <li
            key={title}
            className="flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-rose-500 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-rose-400">
                <Icon size={20} />
              </span>
              <h2 className="text-lg font-bold leading-tight text-slate-900">{title}</h2>
            </div>

            <p className="mt-5 text-4xl font-extrabold text-slate-900">{amount}</p>
            <p className="text-sm text-slate-500">{words}</p>

            <dl className="mt-5 space-y-4 border-t border-slate-200 pt-5">
              {details.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                    {label}
                  </dt>
                  <dd className="mt-1 text-slate-700">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <h2 className="mb-5 mt-12 text-sm font-bold uppercase tracking-widest text-slate-500">
        Default Consequences
      </h2>

      {/* Stage cards */}
      <ul className="grid gap-5 md:grid-cols-2">
        {stages.map(({ title, subtitle, icon: Icon, tone, items }) => (
          <li
            key={title}
            className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${tone.border}`}
          >
            <div className={`flex items-center gap-3 px-6 py-4 ${tone.header}`}>
              <Icon size={24} className="shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em]">{title}</p>
                <h3 className="text-lg font-extrabold leading-tight">{subtitle}</h3>
              </div>
            </div>
            <ul className="space-y-3 p-6">
              {items.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700">
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* Fine fund use */}
      <section className="mt-12 rounded-2xl border border-slate-200 border-t-4 border-t-rose-500 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-rose-400">
            <HandCoins size={20} />
          </span>
          <h2 className="text-lg font-bold text-slate-900">Fine Fund Use</h2>
        </div>
        <p className="mb-4 mt-5 text-slate-600">All fines collected will be used for:</p>
        <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2">
          {fineFund.map((item) => (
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
    </section>
  )
}