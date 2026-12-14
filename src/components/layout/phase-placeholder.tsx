import { DICTIONARIES, type Locale } from '@/lib/i18n/config';
import { Badge, ButtonLink, Container, EditorialHeading, Section, Text } from '@/components/ui';

export interface PhasePlaceholderProps {
  locale: Locale;
  title: string;
  phaseNote: string;
}

export function PhasePlaceholder({
  locale,
  title,
  phaseNote,
}: PhasePlaceholderProps) {
  const dict = DICTIONARIES[locale].placeholderPage;

  return (
    <Section surface="canvas" spacing="spacious">
      <Container narrow>
        <Badge tone="neutral">{dict.plannedLabel}</Badge>
        <EditorialHeading as="h1" scale="display-lg" className="mt-6">
          {title}
        </EditorialHeading>
        <Text size="md" tone="secondary" className="mt-4 max-w-prose">
          {phaseNote}
        </Text>
        <div className="mt-8">
          <ButtonLink href={`/${locale}`} variant="outline" size="md">
            {dict.backHome}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
