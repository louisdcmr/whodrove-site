// Démonstration : on tourne le bouton jusqu'à l'heure de l'amende.
(() => {
  const cadran = document.getElementById("cadran");
  const curseur = document.getElementById("heure");
  if (!cadran || !curseur) return;
  const prets = JSON.parse(cadran.dataset.prets); // [prénom, début, fin] en minutes
  const piste = document.getElementById("piste");
  const bouton = document.getElementById("bouton");
  const heureTexte = document.getElementById("heure-texte");
  const nom = document.getElementById("nom");
  const titre = document.getElementById("titre-reponse");
  const suite = document.getElementById("suite-reponse");
  const h = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");

  function afficher(m) {
    const trouve = prets.find(([, d, f]) => m >= d && m < f);
    bouton.setAttribute("transform", `rotate(${m / 4} 200 200)`);
    heureTexte.textContent = h(m);
    nom.textContent = trouve ? trouve[0] : "Toi";
    let t, s;
    if (trouve) {
      t = `C’est ${trouve[0]} qui conduisait`;
      s = `Prêt déclaré de ${h(trouve[1])} à ${h(trouve[2])}.`;
    } else {
      const proches = prets.filter(([, d, f]) => (d > m && d - m < 120) || (f <= m && m - f < 120));
      t = "Aucun prêt à cette heure-là";
      s = "A priori, c’était toi." + (proches.length
        ? " À moins de 2 h : " + proches.map(([n, d, f]) => `${n}, de ${h(d)} à ${h(f)}`).join(" ; ") + "."
        : "");
    }
    if (titre.textContent !== t) titre.textContent = t;
    if (suite.textContent !== s) suite.textContent = s;
    curseur.setAttribute("aria-valuetext", h(m));
  }
  function depuisPointeur(e) {
    const r = cadran.getBoundingClientRect();
    const a = Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY);
    const m = Math.round(((a / (2 * Math.PI) + 1) % 1) * 1440 / 5) * 5 % 1440;
    curseur.value = m;
    afficher(m);
  }
  piste.addEventListener("pointerdown", e => { piste.setPointerCapture(e.pointerId); depuisPointeur(e); });
  piste.addEventListener("pointermove", e => { if (piste.hasPointerCapture(e.pointerId)) depuisPointeur(e); });
  curseur.addEventListener("input", () => afficher(+curseur.value));
  afficher(+curseur.value);
})();
