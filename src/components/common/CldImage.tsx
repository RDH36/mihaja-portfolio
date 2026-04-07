import Image from "next/image";
import { getCldImageUrl } from "next-cloudinary";
import { type ImagePreset, imagePresets } from "@/lib/cloudinary";

type CldImageProps = {
  publicId: string;
  alt: string;
  preset?: ImagePreset;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
};

/**
 * Wrapper Cloudinary qui utilise getCldImageUrl + next/image
 * pour bénéficier de l'optimisation Next.js sans les soucis SSR
 * du composant CldImage de next-cloudinary.
 *
 * Usage :
 *   <CldImage publicId="samples/landscapes/nature-mountains" alt="..." preset="hero" fill />
 */
export function CldImage({
  publicId,
  alt,
  preset = "cover",
  className,
  priority = false,
  sizes,
  fill = false,
}: CldImageProps) {
  const config = imagePresets[preset];

  const src = getCldImageUrl({
    src: publicId,
    width: config.width,
    height: config.height,
    crop: config.crop,
    gravity: config.gravity,
    format: "auto",
    quality: "auto",
  });

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        priority={priority}
        sizes={sizes ?? "100vw"}
        unoptimized
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={config.width}
      height={config.height}
      className={className}
      priority={priority}
      sizes={sizes}
      unoptimized
    />
  );
}
