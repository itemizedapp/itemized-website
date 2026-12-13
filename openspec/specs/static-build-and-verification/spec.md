# static-build-and-verification Specification

## Purpose

Defines the static build output requirements for hosting on GitHub Pages, Cloudflare Pages, or Netlify, and the automated verification checks that keep the built site valid, accessible, and free of regressions.

## Requirements

### Requirement: Portable static build output
The project SHALL build to a self-contained static `dist/` directory that can be deployed directly to GitHub Pages, Cloudflare Pages, or Netlify without a custom server runtime, with `dist/sitemap-0.xml` indexing both marketing routes and all `/docs/` HTML pages.

#### Scenario: Building for static hosting
- **WHEN** `npm run build` is executed
- **THEN** `dist/` contains clean directory-based HTML pages (`/<route>/index.html`), `/404.html`, `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml` listing every marketing page and every `/docs/` canonical HTML URL, self-hosted assets (favicon, icons, `og-card.png`, screenshots, stylesheets), and zero server-side runtime dependencies

### Requirement: Automated post-build HTML, link, and SEO verification
The project SHALL provide automated check scripts that inspect the built `dist/` output and fail on broken internal links, missing or incomplete SEO metadata, invalid JSON-LD, incomplete sitemap coverage, skipped heading levels on marketing pages, unexpected third-party scripts, or prohibited em dash characters in marketing website pages.

#### Scenario: Internal link integrity check
- **WHEN** the post-build link check runs against `dist/`
- **THEN** every internal `href`, `src`, `source[srcset]`, and `#fragment` anchor resolves to an existing file or element ID in `dist/`, failing strictly with a clear report if any link or dark-mode screenshot asset is broken or missing

#### Scenario: SEO and metadata check
- **WHEN** the post-build SEO check runs against `dist/`
- **THEN** every public HTML page (excluding `404.html`) has a unique `<title>`, a non-empty `<meta name="description">` (`<= 165` characters on marketing pages), a canonical URL, Open Graph tags, and a single `<h1>`, and marketing pages maintain continuous heading levels inside `<main>`

#### Scenario: Sitemap, robots.txt, and JSON-LD validation
- **WHEN** the post-build SEO check validates discovery and structured data in `dist/`
- **THEN** `robots.txt` declares `Sitemap: https://itemizedapp.com/sitemap-index.xml`, `sitemap-0.xml` contains the canonical URL of every non-404 built HTML file (both marketing routes and `/docs/`), and every `<script type="application/ld+json">` tag parses as valid JSON

#### Scenario: Script hygiene check
- **WHEN** the post-build script check runs against `dist/`
- **THEN** no external third-party `<script src="http...">` tags exist in the built HTML

#### Scenario: Em dash prohibition check
- **WHEN** the post-build SEO and copy hygiene check runs against `dist/`
- **THEN** every built marketing website HTML file (excluding `/docs/`) contains zero em dash characters (`—`, U+2014) or em dash HTML entities (`&mdash;`, `&#8212;`, `&#x2014;`) in titles, meta tags, or rendered body content, failing with the offending file path if any are found

### Requirement: Responsive and no-JS browser verification
The project SHALL include automated verification confirming all core and landing pages render without horizontal overflow across mobile/tablet/desktop widths, remain navigable with JavaScript disabled, and pass automated accessibility checks.

#### Scenario: Running automated browser checks
- **WHEN** browser verification tests execute against the built `dist/` site
- **THEN** all routes registered in `tests/pages.ts` (including `/compare/grocy/`, `/home-assistant/`, and `/label-printing/`) pass axe-core WCAG 2.1 AA checks in light and dark mode, show zero horizontal overflow at 320px/768px/1280px, and keep navigation and copy-code/disclosure controls usable with JavaScript disabled

#### Scenario: Verifying light and dark screenshot selection
- **WHEN** Playwright browser verification inspects marketing pages containing screenshots (`/`, `/features/`, `/label-printing/`, `/mobile/`)
- **THEN** every screenshot resolves `img.currentSrc` to `/docs/assets/<name>.png` under `colorScheme: 'light'` and `/docs/assets/<name>-dark.png` under `colorScheme: 'dark'` with `naturalWidth > 0`, including when JavaScript is disabled
