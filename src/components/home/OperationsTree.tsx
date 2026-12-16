"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CapabilityIcon } from "@/components/illustrations/CapabilityIcons";
import { CapabilityScene } from "@/components/illustrations/CapabilityScenes";
import type { CapabilityItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface OperationsTreeProps {
  capabilities: readonly CapabilityItem[];
}

interface BranchGeometry {
  trunkY: number;
  endX: number;
  endY: number;
  side: "left" | "right";
  pathD: string;
}

// 4 left branches (odd indices) & 4 right branches (even indices) in 460x560 SVG
const BRANCHES: readonly BranchGeometry[] = [
  { trunkY: 96, endX: 112, endY: 72, side: "left", pathD: "M 230 96 L 178 96 L 154 72 L 112 72" },
  { trunkY: 146, endX: 348, endY: 122, side: "right", pathD: "M 230 146 L 282 146 L 306 122 L 348 122" },
  { trunkY: 216, endX: 112, endY: 192, side: "left", pathD: "M 230 216 L 178 216 L 154 192 L 112 192" },
  { trunkY: 266, endX: 348, endY: 242, side: "right", pathD: "M 230 266 L 282 266 L 306 242 L 348 242" },
  { trunkY: 336, endX: 112, endY: 312, side: "left", pathD: "M 230 336 L 178 336 L 154 312 L 112 312" },
  { trunkY: 386, endX: 348, endY: 362, side: "right", pathD: "M 230 386 L 282 386 L 306 362 L 348 362" },
  { trunkY: 456, endX: 112, endY: 432, side: "left", pathD: "M 230 456 L 178 456 L 154 432 L 112 432" },
  { trunkY: 506, endX: 348, endY: 482, side: "right", pathD: "M 230 506 L 282 506 L 306 482 L 348 482" },
] as const;

export function OperationsTree({ capabilities }: OperationsTreeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxActivated, setMaxActivated] = useState(0);
  const desktopCardRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileCardRefs = useRef<Array<HTMLElement | null>>([]);

  // Sync active branch with visitor scroll reading position
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const refs = isDesktop ? desktopCardRefs.current : mobileCardRefs.current;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-cap-index");
            if (idxAttr !== null) {
              const idx = Number(idxAttr);
              setActiveIndex(idx);
              setMaxActivated((prev) => Math.max(prev, idx));
            }
          }
        }
      },
      {
        threshold: 0.25,
        rootMargin: "-28% 0px -42% 0px",
      },
    );

    for (const node of refs) {
      if (node) observer.observe(node);
    }

    return () => observer.disconnect();
  }, []);

  const handleSelectBranch = useCallback((idx: number) => {
    setActiveIndex(idx);
    setMaxActivated((prev) => Math.max(prev, idx));
    const target = desktopCardRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  return (
    <div data-cursor-effect="off">
      {/* Desktop: Sticky Left Operations Tree + Vertically Progressing Right Detail Cards */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="sticky top-24 lg:col-span-5">
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--illus-ink)] p-5 text-[var(--color-cream)]">
            <div className="flex items-center justify-between border-b border-[var(--border-on-dark)] pb-3">
              <span className="type-label text-[var(--text-on-dark-accent)]">
                Pinnacle Operations Tree
              </span>
              <span className="font-mono text-xs text-[var(--illus-mint)]">
                {capabilities[activeIndex].index} / 08
              </span>
            </div>

            <div className="relative mt-4 aspect-[460/560] w-full">
              <svg
                aria-hidden="true"
                viewBox="0 0 460 560"
                fill="none"
                className="h-full w-full"
              >
                {/* Root base */}
                <rect x="190" y="24" width="80" height="24" rx="6" fill="#1C4834" stroke="#B7D9CB" strokeOpacity="0.45" />
                <text
                  x="230"
                  y="39"
                  textAnchor="middle"
                  fill="#F1E4CA"
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                  letterSpacing="0.08em"
                >
                  PINNACLE OS
                </text>

                {/* Central vertical trunk */}
                <line
                  x1="230"
                  y1="48"
                  x2="230"
                  y2="516"
                  stroke="#6496AA"
                  strokeOpacity="0.4"
                  strokeWidth="2.5"
                />
                <line
                  x1="230"
                  y1="48"
                  x2="230"
                  y2={BRANCHES[activeIndex].trunkY}
                  stroke="#E98238"
                  strokeWidth="3"
                  className="transition-all duration-300"
                />

                {/* Eight geometric branches */}
                {BRANCHES.map((branch, idx) => {
                  const isActive = idx === activeIndex;
                  const isVisited = idx <= maxActivated;
                  return (
                    <g key={capabilities[idx].id}>
                      <path
                        d={branch.pathD}
                        stroke={
                          isActive
                            ? "#E98238"
                            : isVisited
                              ? "#2B8985"
                              : "#6496AA"
                        }
                        strokeOpacity={isActive ? 1 : isVisited ? 0.85 : 0.35}
                        strokeWidth={isActive ? 2.5 : 1.4}
                        strokeDasharray={isActive ? "220" : undefined}
                        strokeDashoffset={isActive ? "0" : undefined}
                        className="transition-all duration-300"
                      />
                      <circle
                        cx="230"
                        cy={branch.trunkY}
                        r={isActive ? 5 : 3.5}
                        fill={isActive ? "#E98238" : isVisited ? "#2B8985" : "#6496AA"}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Accessible interactive branch node buttons */}
              {capabilities.map((cap, idx) => {
                const branch = BRANCHES[idx];
                const isActive = idx === activeIndex;
                const isVisited = idx <= maxActivated;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectBranch(idx)}
                    style={{
                      left:
                        branch.side === "left"
                          ? "2%"
                          : undefined,
                      right:
                        branch.side === "right"
                          ? "2%"
                          : undefined,
                      top: `${(branch.endY / 560) * 100}%`,
                    }}
                    className={cn(
                      "absolute w-[34%] -translate-y-1/2 cursor-pointer rounded-[var(--radius-sm)] border px-2.5 py-2 text-left transition-all duration-200",
                      isActive
                        ? "z-10 border-[var(--color-orange)] bg-[var(--color-forest)] text-[var(--color-cream)]"
                        : isVisited
                          ? "border-[var(--illus-teal)] bg-[#142D26] text-[var(--color-cream)] hover:border-[var(--color-orange)]"
                          : "border-[var(--border-on-dark)] bg-[#122620] text-[var(--text-on-dark-muted)] hover:border-[var(--color-cream)]",
                    )}
                  >
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold leading-tight">
                      <span
                        className={cn(
                          "font-mono text-[10px]",
                          isActive
                            ? "text-[var(--text-on-dark-accent)]"
                            : "text-[var(--illus-mint)]",
                        )}
                      >
                        {cap.index}
                      </span>
                      <span className="truncate">{cap.shortLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Vertically Progressing Detail Panels */}
        <div className="space-y-6 lg:col-span-7">
          {capabilities.map((cap, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={cap.id}
                ref={(el) => {
                  desktopCardRefs.current[idx] = el;
                }}
                data-cap-index={idx}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-lg)] border p-6 transition-colors duration-200 sm:p-7",
                  isActive
                    ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-strong)]",
                )}
              >
                <div className="grid gap-6 md:grid-cols-12 md:items-center">
                  <div className="space-y-3 md:col-span-7">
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
                        {cap.metricHint}
                      </span>
                    </div>

                    <h3 className="type-subhead">{cap.name}</h3>

                    <p
                      className={cn(
                        "text-sm leading-relaxed",
                        isActive
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {cap.description}
                    </p>
                  </div>

                  <div className="md:col-span-5">
                    <div
                      className={cn(
                        "overflow-hidden rounded-[var(--radius-md)] border p-2.5",
                        isActive
                          ? "border-[var(--border-on-dark)] bg-[var(--illus-ink)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-main)]",
                      )}
                    >
                      <CapabilityScene id={cap.id} className="h-32 w-full" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet: Vertical Branching Timeline */}
      <ol className="relative space-y-5 border-s-2 border-[var(--color-forest)] ps-6 lg:hidden">
        {capabilities.map((cap, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={cap.id} className="relative">
              {/* Horizontal branch connector from vertical trunk */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -start-6 top-6 h-[2px] w-6",
                  isActive ? "bg-[var(--color-orange)]" : "bg-[var(--color-forest)]",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -start-[31px] top-[18px] h-3.5 w-3.5 rounded-full border-2 border-[var(--color-forest)]",
                  isActive ? "bg-[var(--color-orange)]" : "bg-[var(--bg-main)]",
                )}
              />

              <article
                ref={(el) => {
                  mobileCardRefs.current[idx] = el;
                }}
                data-cap-index={idx}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "rounded-[var(--radius-md)] border p-5 transition-colors duration-200",
                  isActive
                    ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[var(--text-on-dark-accent)]">
                      {cap.index}
                    </span>
                    <h3 className="text-base font-semibold">{cap.name}</h3>
                  </div>
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border",
                      isActive
                        ? "border-[var(--border-on-dark)] text-[var(--text-on-dark-accent)]"
                        : "border-[var(--border-subtle)] text-[var(--color-forest)]",
                    )}
                  >
                    <CapabilityIcon id={cap.id} className="h-4 w-4" />
                  </span>
                </div>

                <div
                  className={cn(
                    "mt-4 overflow-hidden rounded-[var(--radius-sm)] border p-2",
                    isActive
                      ? "border-[var(--border-on-dark)] bg-[var(--illus-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-main)]",
                  )}
                >
                  <CapabilityScene id={cap.id} className="h-32 w-full" />
                </div>

                <p
                  className={cn(
                    "mt-4 text-sm leading-relaxed",
                    isActive
                      ? "text-[var(--text-on-dark-muted)]"
                      : "text-[var(--text-muted)]",
                  )}
                >
                  {cap.description}
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
