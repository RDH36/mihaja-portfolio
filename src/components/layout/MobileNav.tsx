"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type NavLink = { href: string; label: string };

export function MobileNav({
  links,
  menuLabel,
  light = false,
}: {
  links: NavLink[];
  menuLabel: string;
  light?: boolean;
}) {
  const [open, setOpen] = useState(false);

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={menuLabel}
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-500 md:hidden",
          light
            ? "text-primary-foreground hover:bg-primary-foreground/10"
            : "text-foreground hover:bg-secondary",
        )}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className={cn(
            "absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            "absolute right-0 top-0 flex h-dvh w-full max-w-sm flex-col bg-sand shadow-2xl transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
          <nav className="mt-24 flex flex-col gap-2 px-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href as "/"}
                onClick={() => setOpen(false)}
                className="font-heading text-3xl font-light text-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
