"use client";

import { useState } from "react";
import { CapabilityIcon } from "@/components/illustrations/CapabilityIcons";
import type { CapabilityItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface OperationsVisualizationProps {
  capabilities: readonly CapabilityItem[];
}

// 8 radial node coordinates in a 480x440 SVG viewBox centered at (240, 220)
const NODE_COORDS: readonly { x: number; y: number }[] = [
  { x: 240, y: 52 },  // 01 Store setup (top)
  { x: 368, y: 98 },  // 02 Product research (top-right)
  { x: 416, y: 220 }, // 03 Pricing & inventory (right)
  { x: 368, y: 342 }, // 04 Order fulfilment (bottom-right)
  { x: 240, y: 388 }, // 05 Customer support (bottom)
  { x: 112, y: 342 }, // 06 Marketing support (bottom-left)
  { x: 64, y: 220 },  // 07 Reporting (left)
  { x: 112, y: 98 },  // 08 Growth (top-left)
] as const;

export function OperationsVisualization({
  capabilities,
}: OperationsVisualizationProps) {
  const [activeId, setActiveId] = useState<string>(capabilities[0].id);
  const activeIndex = Math.max(
    0,
    capabilities.findIndex((c) => c.id === activeId),
  );
  const active = capabilities[activeIndex];

  return (
    <div>
      {/* Desktop Interactive Hub-and-Node Composition */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-12 lg:items-center">
        <div className="relative border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 lg:col-span-7">
          <div className="relative mx-auto aspect-[480/440] w-full max-w-[520px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 480 440"
              fill="none"
              className="h-full w-full"
            >
              {/* Concentric architectural rings */}
              <circle
                cx="240"
                cy="220"
                r="168"
                stroke="#6496AA"
                strokeOpacity="0.28"
                strokeDasharray="3 5"
              />
              <circle
                cx="240"
                cy="220"
                r="88"
                stroke="#1C4834"
                strokeOpacity="0.18"
              />

              {/* Radial connecting lines */}
              {NODE_COORDS.map((coord, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <line
                    key={capabilities[idx].id}
                    x1="240"
                    y1="220"
                    x2={coord.x}
                    y2={coord.y}
                    stroke={isActive ? "#E98238" : "#6496AA"}
                    strokeOpacity={isActive ? 1 : 0.42}
                    strokeWidth={isActive ? 2.2 : 1.1}
                    className="transition-all duration-200"
                  />
                );
              })}

              {/* Central store hub */}
              <circle cx="240" cy="220" r="46" fill="#1C4834" />
              <circle
                cx="240"
                cy="220"
                r="52"
                stroke="#E98238"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <text
                x="240"
                y="214"
                textAnchor="middle"
                fill="#F1E4CA"
                fontSize="10"
                fontFamily="var(--font-mono), monospace"
                letterSpacing="0.08em"
              >
                CENTRAL
              </text>
              <text
                x="240"
                y="231"
                textAnchor="middle"
                fill="#E98238"
                fontSize="11"
                fontWeight="600"
                fontFamily="var(--font-sans), sans-serif"
              >
                YOUR STORE
              </text>
            </svg>

            {/* Accessible interactive node buttons positioned over coordinates */}
            {capabilities.map((cap, idx) => {
              const coord = NODE_COORDS[idx];
              const isActive = idx === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveId(cap.id)}
                  onFocus={() => setActiveId(cap.id)}
                  onClick={() => setActiveId(cap.id)}
                  style={{
                    left: `${(coord.x / 480) * 100}%`,
                    top: `${(coord.y / 440) * 100}%`,
                  }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer border px-3 py-1.5 text-left transition-colors duration-150",
                    isActive
                      ? "z-10 border-[var(--color-orange)] bg-[var(--color-forest)] text-[var(--color-cream)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-main)] text-[var(--text-primary)] hover:border-[var(--color-forest)]",
                  )}
                >
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold">
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isActive
                          ? "text-[var(--color-orange)]"
                          : "text-[var(--color-steel)]",
                      )}
                    >
                      {cap.index}
                    </span>
                    <span>{cap.shortLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Detail & Selector Panel */}
        <div className="flex flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="type-label text-[var(--color-orange)]">
                Job {active.index} of 08
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--color-forest)]">
                <CapabilityIcon id={active.id} />
              </span>
            </div>

            <h3 className="type-section mt-6 text-[var(--text-primary)]">
              {active.name}
            </h3>

            <p className="mt-4 type-body text-[var(--text-muted)]">
              {active.description}
            </p>

            <div className="mt-6 border-l-2 border-[var(--color-orange)] pl-4">
              <p className="type-label text-[var(--color-steel)]">
                Operational Focus
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                {active.metricHint}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
            <p className="type-label text-[var(--text-muted)]">
              Select a responsibility
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {capabilities.map((cap) => {
                const isActive = cap.id === active.id;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(cap.id)}
                    className={cn(
                      "cursor-pointer border px-2 py-2 font-mono text-xs transition-colors duration-150",
                      isActive
                        ? "border-[var(--color-forest)] bg-[var(--color-forest)] text-[var(--color-cream)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-muted)] hover:border-[var(--color-forest)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    {cap.index}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Accessible Grid (All descriptions visible without hover) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {capabilities.map((cap) => (
          <div
            key={cap.id}
            className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-[var(--color-orange)]">
                {cap.index}
              </span>
              <span className="text-[var(--color-forest)]">
                <CapabilityIcon id={cap.id} className="h-4 w-4" />
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
              {cap.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {cap.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
