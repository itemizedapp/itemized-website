# landing-and-features Specification

## Purpose

Defines the content, structure, and user journeys for the Itemized Home page (`/`) and Features page (`/features/`), showcasing Itemized's shipped capabilities in calm, concrete prose.

## Requirements

### Requirement: Calm, concrete, accurate marketing voice
All marketing copy SHALL describe only shipped features verified in `itemizedapp/itemized`, presented as standard built-in functionality using concise, concrete, hype-free prose without release-note framing, fabricated testimonials, user counts, or unverified claims.

#### Scenario: Verifying product claims
- **WHEN** a reader reviews feature descriptions on `/` or `/features/`
- **THEN** every described capability corresponds to a shipped feature of itemized (locations, categories, expiration tracking, one-tap quick consume, shopping list, the synced Shopping workspace with Stores, List, In Cart, and Put Away, staged cart scanning, deferred batch label printing, store and price tracking with per-product Price History, normalized unit pricing, household currency, optional Beta receipt matching, barcode/QR scanning and native-camera QR Quick Actions, OpenFoodFacts + optional LLM lookup, universal multi-vendor label printing and Visual Label Designer, Web Push daily digests, Personal API Tokens, Home Assistant summary endpoint and blueprints, FTS5 search, keyboard shortcuts, per-user themes, 18 built-in languages with per-user UI preferences, browser auto-detection, locale formatting, and Household Language for OpenFoodFacts/AI/receipts, household accounts & OIDC SSO, single Go binary + SQLite)

### Requirement: Home page narrative and calls to action
The Home page (`/`) SHALL present a clear above-the-fold value proposition anchored in itemized's mission to reduce household food waste via pantry, fridge, and freezer expiration tracking and a synced shopping list, primary and secondary CTAs, quiet ecosystem links, a real product screenshot stage from `/docs/assets/`, a 5-step purchase-to-tracking workflow, daily and price-tracking highlights, hardware/integration highlights, self-hosting pillars, and entry paths.

#### Scenario: First visit hero and live demo CTA
- **WHEN** a visitor lands on `/`
- **THEN** the page sets `<title>` to `itemized | Self-hosted pantry & food expiration tracker`, sets a concise `<meta name="description">` (`<= 160` characters) covering pantry, fridge, and freezer inventory, food expiry tracking, synced shopping list, barcode scanning, QR label printing, Docker, and Home Assistant, and the hero displays a concise headline and lede explaining itemized as a self-hosted pantry inventory, expiration tracker, and shopping list, a primary CTA to `https://demo.itemizedapp.com` (noting no login is required and sample data resets hourly), a secondary CTA to `/self-host/`, and a quiet above-the-fold link row pointing to Docker/Self-Host (`/self-host/`), Home Assistant (`/home-assistant/`), Label Printing (`/label-printing/`), Grocy comparison (`/compare/grocy/`), and the AGPL-3.0 GitHub repository

#### Scenario: Product screenshot stage
- **WHEN** a visitor views the hero stage on `/`
- **THEN** a crisp, framed screenshot of the real itemized inventory interface is rendered inside a `<picture>` element pairing `<source media="(prefers-color-scheme: dark)" srcset="/docs/assets/inventory-dark.png">` with `/docs/assets/inventory.png` as the light/default `<img>` with descriptive alt text, explicit intrinsic dimensions, eager high-priority loading, and responsive sizing, with no manually duplicated inventory screenshot committed in `src/assets/`

#### Scenario: Step-by-step purchase-to-tracking workflow
- **WHEN** a visitor reads the workflow overview on `/`
- **THEN** the page presents the end-to-end 5-step workflow clearly in order:
  1. Scan purchases in the Shopping workspace at the store or as you unpack groceries, using a phone camera PWA or USB/Bluetooth barcode scanner, with optional store and unit price capture while staging items
  2. Look up product information automatically from OpenFoodFacts
  3. Standardize the product name and merge with existing records via the optional LLM integration
  4. Print custom QR labels in a single batch at checkout or per item to a thermal, AirPrint/CUPS, or local browser PDF printer, or track items directly using their existing UPC barcodes
  5. Put items away in the Put Away tab and track where each item is stored and when it is set to expire, with daily push digests and one-tap updates

#### Scenario: Core story sections
- **WHEN** a visitor scrolls through `/`
- **THEN** the page presents structured sections for:
  1. The 5-step purchase-to-tracking workflow
  2. Daily kitchen and household workflows (stock & expiration tracking with one-tap Quick Consume to reduce food waste, barcode and native-camera QR Quick Action scanning, and the automatic shopping list with the synced Shopping workspace, Stores, In Cart staging, batch printing, and Put Away)
  3. A store and price tracking highlight covering purchase store and unit price capture, per-product Price History that includes consumed items, normalized unit pricing, household currency, and optional Beta receipt matching
  4. Hardware, automation, and speed highlights covering:
     - Universal label printing and the Visual Label Designer (3x3 layout grid, live preview, Browser Print / PDF with no special hardware, plus Brother QL, Zebra ZPL/ZSB, Rollo/Munbyn/TSPL, and CUPS/AirPrint), linking to `/label-printing/`
     - Native Web Push daily digests and Home Assistant App, HACS integration, and API Token integrations, linking to `/home-assistant/`
     - Instant SQLite FTS5 typo-tolerant search and Gmail-style keyboard shortcuts
  5. Ownership and zero-dependency self-hosting (single Go binary, SQLite WAL file, no subscriptions, household accounts, 18 built-in languages with per-user preferences and browser auto-detection, & OIDC SSO, optional AI on your terms)
  6. Clear next steps linking to Live Demo, `/self-host/`, `/mobile/`, and `/features/`

#### Scenario: Structured data on Home page
- **WHEN** a search engine parses `/`
- **THEN** JSON-LD structured data declares `WebSite`, `Organization` (including `sameAs` links to `itemized`, `itemized-ha-app`, `itemized-hass`, and `itemized-unraid`), and `SoftwareApplication` entities for itemized with `license` (`https://www.gnu.org/licenses/agpl-3.0.html`), `codeRepository`, `downloadUrl`, `installUrl`, `softwareHelp` (`https://itemizedapp.com/docs/`), `screenshot` (`https://itemizedapp.com/docs/assets/inventory.png`), a free self-hosted offer, a pantry and food-expiration description, and an updated `featureList` including 18 built-in UI and household languages with per-user preferences and browser auto-detection

### Requirement: Grouped Features page
The Features page (`/features/`) SHALL organize all shipped itemized capabilities into clear, scannable groups with anchor links, concrete details, a keyword-aligned `<title>` and concise `<meta name="description">`, and framed screenshots sourced from `/docs/assets/` for each UI-backed feature group.

#### Scenario: Browsing feature groups
- **WHEN** a visitor navigates to `/features/`
- **THEN** the page uses a pantry/expiration/shopping/labels `<title>` and concise `<meta name="description">` (`<= 160` characters), provides an in-page jump index and dedicated sections covering:
  - Stock, Nested Locations & Expiration Tracking (nested locations and categories with onboarding starter taxonomy, due soon and overdue alerts, smart due-date rules for opening/freezing/thawing with rolling-average consumption, one-tap Quick Consume with Undo, server-side sorting across columns, and math expressions in number inputs)
  - Automatic Shopping List (minimum stock levels, one-click manual add, automatic clear on restock)
  - Shopping Workspace & Stores (the synced List, In Cart, and Put Away tabs; shared Stores ordered by aisle category with excluded categories and automatic subcategory inheritance, new categories visible under Unordered, real-time household sync with no session codes, staged cart scanning with progress against minimum stock, per-trip Dismiss and restore, on-the-spot creation of unknown products, upfront Going to freezer toggling before labels print, Needs Details review, In Cart editing, Finish & Print or Finish Shopping, batch label printing or consolidated PDF, and Put Away placement via Scan Location, location picker, or Confirm Default with completion on Done, plus a link to `/docs/use/shopping-mode.html`)
  - Prices & Receipts (purchase store and unit price capture from Add to Cart, Scan, or inline stock edits with math expressions and an Each/Total toggle; per-product Price History with Last Price and Lowest Price across all purchases including consumed items; normalized unit prices per `oz`, `100 g`, `fl oz`, or `100 ml` when a Measurement is set; household Currency; preservation of historical prices when a store is deleted; and optional Beta Match Receipt using 1 to 4 receipt photos and a configured vision model to review unmatched lines and apply store and price edits in one step, with a link to the price tracking documentation)
  - Mobile & USB Barcode / QR Scanning (camera PWA, USB/Bluetooth scanners, the unified Scan workflow for Purchase, Consume, Open, Transfer, Location Audit, native-camera QR Quick Action screens for `/go/i/:id`, `/go/p/:id`, and `/go/l/:id`, ignoring manufacturer QR codes during UPC scans, OpenFoodFacts product lookup, and optional Anthropic/OpenAI/Gemini/Ollama LLM standardization and merging)
  - Universal Label Printing & Visual Label Designer (3x3 anchor grid Visual Label Designer with per-field alignment, font size, bold, icons, live preview across printers and label sizes, item/product/location templates; 6 printer drivers including single and multi-page batch Browser Print / PDF, Brother QL, Zebra ZPL `:9100`, Zebra ZSB IPP, TSPL `:9100`, and CUPS/AirPrint IPP PDF; IPP roll-size auto-detect, presets, and custom `mm`/`in` dimensions; product label modes `none`, `per_item`, and `per_product`; and a link to `/label-printing/`)
  - Notifications & Integrations (native Web Push VAPID daily digests for Expiring/Overdue and Shopping List with per-user device enrollment and custom send time; long-lived Personal API Tokens stored as SHA-256 hashes; dedicated `GET /api/summary` endpoint for Home Assistant REST sensors without HACS; importable Home Assistant blueprints for actionable expiration alerts and grocery-trip shopping reminders; iOS Shortcuts, Mealie/Tandoor bridges, and scripts)
  - Instant Search & Keyboard Shortcuts (SQLite FTS5 trigram typo-tolerant search, Gmail-style shortcuts `g i`, `g s`, `g d`, `g o`, `g a`, `n`, `?`)
  - Household Accounts, Preferences & SSO (Admin/Member roles, per-user Light/Dark/System appearance themes and Quick Actions preference, local password auth, OIDC SSO with Authentik/Authelia/Pocket ID/Keycloak, PKCE, auto-provisioning, and force-OIDC)
  - Languages (`#languages`, covering 18 built-in embedded lazy-loaded languages with zero external CDN requests, per-user UI language preference with browser auto-detection and locale-aware date/number/list formatting, Household Language for OpenFoodFacts localized titles, optional AI naming and reclassification, and receipt parsing including comma decimals and localized units, a scannable wrapping list of all 18 native language names, and links to `/docs/configure/settings.html` and `/docs/configure/upc-and-ai.html#household-language-behavior`)
  - Zero-Dependency Self-Hosting (single Go binary, embedded React SPA, single SQLite WAL database, `linux/amd64` and `linux/arm64` containers, Unraid Community Apps template, Home Assistant App, plus optional subpath and Home Assistant Ingress deployment)

#### Scenario: Viewing docs-sourced feature screenshots
- **WHEN** a visitor scrolls through the UI-backed feature groups on `/features/`
- **THEN** each visual feature group renders framed, captioned screenshot(s) using `<picture>` pairing each light `/docs/assets/<name>.png` with `/docs/assets/<name>-dark.png` for `(prefers-color-scheme: dark)` (`due-soon.png` and `locations.png` for inventory/expiration, `shopping-list.png` for restocking, refreshed `shopping-mode.png` and `shopping-mode-transfer.png` for the Shopping workspace and Put Away, `scanner.png` for Scan, `settings-printers.png` for universal label printing and the Visual Label Designer, `settings-notifications.png` for notifications and integrations, `search.png` for search/shortcuts, and `settings.png` for household/SSO) with descriptive alt text, explicit dimensions, lazy loading, current UI labels, and zero horizontal overflow across mobile, tablet, and desktop widths

### Requirement: Home Assistant App and integration highlights
The Home page (`/`) and Features page (`/features/`) SHALL present itemized's Home Assistant App (`itemizedapp/itemized-ha-app`) and Home Assistant custom integration (`itemizedapp/itemized-hass`) alongside the zero-HACS REST option using calm, concrete copy without em dashes and with lowercase `itemized` mid-sentence, linking directly to `/home-assistant/`.

#### Scenario: Home page highlights Home Assistant App and integration
- **WHEN** a visitor views `/`
- **THEN** the hardware and automations highlight card links to `/home-assistant/`, and the card, self-hosting ownership pillars, next steps, and JSON-LD `featureList` reflect the Home Assistant App and `itemized-hass` integration (sensors, calendar, two-way shopping list, 6 native actions, SSE live updates, and one-click pairing) alongside Web Push digests and Personal API Tokens, without adding a separate full-width Home Assistant landing band

#### Scenario: Features page includes dedicated Home Assistant group and App deployment
- **WHEN** a visitor browses `/features/`
- **THEN** an anchor-linked **Home Assistant** group links to `/home-assistant/` and `/docs/configure/home-assistant-blueprints.html`, covers the first-party App (sidebar Ingress, HA user sign-in, synced dark mode, `/app/<slug>` QR labels), the `itemized-hass` HACS integration (local App auto-detection, `/pair` browser pairing, SSE live sync, 4 sensors + expiration calendar + two-way `todo` list, 6 native actions & Assist/LLM use, integration-native blueprints), and the zero-HACS REST option, and the **Self-Hosting** group includes the Home Assistant App
