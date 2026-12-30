/* VITA · le « monde » simulé : secouristes, réseau, déroulé d'une alerte.
   Les deux téléphones de la démo observent le même monde : c'est ce qui les synchronise.
   Pour une vraie application, seule cette classe serait à remplacer par un serveur. */
(function () {
  'use strict';
  const C = window.Carte;
  const NIVEAUX = ['', 'Initié VITA', 'Secouriste certifié', 'Secouriste polyvalent'];
  // Personnes fictives. dx, dy : position en mètres autour du marché Tilène.
  const EQUIPE = [
    ['moussa', 'Moussa Diop', 'MD', 3, 'velo', 420, -330], ['fatou', 'Fatou Sarr', 'FS', 2, 'pied', -300, 170],
    ['ibrahima', 'Ibrahima Ba', 'IB', 1, 'pied', 130, 360], ['aminata', 'Aminata Faye', 'AF', 2, 'velo', -640, -420],
    ['cheikh', 'Cheikh Gueye', 'CG', 3, 'scooter', 800, 520], ['khady', 'Khady Seck', 'KS', 1, 'pied', -900, -150],
    ['ousmane', 'Ousmane Kane', 'OK', 2, 'scooter', 500, -1050], ['ndeye', 'Ndèye Thiam', 'NT', 2, 'pied', 420, 1250],
    ['pape', 'Pape Sow', 'PS', 3, 'velo', 900, 1500], ['marieme', 'Marième Ly', 'ML', 1, 'pied', -950, -1200],
  ];
  const VIT = { pied: 2.4, velo: 4.6, scooter: 7 }; // m/s
  const MODE = { pied: 'à pied', velo: 'à vélo', scooter: 'en scooter' };
  const TILENE = C.enMetres(14.6816, -17.4502);
  const RESEAUX = {
    '4g': { nom: '4G', canal: 'Notification (données mobiles)', delai: 1.2 },
    faible: { nom: 'Réseau faible', canal: 'Notification, puis Bluetooth de proximité', delai: 3.5 },
    coupe: { nom: 'Sans données', canal: 'SMS de secours', delai: 6 },
  };

  const SAMU = 16.9 * 60; // hypothèse : délai moyen d’une ambulance à Accra en 2014, faute de chiffre pour Dakar

  class Monde {
    constructor(o = {}) {
      this.abonnes = new Set(); this.vitesse = o.vitesse || 10; this.pause = false; this.reseau = '4g';
      this.joueur = o.joueur || null;      // secouriste piloté par une vraie personne
      this.temoinReel = !!o.temoinReel;    // un témoin réel répond (sinon il est simulé)
      this.alerte = null; this.secouristes = [];
      for (const [id, nom, ini, niveau, mode, dx, dy] of EQUIPE) {
        const n = C.noeudProche(TILENE[0] + dx, TILENE[1] + dy);
        this.secouristes.push({ id, nom, prenom: nom.split(' ')[0], ini, niveau, titre: NIVEAUX[niveau], mode, modeTxt: MODE[mode], n, x: C.X[n], y: C.Y[n], dispo: true });
      }
      this.avant = performance.now();
      this.horloge = setInterval(() => this.tic(), 50);
    }
    detruit() { clearInterval(this.horloge); this.abonnes.clear(); }
    ecoute(f) { this.abonnes.add(f); return () => this.abonnes.delete(f); }
    dis(type, data) { for (const f of [...this.abonnes]) f(type, data); }
    trouve(id) { return this.secouristes.find(s => s.id === id); }
    proches(x, y, rayon) { return this.secouristes.filter(s => s.dispo && Math.hypot(s.x - x, s.y - y) < rayon); }

    alerter({ type, lieu, x, y, note, auteur }) {
      const n = C.noeudProche(x, y), a = {
        id: Date.now(), type, lieu: lieu || 'public', x: C.X[n], y: C.Y[n], note: note || '', auteur: auteur || 'Un témoin',
        rue: C.rueProche(C.X[n], C.Y[n]), quartier: C.quartierProche(C.X[n], C.Y[n]),
        t: 0, statut: 'diffusion', journal: [], messages: [], code: String(1000 + Math.floor(Math.random() * 9000)),
        reseau: this.reseau, canal: RESEAUX[this.reseau].canal, choisis: [], secours: null, faits: {}, samu: false, valide: null, temps: {},
      };
      // Domicile : seuls les secouristes certifiés (niveau 2 et plus) sont sollicités.
      const nb = this.reseau === 'coupe' ? 3 : 4;
      a.choisis = this.secouristes.filter(s => s.dispo && (a.lieu === 'public' || s.niveau >= 2))
        .map(s => { const t = C.itineraire(s.n, n); return t && { s, trajet: t, duree: t.long / VIT[s.mode], etat: 'envoi' }; })
        .filter(Boolean).sort((p, q) => p.duree - q.duree).slice(0, nb);
      // Dans la démo, le secouriste piloté fait toujours partie des personnes alertées.
      if (this.joueur && !a.choisis.some(c => c.s.id === this.joueur)) {
        const s = this.trouve(this.joueur), t = s.dispo && C.itineraire(s.n, n);
        if (t) { a.choisis.pop(); a.choisis.push({ s, trajet: t, duree: t.long / VIT[s.mode], etat: 'envoi' }); }
      }
      this.alerte = a; this.note('sos', 'SOS confirmé par le témoin'); this.dis('alerte');
      return a;
    }
    note(cle, texte) { const a = this.alerte; a.temps[cle] = a.t; a.journal.push({ t: a.t, cle, texte }); }
    statut(s) { this.alerte.statut = s; this.dis('statut', s); }

    accepter(id) {
      const a = this.alerte; if (!a || a.statut !== 'diffusion') return;
      const c = a.choisis.find(c => c.s.id === id); if (!c || c.etat !== 'recu') return;
      c.etat = 'accepte'; a.secours = { ...c, d: 0, arrive: false };
      a.choisis.forEach(o => { if (o !== c && o.etat !== 'refuse') o.etat = 'libere'; });
      this.note('accepte', `${c.s.prenom} accepte et part ${c.s.modeTxt}`); this.statut('route');
    }
    refuser(id) {
      const a = this.alerte, c = a && a.choisis.find(c => c.s.id === id); if (!c || a.statut !== 'diffusion') return;
      c.etat = 'refuse'; this.note('refus', `${c.s.prenom} n’est pas disponible`); this.dis('statut', a.statut);
    }
    message(de, texte) { const a = this.alerte; if (!a) return; a.messages.push({ de, texte, t: a.t }); this.dis('message'); }
    verifier(code) {
      const a = this.alerte; if (!a || a.statut !== 'surplace') return false;
      if (code !== a.code) return false;
      this.note('soins', 'Code vérifié, premier geste'); this.statut('soins'); return true;
    }
    geste(i, v) { const a = this.alerte; if (!a) return; a.faits[i] = v === undefined ? !a.faits[i] : v; this.dis('geste'); }
    relais() { const a = this.alerte; if (!a || a.statut !== 'soins') return; a.samu = true; a.t = Math.max(a.t, SAMU); this.note('relais', 'Le SAMU prend le relais (délai moyen d’Accra)'); this.statut('validation'); }
    valider(ok) {
      const a = this.alerte; if (!a || a.statut !== 'validation') return;
      a.valide = ok; this.note('valide', ok ? 'Intervention validée par le témoin' : 'Intervention contestée, à examiner'); this.statut('cloturee');
    }
    annuler() { const a = this.alerte; if (!a) return; this.note('annule', 'Alerte annulée'); this.statut('annulee'); this.alerte = null; this.dis('fin'); }
    fermer() { this.alerte = null; this.dis('fin'); }

    reste() { const s = this.alerte && this.alerte.secours; return s ? Math.max(0, s.trajet.long - s.d) : 0; }
    eta() { const s = this.alerte && this.alerte.secours; return s ? this.reste() / VIT[s.s.mode] : 0; }
    position() { const s = this.alerte && this.alerte.secours; return s && C.surTrajet(s.trajet, s.d); }

    tic() {
      const m = performance.now(), dt = Math.min(1.5, (m - this.avant) / 1000); this.avant = m;
      const a = this.alerte; if (!a || this.pause || a.statut === 'cloturee') return;
      // Seul le trajet est accéléré : les moments où l'on lit et décide restent à vitesse réelle.
      const pas = dt * (a.statut === 'route' ? this.vitesse : 1); a.t += pas;
      if (a.statut === 'diffusion') {
        const delai = RESEAUX[a.reseau].delai;
        if (a.t >= delai && a.choisis.some(c => c.etat === 'envoi')) {
          a.choisis.forEach(c => { if (c.etat === 'envoi') c.etat = 'recu'; });
          this.note('recu', `${a.choisis.length} secouristes prévenus · ${a.canal}`); this.dis('recu');
        }
        const j = this.joueur && a.choisis.find(c => c.s.id === this.joueur);
        const attente = j && j.etat === 'recu' ? 60 : (j && j.etat === 'refuse' ? a.temps.refus + 4 : delai + 6);
        if (a.t > attente) {
          if (j && j.etat === 'recu') this.refuser(this.joueur);
          const c = a.choisis.find(c => c.etat === 'recu'); if (c) this.accepter(c.s.id);
        }
      } else if (a.statut === 'route') {
        const s = a.secours; s.d += pas * VIT[s.s.mode];
        if (s.d >= s.trajet.long) { s.d = s.trajet.long; this.note('arrive', `${s.s.prenom} est sur place`); this.statut('surplace'); }
      }
      this.dis('tic');
      this.simule(a);
    }
    // Joue le rôle des personnes absentes quand un seul téléphone est utilisé.
    simule(a) {
      const pilote = a.secours && a.secours.s.id === this.joueur, dep = k => a.t - (a.temps[k] === undefined ? Infinity : a.temps[k]);
      if (!pilote) {
        if (a.statut === 'surplace' && dep('arrive') > 7) this.verifier(a.code);
        if (a.statut === 'soins' && dep('soins') > 12) this.relais();
      }
      if (!this.temoinReel && a.statut === 'validation' && dep('relais') > 4) this.valider(true);
    }
  }
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const dist = d => d < 950 ? Math.round(d / 10) * 10 + ' m' : (d / 1000).toFixed(1).replace('.', ',') + ' km';
  window.Monde = Monde; Object.assign(window.Monde, { RESEAUX, TILENE, NIVEAUX, mmss, dist });
})();
