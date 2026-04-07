/**
 * Cloudinary helpers — presets de transformations et configuration centralisée.
 *
 * Note : on utilise actuellement le compte "demo" public de Cloudinary pour
 * les images placeholder. À remplacer par le compte de Mihaja avec ses vraies
 * photos en production.
 */

export const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "demo";

export type ImagePreset = "hero" | "cover" | "gallery" | "thumbnail" | "portrait";

type PresetConfig = {
  width: number;
  height: number;
  crop: "fill" | "fit" | "scale";
  gravity?: "auto" | "face" | "center";
};

export const imagePresets: Record<ImagePreset, PresetConfig> = {
  hero: { width: 1920, height: 1080, crop: "fill", gravity: "auto" },
  cover: { width: 1200, height: 800, crop: "fill", gravity: "auto" },
  gallery: { width: 1000, height: 1000, crop: "fill", gravity: "auto" },
  thumbnail: { width: 400, height: 400, crop: "fill", gravity: "auto" },
  portrait: { width: 800, height: 1100, crop: "fill", gravity: "face" },
};

/**
 * Liste de placeholders Cloudinary du compte "demo" — utilisable pour le dev
 * tant qu'on n'a pas les vraies photos de Mihaja.
 */
export const placeholderImages = {
  // Paysages élégants
  forest: "samples/landscapes/nature-mountains",
  beach: "samples/landscapes/beach-boat",
  architecture: "samples/landscapes/architecture-signs",
  // Personnes
  womanPortrait: "samples/people/smiling-man",
  // Événementiel
  flowers: "samples/imagecon-group",
};
