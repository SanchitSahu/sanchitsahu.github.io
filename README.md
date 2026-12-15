# sanchitsahu.github.io

Personal portfolio of **Sanchit Sahu**, senior software engineer.
Live at **https://sanchitsahu.com**

Built with [Astro](https://astro.build) as a fully static site and deployed to GitHub Pages by a GitHub Actions workflow on every push to `main`. The custom domain is set in the repo under **Settings → Pages → Custom domain**.

## Design

An editorial, print-inspired layout: warm paper background, ink text and a single rust accent.
Type is set in **Newsreader** (headings) and **IBM Plex Sans / Plex Mono** (body and labels), self-hosted through Fontsource.
Light and dark themes follow the system setting and can be switched from the header. The page also has print styles.

## Structure

```
src/
  data/         site details, experience and skills (edit content here)
  components/   one component per section
  layouts/      base HTML layout, meta tags and theme script
  pages/        index and 404
  styles/       colour tokens and global styles
public/         photo, résumé PDF, favicon
```

Most content changes only touch the files in `src/data/`.

## Run locally

Requires Node.js 24 (LTS) or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve the built site
```
