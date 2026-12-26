# Spec Delta

## MODIFIED Requirements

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
