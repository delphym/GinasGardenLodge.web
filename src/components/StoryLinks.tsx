import { stories, originals, portrait } from '../data/stories'
export function StoryLinks() {
  return (
    <div className="stories">
      {stories.map((c) => (
        <a key={c.slug} href={'#read/' + c.slug}>
          <img
            loading="lazy"
            src={
              './thumbs/originals/' +
              (c.slug === 'who-i-am' ? portrait : originals[c.slug].images[0])
                .file
            }
            alt=""
          />
          <span>{c.title}</span>
        </a>
      ))}
    </div>
  )
}
