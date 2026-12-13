import { Fragment } from 'react'
import { originals, portrait, type Story } from '../data/stories'
import { StoryLinks } from './StoryLinks'
export function Article({
  story,
  enquire,
}: {
  story: Story
  enquire: () => void
}) {
  const original = originals[story.slug]
  const travel = story.slug === 'about-us'
  const { lines, images, positions, captions } = original
  const content = Array.from({ length: lines.length + 1 }, (_, i) => {
    const line = lines[i]
    const photos = images.filter((_, index) => positions[index] === i)
    return (
      <Fragment key={i}>
        {photos.length > 0 && (
          <div className="original-gallery">
            {photos.map(({ file, alt }) => (
              <figure key={file}>
                <a
                  href={'./originals/' + file}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img loading="lazy" src={'./originals/' + file} alt={alt} />
                </a>
                {captions.includes(i) && <figcaption>{line}</figcaption>}
              </figure>
            ))}
          </div>
        )}
        {line && !captions.includes(i) && <p>{line}</p>}
      </Fragment>
    )
  })
  return (
    <main className="reading" id="reading" tabIndex={-1}>
      <div className="banner">
        <img
          src={'./' + story.image + '.webp'}
          srcSet={`./medium/${story.image}.webp 960w, ./${story.image}.webp 1920w`}
          sizes="100vw"
          alt=""
        />
        <div>
          <div className="eyebrow">{story.category}</div>
          <h1>{story.title}</h1>
        </div>
      </div>
      <article>
        {story.slug === 'who-i-am' && (
          <figure className="original-gallery">
            <a
              href={'./originals/' + portrait.file}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src={'./originals/' + portrait.file}
                alt={portrait.alt}
                width="420"
                height="336"
              />
            </a>
          </figure>
        )}
        {travel && (
          <aside className="rates">
            Archive · Rates were valid through 31 March 2023. Please confirm
            current prices, services and travel requirements.
          </aside>
        )}
        {content}
        <div className="flex flex-wrap items-center gap-6 mt-10">
          <button className="btn" onClick={enquire}>
            Enquire about a stay
          </button>
          <a href="#our-story" className="underline underline-offset-4">
            Back to our story
          </a>
        </div>
      </article>
      <section className="more">
        <div className="wrap">
          <h2>
            Explore <i>Aitutaki</i>
          </h2>
          <StoryLinks />
        </div>
      </section>
    </main>
  )
}
