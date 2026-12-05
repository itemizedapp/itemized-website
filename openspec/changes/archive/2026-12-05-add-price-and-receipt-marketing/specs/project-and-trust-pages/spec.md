# Spec Delta

## MODIFIED Requirements

### Requirement: Security page
The Security page (`/security/`) SHALL describe itemized's security model for self-hosters and how to report vulnerabilities responsibly.

#### Scenario: Reviewing security posture and reporting a vulnerability
- **WHEN** a self-hoster or security researcher opens `/security/`
- **THEN** the page documents key security controls (local password auth and OIDC SSO with PKCE, Admin/Member roles, SHA-256 hashed Personal API Tokens with optional expiration and instant revocation, non-root container execution via `PUID`/`PGID`, `TRUST_PROXY` rate-limiting behavior, HTTPS requirement for camera access and Web Push notifications, sandboxed `DEMO_MODE`, and receipt uploads limited to 1 to 4 size-capped images processed in memory and never persisted), and provides clear instructions for reporting security issues via GitHub Security Advisories or the repository

### Requirement: Privacy page
The Privacy page (`/privacy/`) SHALL clearly distinguish between the marketing website's privacy posture and a self-hosted itemized instance's data flow.

#### Scenario: Reviewing website and app privacy
- **WHEN** a visitor opens `/privacy/`
- **THEN** the page states that the marketing website sets no cookies, loads no third-party analytics or ad scripts, and collects no personal data, and clarifies that self-hosted itemized instances store all inventory, shopping, purchase price, and Price History data locally in SQLite with outbound calls only when the user invokes optional features (OpenFoodFacts barcode lookup, user-configured LLM provider for classification or receipt matching, user-configured OIDC IdP, browser push endpoints for optional Web Push daily digests, or configured LAN label printers)

#### Scenario: Receipt matching data flow
- **WHEN** a visitor reviews how optional receipt matching handles receipt photos
- **THEN** the page states that 1 to 4 receipt images are sent only to the vision provider the user explicitly configures, are processed in memory to match store and price lines, are never written to the SQLite database or filesystem, and that the feature is disabled in the public demo
