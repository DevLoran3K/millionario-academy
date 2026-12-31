/* ============ APLICAÇÃO PRINCIPAL ============
   Millionário Academy — Electron
   Estado: XP, lições, exercícios, provas, streak, tema, meta diária.
   Persistência via IPC (arquivo JSON no userData).
================================================ */

// ---------- CURSO GLOBAL UNIFICADO ----------
const ALL_COURSES = [
  // Curso flagship "Python — Do Zero à Faculdade" primeiro (aparece no dashboard)
  ...(typeof COURSES_PYTHON !== 'undefined' ? COURSES_PYTHON : []),
  // Mega curso "CEO de TI" (5.000 aulas — todas as áreas da TI)
  ...(typeof COURSES_CEO !== 'undefined' ? COURSES_CEO : []),
  // Matérias de Harvard (CS50x com 2.000 aulas + 17 disciplinas com 300 aulas)
  ...(typeof COURSES_HARVARD !== 'undefined' ? COURSES_HARVARD : []),
  // Catálogo de 500 cursos (42 matérias de Harvard + 458 em 20 áreas, 300 aulas cada)
  ...(typeof COURSES_CATALOG !== 'undefined' ? COURSES_CATALOG : []),
  ...COURSES,
  ...COURSES_MATH,
  ...COURSES_LANGS,
  ...COURSES_DEV,
  ...COURSES_SECURITY,
  ...COURSES_TECH,
  ...COURSES_LIFE,
  ...COURSES_GAMES,
  ...COURSES_REDACAO,
  ...COURSES_TECH2,
  ...COURSES_EEB,
  ...COURSES_SKILLS,
  ...COURSES_EXTRA1,
  ...COURSES_EXTRA2,
  ...COURSES_EXTRA3,
  ...COURSES_EXTRA4,
  ...COURSES_EXTRA5,
  ...COURSES_EXTRA6,
  ...COURSES_PRO
];

// ---------- EXPANSÕES NÍVEL SÊNIOR (runtime merge) ----------
// Lições intermediário→avançado→sênior dos cursos flagship
// (java, javascript, logica, csharp) definidas em data-courses-pro.js
if (typeof COURSE_EXPANSIONS !== 'undefined') {
  for (const c of ALL_COURSES) {
    const exp = COURSE_EXPANSIONS[c.id];
    if (exp) c.lessons.push(...exp);
  }
}

// ---------- AULAS COMPLETAS DE LONGA (deep content, runtime merge) ----------
// Cada data-deep-N.js define DEEP_CONTENT_N = { idLicao: htmlDaAulaCompleta }.
// Aulas deep SUBSTITUEM o content curto original e recalculam os minutos
// pela densidade real do texto (~320 chars/min de leitura técnica).
const DEEP_SOURCES = [
  typeof DEEP_CONTENT_1 !== 'undefined' && DEEP_CONTENT_1,
  typeof DEEP_CONTENT_2 !== 'undefined' && DEEP_CONTENT_2,
  typeof DEEP_CONTENT_3 !== 'undefined' && DEEP_CONTENT_3,
  typeof DEEP_CONTENT_4 !== 'undefined' && DEEP_CONTENT_4,
  typeof DEEP_CONTENT_5 !== 'undefined' && DEEP_CONTENT_5,
  typeof DEEP_CONTENT_6 !== 'undefined' && DEEP_CONTENT_6,
  typeof DEEP_CONTENT_7 !== 'undefined' && DEEP_CONTENT_7,
  typeof DEEP_CONTENT_8 !== 'undefined' && DEEP_CONTENT_8,
  typeof DEEP_CONTENT_9 !== 'undefined' && DEEP_CONTENT_9,
  typeof DEEP_CONTENT_10 !== 'undefined' && DEEP_CONTENT_10,
  typeof DEEP_CONTENT_11 !== 'undefined' && DEEP_CONTENT_11,
  typeof DEEP_CONTENT_12 !== 'undefined' && DEEP_CONTENT_12,
  typeof DEEP_CONTENT_13 !== 'undefined' && DEEP_CONTENT_13,
  typeof DEEP_CONTENT_14 !== 'undefined' && DEEP_CONTENT_14,
  typeof DEEP_CONTENT_15 !== 'undefined' && DEEP_CONTENT_15,
  typeof DEEP_CONTENT_16 !== 'undefined' && DEEP_CONTENT_16,
  typeof DEEP_CONTENT_17 !== 'undefined' && DEEP_CONTENT_17,
  typeof DEEP_CONTENT_18 !== 'undefined' && DEEP_CONTENT_18,
  typeof DEEP_CONTENT_19 !== 'undefined' && DEEP_CONTENT_19,
  typeof DEEP_CONTENT_20 !== 'undefined' && DEEP_CONTENT_20,
  typeof DEEP_CONTENT_21 !== 'undefined' && DEEP_CONTENT_21,
  typeof DEEP_CONTENT_22 !== 'undefined' && DEEP_CONTENT_22,
  typeof DEEP_CONTENT_23 !== 'undefined' && DEEP_CONTENT_23,
  typeof DEEP_CONTENT_24 !== 'undefined' && DEEP_CONTENT_24,
  typeof DEEP_CONTENT_25 !== 'undefined' && DEEP_CONTENT_25,
  typeof DEEP_CONTENT_26 !== 'undefined' && DEEP_CONTENT_26
];
const DEEP_ALL = Object.assign({}, ...DEEP_SOURCES.filter(Boolean));
let deepApplied = 0;
for (const c of ALL_COURSES) {
  for (const l of c.lessons) {
    const deep = DEEP_ALL[l.id];
    if (deep) {
      l.content = deep;
      l.minutes = Math.max(10, Math.round(deep.length / 320));
      deepApplied++;
    }
  }
}

// ---------- EXPANSÃO UNIVERSITÁRIA (120+ aulas por curso; CEO: 1.040) ----------
// data-university.js (gerado por scripts/build-university.js) define
// UNIVERSITY_LESSONS[courseId] = grade completa (aulas originais + aulas geradas).
// university.js monta o HTML longo de cada aula gerada. O conteúdo é criado
// sob demanda (getter) para o app abrir rápido e não ocupar memória à toa.
// Stub compacto: uma única classe com getter no protótipo (em vez de
// Object.defineProperty por aula) — mais rápido para 200 mil aulas e menos memória.
// A tupla [id, titulo, lvIdx, kindIdx, u, ph] é normalizada em buildUniversityLesson.
class UniStub {
  constructor(item, course) {
    this.id = item[0];
    this.title = item[1];
    this.level = (typeof UNI_LEVELS !== 'undefined' && UNI_LEVELS[item[2]]) || 'básico';
    this.kind = (typeof UNI_KINDS !== 'undefined' && UNI_KINDS[item[3]]) || 'teoria';
    this.minutes = 15;
    this._item = item;
    this._course = course;
  }
  get content() {
    if (!this._html) {
      const html = buildUniversityLesson(this._item, this._course, DEEP_ALL);
      this._html = html;
      this.minutes = Math.max(10, Math.round(html.length / 320));
    }
    return this._html || '';
  }
}
let universityApplied = 0;
if (typeof UNIVERSITY_LESSONS !== 'undefined' && typeof buildUniversityLesson === 'function') {
  for (const c of ALL_COURSES) {
    const plan = UNIVERSITY_LESSONS[c.id];
    if (!plan || !plan.length || c._universityApplied) continue;
    const baseById = new Map(c.lessons.map(l => [l.id, l]));
    const expanded = [];
    for (const item of plan) {
      if (!Array.isArray(item)) {
        const base = baseById.get(item.ref);
        if (!base) continue;
        if (!base.level && item.lv) base.level = item.lv;
        expanded.push(base);
      } else {
        expanded.push(new UniStub(item, c));
        universityApplied++;
      }
    }
    if (expanded.length) {
      c.lessons = expanded;
      c._universityApplied = true;
    }
  }
}

// ---------- ESTADO ----------
const state = {
  xp: 0,
  completedLessons: {},    // { lessonId: true }
  completedExercises: {},  // { exId: true }
  completedAlgorithms: {},
  completedExams: {},      // { examId: score(0-100) }
  completedTutorials: {},  // { tutorialId: true } (+25 XP na Biblioteca)
  readDocs: {},            // { docId: true } documentos estudados
  theme: 'dark',
  dailyGoal: 3,
  dailyLessons: {},        // { 'YYYY-MM-DD': count }
  streak: 0,
  lastStudyDate: null,
  volume: 40,
  a11y: { fontScale: 'md', contrast: false, motion: true }
};

let currentCourse = null;
let currentLesson = null;
let currentExercise = null;
let currentAlgorithm = null;
let currentExam = null;
let currentPlan = null;
let courseOrigin = 'courses'; // de onde o usuário veio (courses | dashboard)
let courseRenderToken = 0;     // cancela renderização progressiva ao trocar de tela/curso

const todayKey = () => new Date().toISOString().slice(0, 10);

// ---------- PERSISTÊNCIA ----------
async function loadState() {
  try {
    const saved = await window.millApp.loadProgress('progress');
    if (saved) Object.assign(state, saved);
    // compatibilidade com progresso salvo antes das novas coleções
    if (!state.completedLessons || typeof state.completedLessons !== 'object') state.completedLessons = {};
    if (!state.completedExercises || typeof state.completedExercises !== 'object') state.completedExercises = {};
    if (!state.completedAlgorithms || typeof state.completedAlgorithms !== 'object') state.completedAlgorithms = {};
    if (!state.completedExams || typeof state.completedExams !== 'object') state.completedExams = {};
    if (!state.dailyLessons || typeof state.dailyLessons !== 'object') state.dailyLessons = {};
    if (!state.completedTutorials || typeof state.completedTutorials !== 'object') state.completedTutorials = {};
    if (!state.readDocs || typeof state.readDocs !== 'object') state.readDocs = {};
    if (!state.a11y) state.a11y = { fontScale: 'md', contrast: false, motion: true };
  } catch (e) { console.warn('Falha ao carregar progresso:', e); }
  checkStreakBroken();
}

async function saveState() {
  try { await window.millApp.saveProgress('progress', state); }
  catch (e) { console.warn('Falha ao salvar progresso:', e); }
}

// Streak: só verifica quebra ao abrir (não incrementa)
function checkStreakBroken() {
  const today = todayKey();
  if (!state.lastStudyDate) return;
  if (state.lastStudyDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = yesterday.toISOString().slice(0, 10);

  if (state.lastStudyDate !== yKey) {
    state.streak = 0;
  }
}

// Streak: incrementa quando o usuário ESTUDA de verdade
function registerStudyDay() {
  const today = todayKey();
  if (state.lastStudyDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yKey = yesterday.toISOString().slice(0, 10);

  if (state.lastStudyDate === yKey) {
    state.streak += 1;
  } else {
    state.streak = 1;
  }
  state.lastStudyDate = today;
}

// ---------- XP / NÍVEL ----------
function xpForLevel(level) {
  return 250 * (level - 1) * level / 2;
}

function getLevelInfo() {
  let level = 1;
  while (state.xp >= xpForLevel(level + 1)) level++;
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const pct = Math.min(100, Math.round(((state.xp - base) / (next - base)) * 100));
  return { level, pct };
}

function addXp(amount) {
  const before = getLevelInfo().level;
  state.xp += amount;
  const after = getLevelInfo().level;
  if (after > before) {
    try {
      Promise.resolve(window.millApp.notify('🎉 Subiu de nível!', `Parabéns! Você alcançou o nível ${after}.`)).catch(() => {});
    } catch (e) {}
    showToast(`⬆️ LEVEL UP! Nível ${after} alcançado!`);
  }
  renderSidebar();
  saveState();
}

// ---------- NOTIFICAÇÃO / TOAST ----------
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
}

async function notify(title, body) {
  try { await window.millApp.notify(title, body); } catch (e) {}
  showToast(`${title} — ${body}`);
}

// ---------- NAVEGAÇÃO ----------
function showView(viewId) {
  // Ao sair da lista de aulas ou da lição, interrompe renderização pendente e vídeo.
  if (viewId !== 'course-detail') courseRenderToken++;
  if (viewId !== 'lesson' && window.VideoAula) {
    try { window.VideoAula.stop(); } catch (e) {}
  }
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const el = document.getElementById('view-' + viewId);
  if (el) el.classList.add('active');

  // Documento e tutorial fazem parte da Biblioteca: mantém o item do menu aceso.
  const navKey = (viewId === 'doc' || viewId === 'tutorial') ? 'library' : viewId;
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.view === navKey);
  });

  // Salto imediato ao topo (o CSS tem scroll-behavior:smooth, que animaria a troca de tela)
  const contentBox = document.getElementById('content');
  try { contentBox.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { contentBox.scrollTop = 0; }
  const rp = document.getElementById('reading-progress');
  if (rp) { rp.classList.toggle('show', viewId === 'lesson'); }
  updateReadingProgress();
}

// ---------- RENDER: SIDEBAR ----------
function renderSidebar() {
  const info = getLevelInfo();
  document.getElementById('xp-fill').style.width = info.pct + '%';
  document.getElementById('xp-level').textContent = 'Nv ' + info.level;
  document.getElementById('xp-pct').textContent = info.pct + '%';
  document.getElementById('streak-count').textContent = state.streak;
}

// ---------- RENDER: DASHBOARD ----------
function renderDashboard() {
  const lessonsDone = Object.keys(state.completedLessons).length;
  const exDone = Object.keys(state.completedExercises).length;
  const examsPassed = Object.keys(state.completedExams).length;

  document.getElementById('stat-xp').textContent = state.xp.toLocaleString('pt-BR');
  document.getElementById('stat-lessons').textContent = lessonsDone;
  document.getElementById('stat-exercises').textContent = exDone;
  document.getElementById('stat-exams').textContent = examsPassed;

  // frase do dia
  const q = quoteOfTheDay();
  document.getElementById('dq-text').textContent = `"${q.text}"`;
  document.getElementById('dq-author').textContent = `— ${q.author}`;

  // cursos em destaque no dashboard (10): flagship + CS50/Harvard + FBI
  const grid = document.getElementById('dashboard-courses');
  grid.innerHTML = '';
  const featuredIds = ['python', 'ceo-ti', 'cs50x', 'cs50ai', 'cs50w', 'cs50sql', 'cs50-cyber', 'cs50-dsa', 'cx-fbi-academia', 'harvard-justice'];
  const featured = featuredIds.map(id => ALL_COURSES.find(c => c.id === id)).filter(Boolean);
  for (const c of featured) grid.appendChild(buildCourseCard(c, 'dashboard'));

  // meta diária
  const doneToday = state.dailyLessons[todayKey()] || 0;
  document.getElementById('goal-progress').textContent = doneToday;
  document.getElementById('goal-target').textContent = state.dailyGoal;
  document.getElementById('goal-fill').style.width =
    Math.min(100, (doneToday / state.dailyGoal) * 100) + '%';
}

function videoCountOf(c) {
  if (typeof c._videoCount === 'number') return c._videoCount;
  let n = 0;
  for (const l of c.lessons) if (l && l.kind === 'videoaula') n++;
  c._videoCount = n;
  return n;
}

function buildCourseCard(c, origin) {
  const done = c.lessons.filter(l => state.completedLessons[l.id]).length;
  const pct = c.lessons.length ? Math.round((done / c.lessons.length) * 100) : 0;
  // tag de contagem sempre mostra o total real de aulas e a duração em dias
  const tagText = /^\d+ aulas · \d+ dias$/.test(c.tag || '') ? `${c.lessons.length} aulas · ${c.duration}` : c.tag;
  const card = document.createElement('div');
  card.className = 'course-card';
  card.innerHTML = `
    <span class="course-tag">${tagText}</span>
    <div class="course-ico">${c.icon}</div>
    <div class="course-name">${c.name}</div>
    <div class="course-desc">${c.desc}</div>
    <div class="course-meta">
      <span>${c.lessons.length} lições · 🎬 ${videoCountOf(c)} videoaulas${c.duration ? ' · ⏳ ' + c.duration : ''}</span>
      <span class="course-progress-text">${pct}% concluído</span>
    </div>
    <div class="course-bar"><div class="course-bar-fill" style="width:${pct}%"></div></div>
  `;
  card.addEventListener('click', () => openCourse(c.id, origin));
  return card;
}

// ---------- RENDER: CURSOS (com busca e filtro) ----------
let courseFilter = 'Todos';
let courseSearch = '';

function renderCourseFilters() {
  const cats = ['Todos', ...new Set(ALL_COURSES.map(c => c.category).filter(Boolean))];
  const wrap = document.getElementById('course-filters');
  wrap.innerHTML = '';
  for (const cat of cats) {
    const chip = document.createElement('div');
    chip.className = 'chip' + (courseFilter === cat ? ' active' : '');
    chip.textContent = cat;
    chip.addEventListener('click', () => {
      courseFilter = cat;
      renderCourseFilters();
      renderCourses();
    });
    wrap.appendChild(chip);
  }
}

function renderCourses() {
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = '';

  const search = courseSearch.toLowerCase().trim();
  const filtered = ALL_COURSES.filter(c => {
    const matchCat = courseFilter === 'Todos' || c.category === courseFilter;
    const matchSearch = !search ||
      c.name.toLowerCase().includes(search) ||
      c.desc.toLowerCase().includes(search) ||
      (c.category || '').toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-dim)">Nenhum curso encontrado.</p>';
    return;
  }
  for (const c of filtered) grid.appendChild(buildCourseCard(c, 'courses'));
}

// Escapa texto para uso seguro em innerHTML (títulos, nomes de curso etc.).
function escHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function openCourse(courseId, origin) {
  currentCourse = ALL_COURSES.find(c => c.id === courseId);
  if (!currentCourse) return;
  // Cancela qualquer renderização progressiva pendente de um curso aberto antes.
  courseRenderToken++;
  currentExercise = null;
  currentAlgorithm = null;
  currentExam = null;
  currentPlan = null;
  currentLesson = null;
  courseOrigin = origin || courseOrigin;

  document.getElementById('detail-title').textContent = currentCourse.icon + ' ' + currentCourse.name;
  document.getElementById('detail-desc').textContent = currentCourse.desc;

  // Cronograma em DIAS: cada aula é um bloco de dias dentro da duração do curso
  const totalDays = parseInt(currentCourse.duration, 10) || currentCourse.lessons.length;
  const totalLessonsPlanned = currentCourse.lessons.length;
  const planEl = document.getElementById('detail-plan');
  if (planEl) {
    const pace = totalLessonsPlanned <= totalDays
      ? `cada aula é um bloco de ~${Math.max(1, Math.round(totalDays / totalLessonsPlanned))} dias`
      : `o cronograma distribui ~${(totalLessonsPlanned / totalDays).toFixed(1)} aulas por dia`;
    planEl.textContent = `⏳ Cronograma: ${totalDays} dias · ${totalLessonsPlanned} aulas · ${pace} (teoria + laboratório + videoaula + projeto). Estude no seu ritmo e conclua cada aula só depois de praticar.`;
  }

  // botão de prova (se existir para esta área)
  const actions = document.getElementById('detail-actions');
  actions.innerHTML = '';
  const exam = EXAMS.find(e => e.courseArea === currentCourse.id);
  if (exam) {
    const btn = document.createElement('button');
    btn.className = 'btn-secondary';
    const score = state.completedExams[exam.id];
    btn.textContent = score !== undefined ? `📝 Refazer prova (nota anterior: ${score}%)` : '📝 Fazer prova desta área';
    btn.addEventListener('click', () => openExam(exam.id));
    actions.appendChild(btn);
  }

  // Biblioteca do curso: videoaulas, documentos oficiais e tutoriais práticos
  const extrasEl = document.getElementById('detail-extras');
  if (extrasEl) {
    let extraHtml = '';
    // Matemática pura: o curso exibe apenas as videoaulas na biblioteca — nada de
    // documentos jurídicos/de segurança ou tutoriais com ferramentas de programação.
    const detailIsMath = typeof uniIsMathCourse === 'function' && uniIsMathCourse(currentCourse);
    const cDocs = !detailIsMath && typeof docsForCourse === 'function' ? docsForCourse(currentCourse, '', 0) : [];
    const cTuts = !detailIsMath && typeof tutorialsForCourse === 'function' ? tutorialsForCourse(currentCourse, '') : [];
    const cVideos = videoCountOf(currentCourse);
    if (cDocs.length || cTuts.length || cVideos) {
      extraHtml += '<div class="detail-library"><div class="dl-title">📜 Biblioteca deste curso</div><div class="dl-chips">';
      if (cVideos) extraHtml += `<button class="dl-chip dl-video" id="btn-course-videoaula" title="Abrir a primeira videoaula do curso (player offline com slides, capítulos e transcrição)">🎬 ${cVideos.toLocaleString('pt-BR')} videoaula${cVideos > 1 ? 's' : ''} — assistir agora</button>`;
      for (const d of cDocs) extraHtml += `<button class="dl-chip dl-doc" data-open-doc="${escHtml(d.id)}" title="${escHtml(d.summary)}">${d.icon} ${escHtml(d.short || d.title)}</button>`;
      for (const t of cTuts) extraHtml += `<button class="dl-chip dl-tut" data-open-tutorial="${escHtml(t.id)}" title="${escHtml(t.tagline)}">🎓 ${escHtml(t.tool)}: ${escHtml(t.name.split(':')[0])}</button>`;
      extraHtml += '</div></div>';
    }
    extrasEl.innerHTML = extraHtml;
    const vbtn = extrasEl.querySelector('#btn-course-videoaula');
    if (vbtn) vbtn.addEventListener('click', () => {
      const idx = currentCourse.lessons.findIndex(l => l && l.kind === 'videoaula');
      if (idx >= 0) openLesson(currentCourse.lessons[idx]);
    });
  }

  // Lista de aulas: renderização PROGRESSIVA em blocos + um único listener delegado.
  // O cabeçalho e as primeiras ~100 aulas aparecem na hora; o restante (até 5.000
  // no CEO de TI) é anexado em frames seguintes com orçamento de tempo (~12 ms),
  // sem remover nenhuma aula. O CSS usa content-visibility para pintar só o visível.
  const list = document.getElementById('lessons-list');
  const PHASE_NAMES = {
    'básico': 'Fase 1 · Básico — Começo',
    'intermediário': 'Fase 2 · Intermediário — Meio',
    'avançado': 'Fase 3 · Avançado',
    'sênior': 'Fase 4 · Sênior — Fim'
  };
  const lessons = currentCourse.lessons;
  const hasLevels = lessons.some(l => l.level);
  const totalLessons = lessons.length;
  const renderToken = courseRenderToken;
  const CHUNK_SIZE = 100;
  const FRAME_BUDGET_MS = 12;
  let rendered = 0;
  let lastLevel = null;
  const totalFmt = totalLessons.toLocaleString('pt-BR');
  list.dataset.total = String(totalLessons);
  list.dataset.rendered = '0';
  list.dataset.loading = '1';
  list.innerHTML = `<div class="lessons-status" id="lessons-status" role="status" aria-live="polite">` +
    `<span class="ls-spinner" aria-hidden="true"></span>` +
    `<span class="ls-text">Carregando ${totalFmt} aulas com player de videoaula…</span>` +
    `<span class="ls-bar" aria-hidden="true"><span class="ls-fill" style="width:0%"></span></span>` +
    `</div>`;

  function lessonRowHtml(i) {
    const l = lessons[i];
    let out = '';
    if (hasLevels && l.level && l.level !== lastLevel) {
      out += `<div class="phase-header">${escHtml(PHASE_NAMES[l.level] || l.level)}</div>`;
    }
    if (l.level) lastLevel = l.level;
    const done = !!state.completedLessons[l.id];
    const levelBadge = l.level
      ? `<span class="level-badge level-${l.level.normalize('NFD').replace(/[^a-z]/g, '')}">${escHtml(l.level)}</span>`
      : '';
    const videoBadge = l.kind === 'videoaula'
      ? ` <span class="kind-badge kind-videoaula">🎬 videoaula</span>`
      : '';
    const dayStart = Math.floor(i * totalDays / totalLessons) + 1;
    const dayEnd = Math.max(dayStart, Math.floor((i + 1) * totalDays / totalLessons));
    const dayLabel = dayEnd > dayStart ? `Dias ${dayStart}–${dayEnd}` : `Dia ${dayStart}`;
    out += `<div class="lesson-row${done ? ' done' : ''}" data-lesson-idx="${i}" data-lesson-kind="${escHtml(l.kind || 'base')}">` +
      `<div class="lesson-num">${done ? '✓' : i + 1}</div>` +
      `<div class="lesson-info"><div class="lesson-name">${escHtml(l.title)}</div>` +
      `<div class="lesson-meta">${levelBadge}${videoBadge} 📖 ${dayLabel} de ${totalDays} · aula completa</div></div>` +
      `<div class="lesson-xp">+${XP_PER_LESSON} XP</div></div>`;
    return out;
  }

  function updateLoadStatus(done) {
    const st = document.getElementById('lessons-status');
    if (!st) return;
    const pct = totalLessons ? Math.round((rendered / totalLessons) * 100) : 100;
    const fill = st.querySelector('.ls-fill');
    const txt = st.querySelector('.ls-text');
    if (fill) fill.style.width = pct + '%';
    if (txt) {
      txt.textContent = done
        ? `✅ ${totalFmt} aulas carregadas — role a lista e escolha a sua próxima aula.`
        : `Carregando ${rendered.toLocaleString('pt-BR')} de ${totalFmt} aulas…`;
    }
    if (done) {
      st.classList.add('done');
      const sp = st.querySelector('.ls-spinner');
      if (sp) sp.remove();
    }
  }

  function appendChunk() {
    if (renderToken !== courseRenderToken) return false;
    const end = Math.min(totalLessons, rendered + CHUNK_SIZE);
    if (end <= rendered) return false;
    let html = '';
    for (let i = rendered; i < end; i++) html += lessonRowHtml(i);
    list.insertAdjacentHTML('beforeend', html);
    rendered = end;
    list.dataset.rendered = String(rendered);
    return true;
  }

  function finishLoading() {
    if (renderToken !== courseRenderToken) return;
    list.dataset.loading = '0';
    list.dataset.rendered = String(totalLessons);
    updateLoadStatus(true);
  }

  function renderMore() {
    if (renderToken !== courseRenderToken) return;
    if (rendered >= totalLessons) { finishLoading(); return; }
    const now = () => (window.performance && performance.now ? performance.now() : Date.now());
    // Janela minimizada/coberta: o Chromium pausa o rAF e limita timers a ~1/s.
    // Nesse caso (sem pintura na tela) terminamos os blocos restantes de uma vez,
    // em vez de esperar um bloco por segundo. Com a janela visível, o orçamento
    // de 12 ms por frame mantém a interface sempre responsiva.
    const hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden';
    const t0 = now();
    do {
      if (!appendChunk()) return;
    } while (rendered < totalLessons && (hidden || (now() - t0) < FRAME_BUDGET_MS));
    if (rendered >= totalLessons) { finishLoading(); return; }
    updateLoadStatus(false);
    scheduleNextFrame(renderMore);
  }

  // Agenda o próximo bloco no frame seguinte. O setTimeout de segurança garante
  // que a lista continue carregando mesmo se a janela for minimizada/ocultada
  // (nesse caso o Chromium pausa o requestAnimationFrame).
  const scheduleNextFrame = (fn) => {
    let fired = false;
    const run = () => { if (fired) return; fired = true; fn(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    setTimeout(run, 80);
  };

  // Primeiro bloco síncrono: o usuário vê as primeiras aulas imediatamente.
  appendChunk();
  if (rendered >= totalLessons) finishLoading();
  else {
    updateLoadStatus(false);
    scheduleNextFrame(renderMore);
  }

  list.onclick = (e) => {
    const row = e.target.closest('.lesson-row[data-lesson-idx]');
    if (!row || !list.contains(row) || !currentCourse) return;
    const lesson = currentCourse.lessons[Number(row.dataset.lessonIdx)];
    if (lesson) openLesson(lesson);
  };

  showView('course-detail');
}

// ---------- RENDER: LIÇÃO ----------
// Hash determinístico simples (mesma aula → mesmo tutorial/documento).
function lessonSeed(id) {
  let h = 0;
  const s = String(id || '');
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Aulas geradas (universidade) já trazem os blocos de documentos/tutorial do
// próprio gerador. As aulas de abertura (base, deep e catálogo) não têm: esta
// função anexa a biblioteca do curso no fim do conteúdo, sem duplicar.
function injectLessonLibrary(contentEl, course, lesson) {
  if (!contentEl || !course || typeof docsForCourse !== 'function' || typeof tutorialsForCourse !== 'function') return;
  // Matemática é 100% pura: sem tutoriais com mockups de programação nem documentos
  // jurídicos/de segurança disparados por palavras como "Programação linear".
  if (typeof uniIsMathCourse === 'function' && uniIsMathCourse(course)) return;
  const topic = lesson && lesson.title ? lesson.title : '';
  const seed = lessonSeed(lesson && lesson.id);
  try {
    if (!contentEl.querySelector('.lesson-docs') && typeof docsInlineHTML === 'function') {
      const docs = docsForCourse(course, topic, seed);
      if (docs && docs.length) contentEl.insertAdjacentHTML('beforeend', docsInlineHTML(docs));
    }
    if (!contentEl.querySelector('.lesson-tutorial') && typeof tutorialInlineHTML === 'function') {
      const list = tutorialsForCourse(course, topic);
      if (list && list.length) {
        const tut = list[seed % list.length];
        contentEl.insertAdjacentHTML('beforeend', tutorialInlineHTML(tut, 'mini', seed));
      }
    }
  } catch (e) { console.warn('[biblioteca] falha ao anexar extras à aula:', e); }
}

function updateReadingProgress() {
  const rp = document.getElementById('reading-progress');
  const fill = document.getElementById('reading-fill');
  if (!rp || !fill) return;
  const active = document.querySelector('.view.active');
  if (!active || active.id !== 'view-lesson') { fill.style.width = '0%'; return; }
  const c = document.getElementById('content');
  const max = Math.max(1, c.scrollHeight - c.clientHeight);
  const pct = Math.max(0, Math.min(100, (c.scrollTop / max) * 100));
  fill.style.width = pct.toFixed(1) + '%';
}

function openLesson(lesson) {
  currentExercise = null;
  currentAlgorithm = null;
  currentExam = null;
  currentPlan = null;
  currentLesson = lesson;
  document.querySelector('.lesson-footer').style.display = '';
  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-course').textContent = currentCourse ? currentCourse.name : '';
  const contentEl = document.getElementById('lesson-content');
  // Interrompe qualquer videoaula anterior antes de trocar o conteúdo.
  if (window.VideoAula) { try { window.VideoAula.stop(); } catch (e) {} }
  let lessonHtml = lesson.content;
  // Enquadramento explicativo de Harvard para aulas base/deep (as geradas já trazem).
  if (typeof harvardifyContent === 'function') {
    try { lessonHtml = harvardifyContent(lessonHtml, currentCourse, lesson); } catch (e) { console.warn('[harvardify] falhou:', e); }
  }
  contentEl.innerHTML = lessonHtml;
  // Cursos de Matemática não recebem biblioteca de programação nem explicação de código.
  const lessonIsMath = typeof uniIsMathCourse === 'function' && uniIsMathCourse(currentCourse);
  // Biblioteca do curso (documentos oficiais + tutorial prático) também nas aulas base
  if (!lessonIsMath) injectLessonLibrary(contentEl, currentCourse, lesson);
  // Explicação linha a linha para TODOS os blocos <pre> (código, SQL, HTML, roteiros…)
  if (!lessonIsMath && typeof enhanceCodeBlocks === 'function') {
    try { enhanceCodeBlocks(contentEl); } catch (e) { console.warn('[code-explain] falhou:', e); }
  }
  // Player offline das videoaulas (slides narrados, capítulos, transcrição e quiz)
  if (window.VideoAula) {
    try { window.VideoAula.init(contentEl); } catch (e) { console.warn('[videoaula] falhou:', e); }
  }
  document.querySelector('.lesson-footer').style.display = '';

  // Videoaula (abre busca do YouTube no navegador — conteúdo sempre atualizado)
  const header = document.querySelector('.lesson-header');
  const oldVid = header.querySelector('.video-lesson-btn');
  if (oldVid) oldVid.remove();
  if (lesson.videoSearch) {
    const videoBtn = document.createElement('button');
    videoBtn.className = 'btn-secondary video-lesson-btn';
    videoBtn.innerHTML = `▶ Assistir videoaula <span style="opacity:.6;font-size:11px">(YouTube)</span>`;
    videoBtn.addEventListener('click', () => {
      const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(lesson.videoSearch);
      try { window.millApp.openExternal(url); } catch (e) { window.open(url, '_blank'); }
    });
    header.appendChild(videoBtn);
  }

  const btn = document.getElementById('btn-complete');
  const done = !!state.completedLessons[lesson.id];
  btn.disabled = done;
  btn.textContent = done ? '✓ Lição concluída' : `✓ Concluir lição (+${XP_PER_LESSON} XP)`;

  showView('lesson');
}

function completeLesson() {
  if (!currentLesson || state.completedLessons[currentLesson.id]) return;

  state.completedLessons[currentLesson.id] = true;
  state.dailyLessons[todayKey()] = (state.dailyLessons[todayKey()] || 0) + 1;
  registerStudyDay();
  addXp(XP_PER_LESSON);

  const doneToday = state.dailyLessons[todayKey()];
  if (doneToday === state.dailyGoal) {
    notify('🎯 Meta diária atingida!', `Você completou ${state.dailyGoal} lições hoje. Sequência: ${state.streak} dias!`);
  } else {
    notify('✅ Lição concluída!', `"${currentLesson.title}" — +${XP_PER_LESSON} XP`);
  }

  const btn = document.getElementById('btn-complete');
  btn.disabled = true;
  btn.textContent = '✓ Lição concluída';
  renderSidebar();
  saveState();
}

// ---------- PROVAS ----------
function renderExams() {
  const list = document.getElementById('exams-list');
  list.innerHTML = '';

  for (const exam of EXAMS) {
    const score = state.completedExams[exam.id];
    const passed = score !== undefined && score >= 70;
    const row = document.createElement('div');
    row.className = 'lesson-row' + (passed ? ' done' : '');
    row.innerHTML = `
      <div class="lesson-num">${passed ? '✓' : '📝'}</div>
      <div class="lesson-info">
        <div class="lesson-name">${exam.title}</div>
        <div class="lesson-meta">${exam.questions.length} questões · aprovação 70%${score !== undefined ? ' · sua nota: ' + score + '%' : ''}</div>
      </div>
      <div class="lesson-xp">até ${exam.questions.length * 10} XP</div>
    `;
    row.addEventListener('click', () => openExam(exam.id));
    list.appendChild(row);
  }
}

function openExam(examId) {
  currentExam = EXAMS.find(e => e.id === examId);
  if (!currentExam) return;
  currentLesson = null;
  currentExercise = null;
  currentAlgorithm = null;
  currentPlan = null;

  document.getElementById('lesson-title').textContent = currentExam.title;
  document.getElementById('lesson-course').textContent = 'Prova · aprovação 70%';
  document.querySelector('.lesson-footer').style.display = 'none';

  const content = document.getElementById('lesson-content');
  content.innerHTML = '';

  const answers = new Array(currentExam.questions.length).fill(null);

  currentExam.questions.forEach((q, qi) => {
    const qBox = document.createElement('div');
    qBox.className = 'exam-question';
    qBox.innerHTML = `
      <div class="exam-q-num">Questão ${qi + 1} de ${currentExam.questions.length}</div>
      <div class="exam-q-text">${q.q}</div>
      <div class="exam-options"></div>
      <div class="exam-explanation" id="exam-expl-${qi}">${q.explanation}</div>
    `;
    const opts = qBox.querySelector('.exam-options');
    q.options.forEach((opt, oi) => {
      const btn = document.createElement('button');
      btn.className = 'exam-option';
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        if (answers[qi] !== null) return; // já respondida
        answers[qi] = oi;
        // marca seleção e revela resultado imediato
        [...opts.children].forEach((b, bi) => {
          b.disabled = true;
          if (bi === q.correct) b.classList.add('correct');
          else if (bi === oi) b.classList.add('wrong');
        });
        document.getElementById(`exam-expl-${qi}`).classList.add('show');
        checkAllAnswered();
      });
      opts.appendChild(btn);
    });
    content.appendChild(qBox);
  });

  const resultBox = document.createElement('div');
  resultBox.id = 'exam-result-box';
  content.appendChild(resultBox);

  function checkAllAnswered() {
    if (answers.some(a => a === null)) return;

    const correct = answers.filter((a, i) => a === currentExam.questions[i].correct).length;
    const total = currentExam.questions.length;
    const score = Math.round((correct / total) * 100);
    const passed = score >= 70;

    const firstTime = state.completedExams[currentExam.id] === undefined;
    if (passed) {
      state.completedExams[currentExam.id] = Math.max(score, state.completedExams[currentExam.id] || 0);
      if (firstTime) {
        const xp = correct * 10;
        registerStudyDay();
        addXp(xp);
        notify('📝 Prova aprovada!', `${currentExam.title} — ${score}% (+${xp} XP)`);
      } else {
        saveState();
        showToast(`📝 Nota: ${score}%`);
      }
    } else {
      saveState();
    }

    const box = document.getElementById('exam-result-box');
    box.innerHTML = `
      <div class="exam-result">
        <div class="exam-score">${score}%</div>
        <div class="exam-verdict ${passed ? 'pass' : 'fail'}">
          ${passed ? '✅ APROVADO!' : '❌ Reprovado — estude e tente de novo'}
        </div>
        <p style="color:var(--text-dim)">${correct} de ${total} questões corretas${firstTime && passed ? ` · +${correct * 10} XP` : ''}</p>
        <button class="btn-primary" id="exam-retry" style="margin-top:16px">🔄 Refazer prova</button>
      </div>
    `;
    box.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('exam-retry').addEventListener('click', () => openExam(currentExam.id));
    renderSidebar();
  }

  showView('lesson');
}

// ---------- EXERCÍCIOS ----------
function renderExercises() {
  const list = document.getElementById('exercises-list');
  list.innerHTML = '';

  for (const ex of EXERCISES) {
    const done = !!state.completedExercises[ex.id];
    const course = ALL_COURSES.find(c => c.id === ex.course);
    const row = document.createElement('div');
    row.className = 'lesson-row' + (done ? ' done' : '');
    row.innerHTML = `
      <div class="lesson-num">${done ? '✓' : '⚔'}</div>
      <div class="lesson-info">
        <div class="lesson-name">${ex.title}</div>
        <div class="lesson-meta">${course ? course.icon + ' ' + course.name : ''}</div>
      </div>
      <div class="lesson-xp">+${XP_PER_EXERCISE} XP</div>
    `;
    row.addEventListener('click', () => openExercise(ex));
    list.appendChild(row);
  }
}

function openExercise(ex) {
  currentExercise = ex;
  currentLesson = null;
  currentAlgorithm = null;
  currentExam = null;
  currentPlan = null;
  document.querySelector('.lesson-footer').style.display = 'none';
  const done = !!state.completedExercises[ex.id];
  const course = ALL_COURSES.find(c => c.id === ex.course);

  const content = document.getElementById('lesson-content');
  content.innerHTML = `
    <div class="exercise-body">
      <div class="exercise-statement">
        <h2>${ex.title}</h2>
        <p>${ex.statement}</p>
        <p style="color:var(--text-dim);font-size:13px">Curso: ${course ? course.icon + ' ' + course.name : ''}</p>
      </div>
      <input id="exercise-answer" class="exercise-answer" type="text"
             placeholder="Digite sua resposta..." ${done ? 'disabled' : ''}
             style="min-height:auto;font-family:inherit">
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button id="exercise-check" class="btn-primary" ${done ? 'disabled' : ''}>Verificar resposta</button>
        <button id="exercise-hint" class="btn-secondary">💡 Dica</button>
        <span style="font-size:13px;color:var(--gold)">+${XP_PER_EXERCISE} XP</span>
      </div>
      <div id="exercise-feedback" class="exercise-feedback"></div>
    </div>
  `;

  document.getElementById('lesson-title').textContent = 'Exercício';
  document.getElementById('lesson-course').textContent = course ? course.name : '';

  const input = document.getElementById('exercise-answer');
  const feedback = document.getElementById('exercise-feedback');

  if (done) {
    input.value = ex.answer;
    feedback.className = 'exercise-feedback ok';
    feedback.textContent = '✓ Você já resolveu este exercício!';
  }

  document.getElementById('exercise-hint').addEventListener('click', () => {
    feedback.className = 'exercise-feedback ok';
    feedback.textContent = '💡 ' + ex.hint;
  });

  document.getElementById('exercise-check').addEventListener('click', () => {
    const val = input.value.trim().toLowerCase();
    if (!val) {
      feedback.className = 'exercise-feedback fail';
      feedback.textContent = 'Digite uma resposta primeiro.';
      return;
    }
    const normalized = val.replace(/[.!?]+$/, '').trim();
    const target = ex.answer.toLowerCase().replace(/[.!?]+$/, '').trim();

    let correto = (normalized === target);
    if (!correto && target.length >= 4) {
      correto = normalized.includes(target) || (normalized.length >= 4 && target.includes(normalized));
    }

    if (correto) {
      state.completedExercises[ex.id] = true;
      registerStudyDay();
      addXp(XP_PER_EXERCISE);
      feedback.className = 'exercise-feedback ok';
      feedback.textContent = `✓ Correto! Resposta: ${ex.answer}`;
      input.disabled = true;
      document.getElementById('exercise-check').disabled = true;
      notify('⚔ Exercício resolvido!', `"${ex.title}" — +${XP_PER_EXERCISE} XP`);
      saveState();
    } else {
      feedback.className = 'exercise-feedback fail';
      feedback.textContent = '✗ Não foi dessa vez. Pense mais um pouco ou peça a dica.';
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('exercise-check').click();
  });

  showView('lesson');
}

// ---------- ALGORITMOS ----------
function renderAlgorithms() {
  const list = document.getElementById('algorithms-list');
  list.innerHTML = '';

  ALGORITHMS.forEach((a, i) => {
    const done = !!state.completedAlgorithms[a.id];
    const row = document.createElement('div');
    row.className = 'lesson-row' + (done ? ' done' : '');
    row.innerHTML = `
      <div class="lesson-num">${done ? '✓' : i + 1}</div>
      <div class="lesson-info">
        <div class="lesson-name">${a.title}</div>
        <div class="lesson-meta">📊 ${a.level} · ⏱ ${a.minutes} min</div>
      </div>
      <div class="lesson-xp">+${XP_PER_LESSON} XP</div>
    `;
    row.addEventListener('click', () => openAlgorithm(a));
    list.appendChild(row);
  });
}

function openAlgorithm(a) {
  currentExercise = null;
  currentLesson = null;
  currentAlgorithm = a;
  currentExam = null;
  currentPlan = null;
  document.querySelector('.lesson-footer').style.display = '';
  document.getElementById('lesson-title').textContent = a.title;
  document.getElementById('lesson-course').textContent = 'Algoritmos · ' + a.level;
  document.getElementById('lesson-content').innerHTML = a.content;

  const btn = document.getElementById('btn-complete');
  const done = !!state.completedAlgorithms[a.id];
  btn.disabled = done;
  btn.textContent = done ? '✓ Concluído' : `✓ Concluir (+${XP_PER_LESSON} XP)`;

  showView('lesson');
}

function completeAlgorithm() {
  if (!currentAlgorithm || state.completedAlgorithms[currentAlgorithm.id]) return;
  state.completedAlgorithms[currentAlgorithm.id] = true;
  state.dailyLessons[todayKey()] = (state.dailyLessons[todayKey()] || 0) + 1;
  registerStudyDay();
  addXp(XP_PER_LESSON);
  notify('🧮 Algoritmo dominado!', `"${currentAlgorithm.title}" — +${XP_PER_LESSON} XP`);
  const btn = document.getElementById('btn-complete');
  btn.disabled = true;
  btn.textContent = '✓ Concluído';
  renderSidebar();
  saveState();
}

// ---------- MOTIVAÇÃO ----------
let motivationFilter = 'todas';

function renderMotivation() {
  // frase do dia (destaque)
  const q = quoteOfTheDay();
  document.getElementById('motd-text').textContent = `"${q.text}"`;
  document.getElementById('motd-author').textContent = `— ${q.author}`;

  // filtros por categoria
  const wrap = document.getElementById('motivation-filters');
  wrap.innerHTML = '';
  for (const cat of MOTIVATION_CATEGORIES) {
    const chip = document.createElement('div');
    chip.className = 'chip' + (motivationFilter === cat.id ? ' active' : '');
    chip.textContent = `${cat.icon} ${cat.name}`;
    chip.addEventListener('click', () => {
      motivationFilter = cat.id;
      renderMotivation();
    });
    wrap.appendChild(chip);
  }

  // grid de frases
  const grid = document.getElementById('quotes-grid');
  grid.innerHTML = '';
  const list = motivationFilter === 'todas'
    ? MOTIVATION_QUOTES
    : MOTIVATION_QUOTES.filter(q2 => q2.category === motivationFilter);

  for (const qt of list) {
    const card = document.createElement('div');
    card.className = 'quote-card';
    const catName = (MOTIVATION_CATEGORIES.find(c => c.id === qt.category) || {}).name || qt.category;
    card.innerHTML = `
      <div class="quote-text">"${qt.text}"</div>
      <div class="quote-author">— ${qt.author}</div>
      <span class="quote-cat">${catName}</span>
    `;
    grid.appendChild(card);
  }
}

// ---------- TREINOS ----------
function renderFitness() {
  const grid = document.getElementById('fitness-plans');
  grid.innerHTML = '';

  for (const plan of FITNESS_PLANS) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <span class="course-tag">${plan.level}</span>
      <div class="course-ico">${plan.icon}</div>
      <div class="course-name">${plan.name}</div>
      <div class="course-desc">${plan.desc}</div>
      <div class="course-meta">
        <span>⏱ ${plan.duration}</span>
        <span class="course-progress-text">${plan.schedule}</span>
      </div>
    `;
    card.addEventListener('click', () => openFitnessPlan(plan.id));
    grid.appendChild(card);
  }
}

function openFitnessPlan(planId) {
  currentPlan = FITNESS_PLANS.find(p => p.id === planId);
  if (!currentPlan) return;
  currentLesson = null;
  currentExercise = null;
  currentAlgorithm = null;
  currentExam = null;

  document.getElementById('fit-title').textContent = `${currentPlan.icon} ${currentPlan.name}`;
  document.getElementById('fit-desc').textContent = currentPlan.desc;

  document.getElementById('fit-meta').innerHTML = `
    <div class="fit-meta-item">⏱ Duração: <strong>${currentPlan.duration}</strong></div>
    <div class="fit-meta-item">📅 Frequência: <strong>${currentPlan.schedule}</strong></div>
    <div class="fit-meta-item">🏋️ Exercícios: <strong>${currentPlan.exercises.length}</strong></div>
    <div class="fit-meta-item">📊 Nível: <strong>${currentPlan.level}</strong></div>
  `;

  const list = document.getElementById('fit-exercises');
  list.innerHTML = '';
  currentPlan.exercises.forEach((ex, i) => {
    const row = document.createElement('div');
    row.className = 'lesson-row';
    row.style.cursor = 'default';
    row.innerHTML = `
      <div class="lesson-num">${i + 1}</div>
      <div class="lesson-info">
        <div class="lesson-name fit-ex-name">${ex.name}</div>
        <div class="fit-ex-tip">💡 ${ex.tip}</div>
      </div>
      <div class="fit-ex-sets">${ex.sets}x ${ex.reps}<br><span style="color:var(--text-dim)">descanso ${ex.rest}</span></div>
    `;
    list.appendChild(row);
  });

  showView('fitness-detail');
}

// ---------- TIMER DE TREINO ----------
const workout = {
  steps: [],
  index: 0,
  remaining: 0,
  paused: false,
  interval: null,
  plan: null
};

function parseDuration(reps) {
  // "3 min" → 180 segundos
  const minMatch = reps.match(/(\d+)\s*min/);
  if (minMatch) return parseInt(minMatch[1], 10) * 60;
  // "30 seg" / "15-30 seg" → segundos (usa o MAIOR do range)
  const segMatch = reps.match(/(\d+)\s*(?:-\s*(\d+))?\s*seg/);
  if (segMatch) return parseInt(segMatch[2] || segMatch[1], 10);
  // "10-12" (reps) → ~3s por repetição (usa o MAIOR do range)
  const repMatch = reps.match(/(\d+)\s*(?:-\s*(\d+))?/);
  if (repMatch) return parseInt(repMatch[2] || repMatch[1], 10) * 3;
  return 30;
}

function buildWorkoutSteps(plan) {
  const steps = [];
  plan.exercises.forEach(ex => {
    for (let s = 0; s < ex.sets; s++) {
      steps.push({
        type: 'work',
        name: ex.name,
        detail: `Série ${s + 1} de ${ex.sets} · ${ex.reps}`,
        duration: parseDuration(ex.reps),
        tip: ex.tip
      });
      const restDur = parseDuration(ex.rest);
      if (s < ex.sets - 1 && restDur > 0) {
        steps.push({
          type: 'rest',
          name: 'Descanso',
          detail: `Respire. Próximo: ${ex.name}`,
          duration: restDur
        });
      }
    }
  });
  return steps;
}

function startWorkout() {
  if (!currentPlan) return;
  workout.plan = currentPlan;
  workout.steps = buildWorkoutSteps(currentPlan);
  workout.index = 0;
  workout.paused = false;
  showView('workout');
  showWorkoutStep();
  if (workout.interval) clearInterval(workout.interval);
  workout.interval = setInterval(workoutTick, 1000);
}

function showWorkoutStep() {
  const step = workout.steps[workout.index];
  if (!step) { finishWorkout(); return; }

  workout.remaining = step.duration;

  document.getElementById('workout-phase').textContent =
    step.type === 'rest' ? '🧘 DESCANSO' : '💪 EXERCÍCIO';
  document.getElementById('workout-name').textContent = step.name;
  document.getElementById('workout-detail').textContent = `${step.detail}${step.tip ? ' · ' + step.tip : ''}`;
  document.getElementById('workout-pause').textContent = '⏸ Pausar';

  // progresso (dots)
  const prog = document.getElementById('workout-progress');
  prog.innerHTML = '';
  workout.steps.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'workout-dot' + (i < workout.index ? ' done' : i === workout.index ? ' current' : '');
    prog.appendChild(dot);
  });

  updateWorkoutTimerDisplay();
}

function updateWorkoutTimerDisplay() {
  const m = Math.floor(workout.remaining / 60);
  const s = workout.remaining % 60;
  document.getElementById('workout-timer').textContent =
    `${m}:${s.toString().padStart(2, '0')}`;
}

function workoutTick() {
  if (workout.paused) return;
  workout.remaining--;
  if (workout.remaining <= 3 && workout.remaining > 0) beep(600, 0.08); // contagem
  updateWorkoutTimerDisplay();

  if (workout.remaining <= 0) {
    beep(880, 0.25); // fim do step
    workout.index++;
    if (workout.index >= workout.steps.length) {
      finishWorkout();
    } else {
      showWorkoutStep();
    }
  }
}

function finishWorkout() {
  clearInterval(workout.interval);
  workout.interval = null;
  beep(1200, 0.4);
  setTimeout(() => beep(1500, 0.5), 300);

  const xp = 100;
  registerStudyDay();
  addXp(xp);
  notify('💪 Treino concluído!', `${workout.plan.name} — +${xp} XP. Você é imparável!`);
  showView('fitness');
  renderFitness();
}

function beep(freq, dur) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (e) {}
}

// ---------- RENDER: TEMAS ----------
function renderThemes() {
  const grid = document.getElementById('themes-grid');
  grid.innerHTML = '';

  for (const t of THEMES) {
    const card = document.createElement('div');
    card.className = 'theme-card' + (state.theme === t.id ? ' active' : '');
    card.style.background = `linear-gradient(135deg, ${t.color}, rgba(255,255,255,0.06))`;
    card.innerHTML = `
      <span class="theme-check">✓</span>
      <div class="theme-card-name">${t.name}</div>
      <div class="theme-card-desc">${t.desc}</div>
    `;
    card.addEventListener('click', () => setTheme(t.id));
    grid.appendChild(card);
  }
}

function setTheme(id) {
  state.theme = id;
  themeEngine.setTheme(id);
  renderThemes();
  saveState();
  showToast(`🎨 Tema "${THEMES.find(t => t.id === id).name}" ativado`);
}

// ---------- FERRAMENTAS: GERADOR DE SENSI (lógica em data-sensi.js) ----------
function openSensiPanel() {
  document.getElementById('sensi-panel').classList.remove('hidden');
  document.getElementById('sensi-result').classList.add('hidden');
}

function renderSensiResult(s) {
  const wrap = document.getElementById('sensi-values');
  const labels = [
    ['Geral', s.geral], ['Ponto Vermelho', s.red], ['Mira 2x', s.x2],
    ['Mira 4x', s.x4], ['Mira AWM', s.awm], ['Olhadinha', s.olho]
  ];
  wrap.innerHTML = labels.map(([name, val]) => `
    <div class="sensi-item">
      <div class="sensi-item-name">${name}</div>
      <div class="sensi-item-val">${val}</div>
    </div>
  `).join('');

  document.getElementById('sensi-extra').innerHTML = `
    <div class="sensi-extra-row"><strong>📐 DPI recomendada:</strong> ${s.dpi} <span style="opacity:.6">(faixa do aparelho: ${s.dpiRange})</span></div>
    <div class="sensi-extra-row"><strong>🔫 Botão de tiro:</strong> ${s.botao} da tela</div>
    <div class="sensi-extra-row"><strong>📺 Resolução/gráfico:</strong> ${s.res} + FPS no máximo</div>
  `;
  document.getElementById('sensi-result').classList.remove('hidden');
  document.getElementById('sensi-result').scrollIntoView({ behavior: 'smooth' });
}

function initTools() {
  document.getElementById('btn-open-sensi').addEventListener('click', openSensiPanel);
  document.getElementById('sensi-close').addEventListener('click', () => {
    document.getElementById('sensi-panel').classList.add('hidden');
  });

  const dpiInput = document.getElementById('sensi-dpi');
  const dpiVal = document.getElementById('sensi-dpi-val');
  dpiInput.addEventListener('input', () => {
    const v = parseInt(dpiInput.value, 10);
    dpiVal.textContent = v > 0 ? String(v) : 'auto';
  });

  document.getElementById('sensi-generate').addEventListener('click', () => {
    const s = generateSensi(
      document.getElementById('sensi-device').value,
      parseInt(document.getElementById('sensi-hz').value, 10),
      document.getElementById('sensi-style').value,
      parseInt(document.getElementById('sensi-fingers').value, 10),
      parseInt(dpiInput.value, 10)
    );
    renderSensiResult(s);
    sensiLast = s;
  });

  document.getElementById('sensi-copy').addEventListener('click', () => {
    if (!sensiLast) return;
    const text = `Sensi Free Fire — Geral ${sensiLast.geral} | Ponto Vermelho ${sensiLast.red} | Mira 2x ${sensiLast.x2} | Mira 4x ${sensiLast.x4} | AWM ${sensiLast.awm} | Olhadinha ${sensiLast.olho} | DPI ${sensiLast.dpi} | Botão ${sensiLast.botao}`;
    try {
      navigator.clipboard.writeText(text).then(() => showToast('📋 Sensi copiada! Cola no jogo e ajusta no Clube de Tiro.'));
    } catch (e) {
      showToast('📋 ' + text);
    }
  });

  document.getElementById('sensi-reset').addEventListener('click', () => {
    document.getElementById('sensi-result').classList.add('hidden');
    document.getElementById('sensi-device').focus();
  });
}
let sensiLast = null;

// ---------- ACESSIBILIDADE ----------
function applyA11y() {
  const a = state.a11y;
  document.body.classList.toggle('a11y-lg', a.fontScale === 'lg');
  document.body.classList.toggle('a11y-xl', a.fontScale === 'xl');
  document.body.classList.toggle('a11y-contrast', !!a.contrast);
  document.body.classList.toggle('a11y-reduced', !a.motion);
  if (themeEngine) {
    if (a.motion) themeEngine.startLoop();
    else themeEngine.stopLoop();
  }
  const cBtn = document.getElementById('setting-contrast');
  const mBtn = document.getElementById('setting-motion');
  if (cBtn) cBtn.textContent = a.contrast ? 'Desativar' : 'Ativar';
  if (mBtn) mBtn.textContent = a.motion ? 'Desativar animações' : 'Ativar animações';
}

// ============================================================
// BIBLIOTECA — documentos oficiais comentados + tutoriais práticos
// ============================================================
let libTab = 'docs';
let libSearch = '';
let libFilter = 'Todos';

function libNorm(s) {
  return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function openLibraryTab(tab) {
  libTab = tab === 'tutorials' ? 'tutorials' : 'docs';
  libFilter = 'Todos';
  libSearch = '';
  const s = document.getElementById('lib-search');
  if (s) s.value = '';
  showView('library');
  renderLibrary();
}

function renderLibrary() {
  const tabs = document.querySelectorAll('#lib-tabs .lib-tab');
  tabs.forEach(t => t.classList.toggle('active', t.dataset.libTab === libTab));
  const docsEl = document.getElementById('lib-docs-count');
  const tutsEl = document.getElementById('lib-tut-count');
  if (docsEl) docsEl.textContent = (typeof OFFICIAL_DOCS !== 'undefined') ? OFFICIAL_DOCS.length : 0;
  if (tutsEl) tutsEl.textContent = (typeof TUTORIALS !== 'undefined') ? TUTORIALS.length : 0;

  const cats = (libTab === 'docs' ? (typeof DOC_CATEGORIES !== 'undefined' ? DOC_CATEGORIES : []) : (typeof TUTORIAL_CATEGORIES !== 'undefined' ? TUTORIAL_CATEGORIES : []));
  if (libFilter !== 'Todos' && !cats.some(c => c.id === libFilter)) libFilter = 'Todos';
  const fWrap = document.getElementById('lib-filters');
  fWrap.innerHTML = '';
  const allChip = document.createElement('div');
  allChip.className = 'chip' + (libFilter === 'Todos' ? ' active' : '');
  allChip.textContent = 'Todos';
  allChip.addEventListener('click', () => { libFilter = 'Todos'; renderLibrary(); });
  fWrap.appendChild(allChip);
  for (const c of cats) {
    const chip = document.createElement('div');
    chip.className = 'chip' + (libFilter === c.id ? ' active' : '');
    chip.textContent = c.icon + ' ' + c.name;
    chip.addEventListener('click', () => { libFilter = c.id; renderLibrary(); });
    fWrap.appendChild(chip);
  }

  const q = libNorm(libSearch).trim();
  const grid = document.getElementById('lib-grid');
  const count = document.getElementById('lib-count');
  if (libTab === 'docs') {
    const all = (typeof OFFICIAL_DOCS !== 'undefined') ? OFFICIAL_DOCS : [];
    const list = all.filter(d => {
      if (libFilter !== 'Todos' && d.category !== libFilter) return false;
      if (!q) return true;
      const hay = libNorm([d.title, d.short, d.org, d.summary, d.why, (d.points || []).join(' '), (d.articles || []).map(a => a.ref + ' ' + a.text + ' ' + a.comment).join(' '), d.citation].join(' '));
      return hay.includes(q);
    });
    if (count) count.textContent = `${list.length} de ${all.length} documentos`;
    grid.innerHTML = list.length ? list.map(d => docCardHTML(d, !!(state.readDocs && state.readDocs[d.id]))).join('') : '<p class="lib-empty">Nenhum documento encontrado para esta busca/filtro.</p>';
  } else {
    const all = (typeof TUTORIALS !== 'undefined') ? TUTORIALS : [];
    const list = all.filter(t => {
      if (libFilter !== 'Todos' && t.category !== libFilter) return false;
      if (!q) return true;
      const hay = libNorm([t.name, t.tool, t.tagline, t.intro, t.category, (t.steps || []).map(s => s.t + ' ' + s.d + ' ' + (s.tip || '')).join(' '), t.practice].join(' '));
      return hay.includes(q);
    });
    if (count) count.textContent = `${list.length} de ${all.length} tutoriais`;
    grid.innerHTML = list.length ? list.map(t => tutorialCardHTML(t, !!(state.completedTutorials && state.completedTutorials[t.id]))).join('') : '<p class="lib-empty">Nenhum tutorial encontrado para esta busca/filtro.</p>';
  }
}

function copyTextSafe(text, okMsg, btn) {
  const done = () => {
    if (typeof showToast === 'function') showToast(okMsg || '📋 Copiado!');
    if (btn) { const old = btn.textContent; btn.textContent = '✓ Copiado!'; setTimeout(() => { try { btn.textContent = old; } catch (e) {} }, 1600); }
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => showToast('Não foi possível copiar.'));
    else showToast('Área de transferência indisponível.');
  } catch (e) { showToast('Não foi possível copiar.'); }
}

function openExternalSafe(url) {
  if (!url || !/^https?:\/\//i.test(url)) { showToast('Link oficial inválido.'); return; }
  try {
    if (window.millApp && window.millApp.openExternal) window.millApp.openExternal(url);
    else window.open(url, '_blank');
  } catch (e) { try { window.open(url, '_blank'); } catch (e2) {} }
}

function openDoc(docId) {
  const doc = (typeof docById === 'function') ? docById(docId) : null;
  if (!doc) { showToast('Documento não encontrado.'); return; }
  if (state.readDocs && !state.readDocs[doc.id]) { state.readDocs[doc.id] = true; saveState(); }
  const cat = (typeof DOC_CATEGORIES !== 'undefined' && DOC_CATEGORIES.find(c => c.id === doc.category)) || { icon: '📄', name: doc.category };
  const relatedCourses = (doc.relatedCourses || []).map(id => ALL_COURSES.find(c => c.id === id)).filter(Boolean);
  let html = '';
  html += `<div class="doc-header"><div class="doc-icon">${doc.icon}</div><div class="doc-header-txt">` +
    `<div class="doc-cat">${cat.icon} ${escHtml(cat.name)}</div><h1 class="view-title">${escHtml(doc.title)}</h1>` +
    `<div class="doc-meta"><span class="lib-chip">🏛 ${escHtml(doc.org)}</span><span class="lib-chip">📅 ${escHtml(doc.year)}</span><span class="lib-chip">${escHtml(doc.tipo)}</span><span class="lib-chip">🌎 ${escHtml(doc.ambito)}</span><span class="lib-chip">🔎 ${escHtml(doc.fontes)}</span></div>` +
    `</div></div>`;
  html += `<div class="doc-actions"><button class="btn-primary" data-official-link="${escHtml(doc.link)}">🔗 Abrir fonte oficial</button>` +
    `<button class="btn-secondary" data-copy-citation="${escHtml(doc.citation)}">📋 Copiar citação</button>` +
    `<button class="btn-secondary" data-open-tutorial="cadeia-custodia" ${doc.category === 'fbi' || doc.category === 'justica' ? '' : 'hidden'}>🎓 Tutorial prático relacionado</button></div>`;
  html += `<div class="doc-disclaimer">ℹ️ <strong>Resumo comentado para estudo.</strong> O texto legal/técnico integral está na fonte oficial. Para casos concretos, consulte um profissional habilitado.</div>`;
  html += `<section class="doc-section"><h2>📌 Em resumo</h2><p class="doc-lead">${escHtml(doc.summary)}</p>`;
  if (doc.why) html += `<div class="doc-why"><strong>Por que estudar:</strong> ${escHtml(doc.why)}</div></section>`;
  if (doc.points && doc.points.length) {
    html += `<section class="doc-section"><h2>🎯 Pontos-chave</h2><ul class="doc-points">` + doc.points.map(p => `<li>${escHtml(p)}</li>`).join('') + `</ul></section>`;
  }
  if (doc.articles && doc.articles.length) {
    html += `<section class="doc-section"><h2>⚖️ Dispositivos e trechos comentados</h2><div class="doc-articles">`;
    doc.articles.forEach((a, i) => {
      html += `<article class="doc-article"><div class="da-ref"><span class="da-num">${i + 1}</span>${escHtml(a.ref)}</div>` +
        `<blockquote class="da-text">${escHtml(a.text)}</blockquote>` +
        `<div class="da-comment"><strong>💬 Comentário didático:</strong> ${escHtml(a.comment)}</div></article>`;
    });
    html += `</div></section>`;
  }
  if (doc.apply && doc.apply.length) {
    html += `<section class="doc-section"><h2>🛠 Aplicação prática</h2><ol class="doc-apply">` + doc.apply.map(x => `<li>${escHtml(x)}</li>`).join('') + `</ol></section>`;
  }
  if (relatedCourses.length) {
    html += `<section class="doc-section"><h2>🎓 Cursos relacionados</h2><div class="doc-related">` +
      relatedCourses.map(c => `<button class="dl-chip dl-course" data-open-course="${escHtml(c.id)}">${c.icon} ${escHtml(c.name)}</button>`).join('') + `</div></section>`;
  }
  html += `<section class="doc-section doc-cite"><h2>📚 Citação pronta</h2><p class="doc-citation">${escHtml(doc.citation)}</p>` +
    `<p class="doc-source-note">Fonte oficial: <button class="link-btn" data-official-link="${escHtml(doc.link)}">${escHtml(doc.link)} ↗</button></p></section>`;
  const body = document.getElementById('doc-body');
  body.innerHTML = html;
  body.querySelectorAll('[data-official-link]').forEach(b => b.addEventListener('click', () => openExternalSafe(b.dataset.officialLink)));
  body.querySelectorAll('[data-copy-citation]').forEach(b => b.addEventListener('click', () => copyTextSafe(b.dataset.copyCitation, '📋 Citação copiada!', b)));
  showView('doc');
}

// ---------- TUTORIAL INTERATIVO ----------
let currentTutorial = null;
let tutActiveStep = 0;
const tutVisited = new Set();

function paintTutMock(tut, zone) {
  const el = document.getElementById('tut-mock');
  if (!el || !tut) return;
  el.innerHTML = tutorialMockHTML(tut.mockId, zone);
  el.querySelectorAll('.mock-zone').forEach(z => {
    z.addEventListener('click', (ev) => {
      ev.stopPropagation();
      paintTutMock(tut, z.dataset.zone);
    });
  });
}

function renderTutSteps(tut) {
  const wrap = document.getElementById('tut-steps');
  if (!wrap) return;
  wrap.innerHTML = tut.steps.map((s, i) => {
    const cls = 'tut-step' + (i === tutActiveStep ? ' active' : '') + (tutVisited.has(i) ? ' visited' : '');
    return `<div class="${cls}" data-step-idx="${i}"><div class="ts-num">${tutVisited.has(i) && i !== tutActiveStep ? '✓' : i + 1}</div>` +
      `<div class="ts-body"><div class="ts-title">${escHtml(s.t)}</div><div class="ts-desc">${escHtml(s.d)}</div>` +
      (s.tip ? `<div class="ts-tip">💡 <strong>Dica:</strong> ${escHtml(s.tip)}</div>` : '') + `</div></div>`;
  }).join('');
  wrap.querySelectorAll('.tut-step').forEach(el => {
    el.addEventListener('click', () => selectTutStep(Number(el.dataset.stepIdx)));
  });
}

function updateTutProgress(tut) {
  const pct = Math.round((tutVisited.size / tut.steps.length) * 100);
  const fill = document.getElementById('tut-progress-fill');
  const text = document.getElementById('tut-progress-text');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = `${tutVisited.size} de ${tut.steps.length} passos explorados (${pct}%)`;
  const btn = document.getElementById('tut-complete');
  const done = !!(state.completedTutorials && state.completedTutorials[tut.id]);
  if (btn) {
    btn.disabled = done;
    btn.textContent = done ? '✓ Tutorial concluído (+25 XP creditado)' : '🎓 Concluir tutorial (+25 XP)';
  }
}

function selectTutStep(idx) {
  if (!currentTutorial) return;
  const tut = currentTutorial;
  tutActiveStep = Math.max(0, Math.min(tut.steps.length - 1, idx));
  tutVisited.add(tutActiveStep);
  renderTutSteps(tut);
  paintTutMock(tut, tut.steps[tutActiveStep].zone);
  updateTutProgress(tut);
}

function openTutorial(tutId) {
  const tut = (typeof tutorialById === 'function') ? tutorialById(tutId) : null;
  if (!tut) { showToast('Tutorial não encontrado.'); return; }
  currentTutorial = tut;
  tutActiveStep = 0;
  tutVisited.clear();
  tutVisited.add(0);
  const cat = (typeof TUTORIAL_CATEGORIES !== 'undefined' && TUTORIAL_CATEGORIES.find(c => c.id === tut.category)) || { icon: '🎓', name: tut.category };
  const relatedCourses = (tut.relatedCourses || []).map(id => ALL_COURSES.find(c => c.id === id)).filter(Boolean);
  const done = !!(state.completedTutorials && state.completedTutorials[tut.id]);
  let html = '';
  html += `<div class="tut-header" style="--tut-accent:${tut.color || '#d4af37'}"><div class="tut-icon">${tut.icon}</div><div class="tut-header-txt">` +
    `<div class="doc-cat">${cat.icon} ${escHtml(cat.name)} · Tutorial prático interativo</div><h1 class="view-title">${escHtml(tut.name)}</h1>` +
    `<div class="doc-meta"><span class="lib-chip">🧰 ${escHtml(tut.tool)}</span><span class="lib-chip">📶 ${escHtml(tut.level)}</span><span class="lib-chip">⏱ ~${tut.minutes} min</span><span class="lib-chip">🪜 ${tut.steps.length} passos</span><span class="lib-chip">🧩 Mockup interativo</span>${done ? '<span class="lib-chip lib-chip-done">✓ concluído</span>' : ''}</div>` +
    `<p class="tut-tagline">${escHtml(tut.tagline)}</p></div></div>`;
  html += `<p class="tut-intro">${escHtml(tut.intro)}</p>`;
  html += `<div class="tut-progress"><div class="tut-progress-bar"><div id="tut-progress-fill"></div></div><span id="tut-progress-text"></span></div>`;
  html += `<div class="tut-layout"><div class="tut-mock-col"><div class="tut-col-title">🖥 Interface ilustrativa — clique nas áreas destacadas</div><div id="tut-mock"></div>` +
    `<div class="tut-mock-tip">Os passos abaixo apontam para a área correspondente do mockup. Clique em um passo ou diretamente em uma zona destacada para ver a dica.</div></div>` +
    `<div class="tut-steps-col"><div class="tut-col-title">🪜 Passo a passo interativo</div><div id="tut-steps" class="tut-steps"></div></div></div>`;
  html += `<section class="doc-section"><h2>⌨️ Atalhos que economizam tempo</h2><table class="shortcut-table"><thead><tr><th>Atalho</th><th>Ação</th></tr></thead><tbody>` +
    tut.shortcuts.map(s => `<tr><td><code>${escHtml(s[0])}</code></td><td>${escHtml(s[1])}</td></tr>`).join('') + `</tbody></table></section>`;
  html += `<section class="doc-section tut-two-col"><div><h2>🛠 Prática proposta</h2><p>${escHtml(tut.practice)}</p>` +
    `<h2>⚠️ Erros comuns</h2><ul class="tut-errors">` + tut.errors.map(e => `<li>${escHtml(e)}</li>`).join('') + `</ul></div>` +
    `<div><h2>✅ Checklist do tutorial</h2><p class="tut-check-hint">Clique em cada item ao concluir:</p><ul class="tut-checklist">` +
    tut.checklist.map(c => `<li class="tut-check-item"><span class="tci-box">☐</span><span>${escHtml(c)}</span></li>`).join('') + `</ul>` +
    `<div class="tut-complete-row"><button id="tut-complete" class="btn-primary">🎓 Concluir tutorial (+25 XP)</button></div></div></section>`;
  if (relatedCourses.length) {
    html += `<section class="doc-section"><h2>🎓 Cursos relacionados</h2><div class="doc-related">` +
      relatedCourses.map(c => `<button class="dl-chip dl-course" data-open-course="${escHtml(c.id)}">${c.icon} ${escHtml(c.name)}</button>`).join('') + `</div></section>`;
  }
  const body = document.getElementById('tutorial-body');
  body.innerHTML = html;
  // checklist local (marca visual)
  body.querySelectorAll('.tut-check-item').forEach(li => {
    li.addEventListener('click', () => {
      const on = li.classList.toggle('checked');
      const box = li.querySelector('.tci-box'); if (box) box.textContent = on ? '☑' : '☐';
    });
  });
  const completeBtn = document.getElementById('tut-complete');
  if (completeBtn) completeBtn.addEventListener('click', () => completeTutorial(tut));
  renderTutSteps(tut);
  paintTutMock(tut, tut.steps[0].zone);
  updateTutProgress(tut);
  showView('tutorial');
}

function completeTutorial(tut) {
  if (!tut) return;
  if (!state.completedTutorials) state.completedTutorials = {};
  if (state.completedTutorials[tut.id]) return;
  state.completedTutorials[tut.id] = true;
  registerStudyDay();
  addXp(25);
  saveState();
  updateTutProgress(tut);
  const badge = document.querySelector('.tut-header .doc-meta');
  if (badge && !badge.querySelector('.lib-chip-done')) {
    const s = document.createElement('span'); s.className = 'lib-chip lib-chip-done'; s.textContent = '✓ concluído'; badge.appendChild(s);
  }
  showToast('🎓 Tutorial concluído! +25 XP');
  if (typeof notify === 'function') notify('🎓 Tutorial concluído!', `"${tut.name}" — +25 XP`);
}

// ============================================================
// TUTOR IA REAL — chat com streaming, contexto e configuração
// ============================================================
const tutor = new TutorAI();
let tutorChatInited = false;
let tutorCfgProviders = [];
let tutorStream = { raw: '', bubble: null, raf: 0 };
const TUTOR_ENV_MAP = { openai: 'OPENAI_API_KEY', groq: 'GROQ_API_KEY', openrouter: 'OPENROUTER_API_KEY', gemini: 'GEMINI_API_KEY / GOOGLE_API_KEY', ollama: '(não precisa de chave)', custom: 'MILL_AI_KEY' };

function initTutorChat() {
  if (tutorChatInited) return;
  tutorChatInited = true;
  const chat = document.getElementById('tutor-chat');
  if (!chat) return;
  const welcome = '### 👋 Olá! Sou o **Tutor IA real** do Millionário Academy\n\n' +
    'Não sou um bot de respostas prontas: cada resposta é gerada por um **modelo de linguagem real** (OpenAI, Groq, Google Gemini, OpenRouter, Ollama local ou qualquer endpoint compatível com OpenAI).\n\n' +
    '**O que eu consigo fazer:**\n' +
    '- Explicar a aula aberta, o curso e o código que você está estudando (uso o contexto automaticamente).\n' +
    '- Tirar dúvidas, montar planos de estudo, criar exercícios e simular provas.\n' +
    '- Explicar linha por linha qualquer bloco de código (botão 🤖 nas aulas ou no contexto).\n\n' +
    '**Como ativar (1 minuto):** clique em **⚙ Configurar IA**, escolha o provedor, informe o modelo e cole sua chave de API — ou use o **Ollama** local, que não precisa de chave. A chave fica só no seu computador e nunca é exibida aqui.\n\n' +
    'Depois é só perguntar. 💬';
  const bubble = addTutorBubble('bot', renderMarkdownLite(welcome));
  const foot = document.createElement('div'); foot.className = 'tm-actions';
  const b = document.createElement('button'); b.className = 'tm-btn'; b.textContent = '⚙ Configurar IA agora';
  b.addEventListener('click', () => openTutorConfig(true));
  foot.appendChild(b); bubble.appendChild(foot);
}

function addTutorBubble(role, html, extraClass) {
  const chat = document.getElementById('tutor-chat');
  const el = document.createElement('div');
  el.className = 'tutor-msg ' + role + (extraClass ? ' ' + extraClass : '');
  el.innerHTML = html;
  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
  return el;
}

function addTutorNotice(text) {
  const el = addTutorBubble('bot', '', 'tutor-notice');
  el.textContent = text;
  return el;
}

function addTutorActions(bubble, rawText) {
  if (!bubble || bubble.querySelector('.tm-actions')) return;
  const foot = document.createElement('div'); foot.className = 'tm-actions';
  const copy = document.createElement('button'); copy.className = 'tm-btn'; copy.textContent = '📋 Copiar resposta';
  copy.addEventListener('click', () => copyTextSafe(rawText, '📋 Resposta copiada!', copy));
  foot.appendChild(copy);
  bubble.appendChild(foot);
}

function updateTutorStatus() {
  const el = document.getElementById('tutor-status');
  if (!el) return;
  const c = tutor.config;
  if (tutor.isConfigured()) {
    el.className = 'tutor-status on';
    el.textContent = '● IA conectada · ' + (c.providerName || c.provider) + ' · ' + c.model;
    el.title = c.keySource === 'env' ? 'Chave via variável de ambiente ' + c.envVar : c.keySource === 'stored' ? 'Chave salva localmente' : 'Sem chave (serviço local)';
  } else {
    el.className = 'tutor-status off';
    el.textContent = '● IA não configurada — clique em Configurar IA';
    el.title = 'Informe provedor, modelo e chave de API (ou use Ollama local)';
  }
}

function renderTutorConfig(cfg) {
  if (!cfg) return;
  tutorCfgProviders = cfg.providers && cfg.providers.length ? cfg.providers : tutorCfgProviders;
  const sel = document.getElementById('tutor-cfg-provider');
  if (sel && tutorCfgProviders.length) {
    const cur = sel.value;
    sel.innerHTML = tutorCfgProviders.map(p => `<option value="${escHtml(p.id)}">${escHtml(p.name)}</option>`).join('');
    sel.value = cfg.provider || cur || 'openai';
  }
  const base = document.getElementById('tutor-cfg-base');
  const model = document.getElementById('tutor-cfg-model');
  const key = document.getElementById('tutor-cfg-key');
  const temp = document.getElementById('tutor-cfg-temp');
  const tempVal = document.getElementById('tutor-cfg-temp-val');
  const keyState = document.getElementById('tutor-cfg-key-state');
  const envEl = document.getElementById('tutor-cfg-env');
  if (base) base.value = cfg.baseUrl || '';
  if (model) model.value = cfg.model || '';
  if (temp) temp.value = cfg.temperature != null ? cfg.temperature : 0.6;
  if (tempVal) tempVal.textContent = Number(temp ? temp.value : 0.6).toFixed(1);
  if (key) {
    key.value = '';
    key.placeholder = cfg.hasKey
      ? `Chave salva (${cfg.keyMasked}) — deixe em branco para manter`
      : (cfg.requiresKey === false ? 'Serviço local: chave opcional' : 'cole aqui sua chave de API (ex.: sk-...)');
  }
  if (keyState) {
    keyState.textContent = cfg.hasKey
      ? (cfg.keySource === 'env' ? `via variável de ambiente ${cfg.envVar} (${cfg.keyMasked})` : `salva localmente (${cfg.keyMasked})`)
      : 'nenhuma chave configurada';
  }
  if (envEl) envEl.textContent = cfg.envVar || TUTOR_ENV_MAP[cfg.provider] || 'MILL_AI_KEY';
  updateTutorStatus();
}

function openTutorConfig(show) {
  const panel = document.getElementById('tutor-config');
  if (!panel) return;
  const open = show === undefined ? panel.classList.contains('hidden') : !!show;
  panel.classList.toggle('hidden', !open);
  if (open) {
    if (!tutor.config) tutor.loadConfig().then(renderTutorConfig);
    else renderTutorConfig(tutor.config);
    const focusEl = document.getElementById(tutor.config && tutor.config.hasKey ? 'tutor-cfg-model' : 'tutor-cfg-key');
    if (focusEl) setTimeout(() => { try { focusEl.focus(); } catch (e) {} }, 50);
  }
}

async function saveTutorConfig(silent) {
  const sel = document.getElementById('tutor-cfg-provider');
  const base = document.getElementById('tutor-cfg-base');
  const model = document.getElementById('tutor-cfg-model');
  const key = document.getElementById('tutor-cfg-key');
  const temp = document.getElementById('tutor-cfg-temp');
  const result = document.getElementById('tutor-cfg-result');
  const payload = {
    provider: sel ? sel.value : undefined,
    baseUrl: base ? base.value.trim() : undefined,
    model: model ? model.value.trim() : undefined,
    temperature: temp ? parseFloat(temp.value) : undefined
  };
  const newKey = key ? key.value.trim() : '';
  if (newKey) payload.apiKey = newKey;
  if (!payload.baseUrl) { if (result) { result.className = 'tc-result err'; result.textContent = '⚠ Informe a URL base do provedor.'; } return false; }
  if (!payload.model) { if (result) { result.className = 'tc-result err'; result.textContent = '⚠ Informe o nome do modelo.'; } return false; }
  if (result && !silent) { result.className = 'tc-result'; result.textContent = 'Salvando…'; }
  const cfg = await tutor.saveConfig(payload);
  if (!cfg || cfg.saved === false) {
    if (result) { result.className = 'tc-result err'; result.textContent = '⚠ Não foi possível salvar a configuração.'; }
    return false;
  }
  renderTutorConfig(cfg);
  if (result && !silent) { result.className = 'tc-result ok'; result.textContent = '✅ Configuração salva. ' + (tutor.isConfigured() ? 'A IA está pronta para responder.' : 'Informe uma chave de API (ou use Ollama local) para conversar.'); }
  return true;
}

async function testTutorConnection() {
  const result = document.getElementById('tutor-cfg-result');
  const btn = document.getElementById('tutor-cfg-test');
  const saved = await saveTutorConfig(true);
  if (!saved) return;
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Testando…'; }
  if (result) { result.className = 'tc-result'; result.textContent = '🔄 Enviando uma pergunta curta de teste ao provedor…'; }
  const r = await tutor.testConnection();
  if (result) {
    if (r && r.ok) { result.className = 'tc-result ok'; result.textContent = `✅ Conexão funcionando! ${r.provider || ''} · ${r.model || ''} respondeu em ${r.latency} ms.`; showToast('🔌 Conexão com a IA testada com sucesso!'); }
    else { result.className = 'tc-result err'; result.textContent = '❌ ' + ((r && r.error) || 'Falha ao conectar ao provedor.'); }
  }
  if (btn) { btn.disabled = false; btn.textContent = '🔌 Testar conexão'; }
}

function updateTutorContextUI() {
  const bar = document.getElementById('tutor-context');
  const txt = document.getElementById('tutor-context-text');
  if (!bar || !txt) return;
  const ctx = tutor.context;
  if (!ctx) { bar.classList.add('hidden'); txt.textContent = ''; return; }
  const parts = [];
  if (ctx.course) parts.push('📚 ' + (ctx.course.name || ctx.course.id));
  if (ctx.lesson) parts.push('📖 ' + ctx.lesson.title + (ctx.lesson.level ? ' (' + ctx.lesson.level + ')' : ''));
  if (ctx.code) parts.push('💻 código de ' + String(ctx.code).split('\n').length + ' linhas · ' + (ctx.language || 'linguagem'));
  if (ctx.extra) parts.push(ctx.extra);
  bar.classList.remove('hidden');
  txt.textContent = parts.join('  ·  ') || 'Contexto ativo';
}

function setTutorBusy(busy) {
  const send = document.getElementById('tutor-send');
  const stop = document.getElementById('tutor-stop');
  const typing = document.getElementById('tutor-typing');
  const input = document.getElementById('tutor-input');
  if (send) send.disabled = !!busy;
  if (stop) stop.classList.toggle('hidden', !busy);
  if (typing) typing.classList.toggle('hidden', !busy);
  if (input) input.disabled = false;
}

async function sendTutorMessage(textOverride) {
  const input = document.getElementById('tutor-input');
  const msg = String(textOverride != null ? textOverride : (input ? input.value : '')).trim();
  if (!msg) return;
  if (tutor.busy) { showToast('⏳ Aguarde a resposta atual ou clique em Parar.'); return; }
  initTutorChat();
  if (!tutor.config) await tutor.loadConfig();
  if (!tutor.isConfigured()) {
    addTutorNotice('🔑 Ainda não há uma IA configurada. Abra o painel abaixo, escolha um provedor (OpenAI, Groq, Gemini, OpenRouter ou Ollama local), informe o modelo e a chave de API — depois envie sua pergunta novamente.');
    openTutorConfig(true);
    if (input) input.value = msg;
    return;
  }
  const chat = document.getElementById('tutor-chat');
  addTutorBubble('user', escHtml(msg).replace(/\n/g, '<br>'), 'user');
  if (input) input.value = '';
  const bot = addTutorBubble('bot', '<span class="tm-cursor"></span>', 'streaming');
  tutorStream = { raw: '', bubble: bot, raf: 0 };
  setTutorBusy(true);
  tutor.onDelta = (delta, full) => {
    const typing = document.getElementById('tutor-typing');
    if (typing) typing.classList.add('hidden');
    tutorStream.raw = full;
    if (!tutorStream.raf) {
      tutorStream.raf = requestAnimationFrame(() => {
        tutorStream.raf = 0;
        if (currentTutorBubble(bot)) bot.innerHTML = renderMarkdownLite(tutorStream.raw);
        chat.scrollTop = chat.scrollHeight;
      });
    }
  };
  let res;
  try { res = await tutor.ask(msg); }
  catch (e) { res = { ok: false, error: 'Falha inesperada: ' + String((e && e.message) || e), text: tutorStream.raw }; }
  if (tutorStream.raf) { cancelAnimationFrame(tutorStream.raf); tutorStream.raf = 0; }
  const finalText = (res && typeof res.text === 'string' && res.text) ? res.text : tutorStream.raw;
  bot.classList.remove('streaming');
  if (res && res.ok) {
    bot.innerHTML = renderMarkdownLite(finalText);
    if (typeof enhanceCodeBlocks === 'function') { try { enhanceCodeBlocks(bot); } catch (e) {} }
    addTutorActions(bot, finalText);
  } else if (finalText && finalText.trim()) {
    bot.innerHTML = renderMarkdownLite(finalText) + `<div class="tm-error">${res && res.aborted ? '⏹ Geração interrompida pelo usuário.' : '⚠ ' + escHtml((res && res.error) || 'Erro na IA')}</div>`;
    if (!(res && res.aborted) && typeof enhanceCodeBlocks === 'function') { try { enhanceCodeBlocks(bot); } catch (e) {} }
  } else {
    bot.classList.add('tutor-notice');
    bot.textContent = res && res.aborted ? '⏹ Geração interrompida pelo usuário.' : '⚠ ' + ((res && res.error) || 'Não foi possível obter resposta da IA.');
  }
  chat.scrollTop = chat.scrollHeight;
  setTutorBusy(false);
  if (input) { try { input.focus(); } catch (e) {} }
}

function currentTutorBubble(bot) { return bot && bot.isConnected; }

function openTutorForLesson() {
  if (!currentCourse && !currentLesson) { showView('tutor'); initTutorChat(); return; }
  tutor.setContext({
    course: currentCourse ? { id: currentCourse.id, name: currentCourse.name, category: currentCourse.category, desc: currentCourse.desc } : null,
    lesson: currentLesson ? { title: currentLesson.title, level: currentLesson.level || '' } : null
  });
  updateTutorContextUI();
  showView('tutor');
  initTutorChat();
  updateTutorStatus();
  const input = document.getElementById('tutor-input');
  if (input) setTimeout(() => { try { input.focus(); } catch (e) {} }, 80);
  if (tutor.config && !tutor.isConfigured()) {
    addTutorNotice('🔑 O contexto da aula foi anexado. Configure um provedor de IA (ou use Ollama local) no painel "⚙ Configurar IA" para conversar com o modelo sobre esta aula.');
  }
}

function askTutorWithCode(code, lang) {
  const clean = String(code == null ? '' : code);
  tutor.setContext({
    course: currentCourse ? { id: currentCourse.id, name: currentCourse.name, category: currentCourse.category, desc: currentCourse.desc } : null,
    lesson: currentLesson ? { title: currentLesson.title, level: currentLesson.level || '' } : null,
    code: clean,
    language: lang || 'texto'
  });
  updateTutorContextUI();
  showView('tutor');
  initTutorChat();
  updateTutorStatus();
  if (tutor.isConfigured()) {
    sendTutorMessage('Explique linha por linha este bloco de código (' + (lang || 'linguagem') + '): primeiro o objetivo geral, depois o que cada linha faz e, por fim, como aplicar na prática e quais erros evitar.');
  } else {
    addTutorNotice('🔑 O bloco de código já está no contexto. Configure uma chave de API (ou use Ollama local) no painel "⚙ Configurar IA" e clique novamente em "🤖 Explicar com IA" para receber a explicação detalhada.');
    openTutorConfig(true);
  }
}

function initTutorEvents() {
  tutor.onConfig = renderTutorConfig;
  const sel = document.getElementById('tutor-cfg-provider');
  if (sel) {
    sel.addEventListener('change', () => {
      const p = tutorCfgProviders.find(x => x.id === sel.value);
      if (p) {
        const base = document.getElementById('tutor-cfg-base');
        const model = document.getElementById('tutor-cfg-model');
        if (base && p.baseUrl) base.value = p.baseUrl;
        if (model && p.model) model.value = p.model;
      }
      const envEl = document.getElementById('tutor-cfg-env');
      if (envEl) envEl.textContent = TUTOR_ENV_MAP[sel.value] || 'MILL_AI_KEY';
      const key = document.getElementById('tutor-cfg-key');
      if (key) key.placeholder = sel.value === 'ollama' ? 'Ollama local: chave opcional (não precisa)' : 'cole aqui sua chave de API (ex.: sk-...)';
    });
  }
}

// Abre o Tutor já com a configuração visível (atalho das Configurações)
function openTutorSettings() {
  showView('tutor');
  initTutorChat();
  updateTutorStatus();
  openTutorConfig(true);
}

// ---------- MÚSICA ----------
const player = new MusicPlayer();

function renderMusicTracks() {
  const wrap = document.getElementById('mp-tracks');
  wrap.innerHTML = '';
  player.tracks.forEach((t, i) => {
    const el = document.createElement('div');
    el.className = 'mp-track' + (player.playing && player.currentTrack === i ? ' playing' : '');
    el.innerHTML = `<span>♪ ${t.name}</span><span style="font-size:11px;opacity:.6">${t.bpm} bpm</span>`;
    el.addEventListener('click', () => { player.start(i); renderMusicTracks(); });
    wrap.appendChild(el);
  });
}

function updatePlayButton() {
  document.getElementById('mp-play').textContent = player.playing ? '⏸' : '▶';
}

// ---------- CONFIGURAÇÕES ----------
function renderSettings() {
  document.getElementById('setting-goal').value = state.dailyGoal;
}

// ---------- EVENTOS GLOBAIS ----------
function bindEvents() {
  // navegação
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      if (view === 'library') { showView('library'); renderLibrary(); return; }
      if (view === 'tutor') {
        showView('tutor');
        initTutorChat();
        if (!tutor.config) tutor.loadConfig().then(renderTutorConfig);
        else updateTutorStatus();
        return;
      }
      showView(view);
      if (view === 'dashboard') renderDashboard();
      if (view === 'courses') { renderCourseFilters(); renderCourses(); }
      if (view === 'exams') renderExams();
      if (view === 'exercises') renderExercises();
      if (view === 'algorithms') renderAlgorithms();
      if (view === 'motivation') renderMotivation();
      if (view === 'fitness') renderFitness();
      if (view === 'tools') { /* painel abre pelo botão */ }
      if (view === 'themes') renderThemes();
      if (view === 'settings') renderSettings();
    });
  });

  // atalhos do dashboard (Biblioteca / Tutoriais / Tutor IA)
  document.querySelectorAll('[data-goto-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.gotoView;
      if (v === 'library') openLibraryTab(btn.dataset.gotoTab || 'docs');
      else if (v === 'tutor') {
        showView('tutor'); initTutorChat();
        if (!tutor.config) tutor.loadConfig().then(renderTutorConfig); else updateTutorStatus();
      }
    });
  });

  // Biblioteca: abas, busca e cards (delegação)
  document.querySelectorAll('#lib-tabs .lib-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      libTab = tab.dataset.libTab === 'tutorials' ? 'tutorials' : 'docs';
      libFilter = 'Todos';
      renderLibrary();
    });
  });
  const libSearchEl = document.getElementById('lib-search');
  if (libSearchEl) libSearchEl.addEventListener('input', (e) => { libSearch = e.target.value; renderLibrary(); });
  const libGridEl = document.getElementById('lib-grid');
  if (libGridEl) {
    libGridEl.addEventListener('click', (e) => {
      const dc = e.target.closest('[data-doc-card]');
      if (dc) { openDoc(dc.dataset.docCard); return; }
      const tc = e.target.closest('[data-tutorial-card]');
      if (tc) { openTutorial(tc.dataset.tutorialCard); }
    });
  }

  // Botões de documentos/tutoriais/cursos dentro de aulas, fichas e tutoriais
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-open-doc],[data-open-tutorial],[data-open-course]');
    if (!el) return;
    if (el.dataset.openDoc) { e.preventDefault(); openDoc(el.dataset.openDoc); return; }
    if (el.dataset.openTutorial) { e.preventDefault(); openTutorial(el.dataset.openTutorial); return; }
    if (el.dataset.openCourse) { e.preventDefault(); openCourse(el.dataset.openCourse, 'library'); return; }
  });

  // barra de progresso de leitura da lição
  const contentEl = document.getElementById('content');
  if (contentEl) {
    let rafRead = 0;
    contentEl.addEventListener('scroll', () => {
      if (rafRead) return;
      rafRead = requestAnimationFrame(() => { rafRead = 0; updateReadingProgress(); });
    }, { passive: true });
  }

  // voltar (robusto: decide pela view ATIVA + contexto limpo)
  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
      const active = document.querySelector('.view.active');
      const activeId = active ? active.id.replace('view-', '') : 'dashboard';

      if (activeId === 'workout') {
        if (workout.interval) { clearInterval(workout.interval); workout.interval = null; }
        if (currentPlan) { showView('fitness-detail'); openFitnessPlan(currentPlan.id); }
        else { showView('fitness'); renderFitness(); }
        return;
      }
      if (activeId === 'lesson') {
        if (currentExam) { currentExam = null; showView('exams'); renderExams(); return; }
        if (currentExercise) { currentExercise = null; showView('exercises'); renderExercises(); return; }
        if (currentAlgorithm) { currentAlgorithm = null; showView('algorithms'); renderAlgorithms(); return; }
        if (currentLesson && currentCourse) { showView('course-detail'); openCourse(currentCourse.id); return; }
        showView('courses'); renderCourses(); return;
      }
      if (activeId === 'doc' || activeId === 'tutorial') {
        showView('library'); renderLibrary();
        return;
      }
      if (activeId === 'course-detail') {
        currentLesson = null;
        if (courseOrigin === 'dashboard') { showView('dashboard'); renderDashboard(); }
        else if (courseOrigin === 'library') { showView('library'); renderLibrary(); }
        else { showView('courses'); renderCourses(); }
        return;
      }
      if (activeId === 'fitness-detail') {
        currentPlan = null;
        showView('fitness'); renderFitness();
        return;
      }
      showView('dashboard');
    });
  });

  // concluir lição (contexto: lição ou algoritmo)
  document.getElementById('btn-complete').addEventListener('click', () => {
    if (currentAlgorithm) completeAlgorithm();
    else completeLesson();
  });

  // busca de cursos
  document.getElementById('course-search').addEventListener('input', (e) => {
    courseSearch = e.target.value;
    renderCourses();
  });

  // treino
  document.getElementById('btn-start-workout').addEventListener('click', startWorkout);
  document.getElementById('workout-pause').addEventListener('click', () => {
    workout.paused = !workout.paused;
    document.getElementById('workout-pause').textContent = workout.paused ? '▶ Retomar' : '⏸ Pausar';
  });
  document.getElementById('workout-skip').addEventListener('click', () => {
    workout.index++;
    if (workout.index >= workout.steps.length) finishWorkout();
    else showWorkoutStep();
  });
  document.getElementById('workout-prev').addEventListener('click', () => {
    if (workout.index > 0) {
      workout.index--;
      showWorkoutStep();
    }
  });

  // janela
  document.getElementById('btn-min').addEventListener('click', () => window.millApp.minimize());
  document.getElementById('btn-max').addEventListener('click', () => window.millApp.maximize());
  document.getElementById('btn-close').addEventListener('click', () => window.millApp.close());

  // música
  document.getElementById('btn-music').addEventListener('click', () => {
    const mp = document.getElementById('music-player');
    mp.classList.toggle('hidden');
    if (!mp.classList.contains('hidden')) renderMusicTracks();
  });
  document.getElementById('mp-close').addEventListener('click', () => {
    document.getElementById('music-player').classList.add('hidden');
  });
  document.getElementById('mp-play').addEventListener('click', () => {
    player.toggle(); updatePlayButton(); renderMusicTracks();
  });
  document.getElementById('mp-next').addEventListener('click', () => {
    player.next(); updatePlayButton(); renderMusicTracks();
  });
  document.getElementById('mp-prev').addEventListener('click', () => {
    player.prev(); updatePlayButton(); renderMusicTracks();
  });
  document.getElementById('mp-vol').addEventListener('input', (e) => {
    state.volume = parseInt(e.target.value, 10);
    player.setVolume(state.volume / 100);
    saveState();
  });

  // tutor IA real
  document.getElementById('tutor-send').addEventListener('click', () => sendTutorMessage());
  document.getElementById('tutor-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTutorMessage(); }
  });
  document.getElementById('tutor-stop').addEventListener('click', () => {
    if (tutor.busy) { tutor.abort(); showToast('⏹ Interrompendo geração…'); }
  });
  document.getElementById('btn-lesson-ai').addEventListener('click', openTutorForLesson);
  document.getElementById('tutor-cfg-toggle').addEventListener('click', () => openTutorConfig());
  document.getElementById('tutor-cfg-close').addEventListener('click', () => openTutorConfig(false));
  document.getElementById('tutor-cfg-save').addEventListener('click', () => saveTutorConfig(false));
  document.getElementById('tutor-cfg-test').addEventListener('click', testTutorConnection);
  document.getElementById('tutor-cfg-clear').addEventListener('click', async () => {
    const result = document.getElementById('tutor-cfg-result');
    const cfg = await tutor.saveConfig({ clearKey: true });
    if (cfg) renderTutorConfig(cfg);
    if (result) { result.className = 'tc-result ok'; result.textContent = '🗑 Chave salva removida deste provedor. Variáveis de ambiente, se existirem, continuam valendo.'; }
    showToast('🗑 Chave removida');
  });
  const tempEl = document.getElementById('tutor-cfg-temp');
  if (tempEl) tempEl.addEventListener('input', () => {
    const v = document.getElementById('tutor-cfg-temp-val'); if (v) v.textContent = parseFloat(tempEl.value).toFixed(1);
  });
  document.getElementById('tutor-context-clear').addEventListener('click', () => {
    tutor.clearContext(); updateTutorContextUI();
    showToast('📎 Contexto removido');
  });
  document.querySelectorAll('#tutor-quick .tutor-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.q || '';
      if (/código que está no contexto/i.test(q) && !(tutor.context && tutor.context.code)) {
        addTutorNotice('💻 Nenhum código no contexto agora. Abra uma aula e clique em "🤖 Explicar com IA" em qualquer bloco de código — o trecho vem automaticamente para cá.');
        return;
      }
      sendTutorMessage(q);
    });
  });
  initTutorEvents();
  const openCfgBtn = document.getElementById('setting-open-tutor-cfg');
  if (openCfgBtn) openCfgBtn.addEventListener('click', openTutorSettings);

  // configurações
  document.getElementById('setting-goal').addEventListener('change', (e) => {
    const v = parseInt(e.target.value, 10);
    if (v >= 1 && v <= 20) { state.dailyGoal = v; saveState(); renderDashboard(); }
  });
  document.getElementById('setting-notify-test').addEventListener('click', () => {
    notify('🔔 Teste de notificação', 'As notificações nativas estão funcionando!');
  });

  // acessibilidade
  document.querySelectorAll('.a11y-font').forEach(btn => {
    btn.addEventListener('click', () => {
      state.a11y.fontScale = btn.dataset.scale;
      applyA11y(); saveState();
      document.querySelectorAll('.a11y-font').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
  document.getElementById('setting-contrast').addEventListener('click', () => {
    state.a11y.contrast = !state.a11y.contrast;
    applyA11y(); saveState();
    showToast(state.a11y.contrast ? '🔍 Alto contraste ativado' : 'Contraste normal');
  });
  document.getElementById('setting-motion').addEventListener('click', () => {
    state.a11y.motion = !state.a11y.motion;
    applyA11y(); saveState();
    showToast(state.a11y.motion ? '✨ Animações ativadas' : '🧘 Animações reduzidas');
  });
  document.getElementById('setting-reset').addEventListener('click', () => {
    if (confirm('Tem certeza? Todo o progresso será apagado.')) {
      Object.assign(state, {
        xp: 0, completedLessons: {}, completedExercises: {}, completedAlgorithms: {},
        completedExams: {}, completedTutorials: {}, readDocs: {}, dailyLessons: {}, streak: 0, lastStudyDate: null
      });
      saveState();
      renderDashboard(); renderSidebar();
      if (document.querySelector('.view.active') && document.querySelector('.view.active').id === 'view-library') renderLibrary();
      showToast('🗑 Progresso reiniciado');
    }
  });
}

// ---------- INICIALIZAÇÃO ----------
let themeEngine;

// Diagnóstico: erros não tratados aparecem no console (capturados pelo main.js)
window.addEventListener('error', (e) => {
  console.error('[app] Erro global:', e.message, '@', (e.filename || '').split('/').pop() + ':' + e.lineno);
});
window.addEventListener('unhandledrejection', (e) => {
  console.error('[app] Promise rejeitada:', e.reason);
});

async function init() {
  // 1) LIGA A INTERFACE PRIMEIRO: os cliques funcionam mesmo se alguma
  // etapa de carregamento (tema, progresso, música) falhar depois.
  try { bindEvents(); } catch (e) { console.error('[app] bindEvents falhou:', e); }
  try { initTools(); } catch (e) { console.error('[app] initTools falhou:', e); }

  // 2) estado salvo (nunca bloqueia a interface em caso de falha)
  try { await loadState(); } catch (e) { console.warn('[app] loadState falhou:', e); }

  // 2b) configuração pública do Tutor IA (nunca expõe a chave)
  try {
    await tutor.loadConfig();
    renderTutorConfig(tutor.config);
  } catch (e) { console.warn('[app] tutor config falhou:', e); }

  // 3) motor de temas (se falhar, o app continua utilizável)
  try {
    themeEngine = new ThemeEngine(document.getElementById('particles'));
    themeEngine.setTheme(state.theme || 'dark');
  } catch (e) { console.warn('[app] ThemeEngine falhou:', e); }

  // 4) volume salvo
  try {
    document.getElementById('mp-vol').value = state.volume;
    player.setVolume(state.volume / 100);
  } catch (e) { console.warn('[app] volume falhou:', e); }

  // 5) primeira renderização
  try { applyA11y(); } catch (e) { console.warn('[app] applyA11y falhou:', e); }
  try { renderSidebar(); } catch (e) { console.warn('[app] renderSidebar falhou:', e); }
  try { renderDashboard(); } catch (e) { console.warn('[app] renderDashboard falhou:', e); }
  showView('dashboard');

  // 6) saudação
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
  showToast(`${greet}, Rafael! 👋 ${state.streak > 0 ? 'Sequência de ' + state.streak + ' dias 🔥' : 'Vamos começar sua jornada!'}`);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}