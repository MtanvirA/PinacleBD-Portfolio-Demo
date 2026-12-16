"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { IconLink } from "@/components/ui/IconLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MarketplaceItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface MarketplaceRailProps {
  items: readonly MarketplaceItem[];
}

const CARD_TONES = [
  "bg-[var(--bg-main)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--color-forest)]",
  "bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--color-forest)]",
  "bg-[var(--bg-dark)] text-[var(--text-on-dark)] border-[var(--border-on-dark)] hover:border-[var(--color-orange)]",
  "bg-[var(--bg-main)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--color-forest)]",
] as const;

function MarketplaceCardContent({
  item,
  idx,
  isActive,
}: {
  item: MarketplaceItem;
  idx: number;
  isActive: boolean;
}) {
  const isDark = idx === 2;

  return (
    <article
      className={cn(
        "group flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-6 transition-all duration-300 sm:p-7 motion-safe:hover:-translate-y-1",
        CARD_TONES[idx],
        isActive && !isDark ? "border-[var(--color-forest)]" : "",
        isActive && isDark ? "border-[var(--color-orange)]" : "",
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              "type-label",
              isDark ? "text-[var(--color-orange)]" : "text-[var(--color-steel)]",
            )}
          >
            0{idx + 1} · {item.suitedTo}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "h-2 w-2 rounded-full transition-colors duration-300",
              isActive
                ? "bg-[var(--color-orange)]"
                : isDark
                  ? "bg-[var(--border-on-dark)]"
                  : "bg-[var(--border-strong)]",
            )}
          />
        </div>

        <h3 className="type-subhead mt-2.5">{item.name}</h3>

        <div
          className={cn(
            "mt-4 overflow-hidden rounded-[var(--radius-md)] border",
            isDark
              ? "border-[var(--border-on-dark)] bg-[var(--bg-dark)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]",
          )}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={960}
            height={640}
            sizes="(max-width: 1024px) 84vw, 480px"
            className="aspect-[3/2] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
          />
        </div>

        <p
          className={cn(
            "mt-4 text-sm leading-relaxed",
            isDark
              ? "text-[var(--text-on-dark-muted)]"
              : "text-[var(--text-muted)]",
          )}
        >
          {item.summary}
        </p>
      </div>

      <div
        className={cn(
          "mt-5 border-t pt-4",
          isDark
            ? "border-[var(--border-on-dark)]"
            : "border-[var(--border-subtle)]",
        )}
      >
        <dl className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <dt
              className={cn(
                "type-label",
                isDark
                  ? "text-[var(--text-on-dark-muted)]"
                  : "text-[var(--text-muted)]",
              )}
            >
              What decides it
            </dt>
            <dd className="mt-1 font-medium">{item.decidingFactor}</dd>
          </div>
          <div>
            <dt
              className={cn(
                "type-label",
                isDark
                  ? "text-[var(--text-on-dark-muted)]"
                  : "text-[var(--text-muted)]",
              )}
            >
              What we run
            </dt>
            <dd className="mt-1 font-medium">{item.whatWeRun}</dd>
          </div>
        </dl>

        <div className="mt-4">
          <IconLink
            href={item.href}
            label={item.ctaLabel}
            tone={isDark ? "dark" : "light"}
          />
        </div>
      </div>
    </article>
  );
}

export function MarketplaceRail({ items }: MarketplaceRailProps) {
  const prefersReduced = useReducedMotion();
  const scrollHostRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [maxOffset, setMaxOffset] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: scrollHostRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const diff = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxOffset(diff);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(viewport);
    ro.observe(track);
    return () => ro.disconnect();
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.max(0, Math.min(0.999, (latest - 0.06) / 0.88));
    const idx = Math.min(items.length - 1, Math.floor(clamped * items.length));
    setActiveIndex(Math.max(0, idx));
  });

  const x = useTransform(scrollYProgress, [0.06, 0.94], [0, -maxOffset]);
  const progressScale = useTransform(scrollYProgress, [0.06, 0.94], [0.15, 1]);

  if (prefersReduced) {
    return (
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="02"
              eyebrow="Marketplace Ecosystem"
              title="Four marketplaces. One operator."
              description="Each platform answers the same operational questions, so you can see which channel fits your capital and timeline. We operate all four in-house."
            />
            <IconLink href="/services" label="Compare marketplace services" />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {items.map((item, idx) => (
              <MarketplaceCardContent
                key={item.id}
                item={item}
                idx={idx}
                isActive={idx === 0}
              />
            ))}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section
      aria-label="Marketplace Ecosystem"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
    >
      {/* Desktop: Scroll-linked horizontal rail */}
      <div ref={scrollHostRef} className="relative hidden h-[230vh] lg:block">
        <div className="sticky top-20 flex min-h-[calc(100dvh-5rem)] flex-col justify-center overflow-hidden py-8">
          <Container>
            <div className="flex items-end justify-between gap-8">
              <SectionHeading
                index="02"
                eyebrow="Marketplace Ecosystem"
                title="Four marketplaces. One operator."
                description="Scroll to move across the four marketplaces we operate in-house."
              />

              <div className="flex shrink-0 flex-col items-end gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    0{activeIndex + 1} / 0{items.length}
                  </span>
                  <div className="h-1.5 w-36 overflow-hidden rounded-[var(--radius-pill)] bg-[var(--border-subtle)]">
                    <motion.div
                      className="h-full origin-left bg-[var(--color-orange)]"
                      style={{ scaleX: progressScale }}
                    />
                  </div>
                </div>
                <IconLink href="/services" label="Compare marketplace services" />
              </div>
            </div>

            <div ref={viewportRef} className="mt-8 overflow-hidden">
              <motion.div
                ref={trackRef}
                style={{ x }}
                className="flex w-max gap-6 py-2 will-change-transform"
              >
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="w-[clamp(360px,38vw,480px)] shrink-0"
                  >
                    <MarketplaceCardContent
                      item={item}
                      idx={idx}
                      isActive={idx === activeIndex}
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile & Tablet: Native horizontal snap rail */}
      <div className="py-16 sm:py-20 lg:hidden">
        <Container>
          <div className="flex flex-col gap-5">
            <SectionHeading
              index="02"
              eyebrow="Marketplace Ecosystem"
              title="Four marketplaces. One operator."
              description="Swipe horizontally to explore all four channels we operate in-house."
            />
            <div className="flex items-center justify-between">
              <IconLink href="/services" label="Compare marketplace services" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Swipe →
              </span>
            </div>
          </div>
        </Container>

        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="w-[84vw] max-w-[390px] shrink-0 snap-center"
            >
              <MarketplaceCardContent
                item={item}
                idx={idx}
                isActive={idx === 0}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
