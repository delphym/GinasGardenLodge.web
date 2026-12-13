import { StoryLinks } from './StoryLinks'
export function OurStory({ enquire }: { enquire: () => void }) {
  return (
    <section id="our-story" className="text-center">
      <div className="wrap">
        <img className="w-16 mx-auto mb-6" src="./flower.svg" alt="" />
        <div className="eyebrow">Our story</div>
        <h2>
          At home in <i>Tautu</i>
        </h2>
        <p className="max-w-2xl mx-auto">
          Queen Manarangi Tutai, a traditional leader on Aitutaki, welcomes
          guests to lodges built on her family's land. The gardens are a quiet
          place for families and independent travellers to settle into village
          life.
        </p>
        <StoryLinks />
        <div className="mt-8">
          <button className="btn" onClick={enquire}>
            Enquire now
          </button>
        </div>
      </div>
    </section>
  )
}
