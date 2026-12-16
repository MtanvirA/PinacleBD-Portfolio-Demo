export interface ServiceMarketplaceDetail {
  id: "amazon" | "walmart" | "ebay" | "tiktok";
  index: string;
  name: string;
  suitedTo: string;
  decidingFactor: string;
  whatWeRun: string;
  capitalNote: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ServiceCapabilityDetail {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  summary: string;
  operationalDetail: string;
  focusLabel: string;
}

export const SERVICES_HERO = {
  eyebrow: "Marketplace Services",
  headline: ["Four marketplaces.", "Eight integrated jobs."],
  description:
    "Running a marketplace store is not one task. It is eight, running at once, every day. You own the business and approve the strategy; our team executes all four platforms and all eight functions in-house.",
  artwork: {
    src: "/images/editorial/hero/hero-operations-centerpiece.webp",
    width: 1200,
    height: 900,
    alt: "Illustrative isometric diagram of an integrated e-commerce marketplace store connected to inventory shelves, sorting modules, and fulfilment pathways",
  },
} as const;

export const SERVICES_MARKETPLACES: readonly ServiceMarketplaceDetail[] = [
  {
    id: "amazon",
    index: "01",
    name: "Amazon FBA",
    suitedTo: "Scale and volume",
    decidingFactor: "Marketplace account health",
    whatWeRun: "Sourcing and buy box",
    capitalNote: "Suited to higher inventory depth and buy-box competition",
    description:
      "The largest buyer base and highest seller density. Amazon rewards scale and punishes account-health mistakes harder than anywhere else, so daily seller performance monitoring and disciplined sourcing sit at the center.",
    image: "/images/editorial/marketplaces/amazon-fba-fulfilment.webp",
    imageAlt:
      "Illustrative isometric warehouse shelving racks, stacked cartons, and dispatch lanes representing Amazon FBA fulfilment",
  },
  {
    id: "walmart",
    index: "02",
    name: "Walmart",
    suitedTo: "Fewer competing sellers",
    decidingFactor: "Strict approval",
    whatWeRun: "Setup and fulfilment",
    capitalNote: "Longer approval timeline with steadier category margins",
    description:
      "Seller approval takes weeks rather than days and rejects a meaningful share of applicants. In exchange, the competitive set inside a category is smaller, allowing steadier margins once the store begins trading.",
    image: "/images/editorial/marketplaces/walmart-retail-catalogue.webp",
    imageAlt:
      "Illustrative isometric retail archway and curated product catalogue shelves representing Walmart marketplace operations",
  },
  {
    id: "ebay",
    index: "03",
    name: "eBay",
    suitedTo: "Margin per listing",
    decidingFactor: "Listing quality",
    whatWeRun: "Research and returns",
    capitalNote: "Lowest entry cost with slower, margin-led growth",
    description:
      "Rewards listing precision and disciplined returns handling rather than heavy advertising spend. Growth is slower and steadier, suited to owners who want to watch the operating model work before committing more capital.",
    image: "/images/editorial/marketplaces/ebay-listing-margin.webp",
    imageAlt:
      "Illustrative isometric display plinths with wrapped parcels and precision balance markers representing eBay listings",
  },
  {
    id: "tiktok",
    index: "04",
    name: "TikTok Shop",
    suitedTo: "Trend-led products",
    decidingFactor: "Discovery, not search",
    whatWeRun: "Trends and creators",
    capitalNote: "Short product cycles suited to agile inventory turns",
    description:
      "Discovery-driven rather than search-driven, where creator collaborations and product trends move traffic rapidly. Inventory must move cleanly to match shorter product cycles.",
    image: "/images/editorial/marketplaces/tiktok-creator-commerce.webp",
    imageAlt:
      "Illustrative isometric creator studio display stage with signal rings and rapid dispatch parcels representing TikTok Shop",
  },
] as const;

export const SERVICES_CAPABILITIES: readonly ServiceCapabilityDetail[] = [
  {
    id: "store-setup",
    index: "01",
    name: "Store setup",
    shortLabel: "Setup",
    summary:
      "Account registration, branding, and marketplace configuration done to spec on day one.",
    operationalDetail:
      "The store account stays registered in your name. Compliance groundwork, tax/business profile alignment, and platform configuration are verified before sourcing begins.",
    focusLabel: "Account architecture & compliance",
  },
  {
    id: "product-research",
    index: "02",
    name: "Product research",
    shortLabel: "Research",
    summary:
      "High-demand products with defensible margin, chosen from live market and competitor data.",
    operationalDetail:
      "Candidates are screened across four checks in order: steady twelve-month demand, net margin after every referral/fulfilment/storage/freight cost, category competition structure, and dual-supplier supply risk.",
    focusLabel: "4-step demand & margin screen",
  },
  {
    id: "pricing-inventory",
    index: "03",
    name: "Pricing and inventory",
    shortLabel: "Pricing",
    summary:
      "Stock levels, repricing, and supplier performance monitored continuously.",
    operationalDetail:
      "Replenishment cadence, buy-box competitiveness, and supplier lead times are tracked so capital is neither stranded in slow-moving stock nor lost to stockouts.",
    focusLabel: "Live stock & repricing discipline",
  },
  {
    id: "order-fulfilment",
    index: "04",
    name: "Order fulfilment",
    shortLabel: "Fulfilment",
    summary:
      "Orders, supplier coordination, and shipment tracking handled end-to-end.",
    operationalDetail:
      "Every order moves through verified supplier dispatch, inbound freight coordination, and tracking updates to keep late-shipment and defect metrics clean.",
    focusLabel: "End-to-end dispatch control",
  },
  {
    id: "customer-support",
    index: "05",
    name: "Customer support",
    shortLabel: "Support",
    summary:
      "Buyer messages, disputes, and returns answered by our team under your store name.",
    operationalDetail:
      "Prompt, policy-compliant buyer communication protects seller feedback and prevents avoidable order-defect escalations.",
    focusLabel: "Handled under your store identity",
  },
  {
    id: "marketing-support",
    index: "06",
    name: "Marketing support",
    shortLabel: "Marketing",
    summary:
      "Marketplace promotions, campaigns, and creator collaborations that move real traffic.",
    operationalDetail:
      "Campaign spend is measured against net unit economics rather than vanity impressions, adapting to each platform's search or discovery mechanics.",
    focusLabel: "Platform-native traffic levers",
  },
  {
    id: "reporting",
    index: "07",
    name: "Reporting",
    shortLabel: "Reporting",
    summary:
      "Plain performance reporting separating gross sales, named deductions, and net profit.",
    operationalDetail:
      "Every deduction — referral fees, fulfilment, storage, inbound freight, returns, and advertising — is listed on its own line rather than hidden inside a single cost figure.",
    focusLabel: "Gross, deductions & net clarity",
  },
  {
    id: "growth",
    index: "08",
    name: "Growth",
    shortLabel: "Growth",
    summary:
      "Continuous optimization and category expansion after launch, never a handover.",
    operationalDetail:
      "Once core listings establish trading history and account standing, additional categories and deeper inventory positions are layered in systematically.",
    focusLabel: "Compounding catalog depth",
  },
] as const;

export const SERVICES_FLOW_STEPS = [
  {
    step: "01",
    label: "Account & Screening",
    connects: "Store setup -> Product research",
    detail: "Clean store configuration paired with strict four-check product validation before capital is committed.",
  },
  {
    step: "02",
    label: "Inventory & Fulfilment",
    connects: "Pricing & inventory -> Order fulfilment",
    detail: "Continuous stock and supplier coordination feeding reliable dispatch and healthy seller metrics.",
  },
  {
    step: "03",
    label: "Traffic & Buyer Care",
    connects: "Marketing support -> Customer support",
    detail: "Targeted platform visibility supported by responsive buyer service under your store name.",
  },
  {
    step: "04",
    label: "Ledger & Expansion",
    connects: "Reporting -> Growth",
    detail: "Line-item profit reporting informing disciplined category expansion and long-term store value.",
  },
] as const;
