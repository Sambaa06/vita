/* VITA · démo à deux téléphones : récit, lecture automatique et chronologie. */
(function () {
  'use strict';
  const $ = id => document.getElementById(id), { icone } = window.Contenu, { mmss } = window.Monde, JOUR = 864e5;
  let monde, g, d, jeton = 0, dernier = null;

  const RECIT = {
    depart: ['KenBeugoul s’effondre au marché Tilène', 'Awa est à côté, elle n’a jamais appris les gestes. Moussa, secouriste, est à quelques rues. Aucun des deux ne connaît l’autre.'],
    type: ['Trois secondes d’appui, pas une de moins', 'Un appui long évite les alertes envoyées par erreur depuis une poche. Awa indique ce qu’elle voit.'],
    position: ['Awa vérifie l’endroit', 'La position est modifiable. À domicile, seuls des secouristes certifiés seraient prévenus, avec son accord.'],
    diffusion: ['Quatre personnes prévenues, pas cent', 'VITA choisit celles qui arriveront le plus vite par les rues réelles, pas les plus proches à vol d’oiseau.'],
    route: ['Moussa part. Awa n’est plus seule.', 'Pendant le trajet, elle voit les gestes à faire et reste en contact avec Moussa. Le 1515 est toujours à un doigt.'],
    surplace: ['Un code pour être sûr', 'Awa donne quatre chiffres à Moussa. Cela protège Awa d’un inconnu et prouve que Moussa est bien venu.'],
    soins: ['Le premier geste, avant l’ambulance', 'Moussa suit les gestes un par un. Awa les voit se cocher sur son propre écran.'],
    validation: ['Le SAMU prend le relais', 'On saute ici au délai moyen mesuré à Accra. Moussa ne peut pas s’attribuer de points : c’est Awa qui confirme son intervention.'],
    cloturee: ['Fin de l’alerte', ''],
  };

  function neuf() {
    jeton++; if (g) { g.detruit(); d.detruit(); monde.detruit(); }
    const v = +document.querySelector('[data-vitesse][aria-pressed=true]').dataset.vitesse, r = document.querySelector('[data-reseau][aria-pressed=true]').dataset.reseau;
    monde = new Monde({ vitesse: v, joueur: 'moussa', temoinReel: true }); monde.reseau = r;
    const t = Date.now();
    g = new Telephone($('tel-g'), { monde, demo: true, profil: { nom: 'Awa Ndiaye', role: 'temoin' } });
    d = new Telephone($('tel-d'), { monde, demo: true, profil: { nom: 'Moussa Diop', role: 'secours', modules: { cardiaque: { fini: 1, etape: 5 }, route: { fini: 1, etape: 4 } }, journal: [{ t: t - 12 * JOUR, txt: 'Intervention validée · Malaise', pts: 100 }, { t: t - 30 * JOUR, txt: 'Module réussi · Accident de la route', pts: 50 }, { t: t - 41 * JOUR, txt: 'Module réussi · Arrêt cardiaque', pts: 50 }] } });
    g.apresRendu = d.apresRendu = () => recit();
    monde.ecoute(t => { if (t !== 'tic') { if (monde.alerte) dernier = monde.alerte; recit(); } });
    dernier = null; pause(false); boutonAuto(false); recit(); window.vita = { monde, g, d };
  }
  function recit() {
    const a = monde.alerte, k = a ? a.statut : dernier && dernier.statut === 'cloturee' ? 'cloturee' : ['type', 'position'].includes(g.ecran) ? g.ecran : 'depart';
    let [t, x] = RECIT[k] || RECIT.depart; if (k === 'diffusion' && a.reseau === 'coupe') [t, x] = ['Sans internet, l’alerte part par SMS', 'Les données mobiles sont coupées. VITA écrit aux trois secouristes qui peuvent arriver le plus vite.'];
    const f = a || (k === 'cloturee' ? dernier : null);
    if (k === 'cloturee') {
      t = `Premier geste en ${mmss(f.temps.soins)}`;
      x = f.reseau === 'coupe' ? 'Même sans données mobiles : l’alerte est partie par SMS aux trois secouristes les plus rapides.' : `Moussa a parcouru ${window.Monde.dist(f.secours.trajet.long)} dans la Médina pendant que les secours étaient prévenus. Relancez avec le réseau coupé pour voir l’alerte partir par SMS.`;
    }
    if ($('r-titre').textContent !== t) { $('r-titre').textContent = t; $('r-texte').textContent = x; }
    $('journal').innerHTML = (f ? f.journal : []).map(j => `<li><time>${mmss(j.t)}</time>${j.texte}</li>`).join('');
    $('journal').scrollTop = 1e4;
  }
  const appuie = (sel, v) => document.querySelectorAll(`[data-${sel}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[sel] === v));
  document.querySelectorAll('[data-reseau]').forEach(b => b.onclick = () => { appuie('reseau', b.dataset.reseau); monde.reseau = b.dataset.reseau; if (!monde.alerte) { g.rendre(); d.rendre(); } else g.dire('Le changement de réseau s’appliquera à la prochaine alerte.'); });
  document.querySelectorAll('[data-vitesse]').forEach(b => b.onclick = () => { appuie('vitesse', b.dataset.vitesse); monde.vitesse = +b.dataset.vitesse; });
  document.querySelectorAll('.onglets [data-cote]').forEach(b => b.onclick = () => cote(b.dataset.cote));
  function cote(c) { document.querySelector('.duo').dataset.cote = c; document.querySelectorAll('.onglets [data-cote]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cote === c)); }
  function pause(v) { monde.pause = v; $('pause').setAttribute('aria-pressed', v); $('pause').innerHTML = icone(v ? 'lecture' : 'pause', 20) + (v ? 'Reprendre' : 'Pause'); }
  $('pause').onclick = () => pause(!monde.pause);
  $('raz').innerHTML = icone('recommencer', 20) + 'Recommencer'; $('raz').onclick = neuf;

  // --- Lecture automatique : joue le scénario entier sans toucher aux téléphones ---
  function boutonAuto(on) { $('auto').innerHTML = icone(on ? 'croix' : 'lecture', 20) + (on ? 'Prendre la main' : 'Lecture automatique'); $('auto').dataset.on = on ? 1 : ''; }
  $('auto').onclick = () => { if ($('auto').dataset.on) { jeton++; boutonAuto(false); } else { neuf(); joue(); } };
  async function joue() {
    const moi = ++jeton; boutonAuto(true);
    const vivant = () => { if (moi !== jeton) throw 0; };
    const dort = async ms => { let r = ms; while (r > 0) { await new Promise(f => setTimeout(f, 50)); vivant(); if (!monde.pause) r -= 50; } };
    const quand = async f => { while (!f()) await dort(100); };
    const montre = (tel, el) => { const r = tel.r.getBoundingClientRect(), b = el.getBoundingClientRect(), k = tel.r.clientWidth / r.width, i = document.createElement('i'); i.className = 'doigt'; i.style.left = (b.left + b.width / 2 - r.left) * k + 'px'; i.style.top = (b.top + b.height / 2 - r.top) * k + 'px'; tel.r.append(i); setTimeout(() => i.remove(), 700); };
    const touche = async (tel, sel, avant = 1400) => {
      cote(tel === g ? 'g' : 'd'); await dort(avant); let el; await quand(() => (el = tel.ui.querySelector(sel)));
      const sc = el.closest('.defile'); if (sc) { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); await dort(350); el = tel.ui.querySelector(sel); }
      montre(tel, el); await dort(260); el = tel.ui.querySelector(sel) || el; el.click();
    };
    const A = s => monde.alerte && monde.alerte.statut === s;
    try {
      await dort(2600); g.debutSOS(); await quand(() => g.ecran === 'type');
      await touche(g, '[data-a=type][data-v=cardiaque]', 2400); await touche(g, '[data-a=envoyer]', 3200);
      await touche(g, '[data-a=ferme1515]', 3200); await quand(() => d.ecran === 'appel'); await touche(d, '[data-a=accepter]', 3400);
      await quand(() => A('route'));
      await touche(d, '[data-a=message][data-v="Continuez le massage"]', 2400); await touche(g, '[data-a=message][data-v="Je vous attends devant"]', 1600);
      await quand(() => A('surplace')); await dort(2200);
      for (const c of monde.alerte.code) await touche(d, `[data-a=chiffre][data-v="${c}"]`, 330);
      await quand(() => A('soins')); for (const n of [1, 2]) await touche(d, `[data-a=geste][data-v="${n}"]`, 1500);
      await touche(d, '[data-a=relais]', 1800); await touche(g, '[data-a=valider][data-v="1"]', 2600); await quand(() => A('cloturee')); cote('d'); boutonAuto(false);
    } catch (e) { if (e !== 0) throw e; }
  }

  // --- Chronologie : un tracé qui bat à chaque étape ----------------------------------
  const cv = $('ecg'), x = cv.getContext('2d'), FIN = 17.6 * 60;
  const onde = u => { const b = (c, w, a) => a * Math.exp(-(((u - c) / w) ** 2)); return b(-16, 4, 5) - b(-5, 2, 5) + b(0, 2.4, 25) - b(6, 2.4, 9) + b(19, 6, 7); };
  function trace() {
    requestAnimationFrame(trace);
    const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!w) return;
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h);
    const a = monde.alerte || dernier, X = t => 16 + Math.min(t, FIN) / FIN * (w - 32), base = 46, t = a ? a.t : 0;
    const temps = a ? a.journal.map(j => j.t) : [], y = px => base - temps.reduce((s, e) => s + (Math.abs(px - X(e)) < 40 ? onde(px - X(e)) : 0), 0) / Math.max(1, Math.min(2.2, temps.filter(e => Math.abs(X(e) - px) < 14).length));
    x.lineJoin = x.lineCap = 'round'; x.lineWidth = 2.5;
    x.strokeStyle = '#c3d4e1'; x.beginPath(); x.moveTo(X(t), base); x.lineTo(w - 16, base); x.stroke();
    if (a) { x.strokeStyle = a.temps.soins !== undefined ? '#0b7f8c' : '#e32a30'; x.beginPath(); for (let p = 10; p <= X(t); p += 1) p === 10 ? x.moveTo(p, y(p)) : x.lineTo(p, y(p)); x.stroke(); x.fillStyle = x.strokeStyle; x.beginPath(); x.arc(X(t), y(X(t)), 5, 0, 7); x.fill(); }
    x.textBaseline = 'alphabetic'; x.fillStyle = '#4f617b'; x.font = '400 13px "Atkinson Hyperlegible",sans-serif';
    for (const m of w < 600 ? [0, 5, 10] : [0, 2, 4, 6, 8, 10, 12, 14]) { x.textAlign = m ? 'center' : 'left'; x.fillText(m ? m + ' min' : 'SOS', m ? X(m * 60) : 10, 76); }
    x.fillStyle = '#0a2a5c'; x.fillRect(X(17 * 60) - 1.5, 24, 3, 32); x.textAlign = 'right'; x.font = '700 13px "Atkinson Hyperlegible",sans-serif'; x.fillText('Accra : 17 min', w - 10, 16); x.fillText('17 min', w - 10, 76);
    if (a && a.temps.arrive !== undefined) { const p = X(a.temps.relais === undefined ? t : a.temps.soins + 10); x.fillStyle = '#0b7f8c'; x.textAlign = 'left'; x.fillText(`Moussa sur place : ${mmss(a.temps.arrive)}`, p + 16, 32); }
  }

  // Les téléphones gardent leur taille de conception et sont réduits pour tenir dans la fenêtre.
  function taille() {
    const duo = document.querySelector('.duo'), petit = innerWidth < 980, L = 404, H = 824;
    const larg = petit ? innerWidth - 24 : (duo.clientWidth - 40) / 2, haut = petit ? 1e4 : duo.clientHeight - 38;
    document.documentElement.style.setProperty('--k', Math.min(1, larg / L, Math.max(.5, haut / H)));
  }
  addEventListener('resize', taille); taille(); neuf(); trace();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
})();
