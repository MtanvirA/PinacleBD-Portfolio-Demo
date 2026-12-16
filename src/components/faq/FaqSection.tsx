import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { FaqCompanionVisual } from "@/components/illustrations/FaqCompanionVisual";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FAQ_ITEMS, type FaqItem } from "@/content/faq";

interface FaqSectionProps {
  items?: readonly FaqItem[];
  eyebrowIndex?: string;
  eyebrowLabel?: string;
  headlineLines?: readonly string[];
  description?: string;
  tone?: "paper" | "cream";
  showCompanionVisual?: boolean;
  idPrefix?: string;
}

export function FaqSection({
  items = FAQ_ITEMS,
  eyebrowIndex = "08",
  eyebrowLabel = "Questions",
  headlineLines = ["Questions worth", "asking."],
  description = "The six questions we are asked most often. If yours is not here, ask it directly on your consultation call before you commit to anything.",
  tone = "paper",
  showCompanionVisual = true,
  idPrefix = "faq",
}: FaqSectionProps) {
  return (
    <Section tone={tone} bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <MotionReveal direction="down">
              <Eyebrow index={eyebrowIndex} label={eyebrowLabel} />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={headlineLines}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.1}>
              <p className="type-body text-[var(--text-muted)]">{description}</p>
            </MotionReveal>
            {showCompanionVisual ? (
              <MotionReveal direction="left" delay={0.16} className="pt-2">
                <FaqCompanionVisual />
              </MotionReveal>
            ) : null}
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={items} idPrefix={idPrefix} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
