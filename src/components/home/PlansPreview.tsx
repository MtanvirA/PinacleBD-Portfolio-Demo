import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PLANS_PREVIEW } from "@/content/home";
import { PlansInteractive } from "./PlansInteractive";

export function PlansPreview() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <MotionReveal direction="down">
              <Eyebrow index="07" label="Plans" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Pick the capital.", "We run the store."]}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.1}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                Choose the product investment level that fits your plan. Product
                investment is capital you own and spend on your inventory —
                separate from service fees.
              </p>
            </MotionReveal>
          </div>

          <MotionReveal direction="right" delay={0.14} className="lg:col-span-4">
            <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5">
              <p className="type-label text-[var(--color-orange)]">
                Fee Transparency
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                No monthly retainer. One-time setup fee is quoted on your call
                and profit split is agreed before anything is signed.
              </p>
            </div>
          </MotionReveal>
        </div>

        <div className="mt-10">
          <PlansInteractive plans={PLANS_PREVIEW} />
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
          Product investment is capital you own, spent on inventory rather than
          fees paid to Pinnacle BD. Setup fees and profit-split terms are
          confirmed in writing before anything is signed.
        </p>
      </Container>
    </Section>
  );
}
