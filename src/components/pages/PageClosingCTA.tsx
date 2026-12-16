import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/lib/site-config";

interface PageClosingCTAProps {
  eyebrow?: string;
  headlineLines: readonly string[];
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  showContactStrip?: boolean;
}

export function PageClosingCTA({
  eyebrow = "Next Step",
  headlineLines,
  description,
  primaryCta = { label: "Book a Consultation", href: "/contact" },
  secondaryCta,
  showContactStrip = true,
}: PageClosingCTAProps) {
  return (
    <Section tone="cream" bordered>
      <Container>
        <MotionReveal direction="up" clip>
          <div
            data-cursor-effect="off"
            className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--bg-dark)] p-8 text-[var(--text-on-dark)] sm:p-12 lg:p-14"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-6">
                <Eyebrow label={eyebrow} tone="dark" />
                <TextReveal
                  as="h2"
                  lines={headlineLines}
                  className="type-section text-[var(--text-on-dark)]"
                />
                <p className="type-body max-w-xl text-[var(--text-on-dark-muted)]">
                  {description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button href={primaryCta.href} variant="on-dark" size="lg" withArrow>
                    {primaryCta.label}
                  </Button>
                  {secondaryCta ? (
                    <Button
                      href={secondaryCta.href}
                      variant="secondary-on-dark"
                      size="lg"
                    >
                      {secondaryCta.label}
                    </Button>
                  ) : null}
                </div>

                {showContactStrip ? (
                  <dl className="grid gap-4 border-t border-[var(--border-on-dark)] pt-5 text-sm text-[var(--text-on-dark-muted)] sm:grid-cols-3">
                    <div>
                      <dt className="type-label text-[var(--text-on-dark-muted)]">
                        Email
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--text-on-dark)]">
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="hover:text-[var(--color-orange)]"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="type-label text-[var(--text-on-dark-muted)]">
                        United States
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-[var(--text-on-dark)]">
                        <a
                          href={siteConfig.contact.usPhoneHref}
                          className="hover:text-[var(--color-orange)]"
                        >
                          {siteConfig.contact.usPhone}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="type-label text-[var(--text-on-dark-muted)]">
                        Bangladesh / WhatsApp
                      </dt>
                      <dd className="mt-1 font-mono text-xs text-[var(--text-on-dark)]">
                        <a
                          href={siteConfig.contact.bdPhoneHref}
                          className="hover:text-[var(--color-orange)]"
                        >
                          {siteConfig.contact.bdPhone}
                        </a>
                      </dd>
                    </div>
                  </dl>
                ) : null}
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[var(--bg-dark)]">
                  <Image
                    src="/images/editorial/closing/consultation-ecosystem.webp"
                    alt="Illustrative isometric geometric bridge connecting client store blocks and Pinnacle BD operations via orange pathways"
                    width={960}
                    height={640}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
