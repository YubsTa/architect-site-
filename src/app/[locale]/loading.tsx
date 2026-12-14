import { Container, Section } from '@/components/ui';

export default function LocaleLoading() {
  return (
    <Section surface="canvas" spacing="spacious">
      <Container>
        <div
          role="status"
          aria-busy="true"
          aria-label="Chargement en cours"
          className="space-y-8 animate-pulse"
        >
          <div className="h-12 w-2/3 rounded-subtle bg-border-subtle" />
          <div className="h-5 w-1/2 rounded-subtle bg-border-subtle" />
          <div className="aspect-[16/9] w-full rounded-subtle bg-border-subtle" />
        </div>
      </Container>
    </Section>
  );
}
