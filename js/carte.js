/* VITA · carte hors ligne de Dakar : dessin, gestes tactiles et calcul d'itinéraire. */
(function () {
  'use strict';
  const D = window.VITA_CARTE;
  const cumul = a => { let s = 0; return a.map(v => (s += v)); };
  const X = cumul(D.x), Y = cumul(D.y), N = X.length;
  const voies = D.w.map(([c, n, ok, w]) => ({ c, nom: D.n[n], ok, w: cumul(w) }));

  // --- Réseau routable -------------------------------------------------
  const adj = Array.from({ length: N }, () => []);
  for (const v of voies) if (v.ok) for (let i = 1; i < v.w.length; i++) {
    const a = v.w[i - 1], b = v.w[i], d = Math.hypot(X[a] - X[b], Y[a] - Y[b]) || .1;
    adj[a].push([b, d, v]); adj[b].push([a, d, v]);
  }
  function noeudProche(x, y) {
    let m = Infinity, r = 0;
    for (let i = 0; i < N; i++) if (adj[i].length) { const d = (X[i] - x) ** 2 + (Y[i] - y) ** 2; if (d < m) { m = d; r = i; } }
    return r;
  }
  function rueProche(x, y) {
    let m = Infinity, r = '';
    for (const v of voies) if (v.nom) for (const i of v.w) { const d = (X[i] - x) ** 2 + (Y[i] - y) ** 2; if (d < m) { m = d; r = v.nom; } }
    return m < 200 ** 2 ? r : '';
  }
  function quartierProche(x, y) {
    let m = Infinity, r = 'Dakar';
    for (const [lx, ly, nom, t] of D.lieux) if (t === 'q') { const d = (lx - x) ** 2 + (ly - y) ** 2; if (d < m) { m = d; r = nom; } }
    return r;
  }
  // Algorithme A* avec tas binaire : le plus court chemin dans les rues réelles.
  function itineraire(a, b) {
    const g = new Float64Array(N).fill(Infinity), av = new Int32Array(N).fill(-1), via = new Array(N), vu = new Uint8Array(N);
    const h = i => Math.hypot(X[i] - X[b], Y[i] - Y[b]);
    const tas = [[h(a), a]]; g[a] = 0;
    const push = e => { let i = tas.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (tas[p][0] <= e[0]) break; tas[i] = tas[p]; i = p; } tas[i] = e; };
    const pop = () => {
      const r = tas[0], e = tas.pop(); if (!tas.length) return r;
      let i = 0; for (;;) { let c = 2 * i + 1; if (c >= tas.length) break; if (c + 1 < tas.length && tas[c + 1][0] < tas[c][0]) c++; if (tas[c][0] >= e[0]) break; tas[i] = tas[c]; i = c; }
      tas[i] = e; return r;
    };
    while (tas.length) {
      const u = pop()[1]; if (vu[u]) continue; vu[u] = 1; if (u === b) break;
      for (const [v, d, w] of adj[u]) if (g[u] + d < g[v]) { g[v] = g[u] + d; av[v] = u; via[v] = w; push([g[v] + h(v), v]); }
    }
    if (g[b] === Infinity) return null;
    const pts = [], rues = [];
    for (let i = b; i >= 0; i = av[i]) {
      pts.push([X[i], Y[i]]);
      const n = via[i] && via[i].nom; if (n && rues[rues.length - 1] !== n) rues.push(n);
    }
    pts.reverse(); rues.reverse();
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, cum, rues, long: cum[cum.length - 1] };
  }
  function surTrajet(t, d) {
    if (d <= 0) return t.pts[0]; if (d >= t.long) return t.pts[t.pts.length - 1];
    let i = 1; while (t.cum[i] < d) i++;
    const k = (d - t.cum[i - 1]) / ((t.cum[i] - t.cum[i - 1]) || 1), a = t.pts[i - 1], b = t.pts[i];
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }

  // --- Tracés préparés une fois pour toutes ------------------------------
  const chemins = [0, 1, 2, 3].map(() => new Path2D());
  for (const v of voies) { const p = chemins[v.c]; v.w.forEach((n, i) => i ? p.lineTo(X[n], Y[n]) : p.moveTo(X[n], Y[n])); }
  const anneau = (p, a) => { for (let i = 0; i < a.length; i += 2) i ? p.lineTo(a[i], a[i + 1]) : p.moveTo(a[0], a[1]); p.closePath(); };
  const terre = new Path2D(); anneau(terre, D.terre); D.iles.forEach(i => anneau(terre, i));
  // Rues assez droites pour porter leur nom
  const etiquettes = voies.filter(v => v.nom && v.w.length > 1).map(v => {
    const a = v.w[0], b = v.w[v.w.length - 1], L = Math.hypot(X[b] - X[a], Y[b] - Y[a]);
    if (L < 60) return null;
    const ecart = Math.max(...v.w.map(i => Math.abs((X[b] - X[a]) * (Y[a] - Y[i]) - (X[a] - X[i]) * (Y[b] - Y[a])) / L));
    if (ecart > 6) return null;
    let ang = Math.atan2(Y[b] - Y[a], X[b] - X[a]); if (ang > Math.PI / 2) ang -= Math.PI; if (ang < -Math.PI / 2) ang += Math.PI;
    return { x: (X[a] + X[b]) / 2, y: (Y[a] + Y[b]) / 2, L, ang, nom: v.nom, c: v.c };
  }).filter(Boolean).sort((a, b) => a.c - b.c || b.L - a.L);

  const THEMES = {
    jour: { mer: '#b9dfe8', terre: '#eaf1f5', bord: '#cbdbe6', rue: ['#ffe3a1', '#fff', '#fff', '#fff'], q: '#47607f', poi: '#47607f', halo: '#eaf1f5', nomRue: '#7589a1' },
    nuit: { mer: '#070c1c', terre: '#111a33', bord: '#111a33', rue: ['#3d4c7c', '#33416d', '#2a3760', '#212c50'], q: '#8ea0c6', poi: '#7f91b8', halo: '#111a33', nomRue: '#6d7fa8' },
  };
  const LARG = [15, 12, 9, 6.5]; // mètres
  const COUL = { m: '#c77f00', h: '#d9232a', u: '#0b7f8c', s: '#0b7f8c' };

  class Vue {
    constructor(canvas, o = {}) {
      this.cv = canvas; this.ctx = canvas.getContext('2d');
      this.x = o.x || 0; this.y = o.y || 0; this.z = o.z || .35;
      this.cible = null; this.theme = o.theme || 'jour';
      this.marge = { h: 0, b: 0, g: 0, d: 0 };
      this.dessus = null; this.onTouche = null; this.onBouge = null; this.actif = true;
      if (o.gestes !== false) this.gestes();
      const boucle = () => { if (!this.mort) { requestAnimationFrame(boucle); if (this.actif && canvas.isConnected) this.dessine(); } };
      requestAnimationFrame(boucle);
    }
    detruit() { this.mort = true; }
    centre() { const w = this.cv.clientWidth, h = this.cv.clientHeight, m = this.marge; return [(m.g + w - m.d) / 2, (m.h + h - m.b) / 2]; }
    ecran(x, y) { const [cx, cy] = this.centre(); return [cx + (x - this.x) * this.z, cy + (y - this.y) * this.z]; }
    monde(px, py) { const [cx, cy] = this.centre(); return [this.x + (px - cx) / this.z, this.y + (py - cy) / this.z]; }
    va(x, y, z, direct) { this.cible = { x, y, z: z || this.z }; if (direct) { Object.assign(this, this.cible); this.cible = null; } }
    cadre(pts, zmax = 1.1, direct) {
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), m = this.marge;
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const w = Math.max(40, this.cv.clientWidth - m.g - m.d - 90), h = Math.max(40, this.cv.clientHeight - m.h - m.b - 90);
      this.va((x0 + x1) / 2, (y0 + y1) / 2, Math.min(zmax, w / Math.max(1, x1 - x0), h / Math.max(1, y1 - y0)), direct);
    }
    gestes() {
      const cv = this.cv, pts = new Map(); let depart = null, d0 = 0, z0 = 0;
      const loc = e => { const r = cv.getBoundingClientRect(), k = cv.clientWidth / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; };
      cv.style.touchAction = 'none';
      const zoome = (p, z) => { const a = this.monde(...p); this.z = Math.max(.06, Math.min(3, z)); const b = this.monde(...p); this.x += a[0] - b[0]; this.y += a[1] - b[1]; this.cible = null; this.onBouge && this.onBouge(); };
      cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, loc(e)); depart = loc(e); if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = this.z; } });
      cv.addEventListener('pointermove', e => {
        if (!pts.has(e.pointerId)) return;
        const p = loc(e), q = pts.get(e.pointerId); pts.set(e.pointerId, p);
        if (pts.size === 2) { const [a, b] = [...pts.values()]; zoome([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], z0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / (d0 || 1)); depart = null; return; }
        this.x -= (p[0] - q[0]) / this.z; this.y -= (p[1] - q[1]) / this.z; this.cible = null; this.onBouge && this.onBouge();
        if (depart && Math.hypot(p[0] - depart[0], p[1] - depart[1]) > 8) depart = null;
      });
      const fin = e => { if (pts.delete(e.pointerId) && depart && e.type === 'pointerup' && this.onTouche) this.onTouche(...this.monde(...depart)); depart = null; };
      cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
      cv.addEventListener('wheel', e => { e.preventDefault(); zoome(loc(e), this.z * Math.exp(-e.deltaY * .0015)); }, { passive: false });
    }
    dessine() {
      const { cv, ctx } = this, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
      const r = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      if (this.cible) {
        const k = .09, c = this.cible; this.x += (c.x - this.x) * k; this.y += (c.y - this.y) * k; this.z *= Math.pow(c.z / this.z, k);
        if (Math.abs(c.x - this.x) * this.z < .3 && Math.abs(c.y - this.y) * this.z < .3 && Math.abs(c.z / this.z - 1) < .003) this.cible = null;
      }
      const T = THEMES[this.theme], z = this.z, [cx, cy] = this.centre();
      ctx.setTransform(r, 0, 0, r, 0, 0); ctx.fillStyle = T.mer; ctx.fillRect(0, 0, w, h);
      ctx.setTransform(r * z, 0, 0, r * z, r * (cx - this.x * z), r * (cy - this.y * z));
      ctx.fillStyle = T.terre; ctx.fill(terre);
      ctx.lineJoin = ctx.lineCap = 'round';
      const larg = c => Math.max(LARG[c], [2.4, 1.8, 1.2, .7][c] / z);
      if (this.theme === 'jour' && z > .22) { ctx.strokeStyle = T.bord; for (let c = 3; c >= 0; c--) { ctx.lineWidth = larg(c) + 2 / z; ctx.stroke(chemins[c]); } }
      for (let c = 3; c >= 0; c--) { ctx.strokeStyle = T.rue[c]; ctx.lineWidth = larg(c); ctx.stroke(chemins[c]); }
      ctx.setTransform(r, 0, 0, r, 0, 0);
      this.textes(T, w, h);
      if (this.dessus) this.dessus(ctx, this);
    }
    textes(T, w, h) {
      const { ctx, z } = this, pris = [];
      const libre = (x, y, a, b) => { for (const p of pris) if (Math.abs(p[0] - x) < (p[2] + a) / 2 && Math.abs(p[1] - y) < (p[3] + b) / 2) return false; pris.push([x, y, a, b]); return true; };
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
      const pose = (t, x, y, c) => { ctx.strokeStyle = T.halo; ctx.lineWidth = 4; ctx.strokeText(t, x, y); ctx.fillStyle = c; ctx.fillText(t, x, y); };
      for (const [lx, ly, nom, t] of D.lieux) {
        if (t !== 'q' && z < .28) continue; if (t === 'q' && z > 1.4) continue;
        const [x, y] = this.ecran(lx, ly); if (x < -60 || y < -20 || x > w + 60 || y > h + 20) continue;
        if (t === 'q') { ctx.font = '700 12.5px "Bricolage Grotesque",sans-serif'; if (libre(x, y, ctx.measureText(nom).width + 14, 20)) pose(nom, x, y, T.q); }
        else {
          ctx.font = '400 11px "Atkinson Hyperlegible",sans-serif'; const L = ctx.measureText(nom).width;
          if (!libre(x, y + 6, L + 10, 30)) continue;
          ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fillStyle = COUL[t]; ctx.fill(); pose(nom, x, y + 13, T.poi);
        }
      }
      if (z < .55) return;
      ctx.font = '400 10px "Atkinson Hyperlegible",sans-serif';
      for (const e of etiquettes) {
        const [x, y] = this.ecran(e.x, e.y); if (x < 0 || y < 0 || x > w || y > h) continue;
        const L = ctx.measureText(e.nom).width; if (L + 8 > e.L * z) continue;
        const c = Math.abs(Math.cos(e.ang)), s = Math.abs(Math.sin(e.ang)); if (!libre(x, y, L * c + 14, L * s + 14)) continue;
        ctx.save(); ctx.translate(x, y); ctx.rotate(e.ang); ctx.fillStyle = T.nomRue; ctx.fillText(e.nom, 0, .5); ctx.restore();
      }
    }
    // Outils de dessin des repères
    trajet(t, d0, coul) {
      const { ctx } = this; ctx.beginPath(); let p = this.ecran(...surTrajet(t, d0)); ctx.moveTo(...p);
      t.pts.forEach((q, i) => { if (t.cum[i] > d0) ctx.lineTo(...this.ecran(...q)); });
      ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = this.theme === 'jour' ? '#fff' : '#0a1022'; ctx.lineWidth = 9; ctx.stroke(); ctx.strokeStyle = coul; ctx.lineWidth = 5; ctx.stroke();
    }
    victime(x, y) {
      const { ctx } = this, [px, py] = this.ecran(x, y), t = performance.now() / 1600;
      for (const k of [t % 1, (t + .5) % 1]) { ctx.beginPath(); ctx.arc(px, py, 10 + k * 30, 0, 7); ctx.fillStyle = `rgba(227,42,48,${.35 * (1 - k)})`; ctx.fill(); }
      ctx.beginPath(); ctx.arc(px, py, 11, 0, 7); ctx.fillStyle = '#e32a30'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke();
    }
    personne(x, y, ini, o = {}) {
      const { ctx } = this, [px, py] = this.ecran(x, y), R = o.r || 14;
      ctx.globalAlpha = o.a === undefined ? 1 : o.a;
      ctx.beginPath(); ctx.arc(px, py, R, 0, 7); ctx.fillStyle = o.c || '#0b7f8c'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke();
      if (ini) { ctx.fillStyle = '#fff'; ctx.font = `700 ${R * .82}px "Bricolage Grotesque",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ini, px, py + .5); }
      ctx.globalAlpha = 1;
    }
  }
  const enMetres = (lat, lon) => [(lon - D.o.lon) * D.k[0], (D.o.lat - lat) * D.k[1]];
  window.Carte = { Vue, noeudProche, rueProche, quartierProche, itineraire, surTrajet, enMetres, X, Y, D };
})();
