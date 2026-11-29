// Code partagé par l'accueil et par chaque leçon : profil courant et notes.
// Tout est enregistré dans le navigateur de l'appareil (localStorage).
(function () {
  const CLE = 'cours6e';
  const PROFILS = { alexandre: 'Alexandre', devan: 'Dévan', parent: 'Parent' };
  const estLecon = document.currentScript && document.currentScript.dataset.lecon !== undefined;

  function lire() {
    try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; }
  }
  function ecrire(d) {
    try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) { /* navigation privée */ }
  }

  // Identifiant d'une leçon = "dossier-matiere/fichier.html"
  function idLeconCourante() {
    const seg = location.pathname.split('/').filter(Boolean).map(decodeURIComponent);
    return seg.slice(-2).join('/');
  }

  const api = {
    PROFILS,
    profil() { return lire().profil || null; },
    choisirProfil(p) { const d = lire(); d.profil = p; ecrire(d); },
    scores(profil) { return (lire().scores || {})[profil] || {}; },
    // À appeler à la fin d'un QCM : Cours6e.enregistrerScore(17, 20)
    enregistrerScore(note, sur, idLecon) {
      const d = lire();
      const profil = d.profil || 'alexandre';
      const id = idLecon || idLeconCourante();
      d.scores = d.scores || {};
      d.scores[profil] = d.scores[profil] || {};
      const s = d.scores[profil][id] || { essais: 0, meilleur: 0, sur };
      s.essais += 1;
      s.dernier = note;
      if (note / sur >= s.meilleur / s.sur) { s.meilleur = note; }
      s.sur = sur;
      s.date = new Date().toISOString();
      d.scores[profil][id] = s;
      ecrire(d);
    },
    // Fixe directement une progression (ex. 5 séances faites sur 16).
    definirScore(idLecon, note, sur) {
      const d = lire();
      const profil = d.profil || 'alexandre';
      d.scores = d.scores || {};
      d.scores[profil] = d.scores[profil] || {};
      d.scores[profil][idLecon] = { essais: note, meilleur: note, dernier: note, sur, date: new Date().toISOString() };
      ecrire(d);
    },
    effacerScores(profil) {
      const d = lire();
      if (d.scores) { delete d.scores[profil]; }
      if (d.donnees) { delete d.donnees[profil]; }
      ecrire(d);
    },
    // Données libres d'un module (ex. le parcours de maths), rangées par profil.
    donnees(cle, profil) {
      const d = lire();
      return ((d.donnees || {})[profil || d.profil || 'alexandre'] || {})[cle] || null;
    },
    sauver(cle, valeur) {
      const d = lire();
      const profil = d.profil || 'alexandre';
      d.donnees = d.donnees || {};
      d.donnees[profil] = d.donnees[profil] || {};
      d.donnees[profil][cle] = valeur;
      ecrire(d);
    },
  };
  window.Cours6e = api;

  // Dans une leçon : barre de retour vers la matière.
  if (estLecon) {
    // Leçon de 3e : rangée dans docs/3e/<matiere>/, donc un niveau plus bas et un id de matière préfixé.
    const seg = location.pathname.split('/').filter(Boolean).map(decodeURIComponent);
    const en3e = seg[seg.length - 3] === '3e';
    const matiere = (en3e ? '3e-' : '') + idLeconCourante().split('/')[0];
    const style = document.createElement('style');
    style.textContent =
      '.c6-barre{display:flex;justify-content:space-between;align-items:center;gap:12px;' +
      'background:#0f2c4a;color:#fff;padding:10px max(16px,calc((100% - 900px)/2));font:16px system-ui}' +
      '.c6-barre a{color:#fff;text-decoration:none;font-weight:600;padding:8px 0}' +
      '@media print{.c6-barre{display:none}}';
    const barre = document.createElement('div');
    barre.className = 'c6-barre';
    const lien = document.createElement('a');
    lien.href = (en3e ? '../../' : '../') + 'index.html#/matiere/' + matiere;
    lien.textContent = '← Retour aux leçons';
    const qui = document.createElement('span');
    qui.textContent = '👤 ' + (PROFILS[api.profil()] || PROFILS.alexandre);
    barre.append(lien, qui);
    document.head.append(style);
    document.body.prepend(barre);
  }
})();
