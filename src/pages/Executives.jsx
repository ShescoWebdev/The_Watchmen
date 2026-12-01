import { useState, useEffect, useCallback } from 'react'
import { executives } from '../data/executives'
import ExecutiveCard from '../components/ExecutiveCard'
import ExecutiveModal from '../components/ExecutiveModal'

export default function Executives() {
  const [selected, setSelected] = useState(null)

  // Open profile, add history entry
  const openProfile = useCallback((exec) => {
    window.history.pushState({ ...window.history.state, execModal: true }, '')
    setSelected(exec)
  }, [])

  // In-app close goes through back
  const closeProfile = useCallback(() => {
    window.history.back()
  }, [])

  // Back button closes the profile
  useEffect(() => {
    const onPop = () => setSelected(null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <section>
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
          Executive Committee
        </h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-amber-500" />
      </header>

      {/* Columns adapt to screen width */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-6">
        {executives.map((exec) => (
          <ExecutiveCard key={exec.id} exec={exec} onOpen={openProfile} />
        ))}
      </div>

      {selected && <ExecutiveModal exec={selected} onClose={closeProfile} />}
    </section>
  )
}