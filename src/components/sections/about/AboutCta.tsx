import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { CldImage } from "@/components/common/CldImage";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { placeholderImages } from "@/lib/cloudinary";

export async function AboutCta({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "About" });

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <CldImage
          publicId={placeholderImages.forest}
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
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsAppButton
            locale={locale}
            variant="hero"
            source="about_cta"
            label={t("ctaWhatsapp")}
          />
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary-foreground/90 transition-colors hover:text-primary-foreground"
          >
            {t("ctaPortfolio")}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
