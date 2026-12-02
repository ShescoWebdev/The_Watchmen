import {
  Wallet,
  PiggyBank,
  Coins,
  Flag,
  CalendarClock,
  CalendarCheck,
  CalendarDays,
  Banknote,
  Landmark,
} from 'lucide-react'

// Headline figures for the cycle
const figures = [
  { label: 'Monthly Contribution', value: '₦2,000', note: 'per member', icon: Wallet },
  { label: 'Total Monthly Pool', value: '₦16,000', note: '8 members × ₦2,000', icon: PiggyBank },
  { label: 'Cycle Contribution', value: '₦22,000', note: '₦2,000 × 11 months, per member', icon: Coins },
  { label: 'Total Group Cycle Pool', value: '₦176,000', note: '8 members × ₦22,000', icon: Landmark },
]

// Key payment dates, in order
const keyDates = [
  {
    title: 'First Contribution',
    detail: 'Before the February monthly meeting (last Saturday of February 2026)',
    icon: Flag,
  },
  {
    title: 'Payment Deadline',
    detail: 'Before the monthly meeting time on the last Saturday of each month',
    icon: CalendarClock,
  },
  {
    title: 'Final Contribution',
    detail: 'December 2026',
    icon: CalendarCheck,
  },
  {
    title: 'Payment Method',
    detail: 'Bank transfer, or physical cash with charges added',
    icon: Banknote,
  },
]

export default function Payments() {
  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Payment Schedule
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-amber-500" />
      </header>

      {/* Headline figures */}
      <dl className="grid gap-5 md:grid-cols-2">
        {figures.map(({ label, value, note, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 border-t-4 border-t-amber-500 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-amber-400">
                <Icon size={18} />
              </span>
              <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {label}
              </dt>
            </div>
            <dd className="mt-4">
              <span className="block text-3xl font-extrabold text-slate-900">{value}</span>
              <span className="mt-1 block text-sm text-slate-500">{note}</span>
            </dd>
          </div>
        ))}
      </dl>

      {/* Key dates, stacked on phones */}
      <h2 className="mb-5 mt-12 text-sm font-bold uppercase tracking-widest text-slate-500">
        Key Dates
      </h2>
      <ol className="grid gap-5 md:grid-cols-2">
        {keyDates.map(({ title, detail, icon: Icon }, index) => (
          <li
            key={title}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <span
              aria-hidden="true"
              className="absolute right-5 top-2 text-6xl font-black text-slate-200"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-amber-400">
              <Icon size={20} />
            </span>
            <h3 className="relative mt-4 text-lg font-bold text-slate-900">{title}</h3>
            <p className="relative mt-1 text-slate-600">{detail}</p>
          </li>
        ))}
      </ol>

      {/* January contribution notice */}
      <aside className="mt-12 rounded-2xl bg-slate-900 p-2 shadow-lg">
        <div className="flex flex-col items-center gap-5 rounded-xl border-2 border-dashed border-amber-400/60 px-6 py-8 text-center sm:flex-row sm:text-left">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-amber-400 text-slate-900">
            <CalendarDays size={26} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
              January 2026 Contribution
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
              Not compulsory, but necessary
            </h3>
            <p className="mt-1 text-slate-300">To be paid at any time.</p>
          </div>
          <div className="shrink-0 text-center sm:ml-auto sm:text-right">
            <span className="block text-3xl font-extrabold text-amber-400">₦2,000</span>
            <span className="mt-1 block text-sm text-slate-300">Not part of the cycle total</span>
          </div>
        </div>
      </aside>
    </section>
  )
}