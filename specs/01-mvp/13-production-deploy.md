# Task 13: Production Deploy — Vercel + domaine + tracking complet

## Context
Mise en ligne du site avec configuration Vercel, domaine custom (à choisir avec Mihaja), variables d'environnement de production, activation complète du tracking PostHog (events PRD), et soumission à Google Search Console.

## Scope
Déployer le site sur Vercel, configurer le domaine, lier les variables d'env (Cloudinary, PostHog, WhatsApp), valider les events PostHog en prod, soumettre à Search Console, faire un test multi-device final.

## Implementation Details

### Files to Create/Modify
- `vercel.json` (optionnel) — Config redirects, headers, regions
- `.env.production` (sur Vercel dashboard, pas en local) — Variables réelles
- `src/components/common/AnalyticsEvents.tsx` ou helpers — S'assurer que tous les events PRD sont capturés :
  - `whatsapp_click` (toutes les sources)
  - `portfolio_view`
  - `portfolio_card_click`
  - `language_switch`
  - `section_view` (sections clés)
  - `contact_method_click`
- README ou doc interne avec checklist post-déploiement

### Key Functionality

**Étapes de déploiement** :
1. Connecter le repo Git à Vercel
2. Configurer le project (root: `/`, framework: Next.js auto-détecté)
3. Ajouter les variables d'environnement :
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (numéro réel de Mihaja)
   - `NEXT_PUBLIC_POSTHOG_KEY`
   - `NEXT_PUBLIC_POSTHOG_HOST`
   - `NEXT_PUBLIC_SITE_URL` (URL finale)
4. Premier déploiement, vérifier l'URL Vercel
5. Configurer le domaine custom (acheter via Vercel ou pointer DNS depuis registrar externe)
6. Activer HTTPS automatique (Vercel le fait)
7. Configurer la région : auto (Edge global)

**Tracking PostHog complet** :
- Vérifier que tous les events listés dans le PRD sont capturés
- Créer un dashboard PostHog avec les KPIs :
  - Nombre de clics WhatsApp / mois
  - Taux de clic WhatsApp (clics / visiteurs uniques)
  - Pages les plus vues
  - Trafic FR vs EN
  - Sources de trafic
- Configurer une alerte si taux de clic < 5 %

**Search Console** :
- Soumettre `https://[domaine]/sitemap.xml`
- Vérifier la propriété (méta tag ou DNS)
- Vérifier l'indexation des 2 versions (FR et EN)

**Tests post-déploiement** :
- Vérifier toutes les pages en prod (FR + EN)
- Tester les boutons WhatsApp depuis un vrai téléphone
- Vérifier les images Cloudinary
- Vérifier le tracking PostHog en live
- Test multi-navigateur : Chrome, Safari, Firefox, mobile Safari, mobile Chrome
- Test sur connexion 3G simulée (Lighthouse mobile)

### Technologies Used
- **Vercel** : déploiement, domain, env vars
- **PostHog dashboard** : KPIs et alertes
- **Google Search Console** : indexation
- **DNS provider** : configuration du domaine

### Architectural Patterns
- Variables d'env distinctes prod/preview/dev sur Vercel
- Pas de secrets côté client (uniquement `NEXT_PUBLIC_*`)
- Branch `main` → prod, autres branches → preview deploys

## Success Criteria
- [ ] Site accessible sur le domaine custom en HTTPS
- [ ] Toutes les pages chargent en < 2s en prod
- [ ] WhatsApp fonctionne depuis un vrai téléphone (numéro réel)
- [ ] Tous les events PostHog du PRD sont captés en prod
- [ ] Sitemap soumis à Google Search Console
- [ ] Lighthouse mobile en prod > 90 sur Performance/SEO/Accessibility/Best Practices
- [ ] Dashboard PostHog prêt avec KPIs PRD
- [ ] Test sur 3+ navigateurs OK
- [ ] Test sur mobile réel OK

## Testing & Validation

### Manual Testing Steps
1. Premier déploiement sur l'URL Vercel par défaut → smoke test
2. Configurer domaine → re-tester toutes les pages
3. Test WhatsApp depuis téléphone → confirmer message pré-rempli
4. Cliquer sur tous les CTAs et vérifier dashboard PostHog en live
5. Soumettre sitemap, vérifier dans Search Console
6. Lighthouse mobile sur 5 pages

### Edge Cases
- Cache CDN : forcer un rebuild si une variable d'env change
- Numéro WhatsApp avec ou sans `+` → tester les deux formats
- Cookies / consent : à anticiper pour PostHog en EU (post-MVP : bandeau cookie)

## Dependencies

**Must complete first** : 12 (SEO + Lighthouse validés)

**Blocks** : aucun (c'est la dernière task MVP)

## Related Documentation
- **PRD** : tous les success metrics
- **ARCHI** : section "Infrastructure & Deployment"

---
**Estimated Time** : 2-3 heures
**Phase** : Launch
