/* ============ BUILD: CATÁLOGO DE 551 CURSOS ============
   Gera renderer/js/data-courses-catalog.js (const COURSES_CATALOG)
   a partir de scripts/catalog-data.js.
   Cada curso tem 2 aulas de abertura (base, ids ctd-*) no estilo explicativo
   de um professor de Harvard; a grade completa de 300 aulas (com videoaulas)
   é montada por build-university.js.
   Domínios com `track` (ex.: FBI & Investigação) ganham uma trilha
   profissional detalhada nas duas aulas de abertura.
   Uso: node scripts/build-catalog.js
=============================================================== */
const fs = require('fs');
const path = require('path');
const { CATALOG_DOMAINS } = require('./catalog-data.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'renderer', 'js', 'data-courses-catalog.js');

function lessonsOf(course, dom, idx) {
  const topics = dom.topics;
  const n = topics.length;
  const start = (idx * 5) % n;
  const picked = [];
  for (let k = 0; k < 8 && k < n; k++) picked.push(topics[(start + k * 3) % n]);
  const pickedHtml = picked.map(t => `<li>${t}</li>`).join('\n');
  const shortName = course.name.split(':')[0];
  const l1Title = `Aula 00 · Bem-vindo(a): ${shortName} — visão geral e como aproveitar as 300 aulas`;
  const fbi = Array.isArray(dom.track) && dom.track.length;
  const trackHtml = fbi
    ? `<h2>Trilha profissional: o que você vai saber fazer</h2>\n<p>Este curso segue o padrão de formação profissional da Academia do FBI e das ciências forenses: cada competência abaixo é treinada em aulas teóricas, laboratórios guiados, videoaulas, estudos de caso e projetos avaliados por rubrica.</p>\n<ul>\n${dom.track.map(t => `<li>${t}</li>`).join('\n')}\n</ul>\n<p>Todo o conteúdo é educativo e baseado em fontes públicas e normas técnicas. Nenhuma aula ensina a cometer crimes, burlar a lei ou obter vantagem ilícita: o foco é investigação legal, ciência, ética e prevenção.</p>`
    : '';
  const isMath = /matem[aá]tica/i.test(dom.cat || '') || /matem[aá]tica/i.test(dom.key || '');

  const c1 = [
    `<p><strong>Ficha da aula:</strong> Abertura · Nível: básico · Curso: ${course.name} · ${dom.tag} · grade completa com 300 aulas em 4 fases.</p>`,
    `<div class="professor-note"><strong>Nota do professor.</strong> Sejam bem-vindos a esta jornada de estudo. Meu convite inicial é simples: não tratem este curso como um depósito de informações, mas como uma sequência de problemas que vocês aprenderão a formular e resolver com rigor. A cada aula, perguntem-se o que mudou na forma como vocês enxergam ${shortName} — e expliquem em voz alta, com suas próprias palavras, o que aprenderam.</div>`,
    `<p>${course.desc}</p>`,
    `<h2>Objetivos de aprendizagem</h2>`,
    `<ul>`,
    `<li>Compreender o propósito, o vocabulário e o método de <strong>${shortName}</strong>.</li>`,
    `<li>Reconhecer os principais temas da área e as conexões entre eles.</li>`,
    `<li>Estudar com videoaulas, prática deliberada, revisão espaçada e caderno de erros.</li>`,
    `<li>Preparar-se para o projeto final aplicando o conhecimento a um problema real.</li>`,
    `</ul>`,
    `<h2>Por que estudar ${shortName}</h2>\n<p>${course.desc} Este curso foi organizado como uma graduação compacta: você começa pelos fundamentos, avança para aplicações práticas, aprofunda temas avançados e termina com projetos e estudos de caso de nível sênior. Cada aula é um bloco de estudo completo, com exposição conceitual, exemplo trabalhado, prática e verificação de aprendizagem.</p>`,
    trackHtml,
    `<h2>O que você vai dominar ao longo do curso</h2>\n<p>Os primeiros grandes temas desta jornada incluem:</p>\n<ul>\n${pickedHtml}\n</ul>\n<p>Esses tópicos voltam em diferentes formatos — aula expositiva, laboratório guiado, videoaula narrada com slides, lista de exercícios com gabarito, projeto, revisão e estudo de caso — para que você reveja cada conceito em profundidade crescente.</p>`,
    `<h2>Como funciona a grade de 300 aulas</h2>\n<p>O curso tem 4 fases (básico, intermediário, avançado e sênior) com 75 aulas cada, distribuídas ao longo de 300 dias de cronograma. A cada dez aulas o padrão se repete: aula expositiva, laboratório guiado, videoaula narrada com slides, lista de exercícios, laboratório guiado, estudo de caso, aula expositiva, laboratório guiado, revisão com simulado e projeto. As videoaulas têm player offline com capítulos, legendas, transcrição, velocidade ajustável e verificação socrática. Estude em ciclos de 40 minutos, pratique logo depois da teoria e volte ao tema em 48 horas para consolidar.${isMath ? ' Em Matemática, todo o material é matemático puro: definições, demonstrações, equações e resoluções comentadas — cem por cento lápis, papel e raciocínio.' : ''}</p>`,
    `<div class="tip">💡 <strong>Checklist de domínio —</strong> você está pronto para seguir quando consegue explicar em voz alta o objetivo do curso, citar três temas que vai estudar e descrever como pretende organizar sua rotina de estudos ao longo dos dias. Anote uma dúvida para revisar depois.</div>`
  ].filter(Boolean).join('\n');

  const c2 = [
    `<p><strong>Ficha da aula:</strong> Abertura · Nível: básico · Curso: ${course.name} · Método de estudo, avaliação e projeto final.</p>`,
    `<div class="professor-note"><strong>Nota do professor.</strong> Antes de começar a grade, dediquem alguns minutos a planejar como vão estudar. A diferença entre um curso que se arrasta e um curso que transforma a compreensão está quase sempre no método: regularidade, recuperação ativa, registro dos erros e revisão espaçada. Esta aula apresenta esse método e o projeto que coroará o percurso.</div>`,
    `<p>Antes de mergulhar nas 300 aulas, vale combinar como você vai estudar. Este curso foi montado no formato de faculdade: começo, meio e fim, com aulas expositivas, laboratórios, videoaulas, exercícios, projetos, revisões e estudos de caso distribuídos em quatro fases (básico, intermediário, avançado e sênior).</p>`,
    `<h2>Objetivos de aprendizagem</h2>`,
    `<ul>`,
    `<li>Construir uma rotina semanal de estudo ativo com blocos de 40 a 60 minutos.</li>`,
    `<li>Entender como funciona a avaliação por checklist de domínio e rubrica.</li>`,
    `<li>Usar as videoaulas e os laboratórios como ciclos de exposição e prática deliberada.</li>`,
    `<li>Planejar o projeto final aplicado de ${shortName} desde o primeiro dia.</li>`,
    `</ul>`,
    `<h2>Rotina semanal de estudo</h2>\n<p>Reserve blocos de 40 a 60 minutos, de preferência no mesmo horário. Em cada sessão: releia rapidamente a aula anterior, estude o tema novo, assista à videoaula pausando para resumir cada slide, refaça o exemplo sem copiar e escreva um resumo de cinco linhas com as próprias palavras. Ao final da semana, faça uma revisão ativa: tente explicar os conceitos sem consultar o material e anote onde travou. É normal levar meses para concluir a grade completa — o objetivo é dominar, não correr.</p>`,
    `<h2>Como a avaliação funciona</h2>\n<p>Cada aula tem um checklist de domínio ao final. Considere a aula concluída apenas quando conseguir: definir o conceito, dar um exemplo próprio, apontar um erro comum e resolver o exercício prático. Os laboratórios e listas têm gabarito comentado; use-o somente depois de tentar. Registre seus erros em um caderno — ele é o melhor guia de revisão que você pode ter.</p>`,
    `<h2>Videoaulas e prática deliberada</h2>\n<p>As videoaulas são aulas narradas com slides e player offline: você pode pausar, voltar, alterar a velocidade, ler a transcrição e navegar por capítulos. Assista com o caderno aberto, resuma cada slide antes de avançar e reproduza o exemplo projetado sem consultar. Uma videoaula só cumpre seu papel quando termina em prática: em seguida, faça a lista de exercícios ou o laboratório correspondente.</p>`,
    `<h2>Projeto final</h2>\n<p>O curso culmina em um projeto aplicado de ${shortName}: você parte de um problema real, pesquisa, planeja, executa, verifica os resultados e apresenta uma entrega final com documentação e reflexão crítica. O projeto é desenvolvido em três etapas (planejamento, execução e revisão/apresentação) e avaliado por rubrica: domínio conceitual, execução, verificação, clareza e reflexão. Guarde cada entrega no seu portfólio: ao final das 300 aulas você terá evidências concretas do que sabe fazer, não apenas horas de leitura.</p>`,
    `<h2>Verificação socrática</h2>`,
    `<ol>`,
    `<li>O que você quer ser capaz de fazer ao final das 300 aulas de ${shortName}?</li>`,
    `<li>Como você saberá que compreendeu um tema — e não apenas que o reconhece?</li>`,
    `<li>Qual será seu primeiro passo se uma aula ou videoaula parecer difícil demais?</li>`,
    `</ol>`,
    `<h2>Síntese do professor</h2><p>Conhecimento sólido é construído por ciclos de atenção, recuperação e correção. Não estudem para “passar” pelas aulas: estudem para conseguir explicar cada ideia a outra pessoa. O caderno de erros e a revisão espaçada serão seus melhores aliados ao longo de todo o curso.</p>`,
    `<div class="tip">💡 <strong>Checklist de domínio —</strong> marque esta abertura como concluída quando tiver: (1) reservado seus blocos de estudo na agenda; (2) lido o cronograma de dias do curso; (3) criado um caderno (ou arquivo) para resumos e erros; (4) escrito, em uma frase, o que você quer ser capaz de fazer ao final do curso.</div>`
  ].filter(Boolean).join('\n');

  return [
    { id: `ctd-${course.id}-1`, title: l1Title, minutes: 40, content: c1 },
    { id: `ctd-${course.id}-2`, title: 'Aula 00 · Método de estudo, avaliação e projeto final', minutes: 35, content: c2 }
  ];
}

const generated = [];
for (const dom of CATALOG_DOMAINS) {
  dom.courses.forEach((course, idx) => {
    generated.push({
      id: course.id,
      name: course.name,
      icon: course.icon,
      tag: dom.tag,
      duration: '300 dias',
      category: dom.cat,
      desc: course.desc,
      lessons: lessonsOf(course, dom, idx)
    });
  });
}

const header = `/* ============ CATÁLOGO DE 551 CURSOS (GERADO) ============
   NÃO EDITE À MÃO — regenere com: node scripts/build-catalog.js
   Fonte: scripts/catalog-data.js (scripts/catalog/part1..8)
   ${generated.length} cursos: 42 matérias de Harvard + 458 cursos em 20 áreas + 18 cursos de FBI & Investigação + 33 profissionais.
   Cada curso tem 2 aulas de abertura no estilo Harvard; a grade completa
   de 300 aulas (com videoaulas) é aplicada em runtime por data-university.js + university.js.
============================================================ */

const COURSES_CATALOG = ${JSON.stringify(generated, null, 2)};
`;

fs.writeFileSync(OUT, header, 'utf8');
console.log('Catálogo gerado:', generated.length, '| Harvard:', generated.filter(c => c.category === 'Harvard').length, '| aulas base:', generated.reduce((a, c) => a + c.lessons.length, 0), '|', Math.round(fs.statSync(OUT).size / 1024), 'KB');
