# project-and-trust-pages Specification

## Purpose

Defines the About (`/about/`), Security (`/security/`), and Privacy (`/privacy/`) pages that communicate Itemized's project philosophy, self-hosted data ownership, zero-tracking website posture, and security reporting process.

## Requirements

### Requirement: About page
The About page (`/about/`) SHALL use a `<title>` referencing open-source pantry inventory and a concise `<meta name="description">` (`<= 160` characters), explain why itemized exists including its mission to reduce household food waste across pantries, fridges, and freezers, its single-binary self-hosted architecture, its open-source home on GitHub, and how users can try it, compare alternatives, or share feedback.

#### Scenario: Learning about the project
- **WHEN** a visitor opens `/about/`
- **THEN** the page summarizes itemized's purpose (fast, self-hosted pantry and food expiration inventory without subscriptions or cloud lock-in), architectural principles (single Go binary, embedded React SPA, single SQLite file, universal label printing, daily push digests, and simple Admin/Member roles), and links to the GitHub repository, issue tracker, live demo, `/compare/grocy/`, and `/self-host/`

#### Scenario: Communicating the food-waste reduction mission
- **WHEN** a visitor opens `/about/`
- **THEN** the page clearly states itemized's mission to reduce household food waste by making it effortless to know what food you have, where it is stored, and when it expires before it spoils

#### Scenario: Communicating contribution policy
- **WHEN** a visitor reads the open-source section on `/about/`
- **THEN** the page states that itemized is open source (AGPL-3.0) on GitHub and welcomes bug reports and feature ideas via GitHub Issues while noting that external pull requests are not accepted

### Requirement: Security page
The Security page (`/security/`) SHALL use a descriptive `<title>` and concise `<meta name="description">` (`<= 160` characters), describe itemized's security model for self-hosters, and explain how to report vulnerabilities responsibly.

#### Scenario: Reviewing security posture and reporting a vulnerability
- **WHEN** a self-hoster or security researcher opens `/security/`
- **THEN** the page documents key security controls (local password auth and OIDC SSO with PKCE, Admin/Member roles, SHA-256 hashed Personal API Tokens with optional expiration and instant revocation, non-root container execution via `PUID`/`PGID`, `TRUST_PROXY` rate-limiting behavior, HTTPS requirement for camera access and Web Push notifications, sandboxed `DEMO_MODE`, and receipt uploads limited to 1 to 4 size-capped images processed in memory and never persisted), and provides clear instructions for reporting security issues via GitHub Security Advisories or the repository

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
