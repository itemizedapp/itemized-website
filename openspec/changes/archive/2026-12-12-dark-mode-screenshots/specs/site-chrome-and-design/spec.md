## MODIFIED Requirements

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
