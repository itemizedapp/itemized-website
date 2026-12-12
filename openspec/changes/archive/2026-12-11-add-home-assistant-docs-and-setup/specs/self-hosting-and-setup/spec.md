## ADDED Requirements

### Requirement: Home Assistant App deployment and environment configuration
The Self-Host page (`/self-host/`) SHALL include a dedicated Home Assistant App deployment section alongside Docker and Unraid and update Ingress guidance to direct HA OS/Supervised users to the App, and the Configuration page (`/configuration/`) SHALL document `AUTH_MODE`, `HA_TRUSTED_PROXIES`, and `HA_APP_SLUG`.

#### Scenario: Deploying with the Home Assistant App on /self-host/
- **WHEN** a visitor opens `/self-host/`
- **THEN** the jump navigation and page body include a **Home Assistant** deployment section linking `https://github.com/itemizedapp/itemized-ha-app` and the My Home Assistant App repository badge URL, explaining sidebar Ingress, default `auth_mode: home_assistant`, `/app/<slug>` QR labels, cold SQLite backups, and pairing with `https://github.com/itemizedapp/itemized-hass` (via HACS search, custom repository, or the My Home Assistant HACS link)

#### Scenario: Subpath and Ingress section distinguishes manual Ingress from the App
- **WHEN** a visitor reads the Subpath & Ingress section on `/self-host/`
- **THEN** it recommends the Home Assistant App for Home Assistant OS and Supervised users while preserving `TRUST_INGRESS_HEADER=true` guidance for custom or `local`-mode Ingress setups

#### Scenario: Home Assistant environment variables listed on /configuration/
- **WHEN** an administrator inspects the environment variable reference on `/configuration/`
- **THEN** the Core server table includes `AUTH_MODE` (default `local`), `HA_TRUSTED_PROXIES` (default `172.30.32.2/32`), and `HA_APP_SLUG` (default `(empty)`) as env-only variables, matching the upstream `configuration.md` documentation
