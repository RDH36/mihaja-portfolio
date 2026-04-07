import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CldImage } from "@/components/common/CldImage";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { getProjects } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function PortfolioTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const projects = getProjects(locale, { featured: true, limit: 3 });

  const categoryLabels: Record<string, { fr: string; en: string }> = {
    wedding: { fr: "Mariage", en: "Wedding" },
    corporate: { fr: "Corporate", en: "Corporate" },
    private: { fr: "Privé", en: "Private" },
    other: { fr: "Autre", en: "Other" },
  };

  return (
    <Section
      spacing="xl"
      width="wide"
      className="bg-secondary/40 border-y border-border/60"
    >
      <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-forest">
            {t("portfolioEyebrow")}
          </span>
          <h2 className="font-heading mt-4 text-foreground">
            {t("portfolioTitle")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t("portfolioLead")}
          </p>
        </div>
        <Link
          href="/portfolio"
          className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest transition-colors hover:text-forest-light"
        >
          {t("portfolioSeeAll")}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delay={0.1 + idx * 0.15}>
          <Link
            href={`/portfolio/${project.slug}` as "/"}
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
                {categoryLabels[project.category][locale]} ·{" "}
                {project.location.split(",")[0]}
              </span>
              <h3 className="font-heading mt-2 text-2xl leading-tight text-primary-foreground md:text-3xl">
                {project.title}
              </h3>
            </div>
          </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
