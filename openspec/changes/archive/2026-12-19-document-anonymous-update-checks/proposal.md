# Proposal

## Why

`itemized` now performs a daily, anonymous, opt-out update check on standalone release builds (documented in upstream `PRIVACY.md`). That directly contradicts `/privacy/`, which currently states "Itemized has no built-in telemetry or phone-home reporting" and "Outbound network requests occur only when you configure or trigger optional features", and introduces `DISABLE_UPDATE_CHECK`, which is missing from `/configuration/`.

## What Changes

- Update `/privacy/` (`src/pages/privacy.astro`) with a full trust summary of anonymous update checks:
  - 24-hour HTTPS `GET` to `https://updates.itemizedapp.com/latest.json` (3-second timeout, silent failure on air-gapped hosts) on standalone, non-demo release builds.
  - Responsive `.stack-table` listing strictly the 6 headers sent (`X-Itemized-Instance-Id`, `X-Itemized-Version`, `X-Itemized-OS`, `X-Itemized-Arch`, `X-Itemized-Install-Method`, `User-Agent`), with no query parameters or request body.
  - Explicit list of what is never collected and automatic exclusions (`dev` builds, `DEMO_MODE=true`, embedded library instances).
  - Summary of how the open-source Cloudflare Worker + D1 receiver processes check-ins (no IP reading, `observability.enabled = false`, monthly `YYYY-MM` salted SHA-256 hashing preventing cross-month tracking, same-day deduplication on `(day, instance_hash)`).
  - Both opt-out methods (`DISABLE_UPDATE_CHECK=true` locking the UI toggle and preventing `instance_id` generation when set before first boot; and the Admin UI toggle under **Settings -> Admin -> General -> Updates & Version**).
  - Direct links to the public aggregate stats endpoint (`https://updates.itemizedapp.com/stats`) and upstream `PRIVACY.md` on GitHub (`https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md`) for auditable source links.
  - Updated `<meta name="description">` (`<= 160` chars) and Live Demo copy noting `DEMO_MODE=true` disables update checks and never generates an `instance_id`.
- Update `/configuration/` (`src/lib/config.ts` and `src/pages/configuration.astro`):
  - Add `DISABLE_UPDATE_CHECK` (default `false`, Core category, cross-linked to `/privacy/#update-checks`).
  - Note in `DEMO_MODE` that update checks are disabled.
  - Upgrade the `In-app UI` indicator from 2 states (`Editable` / `Env only`) to 3 states (`Editable` / `Only when unset` / `Env only`) so `BASE_URL` and `DISABLE_UPDATE_CHECK` match upstream `configuration.md`.
- Add `privacyDoc` (`https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md`) and `updateStats` (`https://updates.itemizedapp.com/stats`) constants to `src/lib/site.ts`.
- Refresh synced `/docs/` via `npm run fetch:docs` during implementation so `/docs/` includes upstream `DISABLE_UPDATE_CHECK` and `Updates and privacy` documentation.

### Out of Scope / Non-Goals

- Unrelated upstream environment variables (`MEDIA_PATH`, `MEDIA_MAX_FILE_SIZE`) are not added in this change.
- Pages audited and confirmed still accurate without edits: `SiteFooter.astro`, `about.astro`, `index.astro`, `features.astro`, `self-host.astro`, `security.astro`, `mobile.astro`, `label-printing.astro`, `home-assistant.astro`, and `compare/*.astro`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `project-and-trust-pages`: Update the Privacy page requirement to distinguish local SQLite storage, default-on anonymous update checks (with full trust summary, opt-out controls, public stats link, and upstream `PRIVACY.md` link), and user-triggered optional outbound features.
- `self-hosting-and-setup`: Update the Configuration page requirement to include `DISABLE_UPDATE_CHECK` (cross-linked to `/privacy/#update-checks`), update `DEMO_MODE` to note update checks are disabled, and support the 3-state `In-app UI` indicator (`Editable`, `Only when unset`, `Env only`) for `BASE_URL` and `DISABLE_UPDATE_CHECK`.

## Impact

- `src/pages/privacy.astro`
- `src/lib/config.ts`
- `src/pages/configuration.astro`
- `src/lib/site.ts`
- `public/docs/` (refreshed via `npm run fetch:docs` during implementation)
