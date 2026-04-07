import { getTranslations } from "next-intl/server";
import { CldImage } from "@/components/common/CldImage";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import type { Locale } from "@/i18n/routing";
import { placeholderImages } from "@/lib/cloudinary";

export async function ServicesCta({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Services" });

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <CldImage
          publicId={placeholderImages.beach}
          alt=""
          preset="hero"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/75 to-ink/85" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 py-32 text-center text-primary-foreground md:py-40">
        <h2 className="font-heading text-primary-foreground">
          {t("ctaTitle")}
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
          {t("ctaLead")}
        </p>
        <div className="mt-12">
          <WhatsAppButton
            locale={locale}
            variant="hero"
            source="home_cta"
            label={t("ctaWhatsapp")}
          />
        </div>
      </div>
    </section>
  );
}
