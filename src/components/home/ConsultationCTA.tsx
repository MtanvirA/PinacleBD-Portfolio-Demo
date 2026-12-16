import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/lib/site-config";

export function ConsultationCTA() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <MotionReveal direction="up" clip>
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--bg-dark)] p-8 text-[var(--text-on-dark)] sm:p-12 lg:p-14">
            {/* Restrained geometric network echo */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 320"
              fill="none"
              className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-25"
            >
              <line x1="120" y1="60" x2="360" y2="140" stroke="#74B5C8" strokeWidth="1" />
              <line x1="360" y1="140" x2="520" y2="80" stroke="#E98238" strokeWidth="1.2" />
              <line x1="360" y1="140" x2="480" y2="250" stroke="#74B5C8" strokeWidth="1" />
              <line x1="180" y1="240" x2="360" y2="140" stroke="#7A8768" strokeWidth="1" />
              <circle cx="360" cy="140" r="24" stroke="#E98238" strokeDasharray="3 4" />
              <circle cx="360" cy="140" r="6" fill="#E98238" />
              <circle cx="120" cy="60" r="4" fill="#F1E4CA" />
              <circle cx="520" cy="80" r="4" fill="#74B5C8" />
              <circle cx="480" cy="250" r="4" fill="#F1E4CA" />
              <circle cx="180" cy="240" r="4" fill="#74B5C8" />
            </svg>

            <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="space-y-5 lg:col-span-7">
                <Eyebrow index="09" label="Start a Conversation" tone="dark" />
                <TextReveal
                  as="h2"
                  lines={[
                    "Bring your capital and timeline",
                    "to a thirty-minute call.",
                  ]}
                  className="type-section text-[var(--text-on-dark)]"
                />
                <p className="type-body max-w-xl text-[var(--text-on-dark-muted)]">
                  We will tell you which marketplace fits your capital and
                  timeline — and we will say so plainly if none of the four is
                  the right fit right now.
                </p>
                <div className="pt-2">
                  <Button href="/contact" variant="on-dark" size="lg" withArrow>
                    Book a Consultation
                  </Button>
                </div>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[var(--surface-dark-card)] p-6 sm:p-7 lg:col-span-5">
                <p className="type-label text-[var(--color-orange)]">
                  Direct Channels
                </p>
                <dl className="mt-4 space-y-3 text-sm text-[var(--text-on-dark-muted)]">
                  <div>
                    <dt className="type-label text-[var(--text-on-dark-muted)]">
                      Email
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-on-dark)]">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="hover:text-[var(--color-orange)]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div>
                      <dt className="type-label text-[var(--text-on-dark-muted)]">
                        United States
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs text-[var(--text-on-dark)]">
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
                      <dd className="mt-0.5 font-mono text-xs text-[var(--text-on-dark)]">
                        <a
                          href={siteConfig.contact.bdPhoneHref}
                          className="hover:text-[var(--color-orange)]"
                        >
                          {siteConfig.contact.bdPhone}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
