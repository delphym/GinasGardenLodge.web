import { useState, useEffect } from 'react'
import { heroPhotos } from '../data/photos'
import { Icon } from './Icon'
import { PhotoControls } from './PhotoControls'
import { usePhotoNavigation } from '../hooks/usePhotoNavigation'

const intervalMs = 6000
export function Hero({
  playFilm,
  blocked,
}: {
  playFilm: () => void
  blocked: boolean
}) {
  const [slide, setSlide] = useState(0)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hidden, setHidden] = useState(document.hidden)
  useEffect(() => {
    const sync = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])
  useEffect(() => {
    if (!playing || hidden || blocked) return
    const timer = window.setTimeout(
      () => setSlide((slide + 1) % heroPhotos.length),
      intervalMs,
    )
    return () => window.clearTimeout(timer)
  }, [slide, playing, hidden, blocked])
  const move = (by: number) =>
    setSlide((i) => (i + by + heroPhotos.length) % heroPhotos.length)
  const navigation = usePhotoNavigation(move)
  return (
    <section
      id="home"
      className="hero relative flex items-center text-white"
      {...navigation}
    >
      {heroPhotos.map(([file, alt], i) => {
        const distance = (i - slide + heroPhotos.length) % heroPhotos.length
        if (distance > 1 && distance !== heroPhotos.length - 1) return null
        return (
          <img
            key={file}
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden={slide !== i}
            fetchPriority={i === slide ? 'high' : 'low'}
            srcSet={`./medium/${file} 960w, ./${file} 1920w`}
            sizes="100vw"
            src={'./' + file}
            alt={alt}
          />
        )
      })}
      <div className="relative z-10 heroText">
        <div className="eyebrow flex items-center gap-2">
          <Icon name="pin" />
          Aitutaki, Cook Islands
        </div>
        <h1>
          Gina’s Garden
          <br />
          <i>Lodges</i>
        </h1>
        <p>
          Self-contained island lodges tucked away in the tropical gardens of
          Tautu Village.
        </p>
        <div className="flex items-center gap-5 sm:gap-8 mt-8">
          <a className="btn light" href="#the-lodges">
            Explore the lodges
          </a>
          <button className="film flex items-center gap-3" onClick={playFilm}>
            <span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M4 2L14 8 4 14Z" />
              </svg>
            </span>
            Watch film
          </button>
        </div>
      </div>
      <div className="dots absolute flex">
        {heroPhotos.map(([id, alt], i) => (
          <button
            key={id}
            aria-label={alt}
            aria-pressed={i === slide}
            onClick={() => setSlide(i)}
          />
        ))}
      </div>
      <PhotoControls move={move}>
        <button
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          onClick={() => setPlaying(!playing)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="currentColor"
            aria-hidden
          >
            <path
              d={playing ? 'M4 3h3v12H4zM11 3h3v12h-3z' : 'M5 2l11 7-11 7z'}
            />
          </svg>
        </button>
      </PhotoControls>
    </section>
  )
}
