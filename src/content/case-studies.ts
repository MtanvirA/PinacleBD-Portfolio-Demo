export interface CaseStudySection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}

export interface CaseStudyRecord {
  slug: string;
  marketplace: string;
  title: string;
  summary: string;
  reportedSalesDisplay: string;
  reportedSalesValue: number;
  initialCapitalDisplay: string;
  initialCapitalValue: number;
  cumulativeDeployedDisplay: string;
  cumulativeDeployedValue: number;
  timeframe: string;
  statedNetMargin: string;
  estimatedNetProfit: string;
  cumulativeRoi: string;
  sourceFile: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  sections: readonly CaseStudySection[];
  qualification: string;
}

export const CASE_STUDIES: readonly CaseStudyRecord[] = [
  {
    slug: "from-30k-start-to-1-2m-amazon-sales",
    marketplace: "Amazon FBA",
    title: "From a $30K Start to $1.2M in Amazon Sales",
    summary:
      "The client started the business with $30,000 in initial capital. As the store developed and the business continued to perform, capital was progressively reinvested and redeployed into the operation.",
    reportedSalesDisplay: "$1.2M",
    reportedSalesValue: 1200000,
    initialCapitalDisplay: "$30,000",
    initialCapitalValue: 30000,
    cumulativeDeployedDisplay: "Approximately $150,000",
    cumulativeDeployedValue: 150000,
    timeframe: "Approximately 4 years",
    statedNetMargin: "28% (stated)",
    estimatedNetProfit: "$336,000 (estimated)",
    cumulativeRoi: "224% (cumulative)",
    sourceFile: "From a $30K Start to $1.2M in Amazon Sales – Pinnacle BD 2026-12-16 09-47-52.pdf",
    image: "/images/editorial/case-studies/amazon-scale-operations.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric multi-tier warehouse pallets and logistics lanes symbolizing progressive operational scale",
    sections: [
      {
        id: "the-journey",
        heading: "The Journey",
        paragraphs: [
          "The business began with $30,000. As the store gained traction, the client continued rolling additional capital into the business, bringing the cumulative capital deployed to approximately $150,000 over time.",
          "The store was managed with direct Amazon expertise from Jony, CEO of Pinnacle BD, with approximately eight years of experience working with Amazon.",
          "Over an approximately four-year operating period, the store generated $1.2 million in reported sales.",
        ],
      },
      {
        id: "reinvestment",
        heading: "A Client Who Chose to Reinvest",
        paragraphs: [
          "As the business developed, the client continued to reinvest into the operation rather than treating the initial $30,000 as a fixed, one-time investment. The total capital deployed therefore grew progressively to approximately $150,000.",
          "The client was also sufficiently satisfied with the progress and support to voluntarily provide an additional $5,000 business setup fee.",
        ],
      },
      {
        id: "the-outcome",
        heading: "The Outcome",
        paragraphs: [
          "The key story is not that $30,000 simply turned into $1.2 million. The business started at $30,000, then grew through continued capital reinvestment, ongoing Amazon management, and long-term operation — with approximately $150,000 deployed cumulatively over time.",
          "The result was approximately $1.2 million in reported Amazon sales over the operating period.",
        ],
      },
    ],
    qualification:
      "Individual results vary. The $1.2 million figure represents reported sales/revenue, not net profit. The 28% margin and $336,000 estimated net profit are based on the figures supplied for this case study. The 224% figure represents cumulative ROI based on $336,000 estimated net profit divided by approximately $150,000 total capital deployed. It is not an annual return or a guarantee of future performance.",
  },
  {
    slug: "from-20k-start-to-717k-amazon-sales",
    marketplace: "Amazon FBA",
    title: "From a $20K Start to $717K in Amazon Sales",
    summary:
      "After nearly two years of trying to build an online business, this client had already worked with several teams, experienced disappointing results, and seen multiple stores damaged or shut down. The experience made trust the biggest challenge.",
    reportedSalesDisplay: "$717K",
    reportedSalesValue: 717000,
    initialCapitalDisplay: "$20,000",
    initialCapitalValue: 20000,
    cumulativeDeployedDisplay: "$110,000",
    cumulativeDeployedValue: 110000,
    timeframe: "Approximately 3 years",
    statedNetMargin: "25% (stated)",
    estimatedNetProfit: "$179,250 (estimated)",
    cumulativeRoi: "~163% (cumulative)",
    sourceFile: "From a $20K Start to $717K in Amazon Sales – Pinnacle BD 2026-12-16 09-50-32.pdf",
    image: "/images/editorial/marketplaces/amazon-fba-fulfilment.webp",
    imageWidth: 960,
    imageHeight: 640,
    imageAlt:
      "Illustrative isometric warehouse shelving racks, stacked cartons, and dispatch lanes representing Amazon FBA operations",
    sections: [
      {
        id: "fresh-start",
        heading: "A Fresh Start With Pinnacle BD",
        paragraphs: [
          "After finding Pinnacle BD and seeing the work and results first-hand, the client decided to give the partnership a chance. The business started with an initial $20,000 investment.",
          "As the client became more confident in the operation, additional capital was gradually put back into the business. Over approximately three years, total capital deployed reached $110,000.",
        ],
      },
      {
        id: "the-journey",
        heading: "The Journey",
        paragraphs: [
          "The turning point was not simply the amount invested. It was the change from repeated short-term attempts to a longer-term, professionally managed approach.",
          "After starting with $20,000, the client continued rolling additional capital into the business as it developed, bringing cumulative capital deployed to $110,000 over three years. Over the three-year operating period, the store generated approximately $717,000 in reported sales.",
        ],
      },
      {
        id: "the-numbers",
        heading: "The Numbers Behind the Case",
        paragraphs: [
          "Based on the figures supplied for this case study, the store generated approximately $717,000 in reported sales. After all stated costs, the business retained a 25% net margin ($717,000 × 25% = $179,250 estimated net profit).",
          "Using the approximately $110,000 total capital deployed over the three-year period: $179,250 ÷ $110,000 × 100 = approximately 163% cumulative ROI. This is a cumulative ROI calculation based on the total capital deployed and the stated net margin; it should not be interpreted as a 25% annual ROI or a guaranteed future return.",
        ],
      },
      {
        id: "the-outcome",
        heading: "What Made This Case Different & The Outcome",
        paragraphs: [
          "For this client, the biggest change was confidence in the operating process. After earlier experiences with multiple teams and unsuccessful stores, the client was able to see the work being done, evaluate the results, and gradually increase the capital committed to the business.",
          "The client did not begin with $110,000. The journey started with $20,000 and grew through progressive capital deployment as trust, experience, and business performance developed — reaching approximately $717,000 in reported sales over three years.",
        ],
      },
    ],
    qualification:
      "Individual results vary. The $717,000 figure represents reported sales/revenue, not net profit. The $179,250 estimated net profit is calculated from the stated 25% net margin. The approximately 163% figure is cumulative ROI based on estimated net profit divided by total capital deployed. These figures do not represent a guarantee of future performance.",
  },
] as const;

export function getCaseStudyBySlug(slug: string): CaseStudyRecord | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
