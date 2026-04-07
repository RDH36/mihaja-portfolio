# Task 08: Pages Portfolio — Galerie filtrable + détail projet

## Context
Le portfolio est le **cœur de la conversion visuelle** (PRD). Il doit donner envie, montrer le style, et encourager le contact. Cette task crée la galerie filtrable par catégorie (mariage, corporate, privé...) et la page détail de chaque projet avec sa galerie d'images.

## Scope
Implémenter `/portfolio` (galerie avec filtres par catégorie via searchParams) et `/portfolio/[slug]` (page détail avec hero, description, galerie d'images, projet suivant/précédent, CTA WhatsApp).

## Implementation Details

### Files to Create/Modify
- `src/app/[locale]/portfolio/page.tsx` — Page galerie (Server Component)
- `src/app/[locale]/portfolio/[slug]/page.tsx` — Page détail projet
- `src/components/portfolio/PortfolioGrid.tsx` — Grille responsive de projets
- `src/components/portfolio/ProjectCard.tsx` — Carte projet (image, titre, catégorie)
- `src/components/portfolio/CategoryFilter.tsx` — Filtre par catégorie (Client Component, gère les searchParams)
- `src/components/portfolio/ProjectHero.tsx` — Hero de la page détail (image principale + titre + meta)
- `src/components/portfolio/ProjectGallery.tsx` — Galerie d'images du projet (grille ou masonry, lightbox)
- `src/components/portfolio/ProjectNav.tsx` — Navigation projet précédent/suivant
- `messages/fr.json` + `messages/en.json` — Clés `Portfolio.*`

### Key Functionality

**Page galerie `/portfolio`** :
- Lit `searchParams.category` (ou tous si absent)
- Filtre les projets via `getProjects({ category, locale })`
- Affiche `CategoryFilter` (chips cliquables : All, Mariage, Corporate, Privé)
- `PortfolioGrid` rend tous les projets filtrés
- Au clic sur une catégorie → met à jour `searchParams` (pas de reload, navigation soft)

**ProjectCard** :
- Image cover via `CldImage` preset `cover`
- Titre + catégorie en overlay au hover
- Lien vers `/portfolio/[slug]` (via `Link` localisé)
- Tracke `portfolio_card_click` avec slug

**Page détail `/portfolio/[slug]`** :
- `generateStaticParams` pour pré-générer toutes les pages projets (SSG)
- `generateMetadata` dynamique (titre + OG image depuis Cloudinary)
- Si slug introuvable → `notFound()`
- Hero : image principale grand format + titre + date + lieu + catégorie
- Description longue (`fullDescription`)
- Liste de `highlights` si présents
- `ProjectGallery` : grille des images du projet
- `ProjectNav` : flèches projet précédent/suivant
- CTA WhatsApp : "Inspiré par ce projet ? Parlons-en" (`source: "project_<slug>"`)
- Tracke `portfolio_view` au mount

**ProjectGallery** :
- Layout grid responsive (2/3 colonnes)
- Lightbox au clic (utiliser shadcn `Dialog` ou lib légère)
- Lazy loading natif Next.js Image / Cloudinary

**CategoryFilter** :
- Client Component
- Boutons/chips de catégories
- Catégorie active surlignée
- Au clic : `router.push("/portfolio?category=wedding")` via `@/i18n/navigation`

### Technologies Used
- **next-intl** : navigation localisée, traductions
- **next-cloudinary** : `CldImage` avec presets `cover`, `gallery`, `hero`
- **shadcn/ui** : `Dialog` pour la lightbox, `Button` pour les filtres
- **Server Components** pour la page galerie et détail (SSG)
- **Client Component** pour CategoryFilter et lightbox

### Architectural Patterns
- SSG pour les pages détail (`generateStaticParams`)
- URL state pour les filtres (pas de state global)
- Données depuis `src/content/projects.ts`
- Métadonnées OG dynamiques avec image Cloudinary

## Success Criteria
- [ ] `/fr/portfolio` et `/en/portfolio` listent tous les projets
- [ ] Filtre par catégorie fonctionne et préserve l'URL (`?category=wedding`)
- [ ] Cliquer sur un projet ouvre `/fr/portfolio/[slug]`
- [ ] Page détail affiche toutes les images de la galerie
- [ ] Lightbox fonctionne au clic sur une image
- [ ] Slug invalide → 404 propre
- [ ] Navigation projet suivant/précédent fonctionne
- [ ] Tracking PostHog `portfolio_view` et `whatsapp_click`
- [ ] `pnpm lint && pnpm ts && pnpm build` passent (toutes les pages SSG générées)

## Testing & Validation

### Manual Testing Steps
1. `/fr/portfolio` → vérifier la grille
2. Cliquer sur une catégorie → URL et grille mises à jour
3. Cliquer sur un projet → page détail
4. Cliquer sur une image → lightbox
5. Tester navigation suivant/précédent
6. Tester `/fr/portfolio/inexistant` → 404
7. Vérifier que `pnpm build` pré-génère bien toutes les pages projets

### Edge Cases
- Projet sans gallery (que cover) → galerie cachée
- Projet sans précédent ou suivant → bouton désactivé
- Catégorie inexistante dans searchParams → ignore et affiche tout

## Dependencies

**Must complete first** : 01, 02, 03, 04

**Blocks** : 05 (homepage utilise PortfolioTeaser qui lui ressemble — peut s'inspirer de cette task)

## Related Documentation
- **PRD** : feature "Portfolio / Galerie de réalisations"
- **ARCHI** : `src/components/portfolio/`, ADR-002 Cloudinary

---
**Estimated Time** : 3 heures
**Phase** : Core
