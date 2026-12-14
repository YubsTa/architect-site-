import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import { getPublishedServices } from '@/lib/supabase/queries';
import {
  ButtonLink,
  Container,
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
    path: '/services',
    title: messages.services.pageTitle,
    description: messages.services.pageSubtitle,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();

  const locale = params.locale;
  const messages = getMessages(locale);
  const services = await getPublishedServices(locale);

  return (
    <>
      <Section surface="canvas" spacing="spacious">
        <Container>
          <div className="max-w-2xl">
            <EditorialHeading as="h1" scale="display-xl">
              {messages.services.pageTitle}
            </EditorialHeading>
            <Text size="lg" tone="secondary" className="mt-5">
              {messages.services.pageSubtitle}
            </Text>
          </div>

          <ol className="mt-16 divide-y divide-border-subtle border-y border-border-subtle">
            {services.map((service, index) => (
              <li
                key={service.id}
                className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8"
              >
                <span className="font-sans text-caption text-ink-secondary md:col-span-2">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="font-serif text-display-sm text-ink-primary md:col-span-4">
                  {service.title}
                </h2>
                <Text size="md" tone="secondary" className="md:col-span-6">
                  {service.description}
                </Text>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section surface="surface" spacing="default" bordered>
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <EditorialHeading as="h2" scale="display-md">
              {messages.services.ctaTitle}
            </EditorialHeading>
            <ButtonLink href={`/${locale}/contact`} variant="primary" size="lg">
              {messages.services.ctaButton}
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
