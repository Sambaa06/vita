/* VITA · l'application elle-même. Un objet Telephone = un téléphone affiché dans la page.
   La page « Application » en monte un, la page « Démo » en monte deux sur le même Monde. */
(function () {
  'use strict';
  const { icone, picto, TYPES, MODULES, GROUPES, SITUATIONS, IDEES, SOURCES, MESSAGES } = window.Contenu, { mmss, dist, RESEAUX, TILENE } = window.Monde, C = window.Carte;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NIV = [[0, 'Témoin'], [150, 'Relais'], [400, 'Pilier'], [800, 'Référent']];
  const PLAFOND = 200, JOUR = 864e5, RAPPEL = 180 * JOUR; // au-delà de six mois, un module est à revoir
  const vierge = () => ({ nom: '', role: '', langue: 'fr', dispo: true, sons: true, modules: {}, journal: [] });

  class Telephone {
    constructor(racine, o) {
      this.r = racine; this.m = o.monde; this.o = o; this.cle = o.cle || null;
      let p = null; try { p = this.cle && JSON.parse(localStorage.getItem(this.cle)); } catch (_) { }
      this.p = Object.assign(vierge(), o.profil, p);
      this.e = { ecran: this.p.role ? 'accueil' : 'intro', pas: 0 };
      racine.classList.add('tel'); racine.innerHTML = '<canvas class="tel-carte" aria-hidden="true"></canvas><div class="tel-ui"></div><div class="tel-toast" role="status" aria-live="polite"></div>';
      this.ui = racine.querySelector('.tel-ui'); this.toast = racine.querySelector('.tel-toast');
      this.vue = new C.Vue(racine.querySelector('canvas'), { x: TILENE[0], y: TILENE[1], z: .4 });
      this.vue.dessus = () => this.repere(); this.vue.onBouge = () => this.carteBougee();
      this.moi = o.position || TILENE;
      racine.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) this.agir(b.dataset.a, b.dataset.v, b); });
      racine.addEventListener('input', e => { if (e.target.dataset.champ) this.e[e.target.dataset.champ] = e.target.value; });
      this.tenir(); this.role();
      this.stop = this.m.ecoute((t, d) => this.evenement(t, d));
      this.rendre();
    }
    detruit() { this.stop(); this.vue.detruit(); }
    sauve() { if (this.cle) try { localStorage.setItem(this.cle, JSON.stringify(this.p)); } catch (_) { } }
    get secours() { return this.p.role === 'secours'; }
    role() { // relie ce téléphone au monde simulé
      if (this.o.demo) return;
      this.m.joueur = this.secours ? 'moussa' : null; this.m.temoinReel = !this.secours;
      const s = this.m.trouve('moussa'); s.nom = this.secours ? this.p.nom : 'Moussa Diop'; s.prenom = s.nom.split(' ')[0];
      s.ini = this.secours ? s.nom.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase() : 'MD'; s.dispo = !this.secours || this.p.dispo;
    }
    get lui() { return this.m.trouve('moussa'); }

    // --- Événements venus du monde -----------------------------------------
    evenement(t, d) {
      const a = this.m.alerte;
      if (t === 'tic') return this.patch();
      if (t === 'fin') { this.e.ecran = 'accueil'; this.e.code = ''; this.libreA = 0; return this.rendre(); }
      if (t === 'recu' && this.secours && this.choix()) { this.sonne([880, 660, 880, 660]); this.vibre([300, 120, 300, 120, 300]); }
      if (t === 'message') { const m = a.messages[a.messages.length - 1]; if ((m.de === 'temoin') === this.secours) this.sonne([700]); }
      if (t === 'statut') {
        this.libreA = 0;
        if (d === 'route' && !this.secours) { this.sonne([520, 780]); this.vibre(120); }
        if (d === 'route' && this.secours && a.secours.s.id !== 'moussa' && this.choix()) this.dire(`${a.secours.s.prenom} a pris l’alerte. Merci d’être disponible.`);
        if (d === 'surplace') this.vibre([80, 60, 80]);
        if (d === 'cloturee' && this.secours && a.secours.s.id === 'moussa' && a.valide) this.gain = this.crediter(100, 'Intervention validée · ' + TYPES[a.type].nom);
        if (d === 'cloturee' && this.secours && a.secours.s.id === 'moussa' && !a.valide) this.gain = 0;
      }
      this.rendre();
    }
    choix() { const a = this.m.alerte; return a && a.choisis.find(c => c.s.id === 'moussa'); }
    ecranAlerte() {
      const a = this.m.alerte; if (!a) return null;
      if (!this.secours) return a.statut === 'cloturee' ? 'bilan' : 'suivi';
      const c = this.choix(); if (!c) return null;
      if (a.statut === 'diffusion') return c.etat === 'recu' ? 'appel' : null;
      return c.etat === 'accepte' ? (a.statut === 'cloturee' ? 'gain' : 'mission') : null;
    }

    // --- Affichage ----------------------------------------------------------
    rendre() {
      const n = this.ecranAlerte() || this.e.ecran, nuit = ['type', 'position', 'suivi', 'appel', 'mission'].includes(n);
      const cle = n + (n === 'module' ? this.e.mod + this.e.etape : n === 'quiz' ? this.e.q : n === 'situation' ? this.e.sit + this.e.scene : n === 'idees' ? this.e.idee : n === 'fiche' ? this.e.mod : n === 'apprendre' ? this.e.onglet : n === 'intro' ? this.e.pas : n === 'suivi' || n === 'mission' ? this.m.alerte.statut : '');
      const neuf = cle !== this.clePrec; this.clePrec = cle;
      const sc = this.ui.querySelector('.defile'), haut = sc && !neuf ? sc.scrollTop : 0;
      this.r.dataset.theme = nuit ? 'nuit' : 'jour'; this.r.dataset.ecran = n; this.ecran = n;
      const carte = ['accueil', 'position', 'suivi', 'appel', 'mission'].includes(n);
      this.vue.theme = nuit ? 'nuit' : 'jour'; this.vue.actif = carte; this.r.classList.toggle('sans-carte', !carte);
      this.ui.innerHTML = this['e_' + n]() + (this.e.dialogue ? this.dialogue1515() : '');
      this.ui.classList.toggle('neuf', neuf);
      const s2 = this.ui.querySelector('.defile'); if (s2) s2.scrollTop = haut;
      if (carte) this.cadrer(neuf);
      this.patch();
      if (neuf && this.apresRendu) this.apresRendu(n);
    }
    cadrer(neuf) {
      const f = this.ui.querySelector('.feuille'), h = this.ui.querySelector('.entete'), a = this.m.alerte;
      this.vue.marge = { h: h ? h.offsetHeight : 0, b: f ? f.offsetHeight : 0, g: 0, d: 0 };
      if (this.ecran === 'accueil' && neuf) this.vue.va(this.moi[0], this.moi[1], .34);
      if (this.ecran === 'position' && neuf) this.vue.va(this.moi[0], this.moi[1], .85);
      if (this.ecran === 'appel') this.vue.cadre([[a.x, a.y], [this.lui.x, this.lui.y]], .9);
      if ((this.ecran === 'suivi' || this.ecran === 'mission') && performance.now() > (this.libreA || 0)) {
        const p = a.secours ? [this.m.position()] : a.choisis.map(c => [c.s.x, c.s.y]);
        this.vue.cadre([[a.x, a.y], ...p], 1);
      }
    }
    carteBougee() { this.libreA = performance.now() + 6000; if (this.ecran === 'position') { clearTimeout(this.tRue); this.tRue = setTimeout(() => this.nomRue(), 120); } }
    nomRue() { const [x, y] = this.vue.monde(...this.vue.centre()), el = this.ui.querySelector('[data-b=rue]'); if (el) el.textContent = this.adresse(x, y); }
    adresse(x, y) { const r = C.rueProche(x, y), q = C.quartierProche(x, y); return r ? `${r}, ${q}` : q; }
    repere() {
      const v = this.vue, a = this.m.alerte, n = this.ecran;
      if (n === 'accueil') {
        this.m.secouristes.forEach(s => { if (s.dispo && !(this.secours && s.id === 'moussa')) v.personne(s.x, s.y, s.ini, { r: 12 }); });
        const p = this.secours ? [this.lui.x, this.lui.y] : this.moi; const [x, y] = v.ecran(...p), c = v.ctx;
        c.beginPath(); c.arc(x, y, 17, 0, 7); c.fillStyle = 'rgba(10,42,92,.18)'; c.fill(); v.personne(p[0], p[1], '', { r: 8, c: '#0a2a5c' });
      } else if (n === 'position') { v.victime(...v.monde(...v.centre())); }
      else if (n === 'appel') {
        const [x, y] = v.ecran(a.x + 45, a.y - 30), c = v.ctx, R = Math.max(26, 150 * v.z);
        c.beginPath(); c.arc(x, y, R, 0, 7); c.fillStyle = 'rgba(227,42,48,.28)'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#ff5a5f'; c.setLineDash([6, 5]); c.stroke(); c.setLineDash([]);
        v.personne(this.lui.x, this.lui.y, this.lui.ini);
      } else if (n === 'suivi' || n === 'mission') {
        const s = a.secours;
        if (s) { v.trajet(s.trajet, s.d, '#35c4d3'); }
        v.victime(a.x, a.y);
        if (s) { const p = this.m.position(); if (a.statut === 'route') v.personne(p[0], p[1], s.s.ini, { r: 16 }); else { const [x, y] = v.ecran(...p); const w = v.monde(x + 22, y - 14); v.personne(w[0], w[1], s.s.ini, { r: 16 }); } }
        else a.choisis.forEach(c => v.personne(c.s.x, c.s.y, c.s.ini, { a: c.etat === 'refuse' ? .3 : 1 }));
      }
    }
    patch() {
      const a = this.m.alerte; if (!a) return;
      const met = (k, v) => this.ui.querySelectorAll(`[data-b=${k}]`).forEach(e => { if (e.textContent !== v) e.textContent = v; });
      met('temps', mmss(a.t)); met('eta', mmss(this.m.eta())); met('dist', dist(this.m.reste()));
      const now = performance.now();
      if (a.statut === 'route' && now > (this.recadre || 0)) { this.recadre = now + 900; this.cadrer(false); }
    }

    // --- Briques d'interface --------------------------------------------------
    barre(actif) {
      const t = [['accueil', 'maison', 'Accueil'], ['apprendre', 'livre', 'Apprendre'], ['score', 'etoile', 'Score'], ['profil', 'profil', 'Profil']];
      return `<nav class="barre" aria-label="Navigation">${t.map(([k, i, n]) => `<button data-a="va" data-v="${k}" ${k === actif ? 'aria-current="page"' : ''}>${icone(i)}<span>${n}</span></button>`).join('')}</nav>`;
    }
    tete(titre, retour) { return `<header class="entete simple"><button class="rond" data-a="va" data-v="${retour}" aria-label="Retour">${icone('retour')}</button><h2>${titre}</h2></header>`; }
    btn1515(plein) { return `<button class="btn ${plein ? 'rouge' : 'contour'}" data-a="appel1515">${icone('tel', 20)}Appeler le 1515</button>`; }
    wo(t) { return this.p.langue === 'wo' && t ? `<span class="wo" lang="wo">${esc(t)}</span>` : ''; }
    gestes(a, coche) {
      return `<ol class="gestes">${TYPES[a.type].gestes.map((g, i) => {
        const fait = !!a.faits[i], corps = `${picto(g.p)}<span><b>${esc(g.t)}</b>${this.wo(g.wo)}</span>`;
        return coche ? `<li><button data-a="geste" data-v="${i}" class="${fait ? 'fait' : ''}" aria-pressed="${fait}">${corps}<i class="case">${fait ? icone('ok', 18) : ''}</i></button></li>` : `<li class="${fait ? 'fait' : ''}">${corps}</li>`;
      }).join('')}</ol>`;
    }
    messages(a) {
      const qui = this.secours ? 'secours' : 'temoin', dern = a.messages.slice(-2);
      return `<div class="messages">${dern.map(m => `<p class="${m.de === qui ? 'moi' : ''}">${esc(m.texte)}</p>`).join('')}<div class="rapides">${MESSAGES[qui].map(t => `<button data-a="message" data-v="${t}">${t}</button>`).join('')}</div></div>`;
    }
    ecouter(a) { return 'speechSynthesis' in window ? `<button class="lien" data-a="lire">${icone('son', 18)}Écouter les gestes</button>` : ''; }
    entete(titre, sous) { return `<header class="entete nuit"><div><h2>${titre}</h2><p>${sous}</p></div><div class="chrono"><b data-b="temps">0:00</b><small>depuis l’alerte</small></div></header>`; }

    // --- Écrans : première ouverture ---------------------------------------------
    e_intro() {
      const p = [
        ['rassurer', 'Un secouriste près de vous', 'Quelqu’un s’effondre. VITA prévient les secouristes les plus proches pendant que vous appelez le 1515.'],
        ['masser', 'Des gestes simples, même sans réseau', 'Arrêt cardiaque, étouffement, brûlure, AVC : douze modules de quelques minutes.'],
      ][this.e.pas];
      if (p) return `<div class="intro"><button class="passer lien" data-a="intro" data-v="2">Passer</button>${picto(p[0])}<h2>${p[1]}</h2><p>${p[2]}</p><div class="points"><i class="${this.e.pas === 0 ? 'on' : ''}"></i><i class="${this.e.pas === 1 ? 'on' : ''}"></i><i></i></div><button class="btn plein" data-a="intro" data-v="${this.e.pas + 1}">Continuer</button></div>`;
      const r = this.e.role || 'temoin';
      return `<div class="intro inscription"><h2>Qui êtes-vous ?</h2><p>Ces informations restent sur votre appareil.</p>
        <label class="champ">Votre prénom et nom<input data-champ="nom" autocomplete="name" value="${esc(this.e.nom || '')}" placeholder="Awa Ndiaye"></label>
        <div class="choix">${[['temoin', 'cloche', 'Je veux pouvoir alerter', 'Lancer un SOS et suivre l’arrivée du secouriste.'], ['secours', 'bouclier', 'Je suis secouriste', 'Recevoir les alertes autour de moi. Dans la vraie application, votre certificat sera vérifié.']].map(([k, i, t, s]) => `<button data-a="choixRole" data-v="${k}" aria-pressed="${r === k}">${icone(i)}<span><b>${t}</b>${s}</span></button>`).join('')}</div>
        <button class="btn plein" data-a="inscrire">Commencer</button></div>`;
    }

    // --- Accueil ---------------------------------------------------------------
    e_accueil() {
      const r = RESEAUX[this.m.reseau], pos = this.secours ? [this.lui.x, this.lui.y] : this.moi;
      const n = this.m.proches(pos[0], pos[1], 1000).filter(s => !(this.secours && s.id === 'moussa')).length, prenom = esc(this.p.nom.split(' ')[0]);
      const haut = `<header class="entete flotte"><span class="puce">Bonjour ${prenom}</span><span class="puce ${this.m.reseau}">${icone('reseau', 16)}${r.nom}</span></header>`;
      if (this.secours) return `${haut}<div class="feuille">
        <button class="dispo ${this.p.dispo ? 'on' : ''}" data-a="dispo" role="switch" aria-checked="${this.p.dispo}"><span><b>${this.p.dispo ? 'Vous êtes disponible' : 'Vous êtes en pause'}</b>${this.p.dispo ? 'Vous recevrez les alertes autour de vous.' : 'Aucune alerte ne vous sera envoyée.'}</span><i></i></button>
        <p class="autour"><b>${n}</b> autres secouristes à moins de 1 km</p>
        ${this.o.demo ? '<p class="attente">En attente d’une alerte…</p>' : `<button class="btn plein" data-a="simuler" ${this.p.dispo ? '' : 'disabled'}>Simuler une alerte près de moi</button>`}
        ${this.btn1515()}</div>${this.barre('accueil')}`;
      return `${haut}<div class="feuille sos-feuille">
        <button class="sos" data-tenir="sos" aria-label="SOS. Maintenir 3 secondes"><svg viewBox="0 0 180 180" aria-hidden="true"><circle cx="90" cy="90" r="84"/><circle class="avance" cx="90" cy="90" r="84" pathLength="1"/></svg><span>SOS</span><small>Maintenir 3 s</small></button>
        <p class="autour"><b>${n}</b> secouristes à moins de 1 km</p>${this.btn1515()}</div>${this.barre('accueil')}`;
    }

    // --- SOS ----------------------------------------------------------------------
    e_type() {
      return `${this.tete('Que se passe-t-il ?', 'accueil')}<div class="defile"><div class="types">${Object.entries(TYPES).map(([k, t]) => `<button data-a="type" data-v="${k}">${icone(t.ic, 30)}<b>${t.nom}</b><small>${t.court}</small></button>`).join('')}</div></div><footer class="pied">${this.btn1515(true)}</footer>`;
    }
    e_position() {
      const l = this.e.lieu || 'public';
      return `${this.tete('Où êtes-vous ?', 'type')}<button class="rond gps" data-a="gps" aria-label="Utiliser ma position">${icone('viser')}</button>
        <div class="feuille"><p class="adresse">${icone('repere', 20)}<span><b data-b="rue"></b>Déplacez la carte sous le repère pour corriger.</span></p>
        <div class="segment" role="group" aria-label="Type de lieu"><button data-a="lieu" data-v="public" aria-pressed="${l === 'public'}">Lieu public</button><button data-a="lieu" data-v="domicile" aria-pressed="${l === 'domicile'}">Domicile</button></div>
        ${l === 'domicile' ? `<p class="info">${icone('cadenas', 18)}<span>Seuls des secouristes certifiés seront prévenus. L’adresse exacte n’est donnée qu’à celui qui accepte. En envoyant, vous l’autorisez à venir.</span></p>` : ''}
        <button class="btn rouge" data-a="envoyer">Envoyer l’alerte</button></div>`;
    }
    e_suivi() {
      const a = this.m.alerte, s = a.secours && a.secours.s, st = a.statut;
      const T = {
        diffusion: ['Nous cherchons un secouriste', a.canal], route: [s && `${s.prenom} arrive ${s.modeTxt}`, s && s.titre],
        surplace: [s && `${s.prenom} est là`, 'Donnez-lui votre code'], soins: [s && `${s.prenom} s’en occupe`, 'Restez près de lui, il peut avoir besoin d’aide'],
        validation: ['Le SAMU a pris le relais', 'Une dernière question'],
      }[st];
      const etat = { envoi: 'Envoi…', recu: 'Prévenu', refuse: 'Indisponible', accepte: 'Accepte', libere: '' };
      let c = '';
      if (st === 'diffusion') c = `<ul class="equipe">${a.choisis.map(x => `<li class="${x.etat}"><i>${x.s.ini}</i><span><b>${x.s.prenom}</b>${dist(x.trajet.long)} · ${x.s.titre}</span><em>${etat[x.etat]}</em></li>`).join('')}</ul>`;
      if (st === 'route') c = `<div class="arrivee"><div><b data-b="eta"></b><small>avant son arrivée</small></div><div><b data-b="dist"></b><small>de vous</small></div></div>`;
      if (st === 'surplace') c = `<div class="code"><p>Code à donner à ${s.prenom}</p><b>${a.code.split('').map(x => `<i>${x}</i>`).join('')}</b><small>Il prouve que c’est bien la personne envoyée par VITA.</small></div>`;
      if (st === 'validation') c = `<div class="question"><p>L’intervention de ${s.prenom} a-t-elle bien eu lieu ?</p><button class="btn plein" data-a="valider" data-v="1">Oui, je confirme</button><button class="btn contour" data-a="valider" data-v="">Non, il y a eu un problème</button></div>`;
      const aide = ['diffusion', 'route'].includes(st) ? `<h3>En attendant, agissez</h3>${this.gestes(a)}${this.ecouter(a)}${st === 'route' ? `<h3>Écrire à ${s.prenom}</h3>${this.messages(a)}` : ''}` : st === 'soins' ? `<h3>Gestes en cours</h3>${this.gestes(a)}` : '';
      return `${this.entete(...T)}<div class="feuille haute"><div class="defile">${c}${aide}</div>${st === 'validation' ? '' : `<footer class="pied">${this.btn1515(true)}${['diffusion', 'route'].includes(st) ? '<button class="lien" data-a="annuler">Annuler l’alerte</button>' : ''}</footer>`}</div>`;
    }
    e_bilan() {
      const a = this.m.alerte, t = a.temps, s = a.secours.s;
      return `<div class="bilan"><div class="rond-ok">${icone('ok', 44)}</div><h2>Merci. Vous avez bien réagi.</h2>
        <dl><div><dt>Secouriste trouvé en</dt><dd>${mmss(t.accepte)}</dd></div><div><dt>${s.prenom} sur place en</dt><dd>${mmss(t.arrive)}</dd></div><div><dt>Relais du SAMU</dt><dd>${mmss(t.relais)}</dd></div></dl>
        <p>Durées simulées pour la démonstration.</p><button class="btn plein" data-a="fermer">Retour à l’accueil</button><button class="btn contour" data-a="apresAlerte">Apprendre ces gestes</button></div>`;
    }

    // --- Côté secouriste --------------------------------------------------------------
    e_appel() {
      const a = this.m.alerte, c = this.choix(), t = TYPES[a.type];
      return `<div class="feuille appel"><div class="alarme">${icone(t.ic, 34)}</div><h2>${t.nom}</h2><p>${a.quartier}, à ${dist(c.trajet.long)} · ${Math.max(1, Math.round(c.duree / 60))} min ${this.lui.modeTxt}</p>
        <p class="info">${icone('cadenas', 18)}<span>${a.lieu === 'domicile' ? 'Au domicile de l’appelant, avec son accord. ' : ''}Zone approximative : le lieu exact s’affiche si vous acceptez.</span></p>
        ${a.reseau === 'coupe' ? `<p class="sms"><b>SMS · VITA</b>${`Urgence ${t.nom.toLowerCase()} a ${dist(c.trajet.long)}, ${a.quartier}. Repondez OUI pour y aller.`.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}</p>` : ''}
        <button class="btn plein" data-a="accepter">J’y vais</button><button class="btn contour" data-a="refuser">Je ne peux pas</button></div>`;
    }
    e_mission() {
      const a = this.m.alerte, st = a.statut, t = TYPES[a.type];
      if (st === 'route') return `${this.entete(t.nom, a.rue ? `${a.rue}, ${a.quartier}` : a.quartier)}<div class="feuille haute"><div class="defile"><div class="arrivee"><div><b data-b="eta"></b><small>de trajet</small></div><div><b data-b="dist"></b><small>${a.secours.trajet.rues[0] ? 'par ' + esc(a.secours.trajet.rues[0]) : 'restants'}</small></div></div>${this.messages(a)}<h3>Préparez-vous</h3>${this.gestes(a)}</div></div>`;
      if (st === 'surplace') {
        const c = this.e.code || '';
        return `${this.entete('Vous êtes sur place', 'Demandez le code au témoin')}<div class="feuille"><div class="code ${this.e.faux ? 'faux' : ''}"><b>${[0, 1, 2, 3].map(i => `<i>${c[i] || ''}</i>`).join('')}</b><small>${this.e.faux ? 'Ce code ne correspond pas. Redemandez-le.' : this.o.demo ? 'Le code est affiché sur le téléphone du témoin.' : `Le témoin vous dit : « ${a.code} »`}</small></div>
          <div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(n => n === '' ? '<span></span>' : `<button data-a="chiffre" data-v="${n}" ${n === '⌫' ? 'aria-label="Effacer"' : ''}>${n}</button>`).join('')}</div></div>`;
      }
      if (st === 'soins') return `${this.entete(t.nom, 'Cochez chaque geste au fur et à mesure')}<div class="feuille haute"><div class="defile">${this.gestes(a, true)}${this.ecouter(a)}</div><footer class="pied"><button class="btn plein" data-a="relais">Le SAMU est là, je passe le relais</button></footer></div>`;
      return `${this.entete('Relais transmis', 'Merci pour votre intervention')}<div class="feuille"><div class="question"><p>Le témoin confirme votre intervention. Votre score sera crédité ensuite.</p><div class="points-attente"><i></i><i></i><i></i></div></div></div>`;
    }
    e_gain() {
      const a = this.m.alerte, g = this.gain || 0;
      return `<div class="bilan"><div class="rond-ok ${g ? 'or' : ''}">${g ? '+' + g : icone('horloge', 40)}</div><h2>${a.valide ? (g ? 'Intervention validée' : 'Validée, plafond atteint') : 'Intervention à examiner'}</h2>
        <p>${a.valide ? (g ? 'Ces points s’ajoutent à votre score humanitaire.' : `Le score est limité à ${PLAFOND} points par semaine, pour que personne n’intervienne pour les points.`) : 'Le témoin a signalé un problème. L’intervention sera examinée avant tout crédit.'}</p>
        <dl><div><dt>Temps de trajet</dt><dd>${mmss(a.temps.arrive - a.temps.accepte)}</dd></div><div><dt>Distance</dt><dd>${dist(a.secours.trajet.long)}</dd></div><div><dt>Score</dt><dd>${this.score()}</dd></div></dl>
        <p class="info">${icone('coeur', 18)}<span>Une intervention peut secouer. Parlez-en à un proche ou à votre équipe.</span></p>
        <button class="btn plein" data-a="fermer">Terminer</button></div>`;
    }

    // --- Apprendre ---------------------------------------------------------------------
    e_apprendre() {
      const o = this.e.onglet || 'modules', T = [['modules', 'Modules'], ['pratique', 'S’exercer'], ['fiches', 'Fiches']];
      return `<div class="defile page"><h1>Apprendre</h1><div class="segment onglets" role="group" aria-label="Rubriques">${T.map(([k, n]) => `<button data-a="onglet" data-v="${k}" aria-pressed="${o === k}">${n}</button>`).join('')}</div>${this['o_' + o]()}</div>${this.barre('apprendre')}`;
    }
    o_modules() {
      const P = this.p.modules, fini = MODULES.filter(m => (P[m.id] || {}).fini).length, revoir = m => (P[m.id] || {}).fini > 1 && Date.now() - (P[m.id].vu || P[m.id].fini) > RAPPEL;
      return `<p class="sous">${fini ? `${fini} module${fini > 1 ? 's' : ''} sur ${MODULES.length} terminé${fini > 1 ? 's' : ''}.` : `${MODULES.length} modules courts, disponibles sans réseau.`}</p>${this.langues()}
        ${GROUPES.map(([g, nom]) => `<h3>${nom}</h3><div class="liste">${MODULES.filter(m => m.groupe === g).map(m => {
          const s = P[m.id] || {}, pc = s.fini ? 100 : Math.min(95, Math.round((s.etape || 0) / m.etapes.length * 100));
          return `<button class="module" data-a="ouvrir" data-v="${m.id}">${picto(m.img)}<span><b>${m.nom}</b><small>${m.min} min · ${revoir(m) ? 'À revoir, cela fait six mois' : s.fini ? 'Terminé' : pc ? 'En cours' : 'À découvrir'}</small><i class="jauge"><i style="width:${pc}%"></i></i></span></button>`;
        }).join('')}</div>`).join('')}
        <p class="note">Ces modules sensibilisent aux premiers gestes. Ils ne remplacent pas une formation certifiée.</p>`;
    }
    o_pratique() {
      const F = this.p.situations || {};
      return `<p class="sous">Une histoire, des choix à faire. Voyez ce que chacun entraîne.</p><div class="liste">${SITUATIONS.map(s => `<button class="module" data-a="situation" data-v="${s.id}">${picto(s.p)}<span><b>${s.titre}</b><small>${F[s.id] === undefined ? `${s.scenes.length} décisions` : `${F[s.id]} sur ${s.scenes.length} du premier coup`}</small></span></button>`).join('')}</div>
        <h3>Vrai ou faux ?</h3><p class="sous">Douze idées reçues sur les gestes de secours.${this.p.idees !== undefined ? ` Votre dernier score : ${this.p.idees} sur ${IDEES.length}.` : ''}</p><button class="btn plein" data-a="idees">${this.p.idees === undefined ? 'Commencer' : 'Rejouer'}</button>`;
    }
    o_fiches() {
      return `<p class="sous">L’essentiel d’un geste en un coup d’œil.</p><div class="lignes">${MODULES.map(m => `<button data-a="fiche" data-v="${m.id}">${m.nom}${icone('suite', 20)}</button>`).join('')}</div>
        <h3>Nos sources</h3><ul class="sources">${Object.values(SOURCES).map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.nom}</a><span>${s.qui}</span></li>`).join('')}</ul>
        <p class="note">Contenu reformulé et adapté au Sénégal. À faire valider par un formateur en secourisme avant tout usage réel.</p>`;
    }
    source(src) { return `<p class="note">Source${src.length > 1 ? 's' : ''} : ${src.map(([k, ou]) => `${SOURCES[k].court}, ${ou}`).join(' ; ')}.</p>`; }
    details(s) { return `${s.liste ? `<ul class="signes">${s.liste.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${s.cas ? `<p class="cas"><b>${s.cas[0]} :</b> ${s.cas[1]}</p>` : ''}${s.non ? `<p class="non">${icone('croix', 20)}<span><b>À éviter</b>${s.non}</span></p>` : ''}`; }
    e_fiche() {
      const m = this.mod;
      return `${this.tete(m.nom, 'apprendre')}<div class="defile page fiche"><ol>${m.etapes.map(s => `<li><b>${s.h}</b>${s.t ? `<p>${s.t}</p>` : ''}${this.details(s)}</li>`).join('')}</ol>${this.source(m.src)}</div><footer class="pied">${this.btn1515(true)}</footer>`;
    }
    fil(n, i, quoi) { return `<header class="entete simple"><button class="rond" data-a="va" data-v="apprendre" aria-label="Quitter ${quoi}">${icone('croix')}</button><div class="segments">${Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div></header>`; }
    e_situation() {
      const s = SITUATIONS.find(x => x.id === this.e.sit), i = this.e.scene, [recit, q, choix] = s.scenes[i], r = this.e.rep, der = i === s.scenes.length - 1;
      return `${this.fil(s.scenes.length, i, 'la situation')}<div class="defile etape">${i ? '' : `${picto(s.p)}<h2>${s.titre}</h2>`}<p class="recit">${recit}</p><p class="num">${q}</p><div class="reponses">${choix.map(([t, ok], k) => `<button data-a="choisir" data-v="${k}" ${r !== undefined ? 'disabled' : ''} class="${r === undefined ? '' : ok ? 'bon' : k === r ? 'faux' : 'pale'}">${t}${r !== undefined && (ok || k === r) ? icone(ok ? 'ok' : 'croix', 20) : ''}</button>`).join('')}</div>
        ${r !== undefined ? `<p class="explique" role="status">${choix[r][2]}</p>` : ''}</div><footer class="pied"><button class="btn plein" data-a="scene" ${r === undefined ? 'disabled' : ''}>${der ? 'Terminer' : 'La suite'}</button></footer>`;
    }
    e_finSituation() {
      const s = SITUATIONS.find(x => x.id === this.e.sit), n = s.scenes.length, j = this.e.justes;
      return `<div class="bilan"><div class="rond-ok">${j}/${n}</div><h2>${j === n ? 'Tous les bons réflexes' : 'Vous y êtes presque'}</h2><p>${j === n ? 'Vous avez pris les bonnes décisions du premier coup.' : 'Revoyez le module, puis rejouez la situation.'}</p><button class="btn plein" data-a="${j === n ? 'va' : 'ouvrir'}" data-v="${j === n ? 'apprendre' : s.module}">${j === n ? 'Autres situations' : 'Revoir le module'}</button>${j === n ? '' : `<button class="btn contour" data-a="situation" data-v="${s.id}">Rejouer</button><button class="lien" data-a="va" data-v="apprendre">Plus tard</button>`}</div>`;
    }
    e_idees() {
      const i = this.e.idee, [t, vrai, exp, k, ou] = IDEES[i], r = this.e.rep;
      return `${this.fil(IDEES.length, i, 'le jeu')}<div class="defile etape idee"><h2>${t}</h2><div class="reponses vf">${[['Vrai', 1], ['Faux', 0]].map(([n, v]) => `<button data-a="juger" data-v="${v}" ${r !== undefined ? 'disabled' : ''} class="${r === undefined ? '' : v === vrai ? 'bon' : v === r ? 'faux' : 'pale'}">${n}${r !== undefined && (v === vrai || v === r) ? icone(v === vrai ? 'ok' : 'croix', 20) : ''}</button>`).join('')}</div>
        ${r !== undefined ? `<p class="explique" role="status"><b>${r === vrai ? 'Exact.' : 'Eh non.'}</b> ${exp}</p><p class="note">${k ? SOURCES[k].court + ', ' : ''}${ou}</p>` : ''}</div><footer class="pied"><button class="btn plein" data-a="idee" ${r === undefined ? 'disabled' : ''}>${i < IDEES.length - 1 ? 'Suivante' : 'Voir mon score'}</button></footer>`;
    }
    e_finIdees() { return `<div class="bilan"><div class="rond-ok">${this.p.idees}/${IDEES.length}</div><h2>${this.p.idees >= 10 ? 'Peu d’idées reçues' : 'Vous en savez plus qu’avant'}</h2><p>Partagez ce que vous avez appris : une idée reçue en moins peut éviter un mauvais geste.</p><button class="btn plein" data-a="va" data-v="apprendre">Continuer</button><button class="btn contour" data-a="idees">Rejouer</button></div>`; }
    langues() { return `<div class="segment" role="group" aria-label="Langue des consignes"><button data-a="langue" data-v="fr" aria-pressed="${this.p.langue === 'fr'}">Français</button><button data-a="langue" data-v="wo" aria-pressed="${this.p.langue === 'wo'}">Français + wolof</button></div>${this.p.langue === 'wo' ? '<p class="note">Traductions wolof provisoires, à faire valider.</p>' : ''}`; }
    get mod() { return MODULES.find(m => m.id === this.e.mod); }
    e_module() {
      const m = this.mod, i = this.e.etape, s = m.etapes[i];
      return `<header class="entete simple"><button class="rond" data-a="va" data-v="apprendre" aria-label="Quitter le module">${icone('croix')}</button><div class="segments">${m.etapes.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div></header>
        <div class="defile etape">${picto(s.p)}<p class="num">Étape ${i + 1} sur ${m.etapes.length}</p><h2>${s.h}</h2>${s.t ? `<p>${s.t}</p>` : ''}${this.wo(s.wo)}${this.details(s)}${i === m.etapes.length - 1 ? this.source(m.src) : ''}</div>
        <footer class="pied duo"><button class="rond" data-a="etape" data-v="-1" ${i ? '' : 'disabled'} aria-label="Étape précédente">${icone('retour')}</button>${'speechSynthesis' in window ? `<button class="rond" data-a="lireEtape" aria-label="Écouter">${icone('son')}</button>` : ''}<button class="btn plein" data-a="etape" data-v="1">${i < m.etapes.length - 1 ? 'Suivant' : 'Passer au quiz'}</button></footer>`;
    }
    e_quiz() {
      const m = this.mod, i = this.e.q, [q, rep, bon, exp] = m.quiz[i], r = this.e.rep;
      return `<header class="entete simple"><button class="rond" data-a="va" data-v="apprendre" aria-label="Quitter le quiz">${icone('croix')}</button><div class="segments">${m.quiz.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div></header>
        <div class="defile etape"><p class="num">Question ${i + 1} sur ${m.quiz.length}</p><h2>${q}</h2><div class="reponses">${rep.map((t, k) => `<button data-a="repondre" data-v="${k}" ${r !== undefined ? 'disabled' : ''} class="${r === undefined ? '' : k === bon ? 'bon' : k === r ? 'faux' : 'pale'}">${t}${r !== undefined && (k === bon || k === r) ? icone(k === bon ? 'ok' : 'croix', 20) : ''}</button>`).join('')}</div>
        ${r !== undefined ? `<p class="explique" role="status"><b>${r === bon ? 'Exact.' : 'Pas tout à fait.'}</b> ${exp}</p>` : ''}</div>
        <footer class="pied"><button class="btn plein" data-a="question" ${r === undefined ? 'disabled' : ''}>${i < m.quiz.length - 1 ? 'Question suivante' : 'Voir mon résultat'}</button></footer>`;
    }
    e_resultat() {
      const m = this.mod, ok = this.e.justes, n = m.quiz.length, reussi = ok >= n - 1;
      return `<div class="bilan"><div class="rond-ok ${this.gain ? 'or' : ''}">${reussi ? (this.gain ? '+' + this.gain : icone('ok', 44)) : icone('recommencer', 40)}</div><h2>${reussi ? 'Module réussi' : 'Presque'}</h2><p>${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${n}. ${reussi ? (this.plein ? `Plafond de ${PLAFOND} points déjà atteint : refaites le quiz la semaine prochaine pour gagner les vôtres. ` : '') + 'Revoyez-le dans six mois : les gestes s’oublient vite.' : 'Il en faut au moins ' + (n - 1) + '. Revoyez les étapes et réessayez.'}</p>
        ${reussi ? `<button class="btn plein" data-a="attestation">${icone('telecharger', 20)}Télécharger l’attestation</button><button class="btn contour" data-a="va" data-v="apprendre">Autres modules</button>` : `<button class="btn plein" data-a="ouvrir" data-v="${m.id}">Revoir le module</button><button class="btn contour" data-a="va" data-v="apprendre">Plus tard</button>`}</div>`;
    }

    // --- Score --------------------------------------------------------------------------
    score() { return this.p.journal.reduce((s, j) => s + j.pts, 0); }
    semaine() { const l = Date.now() - 7 * JOUR; return this.p.journal.filter(j => j.t > l).reduce((s, j) => s + j.pts, 0); }
    crediter(pts, txt) { const g = Math.max(0, Math.min(pts, PLAFOND - this.semaine())); this.p.journal.unshift({ t: Date.now(), txt, pts: g }); this.sauve(); return g; }
    e_score() {
      const s = this.score(), w = this.semaine(), k = NIV.reduce((r, n, i) => s >= n[0] ? i : r, 0), suiv = NIV[k + 1], pc = suiv ? (s - NIV[k][0]) / (suiv[0] - NIV[k][0]) : 1;
      const quand = t => { const j = Math.floor((Date.now() - t) / JOUR); return j < 1 ? 'Aujourd’hui' : j < 2 ? 'Hier' : `Il y a ${j} jours`; };
      return `<div class="defile page"><h1>Score humanitaire</h1><div class="carte-score"><b>${s}</b><span>${NIV[k][1]}</span><i class="jauge"><i style="width:${pc * 100}%"></i></i><small>${suiv ? `Encore ${suiv[0] - s} points pour devenir ${suiv[1]}` : 'Niveau le plus élevé'}</small></div>
        <div class="plafond"><p><b>${w} sur ${PLAFOND}</b> points gagnés cette semaine</p><i class="jauge"><i style="width:${Math.min(100, w / PLAFOND * 100)}%"></i></i><small>Le plafond évite d’intervenir pour les points.</small></div>
        <h3>Historique</h3>${this.p.journal.length ? `<ul class="histo">${this.p.journal.map(j => `<li><span><b>${esc(j.txt)}</b>${quand(j.t)}</span><em>+${j.pts}</em></li>`).join('')}</ul>` : `<div class="vide"><p>Rien pour l’instant. Terminez un premier module pour gagner 50 points.</p><button class="btn plein" data-a="va" data-v="apprendre">Choisir un module</button></div>`}
        <h3>Comment on gagne des points</h3><ul class="regles"><li><b>50</b>Module réussi, une seule fois chacun</li><li><b>100</b>Intervention confirmée par le témoin</li></ul></div>${this.barre('score')}`;
    }

    // --- Profil --------------------------------------------------------------------------
    e_profil() {
      const b = (k, t, s) => `<button class="reglage" role="switch" aria-checked="${!!this.p[k]}" data-a="bascule" data-v="${k}"><span><b>${t}</b>${s}</span><i class="${this.p[k] ? 'on' : ''}"></i></button>`;
      return `<div class="defile page"><h1>Profil</h1><div class="identite"><i>${esc(this.p.nom.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase())}</i><span><b>${esc(this.p.nom)}</b>${this.secours ? 'Secouriste (démonstration)' : 'Témoin'}</span></div>
        <h3>Langue des consignes</h3>${this.langues()}
        ${this.o.demo ? '' : `<h3>Mon rôle</h3><div class="segment"><button data-a="changeRole" data-v="temoin" aria-pressed="${!this.secours}">Témoin</button><button data-a="changeRole" data-v="secours" aria-pressed="${this.secours}">Secouriste</button></div>`}
        <h3>Préférences</h3>${b('sons', 'Sons et vibrations', 'Alerte sonore quand une urgence arrive.')}        <h3>Mes données</h3><p class="note">Tout est enregistré sur cet appareil. Rien n’est envoyé.</p>${this.o.demo ? '' : '<button class="btn contour danger" data-a="effacer">' + (this.e.sur ? 'Confirmer : tout effacer' : 'Effacer mes données') + '</button>'}</div>${this.barre('profil')}`;
    }
    dialogue1515() {
      return `<div class="voile"><div class="dialogue" role="dialog" aria-modal="true" aria-label="Appel au 1515"><div class="alarme">${icone('tel', 32)}</div><h2>Appel au 1515</h2><p>${this.m.alerte ? 'L’alerte est partie. En même temps, VITA lance l’appel au SAMU.' : 'VITA lancerait l’appel au SAMU.'} Ici c’est une démonstration : personne n’est appelé.</p><button class="btn plein" data-a="ferme1515">Continuer la démonstration</button><a class="lien" href="tel:1515">Urgence réelle ? Appeler vraiment le 1515</a></div></div>`;
    }

    // --- Actions ----------------------------------------------------------------------------
    agir(a, v, el) {
      const e = this.e, m = this.m, al = m.alerte, va = n => { e.ecran = n; this.toast.classList.remove('on'); this.rendre(); };
      const A = {
        va: () => { e.sur = false; this.taire(); va(v); },
        intro: () => { e.pas = +v; this.rendre(); }, choixRole: () => { e.role = v; this.rendre(); },
        inscrire: () => { const n = (e.nom || '').trim(); if (!n) { this.dire('Indiquez votre prénom pour continuer.'); const i = this.ui.querySelector('input'); return i && i.focus(); } this.p.nom = n; this.p.role = e.role || 'temoin'; this.sauve(); this.role(); va('accueil'); },
        type: () => { e.type = v; e.lieu = 'public'; va('position'); setTimeout(() => this.nomRue(), 60); },
        lieu: () => { e.lieu = v; this.rendre(); this.nomRue(); },
        gps: () => this.gps(),
        envoyer: () => {
          const [x, y] = this.vue.monde(...this.vue.centre()), n = C.noeudProche(x, y);
          if (Math.hypot(C.X[n] - x, C.Y[n] - y) > 300) return this.dire('Placez le repère près d’une rue.');
          e.ecran = 'accueil'; e.dialogue = true; m.alerter({ type: e.type, lieu: e.lieu, x, y, auteur: this.p.nom });
        },
        appel1515: () => { e.dialogue = true; this.rendre(); }, ferme1515: () => { e.dialogue = false; if (al && al.temps.appel === undefined) { m.note('appel', '1515 appelé (simulé)'); const i = TYPES[al.type].gestes.findIndex(g => g.t === 'Appelez le 1515'); i >= 0 ? m.geste(i, true) : m.dis('geste'); } else this.rendre(); },
        annuler: () => m.annuler(), message: () => m.message(this.secours ? 'secours' : 'temoin', v),
        valider: () => m.valider(!!v), fermer: () => m.fermer(),
        apresAlerte: () => { const t = al.type; m.fermer(); const k = MODULES.find(x => x.id === t) ? t : 'inconscience'; this.agir('ouvrir', k); },
        accepter: () => { e.code = ''; m.accepter('moussa'); }, refuser: () => m.refuser('moussa'),
        chiffre: () => {
          e.faux = false; e.code = v === '⌫' ? (e.code || '').slice(0, -1) : ((e.code || '') + v).slice(0, 4);
          if (e.code.length === 4 && !m.verifier(e.code)) { e.faux = true; e.code = ''; this.vibre(200); this.rendre(); } else if (al.statut === 'surplace') this.rendre();
        },
        geste: () => m.geste(+v), relais: () => m.relais(),
        dispo: () => { this.p.dispo = !this.p.dispo; this.lui.dispo = this.p.dispo; this.sauve(); this.rendre(); },
        simuler: () => {
          const types = Object.keys(TYPES), ang = Math.random() * 7, d = 450 + Math.random() * 350;
          m.alerter({ type: types[Math.floor(Math.random() * 5)], lieu: 'public', x: this.lui.x + Math.cos(ang) * d, y: this.lui.y + Math.sin(ang) * d }); this.dire('Alerte simulée en préparation…');
        },
        langue: () => { this.p.langue = v; this.sauve(); this.rendre(); },
        ouvrir: () => { e.mod = v; const s = this.p.modules[v] || {}; e.etape = s.fini ? 0 : Math.min(s.etape || 0, this.mod.etapes.length - 1); va('module'); },
        etape: () => {
          this.taire(); e.etape += +v; const n = this.mod.etapes.length, s = this.p.modules[e.mod] = this.p.modules[e.mod] || {};
          s.etape = Math.max(s.etape || 0, Math.min(e.etape, n)); this.sauve();
          if (e.etape >= n) { e.etape = n - 1; e.q = 0; e.rep = undefined; e.justes = 0; va('quiz'); } else this.rendre();
        },
        repondre: () => { e.rep = +v; if (e.rep === this.mod.quiz[e.q][2]) { e.justes++; this.sonne([660, 880]); } this.rendre(); },
        question: () => {
          e.rep = undefined; if (++e.q < this.mod.quiz.length) return this.rendre();
          e.q--; this.gain = 0; const s = this.p.modules[e.mod];
          this.plein = false;
          if (e.justes >= this.mod.quiz.length - 1) { s.vu = Date.now(); if (!s.fini || s.pts === 0) { s.fini = s.vu; this.plein = this.semaine() >= PLAFOND; s.pts = this.gain = this.plein ? 0 : this.crediter(50, 'Module réussi · ' + this.mod.nom); } this.sauve(); }
          va('resultat');
        },
        onglet: () => { e.onglet = v; this.rendre(); }, fiche: () => { e.mod = v; va('fiche'); },
        situation: () => { Object.assign(e, { sit: v, scene: 0, rep: undefined, justes: 0 }); va('situation'); },
        choisir: () => { e.rep = +v; if (SITUATIONS.find(x => x.id === e.sit).scenes[e.scene][2][v][1]) { e.justes++; this.sonne([660, 880]); } this.rendre(); },
        scene: () => {
          const n = SITUATIONS.find(x => x.id === e.sit).scenes.length; e.rep = undefined;
          if (++e.scene < n) return this.rendre();
          e.scene--; (this.p.situations = this.p.situations || {})[e.sit] = e.justes; this.sauve(); va('finSituation');
        },
        idees: () => { Object.assign(e, { idee: 0, rep: undefined, justes: 0 }); va('idees'); },
        juger: () => { e.rep = +v; if (e.rep === IDEES[e.idee][1]) { e.justes++; this.sonne([660, 880]); } this.rendre(); },
        idee: () => { e.rep = undefined; if (++e.idee < IDEES.length) return this.rendre(); e.idee--; this.p.idees = e.justes; this.sauve(); va('finIdees'); },
        attestation: () => this.attestation(),
        lire: () => this.parler(TYPES[al.type].gestes.map(g => g.t).join('. ')), lireEtape: () => { const s = this.mod.etapes[e.etape]; this.parler([s.h, s.t, ...(s.liste || []), s.cas && s.cas.join(', '), s.non && 'À éviter : ' + s.non].filter(Boolean).join('. ')); },
        bascule: () => { this.p[v] = !this.p[v]; this.sauve(); this.rendre(); },
        changeRole: () => { this.p.role = v; this.sauve(); this.role(); this.rendre(); },
        effacer: () => { if (!e.sur) { e.sur = true; return this.rendre(); } this.p = vierge(); try { localStorage.removeItem(this.cle); } catch (_) { } this.e = { ecran: 'intro', pas: 0 }; this.role(); this.rendre(); },
      };
      A[a] && A[a](el);
    }
    tenir() { // appui maintenu 3 s sur le SOS, à la souris, au doigt ou au clavier
      let t = null; const bouton = () => this.ui.querySelector('[data-tenir]');
      const debut = b => { if (t) return; b.classList.add('tient'); this.vibre(40); t = setTimeout(() => { t = null; this.vibre([60, 40, 120]); this.e.ecran = 'type'; this.rendre(); }, 3000); };
      const fin = () => { if (!t) return; clearTimeout(t); t = null; const b = bouton(); b && b.classList.remove('tient'); this.dire('Gardez le doigt appuyé 3 secondes.'); };
      this.debutSOS = () => debut(bouton());
      this.r.addEventListener('pointerdown', e => { const b = e.target.closest('[data-tenir]'); if (b) { e.preventDefault(); b.setPointerCapture && b.setPointerCapture(e.pointerId); debut(b); } });
      ['pointerup', 'pointercancel'].forEach(k => this.r.addEventListener(k, fin));
      this.r.addEventListener('contextmenu', e => { if (e.target.closest('[data-tenir]')) e.preventDefault(); });
      this.r.addEventListener('keydown', e => { if (e.target.closest('[data-tenir]') && [' ', 'Enter'].includes(e.key)) { e.preventDefault(); if (!e.repeat) debut(e.target); } });
      this.r.addEventListener('keyup', e => { if ([' ', 'Enter'].includes(e.key)) fin(); });
    }
    gps() {
      if (!navigator.geolocation) return this.dire('La position n’est pas disponible sur cet appareil.');
      this.dire('Recherche de votre position…');
      navigator.geolocation.getCurrentPosition(p => {
        const [x, y] = C.enMetres(p.coords.latitude, p.coords.longitude), n = C.noeudProche(x, y);
        if (Math.hypot(C.X[n] - x, C.Y[n] - y) > 400) return this.dire('Vous êtes hors de la zone de démonstration (Médina, Plateau, Fann).');
        this.moi = [x, y]; this.vue.va(x, y, 1); setTimeout(() => this.nomRue(), 700); this.dire('Position trouvée.');
      }, () => this.dire('Position refusée ou introuvable. Placez le repère à la main.'), { enableHighAccuracy: true, timeout: 8000 });
    }
    dire(t) { this.toast.textContent = t; this.toast.classList.add('on'); clearTimeout(this.tT); this.tT = setTimeout(() => this.toast.classList.remove('on'), 3200); }
    vibre(p) { if (this.p.sons && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) try { navigator.vibrate(p); } catch (_) { } }
    sonne(notes) {
      if (!this.p.sons || this.o.muet) return;
      try {
        const x = Telephone.audio = Telephone.audio || new (window.AudioContext || window.webkitAudioContext)(); if (x.state === 'suspended') x.resume();
        notes.forEach((f, i) => { const o = x.createOscillator(), g = x.createGain(), t = x.currentTime + i * .17; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(x.destination); o.start(t); o.stop(t + .18); });
      } catch (_) { }
    }
    parler(t) { this.taire(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .95; speechSynthesis.speak(u); }
    taire() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }
    attestation() {
      const c = document.createElement('canvas'); c.width = 1600; c.height = 1130; const x = c.getContext('2d'), B = '"Bricolage Grotesque",sans-serif', T = '"Atkinson Hyperlegible",sans-serif';
      x.fillStyle = '#eef5f9'; x.fillRect(0, 0, 1600, 1130); x.fillStyle = '#fff'; x.fillRect(60, 60, 1480, 1010); x.fillStyle = '#0a2a5c'; x.fillRect(60, 60, 1480, 150);
      x.fillStyle = '#fff'; x.font = `800 76px ${B}`; x.fillText('VITA', 120, 162); x.strokeStyle = '#35c4d3'; x.lineWidth = 8; x.lineJoin = 'round'; x.beginPath(); [[330, 140], [980, 140], [1010, 110], [1040, 185], [1075, 80], [1110, 160], [1130, 140], [1480, 140]].forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke();
      x.fillStyle = '#0a2a5c'; x.font = `800 60px ${B}`; x.fillText('Attestation de sensibilisation', 120, 350); x.font = `400 36px ${T}`; x.fillStyle = '#4b5d77'; x.fillText('VITA atteste que', 120, 450);
      x.fillStyle = '#0a2a5c'; x.font = `800 88px ${B}`; x.fillText(this.p.nom, 120, 560, 1360); x.font = `400 36px ${T}`; x.fillStyle = '#4b5d77'; x.fillText('a terminé le module et réussi le quiz', 120, 640);
      x.fillStyle = '#0b7f8c'; x.font = `800 64px ${B}`; x.fillText(this.mod.nom, 120, 735); x.fillStyle = '#4b5d77'; x.font = `400 32px ${T}`; x.fillText('Le ' + new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }), 120, 830);
      x.font = `400 26px ${T}`; x.fillText('Document issu d’un prototype étudiant. Il ne vaut pas certification en secourisme.', 120, 990);
      const l = document.createElement('a'); l.download = `attestation-vita-${this.e.mod}.png`; l.href = c.toDataURL('image/png'); l.click(); this.dire('Attestation enregistrée.');
    }
  }
  window.Telephone = Telephone;
})();
