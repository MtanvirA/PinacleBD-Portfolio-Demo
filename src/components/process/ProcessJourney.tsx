"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProcessScene } from "@/components/illustrations/ProcessScenes";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProcessStageDetail } from "@/content/process";
import { cn } from "@/lib/utils";

interface ProcessJourneyProps {
  stages: readonly ProcessStageDetail[];
}

export function ProcessJourney({ stages }: ProcessJourneyProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const journeyRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<Array<HTMLElement | null>>([]);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start 70%", "end 70%"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-stage-index");
            if (idxAttr !== null) {
              setActiveIndex(Number(idxAttr));
            }
          }
        }
      },
      { threshold: 0.3, rootMargin: "-25% 0px -40% 0px" },
    );

    for (const node of stageRefs.current) {
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  const jumpToStage = useCallback((idx: number) => {
    setActiveIndex(idx);
    const target = stageRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  return (
    <Section tone="paper" bordered>
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Four Stages"
          title="How a marketplace store gets built."
          description="Scroll through each stage or jump directly to inspect what happens, who owns each step, and what is delivered."
        />

        <div ref={journeyRef} data-cursor-effect="off" className="mt-10">
          {/* Sticky Scroll-Linked Stage Indicator */}
          <div className="sticky top-20 z-20 mb-10 rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="type-label text-[var(--text-accent)]">
                  Active Stage
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--color-forest)]">
                  0{activeIndex + 1} / 0{stages.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.index}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => jumpToStage(idx)}
                      className={cn(
                        "cursor-pointer rounded-[var(--radius-pill)] border px-3 py-1 font-mono text-xs transition-colors",
                        isActive
                          ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--color-cream)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:border-[var(--color-forest)]",
                      )}
                    >
                      {stage.index}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-[var(--radius-pill)] bg-[var(--border-subtle)]">
              {prefersReduced ? (
                <div
                  className="h-full bg-[var(--color-orange)]"
                  style={{
                    width: `${((activeIndex + 1) / stages.length) * 100}%`,
                  }}
                />
              ) : (
                <motion.div
                  className="h-full origin-left bg-[var(--color-orange)]"
                  style={{ scaleX: progressScale }}
                />
              )}
            </div>
          </div>

          {/* Alternating Stage Sections */}
          <div className="space-y-8">
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const visualLeft = idx % 2 === 1;

              return (
                <MotionReveal
                  key={stage.index}
                  direction={visualLeft ? "right" : "left"}
                  delay={0.04}
                >
                  <article
                    id={`stage-${stage.index}`}
                    ref={(el) => {
                      stageRefs.current[idx] = el;
                    }}
                    data-stage-index={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "grid gap-8 rounded-[var(--radius-xl)] border p-6 transition-colors duration-200 sm:p-10 lg:grid-cols-12 lg:items-center",
                      isActive
                        ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-main)] text-[var(--text-primary)]",
                    )}
                  >
                    <div
                      className={cn(
                        "space-y-4 lg:col-span-7",
                        visualLeft ? "lg:order-2" : "lg:order-1",
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border font-mono text-xs font-semibold",
                            isActive
                              ? "border-[var(--color-orange)] bg-[var(--illus-ink)] text-[var(--text-on-dark-accent)]"
                              : "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--color-forest)]",
                          )}
                        >
                          {stage.index}
                        </span>
                        <span
                          className={cn(
                            "type-label rounded-[var(--radius-pill)] border px-3 py-1",
                            stage.ownership === "YOU + US"
                              ? isActive
                                ? "border-[var(--color-orange)] text-[var(--text-on-dark-accent)]"
                                : "border-[var(--color-orange)] text-[var(--text-accent)]"
                              : isActive
                                ? "border-[var(--border-on-dark)] text-[var(--illus-mint)]"
                                : "border-[var(--border-subtle)] text-[var(--text-steel)]",
                          )}
                        >
                          {stage.ownership}
                        </span>
                      </div>

                      <h3 className="type-section">{stage.title}</h3>

                      <p
                        className={cn(
                          "type-body max-w-2xl",
                          isActive
                            ? "text-[var(--text-on-dark-muted)]"
                            : "text-[var(--text-muted)]",
                        )}
                      >
                        {stage.summary}
                      </p>

                      <ul className="space-y-2 pt-2 text-sm">
                        {stage.activities.map((activity) => (
                          <li key={activity} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-orange)]"
                            />
                            <span
                              className={
                                isActive
                                  ? "text-[var(--color-cream)]"
                                  : "text-[var(--text-primary)]"
                              }
                            >
                              {activity}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <p
                        className={cn(
                          "border-t pt-4 font-mono text-xs",
                          isActive
                            ? "border-[var(--border-on-dark)] text-[var(--illus-mint)]"
                            : "border-[var(--border-subtle)] text-[var(--text-steel)]",
                        )}
                      >
                        Deliverable: {stage.deliverable}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "lg:col-span-5",
                        visualLeft ? "lg:order-1" : "lg:order-2",
                      )}
                    >
                      <div
                        className={cn(
                          "overflow-hidden rounded-[var(--radius-lg)] border p-4",
                          isActive
                            ? "border-[var(--border-on-dark)] bg-[var(--illus-ink)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]",
                        )}
                      >
                        <ProcessScene
                          index={stage.index}
                          isActive={isActive}
                          className="h-44 w-full"
                        />
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
