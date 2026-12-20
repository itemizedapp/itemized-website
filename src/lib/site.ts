export const SITE = {
  name: 'itemized',
  tagline: 'Self-hosted pantry, fridge, and freezer inventory built to reduce food waste, with expiration tracking, a synced Shopping workspace, Price History, barcode scanning, QR label printing, and Home Assistant integration.',
  url: 'https://itemizedapp.com',
  demo: 'https://demo.itemizedapp.com',
  appRepo: 'https://github.com/itemizedapp/itemized',
  releases: 'https://github.com/itemizedapp/itemized/releases',
  issues: 'https://github.com/itemizedapp/itemized/issues',
  securityAdvisories: 'https://github.com/itemizedapp/itemized/security/advisories/new',
  privacyDoc: 'https://github.com/itemizedapp/itemized/blob/main/PRIVACY.md',
  updateStats: 'https://updates.itemizedapp.com/stats',
  unraidTemplate: 'https://github.com/itemizedapp/itemized-unraid',
  haAppRepo: 'https://github.com/itemizedapp/itemized-ha-app',
  haAppInstall: 'https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgithub.com%2Fitemizedapp%2Fitemized-ha-app',
  haIntegrationRepo: 'https://github.com/itemizedapp/itemized-hass',
  haIntegrationHacs: 'https://my.home-assistant.io/redirect/hacs_repository/?owner=itemizedapp&repository=itemized-hass&category=integration',
  haIntegrationConfigFlow: 'https://my.home-assistant.io/redirect/config_flow_start/?domain=itemized',
  zebraZsb: 'https://www.zebra.com/content/smb/us/en.html',
  image: 'ghcr.io/itemizedapp/itemized:latest',
  ogImage: '/og-card.png',
  ogAlt: 'itemized: self-hosted pantry inventory and food expiration tracker interface',
} as const;

export const NAV = {
  home: '/',
  features: '/features/',
  selfHost: '/self-host/',
  configuration: '/configuration/',
  mobile: '/mobile/',
  docs: '/docs/',
  compare: '/compare/',
  compareGrocy: '/compare/grocy/',
  compareHomebox: '/compare/homebox/',
  compareKitchenowl: '/compare/kitchenowl/',
  comparePantryCheckNoWaste: '/compare/pantry-check-nowaste/',
  homeAssistant: '/home-assistant/',
  labelPrinting: '/label-printing/',
  about: '/about/',
  security: '/security/',
  privacy: '/privacy/',
} as const;

export const PRIMARY_NAV: readonly { label: string; href: string }[] = [
  { label: 'Features', href: NAV.features },
  { label: 'Self-Host', href: NAV.selfHost },
  { label: 'Configuration', href: NAV.configuration },
  { label: 'Mobile', href: NAV.mobile },
  { label: 'Docs', href: NAV.docs },
];

export const FOOTER_GROUPS: readonly { title: string; links: readonly { label: string; href: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: NAV.features },
      { label: 'Label printing', href: NAV.labelPrinting },
      { label: 'Home Assistant', href: NAV.homeAssistant },
      { label: 'Live demo', href: SITE.demo },
      { label: 'Install as PWA', href: NAV.mobile },
    ],
  },
  {
    title: 'Setup',
    links: [
      { label: 'Documentation', href: NAV.docs },
      { label: 'Self-host quick start', href: NAV.selfHost },
      { label: 'Configuration reference', href: NAV.configuration },
      { label: 'HTTPS reverse proxy', href: `${NAV.selfHost}#https` },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'All comparisons', href: NAV.compare },
      { label: 'itemized vs. Grocy', href: NAV.compareGrocy },
      { label: 'itemized vs. Homebox', href: NAV.compareHomebox },
      { label: 'itemized vs. KitchenOwl', href: NAV.compareKitchenowl },
      { label: 'itemized vs. Pantry Check & NoWaste', href: NAV.comparePantryCheckNoWaste },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'About', href: NAV.about },
      { label: 'Security', href: NAV.security },
      { label: 'Privacy', href: NAV.privacy },
    ],
  },
];
