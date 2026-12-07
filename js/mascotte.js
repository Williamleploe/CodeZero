/*
 * Bip, la mascotte du site, dessinée en SVG.
 * mascotte("content" | "bravo" | "oups") renvoie le dessin sous forme de texte.
 */
function mascotte(humeur = "content") {
  const trait = "#2d2a4a";

  const yeux = {
    content: `
      <circle cx="47" cy="57" r="6.5" fill="${trait}"/>
      <circle cx="73" cy="57" r="6.5" fill="${trait}"/>
      <circle cx="49.5" cy="54.5" r="2.2" fill="#fff"/>
      <circle cx="75.5" cy="54.5" r="2.2" fill="#fff"/>`,
    bravo: `
      <path d="M40 59 Q47 48 54 59" stroke="${trait}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M66 59 Q73 48 80 59" stroke="${trait}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    oups: `
      <circle cx="47" cy="59" r="5" fill="${trait}"/>
      <circle cx="73" cy="59" r="5" fill="${trait}"/>
      <path d="M39 48 L54 52" stroke="${trait}" stroke-width="4" stroke-linecap="round"/>
      <path d="M81 48 L66 52" stroke="${trait}" stroke-width="4" stroke-linecap="round"/>`,
  };

  const bouche = {
    content: `<path d="M51 70 Q60 78 69 70" stroke="${trait}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    bravo: `<path d="M46 68 Q60 86 74 68 Z" fill="#ff6b9d" stroke="${trait}" stroke-width="3.5" stroke-linejoin="round"/>`,
    oups: `<ellipse cx="60" cy="75" rx="5" ry="6" fill="${trait}"/>`,
  };

  return `
  <svg class="mascotte humeur-${humeur}" viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bip le robot">
    <!-- corps -->
    <rect x="38" y="94" width="44" height="32" rx="12" fill="#a29bfe" stroke="${trait}" stroke-width="4"/>
    <text x="60" y="116" font-size="12" text-anchor="middle" font-family="monospace" font-weight="700" fill="${trait}">&lt;/&gt;</text>
    <!-- antenne -->
    <line x1="60" y1="26" x2="60" y2="12" stroke="${trait}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="10" r="7" fill="#ffc93c" stroke="${trait}" stroke-width="3.5"/>
    <!-- oreilles -->
    <rect x="5" y="50" width="13" height="26" rx="6" fill="#a29bfe" stroke="${trait}" stroke-width="3.5"/>
    <rect x="102" y="50" width="13" height="26" rx="6" fill="#a29bfe" stroke="${trait}" stroke-width="3.5"/>
    <!-- tête -->
    <rect x="15" y="25" width="90" height="76" rx="26" fill="#6c5ce7" stroke="${trait}" stroke-width="4"/>
    <path d="M29 37 Q35 31 45 31" stroke="#fff" stroke-opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/>
    <!-- écran du visage -->
    <rect x="27" y="40" width="66" height="50" rx="16" fill="#eef6ff" stroke="${trait}" stroke-width="3.5"/>
    ${yeux[humeur] || yeux.content}
    ${bouche[humeur] || bouche.content}
    <ellipse cx="36" cy="73" rx="5" ry="3.5" fill="#ff6b9d" opacity=".75"/>
    <ellipse cx="84" cy="73" rx="5" ry="3.5" fill="#ff6b9d" opacity=".75"/>
  </svg>`;
}
