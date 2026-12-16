"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { FaqCompanionVisual } from "@/components/illustrations/FaqCompanionVisual";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { EASE_EDITORIAL } from "@/components/motion/motion-tokens";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HOMEPAGE_FAQS } from "@/content/home";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOMEPAGE_FAQS[0].id);
  const prefersReduced = useReducedMotion();

  return (
    <Section tone="paper" bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <MotionReveal direction="down">
              <Eyebrow index="08" label="Questions" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Questions worth", "asking."]}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.1}>
              <p className="type-body text-[var(--text-muted)]">
                The six questions we are asked most often. If yours is not here,
                ask it directly on your consultation call before you commit to
                anything.
              </p>
            </MotionReveal>
            <MotionReveal direction="left" delay={0.16} className="pt-2">
              <FaqCompanionVisual />
            </MotionReveal>
          </div>

          <div data-cursor-effect="off" className="space-y-3 lg:col-span-8">
            {HOMEPAGE_FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              const triggerId = `faq-trigger-${item.id}`;
              const panelId = `faq-panel-${item.id}`;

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
                        <div className="border-t border-[var(--border-subtle)] px-5 py-4 sm:px-6 sm:py-5">
                          <p className="type-body max-w-2xl text-[var(--text-muted)]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
