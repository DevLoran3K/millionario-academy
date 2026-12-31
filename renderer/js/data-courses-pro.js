/* ============ CURSOS PRO: FACULDADE/HARVARD + EXPANSÕES NIVEL SÊNIOR ============
   COURSES_PRO: matérias de semestre (Estrutura de Dados, SO, Eng. Software)
   COURSE_EXPANSIONS: lições intermediário→avançado→sênior dos cursos flagship
   (java, javascript, logica, csharp) — aplicadas em runtime no app.js
================================================ */

const COURSES_PRO = [
{
  id: 'estrutura-dados',
  name: 'Estrutura de Dados — Semestre Harvard',
  icon: '🌳',
  tag: '8 aulas · 6 meses',
  category: 'Faculdade',
  duration: '240 dias',
  desc: 'A matéria que separa programadores de engenheiros: arrays, listas, árvores, heaps, hashing, grafos e ordenação — com análise de complexidade de verdade.',
  lessons: [
    {
      id: 'ed-1', title: 'Arrays, memória e a análise que muda tudo', minutes: 30, level: 'básico',
      videoSearch: 'data structures arrays complexity analysis',
      content: `
<h2>Tudo na memória é contíguo (ou não)</h2>
<p>Array = blocos de memória lado a lado. Acesso por índice é O(1) porque o endereço é calculado: base + índice × tamanho. Inserção no meio é O(n) — tudo depois do ponto desliza. Essa troca (leitura rápida × escrita lenta) é o padrão que você vai encontrar em TODA estrutura.</p>
<h2>Big O sem mistério</h2>
<pre>O(1)      acesso direto: arr[i]
O(log n)  busca binária, árvore balanceada
O(n)      varrer: loop único
O(n log n) ordenação eficiente: merge/quick/heapsort
O(n²)     bubble/insertion, todos-os-pares
O(2ⁿ)     subsets, backtracking ingênuo

Regra prática: conte quantas vezes o corpo do laço
mais externo executa em função de n.</pre>
<h2>Arrays dinâmicos (a verdade por trás do push)</h2>
<p>List/ArrayList/vetor dinâmico: quando enche, aloca 2x o espaço e copia. Amortizado O(1) por inserção — o "custo" da cópia se dilui. Por isso push é barato e splice no meio é caro.</p>
<h2>Strings são arrays de caracteres</h2>
<p>Concatenação em loop é O(n²) se a string é imutável (cada + cria cópia). Use buffers/acumuladores (StringBuilder, list.join) — o erro de performance nº 1 de júnior.</p>
<h2>Análise amortizada</h2>
<pre>Custo médio por operação numa sequência:
  push dinâmico: O(1) amortizado (cópias 2x a cada
  dobramento somam O(n) no total → n/n = 1)
  counter binário: incrementa O(1) amortizado
  (bits que viram 0 em cascata: soma geométrica)</pre>
<div class="tip">💡 Prática: implemente um array dinâmico do zero (push, pop, get, expand) em qualquer linguagem. Quem implementa entende; quem só usa.</div>`
    },
    {
      id: 'ed-2', title: 'Listas ligadas e pilhas', minutes: 28, level: 'básico',
      content: `
<h2>Linked List: o anti-array</h2>
<pre>Cada nó: [valor | ponteiro para o próximo]
Inserir no início:  O(1)
Acessar posição k:  O(n) — precisa andar
Inserir após nó conhecido: O(1)

Array: acesso O(1), inserção no meio O(n)
Lista: inserção O(1) (dado o ponteiro), acesso O(n)
→ escolha pela OPERAÇÃO MAIS FREQUENTE do seu caso</pre>
<h2>Variações que caem em entrevista</h2>
<ul>
<li><strong>Singly:</strong> próximo. Simples, mínima memória.</li>
<li><strong>Doubly:</strong> anterior + próximo. Insere/remove em O(1) dado o nó (lists, LRU).</li>
<li><strong>Circular:</strong> último aponta para o primeiro (round-robin, buffers).</li>
</ul>
<h2>Pilha (Stack): LIFO</h2>
<pre>push/pop/peek: O(1)
Onde aparece:
  - Ctrl+Z (histórico de estados)
  - chamadas de função (call stack — recursão!)
  - parênteses balanceados
  - Undo de editor, navegação "voltar"
  - avaliação de expressões (pós-fixa)</pre>
<h2>Balanceamento de parênteses (clássico)</h2>
<pre>Percorra: abra → push; feche → pop.
Fechou com pilha vazia? Desbalanceado.
Sobrou abraço no fim? Desbalanceado.
Pilha vazia no fim? Balanceado. O(n), O(n).</pre>
<h2>Recursão × pilha</h2>
<p>Recursão É pilha: cada chamada empilha frame (parâmetros, retorno, variáveis locais). Profundidade demais = stack overflow. Transformar recursão em loop com pilha explícita é exercício clássico (e técnica de entrevista).</p>
<div class="tip">💡 Implemente pilha com array E com lista ligada e compare: mesma interface, custos diferentes. Essa comparação é o pensamento de engenheiro.</div>`
    },
    {
      id: 'ed-3', title: 'Filas, deques e buffers circulares', minutes: 26, level: 'básico',
      content: `
<h2>Fila (Queue): FIFO</h2>
<pre>enqueue/dequeue: O(1) ideal
Onde aparece:
  - BFS em grafos
  - impressão (spooler), tasks, requests
  - simulações, scale de load balancer</pre>
<h2>O problema do dequeue ingênuo</h2>
<p>Array com shift() a cada dequeue = O(n) (desloca tudo). Soluções:</p>
<ul>
<li><strong>Lista ligada:</strong> remove do head em O(1) real</li>
<li><strong>Buffer circular:</strong> head/tail índices que wraps no array (módulo) — O(1) sem cópia, memória fixa</li>
</ul>
<h2>Buffer circular na prática</h2>
<pre>head = 0, tail = 0, cap = N
enqueue: buf[tail] = x; tail = (tail+1) % cap
dequeue: x = buf[head]; head = (head+1) % cap
cheio:  (tail+1) % cap == head
vazio:  head == tail
→ o mesmo padrão em filas de áudio, redes,
  log ring buffer, streaming</pre>
<h2>Deque: os dois lados</h2>
<p>Push/pop em ambas as extremidades. Uso: palindrome check, sliding window maximum (monotonic deque — O(n) onde brute force é O(n²)), histórico de navegação.</p>
<h2>Fila de prioridade (spoiler do heap)</h2>
<p>Fila onde o importante sai primeiro, independente da ordem de chegada. Implementação canônica: HEAP (aula 5). Uso: Dijkstra, agendadores, event loop de SO.</p>
<div class="tip">💡 Exercício: implemente fila circular com array e teste enqueue/dequeue 10k vezes — compare com queue de lista ligada. Entender POR QUE o circular evita cópias é o insight.</div>`
    },
    {
      id: 'ed-4', title: 'Árvores e Binary Search Trees', minutes: 32, level: 'intermediário',
      videoSearch: 'binary search tree bst traversal',
      content: `
<h2>Por que árvores?</h2>
<p>Array ordenado: busca O(log n), inserção O(n). Lista ligada: inserção O(1), busca O(n). Árvore binária de busca: os dois O(log n) — o melhor dos dois mundos, se balanceada.</p>
<h2> BST: a regra de ordem</h2>
<pre>Para todo nó:
  todos da subárvore ESQUERDA &lt; nó &lt; direita
Inserção: desce comparando (como busca binária)
Busca:   O(height) — O(log n) se balanceada
Percursos:
  in-order (esq, raiz, dir) → ORDENADO (o truque)
  pre-order (raiz, esq, dir) → serializar/copiar
  post-order (esq, dir, raiz) → deletar/avaliar</pre>
<h2>O caso degenerado</h2>
<p>Inserir 1,2,3,4,5 em ordem → árvore vira lista ligada: busca O(n). Por isso existem árvores AUTOBALANCEADAS:</p>
<ul>
<li><strong>AVL:</strong> balanceamento rigoroso (fatores de altura -1/0/+1, rotações)</li>
<li><strong>Red-Black:</strong> balanceamento frouxo, garantias O(log n) com menos rotações (é a base de TreeMap/Map ordenado)</li>
<li><strong>B-tree/B+tree:</strong> para DISCO — bancos de dados (nós com múltiplas chaves, altura mínima)</li>
</ul>
<h2>Operações canônicas</h2>
<pre>sucessor: menor da subárvore direita (min do dir)
remoção:  3 casos — folha (some), 1 filho (substitui),
          2 filhos (troca com sucessor, remove
          recursivamente no filho que sobrou)
validação BST: min/max por subtree (não só vizinhos!)</pre>
<h2>Aplicações reais</h2>
<ul>
<li>Índices de banco (B+tree)</li>
<li>FileSystem (diretórios = árvores)</li>
<li>Expressões: árvore sintática (AST) de compiladores</li>
<li>DOM: árvore de elementos do navegador</li>
<li>XML/JSON: árvores de documentos</li>
</ul>
<div class="tip">💡 Implemente insert + search + in-order + delete (os 3 casos) do zero. Depois visualize no visor de árvores online. Quem desenha a rotação AVL uma vez nunca mais esquece.</div>`
    },
    {
      id: 'ed-5', title: 'Heaps e filas de prioridade', minutes: 28, level: 'intermediário',
      content: `
<h2>Heap: a árvore dentro do array</h2>
<pre>Min-heap: pai ≤ filhos (max-heap: invertido)
Representação: array!
  pai(i) = (i-1)/2 | filhos: 2i+1, 2i+2
Invariante mantido por:
  sift-up (insert): sobe trocando com pai
  sift-down (extract-min): desce com o menor filho

insert:        O(log n)
extract-min:   O(log n)
build-heap de n itens: O(n) (não O(n log n)!)</pre>
<h2>Heap sort</h2>
<pre>1. Build heap (O(n))
2. Repita: extract-min do max-heap no fim
   → ordenado em O(n log n), in-place</pre>
<h2>Fila de prioridade</h2>
<p>Heap É a implementação canônica de priority queue: o elemento prioritário sai primeiro independente da chegada. Uso:</p>
<ul>
<li><strong>Dijkstra:</strong> "qual o nó mais próximo ainda não visitado?" → heap</li>
<li><strong>Agendadores:</strong> tarefas por prazo/prioridade</li>
<li><strong>Top-K:</strong> heap de tamanho K varre n em O(n log k) — "os 10 vídeos mais vistos"</li>
<li><strong>Mediana streaming:</strong> 2 heaps (max dos menores + min dos maiores)</li>
<li><strong>Merge k listas ordenadas:</strong> heap com k topos</li>
</ul>
<h2>O truque do Top-K</h2>
<pre>Para "K maiores de n":
  heap de tamanho K (min-heap)
  para cada item: se &gt; topo → substitui
  fim: heap tem os K maiores
  O(n log k) em vez de O(n log n) de ordenar tudo</pre>
<h2>Heapsort × QuickSort × MergeSort</h2>
<pre>Quick:  O(n log n) médio, inplace, PRÁTICO (padrão)
Merge:  O(n log n) garantido, estável, O(n) extra
Heap:   O(n log n) garantido, inplace, cache-poor
→ na prática: quicksort com pivô aleatório (ou
  introsort: quick que vira heapsort no pior caso)</pre>
<div class="tip">💡 Implemente min-heap do zero (sift-up/sift-down) e resolva "K-th largest element" com ele — é o uso que mais aparece em entrevista técnica.</div>`
    },
    {
      id: 'ed-6', title: 'Hash tables: O(1) quando dá certo', minutes: 28, level: 'intermediário',
      content: `
<h2>A ideia: função que vira endereço</h2>
<pre>hash(chave) → índice do bucket
chave "ana" → h("ana") = 7 → arr[7]

insert/get/delete: O(1) MÉDIO
pior caso: O(n) (tudo colide no mesmo bucket)</pre>
<h2>Colisões: os dois métodos</h2>
<ul>
<li><strong>Encadeamento:</strong> cada bucket é uma lista (ou árvore — Java 8+) de itens com hash igual. Simples, lida com carga alta.</li>
<li><strong>Endereçamento aberto:</strong> ao colidir, busca o próximo slot livre (linear probing — cuidado com clustering; quadratic/double hashing distribui melhor).</li>
</ul>
<h2>Load factor e rehash</h2>
<pre>carga = itens / buckets
acima de ~0.75 → REHASH: aloca 2x buckets,
  recentraliza tudo (O(n) amortizado por insert)
→ é o que faz "O(1) médio" ser real</pre>
<h2>Funções de hash boas</h2>
<pre>Propriedades: determinística, distribui uniformemente,
  efeito avalanche (1 bit muda → hash muda muito)
Python: dict é hash table ( insertion-ordered desde 3.7)
Java:   HashMap (encadeamento + árbol... + árvore no pior caso)
JS:     Map/Object otimizados pelo engine
Strings: escolha crítica — hash ruim de
  string mata performance (ex: hash de string por
  comprimento = desastre)</pre>
<h2>Usos que você já viu</h2>
<ul>
<li>Deduplicação: "já vi esse id?" → Set O(1)</li>
<li>Cache/memoização: resultado por chave</li>
<li>Índice de banco (hash index para igualdade)</li>
<li>Contagem de frequência: letra mais comum, word count</li>
<li>Detecção de anagramas: hash ordenado das letras</li>
<li>Implementação de internamento de strings em compiladores</li>
</ul>
<h2>Quando NÃO usar</h2>
<p>Precisa de ordenação? (use árvore). Precisa de range query? (árvore/B-tree). Memória contada e chaves pequenas? (array direto se o espaço de chaves é pequeno — ex: contagem de letras com array[26]).</p>
<div class="tip">💡 Desafio clássico: "dois números que somam target" — hash de complementos resolve em O(n) onde brute force é O(n²). Implemente e sinta o salto de complexidade.</div>`
    },
    {
      id: 'ed-7', title: 'Grafos: BFS, DFS e os caminhos', minutes: 34, level: 'avançado',
      videoSearch: 'graph bfs dfs dijkstra algorithms',
      content: `
<h2>Representação</h2>
<pre>Lista de adjacência: adj[u] = [vizinhos] (padrão, esparso)
Matriz: adj[u][v] = peso (denso, O(V²) memória)
Dirigido × não dirigido, ponderado × não, ciclos</pre>
<h2>BFS: a onda (fila)</h2>
<pre>Visita por camadas: vizinhos, depois vizinhos dos vizinhos
FINDO: caminho mais CURTO em grafos não ponderados
Fila + visitados set
O(V + E)</pre>
<h2>DFS: a imersão (pilha/recursão)</h2>
<pre>Desce até o fundo, volta, desce outro caminho
Uso: detecção de ciclo, ordenação topológica,
  componentes conexas, labirintos, flood fill
O(V + E)</pre>
<h2>Dijkstra: caminho mínimo ponderado</h2>
<pre>Prioridade: nó mais próximo ainda não visitado (heap)
Distâncias: relaxamento — d[v] = min(d[v], d[u]+w(u,v))
O((V+E) log V) com heap
⚠ NÃO funciona com pesos negativos (Bellman-Ford: O(VE))</pre>
<h2>Problemas canônicos (resolva todos)</h2>
<ol>
<li>Number of islands (grid = grafo, flood fill)</li>
<li>Cheapest flights within K stops (BFS por camadas)</li>
<li>Course schedule (ciclo em grafo direcionado — topological sort)</li>
<li>Redundant connection (ciclo — union-find)</li>
<li>Word ladder (BFS em grafo de palavras)</li>
<li>Network delay time (Dijkstra clássico)</li>
</ol>
<h2>Union-Find (Disjoint Set)</h2>
<pre>union(x,y)/find(x): "estão na mesma componente?"
com path compression + union by rank: O(α(n)) ≈ O(1)
Uso: Kruskal (MST), detecção de ciclo não direcionado</pre>
<div class="tip">💡 Grafos é o tema que mais separa júnior de sênior em entrevista. Domine BFS/DFS profundamente (grid, level-order, backtracking) antes de partir para Dijkstra/A*.</div>`
    },
    {
      id: 'ed-8', title: 'Ordenação avançada e o projeto final', minutes: 32, level: 'avançado',
      content: `
<h2>Ordenações que importam</h2>
<pre>BUBBLE/SELECTION/INSERTION: O(n²) — ensino, listas
  pequenas (insertion é O(n) em quase-ordenada!)
MERGE SORT: O(n log n) estável, divide p/ conquistar,
  O(n) extra — base de ordenação externa (disco)
QUICK SORT: O(n log n) médio, in-place, o mais usado
  → pivô aleatório/mitad-evita pior caso O(n²)
  → introsort: quick + fallback heap + insertion
COUNTING/RADIX/BUCKET: O(n) com hipóteses sobre
  os dados (notas 0-100; strings por dígito)</pre>
<h2>Estabilidade</h2>
<p>Estável = empates mantêm ordem relativa de entrada. Importa em ordenação por critérios múltiplos (ordena por nome DEPOIS por data — estável preserva o por nome).</p>
<h2>Teorema do limite inferior</h2>
<p>Qualquer ordenação por comparação é Ω(n log n). O(n) só com hipóteses (counting/radix). → a decisão de algoritmo é decisão de HIPÓTESE sobre os dados.</p>
<h2>PROJETO FINAL do semestre</h2>
<pre>Construa UMA biblioteca com:
  1. array dinâmico (com testes)
  2. lista ligada + pilha + fila circular
  3. BST com insert/search/delete/in-order
  4. min-heap + priority queue (top-K)
  5. hash table (encadeamento + load factor)
  6. grafo: BFS, DFS, Dijkstra, union-find
  7. merge sort + quick sort + benchmarks
Requisitos: testes unitários por estrutura,
  análise de complexidade documentada,
  benchmark array vs lista vs BST para o MESMO
  workload (n=10k, 100k, 1M)</pre>
<h2>O que esse projeto prova</h2>
<ul>
<li>Você entende memória (contíguo × ponteiros)</li>
<li>Você calcula antes de codar (complexidade)</li>
<li>Você mede (benchmark, não achismo)</li>
<li>Você testa (cada estrutura tem casos-limite)</li>
</ul>
<div class="tip">💡 Formatura: o benchmark do projeto final é o documento mais honesto do seu portfólio de fundamentos — números reais de array vs BST vs hash no mesmo workload. Isso é o que engenheiro sênior apresenta.</div>`
    }
  ]
},
{
  id: 'sistemas-operacionais',
  name: 'Sistemas Operacionais — Semestre',
  icon: '🖥',
  tag: '6 aulas · 5 meses',
  category: 'Faculdade',
  duration: '240 dias',
  desc: 'O software que faz o hardware possível: processos, memória, concorrência, filesystem e virtualização — a matéria-prima de todo system engineer.',
  lessons: [
    {
      id: 'so-1', title: 'O que é um SO e como ele esconde o hardware', minutes: 26, level: 'básico',
      videoSearch: 'operating systems course kernel',
      content: `
<h2>A mentira confortável</h2>
<p>Seu app acha que tem CPU própria, RAM infinita e disco exclusivo. Mentira: o SO multiplexa TUDO. Kernel = o programa que conta essas mentiras; syscalls = o contrato entre app e kernel.</p>
<h2>Responsabilidades do kernel</h2>
<pre>1. ABSTRAÇÃO: processo (fake CPU), arquivo (fake disco),
   socket (fake rede), memória virtual (fake RAM)
2. GERENCIAMENTO: quem roda quando, quanto de quê
3. ISOLAMENTO E PROTEÇÃO: um app não lê a RAM do outro
   (modo kernel × user mode — o hardware ajuda: anéis,
   page tables, privileged instructions)
4. API: syscalls (open, read, write, fork, mmap...)</pre>
<h2>Arquiteturas</h2>
<ul>
<li><strong>Monolítico:</strong> tudo no kernel (Linux clássico)</li>
<li><strong>Microkernel:</strong> mínimo no kernel, serviços em user space (Minix, QNX — embarcados)</li>
<li><strong>Híbrido:</strong> NT (Windows), XNU (macOS)</li>
<li><strong>Exokernel/Unikernel:</strong> lib SoS — research e cloud</li>
</ul>
<h2>Boot: do power ao prompt</h2>
<pre>Firmware/UEFI → bootloader (GRUB) → kernel carrega
→ init processes (systemd/PID 1) → serviços → login</pre>
<h2>Modo kernel × user</h2>
<p>Código de app roda restrito (user mode); tudo que toca hardware pede ao kernel (syscall/interrupt). Troca de contexto user→kernel custa milhares de ciclos — por isso I/O é caro e batching existe.</p>
<div class="tip">💡 Prática: rode strace ls (Linux) ou Process Monitor (Windows) e veja as syscalls/chamadas que um comando "simples" faz. Centenas. O SO está sempre trabalhando por você.</div>`
    },
    {
      id: 'so-2', title: 'Processos, threads e o ciclo de vida', minutes: 28, level: 'básico',
      content: `
<h2>Processo = programa em execução</h2>
<pre>Identidade: PID
Recursos: espaço de endereço (memória virtual),
  table de arquivos abertos, credenciais, signal handlers
Estado: new → ready → running → waiting → terminated
PCB (process control block): o " RG " do processo —
  tudo que o kernel guarda (estado, registradores, stack)</pre>
<h2>Context switch</h2>
<p>O SO salva o estado de um processo e restaura o de outro. Custo puro (não faz trabalho útil) — milhões por segundo, mas cada um custa µs. Por isso: menos trocas, mais tempo útil por execução.</p>
<h2>Threads: o processo divide</h2>
<pre>Thread = fluxo de execução DENTRO de processo
  Compartilha: memória, arquivos, credenciais
  Privado: stack, registradores, program counter
  → comunicação barata (memória comum),
    MAS concorrência exige sincronização (so-3)
Modelos: 1:1 (Linux/Windows), N:1 e M:N (linguagens
  com green threads — Go goroutines, JVM)</pre>
<h2>Fork/exec (Unix) e criação</h2>
<pre>fork: copia o processo (child = clone)
exec: substitui a imagem pelo novo programa
  → o padrão Unix: fork + exec = criar programa
Windows: CreateProcess (atômico)</pre>
<h2>Zumbi e órfão</h2>
<ul>
<li><strong>Zumbi:</strong> terminou mas o pai não coletou (wait) — entry morta na tabela</li>
<li><strong>Órfão:</strong> pai morreu → init/1 adota e cuida</li>
</ul>
<div class="tip">💡 Prática: escreva um programa que faz fork 3 vezes e observe a árvore (pstree no Linux). Depois mate o pai e veja os órfãos serem adotados. Conceito que vira instinto.</div>`
    },
    {
      id: 'so-3', title: 'Concorrência: locks, deadlock e o gato de Schrödinger', minutes: 32, level: 'intermediário',
      videoSearch: 'deadlock semaphore mutex operating system',
      content: `
<h2>O problema: interleave não determinístico</h2>
<pre>dois threads incrementam contador compartilhado:
  read 5 → (interleaving) → read 5 → write 6 → write 6
  resultado esperado 7, obtido 6 — lost update
→ acesso concorrente a estado compartilhado SEM
  sincronização = bug não-determinístico (o pior)</pre>
<h2>Primitivas</h2>
<pre>MUTEX (lock): só 1 entra na região crítica
  acquire/release — exclusão mútua
SEMÁFORO: N slots (counting semaphore)
  → limitar concorrência (pool de conexões)
MONITOR: lock + condition variables (wait/signal)
  — Java synchronized, Go channels, Rust ownership
ATÔMICOS: operações indivisíveis no hardware
  (CAS — compare-and-swap; base de locks otimistas)</pre>
<h2>Deadlock: o beco sem saída</h2>
<pre>4 condições simultâneas (Coffman):
  1. exclusão mútua
  2. hold-and-wait (segura e espera)
  3. no preemption (não tira à força)
  4. circular wait (A espera B, B espera A)
Quebrar UMA = deadlock impossível
Prevenção prática: ordem global de locks,
  timeout em acquire, try-lock com backoff</pre>
<h2>Livelock e starvation</h2>
<ul>
<li><strong>Livelock:</strong> se movem sem progresso (cedem um ao outro infinitamente)</li>
<li><strong>Starvation:</strong> prioridade alta sempre come o CPU; o de baixo passa fome → aging (prioridade sobe com o tempo)</li>
</ul>
<h2>Race conditions na prática</h2>
<p>Bancos usam transações ACID; sistemas distribuídos usam idempotência; apps usam filas (single consumer). Regra: se compartilha, sincronize — ou não compartilhe (imutabilidade, message passing: "não communique compartilhando memória; compartilhe memória comunicando" — Go).</p>
<div class="tip">💡 Exercício: escreva o clássico producer-consumer com buffer limitado (semaphore) e depois provoque deadlock trocando a ordem de dois locks. Quem já travou de verdade nunca mais trava por ignorância.</div>`
    },
    {
      id: 'so-4', title: 'Memória virtual: paging e a RAM infinita fake', minutes: 30, level: 'intermediário',
      videoSearch: 'virtual memory paging MMU TLB',
      content: `
<h2>O problema</h2>
<p>RAM física é limitada e fragmentada; cada processo acha que tem o endereço 0 até o topo. Memória virtual = cada processo tem seu espaço ENDEREÇÁVEL PRIVADO; o SO + MMU traduzem para físico.</p>
<h2>Paging</h2>
<pre>Espaço virtual dividido em PÁGINAS (4 KB típico)
  → frames na RAM física
Page table: mapa virtual → frame (+ bits: válido,
  dirty, accessed, proteções r/w/x)
TLB: cache das traduções (senão cada acesso = 2 reads)
Tradução: endereço virtual → (page number, offset)
  → frame number + offset = endereço físico</pre>
<h2>Page fault: a mágica preguiçosa</h2>
<pre>Acesso a página não residente → trap (page fault)
  → SO decide: aloca frame, lê do disco/swap,
    atualiza page table, retoma a instrução
→ DEMANDING PAGING: memória só materializada
  quando usada (RAM "infinita" por overcommit)</pre>
<h2>Locality: por que paging funciona</h2>
<p>Programas referenciam localmente (loop repete as mesmas páginas; sequenciais tocam vizinhas). Working set = páginas ativas recentes. Se working set &lt; RAM disponível: performance boa. Se não: THRASHING.</p>
<h2>Thrashing</h2>
<pre>Sistema passa mais tempo trocando páginas que
 executando (CPU utilization despenca)
→ causa: overcommit agressivo + muitos processos
→ cura: window size do working set, SUSPEND
  (trazer de volta o que não roda), swap para SSD</pre>
<h2>Segmentação + proteção</h2>
<p>Bits de validade/proteção por página: stack não-executável (segurança), copy-on-write (fork não copia de verdade até escrever — o truque do fork barato), mmap (arquivo vira memória).</p>
<div class="tip">💡 Prática: rode um programa que aloca 10GB no Linux (overcommit permite!) e observe o RSS crescer só quando escreve. Memória virtual é a ilusão mais bem executada da computação.</div>`
    },
    {
      id: 'so-5', title: 'Filesystem e I/O: tudo é arquivo (quase)', minutes: 26, level: 'intermediário',
      content: `
<h2>Tudo é arquivo... quase</h2>
<p>Unix unifica: arquivos, sockets, pipes, dispositivos (/dev) — tudo via open/read/write/close. A VFS (virtual filesystem switch) esconde a diferença entre ext4, NTFS, NFS.</p>
<h2>Estrutura de um filesystem</h2>
<pre>Inode: metadados (permissões, tamanho, timestamps,
  ponteiros de blocos) — NÃO o nome
Diretório: tabela nome → número do inode
Blocos: dados (4 KB típico); indirect/double-indirect
  pointers para arquivos grandes
Journaling (ext4/NTFS): log de intenções — crash
  recovery sem corrupção (replay do journal)</pre>
<h2>I/O: os caminhos</h2>
<pre>1. read/write via syscall: cópia kernel→user (cara)
2. Buffered I/O: page cache do SO (write-back:
   rápido, mas dados em risco até flush)
3. O_DIRECT: bypass do cache (bancos fazem isso —
   consistência própria)
4. mmap: arquivo mapeado como memória (acesso
   por ponteiro; SO decide quando paginar)
5. sendfile/splice: kernel→kernel sem cópia user</pre>
<h2>fsync: a verdade dura</h2>
<p>write() não garante disco — só page cache. fsync() força flush (custa ms). Bancos: WAL + fsync antes de confirmar transação. Sem fsync, "gravado" é mentira em queda de energia.</p>
<h2>Armazenamento físico</h2>
<pre>HDD: seek mecânico (~ms) — ordenação de I/O importa
SSD: sem seek, mas PAGES (leitura 4KB, escrita de
  blocos maiores) + wear leveling
NVMe: paralelismo real (dezenas de filas)
→ alignment e batch continuam importando</pre>
<div class="tip">💡 Prática: compare time de write com/sem fsync num script. Entenda por que banco lento geralmente é fsync em disco ruim, não CPU.</div>`
    },
    {
      id: 'so-6', title: 'Virtualização: VMs, containers e o cloud', minutes: 28, level: 'avançado',
      content: `
<h2>Virtualização total</h2>
<pre>VM: hardware virtualizado (hypervisor) roda SOs
  guests completos — isolamento forte, custo alto
  (cada VM: kernel próprio + GB de RAM)
Hardware assist: Intel VT-x/AMD-V — o CPU executa guest code nativo com traps seletivos
  (o hypervisor só intercepta operações sensíveis)</pre>
<h2>Containers: a virtualização leve</h2>
<pre>Container = processo isolado pelo MESMO kernel:
  namespaces: o que o processo VÊ (PID, net, mount,
    UTS, IPC, user) — isolamento de visão
  cgroups: quanto o processo CONSUME (CPU, mem, IO)
    — limites e accounting
  (rootfs, capabilities, seccomp: superfície menor)
→ sobe em ms, MB de overhead, dezenas por host
→ NÃO é isolamento de kernel (VM é)</pre>
<h2>Docker/Kubernetes sobre os conceitos</h2>
<p>Image = rootfs + camadas; container = image + namespaces + cgroups. K8s = orquestrador: sched, restart, scaling, service discovery, rolling update. O curso de DevOps da Academy cobre a prática; aqui, a teoria que faz o kubectl ter sentido.</p>
<h2>Quando quê</h2>
<pre>VM: SO diferente, isolamento forte, multi-tenant
  hostil, kernel diferente
Container: mesmo kernel, escala, microservices, CI
Serverless: função + container efêmero (FaaS)</pre>
<h2>Paravirtualização e o futuro</h2>
<ul>
<li>gVisor/Kata: containers com kernel próprio (segurança de VM, velocidade de container)</li>
<li>Unikernels: app + SO mínimo compilados juntos</li>
<li>microVMs (Firecracker): o modelo AWS Lambda</li>
</ul>
<div class="tip">💡 Fecho do semestre: você entende o que o "cloud" realmente é — hardware virtualizado, SO em cima, container em cima do SO. Cada camada abstrai a de baixo; engenheiro sabe descer e subir.</div>`
    }
  ]
},
{
  id: 'engenharia-software',
  name: 'Engenharia de Software — Semestre',
  icon: '🏗',
  tag: '6 aulas · 4 meses',
  category: 'Faculdade',
  duration: '240 dias',
  desc: 'Construir software que sobrevive: requisitos, arquitetura, testes, CI/CD, métricas e o enfrentamento do legado.',
  lessons: [
    {
      id: 'esw-1', title: 'Requisitos: o problema antes da solução', minutes: 26, level: 'básico',
      videoSearch: 'software engineering requirements elicitation',
      content: `
<h2>O erro que custa 100x</h2>
<p>Bug de requirements custa 100x mais caro corrigido no produção do que na concepção (o clássico de Boehm). A maioria dos projetos não morre por código ruim — morre por construir a coisa errada.</p>
<h2>Tipos de requisito</h2>
<pre>FUNCIONAIS: o que o sistema FAZ
  "Como usuário, quero redefinir minha senha
   por e-mail" (user story)
  critérios de aceitação: Dado X, quando Y, então Z
NÃO FUNCIONAIS: COMO o sistema se comporta
  performance (p95 &lt; 300ms), segurança (LGPD),
  disponibilidade (99,9%), escalabilidade, usabilidade,
  manutenibilidade
→ NFRs são os que quebram sistemas na vida real</pre>
<h2>Elicitação: extrair o verdade</h2>
<ul>
<li>Entrevistas com stakeholders (pergunte "por quê" 5 vezes)</li>
<li>Observação shadows (o que as pessoas FAZEM ≠ o que dizem)</li>
<li>Protótipos (baratos: papel; caros: clicável) — descobrir erro cedo</li>
<li>Análise de concorrentes e documentação existente</li>
</ul>
<h2>User story + critérios</h2>
<pre>Como [persona], quero [ação], para [benefício]
ACEITAÇÃO:
  Dado: usuário logado com e-mail verificado
  Quando: solicita redefinição
  Então: recebe link válido por 15 min (1 clique)
  E: token de uso único; senha nova ≥ 8 chars</pre>
<h2>Escopo: o "não" mais importante</h2>
<p>Todo escopo tem fronteira. Escreva OUT OF SCOPE com a mesma energia do in scope — é o contrato que evita o "mas eu achei que..."</p>
<h2>Histórias de usuário ≠ especificação</h2>
<p>Story é convite para conversa (Ron Jeffries: card, conversation, confirmation). A confirmação são os critérios de aceitação — sem eles, a story é achismo documentado.</p>
<div class="tip">💡 Exercício: pegue um app que você usa e escreva 5 user stories com critérios de aceitação + 3 NFRs mensuráveis. Fazer isso de produto real é o treinamento de BA/PM.</div>`
    },
    {
      id: 'esw-2', title: 'Arquitetura: decisões que ecoam', minutes: 30, level: 'intermediário',
      videoSearch: 'software architecture patterns monolith microservices',
      content: `
<h2>O que é arquitetura</h2>
<p>Shaw: "a única coisa que vale um longo prazo são as decisões difíceis de reverter". Arquitetura = aquelas decisões: monolito × microservices, SQL × NoSQL, sync × async, stateful × stateless. Cada uma tem trade-off — não existe "melhor", existe "adequado AGORA".</p>
<h2>Estilos principais</h2>
<pre>MONOLITO: um deploy, comunicação in-process
  → simples, rápido, testável; escala por instância
  → comece AQUI (modular monolith!)
CAMADAS: presentation → business → data
  (separação de responsabilidades)
MICROSERVICES: serviços independentes por domínio
  → escala/deploy independentes; custo: rede,
  consistência eventual, observabilidade obrigatória
EVENT-DRIVEN: serviços reagem a eventos (filas)
  → desacoplamento, resiliência; maior complexidade de depuração
SERVERLESS/FaaS: granularidade de função</pre>
<h2>Padrões que valem nome</h2>
<ul>
<li><strong>Repository:</strong> abstrai persistência (troca banco sem tocar domínio)</li>
<li><strong>Dependency Injection:</strong> dependências injetadas, não construídas (testabilidade)</li>
<li><strong>Adapter/Facade:</strong> isola sistemas externos</li>
<li><strong>Circuit Breaker:</strong> falha rápido em dependência caída</li>
<li><strong>Saga:</strong> transação distribuída com compensação</li>
<li><strong>CQRS/Event Sourcing:</strong> leitura × escrita separadas (escala avançada)</li>
</ul>
<h2>Acoplamento × Coesão</h2>
<p>Meta: alta coesão (módulo faz UMA coisa bem), baixo acoplamento (módulos se conhecem pouco entre si). Sinal de saúde: mudar uma feature toca um módulo, não cinco.</p>
<h2>Documentação de arquitetura</h2>
<pre>ADR (Architecture Decision Records):
  contexto → decisão → consequências (aceitas/rejeitadas)
  1 página por decisão; git versionado
C4 model: contexto → contêineres → componentes → código
  (4 níveis de zoom — o padrão de mercado)</pre>
<div class="tip">💡 Regra prática: monolito modular até a dor justificar (equipe, escala, deploy). Microservices prematuro é o "resume generation" mais comum de 2015-2025 — e o post-mortem mais comum de 2026.</div>`
    },
    {
      id: 'esw-3', title: 'Testes: a pirâmide e a confiança', minutes: 28, level: 'intermediário',
      videoSearch: 'testing pyramid unit integration e2e',
      content: `
<h2>A pirâmide</h2>
<pre>      E2E (poucos): fluxo completo real — lento, frágil
    Integration (alguns): módulos juntos, banco real
  Unit (muitos): função/classe isolada — rápido, barato
→ inverta: equipe com medo de deploy tem pirâmide
  de sorvete (muitos E2E, poucos unit)</pre>
<h2>Teste bom: FIRST</h2>
<pre>F   Fast (ms — pirâmide só funciona com isso)
I   Isolated (sem rede/disco real; mocks/fakes)
R   Repeatable (mesmo resultado sempre; sem "funciona
      na minha máquina" — dados determinísticos, clock fake)
S   Self-validating (assert automático, não "olha aí")
T   Timely (escrito junto, não "depois" — depois nunca)</pre>
<h2>Tipos que confundem</h2>
<ul>
<li>Unit × Integration: unit testa UMA unidade isolada; integration testa a junção (repo × banco real via Testcontainers)</li>
<li>Contract testing (Pact): contrato entre serviço A e B sem subir os dois</li>
<li>Snapshot/golden: saída comparada com referência (components, APIs estáveis)</li>
<li>Property-based (quickcheck): invariantes em 100 inputs aleatórios (serialization round-trip, sorting ordena sempre)</li>
</ul>
<h2>O que testar primeiro</h2>
<ol>
<li>Código de negócio crítico (dinheiro, permissão, cálculo)</li>
<li>Casos-limite (zero, negativo, vazio, null, gigante, unicode)</li>
<li>Bugs corrigidos (teste de regressão: o bug não volta)</li>
</ol>
<h2>Cobertura: métrica ruim, sinal bom</h2>
<p>100% de cobertura não garante qualidade (assert fraco). 60% em código crítico é melhor que 95% em boilerplate. Use coverage para achar código NÃO testado, não para bater meta.</p>
<h2>TDD (o ciclo)</h2>
<p>Red (falha) → Green (passa) → Refactor (limpa). TDD de verdade é design tool: quem não consegue testar tem classe acoplada. Não é burocracia — é design guiado por teste.</p>
<div class="tip">💡 Exercício: pegue uma função sua com 3 branches e escreva os testes ANTES de tocar no código (TDD real). Depois provoque um refactor e veja a rede de segurança trabalhar.</div>`
    },
    {
      id: 'esw-4', title: 'CI/CD e DevOps: o pipeline que confia', minutes: 26, level: 'intermediário',
      content: `
<h2>CI: integrar todo dia (ou mais)</h2>
<pre>Push → build → testes → análise estática → artefato
  → feedback em MINUTOS (não em dias)
Princípios:
  - suite rápida primeiro (unit; integration depois)
  - build quebrado = bloqueia TUDO (rowboat...
    → reparo é prioridade zero)
  - trunk-based: merge pequeno e frequente
    (feature branch longa = merge hell)</pre>
<h2>CD: entrega e deploy</h2>
<pre>CONTINUOUS DELIVERY: todo merge vira release
  pronto (deploy com 1 clique — aprovação humana)
CONTINUOUS DEPLOY: todo merge DEPLOYA sozinho
  (exige: testes fortes + feature flags + monitoramento)
Estratégia de deploy:
  Rolling: substitui aos poucos (zero-downtime)
  Blue-green: dois ambientes, troca o tráfego
  Canary: 5% primeiro, observa métricas, expande</pre>
<h2>Feature flags</h2>
<p>Deploy ≠ release: código atrás de flag chega em produção desligado; liga por usuário/percentual; desliga sem rollback de código. Kill switch de incidente + A/B test nativo.</p>
<h2>Pipeline como código</h2>
<pre>GitHub Actions/GitLab CI/Jenkins file:
  versionado no repo (mesma revisão do código)
  stages: lint → test → build → scan → deploy
  caches (deps), artifacts, environments
  secrets no vault (nunca no yaml)</pre>
<h2>Observabilidade: o pipeline continua depois</h2>
<ul>
<li>Logs estruturados (JSON + trace id)</li>
<li>Métricas RED (rate, errors, duration) por serviço</li>
<li>DORA metrics: deploy frequency, lead time, MTTR, change failure rate — as 4 que medem a saúde DEVOPS de verdade</li>
<li>Alertas por SLO (não por CPU): alerta quando usuário sente, não quando disco está 80%</li>
</ul>
<div class="tip">💡 Meta DORA de elite: deploy diário+ com MTTR &lt; 1h e change failure &lt; 15%. Se sua equipe tem medo de deploy, o problema é pipeline + testes + flags — nessa ordem.</div>`
    },
    {
      id: 'esw-5', title: 'Estimativa, ágil e métricas de time', minutes: 24, level: 'avançado',
      content: `
<h2>Por que estimativa falha</h2>
<p>Humanos subestimam por otimismo + lei de Hofstadter ("tudo leva mais tempo do que parece, mesmo que você já tenha percebido isso") + lei de Parkinson (trabalho expande até preencher o prazo). Solução não é "esforçar mais" — é sistema.</p>
<h2>Métodos que funcionam</h2>
<pre>PLANNING POKER / wideband delphi:
  cada um estima sozinho (sem groupthink) → revela
  divergência → discutem os extremos → re-estimam
  (a DISCUSSÃO é o valor, não o número)
STORY POINTS: esforço relativo (t-shirt: P/M/G/GG)
  — não horas; calibra com a VELOCIDADE do time
VELOCIDADE: média móvel das últimas 3-5 sprints
  → compromisso da sprint = capacidade real,
  nunca a desejar</pre>
<h2>Agile: o que é e o que não é</h2>
<ul>
<li>É: iteração curta, feedback constante, time auto-organizado, adaptação</li>
<li>NÃO é: "sem documentação", "sem prazo", "o PO manda e todos codam", "reunião diária que vira interrogatório"</li>
<li>Scrum/Kanban/Scrumban são frameworks de PROCESSO — cultura ágil sem processo vira bagunça com jargão</li>
</ul>
<h2>Métricas de time (as certas)</h2>
<pre>✅ Velocity (calibração, nunca meta)
✅ Cycle time / lead time (fluxo)
✅ Bugs escapados p/ produção (qualidade)
✅ eNPS / rotatividade (saúde do time)
❌ LOC por dia (code golf não é produtividade)
❌ Horas trabalhadas (presença ≠ entrega)
❌ Story points como meta (infla — Goodhart:
  quando a métrica vira meta, ela deixa de ser métrica)</pre>
<h2>Orçamento vs capacidade</h2>
<p>Contrato fixo + escopo variável = só uma variável cede: qualidade ou prazo. Negocie ESCOPO (MVP primeiro, fases depois) — é a alavanca honesta.</p>
<div class="tip">💡 Exercício: estime 3 tarefas reais em pontos, entregue, e compare com o tempo real. Em 4 sprints seu time tem calibration curve própria — o começo de estimation honesta.</div>`
    },
    {
      id: 'esw-6', title: 'Manutenção, legado e dívida técnica', minutes: 26, level: 'sênior',
      videoSearch: 'legacy code refactoring technical debt',
      content: `
<h2>Onde o dinheiro está</h2>
<p>Estudos do setor: 60-90% do custo de software é MANUTENÇÃO (não código novo). A carreira sênior é majoritariamente: entender código alheio, mudar sem quebrar, e deixar mais limpo do que encontrou.</p>
<h2>Dívida técnica: o modelo</h2>
<pre>Martin Fowler: dívida = empréstimo consciente
  (prazo, juros = retrabalho futuro)
4 quadrantes (estratégico × deliberado/inepto):
  deliberada-prudencial: aceitar prazo, planejar pagamento
  deliberada-imprudente: "depois a gente refatora" (nunca)
  inepta-inconsciente: não sabe que é dívida
  inepta-reckless: pior (caos sem diagnóstico)
→ dívida NÃO é sempre mal: prazo controlado com
  plano de pagamento é ferramenta de negócio</pre>
<h2>Code legacy (Fowler)</h2>
<pre>"Legacy code = código sem testes" (não = código velho)
Três formas de mudança:
  1. juntar e empurrar (refactor pequeno, sempre)
  2. se possível, reescreva (stripes... — cuidado:
     reescrever é risco alto; só com testes/suite)
  3. separar interface e implementação (refactor
     por costura — seam: onde entra o duble/fake)</pre>
<h2>Refatoração segura</h2>
<pre>Regra: refactor muda FORMA, nunca COMPORTAMENTO
  → commits separados: "refatora X" ≠ "muda X"
  → suite de testes (caracterização: testes que
    documentam o comportamento ATUAL antes de mexer)
  → passos pequenos (extract method, rename,
    replace conditional with polymorphism...)
  → cada passo: testes verdes, commit</pre>
<h2>Strangler Fig: matar o monolito antigo</h2>
<pre>Não reescreva do zero (projeto fantasma).
  1. coloque proxy/gateway na frente
  2. extraia UM módulo por vez para serviço novo
  3. roteamento migra gradualmente
  4. legado morre sem big bang (zero downtime)</pre>
<h2>O jeito sênior de medir</h2>
<ul>
<li>Lead time de mudança por área do código (mapa de calor de complexidade)</li>
<li>Churn × bugs (arquivo que muda muito E quebra muito = refatore primeiro)</li>
<li>Onboarding time de gente nova (código confuso custa contratação)</li>
</ul>
<div class="tip">💡 Fecho do semestre: engenheiro de software não é quem escreve mais código — é quem deixa o sistema mais fácil de mudar. O código que VOCÊ não precisa ler nunca é o melhor código do repositório.</div>`
    }
  ]
}
];

/* ============ EXPANSÕES NIVEL SÊNIOR (aplicadas em runtime no app.js) ============ */
const COURSE_EXPANSIONS = {

  java: [
    {
      id: 'jv-7', title: 'Java Intermediário: Collections Framework a fundo', minutes: 24, level: 'intermediário',
      videoSearch: 'java collections framework hashmap internal',
      content: `
<h2>A hierarquia que você precisa visualizar</h2>
<pre>Iterable
 └ Collection
    ├ List (ordenado, duplicado): ArrayList, LinkedList, Vector
    ├ Set (único): HashSet, LinkedHashSet, TreeSet
    └ Queue/Deque: ArrayDeque, PriorityQueue, LinkedList

Map (separado): HashMap, LinkedHashMap, TreeMap, Hashtable</pre>
<h2>ArrayList × LinkedList: a decisão</h2>
<pre>ArrayList: array dinâmico
  get O(1) | add fim O(1) amortizado | add meio O(n)
  cache-friendly (contíguo) → NA PRÁTICA, quase sempre
LinkedList: nós
  get O(n) | add/removal O(1) DADO o nó
  → raramente vence (cache-hostile); use deque</pre>
<h2>HashMap por dentro (entrevista clássica)</h2>
<pre>1. hash(key) → espalha bits (high bits XOR low)
2. índice = (n-1) &amp; hash (capacidade = potência de 2)
3. bucket: lista → vira ÁRVORE (TreeMap-like) com 8+
   colisões (Java 8+: O(log n) no pior caso)
4. load factor 0.75 → resize 2x (rehash tudo)
5. equals/hashCode CONTRATO: igual por equals ⇒ mesmo
   hash (violar = chave "sumida" no map)</pre>
<h2>HashSet = HashMap simplificado</h2>
<p>HashSet usa HashMap interno (value dummy). TreeSet = TreeMap (ordenado, vermelho-preto, O(log n)). LinkedHashSet preserva ordem de inserção.</p>
<h2>Comparator vs Comparable</h2>
<pre>Comparable: a ordem "natural" (compareTo — String, Integer)
Comparator: ordem alternativa (comparing, thenComparing)
  list.sort(Comparator.comparing(Pessoa::getIdade)
    .thenComparing(Pessoa::getNome))
⚠ SortedSet/TreeMap com comparator diferente do equals =
  comportamento "duplicado" (contrato)</pre>
<div class="tip">💡 Prática: implemente sua própria classe como key de HashMap (hashCode por campos) e observe o que acontece se esquecer um campo. O bug é o aprendizado.</div>`
    },
    {
      id: 'jv-8', title: 'Java Intermediário: Generics e Wildcards', minutes: 22, level: 'intermediário',
      content: `
<h2>Por que generics</h2>
<pre>Antes: List l = new ArrayList(); l.add("x"); Integer i = (Integer) l.get(0); // ClassCastException em runtime
Depois: List&lt;String&gt; l = new ArrayList&lt;&gt;(); // erro em COMPILE time
→ type safety sem custo runtime (TYPE ERASURE: generics
  somem no bytecode — List&lt;String&gt; e List&lt;Integer&gt; são
  a mesma classe em runtime!)</pre>
<h2>PECS: Producer Extends, Consumer Super</h2>
<pre>List&lt;? extends Number&gt;: PRODUTOR de Number (você LÊ)
  - só leitura; não adiciona (exceto null)
  - List&lt;Integer&gt; É List&lt;? extends Number&gt;
List&lt;? super Integer&gt;: CONSUMIDOR de Integer (você ESCREVE)
  - adiciona Integer (e subtipos); lê como Object
Collections.copy(List&lt;? super T&gt; dst, List&lt;? extends T&gt; src)
  → o método canônico que usa os dois</pre>
<h2>Wildcards vs tipos paramétricos</h2>
<pre>List&lt;Object&gt; NÃO é List&lt;String&gt; (invariante!)
List&lt;?&gt; = "lista de qualquer coisa" (só leitura útil)
Regra prática:
  entrada (você consome) → ? super
  saída (v você produz) → ? extends
  nem um nem outro → T fixo</pre>
<h2>Generics em classes e métodos</h2>
<pre>class Box&lt;T&gt; { private T item; public T get() {...} }
&lt;T extends Comparable&lt;T&gt;&gt; T max(List&lt;T&gt; list) {
  // bounded type parameter: T compara consigo mesmo
}
Type erasure na prática: Box&lt;String&gt; e Box&lt;Integer&gt;
  → mesma classe; cast não verificado (warning)</pre>
<h2>Limitações conhecidas</h2>
<ul>
<li>new T() e new T[ ] proibidos (erasure não sabe o tipo)</li>
<li>instanceof List&lt;String&gt; proibido (só List&lt;?&gt;)</li>
<li>List&lt;int&gt; impossível → List&lt;Integer&gt; (autoboxing cobra)</li>
</ul>
<div class="tip">💡 Exercício: escreva um método merge ordenado usando apenas wildcards (Collections.copy + sorted) — o exercício que fixa PECS para sempre.</div>`
    },
    {
      id: 'jv-9', title: 'Java Intermediário: Exceções e design robusto', minutes: 20, level: 'intermediário',
      content: `
<h2>A hierarquia</h2>
<pre>Throwable
 ├ Error (não capture: OutOfMemory, StackOverflow)
 └ Exception
    ├ RuntimeException (unchecked: NPE, IllegalArgument,
    │   ClassCast, IndexOutOfBounds — bugs de lógica)
    └ IOException, SQLException... (checked: o compilador
       OBRIGA try/catch ou throws — contrato explícito)</pre>
<h2>Checked × Unchecked: a filosofia</h2>
<p>Checked: falha PREVISÍVEL de fora (rede, disco) → force tratamento. Unchecked: bug do programa → conserte o código, não capture. Crítica moderna (Joel On / Effective Java): checked excessiva polui assinaturas; prefira unchecked + documentação.</p>
<h2>Exceções customizadas</h2>
<pre>class SaldoInsuficienteException extends RuntimeException {
  public SaldoInsuficienteException(String msg) { super(msg); }
}
// com contexto rico:
class PedidoInvalidoException extends BusinessException {
  private final String pedidoId;
  private final String motivo;
  // getters — o handler loga/mapeia com contexto
}</pre>
<h2>Try-with-resources e finally</h2>
<pre>try (var sc = new Scanner(...); var w = Files.newWriter(...)) {
  // fecha AUTOMATICAMENTE (AutoCloseable), mesmo com exceção
}
// finally: sempre executa (cleanup) — mas try-with-resources
// substitui 90% dos finally</pre>
<h2>Regras de ouro (Effective Java)</h2>
<ol>
<li>Não capture Exception genérico sem registrar (engole bug)</li>
<li>Não ignore exceção vazia (catch {} vazio = esconder problema)</li>
<li>Exceção é para EXCEÇÃO (fluxo normal ≠try/catch como if)</li>
<li>Preserve a causa: throw new WrappingException("...", e) — stack trace encadeado</li>
<li>Documente o que lança (@throws na javadoc)</li>
</ol>
<div class="tip">💡 Prática: transforme um código com return null "por erro" em exceções customizadas com contexto. Compare a legibilidade do stack trace — esse é o insight.</div>`
    },
    {
      id: 'jv-10', title: 'Java Avançado: Streams e Java funcional', minutes: 28, level: 'avançado',
      videoSearch: 'java streams lambda functional',
      content: `
<h2>Stream: pipeline declarativo</h2>
<pre>resultado = lista.stream()
    .filter(p -&gt; p.ativo())          // intermediária (lazy)
    .map(Pessoa::getNome)             // transforma
    .sorted()                          // ordena
    .collect(Collectors.toList());    // TERMINAL (executa)

Lazy: nada roda até a operação terminal.
Stateless intermediárias: filter/map/flatMap/sorted/distinct</pre>
<h2>Operações coletoras (Collectors)</h2>
<pre>toList / toSet / toMap(Pessoa::getId, Function.identity())
groupingBy(Pessoa::getCidade)         // Map&lt;String, List&gt;
partitioningBy(Pessoa::isMaior)       // Map&lt;Boolean, List&gt;
joining(", ") / counting / summingInt / averagingDouble
maxBy/minBy (comparator)</pre>
<h2>Parallel streams</h2>
<pre>parallelStream(): ForkJoinPool comum, split automático
⚠ Use com critério: datasets grandes, operações
  stateless, source splittable (ArrayList, não LinkedList)
⚠ Ordem/efeito colateral em lambda = race condition
⚠ Em geral: meça (benchmark) — nem sempre vale</pre>
<h2>Method references e lambdas</h2>
<pre>Pessoa::getNome        // método de instância (x -&gt; x.getNome())
Integer::parseInt      // estático
System.out::println    // objeto específico
Lista::new             // construtor
Function&&lt;String, Integer&gt; f = String::length</pre>
<h2>Optional: ausência explícita</h2>
<pre>Optional.ofNullable(x).map(...).orElse(default)
ifPresent / orElseThrow / filter / stream
⚠ Optional NÃO é campo de classe nem parâmetro
  (serialização/contrato) — é tipo de RETORNO</pre>
<h2>Pipelines reais</h2>
<pre>// relatório: vendas por região acima da média
vendas.stream()
  .collect(groupingBy(Venda::getRegiao,
    summingDouble(Venda::getValor)))
  .entrySet().stream()
  .filter(e -&gt; e.getValue() &gt; media)
  .sorted(Map.Entry.&lt;String, Double&gt;comparingByValue().reversed())
  .forEach(e -&gt; System.out.println(e));</pre>
<div class="tip">💡 Regra de legibilidade: pipeline &gt; 4-5 etapas ou com lógica complexa → quebre em métodos nomeados. Stream elegante é stream que se LÊ.</div>`
    },
    {
      id: 'jv-11', title: 'Java Avançado: Concorrência e Threads', minutes: 30, level: 'avançado',
      videoSearch: 'java concurrency threads executors',
      content: `
<h2>O modelo de threads clássico</h2>
<pre>Thread t = new Thread(() -&gt; { /* trabalho */ });
t.start(); t.join();
// mas: criar thread por tarefa é caro (~1MB stack,
// context switch) → POOLS</pre>
<h2>ExecutorService: o jeito certo</h2>
<pre>ExecutorService pool = Executors.newFixedThreadPool(8);
Future&lt;Result&gt; f = pool.submit(() -&gt; tarefaLenta());
Result r = f.get();          // bloqueia até terminar
pool.shutdown();             // SEMPRE (try/finally)

// newCachedThreadPool: sob demanda (explosivo se pico)
// newSingleThreadExecutor: fila serial
// newWorkStealingPool: parallel levels (ForkJoin)</pre>
<h2>Sincronização</h2>
<pre>synchronized (lock) { /* região crítica */ }
synchronized method / static synchronized class lock
ReentrantLock + Condition: tryLock, timeout,
  interrupção — mais flexível que synchronized
volatile: VISIBILIDADE (não atomicidade!)
  — flag de shutdown, double-checked lock
AtomicInteger/AtomicLong: CAS sem lock (lock-free)</pre>
<h2>Race condition clássica</h2>
<pre>contador++ NÃO é atômico (read-modify-write):
  dois threads leem 5, ambos escrevem 6 → perdido
Curas: synchronized, Atomic (incrementAndGet),
  LongAdder (alto conteúdo: sharding interno)</pre>
<h2>Concorrência moderna (Java 8+)</h2>
<pre>CompletableFuture: composição assíncrona
  cf.thenApply(...).thenCompose(...).exceptionally(...)
  allOf/anyOf: paralelismo com agregação
  → base de Spring WebFlux e apps reativos
Fork/Join: divide para conquistar (parallel stream usa)
  RecursiveTask: somar array de 100M em paralelo</pre>
<h2>Deadlock e boas práticas</h2>
<ul>
<li>Ordem global de locks (sempre A antes de B)</li>
<li>Try-lock com timeout como escape</li>
<li>Imutabilidade: objeto sem estado mutável = thread-safe grátis (record, final fields)</li>
<li>ThreadLocal: estado por thread (com cuidado: thread pool reutiliza!)</li>
</ul>
<div class="tip">💡 Exercício: escreva um produtor-consumador com BlockingQueue (LinkedBlockingQueue) — a API já resolve sincronização. Compare com sua versão manual com wait/notify: a diferença é por que bibliotecas existem.</div>`
    },
    {
      id: 'jv-12', title: 'Java Avançado: JVM, memória e garbage collection', minutes: 26, level: 'avançado',
      videoSearch: 'jvm memory model garbage collection gc',
      content: `
<h2>Arquitetura da JVM</h2>
<pre>Código fonte → javac → BYTECODE (.class, portátil)
  → JVM interpreta + JIT compila hot spots p/ nativo
"Write once, run anywhere": a JVM é o "anywhere"
  (HotSpot, OpenJ9, GraalVM — implementações)</pre>
<h2>Memória runtime</h2>
<pre>Heap (compartilhado): objetos — onde vive o new
  ├ Young (Eden + Survivor): alocação rápida,
  │   Minor GC limpa objetos mortos jovens
  └ Old/Tenured: longa duração, Major/Old GC (pausas)
Stack (por thread): frames (locals, referências)
Metaspace: metadados de classes (substituiu PermGen)
PC registers + native method stacks</pre>
<h2>Garbage Collection: as gerações</h2>
<pre>Minor GC: young — frequentes, rápidos (copy: sobreviven...
  → sobreviventes copiam p/ survivor, promoção p/ old)
Major/Old GC: old — pausas longas (mark-sweep-compact)
Coletores:
  G1 (default Java 9+): regions, pausa previsível
  ZGC/Shenandoah: pausa &lt;1ms ( heaps GB-TB, low latency)
  ParallelGC: throughput (batch, sem latência crítica)</pre>
<h2>Referências e leaks</h2>
<pre>Strong (normal) → GC não coleta
Weak (WeakHashMap, caches): coletada se só weak ref
Soft: coletada sob pressão de memória
Phantom: finalização avançada (cleanup externo)
LEAK Java real: map/list estático que cresce para sempre,
  listener não removido, ThreadLocal em pool</pre>
<h2>Ferramentas do diagnóstico</h2>
<ul>
<li>jvisualvm / jcmd / jmap: heap dump + análise (MAT)</li>
<li>jstat: GC counters ao vivo</li>
<li>JFR + JMC: profiling de produção (overhead baixo)</li>
<li>GC logs: -Xlog:gc* — a primeira parada de todo problema de latência</li>
</ul>
<h2>Flags que importam</h2>
<pre>-Xmx4g -Xms4g        // heap fixo (evita resize em prod)
-XX:+UseG1GC -XX:MaxGCPauseMillis=200
-XX:+HeapDumpOnOutOfMemoryError
GraalVM native-image: binário estático (startup ms,
  sem JIT — ideal serverless/microservice)</pre>
<div class="tip">💡 Prática: estoure o heap de propósito (-Xmx64m + loop de alocação), gere o heap dump e abra no MAT. Encontrar o objeto que segura tudo = o momento "eu entendo JVM".</div>`
    },
    {
      id: 'jv-13', title: 'Java Sênior: o ecossistema Spring Boot', minutes: 30, level: 'sênior',
      videoSearch: 'spring boot course backend',
      content: `
<h2>Por que Spring domina enterprise</h2>
<p>Inversão de Controle: você declara O QUE precisa (@Bean, @Component); o container injeta COMO. Dependência vira contrato, não construtor — testabilidade e composição gratuitas.</p>
<h2>Spring Boot: convenção sobre configuração</h2>
<pre>@SpringBootApplication
  = @Configuration + @EnableAutoConfiguration + @ComponentScan
Auto-config: se há PostgreSQL no classpath + url →
  DataSource montado sozinho (starter dependency)
application.yml/properties: configuração externa
  (perfis: application-dev.yml, -prod.yml)
Spring Initializr (start.spring.io): projeto em 30s</pre>
<h2>As camadas</h2>
<pre>Controller (@RestController): HTTP → service
Service (@Service): regra de negócio, @Transactional
Repository (@Repository + JpaRepository): persistência
Entity (@Entity): modelo de domínio
DTO: contrato da API (nunca exponha entidade!)</pre>
<h2>Spring Data JPA</h2>
<pre>interface PedidoRepository extends JpaRepository&lt;Pedido, Long&gt; {
  List&lt;Pedido&gt; findByClienteIdAndStatus(Long id, Status s);
  @Query("select p from Pedido p where total &gt; :min")
  List&lt;Pedido&gt; caros(@Param("min") BigDecimal min);
}
// query methods por NOME + @Query JPQL nativo
// Specifications: queries dinâmicas tipadas</pre>
<h2>Spring Security</h2>
<pre>SecurityFilterChain: rotas públicas × autenticadas
JWT: stateless (token assinado, sem sessão)
OAuth2/OIDC: login social/empresarial
Method security: @PreAuthorize("hasRole('ADMIN')")
BCrypt: hash de senha (nunca MD5/SHA puro)</pre>
<h2>Testes Spring</h2>
<pre>@SpringBootTest: contexto completo (lento)
@WebMvcTest: só controller (mock service)
@DataJpaTest: JPA com H2/Testcontainers
MockMvc: requisições simuladas + assertions
Mockito: @MockBean substitui dependências</pre>
<h2>Ecossistema que você vai encontrar</h2>
<ul>
<li>Spring Cloud: gateway, config server, discovery (microservices)</li>
<li>Spring Batch: jobs ETL</li>
<li>Spring Kafka/Rabbit: mensageria</li>
<li>Spring AI: integração LLM (a onda 2025+)</li>
<li>Quarkus/Micronaut: alternativas cloud-native (startup ms, memória baixa)</li>
</ul>
<div class="tip">💡 Projeto sênior: API de e-commerce com Spring Boot (catálogo, carrinho, pedidos, auth JWT, testes com Testcontainers, Docker, CI) — o case que abre entrevista em banco/fintech.</div>`
    },
    {
      id: 'jv-14', title: 'Java Sênior: linguagem moderna e projeto final', minutes: 28, level: 'sênior',
      content: `
<h2>Java depois de 17: a linguagem que amadureceu</h2>
<pre>Java 8:  lambdas, streams, Optional, new java.time
Java 11: var, HTTP Client, JavaFX removed
Java 14-17: switch expression, records, sealed,
  pattern matching (instanceof → binding)
Java 21 LTS: virtual threads (Loom), sequenced
  collection, record patterns, string templates (preview)</pre>
<h2>Records: classes de dados</h2>
<pre>public record Ponto(int x, int y) {}
// automático: construtor canônico, equals, hashCode,
// toString, acessores x()/y()
record UsuarioDTO(String nome, Email email) {
  public UsuarioDTO {  // compact constructor
    Objects.requireNonNull(nome);  // validação
  }
}
// imutável por padrão → thread-safe → valor puro</pre>
<h2>Sealed classes: hierarquia fechada</h2>
<pre>public sealed interface Forma permits Circulo, Quadrado, Triangulo {}
record Circulo(double raio) implements Forma {}
// compilador conhece TODAS as variantes:
switch (f) { case Circulo c -&gt; ...; case Quadrado q -&gt; ...; }
// exaustividade CHECADA em compile time</pre>
<h2>Pattern matching</h2>
<pre>if (obj instanceof String s &amp;&amp; s.length() &gt; 5) {...}  // binding
switch (obj) {
  case Integer i when i &gt; 100 -&gt; "grande";
  case String s -&gt; "texto: " + s;
  case null -&gt; "nulo";       // null explícito!
  default -&gt; "outro";
}
Record patterns: case Ponto(int x, int y) -&gt; ...</pre>
<h2>Virtual threads (Java 21)</h2>
<pre>Thread.ofVirtual().start(() -&gt; tarefa());
// milhões de threads "leves" (multiplexadas no carrier)
// I/O-bound escala 100x sem reactive programming
// Executors.newVirtualThreadPerTaskExecutor()
→ o fim do "thread por request = limite"</pre>
<h2>PROJETO FINAL SÊNIOR</h2>
<pre>Sistema completo em Java 21 + Spring Boot 3:
  1. Domínio rico: records + sealed (eventos de pedido)
  2. API REST: controller → service → repository
  3. Persistência: JPA + Testcontainers (Postgres real)
  4. Auth: JWT + refresh + @PreAuthorize
  5. Concorrência: virtual threads no endpoint pesado
  6. Observabilidade: Actuator + logs estruturados
  7. Tests: unit (Mockito) + integration + contract
  8. Docker + CI (GitHub Actions) + README com ADRs
  9. Documentação: ADRs (decisões) + C4 (arquitetura)</pre>
<div class="tip">💡 Formatura Java: o projeto final acima COM os testes e ADRs é o portfólio que vale por 10 certificados. Mostre o código, explique as decisões, meça os números. Java sênior é isso: linguagem moderna + ecossistema + engenharia.</div>`
    }
  ],

  javascript: [
    {
      id: 'js-8', title: 'JS Intermediário: Closures e escopo a fundo', minutes: 22, level: 'intermediário',
      videoSearch: 'javascript closures scope hoisting',
      content: `
<h2>Escopo: léxico, não dinâmico</h2>
<pre>Escopo léxico: determinado ONDE o código está escrito
  (não onde é chamado)
Cadeia de escopo: escopo interno acessa externo (nunca vice)
Global → Módulo → Função → Bloco (let/const desde ES6)

var: function-scoped + HOISTED (declarada, undefined)
let/const: block-scoped + TDZ (Temporal Dead Zone —
  acessar antes da declaração = ReferenceError)</pre>
<h2>Closure: a função que leva a maleta</h2>
<pre>function contador() {
  let n = 0;                    // variável PRIVADA
  return () =&gt; ++n;             // closure sobre n
}
const c = contador();
c(); c(); // 2 — n vive DENTRO do closure, vive para sempre

O que é: função + referência ao seu escopo léxico de origem
JavaScript NÃO copia variáveis — referencia o ambiente</pre>
<h2>Usos reais de closure</h2>
<ul>
<li>Módulos/privacidade (o padrão antes de class fields: #privado)</li>
<li>Callback assíncrono (lembra do contexto no momento do evento)</li>
<li>Memoização (cache no escopo da função)</li>
<li>Currying/parciais: const add5 = add.bind(null, 5) ou closure</li>
<li>Event handlers com estado por elemento</li>
</ul>
<h2>Os bugs clássicos de closure</h2>
<pre>// loop com var (o clássico):
for (var i = 0; i &lt; 3; i++) setTimeout(() =&gt; console.log(i));
// imprime 3 3 3 (um binding i para todos)
// cure: let (binding por iteração) ou IIFE

// this em callback:
obj.metodo = function() { setTimeout(function() {
  console.log(this); // undefined/WINDOW!
}, 100); }
// cure: arrow (this léxico) ou .bind(this)</pre>
<h2>Hoisting real</h2>
<pre>Declarações de função: içadas INTEIRAS (use antes de declarar)
var: içada como undefined
let/const: içadas mas em TDZ (não acessíveis)
class: também TDZ
→ "funciona" ≠ "boa prática": declare antes de usar</pre>
<div class="tip">💡 Exercício: implemente once(fn) (executa uma vez só) e memoize(fn) com closure. São 10 linhas cada — e os dois padrões mais perguntados em entrevista júnior/pleno.</div>`
    },
    {
      id: 'js-9', title: 'JS Intermediário: protótipos e OOP real', minutes: 22, level: 'intermediário',
      content: `
<h2>O modelo de protótipos (a verdade do JS)</h2>
<pre>TODA coisa tem um prototype (referência para o "pai")
Objeto literal → Object.prototype → null
Herança = cadeia de protótipos (lookup em cadeia):
  obj.metodo → não tem? → sobe na cadeia → até null

class em JS (ES6) = AÇÚCAR sobre protótipos:
  class Animal {} → Animal.prototype existe
  new Animal() → [[Prototype]] = Animal.prototype
  → não é herança clássica disfarçada: é protótipo com sintaxe nova</pre>
<h2>O operador que revela tudo</h2>
<pre>Object.getPrototypeOf(obj)   // o pai
obj instanceof Constructor   // está na cadeia?
Object.create(proto)         // cria objeto SEM classe
{}.hasOwnProperty('x')       // própria ou herdada?
'x' in obj                   // própria OU herdada</pre>
<h2>class: a sintaxe moderna</h2>
<pre>class ContaBancaria {
  #saldo = 0;                    // campo privado REAL (#)
  static banco = 'Meu Banco';    // estático (da classe)
  #validar(v) { return v &gt; 0; }  // método privado
  constructor(titular, saldo) {
    this.titular = titular;
    this.#saldo = saldo;
  }
  depositar(v) { if (this.#validar(v)) this.#saldo += v; }
  get saldo() { return this.#saldo; }   // getter
}
class ContaPoupanca extends ContaBancaria {
  constructor(t, s, juros) { super(t, s); this.juros = juros; }
}</pre>
<h2>Prototypal vs Classicial: quando importa</h2>
<ul>
<li>Componentes React: composição &gt; herança (hooks)</li>
<li>Mixins/trait-like: Object.assign ou composition</li>
<li>Herança real: POUCOS casos (use classe quando o "é-um" existe)</li>
</ul>
<h2>this: as 4 regras</h2>
<pre>1. new: this = o objeto novo
2. obj.fn(): this = obj
3. fn(): this = undefined (strict) / window (sloppy)
4. bind/call/apply: this = o que você definiu
Arrow: this LÉXICO (herda do escopo de definição —
  por isso arrow não serve como método de objeto)</pre>
<div class="tip">💡 Exercício: crie um objeto com Object.create e uma cadeia de 3 níveis; depois implemente a mesma coisa com class e compare com console.log. Ver a semelhança é o momento "ahh, é protótipo".</div>`
    },
    {
      id: 'js-10', title: 'JS Avançado: Event Loop, microtasks e performance', minutes: 26, level: 'avançado',
      videoSearch: 'javascript event loop microtasks macrotasks',
      content: `
<h2>O Event Loop: o gerente invisível</h2>
<pre>JavaScript = 1 thread (main) + event loop
Stack: execução síncrona (call stack)
Heap: memória de objetos
Queue: callbacks aguardando

Ordem de cada volta do loop:
  1. executa TODO o stack até esvaziar
  2. esvazia a fila de MICROtasks (promises, queueMicrotask,
     MutationObserver) — TODAS, até esvaziar
  3. executa 1 macrotask (setTimeout, I/O, events)
  4. renderiza (se browser) → repete</pre>
<h2>O quiz que separa júnior de pleno</h2>
<pre>console.log('1');
setTimeout(() =&gt; console.log('2'), 0);
Promise.resolve().then(() =&gt; console.log('3'));
console.log('4');
// Saída: 1 4 3 2
// (sync → microtask → macrotask; setTimeout 0 ≠ imediato)</pre>
<h2>async/await por baixo</h2>
<pre>async function f() { ... } = generator + Promise scheduler
await pausa DENTRO da função async; o event loop
  continua livre (não bloqueia!)
await em loop sequencial = serial; paralelize:
  const [a, b] = await Promise.all([p1(), p2()])</pre>
<h2>Performance: o que medir</h2>
<pre>Render:  Long Tasks &gt;50ms travam input (INP)
  → quebre trabalho em chunks (scheduler.yield,
    requestIdleCallback, IntersectionObserver)
Memória:  closures retidas, listeners não removidos,
  caches sem limite, detachment de DOM
  → DevTools Memory heap snapshot (2 snapshots:
    compare e ache o que cresce)
CPU:     Profiler (flame graph: função quente real)</pre>
<h2>Otimizações que funcionam</h2>
<ul>
<li>Debounce (digitação: espera parar) × Throttle (scroll: taxa fixa)</li>
<li>requestAnimationFrame para animação (sincroniza com paint)</li>
<li>Virtual scrolling (lista de 10k itens: renderize ~20)</li>
<li>Worker: cálculo pesado fora da main thread (transfer, não structuredClone grátis)</li>
</ul>
<div class="tip">💡 Ferramenta: o painel Performance do DevTools com 30s de gravação mostra exatamente ONDE o tempo vai. Otimizar sem profile é reza.</div>`
    },
    {
      id: 'js-11', title: 'JS Avançado: módulos e tooling moderno', minutes: 24, level: 'avançado',
      content: `
<h2>ES Modules: o padrão</h2>
<pre>// export
export const PI = 3.14;
export function soma(a, b) { return a + b; }
export default class App {}

// import
import App, { PI, soma } from './app.js';
import * as utils from './utils.js';
const lazy = await import('./pesado.js');  // dynamic (code split)</pre>
<h2>CommonJS × ESM</h2>
<pre>CJS (Node legado): require/module.exports — síncrono
ESM: import/export — estático (análise antes de rodar),
  tree-shakeável, async nativo
Node: "type": "module" no package.json
→ projeto novo: ESM sempre (interop CJS via createRequire)</pre>
<h2>O ecossistema de tooling</h2>
<pre> bundler: Vite (dev server + Rollup prod), esbuild,
   webpack (legado), Turbopack
transpiler: Babel (legado), SWC, esbuild (TSX/JSX)
TypeScript: type checker que compila p/ JS
linters: ESLint (+ flat config), Biome (Rust: lint+fmt)
formatter: Prettier/Biome (estilo automático)
package manager: npm, pnpm (hard links: rápido), yarn, bun</pre>
<h2>package.json: o contrato</h2>
<pre>{
  "type": "module",
  "scripts": { "dev": "vite", "build": "tsc && vite build" },
  "dependencies": { ... },     // runtime
  "devDependencies": { ... },   // build/dev
  "exports": { ... }            // entry points públicos
}</pre>
<h2>Semver e lockfile</h2>
<pre>^1.2.3: minor compatível (1.x.x) | ~1.2.3: patch only
Lockfile (package-lock/pnpm-lock): deps EXATAS
  → commita o lockfile SEMPRE (build reproduzível)
npm ci: instala do lock (CI — nunca npm install em CI)</pre>
<h2>Code splitting real</h2>
<pre>import() dinâmico = chunk separado (lazy load)
React.lazy/Suspense: componente só baixa quando usado
→ bundle inicial menor = TTI menor (Core Web Vitals)</pre>
<div class="tip">💡 Setup moderno 2026: Vite + TypeScript + ESLint/Biome + pnpm. "npm create vite@latest" e você tem dev server com HMR em segundos — o mesmo stack dos projetos sérios.</div>`
    },
    {
      id: 'js-12', title: 'JS Avançado: padrões assíncronos profundos', minutes: 26, level: 'avançado',
      content: `
<h2>Promises: o estado que importa</h2>
<pre>pending → fulfilled | rejected (imutável depois)
Composição: then/catch/finally (chain)
  → cada then retorna Promise (o chain funciona)
Combinadores:
  all: falha rápido (1 rejeita → tudo rejeita)
  allSettled: sempre resolve (status por item)
  race: primeiro a SETTLE (fulfilled OU rejected)
  any: primeiro a FULFILL (rejeições agregadas)
  → os 4 têm casos de uso distintos (saiba qual)</pre>
<h2>AbortController: cancelar é obrigação</h2>
<pre>const ctrl = new AbortController();
fetch(url, { signal: ctrl.signal });
ctrl.abort(); // fetch rejeita com AbortError
// useEffect do React: cleanup chama abort
// (evita setState em componente desmontado)</pre>
<h2>Retry com backoff (produção real)</h2>
<pre>async function comRetry(fn, tentativas = 3) {
  for (let i = 0; i &lt; tentativas; i++) {
    try { return await fn(); }
    catch (e) {
      if (i === tentativas - 1) throw e;
      await sleep(2 ** i * 1000);  // backoff exponencial
    }
  }
}
// + jitter: (2**i * random()) evita thundering herd</pre>
<h2>Timeout para TUDO</h2>
<pre>const comTimeout = (p, ms) =&gt; Promise.race([
  p, new Promise((_, rej) =&gt; setTimeout(() =&gt; rej(new Error('timeout')), ms))
]);
// fetch sem timeout = request pendurada para sempre</pre>
<h2>Generators: o motor manual</h2>
<pre>function* id() { let i = 0; while (true) yield i++; }
// pausável, retomável — async/await É generator +
// scheduler de promises por baixo
// uso real: streams custom, lazy evaluation,
// iteradores infinitos (take(n))</pre>
<h2>Padrões de fluxo</h2>
<ul>
<li>Pipeline: resultado de um é entrada do próximo (then chain)</li>
<li>Queue/concurrency limit: N promises simultâneas (p-limit)</li>
<li>Debounce async: espera "calmaria" antes de agir (busca)</li>
<li>Observável (RxJS): streams de eventos no tempo — UI reativa complexa</li>
</ul>
<div class="tip">💡 Regra de produção: toda promise externa tem (1) timeout, (2) retry com backoff, (3) AbortController para cleanup, (4) catch que não engole erro silenciosamente. Os 4 juntos = código que não quebra às 3h.</div>`
    },
    {
      id: 'js-13', title: 'JS Sênior: design patterns e clean code', minutes: 24, level: 'sênior',
      content: `
<h2>Padrões que o JS realmente usa</h2>
<pre>MODULE: estado privado + API pública (closure ou módulo ES)
FACTORY: função que cria objeto configurado (sem new)
OBSERVER: pub/sub (addEventListener é o padrão inteiro)
STRATEGY: comportamento trocável (comparadores, validadores)
SINGLETON: instância única (connection, logger)
ADAPTER: traduz interface (API externa → seu domínio)
PROXY/METAPROGRAMAÇÃO: interceptação (Vue 3 reatividade!)
  new Proxy(obj, { get, set }) — o truque do reativo</pre>
<h2>Composição &gt; herança (o dogma React)</h2>
<pre>HOC (High-Order Component): fn que recebe componente
  e devolve componente novo (withAuth, withLogging)
Hooks: lógica com estado testável e composável
  (useFetch, useDebounce, useLocalStorage)
Render props: padrão antigo — hooks substituíram
→ Regra: lógica compartilhada vira HOOK, não classe base</pre>
<h2>Clean code específico de JS</h2>
<ul>
<li>Nomes: is/has/can para boolean, verbos para função</li>
<li>Funções pequenas, 1 responsabilidade (SIMPLES assim)</li>
<li>Early return em vez de aninhamento (guard clauses)</li>
<li>Desestruturar parâmetros: function criar({ nome, email }) = auto-documentado</li>
<li>Nullish (? ??) não confunde com || (0 e '' são válidos!)</li>
<li>Optional chaining ?. em vez de && encadeados</li>
</ul>
<h2>Arquitetura frontend que escala</h2>
<pre>src/
  features/       por domínio (auth, catalog, checkout)
    components/ hooks/ services/ types.ts
  shared/         UI genérica (Button, Modal)
  lib/            utils puros testáveis
  → feature folder: tudo do domínio num lugar
  → dependências apontam PRA DENTRO (feature→shared,
    nunca shared→feature)</pre>
<h2>Code review sênior: o que olhar</h2>
<ol>
<li>Correção (edge cases: null, vazio, erro, concorrência)</li>
<li>Legibilidade (nomes, estrutura, comentários que explicam POR QUÊ)</li>
<li>Testes (o código novo tem rede?)</li>
<li>Performance (loops, re-render, memory)</li>
<li>Segurança (XSS, injection, secrets)</li>
</ol>
<div class="tip">💡 Padrão é vocabulário, não religião: use quando comunica intenção. Código sem padrão nenhum que 3 pessoas entendem rápido &gt; pattern manifest com 1 leitor.</div>`
    },
    {
      id: 'js-14', title: 'JS Sênior: testes, memória e Web Vitals', minutes: 26, level: 'sênior',
      content: `
<h2>Testes JS: a pirâmide prática</h2>
<pre>UNIT: Vitest/Jest — lógica pura (utils, reducers, services)
  mock: vi.mock (módulos), spies (funções)
INTEGRATION: Testing Library — componente + interações
  renderizar &gt; consultar por ROLE/LABEL &gt; agir &gt; assert
  (testa comportamento, não implementação — RTL mantra)
E2E: Playwright/Cypress — fluxo real em browser
Contract: MSW — mock de API controlado ( testes de
  frontend sem backend de verdade)
→ meta prática: 70% unit (rápido), 20% integration,
  10% e2e (fluxos críticos)</pre>
<h2>MSW: o mock que salva frontend</h2>
<pre>http.get('/api/users', () =&gt; HttpResponse.json([...]))
// server-side: testes e dev rodam COM API simulada
// cenários: success, 500, slow, empty — todos testáveis</pre>
<h2>Memória: os 4 vilões</h2>
<ol>
<li>Listeners não removidos (addEventListener sem remove no unmount)</li>
<li>Timers/intervals esquecidos (setInterval órfão)</li>
<li>Closures grandes retidas (cache global sem limite)</li>
<li>Detached DOM (referência JS mantém elemento "removido" vivo)</li>
</ol>
<h2>Web Vitals: as métricas oficiais</h2>
<pre>LCP (Largest Contentful Paint): carrega &lt; 2,5s
  → otimizar imagem above-the-fold, preload, CDN
INP (Interaction to Next Paint): responde &lt; 200ms
  → quebrar long tasks, debounce handlers pesados
CLS (Cumulative Layout Shift): estável &lt; 0,1
  → reserve espaço (width/height), font-display: swap
+ TTFB (backend/CDN), FCP (primeira pintura)
→ mede: field (CrUX/RUM) + lab (Lighthouse) — os dois</pre>
<h2>Real User Monitoring</h2>
<p>Laboratório mente (sua máquina rápida ≠ usuário 4G). RUM: web-vitals library envia métricas reais dos usuários → dashboard por rota/dispositivo → priorize o que usuário SENTE.</p>
<h2>Segurança frontend</h2>
<ul>
<li>XSS: nunca innerHTML com input do usuário; sanitize (DOMPurify); CSP header</li>
<li>CSRF: SameSite cookies + tokens em mutations</li>
<li>Secrets: NUNCA no bundle (tudo que ship é público — leia o JS!)</li>
<li>Dependencies: npm audit + Dependabot (supply chain)</li>
</ul>
<div class="tip">💡 Fecho JS sênior: o código que (1) tem testes que rodam em segundos, (2) passa no Lighthouse com dados reais, (3) não vaza memória e (4) não expõe segredo — esse é o padrão de entrega. O resto é hobby.</div>`
    }
  ],

  logica: [
    {
      id: 'log-9', title: 'Lógica Intermediária: Recursão e Backtracking', minutes: 24, level: 'intermediário',
      content: `
<h2>Recursão: a função que se chama</h2>
<pre>Toda recursão tem 2 partes obrigatórias:
  1. CASO BASE: quando parar (senão = stack overflow)
  2. CASO RECURSIVO: chama a si mesma com problema MENOR

fatorial(5) = 5 * fatorial(4) = ... = 5*4*3*2*1 = 120
fibonacci(n) = fib(n-1) + fib(n-2), base: fib(0)=0, fib(1)=1</pre>
<h2>O call stack por trás</h2>
<pre>Cada chamada empilha frame (parâmetros, locais, retorno)
fib(5) → fib(4) → fib(3) → ... → fib(0) [base] desempilha
Profundidade limite: ~10.000 frames (depende da engine)
→ recursão profunda = risco; converta p/ loop + pilha</pre>
<h2>Recursão × Iteração</h2>
<pre>Recursiva: elegante p/ estrutura hierárquica
  (árvores, pastas, backtracking, divide-conquer)
Iterativa: menos memória, sem limite de pilha
Regra: se a estrutura é recursiva NATUREZA (árvore),
  recursão é a linguagem natural</pre>
<h2>Backtracking: tentativa e erro sistemática</h2>
<pre>Padrão: escolha → avança → se travar, DESFAZ (backtrack)
  e tenta outra escolha

Exemplos canônicos:
  - N-Queens: posição rainha por coluna, sem ameaça
  - Sudoku: célula vazia → tenta 1-9 → valida → recursão
  - Permutações/subsets: escolha cada elemento
  - Labirinto: marca caminho, explora, desfaz se beco</pre>
<h2>Template de backtracking</h2>
<pre>function resolve(estado) {
  if (achou) { guarda(estado); return; }
  for (cada opção válida) {
    if (é segura) {
      aplica(opção);        // marca
      resolve(novoEstado);  // explora
      desfaz(opção);        // BACKTRACK ← o coração
    }
  }
}</pre>
<h2>Otimização: memoização</h2>
<pre>fib recursivo ingênuo: O(2ⁿ) — recalcula tudo!
  fib(40) = 100+ milhões de chamadas
Com memo (cache de resultados): O(n)
  → o mesmo problema com e sem memo: abismo de 2^n → n
DP (programação dinâmica) = recursão + memo + ordem</pre>
<div class="tip">💡 Desafio da semana: resolva N-Queens (8×8) com backtracking E com memoização depois. Sinta a diferença de "explorar cego" vs "lembrar do que já funcionou".</div>`
    },
    {
      id: 'log-10', title: 'Lógica Intermediária: Ordenação e Busca', minutes: 22, level: 'intermediário',
      content: `
<h2>Busca: linear × binária</h2>
<pre>Linear: O(n) — funciona em qualquer lista
Binária: O(log n) — PRECISA estar ordenada
  divide ao meio a cada passo (1M itens: ~20 passos)
Condição de parada: esq &lt;= dir (senão perde elemento)
Overflow: use esq + (dir-esq)/2 (em linguagens sem bigint)</pre>
<h2>Ordenação: as que valem estudo</h2>
<pre>INSERTION: O(n²) pior, O(n) melhor (quase ordenada!)
  → o melhor para listas pequenas (n&lt;20) e quase ordenadas
  → os engines reais usam insertion em blocos pequenos

MERGE SORT: O(n log n) GARANTIDO, estável, O(n) extra
  divide-conquista: divide, ordena, mescla
  → a base de ordenação externa (arquivos em disco)

QUICK SORT: O(n log n) médio, in-place, o PRÁTICO
  particiona em torno do pivô; recurse nas partes
  pior caso O(n²) com pivô infeliz → pivô aleatório/mediana
  → introsort: quick que vira heap sort no caso ruim

HEAP SORT: O(n log n) garantido, in-place, cache-poor</pre>
<h2>Estabilidade (o conceito)</h2>
<p>Estável = empates mantêm ordem de entrada. Importa em ordenação múltipla: ordena por data DEPOIS por nome (estável preserva a ordenação por data dentro de cada nome).</p>
<h2>Busca em grafos (prévia)</h2>
<pre>BFS (fila): caminho mais curto não ponderado
DFS (pilha): explora fundo, ciclos, componentes
→ detalhe no curso de Estrutura de Dados</pre>
<h2>Análise comparativa final</h2>
<pre>Algoritmo   Melhor    Médio     Pior     Espaço  Estável
Insertion   O(n)      O(n²)     O(n²)    O(1)    sim
Merge       O(n log n) O(n log n) O(n log n) O(n)  sim
Quick       O(n log n) O(n log n) O(n²)  O(log n) não
Heap        O(n log n) O(n log n) O(n log n) O(1) não
Counting    O(n+k)    O(n+k)    O(n+k)   O(k)    sim</pre>
<div class="tip">💡 Implemente merge sort e quick sort do zero E use o sort nativo da sua linguagem. Compare com benchmark em 100k elementos aleatórios vs quase-ordenados — a teoria vira instinto quando você mede.</div>`
    },
    {
      id: 'log-11', title: 'Lógica Avançado: Complexidade na prática', minutes: 26, level: 'avançado',
      content: `
<h2>Big O: o que é de verdade</h2>
<p>Big O não é "tempo em segundos" — é como o trabalho CRESCCE com n. Constantes e termos pequenos desaparecem: O(2n + n²) = O(n²). Importa só a forma quando n é grande.</p>
<h2>A hierarquia que decide tudo</h2>
<pre>O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(2ⁿ) &lt; O(n!)

n=10:      10 | 3 | 100 | 3.316 | 10⁶ | 10³ | 3,6M
n=30:      30 | 5 | 900 | 148 | 9⁸ | 10⁹ | 2,6×10³²
n=100:    100 | 7 | 10⁴ | 670 | 10¹⁰ | 10³⁰ | ∞
→ a escolha do algoritmo IMPORTA mais que a máquina</pre>
<h2>Como calcular (o método)</h2>
<ol>
<li>Laços aninhados: multiplica (2 loops aninhados = O(n²))</li>
<li>Laços sequenciais: soma (fica o maior)</li>
<li>Loop que dobra/metade: O(log n)</li>
<li>Recursão: conta chamadas (T(n) = T(n-1) + O(1) → O(n); T(n) = 2T(n/2) + O(1) → O(n); Master theorem resolve os padrões)</li>
<li>Operações em estrutura: sabe o custo de get/insert de cada uma?</li>
</ol>
<h2>Espaço: a segunda moeda</h2>
<pre>O(1) in-place vs O(n) extra:
  merge sort precisa O(n) auxiliar
  quick sort in-place (mas recursão O(log n) stack)
  hash table: O(n) espaço por O(1) tempo ← a troca clássica
Tempo × Espaço: quase todo algoritmo é uma troca entre os dois</pre>
<h2>Amortizado: a análise que engana</h2>
<pre>push em ArrayList: O(1) AMORTIZADO (cópia 2x occasional)
counter binário: increment O(1) amortizado
→ custo médio numa SEQUÊNCIA, não por operação isolada</pre>
<h2>Pior × médio × melhor</h2>
<pre>Quick sort: médio O(n log n), pior O(n²) (pivô infeliz)
  → na prática: pivô aleatório torna o pior caso improvável
Hash: médio O(1), pior O(n) (colisões)
  → load factor + árvore no bucket limita o dano
→ em entrevista, SEMPRE pergunte: "pior caso importa aqui?"</pre>
<div class="tip">💡 Exercício: para 5 problemas seus recentes, escreva a complexidade em tempo E espaço ANTES de codar, e meça depois. A distância entre previsão e realidade calibra o juízo.</div>`
    },
    {
      id: 'log-12', title: 'Lógica Avançado: Estruturas de Dados Fundamentais', minutes: 28, level: 'avançado',
      content: `
<h2>O arsenal mínimo (implemente um por semana)</h2>
<pre>STACK (LIFO): push/pop/peek — O(1)
  undo, call stack, parênteses, DFS iterativo
QUEUE (FIFO): enqueue/dequeue — O(1) com deque circular
  BFS, buffers, scheduling
DEQUE: push/pop nos 2 lados — sliding window max
LINKED LIST: insert O(1) dado nó, access O(n)
  LRU cache (com hash + dll), implementações de fila
BST: insert/search/delete O(log n) balanceada
  índices, autocomplete, ordenação implícita
HASH MAP: O(1) médio — cache, contagem, dedup, índice
GRAPH: adj + BFS/DFS/Dijkstra/Union-Find
  rotas, redes, dependências, recomendação
HEAP: priority queue, top-K, mediana streaming
TRIE (árvore de prefixos): autocomplete, dicionário
  busca por prefixo O(comprimento da palavra)</pre>
<h2>LRU Cache: o problema que une tudo</h2>
<pre>cache de capacidade N: get/put O(1), evicta o LRU
Solução: HashMap + Doubly Linked List
  hash: acesso O(1) à entry
  dll: reordena por uso; evicta do fim em O(1)
→ o exemplo clássico que prova domínio de estruturas</pre>
<h2>Trie: quando hash não basta</h2>
<pre>Prefixos: cada nó = 1 caractere; caminho = prefixo
  autocomplete: desce até o fim do prefixo, coleta
  spell-check: distância de edição na trie
  vs hash: hash responde "existe essa chave?";
  trie responde "quais chaves começam com X?"</pre>
<h2>Union-Find: componentes rápidos</h2>
<pre>find(x)/union(x,y): mesma componente?
path compression + union by rank: O(α(n)) ≈ O(1)
  rede social (amigos de amigos), Kruskal (MST),
  detecção de ciclo não-direcionado</pre>
<h2>Bit manipulation: a camada escondida</h2>
<pre>e OR XOR AND NOT SHIFT
  XOR: achou o elemento que aparece 1x (pares se anulam)
  AND: checa bit (é par? n &amp; 1)
  SHIFT: ×2 e ÷2 (e &lt;&lt; 1, &gt;&gt; 1)
  subsets: bitmask 0..2ⁿ-1 (n ≤ 20 viável)</pre>
<div class="tip">💡 Regra de ouro: estrutura certa = algoritmo óbvio. "Encontrar duplicata rápido?" → hash (O(n)). "K mais frequentes?" → heap (O(n log k)). Gaste 30% do tempo escolhendo a estrutura, 70% codando — nessa ordem o código flui.</div>`
    },
    {
      id: 'log-13', title: 'Lógica Sênior: Paradigmas de Programação', minutes: 24, level: 'sênior',
      content: `
<h2>Os paradigmas (e quando cada um vence)</h2>
<pre>IMPERATIVO: passo a passo, estado mutável
  → controle fino, performance máxima (sistemas, jogos)
ORIENTADO A OBJETOS: dados + comportamento juntos
  → domínio rico, reuso, herança/composição
  (Java, C#, Python — o padrão corporativo)
FUNCIONAL: funções puras, imutabilidade, sem estado
  → concorrência segura, composição, testes triviais
  (Haskell, Elixir; JS/Java têm recursos funcionais)
LÓGICO: fatos + regras, engine deduz (Prolog)
  → compiladores, resolvibilidade, IA clássica
REATIVO: fluxo de dados + mudanças propagadas
  → UI (React), streams (RxJS), sistemas em tempo real</pre>
<h2>Função pura: o conceito que muda tudo</h2>
<pre>PURA = mesma entrada → mesma saída + sem efeito colateral
  pura: f(x) = x*2 | impura: lê arquivo, muta global, log
Benefícios:
  testável (sem mock), composável, paralelizável,
  cacheável (memoização segura), raciocinável
Regra prática: núcleo de negócio = puro; borda (I/O) = impura
  → "functional core, imperative shell"</pre>
<h2>Imutabilidade: a arma contra bug</h2>
<pre>Mutar estado compartilhado = race condition, side effect,
  debugger pesadelo
Imutável: cada mudança cria cópia nova
  → state management (Redux: reducer puro),
  → concorrência trivial (compartilhar é seguro),
  → tempo de execução: caching/structural sharing
custo: cópias — resolvedo com persistência estrutural</pre>
<h2>Declarativo × Imperativo</h2>
<pre>Imperativo: "faça assim" (loop, for, passo a passo)
Declarativo: "o quê" (SQL, regex, CSS, React JSX)
  → engine decide O COMO (otimiza, paraleliza)
Tendência: cada vez mais declarativo (produtividade)
  com escape hatch imperativo quando performance exige</pre>
<h2>Multi-paradigma é a norma</h2>
<p>JS: OO (class) + funcional (map/filter) + imperativo (loop) + reativo (UI). Sênior = escolher o paradigma POR PARTE do problema, não por dogma. "Qual a melhor linguagem?" é pergunta errada; "qual paradigma para esse domínio?" é a certa.</p>
<div class="tip">💡 Exercício: reescreva uma feature sua em estilo funcional puro (sem mutação, composição de funções) e compare com a versão imperativa. A diferença de raciocínio é o aprendizado.</div>`
    },
    {
      id: 'log-14', title: 'Lógica Sênior: Projeto Final — o sistema completo', minutes: 30, level: 'sênior',
      content: `
<h2>O desafio de formatura em lógica</h2>
<pre>Construa um SISTEMA COMPLETO aplicando tudo:
  1. Modelo de domínio (classes/structs + invariantes)
  2. Estruturas adequadas (escolha justificada!)
  3. Algoritmos com análise de complexidade documentada
  4. Recursão onde a natureza é recursiva
  5. Testes: unit + property-based + casos-limite
  6. Complexidade medida (benchmark real)

Sugestões de projeto (escolha 1):
  A. Gerenciador de biblioteca: catálogo (hash + trie
     por autor/título), empréstimos (heap por prazo),
     recomendação (grafo co-ocorrência), busca fuzzy
  B. Otimizador de rota: grafo da cidade, Dijkstra +
     A*, union-find para componentes, cache de paths
  C. Motor de xadrez: tabuleiro (bitboard!), árvores
     de jogadas (minimax + alpha-beta pruning),
     avaliação heurística, book de aberturas (trie)</pre>
<h2>O componente de complexidade obrigatório</h2>
<pre>Para cada operação principal, documente:
  COMPLEXIDADE: O(?) em tempo e espaço
  JUSTIFICATIVA: por que (estrutura + algoritmo)
  MEDIÇÃO: benchmark com n=1k, 10k, 100k
  COMPARAÇÃO: alternativa ingênua vs a sua (o abismo
  visível em números é a prova de entendimento)</pre>
<h2>Minimax + Alpha-Beta (o projeto C em detalhe)</h2>
<pre>minimax(nível, maximizando):
  se terminal ou profundidade limite: retorna avaliação
  se maximizando: melhor entre todos os filhos ( recurse)
  se minimizando: pior entre todos os filhos
alpha-beta: poda — mantém α (melhor p/ max) e β (min);
  se α ≥ β, poda o resto (irmão não pode ser escolhido)
  → mesma resposta, 2x menos nós (profundidade +1 real)
Avaliação: material + mobilidade + segurança + centro
  (a "arte" do xadrez machine: heurística)</pre>
<h2>Bitboard: xadrez na velocidade da luz</h2>
<pre>Posição = 64 bits por peça (uint64)
  pretos: 1 bit por casa ocupada
  movimento: shift + mask (desliza e esconde fora)
  xadrezado? OR de ameaças &amp; rey square
→ engine de xadrez real usa bitboard + lookup tables</pre>
<h2>Apresentação do projeto (a prova final)</h2>
<ol>
<li>README: problema, decisões, complexidades, benchmarks</li>
<li>ADRs: 3-5 decisões de arquitetura (por quê X e não Y)</li>
<li>Testes: cobertura + property-based + casos-limite</li>
<li>Demo: a operação mais pesada rodando ao vivo</li>
<li>Reflexão: o que você faria diferente (honestidade sênior)</li>
</ol>
<div class="tip">💡 Formatura: quem termina este projeto não "decorou lógica" — PENSA em lógica. O benchmark do seu próprio sistema, com números reais, é o diploma que nenhum curso dá: a prova de que você escolhe estrutura, mede complexidade e constrói software que escala.</div>`
    }
  ],

  csharp: [
    {
      id: 'cs-7', title: 'C# Intermediário: POO a fundo', minutes: 24, level: 'intermediário',
      content: `
<h2>Além do básico: os 4 pilares na prática</h2>
<pre>ENCAPSULAMENTO: campos privados + propriedades públicas
  public string Nome { get; init; }  // init: só no construtor
  private readonly List&lt;Pedido&gt; _pedidos = new();
ABSTRAÇÃO: classes abstratas (molde parcial) + interfaces
  (contrato puro, sem implementação)
HERANÇA: extends (SINGLE) — use com moderação
POLIMORFISMO: mesmo método, comportamentos diferentes
  virtual + override | interface + implementação</pre>
<h2>Interface × Classe abstrata (a decisão)</h2>
<pre>INTERFACE: contrato (o que faz) — múltipla herança
  IRepo, IDisposable, IEnumerable
  → "capacidade" plugável (um objeto tem N interfaces)
ABSTRACT: molde parcial (o que é + o que faz) — single
  → código compartilhado entre irmãos + pontos abstratos
Regra: interface para CONTRATO/capacidade;
  abstract para template com estado compartilhado</pre>
<h2>Virtual, override, sealed, abstract</h2>
<pre>virtual + override: reescreve comportamento (herança)
abstract: obriga subclasse a implementar
sealed: fecha herança (record faz isso por padrão!)
new (hiding): evita — é code smell (ambiguidade)
→ polimorfismo real: chamada via tipo base
  executa o override do tipo real (vtable dispatch)</pre>
<h2>Composição &gt; Herança (o dogma moderno)</h2>
<pre>Herança = "É-UM" (Carro É Veículo) — frágil (base muda
  quebra derivados — brittle base class problem)
Composição = "TEM-UM" (Pedido TEM Cliente, TEM Itens)
  → flexível, testável (mock as dependências),
  → herde só quando "é-um" for REAL e a base estável</pre>
<h2>Records: classes de valor (C# 9+)</h2>
<pre>public record Pedido(int Id, decimal Total, string Cliente);
// automático: Equals estrutural, GetHashCode, ToString,
// with expression: pedidoTotal = pedido with { Total = novo }
// imutável por padrão → thread-safe → igualdade por valor
record struct: valor sem heap (perf em coleções grandes)</pre>
<h2>Propriedades avançadas</h2>
<pre>public decimal Saldo { get; private set; }       // encapsulado
public string Extenso =&gt; _converter(Saldo);       // computed
required (C# 11): obrigatório no init
  public required string Email { get; init; }
indexer: this[int i] { get =&gt; _itens[i]; }
extension methods (this): syntax sugar sobre estáticos
  → não invente: use quando parecer natural (LINQ é o exemplo)</pre>
<div class="tip">💡 Refatore uma classe sua: extraia interface, troque herança por composição, converta data class em record. O código fica menor, testável e "C# moderno" — esse exercício vale mais que 10 tutoriais.</div>`
    },
    {
      id: 'cs-8', title: 'C# Intermediário: LINQ e coleções a fundo', minutes: 26, level: 'intermediário',
      videoSearch: 'linq csharp advanced',
      content: `
<h2>LINQ: consulta como código</h2>
<pre>// query syntax (SQL-like)
var resultado = from p in pedidos
                    where p.Total &gt; 100
                    orderby p.Data descending
                    select p.Cliente.Nome;

// method syntax (equivalente, mais usado)
pedidos.Where(p =&gt; p.Total &gt; 100)
       .OrderByDescending(p =&gt; p.Data)
       .Select(p =&gt; p.Cliente.Nome);
→ lazy: nada executa até foreach/ToList/Count</pre>
<h2>Os operadores que resolvem 90%</h2>
<pre>Where/Select/OrderBy(ThenBy)/GroupBy/Join
Any/All/Contains/Count/Sum/Avg/Min/Max/Aggregate
First/FirstOrDefault/SingleOrDefault
Distinct/Take/Skip/Reverse/Concat/Union/Intersect/Except
Zip: em paralelo | OfType: filtra por tipo
SelectMany: achata (lista de listas → lista)</pre>
<h2>GroupBy + agregação (o padrão relatório)</h2>
<pre>var porRegiao = vendas
  .GroupBy(v =&gt; v.Regiao)
  .Select(g =&gt; new { Regiao = g.Key,
    Total = g.Sum(v =&gt; v.Valor), Qtd = g.Count() })
  .OrderByDescending(x =&gt; x.Total);
// GroupJoin: preserve grupos sem match (left join)</pre>
<h2>Coleções: a escolha certa</h2>
<pre>List&lt;T&gt;: array dinâmico — add/remove O(1) fim, O(n) meio
Dictionary&lt;K,V&gt;: hash O(1) médio — chave única
HashSet&lt;T&gt;: conjuntos O(1), Union/Intersect/Except
SortedDictionary/SortedList: ordenado O(log n)
Queue/Stack: FIFO/LIFO (CircularBuffer .NET 6+)
ImmutableList/Dictionary: thread-safe funcional
ReadOnlyCollection: expõe sem permitir mutar</pre>
<h2>IQueryable × IEnumerable (a pegadinha)</h2>
<pre>IEnumerable&lt;T&gt;: em memória (LINQ to Objects)
IQueryable&lt;T&gt;: traduz p/ consulta remota (LINQ to SQL/EF)
  → Where em IQueryable vira SQL WHERE (banco filtra!)
  → Where em IEnumerable traz TUDO e filtra na app
⚠ Sempre IQueryable até o banco; .ToList() só no fim</pre>
<h2>Performance LINQ</h2>
<ul>
<li>Múltiplos Where encadeados = 1 só (combinar com &amp;&amp;)</li>
<li>ToList() cedo quebra lazy (mas materializa para reuso)</li>
<li>foreach em Dictionary: usar KeyValuePair ou Deconstruct</li>
<li>Alloc: Select cria iterators (state machine) — em hot path, considere for</li>
</ul>
<div class="tip">💡 Exercício: pegue uma lista de 100k objetos, filtre/agrupe/pagine com LINQ e compare: query syntax × method syntax × for loop clássico. Meça com Stopwatch. A intuição de custo nasce da medição.</div>`
    },
    {
      id: 'cs-9', title: 'C# Avançado: Async/Await e TPL', minutes: 26, level: 'avançado',
      videoSearch: 'csharp async await TPL task',
      content: `
<h2>O modelo assíncrono</h2>
<pre>async Task&lt;T&gt; BuscarAsync() {
  var r = await http.GetStringAsync(url);  // não bloqueia thread
  return Parse(r);
}
// await libera a thread enquanto espera I/O
// servidor atende MILHARES com poucas threads
// ⚠ async de ponta a ponta (async all the way down):
//   Task.Run(() => Bloqueante()) só esconde o problema</pre>
<h2>Task: as operações</h2>
<pre>Task.Run(() =&gt; cpuIntenso())     // CPU-bound (pool)
Task.Delay(100)                   // tempo (não use p/ sleep sync)
WhenAll: todas (aguarda; falha se 1 falhar)
WhenAny: primeira que termina
continueWith/WhenAll + ContinueWith: encadeamento antigo
→ moderno: async/await + ValueTask (evita alloc em sync)</pre>
<h2>Paralelismo real (TPL Dataflow)</h2>
<pre>TransformBlock + ActionBlock: pipeline producer/consumer
  com BoundedCapacity (backpressure!)
  → o padrão para streams de processamento
Parallel.ForEach: loop paralelo (CPU-bound, independente)
PLINQ: LINQ paralelo (Where/Select em paralelo)</pre>
<h2>Async e threading: a regra</h2>
<pre>I/O-bound (rede, disco): async/await ( threads ociosas)
CPU-bound (cálculo): Task.Run/Parallel (threads reais)
UI: await volta p/ contexto original (SynchronizationContext)
  → em console/ASP.NET Core: não há context (continua)</pre>
<h2>CancellationToken: cancelar é contrato</h2>
<pre>async Task F(string url, CancellationToken ct) {
  await http.GetAsync(url, ct);       // propaga
  ct.ThrowIfCancellationRequested();  // checkpoints
}
// cts.CancelAfter(5000); timeout padrão de todo I/O</pre>
<h2>ValueTask e pool</h2>
<pre>ValueTask&lt;T&gt;: struct — evita allocation quando o resultado
  já está pronto (sync completion) — hot path de libs
ArrayPool/MemoryPool: reuse de buffers
  (Stream/serializer usam internamente)</pre>
<h2>Deadlock async clássico</h2>
<pre>.Result / .Wait() em task não completada + contexto
  sincronizador (UI/legado) = deadlock
→ SEMPRE async/await encadeado; nunca bloqueie await
ConfigureAwait(false) em libs (não capturar contexto)</pre>
<div class="tip">💡 Benchmark:/busca... /busque 10 URLs com loop sequencial, Task.WhenAll e SemaphoreSlim(limit=4). Compare o tempo total — o parallelismo correto é 5-10x; o sem limite (10 threads em DB pool) pode PIORAR.</div>`
    },
    {
      id: 'cs-10', title: 'C# Avançado: ASP.NET Core e EF Core', minutes: 28, level: 'avançado',
      videoSearch: 'asp.net core web api ef core',
      content: `
<h2>ASP.NET Core: a stack web Microsoft</h2>
<pre>Minimal API (.NET 6+):
  app.MapGet("/api/produtos", (Catalogo db) =&gt; db.Listar());
  → endpoint em 1 linha, DI nativo, performance alta
MVC clássico: Controllers (equipes grandes, convenções)
Middleware pipeline: log → auth → CORS → endpoint
  → ordem importa (auth depois de log é bug comum)
Kestrel: servidor embutido (altamente performático)
  atrás de reverse proxy (nginx/YARP) em produção</pre>
<h2>Dependency Injection nativo</h2>
<pre>builder.Services.AddScoped&lt;IPedidoService, PedidoService&gt;();
// Scoped: 1 por request (DbContext) | Singleton: app todo
// Transient: toda resolução (stateless leve)
// → construtor recebe as dependências (DI container)</pre>
<h2>EF Core: ORM com migrations</h2>
<pre>public class AppDbContext : DbContext {
  public DbSet&lt;Pedido&gt; Pedidos =&gt; Set&lt;Pedido&gt;();
  protected override void OnConfiguring(DbContextOptionsBuilder o)
    =&gt; o.UseNpgsql("conn string");  // ou SQL Server/SQLite
}
// Migrations: dotnet ef migrations add Init
//   dotnet ef database update (schema versionado!)
// LINQ → SQL: Where vira WHERE, Join vira JOIN
// ⚠ N+1: Include/ThenInclude para relations (ou projeção)</pre>
<h2>Projeção: o que o banco devolve</h2>
<pre>var dto = await db.Pedidos
  .Where(p =&gt; p.Status == Status.Aberto)
  .Select(p =&gt; new PedidoResumo(p.Id, p.Cliente.Nome, p.Total))
  .ToListAsync();
// SELECT só as colunas necessárias (não a entity toda)
// → 3-10x menos dados trafegando</pre>
<h2>API real: autenticação e validação</h2>
<pre>// JWT Bearer authentication (Microsoft.AspNetCore.Authentication.JwtBearer)
[Authorize] / [Authorize(Roles = "admin")]
// FluentValidation: regras separadas do controller
// IActionResult padronizado: ProblemDetails (RFC 7807)</pre>
<h2>Testes de API</h2>
<pre>WebApplicationFactory: app in-memory real
  → HttpClient Tipado + assertions de JSON/status
  → banco: InMemory ou Testcontainers (Postgres real)
  → o teste que mais pega bug: request completo → resposta</pre>
<h2>Performance .NET web</h2>
<ul>
<li>Response caching + OutputCache (GET idempotente)</li>
<li>System.Text.Json source-gen (serializer rápido, AOT)</li>
<li>Connection pooling (DbContext scoped — nunca singleton!)</li>
<li>Health checks: /health pro load balancer</li>
</ul>
<div class="tip">💡 Projeto: API de pedidos com Minimal API + EF Core + JWT + FluentValidation + testes com WebApplicationFactory. Este é o case "engenharia .NET" que empresas contratam — backend completo, testado e documentado.</div>`
    },
    {
      id: 'cs-11', title: 'C# Sênior: SOLID e arquitetura', minutes: 26, level: 'sênior',
      videoSearch: 'solid principles csharp architecture',
      content: `
<h2>SOLID: os 5 princípios que explicam código limpo</h2>
<pre>S — Single Responsibility: 1 classe, 1 motivo p/ mudar
    (Pedido calcula total; NOTIFICA; PERSISTE = 3 classes)
O — Open/Closed: aberto p/ extensão, fechado p/ modificação
    (nova forma de desconto = nova classe, não if/else)
L — Liskov: subtipo substitui base sem quebrar contrato
    (Quadro herda Retângulo mas quebra área? → viola L)
I — Interface Segregation: interfaces específicas &gt; 1 gigante
    (IPrinter com Print+Scan+Fax → implementa só o que usa?)
D — Dependency Inversion: dependa de ABSTRAÇÃO, não concreto
    (Serviço depende de IRepository, não SqlRepository)</pre>
<h2>Camadas (a arquitetura que escala)</h2>
<pre>Domain: entidades, regras, invariantes (ZERO dependência)
Application: casos de uso, interfaces, orquestração
Infrastructure: EF Core, HTTP, filas (implementa interfaces)
Presentation: API/CLI/UI (chama Application)
→ dependências apontam pro Domain (Dependency Rule)
  Clean Architecture / Onion / Hexagonal: nomes diferentes,
  mesmo princípio</pre>
<h2>CQRS resumido</h2>
<pre>Command (escreve, muda estado) × Query (lê, não muda)
  → separar repositories/serviços por C e Q
  → leitura pode ser otimizada separadamente (views, cache)
MediatR: mediator pattern (desacopla chamador × handler)</pre>
<h2>Repository × Unit of Work</h2>
<pre>Repository: abstrai coleção (Save/Get/Find) — testável
Unit of Work: transação lógica (commit 1x no fim)
  EF DbContext JÁ é UoW — não reinvente por cima sem razão
→ em projetos pequenos: DbContext direto + repositório
  só onde abstração paga (troca de banco, mocks)</pre>
<h2>Padrões .NET que valem</h2>
<ul>
<li>Options pattern: IOptions&lt;Config&gt; (appsettings tipado)</li>
<li>Hosted Service: BackgroundService (jobs dentro do app)</li>
<li>Pipeline behavior (MediatR): logging/validation transversal</li>
<li>Result pattern: Result&lt;T&gt; em vez de exceptions p/ fluxo esperado</li>
<li>Mapster/AutoMapper: mapeamento entity↔DTO (com critério)</li>
</ul>
<h2>Code review sênior .NET</h2>
<ol>
<li>Async correto (sem .Result, CancellationToken propagado)</li>
<li>DI: lifetime certo (Scoped p/ DbContext!)</li>
<li>EF: N+1? Projeção? Migration segura?</li>
<li>Testes: o código novo tem rede (unit + integration)?</li>
<li>Domain: regra de negócio vazou pro controller?</li>
</ol>
<div class="tip">💡 Teste definitivo: sua API aguenta (1) novo requisito sem tocar código existente (O), (2) troca de banco sem tocar domínio (D), (3) teste unitário sem mock de framework (S)? Se sim, SOLID está vivo no seu código.</div>`
    },
    {
      id: 'cs-12', title: 'C# Sênior: performance, memória e projeto final', minutes: 28, level: 'sênior',
      content: `
<h2>Performance .NET: onde o tempo vai</h2>
<pre>Medição ANTES: BenchmarkDotNet (o padrão)
  [MemoryDiagnoser] — allocs por operação
  comparação justa: mesmo hardware, warmup, isPrimary
  → sem benchmark, otimização é reza</pre>
<h2>Allocations: o vilão silencioso</h2>
<pre>GC pressure: cada alloc vai pro heap → GC pausa
  string concat em loop: N alocações → StringBuilder (1)
  boxed value types: object x = 5 ( boxing )
  LINQ em hot path: iterators alocam (considere for/struct)
  struct onde possível: record struct, Span&lt;T&gt;
  ArrayPool: reuse de buffers grandes</pre>
<h2>Span&lt;T&gt; e Memory&lt;T&gt;: views sem cópia</h2>
<pre>Span&lt;byte&gt; s = stackalloc byte[256];  // stack, sem GC
Memory&lt;T&gt; para campos (ref struct não serializável)
  → parsing rápido (System.Text.Json usa por baixo)
string.Contains/Replace com Span: sem substring intermediária</pre>
<h2>stackalloc e value types</h2>
<pre>stackalloc: buffer na stack (função-local, sem GC)
  → seguro só dentro do escopo (ref struct garante)
enum/struct pequenos: evitam heap
  → Dictionary&lt;int,V&gt; tem overhead por entry (hash+bucket)</pre>
<h2>GC: o que saber</h2>
<pre>Server GC: múltiplas gerações paralelas (servidor)
Workstation GC: desktop (latência)
Gen0/1/2: promoção por sobrevivência
  → LOH (Large Object Heap &gt;85KB): fragmentação
    GC.Collect em LOH é caro; reuse com ArrayPool
P/Invoke e unsafe: interop com nativo (zero-copy
  mas responsabilidade manual — último recurso)</pre>
<h2>Native AOT (o presente do .NET 8)</h2>
<pre>dotnet publish -p:PublishAot=true
  → binário nativo: startup ms, memória mínima,
    sem JIT — serverless/microservice/clis
  → limitações: reflection/source-gen, dynamic
  → System.Text.Json source-gen, DI no startup</pre>
<h2>PROJETO FINAL SÊNIOR .NET</h2>
<pre>API de alta performance (.NET 8):
  1. Minimal API + clean architecture (Domain/App/Infra)
  2. EF Core + Postgres (Testcontainers nos testes)
  3. JWT auth + FluentValidation + ProblemDetails
  4. Cache: MemoryCache + Redis (invalidação por tag)
  5. Background: HostedService processando fila
  6. Observabilidade: Serilog estruturado + OpenTelemetry
  7. Tests: unit (domain puro) + integration + load (k6)
  8. Benchmark: BenchmarkDotNet das operações quentes
  9. Docker multi-stage + CI (GitHub Actions)
  10. README: ADRs + decisões + números do benchmark</pre>
<div class="tip">💡 Formatura .NET: o projeto acima com benchmark documentado é o portfólio que abre entrevista sênior. A régua: você mostra o código, explica cada decisão (por que record, por que CQRS ou não, por que cache ali) e apresenta os números. Isso é engenharia — o resto é sintaxe.</div>`
    }
  ]
};