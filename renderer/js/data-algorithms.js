/* ============ ALGORITMOS — DO BÁSICO AO AVANÇADO ============
   Cada item: { id, title, level, minutes, content (HTML) }
================================================ */

const ALGORITHMS = [
  {
    id: 'alg-1',
    title: 'O que é um algoritmo? Complexidade (Big O)',
    level: 'Básico',
    minutes: 15,
    content: `
<h2>Definição</h2>
<p>Algoritmo é uma <strong>sequência finita de passos precisos</strong> que resolve um problema. Todo programa que você já escreveu contém algoritmos — agora você vai estudá-los formalmente, como na faculdade.</p>
<h2>Como medir a qualidade?</h2>
<p>Dois critérios:</p>
<ul>
<li><strong>Correção:</strong> o algoritmo resolve o problema? (sim/não)</li>
<li><strong>Eficiência:</strong> quanta tempo e memória ele gasta conforme o tamanho <code>n</code> dos dados cresce?</li>
</ul>
<h2>Notação Big O</h2>
<p>Big O descreve como o tempo de execução <strong>cresce</strong> com a entrada (ignorando constantes — o que importa é a forma):</p>
<pre>O(1)       → constante: acessar array[0]
O(log n)   → logarítmico: busca binária (divide ao meio)
O(n)       → linear: percorrer uma lista
O(n log n) → "linearítmico": merge sort, quick sort bom
O(n²)      → quadrático: bubble sort, verificar todos os pares
O(2ⁿ)      → exponencial: fibonacci ingênuo, subsets
O(n!)      → fatorial: permutations</pre>
<h2>Exemplo prático</h2>
<pre>// O(n) — um loop
for (let i = 0; i &lt; n; i++) {
    soma += nums[i];
}

// O(n²) — loop dentro de loop
for (let i = 0; i &lt; n; i++) {
    for (let j = 0; j &lt; n; j++) {
        total += nums[i] * nums[j];
    }
}</pre>
<p>Para n = 1.000: o primeiro faz 1.000 operações, o segundo faz 1.000.000. Para n = 1.000.000: 1 milhão vs 1 trilhão. A escolha do algoritmo é o que separa júnior de sênior.</p>
<div class="tip">💡 Regra prática: se seu algoritmo tem loop dentro de loop, pergunte-se "preciso mesmo verificar todos os pares?". Muitas vezes há forma O(n log n) ou O(n).</div>`
  },
  {
    id: 'alg-2',
    title: 'Algoritmos de ordenação',
    level: 'Básico',
    minutes: 18,
    content: `
<h2>Por que ordenar?</h2>
<p>Dados ordenados podem ser buscados muito mais rápido (busca binária: O(log n) vs O(n)). Ordenação é o algoritmo mais estudado da ciência da computação.</p>
<h2>1. Bubble Sort — O(n²)</h2>
<p>Troca vizinhos repetidamente; os "maiores borbulham" para o fim.</p>
<pre>function bubbleSort(arr) {
    for (let i = 0; i &lt; arr.length; i++) {
        let trocou = false;
        for (let j = 0; j &lt; arr.length - 1 - i; j++) {
            if (arr[j] &gt; arr[j + 1]) {
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                trocou = true;
            }
        }
        if (!trocou) break;  // já ordenado!
    }
    return arr;
}</pre>
<p><strong>Quando usar:</strong> nunca em produção. Ensina o conceito. Otimização: parar quando não há trocas.</p>
<h2>2. Insertion Sort — O(n²)</h2>
<p>Como ordenar cartas na mão: insere cada elemento na posição certa da parte já ordenada.</p>
<pre>function insertionSort(arr) {
    for (let i = 1; i &lt; arr.length; i++) {
        let atual = arr[i];
        let j = i - 1;
        while (j &gt;= 0 &amp;&amp; arr[j] &gt; atual) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = atual;
    }
    return arr;
}</pre>
<p><strong>Quando usar:</strong> listas pequenas (n &lt; 20) ou quase ordenadas. É O(n²) no pior caso, mas O(n) no melhor.</p>
<h2>3. Merge Sort — O(n log n)</h2>
<p>Dividir para conquistar: divide ao meio, ordena cada metade, mescla.</p>
<pre>function mergeSort(arr) {
    if (arr.length &lt;= 1) return arr;
    const meio = Math.floor(arr.length / 2);
    const esq = mergeSort(arr.slice(0, meio));
    const dir = mergeSort(arr.slice(meio));
    return merge(esq, dir);
}

function merge(a, b) {
    const r = [];
    let i = 0, j = 0;
    while (i &lt; a.length &amp;&amp; j &lt; b.length) {
        r.push(a[i] &lt;= b[j] ? a[i++] : b[j++]);
    }
    return r.concat(a.slice(i)).concat(b.slice(j));
}</pre>
<p><strong>Garante O(n log n) sempre</strong> (melhor, médio e pior). Usa memória extra O(n). Estável (mantém ordem de empates).</p>
<h2>4. Quick Sort — O(n log n) médio</h2>
<p>Escolhe um pivô, particiona (menores à esquerda, maiores à direita), recursão nas partes.</p>
<pre>function quickSort(arr) {
    if (arr.length &lt;= 1) return arr;
    const pivo = arr[arr.length - 1];
    const menores = arr.slice(0, -1).filter(x =&gt; x &lt;= pivo);
    const maiores = arr.slice(0, -1).filter(x =&gt; x &gt; pivo);
    return [...menores, pivo, ...maiores];
}</pre>
<p><strong>Na prática o mais rápido</strong> (cache-friendly, in-place na versão clássica). Pior caso O(n²) com pivô infeliz — aleatorizar o pivô resolve.</p>
<h2>Tabela comparativa</h2>
<pre>Algoritmo      Melhor    Médio     Pior     Espaço
Bubble Sort    O(n)      O(n²)     O(n²)    O(1)
Insertion      O(n)      O(n²)     O(n²)    O(1)
Merge Sort     O(n log n) O(n log n) O(n log n) O(n)
Quick Sort     O(n log n) O(n log n) O(n²)  O(log n)</pre>
<div class="tip">💡 Em entrevistas: saiba implementar merge e quick sort, e explicar por que quick sort é mais usado na prática (localidade de cache).</div>`
  },
  {
    id: 'alg-3',
    title: 'Algoritmos de busca',
    level: 'Básico',
    minutes: 12,
    content: `
<h2>Busca linear — O(n)</h2>
<p>Verifica elemento por elemento. Funciona em qualquer lista, ordenada ou não.</p>
<pre>function buscaLinear(arr, alvo) {
    for (let i = 0; i &lt; arr.length; i++) {
        if (arr[i] === alvo) return i;
    }
    return -1;
}</pre>
<h2>Busca binária — O(log n)</h2>
<p><strong>Só em listas ORDENADAS.</strong> Divide o problema ao meio a cada passo — como abrir um dicionário no meio.</p>
<pre>function buscaBinaria(arr, alvo) {
    let esq = 0, dir = arr.length - 1;
    while (esq &lt;= dir) {
        const meio = Math.floor((esq + dir) / 2);
        if (arr[meio] === alvo) return meio;
        if (arr[meio] &lt; alvo) esq = meio + 1;   // alvo está à direita
        else dir = meio - 1;                     // alvo está à esquerda
    }
    return -1;
}</pre>
<h2>A mágica do log</h2>
<p>Para 1 milhão de itens ordenados:</p>
<ul>
<li>Busca linear: até 1.000.000 comparações.</li>
<li>Busca binária: até <strong>20</strong> comparações (log₂ 1.000.000 ≈ 20).</li>
</ul>
<h2>Erros clássicos</h2>
<ul>
<li>Esquecer que a lista PRECISA estar ordenada.</li>
<li><code>esq &lt;= dir</code> vs <code>esq &lt; dir</code> — o primeiro encontra, o segundo pode pular o último elemento.</li>
<li>Overflow em <code>(esq + dir) / 2</code> em linguagens sem bigint: use <code>esq + (dir - esq) / 2</code>.</li>
</ul>
<div class="tip">💡 Em JavaScript, <code>arr.indexOf(x)</code> é O(n) e <code>arr.includes(x)</code> também. Busca binária nativa: não existe — implemente você mesmo (ou use a de Map/Set para O(1) médio).</div>`
  },
  {
    id: 'alg-4',
    title: 'Recursão',
    level: 'Intermediário',
    minutes: 15,
    content: `
<h2>O que é recursão?</h2>
<p>Função que <strong>chama a si mesma</strong> com um caso base (para parar) e um caso recursivo (aproxima do caso base).</p>
<h2>Estrutura obrigatória</h2>
<pre>function recursao(n) {
    // 1. CASO BASE: quando parar
    if (n &lt;= 1) return 1;

    // 2. CASO RECURSIVO: chama a si mesma com problema MENOR
    return n * recursao(n - 1);
}</pre>
<h2>Exemplo clássico: fatorial</h2>
<pre>5! = 5 × 4 × 3 × 2 × 1

recursao(5)
= 5 * recursao(4)
= 5 * 4 * recursao(3)
= 5 * 4 * 3 * recursao(2)
= 5 * 4 * 3 * 2 * recursao(1)
= 5 * 4 * 3 * 2 * 1
= 120</pre>
<h2>Fibonacci — o exemplo dos dois lados</h2>
<pre>// Ingênuo: O(2ⁿ) — recalcula tudo!
function fib(n) {
    if (n &lt;= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
// fib(40) = 102.880.000+ chamadas. Lento demais.

// Com memoização: O(n)
const memo = {};
function fibMemo(n) {
    if (n &lt;= 1) return n;
    if (memo[n] !== undefined) return memo[n];
    memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
    return memo[n];
}</pre>
<h2>Call stack</h2>
<p>Cada chamada recursiva empilha um frame na memória. Profundidade demais = <strong>Stack Overflow</strong>. Limite típico: ~10.000 frames (varia por linguagem).</p>
<h2>Recursão × Iteração</h2>
<ul>
<li>Recursão: elegante, natural para estruturas hierárquicas (árvores, arquivos, backtracking).</li>
<li>Iteração: mais eficiente em memória, melhor para loops simples.</li>
</ul>
<div class="tip">💡 Regra de ouro: TODO recursivo precisa de (1) caso base alcançável e (2) chamada que SEMPRE converge para o caso base. Sem os dois = loop infinito = crash.</div>`
  },
  {
    id: 'alg-5',
    title: 'Estruturas de dados fundamentais',
    level: 'Intermediário',
    minutes: 18,
    content: `
<h2>Stack (pilha) — LIFO</h2>
<p>Last In, First Out. Pilha de pratos: o último que entra é o primeiro que sai.</p>
<pre>class Stack {
    constructor() { this.itens = []; }
    push(x)  { this.itens.push(x); }     // O(1)
    pop()    { return this.itens.pop(); } // O(1)
    peek()   { return this.itens[this.itens.length - 1]; }
    get isEmpty() { return this.itens.length === 0; }
}</pre>
<p><strong>Uso real:</strong> Ctrl+Z (undo), botão "voltar" do navegador, chamadas de função (call stack), avaliador de expressões.</p>
<h2>Queue (fila) — FIFO</h2>
<p>First In, First Out. Fila de banco: o primeiro que chega é o primeiro que é atendido.</p>
<pre>class Queue {
    constructor() { this.itens = []; }
    enqueue(x) { this.itens.push(x); }       // O(1)
    dequeue()  { return this.itens.shift(); } // O(n) em array! Truque abaixo:
}</pre>
<p><strong>Truque O(1):</strong> use ponteiro de cabeça em vez de shift.</p>
<pre>class Queue {
    constructor() { this.itens = []; this.head = 0; }
    enqueue(x) { this.itens.push(x); }
    dequeue() {
        if (this.head &gt;= this.itens.length) { this.itens = []; this.head = 0; return undefined; }
        return this.itens[this.head++];
    }
}</pre>
<p><strong>Uso real:</strong> impressão, tasks, BFS em grafos, buffer de streaming.</p>
<h2>Linked List (lista ligada)</h2>
<pre>class Node {
    constructor(valor) { this.valor = valor; this.next = null; }
}

class LinkedList {
    constructor() { this.head = null; }
    prepend(valor) {
        const no = new Node(valor);
        no.next = this.head;
        this.head = no;
    }
}</pre>
<p>Array: acesso O(1), inserção no meio O(n). LinkedList: inserção no início O(1), acesso O(n). Cada uma vence em algo.</p>
<h2>Hash Map / Set — O(1) médio</h2>
<pre>const mapa = new Map();
mapa.set('chave', 'valor');
mapa.get('chave');
mapa.has('chave');

const conjunto = new Set();
conjunto.add(42);
conjunto.has(42);  // O(1)! Imbatível para "já vi isso?"</pre>
<p><strong>Uso real:</strong> caches, contagem de frequência, deduplicação, indexação.</p>
<h2>Árvore binária e BST</h2>
<pre>class NodeBST {
    constructor(valor) { this.valor = valor; this.esq = null; this.dir = null; }
}

function inserir(no, valor) {
    if (!no) return new NodeBST(valor);
    if (valor &lt; no.valor) no.esq = inserir(no.esq, valor);
    else no.dir = inserir(no.dir, valor);
    return no;
}</pre>
<p>Busca/inserção/remoção: O(log n) na árvore balanceada. Base de bancos de dados e sistemas de arquivos.</p>
<div class="tip">💡 Decisão de estrutura = 80% do design de um sistema. "Preciso buscar rápido? Hash. Preciso de ordem? Árvore. Preciso de histórico? Pilha."</div>`
  },
  {
    id: 'alg-6',
    title: 'Programação dinâmica e grafos',
    level: 'Avançado',
    minutes: 20,
    content: `
<h2>Programação dinâmica (PD)</h2>
<p>Resolver problemas complexos quebrando em <strong>subproblemas sobrepostos</strong> e guardando respostas. Duas abordagens:</p>
<h3>Top-down (memoização)</h3>
<pre>function moedaQuantidade(moedas, alvo) {
    const memo = new Map();
    function dp(restante) {
        if (restante === 0) return 0;
        if (restante &lt; 0) return Infinity;
        if (memo.has(restante)) return memo.get(restante);
        let melhor = Infinity;
        for (const moeda of moedas) {
            melhor = Math.min(melhor, 1 + dp(restante - moeda));
        }
        memo.set(restante, melhor);
        return melhor;
    }
    return dp(alvo);
}</pre>
<h3>Bottom-up (tabulação)</h3>
<pre>function moedaQuantidadeBU(moedas, alvo) {
    const dp = new Array(alvo + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 1; i &lt;= alvo; i++) {
        for (const moeda of moedas) {
            if (moeda &lt;= i) dp[i] = Math.min(dp[i], dp[i - moeda] + 1);
        }
    }
    return dp[alvo];
}</pre>
<p><strong>Clássicos:</strong> fibonacci, mochila (knapsack), LCS, caminho mínimo, edit distance.</p>
<h2>Grafos</h2>
<p>Nós conectados por arestas. Redes sociais, GPS, roteamento de internet.</p>
<pre>// Representação por lista de adjacência
const grafo = {
    A: ['B', 'C'],
    B: ['D'],
    C: ['D'],
    D: []
};</pre>
<h3>BFS — Busca em largura (fila)</h3>
<pre>function bfs(grafo, inicio) {
    const fila = [inicio];
    const visitados = new Set([inicio]);
    while (fila.length) {
        const no = fila.shift();
        console.log(no);
        for (const viz of grafo[no]) {
            if (!visitados.has(viz)) {
                visitados.add(viz);
                fila.push(viz);
            }
        }
    }
}
// Encontra o caminho mais CURTO em grafos não ponderados</pre>
<h3>DFS — Busca em profundidade (pilha/recursão)</h3>
<pre>function dfs(grafo, no, visitados = new Set()) {
    visitados.add(no);
    console.log(no);
    for (const viz of grafo[no]) {
        if (!visitados.has(viz)) dfs(grafo, viz, visitados);
    }
}</pre>
<p><strong>Uso:</strong> detectar ciclos, ordenação topológica, resolver labirintos.</p>
<h3>Dijkstra — caminho mais curto ponderado</h3>
<p>Algoritmo do GPS: prioriza o nó mais próximo usando fila de prioridade. O(n log n) com heap.</p>
<div class="tip">💡 Como estudar PD: faça fibonacci → escada → mochila → LCS. A ordem é essa — cada um destrava o próximo. E grafos: BFS/DFS antes de Dijkstra, sempre.</div>`
  }
];