import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import { getPublicSiteSettings } from '@/lib/supabase/queries';
import {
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
  params: { locale: string };
}): Promise<Metadata> {
  if (!isValidLocale(params.locale)) return {};
  const messages = getMessages(params.locale);
  return buildLocalizedMetadata({
    locale: params.locale,
    path: '/studio',
    title: messages.studio.pageTitle,
    description: messages.studio.pageSubtitle,
  });
}

export default async function StudioPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();

  const locale = params.locale;
  const messages = getMessages(locale);
  const settings = await getPublicSiteSettings();

  return (
    <>
      <Section surface="canvas" spacing="spacious">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <EditorialHeading as="h1" scale="display-xl">
                {messages.studio.pageTitle}
              </EditorialHeading>
              <Text size="lg" tone="secondary" className="mt-6 max-w-prose">
                {messages.studio.pageSubtitle}
              </Text>
              <div className="mt-10 space-y-4 border-t border-border-subtle pt-8">
                <h2 className="font-serif text-display-sm text-ink-primary">
                  {messages.studio.bioTitle}
                </h2>
                <Text size="md" tone="secondary" className="max-w-prose">
                  {settings.architectBio || messages.studio.bioConfigurableNotice}
                </Text>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface">
                <Image
                  src="/images/project-interior.jpg"
                  alt={messages.studio.pageTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section surface="surface" spacing="spacious" bordered>
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EditorialHeading as="h2" scale="display-md">
                {messages.studio.philosophyTitle}
              </EditorialHeading>
            </div>
            <div className="lg:col-span-7">
              <Text size="lg" tone="primary" className="max-w-prose">
                {settings.philosophy || messages.studio.philosophyBody}
              </Text>
            </div>
          </div>

          <Divider className="my-16" />

          <div>
            <EditorialHeading as="h2" scale="display-md">
              {messages.studio.approachTitle}
            </EditorialHeading>

            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
              {messages.studio.approachItems.map((item) => (
                <div key={item.title} className="space-y-3 border-t border-border-subtle pt-6">
                  <h3 className="font-serif text-xl text-ink-primary">{item.title}</h3>
                  <Text size="sm" tone="secondary">
                    {item.body}
                  </Text>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-4">
            <ButtonLink href={`/${locale}/projects`} variant="primary" size="md">
              {messages.studio.ctaProjects}
            </ButtonLink>
            <ButtonLink href={`/${locale}/contact`} variant="outline" size="md">
              {messages.studio.ctaContact}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
