/* Aulas completas (deep) — C# e Finanças */
const DEEP_CONTENT_4 = {
'cs-1': `<p><strong>Nesta aula, você vai aprender...</strong> o que é C# e o runtime .NET, como um programa sai do texto para a execução, como declarar variáveis tipadas e inferidas, converter tipos com segurança, ler entrada do usuário sem quebrar diante de dado inválido e escrever saída legível com interpolação de strings — a base sobre a qual todas as outras aulas de C# se apoiam.</p>
<h2>O que é C#, afinal: linguagem, compilador e runtime</h2>
<p>C# é uma linguagem <strong>fortemente tipada, compilada e orientada a objetos</strong>, criada pela Microsoft e hoje mantida em código aberto. Ela roda sobre o .NET, plataforma que inclui a linguagem, uma biblioteca padrão imensa (coleções, HTTP, arquivos, JSON, criptografia) e o runtime CLR (Common Language Runtime). Pense na relação como livro e livraria: o C# é a forma de escrever, o .NET é o acervo de ferramentas prontas, e o CLR é o leitor que executa o livro na máquina. Essa separação explica por que o mesmo C# aparece em aplicativo Windows, API web, jogo na Unity, serviço em nuvem e aplicativo mobile: muda o "palco", não o idioma.</p>
<p>Ao compilar, o compilador C# não gera código de máquina direto: gera <strong>IL (Intermediate Language)</strong>, um código intermediário independente do processador. Ao executar, o JIT (just-in-time compiler) traduz a IL para código nativo da máquina atual, e o CLR administra memória (coleta de lixo — GC), tipos, exceções e segurança. Analogia útil: a IL é uma receita escrita em linguagem universal; o JIT é o cozinheiro que adapta a receita às panelas da sua cozinha. É por isso que o desempenho melhora após o "aquecimento" do processo e por que ferramentas medem warmup antes de comparar benchmarks.</p>
<h2>Primeiro programa: anatomia completa, não só "Olá, mundo"</h2>
<p>Todo programa executável começa em um ponto de entrada. Na forma clássica, esse ponto é o método <code>Main</code> dentro de uma classe. Cada palavra dessa declaração tem função: <code>static</code> significa que não precisa instanciar a classe para chamar; <code>void</code> indica que nada é retornado; <code>Main</code> é o nome convencional que o CLR procura; e <code>string[] args</code>, quando presente, recebe argumentos passados pela linha de comando. O <code>using System;</code> importa o namespace onde moram tipos fundamentais como <code>Console</code>, <code>Math</code> e <code>DateTime</code>.</p>
<pre>// Programa clássico — .NET moderno aceita também "top-level statements"
// (sem classe nem Main), mas entender a forma clássica evita confusão ao ler legado.
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("Olá, mundo!");   // escreve e quebra a linha
        Console.Write("Sem quebra de linha"); // continua na mesma linha
    }
}</pre>
<p>Em projetos gerados com <code>dotnet new console</code>, você verá a forma enxuta de declarações no nível superior: o compilador sintetiza classe e <code>Main</code> para você. Use a forma curta no dia a dia, mas saiba reconhecer a forma longa em código de empresa, tutoriais antigos e entrevistas. Quem só aprende a forma curta trava ao depurar um projeto herdado.</p>
<h2>Variáveis e tipos: a memória tem contrato</h2>
<p>Declarar uma variável em C# é assinar um contrato: nome, tipo e escopo. O tipo define quanto espaço ocupa, quais operações aceita e quando um valor pode ser convertido implicitamente. <code>int</code> é inteiro de 32 bits; <code>long</code>, de 64 bits, para valores grandes como população ou arquivo em bytes; <code>double</code> é decimal de ponto flutuante de 64 bits, ótimo para física e medidas aproximadas, péssimo para dinheiro preciso; <code>decimal</code> é decimal exato, feito para moeda; <code>string</code> é texto (objeto, imutável); <code>bool</code> é verdadeiro/falso; <code>char</code> é um único caractere entre aspas simples. A palavra-chave <code>var</code> não cria "tipo dinâmico": ela apenas pede para o compilador inferir o tipo a partir do valor inicial — <code>var x = 42;</code> é <code>int</code> para sempre, e atribuir texto depois é erro de compilação.</p>
<pre>int idade = 25;                    // inteiro 32 bits
long populacao = 8_000_000_000L;   // 64 bits (sufixo L; underscore melhora leitura)
double altura = 1.75;              // ponto flutuante — aproximado!
decimal preco = 19.99m;            // dinheiro: exato (sufixo m)
string nome = "Rafael";            // texto
bool ativo = true;                 // booleano
char letra = 'A';                  // um caractere (aspas simples)
var automatico = 42;               // inferido: int
const double PI = 3.14159;         // constante: nunca muda
int semValor;                      // erro se usar antes de atribuir!</pre>
<div class="tip">💡 Regra de bolso para tipos numéricos: dinheiro é <code>decimal</code>, medida científica é <code>double</code>, contagem é <code>int</code>/<code>long</code>. Se você somar 0.1 + 0.2 em double cem vezes, o erro acumulado aparece — em decimal, não.</div>
<h2>Conversão de tipos: Parse, ToString, Convert e cast</h2>
<p>Existem quatro famílias de conversão. <strong>Implícita</strong>: o compilador converte sozinho quando é seguro (<code>int</code> para <code>long</code>, <code>int</code> para <code>double</code>). <strong>Explícita (cast)</strong>: você assume o risco, o compilador obedece — e pode perder informação, como ao truncar <code>(int)9.7</code> para 9. <strong>Parse/ToString</strong>: converter entre texto e número, com cultura (pt-BR usa vírgula decimal!) e possibilidade de exceção. <strong>Convert</strong>: classe utilitária que lida com vários tipos e trata <code>null</code> como padrão. O ponto crítico de recepção de bugs no Brasil: <code>double.Parse("19.99")</code> pode falhar em máquina com cultura pt-BR, onde o separador é vírgula. Em código robusto, use <code>TryParse</code>, que retorna bool em vez de explodir.</p>
<pre>int n = int.Parse("123");               // pode lançar FormatException
string s = preco.ToString("C", cultura); // "R$ 19,99" em pt-BR
double d = Convert.ToDouble(n);
int truncado = (int)9.7;                // cast trunca: 9 (não arredonda!)

// Forma segura: TryParse nunca lança para entrada inválida
if (int.TryParse("abc", out int numero))
    Console.WriteLine($"Converteu: {numero}");
else
    Console.WriteLine("Não é um número inteiro válido.");</pre>
<div class="tip">⚠ C# é <strong>fortemente tipado</strong>: <code>int x = "texto"</code> nem compila. Isso pega bugs em tempo de compilação, não em produção. Use o compilador como primeiro revisor: se o código compila, uma classe inteira de erros já foi eliminada.</div>
<h2>Entrada, saída e interpolação de strings</h2>
<p><code>Console.ReadLine()</code> lê uma linha e devolve <code>string</code> (ou <code>null</code> em fim de arquivo/Ctrl+Z). <code>Console.WriteLine</code> escreve com quebra. A interpolação com <code>$"..."</code> permite embutir expressões entre chaves diretamente no texto — muito mais legível que concatenar com <code>+</code>, e o compilador gera código eficiente por baixo. Para formatação numérica, use especificadores: <code>{preco:C2}</code> para moeda com 2 casas, <code>{preco:F2}</code> para fixo, <code>{data:dd/MM/yyyy}</code> para datas. Trate sempre a entrada como hostil: usuário digita letra onde se espera número, deixa vazio, cola com espaço — seu programa deve pedir de novo, não cair.</p>
<pre>string entrada = Console.ReadLine();
int numero;
while (!int.TryParse(entrada, out numero))
{
    Console.Write("Valor inválido. Digite um inteiro: ");
    entrada = Console.ReadLine();
}

string nome = "Ana";
decimal saldo = 1500.50m;
Console.WriteLine($"Olá, {nome}! Seu saldo é {saldo:C2}."); // Olá, Ana! Seu saldo é R$ 1.500,50.</pre>
<h2>Nomes, nullable e boas práticas de leitura</h2>
<p>Convenções .NET: tipos e métodos em <code>PascalCase</code> (<code>ContaBancaria</code>, <code>Depositar</code>), variáveis locais e parâmetros em <code>camelCase</code> (<code>saldoInicial</code>), campos privados com underscore (<code>_saldo</code>). Nome bom dispensa comentário: <code>idadeDoUsuario</code> vence <code>x</code>. Desde o C# 8, referência anulável (<code>string?</code>) declara explicitamente que o valor pode ser nulo, e o compilador avisa onde você esqueceu de checar — use projetos com <code>&lt;Nullable&gt;enable&lt;/Nullable&gt;</code> e trate <code>null</code> como cidadão de primeira classe, não como surpresa.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um console que pergunte nome, idade e salário (decimal). Valide os números com <code>TryParse</code> em laço até aceitar. Imprima uma ficha formatada com interpolação: nome maiúsculo, idade entre parênteses e salário em moeda pt-BR.</li>
<li>Some 0.1m consigo mesmo 10 vezes em <code>decimal</code> e em <code>double</code>; imprima ambos com 20 casas. Explique em comentário onde divergem e por quê dinheiro exige decimal.</li>
<li>Escreva um conversor de temperatura (Celsius para Fahrenheit e Kelvin) usando os três tipos numéricos apropriados e mostre o resultado com <code>F1</code>. Teste com entrada inválida digitada de propósito.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>C# compila para IL, executada pelo CLR com JIT, GC e biblioteca padrão .NET.</li>
<li>Tipos são contrato: int/long contam, double mede, decimal é dinheiro, string é texto, bool decide.</li>
<li><code>var</code> infere o tipo uma única vez; não é dinâmico.</li>
<li>Conversão segura de texto usa <code>TryParse</code>; cast trunca, não arredonda.</li>
<li>Interpolação <code>$"..."</code> com formatadores (<code>C2</code>, <code>F2</code>) é a forma padrão de saída.</li>
<li>Toda entrada do usuário é inválida até provar o contrário.</li>
</ul>`,
'cs-2': `<p><strong>Nesta aula, você vai aprender...</strong> a controlar o fluxo de um programa C# com if/else encadeado, switch tradicional e switch expression moderna, os quatro laços (for, foreach, while, do-while), break e continue, e o pattern matching que transformou condicionais em código declarativo e seguro em C# 8 e superior.</p>
<h2> if/else: decisões em cascata e a armadilha do else esquecido</h2>
<p>Um <code>if</code> avalia uma condição booleana e executa um bloco se verdadeira. A forma encadeada <code>else if</code> cria uma escada: o runtime testa cada degrau em ordem e entra no primeiro verdadeiro, ignorando os demais. A ordem importa tanto quanto as condições: testar <code>&gt;= 70</code> antes de <code>&gt;= 90</code> classificaria todo "A" como "B". Regra de engenharia: ordene do mais específico (ou maior limiar) para o mais geral, e termine sempre com um <code>else</code> de segurança que captura o inesperado — sem ele, entradas fora do previsto passam silenciosamente.</p>
<pre>if (nota &gt;= 90) {
    Console.WriteLine("A");
} else if (nota &gt;= 70) {
    Console.WriteLine("B");
} else if (nota &gt;= 50) {
    Console.WriteLine("C — recuperação");
} else {
    Console.WriteLine("Reprovado");
}

// Operador ternário: if/else de valor único em uma linha
string status = idade &gt;= 18 ? "adulto" : "menor de idade";</pre>
<h2>Switch clássico e switch expression: de comando a expressão</h2>
<p>O <code>switch</code> tradicional compara um valor contra vários casos fixos. Em C#, cada <code>case</code> precisa terminar com <code>break</code>, <code>return</code> ou <code>throw</code> — esqueceu, o compilador reclama (diferente do JavaScript, onde a execução "vaza"). Já a <strong>switch expression</strong> (C# 8+) devolve um valor, exige exaustividade (o padrão <code>_</code>) e aceita padrões relacionais e lógicos com <code>or</code>, <code>and</code>, <code>not</code> e cláusulas <code>when</code>. É pattern matching de verdade: combina tipo, faixa e guarda em uma declaração só, e o compilador garante que nenhum caso ficou descoberto. Analogia: o switch clássico é um quadro de avisos com etiquetas; a switch expression é uma tabela-verdade que o compilador confere inteira.</p>
<pre>// Switch clássico com sentenças
switch (diaNumero)
{
    case 6:
    case 7:
        Console.WriteLine("Fim de semana");
        break;
    default:
        Console.WriteLine("Dia útil");
        break;
}

// Switch expression: valor, exaustivo, com padrões
string resultado = apelido switch
{
    "Sábado" or "Domingo" =&gt; "Fim de semana",
    "Segunda" =&gt; "Começa a semana",
    var d when d.StartsWith("S") =&gt; "Dia começando com S",
    _ =&gt; "Dia normal"
};

// Faixas numéricas com padrões relacionais
string faixa = nota switch
{
    &gt;= 90 =&gt; "Excelente",
    &gt;= 70 =&gt; "Aprovado",
    &gt;= 50 =&gt; "Recuperação",
    _ =&gt; "Reprovado"
};</pre>
<div class="tip">💡 Prefira switch expression quando o resultado é um valor e os casos são padrões. Ela elimina o <code>break</code> esquecido, força o caso padrão e deixa a ausência de cobertura como erro de compilação — não de produção.</div>
<h2>Laços: for, foreach, while e do-while — escolhendo a ferramenta certa</h2>
<p>Laço é repetição com condição de parada. A escolha depende do que você sabe de antemão. <strong>for</strong>: você conhece o número de iterações ou precisa do índice (inicialização, condição, incremento). <strong>foreach</strong>: você só precisa de cada elemento de uma coleção, sem índice — o compilador elimina a classe inteira de erros de índice fora do limite. <strong>while</strong>: repete "enquanto" uma condição externa mudar (ex.: tentativas, entrada do usuário). <strong>do-while</strong>: executa ao menos uma vez e testa no fim — perfeito para menus e validações que precisam da primeira leitura antes de decidir continuar.</p>
<pre>// for: conhecido, com índice
for (int i = 0; i &lt; 10; i++) {
    Console.WriteLine(i); // 0..9
}

// foreach: coleção, sem índice — o mais seguro
foreach (string fruta in frutas) {
    Console.WriteLine(fruta);
}

// while: condição externa
int tentativas = 0;
while (tentativas &lt; 3) {
    tentativas++;
}

// do-while: ao menos uma vez (menu)
string opcao;
do {
    MostrarMenu();
    opcao = Console.ReadLine();
} while (opcao != "0");</pre>
<h2>break, continue e a anatomia do loop infinito</h2>
<p><code>break</code> encerra o laço na hora; <code>continue</code> pula para a próxima iteração, ignorando o restante do bloco. Juntos, permitem escrever laços "para sempre" com saídas explícitas — mas cada saída precisa ser intencional e visível. O loop infinito clássico nasce de esquecer o incremento no <code>while</code> ou de inverter a condição (<code>for (int i = 0; i &gt; 5; i++)</code> nunca executa; <code>i &lt; 5; i--</code> executa para sempre e lança exceção ao estourar o int). Antes de rodar, pergunte: quem muda a variável da condição? Alguma saída cobre o caso pensado? Se não sabe responder, simplifique.</p>
<pre>for (int i = 0; i &lt; 100; i++) {
    if (i == 5) break;        // sai do loop
    if (i % 2 == 0) continue; // pula os pares
    Console.WriteLine(i);     // ímpares: 1, 3
}

// Leitura válida repetida com while + TryParse (padrão reutilizável)
int idade;
Console.Write("Idade: ");
while (!int.TryParse(Console.ReadLine(), out idade) || idade &lt; 0)
    Console.Write("Inválida. Idade não negativa: ");</pre>
<div class="tip">⚠ <code>foreach</code> é a forma mais segura de percorrer coleções — evita erros de índice fora do limite. Mas ele <strong>lança exceção</strong> se a coleção for modificada durante a iteração: nada de adicionar itens à lista dentro do próprio foreach.</div>
<h2>Pattern matching avançado: quando, tipos e tuplas</h2>
<p>Pattern matching vai além de comparar valores: casa <strong>tipos</strong> (o padrão <code>ContaPoupanca c</code> já declara e converte), <strong>faixas</strong>, <strong>propriedades</strong> e até <strong>tuplas</strong>. Em um <code>if</code>, verificações encadeadas viram uma linha legível com <code>is</code> e combinadores lógicos. Em switch, um <code>when</code> adiciona guarda arbitrária. O ganho prático é enorme: menos casts manuais, menos ifs aninhados difíceis de auditar, e o compilador aponta padrões inalcançáveis (código morto após um padrão geral) como aviso.</p>
<pre>string Classificar(object item) =&gt; item switch
{
    int n when n &lt; 0 =&gt; "inteiro negativo",
    int n =&gt; $"inteiro positivo: {n}",
    string s when s.Length &gt; 10 =&gt; "texto longo",
    string s =&gt; $"texto curto: {s}",
    null =&gt; "nulo",
    _ =&gt; "outro tipo"
};

// if com padrão de tipo: nada de cast manual
if (item is ContaPoupanca poupanca) {
    poupanca.RenderizarJuros();
}</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Classifique um IMC com switch expression e padrões relacionais (&lt; 18,5 / &lt; 25 / &lt; 30 / demais). Valide altura e peso com TryParse antes.</li>
<li>Imprima a tabuada do 7 com for, com while e com do-while. Confirme que os três produzem a mesma saída e explique quando cada um é a escolha natural.</li>
<li>Escreva um menu em do-while (1 cadastrar, 2 listar, 0 sair) com switch clássico e break no ponto certo. Digite uma opção inválida e garanta que o programa não morre.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>If/else em cascata: ordem dos testes é parte da correção.</li>
<li>Switch expression devolve valor, é exaustiva e aceita padrões e guardas.</li>
<li>For tem índice; foreach não precisa; while testa antes; do-while testa depois.</li>
<li>Break sai, continue pula; todo laço precisa de progresso visível.</li>
<li>Pattern matching casa tipo, faixa e tupla sem casts manuais.</li>
<li>Modificar coleção dentro do foreach lança exceção — colete e aplique depois.</li>
</ul>`,
'cs-3': `<p><strong>Nesta aula, você vai aprender...</strong> a diferença entre array de tamanho fixo e <code>List&lt;T&gt;</code> dinâmica, como usar <code>Dictionary</code>, <code>HashSet</code>, pilha e fila, quais são os custos reais de cada operação e como o LINQ consulta coleções com Where, OrderBy, Sum e agregações — o alicerce de dados de qualquer programa C# sério.</p>
<h2>Arrays: memória contígua, tamanho fixo, velocidade máxima</h2>
<p>Um array é um bloco contíguo de memória com comprimento imutável: você declara <code>new int[4]</code> e aquele espaço nunca cresce. Em compensação, o acesso por índice é O(1) puro — aritmética de ponteiro, sem camadas. Arrays são a matéria-prima sob o capô de quase toda coleção .NET (<code>List&lt;T&gt;</code> é um array com esteroides) e a escolha certa quando o tamanho é conhecido e fixo: buffers, grades de pixels, notas de uma turma já fechada. A sintaxe de inicialização <code>{ 5, 2, 8, 1 }</code> cria e preenche em uma linha; <code>Array.Sort</code> ordena no lugar.</p>
<pre>int[] notas = new int[4];        // tamanho fixo: 4 posições
notas[0] = 8;

int[] valores = { 5, 2, 8, 1 };  // criação + preenchimento
int[] ordenado = valores;
Array.Sort(ordenado);            // [1, 2, 5, 8] (ordena valores também!)

Console.WriteLine(valores.Length); // 4 — e valores ficou ordenado também (mesma referência!)</pre>
<div class="tip">💡 Cuidado: <code>int[] b = a;</code> copia a <strong>referência</strong>, não o conteúdo. Ordenar <code>b</code> ordena <code>a</code>. Para cópia real, use <code>(int[])a.Clone()</code> ou <code>Array.Copy</code>.</div>
<h2>List&lt;T&gt;: o array que cresce — e o custo de crescer</h2>
<p><code>List&lt;T&gt;</code> (em <code>System.Collections.Generic</code>) encapsula um array interno com propriedade <code>Capacity</code>: quando o tamanho atinge a capacidade, a lista dobra o array, copia tudo e descarta o antigo. Adicionar no fim é amortizado O(1), mas inserir/remover no meio desloca elementos — O(n). Para uso geral, List é a estrutura padrão do C#: cresce sozinha, indexa como array, filtra bem com LINQ. Se você sabe o tamanho final, passe a capacidade no construtor (<code>new List&lt;T&gt;(estimativa)</code>) e evite realocações repetidas em laços quentes.</p>
<pre>List&lt;string&gt; nomes = new List&lt;string&gt;();
nomes.Add("Ana");
nomes.Add("Bruno");
nomes.Remove("Ana");
Console.WriteLine(nomes.Count);      // 1
Console.WriteLine(nomes[0]);         // "Bruno"
Console.WriteLine(nomes.Contains("Bruno")); // true

// Percorrendo com foreach clássico
foreach (var n in nomes) Console.WriteLine(n);</pre>
<h2>Dicionários, conjuntos, pilha e fila: escolher pela pergunta</h2>
<p>Cada coleção responde a uma pergunta diferente. <strong>Dictionary&lt;K,V&gt;</strong> responde "qual o valor desta chave?" em O(1) médio via hash — ideal para cache, contagens e mapas. <strong>HashSet&lt;T&gt;</strong> responde "esse item já existe?" e suporta Union/Intersect/Except em O(n) — ideal para deduplicar e comparar conjuntos. <strong>Stack&lt;T&gt;</strong> é LIFO (último a entrar, primeiro a sair) para desfazer ações e processar profundidade; <strong>Queue&lt;T&gt;</strong> é FIFO para fila de tarefas e ordem de chegada. A pergunta errada para a estrutura vira busca linear escondida: procurar com <code>List.Contains</code> em 1 milhão de itens é O(n) por vez; no HashSet, O(1).</p>
<pre>Dictionary&lt;string, int&gt; idades = new Dictionary&lt;string, int&gt;();
idades["Rafael"] = 25;

if (idades.TryGetValue("Rafael", out int idade)) // seguro: sem exceção
    Console.WriteLine(idade);

// HashSet: sem duplicatas, operações de conjunto
var alunosA = new HashSet&lt;string&gt; { "Ana", "Bruno", "Caio" };
var alunosB = new HashSet&lt;string&gt; { "Bruno", "Duda" };
alunosA.IntersectWith(alunosB); // alunosA = { "Bruno" }

// Pilha e fila
var historico = new Stack&lt;string&gt;();
historico.Push("abrir arquivo");
historico.Pop(); // desfaz a última ação (LIFO)</pre>
<div class="tip">⚠ Acessar chave inexistente com <code>dict[chave]</code> lança <code>KeyNotFoundException</code>. Para leitura segura use <code>TryGetValue</code> — retorne <code>bool</code> e o valor via <code>out</code>, sem exceção no caminho normal.</div>
<h2>LINQ: consultar coleções como SQL, com execução preguiçosa</h2>
<p>LINQ (Language Integrated Query) integra consulta à linguagem: você descreve <em>o que</em> quer (filtrar, ordenar, projetar, agregar) e o runtime decide <em>como</em> iterar. A sintaxe fluente encadeia métodos com lambdas; a sintaxe de consulta (<code>from ... where ... select</code>) lembra SQL. Essencial: LINQ é <strong>lazy</strong> — nada executa até você enumerar (foreach, ToList, Count, Sum). Isso permite compor pipelines enormes declarativamente, mas também esconde custo: um <code>ToList()</code> no meio materializa cedo; três <code>Where</code> seguidos iteram três vezes (combine com <code>&amp;&amp;</code> em um só). Em caminhos quentes, um <code>for</code> manual pode alocar menos — meça antes de otimizar.</p>
<pre>var numeros = new List&lt;int&gt; { 3, 17, 8, 25, 1, 12 };

var maiores = numeros.Where(n =&gt; n &gt; 18).ToList();      // [25]
var soma = numeros.Sum();                                // 66
var primeiro = numeros.FirstOrDefault(n =&gt; n &gt; 10);     // 17
var ordenados = numeros.OrderByDescending(n =&gt; n).ToList(); // [25,17,12,8,3,1]

// Consulta estilo SQL (query syntax) — equivalente
var consulta = from n in numeros
               where n &gt; 10
               orderby n descending
               select n * 2;</pre>
<h2>Complexidade honesta: o quadro que você leva para a vida</h2>
<p>Guardar a tabela de custos evita decisões caras. <code>List</code>: índice O(1), fim O(1) amortizado, meio O(n). <code>Dictionary/HashSet</code>: busca/inserção O(1) médio, mas O(n) no pior caso de colisões bem forjadas. <code>SortedSet/SortedDictionary</code>: O(log n) sempre, mantendo ordem. <code>Queue/Stack</code>: O(1) nas pontas. Em entrevistas e em produção, a pergunta é sempre a mesma: "qual operação domina o seu caso de uso?" Se é busca por chave, dicionário; se é ordem de chegada, fila; se é conjunto sem repetição, HashSet. Estrutura certa é o design mais barato que existe.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma List de produtos (nome, preço). Filtre os acima de R$ 100 com LINQ, ordene por preço descendente e some o total. Depois refaça com foreach manual e compare as linhas de código.</li>
<li>Use um Dictionary para contar a frequência de cada letra na frase "amanha vai ser outro dia". Imprima ordenado pela frequência decrescente.</li>
<li>Simule uma pilha de ações "digitar", "apagar", "desfazer": ao receber "desfazer", faça Pop e mostre o estado. Explique por que LIFO é a única estrutura correta aqui.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Array: fixo e rapidíssimo por índice; List: cresce dobrando a capacidade.</li>
<li>Cópia por atribuição de array é por referência — clone para independência.</li>
<li>Dictionary busca por chave; HashSet deduplica; Stack é LIFO; Queue é FIFO.</li>
<li>TryGetValue lê sem exceção; indexador de chave ausente lança.</li>
<li>LINQ é lazy: só executa ao enumerar; combine filtros e materialize no fim.</li>
<li>Complexidade da estrutura certa vale mais que micro-otimização de código.</li>
</ul>`,
'cs-4': `<p><strong>Nesta aula, você vai aprender...</strong> orientação a objetos em C# na prática: classes, construtores, encapsulamento com campos privados e propriedades, métodos com validação, herança com base e sealed, interfaces como contratos e records como tipos de valor — modelando uma conta bancária completa que você pode reutilizar em qualquer projeto.</p>
<h2>Classe e objeto: molde e instância</h2>
<p>Uma <strong>classe</strong> é o molde: define quais dados um objeto carrega (campos e propriedades) e quais comportamentos ele oferece (métodos e construtores). Um <strong>objeto</strong> é a instância criada com <code>new</code>: ocupa memória própria, com valores próprios. Analogia clássica e ainda a melhor: a classe é a planta da casa; cada objeto é uma casa construída com a mesma planta, mas com moradores, móveis e saldo diferentes. Em C#, tudo herda de <code>object</code> — até sua classe mais simples tem <code>ToString</code>, <code>Equals</code> e <code>GetHashCode</code> disponíveis.</p>
<h2>Encapsulamento: esconder o mecanismo, expor o contrato</h2>
<p>Encapsulamento é a ideia de que o interior do objeto é privado e o exterior é um contrato público estreito. O campo <code>_saldo</code> é <code>private</code>: ninguém de fora lê ou escreve direto. A propriedade <code>Saldo</code> só lê. Os métodos <code>Depositar</code> e <code>Sacar</code> validam antes de mudar estado — assim, invariantes ("saldo nunca nasce negativo por acidente", "valor é positivo") vivem em um único lugar. Se o saldo fosse público, qualquer parte do sistema poderia fazer <code>conta._saldo = -9999</code> e nenhuma regra sobreviveria. Regra prática: campo privado por padrão; propriedade pública só quando a exposição é deliberada.</p>
<pre>public class ContaBancaria
{
    // campos privados (encapsulamento)
    private decimal _saldo;
    public string Titular { get; set; }

    // construtor
    public ContaBancaria(string titular, decimal saldoInicial)
    {
        Titular = titular;
        _saldo = saldoInicial;
        if (saldoInicial &lt; 0)
            throw new ArgumentOutOfRangeException(nameof(saldoInicial));
    }

    // propriedade somente leitura
    public decimal Saldo
    {
        get { return _saldo; }
    }

    // métodos com validação
    public void Depositar(decimal valor)
    {
        if (valor &lt;= 0) throw new ArgumentException("Valor inválido");
        _saldo += valor;
    }

    public bool Sacar(decimal valor)
    {
        if (valor &lt;= 0 || valor &gt; _saldo) return false;
        _saldo -= valor;
        return true;
    }
    // método protegido para subclasses usarem o mesmo saldo
    protected void Ajustar(decimal delta) =&gt; _saldo += delta;
}</pre>
<h2>Propriedades modernas: get/set automáticas e expressão</h2>
<p>As propriedades autoimplementadas (<code>{ get; set; }</code>) são açúcar do compilador: para cada propriedade, ele gera um campo escondido e métodos de acesso transparentes. Você escreve uma linha; o IL ganha o boilerplate completo. Variações úteis: <code>private set</code> (só a classe escreve), <code>init</code> (só na criação do objeto, ideal para imutabilidade), propriedade somente de leitura calculada com <code>=&gt;</code> (expression-bodied). Em C# 11, <code>required</code> força a presença na inicialização. A lição de design: prefira propriedades a campos públicos — amanhã você pode transformar o campo em lógica validada sem quebrar quem consome.</p>
<pre>var conta = new ContaBancaria("Rafael", 1000m);
conta.Depositar(500m);
conta.Sacar(200m);
Console.WriteLine(conta.Saldo);  // 1300

public class Produto
{
    public required string Nome { get; init; }      // obrigatório ao criar
    public decimal Preco { get; private set; }      // só a classe altera
    public decimal PrecoComDesconto =&gt; Preco * 0.9m; // calculado, sem campo
}</pre>
<div class="tip">💡 Propriedades com <code>{ get; set; }</code> são atalhos do compilador — use-as em vez de escrever get/set manuais. Reserve o corpo completo para quando precisar de validação, cache ou conversão.</div>
<h2>Herança: quando "é um" e quando é armadilha</h2>
<p>Herança permite que uma classe derive de outra com <code>: NomeDaBase</code>. A derivada recebe membros públicos e protegidos da base e pode especializar comportamento com <code>virtual</code>/<code>override</code>. O construtor da derivada chama o da base com <code>: base(...)</code>. O problema clássico surge quando a base tem campo <code>private</code>: a derivada não enxerga — por isso modelamos o saldo com método <code>protected</code> ou propriedade <code>protected</code>. Herança é acoplamento forte: mudar a base pode quebrar todas as derivadas (base class frágil). Reserve herança para relações "é um" estáveis (ContaPoupanca <em>é uma</em> ContaBancaria; já Quadrado <em>é um</em> Retângulo é o exemplo clássico que quebra — cuidado) e prefira composição no resto.</p>
<pre>public class ContaPoupanca : ContaBancaria
{
    public double TaxaJuros { get; set; }

    public ContaPoupanca(string titular, decimal saldo)
        : base(titular, saldo) { }

    public void RenderizarJuros()
    {
        // usa Ajustar (protected) em vez de tocar campo privado da base
        Ajustar(Saldo * (decimal)TaxaJuros);
    }
}

// Polimorfismo: importe pelo tipo base, execute o comportamento da derivada
ContaBancaria c = new ContaPoupanca("Ana", 2000m);
((ContaPoupanca)c).RenderizarJuros();</pre>
<h2>Interfaces, abstract e records: contratos e valores</h2>
<p>Uma <strong>interface</strong> declara um contrato sem implementação (em C# moderno pode ter métodos padrão, mas a essência é contrato): quem promete <code>Fechar()</code> pode ser usado onde <code>IFechavel</code> é esperado, sem herdar nada. Isso desacopla: troque Servidor por Arquivo, e o código que chama <code>Fechar()</code> não muda. Uma classe <strong>abstrata</strong> é um molde parcial: mistura membros implementados com abstratos que toda derivada é obrigada a completar; não pode ser instanciada diretamente. <strong>Records</strong> (C# 9+) são classes de valor: igualdade estrutural, <code>ToString</code> e <code>with</code> automáticos — perfeitos para DTOs e eventos. <code>sealed</code> fecha a herança de uma classe ou método, by design.</p>
<pre>public interface IFechavel
{
    void Fechar();
}

public class Servidor : IFechavel
{
    public void Fechar() { /* encerra conexões */ Console.WriteLine("Fechado"); }
}

// Uso via interface — o chamador não conhece a classe concreta
IFechavel recurso = new Servidor();
recurso.Fechar();

// Record: igualdade por valor, imutabilidade com with
public record Endereco(string Cidade, string UF);
var e1 = new Endereco("São Paulo", "SP");
var e2 = e1 with { Cidade = "Campinas" }; // nova instância, e1 intacto</pre>
<div class="tip">⚠ Herança não é reuso de código gratuito: ela cria dependência permanente entre base e derivada. Antes de herdar, pergunte "uma ContaPoupanca <em>é</em> uma ContaBancaria em todas as situações?" Se a resposta hesita, componha (TEM um) em vez de herdar (É um).</div>
<h2>Exercício proposto</h2>
<ol>
<li>Estenda a ContaBancaria com Transferir(destino, valor) que usa Sacar e Depositar e só completa se o saque for bem-sucedido. Teste saldo insuficiente.</li>
<li>Crie ContaCorrente : ContaBancaria com limite de cheque especial: Saldo pode ficar negativo até -limite. Sobrescreva Sacar com virtual/override e explique por que o método da base precisou ser virtual.</li>
<li>Defina interface INotificador com Enviar(mensagem) e duas implementações (Email, SMS). Escreva um Pedido que notifica sem conhecer as classes concretas — só a interface.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Classe é o molde; objeto é a instância com estado próprio.</li>
<li>Encapsulamento: campo privado, propriedade pública estreita, invariante em um lugar.</li>
<li>Propriedades autoimplementadas eliminam boilerplate de get/set.</li>
<li>Herança modela "é um" estável; composição modela "tem um" flexível.</li>
<li>Interface é contrato plugável; abstract é molde parcial obrigatório.</li>
<li>Records dão igualdade por valor e imutabilidade barata com <code>with</code>.</li>
</ul>`,
'cs-5': `<p><strong>Nesta aula, você vai aprender...</strong> a tratar erros em C# com try/catch/finally, a hierarquia de exceções e quando cada tipo aparece, a lançar exceções com informações úteis, a criar exceções próprias de domínio e a decidir entre exceção, TryParse e retorno booleano sem esconder bugs nem poluir o fluxo normal do programa.</p>
<h2>Exceções: erros que interrompem e carregam contexto</h2>
<p>Uma exceção é um objeto lançado quando algo impossível acontece no meio de uma operação: texto inválido vira número, divisão por zero, índice fora do array, objeto nulo acessado. Ao ser lançada, ela <strong>interrompe o método atual</strong>, desfaz a pilha de chamadas procurando um <code>catch</code> compatível e carrega três tesouros: tipo, mensagem e stack trace (o caminho exato de métodos até a falha). Pense nela como um alarme de incêndio com endereço: não apaga o fogo, mas leva você até ele em segundos. Em C#, tudo deriva de <code>System.Exception</code>; tipos como <code>FormatException</code>, <code>NullReferenceException</code>, <code>IndexOutOfRangeException</code> e <code>DivideByZeroException</code> são especializações desse alarme.</p>
<pre>try {
    int n = int.Parse(entradaInvalida);   // pode lançar FormatException
    Console.WriteLine(n);
} catch (FormatException) {
    Console.WriteLine("Número inválido!");
} catch (Exception ex) {
    Console.WriteLine("Erro: " + ex.Message);
} finally {
    Console.WriteLine("Sempre executa (limpeza)");
}</pre>
<h2>try, catch e finally: a anatomia do bloco</h2>
<p>O <code>try</code> envolve o código arriscado. Cada <code>catch</code> captura um tipo específico — a ordem importa: do mais específico para o mais geral, porque um <code>catch (Exception)</code> antes de <code>catch (FormatException)</code> torna o segundo inalcançável (aviso do compilador). O <code>finally</code> executa <strong>sempre</strong>: sucesso, exceção tratada ou não, até <code>return</code> dentro do try ele roda antes de sair. É o lugar de liberar recursos determinísticos — fechar arquivo, devolver conexão ao pool, apagar temporário. Em código moderno, <code>using</code> declara esse finally automaticamente para tipos descartáveis.</p>
<div class="tip">💡 Capture o mais específico possível e trate na borda certa: a camada que entende o erro (a UI pede de novo; o domínio lança; a infraestrutura registra). Capturar genérico no meio do caminho costuma esconder o bug em vez de resolvê-lo.</div>
<h2>Tipos comuns de exceção e o que cada um denuncia</h2>
<p>Cada tipo conta uma história distinta sobre o defeito. <code>FormatException</code>: o dado de entrada não está no formato esperado — quase sempre entrada de usuário ou arquivo malformado. <code>NullReferenceException</code>: você acessou membro de referência nula — quase sempre variável não inicializada ou busca que retornou nulo sem checagem. <code>IndexOutOfRangeException</code>: índice fora dos limites do array ou lista. <code>ArgumentException</code> e suas filhas (<code>ArgumentNullException</code>, <code>ArgumentOutOfRangeException</code>): chamador passou parâmetro inválido — contrato violado na porta de entrada.</p>
<pre>try {
    string s = null;
    int t = s.Length;              // NullReferenceException
    int[] v = { 1, 2 };
    Console.WriteLine(v[5]);       // IndexOutOfRangeException
    int r = 10 / 0;                // DivideByZeroException
}
catch (NullReferenceException ex) { Console.WriteLine($"Nulo: {ex.Message}"); }
catch (IndexOutOfRangeException ex) { Console.WriteLine($"Índice: {ex.Message}"); }
catch (DivideByZeroException ex) { Console.WriteLine($"Divisão: {ex.Message}"); }</pre>
<h2>Lançando exceções: falhe cedo, falhe com contexto</h2>
<p>Quando um método recebe parâmetro impossível, a conduta profissional é lançar na hora, com mensagem que diga <strong>qual valor</strong> e <strong>qual regra</strong> foram violados. Isso transforma um defeito silencioso (saldo negativo propagando-se por cinco classes) em um diagnóstico imediato na linha exata. Use <code>nameof(parametro)</code> para nomear o culpado — o compilador renomeia junto se você refatorar. Nunca lance exceção genérica nua para erro de domínio: crie tipo próprio, como abaixo, para que quem chama capture <em>exatamente</em> esse caso sem pescar exceções alheias.</p>
<pre>public void Retirar(decimal valor)
{
    if (valor &lt; 0)
        throw new ArgumentOutOfRangeException(nameof(valor), valor,
            "Valor não pode ser negativo");
    if (valor &gt; Saldo) // _saldo encapsulado no exemplo da aula de POO
        throw new SaldoInsuficienteException(
            $"Saldo {Saldo:C2} insuficiente para {valor:C2}");
}

public class SaldoInsuficienteException : Exception
{
    public SaldoInsuficienteException(string msg) : base(msg) { }
    public SaldoInsuficienteException(string msg, Exception inner) : base(msg, inner) { }
}</pre>
<div class="tip">⚠ Nunca capture <code>Exception</code> genérico sem registrar o erro — você esconde bugs. Capture específico; se precisar capturar o geral na borda do sistema, registre stack trace completo e relance ou devolva erro padronizado ao usuário, nunca engula em silêncio.</div>
<h2>Exceção ou retorno? A decisão que separa fluxo de falha</h2>
<p>Exceção é para condições <strong>excepcionais</strong>: raras, inesperadas, impossíveis de contornar localmente. Não use exceção para fluxo esperado — digitar letra-num-campo-numérico é fluxo normal de UI, e por isso existe <code>int.TryParse</code> (retorna false, não lança). Usar exceção para cada tecla inválida é lento (montar stack trace custa caro) e deixa o código ilegível, cheio de try em volta de cada leitura. Critério prático: se o chamador consegue e deve se recuperar imediatamente com um valor alternativo, retorne bool/nullable; se não há recuperação local e a operação não pode prosseguir, lance. Em APIs modernas, o padrão <code>Result&lt;T&gt;</code> formaliza essa segunda via sem exceção, mas a exceção de domínio continua correta para invariantes quebradas.</p>
<pre>// Fluxo esperado: TryParse, sem exceção
if (!int.TryParse(Console.ReadLine(), out int idade) || idade &lt; 0)
    Console.WriteLine("Idade inválida — tente novamente.");

// Falha excepcional: invariante violada, lance com contexto
if (pedido.Total &lt; 0)
    throw new InvalidOperationException("Total do pedido não pode ser negativo.");</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Leia dois números com TryParse em laço até serem válidos; divida com proteção contra divisor zero usando catch específico. Nunca deixe FormatException escapar.</li>
<li>Crie SaldoInsuficienteException com construtores (mensagem) e (mensagem, inner). Faça Depositar/Sacar lançarem ArgumentOutOfRangeException com nameof em valores inválidos.</li>
<li>Escreva um método AbrirArquivo com using para garantir fechamento mesmo se a leitura lançar. Explique por que finally manual seria equivalente.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Exceção interrompe a pilha e carrega tipo, mensagem e stack trace.</li>
<li>Catch específico primeiro; finally sempre executa (limpeza).</li>
<li>Tipos comuns diagnosticam a classe do defeito: formato, nulo, índice, argumento.</li>
<li>Lance cedo, com nameof e valores, e crie exceções de domínio próprias.</li>
<li>Fluxo esperado usa TryParse/bool; exceção fica para o realmente excepcional.</li>
<li>Jamais engula Exception genérica sem registrar.</li>
</ul>`,
'cs-6': `<p><strong>Nesta aula, você vai aprender...</strong> os recursos avançados que definem o C# moderno: programação assíncrona com async/await e Task, por que ela libera threads em servidores, LINQ avançado em sintaxe de consulta e fluente, genéricos com classes como Cache&lt;T&gt; e records imutáveis com expressão with — o kit de produção do desenvolvedor .NET contemporâneo.</p>
<h2>Async/await: esperar sem bloquear a thread</h2>
<p>Operações de entrada/saída (rede, disco, banco) são lentinhas em escala humana: uma requisição HTTP pode levar centenas de milissegundos só de espera. Se a thread ficar bloqueada esperando, ela não atende nenhum outro cliente — em um servidor, isso limita você a poucas requisições simultâneas por thread. O modelo assíncrono resolve com elegância: ao encontrar <code>await</code>, o método devolve o controle à thread do pool, que pode trabalhar em outra requisição; quando o I/O completa, a continuação é retomada (na thread original em UI, em thread do pool em servidor sem contexto de sincronização). O resultado prático é que um servidor atende milhares de conexões com um número pequeno de threads.</p>
<pre>using System.Net.Http;

async Task&lt;string&gt; BuscarAsync()
{
    using var http = new HttpClient();
    string json = await http.GetStringAsync("https://api.exemplo.com");
    return json; // continua após a resposta chegar
}

// Uso em Main async (top-level) ou em método async:
string resultado = await BuscarAsync();
Console.WriteLine(resultado.Length);</pre>
<div class="tip">💡 Por que async? <code>await</code> libera a thread enquanto espera I/O — o servidor atende milhares de requisições com poucas threads. A regra é "async all the way": propague async da borda até o I/O, nunca bloqueie com <code>.Result</code>.</div>
<h2>Task, WhenAll e o erro do bloqueio em código assíncrono</h2>
<p><code>Task&lt;T&gt;</code> representa uma operação assíncrona que produzirá um valor; <code>Task</code> sem genérico, uma que apenas termina. <code>Task.WhenAll</code> combina várias tarefas independentes para rodarem em paralelo — buscar três URLs sequencialmente soma os tempos; com WhenAll, o total se aproxima do maior tempo individual. O antirradão número um é bloquear uma tarefa com <code>.Result</code> ou <code>.Wait()</code>: em contextos com SynchronizationContext (UI, legado), a continuação precisa da thread bloqueada para completar — deadlock clássico, programa congelado sem erro algum. Em bibliotecas, use <code>ConfigureAwait(false)</code> para não capturar o contexto desnecessariamente.</p>
<pre>var urls = new[] { "https://api.a.com", "https://api.b.com", "https://api.c.com" };

// Paralelo: o total ≈ tempo da mais lenta, não a soma
var tarefas = urls.Select(u =&gt; new HttpClient().GetStringAsync(u));
string[] resultados = await Task.WhenAll(tarefas);
Console.WriteLine($"Baixou {resultados.Length} respostas.");

// NUNCA: var x = BuscarAsync().Result; // pode deadlockar e trava UI</pre>
<h2>LINQ avançado: duas sintaxes, um significado</h2>
<p>LINQ oferece sintaxe de método (fluente, com lambdas) e sintaxe de consulta (que lembra SQL: <code>from</code>, <code>where</code>, <code>orderby</code>, <code>group</code>, <code>select</code>). O compilador traduz ambas para a mesma chamada fluente — escolha a que lê melhor no contexto. O poder aparece em pipelines: filtrar, ordenar, projetar, limitar e materializar são operações encadeáveis e preguiçosas (nada roda até ToList/foreach). A cláusula <code>let</code> cria variáveis intermediárias legíveis; <code>into</code> permite reagrupar após um group. Em produção, domine Where, Select, OrderBy/ThenBy, GroupBy, Join, Take/Skip e as agregações Sum/Count/Average/Min/Max.</p>
<pre>var consulta = from n in numeros
               where n &gt; 10
               orderby n descending
               select n * 2;

// Equivalente fluente:
var resultado = numeros
    .Where(n =&gt; n &gt; 10)
    .OrderByDescending(n =&gt; n)
    .Select(n =&gt; n * 2)
    .Take(5)
    .ToList();

// Agrupando para relatório
var porFaixa = numeros
    .GroupBy(n =&gt; n &gt;= 18 ? "Adulto" : "Menor")
    .Select(g =&gt; new { Faixa = g.Key, Total = g.Sum() });</pre>
<h2>Genéricos: escrever uma vez, tipar para sempre</h2>
<p>Genéricos permitem escrever algoritmo uma única vez parametrizado por tipo: <code>List&lt;T&gt;</code>, <code>Dictionary&lt;K,V&gt;</code>, <code>Task&lt;T&gt;</code> e suas próprias classes. O ganho em relação a <code>object</code> é duplo: segurança em tempo de compilação (um <code>Cache&lt;string&gt;</code> jamais aceita um int por engano) e desempenho (sem boxing de tipos valor ao entrar e sair de coleção). Restrições com <code>where T : class</code>, <code>where T : struct</code> ou <code>where T : IComparable&lt;T&gt;</code> limitam o que o chamador pode instanciar, permitindo usar membros do tipo dentro do genérico.</p>
<pre>public class Cache&lt;T&gt;
{
    private Dictionary&lt;string, T&gt; _itens = new();

    public void Adicionar(string chave, T valor) =&gt; _itens[chave] = valor;
    public T Obter(string chave) =&gt; _itens.TryGetValue(chave, out var v) ? v : default;
}

// Uso tipado: Cache&lt;int&gt; recusa string em tempo de compilação
var cache = new Cache&lt;string&gt;();
cache.Adicionar("saudacao", "Olá");
Console.WriteLine(cache.Obter("saudacao"));</pre>
<h2>Records e a imutabilidade pragmática</h2>
<p>Um <code>record</code> (C# 9+) é uma classe de valor: igualdade estrutural baseada nos dados (duas Pessoas com mesmo nome e idade são iguais), <code>ToString</code> gerado, propriedades init e a expressão <code>with</code> para derivar cópia alterando um campo — sem mutar o original. É o tipo certo para DTOs, eventos, mensagens e qualquer dado que viaja entre camadas e não deve mudar depois de criado. Combine com desestruturação (<code>var (nome, idade) = pessoa;</code>) para código declarativo. A imutabilidade simplifica testes e concorrência: sem mutação, não há estado compartilhado para sincronizar.</p>
<pre>public record Pessoa(string Nome, int Idade);

var p = new Pessoa("Ana", 30);
var p2 = p with { Idade = 31 };  // cópia imutável; p continua com 30
Console.WriteLine(p == new Pessoa("Ana", 30)); // true: igualdade por valor
var (nome, idade) = p2; // desestruturação: nome="Ana", idade=31</pre>
<div class="tip">⚠ <code>.Result</code> e <code>.Wait()</code> sobre Task são a causa número um de deadlock e de exceções embrulhadas em <code>AggregateException</code>. Se a assinatura permite async, use await até o fim — bloqueios síncronos sobre código assíncrono são dívida técnica com juros.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Busque três URLs com HttpClient em laço sequencial e depois com Task.WhenAll. Cronometre os dois (Stopwatch) e explique a diferença de tempo total.</li>
<li>Escreva a mesma consulta LINQ (filtrar maiores de 18, ordenar, projetar nome) nas duas sintaxes e confirme resultado idêntico.</li>
<li>Crie um Cache&lt;T&gt; reutilizável para string e para um record qualquer; demonstre que tipos errados não compilam e que Obter em chave ausente devolve default sem exceção.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Await libera a thread durante I/O; servidores escalam com poucas threads.</li>
<li>WhenAll paraleliza tarefas independentes; bloqueios com .Result deadlockam.</li>
<li>LINQ tem sintaxe fluente e de consulta — compilam para o mesmo pipeline lazy.</li>
<li>Genéricos dão segurança e desempenho sem boxing, parametrizando por tipo.</li>
<li>Records oferecem igualdade por valor e cópia imutável com with.</li>
<li>Async de ponta a ponta: nunca misture bloqueio síncrono sobre Task.</li>
</ul>`,
'cs-7': `<p><strong>Nesta aula, você vai aprender...</strong> POO a fundo em C#: os quatro pilares aplicados com código real, quando usar interface e quando usar classe abstrata, virtual/override/sealed/new e o despacho da vtable, por que composição vence herança, records como tipos de valor e propriedades avançadas (init, required, indexadores, métodos de extensão).</p>
<h2>Os quatro pilares, revisitados com precisão cirúrgica</h2>
<p>Na aula básica, você viu os pilares; agora eles viram decisões diárias. <strong>Encapsulamento</strong>: campos privados e propriedades públicas estreitas — e, melhor, coleções internas somente leitura expostas por interfaces (<code>IReadOnlyList&lt;T&gt;</code>), para que ninguém mute sua lista por fora. <strong>Abstração</strong>: modelar só o essencial por meio de interfaces e classes abstratas. <strong>Herança</strong>: única, simples, usada com parcimônia. <strong>Polimorfismo</strong>: mesma chamada, comportamentos diferentes, via <code>virtual/override</code> ou via interface. A qualidade de um design OO se mede por quantos desses mecanismos você usa <em>sem</em> precisar deles — simplicidade deliberada.</p>
<pre>ENCAPSULAMENTO: campos privados + propriedades públicas
  public string Nome { get; init; }  // init: só no construtor
  private readonly List&lt;Pedido&gt; _pedidos = new();
ABSTRAÇÃO: classes abstratas (molde parcial) + interfaces
HERANÇA: única — use com moderação
POLIMORFISMO: virtual + override | interface + implementação</pre>
<h2>Interface × classe abstrata: a decisão que define a arquitetura</h2>
<p>Interface é <strong>contrato puro</strong>: declara capacidades ("sabe fechar", "sabe persistir") sem estado nem implementação obrigatória. Uma classe pode implementar <em>muitas</em> interfaces — múltiplos papéis, composição de capacidades. Classe abstrata é <strong>molde parcial</strong>: mistura estado compartilhado, código comum entre irmãos e pontos abstratos que cada derivada deve preencher. Regra de bolso dos arquitetos .NET: interface para contrato/capacidade (o que faz); abstract para template com estado compartilhado (o que é + o que faz). Se você se pega criando interface só para mockar depois, pare e volte: interface boa nasce de uma relação real no domínio.</p>
<pre>INTERFACE: contrato (o que faz) — múltipla herança
  IRepo, IDisposable, IEnumerable
  → "capacidade" plugável (um objeto tem N interfaces)
ABSTRACT: molde parcial (o que é + o que faz) — herança única
  → código compartilhado entre irmãos + pontos abstratos
Regra: interface para CONTRATO; abstract para template com estado</pre>
<div class="tip">💡 Se duas classes compartilham apenas comportamento, use interface. Se compartilham também estado e algoritmo com buracos a preencher, use abstract. Misturar os dois sem critério é a fonte clássica de hierarquias confusas.</div>
<h2>Virtual, override, sealed, abstract e new: quem manda no despacho?</h2>
<p>Por padrão, um método em C# <strong>não</strong> é virtual: a chamada resolve em tempo de compilação pelo tipo estático da referência. Marcar <code>virtual</code> na base e <code>override</code> na derivada habilita o polimorfismo verdadeiro: a chamada via tipo base executa o override do tipo real, despachado pela vtable (tabela de ponteiros por classe). <code>abstract</code> é virtual sem corpo — obriga cada derivada a implementar. <code>sealed</code> fecha a herança (ou sela um override), impedindo especialização posterior; records já nascem sealed por padrão. O famigerado <code>new</code> (hiding) esconde o método da base <em>naquele tipo</em>, mas a chamada pela base continua executando o original — ambiguidade clássica de code smell, a evitar.</p>
<pre>public abstract class Forma
{
    public abstract double Area();                 // derivada é obrigada
    public virtual void Desenhar()                 // padrão; derivada pode especializar
        =&gt; Console.WriteLine("Forma genérica");
}

public sealed class Circulo : Forma
{
    public double Raio { get; }
    public Circulo(double raio) =&gt; Raio = raio;
    public override double Area() =&gt; Math.PI * Raio * Raio;
    public override void Desenhar() =&gt; Console.WriteLine("Círculo ✎");
    // sealed na classe: ninguém herda de Circulo
}

Forma f = new Circulo(2.0);
f.Desenhar(); // polimorfismo: executa o override do tipo REAL (Circulo)</pre>
<h2>Composição &gt; herança: o dogma moderno, com motivo</h2>
<p>Herança significa "é um": Carro é um Veículo. É forte e frágil ao mesmo tempo — o problema da base frágil: mudar um método virtual na base pode quebrar silenciosamente dezenas de derivadas que dependiam do comportamento antigo. Composição significa "tem um": Pedido tem um Cliente, tem uma lista de Itens, usa um Notificador. Trocar o notificador é trocar uma peça; não há hierarquia para rachar. A recomendação contemporânea (GoF, Clean Architecture) é herdar só quando "é um" for real, estável e substancial — e compor todo o resto por injeção de dependência.</p>
<pre>public class Pedido
{
    public Cliente Cliente { get; }               // TEM um cliente
    public List&lt;ItemPedido&gt; Itens { get; } = new(); // TEM itens
    private readonly INotificador _notificador;    // TEM um notificador

    public Pedido(Cliente cliente, INotificador notificador)
    {
        Cliente = cliente;
        _notificador = notificador; // dependência injetada, testável com fake
    }
    public decimal Total =&gt; Itens.Sum(i =&gt; i.Preco * i.Quantidade);
}</pre>
<div class="tip">⚠ Evite o <code>new</code> (hiding) de métodos: ele cria dois comportamentos para a mesma chamada dependendo do tipo estático da referência — fonte permanente de bugs em revisão de código. Se quer especializar, use <code>override</code>; se quer proibir, use <code>sealed</code>.</div>
<h2>Records e propriedades avançadas: o C# pós-9</h2>
<p>Records (C# 9+) oferecem igualdade estrutural, <code>GetHashCode</code> consistente, <code>ToString</code> legível e <code>with</code> para cópia imutável — tudo gerado. <code>record struct</code> leva o modelo de valor para a stack, sem heap, ideal em coleções grandes e caminhos quentes. Nas propriedades: <code>get; private set;</code> encapsula escrita; <code>required</code> (C# 11) torna o preenchimento obrigatório na criação; indexadores (<code>this[int i]</code>) dão sintaxe de array à sua classe; métodos de extensão prefixados com <code>this</code> adicionam comportamento a tipos que você não possui — é exatamente assim que o LINQ funciona, e a regra é usá-los só quando parecem naturais.</p>
<pre>public record Pedido(int Id, decimal Total, string Cliente);
// Equals estrutural, ToString e with automáticos:
var novoTotal = pedido with { Total = pedido.Total + 10m };

public class Carrinho
{
    public required string Dono { get; init; }   // obrigatório (C# 11)
    private readonly List&lt;decimal&gt; _precos = new();
    public decimal this[int i] =&gt; _precos[i];     // indexador
}</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Refatore uma classe com herança profunda (3+ níveis) para composição + interface. Liste o que ficou mais testável e o que foi removido.</li>
<li>Transforme uma data class de DTO em record; mostre igualdade por valor e uma cópia com with sem mutar o original.</li>
<li>Crie um indexador e um método de extensão próprios (ex.: somar preços de uma sequência) e explique por que extensão deve parecer "nativa".</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Interface é contrato plugável; abstract é molde parcial com estado.</li>
<li>Virtual/override habilitam o polimorfismo via vtable; sealed fecha.</li>
<li>New (hiding) é code smell: ambiguidade por tipo estático.</li>
<li>Composição (tem um) vence herança (é um) em flexibilidade e teste.</li>
<li>Records dão igualdade por valor; record struct evita heap.</li>
<li>Init, required e indexadores refinam a superfície pública da classe.</li>
</ul>`,
'cs-8': `<p><strong>Nesta aula, você vai aprender...</strong> LINQ e coleções a fundo: sintaxe de consulta e fluente com execução preguiçosa, os operadores que resolvem 90% dos casos, agrupamento para relatórios, a escolha correta entre List, Dictionary, HashSet e demais estruturas, a diferença crítica entre IQueryable e IEnumerable e os cuidados de performance que separam código ingênuo de código em produção.</p>
<h2>LINQ: consulta declarativa sobre qualquer coleção</h2>
<p>LINQ padroniza a pergunta "dado uma sequência, o que você quer dela?" — filtrar, ordenar, projetar, agrupar, agregar. A <strong>sintaxe de consulta</strong> lembra SQL e o compilador a traduz para a fluente; a <strong>sintaxe de método</strong> encadeia operadores com lambdas e é a mais usada em código real. O traço definidor é a <strong>preguiça (lazy)</strong>: montar a consulta não toca nos dados; a execução acontece na enumeração (foreach, ToList, Count, Sum, First). Isso compõe pipelines gigantes sem custo até o uso — e também cobra disciplina: reenumerar uma consulta cara a executa de novo; materialize uma vez com ToList quando reutilizar.</p>
<pre>// Query syntax (SQL-like)
var resultado = from p in pedidos
                where p.Total &gt; 100
                orderby p.Data descending
                select p.Cliente.Nome;

// Method syntax (equivalente — a mais usada)
pedidos.Where(p =&gt; p.Total &gt; 100)
       .OrderByDescending(p =&gt; p.Data)
       .Select(p =&gt; p.Cliente.Nome);
// Lazy: nada executa até foreach / ToList / Count acima</pre>
<h2>Os operadores que resolvem 90% dos problemas</h2>
<p>Domine o núcleo e ignore o resto até precisar. <strong>Filtro e projeção</strong>: Where, Select, SelectMany (achata lista de listas). <strong>Ordenação</strong>: OrderBy/ThenBy com chaves múltiplas, Reverse. <strong>Junção</strong>: Join, GroupJoin (preserva origem sem par — o left join do LINQ). <strong>Conjuntos</strong>: Distinct, Union, Intersect, Except, Concat. <strong>Partição</strong>: Take, Skip (a base de toda paginação). <strong>Quantificação</strong>: Any, All, Contains. <strong>Agregação</strong>: Count, Sum, Average, Min, Max, Aggregate. <strong>Elemento</strong>: First/FirstOrDefault, Single/SingleOrDefault, Last — sabendo que First sem padrão lança, com Default devolve default(T). Some Zip (pares em paralelo) e OfType (filtra por tipo em sequências heterogêneas) ao repertório.</p>
<pre>var amostra = pedidos
    .Where(p =&gt; p.Status == Status.Aberto)
    .OrderBy(p =&gt; p.Data)
    .ThenBy(p =&gt; p.Total)
    .Skip(20).Take(10)              // página 3, 10 por página
    .ToList();

bool temAltoValor = pedidos.Any(p =&gt; p.Total &gt; 10_000m);
decimal maior = pedidos.Max(p =&gt; p.Total);
var nomesDistintos = pedidos.Select(p =&gt; p.Cliente.Nome).Distinct();</pre>
<div class="tip">💡 Any() é o teste de existência eficiente: ele para no primeiro match, enquanto Count() enumera tudo. Para "existe algum...?", use Any; para "quantos são?", só então Count.</div>
<h2>GroupBy + agregação: o padrão relatório</h2>
<p>GroupBy particiona a sequência por chave e entrega grupos com <code>Key</code> e seus elementos — a partir daí, cada grupo agrega (soma, conta, média) e o relatório nasce em poucas linhas. É o equivalente LINQ do <code>GROUP BY</code> do SQL e o padrão para dashboards, fechamentos e rankings. Cuidado com a armadilha do agrupamento repetido: materialize a sequência-base uma vez se ela for cara, e projete um tipo anônimo ou DTO enxuto — nunca arraste a entidade inteira para dentro do relatório.</p>
<pre>var porRegiao = vendas
  .GroupBy(v =&gt; v.Regiao)
  .Select(g =&gt; new {
      Regiao = g.Key,
      Total  = g.Sum(v =&gt; v.Valor),
      Qtd    = g.Count(),
      TicketMedio = g.Average(v =&gt; v.Valor)
  })
  .OrderByDescending(x =&gt; x.Total);
// GroupJoin: preserva grupos sem match (left join)</pre>
<h2>Coleções: a escolha certa vale mais que o algoritmo certo</h2>
<p>Cada estrutura tem um custo dominante. <code>List&lt;T&gt;</code>: índice O(1), fim O(1) amortizado, meio O(n) — a padrão geral. <code>Dictionary&lt;K,V&gt;</code>: chave O(1) médio por hash — buscas por chave, caches, contagens. <code>HashSet&lt;T&gt;</code>: pertinência e operações de conjunto O(1)/O(n) — deduplicar e comparar universos. <code>SortedDictionary/SortedSet</code>: ordem mantida a O(log n) sempre — quando a sequência precisa estar ordenada a todo momento. <code>Queue&lt;T&gt;</code> FIFO para ordem de chegada; <code>Stack&lt;T&gt;</code> LIFO para profundidade e desfazer. <code>ImmutableList/Dictionary</code> para estado compartilhado imutável entre threads; <code>ReadOnlyCollection</code> para expor sem permitir mutação. A pergunta-guia é sempre: "qual operação domina meu caso de uso?"</p>
<pre>List&lt;T&gt;: array dinâmico — add/remove O(1) no fim, O(n) no meio
Dictionary&lt;K,V&gt;: hash O(1) médio — chave única
HashSet&lt;T&gt;: conjuntos O(1), Union/Intersect/Except
SortedDictionary/SortedList: ordenado O(log n)
Queue/Stack: FIFO/LIFO
ImmutableList/Dictionary: thread-safe funcional
ReadOnlyCollection: expõe sem permitir mutar</pre>
<h2>IQueryable × IEnumerable: a pegadinha que derruba performance</h2>
<p>Essa é talvez a distinção mais cara do .NET moderno. <code>IEnumerable&lt;T&gt;</code> é LINQ to Objects: dados já estão em memória e cada operador roda na aplicação. <code>IQueryable&lt;T&gt;</code> (EF Core) é uma <strong>árvore de expressões</strong> que o provedor traduz para SQL: o Where vira WHERE no banco, o banco filtra e ordena — e só o resultado trafega. Se você chama <code>.AsEnumerable()</code> ou <code>ToList()</code> cedo demais, traz a tabela inteira para a aplicação e filtra lá: lentidão, memória e rede explodidas. Regra de ouro: mantenha IQueryable até o banco; filtre, projeção e ordene <em>no servidor</em>; materialize só no fim, com Select enxuto.</p>
<pre>IEnumerable&lt;T&gt;: em memória (LINQ to Objects)
IQueryable&lt;T&gt;: traduz p/ consulta remota (LINQ to SQL/EF)
  → Where em IQueryable vira SQL WHERE (o banco filtra!)
  → Where em IEnumerable traz TUDO e filtra na app
ATENÇÃO: sempre IQueryable até o banco; .ToList() só no fim</pre>
<div class="tip">⚠ No EF Core, contadores e somas sobre IQueryable geram SQL agregado (<code>SELECT COUNT(*)</code>); sobre IEnumerable, arrastam todas as linhas. A sintaxe parece idêntica — o custo difere por ordens de magnitude.</div>
<h2>Performance LINQ: preguiça bem administrada</h2>
<p>Quatro hábitos separam o código ingênuo do código em produção. Primeiro, combine filtros em um único Where com <code>&amp;&amp;</code> em vez de encadear três: uma iteração em vez de três. Segundo, materialize uma única vez (<code>.ToList()</code>) quando a fonte for cara — mas só no ponto certo, depois dos filtros. Terceiro, em Dictionary, itere por <code>KeyValuePair</code> ou descomponha (<code>foreach (var (chave, valor) in dict)</code>) para evitar alocações de adaptadores. Quarto: LINQ aloca iteradores (state machines) a cada consulta; em caminhos quentíssimos (milhões de operações por segundo), um <code>for</code> manual aloca zero — mas meça com BenchmarkDotNet/Stopwatch antes de abandonar a legibilidade.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Pegue uma lista de 100 mil pedidos; filtre, agrupe por região e pagine (Skip/Take) com LINQ. Compare query syntax, method syntax e for clássico cronometrando com Stopwatch.</li>
<li>Reescreva uma consulta de Entity Framework que hoje traz tudo com ToList e depois filtra, para filtrar e projetar no banco com IQueryable + Select. Estime linhas trafegadas antes/depois.</li>
<li>Use HashSet para deduplicar uma lista de e-mails e IntersectWith para achar a interseção de duas turmas. Explique a complexidade de cada operação.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>LINQ é lazy: executa só ao enumerar; materialize com consciência.</li>
<li>Where/Select/OrderBy/GroupBy/Join/Any/Sum cobrem quase tudo.</li>
<li>GroupBy + agregação é o padrão de relatórios; projete enxuto.</li>
<li>Coleção certa pelo custo dominante: índice, chave, conjunto, ordem.</li>
<li>IQueryable traduz para SQL; IEnumerable filtra em memória — não confunda.</li>
<li>Combine filtros, evite reenumeração e meça antes de otimizar.</li>
</ul>`,
'cs-9': `<p><strong>Nesta aula, você vai aprender...</strong> o modelo assíncrono do C# a fundo: Task e async/await de ponta a ponta, WhenAll e WhenAny, paralelismo com TPL e Dataflow com backpressure, a regra que separa I/O-bound de CPU-bound, CancellationToken como contrato de cancelamento, ValueTask e pools de buffer, e o deadlock clássico de bloquear await.</p>
<h2>O modelo: await é um ponto de suspensão, não de espera</h2>
<p>Quando um método <code>async</code> encontra <code>await</code> sobre uma operação incompleta, ele <strong>devolve controle ao chamador</strong> e libera a thread. Não há thread dormindo em laço: o runtime registrou uma continuação ("quando completar, retome aqui") e a thread do pool vai atender outro trabalho. Ao completar o I/O, a continuação roda — em UI, de volta à thread da interface via SynchronizationContext; em ASP.NET Core e console, diretamente no pool, pois não há contexto a preservar. Essa é a matemática da escala: dez mil requisições lentas não pedem dez mil threads, porque a maior parte do tempo ninguém está trabalhando — está esperando a rede.</p>
<pre>async Task&lt;string&gt; BuscarAsync()
{
    var r = await http.GetStringAsync(url);  // não bloqueia thread
    return Parse(r);
}
// await libera a thread enquanto espera I/O
// servidor atende MILHARES com poucas threads
// async de ponta a ponta: Task.Run só p/ CPU-bound, nunca p/ esconder</pre>
<h2>Task na prática: Run, Delay, WhenAll, WhenAny</h2>
<p><code>Task.Run</code> agenda trabalho CPU-bound no pool — cálculo pesado, compressão, criptografia. <code>Task.Delay</code> é espera temporizada assíncrona (não é sleep síncrono disfarçado). <code>Task.WhenAll</code> aguarda um conjunto e falha se qualquer um falhar; <code>Task.WhenAny</code> completa com a primeira que terminar, ignorando as demais (útil para corrida com timeout). O encadeamento antigo com <code>ContinueWith</code> cedeu lugar a async/await, que lê como código sequencial. Para resultados frequentemente síncronos, <code>ValueTask&lt;T&gt;</code> evita alocação.</p>
<pre>Task.Run(() =&gt; CpuIntenso());       // CPU-bound no thread pool
await Task.Delay(100);               // espera sem bloquear thread
string[] todas = await Task.WhenAll(buscas); // todas; falha se 1 falhar
Task&lt;string&gt; primeira = await Task.WhenAny(buscas); // só a primeira</pre>
<div class="tip">💡 Paralelismo sem limite é um anti-padrão: 10 buscas simultâneas contra um banco com pool de 100 conexões está ótimo; 10.000 derrubam o banco. Use <code>SemaphoreSlim</code> para limitar a concorrência — o teto certo é decisão de engenharia, não acidente.</div>
<h2>Paralelismo real: TPL, PLINQ e Dataflow com backpressure</h2>
<p>Para CPU-bound independente, <code>Parallel.ForEach</code> distribui itens entre núcleos; PLINQ paraleliza consultas LINQ quando o ganho compensa a coordenação. Para <strong>streams</strong> — produtor gerando itens mais rápido do que o consumidor processa — o padrão é TPL Dataflow: blocos como <code>TransformBlock</code> e <code>ActionBlock</code> conectados em pipeline, com <code>BoundedCapacity</code> aplicando <strong>backpressure</strong>: quando o buffer enche, o produtor desacelera em vez de estourar a memória. Esse desenho producer/consumer é a espinha dorsal de ETL, filas de imagem e processamento de eventos.</p>
<pre>// Pipeline com backpressure (TPL Dataflow)
var opcoes = new ExecutionDataflowBlockOptions { BoundedCapacity = 100 };
var transformar = new TransformBlock&lt;string, string&gt;(Processar, opcoes);
var salvar = new ActionBlock&lt;string&gt;(Gravar, opcoes);
transformar.LinkTo(salvar, new DataflowLinkOptions { PropagateCompletion = true });
await transformar.SendAsync(item); // respeita o teto do buffer

Parallel.ForEach(arquivos, f =&gt; ProcessarArquivo(f)); // CPU-bound paralelo</pre>
<h2>A regra de ouro: I/O-bound é async, CPU-bound é pool</h2>
<p>Distinguir os dois regimes evita os dois erros complementares. Erro um: usar <code>Task.Run</code> para envolver I/O bloqueante — você só trocou a thread esperando, gastando thread do pool à toa. Erro dois: rodar cálculo pesado síncrono numa requisição web — você ocupa pela duração do cálculo e serializa o servidor. I/O-bound (rede, disco, banco): async/await, threads ociosas esperando. CPU-bound (parse, hash, imagem, matemática): Task.Run/Parallel, threads reais trabalhando. Em UI, incremente a regra: o await retorna ao contexto original para você tocar na tela sem marshal manual (desde que não use ConfigureAwait(false) na camada de UI).</p>
<pre>I/O-bound (rede, disco): async/await — threads ociosas
CPU-bound (cálculo): Task.Run / Parallel — threads reais
UI: await volta p/ contexto original (SynchronizationContext)
Console/ASP.NET Core: sem contexto, continua no pool</pre>
<h2>CancellationToken: cancelar é parte do contrato</h2>
<p>Uma operação assíncrona séria aceita <code>CancellationToken</code> e o propaga por toda a cadeia: cliente desconectou, timeout estourou, usuário clicou em cancelar. <code>HttpClient</code>, EF Core e a maioria das APIs .NET honram o token nativamente; nas suas, chame <code>ThrowIfCancellationRequested()</code> em pontos de checagem (início de cada iteração de laço longo). <code>CancellationTokenSource.CancelAfter(ms)</code> instala timeout padrão em chamadas externas. Cancelar bem é respeitar o recurso do outro lado: a requisição abandonada continua consumindo servidor até perceber — o token é como você avisa.</p>
<pre>async Task Fazer(string url, CancellationToken ct)
{
    await http.GetAsync(url, ct);            // propaga o token
    ct.ThrowIfCancellationRequested();       // checkpoint explícito
    Processar();
}

using var cts = new CancellationTokenSource();
cts.CancelAfter(5000); // timeout de 5s p/ toda a operação</pre>
<h2>ValueTask, pools e o deadlock que você vai evitar para sempre</h2>
<p><code>ValueTask&lt;T&gt;</code> é uma struct que pode representar valor já disponível (sem alocação) ou uma Task em andamento — desenhada para bibliotecas em caminhos quentes onde a maioria das chamadas completa sincronamente (cache hit não precisa de heap). <code>ArrayPool&lt;T&gt;</code> e <code>MemoryPool&lt;T&gt;</code> reciclam buffers grandes para serialização e streaming não alocarem a cada operação. E o fantasma final: <code>.Result</code>/<code>.Wait()</code> sobre tarefa incompleta <strong>com SynchronizationContext presente</strong> trava para sempre, porque a continuação precisa da thread bloqueada. Sintoma: UI congelada, sem exceção, sem log. A cura é uma só — async/await encadeado até a borda, ConfigureAwait(false) em bibliotecas.</p>
<pre>// ValueTask: hot path sem alocação quando já está pronto
async ValueTask&lt;int&gt; ObterAsync(string chave)
    =&gt; _cache.TryGetValue(chave, out var v) ? v : await BuscarNoBanco(chave);

// O que NUNCA fazer sobre await com contexto:
var x = BuscarAsync().Result; // deadlock clássico em UI/legado</pre>
<div class="tip">⚠ Benchmark obrigatório: busque 10 URLs com loop sequencial, Task.WhenAll e SemaphoreSlim(limit=4) e compare o tempo total. O paralelismo correto rende 5–10x; o sem limite (10 threads esmagando pool de banco) pode piorar tudo. Medição, não intuição.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Busque 10 URLs sequencialmente, com WhenAll e com SemaphoreSlim(4). Cronometre os três e explique cada variância.</li>
<li>Crie um pipeline Dataflow com BoundedCapacity=10 entre gerar e processar; prove que o produtor é freado pelo backpressure ao processar devagar de propósito.</li>
<li>Reproduza o deadlock .Result num app com SynchronizationContext (simule com um loop de mensagens ou use WinForms/WPF mínimo) e depois corrija com await — documente a diferença.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Await suspende e libera a thread; continuação retoma no contexto certo.</li>
<li>WhenAll aguarda todas; WhenAny, a primeira; Run é para CPU-bound.</li>
<li>Dataflow com BoundedCapacity implementa backpressure em streams.</li>
<li>I/O-bound pede async; CPU-bound pede pool — não troque os remédios.</li>
<li>CancellationToken deve propagar em toda cadeia assíncrona.</li>
<li>.Result sobre await com contexto é deadlock; ValueTask corta alocação.</li>
</ul>`,
'cs-10': `<p><strong>Nesta aula, você vai aprender...</strong> a stack web profissional do .NET: ASP.NET Core com Minimal APIs e pipeline de middleware sobre Kestrel, injeção de dependência com os três tempos de vida, EF Core com DbContext e migrations versionadas, projeção para não trafegar entidade inteira, autenticação JWT, validação com FluentValidation, ProblemDetails e testes de integração com WebApplicationFactory.</p>
<h2>ASP.NET Core: Kestrel, middleware e Minimal APIs</h2>
<p>O ASP.NET Core roda sobre o <strong>Kestrel</strong>, servidor HTTP embutido de alto desempenho escrito em .NET — em produção, ele fica atrás de um reverse proxy (nginx, YARP) que termina TLS e distribui carga. O coração do framework é o <strong>pipeline de middleware</strong>: cada componente processa a requisição e chama o próximo (log → autenticação → CORS → roteamento → endpoint). A ordem não é detalhe: autenticação depois de um middleware que já respondeu é bug clássico. <strong>Minimal APIs</strong> ( .NET 6+) declaram endpoints em uma linha com injeção nativa — para serviços pequenos e microserviços, é menos cerimônia com o mesmo desempenho. MVC/Controllers seguem a escolha de equipes grandes que preferem convenções e filtros explícitos.</p>
<pre>// Minimal API (.NET 6+): endpoint em 1 linha, DI nativo
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped&lt;IPedidoService, PedidoService&gt;();
var app = builder.Build();

app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/produtos", (IPedidoService svc) =&gt; svc.Listar());
app.MapPost("/api/pedidos", async (PedidoDto dto, IPedidoService svc) =&gt;
    Results.Created($"/api/pedidos/{dto.Id}", dto));
app.Run();</pre>
<h2>Dependency Injection: Scoped, Singleton e Transient</h2>
<p>O contêiner do ASP.NET Core entrega dependências pelo construtor — a classe declara do que precisa, o framework resolve. O que distingue o design é o <strong>tempo de vida</strong>: <code>Scoped</code> cria uma instância por requisição (o caso do DbContext, que não é thread-safe e não deve vazar entre requests); <code>Singleton</code> cria uma para o processo inteiro (caches, clientes HTTP configurados, opções); <code>Transient</code> cria uma a cada resolução (serviços leves e stateless). Errar o lifetime gera duas doenças simétricas: Singleton de algo com estado por requisição contamina usuários entre si; Scoped de cache global desperdiça memória reconstruindo o mesmo objeto a cada chamada.</p>
<pre>builder.Services.AddScoped&lt;IPedidoService, PedidoService&gt;(); // 1 por request
builder.Services.AddSingleton&lt;ICache, MemoryCacheAdapter&gt;(); // app todo
builder.Services.AddTransient&lt;IPedidoValidator, PedidoValidator&gt;(); // toda vez
// → DbContext: SEMPRE Scoped. Singleton de DbContext = vazamento entre requests.</pre>
<div class="tip">💡 Regra prática de lifetimes: estado por requisição vai de Scoped; estado compartilhado e imutável vai de Singleton; serviço sem estado nenhum vai de Transient — e prefira Transient só quando sabe por quê.</div>
<h2>EF Core: DbContext, migrations e SQL gerado por LINQ</h2>
<p>O EF Core é o ORM do .NET: você modela entidades, declara <code>DbSet&lt;T&gt;</code> no <code>DbContext</code> e consulta com LINQ — o provedor traduz para SQL (WHERE, JOIN, GROUP BY) no banco que você indicar (SQL Server, PostgreSQL via Npgsql, SQLite). O schema evolui por <strong>migrations versionadas</strong>: cada mudança é um artefato revisável em git, aplicado com <code>dotnet ef database update</code> — nada de alterar tabela na mão em produção e torcer. O problema número um de performance é o <strong>N+1</strong>: buscar pedidos e, para cada um, disparar uma consulta por cliente. A cura é <code>Include/ThenInclude</code> para eager loading — ou melhor, projeção (próxima seção).</p>
<pre>public class AppDbContext : DbContext
{
  public DbSet&lt;Pedido&gt; Pedidos =&gt; Set&lt;Pedido&gt;();
  protected override void OnConfiguring(DbContextOptionsBuilder o)
    =&gt; o.UseNpgsql("Host=localhost;Database=loja;Username=app;Password=***");
}
// Migrations: dotnet ef migrations add Init
//             dotnet ef database update  (schema versionado!)
// LINQ → SQL: Where vira WHERE, Join vira JOIN</pre>
<h2>Projeção: devolver só o que o cliente lê</h2>
<p>Buscar a entidade completa quando a tela só usa três colunas desperdiça rede, memória e tempo de serialização — facilmente 3 a 10 vezes mais dados. A <strong>projeção</strong> com <code>Select</code> para um DTO enxuto instrui o EF a gerar <code>SELECT</code> só com as colunas necessárias — e, bônus, projeções não rastreadas (<code>AsNoTracking</code>) saltam o change tracker. É a otimização com melhor custo-benefício do EF Core: menos SQL, menos DTO, menos JSON. Some <code>AsSplitQuery</code> quando coleções carregadas gerarem JOIN cartesiano gigante.</p>
<pre>var dto = await db.Pedidos
  .AsNoTracking()
  .Where(p =&gt; p.Status == Status.Aberto)
  .Select(p =&gt; new PedidoResumo(p.Id, p.Cliente.Nome, p.Total))
  .ToListAsync();
// SELECT só as colunas necessárias (não a entity toda)
// → 3–10x menos dados trafegando</pre>
<div class="tip">⚠ N+1 é silencioso: a API funciona, só fica 50x mais lenta em produção. Ative log de comandos SQL no desenvolvimento e procure padrões de consulta repetida por linha — Include ou projeção resolvem.</div>
<h2>Autenticação, validação e erros padronizados</h2>
<p>Produção exige três camadas. <strong>Autenticação</strong>: JWT Bearer é o padrão de API stateless — token assinado, validado por middleware, com <code>[Authorize]</code> e papéis (<code>Roles = "admin"</code>) por endpoint. <strong>Validação</strong>: FluentValidation mantém regras fora do controller, legíveis e testáveis isoladamente. <strong>Erros</strong>: ProblemDetails (RFC 9457, sucessor do 7807) padroniza o corpo de erro (tipo, título, status e detalhe) para cliente e observabilidade falarem a mesma língua. Sem esse trio, sua API até funciona em localhost — e quebra na primeira auditoria de segurança.</p>
<pre>// JWT Bearer (Microsoft.AspNetCore.Authentication.JwtBearer)
// [Authorize] / [Authorize(Roles = "admin")]
// FluentValidation: regras separadas do controller
// ProblemDetails: erro padronizado (tipo, título, status, detalhe)</pre>
<h2>Testes de API e performance web</h2>
<p>O teste que mais pega bug real é o de <strong>request completo → resposta</strong>: <code>WebApplicationFactory&lt;Program&gt;</code> sobe o app inteiro em memória, você dispara um HttpClient tipado e asserta status e JSON. Banco de teste deve ser Postgres real via Testcontainers — SQLite/InMemory escondem diferenças de SQL que só aparecem em produção. Para performance: <code>OutputCache</code> em GET idempotente, <code>System.Text.Json</code> com source generation (serializer rápido, amigável a AOT), pooling de conexões do DbContext via registro Scoped, e health checks (<code>/health</code>) para o balanceador saber quando tirar o nó de rotação.</p>
<pre>// Teste de integração: app real, request real
var factory = new WebApplicationFactory&lt;Program&gt;()
    .WithWebHostBuilder(b =&gt; b.UseEnvironment("Testing"));
using var client = factory.CreateClient();
var resp = await client.GetAsync("/api/produtos");
resp.EnsureSuccessStatusCode(); // falha aqui = bug pego em teste</pre>
<h2>Exercício proposto</h2>
<ol>
<li>Suba uma Minimal API de pedidos com EF Core SQLite, uma migration inicial gerada por CLI e um endpoint GET com projeção + AsNoTracking. Mostre o SQL no log.</li>
<li>Registre um serviço Scoped, um Singleton e um Transient; prove com um endpoint diagnóstico quantas instâncias existem em duas requisições.</li>
<li>Escreva um teste com WebApplicationFactory contra Postgres via Testcontainers que crie um pedido e o leia de volta — e um caso de erro 400 com ProblemDetails.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Kestrel + middleware ordenado é o esqueleto do ASP.NET Core.</li>
<li>DI: Scoped por request (DbContext!), Singleton global, Transient leve.</li>
<li>EF Core traduz LINQ para SQL; migrations versionam o schema.</li>
<li>Projeção + AsNoTracking cortam tráfego em 3–10x.</li>
<li>N+1 se cura com Include ou projeção — e se detecta com log de SQL.</li>
<li>JWT, FluentValidation, ProblemDetails e WebApplicationFactory fecham produção.</li>
</ul>`,
'cs-11': `<p><strong>Nesta aula, você vai aprender...</strong> SOLID princípio a princípio com exemplos .NET, arquitetura em camadas com a Dependency Rule (Clean/Onion/Hexagonal), CQRS e MediatR sem dogma, Repository e Unit of Work no seu lugar honesto, padrões práticos do ecossistema (.NET Options, Hosted Services, Result) e o checklist de code review sênior.</p>
<h2>SOLID: cinco princípios, cinco motivos de mudança</h2>
<p><strong>S — Single Responsibility</strong>: uma classe, um motivo para mudar. Se Pedido calcula total, notifica cliente <em>e</em> persiste no banco, qualquer mudança em um dos três arrisca os outros dois — são três classes: Pedido (domínio), Notificador, Repositório. <strong>O — Open/Closed</strong>: aberto à extensão, fechado à modificação. Novo tipo de desconto não deveria ser um novo <code>if</code> gigante no checkout, e sim uma nova classe <code>IDesconto</code> — o código existente não muda. <strong>L — Liskov</strong>: subtipo substitui a base sem quebrar o contrato; o clássico Quadrado-que-herda-Retângulo quebra porque muda lados independentemente. <strong>I — Interface Segregation</strong>: interfaces pequenas e específicas; um <code>IImpressora</code> com Print+Scan+Fax força fax em quem só imprime. <strong>D — Dependency Inversion</strong>: dependa de abstração, não de concreto — o serviço recebe <code>IRepository</code>, nunca <code>SqlRepository</code> direto.</p>
<pre>S — Single Responsibility: 1 classe, 1 motivo p/ mudar
O — Open/Closed: extensão sem tocar código existente
L — Liskov: subtipo substitui base sem quebrar contrato
I — Interface Segregation: interfaces específicas &gt; 1 gigante
D — Dependency Inversion: dependa de ABSTRAÇÃO, não concreto</pre>
<h2>Exemplo aplicado: desconto aberto sem if gigante</h2>
<p>O teste de fogo do Open/Closed é a regra de negócio que cresce. A versão ingênua é um <code>switch (tipoCliente)</code> que ganha um ramo a cada promoção — e um bug a cada esquecimento. A versão SOLID injeta a estratégia: <code>IDesconto</code> com uma implementação por política; amanhã, uma quarta promoção é um quarto arquivo, zero edição no checkout, zero regressão nos testes antigos. E some Liskov aqui: toda implementação deve honrar "desconto nunca negativo e nunca maior que o subtotal" — se uma delas quebrar isso, o polimorfismo virou armadilha.</p>
<pre>public interface IDesconto { decimal Aplicar(decimal subtotal); }
public sealed class DescontoClienteNovo : IDesconto
{ public decimal Aplicar(decimal s) =&gt; s * 0.10m; }
public sealed class DescontoFidelidade : IDesconto
{ public decimal Aplicar(decimal s) =&gt; s * 0.15m; }

public class Caixa
{
    private readonly IDesconto _desconto; // DIP: abstração, não concreto
    public Caixa(IDesconto desconto) =&gt; _desconto = desconto;
    public decimal Fechar(decimal subtotal) =&gt; subtotal - _desconto.Aplicar(subtotal);
}</pre>
<div class="tip">💡 Teste rápido de SRP: termine a frase "esta classe muda sempre que ___". Se você enumera três coisas diferentes, a classe tem três responsabilidades — divida antes que o próximo devolva o favor.</div>
<h2>Camadas e a Dependency Rule: o centro manda</h2>
<p>Clean Architecture, Onion e Hexagonal têm nomes diferentes e o mesmo esqueleto: <strong>Domain</strong> no centro (entidades, regras, invariantes, zero dependência externa), <strong>Application</strong> ao redor (casos de uso e interfaces, orquestrando o domínio), <strong>Infrastructure</strong> implementando as interfaces (EF Core, HTTP, filas) e <strong>Presentation</strong> na borda (API, CLI, UI chamando Application). A Dependency Rule diz: dependências apontam <em>para dentro</em>; o domínio não conhece banco nem framework. O prêmio é testabilidade e troca de tecnologia sem cirurgia: trocar Postgres por SQL Server toca Infrastructure, não o coração.</p>
<pre>Domain: entidades, regras, invariantes (ZERO dependência externa)
Application: casos de uso, interfaces, orquestração
Infrastructure: EF Core, HTTP, filas (implementa as interfaces)
Presentation: API/CLI/UI (chama Application)
→ dependências apontam pro Domain (Dependency Rule)</pre>
<h2>CQRS e MediatR: separar leitura de escrita, sem histeria</h2>
<p>CQRS reconhece que <strong>Command</strong> (escreve, muda estado, pode falhar com regras) e <strong>Query</strong> (lê, não muda nada, quer velocidade) são trabalhos diferentes. Separar handlers permite otimizar a leitura com projeções, cache e views desnormalizadas sem tocar na escrita transacional. O <strong>MediatR</strong> implementa o mediator: o chamador despacha um comando/pedido e um handler dedicado responde — desacoplando quem pede de quem executa, com pipeline behaviors transversais (log, validação, transação). CQRS completo com bancos separados é para escala extrema; CQRS leve (handlers separados no mesmo banco) já paga em sistemas médios.</p>
<pre>Command (escreve, muda estado) × Query (lê, não muda)
  → separar handlers por C e Q
  → leitura otimizada à parte (views, cache, projeções)
MediatR: mediator desacopla chamador × handler
PipelineBehavior: logging/validação transversais em 1 lugar</pre>
<h2>Repository, Unit of Work e os padrões que pagam a conta</h2>
<p><strong>Repository</strong> abstrai a coleção (Get/Find/Save) e torna o domínio testável com doubles. <strong>Unit of Work</strong> é a transação lógica: várias operações, um commit no fim. Verdade inconveniente: o <code>DbContext</code> do EF Core <strong>já é</strong> um Unit of Work completo (change tracking + SaveChanges transacional) — reimplementá-lo por cima costuma ser cerimônia sem benefício. Use Repository só onde a abstração paga de verdade (troca de banco plausível, mocks extensos). Do ecossistema que vale: <strong>Options pattern</strong> (<code>IOptions&lt;Config&gt;</code> tipado a partir do appsettings com validação), <strong>BackgroundService</strong> para jobs dentro do processo, <strong>Result&lt;T&gt;</strong> para fluxo esperado sem exceção, e mapeadores (Mapster/AutoMapper) com critério — projeção manual explícita às vezes é mais rápida e legível.</p>
<pre>// Options pattern: config tipada e validada no startup
builder.Services.AddOptions&lt;PedidoOptions&gt;()
    .BindConfiguration("Pedidos")
    .ValidateDataAnnotations()
    .ValidateOnStart();

// Hosted Service: job dentro do app (fila, polling, cleanup)
public class LimpezaService : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    { /* loop com Task.Delay(ct) */ }
}
// → Repository: abstraia onde paga; DbContext já é o UoW do EF</pre>
<div class="tip">⚠ Arquitetura é decisão com custo: Clean Architecture num CRUD de uma semana é engenharia de aeroporto para voo de teco-teco. Adote camadas e CQRS quando a complexidade do domínio justificar — nunca por currículo.</div>
<h2>Code review sênior em .NET: o checklist que não perdoa</h2>
<p>Um revisor sênior não lê linha por linha; ele caça as cinco falhas que custam produção. Um, async correto: sem <code>.Result</code>, CancellationToken propagado até o I/O. Dois, DI com lifetime certo — Scoped para DbContext, jamais Singleton com estado. Três, EF sob auditoria: N+1? projeção feita? migration reversível? Quatro, rede de testes: o código novo tem unit (domínio puro) e integração (request completo)? Cinco, fronteira vazada: regra de negócio morando no controller em vez do domínio? Se a resposta a qualquer um é "sim, vazou", o PR volta — com o caminho da correção indicado.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Identifique numa classe sua três responsabilidades distintas; divida em três classes ligadas por interfaces e mostre o antes/depois.</li>
<li>Implemente um desconto por estratégia com duas políticas + um teste provando que adicionar a terceira não tocou o Caixa.</li>
<li>Monte Domain puro (sem referência ao EF) com um caso de uso Application e um repositório fake em teste unitário — sem banco, sem mock de framework.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>SOLID = uma razão para mudar, extensão sem edição, contrato honrado.</li>
<li>Segregue interfaces; dependa de abstrações, nunca do concreto.</li>
<li>Dependency Rule: tudo aponta para o Domain; infra implementa interfaces.</li>
<li>CQRS separa ler de escrever; MediatR desacopla com pipeline.</li>
<li>DbContext já é Unit of Work — Repository só onde a abstração paga.</li>
<li>Review sênior caça async, lifetime, N+1, testes e vazamento de regra.</li>
</ul>`,
'cs-12': `<p><strong>Nesta aula, você vai aprender...</strong> performance e memória em .NET com método científico: medir com BenchmarkDotNet antes de otimizar, caçar alocações que pressionam o GC, evitar boxing e concatenações em loop, usar Span&lt;T&gt;, stackalloc e ArrayPool nos caminhos quentes, entender gerações e LOH do GC, e fechar o curso com o projeto final sênior completo — da API ao benchmark documentado.</p>
<h2>Regra zero: sem medição, otimização é superstição</h2>
<p>O erro mais caro em performance é otimizar o que não é gargalo. O <strong>BenchmarkDotNet</strong> é o padrão da comunidade porque impõe disciplina: warmup (o JIT precisa compilar e aquecer caches), N iterações medidas no mesmo hardware, diagnósticos de memória com <code>[MemoryDiagnoser]</code> mostrando alocações por operação. Sem isso, você troca um <code>for</code> legível por uma rotina obscura que é 2% mais rápida no seu notebook e 40% mais lenta no servidor de produção. Fluxo correto: reproduza o problema, meça, otimize o ponto quente identificado, meça de novo, documente o número.</p>
<pre>[MemoryDiagnoser] // allocs por operação — o padrão
public class Bench
{
    [Benchmark] public string Concatena() { var s = ""; for (int i = 0; i &lt; 100; i++) s += i; return s; }
    [Benchmark] public string ComBuilder() { var sb = new StringBuilder(); for (int i = 0; i &lt; 100; i++) sb.Append(i); return sb.ToString(); }
}
// → sem benchmark, otimização é reza</pre>
<h2>Alocações: o vilão silencioso do GC</h2>
<p>Cada <code>new</code> em objeto de heap é trabalho futuro para o coletor: quando a geração enche, o GC pausa as threads para varrer referências. Em caminhos frios, irrelevante; em caminhos quentes (milhões de operações/segundo), a pressão de alocação vira o gargalo dominante. Os suspeitos habituais: concatenação de strings em loop (N alocações intermediárias — use <code>StringBuilder</code>), <strong>boxing</strong> de tipos valor (<code>object x = 5;</code> empacota um int no heap), LINQ com enumeradores alocados a cada consulta, closures capturando variáveis, e arrays temporários grandes em cada chamada. As curas correspondentes: builder/reuse, genéricos no lugar de object, for manual onde mediu diferença, structs e pools.</p>
<pre>string concat em loop: N alocações → StringBuilder (1)
boxed value types: object x = 5; // boxing! use genéricos
LINQ em hot path: iterators alocam — considere for onde medido
struct onde possível: record struct, Span&lt;T&gt;
ArrayPool: reuse de buffers grandes em vez de new byte[n]</pre>
<div class="tip">💡 Leia o relatório do BenchmarkDotNet na coluna <code>Allocated</code> antes da coluna de tempo: reduzir alocação de 10 KB/op para 80 B/op costuma cortar pausas de GC de forma mais confiável que qualquer micro-otimização de instrução.</div>
<h2>Span&lt;T&gt;, Memory&lt;T&gt; e stackalloc: janelas sem cópia</h2>
<p><code>Span&lt;T&gt;</code> é uma <strong>vista</strong> sobre memória contígua — pode apontar para um array, para um trecho de uma string ou para a stack via <code>stackalloc</code> — sem copiar nada. É a base de parsing de altíssima performance: o <code>System.Text.Json</code> lê do <code>ReadOnlySpan&lt;byte&gt;</code> original em vez de materializar substrings. <code>Memory&lt;T&gt;</code> é a versão assíncrona/armazenável do Span (Span é <code>ref struct</code>: não pode viver em campo nem atravessar await). Na prática: parse, compare e fatie com Span; aloque buffers grandes recorrentes com <code>ArrayPool&lt;T&gt;.Shared.Rent()</code> e devolva com <code>Return()</code>.</p>
<pre>Span&lt;byte&gt; s = stackalloc byte[256];  // stack, sem GC
string texto = "preco=19.99;total=42";
ReadOnlySpan&lt;char&gt; span = texto.AsSpan();
int idx = span.IndexOf('=');
// sem substring alocada: trabalhe sobre a vista</pre>
<h2>GC por dentro: gerações, LOH e a escolha Server/Workstation</h2>
<p>O GC organiza objetos por idade: Gen0 (recém-nascido, coleta barata e frequente), Gen1 (sobreviventes), Gen2 (longevos, coleta cara). Objetos grandes (&gt; 85.000 bytes) vão para o <strong>LOH</strong> (Large Object Heap), que não compacta por padrão e fragmenta — liberar um buffer gigante reutilizável via ArrayPool evita esse custo. <strong>Server GC</strong> usa heap e threads dedicadas por núcleo para throughput de servidor; <strong>Workstation GC</strong> prioriza latência de desktop. Interop unsafe/PInvoke existe para zero-copy com código nativo — poder total, responsabilidade total, último recurso depois de Span e pools.</p>
<pre>Gen0/1/2: promoção por sobrevivência (Gen0 barato, Gen2 caro)
LOH (&gt;85KB): fragmenta; GC.Collect nele é caro → reuse com ArrayPool
Server GC: throughput (servidor) | Workstation GC: latência (desktop)
P/Invoke e unsafe: interop nativo — último recurso, com cautela</pre>
<h2>Native AOT: binário nativo, startup de relâmpago</h2>
<p>Com <code>dotnet publish -p:PublishAot=true</code>, o .NET compila ahead-of-time para um executável nativo: sem JIT em runtime, startup em milissegundos, memória mínima, imagem pequena — ideal para CLI, funções serverless e microsserviços de escala elástica. O preço: reflection dinâmica e código gerado em runtime ficam limitados; você compensa com <strong>source generators</strong> (System.Text.Json com contexto gerado, DI registrado no startup). Nem todo projeto deve migrar — workloads com reflection pesada (serializadores antigos, alguns ORMs) pagam pedágio. A decisão é arquitetural: meça startup e memória no seu caso.</p>
<pre>dotnet publish -p:PublishAot=true
→ binário nativo: startup ms, memória mínima, sem JIT
→ limitações: reflection dinâmica — use source-gen
→ System.Text.Json source-gen + DI explícito no startup</pre>
<div class="tip">⚠ <code>GC.Collect()</code> manual chamado "para melhorar performance" quase sempre piora: você força coleta de Gen2 cara no meio do trabalho. Deixe o GC fazer o trabalho dele; sua parte é alocar menos e devolver buffers ao pool.</div>
<h2>Projeto final sênior: a API completa, medida e documentada</h2>
<p>Todo o curso converge para um portfólio construído como empresa constrói: arquitetura limpa, banco real em teste, autenticação, validação, cache, job de fundo, observabilidade e benchmark publicado. É o artefato que sustenta uma conversa sênior — cada item existe para você explicar <em>por quê</em>, não apenas <em>o quê</em>: por que record ali, por que CQRS aqui (ou por que não), onde o cache invalida, qual o número do BenchmarkDotNet do endpoint quente.</p>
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
<h2>Exercício proposto</h2>
<ol>
<li>Benchmarke concat loop vs StringBuilder com [MemoryDiagnoser]; documente tempo e alocação dos dois e explique o delta via GC.</li>
<li>Reescreva um parser de chave=valor alocando substrings para usar ReadOnlySpan&lt;char&gt;; prove com benchmark que a alocação caiu a ~zero.</li>
<li>Monte o esqueleto do projeto final (pastas Domain/App/Infra, DbContext, um endpoint) e escreva o primeiro ADR: a decisão, o contexto, as alternativas rejeitadas.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Meça com BenchmarkDotNet (+MemoryDiagnoser) antes e depois de otimizar.</li>
<li>Alocação é o custo oculto: strings, boxing e LINQ em hot path.</li>
<li>Span/stackalloc dão views sem cópia; ArrayPool recicla buffers.</li>
<li>Gen0/1/2 e LOH explicam as pausas; Server GC é throughput.</li>
<li>Native AOT troca JIT por startup instantâneo — com source-gen.</li>
<li>Projeto final documentado com ADRs e números é o diploma sênior.</li>
</ul>`,
'fin-1': `<p><strong>Nesta aula, você vai aprender...</strong> por que a diferença entre enriquecer e estagnar é comportamento, não salário; quais são os três ativos que todo rico constrói (educação financeira, rede de contatos e mentalidade de dono); a definição prática de ativo e passivo; a regra do milhão — juros compostos, aportes constantes e tempo; e um diagnóstico financeiro honesto, com planilha-modelo e a matemática cruel da dívida de cartão.</p>
<h2>Por que a maioria permanece pobre: o problema não é o salário</h2>
<p>Se salário fosse a variável decisiva, todo ganhador de loteria terminaria rico e todo autônomo pobre para sempre. A realidade mostra o contrário: há quem ganhe R$ 3.000 e acumule, e quem ganhe R$ 30.000 e deva no cartão. A diferença está no <strong>comportamento</strong> — para onde o dinheiro vai depois que chega. Ricos e pobres recebem o mesmo fluxo mensal em cenários comparáveis; administram diferente. Pense no dinheiro como água: quem tem balde furado (dívidas caras, gastos automáticos, estilo de vida inflado a cada aumento) nunca enche, mesmo com a torneira aberta. O primeiro trabalho financeiro é tapar os furos, não aumentar a torneira.</p>
<p>Essa perspectiva é libertadora porque devolve o controle: você não controla o mercado nem o salário inicial, mas controla <strong>taxa de poupança</strong> (quanto do que entra fica), <strong>composição dos gastos</strong> (ativo versus passivo) e <strong>tempo de permanência</strong> no jogo. São exatamente as três alavancas da regra do milhão, detalhadas adiante.</p>
<h2>Os três ativos que todo rico tem</h2>
<ol>
<li><strong>Educação financeira:</strong> entender dinheiro como sistema — juros, risco, impostos, inflação — e não como sorte ou talento misterioso. Quem entende o sistema joga com as regras; quem não entende, as regras jogam com ele.</li>
<li><strong>Rede de contatos:</strong> oportunidades, sócios, clientes e informações chegam por pessoas. Uma rede boa vale como um ativo que rende indicações, parcerias e empregos melhores sem você pagar anúncios.</li>
<li><strong>Mentalidade de dono:</strong> ver problemas como negócios. Onde o funcionário vê um problema do chefe, o dono vê uma demanda pagável. Essa lente transforma habilidade em renda (Bloco 2) e renda em patrimônio (Bloco 3).</li>
</ol>
<p>Note a ordem: nenhum dos três é um produto financeiro. São capacidades que <em>geram</em> produtos financeiros bons. Comprar um curso de investimentos sem educação financeira é instalar um motor potente num carro sem freio.</p>
<h2>Ativo versus passivo: a definição que muda decisões</h2>
<p>Ativo é o que coloca dinheiro no seu bolso; passivo, o que tira. A definição é brutalmente simples e por isso tão ignorada: o valor de um item não está no preço, e sim no <strong>fluxo mensal</strong> que ele produz. Sua casa onde você mora é passivo no sentido financeiro estrito — IPTU, financiamento, condomínio, manutenção, contas — ainda que seja um excelente lar e um instrumento de segurança e dignidade. Carro, salvo se gerar renda (Uber, entrega), é passivo clássico: desvaloriza, consome seguro, combustível e IPVA. Já ações que pagam dividendos e um negócio que fatura sem a sua presença são ativos: trabalham enquanto você dorme.</p>
<pre>ATIVO   → coloca dinheiro no seu bolso todo mês
PASSIVO → tira dinheiro do seu bolso todo mês

Casa própria onde mora?   PASSIVO (IPTU, juros, manutenção, condomínio)
Carro de uso pessoal?     PASSIVO (desvaloriza, seguro, IPVA, gasolina)
Ações que pagam dividendos? ATIVO
Negócio que fatura sem você? ATIVO
Curso que aumenta sua renda? ATIVO (rende em salários maiores)</pre>
<div class="tip">💡 Antes de qualquer compra acima de um salário, pergunte: "isto vai me pagar todo mês ou me cobrar todo mês?" A resposta classifica o item melhor que qualquer etiqueta de status.</div>
<h2>A matemática da dívida: por que cartão e cheque especial vêm primeiro</h2>
<p>Dívidas de consumo no Brasil giram na casa de juros de três dígitos ao ano. A forma de sentir o golpe é compor: uma dívida de R$ 1.000 a 10% ao mês, sem nenhum pagamento, vira R$ 3.138 em 12 meses — o triplo em um ano, sem você ter comprado nada a mais. É o juro composto trabalhando <em>contra</em> você com a mesma eficiência com que trabalha a favor no investimento. Por isso a ordem correta é: negociar e zerar primeiro as dívidas de juros mais altos (cartão rotativo, cheque especial, empréstimo pessoal predatório), e só depois perseguir rentabilidade em investimento. Cada real de dívida de 10% ao mês que você elimina é um "investimento" garantido de 10% ao mês — nenhum Tesouro paga isso.</p>
<pre>PLANILHA-MODELO 1 — o custo de não pagar a dívida
Dívida inicial ......... R$ 1.000,00
Juros compostos ........ 10% ao mês (exemplo de rotativo)
Após 6 meses ........... 1000 × 1,10^6  = R$ 1.771,56
Após 12 meses .......... 1000 × 1,10^12 = R$ 3.138,43
Após 24 meses .......... 1000 × 1,10^24 = R$ 9.849,73

Fórmula geral:  FV = PV × (1 + i)^n
Pagar R$ 200/mês zera em ~7 meses; pagar o mínimo alonga por anos.</pre>
<h2>Diagnóstico rápido e a regra do milhão</h2>
<p>Três perguntas classificam sua situação hoje. <strong>Gasta mais do que ganha?</strong> Então a emergência é o fluxo: liste cada gasto por uma semana, corte 20% e pague-se primeiro. <strong>Tem dívidas caras?</strong> Negocie, quite as de maior juro e congele o cartão até virar reserva. <strong>Tem reserva?</strong> A meta é 6 meses do seu custo de vida em instrumento líquido e seguro — é o colchão que separa um imprevisto de uma catástrofe com juros. Só depois dessa base o topo da pirâmide (Blocos 3 e 4) faz sentido econômico.</p>
<p>O milhão não vem de um salário grande nem de um golpe de sorte: vem de <strong>juros compostos + aportes constantes + tempo</strong>. Comece hoje, mesmo com R$ 50 por mês. O valor do primeiro aporte é pedagógico: ele inaugura o hábito e liga o relógio do tempo composto — os dois fatores que nenhum aporte tardio consegue comprar depois.</p>
<pre>PLANILHA-MODELO 2 — seu diagnóstico em 5 linhas
Renda mensal total ............ R$ ______
Custos fixos (aluguel, contas) . R$ ______
Custos variáveis (lazer, comida) R$ ______
Saldo livre = renda − fixos − variáveis = R$ ______
Taxa de poupança = saldo livre ÷ renda = ____%  (meta inicial: 20%)

Dívida mais cara hoje: R$ ______ a ____% ao mês → prioridade nº 1
Reserva-meta (6 meses de custo): R$ ______</pre>
<div class="tip">⚠ "Esperar sobrar dinheiro para investir" é a frase que mais adia fortunas: nunca sobra por acidente. Inverta a ordem — pague-se primeiro (débito automático no dia seguinte ao pagamento) e viva com o resto. Quem vive com o que sobra, gasta o que sobra.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Preencha a Planilha-Modelo 2 com números reais dos últimos 30 dias. Calcule sua taxa de poupança e anote a dívida mais cara com a taxa mensal efetiva.</li>
<li>Liste seus 10 maiores itens de gasto e classifique cada um como ativo ou passivo pelo fluxo mensal (põe ou tira dinheiro). Identifique um passivo cortável nesta semana.</li>
<li>Simule na fórmula FV = PV × (1+i)^n quanto sua maior dívida vira em 12 meses sem pagamento — e monte o plano de quitação mês a mês.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Comportamento, não salário, separa quem acumula de quem deve.</li>
<li>Os três ativos do rico: educação financeira, rede e mentalidade de dono.</li>
<li>Ativo põe dinheiro no bolso; passivo tira — classifique pelo fluxo mensal.</li>
<li>Dívida cara é juro composto contra você: quite antes de investir.</li>
<li>Diagnóstico em três perguntas: fluxo, dívida e reserva de 6 meses.</li>
<li>O milhão = juros compostos + aportes constantes + tempo, começando hoje.</li>
</ul>`,
'fin-2': `<p><strong>Nesta aula, você vai aprender...</strong> por que aumentar a renda acelera mais que investir pouco, as cinco formas escaláveis de renda extra (freelance digital, produtos digitais, serviços locais, arbitragem e conteúdo com audiência), a matemática da hora vendida versus produto vendido, como precificar e margens reais, e um plano executável de 90 dias para sair do zero ao primeiro pagamento.</p>
<h2>O maior ativo é você: aumente a renda antes da rentabilidade</h2>
<p>Há uma assimetria que a maioria ignora: investir R$ 100 por mês a 10% ao ano leva décadas para mudar seu patrimônio, enquanto aumentar a renda em 50% muda o jogo <em>imediatamente</em> — mais aporte, reserva mais rápida, dívidas zeradas mais cedo. O caminho mais rápido ao primeiro capital não é um investimento milagroso: é <strong>ganhar mais com a habilidade que você já tem ou pode adquirir em semanas</strong>. Investimento multiplica o que sobra; renda extra aumenta o que sobra. As duas alavancas se multiplicam quando combinadas, mas a de renda vem primeiro na vida de quem parte do zero.</p>
<p>Pense no seu valor-hora. Quem é pago por hora troca tempo por dinheiro em proporção fixa — 1 hora = R$ 30, para sempre. Quem vende resultado (projeto, produto, serviço recorrente) desacopla tempo de receita: o mesmo produto vendido na segunda e na centésima vez sem custo adicional de tempo. A trajetória de renda extra é sair da primeira coluna para a segunda, degrau por degrau.</p>
<h2>As cinco formas escaláveis de renda extra</h2>
<h3>1. Freelance de habilidade digital</h3>
<p>Programação, design, redação, edição de vídeo, tráfego pago. Plataformas: Workana, 99Freelas, Upwork e Fiverr. O movimento correto é <strong>comprar uma habilidade específica</strong> (um curso, um nicho), entregar resultado visível e cobrar por valor — não por hora. Cobrar em dólar na Upwork multiplica a tabela brasileira por 3 a 5 vezes para quem entrega no mesmo padrão. Comece com 3 projetos de portfólio reais, mesmo que pequenos ou gratuitos, porque cliente compra evidência, não promessa.</p>
<h3>2. Produtos digitais</h3>
<p>Crie uma vez, venda infinitas vezes: ebook, curso, template, preset, planilha. Plataformas como Hotmart, Kiwify e Gumroad cuidam de pagamento, entrega e afiliados; sua margem líquida gira em torno de 90–95% depois das taxas. O produto digital é a forma mais pura de escala: o custo marginal da centésima venda é zero. A matemática está na relação preço × conversão × tráfego — você não precisa de milhões de seguidores se cada visitante vale mais.</p>
<h3>3. Serviços locais com margem</h3>
<p>Instalação de ar-condicionado, limpeza especializada, manutenção de computadores, pequenos reparos, organização, pintura. Baixa barreira de entrada, demanda constante e boca a boca poderoso. A vantagem local é a confiança: quem está perto resolve rápido e recebe indicação. Empacote o serviço (preço fechado, escopo claro, garantia) em vez de cobrar por hora — o cliente compra o problema resolvido.</p>
<h3>4. Arbitragem</h3>
<p>Comprar barato onde há desapego, liquidação ou urgência de vender, e vender onde há demanda disposta a pagar. Comece com R$ 100 e um nicho só (eletrônicos usados, sneakers, livros raros). A margem nasce da diferença de preço entre dois mercados e da sua velocidade em fotografar, descrever e anunciar bem. É o negócio mais antigo do mundo — e o mais acessível para converter R$ 100 em giro de capital.</p>
<h3>5. Conteúdo e audiência</h3>
<p>YouTube, TikTok, newsletter. Demora para monetizar, mas vira ativo: audiência monetiza com anúncios, afiliados e produto próprio. Trate conteúdo como o canal gratuito que alimenta as outras quatro formas (seu curso vende para quem assiste, seu freelance recebe quem lê). Quem começa hoje colhe em meses o que quem espera "ter tempo" nunca colhe.</p>
<h2>A matemática da escala: hora, produto e recorrência</h2>
<pre>1 hora trabalhada = R$ 30      (freelancer iniciante)
20 h/semana × R$ 30 × 4,3 sem = ~R$ 2.600/mês extra — teto: seu tempo

Produto digital: preço R$ 47 × 100 vendas/ano = R$ 4.700/ano
  depois de ~10% de plataforma ≈ R$ 4.230 — e repete sem você

Serviço recorrente: 5 contratos × R$ 400/mês = R$ 2.000/mês previsíveis
Arbitragem: compro R$ 80 → vendo R$ 200 → lucro R$ 120 (150% sobre a compra)</pre>
<p>Observe os três regimes. Na hora, seu teto é o calendário — 730 horas por mês para qualquer humano, e você dorme em parte delas. No produto, o teto é o mercado — cada nova venda é quase lucro puro. Na recorrência (contrato mensal), o teto é a previsibilidade: R$ 2.000 que entram todo dia 10 financiam aportes automáticos sem depender de humor ou sorte de prospecção. A estratégia adulta combina os três: freelance gera caixa hoje, recorrência estabiliza amanhã, produto escala depois.</p>
<pre>PLANILHA-MODELO — sua primeira precificação
Habilidade escolhida: ____________________
Preço por projeto (valor p/ o cliente): R$ ______
Ex.: site que vende R$ 5.000/mês vale &gt; R$ 500 de "custo-hora"

Produto digital (teste de viabilidade):
Preço × taxa da plataforma = líquido por venda = R$ ______
Vendas/mês necessárias p/ meta R$ 1.000 = 1000 ÷ líquido = ______
Tráfego necessário (conversão 2%) = vendas ÷ 0,02 = ______ visitas</pre>
<div class="tip">💡 Regra: nunca pule a etapa de entregar valor real. Dinheiro segue valor entregue — portfólio, depoimento e resultado mensurável valem mais que qualquer técnica de persuasão.</div>
<h2>Arbitragem passo a passo: os R$ 100 que viram giro</h2>
<p>Escolha um nicho que você conhece o preço (fone de ouvido, videogame, tênis). Primeiro, mapeie onde compra barato: OLX e Facebook Marketplace de desapegos, liquidações de marketplace grande, brechós. Segundo, mapeie onde vende caro: o mesmo marketplace com anúncio profissional, Mercado Livre, grupos de nicho. Terceiro, calcule a conta completa antes de comprar: preço de compra + frete/imposto + taxa da plataforma + sua margem mínima de 40%. Se a conta não fecha com folga, não é oportunidade — é caridade. Quarto, reinvestigue o lucro: R$ 100 viram R$ 240, que compram dois itens, que viram cinco — o capital gira e compõe, exatamente como juro composto, só que mais rápido.</p>
<pre>SIMULAÇÃO — arbitragem com R$ 100 de capital inicial
Compra (anúncio de desapego): ......... R$ 80,00
Frete/embalagem até você: ............. R$ 12,00
Custo total: .......................... R$ 92,00
Venda (anúncio profissional): ......... R$ 200,00
Taxa da plataforma (ex.: 13%): ........ − R$ 26,00
Lucro líquido: ........................ R$ 82,00  (89% sobre o custo)
Capital após 1 giro: 92 + 82 = R$ 174 → próximo ciclo compra 2 itens</pre>
<div class="tip">⚠ Renda extra sem precificar o próprio tempo é autoemprego disfarçado: se o projeto paga menos por hora que seu emprego, você está comprando trabalho com seu descanso. Defina um preço-hora mínimo e abandone cliente abaixo dele.</div>
<h2>Plano de 90 dias: do estudo ao primeiro pagamento</h2>
<ol>
<li><strong>Semanas 1–2 — escolha e estude:</strong> UMA habilidade. Uma hora por dia de estudo dirigido (curso específico, não maratona aleatória). Ao final: saber o básico aplicável e quem paga por isso.</li>
<li><strong>Semanas 3–6 — portfólio real:</strong> três projetos entregues (clientes reais pequenos, projetos próprios completos). Fotografe, documente resultados, peça depoimento.</li>
<li><strong>Semanas 7–12 — primeiros clientes pagos:</strong> ofereça o serviço empacotado, cobre 50% antes, entregue, cobre o restante. Meta numérica: 3 pagamentos reais e 1 recorrente.</li>
</ol>
<p>Noventa dias é o prazo em que motivação vira sistema. Quem estuda seis meses sem vender está consumindo conteúdo, não construindo renda. O plano distribui o risco: semanas iniciais de investimento barato (tempo), meio de prova (portfólio) e fim de receita (clientes). Ao dia 90, você tem evidência do que funciona — e evidência vale mais que opinião, inclusive a sua.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha UMA das cinco formas e preencha a planilha de precificação: meta de R$ 1.000/mês extra, preço líquido por unidade e quantas unidades/visitas são necessárias.</li>
<li>Execute um giro de arbitragem com capital de até R$ 150 num nicho que você domina o preço; registre custo total, taxa e lucro líquido.</li>
<li>Monte seu plano de 90 dias em calendário: datas das semanas 1–2, 3–6 e 7–12, com a entrega concreta de cada fase e a meta numérica do dia 90.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Aumentar a renda destrava o patrimônio antes da rentabilidade.</li>
<li>Hora tem teto; produto escala; recorrência estabiliza.</li>
<li>Cinco vias: freelance, produto digital, serviço local, arbitragem, audiência.</li>
<li>Precifique por valor entregue, nunca abaixo do seu preço-hora mínimo.</li>
<li>Arbitragem é conta completa: compra + frete + taxa + margem mínima.</li>
<li>Plano de 90 dias: estude, porte, venda — 3 pagamentos reais ao final.</li>
</ul>`,
'fin-3': `<p><strong>Nesta aula, você vai aprender...</strong> a pirâmide de prioridades antes de qualquer investimento, onde investir no Brasil com segurança (Tesouro, CDB, LCI/LCA) e com crescimento (ações, FIIs, ETFs e cripto dentro do limite), a fórmula dos juros compostos com simulações verificadas passo a passo e as regras de ouro de diversificação, reinvestimento e constância.</p>
<h2>Antes de investir: a pirâmide de prioridades</h2>
<p>Investir não é comprar um produto; é subir uma pirâmide na ordem certa. Na base, a <strong>reserva de emergência</strong>: 6 meses do custo de vida em instrumento líquido e de baixo risco (Tesouro Selic ou CDB com liquidez diária atrelado a 100% do CDI), porque imprevisto sem reserva vira dívida de cartão. Acima dela, <strong>dívidas caras zeradas</strong> — pagar 10% ao mês de rotativo enquanto busca 1% ao mês é correr numa esteira. Depois, <strong>proteção</strong> (seguro de vida/responsabilidade se alguém depende de você). Só no topo vêm os investimentos de risco, onde o horizonte é longo e a volatilidade é aceitável.</p>
<pre>1. Base: reserva de emergência — 6 meses, Tesouro Selic / CDB 100% CDI
2. Dívidas caras zeradas (cartão, cheque especial)
3. Proteção: seguro (se você é responsável por alguém)
4. Topo: investimentos de risco (ações, fundos, cripto)
Pular etapa = construir o telhado antes do alicerce.</pre>
<h2>Renda fixa no Brasil: segurança com nome e sobrenome</h2>
<p><strong>Tesouro Direto</strong> é o governo federal emprestando de você: o Tesouro Selic rende a taxa básica, com liquidez diária — o canônico da reserva de emergência. O Tesouro IPCA+ protege da inflação somando correção pelo IPCA a um juro real prefixado (ideal para metas longas como aposentadoria). O prefixado trava a taxa nominal desde a compra. <strong>CDBs</strong> são títulos bancários cobertos pelo FGC até R$ 250 mil por CPF por instituição — bancos médios costumam pagar acima de 100% do CDI; prefira pós-fixado a 100%+ do CDI para reserva, e prefixado apenas se travar taxa que você entende e com prazo casado à meta. <strong>LCI/LCA</strong> são isentas de Imposto de Renda para pessoa física: um CDB a 100% do CDI com IR pode render menos, líquido, que uma LCI a 90% do CDI isenta — compare sempre o líquido.</p>
<pre>COMPARAÇÃO LÍQUIDA (exemplo com CDI a 10% ao ano)
CDB 100% do CDI, IR 15% no resgate:
  bruto 10,00% → líquido ≈ 8,50% ao ano
LCI 90% do CDI, isenta de IR:
  bruto 9,00% → líquido 9,00% ao ano  ← vence, mesmo com "taxa menor"

Regra: compare SEMPRE o rendimento líquido de IR e taxas.</pre>
<h2>Renda variável: crescimento com volatilidade honesta</h2>
<p><strong>Ações</strong> são pedaços de empresas: você ganha com dividendos (parte do lucro distribuída) e valorização conforme a empresa cresce. <strong>FIIs</strong> (Fundos Imobiliários) são cotas de imóveis ou recebíveis com "aluguel" mensal distribuído, isento de IR para pessoa física nas condições legais — muito usados para renda. <strong>ETFs</strong> replicam índices inteiros em um só papel: BOVA11 espelha o Ibovespa, IVVB11 espelha o S&amp;P 500 americano — diversificação instantânea com uma compra. <strong>Criptomoedas</strong> têm volatilidade extrema e risco regulatório/tecnológico: tratadas por quem entende como posição de alto risco, limitadas a no máximo ~5% do patrimônio — dinheiro que, se zerar, não muda sua vida.</p>
<pre>CARTEIRA ILUSTRATIVA (perfil conservador-moderado)
60–70% renda fixa (reserva + Tesouro IPCA+ para o longo prazo)
20%  ETFs amplos (BOVA11 / IVVB11) — crescimento com diversificação
10%  FIIs e/ou ações de dividendos — renda e valorização
0–5% cripto — SOMENTE o que você pode perder por completo
Rebalancear 1–2x ao ano; aportar todo mês no mesmo dia.</pre>
<div class="tip">💡 Comece HOJE com o que tem: abra conta em corretora (taxa zero nas principais), compre Tesouro Selic ou um ETF amplo. O primeiro aporte ensina mais que cem vídeos — a teoria vem depois da mão suja de prática.</div>
<h2>Juros compostos: a simulação verificada, passo a passo</h2>
<p>A fórmula dos aportes constantes é a ferramenta mais importante deste curso. Com aporte mensal <strong>PMT</strong>, taxa mensal <strong>i</strong> e <strong>n</strong> meses: <strong>FV = PMT × [((1+i)^n − 1) ÷ i]</strong>. A taxa mensal equivalente a 10% ao ano é 0,8% ao mês (1,008^12 ≈ 1,1003 — conferido). Aplicando R$ 500/mês a 0,8% ao mês: em 10 anos você acumulou R$ 100.109 tendo depositado R$ 60.000; em 20 anos, R$ 360.566 com R$ 120.000 depositados; em 30 anos, R$ 1.038.207 com R$ 180.000 depositados. Mais da metade do patrimônio final não saiu do seu bolso — saiu do tempo trabalhando.</p>
<pre>FV = PMT × [((1+i)^n − 1) ÷ i]     PMT = R$ 500/mês · i = 0,8% a.m. (≈10% a.a.)

10 anos (n=120):  500 × ((1,008^120 − 1) ÷ 0,008) = R$ 100.109
   você pôs R$ 60.000 → os juros deram R$ 40.109
20 anos (n=240):  500 × ((1,008^240 − 1) ÷ 0,008) = R$ 360.566
   você pôs R$ 120.000 → os juros deram R$ 240.566
30 anos (n=360):  500 × ((1,008^360 − 1) ÷ 0,008) = R$ 1.038.207
   você pôs R$ 180.000 → os juros deram R$ 858.207 💰

Regra dos 72: tempo p/ dobrar ≈ 72 ÷ taxa% ao ano → a 10%: ~7,2 anos</pre>
<p>Três leituras importam. Primeira: o dinheiro novo (juros) supera o dinheiro antigo (aportes) a partir do segundo decênio — paciência vira a maior posição da carteira. Segunda: começar com 20 anos em vez de 30 cobra o preço de <strong>um terço do patrimônio final</strong> — o custo de adiar é o juro que você não recolhe. Terceira: a taxa importa, mas o <strong>aporte</strong> compensa taxa menor quando é maior: R$ 1.000/mês a 6% ao ano por 30 anos (≈R$ 1.004.000) empata com R$ 500/mês a 10% — dobrar o esforço substitui a caça ao rendimento perfeito.</p>
<pre>PLANILHA-MODELO — sua simulação pessoal (preencha e compare cenários)
Aporte mensal (PMT): R$ ______   Taxa mensal estimada (i): ______%
Horizonte (anos): ______ → meses (n) = anos × 12 = ______
FV = PMT × [((1+i)^n − 1) ÷ i] = R$ ______
Total depositado = PMT × n = R$ ______
Parte dos juros = FV − depositado = R$ ______ (% do total: ______%)

Cenário B: dobre o aporte, mesma taxa → FV = R$ ______
Cenário C: comece 5 anos antes (n+60), mesmo aporte → FV = R$ ______</pre>
<h2>Regras de ouro e erros que custam caro</h2>
<ol>
<li><strong>Diversifique:</strong> nunca tudo em um ativo, um banco ou uma tese. Um papel só pode ir a zero; uma carteira ampla, não.</li>
<li><strong>Composição por perfil:</strong> conservador gira em 60–70% renda fixa; moderado equilibra; agressivo aumenta variável — a idade e o colchão definem o ponto, não o humor do mês.</li>
<li><strong>Reinvista dividendos:</strong> renda de FII e dividendo de ação realimentando a carteira aceleram o composto (é o juro sobre o juro em versão manual).</li>
<li><strong>Ignore o pânico da mídia:</strong> vender na baixa por manchete é o mecanismo clássico de prejuízo; oscilação é o preço do prêmio de longo prazo.</li>
<li><strong>Constância maior que timing:</strong> aporte todo mês, mesmo pouco; tentar acertar o fundo é loteria disfarçada de estratégia.</li>
</ol>
<div class="tip">⚠ Retorno passado não garante retorno futuro — nem para o melhor fundo. Desconfie de qualquer promessa de rentabilidade fixa alta em renda variável: rentabilidade alta e garantida, juntas, são o cheiro clássico de golpe.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Preencha a planilha-modelo com seu aporte realista e rode os cenários B e C. Anote quanto vale começar 5 anos antes em reais.</li>
<li>Compare um CDB a 110% do CDI com IR de 15% e uma LCI a 95% do CDI isenta (CDI de 10% a.a.): calcule o líquido de cada um e decida.</li>
<li>Monte sua pirâmide: quanto falta para completar a reserva de 6 meses, qual dívida zerar primeiro e qual o primeiro aporte no topo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pirâmide: reserva, dívidas zeradas, proteção, só então risco.</li>
<li>Tesouro Selic guarda a emergência; IPCA+ protege o longo prazo.</li>
<li>CDB tem FGC até R$ 250 mil; compare sempre líquido de IR.</li>
<li>FIIs pagam "aluguel" mensal; ETFs diversificam com um papel.</li>
<li>FV = PMT × [((1+i)^n − 1) ÷ i]: R$ 500/mês a 0,8% a.m. = R$ 1,04 mi em 30 anos.</li>
<li>Diversifique, reinvista dividendos e aporte sem falhar.</li>
</ul>`,
'fin-4': `<p><strong>Nesta aula, você vai aprender...</strong> a definição matemática de liberdade financeira (renda passiva cobrindo seus custos), como calcular sua meta pela regra segura dos 4% com custo de vida real, os quatro estágios da jornada da segurança à liberdade, os erros que travam quase todo mundo e o plano de ação imediato — semana de gastos, corretora, reserva, renda extra automatizada e o pagamento a si mesmo vindo primeiro.</p>
<h2>O que é liberdade financeira: uma inequação simples</h2>
<p>Liberdade financeira não é um iate nem um número redondo de marketing. É uma <strong>inequação</strong>: sua renda passiva maior ou igual aos seus custos de vida, todos os meses, sem você vender seu tempo. Renda passiva aqui significa o que seu patrimônio gera — dividendos, aluguéis de FIIs, juros de renda fixa — idealmente sem consumir o principal. Enquanto o trabalho é obrigatório para pagar as contas, você é empregado do seu custo de vida; quando a renda passiva o cobre, o trabalho vira escolha, e escolha é a palavra mais valiosa do dicionário financeiro.</p>
<pre>Sua RENDA PASSIVA ≥ SEUS CUSTOS DE VIDA

Ex.: você gasta R$ 5.000/mês
  → precisa gerar R$ 60.000/ano
  → a 4% ao ano (taxa de retirada segura): 60.000 ÷ 0,04 = R$ 1.500.000
Meta = (custo mensal × 12) ÷ 0,04 = custo mensal × 300</pre>
<h2>Os números da liberdade: sua meta em uma linha</h2>
<p>A regra dos 4% vem de estudos de aposentadoria (Trinity Study) indicando que retirar 4% ao ano de uma carteira diversificada tende a preservá-la por décadas. Daí a conta de padaria: meta = gasto anual ÷ 0,04 = gasto mensal × 300. Gastando R$ 3.000/mês, sua meta é R$ 900 mil; R$ 5.000, um milhão e meio; R$ 10.000, três milhões. Duas leituras estratégicas saltam da fórmula. Primeira: <strong>cada real cortado do gasto mensal reduz a meta em 300 reais</strong> — cortar R$ 500/mês de despesa equivale a "ganhar" R$ 150 mil de patrimônio para fins de liberdade. Segunda: o efeito é duplo, porque o mesmo corte libera o aporte que constrói o patrimônio. Por isso reduzir despesa foi chamado, com justiça, de aumentar a meta ao contrário.</p>
<pre>Custo de vida: R$ 3.000/mês  → meta: 3.000 × 300  = R$ 900.000
Custo de vida: R$ 5.000/mês  → meta: 5.000 × 300  = R$ 1.500.000
Custo de vida: R$ 10.000/mês → meta: 10.000 × 300 = R$ 3.000.000

Verificação: R$ 900 mil a 4% = R$ 36.000/ano = R$ 3.000/mês ✓
Cortar R$ 500/mês de gasto reduz a meta em R$ 150.000.</pre>
<div class="tip">💡 Quanto MENOS você gasta, MAIS RÁPIDO chega. Reduzir despesa = aumentar meta (efeito duplo): sobra mais para aportar e a linha de chegada se aproxima. O ajuste de estilo de vida é a alavanca mais subestimada da liberdade.</div>
<h2>Quanto tempo leva: a matemática do caminho</h2>
<p>Com a meta definida, falta o prazo — e ele sai da mesma fórmula de aportes do Bloco 3. Supondo R$ 2.000/mês a 0,8% ao mês (≈10% ao ano) rumo à meta de R$ 900 mil (custo de R$ 3.000/mês): resolvendo FV = PMT × [((1+i)^n − 1) ÷ i], temos (1,008)^n = 1 + (900.000 × 0,008 ÷ 2.000) = 1 + 3,6 = 4,6, logo n = ln(4,6) ÷ ln(1,008) ≈ 191 meses — cerca de 16 anos. Dobrando o aporte para R$ 4.000/mês, n cai para ≈ 130 meses, pouco menos de 11 anos. E cortando o custo para R$ 2.000/mês (meta de R$ 600 mil) com aporte de R$ 2.000: n ≈ 140 meses. As três alavancas — aportar mais, render mais, gastar menos — são intercambiáveis na fórmula; a que você controla hoje é o aporte e o gasto.</p>
<pre>PLANILHA-MODELO — seu número da liberdade
Custo de vida mensal real (da sua planilha): R$ ______
Meta = custo × 300 = R$ ______
Aporte mensal possível hoje: R$ ______  Taxa estimada: ______% a.m.
Meses até a meta: n = ln(1 + meta × i ÷ aporte) ÷ ln(1+i) = ______ → anos: ______
Cenário cortar R$ 500 de gasto: nova meta R$ ______, novo prazo ______ anos
Cenário dobrar o aporte (renda extra Bloco 2): prazo ______ anos</pre>
<h2>Os quatro estágios da jornada</h2>
<ol>
<li><strong>Segurança (0–6 meses):</strong> reserva de emergência em construção e dívidas caras zeradas. O objetivo é parar de sangrar — nada de renda variável aqui.</li>
<li><strong>Estabilidade (6–24 meses):</strong> renda extra do Bloco 2 rodando, aportes constantes automatizados, reserva completa. O sistema já gira sem depender da sua motivação.</li>
<li><strong>Crescimento (2–10 anos):</strong> o patrimônio compõe — juros superam aportes em algum ponto — e a renda passiva começa a aparecer no extrato como linha própria.</li>
<li><strong>Liberdade (10 anos+):</strong> a renda passiva cobre a vida. O trabalho vira opção. Muitos seguem trabalhando — por prazer, não por obrigação; essa é exatamente a diferença.</li>
</ol>
<h2>Erros que travam todo mundo (e o antídoto de cada um)</h2>
<ul>
<li><strong>Esperar "dinheiro sobrando" para investir</strong> → pague-se PRIMEIRO: 20% da renda sai no dia do pagamento, por débito automático, antes de qualquer gasto.</li>
<li><strong>Comparar-se com a vida dos outros</strong> → compare-se com você de um ano atrás. Rede social é portfólio editado; sua planilha é o documento real.</li>
<li><strong>Desistir no meio</strong> → juros compostos precisam de tempo; a curva é exponencial e parece plana por anos antes de dobrar. O milagre é a constância.</li>
<li><strong>Fugir de conhecimento</strong> → quem para de aprender para de ganhar. Educação financeira é o ativo que nunca desvaloriza e financia todos os outros.</li>
</ul>
<div class="tip">⚠ A regra dos 4% é um <strong>planejamento</strong>, não garantia: inflação, sequência de retornos ruins no início e impostos mudam o número real. Trate a meta como piso estratégico com revisão anual — e lembre que previdência pública e imóvel próprio entram na conta de cada um.</div>
<h2>Seu plano de ação: comece hoje, com o que você tem</h2>
<ol>
<li>Anote TODOS os gastos de uma semana (aplicativo ou planilha). Corte 20% no papel — identifique assinaturas mortas e vazamentos.</li>
<li>Abra conta em corretora sem taxa de corretagem e familiarize-se com a tela comprando o primeiro Tesouro Selic com valor simbólico.</li>
<li>Monte a reserva em camadas: primeiros R$ 500, depois aportes mensais até fechar 6 meses do custo de vida.</li>
<li>Escolha UMA renda extra do Bloco 2 e execute o plano de 90 dias até o primeiro pagamento real.</li>
<li>Automatize tudo: débito fixo mensal no investimento no dia seguinte ao salário. Sem decisão, sem falhar — constância vence força de vontade.</li>
</ol>
<div class="tip">🏁 Parabéns por completar o curso! O conhecimento é seu para sempre. A diferença entre quem lê isso e quem constrói liberdade é UMA coisa: começar. Hoje. Com o que você tem. Agora.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule seu número da liberdade com custo real (não o desejado): meta = custo × 300. Depois calcule o efeito de cortar R$ 300 e R$ 500 mensais.</li>
<li>Com aporte realista e taxa de 0,8% a.m., resolva o prazo até a meta pela fórmula logarítmica da planilha e compare com o cenário de aporte dobrado.</li>
<li>Agende hoje: abertura de conta em corretora, primeiro aporte simbólico e o débito automático do mês que vem. Três compromissos, quinze minutos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Liberdade = renda passiva ≥ custos de vida, todos os meses.</li>
<li>Meta segura: custo mensal × 300 (regra dos 4% ao ano).</li>
<li>Cortar gasto reduz a meta em 300× e libera o aporte: efeito duplo.</li>
<li>Quatro estágios: segurança, estabilidade, crescimento, liberdade.</li>
<li>Pague-se primeiro (20%) e automatize: constância vence motivação.</li>
<li>Comece hoje, com o que tem — o tempo é a alavanca que não volta.</li>
</ul>`,
};
