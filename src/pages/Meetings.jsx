import {
  CalendarDays,
  Clock,
  Phone,
  Users,
  UserX,
  Coins,
  FileText,
  HandCoins,
} from 'lucide-react'

const YEAR = 2026
const FIRST_MONTH = 1
const TOTAL_MEETINGS = 11

// Meeting essentials
const details = [
  { label: 'Day', value: 'Last Saturday', note: 'of every month', icon: CalendarDays },
  { label: 'Time', value: '10:00 PM', icon: Clock },
  { label: 'Venue', value: 'WhatsApp call', icon: Phone },
  {
    label: 'Quorum',
    value: 'All 8 members',
    note: 'required for payout to be made',
    icon: Users,
  },
  {
    label: 'Absence Fine',
    value: '₦500',
    note: 'unless with valid excuse and proof',
    icon: UserX,
    warn: true,
  },
]

// Meeting agenda
const agenda = [
  { title: 'Opening & Roll Call', lead: 'Chairman' },
  {
    title: 'Fine Collection',
    lead: 'Treasurer',
    detail: 'Collected from latecomers and late payers',
  },
  { title: 'Confirmation of Previous Minutes', lead: 'Secretary' },
  {
    title: 'Financial Report',
    lead: 'Treasurer',
    points: [
      'Collections status for current month',
      'Fine collection report',
      'Payout for the month',
      'Financial health report',
      'Any outstanding balances',
      'Loan status update',
    ],
  },
  { title: 'Loan Applications', detail: 'If any' },
  { title: 'Handover Ceremony', detail: 'Current and next recipient' },
  { title: 'General Discussion & Issues' },
  { title: 'Dispute Resolution', detail: 'If any' },
  { title: 'Planning for Next Month' },
  { title: 'Any Other Business' },
  { title: 'Closing & Date for Next Meeting' },
]

// What collected fines pay for
const fineFund = [
  'Group social events/end-of-year party',
  'Administrative costs (meeting venue, refreshments)',
  'Charity donation',
  'Emergency fund for members in crisis',
  'Distributed equally among members at cycle end',
]

// Last Saturday of a month
const lastSaturday = (year, month) => {
  const d = new Date(year, month + 1, 0)
  d.setDate(d.getDate() - ((d.getDay() + 1) % 7))
  return d
}

// Eleven monthly meetings, Feb to Dec
const meetings = Array.from({ length: TOTAL_MEETINGS }, (_, i) => {
  const date = lastSaturday(YEAR, FIRST_MONTH + i)
  return {
    number: i + 1,
    date,
    month: date.toLocaleDateString('en-GB', { month: 'long' }),
    weekday: date.toLocaleDateString('en-GB', { weekday: 'long' }),
    finalPayout: i === TOTAL_MEETINGS - 1,
  }
})

// Small titled card with icon
function InfoCard({ title, icon: Icon, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-indigo-400">
          <Icon size={20} />
        </span>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export default function Meetings() {
  // To check which meeting is next
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const nextIndex = meetings.findIndex((m) => m.date >= todayStart)

  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Meeting Protocol
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-indigo-500" />
      </header>

      {/* Meeting essentials */}
      <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {details.map(({ label, value, note, icon: Icon, warn }) => (
          <div
            key={label}
            className={`rounded-2xl border border-slate-200 border-t-4 bg-white p-6 shadow-sm ${
              warn ? 'border-t-rose-500' : 'border-t-indigo-500'
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 ${
                  warn ? 'text-rose-400' : 'text-indigo-400'
                }`}
              >
                <Icon size={18} />
              </span>
              <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {label}
              </dt>
            </div>
            <dd className="mt-4">
              <span className="block text-2xl font-extrabold text-slate-900">{value}</span>
              {note && <span className="mt-1 block text-sm text-slate-500">{note}</span>}
            </dd>
          </div>
        ))}
      </dl>

      {/* Meeting calendar */}
      <h2 className="mb-5 mt-12 text-sm font-bold uppercase tracking-widest text-slate-500">
        {YEAR} Meeting Calendar
      </h2>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {meetings.map(({ number, date, month, weekday, finalPayout }, index) => {
          const isNext = index === nextIndex
          const isPast = nextIndex === -1 || index < nextIndex
          return (
            <li
              key={number}
              className={`rounded-2xl border p-5 shadow-sm ${
                isNext
                  ? 'border-indigo-400 bg-indigo-50 ring-2 ring-indigo-300'
                  : 'border-slate-200 bg-white'
              } ${isPast ? 'opacity-60' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  Month {number} of {TOTAL_MEETINGS}
                </span>
                {isNext && (
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                    Next
                  </span>
                )}
              </div>
              <p className="mt-3 text-2xl font-extrabold text-slate-900">
                {date.getDate()} {month}
              </p>
              <p className="text-slate-600">{weekday}</p>
              {finalPayout && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                  <Coins size={14} />
                  Final Payout
                </p>
              )}
            </li>
          )
        })}
      </ol>

      {/* Meeting agenda styles */}
      <h2 className="mb-5 mt-12 text-sm font-bold uppercase tracking-widest text-slate-500">
        Meeting Agenda
      </h2>
      <ol className="mx-auto max-w-4xl space-y-3">
        {agenda.map(({ title, lead, detail, points }, index) => (
          <li
            key={title}
            className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-indigo-300">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="font-bold text-slate-900">{title}</h3>
                {lead && (
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    {lead}
                  </span>
                )}
              </div>
              {detail && <p className="mt-1 text-slate-600">{detail}</p>}
              {points && (
                <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {points.map((point) => (
                    <li key={point} className="flex gap-3 text-slate-700">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      {/* Minutes and fine fund */}
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <InfoCard title="Minutes" icon={FileText}>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                Taken by
              </dt>
              <dd className="mt-1 text-slate-700">The Secretary</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                Approved by
              </dt>
              <dd className="mt-1 text-slate-700">
                President, Chairman, Secretary and Treasurer
              </dd>
            </div>
          </dl>
        </InfoCard>

        <InfoCard title="Fine Fund Use" icon={HandCoins}>
          <p className="mb-3 text-slate-600">All fines collected will be used for:</p>
          <ul className="space-y-3">
            {fineFund.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </InfoCard>
      </div>
    </section>
  )
}