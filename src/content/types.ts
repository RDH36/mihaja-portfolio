import type { Locale } from "@/i18n/routing";

export type LocalizedString = {
  fr: string;
  en: string;
};

export type ProjectCategory = "wedding" | "corporate" | "private" | "other";

export type Project = {
  slug: string;
  title: LocalizedString;
  category: ProjectCategory;
  date: string; // ISO YYYY-MM
  location: string;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  coverImage: string; // Cloudinary public_id
  gallery: string[]; // Cloudinary public_ids
  highlights?: LocalizedString[];
  featured?: boolean;
};

export type ServiceId = "coordination" | "organization";

export type Service = {
  id: ServiceId;
  title: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  includes: LocalizedString[];
  icon?: string; // lucide icon name
};

export type Testimonial = {
  id: string;
  name: string;
  role?: LocalizedString;
  quote: LocalizedString;
  projectSlug?: string;
};

/** Resolved versions (after locale resolution) */
export type ResolvedProject = Omit<
  Project,
  "title" | "shortDescription" | "fullDescription" | "highlights"
> & {
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights?: string[];
};

export type ResolvedService = Omit<
  Service,
  "title" | "tagline" | "description" | "includes"
> & {
  title: string;
  tagline: string;
  description: string;
  includes: string[];
};

export type ResolvedTestimonial = Omit<Testimonial, "role" | "quote"> & {
  role?: string;
  quote: string;
};

export type { Locale };
