# Portfolio — Papa Alioune Touré

Bilingual (FR/EN) portfolio site. Built with Nuxt 4 and statically generated.

The design direction, content plan and constraints live in
[`docs/design-brief.md`](docs/design-brief.md). Read it before making design or
content changes. The page implements the "strip-woven minimalism" comps from the
Claude Design project *CSS vanilla vs trois héros* (`Portfolio.dc.html`): hero
`6f`/`1b`, mobile pages `3a`/`3b`, desktop `4a`, mobile menu `4b`, share image
`5a`, tokens `1a`.

## How it is put together

- **Styling** — vanilla CSS with custom properties in
  [`app/assets/css/main.css`](app/assets/css/main.css). Every colour, type step
  and woven pattern is a token, so a light mode later is a value swap.
- **Copy** — typed objects in [`app/content`](app/content), one per locale,
  written natively in French and English rather than translated. Sentences that
  highlight a run of text are modelled as segments so nothing needs `v-html`.
- **Decoration** — the woven strips are `repeating-linear-gradient`, the bogolan
  edge is a ~400-byte inline SVG faded out with `mask-image`. No image assets,
  no 3D, CSS-only transitions that respect `prefers-reduced-motion`.
- **Fonts** — Ojuju, Space Grotesk, Instrument Sans and IBM Plex Mono, downloaded
  and self-hosted at build time by `@nuxt/fonts`; the site makes no third-party
  requests at runtime.

## Requirements

Node 22.

## Setup

```bash
npm install
```

> If a fresh clone fails with `Cannot read properties of null (reading 'edgesOut')`,
> that's an npm 10.9.2 bug on this dependency graph. `npm ci` (which uses the
> committed lockfile) works, as does `npm install --legacy-peer-deps`.

## Development

```bash
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run generate # static output in .output/public
npm run preview
```

## Deployment

Live at **https://papa-alioune-toure.netlify.app**.

Netlify builds `main` on every push, configured in
[`netlify.toml`](netlify.toml): `npm run generate` with the `netlify_static`
Nitro preset, publishing `dist`.

Canonical URLs, `hreflang` and the OpenGraph image need an absolute origin. It
defaults to `https://papatoure.dev`; once the domain is settled, set
`NUXT_PUBLIC_SITE_URL` in the Netlify environment instead of editing the config.

## Localisation

French is the default locale and is served from `/`; English lives under `/en`.
Both routes are prerendered, with `hreflang` alternates and a canonical link.

## Repository layout

- `app/` — Nuxt application
  - `assets/css/main.css` — design tokens and all styling
  - `content/` — FR and EN copy as typed objects
  - `components/` — one component per page section
- `public/` — static assets served as-is (photos, resume PDF, share image)
- `docs/` — design brief and project documentation
- `archive/` — the previous (2024) Gatsby portfolio, kept for reference
