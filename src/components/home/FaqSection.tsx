import { FaqSection as SharedFaqSection } from "@/components/faq/FaqSection";

export function FaqSection() {
  return (
    <SharedFaqSection
      eyebrowIndex="08"
      eyebrowLabel="Questions"
      headlineLines={["Questions worth", "asking."]}
      tone="paper"
      showCompanionVisual
      idPrefix="home-faq"
    />
  );
}
