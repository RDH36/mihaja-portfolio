# Task 12: SEO & metadata — Lighthouse, sitemap, JSON-LD

## Context
Le PRD prévoit un focus SEO local Madagascar. Cette task pose tout ce qui rend le site indexable et performant : metadata par page, Open Graph, sitemap, robots, données structurées (JSON-LD LocalBusiness), optimisation Lighthouse pour atteindre 95+ en Performance/SEO/Accessibility.

## Scope
Configurer les metadata dynamiques par page, générer sitemap.xml et robots.txt, ajouter le JSON-LD LocalBusiness, optimiser les Core Web Vitals, et corriger tout problème Lighthouse > 5 points.

## Implementation Details

### Files to Create/Modify
- `src/app/[locale]/layout.tsx` — `generateMetadata` enrichi (titre, description, OG, Twitter, canonical, alternates pour FR/EN)
- `src/app/[locale]/about/page.tsx` — Metadata spécifique
- `src/app/[locale]/services/page.tsx` — Metadata spécifique
- `src/app/[locale]/portfolio/page.tsx` — Metadata
- `src/app/[locale]/portfolio/[slug]/page.tsx` — `generateMetadata` dynamique (titre projet + image OG via Cloudinary)
- `src/app/[locale]/contact/page.tsx` — Metadata
- `src/app/sitemap.ts` — Sitemap dynamique multi-locales
- `src/app/robots.ts` — Robots.txt
- `src/components/common/JsonLd.tsx` — Composant JSON-LD LocalBusiness
- `src/app/[locale]/layout.tsx` — Inclure le JsonLd
- `public/og-image.jpg` — Image Open Graph par défaut (1200x630)

### Key Functionality

**Metadata par page** :
- `title` : "[Page] | Mihaja — Événementiel à Madagascar"
- `description` : optimisée par page (150-160 chars)
- `openGraph` : type, locale, alternateLocales, image
- `twitter` : `summary_large_image`
- `alternates` : `canonical` + `languages` (hreflang FR/EN)

**Sitemap (`src/app/sitemap.ts`)** :
- Liste toutes les pages × 2 locales
- Inclut tous les projets portfolio dynamiquement
- Type `MetadataRoute.Sitemap`

**Robots (`src/app/robots.ts`)** :
- Allow all
- Sitemap reference
- Type `MetadataRoute.Robots`

**JSON-LD LocalBusiness** :
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Mihaja",
  "image": "...",
  "address": { "addressLocality": "Antananarivo", "addressCountry": "MG" },
  "telephone": "...",
  "url": "...",
  "priceRange": "$$$",
  "areaServed": "Madagascar",
  "description": "..."
}
```

**Optimisations Lighthouse** :
- Images : priorité, lazy loading, formats modernes (Cloudinary fait le job)
- Fonts : `display: swap`, preload
- LCP : hero image en `priority`, dimensions explicites
- CLS : dimensions définies sur images, pas de layout shift
- Bundle : tree-shaking, vérifier les imports inutiles

### Technologies Used
- **Next.js Metadata API** (App Router)
- **next-intl** : pour générer les `alternates.languages`
- **Schema.org** : JSON-LD LocalBusiness

### Architectural Patterns
- Metadata centralisé dans chaque page (pas de hack)
- Sitemap généré dynamiquement (pas statique)
- JSON-LD dans le layout pour être présent partout
- Pas de `<head>` manuel — uniquement Metadata API

## Success Criteria
- [ ] Toutes les pages ont des metadata uniques (titre + description)
- [ ] OG images correctes pour chaque page (placeholder OK pour le MVP)
- [ ] `sitemap.xml` accessible et liste toutes les pages × 2 locales
- [ ] `robots.txt` accessible
- [ ] JSON-LD LocalBusiness validé via [validator schema.org](https://validator.schema.org/)
- [ ] Lighthouse Mobile > 90 en Performance, Accessibility, SEO, Best Practices
- [ ] hreflang FR/EN correct (vérifiable via "Inspect" dans Search Console plus tard)
- [ ] `pnpm lint && pnpm ts && pnpm build` passent

## Testing & Validation

### Manual Testing Steps
1. `pnpm build && pnpm start`
2. Ouvrir `http://localhost:3000/sitemap.xml` et `/robots.txt`
3. Inspecter le `<head>` de chaque page → vérifier metadata + JSON-LD
4. Lancer Lighthouse (Chrome DevTools, mode mobile) sur 3 pages clés
5. Tester les preview OG via [opengraph.xyz](https://www.opengraph.xyz/)
6. Vérifier le JSON-LD avec le validator schema.org

### Edge Cases
- Page projet sans `coverImage` → fallback OG image générique
- URL canonical avec query params → ne pas inclure les params
- Caractères spéciaux dans les titres FR

## Dependencies

**Must complete first** : 05-10 (toutes les pages), 11 (animations finalisées avant mesures Lighthouse)

**Blocks** : 13 (deploy en prod après validation SEO)

## Related Documentation
- **PRD** : success metrics SEO, "trafic version EN ≥ 15 %"
- **ARCHI** : phase "Polish" du plan d'implémentation

---
**Estimated Time** : 2-3 heures
**Phase** : Polish
