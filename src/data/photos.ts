import { lodgePhotos } from './stories'

const [entrance, grounds, ...interiors] = lodgePhotos.map(({ file, alt }) => [
  'originals/' + file,
  alt,
])

export const gardenPhotos = [
  ['garden.jpg', 'Flowering trees beside the lodge verandahs'],
  ['aerial.jpg', 'The four lodges among the palms in Tautu'],
  ['lawn.jpg', 'Morning light across the lawn'],
  ['sunrise.jpg', 'Sunrise over the lodges and lagoon'],
  entrance,
  grounds,
  ['palms.jpg', 'A bird’s-eye view of the gardens'],
  ['lagoon.jpg', 'The coast of Aitutaki'],
]

export const insidePhotos = [
  ['steps.jpg', 'Coconuts by the front steps'],
  ['lodge.jpg', 'A green verandah facing the garden'],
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
]
