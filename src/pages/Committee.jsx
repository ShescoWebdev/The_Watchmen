import { Check } from 'lucide-react'
import { committeeMembers, committeeRoles } from '../data/committee'
import { themes } from '../data/themes'
import ProfileCard from '../components/ProfileCard'
import ProfileModal from '../components/ProfileModal'
import useProfileModal from '../hooks/useProfileModal'

export default function Committee() {
  const { selected, open, close } = useProfileModal()
  const t = themes.green

  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Committee Collective Responsibilities
        </h1>
        <div className={`mx-auto mt-4 h-1 w-24 rounded-full ${t.bar}`} />
      </header>

      <h2 className="mb-5 text-sm font-bold uppercase tracking-widest text-slate-500">
        Members of the Committee
      </h2>

      {/* Columns adapt to screen width */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-6">
        {committeeMembers.map((member) => (
          <ProfileCard key={member.id} person={member} onOpen={open} theme="green" />
        ))}
      </div>

      {/* Duties shared by all members */}
      <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">
          Shared Roles
        </h2>
        <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
          {committeeRoles.map((role) => (
            <li key={role} className="flex gap-3 text-slate-700">
              <Check size={18} className={`mt-0.5 shrink-0 ${t.check}`} />
              <span>{role}</span>
            </li>
          ))}
        </ul>
      </section>

      {selected && (
        <ProfileModal
          person={selected}
          onClose={close}
          theme="green"
          roles={committeeRoles}
          rolesTitle="Shared Roles"
        />
      )}
    </section>
  )
}