# Gina’s Garden Lodges

React 19, TypeScript 7, Vite 8 and Tailwind CSS 4 with the React and Tailwind Vite plugins. Use Node 22.12+ and `npm ci`, then `npm run dev`. Run `npm run build` to type-check and create dist for static hosting. The production preview can be served with `npm run preview`.

The enquiry form builds a mailto draft. It does not transmit information to a server, charge guests or reserve rooms. The selected theme is stored locally. Review the accommodation details, contact address and permission to publish with the property owner before public release.

Property details from https://ginasaitutaki.com/. The eight photographs, three additional Hero frames and 27.5-second film are from Daniel’s September 2026 DJI album. Only optimised derivatives are included. The film loads when opened and has an original synthesized instrumental score. Full-size WebP images open from gallery thumbnails. The local, Git-ignored `media-archive/` holds the prior assets. They can also be retrieved from `public/` at commit `0406b88`.

## Original website content

The six original articles are in `src/data/content.json`. Their 22 images are in `public/originals/`. Our Story opens the articles, including the original homepage. The five original WordPress paths redirect to their articles in the production build. The About Us rates expired in March 2023.

Run npm run build and open dist/Preview.html for an offline preview.
