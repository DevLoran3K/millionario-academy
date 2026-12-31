/* ============ CURSOS DE PROGRAMAÇÃO (11) ============
   HTML/CSS, TypeScript, React, Node/APIs, Go, Rust, C/C++,
   Kotlin, Swift, Shell/Linux e Git.
================================================ */

const COURSES_DEV = [
{
  id: 'htmlcss',
  name: 'HTML & CSS — Desenvolvimento Web',
  icon: '🌐',
  tag: 'Web',
  duration: '240 dias',
  category: 'Programação',
  desc: 'A base da web: estrutura semântica, estilos, layout moderno (Flexbox/Grid) e responsividade.',
  lessons: [
    {
      id: 'hc-1', title: 'HTML semântico: a estrutura da web', minutes: 14,
      content: `
<h2>HTML é estrutura, não aparência</h2>
<p>HTML descreve O QUE cada coisa é. CSS diz COMO fica. JavaScript faz ACONTECER. Separar isso é o primeiro princípio da web.</p>
<h2>Tags semânticas (use as certas!)</h2>
<pre>&lt;header&gt;   cabeçalho da página/seção
&lt;nav&gt;      navegação
&lt;main&gt;     conteúdo principal (1 por página!)
&lt;article&gt;  conteúdo independente (post, card)
&lt;section&gt;  seção temática
&lt;aside&gt;    conteúdo lateral (sidebar)
&lt;footer&gt;   rodapé
&lt;figure&gt; + &lt;figcaption&gt;  imagem com legenda</pre>
<p>Por que semântica importa: SEO, leitores de tela (acessibilidade), e código que humanos entendem.</p>
<h2>Formulários bem feitos</h2>
<pre>&lt;form&gt;
  &lt;label for="email"&gt;E-mail&lt;/label&gt;
  &lt;input id="email" type="email" required&gt;

  &lt;label for="idade"&gt;Idade&lt;/label&gt;
  &lt;input id="idade" type="number" min="18"&gt;

  &lt;select name="plano"&gt;
    &lt;option value="free"&gt;Grátis&lt;/option&gt;
  &lt;/select&gt;

  &lt;button type="submit"&gt;Enviar&lt;/button&gt;
&lt;/form&gt;</pre>
<div class="tip">💡 Todo input precisa de label (acessibilidade). type="email" dá validação nativa de graça.</div>
<h2>Atributos essenciais</h2>
<pre>&lt;img src="foto.jpg" alt="Descrição da imagem"&gt;
&lt;a href="pagina.html" target="_blank" rel="noopener"&gt;link&lt;/a&gt;
&lt;meta charset="UTF-8"&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</pre>
<div class="tip">⚠ alt em TODA imagem (acessibilidade + SEO). target="_blank" sempre com rel="noopener" (segurança).</div>`
    },
    {
      id: 'hc-2', title: 'CSS moderno: seletores, box model e variáveis', minutes: 14,
      content: `
<h2>O box model (tudo é uma caixa)</h2>
<pre>content → padding → border → margin

* { box-sizing: border-box; }
// assim width inclui padding e border (senão o layout quebra)</pre>
<h2>Seletores que você usa TODO dia</h2>
<pre>.classe        classe
#id            id
div p          descendente
div > p        filho direto
a:hover        estado hover
input:focus    estado focus
.btn.primary   múltiplas classes
:nth-child(2)  posição</pre>
<h2>Especificidade (quem ganha?)</h2>
<pre>inline style (1000) &gt; #id (100) &gt; .classe (10) &gt; tag (1)
!important: use quase nunca (escape de emergência)</pre>
<h2>Variáveis CSS (custom properties)</h2>
<pre>:root {
  --cor-principal: #7c6cff;
  --raio: 12px;
}
.botao {
  background: var(--cor-principal);
  border-radius: var(--raio);
}
/* muda o tema inteiro com 1 linha: */
body.escuro { --cor-principal: #22ff66; }</pre>
<div class="tip">💡 É exatamente assim que este app troca de tema! Variáveis CSS + classe no body = tema instantâneo.</div>
<h2>Unidades modernas</h2>
<pre>rem  → relativo à fonte raiz (acessível, recomendado)
em   → relativo ao elemento pai
vh/vw → 1% da altura/largura da tela
%    → relativo ao pai
clamp(300px, 50%, 800px) → min, ideal, max — responsivo SEM media query!</pre>`
    },
    {
      id: 'hc-3', title: 'Flexbox e Grid: layout profissional', minutes: 16,
      content: `
<h2>Flexbox — uma dimensão (linha OU coluna)</h2>
<pre>.container {
  display: flex;
  justify-content: center;   /* eixo principal */
  align-items: center;       /* eixo cruzado */
  gap: 16px;                 /* espaçamento moderno */
  flex-wrap: wrap;           /* quebra linha */
}
.item { flex: 1; }           /* ocupa espaço igual */</pre>
<h2>Grid — duas dimensões (linha E coluna)</h2>
<pre>.grade {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 colunas iguais */
  gap: 20px;
}
/* responsivo SEM media query: */
.grade {
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}</pre>
<h2>Quando usar cada um</h2>
<pre>Flexbox: barra de navegação, alinhar itens, card simples
Grid:   layout de página, galeria de cards, dashboard</pre>
<h2>Layout completo de app (como este!)</h2>
<pre>.app {
  display: grid;
  grid-template-areas:
    "sidebar header"
    "sidebar main";
  grid-template-columns: 220px 1fr;
  grid-template-rows: 40px 1fr;
  height: 100vh;
}</pre>
<h2>Posicionamento</h2>
<pre>position: relative  → referência para filhos
position: absolute  → fora do fluxo, relativa ao pai relativo
position: fixed     → preso na viewport (modais!)
position: sticky    → rola até "grudar" (headers de tabela)
z-index             → quem fica na frente (só com position!)</pre>
<div class="tip">💡 Regra prática: 1 dimensão = flex. 2 dimensões = grid. Misture os dois sem medo — são complementares.</div>`
    },
    {
      id: 'hc-4', title: 'Responsividade e design moderno', minutes: 12,
      content: `
<h2>Mobile-first (sempre)</h2>
<pre>/* base = mobile */
.grade { grid-template-columns: 1fr; }

/* desktop = progressivo */
@media (min-width: 768px) {
  .grade { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1200px) {
  .grade { grid-template-columns: repeat(4, 1fr); }
}</pre>
<h2>Breakpoints padrão</h2>
<pre>640px  celular grande
768px  tablet
1024px laptop
1280px desktop</pre>
<h2>Imagens responsivas</h2>
<pre>img { max-width: 100%; height: auto; }
/* ou srcset para várias resoluções: */
&lt;img srcset="foto-400.jpg 400w, foto-800.jpg 800w"
     sizes="(max-width: 600px) 100vw, 50vw"&gt;</pre>
<h2>Efeitos modernos (CSS puro, sem JS!)</h2>
<pre>/* glassmorphism */
vidro {
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.15);
}

/* animação de entrada */
@keyframes aparecer {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
.card { animation: aparecer .35s ease; }

/* hover suave */
.card { transition: transform .2s, box-shadow .2s; }
.card:hover { transform: translateY(-4px); }</pre>
<h2>Acessibilidade mínima</h2>
<ul>
<li>Contraste de cores adequado (4.5:1 para texto)</li>
<li>Focus visível (não remova o outline sem substituir)</li>
<li>Tamanho mínimo de toque: 44px</li>
<li>prefers-reduced-motion: respeite quem tem sensibilidade a animação</li>
</ul>
<div class="tip">💡 @media (prefers-reduced-motion: reduce) { * { animation: none; } } — 3 linhas que tornam seu site gentil com usuários com vertigem.</div>`
    }
  ]
},
{
  id: 'typescript',
  name: 'TypeScript',
  icon: '🔷',
  tag: 'Web',
  duration: '240 dias',
  category: 'Programação',
  desc: 'JavaScript com superpoderes: tipos estáticos, generics e ferramentas profissionais.',
  lessons: [
    {
      id: 'ts-1', title: 'Tipos básicos e inferência', minutes: 13,
      content: `
<h2>Por que TypeScript?</h2>
<p>JS é dinâmico: erros aparecem em PRODUÇÃO. TS adiciona tipos que o compilador checa ANTES — bugs morrem na escrita, não no cliente.</p>
<pre>// JavaScript: erro em runtime, em produção
function somar(a, b) { return a + b; }
somar(2, "3");  // "23" 😱

// TypeScript: erro na escrita
function somar(a: number, b: number): number { return a + b; }
somar(2, "3");  // ❌ erro de compilação!</pre>
<h2>Tipos primitivos</h2>
<pre>let nome: string = "Rafael";
let idade: number = 25;
let ativo: boolean = true;
let nada: null = null;
let indefinido: undefined = undefined;</pre>
<h2>Inferência (o compilador adivinha)</h2>
<pre>let x = 42;        // number (inferido, não precisa anotar)
let y = "oi";      // string
// anote apenas quando o valor inicial não basta</pre>
<h2>Arrays, tuples e enums</h2>
<pre>let nums: number[] = [1, 2, 3];
let pares: Array&lt;string&gt; = [];        // forma genérica
let par: [string, number] = ["Ana", 30];  // tuple

enum Cor { Vermelho, Verde, Azul }    // 0, 1, 2
let c: Cor = Cor.Verde;</pre>
<h2>Union e type aliases</h2>
<pre>let id: string | number;              // um OU outro
id = 42;   // ok
id = "x";  // ok

type Usuario = {
  nome: string;
  email: string;
  idade?: number;        // opcional (?)
  readonly id: string;   // só leitura
};</pre>
<div class="tip">💡 tsconfig.json: comece com "strict": true. Tipos frouxos (any) eliminam os benefícios — use any quase nunca.</div>`
    },
    {
      id: 'ts-2', title: 'Interfaces, generics e functions tipadas', minutes: 14,
      content: `
<h2>Interface vs Type</h2>
<pre>interface Usuario {
  nome: string;
  email: string;
}
// interfaces: estendem, bom para objetos/contratos
interface Admin extends Usuario {
  permissoes: string[];
}

// type: qualquer coisa, incluindo uniões
type ID = string | number;
type Callback = (dados: string) =&gt; void;</pre>
<h2>Funções tipadas</h2>
<pre>// parâmetros e retorno tipados
function saudação(nome: string): string {
  return \`Olá, \${nome}!\`;
}

// parâmetros opcionais e default
function criar(nome: string, ativo = true): Usuario { ... }

// overload (mesma função, assinaturas diferentes)
function parse(input: string): number;
function parse(input: string, base: number): number;
function parse(input: string, base?: number): number | string { ... }</pre>
<h2>Generics: tipos como parâmetros</h2>
<pre>function identidade&lt;T&gt;(valor: T): T {
  return valor;
}
identidade&lt;number&gt;(42);   // number
identidade("oi");          // string (inferido!)

// generics em funções utilitárias
function primeiro&lt;T&gt;(lista: T[]): T | undefined {
  return lista[0];
}</pre>
<h2>Generics com constraints</h2>
<pre>function maior&lt;T extends { length: number }&gt;(a: T, b: T): T {
  return a.length &gt;= b.length ? a : b;
}
maior("casa", "vo");   // string
maior([1,2], [1]);      // number[]

// chave tipada
function pegar&lt;T, K extends keyof T&gt;(obj: T, chave: K): T[K] {
  return obj[chave];
}</pre>
<h2>Type guards</h2>
<pre>function processar(valor: string | number) {
  if (typeof valor === "string") {
    valor.toUpperCase();  // TS sabe: é string aqui
  } else {
    valor.toFixed(2);     // TS sabe: é number aqui
  }
}</pre>
<div class="tip">💡 Generic = "função que funciona com qualquer tipo, mantendo a relação entre entradas e saídas". É o nível seguinte de abstração.</div>`
    },
    {
      id: 'ts-3', title: 'TypeScript no mundo real: configs e ferramentas', minutes: 12,
      content: `
<h2>tsconfig.json essencial</h2>
<pre>{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "./dist"
  },
  "include": ["src"]
}</pre>
<h2>Scrips de build</h2>
<pre>// package.json
"scripts": {
  "dev": "tsc --watch",
  "build": "tsc",
  "typecheck": "tsc --noEmit"
}</pre>
<h2>Tipos em APIs e JSON</h2>
<pre>// descreva a resposta da API UMA vez:
interface RespostaAPI {
  data: Usuario[];
  total: number;
}

async function buscar(): Promise&lt;RespostaAPI&gt; {
  const r = await fetch("/api/usuarios");
  return r.json();  // tipado automaticamente!
}</pre>
<h2>Utility types (built-in, use sempre)</h2>
<pre>Partial&lt;T&gt;      // tudo opcional
Required&lt;T&gt;     // tudo obrigatório
Readonly&lt;T&gt;     // tudo só leitura
Pick&lt;T, K&gt;      // escolhe chaves
Omit&lt;T, K&gt;      // remove chaves
Record&lt;K, V&gt;    // objeto com chaves K e valores V
ReturnType&lt;F&gt;   // tipo de retorno de F</pre>
<h2>Utility na prática</h2>
<pre>// formulário de edição: só campos alterados
function salvar(mudancas: Partial&lt;Usuario&gt;) { ... }

// sem a senha, jamais:
type UsuarioPublico = Omit&lt;Usuario, "senha"&gt;;</pre>
<h2>When NOT to use TS</h2>
<ul>
<li>Scripts descartáveis de 20 linhas</li>
<li>Protótipos ultra-rápidos que podem ser reescritos</li>
<li>Quando a equipe não domina TS (ferramenta sem processo = caos)</li>
</ul>
<div class="tip">💡 Adoção gradual: renomeie .js → .ts arquivo por arquivo. O compilador te mostra exatamente o que corrigir. Não precisa reescrever tudo num dia.</div>`
    }
  ]
},
{
  id: 'react',
  name: 'React — Interfaces Modernas',
  icon: '⚛️',
  tag: 'Web',
  duration: '240 dias',
  category: 'Programação',
  desc: 'A biblioteca de UI mais usada do mundo: componentes, hooks, estado e padrões profissionais.',
  lessons: [
    {
      id: 'rc-1', title: 'Componentes e JSX', minutes: 14,
      content: `
<h2>A ideia central</h2>
<p>React quebra a UI em <strong>componentes</strong>: funções que recebem dados (props) e devolvem HTML (JSX). UI = f(state). Mudou o estado, a UI se redesenha sozinha.</p>
<pre>function Botao({ texto, aoClicar }) {
  return &lt;button onClick={aoClicar}&gt;{texto}&lt;/button&gt;;
}

// uso:
&lt;Botao texto="Salvar" aoClicar={salvar} /&gt;</pre>
<h2>JSX: HTML dentro do JS</h2>
<pre>const elemento = (
  &lt;div className="card"&gt;        // class → className
    &lt;h1&gt;{titulo}&lt;/h1&gt;          // { } = expressão JS
    &lt;img src={foto} alt={nome} /&gt;
  &lt;/div&gt;
);</pre>
<h2>Regras do JSX</h2>
<ul>
<li>Um elemento raiz (ou Fragment &lt;&gt;&lt;/&gt;)</li>
<li>Fecha tags: &lt;img /&gt;, &lt;br /&gt;</li>
<li>style={{ color: "red" }} — objeto JS de dupla chave</li>
<li>className em vez de class</li>
</ul>
<h2>Props: dados descendo</h2>
<pre>function Cartao({ nome, idade, verificado }) {
  return (
    &lt;div className="cartao"&gt;
      &lt;h3&gt;{nome}&lt;/h3&gt;
      &lt;p&gt;{idade} anos&lt;/p&gt;
      {verificado &amp;&amp; &lt;span&gt;✓&lt;/span&gt;}
    &lt;/div&gt;
  );
}

// props são SÓ LEITURA para quem recebe</pre>
<h2>Composição &gt; Herança</h2>
<pre>// children: composição via children
function Card({ children }) {
  return &lt;div className="card"&gt;{children}&lt;/div&gt;;
}

&lt;Card&gt;
  &lt;h2&gt;Título&lt;/h2&gt;
  &lt;p&gt;Conteúdo livre&lt;/p&gt;
&lt;/Card&gt;</pre>
<div class="tip">💡 Pense em LEGO: peças pequenas e reutilizáveis montando interfaces grandes. Componente que faz uma coisa só = componente fácil de testar e manter.</div>`
    },
    {
      id: 'rc-2', title: 'useState: estado e eventos', minutes: 14,
      content: `
<h2>Estado: a memória do componente</h2>
<pre>import { useState } from "react";

function Contador() {
  const [numero, setNumero] = useState(0);

  return (
    &lt;button onClick={() =&gt; setNumero(numero + 1)}&gt;
      Clicado {numero}x
    &lt;/button&gt;
  );
}</pre>
<h2>Regras do useState</h2>
<ul>
<li>Sempre no topo do componente (nunca dentro de if/loop)</li>
<li>Estado é IMUTÁVEL: nunca faça numero++ — use setNumero(numero + 1)</li>
<li>Atualizações são ASSÍNCRONAS e em lote (batching)</li>
</ul>
<h2>Estado com função (quando depende do anterior)</h2>
<pre>// ERRADO (valor velho em lote):
setNumero(numero + 1);
setNumero(numero + 1);  // pode resultar em +1 só!

// CERTO:
setNumero(n =&gt; n + 1);
setNumero(n =&gt; n + 1);  // sempre +2 ✅</pre>
<h2>Objetos e arrays no estado</h2>
<pre>const [usuario, setUsuario] = useState({ nome: "", email: "" });

// nunca mutar: espalhe!
setUsuario({ ...usuario, nome: "Ana" });

const [lista, setLista] = useState([]);
setLista([...lista, novoItem]);        // adicionar
setLista(lista.filter(x =&gt; x.id !== id)); // remover
setLista(lista.map(x =&gt; x.id === id ? {...x, feito: true} : x)); // alterar</pre>
<h2>Eventos</h2>
<pre>&lt;input onChange={e =&gt; setTexto(e.target.value)} /&gt;
&lt;form onSubmit={e =&gt; { e.preventDefault(); enviar(); }}&gt;
&lt;div onClick={clique}&gt;  // passa a função, não o resultado!</pre>
<h2>Levantando estado (lifting)</h2>
<p>Dois irmãos precisam do mesmo dado? Suba o estado para o pai mais próximo e passe via props.</p>
<div class="tip">💡 Regra de ouro: se dois componentes usam o mesmo estado, ele pertence ao pai deles — não duplicado em cada um.</div>`
    },
    {
      id: 'rc-3', title: 'useEffect e ciclo de vida', minutes: 13,
      content: `
<h2>Efeitos: depois da renderização</h2>
<pre>useEffect(() =&gt; {
  // roda DEPOIS que o componente pinta na tela
  document.title = \`Contado: \${numero}\`;
}, [numero]);  // dependências: roda quando numero muda</pre>
<h2>Os 3 modos</h2>
<pre>// sem array: roda em TODA renderização
useEffect(() =&gt; { ... });

// array vazio: roda 1x (montagem)
useEffect(() =&gt; {
  carregarDados();
}, []);

// com deps: roda quando muda
useEffect(() =&gt; {
  buscar(\`/api/usuarios/\${id}\`);
}, [id]);</pre>
<h2>Cleanup: a parte que todos esquecem</h2>
<pre>useEffect(() =&gt; {
  const timer = setInterval(relogio, 1000);

  return () =&gt; {
    clearInterval(timer);  // LIMPA ao desmontar/re-executar
  };
}, []);

// sem cleanup = memory leak clássico</pre>
<h2>Busca de dados com AbortController</h2>
<pre>useEffect(() =&gt; {
  const ctrl = new AbortController();

  fetch(\`/api/usuarios/\${id}\`, { signal: ctrl.signal })
    .then(r =&gt; r.json())
    .then(setUsuario)
    .catch(e =&gt; { if (e.name !== "AbortError") setErro(e); });

  return () =&gt; ctrl.abort();  // cancela se id mudar rápido
}, [id]);</pre>
<h2>Quando useEffect NÃO é necessário</h2>
<ul>
<li>Transformar props em valores derivados → calcule no corpo</li>
<li>Eventos de handlers → já são efeitos naturais</li>
<li>Estado que só outro estado deriva → useMemo ou cálculo direto</li>
</ul>
<div class="tip">💡 "Se você precisa de useEffect para transformador dados antes da renderização, você tem um bug de renderização." Derive no corpo.</div>`
    },
    {
      id: 'rc-4', title: 'Padrões profissionais: listas, formularios e performance', minutes: 14,
      content: `
<h2>Listas com key estável</h2>
<pre>{usuarios.map(u =&gt; (
  &lt;Item key={u.id} dados={u} /&gt;   // NUNCA use index como key!
))}</pre>
<p>Key instável (index) = React confunde itens ao reordenar = bugs sutéis de estado.</p>
<h2>Formulários controlados</h2>
<pre>function Form() {
  const [form, setForm] = useState({ nome: "", email: "" });

  function mudar(e) {
    const { name, value } = e.target;
    setForm(f =&gt; ({ ...f, [name]: value }));
  }

  return (
    &lt;form&gt;
      &lt;input name="nome" value={form.nome} onChange={mudar} /&gt;
      &lt;input name="email" type="email" value={form.email} onChange={mudar} /&gt;
    &lt;/form&gt;
  );
}</pre>
<h2>Performance: memo, useMemo, useCallback</h2>
<pre>// memo: só re-renderiza se props mudarem
const CartaoLento = memo(function CartaoLento({ dados }) { ... });

// useMemo: valor derivado caro
const ordenados = useMemo(
  () =&gt; itens.sort((a, b) =&gt; a.preco - b.preco),
  [itens]
);

// useCallback: função estável para deps/filhos memo
const salvar = useCallback(() =&gt; api.post("/x", form), [form]);</pre>
<div class="tip">⚠ Não envolva TUDO em memo/useCallback "por precaução" — isso custa memória e legibilidade. Otimize quando houver MEDIDO problema.</div>
<h2>Context: estado global simples</h2>
<pre>const TemaCtx = createContext("dark");

function App() {
  const [tema, setTema] = useState("dark");
  return (
    &lt;TemaCtx.Provider value={{ tema, setTema }}&gt;
      &lt;Pagina /&gt;
    &lt;/TemaCtx.Provider&gt;
  );
}

// qualquer descendente:
const { tema, setTema } = useContext(TemaCtx);</pre>
<h2>Estrutura de projeto que escala</h2>
<pre>src/
  components/   UI reutilizável
  pages/        telas
  hooks/        lógica reutilizável
  services/     chamadas de API
  contexts/     estado global
  utils/        helpers puros</pre>`
    }
  ]
},
{
  id: 'nodeapi',
  name: 'Node.js — Backend e APIs',
  icon: '🟢',
  tag: 'Backend',
  duration: '240 dias',
  category: 'Programação',
  desc: 'Servidores, APIs REST, Express, autenticação e arquitetura backend profissional.',
  lessons: [
    {
      id: 'nd-1', title: 'Fundamentos do Node e módulos', minutes: 12,
      content: `
<h2>Node = JS sem navegador</h2>
<p>Node executa JavaScript no computador/servidor com acesso a arquivo, rede, processo. O mesmo JS do browser + APIs de sistema.</p>
<h2>Event loop (o coração)</h2>
<pre>Node é single-thread com event loop:
1. Executa síncrono até o fim
2. Coloca I/O (rede, disco) na fila
3. Callbacks rodam quando prontos
→ 1 thread atende MILES de conexões simultâneas</pre>
<h2>Módulos</h2>
<pre>// CommonJS (tradicional)
const fs = require("fs");
module.exports = { minhaFuncao };

// ES Modules (moderno — use em projetos novos)
import fs from "node:fs";
export function minhaFuncao() { }</pre>
<h2>FS: arquivos</h2>
<pre>import { promises as fs } from "node:fs";

// assíncrono (SEMPRE em servidor)
const dados = await fs.readFile("config.json", "utf8");
await fs.writeFile("saida.txt", "conteúdo");

// síncrono só em scripts de build/init
const sync = fs.readFileSync("arquivo.txt", "utf8");</pre>
<h2>HTTP nativo</h2>
<pre>import http from "node:http";

const server = http.createServer((req, res) =&gt; {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true }));
});

server.listen(3000);</pre>
<h2>process e environment</h2>
<pre>process.env.PORT        // porta
process.env.NODE_ENV    // development/production
process.argv            // argumentos CLI
process.exit(1);        // sai com código de erro</pre>
<div class="tip">💡 Nunca hardcode segredos no código. Use variáveis de ambiente (.env no dev, secrets no deploy) e adicione .env ao .gitignore.</div>`
    },
    {
      id: 'nd-2', title: 'Express: construindo uma API REST', minutes: 15,
      content: `
<h2>Express: o framework padrão</h2>
<pre>import express from "express";
const app = express();
app.use(express.json());  // parse de JSON no body

app.get("/api/usuarios", (req, res) =&gt; {
  res.json(usuarios);
});

app.listen(3000, () =&gt; console.log("API on :3000"));</pre>
<h2>REST: o vocabulário</h2>
<pre>GET    /api/usuarios     → listar
GET    /api/usuarios/5   → um
POST   /api/usuarios     → criar
PUT    /api/usuarios/5   → substituir
PATCH  /api/usuarios/5   → atualizar parcial
DELETE /api/usuarios/5   → remover

Status codes:
200 OK | 201 Created | 204 No Content
400 Bad Request | 401 Não autenticado | 403 Sem permissão
404 Not Found | 409 Conflito | 422 Inválido
500 Erro do servidor</pre>
<h2>CRUD completo</h2>
<pre>// criar
app.post("/api/usuarios", async (req, res) =&gt; {
  const { nome, email } = req.body;
  if (!nome || !email) return res.status(400).json({ erro: "campos obrigatórios" });
  const usuario = await db.usuarios.create({ nome, email });
  res.status(201).json(usuario);
});

// atualizar parcial
app.patch("/api/usuarios/:id", async (req, res) =&gt; {
  const usuario = await db.usuarios.update(req.params.id, req.body);
  if (!usuario) return res.status(404).json({ erro: "não encontrado" });
  res.json(usuario);
});</pre>
<h2>Middleware: a força do Express</h2>
<pre>// log de requisições
app.use((req, res, next) =&gt; {
  console.log(\`\${req.method} \${req.path}\`);
  next();  // SEMPRE chamar next() ou a request morre aqui
});

// validação
function validar(req, res, next) {
  if (!req.body.email?.includes("@")) {
    return res.status(422).json({ erro: "email inválido" });
  }
  next();
}
app.post("/api/usuarios", validar, criarUsuario);</pre>
<h2>Tratamento central de erros</h2>
<pre>// rota com erro
app.get("/arriscado", async (req, res, next) =&gt; {
  try { await algoQuePodeFalhar(); }
  catch (e) { next(e); }  // delega ao handler central
});

// último middleware = handler de erro
app.use((err, req, res, next) =&gt; {
  console.error(err);
  res.status(500).json({ erro: "algo falhou" });
});</pre>
<div class="tip">💡 Estrutura profissional: rotas → controllers → services → models. Rotas só recebem; services têm a regra de negócio; models tocam o banco.</div>`
    },
    {
      id: 'nd-3', title: 'Autenticação, segurança e deploy', minutes: 14,
      content: `
<h2>Autenticação com JWT</h2>
<pre>import jwt from "jsonwebtoken";

// login: emite token
app.post("/login", async (req, res) =&gt; {
  const usuario = await encontrarUsuario(req.body.email);
  if (!usuario || !(await bcrypt.compare(req.body.senha, usuario.senhaHash))) {
    return res.status(401).json({ erro: "credenciais inválidas" });
  }
  const token = jwt.sign(
    { id: usuario.id, papel: usuario.papel },
    process.env.JWT_SEGREDO,
    { expiresIn: "15m" }
  );
  res.json({ token });
});

// middleware de proteção
function autenticar(req, res, next) {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    req.usuario = jwt.verify(token, process.env.JWT_SEGREDO);
    next();
  } catch {
    res.status(401).json({ erro: "token inválido" });
  }
}
app.get("/perfil", autenticar, (req, res) =&gt; { ... });</pre>
<h2>Senhas: nunca em texto puro</h2>
<pre>import bcrypt from "bcrypt";
const hash = await bcrypt.senha, 10);  // custo 10-12
// compare no login: bcrypt.compare(entrada, hash)</pre>
<h2>Segurança essencial (helmet + validação)</h2>
<pre>import helmet from "helmet";
import rateLimit from "express-rate-limit";

app.use(helmet());  // headers de segurança
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

import { z } from "zod";
const schema = z.object({ email: z.string().email(), senha: z.string().min(8) });
// valide TODA entrada externa</pre>
<h2>CORS: quem pode chamar</h2>
<pre>import cors from "cors";
app.use(cors({ origin: "https://meuapp.com" }));  // NUNCA "*" em produção com credenciais</pre>
<h2>Deploy: checklist</h2>
<ul>
<li>process.env para TODOS os segredos (JWT_SEGREDO, DATABASE_URL)</li>
<li>HTTPS sempre (atrás de proxy reverso: nginx/caddy)</li>
<li>Rate limiting + helmet + validação de input</li>
<li>Logs estruturados (pino/winston) — você vai depurar às 3h da manhã</li>
<li>Health check: GET /health → 200 (o load balancer agradece)</li>
</ul>
<div class="tip">💡 Regra de ouro de segurança: desconfie de TUDO que vem de fora (body, params, query, headers). Valide, sanitize, limite.</div>`
    }
  ]
},
{
  id: 'go',
  name: 'Go (Golang)',
  icon: '🐹',
  tag: 'Backend',
  duration: '240 dias',
  category: 'Programação',
  desc: 'A linguagem da nuvem: rápida, concorrente e simples. Criada no Google, roda em tudo.',
  lessons: [
    {
      id: 'go-1', title: 'Fundamentos de Go', minutes: 13,
      content: `
<h2>Por que Go?</h2>
<p>Criada no Google (2009): compila em segundos, binário único (sem dependências!), concorrência nativa via goroutines. É a linguagem de Docker, Kubernetes, Terraform.</p>
<h2>Primeiro programa</h2>
<pre>package main

import "fmt"

func main() {
    fmt.Println("Olá, mundo!")
}</pre>
<pre>go run main.go     // executa
go build           // gera binário
go mod init app    // inicializa módulo</pre>
<h2>Variáveis e tipos</h2>
<pre>var x int = 42
y := 3.14              // inferido (float64)
z := "texto"           // string
const PI = 3.14159     // constante

// zero values (Go inicializa tudo):
var i int      // 0
var s string   // ""
var b bool     // false
var p *int     // nil</pre>
<h2>Funções e múltiplos retornos</h2>
<pre>func somar(a, b int) int {
    return a + b
}

// ERRO como valor de retorno (padrão Go!):
func dividir(a, b int) (int, error) {
    if b == 0 {
        return 0, errors.New("divisão por zero")
    }
    return a / b, nil
}

resultado, err := dividir(10, 3)
if err != nil {
    log.Fatal(err)
}</pre>
<h2>Structs e métodos</h2>
<pre>type Usuario struct {
    Nome  string
    Email string
    Idade int
}

func (u Usuario) Apresentar() string {
    return fmt.Sprintf("Sou %s, %d anos", u.Nome, u.Idade)
}

// ponteiro receiver (modifica o original):
func (u *Usuario) Aniversario() {
    u.Idade++
}</pre>
<h2>if sem parênteses, for único</h2>
<pre>if x := calcular(); x &gt; 10 { ... }

for i := 0; i &lt; 10; i++ { }        // clássico
for range slice { }                 // por índice/valor
for linha := range scanner { }      // channel
for { }                             // infinito</pre>
<div class="tip">💡 Go tem pouco: ~25 palavras-chave. Você lê e entende código Go de outros devs em minutos. Simplicidade é o superpoder.</div>`
    },
    {
      id: 'go-2', title: 'Concorrência: goroutines e channels', minutes: 15,
      content: `
<h2>Goroutines: threads do Go</h2>
<pre>func main() {
    go dizer("olá")     // executa em paralelo (leve!)
    dizer("mundo")
    time.Sleep(time.Millisecond)  // (em código real: WaitGroup)
}

func dizer(s string) { fmt.Println(s) }</pre>
<p>Goroutine custa ~2KB (thread do SO: ~1MB). Go cria MILES delas sem suffer.</p>
<h2>Channels: comunicação entre goroutines</h2>
<pre>ch := make(chan string)

go func() {
    ch &lt;- "resultado"   // envia (seta)
}()

fmt.Println(&lt;-ch)       // recebe (seta inversa)</pre>
<h2>WaitGroup: esperar todos</h2>
<pre>var wg sync.WaitGroup

for _, url := range urls {
    wg.Add(1)
    go func(u string) {
        defer wg.Done()
        buscar(u)
    }(url)
}
wg.Wait()  // bloqueia até todas terminarem</pre>
<h2>select: esperar múltiplos channels</h2>
<pre>select {
case msg := &lt;-canal1:
    fmt.Println("de 1:", msg)
case msg := &lt;-canal2:
    fmt.Println("de 2:", msg)
case &lt;-time.After(2 * time.Second):
    fmt.Println("timeout!")
}</pre>
<h2>Buffered channels e patterns</h2>
<pre>// buffer: não bloqueia até encher
buffered := make(chan int, 10)

// worker pool: N workers processando M tarefas
jobs := make(chan Job, 100)
for i := 0; i &lt; 4; i++ {
    go worker(jobs)
}
go func() {
    for _, j := range todosJobs { jobs &lt;- j }
    close(jobs)
}()</pre>
<h2>context: cancelamento</h2>
<pre>ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel()

req, _ := http.NewRequestWithContext(ctx, "GET", url, nil)
// se passar 5s: request cancelada automaticamente</pre>
<div class="tip">💡 Lema do Go: "Do not communicate by sharing memory; share memory by communicating." Channels são as estradas; goroutines são os trabalhadores.</div>`
    },
    {
      id: 'go-3', title: 'Go na prática: API HTTP e ecossistema', minutes: 13,
      content: `
<h2>API HTTP com stdlib (sem framework!)</h2>
<pre>package main

import (
    "encoding/json"
    "net/http"
)

type Resposta struct {
    OK   bool   \`json:"ok"\`
    Mensagem string \`json:"mensagem"\`
}

func handler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(Resposta{OK: true, Mensagem: "oi"})
}

func main() {
    http.HandleFunc("/api", handler)
    http.ListenAndServe(":8080", nil)
}</pre>
<p>Go tem router, middleware e tudo embutido. Para apps grandes: <strong>chi</strong>, <strong>echo</strong> ou <strong>gin</strong>.</p>
<h2>Estrutura de projeto</h2>
<pre>meuapp/
  cmd/api/main.go      entry point
  internal/
    handlers/          HTTP handlers
    services/          lógica de negócio
    repository/        acesso a dados
  go.mod</pre>
<h2>Erros: o jeito Go</h2>
<pre>// nunca ignore erro (linter te obriga)
if err := fazer(); err != nil {
    return fmt.Errorf("ao fazer algo: %w", err)  // %w wrapa
}

// errors.Is / errors.As para inspecionar
if errors.Is(err, ErrNaoEncontrado) { ... }</pre>
<h2>Testes: built-in, sem framework</h2>
<pre>// arquivo: math_test.go
func TestSomar(t *testing.T) {
    got := Somar(2, 3)
    want := 5
    if got != want {
        t.Errorf("Somar(2,3) = %d, want %d", got, want)
    }
}
// go test ./...</pre>
<h2>Por que empresas amam Go</h2>
<ul>
<li>Binário único estático: deploy = copiar 1 arquivo (sem "funciona na minha máquina")</li>
<li>Startup em milissegundos, RAM mínima: perfeito para containers/k8s</li>
<li>Concorrência nativa: escala sem frameworks pesados</li>
<li>gofmt obrigatório: código de todos parece igual</li>
</ul>
<div class="tip">💡 Se Docker, Kubernetes e Prometheus são escritos em Go, ler/escrever Go é quase um pré-requisito de DevOps moderno.</div>`
    }
  ]
},
{
  id: 'rust',
  name: 'Rust',
  icon: '🦀',
  tag: 'Sistemas',
  duration: '240 dias',
  category: 'Programação',
  desc: 'Segurança de memória sem garbage collector: a linguagem mais amada do Stack Overflow.',
  lessons: [
    {
      id: 'rs-1', title: 'Ownership e Borrowing: o coração do Rust', minutes: 16,
      content: `
<h2>O problema que o Rust resolve</h2>
<p>C e C++: você gerencia memória manualmente → use-after-free, double-free, data races = 70% das vulnerabilidades históricas. Rust elimina essa classe de bugs EM TEMPO DE COMPILAÇÃO, sem garbage collector.</p>
<h2>As 3 regras do ownership</h2>
<ol>
<li>Cada valor tem UM dono (owner)</li>
<li>Só pode haver um dono por vez</li>
<li>Quando o dono sai de escopo, o valor é destruído (drop)</li>
</ol>
<pre>let s1 = String::from("oi");
let s2 = s1;            // MOVE! s1 deixa de existir
println!("{}", s1);     // ❌ ERRO de compilação: s1 moveu

// em C++ isso seria cópia barata; em Rust, move por padrão
// (String não é trivialmente copiável — heap)</pre>
<h2>Copy: tipos que são copiados</h2>
<pre>let x = 5;
let y = x;              // x continua funcionando (i32 é Copy)
println!("{}", x);      // ✅ ok

// Copy: inteiros, float, bool, char, tuplos de Copy</pre>
<h2>Borrowing: referências</h2>
<pre>let s = String::from("olá");

let r1 = &amp;s;     // empréstimo IMUTÁVEL (múltiplos ok)
let r2 = &amp;s;     // mais um imutável: ok!
// println!("{}", s);  ok enquanto r1/r2 vivos

let r3 = &amp;mut s; // empréstimo MUTÁVEL (só UM!)
// let r4 = &amp;s;  ❌ não pode imutável enquanto mutável vivo

println!("{}", s);  // depois que os empréstimos morrem: ok</pre>
<h2>Regras do borrow checker</h2>
<ul>
<li>Muitos readers OU um writer — nunca ambos</li>
<li>Referências nunca podem viver mais que o dono</li>
<li>Sem referências pendulares (dangling)</li>
</ul>
<h2>Lifetimes: anotando tempo de vida</h2>
<pre>// compilador geralmente infere; às vezes você anota:
fn mais_curta&lt;'a&gt;(a: &amp;'a str, b: &amp;'a str) -&gt; &amp;'a str {
    if a.len() &gt; b.len() { a } else { b }
}
// 'a: "o retorno não vive mais que as entradas"</pre>
<div class="tip">💡 Início parece difícil, depois vira natural: o compilador te ensina disciplina. Uma vez que passa no compiler, o programa NÃO tem use-after-free. Nunca.</div>`
    },
    {
      id: 'rs-2', title: 'Tipos, enums e pattern matching', minutes: 14,
      content: `
<h2>Sistema de tipos</h2>
<pre>let i: i32 = 42;          // inteiro com sinal
let u: u64 = 100;          // sem sinal
let f: f64 = 3.14;
let b: bool = true;
let c: char = 'a';

// inferência forte:
let lista = vec![1, 2, 3];  // Vec&lt;i32&gt;</pre>
<h2>Enums poderosos (Option e Result)</h2>
<pre>// Option substitui NULL:
let achou: Option&lt;i32&gt; = Some(42);
let nada: Option&lt;i32&gt; = None;

// Result substitui exceções:
fn dividir(a: i32, b: i32) -&gt; Result&lt;i32, String&gt; {
    if b == 0 { Err(String::from("div/0")) }
    else { Ok(a / b) }
}

let r = dividir(10, 2);
match r {
    Ok(v)  =&gt; println!("= {}", v),
    Err(e) =&gt; println!("erro: {}", e),
}</pre>
<h2>Structs</h2>
<pre>struct Usuario {
    nome: String,
    idade: u8,
    email: String,
}

// com impl e métodos:
impl Usuario {
    fn novo(nome: &amp;str, idade: u8) -&gt; Self {
        Self { nome: nome.into(), idade, email: String::new() }
    }
    fn apresentar(&amp;self) -&gt; String {
        format!("{} ({} anos)", self.nome, self.idade)
    }
}</pre>
<h2>Pattern matching: match, if let, while let</h2>
<pre>match valor {
    1 =&gt; println!("um"),
    2 | 3 =&gt; println!("dois ou três"),
    4..=6 =&gt; println!("de 4 a 6"),
    _ =&gt; println!("outro"),  // _ = caso padrão (obrigatório!)
}

// if let: só quando interessa UM caso
if let Some(nome) = usuario_opt {
    println!("olá {}", nome);
}

// desestruturação:
let (x, y) = ponto;
let Usuario { nome, idade } = usuario;</pre>
<h2>Coleções</h2>
<pre>let v = vec![1, 2, 3];
v.push(4);
let m: HashMap&lt;String, i32&gt; = HashMap::new();
m.insert("chave".into(), 42);

// iteradores (lazy, encadeáveis):
let dobrados: Vec&lt;i32&gt; = v.iter().map(|x| x * 2).collect();
let pares: Vec&lt;_&gt; = v.iter().filter(|x| *x % 2 == 0).collect();</pre>
<div class="tip">💡 Option + Result + match = zero surpresas. Se uma função pode falhar, o TIPO diz. Se pode não existir, o TIPO diz. Compiler-enforced honesty.</div>`
    },
    {
      id: 'rs-3', title: 'Rust na prática: ecossistema e casos de uso', minutes: 12,
      content: `
<h2>O ecossistema</h2>
<pre>cargo new meu-projeto     # cria projeto
cargo build / run         # compila/executa
cargo test                # testes embutidos
cargo clippy              # linter (o melhor da indústria)
cargo fmt                 # formatação automática

# dependências: crates.io
# Cargo.toml:
[dependencies]
serde = { version = "1", features = ["derive"] }
tokio = { version = "1", features = ["full"] }  # async</pre>
<h2>Async em Rust (tokio)</h2>
<pre>use tokio;

#[tokio::main]
async fn main() {
    let resultado = tokio::join!(
        buscar("https://api.a.com"),
        buscar("https://api.b.com"),
    );
}

async fn buscar(url: &amp;str) -&gt; reqwest::Result&lt;String&gt; {
    reqwest::get(url).await?.text().await
}</pre>
<h2>Onde Rust brilha</h2>
<ul>
<li><strong>Sistemas:</strong> SO, drivers, embedded (o Rust está no kernel Linux!)</li>
<li><strong>WebAssembly:</strong> performance de native no browser</li>
<li><strong>CLI tools:</strong> ripgrep, fd — ferramentas rápidas que substituem as lentas</li>
<li><strong>Blockchain:</strong> Solana, Polkadot, NEAR</li>
<li><strong>Rede:</strong> Cloudflare, AWS (Firecracker), Discord (serviços)</li>
<li><strong>Segurança:</strong> quando memory safety é requisito (Microsoft, Google)</li>
</ul>
<h2>Performance real</h2>
<pre>Comparado a C/C++: Rust empata em ~95% dos casos.
Comparado a JS/Python/Java: 10-50x mais rápido.
Sem GC: sem "stop the world", latência previsível.

Exemplo real: ripgrep (busca de código) é
10x mais rápido que grep — escrito em Rust.</pre>
<h2>Curva de aprendizado: honesta</h2>
<ul>
<li>Semana 1-2: sintaxe, tipos, ownership confunde (normal!)</li>
<li>Semana 3-4: borrow checker "clicka", você para de brigar</li>
<li>Mês 2+: velocidade de produção impressionante</li>
</ul>
<div class="tip">💡 Dica de quem passou por isso: quando o borrow checker reclamar, primeiro tente .clone() (resolve), depois entenda POR QUE o compilador tem razão. Clone é ponte, não meta.</div>`
    }
  ]
},
{
  id: 'ccpp',
  name: 'C e C++',
  icon: '⚙️',
  tag: 'Sistemas',
  duration: '240 dias',
  category: 'Programação',
  desc: 'As linguagens que construíram a computação: memória, ponteiros e performance máxima.',
  lessons: [
    {
      id: 'cc-1', title: 'C: memória, ponteiros e o machine', minutes: 15,
      content: `
<h2>Por que aprender C?</h2>
<p>C é a língua franca dos sistemas: SO, drivers, embutidos, interpretadores de linguagem (Python, PHP, Node são extensos C). Entender C = entender como o computador realmente funciona.</p>
<h2>Primeiro programa</h2>
<pre>#include &lt;stdio.h&gt;

int main(void) {
    printf("Olá, mundo!\\n");
    return 0;
}</pre>
<h2>Variáveis e tipos</h2>
<pre>int idade = 25;           // inteiro
float preco = 19.99f;     // decimal preciso ~7 dígitos
double alto = 19.99;      // decimal ~15 dígitos
char letra = 'A';         // caractere (é um int de 8 bits!)

printf("%d %f %c\\n", idade, preco, letra);</pre>
<h2>Ponteiros: o superpoder (e a responsabilidade)</h2>
<pre>int x = 42;
int *p = &amp;x;      // p guarda o ENDEREÇO de x
printf("%d\\n", *p);   // 42 (desreferência: "o que está lá")
*p = 100;             // modifica x através do ponteiro!
printf("%d\\n", x);    // 100</pre>
<h2>Memória: stack e heap</h2>
<pre>// stack: automático, rápido, escopo local
int local = 5;        // morre ao sair da função

// heap: manual, você controla
int *din = malloc(10 * sizeof(int));  // aloca
din[0] = 1;
free(din);            // LIBERA! esqueceu = memory leak
din = NULL;           // boa prática: evita dangling pointer</pre>
<h2>Arrays e strings</h2>
<pre>int nums[5] = {1, 2, 3, 4, 5};
char nome[] = "Rafael";   // string = array de char + '\\0'

// array "decai" em ponteiro:
void func(int *v, int n) { ... }
func(nums, 5);</pre>
<h2>Os bugs clássicos de C (conheça os inimigos)</h2>
<ul>
<li><strong>Buffer overflow:</strong> escrever além do array → corrupção (base de exploits!)</li>
<li><strong>Use-after-free:</strong> acessar memória liberada</li>
<li><strong>Memory leak:</strong> alocar e nunca liberar</li>
<li><strong>Dangling pointer:</strong> ponteiro para memória morta</li>
</ul>
<div class="tip">💡 70% das CVEs históricas são bugs de memória de linguagens C/C++. Rust existe em grande parte para eliminar essa classe — e entender C é entender POR QUÊ.</div>`
    },
    {
      id: 'cc-2', title: 'C++: classes, RAII e templates', minutes: 15,
      content: `
<h2>C = C + classes + abstrações</h2>
<pre>#include &lt;iostream&gt;
#include &lt;vector&gt;
#include &lt;string&gt;

class Conta {
private:
    double saldo;
    std::string titular;

public:
    // construtor (inicializa)
    Conta(std::string t, double s) : titular(t), saldo(s) {}

    // métodos
    void depositar(double v) { if (v &gt; 0) saldo += v; }
    double getSaldo() const { return saldo; }  // const = não modifica
};

int main() {
    Conta c("Rafael", 1000.0);
    c.depositar(500);
    std::cout &lt;&lt; c.getSaldo() &lt;&lt; "\\n";  // 1500
}</pre>
<h2>RAII: o padrão de ouro do C++</h2>
<p>Resource Acquisition Is Initialization: recurso adquirido no construtor, liberado no destrutor. Fim da memória esquecida:</p>
<pre>class Arquivo {
    FILE *f;
public:
    Arquivo(const char *nome) { f = fopen(nome, "r"); }
    ~Arquivo() { if (f) fclose(f); }  // SEMPRE fecha, mesmo com exceção
};

{
    Arquivo a("dados.txt");  // abre
}                            // fecha AUTOMATICAMENTE aqui (escopo)</pre>
<h2>Smart pointers (RAII moderno)</h2>
<pre>#include &lt;memory&gt;

auto p = std::make_unique&lt;Conta&gt;("Ana", 100);   // dono único, auto-free
auto s = std::make_shared&lt;Conta&gt;("Bruno", 200); // contagem de referências

p-&gt;depositar(50);    // seta: acesso como ponteiro
// NUNCA delete manual em C++ moderno</pre>
<h2>STL: as coleções padrão</h2>
<pre>#include &lt;vector&gt;
#include &lt;algorithm&gt;

std::vector&lt;int&gt; v = {5, 2, 8, 1};
v.push_back(3);

std::sort(v.begin(), v.end());                    // ordena
auto it = std::find(v.begin(), v.end(), 8);       // busca
for (int x : v) std::cout &lt;&lt; x &lt;&lt; " ";            // range-for

#include &lt;unordered_map&gt;
std::unordered_map&lt;std::string, int&gt; mapa;
mapa["ana"] = 30;</pre>
<h2>Templates: generics</h2>
<pre>template &lt;typename T&gt;
T maior(T a, T b) { return a &gt; b ? a : b; }

maior&lt;int&gt;(3, 5);      // 5
maior(3.2, 1.1);       // 3.2 (inferido)</pre>
<div class="tip">💡 C++ moderno (C++17/20): use std::unique_ptr, auto, range-for, structured bindings. Memória manual com new/delete é legacy — não faça isso em código novo.</div>`
    },
    {
      id: 'cc-3', title: 'Performance e quando usar cada um', minutes: 11,
      content: `
<h2>A hierarquia de velocidade (o que importa)</h2>
<pre>Cache L1:    ~1 ns   (seus dados QUENTE no cache)
RAM:         ~100 ns
SSD:         ~100 µs  (100.000x mais lento que cache!)
Rede:        ~ms

→ Code optimization nº 1: acerte o cache (localidade!)</pre>
<h2>Otimizações que realmente importam</h2>
<ol>
<li><strong>Algorithm:</strong> O(n log n) &gt; O(n²) — SEMPRE (maior impacto)</li>
<li><strong>Cache locality:</strong> acesse dados em sequência; structs de arrays (SoA) vs array de structs (AoS)</li>
<li><strong>Menos alocações:</strong> reuse buffers, reserve vectors</li>
<li><strong>Branch prediction:</strong> menos ifs imprevisíveis no laço quente</li>
</ol>
<h2>Benchmark honesto</h2>
<pre>// NUNCA otimize sem medir:
// - profiler (perf, VTune, valgrind --tool=callgrind)
// - compare antes/depois com mesmo input

// "premature optimization is the root of all evil" — Knuth
// mas: saber ONDE o tempo vai é engenharia</pre>
<h2>Quais linguagens para quê</h2>
<pre>C:          kernel, drivers, embutidos, APIs de baixo nível
C++:        games (Unreal!), motores, sistemas de tempo real,
            bancos de dados, browsers, HFT
Rust:       quando precisa de C-level + segurança de memória
Go:         servidores/nuvem (produtividade &gt; micro-otimização)
Python/JS:  velocidade de desenvolvimento, I/O-bound

Regra: comece na linguagem produtivo; desça só quando
o profiler PROVAR que precisa.</pre>
<h2>Compiladores e flags</h2>
<pre>gcc -O2 app.c -o app        # otimização padrão profissional
clang++ -std=c++20 -O3 app.cpp -o app
# -O0 debug, -O2 produção, -O3 agressivo, -Ofast arriscado
-g  símbolos de debug | -fsanitize=address  caça bugs de memória</pre>
<div class="tip">💡 valgrind --leak-check=full ./app e -fsanitize=address/undefined: ferramentas que teriam evitado décadas de CVEs. Use desde o dia 1.</div>`
    }
  ]
},
{
  id: 'mobile',
  name: 'Mobile: Kotlin (Android) e Swift (iOS)',
  icon: '📱',
  tag: 'Mobile',
  duration: '240 dias',
  category: 'Programação',
  desc: 'Os dois apps de celular que dominam o mundo: Android com Kotlin, iOS com Swift.',
  lessons: [
    {
      id: 'mob-1', title: 'Kotlin: desenvolvimento Android moderno', minutes: 14,
      content: `
<h2>Kotlin: o Android oficial</h2>
<p>Desde 2019, Kotlin é a linguagem preferida do Google para Android. Mais concisa que Java, null-safe, interoplena 100%.</p>
<h2>Sintaxe essencial</h2>
<pre>val nome = "Rafael"        // imutável (preferência!)
var contador = 0            // mutável

fun somar(a: Int, b: Int): Int = a + b   // função de expressão

// null safety (o diferencial):
// Kotlin tem sistema de nullable types nativo:
var s: String? = null      // pode ser null (o ? marca)
s?.length                   // safe call: null → null, sem crash
s ?: "default"              // elvis: se null, usa default
s!!.length                  // NÃO NULL: só se vc TEM certeza</pre>
<h2>Data classes e when</h2>
<pre>data class Usuario(val nome: String, val idade: Int)

val u = Usuario("Ana", 30)
println(u.nome)              // Ana
val u2 = u.copy(idade = 31)  // cópia com mudança

val resultado = when (idade) {
    in 0..12 -&gt; "criança"
    in 13..17 -&gt; "adolescente"
    else -&gt; "adulto"
}</pre>
<h2>Coroutines: assíncrono sem dor</h2>
<pre>import kotlinx.coroutines.*

suspend fun buscarUsuario(id: Int): Usuario {
    return withContext(Dispatchers.IO) {
        // trabalho pesado em background
        api.buscar(id)
    }
}

// na UI:
lifecycleScope.launch {
    val usuario = buscarUsuario(1)  // não trava a UI!
    textoView.text = usuario.nome
}</pre>
<h2>Jetpack Compose: UI declarativa</h2>
<pre>@Composable
fun PerfilUsuario(usuario: Usuario) {
    Column {
        Text(text = usuario.nome, fontSize = 24.sp)
        Text(text = "\${usuario.idade} anos")
        Button(onClick = { /* ação */ }) {
            Text("Seguir")
        }
    }
}

// estado:
@Composable
fun Contador() {
    var count by remember { mutableStateOf(0) }
    Column {
        Text("Contado: $count")
        Button(onClick = { count++ }) { Text("+1") }
    }
}</pre>
<h2>Estrutura de app Android</h2>
<pre>ViewModel  → estado e lógica (sobrevive à rotação)
Activity/Fragment → telas
Repository → dados (rede, banco)
Room       → banco local
Retrofit   → HTTP
Hilt       → injeção de dependência</pre>
<div class="tip">💡 Se você aprendeu React (estado → UI), Compose vai soar familiar: mesma filosofia declarativa. Kotlin + Compose = Android moderno.</div>`
    },
    {
      id: 'mob-2', title: 'Swift: desenvolvimento iOS', minutes: 13,
      content: `
<h2>Swift: rápido, seguro, moderno</h2>
<p>Swift substituiu Objective-C em 2014. Tipado forte, opcional, rápido (compilado LLVM). Única forma oficial de apps iOS/macOS.</p>
<h2>Sintaxe essencial</h2>
<pre>let nome = "Rafael"          // constante
var contador = 0              // variável

func somar(_ a: Int, _ b: Int) -&gt; Int {
    return a + b
}

// Optionals (null safety do Swift):
var s: String? = nil
s?.count              // safe: nil → nil
s ?? "default"        // nil coalescing
if let texto = s {    // unwrap seguro
    print(texto)
}
guard let idade = maybeAge else { return }  // early exit</pre>
<h2>Structs, classes e protocols</h2>
<pre>struct Usuario {
    let nome: String
    var idade: Int

    func apresentar() -&gt; String {
        "\(nome), \(idade) anos"
    }
}

protocol Descriivel {
    var descricao: String { get }
}

extension Usuario: Descriivel {
    var descricao: String { "Usuário \(nome)" }
}</pre>
<h2>SwiftUI: UI declarativa (como Compose/React)</h2>
<pre>import SwiftUI

struct ContentView: View {
    @State private var count = 0

    var body: some View {
        VStack {
            Text("Contado: \(count)")
                .font(.title)
            Button("+1") { count += 1 }
                .buttonStyle(.borderedProminent)
        }
        .padding()
    }
}</pre>
<h2>Concurrency: async/await</h2>
<pre>func buscarUsuario(id: Int) async throws -&gt; Usuario {
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode(Usuario.self, from: data)
}

// na View:
.task {
    do {
        let usuario = try await buscarUsuario(id: 1)
        self.usuario = usuario   // @MainActor atualiza a UI
    } catch {
        print("erro: \\(error)")
    }
}</pre>
<h2>Ecossistema Apple</h2>
<pre>SwiftUI     → UI moderna (declarativa)
UIKit       → UI legacy (ainda necessário em apps grandes)
Combine     → reactive (semelhante a RxJS)
Core Data   → persistência local
Swift Package Manager → dependências</pre>
<h2>Android vs iOS: o que esperar</h2>
<ul>
<li>iOS: menos dispositivos, mais receita por usuário, review da Apple (1-7 dias)</li>
<li>Android: mais fragmentação, mais liberdade de distribuição</li>
<li>Kotlin Multiplatform / Flutter / React Native: código compartilhado (decisão de arquitetura!)</li>
</ul>
<div class="tip">💡 Padrão moderno: SwiftUI no iOS + Jetpack Compose no Android. Se souber um, aprende o outro em semanas — a filosofia declarativa é a mesma.</div>`
    }
  ]
},
{
  id: 'shell',
  name: 'Linux e Shell Scripting',
  icon: '🐧',
  tag: 'Infra',
  duration: '240 dias',
  category: 'Infraestrutura',
  desc: 'O sistema que roda a internet: terminal, bash, permissões e automação de tarefas.',
  lessons: [
    {
      id: 'sh-1', title: 'Terminal e comandos essenciais', minutes: 13,
      content: `
<h2>O terminal: onde os profissionais trabalham</h2>
<p>Linux roda a nuvem, servidores, supercomputadores, Android e este conceito de DevOps. O shell é sua ferramenta principal.</p>
<h2>Navegação</h2>
<pre>pwd                 # onde estou
ls -la              # lista tudo (detalhes, ocultos)
cd /caminho         # vai para
cd ..               # volta um nível
cd ~                # home
tree -L 2           # árvore (se instalado)</pre>
<h2>Arquivos e diretórios</h2>
<pre>mkdir nova_pasta           # cria diretório
touch arquivo.txt          # cria vazio
cp orig dest               # copia (cp -r pastas)
mv orig dest               # move/renomeia
rm arquivo                 # remove (rm -r dir, rm -rf com CAUTELA!)
cat arquivo                # mostra conteúdo
less arquivo               # rola conteúdo grande
head -20 / tail -20        # início/fim
grep "termo" arquivo       # busca dentro
wc -l arquivo              # conta linhas</pre>
<h2>Permissões (crítico em servidor)</h2>
<pre>chmod +x script.sh         # torna executável
chmod 755 dir              # rwxr-xr-x
chown user:group arquivo   # muda dono

rwx = 4 (r) + 2 (w) + 1 (x)
755 = rwxr-xr-x (dono tudo, outros leem/executam)
644 = rw-r--r-- (arquivos comuns)
600 = rw------- (senhas, chaves!)</pre>
<h2>Processos e sistema</h2>
<pre>ps aux                   # processos
top / htop               # monitor interativo
kill -9 PID              // mata à força
kill PID                 // mata educado (SIGTERM)
df -h                    # disco
free -h                  # memória
uname -a                 # kernel
uptime                   # tempo ligado + load</pre>
<h2>Rede no terminal</h2>
<pre>ping host                # conectividade
curl https://api.com     # requisições HTTP
ssh user@servidor        # acesso remoto
scp arquivo user@host:   # cópia segura
netstat -tulpn           # portas abertas
sudo ss -tulpn           # (moderno, substitui netstat)</pre>
<div class="tip">💡 History é sua amiga: !! repete último comando, !ssh repete último que começou com ssh, Ctrl+R busca interativa. E sempre: alias ll='ls -la' no .bashrc.</div>`
    },
    {
      id: 'sh-2', title: 'Bash scripting: automação profissional', minutes: 14,
      content: `
<h2>Seu primeiro script</h2>
<pre>#!/bin/bash
# backup.sh — backup diário com data
set -euo pipefail   # erre rápido e barulhento: para no 1º erro

ORIGEM="/home/rafael/projetos"
DESTINO="/backups/$(date +%Y-%m-%d)"

mkdir -p "$DESTINO"
tar -czf "$DESTINO/projetos.tar.gz" "$ORIGEM"
echo "Backup concluído: $DESTINO"</pre>
<pre>chmod +x backup.sh
./backup.sh

# agende (cron):
# 0 2 * * * /home/rafael/backup.sh   → 2h todo dia</pre>
<h2>Variáveis e aspas (a fonte nº 1 de bugs)</h2>
<pre>nome="Rafael"
echo "$nome"        // ok
echo $nome          // perigoso: quebra com espaços
echo "\${nome}!"     // delimitação explícita

# SEMPRE aspas duplas em variáveis: "$var"
# SEMPRE aspas em caminhos com espaço: "$MEU_DIR"</pre>
<h2>Condicional e loops</h2>
<pre>if [ -f "$arquivo" ]; then
    echo "existe"
elif [ -d "$arquivo" ]; then
    echo "é diretório"
else
    echo "não existe"
fi

# -f arquivo | -d diretório | -z vazio | -n não vazio
# num -eq -ne | texto == != &lt; &gt;

for f in *.log; do
    gz "$f"           // comprime cada .log
done

for i in {1..5}; do
    echo "item $i"
done

while read -r linha; do
    processar "$linha"
done &lt; entrada.txt</pre>
<h2>Funções e exit codes</h2>
<pre>function log() {
    echo "[$(date '+%H:%M:%S')] $*" &gt;&gt; /var/log/meu.log
}

fazer_algo || { log "falhou"; exit 1; }
# $? = exit code do último comando (0 = sucesso)</pre>
<h2>Pipes e redirecionamento (a filosofia Unix)</h2>
<pre>cat acesso.log | grep "ERROR" | wc -l    # quantos erros?
ps aux | sort -k3 -rn | head -5          # 5 maiores consumidores de CPU
find . -name "*.js" | xargs wc -l        # linhas de todos os .js
comando &gt; arquivo    # stdout → arquivo (sobrescreve)
comando &gt;&gt; arquivo   # anexa
comando 2&gt;&amp;1         # junta stderr no stdout
comando &amp;             # background</pre>
<div class="tip">💡 Filosofia Unix: cada ferramenta faz UMA coisa bem feita; junte-as com pipes. script de 5 linhas que faz 1 coisa = script profissional.</div>`
    }
  ]
},
{
  id: 'git',
  name: 'Git e GitHub',
  icon: '🌿',
  tag: 'Ferramenta',
  duration: '240 dias',
  category: 'Programação',
  desc: 'Controle de versão profissional: branches, merges, rebase e fluxo de trabalho em equipe.',
  lessons: [
    {
      id: 'gt-1', title: 'Git fundamental: o fluxo diário', minutes: 13,
      content: `
<h2>O que é controle de versão?</h2>
<p>Máquina do tempo do código: quem mudou o quê, quando e por quê. Volta no tempo, experimenta sem medo, trabalha em equipe sem guerra.</p>
<h2>Os 3 estados (o mental model)</h2>
<pre>Working Directory → Staging Area → Repositório
   (mexendo)         (preparando)     (commitado)

git add .        → staging
git commit -m    → repositório
git push         → remoto (GitHub)</pre>
<h2>Fluxo diário</h2>
<pre>git status                    # o que mudou?
git diff                      # diff detalhado
git add arquivo.js            // staging seletivo
git add -p                    // staging interativo (por hunks!)
git commit -m "feat: adiciona login"
git push origin main</pre>
<h2>Convenção de commits (Conventional Commits)</h2>
<pre>feat: nova funcionalidade
fix: correção de bug
docs: documentação
refactor: refatoração sem mudança de comportamento
test: testes
chore: manutenção/build

// bom: "fix: corrige validação de email no cadastro"
// ruim: "correções" "ajustes" "wip"</pre>
<h2>Desfazer (sem pânico)</h2>
<pre>git checkout -- arquivo     // descarta mudança não staged
git restore --staged arquivo // tira do staging
git commit --amend          // edita o último commit
git revert HASH             // commit inverso (seguro, histórico!)
git reset --soft HEAD~1     // desfaz commit, mantém mudanças
git reset --hard HEAD~1     // DESFAZ TUDO (cuidado!)</pre>
<h2>.gitignore</h2>
<pre>node_modules/
.env
dist/
*.log
.DS_Store</pre>
<div class="tip">💡 git status e git diff são seus melhores amigos. Olhe antes de commitar SEMPRE — commit cego é a origem de 50% dos desastres.</div>`
    },
    {
      id: 'gt-2', title: 'Branches, merge e rebase', minutes: 14,
      content: `
<h2>Branches: linhas do tempo paralelas</h2>
<pre>git branch                    # lista
git branch feature-login      // cria
git switch feature-login      // troca (ou git checkout -b)
git switch -c nova            // cria + troca

// branch = ponteiro móvel. Criar branch é O(1), grátis.</pre>
<h2>Merge: unindo histórias</h2>
<pre>git switch main
git merge feature-login

// fast-forward: main só avança (histórico linear)
// merge commit: cria nó de merge (histórico real)</pre>
<h2>Conflitos: quando o Git pergunta</h2>
<pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
main fez assim
=======
branch fez assado
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature

// resolva editando o arquivo (escolha/junte), depois:
git add arquivo_resolvido
git commit</pre>
<h2>Rebase: histórico limpo</h2>
<pre>// reescreve seus commits por cima da main:
git switch feature
git rebase main

// antes:  A-B-C (feature) a partir de A, main virou A-D-E
// depois: A-D-E-B'-C' (linear!)

⚠ NUNCA rebase branches públicas/compartilhadas
   (reescreve histórico dos outros)</pre>
<h2>Merge vs Rebase — decisão</h2>
<pre>merge: preserva a verdade (quando integratei), seguro
rebase: histórico limpo, para branches pessoais
Regra: rebase local, merge público. Na dúvida: merge.</pre>
<h2>Fluxo GitHub (equipe)</h2>
<ol>
<li>Issue descreve o trabalho</li>
<li>git switch -c feat/login-123 (branch da issue)</li>
<li>commits pequenos e atômicos</li>
<li>git push -u origin feat/login-123</li>
<li>Pull Request: review + CI</li>
<li>Squash merge (histórico limpo na main)</li>
</ol>
<div class="tip">💡 Branch protection na main: proíbe push direto, exige PR + review + testes passando. Time que não usa isso sofre no futuro.</div>`
    },
    {
      id: 'gt-3', title: 'Git avançado: stash, bisect e resgate', minutes: 11,
      content: `
<h2>Stash: guardar emergência</h2>
<pre>git stash                 // guarda mudanças sujas
git stash pop             // volta a última
git stash list            // vê todas
git stash apply stash@{2} // aplica específica

// útil: puxar algo urgente com mudanças pela metade</pre>
<h2>Bisect: caça-bug binário</h2>
<pre>// "quebrou em algum lugar... quando?"
git bisect start
git bisect bad              // versão atual está quebrada
git bisect good v1.0        // versão antiga funcionava
// Git faz busca binária entre as duas:
// testa commit → você diz good/bad → repete
// em ~20 testes acha o bug entre 1M de commits!
git bisect reset            // termina</pre>
<h2>Resgate: o commit "perdido"</h2>
<pre>git reflog                 // TODO movimento HEAD (seu seguro de vida)
git checkout HASH -- arquivo   // restaura arquivo específico
git cherry-pick HASH       // traz 1 commit de outro branch</pre>
<h2>Tags e releases</h2>
<pre>git tag -a v1.0.0 -m "release inicial"
git push origin v1.0.0
git tag -l "v1.*"</pre>
<h2>GitHub CLI (gh): produtividade</h2>
<pre>gh pr create --fill           // cria PR com mensagens dos commits
gh pr checkout 42             // baixa branch do PR 42
gh pr merge 42 --squash       // mergeia
gh issue create               // cria issue
gh run list / gh run watch    // CI no terminal</pre>
<h2>Higiene profissional</h2>
<ul>
<li>Commits atômicos: 1 mudança lógica = 1 commit</li>
<li>git pull --rebase antes de push (evita merge commits de sync)</li>
<li>Conventional commits + issues linkadas ("fixes #123")</li>
<li>Nunca commite .env, senhas, node_modules</li>
</ul>
<div class="tip">💡 reflog é o recurso menos usado e mais salvador do Git. "Perdi" trabalho? Provavelmente está lá. Git quase nunca deleta de verdade — ele só esconde.</div>`
    }
  ]
}
];