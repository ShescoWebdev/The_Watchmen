import Avatar from './Avatar'
import { themes } from '../data/themes'

export default function ProfileCard({ person, onOpen, theme = 'amber' }) {
  const t = themes[theme]

  return (
    <article className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Photo opens full profile */}
      <button
        type="button"
        onClick={() => onOpen(person)}
        aria-label={`View ${person.name} profile`}
        className={`rounded-full focus:outline-none focus-visible:ring-4 ${t.focus} cursor-pointer`}
      >
        <Avatar name={person.name} photo={person.photo} theme={theme} />
      </button>

      <h3 className="mt-4 text-lg font-bold text-slate-900">{person.name}</h3>
      <p className={`mt-1 text-sm font-semibold uppercase tracking-widest ${t.position}`}>
        {person.position}
      </p>

      <button
        type="button"
        onClick={() => onOpen(person)}
        className={`mt-5 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition ${t.button} cursor-pointer`}
      >
        See more details
      </button>
    </article>
  )
}