/* Aulas completas (deep) — Python: Do Zero à Faculdade
   DEEP_CONTENT_23 = py-1 .. py-8 (1º Semestre — Começo: Fundamentos, Dias 1–75). */
const DEEP_CONTENT_23 = {

'py-1': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 1–9 de 300 · Nível: básico · Pré-requisito: nenhum. <strong>Nesta aula, você vai aprender</strong> o que é Python, como instalar e rodar seus primeiros programas, como ler erros sem entrar em pânico e qual é o método de estudo que faz este curso durar 300 dias de verdade. Isso importa porque o erro nº 1 de quem começa não é a sintaxe: é estudar sem método, copiar código sem digitar e desistir no primeiro traceback.</p>
<h2>Ficha da disciplina e o mapa dos 4 semestres</h2>
<p>Você está entrando em uma faculdade de Python com 4 semestres, 32 aulas e 300 dias de calendário. Cada aula ocupa um bloco de cerca de 9 dias: você não precisa terminar tudo em uma sentada. O plano é sempre o mesmo: <strong>teoria → código digitado → laboratório → projeto → revisão espaçada</strong>. No 1º semestre (Dias 1–75) você constrói a base da linguagem; no 2º (Dias 76–150), a programação orientada a objetos e o Python intermediário; no 3º (Dias 151–225), algoritmos, bancos, APIs e dados; no 4º (Dias 226–300), engenharia de software, IA, deploy e o projeto final (TCC).</p>
<ul>
<li><strong>1º Semestre — Começo:</strong> sintaxe, tipos, decisões, laços, strings, coleções, funções, arquivos, exceções e projeto de agenda.</li>
<li><strong>2º Semestre — Meio:</strong> POO, dunder methods, dataclasses, ambientes virtuais, testes, geradores, decoradores e projeto de sistema financeiro.</li>
<li><strong>3º Semestre — Avançado:</strong> complexidade, estruturas de dados, tipagem, concorrência, SQLite, FastAPI, Pandas e projeto de painel de dados.</li>
<li><strong>4º Semestre — Fim:</strong> padrões de projeto, TDD, Django/Flask, machine learning, IA, performance, Docker, deploy, TCC e carreira.</li>
</ul>
<h2>Por que Python (e por que ainda hoje)</h2>
<p>Python foi criado por Guido van Rossum e publicado em 1991 com uma filosofia explícita: código legível, simples de escrever e simples de manter. Ele é interpretado, de tipagem dinâmica e multiplataforma. Isso significa que você escreve um arquivo <code>.py</code> e roda no Windows, Linux, macOS ou Raspberry Pi sem recompilar. A linguagem domina ciência de dados, machine learning, IA, automação, backend web, testes e DevOps — e é primeira escolha em universidades justamente porque deixa o aluno concentrar o esforço no raciocínio de programação, não em burocracia da sintaxe.</p>
<p>Legibilidade não é detalhe estético: em projetos reais, programadores leem código muito mais do que escrevem. Python foi desenhada para que o código pareça quase inglês. Compare: em outras linguagens uma simples impressão exige várias linhas de estrutura; em Python é uma linha. Essa economia de cerimônia significa mais tempo pensando em problemas e menos tempo lutando com o compilador.</p>
<h2>Instalação e primeiro contato</h2>
<p>Baixe o Python 3 na página oficial (python.org/downloads). No Windows, marque a caixa <strong>“Add python.exe to PATH”</strong> antes de clicar em Install Now — sem isso o terminal não encontra o comando. No macOS e Linux, o Python 3 já costuma vir instalado; confirme a versão. Abra o terminal (Prompt de Comando ou PowerShell no Windows) e digite os comandos abaixo. A versão pode ser mais nova que 3.12; o importante é ser 3.x.</p>
<pre>python --version          # no Windows também pode ser: py --version
# saída esperada: Python 3.12.x (ou superior)

python                    # abre o REPL interativo (prompt >>>)
&gt;&gt;&gt; 2 + 3
5
&gt;&gt;&gt; print("Olá, mundo!")
Olá, mundo!
&gt;&gt;&gt; exit()              # sai do REPL</pre>
<p>O <strong>REPL</strong> (Read-Eval-Print Loop) é o caderno de rascunho: ótimo para testar uma expressão, entender um operador ou conferir o comportamento de um método. Já o <strong>arquivo .py</strong> é o caderno definitivo: onde o programa mora e é executado do início ao fim. Use os dois desde o primeiro dia. Para editar código, instale o VS Code (gratuito) e a extensão oficial do Python; evite começar em IDEs pesadas que escondem o terminal.</p>
<h2>Seu primeiro programa de verdade</h2>
<p>Crie uma pasta para os estudos (por exemplo, <code>C:/estudos/python</code>), dentro dela crie o arquivo <code>ola.py</code> com o conteúdo a seguir e execute com <code>python ola.py</code>. Repare que cada linha faz uma coisa e que o texto entre aspas é uma <em>string</em>. A função <code>print()</code> recebe um ou mais valores, converte cada um em texto e escreve na tela; por padrão separa múltiplos argumentos com espaço e termina com quebra de linha.</p>
<pre># ola.py — nosso primeiro programa completo
nome = "estudante"
print("Olá, mundo!")
print("Bem-vindo(a) à faculdade de Python,", nome)
print("Python", 3, "roda em qualquer sistema")
print("A", "B", "C", sep=" - ", end="!")   # sep muda o separador; end muda o final
print(" Esta linha continua na mesma linha anterior.")</pre>
<pre># saída ao rodar: python ola.py
Olá, mundo!
Bem-vindo(a) à faculdade de Python, estudante
Python 3 roda em qualquer sistema
A - B - C! Esta linha continua na mesma linha anterior.</pre>
<h2>Como um programa Python é executado</h2>
<p>Quando você digita <code>python ola.py</code>, o interpretador lê o arquivo de cima para baixo, compila para um bytecode intermediário (guardado em <code>__pycache__</code>) e executa instrução por instrução na máquina virtual do Python. Diferente de linguagens compiladas como C ou Java, não existe etapa separada de compilação manual: o ciclo editar → rodar é imediato, o que acelera muito o aprendizado. Como consequência, erros de sintaxe só aparecem quando o arquivo é lido, e erros de lógica só aparecem quando a linha problemática é executada.</p>
<p>Outro ponto essencial: <strong>indentação faz parte da sintaxe</strong>. Em Python, os blocos são definidos por recuo (convenção: 4 espaços), não por chaves. Misturar tabulação e espaços gera o famoso <code>IndentationError</code>. Escolha uma forma e mantenha em todo o arquivo — no VS Code, configure “Insert Spaces” e tab width 4.</p>
<h2>Sintaxe essencial: comentários, linhas e o guia de estilo</h2>
<pre># Comentário de uma linha: o Python ignora tudo depois de #
# Use comentários para explicar o PORQUÊ, não o óbvio.

x = 10        # atribuição: variável x recebe o inteiro 10
y = 2 * x     # expressão aritmética
print(x, y)   # função embutida: já existe sem precisar importar

# Múltiplas atribuições em uma linha
a, b = 1, 2
print(a, b)</pre>
<p>O guia de estilo oficial se chama <strong>PEP 8</strong>: nomes de variáveis em <code>snake_case</code> (letras minúsculas e sublinhado), espaços ao redor dos operadores, duas linhas em branco separando funções, uma linha em branco entre blocos lógicos. Você não precisa decorar tudo agora: o hábito nasce de escrever assim desde o início. O <strong>Zen do Python (PEP 20)</strong> resume a filosofia em frases como “bonito é melhor que feio”, “explícito é melhor que implícito”, “simples é melhor que complexo”.</p>
<h2>Lendo erros sem medo: seu primeiro traceback</h2>
<pre>print("começando")
pront("erro de digitação: função inexistente")   # NameError
print("esta linha nunca roda")</pre>
<pre>começando
Traceback (most recent call last):
  File "ola.py", line 2, in &lt;module&gt;
    pront("erro de digitação: função inexistente")
NameError: name 'pront' is not defined</pre>
<p>Leia o traceback <strong>de baixo para cima</strong>: a última linha diz o tipo do erro (<code>NameError</code>) e a mensagem; as linhas acima mostram o arquivo e a linha exata. Erros comuns no começo: <code>NameError</code> (nome inexistente ou com erro de digitação), <code>SyntaxError</code> (faltou parêntese, aspas ou dois-pontos), <code>IndentationError</code> (recuo errado), <code>TypeError</code> (operação com tipos incompatíveis, ex.: somar texto com número). Erro não é fracasso: é o interpretador apontando onde seu modelo mental diverge do código.</p>
<h2>O método de estudo que faz isso durar meses</h2>
<p>Cada aula é um bloco de 9 dias. Ignorar isso e “maratonar” três aulas no domingo não funciona: programação se aprende com prática distribuída. O ciclo recomendado é:</p>
<ul>
<li><strong>Dias 1–2 (teoria):</strong> leia a aula inteira uma vez sem pressa; na segunda leitura, digite todos os exemplos no seu editor.</li>
<li><strong>Dias 3–5 (prática):</strong> faça o Laboratório da aula sem olhar o gabarito; consulte o gabarito só depois de errar, e reescreva a solução do zero.</li>
<li><strong>Dias 6–7 (variação):</strong> modifique cada exercício (mude entradas, crie casos de teste com números negativos, zero, textos vazios) e quebre o código de propósito para ver o erro.</li>
<li><strong>Dia 8 (projeto):</strong> avance o projeto do semestre usando o que aprendeu; mesmo 30 minutos contam.</li>
<li><strong>Dia 9 (revisão e prova):</strong> faça a prova da área no app, releia o checklist de domínio e escreva com suas palavras o que aprendeu. O que você não conseguir explicar sem consultar, revise.</li>
</ul>
<p>Regra de ouro: <strong>nunca copie e cole código</strong>. Digite cada caractere. Se estiver cansado, escreva menos linhas, mas escreva. E use o app como caderno: marque a lição como concluída só depois do laboratório.</p>
<h2>Laboratório da aula (Dias 6 e 7)</h2>
<ol>
<li>Crie <code>ola.py</code> e faça-o imprimir três linhas: seu nome, o curso e o objetivo dos 300 dias.</li>
<li>No REPL, calcule <code>17 * 23</code>, <code>2 ** 10</code> e teste <code>print("A", "B", sep="+")</code>.</li>
<li>Provoque de propósito um <code>NameError</code> e um <code>SyntaxError</code>; copie as mensagens e releia-as de baixo para cima.</li>
<li>Pesquise no terminal <code>python --version</code> e tire print do resultado.</li>
<li>Escreva, em um arquivo <code>plano.txt</code>, os dias e horários em que você vai estudar os próximos 9 dias — compromisso escrito é hábito iniciado.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Digitar <code>Print</code> com P maiúsculo: Python diferencia maiúsculas de minúsculas.</li>
<li>Usar aspas “curvas” (copiadas de sites) em vez de aspas retas <code>" "</code>.</li>
<li>Rodar o arquivo errado no terminal (confirme estar na pasta correta).</li>
<li>Tentar entender tudo antes de praticar: aqui a ordem é teoria curta → prática longa.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 02 quando:</strong> (1) instalar/verificar o Python e rodar <code>ola.py</code> sem ajuda; (2) explicar com suas palavras a diferença entre REPL e arquivo .py; (3) identificar em um traceback a linha do erro e o tipo do erro; (4) escrever o plano dos seus 9 dias. Na próxima aula: variáveis, tipos de dados e operadores — a matéria-prima de qualquer programa.</div>`,

'py-2': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 10–18 de 300 · Nível: básico · Pré-requisito: Aula 01. <strong>Nesta aula, você vai aprender</strong> como Python representa dados: variáveis e referências, os tipos embutidos essenciais (int, float, str, bool, None), conversões, operadores aritméticos, de comparação e lógicos, precedência, precisão de ponto flutuante e entrada do usuário com <code>input()</code>. Isso importa porque todo bug de iniciante — de “TypeError: can only concatenate str” a “por que 0.1 + 0.2 não dá 0.3?” — nasce de não entender tipos e operadores.</p>
<h2>Variáveis são nomes que apontam para objetos</h2>
<p>Em Python, <code>x = 10</code> não funciona como uma caixa onde se guarda o número: funciona como uma etiqueta <code>x</code> colada em um objeto inteiro <code>10</code> que vive na memória. A atribuição cria o vínculo nome → objeto. Quando fazemos <code>x = x + 5</code>, o Python calcula o novo objeto <code>15</code> e reposiciona a etiqueta <code>x</code> nele. Isso explica tipos dinâmicos: a mesma variável pode apontar para um inteiro hoje e para uma string amanhã. O tipo pertence ao objeto, não ao nome. O nome existe para deixar o código legível — escolha nomes que digam o que o valor representa: <code>idade_usuario</code> é melhor que <code>a</code>.</p>
<pre># Nomes válidos: começam com letra ou _, usam letras, números e _
saldo = 1500
taxa_juros = 0.02
_contador_interno = 0

# Inválidos (geram SyntaxError):
# 1numero = 5      (começa com dígito)
# preço = 10       (evite acentos em nomes de código)
# tax a = 5        (espaços não são permitidos)

# Tipagem dinâmica: o tipo está no objeto, não no nome
valor = 42
print(type(valor))      # &lt;class 'int'&gt;
valor = "quarenta e dois"
print(type(valor))      # &lt;class 'str'&gt;</pre>
<p>Convenção: <code>snake_case</code> para variáveis e funções, <code>UPPER_CASE</code> para constantes (valores que você não pretende mudar), <code>PascalCase</code> para classes. Constantes em Python são combinado entre programadores, não uma trava da linguagem.</p>
<h2>Os tipos embutidos essenciais</h2>
<ul>
<li><strong>int</strong> — inteiros de precisão arbitrária: <code>0</code>, <code>-42</code>, <code>8_000_000</code> (o sublinhado é só visual). Python não estoura porque cresce conforme a necessidade.</li>
<li><strong>float</strong> — ponto flutuante de 64 bits: <code>3.14</code>, <code>-0.5</code>, notação científica <code>1e6</code> (= 1.000.000.0).</li>
<li><strong>str</strong> — texto imutável entre aspas simples, duplas ou triplas: <code>"Rafael"</code>, <code>'Python'</code>, <code>"""texto longo"""</code>.</li>
<li><strong>bool</strong> — <code>True</code> ou <code>False</code> (com inicial maiúscula). Resultado de comparações e base das decisões.</li>
<li><strong>None</strong> — ausência de valor. Diferente de 0, de "" e de False; usado para “ainda não definido”.</li>
</ul>
<pre>inteiro = 10
decimal = 2.5
texto = "Python"
logico = True
nada = None

print(type(inteiro), type(decimal), type(texto), type(logico), type(nada))
print(isinstance(inteiro, int))       # True
print(isinstance(texto, str))         # True
print(isinstance(logico, int))        # True! bool é subclasse de int</pre>
<h2>Conversão de tipos (casting)</h2>
<p>As funções <code>int()</code>, <code>float()</code>, <code>str()</code> e <code>bool()</code> constroem um valor a partir de outro. Regras que você vai usar todo dia: <code>int("42")</code> funciona, <code>int("3.9")</code> gera <code>ValueError</code> (passe por float antes: <code>int(float("3.9"))</code>), <code>int(3.9)</code> trunca para 3 (não arredonda), <code>str(3.9)</code> vira <code>"3.9"</code>, e qualquer valor “vazio” converte para False: <code>bool(0)</code>, <code>bool("")</code>, <code>bool([])</code>, <code>bool(None)</code> são todos <code>False</code>; o resto é <code>True</code>. Isso se chama <em>truthiness</em> e aparece em todo <code>if</code> que você escreverá.</p>
<pre>print(int("42"))        # 42
print(float("3.9"))     # 3.9
print(int(3.9))         # 3  (trunca a parte decimal)
print(str(100) + "!")   # 100!
print(bool(0), bool(""), bool(None), bool("0"))   # False False False True</pre>
<h2>Aritmética: os sete operadores que você precisa dominar</h2>
<pre>a, b = 13, 4
print(a + b)     # 17  soma
print(a - b)     # 9   subtração
print(a * b)     # 52  multiplicação
print(a / b)     # 3.25 divisão verdadeira: SEMPRE devolve float
print(a // b)    # 3   divisão inteira (piso)
print(a % b)     # 1   módulo: resto da divisão
print(a ** b)    # 28561 potência
print(divmod(a, b))   # (3, 1)  quociente e resto de uma vez
print(-7 // 2)   # -4  piso: arredonda para baixo, não para zero!
print(-7 % 2)    # 1   por isso o resto é sempre coerente com o sinal do divisor</pre>
<p>Precedência: parênteses primeiro, depois <code>**</code>, depois <code>* / // %</code>, depois <code>+ -</code>. Comparações vêm depois da aritmética e <code>not</code>, <code>and</code>, <code>or</code> vêm por último (nessa ordem: <code>not</code> &gt; <code>and</code> &gt; <code>or</code>). Na dúvida, use parênteses: código legível vale mais que esperteza.</p>
<p>Atalhos de atribuição: <code>x += 5</code> equivale a <code>x = x + 5</code>; valem também <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, <code>**=</code>. Incremento com <code>x++</code> não existe em Python — use <code>x += 1</code>.</p>
<h2>O caso 0.1 + 0.2: ponto flutuante não é decimal exato</h2>
<pre>print(0.1 + 0.2)              # 0.30000000000000004
print(0.1 + 0.2 == 0.3)       # False!
print(round(0.1 + 0.2, 2))    # 0.3
from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))   # 0.3 exato</pre>
<p>Computadores representam floats em binário; valores como 0,1 e 0,2 não têm representação finita em base 2, exatamente como 1/3 não tem em base 10. Para dinheiro use <code>Decimal</code> (string na construção) ou trabalhe em centavos com <code>int</code>. Para comparações com float, nunca use <code>==</code>: use <code>math.isclose(a, b)</code> ou compare com tolerância.</p>
<h2>Comparações e lógica booleana</h2>
<pre>print(5 &gt; 3, 5 &gt;= 5, 5 &lt; 3, 5 == 5, 5 != 3)   # True True False True True
print("a" &lt; "b", "Python" == "python")        # True False (diferencia maiúsculas)
print(1 &lt; 2 &lt; 3)                              # True — comparação encadeada!

idade = 20
tem_ingresso = True
print(idade &gt;= 18 and tem_ingresso)   # True
print(not tem_ingresso or idade &lt; 12) # False
print(0 or "padrão")                  # 'padrão' — or devolve o primeiro valor "verdadeiro"
print("ok" and 42)                    # 42 — and devolve o último se todos forem verdadeiros</pre>
<p><code>and</code> e <code>or</code> fazem <strong>curto-circuito</strong>: o Python para de avaliar assim que o resultado já está decidido. Isso é usado para evitar erros: <code>if lista and lista[0] == "x"</code> nunca acessa o índice 0 de uma lista vazia, porque <code>and</code> para em <code>lista</code> falsa. Já <code>==</code> compara valores e <code>is</code> compara identidade (se são o mesmo objeto na memória) — use <code>is</code> apenas com <code>None</code>, <code>True</code> e <code>False</code>.</p>
<h2>Entrada do usuário: input() sempre devolve str</h2>
<pre># entrada.py — o erro clássico é tentar somar texto com número
nome = input("Seu nome: ")
idade = int(input("Sua idade: "))          # converte já na leitura
altura = float(input("Sua altura em metros: ").replace(",", "."))
nascimento = 2026 - idade
print(f"{nome}, você nasceu por volta de {nascimento}.")
print(f"Idade em dias (aprox.): {idade * 365}")</pre>
<p>Se o usuário digitar “vinte” em vez de “20”, <code>int()</code> lança <code>ValueError</code> e o programa para. Na Aula 08 você vai tratar isso com <code>try/except</code>; por enquanto, assuma entradas válidas e teste você mesmo os casos-limite. Também é boa prática usar <code>input("mensagem: ")</code> com texto claro — programas de verdade conversam com quem usa.</p>
<h2>Laboratório da aula (Dias 15–16)</h2>
<ol>
<li>Leia dois números inteiros e mostre soma, diferença, produto, divisão, divisão inteira, resto e potência.</li>
<li>Leia o salário de um funcionário e mostre o novo salário com 15% de aumento.</li>
<li>Leia uma temperatura em graus Celsius e converta para Fahrenheit usando <code>F = C * 9 / 5 + 32</code>.</li>
<li>Peça ao usuário um número com 3 dígitos (ex.: 573) e mostre centenas, dezenas e unidades usando <code>//</code> e <code>%</code>.</li>
<li>Explique em um comentário por que <code>0.1 + 0.2 == 0.3</code> é False e como resolver para dinheiro.</li>
<li>Peça o nome e a idade e imprima uma frase com f-string (pesquise a sintaxe ou consulte o exemplo acima).</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li><code>TypeError: can only concatenate str (not "int") to str</code>: resolvido com <code>str(numero)</code> ou f-string.</li>
<li><code>ValueError: invalid literal for int() with base 10</code>: <code>input()</code> recebeu algo que não é número.</li>
<li>Usar <code>=</code> (atribuição) em comparação dentro de <code>if</code>: use <code>==</code>.</li>
<li>Esquecer que <code>/</code> sempre gera float: <code>4 / 2</code> é <code>2.0</code>.</li>
<li>Dividir por zero: <code>ZeroDivisionError</code>; trate a lógica antes de calcular.</li>
<li>Comparar floats com <code>==</code>: use <code>round</code> ou <code>math.isclose</code>.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 03 quando:</strong> (1) diferenciar int, float, str, bool e None com exemplos; (2) explicar por que a tipagem é dinâmica e o que é um vínculo nome → objeto; (3) usar os sete operadores, incluindo <code>//</code> e <code>%</code>, e prever resultados com negativos; (4) converter <code>input()</code> corretamente; (5) explicar o caso 0.1 + 0.2. Na próxima aula: decisões — <code>if</code>, <code>elif</code>, <code>else</code> e lógica booleana.</div>`,

'py-3': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 19–28 de 300 · Nível: básico · Pré-requisito: Aulas 01 e 02. <strong>Nesta aula, você vai aprender</strong> a fazer programas tomarem decisões: <code>if</code>, <code>elif</code>, <code>else</code>, operadores lógicos e de comparação, aninhamento, o <code>match/case</code> moderno e formatação de saída com f-strings. Isso importa porque até agora seus programas executam sempre a mesma sequência; a partir de hoje eles respondem a dados diferentes — que é o que todo software real faz.</p>
<h2>Fluxo linear × fluxo com decisão</h2>
<p>Um programa sem decisões é uma receita fixa. Quando o programa precisa escolher — aprovar ou reprovar um aluno, aplicar desconto só acima de certo valor, validar um login — usamos estruturas condicionais. A forma geral em Python é:</p>
<pre>if condicao_1:
    # bloco executado se condicao_1 for verdadeira
elif condicao_2:
    # bloco executado se condicao_1 for falsa E condicao_2 verdadeira
else:
    # bloco executado se nenhuma condição anterior for verdadeira</pre>
<p>Três detalhes de sintaxe que causam 90% dos erros de iniciante: (1) dois-pontos <code>:</code> ao fim da linha da condição; (2) o bloco interno é marcado por <strong>indentação de 4 espaços</strong>; (3) condições usam <code>==</code> para comparar, nunca <code>=</code> (que é atribuição). Em Python, todo valor pode ser usado como condição: zero, <code>None</code>, texto vazio, listas vazias e <code>False</code> são “falsos”; todo o resto é “verdadeiro”.</p>
<pre>nota = float(input("Nota final (0 a 10): "))

if nota &gt;= 7:
    print("Aprovado")
elif nota &gt;= 5:
    print("Recuperação")
else:
    print("Reprovado")</pre>
<h2>A ordem dos if/elif importa</h2>
<p>O Python testa as condições <strong>de cima para baixo</strong> e executa apenas o primeiro bloco verdadeiro. Por isso a ordem das faixas precisa ser pensada. Se você escrever primeiro <code>if nota &gt;= 5</code> e depois <code>elif nota &gt;= 7</code>, a segunda condição nunca será alcançada: qualquer nota 7+ já entrou no primeiro teste. Regra prática: do caso mais restritivo para o mais amplo, e deixe o <code>else</code> para o último caso.</p>
<pre># ERRADO: o elif nunca roda
# if nota &gt;= 5: ...
# elif nota &gt;= 7: ...

# CERTO
if nota &gt;= 9:
    conceito = "A"
elif nota &gt;= 7:
    conceito = "B"
elif nota &gt;= 5:
    conceito = "C"
else:
    conceito = "D"</pre>
<h2>if aninhado ou elif? E o famoso “if separado”</h2>
<p>Dois <code>if</code> independentes são testados sempre, mesmo que o primeiro já tenha sido verdadeiro — útil quando você quer executar duas ações distintas. Já <code>if/elif</code> é mutuamente exclusivo. Aninhar <code>if</code> dentro de outro faz sentido quando a segunda condição só faz sentido se a primeira for verdadeira (ex.: só calcular desconto se o cliente tiver cupom válido). Quando o aninhamento passa de dois níveis, prefira combinar condições com <code>and</code> ou inverter logicamente — código plano é mais legível.</p>
<pre>idade = int(input("Idade: "))
tem_autorizacao = input("Tem autorização (s/n)? ") == "s"

if idade &gt;= 18 or (idade &gt;= 16 and tem_autorizacao):
    print("Entrada permitida")
else:
    print("Entrada proibida")

# Ternário: forma curta quando a escolha é uma expressão só
situacao = "maior de idade" if idade &gt;= 18 else "menor de idade"
print(situacao)</pre>
<h2>Comparações encadeadas e pegadinhas de lógica</h2>
<pre># Python permite comparação encadeada: use esta forma
if 0 &lt;= nota &lt;= 10:
    print("Nota válida")

# Armadilha clássica: comparar com and por extenso com variável no meio
x = 15
# if x &gt;= 0 and x &lt;= 10:  -> funciona, mas é mais ruidoso
# errado seria: if 0 &lt;= x &lt;= 10 ... (essa está certa); o erro comum é
# if x == 1 or 2:        -> SEMPRE verdadeiro, pois 2 é truthy!
# Correto: if x == 1 or x == 2:  ou  if x in (1, 2):</pre>
<p>Leis de De Morgan ajudam a negar condições compostas sem erro: <code>not (A and B)</code> equivale a <code>(not A) or (not B)</code>; <code>not (A or B)</code> equivale a <code>(not A) and (not B)</code>. Quando a condição ficar gigante, extraia para uma variável booleana com nome descritivo: <code>acesso_liberado = (idade &gt;= 18) and (conta_ativa) and (not bloqueado)</code> — o código passa a se explicar sozinho.</p>
<h2>match/case: seleção de casos múltiplos (Python 3.10+)</h2>
<p>Para comparar uma mesma variável contra vários valores exatos, o <code>match/case</code> é mais legível que uma escada de <code>elif</code>. O <code>case _</code> funciona como <code>else</code>. Nos exemplos usamos os três padrões mais úteis: valor literal, alternativas com <code>|</code> e captura de variável.</p>
<pre>fruta = input("Digite uma fruta: ").strip().lower()

match fruta:
    case "banana" | "maçã" | "uva":
        print("Fruta disponível na feira")
    case "morango":
        print("Fruta da estação")
    case _:
        print("Fruta desconhecida")</pre>
<h2>Saída formatada: f-strings de verdade</h2>
<p>Desde a Aula 02 você viu f-strings básicas. Agora vamos ao nível profissional: especificadores de formato permitem alinhar colunas, limitar casas decimais, mostrar percentuais e até imprimir a expressão junto do valor — excelente para depurar. O formato geral é <code>{valor:especificador}</code>.</p>
<pre>produto = "Notebook"
preco = 3499.9
qtd = 3
print(f"{produto} custa R$ {preco:,.2f}")          # Notebook custa R$ 3,499.90
print(f"Total: R$ {preco * qtd:.2f}")               # Total: R$ 10499.70
print(f"{produto:&lt;12}|")                            # "Notebook    |" (alinhado à esquerda)
print(f"{produto:&gt;12}|")                            # "    Notebook|" (à direita)
print(f"{produto:^12}|")                            # centralizado
print(f"{0.876:.1%}")                               # 87.6% (percentual)
print(f"{qtd=}")                                    # qtd=3 (debug de expressão)
print(f"{1234567:,}")                               # 1,234,567
# Casas decimais com vírgula (padrão brasileiro): setar locale ou trocar depois
print(f"{preco:,.2f}".replace(",", "X").replace(".", ",").replace("X", "."))</pre>
<h2>Laboratório da aula (Dias 24–25)</h2>
<ol>
<li><strong>Classificador de IMC:</strong> leia peso e altura, calcule IMC e classifique (abaixo do peso &lt; 18.5; normal &lt; 25; sobrepeso &lt; 30; obesidade &gt;= 30).</li>
<li><strong>Calculadora com menu:</strong> pergunte a operação (+, -, *, /) e dois números; use <code>if/elif/else</code> e trate divisão por zero sem usar <code>try</code> (teste o divisor antes).</li>
<li><strong>Login:</strong> compare usuário e senha digitados com valores fixos (<code>admin</code> / <code>python123</code>) e imprima mensagens diferentes para “usuário inexistente” e “senha incorreta”.</li>
<li><strong>Triângulo:</strong> leia três lados e diga se formam triângulo (cada lado &lt; soma dos outros dois) e, se sim, classifique em equilátero, isósceles ou escaleno.</li>
<li><strong>Caixa eletrônico:</strong> leia valor de saque e calcule a menor quantidade de notas de 100, 50, 20, 10 e 5 usando <code>//</code> e <code>%</code> sucessivos. Valide o valor mínimo.</li>
<li><strong>Desafio:</strong> reescreva o calculador de conceito (A/B/C/D) usando f-string e <code>elif</code>; depois escreva uma versão com <code>match/case</code>.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Esquecer os dois-pontos e a indentação do bloco (<code>SyntaxError</code> / <code>IndentationError</code>).</li>
<li>Usar <code>=</code> no lugar de <code>==</code>: em <code>if x = 5</code> há erro de sintaxe; em comparação de strings o erro é ainda mais sutil.</li>
<li>Escrever <code>if x == 1 or 2</code>: sempre verdadeiro (2 é truthy); use <code>x in (1, 2)</code>.</li>
<li>Ordem errada de faixas no <code>elif</code>, tornando branches inalcançáveis.</li>
<li>Comparar <code>input()</code> com número sem converter: <code>input()</code> devolve string; <code>"18" == 18</code> é False.</li>
<li>Esquecer <code>.strip()</code> ou <code>.lower()</code> ao comparar texto digitado pelo usuário.</li>
<li>Aninhar <code>if</code>s demais em vez de combinar condições.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 04 quando:</strong> (1) escrever <code>if/elif/else</code> com a ordem correta e prever qual bloco executa; (2) explicar truthiness e curto-circuito; (3) combinar condições com and/or/not sem cair em <code>x == 1 or 2</code>; (4) saber quando usar <code>match/case</code>; (5) formatar valores com <code>f"R$ {valor:,.2f}"</code>. Na próxima aula: repetição — <code>while</code>, <code>for</code> e <code>range</code>.</div>`,

'py-4': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 29–37 de 300 · Nível: básico · Pré-requisito: Aula 03. <strong>Nesta aula, você vai aprender</strong> a repetir instruções sem duplicar código: <code>while</code>, <code>for</code>, <code>range</code>, acumuladores, contadores, laços aninhados, <code>break</code>, <code>continue</code> e o <code>else</code> de laços. Isso importa porque quase todo algoritmo real — somar vendas, percorrer alunos, buscar um item, validar uma senha — é um laço com uma condição. Quem não domina laços não programa.</p>
<h2>Por que laços existem: a lei de DRY</h2>
<p>DRY significa <em>Don’t Repeat Yourself</em>. Imagine imprimir os números de 1 a 1000. Sem laço, seriam mil linhas — e corrigir um erro exigiria mil edições. Com <code>for</code>, são duas linhas. Além de economizar digitação, laços deixam o programa genérico: ele funciona para 10 ou para 10 milhões de itens mudando um único número.</p>
<h2>while: repita ENQUANTO a condição for verdadeira</h2>
<p>O <code>while</code> é um laço condicional: antes de cada repetição, o Python testa a condição; se verdadeira, executa o bloco; se falsa, encerra. Os dois erros clássicos são esquecer de <strong>atualizar a variável de controle</strong> (loop infinito) e nunca entrar no laço por causa de condição falsa no início. Todo laço precisa de três peças: inicialização, condição e atualização.</p>
<pre>contador = 1                # 1) inicialização
while contador &lt;= 5:        # 2) condição
    print(contador)
    contador += 1           # 3) atualização — sem isso, loop infinito!

# Contagem regressiva
n = 5
while n &gt; 0:
    print(n, end=" ")
    n -= 1
print("e... foguete!")

# While com input: sistema de senha com tentativas
senha = ""
tentativas = 0
while senha != "1234":
    senha = input("Digite a senha: ")
    tentativas += 1
    if senha != "1234":
        print(f"Errada! Tentativa {tentativas}")
print(f"Liberado após {tentativas} tentativa(s).")</pre>
<h2>for + range: repita PARA CADA item de uma sequência</h2>
<p>O <code>for</code> percorre uma sequência (string, lista, tupla, dicionário, arquivo…) item por item, sem precisar de contador manual. A função <code>range()</code> gera uma sequência de números sob demanda: <code>range(n)</code> vai de 0 até n-1; <code>range(a, b)</code> vai de a até b-1; <code>range(a, b, passo)</code> avança de passo em passo. O limite superior é <strong>sempre exclusivo</strong> — <code>range(1, 5)</code> produz 1, 2, 3, 4.</p>
<pre>for i in range(5):            # 0, 1, 2, 3, 4
    print(i, end=" ")
print()

for i in range(1, 11):        # 1 a 10
    print(f"{i:2d} x 7 = {i * 7:2d}")

for i in range(10, 0, -2):    # 10, 8, 6, 4, 2 (passo negativo)
    print(i, end=" ")
print()

for letra in "Python":        # o for percorre qualquer iterável
    print(letra, end="-")
print()

# enumerate: índice + valor de uma vez (prévia de listas, que vêm na Aula 06)
frutas = ["maçã", "banana", "uva"]
for indice, fruta in enumerate(frutas, start=1):
    print(f"{indice}. {fruta}")</pre>
<h2>Acumuladores e contadores: o coração dos laços</h2>
<p>Quase todo exercício de laço cai em um destes padrões: <strong>contador</strong> (quantos?), <strong>acumulador</strong> (quanto soma?), <strong>maior/menor</strong> (extremos), <strong>busca</strong> (existe?) e <strong>filtro</strong> (quantos/quais satisfazem?). Escrever esses padrões de memória libera seu cérebro para o problema.</p>
<pre># Soma e média de 5 notas digitadas
soma = 0.0
for rodada in range(1, 6):
    nota = float(input(f"Nota {rodada}: "))
    soma += nota
print(f"Média = {soma / 5:.2f}")

# Quantos são pares entre 1 e 20
pares = 0
for numero in range(1, 21):
    if numero % 2 == 0:
        pares += 1
print(f"Pares entre 1 e 20: {pares}")

# Maior valor lido (com sentinela 0 para encerrar)
maior = None
while True:
    valor = int(input("Valor (0 encerra): "))
    if valor == 0:
        break
    if maior is None or valor &gt; maior:
        maior = valor
print(f"Maior valor digitado: {maior}")</pre>
<h2>Laços aninhados: cada repetição dentro de outra</h2>
<p>Quando você precisa combiná-los — tabuada completa, linhas e colunas, pares de valores — aninha um laço dentro do outro. O laço interno roda inteiro para <strong>cada</strong> repetição do externo. Cuidado com o custo: se o externo roda n vezes e o interno roda n vezes, o corpo executa n² vezes. Para n = 100 é 10.000; para n = 1.000.000, um trilhão — inviável. Por isso, já aqui você começa a pensar em eficiência.</p>
<pre>for linha in range(1, 6):
    for coluna in range(1, 6):
        print(f"{linha * coluna:4d}", end="")
    print()   # quebra de linha ao fim de cada linha

# Padrão de estrelas (triângulo)
for i in range(1, 6):
    print("*" * i)
# *
# **
# ***
# ****
# *****</pre>
<h2>break, continue e o else de laço</h2>
<ul>
<li><code>break</code> — encerra o laço imediatamente (usado em buscas quando achou o que queria).</li>
<li><code>continue</code> — pula para a próxima repetição, ignorando o resto do corpo (útil para filtros).</li>
<li><code>else</code> do laço — executa somente se o laço terminou <strong>sem</strong> <code>break</code>. É perfeito para busca: “não encontrei” só roda se nada interrompeu o laço.</li>
</ul>
<pre># Busca de número primo com for/else
numero = 29
if numero &lt; 2:
    print("Não é primo")
else:
    for divisor in range(2, int(numero ** 0.5) + 1):
        if numero % divisor == 0:
            print(f"{numero} é divisível por {divisor}: não é primo")
            break
    else:
        print(f"{numero} é primo!")

# continue: imprimir apenas os ímpares de 1 a 10
for n in range(1, 11):
    if n % 2 == 0:
        continue
    print(n, end=" ")</pre>
<h2>Escolhendo entre while e for</h2>
<p>Use <code>for</code> quando souber de antemão quantas vezes vai repetir ou quando estiver percorrendo uma coleção (“para cada aluno… para cada letra…”). Use <code>while</code> quando a repetição depender de uma condição que só o tempo dirá (“enquanto o usuário não acertar a senha…”, “enquanto houver saldo…”). Evite <code>while True</code> quando um <code>while condição</code> legível resolve; quando usar, deixe o <code>break</code> logo visível e comentado.</p>
<h2>Laboratório da aula (Dias 33–34)</h2>
<ol>
<li>Imprima os números de 1 a 50; depois, apenas os pares; depois, a soma deles.</li>
<li>Tabuada completa de 1 a 10 (laços aninhados) formatada em colunas.</li>
<li>Leia 10 números e informe: maior, menor, soma, média e quantos são negativos.</li>
<li>Calcule o fatorial de um número inteiro não negativo (use laço, não <code>math.factorial</code>) e valide a entrada com <code>while</code>.</li>
<li>Verifique se um número é primo usando <code>for/else</code>.</li>
<li>Gere os 15 primeiros termos da sequência de Fibonacci.</li>
<li><strong>Jogo de adivinhação:</strong> <code>import random</code>; sorteie um número de 1 a 100 com <code>random.randint(1, 100)</code> e dê dicas “maior/menor” até acertar, contando tentativas.</li>
<li>Desenhe um quadrado 5×5 de asteriscos e depois um triângulo invertido.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li><strong>Loop infinito</strong>: esqueceu de atualizar a variável de controle do <code>while</code> (use Ctrl+C no terminal para interromper).</li>
<li><strong>Off-by-one</strong>: <code>range(1, 5)</code> não inclui o 5; para 1..5 use <code>range(1, 6)</code>.</li>
<li>Achar que <code>else</code> do laço roda sempre: ele só roda se não houve <code>break</code>.</li>
<li>Modificar a coleção que está sendo percorrida (erro sutil que veremos com listas).</li>
<li>Usar <code>i</code> fora do laço sem inicializar.</li>
<li>Aninhar sem necessidade: muitas tarefas cabem em um único loop com <code>if</code>.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 05 quando:</strong> (1) escrever <code>while</code> completo (inicialização, condição, atualização) e detectar loop infinito; (2) usar <code>range</code> nos três formatos; (3) implementar contador, acumulador, maior/menor e busca com <code>for/else</code>; (4) construir laços aninhados e estimar quantas vezes o corpo executa; (5) escolher entre <code>for</code> e <code>while</code>. Na próxima aula: strings — domine texto, fatiamento e formatação.</div>`,

'py-5': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 38–46 de 300 · Nível: básico · Pré-requisito: Aulas 01–04. <strong>Nesta aula, você vai aprender</strong> a tratar texto como profissional: criar strings, acessar caracteres, fatiar (slicing), usar os métodos essenciais, formatar com f-strings, normalizar e comparar texto, além de construir programas que analisam e transformam frases. Isso importa porque a maior parte dos dados do mundo real chega como texto — nomes, e-mails, arquivos CSV, HTML, JSON, logs — e quase todo bug de leitura/gravação vive nas bordas do texto.</p>
<h2>Strings são sequências imutáveis</h2>
<p>Uma string é uma sequência ordenada de caracteres. Como toda sequência, tem índice começando em 0, aceita índice negativo (conta do fim) e pode ser percorrida com <code>for</code>. A palavra-chave é <strong>imutável</strong>: depois de criada, uma string não muda. Métodos como <code>.upper()</code> não alteram a original — eles <strong>devolvem uma nova string</strong>. Isso é fonte infinita de bugs para iniciantes: <code>nome.upper()</code> sozinho não faz nada; é preciso <code>nome = nome.upper()</code>.</p>
<pre>nome = "Python"
print(len(nome))        # 6
print(nome[0], nome[1]) # P y
print(nome[-1])         # n  (último caractere)
print(nome[10])         # IndexError: string index out of range

# Imutabilidade: preste atenção!
print(nome.upper())     # PYTHON (novo valor, original intacta)
print(nome)             # Python
# nome[0] = "p"         # TypeError: 'str' object does not support item assignment</pre>
<h2>Fatiamento (slicing): o bisturi do texto</h2>
<p>A sintaxe é <code>texto[inicio:fim:passo]</code>, onde <code>fim</code> é exclusivo e qualquer parte pode ser omitida. Truques que você usará para sempre: <code>texto[::-1]</code> inverte a string; <code>texto[:5]</code> pega os 5 primeiros; <code>texto[-4:]</code> pega os 4 últimos; <code>texto[::2]</code> pega um caractere sim, outro não.</p>
<pre>s = "Millionário Academy"
print(s[0:7])       # Million
print(s[:7])        # Million  (início implícito = 0)
print(s[-7:])       # Academy  (fim implícito = len)
print(s[::-1])      # ymedacA oiránoilliM
print(s[::2])       # MloioAaei  (um a cada dois)
print(s[7:12])      # ário  (atenção: índice 7 é o 8º caractere; o á conta como 1)
print("Python"[:3] + "Python"[3:])   # Python — fatiar e juntar com +</pre>
<h2>Métodos essenciais de string</h2>
<ul>
<li><strong>Limpeza:</strong> <code>strip()</code> remove espaços/newlines das pontas; <code>lstrip()</code> e <code>rstrip()</code> removem só de um lado. Use <code>strip()</code> em todo <code>input()</code>.</li>
<li><strong>Caixa:</strong> <code>lower()</code>, <code>upper()</code>, <code>title()</code>, <code>capitalize()</code>, <code>casefold()</code> (agressivo para comparar).</li>
<li><strong>Busca:</strong> <code>in</code> (sempre prefira), <code>find()</code> devolve índice ou -1, <code>index()</code> devolve índice ou erro, <code>count()</code> conta ocorrências, <code>startswith()</code>, <code>endswith()</code>.</li>
<li><strong>Divisão e junção:</strong> <code>split()</code> sem argumento quebra em qualquer espaço; <code>split(",")</code> quebra por vírgula; <code>"-".join(lista)</code> junta tudo com o separador.</li>
<li><strong>Substituição:</strong> <code>replace(antigo, novo)</code>, opcionalmente com contagem máxima.</li>
<li><strong>Testes:</strong> <code>isdigit()</code>, <code>isalpha()</code>, <code>isalnum()</code>, <code>isspace()</code> — ótimos para validar entradas.</li>
</ul>
<pre>entrada = "   Rafael Silva   "
limpo = entrada.strip()
print(limpo)                          # Rafael Silva
print(limpo.lower(), limpo.upper())   # rafael silva  RAFAEL SILVA
print(limpo.startswith("Raf"), limpo.endswith("va"))   # True True
print("silva" in limpo.lower())       # True
print(limpo.replace("Silva", "S."))   # Rafael S.
print("banana".count("a"))            # 3
print("A,B,C".split(","))             # ['A', 'B', 'C']
print("  vários   espaços  ".split()) # ['vários', 'espaços']

# Normalizar e encadear métodos (cada um devolve nova string)
email = "  USUARIO@Exemplo.COM  ".strip().lower()
print(email)                          # usuario@exemplo.com

# Validação simples
cep = input("CEP (8 dígitos): ").strip()
if cep.isdigit() and len(cep) == 8:
    cep_formatado = cep[:5] + "-" + cep[5:]
    print("CEP válido:", cep_formatado)
else:
    print("CEP inválido")</pre>
<h2>f-strings a fundo (e uma menção a raw strings)</h2>
<p>Você já formatou valores; agora veja o que mais as f-strings fazem: aceitam qualquer expressão dentro das chaves, chamadas de função e até conversões como <code>!r</code> (repr) e <code>!s</code>. Para textos com barras invertidas (caminhos no Windows, regex), use raw string: <code>r"C:\\pasta\\arquivo"</code> mantém as barras literais sem escapes. E cuidado com chaves literais: para imprimir <code>{</code> use <code>{{</code>.</p>
<pre>nome = "Rafael"
idade = 30
print(f"{nome} tem {idade} anos e, em 5 anos, terá {idade + 5}.")
print(f"{nome!r} | {nome!s}")
print(f"{'centro':^20}|")            # "       centro       |"
print(f"{42:05d}")                   # 00042
print(f"{255:x} {255:b} {255:o}")    # ff 11111111 377
print(f"{{chave literal}}")          # {chave literal}
caminho = r"C:\\Users\\Rafael\\documentos"   # raw string: \\ não vira escape
print(caminho)</pre>
<h2>Percorrendo e construindo texto caractere por caractere</h2>
<p>Muitos exercícios clássicos pedem varredura de string: contar vogais, verificar palíndromo, censurar palavras. O padrão é inicializar um acumulador e percorrer com <code>for</code>. Para <strong>construir</strong> uma string nova dentro do laço, evite <code>resultado += ...</code> repetido: cada <code>+</code> cria uma string nova (O(n²) em textos grandes). Junte pedaços em uma lista e use <code>"".join(lista)</code> no final.</p>
<pre>frase = "Aprender Python abre portas"
vogais = "aeiouáéíóúâêôãõ"
contagem = 0
for letra in frase.lower():
    if letra in vogais:
        contagem += 1
print(f"Vogais: {contagem}")

# Palíndromo ignorando espaços, caixa e acentos simples
def eh_palindromo(texto):
    limpo = texto.lower().replace(" ", "").replace("-", "")
    return limpo == limpo[::-1]

print(eh_palindromo("Arara"))              # True
print(eh_palindromo("A base do teto desaba"))  # True

# Censura: substitui palavras proibidas mantendo o tamanho
palavras = ["senha", "cartao", "cpf"]
texto = "Nunca compartilhe sua Senha ou Cartao"
saida = texto
for p in palavras:
    while p in saida.lower():
        i = saida.lower().find(p)
        saida = saida[:i] + "*" * len(p) + saida[i + len(p):]
print(saida)

# Construção eficiente: lista + join
partes = []
for letra in "palavra":
    partes.append(letra.upper())
print("-".join(partes))     # P-A-L-A-V-R-A</pre>
<h2>Comparação, ordenação e acentos</h2>
<p>Strings são comparadas na ordem Unicode (parecida com a ordem alfabética para letras latinas sem acento), e a comparação diferencia maiúsculas de minúsculas. Por isso, antes de comparar texto digitado por pessoas, normalize: <code>.strip().lower()</code>. Para remover acentos (gerar slugs, comparar nomes), use <code>unicodedata.normalize("NFD", texto)</code> e filtre os caracteres de categoria “Mn”.</p>
<pre>import unicodedata

def sem_acento(texto):
    normalizado = unicodedata.normalize("NFD", texto)
    return "".join(c for c in normalizado if unicodedata.category(c) != "Mn")

def slug(texto):
    s = sem_acento(texto).lower().strip()
    return "-".join(s.split())

print(sem_acento("Programação em Ação"))   # Programacao em Acao
print(slug("  Curso de Python: Aula 05! "))  # curso-de-python:-aula-05!

print(sorted(["banana", "Árvore", "uva", "Casa"]))  # maiúsculas antes de minúsculas
print(sorted(["banana", "Árvore", "uva", "Casa"], key=lambda w: sem_acento(w).lower()))</pre>
<h2>Laboratório da aula (Dias 42–43)</h2>
<ol>
<li>Leia um nome completo e exiba: primeira letra, última letra, quantidade de caracteres sem espaços e o nome invertido.</li>
<li>Leia uma frase e conte vogais, consoantes e palavras.</li>
<li>Verifique se uma palavra é palíndromo (versão simples e versão com frase, ignorando espaços e caixa).</li>
<li>Leia uma palavra e exiba o padrão: para <code>PYTHON</code>, imprima P, PY, PYT, PYTH, PYTHO, PYTHON.</li>
<li>Gere as iniciais de um nome completo em maiúsculas (ex.: “Rafael Silva Costa” → RSC).</li>
<li>Crie um slug de título: sem acentos, minúsculo, palavras separadas por hífen.</li>
<li>Formate uma tabela alinhada com 3 produtos e preços em <code>R$ 0.000,00</code>.</li>
<li><strong>Desafio:</strong> valide se uma senha tem pelo menos 8 caracteres, uma maiúscula, uma minúscula e um dígito, usando apenas <code>any()</code> e métodos de string.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Achar que <code>.upper()</code> modifica a string original (não modifica — reatribua).</li>
<li><code>IndexError</code> ao acessar posição inexistente; verifique <code>len()</code> ou use fatiamento.</li>
<li><code>TypeError: can only concatenate str to str</code> ao somar número com string: use f-string ou <code>str()</code>.</li>
<li>Esquecer <code>.strip()</code> em <code>input()</code> e comparar <code>"sim "</code> com <code>"sim"</code>.</li>
<li>Usar <code>split(" ")</code> (espaço fixo) e gerar itens vazios em textos com vários espaços: sem argumento, <code>split()</code> cuida disso.</li>
<li>Juntar com <code>+=</code> dentro de loop enorme: use lista + <code>join</code>.</li>
<li>Comparar acentos com <code>lower()</code> apenas: “Á” vira “á” (não “a”) — normalize com <code>unicodedata</code>.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 06 quando:</strong> (1) explicar imutabilidade e reatribuição; (2) fatiar com início, fim e passo, incluindo reversão; (3) usar <code>strip/split/join/replace/in</code> de memória; (4) formatar tabelas e valores monetários com f-string; (5) detectar palíndromos e contar caracteres percorrendo a string; (6) gerar slugs sem acentos. Na próxima aula: listas, tuplas, dicionários e conjuntos.</div>`,

'py-6': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 47–56 de 300 · Nível: básico · Pré-requisito: Aulas 01–05. <strong>Nesta aula, você vai aprender</strong> as quatro coleções embutidas do Python: <strong>listas</strong> (ordenadas e mutáveis), <strong>tuplas</strong> (imutáveis), <strong>dicionários</strong> (pares chave→valor) e <strong>conjuntos</strong> (únicos, sem ordem). Você vai ver quando usar cada uma, os métodos que importam, como evitar erros de referência compartilhada e a escrever algoritmos clássicos de contagem e agrupamento. Isso importa porque 90% dos programas reais manipulam coleções de dados — e escolher a coleção certa é metade da solução.</p>
<h2>Listas: sequências mutáveis</h2>
<p>Lista é uma sequência ordenada que pode crescer, encolher e mudar de conteúdo. Escreve-se entre colchetes: <code>[1, 2, 3]</code>. Aceita qualquer tipo, inclusive listas de listas (matrizes). Acesso por índice, fatiamento e <code>len()</code> funcionam como em strings, mas agora <strong>podemos modificar</strong> elementos, adicionar e remover.</p>
<pre>notas = [7.5, 8.0, 6.5, 9.0]
print(len(notas), notas[0], notas[-1])    # 4 7.5 9.0
notas[1] = 8.5                            # substitui o segundo elemento
print(notas)                              # [7.5, 8.5, 6.5, 9.0]
print(sum(notas) / len(notas))            # média: 7.875
print(max(notas), min(notas))             # 9.0 6.5
print(7.5 in notas, 10 in notas)          # True False

# Fatiamento devolve uma NOVA lista
primeiros = notas[:2]
print(primeiros)                          # [7.5, 8.5]</pre>
<p><strong>Adicionar, remover e ordenar:</strong> <code>append(x)</code> adiciona um item ao fim; <code>extend(outra_lista)</code> adiciona vários; <code>insert(i, x)</code> insere na posição i; <code>remove(valor)</code> apaga a primeira ocorrência (erro se não existir); <code>pop()</code> remove e devolve o último (ou <code>pop(i)</code>); <code>del lista[i]</code> apaga pelo índice; <code>clear()</code> esvazia. <code>sort()</code> ordena <strong>no lugar</strong> e devolve <code>None</code>; <code>sorted(lista)</code> devolve uma cópia ordenada. <code>reverse()</code> inverte no lugar; <code>lista[::-1]</code> devolve cópia invertida.</p>
<pre>tarefas = []
tarefas.append("estudar")            # ['estudar']
tarefas.append("praticar")           # ['estudar', 'praticar']
tarefas.insert(0, "revisar")         # ['revisar', 'estudar', 'praticar']
tarefas.extend(["dormir", "repetir"])# adiciona vários
ultima = tarefas.pop()               # 'repetir' sai da lista
tarefas.remove("dormir")             # remove pelo valor
print(tarefas)                       # ['revisar', 'estudar', 'praticar']
del tarefas[0]
print(tarefas)                       # ['estudar', 'praticar']

numeros = [30, 5, 100, 17]
numeros.sort()                       # no lugar: [5, 17, 30, 100]
print(numeros)
numeros.sort(reverse=True)           # [100, 30, 17, 5]
ordenados = sorted([3, 1, 2])        # devolve nova lista
print(ordenados, numeros)

frutas = ["banana", "maçã", "uva", "abacaxi"]
print(sorted(frutas, key=len))       # por tamanho: ['uva', 'maçã', 'banana', 'abacaxi']
print(sorted(frutas, key=lambda f: f[-1]))  # por última letra</pre>
<h2>O erro mais famoso de listas: referência compartilhada</h2>
<p>Atribuir <code>b = a</code> não cria uma cópia da lista: cria <strong>outro nome para a mesma lista</strong>. Mudar uma “muda” as duas. Para copiar de verdade use <code>a.copy()</code>, <code>a[:]</code> ou <code>list(a)</code>. Esse cuidado com mutabilidade é um conceito que vai atravessar todo o curso (na Aula 09 você verá o mesmo com objetos).</p>
<pre>a = [1, 2, 3]
b = a                  # mesmo objeto (alias)
b.append(4)
print(a)               # [1, 2, 3, 4]  — surpresa!

c = a.copy()           # cópia rasa (independente para lista simples)
c.append(99)
print(a, c)            # [1, 2, 3, 4] [1, 2, 3, 4, 99]
print(a is b, a is c)  # True False</pre>
<h2>List comprehensions e matrizes</h2>
<p>List comprehension é a forma idiomática de construir listas em uma linha: <code>[expressao for item in iteravel if condicao]</code>. Você vai ver a versão completa na Aula 14; por enquanto domine a leitura. Listas de listas representam tabelas e matrizes — acesse com <code>matriz[linha][coluna]</code>.</p>
<pre>quadrados = [n ** 2 for n in range(1, 6)]        # [1, 4, 9, 16, 25]
pares = [n for n in range(10) if n % 2 == 0]     # [0, 2, 4, 6, 8]
nomes = ["ana", "bruno", "carla"]
maisculos = [n.upper() for n in nomes]           # ['ANA', 'BRUNO', 'CARLA']

matriz = [[1, 2, 3], [4, 5, 6]]
print(matriz[1][2])                               # 6
soma_total = sum(sum(linha) for linha in matriz)  # 21
transposta = [[linha[c] for linha in matriz] for c in range(3)]
print(transposta)                                 # [[1, 4], [2, 5], [3, 6]]</pre>
<h2>Tuplas: sequências imutáveis</h2>
<p>Tupla é como uma lista que não pode ser alterada: parênteses (ou só vírgulas). Serve para representar registros fixos (coordenada x, y; data; retorno de função múltiplo) e — por ser imutável — pode ser usada como chave de dicionário. O grande recurso é o <strong>desempacotamento</strong>: <code>a, b = b, a</code> troca valores sem variável temporária, e <code>*resto</code> captura o excedente.</p>
<pre>ponto = (10, 20)
print(ponto[0], ponto[1])       # 10 20
# ponto[0] = 5                  # TypeError: tupla é imutável
x, y = ponto                     # desempacotar
print(f"x={x}, y={y}")          # x=10, y=20

a, b = 1, 2
a, b = b, a                      # troca clássica com tupla
print(a, b)                      # 2 1

primeiro, *meio, ultimo = [10, 20, 30, 40, 50]
print(primeiro, meio, ultimo)    # 10 [20, 30, 40] 50

# Tupla de 1 elemento exige vírgula!
t = (5)      # isto é só o inteiro 5
t = (5,)     # isto é tupla com um elemento
print(type(t))                   # &lt;class 'tuple'&gt;

# Tupla como chave de dicionário (lista não pode)
distancias = {("A", "B"): 12, ("A", "C"): 30}
print(distancias[("A", "B")])    # 12</pre>
<h2>Dicionários: pares chave → valor</h2>
<p>Dicionário associa cada <strong>chave única e imutável</strong> a um valor qualquer. É a estrutura para “consultar pelo nome”: nota por aluno, estoque por produto, contagem de palavras. Acesso direto com <code>d[chave]</code> gera <code>KeyError</code> se a chave não existir; <code>d.get(chave, padrao)</code> devolve o padrão (ou <code>None</code>) sem erro. Percorre-se com <code>.keys()</code>, <code>.values()</code> e <code>.items()</code> (pares). Desde o Python 3.7 a ordem de inserção é preservada.</p>
<pre>notas = {"Ana": 9.0, "Bruno": 7.5, "Carla": 8.2}
print(notas["Ana"])                 # 9.0
# print(notas["Davi"])              # KeyError
print(notas.get("Davi", 0))         # 0
print("Bruno" in notas)             # True (testa chave, não valor)

notas["Davi"] = 6.8                  # cria
notas["Bruno"] = 8.0                 # atualiza
del notas["Carla"]                   # remove
print(notas.pop("Davi", None))       # 6.8 — remove e devolve

for nome, nota in notas.items():
    print(f"{nome}: {nota}")

# Contagem de frequência: o padrão de dicionário mais usado do mundo
texto = "the quick brown fox jumps over the lazy dog the fox"
frequencia = {}
for palavra in texto.split():
    frequencia[palavra] = frequencia.get(palavra, 0) + 1
print(frequencia["the"], frequencia["fox"])     # 3 2

# Agrupar valores em listas
por_primeira_letra = {}
for palavra in texto.split():
    letra = palavra[0]
    por_primeira_letra.setdefault(letra, []).append(palavra)
print(por_primeira_letra["t"])      # ['the', 'the']

# Ordenar dicionário por valor (devolve lista de tuplas)
ranking = sorted(frequencia.items(), key=lambda par: par[1], reverse=True)
print(ranking[:3])                  # [('the', 3), ('fox', 2), ('quick', 1)]</pre>
<h2>Conjuntos (set): unicidade e operações matemáticas</h2>
<p>Conjunto é uma coleção <strong>sem ordem e sem duplicatas</strong>. Insere-se com <code>add()</code>, remove-se com <code>remove()</code> (erro se ausente) ou <code>discard()</code> (silencioso). Suporta união <code>|</code>, interseção <code>&amp;</code>, diferença <code>-</code> e diferença simétrica <code>^</code>, além de <code>&lt;=</code> (subconjunto). É a ferramenta certa para remover duplicatas e para checar pertencimento rápido. Atenção: <code>{}</code> cria um dicionário vazio; conjunto vazio é <code>set()</code>.</p>
<pre>tags_a = {"python", "backend", "dados"}
tags_b = {"dados", "ia", "python"}
print(tags_a | tags_b)     # união
print(tags_a &amp; tags_b)     # interseção: {'python', 'dados'}
print(tags_a - tags_b)     # só em A: {'backend'}
print(tags_a ^ tags_b)     # em um ou outro, não nos dois

vazio = set()
vazio.add("x")
vazio.discard("y")         # sem erro
print("x" in vazio)        # True (busca O(1) média!)

# Remover duplicatas mantendo a ordem original
itens = ["caneta", "lápis", "caneta", "borracha", "lápis"]
unicos = list(dict.fromkeys(itens))
print(unicos)              # ['caneta', 'lápis', 'borracha']

# Comparar dois textos: palavras em comum e exclusivas
p1 = set("o rato roeu a roupa".split())
p2 = set("a roupa do rei de roma".split())
print(sorted(p1 &amp; p2))      # ['a', 'roupa']</pre>
<h2>Escolhendo a coleção certa</h2>
<ul>
<li><strong>Lista</strong> — ordem importa, pode ter repetidos, precisa mudar com frequência, acesso por posição.</li>
<li><strong>Tupla</strong> — registro fixo, imutável, desempacotamento, chave de dicionário.</li>
<li><strong>Dicionário</strong> — consulta rápida por chave, associação nome→valor, contagem/agrupamento.</li>
<li><strong>Conjunto</strong> — eliminar duplicatas, testar pertencimento, operações de conjunto (união/interseção).</li>
</ul>
<p>Regra de bolso para desempenho: testar se um item está em uma <strong>lista</strong> custa O(n) (varre tudo); em <strong>conjunto</strong> ou <strong>dicionário</strong> custa O(1) médio (tabela hash). Em loops grandes, trocar uma lista por set pode ser a diferença entre segundos e minutos — você vai formalizar isso na Aula 17.</p>
<h2>Laboratório da aula (Dias 51–52)</h2>
<ol>
<li>Leia 8 números, guarde em lista, mostre: lista original, ordenada crescente, decrescente, soma, média, maior e menor.</li>
<li>Peça palavras até o usuário digitar “fim” e mostre quantas palavras únicas existem (use set) e a lista sem duplicatas mantendo a ordem.</li>
<li>Conte a frequência de cada caractere de uma frase (ignorando espaços) com dicionário e mostre as 3 mais comuns.</li>
<li>Agenda de contatos: dicionário nome → telefone com menu em loop (adicionar, buscar com <code>get</code>, remover, listar, sair).</li>
<li>Matriz 3×3 lida do usuário: exiba a matriz, a diagonal principal e a soma de todos os elementos.</li>
<li>Dadas duas listas de alunos (turma A e turma B), use <code>set</code> para mostrar: os que estão nas duas turmas, só em A, só em B e todos sem repetição.</li>
<li>Estoque com dicionário produto → quantidade: funções manuais de entrada e saída, atualização e alerta quando quantidade &lt; 5.</li>
<li><strong>Desafio:</strong> dado um texto, encontre a palavra mais longa sem usar <code>max(..., key=len)</code> (faça o loop manualmente) e depois reescreva com <code>max</code>.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li><code>IndexError</code> ao acessar lista fora do intervalo; verifique <code>len()</code> ou percorra com <code>for item in lista</code>.</li>
<li><code>b = a</code> em listas (alias): use <code>.copy()</code> para copiar.</li>
<li><code>KeyError</code> em dicionário: use <code>.get(chave, padrao)</code> quando a chave pode não existir.</li>
<li>Criar conjunto vazio com <code>{}</code>: isso cria dicionário; use <code>set()</code>.</li>
<li>Modificar uma lista enquanto a percorre (ex.: <code>remove</code> dentro do <code>for</code>) — percorra uma cópia ou construa uma nova lista.</li>
<li>Usar <code>sort()</code> esperando retorno: <code>x = lista.sort()</code> guarda <code>None</code>; use <code>sorted(lista)</code>.</li>
<li>Tupla de um elemento sem vírgula: <code>(5)</code> é int; <code>(5,)</code> é tupla.</li>
<li>Esquecer que listas dentro de listas também são mutáveis (cópia rasa compartilha as internas).</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 07 quando:</strong> (1) criar, acessar, fatiar e modificar listas com os métodos essenciais; (2) explicar o problema do alias e copiar corretamente; (3) usar compreensão de lista simples e matrizes; (4) desempacotar tuplas e usá-las como chave; (5) contar/agrupar com dicionário usando <code>get</code> e <code>setdefault</code>; (6) fazer união/interseção/diferença com conjuntos e justificar quando cada coleção é a melhor escolha. Na próxima aula: funções, escopo, módulos e biblioteca padrão.</div>`,

'py-7': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 57–65 de 300 · Nível: básico · Pré-requisito: Aulas 01–06. <strong>Nesta aula, você vai aprender</strong> a criar funções (parâmetros, retorno, argumentos padrão, nomeados, <code>*args</code> e <code>**kwargs</code>), entender escopo e o ciclo LEGB, organizar o código em módulos, usar a biblioteca padrão (math, random, statistics, datetime) e a estrutura de um programa profissional com <code>if __name__ == "__main__"</code>. Isso importa porque funções são a primeira ferramenta real de abstração: é aqui que você deixa de escrever scripts e começa a projetar software.</p>
<h2>Por que funções existem</h2>
<p>Sem funções, cada cálculo repetido vira copiar e colar — e quando a regra muda, você edita em dez lugares e esquece um. Função encapsula um comportamento com nome, recebe dados (parâmetros), devolve um resultado (retorno) e pode ser testada isoladamente. Isso é DRY em ação. A regra de ouro: <strong>uma função deve fazer uma coisa só</strong>, ter um nome que diga o que faz (verbo no infinitivo: <code>calcular_media</code>, <code>validar_email</code>, <code>formatar_cep</code>) e caber na cabeça de quem lê. Se você precisa de “e” para descrever o nome, provavelmente são duas funções.</p>
<pre>def saudar(nome):
    """Devolve uma saudação personalizada."""   # docstring: a documentação da função
    return f"Olá, {nome}!"

def calcular_media(notas):
    """Recebe uma lista de notas e devolve a média aritmética."""
    if not notas:
        return 0.0
    return sum(notas) / len(notas)

mensagem = saudar("Rafael")
print(mensagem)                       # Olá, Rafael!
print(calcular_media([7, 8, 9]))    # 8.0
print(calcular_media([]))             # 0.0</pre>
<p><strong>return × print:</strong> a função que só imprime é um beco sem saída — o resultado se perde na tela e não pode ser reutilizado, testado ou somado. Prefira funções que <strong>devolvem</strong> valor e deixe o <code>print</code> para a camada de interface (a parte do programa que conversa com o usuário). Se a função não tem <code>return</code>, ela devolve <code>None</code> silenciosamente.</p>
<h2>Parâmetros e argumentos: todos os tipos que você vai encontrar</h2>
<ul>
<li><strong>Posicionais:</strong> <code>def somar(a, b)</code> → <code>somar(2, 3)</code>: a ordem importa.</li>
<li><strong>Com valor padrão:</strong> <code>def potencia(base, expoente=2)</code> → pode chamar <code>potencia(5)</code> ou <code>potencia(5, 3)</code>.</li>
<li><strong>Nomeados (keyword):</strong> <code>potencia(expoente=3, base=2)</code> — mais legível, imune a ordem.</li>
<li><strong>Quantidade variável:</strong> <code>*args</code> acumula posicionais numa tupla; <code>**kwargs</code> acumula nomeados num dicionário.</li>
</ul>
<pre>def potencia(base, expoente=2):
    return base ** expoente

print(potencia(5))                 # 25
print(potencia(5, 3))              # 125
print(potencia(expoente=3, base=5))  # 125

def somar_tudo(*numeros):
    return sum(numeros)

print(somar_tudo())                # 0
print(somar_tudo(1, 2, 3, 4))    # 10

def criar_perfil(**dados):
    """Ex.: criar_perfil(nome='Ana', idade=30)"""
    return ", ".join(f"{chave}={valor}" for chave, valor in dados.items())

print(criar_perfil(nome="Ana", idade=30, cidade="SP"))

# Misturando: posicionais, *args e nomeados obrigatórios (keyword-only)
def relatorio(titulo, *itens, rodape="Fim"):
    print(titulo)
    for item in itens:
        print(" -", item)
    print(rodape)

relatorio("Compras", "arroz", "feijão", rodape="Total: 2 itens")</pre>
<p><strong>Cuidado clássico com argumentos padrão mutáveis:</strong> nunca escreva <code>def adicionar(item, lista=[])</code>. O valor padrão é criado <strong>uma única vez</strong> e compartilhado entre todas as chamadas — itens “fantasmas” de chamadas anteriores aparecem. O padrão correto é usar <code>None</code> como sentinela.</p>
<pre># ERRADO
def adicionar_errado(item, lista=[]):
    lista.append(item)
    return lista

print(adicionar_errado("a"))   # ['a']
print(adicionar_errado("b"))   # ['a', 'b']  — a lista foi compartilhada!

# CERTO
def adicionar(item, lista=None):
    if lista is None:
        lista = []
    lista.append(item)
    return lista

print(adicionar("a"))          # ['a']
print(adicionar("b"))          # ['b']</pre>
<h2>Retorno múltiplo, early return e funções puras</h2>
<p>Em Python, <code>return a, b</code> devolve uma <strong>tupla</strong> e o chamador desempacota: <code>minimo, maximo = extremos(lista)</code>. Use <em>early return</em> para achatar condicionais: valide os casos de erro no topo e retorne cedo, deixando o “caminho feliz” no fim, sem aninhamento profundo. E prefira <strong>funções puras</strong> (mesmas entradas → mesma saída, sem alterar nada externo): são fáceis de testar e raciocinar. Efeitos colaterais (gravar arquivo, imprimir, alterar lista recebida) devem ficar isolados em funções específicas.</p>
<pre>def dividir(a, b):
    """Retorna (resultado, erro) — sem exceção, sem print."""
    if b == 0:                       # early return
        return None, "não é possível dividir por zero"
    return a / b, None

resultado, erro = dividir(10, 2)
print(resultado, erro)               # 5.0 None
resultado, erro = dividir(10, 0)
print(resultado, erro)               # None não é possível dividir por zero

def extremos(numeros):
    if not numeros:
        return None, None
    return min(numeros), max(numeros)

menor, maior = extremos([4, 9, 1, 7])
print(menor, maior)                  # 1 9</pre>
<h2>Escopo: onde cada nome vive (regra LEGB)</h2>
<p>Quando o Python encontra um nome (variável, função), ele procura nesta ordem: <strong>L</strong>ocal (dentro da função atual) → <strong>E</strong>nclosing (função externa, em funções aninhadas) → <strong>G</strong>lobal (módulo) → <strong>B</strong>uilt-in (nomes embutidos como <code>len</code>, <code>print</code>). Variáveis criadas dentro de uma função são locais e somem quando ela termina. Para <em>ler</em> uma variável global não é preciso nada; para <em>reatribuir</em>, seria necessário <code>global</code> — e você quase nunca deve fazer isso: passe os valores como parâmetros e devolva resultados. Evite nomear variáveis com nomes embutidos (<code>list = [1, 2]</code>, <code>sum = 0</code>, <code>str = "oi"</code>): isso “esconde” as funções originais e gera bugs confusos.</p>
<pre>contador_global = 0

def funcao_ruim():
    global contador_global        # funciona, mas acopla a função ao módulo
    contador_global += 1

def melhor_abordagem(contador):
    return contador + 1           # entra valor, sai resultado

# Exemplo de LEGB com função aninhada
def externa():
    mensagem = "escopo enclosing"
    def interna():
        print(mensagem)           # encontra em E (enclosing)
    interna()
externa()</pre>
<h2>Módulos: organizando o código em arquivos</h2>
<p>Todo arquivo <code>.py</code> é um módulo. Para usar o que outro módulo define, use <code>import</code>. Existem três formas principais: <code>import math</code> (acesso via <code>math.sqrt</code>), <code>import math as m</code> (alias) e <code>from math import sqrt, pi</code> (importa nomes diretamente). Evite <code>from modulo import *</code>: polui o namespace e esconde de onde cada nome veio. Quando você importa um módulo, o Python executa o arquivo uma vez — por isso guardamos código executável dentro de <code>if __name__ == "__main__":</code>, que só roda quando o arquivo é executado diretamente, e não quando é importado.</p>
<pre># arquivo: matematica.py
PI_APROXIMADO = 3.14159

def area_circulo(raio):
    """Área = π r²."""
    return PI_APROXIMADO * raio ** 2

def eh_primo(n):
    if n &lt; 2:
        return False
    for divisor in range(2, int(n ** 0.5) + 1):
        if n % divisor == 0:
            return False
    return True

if __name__ == "__main__":
    # só executa com: python matematica.py
    print(area_circulo(2))
    print(eh_primo(29))</pre>
<pre># arquivo: app.py (no mesmo diretório)
import matematica
from matematica import area_circulo as area

print(matematica.eh_primo(31))   # True
print(area(3))                    # 28.27431
# ao importar matematica, nada foi impresso: o código ficou sob o main guard</pre>
<h2>Um passeio pela biblioteca padrão</h2>
<pre>import math
print(math.sqrt(144), math.ceil(2.1), math.floor(2.9), math.factorial(5))
print(round(math.pi, 4), math.isclose(0.1 + 0.2, 0.3))   # 3.1416 True
print(math.gcd(24, 36), math.log10(1000))                 # 12 3.0

import random
random.seed(42)                         # reprodutibilidade (mesmos resultados)
print(random.randint(1, 6))             # dado honesto
print(random.choice(["pedra", "papel", "tesoura"]))
print(random.sample(range(1, 61), 6))   # 6 números distintos da mega-sena
random.shuffle([1, 2, 3, 4, 5])         # embaralha no lugar

import statistics
dados = [7, 8, 6, 10, 9]
print(statistics.mean(dados))           # 8
print(statistics.median([1, 2, 100]))  # 2 (mediana resiste a outliers)
print(statistics.mode([1, 2, 2, 3]))   # 2

from datetime import date, datetime, timedelta
hoje = date.today()
print(hoje, hoje.year, hoje.month, hoje.day)
nasceu = date(2000, 5, 15)
print("Idade aproximada:", (hoje - nasceu).days // 365)
daqui_10_dias = hoje + timedelta(days=10)
print(daqui_10_dias.strftime("%d/%m/%Y"))   # formatado em pt-BR
print(datetime.now().strftime("%H:%M"))</pre>
<p>Esses módulos <strong>já vêm com o Python</strong> — não precisa instalar nada. A biblioteca padrão é imensa: <code>json</code>, <code>csv</code>, <code>re</code>, <code>pathlib</code>, <code>collections</code>, <code>itertools</code>, <code>functools</code>, <code>sqlite3</code>, <code>http</code>, <code>unittest</code>, <code>logging</code> e dezenas de outros. Saber que existem e consultar a documentação é uma das habilidades mais valiosas de um programador Python.</p>
<h2>Laboratório da aula (Dias 61–62)</h2>
<ol>
<li>Crie <code>validacoes.py</code> com <code>eh_primo(n)</code>, <code>eh_par(n)</code>, <code>inverter_texto(t)</code> e <code>contar_vogais(t)</code>. Teste cada uma com pelo menos 5 casos, incluindo negativos, zero e texto vazio.</li>
<li>Crie <code>estatisticas.py</code> com <code>media(*notas)</code>, <code>mediana(*notas)</code> e <code>amplitude(*notas)</code> usando <code>*args</code> e retorno múltiplo; compare com o módulo <code>statistics</code>.</li>
<li>No <code>app.py</code>, importe os dois módulos e crie um menu numérico em laço que chama as funções.</li>
<li>Escreva <code>gerar_senha(tamanho=12, simbolos=True)</code> usando <code>random</code> e <code>string</code> (módulo da biblioteca padrão).</li>
<li>Use <code>datetime</code> para mostrar a data atual em formato brasileiro, o dia da semana e quantos dias faltam para o Natal.</li>
<li>Escreva <code>calcular_idade(data_nascimento)</code> que recebe <code>date</code> e devolve anos completos.</li>
<li><strong>Desafio:</strong> escreva <code>aplicar(funcao, lista)</code> que devolve uma nova lista com a função aplicada a cada item (você está criando a ideia de <code>map</code> que verá na Aula 14).</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Esquecer <code>return</code> e receber <code>None</code>; confundir <code>print</code> com <code>return</code>.</li>
<li>Argumento padrão mutável (<code>lista=[]</code>) — use <code>None</code> + verificação.</li>
<li>Usar variável global dentro de função só para “funcionar”: passe por parâmetro.</li>
<li>Sombra de nomes embutidos: <code>list</code>, <code>str</code>, <code>sum</code>, <code>id</code>, <code>type</code>.</li>
<li>Importar <code>*</code> e não saber de onde vem cada função.</li>
<li>Esquecer o <code>main guard</code> e fazer o módulo imprimir coisas ao ser importado.</li>
<li>Nome de módulo igual ao de uma biblioteca (<code>random.py</code> na mesma pasta “rouba” o <code>import random</code>).</li>
<li>Funções gigantes com 5 responsabilidades: divida.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 08 quando:</strong> (1) escrever funções com parâmetros padrão, nomeados e <code>*args/**kwargs</code>; (2) devolver múltiplos valores e usar early return; (3) explicar LEGB sem consultar; (4) organizar um projeto em módulos com main guard; (5) usar <code>math</code>, <code>random</code>, <code>statistics</code> e <code>datetime</code> na prática. Na próxima aula: arquivos, exceções e o Projeto do 1º Semestre — a Agenda Inteligente.</div>`,

'py-8': `<p><strong>Ficha da aula:</strong> 1º Semestre · Começo · Dias 66–75 de 300 · Nível: básico · Pré-requisito: Aulas 01–07. <strong>Nesta aula, você vai aprender</strong> a ler e gravar arquivos com segurança (<code>with open</code>, modos, encoding UTF-8), a tratar exceções de forma profissional (<code>try/except/else/finally</code>, <code>raise</code>), e vai aplicar tudo no <strong>Projeto do 1º Semestre: Agenda Inteligente</strong> — um programa completo em linha de comando que cria, lista, busca, edita e remove contatos, salvando tudo em disco. A aula termina com a revisão geral do semestre. Isso importa porque até agora seus programas esquecem tudo ao fechar — e é a persistência que transforma exercício em software.</p>
<h2>Arquivos: fazendo os dados sobreviverem</h2>
<p>Até aqui, todas as variáveis morrem quando o programa termina. Para guardar dados, abrimos um arquivo com <code>open(caminho, modo, encoding="utf-8")</code>. Os modos principais: <code>"r"</code> ler (erro se não existir), <code>"w"</code> escrever (cria ou <strong>apaga o conteúdo existente</strong> — cuidado!), <code>"a"</code> acrescentar ao fim, <code>"x"</code> criar (erro se existir), <code>"r+"</code> ler e escrever. Adicione <code>"b"</code> para binário. Sempre use <code>with</code>: ele garante o fechamento do arquivo mesmo se ocorrer erro no meio (é um <em>gerenciador de contexto</em>, assunto da Aula 15). E sempre passe <code>encoding="utf-8"</code> para acentos funcionarem em qualquer sistema.</p>
<pre># 1) Escrevendo um arquivo de texto (sobrescreve se existir)
with open("diario.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("Dia 1: instalei o Python.\\n")
    arquivo.write("Dia 2: variáveis e tipos.\\n")

# 2) Acrescentando ao fim (append) — não apaga o que já existe
with open("diario.txt", "a", encoding="utf-8") as arquivo:
    arquivo.write("Dia 3: decisões e laços.\\n")

# 3) Lendo o arquivo inteiro
with open("diario.txt", "r", encoding="utf-8") as arquivo:
    conteudo = arquivo.read()
print(conteudo)

# 4) Lendo linha por linha (eficiente para arquivos grandes)
with open("diario.txt", "r", encoding="utf-8") as arquivo:
    for numero, linha in enumerate(arquivo, start=1):
        linha = linha.strip()            # remove o \\n do fim
        print(f"{numero}: {linha}")

# 5) Lendo todas as linhas numa lista
with open("diario.txt", "r", encoding="utf-8") as arquivo:
    linhas = arquivo.readlines()
print(len(linhas), linhas[0].strip())</pre>
<p><strong>Detalhe importante sobre <code>\\n</code>:</strong> em código Python normal, a string <code>"linha\\n"</code> contém uma quebra de linha real (o <code>\\n</code> é um escape). Nos exemplos deste curso, quando você ver dois caracteres barra + n dentro do código, é porque o texto está dentro de uma template string HTML; no seu editor Python, digite normalmente <code>\\n</code> (uma barra) para representar quebra de linha. Ao ler, <code>readline()</code> e o <code>for linha in arquivo</code> mantêm o <code>\\n</code> no fim; por isso usamos <code>.strip()</code>.</p>
<h2>Exceções: quando o inesperado acontece</h2>
<p>Um erro em tempo de execução (arquivo inexistente, número inválido digitado, divisão por zero, chave ausente) gera uma <strong>exceção</strong>. Sem tratamento, o programa inteiro aborta com um traceback. Com <code>try/except</code>, você captura o erro, explica ao usuário e continua. A estrutura completa tem quatro partes: <code>try</code> (código arriscado), <code>except</code> (o que fazer para cada tipo de erro), <code>else</code> (roda só se não houve erro) e <code>finally</code> (roda sempre, com ou sem erro — ideal para liberar recursos). Capture sempre o tipo mais específico possível: <code>except Exception</code> genérico esconde bugs; <code>except:</code> “pelado” é ainda pior e não deve ser usado.</p>
<pre># Conversão segura com while + try/except
def ler_inteiro(mensagem):
    while True:
        try:
            return int(input(mensagem))
        except ValueError:
            print("Valor inválido! Digite um número inteiro.")

# idade = ler_inteiro("Sua idade: ")

# Estrutura completa try/except/else/finally
def dividir(a, b):
    try:
        resultado = a / b
    except ZeroDivisionError as erro:
        print("Divisão por zero detectada:", erro)
        return None
    except TypeError as erro:
        print("Tipos incompatíveis:", erro)
        return None
    else:
        print("Divisão realizada com sucesso.")
        return resultado
    finally:
        print("finally: sempre executa (limpeza, fechar conexão, etc.)")

print(dividir(10, 2))    # 5.0
print(dividir(10, 0))    # None

# Arquivo inexistente
try:
    with open("nao_existe.txt", "r", encoding="utf-8") as f:
        dados = f.read()
except FileNotFoundError:
    print("Arquivo não encontrado — seguindo com valores padrão.")
    dados = """

# Levantando exceções com raise (validação)
def cadastrar_idade(idade):
    if not isinstance(idade, int):
        raise TypeError("idade deve ser um número inteiro")
    if idade &lt; 0 or idade &gt; 130:
        raise ValueError("idade fora da faixa permitida (0 a 130)")
    return idade

try:
    cadastrar_idade(-5)
except ValueError as e:
    print("Erro de validação:", e)</pre>
<p>Dois estilos de validação: <strong>LBYL</strong> (Look Before You Leap — checar antes de agir) e <strong>EAFP</strong> (Easier to Ask Forgiveness than Permission — tentar e capturar). Python favorece EAFP: em vez de testar se a chave existe no dicionário, tente acessar e capture <code>KeyError</code>; em vez de checar se o arquivo existe antes de abrir (corrida entre checagem e abertura), tente abrir e trate <code>FileNotFoundError</code>. Ambos funcionam; EAFP é mais idiomático e mais seguro em concorrência.</p>
<h2>Projeto do 1º Semestre — Agenda Inteligente (Começo, Meio e Fim)</h2>
<p><strong>Objetivo:</strong> construir um gerenciador de contatos de linha de comando, executável com <code>python agenda.py</code>, que persiste os dados em <code>contatos.json</code>. Ele integra <em>tudo</em> do 1º semestre: variáveis e tipos, condicionais, laços, strings, listas, dicionários, funções, módulos, arquivos e exceções. O projeto ocupa os Dias 66–75: <strong>Começo</strong> (Dias 66–67: modelagem e esqueleto), <strong>Meio</strong> (Dias 68–72: funcionalidades), <strong>Fim</strong> (Dias 73–75: persistência, testes manuais, polimento e entrega).</p>
<p><strong>Requisitos (MVP):</strong></p>
<ul>
<li>Menu em laço com opções: 1) Adicionar contato; 2) Listar todos; 3) Buscar por nome; 4) Editar telefone/e-mail; 5) Remover; 0) Sair.</li>
<li>Cada contato: <code>{"nome": "...", "telefone": "...", "email": "..."}</code>; nomes não podem se repetir.</li>
<li>Validar: nome não vazio; telefone com 10 ou 11 dígitos numéricos; e-mail contendo “@” e “.” depois do “@”.</li>
<li>Persistência: ao adicionar/editar/remover, gravar a lista no arquivo <code>contatos.json</code>; ao abrir, carregar o arquivo (se não existir, começar com lista vazia — sem crash).</li>
<li>Toda entrada do usuário é lida com <code>input().strip()</code> e convertida com segurança (<code>ler_inteiro</code>).</li>
</ul>
<p><strong>Esqueleto comentado (Começo):</strong> copie, entenda cada bloco e complete as funções marcadas com <code># TODO</code>. Este código já usa funções que você aprendeu; na Aula 16 você vai recompensar a classe com JSON nativo do módulo <code>json</code>, mas aqui o desafio é lidar com texto puro — vale tentar gravar em <code>contatos.txt</code> no formato <code>nome;telefone;email</code> por linha.</p>
<pre># agenda.py — Projeto do 1º Semestre
ARQUIVO = "contatos.txt"

def carregar_contatos():
    """Lê o arquivo e devolve uma lista de dicionários. Se não existir, devolve []."""
    contatos = []
    try:
        with open(ARQUIVO, "r", encoding="utf-8") as f:
            for linha in f:
                linha = linha.strip()
                if not linha:
                    continue
                partes = linha.split(";")
                if len(partes) == 3:
                    nome, telefone, email = partes
                    contatos.append({"nome": nome, "telefone": telefone, "email": email})
    except FileNotFoundError:
        pass
    return contatos

def salvar_contatos(contatos):
    """Grava a lista inteira no arquivo (sobrescrevendo)."""
    with open(ARQUIVO, "w", encoding="utf-8") as f:
        for c in contatos:
            f.write(f"{c['nome']};{c['telefone']};{c['email']}\\n")

def validar_email(email):
    if "@" not in email:
        return False
    usuario, _, dominio = email.partition("@")
    return bool(usuario) and "." in dominio and not dominio.startswith(".") and not dominio.endswith(".")

def validar_telefone(telefone):
    return telefone.isdigit() and len(telefone) in (10, 11)

def buscar_contato(contatos, nome):
    """Devolve o dicionário do contato com esse nome ou None (comparação sem caixa)."""
    for c in contatos:
        if c["nome"].lower() == nome.lower():
            return c
    return None

def adicionar_contato(contatos):
    # TODO: ler nome/telefone/email; validar; impedir duplicado; append; salvar
    pass

def listar_contatos(contatos):
    # TODO: se vazio, avisar; senão imprimir tabela alinhada com f-strings
    pass

def editar_contato(contatos):
    # TODO: buscar por nome; se achar, perguntar novo telefone/email; salvar
    pass

def remover_contato(contatos):
    # TODO: buscar por nome; remover da lista; salvar
    pass

def main():
    contatos = carregar_contatos()
    print(f"Agenda Inteligente — {len(contatos)} contato(s) carregado(s)")
    while True:
        print("\\n1) Adicionar  2) Listar  3) Buscar  4) Editar  5) Remover  0) Sair")
        opcao = input("Opção: ").strip()
        if opcao == "1":
            adicionar_contato(contatos)
        elif opcao == "2":
            listar_contatos(contatos)
        elif opcao == "3":
            nome = input("Nome para buscar: ").strip()
            c = buscar_contato(contatos, nome)
            print("Encontrado:", c) if c else print("Não encontrado.")
        elif opcao == "4":
            editar_contato(contatos)
        elif opcao == "5":
            remover_contato(contatos)
        elif opcao == "0":
            print("Até logo!")
            break
        else:
            print("Opção inválida.")

if __name__ == "__main__":
    main()</pre>
<p><strong>Roteiro dos 9 dias do projeto:</strong> Dia 66 — leia o enunciado, desenhe a estrutura de dados no papel e copie o esqueleto rodando com dados falsos. Dia 67 — implemente <code>listar_contatos</code> e <code>buscar_contato</code>. Dias 68–69 — implemente <code>adicionar_contato</code> com todas as validações. Dia 70 — <code>editar</code> e <code>remover</code>. Dia 71 — teste o ciclo fechar/abrir e ver se os dados persistem. Dia 72 — <strong>extensões opcionais:</strong> menu de aniversários (use <code>datetime</code>), ordenar por nome com <code>sorted(key=...)</code>, exportar para CSV. Dia 73 — crie 10 casos de teste manuais (nome duplicado, telefone inválido, buscar inexistente, editar inexistente…) e execute todos. Dia 74 — refatore: nomes claros, funções curtas, sem código duplicado. Dia 75 — escreva um README de 10 linhas explicando como rodar e o que você aprendeu.</p>
<h2>Revisão geral do 1º Semestre (autoavaliação rápida)</h2>
<ol>
<li>Qual a diferença entre <code>/</code> e <code>//</code>? E entre <code>=</code> e <code>==</code>?</li>
<li>Por que <code>input()</code> sempre devolve string, e o que fazer?</li>
<li>Quando usar <code>for</code> e quando usar <code>while</code>?</li>
<li>O que <code>range(2, 10, 2)</code> produz?</li>
<li>Qual a diferença entre lista, tupla, dicionário e conjunto?</li>
<li>Por que <code>b = a</code> em listas é perigoso, e como copiar?</li>
<li>O que uma função devolve quando não tem <code>return</code>?</li>
<li>Por que <code>def f(x, lista=[])</code> é armadilha?</li>
<li>Qual a diferença entre <code>except ValueError</code> e <code>except:</code>?</li>
<li>Para que serve o bloco <code>with</code> ao abrir arquivos?</li>
</ol>
<p><strong>Respostas:</strong> 1) <code>/</code> devolve float na divisão verdadeira; <code>//</code> devolve o piso inteiro; <code>=</code> atribui, <code>==</code> compara. 2) Porque o terminal entrega texto; converta com <code>int()</code>/<code>float()</code> e trate <code>ValueError</code>. 3) <code>for</code> para percorrer coleção ou número conhecido de repetições; <code>while</code> para condição dinâmica. 4) 2, 4, 6, 8. 5) Lista ordenada e mutável; tupla imutável; dicionário pares chave→valor; conjunto sem ordem e sem repetição. 6) Porque ambos apontam para o mesmo objeto; use <code>.copy()</code> ou <code>[:]</code>. 7) <code>None</code>. 8) O valor padrão é criado uma vez e compartilhado entre chamadas; use <code>None</code> como sentinela. 9) <code>except:</code> pelado captura até erros de sistema/saída e esconde bugs; capture exceções específicas. 10) Garante o fechamento do arquivo mesmo com erro (gerenciador de contexto).</p>
<h2>Laboratório da aula (Dias 66–75)</h2>
<ol>
<li>Configure o projeto: aponte seu checkpoint para rodar <code>python agenda.py</code>.</li>
<li>Complete as quatro funções <code># TODO</code> seguindo os requisitos do MVP.</li>
<li>Grave, feche e reabra o programa: os contatos continuam lá?</li>
<li>Teste erros propositalmente: arquivo corrompido com linha sem “;”, telefone com letras, e-mail sem domínio, opção “9” no menu.</li>
<li>Implemente ao menos uma extensão (ordenação, aniversários ou exportar CSV).</li>
<li>Rode a prova de Lógica (ou a prova de Python recém-adicionada) e registre seus erros.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Usar <code>"w"</code> sem querer no lugar de <code>"a"</code> e apagar o arquivo inteiro.</li>
<li>Esquecer <code>encoding="utf-8"</code> e ver acentos quebrados no Windows.</li>
<li><code>except:</code> pelado engolindo erros de programação; capture o tipo certo.</li>
<li>Usar <code>except ValueError</code> para <code>FileNotFoundError</code> (tipos diferentes: <code>OSError</code>).</li>
<li>Não fechar o arquivo (esquecer o <code>with</code>): dados podem não ser gravados.</li>
<li>Gravar só quando fecha o programa e perder tudo se ele travar: salve após cada alteração.</li>
<li>Confundir o conteúdo do arquivo com a estrutura em memória: carregue uma vez, mantenha a lista, salve quando mudar.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — 1º Semestre concluído quando:</strong> (1) ler e gravar arquivos com <code>with</code> e UTF-8; (2) tratar exceções específicas e usar <code>raise</code> para validar; (3) a Agenda funciona com adicionar/listar/buscar/editar/remover e persiste os dados; (4) você explica cada linha do seu projeto sem consultar; (5) passou na prova com 70%+. <strong>Parabéns — você completou o Começo dos 300 dias!</strong> No 2º Semestre (Dias 76–150) você entra na programação orientada a objetos e no Python intermediário.</div>`

};
