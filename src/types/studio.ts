export type ProjectCategory =
  | 'residential'
  | 'villa'
  | 'commercial'
  | 'interior'
  | 'renovation';

export type ProjectMediaType = 'gallery' | 'plan' | 'render_3d';

export interface ProjectMedia {
  id: string;
  projectId: string;
  mediaType: ProjectMediaType;
  url: string;
  alt: string;
  caption?: string | null;
  sortOrder: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string | null;
  year: number | null;
  areaSqm: number | null;
  summary: string;
  description: string | null;
  coverImage: string | null;
  sketchImage: string | null;
  finalImage: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  isDemo?: boolean;
  createdAt?: string;
  updatedAt?: string;
  media?: ProjectMedia[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  projectReference?: string | null;
  quote: string;
  isPublished: boolean;
}

export type InquiryStatus =
  | 'new'
  | 'to_contact'
  | 'in_discussion'
  | 'quote_sent'
  | 'accepted'
  | 'declined'
  | 'archived';

export interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  location: string;
  projectType: string;
  description: string;
  budget: string | null;
  areaSqm: string | null;
  timeline: string | null;
  attachmentUrls: string[];
  status: InquiryStatus;
  internalNotes: string | null;
  createdAt: string;
}

export interface SiteSettings {
  id?: string;
  studioName: string;
  tagline: string;
  architectBio: string | null;
  philosophy: string | null;
  email: string | null;
  whatsapp: string | null;
  location: string | null;
  instagramUrl: string | null;
  linkedinUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}
