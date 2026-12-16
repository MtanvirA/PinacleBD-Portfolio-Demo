import type { Metadata } from "next";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { CaseStudyPreview } from "@/components/home/CaseStudyPreview";
import { ConsultationCTA } from "@/components/home/ConsultationCTA";
import { EditorialMarquee } from "@/components/home/EditorialMarquee";
import { FaqSection } from "@/components/home/FaqSection";
import { HeroSection } from "@/components/home/HeroSection";
import { MarketplaceSection } from "@/components/home/MarketplaceSection";
import { PlansPreview } from "@/components/home/PlansPreview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TeamPreview } from "@/components/home/TeamPreview";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EditorialMarquee />
      <MarketplaceSection />
      <CapabilitiesSection />
      <ProcessSection />
      <CaseStudyPreview />
      <TeamPreview />
      <PlansPreview />
      <FaqSection />
      <ConsultationCTA />
    </>
  );
}
