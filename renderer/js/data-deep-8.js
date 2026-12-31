/* Aulas completas (deep) — HTML/CSS, TypeScript, React, Node/API */
const DEEP_CONTENT_8 = {
'hc-1': `<p><strong>Nesta aula, você vai aprender...</strong> a escrever HTML semântico de verdade: separar estrutura de aparência, usar landmarks e headings na ordem certa, montar formulários acessíveis com <code>label</code>, e aplicar atributos essenciais como <code>alt</code>, <code>rel</code> e <code>meta viewport</code> sem depender de divs genéricas.</p>
<h2>HTML descreve o que algo é, não como ele parece</h2>
<p>Pense no HTML como a planta baixa de uma casa e no CSS como a decoração: a planta diz onde ficam quarto, cozinha e banheiro; a pintura não muda a função dos cômodos. Quando você envolve tudo em <code>&lt;div&gt;</code>, constrói uma casa sem portas nomeadas: visualmente pode até parecer pronta, mas ninguém — nem leitor de tela, nem buscador, nem outro desenvolvedor — sabe o que cada espaço é. A regra de ouro da web separa responsabilidades: <strong>HTML estrutura, CSS apresenta, JavaScript comporta</strong>. Essa separação não é purismo: ela permite trocar o visual inteiro sem reescrever o conteúdo, permite que tecnologias assistivas naveguem pela página e permite que o Google entenda hierarquia sem adivinhar.</p>
<p>Um documento válido começa declarando o tipo e o idioma, porque isso afeta quebra de linha, pronúncia em leitores de tela e indexação. O <code>lang="pt-BR"</code> não é enfeite: ele avisa ao navegador e às ferramentas como tratar o texto. Dentro do <code>&lt;head&gt;</code> ficam metadados invisíveis; dentro do <code>&lt;body&gt;</code>, apenas o conteúdo que o visitante vê.</p>
<pre>// Anatomia mínima e correta de uma página
&lt;!doctype html&gt;
&lt;html lang="pt-BR"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt; // charset primeiro: sem ele, acentos quebram (ç vira ü)
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt; // obrigatório no mobile
  &lt;title&gt;Minha Loja — Página inicial&lt;/title&gt; // único por página, usado por SEO e abas
&lt;/head&gt;
&lt;body&gt;
  &lt;header&gt;...&lt;/header&gt; // topo: logo, busca, navegação principal
  &lt;main&gt;...&lt;/main&gt;     // conteúdo ÚNICO da página (um só por documento)
  &lt;footer&gt;...&lt;/footer&gt; // rodapé: copyright, links institucionais
&lt;/body&gt;
&lt;/html&gt;</pre>
<h2>Tags semânticas: o vocabulário certo para cada coisa</h2>
<p>Toda tag semântica carrega significado incorporado. <code>&lt;header&gt;</code> introduz uma seção ou a página; <code>&lt;nav&gt;</code> reúne links de navegação; <code>&lt;main&gt;</code> marca o conteúdo principal e deve aparecer uma única vez; <code>&lt;article&gt;</code> é conteúdo independente e reutilizável, como um post, um produto ou um comentário; <code>&lt;section&gt;</code> agrupa conteúdo temático com título próprio; <code>&lt;aside&gt;</code> traz conteúdo tangencial, como uma barra lateral; <code>&lt;footer&gt;</code> encerra a seção ou a página. <code>&lt;figure&gt;</code> com <code>&lt;figcaption&gt;</code> liga imagem e legenda como uma unidade.</p>
<pre>&lt;header&gt;   // cabeçalho da página ou da seção
&lt;nav&gt;      // navegação (menus, trilhas)
&lt;main&gt;     // conteúdo principal — 1 por página!
&lt;article&gt;  // conteúdo independente (post, card de produto)
&lt;section&gt;  // seção temática com título &lt;h2&gt;
&lt;aside&gt;    // lateral tangencial (sidebar, publicidade)
&lt;footer&gt;   // rodapé da página ou da seção
&lt;figure&gt;   // imagem + legenda como unidade
  &lt;img src="grafico.png" alt="Vendas subiram 20% em maio"&gt;
  &lt;figcaption&gt;Vendas de maio, comparadas a abril.&lt;/figcaption&gt;
&lt;/figure&gt;</pre>
<p>A analogia útil é a de um currículo: quando cada parágrafo tem um título claro (<em>Experiência</em>, <em>Formação</em>), qualquer pessoa lê rápido. Headings fazem isso pela página. Use <code>&lt;h1&gt;</code> uma vez para o título principal e desça um nível por vez — <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code> — sem pular de <code>&lt;h1&gt;</code> direto para <code>&lt;h4&gt;</code>. Pular níveis não deixa a fonte maior por acaso: quebra o sumário lógico que leitores de tela e buscadores usam para navegar. Tamanho visual é trabalho do CSS, não da hierarquia.</p>
<div class="tip">💡 Antes de escrever uma <code>&lt;div&gt;</code>, pergunte: "o que isto É?" Se a resposta for "cabeçalho", "menu" ou "artigo", existe uma tag semântica para isso. Div fica para agrupamentos puramente visuais, sem significado próprio.</div>
<h2>Formulários bem feitos: label, tipo certo e validação nativa</h2>
<p>Formulário é onde o usuário entrega dados — e onde mais acessibilidade falha. Todo campo precisa de <code>&lt;label for="..."&gt;</code> apontando para o <code>id</code> do input: clicar no rótulo focaliza o campo, leitores de tela anunciam o nome do campo e o código fica clicável em área maior. O atributo <code>type</code> certo faz o navegador validar e escolher o teclado adequado no celular: <code>email</code>, <code>number</code>, <code>tel</code>, <code>date</code> e <code>password</code> valem mais que qualquer validação improvisada. Some <code>required</code>, <code>min</code>, <code>maxlength</code> e <code>autocomplete</code> e você ganha validação nativa de graça, antes de qualquer JavaScript rodar.</p>
<pre>&lt;form action="/cadastro" method="post"&gt;
  &lt;label for="nome"&gt;Nome completo&lt;/label&gt;
  &lt;input id="nome" name="nome" type="text" required autocomplete="name"&gt;

  &lt;label for="email"&gt;E-mail&lt;/label&gt;
  &lt;input id="email" name="email" type="email" required autocomplete="email"&gt;

  &lt;label for="idade"&gt;Idade&lt;/label&gt;
  &lt;input id="idade" name="idade" type="number" min="18" max="120"&gt;

  &lt;label for="plano"&gt;Plano&lt;/label&gt;
  &lt;select id="plano" name="plano"&gt;
    &lt;option value="free"&gt;Grátis&lt;/option&gt;
    &lt;option value="pro"&gt;Profissional&lt;/option&gt;
  &lt;/select&gt;

  &lt;label for="msg"&gt;Mensagem&lt;/label&gt;
  &lt;textarea id="msg" name="msg" rows="4"&gt;&lt;/textarea&gt;

  &lt;button type="submit"&gt;Enviar&lt;/button&gt; // submit explícito, nunca adivinhe o padrão
&lt;/form&gt;</pre>
<p>Detalhes que separam formulário amador de profissional: o <code>name</code> é o que o servidor recebe, então escolha nomes estáveis como <code>email</code>, não <code>campo1</code>. <code>autocomplete</code> com valores como <code>name</code>, <code>email</code> e <code>street-address</code> permite que o navegador preencha por você — menos digitação, menos erro. E <code>&lt;button type="submit"&gt;</code> explícito evita o susto clássico de um botão dentro de formulário recarregar a página sem intenção, ou de um botão fora dela não fazer nada.</p>
<h2>Atributos essenciais: imagens, links e segurança</h2>
<p>Imagem sem <code>alt</code> é uma caixa-preta para quem não enxerga a tela e para o índice do Google. O texto alternativo descreve o conteúdo informativo da imagem — não decore com "foto de", descreva o que ela comunica. Link com <code>target="_blank"</code> abre nova aba, mas sem <code>rel="noopener noreferrer"</code> a página aberta pode acessar a sua via <code>window.opener</code>: um risco real de segurança conhecido como <em>tabnabbing</em>. Por fim, <code>meta charset</code> e <code>meta viewport</code> são as duas primeiras linhas de qualquer página séria: a primeira garante acentuação correta, a segunda diz ao celular para não encolher a página desktop em miniatura ilegível.</p>
<pre>// Imagem acessível: alt descreve a INFORMAÇÃO, não a decoração
&lt;img src="foto-loja.jpg" alt="Fachada da loja com vitrine de roupas coloridas"&gt;

// Link externo: nova aba SEMPRE com noopener (segurança)
&lt;a href="https://exemplo.com" target="_blank" rel="noopener noreferrer"&gt;Saiba mais&lt;/a&gt;

// Link interno: sem target, mesma aba (padrão correto)
&lt;a href="/produtos"&gt;Ver produtos&lt;/a&gt;

// Metadados que nunca faltam
&lt;meta charset="UTF-8"&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</pre>
<div class="tip">⚠ Erros que reprovam qualquer página profissional: imagem sem <code>alt</code>, input sem <code>label</code>, <code>target="_blank"</code> sem <code>rel="noopener"</code> e vários <code>&lt;h1&gt;</code>. São detalhes de uma linha que custam acessibilidade, SEO e segurança.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva uma página antiga feita só de <code>&lt;div&gt;</code>s usando <code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code>, <code>aside</code> e <code>footer</code>, com um único <code>&lt;h1&gt;</code> e headings em cascata sem pular níveis.</li>
<li>Crie um formulário de cadastro com nome, e-mail, idade, plano (select) e mensagem (textarea): todo input com <code>label for</code>, tipos corretos, <code>required</code>, <code>min</code> onde fizer sentido e <code>autocomplete</code> adequado.</li>
<li>Adicione uma imagem com <code>alt</code> descritivo e um link externo com <code>target="_blank"</code> e <code>rel="noopener noreferrer"</code>; valide no navegador que nenhum acento quebra (charset) e que o layout não é miniaturizado no celular (viewport).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>HTML estrutura, CSS apresenta e JavaScript comporta: separar essas três camadas é o primeiro princípio da web.</li>
<li>Tags semânticas (<code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code>, <code>aside</code>, <code>footer</code>, <code>figure</code>) sustentam SEO, acessibilidade e leitura humana; <code>main</code> aparece uma única vez.</li>
<li>Headings formam um sumário lógico: um <code>&lt;h1&gt;</code>, depois <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code>, sem pular níveis; tamanho é responsabilidade do CSS.</li>
<li>Formulário sério tem <code>label for</code> em todo campo, <code>type</code> correto, <code>name</code> estável, <code>autocomplete</code> e botão de submit explícito.</li>
<li><code>alt</code> em toda imagem informativa e <code>rel="noopener"</code> em todo <code>target="_blank"</code> são obrigatórios; <code>charset</code> e <code>viewport</code> abrem qualquer página.</li>
</ul>`,
'hc-2': `<p><strong>Nesta aula, você vai aprender...</strong> o coração do CSS: o box model e o <code>box-sizing</code>, os seletores que você usa todo dia, como a especificidade decide quem vence uma disputa, variáveis CSS para temas com uma linha, e unidades modernas como <code>rem</code> e <code>clamp()</code> — a base que sustenta Flexbox, Grid e responsividade.</p>
<h2>O box model: tudo na web é uma caixa dentro de outra caixa</h2>
<p>Cada elemento HTML renderiza como uma caixa com quatro camadas concêntricas, da mais interna para a mais externa: <code>content</code> (o conteúdo), <code>padding</code> (respiro interno), <code>border</code> (a moldura) e <code>margin</code> (o espaço até os vizinhos). A analogia é uma foto emoldurada: a imagem é o conteúdo, o passe-partout é o padding, a moldura é a border e a parede até a próxima foto é a margin. O problema clássico surge porque, por padrão, <code>width</code> vale só para o conteúdo: um elemento com <code>width: 200px</code>, <code>padding: 20px</code> e <code>border: 5px</code> mede 250px de fato, estourando layouts que você calculou como 200px. A correção de um reset é declarar <code>box-sizing: border-box</code> globalmente, para que width inclua padding e borda e o número que você escreve seja o número que você vê.</p>
<pre>// O reset que evita 80% dos bugs de largura:
* {
  box-sizing: border-box; // width passa a incluir padding + border
  margin: 0;              // remove margens padrão dos navegadores
  padding: 0;
}

// Com border-box: width: 200px mede 200px no total, mesmo com padding
.card {
  width: 200px;
  padding: 20px;   // não "estoura" mais: está DENTRO dos 200px
  border: 1px solid #333;
}</pre>
<p>Entender o box model muda como você depura: quando um elemento "não cabe", a pergunta certa não é "por que 100% estourou?", e sim "quanto padding e border estão somando além do esperado?". Com <code>border-box</code>, <code>width: 100%</code> significa exatamente o espaço do pai, e somar padding não quebra mais nada. É o primeiro ajuste de todo projeto profissional, antes de qualquer framework.</p>
<h2>Seletores: mira precisa para aplicar estilo no alvo certo</h2>
<p>Seletor é a pergunta "quais elementos?". Os básicos são a <code>classe</code> (reutilizável, a ferramenta principal), o <code>#id</code> (único na página, usar com parcimônia) e a <em>tag</em> (todos os elementos daquele tipo). Combinadores refinam a mira: espaço seleciona descendentes em qualquer profundidade, <code>&gt;</code> seleciona filhos diretos, e concatenar classes como <code>.btn.primary</code> exige as duas ao mesmo tempo — perfeito para variantes. Pseudo-classes como <code>:hover</code>, <code>:focus</code> e <code>:nth-child(2)</code> selecionam estados e posições, não tipos de elemento, e são indispensáveis para interatividade e para tabelas zebradas.</p>
<pre>.classe          { color: red; }   // classe: reutilizável, é o padrão
#id              { color: blue; }  // id: único na página, usar com parcimônia
div p            { margin: 0; }    // descendente: qualquer profundidade
div &gt; p        { margin: 0; }    // filho direto: só o primeiro nível
a:hover          { color: green; } // estado hover do mouse
input:focus      { outline: 2px solid blue; } // foco de teclado (nunca remover sem substituir)
.btn.primary     { font-weight: bold; } // duas classes ao mesmo tempo = variante
tr:nth-child(2)  { background: #eee; } // posição: tabelas zebradas com :nth-child(even)</pre>
<p>Na prática diária, 90% do seu CSS usa classes. IDs servem para âncoras e JavaScript, não para estilo pesado — porque um id tem força demais e não se repete. Tags como <code>div</code> e <code>p</code> combinam bem com reset e tipografia global, mas evite estilizar por tag quando um contexto maior está em jogo: <code>div p</code> acerta lugares que você não previu. Prefira classes com nome que descreve o papel (<code>.cartao-produto</code>, <code>.botao-primario</code>), não a aparência (<code>.vermelho-grande</code>): quando o design mudar, o nome continua fazendo sentido.</p>
<h2>Especificidade: quem vence quando dois estilos brigam</h2>
<p>Quando duas regras tentam dar cores diferentes ao mesmo elemento, o navegador não escolhe "a última que escreveu" por capricho: ele soma pontos. Um estilo inline vale 1000, um id vale 100, uma classe vale 10, uma tag vale 1. Em empate de pontos, a regra escrita por último vence — por isso a ordem do arquivo importa quando a força é igual. Essa aritmética explica o bug clássico "mudei a cor e nada aconteceu": sua classe (10) perdeu para um id (100) definido em outro lugar. E explica também por que <code>!important</code> é veneno: ele quebra a aritmética e obriga todo mundo a gritar mais alto na próxima vez.</p>
<pre>// A matemática da especificidade (o maior número vence):
style inline = 1000   // &lt;p style="color: red"&gt;
#id          =  100   // #titulo { color: blue; }
.classe      =   10   // .titulo { color: green; }
tag          =    1   // p { color: black; }

#p.split .titulo = 110 // ids e classes somam: 100 + 10

// !important: escape de emergência, quase nunca
p { color: red !important; } // vence tudo, mas polui a cascata</pre>
<div class="tip">⚠ Se você precisa de <code>!important</code> com frequência, o problema não é a cor: é a arquitetura. Volte um passo, simplifique os seletores (menos ids para estilo, menos aninhamento) e deixe a especificidade trabalhar para você, não contra.</div>
<h2>Variáveis CSS: um knob para mudar o tema inteiro</h2>
<p>Custom properties — as famosas variáveis CSS — são valores nomeados definidos em <code>:root</code> (o elemento raiz, o <code>&lt;html&gt;</code>) e consumidos com <code>var()</code>. A analogia é o botão de volume de um aparelho: em vez de ajustar cada alto-falante, você gira um botão só e tudo muda junto. É exatamente assim que este app troca de tema: variáveis para cores e raios, uma classe no <code>body</code> para alternar o conjunto, e zero JavaScript mexendo em estilo elemento por elemento. Variáveis também podem morar em um componente só, criando um mini-tema local reutilizável.</p>
<pre>:root {
  --cor-principal: #7c6cff;  // roxo do tema claro
  --cor-fundo: #ffffff;
  --raio: 12px;
  --espaco: 1rem;
}
body.escuro {                // trocar a classe muda TUDO de uma vez
  --cor-principal: #22ff66;
  --cor-fundo: #121212;
}
.botao {
  background: var(--cor-principal);
  border-radius: var(--raio);
  padding: var(--espaco);
}</pre>
<div class="tip">💡 Tema escuro em uma linha de classe no <code>body</code> não é mágica: é cascata. Variáveis definidas em <code>:root</code> descem para todos os elementos, e redefinir a variável em um escopo menor muda só aquele subtree — o mesmo truque serve para temas por seção.</div>
<h2>Unidades modernas: responsivo sem media query</h2>
<p><code>px</code> é absoluto e ignora a preferência de fonte do usuário; <code>rem</code> é relativo à fonte da raiz (<code>html</code>, normalmente 16px), então <code>1.5rem</code> são 24px — e se o usuário aumenta a fonte base por acessibilidade, seu layout escala junto, como deveria. <code>em</code> é relativo ao pai, útil para componentes que crescem com o contexto. <code>vw</code> e <code>vh</code> são porcentagens da viewport, e <code>%</code> é relativo ao pai. A estrela moderna é <code>clamp(mínimo, ideal, máximo)</code>: ela trava um valor entre um piso e um teto, fluindo no meio — tipografia fluida e larguras que respiram sem uma única media query.</p>
<pre>rem  → relativo à fonte raiz (16px padrão): acessível, recomendado
em   → relativo ao elemento pai (componentes que escalam juntos)
vh/vw → 1% da altura/largura da viewport
%    → relativo ao pai

h1 { font-size: clamp(1.8rem, 5vw, 3.5rem); }  // piso, fluido, teto: sem media query!
.caixa { width: clamp(300px, 90%, 800px); }    // nunca menor que 300, nunca maior que 800</pre>
<div class="tip">💡 Regra prática: fontes e espaçamentos em <code>rem</code> (respeitam a preferência do usuário), larguras flexíveis em <code>%</code> ou <code>clamp()</code>, e <code>px</code> reservado para bordas de 1px e detalhes finos. Misturar as três com intenção é design system, não bagunça.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um card com <code>box-sizing: border-box</code> global, <code>width: 320px</code>, padding generoso e borda; confirme no DevTools que o elemento mede exatamente 320px de largura total.</li>
<li>Monte uma galeria com seletores combinados: <code>div &gt; figure</code> para filhos diretos, <code>.galeria figcaption</code> para descendentes, <code>figure:hover</code> para o estado e <code>figure:nth-child(even)</code> para zebrar — sem usar ids para estilo.</li>
<li>Defina variáveis <code>--cor-principal</code>, <code>--cor-fundo</code> e <code>--raio</code> em <code>:root</code>, crie um tema escuro trocando só as variáveis sob <code>body.escuro</code> e use <code>clamp()</code> no título principal e na largura do container.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Box model = conteúdo + padding + borda + margem; comece todo projeto com <code>* { box-sizing: border-box; }</code> para que width seja o tamanho real.</li>
<li>Classes são a ferramenta padrão de seleção; ids são únicos e fortes demais para estilo; combinadores (<code>div p</code>, <code>div &gt; p</code>) e pseudo-classes (<code>:hover</code>, <code>:focus</code>, <code>:nth-child</code>) refinam a mira.</li>
<li>Especificidade é aritmética: inline 1000, id 100, classe 10, tag 1; em empate, a última regra vence — e <code>!important</code> deve ser emergência, não rotina.</li>
<li>Variáveis CSS em <code>:root</code> mais uma classe de tema no <code>body</code> trocam o visual inteiro com uma linha: é o mecanismo por trás de temas claros e escuros.</li>
<li><code>rem</code> respeita a fonte do usuário, <code>%</code> e <code>vw/vh</code> são relativos ao pai e à tela, e <code>clamp(mín, ideal, máx)</code> entrega fluidez responsiva sem media queries.</li>
</ul>`,
'hc-3': `<p><strong>Nesta aula, você vai aprender...</strong> a montar layouts profissionais com os dois sistemas modernos do CSS: Flexbox para uma dimensão (linha <em>ou</em> coluna) e Grid para duas dimensões (linhas <em>e</em> colunas), quando usar cada um, como desenhar um layout de app completo com <code>grid-template-areas</code> e como posicionar elementos com <code>relative</code>, <code>absolute</code>, <code>fixed</code>, <code>sticky</code> e <code>z-index</code>.</p>
<h2>Flexbox: uma dimensão de cada vez, com alinhamento cirúrgico</h2>
<p>Flexbox organiza itens ao longo de um único eixo — horizontal por padrão, vertical com <code>flex-direction: column</code>. Pense em um vagão de trem: os bancos se distribuem ao longo da linha, você pode grudá-los à esquerda, centralizá-los ou espalhá-los com espaço igual entre eles. As duas propriedades que destravam tudo são <code>justify-content</code> (distribui ao longo do eixo principal) e <code>align-items</code> (alinha no eixo cruzado). Some <code>gap</code> para espaçamento uniforme sem margin hack, <code>flex-wrap: wrap</code> para quebrar linhas quando faltar espaço e <code>flex: 1</code> nos itens para dividirem o espaço livre em partes iguais.</p>
<pre>.container {
  display: flex;
  justify-content: center;  // eixo principal: center | space-between | flex-start...
  align-items: center;      // eixo cruzado: center | stretch | baseline...
  gap: 16px;                // espaçamento moderno entre itens (sem margin!)
  flex-wrap: wrap;          // quebra para a próxima linha quando não cabe
}
.item { flex: 1; }          // ocupa uma fatia igual do espaço livre
.item-fixo { flex: 0 0 200px; } // não cresce, não encolhe: 200px sempre</pre>
<p>O truque do <code>flex: 1</code> merece um momento: ele é a abreviatura de <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code>, ou seja, "cresça proporcionalmente a partir de zero". Resultado: três itens com <code>flex: 1</code> dividem o contêiner em terços exatos, independentemente do conteúdo. Para uma barra de navegação, o padrão profissional é <code>justify-content: space-between</code>: logo de um lado, links do outro, e o meio vazio é proposital — respiro visual de graça.</p>
<h2>Grid: duas dimensões, a planta baixa da página inteira</h2>
<p>Se Flexbox é o vagão de trem, Grid é a cidade: ruas verticais e horizontais definindo quarteirões onde cada elemento se encaixa. Você declara trilhas de colunas e linhas com <code>grid-template-columns</code> e <code>rows</code>, usa a unidade <code>fr</code> (fração do espaço livre) para proporções e <code>gap</code> para o respiro entre trilhas. A função <code>repeat(3, 1fr)</code> cria três colunas iguais sem repetir código. E o par <code>repeat(auto-fill, minmax(250px, 1fr))</code> é a fórmula mágica de galerias responsivas: o navegador adiciona tantas colunas de no mínimo 250px quanto couberem, sem media query alguma.</p>
<pre>.grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  // 3 colunas iguais
  gap: 20px;
}
// responsivo SEM media query — uma linha resolve:
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
// em celular vira 1 coluna, em desktop 3 ou 4 — automaticamente</pre>
<div class="tip">💡 A unidade <code>fr</code> é fração do espaço livre, não largura fixa: <code>200px 1fr</code> significa "200px fixos e o resto é seu". Combinar fixo + fluido é a receita de quase todo layout real.</div>
<h2>Quando usar cada um (e quando misturar os dois)</h2>
<p>A regra mnemônica é simples: <strong>uma dimensão, Flexbox; duas dimensões, Grid</strong>. Barra de navegação, alinhar um ícone com um texto, centralizar um botão num card: Flexbox. Layout de página, dashboard, galeria de cards que precisa alinhar linhas e colunas ao mesmo tempo: Grid. E o segredo dos layouts maduros é que você mistura sem culpa: o esqueleto da página é Grid, e dentro de cada célula um Flexbox alinha o conteúdo. São complementares, não concorrentes.</p>
<pre>// Resumo de bolso:
Flexbox → navegação, alinhar itens, toolbars, cards simples em linha
Grid    → layout de página, dashboards, galerias, áreas nomeadas
Mistura → Grid por fora (a planta), Flexbox por dentro (o móvel)</pre>
<h2>Layout completo de app: grid-template-areas</h2>
<p>Quando o layout tem regiões nomeadas — barra lateral, cabeçalho, conteúdo — a forma mais legível de declarar é <code>grid-template-areas</code>: você desenha o mapa com strings, como um plano de assentos de cinema. Acessibilidade e manutenção agradecem: qualquer pessoa lê o desenho e entende a página sem decifrar coordenadas. É o padrão de apps como este: sidebar fixa, header fino no topo e área principal rolável.</p>
<pre>.app {
  display: grid;
  grid-template-areas:
    "sidebar header"
    "sidebar main";
  grid-template-columns: 220px 1fr;  // sidebar fixa + resto fluido
  grid-template-rows: 40px 1fr;      // header fino + resto fluido
  height: 100vh;
}
.sidebar { grid-area: sidebar; }  // cada região se encaixa pelo nome
.header  { grid-area: header; }
main     { grid-area: main; overflow-y: auto; } // só o miolo rola</pre>
<div class="tip">⚠ Erro clássico de posicionamento: aplicar <code>z-index</code> esperando efeito sem <code>position</code>. <code>z-index</code> só funciona em elementos posicionados (e em filhos de flex/grid). Sem <code>position: relative/absolute/fixed/sticky</code>, o z-index é ignorado silenciosamente.</div>
<h2>Posicionamento: tirando elementos do fluxo (com responsabilidade)</h2>
<p>Por padrão, elementos vivem no fluxo normal: um empurra o outro. <code>position</code> permite sair dele com propósitos específicos. <code>relative</code> desloca o elemento em relação ao seu lugar natural — e, principalmente, vira a referência para filhos absolutos. <code>absolute</code> tira o elemento do fluxo e o posiciona em relação ao ancestral posicionado mais próximo (se nenhum houver, o <code>body</code>). <code>fixed</code> prende à viewport: menus no topo, modais, botão flutuante de chat. <code>sticky</code> é o híbrido elegante: rola junto até "grudar" num limite — cabeçalhos de tabela e barras de ação usam isso. Quem fica na frente nas sobreposições é decidido por <code>z-index</code>, maior valor por cima, sempre dentro do mesmo contexto de empilhamento.</p>
<pre>position: relative;  // referência para filhos absolutos (o "pai âncora")
position: absolute;  // fora do fluxo: sobreposto ao pai relativo mais próximo
position: fixed;     // preso à viewport: modais, menus fixos, FAB
position: sticky;    // rola até grudar: cabeçalho de seção/tabela
z-index: 10;         // quem fica na frente — só funciona com position!

// padrão de crachá sobre card:
.card { position: relative; }
.cracha { position: absolute; top: 8px; right: 8px; z-index: 2; }</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Monte uma barra de navegação Flexbox: logo à esquerda, links à direita com <code>space-between</code>, itens centralizados verticalmente com <code>align-items: center</code> e <code>gap</code> entre eles — sem nenhuma margin manual.</li>
<li>Crie uma galeria de cards com <code>repeat(auto-fill, minmax(250px, 1fr))</code> e confirme que ela vira 1 coluna no celular e várias no desktop sem escrever media query alguma.</li>
<li>Recrie o layout de um app com <code>grid-template-areas</code> (sidebar 220px, header 40px, main fluido e rolável) e posicione um crachá absoluto no canto de um card usando pai <code>relative</code> e <code>z-index</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Flexbox alinha em uma dimensão: <code>justify-content</code> no eixo principal, <code>align-items</code> no cruzado, <code>gap</code> para espaçamento e <code>flex: 1</code> para dividir o espaço livre igualmente.</li>
<li>Grid organiza duas dimensões: trilhas com <code>fr</code>, <code>repeat()</code> e a fórmula <code>repeat(auto-fill, minmax(250px, 1fr))</code> para galerias responsivas automáticas.</li>
<li>Regra prática: uma dimensão = Flexbox, duas dimensões = Grid; layouts maduros usam Grid por fora e Flexbox por dentro.</li>
<li><code>grid-template-areas</code> desenha o mapa da página com strings nomeadas — legível, manutenível e perfeito para esqueleto de app.</li>
<li>Posicionamento: <code>relative</code> é a âncora, <code>absolute</code> sai do fluxo, <code>fixed</code> prende à viewport, <code>sticky</code> gruda ao rolar — e <code>z-index</code> só funciona com <code>position</code>.</li>
</ul>`,
'hc-4': `<p><strong>Nesta aula, você vai aprender...</strong> a pensar mobile-first, escrever breakpoints que fazem sentido, servir imagens responsivas com <code>srcset</code> e <code>sizes</code>, criar efeitos modernos só de CSS — glassmorphism, animações de entrada e hovers suaves — e garantir a acessibilidade mínima que separa um site bonito de um site usável por todos.</p>
<h2>Mobile-first: construa para o menor ecrã e cresça com orgulho</h2>
<p>A ordem em que você escreve o CSS revela sua filosofia. <strong>Mobile-first</strong> significa começar pelo layout de uma coluna para celular e, com media queries de <code>min-width</code>, ir adicionando complexidade conforme a tela cresce. Há razões técnicas: é mais fácil expandir do simples para o complexo do que esconder o que não cabe depois; o CSS base fica menor e mais performático, algo que o usuário de rede móvel agradece; e você é forçado a priorizar o conteúdo essencial — o que é, no fundo, um exercício de design honesto. Desktop-first faz o inverso: projeta o layout grande e usa <code>max-width</code> para ir quebrando-o em pedaços menores, um caminho cheio de remendos quando a tela encolhe.</p>
<pre>/* base = mobile: 1 coluna, simples e rápida */
.grade { grid-template-columns: 1fr; }

/* telas maiores ganham colunas progressivamente */
@media (min-width: 768px) {
  .grade { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1200px) {
  .grade { grid-template-columns: repeat(4, 1fr); }
}</pre>
<p>Observe a direção das queries: <code>min-width</code> pergunta "a tela tem pelo menos isto?", uma pergunta aditiva — você soma regras sem desfazer as anteriores. É mais sustentável porque cada camada só precisa lidar com o que muda. Na prática profissional, combine mobile-first com as ferramentas fluidas da aula anterior (<code>clamp()</code>, <code>auto-fill</code>): muito do layout se adapta sozinho, e as media queries ficam para mudanças estruturais reais, como mostrar a sidebar ou trocar o menu por hambúrguer.</p>
<h2>Breakpoints padrão: onde a web muda de forma</h2>
<p>Breakpoints são os pontos de largura onde o layout muda de configuração. Não existe uma tabela universal sagrada — bons breakpoints nascem do conteúdo: quando a linha de texto fica longa demais ou as colunas apertam, ali é um breakpoint natural. Ainda assim, alguns valores viraram convenção de mercado e funcionam como ponto de partida sensato para qualquer projeto. Trate-os como hipótese a validar no seu conteúdo, não como dogma.</p>
<pre>640px   celular grande
768px   tablet (retrato)
1024px  laptop
1280px  desktop

// regra de ouro: o breakpoint vem do CONTEÚDO, não do aparelho.
// "quando o layout quebra" vale mais que "iPhone tem X px".</pre>
<h2>Imagens responsivas: o tamanho certo para cada tela</h2>
<p>Servir a mesma imagem de 3000px para um celular de 400px é jogar banda e bateria fora. A solução tem duas partes: <code>srcset</code> oferece ao navegador várias versões do mesmo arquivo com suas larguras declaradas (<code>400w</code>, <code>800w</code>…), e o atributo <code>sizes</code> diz quanto espaço a imagem ocupará na tela em cada situação — informação que permite ao navegador escolher a versão ideal sem baixar tudo para depois descartar. E mesmo sem <code>srcset</code>, uma regra defensiva é obrigatória: <code>img { max-width: 100%; height: auto; }</code> garante que nenhuma imagem transborde o contêiner.</p>
<pre>img { max-width: 100%; height: auto; } // nunca transborda o contêiner

// srcset: várias resoluções; sizes: quanto espaço ela ocupa
&lt;img src="foto-800.jpg"
     srcset="foto-400.jpg 400w, foto-800.jpg 800w, foto-1600.jpg 1600w"
     sizes="(max-width: 600px) 100vw, 50vw"
     alt="Equipe trabalhando no escritório"&gt;</pre>
<div class="tip">💡 O navegador escolhe sozinho a melhor versão de <code>srcset×sizes</code>: em rede boa e tela grande busca a maior, no celular com 4G econômico busca a menor. Você declara as opções; ele otimiza o download.</div>
<h2>Efeitos modernos em CSS puro (sem JavaScript!)</h2>
<p>Muito do que parece "movimento de app" é CSS declarado em poucas linhas. O <em>glassmorphism</em> imita vidro fosco: fundo semitransparente, <code>backdrop-filter: blur()</code> desfoqueando o que está atrás e uma borda clara de 1px simulando o reflexo da borda do vidro. Animações de entrada com <code>@keyframes</code> fazem elementos surgirem com fade e deslize — percepção de polimento imediata. E transições suaves em <code>hover</code> (elevação + sombra) dão feedback tátil: a interface "responde" ao mouse sem nenhum código de evento.</p>
<pre>/* glassmorphism: vidro fosco sobre qualquer fundo */
.vidro {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

/* animação de entrada: fade + deslize suave */
@keyframes aparecer {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
.card { animation: aparecer .35s ease; }

/* hover com elevação: feedback sem JavaScript */
.card { transition: transform .2s, box-shadow .2s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,.18); }</pre>
<div class="tip">💡 Transições em <code>transform</code> e <code>opacity</code> são as mais baratas para o navegador animar (vão direto para a GPU); animar <code>width</code>, <code>top</code> ou <code>margin</code> força recálculo de layout a cada frame. Prefira mover e desvanecer, não redimensionar.</div>
<h2>Acessibilidade mínima: beleza que não exclui ninguém</h2>
<p>Um site visualmente deslumbrante que uma pessoa com baixa visão não consegue ler falhou no trabalho básico. Quatro cuidados mínimos cobrem a maioria dos problemas reais: contraste de pelo menos 4.5:1 entre texto e fundo para textos normais; anel de foco visível ao navegar por teclado — nunca remova o <code>outline</code> sem colocar um substituto claro; alvos de toque com no mínimo 44×44px para dedos e controles precisos; e respeito a <code>prefers-reduced-motion</code>, a preferência do sistema que pede para reduzir animações de quem tem sensibilidade a movimento, como vertigem ou enxaqueca.</p>
<ul>
<li>Contraste adequado: 4.5:1 para texto normal, 3:1 para texto grande.</li>
<li>Foco visível: destaque claro em <code>:focus-visible</code>, nunca <code>outline: none</code> seco.</li>
<li>Alvo mínimo de toque: 44×44px em botões e links importantes.</li>
<li>Respeite <code>prefers-reduced-motion</code>: três linhas desligam animações para quem pediu.</li>
</ul>
<pre>/* gentileza em 3 linhas para quem pediu menos movimento */
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}

/* foco visível e elegante (substitui o outline padrão) */
:focus-visible { outline: 2px solid var(--cor-principal); outline-offset: 2px; }</pre>
<div class="tip">⚠ Os quatro pecados capitais da responsividade: projetar só desktop e "encolher" depois, esquecer <code>meta viewport</code>, servir imagens gigantes para celular sem <code>srcset</code>, e remover o foco visível em nome da estética. Todos custam usuários reais.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva uma grade existente no estilo mobile-first: base com 1 coluna, <code>@media (min-width: 768px)</code> para 2 colunas e <code>@media (min-width: 1200px)</code> para 4 — justificando cada breakpoint pelo conteúdo, não pelo dispositivo.</li>
<li>Adicione <code>srcset</code> (400w/800w/1600w) e <code>sizes</code> a uma imagem de hero, mantendo o <code>alt</code> descritivo, e confirme no DevTools qual versão o celular realmente baixa.</li>
<li>Aplique um efeito glassmorphism a um card sobre fundo colorido, uma animação <code>@keyframes</code> de entrada e um <code>:hover</code> com elevação — e depois adicione o bloco <code>prefers-reduced-motion</code> e um <code>:focus-visible</code> elegante.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Mobile-first: base de 1 coluna para celular e camadas aditivas com <code>min-width</code>; mais barato de manter e mais honesto quanto às prioridades de conteúdo.</li>
<li>Breakpoints úteis: 640, 768, 1024 e 1280px como ponto de partida — mas o breakpoint certo nasce quando o conteúdo quebra, não do modelo do aparelho.</li>
<li>Imagens: <code>max-width: 100%</code> sempre; <code>srcset</code> + <code>sizes</code> servem a resolução certa para cada tela e economizam banda.</li>
<li>Efeitos modernos são CSS puro: glassmorphism com <code>backdrop-filter</code>, keyframes de entrada e hover com <code>transform</code>, que anima barato na GPU.</li>
<li>Acessibilidade mínima: contraste 4.5:1, foco visível, alvos de 44px e respeito a <code>prefers-reduced-motion</code> — três linhas separam inclusão de exclusão.</li>
</ul>`,
'ts-1': `<p><strong>Nesta aula, você vai aprender...</strong> por que TypeScript existe, quais são os tipos primitivos, como a inferência poupa anotações desnecessárias, quando usar arrays, tuplas e enums, e como uniões e <em>type aliases</em> descrevem dados reais com precisão — a fundação de todo o curso.</p>
<h2>Por que TypeScript? Erros morrem na escrita, não em produção</h2>
<p>JavaScript é dinamicamente tipado: o tipo de uma variável só é conhecido quando o código roda, e um erro de tipo explode na frente do usuário — em produção, às 3h da manhã, como alertou o clássico <code>somar(2, "3") // "23"</code>. TypeScript adiciona uma camada de tipos estáticos que o compilador verifica <strong>antes</strong> de qualquer linha executar: se você passa uma string onde <code>number</code> era esperado, o erro aparece no editor, sublinhado em vermelho, enquanto ainda dá para corrigir com calma. Pense assim: JS é uma entrevista de emprego sem referências; TS é checar as referências antes de contratar. O resultado é menos bugs em produção, autocompletar preciso no editor e refatorações seguras em bases grandes — renomear uma função com centenas de chamadas deixa de ser ato de fé.</p>
<pre>// JavaScript: erro silencioso em runtime, descoberto em produção
function somar(a, b) { return a + b; }
somar(2, "3");  // "23" — o + concatenou em vez de somar 😱

// TypeScript: o MESMO erro é pego na escrita
function somar(a: number, b: number): number { return a + b; }
somar(2, "3");  // ❌ erro de compilação imediato: string não é number</pre>
<p>Importante entender o modelo mental: TypeScript <strong>compila para JavaScript</strong> removendo os tipos. Em produção roda JS puro — os tipos são uma ferramenta de desenvolvimento e documentação viva, não um custo de runtime. É por isso que o trio de ferramentas <code>tsc</code> (compilador), editor com IntelliSense e o <code>tsconfig.json</code> com <code>"strict": true</code> formam o kit inicial obrigatório: tipos frouxos demais (abusar de <code>any</code>) eliminam justamente o benefício que você veio buscar.</p>
<h2>Tipos primitivos: o alfabeto básico</h2>
<pre>let nome: string = "Rafael";
let idade: number = 25;
let ativo: boolean = true;
let nada: null = null;
let indefinido: undefined = undefined;

// BigInt e Symbol existem, mas aparecem pouco no dia a dia.
// bigint: inteiros gigantes sem perder precisão
let populacaoMundial: bigint = 8100000000n;</pre>
<p>Anotar <code>string</code>, <code>number</code> e <code>boolean</code> explicitamente é o exercício de caligrafia: você aprende a sintaxe e depois percebe que quase nunca precisa escrever o tipo na declaração, porque a inferência (próxima seção) faz isso por você. Onde a anotação é valiosa é em <strong>valores sem inicialização imediata</strong> — uma variável declarada e atribuída depois — e em fronteiras: parâmetros de função e retornos públicos, onde o contrato precisa ser explícito.</p>
<h2>Inferência: o compilador adivinha o que você quis dizer</h2>
<p>Inferência é a capacidade do TS de deduzir tipos do contexto. Se você escreve <code>let x = 42</code>, o compilador infere <code>number</code> e passa a rejeitar <code>x = "oi"</code> dali em diante — sem você ter digitado uma única anotação. A regra profissional é: <strong>anote só quando o valor inicial não basta</strong>. Anotar tudo gera ruído e contradiz a inferência; anotar quase nada, <strong>mas</strong> mantendo <code>strict: true</code>, deixa o compilador fazer o trabalho pesado com precisão.</p>
<pre>let x = 42;        // number (inferido — não precisa anotar)
let y = "oi";      // string (inferido)
let ligado = true; // boolean (inferido)

// x = "texto";          // ❌ erro: o tipo inferido protege a variável
// y = 42;               // ❌ idem

// onde a anotação É necessária: valor ainda não existe
let total: number; // será atribuído depois
total = 10 + 20;   // ok</pre>
<div class="tip">💡 Heurística de ouro: se dá para inferir, infira; se não dá (valor futuro, retorno de função pública, contrato de API), anote. O objetivo é um código onde cada anotação carrega informação que o compilador não teria sozinho.</div>
<h2>Arrays, tuplas e enums: coleções com estrutura</h2>
<p>Arrays tipados são triviais: <code>number[]</code>, ou a forma genérica equivalente <code>Array&lt;string&gt;</code>. Tuplas são arrays de tamanho e tipos <strong>fixos</strong> por posição — <code>[string, number]</code> garante que o primeiro elemento é texto e o segundo é número, algo que um array comum não promete. Enums nomeiam conjuntos de valores discretos; em TS eles são numéricos por padrão, começando em 0.</p>
<pre>let nums: number[] = [1, 2, 3];
let pares: Array&lt;string&gt; = [];           // forma genérica (equivalente a string[])
let par: [string, number] = ["Ana", 30];  // tupla: posição 0 = string, posição 1 = number

enum Cor { Vermelho, Verde, Azul }        // 0, 1, 2 (numérico por padrão)
let c: Cor = Cor.Verde;                   // 1, com nome legível no código</pre>
<p>Tuplas aparecem em coordenadas (<code>[lat, lng]</code>), pares chave-valor e retornos múltiplos. Enums brilham em estados finitos — <code>StatusPedido { Pendente, Pago, Enviado }</code> — mas tipos literais unidos, como <code>type Status = "pendente" | "pago"</code>, são frequentemente mais simples e interoperam melhor com JSON vindo de APIs. Conheça ambos; escolha pelo contexto.</p>
<p>Um erro de digitação favorito ilustra por que enums numéricos pedem cuidado: <code>Cor.Verde</code> vale 1, e um número solto <code>1</code> também é aceito onde <code>Cor</code> é esperado, porque por baixo dos panos é a mesma representação. Isso é inofensivo em código pequeno, mas em sistemas grandes, uniões de literais de string (<code>"pendente" | "pago"</code>) costumam comunicar intenção melhor e serializar de forma legível em JSON — o enum numérico viraria um número opaco na rede. Escolha enums numéricos para valores internos de performance ou compatibilidade, e uniões literais na fronteira com dados externos.</p>
<h3>any, unknown e o gradiente de confiança</h3>
<p>Existe um espectro de confiança que todo profissional de TS transita: <code>string</code>/<code>number</code> são afirmações fortes; <code>unknown</code> é "algo chegou, ainda não sei o que é" — obriga você a <strong>estreitar</strong> (com <code>typeof</code>, <code>instanceof</code> ou validação de schema) antes de usar, e esse é exatamente o comportamento desejado na fronteira com o mundo externo; <code>any</code> é "finja que é qualquer coisa" e desliga a checagem naquele ponto e em tudo que dele deriva. A regra prática: dados vindos de rede, <code>JSON.parse</code> ou bibliotecas sem tipos entram como <code>unknown</code> e são validados uma vez, na borda; o resto do programa trabalha com tipos reais. <code>any</code> fica para declarações de tipos de bibliotecas legadas (<code>.d.ts</code>) enquanto você migra — e mesmo ali, documente o porquê e a data de remoção.</p>
<pre>// borda externa: unknown obriga a validar antes de confiar
function lerNome(dado: unknown): string {
  if (typeof dado === "string") return dado; // estreitou: agora é string
  throw new Error("nome inválido");        // falhou cedo, na fronteira
}

// JSON.parse sempre devolve any — trate como unknown na prática:
const bruto: unknown = JSON.parse(respostaDaRede);
const nome = lerNome(bruto); // seguro a partir daqui</pre>
<h2>Uniões e type aliases: qualquer um dos tipos, com nome</h2>
<p>Uma união (<code>string | number</code>) declara "um ou outro" — perfeita para ids que podem ser numéricos no banco e textuais na URL. Um <em>type alias</em> dá nome a uma forma, e é aí que TS vira modelagem de domínio: <code>type Usuario = { ... }</code> descreve um objeto com campos obrigatórios, opcionais (marcados com <code>?</code>) e somente leitura (<code>readonly</code>). O compilador passa então a cobrar essa forma em todo lugar onde o tipo aparece — é o "contrato" que impede nosso código de inventar campos que não existem.</p>
<pre>let id: string | number = 42;   // um OU outro — ambos ok
id = "x-123";                    // ok, continua na união

type Usuario = {
  id: string;
  nome: string;
  email: string;
  idade?: number;        // opcional: pode estar ausente
  readonly criadoEm: string; // só leitura após a criação
};

const u: Usuario = { id: "1", nome: "Ana", email: "ana@x.com", criadoEm: "2026-01-01" };
// u.id = "2"; // ❌ erro: readonly
// u.telefone = "..."; // ❌ erro: campo não existe no tipo</pre>
<div class="tip">⚠ <code>any</code> é a palavra que desliga a checagem: com <code>any</code>, o TS aceita qualquer coisa e desiste de proteger você. Reserve <code>any</code> para a fronteira com código legado sem tipos — e mesmo aí prefira <code>unknown</code>, que obriga a validar antes de usar.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma função <code>somar</code> tipada que rejeite strings em tempo de compilação; tente chamá-la com <code>"3"</code> e confirme o erro no editor antes de qualquer execução.</li>
<li>Modele um <code>Produto</code> com <code>type</code>: campos obrigatórios (<code>id</code>, <code>nome</code>, <code>preco</code>), um opcional (<code>descricao?</code>) e um <code>readonly</code> (<code>sku</code>); crie um objeto válido e um inválido para ver o compilador reclamar.</li>
<li>Escreva uma variável <code>id: string | number</code> e uma tupla <code>[string, number]</code> de coordenadas, usando inferência onde ela basta e anotação onde o tipo inicial não existe.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>TypeScript move erros de tipo da produção para o editor: bugs morrem na escrita, e os tipos somem no JS compilado — zero custo em runtime.</li>
<li>Primitivos: <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code> — anote explicitamente sobretudo em valores futuros e fronteiras públicas.</li>
<li>Inferência deduz tipos do contexto: anote apenas quando o valor inicial não basta para o compilador adivinhar.</li>
<li>Arrays (<code>number[]</code>), tuplas de tipos fixos por posição e enums nomeados cobrem as coleções estruturadas do dia a dia.</li>
<li>Uniões (<code>string | number</code>) e aliases (<code>type Usuario = {...}</code>) com opcionais e <code>readonly</code> são contratos que o compilador cobra em todo uso.</li>
</ul>`,
'ts-2': `<p><strong>Nesta aula, você vai aprender...</strong> a diferença prática entre <code>interface</code> e <code>type</code>, como tipar funções com parâmetros opcionais, padrões e <em>overloads</em>, o poder dos <em>generics</em> como parâmetros de tipo (com <code>extends</code> para restrições), e os <em>type guards</em> que ensinam ao compilador em que ramo do código cada tipo vive.</p>
<h2>Interface vs type: duas ferramentas, trabalhos diferentes</h2>
<p>À primeira vista, <code>interface</code> e <code>type</code> parecem intercambiáveis para descrever objetos — e em grande parte são. A diferença que importa: <strong>interfaces declaram contratos de objeto e podem ser estendidas</strong> (inclusive fundidas por <em>declaration merging</em>, quando duas declarações com o mesmo nome se combinam), enquanto <code>type</code> é mais geral e consegue expressar uniões, intersecções, tuplas e funções. Guia prático consolidado: use <code>interface</code> para modelar objetos e classes públicas (o contrato), e <code>type</code> para qualquer outra forma (uniões de primitivos, aliases de função, mapeamentos). Em bibliotecas você ainda verá interfaces porque terceiros podem estendê-las.</p>
<pre>interface Usuario {
  nome: string;
  email: string;
}
// interfaces estendem interfaces: herança limpa de contratos
interface Admin extends Usuario {
  permissoes: string[];
}

// type: utilidades que interface não expressa
type ID = string | number;                // união de primitivos
type Callback = (dados: string) =&gt; void; // tipo de função

// type também estende via intersecção (&amp;):
type Admin2 = Usuario &amp; { permissoes: string[] };</pre>
<h2>Funções tipadas: parâmetros, retorno, opcionais e sobrecarga</h2>
<p>Em TS, uma função bem tipada declara parâmetros com tipos e — frequentemente — o tipo de retorno. Parâmetros podem ser opcionais (<code>base?: number</code>), ter valor padrão (que também os torna opcionais para quem chama) ou ser rest parameters. A <em>sobrecarga</em> (overload) permite expor várias assinaturas para a mesma função: o compilador escolhe a compatível em cada chamada, e a assinatura de implementação reúne todas — útil em parsers e utilitários flexíveis, como o famoso <code>parseInt</code>-like abaixo.</p>
<pre>// retorno explícito: o contrato fica documentado na assinatura
function saudacao(nome: string): string {
  return \`Olá, \${nome}!\`;
}

// default torna o parâmetro opcional para quem chama
function criar(nome: string, ativo = true): Usuario {
  return { nome, email: "", ativo }; // (forma ilustrativa)
}

// OVERLOAD: mesma função, assinaturas diferentes por chamada
function converter(valor: string): number;
function converter(valor: string, hex: true): string;
function converter(valor: string, hex?: boolean): number | string {
  return hex ? Number(valor).toString(16) : Number(valor);
}
converter("42");       // number
converter("42", true); // string em hexadecimal</pre>
<div class="tip">💡 Anotar o retorno de funções públicas é documentação que o compilador cobra: se amanhã você mudar o corpo e o retorno mudar junto sem querer, o erro aparece na assinatura — não nos chamadores espalhados pelo projeto.</div>
<h2>Generics: tipos como parâmetros de funções e tipos</h2>
<p>Um <em>generic</em> é um curinga parametrizado: a função <code>identidade&lt;T&gt;</code> promete "qualquer que seja o tipo da entrada, a saída terá o mesmo tipo". Sem generics, você escolheria entre <code>any</code> (perde tudo) ou duplicar a função para cada tipo. Com generics, o TS <strong>infere</strong> o parâmetro quando você omite o <code>&lt;T&gt;</code> explicitamente — <code>identidade("oi")</code> já sai como string. É o nível seguinte de abstração: a relação entre entrada e saída é preservada em qualquer tipo.</p>
<pre>function identidade&lt;T&gt;(valor: T): T {
  return valor; // devolve exatamente o tipo que entrou
}
identidade&lt;number&gt;(42); // number (explícito)
identidade("oi");       // string (inferido!)

// utilitário genérico: o primeiro elemento com o tipo preservado
function primeiro&lt;T&gt;(lista: T[]): T | undefined {
  return lista[0]; // pode não existir: undefined entra na união
}</pre>
<div class="tip">💡 Generic = "função que funciona com qualquer tipo, mantendo a relação entre entradas e saídas". Se você está prestes a escrever <code>any</code> num utilitário reutilizável, provavelmente o que você quer mesmo é um <code>&lt;T&gt;</code>.</div>
<h2>Generics com restrições: <code>extends</code> e <code>keyof</code></h2>
<p>Generics sem restrições são honestos, mas limitados: dentro de <code>identidade</code> você não pode chamar <code>.length</code> porque <code>T</code> pode ser um número. A cláusula <code>extends</code> restringe o curinga a tipos que satisfazem uma forma mínima — "qualquer coisa com <code>length</code> numérico". E <code>keyof T</code> produz a união das chaves de um objeto, permitindo o padrão clássico de acessar propriedades de forma tipada e segura, onde o retorno é exatamente o tipo daquele campo, <code>T[K]</code>.</p>
<pre>// T precisa ter length: restringe sem perder a genericidade
function maior&lt;T extends { length: number }&gt;(a: T, b: T): T {
  return a.length &gt;= b.length ? a : b;
}
maior("casa", "vo"); // string
maior([1, 2], [1]);  // number[]

// chave tipada: K só pode ser uma chave real de T
function pegar&lt;T, K extends keyof T&gt;(obj: T, chave: K): T[K] {
  return obj[chave]; // o retorno é o tipo DAQUELA chave
}
type P = { nome: string; idade: number };
pegar({ nome: "Ana", idade: 30 } as P, "idade"); // number</pre>
<h2>Type guards: ensinando ao compilador em que ramo você está</h2>
<p>Com uma união <code>string | number</code>, o TS, sozinho, não sabe qual dos dois você tem em mãos — e proibiria tanto <code>toUpperCase</code> quanto <code>toFixed</code>. <em>Type guards</em> são verificações que o compilador entende como prova: <code>typeof valor === "string"</code> estreita (<em>narrows</em>) o tipo dentro daquele bloco. O mesmo vale para <code>instanceof</code>, <code>in</code> (para discriminar uniões de objetos) e funções predicado personalizadas com <code>valor is string</code>. Dominar narrowing é metade do TS prático: dados reais chegam como uniões e você vive estreitando tipos.</p>
<pre>function processar(valor: string | number) {
  if (typeof valor === "string") {
    valor.toUpperCase(); // dentro deste bloco: TS sabe que é string
  } else {
    valor.toFixed(2);    // no else: TS sabe que é number
  }
}

// guard com instanceof para classes:
if (valor instanceof Date) {
  valor.getFullYear(); // estreitou para Date
}

// guard personalizado (predicado):
function ehTexto(v: unknown): v is string { return typeof v === "string"; }</pre>
<div class="tip">⚠ Guard errado é pior que nenhum guard: se você afirmar <code>v is string</code> sem verificar de fato, o compilador confia e quebra em runtime longe da origem. Guards devem ser provas, nunca palpites.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Modele <code>Usuario</code> com <code>interface</code> e <code>Admin</code> estendendo-a; depois crie o mesmo com <code>type</code> + intersecção e compare quando cada um foi mais legível.</li>
<li>Escreva <code>primeiro&lt;T&gt;</code> e <code>maior&lt;T extends { length: number }&gt;</code>, chamando-os com strings, arrays e números (esperando o erro onde a restrição é violada).</li>
<li>Implemente um overload <code>dobrar</code> que aceita <code>number</code> (retorna <code>number</code>) ou <code>string</code> (retorna <code>string</code> duplicada), e um <em>type guard</em> com <code>typeof</code> que estreita uma união <code>string | number</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>interface</code> expressa contratos de objeto extensíveis; <code>type</code> expressa qualquer forma — uniões, funções, intersecções. Escolha pelo trabalho, não pela moda.</li>
<li>Funções tipadas declaram parâmetros e retorno; opcionais, defaults e overloads cobrem desde o café da manhã até parsers flexíveis de biblioteca.</li>
<li>Generics parametrizam tipos preservando a relação entrada→saída, com inferência automática quando você omite o <code>&lt;T&gt;</code> explícito.</li>
<li><code>extends</code> restringe o curinga a uma forma mínima e <code>keyof T</code> permite acessos tipados cujo retorno é <code>T[K]</code> — o campo exato, sem <code>any</code>.</li>
<li>Type guards estreitam uniões: <code>typeof</code>, <code>instanceof</code>, <code>in</code> e predicados <code>is</code> dizem ao compilador em que ramo cada tipo vive.</li>
</ul>`,
'ts-3': `<p><strong>Nesta aula, você vai aprender...</strong> a configurar um projeto TypeScript sério com <code>tsconfig.json</code> e scripts de build, tipar respostas de API uma única vez, usar os <em>utility types</em> embutidos (<code>Partial</code>, <code>Pick</code>, <code>Omit</code>, <code>Record</code>…) em vez de redefinir tipos à mão, e a julgar com honestidade quando TypeScript <em>não</em> vale a pena.</p>
<h2>tsconfig.json essencial: o modo strict é o default dos adultos</h2>
<p>O <code>tsconfig.json</code> é a lei do projeto: ele diz ao compilador qual versão da linguagem você mira, como módulos se resolvem e — o mais importante — <strong>quão rigoroso ele deve ser</strong>. A opção <code>"strict": true</code> liga uma família inteira de checagens (incluindo <code>strictNullChecks</code>, que trata <code>null</code> e <code>undefined</code> como valores que precisam ser tratados, não ignorados). <code>"noUncheckedIndexedAccess": true</code> é o ajuste de senior: ele faz <code>lista[0]</code> ter tipo <code>T | undefined</code>, cobrando que você considere o caso "não há primeiro elemento". Comece qualquer projeto novo com strict ligado — afrouxar depois é fácil, apertar numa base existente é cirurgia.</p>
<pre>{
  "compilerOptions": {
    "target": "ES2022",          // JavaScript moderno como saída
    "module": "ESNext",          // módulos ES contemporâneos
    "strict": true,              // ★ o master switch da rigidez
    "noUncheckedIndexedAccess": true, // lista[0] vira T | undefined
    "esModuleInterop": true,     // imports de libs CommonJS sem atrito
    "skipLibCheck": true,        // não recheca os tipos das bibliotecas
    "outDir": "./dist"           // onde o JS compilado aparece
  },
  "include": ["src"]             // escopo: só a pasta src entra no projeto
}</pre>
<h2>Scripts de build: dev, build e typecheck</h2>
<p>Com o tsconfig pronto, o <code>package.json</code> expõe três comandos que você vai digitar por anos: <code>dev</code> vigia arquivos e recompila a cada mudança (<code>tsc --watch</code>); <code>build</code> gera o JavaScript final em <code>dist/</code>; e <code>typecheck</code> roda <code>tsc --noEmit</code> — só verifica, sem emitir arquivos —, perfeito para CI e para o hábito saudável de "checar tipos antes de commitar". Em projetos com bundler (Vite, esbuild), o bundler transpila rápido e o <code>typecheck</code> separado garante que a velocidade não sabotou a segurança.</p>
<pre>// package.json
{
  "scripts": {
    "dev": "tsc --watch",      // recompila em tempo real ao editar
    "build": "tsc",            // gera o JS final em dist/
    "typecheck": "tsc --noEmit" // só checa: ideal para CI e pre-commit
  }
}</pre>
<div class="tip">💡 Separe sempre "transpilar rápido" de "tipar certo": bundlers modernos removem tipos sem verificá-los (para serem rápidos). O <code>typecheck</code> no CI é o guardião que repõe a verificação que o bundler pulou.</div>
<h2>Tipos em APIs e JSON: descreva a resposta uma vez</h2>
<p>Dados de API são o lugar onde tipos pagam o salário deles: você declara a forma da resposta <strong>uma única vez</strong> — a interface — e tudo o que consome esse endpoint passa a ser cobrado pelo compilador. Imagine que o backend renomeie <code>total</code> para <code>quantidade</code>: sem tipos, você descobre em produção; com tipos, <code>resposta.total</code> acende erro imediatamente no editor. A função <code>buscar</code> abaixo retorna <code>Promise&lt;RespostaAPI&gt;</code> e o <code>r.json()</code> é tratado como esse tipo — a fronteira externa fica documentada e verificável.</p>
<pre>// descreva a resposta da API UMA vez:
interface RespostaAPI {
  data: Usuario[];
  total: number;
}

async function buscar(): Promise&lt;RespostaAPI&gt; {
  const r = await fetch("/api/usuarios");
  return r.json(); // tipado como RespostaAPI — o compilador cobra a forma
}

const usuarios = (await buscar()).data; // Usuario[] com autocomplete real</pre>
<h2>Utility types: a caixa de ferramentas embutida</h2>
<p>TypeScript traz utilitários prontos que transformam tipos existentes em novos, sem redefinir manualmente. <code>Partial&lt;T&gt;</code> torna tudo opcional (ideal para formulários de edição, onde só alguns campos mudam); <code>Required&lt;T&gt;</code> faz o inverso; <code>Readonly&lt;T&gt;</code> congela tudo; <code>Pick&lt;T, K&gt;</code> escolhe chaves; <code>Omit&lt;T, K&gt;</code> remove chaves (o clássico "usuário público sem a senha"); <code>Record&lt;K, V&gt;</code> declara objetos de chaves conhecidas; e <code>ReturnType&lt;F&gt;</code> extrai o tipo de retorno de uma função. Dominar estes sete resolve a maioria das modelagens reais por composição, em vez de duplicação de tipos.</p>
<pre>Partial&lt;T&gt;       // tudo opcional: edição parcial de formulário
Required&lt;T&gt;      // tudo obrigatório
Readonly&lt;T&gt;      // tudo somente leitura
Pick&lt;T, "nome" | "email"&gt;   // só estas chaves
Omit&lt;T, "senha"&gt;           // todas, menos a senha
Record&lt;string, number&gt;     // mapa de chaves string para valores number
ReturnType&lt;typeof criarUsuario&gt; // tipo de retorno da função</pre>
<h2>Utility types na prática: edição e exposição segura</h2>
<pre>interface Usuario {
  id: string;
  nome: string;
  email: string;
  senha: string; // hash, JAMAIS sai do servidor
}

// formulário de edição: só os campos alterados precisam vir
function salvar(mudancas: Partial&lt;Usuario&gt;) { /* ... */ }
salvar({ nome: "Ana" }); // ok — email e senha podem faltar

// resposta pública: o tipo GARANTE que senha não vaza no contrato
type UsuarioPublico = Omit&lt;Usuario, "senha"&gt;;
const seguro: UsuarioPublico = { id: "1", nome: "Ana", email: "a@x.com" };</pre>
<div class="tip">⚠ <code>Omit&lt;T, "senha"&gt;</code> é defesa em profundidade, não substituto de não selecionar a senha no banco: o tipo protege o contrato na borda, mas a consulta nunca deve buscar o hash à toa — principalmente em logs e respostas.</div>
<h2>Quando NÃO usar TypeScript (honestidade de sênior)</h2>
<p>Ferramenta certa na hora errada vira custo sem benefício. Scripts descartáveis de 20 linhas não pagam a configuração. Protótipos ultra-rápidos que serão reescritos também não: o objetivo ali é aprender o problema, e o TS atrasaria o ciclo sem lugar de retorno. E se a equipe não domina TS — nem o processo para mantê-lo —, adotar sem treinamento vira <code>any</code> espalhado por tudo, o pior dos dois mundos: burocracia sem proteção.</p>
<ul>
<li>Scripts descartáveis de 20 linhas: JS puro resolve mais rápido.</li>
<li>Protótipos que serão jogados fora: otimize para aprender, não para durar.</li>
<li>Equipe sem domínio nem processo: ferramenta sem cultura vira <code>any</code> decorativo.</li>
</ul>
<p>A boa notícia é que a adoção pode ser gradual: renomeie <code>.js</code> para <code>.ts</code> arquivo por arquivo, deixe o compilador apontar campo por campo o que corrigir e avance fora do caminho crítico. Não precisa reescrever o mundo num fim de semana. Na prática, projetos reais combinam TS no núcleo (domínio, serviços, regras) com JS nas bordas descartáveis (scripts de automação, protótipos de UI) — e essa fronteira consciente é melhor engenharia do que dogma em qualquer direção.</p>
<h3>Operando o TS no dia a dia: erros que valem ouro</h3>
<p>Vale aprender a ler mensagens do compilador como um relatório de engenharia, não como bronca. Um erro <code>Object is possibly 'undefined'</code> está lhe dizendo que, com <code>strictNullChecks</code> ligado, aquela variável pode não ter valor — e a correção profissional é tratar o caso (guarda explícita, <code>?.</code>, valor padrão), não abafar com <code>!</code> (non-null assertion), que cala o compilador sem resolver o risco. Um erro de <em>argument is not assignable</em> quase sempre aponta um tipo errado a montante: corrija a origem (a fronteira, o tipo da API), não a cada ponto de uso. E quando o TS reclama de um import, verifique <code>esModuleInterop</code>, <code>moduleResolution</code> e se o pacote realmente publica tipos (<code>@types/…</code>) antes de declarar <code>any</code> num arquivo <code>.d.ts</code>.</p>
<pre>// correção profissional vs. abafar o compilador:
// ❌ const primeiro = lista[0]!;            // cala o erro, mantém o risco
// ✅ tratamento explícito do caso vazio:
const primeiro = lista[0];
if (primeiro === undefined) throw new Error("lista vazia");
// a partir daqui o TS sabe: primeiro existe e tem o tipo certo</pre>
<div class="tip">💡 Adoção incremental arquivo a arquivo é o caminho que funciona em empresas reais: o compilador vira uma lista de tarefas gentil, priorizada pelo próprio compilador, e cada arquivo convertido já nasce protegido — sem big-bang rewrite.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um projeto com <code>tsconfig.json</code> em <code>strict: true</code>, scripts <code>dev</code> (<code>--watch</code>), <code>build</code> e <code>typecheck</code> (<code>--noEmit</code>); rode o typecheck e corrija todos os erros até zerar.</li>
<li>Declare <code>interface RespostaAPI&lt;T&gt;</code> genérica e uma função <code>buscar&lt;T&gt;(): Promise&lt;RespostaAPI&lt;T&gt;&gt;</code>; consuma-a para <code>Usuario[]</code> e veja o autocomplete guiar o uso.</li>
<li>A partir de um <code>Usuario</code> com senha, derive <code>UsuarioPublico</code> com <code>Omit</code>, um formulário de edição com <code>Partial</code> e um <code>Record&lt;string, Usuario&gt;</code> de cache — explicando por que cada utility cabe em cada caso.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>tsconfig.json</code> com <code>"strict": true</code> e <code>noUncheckedIndexedAccess</code> é o ponto de partida sério: rigidez fácil de começar, dolorosa de apertar depois.</li>
<li>Scripts <code>dev</code>, <code>build</code> e <code>typecheck</code> separam recompilar, gerar JS e só verificar — o último é guardião de CI que bundlers rápidos ignoram.</li>
<li>Declarar a forma da resposta de API uma vez transforma o compilador em alarme contra mudanças silenciosas do backend.</li>
<li>Utility types (<code>Partial</code>, <code>Required</code>, <code>Readonly</code>, <code>Pick</code>, <code>Omit</code>, <code>Record</code>, <code>ReturnType</code>) compõem tipos sem duplicar definições.</li>
<li>TS não é religião: scripts descartáveis, protótipos e equipes sem processo se excluem — e a adoção gradual arquivo a arquivo é o caminho real.</li>
</ul>`,
'rc-1': `<p><strong>Nesta aula, você vai aprender...</strong> a ideia central do React — UI como função do estado —, a sintaxe do JSX e suas regras, como props descem de pai para filho como dados somente leitura, e por que composição (via <code>children</code>) vence herança em interfaces.</p>
<h2>A ideia central: UI = f(state), componentes são funções</h2>
<p>Antes do React, a web imperativa dominava: você pegava o elemento pelo id, mudava o texto, mexia no estilo, torla para não esquecer nenhum canto. O React inverte o jogo com uma frase que explica tudo o resto: <strong>interface é uma função do estado</strong>. Você declara "se a lista tem itens, pinte itens; se está vazia, pinte a mensagem de vazio", e quando o estado muda a tela se redesenha sozinha a partir dessa declaração. Cada componente é uma função JavaScript que recebe dados (<em>props</em>) e devolve a marcação (JSX) correspondente. É a mesma revolução mental de trocar uma planilha manipulada célula a célula por fórmulas: você declara relacionamentos, não procedimentos.</p>
<pre>function Botao({ texto, aoClicar }) {
  return &lt;button onClick={aoClicar}&gt;{texto}&lt;/button&gt;;
}

// uso: dados descem, eventos sobem
&lt;Botao texto="Salvar" aoClicar={salvar} /&gt;</pre>
<p>Repare na simetria: o pai passa <em>dados</em> (o texto) e <em>funções</em> (o clique) para baixo; o filho não procura nada no DOM nem conhece o pai. Essa unidirecionalidade — dados descem, eventos sobem — é o que torna uma árvore de componentes depurável: para achar um bug, você segue as props de componente em componente até a fonte, em vez de caçar mutações escondidas.</p>
<h2>JSX: HTML dentro do JavaScript, com regras próprias</h2>
<p>JSX parece HTML, mas é açúcar sintático sobre <code>React.createElement</code> (ou sua forma moderna com o runtime automático): as tags viram chamadas de função. Por isso algumas regras diferem do HTML clássico. <code>class</code> vira <code>className</code> porque é JavaScript e <code>class</code> é palavra reservada; <code>for</code> vira <code>htmlFor</code>; tags vazias fecham sozinhas (<code>&lt;img /&gt;</code>); comentários são <code>{/* ... */}</code>; e <code>style</code> recebe um objeto (<code>style={{ color: "red" }}</code>), não uma string. Dentro de chaves <code>{ }</code> você injeta qualquer expressão JavaScript: variável, chamada de função, ternário, <code>map</code>.</p>
<pre>const elemento = (
  &lt;div className="card"&gt;            // className, não class
    &lt;h1&gt;{titulo}&lt;/h1&gt;              // { } injeta expressão JS
    &lt;img src={foto} alt={nome} /&gt;    // self-closing
    {temDesconto &amp;&amp; &lt;span&gt;-20%&lt;/span&gt;} // renderização condicional
  &lt;/div&gt;
);
// style é objeto, com camelCase e chaves duplas:
&lt;p style={{ color: "red", fontSize: 14 }}&gt;Detalhe&lt;/p&gt;</pre>
<h2>Regras do JSX que o compilador cobra</h2>
<ul>
<li>Um elemento raiz por retorno — ou um Fragment (<code>&lt;&gt;...&lt;/&gt;</code>) quando não faz sentido criar uma div só para agrupar.</li>
<li>Toda tag fecha: <code>&lt;img /&gt;</code>, <code>&lt;br /&gt;</code>, <code>&lt;input /&gt;</code> — JSX é XML, não HTML tolerante.</li>
<li><code>className</code> em vez de <code>class</code>; <code>htmlFor</code> em vez de <code>for</code>; <code>onClick</code> (camelCase) em vez de <code>onclick</code>.</li>
<li>Expressões entre chaves: <code>{preco * quantidade}</code>, ternários, <code>.map()</code> — nunca <code>if</code> declarativo dentro do JSX.</li>
<li>Comentários são <code>{/* assim */}</code> dentro do JSX; <code>//</code> só fora das tags.</li>
</ul>
<h3>Componentes nomeados, fragmentos e listas dentro do JSX</h3>
<p>Três detalhes de sintaxe aparecem em todo componente real. Primeiro: componentes começam com <strong>letra maiúscula</strong> — <code>&lt;Cartao /&gt;</code> é componente, <code>&lt;cartao&gt;</code> seria tag HTML desconhecida; o JSX decide pelo capital. Segundo: o Fragment <code>&lt;&gt;&lt;/&gt;</code> agrupa irmãos sem criar um nó extra no DOM, o que evita quebrar layouts Grid/Flex construídos pelos filhos diretos. Terceiro: renderizar listas é <code>{itens.map(...)}</code> — com a <code>key</code> estável que a próxima aula detalha. Dominar os três separa o código que compila do código que se comporta.</p>
<pre>function Lista({ itens }) {
  return (
    &lt;&gt;{/* Fragment: agrupa sem criar div — não quebra o Flex pai */}
      {itens.map(item =&gt; (
        &lt;div key={item.id} className="linha"&gt;
          &lt;span&gt;{item.nome}&lt;/span&gt; {/* expressão na chave */}
          &lt;strong&gt;{item.preco}&lt;/strong&gt;
        &lt;/div&gt;
      ))}
    &lt;/&gt;
  );
}</pre>
<h2>Props: dados descendo, somente leitura</h2>
<p>Props são as entradas do componente — como os parâmetros de uma função. A regra inegociável: <strong>props são somente leitura para quem as recebe</strong>. Um filho não entorta o dado do pai; ele pede, via callback, para que o pai o mude. Isso pode parecer limitação no começo, mas é a garantia de previsibilidade: o dono do estado é quem decide quando e como ele muda, e você consegue rastrear qualquer valor até sua origem subindo a árvore. Padrões idiomáticos: desestruture props na assinatura (<code>function Cartao({ nome, idade })</code>), forneça valores padrão para opcionais e espalhe quando repassar (<code>&lt;Item {...item} /&gt;</code>).</p>
<pre>function Cartao({ nome, idade, verificado }) {
  return (
    &lt;div className="cartao"&gt;
      &lt;h3&gt;{nome}&lt;/h3&gt;
      &lt;p&gt;{idade} anos&lt;/p&gt;
      {verificado &amp;&amp; &lt;span&gt;✓ verificado&lt;/span&gt;} {/* condicional */}
    &lt;/div&gt;
  );
}
// props são SÓ LEITURA para quem recebe:
// nome = "Outro"; // ❌ nunca mutate props — peça ao pai via callback</pre>
<div class="tip">💡 Pense em LEGO: peças pequenas e reutilizáveis montando interfaces grandes. Um componente que faz uma coisa só — um botão, um cartão, um campo — é fácil de testar, fácil de reutilizar e fácil de consertar. Generalização prematura é inimiga; composição de peças simples não é.</div>
<h2>Composição vence herança: children como slot</h2>
<p>Componentes React não usam herança de classes para montar interfaces: eles <strong>compõem</strong>. O mecanismo mais poderoso é a prop especial <code>children</code>: tudo o que você coloca entre as tags de abertura e fechamento chega ao componente como filho renderizável. Assim nasce o padrão <code>Card</code> genérico: o contêiner visual é um componente, o conteúdo miúdo é responsabilidade de quem o usa — flexibilidade total sem hierarquia rígida de subclasses. Prop drilling excessivo (passar dados por intermediários desinteressados) é o sinal de que talvez um <code>children</code> ou um Context bem posicionado resolva (Context entra na aula de padrões).</p>
<pre>// children: composição via filhos livres
function Card({ children }) {
  return &lt;div className="card"&gt;{children}&lt;/div&gt;;
}

&lt;Card&gt;
  &lt;h2&gt;Título&lt;/h2&gt;
  &lt;p&gt;Conteúdo livre, montado por quem chama.&lt;/p&gt;
&lt;/Card&gt;</pre>
<h3>Renderização condicional: &&, ternário e valores derivados</h3>
<p>Condicionais em JSX seguem três padrões idiomáticos. O <code>&amp;&amp;</code> renderiza o segundo operando só quando o primeiro é verdadeiro — ótimo para selos e avisos opcionais. O ternário <code>cond ? A : B</code> escolhe entre dois ramos completos — perfeito para listar "carregando" versus "conteúdo". E valores derivados devem ser calculados <strong>no corpo do componente</strong>, antes do <code>return</code>: formatar um preço com <code>toFixed</code>, montar uma classe condicional justa ou filtrar itens são operações puras de renderização, não efeitos. Cuidado com a armadilha do <code>&amp;&amp;</code> com número 0: <code>{total &amp;&amp; ...}</code> renderiza o literal <code>0</code> na tela quando total é zero — use ternário ou comparação explícita nesses casos.</p>
<pre>function Preco({ valor, antigo, carregando }) {
  // derivado no corpo: puro, sem efeito, sem estado extra
  const formatado = valor.toFixed(2).replace(".", ",");
  return (
    &lt;div&gt;
      {carregando ? &lt;p&gt;Carregando…&lt;/p&gt; : &lt;strong&gt;R$ {formatado}&lt;/strong&gt;}
      {antigo &gt; valor &amp;&amp; &lt;s&gt;R$ {antigo.toFixed(2)}&lt;/s&gt;} {/* antigo só se maior */}
      {valor !== 0 &amp;&amp; &lt;span&gt;em estoque&lt;/span&gt;} {/* evita o "0" solto do &amp;&amp; */}
    &lt;/div&gt;
  );
}</pre>
<div class="tip">⚠ Não transforme todo componente em "super-componente configurável" com 20 props booleanas: quando você perceber <code>mostrarCabecalho</code>, <code>tipo="..."</code>, <code>variant</code> e mais cinco interruptores, pare e componha dois componentes menores. Interruptor demais é herança disfarçada.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um <code>Botao</code> reutilizável que recebe <code>texto</code>, <code>aoClicar</code> e uma variante (<code>primario</code>/<code>secundario</code>) via <code>className</code> condicional; use-o em três lugares com handlers diferentes.</li>
<li>Monte um <code>Card</code> via <code>children</code> e dentro dele um <code>CartaoProduto</code> com props (<code>nome</code>, <code>preco</code>, <code>emPromocao</code>) renderizando selo condicional com <code>&amp;&amp;</code> — sem mutar nenhuma prop.</li>
<li>Reescreva um JSX com erros propositais (dois elementos raiz, <code>class</code> em vez de <code>className</code>, tag não fechada) e corrija um a um até compilar sem avisos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>UI = f(state): componentes são funções de props para JSX; mudou o estado, a interface se redesenha a partir da declaração.</li>
<li>JSX é JavaScript com sintaxe de marcação: <code>className</code>, <code>style</code> como objeto, tags fechadas e expressões entre chaves.</li>
<li>Um elemento raiz por retorno (ou Fragment), tags sempre fechadas e camelCase nos eventos são regras cobradas pelo compilador.</li>
<li>Props descem como dados somente leitura; filhos pedem mudanças ao pai via callbacks — eventos sobem, dados descem.</li>
<li>Composição via <code>children</code> substitui herança: contêineres genéricos com conteúdo livre vencem hierarquia de subclasses.</li>
</ul>`,
'rc-2': `<p><strong>Nesta aula, você vai aprender...</strong> a dar memória a um componente com <code>useState</code>: a desestruturação <code>[valor, setValor]</code>, as regras de hooks, por que estado é imutável e atualizações em lote exigem a forma funcional, como atualizar objetos e arrays sem mutação, os eventos do React e quando levantar o estado (<em>lifting state up</em>) para o pai mais próximo.</p>
<h2>Estado: a memória que o componente lembra entre renderizações</h2>
<p>Funções JavaScript esquecem tudo ao terminar: chame de novo e as variáveis locais renascem do zero. Componentes precisam do oposto — lembrar valores entre renderizações — e é isso que <code>useState</code> fornece. A chamada devolve um <strong>par</strong>: o valor atual e a função que pede a próxima versão. Você desestrutura em consts (<code>const [numero, setNumero] = useState(0)</code>) por convenção de décadas: o primeiro nome descreve o valor, o segundo, prefixado com <code>set</code>, descreve a ação. Quando o setter é chamado, o React agenda uma nova renderização com o valor novo — a UI inteira é recalculada do seu estado, como manda a fórmula <code>UI = f(state)</code> da aula anterior.</p>
<pre>import { useState } from "react";

function Contador() {
  const [numero, setNumero] = useState(0); // valor inicial: 0

  return (
    &lt;button onClick={() =&gt; setNumero(numero + 1)}&gt;
      Clicado {numero}x
    &lt;/button&gt;
  );
}</pre>
<h2>Regras dos hooks: topo do componente, sempre</h2>
<p>Hooks só funcionam de forma previsível sob duas regras inegociáveis. Primeira: <strong>sempre no topo do componente</strong>, nunca dentro de <code>if</code>, loop, função aninhada ou retorno antecipado — porque o React identifica hooks pela <em>ordem</em> de chamada entre renderizações; chamar um hook condicionalmente embaralharia a sequência e corromperia o estado. Segunda: hooks só em componentes React e em hooks customizados, a partir do nome <code>use…</code>. O ESLint com as regras do React cobra as duas automaticamente; trate qualquer aviso como erro de projeto.</p>
<ul>
<li>No topo da função do componente — nunca dentro de <code>if</code>, <code>for</code>, <code>callback</code> ou após <code>return</code> condicional.</li>
<li>Ordem estável entre renders: mesmas chamadas, na mesma ordem, toda vez.</li>
<li>Só em componentes e hooks customizados (nome sempre começando com <code>use</code>).</li>
<li>Estado é IMUTÁVEL: nunca faça <code>numero++</code> nem <code>usuario.nome = …</code> — crie o próximo valor.</li>
</ul>
<h2>Atualizações são assíncronas e em lote: a forma funcional</h2>
<p>Chamar <code>setNumero</code> não muda a variável na hora: ele enfileira uma atualização para a próxima renderização, e o React pode agrupar várias chamadas num único render (<em>batching</em>). Consequência prática: dentro do mesmo handler, <code>numero</code> continua valendo o valor do render atual. Se você escrever <code>setNumero(numero + 1)</code> duas vezes seguidas, ambas leem o mesmo <code>numero</code> antigo e o resultado é +1 — o bug clássico. A forma funcional resolve: <code>setNumero(n =&gt; n + 1)</code> recebe o valor mais recente da fila, e duas chamadas somam +2, garantido.</p>
<pre>// ERRADO: lê o valor velho duas vezes (batching engole a 2ª)
setNumero(numero + 1);
setNumero(numero + 1); // pode resultar em +1 apenas!

// CERTO: a forma funcional lê o valor atual da fila
setNumero(n =&gt; n + 1);
setNumero(n =&gt; n + 1); // sempre +2 ✅ (e em qualquer ordem)</pre>
<div class="tip">💡 Sempre que a nova versão depende da anterior, use a forma funcional <code>setX(x =&gt; …)</code>. É a diferença entre "incrementar o que vi na tela" e "incrementar o estado real" — e só a segunda sobrevive a cliques rápidos e atualizações em lote.</div>
<h2>Objetos e arrays no estado: espalhe, não mute</h2>
<p>Objetos e arrays no <code>useState</code> pedem imutabilidade com mais razão: o React compara referências para saber se algo mudou representativamente. Mutar (<code>usuario.nome = "Ana"</code>) mantém a mesma referência — para o React, nada mudou, e a tela não atualiza. A saída é sempre construir um <strong>novo</strong> objeto/array: espalhe o anterior e sobrescreva a chave (<code>{ ...usuario, nome: "Ana" }</code>), use <code>filter</code> para remover e <code>map</code> para alterar um item mantendo os demais intactos (e, idealmente, reutilizando os objetos não tocados).</p>
<pre>const [usuario, setUsuario] = useState({ nome: "", email: "" });
// nunca mutar: espalhe o objeto atual e sobrescreva a chave
setUsuario({ ...usuario, nome: "Ana" });

const [lista, setLista] = useState([]);
setLista([...lista, novoItem]);                          // adicionar
setLista(lista.filter(x =&gt; x.id !== id));                // remover por id
setLista(lista.map(x =&gt; x.id === id ? { ...x, feito: true } : x)); // alterar um</pre>
<h2>Eventos: handlers são funções, não chamadas</h2>
<p>Eventos no React são props com nomes camelCase (<code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>) que recebem <strong>funções</strong>. O erro inaugural de todo iniciante é executar a função na hora — <code>onClick={salvar()}</code> chama na renderização em vez do clique. Passe a referência (<code>onClick={salvar}</code>) ou envolva numa arrow (<code>onClick={() =&gt; salvar(id)}</code>). Em formulários, <code>e.preventDefault()</code> impede o reload da página; em inputs controlados, <code>e.target.value</code> é o texto digitado, e você o grava no estado a cada tecla.</p>
<pre>&lt;input onChange={e =&gt; setTexto(e.target.value)} /&gt;   // campo controlado
&lt;form onSubmit={e =&gt; { e.preventDefault(); enviar(); }}&gt; // sem reload
&lt;div onClick={clique}&gt;                                  // passa a função, não o resultado!
&lt;button onClick={() =&gt; salvar(id)}&gt;Salvar&lt;/button&gt;      // arrow para passar argumentos</pre>
<div class="tip">⚠ O erro nº 1 do <code>useState</code> é mutar o valor na mão (<code>numero++</code> ou <code>usuario.nome = …</code>) esperando que a tela "perceba": sem nova referência, o React entende que nada mudou e não re-renderiza. Estado nunca se edita — cria-se a próxima versão dele.</div>
<h2>Levantando estado: dois irmãos, um dono</h2>
<p>E quando dois componentes precisam do mesmo dado — um campo de busca e a lista filtrada, por exemplo? A tentação é duplicar o estado em cada um, garantindo divergência rápida. A regra de ouro manda o contrário: <strong>suba o estado para o ancestral comum mais próximo</strong> e desça-o via props. O irmão que só lê recebe o valor; o que escreve recebe também o setter ou um callback. "Lifting state up" não é gambiarra: é arquitetura. Um estado mora num único lugar, e a árvore inteira observa esse lugar — sem fonte dupla de verdade, sem sincronização manual.</p>
<div class="tip">💡 Regra de ouro: se dois componentes usam o mesmo estado, ele pertence ao pai deles — não duplicado em cada um. Procure o ancestral comum mais próximo, coloque <code>useState</code> lá e distribua valor + callbacks pelos ramos.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um contador com <code>useState</code> usando a forma funcional para incrementar/decrementar, e prove com um botão "+2" chamando o setter duas vezes no mesmo handler.</li>
<li>Monte uma lista de tarefas (array de objetos) com adicionar (spread), remover (<code>filter</code> por id) e concluir (<code>map</code> com spread por item) — sem mutar nenhum objeto existente.</li>
<li>Separe busca e lista em dois componentes irmãos: levante o termo de busca para um pai comum, passando o valor e um <code>onChange</code> para a busca e a lista filtrada para a listagem.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>useState</code> devolve o par <code>[valor, setValor]</code>: o setter agenda a próxima renderização; desestruture sempre no topo do componente.</li>
<li>Hooks vivem no topo, em ordem estável, nunca em condicionais — o React casa hooks por posição entre renders.</li>
<li>Atualizações são assíncronas e em lote: quando o novo valor depende do anterior, use a forma funcional <code>setX(x =&gt; …)</code>.</li>
<li>Objetos e arrays: nunca mute — espalhe para atualizar chaves, <code>filter</code> para remover, <code>map</code> para alterar um item.</li>
<li>Eventos recebem funções (nunca o resultado da chamada), <code>preventDefault()</code> evita reload, e estado compartilhado sobe para o ancestral comum.</li>
</ul>`,
'rc-3': `<p><strong>Nesta aula, você vai aprender...</strong> a sincronizar componentes com o mundo externo usando <code>useEffect</code>: os três modos de dependência, a função de limpeza que evita vazamentos, buscas de dados seguras com <code>AbortController</code> e, sobretudo, quando <em>não</em> usar efeito algum — porque derivar dados no corpo do componente elimina uma classe inteira de bugs.</p>
<h2>Efeitos: o que roda depois que o componente pinta</h2>
<p>Renderizar é puro e declarativo — dadas props e estado, o JSX sai. Mas o mundo real tem efeitos colaterais: buscar na rede, assinar um timer, mudar o título da aba, ouvir eventos globais do teclado. <code>useEffect</code> é a ponte entre o componente e esse mundo: o callback que você passa roda <strong>depois</strong> que o React comitou a pintura na tela, de forma que o DOM sempre reflete o estado renderizado antes de qualquer efeito tocar o ambiente. Pense nele como o "pós-expediente" do componente: a tela já está na parede; agora você pode ligar os aparelhos.</p>
<pre>useEffect(() =&gt; {
  // roda DEPOIS que o componente aparece na tela
  document.title = \`Contador: \${numero}\`;
}, [numero]); // dependências: re-roda quando numero muda</pre>
<h2>Os três modos: toda renderização, uma vez, ou quando muda</h2>
<p>O segundo argumento do <code>useEffect</code> — o array de dependências — seleciona o modo de disparo, e escolher errado é a fonte nº 1 de loops infinitos e buscas duplicadas em React. Sem array, o efeito roda após <em>toda</em> renderização (útil só em casos raros, como sincronizar um log). Com array vazio <code>[]</code>, roda uma única vez na montagem (carregar dados iniciais, inscrever listeners globais). Com dependências listadas, roda na montagem e sempre que qualquer uma delas mudar por identidade (a comparação é <code>Object.is</code>) — o modo padrão para reagir a uma prop ou estado específico.</p>
<pre>// SEM array: roda em TODA renderização (cuidado: pode virar loop)
useEffect(() =&gt; { /* ... */ });

// array vazio: roda 1 vez, na montagem
useEffect(() =&gt; {
  carregarDadosIniciais();
}, []);

// com dependências: roda na montagem e quando id mudar
useEffect(() =&gt; {
  buscar(\`/api/usuarios/\${id}\`);
}, [id]);</pre>
<div class="tip">💡 Se um efeito atualiza estado que está nas próprias dependências sem critério de parada, você criou um loop: render → efeito → setEstado → render → efeito… A cura é quase sempre redesenhar: o dado derivado devia ser calculado, não sincronizado.</div>
<h2>Cleanup: a função que todos esquecem (e pagam em vazamento)</h2>
<p>Todo efeito que adquire um recurso — timer, listener, conexão, subscription — precisa liberar esse recurso ao desmontar ou antes de re-executar. O <code>return</code> do callback do efeito é exatamente esse ponto de limpeza: o React o chama na desmontagem do componente e imediatamente antes de rodar o efeito de novo com novas dependências. Sem cleanup, timers continuam disparando sobre componentes mortos, listeners acumulam a cada montagem e a memória incha — o <em>memory leak</em> clássico de SPAs descuidadas, que em desenvolvimento nem sempre aparece e em produção vira lentidão fantasma.</p>
<pre>useEffect(() =&gt; {
  const timer = setInterval(relogio, 1000);

  return () =&gt; {
    clearInterval(timer); // LIMPA ao desmontar e antes de re-executar
  };
}, []);

// padrão idêntico para listeners:
useEffect(() =&gt; {
  const aoRolar = () =&gt; setRolou(window.scrollY &gt; 100);
  window.addEventListener("scroll", aoRolar);
  return () =&gt; window.removeEventListener("scroll", aoRolar); // sempre remova o mesmo listener
}, []);</pre>
<h2>Busca de dados com AbortController: cancelando o que ficou velho</h2>
<p>O cenário real de busca tem uma corrida traiçoeira: o usuário digita "ana", depois "anabela"; se a primeira requisição demora mais que a segunda, a resposta <em>velha</em> chega por último e sobrescreve a tela com dados obsoletos. A correção é abortar a requisição anterior a cada mudança de dependência: crie um <code>AbortController</code> no efeito, passe seu <code>signal</code> ao <code>fetch</code> e chame <code>abort()</code> no cleanup. O fetch cancelado rejeita com <code>AbortError</code>, que você ignora de propósito — ele não é erro, é descarte. Em apps grandes, bibliotecas como React Query escondem essa mecânica, mas entendê-la uma vez é entender metade do mundo assíncrono.</p>
<pre>useEffect(() =&gt; {
  const ctrl = new AbortController();

  fetch(\`/api/usuarios/\${id}\`, { signal: ctrl.signal })
    .then(r =&gt; r.json())
    .then(setUsuario)
    .catch(e =&gt; { if (e.name !== "AbortError") setErro(e); });

  return () =&gt; ctrl.abort(); // cancela a busca velha se id mudar rápido
}, [id]);</pre>
<div class="tip">⚠ Efeito sem limpeza é vazamento adiado: o timer ou listener sobrevive ao componente e continua a disparar sobre uma tela que já não existe. Sempre que o efeito adquire algo (timer, listener, conexão), o <code>return</code> deve devolver o recurso.</div>
<h2>Quando useEffect NÃO é necessário</h2>
<p>A pergunta mais valiosa sobre efeitos não é "como escrevo?", e sim "isso precisava ser um efeito?". Três casos respondem "não": <strong>transformar props ou estado em valores derivados</strong> — calcule no corpo do componente, durante o render, porque o valor derivado não é um fato sobre o mundo externo, é aritmética; <strong>reagir a eventos do usuário</strong> — o handler de clique já é o lugar natural, sem efeito de reforço; e <strong>sincronizar um estado com outro estado</strong> — se B existe só porque A mudou, B devia ser computado a partir de A, não armazenado. A frase que resume anos de depuração: se você precisa de efeito para transformar dados antes de renderizar, o bug é de renderização — derive no corpo.</p>
<ul>
<li>Valores derivados de props/estado → calcule no corpo, sem <code>useState</code>, sem efeito.</li>
<li>Handlers de eventos → já são o "efeito" natural; não replique em <code>useEffect</code>.</li>
<li>Sincronizar estado↔estado → desenhe de novo: um é a fonte, o outro é cálculo.</li>
</ul>
<div class="tip">💡 "Se você precisa de useEffect para transformar dados antes da renderização, você tem um bug de renderização." Derive no corpo, e os efeitos sobram apenas para o que é verdadeiramente externo: rede, timers, listeners e DOM imperativo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um relógio com <code>setInterval</code> dentro de <code>useEffect</code> e a limpeza com <code>clearInterval</code> no retorno; monte e desmonte o componente algumas vezes e confirme no DevTools que nenhum timer sobrevive.</li>
<li>Implemente uma busca por id com <code>AbortController</code>: o cleanup aborta a requisição anterior e o <code>catch</code> ignora apenas <code>AbortError</code>, guardando os demais erros num estado próprio.</li>
<li>Refatore um componente que usa <code>useEffect</code> + <code>useState</code> para espelhar um derivado (ex.: nome completo a partir de nome/sobrenome) removendo ambos e calculando no corpo do render.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>useEffect</code> roda depois da pintura e sincroniza o componente com o mundo externo: rede, timers, listeners, título da aba.</li>
<li>Dependências decidem o disparo: sem array (toda renderização), <code>[]</code> (montagem) e <code>[deps]</code> (mudanças por <code>Object.is</code>).</li>
<li>Cleanup no retorno libera timers e listeners na desmontagem e antes de re-executar — sem ele, vazamento garantido.</li>
<li>Buscas seguras abortam a requisição velha com <code>AbortController</code> e tratam <code>AbortError</code> como descarte, não como falha.</li>
<li>Derivados não são efeitos: calcule no corpo do componente e reserve efeitos para o que é genuinamente externo.</li>
</ul>`,
'rc-4': `<p><strong>Nesta aula, você vai aprender...</strong> os padrões profissionais que separam um protótipo de um produto: listas estáveis com <code>key</code>, formulários controlados com um handler único, otimização medida com <code>memo</code>/<code>useMemo</code>/<code>useCallback</code> (sem superstição), estado global simples com Context — e uma estrutura de projeto que escala sem virar labirinto.</p>
<h2>Listas com key: identidade é assunto sério</h2>
<p>Quando você renderiza <code>itens.map(...)</code>, o React precisa saber qual elemento da lista corresponde a qual item entre um render e outro, para reaproveitar o DOM e preservar estado interno (um input digitado, um checkbox marcado) no lugar certo. Essa identidade é a <code>key</code> — e ela precisa ser <strong>estável, única entre irmãos e ligada ao dado</strong>, tipicamente o <code>id</code> do banco. Usar o índice do array (<code>key={index}</code>) como atalho é o bug silencioso clássico: ao reordenar, filtrar ou remover do meio, o React passa a acreditar que o item da posição 2 continua sendo o mesmo, e input/estado de um usuário aparece no card de outro.</p>
<pre>{usuarios.map(u =&gt; (
  &lt;Item key={u.id} dados={u} /&gt;  // id estável: identidade correta sempre
))}
// NUNCA: key={index} em lista que pode reordenar, filtrar ou crescer</pre>
<p>Regra prática de bolso: se a lista é <strong>estática</strong> (nunca muda) e sem estado interno, o índice funciona; em qualquer lista viva — ordenável, filtrável, editável — use o id do domínio. E se o objeto não tem id porque você o criou no cliente, gere um uma vez na criação (ex.: <code>crypto.randomUUID()</code>) e nunca regenere durante o render.</p>
<h2>Formulários controlados: um handler para todos os campos</h2>
<p>Um input é <em>controlado</em> quando o React é a fonte da verdade do seu valor: cada tecla atualiza o estado, e o estado alimenta o <code>value</code>. O padrão profissional multiplica esse design por N campos com uma única função genérica: o handler lê <code>name</code> e <code>value</code> do evento e atualiza o campo correspondente via chave computada (<code>[name]: value</code>). Resultado: adicionar um campo ao formulário é adicionar uma linha de JSX e um campo no objeto inicial — sem um handler por campo, sem lógica duplicada, sem campo esquecido de sincronizar.</p>
<pre>function Form() {
  const [form, setForm] = useState({ nome: "", email: "", telefone: "" });

  function mudar(e) {
    const { name, value } = e.target;
    setForm(f =&gt; ({ ...f, [name]: value })); // chave computada genérica
  }

  return (
    &lt;form onSubmit={e =&gt; { e.preventDefault(); enviar(form); }}&gt;
      &lt;label&gt;Nome &lt;input name="nome" value={form.nome} onChange={mudar} /&gt;&lt;/label&gt;
      &lt;label&gt;E-mail &lt;input name="email" type="email" value={form.email} onChange={mudar} /&gt;&lt;/label&gt;
      &lt;label&gt;Telefone &lt;input name="telefone" value={form.telefone} onChange={mudar} /&gt;&lt;/label&gt;
      &lt;button type="submit"&gt;Salvar&lt;/button&gt;
    &lt;/form&gt;
  );
}</pre>
<div class="tip">💡 O nome (<code>name</code>) do input <em>é</em> a chave do estado: alinhar os dois elimina uma classe de bugs de campo trocado. Para checkbox use <code>checked</code> + <code>e.target.checked</code>; para select, o mesmo handler funciona sem mudança.</div>
<h2>Performance: memo, useMemo e useCallback — medindo antes de otimizar</h2>
<p>React re-renderiza por padrão quando o pai re-renderiza, e a maioria dos apps reais é rápida mesmo assim. Três ferramentas existem para os casos em que isso deixa de ser verdade: <code>React.memo</code> envolve um componente e só o re-renderiza se as props mudarem (comparação rasa); <code>useMemo</code> memoriza o resultado de um cálculo derivado caro entre renders; <code>useCallback</code> estabiliza a identidade de uma função para que filhos <code>memo</code>-izados não vejam "props novas" a cada render. O erro de iniciante entusiasmado é envolver tudo "por precaução": cada memo custa memória, comparação e legibilidade, e pode esconder o problema real — um estado no lugar errado que força a árvore inteira a redesenhar.</p>
<pre>import { memo, useMemo, useCallback } from "react";

// memo: pula o render se as props forem iguais (comparação rasa)
const CartaoLento = memo(function CartaoLento({ dados }) { /* ... */ });

// useMemo: memoiza cálculo derivado caro
const ordenados = useMemo(
  () =&gt; [...itens].sort((a, b) =&gt; a.preco - b.preco),
  [itens] // recalcula só quando itens muda
);

// useCallback: função estável para passar a filhos memo / deps de efeito
const salvar = useCallback(() =&gt; api.post("/itens", form), [form]);</pre>
<div class="tip">⚠ Não envolva TUDO em memo/useCallback "por precaução" — isso custa memória e legibilidade. Otimize quando houver problema MEDIDO (React DevTools Profiler, contagem de renders): primeiro meça, depois intervenha no gargalo específico.</div>
<h2>Context: estado global simples, sem biblioteca nova</h2>
<p>Quando um dado precisa alcançar muitos níveis da árvore sem ser repassado de mão em mão (<em>prop drilling</em>), o Context embutido resolve com elegância doméstica. Você cria o contexto, envolve a subárvore num <code>Provider</code> com o valor (estado + setters), e qualquer descendente lê com <code>useContext</code> — sem passar props por intermediários desinteressados. O desenho canônico guarda poucas coisas globais verdadeiras: tema, usuário autenticado, carrinho. Context não é varinha mágica de performance — mudar o valor re-renderiza todos os consumidores —, por isso bibliotecas como Zustand/Redux entram quando a escala ou a frequência de atualização apertar.</p>
<pre>import { createContext, useContext, useState } from "react";

const TemaCtx = createContext(null); // contexto do tema

function App() {
  const [tema, setTema] = useState("dark");
  return (
    &lt;TemaCtx.Provider value={{ tema, setTema }}&gt;{/* valor + ação juntos */}
      &lt;Pagina /&gt;
    &lt;/TemaCtx.Provider&gt;
  );
}

// qualquer descendente consome sem prop drilling:
function Pagina() {
  const { tema, setTema } = useContext(TemaCtx);
  return &lt;button onClick={() =&gt; setTema(tema === "dark" ? "light" : "dark")}&gt;
    Tema: {tema}
  &lt;/button&gt;;
}</pre>
<h2>Estrutura de projeto que escala</h2>
<p>Organização de pastas é arquitetura visível: quando o time sabe onde uma coisa vive, achar código leva segundos. O layout consolidado separa <strong>UI reutilizável</strong> (<code>components/</code>) de <strong>telas</strong> (<code>pages/</code>), <strong>lógica</strong> de estado em <code>hooks/</code>, <strong>rede</strong> em <code>services/</code>, <strong>global</strong> em <code>contexts/</code> e <strong>puro</strong> em <code>utils/</code>. A regra de dependência saudável aponta para dentro: páginas importam componentes, hooks e services; utilidades não importam nada de cima. Quando um componente cresce demais, extraia um hook customizado — a lógica reutilizável mora ali, não enterrada no JSX.</p>
<pre>src/
  components/   // UI reutilizável (botões, cards, modais)
  pages/        // telas (Home, Login, Produto) — só montam peças
  hooks/        // lógica reutilizável (useFetch, useCarrinho)
  services/     // chamadas de API (axios/fetch centralizados)
  contexts/     // estado global (tema, auth, carrinho)
  utils/        // helpers puros (formatar preço, datas)
  types/        // interfaces e tipos compartilhados</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Renderize uma lista de usuários com <code>key={u.id}</code>; depois remova o primeiro item e confirme, com um input dentro de cada item, que o texto digitado permanece no usuário certo.</li>
<li>Construa um formulário controlado com um único handler <code>mudar</code> usando chave computada, cobrindo texto, e-mail, select e checkbox — e um submit com <code>preventDefault</code> que exibe os valores.</li>
<li>Crie um Context de tema (claro/escuro) com Provider na raiz e consumo em um componente profundo via <code>useContext</code>, sem nenhuma prop repassada pelos intermediários; organize o projeto em <code>components/pages/hooks/services/contexts/utils</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>key</code> é identidade: use o id estável do domínio; índice do array só serve em listas estáticas sem estado interno.</li>
<li>Formulários controlados: um handler genérico com <code>[name]: value</code> cobre todos os campos; o <code>name</code> do input é a chave do estado.</li>
<li><code>memo</code>, <code>useMemo</code> e <code>useCallback</code> são remédios medidos para gargalos reais — aplicar por precaução custa memória e legibilidade.</li>
<li>Context distribui estado global simples (tema, auth) sem prop drilling; consumidores re-renderizam juntos quando o valor muda.</li>
<li>Estrutura escalável: componentes, páginas, hooks, services, contexts e utils com dependências apontando para dentro.</li>
</ul>`,
'nd-1': `<p><strong>Nesta aula, você vai aprender...</strong> o que o Node.js realmente é — JavaScript fora do navegador, com acesso a arquivos, rede e processo —, como o <em>event loop</em> permite que uma única thread atenda milhares de conexões, os dois sistemas de módulos (CommonJS e ES Modules), o uso assíncrono do <code>fs</code>, um servidor HTTP nativo sem framework e o papel de <code>process.env</code> na configuração.</p>
<h2>Node = JavaScript sem navegador, com superpoderes de sistema</h2>
<p>No navegador, o JavaScript vive numa caixa de areia pensada para segurança: sem acesso direto a arquivos, sem escutar portas de rede, sem gerenciar processos do sistema. O Node pega a mesma linguagem e o motor V8 e a coloca para correr no computador/servidor, com um conjunto de APIs extras — <code>fs</code> para arquivos, <code>net/http</code> para rede, <code>process</code> para o próprio processo, <code>child_process</code> para executar outros programas. A analogia certeira: o browser é um aquário; o Node é o oceano com a mesma gramática de peizes — mesma língua, ambiente muito mais vasto.</p>
<p>Isso tem consequência estratégica enorme: uma única linguagem na stack inteira. O componente de formulário em React e a rota que recebe seus dados em Node falam o mesmo JS, compartilham bibliotecas de validação e conceitos — e a equipe inteira precisa dominar uma só língua em vez de duas. O preço é responsabilidade: você agora toca o disco, a rede e a memória de verdade, e boas práticas de servidor (assíncrono, seguro, observável) viram o conteúdo das próximas aulas.</p>
<h2>Event loop: uma thread atendendo milhares de requisições</h2>
<p>O Node é <strong>single-thread</strong>: existe uma pilha de chamadas principal executando JavaScript em um fio só. O truque que o torna escalável não é paralelismo de CPU, é <strong>assincronicidade de I/O</strong>: quando o código pede algo lento (ler um arquivo, esperar a rede, consultar o banco), o Node entrega a tarefa ao sistema operacional/libuv e continua atendendo outras requisições enquanto espera. Os resultados voltam como <em>callbacks</em> enfileirados numa fila de eventos (<em>event loop</em>): a cada volta do loop, ele processa a pilha até esvaziar, depois drena callbacks prontos, e repete. Uma thread, milhares de sockets abertos esperando respostas — porque esperar não ocupa a thread.</p>
<pre>// A coreografia do event loop (simplificada):
// 1. Executa o código síncrono até o fim da pilha
// 2. Operações de I/O (rede, disco) ficam rodando "fora", no SO
// 3. Quando terminam, seus callbacks entram na fila
// 4. Event loop drena a fila, um callback por vez
// → 1 thread atende MILES de conexões simultâneas

// Ilustração: o fs assíncrono NÃO bloqueia as outras requisições
import { promises as fs } from "node:fs";
const dados = await fs.readFile("config.json", "utf8"); // aguarda sem travar o loop</pre>
<div class="tip">💡 A regra de ouro do Node: código síncrono pesado (loop de milhões de iterações, compressão grande) bloqueia <em>todas</em> as requisições, porque ocupa a única thread. Trabalho de CPU puro pertence a worker threads ou filas — I/O, ao contrário, é o habitat natural do event loop.</div>
<h2>Módulos: CommonJS (require) e ES Modules (import)</h2>
<p>Node nasceu com CommonJS: <code>require</code> carrega, <code>module.exports</code> publica. O padrão moderno da linguagem são os ES Modules nativos: <code>import</code>/<code>export</code>, estáticos e analisáveis pelas ferramentas. Em projetos novos, use ESM (<code>"type": "module"</code> no <code>package.json</code>) e importe módulos embutidos com o prefixo <code>node:</code> (<code>node:fs</code>), que torna explícito que é API do Node, não dependência do npm. Bibliotecas publicadas oferecem um ou ambos os formatos; o import moderno é a escolha default em 2026.</p>
<pre>// CommonJS (tradicional — ainda vastíssimo em produção):
const fs = require("fs");
module.exports = { minhaFuncao };

// ES Modules (moderno — use em projetos novos):
import fs from "node:fs"; // prefixo node: = embutido, nunca do npm
export function minhaFuncao() { /* ... */ }
export default minhaFuncao; // um export padrão por módulo, quando fizer sentido</pre>
<h2>FS: arquivos sem travar o servidor</h2>
<p>Ler e escrever arquivos em servidor é sempre assíncrono: <code>fs.promises</code> oferece a API de Promises que casa com <code>await</code>, e o event loop continua atendendo requisições enquanto o disco gira. As versões <code>*Sync</code> (<code>readFileSync</code>) bloqueiam a thread inteira pelo tempo do disco — legítimas em scripts de build e inicialização, venenosas dentro de um handler de requisição. Outras operações do dia a dia: <code>writeFile</code>, <code>appendFile</code>, <code>mkdir</code> recursivo e <code>readdir</code> para listar pastas.</p>
<pre>import { promises as fs } from "node:fs";

// assíncrono (SEMPRE dentro de um servidor):
const dados = await fs.readFile("config.json", "utf8");
await fs.writeFile("saida.txt", "conteúdo processado");
await fs.mkdir("uploads", { recursive: true }); // cria pastas aninhadas de uma vez
const arquivos = await fs.readdir("uploads");

// síncrono: SÓ em scripts de build/init, nunca em handler de request
const sync = fs.readFileSync("seed.txt", "utf8");</pre>
<h2>HTTP nativo: um servidor em 10 linhas, sem framework</h2>
<p>Antes de qualquer framework, vale enxergar o HTTP puro do Node: <code>http.createServer</code> recebe uma função <code>(req, res)</code> chamada a cada requisição. Você lê método e URL de <code>req</code>, escreve status e headers com <code>writeHead</code> e fecha com <code>end</code>. Não há roteamento, parsing de JSON ou middleware embutidos — é exatamente essa falta que o Express preenche na próxima aula — mas entender a base desmistifica tudo: frameworks são conveniência sobre este mesmo <code>createServer</code>.</p>
<pre>import http from "node:http";

const server = http.createServer((req, res) =&gt; {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ erro: "não encontrado" }));
});

server.listen(process.env.PORT || 3000, () =&gt;
  console.log("Servidor HTTP nativo na porta 3000"));</pre>
<div class="tip">⚠ Um único <code>readFileSync</code> dentro de um handler trava a thread inteira pelo tempo do disco — todas as requisições esperam. No servidor, <code>*Sync</code> só na inicialização; durante a operação, sempre a forma assíncrona com <code>promises</code>.</div>
<h2>process e environment: configuração fora do código</h2>
<p>O objeto global <code>process</code> descreve o programa em execução: <code>process.env</code> traz as variáveis de ambiente do sistema (porta, modo, chaves), <code>process.argv</code> traz os argumentos de linha de comando, <code>process.cwd()</code> é a pasta atual e <code>process.exit(código)</code> encerra o processo — código 0 para sucesso, 1 para erro, que scripts e CI interpretam. A filosofia é a dos <em>Twelve-Factor Apps</em>: configuração mora no ambiente, não no código, para o mesmo artefato rodar em dev, teste e produção trocando só variáveis. Em desenvolvimento, um arquivo <code>.env</code> (carregado por biblioteca como dotenv) mantém os valores locais; em produção, o segredo vem da plataforma de deploy.</p>
<pre>process.env.PORT        // porta onde o servidor escuta
process.env.NODE_ENV    // "development" | "production"
process.argv            // argumentos passados na linha de comando
process.cwd()           // diretório atual do processo
process.exit(1);        // encerra com código de erro (CI enxerga a falha)</pre>
<div class="tip">💡 Nunca hardcode segredos no código. Use variáveis de ambiente (<code>.env</code> no dev, secrets da plataforma no deploy), adicione <code>.env</code> ao <code>.gitignore</code> e trate qualquer segredo commitado por acidente como comprometido: rotacione, não apenas apague.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um módulo em ES Modules (<code>"type": "module"</code>) que lê um <code>config.json</code> com <code>fs.promises</code> e exporta uma função de busca; importe-o de outro arquivo usando o prefixo <code>node:</code> nos embutidos.</li>
<li>Suba um servidor HTTP nativo com rotas <code>/health</code> (200 JSON) e <code>404</code> para o resto, escutando em <code>process.env.PORT || 3000</code>; teste com <code>curl</code> e confirme os códigos de status.</li>
<li>Crie um script CLI que lê <code>process.argv</code>, lê um arquivo de texto de forma assíncrona e escreve a contagem de linhas em outro arquivo — sem nenhuma chamada <code>*Sync</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Node é JavaScript fora do navegador: mesma linguagem, com APIs de arquivo, rede e processo — uma língua só na stack inteira.</li>
<li>O event loop é single-thread, mas I/O assíncrono não bloqueia: 1 thread atende milhares de conexões esperando em paralelo.</li>
<li>Módulos: CommonJS (<code>require</code>/<code>module.exports</code>) é o legado; ES Modules (<code>import</code>/<code>export</code>) é o padrão em projetos novos, com prefixo <code>node:</code>.</li>
<li>No servidor, <code>fs</code> é sempre assíncrono (<code>promises</code> + <code>await</code>); as versões <code>*Sync</code> ficam para build/init.</li>
<li>HTTP nativo é <code>createServer</code> + <code>writeHead</code>/<code>end</code> — frameworks são conveniência sobre ele; configuração séria vive em <code>process.env</code>, nunca hardcoded.</li>
</ul>`,
'nd-2': `<p><strong>Nesta aula, você vai aprender...</strong> a construir uma API REST profissional com Express: rotas e verbos HTTP com seus códigos de status, um CRUD completo e honesto, middleware como mecanismo central de composição (logging, validação), tratamento de erros centralizado e a arquitetura em camadas rotas → controllers → services → models que escala sem virar espaguete.</p>
<h2>Express: o framework padrão sobre o HTTP nativo</h2>
<p>O servidor HTTP nativo da aula anterior ensina o fundamento, mas escrever roteamento, parsing de JSON e composição manual em cada projeto é reinventar roda. O Express é a camada de conveniência dominante sobre <code>http.createServer</code>: ele registra rotas por método e caminho, parseia o corpo JSON com <code>express.json()</code>, expõe <code>req.params/query/body</code> já interpretados e responde com <code>res.json()</code>/<code>res.status()</code>. Três linhas e você tem um esqueleto de API; o resto da aula é a disciplina para fazê-lo crescer direito.</p>
<pre>import express from "express";

const app = express();
app.use(express.json()); // parse de JSON no corpo (sem isto, req.body vem vazio)

app.get("/api/usuarios", (req, res) =&gt; {
  res.json(usuarios); // 200 + JSON automaticamente
});

app.listen(3000, () =&gt; console.log("API on :3000"));</pre>
<h2>REST: o vocabulário de verbos e status</h2>
<p>REST não é um protocolo novo: é HTTP usado com disciplina. Cada recurso tem uma URL (<code>/api/usuarios</code>, <code>/api/usuarios/5</code>) e os verbos declaram a intenção de forma uniforme — GET lê, POST cria, PUT substitui por inteiro, PATCH ajusta parcialmente, DELETE remove. Os códigos de status são a outra metade da frase: dizem ao cliente, sem corpo de resposta, <em>como</em> terminou. Usar 200 para tudo ("deu certo, confie") destrói essa linguagem e força todo cliente a parsear o corpo para saber se o pedido foi aceito.</p>
<pre>GET    /api/usuarios         → listar
GET    /api/usuarios/5       → um recurso
POST   /api/usuarios         → criar (201 Created)
PUT    /api/usuarios/5       → substituir inteiro
PATCH  /api/usuarios/5       → atualizar parcial
DELETE /api/usuarios/5       → remover (204 No Content)

Status codes que você usa toda semana:
200 OK | 201 Created | 204 No Content (sem corpo)
400 Requisição inválida | 401 Não autenticado | 403 Sem permissão
404 Não encontrado | 409 Conflito | 422 Dados inválidos
500 Erro interno (nunca detalhe o stack trace ao cliente)</pre>
<h2>CRUD completo: criar e atualizar com validação e 404 honesto</h2>
<p>Um CRUD profissional responde três perguntas em cada handler: os dados de entrada fazem sentido? O recurso existe? O que aconteceu, em status, foi o esperado? Criar exige validar campos obrigatórios antes de tocar o banco e responder <strong>201</strong> com o recurso criado (o cliente já o recebe pronto, sem refazer um GET). Atualizar parcial (<code>PATCH</code>) deve reconhecer recurso inexistente com <strong>404</strong> — não fingir sucesso atualizando nada. Esse trio — validação, status correto, corpo com o recurso — é a marca de uma API confiável.</p>
<pre>// CRIAR: valida, persiste, responde 201 com o recurso novo
app.post("/api/usuarios", async (req, res) =&gt; {
  const { nome, email } = req.body;
  if (!nome || !email)
    return res.status(400).json({ erro: "campos obrigatórios: nome, email" });
  const usuario = await db.usuarios.create({ nome, email });
  res.status(201).json(usuario); // criado: devolva o objeto final
});

// ATUALIZAR PARCIAL: 404 honesto quando o id não existe
app.patch("/api/usuarios/:id", async (req, res) =&gt; {
  const usuario = await db.usuarios.update(req.params.id, req.body);
  if (!usuario)
    return res.status(404).json({ erro: "usuário não encontrado" });
  res.json(usuario); // 200 com o recurso atualizado
});</pre>
<div class="tip">💡 Regra de API respeitada: <strong>nunca</strong> devolva 200 para criação (use 201), nunca finja sucesso num PATCH de id inexistente (use 404), e nunca exponha stack trace em erro 500 ao cliente — logue no servidor, responda genérico.</div>
<h2>Middleware: a força multiplicadora do Express</h2>
<p>Middleware é uma função <code>(req, res, next)</code> executada <em>antes</em> (ou entre) handlers: ela pode inspecionar, modificar, registrar ou <strong>barrar</strong> a requisição. A regra mecânica que governa tudo: ou o middleware responde (<code>res.json()</code> e fim), ou chama <code>next()</code> para a cadeia continuar — esquecer o <code>next()</code> trava a requisição para sempre, o bug mais paciente do Express. Com esse mecanismo você compõe preocupações transversais uma única vez: log de requisições, parsing, validação, autenticação e tratamento de erros, reutilizados por todas as rotas.</p>
<pre>// log de requisições: registra ANTES de qualquer rota
app.use((req, res, next) =&gt; {
  console.log(\`\${req.method} \${req.path}\`);
  next(); // SEMPRE chamar next() — ou a request morre aqui, silenciosa
});

// validação como middleware reutilizável:
function validarEmail(req, res, next) {
  if (!req.body?.email?.includes("@"))
    return res.status(422).json({ erro: "email inválido" });
  next();
}
app.post("/api/usuarios", validarEmail, criarUsuario); // encadeia valida→handler</pre>
<h2>Tratamento central de erros: um lugar só para o caos</h2>
<p>Sem um handler central, cada rota precisa repetir <code>try/catch</code> e formatar erro do seu jeito — inconsistência garantida. O padrão Express delega: dentro do handler, qualquer falha vai para <code>next(err)</code>; um middleware de erro <strong>de quatro parâmetros</strong> <code>(err, req, res, next)</code>, registrado por último, recebe tudo, loga com contexto e responde de forma uniforme. O cliente vê mensagens seguras e consistentes; você vê o stack trace completo nos logs do servidor, onde ele pertence.</p>
<pre>// rota arriscada: delega o erro ao handler central
app.get("/relatorio", async (req, res, next) =&gt; {
  try { await gerarRelatorio(req.params.id); }
  catch (e) { next(e); } // não responda aqui: delegue
});

// ÚLTIMO middleware = handler de erro (4 parâmetros!):
app.use((err, req, res, next) =&gt; {
  console.error(err); // log completo no servidor
  res.status(err.status || 500).json({ erro: "algo falhou" }); // genérico ao cliente
});</pre>
<div class="tip">⚠ Dois erros de middleware que travam produção: esquecer o <code>next()</code> (requisição pendurada até o timeout) e registrar o handler de erro <em>antes</em> das rotas (ele nunca recebe nada). Ordem importa: parsing → rotas → 404 → handler de erro, sempre nessa sequência.</div>
<h2>Arquitetura em camadas: rotas, controllers, services, models</h2>
<p>Quando o arquivo principal passa de algumas centenas de linhas, a estrutura plana vira espaguete: validação, regra de negócio e SQL misturados no mesmo handler. A divisão profissional separa responsabilidades em camadas com setas de dependência num só sentido: <strong>rotas</strong> apenas ligam método+URL a um controller; <strong>controllers</strong> traduzem HTTP (req/res, status); <strong>services</strong> concentram a regra de negócio, testável sem HTTP; <strong>models</strong> tocam o banco e só o banco. Testar a regra de negócio deixa de exigir subir um servidor — você chama o service diretamente.</p>
<pre>// rotas/usuarios.js — só liga URL → controller, nada mais
router.post("/api/usuarios", validarEmail, usuariosController.criar);

// controllers/usuariosController.js — traduz HTTP
export async function criar(req, res, next) {
  try {
    const u = await usuariosService.criar(req.body); // regra mora no service
    res.status(201).json(u);
  } catch (e) { next(e); }
}

// services/usuariosService.js — regra de negócio (testável sem HTTP)
export async function criar({ nome, email }) {
  if (await usuarioModel.existeEmail(email)) throw conflito("email em uso");
  return usuarioModel.insert({ nome, email }); // model só fala com o banco
}</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um CRUD de produtos em memória com os cinco verbos, respondendo 201 na criação, 204 sem corpo na exclusão e 404 honesto em id inexistente — com mensagens de erro consistentes.</li>
<li>Extraia um middleware de log (método + caminho + duração) e um de validação reutilizável, encadeando-os antes dos handlers de criação e atualização; prove que esquecer o <code>next()</code> trava a rota.</li>
<li>Separe a API em rotas/controllers/services/models e centralize os erros num handler quádruplo registrado por último; crie um endpoint que lança erro e confirme a resposta genérica ao cliente com o stack completo no log do servidor.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Express é conveniência sobre o HTTP nativo: rotas por verbo+URL, JSON parseado e helpers de resposta em poucas linhas.</li>
<li>REST é disciplina de HTTP: verbos declaram intenção e status declaram desfecho (201 ao criar, 204 sem corpo, 404 honesto, 422 inválido, 500 genérico).</li>
<li>CRUD sério valida na entrada, devolve o recurso criado e distingue "não existe" de "sucesso fingido" — o cliente nunca precisa adivinhar.</li>
<li>Middleware compõe logging, validação e autenticação; ou responde, ou chama <code>next()</code> — esquecer trava a requisição.</li>
<li>Erros delegados via <code>next(err)</code> terminam num handler central por último; camadas rotas→controllers→services→models mantêm a regra testável sem HTTP.</li>
</ul>`,
'nd-3': `<p><strong>Nesta aula, você vai aprender...</strong> a proteger uma API de verdade: autenticação com JWT e senhas com hash bcrypt, o pacote defensivo essencial (<code>helmet</code>, rate limit e validação com Zod), CORS configurado sem abrir a porteira, e o checklist de deploy que separa um protótipo de um serviço que pode dormir tranquilo.</p>
<h2>Autenticação com JWT: token que prova quem você é</h2>
<p>Autenticar é provar identidade a cada requisição, porque HTTP é stateless: o servidor não lembra de você entre chamadas. O JWT (<em>JSON Web Token</em>) resolve com uma credencial auto-contida: no login, o servidor verifica a senha, assina um token com os dados essenciais (<code>id</code>, <code>papel</code>) usando um segredo que só ele conhece, e o cliente o apresenta em toda requisição seguinte no header <code>Authorization: Bearer …</code>. O middleware de proteção verifica a assinatura e injeta o usuário em <code>req.usuario</code> — rotas protegidas simplesmente encadeiam esse middleware, e tokens expirados ou adulterados recebem 401 imediato.</p>
<pre>import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// LOGIN: verifica a credencial e emite token de curta duração
app.post("/login", async (req, res) =&gt; {
  const usuario = await encontrarUsuario(req.body.email);
  if (!usuario || !(await bcrypt.compare(req.body.senha, usuario.senhaHash))) {
    return res.status(401).json({ erro: "credenciais inválidas" }); // genérico: não vaze existência
  }
  const token = jwt.sign(
    { id: usuario.id, papel: usuario.papel }, // só o mínimo necessário
    process.env.JWT_SEGREDO,                  // segredo SÓ no ambiente
    { expiresIn: "15m" }                      // curta duração: roubo tem janela pequena
  );
  res.json({ token });
});

// PROTEÇÃO: middleware reutilizável em rotas privadas
function autenticar(req, res, next) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    req.usuario = jwt.verify(token, process.env.JWT_SEGREDO); // assinatura + validade
    next();
  } catch {
    res.status(401).json({ erro: "token inválido ou expirado" });
  }
}
app.get("/perfil", autenticar, (req, res) =&gt; res.json(req.usuario));</pre>
<h2>Senhas: hash unidirecional com custo, nunca texto puro</h2>
<p>Guardar senhas em texto puro é a assinatura do desastre anunciado: qualquer vazamento do banco entrega todas as credenciais legíveis e, como as pessoas reutilizam senhas, a conta de e-mail vira o próximo alvo. O padrão correto é <strong>hash com custo</strong>: <code>bcrypt</code> (ou argon2) transforma a senha num hash irreconhecível com um fator de trabalho (<em>cost</em> 10–12) que torna força bruta cara para o atacante e invisível para usuários legítimos. No banco mora apenas o hash; no login, <code>bcrypt.compare</code> refaz a operação e confere. Um detalhe de segurança fina: a resposta de login para e-mail inexistente e senha errada deve ser <em>idêntica</em>, para não virar um oráculo de "este e-mail está cadastrado".</p>
<pre>import bcrypt from "bcrypt";

// cadastro: guarde SOMENTE o hash (custo 10–12 = lento de propósito)
const hash = await bcrypt.hash(senhaDigitada, 10);
await db.usuarios.update(id, { senhaHash: hash });

// login: compare o hash — nunca igualdade de texto puro!
const ok = await bcrypt.compare(senhaDigitada, usuario.senhaHash);
if (!ok) return res.status(401).json({ erro: "credenciais inválidas" });</pre>
<div class="tip">💡 O hash é deliberadamente lento: se o <code>bcrypt</code> parece "demorar", está funcionando. Custo alto protege contra força bruta offline mesmo se o banco vazar — é o preço certo pela irreversibilidade.</div>
<h2>O pacote defensivo: helmet, rate limit e validação de toda entrada</h2>
<p>Nenhuma API pública sai sem três camadas ligadas por padrão. O <code>helmet</code> injeta headers de segurança HTTP (contra clickjacking, sniffing de MIME e vazamento de referrer), fechando portas que frameworks deixam abertas por compatibilidade. O <code>express-rate-limit</code> estrangula abuso com um teto de requisições por IP e janela — freando força bruta em login e scraping agressivo. E a validação com algo como Zod transforma "desconfiar de tudo que vem de fora" em código: body, params e query são checados contra um schema declarativo antes de tocar qualquer lógica; entrada inválida vira 422 na borda, nunca exceção no banco.</p>
<pre>import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { z } from "zod";

app.use(helmet()); // headers de segurança prontos, zero configuração manual
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 })); // 100 req/15min por IP

// validação declarativa de TODA entrada externa:
const schemaLogin = z.object({
  email: z.string().email(),
  senha: z.string().min(8),
});
const dados = schemaLogin.parse(req.body); // erro aqui vira 422 no handler central</pre>
<h2>CORS: quem pode chamar sua API (não é "todo mundo")</h2>
<p>CORS (<em>Cross-Origin Resource Sharing</em>) é o navegador aplicando a política de mesma origem: por padrão, uma página em outro domínio não pode ler respostas da sua API. A configuração correta em produção lista explicitamente as origens confiáveis — o domínio do seu front-end — e credenciais só viajam para elas. O asterisco coringa (<code>origin: "*"</code>) é o erro clássico de tutorial: funciona no desenvolvimento e vira porta escancarada quando cookies ou tokens entrarem em jogo.</p>
<pre>import cors from "cors";

// produção: origens EXPLÍCITAS, nunca coringa com credenciais
app.use(cors({
  origin: ["https://meuapp.com", "https://www.meuapp.com"],
  credentials: true, // só com origens confiáveis nomeadas
}));
// em dev, adicione http://localhost:5173 temporariamente à lista</pre>
<div class="tip">⚠ Três pecados que vejo em produção real: <code>origin: "*"</code> com <code>credentials: true</code>, segredo de JWT hardcoded no repositório e logar bodies de login (senha em texto puro nos logs). Cada um é uma linha de correção — e um incidente inteiro evitado.</div>
<h2>Deploy: o checklist que deixa você dormir</h2>
<p>Publicar uma API é menos sobre a plataforma e mais sobre não repetir erros quando o tráfego chegar. O checklist consolidado cobre configuração, transporte, defesa e observabilidade: segredos por variável de ambiente (<code>JWT_SEGREDO</code>, <code>DATABASE_URL</code>), HTTPS sempre (terminação em proxy reverso como nginx/caddy ou na própria plataforma), helmet + rate limit + validação ligados, logs estruturados (pino/winston) que você vai ler às 3h da manhã, e um endpoint <code>GET /health</code> retornando 200 para o balanceador saber que o serviço está vivo. Com isso, deploy vira procedimento repetível, não aventura.</p>
<ul>
<li>Segredos por <code>process.env</code> (<code>JWT_SEGREDO</code>, <code>DATABASE_URL</code>) — nada hardcoded no código.</li>
<li>HTTPS sempre, atrás de proxy reverso (nginx/caddy) ou na plataforma de deploy.</li>
<li>Rate limiting + helmet + validação de input ligados desde o primeiro deploy.</li>
<li>Logs estruturados (pino/winston) com contexto de requisição.</li>
<li>Health check <code>GET /health → 200</code> — o load balancer agradece.</li>
</ul>
<div class="tip">💡 Regra de ouro de segurança: desconfie de TUDO que vem de fora (<code>body</code>, <code>params</code>, <code>query</code>, headers). Valide, sanitize, limite — e qualquer segredo já commitado deve ser tratado como comprometido: rotacione a chave, não apenas apague a linha.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente login com <code>bcrypt</code> (hash no cadastro, <code>compare</code> no login) emitindo JWT de 15 minutos com <code>id</code> e <code>papel</code>, e proteja <code>GET /perfil</code> com o middleware <code>autenticar</code> via <code>Bearer</code>.</li>
<li>Monte o pacote defensivo — <code>helmet()</code>, <code>rateLimit</code> (100 req/15min) e validação Zod do body — e teste que entrada inválida retorna 422 e token ausente retorna 401.</li>
<li>Configure CORS apenas para <code>https://meuapp.com</code> (e localhost no dev), adicione <code>GET /health</code> e mova os segredos para <code>process.env</code>, preenchendo um checklist de deploy item a item.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>JWT resolve o stateless do HTTP: login verificado emite token assinado de curta duração; o middleware <code>Bearer</code> valida assinatura e injeta <code>req.usuario</code>.</li>
<li>Senhas vivem como hash bcrypt com custo 10–12 no banco — nunca texto puro; compare, nunca iguale, e responda erros de login de forma indistinguível.</li>
<li><code>helmet</code> (headers), rate limit (teto por janela) e Zod (schema declarativo de toda entrada) formam a defesa mínima de qualquer API pública.</li>
<li>CORS em produção nomeia origens confiáveis explicitamente; coringa com credenciais é porta escancarada para qualquer site.</li>
<li>Deploy seguro = segredos no ambiente, HTTPS, defesa ligada, logs estruturados e <code>/health</code> — procedimento repetível, não aventura.</li>
</ul>`,
};
