import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import { getPublicSiteSettings } from '@/lib/supabase/queries';
import { ContactForm } from '@/components/contact/contact-form';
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
    path: '/contact',
    title: messages.contact.pageTitle,
    description: messages.contact.pageSubtitle,
  });
}

export default async function ContactPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) notFound();

  const locale = params.locale;
  const messages = getMessages(locale);
  const settings = await getPublicSiteSettings();

  const whatsappDigits = settings.whatsapp
    ? settings.whatsapp.replace(/[^\d+]/g, '').replace(/^\+/, '')
    : null;

  return (
    <Section surface="canvas" spacing="spacious">
      <Container>
        <div className="max-w-2xl">
          <EditorialHeading as="h1" scale="display-xl">
            {messages.contact.pageTitle}
          </EditorialHeading>
          <Text size="lg" tone="secondary" className="mt-5">
            {messages.contact.pageSubtitle}
          </Text>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm messages={messages} />
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-subtle border border-border-subtle bg-surface p-8">
              <h2 className="font-serif text-display-sm text-ink-primary">
                {messages.contact.directTitle}
              </h2>

              <ul className="mt-8 space-y-6">
                <li className="flex items-start gap-4">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <Text as="div" size="caption" tone="secondary">
                      {messages.contact.whatsappLabel}
                    </Text>
                    {whatsappDigits ? (
                      <a
                        href={`https://wa.me/${whatsappDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block font-sans text-body-sm font-medium text-ink-primary underline-offset-4 hover:underline"
                      >
                        {settings.whatsapp} — {messages.contact.whatsappCta}
                      </a>
                    ) : (
                      <Text size="sm" tone="secondary" className="mt-1">
                        {messages.contact.notConfigured}
                      </Text>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <Text as="div" size="caption" tone="secondary">
                      {messages.contact.emailLabel}
                    </Text>
                    {settings.email ? (
                      <a
                        href={`mailto:${settings.email}`}
                        className="mt-1 inline-block font-sans text-body-sm font-medium text-ink-primary underline-offset-4 hover:underline"
                      >
                        {settings.email}
                      </a>
                    ) : (
                      <Text size="sm" tone="secondary" className="mt-1">
                        {messages.contact.notConfigured}
                      </Text>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-ink-secondary"
                    aria-hidden="true"
                  />
                  <div>
                    <Text as="div" size="caption" tone="secondary">
                      {messages.contact.locationLabel}
                    </Text>
                    <Text size="sm" tone="secondary" className="mt-1">
                      {settings.location || messages.contact.notConfigured}
                    </Text>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
