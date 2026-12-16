import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SERVICES_HERO } from "@/content/services";

export function ServicesHero() {
  return (
    <Section tone="cream" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-[var(--text-muted)]">
              <Link href="/" className="hover:text-[var(--color-forest)]">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[var(--color-forest)]">Services</span>
            </nav>

            <MotionReveal direction="down">
              <Eyebrow index="01" label={SERVICES_HERO.eyebrow} />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={SERVICES_HERO.headline}
              className="type-page text-[var(--text-primary)]"
            />

            <MotionReveal direction="up" delay={0.14}>
              <p className="type-body max-w-xl text-[var(--text-muted)]">
                {SERVICES_HERO.description}
              </p>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.2}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button href="#capabilities" variant="primary" size="lg" withArrow>
                  Explore 8 Capabilities
                </Button>
                <Button href="#marketplaces" variant="secondary" size="lg">
                  Compare 4 Marketplaces
                </Button>
              </div>
            </MotionReveal>
          </div>

          <div data-cursor-effect="off" className="lg:col-span-6">
            <ParallaxLayer offsetY={14}>
              <MotionReveal direction="right" clip>
                <div className="rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--illus-ink)] p-4 text-[var(--color-cream)] sm:p-5">
                  <div className="flex items-center justify-between px-1 pb-3">
                    <span className="type-label text-[var(--text-on-dark-accent)]">
                      Integrated Operating System
                    </span>
                    <span className="font-mono text-[11px] text-[var(--illus-mint)]">
                      8 Daily Functions
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[#FAF6EE]">
                    <Image
                      src={SERVICES_HERO.artwork.src}
                      alt={SERVICES_HERO.artwork.alt}
                      width={SERVICES_HERO.artwork.width}
                      height={SERVICES_HERO.artwork.height}
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              </MotionReveal>
            </ParallaxLayer>
          </div>
        </div>
      </Container>
    </Section>
  );
}
