import { ArrowLeft } from "lucide-react";
import { CldImage } from "@/components/common/CldImage";
import type { ResolvedProject } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export function ProjectHero({
  project,
  backLabel,
  categoryLabel,
  locale,
}: {
  project: ResolvedProject;
  backLabel: string;
  categoryLabel: string;
  locale: Locale;
}) {
  void locale;
  const formattedDate = new Date(`${project.date}-01`).toLocaleDateString(
    locale,
    { month: "long", year: "numeric" },
  );

  return (
    <section className="relative flex min-h-[85vh] items-end overflow-hidden">
      <div className="absolute inset-0">
        <CldImage
          publicId={project.coverImage}
          alt={project.title}
          preset="hero"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/40 to-ink/85" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 text-primary-foreground md:px-10 md:pb-24">
        {/* Back link */}
        <Link
          href="/portfolio"
          className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-primary-foreground/80 transition-colors hover:text-primary-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          {backLabel}
        </Link>

        {/* Meta */}
        <div className="mt-12 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-primary-foreground/70">
          <span>{categoryLabel}</span>
          <span className="h-px w-6 bg-primary-foreground/40" />
          <span>{project.location}</span>
          <span className="h-px w-6 bg-primary-foreground/40" />
          <span className="capitalize">{formattedDate}</span>
        </div>

        {/* Title */}
        <h1 className="font-heading mt-6 max-w-4xl text-balance text-primary-foreground">
          {project.title}
        </h1>
      </div>
    </section>
  );
}
