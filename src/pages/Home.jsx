// Group particulars from the constitution
const particulars = [
  { label: 'Group Name', value: 'The Watchmen 🦅' },
  { label: 'Year', value: '2026' },
  { label: 'Total Members', value: '8' },
  { label: 'Monthly Contribution', value: '₦2,000 per member' },
  { label: 'Monthly Pool', value: '₦16,000' },
  { label: 'Cycle Duration', value: 'February - December 2026 (11 months)' },
  { label: 'Meeting Date', value: 'Last Saturday of every month (February - December, 2026)' },
  { label: 'Currency', value: 'Nigerian Naira (₦) for all transactions' },
]

export default function Home() {
  return (
    <section>
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          GROUP CONSTITUTION <br className="hidden md:block" /> 2026 CYCLE
        </h1>
        <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-amber-500" />
        <h2 className="mt-5 text-lg font-semibold uppercase tracking-[0.3em] text-amber-600 sm:text-xl">
          Group Particulars
        </h2>
      </header>

      <dl className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {particulars.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 border-t-4 border-t-amber-500 bg-white p-6 shadow-sm"
          >
            <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              {label}
            </dt>
            <dd className="mt-2 text-xl font-bold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}