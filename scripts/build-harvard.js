/* ============ BUILD: CURSOS DE HARVARD ============
   Gera renderer/js/data-courses-harvard.js (const COURSES_HARVARD)
   a partir de scripts/harvard-data.js (18 matérias originais + 12 novas
   matérias da Fase 4 = 30 matérias fora do catálogo; com as 42 do catálogo
   o app totaliza 72 matérias de Harvard).
   Cada curso tem 2 aulas de abertura (base) no estilo explicativo de um
   professor de Harvard; a grade completa (300 aulas; cs50x = 2.000 aulas)
   é montada por build-university.js, com videoaulas em todos os cursos.
   Uso: node scripts/build-harvard.js
=============================================================== */
const fs = require('fs');
const path = require('path');
const { HARVARD_DEFS } = require('./harvard-data.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'renderer', 'js', 'data-courses-harvard.js');

function lessonsOf(def) {
  const tier = def.tier || 300;
  const l1 = def.l1;
  const l2Title = 'Aula 00 · Método de estudo, avaliação e projeto final';
  const secTitles = (l1.sections || []).map(s => s[0]);
  const c1 = [
    `<p><strong>Ficha da aula:</strong> Abertura · Nível: básico · Curso: ${def.name} · Harvard · grade completa com ${tier} aulas.</p>`,
    `<div class="professor-note"><strong>Nota do professor.</strong> Bem-vindos a esta matéria de Harvard. Antes de percorrer a grade, convido vocês a mudar a pergunta que fazem ao estudar: em vez de “o que preciso memorizar?”, perguntem “que problema esta disciplina me ensina a enxergar?”. Cada aula foi escrita para que vocês reconstruam o raciocínio, não apenas reconheçam definições. Leiam com lápis na mão, expliquem em voz alta e voltem ao que ficou obscuro.</div>`,
    `<p>${l1.hook}</p>`,
    `<h2>Objetivos de aprendizagem</h2>`,
    `<ul>`,
    `<li>Compreender o propósito e o método de <strong>${def.name.replace(/^Harvard\s*—\s*/, '')}</strong>.</li>`,
    ...secTitles.map(t => `<li>Reconhecer as ideias centrais de <strong>${t}</strong> e formular perguntas próprias sobre elas.</li>`),
    `<li>Explicar em voz alta, sem consultar, como os temas do curso se conectam entre si.</li>`,
    `<li>Planejar uma rotina de estudo com videoaulas, prática deliberada e revisão espaçada ao longo dos dias.</li>`,
    `</ul>`,
    ...l1.sections.map(([h, p]) => `<h2>${h}</h2>\n<p>${p}</p>`),
    `<h2>O que esperar das ${tier} aulas</h2>\n<p>A grade completa distribui a matéria em quatro fases — básico, intermediário, avançado e sênior — e combina aulas expositivas, laboratórios guiados, videoaulas narradas com slides, listas de exercícios com gabarito comentado, estudos de caso, revisões e projetos. Em cada videoaula vocês encontram um player offline com capítulos, transcrição e verificação socrática; em cada laboratório, um roteiro com critérios de aceite. O objetivo não é acumular horas, mas construir compreensão durável.</p>`,
    `<div class="tip">💡 <strong>Checklist de domínio —</strong> você está pronto para a primeira aula teórica quando consegue explicar em voz alta o objetivo do curso, citar três temas que vai estudar e descrever como pretende estudar ao longo dos dias. Anote uma dúvida para revisar depois.</div>`
  ].join('\n');
  const c2 = [
    `<p><strong>Ficha da aula:</strong> Abertura · Nível: básico · Curso: ${def.name} · Método de estudo e projeto final.</p>`,
    `<div class="professor-note"><strong>Nota do professor.</strong> Estudar por meses exige mais do que vontade: exige método. Esta aula de abertura apresenta a rotina, a avaliação e o projeto final da matéria. Não a pulem: alunos que compreendem o percurso desde o início aproveitam melhor cada videoaula, laboratório e revisão.</div>`,
    `<p>Antes de mergulhar nas ${tier} aulas, vale combinar como você vai estudar. Este curso foi montado no formato de faculdade: começo, meio e fim, com teoria, laboratório, videoaulas, exercícios, projetos, revisões e estudos de caso distribuídos em quatro fases (básico, intermediário, avançado e sênior).</p>`,
    `<h2>Objetivos de aprendizagem</h2>`,
    `<ul>`,
    `<li>Organizar uma rotina semanal de estudo ativo com blocos de 40 a 60 minutos.</li>`,
    `<li>Compreender os critérios de avaliação e o papel do caderno de erros.</li>`,
    `<li>Planejar o projeto final da matéria desde a primeira semana.</li>`,
    `</ul>`,
    `<h2>Rotina semanal de estudo</h2>\n<p>Reserve blocos de 40 a 60 minutos, de preferência no mesmo horário. Em cada sessão: releia rapidamente a aula anterior, estude o tema novo, assista à videoaula com pausas para resumir cada slide, refaça o exemplo sem copiar e escreva um resumo de cinco linhas com as próprias palavras. Ao final da semana, faça uma revisão ativa: tente explicar os conceitos sem consultar o material e anote onde travou. É normal levar meses para concluir a grade completa — o objetivo é dominar, não correr.</p>`,
    `<h2>Como a avaliação funciona</h2>\n<p>Cada aula tem um checklist de domínio ao final. Considere a aula concluída apenas quando conseguir: definir o conceito, dar um exemplo próprio, apontar um erro comum e resolver o exercício prático. Os laboratórios e listas têm gabarito comentado; use-o somente depois de tentar. Registre seus erros em um caderno — ele é o melhor guia de revisão que você pode ter.</p>`,
    `<h2>Videoaulas e prática deliberada</h2>\n<p>As videoaulas são aulas narradas com slides e player offline: você pode pausar, voltar, alterar a velocidade, ler a transcrição e navegar por capítulos. Assista com o caderno aberto, resuma cada slide antes de avançar e reproduza o exemplo projetado sem consultar. Uma videoaula só cumpre seu papel quando termina em prática: em seguida, faça a lista de exercícios ou o laboratório correspondente.</p>`,
    `<h2>Projeto final</h2>\n<p>O curso culmina em ${def.project} O projeto é desenvolvido em três etapas (planejamento, execução e revisão/apresentação) e avaliado por rubrica: domínio conceitual, execução, verificação, clareza e reflexão. Guarde cada entrega no seu portfólio: ao final das ${tier} aulas você terá evidências concretas do que sabe fazer, não apenas horas de leitura.</p>`,
    `<h2>Verificação socrática</h2>`,
    `<ol>`,
    `<li>Qual pergunta você quer conseguir responder ao final desta matéria?</li>`,
    `<li>Como você saberá que compreendeu um tema — e não apenas que o reconhece?</li>`,
    `<li>Qual será seu primeiro passo se uma aula ou videoaula parecer difícil demais?</li>`,
    `</ol>`,
    `<h2>Síntese do professor</h2><p>Conhecimento sólido é construído por ciclos de atenção, recuperação e correção. Não estudem para “passar” pelas aulas: estudem para conseguir explicar cada ideia a outra pessoa. O caderno de erros e a revisão espaçada serão seus melhores aliados ao longo de todo o curso.</p>`,
    `<div class="tip">💡 <strong>Checklist de domínio —</strong> marque esta abertura como concluída quando tiver: (1) reservado seus blocos de estudo na agenda; (2) lido o cronograma de dias do curso; (3) criado um caderno (ou arquivo) para resumos e erros; (4) escrito, em uma frase, o que você quer ser capaz de fazer ao final do curso.</div>`
  ].join('\n');
  return [
    { id: `hvd-${def.id}-1`, title: l1.title, minutes: 40, content: c1 },
    { id: `hvd-${def.id}-2`, title: l2Title, minutes: 35, content: c2 }
  ];
}

const courses = HARVARD_DEFS.map(def => ({
  id: def.id,
  name: def.name,
  icon: def.icon,
  tag: def.tag || `Harvard · ${def.tier || 300} aulas`,
  duration: def.duration || '300 dias',
  category: 'Harvard',
  desc: def.desc,
  lessons: lessonsOf(def)
}));

const header = `/* ============ MATÉRIAS DE HARVARD (GERADO) ============
   NÃO EDITE À MÃO — regenere com: node scripts/build-harvard.js
   Fonte: scripts/harvard-data.js (+ scripts/harvard-extra.js)
   ${courses.length} cursos (categoria Harvard). A grade completa (300 aulas;
   cs50x = 2.000) é aplicada em runtime por data-university.js + university.js.
============================================================ */

const COURSES_HARVARD = ${JSON.stringify(courses, null, 2)};
`;

fs.writeFileSync(OUT, header, 'utf8');
console.log('Cursos Harvard gerados:', courses.length, '| aulas base:', courses.reduce((a, c) => a + c.lessons.length, 0), '|', Math.round(fs.statSync(OUT).size / 1024), 'KB');
