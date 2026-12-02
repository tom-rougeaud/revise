# Réviser en maths (version 1.5.2)

Pages de révision pour la voie professionnelle : **3e Prépa-Métiers, les 10 chapitres** (nombres entiers, fractions et puissances, calcul littéral, proportionnalité, fonctions, statistiques, probabilités, Pythagore et trigonométrie, échelles et Thalès, espace et transformations). Chaque chapitre a sa couleur et ses neuf pages.

👉 En ligne : https://tom-rougeaud.github.io/revise/

Neuf pages par chapitre, toujours accessibles depuis l’en-tête : **fiche** (à imprimer), **glossaire** (7 mots du manuel), **cartes flash** (je savais / à revoir, progression gardée), **automatismes sans calculatrice** (séries chronométrées de 10 questions, correction expliquée, meilleur score gardé), **QCM interactif** (nombres tirés au hasard, erreurs expliquées), **cours complet**, **méthodes pas à pas** (essai avec ses propres nombres), **exemples** (solution rédigée, nombres qui changent), **questions types** (+ 3 problèmes complets).

- Le contenu reprend le manuel de 3e Prépa-Métiers (l’original n’est pas modifié). Les familles de questions du QCM s’inspirent de Flash Maths.
- Aucune donnée ne quitte l’appareil : scores, pages vues et taille du texte restent dans le navigateur (export, import et effacement dans « Confidentialité »).
- Sans CDN, sans police distante ; fonctionne hors ligne ; installable sur l’écran d’accueil.
- Direction artistique du manuel : Nunito Sans + Outfit, une couleur par page, une teinte par chapitre (chapitre 1 : violet), fond de signes de maths, tuiles, textes courts.

Les pages sont fabriquées par un script d’assemblage (hors dépôt) : chaque page est un fichier HTML autonome.

Tom Rougeaud · Réalisé avec l’aide de l’IA : Claude Sonnet 5.5 (Anthropic) · licence CC BY-NC 4.0.

Formules : fractions, puissances et racines sont rendues en LaTeX avec **KaTeX** (dossier `katex/`, fichiers locaux, licence MIT, aucun CDN). Dans les textes : `$\dfrac{3}{4}$`, `$a = b \times k$`, ou simplement `3/4`, `2³`, `m²` (convertis automatiquement).

## Version 1.3.0 : les 10 chapitres de 3PM
- Chaque chapitre a sa couleur et ses 10 pages (fiche, glossaire, cartes flash, cours, méthodes, exemples, QCM, automatismes, questions types), à l’adresse `3pm/<chapitre>/` (pratique pour un tag NFC).
- Chapitres : diviseurs, fractions-puissances, calcul-litteral, proportionnalite, fonctions, statistiques, probabilites, pythagore-trigo, echelles-thales, espace-transformations.
- Questions et automatismes tirés au hasard : chaque réponse a été recalculée de façon indépendante sur plusieurs dizaines de milliers de tirages.
- Calculs LaTeX : jamais coupés au milieu d’une étape ; trop larges, ils rétrécissent, puis passent sur plusieurs lignes coupées seulement avant « = » ou « ≈ ».

## Version 1.4.0
- Boutons « Manuel de 3e » (accueil, page de chapitre, cours) : lien vers le manuel, au bon chapitre.
- Bouton « QR code » sur la page de chapitre : plein écran à projeter au tableau (bibliothèque qrcode-generator, MIT, embarquée).
- Figures : étiquettes placées pour ne jamais chevaucher une courbe ni un autre texte.

## Version 1.5.0 : des couleurs qui guident l’œil
- Couleurs employées avec parcimonie, sans changer le contenu : un même ton relie la lettre et la valeur qui la remplace (calcul littéral, fonctions), chaque produit d’un développement a sa couleur, l’hypoténuse (rouge brique) se distingue des côtés de l’angle droit (violet) dans Pythagore.
- Calcul littéral : nouvelle figure à flèches colorées dans le cours (développer (x + 5)(x + 2)), arcs emboîtés sans chevauchement.
- Fiches et cours : quelques formules clés colorées (même code de couleurs que les exemples).

## Version 1.5.1 : pièges mis en avant
- Fiches : les erreurs fréquentes passent en gras dans les encadrés « Attention » (par exemple « 1 n’est pas premier », « jamais en soustrayant ») ; six sections n’avaient aucun encadré, elles en ont un (signe devant une parenthèse, diviseur ou multiple, échelle, division par 3 des volumes, image et antécédent, calcul d’un pourcentage).
- Formules : remesurées quand les polices KaTeX ont fini de charger ; un calcul trop large passe sur plusieurs lignes plus tôt, au lieu de rétrécir à l’excès ou d’être coupé.

## Version 1.5.2 : audit des fenêtres et des formules
- Testé de 240 à 1920 px de large (101 pages, plus de 2 600 formules) : aucune formule coupée, aucun LaTeX brut, aucune erreur KaTeX, aucune erreur de console.
- Corrigé : débordement horizontal sous 300 px (glossaire, cours, méthodes, crible, étapes en colonnes, barre de taille du texte).
- Convertisseur de formules : exposants négatifs (10⁻²), mots accentués (côté²), racines de sommes (√(a² + b²)), puissances de parenthèses ((2 × 3)²), polynômes écrits d’un bloc (x² + 4x + 3).
- Limite connue : sous 250 px, une seule page (fiche des statistiques) garde un défilement horizontal pour une formule très longue.
