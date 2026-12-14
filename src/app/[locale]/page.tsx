import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEMO_PROCESS_BY_LOCALE } from '@/data/demo';
import { isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/messages';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';
import {
  getPublicSiteSettings,
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
} from '@/lib/supabase/queries';
import {
  ContactCtaSection,
  FeaturedProjectsSection,
  HeroSection,
  ProcessSection,
  ServicesOverviewSection,
  StudioIntroSection,
  TestimonialsSection,
} from '@/components/home/landing-sections';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isValidLocale(params.locale)) return {};
  const messages = getMessages(params.locale);
  const settings = await getPublicSiteSettings();
  return buildLocalizedMetadata({
    locale: params.locale,
    path: '',
    title: settings.seoTitle || settings.studioName || messages.meta.defaultTitle,
    description: settings.seoDescription || messages.meta.defaultDescription,
    image: '/images/hero-finished.jpg',
  });
}

export default async function LocaleHomePage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isValidLocale(params.locale)) {
    notFound();
  }

  const locale = params.locale;
  const messages = getMessages(locale);

  const [projects, services, testimonials] = await Promise.all([
    getPublishedProjects(),
    getPublishedServices(locale),
    getPublishedTestimonials(),
  ]);

  const processSteps = DEMO_PROCESS_BY_LOCALE[locale];

  return (
    <>
      <HeroSection locale={locale} messages={messages} />
      <StudioIntroSection locale={locale} messages={messages} />
      <FeaturedProjectsSection
        locale={locale}
        messages={messages}
        projects={projects}
      />
      <ServicesOverviewSection
        locale={locale}
        messages={messages}
        services={services}
      />
      <ProcessSection messages={messages} steps={processSteps} />
      <TestimonialsSection messages={messages} testimonials={testimonials} />
      <ContactCtaSection locale={locale} messages={messages} />
    </>
  );
}
