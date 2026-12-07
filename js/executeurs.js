/*
 * Les "exécuteurs" lancent le code de l'élève et renvoient ce qu'il a affiché.
 * Chacun renvoie une Promise<string>.
 */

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
    lignes.push(`❌ ${e.name} : ${e.message}`);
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
        rejeter(new Error("Impossible de charger Python (connexion internet ?)"));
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
    // On ne garde que la dernière ligne de l'erreur, plus lisible pour un débutant
    const derniere = String(e.message).trim().split("\n").pop();
    lignes.push("❌ " + derniere);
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
