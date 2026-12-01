import { useEffect } from 'react'
import { X, Check } from 'lucide-react'
import Avatar from './Avatar'
import ContactDetails from './ContactDetails'

export default function ExecutiveModal({ exec, onClose }) {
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
        aria-label={`${exec.name} profile`}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Pinned header, never scrolls */}
        <div className="relative shrink-0 border-b border-slate-200 bg-white px-5 pb-3 pt-5 shadow-sm sm:px-8 sm:pt-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute right-3 top-3 rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={22} className='cursor-pointer'/>
          </button>

          <div className="flex items-center gap-4 pr-10">
            <Avatar name={exec.name} photo={exec.photo} size="header" />
            <div className="min-w-0">
              <h2 className="text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl">
                {exec.name}
              </h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-amber-600">
                {exec.position}
              </p>
            </div>
          </div>

          <h3 className="mt-4 text-sm font-bold uppercase tracking-widest text-slate-500">
            Roles &amp; Functions
          </h3>
        </div>

        {/* Only this list scrolls */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8">
          <ul className="space-y-3">
            {exec.roles.map((role) => (
              <li key={role} className="flex gap-3 text-slate-700">
                <Check size={18} className="mt-0.5 shrink-0 text-amber-600" />
                <span>{role}</span>
              </li>
            ))}
          </ul>

          <ContactDetails exec={exec} />
        </div>
      </div>
    </div>
  )
}