import type { Metadata } from "next";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { PostLaunchSection } from "@/components/process/PostLaunchSection";
import { ProcessHero } from "@/components/process/ProcessHero";
import { ProcessJourney } from "@/components/process/ProcessJourney";
import { PROCESS_STAGES_DETAIL } from "@/content/process";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Pinnacle BD builds, launches, and operates marketplace stores across four stages: Discovery, Store Setup, Research & Operations, and Optimisation & Growth.",
  alternates: {
    canonical: "/process",
  },
  openGraph: {
    title: "Process | Pinnacle BD",
    description:
      "How Pinnacle BD builds, launches, and operates marketplace stores across four stages.",
    url: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <ProcessHero />
      <ProcessJourney stages={PROCESS_STAGES_DETAIL} />
      <PostLaunchSection />
      <PageClosingCTA
        eyebrow="Start With Stage 1"
        headlineLines={[
          "Bring your capital and timeline",
          "to a thirty-minute call.",
        ]}
        description="We will recommend the marketplace and operating structure that fits your situation, or tell you plainly if none of the four is a fit."
        secondaryCta={{ label: "View Case Studies", href: "/case-studies" }}
      />
    </>
  );
}
