/* VITA · page d'accueil : carte animée et téléphone vitrine. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id), C = window.Carte, { mmss, dist, TILENE } = window.Monde;
  // --- Une alerte simulée tourne en boucle derrière le titre --------------
  const lieux = [TILENE, C.enMetres(14.6742, -17.4446), C.enMetres(14.6908, -17.4540)];
  const m = new Monde({ vitesse: 9 }); m.temoinReel = true;
  const v = new C.Vue($('carte-une'), { x: TILENE[0], y: TILENE[1], z: .3, gestes: false });
  let k = 0;
  const cadre = direct => {
    const w = innerWidth, a = m.alerte, large = w > 900;
    v.marge = large ? { h: 70, b: 170, g: Math.min(w * .46, 700), d: 20 } : { h: 60, b: 330, g: 0, d: 0 };
    if (a) v.cadre([[a.x, a.y], ...(a.secours ? [m.position()] : a.choisis.map(c => [c.s.x, c.s.y]))], .8, direct);
  };
  const lance = direct => { const p = lieux[k++ % lieux.length]; m.alerter({ type: 'cardiaque', x: p[0], y: p[1] }); cadre(direct); };
  v.dessus = () => {
    m.secouristes.forEach(s => { if (!m.alerte || !m.alerte.secours || m.alerte.secours.s !== s) v.personne(s.x, s.y, s.ini, { r: 13, a: m.alerte && !m.alerte.choisis.some(c => c.s === s) ? .45 : 1 }); });
    const a = m.alerte; if (!a) return;
    if (a.secours) v.trajet(a.secours.trajet, a.secours.d, '#0b7f8c'); v.victime(a.x, a.y);
    if (a.secours) { const p = m.position(); if (a.statut !== 'route') { const q = v.monde(v.ecran(...p)[0] + 24, v.ecran(...p)[1] - 14); p[0] = q[0]; p[1] = q[1]; } v.personne(p[0], p[1], a.secours.s.ini, { r: 17, c: '#0a2a5c' }); }
  };
  m.ecoute(t => {
    const a = m.alerte; if (!a) return;
    if (t === 'statut') cadre();
    const s = a.secours && a.secours.s;
    const [h, x] = a.statut === 'diffusion' ? ['SOS reçu', `${a.quartier}. Les plus rapides sont prévenus.`] : a.statut === 'route' ? [mmss(m.eta()), `${s.prenom} arrive ${s.modeTxt}, encore ${dist(m.reste())}`] : [mmss(a.temps.arrive), `Le temps qu’il a fallu pour que ${s.prenom} soit sur place`];
    $('leg-titre').textContent = h; $('leg-texte').textContent = x;
    if (a.statut === 'soins') { a.statut = 'fini'; setTimeout(() => { m.alerte = null; lance(); }, 2500); }
  });
  lance(true); addEventListener('resize', () => cadre(true));
  new IntersectionObserver(e => { v.actif = e[0].isIntersecting; m.pause = !v.actif; }).observe($('carte-une'));

  // --- Le téléphone vitrine change d'écran au fil de la lecture -----------------
  const m2 = new Monde({ vitesse: 3 }); m2.temoinReel = true;
  const tel = new Telephone($('tel-vitrine'), { monde: m2, demo: true, muet: true, profil: { nom: 'Awa Ndiaye', role: 'temoin', langue: 'wo', modules: { cardiaque: { fini: 1, etape: 5 }, etouffement: { etape: 2 } }, journal: [{ t: Date.now() - 2 * 864e5, txt: 'Module réussi · Arrêt cardiaque', pts: 50 }, { t: Date.now() - 9 * 864e5, txt: 'Intervention validée · Malaise', pts: 100 }, { t: Date.now() - 20 * 864e5, txt: 'Module réussi · Épilepsie', pts: 50 }] } });
  $('tel-vitrine').inert = true;
  const taille = () => document.documentElement.style.setProperty('--kv', Math.max(.6, Math.min(.84, (innerHeight - 112) / 824)));
  taille(); addEventListener('resize', taille);
  const montre = n => {
    if (n === 'suivi') { if (!m2.alerte) m2.alerter({ type: 'cardiaque', x: TILENE[0], y: TILENE[1] }); }
    else { m2.alerte = null; Object.assign(tel.e, { ecran: n, mod: 'cardiaque', etape: 4 }); }
    if (tel.ecran !== n) tel.rendre();
  };
  m2.ecoute((t, d) => { if (t === 'statut' && d === 'surplace') setTimeout(() => { if (m2.alerte) { m2.alerte = null; m2.alerter({ type: 'cardiaque', x: TILENE[0], y: TILENE[1] }); } }, 3500); });
  const arts = [...document.querySelectorAll('[data-ecran].chapitre, .chapitres article')];
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { arts.forEach(a => a.classList.toggle('vu', a === e.target)); montre(e.target.dataset.ecran); } }), { rootMargin: '-45% 0px -45% 0px' }).observe(arts[0]);
  const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { arts.forEach(a => a.classList.toggle('vu', a === e.target)); montre(e.target.dataset.ecran); } }), { rootMargin: '-45% 0px -45% 0px' });
  arts.slice(1).forEach(a => obs.observe(a)); montre('suivi'); arts[0].classList.add('vu');
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
})();
