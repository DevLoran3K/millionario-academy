/* ============ CURSOS EEB / EDUCAÇÃO BÁSICA ============
   Matemática, Português, Ciências, História e Geografia.
================================================ */

const COURSES_EEB = [
{
  id: 'eeb-matematica',
  name: 'Matemática Fundamental (EEB)',
  icon: '🔢',
  tag: '120 aulas · 240 dias',
  category: 'Educação',
  duration: '240 dias',
  desc: 'Os fundamentos que a escola deve dar: aritmética, frações, porcentagem, geometria básica e resolução de problemas.',
  lessons: [
    {
      id: 'em-1', title: 'Aula 1 — Aritmética: as 4 operações bem feitas', minutes: 16,
      videoSearch: 'matematica basica aritmetica aulas',
      content: `
<h2>Por que a aritmética é a base de tudo</h2>
<p>Erro de base se propaga: quem não domina tabuada e transporte erra porcentagem, erra juros, erra obra, erra tudo. Vamos construir a base limpa.</p>
<h2>Adição e subtração: o algoritmo do transporte</h2>
<pre>  347
+ 285
-----
7 dígito: 7+5 = 12 → escreve 2, vai 1
1 dígito: 4+8+1 = 13 → escreve 3, vai 1
2 dígito: 3+2+1 = 6
Resultado: 632

Truque: comece PELO final (direita) — o transporte
sempre "corre" para a esquerda.</pre>
<h2>Multiplicação: decomposição</h2>
<pre>  23 × 4: decomponha em (20+3) × 4 = 80 + 12 = 92

  123 × 45:
     123 × 5  =   615
   123 × 40  =  4920
   -----------
   total     =  5535

Regra: alinhamento por valor posicional (unidade
de baixo, dezena em cima...). Zeros de alinhamento
são a causa nº 1 de erro.</pre>
<h2>Divisão: o inverso</h2>
<pre>156 ÷ 12:
  15 ÷ 12 = 1, resto 3 → desce o 6 → 36
  36 ÷ 12 = 3, resto 0
  Resultado: 13

  100 ÷ 3 = 33, resto 1 → "33 e 1/3"

Teste sempre: quociente × divisor + resto = dividendo
  13 × 12 + 0 = 156 ✅</pre>
<h2>Tabuadas que valem decore (com truques)</h2>
<ul>
<li><strong>7, 8, 9:</strong> as mais esquecidas — 5 min/dia de flashcards até fluir</li>
<li><strong>9:</strong> os dígitos somam 9 (9×2=18: 1+8=9; padrão 1,8/2,7/3,6...)</li>
<li><strong>11 (de 2 a 9):</strong> repete os dígitos (11×7=77, 11×8=88)</li>
<li><strong>Qualquer × 5:</strong> metade × 10 (48×5 = 24×10 = 240)</li>
</ul>
<h2>Prioridade de operações (quem manda)</h2>
<pre>1. Parênteses (de dentro para fora)
2. Potência e raiz
3. × e ÷ (esquerda → direita)
4. + e − (esquerda → direita)

2 + 3 × 4 = 2 + 12 = 14  (NÃO 20!)
(2 + 3) × 4 = 20</pre>
<h2>Exercícios da aula (faça todos)</h2>
<ol>
<li>347 + 285 + 96 = ?</li>
<li>23 × 14 = ?</li>
<li>156 ÷ 12 = ?</li>
<li>100 − 3 × 7 = ?</li>
<li>Um mercado tem 12 caixas com 240 ovos cada. Quantos ovos? Se vender 1.500, quantos sobram?</li>
</ol>
<div class="tip">💡 Rotina de 10 min/dia: 10 operações cronometradas > 2h no fim de semana. Aritmética é muscle memory — repetição curta e constante constrói velocidade E precisão.</div>`
    },
    {
      id: 'em-2', title: 'Aula 2 — Frações e decimais no dia a dia', minutes: 16,
      videoSearch: 'frações decimais matemática básica',
      content: `
<h2>Fração: partes de um todo</h2>
<pre>Pizza cortada em 8: você come 3 = 3/8
  3 = quanto você come (numerador)
  8 = em quantas partes dividiu (denominador)

Valores equivalentes: 1/2 = 2/4 = 4/8 = 0,5 = 50%
  (multiplique/divida cima e baixo pelo mesmo número)</pre>
<h2>As 4 operações com fração</h2>
<pre>SOMA (mesmo denominador): 2/7 + 3/7 = 5/7
SOMA (diferente): a/b + c/d = (ad + cb)/bd
  1/2 + 1/3 = (1×3 + 1×2)/(2×3) = 5/6

MULTIPLICAÇÃO (fácil!): em linha, em coluna
  2/3 × 3/4 = 6/12 = 1/2

DIVISÃO: mantém, inverte, multiplica
  2/3 ÷ 4/9 = 2/3 × 9/4 = 18/12 = 3/2</pre>
<h2>Decimal: a fração de denominador 10</h2>
<pre>0,5 = 5/10 = 1/2
0,25 = 25/100 = 1/4
0,125 = 125/1000 = 1/8

Soma/subtração: ALINHA A VÍRGULA
  2,35 + 1,2 = 3,55  (o 1,2 é 1,20!)
Multiplicação: ignore a vírgula, multiplique,
  conte as casas: 1,2 × 0,5 → 12×5=60 → 0,60
Divisão: iguale as casas do divisor: 1,5 ÷ 0,3 = 15 ÷ 3 = 5</pre>
<h2>Fração ↔ Decimal ↔ Porcentagem</h2>
<pre>1/2 = 0,5 = 50%      1/4 = 0,25 = 25%
1/5 = 0,2 = 20%      3/4 = 0,75 = 75%
1/3 = 0,333... = 33,3%  2/3 = 0,666... = 66,7%

Porcentagem = "por 100": 35% = 35/100 = 0,35</pre>
<h2>Aplicações reais (por que isso importa)</h2>
<ol>
<li><strong>Receita:</strong> a receita é para 4 pessoas, são 6 → multiplique tudo por 6/4 = 1,5</li>
<li><strong>Desconto:</strong> 25% de R$ 200 = 0,25 × 200 = R$ 50 → pagar R$ 150</li>
<li><strong>Reforma:</strong> 2/3 do terreno serão construídos → área total × 2/3</li>
<li><strong>Gasolina:</strong> o tanque está com 1/4, cabem 12 L → tanque cheio = 48 L</li>
</ol>
<h2>Exercícios da aula</h2>
<ol>
<li>1/2 + 1/4 = ?</li>
<li>2/5 × 10/6 = ?</li>
<li>3/4 ÷ 9/8 = ?</li>
<li>0,75 + 1,2 = ?</li>
<li>Uma camisa custa R$ 80 com 15% de desconto. Quanto se paga?</li>
</ol>
<div class="tip">💡 Dica de prova: sempre que a questão falar "metade", "um quarto", "30%", troque na hora pela forma decimal — o cálculo fica mecânico e você não erra mais conversão.</div>`
    },
    {
      id: 'em-3', title: 'Aula 3 — Geometria básica: formas, área e perímetro', minutes: 15,
      videoSearch: 'geometria basica areas perímetros',
      content: `
<h2>Perímetro vs Área (a diferença que confunde)</h2>
<pre>PERÍMETRO = contorno (a "cerca") → soma dos lados (metro)
ÁREA = superfície (o "gramado") → quadrados (m²)

Quarto 3×4 m: perímetro = 14 m, área = 12 m²</pre>
<h2>Fórmulas que resolvem 90% dos problemas</h2>
<pre>QUADRADO (lado l):     P = 4l        A = l²
RETÂNGULO (b × h):     P = 2(b+h)    A = b×h
TRIÂNGULO (base b, alt h): A = (b×h)/2
TRAPÉZIO (bases B,b, alt h): A = (B+b)×h/2
CÍRCULO (raio r):      C = 2πr       A = πr²
  π ≈ 3,14159 (use 3,14 na prática)</pre>
<h2>Teorema de Pitágoras</h2>
<pre>Triângulo RETÂNGULO: a² + b² = c²
  (c = hipotenusa, o lado "inclinado", oposto ao 90°)

Ex: rampa de 13 m apoiada a 5 m da parede:
  altura = √(169 − 25) = √144 = 12 m

Truque: diagonal de quadrado de lado l = l√2</pre>
<h2>Volumes (sólidos)</h2>
<pre>Caixa:   V = c × l × h
Cilindro: V = πr²h   (lata d'água: r=10cm, h=1,5m
         → V = 3,14 × 100 × 150 = 47.100 cm³ ≈ 47 L)
Cone:    V = πr²h/3
Esfera:  V = 4πr³/3</pre>
<h2>Problemas clássicos resolvidos</h2>
<ol>
<li><strong>Quadro de parede:</strong> sala 4×5 m, rodapé de 10 cm de altura → perímetro do quadro = 2×(4+5) = 18 m − cantos... = 17,2 m de moldura (desconte os cantos se necessário)</li>
<li><strong>Tinta:</strong> parede 3×2,5 m com porta 1×2 → área a pintar = 7,5 − 2 = 5,5 m² → 1 litro rende 5 m² → 2 latas (compre 1 a mais para demão)</li>
<li><strong>Ground:</strong> terreno 20×30 m → 600 m²; casa 10×12 = 120 m² → sobram 480 m² de quintal</li>
</ol>
<h2>Unidades (o erro que reprava)</h2>
<pre>1 km = 1.000 m | 1 m = 100 cm = 1.000 mm
1 m² = 10.000 cm² | 1 km² = 1.000.000 m²
1 L = 1 dm³ = 1.000 cm³ = 1.000 mL
1 m³ = 1.000 L

⚠ MISTURAR UNIDADE É O ERRO Nº 1:
  "área em m² com lado em cm" → converta ANTES</pre>
<div class="tip">💡 Desenhe SEMPRE: todo problema de geometria ganha 50% de dificuldade a menos com um rabisco simples e as medidas anotadas. Sem desenho, você chuta; com desenho, você lê.</div>`
    },
    {
      id: 'em-4', title: 'Aula 4 — Proporcionalidade, porcentagem e problemas', minutes: 15,
      videoSearch: 'regra de tres porcentagem problemas matematica',
      content: `
<h2>Razão e proporção</h2>
<pre>Razão: 2:3 (para cada 2 de X, há 3 de Y)
Proporção: 2/3 = 4/6 (duas razões iguais)
Propriedade fundamental: multiplica cruzado
  2/3 = x/9 → 2×9 = 3x → x = 6</pre>
<h2>Regra de três (direta e inversa)</h2>
<pre>DIRETA (mais → mais):
  2 kg custam R$ 30; 5 kg custam x
  2/5 = 30/x → x = 75

INVERSA (mais → menos):
  6 operários levam 10 dias; 4 operários levam x
  6×10 = 4×x → x = 15 dias  (menos gente = mais dias)

Teste de bolso: "se dobrar X, o resultado dobra ou cai pela metade?"</pre>
<h2>Porcentagem: as 3 perguntas</h2>
<pre>1) Quanto é X% de Y?      → 0,X × Y
   20% de 150 = 30

2) A é quanto % de B?     → (A/B) × 100
   30 é quanto % de 150? → 20%

3) A é Y% de quê?         → A ÷ (Y/100)
   30 é 20% de quê? → 150</pre>
<h2>Aumentos e descontos encadeados</h2>
<pre>+10% e depois +10% NÃO é +20%:
  100 → 110 → 121  (efeito real: +21%)
  fator combinado: 1,10 × 1,10 = 1,21

-20% e depois +20% NÃO volta:
  100 → 80 → 96  (perdeu 4%)</pre>
<h2>Juros simples (a porta dos compostos)</h2>
<pre>J = C × i × n   (juros = capital × taxa × tempo)
R$ 1.000 a 2% a.m. por 5 meses: J = 1000×0,02×5 = R$ 100
Monto = C + J = R$ 1.100

(No curso de Finanças você verá o juros COMPOSTO
 que multiplica o patrimônio — a mesma base daqui.)</pre>
<h2>Estratégia para problemas (o método dos 5 passos)</h2>
<ol>
<li><strong>Leia 2x:</strong> uma para entender a história, outra grifando dados</li>
<li><strong>Desenhe/esquematize</strong> a situação</li>
<li><strong>Pergunte:</strong> o que é pedido, exatamente?</li>
<li><strong>Escolha a ferramenta:</strong> proporção? porcentagem? área?</li>
<li><strong>Calcule e SANITIZE:</strong> o resultado faz sentido? (R$ 75 por 5 kg de coisa que 2 kg custaram 30? SIM. R$ 750? NÃO.)</li>
</ol>
<div class="tip">💡 Problema de matemática não é "adivinhação" — é tradução. Quem traduz o português para a equação certa já resolveu 80%.</div>`
    }
  ]
},
{
  id: 'eeb-portugues',
  name: 'Português Fundamental (EEB)',
  icon: '📖',
  tag: '120 aulas · 240 dias',
  category: 'Educação',
  duration: '240 dias',
  desc: 'Leitura, gramática essencial, interpretação de texto e produção — a base da comunicação.',
  lessons: [
    {
      id: 'ep-1', title: 'Aula 1 — Leitura e interpretação de texto', minutes: 15,
      videoSearch: 'interpretacao de texto dicas redacao',
      content: `
<h2>Ler ≠ decodificar</h2>
<p>Ler de verdade é CONVERSAR com o texto: o autor quis quê? Para quem? O que ele esconde? Interpretar é uma habilidade treinável — e é a que mais derruba nota em provas e concursos.</p>
<h2>Os 3 níveis de leitura</h2>
<pre>NÍVEL 1 — O que o texto DIZ (literal):
  fatos, informações explícitas
  "O texto afirma que a taxa subiu 12%"

NÍVEL 2 — O que o texto SIGNIFICA (inferencial):
  conclusões lógicas, causas, consequências
  "a taxa subiu → o preço deve ter impacto em..."

NÍVEL 3 — O que o texto FAZ (crítico):
  intenção do autor, ponto de vista, quem se beneficia
  "o autor usa 'apenas 12%' para gerar indignação"</pre>
<h2>A técnica do/questionamento (6Q)</h2>
<ol>
<li><strong>Quem?</strong> (autor, público-alvo, personagens)</li>
<li><strong>O quê?</strong> (assunto, tese, fatos)</li>
<li><strong>Onde/Quando?</strong> (contexto, época)</li>
<li><strong>Como?</strong> (argumentos, estilo, tom)</li>
<li><strong>Por quê?</strong> (intenção, objetivo)</li>
<li><strong>Para quê?</strong> (efeito no leitor, consequência)</li>
</ol>
<h2>Palavras que revelam a posição do autor</h2>
<pre>Positivas: "felizmente", "avanço", "merecido", "claro que"
Negativas: "infelizmente", "apenas", "mero", "supostamente"
Atenção: o adjetivo escolhido é o OPINIÃO disfarçada
  "reforma necessário" vs "reforma imprescindível"
  "comentou" vs "admitiu" vs "afirmou"</pre>
<h2>Tipos textuais (reconhecer = interpretar)</h2>
<pre>NARRATIVO: conta fatos (tempo, personagens)
DESCRITIVO: pinta cenas (adjetivos, detalhes)
INSTRUTIVO/INSTRUCIONAL: orienta (receita, manual)
EXPOSITIVO: informa/explica (notícia, verbete)
ARGUMENTATIVO: defende ideia (artigo, editorial) ← redação!</pre>
<h2>Treino da aula (faça hoje)</h2>
<ol>
<li>Pegue qualquer notícia de portal. Responda: quem escreveu? Para quem? Qual a intenção?</li>
<li>Circule 3 adjetivos do jornalista e diga se cada um é neutro ou carregado.</li>
<li>Reescreva a manchete com o OPOSTO do viés do autor.</li>
</ol>
<div class="tip">💡 Leitura diária de 20 min (qualquer assunto que você GOSTE) constrói vocabulário e repertório — os dois combustíveis da boa escrita. Texto bom é eco de texto lido.</div>`
    },
    {
      id: 'ep-2', title: 'Aula 2 — Gramática essencial: as 10 regras que resolvem', minutes: 16,
      videoSearch: 'gramatica basica regras portugues',
      content: `
<h2>1. Concordância verbal: verbo concorda com SUJEITO</h2>
<pre>"O aluno AS ESTUDA" → "Os alunos O estudam"
⚠ Sujeito posposto: "Chegou os correios" ❌ → "Chegaram os correios" ✅
⚠ "Haver" no sentido de existir = IMPessoal (sempre singular):
   "Houveram problemas" ❌ → "HOUVE problemas" ✅
⚠ "Fazer" de tempo = impessoal: "Fazem dois anos" ❌ → "FAZ dois anos"</pre>
<h2>2. Concordância nominal: adjetivo concorda com o nome</h2>
<pre>"É proibido entrada" (sem artigo = invariável) ✅
"É proibida A entrada" (com artigo = varia) ✅
"Meio" numeral/adjetivo CONCORDA: "meia hora", "meias laranjas"
"Meio" advérbio (= um pouco) é INVARIÁVEL: "ela está meio cansada"</pre>
<h2>3. Crase: a fusão de a + a</h2>
<pre>"Vou À escola" (a + a escola) ✅
"Volto Às 14h" (a + as horas) ✅
NUNCA: antes de verbo ("a partir"), entre palavras iguais ("cara a cara"), antes de pronome pessoal ("ela")</pre>
<h2>4. Vírgula: a rainha (e os 4 mandamentos)</h2>
<pre>❌ NUNCA entre sujeito e verbo:
   "O aluno, estudou muito." ❌
✅ SEMPRE isolar: aposto, vocativo, intercalada, enumeração
   "Brasília, capital do Brasil, é quente."
   "João, venha cá!"
⚠ Vírgula NÃO substitui "e": "Estudei, e passei" (opcional)
⚠ Antes de "que" restritivo: SEM vírgula</pre>
<h2>5. Porquês: os 4</h2>
<pre>Por que (início/fim de pergunta, ou "pelo qual"):
  "Por que você saiu?" / "Os motivos pelos quais..."
Porque (resposta, causa = "pois"):
  "Sai porque me cansou."
Por quê (antes de pontuação):
  "Você saiu por quê?"
Pois (meio: antes = "porque"; depois = "pois/conclusão"):
  "Estudou; pois passou." → "Estudou, pois passou."</pre>
<h2>6. Mas vs Más | Sets vs Cezes</h2>
<pre>MAS = porém | MÁS = ruins (plural de mau)
SÉIS = verbo ser (forma arcaica de "vós")
SESSÃO = reunião, cine | CESSÃO = ceder
SEDE (cidade/surgir) vs SEDÉ (seda)
CERCA (vedação) | CERCEAR (limitar)
CEIA (refeição)</pre>
<h2>7. Colocação pronominal (onde colocarei... o pronome)</h2>
<pre>PALAVRAS DE "ATRATIVAS" (puxam o pronome ANTES):
  não, nunca, quem, que, quando, já, tudo, sempre...
  "Não ME refiro a isso." ✅
INÍCIO de frase: NUNCA próclise
  "Me refiro..." ❌ → "Refiro-me..." ✅
Futuro/imperfeito: ênclise preferida
  "refir-me-ia" (raro na fala; use a próclise com palavra atrativa)</pre>
<h2>8. Regência: verbos que exigem preposição</h2>
<pre>Assistir A = ver/presenciar: "Assisto AO filme"
Assistir = ajudar: "Assisto O doente"
Visar A = objetivar: "Viso AO sucesso"
Obedecer/desobedecer A: "Obedeça ÀS regras"
Preferir A B A B (nunca "mais do que")
Implicar = acarretar (SEM "em")</pre>
<h2>9. Haver vs Ter</h2>
<pre>TER = posse: "Tenho um carro" ( TER tem plural)
HAVER = existir: "Há três hipóteses" (invariável!)
⚠ "Tem muitos alunos" ❌ (na escrita formal) → "HÁ muitos alunos"</pre>
<h2>10. Ortografia: os 10 que mais caem em prova</h2>
<pre>Exceção (ç) | Privilégio | Previlégio? NÃO: privilégio
Beneficiente? NÃO: beneficente | Gratuito (não "gratuíto")
Ressarcir (com sse) | Suspensão (ss) | Exceção
Minimizar | Desfechar (armar) vs desfazer (desatar)
Há (passar/existir) vs A (distância/futuro):
  "Morei há 10 anos" / "Daqui a 10 anos"
Cem (número) vs Sem (without): "Cem alunos" / "Sem alunos"</pre>
<div class="tip">💡 Não decore a lista inteira: domine as 10 regras acima COM EXEMPLOS. Prova de português testa padrão formal — e padrão formal é previsível.</div>`
    },
    {
      id: 'ep-3', title: 'Aula 3 — Comunicação: falar e escrever bem', minutes: 14,
      videoSearch: 'como se comunicar bem',
      content: `
<h2>Comunicação é competência, não dom</h2>
<p>70% dos problemas de trabalho são de comunicação. Quem escreve e fala bem lidera — literalmente: a habilidade mais correlacionada com promoção em pesquisa de RH.</p>
<h2>Os 4 princípios da clareza</h2>
<ol>
<li><strong>Uma ideia por frase:</strong> frase longa = ideia embaralhada. Corte.</li>
<li><strong>Voz ativa:</strong> "O gerente aprovou o relatório" > "O relatório foi aprovado pelo gerente"</li>
<li><strong>Concreto &gt; abstrato:</strong> "vendas caíram 12% em março" > "houve recessão nas vendas"</li>
<li><strong>Estrutura piramidal:</strong> conclusão primeiro, depois argumentos (não o contrário — isso é drama, não comunicação)</li>
</ol>
<h2>Escrever e-mail profissional (fórmula)</h2>
<pre>Assunto: específico (["Reunião" ❌ → "Reunião de projeto X — quinta 14h" ✅)
Saudação: "Olá, [nome],"
1ª frase: o PORQUÊ do e-mail ("Escrevo para...")
Corpo: fatos em bullets se &gt; 3 itens
Pedido claro: o que, até quando, por quê
Fecho: "Obrigado!" / "Atenciosamente, [nome]"</pre>
<h2>Falar em público: o protocolo anti-nervosismo</h2>
<ol>
<li><strong>Prepare 3 ideias-chave</strong> (não um roteiro — 3 âncoras)</li>
<li><strong>Comece decorado</strong> (os primeiros 30s são os piores; decore a ABERTURA)</li>
<li><strong>Pausa &gt; "éééé":</strong> silêncio transmite confiança; "éééé" transmite pânico</li>
<li><strong>Olhe 3 pessoas</strong> (uma por lado da sala) — não varra com os olhos</li>
<li><strong>Ensaie em voz alta</strong> 2x — o cérebro odeia surpresa</li>
</ol>
<h2>Escuta ativa (a metade esquecida)</h2>
<pre>Técnicas:
  PARAFRASE: "então o que você quer é X?" (confirma)
  PERGUNTAS ABERTAS: "como foi o processo?" (aprofunda)
  SILÊNCIO: conte até 3 antes de responder
  NÃO interrompa: ideia completa primeiro

Efeito: quem é escuchado COOPERA. Communication
  é via de mão dupla — escutar é meio de ser ouvido.</pre>
<h2>Exercícios da aula</h2>
<ol>
<li>Reescreva seu último e-mail de trabalho na fórmula acima (meça: ficou 30% mais curto?)</li>
<li>Grave-se explicando algo que você sabe em 90 segundos. Assista sem se julgar: 1 coisa a melhorar.</li>
<li>Da próxima conversa: faça 1 parafrase ("então o que você quer é...") e perceba a diferença no tom do outro.</li>
</ol>
<div class="tip">💡 Regra dos 3 segundos antes de responder qualquer pergunta difícil: silêncio + pergunta de volta ("o que te fez perguntar isso?") desarma 80% dos constrangimentos.</div>`
    },
    {
      id: 'ep-4', title: 'Aula 4 — Vocabulário e leitura que transforma', minutes: 13,
      videoSearch: 'como ampliar vocabulario leitura',
      content: `
<h2>Vocabulário: o teto da sua comunicação</h2>
<p>Palavras são ferramentas quanto mais você tem, mais precisamente você pensa. "Triste" não descreve o mesmo sentimento que "melancolia", "luto" ou "desânimo" — vocabulário rico = pensamento rico.</p>
<h2>Métodos que funcionam (comprovados)</h2>
<ol>
<li><strong>Leitura diversificada:</strong> 30 min/dia de algo QUE VOCÊ GOSTA (fiction, news, technical — tanto faz). Vocabulário cresce por exposição contextual, não por lista.</li>
<li><strong>Regra dos 5 segundos:</strong> palavras novas que aparecerem 2+ vezes em um texto → anote (caderno/app). Repetição é a "certificação" de que a palavra importa.</li>
<li><strong>Uso imediato:</strong> palavra nova aprendida → use em frase/conversa nas 24h. Sem uso, evapora em 1 semana.</li>
<li><strong>Radicais gregos/latinos:</strong> "philos" (amor) + "sophia" (sabedoria) = filosofia; "bene" (bem) + "dict" (dizer) = bendito/benévolo. Decodifica milhares de palavras.</li>
</ol>
<h2>Palavras que elevam qualquer texto (usadas com moderação)</h2>
<pre>Concede-se que...   (concorda parcialmente)
Outrossim / Ademais (além disso)
Destarte... não: ENTRETANTO (contudo)
Subjacente         (que está por baixo)
Intrínseco         (que pertence à essência)
Empírico           (baseado em experiência)
Parsimônia         (economia de meios)
Serendipidade      (descoberta feliz acidental)</pre>
<h2>O ciclo leitor-escritor</h2>
<pre>LEIA (input) → anote o que mexeu com você
ESCREVA (output) → todo dia, qualquer coisa:
  diário, resumo, comentário, post
  → escrever é PENSAR com prazo
RELEIA o que escreveu daqui a 1 semana
  → você vê seus próprios erros (o professor secreto)</pre>
<h2>Plano de 30 dias (comece hoje)</h2>
<pre>Semana 1: 15 min leitura/dia + 1 palavra nova anotada
Semana 2: 20 min leitura + usar as palavras da semana
Semana 3: 25 min + escrever 1 parágrafo/dia sobre o leu
Semana 4: 30 min + reescrever um texto seu antigo
Resultado: vocabulário +, clareza +, confiança ++</pre>
<div class="tip">💡 O mito do "vocabulário rebuscado": palavras difíceis só valem se foren EXATAS. "Discurso claro com palavras simples" é sinal de domínio; "palavra difícil só pra parecer inteligente" é sinal contrário. Use a ferramenta, não a vitrine.</div>`
    }
  ]
},
{
  id: 'eeb-ciencias',
  name: 'Ciências: Física, Química e Biologia',
  icon: '🔬',
  tag: '120 aulas · 240 dias',
  category: 'Educação',
  duration: '240 dias',
  desc: 'Como o mundo físico funciona: movimento, energia, matéria, células e corpo humano.',
  lessons: [
    {
      id: 'ec-1', title: 'Aula 1 — Física do cotidiano: movimento e energia', minutes: 15,
      videoSearch: 'fisica basica movimento energia',
      content: `
<h2>Grandeza e unidade (o alfabeto da física)</h2>
<pre>Comprimento: metro (m) | Massa: quilograma (kg)
Tempo: segundo (s) | Força: newton (N = kg·m/s²)
Energia/Trabalho: joule (J = N·m) | Potência: watt (W = J/s)</pre>
<h2>Movimento: velocidade e aceleração</h2>
<pre>Velocidade média: v = Δs/Δt (distância/tempo)
  "Fui a 60 km/h" = 60 km a cada hora (MÉDIA!)
Aceleração: a = Δv/Δt (quanto a velocidade varia
  por segundo) — carro 0-100 km/h em 5s ≈ 5,6 m/s²

Movimento uniforme: velocidade constante
Movimento acelerado: velocidade varia (gravidade
  acelera objetos a 9,8 m/s² — independente da massa!
  (no vácuo, pena e martelo caem juntos — Apollo 15))</pre>
<h2>Leis de Newton (as 3 que movem o universo)</h2>
<pre>1ª INÉRCIA: corpo em repouso/movimento continua
  assim, a menos que força atue
  → cinto de segurança: seu corpo continua
    MOVENDO quando o carro para

2ª F = m·a: força = massa × aceleração
  → empurrar carrinho vazio é fácil; cheio, não

3ª AÇÃO E REAÇÃO: toda força tem par
  → foguete: gases empurram para trás,
    foguete vai para frente
    (não é "empurrar o ar" — funciona no vácuo!)</pre>
<h2>Energia: a moeda de tudo</h2>
<pre>ENERGIA CINÉTICA: Ec = m·v²/2
  (dobrou a velocidade → QUADRUPLO de energia:
   por isso acidente a 120 km/h é 4x mais destrutivo
   que a 60... na verdade (120/60)²=4 ✅)

ENERGIA POTENCIAL: Ep = m·g·h
  (água da represa: energia da altura)

CONSERVAÇÃO: energia não se cria nem se destrói,
SÓ TRANSFORMA: elétrica→luz+calor; química→movimento
  (sua comida vira calor + movimento — literalmente)</pre>
<h2>Eletricidade básica</h2>
<pre>Tensão (V) = "pressão" | Corrente (A) = fluxo de cargas
Resistência (Ω): Lei de Ohm: V = R·I
Potência: P = V·I (chuveiro 220V × 20A = 4400W!)
Energia consumida: kWh = potência(kW) × horas
  → 4,4 kW chuveiro 1h/dia = 132 kWh/mês ≈ R$ 100
Contas de luz: cada kW·h ≈ R$ 0,70-0,90 (média 2026)</pre>
<h2>Curiosidades que explicam o mundo</h2>
<ul>
<li>Por que o dia tem 24h? Rotação da Terra (herança babilônica)</li>
<li>Por que o céu é azul? Dispersão de Rayleigh (luz azul espalha mais)</li>
<li>Por que gelo flutua? Água expandida ao congelar (menos densa) — raramente sólidos flutuam no próprio líquido; a vida aquática depende disso</li>
</ul>
<div class="tip">💡 Teste você mesmo: solte uma folha e uma folha AMASSADA da mesma altura — caem juntas (mesmo peso, arrasto diferente). Física do cotidiano é observação + experimento simples, não bala de prata.</div>`
    },
    {
      id: 'ec-2', title: 'Aula 2 — Química do cotidiano: matéria e transformações', minutes: 15,
      videoSearch: 'quimica basica atomos tabelas periodica',
      content: `
<h2>Matéria: os blocos de tudo</h2>
<pre>ÁTOMO: a unidade básica
  próton (+) e nêutron (0) no NÚCLEO
  elétron (-) orbitando (camadas/níveis de energia)
  → número de PRÓTONS define o ELEMENTO (6 = carbono)

MOLECULA: átomos ligados (H₂O = 2 hidrogênio + 1 oxigênio)
SUBSTÂNCIA: matéria com composição fixa
MISTURA: homogeneous (água+sal) ou heterogênea (água+óleo)</pre>
<h2>Tabela periódica: o mapa do universo químico</h2>
<pre>Organizada por número atômico (prótons)
Famílias (colunas) = comportamento similar:
  Grupo 1 (alcalinos): reativos (sódio explode na água)
  Grupo 17 (halogênios): reativos (cloro desinfeta)
  Grupo 18 (gases nobres): ESTÁVEIS (neon não reage —
    por isso brilha em letreiro: elétrons felizes)
Períodos (linhas): camadas de elétrons

Reatividade = "quanto falta/sobra" para estabilidade
  (regra do octeto: 8 elétrons na camada externa)</pre>
<h2>Transformações químicas: reações</h2>
<pre>Combustão: combustível + O₂ → CO₂ + H₂O + calor
  (vela, gás, gasolina, seu metabolismo!)
Rustificação: ferro + O₂ + água → óxido
Fermentação: açúcar + levedura → álcool + CO₂
  (pão, cerveja, iogurte — biotecnologia pré-ciência)
Fotossíntese: CO₂ + H₂O + luz → glicose + O₂
  (toda a vida na Terra depende dessa reação)</pre>
<h2>Ácidos e bases: a escala de pH</h2>
<pre>pH 0-14 (7 = neutro):
  &lt;7 ÁCIDO: limão (2), vinagre (3), café (5),
    estômago (1,5 — digere metal! com proteção)
  >7 BASE: sabão (9-10), água do mar (8),
    detergentes, bicarbonato (8-9)
  ←→ neutro: água pura (7), sangue (7,35-7,45!)

Indicadores: repolho roxo cozido = pH caseiro
  (muda de cor com ácido/base — laboratório de cozinha)</pre>
<h2>Química que decide sua vida</h2>
<ul>
<li><strong>Alimentos:</strong> proteína (aminoácidos), carboidrato (energia), gordura (densa), vitamina/mineral (cofatores) — nada de "detox": fígado e rim JÁ fazem isso</li>
<li><strong>Medicamentos:</strong> analgésico age em receptor de dor; antibiótico mata BACTÉRIA (vírus = gripe? NÃO — por isso antibiótico não cura gripe)</li>
<li><strong>Limpeza:</strong> sabão dissolve gordura (molécula com "cabeça" polar e "cauda" apolar — emulsifica); água sanitária (hipoclorito) oxida sujeira/micróbio</li>
<li><strong>Clima:</strong> CO₂ absorve calor irradiado pela Terra — efeito estufa natural mantém +15°C (sem ele: -18°C); o EXCESSO de CO₂ aquece +1,2°C desde 1850</li>
</ul>
<h2>Segurança química doméstica</h2>
<pre>⚠ NUNCA misture: água sanitária + vinagre/amoniaco
  → gás CLORO (tóxico, hospital imediato!)
⚠ Rotular tudo que transfere (receipe de vidro sem
  rótulo = acidente futuro)
⚠ Ventilar ao usar qualquer produto químico</pre>
<div class="tip">💡 A química está em TODA decisão sua: o que come, o que lava, o que compra (rótulo = lista de substâncias). Ler rótulo é literacia química aplicada — 5 segundos que valem saúde.</div>`
    },
    {
      id: 'ec-3', title: 'Aula 3 — Biologia: células, corpo e vida', minutes: 15,
      videoSearch: 'biologia basica celula corpo humano',
      content: `
<h2>A célula: a unidade da vida</h2>
<pre>TODOS os seres vivos são feitos de células
  (bactéria = 1 célula; você = ~37 TRILHÕES)

Partes principais:
  MEMBRANA: a "porta" (controla o que entra/sai)
  NÚCLEO: o "gerente" (DNA = manual de instruções)
  MITOCÔNDRRIA: a "usina de energia" (respiração celular)
  RIBOSSOMO: a "impressora 3D" (faz proteínas)
  CITOSOL + ORGANELOS: o "citoplasma" onde tudo rola

Plantas têm extra: CLOROPLASTO (fotossíntese)
  e parede celular (rígida — por que planta não desaba)</pre>
<h2>DNA: o manual de você</h2>
<pre>DNA = dupla hélice com 4 "letras": A, T, C, G
  sequência de letras = código genético
  3 letras (códón) = 1 aminoácido → proteína
  ~20.000 genes → cada célula do seu corpo tem
  o MESMO DNA, mas expressa genes diferentes
  (célula de pele ≠ neurônio: mesma planta,
   capítulos abertos diferentes)</pre>
<h2>Corpo humano: os sistemas</h2>
<pre>CIRCULATÓRIO: coração (4 câmaras, ~100k batimentos/dia),
  artérias (leva), veias (traz), capilares (troca)
  sangue: hemácias (O₂), leucócitos (defesa),
  plaquetas (coagulação), plasma (meio)
RESPIRATÓRIO: pulmões (~300-500 ml por respiração;
  300 milhões de alvéolos = área de uma quadra de tênis!)
DIGESTÓRIO: boca (amilase quebra amido) → esôfago →
  estômago (ácido clorídrico + pepsina) → intestino
  delgado (absorve nutrientes, 6-7m!) → grosso (água)
NERVOSO: cérebro (86 bilhões de neurônios), medula,
  nervos — sistema de "fiação elétrica" do corpo
IMUNÁRIO: defesa em 2 camadas:
  inata (barreiras: pele, mucosa, febre — geral)
  adaptativa (linfócitos: memória específica —
    é VACINA: treinar a defesa sem adoecer)
MUSCULOESQUELÉTICO: 600+ músculos, 206 ossos</pre>
<h2>Os 4 pilares da saúde</h2>
<ol>
<li><strong>Sono:</strong> 7-9h — consolida memória, regula hormônios, limpa o cérebro (sistema glinfático). Crônico &lt;6h = diabetes, obesidade, demência.</li>
<li><strong>Alimentação:</strong> variedade de cores (fitoquímicos), proteína suficiente, menos ultraprocessado, água (~35 ml/kg/dia)</li>
<li><strong>Movimento:</strong> 150 min/semana moderado (OMS) — o "remédio" mais subdosado da história</li>
<li><strong>Conexão social:</strong> solidão é fator de risco tão grande quanto fumar 15 cig/dia (Holt-Lunstad, 2010)</li>
</ol>
<h2>Evolução em 30 segundos</h2>
<pre>Variação existe (mutações aleatórias)
Seleção atua (o ambiente filtra)
Herança mantém (o que funciona se replica)
→ em milhões de anos: biodiversidade
Fato curioso: humanos modernos carregamos ~1-2%
  de DNA neandertal (cruzamos com eles!); 99% das espécies que já
  existiram estão extintas — a seleção é real</pre>
<div class="tip">💡 Biologia do seu próprio corpo = autonomia. Quem entende sono, comida e exercício decide com base em evidência — não em anúncio de "detox" ou "suplemento milagroso". O corpo é a máquina mais impressionante que você jamais possuirá.</div>`
    }
  ]
}
];