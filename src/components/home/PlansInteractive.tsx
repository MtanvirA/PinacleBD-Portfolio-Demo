"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { PlanScaleVisual } from "@/components/illustrations/PlanScaleVisuals";
import { EASE_EDITORIAL } from "@/components/motion/motion-tokens";
import { Button } from "@/components/ui/Button";
import type { PlanTier } from "@/content/home";
import { cn } from "@/lib/utils";

interface PlansInteractiveProps {
  plans: readonly PlanTier[];
}

export function PlansInteractive({ plans }: PlansInteractiveProps) {
  const [selectedId, setSelectedId] = useState<string>("growth");
  const prefersReduced = useReducedMotion();

  return (
    <div data-cursor-effect="off">
      {/* Interactive Plan Selector Strip */}
      <div
        role="tablist"
        aria-label="Select an investment tier"
        className="mb-8 inline-flex flex-wrap gap-2 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5"
      >
        {plans.map((plan) => {
          const isSelected = plan.id === selectedId;
          return (
            <button
              key={plan.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(plan.id)}
              className={cn(
                "relative cursor-pointer rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm",
                isSelected
                  ? "bg-[var(--color-forest)] text-[var(--color-cream)]"
                  : "text-[var(--text-muted)] hover:text-[var(--color-forest)]",
              )}
            >
              <span>{plan.name}</span>
              <span
                className={cn(
                  "ml-2 font-mono text-[11px]",
                  isSelected
                    ? "text-[var(--text-on-dark-accent)]"
                    : "text-[var(--text-accent)]",
                )}
              >
                {plan.productInvestment}
              </span>
            </button>
          );
        })}
      </div>

      {/* Three Plan Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const isSelected = plan.id === selectedId;

          return (
            <article
              key={plan.id}
              onClick={() => setSelectedId(plan.id)}
              className={cn(
                "relative flex cursor-pointer flex-col justify-between rounded-[var(--radius-lg)] border p-7 transition-all duration-300 sm:p-8",
                isSelected
                  ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)] motion-safe:-translate-y-1"
                  : "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--color-forest)]",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="type-subhead">{plan.name}</h3>
                  {isSelected ? (
                    <span className="type-label rounded-[var(--radius-pill)] border border-[var(--color-orange)] px-3 py-0.5 text-[var(--text-on-dark-accent)]">
                      Selected
                    </span>
                  ) : null}
                </div>

                <p
                  className={cn(
                    "mt-2 text-sm",
                    isSelected
                      ? "text-[var(--text-on-dark-muted)]"
                      : "text-[var(--text-muted)]",
                  )}
                >
                  {plan.target}
                </p>

                <div className="mt-5">
                  <PlanScaleVisual planId={plan.id} isSelected={isSelected} />
                </div>

                <div
                  className={cn(
                    "mt-5 border-y py-5",
                    isSelected
                      ? "border-[var(--border-on-dark)]"
                      : "border-[var(--border-subtle)]",
                  )}
                >
                  <p
                    className={cn(
                      "type-label",
                      isSelected
                        ? "text-[var(--text-on-dark-accent)]"
                        : "text-[var(--text-steel)]",
                    )}
                  >
                    Product Investment (Inventory Capital)
                  </p>
                  <p className="type-stat mt-2 text-3xl sm:text-4xl">
                    {plan.productInvestment}
                  </p>
                  <p
                    className={cn(
                      "mt-2 text-xs leading-relaxed",
                      isSelected
                        ? "text-[var(--text-on-dark-muted)]"
                        : "text-[var(--text-muted)]",
                    )}
                  >
                    {plan.investmentNote}
                  </p>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt
                      className={cn(
                        "type-label",
                        isSelected
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      Setup Fee
                    </dt>
                    <dd className="mt-1 font-medium">{plan.setupFee}</dd>
                  </div>
                  <div>
                    <dt
                      className={cn(
                        "type-label",
                        isSelected
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      Profit Split
                    </dt>
                    <dd className="mt-1 font-medium">{plan.profitSplit}</dd>
                  </div>
                </dl>

                <ul
                  className={cn(
                    "mt-6 space-y-2 border-t pt-5 text-sm",
                    isSelected
                      ? "border-[var(--border-on-dark)] text-[var(--text-on-dark-muted)]"
                      : "border-[var(--border-subtle)] text-[var(--text-muted)]",
                  )}
                >
                  {plan.included.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-orange)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <AnimatePresence initial={false}>
                  {isSelected ? (
                    <motion.div
                      initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 rounded-[var(--radius-sm)] border border-[var(--border-on-dark)] bg-[var(--surface-dark-card)] p-3 text-xs leading-relaxed text-[var(--text-on-dark-muted)]">
                        Inventory stays in your name. Setup fee and profit-split
                        terms are confirmed in writing on your consultation call.
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="mt-8">
                <Button
                  href="/contact"
                  variant={isSelected ? "on-dark" : "primary"}
                  withArrow
                  className="w-full"
                >
                  Discuss Your Plan
                </Button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
