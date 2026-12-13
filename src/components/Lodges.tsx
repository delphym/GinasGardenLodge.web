import { photos } from '../data/photos'
export function Lodges({ enquire }: { enquire: () => void }) {
  return (
    <section id="the-lodges" className="split wrap">
      <img
        className="feature"
        src="./aerial.webp"
        srcSet="./medium/aerial.webp 960w, ./aerial.webp 1920w"
        sizes="(max-width: 760px) 90vw, 45vw"
        alt={photos[1][1]}
      />
      <div>
        <div className="eyebrow">The lodges</div>
        <h2>
          Kia orana <i>& welcome</i>
        </h2>
        <p>
          Four lodges share a garden on the edge of Tautu. Start the day on your
          own verandah, pick up fresh produce at the market in Arutanga and cook
          at your own pace.
        </p>
        {[
          [
            'Why stay here?',
            <>
              Locally owned and built on family land, Gina's welcomes children
              of every age.{' '}
              <a className="underline" href="#read/why-stay-with-us">
                Discover life in Tautu
              </a>
              .
            </>,
          ],
          [
            'Beds & guests',
            "Each lodge sleeps up to four adults, or three adults and two children. There's a double and a single downstairs, with two singles in the loft.",
          ],
          [
            'Kitchen & bathroom',
            'Each lodge has a fridge, stovetop, toaster and tea and coffee facilities, plus a private bathroom with a hot shower. Meals are self-catered.',
          ],
          [
            'Comfort & housekeeping',
            'Screened windows, fans, a 32-inch Android TV with local Araura channels and locally tie-dyed fabrics furnish each lodge. A Vodafone Wi-Fi hotspot is available on site. Housekeeping runs Monday to Saturday.',
          ],
        ].map(([title, text]) => (
          <details key={String(title)}>
            <summary>{title}</summary>
            <p>{text}</p>
          </details>
        ))}
        <p className="mt-5">
          Credit cards are welcome.{' '}
          <a className="underline underline-offset-4" href="#read/about-us">
            Travel information and rates
          </a>
        </p>
        <button className="btn mt-2" onClick={enquire}>
          Enquire about a stay
        </button>
      </div>
    </section>
  )
}
