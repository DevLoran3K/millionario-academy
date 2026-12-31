/* ============ MOTOR DE AULAS UNIVERSITÁRIAS (runtime) — FASE 4 ============
   Monta o conteúdo longo (HTML) das aulas geradas da expansão universitária
   (data-university.js) no estilo explicativo de um professor de Harvard:
   nota do professor, objetivos de aprendizagem, aula expositiva, exemplo
   trabalhado, verificação socrática, síntese e checklist de domínio.
   Cada aula tem 3.900+ caracteres e é determinística (mesma aula → mesmo texto).
   Inclui videoaulas offline (slides + narração + player em videoaula.js).
   Cursos de Matemática recebem apenas material matemático puro (sem
   JavaScript/Python), com receitas próprias do domínio 'matematica'.
   ======================================================================== */

const UNI_PHASE_LABEL = {
  1: 'Fase 1 · Básico — Começo',
  2: 'Fase 2 · Intermediário — Meio',
  3: 'Fase 3 · Avançado',
  4: 'Fase 4 · Sênior — Fim'
};
const UNI_LEVEL_BY_PHASE = { 1: 'básico', 2: 'intermediário', 3: 'avançado', 4: 'sênior' };
// Formato compacto de data-university.js: índices → nomes (otimização de parse/memória).
const UNI_LEVELS = ['básico', 'intermediário', 'avançado', 'sênior'];
const UNI_KINDS = ['teoria', 'lab', 'exercicios', 'projeto', 'revisao', 'caso', 'videoaula'];

function uniEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function uniHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function uniUL(items) { return '<ul>' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>'; }
function uniOL(items) { return '<ol>' + items.map(x => '<li>' + x + '</li>').join('') + '</ol>'; }
function uniStrip(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function uniCut(text, max) {
  const t = String(text || '').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '), cut.lastIndexOf('; '));
  return (stop > max * 0.55 ? cut.slice(0, stop + 1) : cut.replace(/\s+\S*$/, '') + '…').trim();
}
function uniSentence(text, maxLen) {
  const t = uniStrip(text);
  const m = t.match(/^(.{40,}?[\.!?])(\s|$)/);
  return uniCut(m ? m[1] : t, maxLen || 260);
}
function uniNorm(s) {
  return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// ---------- pureza matemática ----------
// Cursos de Matemática (7 mat-* + 20 cx-* de Matemática Aplicada) nunca recebem
// código de programação: nem no material <pre>, nem nos laboratórios.
const UNI_MATH_CAT_RE = /matematic|estatistica|probabilidade|calculo|algebra linear|geometria|trigonometria/;
const UNI_MATH_ID_RE = /^mat-|^(harvard-math55a|harvard-math21a)$|^cx-(pre-calculo|calculo-1|calculo-2|calculo-3|algebra-linear|edo|edp|metodos-numericos|otimizacao|probabilidade|estatistica-inferencial|estatistica-multivariada|analise-combinatoria|teoria-grafos|teoria-numeros|logica-matematica|mat-financeira|mat-olimpica|modelagem-matematica|historia-matematica)$/;
const UNI_CODE_BAD_RE = /(javascript|python|programa[çc][ãa]o|programar|c[óo]digo-fonte|console\.|Math\.|function\s*\(|=>|import\s+\w|from\s+\w+\s+import|def\s+\w+\(|print\(|numpy|pandas|BigInt|float64|GPU|matmul|machine learning)/i;

function uniIsMathCourse(course) {
  if (!course) return false;
  const id = String(course.id || '');
  const cat = uniNorm(course.category || '');
  const name = uniNorm(course.name || '');
  if (UNI_MATH_ID_RE.test(id)) return true;
  if (UNI_MATH_CAT_RE.test(cat)) return true;
  if (/^mat-/.test(id)) return true;
  return /matematica pura|matematica aplicada/.test(name);
}

// ---------- cache de seções e blocos <pre> por deepMap ----------
const UNI_CACHE = new WeakMap();
function uniCacheOf(deepMap) {
  let c = UNI_CACHE.get(deepMap);
  if (!c) { c = new Map(); UNI_CACHE.set(deepMap, c); }
  return c;
}
function uniSectionsOf(deepMap, src) {
  const cache = uniCacheOf(deepMap);
  if (cache.has(src)) return cache.get(src).sections;
  const html = (deepMap && deepMap[src]) || '';
  const secs = [];
  const pres = [];
  const preRe = /<pre>[\s\S]*?<\/pre>/g;
  let pm; while ((pm = preRe.exec(html))) pres.push(pm[0]);
  const re = /<h2>([\s\S]*?)<\/h2>/g;
  let m; const heads = [];
  while ((m = re.exec(html))) heads.push({ h: m[1], start: m.index, end: re.lastIndex });
  heads.forEach((h, i) => {
    const bodyEnd = i + 1 < heads.length ? heads[i + 1].start : html.length;
    secs.push({ h: uniStrip(h.h), body: html.slice(h.end, bodyEnd).trim() });
  });
  cache.set(src, { sections: secs, pres });
  return secs;
}
function uniPresOf(deepMap, src) {
  const cache = uniCacheOf(deepMap);
  if (!cache.has(src)) uniSectionsOf(deepMap, src);
  return cache.get(src).pres;
}
function uniPickCode(deepMap, src, seed) {
  const pres = uniPresOf(deepMap, src);
  if (!pres || !pres.length) return null;
  const good = pres.filter(p => p.length >= 120 && p.length <= 1500);
  const pool = good.length ? good : pres;
  let block = pool[seed % pool.length];
  if (block.length > 1400) {
    const cut = block.slice(0, 1360);
    const nl = cut.lastIndexOf('\n');
    block = (nl > 600 ? cut.slice(0, nl) : cut) + '\n… (trecho)…</pre>';
  }
  return block;
}

// ---------- contexto da aula ----------
function uniCtx(stub, course, deepMap) {
  const allUnits = (typeof UNIVERSITY_UNITS !== 'undefined' && UNIVERSITY_UNITS[course.id]) || [];
  const inRange = stub && typeof stub.u === 'number' && stub.u >= 0 && stub.u < allUnits.length;
  const rawUnit = inRange ? allUnits[stub.u] : null;
  const unit = rawUnit ? (Array.isArray(rawUnit) ? { t: rawUnit[0], src: rawUnit[1], i: rawUnit[2] } : rawUnit) : null;
  const rawTopic = unit ? unit.t : (course.name || 'o tema da aula');
  const topic = uniEsc(rawTopic);
  const seed = uniHash((stub && stub.id ? stub.id : 'aula') + '|' + (stub && stub.kind ? stub.kind : 'teoria'));
  const allTopics = allUnits.map(u => (Array.isArray(u) ? u[0] : u.t));
  const others = allTopics.filter(t => t !== rawTopic);
  const rel = [];
  for (let k = 0; k < 3 && others.length; k++) {
    const t = others[(seed + k * 5) % others.length];
    if (!rel.includes(t)) rel.push(t);
  }
  const math = uniIsMathCourse(course);
  let sec = null;
  if (unit && unit.src && deepMap && deepMap[unit.src]) {
    const secs = uniSectionsOf(deepMap, unit.src);
    const s = unit.i >= 0 ? secs[unit.i] : null;
    if (s && s.body && s.body.length >= 40) sec = s;
    else {
      const any = secs.find(x => x.body && x.body.length >= 200);
      if (any) sec = any;
    }
  }
  if (math && sec && UNI_CODE_BAD_RE.test(sec.body)) {
    // Nunca exponha código de programação em aula de Matemática.
    sec = null;
  }
  let code = null;
  if (unit && unit.src) code = uniPickCode(deepMap, unit.src, seed);
  if (math && code && UNI_CODE_BAD_RE.test(code)) code = null;
  const courseName = uniEsc(course.name || course.id);
  const category = uniEsc(course.category || 'Geral');
  const desc = course.desc ? uniEsc(course.desc) : '';
  const level = stub.level || UNI_LEVEL_BY_PHASE[stub.ph] || 'básico';
  const phaseLabel = UNI_PHASE_LABEL[stub.ph] || UNI_PHASE_LABEL[1];
  return {
    stub, course, deepMap, unit, topic, rawTopic, seed, allTopics, rel, math,
    sec, code, courseName, category, desc, level, phaseLabel,
    otherA: rel.length ? uniEsc(rel[0]) : 'os fundamentos da área',
    otherB: rel.length > 1 ? uniEsc(rel[1]) : 'os próximos tópicos do curso'
  };
}

function uniHeader(c, extra) {
  return `<p><strong>Ficha da aula:</strong> ${c.phaseLabel} · Nível: ${uniEsc(c.level)} · Curso: ${c.courseName} · Categoria: ${c.category}${extra ? ' · ' + extra : ''}.</p>`;
}
function uniProfNote(html) {
  return `<div class="professor-note"><strong>Nota do professor.</strong> ${html}</div>`;
}
function uniObjectives(items) {
  return `<h2>Objetivos de aprendizagem</h2>` + uniUL(items);
}
function uniSynthesis(c, html) {
  return `<h2>Síntese do professor</h2><p>${html}</p>`;
}

// Texto de <pre> sempre escapado (nunca interpreta HTML do tópico).
function uniPreTopic(c) {
  return uniEsc(String(c.rawTopic || '').toUpperCase());
}

// Material matemático puro para <pre> (nunca código de programação).
function uniMathPre(c, variant) {
  const t = uniPreTopic(c);
  const a = uniEsc(String(c.otherA || 'fundamentos').replace(/<[^>]+>/g, ''));
  const b = uniEsc(String(c.otherB || 'próximos tópicos').replace(/<[^>]+>/g, ''));
  const v = (variant == null ? c.seed : variant) % 3;
  if (v === 0) {
    return `<pre>CADERNO DE MATEMÁTICA — ${t}
1. Objeto matemático: ( ) função  ( ) equação  ( ) integral  ( ) matriz  ( ) probabilidade  ( ) demonstração
2. Dados e incógnitas: ____
3. Domínio e condições de existência: ____
4. Hipóteses: ____
5. Estratégia de resolução:
   [1] ____   (definição ou teorema utilizado: ____)
   [2] ____   (justificativa: ____)
   [3] ____   (justificativa: ____)
6. Resultado (com unidade, se houver): ____
7. Verificação independente (outro método, caso-limite ou substituição): ____
8. Conexões: ${a} e ${b}
9. Síntese em cinco linhas: ____</pre>`;
  }
  if (v === 1) {
    return `<pre>EXEMPLO TRABALHADO — ${t}
Hipótese: ____
Desenvolvimento passo a passo:
  Etapa 1 — ____  (propriedade: ____)
  Etapa 2 — ____  (propriedade: ____)
  Etapa 3 — ____  (propriedade: ____)
Conclusão: ____
Teste de coerência: substituir o resultado na condição original → ____
Caso-limite: quando o parâmetro tende a ____, o que acontece? ____
Generalização: trocar ____ por ____ e reescrever a solução.</pre>`;
  }
  return `<pre>MAPA DE DEMONSTRAÇÃO — ${t}
Afirmação a demonstrar: ____
Quantificadores e domínio: ____
Estratégia: ( ) indução  ( ) contradição  ( ) contrapositiva  ( ) casos  ( ) construção
Base ou caso particular: ____
Passagem-chave: ____  (justificativa: ____)
Conclusão: ____
Contraexemplo se alguma hipótese for removida: ____
Conexões com ${a} e ${b}: ____</pre>`;
}

function uniSyntheticPre(c, title) {
  if (c.math) return uniMathPre(c);
  const varIdx = c.seed % 3;
  const t = uniPreTopic(c);
  const a = uniEsc(String(c.otherA || 'os fundamentos da área').replace(/<[^>]+>/g, ''));
  const b = uniEsc(String(c.otherB || 'os próximos tópicos do curso').replace(/<[^>]+>/g, ''));
  if (varIdx === 0) {
    return `<pre>ROTEIRO DE ESTUDO — ${t}
1. Leia a aula expositiva e registre três ideias-chave de ${t}
2. Reconstrua o exemplo trabalhado sem consultar o texto
3. Resolva os exercícios propostos e anote as dúvidas
4. Explique o conceito em voz alta como se estivesse no quadro
5. Relacione o tema com: ${a} e ${b}
6. Revise os erros e escreva uma síntese em cinco linhas</pre>`;
  }
  if (varIdx === 1) {
    return `<pre>QUADRO DE VERIFICAÇÃO — ${t}
[ ] Consigo definir o conceito com minhas próprias palavras
[ ] Sei explicar o problema que ele resolve em ${uniStrip(c.courseName)}
[ ] Consigo dar um exemplo próprio e apontar um caso-limite
[ ] Identifico o erro clássico e sei como evitá-lo
[ ] Conecto este tema a ${a}
[ ] Fiz a prática proposta sem copiar a solução
[ ] Anotei duas perguntas para a revisão espaçada</pre>`;
  }
  return `<pre>MAPA DO TEMA — ${t}
Conceito central
  |- definição e vocabulário essencial
  |- por que existe (problema que resolve)
  |- como funciona passo a passo
  |- exemplo comentado
  |- erros comuns
  |- conexão com ${a}
  |- conexão com ${b}
  |- aplicação real em ${uniStrip(c.courseName)}</pre>`;
}

// Garante tamanho mínimo (textão) com blocos de aprofundamento genuinamente úteis.
function uniPad(c, html) {
  const MIN = 3900;
  if (html.length >= MIN) return html;
  const seeds = [
    () => `<h2>Protocolo de estudo profundo (estilo Harvard)</h2>
<p>Para dominar <strong>${c.topic}</strong>, estude como um pesquisador: leia um trecho curto, feche o material e tente reconstruir o argumento em voz alta. Quando travar, você encontrou exatamente o ponto que precisa revisar. Estudos sobre aprendizagem mostram que esse esforço de recuperação ativa vale mais do que reler muitas vezes. Aplique o protocolo em sessões de 25 a 40 minutos, com pausas breves, ao longo dos seus dias de estudo.</p>
<p>Depois, escreva três perguntas que um professor poderia fazer em uma prova oral sobre <strong>${c.topic}</strong> e responda cada uma em um parágrafo. Compare suas respostas com o material e ajuste o que ficou vago. Ao final, tente dar um exemplo novo, diferente dos exemplos da aula, e explique por que ele é válido.</p>`,
    () => `<h2>Conexões e visão de conjunto</h2>
<p>Nenhum tópico de ${c.courseName} existe isolado. <strong>${c.topic}</strong> conversa diretamente com ${c.otherA} e ${c.otherB}. Ao estudar, procure as ligações: o que é pré-requisito de quê? Onde os conceitos se sobrepõem? O que muda quando o contexto aperta (prazo curto, recurso escasso, dados incompletos)? Quem enxerga essas pontes aprende mais rápido e aplica melhor.</p>
<p>Se você tiver pouco tempo hoje, faça o mínimo viável: releia a aula expositiva, reescreva o exemplo e faça o primeiro exercício. O cérebro consolida memória durante o sono; uma sessão curta por dia rende muito mais do que uma maratona única. Volte ao tema em 48 horas, depois em uma semana, e crie uma pergunta própria que só pode ser respondida por quem entendeu o conceito.</p>`
  ];
  let i = 0;
  let out = html;
  while (out.length < MIN && i < 6) { out += seeds[i % seeds.length](); i++; }
  return out;
}

// ============================================================
// 1) TEORIA — aula expositiva no estilo de um professor de Harvard
// ============================================================
function uniBuildTeoria(c) {
  const v = c.seed % 4;
  const aberturas = [
    `Bem-vindos à aula sobre <strong>${c.topic}</strong>, um dos pilares de ${c.courseName}. Meu objetivo, como professor, não é que vocês memorizem frases: é que consigam reconstruir o conceito com as próprias palavras, reconhecê-lo em situações novas e explicá-lo a alguém que nunca estudou o tema.`,
    `Hoje examinaremos <strong>${c.topic}</strong> com o cuidado de quem prepara uma aula universitária. Faremos três movimentos: primeiro entenderemos o problema que o conceito resolve; depois construiremos o conceito passo a passo; por fim, testaremos nossa compreensão com exemplos e perguntas.`,
    `Toda boa aula começa com uma pergunta. Aqui, a pergunta é: por que <strong>${c.topic}</strong> merece um lugar central em ${c.courseName}? A resposta virá em camadas — definição, mecanismo, condições de uso e limites — e vocês perceberão que conceitos profundos são ferramentas para pensar, não listas para decorar.`,
    `Imaginem que precisam explicar <strong>${c.topic}</strong> no quadro, em cinco minutos, sem slides e sem consultar anotações. Esta aula prepara exatamente para isso: uma exposição conceitual rigorosa, um exemplo trabalhado linha a linha, conexões com o restante do curso e uma verificação socrática ao final.`
  ];
  let html = uniHeader(c, 'Tipo: Aula expositiva teórica');
  html += uniProfNote(`${aberturas[v]} Anotem as dúvidas no caderno e voltem a elas ao final — uma boa pergunta vale tanto quanto uma boa resposta.`);
  html += `<p><strong>Nesta aula, você vai aprender</strong> sobre <strong>${c.topic}</strong> dentro do curso ${c.courseName}.</p>`;
  if (c.desc) html += `<p><em>Contexto do curso:</em> ${c.desc}</p>`;
  html += uniObjectives([
    `Definir <strong>${c.topic}</strong> com precisão e identificar seus elementos essenciais.`,
    `Explicar qual problema o conceito resolve em ${c.courseName} e quais hipóteses precisa satisfazer.`,
    `Reconhecer o conceito em exemplos novos, variações e casos-limite.`,
    `Diferenciar o conceito de ideias vizinhas, como ${c.otherA} e ${c.otherB}, e justificar quando cada um é mais adequado.`,
    `Avaliar seus próprios erros e formular uma síntese própria em cinco linhas.`
  ]);
  html += `<h2>Aula expositiva — o mapa do conceito</h2>`;
  html += `<p>${uniEsc(c.topic)} é um tema que existe porque resolve um problema concreto dentro de ${c.courseName}. Antes de entrar nos detalhes, fixe o caminho: (1) qual é a definição; (2) por que existe; (3) como funciona; (4) onde é usado; (5) quais são os erros mais comuns. Ao final desta aula, você deve conseguir percorrer esse caminho sozinho, sem consultar o texto. ${c.rel.length ? 'Para não perder a visão de conjunto, relacione o tema com <strong>' + c.otherA + '</strong> e <strong>' + c.otherB + '</strong>, que aparecem em outras aulas do curso.' : ''}</p>`;
  html += uniUL([
    `<strong>Definição:</strong> o que <strong>${c.topic}</strong> é — e o que não é — em linguagem precisa.`,
    `<strong>Motivação:</strong> o problema que o conceito resolve e por que ele importa em ${c.category}.`,
    `<strong>Mecanismo:</strong> as regras, etapas ou relações que fazem o conceito funcionar.`,
    `<strong>Condições e limites:</strong> quando o conceito se aplica e quando perde validade.`,
    `<strong>Verificação:</strong> como saber se você realmente entendeu e como conferir um resultado.`
  ]);
  html += `<h2>Desenvolvimento — a teoria essencial</h2>`;
  if (c.sec) {
    html += `<p>O material a seguir resume o coração do conceito. Leiam devagar, parágrafo por parágrafo, e parem para explicar cada bloco com suas próprias palavras antes de seguir. Se uma passagem parecer óbvia, desconfiem: em matemática e em ciência, o que parece óbvio costuma esconder uma hipótese importante.</p>`;
    html += uniCut(c.sec.body, 2400);
  } else {
    html += `<p>Comece pela definição de trabalho: ${c.topic} é o conjunto de ideias e práticas que permitem resolver uma classe específica de problemas dentro de ${c.courseName}. Domínio desse conceito significa saber seus termos, suas regras e suas exceções. Anote cada termo novo em uma lista e escreva ao lado um exemplo curto.</p>
<p>Em seguida, pergunte-se: por que esse conceito existe? Ele elimina alguma ineficiência, protege contra algum erro ou organiza um raciocínio? Conceitos colocados em função do problema fixam-se muito melhor do que definições soltas. Termine a leitura explicando em voz alta, sem olhar o texto, e registre onde a explicação travou.</p>`;
  }
  html += `<h2>Exemplo trabalhado no quadro</h2>`;
  html += c.code || uniSyntheticPre(c, 'Exemplo');
  html += `<p><strong>Como ler o exemplo acima:</strong> identifique primeiro a estrutura geral, depois os detalhes específicos de <strong>${c.topic}</strong>. Se algo parecer obscuro, isole a parte complicada e reescreva-a com suas palavras no caderno. Depois, tente reproduzir o exemplo de memória, sem olhar; ao final, compare e corrija as diferenças — esse ciclo de reproduzir e corrigir é o que consolida o aprendizado.</p>`;
  html += `<h2>Por que isso importa em ${c.courseName}</h2>`;
  html += `<p>Se você tiver que justificar o estudo de <strong>${c.topic}</strong> em uma entrevista ou em uma prova oral, use esta linha de raciocínio: primeiro apresente o conceito; depois o problema que ele resolve; em seguida um exemplo real; e, por fim, uma limitação ou erro comum. Quem estrutura a resposta assim demonstra maturidade e não apenas memória.</p>
<p>Ao longo do curso, este tema volta em atividades práticas e se conecta a ${c.otherA} e ${c.otherB}. Quando surgir uma dúvida em um exercício, volte a esta aula e revise a seção correspondente antes de tentar outra abordagem. E lembre: ${c.desc ? 'o objetivo do curso é ' + c.desc.replace(/\.\s*$/, '') + '.' : 'o objetivo do curso é transformar teoria em prática.'}</p>`;
  html += `<h2>Método de estudo recomendado</h2>`;
  html += uniOL([
    `Dia 1 — Leitura ativa: leia a aula inteira e anote cinco termos-chave de ${c.topic}, com uma definição própria para cada um.`,
    `Dia 2 — Explicação sem consulta: escreva um resumo de 10 a 15 linhas e explique em voz alta como se estivesse ensinando um colega.`,
    `Dia 3 — Prática: refaça o exemplo e invente uma variação própria, mudando dados, contexto ou restrições.`,
    `Dia 4 — Verificação: responda às perguntas socráticas abaixo sem olhar o gabarito; depois corrija e anote o que errou.`
  ]);
  html += `<h2>Verificação socrática</h2>`;
  const qs = [
    `Explique <strong>${c.topic}</strong> em poucas frases, como se o ouvinte nunca tivesse estudado ${c.courseName}.`,
    `Qual problema de ${c.category} o conceito de <strong>${c.topic}</strong> ajuda a resolver? Dê um exemplo concreto.`,
    `Descreva um erro comum relacionado a <strong>${c.topic}</strong> e explique como evitá-lo.`,
    `Como <strong>${c.topic}</strong> se relaciona com ${c.otherA} e ${c.otherB}?`
  ];
  html += uniOL(qs);
  html += `<p><strong>Gabarito comentado (só confira depois de responder):</strong> (1) uma boa resposta define o conceito, diz para que serve e dá um exemplo — sem decorar frases prontas; (2) o conceito resolve o problema de organizar e aplicar corretamente o conteúdo de ${c.courseName} em situações reais; (3) confundir aplicação com definição é o erro mais comum: releia a teoria e construa um exemplo próprio antes de seguir; (4) a relação aparece nas aulas seguintes do curso — anote em que ponto um tema depende do outro.</p>`;
  html += uniSynthesis(c, `Se vocês levarem apenas uma ideia desta aula, que seja esta: <strong>${c.topic}</strong> não é um tópico isolado, e sim uma forma de pensar dentro de ${c.courseName}. Definição, hipóteses, exemplo e verificação formam um único argumento. Estude reconstruindo esse argumento, não repetindo frases.`);
  html += `<h2>Erros comuns desta aula</h2>`;
  html += uniUL([
    `Ler de forma passiva, sem fechar o texto para tentar lembrar — a memória precisa de esforço ativo.`,
    `Copiar exemplos sem refazê-los do zero, o que cria a ilusão de domínio.`,
    `Pular a etapa de explicar com as próprias palavras e já partir para tópicos avançados.`,
    `Estudar tudo em um único dia e nunca revisar; a revisão espaçada é parte do método.`
  ]);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> você está pronto para a próxima aula quando: (1) explica <strong>${c.topic}</strong> sem consultar o texto; (2) dá um exemplo original; (3) identifica pelo menos dois erros comuns; (4) consegue ligar o tema a <strong>${c.otherA}</strong>. Se travou em algum item, releia apenas a seção correspondente e tente de novo em frações curtas ao longo do dia.</div>`;
  html = uniAttachExtras(c, html, 'mini');
  return uniPad(c, html);
}

// ============================================================
// 2) LABORATÓRIO PRÁTICO (com receitas e roteiros profissionais)
// ============================================================
function uniLabSlug(text) {
  return String(text || 'pratica').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 36) || 'pratica';
}

function uniBuildLab(c) {
  const v = c.seed % 4;
  const dom = typeof practicalDomainOf === 'function' ? practicalDomainOf(c.course) : 'default';
  const frame = typeof practicalFrameOf === 'function' ? practicalFrameOf(dom) : null;
  const recipe = typeof practicalFor === 'function' ? practicalFor(c.course, c.rawTopic) : null;
  const preTopic = String(c.rawTopic || '').replace(/[<>&]/g, ' ').replace(/\s+/g, ' ').trim();
  const preSlug = uniLabSlug(c.rawTopic);
  const fill = (s) => String(s == null ? '' : s).replace(/\{T\}/g, c.topic);
  const fillPre = (s) => String(s == null ? '' : s).replace(/\{T\}/g, preTopic).replace(/\{S\}/g, preSlug);
  const aberturas = c.math ? [
    `Chegou o momento de transformar a teoria em habilidade matemática. Neste seminário de resolução de problemas, vocês aplicarão <strong>${c.topic}</strong> em um roteiro rigoroso: objeto matemático, hipóteses, dedução justificada, resultado e verificação independente.`,
    `Na matemática, praticar não é repetir exercícios mecanicamente: é aprender a escolher o método e a justificar cada passagem. O seminário de hoje coloca <strong>${c.topic}</strong> em ação, do enunciado à síntese.`,
    `Um bom matemático não é quem calcula mais rápido, e sim quem reconhece a estrutura do problema. Nesta aula, vocês vão resolver <strong>${c.topic}</strong> com lápis, papel e argumentos, registrando cada justificativa e conferindo o resultado por um segundo método.`,
    `Separem o caderno, a régua e a paciência: o seminário de <strong>${c.topic}</strong> pede atenção ao raciocínio, não pressa. O objetivo é sair explicando cada etapa e reconhecendo quando uma hipótese do teorema deixa de valer.`
  ] : [
    `Chegou a hora de transformar teoria em habilidade. Neste laboratório você vai aplicar <strong>${c.topic}</strong> em uma prática guiada, passo a passo, com objetivo claro, resultado esperado e desafio extra.`,
    `Laboratório é onde o conhecimento encontra a realidade. A aula de hoje coloca <strong>${c.topic}</strong> em ação por meio de uma sequência de exercícios práticos que evoluem do mais simples ao mais desafiador.`,
    `Nada substitui pôr a mão na massa. Esta aula prática foi desenhada para que você use <strong>${c.topic}</strong> de verdade: vai reproduzir, alterar, quebrar de propósito e consertar — as quatro operações que tornam o aprendizado duradouro.`,
    `Separe um bloco de tempo e um ambiente sem distrações: o laboratório de <strong>${c.topic}</strong> pede atenção ao processo, não pressa. Você vai seguir um roteiro detalhado, conferir o resultado esperado e resolver um desafio final.`
  ];
  const recipeTitle = recipe ? fill(recipe.title) : '';
  const praticaNome = recipe ? `${recipeTitle} (${recipe.tool})` : (frame ? frame.name : 'Oficina de prática guiada');
  const objetivo = recipe ? fill(recipe.goal) : `Aplicar <strong>${c.topic}</strong> de ponta a ponta em uma prática guiada, registrando decisões, verificações e aprendizados.`;
  const entregavel = recipe
    ? `Prática concluída de <strong>${recipeTitle}</strong> com as evidências pedidas nos critérios de aceite e um resumo próprio de 5 linhas.`
    : `Prática de <strong>${c.topic}</strong> concluída (exemplo reproduzido, variação e erro provocado documentados) + resumo próprio de 5 linhas.`;
  let html = uniHeader(c, c.math ? 'Tipo: Laboratório matemático guiado — seminário de problemas' : 'Tipo: Laboratório prático guiado');
  html += uniProfNote(c.math
    ? `Neste seminário, o laboratório é o caderno. Nada de atalhos ou de respostas mágicas: o que vale é a clareza do raciocínio. Sigam o roteiro de <strong>${c.topic}</strong> e lembrem-se de que uma solução sem justificativa é apenas uma conjectura.`
    : `Antes de começar, estabeleçam o propósito da prática: não se trata de seguir comandos, mas de entender por que cada etapa existe e como verificar o resultado. O laboratório de <strong>${c.topic}</strong> é um ensaio controlado — errar faz parte, desde que o erro seja diagnosticado.`);
  html += uniObjectives([
    `Aplicar <strong>${c.topic}</strong> em um roteiro completo, do planejamento à verificação.`,
    `Explicar o porquê de cada etapa e prever o resultado antes de executá-la.`,
    `Cumprir critérios de aceite objetivos e diagnosticar falhas com método.`,
    `Registrar aprendizados, limitações e uma variação própria da prática.`
  ]);
  html += `<p><strong>Nesta aula prática,</strong> você vai colocar <strong>${c.topic}</strong> em ação dentro do curso ${c.courseName}. ${aberturas[v]}</p>`;
  html += `<h2>Ficha da prática</h2>`;
  html += uniUL([
    `<strong>Roteiro:</strong> ${praticaNome}${recipe ? ` — ${fill(recipe.goal)}` : ''}`,
    `<strong>Objetivo:</strong> ${objetivo}`,
    `<strong>Entregável:</strong> ${entregavel}`,
    `<strong>Materiais e ambiente:</strong> ${frame ? fill(frame.materials) : 'Material da aula, caderno ou editor, cronômetro e acesso ao ambiente de prática.'}`,
    `<strong>Segurança e conduta:</strong> ${frame ? fill(frame.safety) : 'Use ambiente de estudo ou laboratório e respeite as normas da área.'}`,
    `<strong>Tempo sugerido:</strong> 45 a 90 minutos, em sessões de 25 a 40 minutos com pausas curtas.`
  ]);
  html += `<h2>Revisão rápida do conceito</h2>`;
  if (c.sec) {
    html += `<p>Antes de praticar, recupere a base: ${uniCut(uniStrip(c.sec.body), 900)}</p>`;
  } else {
    html += c.math
      ? `<p>Antes de praticar, relembre: <strong>${c.topic}</strong> é um tema central de ${c.courseName}. Identifique o objeto matemático envolvido, escreva as hipóteses e o domínio, e só então escolha a estratégia. Se algum símbolo ou teorema parecer novo, reveja a aula de teoria antes de continuar.</p>`
      : `<p>Antes de praticar, relembre: <strong>${c.topic}</strong> é um dos temas centrais de ${c.courseName}. Ele resolve um problema prático da área (${c.category}) e deve ser aplicado de forma consciente, respeitando as regras e os casos-limite do contexto. Se algum termo parecer novo, anote e pesquise antes de continuar.</p>`;
  }
  html += `<h2>Passo a passo detalhado — o que fazer, por quê e como verificar</h2>`;
  const passos = (recipe && recipe.steps && recipe.steps.length >= 3) ? recipe.steps : (frame ? frame.steps : []);
  html += uniOL(passos.map(s => `<strong>${fill(s[0])}:</strong> ${fill(s[1])}`));
  html += c.math
    ? `<h2>Material de trabalho — caderno de resolução e fórmulas</h2>`
    : `<h2>Material de trabalho — comandos, configuração e código</h2>`;
  const workPre = recipe ? recipe.pre : (frame ? frame.pre : '');
  if (workPre) {
    html += `<pre>${uniEsc(fillPre(workPre))}</pre>`;
    html += c.math
      ? `<p><strong>Como usar este material:</strong> copie o roteiro para o caderno e preencha cada lacuna com o desenvolvimento matemático. Registre cada justificativa ao lado da igualdade correspondente e nunca pule a verificação independente. O material é um guia de raciocínio, não um formulário para decorar.</p>`
      : `<p><strong>Como usar este material:</strong> leia cada linha antes de executar, entenda o papel de cada comando/parâmetro e adapte apenas o que o seu ambiente de laboratório exigir. Nunca execute um bloco inteiro sem saber o que cada etapa faz e como reverter.</p>`;
  } else {
    html += c.math ? uniMathPre(c) : (c.code || uniSyntheticPre(c, 'Material de apoio'));
  }
  if (c.code && workPre) {
    html += `<h3>Material complementar da aula</h3>`;
    html += c.code;
    html += `<p><strong>Leitura do material complementar:</strong> relacione cada trecho a uma etapa do roteiro acima. O que vem primeiro? O que depende do quê? Que dados entram e que resultado sai? Anote as conexões com <strong>${c.topic}</strong>.</p>`;
  }
  html += `<h2>Resultado esperado</h2>`;
  html += `<pre>AO FINAL DO LABORATÓRIO, VOCÊ DEVE TER:
- roteiro "${uniEsc(uniStrip(praticaNome))}" executado do início ao fim;
- evidências registradas (saídas, arquivos, capturas ou anotações) de cada etapa;
- critérios de aceite conferidos um a um;
- um erro provocado ou falha diagnosticada com causa e correção;
- resumo de 5 linhas sobre ${uniStrip(c.rawTopic)} e uma dúvida para revisar em 48h.</pre>`;
  const checks = recipe && recipe.check && recipe.check.length ? recipe.check : (frame ? frame.check : []);
  html += `<h2>Critérios de aceite (checklist)</h2>`;
  html += uniUL(checks.map(x => `☐ ${fill(x)}`));
  if (frame && frame.troubleshoot && frame.troubleshoot.length) {
    html += `<h2>Diagnóstico de falhas</h2>`;
    html += `<p>Se algo não sair como esperado, use a tabela antes de recomeçar do zero: identifique o sintoma, a causa provável e a correção.</p>`;
    html += `<table class="shortcut-table"><thead><tr><th>Sintoma</th><th>Causa provável</th><th>Correção</th></tr></thead><tbody>` +
      frame.troubleshoot.map(t => `<tr><td>${fill(t[0])}</td><td>${fill(t[1])}</td><td>${fill(t[2])}</td></tr>`).join('') +
      `</tbody></table>`;
  }
  html += `<h2>Desafio extra</h2>`;
  html += `<p>${frame ? fill(frame.proTip) : 'Refaça a prática sem consultar as anotações e depois aplique o mesmo método a um caso novo.'} Depois, crie um problema novo que use <strong>${c.topic}</strong> e pelo menos uma ideia de <strong>${c.otherA}</strong>, e explique sua solução em um áudio de dois minutos. Se conseguir ensinar com clareza, o aprendizado está consolidado; traga as dúvidas para a próxima revisão.</p>`;
  html += uniSynthesis(c, c.math
    ? `O valor deste seminário não está na resposta final, mas no caminho: classificar o objeto, explicitar hipóteses, justificar cada passagem e verificar por um segundo método. Quando vocês conseguirem explicar <strong>${c.topic}</strong> sem consultar o roteiro, terão transformado técnica em compreensão.`
    : `Prática deliberada não é repetição cega: é executar, observar o resultado, diagnosticar a diferença e ajustar. Se vocês conseguirem explicar por que cada etapa de <strong>${c.topic}</strong> funciona, estarão prontos para aplicar o método em contextos novos.`);
  html += `<h2>Erros comuns no laboratório</h2>`;
  const errs = [];
  if (recipe && recipe.errors) recipe.errors.forEach(e => errs.push(fill(e)));
  if (frame && frame.errors) frame.errors.forEach(e => errs.push(fill(e)));
  if (!errs.length) errs.push('Ir direto ao desafio sem reproduzir o exemplo básico do zero.', 'Alterar várias coisas ao mesmo tempo e não saber qual mudança causou o erro.', 'Pular o registro: sem anotar, a prática não vira conhecimento reaproveitável.');
  html += uniUL(errs);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> marque esta aula como concluída somente quando: (1) executou o roteiro sem copiar; (2) cumpriu todos os critérios de aceite; (3) explicou um erro e como corrigiu; (4) resolveu ou mapeou o desafio extra. Trabalhe em sessões de 25 a 40 minutos com pausas curtas — a prática distribuída rende mais do que maratona.</div>`;
  html = uniAttachExtras(c, html, 'full');
  return uniPad(c, html);
}

// ============================================================
// 3) LISTA DE EXERCÍCIOS (com gabarito comentado)
// ============================================================
function uniBuildExercicios(c) {
  const v = c.seed % 3;
  const aberturas = [
    `A melhor forma de descobrir se você entendeu <strong>${c.topic}</strong> é tentar resolver problemas sozinho. Esta lista traz questões conceituais e práticas, seguidas de um gabarito comentado para você conferir depois de responder.`,
    `Exercício não é prova: é treino com feedback. Responda primeiro no caderno, sem consultar a aula; só depois compare com o gabarito comentado e anote o que errou. O foco de hoje é <strong>${c.topic}</strong>.`,
    `Quem só lê esquece; quem resolve problemas aprende. Esta lista foi organizada em dificuldade crescente e cobre <strong>${c.topic}</strong> de todas as formas que aparecem em ${c.courseName}: definição, comparação, aplicação e análise de erro.`
  ];
  let html = uniHeader(c, 'Tipo: Lista de exercícios com gabarito');
  html += uniProfNote(`Como em um exame universitário, o valor destas questões está no raciocínio, não na resposta seca. Escrevam a justificativa de cada passo — é assim que o professor avalia se vocês compreenderam ou apenas reconheceram a resposta.`);
  html += uniObjectives([
    `Recuperar a definição e o sentido de <strong>${c.topic}</strong> sem consultar o material.`,
    `Aplicar o conceito em situações novas e compará-lo com <strong>${c.otherA}</strong>.`,
    `Diagnosticar erros e explicar por que uma resposta incorreta está errada.`,
    `Autoavaliar-se com critérios objetivos e reescrever as respostas que falharam.`
  ]);
  html += `<p><strong>Nesta lista,</strong> você vai praticar <strong>${c.topic}</strong> por meio de questões conceituais e tarefas práticas. ${aberturas[v]}</p>`;
  html += `<h2>Orientações antes de começar</h2>`;
  html += uniUL([
    `Resolva tudo no caderno (ou arquivo próprio) antes de abrir o gabarito.`,
    `Tempo sugerido: 40 a 60 minutos, divididos em duas sessões se preferir.`,
    `Escreva respostas completas: definição + justificativa + exemplo quando pedido.`,
    `Ao corrigir, marque em vermelho o que errou e reescreva a resposta correta com suas palavras.`
  ]);
  html += `<h2>Questões conceituais</h2>`;
  html += uniOL([
    `Explique com suas palavras o que é <strong>${c.topic}</strong> e por que ele importa em ${c.courseName}.`,
    `Qual problema prático da área (${c.category}) o conceito de <strong>${c.topic}</strong> ajuda a resolver? Dê um exemplo do cotidiano.`,
    `Compare <strong>${c.topic}</strong> com <strong>${c.otherA}</strong>: em que se parecem, em que se diferem e quando cada um é mais adequado?`,
    `Descreva o funcionamento de <strong>${c.topic}</strong> em etapas ordenadas (passo 1, passo 2, …).`,
    `Cite dois erros comuns associados a <strong>${c.topic}</strong> e explique como preveni-los.`,
    `O que mudaria em um projeto real de ${c.category} se <strong>${c.topic}</strong> fosse ignorado por completo?`
  ]);
  html += `<h2>Questões práticas</h2>`;
  html += uniOL([
    `<strong>Aplicação direta:</strong> reproduza o exemplo abaixo e explique o que cada parte faz em relação a <strong>${c.topic}</strong>.`,
    `<strong>Variação:</strong> altere o exemplo (dados, ordem ou restrição) e preveja o resultado antes de testar.`,
    `<strong>Caso-limite:</strong> crie uma situação extrema em que <strong>${c.topic}</strong> ainda precisa funcionar e mostre o que acontece.`,
    `<strong>Diagnóstico:</strong> um colega aplicou <strong>${c.topic}</strong> de forma incorreta e obteve um resultado estranho. Descreva o possível erro e a correção.`,
    `<strong>Síntese:</strong> prepare uma explicação de 5 linhas sobre <strong>${c.topic}</strong> que ligue o conceito a <strong>${c.otherB}</strong>.`
  ]);
  html += `<h2>Material para a questão prática 1</h2>`;
  html += c.code || uniSyntheticPre(c, 'Material de apoio');
  html += `<h2>Gabarito comentado</h2>`;
  const secQuote = c.sec ? uniSentence(c.sec.body, 300) : `o conceito é definido pela combinação de seus elementos principais e pelo problema que resolve dentro de ${c.courseName}`;
  html += uniOL([
    `Resposta esperada: uma definição correta de <strong>${c.topic}</strong>, seguida de um exemplo. Referência do curso: “${uniEsc(secQuote)}”. Dê a sua própria redação — copiar não conta.`,
    `O conceito resolve problemas de organização e aplicação em ${c.category}. Exemplo: uma situação real em que a ausência de ${uniEsc(c.rawTopic)} gera retrabalho, erro ou resultado fraco.`,
    `Semelhança: ambos fazem parte de ${c.courseName} e se apoiam na mesma base. Diferença: cada um responde a uma pergunta específica; ${uniEsc(c.otherA)} é mais útil quando o problema exige o aspecto próprio dele, enquanto <strong>${c.topic}</strong> brilha no contexto desta aula.`,
    `A ordem correta segue a lógica: identificar o problema → reunir os dados/requisitos → aplicar o conceito de <strong>${c.topic}</strong> → verificar o resultado → corrigir desvios. Se você inverteu alguma etapa, refaça a questão.`,
    `Erros comuns: aplicar sem entender o contexto; ignorar casos-limite; pular a verificação. Prevenção: estudar o conceito, testar exemplos extremos e conferir sempre o resultado.`,
    `Sem <strong>${c.topic}</strong>, o projeto perde qualidade: resultados inconsistentes, decisões sem base e retrabalho. Na resposta, cite ao menos dois efeitos concretos dessa ausência.`,
    `Na prática 1, o esperado é reproduzir o exemplo fielmente e explicar cada bloco; resposta incompleta se você apenas descrever o que fez, sem ligar ao conceito de <strong>${c.topic}</strong>.`,
    `Nas práticas 2 e 3, o importante é prever o resultado antes de testar e comparar a previsão com o observado. Anote as diferenças: é ali que mora o aprendizado.`
  ]);
  html += `<h2>Critérios de correção (use para se autoavaliar)</h2>`;
  html += uniUL([
    `<strong>Definição (25%):</strong> conceito explicado com clareza e sem cópia.`,
    `<strong>Exemplo (25%):</strong> exemplo próprio, coerente e aplicado ao contexto de ${c.courseName}.`,
    `<strong>Justificativa (25%):</strong> o porquê aparece — não apenas o como.`,
    `<strong>Erro e correção (25%):</strong> identifica uma falha plausível e propõe correção adequada.`
  ]);
  html += uniSynthesis(c, `Corrigir não é apagar o erro: é entendê-lo. Depois de comparar suas respostas com o gabarito, escreva ao lado de cada erro qual conceito de <strong>${c.topic}</strong> falhou. Essa é a diferença entre fazer exercícios e aprender com eles.`);
  html += `<h2>Erros comuns ao resolver listas</h2>`;
  html += uniUL([
    `Consultar o gabarito antes de tentar — a resposta parece óbvia e a ilusão de aprendizado se instala.`,
    `Responder com uma palavra ou frase solta, sem justificar nem exemplificar.`,
    `Pular as questões práticas e ficar só nas conceituais.`,
    `Não reescrever as respostas erradas com as próprias palavras após a correção.`
  ]);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> você absorveu esta lista quando acerta pelo menos 9 de 11 questões, explica cada erro que cometeu e consegue criar uma questão nova sobre <strong>${c.topic}</strong> (com gabarito). Marque a aula como concluída só depois de reescrever as respostas erradas.</div>`;
  return uniPad(c, html);
}

// ============================================================
// 4) PROJETO DO MÓDULO
// ============================================================
function uniBuildProjeto(c) {
  const v = c.seed % 3;
  const aberturas = [
    `Projeto é onde o aprendizado deixa de ser abstrato. A missão deste bloco é construir uma entrega concreta que use <strong>${c.topic}</strong> e outros conceitos do curso ${c.courseName}, com requisitos claros, roteiro em três fases e rubrica de avaliação.`,
    `Daqui a alguns dias você terá algo para mostrar: um projeto aplicado de <strong>${c.topic}</strong>. O plano abaixo organiza o trabalho em começo, meio e fim, com entregáveis e critérios objetivos para você mesmo avaliar o resultado.`,
    `Pense neste projeto como uma prova prática de vida real: ninguém pergunta se você sabe a definição — perguntam se você entrega. O tema central é <strong>${c.topic}</strong>, dentro de ${c.courseName}.`
  ];
  let html = uniHeader(c, 'Tipo: Projeto do módulo');
  html += uniProfNote(`Um projeto bem-feito começa por uma pergunta bem formulada e termina por uma verificação honesta. Vocês serão avaliados tanto pela execução quanto pela capacidade de justificar decisões e reconhecer limitações — exatamente como em um trabalho de curso avançado.`);
  html += uniObjectives([
    `Delimitar um problema real de ${c.category} que mobilize <strong>${c.topic}</strong>.`,
    `Planejar e executar uma entrega viável, com escopo, prazos e critérios de sucesso.`,
    `Verificar o resultado com casos normais, casos-limite e situações inválidas.`,
    `Comunicar o projeto com clareza e refletir criticamente sobre decisões e limitações.`
  ]);
  html += `<p><strong>Neste projeto,</strong> você vai aplicar <strong>${c.topic}</strong> em uma entrega completa. ${aberturas[v]}</p>`;
  html += `<h2>Briefing do projeto</h2>`;
  html += `<p><strong>Cenário:</strong> uma organização da área de ${c.category} precisa de uma solução que envolva <strong>${c.topic}</strong>. Você foi encarregado de planejar, executar e entregar o trabalho em etapas, documentando as decisões e justificando as escolhas com base no que estudou em ${c.courseName}. ${c.desc ? 'O curso parte desta premissa: ' + c.desc : ''}</p>
<p><strong>Desafio:</strong> o resultado precisa ser útil, correto e compreensível para outra pessoa que não participou do processo. Isso significa capricho na execução, clareza na comunicação e honestidade sobre limitações. Projetos incompletos, mas bem documentados, valem mais do que entregas cheias de atalhos sem explicação.</p>`;
  html += `<h2>Requisitos obrigatórios</h2>`;
  html += uniUL([
    `Começar pelo <strong>plano</strong>: objetivo geral, objetivo específico e público a quem a entrega se destina.`,
    `Aplicar <strong>${c.topic}</strong> de forma explícita, indicando onde e por que ele aparece no projeto.`,
    `Usar ao menos uma ligação com <strong>${c.otherA}</strong> ou <strong>${c.otherB}</strong> (outro tema do curso).`,
    `Incluir <strong>verificação</strong>: como você testa/confere se o resultado está correto?`,
    `Documentar as <strong>decisões</strong> e as dificuldades encontradas ao longo do caminho.`,
    `Fazer uma <strong>revisão final</strong> antes de entregar (erros, clareza, consistência de nomes e terminologia).`
  ]);
  html += `<h2>Entregáveis</h2>`;
  html += uniUL([
    `<strong>Plano inicial (1 página):</strong> escopo, objetivo e critérios de sucesso.`,
    `<strong>Artefato principal:</strong> a aplicação prática de <strong>${c.topic}</strong> em si.`,
    `<strong>Registro de processo:</strong> roteiro executado, testes feitos e problemas resolvidos.`,
    `<strong>Apresentação curta (5 a 8 linhas ou fala de 2 minutos):</strong> problema, solução, resultado e limitações.`
  ]);
  html += `<h2>Roteiro: começo, meio e fim</h2>`;
  html += uniUL([
    `<strong>Começo (Dias 1–2) — Compreender e planejar:</strong> releia a aula de <strong>${c.topic}</strong>, escreva o objetivo do projeto em uma frase, liste o que você já sabe e o que vai precisar pesquisar. Monte o esqueleto da entrega antes de caprichar nos detalhes.`,
    `<strong>Meio (Dias 3–6) — Executar e testar:</strong> produza o artefato principal em partes pequenas, verificando cada parte assim que terminar. Teste com dados/situações diferentes e anote o que mudou. Se ficar travado, volte à teoria e tente uma abordagem mais simples.`,
    `<strong>Fim (Dias 7–8) — Revisar e apresentar:</strong> releia todo o material como se fosse o avaliador. Corrija nomes, ambiguidades e inconsistências; confira os requisitos obrigatórios um a um; escreva a apresentação final e prepare-se para responder por que cada decisão foi tomada.`
  ]);
  html += `<h2>Estrutura sugerida (roteiro e esquema)</h2>`;
  const plan = `<pre>PROJETO — ${uniPreTopic(c)}
Curso: ${uniEsc(uniStrip(c.courseName))} | Área: ${uniEsc(uniStrip(c.category))}

[1] DELIMITAR
    - Problema: o que precisa ser resolvido?
    - Público: quem vai usar ou ler?
    - Escopo: o que entra... e o que NÃO entra

[2] FUNDAMENTAR
    - Conceito central: ${uniEsc(uniStrip(c.rawTopic))}
    - Apoio: ${uniEsc(uniStrip(c.otherA))}
    - Apoio: ${uniEsc(uniStrip(c.otherB))}

[3] CONSTRUIR
    - Versão mínima funcional (menor entrega útil)
    - Melhorias incrementais após testar o básico

[4] VERIFICAR
    - Caso normal | caso-limite | caso inválido
    - Registro dos resultados

[5] ENTREGAR
    - Artefato + registro + apresentação curta</pre>`;
  html += plan;
  if (c.code) {
    html += `<h2>Ponto de partida (material do curso)</h2>`;
    html += c.code;
    html += `<p>Use este material como referência — não como resposta pronta. O projeto precisa ir além: adapte, combine e justifique as adaptações com o conteúdo de <strong>${c.topic}</strong>.</p>`;
  }
  html += `<h2>Critérios de avaliação (rubrica)</h2>`;
  html += uniUL([
    `<strong>Domínio conceitual (30%):</strong> o projeto mostra compreensão correta de <strong>${c.topic}</strong>, sem erros conceituais.`,
    `<strong>Execução (25%):</strong> o artefato funciona / atende ao objetivo e cumpre os requisitos.`,
    `<strong>Verificação (20%):</strong> há testes ou conferências documentadas, incluindo um caso-limite.`,
    `<strong>Clareza (15%):</strong> qualquer pessoa da área entende o material e a apresentação.`,
    `<strong>Reflexão (10%):</strong> o registro admite dificuldades e explica decisões e limitações.`
  ]);
  html += uniSynthesis(c, `Um projeto não termina quando o artefato fica pronto; termina quando vocês conseguem explicar por que ele está correto, o que não funciona e o que fariam diferente. Guardem essa reflexão: ela vale mais do que qualquer nota.`);
  html += `<h2>Erros comuns em projetos</h2>`;
  html += uniUL([
    `Começar a "fazer" antes de definir o objetivo e o escopo — resultado: esforço disperso.`,
    `Querer entregar algo grandioso e não terminar nada; prefira a versão mínima funcional e evolua.`,
    `Não testar com casos diferentes e achar que "está pronto" porque funcionou uma vez.`,
    `Deixar a documentação para o final e esquecer por que certas decisões foram tomadas.`,
    `Entregar sem revisar nomes, terminologia e consistência com o que foi ensinado no curso.`
  ]);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> o projeto está pronto quando: (1) todos os requisitos obrigatórios foram cumpridos; (2) você explicaria cada decisão sem consultar anotações; (3) a autoavaliação pela rubrica ficou em pelo menos 80%; (4) um colega entendeu o resultado sem sua ajuda. Guarde o projeto no portfólio de ${c.courseName}.</div>`;
  return uniPad(c, html);
}

// ============================================================
// 5) REVISÃO & SIMULADO
// ============================================================
function uniBuildRevisao(c) {
  let html = uniHeader(c, 'Tipo: Revisão e simulado');
  html += uniProfNote(`Revisar não é reler: é testar a própria memória e reorganizar o conhecimento. Façam o simulado primeiro, sem consultar; só depois voltem ao resumo e ao mapa mental. O objetivo é descobrir exatamente o que ainda não está sólido em <strong>${c.topic}</strong>.`);
  html += uniObjectives([
    `Recuperar <strong>${c.topic}</strong> em três níveis: definição curta, explicação com exemplo e aplicação.`,
    `Conectar o tema a <strong>${c.otherA}</strong> e <strong>${c.otherB}</strong> em um mapa mental próprio.`,
    `Resolver um simulado de 10 questões sem consulta e corrigir com o gabarito.`,
    `Definir um plano cirúrgico de revisão para os pontos que falharam.`
  ]);
  html += `<p><strong>Esta é uma aula de revisão.</strong> O foco é consolidar <strong>${c.topic}</strong> e conectar o tema aos demais conteúdos de ${c.courseName} por meio de um resumo estruturado, um mapa mental e um simulado de 10 questões com gabarito. ${c.seed % 2 === 0 ? 'Faça o simulado primeiro, sem consultar, e só depois volte ao resumo.' : 'Comece pelo mapa mental, explique cada ramo em voz alta e então enfrente o simulado.'}</p>`;
  html += `<h2>O que revisar nesta aula</h2>`;
  html += `<p>Ao final da revisão, você deve explicar <strong>${c.topic}</strong> em três níveis: (1) definição curta; (2) explicação intermediária com exemplo; (3) aplicação em um problema real ligado a <strong>${c.otherA}</strong>. Se em algum nível a explicação travar, marque o ponto e releia apenas a aula correspondente — revisão eficiente é cirúrgica, não uma releitura passiva de tudo.</p>`;
  if (c.sec) {
    html += `<p><strong>Resumo do material original:</strong> ${uniCut(uniStrip(c.sec.body), 1100)}</p>`;
  }
  html += `<h2>Mapa mental em texto</h2>`;
  html += `<pre>${uniEsc(uniStrip(c.rawTopic).toUpperCase())}
├── DEFINIÇÃO
│   └── o que é, para que serve, vocabulário-chave
├── FUNCIONAMENTO
│   ├── etapas / regras principais
│   └── o que pode dar errado (casos-limite)
├── EXEMPLO
│   └── aplicação real em ${uniEsc(uniStrip(c.courseName))}
├── CONEXÕES
│   ├── ${uniEsc(uniStrip(c.otherA))}
│   └── ${uniEsc(uniStrip(c.otherB))}
└── VERIFICAÇÃO
    ├── 5 perguntas que eu consigo responder
    └── 2 dúvidas que ainda preciso revisar</pre>`;
  html += `<h2>Resumo dos pontos-chave</h2>`;
  const sents = c.sec ? uniStrip(c.sec.body).match(/[^.!?]+[.!?]+/g) || [] : [];
  const key = [];
  key.push(`<strong>Definição:</strong> ${c.sec ? uniEsc(uniCut(sents[0] || uniStrip(c.sec.body), 260)) : uniEsc(c.rawTopic) + ' é o conceito central desta aula, aplicado ao contexto de ' + c.courseName + '.'}`);
  key.push(`<strong>Para que serve:</strong> resolver problemas práticos de ${c.category} com critério, evitando decisões sem base.`);
  key.push(`<strong>Como funciona:</strong> siga a sequência identificar → aplicar → verificar → corrigir; pular etapas é a receita do erro.`);
  key.push(`<strong>Conexões:</strong> relacione com <strong>${c.otherA}</strong> e <strong>${c.otherB}</strong>; tente dizer em uma frase como cada um se liga ao tema.`);
  key.push(`<strong>Erro clássico:</strong> decorar a definição sem conseguir dar um exemplo próprio — combata isso explicando em voz alta.`);
  html += uniUL(key);
  html += `<h2>Simulado rápido (10 questões)</h2>`;
  html += uniOL([
    `Em uma frase, defina <strong>${c.topic}</strong>.`,
    `Qual problema de ${c.courseName} esse conceito resolve?`,
    `Cite um exemplo de aplicação e explique por que ele é adequado.`,
    `Qual a diferença entre <strong>${c.topic}</strong> e <strong>${c.otherA}</strong>?`,
    `Descreva o processo de aplicação em três passos.`,
    `Que erro é mais comum e como evitá-lo?`,
    `Em que situação o conceito NÃO deve ser usado (limitação)?`,
    `Como <strong>${c.topic}</strong> se conecta com <strong>${c.otherB}</strong>?`,
    `Que pergunta você faria em uma prova sobre este tema? Responda-a.`,
    `Explique o tema para alguém que nunca estudou ${c.courseName} — em até três frases.`
  ]);
  html += `<h2>Gabarito do simulado</h2>`;
  html += uniOL([
    `Definição própria, clara, contendo o essencial de <strong>${c.topic}</strong>.`,
    `O conceito ajuda a organizar e aplicar corretamente o conteúdo, reduzindo erros e retrabalho.`,
    `Exemplo coerente com ${c.category}, com justificativa ligando o exemplo ao conceito.`,
    `Semelhança: mesma base do curso. Diferença: cada um responde a uma pergunta própria e tem contexto de uso distinto.`,
    `Passos: compreender o problema → aplicar <strong>${c.topic}</strong> com regras → verificar o resultado e corrigir.`,
    `Decorar sem entender; prevenir estudando com exemplo próprio, prática e revisão espaçada.`,
    `Quando o contexto exigir outra abordagem (por exemplo, ${c.otherA}) ou quando os requisitos não estiverem claros.`,
    `Conexão por objetivo comum: ambos servem ao mesmo projeto maior dentro de ${c.courseName}.`,
    `Qualquer pergunta válida sobre o tema; a resposta deve ser coerente com o conteúdo da aula.`,
    `Explicação simples, sem jargão desnecessário, com um exemplo — se a outra pessoa entendeu, você domina.`
  ]);
  html += `<h2>Como interpretar seu desempenho</h2>`;
  html += `<p>Conte quantas respostas você considerou satisfatórias <strong>antes</strong> de olhar o gabarito. <strong>9 a 10:</strong> domínio consolidado — avance e faça uma revisão rápida em 7 dias. <strong>7 a 8:</strong> boa base, revise os pontos errados e refaça o simulado em 48 horas. <strong>5 a 6:</strong> releia a aula de teoria e a de laboratório de <strong>${c.topic}</strong> antes de seguir. <strong>Menos de 5:</strong> volte à teoria com calma, estude o exemplo comentado e pratique o laboratório — sem pressa, mas sem pular etapas.</p>`;
  html += uniSynthesis(c, `A revisão bem-feita deixa vocês com uma sensação desconfortável e produtiva: descobrir o que não sabiam. Anotem cada erro do simulado no caderno e voltem a ele em 48 horas. Se conseguirem explicar <strong>${c.topic}</strong> sem consultar, a revisão cumpriu seu papel.`);
  html += `<h2>Erros comuns na hora de revisar</h2>`;
  html += uniUL([
    `Reler o texto passivamente e achar que aprendeu — teste-se primeiro.`,
    `Revisar tudo de uma vez em vez de focar no que ainda gera dúvida.`,
    `Consultar o gabarito antes de terminar o simulado.`,
    `Não anotar os erros: o caderno de erros é o material de revisão mais valioso que você pode ter.`
  ]);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> marque esta revisão como concluída quando fizer o simulado sem consultar, corrigir com o gabarito, reescrever as respostas erradas e agendar a próxima revisão (48 horas e depois 7 dias). Use o caderno de erros como guia: ele mostra exatamente onde estudar mais.</div>`;
  return uniPad(c, html);
}

// ============================================================
// 6) ESTUDO DE CASO
// ============================================================
function uniBuildCaso(c) {
  const v = c.seed % 3;
  const cenarios = [
    `Uma organização de médio porte na área de ${c.category} está enfrentando um problema recorrente. A equipe responsável precisa melhorar seus resultados, mas as tentativas anteriores falharam porque ninguém dominava um conceito essencial: <strong>${c.topic}</strong>. Você foi chamado para analisar o caso, propor uma solução baseada em ${c.courseName} e justificar cada decisão.`,
    `Durante uma revisão de processos em uma empresa de ${c.category}, um analista percebeu que os erros se repetiam sempre nas mesmas etapas. Investigando, descobriu que a raiz estava na aplicação incorreta de <strong>${c.topic}</strong>. Seu papel é reconstruir o raciocínio: o que deu errado, por quê e como resolver com base no que foi estudado em ${c.courseName}.`,
    `Um colega de equipe entrega um resultado que "funciona", mas ninguém consegue explicar por quê — e, quando o contexto muda, tudo quebra. O ponto frágil é justamente <strong>${c.topic}</strong>. Neste estudo de caso, você vai diagnosticar a falha, propor uma correção fundamentada e transformar a solução em aprendizado para toda a equipe.`
  ];
  let html = uniHeader(c, 'Tipo: Estudo de caso');
  html += uniProfNote(`Em um estudo de caso, não basta achar uma solução que funcione: é preciso reconstruir o raciocínio que leva até ela. Separem os fatos das hipóteses, citem o conceito que explica a falha e defendam a proposta com argumentos.`);
  html += uniObjectives([
    `Distinguir fatos, sintomas e hipóteses no cenário apresentado.`,
    `Explicar a causa raiz usando <strong>${c.topic}</strong> e o vocabulário de ${c.courseName}.`,
    `Propor uma solução viável, com etapas, verificação e prevenção de novos erros.`,
    `Avaliar criticamente a solução e comunicá-la com clareza.`
  ]);
  html += `<p><strong>Neste estudo de caso,</strong> você vai analisar uma situação realista envolvendo <strong>${c.topic}</strong>, diagnosticar o problema e construir uma solução comentada, aplicando o conteúdo de ${c.courseName}.</p>`;
  html += `<h2>O cenário</h2>`;
  html += `<p>${cenarios[v]}</p>`;
  html += `<p>Sintomas observados: resultados inconsistentes, retrabalho frequente, dificuldade de explicar o próprio processo e decisões tomadas "no achismo". A equipe tem prazo curto e precisa de uma solução clara, documentada e reproduzível.</p>`;
  html += `<h2>O problema</h2>`;
  html += `<p>O problema central é que <strong>${c.topic}</strong> está sendo aplicado sem compreensão do porquê. Quando o contexto muda — novos dados, novas restrições, novas exigências — a solução improvisada falha. O desafio é substituir o improviso por um método: entender o conceito, aplicá-lo com critério e verificar o resultado. ${c.sec ? 'Um trecho do material do curso ajuda a orientar o diagnóstico: “' + uniEsc(uniCut(uniStrip(c.sec.body), 420)) + '”.' : ''}</p>`;
  html += `<h2>Análise passo a passo</h2>`;
  html += uniOL([
    `<strong>Identificar os fatos:</strong> separe o que se sabe (dados observados) do que se supõe (hipóteses). Escreva os fatos em uma lista curta.`,
    `<strong>Localizar o conceito:</strong> relacione o sintoma ao conteúdo de ${c.courseName}. Onde exatamente <strong>${c.topic}</strong> deveria ter sido aplicado e não foi?`,
    `<strong>Encontrar a causa raiz:</strong> pergunte "por quê?" até chegar a uma causa que você consiga explicar com o vocabulário do curso.`,
    `<strong>Propor a solução:</strong> desenhe um plano de ação com etapas, responsáveis, prazos e forma de verificação.`,
    `<strong>Avaliar e prevenir:</strong> o que pode dar errado na solução? Como você saberia? Crie um indicador simples de acompanhamento.`
  ]);
  html += `<h2>Solução comentada</h2>`;
  html += c.code || uniSyntheticPre(c, 'Solução');
  html += `<p><strong>Por que essa solução funciona:</strong> ela ataca a causa raiz (falta de compreensão de <strong>${c.topic}</strong>), e não apenas o sintoma. Ao estruturar o raciocínio em etapas e documentar as decisões, a equipe passa a repetir o processo com consistência. Repare que a solução também se conecta com <strong>${c.otherA}</strong>: em um contexto maior, os temas se reforçam mutuamente. Antes de aplicar em produção ou na vida real, teste o plano em escala pequena e ajuste o que for necessário.</p>`;
  html += `<h2>Lições do caso</h2>`;
  html += uniUL([
    `Sem entender o problema, qualquer solução é sorte — entender o conceito é o primeiro passo.`,
    `<strong>${c.topic}</strong> precisa ser aplicado com método: etapas claras e verificação em cada uma.`,
    `Documentar decisões economiza tempo depois e permite que outros aprendam com o processo.`,
    `Casos-limite e mudanças de contexto revelam se a solução é frágil ou sólida.`,
    `Relacionar o tema com ${c.otherA} e ${c.otherB} amplia a visão e evita soluções isoladas.`
  ]);
  html += uniSynthesis(c, `Um bom diagnóstico é aquele que outra pessoa consegue seguir e contestar. Se vocês não conseguem explicar por que a causa raiz é <strong>${c.topic}</strong> e não outro fator, ainda falta investigar. Voltem aos fatos e testem hipóteses alternativas.`);
  html += `<h2>Perguntas para discussão</h2>`;
  html += uniOL([
    `Qual foi a causa raiz que você identificou? Como chegou a ela?`,
    `Que outras soluções seriam possíveis e por que a proposta é preferível?`,
    `Como você mediria se a solução está funcionando na prática?`,
    `O que você faria diferente se os recursos fossem metade do disponível?`
  ]);
  html += `<h2>Erros comuns na análise de casos</h2>`;
  html += uniUL([
    `Confundir sintoma com causa: "os resultados estão ruins" é sintoma, não explicação.`,
    `Propor uma solução mirabolante sem antes entender o conceito envolvido.`,
    `Ignorar quem executa o processo e desenhar um plano impossível de aplicar.`,
    `Não definir como verificar se a solução funcionou.`
  ]);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> você concluiu o caso quando: (1) distingue fatos de hipóteses; (2) explica a causa raiz usando <strong>${c.topic}</strong>; (3) apresenta um plano com etapas e verificação; (4) consegue defender a solução em duas frases. Escreva um resumo de cinco linhas do caso no seu caderno — ele vale como material de revisão para a prova.</div>`;
  return uniPad(c, html);
}

// ============================================================
// 7) VIDEOAULA — slides narrados com player offline (videoaula.js)
// ============================================================
function uniBuildVideoaula(c) {
  const nSlides = 6;
  const baseSec = 78 + (c.seed % 5) * 6; // 78..102 s por slide → 7,8 a 10,2 min
  const durations = [];
  for (let i = 0; i < nSlides; i++) durations.push(baseSec + ((c.seed >> (i + 1)) % 3) * 8);
  const total = durations.reduce((a, b) => a + b, 0);
  const secSentence = c.sec ? uniCut(uniStrip(c.sec.body), 300) : '';
  const mathLine = c.math
    ? `Em matemática, escrevam sempre as hipóteses, o domínio e a justificativa de cada passagem. Uma resposta correta sem justificativa vale pouco; uma justificativa clara vale quase tudo.`
    : `Ao assistir, tomem nota das ideias-chave e pausem sempre que uma passagem exigir uma hipótese ou um exemplo próprio. Assistir passivamente não produz aprendizado: o esforço de reconstruir é o que fixa o conteúdo.`;
  const slides = [
    {
      kicker: 'Abertura',
      title: `${c.rawTopic}`,
      bullets: [
        `Curso: ${uniStrip(c.courseName)} · ${c.phaseLabel}`,
        `Nível: ${c.level} · Videoaula Harvard`,
        `Objetivo: compreender, aplicar e verificar`
      ],
      narration: `Bem-vindos à videoaula sobre ${c.rawTopic}, dentro do curso ${uniStrip(c.courseName)}. Nesta aula, vamos construir o conceito em três movimentos: primeiro o problema que ele resolve, depois o mecanismo e as condições em que funciona, e por fim a verificação. ${mathLine}`
    },
    {
      kicker: 'O problema',
      title: 'Por que este tema existe?',
      bullets: [
        `O conceito de ${uniStrip(c.rawTopic)} responde a uma necessidade de ${uniStrip(c.category)}.`,
        `Sem ele, decisões ficam sem base e erros se repetem.`,
        `Com ele, é possível prever, comparar e verificar resultados.`
      ],
      narration: `Toda ideia importante nasce de um problema. ${c.rawTopic} aparece em ${uniStrip(c.courseName)} porque permite organizar o raciocínio e enfrentar situações que, sem esse conceito, seriam tratadas por tentativa e erro. Antes de memorizar a definição, perguntem: que problema eu consigo resolver melhor com esta ferramenta? ${c.desc ? 'O curso parte desta premissa: ' + uniStrip(c.desc) : ''}`
    },
    {
      kicker: 'Desenvolvimento',
      title: 'A ideia em três movimentos',
      bullets: [
        `1. Definição precisa: o que é e o que não é.`,
        `2. Mecanismo: regras, etapas ou relações que o fazem funcionar.`,
        `3. Condições e limites: quando se aplica e quando falha.`
      ],
      narration: `${secSentence || `Comecem pela definição: ${c.rawTopic} é o conjunto de ideias e práticas que permitem resolver uma classe específica de problemas em ${uniStrip(c.courseName)}.`} Ao estudar, separem o mecanismo das condições de uso. Muitos erros não vêm de cálculo, mas de aplicar uma regra fora das hipóteses em que ela vale. Por isso, registrem sempre: quais são os dados, quais são as restrições e qual transformação estamos autorizados a fazer.`
    },
    {
      kicker: 'Exemplo',
      title: 'Exemplo trabalhado',
      bullets: [
        `Leia o material de apoio projetado no slide antes de avançar.`,
        `Reproduza o exemplo sem consultar e compare as diferenças.`,
        `Pergunte: onde exatamente o conceito de ${uniStrip(c.rawTopic)} aparece?`
      ],
      narration: `Agora, examinem o exemplo. Primeiro, identifiquem a estrutura geral: o que é dado, o que é pedido e qual é a estratégia. Depois, acompanhem cada passo e perguntem por que ele é válido. Por fim, reproduzam o exemplo de memória. Se algo parecer obscuro, isolem a parte complicada e reescrevam com suas palavras. ${c.math ? 'Confira a unidade, o sinal e o domínio antes de considerar a resposta terminada.' : 'Anote as decisões intermediárias: elas revelam o raciocínio, não apenas o resultado.'}`
    },
    {
      kicker: 'Conexões',
      title: 'Um mapa maior',
      bullets: [
        `Conexão 1: ${uniStrip(c.otherA)}`,
        `Conexão 2: ${uniStrip(c.otherB)}`,
        `Pergunta: como esses temas se sustentam mutuamente?`
      ],
      narration: `Nenhum tópico de ${uniStrip(c.courseName)} existe isolado. ${c.rawTopic} dialoga com ${uniStrip(c.otherA)} e com ${uniStrip(c.otherB)}. Tentem escrever em uma frase a relação entre eles: um é pré-requisito do outro? Os dois resolvem aspectos diferentes do mesmo problema? Perceber a estrutura do curso inteiro é o que diferencia quem decorou de quem compreendeu.`
    },
    {
      kicker: 'Síntese',
      title: 'Síntese e verificação',
      bullets: [
        `Explique ${uniStrip(c.rawTopic)} em até três frases, sem consultar.`,
        `Dê um exemplo próprio e aponte um erro comum.`,
        `Resolva a lista de exercícios e o laboratório do tema.`
      ],
      narration: `Para fechar, vamos à síntese. Se vocês conseguem explicar ${c.rawTopic} em três frases, dar um exemplo próprio e apontar um erro comum, então compreenderam o essencial. Se não conseguem, voltem ao slide correspondente e tentem de novo. A videoaula é uma primeira exposição; a consolidação vem da prática deliberada, dos exercícios e da revisão espaçada. Até a próxima aula.`
    }
  ];
  // Material de apoio projetado (também serve de <pre> acessível e transcritível).
  let board;
  if (c.math) {
    board = uniMathPre(c, (c.seed + 1) % 3).replace(/^<pre>|<\/pre>$/g, '');
  } else {
    const t = uniPreTopic(c);
    board = `QUADRO DA VIDEOAULA — ${t}

[00:00] Abertura — o problema que o tema resolve
[${String(Math.floor(durations[0] / 60)).padStart(2, '0')}:${String(durations[0] % 60).padStart(2, '0')}] Mapa do conceito: definição → mecanismo → condições → verificação
[${String(Math.floor((durations[0] + durations[1]) / 60)).padStart(2, '0')}:${String((durations[0] + durations[1]) % 60).padStart(2, '0')}] Exemplo trabalhado passo a passo
[${String(Math.floor((durations[0] + durations[1] + durations[2]) / 60)).padStart(2, '0')}:${String((durations[0] + durations[1] + durations[2]) % 60).padStart(2, '0')}] Conexões com ${uniStrip(c.otherA)} e ${uniStrip(c.otherB)}
[${String(Math.floor((total - durations[5]) / 60)).padStart(2, '0')}:${String((total - durations[5]) % 60).padStart(2, '0')}] Síntese, erros comuns e verificação socrática

PALAVRAS-CHAVE: ${t} · ${uniStrip(c.courseName)} · definição · hipóteses · exemplo · verificação`;
  }

  let html = uniHeader(c, 'Tipo: Videoaula com slides narrados');
  html += uniProfNote(`Esta videoaula foi montada como uma exposição de quadro: cada slide tem uma ideia central, uma narração e um tempo sugerido. Vocês podem assistir, pausar, voltar, alterar a velocidade e ler a transcrição. Assistam com o caderno aberto e reproduzam o exemplo depois.`);
  html += uniObjectives([
    `Compreender a estrutura conceitual de <strong>${c.topic}</strong> em uma exposição narrada.`,
    `Acompanhar um exemplo trabalhado e distinguir o que é essencial do que é detalhe.`,
    `Reconhecer erros comuns e formular uma pergunta própria de verificação.`,
    `Relacionar o tema a <strong>${c.otherA}</strong> e <strong>${c.otherB}</strong> antes de praticar.`
  ]);

  html += `<h2>Player da videoaula</h2>`;
  html += `<div class="videoaula-player" data-videoaula data-duration="${total}" data-topic="${uniEsc(c.rawTopic)}" data-course="${uniEsc(uniStrip(c.courseName))}">`;
  html += `<div class="va-topbar"><span class="va-brand">🎬 Videoaula Harvard</span><span class="va-meta">${nSlides} slides · ${Math.floor(total / 60)} min ${String(total % 60).padStart(2, '0')} s · narração pt-BR</span></div>`;
  html += `<div class="va-stage" data-va-stage>`;
  slides.forEach((s, i) => {
    html += `<section class="va-slide${i === 0 ? ' active' : ''}" data-va-slide="${i}" data-sec="${durations[i]}" aria-hidden="${i === 0 ? 'false' : 'true'}">` +
      `<div class="va-kicker">SLIDE ${String(i + 1).padStart(2, '0')} / ${String(nSlides).padStart(2, '0')} · ${uniEsc(s.kicker)}</div>` +
      `<h3 class="va-slide-title">${uniEsc(s.title)}</h3>` +
      `<ul class="va-slide-bullets">${s.bullets.map(b => `<li>${uniEsc(b)}</li>`).join('')}</ul>` +
      `<p class="va-caption" data-va-caption>${uniEsc(s.narration)}</p>` +
      `</section>`;
  });
  html += `<div class="va-overlay"><span class="va-overlay-title">${uniEsc(c.rawTopic)}</span><span class="va-overlay-sub">${uniEsc(uniStrip(c.courseName))} · ${uniEsc(c.level)}</span></div>`;
  html += `</div>`;
  html += `<div class="va-controls">` +
    `<button type="button" class="va-btn" data-va="prev" title="Slide anterior" aria-label="Slide anterior">⏮</button>` +
    `<button type="button" class="va-btn va-play" data-va="play" title="Reproduzir ou pausar" aria-label="Reproduzir videoaula">▶</button>` +
    `<button type="button" class="va-btn" data-va="next" title="Próximo slide" aria-label="Próximo slide">⏭</button>` +
    `<span class="va-time" data-va-time>00:00 / ${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}</span>` +
    `<input type="range" class="va-seek" data-va-seek min="0" max="${total}" step="1" value="0" aria-label="Progresso da videoaula">` +
    `<select class="va-speed" data-va-speed aria-label="Velocidade de reprodução"><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option><option value="2">2×</option></select>` +
    `<button type="button" class="va-btn" data-va="cc" title="Mostrar ou ocultar legendas" aria-label="Legendas">CC</button>` +
    `<button type="button" class="va-btn" data-va="transcript" title="Abrir transcrição" aria-label="Transcrição">📝</button>` +
    `<button type="button" class="va-btn" data-va="voice" title="Ativar ou desativar narração por voz (quando disponível)" aria-label="Narração por voz">🔊</button>` +
    `<button type="button" class="va-btn" data-va="fullscreen" title="Tela cheia" aria-label="Tela cheia">⛶</button>` +
    `</div>`;
  html += `<div class="va-chapters" role="tablist" aria-label="Capítulos da videoaula">`;
  let acc = 0;
  slides.forEach((s, i) => {
    const mm = String(Math.floor(acc / 60)).padStart(2, '0') + ':' + String(acc % 60).padStart(2, '0');
    html += `<button type="button" class="va-chapter${i === 0 ? ' active' : ''}" data-va-chapter="${i}" data-va-start="${acc}"><span>${mm}</span> ${uniEsc(s.title)}</button>`;
    acc += durations[i];
  });
  html += `</div>`;
  html += `<div class="va-transcript" data-va-transcript hidden><h4>Transcrição e roteiro narrado</h4><ol>`;
  slides.forEach((s, i) => {
    html += `<li><strong>${uniEsc(s.title)}.</strong> ${uniEsc(s.narration)}</li>`;
  });
  html += `</ol></div>`;
  html += `</div>`;

  html += `<h2>Material projetado no quadro</h2>`;
  html += `<pre>${uniEsc(board)}</pre>`;
  html += `<p><strong>Como assistir:</strong> comece com o player acima. Use os capítulos para voltar a um ponto específico, ative as legendas ou a transcrição se preferir ler, e aumente a velocidade depois da primeira visualização. Ao final, feche o player e tente reproduzir o quadro de memória.</p>`;
  html += `<h2>Roteiro de escuta ativa</h2>`;
  html += uniOL([
    `Antes de dar play: leia os objetivos acima e escreva em uma frase o que você espera aprender sobre <strong>${c.topic}</strong>.`,
    `Durante a videoaula: pause em cada slide e resuma a ideia central com suas palavras antes de avançar.`,
    `Depois do exemplo: reproduza o quadro sem olhar e compare as diferenças com o material projetado.`,
    `Ao final: responda à verificação socrática e faça a lista de exercícios e o laboratório do tema.`
  ]);
  html += `<h2>Verificação socrática</h2>`;
  html += uniOL([
    `Explique <strong>${c.topic}</strong> em três frases, como se estivesse explicando no quadro para um colega.`,
    `Qual é o problema que este conceito resolve em ${c.courseName}? Dê um exemplo próprio.`,
    `Quais hipóteses ou condições precisam ser verificadas antes de aplicar o conceito?`,
    `Qual erro comum você evitaria depois de assistir a esta videoaula?`
  ]);
  html += `<p><strong>Gabarito comentado:</strong> (1) a resposta deve trazer definição, finalidade e um exemplo; (2) o problema é organizar o raciocínio de ${c.category} e reduzir erros; (3) as condições aparecem no slide de desenvolvimento e no material projetado; (4) qualquer erro justificado com base no conceito é válido — o importante é explicar a prevenção.</p>`;
  html += uniSynthesis(c, `Uma videoaula cumpre seu papel quando vocês sentem vontade de pausar e pensar. Se alguma passagem pareceu rápida demais, voltem ao slide e leiam a transcrição. O domínio de <strong>${c.topic}</strong> vem da combinação entre assistir, reproduzir e praticar — nunca de assistir passivamente.`);
  html += `<h2>Erros comuns ao assistir videoaulas</h2>`;
  html += uniUL([
    `Assistir em velocidade alta na primeira vez e não pausar para resumir cada slide.`,
    `Copiar o quadro sem tentar reproduzi-lo de memória depois.`,
    `Pular a verificação socrática e a prática — assistir dá sensação de domínio, mas não substitui a recuperação ativa.`,
    `Não anotar as dúvidas: cada dúvida registrada é um ponto exato para revisar em 48 horas.`
  ]);
  html += `<div class="tip">💡 <strong>Checklist de domínio —</strong> marque esta videoaula como concluída quando: (1) assistiu à aula e resumiu cada slide com suas palavras; (2) reproduziu o exemplo do quadro sem consultar; (3) respondeu à verificação socrática; (4) realizou a prática ou a lista de exercícios de <strong>${c.topic}</strong>. Se algum item falhou, reveja o capítulo correspondente antes de seguir.</div>`;
  return uniPad(c, html);
}

// ============================================================
// DISPATCHER
// ============================================================
// Anexa tutorial prático (quando o curso tem ferramenta relacionada) e documentos
// oficiais comentados. Guardado por typeof para os testes rodarem sem library.js.
function uniAttachExtras(c, html, mode) {
  if (c.math) return html; // Matemática pura: nenhum tutorial/documento de programação ou jurídico
  try {
    if (typeof tutorialsForCourse === 'function' && typeof tutorialInlineHTML === 'function') {
      const list = tutorialsForCourse(c.course, c.rawTopic);
      if (list.length) {
        const norm = (s) => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const STOP = { para: 1, como: 1, com: 1, dos: 1, das: 1, que: 1, seu: 1, sua: 1, seus: 1, suas: 1, uma: 1, por: 1, entre: 1, sobre: 1, pratica: 1, guiada: 1, passo: 1, tudo: 1, voce: 1, mais: 1, cada: 1, pelo: 1, pela: 1, nos: 1, nas: 1, aos: 1, sem: 1, ate: 1 };
        const tokens = (s) => norm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 4 && !STOP[w]);
        const topicN = norm([c.rawTopic, c.title || ''].join(' '));
        let pick = null, best = 0;
        for (const t of list) {
          let sc = 0;
          for (const w of new Set(tokens(String(t.tool || '') + ' ' + String(t.id || '').replace(/-/g, ' ')))) if (topicN.includes(w)) sc += 3;
          for (const w of new Set(tokens(t.name || ''))) if (topicN.includes(w)) sc += 1;
          if (sc > best) { best = sc; pick = t; }
        }
        const pool = list.length > 4 ? list.slice(0, 4) : list;
        const chosen = pick || pool[((c.seed % pool.length) + pool.length) % pool.length];
        html += tutorialInlineHTML(chosen, mode, c.seed);
      }
    }
    if (!c.math && typeof docsForCourse === 'function' && typeof docsInlineHTML === 'function') {
      const docs = docsForCourse(c.course, c.rawTopic, c.seed);
      if (docs.length) html += docsInlineHTML(docs);
    }
  } catch (e) { /* extras são opcionais: nunca quebram a aula */ }
  return html;
}

function buildUniversityLesson(stub, course, deepMap) {
  if (!stub) return '';
  if (Array.isArray(stub)) {
    stub = { id: stub[0], title: stub[1], level: UNI_LEVELS[stub[2]] || 'básico', kind: UNI_KINDS[stub[3]] || 'teoria', u: stub[4], ph: stub[5] || 1 };
  }
  if (typeof stub !== 'object' || stub.ref) return '';
  const c = uniCtx(stub, course, deepMap || {});
  switch (stub.kind) {
    case 'teoria': return uniBuildTeoria(c);
    case 'lab': return uniBuildLab(c);
    case 'exercicios': return uniBuildExercicios(c);
    case 'projeto': return uniBuildProjeto(c);
    case 'revisao': return uniBuildRevisao(c);
    case 'caso': return uniBuildCaso(c);
    case 'videoaula': return uniBuildVideoaula(c);
    default: return uniBuildTeoria(c);
  }
}

// ============================================================
// ENVOLTÓRIO HARVARD PARA AULAS BASE/DEEP (runtime)
// ============================================================
// Aulas de abertura/deep já têm conteúdo próprio; ao abrir, garantimos o
// enquadramento explicativo do professor (nota, objetivos, verificação e
// síntese) sem alterar o material original. Aulas geradas já trazem os
// marcadores e são devolvidas intactas.
function harvardifyContent(html, course, lesson) {
  const src = String(html == null ? '' : html);
  if (!src) return src;
  if (/Nota do professor/.test(src) && /Objetivos de aprendizagem/.test(src)) return src;
  const courseName = uniEsc((course && course.name) || 'o curso');
  const title = uniEsc((lesson && lesson.title) || 'esta aula');
  const topic = uniEsc((lesson && lesson.title ? String(lesson.title).replace(/^Aula\s+\d+\s*[·—\-:]\s*/i, '') : 'o tema'));
  const top = `<div class="harvard-frame" data-harvard="1">` +
    `<div class="professor-note"><strong>Nota do professor.</strong> Antes de entrar no material, convido vocês a estudar com método: leiam a aula como quem reconstrói um argumento, não como quem acumula informações. O texto a seguir pertence a <strong>${courseName}</strong> e trata de <strong>${title}</strong>. Perguntem-se, a cada seção: qual problema está sendo resolvido? Quais hipóteses sustentam a afirmação? Como eu verificaria isso sozinho?</div>` +
    `<h2>Objetivos de aprendizagem</h2><ul>` +
    `<li>Identificar a ideia central de <strong>${title}</strong> e explicá-la com palavras próprias.</li>` +
    `<li>Relacionar o conteúdo ao percurso de <strong>${courseName}</strong> e a situações reais.</li>` +
    `<li>Reconhecer hipóteses, exemplos e limites do que é apresentado.</li>` +
    `<li>Formular uma pergunta própria e testar a compreensão com os exercícios da aula.</li>` +
    `</ul></div>`;
  const bottom = `<div class="harvard-close" data-harvard="1">` +
    `<h2>Verificação socrática</h2><ol>` +
    `<li>Explique em uma frase o problema central tratado em <strong>${topic}</strong>.</li>` +
    `<li>Qual exemplo do texto melhor ilustra a ideia — e por que ele funciona?</li>` +
    `<li>Que hipótese ou condição precisa ser verificada antes de aplicar o conceito?</li>` +
    `<li>Como você conectaria este conteúdo a outro tema de ${courseName}?</li>` +
    `</ol>` +
    `<h2>Síntese do professor</h2><p>Não basta terminar a leitura: feche o material e tente reconstruir em cinco linhas o argumento de <strong>${title}</strong>. Se alguma passagem travar, volte apenas a ela. A compreensão profunda nasce desse ida e volta entre o texto, a memória e a verificação.</p>` +
    `<div class="tip">💡 <strong>Checklist de domínio —</strong> considere esta aula concluída quando conseguir: (1) explicar a ideia central de <strong>${topic}</strong> com palavras próprias; (2) reconstruir o exemplo ou argumento principal sem consultar o texto; (3) apontar uma hipótese, um limite ou um erro comum; (4) resolver os exercícios da aula e registrar a dúvida no caderno de erros.</div>` +
    `</div>`;
  return top + src + bottom;
}
