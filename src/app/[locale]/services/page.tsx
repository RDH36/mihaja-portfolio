import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ServiceDetail } from "@/components/sections/services/ServiceDetail";
import { ServicesCta } from "@/components/sections/services/ServicesCta";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesProcess } from "@/components/sections/services/ServicesProcess";
import { getServices } from "@/content";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Services" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const services = getServices(locale);
  const t = await getTranslations({ locale, namespace: "Services" });

  return (
    <main className="flex flex-col">
      <ServicesHero locale={locale} />

      {services.map((service, index) => (
        <ServiceDetail
          key={service.id}
          service={service}
          locale={locale}
          index={index}
          ctaLabel={t("ctaQuote")}
          includesLabel={t("includesLabel")}
        />
      ))}

      <ServicesProcess locale={locale} />
      <ServicesCta locale={locale} />
    </main>
  );
}
