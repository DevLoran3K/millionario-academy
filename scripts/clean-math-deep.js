/* Reescreve data-deep-6.js (Matemática) sem trechos de programação:
   remove Python/JavaScript dos blocos <pre> e das notas, mantendo matemática pura.
   Uso: node scripts/clean-math-deep.js (execução única; o arquivo gerado é versionado). */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const FILE = path.join(__dirname, '..', 'renderer', 'js', 'data-deep-6.js');
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(FILE, 'utf8'), ctx);
vm.runInContext('globalThis.__d = DEEP_CONTENT_6', ctx);
const D = ctx.__d;

const R = {
  'mb-1#2': `PROPRIEDADE DISTRIBUTIVA E ORDEM DAS OPERAÇÕES
2 + 3 × 4² = 2 + 3 × 16 = 2 + 48 = 50
(2 + 3) × 4² = 5 × 16 = 80
18 ÷ 3 + 2 × 5 − 4² = 6 + 10 − 16 = 0

Potências primeiro; depois multiplicações e divisões; por fim somas e subtrações.
2¹⁰ = 1.024  (potência: fator 2 repetido 10 vezes)
2 × 10 = 20   (multiplicação: apenas duas parcelas)
Cuidado com a notação: 2^10 também significa 2¹⁰ em textos de matemática elementar;
o importante é não confundir a operação de potenciação com a multiplicação.`,
  'mb-1#4': `CRIVO DE ERATÓSTENES ATÉ 30
Liste os inteiros de 2 a 30 e risque os múltiplos de cada primo já encontrado:
- 2 é primo; risque 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30
- 3 é primo; risque 9, 15, 21, 27
- 5 é primo; risque 25 (os demais já foram riscados)
Sobrevivem: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.

Por que parar na raiz quadrada?
Se n = a · b com a ≤ b, então a ≤ √n. Logo basta testar divisores primos
até √n: para n = 97, testamos 2, 3, 5 e 7 (√97 ≈ 9,8) e concluímos que 97 é primo.`,
  'mb-2#1': `MÁXIMO DIVISOR COMUM PELO ALGORITMO DE EUCLIDES
MDC(18, 24):
24 = 1 · 18 + 6
18 = 3 · 6 + 0  →  MDC = 6

Simplificar 18/24: divida numerador e denominador por 6 → 3/4.
Somar 1/2 + 1/3 pelo MMC(2, 3) = 6:
1/2 = 3/6,  1/3 = 2/6  →  3/6 + 2/6 = 5/6 (irredutível, pois MDC(5, 6) = 1).

Regra geral: a/b + c/d = (a·d + c·b)/(b·d); depois simplifique pelo MDC.`,
  'mb-2#2': `DE FRAÇÃO PARA DECIMAL: DIVIDIR NUMERADOR PELO DENOMINADOR
1/2 = 0,5          3/4 = 0,75         1/3 = 0,333... (dízima periódica)
5/8 = 0,625        7/4 = 1,75         22/7 ≈ 3,142857... (período 142857)

Uma fração irredutível tem decimal finito se, e somente se, seu denominador
tem apenas fatores primos 2 e 5. Caso contrário, a expansão é periódica.`,
  'mb-2#3': `SOMA DE FRAÇÕES E SIMPLIFICAÇÃO
Para somar a/b + c/d:
1) numerador: a·d + c·b
2) denominador: b·d
3) divida ambos pelo MDC para tornar a fração irredutível.

Exemplo: 1/2 + 1/3
numerador = 1·3 + 1·2 = 5
denominador = 2·3 = 6
MDC(5, 6) = 1  →  resultado 5/6.

Verificação: 5/6 ≈ 0,8333; 1/2 + 1/3 ≈ 0,5 + 0,3333 = 0,8333. Confere.`,
  'mb-3#3': `JUROS SIMPLES x JUROS COMPOSTOS
Capital C = R$ 1.000,00; taxa i = 1% ao mês = 0,01; prazo n = 12 meses.

Juros simples:  M = C(1 + i·n) = 1000 · (1 + 0,01 · 12) = R$ 1.120,00
Juros compostos: M = C(1 + i)ⁿ = 1000 · (1,01)¹² ≈ R$ 1.126,83

Em 30 anos (360 meses):
M = 1000 · (1,01)³⁶⁰ ≈ R$ 36.102,44.

A diferença não vem de uma taxa maior: vem do fato de os juros incidirem
sobre os juros acumulados. O crescimento é exponencial, não linear.`,
  'mb-4#3': `REGRA DE TRÊS DIRETA E INVERSA
Direta: 2 kg custam R$ 30. Quanto custam 5 kg?
2/5 = 30/x  →  2x = 150  →  x = R$ 75.

Inversa: 6 operários fazem um muro em 10 dias. Em quanto tempo 4 operários farão?
6/4 = x/10  →  4x = 60  →  x = 15 dias.
(menos operários exigem mais dias: grandezas inversamente proporcionais)

Critério: pergunte se aumentar uma grandeza aumenta ou diminui a outra.
Se aumenta na mesma razão, é direta; se diminui na razão inversa, é inversa.`,
  'mb-5#2': `SINAIS, VALOR ABSOLUTO E DISTÂNCIA
−5 + 3 = −2        (partindo de −5, avanço 3 unidades para a direita)
−5 − (−3) = −2     (subtrair −3 é somar +3)
(−5) · (−3) = +15  (produto de dois números negativos é positivo)
|−5| = 5           (distância de −5 até 0)
|3 − 8| = |−5| = 5 (distância entre 3 e 8 na reta numérica)
|8 − 3| = 5        (a distância é simétrica)`,
  'mb-5#4': `POTÊNCIAS FRACIONÁRIAS E RADICAIS
a^(1/n) = ⁿ√a     (expoente fracionário é raiz n-ésima)
9^(1/2) = √9 = 3
27^(1/3) = ∛27 = 3
√72 = √(36 · 2) = 6√2 ≈ 8,4853
Racionalização: 1/√2 = (1·√2)/(√2·√2) = √2/2 ≈ 0,7071.

Propriedade geral: (a^m)^(1/n) = a^(m/n), desde que a base e os radicais
estejam bem definidos nos reais.`,
  'ma-1#5': `PRODUTOS NOTÁVEIS E FATORAÇÃO
Quadrado da soma: (a + b)² = a² + 2ab + b²
Exemplo: (100 + 3)² = 100² + 2·100·3 + 3² = 10.000 + 600 + 9 = 10.609 = 103².

Fatorar x² + 5x + 6 é procurar p e q tais que:
p + q = 5  e  p · q = 6.
Os números 2 e 3 satisfazem ambas as condições:
x² + 5x + 6 = (x + 2)(x + 3).
Verificação: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6.`,
  'ma-2#3': `EQUAÇÃO DO 1º GRAU: MÉTODO GERAL E VERIFICAÇÃO
Resolver 3x + 5 = 20:
3x = 20 − 5
3x = 15
x = 5
Verificação: 3·5 + 5 = 15 + 5 = 20. Confere.

Forma geral ax + b = cx + d (a ≠ c):
(a − c)x = d − b  →  x = (d − b)/(a − c).
Se a = c e b = d, todo x real é solução; se a = c e b ≠ d, não há solução.`,
  'ma-3#5': `FÓRMULA DE BHASKARA E O DISCRIMINANTE
Para ax² + bx + c = 0 (a ≠ 0), Δ = b² − 4ac e x = (−b ± √Δ)/(2a).

1) x² − 5x + 6 = 0: Δ = 25 − 24 = 1  →  x = (5 ± 1)/2  →  raízes 3 e 2.
2) x² + 2x + 1 = 0: Δ = 4 − 4 = 0   →  x = −2/2 = −1 (raiz dupla).
3) x² + 1 = 0:     Δ = 0 − 4 = −4   →  não há raízes reais.

Relações de Girard: x₁ + x₂ = −b/a e x₁ · x₂ = c/a.
No exemplo 1: 3 + 2 = 5 = −(−5)/1 e 3·2 = 6 = 6/1.`,
  'ma-4#5': `INEQUAÇÃO MODULAR: INTERPRETAÇÃO GEOMÉTRICA
|x − 3| < 5 significa: a distância de x até 3 é menor que 5.
Centro 3, raio 5  →  x está no intervalo aberto (3 − 5, 3 + 5) = (−2, 8).
Portanto o conjunto solução é {x ∈ ℝ : −2 < x < 8}.

Testes: x = 0 → |0 − 3| = 3 < 5 (pertence).
x = 8 → |8 − 3| = 5 (não pertence, pois a desigualdade é estrita).
x = −2 → |−2 − 3| = 5 (não pertence).`,
  'ma-5#6': `AS QUATRO FAMÍLIAS DE FUNÇÕES: VALORES E DOMÍNIO
Afim:        f(x) = 2x + 1       → f(3) = 7
Quadrática:  g(x) = x² − 5x + 6  → g(3) = 9 − 15 + 6 = 0
Exponencial: h(x) = 2ˣ           → h(5) = 32
Logarítmica: l(x) = log₂ x       → l(8) = 3, pois 2³ = 8

Domínios: a afim e a quadrática estão definidas para todo x real;
a exponencial 2ˣ também; a logarítmica exige x > 0.
O domínio faz parte da definição da função: log₂(−1) não existe nos reais.`,
  'mg-1#3': `PERÍMETROS, ÁREAS E O TEOREMA DE PITÁGORAS
Retângulo 12 × 20:  A = 12·20 = 240;  P = 2(12 + 20) = 64.
Triângulo de base 8 e altura 5:  A = (8·5)/2 = 20.
Círculo de raio 5:  A = π·5² = 25π ≈ 78,54;  C = 2π·5 = 10π ≈ 31,42.
Triângulo retângulo de catetos 3 e 4:  hipotenusa² = 3² + 4² = 9 + 16 = 25  →  hipotenusa = 5.

Unidades: comprimento em m, área em m², volume em m³.`,
  'mg-2#3': `VOLUMES DOS SÓLIDOS CLÁSSICOS
Cilindro (r = 3, h = 9):  V = πr²h = π·9·9 = 81π ≈ 254,5.
Cone de mesma base e altura:  V = (1/3)πr²h = 27π ≈ 84,8 (exatamente um terço do cilindro).
Esfera de raio 3:  V = (4/3)πr³ = (4/3)π·27 = 36π ≈ 113,1.

Relação notável: o volume da esfera é 2/3 do volume do cilindro que a circunscreve
(raio r e altura 2r): (2/3)·πr²·(2r) = (4/3)πr³.`,
  'mg-3#4': `DISTÂNCIA ENTRE DOIS PONTOS NO PLANO
A(2, 3) e B(5, 7):
d = √[(5 − 2)² + (7 − 3)²] = √(3² + 4²) = √(9 + 16) = √25 = 5.

Ponto médio M: ((2 + 5)/2, (3 + 7)/2) = (3,5; 5).
Coeficiente angular da reta AB: m = (7 − 3)/(5 − 2) = 4/3.
Equação da reta por A: y − 3 = (4/3)(x − 2)  →  4x − 3y + 1 = 0.

A distância é sempre não negativa e simétrica: d(A, B) = d(B, A).`,
  'mg-4#5': `RAZÕES DOS TRIÂNGULOS NOTÁVEIS
Triângulo 45°–45°–90° (lados 1, 1, √2):  razões 1 : 1 : √2 ≈ 1 : 1 : 1,4142.
Triângulo 30°–60°–90° (lados 1, √3, 2):  razões 1 : √3 : 2 ≈ 1 : 1,7321 : 2.

Exemplo: um poste de 1,73 m projeta sombra quando o Sol está a 60° acima do horizonte.
tan 60° = altura/sombra  →  √3 = 1,73/sombra  →  sombra ≈ 1,73/1,7321 ≈ 1,00 m.`,
  'mt-1#1': `CONVERSÃO GRAU ↔ RADIANO
180° = π rad  →  1° = π/180 rad  e  1 rad = 180/π graus.
30° = π/6 ≈ 0,5236 rad
45° = π/4 ≈ 0,7854 rad
60° = π/3 ≈ 1,0472 rad
90° = π/2 ≈ 1,5708 rad
180° = π ≈ 3,1416 rad
270° = 3π/2 ≈ 4,7124 rad
360° = 2π ≈ 6,2832 rad

Comprimento de arco: s = r·θ (θ em radianos).
Raio 10 e ângulo 90° (π/2 rad):  s = 10·π/2 = 5π ≈ 15,71.`,
  'mt-1#4': `CICLO TRIGONOMÉTRICO: POSIÇÕES DE ÂNGULOS
Ângulo 0°   → (cos, sen) = (1, 0)
Ângulo 90°  → (0, 1)
Ângulo 180° → (−1, 0)
Ângulo 270° → (0, −1)
Ângulo 405° = 360° + 45° → mesma posição de 45°: (√2/2, √2/2) ≈ (0,71; 0,71).

Reduzir módulo 360°: 405° − 360° = 45°. Ângulos coterminais têm mesmas
funções trigonométricas, pois representam o mesmo ponto no ciclo.`,
  'mt-2#3': `DO TRIÂNGULO RETÂNGULO ÀS RAZÕES TRIGONOMÉTRICAS
Hipotenusa = 5, cateto adjacente ao ângulo θ = 3, cateto oposto = 4:
sen θ = oposto/hipotenusa = 4/5 = 0,8
cos θ = adjacente/hipotenusa = 3/5 = 0,6
tan θ = oposto/adjacente = 4/3 ≈ 1,3333

Ângulo correspondente: θ = arcsen(0,8) ≈ 53,13° ≈ 0,9273 rad.
Verificação: sen²θ + cos²θ = (4/5)² + (3/5)² = 16/25 + 9/25 = 1.`,
  'mt-2#5': `LEI DOS COSSENOS
Em qualquer triângulo de lados a, b, c, com ângulo A oposto ao lado a:
a² = b² + c² − 2bc·cos A.

Exemplo 1: b = 3, c = 4, A = 90° → cos 90° = 0
a² = 9 + 16 − 0 = 25  →  a = 5 (teorema de Pitágoras como caso particular).

Exemplo 2: b = 3, c = 4, A = 60° → cos 60° = 1/2
a² = 9 + 16 − 2·3·4·(1/2) = 25 − 12 = 13  →  a = √13 ≈ 3,606.

A lei dos cossenos generaliza Pitágoras para triângulos não retângulos.`,
  'mt-3#5': `VERIFICAÇÃO DE IDENTIDADES TRIGONOMÉTRICAS
1) Identidade fundamental: sen²x + cos²x = 1 (teorema de Pitágoras no ciclo unitário).
2) Arco duplo: sen(2x) = 2·sen x·cos x.
3) Soma de arcos: sen(x + y) = sen x·cos y + cos x·sen y.

Exemplo numérico com x = 30° e y = 60°:
sen(90°) = 1;
sen 30°·cos 60° + cos 30°·sen 60° = (1/2)(1/2) + (√3/2)(√3/2) = 1/4 + 3/4 = 1. Confere.

Para demonstrar uma identidade, parta de um lado e transforme até chegar ao outro;
nunca “corte” termos diferentes de ambos os lados.`,
  'mc-1#1': `LIMITE PELA APROXIMAÇÃO NUMÉRICA E PELA ÁLGEBRA
f(x) = (x² − 4)/(x − 2), com x ≠ 2.

Aproximação pela direita:  f(2,1) = 4,1;  f(2,01) = 4,01;  f(2,001) = 4,001.
Aproximação pela esquerda: f(1,9) = 3,9;  f(1,99) = 3,99;  f(1,999) = 3,999.

Algebricamente: x² − 4 = (x − 2)(x + 2), logo, para x ≠ 2,
f(x) = [(x − 2)(x + 2)]/(x − 2) = x + 2.
Portanto lim(x→2) f(x) = 2 + 2 = 4.

O valor f(2) não existe, mas o limite existe: o limite descreve o comportamento
perto de 2, não necessariamente no ponto 2.`,
  'mc-1#3': `CONTINUIDADE E DESCONTINUIDADE REMOVÍVEL
Considere f(x) = [(x − 2)(x + 2)]/(x − 2).
Para x ≠ 2, f(x) = x + 2. Em x = 2, a expressão original dá 0/0 (indefinição).

lim(x→2) f(x) = 4, mas f(2) não está definido.
Se definirmos f(2) = 4, a nova função F(x) = x + 2 para todo x real
é contínua em 2, pois lim(x→2) F(x) = 4 = F(2).

Essa é uma descontinuidade removível: o gráfico tem um “buraco” que pode ser preenchido.`,
  'mc-2#1': `DERIVADA PELA DEFINIÇÃO (LIMITE DA RAZÃO INCREMENTAL)
f'(x) = lim(h→0) [f(x + h) − f(x)]/h.

Para f(x) = x²:
[f(x + h) − f(x)]/h = [(x + h)² − x²]/h = [x² + 2xh + h² − x²]/h = 2x + h.
Quando h → 0, f'(x) = 2x. Em x = 3: f'(3) = 6.

Para g(x) = x³:
[(x + h)³ − x³]/h = 3x² + 3xh + h² → 3x² quando h → 0.
Em x = 2: g'(2) = 12.`,
  'mc-2#5': `DERIVADA DE POLINÔMIOS PASSO A PASSO
P(x) = 3x⁴ − 2x³ + 7x − 5.
Aplique a regra da potência termo a termo: d/dx (a·xⁿ) = n·a·xⁿ⁻¹.

P'(x) = 3·4x³ − 2·3x² + 7·1 − 0 = 12x³ − 6x² + 7.
Verificação em x = 1: P(1) = 3 − 2 + 7 − 5 = 3; P'(1) = 12 − 6 + 7 = 13.
A reta tangente em x = 1 é y − 3 = 13(x − 1), ou seja, y = 13x − 10.`,
  'mc-3#4': `INTEGRAL DEFINIDA COMO LIMITE DE SOMAS DE RIEMANN
Para f(x) = x² no intervalo [0, 2], divida em n subintervalos iguais de largura Δx = 2/n.
Tomando os extremos direitos xᵢ = 2i/n:
Sₙ = Σ (xᵢ²)Δx = Σ (4i²/n²)(2/n) = (8/n³) · Σ i², com Σ i² = n(n + 1)(2n + 1)/6.
Sₙ = (8/n³) · n(n + 1)(2n + 1)/6 → 8·2/6 = 8/3 quando n → ∞.
Logo ∫₀² x² dx = 8/3 ≈ 2,667.

Conferência pela primitiva: [x³/3]₀² = 8/3 − 0 = 8/3. Confere.
Para f(x) = 3x² em [0, 2]: ∫₀² 3x² dx = [x³]₀² = 8.`,
  'mc-4#2': `MAXIMIZANDO RECEITA: CÁLCULO E CONFERÊNCIA
Uma empresa vende ao preço p e enfrenta a demanda q = 100 − 2p.
Receita: R(p) = p·(100 − 2p) = 100p − 2p².
Derivada: R'(p) = 100 − 4p. Ponto crítico: R'(p) = 0 → p = 25.
Como R''(p) = −4 < 0, p = 25 é máximo.
Receita máxima: R(25) = 25·(100 − 50) = 1.250.

Conferência por valores próximos:
R(24) = 24·52 = 1.248;  R(25) = 1.250;  R(26) = 26·48 = 1.248.
O vértice da parábola confirma o resultado do cálculo diferencial.`,
  'mc-4#4': `CUSTO MARGINAL E DECISÃO DE PRODUÇÃO
Custo total: C(q) = 200 + 5q + 0,1q².
Custo marginal: C'(q) = 5 + 0,2q (custo aproximado de produzir uma unidade adicional).

Valores: C'(0) = 5;  C'(10) = 7;  C'(50) = 15;  C'(100) = 25.

Se o preço de venda é R$ 15 por unidade, produzir uma unidade extra compensa
enquanto C'(q) < 15:
5 + 0,2q < 15  →  0,2q < 10  →  q < 50.
Logo a produção que maximiza o lucro é q = 50 unidades (no ponto em que
receita marginal = custo marginal).`,
  'me-1#5': `MÉDIA, MEDIANA, MODA E DESVIO PADRÃO
Salários (em milhares): 2, 3, 3, 4, 4, 4, 20.
Média = (2 + 3 + 3 + 4 + 4 + 4 + 20)/7 = 40/7 ≈ 5,71 (fortemente puxada pelo valor 20).
Mediana = 4 (valor central da lista ordenada).
Moda = 4 (valor mais frequente).
Nesse caso, mediana e moda descrevem melhor o conjunto típico do que a média.

Notas 4, 6, 8, 10, 12:
Média = 40/5 = 8.
Desvios em relação à média: −4, −2, 0, 2, 4.
Variância populacional = (16 + 4 + 0 + 4 + 16)/5 = 8.
Desvio padrão populacional = √8 ≈ 2,83.`,
  'me-2#5': `TEOREMA DE BAYES: TESTE DIAGNÓSTICO E CONTAGEM
Prevalência P(D) = 0,1% = 0,001; sensibilidade P(+|D) = 99% = 0,99;
falso positivo P(+|não D) = 1% = 0,01.

P(D|+) = [P(+|D)·P(D)] / [P(+|D)·P(D) + P(+|não D)·P(não D)]
       = (0,99 · 0,001) / (0,99 · 0,001 + 0,01 · 0,999)
       = 0,00099 / (0,00099 + 0,00999)
       = 0,00099 / 0,01098 ≈ 0,0902 → cerca de 9,0%.

Apesar do teste “99% sensível”, entre os positivos apenas ~9% têm a doença,
porque ela é rara. Esse é o efeito da taxa-base.

Contagem: 5! = 120; permutações de 3 letras distintas = 3! = 6.`,
  'me-3#4': `INTERVALO DE CONFIANÇA PARA UMA PROPORÇÃO
Estimativa p̂ = 0,60; nível de confiança de 95% (z ≈ 1,96).
Erro padrão: EP = √[p̂(1 − p̂)/n].
Margem de erro: E = z · EP.

n = 1.000: EP = √(0,60·0,40/1000) = √0,00024 ≈ 0,01549
E ≈ 1,96 · 0,01549 ≈ 0,0304  →  IC ≈ (0,569; 0,631), ou 60% ± 3,0%.

n = 4.000: EP = √(0,60·0,40/4000) ≈ 0,00775
E ≈ 1,96 · 0,00775 ≈ 0,0152  →  IC ≈ (0,585; 0,615), ou 60% ± 1,5%.

Ao quadruplicar a amostra, a margem de erro cai pela metade (√4 = 2).`,
  'ml-1#2': `OPERAÇÕES VETORIAIS NO PLANO
v = (3, 4), w = (1, 2).
Soma: v + w = (3 + 1, 4 + 2) = (4, 6).
Múltiplo escalar: 2v = (6, 8).
Módulo: |v| = √(3² + 4²) = 5;  |w| = √(1² + 2²) = √5 ≈ 2,236.
Produto escalar: v·w = 3·1 + 4·2 = 11.
Ângulo: cos θ = (v·w)/(|v||w|) = 11/(5√5) ≈ 0,9839  →  θ ≈ 10,3°.

Propriedades: v·w = w·v; (kv)·w = k(v·w); v·v = |v|²;
v·w = 0 se, e somente se, v e w são ortogonais (não nulos).`,
  'ml-1#3': `VETOR DESLOCAMENTO, DISTÂNCIA E PROJEÇÃO
De A(2, 3) a B(5, 7): vetor deslocamento d = B − A = (3, 4).
Distância: |d| = √(3² + 4²) = 5.

Projeção de w = (1, 2) sobre v = (3, 4):
proj_v(w) = [(w·v)/|v|²]·v = (11/25)·(3, 4) = (1,32; 1,76).
Componente ortogonal: w − proj_v(w) = (−0,32; 0,24), ortogonal a v:
(−0,32)·3 + 0,24·4 = −0,96 + 0,96 = 0. Confere.

O sinal do produto escalar indica o ângulo: positivo → agudo; zero → reto; negativo → obtuso.`,
  'ml-2#4': `MULTIPLICAÇÃO DE MATRIZES E MATRIZ INVERSA 2×2
A = [[2, 1], [1, 1]],  B = [[1, −1], [−1, 2]].

A·B:
linha 1 × coluna 1: 2·1 + 1·(−1) = 1
linha 1 × coluna 2: 2·(−1) + 1·2 = 0
linha 2 × coluna 1: 1·1 + 1·(−1) = 0
linha 2 × coluna 2: 1·(−1) + 1·2 = 1
Logo A·B = I₂ = [[1, 0], [0, 1]], portanto B = A⁻¹.

Fórmula para 2×2: se M = [[a, b], [c, d]] e det M = ad − bc ≠ 0,
M⁻¹ = (1/det M)·[[d, −b], [−c, a]].
Para A: det A = 2·1 − 1·1 = 1  →  A⁻¹ = [[1, −1], [−1, 2]].

Rotação de 90°: R = [[0, −1], [1, 0]] aplicada a (1, 0) dá (0, 1).`,
  'ml-3#2': `ESCALONAMENTO DE GAUSS PASSO A PASSO
Sistema:  2x + 3y = 12
          4x −  y = 8

Matriz aumentada:
[ 2   3 | 12 ]
[ 4  −1 |  8 ]

L₂ ← L₂ − 2·L₁:
[ 2   3 | 12 ]
[ 0  −7 | −16 ]

Da segunda linha: −7y = −16  →  y = 16/7 ≈ 2,2857.
Substituindo na primeira: 2x + 3·(16/7) = 12  →  2x = 84/7 − 48/7 = 36/7  →  x = 18/7 ≈ 2,5714.

Verificação: 2·(18/7) + 3·(16/7) = (36 + 48)/7 = 84/7 = 12. Confere.
4·(18/7) − 16/7 = (72 − 16)/7 = 56/7 = 8. Confere.`,
  'ml-3#4': `REGRA DE CRAMER E CLASSIFICAÇÃO DE SISTEMAS 2×2
Sistema: a·x + b·y = e;  c·x + d·y = f.
Determinante principal: D = a·d − b·c.
Se D ≠ 0, há solução única:
x = Dₓ/D, com Dₓ = e·d − b·f;
y = D_y/D, com D_y = a·f − e·c.

Exemplo: 2x + 3y = 12; 4x − y = 8.
D = 2·(−1) − 3·4 = −2 − 12 = −14.
Dₓ = 12·(−1) − 3·8 = −12 − 24 = −36  →  x = −36/−14 = 18/7.
D_y = 2·8 − 12·4 = 16 − 48 = −32   →  y = −32/−14 = 16/7.

Se D = 0: o sistema é impossível (retas paralelas distintas) ou indeterminado
(retas coincidentes). Exemplo impossível: x + y = 3 e 2x + 2y = 8 (D = 0 e equações incompatíveis).`
};

let out = {};
for (const [key, html] of Object.entries(D)) {
  let i = 0;
  let s = html.replace(/<pre>[\s\S]*?<\/pre>/g, (m) => {
    const idx = i++;
    const rep = R[key + '#' + idx];
    return rep ? `<pre>${rep}</pre>` : m;
  });
  out[key] = s;
}

// Substituições de texto (notas e parágrafos) que citavam programação
const FIX = [
  [/com exemplos resolvidos e código que reproduz cada cálculo\./g, 'com exemplos resolvidos passo a passo e demonstrações comentadas.'],
  [/Em código: inteiros exatos, floats aproximados e, para dinheiro, centavos inteiros\./g, 'Em medições práticas, distinguimos números exatos (contagens e frações) de aproximações decimais úteis para comparar grandezas.'],
  [/Em código, o computador aplica exatamente essa precedência\./g, 'A mesma precedência vale para qualquer expressão algébrica: primeiro resolvemos parênteses, depois potências e raízes, em seguida multiplicações e divisões, e por fim somas e subtrações.'],
  [/É por isso que 2¹⁰ = 1024 vive na computação \(Bytes\/KBs\)\./g, 'É por isso que 2¹⁰ = 1.024 aparece naturalmente em problemas de crescimento exponencial e de combinatoração.'],
  [/<div class="tip">💡 Em programação,[\s\S]*?<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> na matemática, a potenciação é uma operação bem definida: aⁿ = a·a·…·a (n fatores). A notação 2^10 é apenas uma forma textual de escrever 2¹⁰; nunca a confunda com a multiplicação 2 × 10 = 20.</div>'],
  [/<div class="tip">⚠ Atenção à armadilha da divisão inteira:[\s\S]*?<\/div>/g, '<div class="tip">⚠ <strong>Atenção:</strong> em matemática, 7 ÷ 2 = 3,5 = 7/2, sem truncamento. A divisão por zero não está definida: não existe número real x tal que 0·x = 7. Antes de dividir por uma expressão, verifique se ela pode se anular.</div>'],
  [/além do perigo do ponto flutuante no código\./g, 'e das relações entre frações, decimais e porcentagens.'],
  [/O mesmo algoritmo aparece em praticamente todo software que trabalha com frações\./g, 'O mesmo raciocínio de divisões sucessivas permanece válido para quaisquer inteiros positivos.'],
  [/<div class="tip">💡 Em código, cuidado com ponto flutuante:[\s\S]*?<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> as frações com denominador 10, 100 ou 1.000 têm expansão decimal exata, mas 1/3 e 2/3 geram dízimas periódicas. Na matemática exata, trabalhe com frações irredutíveis: elas evitam qualquer arredondamento.</div>'],
  [/A linguagem de/g, 'A linguagem matemática das'],
  [/e até conversão de unidades — é sempre a mesma estrutura\./g, 'e conversão de unidades — é sempre a mesma estrutura.'],
  [/exatamente as ferramentas que aparecem em termômetro, saldo bancário, física e computação\./g, 'exatamente as ferramentas que aparecem em termômetros, saldos bancários, física e geometria analítica.'],
  [/Em código, \|x\| é a função abs\(\)\./g, 'Em símbolos, |x| ≤ 5 equivale a −5 ≤ x ≤ 5: uma desigualdade modular se traduz sempre em duas desigualdades simultâneas.'],
  [/<div class="tip">💡 Em computação, notação científica é onipresente:[\s\S]*?<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> a notação científica é uma forma padronizada de escrever números extremos: a × 10ⁿ, com 1 ≤ |a| < 10 e n inteiro. Ela preserva a ordem de grandeza e facilita comparações e operações.</div>'],
  [/e como tudo isso se traduz em código simbólico\./g, 'e como tudo isso se combina em expressões algébricas.'],
  [/Programadores fazem exatamente isso: variáveis guardam valores, expressões computam resultados\./g, 'Na álgebra, letras representam números e expressões representam operações sobre eles: é a mesma ideia de generalizar um padrão em vez de repetir cálculos isolados.'],
  [/Em código, domínio é o contrato da função: que entradas ela aceita, com que garantias de saída\./g, 'O domínio é parte essencial da definição: antes de calcular f(x), pergunte quais valores de x tornam a expressão bem definida.'],
  [/complexidade de algoritmos \(log₂ n\) vivem aqui\./g, 'crescimento de populações e escalas logarítmicas vivem aqui.'],
  [/<div class="tip">💡 Em código, funções são exatamente esse conceito:[\s\S]*?<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> uma função é uma regra que associa cada elemento do domínio a um único elemento do contradomínio. Reconhecer domínio, imagem e lei de formação é o que permite comparar funções e modelar fenômenos.</div>'],
  [/<div class="tip">💡 Geometria analítica é a ponte entre álgebra e desenho — e a base de toda computação gráfica\. Sem coordenadas e equações de curvas, não existe render 3D, GPS ou CAD\.<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> a geometria analítica é a ponte entre álgebra e desenho. Com coordenadas, cada figura ganha uma equação e cada equação revela uma forma — é assim que se estudam circunferências, parábolas, elipses e retas com o rigor da álgebra.</div>'],
  [/Em código, math\.sin já faz isso internamente — mas o programador deve saber/g, 'A redução ao primeiro giro simplifica qualquer cálculo trigonométrico: basta conhecer os valores dos ângulos de 0° a 360° e aplicar simetrias.'],
  [/<div class="tip">⚠ O erro silencioso nº 1 em código:[\s\S]*?<\/div>/g, '<div class="tip">⚠ <strong>Atenção:</strong> as funções trigonométricas elementares sen, cos e tan são definidas para ângulos expressos em radianos na maioria dos teoremas do cálculo (limites, derivadas, séries). Converta sempre graus para radianos quando necessário: 90° = π/2 rad.</div>'],
  [/\(escritas asin\/acos\/atan em código\) respondem à pergunta invertida/g, '(arcsen, arccos e arctg) respondem à pergunta invertida'],
  [/e por que gradient descent, o coração da IA, é derivada aplicada em loop\./g, 'e por que a derivada é a ferramenta central para medir taxas de variação e otimizar funções.'],
  [/Gradient descent é derivada em loop — o motor do aprendizado de máquina\./g, 'A derivada informa a inclinação da curva: onde ela zera, temos candidatos a máximos ou mínimos; o sinal da segunda derivada distingue um caso do outro.'],
  [/É literalmente “aprender com dados”: prior → evidência → posterior, em loop\./g, 'O esquema é sempre o mesmo: crença inicial (prior) → nova evidência → crença atualizada (posterior).'],
  [/Usos:/g, 'Aplicações:'],
  [/<div class="tip">💡 Renderização 3D, física de motores de jogo, recomendação de conteúdo \(similaridade de cosseno\) — tudo é vetores\. Álgebra linear é a língua da computação gráfica e do machine learning\.<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> vetores descrevem deslocamentos, forças, velocidades e campos. O produto escalar mede alinhamento; o produto vetorial produz um novo vetor perpendicular aos dois primeiros, com módulo |a||b| sen θ e direção dada pela regra da mão direita. Essas operações são a base da geometria analítica tridimensional e da física matemática.</div>'],
  [/e por que toda a computação gráfica e toda a IA são, no fundo, multiplicação de matrizes\./g, 'e por que as matrizes são a linguagem natural das transformações lineares.'],
  [/truque que unifica tudo em multiplicação matricial, como fazem GPUs\./g, 'truque que unifica translações e transformações lineares em uma única multiplicação matricial em coordenadas homogêneas.'],
  [/<div class="tip">💡 Multiplicação de matrizes é a operação mais otimizada da computação \(BLAS nas CPUs, tensor cores nas GPUs\)\. Por isso a IA funciona: tudo se reduz a matmul em escala gigante e paralela\.<\/div>/g, '<div class="tip">💡 <strong>Nota do professor:</strong> a multiplicação de matrizes foi definida para representar a composição de transformações: (AB)v = A(Bv). Essa regra de linha por coluna é o que dá coerência à álgebra linear e permite encadear rotações, projeções e mudanças de base.</div>'],
  [/É o algoritmo que todo software usa \(LU, QR são refinamentos\)\. Para 2×2, Cramer é rival rápido: x = det\(Aₓ\)\/det\(A\), trocando a coluna dos coeficientes pela coluna b\./g, 'É o método clássico de eliminação de Gauss, base para a decomposição LU. Para 2×2 e 3×3, a regra de Cramer oferece uma alternativa direta: x = det(Aₓ)/det(A), substituindo a coluna dos coeficientes de x pela coluna dos termos independentes.'],
  [/Girar 90°:[\s\S]*?como fazem GPUs\./g, 'Girar 90°: R = [[0, −1], [1, 0]] leva (1, 0) em (0, 1) e (0, 1) em (−1, 0). Escalar multiplica coordenadas; se os fatores forem diferentes, a deformação é anisotrópica. O cisalhamento inclina o espaço: S = [[1, k], [0, 1]] leva (x, y) em (x + ky, y). Para incluir translações, usam-se coordenadas homogêneas (terceira coordenada igual a 1), o que unifica transformações afins em multiplicações de matrizes 3×3.'],
  [/multiplicando matrizes 4×4 — bilhões de matmuls por segundo na GPU\. E redes neurais\? Camadas são matrizes de pesos multiplicando vetores de entrada: IA[\s\S]*?$/m, ''],
  [/complexidade de algoritmos log₂\(1024\) = 10: achar 1 item entre 1024 custa ~10 perguntas/g, 'escalas logarítmicas: log₂(1024) = 10 porque 2¹⁰ = 1024'],
  [/e a aplicação direta em código de jogo\./g, 'e aplicações geométricas.'],
  [/interpolação linear em gráficos de computador \(lerp\)/g, 'interpolação linear em gráficos e modelos matemáticos'],
  [/Machine learning: gradient descent usa derivadas \(gradientes\) para treinar redes neurais descendo a função de custo\.\s*/g, 'Em problemas de otimização, a derivada indica a direção e a taxa de variação da função: é o ponto de partida para encontrar máximos e mínimos. '],
  [/machine learning/gi, 'modelagem matemática'],
  [/Gradient descent[^.]*\./g, 'A derivada informa a inclinação da curva e permite localizar extremos.'],
  [/redes neurais/gi, 'modelos de otimização'],
  [/Regra de três é o algoritmo mais usado na história do comércio\./g, 'A regra de três é a aplicação mais frequente da proporcionalidade na história do comércio.'],
  [/Bayes é a base do modelo de otimização bayesiano e de todo sistema que atualiza crenças com evidência\./g, 'O teorema de Bayes é a base de qualquer raciocínio que atualiza crenças com evidência.']
];

for (const key of Object.keys(out)) {
  let s = out[key];
  for (const [re, rep] of FIX) s = s.replace(re, rep);
  // limpa resíduos de frases que ficaram pela metade
  s = s.replace(/<p>[^<]*(?:Python|JavaScript|Math\.|console\.|numpy|GPU|matmul|float|BigInt)[^<]*<\/p>/gi, '');
  s = s.replace(/complexidade de algoritmos/g, 'escalas logarítmicas');
  out[key] = s;
}

// Remove parágrafos vazios ou listas quebradas
for (const key of Object.keys(out)) {
  out[key] = out[key].replace(/<p>\s*<\/p>/g, '').replace(/\n{3,}/g, '\n\n');
}

const header = `/* Aulas completas (deep) - Matemática (100% matemática pura: sem JavaScript/Python) */\nconst DEEP_CONTENT_6 = {\n`;
const body = Object.keys(out).map(k => JSON.stringify(k) + ': ' + JSON.stringify(out[k])).join(',\n');
fs.writeFileSync(FILE, header + body + '\n};\n', 'utf8');
console.log('data-deep-6.js limpo:', Object.keys(out).length, 'aulas | tamanho', fs.statSync(FILE).size);
