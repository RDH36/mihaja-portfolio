import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function AboutTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });

  return (
    <Section spacing="xl" width="wide">
      <div className="grid items-center gap-16 md:grid-cols-2">
        {/* Image */}
        <Reveal direction="right" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src="/images/mihaja.jpg"
              alt="Mihaja"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Accent decorative frame */}
          <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl border border-forest/40 md:-bottom-8 md:-right-8" />
        </Reveal>

        {/* Content */}
        <Reveal direction="left" delay={0.15}>
          <span className="text-xs uppercase tracking-[0.3em] text-forest">
            {t("aboutEyebrow")}
          </span>
          <h2 className="font-heading mt-4 text-foreground">
            {t("aboutTitle")}
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            {t("aboutLead")}
          </p>

          <blockquote className="mt-10 border-l-2 border-forest pl-6">
            <p className="font-heading text-xl italic leading-relaxed text-foreground md:text-2xl">
              « {t("aboutQuote")} »
            </p>
          </blockquote>

          <Link
            href="/about"
            className="group mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest transition-colors hover:text-forest-light"
          >
            {t("aboutLearnMore")}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
