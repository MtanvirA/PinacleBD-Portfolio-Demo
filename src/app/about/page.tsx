import type { Metadata } from "next";
import {
  AboutHero,
  CompanyStorySection,
  CoreCommitmentsSection,
  MissionVisionSection,
  OfficeShowcaseSection,
  TeamDirectorySection,
} from "@/components/about/AboutSections";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Pinnacle BD's leadership and operations specialists managing Amazon, Walmart, eBay, and TikTok Shop stores in-house.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Pinnacle BD",
    description:
      "Meet Pinnacle BD's leadership and operations specialists managing Amazon, Walmart, eBay, and TikTok Shop stores in-house.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <CompanyStorySection />
      <MissionVisionSection />
      <CoreCommitmentsSection />
      <TeamDirectorySection />
      <OfficeShowcaseSection />
      <PageClosingCTA
        eyebrow="Work With Pinnacle BD"
        headlineLines={[
          "Ready to see how the",
          "operation runs day to day?",
        ]}
        description="Review our eight marketplace capabilities or schedule a thirty-minute call to discuss your capital and timeline."
        secondaryCta={{ label: "Explore Services", href: "/services" }}
      />
    </>
  );
}
