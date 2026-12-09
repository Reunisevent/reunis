/* =========================================================
   ballons.js — Réunis
   Données, tarifs et aperçus partagés par la boutique ballons
   (ballons.html) et la page sélection (favoris.html).

   👉 TOUS LES TARIFS SONT ICI : modifier BALLONS_PRIX suffit,
      le formulaire, la sélection et l'email suivent.
   ========================================================= */

var BALLONS_PRIX = {
  guirlande: { parMetre: 45, minM: 1, maxM: 15, pas: 0.5 },
  arche: {
    tailles: {
      s: { label: 'Petite',  sub: '1,8 m de haut · 1,5 m de large', prix: 190 },
      m: { label: 'Moyenne', sub: '2,2 m de haut · 2 m de large',   prix: 250 },
      l: { label: 'Grande',  sub: '2,6 m de haut · 2,4 m de large', prix: 320 }
    },
    formes: {
      ronde:  { label: 'Ronde',              sub: 'Arche en demi-cercle',          coef: 1 },
      carree: { label: 'Carrée',             sub: 'Cadre droit, très graphique',   coef: 1 },
      demi:   { label: 'Demi-arche',         sub: 'Asymétrique, effet organique',  coef: 0.6 }
    }
  },
  colonne: {
    hauteurs: {
      '120': { label: '1,2 m', sub: 'Idéale en bout de buffet', prix: 55 },
      '160': { label: '1,6 m', sub: 'Le grand classique',       prix: 70 },
      '200': { label: '2 m',   sub: 'Pour une entrée remarquée', prix: 85 }
    },
    sommets: {
      aucun:  { label: 'Sans',               prix: 0 },
      geant:  { label: 'Ballon géant 60 cm', prix: 12 },
      chiffre:{ label: 'Ballon chiffre',     prix: 20 }
    }
  },
  bouquet: {
    tailles: {
      '3':  { label: '3 ballons',  prix: 18 },
      '5':  { label: '5 ballons',  prix: 28 },
      '7':  { label: '7 ballons',  prix: 38 },
      '10': { label: '10 ballons', prix: 52 }
    },
    rubans: {
      beige:  { label: 'Ruban beige',  hex: '#D8C3A5' },
      tinsel: { label: 'Tinsel doré',  hex: '#C9A96E' },
      blanc:  { label: 'Ruban blanc',  hex: '#E6E1DC' }
    },
    confettis: 3
  },
  lettres: {
    tailles: {
      '40':  { label: '40 cm', sub: 'Sur tige, à poser',      prix: 8 },
      '86':  { label: '86 cm', sub: 'Gonflé à l\'hélium',     prix: 22 },
      '100': { label: '1 m',   sub: 'Hélium, effet XXL',      prix: 28 }
    },
    maxCaracteres: 12
  },
  options: {
    feuillage: { guirlande: 8, arche: 35, colonne: 10 },      // €/m pour la guirlande
    fleurs:    { guirlande: 12, arche: 45, colonne: 15 },     // €/m pour la guirlande
    geant: 14,       // € par ballon géant 90 cm
    message: 15      // € par ballon personnalisé (texte vinyle)
  },
  supplementChrome: 0.15   // +15 % si au moins une couleur chromée
};

var BALLONS_TYPES = {
  guirlande: { label: 'Guirlande',          sub: 'Organique, au mètre',       prixDes: 'dès 45 € / m' },
  arche:     { label: 'Arche',              sub: 'Sur structure, prête à poser', prixDes: 'dès 114 €' },
  colonne:   { label: 'Colonne',            sub: 'Sur socle lesté',           prixDes: 'dès 55 €' },
  bouquet:   { label: 'Bouquet hélium',     sub: 'Avec poids étoile',         prixDes: 'dès 18 €' },
  lettres:   { label: 'Chiffres & lettres', sub: 'Ballons aluminium géants',  prixDes: 'dès 8 € / caractère' }
};

// Couleurs latex
var BALLONS_COULEURS = [
  { k:'blanc',      nom:'Blanc',            hex:'#FFFFFF' },
  { k:'ivoire',     nom:'Ivoire',           hex:'#F6EEDC' },
  { k:'sable',      nom:'Sable',            hex:'#E3CDB0' },
  { k:'nude',       nom:'Nude',             hex:'#D9B8A3' },
  { k:'peche',      nom:'Pêche',            hex:'#F7B89A' },
  { k:'rose-poudre',nom:'Rose poudré',      hex:'#F4C9C9' },
  { k:'rose-blush', nom:'Rose blush',       hex:'#EBA7B4' },
  { k:'fuchsia',    nom:'Rose fuchsia',     hex:'#D65B80' },
  { k:'corail',     nom:'Corail',           hex:'#F86A6A' },
  { k:'terracotta', nom:'Terracotta',       hex:'#C8694A' },
  { k:'bordeaux',   nom:'Bordeaux',         hex:'#6E1E2E' },
  { k:'jaune',      nom:'Jaune pastel',     hex:'#F8E6A0' },
  { k:'moutarde',   nom:'Moutarde',         hex:'#D9A33B' },
  { k:'sauge',      nom:'Vert sauge',       hex:'#B5C4A5' },
  { k:'eucalyptus', nom:'Vert eucalyptus',  hex:'#7F9B87' },
  { k:'sapin',      nom:'Vert sapin',       hex:'#2F5940' },
  { k:'bleu-ciel',  nom:'Bleu ciel',        hex:'#BFDDEE' },
  { k:'bleu-marine',nom:'Bleu marine',      hex:'#1C3A5E' },
  { k:'lilas',      nom:'Lilas',            hex:'#C9B6DE' },
  { k:'lavande',    nom:'Lavande',          hex:'#C1C3E6' },
  { k:'chocolat',   nom:'Chocolat',         hex:'#6B4532' },
  { k:'noir',       nom:'Noir',             hex:'#1A1A1A' },
  { k:'transparent',nom:'Transparent',      hex:'#FFFFFF', clair:true },
  { k:'confettis',  nom:'Confettis dorés',  hex:'#FFFFFF', clair:true, confettis:true },
  { k:'or',         nom:'Or chromé',        hex:'#C9A96E', chrome:['#FFF6D9','#C9A96E','#8A6D3B'] },
  { k:'argent',     nom:'Argent chromé',    hex:'#C0C0C0', chrome:['#F5F5F5','#C0C0C0','#8A8A8A'] },
  { k:'rose-gold',  nom:'Rose gold chromé', hex:'#D8A39A', chrome:['#FBE3DC','#D8A39A','#9E6B62'] }
];

// Couleurs des ballons aluminium (chiffres & lettres)
var BALLONS_COULEURS_ALU = [
  { k:'or',        nom:'Doré',      hex:'#C9A96E', chrome:['#FFF6D9','#C9A96E','#8A6D3B'] },
  { k:'argent',    nom:'Argenté',   hex:'#C0C0C0', chrome:['#F5F5F5','#C0C0C0','#8A8A8A'] },
  { k:'rose-gold', nom:'Rose gold', hex:'#D8A39A', chrome:['#FBE3DC','#D8A39A','#9E6B62'] },
  { k:'rose',      nom:'Rose',      hex:'#EBA7B4', chrome:['#FCE4EA','#EBA7B4','#B9707F'] },
  { k:'blanc',     nom:'Blanc',     hex:'#FFFFFF', chrome:['#FFFFFF','#F2EFEC','#CFCAC4'] },
  { k:'noir',      nom:'Noir',      hex:'#1A1A1A', chrome:['#6B6B6B','#1A1A1A','#000000'] }
];

var BALLONS_MAX_COULEURS = 4;

/* ── Petits utilitaires ─────────────────────────────────── */
function ballonsEuro(n){
  n = Math.round((n || 0) * 100) / 100;
  var s = (n % 1 === 0) ? String(n) : n.toFixed(2).replace('.', ',');
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';
}
function ballonsMetres(n){ return String(n).replace('.', ',') + ' m'; }
function ballonsCouleur(k, alu){
  var liste = alu ? BALLONS_COULEURS_ALU : BALLONS_COULEURS;
  for(var i = 0; i < liste.length; i++) if(liste[i].k === k) return liste[i];
  return null;
}
function ballonsEsc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
}
// Fond CSS d'une pastille couleur
function ballonsSwatchCss(c){
  if(c.chrome) return 'radial-gradient(circle closest-side at 35% 30%,' + c.chrome[0] + ',' + c.chrome[1] + ' 60%,' + c.chrome[2] + ' 100%)';
  if(c.confettis) return 'radial-gradient(circle,#C9A96E 1.6px,transparent 2px) 0 0/8px 8px,radial-gradient(circle,#E8C77A 1.2px,transparent 1.6px) 4px 4px/8px 8px,rgba(255,255,255,.6)';
  if(c.clair) return 'linear-gradient(135deg,rgba(255,255,255,.95),rgba(230,230,235,.55))';
  return c.hex;
}
function ballonsNbCaracteres(t){ return String(t || '').replace(/\s/g, '').length; }

/* ── Options disponibles selon le type ─────────────────── */
function ballonsOptionsDispo(type){
  return {
    feuillage: type === 'guirlande' || type === 'arche' || type === 'colonne',
    fleurs:    type === 'guirlande' || type === 'arche' || type === 'colonne',
    geant:     type === 'guirlande' || type === 'arche',
    message:   type !== 'lettres',
    confettis: type === 'bouquet'
  };
}

/* ── État par défaut ───────────────────────────────────── */
function ballonsEtatVide(){
  return {
    type: '',
    longueur: 3,
    taille: 'm', forme: 'ronde',
    hauteur: '160', sommet: 'aucun',
    nb: '5', ruban: 'beige',
    texte: '', tailleLettre: '86', couleurAlu: 'or',
    couleurs: [], carteBlanche: false, couleurAutre: '',
    feuillage: false, fleurs: false, geant: 0, message: 0, messageTexte: '', confettis: false,
    lieu: 'Intérieur', support: '',
    qty: 1, notes: ''
  };
}

/* ── Calcul du prix (pour UNE pièce) ───────────────────── */
function ballonsCalcul(e){
  var P = BALLONS_PRIX, lignes = [], base = 0, dispo = ballonsOptionsDispo(e.type);
  if(!e.type) return { lignes: [], unitaire: 0 };

  if(e.type === 'guirlande'){
    base = P.guirlande.parMetre * e.longueur;
    lignes.push({ label: 'Guirlande ' + ballonsMetres(e.longueur) + ' × ' + ballonsEuro(P.guirlande.parMetre), montant: base });
  } else if(e.type === 'arche'){
    var t = P.arche.tailles[e.taille], f = P.arche.formes[e.forme];
    base = Math.round(t.prix * f.coef);
    lignes.push({ label: 'Arche ' + f.label.toLowerCase() + ' · ' + t.label.toLowerCase(), montant: base });
  } else if(e.type === 'colonne'){
    base = P.colonne.hauteurs[e.hauteur].prix;
    lignes.push({ label: 'Colonne ' + P.colonne.hauteurs[e.hauteur].label, montant: base });
  } else if(e.type === 'bouquet'){
    base = P.bouquet.tailles[e.nb].prix;
    lignes.push({ label: 'Bouquet de ' + P.bouquet.tailles[e.nb].label, montant: base });
  } else if(e.type === 'lettres'){
    var n = ballonsNbCaracteres(e.texte), tl = P.lettres.tailles[e.tailleLettre];
    base = n * tl.prix;
    lignes.push({ label: (n || 0) + ' caractère' + (n > 1 ? 's' : '') + ' · ' + tl.label + ' × ' + ballonsEuro(tl.prix), montant: base });
  }

  // Supplément chromé (ballons latex uniquement)
  if(e.type !== 'lettres' && !e.carteBlanche){
    var chrome = e.couleurs.some(function(k){ var c = ballonsCouleur(k); return c && c.chrome; });
    if(chrome){
      var sup = Math.round(base * P.supplementChrome * 100) / 100;
      lignes.push({ label: 'Supplément chromé (+' + Math.round(P.supplementChrome * 100) + ' %)', montant: sup });
    }
  }
  if(e.type === 'colonne' && e.sommet !== 'aucun'){
    lignes.push({ label: 'Sommet : ' + P.colonne.sommets[e.sommet].label.toLowerCase(), montant: P.colonne.sommets[e.sommet].prix });
  }
  ['feuillage', 'fleurs'].forEach(function(o){
    if(!dispo[o] || !e[o]) return;
    var pu = P.options[o][e.type];
    var lib = o === 'feuillage' ? 'Feuillage eucalyptus' : 'Fleurs séchées & pampas';
    if(e.type === 'guirlande') lignes.push({ label: lib + ' (' + ballonsMetres(e.longueur) + ')', montant: pu * e.longueur });
    else lignes.push({ label: lib, montant: pu });
  });
  if(dispo.geant && e.geant > 0) lignes.push({ label: e.geant + ' ballon' + (e.geant > 1 ? 's' : '') + ' géant' + (e.geant > 1 ? 's' : '') + ' 90 cm', montant: e.geant * P.options.geant });
  if(dispo.message && e.message > 0) lignes.push({ label: e.message + ' ballon' + (e.message > 1 ? 's' : '') + ' personnalisé' + (e.message > 1 ? 's' : ''), montant: e.message * P.options.message });
  if(dispo.confettis && e.confettis) lignes.push({ label: 'Ballons confettis', montant: P.bouquet.confettis });

  var unitaire = lignes.reduce(function(a, l){ return a + l.montant; }, 0);
  return { lignes: lignes, unitaire: Math.round(unitaire * 100) / 100 };
}

/* ── Titre et détails lisibles (sélection + email) ─────── */
function ballonsTitre(e){
  var P = BALLONS_PRIX;
  switch(e.type){
    case 'guirlande': return 'Guirlande de ballons — ' + ballonsMetres(e.longueur);
    case 'arche':     return 'Arche de ballons ' + P.arche.formes[e.forme].label.toLowerCase() + ' — ' + P.arche.tailles[e.taille].label.toLowerCase();
    case 'colonne':   return 'Colonne de ballons — ' + P.colonne.hauteurs[e.hauteur].label;
    case 'bouquet':   return 'Bouquet hélium — ' + P.bouquet.tailles[e.nb].label;
    case 'lettres':   return 'Ballons « ' + String(e.texte || '').trim().toUpperCase() + ' » — ' + P.lettres.tailles[e.tailleLettre].label;
  }
  return 'Création ballons';
}
function ballonsNomsCouleurs(e){
  if(e.type === 'lettres'){ var c = ballonsCouleur(e.couleurAlu, true); return c ? c.nom : ''; }
  if(e.carteBlanche) return 'Carte blanche à Réunis';
  return e.couleurs.map(function(k){ var c = ballonsCouleur(k); return c ? c.nom : k; }).join(', ');
}
function ballonsDetails(e){
  var P = BALLONS_PRIX, d = [], dispo = ballonsOptionsDispo(e.type);
  if(e.type === 'arche') d.push('Dimensions : ' + P.arche.tailles[e.taille].sub + ' (structure fournie, à restituer)');
  if(e.type === 'colonne' && e.sommet !== 'aucun') d.push('Sommet : ' + P.colonne.sommets[e.sommet].label);
  if(e.type === 'bouquet') d.push('Ruban : ' + P.bouquet.rubans[e.ruban].label + ' · poids étoile inclus');
  if(e.type === 'lettres') d.push(P.lettres.tailles[e.tailleLettre].sub);
  var coul = ballonsNomsCouleurs(e);
  if(coul) d.push('Couleurs : ' + coul);
  if(e.couleurAutre) d.push('Précision couleurs : ' + e.couleurAutre);
  var opts = [];
  if(dispo.feuillage && e.feuillage) opts.push('feuillage eucalyptus');
  if(dispo.fleurs && e.fleurs) opts.push('fleurs séchées & pampas');
  if(dispo.geant && e.geant > 0) opts.push(e.geant + ' ballon(s) géant(s) 90 cm');
  if(dispo.confettis && e.confettis) opts.push('ballons confettis');
  if(dispo.message && e.message > 0) opts.push(e.message + ' ballon(s) personnalisé(s)' + (e.messageTexte ? ' : « ' + e.messageTexte + ' »' : ''));
  if(opts.length) d.push('Options : ' + opts.join(', '));
  if(e.type === 'guirlande' && e.support) d.push('Installation : ' + e.support);
  if(e.lieu) d.push('Lieu : ' + e.lieu);
  if(e.notes) d.push('Précisions : ' + e.notes);
  return d;
}

/* ── Validation : renvoie la liste des manques ─────────── */
function ballonsManques(e){
  var m = [];
  if(!e.type){ m.push('Choisissez un type de création.'); return m; }
  if(e.type === 'lettres'){
    var n = ballonsNbCaracteres(e.texte);
    if(!n) m.push('Indiquez le chiffre ou le mot à écrire.');
    if(n > BALLONS_PRIX.lettres.maxCaracteres) m.push('Maximum ' + BALLONS_PRIX.lettres.maxCaracteres + ' caractères.');
  } else if(!e.carteBlanche && !e.couleurs.length){
    m.push('Choisissez au moins une couleur (ou laissez-nous carte blanche).');
  }
  if(ballonsOptionsDispo(e.type).message && e.message > 0 && !String(e.messageTexte || '').trim()){
    m.push('Indiquez le texte des ballons personnalisés.');
  }
  return m;
}

/* ── Aperçu SVG ─────────────────────────────────────────── */
function ballonsAleatoire(seed){
  var s = seed % 2147483647; if(s <= 0) s += 2147483646;
  return function(){ s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
}
function ballonsEchantillonner(points, n){
  var seg = [], tot = 0;
  for(var i = 1; i < points.length; i++){
    var dx = points[i][0] - points[i-1][0], dy = points[i][1] - points[i-1][1], l = Math.sqrt(dx*dx + dy*dy);
    seg.push(l); tot += l;
  }
  var res = [];
  for(var k = 0; k < n; k++){
    var cible = tot * (n === 1 ? .5 : k / (n - 1)), j = 0;
    while(j < seg.length - 1 && cible > seg[j]){ cible -= seg[j]; j++; }
    var t = seg[j] ? cible / seg[j] : 0;
    res.push([points[j][0] + (points[j+1][0] - points[j][0]) * t, points[j][1] + (points[j+1][1] - points[j][1]) * t]);
  }
  return res;
}
function ballonsApercuSVG(e, prefixe){
  prefixe = prefixe || 'bp';
  var W = 300, H = 210, defs = '', corps = '';
  var rnd = ballonsAleatoire(7 + (e.type || '').length * 31 + (e.couleurs || []).length * 7);

  // Palette utilisée
  var cles = (e.carteBlanche || !e.couleurs || !e.couleurs.length) ? ['blanc', 'sable', 'rose-poudre', 'or'] : e.couleurs;
  var cols = cles.map(function(k){ return ballonsCouleur(k); }).filter(Boolean);
  var dejaDef = {};
  function remplissage(c, alu){
    var id = prefixe + '-' + (alu ? 'a-' : '') + c.k;
    if(c.chrome){
      if(!dejaDef[id]){
        defs += '<radialGradient id="' + id + '" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="' + c.chrome[0] + '"/><stop offset=".6" stop-color="' + c.chrome[1] + '"/><stop offset="1" stop-color="' + c.chrome[2] + '"/></radialGradient>';
        dejaDef[id] = 1;
      }
      return 'url(#' + id + ')';
    }
    if(c.confettis){
      if(!dejaDef[id]){
        defs += '<pattern id="' + id + '" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="rgba(255,255,255,.55)"/><circle cx="2" cy="2" r="1.3" fill="#C9A96E"/><circle cx="5.5" cy="5" r="1" fill="#E8C77A"/></pattern>';
        dejaDef[id] = 1;
      }
      return 'url(#' + id + ')';
    }
    if(c.clair) return 'rgba(255,255,255,.55)';
    return c.hex;
  }
  function trait(c){ return (c.k === 'blanc' || c.clair || c.k === 'ivoire') ? ' stroke="#D9D2CC" stroke-width=".8"' : ''; }
  function ballon(x, y, r, c){
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + remplissage(c) + '"' + trait(c) + '/>'
      + '<circle cx="' + (x - r * .35).toFixed(1) + '" cy="' + (y - r * .38).toFixed(1) + '" r="' + (r * .22).toFixed(1) + '" fill="#fff" opacity=".35"/>';
  }
  function couleurAuHasard(){ return cols[Math.floor(rnd() * cols.length)]; }
  function feuilles(points){
    var s = '';
    points.forEach(function(p){
      var a = Math.floor(rnd() * 180);
      s += '<ellipse cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="9" ry="3.6" fill="' + (rnd() > .5 ? '#7F9B87' : '#9DB39F') + '" transform="rotate(' + a + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"/>';
    });
    return s;
  }
  function fleurs(points){
    var s = '';
    points.forEach(function(p){
      s += '<g transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + Math.floor(rnd() * 360) + ')">'
        + '<ellipse rx="3" ry="12" fill="#E9D8BF" opacity=".9"/><ellipse rx="2" ry="9" fill="#F3E7D3" transform="rotate(25)"/></g>';
    });
    return s;
  }
  // Disperse des ballons le long d'un tracé
  function grappe(chemin, n, rMin, rMax, ecart){
    var pts = ballonsEchantillonner(chemin, n), bulles = [];
    pts.forEach(function(p){
      bulles.push([p[0] + (rnd() - .5) * ecart, p[1] + (rnd() - .5) * ecart, rMin + rnd() * (rMax - rMin), couleurAuHasard()]);
      if(rnd() > .45) bulles.push([p[0] + (rnd() - .5) * ecart * 1.6, p[1] + (rnd() - .5) * ecart * 1.6, 3.5 + rnd() * 3, couleurAuHasard()]);
    });
    bulles.sort(function(a, b){ return b[2] - a[2]; });
    var deco = '';
    if(e.feuillage) deco += feuilles(ballonsEchantillonner(chemin, Math.round(n * .5)).map(function(p){ return [p[0] + (rnd() - .5) * ecart * 2.2, p[1] + (rnd() - .5) * ecart * 2.2]; }));
    if(e.fleurs) deco += fleurs(ballonsEchantillonner(chemin, Math.round(n * .3)).map(function(p){ return [p[0] + (rnd() - .5) * ecart * 2, p[1] + (rnd() - .5) * ecart * 2]; }));
    var s = deco;
    var geants = Math.min(e.geant || 0, 4);
    if(geants){
      ballonsEchantillonner(chemin, geants + 2).slice(1, -1).forEach(function(p){
        bulles.splice(Math.floor(bulles.length * .2), 0, [p[0] + (rnd() - .5) * 8, p[1] + (rnd() - .5) * 8, 24, couleurAuHasard()]);
      });
    }
    bulles.forEach(function(b){ s += ballon(b[0], b[1], b[2], b[3]); });
    return s;
  }

  if(e.type === 'guirlande' || !e.type){
    var ch = [], i;
    for(i = 0; i <= 30; i++){ var t = i / 30; ch.push([40 + t * 220, 105 + Math.sin(t * Math.PI * 2.2) * 28]); }
    corps = grappe(ch, 30, 8, 18, 18);
  } else if(e.type === 'arche'){
    var chA = [], a, R = e.taille === 's' ? 95 : (e.taille === 'm' ? 110 : 122);
    if(e.forme === 'carree'){
      var g = 150 - R * .9, d = 150 + R * .9, h = 192 - R * 1.35;
      chA = [[g, 192], [g, h], [d, h], [d, 192]];
      corps += '<polyline points="' + chA.map(function(p){ return p.join(','); }).join(' ') + '" fill="none" stroke="#CFC6C0" stroke-width="2"/>';
    } else {
      var fin = e.forme === 'demi' ? .38 : 1;
      for(i = 0; i <= 40; i++){ a = Math.PI - (i / 40) * Math.PI * fin; chA.push([150 + Math.cos(a) * R * .95, 194 - Math.sin(a) * R * 1.25]); }
      var arc = []; for(i = 0; i <= 40; i++){ a = Math.PI - (i / 40) * Math.PI; arc.push((150 + Math.cos(a) * R * .95).toFixed(1) + ',' + (194 - Math.sin(a) * R * 1.25).toFixed(1)); }
      corps += '<polyline points="' + arc.join(' ') + '" fill="none" stroke="#CFC6C0" stroke-width="2"/>';
    }
    corps += grappe(chA, e.forme === 'demi' ? 20 : 34, 7, 15, 16);
  } else if(e.type === 'colonne'){
    var niv = e.hauteur === '120' ? 7 : (e.hauteur === '160' ? 9 : 11), pas = 15, bas = 178, n2 = cols.length;
    corps += '<rect x="128" y="186" width="44" height="10" rx="2" fill="#E8E1DC"/><rect x="146" y="' + (bas - niv * pas) + '" width="8" height="' + (niv * pas + 8) + '" fill="#E8E1DC"/>';
    if(e.feuillage) corps += feuilles([[130, 182], [170, 182], [128, 176], [172, 176]]);
    if(e.fleurs) corps += fleurs([[132, 178], [168, 180]]);
    for(i = 0; i < niv; i++){
      var y = bas - i * pas;
      corps += ballon(138, y, 11, cols[(i) % n2]) + ballon(162, y, 11, cols[(i + 1) % n2]) + ballon(150, y + 3, 12, cols[(i + 2) % n2]);
    }
    var haut = bas - (niv - 1) * pas - 14;
    if(e.sommet === 'geant') corps += ballon(150, haut - 16, 20, cols[0]);
    if(e.sommet === 'chiffre') corps += '<text x="150" y="' + (haut + 2) + '" text-anchor="middle" font-family="Abril Fatface,serif" font-size="40" fill="' + remplissage(BALLONS_COULEURS_ALU[0], true) + '" stroke="#fff" stroke-width="1">1</text>';
  } else if(e.type === 'bouquet'){
    var nb = parseInt(e.nb, 10), ruban = BALLONS_PRIX.bouquet.rubans[e.ruban] || BALLONS_PRIX.bouquet.rubans.beige;
    var cibles = [];
    for(i = 0; i < nb; i++){
      var ang = -Math.PI / 2 + (i - (nb - 1) / 2) * (nb > 7 ? .2 : .28), rr = 82 + (i % 2) * 22;
      cibles.push([150 + Math.cos(ang) * rr * 1.25, 175 + Math.sin(ang) * rr]);
    }
    cibles.forEach(function(p){ corps += '<path d="M150 182 Q ' + ((p[0] + 150) / 2 + 6).toFixed(1) + ' ' + ((p[1] + 182) / 2).toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + (p[1] + 20).toFixed(1) + '" stroke="' + ruban.hex + '" stroke-width="' + (e.ruban === 'tinsel' ? 2 : 1.2) + '" fill="none"/>'; });
    var conf = ballonsCouleur('confettis');
    cibles.forEach(function(p, k){
      var c = (e.confettis && k % 3 === 1) ? conf : cols[k % cols.length];
      corps += '<ellipse cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="17" ry="20" fill="' + remplissage(c) + '"' + trait(c) + '/>'
        + '<path d="M' + (p[0] - 3).toFixed(1) + ' ' + (p[1] + 21).toFixed(1) + ' l3 -3 l3 3 z" fill="' + (c.chrome ? c.chrome[1] : c.hex) + '"/>'
        + '<ellipse cx="' + (p[0] - 6).toFixed(1) + '" cy="' + (p[1] - 8).toFixed(1) + '" rx="4" ry="6" fill="#fff" opacity=".35"/>';
    });
    corps += '<path d="M150 178 l3.5 7.2 7.9 1.1 -5.7 5.6 1.3 7.9 -7 -3.7 -7 3.7 1.3 -7.9 -5.7 -5.6 7.9 -1.1z" fill="#C9A96E"/>';
  } else if(e.type === 'lettres'){
    var txt = String(e.texte || '').trim().toUpperCase() || '25';
    var ca = ballonsCouleur(e.couleurAlu, true) || BALLONS_COULEURS_ALU[0];
    var idL = prefixe + '-lin-' + ca.k;
    defs += '<linearGradient id="' + idL + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + ca.chrome[0] + '"/><stop offset=".55" stop-color="' + ca.chrome[1] + '"/><stop offset="1" stop-color="' + ca.chrome[2] + '"/></linearGradient>';
    var fs = Math.min(150, 290 / Math.max(1, txt.length) * 1.45);
    if(e.tailleLettre === '40') fs *= .7;
    corps += '<text x="150" y="' + (110 + fs * .36).toFixed(1) + '" text-anchor="middle" font-family="Abril Fatface,serif" font-size="' + fs.toFixed(1) + '" fill="url(#' + idL + ')" stroke="' + (ca.k === 'blanc' ? '#D9D2CC' : '#fff') + '" stroke-width="1.5" letter-spacing="2">' + ballonsEsc(txt) + '</text>';
  }
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aperçu de la création"><defs>' + defs + '</defs>' + corps + '</svg>';
}

/* ── Sélection (localStorage partagé avec tout le site) ── */
function ballonsLireSelection(){
  try { return JSON.parse(localStorage.getItem('reunis_favoris') || '[]'); } catch(err){ return []; }
}
function ballonsEcrireSelection(favs){
  localStorage.setItem('reunis_favoris', JSON.stringify(favs));
}
// Construit l'article tel qu'il est stocké dans la sélection
function ballonsVersArticle(e, uid){
  var calc = ballonsCalcul(e), titre = ballonsTitre(e);
  var copie = JSON.parse(JSON.stringify(e));
  return {
    uid: uid || ('ballon-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
    type: 'ballon',
    name: titre, nom: titre,
    categorie: 'Ballons sur-mesure',
    prix: calc.unitaire,
    qty: Math.max(1, parseInt(e.qty, 10) || 1),
    qtite_en_ligne: 99,
    personnalisable: 'Non',
    photo: '',
    details: ballonsDetails(e),
    ballon: copie
  };
}
