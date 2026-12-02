import { useState, useEffect, useCallback } from 'react'

export default function useProfileModal() {
  const [selected, setSelected] = useState(null)

  // Open profile, add history entry
  const open = useCallback((item) => {
    window.history.pushState({ ...window.history.state, profileModal: true }, '')
    setSelected(item)
  }, [])

  // In-app close goes through back
  const close = useCallback(() => {
    if (window.history.state?.profileModal) window.history.back()
  }, [])

  // Back button closes the profile
  useEffect(() => {
    const onPop = () => setSelected(null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return { selected, open, close }
}