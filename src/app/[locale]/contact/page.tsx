import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactChannels } from "@/components/sections/contact/ContactChannels";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactLocation } from "@/components/sections/contact/ContactLocation";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="flex flex-col">
      <ContactHero locale={locale} />
      <ContactChannels locale={locale} />
      <ContactLocation locale={locale} />
    </main>
  );
}
