import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROCESS_HERO, PROCESS_STAGES_DETAIL } from "@/content/process";

export function ProcessHero() {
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
              <span className="text-[var(--color-forest)]">Process</span>
            </nav>

            <MotionReveal direction="down">
              <Eyebrow index="01" label={PROCESS_HERO.eyebrow} />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={PROCESS_HERO.headline}
              className="type-page text-[var(--text-primary)]"
            />

            <MotionReveal direction="up" delay={0.14}>
              <p className="type-body max-w-xl text-[var(--text-muted)]">
                {PROCESS_HERO.description}
              </p>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.2}>
              <div className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
                {PROCESS_STAGES_DETAIL.map((stage) => (
                  <a
                    key={stage.index}
                    href={`#stage-${stage.index}`}
                    className="rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs transition-colors hover:border-[var(--color-forest)]"
                  >
                    <span className="block font-mono text-[11px] text-[var(--text-accent)]">
                      {stage.index}
                    </span>
                    <span className="mt-0.5 block font-medium text-[var(--text-primary)]">
                      {stage.title.split(" ")[0]}
                    </span>
                  </a>
                ))}
              </div>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.26}>
              <div className="flex flex-wrap gap-4 pt-1">
                <Button href="/contact" variant="primary" size="lg" withArrow>
                  Book Stage 1 Discovery
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  Explore Services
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
                      4-Stage Build Sequence
                    </span>
                    <span className="font-mono text-[11px] text-[var(--illus-mint)]">
                      Discovery → Growth
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[var(--bg-dark)]">
                    <Image
                      src={PROCESS_HERO.artwork.src}
                      alt={PROCESS_HERO.artwork.alt}
                      width={PROCESS_HERO.artwork.width}
                      height={PROCESS_HERO.artwork.height}
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="aspect-[3/2] w-full object-cover"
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
