# Technical Architecture: Mihaja Portfolio

## Architecture Overview

**Philosophy**
Site portfolio statique-first, ultra-rapide, minimaliste côté backend, premium côté frontend. Aucune complexité inutile : pas de base de données, pas d'authentification, pas de CMS dans le MVP. Le contenu vit dans le code (versionné via Git), les images sont déléguées à un CDN spécialisé, et les conversions passent par WhatsApp. L'objectif est de faire du **design et de la performance** les deux piliers — chaque ligne de code sert l'expérience visuelle ou la vitesse.

**Tech Stack Summary**
- **Framework** : Next.js (dernière version stable, App Router, React Server Components)
- **Styling** : Tailwind CSS v4 + shadcn/ui
- **Animations** : Motion (ex Framer Motion) + animations CSS natives
- **i18n** : next-intl (FR / EN)
- **Images** : Cloudinary (CDN + transformations)
- **Analytics** : PostHog
- **Contact** : WhatsApp deeplink + `mailto:` (Resend en post-MVP)
- **Déploiement** : Vercel (région CDG / Paris pour la latence Madagascar)

---

## Frontend Architecture

### Core Stack

- **Next.js (dernière version stable, App Router)**
  - **Why** : SSG/ISR natif pour un portfolio = performance maximale + SEO local Madagascar excellent. App Router pour les Server Components (zéro JS inutile côté client). i18n routing intégré.
  - **Trade-off** : Plus complexe que Astro pour un site quasi-statique, mais on gagne en flexibilité pour les futures évolutions (blog, formulaire devis, page tarifs).

- **TypeScript**
  - **Why** : Sécurité des données structurées (projets portfolio, témoignages, services), autocomplétion sur les traductions next-intl.
  - **Trade-off** : Légère verbosité, mais indispensable pour maintenir une codebase propre sur le long terme.

- **Tailwind CSS v4**
  - **Why** : v4 est plus rapide (moteur Rust), config simplifiée, parfait pour itérer vite sur le design. Aligné avec shadcn/ui.
  - **Trade-off** : Classes utilitaires verbeuses, mais on gagne en contrôle pixel-perfect.

- **shadcn/ui**
  - **Why** : Composants copiés dans le repo (pas de dépendance lourde), 100% personnalisables pour matcher l'identité « luxe éco-responsable ». Base accessible (Radix UI).
  - **Trade-off** : Plus de code à maintenir qu'une lib clé en main, mais aucune limite design.

### Animations

- **Motion (anciennement Framer Motion)**
  - **Why** : Transitions de page, parallax sur les hero, reveal au scroll, effets sur la galerie portfolio. Synonyme de « premium ».
  - **Usage limité** : Uniquement sur les moments forts (hero, transitions de section, galerie) pour ne pas alourdir le bundle.
- **CSS natif** (transitions, `@keyframes`, `view-transition-api`)
  - **Why** : Pour les hovers, micro-interactions, et tout ce qui ne nécessite pas la puissance de Motion.
  - **Trade-off** : Aucun — on prend le meilleur des deux mondes.

### State Management
- **Global State** : React Context uniquement si nécessaire (theme, langue déjà gérée par next-intl)
- **Server State** : Pas besoin (contenu statique). Si formulaire → Server Actions natives Next.js.
- **URL State** : `searchParams` natifs Next.js pour les filtres galerie portfolio (par type d'événement, par exemple).

### Data Fetching Strategy
**Server Components first**. Tout le contenu (projets, témoignages, services) est défini dans des fichiers TypeScript ou JSON dans `/src/content/`, importé directement dans les Server Components. Zéro client-side fetching dans le MVP. Les traductions sont chargées via next-intl côté serveur.

### Internationalisation
- **next-intl**
  - **Why** : Standard de facto sur App Router, support complet du routing localisé (`/fr/...` et `/en/...`), middleware pour la détection de langue, typesafe avec TypeScript.
  - **Stratégie** : Routing préfixé (`/fr` et `/en`), redirection automatique selon `Accept-Language` du navigateur, sélecteur manuel dans le header. Traductions dans `/messages/fr.json` et `/messages/en.json`.

---

## Backend Architecture

### API Layer
- **Pattern** : Aucun backend dans le MVP. Tout est statique ou server-rendered.
- **Server Actions** : Activées pour la phase Resend (post-MVP) lorsque le formulaire de contact existera.
- **Validation** : Zod (sera ajouté quand le formulaire arrivera).

### Authentication & Authorization
- **Aucune** dans le MVP. Pas de comptes utilisateurs, pas d'admin (le contenu est mis à jour via Git/code).

### Database & Data Layer
- **Aucune base de données** dans le MVP.
- **Contenu** : Fichiers TypeScript/JSON versionnés dans `/src/content/`
  - `projects.ts` — réalisations portfolio (titre, description FR/EN, photos Cloudinary IDs, date, type)
  - `testimonials.ts` — témoignages clients
  - `services.ts` — offres (coordination, organisation complète)
- **Pourquoi cette approche** : Mihaja transmet ses nouveaux projets, on les ajoute via PR + déploiement automatique. Zéro coût, zéro infrastructure, zéro risque. Si un CMS devient nécessaire plus tard (Sanity, Payload), la migration sera simple.

### Images — Cloudinary
- **Why** : Optimisation automatique (WebP/AVIF), transformations à la volée (recadrage, qualité, responsive), CDN global. Indispensable pour un portfolio photo.
- **Intégration** : `next-cloudinary` (composant `CldImage`) pour wrapper natif Next.js Image avec optimisations Cloudinary.
- **Workflow** : Upload manuel via dashboard Cloudinary → on récupère le `public_id` → on l'ajoute dans `projects.ts`.
- **Trade-off** : Dépendance externe, mais le free tier (25 GB stockage + 25 GB bande passante/mois) suffira largement pendant des mois.

---

## Infrastructure & Deployment

### Vercel
- **Why** : Intégration native Next.js, déploiements Git automatiques, Image Optimization, Edge Network, preview deployments par PR. Free tier suffisant.
- **Région** : Auto (Edge Network global), avec un focus implicite sur la latence vers Madagascar via le CDN.
- **Trade-off** : Vendor lock-in modéré, mais Next.js reste portable (Cloudflare Pages, self-host) si besoin.

### Background Jobs
- **Aucun** dans le MVP.

### Monitoring & Analytics
- **PostHog**
  - **Why** : Tracking événements custom (clics WhatsApp, vues portfolio, soumissions formulaire), heatmaps, session recordings. Free tier généreux (1 M events/mois).
  - **Métriques à tracker** :
    - Clics sur boutons WhatsApp (CTA principal)
    - Scroll depth sur les sections clés
    - Vues par projet portfolio
    - Switch FR ↔ EN
    - Sources de trafic
- **Vercel Logs** pour les erreurs runtime.

---

## Additional Services

| Service | MVP | Post-MVP |
|---------|-----|----------|
| **Email transactionnel** | `mailto:` simple | Resend (formulaire devis structuré) |
| **Storage images** | Cloudinary | Cloudinary |
| **Paiements** | ❌ | ❌ (pas prévu) |
| **CMS** | Code (TS files) | À évaluer (Sanity / Payload) si Mihaja veut éditer seule |
| **Newsletter** | ❌ | À évaluer |

---

## Architecture Decision Records

### ADR-001 : Pas de base de données dans le MVP
- **Context** : Un portfolio a besoin de stocker projets, témoignages, services. Tentation d'utiliser Sanity, Payload, ou Postgres dès le départ.
- **Décision** : Tout le contenu vit dans des fichiers TypeScript versionnés.
- **Alternatives évaluées** : Sanity (CMS headless), Payload CMS, Notion API, Markdown + MDX
- **Rationale** : Mihaja débute, le volume de contenu est faible, les mises à jour seront peu fréquentes. Une PR + redéploiement = 30 secondes. Aucun coût, aucune complexité, aucune surface d'attaque. On migre vers un CMS le jour où Mihaja veut éditer elle-même.
- **Conséquences** : Mihaja dépend du dev pour publier — acceptable au démarrage, deviendra une friction à terme (signal pour migrer).

### ADR-002 : Cloudinary plutôt que Vercel Blob ou images locales
- **Context** : Un portfolio photo demande beaucoup d'images haute qualité, optimisées multi-formats (mobile/desktop), multiples tailles.
- **Décision** : Cloudinary CDN.
- **Alternatives évaluées** : `/public` local (alourdit le repo Git), Vercel Blob (cher au-delà du free tier, moins de transformations), S3 + CloudFront (sur-engineering)
- **Rationale** : Cloudinary est spécialisé image, transformations à la volée, free tier large, intégration Next.js excellente.
- **Conséquences** : Dépendance externe + workflow d'upload via dashboard.

### ADR-003 : WhatsApp deeplink comme conversion principale (pas de formulaire structuré)
- **Context** : Le PRD identifie WhatsApp comme canal #1 à Madagascar.
- **Décision** : Bouton WhatsApp avec message pré-rempli (`https://wa.me/...?text=...`) + `mailto:` en backup. Pas de formulaire dans le MVP.
- **Alternatives évaluées** : Formulaire React Hook Form + Resend, widget tiers (Tally, Typeform)
- **Rationale** : Friction minimale = conversion maximale. Mihaja gère déjà ses leads sur WhatsApp Business. Un formulaire ajoute une étape inutile.
- **Conséquences** : Pas de tracking de conversion en base, mais PostHog suit les clics sur le bouton (signal suffisant). Resend sera ajouté quand on voudra qualifier les leads avant WhatsApp.

### ADR-004 : next-intl pour FR/EN
- **Context** : Site bilingue obligatoire (PRD).
- **Décision** : next-intl avec routing préfixé `/fr` et `/en`.
- **Alternatives évaluées** : next-i18next (déprécié pour App Router), Paraglide JS, solution custom
- **Rationale** : Standard App Router, typesafe, SEO friendly (URLs distinctes par langue), middleware de redirection robuste.
- **Conséquences** : Toutes les pages doivent être conçues en double, traductions à maintenir dans 2 fichiers JSON.

### ADR-005 : PostHog au lieu de Google Analytics ou Vercel Analytics
- **Context** : Le PRD a des success metrics précis (taux de clic WhatsApp, demandes qualifiées, etc.).
- **Décision** : PostHog.
- **Alternatives évaluées** : Vercel Analytics (basique), Plausible (simple mais peu d'événements), Google Analytics (lourd, intrusif)
- **Rationale** : Tracking d'événements custom + heatmaps + session recordings. Permet de comprendre POURQUOI les visiteurs cliquent (ou non) sur WhatsApp.
- **Conséquences** : Léger script JS supplémentaire (~30 KB), à charger en lazy load.

---

## Folder Structure

```
mihaja-portfolio/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx           # Layout localisé (header, footer)
│   │   │   ├── page.tsx             # Homepage
│   │   │   ├── about/page.tsx       # À propos
│   │   │   ├── services/page.tsx    # Services
│   │   │   ├── portfolio/
│   │   │   │   ├── page.tsx         # Galerie
│   │   │   │   └── [slug]/page.tsx  # Détail projet
│   │   │   └── contact/page.tsx     # Contact
│   │   ├── globals.css
│   │   └── layout.tsx               # Root layout
│   │
│   ├── components/
│   │   ├── ui/                      # shadcn/ui (button, card, dialog...)
│   │   ├── layout/                  # Header, Footer, LanguageSwitcher
│   │   ├── sections/                # Hero, About, Services, Portfolio, Testimonials
│   │   ├── portfolio/               # ProjectCard, Gallery, Lightbox
│   │   └── common/                  # WhatsAppButton (flottant), CldImage wrapper
│   │
│   ├── content/
│   │   ├── projects.ts              # Données projets portfolio
│   │   ├── testimonials.ts          # Données témoignages
│   │   └── services.ts              # Données services
│   │
│   ├── lib/
│   │   ├── cloudinary.ts            # Helpers Cloudinary
│   │   ├── whatsapp.ts              # Génération URL WhatsApp
│   │   └── utils.ts                 # cn(), helpers divers
│   │
│   ├── i18n/
│   │   ├── routing.ts               # Config next-intl
│   │   └── request.ts               # Server config
│   │
│   └── middleware.ts                # Middleware next-intl
│
├── messages/
│   ├── fr.json                      # Traductions françaises
│   └── en.json                      # Traductions anglaises
│
├── public/
│   ├── favicon.ico
│   └── og-image.jpg                 # Image Open Graph
│
├── .env.local                       # Cloudinary keys, PostHog key, WhatsApp number
├── components.json                  # Config shadcn/ui
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── PRD.md
└── ARCHI.md
```

**Note clean code** : chaque fichier ≤ 250 lignes, chaque dossier ≤ 7 fichiers. Si `components/sections/` dépasse, on découpe par page (`sections/home/`, `sections/about/`, etc.).

---

## Cost Estimation

### Coût mensuel au lancement (trafic faible)
| Service | Coût |
|---------|------|
| Vercel Hobby | **0 €** |
| Cloudinary Free | **0 €** |
| PostHog Free (1M events/mois) | **0 €** |
| Domaine `.com` ou `.mg` | ~1 € / mois (12 €/an) |
| **Total** | **~1 € / mois** |

### Coût à l'échelle (trafic élevé, post-MVP)
- Vercel Pro : 20 $/mois (si dépassement bande passante)
- Cloudinary Plus : 99 $/mois (si > 25 GB bande passante)
- Resend : 0 $ (free tier 3000 emails/mois) → 20 $/mois si dépassement
- PostHog : reste gratuit jusqu'à 1M events/mois
- **Total à l'échelle** : 0 → 140 $/mois selon usage

### Free Tier Limits à surveiller
- **Vercel** : 100 GB bande passante/mois, 100h build/mois
- **Cloudinary** : 25 GB stockage, 25 GB bande passante/mois, 25 000 transformations/mois
- **PostHog** : 1M events/mois, 5000 session recordings/mois
- **Vercel Image Optimization** : 1000 sources/mois (utiliser Cloudinary pour éviter ce quota)

---

## Implementation Priority

### Phase 1 — Foundation (setup technique)
1. Initialiser Next.js (dernière version) + TypeScript + Tailwind v4
2. Installer shadcn/ui (init + composants de base : button, card, dialog, sheet)
3. Configurer next-intl (routing, middleware, fichiers messages vides)
4. Setup Cloudinary (compte + variables d'env + helper `cloudinary.ts`)
5. Setup PostHog (provider + tracking événements de base)
6. Définir le design system : couleurs (palette luxe éco), typo, espacements dans `globals.css` et `tailwind.config.ts`
7. Layout global : Header + Footer + LanguageSwitcher + bouton WhatsApp flottant

### Phase 2 — Pages Core
1. **Homepage** : Hero + CTA WhatsApp + sections résumées (services, portfolio teaser, témoignages, about teaser)
2. **About** : Histoire de Mihaja, vision éco-responsable, photo
3. **Services** : 2 offres (coordination, organisation complète) avec détails
4. **Portfolio** : Galerie filtrable par type d'événement + page détail projet `[slug]`
5. **Contact** : WhatsApp + mailto + réseaux sociaux + carte Madagascar

### Phase 3 — Contenu & Polish
1. Intégrer les vraies photos via Cloudinary
2. Rédiger / intégrer les traductions FR + EN complètes
3. Animations Motion sur les sections clés (hero parallax, reveal au scroll, transitions galerie)
4. SEO : metadata par page, Open Graph, sitemap.xml, robots.txt, JSON-LD LocalBusiness
5. Optimisation Lighthouse (objectif 95+ sur Performance, Accessibility, SEO)

### Phase 4 — Lancement & Mesure
1. Configuration domaine + DNS + déploiement Vercel production
2. Activation tracking PostHog complet (événements custom)
3. Test multi-device + multi-navigateur
4. Soumission Google Search Console + indexation
5. Recueil feedback Mihaja + premiers visiteurs

### Phase 5 — Post-MVP (selon besoins)
- Resend + formulaire de devis structuré
- Blog (MDX ou CMS)
- Page tarifs / packs
- FAQ
- CMS si Mihaja veut éditer seule (Sanity / Payload)
- Pages dédiées par type d'événement (SEO long-tail)
