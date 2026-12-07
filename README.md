# CodeZéro

Un site pour apprendre les bases du code (HTML/CSS, JavaScript, Python) avec des leçons courtes et un éditeur intégré pour tester son code directement dans la page.

## Fonctionnalités

- Leçons avec explication, exemple et exercice
- Éditeur intégré : console pour JavaScript, Python dans le navigateur (Pyodide), aperçu en direct pour HTML/CSS
- Vérification automatique des exercices
- Progression sauvegardée dans le navigateur (`localStorage`)
- Mode clair / sombre
- Responsive (mobile)

## Technologies

HTML, CSS et JavaScript, sans framework. [Pyodide](https://pyodide.org) pour exécuter Python.

## Lancer le projet

Ouvrir `index.html` dans un navigateur, ou utiliser l'extension **Live Server** de VS Code.

## Structure

```
index.html        Accueil (choix du langage)
langage.html      Liste des leçons d'un langage
lecon.html        Une leçon + l'éditeur
css/style.css     Styles
js/lecons.js      Contenu de toutes les leçons
js/executeurs.js  Exécution du code (JS, Python, HTML)
js/app.js         Logique des pages, progression, thème
```

## Ajouter une leçon

Dans `js/lecons.js`, ajoute un objet dans le tableau `lecons` du langage :

```js
{
  titre: "Les conditions",
  explication: `<p>...</p>`,
  exemple: `if (age >= 18) { ... }`,
  exercice: {
    consigne: "...",
    depart: "// Écris ton code ici\n",
    verifier: (code, sortie) => sortie.includes("..."),
  },
},
```
