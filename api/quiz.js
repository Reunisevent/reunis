const { Client } = require('@notionhq/client');
const { queryAll } = require('./_notion');
const notion = new Client({ auth: process.env.NOTION_TOKEN });

// Base Notion « Quiz » (une ligne = une question). À renseigner une fois la base
// créée et partagée avec l'intégration « Réunis » — ou via la variable Vercel QUIZ_DB_ID.
const QUIZ_DB = process.env.QUIZ_DB_ID || '';

// Retrouve une propriété par son nom, sans tenir compte des accents ni de la casse
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
function prop(props, ...names) {
  const wanted = names.map(norm);
  const key = Object.keys(props).find(k => wanted.includes(norm(k)));
  return key ? props[key] : null;
}
function text(p) {
  if (!p) return '';
  switch (p.type) {
    case 'title': return (p.title || []).map(t => t.plain_text).join('');
    case 'rich_text': return (p.rich_text || []).map(t => t.plain_text).join('');
    case 'select': return p.select?.name || '';
    case 'multi_select': return (p.multi_select || []).map(o => o.name).join(' ');
    case 'status': return p.status?.name || '';
    case 'number': return p.number == null ? '' : String(p.number);
    case 'formula': return p.formula?.string ?? (p.formula?.number == null ? '' : String(p.formula.number));
    default: return '';
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!QUIZ_DB) return res.status(200).json({ configured: false, quizzes: [] });

  try {
    const pages = await queryAll(notion, { database_id: QUIZ_DB });
    const groups = new Map();
    for (const page of pages) {
      const p = page.properties || {};
      const q = text(prop(p, 'Question', 'Name', 'Nom')).trim();
      if (!q) continue;
      const o = ['A', 'B', 'C', 'D'].map(l => text(prop(p, l, 'Réponse ' + l)).trim());
      const good = text(prop(p, 'Bonne réponse', 'Bonne reponse', 'Réponse')).trim().toUpperCase().charAt(0);
      const c = 'ABCD'.indexOf(good);
      const t = parseInt(text(prop(p, 'Durée', 'Duree', 'Durée (s)', 'Temps')), 10) || 20;
      const order = parseFloat(text(prop(p, 'Ordre', 'N°', 'Numéro'))) || 999;
      const quiz = text(prop(p, 'Quiz')).trim() || 'Quiz';
      if (!groups.has(quiz)) groups.set(quiz, []);
      groups.get(quiz).push({ q, o, c: c < 0 ? 0 : c, t, order, created: page.created_time });
    }
    const quizzes = [...groups.entries()].map(([title, qs]) => ({
      title,
      qs: qs
        .sort((a, b) => a.order - b.order || a.created.localeCompare(b.created))
        .map(({ q, o, c, t }) => ({ q, o, c, t }))
    })).sort((a, b) => a.title.localeCompare(b.title, 'fr'));
    res.status(200).json({ configured: true, quizzes });
  } catch (err) {
    console.error('quiz', err);
    res.status(500).json({ configured: true, error: 'Lecture de la base Notion impossible', quizzes: [] });
  }
};
