"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { CldImage } from "@/components/common/CldImage";
import { cn } from "@/lib/utils";

export function ProjectGallery({
  images,
  title,
  label,
}: {
  images: string[];
  title: string;
  label: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);

  const prev = useCallback(() => {
    setOpenIndex((i) =>
      i === null ? null : (i - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const next = useCallback(() => {
    setOpenIndex((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  // Keyboard & scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close, prev, next]);

  if (images.length === 0) return null;

  return (
    <>
      <section
        style={{
          width: "100%",
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
          paddingBottom: "6rem",
        }}
        className="pb-24 md:pb-32"
      >
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-12 bg-border" />
          <span className="text-xs uppercase tracking-[0.3em] text-forest">
            {label}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "1rem",
            width: "100%",
          }}
        >
          {images.map((publicId, idx) => (
            <div
              key={publicId + idx}
              role="button"
              tabIndex={0}
              onClick={() => setOpenIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpenIndex(idx);
                }
              }}
              style={{
                position: "relative",
                width: "100%",
                height: "520px",
                overflow: "hidden",
                borderRadius: "0.75rem",
                backgroundColor: "var(--ink)",
                cursor: "pointer",
              }}
              className="group"
            >
              <CldImage
                publicId={publicId}
                alt={`${title} — ${idx + 1}`}
                preset="cover"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/20" />
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-opacity duration-300",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!isOpen}
      >
        <div
          className="absolute inset-0 bg-ink/95 backdrop-blur-md"
          onClick={close}
        />

        {isOpen && (
          <div className="absolute inset-0 flex items-center justify-center p-6 md:p-16">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-6 top-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-6 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20 md:left-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-6 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20 md:right-10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              className="relative h-full w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <CldImage
                publicId={images[openIndex]}
                alt={`${title} — ${openIndex + 1}`}
                preset="hero"
                fill
                priority
                className="object-contain"
                sizes="100vw"
              />
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.25em] text-primary-foreground/70">
              {openIndex + 1} / {images.length}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
