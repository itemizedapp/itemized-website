# Design

## Context

See `proposal.md` for motivation and scope (Option A: balanced integration across existing pages). Key repository constraints:
- All marketing and setup copy in `itemized-website` avoids em-dashes (`—`) and renders `itemized` in lowercase mid-sentence.
- CI builds run `scripts/fetch-docs.mjs` against the latest published `itemized` release tarball (`itemized-docs.tar.gz`) and then run `npm run check:dist` (`check:links` fails if any internal `/docs/...` link points to an HTML page not present in that fetched tarball!).
- Playwright tests (`npm run test:browser`) verify WCAG 2.1 AA, responsive widths without horizontal overflow, and no-JS navigation.

## Goals / Non-Goals

**Goals:**
- Elevate the Home Assistant App (`itemizedapp/itemized-ha-app`) and `itemized-hass` integration across `/`, `/features/`, `/self-host/`, and `/configuration/` with accurate, scannable setup guidance.
- Keep `AUTH_MODE`, `HA_TRUSTED_PROXIES`, and `HA_APP_SLUG` aligned with upstream `docs/self-hosting/configuration.md`.
- Keep all links valid in CI regardless of release timing between `itemized` and `itemized-website`.

**Non-Goals:**
- Adding a separate full-width Home Assistant landing band to `src/pages/index.astro` (Option A keeps the existing section cadence).
- Committing generated `public/docs/` files or requiring unreleased upstream docs HTML files before `itemized` releases.

## Decisions

1. **Dedicated Home Assistant links in `src/lib/site.ts`**
   - Add `haAppRepo` (`https://github.com/itemizedapp/itemized-ha-app`), `haAppInstall` (`https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fitemizedapp%2Fitemized-ha-app`), `haIntegrationRepo` (`https://github.com/itemizedapp/itemized-hass`), `haIntegrationHacs` (`https://my.home-assistant.io/redirect/hacs_repository/?owner=itemizedapp&repository=itemized-hass&category=integration`), and `haIntegrationConfigFlow` (`https://my.home-assistant.io/redirect/config_flow_start/?domain=itemized`).

2. **Safe `/docs/` linking for `check:links` compatibility**
   - In `self-host.astro`, `features.astro`, and `index.astro`, link directly to GitHub repos / My Home Assistant URLs and to already-published `/docs/` anchors (such as `/docs/self-hosting/index.html#home-assistant-mode`, `/docs/configure/api-tokens-and-integrations.html`, `/docs/configure/home-assistant-blueprints.html`) so `npm run check:dist` passes in CI even before a new `itemized` release publishes `home-assistant.html`.

3. **Placement on `/self-host/` (`src/pages/self-host.astro`)**
   - Add `<a href="#home-assistant">Home Assistant</a>` to `.jump-nav` between Unraid and HTTPS & Reverse Proxy, add a `#home-assistant` section explaining both installing `itemized-ha-app` and pairing `itemized-hass` (HACS search / custom repo / My Home Assistant link), and clarify in `#ingress` that HA OS/Supervised users should use the App while keeping `TRUST_INGRESS_HEADER=true` guidance for manual Ingress.

4. **Dedicated `home-assistant` group in `src/lib/features.ts`**
   - Add a 3-card `home-assistant` group (App, `itemized-hass` integration & entities/actions, and blueprints/zero-HACS REST) after `notifications-and-integrations`, update `notifications-and-integrations` to focus on Web Push + Personal API Tokens/REST API, and mention the Home Assistant App under `self-hosting`. Check `src/components/Icon.astro` during implementation and use an existing icon or add `home`.

## Risks / Trade-offs

- **Section alternation (`section-alt`) on `/features/` and `/self-host/`** -> Ensure alternating background classes (`section` vs. `section-alt`) remain balanced and verify visual contrast + jump navigation via `npm run test:browser`.
- **Internal `/docs/` link breakage in CI** -> Avoid linking to brand-new docs filenames not yet in `itemized`'s latest release tarball until that release ships.
