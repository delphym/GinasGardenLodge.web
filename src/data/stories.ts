import content from './content.json'

type Original = {
  lines: string[]
  positions: number[]
  captions: number[]
  images: { file: string; alt: string }[]
}
export const originals: Record<string, Original> = content
// The homepage ends with the tourism badge and Queen Manarangi's portrait.
export const portrait = originals.home.images.at(-1)!
export const lodgePhotos = originals.home.images.slice(0, -2)
const chapters = [
  {
    slug: 'why-stay-with-us',
    title: 'Why Stay With Us?',
    image: 'garden',
    category: 'Staying at Gina’s',
  },
  {
    slug: 'about-us',
    title: 'About Us',
    image: 'lawn',
    category: 'Plan your stay',
  },
  {
    slug: 'a-history-of-aitutaki',
    title: 'A History of Aitutaki',
    image: 'lagoon',
    category: 'Island history',
  },
  {
    slug: 'who-i-am',
    title: 'Who I am',
    image: 'palms',
    category: 'Meet your host',
  },
  {
    slug: 'my-efforts-for-my-people',
    title: 'My Efforts for My People',
    image: 'sunrise',
    category: 'Community',
  },
]
const home = {
  slug: 'home',
  title: 'Gina’s Garden Lodges',
  image: 'lodge',
  category: 'About the lodges',
}
export const stories = [home, ...chapters]
export type Story = (typeof stories)[number]
