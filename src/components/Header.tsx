import { useEffect, useState } from 'react'
import { Brand } from './Brand'
import { Icon } from './Icon'
const nav = ['Home', 'The Lodges', 'Gallery', 'Aitutaki', 'Our Story']
const slug = (s: string) => s.toLowerCase().replace(' ', '-')

type Props = {
  story: boolean
  theme: boolean
  toggleTheme: () => void
  enquire: () => void
}
export function Header({ story, theme, toggleTheme, enquire }: Props) {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observe = () =>
      setActive(
        nav
          .map(slug)
          .filter(
            (id) =>
              (document.getElementById(id)?.getBoundingClientRect().top ??
                Infinity) <
              innerHeight * 0.42,
          )
          .pop() || 'home',
      )
    window.addEventListener('scroll', observe)
    observe()
    return () => window.removeEventListener('scroll', observe)
  }, [story])
  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(false)
      }}
    >
      <div onClick={() => setMenu(false)}>
        <Brand />
      </div>
      <nav className={menu ? 'open' : ''}>
        {nav.map((n) => (
          <a
            key={n}
            href={'#' + slug(n)}
            aria-current={
              (story ? 'our-story' : active) === slug(n)
                ? 'location'
                : undefined
            }
            onClick={() => setMenu(false)}
          >
            {n}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2 md:gap-5">
        <button
          className="theme"
          title={theme ? 'Use white theme' : 'Use lagoon theme'}
          aria-label={theme ? 'Use white theme' : 'Use lagoon theme'}
          onClick={toggleTheme}
        >
          <Icon name={theme ? 'leaf' : 'sun'} />
        </button>
        <button
          className="btn"
          onClick={() => {
            setMenu(false)
            enquire()
          }}
        >
          <Icon name="calendar" />
          Enquire<span className="hidden sm:inline"> now</span>
        </button>
        <button
          aria-label="Menu"
          aria-expanded={menu}
          className="burger"
          onClick={() => setMenu(!menu)}
        >
          <Icon name={menu ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
