import { useEffect, useState } from 'react'
import { useStory } from './hooks/useStory'
import { MediaDialog, type Modal } from './components/MediaDialog'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lodges } from './components/Lodges'
import { Gallery } from './components/Gallery'
import { Aitutaki } from './components/Aitutaki'
import { OurStory } from './components/OurStory'
import { Article } from './components/Article'
import { Footer } from './components/Footer'
export function App() {
  const story = useStory()
  useEffect(() => {
    if (story) return
    const target = document.getElementById(location.hash.slice(1))
    if (target)
      requestAnimationFrame(() =>
        target.scrollIntoView({ behavior: 'instant' }),
      )
  }, [story])
  const [theme, setTheme] = useState(() => {
    const requestedTheme = new URLSearchParams(location.search).get('theme')
    if (requestedTheme === 'lagoon' || requestedTheme === 'white')
      return requestedTheme === 'lagoon'

    try {
      return localStorage.getItem('gina-theme') === 'lagoon'
    } catch {
      return false
    }
  })

  const [modal, setModal] = useState<Modal | null>(null)
  const enquire = () => setModal('enquiry')
  function toggleTheme() {
    setTheme(!theme)
    try {
      localStorage.setItem('gina-theme', theme ? 'white' : 'lagoon')
    } catch {}
  }
  return (
    <div className={theme ? 'lagoon' : ''}>
      <Header
        story={!!story}
        theme={theme}
        toggleTheme={toggleTheme}
        enquire={enquire}
      />
      {story ? (
        <Article story={story} enquire={enquire} />
      ) : (
        <main tabIndex={-1}>
          <Hero playFilm={() => setModal('film')} blocked={modal !== null} />
          <Lodges enquire={enquire} />
          <Gallery onOpen={setModal} />
          <Aitutaki />
          <OurStory enquire={enquire} />
        </main>
      )}
      <Footer lagoon={theme} showNavigation={modal === null} />
      {modal !== null && (
        <MediaDialog
          modal={modal}
          onClose={() => setModal(null)}
          onPhoto={setModal}
        />
      )}
    </div>
  )
}
