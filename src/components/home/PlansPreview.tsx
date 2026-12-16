import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PLANS_PREVIEW } from "@/content/home";
import { cn } from "@/lib/utils";

export function PlansPreview() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                index="07"
                eyebrow="Plans"
                title="Pick the capital. We run the store."
                description="Choose the product investment level that fits your plan. Product investment is capital you own and spend on your inventory — separate from service fees."
              />
            </div>
            <div className="border-l-2 border-[var(--color-orange)] pl-4 lg:col-span-4">
              <p className="type-label text-[var(--color-steel)]">
                Fee Transparency
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                No monthly retainer. One-time setup fee is quoted on your call
                and profit split is agreed before anything is signed.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS_PREVIEW.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                "flex flex-col justify-between border p-7 sm:p-8",
                plan.highlighted
                  ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="type-subhead">{plan.name}</h3>
                  {plan.highlighted ? (
                    <span className="type-label border border-[var(--color-orange)] px-2 py-0.5 text-[var(--color-orange)]">
                      Mid-Scale
                    </span>
                  ) : null}
                </div>

                <p
                  className={cn(
                    "mt-2 text-sm",
                    plan.highlighted
                      ? "text-[var(--text-on-dark-muted)]"
                      : "text-[var(--text-muted)]",
                  )}
                >
                  {plan.target}
                </p>

                <div
                  className={cn(
                    "mt-6 border-y py-5",
                    plan.highlighted
                      ? "border-[var(--border-on-dark)]"
                      : "border-[var(--border-subtle)]",
                  )}
                >
                  <p
                    className={cn(
                      "type-label",
                      plan.highlighted
                        ? "text-[var(--color-orange)]"
                        : "text-[var(--color-steel)]",
                    )}
                  >
                    Product Investment (Inventory Capital)
                  </p>
                  <p className="mt-2 font-mono text-3xl font-semibold tracking-tight sm:text-4xl">
                    {plan.productInvestment}
                  </p>
                  <p
                    className={cn(
                      "mt-2 text-xs leading-relaxed",
                      plan.highlighted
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
                        plan.highlighted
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
                        plan.highlighted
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
                    plan.highlighted
                      ? "border-[var(--border-on-dark)] text-[var(--text-on-dark-muted)]"
                      : "border-[var(--border-subtle)] text-[var(--text-muted)]",
                  )}
                >
                  {plan.included.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 bg-[var(--color-orange)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Button
                  href="/contact"
                  variant={plan.highlighted ? "on-dark" : "primary"}
                  withArrow
                  className="w-full"
                >
                  Discuss Your Plan
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
          Product investment is capital you own, spent on inventory rather than
          fees paid to Pinnacle BD. Setup fees and profit-split terms are
          confirmed in writing before anything is signed.
        </p>
      </Container>
    </Section>
  );
}
