export type ArticleCategory =
  | "Operations"
  | "Sourcing"
  | "Strategy"
  | "Reporting";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  callout?: string;
}

export interface ArticleRecord {
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  publishedAt: string;
  sourceFile: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  sections: readonly ArticleSection[];
}

export interface PendingArticleRecord {
  title: string;
  category: ArticleCategory;
  publishedAt: string;
  excerpt: string;
  sourceNote: string;
}

export const ARTICLE_CATEGORIES: readonly ArticleCategory[] = [
  "Operations",
  "Sourcing",
  "Strategy",
  "Reporting",
] as const;

export const ARTICLES: readonly ArticleRecord[] = [
  {
    slug: "what-a-marketplace-suspension-actually-looks-like",
    category: "Operations",
    title: "What a marketplace suspension actually looks like",
    excerpt:
      "It rarely arrives as a warning. Here is the sequence a suspension follows, what can genuinely be appealed, and the three habits that keep most stores out of it.",
    publishedAt: "11 Sep 2026",
    sourceFile: "What a marketplace suspension actually looks like – Pinnacle BD 2026-12-16 09-48-41.pdf",
    image: "/images/editorial/marketplaces/amazon-fba-fulfilment.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric warehouse shelves and dispatch lanes representing marketplace account health and fulfilment compliance",
    sections: [
      {
        id: "overview",
        heading: "Why the sequence matters",
        paragraphs: [
          "Every company in this category will tell you suspensions are rare. That is true and it is also beside the point. What matters to an owner is what happens in the week it does occur, and almost nobody publishes that.",
        ],
      },
      {
        id: "the-sequence",
        heading: "The sequence",
        paragraphs: [
          "It does not usually begin with a suspension. It begins with a performance notification: a spike in late shipments, an inauthentic-item complaint, or a listing flagged against a brand registry. The account stays open. Most owners never hear about this stage because it is handled the same day.",
          "If the notification is not resolved, the platform moves to a funds hold before it moves to a suspension. Disbursements stop while the account stays live. This is the stage that surprises people, because the store appears to be trading normally and the money simply does not arrive.",
          "A suspension is the third step. Listings come down, the storefront returns an error, and the platform asks for a plan of action. From this point the clock is measured in days, not weeks.",
        ],
      },
      {
        id: "what-can-be-appealed",
        heading: "What can be appealed, and what cannot",
        paragraphs: [
          "Performance suspensions are appealable and usually recoverable: late shipment rates, order defect rates, and customer complaints about condition. The plan of action has to state a root cause, a correction, and a preventative measure, and it has to be specific. Generic appeals are rejected quickly.",
          "Intellectual property complaints are different. If a rights holder has filed, the platform is not the decision maker and an appeal to the platform will not move. That case is resolved between you and the complainant, and the store stays down while it is.",
          "Related-account suspensions are the hardest, because they are not about conduct on this store at all. They happen when the platform links your account to another one that has been actioned.",
        ],
      },
      {
        id: "three-habits",
        heading: "Three habits that prevent most of it",
        paragraphs: [
          "Watch seller performance daily rather than monthly. Almost every suspension we have seen began as a metric that had been drifting for three weeks.",
          "Never list against a brand you cannot document a supply chain for. The margin on a grey-market unit is never worth the account.",
          "Keep one product from becoming the whole store. A catalog where one ASIN carries seventy percent of revenue is a catalog where one complaint ends trading.",
        ],
        callout:
          "Account health sits with our team, not with the owner, and it is reviewed every working day. When a notification arrives it is answered that day.",
      },
      {
        id: "what-we-do",
        heading: "What we do about it",
        paragraphs: [
          "We cannot promise a store will never be suspended, and anyone who does is selling you something. We can tell you what we watch, how fast we respond, and what the plan is if it happens.",
        ],
      },
    ],
  },
  {
    slug: "how-we-choose-a-product-before-any-money-moves",
    category: "Sourcing",
    title: "How we choose a product before any money moves",
    excerpt:
      "Demand, margin, competition and supply risk, scored in that order. The screen that removes most candidates before a single sample is ordered.",
    publishedAt: "31 Aug 2026",
    sourceFile: "How we choose a product before any money moves – Pinnacle BD 2026-12-16 09-49-07.pdf",
    image: "/images/editorial/marketplaces/walmart-retail-catalogue.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric curated product catalogue shelves representing structured product screening",
    sections: [
      {
        id: "the-four-checks",
        heading: "Demand comes first, and it has to be boring",
        paragraphs: [
          "Product selection is where most stores are won or lost, and it happens before a single unit is bought. The four checks below are not clever — they are just applied consistently, which turns out to be the harder part.",
          "We look for categories with steady twelve-month demand rather than a spike. A product that sells four hundred units a month every month is worth more to a new store than one that sold six thousand units in November and nothing since. Seasonality is not disqualifying, but it changes how much inventory capital gets committed and when.",
        ],
      },
      {
        id: "margin-after-costs",
        heading: "Margin is calculated after every cost, not before",
        paragraphs: [
          "The number that matters is what remains after the referral fee, fulfilment, storage, inbound shipping, returns provision, and advertising. A product showing forty percent gross margin on a supplier quote routinely lands at eleven percent once those are applied. If it does not clear our floor at that stage, it is out, regardless of how good the top-line number looked.",
        ],
      },
      {
        id: "competition-structure",
        heading: "Competition is read as structure, not count",
        paragraphs: [
          "Twenty competing sellers is not worse than five. What matters is whether the category is controlled. If two sellers hold ninety percent of the reviews and both are the brand owner, the category is closed no matter how thin the listing count looks. If demand is spread across thirty mid-sized sellers, there is usually room.",
        ],
      },
      {
        id: "supply-risk",
        heading: "Supply risk is the one people skip",
        paragraphs: [
          "A single supplier with no second source is a store with an expiry date. We want a qualified alternate before launch, agreed lead times in writing, and a sample from each. This is the least interesting part of the process and the one that most often prevents a dead quarter.",
        ],
        callout:
          "Roughly one in forty candidates clears all four checks. The screen exists to say no cheaply, so capital is only committed to products that survive being looked at properly.",
      },
    ],
  },
  {
    slug: "four-questions-to-ask-any-store-automation-company",
    category: "Strategy",
    title: "Four questions to ask any store automation company",
    excerpt:
      "If a company cannot answer these plainly, that is your answer. We have published ours so you can hold us to the same standard.",
    publishedAt: "20 Aug 2026",
    sourceFile: "Four questions to ask any store automation company – Pinnacle BD 2026-12-16 09-49-26.pdf",
    image: "/images/editorial/closing/consultation-ecosystem.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric geometric bridge connecting client store blocks and Pinnacle BD operations",
    sections: [
      {
        id: "why-these-four",
        heading: "Separating operators from brochures",
        paragraphs: [
          "Most of the calls we take begin with someone who has already spoken to two or three other companies and cannot tell the difference between them. These four questions separate them faster than any brochure.",
        ],
      },
      {
        id: "ownership",
        heading: "1. Who owns the account and the inventory?",
        paragraphs: [
          "The correct answer is that you do, in writing, from day one. If the store is registered to the operator, or the inventory is held in the operator's name, you are a creditor rather than an owner, and you will discover that at the worst possible moment. Ask to see the clause.",
        ],
      },
      {
        id: "compensation",
        heading: "2. How and when are you paid?",
        paragraphs: [
          "A percentage of profit aligns the operator with you. A monthly retainer does not, and a large upfront build fee actively does not. Ask what happens in a month where the store loses money. If the operator still gets paid the same, you now know what the model optimizes for.",
        ],
      },
      {
        id: "reporting-contents",
        heading: "3. What does the reporting actually contain?",
        paragraphs: [
          "Ask for a sample monthly report before you sign anything. It should show gross sales, every deduction by name, net profit, and the split for the period. A dashboard screenshot showing revenue is not reporting. Revenue is the number that is easiest to make look good and tells you least.",
        ],
      },
      {
        id: "when-it-goes-wrong",
        heading: "4. What happens when it goes wrong?",
        paragraphs: [
          "Ask directly about suspensions, dead inventory, and a bad quarter. The answer you want is specific and slightly uncomfortable. A company that has operated real stores has watched all three happen and can describe them. A company that cannot is either new or not being straight with you.",
        ],
        callout:
          "You own the account and the inventory. We take an agreed share of profit, so a month with no profit is a month with no fee for us.",
      },
    ],
  },
  {
    slug: "amazon-walmart-ebay-or-tiktok-shop-how-the-choice-is-made",
    category: "Strategy",
    title: "Amazon, Walmart, eBay or TikTok Shop: how the choice is actually made",
    excerpt:
      "Capital, patience and tolerance for approval delays decide this, not which platform you like. A plain comparison of what each one demands.",
    publishedAt: "9 Aug 2026",
    sourceFile: "Amazon, Walmart, eBay or TikTok Shop_ how the choice is actually made – Pinnacle BD 2026-12-16 09-49-54.pdf",
    image: "/images/editorial/marketplaces/tiktok-creator-commerce.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric commerce studio and modular dispatch blocks representing marketplace channel selection",
    sections: [
      {
        id: "amazon",
        heading: "Amazon: the largest ceiling and the most competition",
        paragraphs: [
          "People arrive with a platform already in mind, usually Amazon, and usually because it is the one they buy from. That is not a reason.",
          "The buyer base is unmatched and so is the density of sellers. Amazon rewards scale and punishes account health mistakes harder than anywhere else. It suits capital of fifty thousand and up, because winning a buy box on thin inventory is not realistic. Approval is fast; everything after it is the hard part.",
        ],
      },
      {
        id: "walmart",
        heading: "Walmart: fewer sellers, a stricter door",
        paragraphs: [
          "Seller approval takes weeks rather than days and rejects a meaningful share of applicants. In exchange, the competitive set inside a category is a fraction of Amazon's, so price pressure is lower and margins hold more steadily. It suits an owner who can wait two months before trading begins.",
        ],
      },
      {
        id: "ebay",
        heading: "eBay: the lowest entry cost, and margin over volume",
        paragraphs: [
          "A store can open on twenty-five thousand and be viable, which is not true of the other three. eBay rewards listing quality and disciplined returns handling rather than advertising spend. Growth is slower and steadier. It suits a first store where the owner wants to watch the model work before committing more.",
        ],
      },
      {
        id: "tiktok-shop",
        heading: "TikTok Shop: the newest channel and the shortest cycles",
        paragraphs: [
          "Discovery driven rather than search driven, which means a product can carry a quarter and then stop working entirely. Inventory has to move fast or it becomes a liability. It suits a smaller, deliberately experimental allocation alongside a store on one of the other three, not as a first and only position.",
        ],
        callout:
          "We ask three questions: how much capital is genuinely set aside, how long you can go before trading begins, and how you would feel about a flat month.",
      },
    ],
  },
  {
    slug: "why-we-report-gross-net-and-your-share-separately",
    category: "Reporting",
    title: "Why we report gross, net and your share separately",
    excerpt:
      "One number hides more than it tells. Here is the shape of the monthly report you receive, and why every line on it exists.",
    publishedAt: "29 Jul 2026",
    sourceFile: "Why we report gross, net and your share separately – Pinnacle BD 2026-12-16 09-50-05.pdf",
    image: "/images/editorial/marketplaces/ebay-listing-margin.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric precision balance plinths representing transparent gross, deduction, and net profit reporting",
    sections: [
      {
        id: "why-revenue-hides",
        heading: "Gross sales",
        paragraphs: [
          "The most common thing an owner is shown in this industry is a revenue figure. It is the largest number available, which is exactly why it gets used. It is also the one that tells you least about whether your store is working.",
          "Gross sales is what the store took before anything is deducted. It is useful for one thing: seeing whether the store is growing. It says nothing about whether that growth is worth having, because a store can double revenue and lose money doing it.",
        ],
      },
      {
        id: "every-deduction-named",
        heading: "Every deduction, named",
        paragraphs: [
          "Referral fees, fulfilment, storage, inbound freight, returns and refunds, and advertising. Each one is listed on its own line rather than rolled into a single costs figure. This is the section that shows you where a bad month actually went, and it is the section most reports do not include.",
        ],
      },
      {
        id: "net-profit-and-split",
        heading: "Net profit, your share and ours",
        paragraphs: [
          "Net profit is what the store made. This is the number the split is calculated on, and it is the number we are measured by, because our share only exists if this line is positive.",
          "Your share and ours are stated as an amount and a percentage, so the arithmetic can be checked without a calculator.",
        ],
        callout:
          "A report is a control, not a marketing document. Seeing gross, costs, and net separately lets an owner distinguish a demand problem from a cost problem.",
      },
    ],
  },
] as const;

export const PENDING_ARTICLES: readonly PendingArticleRecord[] = [
  {
    title: "What the first ninety days really look like",
    category: "Operations",
    publishedAt: "18 Jul 2026",
    excerpt:
      "Registration, approval, sourcing and the first trading month, including the weeks where nothing appears to happen and the reasons why.",
    sourceNote:
      "Listed on the supplied Blog index capture; full article text was not included in the source PDF bundle and is awaiting complete source content.",
  },
] as const;

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function estimateReadTime(sections: readonly ArticleSection[]): string {
  const words = sections.reduce((total, section) => {
    const headingWords = section.heading.split(/\s+/).length;
    const bodyWords = section.paragraphs.join(" ").split(/\s+/).length;
    const calloutWords = section.callout ? section.callout.split(/\s+/).length : 0;
    return total + headingWords + bodyWords + calloutWords;
  }, 0);
  const minutes = Math.max(2, Math.ceil(words / 200));
  return `${minutes} min read`;
}
