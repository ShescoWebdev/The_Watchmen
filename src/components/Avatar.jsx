import { useState } from 'react'

// Size classes for each variant
const sizes = {
  md: 'h-32 w-32 text-3xl',
  lg: 'h-36 w-36 text-4xl',
  header: 'h-40 w-40 text-xl sm:h-46 sm:w-46 sm:text-3xl',
}

export default function Avatar({ name, photo, size = 'md' }) {
  const [failed, setFailed] = useState(false)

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
        className={`${sizes[size]} shrink-0 rounded-full object-cover ring-4 ring-amber-400`}
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizes[size]} flex shrink-0 items-center justify-center rounded-full bg-slate-800 font-bold text-amber-400 ring-4 ring-amber-400`}
    >
      {initials}
    </div>
  )
}