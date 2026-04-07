import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { HeaderClient } from "./HeaderClient";

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Nav" });

  const links = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/services", label: t("services") },
    { href: "/portfolio", label: t("portfolio") },
    { href: "/contact", label: t("contact") },
  ];

  return <HeaderClient links={links} menuLabel={t("home")} />;
}
