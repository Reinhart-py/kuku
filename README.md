# kuku

One company, many faces. A growing collection of landing pages — each in its own
style, each showing off a different animation technique. Built and designed by
**Reinhart (Кири)**.

Live index lists every page. Each page lives at its own URL (`/kinetic/`,
`/particles/`, …) and is fully self-contained.

---

## Structure

```
kuku/
  index.html        → the portfolio / index (builds itself from projects.js)
  projects.js       → the list of pages (edit this to add/remove pages)
  kinetic/          → /kinetic/    01 · GSAP kinetic typography
  particles/        → /particles/  02 · tsParticles interactive field
  liquid/           → /liquid/     03 · SVG displacement (no libraries)
  stats/            → /stats/      04 · countUp.js metrics
  reveal/           → /reveal/     05 · clip-path + marquee (no libraries)
  parallax/         → /parallax/   06 · parallax + cursor image trail
  _headers          → cache headers (Cloudflare Pages / Netlify)
  _redirects        → redirect rules (Netlify / Cloudflare Pages)
```

No build step. No framework. Plain HTML/CSS/JS. Animation engines load from a CDN
(GSAP, tsParticles, countUp); everything else is hand-written.

---

## Add a new landing page (2 steps)

1. Create a folder at the repo root with an `index.html`, e.g. `/morph/index.html`.
   Copy any existing page as a starting point — each page is standalone.
2. Add one line to `projects.js`:

   ```js
   { slug: "morph", n: "07", title: "Morph", tags: ["flubber", "SVG"], accent: "#ff4d2e" }
   ```

The home page picks it up automatically. Keep accents warm / monochrome — no blue,
green or purple. No sub-descriptions under headings.

---

## Run locally

Just open `index.html` in a browser, or serve the folder:

```powershell
npx serve .
```

(Opening via `file://` works, but a local server gives the clean `/slug/` URLs.)

---

## Deploy (free)

Static files — works as-is on either host, no build command.

**Cloudflare Pages**
- Framework preset: *None*
- Build command: *(leave empty)*
- Build output directory: `/` (the repo root)
- You get `kuku.pages.dev`; point `kuku.ai` at it later.

**Netlify**
- Build command: *(leave empty)*
- Publish directory: `.`
- `_redirects` / `_headers` are picked up automatically.

---

Author: **Reinhart (Кири)** · kuku
