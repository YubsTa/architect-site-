'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import {
  LOCALE_LABELS,
  LOCALE_NAMES,
  LOCALES,
  type Locale,
} from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { cn } from '@/lib/utils/cn';
import { ButtonLink, Container } from '@/components/ui';

export interface SiteHeaderProps {
  locale: Locale;
  studioName: string;
}

export function SiteHeader({ locale, studioName }: SiteHeaderProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dict = getMessages(locale);

  const navItems = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/projects`, label: dict.nav.projects, exact: false },
    { href: `/${locale}/services`, label: dict.nav.services, exact: false },
    { href: `/${locale}/studio`, label: dict.nav.studio, exact: false },
  ];

  const isActive = (href: string, exact: boolean) => {
    if (!pathname) return false;
    if (exact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getLocalizedPath = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 0 && (LOCALES as readonly string[]).includes(segments[0])) {
      segments[0] = targetLocale;
      return `/${segments.join('/')}`;
    }
    return `/${targetLocale}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b border-[#E6E3DC] bg-[#F7F6F2] transition-shadow duration-200 ease-architectural',
        isScrolled && !isMobileMenuOpen ? 'shadow-header' : 'shadow-none'
      )}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <Link
            href={`/${locale}`}
            className="font-serif text-xl tracking-[-0.015em] text-[#222320] transition-colors duration-200 hover:text-[#77766F]"
          >
            {studioName}
          </Link>

          <nav
            aria-label={dict.nav.primaryNavLabel}
            className="hidden items-center gap-9 lg:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative py-1 font-sans text-body-sm transition-colors duration-200',
                    active
                      ? 'font-medium text-[#222320]'
                      : 'text-[#77766F] hover:text-[#222320]'
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#222320]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <div
              role="group"
              aria-label={dict.nav.languageSwitcherLabel}
              className="flex items-center gap-1.5 text-caption"
            >
              {LOCALES.map((loc, index) => (
                <span key={loc} className="inline-flex items-center gap-1.5">
                  <Link
                    href={getLocalizedPath(loc)}
                    lang={loc}
                    aria-label={LOCALE_NAMES[loc]}
                    aria-current={loc === locale ? 'true' : undefined}
                    className={cn(
                      'px-1 py-0.5 transition-colors duration-200',
                      loc === locale
                        ? 'font-semibold text-[#222320]'
                        : 'text-[#77766F] hover:text-[#222320]'
                    )}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                  {index < LOCALES.length - 1 && (
                    <span aria-hidden="true" className="text-[#D8D5CE]">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            <ButtonLink href={`/${locale}/contact`} variant="primary" size="sm">
              {dict.nav.contactCta}
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-subtle border border-[#D8D5CE] bg-[#F7F6F2] text-[#222320] transition-colors duration-200 hover:bg-[#EFECE5] hover:border-[#B7AA96] lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#E6E3DC] bg-[#F7F6F2] lg:hidden"
          >
            <Container className="py-6">
              <nav aria-label={dict.nav.primaryNavLabel} className="flex flex-col divide-y divide-[#E6E3DC]">
                {navItems.map((item) => {
                  const active = isActive(item.href, item.exact);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'py-3.5 font-serif text-xl transition-colors duration-200',
                        active
                          ? 'text-[#222320]'
                          : 'text-[#77766F] hover:text-[#222320]'
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-6 flex flex-col gap-5 border-t border-[#E6E3DC] pt-6">
                <div
                  role="group"
                  aria-label={dict.nav.languageSwitcherLabel}
                  className="flex items-center gap-4 text-body-sm"
                >
                  {LOCALES.map((loc) => (
                    <Link
                      key={loc}
                      href={getLocalizedPath(loc)}
                      lang={loc}
                      aria-current={loc === locale ? 'true' : undefined}
                      className={cn(
                        'py-1 transition-colors duration-200',
                        loc === locale
                          ? 'border-b border-[#222320] font-medium text-[#222320]'
                          : 'text-[#77766F] hover:text-[#222320]'
                      )}
                    >
                      {LOCALE_NAMES[loc]}
                    </Link>
                  ))}
                </div>

                <ButtonLink
                  href={`/${locale}/contact`}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  {dict.nav.contactCta}
                </ButtonLink>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
