# Portfolio — Papa Alioune Touré

Bilingual (FR/EN) portfolio site. Built with Nuxt 4 and statically generated.

The design direction, content plan and constraints live in
[`docs/design-brief.md`](docs/design-brief.md). Read it before making design or
content changes.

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

Netlify, configured in [`netlify.toml`](netlify.toml): `npm run generate` with
the `netlify_static` Nitro preset, publishing `dist`. Connect the repository in
the Netlify UI and no further setup is needed.

## Repository layout

- `app/` — Nuxt application
- `public/` — static assets served as-is
- `docs/` — design brief and project documentation
- `archive/` — the previous (2024) Gatsby portfolio, kept for reference
