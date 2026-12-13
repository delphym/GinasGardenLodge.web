import { useEffect, useState } from 'react'
import { Icon } from './Icon'

export function GoToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  function goToTop() {
    document.querySelector('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }

  if (!visible) return null
  return (
    <button
      className="btn go-to-top"
      aria-label="Go to top"
      title="Go to top"
      onClick={goToTop}
    >
      <Icon name="up" />
    </button>
  )
}
