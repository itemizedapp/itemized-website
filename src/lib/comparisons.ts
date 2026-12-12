import { NAV } from './site';

export interface ComparisonEntry {
  slug: string;
  href: string;
  label: string;
  shortTitle: string;
  focusTag: string;
  icon: string;
  summary: string;
}

export const COMPARISONS: readonly ComparisonEntry[] = [
  {
    slug: 'grocy',
    href: NAV.compareGrocy,
    label: 'itemized vs. Grocy',
    shortTitle: 'Grocy',
    focusTag: 'Self-hosted household ERP',
    icon: 'database',
    summary:
      'Grocy covers full household ERP modules including chores, batteries, recipes, and equipment. Itemized focuses on pantry, fridge, and freezer expiry tracking, lower onboarding friction, synced shopping, and built-in QR label printing.',
  },
  {
    slug: 'homebox',
    href: NAV.compareHomebox,
    label: 'itemized vs. Homebox',
    shortTitle: 'Homebox',
    focusTag: 'Self-hosted asset & bin tracker',
    icon: 'home',
    summary:
      'Homebox excels at durable assets, warranties, manuals, and storage bins. Itemized focuses on perishable groceries, expiration rules, barcode onboarding, and shopping lists, and many households run both side by side.',
  },
  {
    slug: 'kitchenowl',
    href: NAV.compareKitchenowl,
    label: 'itemized vs. KitchenOwl',
    shortTitle: 'KitchenOwl',
    focusTag: 'Self-hosted recipes & grocery lists',
    icon: 'shopping-cart',
    summary:
      'KitchenOwl centers on recipes, weekly meal planning, smart grocery lists, and shared expenses with native Flutter apps. Itemized centers on per-item expiry tracking, nested locations, barcode scanning, QR labels, and Home Assistant depth.',
  },
  {
    slug: 'pantry-check-nowaste',
    href: NAV.comparePantryCheckNoWaste,
    label: 'itemized vs. Pantry Check & NoWaste',
    shortTitle: 'Pantry Check & NoWaste',
    focusTag: 'Cloud & mobile pantry apps',
    icon: 'smartphone',
    summary:
      'Pantry Check and NoWaste offer fast cloud-synced mobile onboarding with tiered limits or upgrades. Itemized gives you self-hosted SQLite data ownership, unlimited items and household members, USB scanners, LAN QR label printing, and Home Assistant.',
  },
] as const;
