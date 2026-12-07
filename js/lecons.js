/*
 * Toutes les leçons du site.
 *
 * Pour ajouter une leçon, copie un objet { titre, emoji, bulles, exemple, exercice }
 * et colle-le à la fin du tableau "lecons" du langage voulu.
 *
 *  - bulles   : ce que Bip explique, une petite idée par bulle (phrases courtes !)
 *  - exemple  : un code qui marche, que l'élève peut essayer
 *  - exercice :
 *      consigne : la mission
 *      depart   : le code déjà écrit dans l'éditeur au début
 *      indice   : un coup de pouce
 *      solution : la réponse (proposée après 2 essais ratés)
 *      verifier(code, sortie) : renvoie true si c'est réussi
 *          code   = ce que l'élève a écrit
 *          sortie = ce que son code a affiché
 */
const LANGAGES = {
  html: {
    nom: "HTML & CSS",
    icone: "🎨",
    couleur: "#ff8a3d",
    description: "Construis ta propre page web, avec des titres, des listes et des couleurs.",
    badge: "🎨",
    nomBadge: "Artiste du web",
    fichier: "index.html",
    lecons: [
      {
        titre: "Ta première page",
        emoji: "📄",
        bulles: [
          "Une page web, c'est comme une <strong>affiche</strong>. Le <strong>HTML</strong> sert à dire ce qu'on met dessus : des titres, du texte, des images…",
          "On écrit avec des <strong>balises</strong>. Une balise, c'est un mot entre <code>&lt;</code> et <code>&gt;</code>.<br>Elles vont par deux : une pour <strong>ouvrir</strong>, une pour <strong>fermer</strong> (avec un <code>/</code>).",
          "<code>&lt;h1&gt;</code> = un <strong>grand titre</strong>.<br><code>&lt;p&gt;</code> = un <strong>paragraphe</strong> (du texte normal).<br>Regarde l'exemple en dessous 👇",
        ],
        exemple: `<h1>Bonjour !</h1>\n<p>Je m'appelle Bip et j'adore les robots.</p>`,
        exercice: {
          consigne: "Écris un <strong>grand titre</strong> avec ton prénom, puis un <strong>paragraphe</strong> qui dit ce que tu aimes.",
          depart: "<!-- Écris ton code en dessous -->\n",
          indice: "Écris <code>&lt;h1&gt;</code>, puis ton prénom, puis ferme avec <code>&lt;/h1&gt;</code>. Ensuite fais pareil avec <code>&lt;p&gt;</code>.",
          solution: "<h1>Léa</h1>\n<p>J'aime le foot et les jeux vidéo.</p>",
          verifier: (code) => /<h1>[^<]+<\/h1>/i.test(code) && /<p>[^<]+<\/p>/i.test(code),
        },
      },
      {
        titre: "Faire une liste",
        emoji: "📝",
        bulles: [
          "Pour faire une liste (de courses, de jeux, de copains…), on utilise <code>&lt;ul&gt;</code>. C'est la <strong>boîte</strong> qui contient toute la liste.",
          "Dans la boîte, chaque chose se met dans un <code>&lt;li&gt;</code>.<br>Un <code>&lt;li&gt;</code> = <strong>une ligne</strong> avec un petit point devant.",
        ],
        exemple: `<ul>\n  <li>Pizza</li>\n  <li>Frites</li>\n  <li>Glace au chocolat</li>\n</ul>`,
        exercice: {
          consigne: "Fais une liste de <strong>3 choses</strong> que tu aimes (des jeux, des plats, des animaux…).",
          depart: "<ul>\n  \n</ul>\n",
          indice: "Entre <code>&lt;ul&gt;</code> et <code>&lt;/ul&gt;</code>, écris 3 lignes comme celle-ci : <code>&lt;li&gt;Minecraft&lt;/li&gt;</code>",
          solution: "<ul>\n  <li>Minecraft</li>\n  <li>Les chats</li>\n  <li>Les crêpes</li>\n</ul>",
          verifier: (code) => /<ul>/i.test(code) && (code.match(/<li>[^<]+<\/li>/gi) || []).length >= 3,
        },
      },
      {
        titre: "Mettre de la couleur",
        emoji: "🖌️",
        bulles: [
          "Le <strong>CSS</strong>, c'est la <strong>peinture</strong> de ta page : les couleurs, les tailles, la déco.",
          "On l'écrit dans <code>&lt;style&gt;</code>. On dit <strong>quoi</strong> peindre (par exemple <code>h1</code>), puis <strong>comment</strong>, entre accolades <code>{ }</code>.",
          "<code>color</code> change la couleur du texte. Les couleurs s'écrivent en anglais : <code>red</code> (rouge), <code>blue</code> (bleu), <code>green</code> (vert), <code>orange</code>… 🌈",
        ],
        exemple: `<style>\n  h1 {\n    color: tomato;\n    font-size: 50px;\n  }\n</style>\n\n<h1>Un titre en couleur</h1>`,
        exercice: {
          consigne: "Le paragraphe est déjà écrit. Mets-le en <strong>couleur</strong> en ajoutant <code>color</code> dans le <code>&lt;style&gt;</code>.",
          depart: "<style>\n  p {\n    \n  }\n</style>\n\n<p>Mon texte en couleur</p>\n",
          indice: "Entre les accolades de <code>p</code>, écris <code>color: blue;</code> (ou une autre couleur).",
          solution: "<style>\n  p {\n    color: blue;\n  }\n</style>\n\n<p>Mon texte en couleur</p>\n",
          verifier: (code) => /p\s*\{[^}]*color\s*:\s*[#\w]+/i.test(code) && /<p>[\s\S]+<\/p>/i.test(code),
        },
      },
      {
        titre: "Faire un lien",
        emoji: "🔗",
        bulles: [
          "Un <strong>lien</strong>, c'est un texte sur lequel on clique pour aller sur un autre site.",
          "On utilise la balise <code>&lt;a&gt;</code>. L'adresse du site se met dans <code>href=\"...\"</code>.<br>Le texte à cliquer se met entre les deux balises.",
        ],
        exemple: `<a href="https://www.wikipedia.org">Aller sur Wikipédia</a>`,
        exercice: {
          consigne: "Fais un <strong>lien</strong> vers ton site préféré.",
          depart: "<!-- Écris ton lien en dessous -->\n",
          indice: "Copie l'exemple, puis change l'adresse et le texte à cliquer.",
          solution: `<a href="https://www.youtube.com">Regarder des vidéos</a>`,
          verifier: (code) => /<a\s+href\s*=\s*["'][^"']+["'][^>]*>[^<]+<\/a>/i.test(code),
        },
      },
    ],
  },

  js: {
    nom: "JavaScript",
    icone: "⚡",
    couleur: "#ffc93c",
    description: "Donne des ordres à l'ordinateur et rends tes pages vivantes.",
    badge: "⚡",
    nomBadge: "Magicien JS",
    fichier: "script.js",
    lecons: [
      {
        titre: "Faire parler l'ordi",
        emoji: "💬",
        bulles: [
          "Un programme, c'est une <strong>liste d'ordres</strong> pour l'ordinateur. Il obéit à tout… mais il faut être <strong>très précis</strong> ! 🤖",
          "Pour lui faire <strong>afficher</strong> un message, on écrit <code>console.log()</code>.<br>Le message se met entre <strong>guillemets</strong> <code>\" \"</code>.",
          "Les nombres, pas besoin de guillemets. L'ordi peut même faire des <strong>calculs</strong> ! 🧮",
        ],
        exemple: `console.log("Salut !");\nconsole.log(2 + 3);`,
        exercice: {
          consigne: "Fais afficher le message <code>Bonjour le monde</code>.",
          depart: "// Écris ton code en dessous\n",
          indice: "Écris <code>console.log(\"…\");</code> et remplace les <code>…</code> par ton message.",
          solution: `console.log("Bonjour le monde");`,
          verifier: (code, sortie) => sortie.toLowerCase().includes("bonjour le monde"),
        },
      },
      {
        titre: "Les boîtes à mémoire",
        emoji: "📦",
        bulles: [
          "Une <strong>variable</strong>, c'est une <strong>boîte avec une étiquette</strong>. On range quelque chose dedans pour s'en resservir plus tard.",
          "Pour créer une boîte, on écrit <code>let</code>, puis le <strong>nom</strong> de la boîte, puis <code>=</code> et ce qu'on met dedans.",
          "Pour coller du texte et une boîte ensemble, on utilise le <code>+</code>.",
        ],
        exemple: `let jeu = "Minecraft";\nconsole.log("Mon jeu préféré : " + jeu);`,
        exercice: {
          consigne: "Crée une boîte <code>prenom</code> avec ton prénom dedans, puis affiche <code>Salut</code> suivi de ton prénom.",
          depart: "// Écris ton code en dessous\n",
          indice: "Ligne 1 : crée la boîte avec <code>let prenom = \"…\";</code><br>Ligne 2 : affiche avec <code>console.log(\"Salut \" + prenom);</code>",
          solution: `let prenom = "Léo";\nconsole.log("Salut " + prenom);`,
          verifier: (code, sortie) => /(let|const|var)\s+prenom\s*=/.test(code) && /^salut \S+/im.test(sortie),
        },
      },
      {
        titre: "Si… sinon…",
        emoji: "🤔",
        bulles: [
          "Parfois, l'ordi doit <strong>choisir</strong>. Comme toi : <em>s'il pleut</em>, je prends un parapluie ☔, <em>sinon</em> je prends une casquette 🧢.",
          "En code, « si » se dit <code>if</code> et « sinon » se dit <code>else</code>.<br>La question se met entre parenthèses <code>( )</code>.",
          "Pour comparer : <code>&gt;</code> veut dire <strong>plus grand</strong>, <code>&lt;</code> <strong>plus petit</strong>, et <code>&gt;=</code> <strong>plus grand ou égal</strong>.",
        ],
        exemple: `let age = 12;\n\nif (age >= 18) {\n  console.log("Tu es majeur");\n} else {\n  console.log("Tu es mineur");\n}`,
        exercice: {
          consigne: "Si la <code>note</code> est plus grande ou égale à 10, affiche <code>Gagné</code>. Sinon, affiche <code>Perdu</code>.",
          depart: "let note = 15;\n\n// Écris ton if / else en dessous\n",
          indice: "Copie la forme de l'exemple : <code>if (note &gt;= 10) { … } else { … }</code>",
          solution: `let note = 15;\n\nif (note >= 10) {\n  console.log("Gagné");\n} else {\n  console.log("Perdu");\n}`,
          verifier: (code, sortie) => /if\s*\(/.test(code) && /else/.test(code) && /gagn|perdu/i.test(sortie),
        },
      },
      {
        titre: "Répéter sans se fatiguer",
        emoji: "🔁",
        bulles: [
          "Écrire 100 fois la même chose, c'est long… 😴 Les <strong>boucles</strong> font répéter l'ordi à ta place !",
          "<code>for</code> veut dire « pour ». <code>for (let i = 1; i &lt;= 3; i++)</code> veut dire : <strong>compte de 1 à 3</strong>.",
          "<code>i</code> est un <strong>compteur</strong> : il vaut 1, puis 2, puis 3. Tout ce qui est entre les accolades est répété à chaque tour. 🔢",
        ],
        exemple: `for (let i = 1; i <= 3; i++) {\n  console.log("Tour numéro " + i);\n}`,
        exercice: {
          consigne: "Fais compter l'ordi de <strong>1 à 5</strong> (un nombre par ligne).",
          depart: "// Écris ta boucle en dessous\n",
          indice: "Reprends l'exemple, change le <code>3</code> en <code>5</code>, et affiche seulement <code>i</code>.",
          solution: `for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}`,
          verifier: (code, sortie) => /for\s*\(/.test(code) && sortie.trim().split(/\s+/).join(",") === "1,2,3,4,5",
        },
      },
    ],
  },

  python: {
    nom: "Python",
    icone: "🐍",
    couleur: "#4dabf7",
    description: "Le langage le plus simple à lire. Parfait pour débuter !",
    badge: "🐍",
    nomBadge: "Charmeur de Python",
    fichier: "main.py",
    lecons: [
      {
        titre: "Faire parler l'ordi",
        emoji: "💬",
        bulles: [
          "En Python, pour <strong>afficher</strong> un message, on écrit <code>print()</code>. « Print » veut dire « imprimer » en anglais. 🖨️",
          "Le message se met entre <strong>guillemets</strong> <code>\" \"</code>. Les nombres, pas besoin !",
          "<em>Petite info : la première fois, Python met quelques secondes à se réveiller. C'est normal ! 😴</em>",
        ],
        exemple: `print("Salut !")\nprint(2 + 3)`,
        exercice: {
          consigne: "Fais afficher le message <code>Bonjour le monde</code>.",
          depart: "# Écris ton code en dessous\n",
          indice: "Écris <code>print(\"…\")</code> et remplace les <code>…</code> par ton message.",
          solution: `print("Bonjour le monde")`,
          verifier: (code, sortie) => sortie.toLowerCase().includes("bonjour le monde"),
        },
      },
      {
        titre: "Les boîtes à mémoire",
        emoji: "📦",
        bulles: [
          "Une <strong>variable</strong>, c'est une <strong>boîte avec une étiquette</strong>. On range quelque chose dedans pour s'en resservir plus tard.",
          "En Python, c'est super simple : le <strong>nom</strong> de la boîte, puis <code>=</code>, puis ce qu'on met dedans.",
          "Pour afficher du texte et une boîte ensemble, on les sépare par une <strong>virgule</strong> dans <code>print</code>.",
        ],
        exemple: `jeu = "Minecraft"\nprint("Mon jeu préféré :", jeu)`,
        exercice: {
          consigne: "Crée une boîte <code>prenom</code> avec ton prénom dedans, puis affiche <code>Salut</code> suivi de ton prénom.",
          depart: "# Écris ton code en dessous\n",
          indice: "Ligne 1 : <code>prenom = \"…\"</code><br>Ligne 2 : <code>print(\"Salut\", prenom)</code>",
          solution: `prenom = "Léo"\nprint("Salut", prenom)`,
          verifier: (code, sortie) => /^\s*prenom\s*=/m.test(code) && /^salut \S+/im.test(sortie),
        },
      },
      {
        titre: "Si… sinon…",
        emoji: "🤔",
        bulles: [
          "Parfois, l'ordi doit <strong>choisir</strong>. Comme toi : <em>s'il pleut</em>, je prends un parapluie ☔, <em>sinon</em> je prends une casquette 🧢.",
          "En Python, « si » se dit <code>if</code> et « sinon » se dit <code>else</code>. On finit la ligne par <strong>deux-points</strong> <code>:</code>",
          "Très important : les lignes « à l'intérieur » sont <strong>décalées</strong> vers la droite. Appuie sur la touche <strong>Tab ⇥</strong> pour décaler.",
        ],
        exemple: `age = 12\n\nif age >= 18:\n    print("Tu es majeur")\nelse:\n    print("Tu es mineur")`,
        exercice: {
          consigne: "Si la <code>note</code> est plus grande ou égale à 10, affiche <code>Gagné</code>. Sinon, affiche <code>Perdu</code>.",
          depart: "note = 15\n\n# Écris ton if / else en dessous\n",
          indice: "Copie la forme de l'exemple. N'oublie pas les <code>:</code> et le décalage avec Tab !",
          solution: `note = 15\n\nif note >= 10:\n    print("Gagné")\nelse:\n    print("Perdu")`,
          verifier: (code, sortie) => /^\s*if\s/m.test(code) && /^\s*else\s*:/m.test(code) && /gagn|perdu/i.test(sortie),
        },
      },
      {
        titre: "Répéter sans se fatiguer",
        emoji: "🔁",
        bulles: [
          "Écrire 100 fois la même chose, c'est long… 😴 Les <strong>boucles</strong> font répéter l'ordi à ta place !",
          "<code>for i in range(1, 4):</code> veut dire : <strong>compte de 1 à 3</strong>.<br>Attention, <code>range</code> s'arrête <strong>juste avant</strong> le dernier nombre ! 😉",
          "<code>i</code> est un <strong>compteur</strong> : il vaut 1, puis 2, puis 3. Les lignes décalées sont répétées à chaque tour. 🔢",
        ],
        exemple: `for i in range(1, 4):\n    print("Tour numéro", i)`,
        exercice: {
          consigne: "Fais compter l'ordi de <strong>1 à 5</strong> (un nombre par ligne).",
          depart: "# Écris ta boucle en dessous\n",
          indice: "Pour aller jusqu'à 5, il faut écrire <code>range(1, 6)</code>. Puis affiche seulement <code>i</code>.",
          solution: `for i in range(1, 6):\n    print(i)`,
          verifier: (code, sortie) => /for\s+\w+\s+in\s+range/.test(code) && sortie.trim().split(/\s+/).join(",") === "1,2,3,4,5",
        },
      },
    ],
  },
};
