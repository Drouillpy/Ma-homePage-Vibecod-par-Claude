# DESIGN.md — Homepage « Studio Prisme » (nom provisoire)

## 1. Positionnement
- **Qui** : créateur de contenus IA pour les marques.
- **Cible** : marques de mode (en priorité), de déco et d'objets, de joaillerie (bijoux, montres, accessoires précieux).
- **Objectif n°1** : faire voir le portfolio. Le CTA principal est toujours « Voir le portfolio ».
- **Arguments** : *moins cher qu'un shooting* et *créativité illimitée*.
- **Ton** : moderne, sobre, direct. On vouvoie les marques.
- **Principe visuel** : l'interface reste neutre, et c'est le portfolio qui apporte la couleur. Rien dans l'interface ne doit concurrencer les visuels.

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
| `--c-bg` | `#F7F6F3` | fond principal (blanc cassé chaud) |
| `--c-ink` | `#141414` | texte, fonds sombres |
| `--c-muted` | `#6B6862` | texte secondaire |
| `--c-primary` | `#141414` | CTA (boutons couleur encre) |
| `--c-primary-ink` | `#FFFFFF` | texte sur primary |
| `--c-accent` | `#8A7560` | taupe : un mot en italique dans un titre, rien de plus |
| `--c-surface` | `#FFFFFF` | cartes |
| `--c-line` | `#E3E0DA` | bordures |
| `--c-ph-1/2/3` | `#E6E2DC` / `#D9D4CC` / `#CCC6BC` | placeholders d'images |

- Aucune couleur vive, aucun dégradé, aucune ombre décorative dans l'interface.
- L'accent taupe est utilisé avec parcimonie, une fois par section au maximum.
- Contraste texte ≥ 4.5:1.

## 4. Typographie (Google Fonts)
- **Titres** : `Space Grotesk` 700, avec un letter-spacing de -0.02em
- **Texte** : `Inter` 400 / 500 / 600
- Échelle fluide :
  - `--fs-hero` : `clamp(2.5rem, 4vw + 1rem, 4.5rem)`
  - `--fs-h2` : `clamp(2rem, 3vw + 1rem, 3.5rem)`
  - `--fs-h3` : `1.375rem`
  - `--fs-body` : `1.0625rem` (17px), line-height 1.6
  - `--fs-small` : `0.875rem`

## 5. Espacements et mise en page
- Échelle : `--s-1` 4px · `--s-2` 8px · `--s-3` 16px · `--s-4` 24px · `--s-5` 32px · `--s-6` 48px · `--s-7` 72px · `--s-8` 112px
- Conteneur : `max-width: 1200px`, gouttière de **20px** sur mobile et de 32px à partir de 768px
- Padding vertical des sections : `--s-7` sur mobile, `--s-8` sur desktop
- Rayons : `--r-sm` 10px · `--r-md` 18px · `--r-lg` 28px · `--r-pill` 999px
- Ombre : `--shadow: 0 10px 30px -12px rgb(22 19 31 / .18)`, réservée aux éléments flottants (menus), jamais pour décorer

## 6. Points de rupture (mobile first)
- Base : **390px** (référence mobile)
- `@media (min-width: 768px)` : tablette
- `@media (min-width: 1100px)` : desktop. Référence de vérification : **1440px**
- Pas de scroll horizontal, quelle que soit la largeur.

## 7. Composants
- **Bouton primaire** : fond `--c-ink`, texte blanc, `--r-pill`, padding 14px × 26px, 600. Au survol : fond `#333`.
- **Bouton secondaire** : fond transparent, bordure 2px `--c-line`, qui passe en `--c-ink` au survol.
- **Badge** : fond `--c-surface`, bordure 1px `--c-line`, texte `--c-muted`, `--fs-small`.
- **Carte** : fond `--c-surface`, bordure 1px `--c-line`, `--r-md`, padding `--s-5`.
- **Filtre portfolio** : rangée de pastilles. La pastille active est en `--c-ink` avec un texte blanc.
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
