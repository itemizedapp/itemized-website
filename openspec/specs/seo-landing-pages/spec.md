# seo-landing-pages Specification

## Purpose

Defines the dedicated, search-indexed landing pages for Grocy comparison (`/compare/grocy/`), Home Assistant App and HACS integration (`/home-assistant/`), and barcode scanning and QR label printing (`/label-printing/`), including `BreadcrumbList` structured data and docs cross-links.

## Requirements

### Requirement: Comparison hub page
The comparison hub page (`/compare/`) SHALL present an overview of itemized alongside all four comparison targets (Grocy, Homebox, KitchenOwl, and Pantry Check & NoWaste), helping visitors quickly pick the comparison that matches what they are evaluating and linking to each detail page, the live demo, and the self-host guide, paired with `BreadcrumbList` structured data.

#### Scenario: Browsing comparison cards on /compare/
- **WHEN** a visitor lands on `/compare/`
- **THEN** the page displays cards or summaries for `/compare/grocy/`, `/compare/homebox/`, `/compare/kitchenowl/`, and `/compare/pantry-check-nowaste/`, clearly stating each tool's primary focus so visitors can jump directly to the relevant comparison, plus CTAs to `https://demo.itemizedapp.com` and `/self-host/`

#### Scenario: Search metadata and breadcrumbs on /compare/
- **WHEN** a crawler parses `/compare/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/`, and valid 2-level `BreadcrumbList` JSON-LD (`Home -> Compare`)

### Requirement: Itemized vs. Grocy comparison page
The Grocy comparison page (`/compare/grocy/`) SHALL present a fair, factual comparison between itemized and Grocy using calm, engineering-first prose without disparaging Grocy, paired with 3-level `BreadcrumbList` structured data, sibling comparison cross-links, and direct links to the live demo and self-host guide.

#### Scenario: Comparing itemized and Grocy workflows
- **WHEN** a visitor evaluates itemized as a Grocy alternative on `/compare/grocy/`
- **THEN** the page displays a structured comparison table across focus and scope, storage hierarchy (nested locations and categories), product onboarding friction (UPC lookup via OpenFoodFacts plus optional LLM standardization), shopping workflow (synced Shopping workspace with Stores, In Cart, Put Away, and optional receipt matching), built-in label printing and Visual Label Designer, Home Assistant integration (first-party App/Add-on, HACS SSE integration, and 6 native actions), and runtime footprint (single Go binary and SQLite WAL vs. PHP)

#### Scenario: Honest fit guidance without hype
- **WHEN** a visitor reads the summary cards on `/compare/grocy/`
- **THEN** the page presents balanced "Choose Grocy if..." (full household ERP scope such as recipes, meal plans, chores, batteries, and equipment) and "Choose itemized if..." (focused pantry, fridge, and freezer tracking with fast onboarding, synced shopping, and built-in QR label printing) guidance alongside sibling comparison cross-links and CTAs to `https://demo.itemizedapp.com`, `/self-host/`, and `/home-assistant/`

#### Scenario: Search metadata and breadcrumbs on /compare/grocy/
- **WHEN** a crawler parses `/compare/grocy/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/grocy/`, and valid 3-level `BreadcrumbList` JSON-LD (`Home -> Compare -> itemized vs. Grocy`)

#### Scenario: Responsive comparison table on mobile
- **WHEN** a visitor views the comparison table on `/compare/grocy/` at mobile widths (`< 768px`) vs. tablet/desktop (`>= 768px`)
- **THEN** at `>= 768px` the comparison renders as a 3-column table (`Area`, `itemized`, `Grocy`), and below `768px` each row stacks cleanly into full-width `Area`, `itemized`, and `Grocy` labeled blocks without narrow cramped columns or horizontal overflow

### Requirement: Itemized vs. Homebox comparison page
The Homebox comparison page (`/compare/homebox/`) SHALL present a fair, factual comparison between itemized and Homebox using calm, engineering-first prose without disparaging Homebox, highlighting that the two tools serve complementary domains and can be run side by side, paired with 3-level `BreadcrumbList` structured data and sibling comparison cross-links.

#### Scenario: Comparing itemized and Homebox workflows
- **WHEN** a visitor evaluates itemized alongside Homebox on `/compare/homebox/`
- **THEN** the page displays a structured 3-column comparison table across focus and scope (perishable pantry, fridge, and freezer inventory vs. durable household assets, bins, warranties, manuals, and BOM/insurance tracking), storage locations and organization, expiration, opening, and freezing workflows, product onboarding and retail barcodes, shopping and put-away workflow, barcode and QR label printing, and Home Assistant integration plus Go + SQLite runtime footprint (noting Homebox also supports PostgreSQL)

#### Scenario: Honest fit guidance and running both side by side
- **WHEN** a visitor reads the fit guidance on `/compare/homebox/`
- **THEN** the page presents balanced "Choose Homebox if..." and "Choose itemized if..." cards alongside explicit guidance explaining why many self-hosters run both side by side (Homebox for tools, electronics, storage boxes, and warranties; itemized for groceries, fridge/freezer food, expiry tracking, and shopping), sibling comparison cross-links, and CTAs to `https://demo.itemizedapp.com`, `/self-host/`, and `/label-printing/`

#### Scenario: Search metadata, breadcrumbs, and mobile table stacking on /compare/homebox/
- **WHEN** a visitor or crawler inspects `/compare/homebox/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/homebox/`, and valid 3-level `BreadcrumbList` JSON-LD (`Home -> Compare -> itemized vs. Homebox`), and the comparison table renders 3 columns at `>= 768px` and stacks cleanly below `768px` without horizontal overflow

### Requirement: Itemized vs. KitchenOwl comparison page
The KitchenOwl comparison page (`/compare/kitchenowl/`) SHALL present a fair, factual comparison between itemized and KitchenOwl using calm, engineering-first prose without disparaging KitchenOwl, paired with 3-level `BreadcrumbList` structured data and sibling comparison cross-links.

#### Scenario: Comparing itemized and KitchenOwl workflows
- **WHEN** a visitor evaluates itemized vs. KitchenOwl on `/compare/kitchenowl/`
- **THEN** the page displays a structured 3-column comparison table across focus and scope (pantry/fridge/freezer expiry, shopping, Price History, and label printing vs. recipes, meal planning, smart grocery lists, and shared household expenses), pantry and expiration tracking, storage locations and categories, product onboarding and retail barcodes, client apps and offline experience (installable PWA vs. native Flutter Android/iOS/desktop apps + web), barcode and QR label printing, and Home Assistant integration and stack (first-party HA App/Add-on + HACS SSE integration with 6 native actions vs. community HA shopping-list integration; Go + SQLite vs. Python/Flask + Flutter, both AGPL-3.0)

#### Scenario: Honest fit guidance without hype on /compare/kitchenowl/
- **WHEN** a visitor reads the summary cards on `/compare/kitchenowl/`
- **THEN** the page presents balanced "Choose KitchenOwl if..." (recipes, weekly meal planning, expense splitting, and native mobile apps) and "Choose itemized if..." (granular per-item food expiration rules, nested storage locations, retail barcode scanning, built-in QR label printing, and first-party Home Assistant App and HACS support) guidance alongside sibling comparison cross-links and CTAs to `https://demo.itemizedapp.com`, `/self-host/`, and `/home-assistant/`

#### Scenario: Search metadata, breadcrumbs, and mobile table stacking on /compare/kitchenowl/
- **WHEN** a visitor or crawler inspects `/compare/kitchenowl/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/kitchenowl/`, and valid 3-level `BreadcrumbList` JSON-LD (`Home -> Compare -> itemized vs. KitchenOwl`), and the comparison table renders 3 columns at `>= 768px` and stacks cleanly below `768px` without horizontal overflow

### Requirement: Itemized vs. Pantry Check and NoWaste comparison page
The combined Pantry Check and NoWaste comparison page (`/compare/pantry-check-nowaste/`) SHALL present a fair, factual 4-column comparison contrasting itemized's self-hosted ownership and hardware/Home Assistant ecosystem against both mobile/cloud pantry apps, using calm prose without disparaging either app or hardcoding app-store dollar prices, paired with 3-level `BreadcrumbList` structured data and sibling comparison cross-links.

#### Scenario: Comparing itemized, Pantry Check, and NoWaste side by side
- **WHEN** a visitor evaluates itemized against Pantry Check and NoWaste on `/compare/pantry-check-nowaste/`
- **THEN** the page displays a structured 4-column comparison table (`Area`, `itemized`, `Pantry Check`, `NoWaste`) across hosting and data ownership (self-hosted SQLite vs. vendor cloud sync), pricing and limits (free AGPL-3.0 self-hosted without item caps vs. Pantry Check's free item-cap tier with non-auto-renewing paid tiers vs. NoWaste's free location/list tier with Pro subscription or one-time upgrade, described without hardcoded dollar figures), household sharing and auth, storage locations and expiration tracking, barcode scanning, shopping, and receipts, and label printing plus Home Assistant integration

#### Scenario: Three-way fit guidance without hype
- **WHEN** a visitor reads the "Which to choose" section on `/compare/pantry-check-nowaste/`
- **THEN** the page renders three balanced cards ("Choose Pantry Check if...", "Choose NoWaste if...", and "Choose itemized if...") highlighting instant zero-server mobile setup vs. self-hosted SQLite ownership, unlimited items/households, USB scanners, LAN thermal QR label printing, and Home Assistant integration, alongside sibling comparison cross-links and CTAs to `https://demo.itemizedapp.com`, `/self-host/`, and `/install/`

#### Scenario: Search metadata, breadcrumbs, and responsive 4-column table on /compare/pantry-check-nowaste/
- **WHEN** a visitor or crawler inspects `/compare/pantry-check-nowaste/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/pantry-check-nowaste/`, and valid 3-level `BreadcrumbList` JSON-LD (`Home -> Compare -> itemized vs. Pantry Check & NoWaste`), and the 4-column comparison table renders 4 columns at `>= 900px` and stacks cleanly into labeled row blocks below `900px` with zero horizontal overflow at 320px, 768px, and 1280px

### Requirement: Dedicated Home Assistant landing page
The Home Assistant landing page (`/home-assistant/`) SHALL present both the first-party Home Assistant App / Add-on (`itemized-ha-app`) and the HACS custom integration (`itemized-hass`), using both "App" and "Add-on" terminology naturally and including `my.home-assistant.io` install links, docs links, and `BreadcrumbList` structured data.

#### Scenario: Exploring the Home Assistant App and Add-on
- **WHEN** a Home Assistant OS or Supervised user reads the App / Add-on section on `/home-assistant/`
- **THEN** the page links to `https://github.com/itemizedapp/itemized-ha-app` and the My Home Assistant App repository link, explains sidebar Ingress, `auth_mode: home_assistant` automatic sign-in with Admin and Member role mapping, synced dark mode, cold SQLite backups, and `HA_APP_SLUG` vs. `BASE_URL` guidance for stable `/app/<slug>/go/...` QR labels

#### Scenario: Exploring the itemized-hass HACS integration
- **WHEN** a user reviews the HACS integration section on `/home-assistant/`
- **THEN** the page links to `https://github.com/itemizedapp/itemized-hass` and the My Home Assistant HACS and Add Integration links, explains `/pair/<code>` pairing and live Server-Sent Events sync (`GET /api/events`), and documents the 4 sensors, expiration calendar, two-way `todo` shopping list, 6 native actions (`resolve_product`, `consume_item`, `add_item`, `toggle_shopping_list`, `print_label`, `snooze_item`) for automations and Assist/LLM pipelines, integration-native blueprints, and the zero-HACS REST option

#### Scenario: Cross-linking docs and search metadata on /home-assistant/
- **WHEN** a visitor or crawler inspects `/home-assistant/`
- **THEN** the page links to `/docs/self-hosting/home-assistant.html`, `/docs/configure/home-assistant.html`, `/docs/configure/home-assistant-blueprints.html`, and `/self-host/#home-assistant`, and includes a unique `<title>`, concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/home-assistant/`, and valid `BreadcrumbList` JSON-LD

### Requirement: Dedicated Barcode Scanning and Label Printing landing page
The label printing landing page (`/label-printing/`) SHALL document retail UPC/EAN barcode scanning, native-camera QR Quick Actions, the Visual Label Designer, and all six supported printer drivers from the shared printer configuration, along with docs screenshots, docs links, and `BreadcrumbList` structured data.

#### Scenario: Reviewing barcode scanning and QR Quick Action modes
- **WHEN** a visitor reads `/label-printing/`
- **THEN** the page clarifies that no printer is required when tracking with retail UPC/EAN barcodes via a phone camera PWA or USB/Bluetooth scanner, documents per-item (`/go/i/:id`), per-product (`/go/p/:id`), and location (`/go/l/:id`) QR Quick Action labels, and explains setting `BASE_URL` so phone cameras open Quick Actions reliably

#### Scenario: Reviewing all printer drivers and Visual Label Designer
- **WHEN** a visitor evaluates printer hardware on `/label-printing/`
- **THEN** the page renders all 6 supported drivers from the shared printer protocol data (Browser Print / PDF, Zebra ZPL `:9100`, Brother QL `:9100`, Rollo/Munbyn/TSC/iDPRT TSPL `:9100`, CUPS/AirPrint/IPP Everywhere PDF, and Zebra ZSB IPP ZPL), describes the 3x3 anchor grid Visual Label Designer with live preview and IPP roll-size auto-detection, displays `/docs/assets/settings-printers.png` and `/docs/assets/scanner.png`, and links to `/docs/configure/label-printing.html`, `/docs/use/barcode-scanning.html`, `/install/`, and `/configuration/`

#### Scenario: Search metadata and breadcrumbs on /label-printing/
- **WHEN** a crawler parses `/label-printing/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/label-printing/`, and valid `BreadcrumbList` JSON-LD
