"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CapabilityIcon } from "@/components/illustrations/CapabilityIcons";
import { CapabilityScene } from "@/components/illustrations/CapabilityScenes";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceCapabilityDetail } from "@/content/services";
import { cn } from "@/lib/utils";

interface CapabilityExplorerProps {
  capabilities: readonly ServiceCapabilityDetail[];
}

export function CapabilityExplorer({ capabilities }: CapabilityExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-service-index");
            if (idxAttr !== null) {
              setActiveIndex(Number(idxAttr));
            }
          }
        }
      },
      { threshold: 0.28, rootMargin: "-25% 0px -45% 0px" },
    );

    for (const node of panelRefs.current) {
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToCapability = useCallback((idx: number) => {
    setActiveIndex(idx);
    const target = panelRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  return (
    <Section id="capabilities" tone="cream" bordered>
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Eight Core Responsibilities"
          title="Every function carried under your store name."
          description="Select any responsibility or scroll through the sequence to inspect how Pinnacle BD operates each part of a store."
        />

        {/* Mobile & Tablet Horizontal Jump Strip */}
        <div
          data-cursor-effect="off"
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2 lg:hidden"
        >
          {capabilities.map((cap, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cap.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => scrollToCapability(idx)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-[var(--radius-pill)] border px-3.5 py-2 text-xs font-semibold transition-colors",
                  isActive
                    ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--color-cream)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
                )}
              >
                <span className="mr-1.5 font-mono text-[11px] text-[var(--text-accent)]">
                  {cap.index}
                </span>
                {cap.shortLabel}
              </button>
            );
          })}
        </div>

        <div
          data-cursor-effect="off"
          className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Sticky Desktop Left Rail */}
          <aside className="sticky top-24 hidden lg:col-span-4 lg:block">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--illus-ink)] p-5 text-[var(--color-cream)]">
              <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] pb-3">
                <span className="type-label text-[var(--text-on-dark-accent)]">
                  Operations Index
                </span>
                <span className="font-mono text-xs text-[var(--illus-mint)]">
                  {capabilities[activeIndex].index} / 08
                </span>
              </div>

              <nav aria-label="Service capabilities" className="mt-4 space-y-1.5">
                {capabilities.map((cap, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => scrollToCapability(idx)}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-left text-sm transition-colors duration-150",
                        isActive
                          ? "border-[var(--color-orange)] bg-[var(--color-forest)] font-semibold text-[var(--color-cream)]"
                          : "border-transparent text-[var(--text-on-dark-muted)] hover:border-[var(--border-on-dark)] hover:text-[var(--color-cream)]",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "font-mono text-xs",
                            isActive
                              ? "text-[var(--text-on-dark-accent)]"
                              : "text-[var(--illus-mint)]",
                          )}
                        >
                          {cap.index}
                        </span>
                        <span>{cap.name}</span>
                      </span>
                      <CapabilityIcon id={cap.id} className="h-4 w-4 shrink-0" />
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Detailed Alternating Capability Panels */}
          <div className="space-y-6 lg:col-span-8">
            {capabilities.map((cap, idx) => {
              const isActive = idx === activeIndex;
              const visualLeft = idx % 2 === 1;

              return (
                <article
                  key={cap.id}
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  data-service-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "grid gap-6 rounded-[var(--radius-lg)] border p-6 transition-colors duration-200 sm:p-8 md:grid-cols-12 md:items-center",
                    isActive
                      ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
                  )}
                >
                  <div
                    className={cn(
                      "space-y-3 md:col-span-7",
                      visualLeft ? "md:order-2" : "md:order-1",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border font-mono text-xs font-semibold",
                          isActive
                            ? "border-[var(--color-orange)] bg-[var(--illus-ink)] text-[var(--text-on-dark-accent)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--color-forest)]",
                        )}
                      >
                        {cap.index}
                      </span>
                      <span
                        className={cn(
                          "type-label",
                          isActive
                            ? "text-[var(--illus-mint)]"
                            : "text-[var(--text-steel)]",
                        )}
                      >
                        {cap.focusLabel}
                      </span>
                    </div>

                    <h3 className="type-subhead">{cap.name}</h3>

                    <p
                      className={cn(
                        "text-sm font-medium leading-relaxed",
                        isActive
                          ? "text-[var(--color-cream)]"
                          : "text-[var(--text-primary)]",
                      )}
                    >
                      {cap.summary}
                    </p>

                    <p
                      className={cn(
                        "text-sm leading-relaxed",
                        isActive
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {cap.operationalDetail}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "md:col-span-5",
                      visualLeft ? "md:order-1" : "md:order-2",
                    )}
                  >
                    <div
                      className={cn(
                        "overflow-hidden rounded-[var(--radius-md)] border p-3",
                        isActive
                          ? "border-[var(--border-on-dark)] bg-[var(--illus-ink)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-main)]",
                      )}
                    >
                      <CapabilityScene id={cap.id} className="h-40 w-full" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
