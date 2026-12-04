import { useEffect } from 'react'
import { X, Check } from 'lucide-react'
import Avatar from './Avatar'
import ContactDetails from './ContactDetails'
import { themes } from '../data/themes'

export default function ProfileModal({
  person,
  onClose,
  theme = 'amber',
  rolesTitle = 'Roles & Functions',
  roles = person.roles,
}) {
  const t = themes[theme]

  // Escape key closes, scroll locked
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/70 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${person.name} profile`}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Pinned header, never scrolls */}
        <div className={`relative shrink-0 border-b border-slate-200 ${t.headerBg} px-5 pb-3 pt-5 shadow-sm sm:px-8 sm:pt-6`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute right-3 top-3 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={22} className='cursor-pointer'/>
          </button>

          <div className="flex items-center gap-4 pr-10">
            <Avatar name={person.name} photo={person.photo} size="header" theme={theme} />
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold leading-tight text-slate-900 sm:text-xl">
                {person.name}
              </h2>
              <p className={`mt-2 text-xs font-semibold uppercase tracking-widest ${t.position}`}>
                {person.position}
              </p>
            </div>
          </div>

          <h3 className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            {rolesTitle}
          </h3>
        </div>

        {/* Only this list scrolls */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8">
          <ul className="space-y-3">
            {roles.map((role) => (
              <li key={role} className="flex gap-3 text-slate-700">
                <Check size={18} className={`mt-0.5 shrink-0 ${t.check}`} />
                <span>{role}</span>
              </li>
            ))}
          </ul>

          {person.phones && person.email && <ContactDetails exec={person} />}
        </div>
      </div>
    </div>
  )
}