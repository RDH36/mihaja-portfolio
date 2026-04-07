import { getTranslations } from "next-intl/server";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";

export async function ServicesProcess({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Services" });

  const steps = [
    { title: t("step1Title"), description: t("step1Desc") },
    { title: t("step2Title"), description: t("step2Desc") },
    { title: t("step3Title"), description: t("step3Desc") },
    { title: t("step4Title"), description: t("step4Desc") },
    { title: t("step5Title"), description: t("step5Desc") },
  ];

  return (
    <Section spacing="xl" width="wide">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-forest">
          {t("processEyebrow")}
        </span>
        <h2 className="font-heading mt-4 text-foreground">
          {t("processTitle")}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          {t("processLead")}
        </p>
      </div>

      <ol className="mt-16 grid gap-8 md:grid-cols-5">
        {steps.map((step, idx) => (
          <li key={step.title} className="relative">
            {/* Connector line (except last) */}
            {idx < steps.length - 1 && (
              <span
                aria-hidden
                className="absolute left-8 top-4 hidden h-px w-[calc(100%-2rem)] bg-border md:block"
              />
            )}

            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-forest bg-background text-xs font-medium text-forest">
              {idx + 1}
            </div>
            <h3 className="font-heading mt-6 text-xl text-foreground">
              {step.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
