export type MarketplaceId = "amazon" | "walmart" | "ebay" | "tiktok";

export interface MarketplaceItem {
  id: MarketplaceId;
  name: string;
  suitedTo: string;
  decidingFactor: string;
  whatWeRun: string;
  summary: string;
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  description: string;
  metricHint: string;
}

export interface ProcessStage {
  index: string;
  ownership: "YOU + US" | "WE HANDLE IT";
  title: string;
  description: string;
  deliverable: string;
}

export interface CaseStudySummary {
  id: string;
  marketplace: string;
  reportedSales: string;
  reportedLabel: string;
  title: string;
  initialCapital: string;
  totalDeployed: string;
  timeframe: string;
  context: string;
  caveat: string;
  href: string;
}

export interface TeamLeaderPreview {
  name: string;
  role: string;
  experience: string;
  specialization: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface PlanTier {
  id: string;
  name: string;
  target: string;
  productInvestment: string;
  investmentNote: string;
  setupFee: string;
  profitSplit: string;
  included: readonly string[];
  highlighted?: boolean;
}

export const HERO_CONTENT = {
  eyebrow: "E-Commerce Marketplace Operations",
  headline: "Own the business. We run the operation.",
  subheadline:
    "Pinnacle BD builds and operates Amazon FBA, Walmart, eBay, and TikTok Shop stores for owners who want marketplace margin without day-to-day operational work.",
  primaryCta: { label: "Book a Consultation", href: "/contact" },
  secondaryCta: { label: "Explore Our Approach", href: "/process" },
  trustPoints: [
    "Free 30-minute strategy call",
    "No obligation",
    "Store account & inventory stay in your name",
  ],
  plateLabel: "Operating Ecosystem",
  heroArtwork: {
    src: "/images/editorial/hero/hero-operations-centerpiece.webp",
    width: 1200,
    height: 900,
    alt: "Illustrative isometric diagram of an integrated e-commerce marketplace store connected to inventory shelves, sorting modules, and fulfilment pathways",
  },
  plateItems: [
    { label: "Marketplaces", value: "Amazon · Walmart · eBay · TikTok Shop" },
    { label: "Ownership", value: "Client-owned account & inventory" },
  ],
} as const;

export const MARKETPLACES: readonly MarketplaceItem[] = [
  {
    id: "amazon",
    name: "Amazon FBA",
    suitedTo: "Scale and volume",
    decidingFactor: "Marketplace account health",
    whatWeRun: "Sourcing and buy box",
    summary:
      "Highest ceiling, most competition. Built for sustained buy-box execution and strict seller performance compliance.",
    image: "/images/editorial/marketplaces/amazon-fba-fulfilment.webp",
    imageAlt:
      "Illustrative isometric warehouse shelving racks, stacked cartons, and dispatch lanes representing high-volume Amazon FBA fulfilment",
    href: "/services",
    ctaLabel: "Explore Amazon FBA",
  },
  {
    id: "walmart",
    name: "Walmart",
    suitedTo: "Fewer competing sellers",
    decidingFactor: "Strict approval",
    whatWeRun: "Setup and fulfilment",
    summary:
      "Fewer sellers, stricter entry. Approval takes longer, creating steadier category margins once trading begins.",
    image: "/images/editorial/marketplaces/walmart-retail-catalogue.webp",
    imageAlt:
      "Illustrative isometric retail archway and curated product catalogue shelves representing Walmart marketplace entry and merchandising",
    href: "/services",
    ctaLabel: "Explore Walmart",
  },
  {
    id: "ebay",
    name: "eBay",
    suitedTo: "Margin per listing",
    decidingFactor: "Listing quality",
    whatWeRun: "Research and returns",
    summary:
      "Lowest entry cost, margin-led. Steady growth driven by listing precision and disciplined returns handling.",
    image: "/images/editorial/marketplaces/ebay-listing-margin.webp",
    imageAlt:
      "Illustrative isometric display plinths with wrapped parcels and precision balance markers representing margin-led eBay listings",
    href: "/services",
    ctaLabel: "Explore eBay",
  },
  {
    id: "tiktok",
    name: "TikTok Shop",
    suitedTo: "Trend-led products",
    decidingFactor: "Discovery, not search",
    whatWeRun: "Trends and creators",
    summary:
      "Newest channel, fastest trends. Short product cycles suited to agile sourcing and creator-led demand.",
    image: "/images/editorial/marketplaces/tiktok-creator-commerce.webp",
    imageAlt:
      "Illustrative isometric creator studio display stage with signal rings and rapid dispatch parcels representing TikTok Shop discovery commerce",
    href: "/services",
    ctaLabel: "Explore TikTok Shop",
  },
] as const;

export const CAPABILITIES: readonly CapabilityItem[] = [
  {
    id: "store-setup",
    index: "01",
    name: "Store setup",
    shortLabel: "Setup",
    description:
      "Account registration, branding and marketplace configuration, done to spec on day one.",
    metricHint: "Compliance & account architecture",
  },
  {
    id: "product-research",
    index: "02",
    name: "Product research",
    shortLabel: "Research",
    description:
      "High demand products with defensible margin, chosen from live market and competitor data.",
    metricHint: "4-step demand & margin screen",
  },
  {
    id: "pricing-inventory",
    index: "03",
    name: "Pricing and inventory",
    shortLabel: "Pricing",
    description:
      "Stock levels, repricing and supplier performance monitored continuously.",
    metricHint: "Live stock & supplier tracking",
  },
  {
    id: "order-fulfilment",
    index: "04",
    name: "Order fulfilment",
    shortLabel: "Fulfilment",
    description:
      "Orders, supplier coordination and shipment tracking handled end-to-end.",
    metricHint: "End-to-end dispatch control",
  },
  {
    id: "customer-support",
    index: "05",
    name: "Customer support",
    shortLabel: "Support",
    description:
      "Buyer messages, disputes and returns answered by our team under your store name.",
    metricHint: "Under your store identity",
  },
  {
    id: "marketing-support",
    index: "06",
    name: "Marketing support",
    shortLabel: "Marketing",
    description:
      "Marketplace promotions, campaigns and creator collaborations that move real traffic.",
    metricHint: "Platform-native traffic levers",
  },
  {
    id: "reporting",
    index: "07",
    name: "Reporting",
    shortLabel: "Reporting",
    description:
      "Plain performance reporting separating gross sales, costs and net profit — not a dashboard you are left to interpret.",
    metricHint: "Gross, deductions & net clarity",
  },
  {
    id: "growth",
    index: "08",
    name: "Growth",
    shortLabel: "Growth",
    description:
      "Continuous optimization and category expansion after launch, never a handover.",
    metricHint: "Compounding catalog depth",
  },
] as const;

export const PROCESS_STAGES: readonly ProcessStage[] = [
  {
    index: "01",
    ownership: "YOU + US",
    title: "Discovery and strategy",
    description:
      "We start with your goals, capital and timeline, then recommend the marketplace and model that actually fit.",
    deliverable: "Marketplace fit & capital alignment",
  },
  {
    index: "02",
    ownership: "WE HANDLE IT",
    title: "Store setup",
    description:
      "Account creation, configuration and compliance groundwork, built so the store launches clean the first time.",
    deliverable: "Verified store build & compliance",
  },
  {
    index: "03",
    ownership: "WE HANDLE IT",
    title: "Research and operations",
    description:
      "Product selection begins and daily operations start: sourcing, listings, inventory and buyer support.",
    deliverable: "Live catalog & daily execution",
  },
  {
    index: "04",
    ownership: "WE HANDLE IT",
    title: "Optimisation and growth",
    description:
      "Performance is reviewed continuously and categories expand, so the store compounds instead of plateauing.",
    deliverable: "Category expansion & margin defense",
  },
] as const;

export const CASE_STUDIES_PREVIEW: readonly CaseStudySummary[] = [
  {
    id: "case-1-2m",
    marketplace: "Amazon FBA",
    reportedSales: "$1.2M",
    reportedLabel: "Reported Amazon sales",
    title: "From a $30K Start to $1.2M in Amazon Sales",
    initialCapital: "$30,000",
    totalDeployed: "~$150,000 deployed",
    timeframe: "Approximately 4 years",
    context:
      "The client started with $30,000 in initial capital. As the store developed and continued to perform, capital was progressively reinvested and redeployed into the operation.",
    caveat:
      "Individual results vary. $1.2M represents reported sales/revenue, not net profit, and is not a guarantee of future performance.",
    href: "/case-studies",
  },
  {
    id: "case-717k",
    marketplace: "Amazon FBA",
    reportedSales: "$717K",
    reportedLabel: "Reported Amazon sales",
    title: "From a $20K Start to $717K in Amazon Sales",
    initialCapital: "$20,000",
    totalDeployed: "$110,000 deployed",
    timeframe: "Approximately 3 years",
    context:
      "After nearly two years of working with several teams and seeing stores damaged or shut down, this client started with $20,000 and progressively rolled capital to $110,000.",
    caveat:
      "Individual results vary. $717,000 represents reported sales/revenue, not net profit, and is not a guarantee of future performance.",
    href: "/case-studies",
  },
] as const;

export const TEAM_PREVIEW = {
  eyebrow: "The People Behind It",
  title: "Specialists for every part of the process.",
  description:
    "Our strength comes from experienced professionals across marketplace strategy, research, client success, operations, and daily store execution.",
  officePhotos: {
    reception: {
      src: "/images/about-office-reception-1152x1536.webp",
      width: 1152,
      height: 1536,
      alt: "Pinnacle BD office reception area and bookshelf",
    },
    workspace: {
      src: "/images/IMG_4582.JPG-1024x576.webp",
      width: 1024,
      height: 576,
      alt: "Pinnacle BD operations specialists collaborating at laptops in the office",
    },
  },
  leaders: [
    {
      name: "Faysal Kabir",
      role: "Co-Founder & Chief Executive Officer (CEO)",
      experience: "6+ Years",
      specialization: "Client Relations & Business Growth Strategy",
      image: "/images/team-faysal-kabir.webp",
      width: 500,
      height: 500,
      alt: "Portrait of Faysal Kabir, Co-Founder and CEO at Pinnacle BD",
    },
    {
      name: "Ziaul Islam (Jony)",
      role: "Co-Founder & Chief Executive Officer (CEO)",
      experience: "8+ Years",
      specialization: "Amazon Marketplace Strategy & Operations",
      image: "/images/team-jony.webp",
      width: 500,
      height: 500,
      alt: "Portrait of Ziaul Islam (Jony), Co-Founder and CEO at Pinnacle BD",
    },
    {
      name: "Rakib Hasan Mun",
      role: "Managing Director (MD)",
      experience: "5+ Years",
      specialization: "Wholesale Operations & End-to-End Business Management",
      image: "/images/team-rakib-hasan-mun.webp",
      width: 500,
      height: 500,
      alt: "Portrait of Rakib Hasan Mun, Managing Director at Pinnacle BD",
    },
  ] satisfies readonly TeamLeaderPreview[],
  operationsTeam: [
    {
      name: "Jibon",
      role: "GM",
      image: "/images/team-jibon-300x300.webp",
      width: 300,
      height: 300,
      alt: "Portrait of Jibon, GM at Pinnacle BD",
    },
    {
      name: "Rajib",
      role: "Senior Store Manager & Trainer",
      image: "/images/team-rajib-300x300.webp",
      width: 300,
      height: 300,
      alt: "Portrait of Rajib, Senior Store Manager & Trainer at Pinnacle BD",
    },
    {
      name: "Turjo",
      role: "Development & Operations Coordinator",
      image: "/images/team-turjo-300x300.webp",
      width: 300,
      height: 300,
      alt: "Portrait of Turjo, Development & Operations Coordinator at Pinnacle BD",
    },
    {
      name: "Shohag",
      role: "Junior Store Manager",
      image: "/images/team-shohag-300x300.webp",
      width: 300,
      height: 300,
      alt: "Portrait of Shohag, Junior Store Manager at Pinnacle BD",
    },
  ] as const,
} as const;

export const PLANS_PREVIEW: readonly PlanTier[] = [
  {
    id: "starter",
    name: "Starter",
    target: "For a first marketplace store, tested carefully.",
    productInvestment: "$15,000",
    investmentNote: "Capital you own, spent on inventory, not fees.",
    setupFee: "Quoted on your call",
    profitSplit: "Agreed on your call",
    included: [
      "Fully managed e-commerce store",
      "Product sourcing & setup",
      "Store management & optimization",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    target: "For scaling past a single category.",
    productInvestment: "$25,000",
    investmentNote: "Wider catalog, deeper stock on what sells.",
    setupFee: "Quoted on your call",
    profitSplit: "Agreed on your call",
    included: [
      "Fully managed e-commerce store",
      "Product sourcing & setup",
      "Store management & optimization",
    ],
    highlighted: true,
  },
  {
    id: "scale",
    name: "Million Dollar Scale",
    target: "For building toward a seven-figure store.",
    productInvestment: "$50,000",
    investmentNote: "Best unit economics and the lowest split we offer.",
    setupFee: "Quoted on your call",
    profitSplit: "Agreed on your call",
    included: [
      "Fully managed e-commerce store",
      "Product sourcing & setup",
      "Store management & optimization",
    ],
  },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MARQUEE_ITEMS: readonly string[] = [
  "MARKETPLACE OPERATIONS",
  "PRODUCT RESEARCH",
  "INVENTORY MANAGEMENT",
  "ORDER FULFILMENT",
  "ACCOUNT HEALTH",
  "MONTHLY REPORTING",
  "BUSINESS GROWTH",
] as const;

export const HOMEPAGE_FAQS: readonly FaqItem[] = [
  {
    id: "how-service-works",
    question: "How does the service actually work?",
    answer:
      "We manage every part of the store: setup, product research, supplier management, listing optimization, inventory, customer support and ongoing growth. You own the business. We run the daily operation.",
  },
  {
    id: "which-marketplace",
    question: "Which marketplace should I choose?",
    answer:
      "That depends on your capital, your timeline and your tolerance for risk. During the consultation we recommend one, and we will say so plainly if none of the four is a good fit for you right now.",
  },
  {
    id: "own-my-store",
    question: "Do I own my store?",
    answer:
      "Yes. The account, the inventory and the profit are yours. Pinnacle operates the store on your behalf under an agreement that you can end.",
  },
  {
    id: "how-pinnacle-paid",
    question: "How is Pinnacle paid?",
    answer:
      "We take an agreed share of the store profit, so we earn only when the store earns. The exact split is set out in your agreement and confirmed with you before anything is signed.",
  },
  {
    id: "how-much-time",
    question: "How much of my time does this take?",
    answer:
      "Onboarding takes a few hours spread across the first two weeks. After that your involvement is limited to reviewing the monthly report and approving decisions that change the direction of the store.",
  },
  {
    id: "time-before-trading",
    question: "How long before the store is trading?",
    answer:
      "Setup and marketplace approval timelines differ by platform. We give you a realistic date during the consultation rather than a marketing one, and volume builds from there rather than on day one.",
  },
] as const;
