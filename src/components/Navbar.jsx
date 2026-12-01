import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/navLinks'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  // Lock scroll while menu open
  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1280px)')
    const onResize = (e) => {
      if (e.matches) setOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  // Active and idle link styles
  const linkClass = ({ isActive }) =>
    `block rounded-md px-3 py-2 text-sm font-medium tracking-wide transition-colors ${
      isActive
        ? 'bg-amber-500 text-slate-900'
        : 'text-slate-200 hover:bg-slate-700 hover:text-white'
    }`

  return (
    <>
      {/* Click outside closes menu */}
      {open && (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 xl:hidden"
        />
      )}

      <header className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900 shadow-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 text-lg font-bold text-amber-400"
          >
            <span aria-hidden="true">🦅</span>
            The Watchmen
          </NavLink>

          {/* Horizontal links, laptops only */}
          <ul className="hidden items-center gap-1 xl:flex">
            {navLinks.map(({ path, label }) => (
              <li key={path}>
                <NavLink to={path} end={path === '/'} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Hamburger, phones and tablets */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-md p-2 text-slate-200 hover:bg-slate-700 xl:hidden cursor-pointer transition-colors"
          >
            {open ? <X size={24} className='text-amber-400' /> : <Menu size={24} className='text-amber-400'/>}
          </button>
        </nav>

        {/* Vertical dropdown menu */}
        {open && (
          <ul className="max-h-[calc(100dvh-4.5rem)] space-y-1 overflow-y-auto overscroll-contain border-t border-slate-700 px-4 pb-4 pt-2 xl:hidden">
            {navLinks.map(({ path, label }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  onClick={() => setOpen(false)}
                  className={linkClass}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </header>
    </>
  )
}