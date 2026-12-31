/* ============ DADOS DO CATÁLOGO DE 518 CURSOS ============
   Agrega as 6 partes (scripts/catalog/part1..6.js), valida e exporta.
   Consumido por scripts/build-catalog.js (gera data-courses-catalog.js)
   e por scripts/build-university.js (monta os pools de tópicos).
   42 matérias de Harvard + 458 cursos em 20 áreas + 18 cursos de FBI & Investigação = 518 cursos.
============================================================= */
const parts = [
  require('./catalog/part1.js'),
  require('./catalog/part2.js'),
  require('./catalog/part3.js'),
  require('./catalog/part4.js'),
  require('./catalog/part5.js'),
  require('./catalog/part6-fbi.js'),
  require('./catalog/part7-pro.js'),
  require('./catalog/part8-termux-osint.js')
];
const CATALOG_EXPECTED_TOTAL = 551;
const CATALOG_EXPECTED_HARVARD = 42;
const HARVARD_EXT_MIX = require('./catalog/harvard-ext-mix.js');

const DOMAINS = [];
const seenIds = new Set();
const seenNames = new Set();
for (const part of parts) {
  for (const dom of part) {
    const courses = dom.courses.map(c => {
      if (!Array.isArray(c) || c.length !== 4) throw new Error('Curso inválido em ' + dom.key + ': ' + JSON.stringify(c));
      const [id, name, icon, desc] = c;
      if (!/^(hx|cx)-[a-z0-9-]+$/.test(id)) throw new Error('id inválido: ' + id);
      if (seenIds.has(id)) throw new Error('id duplicado: ' + id);
      if (seenNames.has(name)) throw new Error('nome duplicado: ' + name);
      if (!desc || desc.length < 30) throw new Error('desc curta em ' + id);
      if (desc.length > 190) throw new Error('desc longa em ' + id + ' (' + desc.length + ')');
      if (/[\u4e00-\u9fff]/.test(name + desc + icon)) throw new Error('CJK em ' + id);
      if (/['"]/.test(name + desc) || /['"]/.test(id)) throw new Error('aspas em ' + id);
      seenIds.add(id);
      seenNames.add(name);
      const mix = dom.key === 'harvard-ext' ? HARVARD_EXT_MIX[id] : undefined;
      if (dom.key === 'harvard-ext' && (!Array.isArray(mix) || !mix.length)) throw new Error('mix individual faltando para ' + id);
      return { id, name, icon, desc, ...(mix ? { mix } : {}) };
    });
    if (!Array.isArray(dom.topics) || dom.topics.length < 20) throw new Error('poucos tópicos em ' + dom.key);
    for (const t of dom.topics) if (/[\u4e00-\u9fff]/.test(t) || /['"]/.test(t)) throw new Error('tópico inválido em ' + dom.key + ': ' + t);
    DOMAINS.push({ ...dom, courses });
  }
}

const totalCourses = DOMAINS.reduce((a, d) => a + d.courses.length, 0);
const harvardCourses = DOMAINS.filter(d => d.cat === 'Harvard').reduce((a, d) => a + d.courses.length, 0);
if (totalCourses !== CATALOG_EXPECTED_TOTAL) throw new Error('Total de cursos do catálogo deve ser ' + CATALOG_EXPECTED_TOTAL + ', atual: ' + totalCourses);
if (harvardCourses !== CATALOG_EXPECTED_HARVARD) throw new Error('Matérias de Harvard no catálogo devem ser ' + CATALOG_EXPECTED_HARVARD + ', atual: ' + harvardCourses);

const harvardMixCount = DOMAINS.filter(d => d.key === 'harvard-ext')[0].courses.filter(c => Array.isArray(c.mix)).length;
if (harvardMixCount !== 42) throw new Error('Mix individual deve cobrir as 42 matérias de Harvard (atual: ' + harvardMixCount + ')');

module.exports = { CATALOG_DOMAINS: DOMAINS, CATALOG_TOTAL: totalCourses, CATALOG_HARVARD: harvardCourses };
