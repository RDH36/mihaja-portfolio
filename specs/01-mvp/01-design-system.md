# Task 01: Design System — Palette luxe éco & typographie premium

## Context
Le PRD positionne Mihaja sur le segment **luxe éco-responsable** à Madagascar. L'identité visuelle doit immédiatement transmettre élégance, sérénité, conscience écologique et qualité haut de gamme. Toutes les pages suivantes héritent de ce design system : il doit être posé en premier.

## Scope
Définir les tokens de design (couleurs, typographies, espacements, rayons, ombres) dans Tailwind v4 (`@theme`) et `globals.css`. Configurer les fonts custom premium. Créer 1-2 composants vitrines pour valider visuellement.

## Implementation Details

### Files to Create/Modify
- `src/app/globals.css` — Étendre les tokens shadcn avec la palette custom (couleurs primaires, accents, neutres chauds), définir les variables CSS pour les fonts
- `src/app/[locale]/layout.tsx` — Remplacer Geist par des fonts premium (ex : **Cormorant Garamond** ou **Playfair Display** pour les titres + **Inter** ou **DM Sans** pour le corps)
- `src/components/common/Section.tsx` — Composant wrapper de section réutilisable avec espacements cohérents
- `src/app/[locale]/page.tsx` — Mettre à jour la homepage placeholder pour utiliser les nouveaux tokens (preview du design system)

### Key Functionality
- **Palette suggérée** (à valider visuellement) :
  - Primaire : tons terreux / sable / ivoire (`#F5F1EA`, `#E8DFD0`)
  - Accent : un vert profond éco (`#3D5C4D` ou similaire) ou un doré sobre
  - Texte : noir doux (`#1A1A1A`), gris chaud
  - Fond : blanc cassé / crème
- **Typographie** :
  - Titres : serif premium (Playfair Display ou Cormorant Garamond) — light/extra-light pour l'effet luxe
  - Corps : sans-serif élégante (Inter, DM Sans, ou Manrope)
  - Échelle : tailles fluides via `clamp()` pour le responsive
- **Espacements** : grille verticale généreuse (style éditorial), max-width contenu ~1200px
- **Pas de dark mode** (validé par Raymond — un seul thème light premium)

### Technologies Used
- **Tailwind CSS v4** : configuration via `@theme` dans `globals.css` (pas de `tailwind.config.ts` en v4)
- **next/font/google** : chargement optimisé des fonts
- **shadcn/ui** : surcharge des CSS variables (`--background`, `--foreground`, `--primary`, etc.)

### Architectural Patterns
- Tokens centralisés dans `globals.css` — aucune couleur hardcodée dans les composants
- Composants utilisent uniquement les classes Tailwind dérivées des tokens (ex : `bg-background`, `text-foreground`, `text-primary`)
- Convention de nommage cohérente avec shadcn pour pouvoir installer des composants additionnels sans friction

## Success Criteria
- [ ] La palette de couleurs est définie dans `globals.css` et accessible via les classes Tailwind
- [ ] Au moins 2 fonts custom (1 serif titres + 1 sans-serif corps) sont chargées via `next/font`
- [ ] La homepage placeholder reflète le nouveau design system (titres serif, palette luxe, espacements généreux)
- [ ] Aucune référence aux couleurs Geist/Tailwind par défaut dans le code applicatif
- [ ] `pnpm lint && pnpm ts && pnpm build` passent
- [ ] Visuellement : le rendu transmet "luxe éco-responsable" (à valider par capture)

## Testing & Validation

### Manual Testing Steps
1. `pnpm dev` puis ouvrir `http://localhost:3000/fr` et `/en`
2. Inspecter dans le navigateur que les fonts custom sont bien appliquées (pas de fallback)
3. Tester en responsive (mobile, tablet, desktop) — les tailles fluides doivent s'adapter
4. Vérifier le contraste WCAG AA sur les couleurs principales

### Edge Cases
- Fallback fonts si la connexion est lente
- Lisibilité des titres serif sur petits écrans
- Comportement des couleurs très claires sur écrans non calibrés

## Dependencies

**Must complete first** : aucun (peut démarrer en parallèle de 02 et 03)

**Blocks** : 04 (Global Layout), 05-10 (toutes les pages)

## Related Documentation
- **PRD** : positionnement "luxe éco-responsable", personas premium
- **ARCHI** : section "Frontend Architecture" → Tailwind v4 + shadcn/ui

---
**Estimated Time** : 2-3 heures
**Phase** : Foundation
