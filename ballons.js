/* =========================================================
   ballons.js — Réunis · Boutique ballons
   Données, tarifs, calculs et aperçus animés, partagés par
   ballons.html (configurateur) et favoris.html (sélection).

   👉 TOUS LES TARIFS SONT DANS BALLONS_PRIX : les modifier
      suffit, la page, la sélection et l'email suivent.
   ========================================================= */

var BALLONS_PRIX = {
  guirlande: {
    tailles: {
      '2':   { label: '2 m',   prix: 160, mylarsMax: 2 },
      '2.5': { label: '2,5 m', prix: 200, mylarsMax: 3 },
      '3.5': { label: '3,5 m', prix: 290, mylarsMax: 4 },
      'plus':{ label: 'Sur-mesure', parMetre: 80, min: 4, max: 15, pas: 0.5 }
    },
    perso: 40,          // palette personnalisée
    persoSurMesure: 50, // palette personnalisée sur une guirlande sur-mesure
    persoMax: 6,
    mylar: 12
  },
  colonne: { prix: 110, perso: 30, persoMax: 4, chiffresMax: 2, qtyMax: 10 },
  jumbo:   { premier: 75, suivant: 65, vinyleSpecial: 8, caracteresMax: 24, qtyMax: 10 },
  bouquet: {
    tailles: {
      mini:      { label: 'Mini',      sub: '5 ballons',            latex: 5,  mylars: 0, prix: 30 },
      classique: { label: 'Classique', sub: '8 ballons + 1 mylar',  latex: 8,  mylars: 1, prix: 48 },
      grand:     { label: 'Grand',     sub: '12 ballons + 2 mylars', latex: 12, mylars: 2, prix: 65 }
    },
    couleursMax: 8, mylar: 12, mylarsMax: 6, latex: 3, latexMax: 12
  }
};

var BALLONS_INFO = 'Retrait à Épuisay (41) ou Épieds-en-Beauce (45) · Livraison sur devis';

var BALLONS_PRODUITS = {
  guirlande: {
    nom: 'Guirlande organique',
    court: 'Une vague de ballons de toutes tailles, de 2 à 3,5 m et plus',
    long: 'La pièce maîtresse de votre décor. Choisissez la longueur, l\'une de nos palettes ou vos propres couleurs, puis ajoutez si vous le souhaitez des ballons aluminium.',
    des: 160
  },
  colonne: {
    nom: 'Colonne couronnée',
    court: 'Une colonne de ballons sur socle, coiffée d\'un ballon aluminium',
    long: 'Idéale pour annoncer un âge ou encadrer une entrée. Choisissez votre palette et la couronne de votre choix : chiffre, lettre, cœur, étoile…',
    des: 110
  },
  jumbo: {
    nom: 'Ballon géant',
    court: 'Un ballon de 90 cm à l\'hélium, avec votre message',
    long: 'Un ballon XXL gonflé à l\'hélium, personnalisé avec votre texte en lettrage vinyle et orné d\'un pompon assorti.',
    des: 75
  },
  bouquet: {
    nom: 'Bouquet hélium',
    court: 'Une grappe de ballons sur rubans, de 5 à 12 ballons',
    long: 'Des ballons latex et aluminium dans les couleurs de votre choix, avec rubans et poids assortis.',
    des: 30
  }
};

/* ── Couleurs latex ─────────────────────────────────────── */
var BALLONS_COULEURS = [
  { k:'blanc',        nom:'Blanc',          hex:'#FFFFFF' },
  { k:'nacre',        nom:'Nacré',          hex:'#F1ECE6' },
  { k:'transparent',  nom:'Transparent',    hex:'#FFFFFF', clair:true },
  { k:'sable',        nom:'Sable',          hex:'#D9BFA6' },
  { k:'caramel',      nom:'Caramel',        hex:'#C08A55' },
  { k:'chocolat',     nom:'Chocolat',       hex:'#7A4B2C' },
  { k:'noir',         nom:'Noir',           hex:'#232323' },
  { k:'rose-dragee',  nom:'Rose dragée',    hex:'#F6D3DC' },
  { k:'peche',        nom:'Pêche',          hex:'#F4A587' },
  { k:'fuchsia',      nom:'Fuchsia',        hex:'#E2559A' },
  { k:'rouge',        nom:'Rouge',          hex:'#E0262E' },
  { k:'bordeaux',     nom:'Bordeaux',       hex:'#86191F' },
  { k:'orange',       nom:'Orange',         hex:'#EC5F22' },
  { k:'jaune-pastel', nom:'Jaune pastel',   hex:'#F6EC97' },
  { k:'jaune',        nom:'Jaune',          hex:'#F4C51A' },
  { k:'vert-anis',    nom:'Vert anis',      hex:'#7EBB3D' },
  { k:'vert-sauge',   nom:'Vert sauge',     hex:'#B9D5AF' },
  { k:'vert',         nom:'Vert',           hex:'#2FA565' },
  { k:'vert-sapin',   nom:'Vert sapin',     hex:'#1E5E3A' },
  { k:'bleu-pastel',  nom:'Bleu pastel',    hex:'#AED6EC' },
  { k:'bleu-ciel',    nom:'Bleu ciel',      hex:'#8CC6EE' },
  { k:'turquoise',    nom:'Turquoise',      hex:'#5FC7C3' },
  { k:'bleu-gris',    nom:'Bleu gris',      hex:'#8AA8C3' },
  { k:'bleu',         nom:'Bleu',           hex:'#2E8BD4' },
  { k:'violet',       nom:'Violet',         hex:'#5A2C8E' },
  { k:'or',           nom:'Or',             hex:'#C9A04A', metal:true },
  { k:'argent',       nom:'Argent',         hex:'#BFC3C7', metal:true },
  { k:'rose-gold',    nom:'Rose gold',      hex:'#D7957F', metal:true }
];

var BALLONS_PALETTES = {
  guirlande: [
    { k:'coucher', nom:'Coucher de soleil', c:['fuchsia','rose-dragee','peche','orange'] },
    { k:'douceur', nom:'Douceur naturelle', c:['sable','caramel','blanc','or'] },
    { k:'mer',     nom:'Bord de mer',       c:['bleu-gris','bleu-ciel','vert-sauge','blanc'] },
    { k:'dragee',  nom:'Dragée',            c:['rose-dragee','blanc','nacre','or'] },
    { k:'jardin',  nom:'Jardin d\'été',     c:['vert-sauge','vert-sapin','blanc','nacre'] }
  ],
  colonne: [
    { k:'rose',      nom:'Fête en rose', c:['fuchsia','rose-dragee','violet','or'] },
    { k:'bleu',      nom:'Bleu layette', c:['bleu-ciel','bleu-gris','argent','blanc'] },
    { k:'confettis', nom:'Confettis',    c:['jaune','vert','violet','bleu'] },
    { k:'chic',      nom:'Noir & or',    c:['noir','blanc','or'] }
  ]
};

/* ── Ballons aluminium (« mylars ») ─────────────────────── */
var BALLONS_FOIL = {
  or:     { nom:'Or',     hex:'#D4AF37' },
  argent: { nom:'Argent', hex:'#C5CACF' },
  creme:  { nom:'Crème',  hex:'#EFE2C4' },
  rose:   { nom:'Rose',   hex:'#EC8DBD' },
  rouge:  { nom:'Rouge',  hex:'#E0393C' },
  vert:   { nom:'Vert',   hex:'#36A96A' },
  bleu:   { nom:'Bleu',   hex:'#1C86D6' },
  violet: { nom:'Violet', hex:'#7B4BC6' },
  noir:   { nom:'Noir',   hex:'#2A2A2A' }
};
var BALLONS_FOIL_TEXTE = ['or','argent','creme','rose','bleu'];
var BALLONS_FOIL_FORME = ['rose','rouge','or','vert','bleu','violet','argent','noir'];

var BALLONS_MYLARS = [
  { k:'chiffre',  nom:'Chiffre (0–9)',        taille:'80 cm', dessin:'texte',  couleurs:BALLONS_FOIL_TEXTE, saisie:'chiffre' },
  { k:'lettre',   nom:'Lettre (A–Z)',         taille:'80 cm', dessin:'texte',  couleurs:BALLONS_FOIL_TEXTE, saisie:'lettre' },
  { k:'coeur',    nom:'Cœur',                 taille:'45 cm', dessin:'coeur',  couleurs:BALLONS_FOIL_FORME },
  { k:'etoile',   nom:'Étoile',               taille:'45 cm', dessin:'etoile', couleurs:BALLONS_FOIL_FORME },
  { k:'bulle',    nom:'Bulle confettis',      taille:'40 cm', dessin:'bulle' },
  { k:'anniv',    nom:'Joyeux anniversaire',  taille:'90 cm', dessin:'rond', fond:['#F7C948','#E2559A','#2E8BD4'], texte:'Joyeux\nanniversaire' },
  { k:'champagne',nom:'Champagne',            taille:'100 cm', dessin:'emoji', emoji:'🍾' },
  { k:'bague',    nom:'Bague de fiançailles', taille:'65 cm', dessin:'emoji', emoji:'💍' },
  { k:'disco',    nom:'Boule disco',          taille:'80 cm', dessin:'disco' },
  { k:'cactus',   nom:'Cactus',               taille:'70 cm', dessin:'emoji', emoji:'🌵' },
  { k:'foot',     nom:'Ballon de foot',       taille:'45 cm', dessin:'emoji', emoji:'⚽' },
  { k:'basket',   nom:'Ballon de basket',     taille:'45 cm', dessin:'emoji', emoji:'🏀' },
  { k:'rugby',    nom:'Ballon de rugby',      taille:'45 cm', dessin:'emoji', emoji:'🏉' },
  { k:'ourson',   nom:'Ourson',               taille:'90 cm', dessin:'emoji', emoji:'🧸' },
  { k:'garcon',   nom:'C\'est un garçon',     taille:'45 cm', dessin:'rond', fond:['#9FD3F5','#1C86D6','#1C86D6'], texte:'C\'est un\ngarçon' },
  { k:'fille',    nom:'C\'est une fille',     taille:'45 cm', dessin:'rond', fond:['#FBC4DE','#E2559A','#E2559A'], texte:'C\'est une\nfille' },
  { k:'bravo',    nom:'Félicitations',        taille:'45 cm', dessin:'rond', fond:['#FFF1C2','#D4AF37','#B8912B'], texte:'Félici-\ntations !' },
  { k:'perso',    nom:'Mylar personnalisé',   taille:'Sur demande', dessin:'perso', saisie:'perso' }
];

/* ── Utilitaires ────────────────────────────────────────── */
function ballonsEuro(n){
  n = Math.round((n || 0) * 100) / 100;
  var s = (n % 1 === 0) ? String(n) : n.toFixed(2).replace('.', ',');
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';
}
function ballonsMetres(n){ return String(n).replace('.', ',') + ' m'; }
function ballonsEsc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
    return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
  });
}
function ballonsCouleur(k){
  for(var i = 0; i < BALLONS_COULEURS.length; i++) if(BALLONS_COULEURS[i].k === k) return BALLONS_COULEURS[i];
  return null;
}
function ballonsMylar(k){
  for(var i = 0; i < BALLONS_MYLARS.length; i++) if(BALLONS_MYLARS[i].k === k) return BALLONS_MYLARS[i];
  return null;
}
function ballonsPalette(produit, k){
  var l = BALLONS_PALETTES[produit] || [];
  for(var i = 0; i < l.length; i++) if(l[i].k === k) return l[i];
  return null;
}
function ballonsMelange(hex, cible, t){
  function rgb(h){ h = h.replace('#',''); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; }
  var a = rgb(hex), b = rgb(cible);
  return 'rgb(' + a.map(function(v, i){ return Math.round(v + (b[i] - v) * t); }).join(',') + ')';
}
function ballonsClair(h, t){ return ballonsMelange(h, '#FFFFFF', t); }
function ballonsFonce(h, t){ return ballonsMelange(h, '#000000', t); }
// Pastille CSS (effet ballon 3D)
function ballonsSwatchCss(c){
  if(c.clair) return 'radial-gradient(circle at 35% 30%,#fff 0,rgba(255,255,255,.9) 25%,rgba(228,226,232,.75) 70%,rgba(200,198,210,.8) 100%)';
  var a = c.metal ? 0.75 : 0.55, b = c.metal ? 0.4 : 0.25;
  return 'radial-gradient(circle at 35% 30%,' + ballonsClair(c.hex, a) + ' 0,' + c.hex + ' 45%,' + ballonsFonce(c.hex, b) + ' 100%)';
}
function ballonsFoilCss(k){
  var h = (BALLONS_FOIL[k] || BALLONS_FOIL.or).hex;
  return 'linear-gradient(135deg,' + ballonsClair(h, .55) + ',' + h + ' 55%,' + ballonsFonce(h, .25) + ')';
}
function ballonsNomsCouleurs(liste){
  return liste.map(function(k){ var c = ballonsCouleur(k); return c ? c.nom : k; }).join(', ');
}
function ballonsAleatoire(seed){
  var s = seed % 2147483647; if(s <= 0) s += 2147483646;
  return function(){ s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
}

/* ── État par défaut d'un produit ───────────────────────── */
function ballonsEtat(produit){
  var e = { produit: produit || '', mylars: [], qty: 1 };
  if(produit === 'guirlande'){ e.taille = '2.5'; e.longueur = 4; e.modeCouleur = 'palette'; e.palette = 'coucher'; e.couleurs = []; }
  if(produit === 'colonne'){ e.modeCouleur = 'palette'; e.palette = 'rose'; e.couleurs = []; e.couronne = { k:'chiffre', couleur:'or', texte:'1' }; }
  if(produit === 'jumbo'){ e.couleurBallon = 'fuchsia'; e.texte = ''; e.lettrage = 'serif'; e.vinyle = 'blanc'; }
  if(produit === 'bouquet'){ e.taille = 'classique'; e.couleurs = ['blanc','rose-dragee','or']; e.latexPlus = 0; }
  return e;
}
// Couleurs effectives (palette ou personnalisées)
function ballonsCouleursActives(e){
  if((e.produit === 'guirlande' || e.produit === 'colonne') && e.modeCouleur === 'palette'){
    var p = ballonsPalette(e.produit, e.palette); return p ? p.c : [];
  }
  return e.couleurs || [];
}
// Nombre de « places » mylars occupées (un chiffre = une place par caractère)
function ballonsPlacesMylar(m){
  var d = ballonsMylar(m.k);
  if(d && d.saisie && d.saisie !== 'perso') return String(m.texte || '').replace(/\s/g, '').length;
  return m.n || 1;
}
function ballonsNbMylars(e){
  return (e.mylars || []).reduce(function(a, m){ return a + ballonsPlacesMylar(m); }, 0);
}
function ballonsMylarsMax(e){
  if(e.produit === 'guirlande'){
    var t = BALLONS_PRIX.guirlande.tailles;
    if(e.taille === 'plus') return 4 + Math.floor(Math.max(0, e.longueur - 3.5));
    return t[e.taille].mylarsMax;
  }
  if(e.produit === 'bouquet') return BALLONS_PRIX.bouquet.mylarsMax;
  return 0;
}
function ballonsLibelleMylar(m){
  var d = ballonsMylar(m.k); if(!d) return '';
  if(d.saisie === 'chiffre') return 'Chiffre « ' + m.texte + ' »';
  if(d.saisie === 'lettre') return 'Lettres « ' + String(m.texte).toUpperCase() + ' »';
  if(d.saisie === 'perso') return 'Mylar personnalisé';
  return d.nom;
}
function ballonsSousLibelleMylar(m){
  var d = ballonsMylar(m.k); if(!d) return '';
  if(d.saisie === 'perso') return m.texte ? '« ' + m.texte + ' »' : 'Sur demande';
  if(d.couleurs) return (BALLONS_FOIL[m.couleur] || {}).nom || '';
  return 'Motif imprimé';
}
function ballonsDescMylars(liste){
  return liste.map(function(m){
    var d = ballonsMylar(m.k), n = m.n || 1, coul = d && d.couleurs ? ' ' + ((BALLONS_FOIL[m.couleur] || {}).nom || '').toLowerCase() : '';
    if(!d) return '';
    if(d.saisie === 'chiffre' || d.saisie === 'lettre') return (d.saisie === 'chiffre' ? 'chiffre' : 'lettres') + ' « ' + String(m.texte).toUpperCase() + ' »' + coul;
    if(d.saisie === 'perso') return 'mylar personnalisé' + (m.texte ? ' (« ' + m.texte + ' »)' : '');
    return (n > 1 ? n + ' × ' : '') + d.nom.toLowerCase() + (d.couleurs ? coul : '');
  }).join(', ');
}

/* ── Calcul du prix ─────────────────────────────────────── */
function ballonsCalcul(e){
  var P = BALLONS_PRIX, l = [];
  if(e.produit === 'guirlande'){
    var t = P.guirlande.tailles[e.taille];
    if(e.taille === 'plus') l.push({ label: 'Guirlande ' + ballonsMetres(e.longueur), montant: Math.round(t.parMetre * e.longueur) });
    else l.push({ label: 'Guirlande ' + t.label, montant: t.prix });
    if(e.modeCouleur === 'perso') l.push({ label: 'Palette personnalisée', montant: e.taille === 'plus' ? P.guirlande.persoSurMesure : P.guirlande.perso });
    var nm = ballonsNbMylars(e);
    if(nm) l.push({ label: 'Mylars × ' + nm, montant: nm * P.guirlande.mylar });
  } else if(e.produit === 'colonne'){
    l.push({ label: 'Colonne couronnée × ' + e.qty, montant: P.colonne.prix * e.qty });
    if(e.modeCouleur === 'perso') l.push({ label: 'Palette personnalisée × ' + e.qty, montant: P.colonne.perso * e.qty });
  } else if(e.produit === 'jumbo'){
    l.push({ label: 'Ballon géant', montant: P.jumbo.premier });
    if(e.qty > 1) l.push({ label: 'Ballon géant supplémentaire × ' + (e.qty - 1), montant: P.jumbo.suivant * (e.qty - 1) });
    if(ballonsVinyle(e.vinyle).special) l.push({ label: 'Vinyle spécial × ' + e.qty, montant: P.jumbo.vinyleSpecial * e.qty });
  } else if(e.produit === 'bouquet'){
    var b = P.bouquet.tailles[e.taille];
    l.push({ label: 'Bouquet ' + b.label.toLowerCase(), montant: b.prix });
    var sup = Math.max(0, ballonsNbMylars(e) - b.mylars);
    if(sup) l.push({ label: 'Mylars supplémentaires × ' + sup, montant: sup * P.bouquet.mylar });
    if(e.latexPlus) l.push({ label: 'Ballons latex supplémentaires × ' + e.latexPlus, montant: e.latexPlus * P.bouquet.latex });
  }
  var total = l.reduce(function(a, x){ return a + x.montant; }, 0);
  return { lignes: l, total: Math.round(total * 100) / 100 };
}

/* ── Jumbo : lettrages et vinyles ───────────────────────── */
var BALLONS_LETTRAGES = {
  script: { nom:'Script',  font:"'Dancing Script',cursive", poids:700 },
  serif:  { nom:'Serif',   font:"'Playfair Display',serif", poids:600 },
  sans:   { nom:'Bâton',   font:"'Montserrat',sans-serif",  poids:600 }
};
var BALLONS_VINYLES = [
  { k:'blanc',         nom:'Blanc',             hex:'#FFFFFF' },
  { k:'noir',          nom:'Noir',              hex:'#1E1E1E' },
  { k:'dore',          nom:'Doré',              hex:'#C9A04A' },
  { k:'or-metal',      nom:'Or métallisé',      hex:'#D4AF37', special:true, metal:true },
  { k:'argent-metal',  nom:'Argent métallisé',  hex:'#C5CACF', special:true, metal:true },
  { k:'or-paillettes', nom:'Paillettes or',     hex:'#D4AF37', special:true, paillettes:true },
  { k:'argent-paillettes', nom:'Paillettes argent', hex:'#D5D8DC', special:true, paillettes:true }
];
function ballonsVinyle(k){
  for(var i = 0; i < BALLONS_VINYLES.length; i++) if(BALLONS_VINYLES[i].k === k) return BALLONS_VINYLES[i];
  return BALLONS_VINYLES[0];
}

/* ── Validation : ce qui manque encore ──────────────────── */
function ballonsManque(e){
  if(e.produit === 'guirlande' && e.modeCouleur === 'perso' && !e.couleurs.length) return 'Choisissez au moins une couleur.';
  if(e.produit === 'colonne'){
    if(e.modeCouleur === 'perso' && !e.couleurs.length) return 'Choisissez au moins une couleur.';
    var d = e.couronne && ballonsMylar(e.couronne.k);
    if(!d) return 'Choisissez la couronne de votre colonne.';
    if(d.saisie && d.saisie !== 'perso' && !String(e.couronne.texte || '').trim()) return d.saisie === 'chiffre' ? 'Indiquez le chiffre de la couronne.' : 'Indiquez la lettre de la couronne.';
    if(d.saisie === 'perso' && !String(e.couronne.texte || '').trim()) return 'Décrivez votre mylar personnalisé.';
  }
  if(e.produit === 'jumbo' && !String(e.texte || '').trim()) return 'Écrivez votre texte.';
  if(e.produit === 'bouquet'){
    if(!e.couleurs.length) return 'Choisissez au moins une couleur.';
    var manque = BALLONS_PRIX.bouquet.tailles[e.taille].mylars - ballonsNbMylars(e);
    if(manque > 0) return 'Choisissez encore ' + manque + ' mylar' + (manque > 1 ? 's' : '') + ' inclus.';
  }
  return '';
}

/* ── Titre, légende et détails ──────────────────────────── */
function ballonsTitre(e){
  var P = BALLONS_PRIX;
  if(e.produit === 'guirlande') return 'Guirlande organique — ' + (e.taille === 'plus' ? ballonsMetres(e.longueur) : P.guirlande.tailles[e.taille].label);
  if(e.produit === 'colonne'){
    var c = e.couronne || {}, d = ballonsMylar(c.k), lib = d ? (d.saisie === 'chiffre' || d.saisie === 'lettre' ? '« ' + String(c.texte || '').toUpperCase() + ' »' : d.nom.toLowerCase()) : '';
    return (e.qty > 1 ? e.qty + ' colonnes couronnées' : 'Colonne couronnée') + (lib ? ' ' + lib : '');
  }
  if(e.produit === 'jumbo') return (e.qty > 1 ? e.qty + ' ballons géants' : 'Ballon géant') + (e.texte ? ' « ' + String(e.texte).replace(/\n/g, ' ') + ' »' : '');
  if(e.produit === 'bouquet') return 'Bouquet hélium ' + P.bouquet.tailles[e.taille].label.toLowerCase();
  return 'Création ballons';
}
function ballonsLegendeCouleurs(e){
  if(e.modeCouleur === 'palette'){ var p = ballonsPalette(e.produit, e.palette); return 'Palette ' + (p ? p.nom : '') + '.'; }
  return e.couleurs.length ? 'Couleurs : ' + ballonsNomsCouleurs(e.couleurs) + '.' : '';
}
function ballonsLegende(e){
  var P = BALLONS_PRIX, s = [];
  if(e.produit === 'guirlande'){
    s.push('Guirlande organique, ' + (e.taille === 'plus' ? ballonsMetres(e.longueur) : P.guirlande.tailles[e.taille].label) + '.');
    s.push(ballonsLegendeCouleurs(e));
    if(e.mylars.length) s.push('Mylars : ' + ballonsDescMylars(e.mylars) + '.');
  } else if(e.produit === 'colonne'){
    s.push((e.qty > 1 ? e.qty + ' colonnes couronnées.' : 'Colonne couronnée.'));
    s.push(ballonsLegendeCouleurs(e));
    if(e.couronne && ballonsMylar(e.couronne.k)) s.push('Couronne : ' + ballonsDescMylars([e.couronne]) + '.');
  } else if(e.produit === 'jumbo'){
    var c = ballonsCouleur(e.couleurBallon), v = ballonsVinyle(e.vinyle);
    s.push((e.qty > 1 ? e.qty + ' ballons géants' : 'Ballon géant') + ' ' + (c ? c.nom.toLowerCase() : '') + ', 90 cm.');
    if(e.texte) s.push('« ' + String(e.texte).replace(/\n/g, ' / ') + ' » en lettrage ' + BALLONS_LETTRAGES[e.lettrage].nom.toLowerCase() + ', vinyle ' + v.nom.toLowerCase() + '.');
    s.push('Pompon assorti.');
  } else if(e.produit === 'bouquet'){
    var b = P.bouquet.tailles[e.taille];
    s.push('Bouquet ' + b.label.toLowerCase() + '. ' + (b.latex + (e.latexPlus || 0)) + ' ballons latex.');
    if(e.couleurs.length) s.push('Couleurs : ' + ballonsNomsCouleurs(e.couleurs) + '.');
    if(e.mylars.length) s.push('Mylars : ' + ballonsDescMylars(e.mylars) + '.');
  }
  return s.filter(Boolean).join(' ');
}
function ballonsDetails(e){
  var d = [];
  if(e.produit === 'guirlande' || e.produit === 'colonne'){
    var cols = ballonsCouleursActives(e);
    d.push(e.modeCouleur === 'palette' ? 'Palette ' + (ballonsPalette(e.produit, e.palette) || {}).nom + ' (' + ballonsNomsCouleurs(cols) + ')' : 'Couleurs personnalisées : ' + ballonsNomsCouleurs(cols));
  }
  if(e.produit === 'guirlande' && e.mylars.length) d.push('Mylars : ' + ballonsDescMylars(e.mylars));
  if(e.produit === 'colonne' && e.couronne) d.push('Couronne : ' + ballonsDescMylars([e.couronne]));
  if(e.produit === 'jumbo'){
    d.push('Couleur du ballon : ' + (ballonsCouleur(e.couleurBallon) || {}).nom);
    d.push('Texte : « ' + String(e.texte || '').replace(/\n/g, ' / ') + ' »');
    d.push('Lettrage ' + BALLONS_LETTRAGES[e.lettrage].nom.toLowerCase() + ', vinyle ' + ballonsVinyle(e.vinyle).nom.toLowerCase() + ', pompon assorti');
  }
  if(e.produit === 'bouquet'){
    var b = BALLONS_PRIX.bouquet.tailles[e.taille];
    d.push((b.latex + (e.latexPlus || 0)) + ' ballons latex : ' + ballonsNomsCouleurs(e.couleurs));
    if(e.mylars.length) d.push('Mylars : ' + ballonsDescMylars(e.mylars));
  }
  return d;
}

/* =========================================================
   APERÇU SVG ANIMÉ
   viewBox 800 × 620 ; ctx.anim = false pour une image fixe
   ========================================================= */
function BallonsCtx(prefixe, anim){
  this.p = prefixe || 'b'; this.anim = anim !== false; this.defs = ''; this.vus = {}; this.n = 0;
}
BallonsCtx.prototype.grad = function(cle, html){
  var id = this.p + '-' + cle;
  if(!this.vus[id]){ this.vus[id] = 1; this.defs += html.replace('__ID__', id); }
  return 'url(#' + id + ')';
};
BallonsCtx.prototype.groupe = function(contenu, classe, ox, oy, duree, decal){
  if(!this.anim) return contenu;
  this.n++;
  return '<g class="bb-a ' + classe + '" style="transform-origin:' + ox.toFixed(1) + 'px ' + oy.toFixed(1) + 'px;animation-duration:' + duree.toFixed(2) + 's;animation-delay:-' + decal.toFixed(2) + 's">' + contenu + '</g>';
};

// Remplissage 3D d'un ballon latex
function ballonsGradLatex(ctx, c){
  if(c.clair){
    return ctx.grad('l-' + c.k, '<radialGradient id="__ID__" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".55" stop-color="#F4F3F7" stop-opacity=".45"/><stop offset="1" stop-color="#C9C7D3" stop-opacity=".6"/></radialGradient>');
  }
  var h = c.hex;
  var stops = c.metal
    ? '<stop offset="0" stop-color="' + ballonsClair(h, .85) + '"/><stop offset=".22" stop-color="' + ballonsClair(h, .35) + '"/><stop offset=".6" stop-color="' + h + '"/><stop offset=".9" stop-color="' + ballonsFonce(h, .42) + '"/><stop offset="1" stop-color="' + ballonsFonce(h, .2) + '"/>'
    : '<stop offset="0" stop-color="' + ballonsClair(h, .62) + '"/><stop offset=".3" stop-color="' + ballonsClair(h, .14) + '"/><stop offset=".78" stop-color="' + h + '"/><stop offset="1" stop-color="' + ballonsFonce(h, .26) + '"/>';
  return ctx.grad('l-' + c.k, '<radialGradient id="__ID__" cx="40%" cy="34%" r="70%" fx="34%" fy="27%">' + stops + '</radialGradient>');
}
function ballonsLatex(ctx, x, y, r, c, noeud){
  var f = ballonsGradLatex(ctx, c), s = '', ry = noeud ? r * 1.12 : r;
  s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + r.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="' + f + '"' + (c.clair ? ' stroke="rgba(150,150,165,.35)" stroke-width="1"' : '') + '/>';
  s += '<ellipse cx="' + (x - r * .36).toFixed(1) + '" cy="' + (y - r * .4).toFixed(1) + '" rx="' + (r * .2).toFixed(1) + '" ry="' + (r * .13).toFixed(1) + '" fill="#fff" opacity="' + (c.k === 'noir' ? .35 : .6) + '" transform="rotate(-38 ' + (x - r * .36).toFixed(1) + ' ' + (y - r * .4).toFixed(1) + ')"/>';
  if(r > 14) s += '<path d="M' + (x + r * .62).toFixed(1) + ' ' + (y - r * .36).toFixed(1) + ' A' + (r * .78).toFixed(1) + ' ' + (r * .78).toFixed(1) + ' 0 0 1 ' + (x + r * .5).toFixed(1) + ' ' + (y + r * .46).toFixed(1) + '" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="' + (r * .06).toFixed(1) + '" stroke-linecap="round"/>';
  if(noeud) s += '<path d="M' + (x - 4).toFixed(1) + ' ' + (y + ry + 5).toFixed(1) + ' L' + x.toFixed(1) + ' ' + (y + ry - 1).toFixed(1) + ' L' + (x + 4).toFixed(1) + ' ' + (y + ry + 5).toFixed(1) + 'Z" fill="' + (c.clair ? '#DDD' : ballonsFonce(c.hex, .15)) + '"/>';
  return s;
}

// Remplissage « aluminium » brillant
function ballonsGradFoil(ctx, hex, cle){
  return ctx.grad('f-' + (cle || hex.replace('#', '')), '<linearGradient id="__ID__" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + ballonsClair(hex, .6) + '"/><stop offset=".28" stop-color="' + hex + '"/><stop offset=".45" stop-color="' + ballonsClair(hex, .45) + '"/><stop offset=".62" stop-color="' + hex + '"/><stop offset=".85" stop-color="' + ballonsFonce(hex, .3) + '"/><stop offset="1" stop-color="' + ballonsClair(hex, .2) + '"/></linearGradient>');
}
function ballonsTexteSVG(x, y, lignes, fs, attrs){
  var s = '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" ' + attrs + '>';
  lignes.forEach(function(l, i){
    s += '<tspan x="' + x.toFixed(1) + '" dy="' + (i === 0 ? (-(lignes.length - 1) * fs * .55 + fs * .35) : fs * 1.1).toFixed(1) + '">' + ballonsEsc(l) + '</tspan>';
  });
  return s + '</text>';
}
// Dessine un mylar centré en (cx, cy) dans un carré de côté « t »
function ballonsMylarSVG(ctx, m, cx, cy, t){
  var d = ballonsMylar(m.k); if(!d) return '';
  var foil = BALLONS_FOIL[m.couleur] || BALLONS_FOIL.or, s = '', i;
  if(d.dessin === 'texte'){
    var txt = String(m.texte || (d.saisie === 'chiffre' ? '0' : 'A')).toUpperCase().replace(/\s/g, '').slice(0, 4);
    var fs = t * (txt.length > 1 ? 1.05 / Math.pow(txt.length, .55) : 1.05), pasX = fs * .62;
    var f = ballonsGradFoil(ctx, foil.hex, m.couleur);
    for(i = 0; i < txt.length; i++){
      var x = cx + (i - (txt.length - 1) / 2) * pasX;
      s += '<text x="' + x.toFixed(1) + '" y="' + (cy + fs * .36).toFixed(1) + '" text-anchor="middle" font-family="\'Abril Fatface\',serif" font-size="' + fs.toFixed(1) + '" fill="' + f + '" stroke="' + ballonsFonce(foil.hex, .3) + '" stroke-width="' + (fs * .035).toFixed(1) + '" stroke-linejoin="round" paint-order="stroke">' + ballonsEsc(txt[i]) + '</text>';
    }
    return s;
  }
  if(d.dessin === 'coeur'){
    var k = t / 2;
    return '<path transform="translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') scale(' + k.toFixed(2) + ')" d="M0 .88 C-1.25 0 -1 -.95 -.5 -.95 C-.2 -.95 0 -.72 0 -.55 C0 -.72 .2 -.95 .5 -.95 C1 -.95 1.25 0 0 .88Z" fill="' + ballonsGradFoil(ctx, foil.hex, m.couleur) + '" stroke="' + ballonsFonce(foil.hex, .25) + '" stroke-width="' + (2 / k).toFixed(3) + '"/>'
      + '<ellipse cx="' + (cx - t * .2).toFixed(1) + '" cy="' + (cy - t * .22).toFixed(1) + '" rx="' + (t * .1).toFixed(1) + '" ry="' + (t * .05).toFixed(1) + '" fill="#fff" opacity=".55" transform="rotate(-35 ' + (cx - t * .2).toFixed(1) + ' ' + (cy - t * .22).toFixed(1) + ')"/>';
  }
  if(d.dessin === 'etoile'){
    var pts = [];
    for(i = 0; i < 10; i++){ var a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? .42 : 1) * t / 2; pts.push((cx + Math.cos(a) * r).toFixed(1) + ',' + (cy + Math.sin(a) * r).toFixed(1)); }
    return '<polygon points="' + pts.join(' ') + '" fill="' + ballonsGradFoil(ctx, foil.hex, m.couleur) + '" stroke="' + ballonsFonce(foil.hex, .25) + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  if(d.dessin === 'bulle'){
    var rb = t / 2, rnd = ballonsAleatoire(77), conf = ['#D4AF37','#E2559A','#F4C51A','#8CC6EE'];
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rb + '" fill="' + ballonsGradLatex(ctx, ballonsCouleur('transparent')) + '" stroke="rgba(160,160,175,.4)"/>';
    for(i = 0; i < 26; i++){ var aa = rnd() * 6.28, rr = Math.sqrt(rnd()) * rb * .85; s += '<circle cx="' + (cx + Math.cos(aa) * rr).toFixed(1) + '" cy="' + (cy + Math.sin(aa) * rr).toFixed(1) + '" r="' + (1.5 + rnd() * 2.5).toFixed(1) + '" fill="' + conf[i % 4] + '"/>'; }
    return s + '<ellipse cx="' + (cx - rb * .35) + '" cy="' + (cy - rb * .4) + '" rx="' + rb * .2 + '" ry="' + rb * .12 + '" fill="#fff" opacity=".8"/>';
  }
  if(d.dessin === 'disco'){
    var rd = t / 2, rn = ballonsAleatoire(31), id = ctx.p + '-clip-' + (ctx.n++), pas = rd / 6;
    s += '<defs><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + rd + '"/></clipPath></defs><g clip-path="url(#' + id + ')"><circle cx="' + cx + '" cy="' + cy + '" r="' + rd + '" fill="#9A9EA3"/>';
    for(var gx = -rd; gx < rd; gx += pas) for(var gy = -rd; gy < rd; gy += pas){
      var v = Math.round(140 + rn() * 115 - (Math.hypot(gx + rd * .3, gy + rd * .3) / rd) * 60);
      v = Math.max(60, Math.min(255, v));
      s += '<rect x="' + (cx + gx + .6).toFixed(1) + '" y="' + (cy + gy + .6).toFixed(1) + '" width="' + (pas - 1.2).toFixed(1) + '" height="' + (pas - 1.2).toFixed(1) + '" fill="rgb(' + v + ',' + v + ',' + (v + 4 > 255 ? 255 : v + 4) + ')"/>';
    }
    return s + '</g>';
  }
  if(d.dessin === 'rond' || d.dessin === 'perso'){
    var rr2 = t / 2, fond = d.fond || ['#F2F3F5', '#C5CACF', '#9DA3A9'];
    var g = ctx.grad('r-' + d.k, '<radialGradient id="__ID__" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="' + fond[0] + '"/><stop offset=".6" stop-color="' + fond[1] + '"/><stop offset="1" stop-color="' + fond[2] + '"/></radialGradient>');
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr2 + '" fill="' + g + '" stroke="rgba(255,255,255,.7)" stroke-width="2"/>';
    var lignes = d.dessin === 'perso' ? [String(m.texte || '✦').slice(0, 14)] : d.texte.split('\n');
    var fs2 = rr2 * (lignes.length > 1 ? .34 : .3);
    if(d.dessin === 'perso' && !m.texte) fs2 = rr2 * .8;
    s += ballonsTexteSVG(cx, cy, lignes, fs2, 'font-family="\'Dancing Script\',cursive" font-weight="700" font-size="' + fs2.toFixed(1) + '" fill="#fff" stroke="rgba(0,0,0,.12)" stroke-width="1"');
    return s;
  }
  if(d.dessin === 'emoji'){
    return '<text x="' + cx + '" y="' + (cy + t * .34) + '" text-anchor="middle" font-size="' + (t * .92).toFixed(1) + '">' + d.emoji + '</text>';
  }
  return '';
}
// Vignette d'un mylar (grille de choix)
function ballonsIconeMylar(m, prefixe){
  var ctx = new BallonsCtx(prefixe || 'ic', false);
  var corps = ballonsMylarSVG(ctx, m, 50, 50, 72);
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs>' + ctx.defs + '</defs>' + corps + '</svg>';
}

/* ── Scènes par produit ─────────────────────────────────── */
function ballonsCols(e){
  var l = ballonsCouleursActives(e).map(ballonsCouleur).filter(Boolean);
  return l.length ? l : [ballonsCouleur('blanc'), ballonsCouleur('nacre'), ballonsCouleur('or')];
}
function ballonsSceneGuirlande(ctx, e){
  var L = e.taille === 'plus' ? e.longueur : parseFloat(e.taille), cols = ballonsCols(e);
  var rnd = ballonsAleatoire(911), n = Math.round(16 + L * 7), bulles = [], i;
  var P0 = [230, 560], P1 = [290, 105], P2 = [700, 225];
  function pt(t){ var u = 1 - t; return [u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0], u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1]]; }
  function nor(t){ var a = pt(Math.max(0, t - .01)), b = pt(Math.min(1, t + .01)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; }
  var echelle = Math.min(1.08, 6 / L + .5);
  for(i = 0; i < n; i++){
    var t = i / (n - 1), p = pt(t), no = nor(t), tir = rnd(), cIdx = Math.floor(rnd() * cols.length);
    var off = (rnd() - .5) * 118, r;
    if(tir < .34) r = (50 + rnd() * 18) * echelle; else if(tir < .8) r = (28 + rnd() * 13) * echelle; else r = 0;
    if(r){ bulles.push({ x: p[0] + no[0] * off, y: p[1] + no[1] * off, r: r, c: cols[cIdx], z: r + rnd() * 30 }); }
    else {
      var bx = p[0] + no[0] * off, by = p[1] + no[1] * off, rs = (10 + rnd() * 4) * echelle;
      for(var j = 0; j < 3; j++) bulles.push({ x: bx + Math.cos(j * 2.1) * rs * 1.25, y: by + Math.sin(j * 2.1) * rs * 1.25, r: rs, c: cols[cIdx], z: rnd() * 22 });
    }
  }
  bulles.sort(function(a, b){ return b.z - a.z; });
  var s = '';
  bulles.forEach(function(b, k){
    var corps = ballonsLatex(ctx, b.x, b.y, b.r, b.c, false);
    s += ctx.groupe(corps, 'bb-jiggle', b.x, b.y, 4.5 + (k % 7) * .45, (k * .37) % 5);
  });
  // Mylars posés devant la guirlande
  var liste = [];
  (e.mylars || []).forEach(function(m){
    var d = ballonsMylar(m.k); if(!d) return;
    if(d.saisie && d.saisie !== 'perso') liste.push({ m: m, t: 150 + 30 * (1 - Math.min(1, String(m.texte).length / 3)) });
    else for(var q = 0; q < (m.n || 1); q++) liste.push({ m: m, t: d.dessin === 'emoji' ? 120 : 150 });
  });
  liste.forEach(function(it, k){
    var t = liste.length === 1 ? .38 : .18 + k * (.62 / (liste.length - 1)), p = pt(t);
    s += ctx.groupe(ballonsMylarSVG(ctx, it.m, p[0] + 20, p[1] + 10, it.t), 'bb-jiggle', p[0], p[1], 5.5, k);
  });
  return ctx.groupe(s, 'bb-bob', 400, 320, 7, 0);
}
function ballonsSceneColonne(ctx, e){
  var cols = ballonsCols(e), s = '', rangs = 10, pas = 44, r = 31, x0 = 400, bas = 560, i, j;
  s += '<ellipse cx="400" cy="600" rx="78" ry="11" fill="#E6E0DB"/><rect x="396" y="' + (bas - rangs * pas) + '" width="8" height="' + (rangs * pas + 40) + '" fill="#EFEAE5"/>';
  var k = 0;
  for(i = 0; i < rangs; i++){
    var y = bas - i * pas, pos = i % 2 === 0 ? [[-46, 0, 1], [46, 0, 1], [0, 4, 1.05]] : [[-24, 2, 1.04], [24, 2, 1.04]];
    for(j = 0; j < pos.length; j++){
      s += ballonsLatex(ctx, x0 + pos[j][0], y + pos[j][1], r * pos[j][2], cols[(k++) % cols.length], false);
    }
  }
  var cour = e.couronne && ballonsMylar(e.couronne.k) ? e.couronne : null;
  var topY = bas - (rangs - 1) * pas - r - 80;
  var tete = cour ? ballonsMylarSVG(ctx, cour, 400, topY, 150) : '';
  s += '<line x1="400" y1="' + (topY + 60) + '" x2="400" y2="' + (topY + 95) + '" stroke="#E8E2DC" stroke-width="2"/>';
  s += ctx.groupe(tete, 'bb-bob', 400, topY, 5.5, 1);
  // plusieurs colonnes : on en montre deux côte à côte
  var col = ctx.groupe(s, 'bb-sway-lent', 400, 600, 8, 0);
  if(e.qty > 1){
    return '<g transform="translate(-130 30) scale(.92)">' + col + '</g><g transform="translate(190 30) scale(.92)">' + col.replace(/bb-a /g, 'bb-a bb-retard ') + '</g>';
  }
  return col;
}
function ballonsSceneBouquet(ctx, e){
  var cols = ballonsCols(e), b = BALLONS_PRIX.bouquet.tailles[e.taille] || BALLONS_PRIX.bouquet.tailles.classique;
  var N = b.latex + (e.latexPlus || 0), r = N > 14 ? 40 : (N > 9 ? 44 : 48), poids = [400, 575], items = [], i;
  for(i = 0; i < N; i++){
    var rad = 40 * Math.sqrt(i + .5), a = i * 2.39996;
    items.push({ x: 400 + Math.cos(a) * rad * 1.4, y: 245 + Math.sin(a) * rad * .82, latex: cols[i % cols.length] });
  }
  var myl = [];
  (e.mylars || []).forEach(function(m){
    var d = ballonsMylar(m.k); if(!d) return;
    if(d.saisie && d.saisie !== 'perso') myl.push({ m: m, t: 120 });
    else for(var q = 0; q < (m.n || 1); q++) myl.push({ m: m, t: d.dessin === 'emoji' ? 100 : 115 });
  });
  myl.forEach(function(it, k){
    var dx = (k - (myl.length - 1) / 2) * 120;
    items.push({ x: 400 + dx, y: 115 + Math.abs(dx) * .25 - (k % 2) * 10, mylar: it });
  });
  items.sort(function(a, b2){ return a.y - b2.y; });
  var s = '';
  items.forEach(function(it, k){
    var bas = it.mylar ? it.y + it.mylar.t * .45 : it.y + r * 1.12 + 4;
    var fil = '<path d="M' + it.x.toFixed(1) + ' ' + bas.toFixed(1) + ' Q' + ((it.x + 400) / 2 + (it.x - 400) * .15).toFixed(1) + ' ' + ((bas + 560) / 2).toFixed(1) + ' 400 560" fill="none" stroke="#E9E2DB" stroke-width="1.4"/>';
    var corps = it.mylar ? ballonsMylarSVG(ctx, it.mylar.m, it.x, it.y, it.mylar.t) : ballonsLatex(ctx, it.x, it.y, r, it.latex, true);
    s += ctx.groupe(fil + corps, 'bb-sway', poids[0], poids[1] - 15, 5 + (k % 5) * .6, k * .8);
  });
  s += ballonsPoids(400, 575);
  return s;
}
function ballonsPoids(x, y){
  var s = '';
  [-1, 1].forEach(function(sens){
    for(var i = 0; i < 2; i++){
      var d = 'M' + x + ' ' + (y - 6);
      for(var k = 1; k <= 7; k++) d += ' Q' + (x + sens * (k * 13 - 6)) + ' ' + (y - 6 + (k % 2 ? -7 : 7) + i * 5) + ' ' + (x + sens * k * 13) + ' ' + (y - 6 + i * 6);
      s += '<path d="' + d + '" fill="none" stroke="#E9E2DB" stroke-width="1.4"/>';
    }
  });
  return s + '<rect x="' + (x - 13) + '" y="' + (y - 18) + '" width="26" height="26" rx="3" fill="#F2ECE6" stroke="#E2DAD2"/>';
}
function ballonsSceneJumbo(ctx, e){
  var c = ballonsCouleur(e.couleurBallon) || ballonsCouleur('fuchsia'), v = ballonsVinyle(e.vinyle), lt = BALLONS_LETTRAGES[e.lettrage] || BALLONS_LETTRAGES.serif;
  var n = Math.min(e.qty || 1, 3), poses = n === 1 ? [[400, 205, 132, 0]] : (n === 2 ? [[300, 235, 112, -6], [500, 220, 112, 6]] : [[262, 250, 96, -7], [400, 200, 100, 0], [538, 250, 96, 7]]);
  var fillTexte;
  if(v.metal) fillTexte = ballonsGradFoil(ctx, v.hex, 'v-' + v.k);
  else if(v.paillettes) fillTexte = ctx.grad('pail-' + v.k, '<pattern id="__ID__" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="' + v.hex + '"/><circle cx="1.5" cy="1.5" r=".9" fill="#fff"/><circle cx="4.5" cy="4" r=".7" fill="' + ballonsFonce(v.hex, .3) + '"/></pattern>');
  else fillTexte = v.hex;
  var lignes = String(e.texte || '').split('\n').slice(0, 2).filter(function(l){ return l.trim(); });
  var s = '';
  poses.forEach(function(p, k){
    var x = p[0], y = p[1], r = p[2], corps = '';
    var fil = '<path d="M' + x + ' ' + (y + r * 1.12 + 6) + ' Q' + ((x + 400) / 2) + ' ' + ((y + r * 1.12 + 580) / 2) + ' 400 575" fill="none" stroke="#E9E2DB" stroke-width="1.5"/>';
    // pompon : franges alternées couleur ballon / vinyle / blanc
    var pom = '', coulPom = [c.hex, v.hex === '#FFFFFF' ? '#F4E7C6' : v.hex, '#FFFFFF', c.hex];
    for(var q = 0; q < 4; q++){
      var t = (q + 1) / 6, px = x + (400 - x) * t * t * .9, py = y + r * 1.12 + 16 + q * 28;
      pom += '<path d="M' + (px - 9) + ' ' + (py + 24) + ' L' + px + ' ' + py + ' L' + (px + 9) + ' ' + (py + 24) + ' Z" fill="' + (coulPom[q] === '#FFFFFF' ? '#FBF8F4' : coulPom[q]) + '" stroke="rgba(0,0,0,.06)"/>';
    }
    corps += fil + pom + ballonsLatex(ctx, x, y, r, c, true);
    if(lignes.length){
      var long = Math.max.apply(null, lignes.map(function(l){ return l.length; }));
      var fs = Math.min(r * .34, r * 1.6 / Math.max(4, long) * 1.75);
      corps += '<g transform="rotate(' + (p[3] - 5) + ' ' + x + ' ' + y + ')">' + ballonsTexteSVG(x, y - r * .05, lignes, fs, 'font-family="' + lt.font.replace(/"/g, '') + '" font-weight="' + lt.poids + '" font-size="' + fs.toFixed(1) + '" fill="' + fillTexte + '"' + (v.k === 'blanc' ? ' stroke="rgba(0,0,0,.08)" stroke-width=".8"' : '')) + '</g>';
    }
    s += ctx.groupe(corps, 'bb-sway', 400, 575, 6 + k * .9, k * 1.3);
  });
  return s + '<rect x="388" y="565" width="24" height="18" rx="3" fill="#F2ECE6" stroke="#E2DAD2"/>';
}
// Point d'entrée : SVG complet de l'aperçu
function ballonsScene(e, prefixe, anim){
  var ctx = new BallonsCtx(prefixe, anim), corps = '';
  if(e && e.produit === 'guirlande') corps = ballonsSceneGuirlande(ctx, e);
  else if(e && e.produit === 'colonne') corps = ballonsSceneColonne(ctx, e);
  else if(e && e.produit === 'jumbo') corps = ballonsSceneJumbo(ctx, e);
  else if(e && e.produit === 'bouquet') corps = ballonsSceneBouquet(ctx, e);
  return '<svg class="bb-svg" viewBox="0 0 800 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aperçu de la création"><defs>' + ctx.defs + '</defs>' + corps + '</svg>';
}
// Compatibilité : aperçu fixe (page sélection)
function ballonsApercuSVG(e, prefixe){ return ballonsScene(e, prefixe, false); }

/* ── Sélection (localStorage partagé avec tout le site) ── */
function ballonsLireSelection(){
  try { return JSON.parse(localStorage.getItem('reunis_favoris') || '[]'); } catch(err){ return []; }
}
function ballonsEcrireSelection(favs){ localStorage.setItem('reunis_favoris', JSON.stringify(favs)); }
function ballonsVersArticle(e, uid){
  var calc = ballonsCalcul(e), titre = ballonsTitre(e);
  return {
    uid: uid || ('ballon-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)),
    type: 'ballon',
    name: titre, nom: titre,
    categorie: 'Ballons sur-mesure',
    prix: calc.total,
    qty: 1,
    qtite_en_ligne: 99,
    personnalisable: 'Non',
    photo: '',
    details: ballonsDetails(e).concat(calc.lignes.map(function(l){ return l.label + ' : ' + ballonsEuro(l.montant); })),
    ballon: JSON.parse(JSON.stringify(e))
  };
}
