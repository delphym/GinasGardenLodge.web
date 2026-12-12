import { photos } from '../data/photos'
export function Gallery({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section id="gallery">
      <div className="wrap">
        <div className="eyebrow">Gallery</div>
        <h2>
          The lodges <i>and gardens</i>
        </h2>
        <div className="gallery grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {photos.map(([file, alt], i) => (
            <button key={file} onClick={() => onOpen(i)}>
              <img loading="lazy" src={'./' + file} alt={alt} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
