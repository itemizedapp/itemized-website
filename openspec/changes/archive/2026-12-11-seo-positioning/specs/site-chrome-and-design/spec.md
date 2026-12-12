# Spec Delta

## MODIFIED Requirements

### Requirement: Responsive header and footer chrome
Every page SHALL render a consistent top header and site footer with keyboard-accessible navigation that works without JavaScript, keeping primary top navigation compact while exposing the dedicated landing pages in the 3-column footer.

#### Scenario: Desktop header navigation
- **WHEN** a visitor views the site on a desktop viewport
- **THEN** the header displays the Itemized mark and wordmark linking to `/`, the 5-item primary navigation (`Features`, `Self-Host`, `Configuration`, `Install`, `Docs`), a GitHub link, and a primary `Try Live Demo` call to action linking to `https://demo.itemizedapp.com`

#### Scenario: Mobile navigation without JavaScript
- **WHEN** a visitor views the site on a narrow mobile viewport with JavaScript disabled
- **THEN** the mobile menu opens and closes using native HTML `<details>`/`<summary>` disclosure controls and exposes all primary navigation links and CTAs

#### Scenario: Footer structure
- **WHEN** a visitor scrolls to the footer on any page
- **THEN** the footer displays the itemized pantry and food-expiration brand summary (`SITE.tagline`), three grouped navigation columns (`Product` including `Features`, `Label printing`, `Home Assistant`, `Live demo`, `Install as PWA`; `Setup` including `Documentation`, `Self-host quick start`, `Configuration reference`, `HTTPS reverse proxy`; and `Project` including `itemized vs. Grocy`, `About`, `Security`, `Privacy`), a quiet community/source row (GitHub repository, Releases, Issues, Live Demo), and a copyright/privacy note referencing Go + SQLite pantry and food expiry inventory

### Requirement: SEO metadata, structured data, sitemap, and 404 page
Every public page SHALL emit canonical URLs, unique `<title>` and concise `<meta name="description">`, Open Graph and Twitter card metadata (backed by a current `1200x630` `og-card.png` and pantry-focused `ogAlt`), optional `BreadcrumbList` structured data, and favicon/touch icons; the site SHALL also publish `/sitemap-index.xml` and `/sitemap-0.xml` covering both marketing routes and all `/docs/` canonical HTML URLs, `/robots.txt`, and a helpful `/404.html` page.

#### Scenario: Social preview and search engine metadata
- **WHEN** a crawler or social unfurler fetches any public page
- **THEN** the HTML `<head>` contains a canonical link rooted at `https://itemizedapp.com`, unique title and concise description (`<= 165` characters on marketing pages), `og:title`, `og:description`, `og:image` pointing to the refreshed `1200x630` `og-card.png` reflecting lowercase `itemized` pantry and food expiration positioning and the current `/docs/assets/inventory.png` screenshot, `og:image:alt` matching `SITE.ogAlt`, `og:url`, and `twitter:card` tags

#### Scenario: Complete sitemap coverage
- **WHEN** a crawler fetches `/sitemap-index.xml` and `/sitemap-0.xml`
- **THEN** the sitemap lists every non-404 marketing route (`/`, `/features/`, `/self-host/`, `/configuration/`, `/install/`, `/about/`, `/security/`, `/privacy/`, `/compare/grocy/`, `/home-assistant/`, `/label-printing/`) and every static HTML page under `/docs/` using its canonical URL

#### Scenario: Unknown route
- **WHEN** a visitor requests a non-existent path
- **THEN** the custom 404 page explains that the page was not found and offers clear links back to Home, Features, and Self-Host

## ADDED Requirements

### Requirement: Consistent button styling in page CTA rows
Secondary action buttons inside page `.cta-row` containers SHALL use bordered `.btn-secondary` styling so every button has a clear surface and border against section backgrounds, reserving transparent `.btn-ghost` styling for top-header utility actions.

#### Scenario: Viewing multi-button CTA rows across marketing pages
- **WHEN** a visitor views any `.cta-row` on marketing pages (including wrapped 3- or 4-button rows on `/compare/grocy/`, `/home-assistant/`, `/label-printing/`, `/about/`, `/self-host/`, `/features/`, and `/`) in light or dark mode
- **THEN** all non-primary buttons render with uniform `.btn-secondary` surface fill and border rather than transparent `.btn-ghost` styling

### Requirement: Responsive data tables on mobile
Data tables across marketing pages (`/compare/grocy/` and `/configuration/`) SHALL render as multi-column tables at tablet and desktop widths (`>= 768px`) and stack each row into full-width labeled blocks on mobile viewports (`< 768px`) so text never squeezes into narrow columns or clips horizontally.

#### Scenario: Viewing marketing data tables on mobile and desktop
- **WHEN** a visitor views a data table on `/compare/grocy/` or `/configuration/` below `768px` vs. at `>= 768px`
- **THEN** below `768px` each row displays a full-width shaded row header followed by full-width labeled cells (`data-label`) with zero horizontal overflow, and at `>= 768px` the standard multi-column table layout renders cleanly
