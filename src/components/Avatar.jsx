import { useState } from 'react'
import { themes } from '../data/themes'

// Size classes for each variant
const sizes = {
  md: 'h-32 w-32 text-3xl',
  lg: 'h-36 w-36 text-4xl',
  header: 'h-50 w-50 text-xl sm:h-46 sm:w-46 sm:text-3xl',
}

export default function Avatar({ name, photo, size = 'md', theme = 'amber' }) {
  const [failed, setFailed] = useState(false)
  const t = themes[theme]

  // Initials used as photo fallback
  const initials = name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt={name}
        onError={() => setFailed(true)}
        className={`${sizes[size]} shrink-0 rounded-full object-cover ring-4 ${t.ring}`}
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full bg-slate-800 font-bold ring-4 ${t.ring} ${t.initials}`}
    >
      {initials}
    </div>
  )
}