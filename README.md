# HomeMod — 3D Modeling, Rendering & XR Website

A high-performance marketing site for an architectural visualization studio.  
Built with **React + Vite + TypeScript**, **Tailwind CSS**, and **Framer Motion**, with video sections, sticky/scroll interactions, and image masonry.

## Features

- Responsive, accessible UI with Tailwind
- Animated hero and Featured Reel (scroll-zoom video)
- Device showcase with auto-cycle + play/pause when in view
- Masonry portfolio grid with “Show more” (lazy-loaded)
- SEO meta tags + favicons + OG image
- Email contact form via EmailJS
- Performance-minded (WebP images, preloading where useful)

## Tech Stack

- React 18, TypeScript
- Vite
- Tailwind CSS
- Framer Motion / GSAP (masonry animations)
- EmailJS (contact form)
- ESLint + Prettier (optional)

## Project Structure

public
/favicons
/images
/media
/src
/components
/sections
/hooks
main.tsx
index.css

## Environment Variables

Create an `.env` file (do **not** commit it) based on the example:

```bash
# .env
VITE_EMAILJS_SERVICE_ID=xxxx
VITE_EMAILJS_TEMPLATE_ID=xxxx
VITE_EMAILJS_PUBLIC_KEY=xxxx
```

## Scripts

```
# install
npm install

# dev
npm run dev

# typecheck (optional if configured)
npm run typecheck

# build
npm run build

# preview build locally
npm run preview

```

## SEO

    •	Edit index.html <title>, <meta name="description">, OG/Twitter cards.
    •	Place favicons and site.webmanifest in /public/favicons/.
    •	Provide a 1200×630 OG image at /public/og/og-image.jpg.

## Troubleshooting

    •	Slow pages: convert big PNG/JPG to WebP, compress videos, ensure lazy loading is on.
    •	Favicons not showing: paths must be /favicons/... from public/.
    •	Email not sending: check EmailJS keys and template fields.
