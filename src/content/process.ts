export interface ProcessStageDetail {
  index: string;
  ownership: "YOU + US" | "WE HANDLE IT";
  title: string;
  summary: string;
  activities: readonly string[];
  deliverable: string;
}

export interface PostLaunchPillar {
  index: string;
  title: string;
  description: string;
}

export const PROCESS_HERO = {
  eyebrow: "Our Process",
  headline: ["Four stages. You are needed", "in only the first one."],
  description:
    "We start with your capital, timeline, and risk tolerance to choose the right marketplace. From store setup onward, Pinnacle BD carries the build and daily operation.",
  artwork: {
    src: "/images/editorial/case-studies/amazon-scale-operations.webp",
    width: 960,
    height: 640,
    alt: "Illustrative isometric multi-tier warehouse pallets and logistics lanes showing progressive store stages",
  },
} as const;

export const PROCESS_STAGES_DETAIL: readonly ProcessStageDetail[] = [
  {
    index: "01",
    ownership: "YOU + US",
    title: "Discovery and strategy",
    summary:
      "We start with your goals, capital, and timeline, then recommend the marketplace and operating model that actually fit — and say so plainly if none of the four is right right now.",
    activities: [
      "Review capital genuinely set aside for inventory",
      "Match approval timelines across Amazon, Walmart, eBay, or TikTok Shop",
      "Confirm agreement scope, ownership, and setup/profit-split terms in writing",
    ],
    deliverable: "Marketplace selection & written operating agreement",
  },
  {
    index: "02",
    ownership: "WE HANDLE IT",
    title: "Store setup",
    summary:
      "Account creation, marketplace configuration, and compliance groundwork are built cleanly so the store passes verification and launches without avoidable holds.",
    activities: [
      "Register and configure the store account in your name",
      "Complete marketplace compliance and verification requirements",
      "Establish reporting structure and operational workflows",
    ],
    deliverable: "Verified, launch-ready marketplace account",
  },
  {
    index: "03",
    ownership: "WE HANDLE IT",
    title: "Research and operations",
    summary:
      "Product selection begins using live market and competitor data, followed by sourcing, listing optimization, inventory management, order fulfilment, and buyer support.",
    activities: [
      "Screen product candidates across demand, net margin, competition, and supply risk",
      "Verify suppliers, sample quality, and lead times before ordering",
      "Launch listings and manage daily pricing, dispatch, and buyer messages",
    ],
    deliverable: "Live product catalog & daily store execution",
  },
  {
    index: "04",
    ownership: "WE HANDLE IT",
    title: "Optimisation and growth",
    summary:
      "Performance is reviewed continuously and categories expand systematically, building a store worth more over time rather than chasing a single opening month.",
    activities: [
      "Monitor seller performance metrics and account health every working day",
      "Deliver plain line-item performance reporting separating gross, costs, and net",
      "Expand proven categories and deepen inventory on winning lines",
    ],
    deliverable: "Compounding catalog depth & sustained account health",
  },
] as const;

export const POST_LAUNCH_PILLARS: readonly PostLaunchPillar[] = [
  {
    index: "01",
    title: "Daily account health monitoring",
    description:
      "Seller performance and compliance metrics are watched every working day so performance notifications are answered the same day before they escalate.",
  },
  {
    index: "02",
    title: "Plain line-item reporting",
    description:
      "Reports separate gross sales, every deduction by name (referral, fulfilment, storage, freight, returns, advertising), and net profit — showing slow months honestly alongside strong ones.",
  },
  {
    index: "03",
    title: "Continuous optimization",
    description:
      "Repricing, supplier alternates, and category expansion continue after launch rather than treating initial setup as a one-time handover.",
  },
] as const;
