/*
 * Toutes les leçons du site.
 * Pour ajouter une leçon : copie un objet { titre, explication, exemple, exercice }
 * et colle-le dans le tableau "lecons" du langage voulu.
 *
 * exercice.verifier(code, sortie) doit renvoyer true si l'exercice est réussi.
 *   - code   : ce que l'élève a écrit dans l'éditeur
 *   - sortie : ce que son code a affiché (console.log / print)
 */
const LANGAGES = {
  html: {
    nom: "HTML & CSS",
    icone: "🧱",
    couleur: "#e8590c",
    description: "La structure et le style des pages web.",
    fichier: "index.html",
    lecons: [
      {
        titre: "Ta première page",
        explication: `
          <p>HTML sert à décrire le <strong>contenu</strong> d'une page web. On utilise des <strong>balises</strong>
          qui entourent le texte : une balise ouvrante <code>&lt;p&gt;</code> et une balise fermante <code>&lt;/p&gt;</code>.</p>
          <p><code>&lt;h1&gt;</code> crée un grand titre et <code>&lt;p&gt;</code> crée un paragraphe.</p>`,
        exemple: `<h1>Bonjour !</h1>\n<p>Ceci est mon premier paragraphe.</p>`,
        exercice: {
          consigne: "Écris un titre <code>&lt;h1&gt;</code> avec ton prénom, puis un paragraphe <code>&lt;p&gt;</code> qui dit ce que tu aimes.",
          depart: "<!-- Écris ton code ici -->\n",
          verifier: (code) => /<h1>[^<]+<\/h1>/i.test(code) && /<p>[^<]+<\/p>/i.test(code),
        },
      },
      {
        titre: "Donner du style avec CSS",
        explication: `
          <p>CSS sert à changer l'<strong>apparence</strong> d'une page : couleurs, tailles, marges…</p>
          <p>On peut l'écrire dans une balise <code>&lt;style&gt;</code>. On choisit un élément (par exemple <code>h1</code>),
          puis on lui donne des <strong>propriétés</strong> entre accolades.</p>`,
        exemple: `<style>\n  h1 {\n    color: tomato;\n    font-size: 40px;\n  }\n</style>\n\n<h1>Un titre en couleur</h1>`,
        exercice: {
          consigne: "Crée un paragraphe <code>&lt;p&gt;</code> et utilise CSS pour changer sa couleur avec la propriété <code>color</code>.",
          depart: "<style>\n  \n</style>\n\n",
          verifier: (code) => /p\s*\{[^}]*color\s*:/i.test(code) && /<p>[\s\S]+<\/p>/i.test(code),
        },
      },
    ],
  },

  js: {
    nom: "JavaScript",
    icone: "⚡",
    couleur: "#d4a017",
    description: "Le langage qui rend les sites interactifs.",
    fichier: "script.js",
    lecons: [
      {
        titre: "Afficher un message",
        explication: `
          <p>En JavaScript, <code>console.log()</code> sert à <strong>afficher</strong> quelque chose.
          Le texte se met entre guillemets : c'est ce qu'on appelle une <strong>chaîne de caractères</strong>.</p>`,
        exemple: `console.log("Salut !");\nconsole.log(2 + 3);`,
        exercice: {
          consigne: "Affiche le message <code>Bonjour le monde</code>.",
          depart: "// Écris ton code ici\n",
          verifier: (code, sortie) => sortie.toLowerCase().includes("bonjour le monde"),
        },
      },
      {
        titre: "Les variables",
        explication: `
          <p>Une <strong>variable</strong> est une boîte qui garde une valeur. On la crée avec <code>let</code>
          (si elle peut changer) ou <code>const</code> (si elle ne change pas).</p>
          <p>On peut coller du texte et une variable avec le signe <code>+</code>.</p>`,
        exemple: `let age = 20;\nconst ville = "Paris";\nconsole.log("J'ai " + age + " ans et j'habite à " + ville);`,
        exercice: {
          consigne: "Crée une variable <code>prenom</code> avec ton prénom, puis affiche <code>Salut </code> suivi de ta variable.",
          depart: "// Écris ton code ici\n",
          verifier: (code, sortie) =>
            /(let|const)\s+prenom\s*=/.test(code) && /^salut \S+/im.test(sortie),
        },
      },
    ],
  },

  python: {
    nom: "Python",
    icone: "🐍",
    couleur: "#3776ab",
    description: "Simple à lire, parfait pour débuter.",
    fichier: "main.py",
    lecons: [
      {
        titre: "Afficher un message",
        explication: `
          <p>En Python, on affiche quelque chose avec <code>print()</code>.
          Le texte se met entre guillemets.</p>
          <p><em>Le premier lancement peut prendre quelques secondes : Python se charge dans ton navigateur.</em></p>`,
        exemple: `print("Salut !")\nprint(2 + 3)`,
        exercice: {
          consigne: "Affiche le message <code>Bonjour le monde</code>.",
          depart: "# Écris ton code ici\n",
          verifier: (code, sortie) => sortie.toLowerCase().includes("bonjour le monde"),
        },
      },
      {
        titre: "Les variables",
        explication: `
          <p>En Python, pas besoin de mot-clé pour créer une variable : on écrit juste son nom, <code>=</code>, puis sa valeur.</p>
          <p>Pour mélanger texte et variables facilement, on utilise une <strong>f-string</strong> : <code>f"..."</code> avec la variable entre accolades.</p>`,
        exemple: `age = 20\nville = "Paris"\nprint(f"J'ai {age} ans et j'habite à {ville}")`,
        exercice: {
          consigne: "Crée une variable <code>prenom</code> avec ton prénom, puis affiche <code>Salut </code> suivi de ta variable.",
          depart: "# Écris ton code ici\n",
          verifier: (code, sortie) => /^\s*prenom\s*=/m.test(code) && /^salut \S+/im.test(sortie),
        },
      },
    ],
  },
};
