"use client";

import * as motion from "motion/react-client";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

type NavLink = { href: string; label: string };

/** Pages qui ont un hero sombre en haut → header transparent initial */
const TRANSPARENT_ROUTES = ["/"];

export function HeaderClient({
  links,
  menuLabel,
}: {
  links: NavLink[];
  menuLabel: string;
}) {
  const pathname = usePathname();
  const canBeTransparent = TRANSPARENT_ROUTES.includes(pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Transparent only when on a "transparent route" AND not scrolled
  const isLight = canBeTransparent && !scrolled;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className={cn(
        "fixed top-0 z-40 w-full transition-all duration-500",
        isLight
          ? "bg-transparent"
          : "border-b border-border/60 bg-background/85 backdrop-blur-md",
      )}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between px-6 transition-all duration-500 md:px-10",
          isLight ? "h-24 max-w-none" : "h-16 max-w-7xl",
        )}
      >
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            "font-heading text-2xl font-light tracking-wide transition-colors duration-500",
            isLight ? "text-primary-foreground" : "text-foreground",
          )}
        >
          Mihaja
          <span
            className={cn(
              "ml-1 transition-colors duration-500",
              isLight ? "text-primary-foreground/80" : "text-primary",
            )}
          >
            .
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {links.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href as "/"}
              className={cn(
                "text-xs uppercase tracking-[0.2em] transition-colors duration-500",
                isLight
                  ? "text-primary-foreground/85 hover:text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <LanguageSwitcher className="hidden md:flex" light={isLight} />
          <MobileNav links={links} menuLabel={menuLabel} light={isLight} />
        </div>
      </div>
    </motion.header>
  );
}
