import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ABOUT_HERO,
  CLIENT_PROMISES,
  COMPANY_STORY,
  CORE_VALUES,
  LEADERSHIP_TEAM,
  MISSION_VISION,
  OFFICE_MEDIA,
  OPERATIONS_TEAM,
} from "@/content/about";
import { siteConfig } from "@/lib/site-config";

export function AboutHero() {
  return (
    <Section tone="cream" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-[var(--text-muted)]">
              <Link href="/" className="hover:text-[var(--color-forest)]">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[var(--color-forest)]">About</span>
            </nav>

            <MotionReveal direction="down">
              <Eyebrow index="01" label={ABOUT_HERO.eyebrow} />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={ABOUT_HERO.headline}
              className="type-page text-[var(--text-primary)]"
            />

            <MotionReveal direction="up" delay={0.14}>
              <p className="type-body max-w-xl text-[var(--text-muted)]">
                {ABOUT_HERO.intro}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-primary)]">
                {ABOUT_HERO.supporting}
              </p>
            </MotionReveal>

            <MotionReveal direction="up" delay={0.2}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button href="/contact" variant="primary" size="lg" withArrow>
                  Book a Consultation
                </Button>
                <Button href="/services" variant="secondary" size="lg">
                  Explore Services
                </Button>
              </div>
            </MotionReveal>
          </div>

          <div data-cursor-effect="off" className="lg:col-span-6">
            <ParallaxLayer offsetY={14}>
              <MotionReveal direction="right" clip>
                <div className="rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--illus-ink)] p-4 text-[var(--color-cream)] sm:p-5">
                  <div className="flex items-center justify-between px-1 pb-3">
                    <span className="type-label text-[var(--text-on-dark-accent)]">
                      In-House Operations
                    </span>
                    <span className="font-mono text-[11px] text-[var(--illus-mint)]">
                      Amazon · Walmart · eBay · TikTok Shop
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)]">
                    <Image
                      src={OFFICE_MEDIA.workspace.src}
                      alt={OFFICE_MEDIA.workspace.alt}
                      width={OFFICE_MEDIA.workspace.width}
                      height={OFFICE_MEDIA.workspace.height}
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 px-1 text-xs text-[var(--text-on-dark-muted)]">
                    Pinnacle BD operations team collaborating across marketplace management, product research, and daily store execution.
                  </p>
                </div>
              </MotionReveal>
            </ParallaxLayer>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function CompanyStorySection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <MotionReveal direction="down">
              <Eyebrow index="02" label="Our Story" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Built around the work", "most owners get stuck on."]}
              className="type-section text-[var(--text-primary)]"
            />
          </div>

          <div data-cursor-effect="off" className="space-y-6 lg:col-span-8">
            {COMPANY_STORY.map((beat, idx) => (
              <MotionReveal
                key={beat.index}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 0.08}
              >
                <article className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6 sm:grid-cols-12 sm:p-8">
                  <div className="sm:col-span-4">
                    <span className="font-mono text-xs font-semibold text-[var(--text-accent)]">
                      {beat.index}
                    </span>
                    <p className="type-label mt-1 text-[var(--text-steel)]">
                      {beat.eyebrow}
                    </p>
                  </div>
                  <div className="space-y-2.5 sm:col-span-8">
                    <h3 className="type-subhead text-[var(--text-primary)]">
                      {beat.title}
                    </h3>
                    <p className="type-body text-[var(--text-muted)]">
                      {beat.body}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function MissionVisionSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <SectionHeading
          index="03"
          eyebrow="What Drives Us"
          title="Mission and vision."
        />

        <div data-cursor-effect="off" className="mt-10 grid gap-6 lg:grid-cols-12">
          <MotionReveal direction="left" className="lg:col-span-6">
            <article className="flex h-full flex-col justify-between rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-8 sm:p-10">
              <div>
                <Eyebrow label={MISSION_VISION.mission.eyebrow} />
                <h3 className="type-section mt-5 text-[var(--text-primary)]">
                  {MISSION_VISION.mission.headline}
                </h3>
              </div>
              <p className="type-body mt-6 border-t border-[var(--border-subtle)] pt-6 text-[var(--text-muted)]">
                {MISSION_VISION.mission.body}
              </p>
            </article>
          </MotionReveal>

          <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
            <article className="flex h-full flex-col justify-between rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--bg-dark)] p-8 text-[var(--text-on-dark)] sm:p-10">
              <div>
                <Eyebrow label={MISSION_VISION.vision.eyebrow} tone="dark" />
                <h3 className="type-section mt-5 text-[var(--text-on-dark)]">
                  {MISSION_VISION.vision.headline}
                </h3>
              </div>
              <p className="type-body mt-6 border-t border-[var(--border-on-dark)] pt-6 text-[var(--text-on-dark-muted)]">
                {MISSION_VISION.vision.body}
              </p>
            </article>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}

export function CoreCommitmentsSection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* 4 Core Values */}
          <div data-cursor-effect="off" className="lg:col-span-6">
            <SectionHeading
              index="04"
              eyebrow="Core Values"
              title="Four principles that shape how we work."
            />

            <div className="mt-8 space-y-4">
              {CORE_VALUES.map((val, idx) => (
                <MotionReveal key={val.index} direction="left" delay={idx * 0.06}>
                  <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-[var(--text-accent)]">
                        {val.index}
                      </span>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {val.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {val.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* 5 Client Promises */}
          <div data-cursor-effect="off" className="lg:col-span-6">
            <SectionHeading
              index="05"
              eyebrow="Our Promise"
              title="Five commitments to every client."
            />

            <ol className="mt-8 divide-y divide-[var(--border-subtle)] rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)]">
              {CLIENT_PROMISES.map((promise, idx) => (
                <li key={promise.index}>
                  <MotionReveal direction="right" delay={idx * 0.05}>
                    <div className="flex gap-4 p-5 sm:p-6">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-forest)] font-mono text-xs font-semibold text-[var(--text-on-dark-accent)]">
                        {promise.index}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)]">
                          {promise.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                          {promise.description}
                        </p>
                      </div>
                    </div>
                  </MotionReveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function TeamDirectorySection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <SectionHeading
          index="06"
          eyebrow="Leadership & Specialists"
          title="The people behind every store."
          description="Leadership and operations specialists verified from Pinnacle BD's company records."
        />

        {/* Leadership Grid */}
        <div
          data-cursor-effect="off"
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {LEADERSHIP_TEAM.map((leader, idx) => (
            <MotionReveal key={leader.name} direction="up" delay={idx * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5">
                <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)]">
                  <Image
                    src={leader.image}
                    alt={leader.alt}
                    width={leader.width}
                    height={leader.height}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="type-subhead text-[var(--text-primary)]">
                        {leader.name}
                      </h3>
                      <span className="rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-accent)]">
                        {leader.experience}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[var(--color-forest)]">
                      {leader.role}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {leader.specialization}
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>

        {/* Operations Specialists */}
        <div data-cursor-effect="off" className="mt-12">
          <p className="type-label text-[var(--text-steel)]">
            Operations Team
          </p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {OPERATIONS_TEAM.map((member, idx) => (
              <MotionReveal
                key={member.name}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 0.06}
              >
                <article className="flex h-full min-w-0 items-start gap-5 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-6">
                  <Image
                    src={member.image}
                    alt={member.alt}
                    width={member.width}
                    height={member.height}
                    sizes="96px"
                    className="h-20 w-20 shrink-0 rounded-[var(--radius-md)] border border-[var(--border-subtle)] object-cover sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {member.name}
                    </h3>
                    <p className="type-label mt-0.5 text-[var(--text-accent)]">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {member.description}
                    </p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function OfficeShowcaseSection() {
  return (
    <Section tone="paper" bordered>
      <Container>
        <SectionHeading
          index="07"
          eyebrow="Offices & Environment"
          title="Operating across the United States and Bangladesh."
        />

        <div
          data-cursor-effect="off"
          className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch"
        >
          <MotionReveal direction="left" clip className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-3">
              <div className="overflow-hidden rounded-[var(--radius-md)]">
                <Image
                  src={OFFICE_MEDIA.reception.src}
                  alt={OFFICE_MEDIA.reception.alt}
                  width={OFFICE_MEDIA.reception.width}
                  height={OFFICE_MEDIA.reception.height}
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <p className="mt-3 px-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-forest)]">
                Rajshahi Office Reception
              </p>
            </div>
          </MotionReveal>

          <div className="flex flex-col justify-between gap-6 lg:col-span-8">
            <MotionReveal direction="right" clip>
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-3">
                <div className="overflow-hidden rounded-[var(--radius-md)]">
                  <Image
                    src={OFFICE_MEDIA.workspace.src}
                    alt={OFFICE_MEDIA.workspace.alt}
                    width={OFFICE_MEDIA.workspace.width}
                    height={OFFICE_MEDIA.workspace.height}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            </MotionReveal>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6">
                <p className="type-label text-[var(--text-accent)]">
                  United States Office
                </p>
                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.contact.usAddress}
                </p>
                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                  {siteConfig.contact.usPhone}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6">
                <p className="type-label text-[var(--text-accent)]">
                  Bangladesh Office
                </p>
                <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                  {siteConfig.contact.bdAddress}
                </p>
                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                  {siteConfig.contact.bdPhone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
