# Proposal

## Why

Itemized ships 18 built-in UI and household languages (`v1.23.0`), but `itemizedapp.com` currently has no mention of multi-language support on `/` or `/features/` and omits `DEFAULT_LANGUAGE` from `/configuration/`. Prospective self-hosters visiting the site cannot tell that itemized supports their language or how per-user and household language settings behave.

## What Changes

- Add a `globe` icon to `src/components/Icon.astro`.
- Add a dedicated **Languages** feature group (`#languages`) in `src/lib/features.ts` and `src/pages/features.astro` (with compact wrapping pill styling in `src/styles/site.css`), highlighting 18 embedded languages with zero external CDN, per-user UI language with browser auto-detection and locale-aware date, number, and list formatting, and Household Language for OpenFoodFacts, optional AI naming, and receipt matching. Display all 18 native language names and link to `/docs/configure/settings.html` and `/docs/configure/upc-and-ai.html#household-language-behavior`.
- Add a concise mention of 18 built-in languages on the Home page (`src/pages/index.astro`) within the household ownership pillar and in the `SoftwareApplication` JSON-LD `featureList`.
- Add `DEFAULT_LANGUAGE` (`core`, `inAppUi: 'when-unset'`, default `(auto / browser)`) to `ENV_VARS` in `src/lib/config.ts`, update the `/configuration/` environment intro paragraph to include `DEFAULT_LANGUAGE` alongside `BASE_URL` and `DISABLE_UPDATE_CHECK`, and document **Household Language** under `#in-app-settings` in `src/pages/configuration.astro`.
- Out of scope: currency count callouts (kept implicit), comparison page rewrites, or translating the marketing website itself.

## Capabilities

### New Capabilities

### Modified Capabilities

- `landing-and-features`: Update marketing voice claims, Home page ownership pillar and JSON-LD `featureList`, and Features page groups to include the dedicated **Languages** section with all 18 native language names.
- `self-hosting-and-setup`: Update `/configuration/` requirements to document `DEFAULT_LANGUAGE` (`Only when unset`) in the Core server table and **Household Language** under `#in-app-settings`.

## Impact

- `src/components/Icon.astro`
- `src/lib/features.ts`
- `src/pages/features.astro`
- `src/styles/site.css`
- `src/pages/index.astro`
- `src/lib/config.ts`
- `src/pages/configuration.astro`
- No breaking changes; links target docs pages already present in the `v1.23.0` docs bundle.
