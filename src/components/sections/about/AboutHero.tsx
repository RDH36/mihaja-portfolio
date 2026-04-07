import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";

export async function AboutHero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About" });

  return (
    <Section spacing="md" width="wide" className="pt-32 md:pt-36">
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <Reveal delay={0.3} duration={0.9}>
          <span className="text-xs uppercase tracking-[0.3em] text-forest">
            {t("heroEyebrow")}
          </span>
          <h1 className="font-heading mt-6 text-foreground">
            {t("heroTitle")}
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {t("heroLead")}
          </p>
        </Reveal>

        <Reveal direction="left" delay={0.45} duration={0.9} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/mihaja.jpg"
              alt="Mihaja"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 -z-10 h-full w-full rounded-2xl border border-forest/40 md:-bottom-8 md:-left-8" />
        </Reveal>
      </div>
    </Section>
  );
}
