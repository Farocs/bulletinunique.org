# Charte graphique — Bulletin Unique

Résumé de la direction artistique du site, pour la reprendre dans un autre support (application mobile, affiches, etc.). Les valeurs viennent de `css/style.css`, qui fait foi.

## Idée directrice

**Tract et bulletin de vote imprimés.** Du papier blanc, de l'encre bleu nuit, des à-plats de couleur, des ombres dures décalées (comme un décalage d'impression), des cases à cocher. Le logo a une ombre orange décalée : le texte « BULLETIN UNIQUE » la reprend.

Ce qu'on évite : dégradés, ombres floues, coins très arrondis, effets « verre » ou « néon », cartes flottantes génériques. Tout est net, à angles droits, avec un trait d'encre de 2 px.

## Couleurs

| Rôle | Nom | Valeur |
| --- | --- | --- |
| Encre : texte, traits, ombres | `ink` | `#111a2e` |
| Bleu principal | `blue` | `#326496` |
| Bleu foncé (survol) | `blue-deep` | `#1f4470` |
| Orange d'accent, boutons | `orange` | `#ff9f1a` |
| Orange pâle (fonds, ligne cochée) | `orange-soft` | `#ffd9a0` |
| Bleu pâle (fonds alternés) | `blue-soft` | `#cfe0f4` |
| Papier / fond | `paper`, `sheet` | `#ffffff` |
| Fond de bandeau discret | `paper-2` | `#eef3f9` |

Usage : fond blanc, texte et traits en encre. Le bleu sert aux bandeaux et au mot « UNIQUE ». L'orange est réservé aux actions (boutons) et aux accents. Les sections sombres utilisent l'encre en fond avec du texte blanc et de l'orange.

## Typographie

Trois polices, toutes sous licence SIL OFL (fichiers `woff2` dans `fonts/`) :

- **Big Shoulders Display**, graisse 800–900, capitales : titres, boutons, menu. Interligne serré (≈ 0,95–1).
- **Source Serif 4** (romain et italique) : texte courant, 18 px, interligne 1,6. L'italique sert aux sous-titres.
- **IBM Plex Mono**, graisse 500–600 : étiquettes, numéros, mentions, comme un formulaire. Petites capitales espacées (`letter-spacing` ≈ 0,1 à 0,12 em).

Tailles des titres : modérées (le premier jet était trop imposant). Titre principal ≈ 3,4 à 6,6 rem ; titres de section ≈ 2,3 à 3,9 rem ; titres de carte ≈ 1,3 à 1,6 rem.

Le mot-clé **« BULLETIN UNIQUE »** dans un titre s'écrit en capitales bleues avec une ombre orange décalée : `text-shadow: .045em .045em 0 #ff9f1a`.

## Formes, traits et ombres

- Trait : `2px solid #111a2e` sur toutes les boîtes (cartes, boutons, champs).
- Ombre dure, sans flou : `8px 8px 0 #111a2e` (grandes boîtes), `4px 4px 0 #111a2e` (boutons, petits éléments).
- Angles droits : pas de `border-radius`.
- Fond d'en-tête : papier quadrillé très léger (lignes `#e6edf6`, pas de 36 px).

## Composants

- **Bouton** : fond orange, trait et ombre d'encre, texte Big Shoulders 800 en capitales. Au survol : se décale de (−2, −2) et l'ombre grandit ; à l'appui : s'enfonce de (+4, +4) et l'ombre disparaît. Variante « ghost » : fond blanc.
- **Case à cocher** (un seul composant partout) : carré de 1,6 rem, bordure encre ≈ 2,5 px, fond blanc. Cochée : une croix « ✕ » à main levée, deux traits d'encre de 6 sur 40 (bouts arrondis), qui dépasse un peu de la case (150 % de sa taille). Elle sert dans le bulletin d'exemple, la pagination des slogans et les étiquettes.
- **Étiquette de section** (kicker) : fond encre, texte blanc en mono, numéro orange (`01 / EXPLICATIONS`).
- **Carte** : bandeau d'illustration (fond orange pâle ou bleu pâle avec une trame de points d'imprimerie) + numéro dans un coin noir, puis titre et texte. Trait encre, ombre dure. Sur fond sombre, l'ombre devient orange.
- **Panneau** : boîte blanche ou bleu pâle avec trait et ombre dure.
- **Bandeau de chiffres** : fond bleu, chiffres en Big Shoulders orange, bords droits.
- **Bulletin de vote d'exemple** : feuille blanche légèrement inclinée avec un talon vertical en pointillés, liste de candidats avec un symbole (carré, rond, triangle, losange, étoile), une ligne cochée surlignée en orange pâle, et un petit tampon bleu en mono.
- **Pied de page** : fond blanc, trois colonnes (logo et slogan, plan du site, réseaux), barre d'encre en bas pour les crédits.

## Illustrations

Sept SVG originaux dans `img/illustrations/`, en style sérigraphie : contours d'encre épais (≈ 5 px), à-plats orange, bleu et crème, ombre décalée en encre, format 320 × 240. Les croix de vote y sont dessinées comme celle du composant case à cocher (encre, bouts arrondis). Libres de droits : créées pour ce projet.

## Icônes

Jeu Lucide (licence ISC) en trait ; logos de réseaux Simple Icons (CC0). Trait épaissi (≈ 3) dans les boutons.

## Mouvement

Sobre : apparition douce des blocs au défilement, croix du bulletin « dessinée » à l'arrivée, tampon qui se pose. Tout est désactivé avec `prefers-reduced-motion`.

## Ton éditorial

Direct, citoyen, concret : des chiffres (÷ 10 de papier, ≈ 4× moins cher, 99 % de bulletins inutilisés), des phrases courtes, des questions suivies d'une réponse affirmative (« C'est possible avec le bulletin unique ! »). Tutoiement évité, vouvoiement pour s'adresser au lecteur.

## Pour l'application mobile

Reprendre tels quels : les couleurs, les trois polices, le trait de 2 px avec ombre dure, la case à cocher, les illustrations. À adapter : zones tactiles d'au moins 44 px, ombre dure réduite à 4 px sur petit écran, navigation basse en cases à cocher ou onglets carrés, pas de survol (remplacer par l'état « appuyé » : le bouton s'enfonce).
