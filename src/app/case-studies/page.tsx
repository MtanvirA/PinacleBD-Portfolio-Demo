import type { Metadata } from "next";
import {
  CaseStudyComparison,
  CaseStudiesHero,
  FeaturedCaseStudy,
  SecondaryCaseStudy,
} from "@/components/case-studies/CaseStudiesSections";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { CASE_STUDIES } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Documented Amazon FBA partner operating records from Pinnacle BD, including initial capital, progressive deployment, timeframes, and reported sales.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Case Studies | Pinnacle BD",
    description:
      "Documented Amazon FBA partner operating records from Pinnacle BD.",
    url: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <FeaturedCaseStudy study={CASE_STUDIES[0]} />
      <SecondaryCaseStudy study={CASE_STUDIES[1]} />
      <CaseStudyComparison />
      <PageClosingCTA
        eyebrow="Review Your Fit"
        headlineLines={[
          "Bring your capital and timeline",
          "to a thirty-minute call.",
        ]}
        description="We walk through real store reporting structure, capital requirements, and realistic trading timelines before you commit."
        secondaryCta={{ label: "Explore Services", href: "/services" }}
      />
    </>
  );
}
