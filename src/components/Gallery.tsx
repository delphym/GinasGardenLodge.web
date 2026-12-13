import { gardenPhotos, insidePhotos } from '../data/photos'

const groups = [
  { title: 'Around the Garden', photos: gardenPhotos, start: 0 },
  {
    title: 'Inside the Lodges',
    photos: insidePhotos,
    start: gardenPhotos.length,
  },
]

export function Gallery({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section id="gallery">
      <div className="wrap">
        <h2 className="eyebrow">Gallery</h2>
        {groups.map(({ title, photos, start }) => (
          <div className="gallery-group" key={title}>
            <h3>{title}</h3>
            <div className="gallery grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
              {photos.map(([file, alt], i) => (
                <button key={file} onClick={() => onOpen(start + i)}>
                  <img loading="lazy" src={'./thumbs/' + file} alt={alt} />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
