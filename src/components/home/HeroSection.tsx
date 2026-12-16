"use client";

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
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-main)] py-16 sm:py-24 lg:py-28"
    >
      <InteractiveHeroNetwork containerRef={sectionRef} />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-7 lg:col-span-7">
            <MotionReveal direction="down" delay={0.04}>
              <Eyebrow index="01" label={HERO_CONTENT.eyebrow} />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={["Own the business.", "We run the operation."]}
              className="type-display max-w-2xl text-[var(--text-primary)]"
              delay={0.08}
            />

            <MotionReveal direction="up" delay={0.2}>
              <p className="type-body max-w-xl text-[var(--text-muted)]">
                {HERO_CONTENT.subheadline}
              </p>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.28}>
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

            <MotionReveal direction="up" delay={0.34}>
              <ul className="flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-5">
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

          <div className="lg:col-span-5">
            <ParallaxLayer offsetY={14}>
              <MotionReveal direction="right" delay={0.18} clip>
                <div className="rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <span className="type-label text-[var(--color-forest)]">
                      {HERO_CONTENT.plateLabel}
                    </span>
                    <span className="hidden rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] sm:inline-block">
                      Hover canvas
                    </span>
                  </div>

                  <dl className="mt-5 divide-y divide-[var(--border-subtle)]">
                    {HERO_CONTENT.plateItems.map((item) => (
                      <div
                        key={item.label}
                        className="py-3.5 first:pt-0 last:pb-0"
                      >
                        <dt className="type-label text-[var(--color-steel)]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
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
