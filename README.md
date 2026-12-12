# Gina’s Garden Lodges

React, TypeScript, Vite and Tailwind CSS. Use Node 22.12+ and npm ci, then npm run dev. Run npm run build to type-check and create dist for static hosting. The production preview can be served with npx vite preview.

The enquiry form builds a mailto draft. It does not transmit information to a server, charge guests or reserve rooms. The selected theme is stored locally. Review the accommodation details, contact address and permission to publish with the property owner before public release.

Property details from https://ginasaitutaki.com/. The eight images and 37-second silent film are from Daniel’s September 2026 DJI album. Only optimised derivatives are included. The film loads when opened.

## Original website migration

The six original articles and 22 original images are included in public/originals. Our Story opens the articles, including the original homepage. The five original WordPress paths redirect to their articles in the production build. The About Us rates expired in March 2023.

Run npm run build and open dist/Preview.html for an offline preview. Run python3 -B test_migration.py to test the importer. To repeat the import, back up and move public/originals first, then run npm run migrate with Python 3.10+ and network access. Compare the result to the backup before rebuilding.
