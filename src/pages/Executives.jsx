import { executives } from '../data/executives'
import ProfileCard from '../components/ProfileCard'
import ProfileModal from '../components/ProfileModal'
import useProfileModal from '../hooks/useProfileModal'

export default function Executives() {
  const { selected, open, close } = useProfileModal()

  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Executive Members
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-amber-500" />
      </header>

      {/* To make columns adapt to screen width */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-6">
        {executives.map((exec) => (
          <ProfileCard key={exec.id} person={exec} onOpen={open} />
        ))}
      </div>

      {selected && <ProfileModal person={selected} onClose={close} />}
    </section>
  )
}