import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import { PROCESS_STAGES } from "@/content/home";
import { ProcessTimeline } from "./ProcessTimeline";

export function ProcessSection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <MotionReveal direction="down">
              <Eyebrow index="04" label="Our Process" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={[
                "Four stages, and you are",
                "genuinely needed in only the first.",
              ]}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.12}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                You set your capital, timeline, and marketplace fit with us in
                stage one. From store setup onward, our team executes the build
                and daily operation.
              </p>
            </MotionReveal>
          </div>
          <IconLink href="/process" label="Read full process" />
        </div>

        <div className="mt-12">
          <ProcessTimeline stages={PROCESS_STAGES} />
        </div>
      </Container>
    </Section>
  );
}
