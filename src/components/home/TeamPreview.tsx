import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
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

        {/* Overlapping Rounded Photo Composition + Leadership Rows */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-7">
            <div className="grid gap-6 sm:grid-cols-12 sm:items-end">
              <MotionReveal direction="left" clip className="sm:col-span-5">
                <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-3">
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
                  <p className="mt-3 px-1 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Rajshahi Operations Office
                  </p>
                </div>
              </MotionReveal>

              <div className="sm:col-span-7 sm:-ml-6">
                <ParallaxLayer offsetY={16}>
                  <MotionReveal direction="right" delay={0.12} clip>
                    <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-3">
                      <div className="overflow-hidden rounded-[var(--radius-md)]">
                        <Image
                          src={TEAM_PREVIEW.officePhotos.workspace.src}
                          alt={TEAM_PREVIEW.officePhotos.workspace.alt}
                          width={TEAM_PREVIEW.officePhotos.workspace.width}
                          height={TEAM_PREVIEW.officePhotos.workspace.height}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 34vw"
                          className="aspect-[16/9] w-full object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
                        />
                      </div>
                      <div className="mt-4 space-y-1.5 p-2">
                        <p className="type-label text-[var(--color-orange)]">
                          In-House Execution
                        </p>
                        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                          Dedicated specialists handle sourcing, listing
                          precision, supplier coordination, inventory
                          monitoring, and buyer support directly in-house.
                        </p>
                      </div>
                    </div>
                  </MotionReveal>
                </ParallaxLayer>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            {TEAM_PREVIEW.leaders.map((leader, idx) => (
              <MotionReveal
                key={leader.name}
                direction="right"
                delay={idx * 0.08}
              >
                <div className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-4 transition-colors duration-200 hover:border-[var(--color-forest)] sm:items-center sm:p-5">
                  <Image
                    src={leader.image}
                    alt={leader.alt}
                    width={leader.width}
                    height={leader.height}
                    sizes="72px"
                    className="h-16 w-16 shrink-0 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] object-cover sm:h-18 sm:w-18"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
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

        {/* Verified Operations Team Strip (Using remaining supplied portraits) */}
        <MotionReveal direction="up" delay={0.12}>
          <div className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6 sm:p-7">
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
                <div key={member.name} className="flex items-center gap-3.5">
                  <Image
                    src={member.image}
                    alt={member.alt}
                    width={member.width}
                    height={member.height}
                    sizes="56px"
                    className="h-14 w-14 shrink-0 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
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
