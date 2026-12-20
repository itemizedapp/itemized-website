# Tasks

## 1. Site link constants

- [x] 1.1 Add `privacyDoc` (`https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md`) and `updateStats` (`https://updates.itemizedapp.com/stats`) to `SITE` in `src/lib/site.ts` and verify `npm run check` passes with no unused or broken types.

## 2. Privacy page

- [x] 2.1 Update `src/pages/privacy.astro` `<meta name="description">` (`<= 160` chars) and replace the outdated "no built-in telemetry or phone-home reporting" / "only when you configure or trigger optional features" copy so local SQLite storage, default-on anonymous update checks, and optional feature-triggered outbound requests are clearly distinguished. Verify no em dashes appear and `itemized` stays lowercase mid-sentence.
- [x] 2.2 Add the `#update-checks` subsection under **Your self-hosted itemized instance** in `src/pages/privacy.astro` with the 24-hour HTTPS `GET` to `https://updates.itemizedapp.com/latest.json` (3-second timeout, silent on air-gapped hosts), the 6-header `.table-wrap > table.stack-table` (no query params or body), the "What is never collected" list and automatic exclusions (`dev`, `DEMO_MODE=true`, embedded library instances), the Cloudflare Worker + D1 processing summary (`observability.enabled = false`, monthly `YYYY-MM` salted SHA-256 hashing, same-day deduplication on `(day, instance_hash)`), both opt-out methods (`DISABLE_UPDATE_CHECK=true` and **Settings -> Admin -> General -> Updates & Version**), and links to `SITE.updateStats` and `SITE.privacyDoc`. Verify heading hierarchy (`h1 -> h2 -> h3`) has no skips.
- [x] 2.3 Update **The public live demo** in `src/pages/privacy.astro` to note that `DEMO_MODE=true` disables update checks and never generates an `instance_id`, and verify the copy matches `PRIVACY.md`.

## 3. Configuration reference

- [x] 3.1 Replace `inAppEditable: boolean` with `inAppUi: 'editable' | 'when-unset' | 'env-only'` and optional `link?: { label: string; href: string }` on `EnvVar` in `src/lib/config.ts`; set `BASE_URL` and new `DISABLE_UPDATE_CHECK` (default `false`, Core category, cross-linked to `/privacy/#update-checks`) to `'when-unset'`; and update `DEMO_MODE` to note update checks are disabled. Verify TypeScript types check cleanly via `npm run check`.
- [x] 3.2 Update `src/pages/configuration.astro` to render the 3-state `In-app UI` indicator (`Editable`, `Only when unset`, `Env only`), render optional `v.link` cross-links in the Description cell, and update the `Environment variables` intro copy to mention env-only variables and env-locked overrides (`BASE_URL`, `DISABLE_UPDATE_CHECK`). Verify `DISABLE_UPDATE_CHECK` links to `/privacy/#update-checks`.

## 4. Integration and verification

- [x] 4.1 Run `npm run fetch:docs`, `npm run check`, `npm run build`, `npm run check:dist`, and `npm run test:browser`, and fix any reported errors (including link/fragment checks, SEO checks, em-dash checks, casing checks, heading hierarchy, accessibility, and mobile/desktop table widths on `/privacy/` and `/configuration/`).
