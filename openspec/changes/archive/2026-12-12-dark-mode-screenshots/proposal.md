# Proposal

## Why

The `itemized-website` marketing site adapts to a visitor's system `prefers-color-scheme: light | dark` preference via CSS custom properties, but every embedded product screenshot on marketing pages is light-only, creating jarring bright panels in dark mode. In addition, `openspec/config.yaml` currently has no `apply` guidance to ensure freshly built docs/screenshots and site verification checks are run when applying OpenSpec changes.

## What Changes

- Introduce a reusable `src/components/Screenshot.astro` component that renders native HTML `<picture>` with `<source media="(prefers-color-scheme: dark)" srcset="/docs/assets/<name>-dark.png" />` and `<img src="/docs/assets/<name>.png" ... />` (zero JavaScript, live OS theme switching, strict mode always emitting the dark `<source>`).
- Replace direct screenshot `<img>` elements on all marketing pages (`/`, `/features/`, `/label-printing/`, `/mobile/`) with `<Screenshot>` and ensure `<picture>` renders cleanly as a block element inside `.lp-stage` and `.shot-stage` in `src/styles/site.css`.
- Extend `scripts/checks/links.mjs` to validate `source[srcset]` references in `dist/` so missing dark screenshots fail `npm run check:dist`.
- Add Playwright verification asserting that marketing-page screenshots select the light asset under `colorScheme: 'light'` and the dark asset under `colorScheme: 'dark'` (including with JavaScript disabled).
- Configure `openspec/config.yaml` (`rules.tasks` and `operations.apply.guidance`) to run `npm run fetch:docs` along with build and verification checks (`npm run check`, `npm run build`, `npm run check:dist`, `npm run test:browser`) on every OpenSpec apply.

**Out of scope:** Static `/docs/` pages, `README.md`, and in-app `/help` remain light-only for now; `public/og-card.png` and JSON-LD `screenshot` continue using the canonical light `inventory.png`. Companion capture of `*-dark.png` assets lives in the `../itemized` change `dark-mode-screenshots`, which must publish an `itemized-docs.tar.gz` release containing `*-dark.png` before merging this repository's PR in CI.

## Capabilities

### New Capabilities

<!-- None -->

### Modified Capabilities

- `site-chrome-and-design`: Product screenshots embedded on marketing pages (`/`, `/features/`, `/label-printing/`, `/mobile/`) follow the visitor's system `prefers-color-scheme` preference via native `<picture>` without JavaScript.
- `landing-and-features`: The Home (`/`) hero stage and Features (`/features/`) screenshot stages render `<picture>` pairing each light `/docs/assets/<name>.png` with `/docs/assets/<name>-dark.png` for `(prefers-color-scheme: dark)`.
- `static-build-and-verification`: Post-build link checks strictly validate `source[srcset]` references in `dist/`, and browser verification asserts light vs. dark screenshot selection across marketing pages including with JavaScript disabled.

## Impact

- `src/components/Screenshot.astro` (new)
- `src/pages/index.astro`, `src/pages/features.astro`, `src/pages/label-printing.astro`, `src/pages/mobile.astro`
- `src/styles/site.css`
- `scripts/checks/links.mjs`
- `tests/` (Playwright light/dark screenshot verification)
- `openspec/config.yaml`
