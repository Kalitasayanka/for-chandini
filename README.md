# A Little World for Chandini

An interactive, personalised belated birthday website built with React, Vite, Framer Motion, Lucide icons, bundled local fonts (`@fontsource`), and a custom high-DPI pastel canvas confetti engine.

## Features

- **Opening Envelope**: Full-screen stationery envelope with a 3D hinged top flap, wax seal monogram, confetti burst, and smooth fade-in transition.
- **Birthday Introduction**: Editorial animated greeting with botanical line-art and a framed keepsake Polaroid photo.
- **Appreciation Reminders**: Scroll-linked thread that reveals all six messages one by one as you scroll.
- **Interactive Flower Garden**: Four custom SVG flowers that bloom when clicked, releasing soft pastel pollen sparkles and displaying a wish beneath each flower.
- **Future Wish & Belated Note**: Featured wish section paired with an unfoldable full belated birthday stationery letter.
- **Birthday Cake Finale**: Twilight two-tier cake with five individually clickable flickering candles, rising smoke wisps, confetti celebration, closing message, and replay controls.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

> On Windows PowerShell where script execution policy restricts `npm.ps1`, use `npm.cmd` instead (e.g., `npm.cmd run dev`).

## GitHub Pages Deployment

This repo includes `.github/workflows/deploy.yml` and `base: './'` in `vite.config.js`. Once pushed to `main`, enable **Settings → Pages → Build and deployment → Source: GitHub Actions** in your GitHub repository to publish the live site.
