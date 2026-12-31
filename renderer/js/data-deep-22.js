/* Aulas completas (deep) — Estrutura de Dados, Sistemas Operacionais, Engenharia de Software */
const DEEP_CONTENT_22 = {
'ed-1': `<p><strong>Nesta aula, você vai aprender por que um array é a estrutura mais fundamental da computação: o que significa memória contígua, como se calcula um endereço, como ler e interpretar a notação Big O, como funciona um array dinâmico por dentro e por que a análise amortizada explica o comportamento real do push.</strong></p>
<h2>1. Tudo é memória — e memória tem endereço</h2>
<p>Pense no computador como uma rua infinita de casas numeradas. Cada casa é um byte, e o número da casa é o endereço. Um array é um quarteirão inteiro reservado de uma só vez: casas lado a lado, sem lacunas, com começo, meio e fim conhecidos. Essa contiguidade é a propriedade mais importante dele. Por causa dela, o acesso por índice é aritmético puro: você não procura nada, você calcula. O endereço do elemento <code>i</code> é <code>base + i × tamanho_do_elemento</code>. Em um array de inteiros de 4 bytes começando no endereço 1000, o elemento 10 está em 1000 + 40 = 1040. Sempre. Sem exceção, sem busca, sem sorte. É como a vaga numerada de um estacionamento: você sabe exatamente onde o carro número 10 está estacionado porque as vagas foram pintadas em sequência.</p>
<p>A contrapartida é brutal: inserir ou remover no meio obriga a mover tudo o que está depois do ponto de inserção. Inserir um elemento na posição 2 de um array com um milhão de itens move 999.998 elementos, um a um, porque não existe espaço livre entre as casas. É como tentar encaixar um carro novo entre dois carros estacionados colados: todo mundo precisa andar para frente. Essa troca — leitura instantânea, escrita no meio cara — é o padrão que você vai encontrar em toda estrutura de dados desta matéria: cada estrutura é uma aposta sobre quais operações serão frequentes e quais serão raras.</p>
<pre>Array de inteiros (4 bytes cada), base = 1000:

índice:   0     1     2     3     4     5
endereço:1000  1004  1008  1012  1016  1020
valor:    [42 |  7  | 99  | 13  |  5  | 77 ]

endereço(i) = base + i * 4
  i=0  --> 1000 + 0*4  = 1000
  i=3  --> 1000 + 3*4  = 1012
  i=5  --> 1000 + 5*4  = 1020
# Acesso = uma conta. Nenhuma comparação, nenhuma volta de laço.</pre>
<h2>2. Big O sem mistério: contar o crescimento</h2>
<p>Big O não mede o tempo em segundos — mede como o custo cresce quando a entrada cresce. É uma pergunta sobre o futuro: se o problema dobrar de tamanho, o que acontece comigo? Um algoritmo O(1) não sente o crescimento; um O(n) dobra junto; um O(n²) quadruplica. A regra prática que resolve 90% dos casos em prova e em entrevista: conte quantas vezes o corpo do laço mais externo executa em função de n. Um laço simples sobre a entrada é O(n). Dois laços aninhados sobre a mesma entrada são O(n²). Metade a cada passo (busca binária, árvore balanceada) é O(log n), porque você divide o problema pela metade a cada comparação: para 1 bilhão de itens, são só cerca de 30 passos.</p>
<pre>O(1)       acesso direto: arr[i], hash com sorte
O(log n)   busca binária, árvore balanceada, heap
O(n)       varrer tudo uma vez: busca linear, shift
O(n log n) ordenação eficiente: merge, quick, heap
O(n^2)     bubble/insertion, todos-os-pares (i,j)
O(2^n)     subsets, backtracking ingênuo sem poda

# Exemplo concreto: achar o máximo de um array
def maior(arr):            # O(n): uma passada, n comparações
    m = arr[0]
    for x in arr:          # corpo executa n vezes
        if x &gt; m:
            m = x
    return m

# Todos os pares (distância entre cada par de cidades):
def todos_os_pares(arr):   # O(n^2): n * n comparações
    for a in arr:
        for b in arr:
            print(a, b)    # 1M itens --> 1 trilhão de pares</pre>
<p>Memorize a tabela de escala, porque ela decide projetos inteiros: com n = 10.000, O(n) são dez mil passos (instantâneo), O(n log n) são cerca de 130 mil (instantâneo), O(n²) são 100 milhões (segundos), O(2ⁿ) é astronomicamente impossível. Algoritmo exponencial não é "um pouco mais lento" — é outra categoria de problema. Quando um júnior reclama que o programa "travou com 50 itens", quase sempre há um O(n²) ou pior escondido onde um O(n log n) ou O(n) com hash resolveria.</p>
<h2>3. Arrays dinâmicos: a verdade por trás do push</h2>
<p>Arrays fixos têm um problema óbvio: você precisa saber o tamanho antes. A solução universal — presente em <code>list</code> do Python, <code>ArrayList</code> do Java, <code>vector</code> do C++ e no <code>push</code> do JavaScript — é o array dinâmico: um array fixo por baixo, com folga de sobra (capacidade maior que o tamanho lógico) e uma política de crescimento quando a folga acaba. Ao estourar a capacidade, o sistema aloca um array novo, maior (tipicamente o dobro), copia os elementos e descarta o antigo. A cópia é cara naquele instante, mas acontece cada vez mais raramente: você copia 8 elementos, depois 16, depois 32... A soma dessas cópias é menor que 2n, logo o custo médio por inserção tende a O(1).</p>
<pre># Array dinâmico didático em Python, por baixo dos panos
class VetorDinamico:
    def __init__(self):
        self.dados = [None] * 4   # capacidade inicial 4
        self.tamanho = 0          # elementos realmente usados

    def push(self, x):
        if self.tamanho == len(self.dados):
            self._expandir()      # dobra a capacidade e copia
        self.dados[self.tamanho] = x
        self.tamanho += 1

    def _expandir(self):
        novo = [None] * (len(self.dados) * 2)
        for i in range(self.tamanho):
            novo[i] = self.dados[i]   # a cópia cara, mas rara
        self.dados = novo

    def get(self, i):             # O(1): endereço calculado
        return self.dados[i]

    def inserir_no_meio(self, i, x):  # O(n): arrasta o resto
        self.push(x)              # garante espaço no fim
        for j in range(self.tamanho - 1, i, -1):
            self.dados[j] = self.dados[j - 1]
        self.dados[i] = x

# Uso:
v = VetorDinamico()
for n in [10, 20, 30, 40, 50]:
    # na 5ª inserção, _expandir copia 4 elementos p/ array de 8
    v.push(n)
print(v.dados[:v.tamanho])  # [10, 20, 30, 40, 50]</pre>
<p>A analogia do hotel ajuda: você atende mil hóspedes chegando um a um. Toda vez que o hotel enche, você não constrói um quarto novo — constrói um hotel com o dobro de quartos e muda todo mundo de mala. Parece desperdício, mas você faz isso log2(1000) ≈ 10 vezes para mil hóspedes. O custo total das mudanças é menor que o dobro do número de hóspedes. Por isso o <code>push</code> é barato na prática e o <code>splice</code> no meio é caro: o primeiro quase nunca copia, o segundo sempre arrasta.</p>
<h2>4. Strings são arrays de caracteres — e isso cobra juros</h2>
<p>Uma string é só um array de caracteres com operações especiais em volta. Em linguagens com strings imutáveis (Python, Java, JavaScript), cada concatenação <code>s = s + trecho</code> cria um array novo inteiro e copia o conteúdo. Se você concatenar mil trechos em um laço, a última cópia é mil vezes maior que a primeira, e o custo total cresce dramaticamente — é o famoso O(n²) escondido. É o erro de performance número 1 de quem está aprendendo: o código parece inofensivo, mas a cada volta do laço as cópias ficam maiores. A solução é acumular pedaços em um buffer mutável e juntar uma vez no fim: <code>StringBuilder</code> em Java, <code>''.join(partes)</code> em Python, array de pedaços em JavaScript.</p>
<pre># O jeito CARO: cada + copia a string inteira de novo
def juntar_caro(partes):
    s = ""
    for p in partes:
        s = s + p          # copia s inteira a cada volta: O(n^2)
    return s

# O jeito CERTO: acumula referências e junta UMA vez
def juntar_barato(partes):
    return "".join(partes)  # uma passada só: O(n)

# Em Java: StringBuilder sb = new StringBuilder();
#   sb.append(p);  ... no fim: sb.toString()
# Em qualquer linguagem: acumule pedaços, materialize no fim.</pre>
<h2>5. Análise amortizada: o custo médio da sequência inteira</h2>
<p>Existe uma diferença sutil e importantíssima entre "o pior caso de uma operação" e "o custo médio de uma sequência de operações". O pior <code>push</code> individual copia n elementos — O(n). Mas a sequência de n pushes, somando todas as cópias de todos os dobramentos (4 + 8 + 16 + ... + n/2, que é uma soma geométrica menor que n), custa O(n) no total, ou O(1) por push em média. Isso é análise amortizada: distribuir o custo raro e alto entre as operações baratas. O mesmo fenômeno aparece no contador binário: incrementar custa O(k) quando k bits viram 1, mas o número total de trocas de bits em n incrementos é menor que 2n. Buckets pagos uma vez por operação — como uma poupança que cobre a festa eventual — são o modelo mental certo.</p>
<pre># A soma geométrica que sustenta o O(1) amortizado:
# dobramentos copiam 4, 8, 16, 32, ... elementos.
# Soma total ate n elementos: 4+8+...+n/2 &lt; n
# Logo: custo total de n pushes = n escritas + &lt; n copias
#       = O(n) no total = O(1) amortizado por push.

# Contador binario: cada incremento pode zerar varios bits,
# mas no total de n incrementos, os bits trocados somam &lt; 2n.
def incrementar(bits):     # bits: lista de 0/1, LSB no fim
    i = len(bits) - 1
    while i &gt;= 0 and bits[i] == 1:
        bits[i] = 0        # cascata: paga-se aqui...
        i -= 1
    if i &gt;= 0:
        bits[i] = 1        # ...mas cada 0 criado so' volta a 1 uma vez
    return bits</pre>
<div class="tip">💡 Prática: implemente um array dinâmico do zero (push, pop, get, expandir) em qualquer linguagem e conte quantas cópias cada push faz. Quem implementa entende; quem só usa a biblioteca, não.</div>
<div class="tip">⚠ Cuidado com a armadilha do crescimento para baixo: reduzir a capacidade pela metade a cada pop sem folga pode causar "thrashing" de realocações. Bibliotecas reais só encolhem com folga grande (por exemplo, ao cair para 1/4 da capacidade) — amortização exige disciplina nas duas direções.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Estenda o <code>VetorDinamico</code> acima com <code>pop()</code> e uma política de encolhimento documentada; meça quantas cópias ocorrem em mil pushes seguidos de mil pops e compare com a soma geométrica esperada.</li>
<li>Escreva duas versões de uma função que monta uma string de 10.000 trechos (concatenação em laço versus join/builder) e cronometro as duas; explique o resultado em termos de Big O.</li>
<li>Para arrays de 10, 1.000 e 1.000.000 de elementos, calcule quantas operações cada complexidade (1, log n, n, n log n, n²) executaria e estime o tempo supondo 100 milhões de operações por segundo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Array é memória contígua: acesso por índice é aritmético (base + i × tamanho) e custa O(1); inserção no meio custa O(n) porque arrasta elementos.</li>
<li>Big O descreve como o custo cresce com n: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) — e 2ⁿ é imediatamente inviável.</li>
<li>Array dinâmico cresce dobrando a capacidade e copiando; o custo amortizado do push é O(1) porque as cópias formam uma soma geométrica menor que n.</li>
<li>Strings imutáveis: concatenar em laço é O(n²); acumule pedaços e junte uma única vez (join, StringBuilder).</li>
<li>Análise amortizada mede o custo médio de uma sequência inteira de operações, não o pior caso isolado — é ela que torna o push barato na prática.</li>
</ul>
`,
'ed-2': `<p><strong>Nesta aula, você vai aprender listas ligadas em suas três variações, pilhas LIFO, o balanceamento de parênteses, e por que a recursão é, no fundo, uma pilha disfarçada — com a troca fundamental entre acesso sequencial e inserção barata.</strong></p>
<h2>1. A lista ligada: corrente em vez de quarteirão</h2>
<p>Se o array é um quarteirão de casas coladas, a lista ligada é uma caça ao tesouro: cada nó guarda um valor e o endereço do próximo nó, em qualquer lugar da memória. Não há contiguidade, não há cálculo de endereço — há uma corrente de ponteiros. Isso inverte todas as vantagens do array: inserir no início vira O(1) (basta apontar o novo nó para a antiga cabeça), inserir após um nó que você já tem na mão é O(1) (religar dois ponteiros), mas acessar a posição k exige andar a partir da cabeça, contando nós um a um — O(n), inevitável. É o vagão de trem: entrar pelo primeiro vagão da composição é fácil, mas chegar ao décimo vagão exige atravessar os nove anteriores a pé.</p>
<pre>Lista simplesmente ligada (singly):

cabeça --&gt; [10 | •] --&gt; [25 | •] --&gt; [7 | •] --&gt; [42 | ∅]
             nó1          nó2          nó3          nó4

Inserir no inicio:    O(1)  (cria nó, aponta p/ antiga cabeça)
Acessar posicao k:    O(n)  (anda, andando, andando...)
Inserir apos no dado: O(1)  (religa 2 ponteiros)
Buscar valor:         O(n)
Remover apos no dado: O(1)

Array:   acesso O(1), insercao no meio O(n)
Lista:   acesso O(n), insercao O(1) DADO o ponteiro certo
--&gt; a escolha depende da OPERACAO MAIS FREQUENTE do seu caso</pre>
<p>Implementar a lista na mão é o exercício que fixa o conceito, porque expõe os dois únicos gestos possíveis: <strong>religar ponteiros</strong> e <strong>nunca perder a cabeça da corrente</strong>. O bug clássico de iniciante é sobrescrever o ponteiro que apontava para o resto da lista antes de ligá-lo ao novo nó — você amputa a cauda inteira sem perceber. A ordem segura é sempre a mesma: primeiro o novo nó aponta para quem vinha depois, depois o anterior aponta para o novo. Quem internaliza essa ordem nunca mais perde uma lista.</p>
<pre># Lista simplesmente ligada em Python
class No:
    def __init__(self, valor):
        self.valor = valor
        self.prox = None        # ponteiro p/ o proximo no'

class ListaLigada:
    def __init__(self):
        self.cabeca = None

    def inserir_inicio(self, valor):       # O(1)
        novo = No(valor)
        novo.prox = self.cabeca            # 1o: novo aponta p/ resto
        self.cabeca = novo                 # 2o: cabeca aponta p/ novo

    def inserir_apos(self, no_anterior, valor):  # O(1) dado o no'
        novo = No(valor)
        novo.prox = no_anterior.prox
        no_anterior.prox = novo

    def buscar(self, valor):               # O(n): varre a corrente
        atual = self.cabeca
        while atual is not None:
            if atual.valor == valor:
                return atual
            atual = atual.prox
        return None

    def para_lista(self):                  # util p/ testar/imprimir
        valores, atual = [], self.cabeca
        while atual is not None:
            valores.append(atual.valor)
            atual = atual.prox
        return valores

lst = ListaLigada()
lst.inserir_inicio(7)
lst.inserir_inicio(25)
lst.inserir_inicio(10)
print(lst.para_lista())        # [10, 25, 7]
print(lst.buscar(25).valor)    # 25</pre>
<h2>2. As três variações que caem em entrevista</h2>
<p>A lista simplesmente ligada guarda só o próximo. A <strong>duplamente ligada</strong> (doubly) guarda anterior e próximo: custa o dobro de ponteiros, mas permite inserir e remover em O(1) dado qualquer nó, inclusive andar para trás — é a base de editores de texto, caches LRU e do cursor de navegação do navegador. A <strong>circular</strong> fecha a corrente: o último nó aponta para a cabeça, formando um anel perfeito para rodízios (round-robin de agendadores, buffers circulares, anel de processos em sistemas embarcados). Pergunta clássica de entrevista: "como remover um nó de uma lista simplesmente ligada dado apenas o próprio nó?" — a resposta esperada copia o valor do próximo nó sobre ele e pula o próximo, funcionando em todos os casos menos o último. Se você nunca viu esse truque, ele resume bem o espírito da matéria: entender ponteiros é entender o jogo.</p>
<h2>3. Pilha (Stack): o último a entrar é o primeiro a sair</h2>
<p>A pilha de pratos da sua cozinha é a analogia perfeita: você empilha pratos por cima e retira por cima. O último prato colocado é o primeiro retirado — LIFO (Last In, First Out). As operações são três, todas O(1): <code>push</code> coloca no topo, <code>pop</code> retira do topo, <code>peek</code> espreita o topo sem remover. A pilha aparece em todo lugar onde o presente depende do passado mais recente: o botão Voltar do navegador, o desfazer (Ctrl+Z) de qualquer editor, o histórico de estados, a avaliação de expressões pós-fixadas e — o caso mais importante — a chamada de funções.</p>
<pre>Pilha de pratos / pilha de chamadas:

push(10)     push(25)     pop() --&gt; 25     peek() --&gt; 10
   [10]          [25]          [10]             [10]
                [10]                             |
topo --^        topo --^      topo --^      topo --^ (so' espreita)

pop em pilha vazia = ERRO (underflow) -- proteja seu codigo
push sem limite em pilha cheia = overflow</pre>
<h2>4. Balanceamento de parênteses: o clássico dos clássicos</h2>
<p>O problema: dada uma sequência como <code>(a + [b * (c - d)])</code>, verifique se todos os abre-fechamentos casam corretamente, considerando <code>()</code>, <code>[]</code> e <code>{}</code>. A solução com pilha é direta e elegante: percorra os símbolos; ao encontrar um abre, empilhe-o; ao encontrar um fecha, desempilhe e confira se o topo desempilhado é o abre correspondente; se a pilha estiver vazia ao tentar fechar, ou se sobrarem abertos no fim, está desbalanceado. Custo O(n) de tempo e O(n) de espaço — o algoritmo mais rápido possível, porque cada símbolo é tocado uma vez. O mesmo padrão valida tags HTML, chaves de JSON e blocos de código em compiladores.</p>
<pre># Pilha com lista Python (append/pop no fim sao O(1) amortizado)
class Pilha:
    def __init__(self):
        self.itens = []
    def push(self, x):
        self.itens.append(x)       # topo = fim da lista
    def pop(self):
        return self.itens.pop()    # remove do fim: O(1)
    def topo(self):
        return self.itens[-1]
    def vazia(self):
        return len(self.itens) == 0

def balanceado(s):
    casa = {")": "(", "]": "[", "}": "{"}
    p = Pilha()
    for ch in s:
        if ch in "([{":
            p.push(ch)             # abriu: guarda a expectativa
        elif ch in ")]}":
            if p.vazia():
                return False       # fechou sem abrir: erro
            if p.pop() != casa[ch]:
                return False       # tipo errado: erro
    return p.vazia()               # sobrou aberto? erro

print(balanceado("(a + [b * (c - d)])"))  # True
print(balanceado("([)]"))                  # False (tipos cruzados)
print(balanceado("((x)"))                  # False (sobrou um '(')</pre>
<h2>5. Recursão é pilha: o call stack sob o capô</h2>
<p>Toda chamada de função empilha um <em>frame</em> na pilha de chamadas: parâmetros, variáveis locais e o endereço de retorno — para onde voltar quando a função terminar. Recursão profunda demais empilha frames demais e estoura a pilha (<em>stack overflow</em>), o erro de quem calcula o fatorial de um milhão recursivamente. Transformar recursão em laço com pilha explícita é exercício clássico de entrevista porque obriga você a enxergar o que a linguagem faz escondido: salvar estado, descer até o caso base, desempilhar desfazendo o caminho. Muitos algoritmos de árvores e grafos (aula 4 e 7) são exatamente isso: DFS manual com pilha explícita.</p>
<pre># Recursivo: cada chamada empilha um frame na call stack
def fatorial_rec(n):
    if n == 0:
        return 1
    return n * fatorial_rec(n - 1)   # frame espera o retorno

# Iterativo: UMA variavel acumuladora, zero frames extras
def fatorial_iter(n):
    resultado = 1
    for k in range(2, n + 1):
        resultado *= k               # O(n) tempo, O(1) espaco extra
    return resultado

# profundidade recursiva de 1 milhao = stack overflow garantido;
# a versao iterativa lida com qualquer n (limite vira o tempo).</pre>
<div class="tip">💡 Implemente pilha com array E com lista ligada e compare: mesma interface (push/pop/peek O(1)), custos de memória e localidade diferentes. Essa comparação, feita na prática, é o pensamento de engenheiro que a matéria quer criar.</div>
<div class="tip">⚠ O erro mais comum com listas ligadas é o off-by-one de ponteiros: esquecer de religar a cauda ao inserir ou ao remover. Sempre que mexer em ponteiros, desenhe a corrente no papel antes de codar — 30 segundos de desenho poupam horas de depuração.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente uma lista duplamente ligada com <code>inserir_inicio</code>, <code>inserir_fim</code>, <code>remover(valor)</code> e <code>para_lista_reversa()</code>; teste inserindo e removendo nos dois extremos e no meio.</li>
<li>Reescreva o validador de parênteses para também reportar a posição do primeiro erro e o tipo esperado — como um editor de código faria ao sublinhar o problema.</li>
<li>Escreva uma função recursiva de soma de 1 até n para n = 10, 1.000 e 100.000; rode as três e explique por que a terceira quebra, propondo a versão iterativa equivalente.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Lista ligada troca contiguidade por ponteiros: inserção O(1) no início ou dado o nó, acesso O(n) por travessia.</li>
<li>Singelly (só próximo), doubly (anterior + próximo) e circular (anel) são as três variações essenciais; doubly sustenta LRU e editores.</li>
<li>Pilha é LIFO com push/pop/peek O(1); está no Ctrl+Z, no botão Voltar e na avaliação de expressões.</li>
<li>Balanceamento de parênteses com pilha é O(n): abre empilha, fecha desempilha conferindo o tipo, pilha vazia no fim significa sucesso.</li>
<li>Recursão é uma pilha de frames de chamada; profundidade excessiva causa stack overflow — pilha explícita ou versão iterativa resolvem.</li>
</ul>
`,
'ed-3': `<p><strong>Nesta aula, você vai aprender filas FIFO e o problema escondido do dequeue ingênuo, buffers circulares com aritmética modular, deques com o algoritmo de máximo em janela deslizante, e por que a fila de prioridade (heap) é o spoiler mais importante da matéria.</strong></p>
<h2>1. Fila (Queue): a ordem de chegada manda</h2>
<p>A fila do banco é a analogia exata: quem chegou primeiro sai primeiro — FIFO (First In, First Out), o inverso da pilha. As operações são <code>enqueue</code> (entrar no fim) e <code>dequeue</code> (sair da frente), ambas idealmente O(1). Filas são a estrutura dos sistemas que precisam justiça de ordem: o spooler de impressão mandando trabalhos para a impressora na ordem enviada, a fila de requisições de um load balancer distribuindo carga, as tarefas pendentes de um agendador, e — fundamental para grafos — a fronteira do BFS, que processa vértices por camadas de distância. Sempre que você lê "ordem de chegada" ou "processar em camadas", há uma fila por trás.</p>
<pre>Fila FIFO:

enqueue(A)  enqueue(B)  enqueue(C)
   frente                         tras
     A          B          C
     |          |          |
     +----------+----------+
dequeue() --&gt; A sai primeiro, B e C avancam

enqueue: O(1) | dequeue: O(1) | espreitar frente: O(1)</pre>
<h2>2. O problema do dequeue ingênuo em arrays</h2>
<p>Implementar fila sobre um array parece trivial: <code>enqueue</code> acrescenta no fim e <code>dequeue</code> remove do início. O problema é que remover do início de um array desloca todos os elementos restantes uma posição para trás — custo O(n) por remoção. Uma fila que processa um milhão de itens vira um programa quadrático disfarçado, exatamente como a concatenação de strings da aula ed-1. É o mesmo erro com outra roupa: a operação estruturalmente errada para aquela estrutura. As duas soluções canônicas resolvem o problema de jeitos opostos — ponteiros (lista ligada) ou aritmética (buffer circular).</p>
<pre># INGÊNUO (evite): remover do inicio desloca tudo — O(n) por dequeue
fila = []
fila.append("job1"); fila.append("job2"); fila.append("job3")
fila.pop(0)   # remove "job1" e ARRASTA job2, job3 p/ a esquerda
fila.pop(0)   # arrasta de novo... n remocoes = O(n^2) no total

# SOLUÇÃO 1 — lista ligada só com cabeça e cauda: O(1) real nos dois
# SOLUÇÃO 2 — buffer circular (proxima secao): O(1) sem copiar nada</pre>
<h2>3. Buffer circular: andar em círculos sobre o array</h2>
<p>O buffer circular (ring buffer) mantém dois índices sobre um array fixo: <code>head</code> (onde sai) e <code>tail</code> (onde entra). Em vez de mover elementos, você move os índices — e quando o tail chega ao fim do array, ele <strong>volta ao início</strong>, reutilizando posições já liberadas. A volta usa aritmética modular: <code>tail = (tail + 1) % capacidade</code>. O buffer está cheio quando avançar o tail colidiria com o head; está vazio quando head e tail coincidem. Resultado: enqueue e dequeue O(1), memória fixa, zero cópias — o padrão de filas de áudio, captura de rede, ring buffers de log e streaming de vídeo. É um dos algoritmos mais reutilizados de toda a engenharia de baixo nível.</p>
<pre># Buffer circular em Python: head sai, tail entra, % da' a volta
class FilaCircular:
    def __init__(self, capacidade):
        self.buf = [None] * capacidade
        self.cap = capacidade
        self.head = 0      # proximo a sair
        self.tail = 0      # proxima posicao livre
        self.n = 0         # contador evita ambiguidade cheio/vazio

    def vazia(self):
        return self.n == 0

    def cheia(self):
        return self.n == self.cap

    def enqueue(self, x):
        if self.cheia():
            raise Exception("fila cheia")
        self.buf[self.tail] = x
        self.tail = (self.tail + 1) % self.cap   # wrap modular
        self.n += 1

    def dequeue(self):
        if self.vazia():
            raise Exception("fila vazia")
        x = self.buf[self.head]
        self.buf[self.head] = None
        self.head = (self.head + 1) % self.cap   # wrap modular
        self.n -= 1
        return x

f = FilaCircular(3)
f.enqueue("A"); f.enqueue("B"); f.enqueue("C")
print(f.dequeue())   # A  -- head avancou, sobrou espaco apos C... circular
f.enqueue("D")       # D entra no slot que era de A (wrap!)
print(f.dequeue(), f.dequeue(), f.dequeue())  # B, C, D</pre>
<p>A elegância do buffer circular está no fato de que a <em>lógica</em> da fila é independente da <em>física</em> do array: semanticamente é uma sequência infinita, fisicamente é um anel pequeno girando. Esse truque de "virar um recurso linear em um anel com módulo" reaparece em hashes (aula ed-6, endereçamento aberto), em relógios de páginas de SO (so-4) e em qualquer alocador circular de memória. Aprenda o gesto agora e você o reconhecerá por anos.</p>
<h2>4. Deque: a fila que trabalha dos dois lados</h2>
<p>O deque (double-ended queue) permite push e pop nas duas extremidades. Parece detalhe, mas destrava algoritmos inteiros. O mais famoso é o <strong>máximo em janela deslizante</strong>: dados os valores de uma janela de tamanho k sobre um array, calcule o máximo de cada janela em O(n) total — onde a força bruta (comparar todos os elementos de cada janela) custa O(n·k). A técnica usa um deque <em>monótono</em>: guardamos índices em ordem decrescente de valor; quando um valor novo entra, descartamos do fim tudo que é menor que ele (nunca será máximo de janela alguma que inclua o novo), e quando a janela desliza, descartamos da frente o índice que saiu da janela. Cada índice entra e sai do deque uma única vez — daí o O(n). O mesmo deque resolve checagem de palíndromo e limites de histórico de navegação bidirecional.</p>
<pre># Maximo em janela deslizante com deque monotonico — O(n)
# Janela k=3 sobre [1, 3, -1, -3, 5, 3, 6, 7] --&gt; [3, 3, 5, 5, 6, 7]
from collections import deque

def max_janela(arr, k):
    dq = deque()          # indices, valores em ordem DECRESCENTE
    resultado = []
    for i, valor in enumerate(arr):
        # 1) remove da frente o que saiu da janela
        while dq and dq[0] &lt;= i - k:
            dq.popleft()
        # 2) remove do fim tudo &lt;= valor novo: nunca sera' maximo
        while dq and arr[dq[-1]] &lt;= valor:
            dq.pop()
        dq.append(i)
        # 3) a frente do deque e' sempre o maximo da janela atual
        if i &gt;= k - 1:
            resultado.append(arr[dq[0]])
    return resultado

print(max_janela([1, 3, -1, -3, 5, 3, 6, 7], 3))
# [3, 3, 5, 5, 6, 7]  -- 8 elementos, 1 passada, O(n)</pre>
<h2>5. Fila de prioridade: quando o importante sai primeiro</h2>
<p>Na fila comum, quem manda é a ordem de chegada. Na <strong>fila de prioridade</strong>, quem manda é a importância: o elemento mais prioritário (maior urgência, menor prazo, menor custo) sai primeiro, independentemente de quando chegou. Essa estrutura é o coração de agendadores de CPU de sistemas operacionais, do algoritmo de Dijkstra (aula ed-7: "qual o nó mais próximo ainda não visitado?"), de simuladores de eventos e de qualquer sistema com tarefas urgentes furando a fila. A implementação canônica é o <strong>heap</strong>, a estrela da aula ed-5 — segure esse spoiler: com heap, inserir e extrair o prioritário custam O(log n) cada.</p>
<div class="tip">💡 Exercício: implemente a fila circular com array, enfileire e desenfileire 10.000 itens, e compare o tempo com uma fila de lista ligada e com o shift ingênuo. Entender <em>por que</em> o circular evita cópias é o insight que vale a aula inteira.</div>
<div class="tip">⚠ Não confie no contador implícito de cheio/vazio apenas por head == tail: círculo cheio e círculo vazio têm a mesma aparência (os dois índices coincidem). Guarde um contador de itens — ou sacrifique um slot — para distinguir os dois estados sem ambiguidade.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente a FilaCircular acima com tratamento de fila cheia que descarta o item mais antigo (sobrescreve) em vez de lançar erro — o comportamento clássico de ring buffer de log — e teste com 1.000 inserções em capacidade 16.</li>
<li>Adapte o algoritmo de janela deslizante para o <strong>mínimo</strong> da janela e teste com casos-limite: k = 1, k = n, todos os valores iguais e valores decrescentes.</li>
<li>Escreva uma fila usando lista ligada (cabeça e cauda) e cronometro enqueue/dequeue de 100.000 itens nas três implementações (shift ingênuo, lista, circular), registrando o resultado em uma tabela.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Fila é FIFO: enqueue no fim, dequeue na frente, ambos O(1) na implementação certa; sustenta BFS, impressão e distribuição de carga.</li>
<li>Dequeue ingênuo com shift em array é O(n) e degrada o sistema inteiro para quadrático — nunca implemente assim.</li>
<li>Buffer circular usa head/tail com wrap modular sobre array fixo: O(1), zero cópias, memória constante — padrão de áudio, rede e logs.</li>
<li>Deque monótono resolve máximo em janela deslizante em O(n), porque cada índice entra e sai uma única vez.</li>
<li>Fila de prioridade extrai por importância, não por chegada — canônica via heap (aula ed-5) em Dijkstra, agendadores e Top-K.</li>
</ul>
`,
'ed-4': `<p><strong>Nesta aula, você vai aprender árvores binárias de busca: a regra de ordem que permite buscar e inserir em O(log n), os três percursos clássicos, o caso degenerado que destrói a garantia, as três famílias de árvores balanceadas e a remoção em três casos.</strong></p>
<h2>1. Por que árvores: o melhor dos dois mundos</h2>
<p>Recapitule o dilema das aulas anteriores. Array ordenado: busca binária O(log n), mas inserção O(n) porque arrasta elementos. Lista ligada: inserção O(1), mas busca O(n) porque anda nó a nó. E se existisse uma estrutura com os dois baratos? A árvore binária de busca (BST) é exatamente essa aposta: cada nó guarda um valor e dois filhos — esquerda e direita — com a regra sagrada de que <strong>tudo na subárvore esquerda é menor que o nó, e tudo na direita é maior</strong>. Buscar é descer comparando, como na busca binária: metade das chaves é descartada a cada passo. A altura da árvore (o caminho mais longo da raiz à folha) é o custo — e uma árvore bem formada tem altura logarítmica no número de nós.</p>
<pre>Uma BST valida (regra: esquerda &lt; no' &lt; direita):

              50
            /    \
          30      70
         /  \    /  \
       20   40  60   80

Buscar 40: 50? menor --&gt; esquerda. 30? maior --&gt; direita. 40? ACHOU.
Custo = altura = 3 comparacoes para 7 nos (log2(7) ~ 3).</pre>
<h2>2. Percursos: in-order, pre-order, post-order</h2>
<p>Uma árvore pode ser percorrida de várias maneiras, e cada uma tem um propósito. O <strong>in-order</strong> (esquerda, raiz, direita) visita os nós em ordem crescente — o truque mais elegante da matéria: dada uma BST, um simples passeio in-order produz a sequência ordenada completa. O <strong>pre-order</strong> (raiz, esquerda, direita) visita a raiz antes dos filhos, ideal para serializar e reconstruir árvores (préfixo de expressão, cópia de estrutura). O <strong>post-order</strong> (esquerda, direita, raiz) deixa a raiz para o fim, ideal para apagar a árvore (libera filhos antes do pai) e avaliar expressões pós-fixadas. Saber qual percurso usar é metade de toda questão de árvores em entrevista.</p>
<pre># Os tres percursos canonicos (recursivos, didaticos)
class NoBST:
    def __init__(self, valor):
        self.valor = valor
        self.esq = None
        self.dir = None

def in_order(no, out):       # esq, raiz, dir --&gt; ORDENADO
    if no is None: return
    in_order(no.esq, out)
    out.append(no.valor)
    in_order(no.dir, out)

def pre_order(no, out):      # raiz, esq, dir --&gt; serializar/copiar
    if no is None: return
    out.append(no.valor)
    pre_order(no.esq, out)
    pre_order(no.dir, out)

def post_order(no, out):     # esq, dir, raiz --&gt; deletar/avaliar
    if no is None: return
    post_order(no.esq, out)
    post_order(no.dir, out)
    out.append(no.valor)

# Sobre a arvore do diagrama:
#   in_order   --&gt; [20, 30, 40, 50, 60, 70, 80]  (ordenado!)
#   pre_order  --&gt; [50, 30, 20, 40, 70, 60, 80]
#   post_order --&gt; [20, 40, 30, 60, 80, 70, 50]</pre>
<h2>3. O caso degenerado e as árvores autobalanceadas</h2>
<p>A BST ingênua tem um talão de cheques sem fundos: insira 1, 2, 3, 4, 5 em ordem crescente e a árvore degenera em uma lista ligada inclinada para a direita — altura 5, busca O(n), todas as vantagens evaporadas. A raiz sempre recebe o próximo elemento como filho direito, e o problema se repete. A solução industrial é o <strong>autobalanceamento</strong>: a estrutura se reorganiza sozinha a cada inserção para manter a altura logarítmica. Três famílias dominam o mundo real:</p>
<ul>
<li><strong>AVL:</strong> balanceamento rigoroso — os fatores de balanceamento (altura esquerda menos altura direita) ficam sempre em −1, 0 ou +1, corrigidos por <em>rotações</em> (giros locais de três nós). Busca mais rápida, inserção com mais rotações.</li>
<li><strong>Red-Black (rubro-negra):</strong> balanceamento frouxo com cores nos nós; garante altura O(log n) com menos rotações por inserção. É a base de <code>TreeMap</code>/<code>TreeSet</code> do Java, de <code>std::map</code> do C++ e de agendadores de Linux.</li>
<li><strong>B-tree e B+tree:</strong> feitas para disco — cada nó guarda muitas chaves, a árvore é larga e baixa, e todo acesso custa pouquíssimos saltos de página. São os índices de praticamente todo banco de dados relacional.</li>
</ul>
<pre># O DESASTRE: insercao ordenada em BST ingenua

Inserir 1,2,3,4,5 (crescente)        Inserir 3,1,5,2,4 (balanceado)
        1                                     3
         \                                   / \
          2                                 1   5
           \                                   \ /
            3                                  2 4
             \
              4        altura = 5 (lista!)   altura = 3 (log n)
               \
                5        busca de 5: 5 passos = O(n)

A mesma estrutura, o mesmo codigo -- a ORDEM DE INSERCAO decide
entre O(log n) e O(n). Autobalanceamento existe por isso.</pre>
<h2>4. Operações canônicas: sucessor, remoção e validação</h2>
<p>A remoção em BST é o algoritmo que separa quem decorou de quem entendeu, porque tem três casos. <strong>Folha</strong> (sem filhos): some, e pronto. <strong>Um filho</strong>: o filho assume o lugar do nó removido. <strong>Dois filhos</strong>: o caso interessante — substitua o valor pelo <em>sucessor</em> (o menor valor da subárvore direita, que tem no máximo um filho) e remova recursivamente o nó sucessor, que cai nos casos simples. O <strong>sucessor</strong> de um nó qualquer é o próximo valor em ordem, usado também para iterar a árvore em ordem sem pilha. E cuidado redobrado na <strong>validação</strong>: conferir apenas "filho esquerdo menor, direito maior" não basta — um nó profundo pode violar o limite imposto por um ancestral distante. A validação correta propaga um intervalo (mínimo e máximo permitidos) por cada subárvore.</p>
<pre>def inserir(raiz, valor):
    if raiz is None:
        return NoBST(valor)
    if valor &lt; raiz.valor:
        raiz.esq = inserir(raiz.esq, valor)
    elif valor &gt; raiz.valor:
        raiz.dir = inserir(raiz.dir, valor)
    return raiz                      # duplicado: ignora

def buscar(raiz, valor):
    no = raiz
    while no is not None:
        if valor == no.valor: return True
        no = no.esq if valor &lt; no.valor else no.dir
    return False

def menor(no):                       # desce ate' o fim esquerdo
    while no.esq is not None:
        no = no.esq
    return no

def remover(raiz, valor):
    if raiz is None: return None
    if valor &lt; raiz.valor:
        raiz.esq = remover(raiz.esq, valor)
    elif valor &gt; raiz.valor:
        raiz.dir = remover(raiz.dir, valor)
    else:
        if raiz.esq is None: return raiz.dir      # 0 ou 1 filho
        if raiz.dir is None: return raiz.esq      # 1 filho
        # 2 filhos: sucessor (menor da direita) assume o lugar
        suc = menor(raiz.dir)
        raiz.valor = suc.valor
        raiz.dir = remover(raiz.dir, suc.valor)
    return raiz

def valida_bst(raiz, minimo=None, maximo=None):
    # Nao basta comparar com os filhos: propague o intervalo!
    if raiz is None: return True
    if minimo is not None and raiz.valor &lt;= minimo: return False
    if maximo is not None and raiz.valor &gt;= maximo: return False
    return (valida_bst(raiz.esq, minimo, raiz.valor) and
            valida_bst(raiz.dir, raiz.valor, maximo))</pre>
<h2>5. Onde as árvores moram no mundo real</h2>
<p>Você já usa árvores todos os dias sem perceber: os diretórios do seu sistema operacional <em>são</em> árvores (pastas dentro de pastas); o DOM que um navegador monta a partir do HTML é uma árvore de elementos; todo documento XML e JSON é uma árvore serializada (o parser constrói a árvore e você navega nela); compiladores representam código como <em>árvores sintáticas</em> (ASTs) onde um nó de soma tem filhos que são operandos. E a aplicação mais importante: os índices B+tree dos bancos de dados, que respondem "todos os clientes entre os ids 1000 e 2000" em tempo logarítmico lendo pouquíssimas páginas de disco. Dominar percursos e remoção é dominar a manipulação dessas estruturas em qualquer linguagem.</p>
<div class="tip">💡 Implemente insert + search + in-order + delete (os três casos) do zero, em uma linguagem só. Depois visualize as rotações AVL em um visualizador de árvores online: desenhar uma rotação uma única vez fixa o mecanismo para sempre.</div>
<div class="tip">⚠ A validação ingênua "comparar só com os filhos" é a pegadinha nº 1 de entrevistas: a árvore com raiz 10, filho direito 15 e neto direito de 15 valendo 6 parece válida vizinho a vizinho, mas viola o limite do ancestral 10. Sempre propague (mínimo, máximo) na recursão.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente a BST completa (inserir, buscar, remover, os três percursos) e teste inserindo 1..7 em ordem crescente versus uma ordem balanceada, medindo a altura nos dois casos.</li>
<li>Escreva uma função que encontra o sucessor de um valor qualquer na BST (menor valor estritamente maior), tratando o caso em que o nó tem subárvore direita e o caso em que não tem.</li>
<li>Construa uma árvore que passa na validação ingênua (só vizinhos) mas é inválida, e explique por que a propagação de intervalo a rejeita.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>BST guarda a regra esquerda menor, direita maior: busca e inserção descem comparando, custo igual à altura — O(log n) se balanceada.</li>
<li>In-order produz a ordem crescente; pre-order serializa/copia; post-order apaga e avalia expressões.</li>
<li>Inserção ordenada degenera a BST ingênua em lista ligada O(n) — por isso existem AVL, Red-Black e B/B+trees.</li>
<li>Remoção tem três casos: folha, um filho e dois filhos (substituir pelo sucessor e remover recursivamente).</li>
<li>Validação correta propaga um intervalo (mínimo, máximo) por subárvore, não apenas comparações com filhos diretos.</li>
</ul>
`,
'ed-5': `<p><strong>Nesta aula, você vai aprender heaps: a árvore binária completa guardada dentro de um array, as fórmulas de pai e filhos, sift-up e sift-down, a construção em O(n), o heapsort, e os usos que mais rendem em sistemas reais — Dijkstra, Top-K e mediana em fluxo.</strong></p>
<h2>1. Heap: a árvore que mora dentro do array</h2>
<p>O heap parece mágica à primeira vista, mas é só uma árvore binária <strong>completa</strong> (todos os níveis cheios, exceto talvez o último, preenchido da esquerda para a direita) guardada em um array, nível por nível. Como a árvore é completa, a posição de cada nó é determinística a partir do índice: o pai do elemento <code>i</code> está em <code>(i-1)//2</code>, e os filhos de <code>i</code> estão em <code>2i+1</code> e <code>2i+2</code>. Nenhum ponteiro é necessário — a forma perfeita da árvore é a informação de ligação. Some a isso a regra de ordem do heap — no <strong>min-heap</strong>, todo pai é menor ou igual aos filhos (max-heap inverte) — e você tem uma estrutura em que o menor elemento está sempre na raiz, acessível em O(1), sem que a estrutura inteira esteja ordenada. É uma fila de prioridades disfarçada de array.</p>
<pre>Min-heap com 7 elementos: arvore e array lado a lado

        [1]               indice: 0   1   2   3   4   5   6
       /   \              valor:  [1 | 3 | 2 | 7 | 4 | 5 | 6]
     [3]     [2]
    /  \    /  \
  [7]  [4][5]  [6]        pai de i      = (i-1)//2
                          filhos de i   = 2i+1 e 2i+2
                          pai(4) = 1 (valor 3) &gt; filho 4? nao: 3 &lt;= 4 ok

regra min-heap: pai &lt;= filhos  --&gt;  raiz (indice 0) e' sempre o minimo</pre>
<h2>2. Sift-up e sift-down: mantendo o invariante</h2>
<p>O heap se mantém com apenas dois gestos. No <strong>insert</strong>, coloque o elemento no fim do array (a única posição que preserva a forma completa) e faça-o <em>sift-up</em>: suba trocando com o pai enquanto for menor que ele, até encontrar seu nível. No <strong>extract-min</strong>, pegue a raiz, mova o último elemento para o topo e faça-o <em>sift-down</em>: desça trocando com o menor filho enquanto for maior que ele. Cada troca reduz a distância até a posição correta pela metade — logo, ambos custam O(log n). Um detalhe contraintuitivo e muito cobrável: construir um heap a partir de n elementos desordenados custa <strong>O(n)</strong>, não O(n log n) — basta aplicar sift-down do meio para o início, porque a maioria dos nós está perto das folhas e quase não desce. Inserir um a um com sift-up seria O(n log n) e desperdiçaria essa estrutura.</p>
<pre>class MinHeap:
    def __init__(self):
        self.a = []                      # a arvore INTEIRA e' esta lista

    def _pai(self, i):  return (i - 1) // 2
    def _esq(self, i):  return 2 * i + 1
    def _dir(self, i):  return 2 * i + 2

    def push(self, x):                   # insert + sift-up: O(log n)
        self.a.append(x)
        i = len(self.a) - 1
        while i &gt; 0 and self.a[i] &lt; self.a[self._pai(i)]:
            p = self._pai(i)
            self.a[i], self.a[p] = self.a[p], self.a[i]
            i = p

    def pop_min(self):                   # extract-min + sift-down: O(log n)
        topo = self.a[0]
        ultimo = self.a.pop()            # tira o ultimo do array
        if self.a:
            self.a[0] = ultimo
            i = 0
            while True:
                e, d = self._esq(i), self._dir(i)
                menor = i
                if e &lt; len(self.a) and self.a[e] &lt; self.a[menor]:
                    menor = e
                if d &lt; len(self.a) and self.a[d] &lt; self.a[menor]:
                    menor = d
                if menor == i:
                    break                # invariante restaurado
                self.a[i], self.a[menor] = self.a[menor], self.a[i]
                i = menor
        return topo

    def topo(self):                      # peek: O(1), nao remove
        return self.a[0]

h = MinHeap()
for v in [5, 1, 9, 3, 7]:
    h.push(v)
print([h.pop_min() for _ in range(5)])   # [1, 3, 5, 7, 9] sai ordenado</pre>
<h2>3. HeapSort e o mapa das ordenações</h2>
<p>Extrair mínimos repetidamente de um max-heap ordena o array — é o heapsort: construir o heap em O(n), depois extrair a raiz para o fim do array e restaurar o heap no prefixo restante, n vezes a O(log n), total O(n log n) <strong>sempre</strong>, no melhor e no pior caso, e <em>in-place</em> (sem array auxiliar). Compare com as rivais: quicksort é O(n log n) em média mas O(n²) no pior caso e na prática é o mais rápido por ser cache-friendly; merge sort garante O(n log n) e é estável, mas paga O(n) de memória extra; heapsort garante o pior caso e não usa memória extra, mas acessa a memória em saltos que derrotam o cache. É por isso que linguagens reais usam o <strong>introsort</strong>: quicksort com pivô aleatório que, ao detectar profundidade excessiva, cai para heapsort — velocidade do quick no caso comum, garantia do heap no caso patológico.</p>
<pre>def heap_sort(arr):                    # O(n log n) garantido, in-place
    h = []
    # versao didatica: build por pushes (pior: O(n log n))
    # versao real/stdlib: constroi em O(n) aplicando sift-down
    # do meio para o inicio, depois extrai um a um.
    heap = MinHeap()
    for x in arr:
        heap.push(x)
    return [heap.pop_min() for _ in range(len(arr))]

print(heap_sort([9, 4, 7, 1, 3]))     # [1, 3, 4, 7, 9]

# Mapa rapido das ordenacoes por comparacao:
# quick:  medio O(n log n), pior O(n^2), in-place, instavel
# merge:  sempre O(n log n), estavel, O(n) extra
# heap:   sempre O(n log n), in-place, acessos ruins p/ cache
# introsort = quick + fallback heap (padrao em C++ std::sort)</pre>
<h2>4. Fila de prioridade: onde o heap ganha dinheiro</h2>
<p>Acrescente a operação "extrair o mais prioritário" sobre o heap e você tem a fila de prioridade canônica. Os usos são onipresentes em sistemas: o <strong>Dijkstra</strong> da próxima aula pergunta a cada passo "qual é o vértice não visitado mais próximo da origem?" — heap de prioridades resolve. <strong>Agendadores</strong> de SO e de CI ordenam tarefas por prazo e urgência. O <strong>merge</strong> de k listas ordenadas mantém os k topos em um heap e extrai sempre o menor. E a <strong>mediana em fluxo</strong> (streaming) usa dois heaps: um max-heap com a metade menor e um min-heap com a metade maior, balanceados, de modo que o topo de um deles é a mediana corrente — a cada novo elemento, custo O(log n) e resposta instantânea sobre dados que nunca param de chegar.</p>
<h2>5. O truque do Top-K</h2>
<p>"Encontre os 10 vídeos mais vistos entre 1 bilhão de registros" não pede ordenação total: ordenar tudo custa O(n log n) sobre um bilhão de itens. A solução é um min-heap de tamanho K: percorra os dados uma vez; se o heap ainda não tem K elementos, insira; senão, compare o item com o topo (o menor dos K maiores até agora) e substitua apenas se ele for maior. Custo O(n log K) e memória O(K) — para K = 10, log K ≈ 3,3, então o trabalho é essencialmente linear. Ao final, o heap contém exatamente os K maiores, em alguma ordem interna. É uma das perguntas mais frequentes em entrevistas de empresas grandes, e a diferença entre ordenar tudo e manter um heap pequeno é de ordens de magnitude.</p>
<pre>def top_k(arr, k):
    # min-heap de tamanho k: topo = menor entre os k maiores
    import heapq
    h = []
    for x in arr:
        if len(h) &lt; k:
            heapq.heappush(h, x)
        elif x &gt; h[0]:        # maior que o pior dos k atuais?
            heapq.heapreplace(h, x)   # troca O(log k)
        # senao: descarta -- nunca entrara' no top-k
    return sorted(h, reverse=True)

print(top_k([5, 1, 9, 3, 7, 2, 11, 4], 3))
# [11, 9, 7] -- uma passada O(n log k), memoria O(k)</pre>
<div class="tip">💡 Implemente o min-heap do zero (sift-up/sift-down) e resolva "K-ésimo maior elemento" e "Top-K frequente" com ele. São os dois usos que mais aparecem em entrevista técnica no mundo inteiro.</div>
<div class="tip">⚠ Heap só garante a ordem da raiz: os demais elementos estão apenas "mais ou menos ordenados". Se você precisa de todos os elementos em ordem, o heap é a ferramenta errada — ordene com merge/quick ou extraia tudo com custo O(n log n) consciente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente o build-heap em O(n) aplicando sift-down de baixo para cima e compare-o, com cronômetro, contra n pushes em arrays de 10 mil e 1 milhão de elementos aleatórios.</li>
<li>Escreva a mediana em fluxo com dois heaps (max-heap da metade menor via valores negados, min-heap da metade maior) e teste alimentando 10.000 números aleatórios, conferindo a mediana a cada mil inserções.</li>
<li>Resolva "encontre os K maiores" sem heap (ordenando tudo) e com heap de tamanho K; cronometre os dois para n = 1.000.000 e K = 10 e explique a diferença pela análise de complexidade.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Heap é uma árvore binária completa guardada em array: pai = (i−1)//2, filhos = 2i+1 e 2i+2, sem ponteiros.</li>
<li>Min-heap garante pai ≤ filhos; sift-up (insert) e sift-down (extract-min) custam O(log n) e peek custa O(1).</li>
<li>Build-heap a partir de n itens custa O(n) (sift-down do meio para cima), não O(n log n).</li>
<li>HeapSort ordena em O(n log n) garantido e in-place, mas perde para quicksort na prática por acessar mal o cache.</li>
<li>Fila de prioridade via heap sustenta Dijkstra, agendadores, merge de listas, mediana em fluxo e Top-K em O(n log K).</li>
</ul>
`,
'ed-6': `<p><strong>Nesta aula, você vai aprender hash tables do fundo: como uma função transforma chave em endereço, os dois métodos de tratar colisões, load factor e rehash, o que torna uma função de hash boa, e por que o problema dos dois números que somam um alvo some quando você troca força bruta por hash.</strong></p>
<h2>1. A ideia: uma função que vira endereço</h2>
<p>Array indexa por número pequeno e denso. Hash table generaliza: uma função de hash transforma qualquer chave — um nome, um e-mail, um documento — em um índice de bucket. "ana" vira 7, e o par (chave, valor) é guardado em <code>arr[7]</code>. Buscar é recalcular o hash e ir direto ao bucket: O(1) médio, sem varredura, sem comparação com chaves vizinhas. O problema inevitável é a <strong>colisão</strong>: duas chaves diferentes podem cair no mesmo bucket, porque há infinitas chaves e finitos buckets. Toda a engenharia de hash tables é a arte de responder à pergunta: "o que faço quando dois itens querem a mesma casa?"</p>
<pre>hash("ana") = 7  --&gt; bucket 7 guarda ("ana", telefone dela)
hash("bia") = 7  --&gt; COLISAO! bia tambem quer o bucket 7.

insert/get/delete: O(1) MEDIO caso a distribuicao seja boa
pior caso: O(n) -- se TODAS as chaves colidirem num bucket so'

A aposta do hash: uma funcao bem espalhada torna o azar raro.</pre>
<h2>2. Colisões: encadeamento versus endereçamento aberto</h2>
<p>O <strong>encadeamento</strong> (chaining) é a resposta preguiçosa e robusta: cada bucket é uma pequena lista (ou, no Java 8+, uma árvore quando a lista cresce demais) de pares chave-valor. Colidiu? Pendure o par na lista do bucket. É simples, funciona mesmo com carga alta e nunca fica "sem espaço para inserir" enquanto houver memória. O <strong>endereçamento aberto</strong> (open addressing) guarda tudo no próprio array: colidiu, procure o próximo slot livre segundo uma estratégia — <em>linear probing</em> (vizinho seguinte, simples mas sofre de <em>clustering</em>, tufos de slots ocupados), <em>quadratic probing</em> (salta 1, 4, 9, 16...) ou <em>double hashing</em> (segunda função define o passo). Endereçamento aberto é mais cache-friendly; encadeamento é mais tolerante. Python dicts, Java HashMap e praticamente toda biblioteca séria escolheram um dos dois com cuidado de engenharia.</p>
<pre># Hash table com encadeamento em Python (didatica, funcional)
class HashTable:
    def __init__(self, capacidade=8):
        self.buckets = [[] for _ in range(capacidade)]
        self.tamanho = 0

    def _hash(self, chave):
        h = 0
        for ch in str(chave):
            h = (h * 31 + ord(ch)) % len(self.buckets)
        return h

    def inserir(self, chave, valor):
        b = self.buckets[self._hash(chave)]
        for i, (c, v) in enumerate(b):
            if c == chave:
                b[i] = (chave, valor)   # atualiza existente
                return
        b.append((chave, valor))
        self.tamanho += 1
        # rehash automatico quando a carga passa de 0.75
        if self.tamanho / len(self.buckets) &gt; 0.75:
            self._rehash()

    def buscar(self, chave):
        b = self.buckets[self._hash(chave)]
        for c, v in b:
            if c == chave:
                return v
        raise KeyError(chave)

    def remover(self, chave):
        b = self.buckets[self._hash(chave)]
        for i, (c, v) in enumerate(b):
            if c == chave:
                del b[i]
                self.tamanho -= 1
                return

    def _rehash(self):
        antigos = self.buckets
        self.buckets = [[] for _ in range(len(antigos) * 2)]
        self.tamanho = 0
        for b in antigos:
            for c, v in b:
                self.inserir(c, v)     # reinsere na tabela dobrada

t = HashTable()
t.inserir("ana", "1111")
t.inserir("bia", "2222")
print(t.buscar("ana"))   # 1111</pre>
<h2>3. Load factor e rehash: pagando a conta da distribuição</h2>
<p>O <strong>load factor</strong> (fator de carga) é itens divididos por buckets. Com carga baixa, quase todo bucket está vazio ou com um item, e o busca é praticamente um acesso direto. Com carga alta, as listas dos buckets engordam e cada busca vira uma mini-varredura. A política universal: quando a carga passa de um limiar (0.75 é o clássico do Java), a tabela <strong>dobra de tamanho</strong> e redistribui tudo — o <em>rehash</em>. Redistribuir custa O(n) naquele instante, mas acontece cada vez mais raramente, e o custo amortizado por inserção continua O(1) — a mesma soma geométrica dos arrays dinâmicos da aula ed-1. É o rehash que torna o "O(1) médio" uma propriedade honesta e não um desejo.</p>
<h2>4. Funções de hash boas: determinismo, uniformidade, avalanche</h2>
<p>Uma função de hash precisa de três propriedades. <strong>Determinística</strong>: a mesma chave sempre gera o mesmo hash dentro da mesma execução (senão você guarda em um bucket e procura em outro). <strong>Distribuição uniforme</strong>: chaves parecidas devem cair em buckets diferentes — a armadinha clássica é usar o comprimento da string ou os primeiros caracteres, que concentram tudo em poucos buckets. <strong>Efeito avalanche</strong>: mudar um bit da entrada deve mudar metade dos bits da saída, como uma avalanche que rearranja a montanha inteira; é isso que espalha chaves quase idênticas. Por baixo dos panos, boas funções multiplicam e misturam bits (o *31 do código acima, MurmurHash, xxHash) em vez de somar ingenuidade. Para chaves de texto, kernels e linguagens usam hashes próprios otimizados — e na prática, você usa o <code>hash</code> da linguagem ou a tabela pronta, sabendo o que acontece por dentro.</p>
<pre># djb2-like: multiplicar antes de somar espalha melhor que somar so'
def hash_texto(s):
    h = 5381
    for ch in s:
        h = ((h * 33) + ord(ch)) &amp; 0xFFFFFFFF   # mascara de 32 bits
    return h

# RUIM: so' o comprimento -- "ana", "bia", "leo" todos colidem!
def hash_ruim(s):
    return len(s)

# BOM: 1 caractere diferente muda o hash inteiro (avalanche)
print(hash_texto("ana"), hash_texto("ane"))   # valores bem diferentes</pre>
<h2>5. Usos que você já viu — e quando não usar</h2>
<p>Hash table é, provavelmente, a estrutura que você mais usa sem nomear: <code>dict</code> e <code>set</code> do Python, <code>HashMap</code> do Java, <code>Map</code>/<code>Object</code> do JavaScript, <code>unordered_map</code> do C++. Os padrões clássicos: <strong>deduplicação</strong> ("já vi esse id?" em O(1) com um set), <strong>cache e memoização</strong> (resultado associado à chave), <strong>contagem de frequência</strong> (mapa palavra → contagem), <strong>anagramas</strong> (hash das letras ordenadas iguais), índices de igualdade em bancos de dados. Mas hash não faz tudo: precisa de <strong>ordenação</strong> ou de <strong>consultas por intervalo</strong> ("todos entre 100 e 200")? Árvore e B-tree. Espaço de chaves pequeno e denso (letras a–z)? Um array direto de tamanho 26 ganha em simplicidade e cache. Hash não ordena e não range — ele apenas responde "existe?" e "qual é o valor?" depressa.</p>
<pre># O salto classico: dois numeros que somam o alvo (target)
def dois_soma(arr, alvo):
    vistos = {}                    # mapa valor --&gt; indice
    for i, x in enumerate(arr):
        falta = alvo - x           # o complemento que necesito
        if falta in vistos:        # O(1) medio: ja' vi esse numero?
            return (vistos[falta], i)
        vistos[x] = i
    return None

print(dois_soma([2, 7, 11, 15], 9))   # (0, 1): 2 + 7 = 9
# Forca bruta com dois lacos = O(n^2). Com hash = O(n).
# Esse e' o padrao "lookup de complemento" mais cobrado em entrevistas.</pre>
<div class="tip">💡 Desafio clássico: "dois números que somam o alvo" — com hash de complementos resolve em O(n), onde a força bruta é O(n²). Implemente as duas versões e sinta o salto de complexidade no cronômetro.</div>
<div class="tip">⚠ O pior caso O(n) do hash não é teoria acadêmica: ataques de hash flooding (chaves fabricadas para colidirem tudo) já derrubaram serviços reais. Linguagens modernas usam hash com sal aleatório por execução (PYTHONHASHSEED, SipHash) — e você nunca deve expor uma tabela de hash ingênua a entrada hostil sem pensar nisso.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Complete a HashTable acima com encadeamento, contagem de colisões por bucket e rehash automático; insira 1.000 chaves e reporte a maior lista de bucket antes e depois do rehash.</li>
<li>Implemente a versão com endereçamento aberto e linear probing, comparando o tempo de busca das duas estratégias para 100.000 chaves.</li>
<li>Resolva "primeira letra que se repete" e "anagramas em um grupo de palavras" usando apenas hashes, explicando por que cada solução é O(n) médio.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Hash transforma chave em índice de bucket: get/insert/delete O(1) médio, O(n) no pior caso de colisões concentradas.</li>
<li>Encadeamento guarda lista (ou árvore) por bucket; endereçamento aberto procura slots livres (linear, quadrático, double hashing).</li>
<li>Load factor acima de ~0.75 dispara rehash com tabela dobrada — custo amortizado O(1), igual aos arrays dinâmicos.</li>
<li>Função boa é determinística, uniforme e com avalanche; chaves parecidas devem cair em buckets distantes.</li>
<li>Hash responde igualdade e associação; para ordenação e intervalos, use árvores/B-trees; para espaços densos pequenos, array direto.</li>
</ul>
`,
'ed-7': `<p><strong>Nesta aula, você vai aprender grafos de cima a baixo: representação por lista de adjacência e matriz, BFS como onda que encontra o caminho mais curto, DFS como imersão para ciclos e ordem topológica, Dijkstra com relaxamento de arestas — e Union-Find como o atalho quase O(1) para componentes.</strong></p>
<h2>1. Grafos: quando a relação é o problema</h2>
<p>Árvore é um grafo sem ciclos: cidades ligadas por estradas, pessoas ligadas por amizades, páginas ligadas por links, tarefas ligadas por dependências. O grafo generaliza tudo: vértices conectados por arestas, com ou sem direção (amizade é mútua; seguir alguém no Instagram, não), com ou sem peso (distância entre cidades tem quilômetros; uma amizade, não). As duas representações canônicas são a <strong>lista de adjacência</strong> — para cada vértice, a lista de seus vizinhos — que custa O(V + E) de memória e domina grafos esparsos reais (redes sociais têm milhões de vértices e arestas comparativamente poucas); e a <strong>matriz de adjacência</strong> — grade V×V com o peso em cada célula — que custa O(V²) e só vale para grafos densos ou quando você testa arestas individuais com frequência. A escolha é um retrato do seu problema: esparso pede lista, denso pede matriz.</p>
<pre>Lista de adjacencia (padrao p/ grafos esparsos):

   A --- B
   |     |
   C --- D        adj = {
                     "A": ["B", "C"],
  (sem pesos)             "B": ["A", "D"],
                     "C": ["A", "D"],
                     "D": ["B", "C"],
                   }

Matriz (denso, O(V^2) memoria):
       A   B   C   D
     A 0   1   1   0
     B 1   0   0   1
     C 1   0   0   1
     D 0   1   1   0</pre>
<h2>2. BFS: a onda que encontra o caminho mais curto</h2>
<p>O BFS (busca em largura) é uma onda circular: começa na origem, marca todos os vizinhos (camada 1), depois todos os vizinhos dos vizinhos (camada 2), e assim por diante. Como ele expande camada por camada, a primeira vez que alcança um alvo é obrigatoriamente pelo caminho mais curto — em arestas — em grafos não ponderados. A mecânica é fila mais conjunto de visitados: desenfileira, marca os vizinhos não visitados no fim da fila, registra distância pai como distância + 1. Custo O(V + E): cada vértice e cada aresta são tocados uma vez. BFS é também o motor de "número de ilhas" em grades, de menor número de movimentos em tabuleiros e do word ladder (transformar uma palavra em outra trocando uma letra por vez).</p>
<pre># BFS em grafo nao ponderado: distancia minima em arestas
from collections import deque

def bfs(grafo, origem):
    dist = {origem: 0}
    fila = deque([origem])          # a "onda" que se expande
    while fila:
        u = fila.popleft()          # sai pela frente (FIFO)
        for v in grafo.get(u, []):
            if v not in dist:       # primeira visita = caminho curto
                dist[v] = dist[u] + 1
                fila.append(v)      # entra no fim da fila
    return dist

grafo = {"A": ["B", "C"], "B": ["A", "D"],
         "C": ["A", "D"], "D": ["B", "C"]}
print(bfs(grafo, "A"))
# {'A': 0, 'B': 1, 'C': 1, 'D': 2}  -- D a 2 arestas de A (via B ou C)</pre>
<h2>3. DFS: a imersão até o fundo (e os problemas que ela resolve)</h2>
<p>O DFS (busca em profundidade) é o oposto temperamental: em vez de expandir em camadas, ele desce por um caminho até o fundo, volta (backtrack) e desce por outro. Pilha ou recursão realizam o backtrack. O DFS encontra ciclos, calcula a <strong>ordem topológica</strong> (ordenar tarefas com dependências: se A precisa de B antes, B vem antes de A — o famoso course schedule), descobre componentes conexas, resolve labirintos e faz flood fill em imagens. O truque do DFS é que o caminho de descida deixa uma trilha de ancestrais: encontrar um vértice já na trilha significa ciclo. É a estrutura por trás de "este grafo de dependências é viável?" em compiladores e gerenciadores de pacotes.</p>
<pre># DFS iterativo com pilha explicita (evita estourar o call stack)
def componentes(grafo):
    visitados = set()
    resultado = []
    for inicio in grafo:                 # novo componente?
        if inicio in visitados:
            continue
        pilha = [inicio]
        visitados.add(inicio)
        comp = []
        while pilha:
            u = pilha.pop()              # LIFO: desce ate' o fundo
            comp.append(u)
            for v in grafo.get(u, []):
                if v not in visitados:
                    visitados.add(v)
                    pilha.append(v)
        resultado.append(comp)
    return resultado

# flood fill / ilhas numa grade: mesma ideia, vizinhos = 4 direcoes
# ordem topologica: DFS pos-ordem invertido em grafo dirigido</pre>
<h2>4. Dijkstra: caminho mínimo quando arestas têm peso</h2>
<p>Quando arestas custam quilômetros, minutos ou dinheiro, BFS pelos pesos ingênuos falha: o caminho com menos arestas pode ser o mais caro. O <strong>Dijkstra</strong> resolve com um heap de prioridades: a cada passo, extrai o vértice não finalizado com a menor distância conhecida (a fila de prioridade da aula ed-5 trabalhando) e <em>relaxa</em> suas arestas — se via u até v custar menos que a distância atual de v, atualize. A correção depende de pesos não negativos: quando o menor vértice sai do heap, nenhuma rota alternativa pode melhorá-lo, porque qualquer desvio só adicionaria custo positivo. Custo O((V + E) log V) com heap. Com pesos negativos, o algoritmo quebra — a correção é o Bellman-Ford, O(V·E), mais lento e raramente necessário; e em grafos densos sem heap, a versão com seleção linear O(V²) pode empatar.</p>
<pre># Dijkstra com heap: o "mais proximo ainda nao visitado" sai primeiro
import heapq

def dijkstra(grafo, origem):
    # grafo: {u: [(v, peso), ...]}
    dist = {origem: 0}
    heap = [(0, origem)]
    while heap:
        d, u = heapq.heappop(heap)        # menor distancia pendente
        if d &gt; dist.get(u, 10**18):
            continue                      # entrada velha, ignora
        for v, w in grafo.get(u, []):
            nd = d + w                    # relaxamento da aresta
            if nd &lt; dist.get(v, 10**18):
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    return dist

g = {"A": [("B", 4), ("C", 1)], "C": [("B", 2), ("D", 5)],
     "B": [("D", 1)], "D": []}
print(dijkstra(g, "A"))
# {'A': 0, 'C': 1, 'B': 3, 'D': 4}  via A-C-B-D, nao o caminho direto</pre>
<h2>5. Os problemas canônicos e Union-Find</h2>
<p>Domine estes seis e você cobre 80% do que entrevistas e sistemas reais pedem de grafos: <strong>(1)</strong> number of islands (grade tratada como grafo, flood fill por DFS/BFS); <strong>(2)</strong> voos mais baratos com no máximo K escalas (BFS por camadas de escalas); <strong>(3)</strong> course schedule (ciclo em grafo dirigido detectado por DFS = ordem topológica impossível); <strong>(4)</strong> conexão redundante (ciclo em grafo não dirigido — território do Union-Find); <strong>(5)</strong> word ladder (BFS onde cada nó é palavra e arestas ligam palavras a uma letra de distância); <strong>(6)</strong> tempo de atraso de rede (Dijkstra clássico). O <strong>Union-Find</strong> (disjoint set) merece parágrafo próprio: mantém conjuntos disjuntos com duas operações — <code>find(x)</code> retorna o representante do conjunto de x, <code>union(x, y)</code> funde conjuntos. Com <em>path compression</em> (apontar cada nó visitado direto para a raiz) e <em>union by rank</em> (pendurar a árvore menor sob a maior), o custo é O(α(n)) — a função de Ackermann inversa, tão perto de O(1) que na prática é constante para qualquer n real. É a ferramenta do Kruskal (árvore geradora mínima) e da detecção de ciclos em grafos não dirigidos.</p>
<pre>class UnionFind:
    def __init__(self, n):
        self.pai = list(range(n))    # cada um e' seu proprio chefe
        self.rank = [0] * n          # altura aproximada da arvore

    def find(self, x):
        while self.pai[x] != x:
            self.pai[x] = self.pai[self.pai[x]]  # compressao de caminho
            x = self.pai[x]
        return x

    def union(self, x, y):
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False             # ja' na mesma componente: ciclo!
        if self.rank[rx] &lt; self.rank[ry]:
            rx, ry = ry, rx
        self.pai[ry] = rx
        if self.rank[rx] == self.rank[ry]:
            self.rank[rx] += 1
        return True

uf = UnionFind(4)
print(uf.union(0, 1), uf.union(2, 3), uf.union(1, 2))
print(uf.union(0, 3))   # False -- 0 e 3 ja' estao no mesmo grupo</pre>
<div class="tip">💡 Grafos é o tema que mais separa júnior de sênior em entrevista. Domine BFS/DFS profundamente (grades, level-order, backtracking) antes de partir para Dijkstra e A*. Quem enxerga BFS em um problema de tabuleiro já está na frente.</div>
<div class="tip">⚠ Dijkstra com peso negativo não é "um pouco errado" — é silenciosamente errado: o vértice extraído como finalizado pode ser melhorado depois por um caminho que o algoritmo declarou impossível. Se houver peso negativo possível, use Bellman-Ford (ou prove que ele nunca ocorre nos seus dados).</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente number of islands em uma grade de 0s e 1s usando DFS iterativo, e depois BFS; compare o consumo de pilha dos dois em uma grade 1.000×1.000 toda de 1s.</li>
<li>Resolva o course schedule: dadas dependências de pré-requisitos, retorne uma ordem válida ou detecte o ciclo com DFS (marcadores de não visitado / na pilha / finalizado).</li>
<li>Implemente Dijkstra com reconstrução de caminho (guardando o pai de cada vértice) e teste em um grafo onde o caminho mais curto em arestas não é o mais barato em peso.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Lista de adjacência domina grafos esparsos (O(V+E)); matriz de adjacência serve a grafos densos com acesso direto a arestas.</li>
<li>BFS expande por camadas com fila: encontra o caminho mais curto em arestas em grafos não ponderados, custo O(V+E).</li>
<li>DFS desce e faz backtrack com pilha: detecta ciclos, ordem topológica, componentes conexas e flood fill, custo O(V+E).</li>
<li>Dijkstra combina heap de prioridades com relaxamento: caminho mínimo com pesos não negativos em O((V+E) log V); negativos exigem Bellman-Ford.</li>
<li>Union-Find com path compression e union by rank responde "mesmo conjunto?" em O(α(n)) ≈ O(1) — base de Kruskal e detecção de ciclos.</li>
</ul>
`,
'ed-8': `<p><strong>Nesta aula, você vai aprender ordenação avançada: os algoritmos que importam na prática, estabilidade, o teorema do limite inferior Ω(n log n) e suas exceções, e o projeto final do semestre — uma biblioteca completa de estruturas de dados com testes e benchmarks comparáveis.</strong></p>
<h2>1. O mapa das ordenações que importam</h2>
<p>Ordenar parece resolvido — a linguagem já traz <code>sort</code> — até que você precise de garantias: estabilidade, memória constante, dados quase ordenados, disco lento, chaves pequenas e limitadas. O mapa completo: <strong>bubble, selection e insertion sort</strong> são O(n²) no geral, úteis para ensino e para listas minúsculas; o insertion, porém, é O(n) em dados quase ordenados e lidera por ser adaptativo e com overhead baixíssimo — por isso fecha todo introsort industrial. <strong>Merge sort</strong> divide para conquistar em O(n log n) sempre, é estável e usa O(n) extra — base da ordenação externa em disco. <strong>Quicksort</strong> é O(n log n) na média, in-place e cache-friendly: o padrão prático mundial, desde que o pivô não seja ingênuo (pivô mediano ou aleatório evita o pior caso). <strong>Counting, radix e bucket sort</strong> vazam do limite inferior porque abandonam comparações e exploram hipóteses sobre os dados.</p>
<pre># Merge sort: divide p/ conquistar, estavel, O(n log n) sempre
def merge_sort(arr):
    if len(arr) &lt;= 1:
        return arr
    meio = len(arr) // 2
    esq = merge_sort(arr[:meio])
    dir = merge_sort(arr[meio:])
    resultado, i, j = [], 0, 0        # intercalacao linear O(n)
    while i &lt; len(esq) and j &lt; len(dir):
        if esq[i] &lt;= dir[j]:        # &lt;= preserva estabilidade
            resultado.append(esq[i]); i += 1
        else:
            resultado.append(dir[j]); j += 1
    return resultado + esq[i:] + dir[j:]

print(merge_sort([5, 2, 9, 1, 7]))   # [1, 2, 5, 7, 9]</pre>
<h2>2. Quicksort e o pivô que decide tudo</h2>
<p>O quicksort escolhe um pivô, particiona o array em menores e maiores que ele, e recursiona nos dois lados. Com pivô mediano (ou aleatório), cada lado tem metade dos itens e o custo total é O(n log n); com pivô sempre o primeiro elemento de dados já ordenados, cada partição descarta um único elemento e o custo degenera para O(n²) — o ataque clássico contra implementações ingênuas. O <strong>introsort</strong> das bibliotecas modernas combina as três armas: quicksort rápido no caso comum, heapsort O(n log n) garantido quando a profundidade de recursão estoura certo limite, e insertion sort para fatias finais minúsculas onde o overhead do quick não compensa. Estudar o introsort é estudar a filosofia da engenharia: algoritmo ótimo no caso comum com rede de segurança para o caso patológico.</p>
<pre># Quicksort didatico com pivo aleatorio (evita o pior caso ordenado)
import random

def quick_sort(arr):
    if len(arr) &lt;= 1:
        return arr
    pivo = arr[random.randrange(len(arr))]
    menores = [x for x in arr if x &lt; pivo]
    iguais  = [x for x in arr if x == pivo]
    maiores = [x for x in arr if x &gt; pivo]
    return quick_sort(menores) + iguais + quick_sort(maiores)

# medio O(n log n), in-place na versao real; esta versao usa O(n)
# de memoria extra por simplicidade didatica.
print(quick_sort([5, 2, 9, 1, 7, 2]))  # [1, 2, 2, 5, 7, 9]</pre>
<h2>3. Estabilidade: empates contam histórias</h2>
<p>Um algoritmo de ordenação é <strong>estável</strong> quando elementos empatados mantêm a ordem relativa de entrada. Isso parece preciosismo até o momento em que você ordena por dois critérios: primeiro por nome, depois por data de nascimento — com ordenação estável, o segundo passo preserva a ordem por nome dentro de cada data. Sem estabilidade, o segundo critério destrói o primeiro e você precisa de comparadores compostos (possível, mas frágil). Merge sort e counting sort são estáveis; quicksort e heapsort, não. Bancos de dados, planilhas e qualquer relatório ordenado por múltiplas colunas dependem dessa propriedade — saber se o seu algoritmo é estável é parte da especificação do seu código.</p>
<h2>4. O teorema do limite inferior e as suas exceções honestas</h2>
<p>Qualquer ordenação que decide só por comparações entre elementos precisa de pelo menos Ω(n log n) comparações no pior caso — é um teorema sobre árvores de decisão: para distinguir n! permutações você precisa de uma árvore de profundidade suficiente, e log2(n!) é Ω(n log n). A consequência prática é libertadora: nenhum algoritmo por comparação vai vencer esse piso, então a decisão entre merge, quick e heap é sobre constantes, memória e estabilidade, não sobre fugir da complexidade. As exceções honrosas abandonam comparações e pagam com hipóteses sobre os dados: <strong>counting sort</strong> ordena inteiros em faixa pequena (notas 0–100) por contagem direta em O(n + k); <strong>radix sort</strong> ordena strings e inteiros dígito a dígito em O(n·d); <strong>bucket sort</strong> distribui itens em baldes por faixa de valor. Quando as hipóteses valem, o O(n) é real; quando não valem, volte às comparações.</p>
<pre># Counting sort: inteiros numa faixa pequena -- O(n + k), estavel
def counting_sort(arr, maximo=100):
    contagem = [0] * (maximo + 1)     # um balde por valor possivel
    for x in arr:
        contagem[x] += 1
    resultado = []
    for valor, qtd in enumerate(contagem):
        resultado.extend([valor] * qtd)
    return resultado

print(counting_sort([3, 0, 2, 3, 1, 100, 2]))
# [0, 1, 2, 2, 3, 3, 100] -- sem UMA comparacao sequer.
# Preco: a faixa de valores precisa ser pequena e conhecida.</pre>
<h2>5. Projeto final do semestre: a biblioteca completa</h2>
<p>Chegou a hora de consolidar o semestre em um único artefato honesto: uma biblioteca de estruturas de dados implementada do zero, testada e medida. O escopo é deliberadamente o mapa inteiro da matéria — se você consegue construir cada peça, você entende a matéria. Os requisitos não são opcionais: testes unitários por estrutura (incluindo casos-limite: vazia, um elemento, duplicados, extremo), análise de complexidade documentada na docstring de cada operação, e um benchmark comparando array dinâmico, lista ligada, BST e hash table no <em>mesmo</em> workload (n = 10 mil, 100 mil e 1 milhão) com os mesmos tipos de operação — inserir, buscar o presente, buscar o ausente, remover. O benchmark é o documento: números, não opiniões.</p>
<pre>PROJETO FINAL — estrutioteca/ (uma biblioteca por modulo)

  1. vetor.py     array dinamico: push/pop/get/inserir + testes
  2. lista.py     lista ligada + pilha + fila circular + testes
  3. bst.py       BST: inserir/buscar/remover/in-order + testes
  4. heap.py      min-heap + fila de prioridade + top-K + testes
  5. hashmap.py   encadeamento + load factor + rehash + testes
  6. grafo.py     BFS, DFS, Dijkstra, union-find + testes
  7. ordenar.py   merge sort + quick sort + counting + testes

benchmark.py: mesmo workload, 3 estruturas, n = 10k / 100k / 1M
  operacoes: inserir tudo | buscar existente | buscar AUSENTE
             remover-metade | imprimir ordenado (BST/hash nao tem!)

Cada operacao documentada: complexidade, pior caso, memoria.
Cada modulo: testes de borda ANTES de considerar "pronto".</pre>
<p>O que esse projeto prova para quem o lê (e para você, seis meses depois): que você entende memória (contíguo versus ponteiros, e o preço de cada um em cache); que calcula antes de codar, escolhendo a estrutura pela operação dominante do workload; que mede em vez de achar; e que testa cada estrutura nos casos-limite que outras pessoas esquecem. Nenhuma habilidade deste semestre aparece em um currículo na forma de palavras — ela aparece na forma deste repositório, com números.</p>
<div class="tip">💡 Formatura do semestre: o benchmark do projeto final é o documento mais honesto do seu portfólio de fundamentos — números reais de array versus BST versus hash no mesmo workload. Isso é o que um engenheiro sênior apresenta quando alguém pergunta "qual estrutura devo usar?"</div>
<div class="tip">⚠ Nunca declare um algoritmo "mais rápido" a partir de um único n pequeno: constantes dominam em n = 100 e assintótica domina em n = 10⁶. Benchmark sério varre três ordens de grandeza e reporta todas — o gráfico de crescimento é a verdadeira resposta.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente merge sort, quicksort (pivô aleatório) e counting sort; cronometre os três em dados aleatórios, ordenados e inversamente ordenados para n = 10 mil, 100 mil e 1 milhão, e explique cada desvio da previsão teórica.</li>
<li>Monte a biblioteca do projeto final começando por vetor + lista + pilha + fila circular, com testes para cada estrutura antes de seguir para BST, heap, hash e grafos.</li>
<li>Escreva o benchmark comparativo do projeto e uma página de conclusões: para cada operação do workload, qual estrutura venceu, por quê — em termos de complexidade e de memória/cache — e quando a resposta muda.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Insertion é O(n) em dados quase ordenados; merge sort garante O(n log n) estável com O(n) extra; quicksort lidera a prática com pivô mediano/aleatório.</li>
<li>Introsort (quick + fallback heapsort + insertion para fatias pequenas) é o padrão industrial: rápido no comum, garantido no patológico.</li>
<li>Estabilidade preserva a ordem de empates — essencial em ordenação por múltiplos critérios.</li>
<li>Toda ordenação por comparação é Ω(n log n); counting/radix/bucket alcançam O(n) apenas com hipóteses sobre os dados.</li>
<li>O projeto final consolida a matéria: biblioteca testada com complexidade documentada e benchmark array × lista × BST × hash no mesmo workload.</li>
</ul>
`,
'so-1': `<p><strong>Nesta aula, você vai aprender o que é um sistema operacional de verdade: a mentira confortável que ele conta para cada programa, as quatro responsabilidades do kernel, as grandes arquiteturas (monolítica, microkernel, híbrida), a sequência do boot e o custo invisível de cruzar a fronteira entre modo usuário e modo kernel.</strong></p>
<h2>1. A mentira confortável que todo programa acredita</h2>
<p>Abra qualquer aplicativo e ele acredita em três mentiras úteis: que tem uma CPU só para ele, que a memória é infinita e que o disco é exclusivamente seu. As três são falsas. O sistema operacional é o programa que sustenta a ilusão multiplexando tudo: dezenas de processos dividindo os mesmos núcleos, somando mais memória virtual do que a RAM física comporta, gravando nos mesmos discos. O <strong>kernel</strong> é o núcleo desse programa — o único código que roda com privilégio total sobre o hardware — e cada aplicativo conversa com ele por um contrato chamado <strong>syscall</strong> (chamada de sistema): "quero ler este arquivo", "quero mais memória", "quero criar um processo". É uma relação de condomínio: cada morador vive sua vida privada, mas a estrutura, a água e a portaria são administradas centralmente — e ninguém entra na sala de máquinas sem pedir ao síndico.</p>
<h2>2. As quatro responsabilidades do kernel</h2>
<pre>1. ABSTRACAO (esconder o hardware com modelos faceis):
     processo  = CPU falsa e exclusiva por programa
     arquivo   = disco organizado em nomes e pastas
     socket    = rede como se fosse um cano de bytes
     memoria virtual = RAM privada e enorme por processo

2. GERENCIAMENTO (dividir recursos escassos com justica):
     quem roda quando (escalonamento), quanto de RAM,
     qual o disco acessa primeiro, quotas de rede/CPU

3. ISOLAMENTO E PROTECAO (ninguem espia ninguem):
     um processo NAO le a memoria de outro;
     privilegios (root/admin) controlam o sensivel;
     o hardware ajuda: aneis de privilegio, page tables,
     instrucoes privilegiadas so' no modo kernel

4. API (o contrato com os programas):
     syscalls: open, read, write, fork, mmap, socket...
     tudo que toca hardware passa por aqui</pre>
<p>Repare na ordem: abstrair primeiro, porque sem abstração cada programa precisaria falar com o controlador de disco específico daquele modelo de máquina. O SO é a camada que transforma eletrônica especializada em conceitos universais — arquivo, processo, janela, soquete. Programar para Unix ou Windows é programar para essas abstrações, nunca para o ferro diretamente. Daí o custo de portar um sistema de arquivos ou um driver quando uma abstração vaza.</p>
<h2>3. Modo usuário × modo kernel: a porta com detector de metais</h2>
<p>O processador moderno tem pelo menos dois modos de execução. No <strong>modo usuário</strong>, o aplicativo roda restrito: não pode acessar hardware diretamente, não pode ler a memória de outros processos, não pode executar instruções perigosas. No <strong>modo kernel</strong>, o código tem chave mestra. A travessia entre os dois — via syscall ou interrupção — tem preço alto: salvar contexto, trocar pilhas, invalidar caches, voltar. São milhares de ciclos por travessia, razão pela qual chamadas de sistema são caras e pelo qual técnicas de batching (agrupar I/O), buffers grandes e syscalls em lote existem. Um programa que lê um arquivo byte a byte faz um milhão de atravessias; o que lê em blocos de 1 MB faz mil — mesma informação, custo mil vezes menor de pedágio.</p>
<pre># Syscalls na pratica: o programa pede, o kernel executa.
# Python de alto nivel esconde, mas por baixo sao syscalls:

import os

fd = os.open("dados.txt", os.O_RDONLY)  # syscall openat()
bloco = os.read(fd, 4096)               # syscall read(): copia
#   kernel -> memoria do usuario, apos validar o descritor
n = os.write(1, b"oi via kernel\n")     # syscall write() p/ stdout
os.close(fd)                            # syscall close()

# --- O que strace (Linux) revela atras de um "ls" simples ---
# execve(...) = 0                 o programa nem existe ainda
# brk(NULL) = ...                 pede memoria ao kernel
# openat(...) = 3                 abre diretorios e libs
# read(...) = ..., getdents64()   le as entradas do diretorio
# write(1, ...) = ...             imprime a listagem
# exit_group(0)                   o kernel encerra o processo
# Um comando "simples": centenas de syscalls invisiveis.</pre>
<h2>4. Arquiteturas de kernel: onde mora a complexidade</h2>
<ul>
<li><strong>Monolítico:</strong> quase tudo dentro do kernel — escalonador, sistema de arquivos, drivers, pilha de rede (Linux clássico, BSD). Rápido porque chamadas internas não cruzam fronteiras, mas um driver bugado derruba o sistema inteiro junto: não há isolamento interno.</li>
<li><strong>Microkernel:</strong> o kernel guarda o mínimo (escalonamento, comunicação, memória) e o resto — drivers, arquivos, rede — roda em processos de usuário isolados (Minix, QNX, muito usados em embarcados e automotivos). Mais seguro, um pouco mais lento por ter mais travessias.</li>
<li><strong>Híbrido:</strong> o meio-termo pragmático do mundo real — NT do Windows e XNU do macOS/iOS misturam serviços no kernel com estrutura microkernel onde convém.</li>
<li><strong>Exokernel e unikernel:</strong> radicalidade de pesquisa e nuvem — o kernel expõe o hardware quase cru e cada aplicação monta seus próprios serviços por cima; unikernel compila aplicação + SO mínimo em uma única imagem executável.</li>
</ul>
<pre>       MONOLITICO          MICROKERNEL          HIBRIDO
   +----------------+   +----------------+   +----------------+
   |    drivers     |   |     (kernel    |   |   parte dos    |
   |  sistema de arq|   |  minimo: IPC,  |   |   servicos no  |
   |     rede       |   |  escalon., mem)|   |   kernel       |
   |  escalonador   |   |                |   |   resto fora   |
   +----------------+   +----------------+   +----------------+
   | drivers e FS em |   | FS e drivers    |   |  NT / XNU:     |
   | processos users |   | como processos  |   |  meio-termo    |
   +----------------+   +----------------+   +----------------+
   rapido, 1 bug       seguro, mais       pragmatico:
   derruba tudo        travessias         (Windows, macOS)</pre>
<h2>5. Boot: do botão power ao prompt</h2>
<p>Ligar a máquina dispara uma cadeia de delegações, cada elo entregando controle ao próximo: o <strong>firmware UEFI/BIOS</strong> acorda o hardware e procura um dispositivo inicializável; o <strong>bootloader</strong> (GRUB, systemd-boot, Boot Manager) carrega o kernel e a imagem inicial de RAM (initramfs) com os drivers mínimos; o kernel se inicializa, monta o sistema de arquivos raiz e executa o processo <strong>init</strong> (systemd, PID 1), que sobe serviços em paralelo respeitando dependências e por fim libera o login. Cada etapa é um programa que poderia falhar — e post-mortems de boot lento são, quase sempre, serviços serializados esperando dependências desnecessárias.</p>
<pre>botao power
  --&gt; firmware UEFI: testa hardware, acha o disco
  --&gt; bootloader (GRUB): carrega kernel + initramfs na RAM
  --&gt; kernel: drivers minimos, monta "/" (rootfs)
  --&gt; init (systemd, PID 1): sobe servicos por dependencia
  --&gt; login / interface grafica

# Inspecionando no Linux:
#   systemd-analyze blame   -- quem atrasou o boot?
#   ls -l /proc/1/exe       -- quem e' o PID 1 aqui?
#   cat /proc/self/status   -- seu processo, campo a campo</pre>
<div class="tip">💡 Prática obrigatória: rode <code>strace ls</code> (Linux) ou o Process Monitor (Windows) e conte as syscalls de um comando "simples". São centenas. O SO está trabalhando por você em cada uma — enxergar isso uma vez muda como você escreve I/O para sempre.</div>
<div class="tip">⚠ Não subestime o custo da fronteira usuário/kernel: código que faz uma syscall por byte ou por linha desperdiça 99% do tempo no pedágio. Leia e escreva em blocos, agrupe operações e prefira APIs em lote sempre que o kernel oferecer.</div>
<h2>Exercício proposto</h2>
<ol>
<li>No Linux, rode o mesmo programa com <code>strace -c</code> (resumo por syscall) e identifique as três chamadas mais frequentes e as mais caras; explique o que cada uma faz.</li>
<li>Desenhe a cadeia de boot da sua máquina (UEFI → bootloader → kernel → init → serviços) e use <code>systemd-analyze blame</code> ou equivalente para achar o maior gargalo.</li>
<li>Escreva um programa que lê um arquivo de duas formas — byte a byte e em blocos de 64 KB — cronometre as duas e explique a diferença pelo custo de travessia usuário/kernel.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O SO sustenta a mentira confortável: CPU, RAM e disco "exclusivos" para cada programa, multiplexados pelo kernel.</li>
<li>Quatro responsabilidades: abstrair o hardware, gerenciar recursos, isolar e proteger processos, oferecer syscalls como contrato.</li>
<li>Modo usuário é restrito; modo kernel tem privilégio total — cada travessia custa milhares de ciclos, por isso batching importa.</li>
<li>Arquiteturas: monolítico (rápido, frágil), microkernel (isolado), híbrido (Windows/macOS) e exokernel/unikernel (pesquisa/nuvem).</li>
<li>O boot é uma cadeia UEFI → bootloader → kernel → init (PID 1) → serviços → login, inspecionável com ferramentas do próprio SO.</li>
</ul>
`,
'so-2': `<p><strong>Nesta aula, você vai aprender processos e threads de verdade: o que o kernel guarda sobre cada programa no PCB, o ciclo de vida completo, o custo do context switch, o que threads compartilham e o que mantêm privado, fork/exec no Unix e os fenômenos de zumbi e órfão.</strong></p>
<h2>1. Processo é programa em execução — com identidade e ficha completa</h2>
<p>Um programa é um arquivo morto em disco. Um <strong>processo</strong> é esse programa acordado, ocupando memória, com arquivos abertos, credenciais, pilha de chamadas e uma identidade numérica: o <strong>PID</strong>. Tudo o que o kernel sabe sobre ele fica no <strong>PCB</strong> (process control block), a "ficha" do processo: estado atual, registradores salvos, espaço de endereço (a memória virtual dele), tabela de arquivos abertos, prioridade, sinais pendentes. Quando o escalonador decide trocar de processo, é o PCB que é descarregado e o PCB seguinte que é carregado — o context switch é, literalmente, trocar de ficha.</p>
<pre>        estado do processo ao longo da vida:

 NOVO --&gt; PRONTO --&gt; EXECUTANDO --&gt; TERMINADO
            ^            |   |
            |            |   +-- pede I/O --&gt; ESPERA (bloqueado)
            +------------+       volta quando o I/O termina
            (escalonador decide quem roda)

PCB (a ficha que o kernel guarda de cada processo):
  PID, estado, prioridade
  registradores + PC (onde parou no codigo)
  espaco de endereco virtual (processo, memoria, heap, stack)
  arquivos abertos (tabela de descritores)
  credenciais (uid/gid), sinais, contabilizacao de CPU</pre>
<h2>2. Context switch: o pedágio invisível</h2>
<p>Trocar de processo parece instantâneo — e é rápido, da ordem de microsegundos — mas não é grátis: o kernel salva registradores, pilha e estado do processo que sai, restaura os do que entra, troca tabelas de páginas e ainda paga o imposto oculto de caches frios (instruções e dados do processo novo não estão no cache). Todo esse tempo é <em>overhead puro</em>: ninguém avançou no trabalho útil. Com milhões de trocas por segundo, a fração desperdiçada vira visível em qualquer perfil. Por isso sistemas eficientes preferem lotes mais longos de trabalho por execução, e por isso a migração para threads quando o trabalho é fino demais para merecer um processo inteiro.</p>
<h2>3. Threads: o processo que divide o salão, não o prédio</h2>
<p>Uma <strong>thread</strong> é um fluxo de execução <em>dentro</em> de um processo. Threads irmãs compartilham o mesmo espaço de endereço — heap, variáveis globais, arquivos abertos, credenciais — mas cada uma tem seu próprio <strong>stack</strong>, seus registradores e seu contador de programa (PC). A analogia é um restaurante: o processo é o salão com cozinha e estoque comuns; cada thread é um garçom com sua bandeja (stack) e seu roteiro (PC), circulando pelo mesmo salão. Comunicação entre threads é barata porque basta ler a memória comum — e exatamente por isso é perigosa: sem sincronização, dois garçons mexendo no mesmo pedido escrevem por cima um do outro (aula so-3).</p>
<pre>Processo com 3 threads:

  +------------------- PROCESSO -------------------+
  |  codigo | heap | variaveis globais | arquivos  |  &lt;-- COMPARTILHADO
  |  [T1: stack + regs + PC]                        |
  |  [T2: stack + regs + PC]     cada thread tem    |  -- PRIVADO
  |  [T3: stack + regs + PC]     so' a sua bandeja  |
  +-------------------------------------------------+

Criar thread: barato (sem copiar memoria, sem novo espaco)
Trocar de thread: mais barato que trocar de processo
Risco: memoria comum sem trava = race condition</pre>
<p>Os modelos de mapeamento thread→kernel variam: <strong>1:1</strong> (Linux e Windows modernos: cada thread de usuário é uma thread do kernel, paralelismo real, view fiel); <strong>N:1</strong> (muitas threads de usuário sobre um núcleo do kernel — leve, mas uma syscall bloqueante congela todas); <strong>M:N</strong> (pool de N threads de usuário sobre M núcleos — o modelo de goroutines do Go e de green threads, que equilibra leveza e paralelismo). Quando uma linguagem promete "milhões de threads", ela está quase sempre falando de um modelo M:N com threads multiplexadas pelo runtime, não de threads 1:1 do kernel.</p>
<pre># Threads em Python: compartilham memoria, dao esforco paralelo
# (limitado pelo GIL p/ CPU puro; util p/ I/O concorrente)
import threading, time

resultados = []

def trabalhador(nome, atraso):
    time.sleep(atraso)                 # simula espera de I/O
    resultados.append(nome)            # memoria comum: cuidado!

t1 = threading.Thread(target=trabalhador, args=("A", 0.3))
t2 = threading.Thread(target=trabalhador, args=("B", 0.1))
t1.start(); t2.start()                 # as duas rodam (sobrepostas)
t1.join();  t2.join()                  # espera as duas terminarem
print(resultados)                      # ['B', 'A']: ordem de chegada</pre>
<h2>4. Criação de processos: fork e exec, o dueto Unix</h2>
<p>No Unix, criar um programa novo é uma coreografia de dois passos. O <strong>fork</strong> clona o processo atual: o filho nasce com cópia (quase sempre preguiçosa, copy-on-write — aula so-4) da memória, dos descritores e do contexto do pai. Em seguida, um dos dois executa o <strong>exec</strong>: substitui completamente a própria imagem (código, dados, posição) pelo novo programa carregado do disco. O resultado líquido é o padrão <code>fork + exec</code> de todo shell: "duplique-se, e então vire outro programa". O Windows escolheu o atalho atômico: <code>CreateProcess</code> cria e carrega de uma vez — mais simples de usar, mais complexo por dentro.</p>
<pre># fork/exec em Python (Unix): clona, depois vira outro programa
import os, sys

pid = os.fork()                    # nasce o filho: do mesmo ponto!
if pid == 0:
    # ----- processo filho -----
    os.execvp("ls", ["ls", "-l"])  # SUBSTITUI a imagem por /bin/ls
    # nunca volta aqui: a imagem antiga deixou de existir
else:
    # ----- processo pai -----
    _, status = os.waitpid(pid, 0)   # coleta o termino do filho
    print("filho terminou com status", status)

# A arvore resultante (pstree): shell --&gt; ls
# folk: a copia e' semantica; o copy-on-write a torna barata.</pre>
<h2>5. Zumbi e órfão: o ciclo de vida tem burocracia</h2>
<ul>
<li><strong>Zumbi (zombie):</strong> o processo terminou, mas o pai ainda não coletou o status de saída com <code>wait</code>. O kernel mantém uma entrada morta na tabela de processos só para guardar o código de término — memória e tempo de CPU já foram liberados, mas a ficha continua ocupando uma linha. Processo zumbi demais = tabela cheia de fantasmas.</li>
<li><strong>Órfão (orphan):</strong> o pai morreu antes do filho. O kernel não abandona ninguém: o init (PID 1) <em>adota</em> o órfão como filho e passa a coletar seu término. Em containers, o PID 1 é seu processo principal — e se ele não sabe fazer o papel de init (reaparar zumbis), os fantasmas se acumulam.</li>
</ul>
<pre># O vidente de zumbis: processos terminados aguardando o pai
#   STAT  Z = zombie   (coluna STAT no ps)
# $ ps aux | awk '$8 ~ /Z/ {print}'
#   PID  ...  STAT COMMAND
#   4812 ...  Z+   meu-programa   &lt;-- terminou, ninguem chamou wait()

# O orfao, adotado pelo init:
#   $ pstree -p      (antes: shell -+- meu-programa)
#                    (depois do shell morrer: 1 --- meu-programa)</pre>
<div class="tip">💡 Prática: escreva um programa que faz fork três vezes e observe a árvore resultante com <code>pstree</code> (Linux). Depois mate o processo pai e veja os filhos órfãos serem adotados pelo PID 1. Conceito que vira instinto é conceito que fica.</div>
<div class="tip">⚠ Em containers, seu processo é o PID 1 — e PID 1 tem deveres especiais, incluindo coletar zumbis dos órfãos que herda. Se o seu app não chama <code>wait</code> para filhos que não são seus, zumbis se acumulam até a tabela esgotar. Use um init mínimo (tini, dumb-init) ou configure o runtime para isso.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um programa em C ou Python que faz fork três vezes em sequência, imprime PID e PPID em cada processo, e desenhe a árvore resultante; depois mate o pai e confirme a adoção pelo init.</li>
<li>Crie um zumbi proposital (filho que termina enquanto o pai dorme sem chamar wait), localize-o com <code>ps</code> e explique o que a entrada continua guardando mesmo após a morte do processo.</li>
<li>Crie quatro threads que incrementam um contador compartilhado sem trava, rode várias vezes e observe resultados diferentes da soma esperada — a ponte para a aula so-3.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Processo é programa em execução, identificado pelo PID, com recursos (memória virtual, arquivos, credenciais) e ficha completa no PCB.</li>
<li>Ciclo de vida: novo → pronto → executando → espera (I/O) → pronto → terminado; o escalonador decide as transições.</li>
<li>Context switch salva um PCB e carrega outro: custa microsegundos mais caches frios — overhead puro sem trabalho útil.</li>
<li>Threads dividem o processo: compartilham memória e arquivos, têm stack/registradores/PC privados; modelos 1:1, N:1 e M:N (Go).</li>
<li>Fork clona o processo e exec carrega o programa novo (Unix); zumbi é filho não coletado, órfão é adotado pelo PID 1.</li>
</ul>
`,
'so-3': `<p><strong>Nesta aula, você vai aprender concorrência do jeito que ela quebra programas: a race condition do contador perdido, as primitivas de sincronização (mutex, semáforo, monitor, atômicos), as quatro condições do deadlock, livelock e starvation, e o padrão produtor-consumidor.</strong></p>
<h2>1. O problema: interleave não determinístico</h2>
<p>Duas threads incrementam o mesmo contador compartilhado. Cada incremento, por baixo, são três passos: ler o valor, somar um, escrever de volta. Se o escalonador interromper a thread A entre a leitura e a escrita, a thread B lê o mesmo valor antigo, soma um e grava o mesmo resultado — um incremento se perde no ar. O resultado esperado (7...) sai como (6...), e pior: o erro não é determinístico. Rode mil vezes e o contador termina em mil valores diferentes. Race condition é o pior tipo de bug porque ele não se repete sob o depurador, some em produção e volta no sábado. A regra-mãe da concorrência é curta: <strong>se compartilha, sincroniza — ou não compartilha</strong>.</p>
<pre>contador = 5  (esperado apos dois incrementos: 7)

Thread A: le 5 -------------------- escreve 6
Thread B:        le 5 ---- escreve 6   (leu o MESMO 5!)
                                          resultado final: 6 (perdeu 1)

Com mutex em volta de ler-somar-escrever, A termina antes de B
comecar: 5 --&gt; 6 --&gt; 7. Sempre 7. Determinismo restaurado.</pre>
<h2>2. Race condition reproduzida (e corrigida) em código</h2>
<pre>import threading

contador = 0
lock = threading.Lock()

def incrementar_sem_trava(n):
    global contador
    for _ in range(n):
        contador += 1          # le -- soma -- escreve: 3 passos!

def incrementar_com_trava(n):
    global contador
    for _ in range(n):
        with lock:             # regiao critica: so' uma thread entra
            contador += 1

contador = 0
ts = [threading.Thread(target=incrementar_sem_trava, args=(100000,))
      for _ in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print("sem trava:", contador)     # tipicamente &lt; 400000 (perdeu!)

contador = 0
ts = [threading.Thread(target=incrementar_com_trava, args=(100000,))
      for _ in range(4)]
for t in ts: t.start()
for t in ts: t.join()
print("com trava:", contador)     # exatamente 400000, sempre</pre>
<h2>3. As primitivas: mutex, semáforo, monitor, atômicos</h2>
<pre>MUTEX (lock): exclusao mutua -- so' 1 entra na regiao critica
  acquire()/release(); quem nao consegue adquire, DORME (nao gira CPU)
  --> protege invariantes de estado compartilhado

SEMAFORO: conta N "slots" -- ate' N threads passam por vez
  acquire() decrementa (dorme se zero); release() incrementa
  --&gt; limitar concorrencia: pool de conexoes, vagas de estacionamento

MONITOR: mutex + variaveis de condicao (wait/signal)
  wait() libera o lock e dorme ate' signal() acordar alguem
  --&gt; Java synchronized + wait/notify; filas bloqueantes

ATOMICOS: operacoes indivisiveis no hardware (compare-and-swap)
  CAS(v, esperado, novo): troca so' se ainda vale "esperado"
  --&gt; base de estruturas lock-free e contadores sem trava</pre>
<p>Na prática, a escolha segue o problema: invariante de dados compartilhados pede <strong>mutex</strong>; limite de "quantos podem passar" pede <strong>semáforo</strong>; "espere até a fila ter item" pede <strong>monitor/condition</strong>; contadores e flags quentes pedem <strong>atômicos</strong>. E há a saída elegante que a comunidade Go popularizou: <em>"não comunique compartilhando memória; compartilhe memória comunicando"</em> — troque estado por mensagens em filas (canais) em vez de deixar threads mexerem no mesmo objeto. Imutabilidade e message passing eliminam a classe inteira de bugs em vez de gerenciá-la um por um.</p>
<h2>4. Deadlock: o beco sem saída de Coffman</h2>
<p>Deadlock é quando dois ou mais processos se seguram mutuamente para sempre: A tem o lock 1 e espera o lock 2; B tem o lock 2 e espera o lock 1. Coffman estabeleceu que deadlock só existe quando as <strong>quatro</strong> condições ocorrem juntas: <strong>(1)</strong> exclusão mútua (recurso de um só), <strong>(2)</strong> hold-and-wait (segura um recurso enquanto espera outro), <strong>(3)</strong> sem preempção (ninguém toma recurso à força) e <strong>(4)</strong> espera circular. A consequência é um plano de prevenção completo: quebre <em>qualquer uma</em> das quatro e deadlock se torna impossível. Na prática, quebra-se a (4) com <strong>ordem global de locks</strong> (toda thread adquire locks na mesma sequência) e a (2) com aquisição atômica ou timeout em <code>acquire</code>.</p>
<pre># Deadlock classico: cada thread segura um lock e espera o outro
import threading

lock1 = threading.Lock()
lock2 = threading.Lock()

def thread_a():
    with lock1:                    # A pega o lock1...
        import time; time.sleep(0.1)
        with lock2:                # ...e espera lock2 (B tem!)
            pass

def thread_b():
    with lock2:                    # B pega o lock2...
        import time; time.sleep(0.1)
        with lock1:                # ...e espera lock1 (A tem!)
            pass
# Resultado: as duas DORMEM para sempre. Deadlock completo.

# CORRECAO: ordem global -- as duas adquirem lock1, depois lock2.
# Nunca havera' espera circular: quem tem lock1 nunca espera
# quem nao pode ter lock1 em primeiro lugar.</pre>
<h2>5. Livelock, starvation e o produtor-consumidor</h2>
<ul>
<li><strong>Livelock:</strong> as threads se movem sem parar, mas nunca progridem — cada uma cede educadamente diante da outra, infinitamente, como duas pessoas se desviando no corredor. CPU queimando, trabalho zero.</li>
<li><strong>Starvation:</strong> um thread faminto nunca é escalonado porque threads de maior prioridade comem todos os recursos. A cura clássica é <em>aging</em>: a prioridade de quem espera sobe com o tempo, garantindo que ninguém passe fome para sempre.</li>
<li><strong>Producer-consumer:</strong> o padrão que ensina tudo — um semáforo "cheio" (itens na fila), um semáforo "vazio" (espaços livres) e um mutex protegendo a fila. É a base de filas de tarefas, pipelines e qualquer buffer limitado entre produtores e consumidores.</li>
</ul>
<pre># Produtor-consumidor com buffer limitado (semaforos + mutex)
import threading, queue

fila = queue.Queue(maxsize=5)   # a fila faz mutex+condicoes por baixo

def produtor(n):
    for i in range(n):
        fila.put(f"item-{i}")   # bloqueia se cheio: sem busy-wait

def consumidor(n):
    for _ in range(n):
        item = fila.get()       # bloqueia se vazio: dorme ate' ter item
        fila.task_done()

p = threading.Thread(target=produtor, args=(10,))
c = threading.Thread(target=consumidor, args=(10,))
p.start(); c.start()
p.join(); c.join()
print("10 itens produzidos e consumidos, sem spin-wait")</pre>
<p>Na vida real, bancos usam transações ACID para que acessos concorrentes sejam serializáveis; sistemas distribuídos usam idempotência (repetir a operação é seguro) para dispensar sincronização; e filas com um único consumidor eliminam a contenção por desenho. São três andares do mesmo edifício: sincronize curto, transacione quando o estado é persistente, e prefira arquiteturas onde o compartilhamento simplesmente não acontece.</p>
<div class="tip">💡 Exercício: escreva o clássico produtor-consumidor com buffer limitado e depois provoque um deadlock trocando propositalmente a ordem de dois locks. Quem já travou de verdade, com as duas threads dormindo para sempre, nunca mais trava por ignorância.</div>
<div class="tip">⚠ Nunca faça busy-wait (laço girando com <code>while not pronto: pass</code>) onde uma condition variable ou fila bloqueante serve: você queima um núcleo inteiro esperando. Dormir na fila é grátis; girar é pagar CPU por nada — e em mobile, bateria.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Rode o contador sem trava de quatro threads dez vezes, registre os resultados e explique por que nenhum deles é confiável; depois proteja com lock e confirme a determinismo.</li>
<li>Provoque o deadlock dos dois locks, capture o estado das threads (py-spy, jstack, pstack), e corrija impondo uma ordem global de aquisição documentada no código.</li>
<li>Implemente produtor-consumidor com semáforos explícitos (cheio/vazio) e mutex sobre uma lista, com buffer de tamanho 3, imprimindo cada put/get para visualizar o bloqueio.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Race condition nasce de passos não atômicos sobre estado compartilhado: o interleave perde atualizações de forma não determinística.</li>
<li>Mutex protege invariantes; semáforo limita quantos passam; monitor/condition coordena espera; atômicos/CAS sustentam estruturas lock-free.</li>
<li>Deadlock exige exclusão mútua + hold-and-wait + sem preempção + espera circular; ordem global de locks quebra a circularidade.</li>
<li>Livelock é movimento sem progresso; starvation é fome de escalonamento — aging é a cura clássica da segunda.</li>
<li>A melhor sincronização é a que o desenho dispensa: mensagens por filas, imutabilidade, transações ACID e idempotência.</li>
</ul>
`,
'so-4': `<p><strong>Nesta aula, você vai aprender memória virtual: o truque que dá a cada processo RAM privada e infinita, paging com tabelas de páginas e TLB, page faults sob demanda, localidade e working set, thrashing, e os bônus de proteção como copy-on-write e mmap.</strong></p>
<h2>1. O problema: RAM física é pequena, compartilhada e fragmentada</h2>
<p>Imagine dar a cada processo um endereço fixo na RAM física: dois programas disputariam o mesmo byte, um programa grande não caberia nos buracos livres, e nenhum poderia confiar que seu endereço 0 continua sendo dele. A memória virtual corta terceiro: cada processo enxerga um espaço de endereços <strong>privado e contíguo</strong>, do 0 até um limite enorme, e o SO com ajuda do hardware (a <strong>MMU</strong>, Memory Management Unit) traduz cada endereço virtual para o endereço físico real na hora do acesso. O programa vive numa cidade planejada; o SO resolve a correspondência com o terreno real nos bastidores. Duas plantas do mesmo bairro podem até ocupar as mesmas casas físicas — desde que, para cada morador, a rua pareça só dele.</p>
<h2>2. Paging: fatiar para traduzir</h2>
<p>O espaço virtual é fatiado em <strong>páginas</strong> de tamanho fixo (4 KB é o clássico) e a RAM física em <strong>frames</strong> do mesmo tamanho. A <strong>tabela de páginas</strong> de cada processo guarda, por página, o frame correspondente mais bits de governo: válido/residente, dirty (foi escrita?), accessed (foi lida recentemente?), proteções de leitura/escrita/execução. A tradução divide o endereço em número da página e deslocamento dentro da página; o hardware troca o número da página pelo frame e junta o deslocamento — operação de poucos ciclos, mas repetida em <em>todo</em> acesso à memória. Para não dobrar o custo de cada leitura, um cache minúsculo e rapidíssimo, a <strong>TLB</strong> (Translation Lookaside Buffer), guarda as traduções recentes: a mesma ideia de localidade — o que foi usado agora tende a ser usado de novo.</p>
<pre>Traducao de endereco (pagina de 4 KB = 12 bits de deslocamento):

endereco virtual:  [ numero da pagina | deslocamento ]
                        20 bits             12 bits

  1) hardware consulta a TLB (cache) pelo numero da pagina
  2) HIT:  frame = TLB[pg]          MISS: anda a tabela de paginas
  3) endereco fisico = frame * 4096 + deslocamento

Tabela de paginas do processo (resumo):
  pg 0 -&gt; frame 512   R        (codigo, so' leitura)
  pg 1 -&gt; frame 77    R-X      (codigo executavel)
  pg 2 -&gt; nao residente       (ainda no disco/swap)
  pg 3 -&gt; frame 900   RW dirty (heap, foi escrita)
  pilha  -&gt; NX: nao-executavel (seguranca anti-injecao)</pre>
<h2>3. Page fault: a preguiça que cria a RAM infinita</h2>
<p>E se a página acessada não estiver em nenhuma RAM — o bit de válido desligado? O hardware dispara uma interrupção especial, o <strong>page fault</strong>: o SO acorda, decide o que fazer (alocar um frame livre ou reciclado, ler a página do executável ou do swap, zerar uma página nova), atualiza a tabela, marca a TLB e <strong>reinicia a instrução original</strong> como se nada tivesse acontecido. O programa nunca sabe que tropeçou. Esse mecanismo é a base do <em>demand paging</em>: páginas são materializadas só quando tocadas, então um processo pode "reservar" 100 GB de espaço virtual e, se só escreve em 10 MB dele, só consome 10 MB de RAM. O overcommit — prometer mais memória do que existe, contando com a preguiça de todos — é a política padrão dos sistemas reais, otimista e eficiente até o dia em que todos cobram ao mesmo tempo.</p>
<pre># Codigo minimo do mecanismo (pseudocodigo do kernel, simplificado)

def ao_acessar(endereco_virtual):
    pag = endereco_virtual // 4096
    entrada = tabela_de_paginas[pag]
    if entrada.valida:                    # caso comum: nem e' fault
        return frame(entrada) * 4096 + deslocamento
    # PAGE FAULT: o hardware chamou o SO aqui
    frame_livre = escolher_frame()        # livre, ou expulsa um (LRU)
    conteudo = ler_do_swap_ou_executavel(pag)   # disco, quando preciso
    instalar(pag, frame_livre, conteudo)  # atualiza tabela + TLB
    retomar_instrucao()                   # o programa nem percebeu</pre>
<h2>4. Localidade, working set e thrashing</h2>
<p>Paging só funciona porque programas têm <strong>localidade</strong>: um laço repete as mesmas páginas, um acesso sequencial toca vizinhas, uma função usa seu stack e suas constantes. O <strong>working set</strong> é o conjunto de páginas ativamente usadas numa janela de tempo; se ele cabe na RAM disponível, page faults são raros e o sistema voa. Se não cabe — working set maior que a RAM — cada instrução vira uma viagem ao disco: o sistema passa mais tempo trocando páginas do que executando, a CPU definha, e o fenômeno ganha nome próprio: <strong>thrashing</strong>. A cura nunca é "mais swap mais rápido", e sim reduzir a concorrência: suspender processos, limitar o working set total, ou simplesmente ter RAM suficiente para o conjunto ativo.</p>
<h2>5. Proteção, copy-on-write e mmap: os dividendos</h2>
<p>Os bits por página viram uma torre de segurança barata: páginas de código sem escrita (R-X), pilha sem execução (NX — malware injetado na stack não roda), dados sem execução. O <strong>copy-on-write</strong> é a cereja: quando o fork cria um filho, pai e filho compartilham as páginas em modo somente leitura; só quando alguém escreve é que a página é duplicada. O fork instantâneo da aula so-2 só é viável porque (quase) ninguém escreve antes do exec. E o <strong>mmap</strong> mapeia um arquivo inteiro como se fosse memória: o programa lê e escreve por ponteiros comuns, e o SO pagina o arquivo sob demanda como se fosse RAM — codecs, bancos e sistemas de memória compartilhada vivem disso.</p>
<pre># mmap e copy-on-write em uso real (Python, Unix)
import mmap

# Arquivo virado memoria: paginacao sob demanda, sem read() explicito
with open("dados.bin", "r+b") as f:
    mm = mmap.mmap(f.fileno(), 0)     # 0 = arquivo inteiro
    print(mm[:16])                    # le paginando do disco so' o necessario
    mm[:4] = b"WXYZ"                  # escreve: pagina dirty, write-back depois
    mm.flush()                        # aqui sim, disco de verdade
    mm.close()

# Overcommit ao vivo: reserva != uso (Linux)
#   processo reserva 10 GB de espaco virtual (alocacao)
#   escreve em 3 paginas: RSS (RAM real) cresce so' essas 3
#   'VmSize' enorme, 'VmRSS' pequeno: virtual e' promessa, RSS e' fato</pre>
<div class="tip">💡 Prática: aloque vários gigas em um programa Linux (o overcommit permite), escreva só nas primeiras páginas e observe <code>VmSize</code> versus <code>VmRSS</code> em <code>/proc/self/status</code>. Memória virtual é a ilusão mais bem executada da computação — veja-a falhar e ela se entende para sempre.</div>
<div class="tip">⚠ Thrashing não se resolve com mais swap: disco lento movendo páginas não vira RAM rápida por decreto. Se o working set total excede a RAM, a única cura honesta é reduzir processos ativos ou comprar memória — qualquer outra coisa é maquiagem sobre um sistema afogado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um programa que aloca 4 GB de bytes e toca (escreve) apenas a primeira página de cada 1 MB; relate VmSize e VmRSS e explique a diferença pela paginação sob demanda.</li>
<li>Simule a tradução de endereços para páginas de 4 KB: dado um endereço virtual e uma tabela de páginas, calcule o endereço físico e identifique quando ocorreria page fault.</li>
<li>Mapeie um arquivo de texto com mmap, modifique um trecho no meio do arquivo sem usar read/write, e explique em que momento os dados chegam ao disco.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Memória virtual dá a cada processo um espaço privado e contíguo; a MMU traduz virtual→físico a cada acesso.</li>
<li>Paging fatia tudo em páginas/frames de 4 KB; a tabela guarda frame + bits (válido, dirty, accessed, proteção); a TLB cacheia traduções.</li>
<li>Page fault é a preguiça remunerada: materializa páginas só ao tocar (demand paging), habilitando o overcommit.</li>
<li>Localidade e working set explicam por que funciona; working set maior que a RAM vira thrashing e derruba a CPU.</li>
<li>Bits de proteção, copy-on-write (fork barato) e mmap (arquivo como memória) são dividendos diretos do mecanismo.</li>
</ul>
`,
'so-5': `<p><strong>Nesta aula, você vai aprender sistemas de arquivos de verdade: o "tudo é arquivo" do Unix e a VFS, inodes e diretórios como tabelas nome→inode, journaling e recuperação de crash, os cinco caminhos de I/O, a verdade dura do fsync, e como HDD, SSD e NVMe mudam as decisões de desenho.</strong></p>
<h2>1. Tudo é arquivo (quase): a unificação Unix</h2>
<p>O Unix fez uma aposta radical em 1970: tratar tudo como arquivo. Arquivo regular, socket de rede, pipe entre processos, dispositivo de hardware — tudo se abre com <code>open</code>, se lê com <code>read</code>, se escreve com <code>write</code> e se fecha com <code>close</code>. Um terminal é um arquivo, um disco é um arquivo (<code>/dev/sda</code>), uma conexão TCP é um arquivo. A Interface ganha uma simplicidade absoluta, e o sistema ganha o poder de compor: redirecionar a saída de um programa para um arquivo, para outro programa ou para a rede é a mesma operação. Para esconder as diferenças entre ext4, NTFS, NFS e tmpfs, o kernel interpõe a <strong>VFS</strong> (virtual filesystem switch): os programas falam com a VFS, e ela delega ao driver do sistema de arquivos concreto. Camadas sobre camadas, cada uma escondendo a de baixo — o tema da matéria inteira reaparecendo.</p>
<h2>2. A anatomia: inode, diretório e blocos</h2>
<pre>INODE: a ficha do arquivo (metadados, NAO o nome!)
  permissiones (rwx), dono, tamanho, timestamps
  ponteiros para os blocos de dados:
    diretos (12 blocos de 4 KB = 48 KB rapidos)
    indireto, duplo-indireto, triplo-indireto

DIRETORIO: uma tabela nome -&gt; numero do inode
  "relatorio.txt" -&gt; inode 4821
  renomear = editar a tabela; apagar = tirar a linha e
  decrementar o contador de links do inode

BLOCOS: os dados em si, 4 KB tipicos
  arquivo pequeno: cabem nos ponteiros diretos
  arquivo grande: arvore de ponteiros indiretos
  buracos (sparse): offset nao escrito nao ocupa disco</pre>
<p>Separar nome de conteúdo é a decisão de desenho mais fecunda do Unix. Como o diretório é só uma tabela nome→inode, um mesmo inode pode ter vários nomes (**hard links**): apagar um nome apenas remove a linha; o conteúdo vive enquanto houver algum nome apontando. Renomear é instantâneo porque não move dado nenhum — só edita a tabela. E o <strong>journaling</strong> (ext4, NTFS) adiciona o diário de bordo: antes de aplicar uma mudança estrutural, o sistema registra a intenção num log; num crash, ele relê o log e completa ou desfaz operações pela metade, como um contador que confere o rascunho. Crash sem corrupção estrutural é o produto vendido — ao preço de escritas extras.</p>
<h2>3. I/O: os cinco caminhos do byte</h2>
<pre>1. read/write via syscall
     copia kernel -&gt; usuario (e vice-versa); cara e justa
     leitor pequeno byte a byte = o pedágio de so-1 multiplicado

2. I/O buffered (page cache do SO, write-back)
     write() pousa na RAM e volta ja'; o disco recebe depois
     rapido, mas: queda de energia = dados "gravados" perdidos

3. O_DIRECT
     pula o page cache: usuario -- disco direto
     bancos de dados fazem isso: consistencia propria, sem
     duplicar dado em dois lugares (cache do SO e o deles)

4. mmap
     arquivo mapeado como memoria (so-4): acesso por ponteiro,
     o SO pagina sob demanda; zeros de codigo de copia

5. sendfile / splice
     kernel -&gt; kernel sem passar pelo usuario (servidor web!)
     o byte nunca visita o espaco do programa</pre>
<p>Cada caminho é uma posição num espectro entre conveniência e controle. O buffered é o padrão seguro para arquivos comuns; o O_DIRECT é a ferramenta do especialista que mantém o próprio cache; o mmap brilha em acessos aleatórios a arquivos grandes; e o sendfile é o otimizador silencioso por trás de servidores web servindo gigabytes sem tocar neles. Escolher por hábito quando o workload pede outro caminho é uma das fontes clássicas de lentidão inexplicável em produção.</p>
<h2>4. fsync: a verdade dura sobre "gravado"</h2>
<p>Com write-back, <code>write()</code> retorna sucesso quando o dado chega à <strong>RAM do page cache</strong> — não ao disco. Se a energia cair nos milissegundos seguintes, o arquivo "gravado" simplesmente não existe. Bancos de dados vivem ou morrem por isso: eles executam <code>fsync()</code> (ou <code>fdatasync</code>) para forçar o flush ao dispositivo permanente <em>antes</em> de confirmar a transação ao cliente. O fsync custa milissegundos e esquecê-lo é a forma mais comum de "o banco perdeu dados num pico de energia". O <strong>WAL</strong> (write-ahead log) é a estratégia irmã: primeiro o log vai para o disco com fsync, depois a alteração entra nas páginas — e a recuperação reproduz o que o log mandou. Durabilidade é uma decisão de desenho explícita, nunca um efeito colateral.</p>
<pre>import os

# O jeito que PERDE dados em queda de energia:
# f.write(b"dinheiro")  # so' foi p/ o page cache (RAM)!

# O jeito correto p/ dados criticos:
with open("conta.txt", "wb") as f:
    f.write(b"saldo=1000\n")
    f.flush()               # esvazia buffers do PROGRAMA...
    os.fsync(f.fileno())    # ...e forca o disco DE VERDADE

# E o diretorio tambem precisa de fsync apos criar arquivos
# dentro dele -- a criacao vive na entrada do diretorio.
# Bancos: WAL com fsync antes de responder "commit ok".</pre>
<h2>5. O ferro por baixo: HDD, SSD e NVMe</h2>
<pre>HDD (disco magnetico):
  leitura/escrita = seek mecanico + latencia rotacional (~ms)
  --&gt; ordem dos acessos importa MUITO; sequencial voa,
      aleatorio se arrasta; por isso journaling e readahead

SSD (memoria flash):
  sem partes moveis, mas celula e' lida em pagina (4 KB) e
  escrita em bloco MAIOR (apagar e' por bloco, escrever e'
  por pagina): reescrever trecho minusculo de um bloco cobra
  apagar-e-mover o bloco todo (write amplification)
  --&gt; wear leveling distribui o desgaste entre as celulas

NVMe (protocolo sobre PCIe):
  dezenas de filas paralelas, feita p/ flash: o gargalo sai
  do disco e volta p/ CPU e software
  --&gt; alinhamento e batch continuam importando em todo ferro</pre>
<p>A ponte entre o SO e o ferro é onde as suposições morrem: código desenhado para HDD sequencial pode ser patológico em SSD com amplificação de escrita, e vice-versa. Engenheiro de sistemas mede com o dispositivo real, alinha acessos ao tamanho de página/bloco do flash e trata fsync como orçamento — nem grátis, nem opcional onde durabilidade é requisito. A abstração "arquivo" esconde o ferro, mas não apaga suas leis físicas; ela apenas exige que você as respeite nas fronteiras certas.</p>
<div class="tip">💡 Prática: compare o tempo de escrita de um arquivo grande com e sem <code>fsync</code> por bloco, em disco mecânico e SSD. Entenda por que "banco lento" geralmente é fsync em disco ruim — não CPU, não rede.</div>
<div class="tip">⚠ O erro clássico de durabilidade: chamar fsync no arquivo mas esquecer o diretório pai após criar um arquivo novo. A entrada do diretório é metadado em outro bloco; sem o fsync dele, o arquivo pode nascer, ser confirmado ao cliente e mesmo assim sumir na queda de energia.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um programa que grava 100 MB em blocos de 4 KB com e sem fsync a cada bloco; cronometre os dois cenários e explique a diferença entre write-back e durabilidade.</li>
<li>Liste os inodes de um diretório (<code>ls -i</code>), crie um hard link para um arquivo e mostre o que muda (e o que não muda) no inode e na tabela do diretório ao apagar o nome original.</li>
<li>Copie um arquivo grande de três formas — read/write em blocos pequenos, blocos grandes e mmap — e compare os tempos, relacionando cada resultado ao custo de cópia e de paginação.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Unix unifica arquivo, socket, pipe e dispositivo sob open/read/write/close; a VFS esconde ext4, NTFS, NFS sob a mesma interface.</li>
<li>Inode guarda metadados e ponteiros (não o nome); diretório é a tabela nome→inode — daí hard links e renomeações instantâneas.</li>
<li>Journaling registra intenções antes de aplicar mudanças, permitindo recuperação limpa após crash.</li>
<li>Caminhos de I/O: syscall, buffered/write-back, O_DIRECT, mmap e sendfile — cada um num ponto do espectro cópia×controle.</li>
<li>write() não é disco: só fsync (e o fsync do diretório) garante durabilidade; WAL é a estratégia dos bancos. HDD premia sequencial, SSD/NVMe punem escrita miúda desalinhada.</li>
</ul>
`,
'so-6': `<p><strong>Nesta aula, você vai aprender virtualização de ponta a ponta: máquinas virtuais com hypervisor e assistência de hardware, containers como processos isolados por namespaces e cgroups, Docker e Kubernetes sobre esses conceitos, e a fronteira moderna — gVisor, unikernels e microVMs.</strong></p>
<h2>1. Virtualização total: um hardware falso por cliente</h2>
<p>Uma <strong>máquina virtual</strong> (VM) é um hardware completo simulado: CPU virtual, RAM virtual, disco virtual, rede virtual — e dentro dela roda um sistema operacional convidado (guest) inteiro, com seu próprio kernel. Quem apresenta esse hardware falso a cada cliente é o <strong>hypervisor</strong> (tipo 1, direto no ferro, como ESXi/KVM; tipo 2, sobre um SO hospedeiro, como VirtualBox). O segredo do desempenho moderno é a <strong>assistência de hardware</strong> (Intel VT-x, AMD-V): o processador executa o código do guest nativamente na maioria do tempo, e o hypervisor só intervém — por <em>traps</em> — nas operações sensíveis (acesso a dispositivos, instruções privilegiadas). A VM tem o isolamento mais forte que existe: cada cliente tem kernel próprio, e derrubar um guest não toca os vizinhos.</p>
<pre>VIRTUALIZACAO TOTAL (VM):

  app A        app B        app C
  kernel guest A  kernel guest B  kernel guest C   &lt;-- cada um o seu
+----------------------------------------------------+
|              HYPERVISOR (VT-x / AMD-V)          |
|   CPU virtual, RAM virtual, disco/rede virtuais   |
+----------------------------------------------------+
|              HARDWARE REAL (1 maquina)            |
+----------------------------------------------------+
Isolamento: MAXIMO (kernel por cliente)
Custo: GB de RAM + boot de SO inteiro por VM</pre>
<h2>2. Containers: virtualização leve sobre o mesmo kernel</h2>
<p>Container <strong>não</strong> é uma VM pequena — é um processo comum isolado pelo <em>mesmo</em> kernel do hospedeiro, por dois mecanismos Linux. Os <strong>namespaces</strong> controlam o que o processo <em>enxerga</em>: PID (ele se acha PID 1), rede (sua própria pilha e interfaces), montagens (seu rootfs), UTS (hostname), IPC e usuários. Os <strong>cgroups</strong> controlam quanto o processo <em>consome</em>: teto e contabilidade de CPU, memória e I/O. Some rootfs enxuto, capabilities reduzidas e seccomp (filtro de syscalls) e você tem um ambiente que sobe em milissegundos, ocupa megabytes de overhead e permite dezenas de instâncias por host — no preço de compartilhar o kernel: um bug ou ataque no kernel afeta todos, e todos precisam rodar o mesmo sistema operacional-base.</p>
<pre>CONTAINER (processo isolado, mesmo kernel):

  app A (pid ns: 1)    app B (pid ns: 1)    app C
  namespaces: visao isolada (PID, rede, mount, UTS)
  cgroups:    consumo limitado (CPU, mem, IO)
+----------------------------------------------------+
|        MESMO KERNEL DO HOST (compartilhado)        |
+----------------------------------------------------+
|              HARDWARE REAL                         |
+----------------------------------------------------+
Isolamento: de VISAO e de consumo -- NAO de kernel
Custo: MB de overhead, subida em ms, escala enorme</pre>
<h2>3. Docker e Kubernetes: os conceitos com ferramenta</h2>
<p>O Docker empacota a receita do container: uma <strong>imagem</strong> é um rootfs em camadas empilháveis (base do sistema, dependências da linguagem, seu código), e um <strong>container</strong> é essa imagem executando sob namespaces e cgroups. Camadas compartilhadas economizam disco e tornam o pull rápido; cada camada é cacheável e imutável. O Kubernetes entra quando há centenas de containers: escalonador que decide em que nó cada pod roda, restart automático, escala horizontal, service discovery, rolling update sem downtime. O curso de DevOps da Academy cobre a prática de ponta a ponta; aqui importa o modelo mental — por baixo de cada <code>kubectl</code> estão namespaces, cgroups e um orquestrador fazendo engenharia de SO em escala de frota.</p>
<pre># A imagem e' uma receita em camadas; o container, a execucao
FROM python:3.12-slim            # camada 1: sistema minimo
WORKDIR /app                     # camada 2: diretorio de trabalho
COPY requirements.txt .          # camada 3: dependencias
RUN pip install -r requirements.txt   # camada 4: instala (cacheavel!)
COPY . .                         # camada 5: SEU codigo por ultimo
CMD ["python", "app.py"]         # namespaces + cgroups ao rodar

# Comandos que viram namespaces/cgroups na pratica:
#   docker run -d --memory=512m --cpus=1 minha-app   (cgroups)
#   docker run --network=isolada minha-app           (namespace net)
#   kubectl rollout status deployment/minha-app      (orquestracao)</pre>
<h2>4. Quando usar o quê</h2>
<pre>VM (maquina virtual):
  -- SO convidado diferente do host (Windows em Linux)
  -- isolamento forte / multi-tenant hostil
  -- kernel diferente obrigatorio, conformidade rigida

CONTAINER:
  -- mesmo kernel serve; escala e velocidade de deploy
  -- microservicos, CI/CD, ambientes identicos dev/teste/prod

SERVERLESS (FaaS):
  -- funcao + container efemero sob demanda
  -- paga por execucao, ZERO servidor visivel;
     o preco e' cold start e limites do modelo</pre>
<p>A regra de bolso é de isolamento versus agilidade. Precisa de fronteira de segurança de hardware ou de outro sistema operacional? VM. Precisa de mil instâncias leves, idênticas e descartáveis do mesmo sistema? Container. Precisa pagar só pelos segundos de uso e esquecer servidores? Serverless — que, por trás da cortina, é container efêmero (ou microVM) disparado por evento.</p>
<h2>5. A fronteira: segurança de VM com velocidade de container</h2>
<ul>
<li><strong>gVisor e Kata Containers:</strong> executam o workload com um kernel próprio em espaço de usuário (gVisor) ou uma microVM leve por container (Kata) — a superfície de ataque cai drasticamente sem pagar o custo de uma VM clássica.</li>
<li><strong>Unikernels:</strong> a aplicação é compilada junto a um SO mínimo em uma única imagem sem processos nem shell; a superfície de ataque é mínima porque quase não há sistema para atacar.</li>
<li><strong>microVMs (Firecracker):</strong> o modelo da AWS Lambda — máquinas virtuais mínimas que sobem em ~125 ms com overhead de centenas de KB, unindo isolamento de VM e elasticidade de container.</li>
</ul>
<pre>         forca de isolamento ---&gt;
VM classica   Kata/microVM   container   serverless
  GBs,          ~MBs,          MBs,        sob demanda
  boot lento    boot rapido    boot ms     cold start

kernel:  proprio   proprio(min)  COMPARTILHADO   invisivel
uso:     multi-    tenant       microservicos   funcoes
         tenant   sensivel      CI/CD           por evento
         hostil</pre>
<div class="tip">💡 Fecho do semestre: você entende o que o "cloud" realmente é — hardware virtualizado operado por um hypervisor, um SO em cima dele, e containers em cima do SO. Cada camada abstrai a de baixo; engenheiro de sistemas é quem sabe descer e subir entre elas sob demanda.</div>
<div class="tip">⚠ Container não é fronteira de segurança contra adversário hostil no mesmo host: compartilhar o kernel significa compartilhar seu destino. Para multi-tenant não confiável, a resposta honesta é VM/microVM — ou gVisor/Kata na camada de container.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Inspecione um container rodando: liste seus namespaces (<code>lsns</code> ou <code>/proc/&lt;pid&gt;/ns</code>) e seus limites de cgroup, e mapeie cada um para o conceito correspondente.</li>
<li>Escreva um Dockerfile em camadas para um app real qualquer, ordenando as instruções para maximizar cache (dependências antes do código) e medindo o tempo de rebuild com e sem mudança no código.</li>
<li>Compare, em uma tabela fundamentada, VM, container e microVM para três cenários — banco de dados de cliente regulado, pipeline de CI e função de redimensionamento de imagens — justificando cada escolha por isolamento, custo e velocidade de subida.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>VM virtualiza o hardware: hypervisor + VT-x/AMD-V apresenta CPU/RAM/disco falsos a um guest com kernel próprio — isolamento máximo, custo alto.</li>
<li>Container é processo isolado pelo mesmo kernel: namespaces limitam a visão, cgroups limitam o consumo — leve, rápido, sem fronteira de kernel.</li>
<li>Docker empacota rootfs em camadas como imagem; Kubernetes orquestra escala, restart e deploy sobre namespaces e cgroups.</li>
<li>VM para isolamento forte e SO distinto; container para escala e microserviços; serverless para pagar só por execução.</li>
<li>gVisor, Kata, unikernels e microVMs (Firecracker) perseguem o meio-termo: segurança próxima à de VM com velocidade próxima à de container.</li>
</ul>
`,
'esw-1': `<p><strong>Nesta aula, você vai aprender requisitos do fundo: por que construir a coisa errada custa cem vezes mais que codar mal, como separar requisitos funcionais de não funcionais mensuráveis, como extrair a verdade de stakeholders com entrevistas, observação e protótipos, e como escrever user stories com critérios de aceitação que alguém consegue testar.</strong></p>
<h2>1. O erro mais caro acontece antes da primeira linha</h2>
<p>Todo projeto de software carrega um paradoxo incômodo: é muito mais comum fracassar construindo a coisa <em>errada</em> com código excelente do que construir a coisa certa com código mediano. Barry Boehm, pesquisador clássico da área, quantificou a intuição: um defeito de requisitos corrigido em produção custa da ordem de <strong>cem vezes</strong> mais do que corrigido na concepção — porque em produção ele já virou telas, dados, treinamento, contrato e hábito. Pense num restaurante: errar a <em>receita</em> custa a troca de um cartão; errar depois de comprar cem quilos de ingrediente e treinar a cozinha custa o cardápio inteiro. Requisito é a receita antes da compra; código é a cozinha. Engenharia de software começa, portanto, muito antes do editor de código: começa na pergunta "qual problema, de quem, medido como?".</p>
<h2>2. Dois tipos de requisito — e os que quebram sistemas</h2>
<p><strong>Requisitos funcionais</strong> dizem o que o sistema <em>faz</em>: "o usuário consegue redefinir a senha por e-mail", "o relatório exporta CSV". São verbos observáveis, testáveis como comportamento. <strong>Requisitos não funcionais</strong> (NFRs) dizem <em>como</em> o sistema se comporta sob condições: latência (p95 abaixo de 300 ms em horário de pico), disponibilidade (99,9%, ou seja, menos de ~45 minutos fora por mês), segurança e conformidade (LGPD, criptografia em repouso), escalabilidade (dobrar usuários sem reescrever), usabilidade e manutenibilidade (uma feature nova em menos de duas semanas). A armadilha clássica é tratar NFR como adjetivo vago — "rápido", "seguro", "escalável" — em vez de número com janela de medição. "Rápido" não se testa; "p95 de 300 ms com 500 usuários concorrentes" testa, cobra e reprova. E são os NFRs, quase sempre, os que derrubam sistemas reais: o sistema funcionalmente correto que cai no dia do lançamento por não aguentar a carga é a história mais contada de post-mortem.</p>
<pre>Funcionais (O QUE faz)            Nao funcionais (COMO se comporta)
-------------------------------  ------------------------------------------
"redefinir senha por e-mail"     p95 de latencia &lt; 300 ms (500 usuarios)
"exportar relatorio em CSV"      disponibilidade 99,9% ao mes
"cadastrar cliente"              senha com hash forte + LGPD (auditoria)
"listar pedidos do mes"          escalar 10x sem trocar a arquitetura
                                 onboarding de dev novo &lt; 1 semana

Regra de ouro: NFR sem numero e' adjetivo, nao requisito.
ERRADO:  "o sistema deve ser rapido e seguro"
CERTO:   "p95 &lt; 300 ms com 500 usuarios; TLS 1.3; log de
          acessos retido por 5 anos (LGPD art. 37)"</pre>
<h2>3. Elicitação: extrair a verdade, não o pedido</h2>
<p>Stakeholders raramente pedem o que precisam: pedem a solução que imaginaram ("quero um botão azul aqui"). Elicitar é cavar até o problema por trás do pedido, com quatro ferramentas que se complementam. <strong>Entrevistas</strong> com a técnica das cinco perguntas "por quê?" — cada "por quê" desce um andar do sintoma à causa. <strong>Observação</strong> (shadowing): acompanhar o usuário real trabalhando, porque o que as pessoas <em>fazem</em> diverge do que <em>dizem</em> que fazem — planilhas paralelas e gambiarras de papel são requisitos escondidos. <strong>Protótipos</strong>: do rascunho de papel ao cliqueável, eles transformam opinião em reação observável ("ah, isso não!") na fase em que mudar ainda é barato. E a <strong>análise do existente</strong>: concorrentes, documentação, logs e tickets antigos — o passado do sistema é um stakeholder honesto. Nenhuma técnica sozinha basta; a triangulação delas é o método.</p>
<pre>Os "5 por quês" em acao (do pedido a causa):

  Pedido:    "preciso de um relatorio exportavel em Excel"
  Por que 1: "para cruzar vendas com estoque"
  Por que 2: "porque decidimos reposicao na reuniao"
  Por que 3: "porque faltou produto na semana passada"
  Por que 4: "porque ninguem viu o giro cair"
  Por que 5: ==> O PROBLEMA REAL era alerta de giro baixo,
                nao exportacao. O relatorio era o sintoma.

Observacao revela o resto: se o usuario mantem uma planilha
paralela, o sistema atual FALHOU em algum requisito real --
descubra qual antes de codar o substituto.</pre>
<h2>4. User story: convite para a conversa, com confirmação testável</h2>
<p>A <em>user story</em> é um lembrete compacto de uma conversa futura: <strong>"Como [persona], quero [ação], para [benefício]"</strong>. Ron Jeffries, um de seus formuladores, insiste no trio <em>card, conversation, confirmation</em>: o cartão abre a conversa, a conversa esclarece, e a confirmação — os <strong>critérios de aceitação</strong> — fixa o que "pronto" significa. Sem critérios, a story é achismo documentado; com eles, vira teste esperando acontecer, idealmente nos três tempos do Gherkin: <em>Dado</em> (precondição), <em>Quando</em> (ação), <em>Então</em> (resultado observável). Critério bom é binário e verificável por alguém que não escreveu a story: ou passou ou falhou, sem zona cinzenta de "mais ou menos funciona".</p>
<pre>Como usuaria do financeiro, quero redefinir minha senha
por e-mail, para nao depender do suporte em feriado.

CRITERIOS DE ACEITACAO (teste pronto, em Gherkin):
  Dado: usuaria com e-mail verificado e conta ativa
  Quando: solicita "esqueci minha senha" (tela /login)
  Entao: recebe e-mail com link valido por 15 minutos
  E o link expira apos 1 uso (token de uso unico)
  E a nova senha exige 8+ caracteres, 1 numero e 1 simbolo
  E pedir um 2o link invalida o 1o imediatamente

Fora de escopo (escrito!): redefinicao por SMS, suporte
telefone, manter sessao antiga apos trocar a senha
(debatemos e decidimos: derruba todas as sessoes).</pre>
<h2>5. Escopo: o "não" que salva o projeto</h2>
<p>Todo escopo tem fronteira, e a fronteira eficiente se escreve dos dois lados. A lista <em>out of scope</em> — o que explicitamente <strong>não</strong> será entregue agora — é tão parte do contrato quanto a lista do que será: é ela que transforma o temido "mas eu achei que..." em uma consulta a um documento assinado. Na prática, cada story deveria carregar três camadas: história (intenção), critérios (<em>confirmação</em>) e exclusões declaradas; o conjunto forma o <strong>MVP</strong> — o mínimo que entrega valor real a um usuário real, não o mínimo imaginável em uma planilha. Quem não sabe dizer não com educação e por escrito acaba dizendo sim com o cronograma, a qualidade e a equipe.</p>
<div class="tip">💡 Exercício de formação: pegue um aplicativo que você usa todo dia e escreva cinco user stories com critérios de aceitação em Dado/Quando/Então, mais três NFRs com números e janelas de medição. Escrever requisito testável de produto real é o treinamento de analista e de PM em uma tacada só.</div>
<div class="tip">⚠ Desconfie de qualquer NFR sem número e sem janela: "rápido", "seguro" e "escalável" não reprovam ninguém em teste — e, portanto, ninguém os entrega. Converta todo adjetivo em métrica observável (p95, percentuais, tempo de recuperação) antes de assinar o escopo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva cinco user stories de um app real com critérios de aceitação binários (Dado/Quando/Então) e três NFRs mensuráveis com número e janela de medição.</li>
<li>Escolha uma feature sua ou de um produto conhecido e aplique os cinco porquês até sair do pedido para a causa-raiz; reescreva a story a partir da causa encontrada.</li>
<li>Monte para um projeto fictício o par in scope / out of scope de um MVP, com no mínimo cinco itens de cada lado, justificando cada exclusão pelo risco ou pelo custo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Defeito de requisito em produção custa cerca de 100× o custo na concepção: construir a coisa certa precede construir bem.</li>
<li>Funcionais dizem o que o sistema faz; não funcionais dizem como se comporta — e devem ser números com janela de medição.</li>
<li>Elicitação combina entrevistas com cinco porquês, observação do trabalho real, protótipos e análise do existente.</li>
<li>User story = cartão + conversa + confirmação: critérios de aceitação em Dado/Quando/Então tornam "pronto" testável.</li>
<li>A fronteira do escopo se escreve dos dois lados: out of scope explícito é o contrato que evita o "mas eu achei que...".</li>
</ul>
`,
'esw-2': `<p><strong>Nesta aula, você vai aprender arquitetura de software como o conjunto de decisões caras de reverter: monolito, camadas, microsserviços e orientado a eventos, os padrões que valem nome próprio (Repository, Circuit Breaker, Saga), a tensão entre acoplamento e coesão, e como documentar decisões com ADRs e o modelo C4.</strong></p>
<h2>1. Arquitetura é decisão difícil de reverter</h2>
<p>Mary Shaw definiu arquitetura de software de um jeito que envelheceu bem: são as decisões que, vistas de longe, definem o sistema — e que mudar depois custa caro. Trochar a cor de um botão é implementação; decidir monolito ou microsserviços, SQL ou NoSQL, síncrono ou assíncrono, stateful ou stateless é arquitetura, porque cada uma dessas escolhas amarra dezenas de decisões menores e só pode ser desfeita com meses de retrabalho. A consequência é um princípio de humildade: <strong>não existe "melhor" arquitetura, existe adequada ao problema</strong> — ao tamanho da equipe, à carga, ao prazo e à consequência do erro. Arquitetura é gestão de trade-offs com data de validade, não concurso de beleza tecnológica.</p>
<pre>O QUE E' ARQUITETURA (decisoes caras de reverter):
  monolito x microsservicos   SQL x NoSQL
  sincrono x assincrono       stateful x stateless
  onde mora o estado          como deploy acontece
  fronteiras entre modulos

O QUE NAO E':  pasta bonitinha, nome de classe,
               framework da moda, diagrama de enfeite.

Teste pratico: se mudar custa &lt; 1 semana, e' detalhe.
Se custa um trimestre, e' arquitetura -- documente.</pre>
<h2>2. Os grandes estilos — e o custo de cada um</h2>
<p>O <strong>monólito</strong> é um único programa implantável: comunicação é chamada de função, deploy é um artefato, depuração é uma pilha só. Simples, rápido, fácil de testar — e escala replicando a instância inteira. Sua evolução honesta é o <strong>monólito modular</strong>: um deploy, fronteiras internas rígidas entre módulos. As <strong>camadas</strong> (apresentação → negócio → dados) organizam responsabilidades dentro dele. Os <strong>microsserviços</strong> fatiam por domínio em serviços independentes, cada um com deploy e escala próprios — comprando autonomia de times e de implantação ao preço de rede entre tudo, consistência eventual e observabilidade obrigatória (sem logs rastreáveis, ninguém depura um gráfico de serviços). O estilo <strong>orientado a eventos</strong> faz serviços reagirem a fatos publicados em filas/tópicos — desacopla produtor de consumidor e sobrevive a picos, ao custo de depuração assíncrona mais difícil. <strong>Serverless/FaaS</strong> leva a granularidade à função individual: paga-se por invocação, e a infraestrutura some — junto com parte do controle.</p>
<pre>MONOLITO MODULAR (comece aqui):
  [ API ] --&gt; [ dominio: modulos com fronteira rigida ]
  [ dominio ] --&gt; [ infra: banco, filas ]
  deploy unico | chamada = funcao (µs) | debugar = 1 pilha

MICROSERVICOS (quando a dor justificar):
  [ servico pedidos ] --rede--&gt; [ servico estoque ]
  deploy independente | escala por servico | custo: rede,
  consistencia eventual, observabilidade ESTRUTURAL

EVENT-DRIVEN: produtor publica fato -&gt; fila -&gt; consumidores
  desacopla quem produz de quem consome; depurar = reconstruir
  a ordem dos fatos. Saga compensa em vez de desfazer (ver adiante).</pre>
<h2>3. Padrões que valem nome próprio</h2>
<p>Algumas soluções recorrentes ganharam nome — e nome, em engenharia, é ferramenta de comunicação: dizer "circuit breaker" num review alinha três pessoas em dois segundos. O <strong>Repository</strong> esconde a persistência atrás de uma interface orientada ao domínio (o domínio não sabe se há SQL, Mongo ou um fake em teste). A <strong>Injeção de Dependência</strong> entrega dependências prontas em vez de construí-las dentro da classe — o que torna cada classe testável com fakes. <strong>Adapter/Facade</strong> isolam sistemas externos atrás de uma porta única traduzível. O <strong>Circuit Breaker</strong> imita o disjuntor elétrico: após N falhas seguidas na dependência, abre o circuito e falha rápido por um tempo, dando fôlego ao serviço caído em vez de afogá-lo em timeouts enfileirados. A <strong>Saga</strong> substitui a transação distribuída impossível por uma coreografia de passos com compensação: cada etapa confirma ou desfaz semanticamente a anterior. E <strong>CQRS/Event Sourcing</strong> separam leitura de escrita (e tratam o log de eventos como fonte da verdade) quando a escala de leitura o exigir — ferramenta avançada, não ponto de partida.</p>
<pre># Repository + injecao: dominio nao conhece o banco
class PedidoRepository:
    def salvar(self, pedido): ...      # interface do dominio
    def por_id(self, id_): ...          # idem

class PedidoService:
    def __init__(self, repo):           # DEPENDENCIA INJETADA
        self.repo = repo                # (teste usa repo fake!)

    def fechar(self, pedido):
        pedido.fechar()
        self.repo.salvar(pedido)        # SQL, Mongo ou fake? dominio nao sabe

# CIRCUIT BREAKER (pseudo): falha rapido p/ nao afogar o caido
#   FECHADO --falhas &gt;= 5--&gt; ABERTO (rejeita tudo por 30s)
#   ABERTO --30s--&gt; MEIO-ABERTO (1 chamada de teste)
#   teste ok --&gt; FECHADO ;  falhou --&gt; ABERTO outra vez</pre>
<h2>4. Acoplamento × coesão: o termômetro estrutural</h2>
<p>Duas palavras medem quase toda a saúde de um desenho. <strong>Coesão</strong> é o quanto os elementos de um módulo pertencem à mesma responsabilidade: alta coesão = módulo que faz UMA coisa bem e pode ser explicado em uma frase. <strong>Acoplamento</strong> é o quanto módulos dependem um do outro: baixo acoplamento = mudar um lado não quebra o outro. A meta permanente é a dupla <em>alta coesão, baixo acoplamento</em>, e ela tem um teste de campo simples e implacável: uma feature típica toca quantos módulos? Se a resposta é "um, talvez dois", a arquitetura está saudável; se é "cinco arquivos em quatro camadas", o acoplamento está cobrando juros — e cada juros é pago em regressão, retrabalho e medo de mexer.</p>
<h2>5. Documentar decisão, não desenho: ADR e C4</h2>
<p>Arquitetura sem registro apodrece junto com a memória de quem decidiu. O <strong>ADR</strong> (<em>Architecture Decision Record</em>) é o antídoto barato: uma página versionada no git com <em>contexto</em> (qual problema e forças em tensão), <em>decisão</em> (o que escolhemos) e <em>consequências</em> (o que ganhamos, o que pagamos, o que rejeitamos e por quê). Daqui a dois anos, o ADR é a diferença entre "mudar por entender" e "mudar no escuro e redescobrir o porquê à força". Para desenhos, o mainstream é o <strong>modelo C4</strong>: quatro zooms — <em>Contexto</em> (sistema e atores), <em>Contêineres</em> (aplicações e bancos), <em>Componentes</em> (módulos internos) e <em>Código</em> (diagramas de classe) — cada um um nível de detalhe para um público. Quatro níveis, quatro públicos, zero diagramas de 400 caixas que ninguém lê.</p>
<pre>ADR-007: usar fila em vez de chamada sincrona no checkout

  CONTEXTO:  p95 do checkout 2,1 s; 3 parceiros instaveis
             derrubam a venda inteira quando caem.
  DECISAO:   publicar "pedido-criado" numa fila; parceiros
             consomem no ritmo deles; checkout confirma
             na hora, 200 OK, e processa em background.
  CONSEQUENCIAS:
    (+) checkout imune a parceiro caido; picos absorvidos
    (-) consistencia eventual: status pode demorar minutos
    (-) debugar vira seguir a fila, nao a pilha de chamadas
  REJEITADO: circuit breaker puro (mantem acoplamento
             sincrono e o p95 alto no caminho feliz)

C4:  Nivel 1 Contexto -- Nivel 2 Containers -- Nivel 3
     Componentes -- Nivel 4 Codigo (so' onde importa)</pre>
<div class="tip">💡 Regra prática de carreira: comece com monolito modular e só extraia microsserviço quando uma dor mensurável o justificar — equipe grande demais para um deploy, escala desigual entre módulos, fronteira de compliance. MicrossServiço prematuro é o currículo inflado de 2015–2025 e o post-mortem mais comum de 2026.</div>
<div class="tip">⚠ Não confunda "arquitetura limpa" com "arquitetura certa": camadas demais, indireções demais e interfaces para tudo também são acoplamento — com o seu próprio código. A pergunta honesta é sempre "qual dor concreta esta fronteira elimina?", e se não houver resposta, a fronteira é cerimônia.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha um sistema real e escreva três ADRs de uma página (contexto, decisão, consequências e alternativa rejeitada) para decisões como banco, estilo monolito/microsserviços e síncrono/assíncrono.</li>
<li>Desenhe o mesmo sistema nos níveis 1 e 2 do modelo C4 (contexto e contêineres) e justifique onde cortaria a primeira fronteira de serviço, se um dia cortasse.</li>
<li>Implemente um mini circuit breaker com os três estados (fechado, aberto, meio-aberto) sobre uma função fictícia que falha 50% das vezes e mostre o comportamento.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Arquitetura = decisões caras de reverter; não existe melhor, existe adequado ao contexto, com trade-off declarado.</li>
<li>Monólito modular é o ponto de partida sensato; camadas organizam, microsserviços autonomizam ao custo de rede e consistência eventual, eventos desacoplam.</li>
<li>Repository, injeção de dependência, circuit breaker, saga e CQRS são padrões nomeados para problemas nomeados — use o vocabulário.</li>
<li>Meta estrutural: alta coesão (uma responsabilidade por módulo) e baixo acoplamento (feature toca um módulo, não cinco).</li>
<li>ADR registra contexto, decisão e consequências em uma página versionada; C4 dá zoom do contexto ao código em quatro níveis.</li>
</ul>
`,
'esw-3': `<p><strong>Nesta aula, você vai aprender testes como infraestrutura de confiança: a pirâmide e a anti-pirâmide de sorvete, o acrônimo FIRST, unitários versus integração versus contrato e property-based, o que testar primeiro, cobertura sem idolatria e o ciclo TDD como ferramenta de desenho.</strong></p>
<h2>1. A pirâmide: muitos baratos, poucos completos</h2>
<pre>        /\   E2E (poucos): fluxo completo, navegador real
       /  \        lento (segundos--minutos), fragil a UI
      / INT \  INTEGRACAO (alguns): modulos juntos,
     /________\  banco real (Testcontainers), API contra API
    /   UNIT   \ UNITARIOS (muitos): funcao/classe isolada,
   /____________\  ms, roda milhares por minuto

A anti-piramide ("sorvete"): base de E2E e topo de unitarios.
Sintoma classico: equipe com medo de deploy e suite que
ninguem roda porque demora 40 minutos e quebra sozinha.</pre>
<p>A pirâmide é uma decisão econômica, não estética. Teste unitário custa milissegundos, aponta a linha exata do erro e roda dez mil vezes por dia. E2E custa segundos ou minutos, quebra por causa de rede, timing e um pixel mudado, e quando falha diz "algo no fluxo inteiro está errado" — o menos útil dos diagnósticos. Por isso a distribuição: massa na base, poucos no topo, cada camada respondendo à pergunta que só ela responde bem. Equipe com pirâmide invertida tem medo de deploy porque sua rede de segurança é lenta e frágil justamente onde deveria ser rápida e firme.</p>
<h2>2. Teste bom é FIRST</h2>
<pre>F  Fast (rapido): ms. A piramide so' funciona assim;
     quem espera 20 min para feedback para de testar.
I  Isolated (isolado): sem rede/disco real; mocks, fakes
     e bancos em memoria substituem o mundo externo.
R  Repeatable (repetivel): mesmo resultado sempre;
     sem "funciona na minha maquina": dados deterministas,
     relogio falso injetado, ordem de execucao aleatoria ok.
S  Self-validating (auto-validavel): assert automatico
     que FALHA sozinho -- nada de "olha ai, parece certo".
T  Timely (oportuno): escrito JUNTO, nao "depois";
     depois nunca chega, e o codigo nasce sem rede.</pre>
<h2>3. Unitário, integração, contrato, snapshot, property-based</h2>
<ul>
<li><strong>Unit × Integration:</strong> o unitário testa UMA unidade isolada, com dependências falsas; o de integração testa a <em>junção</em> — repositório contra banco real (Testcontainers sobe o banco em container), serviço contra fila real. O bug que só existe na junção (SQL errado, serialização torta) só a integração pega.</li>
<li><strong>Contract testing (Pact):</strong> o consumidor declara o contrato esperado do provedor; o provedor verifica sem que os dois subam juntos. Erro de API entre serviços vira teste vermelho antes do deploy, não chamado às 3h.</li>
<li><strong>Snapshot/golden:</strong> a saída atual vira referência e cada execução compara com ela — ótimo para componentes de UI estáveis e respostas de API; o perigo é "aprovar snapshot novo" por reflexo, sem ler o diff.</li>
<li><strong>Property-based (QuickCheck):</strong> em vez de exemplos, propriedades universais sobre centenas de entradas geradas: "serializar e desserializar devolve o mesmo", "ordenar duas vezes é idempotente", "somar é comutativo". O gerador acha o contraexemplo esquisito que você nunca escreveria à mão.</li>
</ul>
<pre># Unitaria e de integracao lado a lado (pytest, Python)
# --- UNITARIA: sem banco, sem disco, milissegundos ---
def test_desconto_progressivo():
    assert preco_final(100.0, vip=False) == 100.0
    assert preco_final(200.0, vip=False) == 180.0   # 10% acima de 150
    assert preco_final(200.0, vip=True)  == 160.0   # 20% p/ VIP

def test_cupom_invalido_levanta():
    with pytest.raises(CupomExpirado):
        aplicar_cupom(pedido, cupom_vencido)

# --- INTEGRACAO: banco real em container (Testcontainers) ---
def test_repositorio_roundtrip(db_container):
    repo = PedidoRepository(db_container.conexao)
    repo.salvar(Pedido(id=1, total=250.0))
    achado = repo.por_id(1)
    assert achado.total == 250.0        # SQL real, nao um mock

# --- PROPERTY-BASED: propriedade universal, inputs gerados ---
# (hypothesis): para TODA lista de ints, ordenar ordena.
from hypothesis import given, strategies as st

@given(st.lists(st.integers(), max_size=50))
def test_ordenar_sempre_ordena(xs):
    out = ordenar(xs)
    assert out == sorted(out)
    assert sorted(xs) == out          # tambem nao perde elemento</pre>
<h2>4. O que testar primeiro — e cobertura sem superstição</h2>
<p>Ordem de prioridade quando o tempo é curto: <strong>(1)</strong> o código de negócio crítico — dinheiro, permissão, cálculo, o que não pode estar errado nunca; <strong>(2)</strong> os casos-limite — zero, negativo, vazio, nulo, gigante, unicode, fuso horário; <strong>(3)</strong> cada bug corrigido, como teste de regressão permanente: o bug que volta é o bug que a suíte deixou passar duas vezes. Quanto à cobertura: <strong>100% não garante qualidade</strong> (um assert fraco cobre a linha sem verificar nada) e 60% no código crítico vale mais que 95% em boilerplate decorado. Use cobertura como lanterna para achar código nunca executado, jamais como meta a bater — meta de cobertura produz testes decorativos, e teste decorativo é pior que nenhum: custa tempo e mente confiança.</p>
<h2>5. TDD: Red → Green → Refactor, desenho guiado por teste</h2>
<p>TDD não é ritual de pureza; é ferramenta de desenho. O ciclo: <strong>Red</strong> — escreva o teste que falha porque a função ainda não existe (isso força uma interface pensada pelo usuário dela); <strong>Green</strong> — implemente o mínimo para passar; <strong>Refactor</strong> — limpe a forma com a suíte verde como rede de segurança. O efeito colateral precioso: código que não se deixa testar está mal desenhado — acoplado, com dependências escondidas, gigante. Quem pratica TDD descobre problemas de arquitetura na primeira hora, quando custam uma função, e não no sexto mês, quando custam um trimestre. Não é burocracia: é o design sendo dirigido pela pergunta "como eu verifico isto?" antes de "como eu escrevo isto?".</p>
<pre># O ciclo na pratica, uma funcao de cada vez:

# 1) RED -- o teste nasce falhando (a funcao ainda nao existe)
def test_saldo_insuficiente_recusa():
    conta = Conta(saldo=50)
    with pytest.raises(SaldoInsuficiente):
        conta.sacar(80)

# 2) GREEN -- implemente o MINIMO para passar
class Conta:
    def __init__(self, saldo): self.saldo = saldo
    def sacar(self, valor):
        if valor &gt; self.saldo:
            raise SaldoInsuficiente()
        self.saldo -= valor

# 3) REFACTOR -- nomeie, simplifique, extraia... testes verdes
#    a cada passo. Um passo por vez, um commit por passo.</pre>
<div class="tip">💡 Exercício: pegue uma função sua com três branches e escreva os testes antes de tocar no código (TDD real). Depois provoque uma refatoração deliberada — a suíte verde é a sensação de rede de segurança que muda o hábito para sempre.</div>
<div class="tip">⚠ Teste que depende de rede real, de horário atual ou da ordem de execução dos outros testes não é ativo — é flaky, e flaky ensina a equipe a ignorar vermelho. Flaky repetido deve ser corrigido ou apagado: suíte que mente é pior que suíte pequena e honesta.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha uma função de negócio com pelo menos três branches e escreva a suíte completa em TDD (Red/Green/Refactor), cobrindo caminho feliz, erro e um caso-limite.</li>
<li>Escreva uma propriedade universal estilo QuickCheck para uma função sua (ex.: serialização round-trip ou ordenação idempotente) e rode-a com centenas de casos gerados.</li>
<li>Audite uma suíte existente: classifique cada teste na pirâmide, identifique flakys e gaps no código crítico, e proponha a redistribuição ideal em uma página.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pirâmide: muitos unitários rápidos, alguns de integração, poucos E2E — inverter a pirâmide produz medo de deploy e suíte ignorada.</li>
<li>Teste bom é FIRST: rápido, isolado, repetível com dados/clock determinísticos, auto-validável por assert e escrito junto ao código.</li>
<li>Integração testa a junção (banco real via Testcontainers); contrato testa APIs entre serviços (Pact); property-based testa invariantes universais.</li>
<li>Prioridade: negócio crítico (dinheiro/permissão), casos-limite e regressão de bugs corrigidos; cobertura é lanterna, não meta.</li>
<li>TDD (Red→Green→Refactor) é desenho guiado por teste: código intestável é código mal desenhado, descoberto cedo.</li>
</ul>
`,
'esw-4': `<p><strong>Nesta aula, você vai aprender CI/CD e DevOps como um sistema único de confiança: integração contínua com feedback em minutos, entrega contínua versus deploy contínuo, estratégias de deploy sem susto, feature flags, pipeline como código e observabilidade com métricas DORA.</strong></p>
<h2>1. CI: integrar todo dia, feedback em minutos</h2>
<pre>PUSH --&gt; build --&gt; testes (rapidos primeiro)
      --&gt; analise estatica --&gt; artefato imutavel
      --&gt; feedback em MINUTOS, nao em dias

Principios praticos:
  - suite rapida PRIMEIRO em cada estagio:
    unitarios no push, integracao depois, e2e no fim
  - build quebrado BLOQUEIA tudo: reparar vira prioridade
    zero -- codigo quebrado e' o proximo commit da equipe
  - trunk-based: merges pequenos e frequentes na main;
    branch de feature longa = merge hell garantido</pre>
<p>A integração contínua nasceu de uma observação simples: o custo de integrar cresce com o tamanho do lote. Quem integra uma vez por mês mistura correção de bug, feature nova e refactor de terceiros num único conflito indecifrável; quem integra a cada hora colide com mudanças de ontem, que ainda estão na cabeça de quem as escreveu. O feedback em minutos muda o comportamento: o erro é corrigido pela mesma pessoa, no mesmo contexto, antes de virar arqueologia. CI não é "um servidor que roda testes" — é o hábito de manter o tronco sempre verde, sustentado por suíte rápida (aula esw-3) e por merges pequenos.</p>
<h2>2. CD: do merge à produção, com ou sem mão humana</h2>
<pre>CONTINUOUS DELIVERY: todo merge vira RELEASE PRONTO
  artefato testado e deployavel com 1 clique
  (aprovação humana possivel na porta da producao)

CONTINUOUS DEPLOY: todo merge DEPLOYA sozinho
  exige: testes fortes + feature flags + monitoramento
  + rollback automatizado. Sem os tres, nao faz sentido.

ESTRATEGIAS DE DEPLOY:
  ROLLING:   substitui instancias aos poucos (zero downtime)
  BLUE-GREEN: dois ambientes; troca o trafego de uma vez
             (rollback = trocar de volta, em segundos)
  CANARY:    5% do trafego primeiro; observa metricas;
             expande 25% -&gt; 50% -&gt; 100% ou volta atras</pre>
<p>Deploy e release são coisas diferentes, e confundí-los é fonte clássica de pânico. <em>Deploy</em> é colocar o código em produção; <em>release</em> é liberar a funcionalidade para os usuários. As <strong>feature flags</strong> separam os dois: o código novo chega desligado, liga-se para um percentual de usuários, mede-se o efeito, expande-se ou desliga-se — sem rollback de código, em segundos. A flag é ao mesmo tempo kill switch de incidente, instrumento de A/B test e ferramenta de rollout canário por usuário. Equipe sem flags deploya com medo porque cada deploy é também um lançamento público irreversível.</p>
<h2>3. Pipeline como código: a fábrica versionada</h2>
<pre># GitHub Actions minimo e honesto (pipeline no repositorio)
name: ci
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Instala dependencias (com cache)
        run: pip install -r requirements.txt
      - name: Lint
        run: ruff check .
      - name: Testes unitarios (rapidos primeiro)
        run: pytest -q
      - name: Build do artefato
        run: docker build -t minha-app:\${{ github.sha }} .
      # segredo NUNCA no yaml: vem do vault do provedor
      # (secrets ja' mascarados nos logs, rotacionaveis)</pre>
<p>Pipeline como código significa que a fábrica inteira — estágios, caches, artefatos, ambientes, credenciais referenciadas — vive no repositório, revisada em pull request como qualquer código. A consequência prática é reprodutibilidade: o que roda no CI do merge é o que rodará no release da tag, byte a byte. Secrets jamais moram no YAML: vivem num cofre (vault do provedor) e entram como referência mascarada nos logs.</p>
<h2>4. Observabilidade: o pipeline continua depois do deploy</h2>
<ul>
<li><strong>Logs estruturados</strong> (JSON, um evento por linha, com trace id propagado): em vez de texto livre impossível de filtrar, cada log é consultável por serviço, usuário e requisição.</li>
<li><strong>Métricas RED</strong> por serviço: Rate (requisições/s), Errors (taxa de erro) e Duration (latência, com percentis). Três números que respondem "está saudável?" sem adivinhação.</li>
<li><strong>Métricas DORA</strong> — as quatro que medem a saúde DevOps de verdade: frequência de deploy, lead time de mudança, tempo de recuperação (MTTR) e taxa de falha de mudança. Elite: deploy diário ou mais, MTTR abaixo de 1 hora, falha abaixo de 15%.</li>
<li><strong>Alertas por SLO, não por CPU:</strong> alerte quando o usuário sente (erro e latência fora do orçamento), não quando o disco passa de 80% num servidor que ninguém usa de madrugada.</li>
</ul>
<pre># Feature flag na pratica: deploy != release (Python didatico)
def checkout_habilitar_cupom_novo(usuario):
    # liga por percentual ESTAVEL por usuario: rollout gradual
    return hash(usuario.id) % 100 &lt; 25      # 25% dos usuarios

# Incidente as 3h: desliga a flag (segundos), SEM rollback
# de codigo, SEM redeploy. A/B test = mesma chave, 2 grupos.

# Metricas RED de um servico (exemplo de painel):
#   rate:     1.240 req/s
#   errors:   0,4%    (meta: &lt; 1%)
#   duration: p50 38ms | p95 210ms | p99 480ms (meta p95 &lt; 300ms)</pre>
<div class="tip">💡 Meta DORA de elite: deploy diário ou mais, com MTTR abaixo de 1 hora e taxa de falha abaixo de 15%. Se a sua equipe tem medo de deploy, o problema é pipeline, depois testes, depois flags — <em>nessa ordem</em>: confiança se constrói da fábrica para a cultura.</div>
<div class="tip">⚠ Pipeline lento é pipeline ignorado: se o feedback leva 40 minutos, ninguém espera — a suíte vira enfeite e o merge volta a ser loteria. Ritmo de minutos é requisito de desenho, não luxo: paralelizar estágios, cachear dependências e separar suíte rápida de lenta.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um pipeline CI completo (lint → unitários → build → artefato) para um projeto seu, com cache de dependências, e cronometre o feedback de um push até o vermelho/verde.</li>
<li>Implemente uma feature flag simples (percentual estável por usuário) e ligue uma mudança atrás dela em 0%, 25% e 100%, registrando o efeito nas métricas.</li>
<li>Calcule as quatro métricas DORA da sua equipe (ou de um projeto público) nos últimos 30 deploys e proponha a maior alavanca de melhoria, com número.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>CI é integrar pequeno e sempre: build+testes+análise a cada push, feedback em minutos, tronco quebrado bloqueia tudo até o reparo.</li>
<li>Continuous Delivery torna todo merge liberável; Continuous Deploy automatiza também o passo final — e exige testes, flags e monitoramento.</li>
<li>Rolling, blue-green e canary escalonam o risco do deploy; rollback rápido é parte do desenho, não improviso.</li>
<li>Deploy ≠ release: feature flags separam os dois e funcionam como kill switch, rollout gradual e instrumento de A/B test.</li>
<li>Pipeline como código versiona a fábrica no repo; observabilidade (logs estruturados, RED, DORA, alertas por SLO) continua depois que o deploy termina.</li>
</ul>
`,
'esw-5': `<p><strong>Nesta aula, você vai aprender estimativa e agilidade sem ilusão: por que previsões falham sistematicamente (Hofstadter, Parkinson, otimismo), planning poker e story points relativos, velocidade como média móvel de calibração, o que Agile é e não é, e as métricas de time certas — e as armadilhas de Goodhart.</strong></p>
<h2>1. Por que a estimativa falha — e não é falta de esforço</h2>
<p>Estimativa de software falha por física humana, não por preguiça. A <strong>lei de Hofstadter</strong> diz que tudo leva mais tempo do que você espera, mesmo já sabendo disso. A <strong>lei de Parkinson</strong> completa: o trabalho se expande até preencher o prazo dado — estimativa folgada vira comportamento folgado. Some o otimismo natural de quem estima ("vai dar certo"), a dependência de terceiros que ninguém consulta e o escopo que cresce em silêncio, e o resultado é o atraso crônico. A solução nunca é "esforçar-se mais" nem "estimar com mais precisão": é construir um sistema de calibração que aprende com o histórico real do time.</p>
<h2>2. Métodos que funcionam: poker, pontos e velocidade</h2>
<pre>PLANNING POKER (wideband delphi):
  cada um estima SOZINHO, em segredo (sem groupthink)
  --&gt; revela divergencias: quem disse 13 e quem disse 2
  --&gt; os EXTREMOS explicam -- a DISCUSSAO e' o valor,
      nao o numero final
  --&gt; re-estimam em consenso (ou registram a divergencia)

STORY POINTS: esforco RELATIVO (t-shirt: P, M, G, GG)
  -- nao sao horas: sao comparacao com uma historia-referencia
  -- "isto e' o dobro daquilo" e' uma afirmacao estavel;
     "isto leva 6,5 horas" e' ficcao com decimal

VELOCIDADE: media movel das ultimas 3--5 sprints
  -- compromisso da proxima sprint = velocidade REAL,
     nunca a desejada; outliers viram conversa, nao meta</pre>
<p>O insight do planning poker é social, não matemático: estimativas individuais em segredo impedem que o mais sênior (ou o mais confiante) ancore o grupo, e a divergência obrigatória a conversar expõe premissas diferentes — "você contou a migração de dados; eu não". A discussão vale mais que o número porque alinha o entendimento do trabalho. Story points, por sua vez, exploram o fato de humanos compararem melhor do que medirem: dizer que uma história é o dobro de outra conhecida é uma afirmação calibrável; dizer que ela leva 6,5 horas é precisão fictícia.</p>
<h2>3. A calibração se faz com dados, não com votos</h2>
<pre># Calibragem empirica: sua propria curva, sprint a sprint
# (pontos estimados x tempo real de entrega)

sprints = [
    # (pontos planejados, pontos entregues, horas reais)
    (40, 32, 120),   # sprint 1: otimismo classico
    (38, 35, 128),   # sprint 2: comeca a aprender
    (35, 34, 131),   # sprint 3: compromisso = real
    (36, 36, 129),   # sprint 4: curva de calibracao fecha
]

def velocidade(recentes):     # media movel das ultimas 3--5
    return sum(s[1] for s in recentes) / len(recentes)

vel = velocidade(sprints[-3:])
print(f"compromisso seguro: ~{vel:.0f} pontos/sprint")
# A velocidade e' instrumento de PLANEJAMENTO.
# Transforma-la em META destroi o instrumento (Goodhart).</pre>
<p>Em quatro sprints, um time honesto constrói a própria curva de calibração: a razão sistemática entre o que promete e o que entrega (os "fatores de correção" de que Brooks já falava). Essa curva vale mais que qualquer tabela externa de produtividade, porque mede <em>este</em> time, <em>nesta</em> base de código, <em>neste</em> processo de revisão e reunião. Estimativa madura não promete exatidão; promete honestidade estatística sobre a própria incerteza.</p>
<h2>4. Agile: o que é e o que não é</h2>
<ul>
<li><strong>É:</strong> iteração curta com software funcionando ao fim de cada ciclo, feedback constante de usuários reais, time auto-organizado que decide o como, e adaptação deliberada ao que se aprende. O Manifesto de 2001 valoriza indivíduos e interações, software funcionando, colaboração com o cliente e resposta à mudança — acima de processos, documentação, contratos e planos fixos (não <em>em vez deles</em>, mas com hierarquia clara).</li>
<li><strong>NÃO é:</strong> "sem documentação", "sem prazo", "o PO manda e todos codam sem discutir", "daily que vira interrogatório de presença", nem febre de cerimônias sem entrega. Agile sem engenharia (testes, CI, revisão) é bagunça com jargão novo.</li>
<li><strong>Scrum, Kanban e derivados</strong> são frameworks de <em>processo</em>: papéis, eventos e limites de trabalho em curso. Cultura ágil sem processo vira improviso; processo ágil sem cultura vira teatro. Os dois, juntos, são o sistema.</li>
</ul>
<h2>5. Métricas de time: as certas e as que mentem</h2>
<pre>BONS SINAIS (planejamento, fluxo, qualidade, saude):
  velocity            -- calibracao do plano (NUNCA meta)
  cycle time          -- tempo do "comecou" ao "entregou"
  lead time           -- do pedido ate' a entrega ao usuario
  bugs escapados      -- qualidade que o usuario encontrou
  eNPS / rotatividade -- saude e retencao do time

METRICAS QUE MENTEM (e destroem comportamento):
  LOC por dia         -- premia verbosidade, pune refatoracao
  horas trabalhadas   -- presenca nao e' entrega
  story points/meta   -- infla: historia de 13 vira 21
  --> Lei de Goodhart: quando a metrica vira meta,
      ela deixa de ser metrica (o sistema aprende a
      produzi-la em vez do trabalho real).</pre>
<p>A lei de Goodhart é o aviso central desta seção: toda métrica transformada em alvo comportamental é gamed até perder o significado. Velocidade como meta infla pontos; LOC como meta gera código inchado; horas como meta transforma escritório em teatro de presença. Métrica boa orienta uma conversa ("o cycle time subiu porque o gargalo é a revisão?"), métrica-alvo encerra a conversa com um número maquiado. Use velocidade para planejar, cycle time para melhorar fluxo, bugs escapados para qualidade e eNPS para saúde — e proteja cada instrumento de virar troféu.</p>
<h2>6. Orçamento versus capacidade: a alavanca honesta</h2>
<p>Contrato de preço fixo com escopo variável tem três variáveis e duas já travadas — sobra uma para ceder, e ela é sempre a qualidade silenciosa (menos testes, menos refatoração, dívida da aula esw-6) ou o prazo com horas extras que queimam o time. A negociação honesta não é sobre prazo nem sobre preço: é sobre <strong>escopo</strong>. Entregue o MVP — o menor corte que entrega valor real — e fatie o resto em fases financiáveis. Escopo é a única alavanca que não cobra juros em qualidade nem em pessoas.</p>
<div class="tip">💡 Exercício: estime três tarefas reais em pontos, execute-as cronometrando, e compare. Em quatro sprints você terá a sua curva de calibração — o começo de toda estimativa honesta, e a página mais valiosa de um portfólio de engenharia de processo.</div>
<div class="tip">⚠ Nunca transforme velocidade ou story points em meta individual ou de equipe: no mês seguinte os pontos inflarão, as histórias "crescerão" magicamente e o instrumento de planejamento estará morto. Velocidade mede o plano; quem mata o medidor fica cego.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Conduza um planning poker de verdade com três ou mais pessoas sobre cinco tarefas: estime em segredo, discuta só os extremos e registre o que cada divergência revelou de premissa escondida.</li>
<li>Levante os dados das últimas quatro sprints (pontos prometidos, entregues, horas reais) e calcule a velocidade como média móvel e o fator de correção do time.</li>
<li>Escolha uma métrica corrente do seu time e audite-a pela lei de Goodhart: ela ainda mede trabalho, ou já virou alvo maquiado? Proponha o substituto.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Estimativa falha por Hofstadter, Parkinson e otimismo — a cura é sistema de calibração, não esforço ou precisão fingida.</li>
<li>Planning poker vale pela discussão dos extremos divergentes; story points medem esforço relativo contra uma história-referência.</li>
<li>Velocidade é a média móvel de 3–5 sprints: compromisso da próxima sprint é a capacidade real, nunca a desejada.</li>
<li>Agile é iteração curta, feedback e auto-organização; Scrum/Kanban são processo — cultura sem processo vira bagunça, processo sem cultura vira teatro.</li>
<li>Métricas certas: velocidade (calibração), cycle/lead time, bugs escapados, eNPS. LOC, horas e pontos-como-meta são destruídos pela lei de Goodhart.</li>
</ul>
`,
'esw-6': `<p><strong>Nesta aula, você vai aprender manutenção e legado como a maior parte da vida real do engenheiro: onde o dinheiro está (60–90% manutenção), o modelo de dívida técnica de Fowler em quatro quadrantes, código legado como código sem testes, refatoração segura com caracterização, e a estratégia Strangler Fig.</strong></p>
<h2>1. Onde o dinheiro está: manutenção é o produto</h2>
<p>Estudos do setor convergem num número desconfortável: 60 a 90% do custo total de um sistema ao longo da vida é <strong>manutenção</strong> — correções, adaptações, melhorias e o conhecimento para fazê-las sem quebrar nada. Código novo e brilhante é a minoria do trabalho; a carreira sênior é majoritariamente ler código alheio (sempre mais do que escreve), mudar sem derrubar o que ninguém documentou e deixar cada área um pouco mais fácil de mudar do que a encontrou. Quem trata manutenção como castigo nunca será sênior; quem a trata como o ofício central tem vantagem permanente sobre quem só sabe começar do zero.</p>
<h2>2. Dívida técnica: o modelo de Fowler em quatro quadrantes</h2>
<pre>"Divida tecnica = emprestimo consciente:
   o principal e' a refatoracao adiada;
   os JUROS sao o retrabalho futuro que ela cobra."

Quatro quadrantes (deliberada x inepta) x (prudente x imprudente):

  DELIBERADA + PRUDENTE:  "entregamos agora, refatoramos
      no proximo ciclo" -- com plano de pagamento escrito.
      Ferramenta legitima de negocio (prazo real!).

  DELIBERADA + IMPRUDENTE: "depois a gente refatora"
      (o depois nunca chega; os juros compostos chegam).

  INEPTA + PRUDENTE(em relacao): nao sabia que era divida,
      mas pagaria se soubesse -- falta diagnostico, nao carater.

  INEPTA + IMPRUDENTE ("reckless"): caos sem diagnostico,
      sem testes, sem mapa -- o pior quadrante.

--&gt; divida NAO e' sempre ma: prazo controlado com plano
    de pagamento e' engenharia; divida sem plano e' falencia.</pre>
<p>O modelo tira a dívida do sermão moral e coloca na contabilidade: toda decisão rápida é um empréstimo, e a pergunta adulta não é "você tem dívidas?" e sim "qual é o principal, qual é o juro por mês, e qual é o plano de amortização?". Sprint after sprint sem pagamento, o juro aparece como features que demoram o dobro — a equipe culpa a complexidade, mas a fatura é de decisões adiadas sem reembolso programado. Dívida prudente e deliberada, com data e dono, é alavanca de negócio; as outras três formas são juros compostos sobre o futuro.</p>
<h2>3. Código legado (Fowler): código sem testes</h2>
<pre>"Legacy code = codigo sem testes" -- Michael Feathers/Fowler
  (nao e' "codigo velho": codigo de ontem sem testes ja' e' legado)

Tres formas de mudanca, em ordem de preferencia:
  1. JUNTAR E EMPURRAR: refactor pequeno e continuo,
     sempre que toca no codigo (a "regra do escoteiro":
     deixe o acampamento mais limpo do que encontrou)
  2. SEPARAR INTERFACE DE IMPLEMENTACAO: crie uma COSTURA
     (seam) -- o ponto onde o duble/fake entra -- e mude
     atras dela sem tocar no resto
  3. REESCREVER: risco ALTO, so' com suite de testes que
     prove equivalencia -- reescrita sem rede e' o caminho
     classico do projeto fantasma que nunca entrega</pre>
<h2>4. Refatoração segura: forma muda, comportamento fica</h2>
<pre>REGRA DE OURO: refactor muda a FORMA, nunca o COMPORTAMENTO
  --&gt; commits separados: "refatora X" != "muda X"
      (o revisor consegue julgar cada um com clareza)
  --&gt; copies de caracterizacao PRIMEIRO: testes que
      documentam o comportamento ATUAL, inclusive os bugs,
      antes de mexer -- eles sao o contrato do legado
  --&gt; passos pequenos, um de cada vez:
      extract method, rename, replace conditional with
      polymorphism, introduce parameter object...
  --&gt; cada passo: suite VERDE + commit. Sem verde, sem seguir.</pre>
<p>Os testes de caracterização merecem destaque porque são a ponte entre o legado e a confiança: eles não dizem o que o código <em>deveria</em> fazer, dizem o que ele <em>faz</em> — inclusive as particularidades que usuários já dependem sem saber. Com a caracterização verde, cada passo de refatoração é verificável em segundos; sem ela, cada mudança é um salto no escuro sobre um sistema que ninguém termina de entender. E a disciplina de commits separados — forma num commit, comportamento noutro — é o que permite ao revisor (e ao seu eu futuro num <code>git blame</code>) distinguir "limpei" de "mudei a regra".</p>
<pre># Caracterizacao antes, refatoracao depois (Python):
# comportamento ATUAL documentado, mesmo o esquisito...
def test_legado_desconto_atual():
    # hoje: desconto so' acima de 100, e 10% flat (sem teto)
    assert preco_final_legado(99.99) == 99.99
    assert preco_final_legado(100.0) == 90.0
    assert preco_final_legado(10000.0) == 9000.0   # sem teto!

# ...depois o refactor em passos, suite verde a cada passo:
#   1. extract method: _base_com_desconto(valor)
#   2. rename: preco_final_legado -&gt; preco_com_desconto (rename seguro)
#   3. SO ENTAO, em commit separado, muda a regra (novo comportamento)
#      com o seu proprio teste. Forma e comportamento separados.</pre>
<h2>5. Strangler Fig: matar o monolito sem big bang</h2>
<pre>NAO reescreva do zero (o projeto fantasma de 2 anos).
A figueira estranguladora cresce sobre a arvore antiga e
a substitui por fora, hospedeiro intacto ate' o fim:

  1. coloque um PROXY/GATEWAY na frente do legado
  2. extraia UM modulo por vez para um servico novo
     (o de maior dor ou menor risco primeiro)
  3. o roteamento migra gradualmente, rota a rota:
     /relatorios/* --&gt; servico novo; o resto fica no legado
  4. o legado morre sozinho, sem big bang, zero downtime
     -- cada rota migrada e' rollback facil ate' a ultima</pre>
<p>O Strangler Fig é a estratégia adulta para sistemas que não podem parar: em vez da aposta binária da reescrita ("seis meses depois, tudo ou nada"), você constrói o novo por fora, intercepta o tráfego na borda e muda o destino de uma rota por vez, medindo cada migração. O legado não é assassinado — é aposentado peça por peça, com cada passo reversível. É a mesma filosofia dos deploys graduais da aula esw-4 aplicada à arquitetura inteira.</p>
<h2>6. Medindo como sênior: calor, churn e onboarding</h2>
<ul>
<li><strong>Mapa de calor do código:</strong> lead time de mudança por área — onde o tempo de entrega estoura é onde a dívida mora; complexidade e acoplamento altos concentrados são o endereço do próximo pagamento de principal.</li>
<li><strong>Churn × defeitos:</strong> arquivo que muda muito <em>e</em> quebra muito é o primeiro candidato a refatoração — frequência de toque multiplicada por taxa de defeito é a medida objetiva do juro.</li>
<li><strong>Tempo de onboarding:</strong> quanto um bom engenheiro novo leva para fazer a primeira mudança segura numa área. Código confuso custa contratação e retrabalho — dívida cobrada em gente, não só em máquina.</li>
</ul>
<div class="tip">💡 Fecho do semestre: engenheiro de software não é quem escreve mais código — é quem deixa o sistema mais fácil de mudar. O código que <em>você</em> não precisa ler nunca (porque a interface esconde, o teste garante e o nome diz) é o melhor código do repositório.</div>
<div class="tip">⚠ Reescrita do zero sem suíte de caracterização é a forma mais cara de aprender o que o sistema antigo fazia: os requisitos reais estão nos bugs, nos casos de borda e nos usuários acostumados. Se não há rede de testes, a primeira tarefa é a rede — nunca a reescrita.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha um trecho de código confuso seu (ou legado) e escreva testes de caracterização cobrindo o comportamento atual, incluindo um caso-limite esquisito; só depois refatore em passos pequenos com commits separados de forma e de comportamento.</li>
<li>Classifique três dívidas reais de um projeto nos quatro quadrantes de Fowler e, para a deliberada-prudente, escreva o plano de pagamento (principal, juro estimado, prazo, dono).</li>
<li>Desenhe um plano Strangler Fig para um monolito fictício: gateway, ordem de extração dos módulos por dor/risco, e critério de aposentadoria de cada rota legada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>60–90% do custo de software é manutenção: ler, entender e mudar sem quebrar é o ofício central do sênior.</li>
<li>Dívida técnica é empréstimo com principal (refatoração adiada) e juros (retrabalho); deliberada-prudente com plano é ferramenta, o resto é falência silenciosa.</li>
<li>Legado = código sem testes (Feathers/Fowler): mude por refactor pequeno contínuo, costuras de interface ou — só com suíte — reescrita.</li>
<li>Refatoração segura muda forma, nunca comportamento: caracterização primeiro, passos pequenos, suite verde e commit a cada passo.</li>
<li>Strangler Fig aposenta o monolito por fora, rota a rota, sem big bang; meça por mapa de calor, churn×defeitos e tempo de onboarding.</li>
</ul>
`,
};
