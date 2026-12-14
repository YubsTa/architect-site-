import { notFound } from 'next/navigation';
import { isRtlLocale, isValidLocale, LOCALES } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { getPublicSiteSettings } from '@/lib/supabase/queries';
import { SiteFooter, SiteHeader } from '@/components/layout';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  if (!isValidLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale;
  const messages = getMessages(locale);
  const settings = await getPublicSiteSettings();
  const dir = isRtlLocale(locale) ? 'rtl' : 'ltr';

  return (
    <div lang={locale} dir={dir} className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        {messages.skipToContent}
      </a>
      <SiteHeader locale={locale} studioName={settings.studioName} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter locale={locale} settings={settings} />
    </div>
  );
}
