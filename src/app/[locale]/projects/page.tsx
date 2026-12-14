import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import { getPublishedProjects } from '@/lib/supabase/queries';
import { ProjectGallery } from '@/components/projects/project-gallery';
import { Container, EditorialHeading, Section, Text } from '@/components/ui';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isValidLocale(params.locale)) return {};
  const messages = getMessages(params.locale);
  return buildLocalizedMetadata({
    locale: params.locale,
    path: '/projects',
    title: messages.projects.pageTitle,
    description: messages.projects.pageSubtitle,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();

  const locale = params.locale;
  const messages = getMessages(locale);
  const projects = await getPublishedProjects();

  return (
    <Section surface="canvas" spacing="spacious">
      <Container>
        <div className="max-w-2xl">
          <EditorialHeading as="h1" scale="display-xl">
            {messages.projects.pageTitle}
          </EditorialHeading>
          <Text size="lg" tone="secondary" className="mt-5">
            {messages.projects.pageSubtitle}
          </Text>
        </div>

        <div className="mt-12">
          <ProjectGallery
            locale={locale}
            messages={messages}
            projects={projects}
          />
        </div>
      </Container>
    </Section>
  );
}
