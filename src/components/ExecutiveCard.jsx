import Avatar from './Avatar'

export default function ExecutiveCard({ exec, onOpen }) {
  return (
    <article className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Photo opens full profile */}
      <button
        type="button"
        onClick={() => onOpen(exec)}
        aria-label={`View ${exec.name} profile`}
        className="rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 cursor-pointer"
      >
        <Avatar name={exec.name} photo={exec.photo} />
      </button>

      <h3 className="mt-4 text-lg font-bold text-slate-900">{exec.name}</h3>
      <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-amber-600">
        {exec.position}
      </p>

      <button
        type="button"
        onClick={() => onOpen(exec)}
        className="mt-5 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-amber-500 hover:text-slate-900 cursor-pointer"
      >
        See more details
      </button>
    </article>
  )
}