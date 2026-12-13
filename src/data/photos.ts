import { lodgePhotos } from './stories'

const [entrance, grounds, ...interiors] = lodgePhotos.map(({ file, alt }) => [
  'originals/' + file,
  alt,
])

export const gardenPhotos = [
  ['garden.webp', 'Flowering trees beside the lodge verandahs'],
  ['aerial.webp', 'The four lodges among the palms in Tautu'],
  ['lawn.webp', 'Morning light across the lawn'],
  ['sunrise.webp', 'Sunrise over the lodges and lagoon'],
  entrance,
  grounds,
  ['palms.webp', "A bird's-eye view of the gardens"],
  ['palm-alley.webp', 'A pathway lined with palm trees'],
]

export const insidePhotos = [
  ['steps.webp', 'Coconuts by the front steps'],
  ['lodge.webp', 'A green verandah facing the garden'],
  ...interiors,
]

export const photos = [...gardenPhotos, ...insidePhotos]

export const heroPhotos = [
  gardenPhotos[0],
  gardenPhotos[1],
  ['verandahs.webp', 'Green lodge verandahs beside the sunlit lawn'],
  gardenPhotos[2],
  ['rooftops.webp', 'Lodge roofs framed by coconut palms from above'],
  ['sandbar.webp', 'A sandbar in the turquoise waters of Aitutaki Lagoon'],
  [
    'lagoon-view.webp',
    'View of the lagoon toward the main island and the lodge',
  ],
  ['palm-grove.webp', 'The four lodges nestled among the palms from above'],
  ['morning-garden.webp', 'Morning light across the lawn and green verandahs'],
  ['above-lawn.webp', 'Looking down over the garden and lodge roofs'],
]
