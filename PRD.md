# Product Requirements Document: Mihaja — Portfolio Événementiel

## Product Vision

**Problem Statement**
Mihaja est une organisatrice d'événements indépendante débutante à Madagascar, sans présence en ligne professionnelle. Sans portfolio digital, elle peine à inspirer confiance, à se positionner sur le segment premium, et à convertir les prospects en clients payants.

**Solution**
Un portfolio web bilingue (FR/EN), élégant et éco-responsable dans son esthétique, qui met en valeur sa vision, son style et ses premières réalisations. Le site convertit les visiteurs en conversations WhatsApp directes — le canal de communication naturel à Madagascar — pour décrocher rapidement devis et missions.

**Success Criteria**
- Au moins **5 demandes WhatsApp qualifiées par mois** dans les 3 mois suivant le lancement
- **Taux de clic vers WhatsApp ≥ 8 %** des visiteurs uniques
- **Au moins 3 missions signées** dans les 6 mois post-lancement attribuables au site

---

## Target Users

### Persona Primaire : La future mariée / cliente particulière premium
- **Rôle** : Particulière à Madagascar (Antananarivo et grandes villes), 25-45 ans, organise un événement personnel important (mariage, anniversaire marquant, baby shower, événement familial)
- **Pain Points** :
  - Ne sait pas à qui faire confiance pour un événement à enjeu émotionnel fort
  - Peur du « mauvais goût » ou d'un rendu cheap
  - Sensibilité croissante à l'éco-responsabilité, mais peu d'options locales
  - Manque de temps pour gérer la logistique elle-même
- **Motivations** : Vivre un événement mémorable, esthétique, sans stress, et aligné avec ses valeurs (élégance + conscience écologique)
- **Goals** : Trouver une organisatrice de confiance dont le style résonne avec sa vision, obtenir un devis rapidement et entamer une discussion humaine

### Persona Secondaire : Le décideur d'entreprise locale
- **Rôle** : Responsable communication / RH / direction d'une entreprise malgache organisant un événement corporate (séminaire, lancement, soirée d'entreprise)
- **Pain Points** : Besoin d'un prestataire fiable, présentable, capable de livrer un rendu professionnel pour ses parties prenantes
- **Motivations** : Soigner l'image de marque de son entreprise, valoriser un partenaire local engagé éco-responsable

---

## Core Features (MVP)

### Must-Have Features

#### 1. Hero impactful avec CTA WhatsApp
**Description** : Page d'accueil avec une accroche forte, une image hero pleine largeur représentant l'univers de Mihaja, et un bouton CTA principal qui ouvre directement une conversation WhatsApp pré-remplie. Présent aussi en bouton flottant sur tout le site.
**User Value** : Le visiteur comprend en 3 secondes qui est Mihaja et peut engager la conversation sans friction
**Success Metric** : Taux de clic WhatsApp ≥ 8 % des visiteurs uniques

#### 2. Page À propos — vision & éco-responsabilité
**Description** : Section dédiée à l'histoire de Mihaja, sa philosophie « luxe éco-responsable », son approche de l'événementiel et ses engagements concrets. Photo personnelle, ton chaleureux et professionnel.
**User Value** : Crée la confiance et différencie Mihaja sur un positionnement clair, essentiel quand on débute sans grosse base de réalisations
**Success Metric** : Temps moyen sur la page > 45 secondes

#### 3. Services — Coordination & Organisation complète
**Description** : Présentation claire des deux offres principales (coordination jour J, organisation A à Z), avec descriptions concrètes de ce qui est inclus dans chacune. Pas de prix affichés (devis sur demande via WhatsApp).
**User Value** : Le visiteur comprend exactement ce qu'il peut attendre et choisit l'offre qui correspond à son besoin
**Success Metric** : ≥ 60 % des visiteurs scrollent jusqu'à cette section

#### 4. Portfolio / Galerie de réalisations
**Description** : Galerie visuelle des événements déjà organisés par Mihaja, organisée par projet ou par type. Photos haute qualité, mise en page épurée mettant en valeur l'esthétique. Évolutive — facile d'ajouter de nouveaux projets au fil du temps.
**User Value** : Preuve sociale visuelle, donne envie et rassure sur le niveau de qualité
**Success Metric** : ≥ 50 % des visiteurs interagissent avec la galerie (clic, scroll horizontal, lightbox)

#### 5. Témoignages clients
**Description** : Section dédiée aux retours de clients ayant déjà fait appel à Mihaja. Citations + nom + type d'événement. Démarrage avec 2-3 témoignages, alimentation continue.
**User Value** : Validation par les pairs, crucial pour une professionnelle qui débute
**Success Metric** : Section présente sur la homepage et page dédiée si > 5 témoignages

#### 6. Contact multi-canal
**Description** : Page contact regroupant WhatsApp (canal principal), formulaire de contact basique, liens réseaux sociaux (Instagram, Facebook), et localisation Madagascar.
**User Value** : Offre plusieurs points de contact selon la préférence du visiteur
**Success Metric** : ≥ 70 % des contacts passent par WhatsApp

#### 7. Bilinguisme FR/EN
**Description** : Site entièrement traduit français et anglais, avec sélecteur de langue accessible. Couvre les marchés locaux francophones, expatriés et clientèle destination wedding internationale.
**User Value** : Élargit l'audience aux clients anglophones et touristes organisant des événements à Madagascar
**Success Metric** : ≥ 15 % du trafic consulte la version EN

### Should-Have Features (Post-MVP)
- **Blog** : Articles sur l'événementiel éco-responsable, conseils, coulisses (SEO + autorité)
- **Page tarifs / packs** : Si Mihaja décide de standardiser ses offres
- **FAQ** : Questions récurrentes des clients
- **Système de devis en ligne** : Formulaire structuré qui pré-qualifie les leads avant le WhatsApp
- **Page dédiée par type d'événement** : Mariages, corporate, anniversaires (SEO ciblé)
- **Newsletter** : Capture d'emails pour alimenter une base contact

---

## User Flows

### Primary User Journey
1. Visiteur arrive sur la homepage (organique, social, bouche-à-oreille)
2. Hero capte l'attention → comprend le positionnement « luxe éco-responsable »
3. Scroll : découvre les services, le portfolio, l'histoire de Mihaja, les témoignages
4. Conviction acquise → clic sur bouton WhatsApp (flottant ou CTA)
5. Conversation WhatsApp s'ouvre avec message pré-rempli → discussion devis engagée

### Secondary Journey (visiteur prudent)
1. Visite la homepage
2. Explore le portfolio en détail
3. Lit la page À propos pour valider le sérieux
4. Consulte les témoignages
5. Utilise le formulaire de contact (préfère l'écrit asynchrone) ou suit Instagram

---

## Out of Scope (v1)

Explicitement **NON** inclus dans le MVP :
- Système de réservation / paiement en ligne
- Espace client / dashboard
- CMS headless complet (le contenu sera mis à jour via le code Next.js — Mihaja transmet, on déploie)
- Blog et système d'articles
- Page tarifs publique
- FAQ
- Système de devis automatisé
- Newsletter / intégration email marketing
- Multilingue au-delà de FR/EN (pas de malgache pour l'instant)
- Application mobile

---

## Open Questions
- Mihaja a-t-elle déjà ses photos d'événements en haute qualité, ou faut-il prévoir un shooting/sélection ?
- A-t-elle déjà un logo et une identité visuelle, ou faut-il en créer ?
- Quel nom de domaine et hébergement seront utilisés ?
- A-t-elle des comptes Instagram / Facebook professionnels actifs à lier ?
- Combien de témoignages clients réels peut-elle fournir au lancement ?
- Souhaite-t-elle apparaître sur des photos personnelles (À propos) ?

---

## Success Metrics

**Primary Metrics** :
- **Demandes WhatsApp qualifiées** : ≥ 5/mois après 3 mois
- **Missions signées via le site** : ≥ 3 dans les 6 premiers mois
- **Taux de clic vers WhatsApp** : ≥ 8 %

**Secondary Metrics** :
- **Temps moyen sur le site** : > 1 min 30
- **Taux de rebond** : < 60 %
- **Trafic version EN** : ≥ 15 % du total
- **Pages vues par session** : ≥ 3

---

## Timeline & Milestones
- **Stack** : Next.js (App Router), bilingue FR/EN, déploiement progressif
- **Approche** : Itérative — on prend le temps de bien faire, pas de deadline rigide
- **Phase 1** : Architecture + design system + homepage
- **Phase 2** : Pages À propos, Services, Portfolio
- **Phase 3** : Témoignages, Contact, intégration WhatsApp, traductions EN
- **Phase 4** : Polish, SEO local Madagascar, mise en ligne
- **Post-launch** : Itérations selon feedback Mihaja + ses premiers clients
