import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { CaseStudyPreview } from "@/components/home/CaseStudyPreview";
import { ConsultationCTA } from "@/components/home/ConsultationCTA";
import { HeroSection } from "@/components/home/HeroSection";
import { MarketplaceSection } from "@/components/home/MarketplaceSection";
import { PlansPreview } from "@/components/home/PlansPreview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TeamPreview } from "@/components/home/TeamPreview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarketplaceSection />
      <CapabilitiesSection />
      <ProcessSection />
      <CaseStudyPreview />
      <TeamPreview />
      <PlansPreview />
      <ConsultationCTA />
    </>
  );
}
