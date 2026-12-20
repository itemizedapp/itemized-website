# Spec Delta

## MODIFIED Requirements

### Requirement: Privacy page
The Privacy page (`/privacy/`) SHALL use a descriptive `<title>` and concise `<meta name="description">` (`<= 160` characters) and clearly distinguish between the marketing website's privacy posture and a self-hosted itemized instance's data flow, including default-on anonymous update checks, optional feature-triggered outbound requests, and public demo behavior.

#### Scenario: Reviewing website and app privacy
- **WHEN** a visitor opens `/privacy/`
- **THEN** the page states that the marketing website sets no cookies, loads no third-party analytics or ad scripts, and collects no personal data, and clarifies that self-hosted itemized instances store all inventory, shopping, purchase price, and Price History data locally in SQLite, perform a minimal anonymous update check once every 24 hours by default (easy to opt out, see `#update-checks`), and otherwise make outbound calls only when the user configures or invokes optional features (OpenFoodFacts barcode lookup, user-configured LLM provider for classification or receipt matching, user-configured OIDC IdP, browser push endpoints for optional Web Push daily digests, or configured LAN label printers), and notes that the public demo (`DEMO_MODE=true`) disables update checks and never generates an `instance_id`

#### Scenario: Reviewing anonymous update checks and opt-out controls
- **WHEN** a visitor reviews the anonymous update checks section (`/privacy/#update-checks`)
- **THEN** the page documents:
  - that standalone, non-demo release builds send an HTTPS `GET` request to `https://updates.itemizedapp.com/latest.json` once every 24 hours with a 3-second timeout and silent failure on air-gapped hosts
  - a responsive table listing strictly the 6 headers sent (`X-Itemized-Instance-Id`, `X-Itemized-Version`, `X-Itemized-OS`, `X-Itemized-Arch`, `X-Itemized-Install-Method`, and `User-Agent`) with examples and purposes, noting no query parameters or request body are sent
  - what is never collected (inventory data, product names, categories, locations, prices, barcodes, or images; user accounts, email addresses, usernames, or user counts; hostnames, domain names, `BASE_URL`, or LAN addresses; IP addresses including `CF-Connecting-IP`, `X-Forwarded-For`, or Cloudflare `request.cf` metadata; API keys, OIDC credentials, printer endpoints, or crash/error logs) and automatic exclusions (`dev` builds, `DEMO_MODE=true`, and embedded library instances)
  - how the open-source Cloudflare Worker and D1 receiver processes check-ins (never reads IP metadata, sets `observability.enabled = false` to disable Workers Logs and Traces, hashes `instance_id` with a secret salt and the current UTC month via `SHA-256(instance_id + ":" + YYYY-MM + ":" + SECRET_SALT)` to prevent cross-month tracking, and deduplicates same-day check-ins on `(day, instance_hash)`)
  - direct links to public aggregate stats (`https://updates.itemizedapp.com/stats`) and upstream `PRIVACY.md` on GitHub (`https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md`) for auditable source links
  - both opt-out methods: setting `DISABLE_UPDATE_CHECK=true` (locks the UI toggle and prevents generating an `instance_id` when set before first boot) and unchecking **Check for updates automatically** in **Settings -> Admin -> General -> Updates & Version**

#### Scenario: Receipt matching data flow
- **WHEN** a visitor reviews how optional receipt matching handles receipt photos
- **THEN** the page states that 1 to 4 receipt images are sent only to the vision provider the user explicitly configures, are processed in memory to match store and price lines, are never written to the SQLite database or filesystem, and that the feature is disabled in the public demo
