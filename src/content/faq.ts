export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "how-service-works",
    question: "How does the service actually work?",
    answer:
      "We manage every part of the store: setup, product research, supplier management, listing optimization, inventory, customer support and ongoing growth. You own the business. We run the daily operation.",
    relatedLink: {
      label: "Explore our eight capabilities",
      href: "/services",
    },
  },
  {
    id: "which-marketplace",
    question: "Which marketplace should I choose?",
    answer:
      "That depends on your capital, your timeline and your tolerance for risk. During the consultation we recommend one, and we will say so plainly if none of the four is a good fit for you right now.",
    relatedLink: {
      label: "Compare supported marketplaces",
      href: "/services#marketplaces",
    },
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
    relatedLink: {
      label: "View documented case studies",
      href: "/case-studies",
    },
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
    relatedLink: {
      label: "See the four-stage process",
      href: "/process",
    },
  },
] as const;
