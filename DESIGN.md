# DESIGN.md — Homepage « Studio Prisme » (nom provisoire)

## 1. Positionnement
- **Qui** : créateur de contenus IA pour les marques.
- **Cible** : marques de mode (en priorité), de déco et d'objets, de joaillerie (bijoux, montres, accessoires précieux).
- **Objectif n°1** : faire voir le portfolio. Le CTA principal est toujours « Voir le portfolio ».
- **Arguments** : *moins cher qu'un shooting* et *créativité illimitée*.
- **Ton** : luxe discret, précis, élégant. On vouvoie les marques.
- **Principe visuel (v2 « luxe sobre »)** : l'esthétique d'une maison de joaillerie ou de couture. Fond ivoire, encre profonde, une serif fine pour les titres, des majuscules espacées pour les petits libellés, des filets d'un pixel et des angles droits. L'interface reste en retrait et c'est le portfolio qui apporte la couleur.

## 2. Structure de la homepage (une section à la fois)
1. **Header** : logo texte, navigation par ancres, CTA « Voir le portfolio »
2. **Hero** : accroche, sous-titre (les deux arguments), CTA principal et CTA secondaire « Voir les offres », visuel mode en avant
3. **Portfolio** : grille filtrable (Tous / Mode / Déco / Joaillerie), avec « Mode » mis en avant
4. **Vue 360°** : visionneuse d'objet tournant (glisser, flèches du clavier, rotation automatique au repos, coupée si `prefers-reduced-motion`). Un sélecteur propose Sac / Flacon / Écrin. Pour afficher une vraie rotation, on fournit une séquence d'images (`data-frames="images/objet-{n}.webp" data-count="36"`, de préférence 36 vues tous les 10°, sur fond uni `--c-surface`). En attendant, un volume 3D neutre s'affiche.
5. **Offres** : 4 cartes (Photos produit IA, Vidéos & reels IA, Mannequins virtuels, Campagnes complètes)
6. **Tarifs** : 3 formules (Essentiel / Collection / Campagne), avec des prix « à partir de »
7. **FAQ** : accordéon `<details>` (droits d'usage, qualité, délais, retouches, fichiers sources)
8. **Contact** : formulaire (nom, marque, email, secteur, formule, message). Les boutons « Demander un devis » des tarifs présélectionnent la formule. Sans `data-endpoint`, le formulaire ouvre la messagerie avec le message pré-rempli ; avec un endpoint (Formspree…), il envoie directement.
9. **Footer** : fond `--c-ink`, logo, plan du site, Instagram et LinkedIn, mentions légales

## 3. Couleurs (tokens CSS sur `:root`)
| Token | Valeur | Usage |
|---|---|---|
| `--c-bg` | `#F5F1EA` | fond principal (ivoire) |
| `--c-ink` | `#121110` | texte, boutons, fonds sombres |
| `--c-muted` | `#6B655C` | texte secondaire |
| `--c-primary` | `#121110` | CTA |
| `--c-primary-ink` | `#F5F1EA` | texte sur primary |
| `--c-accent` | `#7D6340` | bronze doré : mot en italique, numéros, libellés de section |
| `--c-hairline` | `#B49A6E` | filets décoratifs dorés (jamais pour du texte) |
| `--c-surface` | `#FBF9F5` | cartes |
| `--c-line` | `#E4DDD1` | bordures |
| `--c-ph-1/2/3` | `#E8E1D5` / `#DDD4C5` / `#CFC5B4` | placeholders d'images |

- Aucune couleur vive, aucun dégradé, aucune ombre décorative.
- L'or n'est jamais utilisé en aplat : seulement pour du texte en italique et des filets fins.
- Contraste texte ≥ 4.5:1 (le bronze `#7D6340` sur ivoire est autour de 5:1).

## 4. Typographie (Google Fonts)
- **Titres** : `Cormorant Garamond` 500 (italique 400 pour les mots en accent), letter-spacing -0.01em
- **Texte** : `Inter` 400 / 500
- **Libellés** (eyebrow, boutons, navigation, filtres) : Inter 500 en MAJUSCULES, letter-spacing de 0.16 à 0.22em, 11 à 12px
- Échelle fluide :
  - `--fs-hero` : `clamp(3rem, 4.6vw + 1rem, 5.5rem)`
  - `--fs-h2` : `clamp(2.25rem, 3vw + 1rem, 4rem)`
  - `--fs-h3` : `1.625rem`
  - `--fs-body` : `1rem`, line-height 1.7
  - `--fs-small` : `0.8125rem`

## 5. Espacements et mise en page
- Échelle : `--s-1` 4px · `--s-2` 8px · `--s-3` 16px · `--s-4` 24px · `--s-5` 32px · `--s-6` 48px · `--s-7` 72px · `--s-8` 112px
- Conteneur : `max-width: 1200px`, gouttière de **20px** sur mobile et de 32px à partir de 768px
- Padding vertical des sections : `--s-7` sur mobile, `--s-8` sur desktop
- Rayons : **0 partout** (angles droits). Seuls le logo et l'ombre de la vue 360° restent ronds.
- Ombre : `--shadow: 0 10px 30px -12px rgb(22 19 31 / .18)`, réservée aux éléments flottants (menus), jamais pour décorer

## 6. Points de rupture (mobile first)
- Base : **390px** (référence mobile)
- `@media (min-width: 768px)` : tablette
- `@media (min-width: 1100px)` : desktop. Référence de vérification : **1440px**
- Pas de scroll horizontal, quelle que soit la largeur.

## 7. Composants
- **Bouton primaire** : fond `--c-ink`, texte ivoire, angles droits, MAJUSCULES espacées de 12px, padding 18px × 34px. Au survol : fond `#2B2825`.
- **Bouton secondaire** : fond transparent, filet 1px `--c-ink`. Au survol : fond `--c-ink` et texte ivoire.
- **Badge / eyebrow** : texte en MAJUSCULES espacées, précédé d'un filet doré de 32px, sans fond.
- **Carte** : fond `--c-surface`, filet 1px `--c-line`, angles droits.
- **Filtre portfolio** : onglets texte en MAJUSCULES. L'onglet actif est en `--c-ink`, souligné d'un filet 1px.
- **Logo** : nom en Cormorant, MAJUSCULES espacées, sans pictogramme.
- **Focus** : `outline: 2px solid var(--c-ink); outline-offset: 3px` sur tous les éléments interactifs.

## 8. Images
- Placeholders en attendant les vrais visuels : blocs gris-beige unis avec un libellé (pas d'images externes).
- Ratios : portfolio en 4:5 (mode) et 1:1, hero en 4:5.
- Pour les vraies images : `loading="lazy"` (sauf le hero), un `alt` descriptif et le format WebP.

## 9. Fichiers
- `index.html` : HTML sémantique (`header`, `main`, `section[id]`, `footer`)
- `styles.css` : tokens, puis base, puis composants, puis sections
- Pas de framework. Le JS se limite à l'éventuel filtre du portfolio.

## 10. Méthode
- Une section à la fois.
- Vérification à 390px et à 1440px avant de valider.
- Un commit après chaque étape.
