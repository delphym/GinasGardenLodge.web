import { lodgePhotos } from './stories'
export const photos = [
  ['garden.jpg', 'Flowering trees beside the lodge verandahs'],
  ['aerial.jpg', 'The four lodges among the palms in Tautu'],
  ['lawn.jpg', 'Morning light across the lawn'],
  ['sunrise.jpg', 'Sunrise over the lodges and lagoon'],
  ['lodge.jpg', 'A green verandah facing the garden'],
  ['steps.jpg', 'Coconuts by the front steps'],
  ['palms.jpg', 'A bird’s-eye view of the gardens'],
  ['lagoon.jpg', 'The coast of Aitutaki'],
  ...lodgePhotos.map(({ file, alt }) => ['originals/' + file, alt]),
]
export const heroPhotos = photos.slice(0, 3)
