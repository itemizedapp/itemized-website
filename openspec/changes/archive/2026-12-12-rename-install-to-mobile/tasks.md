# Tasks

## 1. Route & Navigation

- [x] 1.1 Update `src/lib/site.ts` to rename `NAV.install` to `NAV.mobile` (`'/mobile/'`), rename the `PRIMARY_NAV` entry from `'Install'` to `'Mobile'`, and point the footer `Product` column `Install as PWA` link to `NAV.mobile`; verify `src/lib/site.ts` exports `NAV.mobile` and contains no `NAV.install` or `'Install'` primary nav entry.
- [x] 1.2 Move `src/pages/install.astro` to `src/pages/mobile.astro`, update `<p class="kicker">Install</p>` to `<p class="kicker">Mobile</p>` and `<title>` to `"Mobile PWA & USB Barcode Scanners"`, and confirm `src/pages/install.astro` no longer exists.

## 2. Internal Cross-Links & Tests

- [x] 2.1 Update all internal references from `NAV.install` to `NAV.mobile` in `src/pages/index.astro`, `src/pages/self-host.astro`, `src/pages/configuration.astro`, `src/pages/label-printing.astro`, and `src/pages/compare/pantry-check-nowaste.astro`; verify `npm run check` passes with zero TypeScript or Astro template errors.
- [x] 2.2 Update `tests/pages.ts` to replace `'/install/'` with `'/mobile/'` and verify via repository search that no `/install/` or `NAV.install` references remain in `src/` or `tests/`.

## 3. Verification

- [x] 3.1 Run `npm run build` and `npm run check:dist`, confirming `dist/mobile/index.html` exists, `dist/install/` does not exist, `dist/sitemap-0.xml` lists `https://itemizedapp.com/mobile/` instead of `/install/`, and all link, SEO, and script checks pass.
- [x] 3.2 Run `npm run test:browser` and verify all Playwright accessibility, responsive width, and no-JS tests pass against the updated routes and `Mobile` navigation item.
