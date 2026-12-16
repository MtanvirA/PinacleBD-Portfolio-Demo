import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CAPABILITIES } from "@/content/home";
import { OperationsVisualization } from "./OperationsVisualization";

export function CapabilitiesSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                index="03"
                eyebrow="What We Handle"
                title="Eight jobs, not one."
                description="Running a marketplace store is not one task. It is eight, running at once, every day. You approve the strategy; our team carries all eight under your store name."
              />
            </div>
            <div className="border-l-2 border-[var(--color-forest)] pl-4 lg:col-span-4">
              <p className="type-label text-[var(--color-steel)]">
                Division of Responsibility
              </p>
              <p className="mt-1 text-sm text-[var(--text-primary)]">
                <strong>Yours:</strong> Account, inventory, profit.{" "}
                <strong>Ours:</strong> All eight jobs, every day.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12">
          <OperationsVisualization capabilities={CAPABILITIES} />
        </div>
      </Container>
    </Section>
  );
}
