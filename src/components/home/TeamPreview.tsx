import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM_PREVIEW } from "@/content/home";

export function TeamPreview() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="06"
              eyebrow={TEAM_PREVIEW.eyebrow}
              title={TEAM_PREVIEW.title}
              description={TEAM_PREVIEW.description}
            />
            <IconLink href="/about" label="Meet the full team" />
          </div>
        </Reveal>

        {/* Asymmetric Editorial Photo & Leadership Composition */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="grid gap-6 sm:grid-cols-12 lg:col-span-7">
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-main)] p-3 sm:col-span-5">
              <div className="overflow-hidden">
                <Image
                  src={TEAM_PREVIEW.officePhotos.reception.src}
                  alt={TEAM_PREVIEW.officePhotos.reception.alt}
                  width={TEAM_PREVIEW.officePhotos.reception.width}
                  height={TEAM_PREVIEW.officePhotos.reception.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 24vw"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Rajshahi Operations Office
              </p>
            </div>

            <div className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-main)] p-3 sm:col-span-7">
              <div className="overflow-hidden">
                <Image
                  src={TEAM_PREVIEW.officePhotos.workspace.src}
                  alt={TEAM_PREVIEW.officePhotos.workspace.alt}
                  width={TEAM_PREVIEW.officePhotos.workspace.width}
                  height={TEAM_PREVIEW.officePhotos.workspace.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 34vw"
                  className="aspect-[16/9] w-full object-cover"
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
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border border-[var(--border-strong)] bg-[var(--bg-main)] lg:col-span-5">
            {TEAM_PREVIEW.leaders.map((leader) => (
              <div
                key={leader.name}
                className="flex items-start gap-4 p-5 sm:items-center"
              >
                <Image
                  src={leader.image}
                  alt={leader.alt}
                  width={leader.width}
                  height={leader.height}
                  sizes="72px"
                  className="h-16 w-16 shrink-0 border border-[var(--border-subtle)] object-cover sm:h-18 sm:w-18"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {leader.name}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--color-orange)]">
                      {leader.experience}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[var(--color-forest)]">
                    {leader.role}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {leader.specialization}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
