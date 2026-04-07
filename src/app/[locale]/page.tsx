import { setRequestLocale } from "next-intl/server";
import { AboutTeaser } from "@/components/sections/home/AboutTeaser";
import { HomeCta } from "@/components/sections/home/HomeCta";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { PortfolioTeaser } from "@/components/sections/home/PortfolioTeaser";
import { ServicesTeaser } from "@/components/sections/home/ServicesTeaser";
import { TestimonialsTeaser } from "@/components/sections/home/TestimonialsTeaser";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex flex-col">
      <HomeHero locale={locale} />
      <ServicesTeaser locale={locale} />
      <PortfolioTeaser locale={locale} />
      <AboutTeaser locale={locale} />
      <TestimonialsTeaser locale={locale} />
      <HomeCta locale={locale} />
    </main>
  );
}
