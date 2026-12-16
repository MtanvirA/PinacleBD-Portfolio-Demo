import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES_FLOW_STEPS } from "@/content/services";

export function OperationsFlowSection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Connected Operations"
          title="How the eight responsibilities connect."
          description="Each function feeds the next inside one continuous operating loop around your store."
        />

        <div
          data-cursor-effect="off"
          className="mt-10 rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--illus-ink)] p-6 text-[var(--color-cream)] sm:p-10"
        >
          {/* Geometric Loop SVG */}
          <div className="mb-8 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[#122620] p-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 880 120"
              fill="none"
              className="h-24 w-full"
            >
              <line x1="70" y1="60" x2="810" y2="60" stroke="#6496AA" strokeOpacity="0.45" strokeWidth="2" />
              <line x1="70" y1="60" x2="810" y2="60" stroke="#E98238" strokeWidth="2" strokeDasharray="8 10" />
              {[70, 316, 562, 810].map((cx, idx) => (
                <g key={cx}>
                  <circle cx={cx} cy="60" r="22" fill="#1C4834" stroke="#E98238" strokeWidth="2" />
                  <text
                    x={cx}
                    y="64"
                    textAnchor="middle"
                    fill="#F1E4CA"
                    fontSize="12"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="600"
                  >
                    0{idx + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_FLOW_STEPS.map((item, idx) => (
              <MotionReveal key={item.step} direction="up" delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border-on-dark)] bg-[var(--surface-dark-card)] p-5">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[var(--text-on-dark-accent)]">
                      {item.step}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-[var(--color-cream)]">
                      {item.label}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[var(--illus-mint)]">
                      {item.connects}
                    </p>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-on-dark-muted)]">
                    {item.detail}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
