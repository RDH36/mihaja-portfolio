# Implementation Tasks — Mihaja Portfolio

## Project Summary

**From PRD** : Portfolio bilingue (FR/EN) pour Mihaja, organisatrice d'événements **luxe éco-responsable** à Madagascar. Conversion principale via WhatsApp. Personas : particulières premium + décideurs corporate.

**Stack (depuis ARCHI)** : Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4 + shadcn/ui + next-intl + Motion + next-cloudinary + PostHog. Déploiement Vercel. Pas de DB / auth / CMS dans le MVP — contenu en TypeScript dans `src/content/`.

**Current State** :
- ✅ Phase 1 (bootstrap) : Next.js 16, TS, Tailwind v4, shadcn/ui, next-intl FR/EN, structure dossiers, homepage placeholder, lint+ts+build OK
- 🚧 Reste : design system, contenu, layout global, sections, pages, animations, SEO, déploiement

## Task Execution Guidelines

- Lire la task complète avant de commencer
- Vérifier que les dépendances sont remplies
- Suivre les patterns ARCHI.md (i18n, contenu en TS files, Cloudinary, conventions Next 16)
- Valider chaque task contre ses Success Criteria
- Avant de passer à la suivante : `pnpm lint && pnpm ts && pnpm build`
- Respecter les règles globales : max 250 lignes/fichier, max 7 fichiers/dossier

## MVP Tasks (`specs/01-mvp/`)

### Phase 1 — Foundation (compléter le bootstrap)

- [ ] `01-design-system.md` — Design system : palette luxe éco, typographie premium, tokens Tailwind v4
- [ ] `02-content-data-layer.md` — Types TS + fichiers de données (projects, services, testimonials)
- [ ] `03-cloudinary-posthog-setup.md` — Intégration Cloudinary (CldImage wrapper) + PostHog (provider + tracking helpers)
- [ ] `04-global-layout.md` — Header, Footer, LanguageSwitcher, bouton WhatsApp flottant

### Phase 2 — Pages Core

- [ ] `05-homepage.md` — Homepage : hero impact, sections résumées (services, portfolio teaser, à propos teaser, témoignages teaser, CTA WhatsApp)
- [ ] `06-about-page.md` — Page À propos : histoire de Mihaja, vision éco-responsable, photo
- [ ] `07-services-page.md` — Page Services : coordination jour J + organisation complète détaillées
- [ ] `08-portfolio-pages.md` — Page Portfolio (galerie filtrable) + page détail projet `[slug]`
- [ ] `09-testimonials-section.md` — Section témoignages réutilisable (homepage + page dédiée si > 5)
- [ ] `10-contact-page.md` — Page Contact : WhatsApp + mailto + réseaux sociaux + carte Madagascar

### Phase 3 — Polish

- [ ] `11-animations.md` — Animations Motion sur les sections clés (hero parallax, reveals au scroll, transitions galerie)
- [ ] `12-seo-metadata.md` — Metadata par page, Open Graph, sitemap, robots, JSON-LD LocalBusiness, optimisation Lighthouse

### Phase 4 — Launch

- [ ] `13-production-deploy.md` — Déploiement Vercel, domaine, DNS, variables d'env, tracking PostHog complet, Search Console

## Dependency Map

```
01-design-system ──┬──> 04-global-layout ──┬──> 05-homepage ──┐
                   │                       ├──> 06-about-page │
02-content-data ───┤                       ├──> 07-services   ├──> 11-animations ──> 12-seo ──> 13-deploy
                   │                       ├──> 08-portfolio  │
03-cloudinary +    ┘                       ├──> 09-testimonials
   posthog                                 └──> 10-contact ───┘
```

**Parallélisable** : 01, 02, 03 peuvent être faits en parallèle. Les pages (05-10) peuvent être réparties une fois 04 terminé.

## PRD Coverage

| Feature PRD | Task |
|-------------|------|
| Hero + CTA WhatsApp | 04 (bouton flottant) + 05 (hero homepage) |
| À propos vision éco | 06 |
| Services (coordination + org complète) | 07 |
| Portfolio / galerie | 08 |
| Témoignages | 09 |
| Contact multi-canal | 10 |
| Bilinguisme FR/EN | déjà fait (Phase 1) — synchro continue dans chaque task |
| SEO local Madagascar | 12 |
| Tracking PostHog metrics | 03 (setup) + 13 (events complets) |

## Total Estimated Time

**~25-35 heures** au total pour le MVP complet (13 tasks × 2h en moyenne).
