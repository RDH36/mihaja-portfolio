import { projects } from "./projects";
import { services } from "./services";
import { testimonials } from "./testimonials";
import type {
  Locale,
  Project,
  ProjectCategory,
  ResolvedProject,
  ResolvedService,
  ResolvedTestimonial,
  Service,
  ServiceId,
  Testimonial,
} from "./types";

function resolveProject(project: Project, locale: Locale): ResolvedProject {
  return {
    ...project,
    title: project.title[locale],
    shortDescription: project.shortDescription[locale],
    fullDescription: project.fullDescription[locale],
    highlights: project.highlights?.map((h) => h[locale]),
  };
}

function resolveService(service: Service, locale: Locale): ResolvedService {
  return {
    ...service,
    title: service.title[locale],
    tagline: service.tagline[locale],
    description: service.description[locale],
    includes: service.includes.map((i) => i[locale]),
  };
}

function resolveTestimonial(
  testimonial: Testimonial,
  locale: Locale,
): ResolvedTestimonial {
  return {
    ...testimonial,
    role: testimonial.role?.[locale],
    quote: testimonial.quote[locale],
  };
}

export function getProjects(
  locale: Locale,
  options?: { category?: ProjectCategory; featured?: boolean; limit?: number },
): ResolvedProject[] {
  let result = projects;

  if (options?.category) {
    result = result.filter((p) => p.category === options.category);
  }
  if (options?.featured) {
    result = result.filter((p) => p.featured);
  }

  // Sort by date desc (most recent first)
  result = [...result].sort((a, b) => b.date.localeCompare(a.date));

  if (options?.limit) {
    result = result.slice(0, options.limit);
  }

  return result.map((p) => resolveProject(p, locale));
}

export function getProjectBySlug(
  slug: string,
  locale: Locale,
): ResolvedProject | undefined {
  const project = projects.find((p) => p.slug === slug);
  return project ? resolveProject(project, locale) : undefined;
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getProjectNeighbors(
  slug: string,
  locale: Locale,
): { previous?: ResolvedProject; next?: ResolvedProject } {
  const sorted = [...projects].sort((a, b) => b.date.localeCompare(a.date));
  const index = sorted.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  const previous = sorted[index - 1]
    ? resolveProject(sorted[index - 1], locale)
    : undefined;
  const next = sorted[index + 1]
    ? resolveProject(sorted[index + 1], locale)
    : undefined;
  return { previous, next };
}

export function getServices(locale: Locale): ResolvedService[] {
  return services.map((s) => resolveService(s, locale));
}

export function getServiceById(
  id: ServiceId,
  locale: Locale,
): ResolvedService | undefined {
  const service = services.find((s) => s.id === id);
  return service ? resolveService(service, locale) : undefined;
}

export function getTestimonials(
  locale: Locale,
  options?: { limit?: number },
): ResolvedTestimonial[] {
  const result = options?.limit ? testimonials.slice(0, options.limit) : testimonials;
  return result.map((t) => resolveTestimonial(t, locale));
}

export function getProjectCategories(): ProjectCategory[] {
  const set = new Set<ProjectCategory>();
  for (const p of projects) set.add(p.category);
  return Array.from(set);
}

export type {
  Project,
  ProjectCategory,
  ResolvedProject,
  ResolvedService,
  ResolvedTestimonial,
  Service,
  ServiceId,
  Testimonial,
};
