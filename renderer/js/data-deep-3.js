/* Aulas completas (deep) — JavaScript */
const DEEP_CONTENT_3 = {
  'js-1': `<p><strong>Nesta aula, você vai aprender</strong> como o JavaScript funciona por dentro: onde ele roda, como declarar variáveis modernas, usar template strings, conhecer os 7 tipos primitivos e escrever funções de seta, spread e desestruturação com sintaxe de ES2020 em diante. Isso importa porque quase todo bug de iniciante em JS nasce de três fontes — escopo mal compreendido, coerção silenciosa de tipos e <code>var</code> legado — e dominar os fundamentos elimina essas três classes de erro de uma vez.</p>
<h2>Por que JavaScript domina o mundo</h2>
<p>JavaScript é a única linguagem executada nativamente por <strong>todos os navegadores</strong>, e a mesma linguagem roda no servidor com o Node.js, em apps desktop com o Electron (este app é prova viva), em bancos embarcados e até em microcontroladores. Pense nela como o <em>inglês técnico da web</em>: uma API pública fala JSON, um botão fala DOM, um servidor Node fala HTTP — tudo pelo mesmo idioma. A analogia é a do garçom poliglota: em vez de aprender uma língua por restaurante, você aprende uma e trabalha no mundo inteiro. Essa ubiquidade explica por que empresas pagam tão bem por fluência real, não apenas por saber escrever <code>console.log</code>.</p>
<p>O motor que executa o JS no navegador chama-se <strong>V8</strong> (Chrome, Node, Electron) ou outro engine equivalente (SpiderMonkey no Firefox, JavaScriptCore no Safari). Eles compilam seu código <em>just-in-time</em>: primeiro interpretam, depois otimizam os trechos quentes. Você não precisa gerenciar esse processo, mas precisa saber que o código roda em um único processo por contexto — fato que volta com força total na aula de event loop.</p>
<h2>Variáveis: <code>const</code>, <code>let</code> e o fim do <code>var</code></h2>
<p>Uma variável é um nome ligado a um valor na memória. A diferença entre as três declarações é o <strong>escopo</strong>: <code>let</code> e <code>const</code> vivem no bloco onde foram declaradas ({ } de um <code>if</code>, de um loop, de uma função) e entram em <em>temporal dead zone</em> (TDZ) até a linha da declaração executar — acessá-las antes disso lança <code>ReferenceError</code>, o que é uma feature, não um defeito: o erro aparece cedo e com mensagem clara. Já o <code>var</code> ignora blocos, vaza para a função inteira e é içado como <code>undefined</code>, gerando alguns dos bugs mais famosos da história da linguagem. Regra prática de nível profissional: <code>const</code> por padrão, <code>let</code> quando o valor muda, <code>var</code> nunca em código novo.</p>
<pre>// const: ligacao imutavel (o CONTEUDO de objeto/array ainda muda)
const nome = "Rafael";
const conta = { saldo: 1500 };
conta.saldo = 1600;        // permitido: muta o objeto, nao religa a variavel
// conta = {};             // TypeError: Assignment to constant variable

let idade = 25;
idade = 26;                // let: reatribuicao permitida

// var antigo = "evite";   // escapava de blocos e era içado — legado
const preco = 19.9;
const total = preco * 3;   // 59.699999999999996: ponto flutuante binario!</pre>
<p>Perceba o detalhe do ponto flutuante: <code>19.9 * 3</code> não é exatamente 59,7 porque números JS são binários de 64 bits. Para dinheiro, guarde <strong>centavos como inteiros</strong> (1990) e formate só na exibição — decisão que sistemas financeiros reais tomam há décadas. Analogia: <code>const</code> é o endereço gravado na capa de um caderno: você pode escrever páginas novas dentro dele, mas não troca o caderno por outro usando o mesmo nome.</p>
<h2>Template strings: texto com variáveis embutidas</h2>
<p>Strings podem usar aspas simples, duplas ou crases. As crases habilitam <strong>interpolação</strong> com <code>\${...}</code> e quebra de linha literal, sem precisar de sequência de escape de quebra. Dentro de <code>\${ }</code> cabe qualquer expressão: conta, chamada de função, condicional ternária. Isso substitui a concatenação com <code>+</code> em praticamente todos os casos legíveis.</p>
<pre>const usuario = "Ana";
const mensagens = 4;
const msg = \`Olá, \${usuario}! Você tem \${mensagens} mensagens novas.\`;
// "Olá, Ana! Você tem 4 mensagens novas."

const precoBR = (v) =&gt; v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const linha = \`Produto: \${usuario} — total \${precoBR(59.7)}\`;
// multilinha literal, sem concatenar:
const email = \`
  De: sistema@academia.dev
  Para: \${usuario}
  Assunto: bem-vinda \`;

// cuidado: \${ } avalia qualquer expressao, nao so variavel
const dobro = \`2 + 2 = \${2 + 2}\`; // "2 + 2 = 4"</pre>
<h2>Os 7 tipos primitivos (e as pegadinhas)</h2>
<p>JavaScript tem <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>symbol</code> e <code>bigint</code>. Todo o resto — objetos, arrays, funções — é <strong>objeto</strong>. <code>typeof</code> revela o tipo, com uma exceção histórica famosa: <code>typeof null</code> é <code>"object"</code>, bug dos anos 1990 mantido por compatibilidade. <code>undefined</code> significa "ainda sem valor" (variável declarada e não atribuída, parâmetro não passado); <code>null</code> significa "ausência intencional de valor", que você atribui explicitamente. <code>number</code> é sempre ponto flutuante de 64 bits: inteiros seguros vão até <code>Number.MAX_SAFE_INTEGER</code> (2⁵³−1); acima disso, use <code>bigint</code> (literais com <code>n</code> no fim). <code>Symbol</code> cria identificadores únicos, usados como chaves privadas de objetos.</p>
<pre>const tipos = [
  typeof "texto",        // "string"
  typeof 42,             // "number"
  typeof true,           // "boolean"
  typeof undefined,      // "undefined"
  typeof null,           // "object" (bug historico!)
  typeof (() =&gt; {}),    // "function" (funcao e objeto chamavel)
];
const id1 = Symbol("id");
const id2 = Symbol("id");
id1 === id2;             // false: cada Symbol e unico

const cpfGigante = 9007199254740993n; // bigint: precisao total
Number(9007199254740993n);            // volta a perder precisao!
Number("42");           // 42 — conversao explicita, prefira a implicita nao
Boolean("");            // false — string vazia e falsy
0 / 0;                  // NaN (not a number) — e number, mas nao e igual a si</pre>
<p>A coerção implícita é a maior armadilha de tipos do JS: <code>"5" - 1</code> vira 4, mas <code>"5" + 1</code> vira <code>"51"</code>, e <code>"" == 0</code> é <code>true</code>. Profissionais da linguagem simplesmente <strong>evitam</strong>: comparam com <code>===</code> (sem coerção) e convertem explicitamente com <code>Number()</code>, <code>String()</code> e <code>Boolean()</code>. Analogia: coerção implícita é o câmbio automático que troca a marcha sozinho no meio da curva — eficiente quando acerta, catastrófico quando erra.</p>
<h2>Funções de seta (<em>arrow functions</em>)</h2>
<p>A sintaxe <code>=&gt;</code> abrevia funções e traz uma diferença semântica crucial: a arrow <strong>não tem <code>this</code> próprio</strong>, herda o do escopo onde foi definida. Para operações curtas de transformação (callback de <code>map</code>, <code>filter</code>, handler de evento), ela é a ferramenta certa. Se precisa de um método que usa <code>this</code> do objeto, declare com a sintaxe clássica — detalharemos isso nas aulas de funções e de protótipos.</p>
<pre>const somar = (a, b) =&gt; a + b;        // retorno implicito
const quadrado = (x) =&gt; x * x;
const logar = () =&gt; console.log("oi"); // sem parametros

const dobrarSePositivo = (n) =&gt; {
  if (n &lt;= 0) return 0;                // bloco exige return explicito
  return n * 2;
};
const saudacao = (nome, turno = "dia") =&gt; \`Bom \${turno}, \${nome}!\`;
saudacao("Ana"); // usa o valor padrao "dia"</pre>
<h2>Spread e desestruturação</h2>
<p>Os três pontos <code>...</code> (<strong>spread</strong>) "espalham" um iterável em outra estrutura: somam elementos a um array novo, copiam propriedades de um objeto, passam argumentos. A <strong>desestruturação</strong> faz o inverso: extrai partes nomeadas de arrays e objetos em variáveis declaradas. Juntas, elas são a base do estilo funcional moderno em JS — dados novos são criados por cópia, nunca por mutação acidental.</p>
<pre>const nums = [1, 2, 3];
const copia = [...nums, 4];            // [1, 2, 3, 4] — array NOVO
const somaTudo = (a, b, c) =&gt; a + b + c;
somaTudo(...nums);                     // "desempacota" nos argumentos: 6

const usuario = { nome: "Ana", idade: 30, cidade: "São Paulo" };
const { nome, idade, faltando = "—" } = usuario; // desestruturacao + padrao
const [primeiro, , terceiro] = nums;   // [1, undefined, 3]: pulou o 2
const { nome: n, ...resto } = usuario; // resto = { idade: 30, cidade: ... }</pre>
<div class="tip">💡 Use <code>const</code> por padrão e <code>let</code> só quando o valor realmente muda. Esqueça <code>var</code>: ele ignora blocos, vaza de função em função e é a fonte nº 1 de bugs de escopo em código legado.</div>
<div class="tip">⚠ <code>const</code> não congela o conteúdo: <code>const arr = [...]; arr.push(1)</code> funciona. Para travar de verdade, use <code>Object.freeze(arr)</code> — e mesmo ele é raso (só a primeira camada). Confundir "não reatribuo" com "imutável" já causou incidentes reais.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um cadastro com <code>const nome</code>, <code>let pontos</code> e um objeto <code>perfil</code>. Some 10 pontos três vezes com <code>let</code>, monte uma mensagem com template string usando <code>toLocaleString("pt-BR")</code> e prove no console o que acontece ao tentar <code>nome = "outro"</code> (comente a linha após ver o erro).</li>
<li>Escreva uma função de seta que recebe preço em centavos (inteiro) e devolve o preço formatado em reais com duas casas, usando template string e divisão por 100 — sem nunca usar ponto flutuante para o valor armazenado.</li>
<li>Desestruture um objeto <code>produto</code> com ao menos 5 campos: renomeie um campo, atribua padrão a um campo ausente e extraia o restante com <code>...resto</code>. Imprima cada parte separadamente.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>JS roda no navegador, no Node.js e em apps desktop (Electron): uma linguagem para o mundo web inteiro.</li>
<li><code>const</code> por padrão, <code>let</code> quando muda, <code>var</code> nunca: escopo de bloco e TDZ eliminam vazamentos silenciosos.</li>
<li>Template strings com <code>\${ }</code> interpolam qualquer expressão e permitem texto multilinha legível.</li>
<li>Sete primitivos; <code>typeof null</code> é <code>"object"</code> (bug histórico), <code>NaN</code> não é igual a si mesmo e <code>bigint</code> preserva inteiros gigantes.</li>
<li>Compare sempre com <code>===</code> e converta tipos explicitamente — coerção implícita é armadilha, não conveniência.</li>
<li>Spread copia e espalha; desestruturação extrai com renomeação, padrão e resto — a dupla base do JS funcional.</li>
</ul>`,
  'js-2': `<p><strong>Nesta aula, você vai aprender</strong> a controlar o fluxo de um programa JavaScript: decisões com <code>if</code>/<code>else if</code>/<code>else</code>, <code>switch</code> e ternário; repetição com <code>for</code>, <code>for...of</code>, <code>for...in</code>, <code>while</code> e <code>do...while</code>; e a teoria dos valores truthy e falsy que governa todas as condições. Isso importa porque programas reais são máquinas de decisão: escolher a estrutura certa transforma 30 linhas de <code>if</code> aninhados em código que se lê como uma frase — e escolher a errada produz cascatas ilegíveis que nenhum revisor aprova.</p>
<h2>Condições avaliam truthy e falsy, não apenas <code>true/false</code></h2>
<p>Em JS, toda expressão em posição de condição é convertida para booleano. Apenas <strong>seis valores são falsy</strong>: <code>false</code>, <code>0</code>, <code>-0</code>, <code>0n</code>, <code>""</code> (string vazia), <code>null</code>, <code>undefined</code> e <code>NaN</code> — memorize a lista, ela é curta e definitiva. Todo o resto é truthy, incluindo <code>"0"</code>, <code>"false"</code>, arrays vazios <code>[]</code> e objetos vazios <code>{}</code>. É aqui que nasce o bug clássico: <code>if (lista)</code> não testa "tem itens", testa "não é null/undefined" — um array vazio <em>passa</em> no teste, ao contrário do que a intuição sugere. A analogia é a de um porteiro com uma lista de seis nomes barrados: qualquer um fora dela entra, mesmo quem devia ficar.</p>
<pre>// Os falsy sao poucos e fechados: false, 0, -0, 0n, "", null, undefined, NaN
if ("") console.log("nunca");        // string vazia: falsy
if ("0") console.log("string!");     // "0" e truthy (texto nao vazio)
if ([]) console.log("array vazio entra!"); // [] e truthy — pegadinha classica

const temItens = (arr) =&gt; arr != null &amp;&amp; arr.length &gt; 0; // teste de verdade
const rotulo = (v) =&gt; (v ? \`valor: \${v}\` : "sem valor");</pre>
<h2><code>===</code> antes de tudo: igualdade estrita</h2>
<p>O operador <code>==</code> compara com coerção: converte tipos antes de comparar, com regras tortas o bastante para gerar <code>"" == 0</code> verdadeiro e <code>null == undefined</code> verdadeiro, mas <code>null == 0</code> falso. O <code>===</code> compara sem converter: tipos diferentes já são desiguais. Regra de ouro de qualquer code review JS: <strong>use <code>===</code> e <code>!==</code> sempre</strong>, e reserve <code>== null</code> para o idioma consagrado "null ou undefined" quando ele for realmente a intenção (documente a escolha em comentário). A exceção tolerada existe porque a linguagem nasceu em dez dias em 1995; você não tem desculpa para perpetuar o hábito.</p>
<h2><code>if / else if / else</code> e <em>guard clauses</em></h2>
<p>A cadeia <code>else if</code> testa condições em ordem e executa o primeiro ramo verdadeiro. Para poucas faixas (notas, classificações), ela é clara. Para <em>validar entradas</em>, o padrão profissional é o oposto: <strong>guard clauses</strong> — testar o caso inválido primeiro e sair cedo com <code>return</code>, mantendo o caminho feliz sem indentação em escada. Um <code>if</code> aninhado em três níveis que guarda o código bom no fundo é o equivalente a esconder a saída de emergência atrás da cozinha.</p>
<pre>const nota = 8;
if (nota &gt;= 9) {
  console.log("Excelente");
} else if (nota &gt;= 7) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}

// guard clause: valida e sai cedo (sem escada de ifs)
function desconto(valor, cupom) {
  if (typeof valor !== "number" || valor &lt; 0) return 0; // invalido: sai
  if (!cupom) return valor;                              // sem cupom: sai
  return valor * (cupom === "BEMVINDO10" ? 0.9 : 1);     // caminho feliz
}
desconto(100, "BEMVINDO10"); // 90 — ternario embutido no retorno</pre>
<h2>Loops: <code>for</code>, <code>for...of</code>, <code>for...in</code>, <code>while</code></h2>
<p>Cada loop responde a uma pergunta diferente. O <code>for</code> clássico controla início, condição e incremento — ideal quando você precisa do <em>índice</em>. O <code>for...of</code> itera <strong>valores</strong> de qualquer iterável (array, string, Set, Map) sem índice manual — o padrão para percorrer coleções. O <code>for...in</code> itera <strong>chaves</strong> de objetos (e, por isso, deve ser evitado em arrays, onde ordem e propriedades extras surpreendem). O <code>while</code> repete enquanto uma condição externa mudar — típico de esperas e leitura até o fim. O loop infinito nasce de esquecer quem atualiza a condição: em <code>for</code>, o incremento; em <code>while</code>, alguma linha dentro do corpo.</p>
<pre>// for classico: voce controla o indice
for (let i = 0; i &lt; 5; i++) console.log(i); // 0 1 2 3 4 (5 vezes)

const frutas = ["maçã", "banana", "uva"];
for (const fruta of frutas) console.log(fruta); // valores, sem indice

// com indice quando ele importa: entries() do iteravel
for (const [indice, fruta] of frutas.entries()) {
  console.log(\`\${indice}: \${fruta}\`); // 0: maçã, 1: banana, 2: uva
}

let n = 0;
while (n &lt; 3) { console.log(n); n++; } // n++ dentro: senao, loop infinito

do {
  console.log("menu (executa ao menos 1x)");
} while (false);</pre>
<h2><code>for...in</code> em objetos e iteração defensiva</h2>
<p>Para objetos, <code>for...in</code> enumera chaves próprias <em>e herdadas</em> enumeráveis. Na prática moderna, prefira <code>Object.keys(obj)</code>, <code>Object.values(obj)</code> e <code>Object.entries(obj)</code> com <code>for...of</code> — são explícitos, previsíveis e combinam com desestruturação. Se usar <code>for...in</code>, proteja com <code>Object.hasOwn(obj, chave)</code> (ES2022) para ignorar o que veio do protótipo.</p>
<pre>const pessoa = { nome: "Ana", idade: 30 };
for (const chave in pessoa) {
  if (Object.hasOwn(pessoa, chave)) console.log(\`\${chave} = \${pessoa[chave]}\`);
}
// forma moderna preferida:
for (const [chave, valor] of Object.entries(pessoa)) {
  console.log(\`\${chave}: \${valor}\`);
}
const somaIdades = Object.values(pessoa).reduce((acc, v) =&gt; acc + (typeof v === "number" ? v : 0), 0);</pre>
<h2>Ternário e <code>switch</code>: escolhas pontuais</h2>
<p>O operador ternário <code>condicao ? a : b</code> é uma expressão (produz valor), perfeito para atribuições curtas de uma linha. Abusado — ternários aninhados em três níveis — ele vira um enigma; nesse ponto, volte ao <code>if</code>. O <code>switch</code> compara uma expressão contra casos fixos usando igualdade estrita; sem <code>break</code>, a execução <em>cai</em> para o próximo caso (<em>fallthrough</em>), o que às vezes é intencional (agrupar casos) e quase sempre é bug. Atenção: <code>switch (true)</code> com condições booleanas transforma o <code>switch</code> em cadeia <code>if/else if</code> legível para múltiplos intervalos.</p>
<pre>const idade = 17;
const status = idade &gt;= 18 ? "adulto" : "menor";
const rotulo = idade &gt;= 18 ? \`adulto (\${idade} anos)\` : \`menor (\${idade} anos)\`;

function diaDaSemana(dia) {
  switch (dia) {
    case "seg": return "Segunda-feira";
    case "sex": return "Sexta-feira — quase fim de semana!";
    case "sab": case "dom": return "Fim de semana"; // fallthrough intencional
    default: return "Dia comum";
  }
}

// switch(true): intervalos multiplos, estilo elegante
function faixa(nota) {
  switch (true) {
    case nota &gt;= 9: return "Excelente";
    case nota &gt;= 7: return "Aprovado";
    default: return "Reprovado";
  }
}</pre>
<h2><code>break</code>, <code>continue</code> e operadores lógicos com curto-circuito</h2>
<p><code>break</code> sai do loop ou do <code>switch</code>; <code>continue</code> pula para a próxima iteração. Os operadores <code>&amp;&amp;</code> e <code>||</code> têm <strong>curto-circuito</strong>: <code>a &amp;&amp; b</code> só avalia <code>b</code> se <code>a</code> for truthy (e devolve o próprio valor, não apenas booleano — <code>"" || "padrão"</code> devolve a string). Esse comportamento é usado para valores padrão, mas o operador moderno e preciso para "null ou undefined" é o <code>??</code> (nullish coalescing), que preserva <code>0</code>, <code>""</code> e <code>false</code> legítimos. Misturar <code>||</code> onde o correto é <code>??</code> é bug clássico de quem recebe <code>0</code> como desconto válido e o troca pelo padrão.</p>
<pre>const limite = 100;
for (let i = 0; i &lt; 10; i++) {
  if (i === 3) continue;       // pula o 3
  if (i &gt; limite) break;       // encerra tudo (nunca aqui, so exemplo)
  console.log(\`item \${i} ok\`);
}

const config = { desconto: 0, nome: "" };
const d1 = config.desconto || 10;  // 10 — ERRADO se 0 era valido!
const d2 = config.desconto ?? 10;  // 0 — correto: ?? so cai em null/undefined
const n1 = config.nome || "sem nome"; // ok: "" cai de proposito aqui
// cadeias com guardas leem bem:
const seguro = usuario &amp;&amp; usuario.endereco &amp;&amp; usuario.endereco.cidade;</pre>
<div class="tip">💡 <code>for...of</code> para valores, <code>Object.entries</code> para objetos, <code>for</code> clássico quando o índice manda. Escolher o loop certo pela pergunta que você faz ao dado elimina erros de índice antes de eles nascerem.</div>
<div class="tip">⚠ Não esqueça o <code>break</code> no <code>switch</code> — sem ele, a execução "vaza" para o próximo <code>case</code>. E some <code>===</code> à sua dieta: <code>==</code> converte tipos e produz resultados que desafiam a lógica (<code>"" == 0</code> é <code>true</code>, mas <code>"0" == 0</code> também; <code>null == 0</code> não).</div>
<h2>Exercício proposto</h2>
<ol>
<li>Classifique uma nota em quatro faixas usando primeiro <code>if/else if</code> e depois <code>switch (true)</code>. Compare o tamanho e a legibilidade das duas versões lado a lado.</li>
<li>Some apenas os números pares de 1 a 100 usando <code>for</code> clássico com <code>continue</code> nos ímpares. Depois reescreva com <code>for...of</code> sobre um array gerado e confirme que o total é 2550.</li>
<li>Escreva uma função que recebe um objeto de configurações com possíveis <code>0</code> e <code>""</code> válidos e aplica padrões corretos com <code>??</code> — demonstrando com um caso em que <code>||</code> daria o resultado errado.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Condições avaliam truthy/falsy: apenas seis valores são falsy; <code>[]</code> e <code>{}</code> são truthy.</li>
<li>Use <code>===</code>/<code>!==</code> sempre; <code>==</code> coage tipos e esconde bugs. Exceção consagrada: <code>== null</code> documentado.</li>
<li><em>Guard clauses</em> com <code>return</code> cedo mantêm o caminho feliz plano; escadas de <code>if</code> são cheiro de design.</li>
<li><code>for...of</code> percorre valores iteráveis; <code>for...in</code> enumera chaves (proteja com <code>Object.hasOwn</code>); <code>while</code> espera condições externas.</li>
<li>Ternário é expressão de uma linha; ternário aninhado vira enigma — volte ao <code>if</code>. <code>switch</code> sem <code>break</code> vaza.</li>
<li><code>&amp;&amp;</code>/<code>||</code> têm curto-circuito e devolvem valores; <code>??</code> só cai em <code>null</code>/<code>undefined</code> e preserva <code>0</code> e <code>""</code> legítimos.</li>
</ul>`,
  'js-3': `<p><strong>Nesta aula, você vai aprender</strong> a trabalhar com as duas estruturas que sustentam 90% dos programas JS: arrays (com <code>push</code>/<code>pop</code>, <code>map</code>, <code>filter</code>, <code>reduce</code>, <code>find</code> e <code>sort</code>) e objetos (acesso, criação dinâmica, <code>delete</code>, <code>Object.keys/values/entries</code>), além de serializar dados com JSON. Isso importa porque dados mal modelados custam mais caro que código mal escrito: um array tratado como lista mutável compartilhada vira fonte de efeitos colaterais impossíveis de depurar, enquanto o estilo declarativo desta aula converte operações em pipelines legíveis e testáveis.</p>
<h2>Arrays: a lista que JS realmente usa</h2>
<p>Um array JS não é um vetor de tamanho fixo de uma linguagem compilada: é uma <strong>lista dinâmica de valores heterogêneos</strong> indexada a partir de 0, com <code>length</code> automático. Você pode empilhar números, strings e objetos no mesmo array — mas <em>deve</em> evitar, porque heterogeneidade cobra preço em legibilidade e em otimização do motor. A analogia útil é a fila de papel de uma papelaria: <code>push</code> coloca no fim, <code>pop</code> tira do fim, <code>shift</code> tira do começo — e tirar do começo de uma fila grande é caro, porque todo o resto anda uma casa para frente. Em arrays densos, <code>shift</code>/<code>unshift</code> são O(n); para filas massivas, use outra estrutura (deque manual ou índice de cabeça, como veremos na aula de estruturas de dados).</p>
<pre>const nums = [5, 2, 8, 1];

nums.push(9);        // adiciona no fim → [5, 2, 8, 1, 9]
const ultimo = nums.pop(); // remove do fim → 9 (devolve o valor tirado)
nums.shift();        // remove do INICIO (2 → [2, 8, 1]) — custo O(n)!
nums.unshift(7);     // insere no inicio (tambem O(n)) → [7, 2, 8, 1]
nums.length;         // 4 — tamanho atual, sempre sincronizado

const ultimo2 = nums.at(-1);  // ES2022: ultimo sem pop() → 1
const existe8 = nums.includes(8); // true — busca por valor (SameValueZero)</pre>
<h2>Os métodos declarativos: <code>map</code>, <code>filter</code>, <code>reduce</code>, <code>find</code></h2>
<p>Os métodos de iteração são a maior mudança de estilo entre o iniciante e o profissional de JS. Em vez de <code>for</code> com array auxiliar mutável, você <strong>descreve a transformação</strong>: <code>map</code> transforma item a item em um array novo, <code>filter</code> mantém os que passam num teste, <code>reduce</code> colapsa tudo num único valor (soma, agrupamento, máximo), <code>find</code> devolve o primeiro que satisfaz a condição (ou <code>undefined</code>), <code>some</code>/<code>every</code> respondem perguntas booleanas. Nenhum deles muta o array original — e é justamente essa pureza que torna o código componível e a depuração trivial: cada etapa é uma função do seu input.</p>
<pre>const precos = [10, 25, 8, 42];

// map: transforma cada item (novo array, original intacto)
const comTaxa = precos.map((p) =&gt; p * 1.1);        // [11, 27.5, 8.8, 46.2]

// filter: mantem quem passa no teste
const caros = precos.filter((p) =&gt; p &gt; 20);        // [25, 42]

// reduce: colapsa em um valor (acc = acumulador)
const soma = precos.reduce((acc, p) =&gt; acc + p, 0); // 85
const maior = precos.reduce((acc, p) =&gt; Math.max(acc, p), 0); // 42

// find / findIndex / some / every
precos.find((p) =&gt; p &gt; 20);       // 25 (o primeiro)
precos.findIndex((p) =&gt; p &gt; 20);  // 1
precos.some((p) =&gt; p &lt; 10);       // true
precos.every((p) =&gt; p &gt; 0);       // true</pre>
<p>Encadeie com intenção: <code>precos.filter(...).map(...).reduce(...)</code> lê-se como frase — "pegue os caros, acresça a taxa, some tudo". Contra-argumento comum do iniciante ("<code>for</code> é mais rápido") raramente se sustenta: o motor otimiza esses métodos, e a legibilidade ganha em manutenção. Quando o gargalo for medido de verdade (aula de performance), você otimiza com dados de profiler, não com achismo.</p>
<h2>Ordenar e fatiar sem se machucar</h2>
<p><code>sort()</code> sem comparador ordena <strong>como texto</strong>: <code>[10, 9, 80].sort()</code> produz <code>[10, 80, 9]</code> porque compara <code>"10" &lt; "80" &lt; "9"</code>. Esse é provavelmente o bug de array mais repetido em iniciantes. A forma correta passa <code>(a, b) =&gt; a - b</code> para crescente (negativo = a antes) ou <code>(a, b) =&gt; b - a</code> para decrescente. E atenção à mutação: <code>sort</code> ordena <em>in place</em>; para preservar o original, copie antes com <code>[...nums].sort(...)</code>. <code>slice(inicio, fim)</code> copia um trecho sem mutar (fim exclusivo); <code>splice</code> é o primo mutante que remove/insere — use com parcimônia, preferindo <code>slice</code> + spread para construir arrays novos.</p>
<pre>const notas = [8, 10, 9, 7];

const ordenadas = [...notas].sort((a, b) =&gt; a - b); // [7, 8, 9, 10] — copia!
notas; // intacto: [8, 10, 9, 7]

const tresPrimeiras = notas.slice(0, 3); // [8, 10, 9] — fim exclusivo
const doMeio = notas.slice(1, -1);       // [10, 9] — indice negativo volta do fim

const mutante = [1, 2, 3, 4];
mutante.splice(1, 2, 99); // remove 2 itens a partir do 1 e insere 99 → [1, 99, 4]
mutante.indexOf(99);      // 1 — busca posicao por valor (===)
mutante.join(" + ");      // "1 + 99 + 4" — array vira texto</pre>
<h2>Objetos: dicionários vivos com métodos</h2>
<p>Um objeto JS é um mapa de <strong>chave → valor</strong> onde as chaves são strings (ou symbols) e os valores podem ser dados <em>e comportamento</em> (funções viram métodos). O acesso por ponto (<code>obj.nome</code>) é o caso comum; o acesso por colchetes (<code>obj["nome"]</code>) é indispensável para chaves dinâmicas vindas de variável e para chaves com espaços ou caracteres especiais. Você cria propriedades dinamicamente atribuindo — o que é poderoso e perigoso na mesma medida: um typo (<code>usuario.emial</code>) cria uma propriedade nova em vez de erro, silenciando o bug. Disciplina: valide entradas e prefira construir objetos com literais completos a montá-los por atribuições dispersas.</p>
<pre>const usuario = {
  nome: "Rafael",
  // senha: "123",           // NUNCA guarde senha assim (texto puro)!
  endereco: {
    cidade: "São Paulo",
    estado: "SP"
  },
  saudacao() { return \`Olá, \${this.nome}!\`; } // metodo: this = usuario
};

usuario.nome;               // "Rafael" — acesso por ponto
usuario["nome"];            // idem, via colchetes
const campo = "cidade";
usuario.endereco[campo];    // "São Paulo" — chave dinamica!
usuario.email = "a@b.com";  // cria propriedade nova (cuidado com typos!)
delete usuario.email;       // remove a propriedade (retorna true/false)
usuario.endereco.cidade;    // acesso aninhado
usuario.endereco?.cep;      // undefined (?. evita TypeError se endereco sumisse)
usuario.telefone?.numero ?? "sem telefone"; // padrao seguro com ??</pre>
<h2>Copiar objetos: a cópia é rasa</h2>
<p>Atribuir um objeto a outra variável copia a <em>referência</em>, não o conteúdo: duas variáveis apontam para o mesmo objeto e uma mutação aparece nas duas. Spread e <code>Object.assign</code> fazem cópia <strong>rasa</strong> (shallow): o nível de cima é novo, mas objetos aninhados continuam compartilhados. Para cópia profunda de dados puros (sem funções, Dates ou ciclos), <code>structuredClone(obj)</code> (ES2022, disponível em navegadores e Node) é a ferramenta moderna. Para travar mutações acidentais em objetos de configuração, <code>Object.freeze</code> congela a primeira camada.</p>
<pre>const original = { nome: "Ana", endereco: { cidade: "Recife" } };
const copiaRasa = { ...original };
copiaRasa.endereco.cidade = "Olinda";
original.endereco.cidade; // "Olinda" — o objeto aninhado era compartilhado!

const copiaProfunda = structuredClone(original); // clone real, sem vinculos
copiaProfunda.endereco.cidade = "Natal";
original.endereco.cidade; // continua "Olinda"

const config = Object.freeze({ porta: 3000 }); // congela (raso)
config.porta = 4000; // em strict mode: TypeError; sloppy: falha silenciosa</pre>
<h2>Introspecção: <code>keys</code>, <code>values</code>, <code>entries</code></h2>
<p><code>Object.keys</code> lista as chaves próprias enumeráveis na ordem de inserção (com uma exceção: chaves que são inteiros não-negativos ordenam numericamente primeiro). <code>Object.values</code> e <code>Object.entries</code> seguem a mesma ordem. Esses três métodos são a ponte entre o mundo dos objetos e o dos arrays — e, portanto, entre objetos e <code>map/filter/reduce</code>.</p>
<pre>const produto = { nome: "Teclado", preco: 199, estoque: 12 };
Object.keys(produto);    // ["nome", "preco", "estoque"]
Object.values(produto);  // ["Teclado", 199, 12]
Object.entries(produto); // [["nome","Teclado"], ["preco",199], ...]

// pipeline real: filtra campos, transforma, rotula
const rotulos = Object.entries(produto)
  .filter(([, v]) =&gt; typeof v === "number")
  .map(([k, v]) =&gt; \`\${k}: \${v}\`);
console.log(rotulos.join(" | ")); // "preco: 199 | estoque: 12"</pre>
<h2>JSON: a moeda de troca da web</h2>
<p>JSON (JavaScript Object Notation) é texto estruturado que praticamente toda API usa para trocar dados. <code>JSON.stringify</code> converte objeto em texto; <code>JSON.parse</code> faz o caminho inverso. Os limites importam: <code>stringify</code> <strong>descarta</strong> funções e valores <code>undefined</code> em objetos (e os vira <code>null</code> em arrays), converte <code>Date</code> para string ISO, quebra com <code>BigInt</code> e com estruturas circulares (objeto que referencia a si mesmo). Conhecer essas bordas é a diferença entre um payload que "misteriosamente perde campos" e um que você depura em um minuto.</p>
<pre>const usuario = { nome: "Rafael", idade: 31, ativo: true };
const texto = JSON.stringify(usuario);
// '{"nome":"Rafael","idade":31,"ativo":true}'
const deVolta = JSON.parse(texto);
// { nome: "Rafael", idade: 31, ativo: true } — objeto novo, sem metodos!

// bordas reais do JSON:
JSON.stringify({ a: undefined, b: () =&gt; 1, c: 2 }); // '{"c":2}' — sumiu!
JSON.stringify([undefined, () =&gt; 1]);               // '[null,null]'
const iso = JSON.stringify({ quando: new Date(0) }); // data vira string ISO
// JSON.stringify(circular) → TypeError: Converting circular structure</pre>
<div class="tip">💡 JSON é o formato de troca de dados da web. Praticamente toda API fala JSON — e <code>fetch</code> (próximas aulas) é a ponte entre o seu objeto e a rede. Dominar <code>stringify/parse</code> e suas bordas é pré-requisito para qualquer integração.</div>
<div class="tip">⚠ <code>sort()</code> sem comparador ordena como texto: <code>[10, 9, 80].sort()</code> dá <code>[10, 80, 9]</code>. Sempre passe <code>(a, b) =&gt; a - b</code> para números — e copie antes (<code>[...arr].sort(...)</code>) se o original não pode mudar, porque <code>sort</code> muta in place.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Dada uma lista de produtos <code>{ nome, preco, categoria }</code>, use <code>filter</code> + <code>map</code> + <code>reduce</code> encadeados para somar apenas os preços de uma categoria específica, sem mutar o array original. Imprima o resultado com template string.</li>
<li>Crie um objeto <code>usuario</code> aninhado, faça uma cópia rasa com spread, altere um campo aninhado na cópia e demonstre o vazamento; depois refaça com <code>structuredClone</code> e mostre que o original ficou intacto.</li>
<li>Serialise um objeto com uma função, um campo <code>undefined</code> e uma <code>Date</code>. Inspecione o JSON gerado, explique no console (em comentários) o que foi perdido ou convertido, e recupere o objeto com <code>JSON.parse</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Arrays JS são listas dinâmicas heterogêneas base-0; <code>push/pop</code> são baratos, <code>shift/unshift</code> custam O(n) por deslocar tudo.</li>
<li><code>map/filter/reduce/find/some/every</code> descrevem transformações sem mutar — pipelines legíveis são o padrão profissional.</li>
<li><code>sort</code> sem comparador ordena como texto e muta in place: use <code>(a,b) =&gt; a-b</code> e copie com spread antes.</li>
<li>Objetos são mapas chave→valor com métodos; ponto para o comum, colchetes para chaves dinâmicas, <code>delete</code> para remover.</li>
<li>Cópia por atribuição e por spread é rasa: aninhados continuam compartilhados. Cópia profunda real: <code>structuredClone</code>.</li>
<li><code>Object.entries</code> conecta objetos a pipelines de array; JSON perde funções, <code>undefined</code> e <code>BigInt</code> e quebra em ciclos.</li>
</ul>`,
  'js-4': `<p><strong>Nesta aula, você vai aprender</strong> tudo sobre funções em JavaScript: os três modos de declaração, parâmetros padrão e rest, callbacks, função pura e o conceito que separa júnior de pleno — <em>closure</em>. Isso importa porque função é a unidade de pensamento da linguagem: todo framework, todo handler de evento e toda promise são, no fundo, funções passadas como argumento ou guardadas para depois. Quem domina escopo e closure entende o JS inteiro; quem não domina decora sintaxe e tropeça nos mesmos bugs para sempre.</p>
<h2>Três formas de declarar (e uma diferença que importa)</h2>
<p>A <em>declaração de função</em> (<code>function nome() {}</code>) é <strong>içada inteira</strong> pelo motor: você pode chamá-la antes da linha onde a declarou, o que permite organizar o código com funções auxiliares embaixo do uso. A <em>expressão de função</em> (<code>const nome = function() {}</code>) só existe a partir da atribuição — usá-la antes é <code>ReferenceError</code> (TDZ). A <em>arrow function</em> é uma expressão abreviada sem <code>this</code> próprio. Na prática de código de aplicação, a preferência moderna é <strong>expressões com <code>const</code></strong> (declarar antes de usar, sem surpresas de ordem), reservando declarações para utilitários internos onde o içamento ajuda. Em ambos os casos, função sem <code>return</code> explícito devolve <code>undefined</code> — silêncio que se transforma em bug quando alguém soma o resultado.</p>
<pre>// declaracao: içada inteira, pode usar antes de declarar
console.log(somar(2, 3)); // 5 — funciona
function somar(a, b) { return a + b; }

// expressao: so existe apos a atribuicao (TDZ para const)
// console.log(subtrair(5, 2)); // ReferenceError antes desta linha
const subtrair = function (a, b) { return a - b; };

// arrow: forma curta, this lexico (aula de prototipos destrincha)
const dividir = (a, b) =&gt; a / b;
const semRetorno = (x) =&gt; { const y = x * 2; }; // undefined!
semRetorno(10); // undefined — faltou return dentro do bloco</pre>
<h2>Parâmetros: padrão, desestruturação e <code>rest</code></h2>
<p>Parâmetro padrão (<code>nome = "visitante"</code>) é avaliado na chamada, apenas quando o argumento é <code>undefined</code> — passar <code>null</code> <strong>não</strong> dispara o padrão, detalhe que quebra validações ingênuas. O parâmetro <code>rest</code> (<code>...numeros</code>) coleta todos os argumentos restantes em um array real, substituindo o objeto legado <code>arguments</code> (que não é array e não funciona em arrows). Desestruturar parâmetros de objeto (<code>function criar({ nome, email })</code>) documenta a interface na assinatura e dispensa linhas de extração no corpo — estilo que revisores adoram porque o contrato fica visível de uma vez.</p>
<pre>function saudar(nome = "visitante") {
  return \`Olá, \${nome}!\`;
}
saudar();        // "Olá, visitante!" — undefined dispara o padrao
saudar(null);    // "Olá, null!" — null NAO dispara (so undefined dispara)

function soma(...numeros) { // rest: vira array de verdade
  return numeros.reduce((a, b) =&gt; a + b, 0);
}
soma(1, 2, 3); // 6
soma();        // 0 — reduce com inicial 0 salva o caso vazio

function criarUsuario({ nome, email, idade = 18 }) {
  return { nome: nome.toUpperCase(), email, idade };
}
criarUsuario({ nome: "ana", email: "a@b.com" }); // { nome: "ANA", ...idade: 18 }</pre>
<h2>Funções puras: a virtude silenciosa</h2>
<p>Uma função <strong>pura</strong> devolve sempre o mesmo resultado para as mesmas entradas e não toca em nada de fora (sem mutar globais, sem ler relógio, sem gerar aleatoriedade). Impureza legítima existe — I/O, <code>Date.now()</code>, <code>Math.random()</code> — mas deve viver na <strong>borda</strong> do sistema, enquanto o miolo de cálculo permanece puro e testável. A analogia é a da calculadora honesta: você digita 2+2 e recebe 4 para sempre; uma função que às vezes devolve 5 é um dado viciado. Testar função pura é trivial (entrada→saída); testar função que lê o mundo é pesadelo de setup — eis por que arquiteturas funcionais empurram impureza para fora.</p>
<pre>// pura: mesma entrada, mesma saida, zero efeitos colaterais
const comDesconto = (preco, pct) =&gt; preco * (1 - pct / 100);
comDesconto(200, 10); // 180 — sempre

// impura escondida: quebra a previsibilidade
let estoqueGlobal = 5;
const venderImpuro = () =&gt; { estoqueGlobal--; return estoqueGlobal; };

// versao 'pura o bastante': estado como argumento, borda decide quem guarda
const vender = (estoque) =&gt; ({ estoque: estoque - 1, vendido: estoque &gt; 0 });
const agora = () =&gt; new Date().toISOString(); // impureza isolada na borda</pre>
<h2>Closure: a função que carrega a maleta</h2>
<p>Closure é o fenômeno de uma função <strong>lembrar o ambiente onde foi criada</strong>, mesmo depois de executada fora dele. Quando você retorna uma função interna de outra função, a interna carrega uma referência viva às variáveis do escopo pai — a "maleta" de contexto. Não é cópia: é referência, então o estado persiste e evolui entre chamadas. É assim que se constrói estado privado sem classe, memoiza resultados e mantém contexto em callbacks assíncronos. Entender <em>o que</em> a closure captura (a variável, não o valor do momento) explica tanto o poder quanto o bug clássico do loop.</p>
<pre>function contador() {
  let n = 0;              // n vive no escopo de contador()
  return () =&gt; ++n;       // a arrow carrega a referencia a n
}
const c = contador();
c(); // 1
c(); // 2 — n persiste: a closure manteve o ambiente vivo
const outro = contador();
outro(); // 1 — cada chamada a contador() cria um ambiente NOVO

// uso real: fabrica de callbacks com estado privado
function criarClique(id) {
  let cliques = 0;
  return () =&gt; { cliques++; return \`item \${id}: \${cliques} cliques\`; };
}</pre>
<h2>Callbacks: funções entregues como argumento</h2>
<p>Um <em>callback</em> é uma função passada a outra para ser invocada depois — em resposta a um evento, ao fim de uma operação assíncrona ou como passo de uma transformação (<code>map</code> recebe callback). É o padrão mais antigo e fundamental do JS: <code>addEventListener</code>, <code>setTimeout</code>, <code>filter</code> e as cadeias <code>.then</code> são todos callbacks com figurinos diferentes. O risco histórico é a "pirâmide da perdição" de callbacks aninhados que a aula de assíncrono resolve com Promises — mas a <em>ideia</em> de entregar comportamento não muda, só a sintaxe melhora.</p>
<pre>// botao e um elemento qualquer da pagina (DOM na proxima aula)
botao.addEventListener("click", () =&gt; {
  console.log("clicado!"); // arrow: this nao necessario aqui
});

// callback como transformador: map/filter recebem a funcao
const nomes = ["ana", "bia", "caio"];
const maiusculas = nomes.map((n) =&gt; n.toUpperCase());

// callback com contexto via closure (estado lembrado)
function aoClicarComId(id) {
  let vezes = 0;
  return () =&gt; { vezes++; console.log(\`id \${id} clicado \${vezes}x\`); };
}
document.querySelectorAll(".btn").forEach((el, i) =&gt; {
  el.addEventListener("click", aoClicarComId(i));
});</pre>
<h2>Funções de alta ordem e parciais</h2>
<p>Uma função que recebe ou devolve funções chama-se <strong>função de alta ordem</strong>. <code>map</code>, <code>filter</code> e <code>reduce</code> são as diárias; fábricas como <code>criarClique</code> são as especializadas. Desse conceito nasce a <strong>aplicação parcial</strong>: fixar alguns argumentos agora e completar depois — a base de utilidades como <code>once</code> (executa uma única vez) e <code>memoize</code> (cacheia resultados), padrões queridinhos de entrevista que a aula js-8 detalha com closure. Pensar em funções como valores — que transitam, são guardadas em variáveis e compõem-se — é o salto conceitual do JS imperativo para o JS idiomático.</p>
<pre>// funcao de alta ordem: recebe e devolve funcoes
const aplicar = (fn, valor) =&gt; fn(valor);
aplicar((x) =&gt; x * x, 9); // 81

// parcial com closure: fixa o multiplicador
const multiplicarPor = (k) =&gt; (n) =&gt; n * k;
const dobrar = multiplicarPor(2);
const triplicar = multiplicarPor(3);
dobrar(21);    // 42
triplicar(21); // 63

// once: executa a primeira vez, devolve o cache depois
function once(fn) {
  let executou = false;
  let resultado;
  return (...args) =&gt; {
    if (!executou) { executou = true; resultado = fn(...args); }
    return resultado;
  };
}</pre>
<div class="tip">💡 Entender closure é o divisor de águas entre programador júnior e pleno. Se você consegue explicar por que <code>c()</code> lembra <code>n</code> mesmo fora de <code>contador()</code>, metade dos mistérios do JS (callbacks, estado privado, memoização) se resolve junto.</div>
<div class="tip">⚠ Função sem <code>return</code> devolve <code>undefined</code> em silêncio. Um dos bugs mais comuns de iniciante é a arrow com bloco <code>{ }</code> esquecendo o <code>return</code> — o código "roda", mas o valor some. Quando ambíguo, prefira o retorno implícito de uma linha ou <code>return</code> explícito sempre visível.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva com os três estilos (declaração, expressão e arrow) uma função que calcula IMC, receba peso e altura com valores padrão e valide altura zero retornando <code>undefined</code> de propósito — observando o comportamento no console.</li>
<li>Implemente <code>memoize(fn)</code> com closure e um <code>Map</code> de cache para uma função de soma de argumentos variados (<code>rest</code>): chame duas vezes com os mesmos argumentos e prove que a função original só executou uma vez (adicione um contador de execuções).</li>
<li>Crie uma fábrica <code>criarSaudacao(prefixo)</code> que devolve uma função que recebe um nome e devolve a saudação completa; crie duas saudações diferentes a partir da mesma fábrica e compare.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Declarações são içadas inteiras; expressões com <code>const</code>/<code>let</code> vivem em TDZ até a atribuição rodar.</li>
<li>Parâmetro padrão só dispara com <code>undefined</code>; <code>rest</code> coleta argumentos em array real e substitui <code>arguments</code>.</li>
<li>Função pura: mesma entrada, mesma saída, sem tocar o exterior — impureza mora na borda (I/O, relógio, aleatório).</li>
<li>Closure é função + referência viva ao escopo de nascimento: estado privado, memoização e contexto em callback.</li>
<li>Callbacks são funções entregues como argumento — a base de eventos, <code>map/filter</code> e do assíncrono moderno.</li>
<li>Sem <code>return</code>, a função devolve <code>undefined</code>: o silêncio mais caro do debugging júnior.</li>
</ul>`,
  'js-5': `<p><strong>Nesta aula, você vai aprender</strong> a manipular o DOM — a árvore viva de elementos que o navegador expõe ao JavaScript: selecionar com <code>querySelector</code> e família, ler e escrever texto com segurança, controlar estilo e classes, criar elementos do zero e responder a eventos com delegação. Isso importa porque DOM é onde o código encontra o usuário: todo clique, formulário e animação que você já viu num app nasce das técnicas desta aula. Dominá-las com segurança (especialmente <code>textContent</code> versus <code>innerHTML</code>) é requisito de qualquer vaga frontend.</p>
<h2>O que é o DOM: a página como árvore viva</h2>
<p>Quando o navegador baixa um HTML, ele não guarda o texto: constrói uma <strong>árvore de objetos</strong> onde cada tag vira um nó (<code>Element</code>), cada texto vira um nó de texto e comentários também ocupam ramos. O <code>document</code> é a raiz acessível ao JS. Modificar um nó atualiza a tela <em>imediatamente</em> — não é uma cópia, é a própria página. A analogia perfeita é a da árvore genealógica com pessoas reais morando nela: trocar uma pessoa na árvore troca quem aparece na foto de família em tempo real. Todo framework moderno (React, Vue) é, no fundo, uma máquina sofisticada de atualizar essa árvore de forma eficiente; saber operá-la na mão é saber como a máquina funciona por baixo.</p>
<pre>// a raiz do DOM e o ponto de entrada de tudo:
document.title;                       // le a aba do navegador
document.querySelector("h1").textContent; // le o texto do primeiro h1

// navegacao na arvore (util quando nao ha id/classe):
const titulo = document.querySelector("main h1");
titulo.parentElement;                 // pai do elemento
titulo.nextElementSibling;            // proximo irmao (elemento)
titulo.children.length;               // quantos filhos ELEMENTO tem</pre>
<h2>Selecionar elementos: o arsenal completo</h2>
<p>O <code>document.querySelector(seletorCSS)</code> devolve o <em>primeiro</em> elemento que casa com um seletor CSS completo — classes, ids, atributos, hierarquia, pseudo-classes. <code>querySelectorAll</code> devolve todos, numa <code>NodeList</code> <strong>estática</strong> (não muda se o DOM mudar depois) e já com <code>forEach</code>. Os métodos antigos (<code>getElementById</code>, <code>getElementsByClassName</code>) continuam válidos: <code>getElementById</code> é o mais rápido para ids únicos; os <code>getElementsBy*</code> devolvem coleções <em>vivas</em> (<code>HTMLCollection</code>) que refletem mutações — comportamento que surpreende quem espera instantâneo fixo. Regra prática: <code>querySelector/querySelectorAll</code> para o dia a dia, <code>getElementById</code> em hot paths com id conhecido.</p>
<pre>const titulo = document.querySelector("h1");              // primeiro h1
const botoes = document.querySelectorAll(".btn");         // NodeList estatica
const peloId = document.getElementById("app");            // o mais rapido p/ id
const porClasse = document.getElementsByClassName("btn"); // HTMLCollection VIVA
const ultimo = document.querySelector("li:last-child");   // seletor CSS completo

botoes.forEach((btn, i) =&gt; console.log(i, btn.textContent)); // NodeList tem forEach
// HTMLCollection NAO tem forEach: converta com [...porClasse] se precisar</pre>
<h2>Ler e escrever: <code>textContent</code> versus <code>innerHTML</code></h2>
<p><code>textContent</code> lê e escreve <strong>texto puro</strong>: tudo é tratado como caracteres, nunca como marcação — é o modo seguro. <code>innerHTML</code> lê e escreve <strong>HTML</strong>: interpreta tags. A diferença é uma fronteira de segurança: se o valor vem do usuário (comentário, nome, mensagem de chat) e você o joga em <code>innerHTML</code>, um atacante injeta <code>&lt;script&gt;</code> e rouba a sessão de quem ler — o ataque XSS que veremos na aula de segurança. A regra é absoluta: <strong>dados do usuário sempre via <code>textContent</code></strong>; <code>innerHTML</code> apenas com HTML construído por você, a partir de dados escapados ou sanitizados. Em código JS real, <code>"&lt;em&gt;ênfase&lt;/em&gt;"</code> é a string que o navegador renderiza como ênfase porque o motor de HTML a interpreta — é exatamente por esse poder que a fronteira de segurança importa.</p>
<pre>titulo.textContent = "Novo título";            // seguro: vira texto puro
titulo.innerHTML = "&lt;em&gt;Ênfase&lt;/em&gt;";      // interpreta tags (use com HTML SEU)
titulo.innerText = "texto visivel";            // respeita CSS visibility (custoso)

const nomeDoUsuario = "&lt;script&gt;alert(1)&lt;/script&gt;";
const painel = document.querySelector("#painel");
painel.textContent = nomeDoUsuario; // aparece como texto inofensivo ✓
console.log(painel.innerHTML);      // "&lt;script&gt;..." escapado na serializacao</pre>
<h2>Estilo e classes: <code>style</code> e <code>classList</code></h2>
<p><code>elemento.style</code> expõe as propriedades CSS inline em camelCase (<code>backgroundColor</code>), útil para ajustes dinâmicos pontuais. Para estados visuais reutilizáveis, prefira <strong>classes</strong> definidas no CSS: <code>classList.add/remove/toggle/contains</code> gerencia o conjunto de classes sem apagar as demais — ao contrário de atribuir <code>className</code> inteiro, que destrói o que já existia. <code>toggle(classe, forcar)</code> aceita um segundo argumento booleano para ligar/desligar deterministamente, padrão perfeito para temas escuro/claro e menus que abrem e fecham.</p>
<pre>titulo.style.color = "blue";
titulo.style.fontSize = "32px";              // camelCase, nao font-size

titulo.classList.add("ativo");               // adiciona sem apagar outras
titulo.classList.remove("ativo");
titulo.classList.toggle("escuro");           // liga se ausente, desliga se presente
titulo.classList.toggle("escuro", true);     // FORCA ligado (idempotente)
titulo.classList.contains("escuro");         // false/true — consulta

titulo.dataset.id = "42";                    // data-id="42" no HTML
Number(titulo.dataset.id);                   // le de volta como numero</pre>
<h2>Criar e inserir elementos</h2>
<p><code>document.createElement(tag)</code> cria um nó <em>desanexado</em> — ele só aparece na tela quando anexado. <code>appendChild</code> é o método clássico; a família moderna (<code>append</code>, <code>prepend</code>, <code>before</code>, <code>after</code>, <code>replaceChildren</code>) aceita strings e vários nós de uma vez e lê melhor. Para montar listas grandes com dados do usuário, o padrão seguro é criar elementos e preencher com <code>textContent</code> (nada de concatenar HTML com input dentro). Inserir um por um em loop provoca <em>reflow</em> repetido — o navegador recalcula layout a cada inserção; agrupar num <code>DocumentFragment</code> ou construir tudo e anexar uma vez é a otimização clássica de quem se importa com performance.</p>
<pre>const lista = document.querySelector("ul");
const novo = document.createElement("li");
novo.textContent = "Item novo";              // seguro: texto, nao HTML
novo.classList.add("item");
lista.appendChild(novo);                     // metodo classico

// forma moderna: varios nos de uma vez, strings viram texto
const a = document.createElement("li"); a.textContent = "A";
const b = document.createElement("li"); b.textContent = "B";
lista.append(a, b, "texto solto vira no de texto");

const frag = document.createDocumentFragment(); // palco fora da tela
for (let i = 0; i &lt; 100; i++) {
  const li = document.createElement("li");
  li.textContent = \`item \${i + 1}\`;
  frag.appendChild(li);
}
lista.appendChild(frag); // 1 insercao real: 1 reflow, nao 100</pre>
<h2>Eventos e delegação: um ouvido para a lista inteira</h2>
<p><code>addEventListener(tipo, handler)</code> registra um ouvinte; o handler recebe o objeto do evento (<code>e.target</code>, <code>e.currentTarget</code>, métodos como <code>preventDefault()</code>). Eventos <strong>borbulham</strong>: um clique num <code>li</code> chega aos ouvintes do <code>li</code>, depois do <code>ul</code> pai, depois do <code>body</code>. A <strong>delegação</strong> explora isso: em vez de um ouvinte por item (e de ter que reanexar ouvintes a itens criados depois), você coloca <em>um</em> ouvinte no contêiner e pergunta "quem foi clicado?" com <code>e.target.closest(seletor)</code>. É menos memória, menos código e funciona com itens futuros — por isso frameworks inteiros são construídos sobre delegação.</p>
<pre>document.querySelector("button").addEventListener("click", (e) =&gt; {
  console.log("Clique!", e.target); // o elemento clicado de fato
});

// delegacao: UM listener para a lista toda (presente e futura)
lista.addEventListener("click", (e) =&gt; {
  const item = e.target.closest("li"); // sobe ate o li ancestral
  if (!item) return;                    // clicou no vaio entre itens
  item.classList.toggle("marcado");
  console.log(\`clicou: \${item.textContent}\`);
});

// formulario: preventDefault impede o reload da pagina
document.querySelector("form").addEventListener("submit", (e) =&gt; {
  e.preventDefault();
  const entrada = e.target.elements.busca.value; // le o campo pelo name
  console.log("buscar:", entrada);
});</pre>
<div class="tip">💡 Este app que você usa é feito exatamente com essa técnica: HTML + CSS + JS manipulado pelo DOM. Cada tela, clique e placar de XP que você encontra aqui é <code>querySelector</code> + <code>addEventListener</code> + <code>textContent</code> trabalhando em conjunto.</div>
<div class="tip">⚠ Nunca jogue input do usuário em <code>innerHTML</code>: é XSS na certa. Dados de fora entram sempre por <code>textContent</code> ou por elementos criados com <code>createElement</code>. Se precisar de HTML rico vindo de fora, sanitize com uma biblioteca (ex.: DOMPurify) antes — e mesmo assim, desconfie.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma lista <code>&lt;ul id="tarefas"&gt;</code> e um formulário simples. Ao enviar (com <code>preventDefault</code>), adicione um <code>li</code> usando <code>createElement</code> + <code>textContent</code> com o valor digitado — inclusive um valor contendo tags, para ver como elas aparecem como texto inofensivo.</li>
<li>Com delegação em um único ouvinte no <code>ul</code>, implemente: clique num item alterna a classe <code>concluida</code> (risco/visual). Adicione itens novos depois de ligar o ouvinte e prove que eles também respondem.</li>
<li>Monte 100 itens dentro de um <code>DocumentFragment</code> e anexe de uma vez; depois repita anexando direto no loop. Abra o painel Performance do navegador nas duas versões e compare o tempo de renderização.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>DOM é a árvore viva de objetos da página: <code>document</code> é a raiz e toda mutação reflete na tela na hora.</li>
<li><code>querySelector/All</code> usam seletores CSS completos; <code>NodeList</code> de <code>querySelectorAll</code> é estática, coleções <code>getElementsBy*</code> são vivas.</li>
<li><code>textContent</code> é texto puro e seguro; <code>innerHTML</code> interpreta marcação — input do usuário nunca vai para lá sem sanitização.</li>
<li><code>classList.toggle(classe, forcar)</code> alterna estados de forma idempotente; <code>dataset</code> expõe atributos <code>data-*</code> tipados.</li>
<li>Crie com <code>createElement</code>, agrupe em <code>DocumentFragment</code> para listas grandes e anexe uma única vez — menos reflows.</li>
<li>Eventos borbulham: delegação com um ouvinte no contêiner + <code>closest()</code> cobre itens presentes e futuros.</li>
</ul>`,
  'js-6': `<p><strong>Nesta aula, você vai aprender</strong> o coração assíncrono do JavaScript: por que operações lentas não podem travar a tela, como callbacks evoluíram para <strong>Promises</strong>, como <code>async/await</code> lê como código síncrono, e como paralelizar com <code>Promise.all</code> sem cair nas armadilhas de erro. Isso importa porque toda aplicação real depende de rede, disco e APIs — e a diferença entre um app responsivo e um que congela a cada clique é exatamente o modelo mental que esta aula constrói: o event loop.</p>
<h2>O problema: esperar sem travar (o garçom e a cozinha)</h2>
<p>Buscar dados de uma API demora dezenas ou centenas de milissegundos; ler um arquivo grande, nem se fala. Se o JS <em>esperasse parado</em> por esse resultado, a aba inteira congelaria: botões não responderiam, animações parariam, o usuário bateria no monitor. A solução é o <strong>event loop</strong>: o gargalo de execução síncrona termina, o sistema operacional/navegador cuida do I/O em segundo plano e, quando o resultado chega, o callback volta para uma fila e é executado na próxima volta do loop. Analogia de restaurante: o garçom (sua thread) anota o pedido e <em>solta a mesa</em>; a cozinha (runtime) prepara; o prato volta quando está pronto — o garçom não fica plantado diante do fogão. Se você bloqueia a thread com um loop pesado de 5 segundos, é como o garçom parando no meio do salão lendo um livro: ninguém mais é atendido.</p>
<h2>Callbacks e a pirâmide da perdição</h2>
<p>O jeito original de lidar com "quando terminar, faça isto" é passar uma função-callback. Para uma operação, funciona. Para três operações em sequência ("leia A, depois B com base em A, depois C"), os callbacks se aninham em escada — a <em>pyramid of doom</em> — com tratamento de erro replicado em cada nível e fluxo ilegível. A pirâmide não é só feia: é cognitivamente intratável a partir da quarta operação, e qualquer erro no meio vira estado inconsistente difícil de rastrear. Promises nascem para achatar exatamente essa escada.</p>
<pre>// callbacks aninhados: o jeito antigo, antes das Promises
lerArquivo("a.txt", (erro, dadosA) =&gt; {
  if (erro) return console.error(erro);
  lerArquivo("b.txt", (erro2, dadosB) =&gt; {      // indentacao cresce...
    if (erro2) return console.error(erro2);
    lerArquivo("c.txt", (erro3, dadosC) =&gt; {    // ...e cresce...
      // "pyramid of doom" 😱 — ilegivel, erro replicado, estado fragil
      console.log(dadosA, dadosB, dadosC);
    });
  });
});</pre>
<h2>Promises: um valor futuro com três estados</h2>
<p>Uma <em>Promise</em> é um objeto que representa um valor <strong>ainda não disponível</strong>. Ela tem três estados: <code>pending</code> (em andamento), <code>fulfilled</code> (resolvida com um valor) ou <code>rejected</code> (falhou com um erro) — e, uma vez resolvida, <strong>nunca muda de estado</strong>. Você reage com <code>.then(onFulfilled)</code>, captura falhas com <code>.catch()</code> e limpa com <code>.finally()</code>. Cada <code>.then</code> devolve uma <em>nova</em> Promise, então cadeias compõem: o valor que sai de um <code>then</code> alimenta o próximo, e um erro lançado em qualquer elo cai direto no <code>catch</code> ao fim da cadeia. É o modelo "ticket da cozinha": você recebe um número na hora do pedido e só recolhe o prato quando o ticket é chamado.</p>
<pre>const promessa = fetch("https://api.exemplo.com/dados");

promessa
  .then((resposta) =&gt; resposta.json())       // devolve nova Promise
  .then((dados) =&gt; console.log(dados))        // dados ja convertidos
  .catch((erro) =&gt; console.error("Falhou:", erro)) // qualquer falha cai aqui
  .finally(() =&gt; console.log("terminou, com ou sem erro"));

// criar uma Promise na mao (o construtor recebe executor):
const demorada = new Promise((resolve) =&gt; {
  setTimeout(() =&gt; resolve(\`pronto as \${new Date().toLocaleTimeString("pt-BR")}\`), 500);
});
demorada.then(console.log);</pre>
<h2><code>fetch</code> e a pegadinha do <code>response.ok</code></h2>
<p>O <code>fetch</code> devolve uma Promise que resolve quando os <em>headers</em> chegam — e rejeita <strong>apenas</strong> em falhas de rede (sem conexão, DNS quebrado, CORS). Um erro HTTP 500, 404 ou 401 <em>resolve normalmente</em>, com <code>resposta.ok === false</code> e <code>resposta.status</code> indicando o código. Ignorar isso é o bug assíncrono nº 1: seu <code>.then</code> roda feliz em cima de um erro do servidor, tentando transformar em JSON um corpo de erro em HTML. Profissional verifica <code>ok</code>, lê o corpo de erro quando existe e só então entrega os dados.</p>
<pre>async function buscarDados(url) {
  const resposta = await fetch(url);
  if (!resposta.ok) {
    throw new Error(\`HTTP \${resposta.status}: \${resposta.statusText}\`);
  }
  return resposta.json(); // so converte o que passou pela checagem
}</pre>
<h2><code>async/await</code>: a sintaxe que lê como código comum</h2>
<p><code>async</code> transforma uma função em produtora de Promises: tudo que ela retorna vira valor resolvido (e retornar uma Promise adota o estado dela). Dentro dela, <code>await</code> <strong>pausa apenas aquela função</strong> até a Promise liquidar, retomando com o valor — o event loop continua livre para atender cliques e timers enquanto isso. Erros (rejeições e <code>throw</code>) são capturados com <code>try/catch</code> comum. O resultado lê como código sequencial síncrono, com a semântica assíncrona escondida na palavra <code>await</code> — por isso toda API moderna de JS oferece a versão <code>async</code> ao lado da versão de callbacks.</p>
<pre>async function buscarDados() {
  try {
    const resposta = await fetch("https://api.exemplo.com/dados");
    if (!resposta.ok) throw new Error(\`status \${resposta.status}\`);
    const dados = await resposta.json(); // segunda pausa, mesmo estilo
    console.log(dados);
    return dados;
  } catch (erro) {
    console.error("Falhou:", erro); // rede, HTTP ou JSON quebrado
  }
}
buscarDados(); // dispara; a funcao roda ate o primeiro await e devolve Promise</pre>
<h2>Sequencial versus paralelo: <code>Promise.all</code></h2>
<p>Dois <code>await</code> em sequência significam <em>um depois do outro</em>: a segunda rede só começa quando a primeira termina, e o tempo total é a soma. Disparar as Promises <strong>antes</strong> de aguardar e juntá-las com <code>Promise.all([...])</code> roda tudo em paralelo — tempo total ≈ a operação mais lenta. O preço: <code>Promise.all</code> rejeita no <em>primeiro</em> erro (fail-fast), então ele serve para cargas em que ou tudo importa ou nada importa. Os irmãos <code>allSettled</code> (espera todas, com status individual), <code>race</code> (primeira a liquidar) e <code>any</code> (primeira a cumprir) ganham tratamento completo na aula de padrões assíncronos avançados.</p>
<pre>// SEQUENCIAL: 300ms + 300ms = ~600ms (espera um, pede o outro)
async function sequencial() {
  const users = await fetch("/users").then((r) =&gt; r.json());
  const posts = await fetch("/posts").then((r) =&gt; r.json());
  return [users, posts];
}

// PARALELO: dispara os dois, espera o mais lento (~300ms)
async function paralelo() {
  const [users, posts] = await Promise.all([
    fetch("/users").then((r) =&gt; r.json()),
    fetch("/posts").then((r) =&gt; r.json()),
  ]);
  return [users, posts];
}

// top-level await (modulos): await fora de funcao async, no topo do arquivo
const config = await fetch("/config.json").then((r) =&gt; r.json());</pre>
<h2>Timeout e cancelamento (introdução)</h2>
<p>Uma requisição sem timeout pode ficar pendurada para sempre esperando um servidor morto — e reter a interface junto. O padrão moderno combina <code>AbortController</code> com <code>AbortSignal.timeout(ms)</code> (ES2023): você obtém um sinal que aborta sozinho após X milissegundos, e o <code>fetch</code> rejeita com um erro de aborto que você distingue dos demais. Na aula js-12, montaremos a versão completa de produção (timeout + retry com backoff + cancelamento em cleanup).</p>
<pre>async function buscarComTimeout(url, ms = 8000) {
  const sinal = AbortSignal.timeout(ms); // aborta sozinho apos ms
  const resposta = await fetch(url, { signal: sinal });
  if (!resposta.ok) throw new Error(\`HTTP \${resposta.status}\`);
  return resposta.json();
}</pre>
<div class="tip">💡 <code>await</code> só pode ser usado dentro de função <code>async</code> (ou em módulos, no nível mais alto). Sempre trate erros com <code>try/catch</code> — e lembre que <code>fetch</code> <strong>não</strong> rejeita em HTTP 404/500: cheque <code>resposta.ok</code> antes de ler o corpo.</div>
<div class="tip">⚠ <code>await</code> em loop sequencial ("busque um, espere, busque o próximo") é o vício de performance mais comum do JS assíncrono. Se as operações são independentes, dispare todas e una com <code>Promise.all</code>: o tempo cai de soma para máximo, sem nenhuma linha a mais.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva a pirâmide de callbacks do início desta aula usando <code>async/await</code> com <code>try/catch</code>, lendo três arquivos em sequência e imprimindo um resumo com template string.</li>
<li>Crie <code>buscarDados(url)</code> que cheque <code>resposta.ok</code>, lance erro com o status em caso de falha HTTP e devolva o JSON — depois teste chamando uma URL inexistente e confirme que o erro cai no <code>catch</code>, não no caminho feliz.</li>
<li>Meça no console (<code>performance.now()</code> antes/depois) o tempo de duas buscas sequenciais versus o mesmo par com <code>Promise.all</code>, usando URLs que atrasam (pode simular com <code>setTimeout</code> encapsulado em Promise).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>I/O nunca bloqueia a thread: o event loop suspende a função e retoma com o resultado quando ele chega.</li>
<li>Callbacks aninhados formam a pirâmide da perdição; Promises achatam o fluxo em cadeias <code>then/catch/finally</code>.</li>
<li>Promise tem três estados e liquida uma única vez; cada <code>then</code> devolve uma nova Promise que compõe a cadeia.</li>
<li><code>fetch</code> rejeita só em falha de rede — HTTP 4xx/5xx resolve com <code>ok === false</code>; cheque antes de ler o corpo.</li>
<li><code>async/await</code> pausa só a função atual e lê como código sequencial; erros viram exceções capturáveis.</li>
<li>Independências rodam em paralelo com <code>Promise.all</code> (fail-fast); sequencial é para dependências reais — e todo <code>fetch</code> merece um timeout.</li>
</ul>`,
  'js-7': `<p><strong>Nesta aula, você vai aprender</strong> a tirar o JavaScript do navegador e rodá-lo como programa completo: o que o <strong>Node.js</strong> acrescenta sobre o motor V8, os dois sistemas de módulos (CommonJS e ES Modules), o ecossistema <strong>npm</strong> e o arquivo <code>package.json</code>, e a leitura/escrita de arquivos com <code>fs</code>. Isso importa porque a mesma linguagem que anima um botão também serve API, compila este aplicativo Electron e automatiza pipelines inteiros de uma empresa. Saber alternar entre navegador e servidor sem trocar de língua é um multiplicador de carreira raro.</p>
<h2>JavaScript fora do navegador: o que o Node muda</h2>
<p>O Node.js pega o motor V8 (o mesmo do Chrome) e adiciona o que um navegador não tem: <strong>acesso ao sistema</strong> — arquivos, rede, processos, variáveis de ambiente — mais o <em>libuv</em>, a biblioteca C que implementa o event loop com pool de threads para I/O. Não há <code>document</code>, não há <code>window</code>: há <code>process</code> (argumentos, ambiente, saída), <code>fs</code>, <code>path</code>, <code>http</code> e centenas de módulos embutidos. Com isso você constrói APIs HTTP, ferramentas de linha de comando (CLIs), bots, scripts de automação e apps desktop via Electron — que é, literalmente, um navegador Chromium com Node embutido anunciando as APIs um para o outro.</p>
<pre>// Node NAO tem document; tem process e modulos embutidos:
process.argv;        // ["node", "script.js", ...args do usuario]
process.env.PORT;    // variavel de ambiente (configs fora do codigo!)
process.version;     // "v22.x.x" — confira no seu terminal

import { version } from "node:process"; // prefixo node: = modulo embutido (moderno)
const caminho = await import("node:path"); // tambem dinamico, se preferir</pre>
<h2>Dois sistemas de módulos: CommonJS e ES Modules</h2>
<p>JavaScript nasceu sem módulos; o mundo Node criou o <strong>CommonJS (CJS)</strong> — <code>require()</code> e <code>module.exports</code>, síncrono e dinâmico. O ECMAScript padronizou os <strong>ES Modules (ESM)</strong> — <code>import/export</code> estáticos, analisáveis antes da execução, amigáveis a <em>tree-shaking</em> e assíncronos em carregamento. Projeto novo em 2026: <strong>ESM sempre</strong>, ativado com <code>"type": "module"</code> no <code>package.json</code>. CJS continua onipresente em código legado e em pacotes antigos; interop nos dois sentidos é possível (<code>createRequire</code> dentro de ESM, <code>import()</code> dinâmico a partir de CJS para carregar um módulo ESM sob demanda).</p>
<pre>// CommonJS (padrao classico, legado mas vivo):
const fs = require("fs");
module.exports = { minhaFuncao };

// ES Modules (moderno, padrao para projetos novos):
import fs from "fs";
export const minhaFuncao = () =&gt; "ola";

export default class Servico { /* ... */ }
// import:
// import Servico, { minhaFuncao } from "./servico.js"; // default + nomeados
// import * as tudo from "./servico.js";                 // namespace inteiro</pre>
<h2>npm: o maior registro de software do planeta</h2>
<p>O <strong>npm</strong> é ao mesmo tempo o gerenciador de pacotes padrão do Node e o registry público com mais de dois milhões de pacotes. <code>npm init</code> cria o <code>package.json</code>; <code>npm install &lt;pacote&gt;</code> baixa a biblioteca declarada como <em>dependência</em> e trava a versão exata no <code>package-lock.json</code>; <code>npm install -D &lt;pacote&gt;</code> marca como <em>devDependency</em> (só build/teste, fora da produção); <code>npm run &lt;script&gt;</code> executa os atalhos definidos em <code>"scripts"</code>. Detalhes que separam o uso ingênuo do profissional: nunca edite <code>node_modules</code> à mão (é regenerado), commite sempre o lockfile (build reproduzível é requisito de CI), e em CI use <code>npm ci</code> — instala <em>exatamente</em> o que o lockfile diz, sem resolver nada novo. <code>npx &lt;pacote&gt;</code> roda um binário sem instalá-lo globalmente.</p>
<pre>// fluxo fundamental de qualquer projeto Node:
npm init            // cria o package.json (interativo)
// npm init -y       // versao rapida, com padroes

npm install axios         // dependencia de PRODUCAO
npm install -D electron   // dependencia de DESENVOLVIMENTO
npm run build             // executa o script "build" do package.json
npm ci                    // CI: instala EXATO do lockfile (nunca npm install em CI)
npx tsc --version         // roda binario sem instalar globalmente</pre>
<h2><code>package.json</code>: o contrato do projeto</h2>
<p>O <code>package.json</code> é a <strong>declaração de identidade e dependências</strong> do projeto: nome, versão, ponto de entrada, scripts, dependências separadas por finalidade e — o campo que muda tudo — <code>"type": "module"</code> para ligar ESM. As versões usam <strong>semver</strong> (<code>MAIOR.MENOR.PATCH</code>): o prefixo <code>^</code> aceita atualizações compatíveis de menor/patch, o <code>~</code> só de patch; a versão <em>exata</em> é garantida pelo lockfile, não pelo <code>package.json</code>. Scripts são a interface uniformizada de qualquer equipe: <code>start</code>, <code>dev</code>, <code>test</code>, <code>build</code>, <code>lint</code> significam a mesma coisa em dez mil repos diferentes.</p>
<pre>{
  "name": "meu-projeto",
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": "&gt;=20" },
  "scripts": {
    "start": "node index.js",
    "dev": "node --watch index.js",
    "test": "node --test",
    "build": "node scripts/build.js"
  },
  "dependencies": {
    "axios": "^1.6.0"
  },
  "devDependencies": {
    "electron": "^30.0.0"
  }
}</pre>
<h2>Lendo e escrevendo arquivos: <code>fs</code> síncrono e assíncrono</h2>
<p>O módulo <code>fs</code> oferece cada operação em quatro costumes: síncrona (<code>readFileSync</code>, bloqueia a thread), por callback, por Promise (<code>fs/promises</code>) e por <em>stream</em> (para arquivos maiores que a memória). Em código de servidor, a versão por Promise é a padrão: não bloqueia o event loop e casa com <code>async/await</code>. A versão síncrona tem lugar legítimo em scripts de build e carregamento de configuração na inicialização — bloquear por milissegundos na largada troca simplicidade por custo zero em runtime. Para arquivos grandes, streams processam em pedaços (<code>createReadStream</code> + <code>pipeline</code>) sem encher a RAM.</p>
<pre>// sincronono: trava a thread — ok p/ scripts e bootstrap, nao p/ servidor cheio
import { readFileSync, writeFileSync } from "node:fs";
const dados = readFileSync("arquivo.txt", "utf8");
writeFileSync("saida.txt", \`conteudo: \${dados.length} caracteres\`);

// assincrono com Promises: padrao de producao (nao bloqueia)
import { readFile } from "node:fs/promises";
async function lerResumo(caminho) {
  try {
    const texto = await readFile(caminho, "utf8");
    return \`lido: \${texto.slice(0, 40)}...\`;
  } catch (erro) {
    throw new Error(\`falha ao ler \${caminho}: \${erro.code}\`);
  }
}</pre>
<h2>Caminhos e argumentos de CLI</h2>
<p>Dois utilitários completam o kit inicial do Node: <code>node:path</code> monta caminhos corretos entre sistemas (não concatene strings com barra — Windows e POSIX discordam), e <code>process.argv</code> entrega os argumentos que o usuário digitou. Em ESM não existe <code>__dirname</code> global pronto: derive-o de <code>import.meta.url</code> com <code>fileURLToPath</code>. CLI séria também valida argumentos e define código de saída (<code>process.exitCode</code>): código 0 significa sucesso para scripts encadeados e CI.</p>
<pre>import path from "node:path";
import { fileURLToPath } from "node:url";

const dirAtual = path.dirname(fileURLToPath(import.meta.url));
const alvo = path.join(dirAtual, "dados", "entrada.json"); // separador certo por SO

const [,, nome = "mundo", ...resto] = process.argv; // node cli.js Ana extra1 extra2
console.log(\`Ola, \${nome}! argumentos extras: \${resto.length}\`);
if (!process.argv[2]) process.exitCode = 1; // CI/shells leem o codigo de saida</pre>
<div class="tip">💡 Este app Millionário Academy usa exatamente esse fluxo: Node + npm + Electron para virar um executável. O <code>package.json</code> dele declara o Electron como devDependency, define scripts de build e trava versões no lockfile — o mesmo roteiro que você acabou de aprender.</div>
<div class="tip">⚠ Nunca versione a pasta <code>node_modules</code> (gigante e regenerável) — coloque-a no <code>.gitignore</code> e commite o <code>package-lock.json</code>. E nunca use <code>fs.readFileSync</code> no caminho quente de um servidor: bloquear a thread bloqueia <em>todas</em> as requisições atrás dela.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Inicialize um projeto com <code>npm init -y</code>, ative <code>"type": "module"</code>, crie <code>index.js</code> em ESM que leia um arquivo com <code>fs/promises</code> e escreva um resumo. Rode com <code>npm start</code> e depois com <code>node --watch</code>.</li>
<li>Adicione um script <code>"saudar"</code> ao <code>package.json</code> que recebe o nome via <code>process.argv</code> e imprime a saudação com template string; teste com e sem o argumento (defina código de saída 1 quando faltar).</li>
<li>Instale um pacote pequeno como devDependency, importe-o em ESM, e mostre no <code>package.json</code> final onde ele foi parar — explicando a diferença entre <code>dependencies</code>, <code>devDependencies</code> e o papel do lockfile.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Node = V8 + acesso ao sistema + libuv: APIs, CLIs, bots e apps Electron na mesma linguagem do navegador.</li>
<li>ESM (<code>import/export</code>) é o padrão de projeto novo; CJS (<code>require/module.exports</code>) é o legado que você precisa ler e interoperar.</li>
<li>npm instala dependências, separa produção de desenvolvimento, trava o exato no lockfile e roda binários com <code>npx</code>.</li>
<li><code>package.json</code> é o contrato: <code>type</code>, <code>engines</code>, <code>scripts</code> uniformes e semver <code>^/~</code> arredondando a intenção de versão.</li>
<li><code>fs/promises</code> é o padrão de servidor; síncrono só em bootstrap/scripts. Arquivos grandes pedem streams.</li>
<li><code>node:path</code> monta caminhos multiplataforma; <code>process.argv</code>/<code>exitCode</code> são a interface das CLIs com o shell.</li>
</ul>`,
  'js-8': `<p><strong>Nesta aula, você vai aprender</strong> a arquitetura invisível do JavaScript: escopo <strong>léxico</strong> e sua cadeia, a zona morta temporal (TDZ), o içamento real de cada declaração, e closures como mecanismo de estado privado, cache e contexto assíncrono — incluindo os dois bugs clássicos que todo júnior comete. Isso importa porque escopo e closure explicam <em>o restante da linguagem inteira</em>: módulos, fábricas de funções, handlers com estado e até a reatividade de frameworks são closures trabalhando nos bastidores. Este é o capítulo que transforma "funciona, não sei por quê" em "funciona, sei exatamente por quê".</p>
<h2>Escopo léxico: decidido onde o código foi escrito</h2>
<p>Em JavaScript, o escopo é <strong>léxico</strong> (também chamado de estático): ele é determinado pela <em>posição do texto</em> no arquivo, não pelo caminho de execução. Uma função enxerga as variáveis do lugar onde foi <strong>definida</strong>, nunca do lugar de onde foi chamada. A cadeia de escopo desce de fora para dentro: <strong>global → módulo → função → bloco</strong>. Cada nível pode ler os de fora, mas jamais os de dentro — o escopo interno acessa o externo, nunca o inverso. Analogia de prédio: o seu apartamento (bloco) enxerga o corredor do andar (função) e o saguão (global), mas o zelador do saguão não enxerga dentro do seu apartamento. Erro de <code>ReferenceError</code> por variável inexistente significa, quase sempre, que você chamou a função esperando escopo dinâmico de outra linguagem — ilusão que JS nunca teve.</p>
<pre>// escopo lexico: a funcao enxerga onde NASCEU, nao quem chamou
const global = "sagao";
function externa() {
  const doAndar = "corredor";
  function interna() {
    return \`ve \${global} + \${doAndar}\`; // le niveis acima ✓
  }
  return interna;
}
const fn = externa();
fn(); // funciona fora de externa(): a interna CARREGA o corredor

function enganosa() {
  const segredo = "so aqui dentro";
  // return segredo; // a externa le, mas o mundo nao:
}
console.log(typeof segredo); // ReferenceError se acessado fora (nao definimos)</pre>
<h2><code>var</code>, <code>let</code>, <code>const</code> e a TDZ</h2>
<p>As três declarações diferem em <strong>escopo</strong> e em <strong>tempo</strong>. <code>var</code> é <em>function-scoped</em> e içado como <code>undefined</code>: a declaração sobe, o valor, não — acessar antes da atribuição devolve <code>undefined</code> silenciosamente, escondendo o erro. <code>let</code> e <code>const</code> são <em>block-scoped</em> e também içados, mas ficam na <strong>TDZ (temporal dead zone)</strong> entre o início do bloco e a execução da declaração: qualquer acesso nesse intervalo lança <code>ReferenceError</code> — um erro <em>alto e claro</em>, exatamente o que você quer de um sistema de tipos de falha. A TDZ não é burocracia: ela transforma "variável misteriosamente <code>undefined</code>" em "você usou antes de declarar, linha X".</p>
<pre>// var: function-scoped, içada como undefined (o comportamento legado)
console.log(antes); // undefined — nao erra, so confunde
var antes = 10;
if (true) { var vazou = "sai do bloco!"; }
console.log(vazou); // "sai do bloco!" — var ignora blocos

// let/const: block-scoped + TDZ
{
  // console.log(x); // ReferenceError: Cannot access 'x' before initialization
  let x = 5;
  const y = 6;
  console.log(x + y); // 11
}
// console.log(x); // ReferenceError: x is not defined (fora do bloco)</pre>
<h2>Closure: a função que leva a maleta</h2>
<p>Closure é a função <em>mais</em> o seu ambiente léxico de origem, empacotados juntos. Quando uma função interna é retornada, o motor mantém vivos os bindings do escopo pai enquanto houver referência à interna — a "maleta" viaja com ela. Detalhe decisivo: a closure captura a <strong>variável</strong> (a referência ao binding), não um retrato do valor no instante da definição. Por isso duas chamadas à mesma closure enxergam a evolução de <code>n</code>, e por isso o bug do loop com <code>var</code> imprime o valor final três vezes: havia <em>um só binding</em> compartilhado. Com <code>let</code> no loop, cada iteração ganha um binding novo — bug corrigido pela semântica, não por gambiarra.</p>
<pre>function contador() {
  let n = 0;                    // variavel PRIVADA (ninguem acessa fora)
  return () =&gt; ++n;             // closure sobre n
}
const c = contador();
c(); c(); // 2 — n vive DENTRO do closure, persiste entre chamadas
const d = contador();
d(); // 1 — cada contador() cria um ambiente independente

// JavaScript NAO copia as variaveis capturadas: referencia o ambiente.
// Por isso a closure enxerga atribuicoes posteriores:
function fabrica() {
  let estado = "inicial";
  const ler = () =&gt; \`estado=\${estado}\`;
  const mudar = (v) =&gt; { estado = v; };
  return { ler, mudar };
}
const f = fabrica();
f.mudar("final");
f.ler(); // "estado=final" — mesma maleta, valor atualizado</pre>
<h2>Usos reais de closure</h2>
<p>Closure é o mecanismo por trás de (quase) tudo que parece mágico em JS: <strong>privacidade</strong> (estado que só a API pública toca — o padrão clássico de módulos, antes dos campos <code>#privado</code>), <strong>memoização</strong> (cache no escopo da fábrica), <strong>currying e parciais</strong> (fixar argumentos), <strong>handlers com estado por elemento</strong> (cada botão lembra seu índice) e <strong>contexto em callbacks assíncronos</strong> (a função volta depois e ainda enxerga o ambiente do registro).</p>
<ul>
<li><strong>Módulos/privacidade:</strong> exportar só a API; variáveis internas ficam inalcançáveis (padrão pré-<code>#</code>).</li>
<li><strong>Callback assíncrono:</strong> lembra do contexto no momento do evento, não no da execução.</li>
<li><strong>Memoização:</strong> a função decorada guarda resultados num <code>Map</code> do seu escopo.</li>
<li><strong>Parciais/currying:</strong> <code>const add5 = add.bind(null, 5)</code> ou closure equivalente.</li>
<li><strong>Event handlers com estado:</strong> contador de cliques por botão sem variáveis globais.</li>
</ul>
<pre>// memoize: cache privado via closure + Map
function memoize(fn) {
  const cache = new Map();
  return (...args) =&gt; {
    const chave = JSON.stringify(args);
    if (!cache.has(chave)) cache.set(chave, fn(...args));
    return cache.get(chave);
  };
}
// fib recursivo memoizado: cada n calculado uma unica vez
let execucoes = 0;
const fib = memoize((n) =&gt; {
  execucoes++;
  if (n &lt; 2) return n;
  return fib(n - 1) + fib(n - 2); // a propria decorada: usa o cache
});
fib(20); // 6765 — sem memoize, fib(20) ingenuo ja chamaria milhares de vezes

// parcial com estado: um contador por elemento
function contadorDeCliques(id) {
  let total = 0;
  return () =&gt; { total++; console.log(\`botao \${id}: \${total} cliques\`); };
}</pre>
<h2>Os dois bugs clássicos de closure</h2>
<p><strong>Bug 1 — o loop com <code>var</code>:</strong> três timers disparam depois que o loop terminou; todos leem o mesmo binding final e imprimem <code>3 3 3</code>. A cura é trocar <code>var</code> por <code>let</code> (binding por iteração) — ou, historicamente, envolver em IIFE para forçar um binding por volta. <strong>Bug 2 — o <code>this</code> no callback:</strong> uma função comum passada ao <code>setTimeout</code> perde o objeto dono porque é chamada pelo motor, não pelo objeto; a cura moderna é a arrow (que herda o <code>this</code> léxico) ou <code>.bind(this)</code>. Ambos os bugs têm a mesma raiz: confundir <em>quando o binding nasce</em> e <em>quem amarra o <code>this</code></em>.</p>
<pre>// BUG 1 classico (com var):
for (var i = 0; i &lt; 3; i++) setTimeout(() =&gt; console.log(i));
// imprime 3 3 3 — UM binding so, lido depois do loop

// CURA com let: um binding NOVO por iteracao
for (let j = 0; j &lt; 3; j++) setTimeout(() =&gt; console.log(j));
// imprime 0 1 2 — cada closure captura sua copia do binding

// BUG 2 classico (this em callback):
const obj = {
  metodo() {
    setTimeout(function () { console.log(this); }, 100);
    // function comum: this = undefined (strict) — perdeu o obj!
    setTimeout(() =&gt; console.log(this), 100); // arrow: this lexico = obj ✓
  },
};
obj.metodo();</pre>
<h2>Hoisting real: o que sobe, e quando</h2>
<p><em>Hoisting</em> (içamento) é o motor separando a fase de <strong>declaração</strong> da de <strong>execução</strong>: antes de rodar uma função, ele registra suas declarações. Declarações de função sobem <em>inteiras</em> (nome + corpo) — chamáveis antes da linha. <code>var</code> sobe só o nome, inicializado em <code>undefined</code>. <code>let</code>, <code>const</code> e <code>class</code> sobem o nome, mas o deixam na TDZ até a declaração executar. Consequência prática: "poderia usar antes" ≠ "deve usar antes". Código profissional declara antes de usar, na ordem da leitura, e trata hoisting como rede de segurança de legibilidade — não como licença para bagunça.</p>
<pre>// declaracao de funcao: içada INTEIRA (utilizavel antes)
console.log(ola()); // "oi" — funciona
function ola() { return "oi"; }

// expressao com const: TDZ ate a atribuicao
// console.log(dobro(2)); // ReferenceError
const dobro = (n) =&gt; n * 2;

// classes tambem vivem em TDZ:
// const c = new Coisa(); // ReferenceError antes de class Coisa {}

console.log(typeof algo); // "undefined" se var; ReferenceError se let/const na TDZ
var algo = 1;</pre>
<div class="tip">💡 Exercício que fixa para sempre: implemente <code>once(fn)</code> (executa uma vez só, cacheia o resultado) e <code>memoize(fn)</code> com closure. São dez linhas cada — e os dois padrões mais perguntados em entrevista de júnior/pleno em JS.</div>
<div class="tip">⚠ O bug do loop com <code>var</code> (<code>3 3 3</code>) não é excentricidade: é a semântica. Sempre declare variáveis de loop com <code>let</code>. E em callbacks, lembre que <code>function</code> comum perde o <code>this</code> do objeto — arrow ou <code>bind</code> são as curas, não rezar.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reproduza o bug <code>3 3 3</code> com <code>var</code>, corrija trocando por <code>let</code> e explique em um comentário por que a troca resolve (binding por iteração versus binding único).</li>
<li>Implemente <code>once(fn)</code> e <code>memoize(fn)</code> com closure; teste <code>memoize</code> sobre uma função com contador de execuções e prove que chamadas repetidas não reexecutam.</li>
<li>Crie um objeto-fábrica que devolve <code>incrementar</code> e <code>ler</code> compartilhando o mesmo estado privado via closure — e prove que não existe acesso externo à variável interna.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Escopo é léxico: a função enxerga onde <em>nasceu</em>, não quem a chamou; cadeia global→módulo→função→bloco, sempre de dentro para fora.</li>
<li><code>var</code> é function-scoped e içado como <code>undefined</code>; <code>let/const</code> são block-scoped e vivem na TDZ até a declaração — erro alto é feature.</li>
<li>Closure captura a <em>variável</em> (binding vivo), não o valor: estado persiste, evolui e é independente por invocação da fábrica.</li>
<li>Privacidade, memoização, parciais e contexto assíncrono são todos a mesma maleta de ambiente viajando com a função.</li>
<li>Loop com <code>var</code> imprime <code>3 3 3</code>; <code>let</code> cria binding por iteração. <code>this</code> em callback exige arrow ou <code>bind</code>.</li>
<li>Hoisting sobe declarações de função inteiras, <code>var</code> como <code>undefined</code> e deixa <code>let/const/class</code> na TDZ — declare antes de usar.</li>
</ul>`,
  'js-9': `<p><strong>Nesta aula, você vai aprender</strong> o modelo de objetos <em>real</em> do JavaScript: a cadeia de protótipos, como <code>class</code> é açúcar sintático sobre ela, campos privados com <code>#</code>, herança com <code>extends/super</code> e as quatro regras que determinam o <code>this</code>. Isso importa porque OOP em JS é a matéria onde mais circula informação errada: quem acredita que "JS tem classes como Java" desenha arquiteturas erradas, quebra <code>this</code> em callbacks e não entende por que um método sumiu do objeto. A verdade é mais simples e mais elegante — e está a uma cadeia de protótipos de distância.</p>
<h2>O modelo de protótipos: toda coisa tem um pai</h2>
<p>Em JavaScript, objetos não são instâncias de moldes separadas: cada objeto possui uma referência interna <code>[[Prototype]]</code> para outro objeto — seu "pai" prototípico. Um objeto literal nasce apontando para <code>Object.prototype</code>, que aponta para <code>null</code> (o fim da cadeia). Quando você acessa <code>obj.metodo</code> e o objeto não tem essa chave própria, o motor <strong>sobe a cadeia</strong> procurando: no pai, no avô, até achar ou bater em <code>null</code>. Herança em JS é, literalmente, essa subida de escadas. A analogia é a da família com herança de traços: o filho tem olhos próprios, mas se não declarar a cor, olha para a mãe; se a mãe também não tiver, olha para a avó. Nada é copiado — é uma <em>busca viva</em> em tempo de acesso, o que torna protótipos dinâmicos: adicionar um método ao pai depois muda os filhos já criados.</p>
<pre>// a cadeia inteira, revelada:
const literal = {};                          // [[Prototype]] = Object.prototype
Object.getPrototypeOf(literal) === Object.prototype; // true
Object.getPrototypeOf(Object.prototype);     // null — o fim da escada

const pai = { saudacao() { return "oi do pai"; } };
const filho = Object.create(pai);            // cria objeto SEM classe alguma
filho.saudacao();                            // "oi do pai" — veio da cadeia
filho.saudacao = () =&gt; "oi do filho";        // sombra: a propria vence a herdada
Object.hasOwn(filho, "saudacao");            // true (ES2022; antes: hasOwnProperty)</pre>
<h2><code>class</code> é açúcar sobre protótipos (e está tudo bem)</h2>
<p>A sintaxe <code>class</code> do ES6 não introduziu um segundo sistema de herança ao lado dos protótipos: ela <strong>cria e conecta protótipos</strong> com uma grafia familiar a quem vem de Java ou C#. <code>class Animal {}</code> cria uma função construtora cujo <code>.prototype</code> é o objeto que será o pai das instâncias; <code>new Animal()</code> cria um objeto novo apontando para esse <code>Animal.prototype</code>. Métodos declarados na classe vivem no protótipo (compartilhados, não copiados por instância — economia de memória que a herança clássica desperdiça). Entender isso não é pedantismo acadêmico: explica por que <code>instanceof</code> funciona como funciona, por que métodos "somem" de uma serialização JSON, e por que você pode estender um protótipo existente em tempo de execução (poder que deve ser usado com extrema parcimônia — poluir <code>Object.prototype</code> é sabotagem clássica de segurança).</p>
<pre>class Animal {
  constructor(nome) { this.nome = nome; }   // chave PROPRIA da instancia
  falar() { return \`\${this.nome} fez um som\`; } // vive em Animal.prototype
}
const rex = new Animal("Rex");
rex.falar();                                // busca: instancia → Animal.prototype
Animal.prototype === Object.getPrototypeOf(rex); // true
rex instanceof Animal;                      // true: esta na cadeia?
Object.getPrototypeOf(Animal.prototype) === Object.prototype; // true

// dinamico: mexer no pai muda os filhos existentes (use com medo!)
Animal.prototype.brincar = function () { return \`\${this.nome} brincando\`; };
rex.brincar();                              // funciona mesmo apos a criacao</pre>
<h2>As ferramentas que revelam a cadeia</h2>
<p>Quatro operações expõem o modelo sem mistério: <code>Object.getPrototypeOf(obj)</code> devolve o pai imediato; <code>obj instanceof Construtor</code> pergunta se o construtor aparece em algum lugar da cadeia (é uma busca, não uma etiqueta fixa); <code>Object.create(proto)</code> cria um objeto com o pai que você escolher, sem classe nem construtor; <code>"chave" in obj</code> testa existência própria <em>ou herdada</em>, enquanto <code>Object.hasOwn(obj, "chave")</code> testa só o próprio. Dominar essas quatro converte qualquer comportamento "estranho" de objetos em pergunta respondível no console em dez segundos.</p>
<pre>const base = { tipo: "base", versao: 1 };
const derivado = Object.create(base);       // pai = base, sem construtor
derivado.tipo = "derivado";                  // sombra a propriedade do pai

"versao" in derivado;                        // true (herdada conta!)
Object.hasOwn(derivado, "versao");           // false — so existe no pai
derivado instanceof Object;                  // true (Object.prototype esta na cadeia)
base instanceof Object;                      // true tambem

// Object.create e o coracao dos sistemas de delegacao:
const contaProto = {
  saldo: 0,
  depositar(v) { this.saldo += v; },
};
const minhaConta = Object.create(contaProto); // delega saldo/método ao pai
minhaConta.depositar(100);
minhaConta.saldo;                            // 100 (propriedade propria criada)</pre>
<h2>Classes modernas: privados reais com <code>#</code></h2>
<p>O ES2022 trouxe <strong>campos privados de verdade</strong>: nomes com <code>#</code> são inacessíveis fora da classe — não é convenção de sublinhado, é garantia da linguagem, imposta em runtime. Métodos privados (<code>#validar</code>) e campos estáticos seguem a mesma regra. Acesso público controlado faz-se com <code>getters</code>/<code>setters</code>: o <code>get saldo()</code> expõe leitura sem escrita direta. Herança usa <code>extends</code> e exige <code>super(...)</code> no construtor da derivada <em>antes</em> de tocar em <code>this</code> — a base precisa inicializar primeiro. Detalhe de entrevista: <code>private</code> do TypeScript é só compilação (some no JS emitido); o <code>#</code> é runtime de verdade.</p>
<pre>class ContaBancaria {
  #saldo = 0;                    // campo privado REAL (#): invisivel de fora
  static banco = "Meu Banco";    // estatico: pertence a classe, nao a instancia
  static totalDeContas = 0;

  #validar(v) { return typeof v === "number" &amp;&amp; v &gt; 0; } // metodo privado
  constructor(titular, saldoInicial = 0) {
    this.titular = titular;
    if (this.#validar(saldoInicial)) this.#saldo = saldoInicial;
    ContaBancaria.totalDeContas++; // estatico acessado pela classe
  }
  depositar(v) { if (this.#validar(v)) this.#saldo += v; }
  get saldo() { return this.#saldo; }        // leitura sem setter = somente leitura
  resumo() { return \`\${this.titular} em \${ContaBancaria.banco}: R$ \${this.#saldo}\`; }
}

class ContaPoupanca extends ContaBancaria {
  constructor(titular, saldo, juros) {
    super(titular, saldo);       // OBRIGATORIO antes de usar this
    this.juros = juros;
  }
  renderJuros() { this.depositar(this.saldo * this.juros); }
}
const conta = new ContaBancaria("Ana", 500);
conta.saldo;      // 500 — via getter
conta.#saldo;     // SyntaxError fora da classe: privado de verdade</pre>
<h2>As quatro regras do <code>this</code></h2>
<p>O <code>this</code> de uma função comum é decidido <strong>na chamada</strong>, nunca na definição — eis a fonte de 80% dos bugs de "undefined" em métodos destacados. As quatro amarrações, em ordem de prioridade: (1) <code>new</code> explícito vence tudo — <code>this</code> é o objeto novo; (2) método chamado como <code>obj.metodo()</code> — <code>this</code> é o objeto à esquerda do ponto; (3) <code>this</code> definido à força com <code>bind/call/apply</code>; (4) chamada solta <code>fn()</code> — em modo estrito, <code>undefined</code>; no modo relaxado legado, o objeto global. A arrow function foge às quatro: ela <strong>não tem <code>this</code> próprio</strong> e herda léxico-mentalmente o do escopo de definição — por isso arrow serve para callbacks dentro de métodos, mas <em>nunca</em> como método de objeto que precise do dono.</p>
<pre>const carrinho = {
  dono: "Ana",
  total: 0,
  adicionar(v) { this.total += v; return \`\${this.dono}: \${this.total}\`; },
  adicionarFn: function (v) { this.total += v; }, // metodo classico: this = dono
};
carrinho.adicionar(50);            // "Ana: 50" — regra 2 (chamada de metodo)
const destacado = carrinho.adicionar; // destacou da instancia...
// destacado(10);                  // strict: TypeError (this undefined) — regra 4

const comBind = carrinho.adicionar.bind(carrinho); // regra 3: amarra na forca
comBind(20);                       // "Ana: 70" — this preso ao carrinho

const obj = {
  nome: "Bia",
  // metodo() { return () =&gt; this.nome; }, // arrow como metodo: this HERDADO (global!) ✗
  metodoClassico() {
    return () =&gt; this.nome; // arrow interna herda o this do metodo ✓
  },
};
obj.metodoClassico()(); // "Bia"</pre>
<h2>Composição vence herança (o dogma moderno)</h2>
<p>Herança profunda é o acoplamento mais rígido que existe: a derivada herda <em>tudo</em>, inclusive o que não devia, e mudar a base quebra lênse embaixo. O ecossistema moderno — React com hooks, módulos utilitários, funções puras — trocou herança por <strong>composição</strong>: comportamentos são funções pequenas e independentes que você <em>combina</em>, não classes-base que você estende. Mixins prototípicos (<code>Object.assign</code> de trechos de comportamento) são a forma JS clássica dessa ideia. Regra prática: use <code>class</code> + herança quando houver "é-um" genuíno e estável (ContaPoupanca é uma ContaBancaria); para todo o resto, componha funções e objetos.</p>
<pre>// composicao: comportamento como funcao independente, plugavel em qualquer objeto
const comLog = (entra) =&gt; ({
  log(msg) { console.log(\`[\${entra}] \${msg}\`); },
});
const comValidacao = {
  validarEmail(email) { return /^[^@\\s]+@[^@\\s]+$/.test(email); }, // regex simples
};

const servico = Object.assign({}, comLog("api"), {
  cadastrar(email) {
    if (!comValidacao.validarEmail(email)) throw new Error("email invalido");
    this.log(\`cadastrado: \${email}\`);
    return true;
  },
});
servico.cadastrar("ana@exemplo.com"); // compoe log + validacao sem classe alguma</pre>
<div class="tip">💡 Exercício que vira chave: crie um objeto com <code>Object.create</code> em cadeia de três níveis (avô→pai→filho), resolva acessos nos três, depois implemente <em>a mesma coisa</em> com <code>class extends</code> e compare os <code>getPrototypeOf</code> no console. Ver a equivalência é o momento "ah, é protótipo".</div>
<div class="tip">⚠ Nunca atribua propriedades a <code>Object.prototype</code> diretamente (ex.: <code>Object.prototype.temEmail = true</code>): você polui <em>todo</em> objeto do programa, inclusive bibliotecas de terceiros — vulnerabilidade real conhecida como prototype pollution. Protótipos servem aos seus objetos; o global dos outros não é seu playground.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Construa a cadeia de três níveis com <code>Object.create</code>: avô define um método e um valor padrão, pai sobrescreve o valor, filho chama o método herdado. Use <code>in</code>, <code>Object.hasOwn</code> e <code>getPrototypeOf</code> para provar onde cada coisa mora.</li>
<li>Refatora a cadeia anterior para <code>class</code> com campo privado <code>#</code>, getter de somente leitura, método privado de validação e uma subclasse com <code>super()</code> — comparando no console os protótipos das duas implementações.</li>
<li>Reproduza e corrija o bug do <code>this</code> destacado: atribua um método a uma variável, chame-a solta, observe o erro em modo estrito, depois conserte com <code>bind</code> e com arrow interna — explicando qual regra de <code>this</code> cada correção aciona.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Todo objeto aponta para um pai via <code>[[Prototype]]</code>; acesso sobe a cadeia até <code>null</code> — herança JS é busca viva, não cópia.</li>
<li><code>class</code> é açúcar sobre protótipos: <code>new</code> cria objeto apontando para <code>Construtor.prototype</code>, métodos moram lá e são compartilhados.</li>
<li><code>getPrototypeOf</code>, <code>instanceof</code>, <code>Object.create</code> e <code>in</code> vs <code>hasOwn</code> revelam e controlam a cadeia sem classe alguma.</li>
<li>Campos e métodos <code>#privados</code> são runtime de verdade; getters expõem leitura; <code>super()</code> precede qualquer <code>this</code> na derivada.</li>
<li><code>this</code> decide-se na chamada (new &gt; método &gt; bind &gt; solta); arrow não tem <code>this</code> próprio — herda o léxico.</li>
<li>Composição de funções vence herança profunda; reserve <code>extends</code> para "é-um" genuíno — e jamais polua <code>Object.prototype</code>.</li>
</ul>`,
  'js-10': `<p><strong>Nesta aula, você vai aprender</strong> como o JavaScript agenda trabalho por dentro: o event loop em detalhe, a diferença entre <em>microtasks</em> e <em>macrotasks</em>, por que <code>setTimeout</code> com 0&nbsp;ms não é imediato, e como medir e quebrar tarefas longas que travam a interface. Isso importa porque event loop é o conceito que separa quem "usa async/await" de quem <em>entende</em> async/await: ordenação de logs, rendering, INP e até vazamentos de memória só fazem sentido com o modelo desta aula na cabeça. É o coração circulatório da linguagem.</p>
<h2>O event loop: o gerente invisível</h2>
<p>JavaScript executa em <strong>uma única thread principal</strong>, apoiada por três peças: a <em>call stack</em> (pilha de chamadas síncronas, LIFO), o <em>heap</em> (memória dos objetos) e as <strong>filas de tarefas</strong> que o runtime (navegador ou Node) alimenta por fora. O event loop é o algoritmo que gira entre essas peças: enquanto houver trabalho, ele (1) esvazia a call stack inteira; (2) drena <em>todas</em> as <strong>microtasks</strong> pendentes (resoluções de Promises, <code>queueMicrotask</code>, callbacks de <code>MutationObserver</code>); (3) executa <strong>uma</strong> macrotask (timer vencido, evento de I/O, clique); (4) havendo tela, renderea um frame — e volta ao passo 1. A assimetria é a alma do sistema: microtasks têm <em>prioridade absoluta e exaustão</em> (todas rodam antes de qualquer macrotask), enquanto macrotasks rodam uma por vez, com um render entre elas. Analogia de restaurante fino: sua mesa é a call stack; o sommelier (microtasks) atende <em>todos</em> os copos antes de a cozinha (macrotask) aceitar o próximo pedido — e a luz do salão (render) só muda entre pedidos, nunca no meio de uma taça.</p>
<pre>// anatomia de cada volta do loop:
//   1. roda o stack SINCRONO ate esvaziar
//   2. drena TODAS as microtasks (promises) pendentes
//   3. executa UMA macrotask (setTimeout, I/O, evento)
//   4. renderiza (se browser) e repete

console.log("logica monte a pilha"); // so nomeando as pecas:
// call stack: onde sua funcao esta AGORA
// heap: onde os objetos moram
// microtask queue: promises resolvidas esperando turno
// macrotask queue: timers, I/O e eventos esperando turno</pre>
<h2>O quiz que separa júnior de pleno</h2>
<p>Prever a saída abaixo exige apenas a regra "síncrono → microtasks drenam → uma macrotask". O primeiro e o quarto logs são síncronos e saem na ordem. A Promise já nasce resolvida, então seu <code>.then</code> entra na fila de microtasks e roda <em>antes</em> de qualquer timer. O <code>setTimeout(..., 0)</code> é uma macrotask: além de esperar a volta do loop, o atraso mínimo de timers em navegadores é de aproximadamente 1&nbsp;ms (e 4&nbsp;ms em contextos aninhados) — "zero" no papel não é zero no relógio. Resultado: <code>1 4 3 2</code>. Quem ordenou <code>1 4 2 3</code> colocou o timer na fila errada; quem ordenou <code>1 2 3 4</code> não entendeu que <code>setTimeout</code> nunca é imediato.</p>
<pre>console.log('1');                                        // sincrono
setTimeout(() =&gt; console.log('2'), 0);                  // macrotask (timer)
Promise.resolve().then(() =&gt; console.log('3'));          // microtask (promise)
console.log('4');                                        // sincrono
// Saida: 1 4 3 2
// (sync → microtask → macrotask; setTimeout 0 ≠ imediato)

queueMicrotask(() =&gt; console.log('micro extra'));        // tambem microtask
setTimeout(() =&gt; console.log('macro: apos QUALQUER micro'), 0);</pre>
<h2><code>async/await</code> por baixo do capô</h2>
<p>Uma função <code>async</code> é, mecanicamente, um <em>gerador dirigido por um agendador de Promises</em>: cada <code>await</code> devolve o controle ao event loop e registra a continuação como reação da Promise aguardada. Quando ela liquida, a continuação volta como <strong>microtask</strong> — daí por que código <code>async</code> não bloqueia a thread, apenas <em>suspende</em> a função. Consequências práticas: (a) o tempo entre o disparo e a continuação é no mínimo uma volta de microtask; (b) <code>await</code> em sequência dentro de um loop é <em>serial por construção</em> — a paralelização continua sendo responsabilidade sua, via <code>Promise.all</code> disparado antes do primeiro <code>await</code>; (c) um <code>await</code> nunca "congela o navegador", ele libera o gerente para atender outros pedidos.</p>
<pre>async function buscarTudo() {
  console.log("inicio (sincrono ate o primeiro await)");
  const [a, b] = await Promise.all([p1(), p2()]); // dispara, depois espera UMA vez
  console.log("ambos prontos");                    // continua como microtask
  return [a, b];
}

// serial: p1 termina, SO ENTAO p2 comeca
async function serial() {
  const a = await p1();
  const b = await p2(); // espera a linha de cima — soma os tempos
  return [a, b];
}
function p1() { return new Promise((r) =&gt; setTimeout(() =&gt; r("A"), 200)); }
function p2() { return new Promise((r) =&gt; setTimeout(() =&gt; r("B"), 200)); }
// serial ≈ 400ms; Promise.all ≈ 200ms — mesmo codigo, outro escalonamento</pre>
<h2>Long tasks: quando o trabalho síncrono trava a tela</h2>
<p>Todo o modelo acima assume tarefas curtas. Um loop síncrono de 200&nbsp;ms sem nenhum <code>await</code> dentro segura a call stack inteira: cliques esperam, animações engasgam e a métrica <strong>INP</strong> (Interaction to Next Paint) explode — acima de ~50&nbsp;ms uma tarefa já é perceptível como "long task", e acima de 200&nbsp;ms o usuário sente lag. A cura é <strong>fatiar</strong>: processar um pedaço, <em>devolver o controle</em> ao loop (com <code>scheduler.yield()</code>, <code>requestIdleCallback</code> ou um <code>await</code> de microtask/timer curto), deixar renderizar e continuar. Em listas de milhares de itens, fatie e renderize por lotes, ou use <em>virtual scrolling</em> (mostrar só a janela visível, ~20 linhas de 10&nbsp;miles).</p>
<pre>// fatiar trabalho longo: pedaço, cede, pedaço... (a UI respira entre lotes)
async function processarEmLotes(itens, lote = 500, aoProcessar) {
  for (let i = 0; i &lt; itens.length; i += lote) {
    const fatia = itens.slice(i, i + lote);
    aoProcessar(fatia);                             // trabalho do lote
    // cede ao event loop: microtask primeiro, render depois
    await new Promise((r) =&gt; setTimeout(r, 0));     // macrotask curta = tela atualiza
    if (typeof scheduler !== "undefined" &amp;&amp; scheduler.yield) {
      await scheduler.yield();                      // API moderna de cooperacao
    }
  }
}

// requestAnimationFrame: alinhar animacao ao paint do monitor (60fps)
function animar(el) {
  let x = 0;
  const passo = () =&gt; {
    x += 2;
    el.style.transform = \`translateX(\${x}px)\`;
    if (x &lt; 200) requestAnimationFrame(passo); // proximo frame, nao timer solto
  };
  requestAnimationFrame(passo);
}</pre>
<h2>Memória: retenção é o vazamento silencioso</h2>
<p>O coletor de lixo do JS libera o que perdeu <em>referência alcançável</em>. Vazamento é quase sempre <strong>referência retida sem querer</strong>: listener em elemento removido, <code>setInterval</code> órfão, closure grande guardada num array global, cache sem limite (um <code>Map</code> que só cresce), ou elemento DOM "removido" mantido vivo por uma variável JS (<em>detached DOM</em>). O diagnóstico profissional usa o painel Memory do DevTools: tire um <em>snapshot</em> do heap antes, exercite a ação suspeita (abrir/fechar um modal 20 vezes), tire outro e compare — o que cresceu sem ser liberado é o seu vilão, com o caminho de retenção (<em>retainers</em>) desenhado pelo próprio DevTools. Otimizar memória sem snapshot comparativo é operar de olhos vendados.</p>
<pre>// padroes que retêm memoria (anti-exemplos comentados):
// const cache = new Map(); // cresce para sempre se ninguem deletar
// setInterval(() =&gt; atualizar(), 1000); // nunca limpo = roda eternamente
// elemento.addEventListener("click", handler); // e o elemento sai da tela...

function montarWidget(el) {
  const controlador = new AbortController(); // cancelamento em pacote
  el.addEventListener("click", () =&gt; console.log("clicou"), { signal: controlador.signal });
  return function destruir() {
    controlador.abort(); // remove listeners E timers ligados ao signal de uma vez
  };
}</pre>
<h2>Otimizações que funcionam (e as que são reza)</h2>
<p><strong>Debounce</strong> espera o usuário parar de digitar antes de agir (buscas com <code>input</code>); <strong>throttle</strong> limita a taxa de execução (handlers de <code>scroll</code>/<code>resize</code>); <code>requestAnimationFrame</code> sincroniza com o <em>paint</em> em vez de lutar contra ele; <em>virtual scrolling</em> renderiza a janela visível de listas gigantes; <strong>Web Workers</strong> tiram cálculo pesado da thread principal — com o custo de copiar dados para dentro do worker (<code>postMessage</code> usa cópia estruturada; <code>transferable</code> como <code>ArrayBuffer</code> move a propriedade sem copiar, pagando setup uma vez). E a regra de ouro acima de todas: <strong>measure, then optimize</strong> — o painel Performance (com flame graph mostrando a função quente real) decide onde o tempo mora; palpite decide onde o tempo <em>imaginado</em> mora.</p>
<pre>// debounce para busca: so age depois de 'espera' ms sem digitar
function debounce(fn, espera = 300) {
  let timer;
  return (...args) =&gt; {
    clearTimeout(timer);
    timer = setTimeout(() =&gt; fn(...args), espera);
  };
}
const buscar = debounce(async (termo) =&gt; {
  const r = await fetch(\`/api/busca?q=\${encodeURIComponent(termo)}\`);
  console.log(await r.json());
}, 300);
campo.addEventListener("input", (e) =&gt; buscar(e.target.value));

// throttle para scroll: no maximo uma vez a cada intervalo
function throttle(fn, intervalo = 100) {
  let ultima = 0;
  return (...args) =&gt; {
    const agora = Date.now();
    if (agora - ultima &gt;= intervalo) { ultima = agora; fn(...args); }
  };
}</pre>
<div class="tip">💡 Ferramenta: o painel Performance do DevTools com 30 segundos de gravação mostra exatamente <em>onde</em> o tempo vai (função quente no flame graph, long tasks em vermelho). Otimizar sem profile é reza — e reza não aparece no INP.</div>
<div class="tip">⚠ Microtask infinita trava tudo: um loop de <code>queueMicrotask</code>/<code>Promise.then</code> que se recria nunca devolve o controle ao render nem às macrotasks — a aba congela mesmo sem nenhum laço síncrono. Se precisa ceder, ceda de verdade (macrotask curta ou <code>scheduler.yield</code>), não de mentirinha na fila prioritária.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Preveja, execute e explique a ordem exata de <code>1 4 3 2</code> do quiz — adicionando um <code>queueMicrotask</code> e um segundo <code>Promise.then</code> encadeado, e justificando por que a ordem muda.</li>
<li>Escreva <code>processarEmLotes</code> para 50 mil itens com <code>setTimeout 0</code> entre lotes e cronometre com <code>performance.now()</code>: compare o tempo total e a resposta a um clique durante o processamento, contra a versão sem fatiamento.</li>
<li>Implemente <code>debounce</code> e <code>throttle</code> e aplique: debounce no campo de busca (contando quantas <code>fetch</code> disparam por palavra digitada) e throttle no <code>scroll</code> (contando execuções por segundo rolando).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Event loop: esvazia o stack → drena <em>todas</em> as microtasks → uma macrotask → renderiza → repete.</li>
<li>Microtasks (Promises) têm prioridade exaustiva sobre macrotasks (timers/I/O); <code>setTimeout 0</code> é macrotask com atraso mínimo, nunca imediato.</li>
<li><code>async/await</code> suspende a função e volta como microtask: loop com <code>await</code> sequencial é serial por construção.</li>
<li>Long tasks &gt;50&nbsp;ms quebram INP: fatie o trabalho e ceda ao loop (<code>yield</code>, <code>requestIdleCallback</code>, <code>setTimeout 0</code> entre lotes).</li>
<li>Vazamento é referência retida: listeners, intervals, caches sem limite, DOM detached — diagnostique com snapshot comparativo.</li>
<li>Debounce (digitação), throttle (scroll), <code>rAF</code> (animação), virtual scrolling e Workers resolvem classes inteiras de lentidão — medindo antes.</li>
</ul>`,
  'js-11': `<p><strong>Nesta aula, você vai aprender</strong> a arquitetura moderna de módulos e ferramentas do JavaScript: ES Modules com exports nomeados e padrão, <em>import</em> dinâmico, a convivência com CommonJS, bundlers, transpiladores, TypeScript, linters, formatadores, gerenciadores de pacotes, semver e lockfiles — e como tudo isso se traduz em performance percebida (bundle inicial menor, carregamento preguiçoso). Isso importa porque nenhum projeto JS sério em 2026 é "um arquivo com script": é um grafo de módulos processado por uma cadeia de ferramentas. Saber montar essa cadeia é a diferença entre abrir o projeto e <em>entender</em> o projeto.</p>
<h2>ES Modules: o padrão, com três sabores de import</h2>
<p>Um módulo ES é uma unidade com <strong>escopo próprio</strong> e fronteiras declaradas: o que você <code>export</code> é público; o resto é privado por construção (você reutiliza a ideia de closure da aula js-8 como infraestrutura da linguagem inteira). Há três formas de consumir: <em>exports nomeados</em> (coisas com nome, importadas com chaves — tree-shakeáveis), <em>export padrão</em> (<code>default</code>, no máximo um por módulo, para a "coisa principal") e <em>namespace import</em> (<code>import * as utils</code>, o módulo inteiro como objeto). O quarto sabor é o <strong>import dinâmico</strong> (<code>await import(caminho)</code>): carrega sob demanda, devolve uma Promise e é a base do <em>code splitting</em> — código que só baixa quando o usuário chega perto dele.</p>
<pre>// modulo: utils.js
export const PI = 3.14;
export function soma(a, b) { return a + b; }
export default class App { iniciar() { return "app no ar"; } }

// consumo:
// import App, { PI, soma } from './app.js';      // padrao + nomeados
// import * as utils from './utils.js';            // namespace inteiro
import { soma } from "./utils.js";
console.log(\`PI vale aproximadamente \${3.14159} e soma(2,3)=\${soma(2, 3)}\`);

// import dinamico: carrega so quando chamar (code splitting!)
async function carregarPesado() {
  const modulo = await import("./pesado.js"); // chunk separado no bundle
  return modulo.default();
}</pre>
<h2>CommonJS × ESM: convivência sem guerra civil</h2>
<p>CommonJS (<code>require</code>/<code>module.exports</code>) executa a carga <em>sincronamente</em> e permite código dinâmico (exigir um caminho calculado em runtime). ESM analisa o grafo <strong>antes</strong> de executar qualquer linha — o que habilita <em>tree-shaking</em> (o bundler remove exports não usados), erros de import cedo e carregamento assíncrono. No Node, <code>"type": "module"</code> no <code>package.json</code> liga ESM; sem ele, o padrão é CJS. Interop: de ESM você importa pacotes CJS (o default vira <code>module.exports</code>), e de CJS você carrega ESM com <code>import()</code> dinâmico assíncrono. Para exigir CJS de dentro de ESM com caminho conhecido em tempo de execução, existe <code>createRequire(import.meta.url)</code> — remendo legítimo em migrações, mau cheiro em código novo.</p>
<pre>// CJS (Node legado): require/module.exports — sincrono, dinamico
// ESM: import/export — estatico (analise antes de rodar), tree-shakeavel

// interop dentro de ESM:
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const legado = require("./antigo.cjs"); // so em migracao!

// de ESM, pacote CJS importado aparece como default:
import pacoteCjs from "pacote-cjs"; // default = module.exports do pacote</pre>
<h2>O ecossistema de ferramentas (quem faz o quê)</h2>
<p>Cinco categorias resolvem a vida inteira de um projeto JS moderno. <strong>Bundler</strong> junta o grafo de módulos em arquivos otimizados para a rede (Vite no desenvolvimento e produção com Rollup por baixo; esbuild como motor ultrarrápido; webpack é o legado onipresente; Turbopack é a aposta nova). <strong>Transpilador</strong> traduz sintaxe de amanhã para a de hoje e remove tipos (Babel, SWC, esbuild cobrem regressão de sintaxe e TS/JSX). <strong>TypeScript</strong> é um verificador de tipos que compila para JS — sua remoção de tipos é um transpile, sua checagem é o valor. <strong>Linters</strong> (ESLint com flat config; Biome em Rust juntando lint+formatação) pegam padrões errados antes do review. <strong>Formatadores</strong> (Prettier, Biome) encerram guerras de estilo por máquina. Gerenciadores de pacotes: npm (padrão), pnpm (links duros no disco: instalações rápidas e economia de espaço), yarn, bun (runtime+gerenciador). Setup recomendado 2026: Vite + TypeScript + Biome ou ESLint/Prettier + pnpm.</p>
<pre>// package.json tecnico de referencia (o "contrato" do projeto):
// {
//   "type": "module",
//   "scripts": {
//     "dev": "vite",
//     "build": "tsc --noEmit &amp;&amp; vite build",
//     "lint": "biome check .",
//     "preview": "vite preview"
//   },
//   "dependencies": { /* runtime */ },
//   "devDependencies": { /* build/dev: vite, typescript, biome */ },
//   "exports": { ".": "./dist/index.js", "./extra": "./dist/extra.js" }
// }

// ciclos proibidos: a -> b -> a com uso imediato quebra (use funcoes lazy)
// imports circulares sao cheiro: extraia o compartilhado para um terceiro modulo</pre>
<h2><code>package.json</code>, semver e o lockfile sagrado</h2>
<p>Além dos campos de runtime, três detalhes de <code>package.json</code> merecem atenção sênior. O campo <code>"exports"</code> declara os <em>pontos de entrada públicos</em> do pacote — consumidor não pode mais "importar o caminho interno que achou"; biblioteca séria define <code>exports</code> e trata o resto como privado. <code>"sideEffects": false</code> (ou lista de arquivos com efeito) habilita o bundler do consumidor a remover seu código morto com segurança. E o <strong>semver</strong>: <code>^1.2.3</code> aceita <code>1.x.x</code> (menor/patch compatíveis), <code>~1.2.3</code> aceita só patch (<code>1.2.x</code>); a versão <em>exata</em>, com hashes de integridade, mora no <strong>lockfile</strong> (<code>package-lock.json</code>, <code>pnpm-lock.yaml</code>) — commite-o sempre e instale em CI com <code>npm ci</code>. Quem ignora o lockfile tem builds que "funcionavam ontem" e hoje não reproduzem.</p>
<pre>// semver na pratica:
// ^1.2.3 → aceita 1.2.3 ate antes do 2.0.0 (menor e patch compativeis)
// ~1.2.3 → aceita 1.2.3 ate antes do 1.3.0 (so patch)
// "1.2.3" → exato (raro em dependencia; exato de verdade = lockfile)

{
  "name": "@minhaorg/ui",
  "exports": {
    ".": "./dist/index.js",
    "./botao": "./dist/botao.js"
  },
  "sideEffects": ["*.css"]
}
// comando de CI: npm ci  (instala do lockfile, falha se divergir)
// comando local que ATUALIZA o lock: npm install</pre>
<h2>Code splitting: o que o usuário não precisa baixar agora</h2>
<p>Code splitting é dividir o bundle por <em>rotas e momentos de uso</em>: a tela inicial baixa o essencial; um editor pesado, um grafo ou um relatório só baixam quando o usuário chega à tela que os usa. Em JS puro, o import dinâmico cria um <em>chunk</em> separado automaticamente. Em React, <code>React.lazy</code> + <code>Suspense</code> embrulham isso como componente. O efeito mensurável: bundle inicial menor → <em>time to interactive</em> (TTI) menor → Core Web Vitals melhores (a próxima aula fecha esse ciclo). A regra é pragmática: <em>lazy</em> em tudo que não é crítico para a primeira pintura — e nada de <code>lazy</code> no hero da home, que é exatamente o que o usuário veio ver.</p>
<pre>// React: componente pesado so carrega na rota dele
// import EditorPesado from "./EditorPesado";            // eager (vai no bundle inicial)
// const EditorPesado = React.lazy(() =&gt; import("./EditorPesado")); // lazy: chunk separado

// JS puro — o padrao de baixo nivel que os frameworks embrulham:
async function abrirRelatorio() {
  const { gerarRelatorio } = await import("./relatorio.js"); // so baixa aqui
  const dados = await fetch("/api/vendas").then((r) =&gt; r.json());
  return gerarRelatorio(dados);
}

// prefetch quando hover: baixa o chunk antes do clique (percepcao de instantaneo)
link.addEventListener("mouseenter", () =&gt; { import("./relatorio.js"); }, { once: true });</pre>
<h2>Erros de módulo que todo mundo paga uma vez</h2>
<p>Quatro classes de erro dominam as primeiras semanas com ESM/bundlers: (1) <em>import circular</em> com uso imediato no top-level — o módulo B lê uma constante de A antes de A inicializá-la e recebe <code>undefined</code>; cure extraindo o compartilhado ou adiando o uso para dentro de funções. (2) <em>default versus nomeado</em> invertido — <code>import { foo }</code> de um módulo que só exporta <code>default</code> falha em runtime/build; escolha um estilo por projeto. (3) <em>bare specifier</em> sem resolução (<code>import x from "pacote"</code> no navegador puro sem bundler/import map) — funcione com bundler ou import maps. (4) <em>dual package hazard</em>: mesma lib empacotada em CJS e ESM carregada duas vezes, duplicando estado e tamanho. Reconhecer o sintoma pelo nome da classe economiza horas de cada vez.</p>
<pre>// estilo consistente de exports (escolha UM por projeto):
// -- biblioteca utilitaria: so nomeados (tree-shake perfeito)
// -- "a coisa" do modulo (classe principal, app): default + nomeados secundarios

// anti-padrao circular:
// a.js: import { b } from "./b.js"; export const a = b + 1;
// b.js: import { a } from "./a.js"; export const b = a + 1; // undefined em runtime!</pre>
<div class="tip">💡 Setup moderno 2026: Vite + TypeScript + ESLint/Biome + pnpm. <code>npm create vite@latest</code> entrega um dev server com HMR (hot module replacement) em segundos — o mesmo stack dos projetos sérios, com servidor de desenvolvimento quase instantâneo.</div>
<div class="tip">⚠ Commite o lockfile e instale em CI com <code>npm ci</code>, nunca <code>npm install</code>: sem lock, cada build resolve versões diferentes e o bug "na minha máquina funciona" mora para sempre. Lockfile é parte do código — trate-o como tal no review.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um projeto com Vite (vanilla ou react-ts), inspecione o <code>package.json</code> gerado campo a campo (type, scripts, dependencies versus devDependencies) e rode <code>npm run build</code> observando os chunks produzidos em <code>dist/</code>.</li>
<li>Extraia um módulo pesado simulado (função cara com loop) para <code>import()</code> dinâmico atrás de um botão; meça no painel Network o tamanho do bundle inicial <em>antes e depois</em> — e adicione prefetch no hover.</li>
<li>Reproduza um import circular mínimo que produz <code>undefined</code>, explique a ordem de inicialização dos módulos e corrija extraindo o valor compartilhado para um terceiro módulo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>ESM = escopo próprio + fronteiras declaradas; nomeados tree-shakeiam, <code>default</code> é a coisa principal, namespace expõe tudo.</li>
<li>Import dinâmico cria chunks separados sob demanda — a base do code splitting e do bundle inicial enxuto.</li>
<li>CJS e ESM convivem via interop; projeto novo é ESM com <code>"type": "module"</code>, interop é ponte de migração, não destino.</li>
<li>Tooling por categoria: bundler (Vite/Rollup/esbuild), transpilador (Babel/SWC), TS (tipos), lint/format (ESLint/Biome/Prettier).</li>
<li><code>exports</code> e <code>sideEffects</code> são a API pública tratada a sério; semver expressa intenção, lockfile garante o exato.</li>
<li>Erros clássicos: circular com uso imediato, default≠nomeado, bare specifier sem bundler e dual-package duplicado.</li>
</ul>`,
  'js-12': `<p><strong>Nesta aula, você vai aprender</strong> os padrões assíncronos de produção que separam um script que "funciona no meu teste" de um cliente de rede que sobrevive à internet real: estados e combinadores de Promises, <code>AbortController</code>, <em>retry</em> com backoff exponencial e jitter, timeouts obrigatórios, <em>generators</em> como motor manual, limite de concorrência e fluxos reativos. Isso importa porque código assíncrono sem esses guarda-corpos falha exatamente quando o usuário mais precisa dele — servidor lento, rede oscilando, componente desmontado no meio da requisição. As quatro regras desta aula são, literalmente, o checklist de plantão on-call.</p>
<h2>Promises: o estado que importa</h2>
<p>Revisitando com precisão cirúrgica: uma Promise nasce <code>pending</code> e liquida <em>uma única vez</em> — <code>fulfilled</code> com valor ou <code>rejected</code> com motivo — e depois disso é <strong>imutável</strong>: chamar <code>resolve</code> duas vezes ignora a segunda, e não existe caminho de volta. <code>.then/.catch/.finally</code> compõem porque cada elo devolve uma nova Promise que adota o retorno do seu callback (se o callback devolver uma Promise, a cadeia <em>espera</em> por ela — achatamento automático). Os quatro combinadores estáticos cobrem as quatro semânticas de espera que existem: aguardar <em>tudo</em> ou falhar rápido (<code>all</code>), aguardar <em>tudo</em> aceitando falhas individuais (<code>allSettled</code>), o <em>primeiro a terminar</em> nos dois sentidos (<code>race</code>) e o <em>primeiro sucesso</em> entre espelhos (<code>any</code>, para redundância de endpoints).</p>
<pre>// estados: pending → fulfilled | rejected (imutavel apos liquidar)
const p = fetch("/api/dados");
p.then((v) =&gt; console.log("ok", v)).catch((e) =&gt; console.error("falhou", e));

// os 4 combinadores — saiba qual usar ANTES de escrever a linha:
await Promise.all([a(), b()]);        // tudo, fail-fast (1 falha → rejeita tudo)
await Promise.allSettled([a(), b()]); // tudo, com status por item (nunca rejeita)
await Promise.race([a(), timeout()]); // primeiro a LIQUIDAR (sucesso ou falha)
await Promise.any([espelho1(), espelho2()]); // primeiro a CUMPRIR (erros agregam)</pre>
<h2><code>AbortController</code>: cancelar é obrigação, não cortesia</h2>
<p>Abortar é o superpoder negligenciado do assíncrono moderno. Um <code>AbortController</code> emite um <code>signal</code> que você entrega ao <code>fetch</code> (e a qualquer API que aceite sinal); ao chamar <code>abort()</code>, a requisição em voo é <strong>cancelada de verdade na rede</strong> e a Promise rejeita com um erro cujo <code>name</code> é <code>AbortError</code>. Os três usos obrigatórios: (1) <em>cleanup de componente</em> — desmontou, aborta (nada de setState em componente morto); (2) <em>corrida de buscas</em> — nova tecla digitada aborta a requisição anterior em vez de competir com ela; (3) <em>timeout</em> — combine com timers ou <code>AbortSignal.timeout()</code> (ES2023) para nunca esperar um servidor morto para sempre.</p>
<pre>async function buscarComCancelamento(url, sinalExterno) {
  const resposta = await fetch(url, { signal: sinalExterno });
  if (!resposta.ok) throw new Error(\`HTTP \${resposta.status}\`);
  return resposta.json();
}

// corrida de buscas: a digitacao nova aposenta a antiga
let atual;
campo.addEventListener("input", async (e) =&gt; {
  atual?.abort();                                   // cancela a anterior
  atual = new AbortController();
  try {
    const dados = await buscarComCancelamento(\`/api/busca?q=\${e.target.value}\`, atual.signal);
    renderizar(dados);                              // so a ultima digitacao chega aqui
  } catch (erro) {
    if (erro.name !== "AbortError") console.error(erro); // aborto e esperado: silencia
  }
});</pre>
<h2><em>Retry</em> com backoff exponencial e jitter</h2>
<p>Toda chamada de rede externa <em>vai</em> falhar transitoriamente; a pergunta é se seu código insiste com inteligência ou desiste na primeira (ou martela o servidor caído cem vezes por segundo). O padrão de produção: tentar de novo com <strong>backoff exponencial</strong> (esperar 100&nbsp;ms, 200&nbsp;ms, 400&nbsp;ms...) mais <strong>jitter</strong> aleatório (para mil clientes não voltarem em sincronia — o <em>thundering herd</em>), com teto de tentativas e timeout por tentativa. Advertências de engenharia: retry só em operações <strong>idempotentes</strong> (GETs, ou POSTs com chave de idempotência no servidor) — repetir um pagamento sem idempotência cobra duas vezes; e nunca repita erros <em>permanentes</em> (400 de validação, 401 de credencial) — retentar o que está deterministicamente errado é só latência com desperdício.</p>
<pre>const dormir = (ms) =&gt; new Promise((r) =&gt; setTimeout(r, ms));

async function comRetry(fn, { tentativas = 4, baseMs = 200 } = {}) {
  let ultimoErro;
  for (let i = 0; i &lt; tentativas; i++) {
    try {
      return await fn(i); // sucesso: devolve na hora
    } catch (erro) {
      ultimoErro = erro;
      const status = erro.status ?? 0;
      if (status &gt;= 400 &amp;&amp; status &lt; 500) throw erro; // erro permanente: nao insiste
      if (i === tentativas - 1) break;                 // ultima tentativa: desiste
      // backoff exponencial + jitter (0..base): foge do thundering herd
      const espera = 2 ** i * baseMs + Math.random() * baseMs;
      await dormir(espera);
    }
  }
  throw ultimoErro;
}
// uso (so em operacoes idempotentes!):
const dados = await comRetry(() =&gt; buscarComCancelamento("/api/relatorio", sinal));</pre>
<h2>Timeout para tudo (com cancelamento de verdade)</h2>
<p>Timeout de mentirinha (perder a <em>corrida</em> mas continuar a requisição por baixo) vaza sockets e processamento no servidor. Timeout de verdade é <strong>abortar</strong>: o <code>Promise.race</code> clássico serve para demonstrar a ideia, mas a forma moderna entrega o sinal ao próprio <code>fetch</code> — com <code>AbortSignal.timeout(ms)</code> o sinal já nasce com prazo (e o erro chega como <code>TimeoutError</code>). Combine as duas pontas: deadline por tentativa no <code>fetch</code> + retry com backoff por cima, e toda espera externa do seu sistema fica limitada por construção.</p>
<pre>// forma classica (didatica): race entre a operacao e o relogio
const comTimeoutRace = (promessa, ms) =&gt; Promise.race([
  promessa,
  dormir(ms).then(() =&gt; { throw new Error(\`timeout de \${ms}ms\`); }),
]);
// problema: a promessa original CONTINUA rodando embaixo (vaza trabalho)

// forma de producao: o timeout ABORTA o fetch (sinal entregue a API)
async function comTimeoutReal(url, ms = 8000) {
  const sinal = AbortSignal.timeout(ms); // ES2023: aborte sozinho apos ms
  const resposta = await fetch(url, { signal: sinal });
  if (!resposta.ok) throw new Error(\`HTTP \${resposta.status}\`);
  return resposta.json();
}</pre>
<h2>Limite de concorrência: paralelismo com freio</h2>
<p><code>Promise.all</code> sobre 10&nbsp;mil URLs dispara 10&nbsp;mil requisições simultâneas — derruba seu processo, o servidor alvo e possivelmente sua cota de API. O padrão correto é um <strong>pool com N vagas</strong>: mantém no máximo N Promises vivas, e cada conclusão libera a próxima da fila. É o padrão de toda ferramenta séria (p-limit no ecossistema npm) e implementá-lo uma vez ensina fila, semáforo e backpressure de uma só vez — conceitos que reaparecem em filas de impressão, workers e servidores.</p>
<pre>// concorrencia limitada: no maximo N em voo, fila anda por conclusao
async function mapearComLimite(itens, limite, fn) {
  const resultados = new Array(itens.length);
  let proximo = 0; // indice global da fila
  async function worker() {
    while (proximo &lt; itens.length) {
      const i = proximo++;
      resultados[i] = await fn(itens[i], i); // preserva a ordem de entrada
    }
  }
  const pool = Array.from({ length: Math.min(limite, itens.length) }, () =&gt; worker());
  await Promise.all(pool);
  return resultados;
}
// zipar 10 mil arquivos com 8 em voo:
// const bytes = await mapearComLimite(urls, 8, (u) =&gt; fetch(u).then((r) =&gt; r.arrayBuffer()));</pre>
<h2><em>Generators</em>: o motor manual por baixo do <code>async</code></h2>
<p>Uma <em>generator function</em> (<code>function*</code>) é pausável e retomável: cada <code>yield</code> entrega um valor e congela o estado interno (variáveis locais incluídas) até o próximo <code>.next()</code>. É o motor conceptual de <code>async/await</code> — um <code>async</code> é um gerador dirigido por um escalonador de Promises — e também uma ferramenta prática: sequências infinitas preguiçosas (IDs, páginas de API), pipelines de transformação uma peça por vez, e parsers que consomem entrada em pedaços. O primo assíncrono, <code>async function*</code>, entrega <code>await</code> por item e é o padrão para <em>streams</em> de dados (ler a resposta de uma API em chunks, paginar resultados infinitos).</p>
<pre>// generator: sequencia infinita e preguiçosa, consumida sob demanda
function* ids() { let i = 0; while (true) yield i++; }
const gen = ids();
gen.next().value; // 0 — so computa quando pedido
gen.next().value; // 1

// take(n): corta qualquer iteravel (inclusive infinito) nos n primeiros
function* take(iteravel, n) {
  let c = 0;
  for (const item of iteravel) {
    if (c++ &gt;= n) return;
    yield item;
  }
}
[...take(ids(), 5)]; // [0, 1, 2, 3, 4] — a infinita foi domada

// async generator: o padrao para paginacao/streaming real
async function* paginas(url) {
  let proxima = url;
  while (proxima) {
    const pagina = await comRetry(() =&gt; buscarComCancelamento(proxima, sinalGlobal));
    yield pagina.itens;
    proxima = pagina.proximoCursor; // null encerra a sequencia
  }
}</pre>
<h2>Padrões de fluxo: pipeline, debounce assíncrono e streams reativos</h2>
<p>Com as peças na mão, os fluxos reais se compõem de quatro molduras: o <strong>pipeline</strong> (saída de uma etapa é entrada da próxima — <code>then</code> chain ou <code>await</code>s sequenciais quando há dependência), a <strong>fila com limite</strong> (pool acima, para volumes), o <strong>debounce assíncrono</strong> (busca que espera a "calmaria" das teclas antes de disparar rede — o debounce da aula 10 casado com o AbortController daqui) e os <strong>observables</strong> (RxJS: fluxos de eventos no tempo com operadores como <code>switchMap</code> para buscas — poder grande para UI reativa complexa, custo de curva de aprendizado que só se paga em sistemas orientados a fluxo contínuo).</p>
<pre>// pipeline com dependencia real: cada etapa consome a anterior
async function pipelineDeRelatorio() {
  const vendas = await comRetry(() =&gt; buscarComCancelamento("/api/vendas", sinalGlobal));
  const filtradas = vendas.filter((v) =&gt; v.valor &gt; 1000);      // CPU local
  const detalhes = await mapearComLimite(filtradas, 6,          // rede limitada
    (v) =&gt; buscarComCancelamento(\`/api/vendas/\${v.id}\`, sinalGlobal));
  return detalhes.map((d) =&gt; \`\${d.id}: \${d.total}\`);          // monta a saida
}</pre>
<div class="tip">💡 Regra de produção: toda Promise externa tem (1) timeout real com abort, (2) retry com backoff+jitter <em>se idempotente</em>, (3) AbortController para cleanup/cancelamento e (4) <code>catch</code> que não engole erro silenciosamente. Os quatro juntos são o código que não quebra às 3h da manhã.</div>
<div class="tip">⚠ Retry sem idempotência cobra duas vezes. Antes de retentar qualquer POST, garanta uma <em>chave de idempotência</em> única por intenção (o servidor deduplica) — ou limite o retry a GETs. E nunca engula <code>AbortError</code> como sucesso: aborto é cancelamento legítimo, deve terminar o fluxo, não renderizar dado velho.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente <code>comRetry</code> com backoff exponencial + jitter e um contador de tentativas; simule uma função que falha nas duas primeiras chamadas (lançando erro com <code>status: 503</code>) e uma que falha com <code>400</code> — prove que a primeira retenta e a segunda desiste na hora.</li>
<li>Crie a corrida de buscas com <code>AbortController</code>: um campo que, a cada tecla, aborta a requisição anterior; simule uma API com atraso inversamente proporcional ao tamanho do termo e prove que só o resultado final é renderizado.</li>
<li>Implemente <code>mapearComLimite(itens, 3, fn)</code> sobre uma função simulada com <code>setTimeout</code> aleatório; registre o máximo de execuções simultâneas observado e confirme que nunca passou de 3, preservando a ordem dos resultados.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Promise liquida uma vez só e é imutável depois; <code>then</code> achata Promises retornadas — cadeias compõem por construção.</li>
<li><code>all</code> (fail-fast), <code>allSettled</code> (status por item), <code>race</code> (primeiro a liquidar) e <code>any</code> (primeiro sucesso) são as quatro semânticas de espera.</li>
<li><code>AbortController</code> cancela de verdade: cleanup de componente, corrida de buscas e timeout passam pelo mesmo sinal.</li>
<li>Retry de produção = backoff exponencial + jitter + teto + só idempotente + nunca em erro permanente 4xx.</li>
<li>Timeout correto <em>aborta</em> a operação (<code>AbortSignal.timeout</code>), não apenas perde a corrida — <code>race</code> com timer vaza trabalho.</li>
<li>Pool com N vagas limita paralelismo sem perder ordem; generators/async generators são o motor preguiçoso de streams e paginação.</li>
</ul>`,
  'js-13': `<p><strong>Nesta aula, você vai aprender</strong> os padrões de projeto que o JavaScript <em>realmente usa</em> (não os de livro de Java de 1998): Module, Factory, Observer, Strategy, Singleton, Adapter e Proxy — mais o dogma moderno "composição vence herança", as regras de clean code específicas da linguagem e a arquitetura de pastas que escala. Isso importa porque padrão bom é vocabulário compartilhado: quando você diz "isso é um Adapter", o revisor entende a intenção em uma palavra. E clean code em JS tem detalhes próprios (nullish versus <code>||</code>, optional chaining, guard clauses) que a revisão sênior cobra pelo nome.</p>
<h2>Os padrões que o JS realmente usa</h2>
<p>Padrões em JS nascem da linguagem, não do molde clássico: <strong>Module</strong> (estado privado + API pública, via closure ou módulo ES), <strong>Factory</strong> (função que monta e devolve objeto configurado, sem <code>new</code>), <strong>Observer/pub-sub</strong> (<code>addEventListener</code> é o padrão inteiro disfarçado de API do navegador), <strong>Strategy</strong> (comportamento trocável como parâmetro: comparador de <code>sort</code>, validador, função de desconto), <strong>Singleton</strong> (instância única — módulo ES já é singleton por natureza: um import, uma instância), <strong>Adapter</strong> (traduz interface externa para o formato do seu domínio) e <strong>Proxy</strong> (interceptação de leitura/escrita — o truque que alimenta a reatividade do Vue 3 e bibliotecas de estado). Cada um resolve uma dor concreta; nenhum é decoração.</p>
<pre>// FACTORY: cria objeto configurado, sem new e sem classe
const criarNotificador = ({ canal = "email", remetente = "app@exemplo.com" } = {}) =&gt; ({
  enviar(destino, mensagem) {
    return { canal, remetente, destino, mensagem, quando: new Date().toISOString() };
  },
});
const email = criarNotificador({ canal: "email" });
email.enviar("ana@exemplo.com", "bem-vinda");

// STRATEGY: o algoritmo e um parametro trocavel
const estrategiasDeDesconto = {
  nenhum: () =&gt; 0,
  dezPorCento: (valor) =&gt; valor * 0.1,
  freteGratisAcimaDe200: (valor) =&gt; (valor &gt; 200 ? valor * 0.05 : 0),
};
function aplicarDesconto(valor, estrategia = "nenhum") {
  const fn = estrategiasDeDesconto[estrategia] ?? estrategiasDeDesconto.nenhum;
  return valor - fn(valor);
}
aplicarDesconto(250, "freteGratisAcimaDe200"); // 237.5</pre>
<h2>Observer e Proxy: os dois mecanismos estruturais</h2>
<p>O <strong>Observer</strong> aparece em três camadas do JS real: eventos do DOM (<code>addEventListener</code>), emissores manuais em Node (<code>EventEmitter</code>) e a base de toda UI reativa. Um pub/sub mínimo tem três operações — <code>on</code> (assina), <code>emit</code> (publica), <code>off</code> (desassina) — e seu valor está em desacoplar quem produz de quem consome. O <strong>Proxy</strong> é o canivete de interceptação: <code>new Proxy(alvo, { get, set })</code> embrulha um objeto e desvia cada acesso para o seu handler. É assim que Vue 3 sabe que uma propriedade mudou (para re-renderizar), que ORMs registram <em>lazy loading</em> e que mocks de teste fingem ser o mundo real. Poder brutal, custo sobrando: Proxy no caminho quente de loop específico cobra desempenho — use onde a reatividade vale o preço.</p>
<pre>// OBSERVER minimo (pub/sub manual):
function criarBarramento() {
  const ouvintes = new Map(); // evento -> Set de callbacks
  return {
    on(evento, fn) {
      if (!ouvintes.has(evento)) ouvintes.set(evento, new Set());
      ouvintes.get(evento).add(fn);
    },
    off(evento, fn) { ouvintes.get(evento)?.delete(fn); },
    emit(evento, dado) { ouvintes.get(evento)?.forEach((fn) =&gt; fn(dado)); },
  };
}
const bus = criarBarramento();
bus.on("venda", (v) =&gt; console.log(\`registrada: R$ \${v}\`));
bus.emit("venda", 199);

// PROXY reativo: intercepta leitura e escrita (truque do Vue 3)
const estado = new Proxy({ count: 0 }, {
  set(alvo, chave, valor) {
    const anterior = alvo[chave];
    alvo[chave] = valor;
    console.log(\`\${chave}: \${anterior} -&gt; \${valor} (re-renderizaria aqui)\`);
    return true;
  },
});
estado.count = 5; // loga a mudanca: a UI reativa nasce desta interceptacao</pre>
<h2>Adapter e Singleton (quase invisíveis, sempre presentes)</h2>
<p>O <strong>Adapter</strong> traduz a interface crua de um sistema externo para os tipos do seu domínio: a API responde <code>{ user_name, created_at }</code>, seu código consome <code>{ nome, criadoEm: Date }</code> — e a tradução vive num lugar só. Quando a API muda, você ajusta o adaptador, não quarenta telas. O <strong>Singleton</strong> em JS moderno raramente é código: um <em>módulo ES importado</em> é avaliado uma única vez e compartilhado pelo grafo inteiro, então um <code>export const conexao = conectar()</code> já é singleton por construção. Logger, cliente HTTP configurado e cache global são os candidatos naturais — com o aviso de que singleton <em>esconde dependência</em>: teste que precisa dele isolado vai chorar; prefira injetar a instância quando testabilidade importar.</p>
<pre>// ADAPTER: API externa (snake_case, strings) → dominio (camelCase, tipos certos)
function adaptarUsuario(api) {
  return {
    id: api.user_id,
    nome: api.user_name,
    criadoEm: new Date(api.created_at), // string ISO vira Date de verdade
    ativo: api.is_active === 1,          // 1/0 da API vira boolean
  };
}
const usuario = adaptarUsuario({ user_id: 7, user_name: "ana", created_at: "2026-01-15T10:00:00Z", is_active: 1 });
usuario.criadoEm.getFullYear(); // 2026 — tipo de dominio, nao string crua

// SINGLETON via modulo: avaliado uma vez, compartilhado por todo o grafo
// export const logger = criarLogger({ nivel: "info" }); // em logger.js</pre>
<h2>Composição vence herança: HOCs, hooks e o fim das classes-base</h2>
<p>O ecossistema React conduziu o experimento definitivo: começar com herança de componentes e migrar em massa para <strong>composição</strong> — <em>Higher-Order Components</em> (função que recebe um componente e devolve um componente novo, como <code>withAuth</code>) e depois <strong>hooks</strong> (lógica com estado, testável e combinável: <code>useFetch</code>, <code>useDebounce</code>, <code>useLocalStorage</code>), substituindo o padrão antigo de <em>render props</em>. A regra generalizável: lógica compartilhada vira função/hooks/Strategy, nunca classe-base profunda — porque composição se mistura em qualquer combinação, enquanto herança tranca você numa única árvore genealógica.</p>
<pre>// HOC: funcao que embrulha um componente e devolve um novo (padrao classico)
const comPermissao = (Componente, papelNecessario) =&gt; (props) =&gt; {
  if (props.usuario?.papel !== papelNecessario) {
    return { tipo: "SemPermissao", props: {} }; // versao didatica sem JSX
  }
  return { tipo: Componente, props };           // o componente original, embrulhado
};

// Hook conceitual (a assinatura que o ecossistema padronizou):
// function useFetch(url) { estado + efeito + retorno [dados, carregando, erro] }
// → logica de busca reutilizada entre telas SEM classe-base alguma</pre>
<h2>Clean code específico de JS</h2>
<p>As regras que revisores cobram pelo nome em JS: <strong>nomes que declaram tipo</strong> — booleanos começam com <code>is/has/can/should</code> (<code>isAtivo</code>, <code>hasEstoque</code>), funções com verbos no infinitivo (<code>calcularTotal</code>); <strong>funções pequenas, uma responsabilidade</strong> — se precisa de <code>// etapa 1... etapa 2...</code> em comentários dentro dela, são três funções; <strong><em>early return</em></strong> (guard clauses) no lugar de <code>else</code> aninhado; <strong>parâmetros desestruturados</strong> (<code>function criar({ nome, email })</code>) como documentação viva da assinatura; e os dois operadores que o iniciante confunde: <code>??</code> só cai em <code>null/undefined</code> (preserva <code>0</code>, <code>""</code>, <code>false</code> legítimos — use-o para padrões), enquanto <code>?.</code> substitui cadeias defensivas <code>a &amp;&amp; a.b &amp;&amp; a.b.c</code> por uma leitura só.</p>
<pre>// guard clauses + nomes booleanos + parametro desestruturado:
function processarPedido({ id, itens, cupom }) {
  if (!id) return null;                          // guarda 1: identificador
  if (!itens?.length) return null;               // guarda 2: lista util (?. encurta)
  const temDesconto = Boolean(cupom?.valor);     // nome declara o tipo boolean
  const totalBruto = itens.reduce((acc, i) =&gt; acc + i.preco * i.qtd, 0);
  const desconto = temDesconto ? cupom.valor : 0;
  return { id, total: totalBruto - desconto, itensReservados: true };
}

// ?? versus || (a pegadinha numero um):
const config = { tentativas: 0, rotulo: "" };
const t1 = config.tentativas || 3;  // 3 — ERRADO se 0 era intencional
const t2 = config.tentativas ?? 3;  // 0 — correto: ?? so cai em null/undefined
const r1 = config.rotulo || "sem-rotulo"; // "" ainda cai aqui: caiu de proposito?</pre>
<h2>Arquitetura de pastas que escala (frontend)</h2>
<p>A estrutura que sobrevive a dez telas e dez devs: <strong>por domínio</strong> (<code>features/auth</code>, <code>features/catalogo</code>, <code>features/checkout</code>), cada feature dona dos seus componentes, hooks, services e tipos; <strong>shared/</strong> só com UI genérica sem conhecimento de domínio (<code>Button</code>, <code>Modal</code>); <strong>lib/</strong> com utilitários puros e testáveis. A regra de dependência é de mão única: feature → shared → lib; <em>nunca</em> o inverso (shared não conhece checkout — quem conhece compartilha). Sinais de degradação: pasta <code>utils/</code> com 80 arquivos sem nome de domínio, componente de 900 linhas importando de seis features, "arquivo de tipos global" que todo mundo edita.</p>
<pre>// mapa da arquitetura (dependencias apontam PRA DENTRO):
// src/
//   features/
//     auth/       components/ hooks/ services/ types.ts
//     catalogo/   ...
//     checkout/
//   shared/       ui/ (Button, Modal — zero regra de negocio)
//   lib/          utils puros (formatarMoeda, debounce) testaveis
// regra: feature -&gt; shared -&gt; lib; nunca shared -&gt; feature

// codigo que CHEIRA mal (o oposto):
// src/components/misc2/Thing.jsx (900 linhas, importa de 6 features, utils genericos)</pre>
<h2>Code review sênior: o roteiro de leitura</h2>
<p>Review bom não é caça a vírgula: é uma ordem de leitura. <strong>Correção</strong> primeiro (casos-limite: <code>null</code>, vazio, erro de rede, concorrência — o caminho infeliz existe e foi testado?); <strong>legibilidade</strong> (nomes dizem a verdade? comentários explicam <em>por quê</em>, nunca <em>o quê</em> — o código já diz o quê); <strong>testes</strong> (o código novo tem rede de segurança proporcional ao risco?); <strong>performance</strong> (loops, re-renders, memória retida); <strong>segurança</strong> (XSS, injection, secrets no bundle). Um PR que falha na correção não merece gastar minutos discutindo estilo — ordem de revisão é ordem de severidade.</p>
<pre>// exemplo de comentario BOM (explica o PORQUE, nao o O QUE):
// o servidor nao suporta transacao multi-requisicao: confirmamos o pedido
// somente apos o pagamento liquidar, senao o estoque vaza em cancelamentos
async function confirmarPedido(pedido) {
  const pagamento = await cobrar(pedido); // PORQUE: ver comentario acima
  if (!pagamento.aprovado) return null;    // guarda: nao reserva sem pagamento
  return reservarEstoque(pedido);
}</pre>
<div class="tip">💡 Padrão é vocabulário, não religião: use quando comunica intenção numa palavra ("isso é um Adapter"). Código sem padrão nenhum que três pessoas entendem rápido ganha de manifesto de patterns com um único leitor — e revisitá-lo com o time é parte do trabalho sênior.</div>
<div class="tip">⚠ Singleton escondido é dependência escondida: módulo global que todo mundo importa sem declarar torna teste isolado e refatoração um martírio. Quando o singleton for real (logger, conexão), <em>declare a dependência</em> recebendo-o por parâmetro/injeção e deixe o módulo só fabricar a instância única na borda do sistema.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente um Adapter que traduz o payload de uma API fictícia (<code>snake_case</code>, datas em string, flags 0/1) para tipos de domínio (<code>camelCase</code>, <code>Date</code>, booleanos) — e um teste manual mostrando que a tela só consome o formato de domínio.</li>
<li>Construa um Strategy de precificação com três estratégias (nenhuma, percentual, frete grátis condicionado) e troque entre elas por configuração, sem um único <code>if/else</code> de desconto no código que chama.</li>
<li>Refatore uma função com escada de <code>else</code> para guard clauses + parâmetro desestruturado + <code>??</code> onde <code>0</code> é válido; coloque um caso <code>{ tentativas: 0 }</code> no topo para provar que o padrão antigo quebrava e o novo não.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Module, Factory, Observer, Strategy, Singleton, Adapter e Proxy são os padrões vivos do JS — nascidos da linguagem, não transplantados de Java.</li>
<li>Observer desacopla produtor de consumidor; Proxy intercepta acesso e sustenta reatividade (Vue 3) ao custo de desempenho no caminho quente.</li>
<li>Adapter confina a sujeira da API externa num lugar só; Singleton moderno é o módulo ES avaliado uma vez.</li>
<li>Composição (HOCs, hooks, funções) vence herança profunda: combine comportamentos, não estenda genealogias.</li>
<li>Clean code JS: <code>is/has/can</code>, verbos em funções, <em>early return</em>, parâmetros desestruturados, <code>??</code> para padrões e <code>?.</code> para cadeias seguras.</li>
<li>Arquitetura por domínio (features→shared→lib) e review em ordem correção→legibilidade→testes→performance→segurança.</li>
</ul>`,
  'js-14': `<p><strong>Nesta aula, você vai aprender</strong> o pacote completo de qualidade em JavaScript profissional: a pirâmide prática de testes (unitários com Vitest/Jest, integração com Testing Library, E2E com Playwright/Cypress, contratos com MSW), os quatro vilões de memória, as métricas oficiais <strong>Web Vitals</strong> (LCP, INP, CLS) medidas em campo e em laboratório, e a segurança de frontend não negociável. Isso importa porque código sem rede de segurança é dívida com juros, e performance sem medição é opinião. A aula fecha o curso JS com o padrão de entrega sênior: testes em segundos, métricas reais de usuários reais, memória sob controle e nenhum segredo vazado no bundle.</p>
<h2>A pirâmide prática de testes</h2>
<p>A distribuição que equilibra velocidade, confiança e custo de manutenção: <strong>~70% unitários</strong> (lógica pura — utils, reducers, services — rodando em milissegundos com Vitest ou Jest, com mocks via <code>vi.mock</code> e espiões sobre funções), <strong>~20% de integração</strong> (componente + interações, com Testing Library: renderizar → consultar por <em>role/label</em> → agir → afirmar — testa <em>comportamento visível</em>, nunca implementação interna, o mantra do RTL), <strong>~10% E2E</strong> (Playwright/Cypress dirigindo um navegador real nos fluxos críticos de negócio — poucos, lentos e deliberados) e <strong>testes de contrato com MSW</strong>, que simulam a API com cenários controlados (sucesso, 500, lento, vazio) sem depender do backend de verdade. Pirâmide invertida (mil E2E, zero unit) é o retrato clássico da equipe com medo de deploy: tudo lento, tudo frágil, nada rápido o bastante para rodar em cada commit.</p>
<pre>// UNITARIO (Vitest/Jest): funcao pura, assert direto, milissegundos
import { describe, it, expect } from "vitest";
describe("calcularTotal", () =&gt; {
  it("aplica desconto percentual", () =&gt; {
    expect(aplicarDesconto(200, 0.1)).toBe(180);
  });
  it("ignora desconto negativo (guarda)", () =&gt; {
    expect(aplicarDesconto(100, -0.5)).toBe(100);
  });
});

// INTEGRACAO (Testing Library): comportamento, nao implementacao
// const { getByRole, getByLabelText } = render(&lt;FormularioBusca /&gt;);
// await userEvent.type(getByLabelText(/buscar/i), "teclado");
// expect(getByRole("list")).toBeInTheDocument(); // o que o USUARIO veria</pre>
<h2>MSW: o mock de API que salva o frontend</h2>
<p>O <strong>Mock Service Worker</strong> intercepta requisições de rede no nível certo e responde com cenários seus — em teste, em desenvolvimento e até em demo sem backend. O ganho estratégico é <em>determinismo</em>: o cenário "servidor devolve 500" deixa de ser sorte de ambiente e vira um botão que você aperta. Um handler MSW típico mapeia <code>GET /api/users</code> para uma resposta JSON; os cenários de borda (lento, vazio, erro) são <em>overrides</em> por teste. Quem testa só o caminho feliz contra a API real de homologação descobre os caminhos infelizes em produção, com usuário.</p>
<pre>// MSW: handlers de API simulada (teste e dev rodam sem backend real)
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/users", () =&gt; {
    return HttpResponse.json([
      { id: 1, nome: "Ana" },
      { id: 2, nome: "Bia" },
    ]);
  }),
  http.get("/api/erro", () =&gt; {
    return HttpResponse.json({ erro: "indisponivel" }, { status: 500 });
  }),
  // cenarios testaveis: success, 500, slow (HttpResponse com delay), empty []
];

// no teste: o fetch real bate no handler; no override, simula o 500 sem tocar no codigo</pre>
<h2>Memória: os quatro vilões (e o antídoto de cada um)</h2>
<p>Vazamento em JS é sistematicamente <em>referência retida</em>: (1) <strong>listeners não removidos</strong> — <code>addEventListener</code> sem <code>removeEventListener</code> no unmount mantém o handler (e tudo que ele captura) vivo para sempre; antídoto moderno: registrar com <code>AbortSignal</code> do <code>AbortController</code> e abortar no cleanup. (2) <strong>timers esquecidos</strong> — <code>setInterval</code> órfão segue disparando com o componente morto; limpe no cleanup (<code>clearInterval</code>). (3) <strong>closures/caches sem limite</strong> — um <code>Map</code> que só cresce; imponha teto (LRU) ou invalidação. (4) <strong>DOM detached</strong> — elemento removido da tela mas referenciado por variável JS continua ocupando heap; solte a referência junto com a remoção. Diagnóstico: snapshots de heap no DevTools antes/depois de exercitar a ação suspeita (aula js-10 detalha o fluxo).</p>
<pre>// ciclo de vida completo: monta com AbortController, desmonta abortando:
function montarPainel(el) {
  const controlador = new AbortController();
  const { signal } = controlador;
  el.addEventListener("click", () =&gt; console.log("clicou"), { signal }); // morre com o abort
  const timer = setInterval(() =&gt; console.log("tick"), 1000); // id p/ limpar depois
  return function desmontar() {
    controlador.abort();   // remove listeners de uma vez
    clearInterval(timer);  // e o relogio tambem
    el.replaceChildren();  // solta o DOM: nada de referencia orfa
  };
}</pre>
<h2>Web Vitals: as métricas oficiais do Google</h2>
<p>Três métricas de campo definem a experiência percebida — e o ranking de busca. <strong>LCP</strong> (Largest Contentful Paint): tempo até o maior elemento visível pintar; alvo &lt;&nbsp;2,5&nbsp;s — otimiza imagem <em>above-the-fold</em>, preload do hero, CDN próxima. <strong>INP</strong> (Interaction to Next Paint): tempo entre o clique/toque e a próxima pintura em resposta; alvo &lt;&nbsp;200&nbsp;ms — quebra long tasks (aula js-10), debounce de handlers pesados. <strong>CLS</strong> (Cumulative Layout Shift): quanto a página "pula" enquanto carrega; alvo &lt;&nbsp;0,1 — reserve espaço com <code>width/height</code> em imagens/iframes e <code>font-display: swap</code>. Ao redor: <strong>TTFB</strong> (tempo até o primeiro byte — backend/CDN) e <strong>FCP</strong> (first contentful paint). Duas origens de medição, ambas obrigatórias: <em>lab</em> (Lighthouse na sua máquina — rápido, controlado, otimista) e <em>field</em> (dados reais de usuários via CrUX/RUM — lentos, sujos, verdadeiros).</p>
<pre>// RUM com a biblioteca web-vitals: mede o usuario REAL, nao sua maquina
import { onLCP, onINP, onCLS, onTTFB } from "web-vitals";

function relatar(metrica) {
  // envia para seu endpoint de analytics (beacon: sobrevive ao unload da pagina)
  navigator.sendBeacon("/api/vitals", JSON.stringify({
    nome: metrica.name,        // LCP | INP | CLS | TTFB
    valor: metrica.value,
    rota: location.pathname,   // priorize por rota!
    dispositivo: /Mobi/.test(navigator.userAgent) ? "mobile" : "desktop",
  }));
}
onLCP(relatar); onINP(relatar); onCLS(relatar); onTTFB(relatar);</pre>
<h2>CLS e LCP na prática: reservas e prioridades</h2>
<p>As correções mais baratas e de maior retorno são estruturais, não algorítmicas. Para CLS: toda imagem e iframe ganham dimensões declaradas (o navegador reserva o retângulo antes do download), fontes usam <code>font-display: swap</code> (troca de FOUT por salto), e conteúdo injetado por JS acima da dobra espera espaço reservado. Para LCP: o elemento heróico (imagem do topo, título principal) recebe <code>fetchpriority="high"</code> e preload, o resto das imagens sai do caminho crítico com <code>loading="lazy"</code>. Para INP: long tasks fatiadas (js-10) e handlers enxutos — debounce no que espera, throttle no que repete.</p>
<pre>// HTML que respeita LCP e CLS (sem um byte de JS):
// &lt;img src="/hero.webp" width="1200" height="630" fetchpriority="high" alt=""&gt;
// &lt;img src="/foto-secundaria.webp" width="800" height="600" loading="lazy" alt=""&gt;
// width/height = espaco reservado (CLS zero); fetchpriority = LCP nao espera;
// loading=lazy = o resto so baixa quando perto da dobra

// JS: latest hunting de long tasks enquanto o INP nao melhora
// new PerformanceObserver((lista) =&gt; lista.getEntries().forEach(console.debug))
//   .observe({ type: "longtask", buffered: true });</pre>
<h2>Segurança de frontend: não negociável</h2>
<p>Quatro fronteiras protegem o cliente. <strong>XSS</strong>: nunca <code>innerHTML</code> com input do usuário (js-5); o que precisar de HTML rico passa por sanitização (DOMPurify) e por uma <i>Content-Security-Policy</i> que limita de onde scripts podem vir. <strong>CSRF</strong>: cookies com <code>SameSite</code> + token anti-CSRF nas mutações. <strong>Secrets</strong>: <em>tudo que entra no bundle é público</em> — quem lê o JS baixa suas chaves; segredo mora no servidor, sempre (chave de API pública com escopo mínimo é a única exceção tolerável, e mesmo ela merece teto de uso). <strong>Supply chain</strong>: dependências são código de terceiro rodando no seu processo — <code>npm audit</code>, Dependabot/renovate e pinagem via lockfile são higiene básica, não paranoia.</p>
<pre>// o bundle e PUBLICO: estas linhas jamais pertencem ao frontend
// const CHAVE_SECRETA = "sk-...";            // vaza na hora em que o JS baixa
// fetch(url, { headers: { Authorization: \`Bearer \${chave}\` } });

// correto: o servidor assina/tokeniza; o cliente carrega um token de sessao curto
// + npm audit (CI) + Dependabot: vulnerabilidade em dependencia vira issue, nao incidente</pre>
<div class="tip">💡 Fecho JS sênior: o padrão de entrega é código que (1) tem testes que rodam em segundos, (2) passa nos Web Vitals com dados <em>reais</em> de usuários, (3) não vaza memória em ciclos de abrir/fechar e (4) não expõe segredo no bundle. O resto é hobby bem-intencionado.</div>
<div class="tip">⚠ Laboratório mente: sua máquina rápida com fibra não representa o usuário 4G com aparelho modesto. Otimizar só pelo Lighthouse local é otimizar para você mesmo — RUM (dados de campo) decide <em>onde</em> a dor mora, o laboratório só confirma que a cura funcionou.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva três testes unitários (Vitest/Jest) para uma função de cálculo com guarda de entrada, um de integração com Testing Library consultando por role/label, e monte dois handlers MSW (sucesso e erro 500) provando que a tela trata os dois sem tocar no backend.</li>
<li>Instrumente uma página com <code>onLCP/onINP/onCLS</code> da biblioteca web-vitals enviando via <code>sendBeacon</code> com rota e dispositivo; rode o fluxo principal num aparelho/condição realista e identifique qual métrica está fora da meta.</li>
<li>Crie o ciclo montar/desmontar de um widget com <code>AbortController</code> + <code>clearInterval</code> + limpeza de DOM; monte e desmonte 50 vezes, tire dois snapshots de heap no DevTools e prove que o número de listeners/objetos retidos volta ao baseline.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pirâmide prática: ~70% unitários rápidos, ~20% integração por comportamento (RTL: role/label), ~10% E2E nos fluxos críticos.</li>
<li>MSW transforma a API em cenários determinísticos — sucesso, 500, lento e vazio viram botões, não ambiente.</li>
<li>Memória vaza por referência retida: listeners, timers, caches sem teto e DOM detached — antídoto é cleanup na desmontagem.</li>
<li>Web Vitals: LCP &lt; 2,5&nbsp;s, INP &lt; 200&nbsp;ms, CLS &lt; 0,1; some TTFB/FCP — meça em lab <em>e</em> em campo (CrUX/RUM).</li>
<li>CLS se previne com espaço reservado (<code>width/height</code>); LCP com prioridade no hero; INP com tarefas fatiadas.</li>
<li>Segurança: XSS fora via <code>textContent</code>/sanitização+CSP, CSRF com SameSite/token, segredo jamais no bundle, <code>npm audit</code> em CI.</li>
</ul>`
};

