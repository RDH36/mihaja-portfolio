import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  containerClassName?: string;
  spacing?: "sm" | "md" | "lg" | "xl";
  width?: "narrow" | "default" | "wide" | "full";
};

const spacingMap = {
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-24 md:py-32",
  xl: "py-32 md:py-48",
};

const widthMap = {
  narrow: "max-w-3xl",
  default: "max-w-5xl",
  wide: "max-w-7xl",
  full: "max-w-none",
};

export function Section({
  children,
  as: Tag = "section",
  className,
  containerClassName,
  spacing = "lg",
  width = "wide",
}: SectionProps) {
  return (
    <Tag className={cn(spacingMap[spacing], className)}>
      <div
        className={cn(
          "mx-auto w-full px-6 md:px-10",
          widthMap[width],
          containerClassName,
        )}
      >
        {children}
      </div>
    </Tag>
  );
}
