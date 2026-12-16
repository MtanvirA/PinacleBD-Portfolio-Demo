import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CONTACT_HERO_CONTENT } from "@/content/contact";
import { siteConfig } from "@/lib/site-config";

export function ContactHero() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-[var(--color-forest)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[var(--color-forest)]">
              Contact
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <MotionReveal direction="down">
              <Eyebrow index="01" label={CONTACT_HERO_CONTENT.eyebrow} />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={CONTACT_HERO_CONTENT.headlineLines}
              className="type-display text-[var(--text-primary)]"
            />

            <MotionReveal direction="up" delay={0.12}>
              <p className="type-body max-w-xl text-[var(--text-muted)]">
                {CONTACT_HERO_CONTENT.summary}
              </p>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.18}>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button href="#consultation-form" size="lg" withArrow>
                  Prepare an Inquiry
                </Button>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-12 items-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-main)] px-5 py-3 text-sm font-semibold text-[var(--color-forest)] transition-colors hover:border-[var(--color-forest)] hover:text-[var(--text-accent)]"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.22}>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {CONTACT_HERO_CONTENT.responseNote}
              </p>
            </MotionReveal>
          </div>

          <MotionReveal direction="right" delay={0.14} clip className="lg:col-span-6">
            <div
              data-cursor-effect="off"
              className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-dark)] p-6 text-[var(--text-on-dark)] sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-on-dark-accent)]">
                  Consultation Bridge
                </span>
                <span className="font-mono text-xs text-[var(--text-on-dark-muted)]">
                  30-Min Fit Review
                </span>
              </div>

              <svg
                viewBox="0 0 560 320"
                role="img"
                aria-label="Geometric diagram connecting a marketplace store owner to Pinnacle BD operating hubs in New York and Rajshahi"
                className="mt-5 h-auto w-full"
              >
                <rect
                  x="12"
                  y="12"
                  width="536"
                  height="296"
                  rx="20"
                  fill="#17352E"
                  stroke="#3E6B57"
                  strokeWidth="1.5"
                />

                {/* Subtle architectural grid */}
                <path
                  d="M12 108 H548 M12 212 H548 M192 12 V308 M368 12 V308"
                  stroke="#285443"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Connector lines */}
                <path
                  d="M150 160 H266 L334 94 H396"
                  fill="none"
                  stroke="#E98238"
                  strokeWidth="2.5"
                />
                <path
                  d="M150 160 H266 L334 226 H396"
                  fill="none"
                  stroke="#74B5C8"
                  strokeWidth="2.5"
                />
                <circle cx="266" cy="160" r="6" fill="#E98238" />
                <circle cx="266" cy="160" r="14" fill="none" stroke="#E98238" strokeWidth="1.5" />

                {/* Left node: Store Owner */}
                <rect
                  x="38"
                  y="112"
                  width="112"
                  height="96"
                  rx="14"
                  fill="#1C4834"
                  stroke="#B7D9CB"
                  strokeWidth="1.5"
                />
                <rect x="54" y="130" width="32" height="6" rx="3" fill="#E98238" />
                <text
                  x="54"
                  y="156"
                  fill="#F1E4CA"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-display), sans-serif"
                >
                  Store Owner
                </text>
                <text
                  x="54"
                  y="176"
                  fill="#B7D9CB"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                >
                  Capital &amp; Goals
                </text>

                {/* Top right node: US Office */}
                <rect
                  x="396"
                  y="46"
                  width="132"
                  height="96"
                  rx="14"
                  fill="#1C4834"
                  stroke="#E98238"
                  strokeWidth="1.5"
                />
                <rect x="412" y="64" width="28" height="6" rx="3" fill="#E98238" />
                <text
                  x="412"
                  y="90"
                  fill="#F1E4CA"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-display), sans-serif"
                >
                  Cheektowaga
                </text>
                <text
                  x="412"
                  y="110"
                  fill="#B7D9CB"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                >
                  New York, USA
                </text>

                {/* Bottom right node: BD Hub */}
                <rect
                  x="396"
                  y="178"
                  width="132"
                  height="96"
                  rx="14"
                  fill="#1C4834"
                  stroke="#74B5C8"
                  strokeWidth="1.5"
                />
                <rect x="412" y="196" width="28" height="6" rx="3" fill="#74B5C8" />
                <text
                  x="412"
                  y="222"
                  fill="#F1E4CA"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-display), sans-serif"
                >
                  Rajshahi Hub
                </text>
                <text
                  x="412"
                  y="242"
                  fill="#B7D9CB"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                >
                  Daily Operations
                </text>

                {/* Marketplace indicator pills */}
                <rect x="190" y="42" width="124" height="28" rx="14" fill="#1C4834" stroke="#3E6B57" />
                <text
                  x="252"
                  y="60"
                  textAnchor="middle"
                  fill="#F1E4CA"
                  fontSize="10"
                  fontFamily="var(--font-mono), monospace"
                >
                  4 MARKETPLACES
                </text>
              </svg>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}
