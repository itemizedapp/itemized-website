# Spec Delta: seo-landing-pages

## MODIFIED Requirements

### Requirement: Itemized vs. Pantry Check and NoWaste comparison page
The combined Pantry Check and NoWaste comparison page (`/compare/pantry-check-nowaste/`) SHALL present a fair, factual 4-column comparison contrasting itemized's self-hosted ownership and hardware/Home Assistant ecosystem against both mobile/cloud pantry apps, using calm prose without disparaging either app or hardcoding app-store dollar prices, paired with 3-level `BreadcrumbList` structured data and sibling comparison cross-links.

#### Scenario: Comparing itemized, Pantry Check, and NoWaste side by side
- **WHEN** a visitor evaluates itemized against Pantry Check and NoWaste on `/compare/pantry-check-nowaste/`
- **THEN** the page displays a structured 4-column comparison table (`Area`, `itemized`, `Pantry Check`, `NoWaste`) across hosting and data ownership (self-hosted SQLite vs. vendor cloud sync), pricing and limits (free AGPL-3.0 self-hosted without item caps vs. Pantry Check's free item-cap tier with non-auto-renewing paid tiers vs. NoWaste's free location/list tier with Pro subscription or one-time upgrade, described without hardcoded dollar figures), household sharing and auth, storage locations and expiration tracking, barcode scanning, shopping, and receipts, and label printing plus Home Assistant integration

#### Scenario: Three-way fit guidance without hype
- **WHEN** a visitor reads the "Which to choose" section on `/compare/pantry-check-nowaste/`
- **THEN** the page renders three balanced cards ("Choose Pantry Check if...", "Choose NoWaste if...", and "Choose itemized if...") highlighting instant zero-server mobile setup vs. self-hosted SQLite ownership, unlimited items/households, USB scanners, LAN thermal QR label printing, and Home Assistant integration, alongside sibling comparison cross-links and CTAs to `https://demo.itemizedapp.com`, `/self-host/`, and `/mobile/`

#### Scenario: Search metadata, breadcrumbs, and responsive 4-column table on /compare/pantry-check-nowaste/
- **WHEN** a visitor or crawler inspects `/compare/pantry-check-nowaste/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/pantry-check-nowaste/`, and valid 3-level `BreadcrumbList` JSON-LD (`Home -> Compare -> itemized vs. Pantry Check & NoWaste`), and the 4-column comparison table renders 4 columns at `>= 900px` and stacks cleanly into labeled row blocks below `900px` with zero horizontal overflow at 320px, 768px, and 1280px

### Requirement: Dedicated Barcode Scanning and Label Printing landing page
The label printing landing page (`/label-printing/`) SHALL document retail UPC/EAN barcode scanning, native-camera QR Quick Actions, the Visual Label Designer, and all six supported printer drivers from the shared printer configuration, along with docs screenshots, docs links, and `BreadcrumbList` structured data.

#### Scenario: Reviewing barcode scanning and QR Quick Action modes
- **WHEN** a visitor reads `/label-printing/`
- **THEN** the page clarifies that no printer is required when tracking with retail UPC/EAN barcodes via a phone camera PWA or USB/Bluetooth scanner, documents per-item (`/go/i/:id`), per-product (`/go/p/:id`), and location (`/go/l/:id`) QR Quick Action labels, and explains setting `BASE_URL` so phone cameras open Quick Actions reliably

#### Scenario: Reviewing all printer drivers and Visual Label Designer
- **WHEN** a visitor evaluates printer hardware on `/label-printing/`
- **THEN** the page renders all 6 supported drivers from the shared printer protocol data (Browser Print / PDF, Zebra ZPL `:9100`, Brother QL `:9100`, Rollo/Munbyn/TSC/iDPRT TSPL `:9100`, CUPS/AirPrint/IPP Everywhere PDF, and Zebra ZSB IPP ZPL), describes the 3x3 anchor grid Visual Label Designer with live preview and IPP roll-size auto-detection, displays `/docs/assets/settings-printers.png` and `/docs/assets/scanner.png`, and links to `/docs/configure/label-printing.html`, `/docs/use/barcode-scanning.html`, `/mobile/`, and `/configuration/`

#### Scenario: Search metadata and breadcrumbs on /label-printing/
- **WHEN** a crawler parses `/label-printing/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/label-printing/`, and valid `BreadcrumbList` JSON-LD
