# Task 06: Page À propos — Histoire & vision éco-responsable

## Context
Selon le PRD, Mihaja débute mais doit inspirer confiance. La page À propos est le **pilier de différenciation** : elle raconte son histoire, sa philosophie luxe éco-responsable, et crée la connexion humaine essentielle quand le portfolio est encore mince. Success metric : temps moyen sur la page > 45 secondes.

## Scope
Implémenter une page À propos éditoriale, avec photo de Mihaja, sa story personnelle, sa vision, ses engagements éco, et un CTA WhatsApp en fin de page.

## Implementation Details

### Files to Create/Modify
- `src/app/[locale]/about/page.tsx` — Page Server Component
- `src/components/sections/AboutHero.tsx` — Bandeau d'intro avec titre + photo
- `src/components/sections/AboutStory.tsx` — Sections texte longues (story, vision, valeurs)
- `src/components/sections/AboutValues.tsx` — Liste d'engagements éco (3-5 items avec icônes)
- `src/components/sections/AboutCta.tsx` — CTA WhatsApp + lien vers Portfolio/Services
- `messages/fr.json` + `messages/en.json` — Clés `About.*` (titre, story paragraphes, valeurs, CTA)

### Key Functionality

**AboutHero** :
- Titre éditorial ("Bonjour, je suis Mihaja" / "Hi, I'm Mihaja")
- Photo de Mihaja en grand format (CldImage preset `cover`)
- Layout asymétrique éditorial (texte à gauche, image à droite ou inverse)

**AboutStory** :
- 3-4 paragraphes narratifs : son parcours, pourquoi l'événementiel, ce qui la motive
- Typographie serif premium pour les titres de sous-sections
- Largeur de lecture confortable (max ~70 caractères par ligne)
- Citation/quote en évidence sur sa philosophie

**AboutValues** :
- Section "Mes engagements" / "My commitments"
- 3-5 valeurs concrètes :
  - Fournisseurs locaux malgaches
  - Réduction des déchets événementiels
  - Décor réutilisable / location plutôt qu'achat
  - Transport optimisé
  - Partenariats éthiques
- Chaque valeur : icône lucide + titre + courte description
- Layout grille responsive

**AboutCta** :
- Section finale avec titre incitatif
- 2 CTA : WhatsApp (`source: "about_cta"`) + lien vers Portfolio
- Tracke `section_view` quand visible

### Technologies Used
- **next-intl** : traductions
- **next-cloudinary** : photos de Mihaja
- **lucide-react** : icônes pour les valeurs
- **Server Components**

### Architectural Patterns
- Page composée de sections indépendantes (chaque section ≤ 250 lignes)
- Contenu narratif vit dans `messages/*.json` (pas dans `src/content/` car c'est du texte UI long)
- Tracking `section_view` via IntersectionObserver client component léger

## Success Criteria
- [ ] Page `/fr/about` et `/en/about` rendent correctement
- [ ] Photo de Mihaja s'affiche via Cloudinary
- [ ] Toutes les chaînes sont traduites FR/EN
- [ ] CTA WhatsApp tracke avec `source: "about_cta"`
- [ ] Responsive : layout adapté mobile/desktop
- [ ] Temps de lecture cible : ~1 min 30 (~250-300 mots)
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. Naviguer sur `/fr/about` et `/en/about`
2. Lire l'intégralité du contenu — vérifier la cohérence narrative
3. Vérifier que la photo charge rapidement
4. Tester les CTA en bas de page

### Edge Cases
- Texte très long en EN qui casse la mise en page → définir line-height et max-width
- Image manquante → fallback gracieux

## Dependencies

**Must complete first** : 01 (design system), 03 (Cloudinary), 04 (layout global)

**Blocks** : aucun

## Related Documentation
- **PRD** : feature "Page À propos — vision & éco-responsabilité"
- **ARCHI** : structure sections

---
**Estimated Time** : 2 heures
**Phase** : Core
