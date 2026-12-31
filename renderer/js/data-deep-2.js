/* Aulas completas (deep) — Lógica */
const DEEP_CONTENT_2 = {
'log-1': `<p><strong>Nesta aula, você vai aprender...</strong> o que é programar, como todo programa recebe entrada, processa e devolve saída, e os quatro pilares do pensamento computacional: decomposição, reconhecimento de padrões, abstração e algoritmos. Isso importa porque programar não é digitar código: é transformar um problema real, ambíguo e informal em instruções exatas que uma máquina sem bom senso consegue executar. Quem pula o planejamento escreve código que funciona uma vez e quebra para sempre.</p>
<h2>Programar é escrever uma receita sem deixar nada implícito</h2>
<p>Imagine pedir a uma pessoa que nunca cozinhou: "faça um bolo". Ela pode quebrar os ovos na tigela errada, esquecer o fermento ou ligar o forno depois da massa pronta. Um computador é incomparavelmente mais literal.</p>
<p>A analogia da receita é útil, mas tem um limite: uma receita humana omite o óbvio ("pegue a forma"), enquanto um algoritmo precisa explicitar até o óbvio para a máquina.</p>
<h2>Entrada, processamento e saída: o esqueleto de todo programa</h2>
<p>Praticamente todo programa, de uma calculadora a um sistema bancário, obedece ao mesmo esqueleto de três fases. A <strong>entrada</strong> (input) é tudo o que o programa recebe de fora: texto digitado, um clique, um arquivo, dados da rede, a leitura de um sensor.</p>
<p>Pensar em entrada-processamento-saída antes de escrever qualquer linha é um hábito de engenheiro.</p>
<pre>// Pseudocódigo: o esqueleto universal de qualquer programa
início
    entrada = ler_dados_do_mundo()        // teclado, arquivo, rede
    resultado = processar(entrada)        // regras, cálculos, decisões
    mostrar_ao_mundo(resultado)           // tela, arquivo, som
fim</pre>
<h2>Os quatro pilares do pensamento computacional</h2>
<p>Antes de existir linguagem, existe método. O pensamento computacional, popularizado na Ciência da Computação, organiza a resolução de problemas em quatro pilares que os programadores profissionais usam diariamente, mesmo sem chamá-los pelo nome.</p>
<ul>
<li><strong>Decomposição:</strong> quebrar um problema grande demais para a cabeça em pedaços pequenos e gerenciáveis. Um sistema de biblioteca vira: cadastrar livros, emprestar, devolver, buscar, cobrar multa. Cada pedaço pode ser pensado, escrito e testado separadamente.</li>
<li><strong>Reconhecimento de padrões:</strong> perceber que problemas novos são variações de problemas já resolvidos. Se você já sabe calcular a média de notas, calcular a média de vendas é o mesmo padrão com outros nomes. Especialistas não decoram soluções; reconhecem estruturas.</li>
<li><strong>Abstração:</strong> focar no essencial e ignorar o irrelevante para o problema atual. Ao usar um botão de elevador, você não precisa saber o circuito eletrônico: pressionar e esperar é a abstração certa. Em código, abstração é escolher o que guardar e o que esconder.</li>
<li><strong>Algoritmos:</strong> o passo a passo ordenado que resolve cada pedaço decomposto. É aqui que o pseudocódigo e, depois, o código real aparecem.</li>
</ul>
<p>Repare na ordem: decompor, reconhecer, abstrair e só então algorítmizar. Quem começa pelo código costuma resolver o problema errado muito bem. Quem começa pelo problema costuma escrever pouco código, e ele já nasce certo.</p>
<h2>Do pseudocódigo ao código real</h2>
<p>Pseudocódigo é português estruturado para a máquina pensar: escrevemos a lógica sem a sintaxe de uma linguagem (sem ponto e vírgula, sem chave), o que permite discutir o raciocínio antes de lutar contra o compilador. Depois, traduzimos cada linha para uma linguagem concreta como Python ou JavaScript, que têm regras rígidas de escrita.</p>
<pre># Python real: entrada, processamento e saída na prática
nome = input("Qual é o seu nome? ")          # entrada: texto do teclado
idade_texto = input("Qual é a sua idade? ")  # entrada: texto, ainda não é número
idade = int(idade_texto)                      # processamento: converte texto em número
ano_nascimento = 2026 - idade                 # processamento: regra do problema
print(nome + " nasceu por volta de " + str(ano_nascimento) + ".")  # saída</pre>
<pre>// JavaScript real: o mesmo esqueleto, outra sintaxe
const nome = "Rafael";                 // entrada já recebida (simulação)
const idade = 25;                      // entrada numérica
const anoNascimento = 2026 - idade;    // processamento
console.log(nome + " nasceu por volta de " + anoNascimento + "."); // saída
// Saída: Rafael nasceu por volta de 2001.</pre>
<p>Observe que o programa acima é trivial, mas já contém uma decisão de projeto escondida: <code>int(idade_texto)</code> falha se o usuário digitar "vinte e cinco".</p>
<div class="tip">💡 Dica de ouro: os melhores programadores gastam mais tempo planejando e lendo o problema do que digitando código. Escrever uma lista de passos em papel por dez minutos economiza horas de depuração depois.</div>
<h2>Analogia final: o arquiteto e o pedreiro</h2>
<p>Programar é simultaneamente ser arquiteto e pedreiro. O arquiteto decompõe, abstrai e desenha a planta; o pedreiro assenta tijolo por tijolo.</p>
<div class="tip">⚠ Cuidado: um programa não é "quase certo". Para o computador, não existe meio-verdade. Se um passo da sua receita depende de o usuário "entender o que você quis dizer", o programa vai falhar exatamente nesse ponto, em produção, diante do cliente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha uma tarefa do seu dia (fazer café, escovar os dentes, pegar um ônibus) e escreva em papel todos os passos, sem pular nenhum, como se explicasse a um robô literal. Depois identifique: qual é a entrada, qual é o processamento e qual é a saída?</li>
<li>Escreva em pseudocódigo um algoritmo para calcular a média de três notas e dizer se o aluno passou. Só depois traduza para Python ou JavaScript e teste com três conjuntos de valores diferentes.</li>
<li>Pegue um aplicativo que você usa todos os dias e decomponha uma função dele (por exemplo, "enviar uma mensagem") em pelo menos cinco subproblemas menores. Para cada um, diga qual padrão conhecido ele reutiliza.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Programar é dar instruções exatas e não ambíguas a uma máquina literal, como uma receita sem nada implícito.</li>
<li>Todo programa segue entrada, processamento e saída; definir o contrato de cada fase evita metade dos bugs.</li>
<li>Pensamento computacional combina decomposição, reconhecimento de padrões, abstração e algoritmos.</li>
<li>Pseudocódigo permite raciocinar sobre a lógica antes de enfrentar a sintaxe de uma linguagem.</li>
<li>Planejar custa minutos; corrigir depois custa horas, ou clientes.</li>
</ul>`,
'log-2': `<p><strong>Nesta aula, você vai aprender...</strong> o que é uma variável, como ela ocupa espaço na memória, quais são os tipos de dados fundamentais (inteiro, real, texto e booleano) e como nomear variáveis de forma profissional. Isso importa porque todo programa é, no fundo, um administrador de valores: quem não entende tipos mistura texto com número, perde precisão silenciosamente e escreve código que ninguém consegue ler seis meses depois.</p>
<h2>Variável: uma etiqueta numa caixa na memória</h2>
<p>Quando um programa roda, o sistema operacional reserva regiões da memória RAM para ele.</p>
<p>Ao escrever <code>idade = 25</code>, estamos dizendo: "guarde o valor 25 numa caixa chamada idade".</p>
<pre>-- Pseudocódigo: guardar, ler e substituir valores
idade = 25            // guarda 25 na caixa "idade"
nome = "Rafael"       // guarda texto na caixa "nome"
saldo = 1500.75       // guarda número decimal
mostrar(nome)         // lê o conteúdo das caixas
idade = idade + 1     // lê 25, soma 1, guarda 26 de novo
mostrar(idade)        // imprime 26</pre>
<pre># Python real: tipagem dinâmica e inferida pelo valor
idade = 25                 # int: inteiro
preco = 19.99              # float: número decimal
nome = "Rafael"            # str: texto
conta_criada = True        # bool: verdadeiro/falso
ano_nascimento = 2026 - idade
print(nome, idade, preco, conta_criada)
# type(idade) mostra int; o Python deduz o tipo do valor atribuído</pre>
<pre>// JavaScript real: let, const e os tipos primitivos
const nome = "Rafael";        // const: não deve ser reatribuído
let idade = 25;               // let: pode mudar depois
let saldo = 1500.75;          // number serve para inteiro e decimal
let ativo = true;             // boolean
idade = idade + 1;            // reatribuição permitida com let
console.log(typeof idade);    // "number"
console.log(typeof nome);     // "string"</pre>
<h2>Os quatro tipos fundamentais</h2>
<ul>
<li><strong>Inteiro (int):</strong> números sem casas decimais, como <code>42</code> e <code>-7</code>. Usado para contagens, idades, índices. Ocupa um tamanho fixo de bits e, por isso, tem limites: em muitas linguagens, somar além de cerca de 2 bilhões transborda silenciosamente.</li>
<li><strong>Real (float/double):</strong> números com casas decimais, como <code>3.14</code> e <code>99.9</code>. Guardados em ponto flutuante, que é uma aproximação: <code>0.1 + 0.2</code> nem sempre resulta exatamente em <code>0.3</code> por dentro da máquina. Para dinheiro em sistemas reais, prefira guardar valores em centavos inteiros ou tipos decimais exatos.</li>
<li><strong>Texto (string):</strong> sequências de caracteres entre aspas, como <code>"olá"</code>. Strings são tratadas como sequências: dá para contar letras, juntar, comparar e fatiar, mas não somar com números sem conversão.</li>
<li><strong>Booleano (bool):</strong> apenas dois valores, <code>true</code> e <code>false</code> (verdadeiro/falso). É o tipo das decisões: condições de <code>if</code> e <code>while</code> nas próximas aulas são expressões booleanas.</li>
</ul>
<p>Existem outros tipos além desses quatro: caractere único, listas, objetos, datas. Mas quase tudo o que construímos começa combinando esses primitivos.</p>
<h2>Tipo certo para o dado certo</h2>
<p>Tipo não é burocracia do compilador; é semântica. Um CPF pode parecer um número, mas tratá-lo como inteiro perderia zeros à esquerda e seria um desastre: "012.345.678-90" precisa ser texto.</p>
<p>Em linguagens como Python e JavaScript, o tipo é definido pelo valor (tipagem dinâmica): basta atribuir e a linguagem descobre.</p>
<div class="tip">💡 Convenção: em JavaScript e Java usamos <code>camelCase</code> para variáveis (saldoDaConta) e <code>PascalCase</code> para classes (ContaBancaria); em Python predomina <code>snake_case</code> (saldo_da_conta). Consistência dentro do projeto vale mais do que a convenção em si.</div>
<h2>Nomes que se explicam: boas práticas de nomeação</h2>
<ul>
<li>Use nomes descritivos: <code>saldoDaConta</code>, <code>dataDeNascimento</code> e <code>quantidadeDeItens</code> contam a história; <code>x</code>, <code>y</code> e <code>tmp</code> obrigam o leitor a decifrar um enigma a cada leitura.</li>
<li>Nunca comece o nome com número: <code>1usuario</code> é inválido na maioria das linguagens; <code>usuario1</code> funciona.</li>
<li>Evite palavras reservadas da linguagem (<code>if</code>, <code>for</code>, <code>class</code>, <code>true</code>), porque elas já têm significado próprio e o interpretador vai rejeitá-las como nome.</li>
<li>Escolha um padrão (camelCase, snake_case) e mantenha-o em todo o projeto. Código com três padrões parece escrito por três pessoas que nunca se falaram.</li>
<li>Nomeie pelo significado, não pelo tipo: <code>usuarioAtual</code> é melhor que <code>stringUsuario</code>. O tipo pode mudar; o significado, não.</li>
</ul>
<h2>Constantes: valores que não devem mudar</h2>
<p>Nem toda caixa precisa abrir de novo. Valores que o programa inteiro respeita (taxa de juros fixa, número de dias da semana, limite máximo) devem ser tratados como constantes, para comunicar que não devem mudar.</p>
<div class="tip">⚠ Cuidado com a falsa impressão de precisão: some preços em ponto flutuante repetidamente e observe o erro acumular. Em sistemas financeiros, guarde valores em centavos inteiros ou use tipo decimal exato; arredonde apenas na exibição.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie variáveis para nome, idade, altura, saldo e conta ativa de uma pessoa fictícia em Python e em JavaScript. Imprima cada valor junto com seu tipo (<code>type()</code> em Python, <code>typeof</code> em JavaScript) e confira se são os tipos que você espera.</li>
<li>Escreva um trecho que lê um preço como texto ("19.99") e o converte para número antes de somar uma taxa de 10%. Depois some o mesmo preço já convertido ao texto "5" sem converter: observe (ou preveja) o que acontece em cada linguagem.</li>
<li>Refatore cinco nomes ruins (<code>x</code>, <code>tmp</code>, <code>dado</code>, <code>valor1</code>, <code>coisa</code>) de um código imaginário de cadastro de alunos, justificando cada novo nome pelo significado dele no programa.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Variável é um espaço nomeado na memória: nome fixo, valor substituível.</li>
<li>Os tipos fundamentais são inteiro, real, texto e booleano; cada um serve a um tipo de operação.</li>
<li>O tipo certo depende das operações que você fará com o valor, não da aparência dele.</li>
<li>Nomes descritivos e consistentes (camelCase, snake_case, PascalCase) são documentação gratuita.</li>
<li>Use constantes para valores que não devem mudar; dinheiro pede inteiros em centavos ou decimais exatos.</li>
</ul>`,
'log-3': `<p><strong>Nesta aula, você vai aprender...</strong> os três grandes grupos de operadores da programação: aritméticos, de comparação e lógicos, além da precedência que decide a ordem de avaliação das expressões. Isso importa porque operadores são o vocabulário com que o programa diz "some isto", "isto é maior que aquilo" e "só continue se as duas coisas forem verdadeiras". Erros aqui não geram mensagens de erro claras; geram resultados silenciosamente errados.</p>
<h2>Expressões: o programa falando em frases completas</h2>
<p>Uma declaração isolada guarda um valor; uma <strong>expressão</strong> combina valores e operadores para produzir um novo valor. <code>2 + 3 * 4</code> é uma expressão cujo valor é 14.</p>
<p>Pense nos operadores como verbos: aritméticos são verbos de cálculo, de comparação são verbos de julgamento e lógicos são verbos de conexão. Dominar os três grupos é dominar a gramática básica de qualquer linguagem de programação, porque eles quase não mudam de uma linguagem para outra; mudam apenas símbolos e detalhes.</p>
<h2>Operadores aritméticos</h2>
<pre>+ adição         ->  5 + 3  = 8
- subtração      ->  5 - 3  = 2
* multiplicação  ->  5 * 3  = 15
/ divisão        ->  10 / 2 = 5
% módulo (resto) ->  10 % 3 = 1</pre>
<p>O operador módulo merece atenção especial de iniciantes: ele devolve o <strong>resto</strong> da divisão inteira. <code>10 % 3</code> é 1 porque 10 dividido por 3 cabe três vezes (9) e sobra 1.</p>
<pre># Python real: aritmética e módulo
a = 10
b = 3
print(a + b)   # 13
print(a - b)   # 7
print(a * b)   # 30
print(a / b)   # 3.333... (divisão real em Python 3)
print(a // b)  # 3 (divisão inteira, descarta a fração)
print(a % b)   # 1 (resto)
print(a ** 2)  # 100 (potência)</pre>
<h2>Operadores de comparação</h2>
<pre>==  igual a         !=  diferente de
&gt;   maior que       &lt;   menor que
&gt;=  maior ou igual  &lt;=  menor ou igual</pre>
<p>Comparação produz um <strong>booleano</strong>: verdadeiro ou falso. É a matéria-prima das decisões. Duas armadilhas merecem destaque.</p>
<pre># Python real: comparações e cadeias de comparação
idade = 20
print(idade == 18)      # False
print(idade != 18)      # True
print(idade &gt;= 18)      # True
print(18 &lt;= idade &lt; 65)  # True: comparação encadeada, muito legível
print(not (idade &lt; 18)) # True</pre>
<h2>Operadores lógicos: E, OU e NÃO</h2>
<ul>
<li><code>&amp;&amp;</code> (E, em Python: <code>and</code>): verdadeiro apenas se <strong>ambos</strong> os lados forem verdadeiros. Uso típico: validar duas condições simultâneas, como "idade maior ou igual a 18 <strong>e</strong> tem documento".</li>
<li><code>||</code> (OU, em Python: <code>or</code>): verdadeiro se <strong>pelo menos um</strong> dos lados for verdadeiro. Uso típico: alternativa, como "é sábado <strong>ou</strong> é domingo".</li>
<li><code>!</code> (NÃO, em Python: <code>not</code>): inverte o valor. Se algo era verdadeiro, vira falso, e vice-versa.</li>
</ul>
<p>Há um detalhe de performance e correção chamado <strong>curto-circuito</strong>: no E, se o primeiro lado já é falso, o segundo nem é avaliado; no OU, se o primeiro já é verdadeiro, o segundo é ignorado. Isso permite escrever proteções elegantes como "a lista tem elementos <strong>e</strong> o primeiro elemento é positivo", sem risco de acessar o primeiro elemento de uma lista vazia.</p>
<pre>// JavaScript real: lógica com curto-circuito
const idade = 20;
const temDocumento = true;
const podeEntrar = idade &gt;= 18 &amp;&amp; temDocumento;   // true
const fimDeSemana = (dia === "sabado") || (dia === "domingo");
const bloqueado = !podeEntrar;                        // inverte
// curto-circuito: se lista.length for 0, o resto nem executa
const lista = [];
const seguro = lista.length &gt; 0 &amp;&amp; lista[0] &gt; 0; // false, sem erro</pre>
<h2>Precedência: quem vem primeiro na fila</h2>
<p>Quando uma expressão mistura operadores, a linguagem usa uma ordem fixa chamada precedência, análoga à da matemática escolar: parênteses primeiro, depois multiplicação e divisão, depois soma e subtração, depois comparações, e por último os operadores lógicos. Sem parênteses, <code>2 + 3 * 4</code> vale 14, não 20, porque a multiplicação "ganha" da soma.</p>
<pre>resultado = 2 + 3 * 4        // 14: * antes de +
resultado = (2 + 3) * 4      // 20: parênteses forçam outra ordem
# Em Python: resultado = 2 + 3 * 4 também vale 14</pre>
<p>A regra prática de profissionais: quando uma expressão cresce, use parênteses para explicitar a intenção, mesmo que não sejam obrigatórios. Parênteses custam segundos de leitura; sua ausência pode custar horas de depuração. A precedência existe para linguagens, não para leitores apressados.</p>
<div class="tip">💡 Truque de leitura: sublinhe mentalmente o operador principal de cada expressão (o que separa as duas metades maiores). Se você consegue dizer "o valor principal desta linha é a comparação entre X e Y", você entendeu a linha. Se não consegue, ela precisa de parênteses ou de ser dividida.</div>
<div class="tip">⚠ Cuidado com divisão inteira: em Java, C e C# (e em Python com //), <code>7 / 2</code> entre inteiros resulta em <code>3</code>, não <code>3.5</code>, porque a fração é descartada. Se um dos lados for decimal (7.0 / 2), o resultado vira real. Muitos cálculos de média "erram para baixo" exatamente por isso.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Sem executar, preveja o valor de: <code>2 + 3 * 4</code>, <code>(2 + 3) * 4</code>, <code>17 % 5</code>, <code>10 / 4</code> em inteiros e em reais, e <code>nao (5 &gt; 3 e 2 &lt; 1)</code>. Depois rode em Python ou JavaScript e confira cada previsão.</li>
<li>Escreva uma expressão booleana que seja verdadeira quando um aluno está aprovado: nota maior ou igual a 7 <strong>e</strong> frequência maior ou igual a 75%. Depois escreva outra para "menor de idade <strong>ou</strong> sem documento".</li>
<li>Calcule o troco de uma compra usando apenas <code>/</code> e <code>%</code>: com R$ 100,00 e item de R$ 37,50 repetido três vezes, quantas notas de R$ 50,00 o caixa consegue devolver no troco e quanto sobra de resto?</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Expressões combinam valores e operadores para produzir um novo valor.</li>
<li>Aritméticos calculam; o módulo devolve o resto e detecta paridade.</li>
<li>Comparações produzem booleanos; <code>=</code> atribui, <code>==</code> compara.</li>
<li>Lógicos E e OU têm curto-circuito, que protege acessos perigosos.</li>
<li>Precedência segue parênteses, multiplicação/divisão, soma/subtração; use parênteses para clareza.</li>
<li>Divisão entre inteiros trunca a fração em várias linguagens.</li>
</ul>`,
'log-4': `<p><strong>Nesta aula, você vai aprender...</strong> a estrutura condicional <code>if/else</code>, as cadeias <code>else if</code> para múltiplas faixas, o operador ternário e o <code>switch/case</code>. Isso importa porque um programa sem decisões é só uma calculadora de sequência fixa; a inteligência computacional está justamente em responder de maneiras diferentes a situações diferentes. Todo "se o usuário clicar", "se o saldo for suficiente" e "se a nota bastar" nasce desta aula.</p>
<h2>Programas decidem: o fim da linha reta</h2>
<p>Até aqui, nossos programas executavam as linhas em ordem, de cima para baixo, sempre iguais. Programas reais são <strong>ramificações</strong>: diante de uma condição verdadeira, seguem um caminho; diante de falsa, seguem outro. A condição é sempre uma expressão booleana, e o <code>if</code> (se) é a porta que escolhe o caminho.</p>
<p>A analogia é a de uma estrada com uma placa: "se o semáforo estiver verde, siga; senão, pare". O motorista (o programa) não precisa de criatividade; precisa de ler a placa corretamente todas as vezes.</p>
<pre>se (nota &gt;= 7) {
    mostrar("Aprovado!")
} senao {
    mostrar("Reprovado. Estude mais!")
}
// Pseudocódigo: dois caminhos possíveis, um para cada valor da condição</pre>
<pre># Python real: if/else com indentação
nota = 8.5
if nota &gt;= 7:
    print("Aprovado!")          # executa se a condição for verdadeira
else:
    print("Reprovado. Estude mais!")  # executa se for falsa
print("Fim do programa")        # executa sempre, nos dois casos</pre>
<h2>Caminhos múltiplos: else if em cascata</h2>
<p>Com frequência há mais de dois destinos: excelente, bom, recuperação, reprovado. A cascata <code>else if</code> testa condições em ordem e executa <strong>apenas o primeiro</strong> bloco cuja condição seja verdadeira.</p>
<pre>se (media &gt;= 9) {
    mostrar("Excelente")
} senao se (media &gt;= 7) {
    mostrar("Bom")
} senao se (media &gt;= 5) {
    mostrar("Recuperação")
} senao {
    mostrar("Reprovado")
}</pre>
<pre># Python real: classificação por faixas, do maior para o menor
media = 8.2
if media &gt;= 9:
    print("Excelente")
elif media &gt;= 7:
    print("Bom")
elif media &gt;= 5:
    print("Recuperação")
else:
    print("Reprovado")</pre>
<p>Note a sutileza da cascata: quem tem média 9,5 satisfaz todas as condições, mas só o primeiro bloco executa, porque o <code>if</code> já consumiu o caso. Se você inverter a ordem ("se média &gt;= 5: recuperação" antes de "se média &gt;= 9: excelente"), o excelente nunca aparece. Ordem em cascata é semântica, não estilo.</p>
<h2>O operador ternário: if/else em uma linha</h2>
<p>Quando os dois caminhos apenas escolhem um valor, podemos escrever a decisão em uma única expressão com o operador ternário: <code>condição ? valor_se_verdadeiro : valor_se_falso</code>. Ele é ideal para atribuições curtas e péssimo para lógica longa; ternário gigante é código ilegível disfarçado de concisão.</p>
<pre>status = (idade &gt;= 18) ? "adulto" : "menor"
// JavaScript real:
const status = idade &gt;= 18 ? "adulto" : "menor";
// Python real (ternário invertido na sintaxe):
status_py = "adulto" if idade &gt;= 18 else "menor"
preco_final = preco * 0.9 if cupom else preco</pre>
<h2>Switch/case: quando a comparação é com valores fixos</h2>
<p>Se um <code>else if</code> em cascata compara a mesma variável com muitos valores fixos ("segunda", "terça", "quarta"...), o <code>switch/case</code> expressa isso com mais clareza. Cada <code>case</code> é um valor possível; a execução salta direto para o caso correspondente. O <code>default</code> (padrão) é o destino de qualquer valor não previsto.</p>
<pre>escolha (dia) {
    caso "segunda": mostrar("Início de semana")
    caso "sexta":   mostrar("Sextou!")
    padrao:         mostrar("Dia normal")
}
// JavaScript real: sem break, a execução "vaza" para o próximo caso
const dia = "sexta";
switch (dia) {
    case "segunda": console.log("Início de semana"); break;
    case "sexta":   console.log("Sextou!"); break;
    default:        console.log("Dia normal");
}</pre>
<p>O <code>break</code> encerra o <code>switch</code> após o caso executado. Esquecê-lo é um dos bugs clássicos de quem começa: o programa imprime "Sextou!" e também o <code>default</code>, como se o dia fosse sexta e dia normal ao mesmo tempo.</p>
<h2>Condições aninhadas e leitura responsável</h2>
<p>É possível colocar um <code>if</code> dentro de outro, mas aninhamento profundo vira a famosa "pirâmide da perdição", em que cada nível empurra o código para a direita e esconde o caminho feliz.</p>
<div class="tip">💡 Regra de ouro: todo <code>if</code> deve ter um caminho claro para o "caso contrário". Mesmo quando o <code>else</code> parece desnecessário, pergunte-se: o que acontece se a condição for falsa? Se a resposta for "nada, e está certo", deixe isso explícito com um comentário ou um <code>else</code> curto. Condições sem destino escondem bugs.</div>
<div class="tip">⚠ Cuidado com o <code>if</code> fantasma: em JavaScript e em várias linguagens, <code>if (x = 5)</code> atribui em vez de comparar e sempre resulta em verdadeiro para valores não zero. Se um ramo "nunca deveria executar" está executando sempre, procure um <code>=</code> solitário onde deveria haver <code>==</code>.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva a classificação de um triângulo: se os três lados forem iguais, "equilátero"; se dois iguais, "isósceles"; se todos diferentes, "escaleno". Use <code>if/elif/else</code> e teste os três casos, incluindo um triângulo impossível (1, 2, 10) e decida o que fazer com ele.</li>
<li>Converta o menu de uma lanchonete (1 = pastel, 2 = coxinha, 3 = suco, qualquer outro = opção inválida) de <code>else if</code> para <code>switch</code> em JavaScript, sem esquecer nenhum <code>break</code>. Depois remova um <code>break</code> de propósito, observe o efeito e restaure.</li>
<li>Reescreva três atribuições condicionais longas usando ternário apenas onde o resultado for um valor simples; nas outras, mantenha o <code>if/else</code> completo e justifique a escolha em um comentário.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>if/else</code> bifurca a execução conforme uma condição booleana.</li>
<li>Cascatas <code>else if</code> testam faixas em ordem; a ordem define o resultado.</li>
<li>Ternário serve para escolhas simples de valor; lógica longa pede <code>if</code> completo.</li>
<li><code>switch/case</code> limpa comparações repetidas com valores fixos, e <code>break</code> é obrigatório.</li>
<li>Todo <code>if</code> precisa de um destino claro para o caso contrário.</li>
<li>Aninhamento profundo deve virar condição composta ou função nomeada.</li>
</ul>`,
'log-5': `<p><strong>Nesta aula, você vai aprender...</strong> os três laços de repetição clássicos (<code>while</code>, <code>for</code> e <code>do-while</code>), quando escolher cada um e como evitar os dois erros fatais: o loop infinito e o loop que nunca executa. Isso importa porque repetição é o trabalho braçal da programação: contar, somar, procurar, desenhar e processar arquivos são todos loops. Quem não domina repetição escreve o mesmo código cem vezes e ainda assim erra na centésima primeira.</p>
<h2>Repetir sem repetir trabalho</h2>
<p>Se o programa precisasse exibir os números de 0 a 9, você poderia escrever dez linhas de <code>mostrar</code>. Para exibir de 0 a 9.999, seriam dez mil linhas.</p>
<p>A analogia é a de um relógio ou de uma esteira: enquanto houver pacotes na esteira, você embala um pacote, a esteira anda um passo e a condição é testada de novo. Se a esteira não andar, você embala o mesmo pacote para sempre; se a condição já nasce falsa, nenhum pacote é embalado. Esses dois cenários são exatamente os dois erros fatais do fim desta aula.</p>
<h2>While: repita enquanto a condição for verdadeira</h2>
<p>O <code>while</code> (enquanto) testa a condição <strong>antes</strong> de cada volta. Se ela nascer falsa, o bloco não executa nenhuma vez. É o laço certo quando não sabemos quantas voltas serão necessárias, apenas a condição de continuar.</p>
<pre>contador = 0
enquanto (contador &lt; 5) {
    mostrar("Passo " + contador)
    contador = contador + 1   // o passo que aproxima a parada
}
// Saída: Passo 0, Passo 1, Passo 2, Passo 3, Passo 4</pre>
<pre># Python real: while com contador explícito
contador = 0
while contador &lt; 5:
    print("Passo", contador)
    contador += 1        # equivalente a contador = contador + 1
print("Loop terminou com contador =", contador)  # 5</pre>
<h2>For: quando você sabe quantas vezes repetir</h2>
<p>O <code>for</code> (para) reúne em uma única linha os três ingredientes: inicialização, condição e passo. Ele é o laço certo para contagens conhecidas: percorrer dez itens, somar cem números, desenhar cinco linhas.</p>
<pre>para (i = 0; i &lt; 10; i++) {
    mostrar(i)   // 0 1 2 3 4 5 6 7 8 9
}
// i começa em 0; enquanto i &lt; 10, executa; i++ anda um passo por volta.</pre>
<pre># Python real: range gera a sequência, o for percorre
for i in range(5):            # 0, 1, 2, 3, 4 (o fim é exclusivo)
    print(i)
for i in range(0, 10, 2):     # 0, 2, 4, 6, 8 (passo de 2)
    print(i, end=" ")
print()
soma = sum(range(1, 101))     # atalho: soma de 1 a 100 = 5050
print("Soma de 1 a 100:", soma)</pre>
<pre>// JavaScript real: for clássico e for-of sobre coleções
for (let i = 0; i &lt; 5; i++) {
    console.log(i);           // 0 1 2 3 4
}
const frutas = ["maçã", "banana", "uva"];
for (const fruta of frutas) {
    console.log(fruta);       // percorre os valores, sem índices manuais
}</pre>
<h2>Do-while: execute pelo menos uma vez</h2>
<p>O <code>do-while</code> (faça enquanto) testa a condição <strong>no fim</strong> de cada volta. Consequência: o bloco executa ao menos uma vez, mesmo que a condição já nasça falsa. É o formato dos menus clássicos: mostre o menu, leia a opção, e só saia quando o usuário escolher sair.</p>
<pre>fazer {
    mostrar("Menu principal: 1-Jogar 2-Sair")
    ler opcao
} enquanto (opcao != 0)</pre>
<h2>Erros fatais (e como reconhecê-los)</h2>
<ul>
<li><strong>Loop infinito:</strong> esquecer de incrementar o contador, ou escrever uma condição que nunca fica falsa. <code>while (true)</code> sem um <code>break</code> interno trava o programa para sempre: a janela congela, o terminal parece morto. Sintoma clássico: o programa "não responde" sem mensagem de erro.</li>
<li><strong>Loop invertido (que nunca executa):</strong> <code>for (i = 0; i &gt; 5; i++)</code> começa com 0, testa 0 &gt; 5 (falso) e termina sem executar uma única vez. O programa termina "bem", mas silenciosamente não fez nada.</li>
<li><strong>Problema do um a menos / um a mais (off-by-one):</strong> usar <code>&lt;=</code> quando deveria ser <code>&lt;</code> (ou o contrário) executa uma volta a mais ou a menos. Em listas com índices começando em 0, o limite correto é <code>i &lt; tamanho</code>, porque o último índice é tamanho - 1.</li>
<li><strong>Progresso errado:</strong> incrementar na direção contrária à condição (<code>i--</code> com condição <code>i &lt; 10</code> a partir de 0) afasta a parada em vez de aproximá-la.</li>
</ul>
<p>A defesa universal é o teste mental de três perguntas antes de rodar: a condição nasce verdadeira ou falsa? O corpo aproxima a parada a cada volta? Quantas voltas acontecerão para um caso pequeno que eu possa contar nos dedos? Se você sabe responder às três, o loop está sob controle.</p>
<div class="tip">💡 Desafio mental: quantas vezes o loop <code>for (i = 0; i &lt; 5; i++)</code> executa? Resposta: 5 vezes, com i valendo 0, 1, 2, 3 e 4. A sexta avaliação da condição (i = 5) é falsa e encerra o loop sem executar o corpo.</div>
<div class="tip">⚠ Cuidado: todo <code>while</code> precisa de um caminho garantido para ficar falso. Se o passo que aproxima a parada depende de entrada do usuário, preveja um limite máximo de tentativas; um usuário que nunca digita o valor certo não pode travar o programa para sempre.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um <code>for</code> que exiba a tabuada do 7 de 1 a 10 e um <code>while</code> que some todos os números de 1 a 100 sem usar atalho. Confira a soma com o valor conhecido: 5050.</li>
<li>Implemente um menu com <code>while True</code> + <code>break</code> (ou <code>do-while</code> em JavaScript) que só termina quando o usuário digita 0, mas limite a três tentativas inválidas. Teste digitando valores estranhos de propósito.</li>
<li>Encontre e corrija o bug em cada trecho: (a) <code>contador = 0; while (contador &lt; 5) { mostrar(contador) }</code> sem incremento; (b) <code>for (i = 0; i &gt; 5; i++)</code>; (c) um loop que deveria varrer um vetor de 4 posições mas usa <code>i &lt;= 4</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Loops descrevem uma vez o bloco que deve repetir e a regra de parada.</li>
<li><code>while</code> testa antes e pode não executar nenhuma vez; é para quando o número de voltas é desconhecido.</li>
<li><code>for</code> concentra inicialização, condição e passo; é para contagens conhecidas.</li>
<li><code>do-while</code> testa no fim e executa ao menos uma vez; formato clássico de menus.</li>
<li>Loop infinito nasce de passo esquecido ou direção errada; loop invertido, de condição já falsa no início.</li>
<li>Erros de um a mais ou um a menos nascem de <code>&lt;</code> versus <code>&lt;=</code>; teste mental com caso pequeno sempre.</li>
</ul>`,
'log-6': `<p><strong>Nesta aula, você vai aprender...</strong> vetores e arrays: como guardar vários valores numa sequência acessada por índice, operar sobre eles, percorrê-los com loops e organizá-los em matrizes. Isso importa porque quase nenhum dado real cabe numa variável só: notas de uma turma, itens de um carrinho e pixels de uma foto são coleções. O array é a coleção mais fundamental de todas, e todas as outras estruturas de dados da ciência da computação nascem conversando com ele.</p>
<h2>Uma variável só não basta: a ideia do array</h2>
<p>Um array (vetor) guarda <strong>vários valores</strong> do mesmo tipo numa sequência contígua, acessados por <strong>índice</strong>. Em vez de criar <code>nota1</code>, <code>nota2</code>, <code>nota3</code> e <code>nota4</code> (e descobrir que amanhã são 40 notas), criamos um único nome, <code>notas</code>, e endereçamos cada posição pelo número.</p>
<p>A analogia das caixas numeradas de um armário de correio ajuda: cada compartimento tem um número fixo na porta e guarda uma carta. Você não precisa saber onde o armário fica na parede (o endereço de memória); basta o número do compartimento.</p>
<pre>notas = [8.5, 7.0, 9.2, 6.8]
// índices:  0    1    2    3
notas[0]            // acessa o primeiro -> 8.5
notas[2] = 9.5      // altera a posição 2
tamanho = notas.comprimento()   // 4</pre>
<pre># Python real: listas são arrays dinâmicos e flexíveis
notas = [8.5, 7.0, 9.2, 6.8]
print(notas[0])       # 8.5
print(notas[-1])      # 6.8 (Python: índice negativo conta do fim)
print(len(notas))     # 4
notas.append(10.0)    # insere no fim: [8.5, 7.0, 9.2, 6.8, 10.0]
notas[1] = 7.5        # altera a posição 1
print(sum(notas))     # soma de todas as notas</pre>
<pre>// JavaScript real: arrays com métodos de coleção
const notas = [8.5, 7.0, 9.2, 6.8];
console.log(notas[0]);        // 8.5
console.log(notas.length);    // 4
notas.push(10);               // adiciona no fim
notas[1] = 7.5;               // altera
const soma = notas.reduce((acc, n) =&gt; acc + n, 0);
console.log("Média:", soma / notas.length);</pre>
<h2>Operações fundamentais</h2>
<ul>
<li><strong>Acessar:</strong> <code>notas[2]</code> lê o valor da posição 2 em tempo constante, porque o endereço é calculado diretamente (base + índice vezes tamanho do elemento). Não é preciso procurar.</li>
<li><strong>Alterar:</strong> <code>notas[2] = 9.5</code> sobrescreve a posição indicada, também em tempo constante.</li>
<li><strong>Inserir no fim:</strong> barato em listas dinâmicas; o vetor cresce e, quando a capacidade acaba, uma nova área maior é alocada e os valores são copiados.</li>
<li><strong>Inserir ou remover no meio:</strong> caro, porque todos os elementos seguintes precisam deslizar uma posição. É o preço da contiguidade.</li>
<li><strong>Saber o tamanho:</strong> compareça sempre com o comprimento atual, nunca com um número mágico digitado; quem digita "4" no lugar do tamanho quebra no dia em que o vetor ganhar um quinto elemento.</li>
</ul>
<div class="tip">⚠ O erro mais comum com arrays é o índice fora dos limites: acessar <code>notas[4]</code> num vetor de quatro posições (índices 0 a 3). Em Python e JavaScript isso devolve ausência de valor ou erro dependendo da linguagem; em C, lê lixo de memória. A regra de ouro é o limite ser <code>i &lt; tamanho</code>, nunca <code>i &lt;= tamanho</code>.</div>
<h2>Percorrendo o vetor com loop</h2>
<p>Guardar valores é metade do trabalho; a outra metade é visitá-los. O padrão universal combina um contador, o limite do tamanho e o corpo que processa cada elemento. Com o loop, operações como somar, contar maiores que a média e encontrar o máximo viram poucas linhas que funcionam para qualquer tamanho.</p>
<pre>para (i = 0; i &lt; notas.comprimento(); i++) {
    mostrar("Nota " + i + ": " + notas[i])
}
// Python equivalente e mais idiomático:
for i, nota in enumerate(notas):
    print("Nota", i, ":", nota)</pre>
<pre># Python real: somar, contar e achar o máximo percorrendo
notas = [8.5, 7.0, 9.2, 6.8, 10.0]
soma = 0
acima_da_media = 0
for nota in notas:
    soma += nota
    if nota &gt;= 7.0:
        acima_da_media += 1
print("Média:", soma / len(notas))
print("Aprovados (nota &gt;= 7):", acima_da_media)
print("Maior nota:", max(notas), "| Menor nota:", min(notas))</pre>
<h2>Matrizes: arrays dentro de arrays</h2>
<p>Uma matriz é um array de arrays: linhas que contêm colunas. Pense numa planilha ou num tabuleiro: para chegar a uma casa, você diz a linha e a coluna. O acesso usa dois colchetes, e a ordem é sempre linha primeiro, coluna depois.</p>
<pre>matriz = [[1,2,3], [4,5,6], [7,8,9]]
matriz[1][2]  // linha 1, coluna 2 -&gt; 6
// linha 0: 1 2 3 | linha 1: 4 5 6 | linha 2: 7 8 9</pre>
<p>Matrizes aparecem em planilhas, imagens (cada pixel é uma posição linha/coluna/cor), tabuleiros de jogos e representações matemáticas. O custo cresce rápido: uma matriz de 1000 por 1000 posições tem um milhão de células, então o algoritmo que a percorre precisa ser eficiente desde o primeiro desenho.</p>
<h2>Arrays fixos e listas dinâmicas</h2>
<p>Em linguagens como C e Java, um array clássico tem tamanho fixo definido na criação: nasceu com quatro posições, morreu com quatro.</p>
<div class="tip">💡 Em linguagens modernas existem estruturas dinâmicas (List, Vector) que crescem sozinhas, mas entender o array fixo, com seus índices começando em 0 e seu limite estrito, é a base para tudo: listas, pilhas, filas e até bancos de dados são construídos sobre essas ideias.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um vetor de temperaturas de uma semana e, percorrendo-o com loop, calcule a média, a máxima, a mínima e quantos dias ficaram acima de 30 graus. Faça primeiro com o loop manual e depois com atalhos da linguagem.</li>
<li>Monte uma matriz 3x3 de notas de três alunos em três provas. Some a linha de cada aluno para a média individual e some cada coluna para a média da prova. Cuidado: linha e coluna trocadas invertem o resultado.</li>
<li>Crie um vetor de nomes e implemente a busca linear: dado um nome, diga sua posição ou informe que não foi encontrado. Depois insira um nome no meio do vetor e explique, em um parágrafo, por que o custo dessa inserção é diferente de inserir no fim.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Array guarda vários valores numa sequência acessada por índice.</li>
<li>Índices começam em 0; o último índice válido é tamanho menos 1.</li>
<li>Acesso e alteração por índice são diretos; inserir no meio exige deslocar elementos.</li>
<li>Percorrer com loop usa o tamanho real como limite, nunca um número mágico.</li>
<li>Matriz é array de arrays acessado por linha e coluna.</li>
<li>Listas dinâmicas crescem sozinhas; arrays fixos têm capacidade definida na criação.</li>
</ul>`,
'log-7': `<p><strong>Nesta aula, você vai aprender...</strong> funções: blocos de código com nome que recebem entradas, executam uma tarefa e devolvem um resultado. Você verá a anatomia completa (parâmetros, corpo, retorno), o conceito de escopo e o ideal das funções puras. Isso importa porque função é a unidade de pensamento da programação profissional: é ela que transforma um programa de mil linhas repetidas num sistema de peças pequenas, testáveis e reutilizáveis. Todo programador experiente pensa em funções antes de pensar em linhas.</p>
<h2>O problema que as funções resolvem: repetição</h2>
<p>Suponha que seu programa precise calcular a média de notas em doze lugares diferentes. Sem função, você copia e cola a fórmula doze vezes.</p>
<p>A analogia é a de uma receita de bolo numa padaria: quando a produção cresce, ninguém reescreve a receita a cada bolo; escreve-se a receita uma vez, dá-se um nome a ela e cada confeiteiro a executa quando chamado. Função é exatamente isso: uma receita nomeada, com ingredientes (parâmetros) e um resultado (retorno).</p>
<pre>funcao somar(a, b) {
    resultado = a + b
    retorne resultado
}

total = somar(15, 27)   // 42
mostrar(somar(10, 5))   // 15, sem guardar em variável</pre>
<pre># Python real: função com retorno e uso em vários lugares
def somar(a, b):
    return a + b            # devolve o resultado e encerra a função

def calcular_media(notas):
    return sum(notas) / len(notas)

total = somar(15, 27)
print(total)                       # 42
print(calcular_media([8, 7, 9]))   # 8.0</pre>
<h2>Anatomia de uma função</h2>
<ul>
<li><strong>Parâmetros:</strong> as entradas declaradas na definição (<code>a</code> e <code>b</code>). São variáveis locais que recebem os valores passados na chamada; nomes de parâmetros podem ser qualquer um, porque vivem apenas dentro da função.</li>
<li><strong>Argumentos:</strong> os valores concretos passados na chamada (<code>15</code> e <code>27</code>). Parâmetro é a vaga; argumento é quem estaciona nela.</li>
<li><strong>Corpo:</strong> o conjunto de instruções entre as chaves (ou a indentação em Python). É onde o trabalho acontece.</li>
<li><strong>Retorno:</strong> o valor que a função devolve com <code>return</code> (ou <code>retorne</code> no pseudocódigo). Sem retorno, a função apenas executa ações (mostrar na tela, gravar arquivo) e devolve "nada" — em Python, <code>None</code>; em JavaScript, <code>undefined</code>.</li>
<li><strong>Chamada:</strong> o momento em que o programa pausa o fluxo, executa o corpo e recebe o retorno. É como telefonar para a padaria: você espera a receita ser executada e o bolo voltar.</li>
</ul>
<p>Uma distinção que confunde iniciantes: <strong>mostrar não é retornar</strong>. Uma função que imprime o resultado na tela devolve "nada" ao programa chamador, que não pode reutilizar o valor impresso.</p>
<h2>Escopo: o que existe dentro e o que existe fora</h2>
<p>Variáveis criadas dentro de uma função só existem dentro dela. Isso se chama escopo: cada função tem uma fronteira, e o que nasce dentro não vaza para fora. A proteção existe por um motivo prático: se toda função pudesse ver e mexer em todas as variáveis do programa, nenhum trecho seria confiável.</p>
<pre>funcao teste() {
    segredo = 10    // local: nasce e morre aqui dentro
}
teste()
mostrar(segredo)   // ERRO: segredo não existe aqui fora</pre>
<pre>// JavaScript real: let/const dentro da função são locais
function teste() {
    const segredo = 10;
    console.log("Dentro:", segredo);
}
teste();
// console.log(segredo); // ReferenceError: segredo is not defined</pre>
<p>O escopo local também protege contra colisões: duas funções podem ter uma variável chamada <code>resultado</code> sem interferir uma na outra, porque são caixas separadas.</p>
<h2>Funções puras: o ideal a perseguir</h2>
<p>As melhores funções são <strong>puras</strong>: devolvem sempre o mesmo resultado para as mesmas entradas e não modificam nada de fora.</p>
<p>Pureza não é preciosismo acadêmico. Função pura é fácil de testar (basta comparar entrada e saída), fácil de reutilizar (não exige preparar o ambiente) e fácil de raciocinar (o que você vê na assinatura é tudo o que ela pode fazer). Algoritmos de ordenação, cálculos financeiros e regras de negócio ficam muito mais seguros quando escritos como funções puras pequenas.</p>
<pre># Python real: pura versus impura
def preco_com_desconto(preco, percentual):
    return preco * (1 - percentual / 100)   # pura: só depende das entradas

import random
def preco_aleatorio(preco):
    return preco * random.uniform(0.9, 1.1) # impura: depende do acaso externo

print(preco_com_desconto(100, 10))  # 90.0, sempre
print(preco_aleatorio(100))         # valor diferente a cada chamada</pre>
<div class="tip">💡 Regra dos programadores: se você copiar e colar código duas vezes, extraia para uma função. Na terceira vez, será tarde demais para lembrar onde estavam as três cópias quando a regra mudar.</div>
<h2>Funções que chamam funções</h2>
<p>O verdadeiro poder aparece na composição: uma função maior monta peças menores, cada uma com nome que explica sua intenção.</p>
<div class="tip">⚠ Cuidado: função que faz muitas coisas vira um programa dentro do programa. Se você não consegue descrever a função numa frase curta ("calcula a média descartando a menor nota"), ela provavelmente precisa ser dividida em funções menores, cada uma testável e nomeável separadamente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva uma função pura <code>ehPrimo(n)</code> que devolve verdadeiro apenas se n for primo, testando divisores de 2 até n - 1. Teste com 2, 3, 4, 17 e 1 e explique por que 1 não é primo.</li>
<li>Refatore um trecho imaginário que calcula e imprime a área de um retângulo em três lugares diferentes: crie uma função que apenas <strong>devolve</strong> a área e deixe a impressão para quem chama. Compare a facilidade de testar os dois estilos.</li>
<li>Escreva uma função que recebe uma lista de preços e uma taxa, e devolve uma nova lista com os preços já com a taxa aplicada, sem modificar a lista original. Por que devolver uma lista nova é mais seguro do que alterar a original?</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Função é bloco nomeado e reutilizável: recebe parâmetros, executa o corpo e devolve um retorno.</li>
<li>Imprimir um resultado não é o mesmo que retorná-lo ao chamador.</li>
<li>Escopo: variáveis locais vivem só dentro da função; globais pedem cautela.</li>
<li>Funções puras dependem apenas das entradas e não alteram o exterior.</li>
<li>Composição de funções pequenas e bem nomeadas torna programas grandes legíveis.</li>
<li>Copiou código pela segunda vez? Extraia para uma função.</li>
</ul>`,
'log-8': `<p><strong>Nesta aula, você vai aprender...</strong> a introdução à Programação Orientada a Objetos (POO): a diferença entre classe e objeto, atributos e métodos, e os quatro pilares (encapsulamento, herança, polimorfismo e abstração). Isso importa porque praticamente todo software profissional moderno é organizado em objetos: telas, usuários, pedidos, contas bancárias e carros de um simulador são todos modelados assim. Dominar o vocabulário desta aula destrava Java, C#, Python orientado a objetos e metade do JavaScript profissional.</p>
<h2>Pensando como o mundo real</h2>
<p>Nas aulas anteriores, um programa era uma sequência de instruções sobre variáveis soltas.</p>
<p>A analogia é a do mundo físico: uma bicicleta tem peças (dados: tamanho do quadro, número de marchas) e comportamentos (métodos: pedalar, frear, trocar de marcha).</p>
<h2>Classe versus objeto: a planta e a construção</h2>
<ul>
<li><strong>Classe:</strong> a planta, o molde, a definição abstrata. Diz quais atributos todo objeto daquele tipo terá e quais métodos ele saberá executar. A classe <code>Carro</code> define marca, modelo e ano, e as ações acelerar e frear — mas não é, ela mesma, um carro.</li>
<li><strong>Objeto:</strong> a instância construída a partir da planta, um exemplo real e individual. O seu Corolla 2024 é um objeto da classe <code>Carro</code>; o Fusca do vizinho é outro objeto da mesma classe, com atributos diferentes e o mesmo conjunto de comportamentos.</li>
</ul>
<p>Essa separação é a ideia central da aula. A classe é escrita uma única vez; os objetos são criados quantos forem necessários, cada um com seus próprios valores.</p>
<pre>classe Carro {
    // dados (atributos): o que todo carro tem
    marca, modelo, ano

    // comportamento (métodos): o que todo carro faz
    funcao acelerar() {
        mostrar("Vrum! " + marca + " acelerando")
    }

    funcao frear() {
        mostrar("Freando...")
    }
}

meuCarro = novo Carro("Toyota", "Corolla", 2024)
meuCarro.acelerar()    // executa o método do objeto</pre>
<pre># Python real: classe, construtor e objetos independentes
class Carro:
    def __init__(self, marca, modelo, ano):
        self.marca = marca      # atributo do objeto
        self.modelo = modelo
        self.ano = ano

    def acelerar(self):         # método: ação do objeto
        print("Vrum!", self.marca, "acelerando")

meu_carro = Carro("Toyota", "Corolla", 2024)
carro_do_vizinho = Carro("Volkswagen", "Fusca", 1978)
meu_carro.acelerar()            # Toyota acelerando
print(carro_do_vizinho.ano)     # 1978: cada objeto guarda seus valores</pre>
<h2>Atributos, métodos e o construtor</h2>
<p><strong>Atributos</strong> são os dados de cada objeto; <strong>métodos</strong> são as funções associadas a ele (a palavra self em Python e this em JavaScript apontam para o próprio objeto dentro do método).</p>
<p>Observe que dois objetos da mesma classe compartilham os métodos, mas nunca os atributos: mudar o ano do seu carro não muda o do vizinho.</p>
<h2>Os quatro pilares da POO</h2>
<ol>
<li><strong>Encapsulamento:</strong> esconder os detalhes internos e expor apenas o necessário. O saldo de uma conta fica guardado dentro do objeto; o mundo exterior só acessa depositar, sacar e consultar. Assim, nenhuma regra de negócio pode ser burlada por um código esquecido que mexe direto no saldo.</li>
<li><strong>Herança:</strong> uma classe pode nascer a partir de outra, herdando seus atributos e métodos e acrescentando os seus. Um <code>CarroEletrico</code> é um <code>Veiculo</code>: herda rodas e freios e acrescenta bateria e autonomia. Herança modela a relação "é um tipo de".</li>
<li><strong>Polimorfismo:</strong> métodos diferentes com o mesmo nome, escolhidos conforme o objeto.</li>
<li><strong>Abstração:</strong> modelar apenas o essencial do problema, ignorando detalhes irrelevantes para o objetivo atual. Um sistema de locadora precisa de marca, modelo, ano e disponibilidade do carro, não da composição química da tinta.</li>
</ol>
<pre># Python real: herança e polimorfismo em poucas linhas
class Veiculo:
    def buzinar(self):
        print("Bip! bip!")

class Carro(Veiculo):
    def buzinar(self):            # mesmo nome, comportamento próprio
        print("Biiiiiip!")

class Moto(Veiculo):
    def buzinar(self):
        print("Pééé!")            # a moto buzinha diferente do carro

for v in [Carro(), Moto()]:
    v.buzinar()                   # polimorfismo: uma chamada, dois sons</pre>
<h2>Quando POO ajuda — e quando exagera</h2>
<p>POO brilha quando o problema tem entidades com estado e comportamento (um sistema de vendas, um jogo, uma folha de pagamento).</p>
<div class="tip">💡 Se você dominar esta lição, as linguagens Java, C# e JavaScript ficarão muito mais fáceis. Ao estudar cada uma depois, pergunte apenas: "como esta linguagem escreve classe, construtor e herança?" — o conceito você já tem.</div>
<div class="tip">⚠ Armadilha clássica: copiar os dados de um objeto para variáveis soltas "porque é mais rápido de escrever". Se você se pegar criando <code>carroMarca</code>, <code>carroModelo</code>, <code>carroAno</code> e <code>carroVelocidade</code> soltos pelo programa, pare: o problema está pedindo um objeto, e ignorar isso hoje vira um labirinto amanhã.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Modele a classe <code>ContaBancaria</code> com titular e saldo privados na prática (atributos), métodos de depositar, sacar e consultar saldo, e o construtor recebendo titular e saldo inicial. Teste depositando, sacando um valor maior que o saldo (o saque deve ser recusado) e consultando.</li>
<li>Crie a classe <code>Aluno</code> (nome, matrícula, notas) com método que devolve a média e método que informa aprovado ou reprovado. Faça dois objetos, um aprovado e um reprovado, e mostre que alterar as notas de um não afeta o outro.</li>
<li>Modele <code>Veiculo</code>, <code>Carro</code> e <code>Moto</code> com herança e o método <code>buzinar()</code> sobrescrito em cada um. Escreva o código chamador sem nenhum <code>if</code> sobre o tipo do veículo, apenas chamando <code>buzinar()</code> numa lista mista.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>POO organiza dados e comportamento juntos, em objetos espelhados nas entidades do problema.</li>
<li>Classe é o molde; objeto é a instância real, com atributos próprios.</li>
<li>Construtor inicializa cada objeto; métodos são suas ações.</li>
<li>Encapsulamento protege o interior; herança modela "é um tipo de"; polimorfismo unifica chamadas; abstração guarda apenas o essencial.</li>
<li>POO vence em domínios ricos em entidades; cálculos puros nem sempre pedem objetos.</li>
</ul>`,
'log-9': `<p><strong>Nesta aula, você vai aprender...</strong> recursão e backtracking: a técnica em que uma função chama a si mesma sobre um problema menor, a pilha de chamadas que sustenta isso por baixo e o padrão de tentativa-e-erro-sistemático que resolve labirintos, quebra-cabeças e permutações. Isso importa porque recursão é a linguagem natural de estruturas hierárquicas (pastas, árvores, expressões matemáticas) e o backtracking é o motor de jogos, compiladores e resolvedores de restrições. Quem entende recursão profunda nunca mais vê um problema "grande" como um bloco único: vê um problema pequeno chamando a si mesmo.</p>
<h2>Recursão: a função que se chama</h2>
<p>Uma função recursiva resolve um problema chamando a si mesma com um <strong>problema menor</strong>.</p>
<pre>Toda recursão tem 2 partes obrigatórias:
  1. CASO BASE: quando parar (senão = stack overflow)
  2. CASO RECURSIVO: chama a si mesma com problema MENOR

fatorial(5) = 5 * fatorial(4) = ... = 5*4*3*2*1 = 120
fibonacci(n) = fib(n-1) + fib(n-2), base: fib(0)=0, fib(1)=1</pre>
<pre># Python real: fatorial e fibonacci recursivos
def fatorial(n):
    if n &lt;= 1:            # caso base: parar aqui
        return 1
    return n * fatorial(n - 1)   # caso recursivo: problema menor

def fib(n):
    if n &lt; 2:             # bases: fib(0)=0, fib(1)=1
        return n
    return fib(n - 1) + fib(n - 2)

print(fatorial(5))   # 120
print(fib(10))       # 55</pre>
<h2>O call stack por trás: a pilha de chamadas</h2>
<p>Cada chamada de função empilha um <strong>frame</strong> na pilha de chamadas (call stack): parâmetros, variáveis locais e endereço de retorno.</p>
<p>O limite prático importa: em JavaScript, cerca de dez mil chamadas aninhadas provocam erro de estouro de pilha.</p>
<h2>Recursão × Iteração: quando cada uma vence</h2>
<ul>
<li><strong>Recursiva:</strong> elegante para estrutura hierárquica — árvores, pastas, backtracking, dividir-e-conquistar. O código espelha a definição matemática do problema, o que reduz erros.</li>
<li><strong>Iterativa:</strong> menos memória, sem limite de pilha, frequentemente mais rápida por não pagar o custo de empilhar frames. Ideal para varreduras planas e contagens.</li>
<li><strong>Regra de decisão:</strong> se a estrutura do problema é recursiva por natureza (uma árvore de pastas contém pastas que contêm pastas), a recursão é a linguagem natural. Se é uma sequência plana (uma lista de compras), itere.</li>
</ul>
<h2>Backtracking: tentativa e erro sistemática</h2>
<p>Backtracking é recursão orientada a busca.</p>
<ul>
<li><strong>N-Queens:</strong> posicione uma rainha por coluna, sem que nenhuma ameace outra; ao travar, recue uma coluna e tente outra linha.</li>
<li><strong>Sudoku:</strong> pegue a célula vazia, tente os dígitos de 1 a 9 válidos, recursione; se a grade completa, venceu; se travar, apague e tente o próximo dígito.</li>
<li><strong>Permutações e subconjuntos:</strong> escolha incluir ou não cada elemento, ou fixe um elemento e permute o resto.</li>
<li><strong>Labirinto:</strong> marque o caminho, explore uma direção, desfaça a marca ao bater na parede e tente a direção seguinte.</li>
</ul>
<pre># Pseudocódigo: o template universal de backtracking
function resolve(estado) {
  if (achou) { guarda(estado); return; }
  for (cada opção válida) {
    if (é segura) {
      aplica(opção);        // marca
      resolve(novoEstado);  // explora
      desfaz(opção);        // BACKTRACK: o coração do método
    }
  }
}</pre>
<pre># Python real: gerar todas as permutações com backtracking
def permutacoes(atual, restantes, resultado):
    if not restantes:                 # base: usamos todos os elementos
        resultado.append(list(atual))
        return
    for i in range(len(restantes)):
        atual.append(restantes[i])    # aplica: fixa o elemento i
        permutacoes(atual, restantes[:i] + restantes[i+1:], resultado)
        atual.pop()                   # desfaz: backtrack

res = []
permutacoes([], [1, 2, 3], res)
print(res)  # [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]</pre>
<h2>Memoização: lembrar para não recalcular</h2>
<p>Observe o fibonacci ingênuo acima: para calcular fib(5), ele calcula fib(4) e fib(3); para fib(4) e fib(3) recalcula os mesmos subproblemas dezenas de vezes.</p>
<pre>fib recursivo ingênuo: O(2^n) — recalcula tudo!
  fib(40) = 100+ milhões de chamadas
Com memo (cache de resultados): O(n)
  -&gt; o mesmo problema com e sem memo: abismo de 2^n para n
DP (programação dinâmica) = recursão + memo + ordem</pre>
<pre># Python real: fibonacci com memoização (dict como cache)
from functools import lru_cache

@lru_cache(maxsize=None)      # decorador de memoização embutido
def fib_memo(n):
    if n &lt; 2:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

print(fib_memo(40))   # 102334155, instantâneo (antes: milhões de chamadas)</pre>
<div class="tip">💡 Desafio da semana: resolva o problema das N-Queens (8x8) com backtracking e depois aplique memoização onde couber. Sinta a diferença entre "explorar cego" e "lembrar do que já funcionou" — esse contraste é a essência da programação dinâmica.</div>
<div class="tip">⚠ Cuidado: recursão sem caso base é um programa que chama a si mesmo para sempre até estourar a pilha. Antes de rodar qualquer função recursiva, responda em voz alta: quem é o caso base, e o problema encolhe a cada chamada? Se uma resposta faltar, não execute.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva <code>fatorial</code>, <code>potencia(base, expoente)</code> e <code>soma_vetor(vetor, indice)</code> recursivamente, identificando em comentário o caso base e o encolhimento do problema em cada um.</li>
<li>Implemente o fibonacci ingênuo e o memoizado, meça o tempo dos dois para fib(25) e fib(30) e anote a razão. Depois explique, em dois parágrafos, por que o segundo é exponencialmente mais rápido.</li>
<li>Escreva um resolvedor de labirinto com backtracking sobre uma grade com paredes, marcando o caminho com "*", e teste com um labirinto sem saída (o algoritmo deve terminar informando que não há solução, não travar).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Toda recursão exige caso base e problema menor a cada chamada.</li>
<li>A pilha de chamadas empilha um frame por chamada e tem limite prático de profundidade.</li>
<li>Recursão brilha em estruturas hierárquicas; iteração, em varreduras planas.</li>
<li>Backtracking é escolha, avanço e desfazer sistemático até achar a solução.</li>
<li>Memoização transforma custo exponencial em linear reutilizando subresultados.</li>
<li>Programação dinâmica combina recursão, memoização e ordem de cálculo.</li>
</ul>`,
'log-10': `<p><strong>Nesta aula, você vai aprender...</strong> os algoritmos clássicos de busca e ordenação: busca linear e binária, ordenação por inserção, merge sort, quick sort e heap sort, com suas complexidades, o conceito de estabilidade e uma tabela comparativa para decidir qual usar. Isso importa porque ordenar e buscar estão dentro de praticamente todo sistema real (uma lista de produtos, um ranking, um índice de banco de dados) e porque estas comparações são o laboratório perfeito para aprender a pensar em custo: o mesmo problema, quatro algoritmos, comportamentos radicalmente diferentes.</p>
<h2>Buscar: linear é simples, binária é rápida — com pré-condição</h2>
<p>A <strong>busca linear</strong> examina um elemento de cada vez até achar o alvo ou acabar a lista: funciona em qualquer lista, ordenada ou não, custando O(n).</p>
<pre>Linear: O(n) — funciona em qualquer lista
Binária: O(log n) — PRECISA estar ordenada
  divide ao meio a cada passo (1M itens: ~20 passos)
Condição de parada: esq &lt;= dir (senão perde elemento)
Overflow: use esq + (dir-esq)/2 (em linguagens sem bigint)</pre>
<p>Detalhe profissional: o ponto médio ingênuo <code>(esq + dir) / 2</code> pode estourar o limite de inteiros em linguagens como Java quando os índices são gigantes.</p>
<pre># Python real: busca binária iterativa (a lista precisa estar ordenada)
def busca_binaria(lista, alvo):
    esq, dir_ = 0, len(lista) - 1
    while esq &lt;= dir_:
        meio = esq + (dir_ - esq) // 2
        if lista[meio] == alvo:
            return meio
        elif lista[meio] &lt; alvo:
            esq = meio + 1      # descarta a metade esquerda
        else:
            dir_ = meio - 1     # descarta a metade direita
    return -1                   # não encontrado

dados = [1, 3, 5, 7, 9, 11, 13]
print(busca_binaria(dados, 7))   # 3 (em no máximo 3 comparações)</pre>
<h2>Ordenar por inserção: o simples que surpreende</h2>
<p>A ordenação por inserção (insertion sort) funciona como ordenar cartas na mão: pegue uma carta de cada vez e insira-a na posição certa entre as já ordenadas.</p>
<pre>INSERTION: O(n²) pior, O(n) melhor (quase ordenada!)
  -&gt; o melhor para listas pequenas (n&lt;20) e quase ordenadas
  -&gt; os engines reais usam insertion em blocos pequenos</pre>
<h2>Merge sort: dividir, ordenar, mesclar</h2>
<p>O merge sort aplica dividir-e-conquistar em estado puro: divide a lista ao meio recursivamente até pedaços de um elemento (já ordenados), depois mescla os pedaços vizinhos mantendo a ordem.</p>
<pre>MERGE SORT: O(n log n) GARANTIDO, estável, O(n) extra
  divide-conquista: divide, ordena, mescla
  -&gt; a base de ordenação externa (arquivos em disco)</pre>
<pre># Python real: merge sort completo e legível
def merge_sort(lista):
    if len(lista) &lt;= 1:
        return lista                       # base: já ordenado
    meio = len(lista) // 2
    esquerda = merge_sort(lista[:meio])    # divide e ordena a metade
    direita = merge_sort(lista[meio:])
    resultado = []
    i = j = 0
    while i &lt; len(esquerda) and j &lt; len(direita):
        if esquerda[i] &lt;= direita[j]:      # &lt;= preserva estabilidade
            resultado.append(esquerda[i]); i += 1
        else:
            resultado.append(direita[j]); j += 1
    return resultado + esquerda[i:] + direita[j:]

print(merge_sort([5, 2, 9, 1, 7]))  # [1, 2, 5, 7, 9]</pre>
<h2>Quick sort e heap sort: o prático e o garantido</h2>
<p>O <strong>quick sort</strong> escolhe um pivô, particiona a lista em menores e maiores que ele, e recursiona nas duas partes. Na média custa O(n log n) e usa pouquíssima memória extra, sendo o favorito prático das bibliotecas.</p>
<pre>QUICK SORT: O(n log n) médio, in-place, o PRÁTICO
  particiona em torno do pivô; recurse nas partes
  pior caso O(n²) com pivô infeliz -&gt; pivô aleatório/mediana
  -&gt; introsort: quick que vira heap sort no caso ruim

HEAP SORT: O(n log n) garantido, in-place, cache-poor</pre>
<h2>Estabilidade: o detalhe que decide em ordenações múltiplas</h2>
<p>Um algoritmo é <strong>estável</strong> quando elementos empatados (chaves iguais) mantêm a ordem relativa de entrada.</p>
<h2>Busca em grafos (prévia) e a tabela comparativa</h2>
<pre>BFS (fila): caminho mais curto não ponderado
DFS (pilha): explora fundo, ciclos, componentes
-&gt; detalhe no curso de Estrutura de Dados</pre>
<pre>Algoritmo   Melhor    Médio      Pior       Espaço  Estável
Insertion   O(n)      O(n²)      O(n²)      O(1)    sim
Merge       O(n log n) O(n log n) O(n log n) O(n)   sim
Quick       O(n log n) O(n log n) O(n²)      O(log n) não
Heap        O(n log n) O(n log n) O(n log n) O(1)   não
Counting    O(n+k)    O(n+k)     O(n+k)     O(k)    sim</pre>
<p>A linha do counting sort merece um aparte: ele não compara elementos, conta frequências, e por isso escapa do limite inferior de O(n log n) que vale apenas para ordenações por comparação.</p>
<div class="tip">💡 Implemente merge sort e quick sort do zero <strong>e</strong> use o sort nativo da sua linguagem. Compare com benchmark em 100 mil elementos aleatórios versus quase ordenados: a teoria vira instinto quando você mede.</div>
<div class="tip">⚠ Cuidado: busca binária sobre lista não ordenada não "falha com erro"; ela devolve -1 ou uma posição errada silenciosamente. A pré-condição (ordenada) é parte do contrato, e violá-la é bug do chamador, não do algoritmo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente a busca binária e a linear, e meça o tempo das duas para encontrar o último elemento em listas de 10 mil e 1 milhão de itens ordenados. Explique em uma frase por que a diferença cresce com n.</li>
<li>Implemente insertion sort e merge sort do zero. Rode os dois sobre (a) lista aleatória, (b) lista já ordenada e (c) lista ordenada ao contrário, com 5 mil elementos, e monte a tabela de tempos observados comparada à teoria.</li>
<li>Ordene uma lista de registros (nome, nota) primeiro por nota e depois por nome, usando um algoritmo estável, e verifique que dentro de cada nome as notas continuam em ordem. Repita com um algoritmo instável e observe a diferença.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Busca linear custa O(n) em qualquer lista; binária custa O(log n) apenas em lista ordenada.</li>
<li>Insertion sort é O(n) no melhor caso e vence em listas pequenas ou quase ordenadas.</li>
<li>Merge sort garante O(n log n), é estável e usa O(n) de espaço extra.</li>
<li>Quick sort é o prático in-place médio O(n log n), com pior caso O(n²) evitável por pivô aleatório.</li>
<li>Heap sort garante O(n log n) in-place, mas é pobre em cache.</li>
<li>Estabilidade preserva a ordem dos empates e viabiliza ordenações compostas.</li>
</ul>`,
'log-11': `<p><strong>Nesta aula, você vai aprender...</strong> complexidade de algoritmos na prática: o que o Big O realmente mede, a hierarquia de crescimentos, o método para calcular o custo de um trecho de código, a segunda moeda (espaço), a análise amortizada e a diferença entre melhor, médio e pior caso. Isso importa porque a diferença entre um programa que termina em um segundo e um que roda por um ano raramente é o computador: é o algoritmo. Saber complexidade é poder prever, antes de codar, se a solução vai escalar do protótipo de dez itens para o cliente de dez milhões.</p>
<h2>Big O: não é tempo em segundos, é forma de crescimento</h2>
<p>Big O não mede segundos; mede como o trabalho <strong>cresce</strong> quando o tamanho da entrada (n) cresce.</p>
<p>A analogia é a de comparar estradas: uma cidade a 180 km/h numa estrada que serpenteia pode demorar mais que uma cidade a 100 km/h numa reta.</p>
<h2>A hierarquia que decide tudo (com números honestos)</h2>
<p>Para fixar a hierarquia, compare o número de operações aproximadas para cada classe com n = 10, 100 e 1.000:</p>
<ul>
<li><strong>O(1):</strong> 1 operação sempre (acesso direto num array). Com n = 1.000, continua 1.</li>
<li><strong>O(log n):</strong> cerca de 3, 7 e 10 operações (metade a cada passo). Em 1 milhão de itens, apenas 20 — por isso a busca binária parece mágica.</li>
<li><strong>O(n):</strong> 10, 100 e 1.000 operações (uma varredura linear).</li>
<li><strong>O(n log n):</strong> aproximadamente 33, 664 e 9.966 operações (o território dos bons algoritmos de ordenação).</li>
<li><strong>O(n²):</strong> 100, 10.000 e 1.000.000 operações (loops aninhados ingênuos).</li>
<li><strong>O(2^n):</strong> 1.024, cerca de 10^30 (com n = 100) e um número astronômico em n = 1.000.</li>
</ul>
<p>Note a moral prática: dobrar n num algoritmo quadrático quadruplica o tempo; num linear apenas dobra; num logarítmico soma um passo.</p>
<h2>Como calcular: o método em cinco regras</h2>
<ol>
<li><strong>Laços aninhados multiplicam:</strong> um loop dentro de outro, ambos sobre n, é O(n²). Três níveis aninhados, O(n³).</li>
<li><strong>Laços sequenciais somam:</strong> dois loops um após o outro custam O(n) + O(n) = O(n). Fica apenas o termo dominante.</li>
<li><strong>Loop que metade ou dobra é logarítmico:</strong> cada volta corta o problema pela metade (busca binária) ou dobra o passo (crescimento de array dinâmico).</li>
<li><strong>Recursão conta chamadas:</strong> T(n) = T(n-1) + O(1) resolve para O(n); T(n) = 2T(n/2) + O(n) resolve para O(n log n).</li>
<li><strong>Operações em estruturas têm preço próprio:</strong> acesso em array é O(1), busca em lista ligada é O(n), busca em hash médio é O(1).</li>
</ol>
<pre># Pseudocódigo: o método aplicado a quatro trechos
para i de 0 ate n:  somar(i)          // O(n): um laço simples
para i de 0 ate n:                   // O(n²): laço dentro de laço
    para j de 0 ate n: somar(i, j)
para i de 0 ate n:  somar(i)         // O(n): sequencial soma, fica o maior
    ordenar_pequeno()                // O(1) por volta</pre>
<pre>// JavaScript real: o abismo entre O(n²) e O(n) com dois números que somam alvo
function temParSomaQuadrado(v, alvo) {
    for (let i = 0; i &lt; v.length; i++) {
        for (let j = i + 1; j &lt; v.length; j++) {
            if (v[i] + v[j] === alvo) return true;   // O(n²) pior caso
        }
    }
    return false;
}
function temParSoma(v, alvo) {
    const vistos = new Set();                        // O(n) com hash
    for (const x of v) {
        if (vistos.has(alvo - x)) return true;
        vistos.add(x);
    }
    return false;
}</pre>
<h2>Espaço: a segunda moeda</h2>
<p>Tempo não é a única moeda. Complexidade de espaço mede a memória extra usada além da entrada: um algoritmo in-place O(1) de espaço reutiliza a própria entrada; um que cria uma cópia custa O(n).</p>
<pre>O(1) in-place vs O(n) extra:
  merge sort precisa O(n) auxiliar
  quick sort in-place (mas recursão O(log n) stack)
  hash table: O(n) espaço por O(1) tempo &lt;- a troca clássica
Tempo x Espaço: quase todo algoritmo é uma troca entre os dois</pre>
<h2>Amortizado: o custo médio na sequência</h2>
<p>Algumas operações são baratas quase sempre e caras de vez em quando, como inserir num array dinâmico que precisa dobrar de tamanho. Dobrar a capacidade torna as cópias cada vez mais raras: o custo médio tende a O(1), como no contador binário.</p>
<h2>Pior, médio e melhor caso: três respostas honestas</h2>
<ul>
<li><strong>Melhor caso:</strong> a entrada mais favorável (lista já ordenada para insertion sort). Quase nunca é o caso que importa.</li>
<li><strong>Caso médio:</strong> a entrada típica. É onde vivem quick sort (O(n log n) médio) e tabelas hash (O(1) médio).</li>
<li><strong>Pior caso:</strong> a entrada mais hostil (pivô infeliz no quick sort: O(n²); uma pilha de colisões no hash: O(n)).</li>
</ul>
<p><strong>Pior × médio × melhor</strong> não é pedantismo: sistemas que precisam de garantia (tempo real, segurança) projetam pelo pior caso; sistemas interativos, pelo caso médio.</p>
<pre>Quick sort: médio O(n log n), pior O(n²) (pivô infeliz)
  -&gt; na prática: pivô aleatório torna o pior caso improvável
Hash: médio O(1), pior O(n) (colisões)
  -&gt; load factor + árvore no bucket limita o dano
-&gt; em entrevista, SEMPRE pergunte: "pior caso importa aqui?"</pre>
<div class="tip">💡 Exercício de calibração: para cinco problemas seus recentes, escreva a complexidade em tempo e espaço <strong>antes</strong> de codar, e meça depois com entradas crescentes.</div>
<div class="tip">⚠ Cuidado: constantes escondidas importam em n pequeno. Um algoritmo O(n log n) com constante alta perde para um O(n²) enxuto quando n = 20. Big O orienta o crescimento; benchmark decide o caso concreto. Use os dois.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule tempo e espaço de: somar os elementos de uma matriz 100x100, verificar duplicatas com dois loops, e encontrar um valor numa lista ordenada de um milhão de itens. Justifique cada resposta com as cinco regras do método.</li>
<li>Implemente a busca do par que soma um alvo nas versões O(n²) e O(n) com hash. Meça os tempos para n = 2 mil, 20 mil e 200 mil e compare o crescimento observado com o previsto.</li>
<li>Explique o custo amortizado do push num array dinâmico construindo a série de cópias (1, 2, 4, 8...) e somando: some os termos e divida pelo número total de inserções.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Big O descreve a forma de crescimento, ignorando constantes e termos menores.</li>
<li>Hierarquia: O(1), O(log n), O(n), O(n log n), O(n²), O(2^n), O(n!).</li>
<li>Laços aninhados multiplicam; sequenciais somam; metades geram log.</li>
<li>Espaço é a segunda moeda: tempo é quase sempre trocado por memória.</li>
<li>Análise amortizada mede o custo médio numa sequência de operações.</li>
<li>Projete pelo pior caso quando garantia importa; pelo médio caso contrário.</li>
</ul>`,
'log-12': `<p><strong>Nesta aula, você vai aprender...</strong> o arsenal de estruturas de dados fundamentais: pilha, fila, deque, lista ligada, árvore de busca, mapa hash, grafo, heap, trie e union-find — e como manipulação de bits completa o conjunto. Isso importa porque estrutura certa torna o algoritmo óbvio, enquanto estrutura errada transforma um problema fácil numa luta de performance. A maior parte dos problemas reais não pede um algoritmo novo; pede a estrutura certa para os dados que você já tem.</p>
<h2>O arsenal mínimo: um panorama honesto</h2>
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
<p>Leia a tabela como um cardápio de trocas: cada estrutura paga um preço para baratear outra operação.</p>
<h2>Pilha, fila e deque: as três disciplinas de ordem</h2>
<ul>
<li><strong>Pilha (stack, LIFO):</strong> push, pop e peek em O(1). É o histórico do Ctrl+Z, a pilha de chamadas de funções, a verificação de parênteses balanceados e o motor do DFS iterativo. Quem entra por último sai primeiro, como uma pilha de pratos.</li>
<li><strong>Fila (queue, FIFO):</strong> enqueue e dequeue idealmente O(1). É a fila do banco, o spooler de impressão, o BFS em grafos e os buffers de streaming. Implementada com array ingênuo e remoção do início, a fila degrada para O(n); com buffer circular ou lista ligada, volta a O(1).</li>
<li><strong>Deque:</strong> push e pop nas duas extremidades. É a estrutura do sliding window maximum (janela deslizante em O(n), onde a força bruta é O(n²)) e de históricos de navegação nos dois sentidos.</li>
</ul>
<h2>Lista ligada, BST e heap: ponteiros e prioridades</h2>
<p>A <strong>lista ligada</strong> troca o acesso direto por inserções baratas em qualquer ponto conhecido: cada nó guarda valor e ponteiro para o próximo.</p>
<pre># Pseudocódigo: sift-up e sift-down de um min-heap em array
heap = [5, 3, 8, 1]     // pai(i) = (i-1)/2; filhos = 2i+1, 2i+2
// inserir 1: coloca no fim e sobe trocando com o pai (sift-up)
// extrair mínimo: pega a raiz, move o último para o topo
// e desce trocando com o menor filho (sift-down)</pre>
<h2>Mapa hash e grafo: buscar pela chave e navegar por relações</h2>
<p>O <strong>mapa hash</strong> transforma uma chave numa posição de memória, via função hash, e entrega ler, gravar e apagar em O(1) médio.</p>
<h2>LRU Cache: o problema que une tudo</h2>
<p>O cache LRU (least recently used) guarda até N pares chave-valor e, ao encher, expulsa a entrada menos usada recentemente.</p>
<pre>cache de capacidade N: get/put O(1), evicta o LRU
Solução: HashMap + Doubly Linked List
  hash: acesso O(1) à entry
  dll: reordena por uso; evicta do fim em O(1)
-&gt; o exemplo clássico que prova domínio de estruturas</pre>
<h2>Trie: quando hash não basta</h2>
<p>Uma trie (árvore de prefixos) guarda cada caractere como um nó; o caminho da raiz a uma folha forma uma palavra.</p>
<pre>Prefixos: cada nó = 1 caractere; caminho = prefixo
  autocomplete: desce até o fim do prefixo, coleta
  spell-check: distância de edição na trie
  vs hash: hash responde "existe essa chave?";
  trie responde "quais chaves começam com X?"</pre>
<pre># Python real: trie mínima para autocomplete
class NoTrie:
    def __init__(self):
        self.filhos = {}
        self.fim = False

raiz = NoTrie()
for palavra in ["gato", "gata", "gato preto", "girafa"]:
    no = raiz
    for ch in palavra:
        no = no.filhos.setdefault(ch, NoTrie())
    no.fim = True

def com_prefixo(prefixo):
    no = raiz
    for ch in prefixo:
        if ch not in no.filhos: return []
        no = no.filhos[ch]
    achados = []
    def coletar(no, atual):
        if no.fim: achados.append(atual)
        for ch, filho in no.filhos.items():
            coletar(filho, atual + ch)
    coletar(no, prefixo)
    return achados

print(com_prefixo("ga"))   # ['gata', 'gato', 'gato preto']</pre>
<h2>Union-Find e manipulação de bits: as peças transversais</h2>
<p><strong>Union-Find</strong> (conjuntos disjuntos) responde "x e y estão na mesma componente?" com find e union em O(α(n)), praticamente O(1), graças à compressão de caminho e à união por posto.</p>
<pre>e OR XOR AND NOT SHIFT
  XOR: achou o elemento que aparece 1x (pares se anulam)
  AND: checa bit (é par? n &amp; 1)
  SHIFT: x2 e /2 (e &lt;&lt; 1, &gt;&gt; 1)
  subsets: bitmask 0..2^n-1 (n &lt;= 20 viável)</pre>
<pre># Python real: XOR para achar o elemento solitário
def solitario(numeros):
    resultado = 0
    for n in numeros:
        resultado ^= n        # pares se anulam: x ^ x = 0; x ^ 0 = x
    return resultado

print(solitario([4, 2, 1, 2, 4]))  # 1 (o único que aparece uma vez)</pre>
<div class="tip">💡 Regra de ouro: estrutura certa = algoritmo óbvio. "Encontrar duplicata rápido?" pede hash, O(n). "K mais frequentes?" pede heap, O(n log k). Gaste 30% escolhendo a estrutura, 70% codando.</div>
<div class="tip">⚠ Cuidado: fila implementada com remoção do início de um array ingênuo (shift a cada passo) é O(n) por operação e vai parecer lenta exatamente quando o volume cresce.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente um buffer circular de fila com array fixo (head, tail e módulo da capacidade) e teste enqueue/dequeue intercalados até dar a volta no buffer várias vezes, conferindo a ordem FIFO.</li>
<li>Projete um LRU cache de capacidade 3 combinando dicionário e lista duplamente ligada (ou OrderedDict em Python) e teste a sequência get/put que força a expulsão do item certo.</li>
<li>Implemente union-find com compressão de caminho e união por posto, conecte pares de pessoas como "amigos" e responda quantos grupos de amigos existem e se duas pessoas estão no mesmo grupo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cada estrutura barateia uma operação e encarece outra; escolha pela frequência de uso.</li>
<li>Pilha é LIFO, fila é FIFO, deque opera nas duas pontas, tudo idealmente O(1).</li>
<li>Lista ligada insere em O(1) dado o nó; BST busca em O(log n) balanceada; heap extrai o extremo em O(log n).</li>
<li>Hash responde pela chave em O(1) médio; grafo modela relações e rotas.</li>
<li>LRU combina hash com lista ligada; trie responde por prefixo; union-find agrupa componentes.</li>
<li>Bits resolvem paridades e solitários com elegância aritmética.</li>
</ul>`,
'log-13': `<p><strong>Nesta aula, você vai aprender...</strong> os grandes paradigmas de programação — imperativo, orientado a objetos, funcional, lógico e reativo — e os conceitos transversais de função pura, imutabilidade e estilo declarativo. Isso importa porque o programador sênior não é refém de uma linguagem: ele escolhe o paradigma adequado a cada parte do problema. Confundir paradigma com linguagem é como confundir a receita com a panela: a mesma refeição pode ser feita em panelas diferentes, e o erro não está no utensílio, e sim em cozinhar macarrão numa frigideira.</p>
<h2>Os paradigmas (e quando cada um vence)</h2>
<pre>IMPERATIVO: passo a passo, estado mutável
  -&gt; controle fino, performance máxima (sistemas, jogos)
ORIENTADO A OBJETOS: dados + comportamento juntos
  -&gt; domínio rico, reuso, herança/composição
  (Java, C#, Python — o padrão corporativo)
FUNCIONAL: funções puras, imutabilidade, sem estado
  -&gt; concorrência segura, composição, testes triviais
  (Haskell, Elixir; JS/Java têm recursos funcionais)
LÓGICO: fatos + regras, engine deduz (Prolog)
  -&gt; compiladores, resolvibilidade, IA clássica
REATIVO: fluxo de dados + mudanças propagadas
  -&gt; UI (React), streams (RxJS), sistemas em tempo real</pre>
<p>Paradigma é uma resposta à pergunta "como o programa sabe o que fazer?". No <strong>imperativo</strong>, você diz cada passo e o estado muda a cada linha: é o modelo mental de um processador. Na <strong>orientação a objetos</strong>, você modela entidades do mundo com dados e métodos.</p>
<h2>Função pura: o conceito que muda tudo</h2>
<p>Função pura é aquela cuja saída depende <strong>apenas</strong> das entradas e que não causa efeitos colaterais: <strong>mesma entrada, mesma saída, sempre</strong>, sem ler relógio, sem consultar banco, sem imprimir, sem mutar globais.</p>
<pre>PURA = mesma entrada -&gt; mesma saída + sem efeito colateral
  pura: f(x) = x*2 | impura: lê arquivo, muta global, log
Benefícios:
  testável (sem mock), composável, paralelizável,
  cacheável (memoização segura), raciocinável
Regra prática: núcleo de negócio = puro; borda (I/O) = impura
  -&gt; "functional core, imperative shell"</pre>
<p>Os benefícios são concretos e cumulativos: teste sem montar cenário (basta entrada e saída esperada), paralelismo sem medo de condição de corrida (sem estado compartilhado, nada compete), cache seguro (o resultado pode ser guardado porque nunca muda para a mesma entrada) e raciocínio local (você entende a função olhando só para ela).</p>
<pre># Python real: núcleo puro versus borda impura
def total_com_imposto(preco, taxa):
    return preco * (1 + taxa)          # puro: testável, cacheável

def ler_preco_do_terminal():
    return float(input("Preço: "))     # impuro: depende do mundo externo

preco = ler_preco_do_terminal()        # casca imperativa (I/O)
print(total_com_imposto(preco, 0.10))  # núcleo funcional (cálculo)</pre>
<h2>Imutabilidade: a arma contra bug</h2>
<p>Mutar estado compartilhado é a mãe das condições de corrida, dos efeitos colaterais invisíveis e das sessões de depuração que nunca acabam.</p>
<pre>Mutar estado compartilhado = race condition, side effect,
  debugger pesadelo
Imutável: cada mudança cria cópia nova
  -&gt; state management (Redux: reducer puro),
  -&gt; concorrência trivial (compartilhar é seguro),
  -&gt; tempo de execução: caching/structural sharing
custo: cópias — resolvido com persistência estrutural</pre>
<p>O custo óbvio é a cópia. Na prática, bibliotecas modernas usam compartilhamento estrutural: a "cópia nova" compartilha com a antiga tudo o que não mudou, copiando apenas o caminho alterado.</p>
<h2>Declarativo × Imperativo</h2>
<p>Imperativo diz "como": um loop passo a passo ordenando, comparando e trocando. Declarativo diz "o quê": uma consulta SQL descreve o resultado desejado e o banco escolhe o plano de execução.</p>
<pre>Imperativo: "faça assim" (loop, for, passo a passo)
Declarativo: "o quê" (SQL, regex, CSS, React JSX)
  -&gt; engine decide O COMO (otimiza, paraleliza)
Tendência: cada vez mais declarativo (produtividade)
  com escape hatch imperativo quando performance exige</pre>
<pre># Python real: o mesmo filtro, imperativo e declarativo
numeros = [1, 2, 3, 4, 5, 6]
resultado_imp = []
for n in numeros:                    # imperativo: passo a passo
    if n % 2 == 0:
        resultado_imp.append(n * 10)

resultado_decl = list(map(lambda n: n * 10, filter(lambda n: n % 2 == 0, numeros)))
print(resultado_imp, resultado_decl)  # [20, 40, 60] [20, 40, 60]</pre>
<h2>Multi-paradigma: a norma profissional</h2>
<p>Quase nenhuma linguagem moderna é purista. JavaScript mistura orientação a objetos (classes), estilo funcional (map, filter, reduce), imperativo (loops) e reatividade (interfaces de UI). Python idem.</p>
<div class="tip">💡 Exercício de contraste: reescreva uma feature sua em estilo funcional puro, sem mutação, compondo funções nomeadas, e compare com a versão imperativa (loops e variáveis mutáveis). A diferença de raciocínio — e de facilidade de teste — é o aprendizado.</div>
<div class="tip">⚠ Cuidado: pureza forçada em todo lugar vira cerimônia. Uma função que só imprime um aviso na tela não precisa ser pura; precisa ser honesta sobre seu efeito. O desenho certo separa o núcleo (puro, testado) da casca (I/O, fina), e não o contrário.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Extraia o cálculo de um desconto com regras (percentual por categoria, teto máximo, valor mínimo) para funções puras nomeadas e teste cada regra isoladamente, sem tocar em terminal nem arquivo.</li>
<li>Implemente o gerenciamento de um carrinho de forma imutável: cada ação (adicionar, remover, aplicar cupom) devolve um carrinho novo sem alterar o anterior. Mostre que dois carrinhos derivados divergem sem se contaminar.</li>
<li>Reescreva uma consulta imperativa de relatórios (filtrar vendas, somar por região, ordenar) duas vezes: com loops explícitos e em estilo declarativo encadeado. Compare linha a linha onde cada versão esconde o "como".</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Paradigmas são respostas distintas a "como o programa decide o que fazer".</li>
<li>Imperativo controla passos e estado; objetos modelam entidades; funcional compõe funções puras.</li>
<li>Função pura: mesma entrada, mesma saída, zero efeito colateral.</li>
<li>Arquitetura madura: núcleo funcional puro, casca imperativa de I/O.</li>
<li>Imutabilidade elimina condições de corrida; o custo é mitigado por compartilhamento estrutural.</li>
<li>Declarativo diz o quê e deixa o como com o motor: SQL, regex, React.</li>
<li>Linguagens modernas são multi-paradigma; sênior escolhe por parte do problema.</li>
</ul>`,
'log-14': `<p><strong>Nesta aula, você vai aprender...</strong> como fechar o curso de lógica construindo um sistema completo: modelo de domínio com invariantes, estruturas e algoritmos escolhidos com justificativa, complexidade documentada e medida com benchmarks, testes e apresentação final. Você verá três projetos possíveis e o detalhamento de minimax com poda alpha-beta e bitboards. Isso importa porque saber cada peça isolada não é saber construir: engenharia é compor peças sob restrições reais — e provar com números que funciona.</p>
<h2>O desafio de formatura em lógica</h2>
<p>Um sistema completo é a prova de integração: modelo de domínio com invariantes, estruturas justificadas, complexidade documentada, testes e medição real.</p>
<h2>Escolher projeto é escolher estruturas</h2>
<p>Repare que cada sugestão já insinua um elenco de estruturas: a biblioteca pede hash para o catálogo por ISBN, trie para busca por prefixo de título e autor, heap para os prazos de empréstimo e grafo para recomendações.</p>
<h2>O componente de complexidade obrigatório</h2>
<p>Para cada operação principal do sistema, você documenta quatro coisas: a complexidade teórica em tempo e espaço, a justificativa (qual estrutura e qual algoritmo a sustentam), a medição com tamanhos crescentes e a comparação com a solução ingênua.</p>
<pre>Para cada operação principal, documente:
  COMPLEXIDADE: O(?) em tempo e espaço
  JUSTIFICATIVA: por que (estrutura + algoritmo)
  MEDIÇÃO: benchmark com n=1k, 10k, 100k
  COMPARAÇÃO: alternativa ingênua vs a sua (o abismo
  visível em números é a prova de entendimento)</pre>
<h2>Minimax + Alpha-Beta: o projeto C em detalhe</h2>
<p>Num jogo de soma zero com dois jogadores perfeitos, a estratégia ótima é o <strong>minimax</strong>: explore a árvore de jogadas até uma profundidade limite; nos nós terminais, avalie a posição com uma heurística.</p>
<pre>minimax(nível, maximizando):
  se terminal ou profundidade limite: retorna avaliação
  se maximizando: melhor entre todos os filhos (recurse)
  se minimizando: pior entre todos os filhos
alpha-beta: poda — mantém α (melhor p/ max) e β (min);
  se α &gt;= β, poda o resto (irmão não pode ser escolhido)
  -&gt; mesma resposta, 2x menos nós (profundidade +1 real)
Avaliação: material + mobilidade + segurança + centro
  (a "arte" do xadrez machine: heurística)</pre>
<pre># Python real: minimax com poda alpha-beta sobre uma árvore simples
VALOR_FOLHA = {"max": 10, "min": -10}

def minimax(no, profundidade, maximizando, alpha=-10**9, beta=10**9):
    if profundidade == 0 or isinstance(no, (int, float)):
        return no if isinstance(no, (int, float)) else 0
    if maximizando:
        melhor = -10**9
        for filho in no:
            melhor = max(melhor, minimax(filho, profundidade - 1, False, alpha, beta))
            alpha = max(alpha, melhor)
            if beta &lt;= alpha: break        # poda: irmãos não importam
        return melhor
    else:
        melhor = 10**9
        for filho in no:
            melhor = min(melhor, minimax(filho, profundidade - 1, True, alpha, beta))
            beta = min(beta, melhor)
            if beta &lt;= alpha: break        # poda simétrica
        return melhor

arvore = [[3, 12, 8], [2, 4, 6], [14, 5, 2]]
print(minimax(arvore, 2, True))  # valor minimax da raiz</pre>
<h2>Bitboard: xadrez na velocidade da luz</h2>
<p>Um bitboard representa uma posição do tabuleiro inteiro em 64 bits: cada bit é uma casa, e um inteiro de 64 bits guarda a posição de todas as peças de um tipo.</p>
<pre>Posição = 64 bits por peça (uint64)
  pretos: 1 bit por casa ocupada
  movimento: shift + mask (desliza e esconde fora)
  xadrezado? OR de ameaças &amp; rei square
-&gt; engine de xadrez real usa bitboard + lookup tables</pre>
<pre>// JavaScript real (BigInt): um bitboard mínimo de peões
function mostrarBitboard(bits) {
    let linhas = [];
    for (let r = 7; r &gt;= 0; r--) {
        let linha = "";
        for (let c = 0; c &lt; 8; c++) {
            const casa = BigInt(r * 8 + c);
            linha += (bits &amp; (1n &lt;&lt; casa)) !== 0n ? "P " : ". ";
        }
        linhas.push(linha);
    }
    return linhas.join("\n");
}
let peoes = 0n;
for (let c = 0; c &lt; 8; c++) peoes |= 1n &lt;&lt; BigInt(8 + c); // peões na 2ª fileira
console.log(mostrarBitboard(peoes));</pre>
<h2>Apresentação do projeto: a prova final</h2>
<ol>
<li><strong>README:</strong> o problema, as decisões tomadas, as complexidades e os benchmarks. Quem lê deve entender o sistema em cinco minutos.</li>
<li><strong>ADRs (Architecture Decision Records):</strong> três a cinco decisões registradas com contexto, escolha e consequências aceitas e rejeitadas. "Escolhemos heap e não lista ordenada porque..." vale ouro.</li>
<li><strong>Testes:</strong> cobertura das operações principais, testes baseados em propriedade (invariantes que valem para qualquer entrada) e casos-limite deliberados (vazio, único elemento, empate, entrada inválida).</li>
<li><strong>Demo:</strong> a operação mais pesada do sistema rodando ao vivo, com os números do benchmark na tela.</li>
<li><strong>Reflexão:</strong> o que você faria diferente com o aprendizado de hoje. Honestidade técnica é marca de sênior.</li>
</ol>
<div class="tip">💡 Formatura: quem termina este projeto não "decorou lógica" — PENSA em lógica. O benchmark do seu próprio sistema, com números reais, é o diploma que nenhum curso dá: a prova de que você constrói software que escala.</div>
<div class="tip">⚠ Cuidado com o escopo: projeto final não é lugar para "o sistema perfeito". Entregue o menor sistema completo e correto (domínio modelado, uma estrutura justificável, testes verdes) e some melhorias depois.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha um dos três projetos e escreva a lista de decisões: quais entidades e invariantes, quais estruturas para cada operação, qual a complexidade prevista de cada uma. Não escreva código nesta etapa.</li>
<li>Implemente o núcleo do sistema com testes desde o primeiro dia (pelo menos um teste por invariante) e rode o benchmark comparando sua implementação com a versão ingênua para n = 1 mil, 10 mil e 100 mil.</li>
<li>Escreva o README e dois ADRs do seu projeto, incluindo uma decisão em que você rejeitou a alternativa mais óbvia e explicou o porquê com números do benchmark.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Sistema completo integra domínio, estruturas, algoritmos, testes e medição.</li>
<li>Cada projeto sugere seu elenco: biblioteca usa hash, trie, heap e grafo.</li>
<li>Complexidade se documenta em quatro partes: teoria, justificativa, medição e comparação.</li>
<li>Minimax escolhe o ótimo em jogos de soma zero; alpha-beta poda sem mudar a resposta.</li>
<li>Bitboards processam 64 casas por instrução e sustentam motores de jogo reais.</li>
<li>Apresentação madura reúne README, ADRs, testes, demo ao vivo e reflexão.</li>
</ul>`,
};
