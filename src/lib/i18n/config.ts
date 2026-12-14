export const LOCALES = ['fr', 'en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'fr';

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar';
}

export const LOCALE_LABELS: Record<Locale, string> = {
  fr: 'FR',
  en: 'EN',
  ar: 'AR',
};

export const LOCALE_NAMES: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
};

export interface PhaseOneDictionary {
  skipToContent: string;
  nav: {
    home: string;
    projects: string;
    services: string;
    studio: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
    primaryNavLabel: string;
    languageSwitcherLabel: string;
  };
  footer: {
    navigationTitle: string;
    contactTitle: string;
    legalTitle: string;
    privacy: string;
    legal: string;
    locationPending: string;
    emailPending: string;
    phonePending: string;
    rights: string;
  };
  phaseOnePreview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreProjects: string;
    contactStudio: string;
    paletteTitle: string;
    typographyTitle: string;
    componentsTitle: string;
    demoNotice: string;
  };
  placeholderPage: {
    plannedLabel: string;
    backHome: string;
  };
}

export const DICTIONARIES: Record<Locale, PhaseOneDictionary> = {
  fr: {
    skipToContent: 'Aller au contenu principal',
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      services: 'Services',
      studio: 'Studio',
      contactCta: 'Parlons de votre projet',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      primaryNavLabel: 'Navigation principale',
      languageSwitcherLabel: 'Choisir la langue',
    },
    footer: {
      navigationTitle: 'Navigation',
      contactTitle: 'Contact',
      legalTitle: 'Informations',
      privacy: 'Politique de confidentialité',
      legal: 'Mentions légales',
      locationPending: 'Localisation à configurer (Algérie & international)',
      emailPending: 'Email du studio à configurer',
      phonePending: 'Téléphone / WhatsApp à configurer',
      rights: 'Tous droits réservés.',
    },
    phaseOnePreview: {
      eyebrow: 'Phase 1 — Fondations & système de design',
      title: 'De l’imagination à la réalité.',
      subtitle:
        'Chaque projet commence par une idée. Cette première étape établit l’architecture technique, la palette éditoriale, la typographie et les composants réutilisables du studio.',
      exploreProjects: 'Voir le portfolio',
      contactStudio: 'Parlons de votre projet',
      paletteTitle: 'Palette architecturale',
      typographyTitle: 'Échelle typographique',
      componentsTitle: 'Composants de base',
      demoNotice:
        'Données de démonstration uniquement — aucune information commerciale ou qualification d’architecte n’a été inventée.',
    },
    placeholderPage: {
      plannedLabel: 'Section planifiée dans les prochaines phases',
      backHome: 'Retour à l’accueil',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      projects: 'Projects',
      services: 'Services',
      studio: 'Studio',
      contactCta: 'Discuss your project',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      primaryNavLabel: 'Primary navigation',
      languageSwitcherLabel: 'Select language',
    },
    footer: {
      navigationTitle: 'Navigation',
      contactTitle: 'Contact',
      legalTitle: 'Information',
      privacy: 'Privacy Policy',
      legal: 'Legal Notice',
      locationPending: 'Location to be configured (Algeria & international)',
      emailPending: 'Studio email to be configured',
      phonePending: 'Phone / WhatsApp to be configured',
      rights: 'All rights reserved.',
    },
    phaseOnePreview: {
      eyebrow: 'Phase 1 — Project Setup & Design System',
      title: 'From imagination to reality.',
      subtitle:
        'Every project begins with an idea. This initial phase establishes the technical architecture, editorial palette, typography scale, and reusable interface primitives for the studio.',
      exploreProjects: 'Explore portfolio',
      contactStudio: 'Discuss your project',
      paletteTitle: 'Architectural palette',
      typographyTitle: 'Typography scale',
      componentsTitle: 'Core UI primitives',
      demoNotice:
        'Demonstration data only — no commercial studio credentials, statistics, or client testimonials have been invented.',
    },
    placeholderPage: {
      plannedLabel: 'Scheduled in upcoming phases',
      backHome: 'Back to home',
    },
  },
  ar: {
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    nav: {
      home: 'الرئيسية',
      projects: 'المشاريع',
      services: 'الخدمات',
      studio: 'الاستوديو',
      contactCta: 'تحدث عن مشروعك',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      primaryNavLabel: 'التنقل الرئيسي',
      languageSwitcherLabel: 'اختيار اللغة',
    },
    footer: {
      navigationTitle: 'التنقل',
      contactTitle: 'التواصل',
      legalTitle: 'معلومات',
      privacy: 'سياسة الخصوصية',
      legal: 'الإشعارات القانونية',
      locationPending: 'الموقع قيد الإعداد (الجزائر والدولي)',
      emailPending: 'البريد الإلكتروني قيد الإعداد',
      phonePending: 'الهاتف / واتساب قيد الإعداد',
      rights: 'جميع الحقوق محفوظة.',
    },
    phaseOnePreview: {
      eyebrow: 'المرحلة 1 — التهيئة ونظام التصميم',
      title: 'من الخيال إلى الواقع.',
      subtitle:
        'كل مشروع يبدأ بفكرة. تضع هذه المرحلة الأولى البنية التقنية، لوحة الألوان التحريرية، التدرج الطباعي، والمكونات الأساسية القابلة لإعادة الاستخدام.',
      exploreProjects: 'استكشف المشاريع',
      contactStudio: 'تحدث عن مشروعك',
      paletteTitle: 'لوحة الألوان المعمارية',
      typographyTitle: 'التدرج الطباعي',
      componentsTitle: 'المكونات الأساسية',
      demoNotice:
        'بيانات تجريبية فقط — لم يتم اختلاق أي بيانات مهنية أو مؤهلات أو إحصائيات للمعماري.',
    },
    placeholderPage: {
      plannedLabel: 'مجدول في المراحل القادمة',
      backHome: 'العودة إلى الرئيسية',
    },
  },
};
