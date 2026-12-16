import type { Metadata } from "next";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { CapabilityExplorer } from "@/components/services/CapabilityExplorer";
import { MarketplaceOverview } from "@/components/services/MarketplaceOverview";
import { OperationsFlowSection } from "@/components/services/OperationsFlow";
import { ServicesHero } from "@/components/services/ServicesHero";
import { SERVICES_CAPABILITIES } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-service store management across Amazon FBA, Walmart, eBay, and TikTok Shop covering setup, research, pricing, fulfilment, support, marketing, reporting, and growth.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services | Pinnacle BD",
    description:
      "Full-service store management across Amazon FBA, Walmart, eBay, and TikTok Shop.",
    url: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <MarketplaceOverview />
      <CapabilityExplorer capabilities={SERVICES_CAPABILITIES} />
      <OperationsFlowSection />
      <PageClosingCTA
        eyebrow="Next Step"
        headlineLines={[
          "See the four-stage process",
          "behind every launch.",
        ]}
        description="Explore our step-by-step operating workflow or book a thirty-minute call to review marketplace fit for your capital."
        secondaryCta={{ label: "Explore Our Process", href: "/process" }}
      />
    </>
  );
}
