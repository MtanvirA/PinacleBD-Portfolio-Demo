import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import { TEAM_PREVIEW } from "@/content/home";

export function TeamPreview() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <MotionReveal direction="down">
              <Eyebrow index="06" label={TEAM_PREVIEW.eyebrow} />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Specialists for every part", "of the process."]}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.1}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                {TEAM_PREVIEW.description}
              </p>
            </MotionReveal>
          </div>
          <IconLink href="/about" label="Meet the full team" />
        </div>

        {/* Stable Responsive CSS Grid (Zero Negative Margin Collisions) */}
        <div
          data-cursor-effect="off"
          className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Left 7 Columns: Reception + Operations Workspace */}
          <div className="grid min-w-0 gap-6 sm:grid-cols-12 lg:col-span-7">
            <MotionReveal direction="left" clip className="min-w-0 sm:col-span-5">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-3">
                <div className="overflow-hidden rounded-[var(--radius-md)]">
                  <Image
                    src={TEAM_PREVIEW.officePhotos.reception.src}
                    alt={TEAM_PREVIEW.officePhotos.reception.alt}
                    width={TEAM_PREVIEW.officePhotos.reception.width}
                    height={TEAM_PREVIEW.officePhotos.reception.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 24vw"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 px-1 pb-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-forest)]">
                  Rajshahi Operations Office
                </p>
              </div>
            </MotionReveal>

            <MotionReveal
              direction="up"
              delay={0.08}
              clip
              className="min-w-0 sm:col-span-7"
            >
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-3">
                <div className="overflow-hidden rounded-[var(--radius-md)]">
                  <Image
                    src={TEAM_PREVIEW.officePhotos.workspace.src}
                    alt={TEAM_PREVIEW.officePhotos.workspace.alt}
                    width={TEAM_PREVIEW.officePhotos.workspace.width}
                    height={TEAM_PREVIEW.officePhotos.workspace.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 34vw"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 space-y-2 p-2">
                  <p className="type-label text-[var(--color-orange)]">
                    In-House Execution
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    Dedicated specialists handle sourcing, listing precision,
                    supplier coordination, inventory monitoring, and buyer
                    support directly in-house.
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right 5 Columns: Verified Leadership Stack */}
          <div className="grid min-w-0 gap-4 lg:col-span-5">
            {TEAM_PREVIEW.leaders.map((leader, idx) => (
              <MotionReveal
                key={leader.name}
                direction="right"
                delay={idx * 0.08}
                className="min-w-0"
              >
                <div className="flex h-full items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-4 transition-colors duration-200 hover:border-[var(--color-forest)] sm:p-5">
                  <Image
                    src={leader.image}
                    alt={leader.alt}
                    width={leader.width}
                    height={leader.height}
                    sizes="72px"
                    className="h-16 w-16 shrink-0 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] object-cover sm:h-[72px] sm:w-[72px]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {leader.name}
                      </h3>
                      <span className="rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-orange)]">
                        {leader.experience}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[var(--color-forest)]">
                      {leader.role}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {leader.specialization}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        {/* Verified Operations Team Strip (4 Uniform Columns on Desktop) */}
        <MotionReveal direction="up" delay={0.12}>
          <div
            data-cursor-effect="off"
            className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <p className="type-label text-[var(--color-forest)]">
                Operations Specialists
              </p>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Daily store execution &amp; quality control
              </span>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM_PREVIEW.operationsTeam.map((member) => (
                <div
                  key={member.name}
                  className="flex min-w-0 items-center gap-3.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3"
                >
                  <Image
                    src={member.image}
                    alt={member.alt}
                    width={member.width}
                    height={member.height}
                    sizes="56px"
                    className="h-14 w-14 shrink-0 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {member.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-[var(--text-muted)]">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
