export interface StoryBeat {
  index: string;
  eyebrow: string;
  title: string;
  body: string;
}

export interface CoreValue {
  index: string;
  title: string;
  description: string;
}

export interface ClientPromise {
  index: string;
  title: string;
  description: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  experience: string;
  specialization: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface OperationsMember {
  name: string;
  role: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export const ABOUT_HERO = {
  eyebrow: "About Pinnacle BD",
  headline: ["We help build and grow", "e-commerce businesses."],
  intro:
    "Our strength comes from a team of experienced professionals across e-commerce expertise, research and development, client success, marketplace management, operations, and people management.",
  supporting:
    "Each pillar keeps our systems efficient, our reporting plain, and your store operation running for the long term.",
} as const;

export const COMPANY_STORY: readonly StoryBeat[] = [
  {
    index: "01",
    eyebrow: "The Observation",
    title: "People wanted online income. The complexity kept them stuck.",
    body: "Pinnacle BD was born from a simple observation: thousands of people wanted to build an online business, but the complexity of e-commerce kept them stuck. Setting up a store, finding winning products, managing orders, and handling customer service was overwhelming for most.",
  },
  {
    index: "02",
    eyebrow: "The Team",
    title: "Specialists for every part of the process.",
    body: "So we built a team of dedicated specialists who could handle every part of the process on behalf of our clients — from account setup and compliance to supplier coordination, pricing, fulfilment, and buyer support.",
  },
  {
    index: "03",
    eyebrow: "Today",
    title: "Four marketplaces, run in-house.",
    body: "Today Pinnacle BD manages stores across Amazon, Walmart, eBay, and TikTok Shop, operating all four channels in-house with teams in the United States and Bangladesh.",
  },
] as const;

export const MISSION_VISION = {
  mission: {
    eyebrow: "Our Mission",
    headline: "Empower every entrepreneur to build a hands-free income stream.",
    body: "To empower entrepreneurs worldwide by building and managing fully automated e-commerce businesses that generate consistent, scalable operations so our clients can live life on their own terms.",
  },
  vision: {
    eyebrow: "Our Vision",
    headline: "To be the world's most trusted e-commerce automation partner.",
    body: "To become a leading e-commerce automation agency recognized for transparent reporting, long-term client stewardship, and making marketplace business accessible without day-to-day operational strain.",
  },
} as const;

export const CORE_VALUES: readonly CoreValue[] = [
  {
    index: "01",
    title: "Results-driven",
    description:
      "Every decision we make is focused on growing your store's revenue and protecting unit economics.",
  },
  {
    index: "02",
    title: "Transparency",
    description:
      "We keep clients informed with regular performance reports separating gross sales, named costs, and net profit.",
  },
  {
    index: "03",
    title: "Client first",
    description:
      "We treat every store as if it were our own, with the same care, strategy, and daily oversight.",
  },
  {
    index: "04",
    title: "Innovation",
    description:
      "We stay ahead of marketplace policy changes, algorithm updates, and category trends to keep stores resilient.",
  },
] as const;

export const CLIENT_PROMISES: readonly ClientPromise[] = [
  {
    index: "01",
    title: "Your dedicated account manager",
    description:
      "Every client gets a personal point of contact who knows their store inside out and remains reachable.",
  },
  {
    index: "02",
    title: "Full transparency",
    description:
      "Plain reporting on revenue, cost, margin, and account health — whole numbers, not selected screenshots.",
  },
  {
    index: "03",
    title: "Your money, your account",
    description:
      "The store account and inventory stay in your name. We earn only an agreed share of store profit.",
  },
  {
    index: "04",
    title: "Daily store monitoring",
    description:
      "Account health and seller performance metrics are checked every working day, not only when something breaks.",
  },
  {
    index: "05",
    title: "Long-term partnership & platform expertise",
    description:
      "Specialists dedicated to each marketplace rather than generalists, built to compound over time.",
  },
] as const;

export const LEADERSHIP_TEAM: readonly LeadershipMember[] = [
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
] as const;

export const OPERATIONS_TEAM: readonly OperationsMember[] = [
  {
    name: "Jibon",
    role: "GM",
    description:
      "Leads production operations, team coordination, workflow execution, and quality control.",
    image: "/images/team-jibon-300x300.webp",
    width: 300,
    height: 300,
    alt: "Portrait of Jibon, GM at Pinnacle BD",
  },
  {
    name: "Rajib",
    role: "Senior Store Manager & Trainer",
    description:
      "Manages e-commerce stores while training team members and maintaining strong operational standards.",
    image: "/images/team-rajib-300x300.webp",
    width: 300,
    height: 300,
    alt: "Portrait of Rajib, Senior Store Manager and Trainer at Pinnacle BD",
  },
  {
    name: "Turjo",
    role: "Development & Operations Coordinator",
    description:
      "Supports business development, process improvement, and internal operations.",
    image: "/images/team-turjo-300x300.webp",
    width: 300,
    height: 300,
    alt: "Portrait of Turjo, Development and Operations Coordinator at Pinnacle BD",
  },
  {
    name: "Shohag",
    role: "Junior Store Manager",
    description:
      "Supports daily store management, order processing, store monitoring, and execution.",
    image: "/images/team-shohag-300x300.webp",
    width: 300,
    height: 300,
    alt: "Portrait of Shohag, Junior Store Manager at Pinnacle BD",
  },
] as const;

export const OFFICE_MEDIA = {
  reception: {
    src: "/images/about-office-reception-1152x1536.webp",
    width: 1152,
    height: 1536,
    alt: "Pinnacle BD Rajshahi office reception desk and bookshelf",
  },
  workspace: {
    src: "/images/IMG_4582.JPG-1024x576.webp",
    width: 1024,
    height: 576,
    alt: "Pinnacle BD operations specialists collaborating at laptops in the office",
  },
} as const;
