# CodeZéro 🤖

Un site pour apprendre les bases du code (HTML/CSS, JavaScript, Python) en s'amusant, pensé pour les vrais débutants.
**Bip**, la mascotte robot, explique chaque idée en quelques phrases simples, puis on réussit des missions directement dans la page.

## Fonctionnalités

- 🗺️ **3 mondes** (HTML & CSS, JavaScript, Python) de 4 leçons, sur une carte façon jeu : chaque leçon se débloque quand on réussit la précédente
- 💬 **Explications bulle par bulle** avec Bip, en mots très simples
- ⌨️ **Éditeur intégré** : console pour JavaScript, Python dans le navigateur (Pyodide), aperçu en direct pour HTML/CSS
- 🎯 **Missions vérifiées automatiquement**, avec indice 💡 et solution 🆘 si on bloque
- 😵 **Erreurs expliquées en français simple** (« Il manque un guillemet », « Problème de décalage »…)
- ⭐ **XP, niveaux et badges**, confettis quand on réussit 🎉
- 💾 Progression sauvegardée dans le navigateur (`localStorage`)
- 🌙 Mode clair / sombre, adapté au mobile, respecte « réduire les animations »

## Technologies

HTML, CSS et JavaScript, sans framework. [Pyodide](https://pyodide.org) pour exécuter Python. Polices Baloo 2 et Nunito (Google Fonts).

## Lancer le projet

Ouvrir `index.html` dans un navigateur, ou utiliser l'extension **Live Server** de VS Code.
(Python et les polices ont besoin d'internet.)

## Structure

```
index.html          Accueil : profil (niveau, XP, badges) et choix du monde
langage.html        Carte des leçons d'un monde
lecon.html          Une leçon : bulles de Bip, exemple, mission
css/style.css       Tout le style
js/lecons.js        Le contenu de toutes les leçons
js/mascotte.js      Le dessin de Bip (SVG) et ses humeurs
js/executeurs.js    Exécution du code + erreurs expliquées simplement
js/confettis.js     Les confettis de victoire
js/app.js           Logique des pages, progression, XP, niveaux
```

## Ajouter une leçon

Dans `js/lecons.js`, ajoute un objet à la fin du tableau `lecons` du langage :

```js
{
  titre: "Les fonctions",
  emoji: "🧰",
  bulles: ["Première idée…", "Deuxième idée…"],
  exemple: `function direSalut() { ... }`,
  exercice: {
    consigne: "…",
    depart: "// Écris ton code en dessous\n",
    indice: "…",
    solution: "…",
    verifier: (code, sortie) => sortie.includes("…"),
  },
},
```
