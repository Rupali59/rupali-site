# personal_website

Rupali Bhatnagar's one-page personal site: Astro 7, static output, TypeScript strict, no UI framework, no analytics.
Original design; nothing from the Gatsby template this repo was forked from is reused (see `DESIGN.md`).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | dev server on port **3040** |
| `npm run build` | static build to `dist/` |
| `npm run preview` | serve `dist/` on port 3040 |
| `npm run check` | `astro check` (types) |
| `npm test` | builds, serves on 3040 and runs the Playwright suite: smoke, axe WCAG 2.2 AA at 1280 and 390 px, and a scan that no template string survives in `dist/` |
| `npm run og` | regenerates `public/og.png` (needs `npx playwright install chromium`) |

Port 3040 is registered in `scripts/execution/ports.yml` at the hub.

## Content

`src/data/profile.ts` restates the claims of the profile README (`Rupali59/README.md`). It is the only content
source; add nothing that is not in that README. The two are coupled by a propagate edge, so a figure changed in one
must change in the other.

## Deploy

Planned host: Cloudflare Pages (project `rupali-bhatnagar`), deploy not configured yet. The site URL in
`astro.config.mjs`, `public/robots.txt` and the OG tags is a placeholder (`https://rupali-bhatnagar.pages.dev`)
until the project and domain exist. `public/_headers` carries the security headers and the long cache for `/_astro/*`.
