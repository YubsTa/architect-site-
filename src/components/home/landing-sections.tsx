import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HERO_COMPARISON_MEDIA } from '@/data/demo';
import type { Locale } from '@/lib/i18n/config';
import type { Messages } from '@/lib/i18n/messages';
import type { ProcessStep, Project, Service, Testimonial } from '@/types/studio';
import { BeforeAfterSlider } from '@/components/before-after/before-after-slider';
import {
  Badge,
  ButtonLink,
  Container,
  EditorialHeading,
  Section,
  Text,
} from '@/components/ui';

export function HeroSection({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section surface="canvas" spacing="compact" className="pt-8 pb-14 md:pt-12 md:pb-20">
      <Container>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <EditorialHeading as="h1" scale="display-xl" className="max-w-2xl">
              {messages.hero.title}
            </EditorialHeading>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <Text size="md" tone="secondary" className="max-w-lg">
              {messages.hero.subtitle}
            </Text>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <ButtonLink href={`/${locale}/contact`} variant="primary" size="md">
                {messages.hero.primaryCta}
              </ButtonLink>
              <ButtonLink href={`/${locale}/projects`} variant="secondary" size="md">
                {messages.hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          <BeforeAfterSlider
            finishedImage={HERO_COMPARISON_MEDIA.finishedImage}
            sketchImage={HERO_COMPARISON_MEDIA.sketchImage}
            finishedAlt={HERO_COMPARISON_MEDIA.finishedAlt[locale]}
            sketchAlt={HERO_COMPARISON_MEDIA.sketchAlt[locale]}
            finishedLabel={messages.hero.sliderFinishedLabel}
            sketchLabel={messages.hero.sliderSketchLabel}
            ariaLabel={messages.hero.sliderAriaLabel}
            hintText={messages.hero.sliderHint}
            initialPosition={50}
            animateOnMount
            priority
          />
        </div>
      </Container>
    </Section>
  );
}

export function StudioIntroSection({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section surface="surface" spacing="spacious" bordered>
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Text size="caption" tone="secondary" className="uppercase tracking-[0.16em]">
              {messages.home.studioLabel}
            </Text>
            <EditorialHeading as="h2" scale="display-lg" className="mt-3.5">
              {messages.home.studioTitle}
            </EditorialHeading>
            <Text size="lg" tone="secondary" className="mt-5 max-w-prose">
              {messages.home.studioBody}
            </Text>
            <div className="mt-8">
              <ButtonLink href={`/${locale}/studio`} variant="secondary" size="md">
                {messages.home.studioCta}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-[#E6E3DC] bg-canvas">
              <Image
                src="/images/project-courtyard.jpg"
                alt={messages.home.studioTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedProjectsSection({
  locale,
  messages,
  projects,
}: {
  locale: Locale;
  messages: Messages;
  projects: Project[];
}) {
  const featured = projects.filter((p) => p.isPublished && p.isFeatured).slice(0, 6);
  if (featured.length === 0) return null;

  const [leadProject, ...secondaryProjects] = featured;
  const leadCategory =
    messages.projects.categories[leadProject.category] ?? leadProject.category;

  return (
    <Section surface="canvas" spacing="spacious" bordered>
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Text size="caption" tone="secondary" className="uppercase tracking-[0.16em]">
              {messages.home.featuredLabel}
            </Text>
            <EditorialHeading as="h2" scale="display-lg" className="mt-3">
              {messages.home.featuredTitle}
            </EditorialHeading>
          </div>
          <ButtonLink href={`/${locale}/projects`} variant="secondary" size="md">
            {messages.home.featuredAllLink}
          </ButtonLink>
        </div>

        {/* Lead editorial project */}
        <article className="mt-10 border-t border-[#E6E3DC] pt-10">
          <Link
            href={`/${locale}/projects/${leadProject.slug}`}
            className="group grid grid-cols-1 items-center gap-8 focus-visible:outline-offset-4 lg:grid-cols-12 lg:gap-12"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-subtle border border-[#E6E3DC] bg-surface lg:col-span-8">
              {leadProject.coverImage ? (
                <Image
                  src={leadProject.coverImage}
                  alt={leadProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-canvas text-caption text-ink-secondary">
                  {leadProject.title}
                </div>
              )}
            </div>

            <div className="lg:col-span-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Text
                  as="span"
                  size="caption"
                  tone="secondary"
                  className="uppercase tracking-[0.14em]"
                >
                  {leadCategory}
                </Text>
                {leadProject.isDemo && (
                  <Badge tone="neutral">{messages.projects.demoTag}</Badge>
                )}
              </div>

              <div className="mt-3 flex items-start justify-between gap-4">
                <h3 className="font-serif text-display-md text-[#222320] transition-colors duration-200 group-hover:text-[#77766F]">
                  {leadProject.title}
                </h3>
                <ArrowUpRight
                  className="mt-2 h-5 w-5 shrink-0 text-[#77766F] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#222320]"
                  aria-hidden="true"
                />
              </div>

              {(leadProject.location || leadProject.year) && (
                <Text size="sm" tone="secondary" className="mt-2.5">
                  {[leadProject.location, leadProject.year].filter(Boolean).join(' — ')}
                </Text>
              )}

              {leadProject.summary && (
                <Text size="sm" tone="secondary" className="mt-4 leading-relaxed">
                  {leadProject.summary}
                </Text>
              )}
            </div>
          </Link>
        </article>

        {/* Balanced 2-column grid for remaining featured projects */}
        {secondaryProjects.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 border-t border-[#E6E3DC] pt-12 md:grid-cols-2">
            {secondaryProjects.map((project) => {
              const categoryLabel =
                messages.projects.categories[project.category] ?? project.category;
              return (
                <article key={project.id}>
                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="group block focus-visible:outline-offset-4"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-[#E6E3DC] bg-surface">
                      {project.coverImage ? (
                        <Image
                          src={project.coverImage}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-canvas text-caption text-ink-secondary">
                          {project.title}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Text
                            as="span"
                            size="caption"
                            tone="secondary"
                            className="uppercase tracking-[0.14em]"
                          >
                            {categoryLabel}
                          </Text>
                          {project.isDemo && (
                            <Badge tone="neutral">{messages.projects.demoTag}</Badge>
                          )}
                        </div>
                        <h3 className="mt-2 font-serif text-display-sm text-[#222320] transition-colors duration-200 group-hover:text-[#77766F]">
                          {project.title}
                        </h3>
                        {(project.location || project.year) && (
                          <Text size="sm" tone="secondary" className="mt-1.5">
                            {[project.location, project.year].filter(Boolean).join(' — ')}
                          </Text>
                        )}
                      </div>
                      <ArrowUpRight
                        className="mt-1.5 h-4 w-4 shrink-0 text-[#77766F] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#222320]"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}

export function ServicesOverviewSection({
  locale,
  messages,
  services,
}: {
  locale: Locale;
  messages: Messages;
  services: Service[];
}) {
  const publishedServices = services.filter((s) => s.isPublished);
  if (publishedServices.length === 0) return null;

  return (
    <Section surface="surface" spacing="spacious" bordered>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Text size="caption" tone="secondary" className="uppercase tracking-[0.16em]">
              {messages.home.servicesLabel}
            </Text>
            <EditorialHeading as="h2" scale="display-md" className="mt-3">
              {messages.home.servicesTitle}
            </EditorialHeading>
            <div className="mt-8">
              <ButtonLink href={`/${locale}/services`} variant="secondary" size="md">
                {messages.home.servicesAllLink}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#E6E3DC] border-y border-[#E6E3DC]">
              {publishedServices.map((service, index) => (
                <li
                  key={service.id}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 md:py-7"
                >
                  <span className="font-sans text-caption font-medium tabular-nums text-[#B7AA96] sm:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-display-sm text-[#222320] sm:col-span-4">
                    {service.title}
                  </h3>
                  <Text size="sm" tone="secondary" className="sm:col-span-7">
                    {service.description}
                  </Text>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function ProcessSection({
  messages,
  steps,
}: {
  messages: Messages;
  steps: ProcessStep[];
}) {
  return (
    <Section surface="canvas" spacing="spacious" bordered>
      <Container>
        <div className="max-w-2xl">
          <Text size="caption" tone="secondary" className="uppercase tracking-[0.16em]">
            {messages.home.processLabel}
          </Text>
          <EditorialHeading as="h2" scale="display-lg" className="mt-3">
            {messages.home.processTitle}
          </EditorialHeading>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7">
          {steps.map((step) => (
            <li
              key={step.stepNumber}
              className="flex flex-col border-t border-[#D8D5CE] pt-5"
            >
              <span className="font-sans text-caption font-medium tabular-nums text-[#B7AA96]">
                {String(step.stepNumber).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-serif text-xl leading-snug text-[#222320]">
                {step.title}
              </h3>
              <Text size="sm" tone="secondary" className="mt-2.5">
                {step.description}
              </Text>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

export function TestimonialsSection({
  messages,
  testimonials,
}: {
  messages: Messages;
  testimonials: Testimonial[];
}) {
  const published = testimonials.filter((t) => t.isPublished);
  // Per specification: hide section completely when no verified testimonials exist.
  if (published.length === 0) return null;

  return (
    <Section surface="surface" spacing="spacious" bordered>
      <Container>
        <Text size="caption" tone="secondary" className="uppercase tracking-[0.16em]">
          {messages.home.testimonialsLabel}
        </Text>
        <EditorialHeading as="h2" scale="display-md" className="mt-3">
          {messages.home.testimonialsTitle}
        </EditorialHeading>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {published.map((item) => (
            <blockquote
              key={item.id}
              className="border-t border-[#E6E3DC] pt-6"
            >
              <p className="font-serif text-xl leading-relaxed text-[#222320]">
                “{item.quote}”
              </p>
              <footer className="mt-4 font-sans text-body-sm text-[#77766F]">
                {item.authorName}
                {item.projectReference ? ` — ${item.projectReference}` : ''}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function ContactCtaSection({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages;
}) {
  return (
    <Section surface="surface" spacing="default" bordered>
      <Container>
        <div className="rounded-subtle border border-[#E6E3DC] bg-[#F7F6F2] px-6 py-12 text-center sm:px-12 md:py-16">
          <EditorialHeading as="h2" scale="display-lg" className="mx-auto max-w-2xl">
            {messages.home.ctaTitle}
          </EditorialHeading>
          <Text size="md" tone="secondary" className="mx-auto mt-4 max-w-xl">
            {messages.home.ctaSubtitle}
          </Text>
          <div className="mt-8">
            <ButtonLink href={`/${locale}/contact`} variant="primary" size="lg">
              {messages.home.ctaButton}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
