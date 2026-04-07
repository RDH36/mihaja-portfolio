"use client";

import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const currentLocale = useLocale() as Locale;

  const handleSwitch = (nextLocale: Locale) => {
    if (nextLocale === currentLocale) return;
    // TODO: Task 03 part 2 — track("language_switch", { from: currentLocale, to: nextLocale })
    router.replace(
      // @ts-expect-error -- pathname is dynamic, params satisfies the route shape
      { pathname, params },
      { locale: nextLocale },
    );
  };

  const activeColor = light
    ? "text-primary-foreground font-medium"
    : "text-foreground font-medium";
  const inactiveColor = light
    ? "text-primary-foreground/60 hover:text-primary-foreground"
    : "text-muted-foreground hover:text-foreground";
  const separatorColor = light ? "text-primary-foreground/30" : "text-border";

  return (
    <div
      className={cn(
        "flex items-center gap-1 text-xs uppercase tracking-[0.2em] transition-colors duration-500",
        className,
      )}
    >
      {routing.locales.map((locale, idx) => (
        <span key={locale} className="flex items-center gap-1">
          {idx > 0 && <span className={separatorColor}>/</span>}
          <button
            type="button"
            onClick={() => handleSwitch(locale)}
            className={cn(
              "transition-colors",
              locale === currentLocale ? activeColor : inactiveColor,
            )}
            aria-current={locale === currentLocale ? "true" : undefined}
          >
            {locale}
          </button>
        </span>
      ))}
    </div>
  );
}
