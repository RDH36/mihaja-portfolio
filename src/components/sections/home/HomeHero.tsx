import { getTranslations } from "next-intl/server";
import { CldImage } from "@/components/common/CldImage";
import { Reveal } from "@/components/common/Reveal";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import type { Locale } from "@/i18n/routing";
import { placeholderImages } from "@/lib/cloudinary";

export async function HomeHero({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });

  return (
    <section className="relative flex min-h-dvh items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <CldImage
          publicId={placeholderImages.forest}
          alt=""
          preset="hero"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/25 via-ink/45 to-ink/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-primary-foreground">
        <Reveal delay={0.25} duration={0.9}>
          <span className="mb-6 inline-block text-xs uppercase tracking-[0.3em] text-primary-foreground/80">
            {t("heroEyebrow")}
          </span>
        </Reveal>

        <Reveal delay={0.4} duration={1}>
          <h1 className="font-heading text-balance text-primary-foreground">
            {t("heroTitle")}
          </h1>
        </Reveal>

        <Reveal delay={0.55} duration={0.9}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            {t("heroSubtitle")}
          </p>
        </Reveal>

        <Reveal delay={0.7} duration={0.8}>
          <div className="mt-12">
            <WhatsAppButton
              locale={locale}
              variant="hero"
              source="hero"
              label={t("ctaWhatsapp")}
            />
          </div>
        </Reveal>
      </div>

      {/* Scroll hint */}
      <Reveal
        delay={1.2}
        duration={1}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-primary-foreground/70"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.3em]">
            {t("scrollHint")}
          </span>
          <span className="h-10 w-px bg-primary-foreground/40" />
        </div>
      </Reveal>
    </section>
  );
}
