import { DEFAULT_LOCALE } from '@/lib/i18n/config';
import { ButtonLink, Container, EditorialHeading, Section, Text } from '@/components/ui';

export default function NotFound() {
  return (
    <Section surface="canvas" spacing="spacious" className="min-h-screen flex items-center">
      <Container narrow>
        <Text size="caption" tone="secondary">
          404
        </Text>
        <EditorialHeading as="h1" scale="display-lg" className="mt-4">
          Page introuvable.
        </EditorialHeading>
        <Text size="md" tone="secondary" className="mt-4 max-w-prose">
          La page que vous recherchez n’existe pas ou a été déplacée.
        </Text>
        <div className="mt-8">
          <ButtonLink href={`/${DEFAULT_LOCALE}`} variant="primary">
            Retour à l’accueil
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
