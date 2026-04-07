import { ArrowLeft, ArrowRight } from "lucide-react";
import { CldImage } from "@/components/common/CldImage";
import type { ResolvedProject } from "@/content";
import { Link } from "@/i18n/navigation";

export function ProjectNav({
  previous,
  next,
  prevLabel,
  nextLabel,
}: {
  previous?: ResolvedProject;
  next?: ResolvedProject;
  prevLabel: string;
  nextLabel: string;
}) {
  if (!previous && !next) return null;

  return (
    <section className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto grid max-w-7xl md:grid-cols-2">
        {previous ? (
          <Link
            href={`/portfolio/${previous.slug}` as "/"}
            className="group relative flex min-h-[220px] items-center gap-6 overflow-hidden border-b border-border/60 p-10 md:border-b-0 md:border-r"
          >
            <div className="absolute inset-0 opacity-20">
              <CldImage
                publicId={previous.coverImage}
                alt=""
                preset="cover"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-secondary/70" />
            </div>
            <div className="relative flex-1">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-forest">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                {prevLabel}
              </span>
              <h3 className="font-heading mt-3 text-2xl text-foreground md:text-3xl">
                {previous.title}
              </h3>
            </div>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}

        {next ? (
          <Link
            href={`/portfolio/${next.slug}` as "/"}
            className="group relative flex min-h-[220px] items-center gap-6 overflow-hidden p-10 text-right"
          >
            <div className="absolute inset-0 opacity-20">
              <CldImage
                publicId={next.coverImage}
                alt=""
                preset="cover"
                fill
                className="object-cover"
                sizes="50vw"
              />
              <div className="absolute inset-0 bg-secondary/70" />
            </div>
            <div className="relative flex-1">
              <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-forest">
                {nextLabel}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
              <h3 className="font-heading mt-3 text-2xl text-foreground md:text-3xl">
                {next.title}
              </h3>
            </div>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
      </div>
    </section>
  );
}
