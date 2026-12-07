/* Pluie de confettis quand une mission est réussie 🎉 */
function lancerConfettis() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.className = "confettis";
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;

  const couleurs = ["#6c5ce7", "#ffc93c", "#2ecc71", "#ff6b9d", "#4dabf7", "#ff8a3d"];
  const morceaux = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    largeur: 6 + Math.random() * 8,
    hauteur: 8 + Math.random() * 10,
    vitesseX: -2 + Math.random() * 4,
    vitesseY: 3 + Math.random() * 5,
    angle: Math.random() * Math.PI,
    rotation: -0.2 + Math.random() * 0.4,
    couleur: couleurs[Math.floor(Math.random() * couleurs.length)],
  }));

  const debut = performance.now();
  function dessiner(maintenant) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const m of morceaux) {
      m.x += m.vitesseX;
      m.y += m.vitesseY;
      m.angle += m.rotation;
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.angle);
      ctx.fillStyle = m.couleur;
      ctx.fillRect(-m.largeur / 2, -m.hauteur / 2, m.largeur, m.hauteur);
      ctx.restore();
    }
    if (maintenant - debut < 3500) requestAnimationFrame(dessiner);
    else canvas.remove();
  }
  requestAnimationFrame(dessiner);
}
