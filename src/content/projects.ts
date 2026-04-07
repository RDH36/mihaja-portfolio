import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "mariage-tana-2025",
    title: {
      fr: "Mariage intimiste à Antananarivo",
      en: "Intimate Wedding in Antananarivo",
    },
    category: "wedding",
    date: "2025-09",
    location: "Antananarivo, Madagascar",
    shortDescription: {
      fr: "Une célébration élégante de 60 invités, dans un domaine privé entouré de verdure.",
      en: "An elegant 60-guest celebration, set in a private estate surrounded by greenery.",
    },
    fullDescription: {
      fr: "Pour ce mariage intimiste, nous avons imaginé un univers naturel et raffiné. Décor en fleurs locales, vaisselle louée pour zéro déchet, menu végétarien sourcé chez des producteurs malgaches. Chaque détail a été pensé pour célébrer les mariés tout en respectant leur engagement éco-responsable.",
      en: "For this intimate wedding, we crafted a natural and refined atmosphere. Local flower arrangements, rented tableware for zero waste, and a vegetarian menu sourced from Malagasy producers. Every detail was designed to celebrate the couple while honoring their eco-responsible values.",
    },
    coverImage: "samples/landscapes/nature-mountains",
    gallery: [
      "samples/landscapes/nature-mountains",
      "samples/landscapes/beach-boat",
      "samples/landscapes/architecture-signs",
    ],
    highlights: [
      { fr: "60 invités", en: "60 guests" },
      { fr: "Décor 100% local", en: "100% local decor" },
      { fr: "Zéro déchet plastique", en: "Zero plastic waste" },
    ],
    featured: true,
  },
  {
    slug: "lancement-marque-2025",
    title: {
      fr: "Lancement de marque artisanale",
      en: "Artisan Brand Launch",
    },
    category: "corporate",
    date: "2025-06",
    location: "Antananarivo, Madagascar",
    shortDescription: {
      fr: "Soirée de lancement pour une marque malgache de cosmétiques naturels.",
      en: "Launch event for a Malagasy natural cosmetics brand.",
    },
    fullDescription: {
      fr: "Une soirée corporate transformée en expérience sensorielle. Scénographie autour des ingrédients naturels, ateliers olfactifs, presse et influenceurs locaux. Tout le mobilier a été loué et le catering composé exclusivement de produits saisonniers.",
      en: "A corporate evening reimagined as a sensory experience. Scenography built around natural ingredients, scent workshops, local press and influencers. All furniture was rented and catering was composed exclusively of seasonal products.",
    },
    coverImage: "samples/landscapes/beach-boat",
    gallery: [
      "samples/landscapes/beach-boat",
      "samples/landscapes/architecture-signs",
    ],
    highlights: [
      { fr: "120 invités", en: "120 guests" },
      { fr: "Mobilier loué", en: "Rented furniture" },
    ],
    featured: true,
  },
  {
    slug: "anniversaire-50-ans",
    title: {
      fr: "Anniversaire 50 ans",
      en: "50th Birthday Celebration",
    },
    category: "private",
    date: "2025-03",
    location: "Antsirabe, Madagascar",
    shortDescription: {
      fr: "Une fête familiale chaleureuse autour d'un dîner étoilé en plein air.",
      en: "A warm family gathering around an outdoor starlit dinner.",
    },
    fullDescription: {
      fr: "Un anniversaire célébré sous les étoiles, avec un long dîner partagé en famille élargie. Tables bohèmes, lampions à bougie, musique acoustique. L'atmosphère était à la fois festive et apaisante.",
      en: "A birthday celebrated under the stars, with a long shared dinner among extended family. Bohemian tables, candle lanterns, acoustic music. The atmosphere was both festive and serene.",
    },
    coverImage: "samples/landscapes/architecture-signs",
    gallery: ["samples/landscapes/architecture-signs"],
    highlights: [
      { fr: "40 invités", en: "40 guests" },
      { fr: "Dîner en plein air", en: "Outdoor dinner" },
    ],
    featured: true,
  },
];
