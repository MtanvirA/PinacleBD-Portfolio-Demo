import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { POST_LAUNCH_PILLARS } from "@/content/process";

export function PostLaunchSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <SectionHeading
          index="03"
          eyebrow="After Launch"
          title="Ongoing management, reporting, and growth."
          description="Launch is the start of daily operations, not a handover. Three documented disciplines govern every active store."
        />

        <div
          data-cursor-effect="off"
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {POST_LAUNCH_PILLARS.map((pillar, idx) => (
            <MotionReveal key={pillar.index} direction="up" delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-7">
                <div>
                  <span className="font-mono text-xs font-semibold text-[var(--color-orange)]">
                    {pillar.index}
                  </span>
                  <h3 className="type-subhead mt-3 text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
