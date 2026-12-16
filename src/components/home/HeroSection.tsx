"use client";

import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HERO_CONTENT } from "@/content/home";
import { InteractiveHeroNetwork } from "./InteractiveHeroNetwork";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-main)] py-14 sm:py-20 lg:py-24"
    >
      <InteractiveHeroNetwork containerRef={sectionRef} />

      <Container className="relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <MotionReveal direction="down" delay={0.04}>
              <Eyebrow index="01" label={HERO_CONTENT.eyebrow} />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={["Own the business.", "We run the operation."]}
              className="type-display max-w-xl text-[var(--text-primary)]"
              delay={0.08}
            />

            <MotionReveal direction="up" delay={0.2}>
              <p className="type-body max-w-lg text-[var(--text-muted)]">
                {HERO_CONTENT.subheadline}
              </p>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.26}>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button
                  href={HERO_CONTENT.primaryCta.href}
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  {HERO_CONTENT.primaryCta.label}
                </Button>
                <Button
                  href={HERO_CONTENT.secondaryCta.href}
                  variant="secondary"
                  size="lg"
                >
                  {HERO_CONTENT.secondaryCta.label}
                </Button>
              </div>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.32}>
              <ul className="flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-5">
                {HERO_CONTENT.trustPoints.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>

          <div className="lg:col-span-6">
            <ParallaxLayer offsetY={16}>
              <MotionReveal direction="right" delay={0.14} clip>
                <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-4 sm:p-5">
                  <div className="flex items-center justify-between px-1 pb-3">
                    <span className="type-label text-[var(--color-forest)]">
                      {HERO_CONTENT.plateLabel}
                    </span>
                    <span className="hidden rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] sm:inline-block">
                      Hover canvas to reveal network
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                    <Image
                      src={HERO_CONTENT.heroArtwork.src}
                      alt={HERO_CONTENT.heroArtwork.alt}
                      width={HERO_CONTENT.heroArtwork.width}
                      height={HERO_CONTENT.heroArtwork.height}
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:hover:scale-[1.02]"
                    />
                  </div>

                  <dl className="mt-4 grid gap-4 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
                    {HERO_CONTENT.plateItems.map((item) => (
                      <div key={item.label}>
                        <dt className="type-label text-[var(--color-steel)]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </MotionReveal>
            </ParallaxLayer>
          </div>
        </div>
      </Container>
    </section>
  );
}
