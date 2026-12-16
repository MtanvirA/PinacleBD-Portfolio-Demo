"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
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
            <Eyebrow index="01" label={HERO_CONTENT.eyebrow} />

            <h1 className="type-display max-w-2xl text-[var(--text-primary)]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="type-body max-w-xl text-[var(--text-muted)]">
              {HERO_CONTENT.subheadline}
            </p>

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

            <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-5 text-xs font-medium text-[var(--text-muted)]">
              {HERO_CONTENT.trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 bg-[var(--color-orange)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                <span className="type-label text-[var(--color-forest)]">
                  {HERO_CONTENT.plateLabel}
                </span>
                <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
                  Move pointer across canvas
                </span>
              </div>

              <dl className="mt-5 divide-y divide-[var(--border-subtle)]">
                {HERO_CONTENT.plateItems.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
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
          </div>
        </div>
      </Container>
    </section>
  );
}
