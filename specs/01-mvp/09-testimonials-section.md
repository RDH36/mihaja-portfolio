# Task 09: Section témoignages — Composant réutilisable

## Context
Le PRD identifie les témoignages comme **preuve sociale critique** pour une professionnelle qui débute. Cette task crée le composant réutilisable utilisé sur la homepage (Task 05) et potentiellement une page dédiée si le nombre de témoignages le justifie (> 5).

## Scope
Implémenter un composant `TestimonialsSection` réutilisable, configurable (nombre, layout), avec des cartes témoignages élégantes. Optionnellement, créer une page `/testimonials` si > 5 témoignages.

## Implementation Details

### Files to Create/Modify
- `src/components/sections/TestimonialsSection.tsx` — Composant principal réutilisable
- `src/components/sections/TestimonialCard.tsx` — Carte individuelle
- (Optionnel) `src/app/[locale]/testimonials/page.tsx` — Page dédiée si nombreux témoignages
- `messages/fr.json` + `messages/en.json` — Clés `Testimonials.*` (titre section, label "voir tous")

### Key Functionality

**TestimonialsSection** :
- Props : `limit?: number` (par défaut tous), `variant?: "grid" | "carousel"`
- Récupère les données via `getTestimonials(locale)` (Task 02)
- Layout grid responsive (1/2/3 colonnes)
- Titre de section optionnel (passé en prop ou via children)

**TestimonialCard** :
- Citation en grand (typo serif premium pour effet éditorial)
- Guillemets décoratifs
- Nom + rôle (ex : "Mariée, juin 2025")
- Lien optionnel vers le projet portfolio si `projectSlug` présent
- Hover : élévation subtile

**Page /testimonials (optionnelle, à activer si > 5 témoignages)** :
- Affiche tous les témoignages en grille
- Hero court d'intro
- CTA WhatsApp en bas

### Technologies Used
- **next-intl** : traductions
- **Server Components**
- **Tailwind v4** : grilles, typographie

### Architectural Patterns
- Le composant est **headless-friendly** : peut être réutilisé sur la homepage et la page dédiée
- Données depuis `src/content/testimonials.ts`
- Aucune dépendance à un carousel externe pour le MVP (grid simple suffit)

## Success Criteria
- [ ] `TestimonialsSection` rendu sur la homepage avec 2-3 témoignages
- [ ] Composant réutilisable avec props (limit, variant)
- [ ] Si témoignage a un `projectSlug`, lien fonctionnel vers le projet
- [ ] Responsive : 1 col mobile, 2-3 col desktop
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Voir la section sur la homepage `/fr` et `/en`
2. Cliquer sur un témoignage avec lien projet → redirection correcte
3. Tester avec `limit=2` puis sans limit

### Edge Cases
- Aucun témoignage → section masquée gracieusement (ne pas afficher de section vide)
- Témoignage très long → tronquer ou laisser scroller élégamment

## Dependencies

**Must complete first** : 01, 02, 04

**Blocks** : 05 (homepage utilise ce composant)

## Related Documentation
- **PRD** : feature "Témoignages clients"
- **ARCHI** : `src/content/testimonials.ts`

---
**Estimated Time** : 1-2 heures
**Phase** : Core
