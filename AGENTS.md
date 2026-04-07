<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Mihaja Portfolio — Project Guide

Site portfolio bilingue (FR/EN) pour Mihaja, organisatrice d'événements luxe et éco-responsable à Madagascar. Voir `PRD.md` (vision produit) et `ARCHI.md` (décisions techniques).

## Stack

- **Next.js 16** (App Router, RSC, Turbopack)
- **React 19**
- **TypeScript** strict
- **Tailwind CSS v4** + **shadcn/ui** (composants copiés dans `src/components/ui/`)
- **next-intl 4** — i18n FR/EN avec routing préfixé
- **Motion** — animations premium
- **next-cloudinary** — images via CDN Cloudinary
- **PostHog** — analytics et tracking
- **pnpm** — package manager
- **Vercel** — déploiement cible

⚠️ Pas de DB, pas d'auth, pas de CMS, pas de TanStack Query dans le MVP. Le contenu vit dans `src/content/` (TypeScript versionné).

## Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx       # Layout localisé (html/body, NextIntlClientProvider)
│   │   └── page.tsx         # Homepage
│   ├── globals.css          # Tailwind v4 + design tokens
│   └── favicon.ico
├── components/
│   ├── ui/                  # shadcn/ui (button, card, dialog, sheet, sonner)
│   ├── layout/              # Header, Footer, LanguageSwitcher
│   ├── sections/            # Hero, About, Services, Portfolio, Testimonials
│   ├── portfolio/           # ProjectCard, Gallery, Lightbox
│   └── common/              # WhatsAppButton, CldImage wrapper
├── content/                 # projects.ts, services.ts, testimonials.ts
├── i18n/
│   ├── routing.ts
│   ├── navigation.ts        # Link / useRouter localisés
│   └── request.ts
├── lib/
│   └── utils.ts
└── proxy.ts                 # next-intl middleware (renommé "proxy" en Next 16)

messages/
├── fr.json
└── en.json
```

**Règles clean code globales** : max 250 lignes par fichier, max 7 fichiers par dossier.

## Scripts

```bash
pnpm dev       # Dev (Turbopack)
pnpm build     # Build production
pnpm start     # Start production
pnpm lint      # ESLint
pnpm ts        # tsc --noEmit
```

Avant chaque commit important : `pnpm lint && pnpm ts && pnpm build`.

## Conventions

### i18n (next-intl)
- Toutes les routes sont sous `[locale]`. Pas de root layout — seul `[locale]/layout.tsx` rend `<html>/<body>`.
- **Toujours** appeler `setRequestLocale(locale)` en haut de chaque page Server Component pour activer le SSG.
- Importer `Link`, `useRouter`, `usePathname` depuis `@/i18n/navigation`, **jamais** depuis `next/link` ou `next/navigation`.
- Toutes les chaînes UI passent par `messages/fr.json` et `messages/en.json` — toujours synchroniser les deux fichiers.

### Next.js 16 spécificités
- Le fichier `middleware.ts` est renommé en `proxy.ts` (nouvelle convention Next 16). C'est intentionnel.
- `params` est une `Promise` à `await` dans les pages : `params: Promise<{ locale: string }>`.
- Turbopack activé par défaut en dev et build.

### Images
- Toujours utiliser `next-cloudinary` (`<CldImage />`) pour les images de contenu (portfolio, hero, à propos).
- `next/image` réservé aux assets locaux dans `/public` (favicon, og-image).

### Contenu
- Ne **jamais** hardcoder du texte UI dans les composants — passer par `useTranslations` (client) ou `getTranslations` (server).
- Données structurées (projets, services, témoignages) dans `src/content/*.ts`, typées strictement.

### WhatsApp
- CTA principal du site.
- Helper : `https://wa.me/<numero>?text=<message-encodé>`. À centraliser dans `src/lib/whatsapp.ts`.
- Numéro réel dans `.env.local` (`NEXT_PUBLIC_WHATSAPP_NUMBER`).

## Variables d'environnement attendues

```bash
# .env.local (à créer)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
NEXT_PUBLIC_WHATSAPP_NUMBER=261...
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
```

## État actuel

✅ Phase 1 (Foundation) — terminée :
- Next.js 16 + TS + Tailwind v4 + shadcn/ui initialisés
- next-intl configuré (routing FR/EN, messages, proxy, navigation localisée)
- Homepage placeholder fonctionnelle aux URLs `/fr` et `/en`
- Lint, TypeScript et build OK

🔜 **Prochaine étape** : Phase 2 du plan ARCHI — design system (couleurs luxe éco, typographie) puis implémentation des sections (Hero, About, Services, Portfolio, Témoignages, Contact).
