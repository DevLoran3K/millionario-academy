/* ============ TESTES DE INTEGRIDADE E LÓGICA ============
   Valida TODOS os dados (cursos, exercícios, provas, algoritmos,
   motivação, treinos) e a lógica de XP/nível/streak/respostas.
   Rodar: node tests/test-core.js
================================================ */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

let passed = 0;
let failed = 0;
const failures = [];

function assert(cond, msg) {
  if (cond) { passed++; }
  else { failed++; failures.push(msg); console.log('  ✗ FALHOU: ' + msg); }
}

function section(name) {
  console.log('\n=== ' + name + ' ===');
}

// ---------- Carrega os arquivos de dados num contexto compartilhado ----------
const ctx = { console, module: {}, require };
vm.createContext(ctx);

function loadData(file) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', file), 'utf8');
  vm.runInContext(code, ctx, { filename: file });
}

loadData('data-courses.js');
loadData('data-courses-python.js');
loadData('data-courses-harvard.js');
loadData('data-courses-catalog.js');
loadData('data-courses-math.js');
loadData('data-courses-langs.js');
loadData('data-courses-dev.js');
loadData('data-courses-security.js');
loadData('data-courses-tech.js');
loadData('data-courses-life.js');
loadData('data-courses-games.js');
loadData('data-courses-redacao.js');
loadData('data-courses-tech2.js');
loadData('data-courses-eeb.js');
loadData('data-courses-skills.js');
loadData('data-courses-extra1.js');
loadData('data-courses-extra2.js');
loadData('data-courses-extra3.js');
loadData('data-courses-extra4.js');
loadData('data-courses-extra5.js');
loadData('data-courses-extra6.js');
loadData('data-courses-pro.js');
loadData('data-exercises.js');
loadData('data-exams.js');
loadData('data-motivation.js');
loadData('data-fitness.js');
loadData('data-algorithms.js');
loadData('data-sensi.js');
// Biblioteca: documentos oficiais comentados, tutoriais práticos e regras de injeção
loadData('data-docs.js');
loadData('data-docs-2.js');
loadData('data-docs-3.js');
loadData('data-docs-4.js');
loadData('data-docs-5.js');
loadData('data-docs-6.js');
loadData('data-docs-7.js');
loadData('data-tutorials.js');
loadData('data-tutorials-2.js');
loadData('data-tutorials-3.js');
loadData('data-tutorials-4.js');
loadData('data-tutorials-5.js');
loadData('data-tutorials-6.js');
loadData('data-tutorials-7.js');
loadData('data-tutorials-8.js');
loadData('library.js');
loadData('practical.js');
loadData('data-practices.js');
loadData('data-practices-2.js');
loadData('data-practices-3.js');
loadData('data-practices-4.js');
loadData('data-practices-5.js');

// `const` no vm cria binding léxico global (não vira propriedade do sandbox).
vm.runInContext(
  'globalThis.__result = { COURSES, COURSES_PYTHON, COURSES_HARVARD, COURSES_CATALOG, COURSES_MATH, COURSES_LANGS, COURSES_DEV, COURSES_SECURITY, COURSES_TECH, COURSES_LIFE, COURSES_GAMES, COURSES_REDACAO, COURSES_TECH2, COURSES_EEB, COURSES_SKILLS, COURSES_EXTRA1, COURSES_EXTRA2, COURSES_EXTRA3, COURSES_EXTRA4, COURSES_EXTRA5, COURSES_EXTRA6, COURSES_PRO, COURSE_EXPANSIONS, EXERCISES, EXAMS, ALGORITHMS, MOTIVATION_QUOTES, MOTIVATION_CATEGORIES, FITNESS_PLANS, TOTAL_LESSONS, XP_PER_LESSON, XP_PER_EXERCISE, quoteOfTheDay, generateSensi, SENSI_BASE, OFFICIAL_DOCS, DOC_CATEGORIES, TUTORIALS, TUTORIAL_CATEGORIES, TUTORIAL_MOCKS, docsForCourse, tutorialsForCourse, pickTutorialForLesson, tutorialMockHTML, tutorialInlineHTML, docsInlineHTML, docById, tutorialById, tutorialCardHTML, docCardHTML, PRACTICAL_FRAMES, PRACTICAL_RECIPES, practicalFor, practicalDomainOf, practicalFrameOf, practicalRecipesOf, CATEGORY_TUTORIALS, TUTORIAL_RULES, DOC_RULES };',
  ctx
);
const R = ctx.__result;
const ALL = [
  ...R.COURSES_PYTHON,
  ...R.COURSES_HARVARD,
  ...R.COURSES_CATALOG,
  ...R.COURSES, ...R.COURSES_MATH, ...R.COURSES_LANGS, ...R.COURSES_DEV,
  ...R.COURSES_SECURITY, ...R.COURSES_TECH, ...R.COURSES_LIFE,
  ...R.COURSES_GAMES, ...R.COURSES_REDACAO, ...R.COURSES_TECH2,
  ...R.COURSES_EEB, ...R.COURSES_SKILLS,
  ...R.COURSES_EXTRA1, ...R.COURSES_EXTRA2, ...R.COURSES_EXTRA3,
  ...R.COURSES_EXTRA4, ...R.COURSES_EXTRA5, ...R.COURSES_EXTRA6,
  ...R.COURSES_PRO
];
// conta a base ANTES das expansões (TOTAL_LESSONS é calculado sem elas,
// e as expansões mutam os mesmos objetos de curso compartilhados)
const baseLessonTotal = R.COURSES.reduce((a, c) => a + c.lessons.length, 0);
// aplica as expansões sênior (mesma lógica do app.js)
for (const c of ALL) {
  const exp = R.COURSE_EXPANSIONS[c.id];
  if (exp) c.lessons.push(...exp);
}
// aplica as aulas completas DEEP quando os arquivos existirem (mesma lógica do app.js)
const deepFiles = [];
for (let i = 1; i <= 26; i++) {
  const f = 'data-deep-' + i + '.js';
  if (fs.existsSync(path.join(__dirname, '..', 'renderer', 'js', f))) {
    loadData(f);
    deepFiles.push(f);
  }
}
vm.runInContext(
  'globalThis.__deepSources = [' +
  Array.from({ length: 26 }, (_, i) => `(typeof DEEP_CONTENT_${i + 1} !== 'undefined' && DEEP_CONTENT_${i + 1})`).join(', ') +
  '];',
  ctx
);
const DEEP_ALL = Object.assign({}, ...ctx.__deepSources.filter(Boolean));
const deepIds = new Set(Object.keys(DEEP_ALL));
let deepApplied = 0;
for (const c of ALL) {
  for (const l of c.lessons) {
    const deep = DEEP_ALL[l.id];
    if (deep) {
      l.content = deep;
      l.minutes = Math.max(10, Math.round(deep.length / 320));
      deepApplied++;
    }
  }
}
console.log(`  (aulas deep aplicadas: ${deepApplied}/${deepIds.size} ids em ${deepFiles.length} arquivo(s))`);
const { EXERCISES, EXAMS, ALGORITHMS, MOTIVATION_QUOTES, MOTIVATION_CATEGORIES, FITNESS_PLANS, TOTAL_LESSONS, XP_PER_LESSON, XP_PER_EXERCISE, quoteOfTheDay, generateSensi, SENSI_BASE } = R;

// Cursos cujo conteúdo CJK é LEGÍTIMO (japonês: kana; mandarin: kanji)
const JAPANESE_COURSES = new Set(['japones', 'mandarin']);

// ============================================================
section('1. INTEGRIDADE DOS CURSOS (TODOS)');
// ============================================================
assert(Array.isArray(ALL) && ALL.length > 0, 'ALL_COURSES não-vazio');
console.log(`  (${ALL.length} cursos no total)`);

const courseIds = new Set();
let totalLessons = 0;
for (const c of ALL) {
  assert(typeof c.id === 'string' && c.id.length > 0, `Curso tem id (${c.id})`);
  assert(!courseIds.has(c.id), `id de curso único globalmente: ${c.id}`);
  courseIds.add(c.id);

  assert(typeof c.name === 'string' && c.name.length > 0, `Curso ${c.id} tem nome`);
  assert(typeof c.icon === 'string' && c.icon.length > 0, `Curso ${c.id} tem ícone`);
  assert(typeof c.desc === 'string' && c.desc.length > 0, `Curso ${c.id} tem descrição`);
  assert(typeof c.category === 'string' && c.category.length > 0, `Curso ${c.id} tem categoria (${c.category})`);
  assert(Array.isArray(c.lessons) && c.lessons.length > 0, `Curso ${c.id} tem lições`);

  const isJapanese = JAPANESE_COURSES.has(c.id);
  const lessonIds = new Set();
  for (const l of c.lessons) {
    totalLessons++;
    assert(typeof l.id === 'string' && l.id.length > 0, `Lição tem id (${c.id}/${l.id})`);
    assert(!lessonIds.has(l.id), `id de lição único dentro de ${c.id}: ${l.id}`);
    lessonIds.add(l.id);
    assert(typeof l.title === 'string' && l.title.length > 0, `Lição ${l.id} tem título`);
    assert(typeof l.minutes === 'number' && l.minutes > 0, `Lição ${l.id} tem minutes > 0`);
    assert(typeof l.content === 'string' && l.content.length > 50, `Lição ${l.id} tem conteúdo substancial`);
    if (!isJapanese) {
      assert(!/[\u4e00-\u9fff]/.test(l.content), `Lição ${l.id} (${c.id}) sem CJK escapado`);
    }
  }
}

// ids de lição únicos GLOBALMENTE
const allLessonIds = ALL.flatMap(c => c.lessons.map(l => l.id));
assert(new Set(allLessonIds).size === allLessonIds.length, 'Todos os ids de lição são únicos globalmente');

assert(TOTAL_LESSONS === baseLessonTotal, 'TOTAL_LESSONS reflete COURSES base');

// ============================================================
section('2. CURSO FINANCEIRO (AULAS COMPLETAS)');
// ============================================================
const fin = ALL.find(c => c.id === 'financas');
assert(!!fin, 'Curso financeiro existe');
if (fin) {
  const totalMin = fin.lessons.reduce((a, l) => a + l.minutes, 0);
  assert(fin.lessons.length === 4, `Curso financeiro tem 4 aulas (atual: ${fin.lessons.length})`);
  assert(totalMin >= 40, `Curso financeiro tem volume de aula completa — atual: ${totalMin} min`);
  assert(fin.tag === 'aulas completas', `Tag do curso financeiro é "aulas completas" — atual: ${fin.tag}`);
  assert(!/min\)/.test(fin.lessons.map(l => l.title).join(' ')), 'Títulos do curso financeiro sem "(30 min)"');
}

// ============================================================
section('3. CATEGORIAS DOS CURSOS');
// ============================================================
const categories = [...new Set(ALL.map(c => c.category))];
console.log(`  Categorias: ${categories.join(', ')}`);
assert(categories.length >= 5, 'Pelo menos 5 categorias de curso');
for (const cat of categories) {
  assert(typeof cat === 'string' && cat.length > 0, `Categoria válida: ${cat}`);
}

// ============================================================
section('4. INTEGRIDADE DOS EXERCÍCIOS');
// ============================================================
assert(Array.isArray(EXERCISES) && EXERCISES.length > 0, 'EXERCISES não-vazio');
console.log(`  (${EXERCISES.length} exercícios)`);

const exIds = new Set();
for (const ex of EXERCISES) {
  assert(typeof ex.id === 'string' && ex.id.length > 0, `Exercício tem id (${ex.id})`);
  assert(!exIds.has(ex.id), `id de exercício único: ${ex.id}`);
  exIds.add(ex.id);
  assert(typeof ex.title === 'string' && ex.title.length > 0, `Exercício ${ex.id} tem título`);
  assert(typeof ex.statement === 'string' && ex.statement.length > 10, `Exercício ${ex.id} tem enunciado`);
  assert(typeof ex.answer === 'string' && ex.answer.length > 0, `Exercício ${ex.id} tem resposta`);
  assert(typeof ex.hint === 'string' && ex.hint.length > 0, `Exercício ${ex.id} tem dica`);
  assert(courseIds.has(ex.course), `Exercício ${ex.id} referencia curso válido (${ex.course})`);
  assert(!/[\u4e00-\u9fff]/.test(ex.statement + ex.answer + ex.hint), `Exercício ${ex.id} sem CJK escapado`);
}
assert(XP_PER_EXERCISE === 30, `XP_PER_EXERCISE = 30 (atual: ${XP_PER_EXERCISE})`);
assert(XP_PER_LESSON === 50, `XP_PER_LESSON = 50 (atual: ${XP_PER_LESSON})`);

// ============================================================
section('5. INTEGRIDADE DAS PROVAS');
// ============================================================
assert(Array.isArray(EXAMS) && EXAMS.length > 0, 'EXAMS não-vazio');
console.log(`  (${EXAMS.length} provas)`);

const examIds = new Set();
for (const exam of EXAMS) {
  assert(typeof exam.id === 'string' && exam.id.length > 0, `Prova tem id (${exam.id})`);
  assert(!examIds.has(exam.id), `id de prova única: ${exam.id}`);
  examIds.add(exam.id);
  assert(typeof exam.title === 'string' && exam.title.length > 0, `Prova ${exam.id} tem título`);
  assert(Array.isArray(exam.questions) && exam.questions.length >= 5, `Prova ${exam.id} tem >= 5 questões`);

  for (let i = 0; i < exam.questions.length; i++) {
    const q = exam.questions[i];
    assert(typeof q.q === 'string' && q.q.length > 5, `Prova ${exam.id} Q${i+1} tem enunciado`);
    assert(Array.isArray(q.options) && q.options.length >= 2, `Prova ${exam.id} Q${i+1} tem >= 2 opções`);
    assert(typeof q.correct === 'number' && q.correct >= 0 && q.correct < q.options.length, `Prova ${exam.id} Q${i+1} índice de correto válido (${q.correct} em ${q.options.length} opções)`);
    assert(typeof q.explanation === 'string' && q.explanation.length > 5, `Prova ${exam.id} Q${i+1} tem explicação`);
    assert(!/[\u4e00-\u9fff]/.test(q.q + q.options.join('') + q.explanation), `Prova ${exam.id} Q${i+1} sem CJK escapado`);
    // opções não-vazias e únicas
    assert(q.options.every(o => typeof o === 'string' && o.length > 0), `Prova ${exam.id} Q${i+1} opções não-vazias`);
    assert(new Set(q.options).size === q.options.length, `Prova ${exam.id} Q${i+1} opções únicas`);
  }
}

// ============================================================
section('6. ALGORITMOS');
// ============================================================
assert(Array.isArray(ALGORITHMS) && ALGORITHMS.length > 0, 'ALGORITHMS não-vazio');
const algIds = new Set();
for (const a of ALGORITHMS) {
  assert(typeof a.id === 'string' && a.id.length > 0, `Algoritmo tem id (${a.id})`);
  assert(!algIds.has(a.id), `id de algoritmo único: ${a.id}`);
  algIds.add(a.id);
  assert(['Básico', 'Intermediário', 'Avançado'].includes(a.level), `Algoritmo ${a.id} nível válido`);
  assert(typeof a.minutes === 'number' && a.minutes > 0, `Algoritmo ${a.id} minutes > 0`);
  assert(!/[\u4e00-\u9fff]/.test(a.content), `Algoritmo ${a.id} sem CJK escapado`);
}
const collision = ALGORITHMS.map(a => a.id).filter(id => allLessonIds.includes(id));
assert(collision.length === 0, `Ids de algoritmo não colidem com lições`);

// ============================================================
section('7. MOTIVAÇÃO');
// ============================================================
assert(Array.isArray(MOTIVATION_QUOTES) && MOTIVATION_QUOTES.length >= 30, `Motivação: >= 30 frases (atual: ${MOTIVATION_QUOTES.length})`);
const catIds = new Set(MOTIVATION_CATEGORIES.map(c => c.id));
for (const q of MOTIVATION_QUOTES) {
  assert(typeof q.text === 'string' && q.text.length > 10, `Frase tem texto: "${(q.text || '').slice(0, 30)}..."`);
  assert(typeof q.author === 'string' && q.author.length > 0, `Frase tem autor`);
  assert(catIds.has(q.category), `Frase categoria válida: ${q.category}`);
  assert(!/[\u4e00-\u9fff]/.test(q.text), `Frase sem CJK escapado`);
}
// quoteOfTheDay retorna uma frase válida
const qotd = quoteOfTheDay();
assert(!!qotd && typeof qotd.text === 'string' && qotd.text.length > 0, 'quoteOfTheDay() retorna frase válida');

// frase exemplo do usuário presente
const userExample = MOTIVATION_QUOTES.some(q => q.text.toLowerCase().includes('melhores que você'));
assert(userExample, 'Frase "Eles são melhores que você? Treine até SER." presente');

// ============================================================
section('8. TREINOS');
// ============================================================
assert(Array.isArray(FITNESS_PLANS) && FITNESS_PLANS.length >= 4, `Treinos: >= 4 planos (atual: ${FITNESS_PLANS.length})`);
for (const plan of FITNESS_PLANS) {
  assert(typeof plan.id === 'string' && plan.id.length > 0, `Plano tem id (${plan.id})`);
  assert(typeof plan.name === 'string' && plan.name.length > 0, `Plano ${plan.id} tem nome`);
  assert(typeof plan.icon === 'string', `Plano ${plan.id} tem ícone`);
  assert(typeof plan.level === 'string', `Plano ${plan.id} tem nível`);
  assert(typeof plan.duration === 'string', `Plano ${plan.id} tem duração`);
  assert(typeof plan.schedule === 'string', `Plano ${plan.id} tem schedule`);
  assert(Array.isArray(plan.exercises) && plan.exercises.length >= 4, `Plano ${plan.id} tem >= 4 exercícios`);
  for (const ex of plan.exercises) {
    assert(typeof ex.name === 'string' && ex.name.length > 0, `Exercício ${plan.id} tem nome`);
    assert(typeof ex.sets === 'number' && ex.sets > 0, `Exercício ${ex.name} sets > 0`);
    assert(typeof ex.reps === 'string' && ex.reps.length > 0, `Exercício ${ex.name} reps`);
    assert(typeof ex.rest === 'string', `Exercício ${ex.name} rest`);
    assert(typeof ex.tip === 'string' && ex.tip.length > 5, `Exercício ${ex.name} tem dica`);
  }
}

// parseDuration (lógica do app.js — replicada)
function parseDuration(reps) {
  const minMatch = reps.match(/(\d+)\s*min/);
  if (minMatch) return parseInt(minMatch[1], 10) * 60;
  const segMatch = reps.match(/(\d+)\s*(?:-\s*(\d+))?\s*seg/);
  if (segMatch) return parseInt(segMatch[2] || segMatch[1], 10);
  const repMatch = reps.match(/(\d+)\s*(?:-\s*(\d+))?/);
  if (repMatch) return parseInt(repMatch[2] || repMatch[1], 10) * 3;
  return 30;
}
assert(parseDuration('30 seg') === 30, 'parseDuration("30 seg") = 30');
assert(parseDuration('15-30 seg') === 30, 'parseDuration("15-30 seg") = 30 (usa max)');
assert(parseDuration('10-12') === 36, 'parseDuration("10-12") = 36 (12 reps × 3s, usa max)');
assert(parseDuration('8 por perna') === 24, 'parseDuration("8 por perna") = 24');
assert(parseDuration('3 min') === 180, 'parseDuration("3 min") = 180');
assert(parseDuration('xyz') === 30, 'parseDuration fallback = 30');
// todos os reps dos treinos parseiam para > 0; rest pode ser 0 (sem descanso)
let allRepsParse = true;
for (const plan of FITNESS_PLANS) {
  for (const ex of plan.exercises) {
    if (parseDuration(ex.reps) <= 0) { allRepsParse = false; console.log(`  reps inválido: ${ex.reps}`); }
    if (parseDuration(ex.rest) < 0) { allRepsParse = false; console.log(`  rest inválido: ${ex.rest}`); }
  }
}
assert(allRepsParse, 'Todos os reps (>0) e rest (>=0) dos treinos parseiam');

// ============================================================
section('9. LÓGICA DE XP / NÍVEL');
// ============================================================
function xpForLevel(level) {
  return 250 * (level - 1) * level / 2;
}
function getLevelInfo(xp) {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const pct = Math.min(100, Math.round(((xp - base) / (next - base)) * 100));
  return { level, pct };
}
assert(xpForLevel(1) === 0, 'Nível 1 começa em 0 XP');
assert(xpForLevel(2) === 250, 'Nível 2 requer 250 XP');
assert(getLevelInfo(0).level === 1, '0 XP = nível 1');
assert(getLevelInfo(249).level === 1, '249 XP = nível 1');
assert(getLevelInfo(250).level === 2, '250 XP = nível 2');
assert(getLevelInfo(100000).pct <= 100, 'pct nunca excede 100');

// ============================================================
section('10. LÓGICA DE STREAK');
// ============================================================
function registerStudyDay(state, todayStr) {
  if (state.lastStudyDate === todayStr) return state.streak;
  const y = new Date(todayStr + 'T00:00:00Z');
  y.setUTCDate(y.getUTCDate() - 1);
  const yKey = y.toISOString().slice(0, 10);
  if (state.lastStudyDate === yKey) state.streak += 1;
  else state.streak = 1;
  state.lastStudyDate = todayStr;
  return state.streak;
}
function checkStreakBroken(state, todayStr) {
  if (!state.lastStudyDate) return state.streak;
  if (state.lastStudyDate === todayStr) return state.streak;
  const y = new Date(todayStr + 'T00:00:00Z');
  y.setUTCDate(y.getUTCDate() - 1);
  const yKey = y.toISOString().slice(0, 10);
  if (state.lastStudyDate !== yKey) state.streak = 0;
  return state.streak;
}

let s = { streak: 0, lastStudyDate: null };
registerStudyDay(s, '2026-01-01');
assert(s.streak === 1, 'Primeiro dia → streak 1');
registerStudyDay(s, '2026-01-02');
assert(s.streak === 2, 'Dia consecutivo → streak 2');

s = { streak: 5, lastStudyDate: '2026-01-01' };
checkStreakBroken(s, '2026-01-03');
assert(s.streak === 0, 'Pular dia quebra sequência → 0');

s = { streak: 1, lastStudyDate: '2026-01-02' };
checkStreakBroken(s, '2026-01-02');
assert(s.streak === 1, 'Reabrir no mesmo dia não muda streak');

s = { streak: 0, lastStudyDate: null };
registerStudyDay(s, '2026-03-01');
registerStudyDay(s, '2026-03-02');
registerStudyDay(s, '2026-03-03');
assert(s.streak === 3, '3 dias consecutivos → streak 3');

// ============================================================
section('11. VALIDAÇÃO DE RESPOSTAS');
// ============================================================
function normalize(v) {
  return v.trim().toLowerCase().replace(/[.!?]+$/, '').trim();
}
function checkAnswer(userInput, correct) {
  const val = userInput.trim().toLowerCase();
  if (!val) return false;
  const normalized = normalize(userInput);
  const target = normalize(correct);
  let correto = (normalized === target);
  if (!correto && target.length >= 4) {
    correto = normalized.includes(target) || (normalized.length >= 4 && target.includes(normalized));
  }
  return correto;
}

assert(checkAnswer('7.5', '7.5') === true, 'Resposta exata passa');
assert(checkAnswer('  7.5  ', '7.5') === true, 'Resposta com espaços passa');
assert(checkAnswer('7.5!', '7.5') === true, 'Resposta com pontuação final passa');
assert(checkAnswer('CONST', 'const') === true, 'Case-insensitive passa');
assert(checkAnswer('1', '1') === true, 'Número simples passa');
assert(checkAnswer('errado', '7.5') === false, 'Resposta errada falha');
assert(checkAnswer('', '7.5') === false, 'Resposta vazia falha');
assert(checkAnswer('17', '1') === false, '"17" NÃO passa como "1"');
assert(checkAnswer('Multiple Factor Authentication', 'Multiple Factor Authentication') === true, 'Resposta longa exata passa');
assert(checkAnswer('é Multiple Factor Authentication', 'Multiple Factor Authentication') === true, 'Resposta longa com contexto passa');

let allSelfPass = true;
for (const ex of EXERCISES) {
  if (!checkAnswer(ex.answer, ex.answer)) { allSelfPass = false; break; }
}
assert(allSelfPass, 'Toda resposta correta passa na sua própria validação');

// ============================================================
section('12. VARREDURA GERAL DE CJK (fora do japonês)');
// ============================================================
const dataFiles = [
  'data-courses.js', 'data-courses-python.js', 'data-courses-harvard.js', 'data-courses-catalog.js', 'data-courses-math.js', 'data-courses-dev.js',
  'data-courses-security.js', 'data-courses-tech.js', 'data-courses-life.js',
  'data-courses-games.js', 'data-courses-redacao.js', 'data-courses-tech2.js',
  'data-courses-eeb.js', 'data-courses-skills.js',
  'data-courses-extra1.js', 'data-courses-extra3.js', 'data-courses-extra4.js',
  'data-courses-extra5.js', 'data-courses-extra6.js', 'data-courses-pro.js', 'data-sensi.js',
  'data-exercises.js', 'data-exams.js', 'data-motivation.js',
  'data-fitness.js', 'data-algorithms.js', 'ai-tutor.js', 'app.js', 'themes.js',
  'data-docs.js', 'data-docs-2.js', 'data-docs-3.js', 'data-docs-4.js', 'data-docs-5.js', 'data-docs-6.js', 'data-docs-7.js',
  'data-tutorials.js', 'data-tutorials-2.js', 'data-tutorials-3.js', 'data-tutorials-4.js', 'data-tutorials-5.js', 'data-tutorials-6.js', 'data-tutorials-7.js', 'data-tutorials-8.js',
  'data-practices-3.js', 'data-practices-4.js', 'data-practices-5.js',
  'library.js', 'code-explain.js', 'university.js', 'videoaula.js'
];
for (const f of dataFiles) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', f), 'utf8');
  const cjk = code.match(/[\u4e00-\u9fff]/g);
  assert(!cjk, `${f} sem CJK escapado (achou: ${cjk ? cjk.slice(0, 5).join('') : 'nada'})`);
}
// langs: só o curso japonês pode ter CJK (kana)
const langsCode = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', 'data-courses-langs.js'), 'utf8');
const japSection = langsCode.slice(langsCode.indexOf("id: 'japones'"));
const preJap = langsCode.slice(0, langsCode.indexOf("id: 'japones'"));
assert(!/[\u4e00-\u9fff]/.test(preJap), 'Seção de inglês sem CJK');
assert(/[\u4e00-\u9fff]/.test(japSection), 'Seção de japonês COM CJK (legítimo)');
// extra2: só o curso mandarin pode ter CJK (kanji legítimos)
const e2Code = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', 'data-courses-extra2.js'), 'utf8');
const manIdx = e2Code.indexOf("id: 'mandarin'");
const libIdx = e2Code.indexOf("id: 'libras'");
assert(manIdx > -1 && libIdx > manIdx, 'extra2 tem seções mandarin/libras localizáveis');
const outsideMan = e2Code.slice(0, manIdx) + e2Code.slice(libIdx);
const badManCjk = outsideMan.match(/[\u4e00-\u9fff]/g);
assert(!badManCjk, `extra2 fora do mandarin sem CJK (achou: ${badManCjk ? badManCjk.slice(0, 5).join('') : 'nada'})`);
assert(/[\u4e00-\u9fff]/.test(e2Code.slice(manIdx, libIdx)), 'Seção mandarin COM kanji (legítimo)');
// deep: sem CJK fora dos arquivos com japonês(mandarim) legítimo (7 e 18)
for (const f of deepFiles) {
  if (f === 'data-deep-7.js' || f === 'data-deep-18.js') continue;
  const code = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', f), 'utf8');
  const cjk = code.match(/[\u4e00-\u9fff\u3040-\u30ff]/g);
  assert(!cjk, `${f} sem CJK escapado (achou: ${cjk ? cjk.slice(0, 5).join('') : 'nada'})`);
}
// varredura de cirílico em todos os data files (nenhum curso deve ter)
for (const f of dataFiles) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', f), 'utf8');
  const cyr = code.match(/[\u0400-\u04ff]/g);
  assert(!cyr, `${f} sem cirílico escapado (achou: ${cyr ? cyr.join('') : 'nada'})`);
}

// ============================================================
section('13. VOLUME DE CONTEÚDO (meta: 50h+)');
// ============================================================
const totalMin = ALL.reduce((s, c) => s + c.lessons.reduce((a, l) => a + (l.minutes || 0), 0), 0);
const totalHoras = totalMin / 60;
console.log(`  Cursos: ${ALL.length} | Lições: ${ALL.reduce((s, c) => s + c.lessons.length, 0)} | Horas: ${totalHoras.toFixed(1)}`);
assert(totalHoras >= 50, `Conteúdo total >= 50 horas (atual: ${totalHoras.toFixed(1)}h)`);
assert(ALL.length >= 112, `Pelo menos 112 cursos (atual: ${ALL.length})`);

// campo duration (TODOS os cursos, formato "N dias", faixa 7–300 = 7d a 10 meses)
for (const c of ALL) {
  assert(typeof c.duration === 'string' && /^\d+ dias$/.test(c.duration), `Curso ${c.id} duration em formato "N dias" (atual: ${c.duration})`);
  const dnum = parseInt(c.duration, 10);
  assert(dnum >= 7 && dnum <= 300, `Curso ${c.id} duration na faixa 7-300 dias (atual: ${dnum})`);
  for (const l of c.lessons) {
    if (l.videoSearch !== undefined) {
      assert(typeof l.videoSearch === 'string' && l.videoSearch.length > 3, `Lição ${l.id} videoSearch válido`);
    }
    if (l.level !== undefined) {
      assert(['básico', 'intermediário', 'avançado', 'sênior'].includes(l.level), `Lição ${l.id} level válido (${l.level})`);
    }
  }
}
// lições pro/expansão têm TODAS o level válido
const proLessons = [...R.COURSES_PRO.flatMap(c => c.lessons), ...Object.values(R.COURSE_EXPANSIONS).flat()];
assert(proLessons.every(l => ['básico', 'intermediário', 'avançado', 'sênior'].includes(l.level)), 'Todas as lições pro/expansão têm level válido');
// expansões aplicadas nos flagship
const expandedIds = Object.keys(R.COURSE_EXPANSIONS);
assert(expandedIds.length === 4, `4 cursos flagship com expansão (${expandedIds.join(', ')})`);
for (const id of expandedIds) {
  const course = ALL.find(c => c.id === id);
  assert(course && course.lessons.length > 10, `Curso ${id} expandido (${course ? course.lessons.length : 0} lições)`);
}
// todos os cursos dos blocos novos têm duration
const novos = [
  ...R.COURSES_GAMES, ...R.COURSES_REDACAO, ...R.COURSES_TECH2,
  ...R.COURSES_EEB, ...R.COURSES_SKILLS,
  ...R.COURSES_EXTRA1, ...R.COURSES_EXTRA2, ...R.COURSES_EXTRA3,
  ...R.COURSES_EXTRA4, ...R.COURSES_EXTRA5, ...R.COURSES_EXTRA6
];
assert(novos.every(c => typeof c.duration === 'string'), 'Todos os cursos novos têm campo duration');
// redacao tem aula de redação completa
assert(R.COURSES_REDACAO.length === 1 && R.COURSES_REDACAO[0].lessons.length >= 8, 'Curso de redação com >= 8 aulas');
// aulas deep: toda lição coberta é longa (>=4000 chars) e tem código/bloco <pre>
const validLessonIds = new Set(ALL.flatMap(c => c.lessons.map(l => l.id)));
for (const id of deepIds) {
  assert(validLessonIds.has(id), `Aula deep referencia lição existente: ${id}`);
  const html = DEEP_ALL[id];
  assert(typeof html === 'string' && html.length >= 4000, `Aula deep ${id} longa (>=4000 chars, atual: ${html ? html.length : 0})`);
  assert(/<pre>|<code>/.test(html), `Aula deep ${id} tem código/bloco`);
  assert(!/[\u0400-\u04ff]/.test(html), `Aula deep ${id} sem cirílico`);
}
if (deepFiles.length) {
  console.log(`  Aulas deep: ${deepApplied} lições substituídas por versão completa`);
}

// Curso flagship: Python — Do Zero à Faculdade (4 semestres, 300 dias)
const pyCourse = ALL.find(c => c.id === 'python');
assert(!!pyCourse, 'Curso Python existe (flagship)');
assert(!!pyCourse && pyCourse.lessons.length === 32, `Curso Python tem 32 aulas (atual: ${pyCourse ? pyCourse.lessons.length : 0})`);
assert(!!pyCourse && pyCourse.duration === '300 dias', 'Curso Python dura 300 dias');
const pyLevels = new Set((pyCourse ? pyCourse.lessons : []).map(l => l.level));
assert(['básico', 'intermediário', 'avançado', 'sênior'].every(lv => pyLevels.has(lv)), 'Python cobre básico, intermediário, avançado e sênior');
for (const l of (pyCourse ? pyCourse.lessons : [])) {
  const html = DEEP_ALL[l.id];
  assert(typeof html === 'string' && html.length >= 6000, `Aula Python ${l.id} deep longa (>=6000 chars, atual: ${html ? html.length : 0})`);
}
const pyExam = EXAMS.find(e => e.courseArea === 'python');
assert(!!pyExam && pyExam.questions.length >= 10, 'Prova de Python existe com >= 10 questões');
assert(ALL[0] && ALL[0].id === 'python', 'Curso Python é o primeiro da lista (dashboard)');

// Matérias de Harvard (30 originais — 18 + 12 novas da Fase 4 — + 42 do catálogo = 72 cursos, categoria Harvard, 300 dias cada)
const harvardCourses = ALL.filter(c => c.category === 'Harvard');
assert(harvardCourses.length === 72, `72 matérias de Harvard (atual: ${harvardCourses.length})`);
assert(R.COURSES_HARVARD.length === 30, `30 matérias de Harvard fora do catálogo (atual: ${R.COURSES_HARVARD.length})`);
const HARVARD_NEW_IDS = ['harvard-math55a', 'harvard-math21a', 'harvard-physics15a', 'harvard-physics15b', 'harvard-chemistry10', 'harvard-lifesci1a', 'harvard-astronomy16', 'harvard-cs121', 'harvard-government20', 'harvard-philosophy1', 'harvard-psychology1', 'harvard-history-science'];
for (const id of HARVARD_NEW_IDS) assert(harvardCourses.some(c => c.id === id), `Nova matéria de Harvard presente: ${id}`);
assert(harvardCourses.every(c => /Nota do professor/.test(c.lessons[0].content) && /Objetivos de aprendizagem/.test(c.lessons[0].content) && /Checklist de domínio/.test(c.lessons[0].content)), 'Abertura de toda matéria de Harvard segue o estilo do professor (nota, objetivos, checklist)');
assert(harvardCourses.every(c => /videoaula/i.test(c.lessons[0].content)), 'Abertura de toda matéria de Harvard menciona as videoaulas');
const cs50x = ALL.find(c => c.id === 'cs50x');
assert(!!cs50x && cs50x.duration === '300 dias', 'CS50x existe e dura 300 dias');
assert(harvardCourses.every(c => c.lessons.length >= 2), 'Toda matéria de Harvard tem aulas base (abertura + método)');
assert(harvardCourses.every(c => c.duration === '300 dias'), 'Todas as matérias de Harvard duram 300 dias');
assert(harvardCourses.every(c => /^\d+$/.test(c.duration.split(' ')[0]) && parseInt(c.duration, 10) <= 300), 'Duração das matérias de Harvard dentro do limite de 300 dias');

// Catálogo de 551 cursos extras (42 Harvard + 458 em 20 áreas + 18 FBI + 33 profissionais, 300 dias, 2 aulas de abertura cada)
const catalogCourses = ALL.filter(c => /^(hx|cx)-/.test(c.id));
assert(catalogCourses.length === 551, `551 cursos no catálogo (atual: ${catalogCourses.length})`);
assert(catalogCourses.filter(c => c.category === 'Harvard').length === 42, '42 novas matérias de Harvard no catálogo');
assert(new Set(catalogCourses.map(c => c.category)).size === 28, `28 categorias no catálogo (Harvard + 20 áreas + FBI + 6 áreas profissionais) — atual: ${new Set(catalogCourses.map(c => c.category)).size}`);
assert(catalogCourses.every(c => c.lessons.length === 2), 'Todo curso do catálogo tem 2 aulas de abertura');
assert(catalogCourses.every(c => c.duration === '300 dias'), 'Todo curso do catálogo dura 300 dias');
assert(catalogCourses.every(c => c.lessons.every(l => l.id.startsWith('ctd-'))), 'Aulas de abertura do catálogo usam prefixo ctd-');
assert(catalogCourses.every(c => c.desc.length >= 40), 'Todo curso do catálogo tem descrição substancial');

// FBI & Investigação: 18 cursos profissionais, tag própria e trilha (track)
const fbiCourses = catalogCourses.filter(c => c.category === 'FBI & Investigação');
assert(fbiCourses.length === 18, `18 cursos na categoria FBI & Investigação (atual: ${fbiCourses.length})`);
assert(fbiCourses.every(c => c.tag === 'FBI · 300 aulas'), 'Todos os cursos do FBI usam a tag "FBI · 300 aulas"');
assert(fbiCourses.every(c => /Trilha profissional: o que você vai saber fazer/.test(c.lessons[0].content)), 'Cursos do FBI têm trilha profissional (track) na aula de abertura');
assert(fbiCourses.every(c => (c.lessons[0].content.match(/<li>/g) || []).length >= 12), 'Aula de abertura do FBI traz trilha + temas da grade');
assert(fbiCourses.every(c => /ética|legais|legais|investig/i.test(c.lessons[0].content)), 'Abertura do FBI reforça ética e legalidade');
assert(fbiCourses.every(c => c.id.startsWith('cx-fbi-')), 'Cursos do FBI usam prefixo cx-fbi-');
assert(!!fbiCourses.find(c => c.id === 'cx-fbi-academia'), 'Curso cx-fbi-academia existe');
const allCats = [...new Set(ALL.map(c => c.category))];
assert(allCats.includes('FBI & Investigação'), 'Categoria FBI & Investigação presente no total');
assert(allCats.length >= 42, `Pelo menos 42 categorias no total (atual: ${allCats.length})`);

// Áreas profissionais (partes 7 e 8 do catálogo): Medicina, Kali, Servidores, Ferramentas, Termux e OSINT
const PRO_DOMAINS = [
  { cat: 'Medicina & Saúde', n: 7, prefix: 'cx-med-', tag: 'MEDICINA · 300 aulas' },
  { cat: 'Segurança Ofensiva & Kali', n: 5, prefix: 'cx-kali-', tag: 'KALI · 300 aulas' },
  { cat: 'Servidores & Infraestrutura', n: 6, prefix: 'cx-srv-', tag: 'SERVIDORES · 300 aulas' },
  { cat: 'Crie Sua Própria Ferramenta', n: 6, prefix: 'cx-tool-', tag: 'FERRAMENTAS · 300 aulas' },
  { cat: 'Termux & Linux no Android', n: 4, prefix: 'cx-trms-', tag: 'TERMUX · 300 aulas' },
  { cat: 'OSINT & Investigação Digital', n: 5, prefix: 'cx-osint-', tag: 'OSINT · 300 aulas' }
];
let proTotal = 0;
for (const d of PRO_DOMAINS) {
  const list = catalogCourses.filter(c => c.category === d.cat);
  proTotal += list.length;
  assert(list.length === d.n, `${d.cat}: ${d.n} cursos profissionais (atual: ${list.length})`);
  assert(list.every(c => c.id.startsWith(d.prefix)), `Cursos de ${d.cat} usam prefixo ${d.prefix}`);
  assert(list.every(c => c.tag === d.tag), `Cursos de ${d.cat} usam a tag "${d.tag}"`);
  assert(list.every(c => c.duration === '300 dias' && c.lessons.length === 2), `Cursos de ${d.cat} têm 300 dias e 2 aulas de abertura`);
  assert(list.every(c => /Trilha profissional: o que você vai saber fazer/.test(c.lessons[0].content)), `Cursos de ${d.cat} têm trilha profissional (track) na abertura`);
  assert(list.every(c => c.desc.length >= 40), `Cursos de ${d.cat} têm descrição substancial`);
  assert(allCats.includes(d.cat), `Categoria ${d.cat} presente no total`);
}
assert(proTotal === 33, `33 cursos profissionais no catálogo (atual: ${proTotal})`);
// Termux (Fase 3): 4 cursos, trilha prática e uso ético do próprio aparelho
const termuxCourses = catalogCourses.filter(c => c.category === 'Termux & Linux no Android');
assert(termuxCourses.length === 4 && termuxCourses.every(c => c.id.startsWith('cx-trms-')), 'Termux: 4 cursos com prefixo cx-trms-');
assert(termuxCourses.every(c => /Termux/.test(c.lessons[0].content)), 'Cursos de Termux citam Termux na abertura');
const osintCourses = catalogCourses.filter(c => c.category === 'OSINT & Investigação Digital');
assert(osintCourses.length === 5 && osintCourses.every(c => c.id.startsWith('cx-osint-')), 'OSINT: 5 cursos com prefixo cx-osint-');
assert(osintCourses.every(c => /ética|legais|LGPD|fontes abertas/i.test(c.lessons[0].content)), 'Cursos de OSINT reforçam ética, legalidade e fontes abertas');
const osintVazados = osintCourses.find(c => c.id === 'cx-osint-vazados');
assert(!!osintVazados && /vazad/i.test(osintVazados.name), 'Curso de dados vazados existe no catálogo OSINT');
assert(osintCourses.every(c => c.lessons[0].content.includes('Trilha profissional: o que você vai saber fazer')), 'Cursos de OSINT trazem trilha profissional na abertura');
const medCourse = catalogCourses.find(c => c.id === 'cx-med-medicina');
assert(!!medCourse && /Prática em laboratório de habilidades e simulação clínica \(OSCE\)/.test(medCourse.lessons[0].content), 'Curso de Medicina inclui prática em laboratório/OSCE na trilha');
const kaliCourse = catalogCourses.find(c => c.id === 'cx-kali-kali');
assert(!!kaliCourse && /autoriza|ética|escopo/i.test(kaliCourse.lessons[0].content), 'Curso de Kali reforça autorização, ética e escopo');
const toolCourse = catalogCourses.find(c => c.id === 'cx-tool-build');
assert(!!toolCourse && toolCourse.name.length > 10, 'Curso cx-tool-build existe (Crie Sua Própria Ferramenta)');

// ============================================================
section('14. GERADOR DE SENSI (fórmula)');
// ============================================================
assert(typeof generateSensi === 'function', 'generateSensi é função');
// valores dentro dos limites 20-200 para TODAS as combinações
const devices = Object.keys(SENSI_BASE);
const hzs = [60, 90, 120];
const styles = ['equilibrado', 'agressivo', 'sniper'];
const fingers = [2, 3, 4];
let sensiValid = true;
let sensiCount = 0;
for (const d of devices) {
  for (const hz of hzs) {
    for (const s of styles) {
      for (const f of fingers) {
        for (const dpi of [0, 320, 480, 800, 1200]) {
          const r = generateSensi(d, hz, s, f, dpi);
          sensiCount++;
          const vals = [r.geral, r.red, r.x2, r.x4, r.awm, r.olho];
          if (vals.some(v => typeof v !== 'number' || v < 20 || v > 200 || !Number.isFinite(v))) {
            sensiValid = false;
            console.log(`  inválido: ${d}/${hz}/${s}/${f}/${dpi} →`, vals.join(','));
          }
          // iPhone pode ter dpi = null (sem ajuste de DPI no iOS)
          if (r.dpi !== null && !Number.isFinite(r.dpi)) { sensiValid = false; console.log(`  dpi inválido: ${r.dpi}`); }
        }
      }
    }
  }
}
assert(sensiValid, `Fórmula gera valores válidos (20-200) em todas as ${sensiCount} combinações`);

// DPI maior → sensi geral menor (compensação de velocidade efetiva)
const rLowDpi = generateSensi('medio', 60, 'equilibrado', 4, 400);
const rHighDpi = generateSensi('medio', 60, 'equilibrado', 4, 800);
assert(rHighDpi.geral < rLowDpi.geral, 'DPI maior gera sensi geral menor (velocidade efetiva compensada)');

// Hz maior → sensi menor
const r60 = generateSensi('medio', 60, 'equilibrado', 4, 0);
const r120 = generateSensi('medio', 120, 'equilibrado', 4, 0);
assert(r120.geral <= r60.geral, 'Hz 120 gera sensi geral <= Hz 60');

// estilo agressivo > equilibrado no geral; sniper <
const rAgr = generateSensi('medio', 60, 'agressivo', 4, 0);
const rEqu = generateSensi('medio', 60, 'equilibrado', 4, 0);
const rSni = generateSensi('medio', 60, 'sniper', 4, 0);
assert(rAgr.geral > rEqu.geral, 'Agressivo sobe o geral');
assert(rSni.geral < rEqu.geral, 'Sniper desce o geral');
assert(rSni.awm < rEqu.awm, 'Sniper desce o AWM');

// iPhone não tem DPI (range n/a)
const rIp = generateSensi('iphone', 60, 'equilibrado', 4, 0);
assert(rIp.dpiRange === 'n/a (iOS)', 'iPhone: DPI n/a');

// saída completa tem todos os campos
const rFull = generateSensi('medio', 60, 'equilibrado', 4, 0);
for (const field of ['geral', 'red', 'x2', 'x4', 'awm', 'olho', 'dpi', 'dpiRange', 'botao', 'res']) {
  assert(rFull[field] !== undefined, `generateSensi retorna campo ${field}`);
}

// ============================================================
section('15. BIBLIOTECA — DOCUMENTOS OFICIAIS E TUTORIAIS PRÁTICOS');
// ============================================================
const { OFFICIAL_DOCS, DOC_CATEGORIES, TUTORIALS, TUTORIAL_CATEGORIES, TUTORIAL_MOCKS,
  docsForCourse, tutorialsForCourse, pickTutorialForLesson, tutorialMockHTML,
  tutorialInlineHTML, docsInlineHTML, docById, tutorialById, CATEGORY_TUTORIALS } = R;
assert(Array.isArray(OFFICIAL_DOCS) && OFFICIAL_DOCS.length === 36, `36 documentos oficiais (atual: ${OFFICIAL_DOCS.length})`);
assert(Array.isArray(DOC_CATEGORIES) && DOC_CATEGORIES.length === 10, `10 categorias de documentos (atual: ${DOC_CATEGORIES.length})`);
assert(Array.isArray(TUTORIALS) && TUTORIALS.length === 60, `60 tutoriais práticos (atual: ${TUTORIALS.length})`);
assert(Array.isArray(TUTORIAL_CATEGORIES) && TUTORIAL_CATEGORIES.length === 13, `13 categorias de tutoriais (atual: ${TUTORIAL_CATEGORIES.length})`);
assert(Object.keys(TUTORIAL_MOCKS).length === 30, `30 mockups de tutorial (atual: ${Object.keys(TUTORIAL_MOCKS).length})`);
const docCatIds = new Set(DOC_CATEGORIES.map(c => c.id));
const tutCatIds = new Set(TUTORIAL_CATEGORIES.map(c => c.id));
const docIds = new Set();
for (const d of OFFICIAL_DOCS) {
  assert(typeof d.id === 'string' && d.id.length > 0 && !docIds.has(d.id), `Doc id único: ${d.id}`);
  docIds.add(d.id);
  assert(typeof d.title === 'string' && d.title.length > 10, `Doc ${d.id} tem título`);
  assert(typeof d.short === 'string' && d.short.length > 3, `Doc ${d.id} tem título curto`);
  assert(typeof d.org === 'string' && d.org.length > 2, `Doc ${d.id} tem órgão/fonte`);
  assert(typeof d.year === 'string' || typeof d.year === 'number', `Doc ${d.id} tem ano`);
  assert(docCatIds.has(d.category), `Doc ${d.id} em categoria válida (${d.category})`);
  assert(typeof d.icon === 'string' && d.icon.length > 0, `Doc ${d.id} tem ícone`);
  assert(typeof d.summary === 'string' && d.summary.length >= 80, `Doc ${d.id} tem resumo substancial (${d.summary ? d.summary.length : 0})`);
  assert(typeof d.why === 'string' && d.why.length >= 40, `Doc ${d.id} explica por que estudar`);
  assert(Array.isArray(d.points) && d.points.length >= 3, `Doc ${d.id} tem >= 3 pontos-chave`);
  assert(Array.isArray(d.articles) && d.articles.length >= 2, `Doc ${d.id} tem >= 2 dispositivos comentados`);
  for (const a of (d.articles || [])) {
    assert(typeof a.ref === 'string' && a.ref.length > 1 && typeof a.text === 'string' && a.text.length > 30 && typeof a.comment === 'string' && a.comment.length > 30,
      `Doc ${d.id} artigo comentado completo (${a.ref})`);
  }
  assert(Array.isArray(d.apply) && d.apply.length >= 2, `Doc ${d.id} tem aplicação prática`);
  assert(/^https?:\/\//.test(d.link || ''), `Doc ${d.id} tem link oficial http(s)`);
  assert(typeof d.citation === 'string' && d.citation.length >= 30, `Doc ${d.id} tem citação pronta`);
  assert(Array.isArray(d.relatedCourses), `Doc ${d.id} tem cursos relacionados`);
  for (const rid of (d.relatedCourses || [])) {
    assert(courseIds.has(rid), `Doc ${d.id} referencia curso existente: ${rid}`);
  }
  assert(docById(d.id) === d, `docById("${d.id}") funciona`);
}
const tutorialIds = new Set();
for (const t of TUTORIALS) {
  assert(typeof t.id === 'string' && t.id.length > 0 && !tutorialIds.has(t.id), `Tutorial id único: ${t.id}`);
  tutorialIds.add(t.id);
  assert(typeof t.tool === 'string' && t.tool.length > 1, `Tutorial ${t.id} tem ferramenta`);
  assert(typeof t.name === 'string' && t.name.length > 10, `Tutorial ${t.id} tem nome`);
  assert(tutCatIds.has(t.category), `Tutorial ${t.id} em categoria válida (${t.category})`);
  assert(/^#[0-9a-fA-F]{6}$/.test(t.color || ''), `Tutorial ${t.id} tem cor hex`);
  assert(typeof t.minutes === 'number' && t.minutes >= 10, `Tutorial ${t.id} tem duração`);
  assert(!!TUTORIAL_MOCKS[t.mockId], `Tutorial ${t.id} usa mockup existente (${t.mockId})`);
  assert(typeof t.intro === 'string' && t.intro.length >= 40, `Tutorial ${t.id} tem introdução`);
  assert(Array.isArray(t.steps) && t.steps.length >= 5, `Tutorial ${t.id} tem >= 5 passos (${t.steps ? t.steps.length : 0})`);
  const mock = TUTORIAL_MOCKS[t.mockId];
  for (const s of (t.steps || [])) {
    assert(typeof s.t === 'string' && s.t.length > 3 && typeof s.d === 'string' && s.d.length > 40, `Tutorial ${t.id} passo completo: ${s.t}`);
    assert(!!(mock && mock.zones && mock.zones[s.zone]), `Tutorial ${t.id} passo aponta para zona válida do mock (${s.zone})`);
  }
  assert(Array.isArray(t.shortcuts) && t.shortcuts.length >= 3, `Tutorial ${t.id} tem >= 3 atalhos`);
  for (const sc of (t.shortcuts || [])) assert(Array.isArray(sc) && sc.length === 2 && sc[0] && sc[1], `Tutorial ${t.id} atalho [tecla, ação]`);
  assert(typeof t.practice === 'string' && t.practice.length >= 30, `Tutorial ${t.id} tem prática proposta`);
  assert(Array.isArray(t.checklist) && t.checklist.length >= 3, `Tutorial ${t.id} tem checklist`);
  assert(Array.isArray(t.errors) && t.errors.length >= 2, `Tutorial ${t.id} tem erros comuns`);
  assert(Array.isArray(t.relatedCourses), `Tutorial ${t.id} tem cursos relacionados`);
  for (const rid of (t.relatedCourses || [])) {
    assert(courseIds.has(rid), `Tutorial ${t.id} referencia curso existente: ${rid}`);
  }
  assert(tutorialById(t.id) === t, `tutorialById("${t.id}") funciona`);
}
// mockups: estrutura completa + zonas obrigatórias + HTML renderizável
for (const [mid, m] of Object.entries(TUTORIAL_MOCKS)) {
  assert(typeof m.app === 'string' && m.app.length > 0, `Mock ${mid} tem nome do app`);
  assert(Array.isArray(m.sidebar) && m.sidebar.length > 0, `Mock ${mid} tem sidebar`);
  assert(Array.isArray(m.toolbar) && m.toolbar.length > 0, `Mock ${mid} tem toolbar`);
  assert(Array.isArray(m.panel) && m.panel.length > 0, `Mock ${mid} tem painel`);
  for (const z of ['sidebar', 'toolbar', 'canvas', 'panel', 'timeline']) {
    assert(!!(m.zones && m.zones[z] && m.zones[z].label && m.zones[z].hint), `Mock ${mid} tem zona "${z}" com label e hint`);
  }
  const html = tutorialMockHTML(mid, 'toolbar');
  assert(html.includes('mock-window') && html.includes('mock-zone') && html.includes('mock-toolbar hl'), `Mock ${mid} renderiza HTML com zona destacada`);
}
// Regras de injeção: cursos de Canva, design e FBI recebem conteúdo certo
const canvaTutorials = tutorialsForCourse({ id: 'canva', name: 'Canva e Design para Não-Designers', category: 'Artes & Design', desc: 'Canva' }, '');
assert(canvaTutorials.length >= 3 && canvaTutorials.some(t => t.id === 'canva-essencial'), 'Curso de Canva recebe tutoriais de Canva');
assert(canvaTutorials.some(t => t.id === 'canva-redes') && canvaTutorials.some(t => t.id === 'canva-apresentacao'), 'Curso de Canva recebe os 3 tutoriais de Canva');
const fbiTutorials = tutorialsForCourse({ id: 'cx-fbi-forense', name: 'Ciências Forenses e Criminalística', category: 'FBI & Investigação', desc: 'perícia, cadeia de custódia, vestígio' }, 'DNA');
assert(fbiTutorials.some(t => t.id === 'cadeia-custodia'), 'Curso forense do FBI recebe tutorial de cadeia de custódia');
assert(fbiTutorials.some(t => t.id === 'dna-forense-workflow'), 'Curso forense do FBI recebe tutorial de DNA forense');
const fbiDocs = docsForCourse({ id: 'cx-fbi-dna', name: 'Genética Forense: DNA, STR e CODIS', category: 'FBI & Investigação', desc: 'DNA forense, cadeia de custódia' }, '', 3);
assert(fbiDocs.length >= 2 && fbiDocs.length <= 4, 'Curso de DNA do FBI recebe 2–4 documentos oficiais');
assert(fbiDocs.some(d => /fbi|daubert|custodia|iso-27037|fre-901/.test(d.id)), 'Curso do FBI recebe documentos do FBI/forenses');
const lgpdDocs = docsForCourse({ id: 'cx-lgpd', name: 'LGPD, Privacidade e Proteção de Dados', category: 'Direito & Política', desc: 'LGPD privacidade' }, '', 0);
assert(lgpdDocs.some(d => d.id === 'lgpd'), 'Curso de LGPD recebe o documento da LGPD');
const anyTut = tutorialById('canva-essencial');
const inlineMini = tutorialInlineHTML(anyTut, 'mini', 1);
const inlineFull = tutorialInlineHTML(anyTut, 'full', 2);
assert(inlineMini.includes('lesson-tutorial') && inlineMini.includes('data-open-tutorial="canva-essencial"') && inlineMini.includes('mock-window'), 'tutorialInlineHTML (mini) traz tutorial + mockup + botão');
assert(inlineFull.includes('Prática proposta') && inlineFull.includes('Checklist do tutorial') && inlineFull.includes('Erros comuns'), 'tutorialInlineHTML (full) traz prática, checklist e erros');
const docsHtml = docsInlineHTML(fbiDocs);
assert(docsHtml.includes('lesson-docs') && docsHtml.includes('data-open-doc=') && docsHtml.includes('Abrir ficha comentada'), 'docsInlineHTML traz fichas e botão de abrir documento');
assert(pickTutorialForLesson({ id: 'canva', name: 'Canva', category: 'Artes & Design' }, '', 5) !== null, 'pickTutorialForLesson devolve tutorial para curso de Canva');
assert(pickTutorialForLesson({ id: 'curso-sem-regras-xyz', name: 'Curso Genérico', category: 'Categoria Inexistente' }, '', 1) === null, 'pickTutorialForLesson devolve null quando não há tutorial aplicável');

// ---- Novas áreas profissionais: tutoriais, documentos e cobertura total ----
const medTuts = tutorialsForCourse({ id: 'cx-med-medicina', name: 'Medicina: Formação Clínica e Prática', category: 'Medicina & Saúde', desc: 'anamnese, exame físico, emergências, ética' }, 'Anamnese');
assert(medTuts.length >= 4 && ['med-anamnese', 'med-sinais-vitais', 'med-soap', 'med-bls'].every(id => medTuts.some(t => t.id === id)), 'Cursos de Medicina recebem os 4 tutoriais clínicos');
const kaliTuts = tutorialsForCourse({ id: 'cx-kali-kali', name: 'Kali Linux: Pentest Ético e Segurança Ofensiva', category: 'Segurança Ofensiva & Kali', desc: 'Kali, pentest, redes, web, ética' }, 'Nmap');
assert(kaliTuts.length >= 4 && ['kali-nmap', 'kali-wireshark', 'kali-burp', 'kali-metasploit'].every(id => kaliTuts.some(t => t.id === id)), 'Cursos de Kali recebem os 4 tutoriais de ferramentas ofensivas');
const srvTuts = tutorialsForCourse({ id: 'cx-srv-servidores', name: 'Administração de Servidores Linux', category: 'Servidores & Infraestrutura', desc: 'Linux, redes, Docker, banco, DevOps' }, 'Nginx');
assert(srvTuts.length >= 5 && ['srv-linux', 'srv-nginx', 'srv-ssh-ufw', 'srv-docker', 'srv-backup'].every(id => srvTuts.some(t => t.id === id)), 'Cursos de Servidores recebem os 5 tutoriais de infraestrutura');
const toolTuts = tutorialsForCourse({ id: 'cx-tool-build', name: 'Crie Sua Própria Ferramenta', category: 'Crie Sua Própria Ferramenta', desc: 'CLI, FastAPI, IA local, distribuição' }, 'CLI');
assert(toolTuts.length >= 5 && ['tool-cli-python', 'tool-pyinstaller', 'tool-gh-actions', 'tool-ia-local', 'tool-fastapi'].every(id => toolTuts.some(t => t.id === id)), 'Cursos de Ferramentas recebem os 5 tutoriais de construção/distribuição');
assert(TUTORIAL_CATEGORIES.filter(c => ['medicina', 'kali', 'servidores', 'ferramentas', 'estudo'].includes(c.id)).length === 5, '5 novas categorias de tutoriais registradas');
// Todo curso da plataforma tem ao menos um tutorial prático aplicável (cobertura 100%)
const coursesWithoutTut = ALL.filter(c => tutorialsForCourse(c, '').length === 0);
assert(coursesWithoutTut.length === 0, `Todos os cursos têm ao menos 1 tutorial (sem tutorial: ${coursesWithoutTut.length} — ${coursesWithoutTut.slice(0, 5).map(c => c.id).join(', ')})`);
assert(ALL.every(c => docsForCourse(c, '', 0).length >= 1 && docsForCourse(c, '', 0).length <= 4), 'Todos os cursos recebem 1 a 4 documentos oficiais');
for (const cat of allCats) {
  assert(Array.isArray(CATEGORY_TUTORIALS[cat]) && CATEGORY_TUTORIALS[cat].length > 0, `Categoria "${cat}" tem tutoriais mapeados em CATEGORY_TUTORIALS`);
  for (const id of (CATEGORY_TUTORIALS[cat] || [])) assert(!!tutorialById(id), `CATEGORY_TUTORIALS["${cat}"] aponta tutorial existente: ${id}`);
  assert(Array.isArray(CATEGORY_TUTORIALS[cat]) && CATEGORY_TUTORIALS[cat].every(id => tutorialById(id)), `Categoria "${cat}" só referencia tutoriais válidos`);
}
// Documentos novos: saúde e delito informático
const medDocs = docsForCourse({ id: 'cx-med-medicina', name: 'Medicina', category: 'Medicina & Saúde', desc: 'anamnese, clínica, emergência' }, '', 0);
assert(medDocs.some(d => d.id === 'sus-8080') && medDocs.some(d => d.id === 'anvisa-9782') && medDocs.some(d => d.id === 'enfermagem-7498'), 'Cursos de Medicina recebem documentos do SUS, ANVISA e Enfermagem');
const kaliDocs = docsForCourse({ id: 'cx-kali-kali', name: 'Kali Linux: Pentest Ético', category: 'Segurança Ofensiva & Kali', desc: 'pentest, nmap, hacking ético' }, '', 0);
assert(kaliDocs.some(d => d.id === 'lei-12737') && kaliDocs[0].id === 'lei-12737', 'Cursos de Kali recebem primeiro a Lei 12.737/2012 (limite legal)');
const srvDocs = docsForCourse({ id: 'cx-srv-servidores', name: 'Servidores Linux', category: 'Servidores & Infraestrutura', desc: 'Linux, Docker, Nginx' }, '', 0);
assert(srvDocs.some(d => d.id === 'iso-27001') && srvDocs.some(d => d.id === 'nist-csf'), 'Cursos de Servidores recebem normas ISO 27001/NIST CSF');
const toolDocs = docsForCourse({ id: 'cx-tool-build', name: 'Crie Sua Própria Ferramenta', category: 'Crie Sua Própria Ferramenta', desc: 'CLI, FastAPI, distribuição' }, '', 0);
assert(toolDocs.length >= 2, 'Cursos de Ferramentas recebem documentos de boas práticas');
for (const id of ['sus-8080', 'anvisa-9782', 'enfermagem-7498', 'lei-12737']) {
  const d = docById(id);
  assert(!!d && d.category && DOC_CATEGORIES.some(c => c.id === d.category), `Documento novo ${id} existe em categoria válida`);
}

// ---- Fase 3: Termux & Linux no Android + OSINT & Investigação Digital ----
const trmsTuts = tutorialsForCourse({ id: 'cx-trms-termux', name: 'Termux: Linux e Terminal no Android do Zero', category: 'Termux & Linux no Android', desc: 'Termux, F-Droid, pkg, armazenamento, shell' }, 'Instalação segura pelo F-Droid');
assert(trmsTuts.length >= 5 && ['trms-primeiros-passos', 'trms-personalizacao', 'trms-ferramentas', 'trms-termux-api', 'trms-automacao'].every(id => trmsTuts.some(t => t.id === id)), 'Cursos de Termux recebem os 5 tutoriais de Termux/Android');
const osintTuts = tutorialsForCourse({ id: 'cx-osint-emails', name: 'OSINT de E-mails e Contas', category: 'OSINT & Investigação Digital', desc: 'OSINT, e-mails, MX, SPF, DKIM, DMARC, HIBP' }, 'Cabeçalhos de e-mail');
assert(osintTuts.length >= 5 && ['osint-google-dorks', 'osint-email', 'osint-vazados', 'osint-nomes', 'osint-relatorio'].every(id => osintTuts.some(t => t.id === id)), 'Cursos de OSINT recebem os 5 tutoriais de investigação digital');
assert(TUTORIAL_CATEGORIES.some(c => c.id === 'termux') && TUTORIAL_CATEGORIES.some(c => c.id === 'osint'), 'Novas categorias de tutoriais (termux e osint) registradas');
assert(!!TUTORIAL_MOCKS.termux && !!TUTORIAL_MOCKS.osint && !!TUTORIAL_MOCKS.breach, 'Novos mockups (termux, osint, breach) registrados');
assert(tutorialById('osint-vazados').mockId === 'breach', 'Tutorial de dados vazados usa o mockup breach');
assert(tutorialById('osint-email').mockId === 'osint' && tutorialById('trms-primeiros-passos').mockId === 'termux', 'Tutoriais de OSINT e Termux usam os novos mockups');
const laiDoc = docById('lai-12527'), rfcDoc = docById('rfc-5322'), twDoc = docById('termux-wiki');
assert(!!laiDoc && laiDoc.category === 'osint' && /12\.527\/2011/.test(laiDoc.title), 'Documento da LAI (Lei 12.527/2011) presente em OSINT');
assert(!!rfcDoc && rfcDoc.category === 'osint' && /RFC 5322/.test(rfcDoc.title) && rfcDoc.year === 2008, 'Documento RFC 5322 presente em OSINT');
assert(!!twDoc && twDoc.category === 'seguranca' && /Termux Wiki/.test(twDoc.title), 'Documento Termux Wiki presente');
const termuxDocs = docsForCourse({ id: 'cx-trms-termux', name: 'Termux: Linux e Terminal no Android do Zero', category: 'Termux & Linux no Android', desc: 'Termux, F-Droid, pkg' }, 'Instalação', 0);
assert(termuxDocs.length === 4 && termuxDocs[0].id === 'termux-wiki', 'Cursos de Termux recebem primeiro o Termux Wiki');
const vazadosDocs = docsForCourse({ id: 'cx-osint-vazados', name: 'Dados Vazados: Verificação, Resposta e Proteção', category: 'OSINT & Investigação Digital', desc: 'dados vazados, HIBP, LGPD, resposta a vazamento' }, 'HIBP', 0);
assert(vazadosDocs.length === 4 && vazadosDocs[0].id === 'lgpd', 'Curso de dados vazados recebe primeiro a LGPD');
assert(vazadosDocs.some(d => d.id === 'lai-12527') && vazadosDocs.some(d => d.id === 'rfc-5322'), 'Curso de dados vazados recebe LAI e RFC 5322');
const emailDocs = docsForCourse({ id: 'cx-osint-emails', name: 'OSINT de E-mails e Contas', category: 'OSINT & Investigação Digital', desc: 'OSINT de e-mails, MX, SPF, DKIM, DMARC' }, 'Cabeçalhos', 0);
assert(emailDocs.length === 4 && emailDocs[0].id === 'rfc-5322', 'Curso de OSINT de e-mails recebe primeiro a RFC 5322');
const osintDocs = docsForCourse({ id: 'cx-osint-nomes', name: 'OSINT de Nomes, Pessoas e Empresas', category: 'OSINT & Investigação Digital', desc: 'OSINT de nomes, pessoas, empresas, CNPJ' }, 'CNPJ', 0);
assert(osintDocs.length === 4 && osintDocs[0].id === 'lai-12527', 'Curso de OSINT de nomes recebe primeiro a LAI');
assert(/fontes abertas|LGPD|dados vazados|vazad/i.test(tutorialById('osint-vazados').intro), 'Tutorial de dados vazados reforça fontes abertas/LGPD');
assert(/seus|suas/i.test(tutorialById('osint-vazados').practice) && /HIBP/.test(tutorialById('osint-vazados').practice), 'Prática de dados vazados usa os próprios e-mails no HIBP');

// ---- Práticas profissionais (practical.js + data-practices*.js) ----
const { PRACTICAL_FRAMES, PRACTICAL_RECIPES, practicalFor, practicalDomainOf, practicalFrameOf, practicalRecipesOf } = R;
assert(Array.isArray(PRACTICAL_RECIPES) && PRACTICAL_RECIPES.length === 83, `83 receitas práticas (71 profissionais + 12 de matemática pura; atual: ${PRACTICAL_RECIPES.length})`);
assert(Object.keys(PRACTICAL_FRAMES).length === 9, `9 frames de prática (medicina, kali, servidores, ferramenta, termux, osint, fbi, matematica, default) — atual: ${Object.keys(PRACTICAL_FRAMES).length}`);
for (const dom of ['medicina', 'kali', 'servidores', 'ferramenta', 'termux', 'osint', 'fbi', 'matematica', 'default']) {
  const f = PRACTICAL_FRAMES[dom];
  assert(!!f && Array.isArray(f.steps) && f.steps.length >= 5 && typeof f.pre === 'string' && f.pre.length > 80, `Frame ${dom} tem roteiro (>=5 passos) e material em <pre>`);
  assert(!!f && f.safety.length > 30 && Array.isArray(f.troubleshoot) && f.troubleshoot.length >= 2 && Array.isArray(f.errors) && f.errors.length >= 2, `Frame ${dom} tem segurança, diagnóstico de falhas e erros comuns`);
  assert(!/undefined|NaN|\[object Object\]/.test(f.pre || ''), `Frame ${dom} sem artefatos no material <pre>`);
}
for (const dom of ['medicina', 'kali', 'servidores', 'ferramenta', 'termux', 'osint', 'matematica']) {
  const list = practicalRecipesOf(dom);
  assert(list.length >= 10, `Domínio ${dom} tem >= 10 receitas específicas (atual: ${list.length})`);
}
for (const r of PRACTICAL_RECIPES) {
  assert(['medicina', 'kali', 'servidores', 'ferramenta', 'termux', 'osint', 'matematica'].includes(r.domain), `Receita "${r.title}" em domínio profissional/matemático válido`);
  assert(typeof r.title === 'string' && r.title.length > 8 && typeof r.tool === 'string' && r.tool.length > 1, `Receita "${r.title}" tem título e ferramenta`);
  assert(typeof r.goal === 'string' && r.goal.length >= 30, `Receita "${r.title}" tem objetivo`);
  assert(typeof r.pre === 'string' && r.pre.length >= 80 && !/undefined|NaN|\[object Object\]/.test(r.pre), `Receita "${r.title}" tem material <pre> válido`);
  assert(Array.isArray(r.steps) && r.steps.length >= 4, `Receita "${r.title}" tem >= 4 passos detalhados (atual: ${r.steps ? r.steps.length : 0})`);
  for (const s of (r.steps || [])) {
    assert(Array.isArray(s) && s.length === 2 && s[0].length > 3 && s[1].length > 60, `Receita "${r.title}" passo completo: ${s[0]}`);
    assert(/Por quê:/i.test(s[1]) && /Como verificar:/i.test(s[1]), `Receita "${r.title}" passo "${s[0]}" explica o porquê e como verificar`);
  }
  assert(Array.isArray(r.check) && r.check.length >= 2, `Receita "${r.title}" tem critérios de aceite`);
  assert(Array.isArray(r.errors) && r.errors.length >= 2, `Receita "${r.title}" tem erros comuns`);
  assert(Object.prototype.toString.call(r.re) === '[object RegExp]', `Receita "${r.title}" tem regex de correspondência`);
}
// practicalDomainOf identifica os cursos profissionais
for (const [id, dom] of [['cx-med-medicina', 'medicina'], ['cx-kali-kali', 'kali'], ['cx-srv-servidores', 'servidores'], ['cx-tool-build', 'ferramenta'], ['cx-trms-termux', 'termux'], ['cx-osint-osint', 'osint'], ['cx-fbi-forense', 'fbi']]) {
  assert(practicalDomainOf({ id }) === dom, `practicalDomainOf(${id}) = ${dom}`);
}
assert(practicalDomainOf({ id: 'cx-trms-api', name: 'Termux:API e Automação no Android', category: 'Termux & Linux no Android', desc: 'Termux' }) === 'termux', 'practicalDomainOf identifica Termux pela categoria/nome');
assert(practicalDomainOf({ id: 'cx-osint-vazados', name: 'Dados Vazados', category: 'OSINT & Investigação Digital', desc: 'vazamentos' }) === 'osint', 'practicalDomainOf identifica OSINT pela categoria/nome');
assert(practicalDomainOf({ id: 'cx-fbi-osint', name: 'OSINT: Inteligência de Fontes Abertas', category: 'FBI & Investigação', desc: 'OSINT' }) === 'fbi', 'cx-fbi-osint (curso antigo) mantém o domínio fbi pelo prefixo');
assert(practicalDomainOf({ id: 'curso-x', name: 'Curso de OSINT na prática', category: 'Tecnologia', desc: 'investigação' }) === 'osint', 'practicalDomainOf identifica OSINT por palavra-chave no nome');
assert(practicalDomainOf({ id: 'curso-generico', name: 'Culinária Básica', category: 'Gastronomia & Turismo', desc: 'receitas' }) === 'default', 'Curso sem área profissional cai no frame default');
// practicalFor escolhe a receita específica por tópico
const recNmap = practicalFor({ id: 'cx-kali-redes', name: 'Redes', category: 'Segurança Ofensiva & Kali' }, 'Nmap: descoberta de hosts e varredura de portas');
assert(!!recNmap && recNmap.domain === 'kali' && /Nmap/i.test(recNmap.title), 'practicalFor escolhe receita de Nmap para tópico de Nmap em curso Kali');
const recAnamnese = practicalFor({ id: 'cx-med-semiologia', name: 'Semiologia', category: 'Medicina & Saúde' }, 'Anamnese e HDA');
assert(!!recAnamnese && recAnamnese.domain === 'medicina' && /Anamnese/i.test(recAnamnese.title), 'practicalFor escolhe receita de Anamnese para curso de Medicina');
const recDocker = practicalFor({ id: 'cx-srv-docker', name: 'Docker', category: 'Servidores & Infraestrutura' }, 'Docker Compose: serviços e volumes');
assert(!!recDocker && recDocker.domain === 'servidores' && /Docker/i.test(recDocker.title), 'practicalFor escolhe receita de Docker para curso de Servidores');
const recFastapi = practicalFor({ id: 'cx-tool-web', name: 'FastAPI', category: 'Crie Sua Própria Ferramenta' }, 'FastAPI: rotas e autenticação');
assert(!!recFastapi && recFastapi.domain === 'ferramenta' && /FastAPI/i.test(recFastapi.title), 'practicalFor escolhe receita de FastAPI para curso de Ferramentas');
assert(practicalFor({ id: 'curso-generico', name: 'Culinária', category: 'Gastronomia & Turismo' }, 'Mise en place e facas') === null, 'practicalFor devolve null quando não há receita (usa o frame da área)');
assert(/autoriza/i.test(practicalFrameOf('kali').safety), 'Frame de Kali reforça exigência de autorização escrita');
// Fase 3: receitas específicas de Termux e OSINT
const recTermuxApi = practicalFor({ id: 'cx-trms-api', name: 'Termux:API e Automação no Android', category: 'Termux & Linux no Android' }, 'Termux:API: notificações, clipboard e sensores do Android');
assert(!!recTermuxApi && recTermuxApi.domain === 'termux' && /Termux:API/.test(recTermuxApi.title), 'practicalFor escolhe receita de Termux:API para tópico de Termux:API');
const recZsh = practicalFor({ id: 'cx-trms-personalizacao', name: 'Personalização do Termux', category: 'Termux & Linux no Android' }, 'Trocar o shell padrão para zsh e instalar Oh My Zsh');
assert(!!recZsh && recZsh.domain === 'termux' && /Zsh/.test(recZsh.title), 'practicalFor escolhe receita de Zsh/Oh My Zsh para tópico de zsh');
const recDorks = practicalFor({ id: 'cx-osint-ferramentas', name: 'Ferramentas OSINT', category: 'OSINT & Investigação Digital' }, 'Google Dorks: operadores de busca avançada');
assert(!!recDorks && recDorks.domain === 'osint' && /Google Dorks/.test(recDorks.title), 'practicalFor escolhe receita de Google Dorks para tópico de dorks');
const recHibp = practicalFor({ id: 'cx-osint-vazados', name: 'Dados Vazados: Verificação, Resposta e Proteção', category: 'OSINT & Investigação Digital' }, 'Verificando se seus dados vazaram: HIBP, senhas e domínios');
assert(!!recHibp && recHibp.domain === 'osint' && /Dados vazados/.test(recHibp.title), 'practicalFor escolhe receita de dados vazados para tópico de HIBP');
assert(/próprios|autoriza|LGPD|ética/i.test(practicalFrameOf('osint').safety), 'Frame de OSINT reforça ética, LGPD e dados próprios');
assert(/próprio aparelho|F-Droid|root/i.test(practicalFrameOf('termux').safety), 'Frame de Termux reforça aparelho próprio e fonte oficial');
// Cobertura: todo tópico dos domínios termux e osint casa com uma receita do mesmo domínio
const part8Catalog = require('../scripts/catalog/part8-termux-osint.js');
for (const dom of part8Catalog) {
  const list = practicalRecipesOf(dom.key);
  assert(list.length >= 10, `Domínio ${dom.key} tem receitas específicas (${list.length})`);
  const sampleCourse = { id: dom.courses[0][0], name: dom.courses[0][1], category: dom.cat, desc: dom.courses[0][3] };
  for (const topic of dom.topics) {
    const rec = practicalFor(sampleCourse, topic);
    assert(!!rec && rec.domain === dom.key, `Tópico de ${dom.key} tem receita específica: ${topic} (${rec ? rec.title : 'sem receita'})`);
  }
}
// Receitas profissionais não usam dados de terceiros: Termux/OSINT reforçam limites éticos
const trmsRecText = PRACTICAL_RECIPES.filter(x => x.domain === 'termux').map(r => [r.goal, r.pre, ...r.steps.map(s => s[1]), ...r.errors].join(' ')).join(' ');
assert(/LGPD|privacidade|terceiros|não colete|revoga/i.test(trmsRecText), 'Receitas de Termux reforçam privacidade, permissões mínimas e limites');
const osintRecText = PRACTICAL_RECIPES.filter(x => x.domain === 'osint').map(r => [r.goal, r.pre, ...r.steps.map(s => s[1]), ...r.errors].join(' ')).join(' ');
assert(/LGPD|ética|crime|terceiros|autoriza/i.test(osintRecText), 'Receitas de OSINT reforçam LGPD, ética, autorização e limites legais');
// ---- Fase 4: Matemática 100% pura (sem JavaScript/Python) e receitas matemáticas ----
const { CATALOG_DOMAINS } = require('../scripts/catalog-data.js');
const { HARVARD_DEFS } = require('../scripts/harvard-data.js');
const matAplicada = CATALOG_DOMAINS.find(d => d.key === 'mat-aplicada');
assert(!!matAplicada && matAplicada.ownOnly === true, 'Matemática Aplicada usa apenas tópicos curados (ownOnly)');
const mathP4 = ALL.filter(c => c.category === 'Matemática' || c.category === 'Matemática Aplicada');
assert(mathP4.length === 27, `27 cursos de Matemática (7 base + 20 aplicada) — atual: ${mathP4.length}`);
for (const c of mathP4) assert(practicalDomainOf(c) === 'matematica', `practicalDomainOf(${c.id}) = matematica`);
assert(practicalDomainOf({ id: 'harvard-math55a', name: 'Harvard — Math 55a', category: 'Harvard' }) === 'matematica', 'Math 55a recebe domínio matematica');
assert(practicalDomainOf({ id: 'harvard-math21a', name: 'Harvard — Math 21a', category: 'Harvard' }) === 'matematica', 'Math 21a recebe domínio matematica');
const fakeMathCourse = { id: 'cx-calculo-1', name: 'Cálculo Diferencial e Integral I', category: 'Matemática Aplicada' };
for (const topic of matAplicada.topics) {
  const rec = practicalFor(fakeMathCourse, topic);
  assert(!!rec && rec.domain === 'matematica', `Tópico de Matemática Aplicada casa com receita matemática: ${topic}`);
}
// Cada curso de Matemática Aplicada recebe receita matemática em todos os tópicos do seu pool
for (const co of matAplicada.courses) {
  const course = { id: co.id, name: co.name, category: matAplicada.cat, desc: co.desc };
  for (const topic of matAplicada.topics) {
    const rec = practicalFor(course, topic);
    assert(!!rec && rec.domain === 'matematica', `${co.id} :: ${topic} → receita matemática`);
  }
}
// Nenhum curso de Matemática recebe receita de programação/segurança (sem fallback entre domínios)
const recNmapMath = practicalFor(fakeMathCourse, 'Nmap: descoberta de hosts e varredura de portas');
assert(!recNmapMath || recNmapMath.domain === 'matematica', `Curso de Matemática nunca recebe receita de Nmap/Kali (recebeu: ${recNmapMath ? recNmapMath.domain : 'nenhuma'})`);
const recFastMath = practicalFor(fakeMathCourse, 'FastAPI: rotas e autenticação');
assert(!recFastMath || recFastMath.domain === 'matematica', `Curso de Matemática nunca recebe receita de FastAPI (recebeu: ${recFastMath ? recFastMath.domain : 'nenhuma'})`);
assert(practicalFor({ id: 'curso-generico-p4', name: 'Culinária Básica', category: 'Gastronomia & Turismo' }, 'Nmap: portas') === null, 'Curso genérico não recebe receita de outro domínio (sem fallback cruzado)');
assert(/lápis|raciocínio|hipóteses/i.test(practicalFrameOf('matematica').safety), 'Frame de Matemática reforça raciocínio a lápis e hipóteses');
// Tutoriais e documentos de Matemática: apenas estudo/resolução de problemas, sem VS Code/Git/design
for (const c of mathP4) {
  const tuts = tutorialsForCourse(c, '');
  assert(tuts.length >= 1 && tuts.every(t => /^(matematica-problemas|estudo-ativo)$/.test(t.id)), `Tutoriais de ${c.id} são apenas de matemática/estudo (${tuts.map(t => t.id).join(',')})`);
  const docs = docsForCourse(c, '', 0);
  assert(docs.length >= 1 && docs.length <= 4, `Documentos de ${c.id} entre 1 e 4`);
}
// 12 novas matérias de Harvard: 30 especificações, tópicos curados e descrições válidas
assert(Array.isArray(HARVARD_DEFS) && HARVARD_DEFS.length === 30, `30 especificações de Harvard (atual: ${HARVARD_DEFS.length})`);
assert(new Set(HARVARD_DEFS.map(d => d.id)).size === 30, 'Ids das 30 matérias de Harvard são únicos');
for (const def of HARVARD_DEFS) {
  assert(Array.isArray(def.topics) && def.topics.length >= 20, `Harvard ${def.id} tem >= 20 tópicos curados (${def.topics ? def.topics.length : 0})`);
  assert(Array.isArray(def.mix), `Harvard ${def.id} define mix (mesmo que vazio)`);
  assert(typeof def.desc === 'string' && def.desc.length >= 40 && def.desc.length <= 300, `Harvard ${def.id} tem descrição substancial 40–300 (${def.desc ? def.desc.length : 0})`);
  assert(!/['"]/.test(def.name + def.desc + def.topics.join(' ')), `Harvard ${def.id} sem aspas ASCII em nome/descrição/tópicos`);
  assert(!!def.l1 && Array.isArray(def.l1.sections) && def.l1.sections.length >= 3 && typeof def.project === 'string' && def.project.length > 20, `Harvard ${def.id} tem abertura (3+ seções) e projeto`);
}
// Videoaula: marcador, player e novos arquivos
const uniSrc = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', 'university.js'), 'utf8');
const vaSrc = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', 'videoaula.js'), 'utf8');
assert(/uniBuildVideoaula/.test(uniSrc) && /data-videoaula/.test(uniSrc) && /data-va="play"/.test(uniSrc) && /data-va-transcript/.test(uniSrc), 'university.js gera player de videoaula com slides, play e transcrição');
assert(/harvardifyContent/.test(uniSrc) && /Nota do professor/.test(uniSrc) && /Objetivos de aprendizagem/.test(uniSrc) && /Síntese do professor/.test(uniSrc) && /Checklist de domínio/.test(uniSrc), 'university.js aplica estilo Harvard (nota, objetivos, síntese e checklist de domínio)');
assert(/videoaula/.test(uniSrc) && /uniIsMathCourse/.test(uniSrc), 'university.js tem videoaula e guarda de pureza matemática');
assert(/window\.VideoAula/.test(vaSrc) && /speechSynthesis/.test(vaSrc) && /data-va-seek/.test(vaSrc), 'videoaula.js implementa player offline (play, seek, narração opcional)');
const htmlSrc = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'index.html'), 'utf8');
assert(/js\/videoaula\.js/.test(htmlSrc) && /js\/data-practices-5\.js/.test(htmlSrc), 'index.html carrega videoaula.js e data-practices-5.js');
assert(htmlSrc.indexOf('js/data-practices-5.js') < htmlSrc.indexOf('js/data-university.js') && htmlSrc.indexOf('js/videoaula.js') < htmlSrc.indexOf('js/app.js'), 'Ordem dos scripts: practices-5 antes de university; videoaula antes de app');
assert(/695 cursos/.test(htmlSrc) && /216\.616 aulas/.test(htmlSrc) && /72 matérias de Harvard/.test(htmlSrc) && /[Vv]ideoaulas em todos os cursos/.test(htmlSrc), 'index.html atualizado com 695 cursos, 216.616 aulas, 72 Harvard e videoaulas');
const cssSrc = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'css', 'v2.css'), 'utf8');
assert(/\.videoaula-player/.test(cssSrc) && /\.lessons-status/.test(cssSrc) && /\.va-stage/.test(cssSrc), 'v2.css tem estilos do player e do carregamento progressivo');
const appSrc = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', 'app.js'), 'utf8');
assert(/requestAnimationFrame/.test(appSrc) && /lessons-status/.test(appSrc) && /courseRenderToken/.test(appSrc), 'app.js renderiza a lista de aulas progressivamente sem travar (até 5.000 aulas)');
assert(/VideoAula\.init/.test(appSrc) && /VideoAula\.stop/.test(appSrc) && /harvardifyContent/.test(appSrc), 'app.js inicializa/para videoaula e aplica harvardifyContent');

// Código renderizado pelos builders inline não pode ter HTML perigoso vindo de dados
for (const f of ['data-docs.js', 'data-docs-2.js', 'data-docs-3.js', 'data-docs-4.js', 'data-docs-5.js', 'data-docs-6.js', 'data-docs-7.js',
  'data-tutorials.js', 'data-tutorials-2.js', 'data-tutorials-3.js', 'data-tutorials-4.js', 'data-tutorials-5.js', 'data-tutorials-6.js', 'data-tutorials-7.js', 'data-tutorials-8.js',
  'library.js', 'practical.js', 'data-practices.js', 'data-practices-2.js', 'data-practices-3.js', 'data-practices-4.js', 'data-practices-5.js', 'university.js', 'videoaula.js']) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'renderer', 'js', f), 'utf8');
  assert(!/[\u4e00-\u9fff\u3040-\u30ff]/.test(code), `${f} sem CJK`);
  assert(!/[\u0400-\u04ff]/.test(code), `${f} sem cirílico`);
}

// ============================================================
section('RESUMO');
// ============================================================
console.log(`\nTotal: ${passed + failed} | ✅ Passou: ${passed} | ❌ Falhou: ${failed}`);
if (failed > 0) {
  console.log('\nFalhas:');
  failures.forEach(f => console.log('  - ' + f));
  process.exit(1);
} else {
  console.log('\n🎉 TODOS OS TESTES PASSARAM!');
  process.exit(0);
}