# Chill Corner · Café & Restaurant

A single-page landing site for a café concept, built with React and Tailwind CSS as a portfolio project.
Menu items and prices are illustrative.

## What's on the page

- **Hero** with the best-selling dish and a WhatsApp reservation link
- **Menu** rendered as real HTML (drinks and food with prices), not an image
- **Services**: breakfast, cooked-to-order food, delivery, events and catering
- **Gallery** and **guest reviews** linked to their TikTok sources

## Decisions worth noting

- **Palette from the logo**: deep teal `#104850` and cyan `#1AA2C0` from the logo, cream paper from the original menu card, citrus as the single accent for prices. Tokens live in `tailwind.config.js`.
- **Type**: Fraunces for headings (warm serif that suits a café menu), Rubik for body text.
- **Images**: all photos are WebP, resized to the size they are shown at (about 27 MB of JPG/PNG down to about 1 MB). The hero image loads with `fetchpriority="high"`; everything below the fold is lazy-loaded, and every image has width/height set to avoid layout shift.
- **WhatsApp links** are built in one place (`src/contact.js`). `wa.me` only accepts the number as digits, and a test guards that format.

## Scripts

```bash
npm install
npm start       # dev server on http://localhost:3000
npm test        # run tests
npm run build   # production build in /build
```
