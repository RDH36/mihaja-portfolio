import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { getProjects } from "@/content";
import type { ProjectCategory } from "@/content";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Portfolio" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const projects = getProjects(locale);
  const t = await getTranslations({ locale, namespace: "Portfolio" });

  const categoryLabels: Record<ProjectCategory, string> = {
    wedding: t("filterWedding"),
    corporate: t("filterCorporate"),
    private: t("filterPrivate"),
    other: t("filterOther"),
  };

  return (
    <main className="flex flex-col">
      <PortfolioHero locale={locale} />
      <PortfolioGallery
        projects={projects}
        locale={locale}
        labels={{
          all: t("filterAll"),
          wedding: t("filterWedding"),
          corporate: t("filterCorporate"),
          private: t("filterPrivate"),
          other: t("filterOther"),
        }}
        categoryLabels={categoryLabels}
        emptyLabel={t("empty")}
      />
    </main>
  );
}
