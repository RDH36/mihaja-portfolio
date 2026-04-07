/**
 * Helpers WhatsApp — génère les URLs avec message pré-rempli.
 *
 * Le numéro est lu depuis NEXT_PUBLIC_WHATSAPP_NUMBER (format international
 * sans le `+`, ex : "261000000000").
 */

import type { Locale } from "@/i18n/routing";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "261000000000";

export type WhatsAppSource =
  | "hero"
  | "floating"
  | "home_cta"
  | "contact_whatsapp"
  | "about_cta"
  | `service_${string}`
  | `project_${string}`;

const defaultMessages: Record<Locale, string> = {
  fr: "Bonjour Mihaja, j'aimerais discuter d'un projet d'événement.",
  en: "Hi Mihaja, I'd like to discuss an event project.",
};

export function buildWhatsAppUrl({
  locale,
  message,
}: {
  locale: Locale;
  message?: string;
}): string {
  const text = message ?? defaultMessages[locale];
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
