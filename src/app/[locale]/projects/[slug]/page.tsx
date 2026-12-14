import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import {
  getPublishedProjectBySlug,
  getPublishedProjects,
} from '@/lib/supabase/queries';
import { BeforeAfterSlider } from '@/components/before-after/before-after-slider';
import {
  Badge,
  ButtonLink,
  Container,
  Divider,
  EditorialHeading,
  Section,
  Text,
} from '@/components/ui';

export async function generateMetadata({
  params,
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  if (!isValidLocale(params.locale)) return {};
  const project = await getPublishedProjectBySlug(params.slug);
  if (!project) return {};

  return buildLocalizedMetadata({
    locale: params.locale,
    path: `/projects/${project.slug}`,
    title: project.seoTitle || project.title,
    description: project.seoDescription || project.summary,
    image: project.coverImage,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { locale: string; slug: string };
}) {
  if (!isValidLocale(params.locale)) notFound();

  const locale = params.locale;
  const messages = getMessages(locale);
  const allProjects = await getPublishedProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === params.slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = allProjects[currentIndex];
  const previousProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  const galleryItems = (project.media ?? []).filter((m) => m.mediaType === 'gallery');
  const planItems = (project.media ?? []).filter((m) => m.mediaType === 'plan');
  const renderItems = (project.media ?? []).filter((m) => m.mediaType === 'render_3d');

  const categoryLabel =
    messages.projects.categories[project.category] ?? project.category;

  const metadataRows = [
    { label: messages.projects.metaCategory, value: categoryLabel },
    project.location
      ? { label: messages.projects.metaLocation, value: project.location }
      : null,
    project.year
      ? { label: messages.projects.metaYear, value: String(project.year) }
      : null,
    project.areaSqm
      ? {
          label: messages.projects.metaArea,
          value: `${project.areaSqm} ${messages.projects.sqmUnit}`,
        }
      : null,
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  return (
    <>
      <Section surface="canvas" spacing="compact" className="pt-10 pb-16 md:pt-14 md:pb-24">
        <Container>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 font-sans text-body-sm text-ink-secondary transition-colors hover:text-ink-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{messages.projects.backToPortfolio}</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {project.isDemo && (
                <div className="mb-4">
                  <Badge tone="accent">{messages.projects.demoTag}</Badge>
                </div>
              )}
              <EditorialHeading as="h1" scale="display-xl">
                {project.title}
              </EditorialHeading>
              <Text size="lg" tone="secondary" className="mt-5 max-w-prose">
                {project.summary}
              </Text>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-border-subtle pt-6 lg:col-span-4 lg:border-t-0 lg:pt-0">
              {metadataRows.map((item) => (
                <div key={item.label}>
                  <dt className="font-sans text-caption text-ink-secondary">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-sans text-body-sm font-medium text-ink-primary">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {project.coverImage && (
            <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          )}

          {project.description && (
            <div className="mt-14 max-w-prose">
              <Text size="lg" tone="primary" className="leading-relaxed">
                {project.description}
              </Text>
            </div>
          )}
        </Container>
      </Section>

      {/* Before / After Comparison (only when both finalImage and sketchImage exist) */}
      {project.finalImage && project.sketchImage && (
        <Section surface="surface" spacing="default" bordered>
          <Container>
            <EditorialHeading as="h2" scale="display-md">
              {messages.projects.beforeAfterTitle}
            </EditorialHeading>
            <div className="mt-8">
              <BeforeAfterSlider
                finishedImage={project.finalImage}
                sketchImage={project.sketchImage}
                finishedAlt={`${project.title} — ${messages.hero.sliderFinishedLabel}`}
                sketchAlt={`${project.title} — ${messages.hero.sliderSketchLabel}`}
                finishedLabel={messages.hero.sliderFinishedLabel}
                sketchLabel={messages.hero.sliderSketchLabel}
                ariaLabel={messages.hero.sliderAriaLabel}
                hintText={messages.hero.sliderHint}
                animateOnMount={false}
              />
            </div>
          </Container>
        </Section>
      )}

      {/* Image Gallery */}
      {galleryItems.length > 0 && (
        <Section surface="canvas" spacing="default" bordered>
          <Container>
            <EditorialHeading as="h2" scale="display-md">
              {messages.projects.galleryTitle}
            </EditorialHeading>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {galleryItems.map((media) => (
                <figure key={media.id} className="space-y-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface">
                    <Image
                      src={media.url}
                      alt={media.alt || project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {media.caption && (
                    <figcaption className="font-sans text-caption text-ink-secondary">
                      {media.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Architectural Plans */}
      {planItems.length > 0 && (
        <Section surface="surface" spacing="default" bordered>
          <Container>
            <EditorialHeading as="h2" scale="display-md">
              {messages.projects.plansTitle}
            </EditorialHeading>
            <div className="mt-8 space-y-8">
              {planItems.map((plan) => (
                <figure key={plan.id} className="space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-subtle border border-border-subtle bg-canvas p-4">
                    <Image
                      src={plan.url}
                      alt={plan.alt || messages.projects.plansTitle}
                      fill
                      sizes="(max-width: 1280px) 100vw, 1280px"
                      className="object-contain p-4"
                    />
                  </div>
                  {plan.caption && (
                    <figcaption className="font-sans text-caption text-ink-secondary">
                      {plan.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* 3D Visualizations */}
      {renderItems.length > 0 && (
        <Section surface="canvas" spacing="default" bordered>
          <Container>
            <EditorialHeading as="h2" scale="display-md">
              {messages.projects.rendersTitle}
            </EditorialHeading>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {renderItems.map((render) => (
                <figure key={render.id} className="space-y-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface">
                    <Image
                      src={render.url}
                      alt={render.alt || messages.projects.rendersTitle}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {render.caption && (
                    <figcaption className="font-sans text-caption text-ink-secondary">
                      {render.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Previous & Next Project Navigation + Contact CTA */}
      <Section surface="surface" spacing="default" bordered>
        <Container>
          {(previousProject || nextProject) && (
            <>
              <nav
                aria-label="Project pagination"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2"
              >
                <div>
                  {previousProject && (
                    <Link
                      href={`/${locale}/projects/${previousProject.slug}`}
                      className="group inline-flex flex-col gap-1"
                    >
                      <span className="inline-flex items-center gap-2 font-sans text-caption text-ink-secondary">
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        {messages.projects.previousProject}
                      </span>
                      <span className="font-serif text-2xl text-ink-primary transition-colors group-hover:text-ink-secondary">
                        {previousProject.title}
                      </span>
                    </Link>
                  )}
                </div>

                <div className="sm:text-end">
                  {nextProject && (
                    <Link
                      href={`/${locale}/projects/${nextProject.slug}`}
                      className="group inline-flex flex-col gap-1 sm:items-end"
                    >
                      <span className="inline-flex items-center gap-2 font-sans text-caption text-ink-secondary">
                        {messages.projects.nextProject}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-2xl text-ink-primary transition-colors group-hover:text-ink-secondary">
                        {nextProject.title}
                      </span>
                    </Link>
                  )}
                </div>
              </nav>
              <Divider className="my-14" />
            </>
          )}

          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <EditorialHeading as="h2" scale="display-md">
              {messages.projects.projectCtaTitle}
            </EditorialHeading>
            <ButtonLink href={`/${locale}/contact`} variant="primary" size="lg">
              {messages.projects.projectCtaButton}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
