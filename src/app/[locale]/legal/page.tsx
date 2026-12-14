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
    path: '/legal',
    title: messages.legal.legalTitle,
    description: messages.legal.legalIntro,
  });
}

export default function LegalPage({ params }: { params: { locale: string } }) {
  if (!isValidLocale(params.locale)) notFound();
  const messages = getMessages(params.locale);

  return (
    <Section surface="canvas" spacing="spacious">
      <Container narrow>
        <EditorialHeading as="h1" scale="display-lg">
          {messages.legal.legalTitle}
        </EditorialHeading>
        <Text size="md" tone="secondary" className="mt-6 max-w-prose">
          {messages.legal.legalIntro}
        </Text>
      </Container>
    </Section>
  );
}
