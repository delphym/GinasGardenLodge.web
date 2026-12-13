import { useEffect, useState } from 'react'
import { Icon } from './Icon'

export function GoToTop() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const page = document.documentElement
      const distance = page.scrollHeight - page.clientHeight
      const offset = window.scrollY
      setProgress(offset > 400 && distance > 0 ? Math.min(1, offset / distance) : 0)
    }
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function goToTop() {
    document.querySelector('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }

  if (!progress) return null
  return (
    <button
      className="btn go-to-top"
      aria-label="Go to top"
      title="Go to top"
      onClick={goToTop}
    >
      <svg className="scroll-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" opacity="0.25" />
        <circle
          cx="24"
          cy="24"
          r="21"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - progress}
          strokeLinecap="round"
        />
      </svg>
      <Icon name="up" />
    </button>
  )
}
