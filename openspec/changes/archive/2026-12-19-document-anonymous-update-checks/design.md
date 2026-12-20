# Design

## Context

See `proposal.md` for motivation and scope. Existing site conventions that shape this implementation:

- `src/lib/site.ts` centralizes external repository and service URLs (`SITE`) and internal routes (`NAV`).
- `src/pages/privacy.astro` uses the `.prose` container and separates the marketing site (`itemizedapp.com`), self-hosted instance data flows, and the public live demo.
- `src/styles/site.css` already provides `.table-wrap`, `.stack-table` (with `code { overflow-wrap: anywhere }` below `768px`), `.badge`, and `.callout`.
- `src/lib/config.ts` currently types `inAppEditable: boolean`, which can only render `Editable` or `Env only`.
- `scripts/checks/seo.mjs` enforces zero em dashes in non-docs HTML, lowercase `itemized` mid-sentence, `<meta name="description">` `<= 165` chars (specs target `<= 160`), and non-skipped heading hierarchy inside `<main>`.
- `public/docs/` is generated from the sibling `itemized` repo (`../itemized/dist/docs` locally, or latest release tarball in CI) via `npm run fetch:docs`.

## Goals / Non-Goals

**Goals:**
- Give self-hosters a complete, transparent, single-page trust summary of anonymous update checks at `/privacy/#update-checks` without requiring them to click away, while still linking to live aggregate stats and upstream `PRIVACY.md` for auditable source code.
- Keep `/configuration/` accurate and consistent with upstream `configuration.md` for `DISABLE_UPDATE_CHECK`, `BASE_URL`, and `DEMO_MODE`.
- Reuse existing CSS primitives (`.table-wrap`, `.stack-table`, `.badge`, `.prose`) with no stylesheet changes required.

**Non-Goals:**
- Refactoring `src/styles/site.css` or adding new layout components.
- Adding unrelated env vars (`MEDIA_PATH`, `MEDIA_MAX_FILE_SIZE`) or modifying pages already verified accurate.

## Decisions

### 1. `/privacy/` structure and `#update-checks` anchor
Keep **This website (itemizedapp.com)** unchanged at the top. Under **Your self-hosted itemized instance**:
1. Local SQLite storage overview (removing the outdated "no built-in telemetry or phone-home reporting" sentence).
2. `<h3 id="update-checks">Anonymous update checks (enabled by default, easy to opt out)</h3>` containing:
   - Endpoint, cadence, 3-second timeout, silent failure on air-gapped hosts, and scope (standalone, non-demo release builds).
   - A `.table-wrap > table.stack-table` for strictly the 6 headers sent (`Header`, `Example`, `Purpose`, with `td.row-head` and `data-label` attributes so mobile stacking matches `/configuration/`), noting no query parameters or request body are sent.
   - Explicit "What is never collected" bullet list plus automatic exclusions (`dev` builds, `DEMO_MODE=true`, embedded library instances).
   - Receiver processing summary: open-source Cloudflare Worker + D1, no IP reading, `observability.enabled = false`, `SHA-256(instance_id + ":" + YYYY-MM + ":" + SECRET_SALT)` monthly hashing (in a `<pre><code>` block), and same-day upsert deduplication on `(day, instance_hash)`.
   - Both opt-out paths: `DISABLE_UPDATE_CHECK=true` (locks UI toggle; prevents `instance_id` generation when set before first boot) and Admin UI (**Settings -> Admin -> General -> Updates & Version** -> uncheck **Check for updates automatically**).
   - Links to `SITE.updateStats` (`https://updates.itemizedapp.com/stats`) and `SITE.privacyDoc` (`https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md`).
3. `<h3>Optional feature-triggered outbound requests</h3>` containing the existing 6 bullet items (OpenFoodFacts, AI classification, receipt matching, OIDC SSO, Web Push, LAN printing).
4. **The public live demo** updated to note that `DEMO_MODE=true` also disables update checks and never generates an `instance_id`.

*Alternative considered:* Putting only a short paragraph and linking to GitHub `PRIVACY.md`. Rejected because self-hosters specifically inspect `/privacy/` before deploying, and the user asked for the full trust summary on the site.

### 2. Centralize new external URLs in `src/lib/site.ts`
Add to `SITE`:
- `privacyDoc: 'https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md'`
- `updateStats: 'https://updates.itemizedapp.com/stats'`

This matches how `appRepo`, `securityAdvisories`, and other upstream links are managed.

### 3. Upgrade `inAppEditable` to 3-state `inAppUi` in `src/lib/config.ts`
Replace `inAppEditable: boolean` with `inAppUi: 'editable' | 'when-unset' | 'env-only'`, and optional `link?: { label: string; href: string }` on `EnvVar` so `DISABLE_UPDATE_CHECK` can render a clean cross-link to `${NAV.privacy}#update-checks` inside its Description cell without embedding raw HTML strings in `config.ts`.

- `BASE_URL` and `DISABLE_UPDATE_CHECK` use `'when-unset'` (rendering `<span class="badge">Only when unset</span>`).
- Existing editable OIDC/LLM variables use `'editable'` (`<span class="badge">Editable</span>`).
- Env-only variables use `'env-only'` (`<span class="muted">Env only</span>`).
- Add `DISABLE_UPDATE_CHECK` (default `false`) to `core`, cross-linked to `/privacy/#update-checks`.
- Update `DEMO_MODE` description to note update checks are disabled.
- Update the intro paragraph under `Environment variables` in `src/pages/configuration.astro` to mention both env-only variables and env-locked overrides (`BASE_URL`, `DISABLE_UPDATE_CHECK`).

*Alternative considered:* Keeping a boolean `inAppEditable` and explaining "only when unset" in prose only. Rejected because upstream `configuration.md` explicitly distinguishes `"Only when unset"` from `"Yes"` and `"No"`, and the 3-state badge prevents confusion about locked controls.

### 4. Content & verification guardrails
- Avoid em dashes (note upstream `PRIVACY.md` contains one on line 63; rewrite with a period or colon on `/privacy/`).
- Keep `itemized` lowercase mid-sentence.
- Keep `<meta name="description">` on `/privacy/` `<= 160` characters.
- Maintain valid heading order inside `<main>` (`h1 -> h2 -> h3`).
- Verify mobile widths and table wrapping via Playwright (`npm run test:browser`), relying on `.stack-table code { overflow-wrap: anywhere }`.

## Risks / Trade-offs

- **Upstream doc drift** -> `/privacy/` duplicates details from `itemized/PRIVACY.md`. Mitigation: link directly to `SITE.privacyDoc` and `SITE.updateStats` so readers can always inspect the authoritative source and live aggregate output.
- **Mobile horizontal overflow in 6-header table** -> Long header names like `X-Itemized-Install-Method` could overflow narrow viewports. Mitigation: use `.table-wrap` + `.stack-table` (already styled with `overflow-wrap: anywhere` for `code` elements below `768px`) and verify with `npm run test:browser`.
