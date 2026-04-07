# Task 04: Global Layout — Header, Footer, LanguageSwitcher, WhatsApp flottant

## Context
Toutes les pages du site partagent un layout cohérent : un header avec navigation et sélecteur de langue, un footer avec liens et infos de contact, et un bouton WhatsApp flottant omniprésent (CTA principal du PRD). Cette task pose ce squelette qui sera utilisé par toutes les pages des tasks suivantes.

## Scope
Implémenter le Header (logo + nav + LanguageSwitcher), le Footer (liens + réseaux sociaux + copyright), le LanguageSwitcher fonctionnel (FR ↔ EN avec préservation du chemin), et le bouton WhatsApp flottant. Intégrer le tout dans `[locale]/layout.tsx`.

## Implementation Details

### Files to Create/Modify
- `src/components/layout/Header.tsx` — Header sticky/fixed avec logo Mihaja, nav links, LanguageSwitcher
- `src/components/layout/Footer.tsx` — Footer multi-colonnes (à propos court, nav, contact, social, copyright)
- `src/components/layout/LanguageSwitcher.tsx` — Toggle FR/EN client component (utilise `usePathname` + `useRouter` de `@/i18n/navigation`)
- `src/components/layout/MobileNav.tsx` — Drawer mobile (utilise shadcn `Sheet`)
- `src/components/common/WhatsAppButton.tsx` — Composant réutilisable, props `variant` ("floating" | "inline" | "hero")
- `src/lib/whatsapp.ts` — Helper `buildWhatsAppUrl({ message, locale })` qui lit le numéro depuis env
- `src/app/[locale]/layout.tsx` — Intégrer Header, Footer, WhatsAppButton (variant floating), `PostHogProvider`
- `messages/fr.json` + `messages/en.json` — Ajouter clés `Nav`, `Footer`, `WhatsApp`

### Key Functionality

**Header** :
- Logo Mihaja (texte stylisé en serif premium au début, image plus tard)
- Navigation : Accueil, Services, Portfolio, À propos, Contact
- LanguageSwitcher à droite
- Mobile : burger → Sheet drawer
- Comportement scroll : fond transparent en haut, fond solide après scroll (via `useScroll` ou IntersectionObserver)

**Footer** :
- Colonne 1 : logo + tagline courte FR/EN
- Colonne 2 : nav principale
- Colonne 3 : contact (WhatsApp link, email mailto, localisation Madagascar)
- Colonne 4 : réseaux sociaux (Instagram, Facebook — placeholders pour le moment)
- Bandeau bas : © 2026 Mihaja + mention "Crafted with care"

**LanguageSwitcher** :
- Affiche "FR" / "EN" avec l'actif en gras
- Au clic, navigue vers la même page dans l'autre langue (préserve `pathname` et `searchParams`)
- Tracke `language_switch` via PostHog

**WhatsAppButton** :
- Variant `floating` : bouton rond fixé en bas à droite, animation subtile (pulse/glow)
- Variant `inline` : bouton inline classique avec icône WhatsApp + label
- Variant `hero` : large bouton CTA pour le hero
- Tous trackent `whatsapp_click` avec la `source` correspondante

### Technologies Used
- **next-intl** : `useTranslations` pour les labels nav/footer, navigation localisée
- **shadcn/ui** : `Sheet` pour mobile drawer, `Button` pour les boutons
- **lucide-react** : icônes (Menu, X, Instagram, Facebook, Mail, MessageCircle pour WhatsApp)
- **Motion** (léger) : animation pulse sur le bouton WhatsApp flottant

### Architectural Patterns
- Header et Footer sont des **Server Components** par défaut (récupèrent les traductions via `getTranslations`)
- LanguageSwitcher et WhatsAppButton sont **Client Components** (interactivité, tracking)
- Le bouton flottant est rendu une seule fois dans le layout — pas de duplication par page
- Les liens de navigation utilisent `Link` de `@/i18n/navigation` (jamais `next/link`)

## Success Criteria
- [ ] Header présent sur toutes les pages, sticky, responsive (mobile drawer fonctionnel)
- [ ] Footer présent sur toutes les pages avec toutes les colonnes
- [ ] LanguageSwitcher : cliquer sur "EN" depuis `/fr/services` redirige vers `/en/services`
- [ ] Bouton WhatsApp flottant visible sur toutes les pages, clique → ouvre WhatsApp avec message pré-rempli
- [ ] Clics WhatsApp et switch de langue trackés dans PostHog
- [ ] Mobile : drawer s'ouvre, ferme proprement, navigation fonctionne
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Tester sur desktop : header sticky, footer en bas, bouton WhatsApp flottant en bas à droite
2. Tester sur mobile (devtools responsive) : burger ouvre le drawer, drawer se ferme au clic sur un lien
3. Switcher de langue depuis `/fr/portfolio/[slug]` → doit aller à `/en/portfolio/[slug]`
4. Cliquer sur WhatsApp → vérifier que le message pré-rempli s'affiche

### Edge Cases
- Numéro WhatsApp manquant en env → bouton désactivé avec tooltip ou fallback mailto
- Page avec searchParams (filtres portfolio) → switch de langue les préserve
- Drawer mobile en mode paysage

## Dependencies

**Must complete first** : 01 (design system pour les couleurs/typos), 03 (PostHog pour le tracking, env pour le numéro WhatsApp)

**Blocks** : 05-10 (toutes les pages utilisent ce layout)

## Related Documentation
- **PRD** : feature "Hero impactful avec CTA WhatsApp", "Bilinguisme FR/EN"
- **ARCHI** : ADR-003 (WhatsApp deeplink), structure `src/components/layout/`

---
**Estimated Time** : 3 heures
**Phase** : Foundation
