"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { CapabilityIcon } from "@/components/illustrations/CapabilityIcons";
import { EASE_EDITORIAL } from "@/components/motion/motion-tokens";
import type { CapabilityItem } from "@/content/home";
import { cn } from "@/lib/utils";

interface CapabilitiesAccordionProps {
  capabilities: readonly CapabilityItem[];
}

const ACTIVE_SURFACE_TONES = [
  "bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--color-forest)]",
  "bg-[var(--bg-dark)] text-[var(--text-on-dark)] border-[var(--color-orange)]",
  "bg-[#E4E7DE] text-[var(--text-primary)] border-[var(--color-sage)]",
  "bg-[#E3EEF1] text-[var(--text-primary)] border-[var(--color-steel)]",
] as const;

export function CapabilitiesAccordion({
  capabilities,
}: CapabilitiesAccordionProps) {
  const [activeId, setActiveId] = useState<string>(capabilities[0].id);
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-3">
      {capabilities.map((cap, idx) => {
        const isOpen = cap.id === activeId;
        const toneIdx = idx % ACTIVE_SURFACE_TONES.length;
        const isDarkSurface = isOpen && toneIdx === 1;
        const panelId = `capability-panel-${cap.id}`;
        const triggerId = `capability-trigger-${cap.id}`;

        return (
          <div
            key={cap.id}
            className={cn(
              "overflow-hidden rounded-[var(--radius-md)] border transition-colors duration-200",
              isOpen
                ? ACTIVE_SURFACE_TONES[toneIdx]
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-strong)]",
            )}
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setActiveId(cap.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-7 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                <span
                  className={cn(
                    "font-mono text-xs font-semibold tabular-nums",
                    isOpen
                      ? "text-[var(--color-orange)]"
                      : "text-[var(--color-steel)]",
                  )}
                >
                  {cap.index}
                </span>
                <span
                  className="text-lg font-semibold tracking-[-0.01em] sm:text-xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {cap.name}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span
                  className={cn(
                    "hidden text-xs font-medium md:inline-block",
                    isDarkSurface
                      ? "text-[var(--text-on-dark-muted)]"
                      : "text-[var(--text-muted)]",
                  )}
                >
                  {cap.metricHint}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border font-mono text-sm transition-transform duration-200",
                    isDarkSurface
                      ? "border-[var(--border-on-dark)] text-[var(--color-cream)]"
                      : "border-[var(--border-subtle)] text-[var(--color-forest)]",
                    isOpen ? "rotate-45 border-[var(--color-orange)] text-[var(--color-orange)]" : "",
                  )}
                >
                  +
                </span>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "grid gap-6 border-t px-5 py-6 sm:px-7 md:grid-cols-12 md:items-center",
                      isDarkSurface
                        ? "border-[var(--border-on-dark)]"
                        : "border-[var(--border-subtle)]",
                    )}
                  >
                    <div className="md:col-span-8">
                      <p
                        className={cn(
                          "type-body max-w-2xl",
                          isDarkSurface
                            ? "text-[var(--text-on-dark)]"
                            : "text-[var(--text-primary)]",
                        )}
                      >
                        {cap.description}
                      </p>
                      <p
                        className={cn(
                          "type-label mt-4",
                          isDarkSurface
                            ? "text-[var(--color-orange)]"
                            : "text-[var(--color-steel)]",
                        )}
                      >
                        Operational Scope · {cap.metricHint}
                      </p>
                    </div>

                    <div className="flex justify-start md:col-span-4 md:justify-end">
                      <div
                        className={cn(
                          "inline-flex h-20 w-24 items-center justify-center rounded-[var(--radius-md)] border",
                          isDarkSurface
                            ? "border-[var(--border-on-dark)] bg-[var(--surface-dark-card)] text-[var(--color-orange)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--color-forest)]",
                        )}
                      >
                        <CapabilityIcon id={cap.id} className="h-9 w-9" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
