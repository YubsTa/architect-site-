import type { Locale } from '@/lib/i18n/config';
import type {
  ProcessStep,
  Project,
  Service,
  SiteSettings,
  Testimonial,
} from '@/types/studio';

export const HERO_COMPARISON_MEDIA = {
  finishedImage: '/images/hero-finished.jpg',
  sketchImage: '/images/hero-sketch.jpg',
  finishedAlt: {
    fr: 'Photographie architecturale d’une villa minimaliste en pierre claire et travertin — concept de démonstration',
    en: 'Architectural photograph of a minimalist limestone and travertine villa — demonstration concept',
    ar: 'صورة معمارية لفيلا معاصرة من الحجر الجيري والترافرتين — مفهوم تجريبي',
  },
  sketchAlt: {
    fr: 'Dessin architectural à main levée de la même villa minimaliste sur papier calque — concept de démonstration',
    en: 'Hand-drawn architectural ink and graphite sketch of the same minimalist villa — demonstration concept',
    ar: 'رسم معماري يدوي بالحبر والرصاص لنفس الفيلا المعاصرة — مفهوم تجريبي',
  },
} as const;

export const DEMO_SITE_SETTINGS: SiteSettings = {
  studioName: process.env.NEXT_PUBLIC_STUDIO_NAME || 'Architecture Studio',
  tagline: 'De l’imagination à la réalité.',
  architectBio: null,
  philosophy: null,
  email: null,
  whatsapp: null,
  location: null,
  instagramUrl: null,
  linkedinUrl: null,
  seoTitle: null,
  seoDescription: null,
};

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'demo-villa-horizon',
    title: 'Villa Horizon',
    slug: 'villa-horizon',
    category: 'villa',
    location: 'Côte méditerranéenne (Concept)',
    year: 2025,
    areaSqm: 340,
    summary:
      'Étude conceptuelle d’une villa contemporaine en pierre claire et béton brut, ouverte sur un bassin réfléchissant et un jardin d’oliviers.',
    description:
      'Ce concept de démonstration explore l’équilibre entre des débords de toiture horizontaux généreux, la pierre calcaire locale et de larges baies vitrées en retrait. Le plan privilégie la ventilation naturelle traversante et une transition douce entre le séjour et la terrasse.',
    coverImage: '/images/hero-finished.jpg',
    sketchImage: '/images/hero-sketch.jpg',
    finalImage: '/images/hero-finished.jpg',
    isFeatured: true,
    isPublished: true,
    isDemo: true,
    media: [
      {
        id: 'media-1',
        projectId: 'demo-villa-horizon',
        mediaType: 'gallery',
        url: '/images/hero-finished.jpg',
        alt: 'Façade principale de la Villa Horizon face au bassin',
        caption: 'Façade sud et terrasse en travertin (concept de démonstration)',
        sortOrder: 1,
      },
      {
        id: 'media-2',
        projectId: 'demo-villa-horizon',
        mediaType: 'gallery',
        url: '/images/project-interior.jpg',
        alt: 'Salon minimaliste baigné de lumière zénithale',
        caption: 'Espace de réception et lumière naturelle zénithale',
        sortOrder: 2,
      },
      {
        id: 'media-3',
        projectId: 'demo-villa-horizon',
        mediaType: 'plan',
        url: '/images/plan-villa-horizon.svg',
        alt: 'Plan schématique conceptuel de la Villa Horizon',
        caption: 'Organisation fonctionnelle — plan schématique de démonstration',
        sortOrder: 1,
      },
      {
        id: 'media-4',
        projectId: 'demo-villa-horizon',
        mediaType: 'render_3d',
        url: '/images/project-courtyard.jpg',
        alt: 'Étude 3D du patio et des brise-soleil en bois',
        caption: 'Étude d’ambiances lumineuses et de matérialité',
        sortOrder: 1,
      },
    ],
  },
  {
    id: 'demo-maison-cour',
    title: 'Maison sur Cour',
    slug: 'maison-sur-cour',
    category: 'residential',
    location: 'Alger (Concept)',
    year: 2025,
    areaSqm: 260,
    summary:
      'Résidence familiale articulée autour d’un patio planté, filtrant la lumière par des volets repliables en chêne naturel.',
    description:
      'Pensée comme une réinterprétation sobre de la maison à patio méditerranéenne, cette étude met en scène des murs en enduit minéral chaud, des sols en travertin continu et des menuiseries bois qui modulent l’ensoleillement au fil de la journée.',
    coverImage: '/images/project-courtyard.jpg',
    sketchImage: null,
    finalImage: null,
    isFeatured: true,
    isPublished: true,
    isDemo: true,
    media: [
      {
        id: 'media-5',
        projectId: 'demo-maison-cour',
        mediaType: 'gallery',
        url: '/images/project-courtyard.jpg',
        alt: 'Seuil entre le salon et la cour plantée d’un olivier',
        caption: 'Menuiseries repliables en chêne et patio intérieur',
        sortOrder: 1,
      },
      {
        id: 'media-6',
        projectId: 'demo-maison-cour',
        mediaType: 'gallery',
        url: '/images/project-interior.jpg',
        alt: 'Vue intérieure sur le mobilier minéral et les enduits à la chaux',
        caption: 'Harmonie des enduits minéraux et du travertin',
        sortOrder: 2,
      },
    ],
  },
  {
    id: 'demo-galerie-lumiere',
    title: 'Galerie & Espace Intérieur',
    slug: 'galerie-espace-interieur',
    category: 'interior',
    location: 'Oran (Concept)',
    year: 2024,
    areaSqm: 185,
    summary:
      'Aménagement intérieur minimaliste centré sur un puits de lumière zénithal, un bloc de travertin monolithique et des enduits à la chaux.',
    description:
      'Cette étude d’architecture intérieure privilégie le silence visuel : rangements intégrés dans l’épaisseur des murs, palette minérale restreinte et éclairage naturel sculptant les volumes.',
    coverImage: '/images/project-interior.jpg',
    sketchImage: null,
    finalImage: null,
    isFeatured: true,
    isPublished: true,
    isDemo: true,
    media: [
      {
        id: 'media-7',
        projectId: 'demo-galerie-lumiere',
        mediaType: 'gallery',
        url: '/images/project-interior.jpg',
        alt: 'Espace séjour minimaliste éclairé par un puits de lumière',
        caption: 'Puits de lumière et table basse monolithique en travertin',
        sortOrder: 1,
      },
    ],
  },
];

export const DEMO_SERVICES_BY_LOCALE: Record<Locale, Service[]> = {
  fr: [
    {
      id: 'srv-architecture',
      slug: 'architecture',
      title: 'Architecture',
      description:
        'Conception de maisons individuelles, villas et bâtiments contemporains adaptés au terrain, au climat et au programme.',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'srv-interior',
      slug: 'design-interieur',
      title: 'Design intérieur',
      description:
        'Organisation des volumes, choix des matériaux, lumière naturelle et mobilier sur mesure pour des espaces durables.',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'srv-technical',
      slug: 'plans-etudes-techniques',
      title: 'Plans et études techniques',
      description:
        'Élaboration des plans, coupes, façades et dossiers techniques détaillés nécessaires à la réalisation du projet.',
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'srv-3d',
      slug: 'visualisation-3d',
      title: 'Visualisation 3D',
      description:
        'Images réalistes permettant de valider les proportions, les matériaux et les ambiances lumineuses avant le chantier.',
      sortOrder: 4,
      isPublished: true,
    },
    {
      id: 'srv-renovation',
      slug: 'renovation',
      title: 'Rénovation',
      description:
        'Restructuration et extension d’espaces existants avec une approche respectueuse de la structure et des usages actuels.',
      sortOrder: 5,
      isPublished: true,
    },
  ],
  en: [
    {
      id: 'srv-architecture',
      slug: 'architecture',
      title: 'Architecture',
      description:
        'Design of single-family homes, villas, and contemporary buildings shaped by site topography, daylight, and climate.',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'srv-interior',
      slug: 'interior-design',
      title: 'Interior Design',
      description:
        'Spatial composition, material curation, natural lighting, and bespoke millwork for calm, enduring interiors.',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'srv-technical',
      slug: 'technical-drawings',
      title: 'Technical Drawings',
      description:
        'Detailed architectural plans, sections, elevations, and technical packages prepared for accurate execution.',
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'srv-3d',
      slug: '3d-visualization',
      title: '3D Visualization',
      description:
        'Photorealistic architectural renderings to validate proportions, textures, and lighting prior to construction.',
      sortOrder: 4,
      isPublished: true,
    },
    {
      id: 'srv-renovation',
      slug: 'renovation',
      title: 'Renovation',
      description:
        'Thoughtful restructuring and extension of existing properties honoring structural clarity and modern living.',
      sortOrder: 5,
      isPublished: true,
    },
  ],
  ar: [
    {
      id: 'srv-architecture',
      slug: 'architecture',
      title: 'العمارة',
      description:
        'تصميم المنازل الفردية والفيلات والمباني المعاصرة بما يتلاءم مع الأرض والمناخ والبرنامج الوظيفي.',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'srv-interior',
      slug: 'interior-design',
      title: 'التصميم الداخلي',
      description:
        'توزيع الفضاءات واختيار المواد والضوء الطبيعي والأثاث المفصّل لبيئات هادئة ومستدامة.',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'srv-technical',
      slug: 'technical-drawings',
      title: 'المخططات والدراسات التقنية',
      description:
        'إعداد المخططات والمقاطع والواجهات والملفات التقنية الدقيقة اللازمة لتنفيذ المشروع.',
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: 'srv-3d',
      slug: '3d-visualization',
      title: 'التصور ثلاثي الأبعاد',
      description:
        'صور واقعية تتيح التحقق من النسب والمواد وأجواء الإضاءة قبل انطلاق الأشغال.',
      sortOrder: 4,
      isPublished: true,
    },
    {
      id: 'srv-renovation',
      slug: 'renovation',
      title: 'التجديد والتوسعة',
      description:
        'إعادة تهيئة وتوسعة المباني القائمة بأسلوب يحترم البنية الأصلية ويلبي الاحتياجات المعاصرة.',
      sortOrder: 5,
      isPublished: true,
    },
  ],
};

export const DEMO_PROCESS_BY_LOCALE: Record<Locale, ProcessStep[]> = {
  fr: [
    {
      stepNumber: 1,
      title: 'Découverte des besoins',
      description: 'Échange initial sur vos usages, vos priorités architecturales et le cadre du projet.',
    },
    {
      stepNumber: 2,
      title: 'Étude du terrain et du programme',
      description: 'Analyse des contraintes du site, de l’orientation, de la réglementation et des surfaces.',
    },
    {
      stepNumber: 3,
      title: 'Conception architecturale',
      description: 'Esquisses, volumétries et organisation spatiale traduisant l’identité du lieu.',
    },
    {
      stepNumber: 4,
      title: 'Plans et visualisations',
      description: 'Développement des plans techniques et des rendus 3D pour valider chaque détail.',
    },
    {
      stepNumber: 5,
      title: 'Accompagnement selon la mission',
      description: 'Suivi et coordination définis selon l’étendue de la mission confiée au studio.',
    },
  ],
  en: [
    {
      stepNumber: 1,
      title: 'Discovery & Brief',
      description: 'Initial conversation about your lifestyle, architectural priorities, and project scope.',
    },
    {
      stepNumber: 2,
      title: 'Site & Program Analysis',
      description: 'Evaluation of site constraints, solar orientation, regulations, and spatial requirements.',
    },
    {
      stepNumber: 3,
      title: 'Architectural Concept',
      description: 'Hand sketches, massing studies, and spatial organization tailored to the site.',
    },
    {
      stepNumber: 4,
      title: 'Technical Plans & 3D',
      description: 'Detailed architectural drawings and realistic 3D visuals to confirm every detail.',
    },
    {
      stepNumber: 5,
      title: 'Scoped Follow-through',
      description: 'Guidance and coordination aligned with the exact mission entrusted to the studio.',
    },
  ],
  ar: [
    {
      stepNumber: 1,
      title: 'استكشاف الاحتياجات',
      description: 'لقاء أولي لفهم أسلوب الاستخدام والأولويات المعمارية وإطار المشروع.',
    },
    {
      stepNumber: 2,
      title: 'دراسة الموقع والبرنامج',
      description: 'تحليل معطيات الأرض والتوجيه الشمسي والتنظيم العمراني والمساحات المطلوبة.',
    },
    {
      stepNumber: 3,
      title: 'التصميم المعماري',
      description: 'رسومات أولية ودراسة الكتل وتوزيع الفضاءات بما يعكس هوية المكان.',
    },
    {
      stepNumber: 4,
      title: 'المخططات والتصور ثلاثي الأبعاد',
      description: 'تطوير المخططات التقنية والصور الواقعية لاعتماد كل تفصيل قبل التنفيذ.',
    },
    {
      stepNumber: 5,
      title: 'المرافقة حسب المهمة',
      description: 'متابعة وتنسيق وفق نطاق المهمة المتفق عليها مع الاستوديو.',
    },
  ],
};

export const DEMO_SERVICES: Service[] = DEMO_SERVICES_BY_LOCALE.fr;
export const DEMO_PROCESS_STEPS: ProcessStep[] = DEMO_PROCESS_BY_LOCALE.fr;

/**
 * Intentionally empty until verified, authorized client testimonials are added via CMS.
 */
export const DEMO_TESTIMONIALS: Testimonial[] = [];
