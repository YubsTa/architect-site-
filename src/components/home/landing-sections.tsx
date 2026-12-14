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
    <Section surface="canvas" spacing="compact" className="pt-10 pb-16 md:pt-14 md:pb-24">
      <Container>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <EditorialHeading as="h1" scale="display-xl">
              {messages.hero.title}
            </EditorialHeading>
          </div>
          <div className="lg:col-span-4">
            <Text size="md" tone="secondary" className="max-w-md">
              {messages.hero.subtitle}
            </Text>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ButtonLink href={`/${locale}/contact`} variant="primary" size="md">
                {messages.hero.primaryCta}
              </ButtonLink>
              <ButtonLink href={`/${locale}/projects`} variant="ghost" size="md">
                {messages.hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-14">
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Text size="caption" tone="secondary">
              {messages.home.studioLabel}
            </Text>
            <EditorialHeading as="h2" scale="display-lg" className="mt-4">
              {messages.home.studioTitle}
            </EditorialHeading>
            <Text size="lg" tone="secondary" className="mt-6 max-w-prose">
              {messages.home.studioBody}
            </Text>
            <div className="mt-8">
              <ButtonLink href={`/${locale}/studio`} variant="outline" size="md">
                {messages.home.studioCta}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-border-subtle bg-canvas">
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

  return (
    <Section surface="canvas" spacing="spacious" bordered>
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Text size="caption" tone="secondary">
              {messages.home.featuredLabel}
            </Text>
            <EditorialHeading as="h2" scale="display-lg" className="mt-3">
              {messages.home.featuredTitle}
            </EditorialHeading>
          </div>
          <ButtonLink href={`/${locale}/projects`} variant="ghost" size="md">
            {messages.home.featuredAllLink}
          </ButtonLink>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => {
            const categoryLabel =
              messages.projects.categories[project.category] ?? project.category;
            return (
              <article
                key={project.id}
                className={index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className="group block focus-visible:outline-offset-4"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface ${
                      index === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {project.coverImage ? (
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes={
                          index === 0
                            ? '(max-width: 1024px) 100vw, 66vw'
                            : '(max-width: 1024px) 100vw, 33vw'
                        }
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
                      <div className="flex flex-wrap items-center gap-2">
                        <Text as="span" size="caption" tone="secondary">
                          {categoryLabel}
                        </Text>
                        {project.isDemo && (
                          <Badge tone="neutral">{messages.projects.demoTag}</Badge>
                        )}
                      </div>
                      <h3 className="mt-1.5 font-serif text-display-sm text-ink-primary transition-colors group-hover:text-ink-secondary">
                        {project.title}
                      </h3>
                      {(project.location || project.year) && (
                        <Text size="sm" tone="secondary" className="mt-1">
                          {[project.location, project.year].filter(Boolean).join(' — ')}
                        </Text>
                      )}
                    </div>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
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
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Text size="caption" tone="secondary">
              {messages.home.servicesLabel}
            </Text>
            <EditorialHeading as="h2" scale="display-md" className="mt-3">
              {messages.home.servicesTitle}
            </EditorialHeading>
            <div className="mt-8">
              <ButtonLink href={`/${locale}/services`} variant="outline" size="md">
                {messages.home.servicesAllLink}
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-border-subtle border-y border-border-subtle">
              {publishedServices.map((service) => (
                <li
                  key={service.id}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                >
                  <h3 className="font-serif text-display-sm text-ink-primary sm:col-span-5">
                    {service.title}
                  </h3>
                  <Text size="sm" tone="secondary" className="sm:col-span-7">
                    {service.description}
                  </Text>
                </li>
              ))}
            </ul>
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
          <Text size="caption" tone="secondary">
            {messages.home.processLabel}
          </Text>
          <EditorialHeading as="h2" scale="display-lg" className="mt-3">
            {messages.home.processTitle}
          </EditorialHeading>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <li key={step.stepNumber} className="space-y-3">
              <span className="font-sans text-caption text-ink-secondary">
                {String(step.stepNumber).padStart(2, '0')}
              </span>
              <h3 className="font-serif text-xl text-ink-primary">{step.title}</h3>
              <Text size="sm" tone="secondary">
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
        <Text size="caption" tone="secondary">
          {messages.home.testimonialsLabel}
        </Text>
        <EditorialHeading as="h2" scale="display-md" className="mt-3">
          {messages.home.testimonialsTitle}
        </EditorialHeading>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {published.map((item) => (
            <blockquote
              key={item.id}
              className="border-t border-border-subtle pt-6"
            >
              <p className="font-serif text-xl leading-relaxed text-ink-primary">
                “{item.quote}”
              </p>
              <footer className="mt-4 font-sans text-body-sm text-ink-secondary">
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
    <Section surface="surface" spacing="spacious" bordered>
      <Container narrow className="text-center">
        <EditorialHeading as="h2" scale="display-lg">
          {messages.home.ctaTitle}
        </EditorialHeading>
        <Text size="md" tone="secondary" className="mx-auto mt-5 max-w-xl">
          {messages.home.ctaSubtitle}
        </Text>
        <div className="mt-9">
          <ButtonLink href={`/${locale}/contact`} variant="primary" size="lg">
            {messages.home.ctaButton}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
