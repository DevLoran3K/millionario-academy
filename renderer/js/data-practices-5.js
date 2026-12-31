/* ============ PRÁTICAS DE MATEMÁTICA PURA E APLICADA ============
   Receitas do domínio 'matematica' usadas pelos laboratórios dos cursos de
   Matemática e Matemática Aplicada. Todo o material é matemático: equações,
   deduções, tabelas e critérios de verificação — sem JavaScript ou Python.
==================================================================== */

PRACTICAL_RECIPES.push(
  {
    domain: 'matematica', re: /limite|continuidade|derivada|taxa de varia|regra da cadeia|otimizacao com derivada|sequencia|serie/,
    title: 'Seminário de cálculo diferencial — limites, derivadas e taxas', tool: 'Caderno, régua e calculadora',
    goal: 'Calcular limites, derivadas e taxas de variação de <strong>{T}</strong> com dedução justificada, interpretação geométrica e verificação independente.',
    pre: `ROTEIRO — LIMITES E DERIVADAS
1) Função e ponto de estudo: f(x) = ____ ;  a = ____
2) Domínio e comportamento perto de a: tabela de valores pela esquerda e pela direita
   x:   a-0,1   a-0,01   a   a+0,01   a+0,1
   f:   ____    ____    (?)  ____     ____
3) Se houver indeterminação 0/0, fatore ou racionalize antes de substituir
4) Derivada pela definição: f'(x) = limite quando h tende a 0 de [f(x+h) - f(x)] / h
   Desenvolvimento: ____
5) Regras: potência, produto, quociente e cadeia — cite a regra usada em cada linha
6) Interpretação geométrica: f'(a) é o coeficiente angular da reta tangente em (a, f(a))
   Reta tangente: y - f(a) = f'(a) . (x - a)
7) Pontos críticos: resolver f'(x) = 0 e estudar o sinal de f' e de f''
8) Verificação: conferir a derivada por outro método (definição x regra) e a unidade da taxa`,
    steps: [
      ['Identifique a função, o ponto e o tipo de taxa', 'Escreva f(x), o ponto a e o que se pede em <strong>{T}</strong>: limite, derivada em um ponto, função derivada ou taxa relacionada. Por quê: saber se a resposta é um número ou uma função evita confundir f(a) com f\'(a). Como verificar: você distingue claramente valor da função, valor da derivada e lei da derivada.'],
      ['Examine o domínio e tente a substituição direta', 'Verifique se f está definida perto de a e substitua x = a. Se surgir 0/0, ∞/∞ ou outra indeterminação, registre isso antes de manipular a expressão. Por quê: a substituição direta resolve os casos contínuos e revela exatamente onde é preciso fatorar ou racionalizar. Como verificar: a expressão é definida em a ou a indeterminação está explicitamente identificada.'],
      ['Construa a tabela de aproximação pelos dois lados', 'Calcule f(a − h) e f(a + h) para h = 0,1; 0,01; 0,001 e observe para qual valor as duas colunas convergem em <strong>{T}</strong>. Por quê: a definição de limite exige o mesmo comportamento pelos dois lados. Como verificar: as aproximações laterais apontam para o mesmo valor (ou você explica por que o limite não existe).'],
      ['Desenvolva a derivada pela definição', 'Monte o quociente [f(x + h) − f(x)]/h, expanda algebricamente, simplifique o fator h e só então faça h tender a zero. Por quê: a derivada é um limite, e a simplificação é o que elimina a indeterminação 0/0. Como verificar: cada passagem algébrica está escrita e o resultado final não contém h.'],
      ['Aplique as regras de derivação com justificativa', 'Derive a expressão usando potência, produto, quociente ou cadeia, citando a regra em cada linha e comparando com o resultado da definição. Por quê: confrontar os dois caminhos detecta erros de coeficiente e de sinal. Como verificar: os dois métodos produzem a mesma função derivada.'],
      ['Interprete geometricamente e calcule a reta tangente', 'Calcule f(a) e f\'(a), escreva a reta tangente y − f(a) = f\'(a)(x − a) e esboce a curva com a reta e a taxa de variação de <strong>{T}</strong>. Por quê: a derivada é a inclinação da tangente e a taxa instantânea de variação. Como verificar: o esboço mostra a reta tocando a curva em (a, f(a)) com a inclinação calculada.'],
      ['Localize e classifique os extremos', 'Resolva f\'(x) = 0, estude o sinal de f\' em torno de cada ponto crítico e use f\'\' quando possível para classificar máximos e mínimos. Por quê: a derivada organiza a análise do crescimento e da concavidade da função. Como verificar: o quadro de sinais é coerente com o gráfico esboçado e com os limites no infinito.'],
      ['Verifique consistência, unidades e casos-limite', 'Volte ao contexto de <strong>{T}</strong>, confira unidades da taxa, comportamento quando x tende ao infinito e se algum denominador pode se anular. Por quê: uma resposta algebricamente correta pode ser inválida fora do domínio. Como verificar: você escreve a conclusão em cinco linhas com hipóteses, resultado e verificação.']
    ],
    check: [
      'Limite e derivada de <strong>{T}</strong> calculados com domínio e hipóteses explícitos.',
      'Derivada obtida pela definição e confirmada pelas regras de derivação.',
      'Reta tangente e classificação dos pontos críticos coerentes com o esboço do gráfico.',
      'Verificação final com unidades, casos-limite e síntese de cinco linhas.'
    ],
    errors: [
      'Trocar o valor da função f(a) pelo valor da derivada f\'(a) ou esquecer o limite na definição.',
      'Derivar sem verificar se a função é diferenciável no ponto (cantos, descontinuidades).',
      'Errar sinal na regra da cadeia ou esquecer o fator interno ao derivar funções compostas.'
    ]
  },
  {
    domain: 'matematica', re: /integra(l|is)|integracao|primitiva|teorema fundamental|soma de riemann|area sob|tecnicas de integracao/,
    title: 'Seminário de integração — áreas, primitivas e somas de Riemann', tool: 'Caderno quadriculado e calculadora',
    goal: 'Calcular integrais definidas e indefinidas de <strong>{T}</strong> por primitiva e por soma de Riemann, com interpretação geométrica e conferência numérica.',
    pre: `ROTEIRO — INTEGRAIS
1) Integral a estudar: ∫ f(x) dx em [a, b] = ____
2) Antes de integrar: fatorar, simplificar ou identificar substituição/partes/frações parciais
3) Primitiva F(x): ____ ; verificação: F'(x) = f(x)
4) Integral definida: ∫ de a até b de f(x) dx = F(b) - F(a) = ____ - ____ = ____
5) Soma de Riemann com n subintervalos: Δx = (b - a)/n ; x_i = a + i.Δx
   n = 10: S10 = ____ ; n = 100: S100 = ____ ; n = 1000: S1000 = ____
6) Interpretação: área líquida entre o gráfico e o eixo x (regiões abaixo do eixo contam negativo)
7) Conferência: derivar F(x) e comparar com f(x); comparar S_n com o valor exato`,
    steps: [
      ['Reconheça o tipo de integral e simplifique o integrando', 'Antes de escolher a técnica para <strong>{T}</strong>, tente simplificar algebricamente, separar termos ou identificar uma substituição evidente. Por quê: muitos integrandos parecem difíceis apenas porque não foram reescritos na forma adequada. Como verificar: o integrando está na forma mais simples possível e você justifica a técnica escolhida.'],
      ['Escolha a técnica e escreva a substituição', 'Para substituição, defina u = g(x) e du = g\'(x)dx; para integração por partes, escolha u e dv segundo a ordem que simplifica o produto; para frações parciais, decomponha antes de integrar. Por quê: a técnica transforma o problema em uma integral conhecida. Como verificar: a nova integral está escrita completamente em termos de u (ou de frações mais simples), sem misturar variáveis.'],
      ['Determine a primitiva e derive para conferir', 'Calcule F(x) e derive F(x) passo a passo para verificar que F\'(x) = f(x). Por quê: derivar é a prova reversa da integração e denuncia erros de coeficiente. Como verificar: F\'(x) coincide exatamente com o integrando original de <strong>{T}</strong>.'],
      ['Aplique o teorema fundamental do cálculo', 'Calcule F(b) − F(a), tomando cuidado com o sinal quando a > b e com integrais impróprias que exigem limite. Por quê: o teorema conecta área e primitiva, evitando somas infinitas. Como verificar: o valor obtido tem sinal e ordem de grandeza compatíveis com o esboço do gráfico.'],
      ['Aproxime por somas de Riemann e compare', 'Divida o intervalo em n subintervalos iguais, calcule a soma dos retângulos e observe a convergência para o valor exato. Por quê: a soma de Riemann é a definição da integral e mostra o significado de área acumulada. Como verificar: S10, S100 e S1000 aproximam-se monotonicamente do valor exato.'],
      ['Interprete a área líquida e as regiões', 'Esboce f(x) no intervalo, marque os pontos em que o gráfico cruza o eixo x e identifique áreas positivas e negativas. Por quê: a integral definida mede área líquida assinada, não apenas área geométrica. Como verificar: a área líquida calculada é coerente com as regiões do esboço.'],
      ['Trate integrais impróprias e casos-limite', 'Se o intervalo é infinito ou o integrando tem descontinuidade, escreva o limite apropriado e decida convergência comparando com integrais conhecidas. Por quê: nem toda integral imprópria converge, e o critério de comparação evita conclusões apressadas. Como verificar: o limite existe e é finito, ou você demonstra a divergência com justificativa.'],
      ['Escreva a síntese e uma variação', 'Resuma em cinco linhas o método, o resultado exato, a aproximação numérica e a interpretação geométrica de <strong>{T}</strong>; proponha uma variação trocando limites ou integrando. Por quê: a síntese consolida o conceito e a variação testa a transferência. Como verificar: a síntese é clara e a variação é resolvida com os mesmos passos.']
    ],
    check: [
      'Integral de <strong>{T}</strong> resolvida com técnica justificada e primitiva conferida por derivação.',
      'Valor exato via teorema fundamental coerente com a aproximação por somas de Riemann.',
      'Interpretação de área líquida compatível com o esboço e tratamento correto de casos-limite.',
      'Síntese de cinco linhas e variação própria resolvida.'
    ],
    errors: [
      'Esquecer a constante de integração na primitiva indefinida ou trocar os limites de integração.',
      'Aplicar integração por partes sem escolher u e dv de modo a simplificar a nova integral.',
      'Ignorar que a integral definida de uma função negativa resulta em valor negativo (área assinada).'
    ]
  },
  {
    domain: 'matematica', re: /equacao diferencial|equacoes diferenciais|edo|edp|laplace|euler|runge|kutta|serie de fourier|separacao de variaveis|calor|onda/,
    title: 'Seminário de equações diferenciais — modelagem, solução e verificação', tool: 'Caderno, calculadora e tabela de derivadas',
    goal: 'Modelar e resolver equações diferenciais de <strong>{T}</strong>, classificando a equação, encontrando a solução geral e verificando por substituição.',
    pre: `ROTEIRO — EQUAÇÕES DIFERENCIAIS
1) Classificação: ordem ____ ; linear ou não linear ____ ; homogênea ou não homogênea ____
2) Variáveis: y = y(x) ou y = y(t) ; condição inicial y(x0) = y0 = ____
3) Modelo: taxa de variação = ____ ; grandezas e unidades: ____
4) Método escolhido: separação de variáveis / fator integrante / coeficientes a determinar / Laplace
5) Solução geral: y(x) = ____ + C . ____
6) Condição inicial: C = ____ ; solução particular: y(x) = ____
7) Verificação: derivar y(x) e substituir na equação; conferir condição inicial e comportamento limite
8) Interpretação: crescimento/decrescimento, equilíbrio, meia-vida ou regime permanente`,
    steps: [
      ['Classifique a equação e identifique as variáveis', 'Para a equação de <strong>{T}</strong>, registre ordem, linearidade, homogeneidade e variáveis independente e dependente. Por quê: a classificação determina quais métodos são aplicáveis e quais hipóteses precisam ser verificadas. Como verificar: você justifica a classificação e sabe dizer se o método escolhido é válido nesse caso.'],
      ['Traduza o fenômeno em equação e condições iniciais', 'Escreva a lei de variação (proporcionalidade, conservação, lei física) com unidades e a condição inicial y(x₀) = y₀. Por quê: a equação diferencial só representa o fenômeno quando acompanhada das condições que selecionam a solução. Como verificar: cada termo da equação tem a mesma unidade e a condição inicial é compatível com o domínio.'],
      ['Separe variáveis ou encontre o fator integrante', 'Isolde y e x em lados opostos quando possível; para equação linear de 1ª ordem, calcule o fator integrante e^{∫P(x)dx} e multiplique toda a equação. Por quê: a separação e o fator integrante reduzem a equação a integrais diretas. Como verificar: a equação resultante é integrável e não há mistura de variáveis.'],
      ['Integre e escreva a solução geral', 'Calcule as integrais dos dois lados, inclua a constante C e isole y quando possível, indicando o intervalo de validade. Por quê: a família de soluções gerais contém todas as soluções antes de usar a condição inicial. Como verificar: ao derivar implicitamente, você recupera exatamente a equação original.'],
      ['Aplique a condição inicial e determine a solução particular', 'Substitua x₀ e y₀ para encontrar C ou os coeficientes e escreva a solução particular de <strong>{T}</strong>. Por quê: a condição inicial escolhe uma única curva da família de soluções. Como verificar: a solução particular satisfaz a condição inicial e a equação diferencial.'],
      ['Substitua a solução na equação para conferir', 'Derive y(x) uma ou duas vezes conforme a ordem, substitua no lado esquerdo e mostre que o resultado é idêntico ao lado direito. Por quê: a substituição é a prova direta e independente de que a solução está correta. Como verificar: ambos os lados coincidem simbolicamente após simplificação.'],
      ['Analise comportamento limite e estabilidade', 'Estude o sinal de y\', o equilíbrio y = y* e o limite quando x tende ao infinito; no caso de sistemas, verifique autovalores. Por quê: a interpretação qualitativa valida o modelo e revela regimes permanentes. Como verificar: o gráfico esboçado e o limite calculado contam a mesma história.'],
      ['Registre limitações do modelo e variação', 'Explique em que faixa de valores o modelo de <strong>{T}</strong> é razoável e o que mudaria se um parâmetro variasse; proponha uma variação. Por quê: todo modelo é uma simplificação da realidade e reconhecer limites é parte da formação matemática. Como verificar: a síntese de cinco linhas explicita hipóteses, solução, verificação e limitação.']
    ],
    check: [
      'Equação de <strong>{T}</strong> classificada e modelada com hipóteses e unidades coerentes.',
      'Solução geral encontrada pelo método adequado e solução particular ajustada à condição inicial.',
      'Solução verificada por substituição direta na equação diferencial.',
      'Comportamento limite, limitações do modelo e síntese registrados.'
    ],
    errors: [
      'Separar variáveis sem verificar se a solução constante y = c foi perdida na divisão.',
      'Aplicar a condição inicial antes de encontrar a solução geral corretamente.',
      'Esquecer o sinal da constante ao integrar ou trocar a variável dependente e a independente.'
    ]
  },
  {
    domain: 'matematica', re: /matriz|sistema linear|determinante|autovalor|autovetor|transformac(ao|oes) linear(es)?|espaco vetorial|vetor|produto escalar|base|dimensao/,
    title: 'Seminário de álgebra linear — matrizes, sistemas e transformações', tool: 'Caderno quadriculado e régua',
    goal: 'Resolver e interpretar problemas de <strong>{T}</strong> com matrizes, escalonamento, determinantes, autovalores e verificação geométrica.',
    pre: `ROTEIRO — ÁLGEBRA LINEAR
1) Objeto: matriz A (m x n) / sistema Ax = b / transformação T: R^n -> R^m / vetores v, w
2) Dados: A = ____ ; b = ____ ; v = ____ ; w = ____
3) Escalonamento: registrar cada operação elementar (L2 <- L2 - k.L1) e a matriz resultante
4) Posto, nulidade e classificação: posto = ____ ; nulidade = ____ ; solução única / infinitas / nenhuma
5) Determinante e inversa (se quadrada): det(A) = ____ ; A^(-1) = ____ ; verificar A.A^(-1) = I
6) Autovalores: resolver det(A - λI) = 0 -> λ1 = ____ ; λ2 = ____
   Autovetores: resolver (A - λI)v = 0 para cada λ
7) Interpretação geométrica: rotação, escala, cisalhamento, projeção ou reflexão
8) Verificação: substituir a solução em Ax = b e conferir A.v = λ.v`,
    steps: [
      ['Reescreva o problema em linguagem matricial', 'Identifique dimensões de matrizes e vetores e traduza <strong>{T}</strong> para a forma Ax = b, Av = λv ou T(v) = Av. Por quê: a forma matricial organiza os dados e revela quais operações são válidas. Como verificar: as dimensões de cada produto estão compatíveis (colunas de A = linhas de x).'],
      ['Registre a matriz aumentada e escalone', 'Aplique operações elementares de linha — troca, multiplicação por escalar não nulo e substituição por combinação linear — anotando cada passo. Por quê: o escalonamento preserva o conjunto solução e revela posto e pivôs. Como verificar: a matriz final está na forma escalonada e cada operação foi registrada.'],
      ['Classifique o sistema e escreva a solução', 'Compare postos da matriz de coeficientes e da aumentada para decidir entre solução única, infinitas soluções ou nenhuma; use substituição regressiva se necessário. Por quê: a classificação evita conclusões precipitadas em sistemas singulares. Como verificar: a solução substituída em todas as equações originais satisfaz a igualdade.'],
      ['Calcule determinante e inversa quando existirem', 'Para 2×2 use ad − bc; para 3×3 use expansão por cofatores ou eliminação; para inversa, resolva ou aplique a fórmula, checando det ≠ 0. Por quê: o determinante mede o fator de escala de volume e decide invertibilidade. Como verificar: A·A⁻¹ = I e det(A)·det(A⁻¹) = 1.'],
      ['Encontre autovalores e autovetores', 'Resolva a equação característica det(A − λI) = 0, encontre os autovetores para cada λ e normalize quando pedido em <strong>{T}</strong>. Por quê: autovetores são as direções que a transformação apenas escala, sem girar. Como verificar: A·v = λ·v para cada par calculado e autovetores de autovalores distintos são linearmente independentes.'],
      ['Interprete geometricamente a transformação', 'Descreva o efeito de A sobre os vetores da base canônica e sobre o quadrado unitário: escala, rotação, cisalhamento, reflexão ou projeção. Por quê: a intuição geométrica orienta a escolha de bases e explica autovalores. Como verificar: a imagem da base canônica coincide com as colunas de A e a área é multiplicada por |det A|.'],
      ['Verifique com um segundo método', 'Confira o resultado por eliminação e por Cramer (2×2/3×3), por diagonalização ou por substituição direta, conforme o caso. Por quê: dois métodos independentes reduzem a chance de erro algébrico. Como verificar: os resultados coincidem e as condições de existência e unicidade estão citadas.'],
      ['Relacione com aplicações e casos-limite', 'Discuta o que ocorre se det A = 0, se o sistema é homogêneo ou se a matriz é simétrica; relacione <strong>{T}</strong> a uma aplicação real e registre a síntese. Por quê: casos-limite e aplicações revelam a estrutura da álgebra linear. Como verificar: a síntese de cinco linhas explica o método, o resultado e a interpretação.']
    ],
    check: [
      'Problema de <strong>{T}</strong> traduzido em forma matricial com dimensões compatíveis.',
      'Escalonamento registrado passo a passo e classificação correta do sistema.',
      'Determinante, inversa e autovalores/autovetores calculados e verificados.',
      'Interpretação geométrica e síntese de cinco linhas apresentadas.'
    ],
    errors: [
      'Multiplicar matrizes sem conferir se o número de colunas da primeira é igual ao de linhas da segunda.',
      'Concluir que um sistema tem solução única apenas olhando os coeficientes sem verificar a compatibilidade.',
      'Esquecer de normalizar autovetores ou de conferir A·v = λ·v no final.'
    ]
  },
  {
    domain: 'matematica', re: /geometr|trigonometr|triangulo|circunferencia|angulo|seno|cosseno|tangente|coordenadas|distancia|vetores no plano|area|volume|semelhanca/,
    title: 'Seminário de geometria e trigonometria — figura, medida e demonstração', tool: 'Régua, compasso, transferidor e caderno',
    goal: 'Resolver problemas de <strong>{T}</strong> com figura rigorosa, justificativa por congruência/semelhança ou relações métricas e verificação independente.',
    pre: `ROTEIRO — GEOMETRIA E TRIGONOMETRIA
1) Figura: desenhar com instrumentos, nomear vértices, lados, ângulos e medidas conhecidas
2) Dados: ____ ; incógnitas: ____ ; unidades: ____
3) Relações aplicáveis: Pitágoras / semelhança / lei dos senos / lei dos cossenos / área / volume
4) Justificativa: citar o teorema ou critério (AA, LAL, LLL) usado em cada etapa
5) Desenvolvimento: ____
6) Resultado com unidade: ____
7) Verificação independente: outra fórmula, decomposição da figura ou caso limite
8) Síntese: o que a figura mostra e por que a relação escolhida era adequada`,
    steps: [
      ['Desenhe a figura e nomeie todos os elementos', 'Construa a figura de <strong>{T}</strong> com régua e transferidor, marcando ângulos retos, paralelos, medidas e a incógnita; se necessário, trace alturas ou diagonais auxiliares. Por quê: uma figura bem anotada revela relações que o texto esconde. Como verificar: todos os dados do enunciado aparecem na figura e nenhuma medida foi inventada.'],
      ['Identifique o tipo de figura e as relações cabíveis', 'Classifique triângulos, polígonos, circunferências ou sólidos e liste os teoremas aplicáveis (Pitágoras, Tales, semelhança, lei dos senos, lei dos cossenos, áreas e volumes). Por quê: escolher o teorema adequado evita cálculos desnecessários. Como verificar: as hipóteses de cada teorema são satisfeitas pela figura.'],
      ['Justifique semelhanças, congruências ou ângulos', 'Ao usar semelhança ou congruência, cite o critério (AA, LAL, LLL) e escreva as proporções correspondentes na ordem correta dos vértices. Por quê: proporções sem correspondência correta produzem resultados sem sentido. Como verificar: cada lado está na razão correta com seu correspondente e os ângulos coincidem.'],
      ['Desenvolva os cálculos com unidades', 'Substitua os valores nas fórmulas mantendo unidades e arredonde apenas ao final, indicando o valor exato e o aproximado de <strong>{T}</strong>. Por quê: arredondamentos intermediários acumulam erro e a unidade é parte da resposta. Como verificar: as unidades do resultado correspondem à grandeza pedida (comprimento, área ou volume).'],
      ['Verifique por decomposição ou segunda fórmula', 'Confira a área decompondo a figura em triângulos/retângulos, ou o comprimento por outra relação métrica; em trigonometria, confira com sen² + cos² = 1 ou com a calculadora em radianos. Por quê: uma segunda via geométrica ou trigonométrica detecta erros de sinal ou de fator. Como verificar: os dois caminhos chegam ao mesmo valor dentro da aproximação adotada.'],
      ['Analise casos-limite e existência da figura', 'Verifique a desigualdade triangular, a condição de existência de circunferências e o que ocorre quando um ângulo tende a 0° ou 90° ou um lado tende a zero. Por quê: nem todo conjunto de medidas forma uma figura válida. Como verificar: você explica por que a configuração existe ou mostra um contraexemplo.'],
      ['Redija a síntese e uma variação', 'Escreva a solução em cinco linhas — figura, relações, cálculo, verificação e resposta com unidade — e proponha uma variação modificando um dado. Por quê: a síntese organiza o raciocínio geométrico e a variação consolida a transferência. Como verificar: a síntese é autossuficiente e a variação é resolvida corretamente.']
    ],
    check: [
      'Figura de <strong>{T}</strong> desenhada e anotada com todos os dados e a incógnita.',
      'Teoremas e critérios de semelhança/congruência citados com hipóteses verificadas.',
      'Cálculo com unidades correto e resultado exato e aproximado apresentados.',
      'Verificação independente e análise de existência/casos-limite registradas.'
    ],
    errors: [
      'Montar proporções de semelhança sem respeitar a correspondência entre vértices.',
      'Usar medidas de graus na calculadora configurada em radianos (ou vice-versa).',
      'Somar áreas ou volumes com unidades diferentes ou esquecer de elevar a unidade ao quadrado/cubo.'
    ]
  },
  {
    domain: 'matematica', re: /probabilidade|bayes|variave(l|is) aleatori(a|as)|distribuic(ao|oes)|estimacao|intervalo de confianca|teste(s)? de hipotese(s)?|p-valor|regressao|correlacao|estatistica|anova|multivariada|pca|amostragem/,
    title: 'Seminário de probabilidade e estatística — incerteza, evidência e decisão', tool: 'Calculadora, tabela normal e caderno',
    goal: 'Resolver problemas de <strong>{T}</strong> formulando o espaço amostral ou o modelo estatístico, calculando a medida correta e interpretando o resultado com senso crítico.',
    pre: `ROTEIRO — PROBABILIDADE E ESTATÍSTICA
1) Fenômeno e pergunta: ____
2) Modelo: espaço amostral / variável aleatória X / parâmetro de interesse θ = ____
3) Hipóteses ou premissas: independência, mesma distribuição, normalidade, tamanho da amostra n = ____
4) Distribuição e parâmetros: ____ ; média e variância (ou erro padrão): ____
5) Evento ou estatística: P(X em A) / estimador / teste / intervalo de confiança
6) Cálculo: fórmula ____ ; substituição ____ ; resultado ____
7) Interpretação em linguagem clara: o que o número significa no contexto de {T}
8) Verificação: coerência (0 <= P <= 1), ordem de grandeza, simulação mental ou caso-limite`,
    steps: [
      ['Defina o experimento, o espaço amostral e o evento', 'Descreva o fenômeno de <strong>{T}</strong>, liste os resultados possíveis, verifique se são equiprováveis ou atribua probabilidades e identifique o evento de interesse. Por quê: a maioria dos erros em probabilidade vem de contar ou modelar mal o espaço amostral. Como verificar: as probabilidades dos resultados somam 1 e o evento está claramente delimitado.'],
      ['Escolha o modelo probabilístico ou estatístico adequado', 'Decida entre probabilidade condicional, variável aleatória discreta/contínua, distribuição binomial, Poisson, normal ou modelo de regressão, checando as hipóteses de cada um. Por quê: cada distribuição codifica pressupostos sobre o fenômeno e escolher errado invalida o cálculo. Como verificar: você enuncia as hipóteses do modelo e mostra que o contexto as satisfaz.'],
      ['Formule o cálculo ou o teste com notação clara', 'Escreva a quantidade pedida — P(A|B), esperança, variância, intervalo de confiança, estatística de teste ou coeficiente de correlação — antes de substituir números. Por quê: a fórmula explícita orienta a substituição e facilita a conferência. Como verificar: todos os símbolos estão definidos e as unidades ou escalas são coerentes.'],
      ['Execute os cálculos intermediários com organização', 'Calcule primeiro probabilidades, médias, desvios ou tabelas auxiliares, mantendo precisão suficiente e registrando cada etapa de <strong>{T}</strong>. Por quê: a organização reduz erros de substituição e permite localizar falhas rapidamente. Como verificar: cada valor intermediário pode ser recalculado a partir dos dados originais.'],
      ['Interprete o resultado no contexto', 'Traduza o número obtido para uma frase clara: probabilidade condicional não é probabilidade da causa, p-valor não é probabilidade de a hipótese ser verdadeira, correlação não implica causalidade. Por quê: a interpretação correta é tão importante quanto o cálculo. Como verificar: a frase final distingue explicitamente o que foi medido do que não foi.'],
      ['Verifique coerência e casos-limite', 'Confira se a probabilidade está entre 0 e 1, se a variância é não negativa, se o intervalo contém a estimativa e se o resultado faz sentido em casos extremos (n grande, evento impossível, correlação ±1). Por quê: testes de coerência detectam erros de sinal, de denominador e de fórmula. Como verificar: todos os limites matemáticos conhecidos são respeitados.'],
      ['Analise hipóteses, viés e limitações', 'Pergunte se a amostra é representativa, se há dados faltantes, valores atípicos ou variáveis confundidoras, e como isso afetaria a conclusão sobre <strong>{T}</strong>. Por quê: estatística é ferramenta de decisão e exige honestidade sobre as premissas. Como verificar: você lista ao menos uma limitação e explica seu impacto na conclusão.'],
      ['Escreva a síntese e uma variação', 'Resuma em cinco linhas o modelo, o cálculo, a interpretação e a limitação; proponha uma variação (mudar n, a probabilidade prévia ou o nível de confiança) e preveja o efeito. Por quê: prever o efeito de mudanças consolida a compreensão conceitual. Como verificar: a síntese está correta e a previsão é justificada teoricamente.']
    ],
    check: [
      'Espaço amostral, variável ou modelo de <strong>{T}</strong> definidos com hipóteses explícitas.',
      'Cálculo completo, com fórmula, substituição e resultado organizados.',
      'Interpretação correta e distinção entre probabilidade, evidência e causalidade.',
      'Verificação de coerência, limitações e síntese de cinco linhas.'
    ],
    errors: [
      'Confundir P(A|B) com P(B|A) ou ignorar a taxa-base em testes diagnósticos.',
      'Interpretar p-valor como probabilidade de a hipótese nula ser verdadeira.',
      'Concluir causalidade a partir de correlação sem considerar variáveis confundidoras.'
    ]
  },
  {
    domain: 'matematica', re: /combinatoria|contagem|permutacao|combinacao|principio da inclusao|recorrencia|grafo|arvore|dijkstra|fluxo maximo|fluxo em rede|caminhos minimos|caminho minimo|coloracao|bfs|dfs/,
    title: 'Seminário de combinatória e grafos — contar, construir e provar', tool: 'Caderno, lápis de cor e diagramas',
    goal: 'Resolver problemas de <strong>{T}</strong> por contagem organizada ou modelagem em grafos, com justificativa de cada escolha e verificação em casos pequenos.',
    pre: `ROTEIRO — COMBINATÓRIA E GRAFOS
1) Problema: contar ____ / encontrar caminho, árvore, emparelhamento ou coloração em ____
2) Modelo: conjunto, sequência, permutação, combinação, recorrência ou grafo G = (V, E)
3) Dados: |V| = ____ ; |E| = ____ ; grau dos vértices: ____ ; restrições: ____
4) Estratégia: princípio multiplicativo / aditivo / inclusão-exclusão / bijeção / indução / algoritmo
5) Desenvolvimento passo a passo: ____
6) Resultado: ____
7) Verificação em caso pequeno: n = 1, 2, 3 ou grafo com 3-4 vértices -> ____
8) Prova de que a contagem ou o algoritmo cobre todos os casos: ____`,
    steps: [
      ['Modele o problema com precisão', 'Decida se <strong>{T}</strong> pede contagem de arranjos, seleção de subconjuntos, recorrência ou propriedade de um grafo; defina vértices, arestas e restrições. Por quê: escolher o modelo certo é metade da solução e evita contar objetos errados. Como verificar: cada objeto do enunciado corresponde a exatamente um objeto do modelo.'],
      ['Divida o problema em casos mutuamente exclusivos', 'Separe por tamanho, posição, presença de um elemento especial ou estrutura do grafo, garantindo que os casos não se sobreponham e cubram tudo. Por quê: a contagem correta exige partição do conjunto de possibilidades. Como verificar: você explica por que todo objeto cai em exatamente um caso.'],
      ['Aplique os princípios de contagem ou as relações do grafo', 'Use princípio multiplicativo para etapas sucessivas, aditivo para alternativas, combinações/permutações quando a ordem importa ou não, e relações como grau = 2|E| ou soma de graus. Por quê: cada princípio traduz uma estrutura lógica precisa. Como verificar: as fórmulas usadas respeitam se a ordem importa e se há repetição.'],
      ['Desenvolva a recorrência ou o algoritmo passo a passo', 'Se houver recorrência, encontre os casos-base e a relação de recorrência; se for grafo, execute BFS/DFS/Dijkstra/Kruskal registrando a ordem de visita e as distâncias. Por quê: o registro passo a passo torna o raciocínio auditável e revela erros. Como verificar: cada passo respeita a definição e o resultado parcial é coerente.'],
      ['Teste em casos pequenos e procure padrão', 'Calcule manualmente n = 1, 2, 3, 4 ou desenhe o grafo com poucos vértices e compare com a fórmula geral de <strong>{T}</strong>. Por quê: casos pequenos revelam erros de fórmula e ajudam a conjecturar a expressão correta. Como verificar: a fórmula coincide com a contagem manual em todos os casos pequenos testados.'],
      ['Verifique sobreposição, casos esquecidos e limites', 'Confira se o princípio da inclusão-exclusão foi aplicado corretamente, se objetos simétricos foram contados uma única vez e se as hipóteses do teorema de grafos são satisfeitas. Por quê: contar duas vezes ou esquecer casos são os erros mais frequentes. Como verificar: você justifica a ausência de sobreposição e exaustão dos casos.'],
      ['Apresente a prova ou a justificativa de otimalidade', 'Para contagens, explique por que a fórmula cobre todos os objetos; para algoritmos de grafos, justifique por que o caminho/árvore/coloração encontrado é ótimo. Por quê: em matemática discreta, a justificativa é parte da resposta. Como verificar: a prova cita as hipóteses e não apenas exemplos.'],
      ['Escreva a síntese e uma variação', 'Resuma em cinco linhas modelo, estratégia, resultado e verificação; proponha uma variação removendo uma restrição ou mudando um parâmetro de <strong>{T}</strong>. Por quê: generalizar consolida o aprendizado. Como verificar: a síntese é clara e a variação é resolvida com adaptação justificada.']
    ],
    check: [
      'Problema de <strong>{T}</strong> modelado corretamente e casos mutuamente exclusivos definidos.',
      'Contagem, recorrência ou algoritmo desenvolvido com todos os passos registrados.',
      'Verificação em casos pequenos e justificativa de exaustão/otimalidade.',
      'Síntese de cinco linhas e variação proposta.'
    ],
    errors: [
      'Usar permutação quando a ordem não importa (ou combinação quando importa).',
      'Contar duas vezes objetos que pertencem a mais de um caso sem usar inclusão-exclusão.',
      'Aplicar Dijkstra com pesos negativos ou BFS para caminhos ponderados, ignorando as hipóteses do algoritmo.'
    ]
  },
  {
    domain: 'matematica', re: /teoria dos numeros|divisibilidade|primo|congruencia|rsa|criptografia|logica matematic|demonstracao|inducao|quantificador|conjunto|proposicao|curva eliptica/,
    title: 'Seminário de números e lógica — da conjectura à demonstração', tool: 'Caderno e calculadora',
    goal: 'Investigar e demonstrar propriedades de <strong>{T}</strong> com linguagem lógica correta, exemplos, contraexemplos e prova completa.',
    pre: `ROTEIRO — NÚMEROS E LÓGICA
1) Afirmação a investigar: ____ (quantificadores: para todo / existe)
2) Domínio de discurso: inteiros, primos, inteiros módulo n, conjuntos ou proposições
3) Exploração: testar casos pequenos e registrar padrão ou contraexemplo
4) Estratégia de prova: indução / contradição / contrapositiva / casos / construção direta
5) Base da indução (se aplicável): n = ____ ; verificação: ____
6) Passo indutivo: hipótese para n = k -> tese para n = k + 1 ; desenvolvimento: ____
7) Conclusão: a afirmação é verdadeira ou falsa? Se falsa, contraexemplo: ____
8) Verificação: cada passo lógico é consequência válida das premissas`,
    steps: [
      ['Formalize a afirmação com quantificadores e domínio', 'Traduza <strong>{T}</strong> para uma sentença precisa usando “para todo”, “existe”, “se… então” e defina o universo (inteiros, primos, conjuntos, inteiros módulo n). Por quê: ambiguidade de quantificadores é a principal fonte de demonstrações inválidas. Como verificar: a negação da afirmação está escrita corretamente e o domínio de cada variável está claro.'],
      ['Explore casos pequenos e procure padrões ou contraexemplos', 'Teste n = 1, 2, 3, 4, 5, calcule primos, divisores, congruências ou tabelas-verdade e registre regularidades e exceções. Por quê: exemplos orientam a conjectura, e um único contraexemplo refuta uma afirmação universal. Como verificar: todos os casos testados estão escritos e você sabe distinguir exemplo de prova.'],
      ['Escolha a estratégia de demonstração adequada', 'Considere prova direta, contrapositiva, contradição, indução matemática, análise de casos, princípio da casa dos pombos ou construção explícita. Por quê: cada estratégia se adapta melhor a um tipo de conclusão (existência, universalidade, impossibilidade). Como verificar: a estratégia escolhida é compatível com a forma lógica da afirmação.'],
      ['Desenvolva a base e o passo da indução (quando usar)', 'Na indução, prove o caso-base P(n₀) e, supondo P(k) verdadeira para k ≥ n₀, deduza P(k+1) por álgebra ou propriedades dos inteiros. Por quê: os dois passos juntos cobrem todos os naturais a partir de n₀. Como verificar: o passo indutivo usa explicitamente a hipótese de indução e não apenas repete a afirmação.'],
      ['Verifique a validade de cada inferência lógica', 'Em cada linha da prova, confira se a conclusão segue das premissas anteriores por definição, teorema já demonstrado ou regra de inferência válida. Por quê: um único passo inválido invalida toda a demonstração. Como verificar: você consegue justificar cada passagem sem apelar a exemplos.'],
      ['Trate a aritmética modular e os casos de divisibilidade', 'Para congruências, reduza os cálculos módulo n, justifique inversos multiplicativos (quando mdc = 1) e use o algoritmo de Euclides para o MDC. Por quê: a aritmética modular simplifica potências e equações diofantinas. Como verificar: cada congruência é equivalente à anterior e a solução satisfaz a equação original.'],
      ['Analise a afirmação oposta ou um caso-limite', 'Se a afirmação for falsa, exiba um contraexemplo explícito; se verdadeira, verifique o que acontece no limite (n = 0, n = 1, módulo composto, conjunto vazio). Por quê: casos-limite testam a robustez da prova e revelam hipóteses necessárias. Como verificar: o caso-limite é analisado separadamente e não contradiz a conclusão.'],
      ['Escreva a síntese e uma generalização', 'Resuma em cinco linhas afirmação, estratégia, prova e conclusão; proponha uma generalização ou variação de <strong>{T}</strong> e indique se ela é verdadeira. Por quê: formular novas conjecturas é o coração da matemática. Como verificar: a síntese é rigorosa e a generalização vem acompanhada de justificativa ou contraexemplo.']
    ],
    check: [
      'Afirmação de <strong>{T}</strong> formalizada com quantificadores e domínio explícitos.',
      'Exploração de casos pequenos e escolha justificada da estratégia de prova.',
      'Demonstração completa, com base e passo indutivo ou argumento direto válidos.',
      'Contraexemplo/caso-limite e síntese de cinco linhas registrados.'
    ],
    errors: [
      'Demonstrar apenas com exemplos: exemplos confirmam, mas não provam uma afirmação universal.',
      'Na indução, esquecer o caso-base ou usar a tese no lugar da hipótese de indução.',
      'Trocar o domínio de discurso ou negar incorretamente uma proposição com quantificadores.'
    ]
  },
  {
    domain: 'matematica', re: /juros|vpl|tir|amortizacao|payback|inflacao|matematica financeira|investimento|valor presente|anuidade/,
    title: 'Seminário de matemática financeira — valor do dinheiro no tempo', tool: 'Calculadora e planilha de papel',
    goal: 'Resolver problemas de <strong>{T}</strong> transformando fluxos de caixa em valor presente, comparando alternativas e verificando a decisão por critérios matemáticos.',
    pre: `ROTEIRO — MATEMÁTICA FINANCEIRA
1) Dados: capital C = ____ ; taxa i = ____ % ao ____ ; prazo n = ____ períodos
2) Conversão de taxas: taxa equivalente no período do fluxo = (1 + i)^(1/k) - 1 = ____
3) Fórmula: juros compostos M = C(1 + i)^n / VPL / TIR / amortização
4) Fluxo de caixa (em ordem): período 0: ____ ; 1: ____ ; 2: ____ ; ... ; n: ____
5) Valor presente de cada fluxo: VP_k = FC_k / (1 + i)^k = ____
6) Soma dos valores presentes: VPL = ____ ; decisão: aceitar se VPL > 0
7) TIR: taxa que anula o VPL = ____ ; comparar com a taxa mínima de atratividade
8) Verificação: conferir unidades de tempo, sinal dos fluxos e sensibilidade a variações de i`,
    steps: [
      ['Organize os dados e converta as unidades de tempo', 'Liste capital, taxa, prazo e fluxos de caixa de <strong>{T}</strong> com a mesma unidade temporal (mês, ano) e converta taxas quando necessário por (1 + i_eq) = (1 + i)^(1/k). Por quê: misturar taxas mensais com prazos anuais é o erro mais comum em finanças. Como verificar: todos os prazos estão na mesma unidade da taxa e a taxa equivalente foi demonstrada.'],
      ['Escolha o regime e escreva a fórmula aplicável', 'Decida entre juros simples e compostos, valor presente líquido, anuidade, sistema de amortização ou TIR, e escreva a fórmula antes de substituir. Por quê: cada conceito responde a uma pergunta diferente sobre o valor do dinheiro no tempo. Como verificar: a fórmula corresponde ao tipo de fluxo (único, periódico ou variável) descrito no enunciado.'],
      ['Desenhe a linha do tempo dos fluxos de caixa', 'Coloque cada entrada e saída no período correto, com setas para cima (entradas) e para baixo (saídas), incluindo o período zero. Por quê: a linha do tempo materializa o valor do dinheiro no tempo e evita esquecer fluxos. Como verificar: o número de fluxos e seus períodos coincide com o enunciado de <strong>{T}</strong>.'],
      ['Desconte cada fluxo para o valor presente', 'Calcule VP = FC/(1 + i)^k para cada fluxo e some os valores presentes, tratando entradas como positivas e saídas como negativas. Por quê: só é possível comparar valores em datas diferentes depois de trazê-los à mesma data. Como verificar: cada VP é recalculado individualmente e o total confere com a soma.'],
      ['Interprete o VPL, a TIR ou a prestação', 'Se VPL > 0, o projeto cria valor à taxa exigida; se VPL < 0, destrói; a TIR é a taxa que zera o VPL e deve ser comparada à taxa mínima de atratividade. Por quê: o número isolado não decide nada sem o critério de comparação. Como verificar: a conclusão cita o critério e explica o significado econômico do resultado.'],
      ['Analise sensibilidade e casos-limite', 'Recalcule o VPL ou a prestação para uma taxa maior e menor, prazo diferente ou entrada/saída inesperada; verifique o comportamento quando i tende a zero. Por quê: decisões financeiras são sensíveis a taxa e prazo. Como verificar: você descreve como o resultado muda e em que condições a decisão se inverte.'],
      ['Confira sinais, arredondamentos e consistência', 'Verifique se os sinais dos fluxos estão coerentes, se os arredondamentos foram feitos só no final e se o total de pagamentos faz sentido frente ao capital inicial. Por quê: erros de sinal ou de arredondamento alteram a decisão. Como verificar: a soma das amortizações e juros reconstitui o saldo devedor e o VPL de fluxos conhecidos confere.'],
      ['Escreva a síntese e uma variação', 'Resuma em cinco linhas dados, método, resultado, critério de decisão e limitação; proponha uma variação alterando a taxa ou o prazo de <strong>{T}</strong>. Por quê: a síntese consolida a interpretação financeira e a variação testa a transferência. Como verificar: a síntese é clara e a variação é resolvida com os mesmos passos.']
    ],
    check: [
      'Dados e unidades de tempo de <strong>{T}</strong> organizados e taxa convertida corretamente.',
      'Linha do tempo e valor presente de cada fluxo calculados sem erros de sinal.',
      'Critério de decisão (VPL/TIR/prestação) interpretado corretamente.',
      'Análise de sensibilidade e síntese de cinco linhas registradas.'
    ],
    errors: [
      'Somar fluxos de períodos diferentes sem descontá-los à mesma data.',
      'Usar taxa nominal como se fosse efetiva ou misturar taxa mensal com prazo anual.',
      'Interpretar VPL negativo como “prejuízo contábil” em vez de destruição de valor frente à taxa exigida.'
    ]
  },
  {
    domain: 'matematica', re: /modelagem|modelos matematicos|modelo matematico|simulacao|sensibilidade|programacao linear|simplex|dualidade|gradiente|newton|kkt|otimizacao|linear e nao linear|multiplicadores de lagrange|metodos numericos|raizes de equacoes|raiz de equacao|interpolacao|integracao numerica|ajuste de curvas|erro de truncamento|convergencia/,
    title: 'Seminário de modelagem e otimização — do enunciado à solução ótima', tool: 'Caderno, régua e calculadora',
    goal: 'Modelar e resolver problemas de <strong>{T}</strong>, identificando variáveis, função objetivo, restrições, método de solução e verificação da optimalidade.',
    pre: `ROTEIRO — MODELAGEM E OTIMIZAÇÃO
1) Variáveis de decisão: x1 = ____ ; x2 = ____ ; domínio (>= 0, inteiro, contínuo)
2) Função objetivo: maximizar ou minimizar f(x) = ____
3) Restrições: ____ (escrever cada uma como igualdade ou desigualdade)
4) Região viável: esboçar no plano (se 2 variáveis) e marcar vértices/curvas de nível
5) Método: vértices / simplex / multiplicadores de Lagrange / KKT / gradiente
6) Solução candidata: x* = ____ ; valor ótimo f(x*) = ____
7) Verificação: restrições satisfeitas? soluções alternativa? condição de otimalidade?
8) Interpretação: o que x* significa no contexto de {T} e como varia com os dados`,
    steps: [
      ['Defina as variáveis de decisão e a unidade de cada uma', 'Escolha símbolos para as decisões de <strong>{T}</strong>, registre o significado e a unidade (quantidade produzida, horas, investimento) e o domínio permitido. Por quê: variáveis bem definidas evitam modelar um problema diferente do enunciado. Como verificar: cada variável tem significado, unidade e domínio explícitos.'],
      ['Formule a função objetivo', 'Traduza o critério de desempenho (lucro, custo, tempo, erro) em uma expressão matemática das variáveis, indicando se é maximização ou minimização. Por quê: sem objetivo claro não existe solução ótima, apenas soluções viáveis. Como verificar: a função objetivo usa as mesmas unidades em todos os termos e corresponde ao que se quer otimizar.'],
      ['Liste todas as restrições e a região viável', 'Converta cada limitação (recurso, demanda, orçamento, balanço) em equação ou inequação; para duas variáveis, desenhe as retas e identifique a região viável. Por quê: a solução ótima só é válida dentro das restrições. Como verificar: cada restrição do enunciado aparece no modelo e a região viável foi esboçada corretamente.'],
      ['Escolha o método de solução adequado', 'Se o modelo é linear com poucas variáveis, avalie os vértices (ou simplex); se há vínculos de igualdade suaves, use multiplicadores de Lagrange; se há desigualdades e complementaridade, verifique as condições de KKT. Por quê: o método deve corresponder à estrutura matemática do problema. Como verificar: as hipóteses do método (linearidade, convexidade, regularidade) são verificadas.'],
      ['Calcule a solução candidata passo a passo', 'Resolva o sistema de condições de otimalidade ou avalie os vértices, registrando as equações intermediárias e os valores da função objetivo em <strong>{T}</strong>. Por quê: o registro permite conferir cada passo e comparar candidatos. Como verificar: a solução satisfaz todas as restrições e o valor da função objetivo foi recalculado.'],
      ['Verifique a optimalidade e compare com alternativas', 'Confirme que não existe solução viável melhor: use convexidade/concavidade, multiplicadores, análise de sensibilidade ou comparação com vértices vizinhos. Por quê: encontrar uma boa solução não é o mesmo que provar que é ótima. Como verificar: você apresenta o argumento de optimalidade ou compara explicitamente com soluções alternativas.'],
      ['Analise sensibilidade e casos-limite', 'Estude o que ocorre se um recurso aumentar, se uma restrição for relaxada ou se um parâmetro variar; verifique se a região viável pode ficar vazia ou ilimitada. Por quê: a sensibilidade mostra quais dados realmente importam na decisão. Como verificar: você quantifica ou descreve o efeito de ao menos uma variação e identifica casos sem solução viável.'],
      ['Interprete a solução e escreva a síntese', 'Explique em linguagem natural o significado da solução ótima de <strong>{T}</strong>, suas hipóteses e limitações, e redija uma síntese de cinco linhas com uma variação. Por quê: o valor da modelagem está na decisão informada, não apenas no número final. Como verificar: a síntese é compreensível para quem não viu os cálculos e a variação é resolvida corretamente.']
    ],
    check: [
      'Variáveis, objetivo e restrições de <strong>{T}</strong> formulados com unidades coerentes.',
      'Região viável e método de solução escolhidos e justificados.',
      'Solução candidata calculada, restrições satisfeitas e optimalidade verificada.',
      'Sensibilidade, interpretação e síntese de cinco linhas registradas.'
    ],
    errors: [
      'Otimizar sem verificar se a solução satisfaz todas as restrições (solução inviável).',
      'Esquecer restrições de não negatividade ou de integralidade das variáveis de decisão.',
      'Afirmar que um ponto é ótimo apenas por ser ponto crítico, sem verificar a natureza (máximo, mínimo ou sela).'
    ]
  },
  {
    domain: 'matematica', re: /historia da matematica|babiloni|grecia|euclides|hilbert|godel|olimpica|invariante|extremo|coloracao|principio da casa dos pombos|problema de olimpiada|geometria olimpica/,
    title: 'Seminário de história e resolução de problemas — método, intuição e rigor', tool: 'Caderno, régua e paciência',
    goal: 'Estudar <strong>{T}</strong> por investigação guiada: compreender o problema, experimentar, conjecturar, provar ou refutar e comunicar a solução com clareza.',
    pre: `ROTEIRO — INVESTIGAÇÃO MATEMÁTICA
1) Problema/contexto histórico: ____ (época, matemáticos, pergunta central)
2) O que é dado e o que é pedido: ____
3) Exploração: casos pequenos, exemplos, desenhos, tentativas e erros registrados
4) Conjectura: ____ (o padrão que parece valer)
5) Estratégia: invariante / extremo / contradição / indução / construção / simetria
6) Prova ou refutação: ____ (contraexemplo se falsa)
7) Conexões: com quais outros temas de {T}? o que mudou na história da matemática?
8) Síntese em 5 linhas e um problema novo inspirado na mesma ideia`,
    steps: [
      ['Compreenda o problema e o contexto histórico', 'Leia o enunciado ou o episódio histórico de <strong>{T}</strong> até conseguir reescrevê-lo em suas palavras, identificando dados, incógnitas e época. Por quê: sem compreensão do problema, qualquer tentativa é chute; o contexto histórico ilumina a motivação das ideias. Como verificar: você explica o problema e sua motivação sem consultar o texto.'],
      ['Experimente com casos pequenos e desenhos', 'Calcule exemplos simples, desenhe figuras, teste valores extremos e registre cada tentativa, inclusive as que falharam. Por quê: a experimentação matemática gera intuição e pistas para a prova. Como verificar: você tem uma tabela ou conjunto de exemplos organizados que ilustram o comportamento.'],
      ['Formule uma conjectura precisa', 'A partir dos experimentos, escreva uma afirmação clara usando quantificadores e domínio, distinguindo o que parece valer sempre do que vale apenas nos exemplos testados. Por quê: conjecturas precisas são o ponto de partida de toda demonstração. Como verificar: a conjectura é falsificável por um caso concreto.'],
      ['Procure uma estratégia de prova ou refutação', 'Considere invariantes, princípio do extremo, casa dos pombos, coloração, indução, contradição ou construção; se encontrar um contraexemplo, a conjectura cai. Por quê: cada estratégia ilumina uma estrutura diferente do problema. Como verificar: você justifica por que a estratégia escolhida se aplica e testa os casos-limite.'],
      ['Desenvolva a prova ou o contraexemplo com rigor', 'Escreva cada passo lógico, cite as hipóteses e propriedades usadas e verifique se não há salto injustificado; no contraexemplo, confira que ele satisfaz todas as hipóteses. Por quê: rigor é o que separa uma conjectura de um teorema. Como verificar: outra pessoa consegue acompanhar a prova linha a linha sem perguntar “por quê aqui?”.'],
      ['Conecte com o contexto histórico e outros temas', 'Explique como o resultado de <strong>{T}</strong> se relaciona a outros conceitos do curso e por que foi importante na história da matemática. Por quê: ver a matemática como construção humana ajuda a entender suas ideias e métodos. Como verificar: você cita ao menos uma conexão conceitual e uma histórica com precisão.'],
      ['Analise generalizações e casos-limite', 'Pergunte se o resultado vale em dimensão maior, com hipóteses mais fracas ou em outro domínio numérico; identifique onde a prova deixa de funcionar. Por quê: generalizar e investigar limites é o trabalho cotidiano do matemático. Como verificar: você explica exatamente qual hipótese é essencial e apresenta um exemplo do que muda sem ela.'],
      ['Comunique a solução e crie um problema novo', 'Redija a solução completa em cinco blocos — problema, ideia central, desenvolvimento, verificação e comentário — e proponha um problema novo inspirado em <strong>{T}</strong>. Por quê: comunicar com clareza é parte do fazer matemático e criar problemas aprofunda a compreensão. Como verificar: a redação é autossuficiente e o novo problema tem solução justificada.']
    ],
    check: [
      'Problema/contexto de <strong>{T}</strong> compreendido, com dados, incógnitas e motivação histórica.',
      'Experimentação registrada e conjectura formulada com precisão.',
      'Prova ou contraexemplo completo, com todos os passos justificados.',
      'Conexões, generalização e síntese de cinco linhas apresentadas.'
    ],
    errors: [
      'Saltar de exemplos para uma conclusão universal sem demonstração.',
      'Usar um contraexemplo que não satisfaz todas as hipóteses do enunciado.',
      'Apresentar a solução sem explicar a ideia central, apenas com cálculos soltos.'
    ]
  },
  {
    domain: 'matematica', re: /funcao|funcoes|dominio|grafico|graficos|afim|quadratica|exponencial|logaritm|polinomio|raiz|equacao|equacoes|inequacao|progressao|pre-calculo|produtos notaveis|fracoes|porcentagem|razao|proporcao/,
    title: 'Seminário de pré-cálculo e álgebra — funções, equações e gráficos', tool: 'Caderno quadriculado, régua e calculadora',
    goal: 'Resolver e interpretar problemas de <strong>{T}</strong> com manipulação algébrica justificada, gráfico coerente e verificação por substituição.',
    pre: `ROTEIRO — ÁLGEBRA E PRÉ-CÁLCULO
1) Expressão, equação ou função: ____ ; domínio: ____
2) Classificação: afim / quadrática / exponencial / logarítmica / polinomial / racional / modular
3) Estratégia: fatoração / Bhaskara / isolar variável / mudança de base / análise de sinal
4) Desenvolvimento algébrico (uma linha por propriedade): ____
5) Solução ou lei da função: ____
6) Gráfico: raízes, vértice, intercepto, assíntotas, crescimento/decrescimento
7) Verificação: substituir a solução na equação original e conferir o domínio
8) Síntese em 5 linhas + uma variação do problema`,
    steps: [
      ['Classifique a expressão e determine o domínio', 'Identifique se <strong>{T}</strong> envolve equação, inequação, função afim, quadrática, exponencial, logarítmica ou modular e determine para quais valores reais a expressão está definida. Por quê: cada família tem método próprio e restrições de domínio (denominador não nulo, radicando não negativo, logaritmando positivo). Como verificar: o domínio está escrito e toda solução encontrada pertence a ele.'],
      ['Reescreva a expressão na forma mais simples', 'Fatore, desenvolva produtos notáveis, simplifique frações algébricas ou isole termos antes de aplicar fórmulas. Por quê: a forma mais simples revela a estrutura do problema e reduz erros de cálculo. Como verificar: cada transformação é uma equivalência justificada e o domínio foi preservado.'],
      ['Escolha e aplique o método de resolução', 'Use isolamento para equações de 1º grau, Bhaskara ou fatoração para quadráticas, propriedades de potências e logaritmos para exponenciais, e interpretação geométrica para módulos. Por quê: alinhar método e estrutura evita cálculos desnecessários. Como verificar: o método foi aplicado passo a passo e as condições de existência foram respeitadas.'],
      ['Estude o sinal e as inequações quando necessário', 'Monte o quadro de sinais dos fatores, analise o discriminante e o coeficiente líder e escreva o conjunto solução em notação de intervalos. Por quê: inequações exigem controle de sinal e atenção às raízes do denominador. Como verificar: valores-teste em cada intervalo confirmam o sinal e a solução final está em intervalos corretos.'],
      ['Esboce o gráfico com pontos-chave', 'Marque raízes, intercepto em y, vértice (se quadrática), assíntotas (se racional/exponencial/logarítmica) e o comportamento nos extremos do domínio. Por quê: o gráfico conecta álgebra e geometria e revela erros de sinal. Como verificar: o esboço é coerente com a tabela de valores e com a lei da função.'],
      ['Verifique por substituição e por um segundo método', 'Substitua a solução na equação original, confira restrições de domínio e, quando possível, resolva por fatoração e por fórmula ou compare com o gráfico. Por quê: a verificação independente detecta raízes estranhas introduzidas por elevações ao quadrado ou simplificações. Como verificar: a solução satisfaz exatamente a equação original e o gráfico confirma o resultado.'],
      ['Analise casos-limite e variações de parâmetros', 'Varie coeficientes (a > 0, a < 0, Δ = 0, base do logaritmo entre 0 e 1) e descreva o efeito no gráfico e nas soluções de <strong>{T}</strong>. Por quê: compreender a família de funções é mais poderoso do que decorar um caso. Como verificar: você prevê corretamente o efeito de cada variação e relaciona com o gráfico.'],
      ['Redija a síntese e proponha uma variação', 'Escreva em cinco linhas classificação, método, solução, gráfico e verificação; proponha uma variação trocando um coeficiente ou sinal. Por quê: a síntese organiza o aprendizado e a variação testa a transferência. Como verificar: a síntese é clara e a variação é resolvida corretamente.']
    ],
    check: [
      'Expressão/função de <strong>{T}</strong> classificada e domínio determinado corretamente.',
      'Método aplicado passo a passo com transformações equivalentes justificadas.',
      'Gráfico esboçado com pontos-chave e coerente com a solução algébrica.',
      'Verificação por substituição, casos-limite e síntese de cinco linhas registrados.'
    ],
    errors: [
      'Elevar ambos os lados ao quadrado e aceitar raízes estranhas sem verificar na equação original.',
      'Esquecer o domínio de logaritmos (argumento positivo) ou dividir por expressão que pode se anular.',
      'Confundir o sinal do coeficiente líder com a concavidade da parábola ou errar o vértice.'
    ]
  }
);
