# seo-landing-pages Specification

## Purpose

Defines the dedicated, search-indexed landing pages for Grocy comparison (`/compare/grocy/`), Home Assistant App and HACS integration (`/home-assistant/`), and barcode scanning and QR label printing (`/label-printing/`), including `BreadcrumbList` structured data and docs cross-links.

## Requirements

### Requirement: Itemized vs. Grocy comparison page
The Grocy comparison page (`/compare/grocy/`) SHALL present a fair, factual comparison between itemized and Grocy using calm, engineering-first prose without disparaging Grocy, paired with `BreadcrumbList` structured data and direct links to the live demo and self-host guide.

#### Scenario: Comparing itemized and Grocy workflows
- **WHEN** a visitor evaluates itemized as a Grocy alternative on `/compare/grocy/`
- **THEN** the page displays a structured comparison table across focus and scope, storage hierarchy (nested locations and categories), product onboarding friction (UPC lookup via OpenFoodFacts plus optional LLM standardization), shopping workflow (synced Shopping workspace with Stores, In Cart, Put Away, and optional receipt matching), built-in label printing and Visual Label Designer, Home Assistant integration (first-party App/Add-on, HACS SSE integration, and 6 native actions), and runtime footprint (single Go binary and SQLite WAL vs. PHP)

#### Scenario: Honest fit guidance without hype
- **WHEN** a visitor reads the summary cards on `/compare/grocy/`
- **THEN** the page presents balanced "Choose Grocy if..." (full household ERP scope such as recipes, meal plans, chores, batteries, and equipment) and "Choose itemized if..." (focused pantry, fridge, and freezer tracking with fast onboarding, synced shopping, and built-in QR label printing) guidance alongside CTAs to `https://demo.itemizedapp.com`, `/self-host/`, and `/home-assistant/`

#### Scenario: Search metadata and breadcrumbs on /compare/grocy/
- **WHEN** a crawler parses `/compare/grocy/`
- **THEN** the HTML `<head>` includes a unique `<title>`, a concise `<meta name="description">` (`<= 160` characters), canonical URL `https://itemizedapp.com/compare/grocy/`, and valid `BreadcrumbList` JSON-LD

#### Scenario: Responsive comparison table on mobile
- **WHEN** a visitor views the comparison table on `/compare/grocy/` at mobile widths (`< 768px`) vs. tablet/desktop (`>= 768px`)
- **THEN** at `>= 768px` the comparison renders as a 3-column table (`Area`, `itemized`, `Grocy`), and below `768px` each row stacks cleanly into full-width `Area`, `itemized`, and `Grocy` labeled blocks without narrow cramped columns or horizontal overflow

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
