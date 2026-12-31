/* Aulas completas (deep) — Java */
const DEEP_CONTENT_1 = {

'jv-1': `<p><strong>Nesta aula, você vai aprender</strong> o que torna o Java portátil e seguro: compilação para bytecode, a JVM, a estrutura de uma classe, os tipos primitivos e de referência, operadores com suas pegadinhas de precedência e divisão inteira, <code>var</code> moderno e entrada de dados com <code>Scanner</code>. Isso importa porque quase todo erro de iniciante em Java nasce de mal-entendido sobre tipos e sobre onde o programa realmente executa.</p>
<h2>Escreva uma vez, rode em qualquer lugar: .java, bytecode e JVM</h2>
<p>Pense no código-fonte como uma receita escrita em português e a JVM como um tradutor que entende a língua de cada cozinha. O compilador <code>javac</code> traduz o arquivo <code>.java</code> para <strong>bytecode</strong>, um conjunto de instruções padronizadas gravado em arquivos <code>.class</code>. Em qualquer sistema operacional com uma JVM instalada — Windows, Linux, macOS, Android em sua máquina virtual Dalvik/ART com formato adaptado — essa mesma classe roda sem recompilação. Dentro da JVM, um <em>interpretador</em> começa executando e um compilador JIT (just in time) observa os trechos quentes e os recompila para código nativo da CPU, otimizando loops e chamadas frequentes. É essa combinação que explica o lema <em>write once, run anywhere</em> sem sacrificar desempenho em aplicações de longa duração.</p>
<p>Há ainda uma consequência de segurança histórica: o bytecode pode ser verificado antes de executar, e a JVM impõe limites de pilha, de heap e de acesso a recursos nativos. Por isso o Java dominou sistemas bancários, telecomunicações e o Android: portabilidade, tipagem forte e um ecossistema de bibliotecas maduro por trás.</p>
<h2>Anatomia de uma classe e do método main</h2>
<p>Toda aplicação começa em uma classe pública — em Java o nome do arquivo deve coincidir com ela — e no método <code>main</code>. A assinatura não é decorativa: <code>public</code> permite à JVM chamar de fora, <code>static</code> dispensa instanciar um objeto antes de começar, <code>void</code> indica ausência de retorno e <code>String[] args</code> recebe argumentos da linha de comando. A partir do Java 21 é possível executar um único arquivo-fonte diretamente com <code>java Main.java</code>, sem gerar o <code>.class</code> manualmente, recurso chamado de <em>source-file mode</em>.</p>
<pre>// Primeiro programa completo e executável
public class Main {
    // Ponto de entrada: a JVM procura exatamente esta assinatura
    public static void main(String[] args) {
        System.out.println("Olá, mundo!"); // imprime e quebra a linha
        System.out.print("Args recebidos: " + args.length); // sem quebra
    }
}</pre>
<h2>Tipos primitivos: tamanho fixo, comportamento previsível</h2>
<p>Java tem oito tipos primitivos, sempre com o mesmo tamanho em qualquer plataforma — decisão deliberada para portabilidade. <code>byte</code> (8 bits), <code>short</code> (16), <code>int</code> (32) e <code>long</code> (64) guardam inteiros; <code>float</code> (32) e <code>double</code> (64) guardam ponto flutuante binário, com erro de representação que veremos adiante; <code>char</code> (16 bits, Unicode UTF-16) guarda um caractere; <code>boolean</code> guarda <code>true</code> ou <code>false</code>. Literais numéricos admitem sublinhado para leitura: <code>8_000_000_000L</code> é um <code>long</code>, o sufixo <code>L</code> impede truncamento. Valor monetário nunca deve morar em <code>double</code>: use <code>java.math.BigDecimal</code>, que representa decimais exatamente.</p>
<pre>int idade = 25;                      // inteiro de 32 bits
long populacao = 8_000_000_000L;     // 64 bits: o L é obrigatório aqui
double preco = 19.99;                // padrão para ponto flutuante
float taxa = 0.05f;                  // 32 bits: o f marca o literal
char letra = 'A';                    // aspas simples: um caractere
boolean ativo = true;
String nome = "Rafael";              // NÃO é primitivo: é um objeto
// var infere o tipo da direita (Java 10+), sem virar linguagem dinâmica:
var cidade = "São Paulo";            // String
var ano = 2026;                      // int</pre>
<p>Tipos de referência, como <code>String</code>, apontam para objetos no heap e podem ser <code>null</code>. Primitivos vivem em variáveis e parâmetros, têm valor padrão apenas em campos de classe (nunca em variáveis locais, que devem ser inicializadas), e não têm métodos. A diferença aparece em passagem por valor: ao passar um objeto a um método, copia-se a referência — por isso o método pode alterar o objeto, mas não substituir a variável do chamador.</p>
<div class="tip">💡 Numerais em hexadecimal, octal e binário também são literais Java: <code>0xFF</code>, <code>0b1010</code>. Em código de sistemas, máscaras de bits ficam muito mais legíveis assim.</div>
<h2>Operadores, precedência e a divisão inteira</h2>
<p>Java separa operadores aritméticos (<code>+ - * / %</code>), de atribuição composta (<code>+=</code>, <code>*=</code>), de incremento (<code>++x</code> pré e <code>x++</code> pós-fixado), relacionais, lógicos (<code>&amp;&amp;</code>, <code>||</code>, <code>!</code>) e ternário. A precedência segue a matemática escolar — parênteses, depois <code>* / %</code>, depois <code>+ -</code> — mas, em caso de dúvida, parênteses explícitos custam nada e documentam a intenção. O pós-incremento devolve o valor antigo antes de somar; o pré-incremento soma antes de devolver. Trocar um pelo outro dentro de uma expressão é fonte clássica de bug silencioso.</p>
<pre>int a = 10, b = 3;
int quociente = a / b;        // 3: divisão inteira trunca o resto
int resto = a % b;            // 1: resto da divisão
double real = (double) a / b; // 3.333...: cast força ponto flutuante
double real2 = a / (double) b;// idem, promovendo b
int x = 5;
int antigo = x++;             // antigo = 5, x vira 6
int novo = ++x;               // x vira 7, novo = 7
// Precedência: 2 + 3 * 4 vale 14; (2 + 3) * 4 vale 20
boolean desconto = a &gt; 5 &amp;&amp; b &lt; 10; // curto-circuito: ver abaixo</pre>
<p>Os operadores <code>&amp;&amp;</code> e <code>||</code> avaliam com <em>curto-circuito</em>: se o lado esquerdo de <code>&amp;&amp;</code> for falso, o direito nem é calculado. Isso permite escrever <code>s != null &amp;&amp; s.length() &gt; 0</code> sem risco de <code>NullPointerException</code>. Repare também que <code>==</code> compara valores em primitivos, mas apenas a identidade (mesmo endereço) em objetos — para texto use <code>equals</code>, assunto das aulas de POO.</p>
<div class="tip">⚠ Erro comum: esperar <code>10 / 3</code> igual a <code>3.33</code>. Com os dois operandos inteiros, o resultado é inteiro <code>3</code>. Promova um operando com cast ou literal <code>10.0</code> — e, para dinheiro, use <code>BigDecimal</code>, porque <code>0.1 + 0.2</code> em <code>double</code> não é exatamente <code>0.3</code>.</div>
<h2>Entrada de dados com Scanner e saída formatada</h2>
<p>A classe <code>java.util.Scanner</code> lê da entrada padrão token a token ou linha a linha. <code>nextLine()</code> lê até a quebra de linha e é a escolha certa para nomes com espaços; <code>nextInt()</code> e <code>nextDouble()</code> consomem apenas o número e deixam a quebra pendente — daí a pegadinha de chamar <code>nextLine()</code> extra ou preferir ler tudo como linha e converter com <code>Integer.parseInt</code>. Para saída, <code>System.out.printf</code> aceita formatos no estilo C: <code>%s</code> para texto, <code>%d</code> para inteiro, <code>%.2f</code> para decimal com duas casas.</p>
<pre>import java.util.Scanner; // importação no topo do arquivo

public class Cadastro {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in); // System.in: entrada padrão
        System.out.print("Nome: ");
        String nome = sc.nextLine();          // lê a linha inteira
        System.out.print("Idade: ");
        int idade = Integer.parseInt(sc.nextLine()); // linha + conversão
        System.out.printf("%s tem %d anos.%n", nome, idade);
        sc.close(); // boa prática: liberar o recurso
    }
}</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um programa que lê nome, ano de nascimento e altura, calcula a idade e imprime uma frase formatada com <code>printf</code>, mostrando a altura com duas casas decimais.</li>
<li>Escreva um trecho que calcule <code>7 / 2</code> de três formas — inteira, com cast e com <code>BigDecimal</code> — e explique em comentários por que só uma delas preserva centavos exatos.</li>
<li>Declare variáveis dos oito tipos primitivos, atribua valores-limite seguros e imprima <code>Double.MAX_VALUE</code>, <code>Integer.MAX_VALUE</code> e o resultado de <code>0.1 + 0.2</code> para observar o erro de representação.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Java compila para bytecode portátil executado pela JVM, que interpreta e depois otimiza trechos quentes com JIT.</li>
<li>Os oito primitivos têm tamanho garantido em qualquer plataforma; <code>String</code> e demais classes são tipos de referência que podem ser <code>null</code>.</li>
<li>Divisão entre inteiros trunca; promova operandos ou use <code>BigDecimal</code> para valores exatos.</li>
<li><code>&amp;&amp;</code> e <code>||</code> têm curto-circuito, o que torna guardas contra <code>null</code> seguras e baratas.</li>
<li><code>var</code> infere o tipo em tempo de compilação — legibilidade sem perder a tipagem forte.</li>
<li><code>Scanner.nextLine()</code> + conversão explícita evita a armadilha do resto de quebra de linha.</li>
</ul>`,

'jv-2': `<p><strong>Nesta aula, você vai aprender</strong> a dirigir o fluxo de um programa Java com confiança: <code>if / else if / else</code>, o <code>switch</code> moderno como expressão com setas, os três laços (<code>for</code>, <code>while</code>, <code>do-while</code>), o <code>for</code> aprimorado, <code>break</code> e <code>continue</code> com rótulos e os padrões de guarda. Isso importa porque condicionais e loops são o esqueleto de qualquer algoritmo — e a maior parte dos bugs de lógica mora exatamente em bordas, contadores e saídas prematuras.</p>
<h2>Condicionais: cadeias legíveis e condições compostas</h2>
<p>Um <code>if</code> avalia uma condição booleana e executa o bloco se ela for verdadeira. Encadear <code>else if</code> cria faixas disjuntas: o compilador não garante que você cubra todos os casos, portanto a ordem importa — teste primeiro a faixa mais restrita. Condições compostas com <code>&amp;&amp;</code> (E) e <code>||</code> (OU) devem respeitar o curto-circuito: coloque à esquerda a guarda mais barata e mais restritiva, por exemplo <code>nome != null &amp;&amp; !nome.isBlank()</code>. Negar uma condição composta inverte os conectivos pelas leis de De Morgan — <code>!(a || b)</code> equivale a <code>!a &amp;&amp; !b</code> —, transformação útil para simplificar guardas de saída antecipada.</p>
<pre>int idade = 17;
double saldo = 250.0;

if (idade &gt;= 18 &amp;&amp; saldo &gt;= 100) {
    System.out.println("Compra aprovada"); // as duas condições valem
} else if (idade &gt;= 18) {
    System.out.println("Saldo insuficiente para o plano");
} else {
    System.out.println("Menor de idade: venda bloqueada");
}

// Guarda antecipada (early return style em métodos com retorno):
// if (idade &lt; 18) { System.out.println("bloqueado"); return; }</pre>
<p>Na analogia do trânsito, um <code>if</code> é um semáforo: verde segue, amarelo desacelera, vermelho para. A cadeia <code>else if</code> funciona como placas sucessivas — o carro só enxerga a próxima placa se não parou na anterior. Por isso condições sobrepostas em ordem errada produzem ramos mortos: um <code>else if (idade &gt;= 12)</code> depois de <code>else if (idade &gt;= 18)</code> nunca captura quem tem 13 anos se o primeiro ramo já desviou quem tem 18 ou mais... o exercício é sempre desenhar as faixas na reta numérica antes de codar.</p>
<h3>Aninhamento versus guardas</h3>
<p>Aninhar muitos <code>if</code> aumenta a indentação e esconde o caminho feliz. O padrão <em>guard clause</em> inverte: trate o erro ou a exceção primeiro e retorne, deixando o fluxo principal no nível mais raso. Em métodos <code>void</code> de um <code>main</code>, a guarda pode estar dentro de um bloco ou de um <code>if</code> que envolve o resto — o ganho de leitura é o mesmo.</p>
<h2>Switch moderno: expressão, setas e exaustividade</h2>
<p>O <code>switch</code> clássico é uma instrução com <code>break</code> obrigatório para não cair no próximo caso (fall-through acidental). Desde o Java 14 ele pode ser uma <em>expressão</em> que produz valor, usando setas <code>-&gt;</code>: cada ramo é isolado, não precisa de <code>break</code> e pode agrupar valores com vírgulas. Combinado com <code>enum</code> e com classes seladas (aula <code>jv-14</code>), o compilador exige que todos os casos estejam cobertos ou que exista um <code>default</code> — a chamada exaustividade. Isso transforma o <code>switch</code> em uma ferramenta de modelagem, não apenas de desvio.</p>
<pre>enum Dia { SEGUNDA, TERCA, SEXTA, SABADO, DOMINGO }

public class Agenda {
    public static void main(String[] args) {
        int numero = 6;
        // switch como EXPRESSÃO: produz a String do resultado
        String rotulo = switch (numero) {
            case 1 -&gt; "Segunda";          // seta: sem fall-through
            case 2 -&gt; "Terça";
            case 6, 7 -&gt; "Fim de semana"; // vários valores no mesmo ramo
            default -&gt; "Dia inválido";
        };
        System.out.println(rotulo);

        Dia hoje = Dia.SEXTA;
        String tipo = switch (hoje) {
            case SABADO, DOMINGO -&gt; "descanso";
            case SEGUNDA, TERCA, SEXTA -&gt; "expediente";
            // enum completo: nem precisa de default (exaustivo!)
        };
        System.out.println(tipo);
    }
}</pre>
<div class="tip">💡 Prefira o <code>switch</code> com setas sempre que ele produzir um valor: sem <code>break</code> esquecido, sem queda acidental e com verificação de cobertura pelo compilador.</div>
<h2>Laços: for, while, do-while e o for aprimorado</h2>
<p>Escolha o laço pela pergunta que ele responde. <code>for (início; condição; atualização)</code> serve quando você conhece a contagem ou o intervalo; <code>while</code> serve quando a parada depende de algo que só o bloco descobre (ler até EOF, tentar até acertar); <code>do-while</code> garante ao menos uma execução, útil em menus que devem aparecer antes da leitura da opção. O <code>for</code> aprimorado (<code>for-each</code>) percorre coleções e arrays sem índice: mais seguro contra <code>ArrayIndexOutOfBoundsException</code>, mas não modifica a coleção nem permite pular elementos — para isso volte ao <code>for</code> indexado.</p>
<pre>// for clássico: contagem conhecida (0 a 4, inclusive o limite é &lt; 5)
for (int i = 0; i &lt; 5; i++) {
    System.out.print(i + " "); // 0 1 2 3 4
}
System.out.println();

// while: parada dependente do estado
int senha = 0, tentativas = 0;
while (senha != 1234 &amp;&amp; tentativas &lt; 3) {
    tentativas++;
    senha = 1000 + tentativas; // simulação determinística p/ aula
}
System.out.println("Tentativas: " + tentativas);

// do-while: executa ao menos uma vez
int opcao = 0;
do {
    System.out.println("Menu (0 = sair)");
} while (opcao != 0);

// for aprimorado: sem índice, sem sair do limite
String[] frutas = {"maçã", "banana", "uva"};
for (String fruta : frutas) {
    System.out.println(fruta.toUpperCase());
}</pre>
<h2>break, continue e rótulos: saídas controladas</h2>
<p><code>break</code> encerra o laço mais interno; <code>continue</code> salta para a próxima iteração do laço mais interno. Um <strong>rótulo</strong> nomeia um laço e permite sair de laços aninhados com <code>break externo;</code> — recurso raro, mas cirúrgico em buscas em matrizes e em validação de tabuleiros. Abusar de rótulos prejudica a leitura; extrair o trecho para um método que retorna na hora certa costuma ser mais claro.</p>
<pre>// Busca em matriz com saída dupla via rótulo
int[][] matriz = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int alvo = 6;
boolean achou = false;

externo: // rótulo do laço externo
for (int i = 0; i &lt; matriz.length; i++) {
    for (int j = 0; j &lt; matriz[i].length; j++) {
        if (matriz[i][j] == alvo) {
            System.out.println("Em [" + i + "][" + j + "]");
            achou = true;
            break externo; // sai dos dois laços de uma vez
        }
    }
}
System.out.println("Achou? " + achou);

// continue: pula os pares, processa só os ímpares
for (int n = 1; n &lt;= 6; n++) {
    if (n % 2 == 0) continue; // pula a impressão dos pares
    System.out.print(n + " ");
}</pre>
<div class="tip">⚠ Erro comum: esquecer de incrementar a variável de controle do <code>while</code> (loop infinito) ou inverter a condição de um <code>for</code>, como <code>i &gt; 5</code> começando em 0 com <code>i++</code>, que nunca executa. Some sempre: o que muda a cada volta? A condição falha algum dia? Quem garante a saída?</div>
<h2>Exercício proposto</h2>
<ol>
<li>Classifique uma nota em A, B, C, D e E usando <code>if/else if</code> e depois reescreva com <code>switch</code> expressão sobre faixas — compare legibilidade e trate nota fora do intervalo 0 a 100.</li>
<li>Some os números de 1 a 100 com <code>for</code>, com <code>while</code> e com <code>do-while</code>; confira que os três resultados são 5050 e explique quando cada forma é mais natural.</li>
<li>Percorra uma matriz 3×3 procurando o maior valor com <code>break</code> rotulado ao encontrar um valor proibido (por exemplo, número negativo) e imprima a posição.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cadeias <code>else if</code> criam faixas disjuntas: desenhe a reta numérica e teste primeiro a condição mais específica.</li>
<li><code>&amp;&amp;</code> e <code>||</code> têm curto-circuito — guardas de <code>null</code> à esquerda são seguras e rápidas.</li>
<li>O <code>switch</code> moderno é expressão com setas, sem fall-through e com exaustividade checada pelo compilador.</li>
<li><code>for</code> para contagem conhecida, <code>while</code> para parada dependente de estado, <code>do-while</code> para executar ao menos uma vez.</li>
<li>O <code>for</code> aprimorado elimina erros de índice, mas não altera nem pula elementos da coleção.</li>
<li><code>break</code> rotulado sai de laços aninhados; use com parcimônia e prefira extrair métodos quando a lógica crescer.</li>
</ul>`,

'jv-3': `<p><strong>Nesta aula, você vai aprender</strong> a guardar e percorrer coleções em Java começando pelo array — memória contígua, tamanho fixo e índices — passando pelo <code>ArrayList</code> dinâmico com generics e chegando às <em>streams</em>, que expressam filtros, mapeamentos e reduções como pipelines declarativas. Isso importa porque escolher entre array e lista, e entre loop imperativo e stream, é uma decisão de desempenho e de legibilidade que aparece em praticamente todo programa real.</p>
<h2>Arrays: contiguidade, tamanho fixo e custo de inserção</h2>
<p>Um array é um bloco contíguo de memória: todos os elementos do mesmo tipo ficam lado a lado e o endereço de <code>notas[i]</code> é calculado diretamente, o que torna o acesso por índice O(1). Em troca, o tamanho nasce fixo e inserir ou remover no meio exige deslocar todos os elementos seguintes — custo O(n). Arrays são bidimensionais quando declarados como array de arrays (<code>int[][]</code>), estrutura útil para matrizes numéricas, tabuleiros e imagens pequenas. As classes utilitárias <code>java.util.Arrays</code> oferecem ordenação rápida (<code>sort</code>), busca (<code>binarySearch</code> em vetor já ordenado) e conversão para texto legível (<code>toString</code>).</p>
<pre>import java.util.Arrays;

public class Notas {
    public static void main(String[] args) {
        int[] notas = new int[4];   // 4 posições, todas zero no início
        notas[0] = 8;
        notas[1] = 5;
        notas[2] = 9;
        notas[3] = 7;

        int[] outras = {10, 3, 6};  // inicialização direta
        Arrays.sort(outras);        // ordena no lugar: [3, 6, 10]
        System.out.println(Arrays.toString(outras));

        // Percurso indexado: acesso e modificação por posição
        int soma = 0;
        for (int i = 0; i &lt; notas.length; i++) {
            soma += notas[i];       // length é CAMPO em arrays
        }
        System.out.println("Média: " + (soma / (double) notas.length));

        // Matriz de arrays (linhas podem ter tamanhos diferentes!)
        int[][] tabuleiro = {{1, 2}, {3, 4}};
        System.out.println(tabuleiro[1][0]); // segunda linha, primeira coluna = 3
    }
}</pre>
<p>Pense no array como um trem de vagões numerados já engatados: achar o vagão 7 é instantâneo porque você conta a partir da locomotiva, mas acrescentar um vagão no meio exige desengatar e reengatar tudo. É exatamente essa a troca que a aula quantifica: leitura aleatória rápida, escrita posicional cara.</p>
<h2>ArrayList e generics: cresce sozinho, sem perder o tipo</h2>
<p><code>ArrayList</code> é um array dinâmico embutido na biblioteca padrão: quando enche, aloca um vetor maior — tipicamente o dobro — e copia os elementos, o que torna o <code>add</code> no fim O(1) amortizado. A API é orientada a operações de coleção: <code>add</code>, <code>remove</code>, <code>get</code>, <code>size()</code> (método, não campo, nas listas). Com generics, <code>ArrayList&lt;String&gt;</code> só aceita texto: tentar inserir um inteiro é erro de compilação, não surpresa em produção. Tipos primitivos não têm lugar em generics — <code>ArrayList&lt;Integer&gt;</code> usa a classe embrulho (wrapper) <code>Integer</code>, com autoboxing automático na inserção e desempacotamento na leitura.</p>
<pre>import java.util.ArrayList;
import java.util.List;

public class Nomes {
    public static void main(String[] args) {
        // Declarar pela INTERFACE (List), instanciar pela classe:
        List&lt;String&gt; nomes = new ArrayList&lt;&gt;();
        nomes.add("Ana");          // fim: O(1) amortizado
        nomes.add("Bruno");
        nomes.add(1, "Carla");     // meio: insere e desloca = O(n)
        nomes.remove("Bruno");     // remove por valor = O(n)
        System.out.println(nomes.size());       // 2
        System.out.println(nomes.get(0));       // "Ana"
        System.out.println(nomes.contains("Ana")); // true

        // List.of cria lista IMUTÁVEL (Java 9+): ótima p/ constantes
        List&lt;Integer&gt; fixos = List.of(1, 2, 3);
        // fixos.add(4); // UnsupportedOperationException em runtime

        for (String n : nomes) {   // for aprimorado: só leitura
            System.out.println(n);
        }
    }
}</pre>
<div class="tip">💡 Declare variáveis com o tipo da interface (<code>List&lt;String&gt;</code>) e instancie a implementação (<code>new ArrayList&lt;&gt;()</code>): amanhã você troca a implementação sem tocar no código que usa a lista.</div>
<h2>Streams: do loop imperativo ao pipeline declarativo</h2>
<p>Uma <em>stream</em> Java 8+ é um pipeline de três atos: uma fonte (coleção, array, faixa gerada), operações intermediárias preguiçosas (<code>filter</code>, <code>map</code>, <code>sorted</code>, <code>distinct</code>) que apenas montam o encanamento, e uma operação terminal (<code>sum</code>, <code>collect</code>, <code>forEach</code>, <code>count</code>) que dispara a execução. A preguiça é uma feature: o filtro pode descartar itens antes do mapeamento custoso, e terminais como <code>findFirst</code> param na primeira resposta. Lambdas (<code>n -&gt; n % 2 == 0</code>) e referências a métodos (<code>String::toUpperCase</code>) são a notação compacta para essas etapas.</p>
<pre>import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class StreamsBasico {
    public static void main(String[] args) {
        List&lt;Integer&gt; numeros = Arrays.asList(1, 2, 3, 4, 5, 6);

        // Pares, dobrados e somados: 2 + 4 + 6 = 12... 
        int somaParesDobrado = numeros.stream()
            .filter(n -&gt; n % 2 == 0)        // intermediária: só pares
            .map(n -&gt; n * 2)                // intermediária: dobra
            .mapToInt(Integer::intValue)    // Stream&lt;Integer&gt; -&gt; IntStream
            .sum();                         // terminal: executa tudo
        System.out.println(somaParesDobrado); // 24

        List&lt;String&gt; palavras = List.of("java", "Stream", "api");
        List&lt;String&gt; maiusculas = palavras.stream()
            .map(String::toUpperCase)       // referência a método
            .collect(Collectors.toList());  // terminal: materializa
        System.out.println(maiusculas);

        // Debugável: quebre em variáveis quando o pipeline crescer
        long total = numeros.stream().filter(n -&gt; n &gt; 2).count();
        System.out.println("Maiores que 2: " + total); // 4
    }
}</pre>
<h2>Quando usar cada ferramenta</h2>
<p>Regra prática: array para memória contígua, desempenho bruto e estruturas numéricas (a aula de JVM volta a isso); <code>ArrayList</code> para coleção mutável genérica com acesso por posição; <code>List.of(...)</code> para constantes imutáveis; streams para transformar, filtrar e agregar com intenção legível — mas sem forçar pipelines gigantescas. Um pipeline com mais de quatro ou cinco etapas, ou com lógica que precisa de variáveis intermediárias, costuma ficar mais claro como loop nomeado ou método auxiliar. Stream também não serve para modificar a coleção fonte durante o percurso: é pipeline de leitura e transformação, com coleta ao final.</p>
<div class="tip">⚠ Erro comum: confundir <code>length</code> (campo, em arrays) com <code>size()</code> (método, em coleções) e tentar declarar <code>List&lt;int&gt;</code>. Generics exigem wrappers — <code>List&lt;Integer&gt;</code> — e listas criadas com <code>List.of</code> são imutáveis: <code>add</code> nelas lança exceção em tempo de execução.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um array de 5 notas, calcule média, maior e menor valor com um único loop indexado e depois ordene uma cópia com <code>Arrays.sort</code> sem alterar o original.</li>
<li>Crie uma <code>List&lt;String&gt;</code> mutável de tarefas, adicione no fim, insira no início, remova por valor e imprima o resultado com <code>toString</code> da lista.</li>
<li>Com streams, filtre os números pares de 1 a 20, eleve ao quadrado, some e compare com o mesmo cálculo feito com <code>for</code>; anote qual versão você achou mais legível e por quê.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Arrays têm tamanho fixo e acesso O(1); inserção no meio custa O(n) pelo deslocamento.</li>
<li><code>Arrays.sort</code>, <code>toString</code> e <code>binarySearch</code> resolvem ordenação, exibição e busca em vetores prontos.</li>
<li><code>ArrayList</code> cresce com realocação e cópia; o custo amortizado do <code>add</code> no fim é O(1).</li>
<li>Generics trocam erro de tempo de execução por erro de compilação — e exigem classes wrapper para primitivos.</li>
<li>Streams são pipelines preguiçosas: intermediárias montam, a terminal executa.</li>
<li><code>List.of</code> cria coleções imutáveis ideais para constantes; <code>length</code> é de array, <code>size()</code> é de coleção.</li>
</ul>`,

'jv-4': `<p><strong>Nesta aula, você vai aprender</strong> a modelar objetos do jeito Java: classes com campos encapsulados, construtores, getters, métodos com validação, herança com <code>super</code>, polimorfismo por sobrescrita, classes abstratas e interfaces como contratos. Isso importa porque é aqui que código deixa de ser um amontoado de variáveis soltas e passa a ser um domínio: quem guarda o saldo é a conta, quem decide se pode sacar é a conta — o resto do programa apenas conversa com ela.</p>
<h2>Classe, objeto e encapsulamento: quem guarda o estado decide</h2>
<p>Uma classe é o molde; um objeto é a instância construída a partir dele, com seus próprios valores em cada campo. Encapsular significa declarar campos <code>private</code> e expor apenas operações que fazem sentido: ninguém deve fazer <code>conta.saldo = -500</code> de fora porque o campo nem é acessível. O construtor estabelece as invariantes no nascimento do objeto — titular não nulo, saldo inicial não negativo — e o método <code>this</code> desambigua campo e parâmetro de mesmo nome. Campos <code>final</code> travam reatribuição após o construtor: ótimos para identidade e configurações imutáveis.</p>
<pre>public class ContaBancaria {
    private double saldo;          // encapsulado: só esta classe mexe
    private final String titular;  // final: definido uma vez, no construtor

    // Construtor: garante invariantes desde o nascimento do objeto
    public ContaBancaria(String titular, double saldoInicial) {
        if (titular == null || titular.isBlank()) {
            throw new IllegalArgumentException("Titular inválido");
        }
        if (saldoInicial &lt; 0) {
            throw new IllegalArgumentException("Saldo inicial negativo");
        }
        this.titular = titular;  // this.x = campo; x = parâmetro
        this.saldo = saldoInicial;
    }

    public double getSaldo() { return saldo; }       // somente leitura
    public String getTitular() { return titular; }

    public void depositar(double valor) {
        if (valor &lt;= 0) throw new IllegalArgumentException("Depósito inválido");
        saldo += valor;
    }

    // Retorna false quando não há saldo: alternativa booleana à exceção
    public boolean sacar(double valor) {
        if (valor &lt;= 0 || valor &gt; saldo) return false;
        saldo -= valor;
        return true;
    }

    // Canal protegido p/ subclasses alterarem com segurança:
    protected void creditar(double valor) { saldo += valor; }
    protected double saldoInterno() { return saldo; }

    @Override
    public String toString() {
        return "Conta de " + titular + ": R$ " + String.format("%.2f", saldo);
    }
}</pre>
<p>Note a sutileza de projeto: um domínio rico <em>valida na borda</em> (construtor e métodos públicos) e mantém o interior consistente. Isso é encapsulamento de verdade, não apenas a palavra <code>private</code>: cada método público é uma promessa de que, depois dele, o objeto continua válido.</p>
<h2>Herança e polimorfismo: especializar sem duplicar</h2>
<p>Herança modela a relação <em>é-um</em>: <code>ContaPoupanca</code> é uma <code>ContaBancaria</code> com regra extra de juros. A subclasse chama <code>super(...)</code> na primeira linha do seu construtor para inicializar a parte herdada — Java exige essa chamada e proíbe outra antes dela, garantindo que nenhum objeto exista com a base quebrada. Sobrescrever (<code>@Override</code>) um método troca o comportamento mantendo a assinatura: o chamador que segura uma referência do tipo base recebe, em tempo de execução, o método da classe concreta. Isso se chama despacho virtual e é a essência do polimorfismo.</p>
<pre>public class ContaPoupanca extends ContaBancaria {
    private final double juros; // taxa fracionária, ex.: 0.01 = 1%

    public ContaPoupanca(String titular, double saldo, double juros) {
        super(titular, saldo); // PRIMEIRA linha: inicializa a base
        this.juros = juros;
    }

    // Método NOVO da subclasse: usa o canal protegido, sem violar
    // o encapsulamento (saldo continua private na classe-mãe)
    public void renderJuros() {
        creditar(saldoInterno() * juros);
    }

    // Sobrescrita: depósito em poupança rende bônus imediato
    @Override
    public void depositar(double valor) {
        super.depositar(valor);            // valida e credita na base
        creditar(valor * juros);           // comportamento estendido
    }
}

// Uso polimórfico: o tipo da referência é o contrato, o objeto decide
ContaBancaria conta = new ContaPoupanca("Beatriz", 1000, 0.01);
conta.depositar(500); // executa ContaPoupanca.depositar
System.out.println(conta); // toString herdado: saldo 1505.00</pre>
<div class="tip">💡 Prefira composição a herança em hierarquias profundas: uma classe pode implementar várias interfaces, mas herda de uma só. Herde quando o “é-um” é real e estável; componha quando é apenas “usa-um”.</div>
<h2>Classe abstrata e interface: molde parcial versus contrato puro</h2>
<p>Uma classe <code>abstract</code> pode misturar métodos completos com métodos abstratos sem corpo, que obrigam cada subclasse a implementá-los — o compilador impede instanciar a classe abstrata. É o molde de uma família: uma <code>Forma</code> sabe desenhar, mas só o <code>Circulo</code> sabe calcular sua própria área. Já uma <code>interface</code> declara um contrato de capacidades sem estado próprio (em Java moderno pode ter métodos <code>default</code> e <code>static</code>): qualquer classe, de qualquer família, pode assinar esse contrato. A regra de bolso oficial: <em>herança simples</em> de classes, <em>múltiplas</em> interfaces.</p>
<pre>public abstract class Forma {
    // Sem corpo: cada subclasse É obrigada a implementar
    public abstract double area();

    // Com corpo: comportamento comum herdado por todas
    public void desenhar() {
        System.out.println("Desenhando " + getClass().getSimpleName()
            + " de área " + area());
    }
}

public class Circulo extends Forma {
    private final double raio;
    public Circulo(double raio) { this.raio = raio; }
    @Override public double area() { return Math.PI * raio * raio; }
}

public interface Transportavel {
    void transportar(); // contrato puro: quem assina, sabe transportar
}

public class Caixa implements Transportavel {
    @Override public void transportar() {
        System.out.println("Caixa empilhada no caminhão");
    }
}</pre>
<h2>equals, hashCode e toString: o trio que o domínio exige</h2>
<p>Objetos guardam identidade: dois objetos com os mesmos dados não são <code>==</code> um ao outro, porque <code>==</code> compara referências. Quando a igualdade deve ser <em>por valor</em> — dois pedidos com mesmo número são o mesmo pedido — sobrescreva <code>equals</code> e <code>hashCode</code> usando exatamente os mesmos campos, senão coleções baseadas em hash (aula <code>jv-5</code>) quebram silenciosamente. <code>toString</code>, por sua vez, é o cartão de visita legível do objeto em logs e mensagens; sobrescrevê-lo com formatação cuidadosa economiza horas de depuração.</p>
<div class="tip">⚠ Erro comum: acessar campo <code>private</code> da classe-mãe a partir da subclasse — não compila. A saída correta é o canal <code>protected</code> (método ou campo) projetado pela base, não transformar tudo em <code>public</code> nem transformar encapsulamento em getter/setter para qualquer coisa.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie <code>Produto</code> com nome, preço em centavos (<code>long</code>) e estoque encapsulados; métodos <code>comprar</code> e <code>repor</code> validam quantidades e nunca deixam o estoque negativo.</li>
<li>Estenda <code>Produto</code> para <code>ProdutoPerecivel</code> com validade: sobrescreva o método de venda para recusar item vencido e documente o que muda em relação à base.</li>
<li>Modele uma interface <code>Exportavel</code> com <code>exportar()</code>, implemente-a em duas classes não relacionadas e demonstre o polimorfismo chamando-a por uma lista de objetos heterogêneos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Encapsulamento protege invariantes: campo <code>private</code>, validação no construtor e nos métodos públicos.</li>
<li><code>this</code> desambigua campo e parâmetro; <code>final</code> trava reatribuição após a construção.</li>
<li>Herança exige <code>super(...)</code> como primeira linha; subclasse acessa a base por métodos <code>protected</code> bem desenhados.</li>
<li>Sobrescrita com <code>@Override</code> ativa o despacho virtual: a referência é do tipo base, o comportamento é do objeto concreto.</li>
<li>Classe abstrata mistura comportamento comum com obrigações; interface é contrato puro de capacidades, múltiplo por natureza.</li>
<li><code>equals</code>/<code>hashCode</code> coerentes e <code>toString</code> legível são parte do contrato público de qualquer classe de domínio.</li>
</ul>`,

'jv-5': `<p><strong>Nesta aula, você vai aprender</strong> a usar o Collections Framework com critério: a divisão entre <code>List</code>, <code>Set</code>, <code>Map</code> e <code>Queue</code>, o trabalho diário com <code>HashMap</code> e <code>HashSet</code> e o critério para escolher a implementação certa antes de qualquer otimização prematura. Isso importa porque a estrutura errada transforma uma operação O(1) em O(n) silencioso — e sistemas reais vivem ou morrem justamente nessas operações repetidas milhões de vezes por dia.</p>
<h2>O mapa do framework: quatro famílias, decisões diferentes</h2>
<p>A biblioteca padrão organiza coleções em interfaces com contratos claros, e cada implementação troca garantias por custo. <code>List</code> é sequência ordenada por posição, com duplicatas permitidas — pense em fila de tarefas com índice. <code>Set</code> é conjunto sem duplicatas, orientado a pertinência rápida. <code>Map</code> associa chaves únicas a valores, orientado a busca por chave. <code>Queue</code> e <code>Deque</code> são filas de entrada e saída em extremidades, base de escalonadores e filas de processamento. Programar pela interface — declarar <code>Map&lt;String,Integer&gt;</code> e instanciar <code>new HashMap&lt;&gt;()</code> — permite trocar a implementação quando o perfil de uso mudar, sem reescrever quem consome.</p>
<pre>// As quatro famílias e suas implementações usuais:
// List  -&gt; ArrayList (vetor dinâmico), LinkedList (nós encadeados)
// Set   -&gt; HashSet (hash, sem ordem), TreeSet (ordenado, O(log n))
// Map   -&gt; HashMap (hash), TreeMap (ordenado por chave)
// Queue -&gt; ArrayDeque (dois lados), PriorityQueue (por prioridade)

import java.util.HashMap;
import java.util.Map;

public class Idades {
    public static void main(String[] args) {
        Map&lt;String, Integer&gt; idades = new HashMap&lt;&gt;();
        idades.put("Ana", 30);     // insere ou substitui pela chave
        idades.put("Bruno", 25);
        idades.put("Ana", 31);     // mesma chave: SUBSTITUI o valor
        System.out.println(idades.get("Ana"));          // 31
        System.out.println(idades.containsKey("Ana"));// true
        System.out.println(idades.getOrDefault("Caio", 0)); // 0, sem null
        System.out.println(idades.size());              // 2

        // Percurso completo: entrySet expõe pares chave-valor
        for (Map.Entry&lt;String, Integer&gt; e : idades.entrySet()) {
            System.out.println(e.getKey() + " = " + e.getValue());
        }
        // Materialização de chaves: keySet() devolve visão, não cópia
        idades.keySet().forEach(System.out::println);
    }
}</pre>
<h2>HashMap por dentro do uso: chave, valor e ausência segura</h2>
<p>Um <code>HashMap</code> localiza o valor calculando o <code>hashCode</code> da chave e comparando com <code>equals</code>: por isso o contrato é sagrado — objetos iguais por <code>equals</code> <em>precisam</em> ter o mesmo <code>hashCode</code>, e campos mutáveis não devem participar da chave. <code>get</code> devolve <code>null</code> tanto para chave ausente quanto para valor nulo gravado; a saída madura é <code>getOrDefault</code>, <code>containsKey</code> antes de ler ou, em retornos de método, <code>Optional</code> (aula <code>jv-10</code>). Aliás, um erro clássico é desempacotar o <code>Integer</code> de um <code>get</code> ausente direto em <code>int</code>: o unboxing de <code>null</code> explode em <code>NullPointerException</code>.</p>
<pre>import java.util.HashMap;
import java.util.Map;

public class Contagem {
    public static void main(String[] args) {
        Map&lt;String, Integer&gt; freq = new HashMap&lt;&gt;();
        String[] textos = {"sol", "lua", "sol", "mar", "sol"};

        // Padrão merge: conta sem ifs repetidos (Java 8+)
        for (String t : textos) {
            freq.merge(t, 1, Integer::sum); // soma 1 ou cria com 1
        }
        freq.forEach((palavra, n) -&gt; System.out.println(palavra + ": " + n));

        // computeIfAbsent: cache preguiçoso sob demanda
        Map&lt;String, String&gt; cache = new HashMap&lt;&gt;();
        String valor = cache.computeIfAbsent("chave",
            k -&gt; "valor-" + k.toUpperCase());
        System.out.println(valor); // "valor-CHAVE"
    }
}</pre>
<h2>HashSet, unicidade e ordem quando ela importa</h2>
<p><code>HashSet</code> guarda elementos únicos: repetir um <code>add</code> é no-op silencioso, ideal para deduplicar identificadores que chegam de um fluxo sujo. Quando a ordem de inserção precisa sobreviver — relatórios que devem seguir a ordem de leitura — <code>LinkedHashSet</code> mantém a sequência pagando um pouco de memória. Quando a ordem natural ou um comparador manda no percurso, <code>TreeSet</code> e <code>TreeMap</code> ordenam a cada operação em O(log n), aceitáveis em conjuntos moderados e indispensáveis em faixas e intervalos.</p>
<pre>import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.TreeSet;

public class Unicidade {
    public static void main(String[] args) {
        Set&lt;String&gt; unicos = new HashSet&lt;&gt;();
        unicos.add("A");
        unicos.add("A");  // duplicata ignorada silenciosamente
        unicos.add("B");
        System.out.println(unicos.size());        // 2
        System.out.println(unicos.contains("A")); // true

        // Ordem de inserção preservada:
        Set&lt;String&gt; ordenadosPorChegada = new LinkedHashSet&lt;&gt;();
        ordenadosPorChegada.add("zeta");
        ordenadosPorChegada.add("alfa");
        System.out.println(ordenadosPorChegada); // [zeta, alfa]

        // Ordem natural (alfabética) mantida pela árvore:
        Set&lt;String&gt; alfabetica = new TreeSet&lt;&gt;(ordenadosPorChegada);
        System.out.println(alfabetica);          // [alfa, zeta]
    }
}</pre>
<div class="tip">💡 Escolha pela operação dominante: acesso por posição pede <code>ArrayList</code>; pertinência rápida pede <code>HashSet</code>; busca por chave pede <code>HashMap</code>; qualquer coisa ordenada pede a família <code>Tree</code>. Nomeie a estrutura pela pergunta que o programa mais faz.</div>
<h2>Erros de uso que custam caro em produção</h2>
<p>Quatro erros se repetem em code reviews. Primeiro: modificar a coleção durante o percurso com o <code>for</code> aprimorado lança <code>ConcurrentModificationException</code>; colete os itens a remover e apague depois, ou use um <code>Iterator</code> com <code>remove</code>. Segundo: usar objeto mutável como chave de <code>HashMap</code> — se um campo do <code>hashCode</code> mudar, a chave “some” no meio do mapa. Terceiro: comparar <code>Integer</code> com <code>==</code> fora da faixa de cache (-128 a 127) e obter falso em runtime. Quarto: esquecer que <code>Map.of</code> e <code>Set.of</code> criam coleções imutáveis e sem <code>null</code> — excelentes para constantes, fatais para código que precisa mutar.</p>
<div class="tip">⚠ Erro comum: guardar a visão retornada por <code>keySet()</code> achando que é uma cópia. Ela é uma visão viva do mapa: muda quando o mapa muda, e alterar a visão altera o mapa. Precisa de foto estável? Copie para uma nova coleção.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Conte a frequência de palavras de uma frase com <code>HashMap.merge</code> e imprima o resultado ordenado por frequência decrescente usando <code>TreeMap</code> ou ordenação da lista de entradas.</li>
<li>Deduplique uma lista de e-mails com <code>HashSet</code>, depois repita preservando a ordem de primeira aparição com <code>LinkedHashSet</code> e compare as saídas.</li>
<li>Reproduza o erro de modificar uma lista durante um <code>for-each</code>, observe a exceção e reescreva a remoção usando <code>removeIf</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>List</code> é posição, <code>Set</code> é unicidade, <code>Map</code> é chave-valor e <code>Queue</code> é extremidade: a interface já anuncia a pergunta dominante.</li>
<li>Em <code>HashMap</code>, <code>put</code> substitui valor por chave; <code>getOrDefault</code> e <code>merge</code> evitam <code>null</code> e unboxing acidental.</li>
<li>O contrato <code>equals</code>/<code>hashCode</code> sustenta todas as estruturas hash — violá-lo faz chaves desaparecerem.</li>
<li><code>HashSet</code> deduplica, <code>LinkedHashSet</code> preserva chegada, <code>TreeSet</code>/<code>TreeMap</code> mantêm ordem a custo logarítmico.</li>
<li>Não mutar coleção durante o percurso; visões <code>keySet()</code> são vivas, não cópias.</li>
<li>Programe pela interface: declarar <code>Map</code> e instanciar <code>HashMap</code> torna a troca de implementação trivial.</li>
</ul>`,

'jv-6': `<p><strong>Nesta aula, você vai aprender</strong> a tratar falhas sem perder o controle: <code>try/catch/finally</code>, a diferença entre exceções verificadas e não verificadas, lançar exceções com contexto, <em>try-with-resources</em> para fechamento automático e uma introdução honesta a <code>Optional</code>. Isso importa porque todo programa encontra disco cheio, rede fora do ar e entrada malformada — a diferença entre um sistema confiável e um relatório de stack trace é exatamente o desenho desse tratamento.</p>
<h2>O fluxo de uma exceção: do ponto da falha ao tratador</h2>
<p>Quando algo dá errado, a JVM empilha uma <em>exceção</em>: um objeto com mensagem e a pilha de chamadas que levaram até ali. A execução abandona o bloco atual e procura o <code>catch</code> compatível mais próximo; sem tratador, o método termina e a exceção sobe para quem chamou, até <code>main</code> encerrar o programa. O bloco <code>finally</code> executa sempre — caminho normal, erro tratado ou exceção propagando — e por isso historicamente guardou limpeza de recursos; hoje o <em>try-with-resources</em> assume esse papel. Capturar do mais específico para o mais geral é obrigatório: um <code>catch (Exception)</code> antes de <code>catch (ArithmeticException)</code> nem compila.</p>
<pre>public class Divisao {
    public static void main(String[] args) {
        int[] valores = {10, 0, 5};
        for (int v : valores) {
            try {
                int r = 100 / v;          // v = 0 explode aqui
                System.out.println("100/" + v + " = " + r);
            } catch (ArithmeticException e) {
                // específico primeiro: mensagem + causa disponíveis
                System.out.println("Divisão por zero evitada: " + e.getMessage());
            } finally {
                System.out.println("Tentativa concluída (sempre executa)");
            }
        }
        // NullPointerException é irmã silenciosa: guarde com Optional
        String texto = null;
        int tamanho =java.util.Optional.ofNullable(texto).map(String::length).orElse(-1);
        System.out.println("Tamanho seguro: " + tamanho); // -1, sem explosão
        System.out.println("Programa sobreviveu às falhas");
    }
}</pre>
<h2>Checked versus unchecked: quem deve prever o erro?</h2>
<p>Exceções <strong>verificadas</strong> (checked), filhas de <code>Exception</code> que não passam por <code>RuntimeException</code> — <code>IOException</code>, <code>SQLException</code> — obrigam o compilador a exigir <code>try/catch</code> ou cláusula <code>throws</code>: são falhas previsíveis do mundo externo que o chamador precisa decidir como tratar. Exceções <strong>não verificadas</strong> (unchecked), filhas de <code>RuntimeException</code> — <code>NullPointerException</code>, <code>IllegalArgumentException</code>, <code>IndexOutOfBoundsException</code> — sinalizam bugs de lógica: o conserto é no código, não em um <code>catch</code> genérico que mascara o problema. <code>Error</code> e suas filhas (<code>OutOfMemoryError</code>, <code>StackOverflowError</code>) ficam fora de <code>catch</code> de negócio: indicam máquina virtual comprometida.</p>
<pre>import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Leitura {
    // throws avisa: "pode falhar com IOException; decida quem chama"
    public static String lerPrimeiraLinha(Path caminho) throws IOException {
        // Files.readString lança IOException CHECKED: não some sozinha
        String conteudo = Files.readString(caminho);
        return conteudo.lines().findFirst().orElse("");
    }

    public static void main(String[] args) {
        try {
            System.out.println(lerPrimeiraLinha(Path.of("dados.txt")));
        } catch (IOException e) {
            // Tratamento na borda: sistema continua operando
            System.out.println("Arquivo indisponível: " + e.getMessage());
        }
    }
}</pre>
<h2>Lançar exceções com contexto, não com texto solto</h2>
<p>Um bom <code>throw</code> carrega três coisas: o tipo certo, a mensagem com os valores concretos que falharam e, quando embrulha outra exceção, a <em>causa</em> encadeada no construtor. Exceções personalizadas estendem <code>RuntimeException</code> quando a falha é de regra de negócio recuperável apenas pela camada que conhece o contexto. Capture-se o específico, registre-se com log completo e traduza-se na borda para o usuário — nunca exponha stack trace cru em uma interface.</p>
<pre>public class SaldoInsuficienteException extends RuntimeException {
    private final double saldo;
    private final double valorTentado;

    public SaldoInsuficienteException(double saldo, double valorTentado) {
        super("Saldo " + saldo + " insuficiente para " + valorTentado);
        this.saldo = saldo;
        this.valorTentado = valorTentado;
    }
    public double getSaldo() { return saldo; }
    public double getValorTentado() { return valorTentado; }
}

public class ContaSegura {
    private double saldo;
    public void sacar(double valor) {
        if (valor &gt; saldo) {
            throw new SaldoInsuficienteException(saldo, valor); // contexto rico
        }
        saldo -= valor;
    }
}</pre>
<h2>Try-with-resources: fechar mesmo quando tudo explode</h2>
<p>Recursos como <code>Scanner</code>, streams e writers implementam <code>AutoCloseable</code>: na declaração do <code>try</code>, a JVM fecha cada um ao sair do bloco — com sucesso, com exceção ou com o que for — e registra exceções suprimidas em vez de perdê-las. É o substituto moderno do <code>finally</code> com <code>close()</code> manual, que esquecia de fechar no caminho da exceção. Combine com captura específica e o programa ganha limpeza determinística sem boilerplate.</p>
<pre>import java.io.BufferedWriter;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Gravacao {
    public static void main(String[] args) throws java.io.IOException {
        Path destino = Path.of("saida.txt");
        // Dois recursos num try-with-resources: fecham em ordem inversa
        try (Scanner sc = new Scanner(System.in);
             BufferedWriter w = Files.newBufferedWriter(destino)) {
            System.out.print("Digite uma linha: ");
            String linha = sc.nextLine();
            w.write(linha); // flush/close automáticos ao sair do bloco
        } // se read falhar, w ainda fecha: eis a garantia
        System.out.println("Gravado em " + destino.toAbsolutePath());
    }
}</pre>
<div class="tip">💡 Se um recurso implementa <code>AutoCloseable</code> e você abriu num método, ele pertence a um <code>try-with-resources</code>. Feche no escopo mais curto possível e nunca guarde em campo sem dono claro.</div>
<div class="tip">⚠ Erro comum: <code>catch (Exception e) {}</code> vazio ou só com <code>printStackTrace</code> no meio do domínio. Isso engole falhas, apaga contexto e transforma erro recuperável em corrupção silenciosa — capture o tipo específico, registre e decida: recuperar, traduzir ou propagar.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Divida um vetor de inteiros por outro vetor elemento a elemento tratando <code>ArithmeticException</code> e <code>ArrayIndexOutOfBoundsException</code> separadamente.</li>
<li>Crie a exceção <code>EstoqueInsuficienteException</code> com produto, pedido e disponível, lance-a em um método de venda e trate-a imprimindo os três valores.</li>
<li>Reescreva um <code>finally</code> com <code>close()</code> manual usando try-with-resources e provoque uma exceção dentro do bloco para confirmar que o arquivo fecha mesmo assim.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Exceção abandona o bloco e procura o <code>catch</code> compatível mais próximo, do específico ao geral.</li>
<li>Checked vêm do mundo externo e o compilador força tratamento; unchecked são bugs de lógica a corrigir no código.</li>
<li><code>finally</code> sempre executa, mas try-with-resources é o dono moderno do fechamento de recursos.</li>
<li>Exceção bem lançada carrega tipo certo, valores concretos e causa encadeada quando embrulha outra.</li>
<li><code>Optional</code> substitui <code>null</code> acidental em retornos, tornando a ausência explícita no tipo.</li>
<li>Nunca capture <code>Exception</code> genérica vazia: registre, traduza na borda ou propague com contexto.</li>
</ul>`,

'jv-7': `<p><strong>Nesta aula, você vai aprender</strong> o Collections Framework por dentro: a hierarquia de interfaces, as trocas reais entre <code>ArrayList</code> e <code>LinkedList</code>, o funcionamento interno do <code>HashMap</code> (hash, espalhamento, buckets que viram árvores e resize), a equivalência entre <code>HashSet</code> e <code>HashMap</code> e a diferença prática entre <code>Comparable</code> e <code>Comparator</code>. Isso importa porque entrevista técnica e otimização de performance cobram exatamente esse modelo interno — e porque bugs de <code>equals/hashCode</code> só são diagnosticáveis com ele.</p>
<h2>A hierarquia completa: Iterable, Collection, Map</h2>
<p>Tudo começa em <code>Iterable</code>, a promessa de poder percorrer elemento a elemento com um <code>Iterator</code>. <code>Collection</code> especializa com tamanho, pertinência e operações em massa; <code>List</code> adiciona posição e duplicatas; <code>Set</code> remove duplicatas e enfraquece a ordem; <code>Queue</code>/<code>Deque</code> organizam extremidades. <code>Map</code> fica de fora dessa árvore porque seu elemento natural é um <em>par</em> chave-valor, não um item: suas visões <code>keySet</code>, <code>values</code> e <code>entrySet</code> são coleções de apoio. A diagramação mental é a tabela de decisão do engenheiro antes de escrever a primeira linha.</p>
<pre>// Hierarquia essencial (nomes de interfaces em destaque):
// Iterable
//  └─ Collection
//      ├─ List (ordenada, duplicada): ArrayList, LinkedList
//      ├─ Set  (única): HashSet, LinkedHashSet, TreeSet
//      └─ Queue/Deque: ArrayDeque, PriorityQueue, LinkedList
// Map (paralela): HashMap, LinkedHashMap, TreeMap, Hashtable

import java.util.*;

public class Hierarquia {
    public static void main(String[] args) {
        Collection&lt;String&gt; qualquer = new ArrayList&lt;&gt;();
        qualquer.add("x");
        qualquer.add("x"); // List aceita: [x, x]

        Set&lt;String&gt; unico = new HashSet&lt;&gt;(qualquer);
        System.out.println(unico); // [x] — deduplicado no construtor

        Map&lt;String, Integer&gt; mapa = new HashMap&lt;&gt;();
        mapa.put("x", 1);
        // entrySet é a visão de PARES que alimenta for-each e streams
        for (Map.Entry&lt;String, Integer&gt; par : mapa.entrySet()) {
            System.out.println(par.getKey() + " -&gt; " + par.getValue());
        }
    }
}</pre>
<h2>ArrayList versus LinkedList: cache vence a teoria</h2>
<p>Nos livros, <code>LinkedList</code> inserção no meio é O(1) e <code>ArrayList</code> é O(n). Na máquina real, o <code>ArrayList</code> guarda elementos contíguos em um vetor: o processador lê de cache, a cópia de deslocamento é um <code>memmove</code> em C ultrarrápido e o acesso é direto. A <code>LinkedList</code> espalha nós pelo heap, cada salto é um desencontro de cache e o ganho assintótico raramente compensa fora de inserções massivas com iterador posicionado. A recomendação profissional contemporânea é <code>ArrayList</code> como padrão e <code>ArrayDeque</code> quando o trabalho é nas extremidades — a <code>LinkedList</code> sobrevive como implementação de <code>Deque</code>/<code>List</code> didática e em casos raros de iteração com remoção frequente.</p>
<pre>import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

public class Escolha {
    public static void main(String[] args) {
        List&lt;Integer&gt; numeros = new ArrayList&lt;&gt;();
        for (int i = 0; i &lt; 5; i++) numeros.add(i); // fim: amortizado O(1)
        numeros.add(0, -1);  // meio: desloca o vetor (memmove rápido)
        System.out.println(numeros.get(3)); // acesso direto O(1)

        // Trabalho nas extremidades = Deque, não LinkedList:
        Deque&lt;String&gt; fila = new ArrayDeque&lt;&gt;();
        fila.addFirst("chegou por último, sai primeiro");
        fila.addLast("entra no fim da fila");
        System.out.println(fila.removeFirst()); // consome a frente
        System.out.println(fila);               // resta o elemento final
    }
}</pre>
<h2>HashMap internamente: hash, índice, colisão e resize</h2>
<p>Quatro mecanismos explicam 90% das perguntas de entrevista. Primeiro, <code>hashCode</code> da chave é <em>espalhado</em> combinando os bits altos com os baixos (<code>h ^ (h &gt;&gt;&gt; 16)</code>), para que chaves que diferem nos bits altos não caiam no mesmo lugar. Segundo, o índice do bucket é <code>(capacidade - 1) &amp; hash</code> — por isso a capacidade é sempre potência de dois e a operação é uma máscara rápida. Terceiro, colisões viram lista encadeada no bucket; a partir de 8 colisões e capacidade mínima de 64, a lista vira <em>árvore rubro-negra</em>, degradando de O(n) para O(log n) no pior caso. Quarto, ao atingir o load factor 0,75, o mapa <em>redimensiona</em> dobrando a capacidade e redistribuindo cada entrada — custo amortizado O(1) por inserção.</p>
<pre>import java.util.HashMap;
import java.util.Map;
import java.util.Objects;

public class HashInterno {
    // Chave correta: equals e hashCode usam EXATAMENTE os mesmos campos
    record Usuario(String email) {
        // record já gera equals/hashCode por valor — adote em DTOs
    }

    public static void main(String[] args) {
        Map&lt;Usuario, Integer&gt; visitas = new HashMap&lt;&gt;();
        visitas.put(new Usuario("ana@exemplo.com"), 3);
        visitas.put(new Usuario("bia@exemplo.com"), 1);

        // Nova instância, MESMA chave lógica: encontra a entrada
        Integer n = visitas.get(new Usuario("ana@exemplo.com"));
        System.out.println(n); // 3 — equals/hashCode por valor funcionam

        // Capacidade inicial conhecida evita resizedesnecessários:
        Map&lt;String, Integer&gt; grande = new HashMap&lt;&gt;(1024, 0.75f);
        grande.put("chave", 42);
        System.out.println(grande.get("chave"));
        Objects.requireNonNull(n); // guarda contra unboxing de null
    }
}</pre>
<div class="tip">💡 Se você conhece o volume de chaves de antemão, passe a capacidade inicial ao construtor do <code>HashMap</code> — evita a redistribuição completa no meio de uma carga de trabalho de produção.</div>
<h2>HashSet é um HashMap disfarçado</h2>
<p>Internamente, <code>HashSet</code> delega tudo a um <code>HashMap</code> em que o valor é um objeto-símbolo constante: inserir no conjunto é inserir a chave no mapa. Da mesma forma, <code>TreeSet</code> delega a um <code>TreeMap</code> e <code>LinkedHashSet</code> a um <code>LinkedHashMap</code> que mantém uma lista duplamente encadeada de ordem de inserção. Entender isso elimina o mistério de por que um <code>HashSet</code> de objetos mal implementados “perde” elementos: a culpa é do contrato <code>equals/hashCode</code> exigido pelo mapa escondido.</p>
<h2>Comparable versus Comparator: uma ordem instrínseca, infinitas extrínsecas</h2>
<p>A interface <code>Comparable&lt;T&gt;</code> fixa a ordem natural da classe — o contrato que <code>TreeSet</code> e <code>Collections.sort</code> sem comparador assumem — por meio de <code>compareTo</code>, cujo sinal é o que importa: negativo, zero ou positivo. <code>Comparator&lt;T&gt;</code> é a ordem externa e substituível, hoje expressa com fábricas estáticas como <code>Comparator.comparing(...).thenComparing(...)</code> e referências a métodos. A pegadinha de consistência com <code>equals</code>: em estruturas ordenadas, dois elementos são considerados “iguais” quando o comparador devolve zero — se esse comparador ignorar um campo que <code>equals</code> considera, entradas distintas somem como duplicatas no <code>TreeSet</code>.</p>
<pre>import java.util.Comparator;
import java.util.List;
import java.util.TreeSet;

record Pessoa(String nome, int idade) {}

public class Ordenacao {
    public static void main(String[] args) {
        List&lt;Pessoa&gt; pessoas = new java.util.ArrayList&lt;&gt;(List.of(
            new Pessoa("Bruno", 30),
            new Pessoa("Ana", 25),
            new Pessoa("Ana", 31)));

        // Comparator composto: idade crescente, desempate por nome
        pessoas.sort(Comparator.comparingInt(Pessoa::idade)
                               .thenComparing(Pessoa::nome));
        System.out.println(pessoas);

        // TreeSet com comparador: ordem sem duplicata por nome
        TreeSet&lt;Pessoa&gt; porNome = new TreeSet&lt;&gt;(
            Comparator.comparing(Pessoa::nome));
        porNome.add(new Pessoa("Ana", 25));
        porNome.add(new Pessoa("Ana", 31)); // compareTo=0: tratada como duplicata!
        System.out.println(porNome.size()); // 1 — o sinal do contrato
    }
}</pre>
<div class="tip">⚠ Erro comum: implementar <code>hashCode</code> usando um campo mutável, ou esquecer um campo que entra no <code>equals</code>. Resultado: a chave é inserida num bucket e procurada em outro. A correção é usar os mesmos campos imutáveis nas duas funções — ou um <code>record</code>, que faz isso por você.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente uma classe <code>CPF</code> como chave de <code>HashMap</code> com <code>equals/hashCode</code> corretos, prove com um teste que uma nova instância encontra a entrada e depois remova um campo do <code>hashCode</code> para observar a falha.</li>
<li>Demonstre que um <code>TreeSet</code> com comparador só por nome “perde” duas pessoas de mesmo nome e corrija o comparador com <code>thenComparing</code> antes de inseri-las.</li>
<li>Compare <code>ArrayList</code> e <code>LinkedList</code> inserindo 100 mil elementos no meio com um benchmark simples por <code>System.nanoTime()</code> e explique o resultado pela localidade de cache.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>A hierarquia vai de <code>Iterable</code> a <code>List/Set/Queue</code>; <code>Map</code> é paralela, com visões de pares.</li>
<li><code>ArrayList</code> vence na prática pela contiguidade e cache; <code>ArrayDeque</code> é a escolha para extremidades.</li>
<li><code>HashMap</code> espalha o hash, usa máscara em potência de dois, árvore após 8 colisões e resize com fator 0,75.</li>
<li><code>HashSet</code> e <code>TreeSet</code> são fachadas sobre mapas — o contrato de chave é o mesmo.</li>
<li><code>Comparable</code> é a ordem intrínseca; <code>Comparator</code> compõe ordens externas sem tocar na classe.</li>
<li>Em estruturas ordenadas, comparador zero define duplicata — inconsistência com <code>equals</code> apaga elementos.</li>
</ul>`,

'jv-8': `<p><strong>Nesta aula, você vai aprender</strong> generics como sistema de tipos de verdade: por que <code>List&lt;Object&gt;</code> não é <code>List&lt;String&gt;</code>, o apagamento de tipos em tempo de execução, os curingas <code>? extends</code> e <code>? super</code> com a regra PECS e os limites práticos da linguagem. Isso importa porque generics são a ponte entre coleções seguras e APIs profissionais — bibliotecas inteiras são escritas em cima de curingas bem escolhidos, e curingas mal escolhidos são a fonte número um de confusão ao ler código Java alheio.</p>
<h2>Antes dos generics: o custo do cast em tempo de execução</h2>
<p>Sem generics, uma lista crua (<em>raw type</em>) guarda qualquer coisa e cada leitura exige um cast manual para o tipo esperado. Se alguém inseriu um inteiro onde se esperava texto, o programa compila e explode em produção com <code>ClassCastException</code> exatamente no ponto da leitura — longe do ponto do erro. Generics movem essa checagem para a compilação: <code>List&lt;String&gt;</code> simplesmente recusa um <code>Integer</code> no <code>add</code>. O preço é um conceito que você precisa aceitar: em tempo de execução os parâmetros de tipo são <em>apagados</em> (erasure); <code>List&lt;String&gt;</code> e <code>List&lt;Integer&gt;</code> são a mesma classe <code>List</code> na JVM, com casts verificados inseridos pelo compilador nos pontos de leitura.</p>
<pre>import java.util.ArrayList;
import java.util.List;

public class AntesEDepois {
    public static void main(String[] args) {
        // Legado sem generics: compila, mas quebra em runtime se misturar
        List crua = new ArrayList();
        crua.add("texto");
        crua.add(42); // aceita qualquer coisa: o perigo mora aqui
        // String s = (String) crua.get(1); // ClassCastException em runtime!

        // Com generics: o erro aparece na COMPILAÇÃO, no ponto certo
        List&lt;String&gt; textos = new ArrayList&lt;&gt;();
        textos.add("texto");
        // textos.add(42); // erro de compilação: Integer não é String
        String s = textos.get(0); // sem cast: o compilador já sabe
        System.out.println(s);

        List&lt;Integer&gt; numeros = new ArrayList&lt;&gt;();
        numeros.add(7); // autoboxing int -&gt; Integer
        System.out.println(numeros.get(0) + 1); // unboxing na soma
    }
}</pre>
<h2>Invariância: por que List de String não é List de Object</h2>
<p>Imagine aceitar <code>List&lt;String&gt;</code> onde um método pede <code>List&lt;Object&gt;</code>: dentro do método, alguém faria <code>lista.add(42)</code> acreditando poder adicionar qualquer objeto, e a lista de textos receberia um inteiro — quebra de contrato interna. Para impedir isso, Java trata parâmetros de tipo como <strong>invariantes</strong>: <code>List&lt;String&gt;</code> não é <code>List&lt;Object&gt;</code>, e <code>List&lt;Integer&gt;</code> não é <code>List&lt;Number&gt;</code>, embora <code>Integer</code> seja um <code>Number</code>. Os curingas (<em>wildcards</em>) são a válvula de flexibilidade controlada: eles dizem “algum subtipo de” ou “algum supertipo de” sem abrir mão da segurança.</p>
<h2>PECS: Produtor Estende, Consumidor Super</h2>
<p>A regra mnemônica é <strong>PECS</strong>: se a estrutura <em>produz</em> valores do tipo (você lê dela), use <code>? extends T</code>; se ela <em>consome</em> valores do tipo (você escreve nela), use <code>? super T</code>. Uma lista <code>? extends Number</code> é uma fábrica de números: você pode ler cada elemento como <code>Number</code>, mas não pode adicionar um <code>Integer</code> porque a lista concreta pode ser <code>List&lt;Double&gt;</code>. Já uma lista <code>? super Integer</code> aceita <code>Integer</code> e qualquer supertipo como destino de escrita, mas ao ler só garante <code>Object</code>. O método canônico da biblioteca combina os dois: <code>Collections.copy(destino ? super T, origem ? extends T)</code>.</p>
<pre>import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Pecs {
    // PRODUTOR: só lemos Number — aceita List de Integer, Double, etc.
    static double soma(List&lt;? extends Number&gt; lista) {
        double total = 0;
        for (Number n : lista) total += n.doubleValue(); // leitura segura
        return total;
    }

    // CONSUMIDOR: só escrevemos Integer — destino pode ser List de
    // Integer, Number ou Object
    static void preencher(List&lt;? super Integer&gt; destino, int valor, int vezes) {
        for (int i = 0; i &lt; vezes; i++) destino.add(valor); // escrita segura
    }

    public static void main(String[] args) {
        System.out.println(soma(List.of(1, 2, 3)));       // List&lt;Integer&gt;
        System.out.println(soma(Arrays.asList(1.5, 2.5)));// List&lt;Double&gt;

        List&lt;Number&gt; destino = new ArrayList&lt;&gt;();
        preencher(destino, 9, 3);              // List&lt;Number&gt; aceita Integer
        Collections.copy(destino, List.of(7, 8)); // super/extends combinados
        System.out.println(destino);
    }
}</pre>
<div class="tip">💡 Ao ler uma assinatura desconhecida, pergunte: “esta API entrega ou recebe este tipo?” Entrega → <code>? extends</code>. Recebe → <code>? super</code>. Nem um nem outro, tipo fixo da classe → parâmetro <code>T</code> nomeado.</div>
<h2>Generics em classes e métodos: parâmetros limitados</h2>
<p>Uma classe genérica <code>Box&lt;T&gt;</code> carrega seu tipo como parte do contrato, e métodos genéricos independentes declaram seu próprio <code>T</code> no lugar onde são usados. Limites superiores (<em>bounds</em>) refinam o que o compilador conhece: <code>&lt;T extends Comparable&lt;T&gt;&gt;</code> garante que todo <code>T</code> sabe se comparar consigo mesmo, permitindo algoritmos como máximo genérico com plena segurança de tipos — sem cast algum. O limite com <code>&amp;</code> combina várias capacidades: <code>T extends Number &amp; Comparable&lt;T&gt;</code> é um tipo que é número e comparável.</p>
<pre>import java.util.List;

public class GenericsAvancado {
    // Classe genérica: o tipo faz parte do estado
    static class Box&lt;T&gt; {
        private T conteudo;
        public void colocar(T item) { this.conteudo = item; }
        public T pegar() { return conteudo; }
    }

    // Método genérico com LIMITE: T se compara com T
    static &lt;T extends Comparable&lt;T&gt;&gt; T maior(List&lt;T&gt; lista) {
        T campeao = lista.get(0);
        for (T item : lista) {
            if (item.compareTo(campeao) &gt; 0) campeao = item;
        }
        return campeao;
    }

    public static void main(String[] args) {
        Box&lt;String&gt; caixa = new Box&lt;&gt;();
        caixa.colocar("presente");
        System.out.println(caixa.pegar()); // String, sem cast

        System.out.println(maior(List.of("uva", "maçã", "pera"))); // "uva"
        System.out.println(maior(List.of(3, 9, 4)));                // 9
    }
}</pre>
<h2>Limitações que você vai encontrar de verdade</h2>
<p>Por causa do apagamento: não se pode escrever <code>new T()</code> (a JVM não sabe qual construtor chamar), nem <code>new T[10]</code> (o tipo do vetor se perde), nem testar <code>instanceof List&lt;String&gt;</code> — apenas <code>instanceof List</code> cru ou com curinga. Tipos primitivos são proibidos em generics: use sempre os wrappers. Nada disso é acidente: é o custo de compatibilidade retroativa que permitiu ao Java 5 introduzir generics sem quebrar um ecossistema inteiro de código já compilado.</p>
<div class="tip">⚠ Erro comum: tentar “resolver” um erro de tipo trocando tudo para <code>List&lt;Object&gt;</code> ou tipo cru. Isso silencia o compilador e devolve o problema para o runtime. A resposta certa é quase sempre redesenhar a assinatura com o curinga correto — geralmente <code>? extends</code> na saída e <code>? super</code> na entrada.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva <code>somar(List&lt;? extends Number&gt;)</code> e prove que ele aceita listas de <code>Integer</code>, <code>Double</code> e <code>Long</code>, mas rejeita na leitura qualquer tentativa de <code>add</code>.</li>
<li>Implemente <code>preencher(List&lt;? super Integer&gt;, ...)</code> e mostre que tanto <code>List&lt;Integer&gt;</code> quanto <code>List&lt;Number&gt;</code> funcionam como destino.</li>
<li>Crie uma classe genérica <code>Par&lt;A,B&gt;</code> com <code>equals/hashCode</code> usando <code>Objects</code> e um método genérico limitado que retorna o maior elemento de uma lista comparável.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Generics movem erros de tipo da execução para a compilação; em runtime há apagamento (erasure) dos parâmetros.</li>
<li>Parâmetros de tipo são invariantes: <code>List&lt;String&gt;</code> não é <code>List&lt;Object&gt;</code>.</li>
<li>PECS: produção (leitura) pede <code>? extends T</code>; consumo (escrita) pede <code>? super T</code>.</li>
<li>Métodos genéricos com limites como <code>Comparable&lt;T&gt;</code> permitem algoritmos totalmente seguros sem casts.</li>
<li>Limites práticos: sem <code>new T()</code>, sem <code>new T[]</code>, sem <code>instanceof</code> parametrizado, sem primitivos.</li>
<li><code>Collections.copy</code> é a assinatura canônica que combina produtor e consumidor em um método só.</li>
</ul>`,

'jv-9': `<p><strong>Nesta aula, você vai aprender</strong> a desenhar exceções como parte da arquitetura: a hierarquia <code>Throwable</code>, o critério entre verificadas e não verificadas com seus críticos, exceções personalizadas com contexto rico, encadeamento de causas, exceções suprimidas no try-with-resources e os erros que a comunidade mais pune em revisão de código. Isso importa porque tratamento de erro é API pública disfarçada: cada exceção que você lança vira contrato para quem chama o seu método — e contrato mal desenhado vira suporte eterno.</p>
<h2>A hierarquia completa e o que nunca capturar</h2>
<p>No topo está <code>Throwable</code>, raiz de tudo que pode ser lançado. Um ramo é <code>Error</code>: problemas da máquina virtual como <code>OutOfMemoryError</code> e <code>StackOverflowError</code> — não são responsabilidade do seu código de negócio e capturá-los mascara uma emergência. O outro ramo é <code>Exception</code>, que se divide em <code>RuntimeException</code> (não verificadas: bugs de lógica como <code>NullPointerException</code>, <code>IllegalArgumentException</code>, <code>ClassCastException</code>) e as verificadas que o compilador vigia (<code>IOException</code>, <code>SQLException</code>, <code>InterruptedException</code>).</p>
<pre>public class HierarquiaExcecoes {
    // Método que DEMONSTRA as três famílias sem quebrar o programa:
    static void demonstrar() {
        // 1) NÃO verificada: bug de lógica — conserte o código
        try {
            int[] v = {1, 2};
            System.out.println(v[5]); // ArrayIndexOutOfBoundsException
        } catch (IndexOutOfBoundsException e) {
            System.out.println("Bug de lógica (unchecked): " + e.getMessage());
        }

        // 2) Verificada tratada na borda (detalhe no exemplo completo)
        try {
            String s = java.nio.file.Files.readString(
                java.nio.file.Path.of("nao-existe.txt"));
            System.out.println(s);
        } catch (java.io.IOException e) {
            System.out.println("Falha externa prevista (checked): "
                + e.getClass().getSimpleName());
        }

        // 3) Error: nunca capturar em regra de negócio; só observar:
        System.out.println("Error é Throwable, mas não Exception");
    }

    public static void main(String[] args) { demonstrar(); }
}</pre>
<h2>Checked versus unchecked: o debate que molda APIs modernas</h2>
<p>A filosofia original é elegante: falhas previsíveis do mundo externo (rede cai, disco falha) são checadas e forçam decisão do chamador; bugs internos são unchecked e devem ser corrigidos. A crítica contemporânea, popularizada pelo <em>Effective Java</em> de Joshua Bloch, aponta o custo: excesso de checked polui assinaturas, obriga <code>catch</code> vazios e gera embrulhos rituais em <code>RuntimeException</code> em vez de decisão real. A prática atual em APIs novas é preferir não verificadas para falhas de domínio — documentadas com <code>@throws</code> na Javadoc — e reservar checked ao I/O de infraestrutura, traduzindo na fronteira do sistema.</p>
<h2>Exceções personalizadas: contexto é o produto</h2>
<p>Uma exceção de negócio vale pelo contexto que carrega: identificador do pedido, etapa do fluxo, valores tentados. Estenda <code>RuntimeException</code> (ou uma base própria <code>BusinessException</code>), guarde os campos como <code>final</code> com getters e monte a mensagem para humanos — o log recebe a exceção inteira, a interface exibe a mensagem traduzida. Nunca lance uma exceção genérica apenas trocando a mensagem: o tipo é o que permite captura seletiva e mapeamento para códigos HTTP, por exemplo.</p>
<pre>public class NegocioException extends RuntimeException {
    public NegocioException(String mensagem) { super(mensagem); }
    public NegocioException(String mensagem, Throwable causa) {
        super(mensagem, causa); // encadeia a causa raiz
    }
}

public class PedidoInvalidoException extends NegocioException {
    private final String pedidoId;
    private final String motivo;
    public PedidoInvalidoException(String pedidoId, String motivo) {
        super("Pedido " + pedidoId + " inválido: " + motivo);
        this.pedidoId = pedidoId;
        this.motivo = motivo;
    }
    public String getPedidoId() { return pedidoId; }
    public String getMotivo() { return motivo; }
}

public class Pedidos {
    public void confirmar(String pedidoId, int itens) {
        if (itens &lt;= 0) {
            throw new PedidoInvalidoException(pedidoId, "sem itens");
        }
    }
}</pre>
<h2>Causa encadeada e suprimidas: não perder a história do erro</h2>
<p>Quando você traduz uma exceção de baixo nível para uma de negócio, passe a original como causa: <code>throw new PedidoInvalidoException(id, "falha de leitura", causa)</code>. O stack trace completo — “caused by” — permanece disponível para diagnóstico sem vazar detalhe técnico ao usuário. No try-with-resources aparece o fenômeno irmão: se o bloco lança e o <code>close()</code> também lança, a segunda é registrada como <em>suppressed</em> na primeira, em vez de substituí-la. É exatamente por isso que o try-with-resources substitui 90% dos <code>finally</code> manuais: ele preserva ambas as falhas.</p>
<pre>import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Causas {
    public static String lerTraduzindo(Path caminho) {
        try {
            return Files.readString(caminho);
        } catch (IOException e) {
            // Tradução com causa encadeada: contexto nosso + raiz técnica
            throw new NegocioException("Não foi possível ler " + caminho, e);
        }
    }

    public static void main(String[] args) {
        try {
            lerTraduzindo(Path.of("arquivo-que-nao-existe.txt"));
        } catch (NegocioException e) {
            System.out.println("Mensagem amigável: " + e.getMessage());
            System.out.println("Causa raiz: " + e.getCause());
            // e.getSuppressed() lista falhas de close() durante o unwind
        }
    }
}</pre>
<div class="tip">💡 Regra de bolso do Effective Java: use exceção para o que é excepcional. Fluxo normal — não encontrou, lista vazia, valor padrão — merece retorno (<code>Optional</code>, código de resultado), não <code>throw</code> como <code>if</code> caro e escondido.</div>
<h3>Erros que revisão de código reprova na hora</h3>
<ul>
<li>Capturar <code>Exception</code> genérica e engolir sem log nem propagação.</li>
<li>Retornar no <code>finally</code>, que engole a exceção em voo e sempre confunde o mantenedor.</li>
<li>Relançar perdendo a causa: <code>throw new OutroException(e.getMessage())</code> sem o <code>e</code>.</li>
<li>Usar <code>printStackTrace</code> em produção em vez de um logger estruturado com contexto.</li>
</ul>
<div class="tip">⚠ Erro comum: tratar exceção esperada como fluxo normal — por exemplo, usar <code>try/catch NullPointerException</code> como teste de presença. Além de lento (monta stack trace a cada queda), esconde onde o <code>null</code> realmente nasceu. Previna com guarda explícita ou <code>Optional</code>.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie <code>ReservaException</code> com campos (hotel, quarto, motivo), lance-a em um método de reserva e trate-a mapeando para uma mensagem amigável e um log completo.</li>
<li>Embrulhe uma <code>IOException</code> de leitura numa exceção de negócio preservando a causa e imprima a cadeia completa de “caused by”.</li>
<li>Reescreva um trecho que retorna <code>null</code> em caso de erro convertendo-o para exceção com contexto e compare a clareza do stack trace das duas versões.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>Throwable</code> se divide em <code>Error</code> (não capturar) e <code>Exception</code>, verificada ou não.</li>
<li>Checked forçam decisão sobre falha externa previsível; unchecked sinalizam bug de lógica a corrigir.</li>
<li>A prática moderna prefere unchecked documentadas em assinaturas de domínio, traduzindo I/O na fronteira.</li>
<li>Exceção personalizada boa carrega tipo preciso, contexto em campos e mensagem legível.</li>
<li>Encadeie a causa ao traduzir exceções; suprimidas guardam falhas secundárias de fechamento.</li>
<li>Exceção é para o excepcional — fluxo esperado pede retorno, <code>Optional</code> ou código de resultado.</li>
</ul>`,

'jv-10': `<p><strong>Nesta aula, você vai aprender</strong> streams como estilo de programação: pipelines preguiçosas de operações intermediárias e terminais, coletores que viram listas, mapas e agrupamentos, referências a métodos, <code>Optional</code> em seu lugar certo e streams paralelas com critério. Isso importa porque streams são a forma idiomática de transformar dados no Java moderno — relatórios, filtros de API e agregações inteiras cabem em cadeias que se lêem como frases, desde que você saiba onde parar.</p>
<h2>Pipeline preguiçoso: intermediárias montam, terminais executam</h2>
<p>Uma stream é um <em>encanamento</em> sobre uma fonte: coleção, array, faixa numérica ou gerador. Operações intermediárias — <code>filter</code>, <code>map</code>, <code>flatMap</code>, <code>sorted</code>, <code>distinct</code>, <code>limit</code> — são preguiçosas: apenas registram a etapa e devolvem uma nova stream. Nada roda até uma operação terminal — <code>collect</code>, <code>sum</code>, <code>count</code>, <code>forEach</code>, <code>findFirst</code> — disparar o fluxo. Essa preguiça tem consequência prática: um <code>filter</code> antes do <code>map</code> pesado evita mapear itens já descartados, e terminais curtos como <code>anyMatch</code> param na primeira resposta verdadeira.</p>
<pre>import java.util.List;
import java.util.stream.Collectors;

record Pessoa(String nome, int idade, boolean ativa) {}

public class Pipeline {
    public static void main(String[] args) {
        List&lt;Pessoa&gt; pessoas = List.of(
            new Pessoa("Ana", 31, true),
            new Pessoa("Bruno", 17, true),
            new Pessoa("Carla", 44, false),
            new Pessoa("Diego", 25, true));

        // Pipeline declarativa: filtradas, adultas, ativas, nomes ordenados
        List&lt;String&gt; nomes = pessoas.stream()
            .filter(Pessoa::ativa)                 // intermediária
            .filter(p -&gt; p.idade() &gt;= 18)          // intermediária
            .map(Pessoa::nome)                     // transforma p/ String
            .sorted()                              // ordena no fluxo
            .collect(Collectors.toList());         // TERMINAL: executa
        System.out.println(nomes); // [Ana, Diego]

        double media = pessoas.stream()
            .filter(Pessoa::ativa)
            .mapToInt(Pessoa::idade)   // IntStream especializado
            .average().orElse(0);      // OptionalDouble -&gt; valor seguro
        System.out.println("Média de ativas: " + media);
    }
}</pre>
<h2>Coletores: onde a stream vira estrutura</h2>
<p>O terminal <code>collect</code> recebe um <code>Collector</code> — fábrica de acumulação — e os estáticos de <code>Collectors</code> cobrem o vocabulário inteiro: <code>toList</code>, <code>toSet</code>, <code>toMap</code>, <code>joining</code>, <code>counting</code>, somas e médias. Os dois coletores que mais aparecem em sistemas reais são <code>groupingBy</code>, que produz um <code>Map&lt;K, List&lt;T&gt;&gt;</code> de itens agrupados, e <code>partitioningBy</code>, partição booleana em <code>Map&lt;Boolean, List&lt;T&gt;&gt;</code>. O down-stream de um agrupamento pode ser outro coletor — agrupar somando valores, contar por grupo, mapear nomes — compondo relatórios em uma única travessia.</p>
<pre>import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

record Venda(String regiao, double valor) {}

public class Relatorios {
    public static void main(String[] args) {
        List&lt;Venda&gt; vendas = List.of(
            new Venda("Sul", 1200), new Venda("Sudeste", 3400),
            new Venda("Sul", 800), new Venda("Norte", 1500));

        // Agrupar somando por região (groupingBy + downstream summingDouble)
        Map&lt;String, Double&gt; porRegiao = vendas.stream().collect(
            Collectors.groupingBy(Venda::regiao,
                Collectors.summingDouble(Venda::valor)));
        System.out.println(porRegiao);

        // Particionar por um predicado: Map&lt;Boolean, List&gt; em 1 passada
        Map&lt;Boolean, List&lt;Venda&gt;&gt; acimaMil = vendas.stream().collect(
            Collectors.partitioningBy(v -&gt; v.valor() &gt; 1000));
        System.out.println("Acima de mil: " + acimaMil.get(true).size());

        // join em texto único: útil para CSV e relatórios rápidos
        String csv = vendas.stream().map(v -&gt; v.regiao() + ";" + v.valor())
            .collect(Collectors.joining("\n"));
        System.out.println(csv);
    }
}</pre>
<h2>Lambdas, referências a métodos e o gueto do estado</h2>
<p>Uma lambda <code>p -&gt; p.idade() &gt;= 18</code> é uma função anônima curta; uma referência como <code>Pessoa::nome</code>, <code>String::toUpperCase</code> ou <code>Integer::parseInt</code> é sua forma nomeada e mais legível quando o corpo é uma única chamada. Nos quatro sabores — método de instância de um tipo, método estático, método de um objeto concreto (<code>System.out::println</code>) e construtor (<code>ArrayList::new</code>) — a regra é a mesma: use referência quando ela dispensa repetir a variável do lambda. E a disciplina de ouro: lambdas de stream devem ser <em>sem estado</em>; acumular em variáveis externas dentro do lambda quebra paralelismo e produz resultados dependentes da ordem.</p>
<div class="tip">💡 Pipeline com mais de quatro ou cinco etapas, ou com um lambda de várias linhas, pede nome: extraia um <code>Predicate&lt;T&gt;</code>, um <code>Function&lt;T,R&gt;</code> ou um método privado. Stream elegante é stream que se lê em voz alta sem tropeçar.</div>
<h2>Optional: ausência explícita no retorno, não como campo</h2>
<p><code>Optional&lt;T&gt;</code> embrulha um valor que pode não existir, obrigando o chamador a decidir: <code>orElse</code>, <code>orElseThrow</code>, <code>map</code>, <code>filter</code>, <code>ifPresent</code>. Seu lugar certo é o <em>retorno</em> de método — buscas que podem falhar — nunca campo de classe, parâmetro de método público ou elemento de coleção: serialização e desempenho sofrem, e <code>null</code> continua possível dentro dele. Para primitivos existem <code>OptionalInt</code>, <code>OptionalLong</code> e <code>OptionalDouble</code>, que evitam boxing em agregações como a média do primeiro exemplo.</p>
<pre>import java.util.List;
import java.util.Optional;

public class OptionalUso {
    // Retorno Optional: "pode não haver" está no TIPO, não no null
    static Optional&lt;String&gt; primeiraMaiuscula(List&lt;String&gt; lista) {
        return lista.stream().findFirst().map(String::toUpperCase);
    }

    public static void main(String[] args) {
        // Encadeamento seguro sem null em nenhum degrau
        String resultado = primeiraMaiuscula(List.of("java", "api"))
            .filter(s -&gt; s.length() &gt; 3)
            .orElse("SEM RESULTADO");
        System.out.println(resultado); // JAVA

        primeiraMaiuscula(List.of())
            .ifPresent(s -&gt; System.out.println("nunca imprime aqui"));

        // orElseThrow transforma ausência em falha de contrato explícita:
        // primeiraMaiuscula(List.of()).orElseThrow(); // NoSuchElementException
    }
}</pre>
<h2>Streams paralelas e flatMap: quando e como</h2>
<p><code>parallelStream()</code> divide a fonte no <em>ForkJoinPool</em> comum e executa com várias threads — ganho real em conjuntos grandes, operações independentes e fontes bem particionáveis como arrays e <code>ArrayList</code>. O custo aparece em conjuntos pequenos, fontes ordenadas por natureza (<code>LinkedList</code>, árvore), lambdas com efeito colateral e aplicações web, onde roubar o pool comum de outras requisições é uma forma elegante de auto-DDoS. Já <code>flatMap</code> achata streams de streams — lista de listas vira lista única — e é a operação que aparece em relatórios hierárquicos e parsing de árvores.</p>
<pre>import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

public class Avancado {
    public static void main(String[] args) {
        // flatMap: cada pedido vira seus itens na lista única
        List&lt;List&lt;String&gt;&gt; pedidos = List.of(
            List.of("livro", "caneta"), List.of("caderno"));
        List&lt;String&gt; todosItens = pedidos.stream()
            .flatMap(List::stream)
            .collect(Collectors.toList());
        System.out.println(todosItens);

        // Paralela só onde compensa: fonte grande e sem estado
        long soma = IntStream.rangeClosed(1, 1_000_000)
            .parallel()                 // divide no ForkJoinPool
            .filter(n -&gt; n % 2 == 0)
            .sum();                     // redução associativa segura
        System.out.println(soma);
    }
}</pre>
<div class="tip">⚠ Erro comum: usar variável externa mutável dentro de lambda de stream (<code>int total = 0; lista.forEach(x -&gt; total += x)</code> nem compila — e nas paralelas seria corrida de dados). Use reduções do pipeline: <code>sum</code>, <code>reduce</code> ou coletores, que são desenhados para acumular com segurança.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Com uma lista de vendas, produza com uma única stream: total por região, regiões acima da média e lista ordenada de valores — tudo com <code>groupingBy</code> e coletores.</li>
<li>Reescreva um loop imperativo com acumuladores externos usando <code>filter/map/collect</code> e compare tamanho e legibilidade das duas versões lado a lado.</li>
<li>Crie um método que retorna <code>Optional&lt;Pessoa&gt;</code> por busca em lista e consuma-o com <code>map</code>, <code>filter</code> e <code>orElseThrow</code> com exceção de negócio.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Streams são pipelines preguiçosas: intermediárias registram etapas, a terminal dispara a execução.</li>
<li>Coletores transformam fluxo em lista, conjunto, mapa, texto ou agrupamento em uma travessia.</li>
<li><code>groupingBy</code> e <code>partitioningBy</code> com downstream compõem relatórios completos.</li>
<li>Referências a métodos substituem lambdas de uma chamada só; lambdas de stream não guardam estado externo.</li>
<li><code>Optional</code> pertence a retornos de método — nunca a campos, parâmetros ou elementos de coleção.</li>
<li>Paralelismo só vale com fonte grande e particionável; <code>flatMap</code> achata pipelines hierárquicas.</li>
</ul>`,

'jv-11': `<p><strong>Nesta aula, você vai aprender</strong> concorrência em Java com maturidade: threads e seu custo, <code>ExecutorService</code> e <code>Future</code> como modelo padrão, sincronização com <code>synchronized</code>, <code>volatile</code>, <code>ReentrantLock</code> e atômicos, o producer-consumer com <code>BlockingQueue</code> e a ponte para <code>CompletableFuture</code> e threads virtuais. Isso importa porque concorrência é onde programas “funcionam na minha máquina” viram intermitência em produção — e a diferença entre as duas coisas é disciplina de compartilhamento de estado.</p>
<h2>Threads: poder real, custo real</h2>
<p>Uma thread Java é um fluxo de execução dentro do processo: pilha própria, contador de programa próprio, heap compartilhado com todas as irmãs. Criar uma thread por tarefa custa da ordem de 1 MB de pilha e trocas constantes de contexto — o sistema operacional agenda, salva registradores e restaura, trabalho puro que não produz resultado. Por isso o modelo clássico “uma thread nova para cada requisição” colapsa sob carga: quase todo o orçamento vai para criar e trocar threads em vez de executar. A resposta profissional é o <em>pool</em>: um conjunto limitado de threads reutilizáveis que consomem uma fila de tarefas.</p>
<pre>public class ThreadsBasico {
    public static void main(String[] args) throws InterruptedException {
        // Thread crua: didática, mas cara e sem pool — evite em produção
        Thread t = new Thread(() -&gt; {
            System.out.println("Trabalhando em " + Thread.currentThread().getName());
        });

        t.start(); // agenda: pode rodar a qualquer momento
        t.join();  // espera terminar — main fica bloqueado aqui
        System.out.println("Thread principal terminou");
    }
}</pre>
<h2>ExecutorService: o jeito certo de paralelizar</h2>
<p><code>ExecutorService</code> separa três decisões: quantas threads (<code>newFixedThreadPool</code>), como enfileirar e como coletar o resultado. Tarefas <code>Callable</code> devolvem valor embalado em <code>Future</code>: <code>get()</code> bloqueia até a conclusão (e relança falhas como <code>ExecutionException</code>), enquanto <code>submit</code> sem retorno serve para trabalho de “disparar e esquecer”. O contrato de encerramento é inegociável: <code>shutdown()</code> em <code>finally</code> ou try-with-resources — um pool esquecido mantém threads não-daemon vivas e o processo não termina. Variantes úteis: pool único serial, pool sob demanda (<code>newCachedThreadPool</code>, explosivo em picos) e, no Java moderno, <code>newVirtualThreadPerTaskExecutor</code> para I/O massivo (aula <code>jv-14</code>).</p>
<pre>import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;

public class Pool {
    static int tarefaLenta(int id) {
        long soma = 0;
        for (int i = 1; i &lt;= 1_000_000; i++) soma += i * id;
        return (int) (soma % 1000);
    }

    public static void main(String[] args) throws Exception {
        // try-with-resources: pool fecha sozinho no fim do bloco
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            List&lt;Future&lt;Integer&gt;&gt; futuros = new ArrayList&lt;&gt;();
            for (int i = 1; i &lt;= 8; i++) {
                int id = i; // captura effectively-final p/ o lambda
                futuros.add(pool.submit(() -&gt; tarefaLenta(id)));
            }
            for (Future&lt;Integer&gt; f : futuros) {
                System.out.print(f.get() + " "); // bloqueia por tarefa
            }
        } // shutdown implícito: o processo pode terminar limpo
        System.out.println();
    }
}</pre>
<h2>Race condition: leitura, modificação, escrita</h2>
<p>A corrida clássica mora em três passos que parecem um: <code>contador++</code> é ler o valor, somar um e escrever de volta. Com duas threads, ambas podem ler 5 e ambas escrever 6 — uma atualização se perde sem nenhum erro visível. As curas formam uma escala: <code>synchronized</code> garante exclusão mútua e visibilidade dentro do bloco; <code>volatile</code> garante apenas visibilidade (leituras enxergam a escrita mais recente), sem atomicidade; atômicos como <code>AtomicInteger.incrementAndGet()</code> executam o incremento com compare-and-swap no hardware, sem lock; <code>LongAdder</code> espalha o contador em células sob alta contenção.</p>
<pre>import java.util.concurrent.atomic.AtomicInteger;

public class Corrida {
    private int contadorComum = 0;                    // NÃO é atômico
    private final AtomicInteger contadorAtomico = new AtomicInteger();

    // synchronized: um por vez, com visibilidade garantida
    public synchronized void incrementarComLock() { contadorComum++; }

    // volatile serve para FLAG, não para contador (não é atômico)
    private volatile boolean encerrado = false;
    public void encerrar() { encerrado = true; }
    public boolean deveParar() { return encerrado; }

    // CAS no hardware: lock-free e correto sob contenção
    public int incrementarAtomico() { return contadorAtomico.incrementAndGet(); }

    public static void main(String[] args) throws InterruptedException {
        Corrida c = new Corrida();
        Thread[] threads = new Thread[4];
        for (int i = 0; i &lt; threads.length; i++) {
            threads[i] = new Thread(() -&gt; {
                for (int j = 0; j &lt; 25_000; j++) c.incrementarAtomico();
            });
            threads[i].start();
        }
        for (Thread t : threads) t.join();
        System.out.println("Total atômico: " + c.contadorAtomico.get()); // 100000
    }
}</pre>
<div class="tip">💡 Hierarquia de decisão: dá para não compartilhar? Melhor ainda — imutabilidade e troca de mensagens vencem qualquer lock. Precisa compartilhar? Atômico para contadores, <code>BlockingQueue</code> para filas, <code>synchronized</code>/<code>ReentrantLock</code> para invariantes compostas.</div>
<h2>ReentrantLock, condições e deadlock</h2>
<p><code>ReentrantLock</code> oferece o que <code>synchronized</code> não tem: <code>tryLock</code> com timeout, aquisição interrompível e filas de espera nomeadas via <code>Condition</code>. O preço é disciplina manual: <code>lock()</code> e <code>unlock()</code> em <code>finally</code>, sempre. Deadlock nasce quando duas threads seguram locks em ordens opostas e cada uma espera a outra para sempre. As prevenções práticas são ordem global de aquisição (sempre A antes de B), <code>tryLock</code> com escape e manter a região crítica mínima e sem chamadas externas sob lock.</p>
<pre>import java.util.concurrent.locks.ReentrantLock;

public class Cofre {
    private final ReentrantLock lock = new ReentrantLock();
    private double saldo = 1000;

    public boolean sacar(double valor) {
        // try-finally obrigatório: unlock mesmo com exceção no caminho
        lock.lock();
        try {
            if (valor &gt; saldo) return false;
            saldo -= valor;
            return true;
        } finally {
            lock.unlock();
        }
    }
}</pre>
<h2>Producer-consumer e CompletableFuture</h2>
<p>O padrão produtor-consumador é a aplicação mais comum de filas concorrentes: produtores depositam em um <code>BlockingQueue</code> limitada (o limite é <em>backpressure</em> embutida — quem produz rápido demais bloqueia até haver espaço) e consumidores retiram em loop. A API resolve toda a sincronização que a versão manual com <code>wait/notify</code> precisava reinventar. Para composição assíncrona de resultados, <code>CompletableFuture</code> encadeia <code>thenApply</code> (transforma), <code>thenCompose</code> (achata futures) e <code>exceptionally</code> (recuperação), com <code>allOf</code> para aguardar um conjunto — a fundação de clientes HTTP reativos e do Spring moderno.</p>
<pre>import java.util.concurrent.*;

public class ProdutorConsumidor {
    public static void main(String[] args) throws Exception {
        // Fila LIMITADA: capacidade 2 = backpressure automática
        BlockingQueue&lt;Integer&gt; fila = new LinkedBlockingQueue&lt;&gt;(2);

        Thread consumidor = new Thread(() -&gt; {
            try {
                int soma = 0;
                for (int i = 0; i &lt; 5; i++) soma += fila.take(); // bloqueia se vazia
                System.out.println("Consumidor somou: " + soma);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        consumidor.start();

        for (int i = 1; i &lt;= 5; i++) fila.put(i); // bloqueia se cheia
        consumidor.join();

        // Composição assíncrona: etapa depende da anterior
        CompletableFuture&lt;Integer&gt; futuro = CompletableFuture
            .supplyAsync(() -&gt; 21)
            .thenApply(x -&gt; x * 2)
            .exceptionally(e -&gt; -1);
        System.out.println("Dobro assíncrono: " + futuro.get());
    }
}</pre>
<div class="tip">⚠ Erro comum: chamar <code>thread.start()</code> duas vezes na mesma instância (lança <code>IllegalThreadStateException</code>) e esquecer <code>shutdown()</code> do pool — o programa “trava no fim” porque threads não-daemon seguem vivas. Pool aberto é pool com dono e encerramento garantido.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Some 1 milhão de parcelas com <code>ExecutorService</code> fixo de 4 threads, colete via <code>Future</code> e compare com a versão sequencial medindo o tempo.</li>
<li>Reproduza a corrida do <code>contador++</code> sem sincronização e depois corrija com <code>AtomicInteger</code>, <code>LongAdder</code> e <code>synchronized</code> comparando os três resultados.</li>
<li>Implemente produtor-consumador com <code>LinkedBlockingQueue</code> de capacidade 3 e explique onde a backpressure aparece no comportamento do produtor.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Thread por tarefa não escala: pilha e troca de contexto custam caro — use pools.</li>
<li><code>ExecutorService</code> + <code>Future</code> decidem paralelismo, fila e coleta; <code>shutdown</code> é contrato, sempre.</li>
<li><code>contador++</code> não é atômico: cura com lock, atômico CAS ou estrutura concorrente adequada.</li>
<li><code>volatile</code> dá visibilidade, não atomicidade — perfeito para flags de parada.</li>
<li><code>ReentrantLock</code> exige try-finally manual e ordem global de aquisição contra deadlock.</li>
<li><code>BlockingQueue</code> limitada embute backpressure; <code>CompletableFuture</code> compõe o caminho assíncrono.</li>
</ul>`,

'jv-12': `<p><strong>Nesta aula, você vai aprender</strong> como a JVM realmente executa e limpa a sua aplicação: do bytecode ao JIT, as áreas de memória de execução, o GC por gerações com G1/ZGC/Shenandoah, os tipos de referência que viram vazamento clássico e as flags e ferramentas que diagnosticam pausas. Isso importa porque latência inexplicável, <code>OutOfMemoryError</code> às três da manhã e heap subindo sem parar são, quase sempre, esta aula cobrando o seu preço.</p>
<h2>Do fonte ao nativo: bytecode, interpretação e JIT</h2>
<p>O <code>javac</code> traduz o fonte para bytecode — uma linguagem de pilha, independente de arquitetura, gravada em <code>.class</code>. A JVM carrega as classes (verificação, preparação e resolução), interpreta o bytecode enquanto observa quais métodos são “quentes” e, após milhares de execuções, entrega esses trechos ao compilador <em>just in time</em> (JIT), que gera código nativo otimizado para a CPU atual: inlining de métodos pequenos, eliminação de código morto, escape analysis que remove alocações inteiras. É por isso que benchmarks de Java precisam de aquecimento (<em>warmup</em>): medir antes do JIT é medir um programa diferente do que roda em produção.</p>
<pre>public class Warmup {
    // Método “quente”: será compilado pelo JIT após muitas chamadas
    static long somaAte(int n) {
        long total = 0;
        for (int i = 1; i &lt;= n; i++) total += i; // loop vira nativo
        return total;
    }

    public static void main(String[] args) {
        // Warmup: executa p/ o JIT otimizar ANTES de medir
        for (int i = 0; i &lt; 10; i++) somaAte(1000);
        long inicio = System.nanoTime();
        long r = somaAte(10_000_000);
        long ms = (System.nanoTime() - inicio) / 1_000_000;
        System.out.println("Resultado " + r + " em " + ms + " ms");
    }
}</pre>
<h2>Memória de execução: heap, pilha, metaspace</h2>
<p>A JVM particiona a memória em áreas com donos distintos. O <em>heap</em> é compartilhado por todas as threads e guarda os objetos nascidos com <code>new</code>; cresce e encolhe conforme a configuração (<code>-Xms</code> inicial, <code>-Xmx</code> máximo). A <em>pilha</em> é por thread: cada chamada empilha um <em>frame</em> com variáveis locais e referências; profundidade demais gera <code>StackOverflowError</code>. O <em>metaspace</em> guarda os metadados das classes carregadas — substituiu a antiga PermGen, que vivia dentro do heap e causava <code>OutOfMemoryError</code> em redeploys. Registradores de PC e pilhas nativas completam o retrato, mas heap e pilha são as duas áreas onde o seu código aparece todos os dias.</p>
<pre>public class Memorias {
    int campo = 1;              // objeto no HEAP (alcançável pela referência)

    public static void main(String[] args) {
        Memorias m = new Memorias(); // referência na pilha, objeto no heap
        int local = 42;              // variável local na pilha (frame de main)
        System.out.println(m.campo + local);
        // A pilha cresce com chamadas recursivas; o heap com objetos vivos
    }
}</pre>
<h2>GC por gerações: o jovem morre rápido, o velho custa caro</h2>
<p>A hipótese geracional sustenta todo o desenho: a maioria dos objetos morre jovem. O heap se divide em geração <em>young</em> (Eden + duas áreas Survivor) e <em>old</em> (tenured). Objetos nascem no Eden; um <em>minor GC</em> frequente copia os sobreviventes entre survivors, e quem sobrevive a ciclos demais é promovido à old. A old é limpa por <em>major GC</em> (mark-sweep-compact), mais cara e com pausas maiores. Os coletores modernos: <strong>G1</strong> (padrão desde o Java 9) fatia o heap em regiões e mira uma pausa-alvo configurável; <strong>ZGC</strong> e <strong>Shenandoah</strong> fazem coleta concorrente com pausas abaixo de 1 ms mesmo em heaps de terabytes; <strong>Parallel GC</strong> maximiza throughput em batch sem alvos de latência.</p>
<pre>public class Geracoes {
    public static void main(String[] args) {
        // Alocações efêmeras: nascem e morrem na geração young (barato)
        for (int rodada = 0; rodada &lt; 5; rodada++) {
            for (int i = 0; i &lt; 100_000; i++) {
                double[] temporario = new double[16]; // lixo jovem
                temporario[0] = i * 0.5;
            }
            System.gc(); // força coleta (didático: em prod, deixe o GC!)
            System.out.println("Rodada " + rodada + " concluída");
        }
        // Objetos de vida longa (caches, mapas) sao promovidos a old:
        var cacheLongo = new java.util.HashMap&lt;String, long[]&gt;();
        cacheLongo.put("série histórica", new long[]{1, 2, 3});
        System.out.println(cacheLongo.size());
    }
}</pre>
<div class="tip">💡 Nunca chame <code>System.gc()</code> em produção: ela exporta para o coletor parcial, força coleta sincronizada longa e derrota a hipótese generacional. O ajuste certo é escolher coletor e limites, não forçar a coleta manualmente.</div>
<h2>Referências e vazamentos Java reais</h2>
<p>Referências fortes mantêm o objeto vivo enquanto existirem. <em>Fracas</em> (<code>WeakReference</code>, <code>WeakHashMap</code>) permitem que o GC colete quando só elas apontam — ideais para caches que devem sumir sob pressão. <em>Suaves</em> (<code>SoftReference</code>) sobrevivem até a memória apertar. <em>Fantasmas</em> (<code>PhantomReference</code>) não apontam para o objeto, apenas avisam que ele foi coletado, permitindo limpeza externa. O vazamento típico em Java não é esquecer de <code>free</code> — é segurar referência forte para sempre: mapa estático que só cresce, listener nunca removido, <code>ThreadLocal</code> em pool reutilizado, fila sem consumidor. O GC está certo; o programa é quem não solta.</p>
<pre>import java.lang.ref.SoftReference;
import java.lang.ref.WeakHashMap;
import java.util.Map;

public class Referencias {
    public static void main(String[] args) {
        // Cache fraca: entradas somem quando a chave perde a referência forte
        Map&lt;Object, String&gt; cacheFraco = new WeakHashMap&lt;&gt;();
        Object chave = new Object();
        cacheFraco.put(chave, "valor cacheado");
        System.out.println(cacheFraco.get(chave));
        chave = null; // solta a única forte: o GC pode coletar a entrada

        // Referência suave: vive até a memória ficar escassa
        SoftReference&lt;byte[]&gt; suave = new SoftReference&lt;&gt;(new byte[1024]);
        System.out.println(suave.get() != null); // true, por enquanto
    }
}</pre>
<h2>Diagnóstico: logs, heap dump e profiling</h2>
<p>Toda investigação de latência começa nos logs do GC (<code>-Xlog:gc*</code>): frequência, duração e tipo de pausa contam a história antes de qualquer palpite. Depois vêm as ferramentas: <code>jcmd</code>/<code>jmap</code> geram heap dump analisável no Eclipse MAT (o objeto que segura tudo aparece no caminho de retenção — o famoso <em>dominator tree</em>), <code>jstat</code> mostra contadores do GC ao vivo e <strong>JFR/JMC</strong> grava perfil de produção com overhead baixíssimo (alocações, locks, I/O). As flags que importam em produção: <code>-Xmx</code> fixo próximo ao limite do container, <code>-XX:+HeapDumpOnOutOfMemoryError</code> para ter o dump exatamente quando o processo morre, e <code>-XX:MaxGCPauseMillis</code> para declarar o alvo de latência ao G1.</p>
<div class="tip">⚠ Erro comum: diagnosticar “lento” aumentando o heap sem olhar os logs do GC. Heap maior sem causa raiz só adia a pausa e piora o tempo de recuperação — retenção cavala continua cavala, agora em um heap maior. Meça a retenção, corrija a referência, depois tensione os limites.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Gere alocações efêmeras em loop, rode com <code>-Xlog:gc*</code> e identifique a frequência e duração dos minor GCs no log.</li>
<li>Estoure um heap pequeno de propósito (<code>-Xmx64m</code> com lista que só cresce), capture o heap dump com <code>-XX:+HeapDumpOnOutOfMemoryError</code> e abra-o no MAT procurando o dominador da memória.</li>
<li>Troque um cache baseado em <code>HashMap</code> comum por <code>WeakHashMap</code> e demonstre com um teste que as entradas somem quando as chaves perdem referência forte.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Bytecode é interpretado e depois otimizado pelo JIT — por isso benchmarks precisam de warmup.</li>
<li>Heap compartilhado guarda objetos; pilha por thread guarda frames; metaspace guarda classes.</li>
<li>O GC generacional aposta que objetos jovens morrem rápido: minor é barato, major é raro e caro.</li>
<li>G1 mira pausa configurável; ZGC/Shenandoah miram latência sub-milissegundo; Parallel mira throughput.</li>
<li>Vazamento em Java é referência forte eterna: mapa estático, listener esquecido, ThreadLocal em pool.</li>
<li>Diagnóstico sério: log do GC, heap dump com MAT, JFR em produção e dump automático no OOM.</li>
</ul>`,

'jv-13': `<p><strong>Nesta aula, você vai aprender</strong> o ecossistema Spring Boot como engenheiro: inversão de controle e injeção de dependências, autoconfiguração por starters e perfis, a arquitetura em camadas com DTOs, Spring Data JPA com consultas derivadas, segurança com JWT e senhas com BCrypt, testes em camadas com MockMvc e Testcontainers. Isso importa porque Spring é o framework dominante do backend Java corporativo — dominar seus contratos é dominar o vocabulário das vagas, dos sistemas bancários e das fintechs.</p>
<h2>Inversão de controle: declarar o quê, o container decide o como</h2>
<p>No Java puro, você instancia o que usa: <code>new PedidoService(new JdbcPedidoRepository(...))</code> espalha o grafo de construção pelo código e acopla camadas. Spring inverte: a classe apenas <em>declara</em> as dependências no construtor, marcadas por <code>@Component</code>, <code>@Service</code> ou <code>@Repository</code>, e o contêiner — um objeto-fábrica que vive na JVM — instancia, injeta e gerencia o ciclo de vida. O ganho não é mágica: é testabilidade (injete um fake no teste trocando o bean) e composição (troque a implementação sem tocar no consumidor). A anotação-mãe <code>@SpringBootApplication</code> empacota três ideias: <code>@Configuration</code> de beans, <code>@EnableAutoConfiguration</code> e <code>@ComponentScan</code> do pacote.</p>
<pre>import org.springframework.stereotype.Service;

// A classe DECLARA a dependência; quem constrói é o container
@Service
public class PedidoService {
    private final PedidoRepository repository; // interface, não concreto

    // Um único construtor = ponto único de injeção (sem @Autowired)
    public PedidoService(PedidoRepository repository) {
        this.repository = repository;
    }

    public Pedido criarPedido(PedidoRepository.NovoPedido comando) {
        // Regra de negócio mora aqui, não no controller nem no SQL
        return repository.salvar(new Pedido(comando.clienteId(), comando.itens()));
    }
}</pre>
<h2>Autoconfiguração, starters e perfis de ambiente</h2>
<p>O <em>starter</em> é um pacote opinativo: <code>spring-boot-starter-web</code> traz servidor embutido, <code>starter-data-jpa</code> traz Hibernate e acesso a banco, <code>starter-security</code> traz a cadeia de filtros. Na presença dessas dependências e das propriedades certas, a autoconfiguração monta os beans sozinha — há PostgreSQL e URL configurada, ganha um <code>DataSource</code> padrão. A configuração externa vive em <code>application.yml</code> com perfis (<code>application-dev.yml</code>, <code>application-prod.yml</code>) ativados por variável de ambiente ou argumento — é o que permite o mesmo artefato rodar em cada ambiente mudando só o entorno, princípio clássico das metodologias de deploy.</p>
<pre># application.yml — configuração externa, nunca no código
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/loja
    username: \${DB_USER:loja}        # segredo vem do ambiente
    password: \${DB_PASSWORD}
  jpa:
    hibernate:
      ddl-auto: validate             # prod valida; dev usa update/create
server:
  port: 8080</pre>
<h2>Camadas e DTOs: fronteiras que protegem o domínio</h2>
<p>A arquitetura padrão separa quatro chapéus. O <em>controller</em> traduz HTTP para chamada de serviço e devolve status e corpo. O <em>service</em> concentra a regra de negócio e as transações (<code>@Transactional</code>). O <em>repository</em> traduz para o banco. A <em>entity</em> é o modelo persistido. Entre controller e service circulam <strong>DTOs</strong> (Data Transfer Objects), records imutáveis que definem o contrato da API: expor a entidade crua vazaria o modelo do banco para o cliente e acoplaria a API a cada refatoração interna. Validação de entrada (<code>@Valid</code>, Bean Validation) também mora na borda, antes de qualquer regra tocar o domínio.</p>
<pre>import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.math.BigDecimal;

// DTO: o contrato público é um record — imutável e autoexplicativo
record ProdutoResponse(long id, String nome, BigDecimal preco) {}

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    private final ProdutoService service;
    public ProdutoController(ProdutoService service) { this.service = service; }

    @GetMapping
    public List&lt;ProdutoResponse&gt; listar() {
        return service.listar().stream()
            .map(p -&gt; new ProdutoResponse(p.getId(), p.getNome(), p.getPreco()))
            .toList(); // entidade nunca cruza a fronteira HTTP
    }

    @PostMapping
    public ProdutoResponse criar(@RequestBody ProdutoRequest request) {
        var salvo = service.criar(request.nome(), request.preco());
        return new ProdutoResponse(salvo.getId(), salvo.getNome(), salvo.getPreco());
    }
}</pre>
<div class="tip">💡 Entity é modelo de persistência, DTO é contrato de API. Quando o banco mudar (coluna renomeada, tabela dividida), só o mapeamento interno muda — os clientes da API nem percebem.</div>
<h2>Spring Data JPA: repositório que se escreve sozinho</h2>
<p>Estender <code>JpaRepository&lt;Entidade, Id&gt;</code> já entrega CRUD completo e paginação. As consultas derivadas nascem do nome do método: <code>findByClienteIdAndStatus</code> vira um <code>WHERE</code> traduzido pelo framework. Para o que o nome não expressa, <code>@Query</code> recebe JPQL com parâmetros nomeados (nunca concatenação de string — SQL injection de brinde). <code>Specification</code> compõe filtros dinâmicos tipados para telas de busca com dezenas de campos opcionais. JPAresolve o mapeamento objeto-relacional, mas não esconde o custo: acessos preguiçosos (<code>LAZY</code>) fora da transação e o problema N+1 são as duas armadilhas de performance mais comuns.</p>
<pre>import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public interface PedidoRepositoryJpa extends JpaRepository&lt;Pedido, Long&gt; {
    // Consulta DERIVADA: o nome do método é a especificação
    List&lt;Pedido&gt; findByClienteIdAndStatus(UUID clienteId, Status status);

    // JPQL com parâmetro nomeado: seguro e legível
    @Query("select p from Pedido p where p.total &gt; :min order by p.total desc")
    List&lt;Pedido&gt; pedidosCaros(@Param("min") BigDecimal min);
}</pre>
<h2>Segurança: cadeia de filtros, JWT e BCrypt</h2>
<p>Spring Security é uma cadeia de filtros que intercepta cada requisição antes do controller: autenticação extrai a credencial, autorização decide o acesso por rota ou método (<code>@PreAuthorize</code>). O modelo <em>stateless</em> com JWT dispensa sessão no servidor: o cliente apresenta um token assinado a cada chamada, o filtro valida assinatura e expiração e popula o contexto de segurança. Senhas nunca vão ao banco em texto nem com hash rápido: <code>BCryptPasswordEncoder</code> aplica hash lento com salt embutido, desenhado para custar caro ao atacante. OAuth2/OIDC cobre login federado (Google, SSO corporativo) sobre o mesmo esqueleto.</p>
<pre>import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean // BCrypt: hash lento + salt — nunca MD5/SHA puro p/ senhas
    public BCryptPasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean // Cadeia declarativa: o que é público, o que exige papel
    public SecurityFilterChain filtro(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -&gt; csrf.disable()) // API stateless: sem cookie de sessão
            .authorizeHttpRequests(auth -&gt; auth
                .requestMatchers("/api/public/**").permitAll()
                .anyRequest().authenticated()) // resto exige login (JWT)
            .build();
    }
}</pre>
<h2>Testes Spring: pirâmide com custo honesto</h2>
<p>A pirâmide de testes se aplica com os preços reais do Spring: unitários puros (service com repositório mockado via Mockito) são rápidos e numerosos; <code>@WebMvcTest</code> testa o controller isolado com <code>MockMvc</code> simulando requisições; <code>@DataJpaTest</code> sobe uma fatia de JPA, idealmente sobre <strong>Testcontainers</strong> com o banco real em vez de um H2 que mascara dialetos; <code>@SpringBootTest</code> sobe o contexto inteiro e deve ser raro. <code>@MockBean</code> substitui dependências nos testes de fatia — e a abundância dele é um sinal: serviço que precisa de cinco mocks está acoplado demais.</p>
<div class="tip">⚠ Erro comum: expor a entidade JPA diretamente no controller. Além de vazar o esquema do banco, um <code>@JsonIgnore</code> faltante num relacionamento bidirecional vira recursão infinita na serialização. DTO na fronteira, sempre.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte uma API de produtos com controller, service e <code>JpaRepository</code>, DTOs em records na fronteira e validação Bean Validation na entrada.</li>
<li>Adicione uma consulta derivada e uma <code>@Query</code> com parâmetro nomeado ao repositório e escreva testes <code>@DataJpaTest</code> com Testcontainers para as duas.</li>
<li>Configure a cadeia de segurança com rota pública de cadastro, resto autenticado por JWT e senhas com BCrypt; teste o 401 sem token e o 200 com token válido via MockMvc.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Injeção por construtor declara dependências sobre interfaces; o container instancia e gerencia o ciclo de vida.</li>
<li>Starters + autoconfiguração montam a infraestrutura a partir do classpath e das propriedades.</li>
<li>Perfis e variáveis de ambiente externalizam a configuração — o mesmo artefato serve a todos os ambientes.</li>
<li>Controller traduz HTTP, service detém a regra, repository persiste, DTO protege o contrato da API.</li>
<li>Spring Data deriva consultas do nome do método; <code>@Query</code> parametrizada cobre o resto sem injection.</li>
<li>Segurança é cadeia de filtros: JWT stateless na entrada, BCrypt nas senhas, <code>@PreAuthorize</code> no método.</li>
</ul>`,

'jv-14': `<p><strong>Nesta aula, você vai aprender</strong> o Java contemporâneo e como fechar a formação com um projeto sênior: a linha do tempo das versões LTS, <em>records</em> como classes de dados imutáveis, classes seladas com <em>switch</em> exaustivo, <em>pattern matching</em> em <code>instanceof</code> e em <code>switch</code>, threads virtuais do Java 21 e o roteiro completo do projeto final com Spring Boot, testes, Docker e decisões documentadas. Isso importa porque o Java de 2026 não é o Java de 2004: quem escreve no estilo antigo perde segurança do compilador, concisão e o ganho de escala das threads virtuais.</p>
<h2>A linha do tempo: o que cada LTS trouxe</h2>
<p>O Java raiz mudou de ritmo: lançamentos semestrais com LTS (Long Term Support) a cada dois anos — 8, 11, 17, 21. O Java 8 introduziu lambdas, streams, <code>Optional</code> e a nova API de datas. O 11 trouxe <code>var</code>, o cliente HTTP padrão e a remoção do JavaFX embutido. Os ciclos 14 a 17 consolidaram <em>switch</em> como expressão, <em>records</em>, classes seladas e pattern matching para <code>instanceof</code>. O 21 LTS estreou threads virtuais estáveis, coleções sequenciadas e pattern matching completo em <code>switch</code> com record patterns. A regra de projeto em 2026 é mirar a LTS mais recente suportada pela sua plataforma — Java 21 hoje, com o 25 LTS no horizonte.</p>
<pre>// Linha do tempo em código: cada bloco exige a versão indicada
// Java 8 : streams, lambdas, Optional  (aula jv-10)
// Java 11: var, HttpClient
// Java 17: records, sealed, switch expressão
// Java 21: virtual threads, pattern matching completo</pre>
<h2>Records: classes de dados imutáveis por padrão</h2>
<p>Um <code>record</code> declara os componentes na assinatura e o compilador gera construtor canônico, acessores <code>nome()</code>, <code>equals</code>, <code>hashCode</code> e <code>toString</code> derivados dos campos — exatamente o contrato que chaves de mapa exigem (aula <code>jv-7</code>). Componentes são implicitamente <code>final</code>: o objeto é imutável, logo thread-safe por natureza, e perfeito para DTOs, eventos e valores de domínio. O construtor compacto valida invariantes sem repetir atribuições; sobrescrever um acessor permite normalizar dados (trim, caixa) na borda. Records não são para entidades mutáveis com ciclo de vida próprio — para isso continuam as classes comuns.</p>
<pre>import java.util.Objects;

// Record: construtor, equals/hashCode/toString gerados pelo compilador
public record UsuarioDTO(String nome, String email) {
    // Construtor COMPACTO: valida antes de qualquer atribuição
    public UsuarioDTO {
        Objects.requireNonNull(nome, "nome é obrigatório");
        if (email == null || !email.contains("@")) {
            throw new IllegalArgumentException("email inválido: " + email);
        }
    }
    // Acessor sobrescrito: normalização transparente na leitura
    public String nome() { return nome.trim(); }
}

// Uso: imutável, valor puro — cópia com ajuste via construtor novo
public class RecordsDemo {
    public static void main(String[] args) {
        UsuarioDTO usuario = new UsuarioDTO("  Ana  ", "ana@exemplo.com");
        System.out.println(usuario.nome()); // "Ana" (normalizado)
        System.out.println(usuario);        // toString gerado e legível
        UsuarioDTO outro = new UsuarioDTO("Ana", "ana@exemplo.com");
        System.out.println(usuario.equals(outro)); // true: igualdade por valor
    }
}</pre>
<h2>Classes seladas: hierarquia fechada e verificável</h2>
<p>Uma classe ou interface <code>sealed</code> declara com <code>permits</code> exatamente quais tipos podem estendê-la; toda subclasse direta é <code>final</code>, <code>sealed</code> ou <code>non-sealed</code>. O compilador passa a conhecer o conjunto completo de variantes, o que habilita a exaustividade no <code>switch</code>: se a hierarquia selada tem três formas e o seu <code>switch</code> cobre as três, nenhum <code>default</code> é necessário — e acrescentar uma quarta variante quebra compilações que não a tratam, que é exatamente o comportamento desejado. É modelagem de domínio com rede de compilador.</p>
<pre>// Hierarquia FECHADA: só estas três formas podem implementar Forma
public sealed interface Forma permits Circulo, Quadrado, Triangulo {}

record Circulo(double raio) implements Forma {}
record Quadrado(double lado) implements Forma {}
record Triangulo(double base, double altura) implements Forma {}

public class Areas {
    static double area(Forma forma) {
        // EXAUSTIVO sem default: o compilador conhece todas as variantes
        return switch (forma) {
            case Circulo c -&gt; Math.PI * c.raio() * c.raio();
            case Quadrado q -&gt; q.lado() * q.lado();
            case Triangulo t -&gt; t.base() * t.altura() / 2;
        };
    }

    public static void main(String[] args) {
        Forma[] formas = {new Circulo(2), new Quadrado(3), new Triangulo(4, 5)};
        double total = 0;
        for (Forma f : formas) total += area(f);
        System.out.println("Área total: " + total);
    }
}</pre>
<div class="tip">💡 Hierarquia aberta quer interface comum; hierarquia fechada de variantes quer <code>sealed</code>. Quando o conjunto de casos é conhecido e completo — estados de pedido, eventos, formas geométricas — feche a hierarquia e deixe o compilador vigiar os <code>switch</code>es.</div>
<h2>Pattern matching: instanceof com variável e switch com padrões</h2>
<p>O pattern matching elimina casts e <code>instanceof</code> repetidos. Em <code>if (obj instanceof String s)</code>, a variável <code>s</code> nasce apenas onde o padrão casa, já tipada e sem cast — e o fluxo do compilador entende a variável nula fora do bloco protegido. No <code>switch</code>, padrões casam por tipo, com guardas (<code>when</code>), com <code>null</code> explícito e até desconstruindo records (<code>case Ponto(int x, int y)</code>). Somado às classes seladas, o compilador prova exaustividade e detecta padrões inalcançáveis — uma classe inteira de bugs de despacho some em tempo de compilação.</p>
<pre>public class Padroes {
    record Ponto(int x, int y) {}

    static String descrever(Object objeto) {
        // Switch de padrões: tipo + guarda + null explícito + default
        return switch (objeto) {
            case Integer i when i &gt; 100 -&gt; "inteiro grande: " + i;
            case Integer i -&gt; "inteiro: " + i;
            case String s -&gt; "texto de tamanho " + s.length();
            case Ponto(int x, int y) -&gt; "ponto (" + x + ", " + y + ")";
            case null -&gt; "ausente (null tratado explicitamente)";
            default -&gt; "outro tipo";
        };
    }

    public static void main(String[] args) {
        System.out.println(descrever(150));
        System.out.println(descrever("Java moderno"));
        System.out.println(descrever(new Ponto(3, 4)));
        System.out.println(descrever(null));

        Object valor = "pattern matching";
        // instanceof com binding: s só existe dentro do if verdadeiro
        if (valor instanceof String s &amp;&amp; s.length() &gt; 5) {
            System.out.println(s.toUpperCase()); // sem cast, sem segundo teste
        }
    }
}</pre>
<h2>Threads virtuais: um milhão de threads bloqueantes baratas</h2>
<p>Thread virtual (projeto Loom, Java 21) não é uma thread do sistema operacional: é um objeto leve montado em heap, estacionável em I/O — quando o código bloqueia lendo rede ou disco, a thread virtual é desmontada e a <em>carrier thread</em> (a física que a hospeda) atende outra tarefa. O resultado prático: você pode escrever código bloqueante simples, sequencial e legível, criando uma thread virtual por requisição ou tarefa, e escalar a casa dos milhões. Isso aposenta a necessidade de programação reativa para cargas I/O-bound típicas — sem abandonar <code>CompletableFuture</code> quando composição assíncrona é realmente necessária.</p>
<pre>import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Virtuais {
    static String tarefaBloqueante(int id) {
        // Simula I/O: com thread virtual, bloquear é barato
        return "resultado-" + id + " em " + Thread.currentThread();
    }

    public static void main(String[] args) throws Exception {
        // Executor por-tarefa com threads virtuais (Java 21+):
        try (ExecutorService pool = Executors.newVirtualThreadPerTaskExecutor()) {
            var futuros = new java.util.ArrayList&lt;java.util.concurrent.Future&lt;String&gt;&gt;();
            for (int i = 1; i &lt;= 5; i++) {
                int id = i;
                futuros.add(pool.submit(() -&gt; tarefaBloqueante(id)));
            }
            for (var f : futuros) System.out.println(f.get());
        }
        // Ou, para uma única tarefa: Thread.ofVirtual().start(...).join();
    }
}</pre>
<div class="tip">⚠ Erro comum: usar <code>synchronized</code> em trechos que executam dentro de threads virtuais e bloqueiam. O bloco sincronizado prende a carrier thread — o antídoto é <code>ReentrantLock</code>, que estaciona a thread virtual sem ocupar a física. Regra prática do Loom: sincronize com locks, nunca com <code>synchronized</code> contendo I/O.</div>
<h2>Projeto final sênior: o sistema completo</h2>
<p>O fechamento da trilha é um sistema ponta a ponta no Java moderno, não um exercício de sintaxe. Roteiro mínimo: domínio modelado com records e hierarquia selada de eventos de pedido; API REST Spring Boot em camadas com DTOs; persistência JPA validada por testes Testcontainers sobre PostgreSQL real; autenticação JWT com refresh e <code>@PreAuthorize</code>; endpoint pesado servido por threads virtuais; observabilidade com Actuator e logs estruturados; testes unitários com Mockito, de integração de API e de contrato; Docker, CI em GitHub Actions e documentação com ADRs (decisões registradas) e diagramas C4. Cada item corresponde a uma aula desta trilha — o projeto é a prova de que elas compõem um engenheiro.</p>
<pre>// Esqueleto conceitual do projeto final (Java 21 + Spring Boot 3):
// 1. Domínio:   record PedidoDTO + sealed EventoPedido permits Criado, Pago
// 2. API:       controller -&gt; service (@Transactional) -&gt; JpaRepository
// 3. Banco:     PostgreSQL via Testcontainers nos testes de integração
// 4. Segurança: JWT curto + refresh token + @PreAuthorize por papel
// 5. Escala:    virtual threads no endpoint de relatório pesado
// 6. Proxy:     Actuator (/health, /metrics) + logs JSON com correlation-id
// 7. Entrega:   Dockerfile multi-stage + CI (lint, testes, build, scan)</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Modele uma hierarquia selada de eventos de pedido (criado, pago, enviado, cancelado) como records e implemente um <code>switch</code> exaustivo sem <code>default</code> que o compilador aprove.</li>
<li>Converta o DTO principal do seu projeto atual para record com construtor compacto validando invariantes e prove a igualdade por valor em um teste.</li>
<li>Reescreva um serviço que bloqueia em I/O usando <code>ExecutorService</code> de threads virtuais e compare a legibilidade com a versão reativa equivalente, justificando a escolha.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Java lança semestralmente e suporta LTS a cada dois anos; mire a LTS mais recente viável (21 hoje).</li>
<li>Records geram construtor canônico, acessores e igualdade por valor — DTOs e eventos imutáveis.</li>
<li>Classes seladas fecham hierarquias e habilitam <code>switch</code> exaustivo checado pelo compilador.</li>
<li>Pattern matching casa tipos, desconstrói records e trata <code>null</code> explicitamente no <code>switch</code>.</li>
<li>Threads virtuais tornam o bloqueio em I/O barato e escalável sem apagar a legibilidade sequencial.</li>
<li>O projeto final integra domínio, Spring Boot, testes, segurança, Docker e ADRs — o portfólio do sênior.</li>
</ul>`
};
