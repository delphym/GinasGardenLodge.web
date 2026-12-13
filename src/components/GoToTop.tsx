import { type RefObject, useEffect, useState } from 'react'
import { Icon } from './Icon'

export function GoToTop({ anchor }: { anchor: RefObject<HTMLElement | null> }) {
  const [clearance, setClearance] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const page = document.documentElement
      const distance = page.scrollHeight - page.clientHeight
      const offset = window.scrollY
      const rect = anchor.current?.getBoundingClientRect()
      if (rect) {
        const center = rect.top + rect.height / 2
        setClearance(Math.max(0, page.clientHeight - center))
      }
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
  }, [anchor])

  function goToTop() {
    document.querySelector('main')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }

  if (!progress) return null
  return (
    <button
      className="btn go-to-top"
      style={{ bottom: `max(var(--top-button-gap), ${clearance}px - var(--top-button-size) / 2)` }}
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
