import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CAPABILITIES } from "@/content/home";
import { OperationsTree } from "./OperationsTree";

export function CapabilitiesSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <MotionReveal direction="down">
              <Eyebrow index="03" label="What We Handle" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Eight jobs, not one."]}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.1}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                Running a marketplace store is not one task. It is eight,
                running at once, every day — all growing from one central
                operating system under your store name.
              </p>
            </MotionReveal>
          </div>

          <MotionReveal direction="right" delay={0.14} className="lg:col-span-4">
            <div
              data-cursor-effect="off"
              className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5"
            >
              <p className="type-label text-[var(--color-steel)]">
                Division of Responsibility
              </p>
              <p className="mt-2 text-sm text-[var(--text-primary)]">
                <strong>Yours:</strong> Account, inventory, profit.{" "}
                <strong>Ours:</strong> All eight jobs, every day.
              </p>
            </div>
          </MotionReveal>
        </div>

        <div className="mt-12">
          <OperationsTree capabilities={CAPABILITIES} />
        </div>
      </Container>
    </Section>
  );
}
