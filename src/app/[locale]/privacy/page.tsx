import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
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
    path: '/privacy',
    title: messages.legal.privacyTitle,
    description: messages.legal.privacyIntro,
  });
}

export default function PrivacyPage({ params }: { params: { locale: string } }) {
  if (!isValidLocale(params.locale)) notFound();
  const messages = getMessages(params.locale);

  return (
    <Section surface="canvas" spacing="spacious">
      <Container narrow>
        <EditorialHeading as="h1" scale="display-lg">
          {messages.legal.privacyTitle}
        </EditorialHeading>
        <Text size="md" tone="secondary" className="mt-6 max-w-prose">
          {messages.legal.privacyIntro}
        </Text>
      </Container>
    </Section>
  );
}
