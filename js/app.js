/* ===== Outils ===== */
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

/* ===== Progression (sauvegardée dans le navigateur) ===== */
const CLE_PROGRESSION = "codezero-progression";
const XP_PAR_LECON = 10;

const NIVEAUX = [
  { xp: 0, nom: "Bébé codeur", emoji: "🐣" },
  { xp: 30, nom: "Apprenti", emoji: "🌱" },
  { xp: 60, nom: "Codeur", emoji: "🚀" },
  { xp: 100, nom: "Champion", emoji: "🏆" },
];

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
  return LANGAGES[langage].lecons.filter((_, i) => estTerminee(langage, i)).length;
}

// Une leçon est ouverte si c'est la première, ou si la précédente est réussie
function estDebloquee(langage, index) {
  return index === 0 || estTerminee(langage, index) || estTerminee(langage, index - 1);
}

function xpTotal() {
  return Object.keys(LANGAGES).reduce((total, cle) => total + nombreTerminees(cle) * XP_PAR_LECON, 0);
}

function niveauPour(xp) {
  return NIVEAUX.filter((n) => xp >= n.xp).pop();
}

function niveauSuivant(xp) {
  return NIVEAUX.find((n) => n.xp > xp);
}

/* ===== Éléments communs à toutes les pages ===== */
function majPastilleXP() {
  const xp = xpTotal();
  const niveau = niveauPour(xp);
  $("pastille-xp").innerHTML = `⭐ ${xp} XP`;
  $("pastille-xp").title = `Niveau : ${niveau.emoji} ${niveau.nom}`;
}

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

function dessinerMascottes() {
  document.querySelectorAll("[data-mascotte]").forEach((el) => {
    el.innerHTML = mascotte(el.dataset.mascotte || "content");
  });
}

/* ===== Page d'accueil ===== */
function pageAccueil() {
  // Carte "profil" : niveau, barre d'XP, badges
  const xp = xpTotal();
  const niveau = niveauPour(xp);
  const suivant = niveauSuivant(xp);
  const pourcentage = suivant ? ((xp - niveau.xp) / (suivant.xp - niveau.xp)) * 100 : 100;

  const badges = Object.entries(LANGAGES)
    .map(([cle, l]) => {
      const gagne = nombreTerminees(cle) === l.lecons.length;
      const info = gagne ? "Badge gagné !" : `Termine le monde ${l.nom} pour gagner ce badge`;
      return `<div class="badge ${gagne ? "gagne" : ""}" title="${info}"><span>${l.badge}</span>${l.nomBadge}</div>`;
    })
    .join("");

  $("profil").innerHTML = `
    <div class="profil-niveau">
      <div class="profil-emoji">${niveau.emoji}</div>
      <div><p class="petit">Ton niveau</p><h3>${niveau.nom}</h3></div>
    </div>
    <div>
      <div class="barre-xp"><div style="width:${pourcentage}%"></div></div>
      <p class="petit">${
        suivant
          ? `Encore <strong>${suivant.xp - xp} XP</strong> pour devenir ${suivant.emoji} <strong>${suivant.nom}</strong>`
          : "Tu as atteint le niveau maximum, champion ! 🏆"
      }</p>
    </div>
    <div class="profil-badges">${badges}</div>`;

  // Les mondes
  $("grille-mondes").innerHTML = Object.entries(LANGAGES)
    .map(([cle, l]) => {
      const faites = nombreTerminees(cle);
      const total = l.lecons.length;
      const texteBouton = faites === 0 ? "Jouer ▶" : faites === total ? "Terminé 🏆" : "Continuer ▶";
      const etoiles = l.lecons.map((_, i) => `<span class="${estTerminee(cle, i) ? "pleine" : ""}">★</span>`).join("");
      return `
        <a class="carte monde" href="langage.html?l=${cle}" style="--couleur:${l.couleur}">
          <div class="monde-haut"><span class="monde-emoji">${l.icone}</span></div>
          <div class="monde-corps">
            <h3>${l.nom}</h3>
            <p>${l.description}</p>
            <div class="etoiles" title="${faites} / ${total} leçons réussies">${etoiles}</div>
            <span class="bouton">${texteBouton}</span>
          </div>
        </a>`;
    })
    .join("");
}

/* ===== Page d'un monde : le chemin des leçons ===== */
function pageLangage() {
  const cle = params.get("l");
  const langage = LANGAGES[cle];
  if (!langage) return (location.href = "index.html");

  document.title = `${langage.nom} — CodeZéro`;
  document.body.style.setProperty("--couleur", langage.couleur);

  const faites = nombreTerminees(cle);
  $("banniere").innerHTML = `
    <div class="banniere-emoji">${langage.icone}</div>
    <div>
      <h1>${langage.nom}</h1>
      <p>${langage.description}</p>
      <p>⭐ ${faites} / ${langage.lecons.length} leçons réussies</p>
    </div>`;

  // La prochaine leçon à faire = la première qui n'est pas encore réussie
  const prochaine = langage.lecons.findIndex((_, i) => !estTerminee(cle, i));
  const decalages = [0, 1, 0, -1];

  let html = langage.lecons
    .map((lecon, i) => {
      let etat = "ouverte";
      if (estTerminee(cle, i)) etat = "faite";
      else if (!estDebloquee(cle, i)) etat = "verrouillee";
      if (i === prochaine) etat = "actuelle";

      const icone = etat === "faite" ? "⭐" : etat === "verrouillee" ? "🔒" : lecon.emoji;
      const lien = etat === "verrouillee"
        ? `<span class="noeud" title="Réussis la leçon d'avant pour ouvrir celle-ci">${icone}</span>`
        : `<a class="noeud" href="lecon.html?l=${cle}&n=${i}" aria-label="Leçon ${i + 1} : ${lecon.titre}">${icone}</a>`;
      const bip = etat === "actuelle" ? `<div class="etape-mascotte">${mascotte("content")}C'est ici !</div>` : "";

      return `
        <div class="etape etat-${etat}" style="--decalage:${decalages[i % 4]}">
          ${bip}
          ${lien}
          <div class="etape-titre">${i + 1}. ${lecon.titre}</div>
        </div>`;
    })
    .join("");

  if (prochaine === -1) {
    html += `
      <div class="etape fin">
        <span class="noeud">🏆</span>
        <div class="etape-titre">Monde terminé ! Badge ${langage.badge} gagné</div>
      </div>`;
  }
  $("chemin").innerHTML = html;
}

/* ===== Page d'une leçon ===== */
function pageLecon() {
  const cle = params.get("l");
  const index = Number(params.get("n")) || 0;
  const langage = LANGAGES[cle];
  const lecon = langage?.lecons[index];
  if (!lecon) return (location.href = "index.html");
  if (!estDebloquee(cle, index)) return (location.href = `langage.html?l=${cle}`);

  const editeur = $("editeur");
  const sortie = $("sortie");
  const apercu = $("apercu");
  const cleBrouillon = `codezero-brouillon-${cle}-${index}`;
  const derniere = index === langage.lecons.length - 1;
  let echecs = 0;

  document.title = `${lecon.titre} — CodeZéro`;
  document.body.style.setProperty("--couleur", langage.couleur);

  /* --- En-tête de la leçon --- */
  $("lien-retour").href = `langage.html?l=${cle}`;
  $("lien-retour").textContent = `← ${langage.icone} ${langage.nom}`;
  $("lecon-titre").textContent = `${lecon.emoji} ${lecon.titre}`;

  function dessinerPoints() {
    $("points-lecons").innerHTML = langage.lecons
      .map((l, i) => {
        const classes = ["point"];
        if (estTerminee(cle, i)) classes.push("faite");
        if (i === index) classes.push("ici");
        if (!estDebloquee(cle, i)) classes.push("verrouillee");
        const titre = `Leçon ${i + 1} : ${l.titre}`;
        return estDebloquee(cle, i) && i !== index
          ? `<a class="${classes.join(" ")}" href="lecon.html?l=${cle}&n=${i}" title="${titre}"></a>`
          : `<span class="${classes.join(" ")}" title="${titre}"></span>`;
      })
      .join("");
  }
  dessinerPoints();

  /* --- Bip et son humeur --- */
  let minuteurHumeur;
  function humeur(h, duree = 2500) {
    $("mascotte-lecon").innerHTML = mascotte(h);
    clearTimeout(minuteurHumeur);
    if (h !== "content") minuteurHumeur = setTimeout(() => humeur("content"), duree);
  }
  humeur("content");

  /* --- Les bulles d'explication --- */
  let bulle = 0;
  let toutLu = false;

  function afficherBulle() {
    const texte = $("bulle-texte");
    texte.innerHTML = lecon.bulles[bulle];
    texte.classList.remove("pop");
    void texte.offsetWidth; // relance l'animation
    texte.classList.add("pop");

    $("bulle-compteur").innerHTML = lecon.bulles
      .map((_, i) => `<span class="${i <= bulle ? "lu" : ""}"></span>`)
      .join("");

    const fin = bulle === lecon.bulles.length - 1;
    $("bouton-bulle").textContent = toutLu && fin ? "🔁 Relire" : fin ? "J'ai compris ! 👍" : "Suivant 👉";
  }

  function montrerSuite() {
    toutLu = true;
    $("suite").hidden = false;
    afficherBulle();
  }

  $("bouton-bulle").addEventListener("click", () => {
    const fin = bulle === lecon.bulles.length - 1;
    if (!fin) {
      bulle++;
      afficherBulle();
    } else if (!toutLu || $("suite").hidden) {
      montrerSuite();
      humeur("bravo", 1300);
      $("suite").scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      bulle = 0; // "Relire"
      afficherBulle();
    }
  });

  afficherBulle();
  if (estTerminee(cle, index)) montrerSuite(); // déjà réussie : tout est visible tout de suite

  /* --- Exemple et mission --- */
  $("lecon-exemple").textContent = lecon.exemple;
  $("exercice-consigne").innerHTML = lecon.exercice.consigne;
  $("nom-fichier").textContent = `📄 ${langage.fichier}`;

  if (cle === "html") {
    sortie.hidden = true;
    apercu.hidden = false;
  }

  // L'éditeur garde un brouillon de ce que l'élève a tapé
  editeur.value = localStorage.getItem(cleBrouillon) ?? lecon.exercice.depart;
  editeur.addEventListener("input", () => localStorage.setItem(cleBrouillon, editeur.value));

  editeur.addEventListener("keydown", (e) => {
    // Tab = décaler (au lieu de quitter la zone de texte)
    if (e.key === "Tab") {
      e.preventDefault();
      const espaces = cle === "python" ? "    " : "  ";
      editeur.setRangeText(espaces, editeur.selectionStart, editeur.selectionEnd, "end");
    }
    // Ctrl + Entrée = lancer
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      executer();
    }
  });

  function montrerAide(type, texte, humeurBip = "content") {
    $("aide").className = "aide " + type;
    $("aide").hidden = false;
    $("aide-mascotte").innerHTML = mascotte(humeurBip);
    $("aide-texte").innerHTML = texte;
  }

  async function executer() {
    if (cle === "python") sortie.textContent = "⏳ Bip réveille Python… (la première fois, ça prend quelques secondes)";
    try {
      const resultat = await EXECUTEURS[cle](editeur.value, apercu);
      if (cle !== "html") {
        const astuce = cle === "python" ? "print()" : "console.log()";
        sortie.textContent = resultat || `(Rien ne s'affiche… As-tu utilisé ${astuce} ?)`;
      }
      return resultat;
    } catch (e) {
      sortie.textContent = "😵 " + e.message;
      return "";
    }
  }

  $("bouton-executer").addEventListener("click", executer);

  $("bouton-verifier").addEventListener("click", async () => {
    const resultat = await executer();

    if (lecon.exercice.verifier(editeur.value, resultat)) {
      reussite();
    } else {
      echecs++;
      humeur("oups");
      const encouragements = ["Pas encore… mais tu y es presque ! 💪", "Oups, ce n'est pas tout à fait ça. Relis bien la mission ! 🔍", "Courage, tout le monde se trompe au début ! 🌱"];
      let texte = encouragements[(echecs - 1) % encouragements.length];
      if (echecs >= 2) {
        texte += "<br>Tu peux demander un indice 💡, ou regarder la solution 🆘 si tu bloques.";
        $("bouton-solution").hidden = false;
      }
      montrerAide("ko", texte, "oups");
    }
  });

  $("bouton-indice").addEventListener("click", () => {
    montrerAide("indice", "💡 " + lecon.exercice.indice);
  });

  $("bouton-solution").addEventListener("click", () => {
    editeur.value = lecon.exercice.solution;
    localStorage.setItem(cleBrouillon, editeur.value);
    montrerAide("indice", "Voilà la solution ! Lis-la bien pour comprendre, puis clique sur <strong>✓ Vérifier ma mission</strong>.");
  });

  $("bouton-copier").addEventListener("click", () => {
    editeur.value = lecon.exemple;
    localStorage.setItem(cleBrouillon, editeur.value);
    executer();
    $("mission").scrollIntoView({ behavior: "smooth", block: "start" });
    montrerAide("indice", "J'ai mis l'exemple dans l'éditeur. Change des choses pour voir ce qui se passe ! 🧪");
  });

  $("bouton-reset").addEventListener("click", () => {
    editeur.value = lecon.exercice.depart;
    localStorage.removeItem(cleBrouillon);
    $("aide").hidden = true;
  });

  /* --- Mission réussie ! --- */
  function reussite() {
    const niveauAvant = niveauPour(xpTotal());
    const nouvelle = !estTerminee(cle, index);
    marquerTerminee(cle, index);
    const niveauApres = niveauPour(xpTotal());

    majPastilleXP();
    dessinerPoints();
    majNavigation();
    lancerConfettis();
    humeur("bravo", 3500);
    montrerAide("ok", "🎉 Mission réussie ! Tu es trop fort !", "bravo");

    let texte = nouvelle
      ? `Tu gagnes <strong>+${XP_PAR_LECON} XP</strong> ⭐`
      : "Tu avais déjà réussi cette mission. C'est bien de s'entraîner ! 💪";
    if (niveauApres !== niveauAvant) {
      texte += `<br><br>🆙 Nouveau niveau : <strong>${niveauApres.emoji} ${niveauApres.nom}</strong> !`;
    }
    if (derniere && nouvelle) {
      texte += `<br><br>Tu as fini le monde ${langage.nom} et gagné le badge ${langage.badge} !`;
    }

    $("mascotte-bravo").innerHTML = mascotte("bravo");
    $("bravo-texte").innerHTML = texte;
    $("bouton-continuer").href = derniere ? `langage.html?l=${cle}` : `lecon.html?l=${cle}&n=${index + 1}`;
    $("bouton-continuer").textContent = derniere ? "Voir ma carte 🗺️" : "Leçon suivante →";
    $("fenetre-bravo").hidden = false;
    $("bouton-continuer").focus();
  }

  function fermerFenetre() {
    $("fenetre-bravo").hidden = true;
  }
  $("bouton-rester").addEventListener("click", fermerFenetre);
  $("fenetre-bravo").addEventListener("click", (e) => {
    if (e.target === $("fenetre-bravo")) fermerFenetre();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fermerFenetre();
  });

  /* --- Boutons précédent / suivant --- */
  function majNavigation() {
    const precedent = $("lien-precedent");
    const suivant = $("lien-suivant");

    if (index > 0) precedent.href = `lecon.html?l=${cle}&n=${index - 1}`;
    else precedent.setAttribute("aria-disabled", "true");

    if (derniere) {
      suivant.href = `langage.html?l=${cle}`;
      suivant.textContent = "Voir ma carte 🗺️";
    } else {
      suivant.href = `lecon.html?l=${cle}&n=${index + 1}`;
      if (estTerminee(cle, index)) {
        suivant.removeAttribute("aria-disabled");
        suivant.title = "";
      } else {
        suivant.setAttribute("aria-disabled", "true");
        suivant.title = "Réussis la mission pour débloquer la suite";
        suivant.textContent = "🔒 Suivante";
        return;
      }
      suivant.textContent = "Suivante →";
    }
  }
  majNavigation();
}

/* ===== Démarrage ===== */
initTheme();
dessinerMascottes();
majPastilleXP();
const pages = { accueil: pageAccueil, langage: pageLangage, lecon: pageLecon };
pages[document.body.dataset.page]?.();
