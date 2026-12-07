/* ===== Outils ===== */
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

function echapperHTML(texte) {
  return texte.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

/* ===== Progression (sauvegardée dans le navigateur) ===== */
const CLE_PROGRESSION = "codezero-progression";

function lireProgression() {
  try {
    return JSON.parse(localStorage.getItem(CLE_PROGRESSION)) || {};
  } catch {
    return {};
  }
}

function estTerminee(langage, index) {
  return (lireProgression()[langage] || []).includes(index);
}

function marquerTerminee(langage, index) {
  const progression = lireProgression();
  const liste = progression[langage] || [];
  if (!liste.includes(index)) liste.push(index);
  progression[langage] = liste;
  localStorage.setItem(CLE_PROGRESSION, JSON.stringify(progression));
}

function nombreTerminees(langage) {
  return (lireProgression()[langage] || []).length;
}

/* ===== Thème clair / sombre ===== */
function appliquerTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("bouton-theme").textContent = theme === "dark" ? "☀️" : "🌙";
}

function initTheme() {
  const sauvegarde = localStorage.getItem("codezero-theme");
  const systeme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  appliquerTheme(sauvegarde || systeme);

  $("bouton-theme").addEventListener("click", () => {
    const nouveau = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("codezero-theme", nouveau);
    appliquerTheme(nouveau);
  });
}

/* ===== Page d'accueil ===== */
function pageAccueil() {
  $("grille-langages").innerHTML = Object.entries(LANGAGES)
    .map(([cle, l]) => {
      const faites = nombreTerminees(cle);
      const total = l.lecons.length;
      return `
        <a class="carte-langage" href="langage.html?l=${cle}" style="--couleur:${l.couleur}">
          <div class="icone">${l.icone}</div>
          <h3>${l.nom}</h3>
          <p>${l.description}</p>
          <div class="progression"><div style="width:${(faites / total) * 100}%"></div></div>
          <div class="progression-texte">${faites} / ${total} leçons terminées</div>
        </a>`;
    })
    .join("");
}

/* ===== Page d'un langage (liste des leçons) ===== */
function pageLangage() {
  const cle = params.get("l");
  const langage = LANGAGES[cle];
  if (!langage) return (location.href = "index.html");

  document.title = `${langage.nom} — CodeZéro`;
  const faites = nombreTerminees(cle);
  $("infos-langage").innerHTML = `
    <div style="font-size:2.5rem">${langage.icone}</div>
    <h1>${langage.nom}</h1>
    <p>${langage.description}</p>
    <div class="progression" style="--couleur:${langage.couleur}">
      <div style="width:${(faites / langage.lecons.length) * 100}%"></div>
    </div>`;

  $("liste-lecons").innerHTML = langage.lecons
    .map((lecon, i) => `
      <li class="${estTerminee(cle, i) ? "terminee" : ""}">
        <a href="lecon.html?l=${cle}&n=${i}">
          <span class="pastille">${estTerminee(cle, i) ? "✓" : i + 1}</span>
          ${lecon.titre}
        </a>
      </li>`)
    .join("");
}

/* ===== Page d'une leçon ===== */
function pageLecon() {
  const cle = params.get("l");
  const index = Number(params.get("n")) || 0;
  const langage = LANGAGES[cle];
  const lecon = langage?.lecons[index];
  if (!lecon) return (location.href = "index.html");

  const editeur = $("editeur");
  const sortie = $("sortie");
  const apercu = $("apercu");
  const message = $("message");
  const cleBrouillon = `codezero-brouillon-${cle}-${index}`;

  // Contenu de la leçon
  document.title = `${lecon.titre} — CodeZéro`;
  $("lien-retour").href = `langage.html?l=${cle}`;
  $("lien-retour").textContent = `← ${langage.nom}`;
  $("lecon-numero").textContent = `${langage.nom} · Leçon ${index + 1} / ${langage.lecons.length}`;
  $("lecon-titre").textContent = lecon.titre;
  $("lecon-explication").innerHTML = lecon.explication;
  $("lecon-exemple").textContent = lecon.exemple;
  $("exercice-consigne").innerHTML = lecon.exercice.consigne;
  $("nom-fichier").textContent = langage.fichier;

  // Pour le HTML, on montre un aperçu à la place de la console
  if (cle === "html") {
    sortie.hidden = true;
    apercu.hidden = false;
  }

  // L'éditeur garde un brouillon de ce que l'élève a tapé
  editeur.value = localStorage.getItem(cleBrouillon) ?? lecon.exercice.depart;
  editeur.addEventListener("input", () => localStorage.setItem(cleBrouillon, editeur.value));

  // Touche Tab = 2 espaces (au lieu de quitter la zone de texte)
  editeur.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    editeur.setRangeText("  ", editeur.selectionStart, editeur.selectionEnd, "end");
  });

  async function executer() {
    message.hidden = true;
    if (cle === "python") sortie.textContent = "⏳ Exécution…";
    try {
      const resultat = await EXECUTEURS[cle](editeur.value, apercu);
      if (cle !== "html") sortie.textContent = resultat || "(rien n'a été affiché)";
      return resultat;
    } catch (e) {
      sortie.textContent = "❌ " + e.message;
      return "";
    }
  }

  function afficherMessage(texte, ok) {
    message.textContent = texte;
    message.className = "message " + (ok ? "ok" : "ko");
    message.hidden = false;
  }

  $("bouton-executer").addEventListener("click", executer);

  $("bouton-verifier").addEventListener("click", async () => {
    const resultat = await executer();
    if (lecon.exercice.verifier(editeur.value, resultat)) {
      marquerTerminee(cle, index);
      afficherMessage("🎉 Bravo, exercice réussi ! Tu peux passer à la leçon suivante.", true);
    } else {
      afficherMessage("Pas encore… Relis la consigne et réessaie !", false);
    }
  });

  $("bouton-copier").addEventListener("click", () => {
    editeur.value = lecon.exemple;
    localStorage.setItem(cleBrouillon, editeur.value);
    executer();
  });

  $("bouton-reset").addEventListener("click", () => {
    editeur.value = lecon.exercice.depart;
    localStorage.removeItem(cleBrouillon);
  });

  // Boutons précédent / suivant
  const precedent = $("lien-precedent");
  const suivant = $("lien-suivant");
  if (index > 0) precedent.href = `lecon.html?l=${cle}&n=${index - 1}`;
  else precedent.setAttribute("aria-disabled", "true");
  if (index < langage.lecons.length - 1) suivant.href = `lecon.html?l=${cle}&n=${index + 1}`;
  else {
    suivant.href = `langage.html?l=${cle}`;
    suivant.textContent = "Terminer ✓";
  }
}

/* ===== Démarrage ===== */
initTheme();
const pages = { accueil: pageAccueil, langage: pageLangage, lecon: pageLecon };
pages[document.body.dataset.page]?.();
