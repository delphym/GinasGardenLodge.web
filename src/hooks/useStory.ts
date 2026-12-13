import { useEffect, useState } from 'react'
import { stories } from '../data/stories'
export function useStory() {
  const get = () => stories.find((c) => location.hash === '#read/' + c.slug)
  const [story, setStory] = useState(get)
  useEffect(() => {
    const sync = () => setStory(get())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (!story) return
    const title = document.title
    document.title = story.title + " | Gina's Garden Lodges"
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('reading')?.focus({ preventScroll: true })
    return () => {
      document.title = title
    }
  }, [story])
  return story
}
