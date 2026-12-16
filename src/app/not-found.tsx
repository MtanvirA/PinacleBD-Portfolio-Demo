import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <Section tone="cream">
      <Container>
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 sm:p-12">
          <SectionHeading
            as="h1"
            eyebrow="404 — Page Not Found"
            title="The page you requested could not be found."
            description="It may have moved or is not part of the current site structure."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/" variant="primary" withArrow>
              Return Home
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Pinnacle BD
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
