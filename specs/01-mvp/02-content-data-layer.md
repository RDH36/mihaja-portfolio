# Task 02: Content Data Layer — Types & données structurées

## Context
Selon ARCHI (ADR-001), tout le contenu vit dans des fichiers TypeScript versionnés (`src/content/`). Cette task pose le schéma de données pour les **projets portfolio**, **services** et **témoignages**, avec des types stricts et des données d'exemple bilingues. C'est la source de vérité que toutes les sections du site consommeront.

## Scope
Définir les types TypeScript pour chaque entité de contenu, créer les fichiers de données avec 2-3 entrées d'exemple par type (FR + EN), et exposer des helpers de lecture (filtres, slug lookup).

## Implementation Details

### Files to Create/Modify
- `src/content/types.ts` — Types partagés (`LocalizedString`, `ProjectType`, etc.)
- `src/content/projects.ts` — Liste des projets portfolio
- `src/content/services.ts` — Liste des services (coordination jour J, organisation complète)
- `src/content/testimonials.ts` — Liste des témoignages clients
- `src/content/index.ts` — Helpers : `getProjects(locale)`, `getProjectBySlug(slug, locale)`, `getServices(locale)`, `getTestimonials(locale)`

### Key Functionality

**Type `Project`** :
```ts
type Project = {
  slug: string;                    // ex: "mariage-tana-2025"
  title: LocalizedString;          // { fr, en }
  category: "wedding" | "corporate" | "private" | "other";
  date: string;                    // ISO YYYY-MM
  location: string;                // ex: "Antananarivo"
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  coverImage: string;              // Cloudinary public_id
  gallery: string[];               // Cloudinary public_ids
  highlights?: LocalizedString[];  // points clés
};
```

**Type `Service`** :
```ts
type Service = {
  id: "coordination" | "organization";
  title: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  includes: LocalizedString[];     // liste de ce qui est inclus
  icon?: string;                   // nom d'icône lucide
};
```

**Type `Testimonial`** :
```ts
type Testimonial = {
  id: string;
  name: string;
  role?: LocalizedString;          // ex: "Mariée, juin 2025"
  quote: LocalizedString;
  projectSlug?: string;            // lien vers projet portfolio si applicable
};
```

**Helper `LocalizedString`** :
```ts
type LocalizedString = { fr: string; en: string };
```

**Helpers d'accès** :
- `getProjects(locale)` retourne les projets avec strings résolues dans la locale
- `getProjectBySlug(slug, locale)` ou `notFound()`
- Filtres optionnels : `getProjects({ category, locale })`

### Technologies Used
- **TypeScript strict** — types discriminants pour `category` et `id`
- Pas de fetching async — tout est synchrone (import direct)

### Architectural Patterns
- Single source of truth dans `src/content/`
- Aucune chaîne UI hardcodée hors de ce dossier (sauf labels génériques qui passent par `messages/*.json`)
- Slugs en kebab-case, stables (utilisés dans les URLs)
- Pattern "résoudre la locale au moment de l'accès" plutôt que dupliquer les données

## Success Criteria
- [ ] Les 3 fichiers `projects.ts`, `services.ts`, `testimonials.ts` existent avec types stricts
- [ ] Au moins 3 projets, 2 services, 3 témoignages d'exemple (FR + EN)
- [ ] Les helpers `getProjects`, `getProjectBySlug`, `getServices`, `getTestimonials` fonctionnent et retournent des données localisées
- [ ] `pnpm ts` passe sans erreur (typage strict respecté)
- [ ] Une page de test (peut être la homepage temporairement) affiche les données pour valider l'intégration

## Testing & Validation

### Manual Testing Steps
1. Importer `getProjects("fr")` dans la homepage et logger le résultat
2. Vérifier que `getProjectBySlug("inexistant", "fr")` retourne bien `undefined` ou trigger `notFound()`
3. Switcher entre `/fr` et `/en` et vérifier que les chaînes changent

### Edge Cases
- Slug introuvable → comportement clair (`notFound`)
- Locale inattendue → fallback sur `fr`
- Témoignage sans `role` ou sans `projectSlug` (champs optionnels)

## Dependencies

**Must complete first** : aucun (parallélisable avec 01 et 03)

**Blocks** : 05 (homepage utilise teasers), 07 (services page), 08 (portfolio pages), 09 (testimonials)

## Related Documentation
- **PRD** : features Portfolio, Services, Témoignages
- **ARCHI** : ADR-001 (pas de DB), structure `src/content/`

---
**Estimated Time** : 1-2 heures
**Phase** : Foundation
