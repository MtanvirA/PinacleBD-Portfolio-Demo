import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { IconLink } from "@/components/ui/IconLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_MARKETPLACES } from "@/content/services";
import { cn } from "@/lib/utils";

const PANEL_TONES = [
  "bg-[var(--bg-main)] text-[var(--text-primary)] border-[var(--border-strong)]",
  "bg-[#E6EFEA] text-[var(--text-primary)] border-[var(--illus-teal)]",
  "bg-[var(--bg-dark)] text-[var(--text-on-dark)] border-[var(--color-forest)]",
  "bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-strong)]",
] as const;

export function MarketplaceOverview() {
  return (
    <Section id="marketplaces" tone="paper" bordered>
      <Container>
        <SectionHeading
          index="02"
          eyebrow="Four Platforms In-House"
          title="Marketplaces we build and operate."
          description="Each platform demands a different balance of capital, approval patience, and operational focus. We operate all four directly in-house."
        />

        <div data-cursor-effect="off" className="mt-12 space-y-6">
          {SERVICES_MARKETPLACES.map((item, idx) => {
            const isDark = idx === 2;
            const imageLeft = idx % 2 === 1;

            return (
              <MotionReveal
                key={item.id}
                direction={imageLeft ? "right" : "left"}
                delay={idx * 0.06}
              >
                <article
                  id={item.id}
                  className={cn(
                    "group grid gap-8 rounded-[var(--radius-xl)] border p-6 transition-colors duration-200 sm:p-8 lg:grid-cols-12 lg:items-center",
                    PANEL_TONES[idx],
                  )}
                >
                  <div
                    className={cn(
                      "lg:col-span-5",
                      imageLeft ? "lg:order-1" : "lg:order-2",
                    )}
                  >
                    <div
                      className={cn(
                        "overflow-hidden rounded-[var(--radius-lg)] border p-2",
                        isDark
                          ? "border-[var(--border-on-dark)] bg-[var(--illus-ink)]"
                          : "border-[var(--border-subtle)] bg-[#FAF6EE]",
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        width={960}
                        height={640}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div
                    className={cn(
                      "space-y-5 lg:col-span-7",
                      imageLeft ? "lg:order-2" : "lg:order-1",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "type-label",
                          isDark
                            ? "text-[var(--text-on-dark-accent)]"
                            : "text-[var(--text-steel)]",
                        )}
                      >
                        {item.index} · {item.suitedTo}
                      </span>
                      <span
                        className={cn(
                          "rounded-[var(--radius-pill)] border px-3 py-1 font-mono text-[11px]",
                          isDark
                            ? "border-[var(--border-on-dark)] text-[var(--illus-mint)]"
                            : "border-[var(--border-subtle)] text-[var(--text-muted)]",
                        )}
                      >
                        {item.capitalNote}
                      </span>
                    </div>

                    <h3 className="type-section">{item.name}</h3>

                    <p
                      className={cn(
                        "type-body max-w-2xl",
                        isDark
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {item.description}
                    </p>

                    <dl
                      className={cn(
                        "grid gap-4 border-y py-4 text-xs sm:grid-cols-2",
                        isDark
                          ? "border-[var(--border-on-dark)]"
                          : "border-[var(--border-subtle)]",
                      )}
                    >
                      <div>
                        <dt
                          className={cn(
                            "type-label",
                            isDark
                              ? "text-[var(--text-on-dark-muted)]"
                              : "text-[var(--text-steel)]",
                          )}
                        >
                          What decides it
                        </dt>
                        <dd className="mt-1 text-sm font-medium">
                          {item.decidingFactor}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className={cn(
                            "type-label",
                            isDark
                              ? "text-[var(--text-on-dark-muted)]"
                              : "text-[var(--text-steel)]",
                          )}
                        >
                          What we run
                        </dt>
                        <dd className="mt-1 text-sm font-medium">
                          {item.whatWeRun}
                        </dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap items-center gap-6">
                      <IconLink
                        href="/contact"
                        label={`Discuss ${item.name}`}
                        tone={isDark ? "dark" : "light"}
                      />
                      <IconLink
                        href="/process"
                        label="See how we launch"
                        tone={isDark ? "dark" : "light"}
                      />
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
