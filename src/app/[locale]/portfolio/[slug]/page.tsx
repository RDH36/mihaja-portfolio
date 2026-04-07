import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CldImage } from "@/components/common/CldImage";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { ProjectHero } from "@/components/portfolio/ProjectHero";
import { ProjectNav } from "@/components/portfolio/ProjectNav";
import {
  getProjectBySlug,
  getProjectNeighbors,
  getProjectSlugs,
} from "@/content";
import type { ProjectCategory } from "@/content";
import { placeholderImages } from "@/lib/cloudinary";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  const slugs = getProjectSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) return {};

  const t = await getTranslations({ locale, namespace: "Portfolio" });
  return {
    title: `${t("detailMetaTitlePrefix")} ${project.title}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug, locale);
  if (!project) notFound();

  const neighbors = getProjectNeighbors(slug, locale);
  const t = await getTranslations({ locale, namespace: "Portfolio" });

  const categoryLabels: Record<ProjectCategory, string> = {
    wedding: t("filterWedding"),
    corporate: t("filterCorporate"),
    private: t("filterPrivate"),
    other: t("filterOther"),
  };

  return (
    <main className="flex flex-col">
      <ProjectHero
        project={project}
        backLabel={t("detailBack")}
        categoryLabel={categoryLabels[project.category]}
        locale={locale}
      />

      {/* Description */}
      <section className="mx-auto w-full max-w-3xl px-6 py-16 md:py-20">
        <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
          {project.fullDescription}
        </p>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-16">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-border" />
              <span className="text-xs uppercase tracking-[0.3em] text-forest">
                {t("detailHighlights")}
              </span>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-xl border border-border/60 bg-card p-6 text-center"
                >
                  <span className="font-heading text-lg italic text-foreground">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Gallery */}
      <ProjectGallery
        images={project.gallery}
        title={project.title}
        label={t("detailGallery")}
      />

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <CldImage
            publicId={placeholderImages.forest}
            alt=""
            preset="hero"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/75 to-ink/85" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 py-32 text-center text-primary-foreground md:py-40">
          <h2 className="font-heading text-primary-foreground">
            {t("detailCtaTitle")}
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
            {t("detailCtaLead")}
          </p>
          <div className="mt-12">
            <WhatsAppButton
              locale={locale}
              variant="hero"
              source={`project_${slug}` as `project_${string}`}
              label={t("detailCtaWhatsapp")}
            />
          </div>
        </div>
      </section>

      <ProjectNav
        previous={neighbors.previous}
        next={neighbors.next}
        prevLabel={t("detailPrev")}
        nextLabel={t("detailNext")}
      />
    </main>
  );
}
