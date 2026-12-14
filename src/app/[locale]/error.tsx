'use client';

import { Button, Container, EditorialHeading, Section, Text } from '@/components/ui';

export default function LocaleError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Section surface="canvas" spacing="spacious">
      <Container narrow>
        <EditorialHeading as="h1" scale="display-md">
          Une erreur inattendue est survenue.
        </EditorialHeading>
        <Text size="md" tone="secondary" className="mt-4">
          Le chargement de cette page a été interrompu. Vous pouvez réessayer immédiatement.
        </Text>
        <div className="mt-8">
          <Button variant="primary" onClick={() => reset()}>
            Réessayer
          </Button>
        </div>
      </Container>
    </Section>
  );
}
