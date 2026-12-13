# Spec Delta: site-chrome-and-design

## MODIFIED Requirements

### Requirement: Responsive header and footer chrome
Every page SHALL render a consistent top header and site footer with keyboard-accessible navigation that works without JavaScript, keeping primary top navigation compact while exposing the dedicated landing and comparison pages in the 4-column footer.

#### Scenario: Desktop header navigation
- **WHEN** a visitor views the site on a desktop viewport
- **THEN** the header displays the Itemized mark and wordmark linking to `/`, the 5-item primary navigation (`Features`, `Self-Host`, `Configuration`, `Mobile`, `Docs`), a GitHub link, and a primary `Try Live Demo` call to action linking to `https://demo.itemizedapp.com`

#### Scenario: Mobile navigation without JavaScript
- **WHEN** a visitor views the site on a narrow mobile viewport with JavaScript disabled
- **THEN** the mobile menu opens and closes using native HTML `<details>`/`<summary>` disclosure controls and exposes all primary navigation links and CTAs

#### Scenario: Footer structure
- **WHEN** a visitor scrolls to the footer on any page across mobile (320px), tablet (768px), and desktop (1280px) viewports
- **THEN** the footer displays the itemized pantry and food-expiration brand summary (`SITE.tagline`), four grouped navigation columns (`Product` including `Features`, `Label printing`, `Home Assistant`, `Live demo`, `Install as PWA` linking to `/mobile/`; `Setup` including `Documentation`, `Self-host quick start`, `Configuration reference`, `HTTPS reverse proxy`; `Compare` including `All comparisons`, `itemized vs. Grocy`, `itemized vs. Homebox`, `itemized vs. KitchenOwl`, `itemized vs. Pantry Check & NoWaste`; and `Project` including `About`, `Security`, `Privacy`), a quiet community/source row (GitHub repository, Releases, Issues, Live Demo), and a copyright/privacy note referencing Go + SQLite pantry and food expiry inventory, laying out cleanly with zero horizontal overflow at every breakpoint

### Requirement: SEO metadata, structured data, sitemap, and 404 page
Every public page SHALL emit canonical URLs, unique `<title>` and concise `<meta name="description">`, Open Graph and Twitter card metadata (backed by a current `1200x630` `og-card.png` and pantry-focused `ogAlt`), optional `BreadcrumbList` structured data, and favicon/touch icons; the site SHALL also publish `/sitemap-index.xml` and `/sitemap-0.xml` covering both marketing routes and all `/docs/` canonical HTML URLs, `/robots.txt`, and a helpful `/404.html` page.

#### Scenario: Social preview and search engine metadata
- **WHEN** a crawler or social unfurler fetches any public page
- **THEN** the HTML `<head>` contains a canonical link rooted at `https://itemizedapp.com`, unique title and concise description (`<= 165` characters on marketing pages), `og:title`, `og:description`, `og:image` pointing to the refreshed `1200x630` `og-card.png` reflecting lowercase `itemized` pantry and food expiration positioning and the current `/docs/assets/inventory.png` screenshot, `og:image:alt` matching `SITE.ogAlt`, `og:url`, and `twitter:card` tags

#### Scenario: Complete sitemap coverage
- **WHEN** a crawler fetches `/sitemap-index.xml` and `/sitemap-0.xml`
- **THEN** the sitemap lists every non-404 marketing route (`/`, `/features/`, `/self-host/`, `/configuration/`, `/mobile/`, `/about/`, `/security/`, `/privacy/`, `/compare/`, `/compare/grocy/`, `/compare/homebox/`, `/compare/kitchenowl/`, `/compare/pantry-check-nowaste/`, `/home-assistant/`, `/label-printing/`) and every static HTML page under `/docs/` using its canonical URL

#### Scenario: Unknown route
- **WHEN** a visitor requests a non-existent path
- **THEN** the custom 404 page explains that the page was not found and offers clear links back to Home, Features, and Self-Host

### Requirement: Uniform borders on rounded boxes
Rounded boxes (including `.callout`, `.callout-warn`, cards, and notice containers) SHALL use uniform 4-sided borders and SHALL NOT apply a colored accent border to only one side (such as a thick colored `border-left` stripe on a rounded box).

#### Scenario: Viewing standard and warning callouts
- **WHEN** a visitor views a standard `.callout` or warning `.callout-warn` box on `/configuration/`, `/self-host/`, or `/mobile/` in light or dark mode
- **THEN** the box renders with a uniform 1px border around all four sides using its semantic border token (`--border-strong` for `.callout`, `--it-warn-border` for `.callout-warn`) and subtle surface fill, with no thicker or differently colored single-side accent stripe
