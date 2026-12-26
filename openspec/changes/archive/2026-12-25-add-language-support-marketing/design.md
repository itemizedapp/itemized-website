# Design

## Context

See `proposal.md` for motivation. All non-docs pages in `itemized-website` are verified by `scripts/checks/seo.mjs` and `scripts/checks/links.mjs`, which enforce:
- Zero em dashes (`\u2014`, `&mdash;`, `&#8212;`, `&#x2014;`) in non-docs HTML.
- Lowercase `itemized` everywhere except sentence starts.
- No skipped heading levels inside `<main>`.
- `<meta name="description">` kept at or below 160 characters (hard check fails above 165).
- Every `/docs/...` link resolves against the `v1.23.0` tarball fetched by `npm run fetch:docs` (both `/docs/configure/settings.html` and `/docs/configure/upc-and-ai.html#household-language-behavior` exist in `v1.23.0`).

## Goals / Non-Goals

**Goals:**
- Give multi-language support a clear, scannable home on `/features/` with all 18 native language names.
- Mention multi-language support lightly on `/` and in structured data without adding layout bloat.
- Bring `/configuration/` into parity with upstream `configuration.md` for `DEFAULT_LANGUAGE` and **Household Language**.
- Preserve zero-JS functionality, WCAG contrast in light and dark modes, and zero horizontal overflow across viewports.

**Non-Goals:**
- Adding currency count callouts (currencies stay implicit).
- Updating comparison pages or translating the marketing site.
- Requiring any new app release or docs tarball changes.

## Decisions

1. **Dedicated `#languages` group on `/features/`**
   - Export `SUPPORTED_LANGUAGES` (all 18 native names matching `itemized/web/src/i18n/languages.ts`) from `src/lib/features.ts`.
   - Add a `globe` icon path in `src/components/Icon.astro`.
   - Insert a new `FeatureGroup` (`id: 'languages'`, `kicker: 'Languages'`, `icon: 'globe'`) right after `accounts-and-sso` (before `self-hosting`) with three concise cards:
     - *18 built-in languages, zero external CDN*: Embedded in the single Go binary and lazy-loaded on demand.
     - *Per-user preference and locale formatting*: Each household member chooses a personal UI language or inherits the browser or household default, synchronizing dates, numbers, and alphabetical sorting.
     - *Household Language for barcode lookup and AI*: A shared Household Language (`Settings -> General` or `DEFAULT_LANGUAGE`) drives OpenFoodFacts localized titles, optional AI product naming and reclassification, and receipt parsing (including comma decimals and localized units) without fragmenting shared catalog names.
   - In `src/pages/features.astro`, render a compact wrapping `<ul class="lang-list" aria-label="Supported languages">` of the 18 native names styled as subtle pills in `src/styles/site.css` (using `--surface`/`--sunken`, `--border`, and `--text`/`--strong`), followed by secondary CTA links to `/docs/configure/settings.html` and `/docs/configure/upc-and-ai.html#household-language-behavior`.
   - *Alternative considered*: Folding languages into the `accounts-and-sso` group. Rejected because a dedicated `#languages` section gives visitors a direct anchor link and room to display all 18 native names cleanly.

2. **Lightweight Home page (`/`) integration**
   - Update the `Household accounts and OIDC SSO` ownership pillar in `src/pages/index.astro` (title/body) to mention 18 built-in languages with per-user preferences and browser auto-detection.
   - Add `"18 built-in UI and household languages with per-user preferences and browser auto-detection"` to `SoftwareApplication.featureList` in JSON-LD.
   - Leave `<title>` and `<meta name="description">` unchanged (already concise and within 160 characters).

3. **Configuration parity on `/configuration/`**
   - Add `DEFAULT_LANGUAGE` to `ENV_VARS` in `src/lib/config.ts` with `category: 'core'`, `defaultValue: '(auto / browser)'`, `inAppUi: 'when-unset'`, and link to `${NAV.docs}configure/settings.html`, explaining that setting it (including `auto`) overrides and locks the **Household Language** selector in Settings.
   - Update the `#env-vars` lede in `src/pages/configuration.astro` to list `BASE_URL`, `DEFAULT_LANGUAGE`, and `DISABLE_UPDATE_CHECK` as editable only when unset in the environment.
   - Rename `#in-app-settings` heading from `In-app settings for prices and receipts` to `In-app settings` and add a **Household Language** bullet explaining `Settings -> General` (defaulting to Auto / browser language, driving OpenFoodFacts, AI naming, and receipt matching, while individual users can choose their own UI language under `Settings -> Account & Preferences`). Keep the existing Currency and Receipt Matching Model bullets intact without adding currency count callouts.

## Risks / Trade-offs

- **Native-script wrapping on narrow screens** → Use flexbox wrapping (`display: flex; flex-wrap: wrap; gap: 0.5rem`) on `.lang-list` so CJK, accented Latin, and multi-word labels (`Português (Brasil)`, `Norsk bokmål`) wrap cleanly at 320px/390px/768px/1280px with zero horizontal overflow.
- **Automated style checks** → Keep all new copy free of em dashes and mid-sentence capitalized `Itemized` so `npm run check:dist` passes.
- **Upstream locale list drift** → `itemized-website` does not share a runtime package with `itemized`; `SUPPORTED_LANGUAGES` mirrors `itemized/web/src/i18n/languages.ts` and should be updated when future app releases add locales.
