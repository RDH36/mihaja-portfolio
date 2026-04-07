import { MessageCircle } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import {
  type WhatsAppSource,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Variant = "floating" | "inline" | "hero";

type WhatsAppButtonProps = {
  locale: Locale;
  variant?: Variant;
  message?: string;
  /** Source pour le tracking PostHog (à activer Task 03 partie 2) */
  source: WhatsAppSource;
  label?: string;
  className?: string;
};

// TODO: Task 03 part 2 — wire PostHog `track("whatsapp_click", { source })`

export function WhatsAppButton({
  locale,
  variant = "inline",
  message,
  source,
  label,
  className,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl({ locale, message });

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label ?? "WhatsApp"}
        data-source={source}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:bg-forest-light",
          className,
        )}
      >
        <MessageCircle className="h-6 w-6" />
        <span className="sr-only">{label ?? "WhatsApp"}</span>
      </a>
    );
  }

  if (variant === "hero") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-source={source}
        className={cn(
          "inline-flex items-center gap-3 rounded-full bg-primary px-10 py-4 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-forest-light hover:shadow-lg",
          className,
        )}
      >
        <MessageCircle className="h-4 w-4" />
        {label}
      </a>
    );
  }

  // inline
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-source={source}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-card px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-foreground/30 hover:bg-secondary",
        className,
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}
