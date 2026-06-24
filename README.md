# sprig-site

A clean redesign of the Sprig marketing site, built fresh so it stays free of the
legacy code in the current repo. Keeps the interactive 3D Sprig model that people like.

## Stack

- Astro (static output, no SSR data dependencies)
- three.js for the interactive Sprig model (`/sprig.glb`, DRACO compressed)
- The Billy display font and Sprig branding assets, served from `public/`

## Run it

```bash
bun install
bun dev
```

Then open the dev server URL it prints (defaults to http://localhost:4321).

## Pages

- `/` is the main homepage, the "Maker's Workbench" direction: light and dark themes,
  the real Sprig model annotated with component callouts that track it as it moves.
- `/alt` is the "Arcade" direction kept for comparison: the same model free spinning
  in a neon spotlight.

Both let you drag the model to orbit it on both axes.

## Layout

```
public/            fonts, branding, sprig.glb, spec icons, game thumbnails
src/pages/
  index.astro      homepage (Maker's Workbench)
  alt.astro        alternate direction (Arcade)
```
