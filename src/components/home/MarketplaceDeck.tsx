"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { IconLink } from "@/components/ui/IconLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MarketplaceItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface MarketplaceDeckProps {
  items: readonly MarketplaceItem[];
}

const DECK_SURFACE_STYLES = [
  {
    card: "bg-[var(--bg-main)] text-[var(--text-primary)] border-[var(--color-forest)]",
    artFrame: "bg-[#FAF6EE] border-[var(--border-strong)]",
    shadow: "0 20px 44px -18px rgba(23, 53, 46, 0.24)",
    isDark: false,
  },
  {
    card: "bg-[#E6EFEA] text-[var(--text-primary)] border-[var(--illus-teal)]",
    artFrame: "bg-[#FAF6EE] border-[var(--illus-teal)]",
    shadow: "0 20px 44px -18px rgba(23, 53, 46, 0.22)",
    isDark: false,
  },
  {
    card: "bg-[var(--bg-dark)] text-[var(--text-on-dark)] border-[var(--color-orange)]",
    artFrame: "bg-[var(--illus-ink)] border-[var(--border-on-dark)]",
    shadow: "0 24px 48px -18px rgba(20, 34, 27, 0.42)",
    isDark: true,
  },
  {
    card: "bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--color-steel)]",
    artFrame: "bg-[#FAF6EE] border-[var(--color-steel)]",
    shadow: "0 20px 44px -18px rgba(23, 53, 46, 0.22)",
    isDark: false,
  },
] as const;

function MarketplaceCardBody({
  item,
  idx,
}: {
  item: MarketplaceItem;
  idx: number;
}) {
  const style = DECK_SURFACE_STYLES[idx];

  return (
    <div className="grid h-full gap-6 sm:grid-cols-12 sm:items-center">
      <div className="sm:col-span-6">
        <div
          className={cn(
            "overflow-hidden rounded-[var(--radius-md)] border p-2",
            style.artFrame,
          )}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={960}
            height={640}
            sizes="(max-width: 1024px) 92vw, 420px"
            className="aspect-[3/2] w-full rounded-[var(--radius-sm)] object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between sm:col-span-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "type-label",
                style.isDark
                  ? "text-[var(--text-on-dark-accent)]"
                  : "text-[var(--text-steel)]",
              )}
            >
              0{idx + 1} · {item.suitedTo}
            </span>
          </div>

          <h3 className="type-subhead mt-2">{item.name}</h3>

          <p
            className={cn(
              "mt-3 text-sm leading-relaxed",
              style.isDark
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
            style.isDark
              ? "border-[var(--border-on-dark)]"
              : "border-[var(--border-subtle)]",
          )}
        >
          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt
                className={cn(
                  "type-label",
                  style.isDark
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
                  style.isDark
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
              tone={style.isDark ? "dark" : "light"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StackedDeckCard({
  item,
  idx,
  total,
  progress,
}: {
  item: MarketplaceItem;
  idx: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const style = DECK_SURFACE_STYLES[idx];
  const segment = 1 / (total - 1); // 0.3333 for 4 cards
  const start = idx * segment;
  const exitStart = start + segment * 0.42;
  const exitEnd = start + segment * 0.96;

  const y = useTransform(progress, (v) => {
    if (idx < total - 1 && v > exitStart) {
      const t = Math.min(1, (v - exitStart) / (exitEnd - exitStart));
      return t * 140;
    }
    const offsetCards = Math.max(0, (start - v) / segment);
    return offsetCards * 20;
  });

  const scale = useTransform(progress, (v) => {
    if (idx < total - 1 && v > exitStart) {
      const t = Math.min(1, (v - exitStart) / (exitEnd - exitStart));
      return 1.015 - t * 0.14;
    }
    if (v >= start - segment * 0.5 && v <= exitStart) {
      return 1;
    }
    const offsetCards = Math.max(0, (start - v) / segment);
    return Math.max(0.84, 1 - offsetCards * 0.045);
  });

  const opacity = useTransform(progress, (v) => {
    if (idx < total - 1 && v > exitStart) {
      const t = Math.min(1, (v - exitStart) / (exitEnd - exitStart));
      // Keep outgoing card 100% opaque while in front; fade only after zIndex drops behind incoming card
      if (t < 0.55) return 1;
      return Math.max(0, 1 - (t - 0.55) / 0.45);
    }
    return 1;
  });

  const zIndex = useTransform(progress, (v) => {
    if (idx < total - 1 && v > exitStart) {
      const t = Math.min(1, (v - exitStart) / (exitEnd - exitStart));
      if (t >= 0.5) return 2;
    }
    return total * 10 - idx * 5;
  });

  return (
    <motion.article
      style={{
        y,
        scale,
        opacity,
        zIndex,
        boxShadow: style.shadow,
      }}
      className={cn(
        "absolute inset-0 origin-bottom rounded-[var(--radius-xl)] border p-6 sm:p-8",
        style.card,
      )}
    >
      <MarketplaceCardBody item={item} idx={idx} />
    </motion.article>
  );
}

export function MarketplaceDeck({ items }: MarketplaceDeckProps) {
  const prefersReduced = useReducedMotion();
  const deckHostRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: deckHostRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      items.length - 1,
      Math.max(0, Math.round(latest * (items.length - 1))),
    );
    setActiveIndex(idx);
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.25, 1]);

  if (prefersReduced) {
    return (
      <section
        data-cursor-effect="off"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24"
      >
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
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {items.map((item, idx) => (
              <article
                key={item.id}
                className={cn(
                  "rounded-[var(--radius-xl)] border p-6 sm:p-8",
                  DECK_SURFACE_STYLES[idx].card,
                )}
              >
                <MarketplaceCardBody item={item} idx={idx} />
              </article>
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
      {/* Desktop: Scroll-driven stacked card deck */}
      <div
        ref={deckHostRef}
        data-cursor-effect="off"
        className="relative hidden h-[260vh] lg:block"
      >
        <div className="sticky top-20 flex min-h-[calc(100dvh-5rem)] flex-col justify-center py-8">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <SectionHeading
                  index="02"
                  eyebrow="Marketplace Ecosystem"
                  title="Four marketplaces. One operator."
                  description="Scroll vertically to cycle through the four marketplace decks we build and operate in-house."
                />

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="type-label text-[var(--text-steel)]">
                      Active Marketplace
                    </span>
                    <span className="font-mono font-semibold text-[var(--color-forest)]">
                      0{activeIndex + 1} / 0{items.length}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-[var(--radius-pill)] bg-[var(--border-subtle)]">
                    <motion.div
                      className="h-full origin-left bg-[var(--color-orange)]"
                      style={{ scaleX: progressScale }}
                    />
                  </div>
                </div>

                <ul className="grid grid-cols-2 gap-2.5 pt-2">
                  {items.map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <li
                        key={item.id}
                        className={cn(
                          "flex items-center gap-2 rounded-[var(--radius-sm)] border px-3 py-2 text-xs font-medium transition-colors duration-200",
                          isCurrent
                            ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--color-cream)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-muted)]",
                        )}
                      >
                        <span className="font-mono text-[11px] text-[var(--text-accent)]">
                          0{idx + 1}
                        </span>
                        <span>{item.name}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="pt-1">
                  <IconLink
                    href="/services"
                    label="Compare marketplace services"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative mx-auto h-[420px] w-full perspective-[1400px] [transform-style:preserve-3d]">
                  {items.map((item, idx) => (
                    <StackedDeckCard
                      key={item.id}
                      item={item}
                      idx={idx}
                      total={items.length}
                      progress={scrollYProgress}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile & Tablet: Natural vertical stacked cards */}
      <div className="py-16 sm:py-20 lg:hidden">
        <Container>
          <div className="flex flex-col gap-5">
            <SectionHeading
              index="02"
              eyebrow="Marketplace Ecosystem"
              title="Four marketplaces. One operator."
              description="Each platform answers the same operational questions, so you can see which channel fits your capital and timeline."
            />
            <div>
              <IconLink href="/services" label="Compare marketplace services" />
            </div>
          </div>

          <div className="mt-10 space-y-6">
            {items.map((item, idx) => (
              <article
                key={item.id}
                className={cn(
                  "rounded-[var(--radius-lg)] border p-6 sm:p-7",
                  DECK_SURFACE_STYLES[idx].card,
                )}
              >
                <MarketplaceCardBody item={item} idx={idx} />
              </article>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
