/* Aulas completas (deep) — Python: Do Zero à Faculdade
   DEEP_CONTENT_25 = py-17 .. py-24 (3º Semestre — Avançado: Algoritmos, Estruturas de Dados, Tipagem, Concorrência, SQLite, FastAPI, Ciência de Dados, Automação e Projeto, Dias 151–225). */
const DEEP_CONTENT_25 = {

'py-17': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 151–159 de 300 · Nível: avançado · Pré-requisito: Aulas 01–16 (lógica, funções, coleções, POO e testes). <strong>Nesta aula, você vai aprender</strong> a medir o custo dos algoritmos com notação Big-O, implementar busca linear e busca binária, comparar algoritmos de ordenação, escrever funções recursivas com caso base e memoização e escolher a estrutura de dados certa para cada problema. Isso importa porque, a partir de agora, não basta o código funcionar: ele precisa funcionar em escala — e é exatamente isso que separa um programador iniciante de um profissional aprovado em entrevistas e provas de faculdade.</p>
<h2>Por que complexidade importa mais que cronômetro</h2>
<p>Iniciantes medem qualidade de código pelo tempo que o programa levou para rodar no próprio notebook. Isso engana: em uma entrada pequena, um algoritmo O(n²) pode ser mais rápido que um O(n log n) por causa de constantes; em uma entrada cem vezes maior, ele se torna inviável. A <strong>análise assintótica</strong> descreve como o custo cresce quando o tamanho da entrada <code>n</code> tende ao infinito, ignorando constantes e termos menores. Dizemos que uma função é <code>O(f(n))</code> quando, para n grande o bastante, o tempo (ou a memória) é limitado por uma constante vezes f(n).</p>
<p>As classes que aparecem o tempo todo na prática são: <code>O(1)</code> — acesso por índice em lista, busca em dicionário ou conjunto; <code>O(log n)</code> — busca binária, operações em heap e em árvores balanceadas; <code>O(n)</code> — percorrer uma lista uma vez; <code>O(n log n)</code> — ordenação eficiente (Timsort, merge sort); <code>O(n²)</code> — dois laços aninhados; <code>O(2^n)</code> — força bruta sobre subconjuntos. A regra de bolso: laços sequenciais somam, laços aninhados multiplicam, e fatores constantes não mudam a classe — <code>O(2n)</code> é <code>O(n)</code>. Big-O esconde constantes — por isso o <code>sorted</code> em C vence, na prática, um merge sort escrito em Python puro.</p>
<h2>Busca linear e busca binária</h2>
<p>A <strong>busca linear</strong> percorre a sequência item a item até encontrar o alvo; funciona em qualquer coleção, ordenada ou não, e custa O(n). A <strong>busca binária</strong> exige uma sequência <em>ordenada</em>: compara o alvo com o elemento central, descarta metade a cada passo e por isso faz no máximo cerca de <code>log2(n)</code> comparações — em uma lista de um milhão de itens, 20 comparações. É a diferença entre um segundo e microssegundos em produção.</p>
<pre># complexidade.py — busca linear x busca binária
import time

def busca_linear(lista, alvo):
    for i, valor in enumerate(lista):
        if valor == alvo:
            return i
    return -1

def busca_binaria(lista, alvo):
    inicio, fim = 0, len(lista) - 1
    while inicio &lt;= fim:
        meio = (inicio + fim) // 2
        if lista[meio] == alvo:
            return meio
        if lista[meio] &lt; alvo:
            inicio = meio + 1          # o alvo só pode estar à direita
        else:
            fim = meio - 1             # o alvo só pode estar à esquerda
    return -1

dados = list(range(1_000_000))
t0 = time.perf_counter()
print(busca_linear(dados, 999_999))    # 999999 — percorreu 1 milhão de itens
t1 = time.perf_counter()
print(busca_binaria(dados, 999_999))   # 999999 — cerca de 20 comparações
t2 = time.perf_counter()
print(f"linear: {t1 - t0:.4f}s | binária: {t2 - t1:.6f}s")</pre>
<p>Na biblioteca padrão, a busca binária já vem implementada no módulo <code>bisect</code>: use-o em código real e implemente a versão manual apenas para estudar. Se a lista for ordenada uma única vez e consultada muitas vezes, ordenar (O(n log n)) e buscar em O(log n) compensa; se você consultar apenas uma vez, a busca linear evita o custo de ordenar.</p>
<h2>Ordenação: do bubble sort ao Timsort</h2>
<p>Estudamos ordenação para aprender a raciocinar sobre invariantes e complexidade, não para reimplementá-la no trabalho. O <strong>bubble sort</strong> compara vizinhos e troca até nada mais precisar mudar: O(n²) no pior caso, mas O(n) se a lista já estiver ordenada com a otimização de parada antecipada. O <strong>insertion sort</strong> constrói a parte ordenada inserindo cada item no lugar certo; também é O(n²), porém excelente para listas pequenas ou quase ordenadas. O <strong>merge sort</strong> divide a lista ao meio, ordena cada metade recursivamente e intercala as duas em O(n) — total O(n log n), estável, mas com O(n) de memória extra.</p>
<pre># ordenacao.py — merge sort: dividir, ordenar e intercalar
def intercalar(esq, dir_):
    resultado, i, j = [], 0, 0
    while i &lt; len(esq) and j &lt; len(dir_):
        if esq[i] &lt;= dir_[j]:       # &lt;= mantém a estabilidade
            resultado.append(esq[i])
            i += 1
        else:
            resultado.append(dir_[j])
            j += 1
    resultado.extend(esq[i:])
    resultado.extend(dir_[j:])
    return resultado

def merge_sort(lista):
    if len(lista) &lt;= 1:             # caso base: 0 ou 1 item já está ordenado
        return lista
    meio = len(lista) // 2
    esquerda = merge_sort(lista[:meio])
    direita = merge_sort(lista[meio:])
    return intercalar(esquerda, direita)

print(merge_sort([5, 2, 9, 1, 5, 6]))    # [1, 2, 5, 5, 6, 9]
print(merge_sort([3, 1, 2]))             # [1, 2, 3]</pre>
<p>No dia a dia usamos <code>sorted()</code> e <code>list.sort()</code>, que rodam o <strong>Timsort</strong> — híbrido de merge sort com insertion sort, estável, O(n log n) no pior caso. Estabilidade significa que elementos com a mesma chave mantêm a ordem original; por isso ordenar por dois critérios pode ser feito com uma única chamada usando tupla na função <code>key</code>, que é chamada uma vez por elemento.</p>
<pre># ordenacao_embutida.py — o jeito pythônico (Timsort: O(n log n) e estável)
alunos = [
    {"nome": "Ana", "nota": 8.5},
    {"nome": "Bruno", "nota": 9.0},
    {"nome": "Carla", "nota": 8.5},
]
por_nota = sorted(alunos, key=lambda a: a["nota"])
por_dois_campos = sorted(alunos, key=lambda a: (-a["nota"], a["nome"]))
print([a["nome"] for a in por_nota])          # ['Ana', 'Carla', 'Bruno'] — empate preservado
print([a["nome"] for a in por_dois_campos])   # ['Bruno', 'Ana', 'Carla']</pre>
<h2>Recursão: pensar em casos, não em laços</h2>
<p>Uma função recursiva resolve um problema chamando a si mesma em uma versão menor dele. Todo código recursivo correto tem <strong>caso base</strong> (quando parar), <strong>passo recursivo</strong> (chamada com entrada reduzida) e <strong>progresso</strong> até o caso base. Cada chamada ocupa um quadro na pilha de execução, limitada a cerca de 1000 chamadas por padrão (<code>sys.getrecursionlimit()</code>).</p>
<pre># recursao.py — caso base, passo recursivo e memoização
from functools import lru_cache
import sys

def fatorial(n):
    if n &lt; 0:
        raise ValueError("n precisa ser não negativo")
    if n &lt;= 1:                   # caso base
        return 1
    return n * fatorial(n - 1)   # passo recursivo

@lru_cache(maxsize=None)
def fib(n):
    if n &lt; 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fatorial(5))        # 120
print(fib(50))            # 12586269025 — instantâneo graças à memoização
print(fib.cache_info())   # CacheInfo(hits=48, misses=51, maxsize=None, currsize=51)
print(sys.getrecursionlimit())   # 1000 — limite padrão da pilha de chamadas</pre>
<p>Sem memoização, <code>fib(50)</code> faria mais de 40 bilhões de chamadas porque recalcula os mesmos valores exponencialmente (O(2^n)). Com <code>@lru_cache</code>, cada valor é calculado uma vez e as chamadas repetidas viram consultas O(1) ao cache: tempo O(n). A versão iterativa é ainda mais econômica e preferível quando o problema é linear; a recursão brilha em estruturas naturalmente recursivas — árvores, grafos, dividir para conquistar — e quando a profundidade é pequena.</p>
<h2>Trocar espaço por tempo: escolhendo a estrutura certa</h2>
<p>Big-O também explica por que escolher <code>list</code>, <code>set</code> ou <code>dict</code> muda completamente o desempenho. Procurar um item em uma lista custa O(n) porque o Python compara elemento por elemento; em um conjunto ou dicionário custa O(1) <em>em média</em>, porque o hash leva direto ao balde onde o item deveria estar. Em troca, conjuntos e dicionários gastam mais memória e exigem elementos hashable (imutáveis). Na dúvida entre “funciona” e “escala”, prefira a estrutura com a melhor complexidade assintótica e meça com dados reais.</p>
<pre># tradeoff.py — usar a estrutura certa muda a complexidade
def duplicados_lento(lista):
    duplicados = []
    for i, x in enumerate(lista):
        if x in lista[:i]:          # in em lista é O(n) e o fatiamento também: total O(n²)
            duplicados.append(x)
    return duplicados

def duplicados_rapido(lista):
    vistos, duplicados = set(), set()
    for x in lista:                 # in em set é O(1) em média: total O(n)
        if x in vistos:
            duplicados.add(x)
        vistos.add(x)
    return sorted(duplicados)

dados = [i % 5000 for i in range(20_000)]
print(duplicados_lento(dados)[:5])    # roda, mas demora dezenas de vezes mais
print(duplicados_rapido(dados)[:5])   # mesmo resultado, instantâneo</pre>
<h2>Laboratório da aula (Dias 156–157)</h2>
<ol>
<li>Implemente <code>busca_binaria</code> e teste com listas de 0, 1, 2 e 15 elementos, além de alvos ausentes; compare com <code>bisect.bisect_left</code>.</li>
<li>Escreva uma função que conte quantas comparações a busca binária fez para encontrar um alvo em uma lista de 1.000.000 de itens e confirme que o resultado é próximo de 20.</li>
<li>Meça com <code>time.perf_counter()</code> o bubble sort, o insertion sort e o <code>sorted</code> para listas de 500, 1.000 e 2.000 inteiros aleatórios; registre os tempos em uma tabela e explique o crescimento.</li>
<li>Implemente <code>fatorial</code> de forma iterativa e recursiva e compare as duas para n = 5, 10 e 20.</li>
<li>Escreva <code>fib(n)</code> sem memoização e cronometre n = 25, 30 e 35; depois repita com <code>@lru_cache</code> e explique a diferença com suas palavras.</li>
<li>Escreva uma função recursiva <code>soma_lista(lista)</code> com caso base na lista vazia e teste com listas de 100, 500 e 2.000 elementos; o que acontece com 5.000?</li>
<li>Dada uma lista de 100.000 inteiros entre 0 e 9.999, conte as ocorrências de cada valor usando <code>list.count</code> (lento) e <code>collections.Counter</code> (rápido), comparando os tempos.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Usar busca binária em lista desordenada e concluir que “a busca binária não funciona”.</li>
<li>Não mover <code>inicio</code> ou <code>fim</code> corretamente nos limites e entrar em laço infinito.</li>
<li>Esquecer o caso base ou não reduzir o problema, provocando <code>RecursionError</code>.</li>
<li>Aplicar <code>@lru_cache</code> em funções que recebem listas ou dicionários: argumentos precisam ser hashable.</li>
<li>Escrever <code>if x in lista</code> dentro de um laço sobre a mesma lista e achar que o custo é “só um if”.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 18 quando:</strong> (1) identificar a classe Big-O de um trecho de código simples; (2) explicar por que a busca binária exige ordem e por que é O(log n); (3) justificar o uso de <code>sorted(key=...)</code> em vez de algoritmos manuais; (4) escrever uma recursão com caso base e saber quando memoizar; (5) escolher entre lista, set e dict pensando em complexidade. Na próxima aula: estruturas de dados na prática — pilhas, filas, deque, heaps, árvores e grafos, com implementações completas e exercícios de modelagem.</div>`,
'py-18': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 160–168 de 300 · Nível: avançado · Pré-requisito: Aula 17. <strong>Nesta aula, você vai aprender</strong> a implementar e usar as estruturas de dados que sustentam os algoritmos reais: pilhas (LIFO), filas (FIFO) e <code>deque</code>, filas de prioridade com heap, árvores binárias de busca e grafos com percursos em largura (BFS) e em profundidade (DFS). Isso importa porque escolher a estrutura errada transforma um programa O(n) em O(n²): saber qual usar — e por quê — é o que diferencia quem decora código de quem projeta soluções.</p>
<h2>Estruturas de dados são decisões de projeto</h2>
<p>Uma estrutura de dados organiza a memória para que certas operações fiquem baratas. Não existe estrutura “melhor” em abstrato: existe a adequada às operações que o seu problema repete mais. Antes de codar, pergunte: preciso inserir e remover nas duas pontas? Do menor elemento repetidamente? Responder “já vi isso antes?” em tempo constante? Representar relações? As respostas apontam para <code>deque</code>, <code>heapq</code>, <code>set</code> ou grafos. E o que define uma pilha é o contrato (entra e sai pelo topo), não o tipo interno: ela pode ser uma simples <code>list</code>.</p>
<h2>Pilha (stack): o último que entra é o primeiro que sai</h2>
<p>A <strong>pilha</strong> segue a regra <strong>LIFO</strong> (<em>Last In, First Out</em>): o último elemento inserido é o primeiro removido. As operações são <code>push</code> (inserir no topo), <code>pop</code> (remover do topo) e <code>peek</code> (espiar o topo), todas O(1) com <code>list.append</code> e <code>list.pop</code> sem argumento. Pilhas aparecem em desfazer/refazer de editores, avaliação de expressões, verificação de parênteses e no percurso DFS de grafos.</p>
<pre># pilha.py — LIFO: o último que entra é o primeiro que sai
def parenteses_balanceados(expressao):
    pilha = []
    pares = {")": "(", "]": "[", "}": "{"}
    for ch in expressao:
        if ch in "([{":
            pilha.append(ch)                 # push
        elif ch in ")]}":
            if not pilha or pilha.pop() != pares[ch]:
                return False                 # fechou sem abrir ou fechou o errado
    return not pilha                         # sobrou algo aberto? então é falso

print(parenteses_balanceados("([{}])"))       # True
print(parenteses_balanceados("([{a + b}])"))  # False</pre>
<h2>Fila (queue) e deque: o primeiro que entra é o primeiro que sai</h2>
<p>A <strong>fila</strong> segue <strong>FIFO</strong> (<em>First In, First Out</em>): quem chega primeiro é atendido primeiro. Em Python, a forma correta de implementar fila é com <code>collections.deque</code> (<em>double-ended queue</em>), que oferece <code>append</code>, <code>appendleft</code>, <code>pop</code> e <code>popleft</code> em O(1). O erro clássico é usar <code>list.pop(0)</code>: remover o primeiro item de uma lista obriga o Python a deslocar todos os outros para a esquerda, custo O(n) por remoção — em uma fila com 100 mil itens, isso vira O(n²). Filas aparecem em buffers de impressão, escalonamento de processos, atendimento e, principalmente, na busca em largura (BFS).</p>
<pre># fila.py — FIFO com collections.deque: O(1) nas duas pontas
from collections import deque

fila = deque()
fila.append("Ana")        # entra no fim
fila.append("Bruno")
fila.append("Carla")
print(fila.popleft())     # Ana — sai do início
fila.appendleft("Davi")   # fura fila (também O(1))
fila.rotate(-1)           # gira: o primeiro vai para o fim
print(list(fila))         # ['Bruno', 'Carla', 'Davi']
print(fila[0], fila[-1])  # acesso às pontas em O(1)

# Nunca faça fila.pop(0) em listas grandes: é O(n) a cada remoção!</pre>
<h2>Heap e fila de prioridade: o menor sempre na frente</h2>
<p>Uma <strong>fila de prioridade</strong> atende pelo item mais urgente, não por ordem de chegada. O módulo <code>heapq</code> implementa um <em>min-heap</em> sobre uma lista: o menor elemento fica na posição 0, e <code>heappush</code>/<code>heappop</code> custam O(log n), enquanto consultar o mínimo é O(1). Guardamos tuplas <code>(prioridade, dado)</code>: o heap compara pelo primeiro campo e, em empate, pelo segundo. Heaps são a base do algoritmo de Dijkstra, de agendadores e de problemas de “top k” (<code>heapq.nlargest</code>/<code>nsmallest</code>).</p>
<pre># prioridade.py — heapq: fila de prioridade com min-heap
import heapq

consultas = []
heapq.heappush(consultas, (3, "exame de sangue"))
heapq.heappush(consultas, (1, "dor no peito"))
heapq.heappush(consultas, (2, "fratura no braço"))
while consultas:
    prioridade, descricao = heapq.heappop(consultas)
    print(prioridade, descricao)     # 1, 2, 3 — menor número = mais urgente

# Quer o maior primeiro? Use prioridade negativa:
tarefas = [(5, "estudar"), (2, "dormir"), (9, "projeto")]
maior_primeiro = [(-p, t) for p, t in tarefas]
heapq.heapify(maior_primeiro)        # transforma a lista em heap em O(n)
print(heapq.heappop(maior_primeiro)) # (-9, 'projeto')
notas = [7.5, 9.0, 6.0, 10.0, 8.0, 4.5]
print(heapq.nlargest(3, notas))      # [10.0, 9.0, 8.0] — top 3 sem ordenar tudo</pre>
<h2>Árvores binárias e árvores binárias de busca</h2>
<p>Uma <strong>árvore</strong> é uma estrutura hierárquica de nós ligados por arestas, sem ciclos. Na <strong>árvore binária</strong>, cada nó tem no máximo dois filhos; chamamos de <strong>raiz</strong> o nó do topo, <strong>folha</strong> o nó sem filhos, e <strong>altura</strong> o número de níveis. Uma <strong>árvore binária de busca (BST)</strong> impõe a regra: tudo à esquerda de um nó é menor, tudo à direita é maior. Isso torna busca e inserção O(log n) quando a árvore está equilibrada — e O(n), na prática uma lista ligada, quando inserimos valores já ordenados e ela degenera. O percurso <strong>em ordem</strong> (esquerda, nó, direita) visita os valores em ordem crescente.</p>
<pre># arvore.py — árvore binária de busca (BST) em Python puro
class No:
    def __init__(self, valor):
        self.valor = valor
        self.esquerda = None
        self.direita = None

def inserir(raiz, valor):
    if raiz is None:
        return No(valor)
    if valor &lt; raiz.valor:
        raiz.esquerda = inserir(raiz.esquerda, valor)
    elif valor &gt; raiz.valor:
        raiz.direita = inserir(raiz.direita, valor)
    return raiz                      # duplicados são ignorados aqui

def em_ordem(raiz, saida=None):
    if saida is None:
        saida = []
    if raiz:
        em_ordem(raiz.esquerda, saida)
        saida.append(raiz.valor)
        em_ordem(raiz.direita, saida)
    return saida

raiz = None
for v in [50, 30, 70, 20, 40, 60, 80]:
    raiz = inserir(raiz, v)
print(em_ordem(raiz))            # [20, 30, 40, 50, 60, 70, 80] — sempre ordenado!</pre>
<h2>Grafos: vértices, arestas e percursos</h2>
<p>Um <strong>grafo</strong> modela relações: cidades ligadas por estradas, pessoas em redes sociais, páginas apontando umas para as outras. É um par (V, E) de vértices e arestas, direcionado ou não, com ou sem pesos. A representação mais usada é a <strong>lista de adjacência</strong> — um dicionário em que cada vértice aponta para a lista de vizinhos —, que ocupa O(V + E) de memória; a <strong>matriz de adjacência</strong> ocupa O(V²) e só vale a pena em grafos densos. Dois percursos são fundamentais: a <strong>BFS</strong> (busca em largura), que usa fila e encontra o caminho mais curto em número de arestas em grafos não ponderados; e a <strong>DFS</strong> (busca em profundidade), que usa pilha/recursão e serve para detectar ciclos, componentes conexos e ordenação topológica.</p>
<pre># grafo.py — lista de adjacência, BFS (fila) e DFS (pilha)
from collections import deque

grafo = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D", "E"],
    "D": ["F"],
    "E": ["F"],
    "F": [],
}

def bfs(inicio):
    visitados, ordem, fila = {inicio}, [], deque([inicio])
    while fila:
        atual = fila.popleft()
        ordem.append(atual)
        for vizinho in grafo[atual]:
            if vizinho not in visitados:
                visitados.add(vizinho)       # marque ao ENFILEIRAR, não ao desenfileirar
                fila.append(vizinho)
    return ordem

def dfs(inicio):
    visitados, ordem, pilha = set(), [], [inicio]
    while pilha:
        atual = pilha.pop()
        if atual in visitados:
            continue
        visitados.add(atual)
        ordem.append(atual)
        pilha.extend(reversed(grafo[atual]))  # ordem alfabética de visita
    return ordem

print("BFS:", bfs("A"))   # BFS: ['A', 'B', 'C', 'D', 'E', 'F']
print("DFS:", dfs("A"))   # DFS: ['A', 'B', 'D', 'F', 'C', 'E']</pre>
<p>Para reconstruir o <em>caminho</em> na BFS, guardamos um dicionário de pais (<code>pai[vizinho] = atual</code>) e voltamos do destino até a origem. Cada vértice entra e sai da fila uma vez e cada aresta é examinada uma vez, então BFS e DFS são O(V + E). Em grafos com pesos, é preciso Dijkstra (heap de prioridade) ou Bellman-Ford (pesos negativos); o pacote <code>networkx</code> já traz tudo implementado, mas entender o mecanismo é o que permite depurar e adaptar.</p>
<ul>
<li><strong>Pilha:</strong> histórico, desfazer, parênteses, DFS, avaliação de expressões; <strong>fila / deque:</strong> BFS, buffers, agendamento, janelas deslizantes.</li>
<li><strong>Heap:</strong> prioridades, top-k, Dijkstra; <strong>BST:</strong> busca ordenada e índices de banco de dados.</li>
<li><strong>Grafo:</strong> redes sociais, mapas, dependências entre disciplinas ou pacotes, rotas.</li>
</ul>
<h2>Laboratório da aula (Dias 165–166)</h2>
<ol>
<li>Crie uma classe <code>Pilha</code> com <code>push</code>, <code>pop</code>, <code>peek</code>, <code>esta_vazia</code> e <code>tamanho</code> e avalie a expressão pós-fixada <code>["5", "1", "2", "+", "4", "*", "+", "3", "-"]</code> (resultado: 14): número empilha; operador desempilha dois e empilha o resultado.</li>
<li>Simule uma fila de banco com <code>deque</code>: cinco clientes chegam, dois são atendidos, o último desiste (<code>pop</code>) e mais dois entram; mostre a fila a cada passo.</li>
<li>Use <code>heapq</code> para atender seis tarefas com prazos 4, 1, 7, 2, 9 e 3 e imprima a ordem de execução; em seguida use <code>heapq.nlargest(3, ...)</code> em uma lista de 20 notas.</li>
<li>Construa uma BST inserindo 15 valores em ordem aleatória e depois os mesmos em ordem crescente; implemente <code>altura(raiz)</code> recursivamente e compare as duas árvores.</li>
<li>Implemente <code>caminho_mais_curto(grafo, origem, destino)</code> com BFS e dicionário de pais, testando no grafo da aula um caminho de “A” até “F”.</li>
<li>Escreva uma função que conte os componentes conexos de um grafo não direcionado usando DFS.</li>
<li>Compare o tempo de esvaziar uma lista de 100.000 itens com <code>pop(0)</code> e um <code>deque</code> com <code>popleft()</code>, e registre os tempos no caderno.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Usar <code>list.pop(0)</code> como fila e não entender a lentidão com muitas remoções.</li>
<li>Empilhar <code>(prioridade, objeto)</code> em heap com objetos não comparáveis quando as prioridades empatam; use um contador de desempate.</li>
<li>Esquecer <code>if raiz is None</code> na recursão de árvore, gerando <code>AttributeError</code>.</li>
<li>Percorrer grafos sem marcar visitados e entrar em loop infinito com ciclos.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 19 quando:</strong> (1) escolher entre pilha, fila, deque e heap justificando com a complexidade; (2) implementar parênteses balanceados e RPN com pilha; (3) explicar por que <code>deque</code> é O(1) e <code>list.pop(0)</code> é O(n); (4) implementar busca e percurso em ordem em uma BST; (5) escrever BFS e DFS a partir de lista de adjacência e reconstruir um caminho. Na próxima aula: tipagem estática com type hints e mypy, boas práticas do PEP 8/20 e arquitetura de projetos profissionais.</div>`,
'py-19': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 169–178 de 300 · Nível: avançado · Pré-requisito: Aulas 17 e 18 e a POO do 2º Semestre. <strong>Nesta aula, você vai aprender</strong> a anotar tipos com type hints (sintaxe moderna <code>X | None</code>, genéricos, <code>TypedDict</code>, <code>Protocol</code> e <code>dataclasses</code>), a rodar o verificador <code>mypy</code>, a aplicar as regras do PEP 8 e a filosofia do PEP 20 e a organizar um projeto Python em camadas com <em>src layout</em>. Isso importa porque código profissional é lido por pessoas, verificado por ferramentas e mantido por anos: tipos e arquitetura são o contrato que impede o projeto de virar um monte de scripts soltos.</p>
<h2>PEP 20 e PEP 8: as regras que todo projeto Python respeita</h2>
<p>O <strong>PEP 20</strong> (Zen of Python) resume a filosofia da linguagem em 19 aforismos que você lê rodando <code>python -m this</code>: “bonito é melhor que feio”, “explícito é melhor que implícito”, “simples é melhor que complexo”, “legibilidade conta”. O <strong>PEP 8</strong> transforma essa filosofia em regras concretas: indentação de 4 espaços, linhas de até 79 caracteres (88 em projetos que usam Black), <code>snake_case</code> para funções e variáveis, <code>PascalCase</code> para classes, <code>UPPER_CASE</code> para constantes, imports no topo agrupados em biblioteca padrão, terceiros e locais, duas linhas em branco entre definições de nível superior e uma entre métodos. Ferramentas como <code>ruff</code> e <code>black</code> corrigem estilo automaticamente — adote-as em vez de discutir espaços em revisão de código.</p>
<pre># antes.py — viola várias regras do PEP 8
import os,sys
def calculaMedia(a,b,c):
  x=(a+b+c)/3
  if x&gt;=7: return "aprovado"
  else: return "reprovado"

# depois.py — PEP 8: imports separados, snake_case, espaços, constante
import os
import sys

MEDIA_APROVACAO = 7.0

def calcula_media(nota1: float, nota2: float, nota3: float) -&gt; float:
    return (nota1 + nota2 + nota3) / 3

def situacao(media: float) -&gt; str:
    return "aprovado" if media &gt;= MEDIA_APROVACAO else "reprovado"</pre>
<h2>Type hints: documentação que as ferramentas entendem</h2>
<p>Python continua dinâmico em tempo de execução: uma anotação como <code>notas: list[float]</code> não impede passar uma lista de strings. O que o <em>type hint</em> faz é declarar a intenção para editores, para o <code>mypy</code> e para quem lê o código. Do Python 3.9 em diante usamos os tipos embutidos como genéricos (<code>list[int]</code>, <code>dict[str, float]</code>) e, do 3.10 em diante, a barra vertical no lugar de <code>Optional</code> e <code>Union</code>: <code>str | None</code> significa “string ou None”. Anote primeiro as funções públicas — parâmetros e retorno —, porque são a fronteira do seu módulo com o resto do sistema.</p>
<pre># tipagem.py — type hints básicos (funcionam em Python 3.10+)
from typing import Optional

def media(notas: list[float]) -&gt; float:
    if not notas:
        raise ValueError("lista vazia")
    return sum(notas) / len(notas)

def buscar_aluno(alunos: dict[str, float], nome: str) -&gt; Optional[float]:
    return alunos.get(nome)          # equivale a: float | None

def resumo(nome: str, notas: list[float] | None = None) -&gt; str:
    if notas is None:
        return f"{nome}: sem notas"
    return f"{nome}: média {media(notas):.1f}"

print(media([7.5, 8.0, 9.5]))                 # 8.333333333333334
print(buscar_aluno({"Ana": 9.0}, "Bia"))      # None
print(resumo("Ana", [8.0, 9.0]))              # Ana: média 8.5
print(resumo("Bruno"))                        # Bruno: sem notas
# media(["7", "8"]) roda, mas o mypy acusa: List item 0 has incompatible type "str"</pre>
<h2>Tipos compostos, contratos e dataclasses</h2>
<p>Três recursos cobrem a maioria dos casos reais. <code>TypedDict</code> descreve dicionários com chaves e tipos fixos — útil para payloads de API e registros — sem o custo de uma classe. <code>Protocol</code> define tipagem estrutural: qualquer classe que tenha o método <code>enviar(destinatario, mensagem) -&gt; bool</code> satisfaz o contrato <code>Notificador</code>, sem herança (é o <em>duck typing</em> verificado estaticamente). E <code>@dataclass</code> gera <code>__init__</code>, <code>__repr__</code> e <code>__eq__</code> a partir dos campos; com <code>frozen=True</code> a instância fica imutável e hashable, ideal para valores de domínio. Para funções que recebem outras funções, use <code>Callable[[float], str]</code>; para coleções genéricas, <code>Iterable[T]</code>.</p>
<pre># contratos.py — TypedDict, Protocol e dataclass
from dataclasses import dataclass
from typing import Protocol, TypedDict

class AlunoDict(TypedDict):
    nome: str
    matricula: int
    cr: float

@dataclass(frozen=True)
class Disciplina:
    codigo: str
    nome: str
    carga_horaria: int = 60

class Notificador(Protocol):
    def enviar(self, destinatario: str, mensagem: str) -&gt; bool: ...

class EmailNotificador:
    def enviar(self, destinatario: str, mensagem: str) -&gt; bool:
        print(f"E-mail para {destinatario}: {mensagem}")
        return True

def avisar(notificador: Notificador, aluno: AlunoDict, texto: str) -&gt; None:
    if not notificador.enviar(aluno["nome"], texto):
        raise RuntimeError("falha no envio")

aluno: AlunoDict = {"nome": "ana@uni.br", "matricula": 2026001, "cr": 8.7}
avisar(EmailNotificador(), aluno, "Sua matrícula foi confirmada.")
print(Disciplina("MAT101", "Cálculo I"))</pre>
<pre># tipos_avancados.py — Callable, Literal, TypeVar e Iterable
from collections.abc import Callable, Iterable
from typing import Literal, TypeVar

T = TypeVar("T")
Status = Literal["ativo", "trancado", "formado"]

def maior_por(itens: Iterable[T], nota: Callable[[T], float]) -&gt; T:
    return max(itens, key=nota)

def resumo(status: Status) -&gt; str:
    return {"ativo": "Em curso", "trancado": "Trancado", "formado": "Concluído"}[status]

alunos = [{"nome": "Ana", "cr": 8.7}, {"nome": "Bruno", "cr": 9.1}]
print(maior_por(alunos, lambda a: a["cr"])["nome"])   # Bruno
print(resumo("ativo"))                                 # Em curso
# resumo("cancelado") → mypy acusa tipo inválido para o literal Status</pre>
<h2>mypy na prática: configuração e leitura de erros</h2>
<p>O <code>mypy</code> é um verificador estático: lê as anotações sem executar o programa e aponta incompatibilidades antes de o teste rodar. Instale no ambiente virtual, comece pelos módulos novos e configure o projeto no <code>pyproject.toml</code>. O modo <code>--strict</code> liga todas as checagens — funções sem anotação, <code>Any</code> implícito, retorno incompatível, acesso a atributo inexistente. Quando um erro for realmente um falso positivo de biblioteca sem stubs, use <code># type: ignore[codigo]</code> com justificativa; nunca espalhe <code>Any</code> ou <code>type: ignore</code> para “calar” o verificador, porque isso anula o valor da ferramenta.</p>
<pre># Terminal: instalar e rodar o verificador
pip install mypy
mypy --strict tipagem.py
# saída (exemplo):
# tipagem.py:22: error: List item 0 has incompatible type "str"; expected "float"  [list-item]
# Found 1 error in 1 file (checked 1 source file)

# pyproject.toml — configuração do verificador no projeto
[tool.mypy]
python_version = "3.12"
strict = true
warn_unused_ignores = true
warn_return_any = true
exclude = ["venv", "build"]

# Rodar no projeto inteiro (ou no CI antes do merge):
mypy src/</pre>
<h2>Arquitetura de projetos: separando responsabilidades</h2>
<p>Um projeto que cresce sem arquitetura vira um arquivo <code>main.py</code> de 2.000 linhas. A organização mínima profissional separa <strong>domínio</strong> (regras puras, sem I/O), <strong>repositório</strong> (leitura e escrita de dados: arquivo, SQLite, API), <strong>serviço</strong> (orquestra domínio e repositório) e <strong>interface</strong> (CLI, API HTTP ou tela). As dependências apontam sempre para dentro: o domínio não conhece banco nem FastAPI; o repositório é injetado no serviço, o que permite trocar arquivo por SQLite — e testar com um repositório falso em memória. O <em>src layout</em> (<code>src/pacote/</code>) evita que testes importem o projeto por acidente da pasta atual, e o <code>pyproject.toml</code> declara nome, versão, dependências e ferramentas.</p>
<pre># Estrutura recomendada (src layout)
# meu_projeto/
# ├── pyproject.toml
# ├── README.md
# ├── src/
# │   └── escola/
# │       ├── __init__.py
# │       ├── dominio.py      (dataclasses e regras puras)
# │       ├── repositorio.py  (acesso a dados)
# │       └── servico.py      (orquestra domínio + repositório)
# └── tests/
#     ├── test_dominio.py
#     └── test_servico.py

# dominio.py
from dataclasses import dataclass

@dataclass
class Aluno:
    nome: str
    notas: list[float]

    def media(self) -&gt; float:
        return sum(self.notas) / len(self.notas) if self.notas else 0.0

# servico.py
class BoletimService:
    def __init__(self, alunos: list[Aluno]) -&gt; None:
        self.alunos = alunos

    def aprovados(self, corte: float = 7.0) -&gt; list[str]:
        return [a.nome for a in self.alunos if a.media() &gt;= corte]</pre>
<h2>Laboratório da aula (Dias 174–175)</h2>
<ol>
<li>Rode <code>python -m this</code>, escolha três princípios e explique cada um com um exemplo de código seu que os respeita ou viola.</li>
<li>Anote com type hints as funções de uma agenda (adicionar, buscar, listar, remover) em <code>agenda_tipos.py</code>, usando <code>list</code>, <code>dict</code> e <code>| None</code>.</li>
<li>Instale o mypy, rode <code>mypy --strict agenda_tipos.py</code> e introduza dois erros propositais (retorno errado e parâmetro sem anotação); corrija até zerar.</li>
<li>Escreva <code>def primeiro_aprovado(notas: list[float]) -&gt; float | None</code> e trate o <code>None</code> antes de usar o valor; confirme que o mypy aceita o estreitamento de tipo.</li>
<li>Crie um <code>TypedDict</code> para aluno e uma <code>dataclass(frozen=True)</code> para disciplina; tente alterar um campo e reproduza o <code>FrozenInstanceError</code>.</li>
<li>Instale o <code>ruff</code> (ou <code>flake8</code>), rode em um arquivo bagunçado e registre cinco violações de PEP 8 diferentes que a ferramenta apontou.</li>
<li>Reorganize um script de mais de 80 linhas em <code>src/projeto/dominio.py</code>, <code>servico.py</code>, <code>repositorio.py</code> e <code>tests/</code>; rode <code>pytest</code> e <code>mypy src/</code>.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Achar que type hints validam dados em tempo de execução: <code>media(["7"])</code> continua rodando sem aviso do interpretador.</li>
<li>Anotar <code>str | None</code> e chamar <code>.upper()</code> sem verificar o <code>None</code> — o mypy aponta o erro antes de ele virar exceção.</li>
<li>Preencher tudo com <code>Any</code> ou <code># type: ignore</code> só para o verificador ficar quieto.</li>
<li>Misturar regra de negócio com SQL, arquivo e <code>print</code> no mesmo módulo, dificultando os testes.</li>
<li>Deixar imports no meio do arquivo, classes em <code>snake_case</code> e linhas gigantes “porque funciona”.</li>
<li>Rodar mypy só na entrega final: corrija os erros de tipo no mesmo dia em que escreve a função.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 20 quando:</strong> (1) aplicar PEP 8 com ajuda do ruff e explicar três princípios do PEP 20; (2) anotar funções e estruturas com tipos modernos; (3) rodar <code>mypy --strict</code> sabendo interpretar cada erro; (4) justificar quando usar <code>TypedDict</code>, <code>Protocol</code> e <code>dataclass</code>; (5) separar domínio, repositório, serviço e interface em um projeto pequeno. Na próxima aula: concorrência — threading, multiprocessing, asyncio e o GIL.</div>`,
'py-20': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 179–187 de 300 · Nível: avançado · Pré-requisito: Aulas 17–19. <strong>Nesta aula, você vai aprender</strong> a diferença entre concorrência e paralelismo, o que é o GIL e por que ele muda o jogo em Python, como usar <code>threading</code> e <code>ThreadPoolExecutor</code> com <code>Lock</code>, como obter paralelismo real de CPU com <code>multiprocessing</code> e como escrever código assíncrono com <code>asyncio</code> (event loop, <code>async/await</code> e <code>gather</code>). Isso importa porque quase todo sistema real espera rede, disco ou banco de dados — e escolher entre threads, processos e corrotinas evita tanto lentidão quanto bugs intermitentes.</p>
<h2>Concorrência, paralelismo e o GIL</h2>
<p><strong>Concorrência</strong> é lidar com várias tarefas ao mesmo tempo, alternando a execução; <strong>paralelismo</strong> é executar várias tarefas literalmente no mesmo instante, em núcleos diferentes. Em Python (CPython), o <strong>GIL</strong> (<em>Global Interpreter Lock</em>) é um mutex que permite a apenas uma thread executar bytecode por vez, mesmo em máquinas com 16 núcleos. Isso não torna threads inúteis: quando uma thread espera por rede, disco ou banco, ela libera o GIL e outra pode rodar — por isso threads (e <code>asyncio</code>) aceleram tarefas <strong>I/O-bound</strong>. Já tarefas <strong>CPU-bound</strong> (cálculo pesado em Python puro) não aceleram com threads: a solução é <code>multiprocessing</code>, que cria processos separados, cada um com seu próprio interpretador e seu próprio GIL.</p>
<ul>
<li><strong>I/O-bound:</strong> espera de rede, API, banco, arquivo — threads ou asyncio.</li>
<li><strong>CPU-bound:</strong> cálculo em Python puro, processamento de imagens, simulações — multiprocessing.</li>
<li><strong>Misto:</strong> separe as partes e combine (processos para calcular, asyncio para baixar).</li>
</ul>
<h2>threading: concorrência com Lock</h2>
<p>A forma mais direta de usar threads é <code>threading.Thread</code>, com <code>start()</code> para iniciar e <code>join()</code> para esperar terminar. Na prática, prefira a API de alto nível <code>concurrent.futures.ThreadPoolExecutor</code>: ela gerencia um pool de threads, devolve <code>Future</code>s e distribui tarefas com <code>submit</code> ou <code>map</code>. Sempre que várias threads alteram a mesma estrutura, você precisa de proteção: <code>+=</code> em um contador não é atômico (lê, soma, grava) e a troca de contexto no meio disso produz <strong>condição de corrida</strong>. O <code>threading.Lock</code>, usado com <code>with lock:</code>, garante exclusão mútua — e deve proteger apenas o trecho mínimo necessário, porque locks demais serializam o programa.</p>
<pre># threads.py — threading brilha em tarefas I/O-bound (espera de rede ou disco)
import time
from concurrent.futures import ThreadPoolExecutor

def baixar(nome: str, segundos: float) -&gt; str:
    time.sleep(segundos)               # simula a espera de rede
    return f"{nome} pronto em {segundos}s"

t0 = time.perf_counter()
sequencial = [baixar("site1", 1), baixar("site2", 1), baixar("site3", 1)]
print(f"sequencial: {time.perf_counter() - t0:.2f}s")     # ~3.00s

t0 = time.perf_counter()
with ThreadPoolExecutor(max_workers=3) as pool:
    futuros = [pool.submit(baixar, f"site{i}", 1) for i in range(1, 4)]
    resultados = [f.result() for f in futuros]
print(resultados)                                         # ['site1 pronto...', ...]
print(f"concorrente: {time.perf_counter() - t0:.2f}s")   # ~1.00s</pre>
<pre># corrida.py — condição de corrida e proteção com Lock
import threading

contador = 0
lock = threading.Lock()

def incrementar_sem_lock(n: int) -&gt; None:
    global contador
    for _ in range(n):
        contador += 1            # leitura + soma + escrita: não é atômico

def incrementar_com_lock(n: int) -&gt; None:
    global contador
    for _ in range(n):
        with lock:
            contador += 1

threads = [threading.Thread(target=incrementar_sem_lock, args=(100_000,)) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print("sem lock:", contador)    # imprevisível, quase sempre &lt; 400000

contador = 0
threads = [threading.Thread(target=incrementar_com_lock, args=(100_000,)) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()
print("com lock:", contador)    # 400000 sempre</pre>
<p>Além do <code>Lock</code>, a biblioteca oferece <code>RLock</code>, <code>Event</code>, <code>Semaphore</code> e <code>queue.Queue</code> (fila thread-safe para produtor/consumidor). Evite dois locks adquiridos em ordens diferentes: isso gera <strong>deadlock</strong>. Em geral é mais seguro fazer threads trabalharem com dados independentes e comunicarem por filas do que compartilharem listas.</p>
<h2>multiprocessing: paralelismo real para CPU</h2>
<p>O módulo <code>multiprocessing</code> cria processos independentes; o <code>Pool</code> distribui tarefas com <code>map</code> e coleta os resultados. Como cada processo tem memória própria, os argumentos e retornos precisam ser serializáveis (<em>pickle</em>) e há custo de criação de processos — vale a pena quando a tarefa é pesada. No Windows e no macOS, o processo filho reimporta o módulo principal: por isso o código que cria o <code>Pool</code> deve ficar dentro de <code>if __name__ == "__main__":</code>, senão você verá erros de spawn recursivo. Para tarefas que já liberam o GIL internamente (NumPy, OpenCV, bibliotecas em C), threads podem ser suficientes.</p>
<pre># processos.py — multiprocessing contorna o GIL para tarefas CPU-bound
import time
from multiprocessing import Pool

def contar_primos(limite: int) -&gt; int:
    total = 0
    for n in range(2, limite):
        if all(n % d for d in range(2, int(n ** 0.5) + 1)):
            total += 1
    return total

if __name__ == "__main__":          # obrigatório no Windows e no macOS
    limites = [20_000, 20_000, 20_000, 20_000]
    t0 = time.perf_counter()
    sequencial = [contar_primos(x) for x in limites]
    print(f"sequencial: {time.perf_counter() - t0:.2f}s | {sequencial[0]} primos")

    t0 = time.perf_counter()
    with Pool() as pool:            # usa todos os núcleos disponíveis
        paralelo = pool.map(contar_primos, limites)
    print(f"paralelo:   {time.perf_counter() - t0:.2f}s | {paralelo[0]} primos")</pre>
<h2>asyncio: concorrência cooperativa em uma única thread</h2>
<p>O <code>asyncio</code> usa um <strong>event loop</strong> que alterna entre corrotinas: funções declaradas com <code>async def</code> que cedem o controle quando executam <code>await</code>. Quando uma corrotina espera <code>await asyncio.sleep(1)</code> ou uma resposta HTTP assíncrona, o loop roda as outras. É a mesma ideia de threads, sem o custo de cada thread e com escala para milhares de conexões simultâneas — mas com uma regra de ouro: <strong>nunca</strong> chame função bloqueante (<code>time.sleep</code>, <code>requests.get</code>, SQLite) dentro de uma corrotina; isso trava o loop inteiro. Para rodar várias corrotinas ao mesmo tempo, use <code>asyncio.gather</code> ou <code>asyncio.TaskGroup</code> (Python 3.11+), e para limitar a concorrência, <code>asyncio.Semaphore</code>.</p>
<pre># assincrono.py — asyncio: corrotinas cooperando no event loop
import asyncio
import time

async def baixar(nome: str, segundos: float) -&gt; str:
    await asyncio.sleep(segundos)       # cede o controle em vez de bloquear
    return f"{nome} pronto em {segundos}s"

async def main() -&gt; None:
    t0 = time.perf_counter()
    resultados = await asyncio.gather(
        baixar("site1", 1),
        baixar("site2", 1),
        baixar("site3", 1),
    )
    print(resultados)
    print(f"asyncio: {time.perf_counter() - t0:.2f}s")   # ~1.00s

asyncio.run(main())

# Em Python 3.11+ o mesmo padrão com TaskGroup:
# async with asyncio.TaskGroup() as tg:
#     tarefas = [tg.create_task(baixar(f"site{i}", 1)) for i in range(1, 4)]
# print([t.result() for t in tarefas])</pre>
<h2>O GIL na prática e como escolher a ferramenta</h2>
<p>Para consolidar, rode o experimento abaixo: duas tarefas de CPU pura em duas threads levam praticamente o mesmo tempo que uma após a outra, porque as threads disputam o mesmo GIL; troque por <code>ProcessPoolExecutor</code> e o tempo cai pela metade em máquinas com dois ou mais núcleos livres. A escolha fica simples: <strong>muitas esperas de rede</strong> com bibliotecas assíncronas → <code>asyncio</code>; <strong>I/O com bibliotecas síncronas</strong> → <code>ThreadPoolExecutor</code>; <strong>CPU pesado em Python puro</strong> → <code>ProcessPoolExecutor</code>; <strong>tarefas simples</strong> → código síncrono, mais fácil de depurar.</p>
<pre># gil.py — threads NÃO aceleram tarefas CPU-bound por causa do GIL
import threading
import time

def queimar_cpu(n: int) -&gt; int:
    return sum(i * i for i in range(n))

t0 = time.perf_counter()
queimar_cpu(5_000_000)
queimar_cpu(5_000_000)
print(f"sequencial: {time.perf_counter() - t0:.2f}s")

t0 = time.perf_counter()
t1 = threading.Thread(target=queimar_cpu, args=(5_000_000,))
t2 = threading.Thread(target=queimar_cpu, args=(5_000_000,))
t1.start(); t2.start()
t1.join(); t2.join()
print(f"2 threads:  {time.perf_counter() - t0:.2f}s")   # mesmo tempo (ou pior)</pre>
<h2>Laboratório da aula (Dias 184–185)</h2>
<ol>
<li>Baixe “simuladamente” 5 arquivos (use <code>time.sleep(1)</code> em uma função) de forma sequencial e com <code>ThreadPoolExecutor(max_workers=5)</code>; compare os tempos com <code>time.perf_counter()</code>.</li>
<li>Reproduza a condição de corrida do contador com 4 threads e 200.000 incrementos sem lock; rode três vezes e registre os valores obtidos.</li>
<li>Proteja o contador com <code>Lock</code> e confirme o resultado exato 800.000; depois troque por <code>queue.Queue</code> como contador de mensagens.</li>
<li>Execute <code>contar_primos</code> para 8 números em sequência e depois com <code>multiprocessing.Pool</code>; registre o tempo e o número de núcleos da sua máquina.</li>
<li>Reescreva o download simulado com <code>asyncio.gather</code> e 10 tarefas de 0,5 s; explique por que o tempo total fica perto de 0,5 s.</li>
<li>Provoque de propósito um bloqueio do event loop chamando <code>time.sleep(2)</code> dentro de uma corrotina e observe o atraso das outras tarefas; corrija com <code>await asyncio.sleep(2)</code>.</li>
<li>Execute o experimento do GIL (tarefas <code>queimar_cpu</code>) com threads e depois com <code>ProcessPoolExecutor</code>; escreva uma conclusão de três linhas.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Usar threads para acelerar cálculo em Python puro e concluir que “threads não funcionam”.</li>
<li>Compartilhar listas e dicionários entre threads sem lock e ver resultados que mudam a cada execução.</li>
<li>Chamar <code>time.sleep</code>, <code>requests.get</code> ou consultas SQLite dentro de corrotinas <code>async</code>, travando o event loop.</li>
<li>Esquecer <code>if __name__ == "__main__":</code> ao criar <code>Pool</code>/<code>ProcessPoolExecutor</code> no Windows.</li>
<li>Criar centenas de threads para tarefas de rede sem limite: use pool, <code>Semaphore</code> ou taxa controlada.</li>
<li>Usar <code>asyncio.run()</code> dentro de código que já roda em um event loop (ex.: Jupyter) sem entender o erro.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 21 quando:</strong> (1) explicar o GIL e seu efeito em tarefas I/O-bound e CPU-bound; (2) usar <code>ThreadPoolExecutor</code> e <code>Lock</code> corretamente; (3) obter ganho real de CPU com <code>multiprocessing.Pool</code>; (4) escrever corrotinas com <code>async/await</code> e <code>asyncio.gather</code> sem bloquear o loop; (5) escolher a ferramenta certa para cada tipo de tarefa. Na próxima aula: bancos de dados com SQLite e SQL no Python — CRUD, transações, índices e ORM.</div>`
,
'py-21': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 188–196 de 300 · Nível: avançado · Pré-requisito: Aulas 17–20. <strong>Nesta aula, você vai aprender</strong> a modelar e consultar bancos relacionais com SQLite usando o módulo <code>sqlite3</code>: criar tabelas com restrições, fazer CRUD com consultas parametrizadas (sem SQL injection), controlar transações com <code>commit</code>/<code>rollback</code>, usar índices e <code>JOIN</code>/<code>GROUP BY</code>, e dar o primeiro passo em ORM com SQLAlchemy. Isso importa porque praticamente todo sistema real guarda estado em um banco relacional — e erros de modelagem ou de transação custam dados corrompidos e horas de depuração.</p>
<h2>SQLite e sqlite3: o banco que vive em um arquivo</h2>
<p>Um banco relacional organiza dados em <strong>tabelas</strong> (linhas e colunas), com <strong>chaves primárias</strong> que identificam cada linha e <strong>chaves estrangeiras</strong> que ligam tabelas. O SQLite é um SGBD embutido: não tem servidor — o banco inteiro é um arquivo <code>.db</code> (ou <code>:memory:</code>), com transações ACID e SQL quase completo. É ideal para aplicativos desktop, testes, protótipos e dados locais; sistemas web com muitas escritas concorrentes usam PostgreSQL. No Python, o módulo <code>sqlite3</code> vem na biblioteca padrão: <code>connect()</code> abre a conexão, <code>execute()</code> roda comandos e <code>commit()</code> confirma alterações; com <code>row_factory = sqlite3.Row</code> acessamos colunas pelo nome.</p>
<pre># banco.py — SQLite embutido: o banco inteiro é um arquivo
import sqlite3

conexao = sqlite3.connect("escola.db")
conexao.execute("""
CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    cr REAL NOT NULL CHECK (cr &gt;= 0 AND cr &lt;= 10)
)
""")
conexao.execute("DELETE FROM alunos")          # torna o exemplo repetível
conexao.executemany(
    "INSERT INTO alunos (nome, email, cr) VALUES (?, ?, ?)",
    [("Ana Lima", "ana@uni.br", 8.7), ("Bruno Souza", "bruno@uni.br", 7.9)],
)
conexao.commit()
sql = "SELECT id, nome, cr FROM alunos WHERE cr &gt;= ? ORDER BY cr DESC"
for linha in conexao.execute(sql, (8.0,)):
    print(linha)          # (1, 'Ana Lima', 8.7)
conexao.close()</pre>
<h2>CRUD com consultas parametrizadas</h2>
<p><strong>CRUD</strong> (Create, Read, Update, Delete) é o conjunto básico de operações sobre dados. A regra de segurança mais importante do capítulo: <strong>nunca</strong> monte SQL com f-string ou concatenação usando valores do usuário. Se você escreve <code>f"SELECT * FROM alunos WHERE email = '{email}'"</code>, um visitante envia <code>' OR '1'='1</code> e lê todos os registros — é o clássico <strong>SQL injection</strong>. O sqlite3 oferece <em>placeholders</em> <code>?</code>: o driver envia comando e valores separados, então eles nunca são interpretados como SQL. Envolver cada operação em <code>with conn:</code> garante commit no sucesso e rollback se houver exceção.</p>
<pre># crud.py — repositório com parâmetros: nunca use f-string em SQL!
import sqlite3

def conectar(caminho: str = "escola.db") -&gt; sqlite3.Connection:
    conn = sqlite3.connect(caminho)
    conn.row_factory = sqlite3.Row           # acessa colunas pelo nome
    conn.execute("PRAGMA foreign_keys = ON")  # liga integridade referencial
    return conn

def criar_aluno(conn: sqlite3.Connection, nome: str, email: str, cr: float) -&gt; int:
    with conn:                               # commit no fim ou rollback se der erro
        cur = conn.execute(
            "INSERT INTO alunos (nome, email, cr) VALUES (?, ?, ?)",
            (nome, email, cr),
        )
        return cur.lastrowid

def atualizar_cr(conn: sqlite3.Connection, aluno_id: int, novo_cr: float) -&gt; bool:
    with conn:
        cur = conn.execute("UPDATE alunos SET cr = ? WHERE id = ?", (novo_cr, aluno_id))
        return cur.rowcount &gt; 0               # True se alguma linha mudou</pre>
<p>Repare em <code>cur.lastrowid</code> (id gerado pelo AUTOINCREMENT) e <code>cur.rowcount</code> (linhas alteradas), úteis para devolver resultados à camada de serviço. Em aplicações maiores, isole essas funções em um módulo <code>repositorio.py</code>, como na Aula 19: o serviço não precisa saber se os dados moram em SQLite, em JSON ou em uma API.</p>
<h2>Transações: tudo ou nada</h2>
<p>Uma <strong>transação</strong> agrupa vários comandos em uma unidade atômica: ou todos têm efeito, ou nenhum tem — as propriedades <strong>ACID</strong> (atomicidade, consistência, isolamento e durabilidade). Numa matrícula, o contador da turma é incrementado e uma linha entra na tabela de matrículas; se a inserção falhar, o contador não pode ficar incrementado. No <code>sqlite3</code>, a conexão é um gerenciador de contexto que confirma com <code>COMMIT</code> ao sair sem erro e desfaz com <code>ROLLBACK</code> quando há exceção (mas <code>executescript()</code> emite um <code>COMMIT</code> implícito).</p>
<pre># transacao.py — matrícula em duas tabelas: tudo ou nada
import sqlite3

def matricular(conn: sqlite3.Connection, aluno_id: int, turma_id: int, vagas: int) -&gt; bool:
    try:
        with conn:                                # BEGIN ... COMMIT ou ROLLBACK
            atual = conn.execute(
                "UPDATE turmas SET matriculados = matriculados + 1 WHERE id = ? AND matriculados &lt; ?",
                (turma_id, vagas),
            )
            if atual.rowcount != 1:
                raise ValueError("Turma lotada ou inexistente")
            conn.execute(
                "INSERT INTO matriculas (aluno_id, turma_id) VALUES (?, ?)",
                (aluno_id, turma_id),
            )
        return True
    except (sqlite3.IntegrityError, ValueError) as erro:
        print("Matrícula recusada:", erro)
        return False

conn = sqlite3.connect(":memory:")
conn.executescript("""
CREATE TABLE turmas (id INTEGER PRIMARY KEY, matriculados INTEGER DEFAULT 0);
CREATE TABLE matriculas (aluno_id INTEGER, turma_id INTEGER, UNIQUE (aluno_id, turma_id));
INSERT INTO turmas (id, matriculados) VALUES (1, 0);
""")
print(matricular(conn, 10, 1, 30))   # True
print(matricular(conn, 10, 1, 30))   # False — duplicada; o UPDATE foi desfeito
print(conn.execute("SELECT matriculados FROM turmas WHERE id = 1").fetchone())  # (1,)</pre>
<h2>Consultas que respondem perguntas: JOIN, GROUP BY e índices</h2>
<p>Dados normalizados ficam espalhados em várias tabelas, e o <code>JOIN</code> as junta na consulta: <code>INNER JOIN</code> devolve só as linhas com correspondência; <code>LEFT JOIN</code> preserva todas as linhas da tabela da esquerda, preenchendo com <code>NULL</code> quando não há par — foi o que usamos para listar cursos mesmo sem alunos. <code>GROUP BY</code> agrupa linhas para agregar com <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> e <code>MAX</code>. Um <strong>índice</strong> (árvore B) acelera buscas de O(n) para O(log n), ao custo de espaço e de escrita mais lenta: indexe colunas usadas em <code>WHERE</code>, <code>JOIN</code> e <code>ORDER BY</code> e confirme com <code>EXPLAIN QUERY PLAN</code>.</p>
<pre># consultas.py — JOIN, GROUP BY e índice
import sqlite3

conn = sqlite3.connect(":memory:")
conn.executescript("""
CREATE TABLE cursos (id INTEGER PRIMARY KEY, nome TEXT);
CREATE TABLE alunos (id INTEGER PRIMARY KEY, nome TEXT, curso_id INTEGER REFERENCES cursos(id));
INSERT INTO cursos VALUES (1, 'Python'), (2, 'Dados');
INSERT INTO alunos VALUES (1, 'Ana', 1), (2, 'Bruno', 1), (3, 'Carla', 2), (4, 'Davi', NULL);
CREATE INDEX idx_alunos_curso ON alunos (curso_id);
""")
sql = """
SELECT c.nome AS curso, COUNT(a.id) AS total
FROM cursos c
LEFT JOIN alunos a ON a.curso_id = c.id
GROUP BY c.id
ORDER BY total DESC
"""
for linha in conn.execute(sql):
    print(linha)          # ('Python', 2) e ('Dados', 1)</pre>
<h2>ORM: objetos no lugar de SQL manual</h2>
<p>Um <strong>ORM</strong> (<em>Object-Relational Mapping</em>) mapeia classes Python para tabelas e objetos para linhas. O SQLAlchemy 2.0 permite declarar modelos com anotações de tipo (<code>Mapped[int]</code>, <code>relationship</code>), abrir uma <code>Session</code> que acumula mudanças e gravar tudo no <code>commit()</code> — o padrão <em>Unit of Work</em>. Ganhos: menos SQL repetitivo, relacionamentos navegáveis (<code>curso.alunos</code>), proteção contra injection e integração com <code>mypy</code>. Custos: curva de aprendizado e necessidade de migrações (Alembic) quando o esquema muda. Em relatórios pesados, SQL puro ainda é excelente; o ORM brilha no CRUD e nas regras de negócio.</p>
<pre># orm.py — SQLAlchemy 2.0: classes Python no lugar de SQL manual (pip install sqlalchemy)
from sqlalchemy import ForeignKey, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, relationship

class Base(DeclarativeBase):
    pass

class Curso(Base):
    __tablename__ = "cursos"
    id: Mapped[int] = mapped_column(primary_key=True)
    nome: Mapped[str] = mapped_column(String(80))
    alunos: Mapped[list["Aluno"]] = relationship()

class Aluno(Base):
    __tablename__ = "alunos"
    id: Mapped[int] = mapped_column(primary_key=True)
    nome: Mapped[str] = mapped_column(String(80))
    curso_id: Mapped[int | None] = mapped_column(ForeignKey("cursos.id"))

engine = create_engine("sqlite:///:memory:")   # em produção: sqlite:///escola.db
Base.metadata.create_all(engine)

with Session(engine) as sessao:
    sessao.add(Curso(nome="Python", alunos=[Aluno(nome="Ana"), Aluno(nome="Bruno")]))
    sessao.commit()
    curso = sessao.scalars(select(Curso).where(Curso.nome == "Python")).one()
    print(curso.nome, [a.nome for a in curso.alunos])   # Python ['Ana', 'Bruno']</pre>
<h2>Laboratório da aula (Dias 193–194)</h2>
<ol>
<li>Crie <code>biblioteca.db</code> com as tabelas <code>autores</code> e <code>livros</code> (chave estrangeira, <code>UNIQUE</code> no ISBN e <code>CHECK</code> no ano).</li>
<li>Implemente funções de CRUD para livros com parâmetros <code>?</code>; teste inserir, buscar por id, atualizar título e remover.</li>
<li>Tente inserir um livro com o mesmo ISBN e capture <code>sqlite3.IntegrityError</code>; mostre uma mensagem amigável.</li>
<li>Crie a tabela <code>emprestimos</code> e <code>emprestar(conn, livro_id, usuario)</code>, que falha se o livro já estiver emprestado; garanta com transação que nada fica pela metade.</li>
<li>Escreva uma consulta com <code>JOIN</code> e <code>GROUP BY</code> que mostre cada autor e a quantidade de livros.</li>
<li>Reproduza um ataque de SQL injection em uma função vulnerável (com f-string) usando <code>:memory:</code> e depois corrija com placeholders.</li>
<li>Refatore o acesso a dados para um <code>RepositorioLivros</code> usando SQLAlchemy 2.0 e compare o código com a versão <code>sqlite3</code>.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Montar SQL com f-string ou concatenação usando dados do usuário: porta aberta para SQL injection.</li>
<li>Esquecer <code>commit()</code> ou o <code>with conn:</code> e perder as alterações ao fechar a conexão.</li>
<li>Não ativar <code>PRAGMA foreign_keys = ON</code> (o SQLite vem com as chaves estrangeiras desligadas) e achar que a integridade é validada.</li>
<li>Criar índices em excesso: cada índice acelera leituras, mas atrasa INSERT/UPDATE e ocupa espaço.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 22 quando:</strong> (1) criar tabelas com chaves, UNIQUE e CHECK; (2) escrever CRUD parametrizado; (3) explicar transação e rollback; (4) escrever JOIN/GROUP BY e decidir onde criar índices; (5) usar SQLAlchemy 2.0 para um CRUD simples. Na próxima aula: HTTP, APIs REST, requests e FastAPI — consumindo e criando serviços.</div>`,
'py-22': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 197–206 de 300 · Nível: avançado · Pré-requisito: Aulas 17–21. <strong>Nesta aula, você vai aprender</strong> como HTTP e REST funcionam (métodos, códigos de status, cabeçalhos e JSON), a consumir APIs com a biblioteca <code>requests</code> com timeout e tratamento de erros, a criar uma API REST com <code>FastAPI</code> (rotas, modelos Pydantic, validação, <code>HTTPException</code> e documentação automática) e a testá-la com <code>TestClient</code>. Isso importa porque a maioria dos sistemas modernos conversa por HTTP: integrar serviços externos e expor os seus próprios dados é uma habilidade cobrada em praticamente toda vaga de backend.</p>
<h2>HTTP e REST em cinco minutos</h2>
<p>O <strong>HTTP</strong> é um protocolo de pergunta e resposta: o cliente envia uma <em>requisição</em> (método, URL, cabeçalhos e corpo opcional) e o servidor devolve uma <em>resposta</em> (código de status, cabeçalhos e corpo). Os métodos dizem a intenção: <code>GET</code> lê, <code>POST</code> cria, <code>PUT</code> substitui, <code>PATCH</code> altera parcialmente e <code>DELETE</code> remove. Os códigos de status resumem o resultado: <code>2xx</code> sucesso (200 OK, 201 Created, 204 No Content), <code>3xx</code> redirecionamento, <code>4xx</code> erro do cliente (400 Bad Request, 401/403 autenticação/autorização, 404 Not Found, 422 validação), <code>5xx</code> erro do servidor. <strong>REST</strong> é um estilo arquitetural: recursos identificados por URLs no plural (<code>/tarefas</code>, <code>/tarefas/7</code>), operações expressas pelos métodos HTTP, comunicação sem estado entre chamadas e representação em JSON.</p>
<pre># Exemplo de requisição e resposta HTTP (cliente → servidor)
GET /tarefas?concluida=false HTTP/1.1
Host: 127.0.0.1:8000
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

[{"id": 1, "titulo": "Estudar FastAPI", "concluida": false}]</pre>
<h2>Consumindo APIs com requests</h2>
<p>A biblioteca <code>requests</code> (instale com <code>pip install requests</code>) simplifica o HTTP: <code>requests.get(url)</code> devolve um objeto <code>Response</code> com <code>status_code</code>, <code>headers</code>, <code>text</code> e <code>json()</code>. Três hábitos separam código amador de código profissional: sempre passe <code>timeout</code> (sem ele o programa pode travar para sempre), chame <code>raise_for_status()</code> para transformar 4xx/5xx em exceção e trate <code>requests.RequestException</code> (que cobre timeout, conexão e HTTPError). Para várias chamadas ao mesmo host, use <code>requests.Session</code>: ela reaproveita a conexão TCP e guarda cabeçalhos comuns. Chaves de API nunca ficam no código: leia de variáveis de ambiente com <code>os.environ</code>.</p>
<pre># consumindo.py — buscando dados de uma API pública (pip install requests)
import requests

URL = "https://api.github.com/users/python"
try:
    resposta = requests.get(URL, timeout=10, headers={"Accept": "application/json"})
    resposta.raise_for_status()          # lança exceção para status 4xx/5xx
    dados = resposta.json()
    print(dados["name"], "|", dados["public_repos"], "repositórios públicos")
except requests.Timeout:
    print("A API demorou mais de 10 segundos.")
except requests.HTTPError as erro:
    print("Erro HTTP:", erro.response.status_code)
except requests.RequestException as erro:
    print("Falha de rede:", erro)</pre>
<pre># cliente_api.py — um cliente reutilizável com Session
import requests

class TarefasAPI:
    def __init__(self, base_url: str = "https://api.exemplo.com") -&gt; None:
        self.base = base_url.rstrip("/")
        self.sessao = requests.Session()
        self.sessao.headers.update({"Accept": "application/json"})

    def listar(self, concluida: bool | None = None) -&gt; list[dict]:
        params = {} if concluida is None else {"concluida": str(concluida).lower()}
        r = self.sessao.get(f"{self.base}/tarefas", params=params, timeout=5)
        r.raise_for_status()
        return r.json()

    def criar(self, titulo: str) -&gt; dict:
        r = self.sessao.post(f"{self.base}/tarefas", json={"titulo": titulo}, timeout=5)
        r.raise_for_status()
        return r.json()

    def atualizar(self, tarefa_id: int, **campos) -&gt; dict:
        r = self.sessao.patch(f"{self.base}/tarefas/{tarefa_id}", json=campos, timeout=5)
        r.raise_for_status()
        return r.json()

    def remover(self, tarefa_id: int) -&gt; bool:
        r = self.sessao.delete(f"{self.base}/tarefas/{tarefa_id}", timeout=5)
        return r.status_code == 204</pre>
<h2>Criando APIs com FastAPI</h2>
<p>O <strong>FastAPI</strong> é um framework moderno que usa as anotações de tipo da Aula 19 para validar dados e gerar documentação interativa automaticamente. Instale com <code>pip install "fastapi[standard]"</code> e rode em desenvolvimento com <code>fastapi dev main.py</code>. Cada função decorada com <code>@app.get</code>, <code>@app.post</code> etc. é uma rota; os parâmetros da função viram parâmetros de consulta, de caminho ou corpo, e um modelo <code>BaseModel</code> do Pydantic define o corpo JSON esperado, com validações como <code>Field(min_length=1)</code>. Se a validação falhar, o FastAPI responde 422 com a lista de erros. Para erros de negócio, lance <code>HTTPException</code> com o status adequado. Ao subir o servidor, <code>/docs</code> (Swagger UI) e <code>/redoc</code> documentam e permitem testar todas as rotas.</p>
<pre># main.py — sua primeira API REST com FastAPI (pip install "fastapi[standard]")
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field

app = FastAPI(title="API de Tarefas", version="1.0.0")

class TarefaEntrada(BaseModel):
    titulo: str = Field(min_length=1, max_length=100)
    concluida: bool = False

class TarefaSaida(TarefaEntrada):
    id: int

tarefas: dict[int, TarefaSaida] = {}
proximo_id = 1

@app.get("/tarefas", response_model=list[TarefaSaida])
def listar_tarefas(concluida: bool | None = None) -&gt; list[TarefaSaida]:
    itens = list(tarefas.values())
    if concluida is not None:
        itens = [t for t in itens if t.concluida == concluida]
    return itens

@app.post("/tarefas", response_model=TarefaSaida, status_code=status.HTTP_201_CREATED)
def criar_tarefa(dados: TarefaEntrada) -&gt; TarefaSaida:
    global proximo_id
    tarefa = TarefaSaida(id=proximo_id, **dados.model_dump())
    tarefas[proximo_id] = tarefa
    proximo_id += 1
    return tarefa

@app.get("/tarefas/{tarefa_id}", response_model=TarefaSaida)
def obter_tarefa(tarefa_id: int) -&gt; TarefaSaida:
    if tarefa_id not in tarefas:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")
    return tarefas[tarefa_id]

@app.delete("/tarefas/{tarefa_id}", status_code=status.HTTP_204_NO_CONTENT)
def remover_tarefa(tarefa_id: int) -&gt; None:
    if tarefas.pop(tarefa_id, None) is None:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")

# Em desenvolvimento:   fastapi dev main.py
# Documentação:         http://127.0.0.1:8000/docs</pre>
<p>Sobre <code>def</code> ou <code>async def</code>: o FastAPI aceita os dois; use <code>def</code> quando chamar bibliotecas síncronas (como <code>sqlite3</code>), porque o framework já executa essas rotas em uma thread pool e não bloqueia o event loop — exatamente o que você viu na Aula 20.</p>
<h2>Testando e evoluindo a API</h2>
<p>O <code>TestClient</code> (do pacote <code>httpx</code>) executa a aplicação em memória, sem abrir porta nem servidor, o que torna os testes rápidos e determinísticos. Teste os caminhos felizes e os de erro: criação válida (201), corpo inválido (422), recurso inexistente (404), listagem com filtro e remoção (204). Em APIs reais, cuide também de paginação (<code>?limite=20&amp;offset=0</code>), versionamento (<code>/v1/tarefas</code>), autenticação por token no cabeçalho <code>Authorization</code> e logs. Para publicar, rode com um servidor ASGI de produção (uvicorn/gunicorn) atrás de um proxy reverso com HTTPS.</p>
<pre># test_api.py — testando a API sem subir servidor (pip install pytest httpx)
from fastapi.testclient import TestClient
from main import app

cliente = TestClient(app)

def test_fluxo_completo():
    r = cliente.post("/tarefas", json={"titulo": "Estudar FastAPI"})
    assert r.status_code == 201
    tarefa = r.json()
    assert tarefa["titulo"] == "Estudar FastAPI" and tarefa["concluida"] is False

    r = cliente.get("/tarefas")
    assert r.status_code == 200 and len(r.json()) == 1

    r = cliente.post("/tarefas", json={"titulo": ""})
    assert r.status_code == 422          # validação do Pydantic

    r = cliente.delete("/tarefas/999")
    assert r.status_code == 404</pre>
<h2>Laboratório da aula (Dias 202–203)</h2>
<ol>
<li>Envie um <code>GET</code> para <code>https://api.github.com/users/python</code> e mostre status, cabeçalho <code>Content-Type</code> e três campos do JSON.</li>
<li>Quebre o URL de propósito e trate <code>requests.HTTPError</code> e <code>requests.ConnectionError</code> separadamente.</li>
<li>Monte uma <code>Session</code> com cabeçalhos padrão e faça duas chamadas seguidas; explique o ganho de reaproveitar a conexão.</li>
<li>Crie a API de tarefas da aula, rode <code>fastapi dev main.py</code> e teste criar, listar, buscar e remover pela página <code>/docs</code>.</li>
<li>Envie <code>{"titulo": ""}</code> para <code>POST /tarefas</code> e copie a resposta 422; explique qual campo falhou.</li>
<li>Escreva três testes com <code>TestClient</code>: criação (201), busca inexistente (404) e remoção (204).</li>
<li>Adicione um endpoint <code>PATCH /tarefas/{id}</code> que altere apenas os campos enviados e devolva 404 quando o id não existir.</li>
<li>Adicione paginação simples (<code>limite</code> e <code>offset</code>) em <code>GET /tarefas</code> e teste com pelo menos cinco tarefas.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Fazer requisições sem <code>timeout</code> e travar o programa quando o servidor não responde.</li>
<li>Ignorar o status code e chamar <code>.json()</code> em uma resposta de erro (HTML → <code>JSONDecodeError</code>).</li>
<li>Usar <code>except:</code> genérico em vez de <code>requests.RequestException</code>.</li>
<li>Hardcodar tokens e URLs de produção no código-fonte.</li>
<li>Devolver 200 para tudo, inclusive erros; use 201, 204, 404 e 422 corretamente.</li>
<li>Usar <code>async def</code> em rota que chama <code>requests.get</code> ou <code>time.sleep</code>, bloqueando o event loop.</li>
<li>Alterar o estado global entre testes sem reset, gerando testes dependentes de ordem.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 23 quando:</strong> (1) explicar método, status e JSON em HTTP; (2) consumir uma API com timeout, <code>raise_for_status</code> e tratamento de exceções; (3) criar rotas FastAPI com modelos Pydantic e validação; (4) devolver os status corretos; (5) testar a API com <code>TestClient</code>. Na próxima aula: ciência de dados com NumPy, Pandas e Matplotlib — análise de dados real.</div>`
,
'py-23': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 207–215 de 300 · Nível: avançado · Pré-requisito: Aulas 17–22. <strong>Nesta aula, você vai aprender</strong> a manipular dados reais com <code>NumPy</code> (arrays e operações vetorizadas), <code>Pandas</code> (Series, DataFrame, leitura de CSV, limpeza de nulos e tipos, filtros, <code>groupby</code>, <code>merge</code> e tabelas dinâmicas) e <code>Matplotlib</code> (gráficos salvos em arquivo), construindo uma análise exploratória completa de vendas. Isso importa porque ciência de dados começa com dados sujos: saber carregar, limpar, agregar e visualizar é a base de qualquer relatório ou modelo de machine learning.</p>
<h2>NumPy: arrays e vetorização</h2>
<p>O <code>NumPy</code> é a base do ecossistema científico: um <code>ndarray</code> guarda elementos do mesmo tipo em memória contígua e executa operações no loop em C, sem passar pelo interpretador item a item. Isso torna <code>notas * 2</code> dezenas de vezes mais rápido que uma list comprehension e permite <strong>máscaras booleanas</strong>, <code>reshape</code> e agregações por eixo (<code>axis=0</code> = colunas, <code>axis=1</code> = linhas). Instale com <code>pip install numpy</code>.</p>
<pre># numpy_basico.py — arrays e vetorização (pip install numpy)
import numpy as np

notas = np.array([7.5, 8.0, 6.5, 9.0, 10.0])
print(notas.shape, notas.dtype)          # (5,) float64
print(notas * 2, notas.mean(), notas.std())   # operações vetorizadas, sem laço
aprovados = notas &gt;= 7.0
print(aprovados)                         # [ True  True False  True  True]
print(notas[aprovados].mean())           # 8.625 — máscara booleana

matriz = np.arange(12).reshape(3, 4)
print(matriz.sum(axis=0))                # soma por coluna: [12 15 18 21]
print(matriz.sum(axis=1))                # soma por linha:  [ 6 22 38]</pre>
<h2>Pandas: filtros, colunas e agregações básicas</h2>
<p>Um <code>DataFrame</code> é uma tabela com colunas nomeadas e índices, construída sobre arrays do NumPy; uma <code>Series</code> é uma coluna. O fluxo de trabalho tem sempre as mesmas etapas: <strong>carregar</strong> (<code>read_csv</code>, <code>read_excel</code>, <code>read_sql</code>), <strong>inspecionar</strong> (<code>head</code>, <code>info</code>, <code>describe</code>, <code>shape</code>), <strong>limpar</strong> (duplicados, nulos, tipos, datas), <strong>transformar</strong> (colunas calculadas, filtros, <code>apply</code>), <strong>agregar</strong> (<code>groupby</code>, <code>pivot_table</code>, <code>merge</code>) e <strong>salvar/apresentar</strong>. Filtros combinados usam <code>&amp;</code> e <code>|</code> com parênteses em cada condição — nunca <code>and</code>/<code>or</code> —, e <code>loc</code> seleciona linhas e colunas ao mesmo tempo. Instale com <code>pip install pandas openpyxl</code>.</p>
<pre># pandas_filtros.py — seleção, ordenação e criação de colunas
import pandas as pd

df = pd.DataFrame({
    "aluno": ["Ana", "Bruno", "Carla", "Davi", "Eva"],
    "curso": ["Python", "Dados", "Python", "Dados", "Python"],
    "nota": [8.5, 6.0, 9.2, 7.4, 5.8],
})
filtro = (df["curso"] == "Python") &amp; (df["nota"] &gt;= 7.0)
print(df.loc[filtro, ["aluno", "nota"]])          # Ana 8.5 e Carla 9.2
print(df.query("nota &gt;= 7 and curso == 'Dados'"))  # Davi
print(df.sort_values("nota", ascending=False).head(3))
print(df.groupby("curso")["nota"].agg(["mean", "max", "count"]))
df["situacao"] = df["nota"].apply(lambda n: "aprovado" if n &gt;= 7 else "reprovado")
print(df["situacao"].value_counts())</pre>
<h2>Limpeza de dados: o trabalho de 80% do tempo</h2>
<p>Dados reais chegam com duplicatas, campos vazios, números gravados como texto e datas em formatos diferentes. <code>parse_dates=["data"]</code> converte datas já na leitura; <code>pd.to_numeric(..., errors="coerce")</code> transforma textos inválidos em <code>NaN</code>; <code>isna().sum()</code> mostra quantos nulos há por coluna; <code>drop_duplicates()</code> remove repetições; <code>fillna(mediana)</code> preenche lacunas sem distorcer a média como o zero faria. Registre em um dicionário ou comentário cada decisão de limpeza: em um relatório profissional, “o que foi removido e por quê” vale tanto quanto o número final.</p>
<pre># pandas_limpeza.py — leitura, inspeção e limpeza (pip install pandas)
import pandas as pd

df = pd.read_csv("vendas.csv", parse_dates=["data"])
print(df.head())
print(df.info())
print(df.shape, df.columns.tolist())
print(df.isna().sum())                  # nulos por coluna

df = df.drop_duplicates()
df["valor"] = pd.to_numeric(df["valor"], errors="coerce")
df["valor"] = df["valor"].fillna(df["valor"].median())
df["data"] = pd.to_datetime(df["data"], errors="coerce")
df = df.dropna(subset=["data"])
df["mes"] = df["data"].dt.to_period("M")
print(df.describe())</pre>
<h2>Agregando e cruzando tabelas: groupby, merge e pivot_table</h2>
<p>Depois de limpar, a pergunta de negócio vira agregação. O <code>groupby</code> divide os dados em grupos e aplica funções (<code>sum</code>, <code>mean</code>, <code>count</code>, <code>nunique</code>) com a sintaxe de agregação nomeada; o <code>merge</code> funciona como um JOIN do SQL; e a <code>pivot_table</code> cruza duas dimensões (mês × produto) preenchendo células vazias com zero. Sempre valide os números: confira totais, compare o número de linhas antes e depois de cada <code>merge</code> (chaves duplicadas multiplicam linhas) e, quando possível, confronte com uma consulta SQL equivalente.</p>
<pre># pandas_analise.py — agregações, merge e tabela dinâmica
import pandas as pd

vendas = pd.DataFrame({
    "data": pd.to_datetime(["2026-01-05", "2026-01-12", "2026-02-03", "2026-02-10", "2026-02-17"]),
    "produto_id": [1, 2, 1, 1, 3],
    "quantidade": [2, 1, 5, 3, 4],
    "preco": [10.0, 20.0, 10.0, 10.0, 7.5],
})
produtos = pd.DataFrame({"produto_id": [1, 2, 3], "nome": ["Caneta", "Caderno", "Borracha"]})

vendas["receita"] = vendas["quantidade"] * vendas["preco"]
vendas["mes"] = vendas["data"].dt.month
vendas = vendas.merge(produtos, on="produto_id", how="left")

por_produto = (vendas.groupby("nome", as_index=False)
               .agg(receita_total=("receita", "sum"), itens=("quantidade", "sum"))
               .sort_values("receita_total", ascending=False))
print(por_produto)        # Caneta 100, Borracha 30, Caderno 20
tabela = vendas.pivot_table(index="mes", columns="nome", values="receita",
                            aggfunc="sum", fill_value=0)
print(tabela)</pre>
<h2>Visualização com Matplotlib</h2>
<p>O <code>Matplotlib</code> é a biblioteca de gráficos de baixo nível do ecossistema; o próprio Pandas desenha através dela (<code>df.plot</code>). O padrão profissional é usar a interface orientada a objetos: <code>fig, ax = plt.subplots()</code>, desenhar no <code>ax</code> e salvar com <code>fig.savefig("arquivo.png", dpi=150)</code>. Em servidores e scripts agendados, defina o backend <code>Agg</code> antes de importar <code>pyplot</code>, senão a execução falha tentando abrir uma janela. Escolha o gráfico pela pergunta: barras para comparar categorias, linhas para evolução no tempo, histograma para distribuição e dispersão para relação entre duas variáveis — e sempre rotule eixos e título.</p>
<pre># graficos.py — Matplotlib salvando figuras sem abrir janela (pip install matplotlib)
import matplotlib
matplotlib.use("Agg")                  # backend sem interface gráfica
import matplotlib.pyplot as plt
import pandas as pd

vendas = pd.DataFrame({
    "mes": ["Jan", "Fev", "Mar", "Abr"],
    "receita": [1200.0, 1500.0, 1350.0, 1900.0],
})

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.bar(vendas["mes"], vendas["receita"], color="#2a7ae2", label="Receita")
ax1.axhline(1500.0, color="red", linestyle="--", label="Meta")
ax1.set_title("Receita mensal (R$)")
ax1.legend()

ax2.plot(vendas["mes"], vendas["receita"], marker="o", color="#2a7ae2")
ax2.fill_between(vendas["mes"], vendas["receita"], alpha=0.2)
ax2.set_title("Evolução da receita")
ax2.set_xlabel("Mês")
ax2.set_ylabel("R$")

fig.tight_layout()
fig.savefig("relatorio_vendas.png", dpi=150)
print("Gráfico salvo em relatorio_vendas.png")</pre>
<h2>Laboratório da aula (Dias 212–213)</h2>
<ol>
<li>Crie um array com 10 notas, calcule média, mediana, desvio padrão, mínimo e máximo usando métodos do NumPy, sem laço.</li>
<li>Gere <code>np.arange(24).reshape(4, 6)</code> e calcule soma e média por linha e por coluna; explique <code>axis=0</code> e <code>axis=1</code>.</li>
<li>Crie <code>vendas.csv</code> com 30 linhas (data, produto, quantidade, valor) e leia com <code>parse_dates</code>; mostre <code>head()</code>, <code>info()</code> e <code>describe()</code>.</li>
<li>Suje o arquivo de propósito (duplicatas, valor como texto, data vazia) e escreva <code>limpar(df)</code> tratando tudo e devolvendo um DataFrame tipado.</li>
<li>Use <code>groupby</code> para responder: qual produto faturou mais? qual mês teve maior receita? quantos pedidos por produto?</li>
<li>Crie um segundo DataFrame de produtos, faça <code>merge</code> com vendas e verifique se o número de linhas mudou; justifique.</li>
<li>Monte uma <code>pivot_table</code> mês × produto com a receita e salve em <code>resumo_mensal.xlsx</code>.</li>
<li>Gere com Matplotlib um gráfico de barras da receita mensal com a meta de 1.500 e salve como <code>relatorio_vendas.png</code> (dpi 150); abra a imagem e revise título e rótulos.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Encadear filtros com <code>and</code>/<code>or</code> em vez de <code>&amp;</code>/<code>|</code> com parênteses, gerando <code>ValueError</code>.</li>
<li>Fatiar o DataFrame e alterá-lo sem <code>.copy()</code>, caindo em <code>SettingWithCopyWarning</code>.</li>
<li>Preencher nulos com zero sem pensar: isso distorce médias e totais; decida entre remover, usar a mediana ou sinalizar.</li>
<li>Achar que <code>merge</code> sempre mantém o número de linhas — chaves duplicadas multiplicam registros.</li>
<li>Esquecer <code>parse_dates</code>/<code>to_datetime</code> e não conseguir usar o acessador <code>.dt</code>.</li>
<li>Usar laços <code>for</code> para somar colunas em vez de operações vetorizadas do NumPy/Pandas.</li>
<li>Gerar gráficos sem o backend <code>Agg</code> em script agendado e travar em máquina sem tela.</li>
<li>Fazer gráfico de pizza com 12 categorias ou deixar eixos sem rótulo: comunicação ruim.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 24 quando:</strong> (1) criar arrays e usar máscaras booleanas; (2) carregar CSV/Excel e inspecionar com <code>head</code>, <code>info</code> e <code>describe</code>; (3) tratar duplicados, nulos, tipos e datas; (4) responder perguntas com <code>groupby</code>, <code>merge</code> e <code>pivot_table</code>; (5) salvar gráficos e planilhas em arquivo. Na próxima aula: automação, web scraping e bots + o Projeto do 3º Semestre.</div>`
,
'py-24': `<p><strong>Ficha da aula:</strong> 3º Semestre · Avançado · Dias 216–225 de 300 · Nível: avançado · Pré-requisito: Aulas 17–23. <strong>Nesta aula, você vai aprender</strong> a automatizar tarefas com <code>requests</code>, <code>BeautifulSoup</code>, <code>Selenium</code>, <code>openpyxl</code> e agendamento, e a construir o <strong>Painel de Dados Automatizado</strong>. Isso importa porque o mercado valoriza quem automatiza trabalho repetitivo com confiabilidade.</p>
<h2>Web scraping com ética: requests + BeautifulSoup</h2>
<p><strong>Scraping</strong> é extrair dados de HTML. Antes do código, a ética: leia os termos de uso, respeite o <code>robots.txt</code>, identifique-se no <code>User-Agent</code>, limite a taxa de requisições, respeite a LGPD e prefira APIs oficiais. O <code>requests.get(url)</code> baixa a página; <code>BeautifulSoup(html, "html.parser")</code> cria a árvore; <code>select()</code>/<code>select_one()</code> usam seletores CSS e <code>get_text(strip=True)</code> extrai o texto. Páginas com JavaScript exigem Selenium.</p>
<pre># scraping.py — extraindo dados de HTML (pip install requests beautifulsoup4)
import requests
from bs4 import BeautifulSoup

URL = "https://quotes.toscrape.com/"
r = requests.get(URL, timeout=10, headers={"User-Agent": "MillionarioAcademy/1.0"})
r.raise_for_status()                  # exceção se o status não for 200
sopa = BeautifulSoup(r.text, "html.parser")
for bloco in sopa.select("div.quote")[:2]:
    texto = bloco.select_one("span.text").get_text(strip=True)
    autor = bloco.select_one("small.author").get_text(strip=True)
    print(f"{autor}: {texto[:45]}...")</pre>
<h2>Selenium e openpyxl: navegador e planilha</h2>
<p>O <strong>Selenium</strong> controla um navegador real: o WebDriver abre o Chrome e o <code>WebDriverWait</code> espera o elemento aparecer — use esperas explícitas em vez de <code>time.sleep</code>, rode com <code>--headless</code> e feche com <code>with</code>. Já o <strong>openpyxl</strong> lê e escreve <code>.xlsx</code> e formata células, transformando um DataFrame em relatório entregável.</p>
<pre># selenium_bot.py — navegador automatizado (pip install selenium)
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

opcoes = webdriver.ChromeOptions()
opcoes.add_argument("--headless=new")      # sem janela visível
with webdriver.Chrome(options=opcoes) as nav:
    nav.get("https://example.com")
    titulo = WebDriverWait(nav, 10).until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
    print(titulo.text)                     # Example Domain</pre>
<pre># planilha.py — criando planilha Excel (pip install openpyxl)
from openpyxl import Workbook
from openpyxl.styles import Font

wb = Workbook()
ws = wb.active
ws.title = "Vendas"
ws.append(["Mês", "Receita", "Meta"])
for linha in [("Jan", 1200, 1500), ("Fev", 1500, 1500), ("Mar", 1350, 1500)]:
    ws.append(linha)
for celula in ws[1]:
    celula.font = Font(bold=True)          # cabeçalho em negrito
wb.save("vendas.xlsx")</pre>
<h2>Agendamento: rodando sozinho todos os dias</h2>
<p>Automação de verdade roda sem você: <code>schedule</code> (<code>pip install schedule</code>) agenda funções com <code>schedule.every().day.at("07:00").do(pipeline_diario)</code> e um laço com <code>run_pending()</code> e <code>time.sleep(30)</code>. Em produção, use o <strong>Agendador de Tarefas</strong> do Windows (<code>schtasks</code>) ou o <strong>cron</strong> no Linux/macOS, que rodam mesmo após reiniciar. Registre logs com data e hora, trate exceções e use caminhos absolutos.</p>
<h2>Projeto do 3º Semestre — Painel de Dados Automatizado (Começo, Meio e Fim)</h2>
<p><strong>Objetivo:</strong> construir um pipeline executável com <code>python run.py</code> que coleta citações de <code>https://quotes.toscrape.com/</code>, trata os dados com Pandas, gera gráfico PNG e planilha XLSX, grava o histórico no SQLite e pode ser agendado. Integra o semestre inteiro nos Dias 216–225: <strong>Começo</strong> (216–218: coleta e tratamento), <strong>Meio</strong> (219–222: análise, relatório, banco e API) e <strong>Fim</strong> (223–225: agendamento, testes, README e apresentação).</p>
<p><strong>Requisitos (MVP):</strong></p>
<ul>
<li>Pacote organizado: <code>run.py</code>, <code>src/painel/</code> (coleta, tratamento, análise, relatório e banco), <code>tests/</code> e <code>README.md</code>.</li>
<li>Coleta com <code>requests</code> + <code>BeautifulSoup</code>, timeout, <code>User-Agent</code> identificado e 2+ páginas.</li>
<li>Tratamento: remover duplicados e nulos, criar <code>tamanho_texto</code> e <code>qtd_tags</code>, salvar <code>dados/brutos.csv</code> e <code>dados/tratados.csv</code>.</li>
<li>Análise em <code>saida/resumo.json</code> (total, autores, top 5, tamanho médio) e relatório com <code>saida/top_autores.png</code> e <code>saida/relatorio.xlsx</code> formatado.</li>
<li>Histórico no SQLite (tabela <code>execucoes</code>), agendamento documentado e testes com <code>pytest</code>.</li>
</ul>
<p><strong>Esqueleto comentado (Começo):</strong> copie para <code>run.py</code>, instale com <code>pip install requests beautifulsoup4 pandas matplotlib openpyxl</code> e complete os <code># TODO</code>.</p>
<pre># run.py — Painel de Dados Automatizado (Projeto do 3º Semestre)
import json
import sqlite3
from datetime import datetime
from pathlib import Path

import matplotlib
matplotlib.use("Agg")              # backend sem tela
import pandas as pd
import requests
from bs4 import BeautifulSoup

BASE = Path(__file__).resolve().parent
DADOS, SAIDA = BASE / "dados", BASE / "saida"

def coletar(url: str = "https://quotes.toscrape.com/") -&gt; pd.DataFrame:
    # 1) coleta: grava dados/brutos.csv
    r = requests.get(url, timeout=10, headers={"User-Agent": "PainelDados/1.0"})
    r.raise_for_status()
    sopa = BeautifulSoup(r.text, "html.parser")
    df = pd.DataFrame([{"texto": b.select_one("span.text").get_text(strip=True),
                        "autor": b.select_one("small.author").get_text(strip=True)}
                       for b in sopa.select("div.quote")])
    df.to_csv(DADOS / "brutos.csv", index=False, encoding="utf-8")
    return df

def tratar(df: pd.DataFrame) -&gt; pd.DataFrame:
    # 2) TODO: nulos e qtd_tags
    df = df.drop_duplicates().dropna().copy()
    df["tamanho_texto"] = df["texto"].str.len()
    df.to_csv(DADOS / "tratados.csv", index=False, encoding="utf-8")
    return df

def analisar(df: pd.DataFrame) -&gt; dict:
    # 3) TODO: mediana e média de tags
    resumo = {"gerado_em": datetime.now().isoformat(timespec="seconds"),
              "total_citacoes": int(len(df)), "autores_distintos": int(df["autor"].nunique()),
              "top_autores": df["autor"].value_counts().head(5).to_dict()}
    (SAIDA / "resumo.json").write_text(json.dumps(resumo, indent=2), encoding="utf-8")
    return resumo

def gerar_relatorio(df: pd.DataFrame) -&gt; None:
    # 4) TODO: formatar XLSX
    ax = df["autor"].value_counts().head(10).sort_values().plot(kind="barh", title="Top 10 autores")
    ax.figure.savefig(SAIDA / "top_autores.png", dpi=150)
    df.to_excel(SAIDA / "relatorio.xlsx", index=False)

def main() -&gt; None:
    DADOS.mkdir(exist_ok=True)
    SAIDA.mkdir(exist_ok=True)
    with sqlite3.connect(BASE / "historico.db") as conn:
        conn.execute("CREATE TABLE IF NOT EXISTS execucoes (momento TEXT, total_itens INTEGER, autores INTEGER)")
        df = tratar(coletar())
        resumo = analisar(df)
        gerar_relatorio(df)
        with conn:
            conn.execute("INSERT INTO execucoes (momento, total_itens, autores) VALUES (?, ?, ?)",
                         (resumo["gerado_em"], resumo["total_citacoes"], resumo["autores_distintos"]))
    print(f"OK: {resumo['total_citacoes']} citações, {resumo['autores_distintos']} autores.")

if __name__ == "__main__":
    main()</pre>
<p><strong>Roteiro dos 10 dias:</strong> <strong>Começo</strong> (216–218): estrutura e esqueleto prontos, paginação (2+ páginas) em <code>brutos.csv</code>, <code>tratar()</code> completo e dois testes. <strong>Meio</strong> (219–222): <code>analisar()</code> com média de tags e mediana, planilha formatada, <code>banco.py</code> para o histórico e, opcionalmente, <code>GET /resumo</code> com FastAPI. <strong>Fim</strong> (223–225): agendamento diário, teste de interrupção, README, <code>mypy src/</code> e apresentação de 5 minutos.</p>
<h2>Revisão geral do 3º Semestre</h2>
<ol>
<li>Qual a diferença entre O(n) e O(log n)? Dê exemplos.</li>
<li>Quando usar pilha, fila/deque e heap?</li>
<li>Qual a diferença entre BFS e DFS?</li>
<li>Para que servem os type hints se não rodam em tempo de execução?</li>
<li>O que é o GIL e por que threads não aceleram CPU-bound?</li>
<li>Quando usar threading, multiprocessing e asyncio?</li>
<li>Por que usar <code>?</code> no sqlite3, e o que é uma transação?</li>
<li>O que significam 200, 201, 204, 404 e 422 em uma API REST, e que cuidados tomar com Pandas?</li>
</ol>
<p><strong>Respostas:</strong> 1) O(n) cresce com a entrada (percorrer lista); O(log n), como logaritmo (busca binária). 2) Pilha: desfazer/avaliar expressões; fila: BFS e atendimento; heap: prioridades (Dijkstra). 3) BFS usa fila, explora em largura e dá o menor caminho em arestas; DFS usa pilha/recursão e serve para ciclos e componentes conexos. 4) Documentam o contrato, melhoram o autocomplete e permitem validação por mypy e FastAPI. 5) É o lock global que deixa só uma thread rodar bytecode; tarefas de CPU não liberam o GIL, logo não há paralelismo. 6) Threads para I/O síncrono; asyncio para muitas esperas de rede; multiprocessing para CPU pesado. 7) Evita SQL injection separando comando e valores; transação é bloco atômico: COMMIT confirma, ROLLBACK desfaz. 8) 200 OK, 201 criado, 204 sem conteúdo, 404 não encontrado, 422 validação falhou; inspecione com head/info/describe e trate tipos e nulos antes de agregar.</p>
<h2>Laboratório da aula (Dias 216–225)</h2>
<ol>
<li>Rode <code>python run.py</code> e confirme a criação dos arquivos em <code>dados/</code> e <code>saida/</code>, além de <code>historico.db</code>.</li>
<li>Adicione a paginação (2+ páginas de <code>quotes.toscrape.com</code>) e garanta zero duplicatas.</li>
<li>Formate a planilha com openpyxl: cabeçalho em negrito, autofiltro e largura ajustada.</li>
<li>Escreva três testes pytest: <code>tratar()</code>, <code>analisar()</code> e falha de rede simulada.</li>
<li>Agende com <code>schedule</code> e depois com o Agendador de Tarefas (Windows) ou cron (Linux); documente o comando.</li>
<li>Rode <code>mypy src/</code>, corrija os tipos e prepare uma apresentação de 5 minutos.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Fazer scraping ignorando termos de uso, <code>robots.txt</code> e limites de requisição.</li>
<li>Trocar <code>WebDriverWait</code> por <code>time.sleep</code> fixo, não fechar o navegador ou deixar exceções de rede matarem o agendador em silêncio.</li>
<li>Gravar arquivos com caminho relativo: agende usando <code>Path(__file__).resolve().parent</code>.</li>
<li>Confiar no CSV bruto sem validar tipos ou sobrescrever o histórico em vez de inserir uma linha por execução.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — 3º Semestre concluído quando:</strong> (1) você analisa complexidade, estruturas, tipagem e concorrência; (2) cria CRUD com SQLite, transações e API FastAPI testada; (3) limpa e analisa dados com Pandas, NumPy e Matplotlib; (4) automatiza coleta e agendamento com ética; (5) o Painel de Dados roda de ponta a ponta e você explica cada função; (6) passou na prova com 70%+. <strong>Parabéns — Avançado concluído!</strong> Na próxima aula: abrindo o 4º Semestre (Dias 226–300), com padrões de projeto, Django/Flask, machine learning, IA, Docker, deploy, TCC e carreira.</div>`

};
