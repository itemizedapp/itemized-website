# site-chrome-and-design Specification

## Purpose

Defines the site-wide visual design system, shared navigation chrome, accessibility standards, progressive enhancement, and SEO/discovery metadata for the Itemized marketing website.

## Requirements

### Requirement: Site-wide visual design and light/dark theme support
The website SHALL present a calm, flat, high-contrast editorial visual design with crisp borders, generous whitespace, Inter typography, Itemized's indigo brand palette (`#6366f1` / `#4338ca` accent), and automatic light and dark color schemes—including system-matched marketing screenshots without JavaScript—following the visitor's system `prefers-color-scheme` preference.

#### Scenario: Visitor loads any page in light or dark mode
- **WHEN** a visitor opens any page with system color scheme set to light or dark
- **THEN** background, surface, border, body text, muted text, and accent link/button colors adapt automatically via CSS custom properties while maintaining WCAG AA contrast ratios

#### Scenario: Marketing page screenshots match system light and dark mode
- **WHEN** a visitor views a marketing page containing product screenshots (`/`, `/features/`, `/label-printing/`, `/mobile/`) with system color scheme set to light vs. dark (including when JavaScript is disabled or when the system color scheme changes while the page is open)
- **THEN** native `<picture>` elements (`<source media="(prefers-color-scheme: dark)" srcset="/docs/assets/<name>-dark.png">` with `<img src="/docs/assets/<name>.png">` fallback) display `/docs/assets/<name>.png` in light mode and `/docs/assets/<name>-dark.png` in dark mode, swapping automatically on OS theme change without JavaScript, while static `/docs/` pages remain out of scope

#### Scenario: Reduced motion preference
- **WHEN** a visitor has `prefers-reduced-motion: reduce` enabled
- **THEN** decorative transitions and animations are suppressed or kept static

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

### Requirement: Accessibility and semantic structure
Every page SHALL provide a skip-to-content link, a single `<main id="main">` landmark, proper heading hierarchy starting with a single `<h1>`, visible `:focus-visible` outlines, and descriptive `alt` text for meaningful images.

#### Scenario: Keyboard skip navigation
- **WHEN** a keyboard user presses Tab upon landing on any page
- **THEN** a "Skip to content" link receives focus and jumps directly to `#main`

#### Scenario: Automated accessibility audit
- **WHEN** automated accessibility checks run against rendered pages
- **THEN** there are zero serious or critical WCAG 2.1 AA violations and no horizontal overflow at 320px, 768px, or 1280px viewports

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

### Requirement: Brand name capitalization
The website SHALL render the brand name in lowercase as `itemized` everywhere—including the header and footer wordmark/logo, Open Graph card, page titles, structured data, and body copy—except when `Itemized` is the first word of a sentence.

#### Scenario: Logo, wordmark, and metadata
- **WHEN** a visitor or crawler loads any page or Open Graph preview
- **THEN** the header brand wordmark, footer brand wordmark, footer copyright line, page `<title>` brand name, `og:site_name`, JSON-LD brand `name`, and `og-card.png` display `itemized` in lowercase

#### Scenario: Prose copy capitalization
- **WHEN** a visitor reads headings, descriptions, or body paragraphs on any page
- **THEN** `itemized` appears in lowercase everywhere mid-sentence or in titles/labels, and `Itemized` is capitalized only when it starts a sentence

### Requirement: No em dashes in website copy and metadata
The marketing website SHALL NOT contain em dash characters (`—`, U+2014) or em dash HTML entities (`&mdash;`, `&#8212;`, `&#x2014;`) anywhere in rendered page titles, metadata, headings, body copy, lists, or table cells.

#### Scenario: Page titles and metadata
- **WHEN** a visitor or crawler loads any marketing website page
- **THEN** the `<title>`, `<meta name="description">`, Open Graph tags, Twitter card tags, and image alt text contain zero em dashes, using a pipe (`|`) for page title brand separation and standard punctuation elsewhere

#### Scenario: Visible page copy and tables
- **WHEN** a visitor reads headings, paragraphs, list items, or configuration reference tables on any marketing website page
- **THEN** zero em dashes appear anywhere in the rendered text, with empty configuration defaults rendered as `(none)` rather than an em dash

### Requirement: Uniform borders on rounded boxes
Rounded boxes (including `.callout`, `.callout-warn`, cards, and notice containers) SHALL use uniform 4-sided borders and SHALL NOT apply a colored accent border to only one side (such as a thick colored `border-left` stripe on a rounded box).

#### Scenario: Viewing standard and warning callouts
- **WHEN** a visitor views a standard `.callout` or warning `.callout-warn` box on `/configuration/`, `/self-host/`, or `/mobile/` in light or dark mode
- **THEN** the box renders with a uniform 1px border around all four sides using its semantic border token (`--border-strong` for `.callout`, `--it-warn-border` for `.callout-warn`) and subtle surface fill, with no thicker or differently colored single-side accent stripe

### Requirement: Consistent button styling in page CTA rows
Secondary action buttons inside page `.cta-row` containers SHALL use bordered `.btn-secondary` styling so every button has a clear surface and border against section backgrounds, reserving transparent `.btn-ghost` styling for top-header utility actions.

#### Scenario: Viewing multi-button CTA rows across marketing pages
- **WHEN** a visitor views any `.cta-row` on marketing pages (including wrapped 3- or 4-button rows on `/compare/grocy/`, `/home-assistant/`, `/label-printing/`, `/about/`, `/self-host/`, `/features/`, and `/`) in light or dark mode
- **THEN** all non-primary buttons render with uniform `.btn-secondary` surface fill and border rather than transparent `.btn-ghost` styling

### Requirement: Responsive data tables on mobile
Data tables across marketing pages (`/compare/grocy/`, `/compare/homebox/`, `/compare/kitchenowl/`, `/compare/pantry-check-nowaste/`, and `/configuration/`) SHALL render as multi-column tables at wider viewports (`>= 768px` for 3- and 4-column tables except 4-column comparison tables, which switch at `>= 900px`) and stack each row into full-width labeled blocks below that breakpoint so text never squeezes into narrow columns or clips horizontally.

#### Scenario: Viewing marketing data tables on mobile and desktop
- **WHEN** a visitor views a data table on `/compare/grocy/`, `/compare/homebox/`, `/compare/kitchenowl/`, or `/configuration/` below `768px` vs. at `>= 768px`
- **THEN** below `768px` each row displays a full-width shaded row header followed by full-width labeled cells (`data-label`) with zero horizontal overflow, and at `>= 768px` the standard multi-column table layout renders cleanly

#### Scenario: Viewing 4-column comparison tables across breakpoints
- **WHEN** a visitor views the 4-column comparison table on `/compare/pantry-check-nowaste/` below `900px` (including 320px phone and 768px tablet) vs. at `>= 900px`
- **THEN** below `900px` each row stacks cleanly into a full-width shaded row header followed by full-width labeled cells (`data-label`) with zero horizontal overflow, and at `>= 900px` the table renders all 4 columns side by side
