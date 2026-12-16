import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { OFFICE_LOCATIONS } from "@/content/contact";

export function ContactOfficesSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-6">
            <MotionReveal direction="down">
              <Eyebrow index="03" label="Locations" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Two offices,", "one operating team."]}
              className="type-section text-[var(--text-primary)]"
            />
          </div>
          <MotionReveal direction="up" delay={0.1} className="lg:col-span-6">
            <p className="type-body text-[var(--text-muted)]">
              Pinnacle BD operates between our US business address in
              Cheektowaga, New York and our in-house marketplace operations hub
              in Rajshahi, Bangladesh.
            </p>
          </MotionReveal>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {OFFICE_LOCATIONS.map((office, idx) => (
            <MotionReveal
              key={office.id}
              direction={idx === 0 ? "left" : "right"}
              delay={idx * 0.08}
              className="lg:col-span-6"
            >
              <article
                data-cursor-effect="off"
                className="flex h-full flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6 sm:p-8"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-orange)]">
                      {office.region}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="type-card text-[var(--text-primary)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {office.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {office.note}
                    </p>
                  </div>

                  <dl className="space-y-3 border-t border-[var(--border-subtle)] pt-4 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Address
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--text-primary)]">
                        {office.address}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        Phone
                      </dt>
                      <dd className="mt-1 font-mono text-sm text-[var(--color-forest)]">
                        <a
                          href={office.phoneHref}
                          className="underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
                        >
                          {office.phone}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
                  <a
                    href={office.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-forest)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
                  >
                    <span>Open directions</span>
                    <span aria-hidden="true">-&gt;</span>
                  </a>

                  {office.whatsappHref ? (
                    <a
                      href={office.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[var(--color-forest)] transition-colors hover:text-[var(--color-orange)]"
                    >
                      <span>Message on WhatsApp</span>
                      <span aria-hidden="true">-&gt;</span>
                    </a>
                  ) : null}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
