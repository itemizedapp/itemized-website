# Tasks

## 1. Icon and Styles

- [x] 1.1 Add a `globe` SVG icon path to `src/components/Icon.astro` and add wrapping pill styles (`.lang-list`, `.lang-chip`) in `src/styles/site.css` reusing theme tokens (`--surface`/`--sunken`, `--border`, `--text`/`--strong`) for >= 4.5:1 contrast in light and dark modes; verify no horizontal overflow rules are violated.

## 2. Features Page

- [x] 2.1 Export `SUPPORTED_LANGUAGES` (all 18 native names matching `itemized/web/src/i18n/languages.ts`) from `src/lib/features.ts` and add a dedicated `languages` `FeatureGroup` (`id: 'languages'`, `kicker: 'Languages'`, `icon: 'globe'`) right after `accounts-and-sso` with three cards covering embedded lazy-loaded languages (zero external CDN), per-user UI preference with browser auto-detection and locale formatting, and Household Language for OpenFoodFacts, AI naming, and receipt matching (no em dashes, lowercase `itemized` mid-sentence, no currency count callouts).
- [x] 2.2 Update `src/pages/features.astro` to render the wrapping `<ul class="lang-list" aria-label="Supported languages">` list of native language names and secondary CTA links to `/docs/configure/settings.html` and `/docs/configure/upc-and-ai.html#household-language-behavior` inside the `#languages` section; verify both links match the `v1.23.0` docs bundle paths.

## 3. Home Page

- [x] 3.1 Update `src/pages/index.astro` to mention 18 built-in languages with per-user preferences and browser auto-detection in the household ownership pillar and add the corresponding entry to `SoftwareApplication` JSON-LD `featureList` (leaving `<title>` and `<meta name="description">` unchanged, without em dashes or mid-sentence capitalized `Itemized`); verify JSON-LD parses cleanly.

## 4. Configuration Page

- [x] 4.1 Add `DEFAULT_LANGUAGE` (`category: 'core'`, `defaultValue: '(auto / browser)'`, `inAppUi: 'when-unset'`, link to `${NAV.docs}configure/settings.html`) to `ENV_VARS` in `src/lib/config.ts`, describing `auto` and the 18 supported locale codes and noting it locks the Household Language control when set.
- [x] 4.2 Update `src/pages/configuration.astro` to include `DEFAULT_LANGUAGE` in the `#env-vars` lede alongside `BASE_URL` and `DISABLE_UPDATE_CHECK`, broaden `#in-app-settings` from "In-app settings for prices and receipts" to "In-app settings", and add a **Household Language** bullet explaining `Settings -> General` vs. per-user UI language selection under `Settings -> Account & Preferences` (keeping existing Currency and Receipt Matching Model bullets intact without currency count callouts); verify no em dashes or mid-sentence capitalized `Itemized`.

## 5. Verification

- [x] 5.1 Run `npm run fetch:docs`, `npm run check`, `npm run build`, `npm run check:dist`, and `npm run test:browser`, fixing any reported errors across SEO (em dashes, brand casing, heading order, description length, JSON-LD), links, accessibility, no-JS rendering, and responsive viewport widths (including 320px/390px/768px/1280px wrapping of `.lang-list`).
