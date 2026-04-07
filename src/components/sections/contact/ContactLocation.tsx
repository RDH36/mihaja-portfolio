import { Clock, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";

export async function ContactLocation({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Contact" });

  return (
    <Section
      spacing="md"
      width="wide"
      className="border-t border-border/60 bg-secondary/40"
    >
      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex items-start gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-heading text-2xl text-foreground md:text-3xl">
              {t("locationTitle")}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {t("locationAddress")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("locationCoverage")}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-heading text-2xl text-foreground md:text-3xl">
              {t("hoursTitle")}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {t("hoursWeek")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("hoursNote")}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
