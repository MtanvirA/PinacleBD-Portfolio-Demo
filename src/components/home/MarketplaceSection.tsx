import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MarketplaceIllustration } from "@/components/illustrations/MarketplaceIllustrations";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MARKETPLACES } from "@/content/home";
import { cn } from "@/lib/utils";

const PANEL_LAYOUT = [
  "lg:col-span-7 bg-[var(--bg-main)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--color-forest)]",
  "lg:col-span-5 bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--color-forest)]",
  "lg:col-span-5 bg-[var(--bg-dark)] text-[var(--text-on-dark)] border-[var(--border-on-dark)] hover:border-[var(--color-orange)]",
  "lg:col-span-7 bg-[var(--bg-main)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--color-forest)]",
] as const;

export function MarketplaceSection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="02"
              eyebrow="Marketplace Ecosystem"
              title="Four marketplaces. One operator."
              description="Each platform answers the same operational questions, so you can see which channel fits your capital and timeline. We operate all four in-house."
            />
            <IconLink href="/services" label="Compare marketplace services" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {MARKETPLACES.map((item, idx) => {
            const isDark = idx === 2;
            return (
              <article
                key={item.id}
                className={cn(
                  "group flex flex-col justify-between border p-7 transition-colors duration-200 sm:p-8 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-0.5",
                  PANEL_LAYOUT[idx],
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className={cn(
                          "type-label",
                          isDark
                            ? "text-[var(--color-orange)]"
                            : "text-[var(--color-steel)]",
                        )}
                      >
                        0{idx + 1} · {item.suitedTo}
                      </p>
                      <h3 className="type-subhead mt-2">{item.name}</h3>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "mt-6 border p-4",
                      isDark
                        ? "border-[var(--border-on-dark)] bg-[var(--surface-dark-card)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]",
                    )}
                  >
                    <MarketplaceIllustration id={item.id} />
                  </div>

                  <p
                    className={cn(
                      "mt-5 text-sm leading-relaxed",
                      isDark
                        ? "text-[var(--text-on-dark-muted)]"
                        : "text-[var(--text-muted)]",
                    )}
                  >
                    {item.summary}
                  </p>
                </div>

                <div
                  className={cn(
                    "mt-6 border-t pt-4",
                    isDark
                      ? "border-[var(--border-on-dark)]"
                      : "border-[var(--border-subtle)]",
                  )}
                >
                  <dl className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt
                        className={cn(
                          "type-label",
                          isDark
                            ? "text-[var(--text-on-dark-muted)]"
                            : "text-[var(--text-muted)]",
                        )}
                      >
                        What decides it
                      </dt>
                      <dd className="mt-1 font-medium">{item.decidingFactor}</dd>
                    </div>
                    <div>
                      <dt
                        className={cn(
                          "type-label",
                          isDark
                            ? "text-[var(--text-on-dark-muted)]"
                            : "text-[var(--text-muted)]",
                        )}
                      >
                        What we run
                      </dt>
                      <dd className="mt-1 font-medium">{item.whatWeRun}</dd>
                    </div>
                  </dl>

                  <div className="mt-5">
                    <IconLink
                      href={item.href}
                      label={item.ctaLabel}
                      tone={isDark ? "dark" : "light"}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
