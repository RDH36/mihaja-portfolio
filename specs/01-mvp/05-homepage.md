# Task 05: Homepage — Hero impact + sections résumées

## Context
La homepage est la **vitrine principale**. Elle doit en 5 secondes transmettre le positionnement luxe éco, donner envie d'explorer, et conduire vers WhatsApp. Elle reprend des **teasers** des autres sections (services, portfolio, à propos, témoignages) avec des liens vers les pages dédiées.

## Scope
Implémenter la homepage complète : hero pleine hauteur, section services teaser, portfolio teaser (3-4 projets), section à propos teaser, témoignages carousel/grid, CTA WhatsApp final.

## Implementation Details

### Files to Create/Modify
- `src/app/[locale]/page.tsx` — Compose les sections
- `src/components/sections/HomeHero.tsx` — Hero pleine hauteur avec image Cloudinary, titre, sous-titre, CTA
- `src/components/sections/ServicesTeaser.tsx` — Aperçu des 2 services + lien vers page Services
- `src/components/sections/PortfolioTeaser.tsx` — Grille de 3-4 projets featured + lien vers Portfolio
- `src/components/sections/AboutTeaser.tsx` — Bloc avec photo de Mihaja + extrait de bio + lien vers À propos
- `src/components/sections/TestimonialsTeaser.tsx` — Carousel ou grille de 2-3 témoignages
- `src/components/sections/HomeCta.tsx` — Section finale avec CTA WhatsApp pleine largeur
- `messages/fr.json` + `messages/en.json` — Ajouter clés `Home.*` pour chaque section

### Key Functionality

**HomeHero** :
- Image hero pleine hauteur (`min-h-screen`) via `CldImage` preset `hero`
- Overlay sombre subtil pour la lisibilité du texte
- Titre principal serif premium (extrait depuis `messages`)
- Sous-titre élégant
- CTA WhatsApp `variant="hero"`
- Indicateur de scroll (flèche animée) en bas

**ServicesTeaser** :
- 2 cartes (coordination jour J + organisation complète)
- Issu de `getServices(locale)` (Task 02)
- Chaque carte : titre + tagline + lien "En savoir plus" vers `/services`

**PortfolioTeaser** :
- Grille responsive (1/2/3 colonnes selon breakpoint)
- 3-4 projets featured (les plus récents ou marqués `featured`)
- Chaque carte : `CldImage` preset `cover` + titre + catégorie
- Hover : zoom subtil + overlay
- Lien "Voir toutes les réalisations" vers `/portfolio`

**AboutTeaser** :
- Layout 2 colonnes (image + texte) qui passe en stack mobile
- Image de Mihaja (`CldImage`)
- Extrait court de la bio (max 3 paragraphes)
- Citation/quote en évidence sur la vision éco-responsable
- Lien "En savoir plus" vers `/about`

**TestimonialsTeaser** :
- 2-3 témoignages issus de `getTestimonials(locale)`
- Layout grid ou carousel simple (sans lib si possible)
- Citation + nom + rôle

**HomeCta** :
- Section pleine largeur, fond contrasté
- Titre incitatif ("Parlons de votre événement" / "Let's talk about your event")
- Bouton WhatsApp `variant="inline"` large
- Tracke `whatsapp_click` avec source `home_cta`

### Technologies Used
- **next-intl** : `getTranslations`, `setRequestLocale`
- **next-cloudinary** : `CldImage` pour toutes les images
- **Server Components** par défaut (sauf carousel si interactif)
- **Tailwind v4** : grilles responsives, espacements généreux

### Architectural Patterns
- Chaque section est un composant indépendant (max 250 lignes), composable
- Aucune logique de fetching async — tout vient de `src/content/` synchrone
- Les sections peuvent être réorganisées sans casser l'app
- Les images hero sont en `priority` pour les Core Web Vitals

## Success Criteria
- [ ] Homepage `/fr` et `/en` rendent toutes les sections sans erreur
- [ ] Hero plein écran avec CTA WhatsApp fonctionnel
- [ ] Teasers Services, Portfolio, About, Testimonials affichent du vrai contenu (depuis `src/content/`)
- [ ] Tous les liens internes utilisent `Link` de `@/i18n/navigation`
- [ ] Responsive : tout est lisible et beau sur mobile (375px) et desktop (1440px)
- [ ] Lighthouse Performance > 85 sur la homepage
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Naviguer sur `/fr` → vérifier le rendu de toutes les sections
2. Switcher en `/en` → vérifier les traductions
3. Tester chaque CTA WhatsApp → tracking PostHog visible
4. Tester en mobile (375px) et tablet (768px)
5. Cliquer sur les liens "Voir plus" → ils mènent aux bonnes pages (404 OK pour le moment, implémentées dans tasks suivantes)

### Edge Cases
- Aucun témoignage dans `src/content/` → section masquée gracieusement
- Image Cloudinary lente → skeleton ou blur placeholder
- Texte très long en EN qui casse la mise en page

## Dependencies

**Must complete first** : 01 (design system), 02 (content data), 03 (CldImage + PostHog), 04 (layout global)

**Blocks** : aucun directement, mais les liens "Voir plus" pointent vers les pages 06-10

## Related Documentation
- **PRD** : feature "Hero impactful avec CTA WhatsApp", user journey primary
- **ARCHI** : structure `src/components/sections/`

---
**Estimated Time** : 3 heures
**Phase** : Core
