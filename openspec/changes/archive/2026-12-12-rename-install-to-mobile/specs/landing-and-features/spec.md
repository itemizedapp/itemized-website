# Spec Delta: landing-and-features

## MODIFIED Requirements

### Requirement: Home page narrative and calls to action
The Home page (`/`) SHALL present a clear above-the-fold value proposition anchored in itemized's mission to reduce household food waste via pantry, fridge, and freezer expiration tracking and a synced shopping list, primary and secondary CTAs, quiet ecosystem links, a real product screenshot stage from `/docs/assets/`, a 5-step purchase-to-tracking workflow, daily and price-tracking highlights, hardware/integration highlights, self-hosting pillars, and entry paths.

#### Scenario: First visit hero and live demo CTA
- **WHEN** a visitor lands on `/`
- **THEN** the page sets `<title>` to `itemized | Self-hosted pantry & food expiration tracker`, sets a concise `<meta name="description">` (`<= 160` characters) covering pantry, fridge, and freezer inventory, food expiry tracking, synced shopping list, barcode scanning, QR label printing, Docker, and Home Assistant, and the hero displays a concise headline and lede explaining itemized as a self-hosted pantry inventory, expiration tracker, and shopping list, a primary CTA to `https://demo.itemizedapp.com` (noting no login is required and sample data resets hourly), a secondary CTA to `/self-host/`, and a quiet above-the-fold link row pointing to Docker/Self-Host (`/self-host/`), Home Assistant (`/home-assistant/`), Label Printing (`/label-printing/`), Grocy comparison (`/compare/grocy/`), and the AGPL-3.0 GitHub repository

#### Scenario: Product screenshot stage
- **WHEN** a visitor views the hero stage on `/`
- **THEN** a crisp, framed screenshot of the real itemized inventory interface is rendered from `/docs/assets/inventory.png` with descriptive alt text, explicit intrinsic dimensions, eager high-priority loading, and responsive sizing, with no manually duplicated inventory screenshot committed in `src/assets/`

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
  5. Ownership and zero-dependency self-hosting (single Go binary, SQLite WAL file, no subscriptions, household accounts & OIDC SSO, optional AI on your terms)
  6. Clear next steps linking to Live Demo, `/self-host/`, `/mobile/`, and `/features/`

#### Scenario: Structured data on Home page
- **WHEN** a search engine parses `/`
- **THEN** JSON-LD structured data declares `WebSite`, `Organization` (including `sameAs` links to `itemized`, `itemized-ha-app`, `itemized-hass`, and `itemized-unraid`), and `SoftwareApplication` entities for itemized with `license` (`https://www.gnu.org/licenses/agpl-3.0.html`), `codeRepository`, `downloadUrl`, `installUrl`, `softwareHelp` (`https://itemizedapp.com/docs/`), `screenshot` (`https://itemizedapp.com/docs/assets/inventory.png`), a free self-hosted offer, a pantry and food-expiration description, and an updated `featureList`
