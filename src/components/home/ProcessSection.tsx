import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STAGES } from "@/content/home";
import { ProcessTimeline } from "./ProcessTimeline";

export function ProcessSection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="04"
              eyebrow="Our Process"
              title="Four stages, and you are genuinely needed in only the first one."
              description="You set your capital, timeline, and marketplace fit with us in stage one. From store setup onward, our team executes the build and daily operation."
            />
            <IconLink href="/process" label="Read full process" />
          </div>
        </Reveal>

        <div className="mt-12">
          <ProcessTimeline stages={PROCESS_STAGES} />
        </div>
      </Container>
    </Section>
  );
}
