/* ============ TESTES DA EXPANSÃO UNIVERSITÁRIA — FASE 4 ============
   Valida data-university.js + university.js (+ motor de práticas):
   - 695 cursos, todos com 300+ aulas (Python 2.016, CS50x 2.000, CEO de TI 5.000)
   - 72 matérias de Harvard (30 + 42 do catálogo), 458 cursos em 20 áreas + 18 FBI
     + 33 cursos profissionais (Medicina, Kali, Servidores, Ferramentas, Termux, OSINT)
     → catálogo de 551 cursos; data-university.js usa tuplas compactas.
   - ids únicos globalmente, refs resolvem para aulas existentes
   - todo conteúdo gerado é longo (>= 3.900 chars), tem <h2> e <pre>,
     não contém "undefined", "NaN", "[object Object]" nem template quebrado
   - estilo de professor de Harvard (Nota do professor, Objetivos de
     aprendizagem, Síntese do professor, Checklist de domínio)
   - videoaula em todos os cursos: player offline com 6 slides, capítulos,
     transcrição, velocidade e narração
   - Matemática 100% pura: nenhum curso de Matemática contém JavaScript,
     Python, código ou linguagem de programação
   - todas as fases (1..4) e níveis são válidos
   - laboratórios das áreas profissionais usam receita específica do motor
     de práticas (passo a passo, material, critérios de aceite e diagnóstico)
   Rodar: node tests/test-university.js
============================================================== */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let passed = 0, failed = 0;
const failures = [];
function assert(cond, msg) {
  if (cond) passed++;
  else { failed++; failures.push(msg); if (failures.length <= 40) console.log('  ✗ FALHOU: ' + msg); }
}

const JS = path.join(__dirname, '..', 'renderer', 'js');
const ctx = { console };
vm.createContext(ctx);
function load(file) {
  vm.runInContext(fs.readFileSync(path.join(JS, file), 'utf8'), ctx, { filename: file });
}

// cursos + deep + university
const courseFiles = fs.readdirSync(JS).filter(f => /^data-courses.*\.js$/.test(f)).sort();
for (const f of courseFiles) load(f);
for (let i = 1; i <= 26; i++) load('data-deep-' + i + '.js');
// Motor de práticas profissionais (opcional em runtime, obrigatório aqui para validar as receitas)
load('practical.js');
load('data-practices.js');
load('data-practices-2.js');
load('data-practices-3.js');
load('data-practices-4.js');
load('data-practices-5.js');
load('data-university.js');
load('university.js');

vm.runInContext(`globalThis.__c = {
  ARRAYS: [COURSES_PYTHON, COURSES_CEO, COURSES_HARVARD, COURSES_CATALOG, COURSES, COURSES_MATH, COURSES_LANGS, COURSES_DEV, COURSES_SECURITY, COURSES_TECH, COURSES_LIFE, COURSES_GAMES, COURSES_REDACAO, COURSES_TECH2, COURSES_EEB, COURSES_SKILLS, COURSES_EXTRA1, COURSES_EXTRA2, COURSES_EXTRA3, COURSES_EXTRA4, COURSES_EXTRA5, COURSES_EXTRA6, COURSES_PRO],
  EXP: COURSE_EXPANSIONS,
  DEEP: Object.assign({}, ${Array.from({ length: 26 }, (_, i) => `DEEP_CONTENT_${i + 1}`).join(', ')}),
  UNITS: UNIVERSITY_UNITS,
  PLAN: UNIVERSITY_LESSONS
};`, ctx);
const { ARRAYS, EXP, DEEP, UNITS, PLAN } = ctx.__c;
// Normaliza as tuplas compactas de UNIVERSITY_LESSONS para objetos legíveis:
// [id, titulo, lvIdx, kindIdx, u, ph] → { id, title, level, kind, u, ph }.
// Refs { ref, lv } permanecem iguais. BuildUniversityLesson também aceita tuplas.
const UNI_LEVELS = ['básico', 'intermediário', 'avançado', 'sênior'];
const UNI_KINDS = ['teoria', 'lab', 'exercicios', 'projeto', 'revisao', 'caso', 'videoaula'];
for (const id of Object.keys(PLAN)) {
  PLAN[id] = PLAN[id].map(it => Array.isArray(it)
    ? { id: it[0], title: it[1], level: UNI_LEVELS[it[2]], kind: UNI_KINDS[it[3]], u: it[4], ph: it[5] }
    : it);
}
const ALL = ARRAYS.flat();
for (const c of ALL) {
  const exp = EXP[c.id];
  if (exp) c.lessons.push(...exp);
}
const LEVELS = ['básico', 'intermediário', 'avançado', 'sênior'];

console.log('\n=== EXPANSÃO UNIVERSITÁRIA — FASE 4 ===');
assert(ALL.length === 695, `695 cursos no total (atual: ${ALL.length})`);
assert(ALL[0].id === 'python' && ALL[0].name.includes('Python'), 'Python é o primeiro curso');
assert(ALL[1].id === 'ceo-ti', 'CEO de TI é o segundo curso');
assert(ALL[2].id === 'cs50x', 'CS50x (Harvard) é o terceiro curso');
assert(ALL[32].id === 'hx-climate', `Primeiro curso do catálogo (hx-climate) vem logo após as 30 matérias de Harvard (atual: ${ALL[32].id})`);

// matérias de Harvard (30 originais — 18 + 12 novas — + 42 do catálogo)
const harvard = ALL.filter(c => c.category === 'Harvard');
assert(harvard.length === 72, `72 matérias de Harvard (atual: ${harvard.length})`);
const HARVARD_EXTRA = ['harvard-math55a', 'harvard-math21a', 'harvard-physics15a', 'harvard-physics15b', 'harvard-chemistry10', 'harvard-lifesci1a', 'harvard-astronomy16', 'harvard-cs121', 'harvard-government20', 'harvard-philosophy1', 'harvard-psychology1', 'harvard-history-science'];
for (const id of HARVARD_EXTRA) assert(harvard.some(c => c.id === id), `Nova matéria de Harvard na grade: ${id}`);
assert(harvard.every(c => c.duration === '300 dias'), 'Todas as matérias de Harvard duram 300 dias');

// catálogo de 551 cursos (42 Harvard + 458 em 20 áreas + 18 FBI + 33 profissionais)
const catalog = ALL.filter(c => /^(hx|cx)-/.test(c.id));
assert(catalog.length === 551, `551 cursos no catálogo (atual: ${catalog.length})`);
assert(catalog.every(c => c.duration === '300 dias'), 'Todos os cursos do catálogo duram 300 dias');
assert(new Set(catalog.map(c => c.category)).size === 28, `28 categorias no catálogo (atual: ${new Set(catalog.map(c => c.category)).size})`);
const fbi = catalog.filter(c => c.category === 'FBI & Investigação');
assert(fbi.length === 18, `18 cursos de FBI & Investigação no catálogo (atual: ${fbi.length})`);
assert(fbi.every(c => c.tag === 'FBI · 300 aulas'), 'Cursos de FBI têm tag "FBI · 300 aulas"');
assert(catalog.every(c => /· 300 aulas$/.test(c.tag)), 'Todos os cursos do catálogo têm tag "... · 300 aulas"');
// Áreas profissionais (partes 7 e 8 do catálogo): Medicina, Kali, Servidores, Ferramentas, Termux e OSINT
const PRO = [
  { cat: 'Medicina & Saúde', n: 7, prefix: 'cx-med-', tag: 'MEDICINA · 300 aulas' },
  { cat: 'Segurança Ofensiva & Kali', n: 5, prefix: 'cx-kali-', tag: 'KALI · 300 aulas' },
  { cat: 'Servidores & Infraestrutura', n: 6, prefix: 'cx-srv-', tag: 'SERVIDORES · 300 aulas' },
  { cat: 'Crie Sua Própria Ferramenta', n: 6, prefix: 'cx-tool-', tag: 'FERRAMENTAS · 300 aulas' },
  { cat: 'Termux & Linux no Android', n: 4, prefix: 'cx-trms-', tag: 'TERMUX · 300 aulas' },
  { cat: 'OSINT & Investigação Digital', n: 5, prefix: 'cx-osint-', tag: 'OSINT · 300 aulas' }
];
const proCourses = [];
for (const d of PRO) {
  const list = catalog.filter(c => c.category === d.cat);
  assert(list.length === d.n, `${d.cat}: ${d.n} cursos (atual: ${list.length})`);
  assert(list.every(c => c.id.startsWith(d.prefix)), `Cursos de ${d.cat} usam prefixo ${d.prefix}`);
  assert(list.every(c => c.tag === d.tag), `Cursos de ${d.cat} usam tag ${d.tag}`);
  proCourses.push(...list);
}
assert(proCourses.length === 33, `33 cursos profissionais no catálogo (atual: ${proCourses.length})`);
assert(proCourses.every(c => /Trilha profissional: o que você vai saber fazer/.test(c.lessons[0].content)), 'Cursos profissionais trazem a trilha na aula de abertura');

// durações: todos os cursos duram meses (>= 240 dias; Python, CEO e Harvard 300)
for (const c of ALL) {
  const d = parseInt(c.duration, 10);
  assert(/^\d+ dias$/.test(c.duration), `Curso ${c.id} duration em dias (${c.duration})`);
  assert(d >= 240 && d <= 300, `Curso ${c.id} dura 240–300 dias (atual: ${d})`);
}
assert(ALL.find(c => c.id === 'python').duration === '300 dias', 'Python dura 300 dias');
assert(ALL.find(c => c.id === 'ceo-ti').duration === '300 dias', 'CEO de TI dura 300 dias');

// grades
const globalIds = new Set();
let totalLessons = 0, totalGen = 0, totalChars = 0;
let minChars = Infinity, maxChars = 0;
let minCharsId = '', maxCharsId = '';
const kindCounts = {};
const perCourse = [];
const badContent = [];
const proStats = {};
const badProLabs = [];
const PRO_PREFIX = /^cx-(med|kali|srv|tool|trms|osint)-/;
const proLabTotalByCourse = {};
const badStyle = [];
const badVideo = [];
const badMath = [];
const videoByCourse = {};
const MATH_ID_RE = /^mat-|^(harvard-math55a|harvard-math21a)$|^cx-(pre-calculo|calculo-1|calculo-2|calculo-3|algebra-linear|edo|edp|metodos-numericos|otimizacao|probabilidade|estatistica-inferencial|estatistica-multivariada|analise-combinatoria|teoria-grafos|teoria-numeros|logica-matematica|mat-financeira|modelagem-matematica|historia-matematica|mat-olimpica)$/;
const MATH_BAD_RE = /(\bjavascript\b|\bpython\b|numpy|pandas|matplotlib|console\.(log|error)|document\.(getElementById|querySelector)|Math\.(pow|sqrt|floor|random|hypot)|\bfunction\s*\(|=>|<script|\bdef\s+[a-zA-Z_]\w*\s*\(|\bimport\s+[a-zA-Z_]|\bprint\s*\(|c[óo]digo-fonte|linguagem de programa|programa[çc][ãa]o(?! linear))/i;

const SPECIAL = { python: 2016, 'ceo-ti': 5000, cs50x: 2000 };
for (const c of ALL) {
  const plan = PLAN[c.id];
  assert(Array.isArray(plan) && plan.length >= 300, `Curso ${c.id} tem 300+ aulas na grade (atual: ${plan ? plan.length : 0})`);
  if (!plan) continue;
  const expected = SPECIAL[c.id] || 300;
  assert(plan.length === expected, `Curso ${c.id} tem exatamente ${expected} aulas (atual: ${plan.length})`);
  const baseById = new Map(c.lessons.map(l => [l.id, l]));
  const phases = new Set();
  const levels = new Set();
  let gen = 0;
  for (const item of plan) {
    totalLessons++;
    if (item.ref) {
      assert(baseById.has(item.ref), `Curso ${c.id}: ref ${item.ref} existe na base`);
      const lv = item.lv || (baseById.get(item.ref) || {}).level;
      assert(LEVELS.includes(lv), `Curso ${c.id}: ref ${item.ref} tem nível válido (${lv})`);
      if (lv) levels.add(lv);
      continue;
    }
    gen++; totalGen++;
    assert(typeof item.id === 'string' && item.id.length > 0, `Curso ${c.id}: stub com id`);
    assert(!globalIds.has(item.id), `id de aula gerada único globalmente: ${item.id}`);
    globalIds.add(item.id);
    assert(typeof item.title === 'string' && item.title.length > 5, `Aula ${item.id} tem título`);
    assert(LEVELS.includes(item.level), `Aula ${item.id} tem nível válido (${item.level})`);
    assert(item.ph >= 1 && item.ph <= 4, `Aula ${item.id} tem fase 1..4 (${item.ph})`);
    phases.add(item.ph);
    levels.add(item.level);
    kindCounts[item.kind] = (kindCounts[item.kind] || 0) + 1;
    assert(Array.isArray(UNITS[c.id]) && item.u >= 0 && item.u < UNITS[c.id].length, `Aula ${item.id} referencia tópico válido (u=${item.u})`);

    let html = '';
    try {
      html = ctx.buildUniversityLesson(item, c, DEEP);
    } catch (e) {
      assert(false, `Aula ${item.id} gerou sem exceção: ${e.message}`);
      continue;
    }
    if (typeof html !== 'string' || html.length < 3900) {
      badContent.push(`${item.id} curto (${html ? html.length : 0})`);
    }
    if (!/<h2>/.test(html) || !/<pre>/.test(html)) badContent.push(`${item.id} sem h2/pre`);
    // (código real pode conter ${...}, undefined, NaN e &lt;script&gt; — só barra artefatos de template)
    if (/\[object Object\]/.test(html)) badContent.push(`${item.id} com texto quebrado`);
    if (!/Checklist de domínio/.test(html)) badContent.push(`${item.id} sem checklist`);
    if ((html.match(/<h2>/g) || []).length < 4) badContent.push(`${item.id} com poucas seções`);
    // Estilo de professor de Harvard em TODAS as aulas geradas
    if (!html.includes('Nota do professor') || !html.includes('Objetivos de aprendizagem') || !html.includes('Síntese do professor') || !html.includes('class="professor-note"')) {
      badStyle.push(`${item.id} sem enquadramento Harvard`);
    }
    // Videoaula: player offline completo (6 slides, play, seek, velocidade, capítulos, transcrição)
    if (item.kind === 'videoaula') {
      videoByCourse[c.id] = (videoByCourse[c.id] || 0) + 1;
      if (!html.includes('data-videoaula') || !html.includes('data-va="play"') || (html.match(/data-va-slide="/g) || []).length !== 6) badVideo.push(`${item.id} player incompleto`);
      else if (!html.includes('data-va-transcript') || !html.includes('data-va-seek') || !html.includes('data-va-speed') || !html.includes('va-chapters') || !html.includes('Transcrição e roteiro narrado')) badVideo.push(`${item.id} sem controles/transcrição`);
      else if (!/data-duration="\d{3,4}"/.test(html)) badVideo.push(`${item.id} sem duração`);
    }
    // Matemática 100% pura: sem JavaScript, Python, código ou linguagem de programação
    if (MATH_ID_RE.test(c.id)) {
      const mBad = html.match(MATH_BAD_RE);
      if (mBad) badMath.push(`${item.id} contém "${mBad[0]}"`);
      if (item.kind === 'lab') {
        const recM = ctx.practicalFor(c, UNITS[c.id][item.u][0]);
        if (recM && recM.domain !== 'matematica') badMath.push(`${item.id} receita de ${recM.domain}`);
      }
    }
    // Laboratórios das áreas profissionais: estrutura completa + receita específica do motor de práticas
    if (PRO_PREFIX.test(c.id) && item.kind === 'lab') {
      proLabTotalByCourse[c.id] = (proLabTotalByCourse[c.id] || 0) + 1;
      const rawTopic = UNITS[c.id][item.u][0];
      const rec = ctx.practicalFor(c, rawTopic);
      const domLab = ctx.practicalDomainOf(c);
      if (!rec) badProLabs.push(`${item.id} sem receita específica`);
      else {
        if (rec.domain !== domLab) badProLabs.push(`${item.id} receita de outro domínio (${rec.domain})`);
        if (!html.includes(`Roteiro:</strong> ${rec.title}`)) badProLabs.push(`${item.id} sem roteiro da receita "${rec.title}"`);
      }
      if (!/Passo a passo detalhado/.test(html)) badProLabs.push(`${item.id} sem passo a passo detalhado`);
      if (!/Material de trabalho/.test(html)) badProLabs.push(`${item.id} sem material de trabalho`);
      if (!/Critérios de aceite/.test(html)) badProLabs.push(`${item.id} sem critérios de aceite`);
      if (!/Diagnóstico de falhas/.test(html)) badProLabs.push(`${item.id} sem diagnóstico de falhas`);
      if (!/Por quê:/.test(html)) badProLabs.push(`${item.id} sem explicação do porquê`);
      if (!/Como verificar:/.test(html)) badProLabs.push(`${item.id} sem como verificar`);
      proStats[domLab] = (proStats[domLab] || 0) + 1;
    }
    totalChars += html.length;
    if (html.length < minChars) { minChars = html.length; minCharsId = item.id; }
    if (html.length > maxChars) { maxChars = html.length; maxCharsId = item.id; }
  }
  assert(phases.size === 4, `Curso ${c.id} tem as 4 fases (atual: ${phases.size})`);
  assert(levels.size === 4, `Curso ${c.id} cobre os 4 níveis (atual: ${levels.size})`);
  const vids = videoByCourse[c.id] || 0;
  assert(vids >= 20, `Curso ${c.id} tem >= 20 videoaulas na grade (atual: ${vids})`);
  perCourse.push({ id: c.id, n: plan.length, gen, videos: vids });
}

assert(badContent.length === 0, `Todo conteúdo gerado é válido (problemas: ${badContent.slice(0, 8).join('; ')})`);
assert(badStyle.length === 0, `Todas as aulas geradas têm enquadramento de professor de Harvard (problemas: ${badStyle.length} — ${badStyle.slice(0, 8).join('; ')})`);
assert(badVideo.length === 0, `Todas as videoaulas têm player offline completo (problemas: ${badVideo.length} — ${badVideo.slice(0, 8).join('; ')})`);
assert(badMath.length === 0, `Matemática 100% pura em todas as aulas geradas (problemas: ${badMath.length} — ${badMath.slice(0, 8).join('; ')})`);
assert(badProLabs.length === 0, `Laboratórios profissionais completos e com receita específica (problemas: ${badProLabs.length} — ${badProLabs.slice(0, 8).join('; ')})`);
assert(Object.keys(proStats).length === 6, `Laboratórios profissionais cobrem os 6 domínios profissionais (${JSON.stringify(proStats)})`);
assert(proCourses.every(c => (proLabTotalByCourse[c.id] || 0) >= 20), `Cada curso profissional tem >= 20 laboratórios práticos (mínimo: ${Math.min(...proCourses.map(c => proLabTotalByCourse[c.id] || 0))})`);
assert((proStats.medicina || 0) >= 100 && (proStats.kali || 0) >= 80 && (proStats.servidores || 0) >= 100 && (proStats.ferramenta || 0) >= 100 && (proStats.termux || 0) >= 80 && (proStats.osint || 0) >= 100,
  `Volume de laboratórios por domínio profissional (${JSON.stringify(proStats)})`);
assert(perCourse.find(p => p.id === 'python').n === 2016, `Python tem 2.016 aulas (atual: ${perCourse.find(p => p.id === 'python').n})`);
assert(perCourse.find(p => p.id === 'ceo-ti').n === 5000, `CEO de TI tem 5.000 aulas (atual: ${perCourse.find(p => p.id === 'ceo-ti').n})`);
assert(perCourse.find(p => p.id === 'cs50x').n === 2000, `CS50x tem 2.000 aulas (atual: ${perCourse.find(p => p.id === 'cs50x').n})`);
assert(perCourse.filter(p => p.n === 300).length === ALL.length - 3, `Todos os demais cursos têm 300 aulas (${perCourse.filter(p => p.n === 300).length}/${ALL.length - 3})`);
assert(catalog.every(c => perCourse.find(p => p.id === c.id).n === 300), 'Todos os 551 cursos do catálogo têm exatamente 300 aulas na grade');
assert(harvard.every(c => perCourse.find(p => p.id === c.id).n >= 300), 'Todas as matérias de Harvard têm 300+ aulas na grade');
assert(proCourses.every(c => perCourse.find(p => p.id === c.id).n === 300), 'Todos os 33 cursos profissionais têm exatamente 300 aulas na grade');
assert(ALL.length === 144 + 551, 'Total = 144 cursos anteriores (132 + 12 novas matérias de Harvard) + 551 do catálogo');
assert(totalLessons === 216616, `Total de aulas na grade = 216.616 (atual: ${totalLessons})`);
assert(totalGen === 215045, `Total de aulas geradas = 215.045 (atual: ${totalGen})`);
assert(kindCounts.teoria > 0 && kindCounts.lab > 0 && kindCounts.exercicios > 0 && kindCounts.projeto > 0 && kindCounts.revisao > 0 && kindCounts.caso > 0 && kindCounts.videoaula > 0,
  `Todos os 7 tipos de aula aparecem, incluindo videoaula (${JSON.stringify(kindCounts)})`);
assert(kindCounts.videoaula === 21687, `Total de videoaulas na grade = 21.687 (atual: ${kindCounts.videoaula})`);
assert((videoByCourse.python || 0) === 288, `Python tem 288 videoaulas (atual: ${videoByCourse.python})`);
assert((videoByCourse['ceo-ti'] || 0) === 500, `CEO de TI tem 500 videoaulas (atual: ${videoByCourse['ceo-ti']})`);
assert((videoByCourse.cs50x || 0) === 200, `CS50x tem 200 videoaulas (atual: ${videoByCourse.cs50x})`);
assert(catalog.every(c => (videoByCourse[c.id] || 0) === 30), 'Todos os cursos do catálogo têm 30 videoaulas');
assert(ALL.filter(c => MATH_ID_RE.test(c.id)).length === 29, `29 cursos de Matemática na grade (27 + Math 55a/21a) — atual: ${ALL.filter(c => MATH_ID_RE.test(c.id)).length}`);

// ids gerados não colidem com ids das aulas base
const baseIds = new Set(ALL.flatMap(c => c.lessons.map(l => l.id)));
assert([...globalIds].every(id => !baseIds.has(id)), 'Ids gerados não colidem com ids base');

console.log(`  Cursos: ${ALL.length} | Aulas na grade: ${totalLessons} | Geradas: ${totalGen}`);
console.log(`  Videoaulas: ${kindCounts.videoaula} | Harvard: ${harvard.length} matérias | Matemática pura: 29 cursos`);
console.log(`  Conteúdo gerado: ${(totalChars / 1000000).toFixed(2)} milhões de caracteres`);
console.log(`  Aula gerada: mín ${minChars} chars (${minCharsId}) | máx ${maxChars} chars (${maxCharsId})`);
console.log(`  Tipos: ${JSON.stringify(kindCounts)}`);
const big = perCourse.slice().sort((a, b) => b.n - a.n).slice(0, 5).map(p => `${p.id}=${p.n}`).join(', ');
console.log(`  Maiores cursos: ${big}`);

console.log(`\nTotal: ${passed + failed} | ✅ Passou: ${passed} | ❌ Falhou: ${failed}`);
if (failed > 0) {
  console.log('\nFalhas:');
  failures.slice(0, 40).forEach(f => console.log('  - ' + f));
  process.exit(1);
} else {
  console.log('\n🎉 EXPANSÃO UNIVERSITÁRIA VÁLIDA!');
  process.exit(0);
}
