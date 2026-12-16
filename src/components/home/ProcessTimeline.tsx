"use client";

import { useEffect, useRef, useState } from "react";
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
      <line x1="28" y1="48" x2="252" y2="48" stroke="#6496AA" strokeOpacity="0.35" strokeWidth="1.5" />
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
  const stageRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    // Gentle non-trapping scroll progress hint when entering the section
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (entry?.isIntersecting && entry.intersectionRatio > 0.35) {
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = stages[activeIndex];
  const progressWidth = `${(activeIndex / (stages.length - 1)) * 100}%`;

  return (
    <div ref={containerRef}>
      {/* Desktop Horizontal Editorial Timeline */}
      <div className="hidden lg:block">
        <div className="relative pt-4">
          {/* Base & Progressive Connecting Line */}
          <div className="absolute inset-x-10 top-[2.15rem] h-[2px] bg-[var(--border-subtle)]">
            <div
              className="h-full bg-[var(--color-orange)] transition-all duration-300"
              style={{ width: progressWidth }}
            />
          </div>

          <div className="relative grid grid-cols-4 gap-6">
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <button
                  key={stage.index}
                  ref={(node) => {
                    stageRefs.current[idx] = node;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "group flex h-full cursor-pointer flex-col items-stretch justify-start text-left transition-colors duration-200",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "relative z-10 inline-flex h-9 w-9 items-center justify-center border font-mono text-xs font-semibold transition-colors duration-200",
                        isActive
                          ? "border-[var(--color-orange)] bg-[var(--color-forest)] text-[var(--color-cream)]"
                          : isPassed
                            ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-cream)]"
                            : "border-[var(--border-strong)] bg-[var(--bg-main)] text-[var(--text-primary)] group-hover:border-[var(--color-forest)]",
                      )}
                    >
                      {stage.index}
                    </span>
                    <span
                      className={cn(
                        "type-label",
                        stage.ownership === "YOU + US"
                          ? "text-[var(--color-orange)]"
                          : "text-[var(--color-steel)]",
                      )}
                    >
                      {stage.ownership}
                    </span>
                  </div>

                  <div
                    className={cn(
                      "mt-5 flex-1 border p-5 transition-colors duration-200",
                      isActive
                        ? "border-[var(--color-forest)] bg-[var(--bg-main)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] group-hover:border-[var(--border-strong)]",
                    )}
                  >
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Active Stage Summary Strip */}
        <div className="mt-8 grid items-center gap-6 border border-[var(--border-strong)] bg-[var(--bg-main)] p-6 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <p className="type-label text-[var(--color-orange)]">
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

      {/* Mobile & Tablet Vertical Timeline */}
      <ol className="relative space-y-6 border-s-2 border-[var(--border-strong)] ps-6 lg:hidden">
        {stages.map((stage) => (
          <li key={stage.index} className="relative">
            <span
              aria-hidden="true"
              className="absolute -start-[31px] top-1 inline-flex h-3.5 w-3.5 border-2 border-[var(--color-forest)] bg-[var(--color-orange)]"
            />
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--color-forest)]">
                  STAGE {stage.index}
                </span>
                <span className="type-label text-[var(--color-orange)]">
                  {stage.ownership}
                </span>
              </div>
              <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {stage.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
