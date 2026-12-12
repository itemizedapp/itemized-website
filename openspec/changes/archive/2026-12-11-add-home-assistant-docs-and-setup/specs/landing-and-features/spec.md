## ADDED Requirements

### Requirement: Home Assistant App and integration highlights
The Home page (`/`) and Features page (`/features/`) SHALL present itemized's Home Assistant App (`itemizedapp/itemized-ha-app`) and Home Assistant custom integration (`itemizedapp/itemized-hass`) alongside the zero-HACS REST option using calm, concrete copy without em-dashes and with lowercase `itemized` mid-sentence.

#### Scenario: Home page highlights Home Assistant App and integration
- **WHEN** a visitor views `/`
- **THEN** the hardware and automations highlight card, self-hosting ownership pillars, next steps, and JSON-LD `featureList` reflect the Home Assistant App and `itemized-hass` integration (sensors, calendar, two-way shopping list, native actions, SSE live updates, and one-click pairing) alongside Web Push digests and Personal API Tokens, without adding a separate full-width Home Assistant landing band

#### Scenario: Features page includes dedicated Home Assistant group and App deployment
- **WHEN** a visitor browses `/features/`
- **THEN** an anchor-linked **Home Assistant** group covers the first-party App (sidebar Ingress, HA user sign-in, synced dark mode, `/app/<slug>` QR labels), the `itemized-hass` HACS integration (local App auto-detection, `/pair` browser pairing, SSE live sync, 4 sensors + expiration calendar + two-way `todo` list, 6 native actions & Assist/LLM use, integration-native blueprints), and the zero-HACS REST option, and the **Self-Hosting** group includes the Home Assistant App
