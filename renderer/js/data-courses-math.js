/* ============ CURSOS DE MATEMÁTICA (7) ============
   Do fundamentos à álgebra linear — nível faculdade (estilo Harvard/CS50).
================================================ */

const COURSES_MATH = [
{
  id: 'mat-base',
  name: 'Matemática Fundamental',
  icon: '➗',
  tag: 'Base',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Aritmética sólida: frações, porcentagem, proporção e números — a base de tudo.',
  lessons: [
    {
      id: 'mb-1', title: 'Números e operações essenciais', minutes: 15,
      content: `
<h2>O sistema que move o mundo</h2>
<p>Toda matemática começa aqui: números inteiros, operações e as propriedades que as regem.</p>
<h2>As 4 operações e suas propriedades</h2>
<ul>
<li><strong>Comutativa:</strong> a + b = b + a (não vale na subtração/divisão!)</li>
<li><strong>Associativa:</strong> (a + b) + c = a + (b + c)</li>
<li><strong>Distributiva:</strong> a × (b + c) = a×b + a×c ← a mais importante de todas</li>
</ul>
<h2>Ordem das operações (regra de ouro)</h2>
<ol>
<li>Parênteses</li>
<li>Potenciação e radicais</li>
<li>Multiplicação e divisão (da esquerda pra direita)</li>
<li>Soma e subtração (da esquerda pra direita)</li>
</ol>
<pre>2 + 3 × 4² = 2 + 3 × 16 = 2 + 48 = 50
(2 + 3) × 4² = 5 × 16 = 80</pre>
<h2>Potenciação</h2>
<pre>aⁿ = a × a × ... (n vezes)
2¹⁰ = 1024
a⁰ = 1 (para a ≠ 0)
a⁻¹ = 1/a
a^(1/2) = √a</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> potência não é multiplicação repetida por acaso — é uma operação definida por recorrência: a¹ = a e aⁿ⁺¹ = aⁿ · a. Por isso 2¹⁰ = 1.024, enquanto 2 × 10 = 20. Confundir potência com multiplicação é um dos erros mais antigos da aritmética.</div>
<h2>Números primos</h2>
<p>Só divisíveis por 1 e por eles mesmos: 2, 3, 5, 7, 11, 13, 17, 19, 23... São a "matéria-prima" da criptografia (o RSA usa primos gigantes!).</p>`
    },
    {
      id: 'mb-2', title: 'Frações e decimais sem medo', minutes: 15,
      content: `
<h2>O que é uma fração?</h2>
<p>a/b = quantas partes de um todo. Numerador (quantas peguei) / Denominador (em quantas dividi).</p>
<h2>Operações</h2>
<h3>Soma/Subtração (mesmo denominador)</h3>
<pre>2/7 + 3/7 = 5/7</pre>
<h3>Soma (denominadores diferentes)</h3>
<pre>a/b + c/d = (a·d + c·b) / (b·d)
1/2 + 1/3 = (1·3 + 1·2)/(2·3) = 5/6</pre>
<h3>Multiplicação (fácil!)</h3>
<pre>a/b × c/d = (a·c)/(b·d)
2/3 × 3/4 = 6/12 = 1/2</pre>
<h3>Divisão (inverte e multiplica)</h3>
<pre>a/b ÷ c/d = a/b × d/c
2/3 ÷ 4/9 = 2/3 × 9/4 = 18/12 = 3/2</pre>
<h2>Simplificação</h2>
<p>Divida numerador e denominador pelo MDC (máximo divisor comum):</p>
<pre>18/24 = (18÷6)/(24÷6) = 3/4</pre>
<h2>Fração ↔ Decimal ↔ Porcentagem</h2>
<pre>1/2 = 0,5 = 50%
3/4 = 0,75 = 75%
1/3 = 0,333... = 33,3%</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> toda fração com denominador da forma 2ᵃ · 5ᵇ tem expansão decimal finita; as demais produzem dízimas periódicas. É por isso que 1/2 = 0,5 e 3/4 = 0,75 terminam, enquanto 1/3 = 0,333… e 1/7 = 0,142857… se repetem para sempre.</div>`
    },
    {
      id: 'mb-3', title: 'Porcentagem: a matemática do dinheiro', minutes: 15,
      content: `
<h2>Porcentagem = fração de 100</h2>
<pre>x% = x/100
25% = 0,25
150% = 1,5</pre>
<h2>As 3 perguntas clássicas</h2>
<h3>1. Quanto é X% de Y?</h3>
<pre>20% de 80 = 0,20 × 80 = 16</pre>
<h3>2. X é quanto % de Y?</h3>
<pre>16 é quanto % de 80? → (16/80) × 100 = 20%</pre>
<h3>3. X é Y% de quê?</h3>
<pre>16 é 20% de quê? → 16/0,20 = 80</pre>
<h2>Aumentos e descontos percentuais</h2>
<pre>produto R$ 100 com +30% → 100 × 1,30 = R$ 130
produto R$ 100 com -30% → 100 × 0,70 = R$ 70</pre>
<h2>A pegadinha dos percentuais sucessivos</h2>
<pre>+10% e depois -10% NÃO volta ao original:
100 → 110 → 110 × 0,9 = 99  (perdeu 1%!)

Fator combinado: 1,10 × 0,90 = 0,99</pre>
<h2>Juros compostos (matemática pura)</h2>
<pre>M = C × (1 + i)ⁿ
M = montante, C = capital, i = taxa, n = períodos

R$ 1.000 a 1% ao mês por 12 meses:
M = 1000 × 1,01¹² = R$ 1.126,83</pre>
<div class="tip">💡 Juros compostos são o motivo de "comece cedo" ser o conselho financeiro nº 1: o expoente n faz o trabalho.</div>`
    },
    {
      id: 'mb-4', title: 'Razão, proporção e regra de três', minutes: 12,
      content: `
<h2>Proporção</h2>
<p>Duas razões iguais: a/b = c/d. A propriedade fundamental: <strong>a·d = b·c</strong> (multiplica cruzado).</p>
<h2>Regra de três simples (grandes diretamente proporcionais)</h2>
<pre>Se 2 kg custam R$ 30, quanto custam 5 kg?
2 ─── 30
5 ─── x
2x = 5 × 30 → x = 75</pre>
<h2>Regra de três composta / inversa</h2>
<pre>6 operários fazem um muro em 10 dias.
4 operários fazem em quantos dias?

Menos operários → MAIS dias (inversamente proporcional):
6 × 10 = 4 × x → x = 15 dias</pre>
<h2>Divisão proporcional</h2>
<pre>R$ 600 para dividir na razão 1:2:3
Total de partes: 1+2+3 = 6
Cada parte: 600/6 = 100
→ R$ 100, R$ 200, R$ 300</pre>
<h2>Escala e mapas</h2>
<pre>1:100.000 → 1 cm no mapa = 1 km na vida real</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> a regra de três não é um truque de comércio: é a aplicação direta da igualdade entre razões, a/b = c/d. Se você entende proporção, entende preço, juros, velocidade, densidade e escala — e sabe quando duas grandezas são direta ou inversamente proporcionais.</div>`
    },
    {
      id: 'mb-5', title: 'Negativos, absolutos e raízes', minutes: 12,
      content: `
<h2>Números negativos</h2>
<pre>-5 + 3 = -2          (soma: continua no negativo)
-5 - (-3) = -2        (menos com menos: VIRA MAIS)
-5 × -3 = 15          (negativo × negativo = positivo)
-5 × 3 = -15          (sinais diferentes = negativo)
|-5| = 5              (módulo: distância até o zero)</pre>
<h2>A regra dos sinais</h2>
<pre>(+) × (+) = +
(-) × (-) = +   ← o mais esquecido
(+) × (-) = -
(-) ÷ (+) = -, etc.</pre>
<h2>Raízes e potências fracionárias</h2>
<pre>√9 = 3            (porque 3² = 9)
∛27 = 3           (porque 3³ = 27)
9^(1/2) = √9 = 3
27^(1/3) = ∛27 = 3
√(a×b) = √a × √b
√(a/b) = √a / √b</pre>
<h2>Racionalização</h2>
<pre>1/√2 = 1/√2 × √2/√2 = √2/2 ≈ 0,707</pre>
<h2>Notação científica</h2>
<pre>300.000.000 = 3 × 10⁸  (velocidade da luz: 3×10⁸ m/s)
0,000000003 = 3 × 10⁻⁹</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> a notação científica a × 10ⁿ, com 1 ≤ |a| < 10 e n inteiro, foi criada para escrever números muito grandes ou muito pequenos sem perder a ordem de grandeza. O expoente n informa quantas casas a vírgula se desloca; a mantissa a guarda os algarismos significativos.</div>`
    }
  ]
},
{
  id: 'mat-algebra',
  name: 'Álgebra I',
  icon: '🔤',
  tag: 'Base',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Expressões, equações, inequações, funções e equação do 2º grau — a linguagem dos padrões.',
  lessons: [
    {
      id: 'ma-1', title: 'Expressões algébricas e produtos notáveis', minutes: 15,
      content: `
<h2>Letras guardando lugares</h2>
<p>Álgebra é aritmética generalizada: a letra <code>x</code> é um número que a gente ainda não sabe (ou que representa qualquer um).</p>
<pre>3x + 5 = 20   → "que número somado a 5, triplicado... wait"</pre>
<h2>Termos semelhantes</h2>
<p>Só posso somar/subtrair o que é "do mesmo tipo":</p>
<pre>3x + 5x = 8x        ✅
3x + 5y = 3x + 5y   ❌ não simplifica
2x² + 3x² = 5x²     ✅</pre>
<h2>Produtos notáveis (decore — usado TODO dia)</h2>
<pre>(a + b)² = a² + 2ab + b²        (quadrado da soma)
(a - b)² = a² - 2ab + b²        (quadrado da diferença)
(a + b)(a - b) = a² - b²        (diferença de quadrados)
a(x + y) = ax + ay              (distributiva)</pre>
<h2>Exemplo com números</h2>
<pre>(x + 3)² = x² + 6x + 9
(x + 4)(x - 4) = x² - 16
2x(x + 5) = 2x² + 10x</pre>
<h2>Fatoração (o caminho inverso)</h2>
<pre>x² + 5x + 6 = (x + 2)(x + 3)
x² - 9 = (x + 3)(x - 3)
2x² + 4x = 2x(x + 2)</pre>
<div class="tip">💡 Fatorar = encontrar as "peças" que multiplicadas formam a expressão. É a habilidade nº 1 para resolver equações.</div>`
    },
    {
      id: 'ma-2', title: 'Equações do 1º grau', minutes: 12,
      content: `
<h2>A balança</h2>
<p>Uma equação é uma balança em equilíbrio: o que faz de um lado = o que faz do outro. <strong>Regra de ouro: pode fazer qualquer coisa com um lado, desde faça a mesma com o outro.</strong></p>
<h2>Resolvendo passo a passo</h2>
<pre>3x + 5 = 20
3x = 20 - 5        (passa +5 somando o inverso)
3x = 15
x = 15/3           (passa ×3 dividindo)
x = 5

Verificação: 3(5) + 5 = 20 ✅</pre>
<h2>Com parênteses e letras nos dois lados</h2>
<pre>2(x - 3) = x + 4
2x - 6 = x + 4
2x - x = 4 + 6
x = 10</pre>
<h2>Equações com fração</h2>
<pre>x/2 + x/3 = 10
multiplica tudo pelo MMC (6):
3x + 2x = 60
5x = 60
x = 12</pre>
<h2>Problemas tradutores</h2>
<pre>"Um número somado a seu dobro é 27"
x + 2x = 27 → 3x = 27 → x = 9</pre>
<div class="tip">💡 Sempre verifique substituindo o valor na equação original. Errar sinal é o bug nº 1 de quem aprende álgebra.</div>`
    },
    {
      id: 'ma-3', title: 'Equação do 2º grau e Bhaskara', minutes: 16,
      content: `
<h2>O formato</h2>
<pre>ax² + bx + c = 0   (com a ≠ 0)</pre>
<h2>Fórmula de Bhaskara</h2>
<pre>Δ (delta) = b² - 4ac

x = (-b ± √Δ) / 2a</pre>
<h2>O delta conta a história</h2>
<pre>Δ > 0 → duas raízes reais diferentes
Δ = 0 → uma raiz (touch no eixo x)
Δ < 0 → nenhuma raiz real (para nos complexos)</pre>
<h2>Exemplo completo</h2>
<pre>x² - 5x + 6 = 0    (a=1, b=-5, c=6)

Δ = (-5)² - 4(1)(6) = 25 - 24 = 1

x = (5 ± √1) / 2
x = (5 + 1)/2 = 3   ou   x = (5 - 1)/2 = 2

Verificação: 3² - 5(3) + 6 = 9 - 15 + 6 = 0 ✅</pre>
<h2>Soma e produto das raízes (atalho poderoso)</h2>
<pre>S = x₁ + x₂ = -b/a
P = x₁ · x₂ = c/a

Ex: no exemplo acima, S = 5, P = 6 ✅</pre>
<h2>Quando factorizar é mais rápido</h2>
<pre>x² - 5x + 6 → procura 2 números que somam -5 e multiplicam 6: -2 e -3
(x - 2)(x - 3) = 0 → x = 2 ou x = 3</pre>
<div class="tip">💡 A equação do 2º grau aparece em TODO: lançamento de projéteis, lucro máximo, física, machine learning (funções de custo são quadráticas!).</div>`
    },
    {
      id: 'ma-4', title: 'Inequações e valor absoluto', minutes: 12,
      content: `
<h2>Inequações</h2>
<p>Iguais às equações, com uma regra extra: <strong>multiplicar/dividir por negativo INVERTE o sinal</strong>.</p>
<pre>-2x > 6
x < 6/(-2)     ← inverteu!
x < -3</pre>
<h2>Intervalo-solução</h2>
<pre>2x - 4 ≤ 0 → x ≤ 2 → solução: (-∞, 2]</pre>
<h2>Inequação do 2º grau (sinal da parábola)</h2>
<pre>x² - 5x + 6 > 0
raízes: 2 e 3. Parábola abre pra cima:
positiva ANTES da menor raiz e DEPOIS da maior:
x < 2 ou x > 3  →  (-∞,2) ∪ (3,+∞)</pre>
<h2>Valor absoluto = distância</h2>
<pre>|x| = distância de x até 0
|x - 3| < 5  →  distância de x até 3 é menor que 5
→ -2 < x < 8</pre>
<h2>Regras com módulo</h2>
<pre>|x| = a  →  x = a ou x = -a
|x| < a  →  -a < x < a
|x| > a  →  x < -a ou x > a</pre>
<div class="tip">💡 Gráfico é sua calculadora: desenhe a parábola, marque as raízes, olhe onde ela está acima/abaixo do eixo x. Impossível errar.</div>`
    },
    {
      id: 'ma-5', title: 'Funções: o conceito que organiza tudo', minutes: 15,
      content: `
<h2>O que é função?</h2>
<p>Uma máquina: cada entrada (x) tem <strong>exatamente uma</strong> saída (y). f: x → y.</p>
<pre>f(x) = 2x + 1
f(3) = 2(3) + 1 = 7</pre>
<h2>Linguagens de função</h2>
<pre>f(x) = 2x + 1    → "a função que dobra e soma 1"
y = f(x)         → y depende de x
domínio          → todos os x possíveis
contradomínio/imagem → todos os y gerados</pre>
<h2>Função afim (1º grau): y = ax + b</h2>
<pre>a = coeficiente angular (inclinidade)
b = coeficiente linear (onde corta o eixo y)

f(x) = 2x + 1: cresce 2 a cada passo, corta y em 1</pre>
<h2>Função quadrática: y = ax² + bx + c</h2>
<pre>É uma parábola:
a > 0 → abre pra cima (sorriso ∪)
a < 0 → abre pra baixo (tristeza ∩)
vértice x = -b/2a  (ponto mais alto ou mais baixo)</pre>
<h2>Função exponencial: y = aˣ</h2>
<pre>y = 2ˣ:  1, 2, 4, 8, 16, 32...
cresce CADA VEZ MAIS rápido
→ population, juros compostos, viral de posts</pre>
<h2>Função logarítmica: y = logₐ(x)</h2>
<pre>É a exponencial invertida:
log₂(8) = 3  porque 2³ = 8
→ escala Richter, decibéis, crescimento populacional e pH</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> uma função é uma regra que associa a cada elemento do domínio exatamente um elemento do contradomínio. Escrever f(x) = 2x + 1 é declarar essa regra; calcular f(3) = 7 é aplicá-la. O conceito de função é a espinha dorsal de toda a matemática moderna — da álgebra ao cálculo.</div>`
    }
  ]
},
{
  id: 'mat-geometria',
  name: 'Geometria',
  icon: '📐',
  tag: 'Intermediário',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Plana e espacial: áreas, perímetros, Pitágoras, volumes e geometria analítica.',
  lessons: [
    {
      id: 'mg-1', title: 'Geometria plana: perímetros e áreas', minutes: 15,
      content: `
<h2>Perímetro = cerca, Área = piso</h2>
<h3>Quadrado (lado l)</h3>
<pre>P = 4l        A = l²</pre>
<h3>Retângulo (base b, altura h)</h3>
<pre>P = 2(b + h)  A = b × h</pre>
<h3>Triângulo (base b, altura h)</h3>
<pre>A = (b × h) / 2</pre>
<h3>Trapézio (bases B e b, altura h)</h3>
<pre>A = (B + b) × h / 2</pre>
<h3>Círculo (raio r, π ≈ 3,14159)</h3>
<pre>C = 2πr       A = πr²</pre>
<h2>Polígonos regulares</h2>
<pre>Área = (perímetro × apotema) / 2</pre>
<h2>Teorema de Pitágoras (o mais famoso)</h2>
<p>Num triângulo retângulo: <strong>a² + b² = c²</strong> (c = hipotenusa, o lado oposto ao ângulo de 90°).</p>
<pre>catetos 3 e 4 → hipotenusa = √(9+16) = √25 = 5
triplo clássico: 3, 4, 5
outros: 5-12-13, 8-15-17, 7-24-25</pre>
<div class="tip">💡 Pitágoras está em TODO lugar: distância entre dois pontos em coordenadas É Pitágoras disfarçado: d = √((x₂-x₁)² + (y₂-y₁)²).</div>`
    },
    {
      id: 'mg-2', title: 'Geometria espacial: volumes', minutes: 14,
      content: `
<h2>Volume = espaço ocupado (em unidades cúbicas)</h2>
<h3>Paralelepípedo (caixa)</h3>
<pre>V = c × l × h</pre>
<h3>Cubo (aresta a)</h3>
<pre>V = a³     A total = 6a²</pre>
<h3>Cilindro (raio r, altura h)</h3>
<pre>V = πr²h
A total = 2πr² + 2πrh  (2 tampas + rótulo)</pre>
<h3>Cone</h3>
<pre>V = (πr²h) / 3   ← exatamente 1/3 do cilindro!</pre>
<h3>Esfera</h3>
<pre>V = (4/3)πr³
A = 4πr²</pre>
<h2>Pirâmide</h2>
<pre>V = (Área da base × altura) / 3</pre>
<h2>Relação impressionante</h2>
<pre>Se cilindro e cone têm MESMO raio e altura:
V_cone = V_cilindro / 3

Se esfera está inscrita no cilindro:
V_esfera = (2/3) V_cilindro</pre>
<div class="tip">💡 Games e engine 3D usam esses cálculos o tempo todo: hitboxes (caixas), colisões (esferas), malhas (volumes). Geometria espacial = física de jogo.</div>`
    },
    {
      id: 'mg-3', title: 'Geometria analítica: o plano cartesiano', minutes: 14,
      content: `
<h2>Coordenadas</h2>
<p>Cada ponto do plano = um par (x, y). O eixo x é horizontal, o y é vertical. A origem é (0,0).</p>
<h2>Distância entre dois pontos</h2>
<pre>d = √((x₂-x₁)² + (y₂-y₁)²)

A(1,1) e B(4,5):
d = √((4-1)² + (5-1)²) = √(9+16) = √25 = 5</pre>
<h2>Ponto médio</h2>
<pre>M = ((x₁+x₂)/2, (y₁+y₂)/2)
A(0,0) e B(6,4) → M(3,2)</pre>
<h2>Equação da reta</h2>
<pre>y = mx + b   (m = inclinação, b = intercepto y)

Inclinação entre 2 pontos:
m = (y₂-y₁)/(x₂-x₁)

Retas paralelas → mesmo m
Retas perpendiculares → m₁ × m₂ = -1</pre>
<h2>Círculo</h2>
<pre>(x - cx)² + (y - cy)² = r²
centro (cx,cy), raio r</pre>
<h2>Distância entre dois pontos: o teorema de Pitágoras no plano</h2>
<p>Dados dois pontos A(x₁, y₁) e B(x₂, y₂), construímos um triângulo retângulo cujos catetos medem |x₂ − x₁| e |y₂ − y₁|. Aplicando o teorema de Pitágoras, obtemos a fórmula da distância:</p>
<pre>d(A, B) = √[(x₂ − x₁)² + (y₂ − y₁)²]

Exemplo: A(2, 3) e B(5, 7)
d = √[(5 − 2)² + (7 − 3)²]
  = √[3² + 4²] = √[9 + 16] = √25 = 5

A circunferência de centro C(cx, cy) e raio r é o lugar geométrico
dos pontos P(x, y) tais que d(P, C) = r:
(x − cx)² + (y − cy)² = r²</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> a geometria analítica é a ponte entre álgebra e desenho: cada curva passa a ter uma equação e cada equação revela uma forma. Esse diálogo entre símbolo e figura é uma das grandes conquistas de Descartes e a base de toda a geometria moderna.</div>`
    },
    {
      id: 'mg-4', title: 'Ângulos e triângulos notáveis', minutes: 12,
      content: `
<h2>Classificação de ângulos</h2>
<pre>agudo   &lt; 90°
reto     = 90°
obtuso  &gt; 90°
rlineo  = 180°
complementares: somam 90°
suplementares: somam 180°</pre>
<h2>Soma dos ângulos internos</h2>
<pre>triângulo → 180°
quadrilátero → 360°
polígono de n lados → (n-2) × 180°</pre>
<h2>Triângulo equilátero</h2>
<pre>todos lados iguais, todos ângulos 60°
A = (l²√3)/4</pre>
<h2>Triângulo retângulo isósceles (45-45-90)</h2>
<pre>catetos iguais (l), hipotenusa = l√2</pre>
<h2>Triângulo 30-60-90 (o mais útil)</h2>
<pre>lado oposto a 30° = x
lado oposto a 60° = x√3
hipotenusa = 2x</pre>
<h2>Semelhança</h2>
<p>Triângulos com mesmos ângulos são SEMELHANTES: lados proporcionais. Isso permitia a Tales medir a pirâmide pela sombra! 🐫</p>
<div class="tip">💡 30-60-90 aparece em todo lugar: telas 16:9, rampas, sombras, design. Decore as proporções 1 : √3 : 2.</div>`
    }
  ]
},
{
  id: 'mat-trig',
  name: 'Trigonometria',
  icon: '🌊',
  tag: 'Intermediário',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Seno, cosseno, tangente, ciclo trigonométrico e identidades — a matemática das ondas.',
  lessons: [
    {
      id: 'mt-1', title: 'Radianos e o ciclo trigonométrico', minutes: 14,
      content: `
<h2>Dois modos de medir ângulos</h2>
<pre>graus: volta completa = 360°
radianos: volta completa = 2π rad

conversão: rad = graus × π/180
30° = π/6 rad
45° = π/4 rad
60° = π/3 rad
90° = π/2 rad
180° = π rad</pre>
<h2>Por que radiano é melhor?</h2>
<p>Porque é a medida "natural": o arco de tamanho r (raio) subtende exatamente 1 radiano. Em cálculo e física, radiano torna as fórmulas limpas (derivada de sen x = cos x SÓ vale em radianos!).</p>
<h2>O ciclo trigonométrico</h2>
<pre>Circunferência de raio 1 centrada na origem.
Ângulo medido a partir do eixo x positivo (anti-horário).

Ponto no ciclo: (cos θ, sen θ)
0° → (1, 0)
90° → (0, 1)
180° → (-1, 0)
270° → (0, -1)</pre>
<h2>Sinais por quadrante</h2>
<pre>1º quadrante (0-90°):   sen + cos +
2º quadrante (90-180°): sen + cos -
3º quadrante (180-270°): sen - cos -
4º quadrante (270-360°): sen - cos +</pre>
<div class="tip">💡 Mnemônico: "All Students Take Calculus" — All, Sen, Tan, Cos dizem quais são positivos em cada quadrante.</div>`
    },
    {
      id: 'mt-2', title: 'Seno, cosseno e tangente no triângulo', minutes: 14,
      content: `
<h2>No triângulo retângulo</h2>
<p>Para um ângulo θ (fora do reto):</p>
<pre>sen θ = cateto OPOSTO / hipotenusa
cos θ = cateto ADJACENTE / hipotenusa
tan θ = cateto OPOSTO / cateto ADJACENTE
        = sen θ / cos θ</pre>
<h2>Mnemônico clássico: SOH-CAH-TOA</h2>
<pre>SOH: Sen = Oposto/Hipotenusa
CAH: Cos = Adjacente/Hipotenusa
TOA: Tan = Oposto/Adjacente</pre>
<h2>Valores que TODO mundo deve saber</h2>
<pre>        0°    30°    45°    60°    90°
sen     0    1/2   √2/2   √3/2    1
cos     1   √3/2  √2/2   1/2      0
tan     0   √3/3   1      √3     ∞</pre>
<h2>Exemplo prático</h2>
<pre>Escada de 5m apoiada na parede, base a 3m da parede:
altura = √(5² - 3²) = 4m
sen θ = 4/5 → θ = arcsen(0,8) ≈ 53°</pre>
<h2>Lei dos senos e cossenos (triângulos quaisquer)</h2>
<pre>a/sen A = b/sen B = c/sen C        (lei dos senos)
a² = b² + c² - 2bc·cos A          (lei dos cossenos — generaliza Pitágoras)</pre>
<div class="tip">💡 Lei dos cossenos COM Pitágoras quando A = 90° (cos 90° = 0). Pitágoras é um caso especial!</div>`
    },
    {
      id: 'mt-3', title: 'Funções trigonométricas e graficos', minutes: 14,
      content: `
<h2>As ondas no plano cartesiano</h2>
<pre>f(x) = sen x:    oscila entre -1 e +1, período 2π
g(x) = cos x:    mesma forma do sen, defasada π/2
h(x) = tan x:    tem ASSÍNTOTOS em π/2 + kπ</pre>
<h2>Anatomia de uma onda: y = A·sen(Bx + C) + D</h2>
<pre>A = amplitude   (metade da altura pico-trough)
B controla o período: Período = 2π/B
C = fase (desloca horizontal)
D = deslocamento vertical (centraliza a onda)</pre>
<h2>Exemplo real: corrente alternada</h2>
<pre>V(t) = 320·sen(100πt)
amplitude 320V, frequência 50Hz (Brasil)
→ é exatamente isso que sai da tomada!</pre>
<h2>Identidades fundamentais (decore)</h2>
<pre>sen²x + cos²x = 1          (pitágoras trigonométrico!)
1 + tan²x = sec²x
sen(2x) = 2·sen x·cos x
cos(2x) = cos²x - sen²x
sen(x ± y) = sen x·cos y ± cos x·sen y
cos(x ± y) = cos x·cos y ∓ sen x·sen y</pre>
<h2>Equações trigonométricas</h2>
<pre>sen x = 1/2 → x = 30° ou 150° (+k·360°)
cos x = 0 → x = 90° ou 270° (+k·180°)</pre>
<div class="tip">💡 Som, luz, rádio, Wi-Fi, ondas do mar, eletricidade: TUDO é senoide. Trigonometria é a matemática do universo ondulado.</div>`
    }
  ]
},
{
  id: 'mat-calculo',
  name: 'Cálculo',
  icon: '∞',
  tag: 'Avançado',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Limites, derivadas, integrais e suas aplicações — a matemática da mudança.',
  lessons: [
    {
      id: 'mc-1', title: 'Limites: chegando sem tocar', minutes: 14,
      content: `
<h2>A ideia central</h2>
<p>O limite de f(x) quando x se aproxima de a é o valor que f(x) SE APROXIMA — mesmo que nuncachegue lá.</p>
<pre>lim (x→2) (x² - 4)/(x - 2)

direto: 0/0 (indeterminação!)
fatorando: (x-2)(x+2)/(x-2) = x + 2
logo: lim = 2 + 2 = 4</pre>
<h2>Limites importantes</h2>
<pre>lim (x→0) sen x / x = 1
lim (x→∞) (1 + 1/x)ˣ = e ≈ 2,71828</pre>
<h2>Continuidade</h2>
<p>f é contínua em a quando: f(a) existe, o limite existe, e limite = f(a). Sem "buracos" ou "saltos" no gráfico.</p>
<h2>Limites no infinito</h2>
<pre>lim (x→∞) (3x² + 1)/(x² + 5) = 3
(divide tudo por x²: os termos menores morrem)

polinômio de grau maior em cima → ∞
grau menor em cima → 0
mesmo grau → coeficientes principais</pre>
<h2>Por que limites importam?</h2>
<p>Derivada É um limite. Integral É um limite. Todo o cálculo se constrói sobre essa ideia: medir o movimento instantâneo usando "quase lá".</p>
<div class="tip">💡 A definida de derivada: f'(x) = lim (h→0) [f(x+h) - f(x)]/h. Se você entende limites, a derivada vira só mecânica.</div>`
    },
    {
      id: 'mc-2', title: 'Derivadas: a taxa de mudança', minutes: 16,
      content: `
<h2>O que é derivar?</h2>
<p>Derivar = encontrar a VELOCIDADE de mudança de uma função em cada ponto. A derivada de f é outra função, f', que dá a inclinação da reta tangente.</p>
<pre>f(x) = posição
f'(x) = velocidade (derivada da posição)
f''(x) = aceleração (derivada da velocidade)</pre>
<h2>Regras básicas (o toolkit)</h2>
<pre>constante:        d/dx [c] = 0
potência:         d/dx [xⁿ] = n·xⁿ⁻¹
constante times:  d/dx [c·f] = c·f'
soma:             d/dx [f + g] = f' + g'
produto:          d/dx [f·g] = f'g + fg'
quociente:        d/dx [f/g] = (f'g - fg')/g²
corrente:         d/dx [f(g(x))] = f'(g(x))·g'(x)</pre>
<h2>Tabela essencial</h2>
<pre>d/dx [x] = 1
d/dx [x²] = 2x
d/dx [x³] = 3x²
d/dx [sen x] = cos x
d/dx [cos x] = -sen x
d/dx [eˣ] = eˣ          ← a função que é a própria derivada!
d/dx [ln x] = 1/x</pre>
<h2>Exemplo completo</h2>
<pre>f(x) = 3x⁴ - 2x² + 7x - 5
f'(x) = 12x³ - 4x + 7</pre>
<h2>Aplicações imediatas</h2>
<ul>
<li><strong>Máximo/mínimo:</strong> onde f'(x) = 0 (pontos críticos)</li>
<li><strong>Otimização:</strong> lucro máximo, custo mínimo — engenharia inteira</li>
<li><strong>Machine learning:</strong> gradient descent USA derivadas para treinar redes neurais!</li>
</ul>
<div class="tip">💡 Gradient descent = derivada + repetição. É literalmente assim que o ChatGPT aprende. Derivada é a ferramenta mais importante da IA.</div>`
    },
    {
      id: 'mc-3', title: 'Integrais: a soma das partes', minutes: 15,
      content: `
<h2>A ideia</h2>
<p>Integral = somar infinitos pedacinhos finos. Se derivada quebra o movimento, integral junta de novo.</p>
<pre>∫ f(x) dx = F(x) + C
onde F'(x) = f(x)  (F é a antiderivada)</pre>
<h2>Regras (são as derivadas ao contrário)</h2>
<pre>∫ xⁿ dx = xⁿ⁺¹/(n+1) + C   (n ≠ -1)
∫ 1/x dx = ln|x| + C
∫ eˣ dx = eˣ + C
∫ sen x dx = -cos x + C
∫ cos x dx = sen x + C</pre>
<h2>Exemplo</h2>
<pre>∫ (3x² + 2x) dx = x³ + x² + C</pre>
<h2>Integral definida (área sob a curva)</h2>
<pre>∫ₐᵇ f(x) dx = F(b) - F(a)

∫₀² 3x² dx = [x³]₀² = 8 - 0 = 8
→ área sob a curva de 0 a 2 é 8</pre>
<h2>Teorema Fundamental do Cálculo</h2>
<p>A ponte entre derivada e integral: deriva e integral são operações INVERSAS. Este teorema é um dos maiores já descobertos.</p>
<h2>Aplicações</h2>
<ul>
<li>Área e volume de sólidos</li>
<li>Distância a partir da velocidade</li>
<li>Trabalho = ∫ força · deslocamento</li>
<li>Probabilidade (área sob a curva normal)</li>
</ul>
<div class="tip">💡 Renderização 3D, som, física de jogos: tudo integra. Games integram posição a cada frame — você já usou cálculo sem saber.</div>`
    },
    {
      id: 'mc-4', title: 'Aplicações: otimização e crescimento', minutes: 12,
      content: `
<h2>Otimização com derivadas</h2>
<p>Para achar máximo/mínimo:</p>
<ol>
<li>Calcule f'(x)</li>
<li>Iguale a zero: f'(x) = 0 → pontos críticos</li>
<li>Teste a 2ª derivada: f''&gt;0 é mínimo, f''&lt;0 é máximo</li>
</ol>
<pre>f(x) = -2x² + 8x  (lucro parabolado)
f'(x) = -4x + 8 = 0 → x = 2
f''(x) = -4 &lt; 0 → MAXIMO em x=2
lucro máximo: f(2) = 8</pre>
<h2>Problema clássico de negócio</h2>
<pre>preço p, quantidade vendida q = 100 - 2p
receita R = p·q = 100p - 2p²
R' = 100 - 4p = 0 → p = 25
→ preço ótimo: R$ 25</pre>
<h2>Taxa de crescimento</h2>
<pre>população P(t) = P₀·e^(0,03t)
P'(t) = 0,03·P₀·e^(0,03t)
→ crescimento é proporcional ao tamanho:
mais gente = cresce mais rápido</pre>
<h2>Custo marginal</h2>
<p>Custo de produzir MAIS UMA unidade = C'(q). Empresas usam isso para decidir quanto produzir.</p>
<div class="tip">💡 "Otimizar" é a palavra mágica da engenharia e dos negócios. Derivada é o instrumento de otimização número 1 da humanidade.</div>`
    }
  ]
},
{
  id: 'mat-estatistica',
  name: 'Estatística e Probabilidade',
  icon: '📊',
  tag: 'Intermediário',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Médias, dispersão, distribuições, probabilidade e inferência — a matemática dos dados.',
  lessons: [
    {
      id: 'me-1', title: 'Estatística descritiva: resumindo o mundo', minutes: 14,
      content: `
<h2>Medidas de tendência central</h2>
<pre>MÉDIA    = soma / quantidade   (sensível a outliers!)
MEDIANA  = valor do meio       (resistente a outliers)
MODA     = valor mais frequente</pre>
<h2>Exemplo que revela tudo</h2>
<pre>Salários: 2, 3, 3, 4, 4, 4, 20000 (mil)
média = 2859  ← mentirosa!
mediana = 4    ← a verdade
→ sempre olhe AS DUAS</pre>
<h2>Medidas de dispersão</h2>
<pre>AMPLITUDE = máx - mín
VARIÂNCIA (σ²) = média dos quadrados dos desvios
DESVIO PADRÃO (σ) = √variância  ← na MESMA unidade dos dados

Regra Empírica (distribuição normal):
68% dos dados em σ1 da média
95% em σ2
99,7% em σ3</pre>
<h2>Tipos de dados</h2>
<ul>
<li><strong>Qualitativos:</strong> categorias (cor, cidade)</li>
<li><strong>Quantitativos contínuos:</strong> altura, peso, tempo</li>
<li><strong>Quantitativos discretos:</strong> contagens (filhos, carros)</li>
</ul>
<h2>Gráficos certos</h2>
<pre>comparar categorias → barras
evolução no tempo → linhas
partes do todo → pizza (com moderação)
distribuição → histograma/boxplot
relação entre 2 vars → scatter</pre>
<div class="tip">💡 Boxplot (diagrama de caixa) mostra min-Q1-mediana-Q3-máx e outliers de uma vez. É o gráfico mais honesto que existe.</div>`
    },
    {
      id: 'me-2', title: 'Probabilidade: a matemática da incerteza', minutes: 14,
      content: `
<h2>O básico</h2>
<pre>P(evento) = casos favoráveis / casos possíveis
0 ≤ P ≤ 1  (0 = impossível, 1 = certo)</pre>
<h2>Regras fundamentais</h2>
<pre>COMPLEMENTO: P(não A) = 1 - P(A)
OU (união):  P(A∪B) = P(A) + P(B) - P(A∩B)
E (interseccão, independentes): P(A∩B) = P(A) × P(B)</pre>
<h2>Exemplos clássicos</h2>
<pre>moeda justa: P(cara) = 1/2
dois dados: P(soma 7) = 6/36 = 1/6
baralho: P(áser de espadas) = 1/52</pre>
<h2>Probabilidade condicional e Bayes</h2>
<pre>P(A|B) = P(A∩B) / P(B)

TEOREMA DE BAYES:
P(A|B) = P(B|A)·P(A) / P(B)

Uso: filtro de spam, diagnósticos médicos, IA.
"Teste positivo para doença rara (1/1000),
teste 99% acurático → P(doença|positivo) ≈ 9%!"
(sim, só 9% — intuição falha, Bayes corrige)</pre>
<h2>Contagem</h2>
<pre>princípio multiplicativo: 3 camisas × 4 calças = 12 combos
fatorial: 5! = 120 rearranjos de 5 itens
arranjo/combinacão: ordem importa? → A ou C</pre>
<div class="tip">💡 Bayes é a base do machine learning bayesiano e de todo sistema que atualiza crenças com evidência. É literalmente "aprender com dados".</div>`
    },
    {
      id: 'me-3', title: 'Distribuições e inferência', minutes: 14,
      content: `
<h2>A distribuição normal (a famosa "campânula")</h2>
<pre>símétrica em torno da média μ
σ controla a "largura"
68-95-99,7% da regra empírica

notação: X ~ N(μ, σ²)
altura 1,70m: N(170, 8²) cm</pre>
<h2>Tipos de variável aleatória</h2>
<pre>DISCRETA: contagens → Binomial (moedas/sortes),
          Poisson (chamadas por hora)
CONTÍNUA: medidas → Normal, Uniforme,
          Exponencial (tempo entre eventos)</pre>
<h2>Amostragem e o Teorema Central do Limite</h2>
<p>TCL (o milagre da estatística): a média de AMOSTRAS muito grandes segue a normal — MESMO se a população original não for normal!</p>
<pre>erro padrão da média = σ/√n
→ para reduzir erro pela metade,
  precisa 4x mais dados (não 2x!)</pre>
<h2>Intervalo de confiança</h2>
<pre>média da amostra ± 1,96 × (σ/√n)  (95% de confiança)

"60% aprovação ± 3%" = margem de erro de pesquisas</pre>
<h2>Teste de hipótese (resumo)</h2>
<ol>
<li>H₀: hipótese nula ("não tem efeito")</li>
<li>calcula o p-valor</li>
<li>p &lt; 0,05 → rejeita H₀ (resultado "significativo")</li>
</ol>
<div class="tip">⚠ Correlação NÃO é causalidade. Gelatos vendem mais em verão e afogamentos aumentam — mas calor é a causa de ambos. Nunca confunda.</div>`
    }
  ]
},
{
  id: 'mat-linear',
  name: 'Álgebra Linear',
  icon: '🧬',
  tag: 'Avançado',
  duration: '240 dias',
  category: 'Matemática',
  desc: 'Vetores, matrizes, determinantes e transformações — a matemática dos gráficos 3D e da IA.',
  lessons: [
    {
      id: 'ml-1', title: 'Vetores: direção e intensidade', minutes: 13,
      content: `
<h2>O que é um vetor?</h2>
<p>Um par/tripla (x, y) ou (x, y, z) que representa: uma SETA com direção, sentido e magnitude. Usado para posição, velocidade, força, cores (RGB!), coordenadas 3D.</p>
<h2>Operações</h2>
<pre>soma:      (1,2) + (3,4) = (4,6)
multiplica por escalar: 2·(1,2) = (2,4)
módulo (tamanho): |(3,4)| = √(9+16) = 5
vetor unitário: v/|v|  (mantém direção, tamanho 1)</pre>
<h2>Produto escalar (dot product)</h2>
<pre>a · b = a₁b₁ + a₂b₂ + ...
(1,2)·(3,4) = 3 + 8 = 11

a·b = |a||b|cos θ
→ se a·b = 0, os vetores são PERPENDICULARES
→ usado para: iluminação em games, similaridade em IA!</pre>
<h2>Produto vetorial (cross product, 3D)</h2>
<p>Resulta num vetor perpendicular aos dois. Usado para normais de superfícies (iluminação 3D), torque, eixos de rotação.</p>
<h2>Aplicação geométrica: distância, projeção e ângulo</h2>
<p>O vetor que liga A(x₁, y₁) a B(x₂, y₂) é <strong>v = (x₂ − x₁, y₂ − y₁)</strong>. Seu módulo é |v| = √[(x₂ − x₁)² + (y₂ − y₁)²]. O produto escalar permite medir o ângulo entre dois vetores e projetar um vetor sobre outro:</p>
<pre>Dados u = (3, 4) e w = (1, 2):
|u| = √(3² + 4²) = 5
|w| = √(1² + 2²) = √5
u · w = 3·1 + 4·2 = 11
cos θ = (u · w) / (|u| |w|) = 11 / (5√5) ≈ 0,984
θ ≈ 10,3°

Projeção de w sobre u:
proj_u(w) = [(w · u) / |u|²] · u = (11/25) · (3, 4) = (1,32; 1,76)

Se u · w = 0, então u ⟂ w (vetores ortogonais).</pre>
<div class="tip">💡 <strong>Nota do professor:</strong> vetores descrevem grandezas com direção e sentido — deslocamentos, forças, velocidades e campos. O produto escalar mede o alinhamento entre dois vetores; a ortogonalidade (produto escalar nulo) é uma das ideias mais fecundas da álgebra linear, da geometria à análise de dados.</div>`
    },
    {
      id: 'ml-2', title: 'Matrizes: transformações da matemática', minutes: 15,
      content: `
<h2>O que é matriz?</h2>
<p>Uma tabela de números organizada em linhas e colunas. Usada para: transformar espaços, resolver sistemas, guardar imagens (pixels!), representar grafos.</p>
<h2>Operações</h2>
<pre>soma: elemento a elemento (mesmas dimensões)
multiplicação por escalar: multiplica tudo
multiplicação matricial: LINHA × COLUNA

A(2×3) × B(3×4) = C(2×4)
c[i][j] = soma de A[i][k] × B[k][j]</pre>
<h2>Matriz identidade e inversa</h2>
<pre>I = [[1,0],[0,1]]   (o "1" das matrizes: AI = A)
A⁻¹: tal que A·A⁻¹ = I
só existe se det(A) ≠ 0</pre>
<h2>Matrizes 2×2 e determinante</h2>
<pre>A = [[a,b],[c,d]]
det(A) = ad - bc

A⁻¹ = 1/det × [[d,-b],[-c,a]]</pre>
<h2>Transformações geométricas (o poder!)</h2>
<pre>rotação θ:   [[cos θ, -sen θ],[sen θ, cos θ]]
escala:      [[s,0],[0,s]]
shear:       [[1,k],[0,1]]
translação em homogêneas: [[1,0,tx],[0,1,ty],[0,0,1]]</pre>
<h2>Aplicação direta: imagens e games</h2>
<p>Uma imagem é uma matriz de pixels. Filtros (blur, nitidez) = multiplicar a imagem por matrizes de kernel. Games transformam cada vértice 3D por matrizes (modelo→visão→projeção). Todo render 3D é multiplicação de matrizes em escala de bilhões.</p>
<div class="tip">💡 <strong>Nota do professor:</strong> a multiplicação de matrizes foi definida para que (AB)v = A(Bv): primeiro B transforma o vetor, depois A transforma o resultado. Essa regra de composição — linha por coluna — é o que torna as matrizes a linguagem natural das transformações lineares, das rotações às mudanças de base.</div>`
    },
    {
      id: 'ml-3', title: 'Sistemas lineares e autovalores', minutes: 14,
      content: `
<h2>Sistemas lineares: Ax = b</h2>
<pre>2x + 3y = 12
4x -  y =  8

forma matricial:
[[2,3],[4,-1]] · [x,y]ᵀ = [12,8]ᵀ</pre>
<h2>Métodos de resolução</h2>
<ul>
<li><strong>Substituição:</strong> isola uma variável e substitui</li>
<li><strong>Adição:</strong> elimina uma variável somando equações</li>
<li><strong>Escalonamento (Gauss):</strong> leva a forma escalonada</li>
<li><strong>Regra de Cramer:</strong> usa determinantes (prático em 2×2, 3×3)</li>
</ul>
<pre>Ex: 2x + 3y = 12 e 4x - y = 8
Da 2ª: y = 4x - 8
Substitui: 2x + 3(4x-8) = 12 → 14x = 36 → x = 18/7
y = 4(18/7) - 8 = 16/7</pre>
<h2>Autovalores e autovetores (o conceito profundo)</h2>
<p>Para certas direções especiais, uma matriz só ESTICA (não gira):</p>
<pre>A·v = λ·v
v = autovetor (direção que não muda)
λ = autovalor (quanto estica nessa direção)</pre>
<h2>Por que isso importa?</h2>
<ul>
<li><strong>Google PageRank:</strong> autovalor de uma matriz de links = importância de páginas</li>
<li><strong>PCA (redução de dimensionalidade):</strong> autovetores de covariância = eixos de maior variância</li>
<li><strong>Compressão de imagens/falas:</strong> SVD (decomposição de matrizes)</li>
<li><strong>Stability analysis:</strong> engenharia, economia, física</li>
</ul>
<div class="tip">💡 Autovalores são o "DNA" de uma transformação. Quem entende spectral theorem entende metade do machine learning moderno.</div>`
    }
  ]
}
];