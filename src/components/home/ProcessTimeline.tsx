"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import { ProcessScene } from "@/components/illustrations/ProcessScenes";
import { MotionReveal } from "@/components/motion/MotionReveal";
import type { ProcessStage } from "@/content/home";
import { cn } from "@/lib/utils";

interface ProcessTimelineProps {
  stages: readonly ProcessStage[];
}

function StageDiagram({ activeIndex }: { activeIndex: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 96"
      fill="none"
      className="h-24 w-full max-w-[280px]"
    >
      <line
        x1="28"
        y1="48"
        x2="252"
        y2="48"
        stroke="#6496AA"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <line
        x1="28"
        y1="48"
        x2={28 + activeIndex * 74}
        y2="48"
        stroke="#E98238"
        strokeWidth="2.5"
        className="transition-all duration-300"
      />
      {[0, 1, 2, 3].map((step) => {
        const cx = 28 + step * 74;
        const doneOrCurrent = step <= activeIndex;
        const isCurrent = step === activeIndex;
        return (
          <g key={step}>
            <circle
              cx={cx}
              cy="48"
              r={isCurrent ? 14 : 10}
              fill={doneOrCurrent ? "#1C4834" : "#FAF6EE"}
              stroke={isCurrent ? "#E98238" : "#1C4834"}
              strokeWidth={isCurrent ? 2.5 : 1.4}
              className="transition-all duration-300"
            />
            <text
              x={cx}
              y="52"
              textAnchor="middle"
              fill={doneOrCurrent ? "#F1E4CA" : "#1C4834"}
              fontSize="10"
              fontFamily="var(--font-mono), monospace"
            >
              0{step + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ProcessTimeline({ stages }: ProcessTimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const scrollLineScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const current = stages[activeIndex];

  return (
    <div ref={containerRef}>
      {/* Desktop: Scroll-connected progress bar + large rounded alternating panels */}
      <div className="hidden lg:block">
        <div className="mb-8 flex items-center gap-4">
          <span className="type-label shrink-0 text-[var(--text-steel)]">
            Stage Progression
          </span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-[var(--radius-pill)] bg-[var(--border-subtle)]">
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
                style={{ scaleX: scrollLineScale }}
              />
            )}
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            0{activeIndex + 1} / 0{stages.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const direction = idx % 2 === 0 ? "left" : "right";

            return (
              <MotionReveal
                key={stage.index}
                direction={direction}
                delay={idx * 0.06}
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group flex h-full w-full cursor-pointer flex-col justify-between rounded-[var(--radius-lg)] border p-7 text-left transition-all duration-200 motion-safe:hover:-translate-y-0.5",
                    isActive
                      ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-main)] text-[var(--text-primary)] hover:border-[var(--color-forest)]",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border font-mono text-xs font-semibold",
                          isActive
                            ? "border-[var(--color-orange)] bg-[var(--surface-dark-card)] text-[var(--text-on-dark-accent)]"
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
                              ? "border-[var(--border-on-dark)] text-[var(--text-on-dark-muted)]"
                              : "border-[var(--border-subtle)] text-[var(--text-steel)]",
                        )}
                      >
                        {stage.ownership}
                      </span>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-[var(--radius-md)]">
                      <ProcessScene index={stage.index} isActive={isActive} />
                    </div>

                    <h3 className="type-subhead mt-5">{stage.title}</h3>
                    <p
                      className={cn(
                        "mt-2.5 text-sm leading-relaxed",
                        isActive
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {stage.description}
                    </p>
                  </div>

                  <p
                    className={cn(
                      "mt-5 border-t pt-3 font-mono text-xs",
                      isActive
                        ? "border-[var(--border-on-dark)] text-[var(--color-cream)]"
                        : "border-[var(--border-subtle)] text-[var(--text-steel)]",
                    )}
                  >
                    Output: {stage.deliverable}
                  </p>
                </button>
              </MotionReveal>
            );
          })}
        </div>

        {/* Synchronized Active Stage Summary Strip */}
        <div className="mt-8 grid items-center gap-6 rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-6 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <p className="type-label text-[var(--text-accent)]">
              Stage {current.index} · {current.ownership}
            </p>
            <h3 className="type-subhead mt-2 text-[var(--text-primary)]">
              {current.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              <strong className="font-semibold text-[var(--text-primary)]">
                Milestone output:
              </strong>{" "}
              {current.deliverable}
            </p>
          </div>
          <div className="flex justify-end sm:col-span-5">
            <StageDiagram activeIndex={activeIndex} />
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Vertical Sequence */}
      <ol className="relative space-y-5 border-s-2 border-[var(--border-strong)] ps-6 lg:hidden">
        {stages.map((stage, idx) => (
          <li key={stage.index} className="relative">
            <span
              aria-hidden="true"
              className="absolute -start-[31px] top-2 inline-flex h-3.5 w-3.5 rounded-full border-2 border-[var(--color-forest)] bg-[var(--color-orange)]"
            />
            <MotionReveal direction="up" delay={idx * 0.05}>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--color-forest)]">
                    STAGE {stage.index}
                  </span>
                  <span className="type-label text-[var(--text-accent)]">
                    {stage.ownership}
                  </span>
                </div>
                <div className="mt-3 overflow-hidden rounded-[var(--radius-sm)]">
                  <ProcessScene index={stage.index} isActive={false} className="h-24 w-full" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {stage.description}
                </p>
              </div>
            </MotionReveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
