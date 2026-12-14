import { z } from 'zod';

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Minimum 2 characters').max(120),
  email: z.string().trim().email('Invalid email address').max(160),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  location: z.string().trim().min(2, 'Location is required').max(140),
  projectType: z.string().trim().min(2, 'Project type is required').max(80),
  description: z.string().trim().min(10, 'Please provide at least 10 characters').max(4000),
  budget: z.string().trim().max(100).optional().or(z.literal('')),
  areaSqm: z.string().trim().max(40).optional().or(z.literal('')),
  timeline: z.string().trim().max(100).optional().or(z.literal('')),
  consentAccepted: z.literal(true, {
    message: 'Privacy consent is required',
  }),
  website: z.string().max(0).optional(), // Honeypot anti-spam field
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase kebab-case'),
  category: z.enum(['residential', 'villa', 'commercial', 'interior', 'renovation']),
  location: z.string().trim().max(140).nullable().optional(),
  year: z.coerce.number().int().min(1950).max(2100).nullable().optional(),
  areaSqm: z.coerce.number().int().positive().max(100000).nullable().optional(),
  summary: z.string().trim().max(500).default(''),
  description: z.string().trim().max(10000).nullable().optional(),
  coverImage: z.string().trim().max(500).nullable().optional(),
  sketchImage: z.string().trim().max(500).nullable().optional(),
  finalImage: z.string().trim().max(500).nullable().optional(),
  seoTitle: z.string().trim().max(160).nullable().optional(),
  seoDescription: z.string().trim().max(320).nullable().optional(),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().trim().min(10).max(2000),
  imageUrl: z.string().trim().max(500).nullable().optional(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isPublished: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  authorName: z.string().trim().min(2).max(120),
  projectReference: z.string().trim().max(160).nullable().optional(),
  quote: z.string().trim().min(10).max(1500),
  isPublished: z.boolean().default(false),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum([
    'new',
    'to_contact',
    'in_discussion',
    'quote_sent',
    'accepted',
    'declined',
    'archived',
  ]),
  internalNotes: z.string().trim().max(4000).nullable().optional(),
});

export const siteSettingsSchema = z.object({
  studioName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(240),
  architectBio: z.string().trim().max(4000).nullable().optional(),
  philosophy: z.string().trim().max(4000).nullable().optional(),
  email: z.string().trim().email().max(160).nullable().optional().or(z.literal('')),
  whatsapp: z.string().trim().max(40).nullable().optional(),
  location: z.string().trim().max(180).nullable().optional(),
  instagramUrl: z.string().trim().url().max(300).nullable().optional().or(z.literal('')),
  linkedinUrl: z.string().trim().url().max(300).nullable().optional().or(z.literal('')),
  seoTitle: z.string().trim().max(160).nullable().optional(),
  seoDescription: z.string().trim().max(320).nullable().optional(),
});
