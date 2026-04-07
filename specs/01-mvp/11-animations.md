# Task 11: Animations Motion — Polish premium

## Context
L'archi (ARCHI.md → "Animations") prévoit Motion + CSS pour donner au site une **sensation premium**. Les animations sont cruciales pour le positionnement luxe : transitions fluides, reveals élégants, parallax subtil. À implémenter en **dernier** sur les pages déjà fonctionnelles.

## Scope
Ajouter des animations sur les moments forts du site sans alourdir le bundle : hero parallax, reveal au scroll des sections, transitions de page douces, micro-interactions sur les cartes portfolio.

## Implementation Details

### Files to Create/Modify
- `src/components/common/Reveal.tsx` — Composant wrapper qui anime ses children au scroll (fade + slide up)
- `src/components/common/PageTransition.tsx` — Transition de page (optionnel, via View Transitions API ou Motion)
- `src/components/sections/HomeHero.tsx` — Ajouter parallax léger sur l'image hero
- `src/components/portfolio/ProjectCard.tsx` — Hover animation soignée (zoom image, fade overlay)
- Plusieurs sections déjà créées — wrapper certaines avec `<Reveal>`

### Key Functionality

**Composant `Reveal`** (réutilisable) :
- Props : `delay?`, `direction?` ("up" | "down" | "left" | "right"), `once?` (default true)
- Utilise Motion's `useInView` ou `whileInView`
- Animation par défaut : opacity 0 → 1 + translate Y 20px → 0
- Easing premium (ex: `[0.22, 1, 0.36, 1]`)
- Respecte `prefers-reduced-motion` (accessibility)

**Hero parallax** :
- Image hero translate Y au scroll (effet subtil, max 50px)
- Utilise Motion `useScroll` + `useTransform`

**ProjectCard hover** :
- Image scale 1.05 au hover (transition douce 400ms)
- Overlay sombre avec titre fade-in
- Cursor pointer

**Reveals scroll** :
- Wrapper les titres de sections, images, cartes avec `<Reveal>`
- Stagger entre les enfants d'une grille (ex: cartes portfolio apparaissent une par une)

**View Transitions** (optionnel) :
- Utiliser l'API native View Transitions de Next 16 pour les navigations entre pages portfolio (image qui "vole" vers la page détail)

### Technologies Used
- **Motion** : `motion` import (anciennement `framer-motion`), `useInView`, `useScroll`, `useTransform`, `whileInView`
- **CSS natif** : transitions hover, `prefers-reduced-motion` media query
- **View Transitions API** : optionnel, support natif Next 16

### Architectural Patterns
- Animations limitées aux moments forts (hero, sections clés, hover) — pas partout
- Composants client uniquement où nécessaire (les animations sont client-only)
- Le composant `<Reveal>` est le pattern principal pour ne pas dupliquer la logique partout
- **Toujours** respecter `prefers-reduced-motion`

## Success Criteria
- [ ] Composant `<Reveal>` créé et utilisé sur ≥ 5 sections
- [ ] Hero homepage a un parallax subtil
- [ ] Cartes portfolio ont une hover animation soignée
- [ ] Aucune animation gênante sur mobile (fluidité 60 fps)
- [ ] `prefers-reduced-motion: reduce` désactive les animations non-essentielles
- [ ] Bundle JS reste raisonnable (Motion ne doit pas exploser le poids — vérifier `pnpm build`)
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Scroller toute la homepage et chaque page → vérifier les reveals
2. Activer "Reduce motion" dans les préférences OS → vérifier que les animations sont désactivées/réduites
3. Tester sur mobile réel (pas juste devtools) → fluidité
4. Vérifier la taille du bundle dans `pnpm build` — pas d'augmentation drastique

### Edge Cases
- Connexion lente → animations ne doivent pas bloquer le rendu
- Multiples Reveals sur une même page → pas de jank
- SSR : les animations ne doivent pas causer de hydration mismatch

## Dependencies

**Must complete first** : 05-10 (toutes les pages doivent exister avant d'animer)

**Blocks** : 12 (SEO/Lighthouse — les perfs dépendent des animations)

## Related Documentation
- **ARCHI** : section "Animations" (Motion + CSS, usage limité)

---
**Estimated Time** : 2-3 heures
**Phase** : Polish
