import { Container } from "./Container";
import { Section } from "./Section";
import { Button } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";

interface PageShellPlaceholderProps {
  eyebrow: string;
  title: string;
  summary: string;
  phaseNote?: string;
}

export function PageShellPlaceholder({
  eyebrow,
  title,
  summary,
  phaseNote = "This route is scaffolded as part of Phase 1. Verified content and interactive sections will be implemented in upcoming phases.",
}: PageShellPlaceholderProps) {
  return (
    <Section tone="cream">
      <Container>
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 sm:p-12">
          <SectionHeading
            as="h1"
            eyebrow={eyebrow}
            title={title}
            description={summary}
          />

          <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
            <p className="type-label text-[var(--color-steel)]">
              Status: Under Development
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              {phaseNote}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/" variant="secondary">
              Back to Home
            </Button>
            <Button href="/contact" variant="primary" withArrow>
              Book a Consultation
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
