import { siteConfig } from "@/lib/site-config";

export const MARKETPLACE_OPTIONS = [
  "Amazon FBA",
  "Walmart",
  "eBay",
  "TikTok Shop",
  "Multiple marketplaces",
  "Not sure yet",
] as const;

export const INQUIRY_TYPE_OPTIONS = [
  "General consultation",
  "Marketplace management",
  "Existing store management",
  "Business partnership",
  "Other",
] as const;

export type MarketplaceOption = (typeof MARKETPLACE_OPTIONS)[number];
export type InquiryTypeOption = (typeof INQUIRY_TYPE_OPTIONS)[number];

export interface OfficeLocation {
  id: string;
  region: string;
  label: string;
  address: string;
  phone: string;
  phoneHref: string;
  whatsappHref?: string;
  directionsHref: string;
  note: string;
}

export const OFFICE_LOCATIONS: readonly OfficeLocation[] = [
  {
    id: "us-office",
    region: "United States",
    label: "Cheektowaga, NY Office",
    address: siteConfig.contact.usAddress,
    phone: siteConfig.contact.usPhone,
    phoneHref: siteConfig.contact.usPhoneHref,
    directionsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      siteConfig.contact.usAddress,
    )}`,
    note: "US business contact line and regional corporate address.",
  },
  {
    id: "bd-office",
    region: "Bangladesh",
    label: "Rajshahi Operations Office",
    address: siteConfig.contact.bdAddress,
    phone: siteConfig.contact.bdPhone,
    phoneHref: siteConfig.contact.bdPhoneHref,
    whatsappHref: siteConfig.contact.bdWhatsAppHref,
    directionsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      siteConfig.contact.bdAddress,
    )}`,
    note: "In-house marketplace research, account management, and operations hub.",
  },
] as const;

export const CONTACT_HERO_CONTENT = {
  eyebrow: "Contact",
  headlineLines: [
    "Let's talk about",
    "your next",
    "marketplace move.",
  ] as const,
  summary:
    "Start with a free thirty-minute consultation. We review your capital, preferred marketplace, and timeline, and give you a straightforward view of whether Pinnacle BD is the right fit.",
  responseNote: "Fastest reply on WhatsApp. Typically replies within one business day.",
} as const;

export const CONSULTATION_EXPECTATIONS: readonly string[] = [
  "Direct conversation about your capital range and marketplace options.",
  "Clear explanation of store ownership, profit-share structure, and onboarding.",
  "Realistic launch and trading timelines rather than marketing promises.",
] as const;
