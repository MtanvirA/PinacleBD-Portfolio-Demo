import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRIMARY_NAV } from "@/content/navigation";
import { siteConfig } from "@/lib/site-config";

const PALETTE_SWATCHES = [
  { name: "Forest Green", token: "--color-forest", hex: "#1C4834", onDark: true },
  { name: "Cream", token: "--color-cream", hex: "#F1E4CA", onDark: false },
  { name: "Sage", token: "--color-sage", hex: "#7A8768", onDark: true },
  { name: "Light Blue", token: "--color-sky", hex: "#74B5C8", onDark: false },
  { name: "Steel Blue", token: "--color-steel", hex: "#6496AA", onDark: true },
  { name: "Slate", token: "--color-slate", hex: "#5D6C75", onDark: true },
  { name: "Orange Accent", token: "--color-orange", hex: "#E98238", onDark: false },
] as const;

export default function HomePage() {
  const internalRoutes = PRIMARY_NAV.filter((item) => item.href !== "/");

  return (
    <>
      <Section tone="cream">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-6 lg:col-span-8">
              <Eyebrow index="01" label="Phase 1 — Foundation Preview" />
              <h1 className="type-display text-[var(--text-primary)]">
                {siteConfig.name} design system &amp; global shell.
              </h1>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                {siteConfig.description} This temporary foundation preview
                verifies typography, color tokens, spacing primitives, and
                global navigation ahead of Phase 2 homepage implementation.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href="/contact" variant="primary" size="lg" withArrow>
                  Book a Consultation
                </Button>
                <Button href="/about" variant="secondary" size="lg">
                  Explore Routes
                </Button>
                <IconLink href="/services" label="View Services Shell" />
              </div>
            </div>

            <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 lg:col-span-4">
              <p className="type-label text-[var(--color-steel)]">
                Supported Marketplaces
              </p>
              <ul className="mt-4 divide-y divide-[var(--border-subtle)]">
                {siteConfig.marketplaces.map((marketplace, idx) => (
                  <li
                    key={marketplace}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-[var(--text-primary)]"
                  >
                    <span>{marketplace}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" bordered>
        <Container>
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Brand Palette"
              title="Flat editorial color tokens"
              description="Seven locked brand colors encoded as CSS custom properties. Zero gradients, zero decorative blobs, and restrained orange signal usage."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {PALETTE_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="border border-[var(--border-subtle)] bg-[var(--bg-main)]"
              >
                <div
                  className="flex h-24 items-end p-3"
                  style={{ backgroundColor: swatch.hex }}
                >
                  <span
                    className="font-mono text-xs font-medium"
                    style={{
                      color: swatch.onDark ? "#F1E4CA" : "#14221B",
                    }}
                  >
                    {swatch.hex}
                  </span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {swatch.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {swatch.token}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="forest" bordered>
        <Container>
          <SectionHeading
            index="03"
            tone="dark"
            eyebrow="Route Directory"
            title="Scaffolded application routes"
            description="All seven primary routes are live with consistent layout shells and metadata, ready for verified content in Phase 2 and beyond."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {internalRoutes.map((route, idx) => (
              <Link
                key={route.href}
                href={route.href}
                className="group flex items-center justify-between border border-[var(--border-on-dark)] bg-[var(--surface-dark-card)] p-5 transition-colors duration-200 hover:border-[var(--color-orange)]"
              >
                <div>
                  <p className="font-mono text-xs text-[var(--color-orange)]">
                    0{idx + 1}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[var(--text-on-dark)]">
                    {route.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-on-dark-muted)]">
                    {route.href}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="font-mono text-sm text-[var(--color-cream)] motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-1 group-hover:text-[var(--color-orange)]"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
