# Task 03: Cloudinary & PostHog — Intégrations infra

## Context
Le portfolio repose sur **Cloudinary** pour la gestion des images (ADR-002) et **PostHog** pour le tracking des metrics du PRD (clics WhatsApp, scroll depth, vues portfolio). Cette task pose les wrappers et providers nécessaires pour que les tasks suivantes puissent simplement consommer ces outils.

## Scope
Configurer Cloudinary (compte, env, wrapper `<CldImage>` typé), configurer PostHog (provider client, helper `track`), créer les variables d'environnement et un fichier `.env.example`.

## Implementation Details

### Files to Create/Modify
- `.env.local` — Variables d'environnement réelles (à remplir hors Git)
- `.env.example` — Template versionné, sans valeurs sensibles
- `src/lib/cloudinary.ts` — Helpers Cloudinary (URL builder, presets de transformations)
- `src/components/common/CldImage.tsx` — Wrapper typé autour de `next-cloudinary` `<CldImage>` avec presets (cover, gallery, thumbnail)
- `src/lib/posthog.ts` — Init PostHog client + helper `track(event, properties)`
- `src/components/common/PostHogProvider.tsx` — Provider React qui initialise PostHog au chargement (client component)
- `src/app/[locale]/layout.tsx` — Wrapper avec `PostHogProvider`

### Key Functionality

**Variables d'environnement** :
```bash
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_WHATSAPP_NUMBER=261...
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
NEXT_PUBLIC_SITE_URL=https://mihaja-portfolio.vercel.app
```

**Wrapper `CldImage`** :
- Props typées : `publicId`, `alt`, `preset` ("cover" | "gallery" | "thumbnail" | "hero")
- Mapping preset → transformations Cloudinary (qualité auto, format auto, dimensions)
- Fallback gracieux si `publicId` manquant
- Chargement prioritaire (`priority`) pour les hero images

**Helper PostHog `track`** :
- `track("whatsapp_click", { source: "hero" | "floating" | "contact" })`
- `track("portfolio_view", { project_slug })`
- `track("language_switch", { from, to })`
- `track("section_view", { section_name })`

**PostHogProvider** :
- Init au mount avec `posthog.init(key, { api_host, capture_pageview: false })`
- Capture manuelle des pageviews côté client (pour gérer le routing localisé)
- Désactivé en dev par défaut (configurable)

### Technologies Used
- **next-cloudinary** : composant `<CldImage>` officiel
- **posthog-js** : SDK client
- Server Components compatibles : le provider est isolé en client component

### Architectural Patterns
- Aucune image dans le code applicatif n'utilise `next/image` directement (sauf assets statiques `/public`) — toujours `CldImage`
- Aucun appel direct à `posthog.capture()` dans les composants — passer par `track()` qui centralise les events
- Variables d'env exposées via `NEXT_PUBLIC_*` (toutes côté client)

## Success Criteria
- [ ] `.env.example` versionné, `.env.local` créé localement (placeholders OK pour le moment)
- [ ] `CldImage` wrapper fonctionne avec un `publicId` de test (image cloudinary publique de démo)
- [ ] PostHog s'initialise au chargement et capture une pageview manuelle
- [ ] `track("test_event")` apparaît dans le dashboard PostHog (ou logue en dev si pas de clé)
- [ ] `pnpm lint && pnpm ts && pnpm build` passent
- [ ] Le bundle client n'explose pas (PostHog ~30 KB acceptable)

## Testing & Validation

### Manual Testing Steps
1. Créer un compte Cloudinary gratuit, récupérer le `cloud_name`, le mettre dans `.env.local`
2. Tester `CldImage` avec un `publicId` Cloudinary de démo (`samples/landscapes/nature-mountains` par exemple)
3. Créer un compte PostHog (cloud EU), récupérer la clé projet
4. Cliquer sur un élément trackant → vérifier dans PostHog "Live events"

### Edge Cases
- Variables d'env manquantes → log d'erreur clair, pas de crash
- PostHog bloqué par adblocker → fallback silencieux
- Image Cloudinary inexistante → placeholder ou `alt` text visible

## Dependencies

**Must complete first** : aucun (parallélisable avec 01 et 02)

**Blocks** : 04 (le bouton WhatsApp tracke via PostHog), 08 (portfolio utilise CldImage massivement), 13 (events tracking complet)

## Related Documentation
- **PRD** : success metrics (taux clic WhatsApp, vues portfolio)
- **ARCHI** : ADR-002 (Cloudinary), ADR-005 (PostHog)

---
**Estimated Time** : 2 heures
**Phase** : Foundation
