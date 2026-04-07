import { Leaf, MapPin, Recycle, Sparkles, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";

const valueIcons = [MapPin, Leaf, Recycle, Users, Sparkles] as const;

export async function AboutValues({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About" });

  const values = [
    { title: t("value1Title"), description: t("value1Desc") },
    { title: t("value2Title"), description: t("value2Desc") },
    { title: t("value3Title"), description: t("value3Desc") },
    { title: t("value4Title"), description: t("value4Desc") },
    { title: t("value5Title"), description: t("value5Desc") },
  ];

  return (
    <Section
      spacing="xl"
      width="wide"
      className="bg-secondary/40 border-y border-border/60"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-forest">
          {t("valuesEyebrow")}
        </span>
        <h2 className="font-heading mt-4 text-foreground">
          {t("valuesTitle")}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          {t("valuesLead")}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {values.map((value, idx) => {
          const Icon = valueIcons[idx];
          return (
            <Reveal key={value.title} delay={0.08 * idx}>
            <article
              className="group relative h-full rounded-2xl border border-border/60 bg-card p-8 transition-colors hover:border-forest/40"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest/10 text-forest transition-colors group-hover:bg-forest group-hover:text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading mt-6 text-2xl text-foreground">
                {value.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
