import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { getServices } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function ServicesTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const services = getServices(locale);

  return (
    <Section spacing="xl" width="wide">
      <Reveal>
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-forest">
            {t("servicesEyebrow")}
          </span>
          <h2 className="font-heading mt-4 text-foreground">
            {t("servicesTitle")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {t("servicesLead")}
          </p>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {services.map((service, idx) => (
          <Reveal key={service.id} delay={0.1 + idx * 0.15}>
          <article
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card p-10 transition-all duration-500 hover:border-forest/40 hover:shadow-[0_20px_60px_-30px_rgba(61,92,77,0.3)]"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-forest/5 transition-all duration-700 group-hover:scale-150 group-hover:bg-forest/10" />

            <div className="relative">
              <span className="font-heading text-sm italic text-forest/60">
                0{idx + 1}
              </span>
              <h3 className="font-heading mt-3 text-3xl text-foreground md:text-4xl">
                {service.title}
              </h3>
              <p className="font-heading mt-4 text-lg italic text-muted-foreground">
                {service.tagline}
              </p>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>

            <Link
              href="/services"
              className="relative mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest transition-colors hover:text-forest-light"
            >
              {t("servicesLearnMore")}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
