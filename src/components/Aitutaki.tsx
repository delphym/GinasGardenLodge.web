import { Icon } from './Icon'
import { photos } from '../data/photos'
export function Aitutaki() {
  return (
    <section id="aitutaki" className="wrap split">
      <div>
        <div className="eyebrow">Aitutaki, Cook Islands</div>
        <h2>
          From garden <i>to lagoon</i>
        </h2>
        <p>
          It’s a five-minute walk to the village shops and ten minutes on foot
          to Tautu Landing for a swim or a picnic. Arutanga’s harbour and market
          are a ten-minute drive away.
        </p>
        <p>
          Ask your host to help arrange a lagoon cruise, fishing trip, dive or
          island night.
        </p>
        <p>
          <a
            className="underline underline-offset-4"
            href="#read/a-history-of-aitutaki"
          >
            Read the history of Aitutaki
          </a>
        </p>
        <a
          className="inline-flex items-center gap-2 underline underline-offset-4"
          href="https://www.google.com/maps/search/?api=1&query=Gina%27s+Garden+Lodges+Aitutaki"
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="pin" />
          View on Google Maps
        </a>
      </div>
      <img
        className="feature"
        loading="lazy"
        src="./sunrise.webp"
        srcSet="./medium/sunrise.webp 960w, ./sunrise.webp 1920w"
        sizes="(max-width: 760px) 90vw, 45vw"
        alt={photos[3][1]}
      />
    </section>
  )
}
