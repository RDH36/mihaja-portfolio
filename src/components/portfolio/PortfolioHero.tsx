import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";

export async function PortfolioHero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Portfolio" });

  return (
    <Section spacing="sm" width="default" className="pt-32 md:pt-36">
      <Reveal delay={0.3} duration={0.9} className="mx-auto max-w-3xl text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-forest">
          {t("heroEyebrow")}
        </span>
        <h1 className="font-heading mt-6 text-foreground">{t("heroTitle")}</h1>
        <p className="mt-10 text-lg leading-relaxed text-muted-foreground md:text-xl">
          {t("heroLead")}
        </p>
      </Reveal>
    </Section>
  );
}
