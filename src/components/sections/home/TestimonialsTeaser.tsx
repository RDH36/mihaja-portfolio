import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { getTestimonials } from "@/content";
import type { Locale } from "@/i18n/routing";

export async function TestimonialsTeaser({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Home" });
  const testimonials = getTestimonials(locale, { limit: 3 });

  if (testimonials.length === 0) return null;

  return (
    <Section
      spacing="xl"
      width="wide"
      className="bg-secondary/40 border-y border-border/60"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-forest">
          {t("testimonialsEyebrow")}
        </span>
        <h2 className="font-heading mt-4 text-foreground">
          {t("testimonialsTitle")}
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {testimonials.map((testimonial, idx) => (
          <Reveal key={testimonial.id} delay={0.1 + idx * 0.15}>
          <figure
            className="relative h-full rounded-2xl border border-border/60 bg-card p-10"
          >
            <span
              aria-hidden
              className="font-heading absolute -top-4 left-8 text-7xl leading-none text-forest/30"
            >
              “
            </span>
            <blockquote>
              <p className="font-heading text-lg italic leading-relaxed text-foreground md:text-xl">
                {testimonial.quote}
              </p>
            </blockquote>
            <figcaption className="mt-8 border-t border-border/60 pt-6">
              <div className="text-sm font-medium text-foreground">
                {testimonial.name}
              </div>
              {testimonial.role && (
                <div className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {testimonial.role}
                </div>
              )}
            </figcaption>
          </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
