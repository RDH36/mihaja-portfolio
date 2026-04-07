"use client";

import { useMemo, useState } from "react";
import { CldImage } from "@/components/common/CldImage";
import { Section } from "@/components/common/Section";
import type { ProjectCategory, ResolvedProject } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type Filter = ProjectCategory | "all";

export function PortfolioGallery({
  projects,
  locale,
  labels,
  categoryLabels,
  emptyLabel,
}: {
  projects: ResolvedProject[];
  locale: Locale;
  labels: { all: string; wedding: string; corporate: string; private: string; other: string };
  categoryLabels: Record<ProjectCategory, string>;
  emptyLabel: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const availableFilters = useMemo<Filter[]>(() => {
    const cats = new Set<ProjectCategory>(projects.map((p) => p.category));
    const ordered: Filter[] = ["all"];
    for (const c of ["wedding", "corporate", "private", "other"] as ProjectCategory[]) {
      if (cats.has(c)) ordered.push(c);
    }
    return ordered;
  }, [projects]);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.category === filter),
    [projects, filter],
  );

  const filterLabel = (f: Filter): string =>
    f === "all" ? labels.all : labels[f];

  return (
    <Section spacing="md" width="wide">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {availableFilters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all",
              filter === f
                ? "border-forest bg-forest text-primary-foreground"
                : "border-border text-muted-foreground hover:border-forest/40 hover:text-foreground",
            )}
          >
            {filterLabel(f)}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <p className="mt-20 text-center text-muted-foreground">{emptyLabel}</p>
      ) : (
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}` as "/"}
              locale={locale}
              className="group relative block overflow-hidden rounded-2xl bg-ink"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <CldImage
                  publicId={project.coverImage}
                  alt={project.title}
                  preset="cover"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground">
                <span className="text-[10px] uppercase tracking-[0.25em] text-primary-foreground/70">
                  {categoryLabels[project.category]} ·{" "}
                  {project.location.split(",")[0]}
                </span>
                <h3 className="font-heading mt-2 text-2xl leading-tight text-primary-foreground md:text-3xl">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}
