import Link from 'next/link';
import type { Locale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import type { SiteSettings } from '@/types/studio';
import { Container, Divider, Text } from '@/components/ui';

export interface SiteFooterProps {
  locale: Locale;
  settings: SiteSettings;
}

export function SiteFooter({ locale, settings }: SiteFooterProps) {
  const dict = getMessages(locale);
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/studio`, label: dict.nav.studio },
    { href: `/${locale}/contact`, label: dict.nav.contactCta },
  ];

  return (
    <footer className="border-t border-[#E6E3DC] bg-[#FFFFFF]">
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href={`/${locale}`}
              className="font-serif text-2xl tracking-[-0.015em] text-[#222320] transition-colors duration-200 hover:text-[#77766F]"
            >
              {settings.studioName}
            </Link>
            <Text size="sm" tone="secondary" className="mt-3.5 max-w-sm">
              {settings.tagline}
            </Text>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-caption font-medium uppercase tracking-[0.14em] text-[#222320]">
              {dict.footer.navigationTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-body-sm text-[#77766F] transition-colors duration-200 hover:text-[#222320]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-caption font-medium uppercase tracking-[0.14em] text-[#222320]">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 font-sans text-body-sm text-[#77766F]">
              <li>{settings.location ?? dict.footer.locationPending}</li>
              <li>
                {settings.email ? (
                  <a
                    href={`mailto:${settings.email}`}
                    className="transition-colors duration-200 hover:text-[#222320]"
                  >
                    {settings.email}
                  </a>
                ) : (
                  dict.footer.emailPending
                )}
              </li>
              <li>
                {settings.whatsapp ? (
                  <span>{settings.whatsapp}</span>
                ) : (
                  dict.footer.phonePending
                )}
              </li>
            </ul>
          </div>
        </div>

        <Divider className="my-9" />

        <div className="flex flex-col gap-3 text-caption text-[#77766F] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {settings.studioName}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={`/${locale}/legal`}
              className="transition-colors duration-200 hover:text-[#222320]"
            >
              {dict.footer.legal}
            </Link>
            <Link
              href={`/${locale}/privacy`}
              className="transition-colors duration-200 hover:text-[#222320]"
            >
              {dict.footer.privacy}
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
