import { Clock, Check, X } from 'lucide-react'

// To look for each approval state
const styles = {
  awaiting: {
    icon: Clock,
    circle: 'bg-slate-100 text-slate-400',
    label: 'Awaiting approval',
    text: 'text-slate-500',
  },
  approved: {
    icon: Check,
    circle: 'bg-green-100 text-green-600',
    label: 'Approved',
    text: 'text-green-700',
  },
  declined: {
    icon: X,
    circle: 'bg-rose-100 text-rose-600',
    label: 'Declined',
    text: 'text-rose-700',
  },
}

export default function ApprovalStatus({ slots }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {slots.map(({ role, status = 'awaiting', by }) => {
        const s = styles[status]
        const Icon = s.icon
        return (
          <li
            key={role}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${s.circle}`}
            >
              <Icon size={16} />
            </span>
            <span>
              <span className="block font-semibold text-slate-800">{role}</span>
              <span className={`block text-sm ${s.text}`}>
                {s.label}
                {by ? ` by ${by}` : ''}
              </span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}