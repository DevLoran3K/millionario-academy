/* ============ BUILD: EXPANSÃO UNIVERSITÁRIA ============
   Transforma cada curso em 300+ aulas (Python 2.016, CS50x 2.000,
   CEO de TI 5.000), extraindo tópicos (seções <h2>) das aulas deep
   existentes e montando a grade completa com aulas de teoria, laboratório,
   exercícios, projeto, revisão e caso.
   Catálogo atual: 542 cursos (42 Harvard + 458 em 20 áreas + 18 FBI &
   Investigação + 24 de Medicina, Kali, Servidores e Ferramentas) → 674 cursos no total.

   FORMATO COMPACTO (otimização de memória/parse):
   UNIVERSITY_UNITS[courseId]   = [ [topico, src, i], ... ]
   UNIVERSITY_LESSONS[courseId] = [ {ref, lv} | [id, titulo, lvIdx, kindIdx, u, ph], ... ]
   com lvIdx 0..3 (básico..sênior) e kindIdx 0..6 (teoria..videoaula).

   Uso: node scripts/build-university.js
   Saída: renderer/js/data-university.js
   Também normaliza durações (mínimo 240 dias) e tags "N aulas · N dias"
   nos arquivos data-courses-*.js.
======================================================= */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { HARVARD_DEFS } = require('./harvard-data.js');
const { CATALOG_DOMAINS } = require('./catalog-data.js');

const ROOT = path.join(__dirname, '..');
const JS_DIR = path.join(ROOT, 'renderer', 'js');

// ---------- 1. Carrega cursos ----------
const ctx = { console };
vm.createContext(ctx);
function load(file) {
  const code = fs.readFileSync(path.join(JS_DIR, file), 'utf8');
  vm.runInContext(code, ctx, { filename: file });
}
const courseFiles = fs.readdirSync(JS_DIR).filter(f => /^data-courses.*\.js$/.test(f)).sort();
for (const f of courseFiles) load(f);

vm.runInContext(`globalThis.__c = {
  ARRAYS: [COURSES_PYTHON, COURSES_CEO, COURSES_HARVARD, COURSES_CATALOG, COURSES, COURSES_MATH, COURSES_LANGS, COURSES_DEV, COURSES_SECURITY, COURSES_TECH, COURSES_LIFE, COURSES_GAMES, COURSES_REDACAO, COURSES_TECH2, COURSES_EEB, COURSES_SKILLS, COURSES_EXTRA1, COURSES_EXTRA2, COURSES_EXTRA3, COURSES_EXTRA4, COURSES_EXTRA5, COURSES_EXTRA6, COURSES_PRO],
  EXP: COURSE_EXPANSIONS
};`, ctx);
const { ARRAYS, EXP } = ctx.__c;
const ALL = ARRAYS.flat();

// aplica expansões sênior (mesma lógica do app.js)
for (const c of ALL) {
  const exp = EXP[c.id];
  if (exp) c.lessons.push(...exp);
}

// ---------- 2. Carrega deep (1..26) ----------
const deepSources = [];
for (let i = 1; i <= 26; i++) {
  const f = 'data-deep-' + i + '.js';
  if (fs.existsSync(path.join(JS_DIR, f))) {
    try { load(f); } catch (e) { console.error('ERRO ao carregar ' + f + ':', e.message); process.exit(1); }
    deepSources.push(`(typeof DEEP_CONTENT_${i} !== 'undefined' ? DEEP_CONTENT_${i} : {})`);
  }
}
vm.runInContext('globalThis.__deep = Object.assign({}, ' + deepSources.join(', ') + ');', ctx);
const DEEP = ctx.__deep;

// confere se todas as lições atuais têm deep (as de Python dependem de 24..26)
// aulas de abertura de Harvard (hvd-*) são introdutórias e não precisam de deep
let missingDeep = [];
for (const c of ALL) for (const l of c.lessons) if (!DEEP[l.id] && !l.id.startsWith('hvd-') && !l.id.startsWith('ctd-')) missingDeep.push(l.id);
if (missingDeep.length) {
  console.error('AVISO: lições sem deep (' + missingDeep.length + '): ' + missingDeep.slice(0, 12).join(', ') + (missingDeep.length > 12 ? '…' : ''));
}

// ---------- 3. Extrai unidades (seções h2) ----------
function cleanHeading(raw) {
  let t = raw.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  t = t.replace(/^(?:\d+\s*[\.\)\-:]\s*|Aula\s+\d+\s*[—\-:]\s*|M[oó]dulo\s+\d+\s*[—\-:]\s*|Dia\s+\d+\s*[—\-:]\s*|Passo\s+\d+\s*[—\-:]\s*)/i, '').trim();
  return t || 'Tópico da aula';
}
function extractUnits(lesson, html) {
  const out = [];
  const re = /<h2>([\s\S]*?)<\/h2>/g;
  let m; const heads = [];
  while ((m = re.exec(html))) heads.push({ raw: m[1], start: m.index, end: re.lastIndex });
  heads.forEach((h, i) => {
    const bodyEnd = i + 1 < heads.length ? heads[i + 1].start : html.length;
    const body = html.slice(h.end, bodyEnd).trim();
    if (body.length < 40) return;                 // ignora seção vazia
    out.push({ t: cleanHeading(h.raw), h2: h.raw, i, src: lesson.id, len: body.length });
  });
  // fallback: lição sem h2 utilizável → usa o título da lição
  if (!out.length) out.push({ t: lesson.title, h2: lesson.title, i: -1, src: lesson.id, len: html.length });
  return out;
}

const UNITS = {};        // courseId → [{t, src, i}]
const UNITS_RAW = {};    // courseId → [{t, h2, src, i, len}] (com índice global)
for (const c of ALL) {
  if (c.id === 'ceo-ti') continue;   // CEO é montado abaixo a partir das outras áreas
  let all = [];
  for (const l of c.lessons) {
    const html = DEEP[l.id] || l.content || '';
    all = all.concat(extractUnits(l, html));
  }
  UNITS_RAW[c.id] = all;
  UNITS[c.id] = all.map(u => ({ t: u.t, src: u.src, i: u.i }));
}

// ---------- 3b. Mega curso CEO de TI: pool de tópicos de TODAS as áreas ----------
const CEO_ID = 'ceo-ti';
const CEO_TARGET = 5000;   // 4 fases × 1.250 aulas
const CEO_TOPICS = [
  'Estratégia de negócios para empresas de tecnologia', 'OKRs: objetivos e resultados-chave na prática',
  'Orçamento de TI: CAPEX, OPEX e priorização de investimentos', 'ROI e business case de projetos de tecnologia',
  'Governança corporativa e conselho de administração', 'Comitê executivo: como decidir com dados incompletos',
  'Liderança técnica: de engenheiro a gestor e a executivo', 'Contratação, desenvolvimento e retenção de talentos em TI',
  'Cultura organizacional de alta performance', 'Comunicação executiva: apresentando para o board',
  'Negociação de contratos e parcerias estratégicas', 'P&L de uma empresa de tecnologia',
  'Unit economics: CAC, LTV, margem e payback', 'Métricas SaaS: ARR, MRR, churn, NRR e expansão',
  'Precificação de produtos e serviços de tecnologia', 'Captação de recursos: rodadas, dívida e investidores',
  'Venture capital e private equity em tecnologia', 'M&A em tecnologia: due diligence e integração',
  'Gestão de produto: visão, roadmap e discovery', 'Product-market fit: como medir e evoluir',
  'Transformação digital em empresas tradicionais', 'Arquitetura corporativa e mapa de capacidades',
  'Cloud economics e FinOps executivo', 'Estratégia de cibersegurança para o board (CISO e CEO)',
  'Zero Trust e gestão de riscos cibernéticos', 'Gestão de crises e resposta a incidentes graves',
  'Continuidade de negócios e recuperação de desastres', 'LGPD, compliance e privacidade como vantagem competitiva',
  'Ética em IA e governança algorítmica', 'Inovação corporativa: labs, intrapreneurship e aquisições',
  'Gestão de fornecedores e SLA estratégicos', 'KPIs executivos de TI e painéis de gestão',
  'Planejamento estratégico de 3 a 5 anos em tecnologia', 'Gestão de portfólio de projetos e produtos',
  'Finanças para líderes técnicos: demonstrativos e fluxo de caixa', 'Vendas B2B e go-to-market para produtos técnicos',
  'Marketing executivo e posicionamento de marca em TI', 'Experiência do cliente como vantagem estratégica',
  'Operações e excelência operacional (SRE, ITIL e além)', 'Gestão de mudanças e adoção tecnológica',
  'Segurança da informação como habilitadora de negócios', 'Privacidade e confiança do cliente',
  'Estratégia de dados e IA para a empresa', 'Modernização de legado sem parar o negócio',
  'Diversidade, equidade e inclusão em equipes técnicas', 'Mentoria e formação de novos líderes',
  'Gestão de desempenho e feedback contínuo', 'Cultura de experimentação e aprendizagem com erros',
  'Ética, integridade e tomada de decisão sob pressão', 'Relacionamento com investidores e mercado',
  'Comunicação de crise e reputação', 'Carreira executiva: networking e posicionamento',
  'Conselhos consultivos e mentoria executiva', 'Internacionalização e expansão global',
  'Estratégia de segurança nacional e setor público em TI', 'Startups de cibersegurança: produto e mercado',
  'Métricas de segurança para o conselho (KRIs)', 'Cultura de segurança e conscientização organizacional',
  'Continuidade de receita diante de ataques e vazamentos', 'Do código ao board: a ponte entre técnica e estratégia'
];
const CEO_CATS = new Set(['Programação', 'Tecnologia', 'Infraestrutura', 'Segurança', 'Negócios', 'Ciência', 'Engenharia', 'Games', 'Design', 'Produtividade', 'Marketing', 'Faculdade']);
{
  const techPool = [];
  for (const c of ALL) {
    if (c.id === CEO_ID) continue;
    if (c.id.startsWith('hx-') || c.id.startsWith('cx-')) continue;   // catálogo novo não entra no pool do CEO
    if (!CEO_CATS.has(c.category)) continue;
    for (const u of (UNITS[c.id] || [])) techPool.push(u);
  }
  const curated = CEO_TOPICS.slice();
  const pool = [];
  for (let i = 0; i < techPool.length; i++) {
    pool.push(techPool[i]);
    if (i % 34 === 33 && curated.length) pool.push({ t: curated.shift(), src: null, i: -1 });
  }
  while (curated.length) pool.push({ t: curated.shift(), src: null, i: -1 });
  UNITS[CEO_ID] = pool;
  console.log('Pool CEO:', pool.length, 'tópicos (' + techPool.length + ' de cursos técnicos + tópicos executivos)');
}

// ---------- 3c. Matérias de Harvard: pool = tópicos reais (mix) + tópicos curados ----------
for (const def of HARVARD_DEFS) {
  const mixUnits = [];
  let totalMix = 0;
  for (const m of def.mix) totalMix += (UNITS[m] || []).length;
  const MAX_MIX = 420;
  const stride = totalMix > MAX_MIX ? Math.max(1, Math.ceil(totalMix / MAX_MIX)) : 1;
  let idx = 0;
  for (const m of def.mix) {
    for (const u of (UNITS[m] || [])) {
      if (idx % stride === 0) mixUnits.push(u);
      idx++;
    }
  }
  const curated = def.topics.map(t => ({ t, src: null, i: -1 }));
  const merged = [];
  let ci = 0;
  for (let i = 0; i < mixUnits.length; i++) {
    merged.push(mixUnits[i]);
    if (i % 5 === 4 && ci < curated.length) merged.push(curated[ci++]);
  }
  while (ci < curated.length) merged.push(curated[ci++]);
  UNITS[def.id] = merged;
  console.log('Pool Harvard', def.id + ':', merged.length, 'tópicos (' + mixUnits.length + ' de cursos reais + ' + curated.length + ' curados)');
}

// ---------- 3d. Catálogo de 518 cursos: pool = tópicos curados da área (rotacionados) + tópicos reais de cursos relacionados ----------
let catalogPoolTotal = 0;
const mixCache = new Map();   // lista de cursos → mixUnits (reaproveita quando o mix do domínio é compartilhado)
function mixUnitsFor(mixList) {
  const key = mixList.join('|');
  if (mixCache.has(key)) return mixCache.get(key);
  let totalMix = 0;
  for (const m of mixList) totalMix += (UNITS[m] || []).length;
  const MAX_MIX = 240;
  const stride = totalMix > MAX_MIX ? Math.max(1, Math.ceil(totalMix / MAX_MIX)) : 1;
  const out = [];
  let idx = 0;
  for (const m of mixList) {
    for (const u of (UNITS[m] || [])) {
      if (u.src && u.src.startsWith('ctd-')) { idx++; continue; }   // ignora aberturas do próprio catálogo
      if (idx % stride === 0) out.push(u);
      idx++;
    }
  }
  mixCache.set(key, out);
  return out;
}
for (const dom of CATALOG_DOMAINS) {
  let poolMin = Infinity, poolMax = 0, perCourseMix = 0;
  dom.courses.forEach((co, ci) => {
    const own = Array.isArray(co.mix) && co.mix.length;
    if (own) perCourseMix++;
    // ownOnly: cursos profissionais (Medicina, Kali, Servidores, Ferramentas)
    // usam 100% dos tópicos curados da própria área — currículo coeso, sem
    // misturar tópicos genéricos de outros cursos.
    const mixUnits = dom.ownOnly ? [] : mixUnitsFor(own ? co.mix : dom.mix);
    const rotated = dom.topics.map((t, k) => ({ t: dom.topics[(k + ci * 5) % dom.topics.length], src: null, i: -1 }));
    const shift = mixUnits.length ? (ci * 11) % mixUnits.length : 0;
    const rotMix = mixUnits.slice(shift).concat(mixUnits.slice(0, shift));
    const merged = [];
    let ti = 0;
    for (let i = 0; i < rotMix.length; i++) {
      merged.push(rotMix[i]);
      if (i % 4 === 3 && ti < rotated.length) merged.push(rotated[ti++]);
    }
    while (ti < rotated.length) merged.push(rotated[ti++]);
    UNITS[co.id] = merged;
    catalogPoolTotal += merged.length;
    if (merged.length < poolMin) poolMin = merged.length;
    if (merged.length > poolMax) poolMax = merged.length;
  });
  console.log('Pool catálogo', dom.key + ':', dom.courses.length, 'cursos |', dom.topics.length, 'tópicos curados' + (perCourseMix ? ' | mix individual em ' + perCourseMix + ' cursos' : '') + ' | pool ' + poolMin + '–' + poolMax);
}
console.log('Pool catálogo total:', catalogPoolTotal, 'tópicos em', CATALOG_DOMAINS.reduce((a, d) => a + d.courses.length, 0), 'cursos');

// Metas de aulas por curso: padrão 300 (4 × 75); Python 2.016; cs50x 2.000; CEO 5.000.
const TARGETS = { python: 2016, cs50x: 2000, [CEO_ID]: CEO_TARGET };

// ---------- 4. Monta as grades ----------
const LEVELS = ['básico', 'intermediário', 'avançado', 'sênior'];
const LEVEL_PHASE = { 'básico': 1, 'intermediário': 2, 'avançado': 3, 'sênior': 4 };
// Fase 4: 1 videoaula a cada 10 aulas em todos os cursos (30 por curso de 300;
// 200 no CS50x; 288 no Python; 500 no CEO), preservando 3 laboratórios por ciclo.
const PATTERN = ['teoria', 'lab', 'videoaula', 'exercicios', 'lab', 'caso', 'teoria', 'lab', 'revisao', 'projeto'];
const TITLE_PREFIX = {
  teoria: 'Teoria',
  lab: 'Laboratório',
  videoaula: 'Videoaula',
  exercicios: 'Lista de exercícios',
  projeto: 'Projeto',
  revisao: 'Revisão',
  caso: 'Estudo de caso'
};
const TITLE_SUFFIX = {
  teoria: '',
  lab: ' — prática guiada',
  videoaula: ' — aula narrada com slides',
  exercicios: ' (com gabarito)',
  projeto: ' — construa e entregue',
  revisao: ' — simulado e mapa mental',
  caso: ' na prática'
};

const LABEL = { teoria: 'Teoria', lab: 'Laboratório', videoaula: 'Videoaula', exercicios: 'Exercícios', projeto: 'Projeto', revisao: 'Revisão', caso: 'Estudo de caso' };

function makeStub(course, kind, level, phase, unitGlobalIdx, counters, idPrefix) {
  counters[kind] = (counters[kind] || 0) + 1;
  const n = counters[kind];
  const topic = unitGlobalIdx >= 0 ? UNITS[course.id][unitGlobalIdx].t : course.name;
  const title = `${TITLE_PREFIX[kind]} ${String(n).padStart(2, '0')} · ${topic}${TITLE_SUFFIX[kind]}`;
  return {
    id: '',
    title,
    level,
    kind,
    u: unitGlobalIdx,
    ph: phase,
    _n: n
  };
}

const GRADES = {};   // courseId → [ {ref} | stub ]
let totalGenerated = 0;

for (const c of ALL) {
  const units = UNITS[c.id];
  const counters = {};
  let gid = 0;
  let out = [];

  const target = TARGETS[c.id] || 300;
  const perPhase = Math.round(target / 4);

  if (c.id === 'python') {
    // Python: 32 aulas principais (deep escritas à mão) + 62 companheiras por aula = 2.016 aulas
    // (teoria, laboratório, exercícios, projeto, revisão e estudo de caso em cada tópico).
    const KINDS = ['lab', 'exercicios', 'videoaula', 'projeto', 'revisao', 'caso', 'teoria'];
    const companions = Math.round(target / c.lessons.length) - 1;   // 62
    c.lessons.forEach((l, idx) => {
      const phase = LEVEL_PHASE[l.level] || 1;
      out.push({ ref: l.id, lv: l.level });
      const pool = units.map((u, i) => i).filter(i => units[i].src === l.id);
      for (let k = 0; k < companions; k++) {
        const kind = KINDS[k % KINDS.length];
        let ui;
        if (pool.length) ui = pool[k % pool.length];
        else ui = units.length ? (idx * 62 + k) % units.length : -1;
        const stub = makeStub(c, kind, l.level, phase, ui, counters);
        gid++;
        stub.id = 'py-x' + gid;
        out.push(stub);
        totalGenerated++;
      }
    });
  } else if (c.id === CEO_ID) {
    // Mega curso CEO de TI: 4 fases × 1.250 aulas = 5.000 aulas (todas geradas,
    // com tópicos do pool técnico + tópicos executivos curados).
    const unitCount = units.length;
    for (let p = 0; p < 4; p++) {
      const phase = p + 1;
      const level = LEVELS[p];
      for (let k = 0; k < perPhase; k++) {
        const kind = PATTERN[(k + p * 3) % PATTERN.length];
        const ui = unitCount ? (p * perPhase + k * 3) % unitCount : -1;
        const stub = makeStub(c, kind, level, phase, ui, counters);
        gid++;
        stub.id = CEO_ID + '-x' + gid;
        out.push(stub);
        totalGenerated++;
      }
    }
  } else {
    // Genéricos: 4 fases × 75 = 300 aulas (cs50x: 4 × 500 = 2.000 aulas)
    const groups = [[], [], [], []];
    for (const l of c.lessons) {
      const ph = LEVEL_PHASE[l.level] || 1;
      groups[Math.min(3, ph - 1)].push(l);
    }
    // se alguma fase tiver mais aulas existentes do que a cota, transborda para a próxima
    for (let p = 0; p < 4; p++) {
      while (groups[p].length > perPhase && p < 3) groups[p + 1].unshift(groups[p].pop());
    }
    const unitCount = units.length;
    for (let p = 0; p < 4; p++) {
      const phase = p + 1;
      const level = LEVELS[p];
      for (const l of groups[p]) out.push({ ref: l.id, lv: l.level || level });
      const need = Math.max(0, perPhase - groups[p].length);
      const offset = unitCount ? Math.floor(p * unitCount / 4) : 0;
      for (let k = 0; k < need; k++) {
        const kind = PATTERN[(k + p * 3) % PATTERN.length];
        let ui = -1;
        if (unitCount) ui = (offset + k) % unitCount;
        const stub = makeStub(c, kind, level, phase, ui, counters);
        gid++;
        stub.id = c.id + '-x' + gid;
        out.push(stub);
        totalGenerated++;
      }
    }
  }

  GRADES[c.id] = out.map(item => {
    if (item.ref) return { ref: item.ref, lv: item.lv };
    return { id: item.id, title: item.title, level: item.level, kind: item.kind, u: item.u, ph: item.ph };
  });
}

// ---------- 5. Normaliza durações (mín. 240 dias = 8 meses) e tags "N aulas · N dias" ----------
// Python e CEO mantêm 300 dias (flagship). Todos os demais passam a 240 dias
// (120 aulas × 2 dias por aula) para durar meses de estudo, não dias.
let changedFiles = 0;
for (const f of courseFiles) {
  const p = path.join(JS_DIR, f);
  let code = fs.readFileSync(p, 'utf8');
  const orig = code;
  code = code.replace(/duration: '(\d+) dias'/g, (m, n) => {
    const v = parseInt(n, 10);
    return v >= 300 ? m : "duration: '240 dias'";
  });
  code = code.replace(/tag: '(\d+) aulas · \d+ dias'/g, "tag: '120 aulas · 240 dias'");
  if (code !== orig) { fs.writeFileSync(p, code, 'utf8'); changedFiles++; }
}

// ---------- 6. Gera data-university.js (formato compacto) ----------
// Unidades viram tuplas [topico, src, i] e as aulas geradas viram tuplas
// [id, titulo, lvIdx, kindIdx, u, ph]. Isso corta ~30% do arquivo e acelera
// o parse/apply no renderer (650 cursos, 200 mil+ aulas).
function jsonCompact(obj) { return JSON.stringify(obj); }
const LEVEL_IDX = { 'básico': 0, 'intermediário': 1, 'avançado': 2, 'sênior': 3 };
const KIND_IDX = { teoria: 0, lab: 1, exercicios: 2, projeto: 3, revisao: 4, caso: 5, videoaula: 6 };
const compactUnits = {};
for (const id of Object.keys(UNITS)) {
  compactUnits[id] = UNITS[id].map(u => [u.t, u.src || null, u.i]);
}
const compactGrades = {};
for (const id of Object.keys(GRADES)) {
  compactGrades[id] = GRADES[id].map(it => it.ref
    ? { ref: it.ref, lv: it.lv }
    : [it.id, it.title, LEVEL_IDX[it.level], KIND_IDX[it.kind], it.u, it.ph]);
}
const lines = [];
lines.push('/* ============ DADOS DA EXPANSÃO UNIVERSITÁRIA (GERADO — FORMATO COMPACTO) ============');
lines.push('   NÃO EDITE À MÃO — regenere com: node scripts/build-university.js');
lines.push('   UNIVERSITY_UNITS[courseId] = [ [topico, src, i], ... ] (tópicos extraídos das aulas deep).');
lines.push('   UNIVERSITY_LESSONS[courseId] = grade completa: {ref, lv} para aulas existentes e');
lines.push('   [id, titulo, nivelIdx, tipoIdx, u, ph] para aulas geradas.');
lines.push('   Níveis: 0 básico, 1 intermediário, 2 avançado, 3 sênior.');
lines.push('   Tipos: 0 teoria, 1 lab, 2 exercicios, 3 projeto, 4 revisao, 5 caso, 6 videoaula.');
lines.push('   O conteúdo longo de cada aula gerada é montado sob demanda por university.js.');
lines.push('=========================================================================================== */');
lines.push('');
lines.push('const UNIVERSITY_UNITS = ' + jsonCompact(compactUnits) + ';');
lines.push('');
lines.push('const UNIVERSITY_LESSONS = {');
const ids = Object.keys(compactGrades);
ids.forEach((id, idx) => {
  lines.push('  ' + JSON.stringify(id) + ': ' + jsonCompact(compactGrades[id]) + (idx < ids.length - 1 ? ',' : ''));
});
lines.push('};');
lines.push('');
const files_out = 'renderer/js/data-university.js';
fs.writeFileSync(path.join(ROOT, files_out), lines.join('\n'), 'utf8');

// ---------- 7. Relatório ----------
const counts = ids.map(id => ({ id, n: GRADES[id].length, gen: GRADES[id].filter(x => !x.ref).length, units: UNITS[id].length }));
const minN = Math.min(...counts.map(c => c.n));
console.log('Cursos:', ids.length, '| aulas totais:', counts.reduce((a, c) => a + c.n, 0), '| aulas geradas:', totalGenerated);
console.log('Mínimo de aulas por curso:', minN, '| máximo:', Math.max(...counts.map(c => c.n)), '(' + counts.reduce((a, c) => c.n > a.n ? c : a).id + ')');
console.log('Unidades (tópicos) extraídas:', ids.reduce((a, id) => a + UNITS[id].length, 0));
console.log('Arquivos com duração/tag normalizadas:', changedFiles);
console.log('Saída:', files_out, '(' + Math.round(fs.statSync(path.join(ROOT, files_out)).size / 1024) + ' KB)');
if (missingDeep.length) console.log('⚠ deep faltando:', missingDeep.length);
const under100 = counts.filter(c => c.n < 100);
if (under100.length) console.log('⚠ cursos com menos de 100 aulas:', under100.map(c => c.id + '=' + c.n).join(', '));
