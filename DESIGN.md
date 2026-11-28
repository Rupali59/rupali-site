# Design

One page, left-aligned, content width 68ch, résumé-toned. Light and dark follow `prefers-color-scheme`.

## Tokens (`src/styles/tokens.css`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | #fbfaf7 (warm paper) | #141311 |
| `--text` | #1c1b19 | #ece8e0 |
| `--muted` | #5f5b54 | #a39d92 |
| `--rule` | #e4e0d8 | #2c2a26 |
| `--accent` | #9a3b1e (deep rust) | #e0835f |

Accent is used only for links and the focus ring.

## Contrast (WCAG, derive with `node scripts/contrast.mjs`)

| Pair | Light | Dark | Needs |
|---|---|---|---|
| text on bg | 16.49:1 | 15.20:1 | 4.5 |
| muted on bg | 6.47:1 | 6.89:1 | 4.5 |
| accent on bg | 6.67:1 | 6.70:1 | 4.5 |

`--rule` is decorative (borders only) and carries no text. No pair needed adjusting.

## Type

- Display: Fraunces Variable (self-hosted via `@fontsource-variable/fraunces`), name and h2 only, weight 600.
- Body: system-ui stack, 17px / 1.6.
- Scale: h1 `clamp(2.5rem, 7vw, 3.75rem)`, h2 1.5rem, h3 1.0625rem 650, meta 0.875rem.
- Figures and dates use `font-variant-numeric: tabular-nums`. Meta lines are small, muted, middot-separated.

## Layout

Header (name, role, location, text links, summary, Now/Before/Focus list), then h2 sections: Selected work, Experience,
Earlier projects, Skills, Education, Certifications & awards; footer. Selected work and jobs are stacked entries
divided by thin rules, not cards. Job dates sit right-aligned from 640px and stack below it. Skills are a two-column
`dl` that collapses under 640px. Earlier roles and earlier certifications are `<details>`.

## Avoided template signatures (Brittany Chiang's v4)

- no navy or teal palette; no green accent
- no numbered "01." section headings
- no fixed side rails for social links or email
- no scroll-reveal or entrance animation; no typing effect; no motion at all
- no centred hero with a greeting; no card grid for projects; no hamburger overlay nav
- no Calibre/SF Mono type pairing; no monospace labels
- no code, copy, images or colours from the template (enforced for strings by `tests/template-scan.spec.ts`)
