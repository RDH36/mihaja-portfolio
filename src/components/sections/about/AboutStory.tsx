import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";

export async function AboutStory({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About" });

  return (
    <Section spacing="xl" width="default">
      <div className="mx-auto max-w-2xl">
        <div className="space-y-10">
          <Reveal>
            <h2 className="font-heading text-3xl text-foreground md:text-4xl">
              {t("storyTitle1")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("storyParagraph1")}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-heading text-3xl text-foreground md:text-4xl">
              {t("storyTitle2")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("storyParagraph2")}
            </p>
          </Reveal>
        </div>

        <Reveal>
          <blockquote className="my-20 border-y border-border/60 py-16 text-center">
            <p className="font-heading text-2xl italic leading-relaxed text-foreground md:text-3xl">
              « {t("storyQuote")} »
            </p>
          </blockquote>
        </Reveal>

        <Reveal>
          <h2 className="font-heading text-3xl text-foreground md:text-4xl">
            {t("storyTitle3")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t("storyParagraph3")}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
