# Task 07: Page Services — Coordination & Organisation complète

## Context
Le PRD identifie 2 offres claires : **coordination jour J** et **organisation complète**. Cette page doit présenter chacune avec assez de détails pour qu'un visiteur comprenne ce qui est inclus, sans afficher de prix (devis sur demande via WhatsApp).

## Scope
Implémenter une page Services avec présentation détaillée des 2 offres, comparaison ou structure parallèle, FAQ courte optionnelle, et CTA WhatsApp pour devis.

## Implementation Details

### Files to Create/Modify
- `src/app/[locale]/services/page.tsx` — Page Server Component
- `src/components/sections/ServicesHero.tsx` — Intro de la page
- `src/components/sections/ServiceDetail.tsx` — Composant réutilisable pour chaque service (1 par offre)
- `src/components/sections/ServicesProcess.tsx` — Optionnel : étapes du process (Briefing → Conception → Coordination → Jour J → Bilan)
- `src/components/sections/ServicesCta.tsx` — CTA WhatsApp avec message pré-rempli "Je souhaite un devis pour [coordination/organisation]"
- `messages/fr.json` + `messages/en.json` — Clés `Services.*`

### Key Functionality

**ServicesHero** :
- Titre + sous-titre
- Phrase d'accroche sur l'approche personnalisée

**ServiceDetail** (rendu pour chaque service depuis `getServices(locale)`) :
- Titre du service + tagline
- Description détaillée (2-3 paragraphes)
- Liste "Inclus dans cette offre" (`includes` du type Service) avec checkmarks
- Image illustrative ou icône grande
- Bouton "Demander un devis" qui ouvre WhatsApp avec message pré-rempli spécifique au service
- Layout alterné gauche/droite pour les 2 services (visuel intéressant)

**ServicesProcess** (optionnel) :
- Frise verticale ou horizontale "Comment ça se passe"
- 4-5 étapes : Premier contact → Découverte → Devis → Préparation → Jour J
- Chaque étape : icône + titre + description courte

**ServicesCta** :
- Section finale : "Une autre demande ? Parlons-en"
- Bouton WhatsApp générique

### Technologies Used
- **next-intl** : traductions
- **next-cloudinary** : illustrations
- **lucide-react** : checkmarks, icônes process
- **Server Components**

### Architectural Patterns
- Données services depuis `src/content/services.ts` (Task 02)
- Helper `buildWhatsAppUrl({ message, locale })` pour les messages pré-remplis spécifiques
- Composant `ServiceDetail` réutilisable, pris en charge des 2 services sans duplication

## Success Criteria
- [ ] Page `/fr/services` et `/en/services` rendent correctement
- [ ] Les 2 services sont affichés avec tous leurs `includes`
- [ ] Chaque CTA WhatsApp ouvre un message pré-rempli spécifique au service ("Je souhaite un devis pour la coordination jour J")
- [ ] Tracking `whatsapp_click` avec `source: "service_<id>"`
- [ ] Responsive
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Naviguer sur `/fr/services` et `/en/services`
2. Cliquer sur "Demander un devis" pour chaque service → vérifier le message pré-rempli WhatsApp
3. Vérifier le tracking PostHog avec la bonne `source`

### Edge Cases
- Service sans `includes` → afficher quand même titre + description
- Texte des includes très long

## Dependencies

**Must complete first** : 01, 02, 03, 04

**Blocks** : aucun

## Related Documentation
- **PRD** : feature "Services — Coordination & Organisation complète"
- **ARCHI** : `src/content/services.ts`

---
**Estimated Time** : 2 heures
**Phase** : Core
