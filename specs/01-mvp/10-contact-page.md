# Task 10: Page Contact — Multi-canal centré WhatsApp

## Context
Le PRD prévoit une page contact regroupant tous les canaux (WhatsApp principal, mailto, réseaux sociaux, localisation). Pas de formulaire dans le MVP (validé : Resend en post-MVP). Success metric : ≥ 70 % des contacts via WhatsApp.

## Scope
Implémenter une page contact épurée : intro, gros bouton WhatsApp, mailto secondaire, réseaux sociaux, info de localisation Madagascar (avec carte ou simple texte).

## Implementation Details

### Files to Create/Modify
- `src/app/[locale]/contact/page.tsx` — Page Server Component
- `src/components/sections/ContactHero.tsx` — Intro
- `src/components/sections/ContactChannels.tsx` — Liste des canaux (WhatsApp, email, social)
- `src/components/sections/ContactLocation.tsx` — Info localisation (texte + carte statique optionnelle)
- `messages/fr.json` + `messages/en.json` — Clés `Contact.*`

### Key Functionality

**ContactHero** :
- Titre ("Discutons de votre projet" / "Let's talk about your project")
- Sous-titre rassurant ("Réponse sous 24 h" / "Reply within 24 hours")

**ContactChannels** :
- **WhatsApp** : grosse carte/bouton mis en avant, message pré-rempli "Bonjour Mihaja, j'aimerais discuter d'un projet" — `source: "contact_whatsapp"`
- **Email** : lien `mailto:` avec sujet pré-rempli — `source: "contact_email"`
- **Instagram** : lien externe (placeholder pour le moment)
- **Facebook** : lien externe (placeholder)
- Chaque canal : icône + label + action

**ContactLocation** :
- Texte simple : "Antananarivo, Madagascar — Disponible pour des événements partout dans le pays"
- Optionnel : carte statique (image OpenStreetMap ou Mapbox static) — pas de carte interactive (alourdit)
- Heures de disponibilité

### Technologies Used
- **next-intl** : traductions
- **lucide-react** : icônes (MessageCircle, Mail, Instagram, Facebook, MapPin)
- **Server Components**

### Architectural Patterns
- WhatsApp est visuellement dominant (CTA principal du PRD)
- Pas de formulaire (ADR-003)
- Liens externes : `target="_blank"` + `rel="noopener noreferrer"`
- Liens internes : via `Link` localisé

## Success Criteria
- [ ] Page `/fr/contact` et `/en/contact` rendent correctement
- [ ] WhatsApp bouton dominant fonctionne (message pré-rempli + tracking)
- [ ] Mailto fonctionne avec sujet pré-rempli
- [ ] Liens sociaux (placeholders) cliquables
- [ ] Infos localisation présentes
- [ ] Tracking PostHog `contact_method_click` avec source
- [ ] Responsive
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Naviguer sur `/fr/contact` et `/en/contact`
2. Cliquer sur WhatsApp → vérifier le message
3. Cliquer sur mailto → vérifier que le client mail s'ouvre
4. Vérifier les events PostHog

### Edge Cases
- Numéros/URLs sociales manquants en env → placeholder ou bouton désactivé
- Mailto sans client mail configuré → message d'erreur navigateur (acceptable)

## Dependencies

**Must complete first** : 01, 03, 04

**Blocks** : aucun

## Related Documentation
- **PRD** : feature "Contact multi-canal"
- **ARCHI** : ADR-003 (WhatsApp deeplink, pas de formulaire MVP)

---
**Estimated Time** : 1-2 heures
**Phase** : Core
