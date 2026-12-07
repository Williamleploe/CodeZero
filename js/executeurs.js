/*
 * Les "exécuteurs" lancent le code de l'élève et renvoient ce qu'il a affiché.
 * Quand il y a une erreur, on l'explique avec des mots simples.
 */

// ----- Erreurs JavaScript expliquées simplement -----
function erreurJSSimple(e) {
  const msg = e.message;
  let explication;

  if (e.name === "ReferenceError") {
    const nom = (msg.match(/^(\S+) is not defined/) || [])[1] || "ce mot";
    explication = `🤔 Je ne connais pas « ${nom} ».\nTu as bien créé cette boîte avec let ? Vérifie l'orthographe (les majuscules comptent !).\nSi c'est du texte, mets-le entre guillemets " ".`;
  } else if (e.name === "SyntaxError") {
    if (/string|Invalid or unexpected token/i.test(msg)) explication = `✏️ Il manque sûrement un guillemet " quelque part.`;
    else if (/missing \)/i.test(msg)) explication = "✏️ Il manque une parenthèse fermante ).";
    else if (/end of input/i.test(msg)) explication = "✏️ Il manque une accolade } ou une parenthèse ) à la fin.";
    else explication = "✏️ Il y a une petite faute de frappe dans ton code.\nVérifie les guillemets \" \", les parenthèses ( ) et les accolades { }.";
  } else {
    explication = "😵 Oups, quelque chose ne va pas dans ton code.";
  }
  return `${explication}\n\n(message de l'ordi : ${e.name}: ${msg})`;
}

// ----- Erreurs Python expliquées simplement -----
function erreurPythonSimple(message) {
  const derniere = String(message).trim().split("\n").pop();
  let explication;

  if (/^IndentationError/.test(derniere)) {
    explication = "↹ Problème de décalage !\nLes lignes à l'intérieur d'un if ou d'un for doivent commencer par un décalage (touche Tab).";
  } else if (/^NameError/.test(derniere)) {
    const nom = (derniere.match(/name '([^']+)'/) || [])[1] || "ce mot";
    explication = `🤔 Je ne connais pas « ${nom} ».\nTu as bien créé cette boîte avant ? Vérifie l'orthographe.\nSi c'est du texte, mets-le entre guillemets " ".`;
  } else if (/^SyntaxError/.test(derniere)) {
    if (/unterminated string|EOL/i.test(derniere)) explication = `✏️ Il manque un guillemet " pour fermer ton texte.`;
    else if (/was never closed/i.test(derniere)) explication = "✏️ Il manque une parenthèse fermante ).";
    else if (/expected ':'/i.test(derniere)) explication = "✏️ Il manque les deux-points : à la fin de la ligne du if, du else ou du for.";
    else explication = "✏️ Il y a une petite faute de frappe dans ton code.\nVérifie les guillemets, les parenthèses et les deux-points.";
  } else if (/^TypeError/.test(derniere)) {
    explication = "🧩 Tu mélanges du texte et des nombres ?\nDans print, sépare-les avec une virgule.";
  } else {
    explication = "😵 Oups, quelque chose ne va pas dans ton code.";
  }
  return `${explication}\n\n(message de l'ordi : ${derniere})`;
}

// ----- JavaScript : on remplace console.log pour récupérer ce qui est affiché -----
async function executerJS(code) {
  const lignes = [];
  const formater = (valeurs) =>
    valeurs.map((v) => (typeof v === "object" ? JSON.stringify(v) : String(v))).join(" ");

  const fausseConsole = {
    log: (...v) => lignes.push(formater(v)),
    error: (...v) => lignes.push("Erreur : " + formater(v)),
    warn: (...v) => lignes.push("Attention : " + formater(v)),
  };

  try {
    new Function("console", code)(fausseConsole);
  } catch (e) {
    lignes.push(erreurJSSimple(e));
  }
  return lignes.join("\n");
}

// ----- Python : Pyodide fait tourner Python directement dans le navigateur -----
let pyodidePret = null;

function chargerPython() {
  if (!pyodidePret) {
    pyodidePret = new Promise((resoudre, rejeter) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js";
      script.onload = () => loadPyodide().then(resoudre, rejeter);
      script.onerror = () => {
        pyodidePret = null; // pour pouvoir réessayer
        rejeter(new Error("Impossible de réveiller Python. Vérifie ta connexion internet !"));
      };
      document.head.append(script);
    });
  }
  return pyodidePret;
}

async function executerPython(code) {
  const pyodide = await chargerPython();
  const lignes = [];
  pyodide.setStdout({ batched: (texte) => lignes.push(texte) });
  pyodide.setStderr({ batched: (texte) => lignes.push(texte) });

  try {
    await pyodide.runPythonAsync(code);
  } catch (e) {
    lignes.push(erreurPythonSimple(e.message));
  }
  return lignes.join("\n");
}

// ----- HTML : on affiche le code dans un iframe (aperçu) -----
async function executerHTML(code, iframe) {
  iframe.srcdoc = code;
  return code;
}

const EXECUTEURS = {
  html: executerHTML,
  js: executerJS,
  python: executerPython,
};
