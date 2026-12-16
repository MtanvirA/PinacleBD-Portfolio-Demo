import type { Metadata } from "next";
import Link from "next/link";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactOfficesSection } from "@/components/contact/ContactOfficesSection";
import { FaqSection } from "@/components/faq/FaqSection";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import {
  CONSULTATION_EXPECTATIONS,
  CONTACT_HERO_CONTENT,
} from "@/content/contact";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute consultation with Pinnacle BD or reach our verified Cheektowaga, NY and Rajshahi, Bangladesh contact channels.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Pinnacle BD",
    description:
      "Start with a free thirty-minute consultation. Verified email, phone, WhatsApp, and office channels for Pinnacle BD.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <Section tone="paper" bordered>
        <Container>
          <div className="mb-10 max-w-2xl space-y-3">
            <MotionReveal direction="down">
              <Eyebrow index="02" label="Direct Intake" />
            </MotionReveal>
            <h2
              className="type-section text-[var(--text-primary)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Send an inquiry or reach the team directly.
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div
                data-cursor-effect="off"
                className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6 sm:p-8"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-orange)]">
                  Verified Contact Channels
                </p>
                <h3
                  className="mt-2 type-card text-[var(--text-primary)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Speak directly with Pinnacle BD
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {CONTACT_HERO_CONTENT.responseNote}
                </p>

                <dl className="mt-6 space-y-5 border-t border-[var(--border-subtle)] pt-5">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Official Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-base font-semibold text-[var(--color-forest)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      United States Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={siteConfig.contact.usPhoneHref}
                        className="font-mono text-sm font-medium text-[var(--color-forest)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
                      >
                        {siteConfig.contact.usPhone}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      Bangladesh Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={siteConfig.contact.bdPhoneHref}
                        className="font-mono text-sm font-medium text-[var(--color-forest)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
                      >
                        {siteConfig.contact.bdPhone}
                      </a>
                      <a
                        href={siteConfig.contact.bdWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-[var(--radius-pill)] border border-[var(--color-forest)] bg-[var(--bg-secondary)] px-3 py-1 font-mono text-xs font-medium text-[var(--color-forest)] transition-colors hover:bg-[var(--color-forest)] hover:text-[var(--color-cream)]"
                      >
                        WhatsApp -&gt;
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div
                data-cursor-effect="off"
                className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-forest)]">
                  What Happens on the Call
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {CONSULTATION_EXPECTATIONS.map((item, idx) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs text-[var(--color-orange)]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--border-subtle)] pt-4 text-sm font-medium">
                  <Link
                    href="/services"
                    className="text-[var(--color-forest)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--color-orange)]"
                  >
                    Review Services -&gt;
                  </Link>
                  <Link
                    href="/case-studies"
                    className="text-[var(--color-forest)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--color-orange)]"
                  >
                    View Case Studies -&gt;
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <ContactOfficesSection />

      <FaqSection
        eyebrowIndex="04"
        eyebrowLabel="Questions"
        headlineLines={["Common questions", "before we talk."]}
        description="Answers to the six questions prospective store owners ask most often before booking a consultation."
        tone="paper"
        showCompanionVisual={false}
        idPrefix="contact-faq"
      />

      <PageClosingCTA
        eyebrow="Ready When You Are"
        headlineLines={["Thirty minutes to", "assess the right", "marketplace fit."]}
        description="Prepare your inquiry above or email ceo@pinnaclebd.ltd directly to schedule your consultation with Pinnacle BD."
        primaryCta={{ label: "Prepare an Inquiry", href: "#consultation-form" }}
        secondaryCta={{ label: "Explore Services", href: "/services" }}
        showContactStrip={false}
      />
    </>
  );
}
