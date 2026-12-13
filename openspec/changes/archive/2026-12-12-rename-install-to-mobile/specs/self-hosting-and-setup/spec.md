# Spec Delta: self-hosting-and-setup

## MODIFIED Requirements

### Requirement: Mobile PWA and Install page
The Mobile page (`/mobile/`) SHALL use a `<title>` referencing `Mobile PWA & USB Barcode Scanners` and a `Mobile` page kicker with a concise `<meta name="description">` (`<= 160` characters), guide users through installing itemized as a Progressive Web App on iOS, Android, and desktop browsers, showcase the installed mobile interface using the docs-sourced mobile screenshot, and explain HTTPS and Home Screen prerequisites for camera scanning and Web Push notifications.

#### Scenario: Installing on iOS, Android, or desktop
- **WHEN** a visitor opens `/mobile/`
- **THEN** the page provides clear step-by-step instructions for adding itemized to the home screen from iOS Safari, Android Chrome, and desktop Chromium/Edge browsers, plus a note that USB and Bluetooth barcode scanners work directly on desktop and mobile in the Scan view

#### Scenario: Previewing the mobile PWA interface
- **WHEN** a visitor views `/mobile/`
- **THEN** the page renders a framed, captioned portrait preview of the mobile interface sourced from `/docs/assets/mobile-pwa.png` with descriptive alt text, explicit intrinsic dimensions, lazy loading, and a constrained portrait width so it displays cleanly without distorting layout across mobile, tablet, and desktop viewports

#### Scenario: Explaining HTTPS prerequisite for camera scanning
- **WHEN** a mobile user checks camera barcode scanning and notification requirements on `/mobile/`
- **THEN** the page prominently states that HTTPS is required for live camera barcode scanning and Web Push daily digest notifications on mobile browsers, and links directly to the HTTPS reverse proxy section on `/self-host/`

#### Scenario: Explaining iOS Home Screen prerequisite for Web Push notifications
- **WHEN** an iOS user reviews PWA installation on `/mobile/`
- **THEN** the page notes that iOS requires adding itemized to the Home Screen and launching it from that icon before enabling Web Push daily digest notifications
