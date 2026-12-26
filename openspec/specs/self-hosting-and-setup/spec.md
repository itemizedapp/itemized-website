# self-hosting-and-setup Specification

## Purpose

Defines the Self-Host Quick Start (`/self-host/`), Configuration & Printing (`/configuration/`), and Mobile PWA Install (`/install/`) pages so users can deploy, configure, and use Itemized reliably on their own network.

## Requirements

### Requirement: Self-Host Quick Start page
The Self-Host page (`/self-host/`) SHALL use a keyword-aligned `<title>` and concise `<meta name="description">` (`<= 160` characters) and provide copy-ready deployment instructions for Docker Compose, Docker Run, Unraid Community Apps, and the Home Assistant App, along with HTTPS reverse proxy and subpath or Home Assistant Ingress guidance.

#### Scenario: Deploying with Docker Compose or Docker Run
- **WHEN** a self-hoster visits `/self-host/`
- **THEN** the page displays the official `ghcr.io/itemizedapp/itemized:latest` image, a complete `docker-compose.yml` snippet and `docker run` command (mapping port `8080`, `/data` volume, `BASE_URL`, `TRUST_PROXY`, `TZ`), notes multi-arch (`linux/amd64`, `linux/arm64`) support, and explains first-run administrator setup

#### Scenario: Deploying on Unraid
- **WHEN** an Unraid user reads the Unraid section on `/self-host/`
- **THEN** the page links to the official `https://github.com/itemizedapp/itemized-unraid` repository, explains `PUID:PGID` (`99:100` / `nobody:users`) automatic `/data` ownership handling, and notes that bridge networking reaches LAN label printers directly over TCP `:9100` and IPP `:631`

#### Scenario: HTTPS reverse proxy requirement
- **WHEN** a user reviews the HTTPS section on `/self-host/`
- **THEN** the page clearly explains that mobile browsers require HTTPS for live camera barcode scanning and Web Push notifications, lists common reverse proxies (Nginx Proxy Manager, Caddy, Traefik, SWAG, Tailscale Serve), and highlights setting `TRUST_PROXY=true` and `BASE_URL=https://...`

#### Scenario: Subpath and Home Assistant Ingress deployment
- **WHEN** a self-hoster needs itemized beneath a static subpath or behind Home Assistant Ingress
- **THEN** the page documents `BASE_PATH=/itemized` with `BASE_URL` including the public subpath, `TRUST_INGRESS_HEADER=true` for a trusted Home Assistant Ingress proxy, the requirement that `BASE_URL` stays a stable direct URL for printed labels, and the OIDC limitation through dynamic ingress prefixes

### Requirement: Configuration and Universal Label Printing reference page
The Configuration page (`/configuration/`) SHALL use a descriptive `<title>` and concise `<meta name="description">` (`<= 160` characters), document all supported environment variables (including `DEFAULT_LANGUAGE`), OIDC SSO options, optional LLM UPC normalization and receipt matching settings, household language and currency settings, and demo mode settings, and preserve the `#printing` anchor as a concise label-printing reference summary linking to `/label-printing/`.

#### Scenario: Environment variable reference
- **WHEN** an administrator visits `/configuration/`
- **THEN** structured reference tables list every documented variable (`PORT`, `DB_PATH`, `PUID`, `PGID`, `BASE_URL`, `BASE_PATH`, `TRUST_PROXY`, `TRUST_INGRESS_HEADER`, `AUTH_MODE`, `HA_TRUSTED_PROXIES`, `HA_APP_SLUG`, `DISABLE_UPDATE_CHECK`, `DEFAULT_LANGUAGE`, `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET`, `OIDC_AUTO_PROVISION`, `OIDC_FORCE`, `LLM_PROVIDER`, `LLM_MODEL`, `LLM_RECEIPT_MODEL`, `LLM_BASE_URL`, `LLM_API_KEY`, `DEMO_MODE`, `DEMO_RESET_INTERVAL`) with defaults and descriptions, noting `DISABLE_UPDATE_CHECK` (default `false`) in the Core table with a cross-link to `/privacy/#update-checks`, noting `DEFAULT_LANGUAGE` (default `(auto / browser)`) in the Core table with a cross-link to `/docs/configure/settings.html`, and noting in `DEMO_MODE` that update checks are disabled, displaying a 3-state `In-app UI` indicator (`Editable`, `Only when unset` for `BASE_URL`, `DEFAULT_LANGUAGE`, and `DISABLE_UPDATE_CHECK`, and `Env only`), rendering as 4-column tables at `>= 768px` and stacking each variable row into full-width labeled blocks (`Variable` row header plus `Default`, `In-app UI`, and `Description`) below `768px` without breaking variable names/paths mid-word or clipping descriptions

#### Scenario: Household currency and receipt matching settings
- **WHEN** an administrator configures prices or receipt matching
- **THEN** the page identifies the in-app household **Currency** under Settings -> General (default `USD`) used to format and parse prices, and the independent **Receipt Matching Model** under Settings -> AI & Classification, notes that `LLM_RECEIPT_MODEL` enables receipt matching without enabling UPC classification, and notes that the receipt feature is optional Beta functionality

#### Scenario: Household language configuration
- **WHEN** an administrator reviews language configuration under `/configuration/#in-app-settings`
- **THEN** the page documents **Household Language** under Settings -> General (defaulting to Auto / browser language and driving OpenFoodFacts localized lookups, AI naming, and receipt matching), distinguishes it from per-user UI language selection under Settings -> Account & Preferences, and notes that setting `DEFAULT_LANGUAGE` (including `auto`) locks the Household Language control in the UI

#### Scenario: Universal label printing drivers reference
- **WHEN** a user follows a link to `/configuration/#printing` to evaluate printer compatibility
- **THEN** the `#printing` section remains present, summarizes the 6 supported drivers from the shared `PRINTER_PROTOCOLS` list (`Browser Print / PDF`, `Zebra ZPL :9100`, `Brother QL :9100`, `TSPL :9100`, `CUPS / AirPrint`, and `Zebra ZSB IPP`), clarifies that printing labels is optional when using retail UPC barcodes, and links directly to `/label-printing/` for full hardware endpoints and model examples

#### Scenario: Visual Label Designer, label sizes, and product label modes
- **WHEN** a user reviews label customization and QR URL settings on `/configuration/#printing`
- **THEN** the section highlights setting `BASE_URL` to your HTTPS address so printed QR labels open native-camera QR Quick Actions reliably, and links directly to `/label-printing/` for the full walkthrough of IPP roll-size auto-detection, the 3x3 anchor grid Visual Label Designer, and per-product label modes (`none`, `per_item`, `per_product`)

### Requirement: Mobile PWA and Install page
The Mobile page (`/mobile/`) SHALL use a `<title>` referencing `Mobile PWA & USB Barcode Scanners` and a `Mobile` page kicker with a concise `<meta name="description">` (`<= 160` characters), guide users through installing itemized as a Progressive Web App on iOS, Android, and desktop browsers, showcase the installed mobile interface using the docs-sourced mobile screenshot, and explain HTTPS and Home Screen prerequisites for camera scanning and Web Push notifications.

#### Scenario: Installing on iOS, Android, or desktop
- **WHEN** a visitor opens `/mobile/`
- **THEN** the page provides clear step-by-step instructions for adding itemized to the home screen from iOS Safari, Android Chrome, and desktop Chromium/Edge browsers, plus a note that USB and Bluetooth barcode scanners work directly on desktop and mobile in the Scan view

#### Scenario: Previewing the mobile PWA interface
- **WHEN** a visitor views `/mobile/`
- **THEN** the page renders a framed, captioned portrait preview of the mobile interface sourced from `/docs/assets/mobile-pwa.png` with descriptive alt text, explicit intrinsic dimensions, lazy loading, and a constrained portrait width so it displays cleanly without distorting layout across mobile, tablet, and desktop viewports

#### Scenario: Explaining HTTPS prerequisite for camera scanning
- **WHEN** a mobile user checks camera barcode scanning and notification requirements on `/mobile/`
- **THEN** the page prominently states that HTTPS is required for live camera barcode scanning and Web Push daily digest notifications on mobile browsers, and links directly to the HTTPS reverse proxy section on `/self-host/`

#### Scenario: Explaining iOS Home Screen prerequisite for Web Push notifications
- **WHEN** an iOS user reviews PWA installation on `/mobile/`
- **THEN** the page notes that iOS requires adding itemized to the Home Screen and launching it from that icon before enabling Web Push daily digest notifications

### Requirement: Home Assistant App deployment and environment configuration
The Self-Host page (`/self-host/`) SHALL include a dedicated Home Assistant App deployment section alongside Docker and Unraid, link to `/home-assistant/` for full App/Add-on and HACS integration details, and update Ingress guidance to direct HA OS/Supervised users to the App, and the Configuration page (`/configuration/`) SHALL document `AUTH_MODE`, `HA_TRUSTED_PROXIES`, and `HA_APP_SLUG`.

#### Scenario: Deploying with the Home Assistant App on /self-host/
- **WHEN** a visitor opens `/self-host/`
- **THEN** the jump navigation and page body include a **Home Assistant** deployment section linking `https://github.com/itemizedapp/itemized-ha-app`, the My Home Assistant App repository badge URL, and `/home-assistant/`, explaining sidebar Ingress, default `auth_mode: home_assistant`, `/app/<slug>` QR labels, cold SQLite backups, and pairing with `https://github.com/itemizedapp/itemized-hass` (via HACS search, custom repository, or the My Home Assistant HACS link)

#### Scenario: Subpath and Ingress section distinguishes manual Ingress from the App
- **WHEN** a visitor reads the Subpath & Ingress section on `/self-host/`
- **THEN** it recommends the Home Assistant App for Home Assistant OS and Supervised users while preserving `TRUST_INGRESS_HEADER=true` guidance for custom or `local`-mode Ingress setups

#### Scenario: Home Assistant environment variables listed on /configuration/
- **WHEN** an administrator inspects the environment variable reference on `/configuration/`
- **THEN** the Core server table includes `AUTH_MODE` (default `local`), `HA_TRUSTED_PROXIES` (default `172.30.32.2/32`), and `HA_APP_SLUG` (default `(empty)`) as env-only variables, matching the upstream `configuration.md` documentation
