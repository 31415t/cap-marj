# AGENTS.md — Instructions pour l'agent IA

## Contexte du projet

**Projet** : site web du CAP-MARJ (Centre d'Appui Psycho-Médical Jean Renold Alphonse), Port-de-Paix, Haïti.

**Stack** : React 19, TypeScript strict, Vite 8, `vite-react-ssg` (pré-rendu statique), React Router v6, Tailwind CSS v4, Zod, Vitest, Testing Library, Fontsource (Literata + Public Sans), Lucide (icônes).

**Architecture** :
- `src/features/` : pages (home, about, team, contact, legal, not-found, dev)
- `src/shared/ui/` : composants partagés (Button, Field, Badge, Accordion, ServiceCard, TeamCard, AxisBlock, Timeline, Header, Footer, PageLayout, SectionTitle, HeroVisual, BackToTop)
- `src/shared/styles/tokens.css` : **source unique** des couleurs, tailles, espacements. Aucune valeur en dur ailleurs.
- `src/data/` : contrats Zod, seed JSON, ports, adaptateur mock. **Ne pas modifier en V0-F.**
- `api/` : fonction serveur Vercel (contact). **Ne pas modifier en V0-F.**
- `docs/` : les 7 documents de référence (PRD, TRD, Appflow, UX/UI, Backend Schema, Plan, Journal). **Ne pas modifier sans instruction explicite.**

**Ce qui existe déjà et fonctionne** : les 7 pages publiques + 9 pages membres, le formulaire de contact (avec repli honeypot, sans Turnstile), le menu définitif avec sous-menu « Rubriques », la timeline, le bouton retour en haut, l'animation de révélation du H1, le cadre du hero avec pastilles des 4 axes.

**Documents de référence** (dans `docs/`) :
- `01_PRD_Exigences_Produit.md` — le quoi et le pourquoi
- `02_TRD_Exigences_Techniques.md` — le comment (stack, sécurité, performance)
- `03_Appflow.md` — les parcours et statuts
- `04_UX_UI_Design.md` — l'apparence, les tokens, les interdits
- `05_Backend_Schema.md` — le modèle de données (V1+)
- `06_Plan_Implementation.md` — les phases
- `07_Journal_Implementation.md` — l'historique réel

---

## Règles générales (valables pour toutes les tâches)

### Périmètre autorisé
- **Modifiable** : `src/shared/ui/`, `src/features/*/`, `src/index.css`, `src/shared/styles/tokens.css` (uniquement pour ajouter des variables manquantes, pas pour changer l'existant), `index.html`, `public/`, `vercel.json`.
- **Non modifiable sans validation explicite** : `src/data/` (contrats, seed, ports, adaptateurs), `api/`, `docs/`, `package.json` (sauf ajout de dépendance validé).
- **Jamais** : `node_modules/`, `dist/`, `.env*` (sauf `.env.example` si une variable manque).

### Contraintes de design (UX/UI §14)
- Aucune couleur, taille ou espacement en dur. Tout passe par `tokens.css` ou les classes Tailwind dérivées.
- Pas d'ombre portée sur les fiches ni les cartes. L'ombre `--ombre-superposition` est réservée aux menus, fenêtres et boutons flottants.
- Pas d'icône décorative au-dessus des titres. Les icônes sont fonctionnelles (navigation, états, formulaires).
- Pas d'emoji, pas de banque d'icônes « générique ».
- Pas de dégradé décoratif, pas de flou « verre dépoli », pas de motif de fond.
- Pas de carrousel automatique, pas de vidéo ou son qui démarre seul.
- Casing de phrase partout. Pas de majuscules d'ambiance.
- Les animations respectent `prefers-reduced-motion` et durent 150-200 ms.

### Contraintes de test
- Avant de déclarer une tâche terminée : `npm run test` et `npm run build` doivent passer.
- Si un test échoue, le corriger avant de continuer. **Ne jamais modifier un test pour le faire passer** si le comportement est incorrect : signaler le problème.
- Les tests existants ne doivent pas régresser. Si un test doit changer parce que le comportement change intentionnellement, le signaler explicitement.

### Discipline Git
- Branche : `feature/v0f-qualite-ui`. Ne pas changer de branche.
- Commit après chaque tâche atomique, avec un message clair (`ui: corriger débordement HomePage à 360px`, `seo: ajouter titres uniques par page`, etc.).
- **Ne pas push**, ne pas merger. Le développeur humain s'en charge après revue.
- Ne pas créer de fichier de sauvegarde (`*.bak`, `*.old`).

### Communication
- Avant d'appliquer un changement structurant (nouveau composant, modification de plusieurs fichiers), **montrer le diff ou le plan** et attendre validation.
- Signaler tout écart par rapport aux documents de référence.
- Signaler toute difficulté imprévue (test cassé, dépendance manquante, ambiguïté dans les documents).

---

## Décomposition de la phase V0-F

La phase est découpée en **7 chantiers**, à traiter **dans l'ordre**. Chaque chantier a ses propres indicateurs de réussite. Ne pas passer au chantier suivant tant que le précédent n'est pas validé (tests + build + revue humaine).

---

### Chantier 1 — UI et responsive

**Objectif** : toutes les pages s'affichent correctement à 360 px, 768 px et 1280 px, sans débordement, sans grille cassée, sans texte qui se chevauche.

**Tâches** :
1. Vérifier chaque page à 360 px (mobile), 768 px (tablette), 1280 px (desktop).
2. Corriger les débordements horizontaux (images trop larges, grilles qui ne se replient pas, padding excessif).
3. Corriger les espacements incohérents entre sections.
4. Vérifier que le hero (image + pastilles) s'empile correctement sur mobile.
5. Vérifier que le menu mobile (panneau déroulant, sous-menu Rubriques) fonctionne aux trois largeurs.
6. Vérifier que les tableaux (s'il y en a) ou les listes longues ne débordent pas.

**Indicateurs de réussite** :
- Aucun débordement horizontal sur aucune page aux trois largeurs.
- Les grilles se replient correctement (1 colonne en mobile, 2 en tablette si pertinent, 3-4 en desktop).
- Le hero est lisible sur mobile (texte au-dessus, image en dessous, pastilles en grille).
- `npm run test` et `npm run build` passent.
- Captures d'écran fournies pour au moins HomePage, TeamPage, ContactPage aux trois largeurs.

---

### Chantier 2 — SEO et métadonnées

**Objectif** : chaque page a un titre unique, une description, des Open Graph, et le site est correctement indexable.

**Tâches** :
1. Ajouter un composant `PageMeta` (ou équivalent) qui gère `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`, `og:image`, `og:url`), et éventuellement Twitter Card.
2. Appliquer ce composant sur les 7 pages publiques + les 9 pages membres (titre dynamique « Prénom Nom — CAP-MARJ »).
3. Ajouter les données structurées JSON-LD : `Organization` (accueil), `Person` (pages membres), `FAQPage` (section FAQ de l'accueil).
4. Générer `sitemap.xml` et `robots.txt` (statique ou via un script de build).
5. Vérifier que le HTML pré-rendu dans `dist/` contient bien les balises (pas seulement le JS).
6. Vérifier que les URLs des membres sont propres (minuscules, sans accent, sans espace).

**Indicateurs de réussite** :
- Chaque page a un `<title>` unique et une `meta description` unique (vérifiable avec `grep` dans `dist/`).
- Les Open Graph sont présents sur toutes les pages.
- Les données structurées sont valides (test avec le Rich Results Test de Google, ou au minimum JSON-LD bien formé).
- `sitemap.xml` liste toutes les pages publiques et les 9 pages membres.
- `robots.txt` autorise l'indexation et pointe vers le sitemap.
- `npm run test` et `npm run build` passent.

---

### Chantier 3 — Accessibilité (WCAG 2.1 AA)

**Objectif** : le site est utilisable au clavier, les contrastes sont conformes, les lecteurs d'écran ont les bonnes informations.

**Tâches** :
1. Vérifier la navigation clavier sur les 7 pages : Tab, Shift+Tab, Entrée, Échap. Le focus doit être visible partout.
2. Vérifier la structure de titres : un seul H1 par page, pas de saut de niveau.
3. Vérifier les contrastes : texte normal ≥ 4,5:1, grands textes et composants ≥ 3:1. Utiliser un outil (axe DevTools, contrast checker) sur les pages principales.
4. Vérifier les textes alternatifs : toutes les images ont un `alt` pertinent ou vide si décoratif.
5. Vérifier les formulaires : labels associés, erreurs annoncées, `aria-describedby`, `aria-invalid`.
6. Vérifier `prefers-reduced-motion` : les animations (H1, astérisque, accordéon) sont désactivées ou réduites.
7. Vérifier le skip link (« Aller au contenu principal ») : visible au focus, fonctionnel.
8. Vérifier les rôles ARIA : pas de rôle redondant, `aria-expanded` sur le sous-menu, `aria-controls` sur le menu mobile.

**Indicateurs de réussite** :
- Navigation clavier complète sur les 7 pages, focus visible à chaque étape.
- Aucun contraste insuffisant détecté sur les pages principales.
- Toutes les images ont un `alt` (pertinent ou vide).
- Les formulaires sont utilisables au lecteur d'écran.
- `prefers-reduced-motion` désactive les animations.
- Rapport axe-core (ou audit manuel) sans erreur critique.
- `npm run test` et `npm run build` passent.

---

### Chantier 4 — Performance

**Objectif** : le site est rapide sur mobile moyen, en connexion limitée (cible du PRD : Android milieu de gamme, 3G/4G instable).

**Tâches** :
1. Mesurer Lighthouse mobile sur HomePage, AboutPage, ContactPage.
2. Mesurer le poids des polices au build (`dist/assets/*.woff2`). Objectif : ≤ 100 Ko au total.
3. Vérifier le poids du JS initial (≤ 150 Ko compressé).
4. Vérifier le LCP (≤ 2,5 s) et le CLS (≤ 0,1).
5. Vérifier le poids des images (hero ≤ 250 Ko, autres ≤ 150 Ko), formats WebP/AVIF, largeurs adaptatives.
6. Vérifier qu'aucune librairie d'animation n'est chargée inutilement (les animations doivent être en CSS pur).
7. Vérifier le lazy loading des images sous la ligne de flottaison.
8. Corriger ce qui peut l'être sans casser l'existant (ex. réduire le poids des polices en ne chargeant que les graisses utilisées).

**Indicateurs de réussite** :
- Lighthouse mobile : Performance ≥ 90, Accessibilité ≥ 95, Bonnes pratiques ≥ 95, SEO ≥ 90.
- LCP ≤ 2,5 s, CLS ≤ 0,1.
- JS initial ≤ 150 Ko, polices ≤ 100 Ko.
- Rapport Lighthouse fourni pour les 3 pages mesurées.
- `npm run test` et `npm run build` passent.

---

### Chantier 5 — Sécurité et robustesse

**Objectif** : le site est difficile à casser, les en-têtes de sécurité sont en place, aucune donnée sensible n'est exposée.

**Tâches** :
1. Vérifier les en-têtes HTTP dans `vercel.json` : CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors 'none'`.
2. Vérifier qu'aucun secret n'est dans le dépôt (`grep` sur les clés connues, analyse de secrets si disponible).
3. Lancer `npm audit` et traiter les vulnérabilités non critiques (sans `--force`).
4. Vérifier les états d'erreur du formulaire de contact : réseau coupé, double soumission, réponse serveur 500.
5. Vérifier qu'aucun `console.log` ne reste en production.
6. Vérifier que les données personnelles ne sont pas stockées dans `localStorage` ou `sessionStorage`.

**Indicateurs de réussite** :
- En-têtes de sécurité présents et corrects (vérifiables en prévisualisation Vercel ou avec `curl -I`).
- Aucun secret dans le dépôt.
- `npm audit` sans vulnérabilité critique.
- Formulaire robuste aux erreurs réseau.
- Aucun `console.log` dans le code de production.
- `npm run test` et `npm run build` passent.

---

### Chantier 6 — Cohérence UX/UI

**Objectif** : solder les décisions reportées au fil de l'eau et vérifier que le site ne ressemble pas à un « template ».

**Tâches** :
1. Trancher sur les icônes des axes (test fait, à valider ou retirer).
2. Trancher sur le chevron d'accordéon (remplacer le `+` par `ChevronDown` ?).
3. Vérifier les alignements : CTA en bas de section, espacements entre sections, hauteurs de titres.
4. Vérifier la `EmergencyNotice` sur fond marine (contraste, lisibilité).
5. Vérifier les états de survol et de focus sur tous les interactifs.
6. Vérifier les tailles de texte sur mobile (pas de texte < 16 px pour le contenu).
7. Passer les 9 questions du contrôle UX/UI §12 sur chaque page.
8. Vérifier qu'aucune page ne « pourrait appartenir à une autre clinique » (signature CAP-MARJ : logo, vert, Literata, arc, pastilles).

**Indicateurs de réussite** :
- Les décisions reportées sont tranchées et documentées (dans le journal ou dans un commentaire de code).
- Aucune incohérence visuelle flagrante entre les pages.
- Les 9 questions du contrôle UX/UI §12 ont une réponse satisfaisante.
- `npm run test` et `npm run build` passent.

---

### Chantier 7 — Validation client

**Objectif** : préparer la démonstration client et la validation écrite de la V0.

**Tâches** :
1. Déployer une prévisualisation Vercel avec `VITE_DEMO_MODE=true`.
2. Préparer le script de démonstration de 20 minutes (parcours visiteur sur téléphone, 4 axes, équipe, historique, menu, ce qui vient ensuite).
3. Préparer la grille de retours (identité, textes, photos, navigation, services, priorités).
4. Vérifier que les critères d'acceptation du PRD §8 sont tous remplis.
5. Documenter les points ouverts (Turnstile, domaine Resend, textes à valider).

**Indicateurs de réussite** :
- Prévisualisation accessible par URL.
- Script de démonstration prêt.
- Grille de retours prête.
- Les 8 critères d'acceptation du PRD §8 sont vérifiés un par un.
- Points ouverts documentés.

---

## Ce qui n'est **pas** dans V0-F

- Turnstile (V1.0, quand les clés seront disponibles).
- Envoi réel vers l'adresse du centre (V1.0, quand le domaine sera vérifié).
- Tests API (`api/contact.ts`) — reportés, décision client.
- Toute nouvelle fonctionnalité (blog, comptes, rendez-vous) → V1.x.
- Toute modification des données (seed, contrats) ou du backend.

---

## Rapport attendu à la fin de chaque chantier

Pour chaque chantier terminé, fournir :
1. **Liste des fichiers modifiés** (chemin exact).
2. **Résultat de `npm run test`** (nombre de tests passés/échoués).
3. **Résultat de `npm run build`** (succès/échec, pages générées).
4. **Captures ou descriptions** des changements visuels (si applicable).
5. **Écarts par rapport aux documents** (si un choix a dû être fait).
6. **Difficultés rencontrées** (test cassé, ambiguïté, dépendance manquante).
7. **Commit** effectué (message).

---

## En cas de doute

- **Ne pas inventer** : si un document est ambigu, signaler et attendre validation.
- **Ne pas élargir le périmètre** : si une tâche semble en impliquer une autre, demander avant.
- **Ne pas casser l'existant** : les tests et le build sont les garde-fous. Si un test casse, on arrête et on corrige.
- **Ne pas pousser** : le push et le merge sont réservés au développeur humain.