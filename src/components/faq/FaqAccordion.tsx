"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { EASE_EDITORIAL } from "@/components/motion/motion-tokens";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: readonly FaqItem[];
  idPrefix?: string;
  defaultOpenId?: string | null;
}

export function FaqAccordion({
  items,
  idPrefix = "faq",
  defaultOpenId,
}: FaqAccordionProps) {
  const initialId =
    defaultOpenId !== undefined ? defaultOpenId : (items[0]?.id ?? null);
  const [openId, setOpenId] = useState<string | null>(initialId);
  const prefersReduced = useReducedMotion();

  return (
    <div data-cursor-effect="off" className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const triggerId = `${idPrefix}-trigger-${item.id}`;
        const panelId = `${idPrefix}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "overflow-hidden rounded-[var(--radius-md)] border transition-colors duration-200",
              isOpen
                ? "border-[var(--color-forest)] bg-[var(--bg-main)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--border-strong)]",
            )}
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-[var(--color-orange)]">
                  0{idx + 1}
                </span>
                <span
                  className="text-base font-semibold text-[var(--text-primary)] sm:text-lg"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.question}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border font-mono text-sm transition-transform duration-200",
                  isOpen
                    ? "rotate-45 border-[var(--color-orange)] text-[var(--color-orange)]"
                    : "border-[var(--border-subtle)] text-[var(--color-forest)]",
                )}
              >
                +
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    prefersReduced ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    prefersReduced ? undefined : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 border-t border-[var(--border-subtle)] px-5 py-4 sm:px-6 sm:py-5">
                    <p className="type-body max-w-2xl text-[var(--text-muted)]">
                      {item.answer}
                    </p>
                    {item.relatedLink ? (
                      <div>
                        <Link
                          href={item.relatedLink.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-forest)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
                        >
                          <span>{item.relatedLink.label}</span>
                          <span aria-hidden="true">-&gt;</span>
                        </Link>
                      </div>
                    ) : null}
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
