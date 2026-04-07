import { Check } from "lucide-react";
import { CldImage } from "@/components/common/CldImage";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import type { ResolvedService } from "@/content";
import type { Locale } from "@/i18n/routing";
import { placeholderImages } from "@/lib/cloudinary";

const quoteMessages: Record<string, Record<Locale, string>> = {
  coordination: {
    fr: "Bonjour Mihaja, j'aimerais un devis pour une coordination jour J.",
    en: "Hi Mihaja, I'd like a quote for day-of coordination.",
  },
  organization: {
    fr: "Bonjour Mihaja, j'aimerais un devis pour une organisation complète.",
    en: "Hi Mihaja, I'd like a quote for full event planning.",
  },
};

const serviceImages: Record<string, string> = {
  coordination: placeholderImages.architecture,
  organization: placeholderImages.flowers,
};

export function ServiceDetail({
  service,
  locale,
  index,
  ctaLabel,
  includesLabel,
}: {
  service: ResolvedService;
  locale: Locale;
  index: number;
  ctaLabel: string;
  includesLabel: string;
}) {
  const imageFirst = index % 2 === 0;
  const message = quoteMessages[service.id]?.[locale];

  return (
    <Section
      spacing="md"
      width="wide"
      className={
        index % 2 === 1 ? "bg-secondary/40 border-y border-border/60" : ""
      }
    >
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Image */}
        <Reveal
          direction={imageFirst ? "right" : "left"}
          className={`relative ${imageFirst ? "md:order-1" : "md:order-2"}`}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <CldImage
              publicId={serviceImages[service.id] ?? placeholderImages.forest}
              alt={service.title}
              preset="cover"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div
            className={`absolute -z-10 h-full w-full rounded-2xl border border-forest/40 ${
              imageFirst
                ? "-bottom-6 -left-6 md:-bottom-8 md:-left-8"
                : "-bottom-6 -right-6 md:-bottom-8 md:-right-8"
            }`}
          />
        </Reveal>

        {/* Content */}
        <Reveal
          direction={imageFirst ? "left" : "right"}
          delay={0.15}
          className={imageFirst ? "md:order-2" : "md:order-1"}
        >
          <span className="font-heading text-sm italic text-forest/60">
            0{index + 1}
          </span>
          <h2 className="font-heading mt-3 text-foreground">{service.title}</h2>
          <p className="font-heading mt-6 text-xl italic leading-relaxed text-muted-foreground md:text-2xl">
            {service.tagline}
          </p>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          <div className="mt-10">
            <span className="text-xs uppercase tracking-[0.2em] text-forest">
              {includesLabel}
            </span>
            <ul className="mt-6 space-y-4">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <WhatsAppButton
              locale={locale}
              variant="inline"
              message={message}
              source={`service_${service.id}` as `service_${string}`}
              label={ctaLabel}
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
