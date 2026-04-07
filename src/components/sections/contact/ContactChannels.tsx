import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export async function ContactChannels({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Contact" });

  const whatsAppMessage =
    locale === "fr"
      ? "Bonjour Mihaja, j'aimerais discuter d'un projet."
      : "Hi Mihaja, I'd like to discuss a project.";
  const whatsAppUrl = buildWhatsAppUrl({ locale, message: whatsAppMessage });

  const emailSubject =
    locale === "fr" ? "Projet d'événement" : "Event project";
  const mailto = `mailto:hello@mihaja.mg?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <Section spacing="md" width="wide">
      <div className="grid gap-6 md:grid-cols-2">
        {/* WhatsApp — dominant */}
        <Reveal direction="right">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-forest p-10 text-primary-foreground transition-all hover:bg-forest-light md:p-12"
        >
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-foreground/10 transition-all duration-700 group-hover:scale-150" />
          <div className="relative">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary-foreground/15">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h2 className="font-heading mt-8 text-3xl text-primary-foreground md:text-4xl">
              {t("whatsappTitle")}
            </h2>
            <p className="mt-4 text-primary-foreground/85">
              {t("whatsappLead")}
            </p>
          </div>
          <div className="relative mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary-foreground/90">
            {t("whatsappCta")}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>
        </Reveal>

        {/* Email + Social stacked */}
        <Reveal direction="left" delay={0.15} className="flex flex-col gap-6">
          {/* Email */}
          <a
            href={mailto}
            className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card p-8 transition-all hover:border-forest/40 md:p-10"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest/10 text-forest">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="font-heading mt-6 text-2xl text-foreground md:text-3xl">
                {t("emailTitle")}
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                hello@mihaja.mg
              </p>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-forest">
              {t("emailCta")}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>

          {/* Social */}
          <div className="rounded-2xl border border-border/60 bg-card p-8 md:p-10">
            <span className="text-xs uppercase tracking-[0.2em] text-forest">
              {t("socialTitle")}
            </span>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-forest/60 hover:text-forest"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-forest/60 hover:text-forest"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
