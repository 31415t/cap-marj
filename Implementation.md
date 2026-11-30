# Tâche : créer le visuel du hero de l'accueil (image encadrée + pastilles des 4 axes)

## Idée
Le hero de l'accueil garde sa composition actuelle : texte à gauche, visuel à droite. On remplace le simple bloc de couleur à droite par un visuel composé :
1. Une image réelle (fournie par le client, issue d'Unsplash, optimisée) dans un cadre irrégulier « doux ».
2. Quatre pastilles qui chevauchent le bord de l'image, une par axe du centre, avec le nom de l'axe.

Le but est de donner une signature humaine et artisanale au hero (cadre non rectangulaire), sans charger la page ni masquer l'image, et de rappeler visuellement les 4 axes qui font l'identité du centre.

## But
- Éviter le hero générique (image plein fond + texte centré) et le rendu « document Word » (bloc plat).
- Donner une présence visuelle au hero sans dégrader la lisibilité du texte (le texte reste sur fond papier, à gauche).
- Rappeler les 4 axes de façon visuelle, sans les répéter dans le corps du hero (ils sont déjà dans la section suivante).
- Rester responsive : sur mobile, la composition s'empile (texte au-dessus, image en dessous, pastilles en grille sous l'image).
- Rester accessible : contraste garanti (pastilles opaques, texte sur fond papier), pas d'information portée par la seule couleur, image avec texte alternatif.

## Comment implémenter

### 1. Créer un composant dédié
Créer un composant `HeroVisual` (dans `src/features/home/` ou `src/shared/ui/` selon la convention retenue) qui reçoit :
- la source de l'image (`imageSrc`),
- le texte alternatif (`imageAlt`),
- la liste des 4 axes (`axes`).

Le composant gère **uniquement** le visuel (cadre + image + pastilles). Il ne gère pas le texte du hero, qui reste dans `HomePage`.

### 2. Le cadre irrégulier
Le cadre de l'image n'est pas un rectangle parfait. Il doit évoquer le sceau du logo sans le copier :
- **Bord gauche en arc de cercle** (l'image est découpée par un arc sur son bord gauche), les trois autres bords francs (rayon 2 px, cohérent avec `--rayon-fiche`).
- L'arc est une signature visuelle, pas une décoration : il rappelle le sceau et structure la transition entre le texte (à gauche) et l'image (à droite).
- Le cadre est réalisé en CSS pur (pas d'image de cadre, pas de SVG). Utiliser une découpe (`clip-path` ou `border-radius` asymétrique) qui reste nette à toutes les tailles.
- Pas d'ombre portée sur le cadre (conforme UX/UI §14). Si un relief est nécessaire, utiliser un fin filet `--bordure` sur les bords francs, pas sur l'arc.

### 3. Les 4 pastilles
- Une pastille par axe, avec le **nom de l'axe** (texte seul, pas d'icône : 4 icônes différentes créeraient un effet « slop »).
- Fond opaque `--seve`, texte `--marine` (contraste 8,6:1, conforme UX/UI §4), rayon `--rayon-fiche`, hauteur 32-36 px, padding horizontal 12 px, texte en `text-petit` et `font-semibold`.
- **Desktop** : les 4 pastilles sont alignées en **colonne verticale** sur le bord gauche de l'image, chevauchant légèrement le contour (elles débordent de quelques pixels sur le texte à gauche). Espacement régulier entre les pastilles.
- **Mobile** : les 4 pastilles passent **sous l'image**, en grille 2×2, centrées ou alignées à gauche selon la composition. Elles ne chevauchent plus l'image.
- Les pastilles ne masquent pas de zone importante de l'image (le client doit fournir une image avec une zone calme sur le bord gauche).

### 4. Intégration dans le hero
Dans `HomePage`, le composant `HeroVisual` remplace le bloc de couleur actuel à droite. La composition reste :
- Texte à gauche (H1, paragraphe, deux boutons) : inchangé.
- `HeroVisual` à droite.

Ne pas modifier le H1, le paragraphe, les boutons, ni l'animation de révélation du H1 (`hero-title-reveal`).

### 5. Image
- L'image est fournie par le client (Unsplash, licence libre, optimisée en WebP, largeur adaptée, ≤ 250 Ko selon TRD §7).
- L'image est importée comme les autres assets (`src/assets/`), pas référencée par URL externe.
- L'image a un texte alternatif descriptif (ex. « Séance de formation dans la salle du centre »), pas « image » ni « photo ».
- L'image est chargée avec `loading="lazy"` si elle est sous la ligne de flottaison (ce n'est pas le cas ici, mais à vérifier) et avec des dimensions `width`/`height` pour éviter le CLS (TRD §7).

## Contraintes
- Aucune couleur, taille ou espacement en dur : tout passe par les variables de `tokens.css` et les classes Tailwind existantes.
- Pas d'ombre portée sur le cadre ni sur les pastilles.
- Pas d'icône dans les pastilles (texte seul).
- Pas d'animation sur les pastilles (le hero a déjà l'animation du H1 ; ne pas surcharger).
- `prefers-reduced-motion` : aucune animation ajoutée par ce composant.
- Accessibilité : les pastilles sont du texte lisible, pas des images ; le contraste est garanti par le fond opaque ; l'image a un `alt` descriptif ; le focus clavier n'est pas piégé (les pastilles ne sont pas interactives).
- Responsive : 360 px, 768 px, 1280 px. Sur 360 px, la composition s'empile (texte, puis image, puis pastilles en grille 2×2).
- Ne pas toucher aux autres composants (`Header`, `Footer`, `SectionTitle`, `Button`, etc.).

## Fichiers concernés
- **À créer** : le composant `HeroVisual` (emplacement à confirmer : `src/features/home/HeroVisual.tsx` ou `src/shared/ui/HeroVisual.tsx`).
- **À modifier** : `src/features/home/HomePage.tsx` (remplacer le bloc de couleur par `HeroVisual`).
- **À ne pas modifier** : `SectionTitle.tsx`, `Button.tsx`, `index.css` (sauf si une classe utilitaire manque pour le cadre, à ajouter de façon minimale).

## Vérification après implémentation
1. `npm run test` : tous les tests passent.
2. `npm run build` : OK, le HTML pré-rendu contient l'image et les 4 pastilles.
3. `npm run dev` :
   - Desktop : texte à gauche, image à droite avec cadre en arc à gauche, 4 pastilles en colonne chevauchant le bord gauche de l'image.
   - Mobile (360 px) : texte au-dessus, image en dessous, 4 pastilles en grille 2×2 sous l'image.
   - Contraste des pastilles vérifié (texte marine sur fond sève).
   - Aucune ombre, aucun débordement, aucune image cassée.
   - Le H1 et son animation `hero-title-reveal` fonctionnent toujours.
4. Accessibilité : l'image a un `alt` descriptif, les pastilles sont lues comme du texte, pas de focus piégé.

## Rapport attendu dns rapport.md
- Fichiers créés et modifiés.
- Résultat de `npm run test` et `npm run build`.
- Captures ou description du rendu desktop et mobile.
- Toute difficulté rencontrée (notamment sur le cadre en arc : `clip-path` vs `border-radius` asymétrique).
- Confirmation que l'image est bien dans le HTML pré-rendu.