/* Aulas completas (deep) — Excel, Canva, CapCut, IA no trabalho, Vendas, YouTube */
const DEEP_CONTENT_14 = {
'xl-1': `<p><strong>Nesta aula, você vai aprender por que o Excel continua sendo a ferramenta central do trabalho administrativo brasileiro, a anatomia completa da planilha, as dez fórmulas que resolvem noventa por cento dos casos, o conceito de referência relativa e absoluta que muda tudo, as fórmulas de texto e data e as boas práticas que separam uma planilha profissional de uma gambiarra.</strong></p>
<h2>1. Por que o Excel ainda domina o mercado</h2>
<p>Dez anos de promessas de que ferramentas de BI substituiriam a planilha e nada disso aconteceu: é na planilha que o dado nasce, é nela que a decisão é calculada e é nela que o relatório final sai. Pense no Excel como o motor de um carro: ninguém troca o motor porque o painel ficou bonito. Ferramentas novas são a lataria e o câmbio; o motor continua sendo a tabela bem estruturada com fórmulas corretas.</p>
<p>A frase "Excel básico" aparece como pré-requisito em cerca de oitenta por cento das vagas administrativas, de comerciais e de suporte. O que separa quem automatiza de quem digita não é saber cinquenta funções decoradas: é entender endereço de célula, referência e condição. Com meia dúzia de ideias bem dominadas você resolve planilha de vendas, estoque, notas, comissão, folha e controle pessoal sem copiar e colar números na mão. Essa aula constrói exatamente essa base, com fórmulas completas e explicadas uma a uma.</p>
<h2>2. Anatomia da planilha: o mapa de tudo</h2>
<p>Toda célula tem nome, e nome é endereço. Uma planilha é uma cidade: colunas são avenidas verticais identificadas por letras, linhas são ruas horizontais identificadas por números e a interseção é o endereço exato onde o dado mora. Quem enxerga a planilha como cidade nunca mais se perde procurando onde foi parar um valor.</p>
<pre>COLUNA:  letras (A, B, C, ... Z, AA, AB...)
LINHA:   números (1, 2, 3, ..., 1048576)
CELLULA: interseção coluna x linha (ex: B7) — endereço único
FAIXA:   intervalo entre dois endereços (ex: A1:A10)
         A1:A10 = de A1 até A10, inclusive
         A1:B5  = retângulo de 2 colunas x 5 linhas
FORMULA: sempre começa com "=" — sem "=", é texto comum
BARRA DE FORMULAS: mostra o conteúdo real da célula ativa
         (número bonito pode esconder fórmula ou texto)</pre>
<p>Três fatos que evitam metade dos erros de iniciante: primeiro, célula com número alinhado à direita costuma ser número de verdade; alinhado à esquerda costuma ser texto digitado como número, e fórmula de soma ignora texto. Segundo, formato visual não muda o valor: 1,5 exibido como 2 continua sendo 1,5 para todas as fórmulas. Terceiro, espaço invisível em texto ("SP " com espaço no fim) quebra buscas e contagens — o Excel diferencia "SP" de "SP " sem piedade.</p>
<h2>3. As dez fórmulas que resolvem noventa por cento dos casos</h2>
<p>Não decore a lista como tabuinha: entenda o molde. Quase toda fórmula de planilha segue a receita função, argumento em parênteses, separador por ponto e vírgula no Excel em português. O primeiro argumento quase sempre é a faixa, o segundo é a condição e o terceiro, quando existe, é a faixa do resultado.</p>
<pre>SOMA:        =SOMA(A1:A10)
             soma todos os números da faixa
MEDIA:       =MEDIA(B1:B50)
             soma dividida pela quantidade de numeros
MAXIMO/MINIMO: =MAXIMO(C1:C20)  e  =MINIMO(C1:C20)
CONT.NUM:    =CONT.NUM(A1:A100)   conta so numeros
CONT.VALOR:  =CONT.VALOR(A1:A100) conta celulas nao vazias
CONT.S:      =CONT.SE(D1:D100; "SP") conta linhas com SP
SOMASE:      =SOMASE(D1:D100; "SP"; B1:B100)
             soma B onde D for igual a SP
MEDIASE:     =MEDIASE(D1:D100; "SP"; B1:B100)
             media de B apenas nas linhas SP
SE:          =SE(A1&gt;7; "Aprovado"; "Reprovado")
             teste logico; se verdadeiro uma coisa, senao outra
E / OU:      =E(A1&gt;0; B1&lt;10)   todas verdadeiras
             =OU(A1&gt;0; B1&lt;10)   pelo menos uma verdadeira</pre>
<p>Leia o SOMASE como frase em português: "some a coluna B somente nas linhas em que a coluna D vale SP". Essa tradução mental vale para todas as funções da família SE: critério primeiro, faixa de soma depois. O SE funciona como porteiro lógico: ele testa uma condição e devolve um caminho. Combinando SE com E e OU você monta regras de negócio reais, como aprovar pedido apenas quando valor maior que zero E cliente ativo ao mesmo tempo. Erro clássico de prova e de relatório: esquecer as aspas no texto — critério textual sem aspas vira nome de célula e quebra a fórmula.</p>
<pre>SE aninhado (faixas de nota):
=SE(A1&gt;=7; "Aprovado"; SE(A1&gt;=5; "Recuperacao"; "Reprovado"))
leitura: se nota maior ou igual a 7 aprovado;
  senao, se maior ou igual a 5 recuperacao; senao reprovado

SOMASES (duas condicoes):
=SOMASES(B1:B100; D1:D100; "SP"; A1:A100; "&gt;"&amp;E1)
  soma B onde D = SP E A maior que o valor de E1
  ATENCAO: "&gt;"&amp;celula concatena o operador com o valor

COUNT funcionando como auditoria:
=CONT.VALOR(A1:A100) - CONT.NUM(A1:A100)
  = quantas celulas tem texto ou numero digitado como texto
  se o resultado nao for zero, ha texto onde deveria haver numero</pre>
<h2>4. Referências: o conceito que muda tudo</h2>
<p>Se existe um único conceito que separa o digitador do analista, é este. Ao arrastar uma fórmula, o Excel ajusta os endereços relativos automaticamente, como um espelho que acompanha o movimento da mão. A referência absoluta trava o endereço com o sinal de cifrão, como uma estaca fincada no chão: por mais que você arraste, ela não sai do lugar. A referência mista trava só a linha ou só a coluna.</p>
<pre>A1    RELATIVA: arrastar para baixo vira A2, A3...
      arrastar para a direita vira B1, C1...
$A$1  ABSOLUTA: trava linha E coluna (fica $A$1 sempre)
A$1   MISTA: trava so a linha (coluna continua livre)
$A1   MISTA: trava so a coluna (linha continua livre)

CASO CLASSICO (tabela de comissao):
  Colunas: A produto | B venda | E1 = taxa fixa 0,10
  Em B2 digite:  =A2*$E$1
  Arraste para baixo: B3 =A3*$E$1, B4 =A4*$E$1...
  cada linha multiplica pela MESMA taxa de E1
  sem o $: E2, E3... buscaria taxas inexistentes (zeros)</pre>
<p>Pense na referência relativa como endereço de parente: "a casa ao lado da minha" muda conforme onde você está. A absoluta é endereço de cartório: fixo, independente de onde você mora. Na prática profissional, toda taxa, alíquota, preço unitário e parâmetro global mora numa célula absoluta nomeada, e toda fórmula de linha usa sua própria linha relativa. Misturar os dois tipos sem critério é a causa número um de relatório errado com cara de certo.</p>
<h2>5. Texto, datas e formatação que funcionam</h2>
<p>Planilha real é suja: nome vem todo em maiúsculas, código chega colado com o nome, data vem como texto e número com ponto de milhar digitado na mão. As funções de texto são a vassoura que limpa tudo isso antes de qualquer análise. E data dinâmica com HOJE evita relatório carimbado com data velha.</p>
<pre>Concatenacao (juntar textos):
  =CONCATENAR(A1; " "; B1)   ou   =A1&amp;" "&amp;B1
  util para montar nome completo, endereco, rotulo

Padronizar caixa do texto:
  =MAIUSCULA(A1)   tudo em maiusculas
  =MINUSCULA(A1)   tudo em minusculas
  =ARRUMADO(A1)    tira espacos extras entre palavras

Pedacos de texto:
  =ESQUERDA(A1; 3)    os 3 primeiros caracteres
  =DIREITA(A1; 2)     os 2 ultimos caracteres
  =EXT.TEXTO(A1; 5; 4)  4 caracteres comecando no 5o

Formatacao de numero como texto:
  =TEXTO(B2; "0.00")       2 casas decimais fixas
  =TEXTO(B2; "R$ #,##0")   moeda com separador de milhar

Datas dinamicas:
  =HOJE()    data atual (recalcula sozinha)
  =AGORA()   data + hora atual
  =ANO(HOJE())  mes: =MES(...), dia da semana: =DIASEMANA(...)</pre>
<p>Regra de ouro de texto: nunca limpe a base bruta direto. Crie colunas auxiliares de limpeza ao lado e só depois analise. Assim, quando a fonte mudar, você entende o que aconteceu em cada etapa. O mesmo vale para números digitados como texto: MULTIPLICAR por 1 ou USAR VALOR converte, mas o trabalho certo é corrigir a origem.</p>
<h2>6. Boas práticas desde o dia um (e os erros que entregam o amador)</h2>
<ol>
<li><strong>Uma linha por registro, uma coluna por campo.</strong> Nunca misture título decorativo com linha de dado. Base limpa é aquela que uma tabela dinâmica ou uma fórmula consegue ler sem adivinhar onde o dado começa.</li>
<li><strong>Sem células mescladas no meio de tabelas.</strong> Mesclagem dócil no visual quebra filtro, busca, contagem e tabela dinâmica. Mesclar é permitido no título do relatório impresso, proibido dentro da base.</li>
<li><strong>Números são números, texto é texto.</strong> O alinhamento padrão entrega: número à direita, texto à esquerda. Se um número aparece à esquerda, desconfie — foi digitado como texto e será ignorado por SOMA e MÉDIA.</li>
<li><strong>Nomeie faixas importantes.</strong> Em Fórmulas, Definir Nome, transforme F2:F100 em "Produtos". A fórmula =PROCV(A2; Produtos; 2; FALSO) se lê como frase e qualquer colega entende sem abrir o arquivo.</li>
<li><strong>Parâmetros fora da fórmula.</strong> Taxa, limite e critério moram em células próprias. Fórmula com número mágico escondido (1,1, 0,07, 500) é impossível de auditar três meses depois.</li>
</ol>
<div class="tip">💡 Exercício de fixação imediata: monte uma planilha de controle pessoal de gastos do mês com categorias, calcule o total por categoria com SOMASE e a média de cada categoria com MÉDIASE. Vinte minutos de prática aqui valem mais que qualquer certificado teórico.</div>
<div class="tip">⚠ Erro silencioso mais comum: célula que parece número mas é texto, invisível no olho e fatal na soma. Antes de confiar em qualquer total, rode o teste =CONT.VALOR(faixa) menos =CONT.NUM(faixa). Se o resultado não for zero, há texto fingindo ser número — corrija a origem antes de apresentar o relatório.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma planilha de vendas com colunas produto, vendedor, cidade e valor. Calcule com SOMASE o total por cidade, com CONT.SE quantas vendas houve por vendedor e com MÉDIASE o ticket médio de cada cidade.</li>
<li>Monte a tabela de comissão com taxa fixa em célula absoluta e arraste a fórmula por dez linhas. Depois retire o cifrão em uma cópia e observe exatamente onde o resultado quebra.</li>
<li>Limpe uma coluna de nomes bagunçada usando MAIÚSCULA, MINÚSCULA, ARRUMADO e concatenação, sem apagar a coluna original.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Excel é o motor onde o dado nasce e a decisão se calcula; dominar endereço, faixa e fórmula base resolve a maior parte do trabalho real.</li>
<li>SOMA, MÉDIA, MÁXIMO, MÍNIMO, CONT.NÚM, CONT.VALOR, CONT.SE, SOMASE, MÉDIASE, SE, E e OU formam o kit que cobre noventa por cento das planilhas profissionais.</li>
<li>Referência relativa acompanha o arraste, absoluta trava com cifrão; parâmetros globais moram em célula absoluta nomeada.</li>
<li>Textos se limpam com CONCATENAR, MAIÚSCULA, MINÚSCULA, ARRUMADO, ESQUERDA, DIREITA, EXT.TEXTO e TEXTO; datas dinâmicas usam HOJE e AGORA.</li>
<li>Base limpa tem uma linha por registro, sem mesclagem no meio, com números de verdade e parâmetros fora da fórmula.</li>
</ul>`,
'xl-2': `<p><strong>Nesta aula, você vai aprender a dominar a busca exata com PROCV e XLOOKUP, a transformar dados brutos em resumo instantâneo com tabela dinâmica, a escolher gráficos que comunicam em vez de enfeitar, a montar um dashboard simples que impressiona em entrevista e os atalhos de produtividade que economizam horas toda semana.</strong></p>
<h2>1. PROCV e XLOOKUP: a consulta que paga o salário</h2>
<p>Buscar um preço pelo código, um nome pelo CPF, uma alíquota pelo produto: este é o gesto mais repetido do Excel profissional. A função PROCV faz exatamente isso lendo uma tabela da esquerda para a direita. O erro mais caro de quem aprende sozinho é usar busca aproximada sem ordenar a tabela: o resultado sai silenciosamente errado, sem nenhum aviso.</p>
<pre>PROCV (busca exata):
=PROCV(valor_procurado; tabela; numero_da_coluna; FALSO)

Exemplo completo (preco pelo codigo):
  A2 = codigo digitado pelo usuario
  F2:G100 = tabela: coluna F codigo, coluna G preco
  =PROCV(A2; F2:G100; 2; FALSO)
  2 = devolve a 2a coluna da tabela (preco)
  FALSO (ou 0) = correspondencia EXATA obrigatoria

Erros classicos:
  #N/D  valor nao existe na 1a coluna — ou ha espaco
        invisivel no codigo (use ARRUMADO na base)
  resultado fora da tabela: numero_da_coluna maior que
        a largura real da tabela selecionada
  VERDADEIRO por engano: busca aproximada exige tabela
        ordenada de A a Z; sem ordenar, vem lixo ordenado
  coluna procurada fora da esquerda: PROCV so busca
        para a direita (a chave precisa ser a 1a coluna)</pre>
<p>Pense no PROCV como recepção de consultório: você entrega o nome do paciente (valor procurado) e a recepcionista procura na primeira coluna da lista e devolve o que está na mesma linha, na coluna que você pediu. Se o nome não está na lista, resposta honesta é #N/D. Se você pediu "mais ou menos parecido" com VERDADEIRO, a recepcionista devolve o nome mais próximo em ordem alfabética — útil só quando a lista está perfeitamente ordenada do menor para o maior.</p>
<pre>XLOOKUP (moderno, Office 365 e Excel 2021+):
=XLOOKUP(valor; coluna_onde_procurar; coluna_que_retorna)

Exemplo equivalente ao PROCV acima:
  =XLOOKUP(A2; F2:F100; G2:G100)
  mais legivel: sem contar colunas na mao

Vantagens reais:
  - nao quebra se voce inserir uma coluna no meio
  - busca em qualquer direcao (inclusive para a esquerda)
  - trata "nao encontrado" sem quebrar a planilha:
    =XLOOKUP(A2; F2:F100; G2:G100; "Nao encontrado")
  - pode devolver varias linhas (busca por criterio)

Se o SEU Excel nao tem XLOOKUP, use PROCV com FALSO
sem culpa: a logica de negocio e exatamente a mesma.</pre>
<p>Analogia de organizção: PROCV é chave de fenda contando casas até o parafuso; XLOOKUP é chave de fenda magnética que acha o parafuso direto. O parafuso é o mesmo. Aprenda o gesto mental uma vez e qualquer uma das duas sintaxes vira ferramenta de trabalho permanente.</p>
<h2>2. Tabela dinâmica: o superpoder em trinta segundos</h2>
<p>Tabela dinâmica é um robô de resumo: você arrasta rótulos para quatro caixas e ele agrupa, soma, conta e calcula percentuais sem uma única fórmula digitada. É como trocar uma calculadora por uma equipe de estagiários que nunca erra digitação. Para qualquer pergunta do tipo "total por vendedor, por mês, por região", a resposta sai em menos de um minuto.</p>
<pre>Criar: Inserir → Tabela Dinamica → selecione a base
  Origem ideal: tabela com cabecalho, sem linhas vazias
  ou posicione o cursor dentro da base (Ctrl+T ajuda)

Montar as 4 caixas:
  LINHAS:   o que listar      (ex: vendedor)
  COLUNAS:  segunda dimensao  (ex: mes)
  VALORES:  o que calcular    (ex: SOMA de vendas)
  FILTROS:  recortar          (ex: regiao = Sul)

Resultado classico:
  vendas por vendedor por mes sem UMA formula sequer
  ela agrupa, soma, conta, calcula % do total

Depois de pronta:
  botao direito → Atualizar (apos mudar a base)
  Layout → "Em formato de tabela" (visual limpo)
  Mostrar valores como → % do total da coluna
  Botao direito no valor → Configuracoes do campo de valor
    (media, contagem, maximo, % — troca sem refazer)</pre>
<p>Regra de manutenção que separa profissional de curioso: a tabela dinâmica não lê a base em tempo real. Mudou um valor na base, clique em Atualizar. Quem apresenta dinâmica desatualizada como se fosse verdade perde credibilidade na hora. Se a base cresce toda semana, coloque-a como tabela estruturada com Ctrl+T e a dinâmica enxerga as linhas novas automaticamente.</p>
<h2>3. Gráficos que comunicam (e os que só enfeitam)</h2>
<p>Gráfico é argumento visual: ele deve fazer o leitor chegar à mesma conclusão que você em três segundos. Pizza com doze fatias e título "Vendas" não argumenta nada. Título que diz a conclusão, eixo honesto e uma única cor de destaque transformam qualquer gráfico em frase pronta para reunião.</p>
<pre>Escolha pelo tipo de pergunta:
  BARRAS (colunas horizontais): comparar categorias
  COLUNAS (verticais): series temporais (mes a mes)
  LINHA: evolucao continua no tempo (tendencia)
  PIZZA/ROSQUA: % do todo — MAXIMO 5 fatias
       (o resto vira "Outros", senao vira arco-iris)
  DISPERSAO: correlacao entre duas variaveis
  RADAR: perfil multidimensional — evite no trabalho

Regras de design que geram leitura correta:
  - titulo que DIZ a conclusao: "SP lidera vendas"
    e nao apenas "Vendas 2026"
  - sem efeito 3D (distorce a comparacao de tamanhos)
  - eixo Y comecando em zero para barras e colunas
    (comecar em 50 faz 100 parecer o dobro de 60)
  - 1 cor de destaque para o dado importante;
    o resto em cinza discreto
  - rotulo de valor direto no grafico quando couber
    (dispensa o leitor de decorar o eixo)</pre>
<p>Analogia de cartaz de loja: o título é a chamada da vitrine, o gráfico é o produto exposto e o eixo é a etiqueta de preço. Vitrine bonita com etiqueta errada vende ilusão. Comece sempre pelo zero, destaque um elemento só e escreva a conclusão no título — o gráfico passa a defender o seu argumento quando você não está na sala.</p>
<h2>4. Dashboard simples: o entregável que impressiona</h2>
<p>Dashboard não é tela cheia de gráfico colorido. É uma única aba de leitura rápida onde o chefe responde "como estamos?" em dez segundos. A estrutura profissional tem cinco camadas, sempre nesta ordem, e nenhuma delas exige macro ou ferramenta paga.</p>
<ol>
<li><strong>Base limpa:</strong> uma linha por registro, cabeçalho único, tipos corretos. Sem base limpa não há dashboard honesto.</li>
<li><strong>Duas ou três tabelas dinâmicas</strong> alimentadas pela mesma fonte, cada uma respondendo uma pergunta: total por vendedor, evolução por mês, mix por produto.</li>
<li><strong>Gráficos ligados às dinâmicas</strong> (nunca digitados à mão). Mudou a base, atualizou a dinâmica, o gráfico acompanha sozinho.</li>
<li><strong>Segmentações de dados clicáveis</strong> (mês, região, vendedor) controlando todos os gráficos ao mesmo tempo. É o controle remoto do painel.</li>
<li><strong>Aba "Dashboard" enxuta:</strong> só gráficos e segmentações, sem grade de células à vista. A grade fica escondida nas abas de base e cálculo.</li>
</ol>
<pre>Sequencia de montagem (replique em qualquer projeto):
  1. Formatar base como Tabela (Ctrl+T)
  2. Inserir → Tabela Dinamica 1, 2 e 3 (mesma fonte)
  3. Grafico a partir de cada dinamica
  4. Inserir → Segmentacao de dados (1 por dimensao)
  5. Aba nova "Dashboard": mover graficos + segmentacoes
  6. Ocultar linhas/colunas das abas de trabalho
  7. Testar: mudar 1 valor na base → atualizar tudo
     → conferir se totas batem com SOMASE de validacao</pre>
<div class="tip">💡 Projeto que vale entrevista: pegue uma base real (vendas, gastos ou notas), monte o dashboard com tabela dinâmica, segmentações e três gráficos com título-conclusão. Planilha bem feita e explicável vale mais que certificado na parede: mostre o arquivo aberto, mude um valor e atualize tudo ao vivo.</div>
<h2>5. Truques de produtividade que economizam horas</h2>
<p>Quem trabalha com Excel oito horas por dia mede a vida em segundos por operação. Os atalhos abaixo não são enfeite: são a diferença entre fechar o relatório às 17h e às 19h. Aprenda dois por semana até virar reflexo.</p>
<pre>Ctrl + Seta (cima/baixo/esq/dir): salta para a borda do bloco
Ctrl + Shift + L: liga/desliga filtro automatico
Ctrl + T: formatar selecao como Tabela estruturada
   → formulas se expandem sozinhas, fill/bordas automaticos
Alt + "=": AutoSoma da coluna ou linha adjacente
F4: repete ultima acao OU trava referencia ($A$1)
     (contexto decide: apos selecionar, trava; fora, repete)
Ctrl + ; : data de hoje na celula | Ctrl + Shift + ; : hora
Ctrl + 1: formatar celulas (moeda, %, casa decimal)
Congelar paineis (Exibir → Congelar): cabecalho sempre visivel
Validacao de dados: lista suspensa em celula (Dados → Validacao)
   → evita "SP", "Sp", "sp " na mesma coluna de UF</pre>
<div class="tip">⚠ Armadilha de dashboard: nunca digite número dentro do gráfico ou cole valores copiados como foto. Se um valor da base mudar e o gráfico continuar igual, você entregou uma mentira bonita. Todo gráfico profissional nasce de célula ou de tabela dinâmica — e você deve conseguir provar isso clicando duas vezes no gráfico.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Com uma base de vendas, busque preço pelo código usando PROCV com FALSO e, se seu Excel permitir, refaça com XLOOKUP incluindo mensagem de "não encontrado". Compare as duas fórmulas linha a linha.</li>
<li>Monte uma tabela dinâmica de vendas por vendedor por mês e exiba os valores como percentual do total da coluna. Atualize um valor na base e confirme que a dinâmica só muda após Atualizar.</li>
<li>Construa um mini-dashboard com três gráficos de título-conclusão e uma segmentação de mês. Teste mudando um valor da base até tudo refletir.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>PROCV com FALSO e XLOOKUP buscam valor exato em tabela; busca aproximada sem tabela ordenada produz erro silencioso.</li>
<li>Tabela dinâmica resume por linhas, colunas, valores e filtros sem fórmula, mas exige atualização manual após mudar a base.</li>
<li>Gráfico bom tem título-conclusão, eixo partindo do zero, sem 3D, uma cor de destaque e no máximo cinco fatias de pizza.</li>
<li>Dashboard profissional é base limpa, dinâmicas ligadas, gráficos derivados e segmentações, tudo numa aba só de leitura.</li>
<li>Ctrl+T, Ctrl+Shift+L, Alt+=, F4 e validação de dados são os atalhos que transformam digitação em análise.</li>
</ul>`,
'xl-3': `<p><strong>Nesta aula, você vai aprender a encerrar o ciclo copiar-e-colar com Power Query, a entender quando vale macro e VBA, a trabalhar com Google Sheets como complemento colaborativo e gratuito, a estruturar pastas de trabalho em camadas de automação e onde encontrar dados reais gratuitos para praticar com projetos de portfólio.</strong></p>
<h2>1. Power Query: o fim do copiar-colar manual</h2>
<p>Toda segunda-feira alguém abre doze CSVs, apaga coluna repetida, troca separador, corrige data e cola tudo numa base só. O Power Query transforma esse ritual em receita gravada: cada clique de limpeza vira etapa registrada, e na semana seguinte um único botão Atualizar refaz tudo em segundos. É como ensinar a planilha a lavar a louça sozinha em vez de você lavar prato por prato toda vez.</p>
<pre>Fluxo tipico completo:
  Dados → Obter Dados (CSV, pasta inteira, web, banco)
  Editor do Power Query:
    remover colunas inuteis
    dividir coluna por delimitador (; ou ,)
    substituir valores (ex: "S" → "Sim")
    alterar tipos (texto → numero, texto → data)
    mesclar consultas (JOIN entre duas tabelas)
    anexar (empilhar 12 meses em 1 tabela so)
  Fechar &amp; Aplicar → tabela limpa volta ao Excel
  Semana que vem: Dados → Atualizar Tudo
    = tudo refaz sozinho, inclusive arquivos novos na pasta

Exemplo de ouro (pasta mensal):
  Coloque jan.csv, fev.csv, mar.csv na mesma pasta
  Query aponta para a PASTA, nao para um arquivo
  Abril chega: jogue abr.csv na pasta → Atualizar
  A base anual cresce sem voce tocar em nada</pre>
<p>Analogia de cozinha profissional: copiar e colar manual é lavar louça na pia; Power Query é a lava-louças com programa gravado — você apertou os botões certos uma vez e o ciclo se repete igual. A diferença conceitual crucial é que o Power Query guarda o método, não o resultado. Se a fonte mudar de endereço ou de formato menor, você ajusta a receita uma vez e o botão volta a funcionar.</p>
<h2>2. Macros e VBA: automação com juízo estratégico</h2>
<p>Macro gravada é a primeira automação de quem não programa: você executa os cliques uma vez e o Excel os repete quando você mandar. VBA é o código por trás da macro, mas entra quando a tarefa simples vira regra com condição, laço e decisão. A régua prática desta aula é simples: tarefa repetida uma vez se faz na mão; repetida duas vezes pede fórmula; repetida três vezes pede macro ou Power Query.</p>
<pre>Gravador de macros (sem codigo):
  Exibir → Gravar Macro → execute a sequencia
  (ex: formatar relatorio toda manha em 3 cliques)
  Pare → teste o botao → salve como .xlsm

VBA basico para ler e entender (nao precisa decorar):
  Sub Rotina()
    Range("A1").Value = "Ola"
    For Each c In Range("A1:A10")
      If c.Value &gt; 100 Then
        c.Interior.Color = vbRed
      End If
    Next
  End Sub
  Traducao: para cada celula de A1:A10,
  se valor maior que 100, pinte de vermelho

⚠ Macro so roda em arquivo .xlsm
  (pasta de trabalho habilitada para macros)
  Arquivo .xlsx comum DESCARTA o codigo ao salvar
  Cliente abre .xlsm: o Excel pede "Habilitar conteudo"
  → so habilite macros de origem confiavel</pre>
<p>Não comece pelo VBA quando o Power Query resolve em cliques visuais. Comece pelo gravador para tarefas curtas de formatação e impressão, use VBA quando precisar de condição que o gravador não enxerga e reserve Power Query para tudo que envolve importar, limpar e consolidar dados. Cada ferramenta no seu quadrado é o que mantém automação simples de manter — automação esperta demais morre junto com quem a criou.</p>
<h2>3. Google Sheets: o complemento colaborativo e gratuito</h2>
<p>Sheets é o Excel que mora na nuvem: mesma lógica de célula, faixa e fórmula, mas com colaboração em tempo real, salvamento automático e funções que atravessam arquivos. Quem domina os dois nunca fica preso à ferramenta, porque o raciocínio é idêntico e só muda a sintaxe em detalhes pequenos.</p>
<pre>Funcoes que fazem diferenca no Sheets:
  =IMPORTRANGE("URL_da_outra_planilha"; "Aba!A1:C100")
    puxa dados de OUTRO arquivo em tempo real
    (base central → regioes leem sem copiar)
  =QUERY(A1:C100; "select A, sum(C) group by A")
    SQL dentro da planilha: filtra, agrupa e soma
    sem tabela dinamica manual
  =PROCV(...) funciona igual ao Excel (com virgula
    em vez de ponto e virgula, conforme a regiao)

Automacao no Sheets:
  Macros gravadas + Apps Script (JavaScript no navegador)
  Forms → Planilha: formulario vira base automatica
  Compartilhamento por e-mail: cada um edita sua area
  Historico de versoes: voltar no tempo sem backup manual

Excel x Sheets (escolha pelo trabalho, nao pela torcida):
  Excel vence: Power Query, volumes gigantes, desktop
  Sheets vence: colaboracao, gratuidade, qualquer tela
  Curriculo forte: os dois, com projeto em cada um</pre>
<p>Pense no Excel como oficina com todas as ferramentas no lugar e no Sheets como bancada compartilhada na nuvem onde a equipe inteira trabalha ao mesmo tempo. Oficina ganha em força bruta, bancada ganha em velocidade de equipe. O profissional completo usa a oficina para limpar e consolidar e a bancada para publicar, compartilhar e coletar.</p>
<h2>4. Estrutura de pastas para automação que dura</h2>
<p>Automação boa é aquela que outra pessoa consegue consertar sem você. Isso só acontece quando fonte, processo e saída moram em camadas separadas, como andares de um prédio: quem está no térreo não sobe entulhando o telhado.</p>
<pre>Arquitetura minima de 3 abas:
  1 aba "BASE"     dados brutos, NUNCA editar a mao
      (o sistema importa aqui; humano so olha)
  1 aba "TRANSF"   Power Query / formulas — o motor
      (limpeza, calculos, consolidacao acontecem aqui)
  1 aba "RELATORIO" saida limpa para o chefe/cliente
      (formatacao bonita, sem formula fragil exposta)

Regras de manutencao:
  - BASE so recebe importacao: erro se corrige na fonte
  - TRANSF nunca recebe digitacao manual no meio
  - RELATORIO nunca vira fonte de outra aba
  - Atualizou a fonte? Atualizar Tudo → conferir totais
  - Documente em 3 linhas no topo da TRANSF:
    de onde vem, o que limpa, onde entrega</pre>
<p>Analogia de restaurante: BASE é o estoque que chega do fornecedor, TRANSF é a cozinha que prepara e RELATORIO é o prato montado que vai à mesa. Misturar estoque com prato dentro da mesma panela produz comida impossível de auditar. Separar as camadas custa cinco minutos na criação e economiza horas em toda manutenção futura.</p>
<h2>5. Onde praticar com dados reais e montar portfólio</h2>
<p>Aprender automação com base inventada ensina sintaxe; aprender com base real ensina profissão. As fontes abaixo são gratuitas, em português e suficientes para montar três projetos de portfólio antes de cobrar o primeiro centavo.</p>
<ul>
<li><strong>dadosabertos.gov.br e portais de transparência</strong> — CSVs reais de gastos públicos, ideal para Power Query com pasta mensal.</li>
<li><strong>IBGE (SIDRA)</strong> — censo, inflação, municípios e séries históricas em formatos prontos para análise.</li>
<li><strong>Kaggle</strong> — bases limpas e documentadas para praticar dinâmica, gráfico e dashboard com narrativa.</li>
<li><strong>Suas próprias planilhas do dia a dia</strong> — a melhor base de todas, porque você conhece cada erro que ela esconde e consegue provar o antes e o depois.</li>
</ul>
<pre>Portfólio minimo em 30 dias (pratica diaria de 30min):
  Semana 1: 1 base limpa com SOMASE/MEDIASE/PROCV
  Semana 2: dashboard com dinamica + segmentacao
  Semana 3: Power Query apontando para pasta com 3 CSVs
  Semana 4: mesma base publicada no Sheets com
            IMPORTRANGE lendo uma planilha-mae
  Entrega: pasta com os 4 arquivos + print do dashboard</pre>
<div class="tip">💡 Teste rápido antes de automatizar: a tarefa repetiu três vezes seguidas? Então pare de fazer na mão hoje. Escreva as três últimas execuções passo a passo. A terceira versão desse roteiro é, quase sempre, uma query do Power Query ou uma macro de cinco linhas — e é aí que nasce o seu próximo ganho de produtividade.</div>
<div class="tip">⚠ Segurança de macro: arquivo .xlsm recebido por e-mail pode executar código ao habilitar conteúdo. Nunca habilite macro de remetente desconhecido, nunca rode .xlsm de cliente novo sem abrir o editor VBA e conferir o que o código faz. Automação acelera o trabalho; macro cega castrada a sua máquina. Power Query lê dado, macro executa instrução — trate as duas com o respeito devido a cada uma.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma pasta com três CSVs mensais inventados e monte uma query do Power Query que anexa os três, limpa tipos e entrega uma tabela anual. Adicione um quarto mês e atualize tudo com um clique.</li>
<li>Grave uma macro que formata um relatório (título em negrito, coluna de moeda, filtro ligado) e salve o arquivo como .xlsm. Teste abrir e habilitar conteúdo em outro momento.</li>
<li>Recrie uma planilha simples no Google Sheets, compartilhe com um colega para edição simultânea e use IMPORTRANGE para puxar uma tabela de outra planilha sua.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Power Query grava o método de limpeza e consolidação; Atualizar Tudo reaplica em qualquer fonte nova sem refazer cliques.</li>
<li>Macro gravada resolve formatação repetida sem código; VBA entra quando a regra exige condição e laço; arquivo com macro é .xlsm.</li>
<li>Google Sheets ganha em colaboração e gratuidade com IMPORTRANGE, QUERY e Forms; Excel ganha em Power Query e volume.</li>
<li>Arquitetura durável separa BASE (bruta), TRANSF (motor) e RELATÓRIO (saída), cada camada com regra própria.</li>
<li>Dados públicos do gov.br, IBGE e Kaggle alimentam portfólio real; suas planilhas do dia a dia são a base mais valiosa de todas.</li>
</ul>`,'cv-1': `<p><strong>Nesta aula, você vai aprender os cinco princípios visuais CRAP que separam arte amadora de arte profissional, o sistema de cor sessenta-trinta-dez, tipografia com apenas duas fontes, o poder do espaço em branco e o fluxo de trabalho profissional no Canva do template à exportação correta.</strong></p>
<h2>1. Design não é dom, é princípio</h2>
<p>A crença mais cara do iniciante é "eu não tenho olho para design". A verdade é menos romântica e muito mais útil: arte boa é arte que aplica princípios repetíveis. Ferramenta — Canva, Figma, papel e caneta — só executa. Pense no design como gramática visual: quem conhece sujeito, verbo e pontuação escreve qualquer frase; quem só decora modelos trava na primeira frase nova. Esta aula ensina a gramática.</p>
<p>Use a analogia da cozinha: talento sem técnica produz um prato bonito uma vez por sorte; técnica com sal, fogo e tempo produz o mesmo prato toda vez. Os cinco princípios abaixo são o sal, o fogo e o tempo de qualquer composição. Aplicados com disciplina, uma arte feita no celular supera uma arte "inspirada" feita em software caro.</p>
<h2>2. Os cinco princípios CRAP em profundidade</h2>
<pre>C — CONTRASTE: o diferente destaca-se
    titulo GRANDE + texto pequeno = hierarquia clara
    fundo escuro + texto claro = legibilidade imediata
    cor de acento unica no botao/CTA = olho vai direto
    SEM contraste = tudo grita ao mesmo tempo
    = nada e lido (o cerebro desiste e rola)

R — REPETICAO: elementos repetidos criam unidade
    mesma fonte display em todos os titulos
    mesma cor de acento em preco, botao e icone
    mesmo estilo de borda, sombra e arredondamento
    repeticao e o que faz 20 posts parecerem UMA marca

A — ALINHAMENTO: nada fica "jogado" sem razao
    todo elemento se alinha a um anterior ou a uma guia
    linhas-guia do Canva: solte e o alinhamento "gruda"
    selecione varios → Posicao → Alinhar (centro/esquerda)
    desalinhado por 4px o olho percebe como sujeira

P — PROXIMIDADE: relacionados ficam perto
    titulo colado no paragrafo DELE, nao flutuando
    preco colado no produto; legenda colada na foto
    longe = separado na mente do leitor
    espacamento entre grupos MAIOR que dentro do grupo</pre>
<p>Contraste é o princípio chefe: ele decide onde o olho vai primeiro. Sem contraste, o leitor precisa decifrar a arte em vez de lê-la. Repetição é a memória da marca: quando o mesmo título, a mesma cor de destaque e o mesmo arredondamento voltam em toda peça, o público reconhece você antes de ler uma palavra. Alinhamento é a prova de cuidado: dois pixels tortos denunciam amadorismo mais rápido que fonte feia. Proximidade é sintaxe espacial — itens perto contam a mesma frase, itens longe contam frases diferentes.</p>
<h2>3. Cor: o sistema sessenta-trinta-dez</h2>
<p>Cor não é gosto, é orçamento. Toda composição equilibrada distribui a cor em três cotas: dominante que ocupa a maior área, secundária que organiza blocos e destaque que aparece pouco e por isso manda no olhar. Quando o destaque ocupa metade da arte, ele deixa de destacar e vira ruído.</p>
<pre>SISTEMA 60-30-10:
  60% cor dominante  (fundo, respiro, area neutra)
  30% cor secundaria (blocos, formas, cards, faixas)
  10% cor de destaque (CTA, preco, botao, numero chave)

Regras de bolso:
  - 2 a 3 cores no MAXIMO por arte (alem disso, confete)
  - contraste texto-fundo: escuro x claro SEMPRE
    (texto cinza-claro no exemplo classico e ilegivel)
  - nunca informe SO com cor (daltonismo + impressao PB):
    cor + icone + texto juntos
  - destaque unico: se preco e botao competem,
    escolha um para ser o 10% e rebaixe o outro

Paleta pronta reutilizavel (exemplo):
  dominante: #FFFFFF / #F5F5F5 (fundo limpo)
  secundaria: #1F3A5F (azul-marinho de confianca)
  destaque: #FF6B35 (laranja de acao no CTA/preco)
  texto: #222222 sobre claro, #FFFFFF sobre escuro</pre>
<p>Analogia de figurino: sessenta por cento é a roupa base, trinta é o casaco e dez é o acessório que chama o olhar — colar, relógio ou lenço. Quem usa três acessórios gritantes ao mesmo tempo sai fantasiado. No Canva, salve a paleta uma vez em Estilo de Marca e toda arte nova já nasce dentro do orçamento sessenta-trinta-dez.</p>
<h2>4. Tipografia: duas fontes bastam (e sobram)</h2>
<p>Fonte é voz. Uma arte com quatro fontes parece quatro pessoas falando juntas. O sistema profissional usa exatamente duas vozes: a fonte de título, que carrega personalidade, e a fonte de texto, que carrega legibilidade. Todo o resto é variação de peso e tamanho dentro dessas duas famílias.</p>
<pre>1 fonte DISPLAY  → titulos (personalidade, impacto)
1 fonte TEXTO    → corpo, listas, legendas (conforto)

Escala tipografica pratica:
  titulo principal: 3x ou mais o tamanho do corpo
  subtitulo: 1,5x o corpo
  corpo em post: minimo 18px (leitura no celular)
  corpo em story: minimo 24px (distancia e movimento)

NUNCA:
  - 3 ou mais fontes diferentes na mesma peca
  - paragrafo justificado em coluna estreita
    (cria buracos brancos feios entre palavras)
  - fonte cursiva/decorativa em texto longo
  - caixa alta em paragrafo inteiro (cansa a leitura)
  - misturar serifada com script sem criterio

Combinacao que funciona em quase todo nicho:
  Display: Montserrat ExtraBold / Poppins Bold
  Texto:   Inter Regular / Open Sans Regular</pre>
<p>Hierarquia se constrói com tamanho antes de cor: título três vezes maior que o corpo já se lê como título mesmo em preto e branco. Cor de destaque entra depois, só no elemento que deve ser clicado ou lembrado. Inverter a ordem — tudo colorido, tudo do mesmo tamanho — produz a arte clássica do iniciante: bonita na miniatura, ilegível no celular.</p>
<h2>5. Espaço em branco é luxo, não vazio</h2>
<p>O amador preenche cada pixel porque tem medo de parecer que faltou trabalho. O profissional deixa respirar porque sabe que respiro é o que conduz o olho. Margem generosa, um elemento por respiro e ar entre blocos não são ausência de conteúdo: são o sistema de navegação da composição.</p>
<p>Pense numa galeria de arte: a parede branca entre quadros é metade da exposição. Sem ela, quadros disputam e nenhum é visto. Aplique a margem mínima de um dedo indicador em posts e o dobro em materiais impressos. Se você precisar encolher o texto para caber, o problema não é o espaço: é texto demais para uma arte só. Corte uma ideia.</p>
<h2>6. Fluxo profissional no Canva, do template à exportação</h2>
<ol>
<li><strong>Escolha o template como ponto de partida, não como destino.</strong> Template bom economiza a primeira hora; template copiado entrega a mesma arte de milhares de concorrentes.</li>
<li><strong>Adapte à marca:</strong> em Estilo, troque cores e fontes pelas suas definitivas e salve como marca. Daqui em diante, tudo herda a identidade sem esforço.</li>
<li><strong>Remova o que não serve.</strong> Cada elemento que fica precisa justificar presença apagando uma informação essencial. Menos é mais, sempre.</li>
<li><strong>Alinhe tudo:</strong> selecione em grupo, use Posição e Alinhar, distribua com espaçamento igual. O olho sente a ordem antes de entender a mensagem.</li>
<li><strong>Exporte certo para o destino:</strong> PNG para web e redes, JPG para fotografia pesada, PDF de impressão para gráfica. Formato errado é qualidade jogada fora no último clique.</li>
</ol>
<pre>CHECKLIST ANTES DE EXPORTAR:
[ ] Contraste titulo x fundo resolve em 2 segundos?
[ ] So 2 fontes e 2-3 cores aparecem?
[ ] Tudo alinhado a alguma guia ou vizinho?
[ ] Informacao relacionada agrupada e proxima?
[ ] Margens generosas em todos os lados?
[ ] Texto legivel ao afastar o celular a 1 metro?
[ ] Formato de exportacao combina com o destino?</pre>
<div class="tip">💡 Exercício de antes e depois: escolha uma arte sua antiga (post, flyer ou slide) e refaça aplicando os cinco princípios CRAP, o sessenta-trinta-dez e só duas fontes. Guarde as duas versões lado a lado. Essa comparação imediata ensina mais design do que qualquer teoria — e vira a primeira peça do seu portfólio.</div>
<div class="tip">⚠ Erro que entrega amador na hora: texto claro sobre foto clara sem faixa de contraste por trás. Se o fundo tem textura ou brilho, coloque forma sólida ou sombra atrás do bloco de texto. Legibilidade nunca é opcional, nem em arte bonita, nem em story rápido: primeiro lê-se, depois admira-se.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Refaça uma arte antiga aplicando CRAP completo e anote em cada princípio qual foi a mudança concreta que você fez.</li>
<li>Monte uma paleta sessenta-trinta-dez com códigos hexadecimais e salve no Canva como Estilo de Marca. Produza um post usando só essa paleta.</li>
<li>Escolha suas duas fontes definitivas (display e texto) e crie três títulos de teste em tamanhos diferentes para conferir a escala tipográfica.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Design profissional decorre de princípios repetíveis, não de dom: contraste decide o olhar, repetição cria marca, alinhamento prova cuidado e proximidade agrupa sentido.</li>
<li>Sistema sessenta-trinta-dez orçamenta a cor: fundo dominante, blocos secundários e um único destaque de ação.</li>
<li>Tipografia profissional usa uma fonte de título e uma de texto, com título pelo menos três vezes maior que o corpo.</li>
<li>Espaço em branco conduz o olho como parede de galeria; apertar texto nunca é a solução, cortar ideia é.</li>
<li>Fluxo Canva correto adapta template à marca, remove excesso, alinha tudo e exporta no formato do destino.</li>
</ul>`,
'cv-2': `<p><strong>Nesta aula, você vai aprender a produzir no Canva os formatos que realmente aparecem no trabalho — post de feed, story, capa, apresentação e PDF — a construir carrosséis que retêm até o último slide, a manter marca consistente com templates reutilizáveis e a usar os recursos Pro que economizam horas de produção em lote.</strong></p>
<h2>1. Formatos: a medida certa para cada destino</h2>
<p>Formato errado é mensagem cortada antes de nascer: botão do aplicativo sobre o preço, texto fora da área segura, capa ilegível na miniatura. Antes de abrir elemento bonito, abra o tamanho correto. No Canva, a medida vem do destino, nunca do gosto do momento.</p>
<pre>TAMANHOS QUE VOCE VAI PRODUZIR:
  POST feed quadrado:   1080 x 1080 px
  POST feed retrato:    1080 x 1350 px (maior presenca)
  STORY / REELS capa:   1080 x 1920 px (vertical 9:16)
  CAPA YouTube:         1280 x 720 px (16:9)
  APRESENTACAO:         1920 x 1080 px (16:9)
  DOCUMENTO / PDF:      A4 (2480 x 3508 px @300dpi)
  LOGO / AVATAR:        1000 x 1000 px
                        fundo transparente exige Pro

Exemplo de uso correto:
  - feed: retrato 1080x1350 ocupa mais tela que quadrado
  - story: unico texto crucial no terco central livre
           (topo = perfil, base = responder/arrastar)
  - capa YouTube: area segura central 1235x338 sem texto
           vital (cantos sao cortados em aparelhos)</pre>
<p>Analogia de moldura: quadro certo valoriza a pintura, quadro errado faz a obra parecer torta mesmo quando ela está certa. No Canva, comece sempre por "Criar design" com o tamanho do destino já escolhido; redimensionar no final sempre corta algo importante.</p>
<h2>2. Carrossel que retém: o formato que cresce</h2>
<p>Carrossel é sequência de slides que o dedo arrasta. A retenção nasce de uma promessa aberta no primeiro slide e paga no último. Quem entrega tudo no slide um mata o arraste; quem enrola sem entregar mata a confiança. O esqueleto profissional tem três atos.</p>
<ol>
<li><strong>Slide um, o gancho:</strong> pergunta ou afirmação forte que para o scroll. Exemplos que funcionam: "3 erros que custam vendas no WhatsApp", "Pare de postar assim", "O que ninguém te conta sobre planilha". Nada de "olá, hoje vamos falar".</li>
<li><strong>Slides do meio, uma ideia por slide:</strong> numere a sequência ("2/7", "3/7") para o leitor saber quanto falta; termine cada slide com microgancho para o próximo: "e o erro número três é o mais caro".</li>
<li><strong>Último slide, recapitulação mais chamado único:</strong> resuma em três linhas o que foi aprendido e peça uma ação só — salvar, comentar uma palavra ou clicar no link. Dois pedidos disputam e nenhum acontece.</li>
</ol>
<pre>ELEMENTO DE CONTINUIDADE (o truque visual):
  seta ou parte da imagem "vazando" para o proximo slide
  (objeto cortado na borda direita do slide N
   reaparece inteiro no inicio do slide N+1)
  Efeito: o dedo EF arrastar vira necessidade fisica

Estrutura de 8 slides reutilizavel:
  1 gancho (para o scroll)
  2 contexto/dor (por que importa)
  3-6 conteudo (1 ideia por slide, numerada)
  7 erro comum / mito quebrado
  8 resumo curta + CTA unico

Texto por slide: maximo 20-30 palavras legiveis
  se nao cabe com fonte grande, divida em 2 slides</pre>
<div class="tip">💡 Carrossel bom se testa arrastando com uma mão só no celular. Se em algum slide você precisa pinçar para ler ou perde a sequência, o slide está grande demais. Divida, aumente a fonte e reteste: retenção é física antes de ser copy.</div>
<h2>3. Marca consistente: o kit que trabalha por você</h2>
<p>Consistência não é capricho estético: é reconhecimento instantâneo. Quando suas cores, fontes e layouts voltam iguais em toda peça, o público identifica a autoria antes de ler o nome. O Canva organiza isso na Configuração de Marca, que transforma decisões únicas em padrão automático.</p>
<ul>
<li><strong>Suba uma vez:</strong> logo em PNG com fundo transparente, paleta de até cinco cores da marca e as duas fontes definitivas (display e texto). Depois disso, nenhuma arte nasce do zero.</li>
<li><strong>Crie esqueletos reutilizáveis:</strong> três ou quatro templates mestres — post, story, capa de vídeo e capa de documento — já com suas cores, fontes, margens e rodapé. Arte nova começa copiando o esqueleto, nunca um design em branco.</li>
<li><strong>Trave o que não muda:</strong> bloqueie logo, rodapé e fundo nos mestres. Você edita só título, texto e imagem de cada peça, o que reduz tempo e elimina drift de marca.</li>
<li><strong>Nomeie com padrão:</strong> "POST_mestre_retrato", "STORY_mestre_cta". Em seis meses, seu Canva vira biblioteca encontrável em segundos.</li>
</ul>
<pre>ESQUELETO MINIMO DE MARCA:
  POST retrato mestre   1080x1350  (gancho + dica + CTA)
  STORY mestre          1080x1920  (pergunta + resposta)
  CAPA video mestre     1280x720   (rosto + texto curto)
  TITULO apresentacao   1920x1080  (fundo + titulo grande)
  RODAPE padrao         nome + contato sempre iguais

Regra de ouro:
  toda arte nova = copiar mestre + trocar conteudo
  nunca = design novo do zero sob pressao</pre>
<h2>4. Apresentações que não entediam ninguém</h2>
<p>Slide bom não é documento projetado: é fundo de palco para quem fala. A plateia lê o slide quando você cala e escuta você quando o slide cala. A regra de ouro é brutal de simples: uma ideia por slide, texto mínimo e imagem maior que bala de texto.</p>
<pre>REGRAS DE SLIDE QUE PRENDE:
  1 ideia por slide (precisou de 2? sao 2 ideias)
  texto MINIMO: titulo afirma a conclusao
    "Vendas do Sul cresceram 22%" &gt; "Vendas regionais"
  imagem grande vence lista de bullet points
  1 transicao unica em toda a apresentacao
    (sem pirotecnia slide a slide)
  numero grande e destacado quando o dado e a noticia

Ritmo de apresentacao profissional:
  ~18 slides x 30 segundos = 9 minutos de fala
  cada slide sustenta UMA frase falada forte
  nota do apresentador guarda o detalhe, nao o slide

Modo de apresentacao:
  tela cheia, mouse escondido, apontador laser discreto
  testar projetor antes: fonte minima 24pt no corpo</pre>
<p>Analogia de legenda de filme: o slide é a legenda, você é o ator. Legenda que tenta substituir o filme cansa; legenda que só traduz o essencial libera a atenção para a performance. Se após a reunião ninguém lembra do que você disse mas todos fotografaram os slides, você escreveu um relatório mal formatado, não uma apresentação.</p>
<h2>5. PDF e documentos profissionais que passam credibilidade</h2>
<p>Currículo, proposta, orçamento e mídia kit vivem ou morrem na primeira página. O leitor concede dez segundos para decidir se o documento merece continuar sendo lido. Limpeza, hierarquia e exportação correta decidem esse veredito antes do conteúdo.</p>
<ul>
<li><strong>Currículo:</strong> template limpo em uma coluna, foto apenas se o nicho pedir, PDF exportado com fonte embutida. Duas páginas no máximo para experiência inicial.</li>
<li><strong>Proposta ou orçamento:</strong> capa com nome do cliente, capítulos numerados, rodapé com contato e página final com próximos passos e validade. Documento sem validade vira conversa infinita.</li>
<li><strong>Mídia kit:</strong> quem você é, o que produz, números de alcance com prova e contato direto. Uma página forte vale mais que dez de apresentação.</li>
<li><strong>Impressão exige PDF:</strong> margens de segurança maiores, cores em CMYK quando a gráfica pedir e sangria configurada. PNG de tela impresso vira borrão.</li>
</ul>
<pre>CHECKLIST DE DOCUMENTO PDF:
[ ] nome do arquivo claro (Proposta_NomeCliente_2026.pdf)
[ ] paginacao e rodape com contato em todas as paginas
[ ] sumario quando passa de 4 paginas
[ ] fontes embutidas / PDF flat para fim de leitura
[ ] proxima acao explicita na ultima pagina
[ ] revisao ortografica em voz alta antes de enviar</pre>
<h2>6. Recursos que economizam horas (e a produção em lote)</h2>
<p>Design repetido sob pressa é onde o amador perde dinheiro em tempo. Os recursos abaixo transformam produção em linha de montagem: uma sessão concentrada gera a semana inteira de conteúdo com consistência visual.</p>
<pre>Removedor de fundo (Pro):
  recorte de produto/pessoa em 1 clique, sem Photoshop
  fundo transparente em PNG para usar em qualquer peca

Redimensionamento Magico (Pro):
  1 design → quadrado, retrato, story e capa automatico
  (revisar sempre: o auto-corte erra rostos e preco)

Banco de fotos e videos do Canva:
  filtrar por "gratis" quando o uso for comercial
  conferir licenca do elemento antes de vender a peca

Agendamento (Pro) e historico de versoes:
  publicar direto no Instagram sem baixar e subir
  versoes anteriores recuperaveis a qualquer momento

PRODUCAO EM LOTE (o habito que muda o jogo):
  2h/semana num unico modo: so arte, sem responder msg
  copiar mestres → trocar textos → exportar tudo
  trocar de contexto e o que mata a produtividade criativa</pre>
<div class="tip">⚠ Exportação errada destrói design certo: story exportado como quadrado perde topo e base para a interface do aplicativo; PDF de apresentação com fundo escuro consome tinta e imprime ilegível; logo sem transparência chega com caixa branca sobre qualquer fundo. Confira tamanho, formato e fundo no destino final antes de publicar qualquer peça.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Produza um carrossel de oito slides com gancho, numeração, elemento vazante e CTA único. Teste arrastando no celular e ajuste qualquer slide ilegível.</li>
<li>Crie seus três esqueletos mestres (post, story e capa) já com paleta e fontes da marca salvas na Configuração de Marca.</li>
<li>Monte uma apresentação de dez slides com uma ideia por slide e títulos que afirmam conclusões. Apresente em voz alta cronometrando trinta segundos por slide.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Formato nasce do destino: retrato no feed, vertical no story, área segura nas capas e PDF com margens na impressão.</li>
<li>Carrossel retém com gancho forte, uma ideia por slide numerada, continuidade visual e um único chamado final.</li>
<li>Marca consistente se constrói com kit salvo e esqueletos mestres bloqueados; arte nova copia o mestre, nunca começa do zero.</li>
<li>Apresentação profissional tem uma ideia por slide, título-conclusão e imagem maior que texto; você fala, o slide ilustra.</li>
<li>Produção em lote concentra duas horas semanais e usa redimensionamento, removedor de fundo e mestres para gerar a semana inteira.</li>
</ul>`,
'cv-3': `<p><strong>Nesta aula, você vai aprender a desenhar thumbnails de YouTube que geram clique honesto, a construir um logo mínimo viável profissional que sobrevive ao preto e branco e ao tamanho de favicon, o kit completo de peças que todo negócio precisa e pode ser vendido, e como montar um portfólio que fecha contratos respeitando licenças e direitos.</strong></p>
<h2>1. Thumbnail de YouTube: o anúncio do vídeo</h2>
<p>Thumbnail não é capa decorativa: é o outdoor do vídeo na avenida infinita do feed. Em um segundo, o espectador decide clicar ou rolar. Quem desenha thumbnail como arte de parede perde para quem desenha como anúncio de três metros: rosto, promessa curta e contraste brutal.</p>
<pre>REGRA DOS 3 ELEMENTOS (nada alem disso):
  1 ROSTO com emocao clara (surpresa, duvida, alegria)
     olhos olhando para o texto ou para a chamada
  2 TEXTO de 3 a 5 palavras no maximo
     CONTRASTE maximo: amarelo/branco com contorno preto
     fonte BOLD, caixa alta, leitura a distancia
  3 CONTEXTO visual simples (objeto ou cenario da promessa)

CORES: saturadas e complementares ao feed cinza
  o feed e cinzento — sua thumbnail precisa DESTOAR
  testar combinacao oposta: azul-laranja, roxo-amarelo
  1 cor de fundo dominante + 1 cor de texto

TESTE DO MINI (obrigatorio antes de publicar):
  reduza a arte para 10% do tamanho original
  ainda se le o texto e se entende a emocao?
  se nao le, simplifique: a maioria ve no celular pequeno
  o tempo da marca d'agua do YouTube cobre o canto
  inferior direito — preserve esse canto limpo</pre>
<p>Analogia de capa de revista em banca: manchete curta, rosto expressivo e cor que grita do meio das outras. Ninguém compra revista pela contra-capa. Thumbnail honesta promete exatamente o que o vídeo entrega nos primeiros trinta segundos: clique ganho com mentira vira abandono rápido, e o algoritmo registra a decepção.</p>
<h2>2. Logo: o mínimo viável que parece profissional</h2>
<p>Logo ruim não é logo feio: é logo que quebra no primeiro uso real — some no preto, explode no favicon, vira texto ilegível no avatar do WhatsApp. Logo profissional é o menor sistema visual possível que sobrevive a todos os tamanhos, fundos e impressões.</p>
<ol>
<li><strong>Defina a personalidade em uma palavra:</strong> séria, divertida, tecnológica ou orgânica. Toda decisão seguinte (fonte, cor, ícone) deve servir a essa palavra. Logo sem personalidade definida vira colcha de retalhos.</li>
<li><strong>Comece pela tipografia:</strong> lettermark (iniciais estilizadas) ou nome em fonte característica vence ícone genérico no início. Ícone famoso de banco de imagens denuncia cópia e envelhece rápido.</li>
<li><strong>Limite brutal:</strong> duas fontes no máximo, duas ou três cores, formas simples reconhecíveis sem detalhe. Complexidade some na redução.</li>
<li><strong>Teste preto e branco:</strong> imprima ou exporte em monocromático. Se funciona em preto puro e branco puro, funciona em qualquer sistema.</li>
<li><strong>Teste 32 por 32 pixels:</strong> tamanho de favicon. Se ainda é reconhecível, a marca tem chance em avatar, selo e assinatura.</li>
<li><strong>Entregue o sistema completo:</strong> versão horizontal, versão quadrada para avatar, versão simplificada monocromática para selo e carimbo.</li>
</ol>
<pre>CRITERIO DE REJEICAO RAPIDA DE LOGO:
  - gradiente multicolorido com sombra 3D datada
  - icone generico "nuvem/homem de terno/raio" de banco
  - 4 fontes, 6 cores e slogan grudado no simbolo
  - detalhe fino que desaparece em 32px
  - depende de cor para ser entendido
  Regra: menos = atemporal; mais = datado em 2 anos

PASTA DE ENTREGA DO LOGO:
  logo_principal.png (transparente, alta resolucao)
  logo_avatar.png (quadrado, icone+nominais centrados)
  logo_mono_preto.png / logo_mono_branco.png
  paleta.txt (hexadecimais + nomes das cores)
  fontes.txt (nomes + onde baixar licenca gratuita)</pre>
<div class="tip">💡 Teste de geladeira: cole o logo na porta e afaste três metros. Se você reconhece forma e nome sem esforço, aprovou no critério que importa — distância e pressa. Logo que só funciona ampliado na tela do designer não é logo, é ilustração.</div>
<h2>3. Peças que todo negócio precisa (e que você pode vender)</h2>
<p>Design aplicado é resolver problema de comunicação com estética. Todo negócio pequeno, físico ou digital, precisa das mesmas seis peças básicas. Dominá-las uma a uma monta um serviço completo vendável, com preço de mercado claro e entrega repetível.</p>
<pre>KIT MINIMO VENDÁVEL:
  1. Kit de marca
     logo (3 versoes) + paleta + 2 fontes + papel timbrado
  2. Templates de post (5 a 10 layouts da identidade)
     feed, story, promocao, depoimento, bastidor
  3. Cartao de visita + panfleto ou flyer promocional
  4. Apresentacao comercial (10 slides de venda)
  5. Assinatura de e-mail profissional
  6. Capas para redes (Facebook, LinkedIn, YouTube)

Precificacao freelancer de referencia (2026, Brasil):
  peca avulsa: R$ 150 a R$ 800 conforme complexidade
  kit completo de marca: R$ 800 a R$ 3.000+
  templates de post (lote): R$ 300 a R$ 1.200
  (faixa varia com portfolio, prazo e exclusividade)</pre>
<p>Analogia de kit de primeiros socorros: cada negócio precisa do mesmo básico, e quem monta o kit completo com calma cobra pelo conjunto, não pela peça. Vender "um post" compete com qualquer adolescente com celular; vender "sistema visual pronto para três meses de conteúdo" compete com agência.</p>
<h2>4. Portfólio que fecha contrato (sem esperar cliente)</h2>
<p>Portfólio não se espera: se constrói. Cliente novo não confia em promessa, confia em prova visual organizada. Crie as peças antes do primeiro cliente usando marcas reais como estudo e negócios locais como doadores de case.</p>
<ol>
<li><strong>Monte de cinco a oito peças fictícias</strong> de marcas que você admira ou o rebranding completo de um negócio da sua rua. Fictício declarado vale mais que vazio disfarçado.</li>
<li><strong>Organize por categoria:</strong> marca, social, impresso e thumbnail. Visitante procura um tipo de problema, não uma galeria misturada.</li>
<li><strong>Mostre antes e depois</strong> quando existir reforma visual. O antes prova a dor; o depois prova a cura. É o slide que mais fecha contrato.</li>
<li><strong>Hospede onde o cliente já está:</strong> link público do Canva, Behance, Notion organizado ou Instagram fixado. PDF único com as melhores seis peças sempre à mão para enviar no WhatsApp.</li>
<li><strong>Legende cada peça com resultado:</strong> "nova identidade para cafeteria — cardápio + embalagem + posts". Peça sem legenda é decoração; peça com contexto é argumento de venda.</li>
</ol>
<pre>ESTRUTURA DE APRESENTACAO DE CASE (1 pagina por projeto):
  Problema: como estava a comunicacao antes
  Processo: 2-3 decisoes visuais tomadas e por que
  Entrega: logo + 3 pecas aplicadas em mockup real
  Resultado: numero ou depoimento quando houver
  (sem numero inventado: resultado qualitativo honesto)</pre>
<h2>5. Ética, licenças e direitos (o jurídico básico do designer)</h2>
<p>Arte vendida com elemento roubado vira processo, não portfólio. O Canva concede licenças amplas de uso, mas com limites que todo freelancer precisa conhecer antes de cobrar o primeiro real. Licença ignorada é risco assumido sem perceber.</p>
<ul>
<li><strong>Elementos do Canva:</strong> uso permitido em designs para clientes; elementos isolados não podem ser revendidos como produto próprio nem registrados como marca do designer.</li>
<li><strong>Fontes:</strong> confira a licença de cada fonte — muitas são gratuitas para uso comercial, outras só para uso pessoal. Guarde o nome e a origem no arquivo do projeto.</li>
<li><strong>Fotos de banco:</strong> verifique se a licença cobre uso comercial e redistribuição no material do cliente. Foto com modelo real pode exigir autorização adicional.</li>
<li><strong>Entrega combinada:</strong> defina em contrato ou proposta se o cliente recebe arquivos editáveis ou apenas PDF final. Promessa vaga vira disputa na entrega.</li>
<li><strong>Crédito e prova:</strong> peça autorização para usar a peça no portfólio e agradecer publicamente. Cliente satisfeito citado vale mais que cliente citado à força.</li>
</ul>
<div class="tip">⚠ Nunca registre como sua marca um logo montado com ícone de banco do Canva. Além de violar os termos, qualquer outro assinante pode gerar peça visualmente idêntica amanhã, e sua "marca exclusiva" vira clone. Use banco como trampolim de estudo e construa símbolos próprios ou tipografia trabalhada para entrega final.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe três thumbnails para o mesmo tema de vídeo e rode o teste do mini em dez por cento. Escolha a que lê melhor no celular e anote por que venceu.</li>
<li>Crie um logo mínimo viável lettermark, teste em preto e branco e em trinta e dois pixels, e monte a pasta de entrega com as três versões.</li>
<li>Escolha um negócio local real, refaça gratuitamente uma peça dele e documente o antes e depois em uma página de case pronta para mostrar.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Thumbnail eficiente combina rosto expressivo, texto de três a cinco palavras em contraste máximo e contexto simples, aprovada no teste do mini.</li>
<li>Logo profissional nasce de personalidade definida, tipografia forte, limite de cores e fontes, e sobrevive a preto e branco e favicon.</li>
<li>Todo negócio precisa de kit de marca, templates, impressos, apresentação, assinatura e capas — conjunto vendável como sistema.</li>
<li>Portfólio se constrói com cases fictícios honestos, categorias claras, antes e depois e hospedagem onde o cliente já está.</li>
<li>Ética de licenças protege o freelancer: elemento de banco não vira marca registrada e entrega deve ser combinada antes.</li>
</ul>`,'cpt-1': `<p><strong>Nesta aula, você vai aprender por que edição prende atenção por ritmo e não por corte, a regra de ouro do hook de três segundos, os cortes essenciais (seco, jump cut, cutaway e J/L-cut), o formato vertical com área segura, o fluxo completo de trabalho no CapCut e por que o áudio responde por metade da qualidade percebida do vídeo.</strong></p>
<h2>1. Edição é ritmo, não corte</h2>
<p>Vídeo que prende não é vídeo com mais efeitos: é vídeo cujo cérebro não consegue antecipar o próximo frame. Cada corte, zoom, mudança de ângulo ou entrada de som funciona como um pequeno reinício de atenção. Pense no espectador como malabarista: enquanto você mantém três bolas no ar, ele não pisca; quando uma bola para, ele percebe o truque acabar.</p>
<p>A analogia musical é a mais honesta: edição é bateria, não melodia. O conteúdo é a letra; o ritmo é o que faz o pé bater junto. Vídeo musicalmente certo segura quem discorda do conteúdo; vídeo sem ritmo perde até quem concorda com a mensagem. Por isso esta aula ensina tempo antes de ensinar botão.</p>
<h2>2. A regra de ouro do ritmo (hook, corpo e chamado)</h2>
<pre>HOOK (0 a 3 segundos): gancho visual ou de fala
  SEM intro, SEM logo, SEM "ola pessoal tudo bem?"
  Bom:  "Isso aqui mudou meu video" (promessa direta)
  Bom:  mostrar o resultado ANTES da explicacao
  Ruim: apresentacao longa do canal e do tema

CORPO (miolo do video):
  1 ideia nova a cada 5 a 15 segundos
  corte a cada 2 a 4s em conversa normal
  corte a cada 1 a 2s em dinamica / b-roll rapido
  cada corte remove um porque de sair

CTA FINAL (25 a 30s ou ultimos segundos):
  1 pedido so: seguir, salvar ou comentar
  "salva pra não esquecer" vence lista de 3 pedidos
  pedido duplo compete; pedido unico acontece</pre>
<p>O hook decide em três segundos se o vídeo entra na fila da atenção ou no lixo do scroll. A estrutura profissional abre mostrando o fim — o resultado, o erro ou a pergunta — e só depois volta ao começo. Quem apresenta o canal antes de apresentar a promessa pede atenção emprestada sem oferecer nada em troca.</p>
<h2>3. Cortes essenciais e o que cada um comunica</h2>
<pre>CORTE SECO:
  fim de uma fala → proxima fala, sem respiro
  uso: eliminar "éeé...", respiracoes e silencio morto
  efeito: conversa ganha energia e objetividade

JUMP CUT:
  mesmo enquadramento, zoom leve apos o corte
  uso: vlog e explicacao direta em que o salto
       de tamanho marca a passagem do tempo
  efeito: ritmo sem precisar trocar de camera

CUTAWAY (b-roll):
  imagem de apoio SOBRE a fala principal
  uso: ilustrar o que esta sendo dito
    fala "comprei esse microfone" → imagem do microfone
  regra: b-roll ILUSTRA, nunca distrai do assunto

L-CUT e J-CUT (audio desencontrado):
  voz continua sobre a imagem nova (L-CUT)
  som da proxima cena entra antes dela (J-CUT)
  uso: transicoes de assunto suaves, entrevistas
  efeito: o video respira sem perder continuidade</pre>
<p>Cada corte comunica algo subliminar: o seco diz "seja direto", o jump cut diz "o tempo passou", o cutaway diz "confie, eu mostro", o J/L-cut diz "esta conversa continua". Escolher corte sem saber o que ele diz é como pontuar uma frase com vírgula onde devia haver ponto final: o texto continua, mas o sentido tropeça.</p>
<h2>4. Formato vertical: o padrão de 2026 e a área segura</h2>
<p>O vídeo curto vertical é o formato dominante da atenção móvel. A tela do celular é retrato, o polegar rola na vertical e os aplicativos reservam topo e base para nome, botões e legendas próprias. Quem desenha texto importante fora da área segura entrega a mensagem coberta pela interface.</p>
<pre>FORMATO 9:16 (1080 x 1920):
  Reels, TikTok, Shorts, Status — o padrao de 2026

REGRA DOS 30%:
  topo e base livres para a interface das apps
    (nome de usuario, botoes, legenda da plataforma)
  texto importante concentrado no centro vertical
  rosto no terco superior-medio, nunca colado no topo
  CTA visual nunca na base onde fica "Responder"

CAPCut na pratica:
  Novo projeto → proporcao 9:16 antes de importar
  grade de area segura ajuda a posicionar legendas
  testar o video publicado: interface cobre algo?
  Se sim, reposicionar e rexportar — nao aceitar o erro</pre>
<p>Analogia de palco com cortinas laterais: a área útil de atuação fica no centro iluminado, e as bordas são infraestrutura da casa. Ator que invade a coxia coberta pelas cortinas desaparece para metade da plateia. Vertical bom é vertical desenhado para a tela real com interface, não para a tela limpa do editor.</p>
<h2>5. Fluxo de trabalho no CapCut em seis movimentos</h2>
<ol>
<li><strong>Importe tudo primeiro</strong> — vídeos, áudios e imagens — em um projeto novo já com proporção vertical definida. Buscar arquivo no meio da edição quebra o ritmo de quem edita.</li>
<li><strong>Monte o esqueleto:</strong> corte a fala inteira antes de qualquer efeito, removendo erros, repetições e silêncios. Estrutura de ossos antes da maquiagem.</li>
<li><strong>Adicione ritmo:</strong> b-roll ilustrativo, zooms de ênfase e transições secas na sequência da fala final. Efeito antes da estrutura é decoração sobre areia.</li>
<li><strong>Legendas automáticas:</strong> gere no CapCut (Legendas automáticas) e revise nome próprio por nome próprio. A inteligência artificial erra justamente o que mais importa: nomes, marcas e gírias do nicho.</li>
<li><strong>Música e efeitos sonoros por baixo:</strong> volume muito abaixo da voz, com batida só como textura. Som que disputa com a fala vira irritação em dez segundos.</li>
<li><strong>Exporte para a plataforma:</strong> 1080p, trinta ou sessenta quadros por segundo conforme o movimento, bitrate recomendado. Exportação comprimida demais lava o rosto e destrói a legenda.</li>
</ol>
<pre>CHECKLIST DE EXPORTACAO VERTICAL:
[ ] proporcao 9:16 e 1080x1920 confirmados
[ ] texto essencial dentro da area segura central
[ ] legendas revisadas (nomes proprios corrigidos)
[ ] voz a frente da musica em todo o video
[ ] primeiros 3 segundos sem intro nem vinheta
[ ] assistir inteiro no celular antes de publicar</pre>
<h2>6. Áudio: metade da qualidade percebida</h2>
<p>Espectador tolera imagem média por minutos; áudio ruim ele abandona em segundos. Microfone longe da boca, eco de banheiro e música disputando com a voz são os três motivos silenciosos de scroll mais comuns. Áudio é metade do vídeo porque o cérebro processa voz como presença humana — som sujo quebra a presença.</p>
<pre>REGRAS RAPIDAS DE AUDIO:
  - voz SEMPRE a frente: musica a 15-20% do volume
    (em escala de trilha: −20dB sob a voz)
  - reduzir ruido: CapCut → "Reduzir ruido" no clipe
    (cuidado: excesso deixa voz metalica e robótica)
  - normalizacao: pico entre −3 e −6dB
    (nem estourado, nem sussurrado no fone alheio)
  - efeito "whoosh/pop" so em viradas importantes
    cada corte com som vira poluicao em 1 minuto
  - teste final SEMPRE no fone de ouvido barato
    e no alto-falante do celular em ambiente comum</pre>
<div class="tip">💡 Exercício brutal que ensina edição: pegue um vídeo seu de três minutos (qualquer fala gravada) e corte para sessenta segundos mantendo três mensagens. A redução de cento e oitenta segundos para sessenta revela o que realmente importa dizer — e esse discernimento vale mais que qualquer tutorial de efeito.</div>
<div class="tip">⚠ Áudio de ambiente com vento, geladeira e rua ao fundo destrói retenção mesmo com imagem perfeita. Grave perto das paredes macias, longe de janelas abertas, e use o microfone o mais próximo possível da boca com proteção contra plosivas. Se o teste de dez segundos soar ecoado, ajuste a sala antes de gravar o vídeo inteiro.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Edite um vídeo de três minutos para sessenta segundos mantendo três mensagens e um hook de três segundos sem introdução. Exporte em vertical e revise legendas nome a nome.</li>
<li>Refaça um trecho usando corte seco, jump cut, cutaway e J-cut, anotando qual função comunicativa cada um cumpriu naquele ponto.</li>
<li>Teste o áudio final em alto-falante de celular e em fone barato. Ajuste música e normalização até a voz vencer em ambos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Edição que retém funciona como ritmo: o cérebro não antecipa o próximo frame e reinicia atenção a cada corte bem colocado.</li>
<li>Estrutura vencedora abre com hook de três segundos, entrega uma ideia a cada cinco a quinze segundos e fecha com um único chamado.</li>
<li>Cortes seco, jump cut, cutaway e J/L-cut comunicam objetividade, passagem do tempo, prova visual e continuidade, respectivamente.</li>
<li>Vertical profissional respeita área segura: texto essencial no centro, topo e base livres para a interface do aplicativo.</li>
<li>Fluxo CapCut monta esqueleto de fala, adiciona ritmo, legenda revisada, áudio sob a voz e exportação correta para publicar.</li>
</ul>`,
'cpt-2': `<p><strong>Nesta aula, você vai aprender a desenhar legendas que retêm quem assiste sem som, a usar texto animado com hierarquia em movimento, a aplicar efeitos e transições com propósito em vez de enfeite, a filmar e usar b-roll que valoriza qualquer vídeo, a criar um look de cor consistente e a sincronizar cortes com a batida da música.</strong></p>
<h2>1. Legendas: o item que mais retém (e o mais ignorado)</h2>
<p>Grande parte da audiência assiste sem som em algum momento do dia: no transporte, no trabalho, com criança dormindo ao lado. Vídeo sem legenda entrega metade da mensagem para essa maioria silenciosa. Legenda boa não transcreve: ela guia o olho palavra por palavra como trilha de leitura.</p>
<pre>ESTILO DE LEGENDA QUE FUNCIONA:
  - fonte BOLD com contorno ou sombra grossa
    (legivel sobre qualquer fundo: pele, ceu, produto)
  - 1 a 3 palavras por vez (efeito karaoke)
    ou frases curtas de ate 5 palavras
  - posicao fixa no terco inferior-central
    FORA da area coberta pela interface do app
  - palavra-chave em 1 cor da marca (so ela)
    tudo colorido = nada destacado

Fluxo no CapCut:
  Legendas automaticas → gerar → revisar em lote
  corrigir nomes proprios, marcas e girias
    (a IA erra exatamente o vocabulario do nicho)
  tempo: legenda entra JUNTO com a fala, sem delay
  palavra atrasada quebra a leitura como dublagem ruim</pre>
<p>Analogia de karaokê de estação de metrô: a palavra acende exatamente quando é pronunciada, e o olho segue a luz sem esforço. Legenda em bloco corrido atrás do vídeo é parede de texto que o dedo rola para longe; legenda curta e sincronizada é caminho iluminado.</p>
<h2>2. Texto animado: hierarquia em movimento</h2>
<p>Texto em vídeo disputa atenção com rosto, gesto e cenário. Animação correta entrega o texto no instante em que ele deve ser lido e some antes de competir com a próxima fala. O erro clássico é animar tudo: quando tudo se move, nada pede atenção.</p>
<pre>PADROES QUE FUNCIONAM:
  Titulo/hook: entrada "pop" (escala 0→100% em 0,2s)
    impacto imediato na abertura do video
  Bullet points: entram UM A UM sincronizados
    com a fala (o texto acompanha, nunca adianta)
  Numeros e dados: destaque em cor + zoom leve
    o dado e a noticia; o resto e contexto

ORCAMENTO DE ESTILOS:
  MAXIMO 2 estilos de animacao de texto por video
  mais que isso vira carnaval, nao comunicacao
  consistencia de estilo entre videos = identidade
    (mesma fonte, mesma entrada, mesma cor de destaque)</pre>
<p>Pense no texto animado como ator coadjuvante: ele entra em cena na deixa certa, fala a frase dele e sai sem roubar o palco. Se o texto aparece três segundos antes da fala, o espectador já leu e perde o interesse na voz; se aparece depois, ele já desistiu de ler. Sincronia é o efeito especial mais barato e mais poderoso do editor.</p>
<h2>3. Efeitos e transições com propósito (ou não use)</h2>
<p>Efeito bom se percebe pela ênfase que cria, não pela lembrança de que esteve ali. Transição brilhante que ninguém pediu rouba segundos de atenção de quem devia estar ouvindo a mensagem. A regra prática: duas ou três transições por vídeo, sempre a serviço de uma virada.</p>
<pre>TRANSICOES PERMITIDAS (em dose pequena):
  - corte seco (a transicao invisivel que sempre funciona)
  - zoom blur em viradas de assunto
  - whip pan (pan rapido) em mudancas de cena
  NUNCA: estrelas, coracoes, cortinas e flips datados
  mais de 3 transicoes decorativas = video de formatura 2010

EFEITOS FUNCIONAIS:
  realce/brilho: destacar produto ou detalhe chave
  shake leve: impacto de uma palavra ou resultado
  blur seletivo: foco no rosto, fundo desfocado
  velocidade em rampa: lento→rapido em acao
  timelapse: esperas e processos longos
  slow motion: apenas no climax que merece peso

Criterio unico:
  se remover o efeito nao muda o entendimento,
  o efeito era enfeite — remova de verdade</pre>
<h2>4. B-roll: o segredo dos vídeos que parecem caros</h2>
<p>Vídeo caro não é vídeo com câmera cara: é vídeo cuja imagem muda na hora certa ilustrando a fala. B-roll é a segunda câmera que todo criador carrega no bolso: mãos digitando, tela do celular, objeto do nicho em detalhe. Quem filma b-roll com intenção edita em cima de um banco de imagens pessoal.</p>
<pre>O QUE FILMAR COMO BANCO PESSOAL:
  - maos digitando, cafe, teclado, tela do celular
  - percurso: cidade, natureza, escritorio em movimento
  - objetos do nicho (produto, ferramenta, documento)
  - detalhes macro: textura, brilho, movimento do produto

COMO USAR NA EDICAO:
  sobre a fala, ILUSTRANDO o que esta sendo dito
  duracao tipica: 2 a 4 segundos por insercao
  SEMPRE com movimento leve: zoom lento ou pan suave
    imagem estatica longa parece erro de travamento
  cortar de volta para o rosto no fechamento da ideia
    (a presenca humana ancora a emocao)</pre>
<p>Analogia de documentário de natureza: o narrador fala da presa enquanto a imagem mostra a presa caçando. Sem a imagem correspondente, a fala vira sermão; com ela, vira evidência. B-roll transforma afirmação em demonstração — e demonstração retém três vezes mais que descrição.</p>
<h2>5. Cor: o look profissional e consistente</h2>
<p>Cor de vídeo é assinatura: o espectador reconhece seu canal pela temperatura da imagem antes de ler o nome. O ajuste certo acorda a cena sem falsificar a pele. O ajuste exagerado entrega filtro de rede social comprado em promoção.</p>
<pre>CAPCut → Ajustar (brilho, contraste, saturacao):
  - saturacao +5 a +10 (o video "acorda")
  - contraste +5 a +10 (sai o aspecto lavado)
  - brilho: perto de zero; cena escura se resolve
    na iluminacao da gravacao, nao no slider depois
  - temperatura: quente para intimidade/culinaria,
    fria para tecnologia e formalidade

CONSISTENCIA QUE CRIA IDENTIDADE:
  criar 1 ajuste padrao e aplicar em TODOS os videos
  mesma fonte de texto sobre imagem em toda a serie
  feed com 9 capas de look parecido = marca reconhecivel
  salvar preset com nome do canal e reutilizar sempre

⚠ Limite saudavel:
  pele natural vence laranja saturado;
  se a mao do apresentador parece cenoura,
  volte 5 pontos de saturacao e contraste</pre>
<h2>6. Ritmo com música: cortes que dançam com a batida</h2>
<ol>
<li><strong>Escolha a música primeiro</strong> — tendência da plataforma ou trilha da marca — porque ela define o metrônomo de todas as decisões seguintes.</li>
<li><strong>Marque as batidas:</strong> no CapCut, a detecção automática de ritmo ("Ritmo") coloca marcadores onde o corte rende mais.</li>
<li><strong>Sincronize cortes e zooms nas batidas:</strong> imagem que muda junto com o som produz sensação física de movimento, mesmo com conteúdo parado.</li>
<li><strong>Mantenha a voz acima de tudo:</strong> música guia o corpo, voz guia a mente. Batida boa nunca cobre a palavra que carrega a mensagem.</li>
</ol>
<pre>SEQUENCIA PRATICA (video com musica guia):
  1 importar musica → ouvir batida completa 1x
  2 marcar batidas fortes na timeline
  3 colocar cortes de imagem nos marcadores
  4 ajustar falas para caber entre batidas
  5 abaixar musica sob a voz (−15 a −20dB)
  6 exportar e assistir SACANDO o fone:
     a batida ainda se sente sem som alto?</pre>
<div class="tip">💡 Legenda é acessibilidade e estratégia ao mesmo tempo: quem assiste sem som não é exceção, é a maioria em vários momentos do dia. Trate a legenda como segunda trilha obrigatória do vídeo — revisada nome a nome, sincronizada palavra a palavra — e metade da sua audiência marginal vira audiência fiel.</div>
<div class="tip">⚠ Efeito e animação em excesso custam retenção, não a adicionam. Se em três vídeos seguidos você usa a mesma transição brilhante, o público começa a prever o truque. Previsibilidade em truque visual vira tédio; guarde efeitos raros para viradas raras e deixe o corte seco trabalhar no resto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Legende um vídeo de sessenta segundos no estilo karaokê com palavra-chave colorida e revise cada nome próprio. Publique teste privado e assista sem som.</li>
<li>Filme um banco pessoal de dez b-roll do seu nicho com movimento leve e edite um vídeo usando ao menos quatro inserções ilustrando a fala.</li>
<li>Crie seu preset de cor padrão, aplique em três vídeos antigos diferentes e compare a identidade visual do conjunto lado a lado.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Legendas curtas, em negrito com contorno, sincronizadas e revisadas retêm quem assiste sem som e guiam o olho como karaokê.</li>
<li>Texto animado funciona com no máximo dois estilos por vídeo, entrando na deixa da fala e saindo sem competir.</li>
<li>Efeitos e transições servem à ênfase: duas ou três por vídeo, sempre ligadas a uma virada de assunto.</li>
<li>B-roll ilustra a fala com movimento leve por dois a quatro segundos e transforma afirmação em demonstração.</li>
<li>Look de cor consistente e cortes sincronizados à batida criam identidade reconhecível e sensação física de ritmo.</li>
</ul>`,
'cpt-3': `<p><strong>Nesta aula, você vai aprender o ciclo completo do conteúdo vertical da ideia à análise, a fórmula de roteiro de trinta segundos, o que realmente importa na publicação, os três números de analytics que decidem seu próximo vídeo e as formas realistas de monetização do criador pequeno sem promessa vazia.</strong></p>
<h2>1. O ciclo do conteúdo vertical em sete movimentos</h2>
<p>Vídeo vertical consistente não nasce de inspiração: nasce de ciclo repetido. Quem trata cada publicação como evento isolado sofre a cada postagem; quem opera um ciclo enxuto transforma cada vídeo em dado para o próximo. Pense em linha de produção artesanal: ideia vira roteiro, roteiro vira take, take vira edição.</p>
<pre>O CICLO COMPLETO:
  IDEIA → ROTEIRO (3 frases) → GRAVACAO (1 take limpo)
  → EDICAO (ritmo + legenda) → LEGENDA DO POST
  → PUBLICACAO (horario do seu publico)
  → ANALISE (retencao e compartilhamento)
  → PROXIMO VIDEO (o que reteve, faca mais disso)

Versao curta executavel em 1 hora:
  0-5 min  roteiro de 3 frases no bloco de notas
  5-15 min gravacao com luz de janela e tripé improvisado
  15-45 min edicao: esqueleto, ritmo, legenda revisada
  45-55 min legenda do post + capa (frame forte)
  55-60 min publicar e anotar horario executado</pre>
<p>Analogia de agricultor: plantar, colher, medir a safra e plantar de novo no talhão certo. Quem planta sem medir colhe sempre o mesmo erro. A análise semanal fecha o ciclo e transforma chute em método: o vídeo que reteve setenta por cento vira modelo, o que reteve vinte vira diagnóstico de gancho.</p>
<h2>2. Roteiro de trinta segundos: a fórmula enxuta</h2>
<p>Trinta segundos comportam uma promessa, um contexto e dois ou três pontos — nunca um curso inteiro. A fórmula abaixo distribui o tempo como orçamento de atenção: segundos iniciais compram o direito de continuar, segundos finais convertem atenção em ação.</p>
<pre>0-3s   GANCHO: afirmacao forte, pergunta ou resultado
       "Seu video nao cresce por UM motivo"
       "Eu testei 3 hooks: so 1 reteve 80%"
       (o que vem DEPOIS do scroll nao existe)

3-10s  CONTEXTO: a dor do publico em 1 frase
       "Porque a intro longa mata antes da entrega"
       nomear o problema cria identificacao imediata

10-25s CONTEUDO: 2 a 3 pontos rapidos e concretos
       1 ponto a cada ~5s, cada um com exemplo visual
       "ponto um: corte o ola; ponto dois: ..."

25-30s CTA: 1 pedido unico e especifico
       "salva pra nao esquecer" / "comenta HOOK"
       nunca pedir seguir + salvar + comentar juntos</pre>
<p>Roteiro de verdade cabe em três frases no bloco de notas: a promessa do gancho, a lista de pontos e o pedido final. Quem escreve texto completo para decorar trava na palavra errada; quem decora intenções fala com naturalidade corrigindo o rumo ao vivo. O roteiro enxuto é mapa, não roteiro de teatro.</p>
<h2>3. Publicação: o que importa de verdade (e o que é folclore)</h2>
<p>Horário mágico universal não existe; existe horário do seu público medido nos seus dados. Hashtag genérica de milhões de posts não distribui ninguém. O que funciona é consistência testável: repetir cadência por semanas e deixar os números escolherem o horário.</p>
<pre>HORARIO:
  teste 2 a 3 horarios por 2 semanas completas
  (ex: almoco, fim de tarde, noite)
  dados dos seus seguidores &gt; dica generica de blog
  anotar horario de cada post e comparar retencao

LEGENDA DO POST (que e diferente da legenda do video):
  primeira linha = gancho (aparece antes de "ver mais")
  corpo curto: contexto em 3-4 linhas + quebra de ritmo
  fechamento com a pergunta do CTA do video

HASHTAGS:
  3 a 5 do NICHO ("#edicaodevideo", "#reelsbrasil")
  nao use "#fyp" "#viral" "#explore" vazias
  nicho pequeno entrega preciso; nicho gigante enterra

CAPA E FREQUENCIA:
  escolher frame forte ou subir capa desenhada
  consistencia &gt; volume:
    3/semana mantido por 6 meses vence
    7/dia por 2 semanas seguidas de sumico</pre>
<div class="tip">💡 Teste de publicação honesto: publique o mesmo tipo de vídeo em três horários diferentes durante duas semanas e compare retenção, não visualizações brutas. O horário que retém mais é o seu horário — o algoritmo distribui, mas quem segura a audiência é você.</div>
<h2>4. Analytics: os três números que decidem</h2>
<p>Plataforma mostra dezenas de métricas para distrair. Três delas mandam no destino do próximo vídeo. Retenção diz se o conteúdo segurou; compartilhamento diz se vale enviar a alguém; seguidores por vídeo dizem se o público certo está chegando. O resto é relatório para preencher domingo à noite.</p>
<pre>1. RETENCAO (% que assiste ate o fim ou ate o meio)
   &gt;70% ate o fim = conteudo forte, replique o formato
   &lt;30% = corte o video pela metade ou refaca o gancho
   queda brusca no segundo X = exatamente aquele trecho
     (intro longa, explicacao lenta, silencio morto)

2. TAXA DE COMPARTILHAMENTO (envios / visualizacoes)
   o sinal mais pesado para distribuicao ampla
   conteudo util e identificavel e o mais enviado
   pergunta-teste: "isso merece ir para o grupo da familia?"

3. SEGUIDORES GANHOS POR VIDEO
   qualidade de publico acima de viralidade vazia
   100 seguidores do nicho certo &gt; 10.000 curiosos
   (curioso nao compra, nao volta, nao indica)</pre>
<p>Analogia de termômetro médico: três medições bem lidas orientam o tratamento; trinta medições mal lidas geram ansiedade. Leia retenção para corrigir o vídeo, compartilhamento para escolher o tema e seguidores para validar o nicho. Decida o próximo vídeo com essas três leituras na mão, não com impressão de sucesso.</p>
<h2>5. Monetização realista do criador pequeno</h2>
<p>Plataforma paga bônus variável e instável; serviço, produto e parceria pagam valor previsível. Quem constrói audiência pequena com confiança vende solução real para problema real. A ordem de entrada de dinheiro quase nunca começa no programa de anúncios.</p>
<pre>Fontes reais (na ordem em que costumam aparecer):
  1. SERVICOS com portfolio = seus proprios videos
     edicao, social media, consultoria do nicho
     (o video bom e ao mesmo tempo vitrine e prova)
  2. PRODUTOS DIGITAIS proprios
     curso curto, template, ebook, planilha — margem alta
  3. PARCERIAS nichadas
     micro-influencer: R$ 200 a R$ 2.000 por entrega
     conforme nicho, alcance real e prova de retencao
  4. AFILIADOS honestos
     apenas produto que voce USA e testou publicamente
  5. Programas de bonus/ads das plataformas
     variam por pais e campanha — nao conte com isso
     como salario nos primeiros meses

Meta de 90 dias honesta:
  30 videos publicados + 3 cases de servico fechados
  &gt; 1 video viral perdido no feed de celebridade</pre>
<h2>6. Ética, direitos e saúde mental do criador</h2>
<ul>
<li><strong>Direitos autorais de música:</strong> use apenas biblioteca licenciada da plataforma ou faixa com licença comercial comprovada. Música popular fora da biblioteca rende vídeo mudo, derrubado ou processo — nunca use "só um trechinho" como defesa automática.</li>
<li><strong>Conteúdo de terceiros:</strong> transforme com comentário, reação ou educação nova. Repostar seco de outro criador rouba audiência e reputação em vez de construir a sua.</li>
<li><strong>Privacidade:</strong> borre rosto, placa e documento de terceiros filmados em público. Autorização verbal simples evita problema desproporcional ao alcance inicial.</li>
<li><strong>Saúde mental:</strong> comentário é chuva — parte é crítica útil, parte é clima. Leia semanalmente em bloco, extraia aprendizado e responda com calma programada, não com impulso.</li>
</ul>
<div class="tip">⚠ Não compre seguidores, curtidas ou visualizações para "parecer maior". Plataforma detecta padrão artificial, derruba distribuição do perfil inteiro e você destrói justamente a retenção real que construiu. Crescimento comprado é dívida: aparece bonita no contador e cobra juros na entrega seguinte.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva três roteiros de trinta segundos usando gancho, contexto, dois pontos e CTA único. Grave um, edite em uma hora e publique em horário anotado.</li>
<li>Analise seus três últimos vídeos pelos três números (retenção, compartilhamento e seguidores). Escreva uma frase de diagnóstico por vídeo e uma decisão para o próximo.</li>
<li>Escolha a sua primeira fonte de monetização realista entre serviço, produto e parceria. Monte a oferta em três linhas: problema, entrega e prova que seus vídeos já demonstram.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Ciclo vertical produtivo encadeia roteiro curto, gravação limpa, edição ritmada, publicação testada e análise que alimenta o próximo vídeo.</li>
<li>Roteiro de trinta segundos distribui gancho, contexto, dois ou três pontos concretos e um único chamado.</li>
<li>Publicação eficaz usa horário medido nos seus dados, primeira linha-gancho, hashtags de nicho e cadência consistente.</li>
<li>Retenção, compartilhamento e seguidores por vídeo são os três números que decidem tema, formato e nicho.</li>
<li>Monetização real do criador pequeno vem de serviços, produtos e parcerias; bônus de plataforma é complemento instável.</li>
</ul>`,'it-1': `<p><strong>Nesta aula, você vai aprender o modelo mental correto dos modelos de linguagem, por que eles alucinam fatos com aparência de verdade, a engenharia de prompt com seis elementos, a iteração em rodadas que transforma resposta mediana em entrega profissional e o que nunca deve ser colado numa IA.</strong></p>
<h2>1. O modelo mental correto: prever, não saber</h2>
<p>ChatGPT, Claude, Gemini e congêneres são modelos de linguagem treinados para prever o próximo token — palavra ou pedaço de palavra — mais provável dado o contexto. Isso não é banco de dados consultado: é geração contínua guiada por estatística de textos vistos no treinamento. Entender essa frase economiza meses de frustração e de vergonha pública com dado inventado.</p>
<ul>
<li><strong>Excelente para:</strong> rascunhar, resumir, traduzir, explicar didaticamente, programar código-base, gerar ideias, reescrever em outro tom. Tarefas de forma e estrutura, não de fato bruto.</li>
<li><strong>Perigosa para:</strong> datas, números exatos, citações, leis vigentes, fatos recentes e qualquer coisa que será assinada por você. A forma sai perfeita mesmo quando o conteúdo nasce errado.</li>
</ul>
<p>Analogia do aluno brilhante que improvisa: ele fala com fluência impecável, estrutura elegante e confiança total — inclusive sobre o assunto que decorou errado ontem. Fluência não é evidência. O profissional experiente escuta a aula inteira com prazer e confere os números no fim, na fonte.</p>
<h2>2. Alucinação: o bug que você precisa respeitar</h2>
<pre>Como a alucinacao se manifesta:
  - citacao inventada (autor + obra + pagina que
    nao existem, formatadas com perfeita credibilidade)
  - dado estatistico plausivel PORem errado
    (percentual, ano e fonte emoldurados com seriedade)
  - lei/regra desatualizada apresentada como vigente
  - referencia bibliografica com DOI falso

REGRA DE OURO DE VERIFICACAO:
  FATOS VERIFICAVEIS → confirme na fonte primaria
    (numero, data, lei, cita, preco, prazo)
  TEXTO / IDEIA / ESTRUTURA → confie, refine e assine
    (rascunho, resumo, roteiro, explicacao)

Teste rapido anti-alucinacao em qualquer resposta:
  "me mostre a fonte" so funciona se o modelo tiver
  navegacao; sem navegacao, ele INVENTA a fonte tambem
  → verifique fora da conversa, sempre</pre>
<p>O modelo preenche lacunas com texto plausível porque foi treinado para continuar sequências verossímeis, não para declarar ignorância. "Não sei" raramente compete com uma resposta bonita e completa. Por isso o prompt forte pede explicitação de incerteza e separa fato verificável de sugestão criativa — você nomeia o risco antes dele virar relatório entregue.</p>
<h2>3. Prompt engineering: a habilidade do ano</h2>
<p>Prompt fraco pede o produto final sem especificar nada: a IA devolve o exemplo mais comum da internet. Prompt forte descreve papel, tarefa, contexto, formato e critério como quem briefa um profissional competente. A diferença entre as duas respostas costuma ser de horas de retrabalho.</p>
<pre>PROMPT FRACO:
  "escreve um e-mail"
  → generico, longo, tom errado, sem assunto util

PROMPT FORTE (copie a estrutura):
  "Voce e assistente executiva experiente.
   Escreva e-mail profissional para cliente solicitando
   reuniao sobre o projeto Atlas (prazo: sexta-feira).
   Tom: cordial e direto, sem bajulacao.
   Formato: linha de assunto + 2 paragrafos curtos
   + fechamento com dia/horario sugeridos.
   Maximo 120 palavras."

Resultado esperado: pronto para revisar em 1 minuto
  (em vez de reescrever do zero por 20 minutos)</pre>
<p>Pense no prompt como briefing de cliente para agência: quanto mais claro o briefing, menos idas e vindas. "Faça bonito" não orienta ninguém; "azul-marinho, tipografia forte, foco no preço" orienta. O mesmo vale para texto, planilha e código. Clareza no pedido é metade da qualidade da entrega.</p>
<h2>4. Os seis elementos de um bom prompt (mapa completo)</h2>
<ol>
<li><strong>Papel:</strong> "Você é [especialista]..." — assistente executiva, professor de matemática, revisor jurídico, analista de vendas. O papel calibra vocabulário, profundidade e tom em uma frase.</li>
<li><strong>Tarefa:</strong> verbo concreto no imperativo: reescreva, resuma, critique, compare, converta, gere opções. "Fale sobre o tema" é desejo; "resuma em cinco bullets" é tarefa executável.</li>
<li><strong>Contexto:</strong> para quem, por quê, em que situação. Texto para cliente final difere de texto para diretoria mesmo com o mesmo tema; o contexto é o que impede a resposta genérica.</li>
<li><strong>Formato:</strong> bullets, tabela, parágrafo único, número de palavras, estrutura com títulos. Formato pedido explicitamente elimina metade das rodadas de ajuste.</li>
<li><strong>Exemplo (few-shot):</strong> um ou dois exemplos do padrão desejado valem mais que dez adjetivos. Mostre o antes e o depois que você aprova.</li>
<li><strong>Critério:</strong> restrições negativas e positivas: "evite jargão", "inclua um exemplo prático", "máximo três parágrafos", "marque como [incerto] o que não souber".</li>
</ol>
<pre>MOLDE REUTILIZAVEL (guarde e adapte):
  Papel: Voce e [funcao com nivel de senioridade].
  Tarefa: [verbo] + [objeto concreto].
  Contexto: publico [X], objetivo [Y], situacao [Z].
  Formato: [bullets/tabela/paragrafos], [limite].
  Exemplo: [cole 1 trecho no padrao aprovado].
  Criterio: [evite... / inclua... / se nao souber, sinalize].

Exemplo preenchido (relatorio):
  Papel: analista financeiro senior.
  Tarefa: explique a queda de receita do trimestre.
  Contexto: diretoria nao tecnica, reuniao de 15 min.
  Formato: 3 paragrafos curtos + tabela de 3 causas.
  Criterio: sem juridiquês; numeros com fonte indicada.</pre>
<h2>5. Iteração: o diálogo é o produto</h2>
<p>Prompt perfeito de primeira não existe porque qualidade sai de comparação, não de adivinhação. Profissional experiente conversa em rodadas: pede, lê criticamente, ajusta uma variável por vez e converge. Quatro rodadas curtas entregam o que quarenta minutos de prompt solitário não entregam.</p>
<pre>SEQUENCIA REAL DE ITERACAO:
  R1 prompt inicial → resposta 70% boa (estrutura ok)
  R2 "melhore o tom para mais formal e direto"
     → ajuste de voz sem mudar conteudo
  R3 "encurte 30% e adicione um exemplo pratico"
     → densidade e concretude sob medida
  R4 "agora versao para cliente final, sem jargao"
     → adaptacao de publico no mesmo esqueleto

Regras de iteracao eficiente:
  - mude UMA variavel por rodada (tom OU tamanho OU foco)
  - aponte o trecho exato: "o paragrafo 2 ficou longo"
  - peca comparacao: "versao A x B, qual e mais direta?"
  - feche com pedido de revisao: "revise como editor senior"</pre>
<p>Analogia de escultura: ninguém tira uma estátua perfeita do bloco na primeira martelada. O escultor bate, observa, lixa e prova de novo. Iterar com IA é o mesmo ofício em minutos: cada rodada remove um excesso e aproxima a forma final. Quem desiste na primeira resposta reclama da ferramenta; quem itera entrega trabalho assinável.</p>
<h2>6. O que nunca colar numa IA (privacidade primeiro)</h2>
<ul>
<li><strong>Dados de clientes e empresas sob sigilo:</strong> contratos, planilhas com nomes e valores identificáveis e estratégias internas não pertencem a caixas de chat públicas.</li>
<li><strong>Segredos de acesso:</strong> senhas, chaves de API, tokens e documentos pessoais jamais devem entrar no prompt, mesmo "só para testar".</li>
<li><strong>Saúde e finanças individuais identificáveis:</strong> sem anonimização, dado sensível vira vazamento com potencial legal sob a LGPD.</li>
<li><strong>Anonimização prática:</strong> troque nomes por "Pessoa A", empresa por "Empresa X", valores por faixas ("entre 10 e 20 mil"). A estrutura da tarefa continua igual; a exposição desaparece.</li>
<li><strong>Ambiente corporativo:</strong> muitas empresas oferecem IA licenciada com política de retenção definida. Use a ferramenta oficial quando existir; na dúvida, pergunte ao setor responsável antes de colar documento.</li>
</ul>
<div class="tip">💡 Exercício de hoje, não de amanhã: escolha uma tarefa real (e-mail, relatório ou estudo) e refaça com os seis elementos, guardando as duas versões lado a lado. Em uma semana a comparação vira hábito — e duas horas de trabalho por dia voltam para você sem perda de qualidade.</div>
<div class="tip">⚠ Nunca assine número, data, citação ou regra legal gerada por IA sem conferir na fonte primária. A alucinação mais perigosa não é a óbvia: é a plausível, bem formatada e entregue com confiança absoluta. Se a informação vai para cliente, contrato ou prova, ela passa pela sua verificação ou não sai.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva três prompts fracos seus usando papel, tarefa, contexto, formato, exemplo e critério. Compare tempo de revisão antes e depois.</li>
<li>Conduza uma iteração em quatro rodadas sobre um texto real, mudando uma variável por rodada (tom, tamanho, foco, público) e anotando o ganho de cada volta.</li>
<li>Anonimize um documento de trabalho trocando nomes e valores identificáveis e execute a mesma tarefa com a versão anonimizada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Modelos de linguagem geram continuação mais provável, não consultam banco de fatos: fluência não é evidência.</li>
<li>Alucinação preenche lacunas com texto plausível; fato verificável sempre se confere na fonte primária.</li>
<li>Prompt forte combina papel, tarefa, contexto, formato, exemplo e critério — briefing completo em vez de pedido vago.</li>
<li>Iteração em rodadas converte resposta mediana em entrega profissional mudando uma variável por vez.</li>
<li>Dado sigiloso, segredo de acesso e informação sensível identificável nunca entram em IA pública sem anonimização.</li>
</ul>`,
'it-2': `<p><strong>Nesta aula, você vai aprender os fluxos de trabalho com IA organizados por área profissional, como combinar IA com Word, Excel, Gmail e reuniões, como funciona a automação com n8n e APIs como nível seguinte, qual IA escolher para cada tipo de tarefa em 2026 e onde o tempo realmente volta quando a ferramenta entra na rotina.</strong></p>
<h2>1. IA por função: o mapa prático de quem já aplica</h2>
<p>Produtividade com IA não é mágica genérica: é encaixe preciso entre problema repetitivo e capacidade do modelo. Cada área tem três ou quatro fluxos que pagam a assinatura sozinhos. Conhecer o mapa por função evita o erro de usar a ferramenta só para escrever legenda engraçada.</p>
<pre>ADMINISTRATIVO
  - ata de reuniao: audio/transcricao → resumo + acoes
    com responsavel e prazo por item
  - e-mails em massa personalizados por segmento
  - planilhas: pedir formula em linguagem natural
    e colar a resposta (debugando o resultado)
  - documentos: padronizar, resumir e comparar versoes

MARKETING
  - pautas e calendario editorial (30 ideias em 5 min)
    filtradas pelo publico real antes de publicar
  - copies: variacoes A/B de titulos e chamadas
  - analise de comentarios → insights de publico
  - roteiros de video e reels a partir de 1 tema-mae

VENDAS
  - pesquisa de prospect: site → resumo + abordagem
  - follow-up personalizado apos reuniao comercial
  - objection handling: simular o cliente dificil
    e treinar a resposta antes da ligacao real

FINANCEIRO / RH
  - relatorios comentados em linguagem simples
  - conciliacao explicada passo a passo para o leigo
  - descricoes de vaga e perguntas de entrevista
  - politicas internas: revisar clareza para o time

ESTUDOS E CONCURSOS
  - explicar ate entender ("como se eu tivesse 12 anos")
  - simulados com correcao dissertativa comentada
  - cronograma personalizado por fraqueza mapeada</pre>
<p>Analogia de caixa de ferramentas: martelo não serve para parafusar, mas quem só tem martelo chama todo problema de prego. O mapa acima diz qual ferramenta de IA encaixa em qual parafuso profissional. Comece pela sua área, domine dois fluxos até virarem reflexo e só então expanda para os vizinhos.</p>
<h2>2. IA dentro das suas ferramentas (o combo vencedor)</h2>
<p>Separar "chat de IA" e "ferramenta de trabalho" cria fricção: você pede, copia, cola, formata e perde o ganho no trajeto. O ganho real aparece quando a IA mora dentro do Word, do Excel e do Gmail, operando sobre o documento que já está aberto.</p>
<pre>INTEGRACOES QUE IMPORTAM NO DIA A DIA:
  Word / Docs:
    copiloto ou Gemini revisa, resume e reescreve
    no proprio documento (sem copiar e colar)
  Excel / Sheets:
    pedir formula em linguagem natural → colar
    conferir com 2 linhas de teste antes de aplicar
  Gmail / Outlook:
    "resuma esta conversa" nativo em threads longas
    rascunho de resposta com tom ajustado
  Meet / Zoom / Teams:
    transcricao automatica → IA resume + lista acoes
    (quem saiu da reuniao nao perde o que foi decidido)
  Apresentacoes:
    Gamma/Tome geram slides por prompt, ou
    ChatGPT/Claude geram o roteiro e voce monta
    (roteiro bom + montagem sua vence template generico)</pre>
<p>Pense na IA integrada como corretor ortográfico moderno: ele mora dentro do editor e corrige sem você sair da frase. Copiar para fora a cada ajuste é como sair da sala para conferir cada palavra no dicionário — tecnicamente possível, praticamente abandono da ferramenta em uma semana.</p>
<h2>3. Automação com IA: o nível seguinte (cérebro e corpo)</h2>
<p>Usar IA manualmente já economiza horas. Automatizar é fazer a IA trabalhar enquanto você dorme: o n8n ou o Make orquestram os passos e a API de IA decide o conteúdo no meio do caminho. É literalmente o curso de n8n da Academy: a IA é o cérebro, a automação é o corpo que executa.</p>
<pre>FLUXOS DE AUTOMACAO QUE FUNCIONAM HOJE:
  e-mail chega → IA classifica urgência/assunto
    → roteia para a pasta/pessoa certa ou rascunha resposta
  linha nova na planilha → IA resume a mudanca
    → envia alerta formatado no Slack/WhatsApp
  formulario preenchido → IA qualifica o lead
    (perfil, urgencia, melhor abordagem) → CRM
  audio de reuniao → transcricao → IA extrai decisoes
    → documento padronizado enviado ao time

Leitura tecnica honesta:
  - n8n/Make ligam os sistemas (gatilhos e acoes)
  - API de IA decide texto no meio (custo por chamada)
  - voce desenha a regra, a maquina repete sem cansar
  - comece com 1 fluxo: e-mail → resumo → planilha
    (valor visivel em 1 dia, manutencao minima)</pre>
<div class="tip">💡 Comece pequeno e mensurável: um único fluxo que economize trinta minutos por dia já se paga em uma semana. Automatizar dez processos de uma vez sem medir nenhum é construir castelo sem fundação — bonito no slide, frágil na segunda-feira.</div>
<h2>4. Qual IA para quê em 2026 (teste com seu prompt real)</h2>
<p>Nenhuma IA é a melhor em tudo: cada modelo tem sotaque, profundidade e tipo de erro próprio. A escolha profissional não é torcida por marca, é teste com o seu prompt real, no seu nicho, com o seu critério de qualidade.</p>
<pre>MAPA RAPIDO DE ESCOLHA:
  ChatGPT (OpenAI): generalista forte, ecossistema amplo
    bom para voz, imagem, codigo e tarefas variadas
  Claude (Anthropic): textos longos e analise cuidadosa
    bom para documentos extensos e revisao fina de tom
  Gemini (Google): integracao com Google e YouTube
    bom para quem vive em Drive, Gmail e Docs
  Copilot (Microsoft): dentro do Office e do GitHub
    bom para quem ja trabalha em Word/Excel/Outlook
  Perplexity: pesquisa com fontes citadas inline
    bom para checar fato recente antes de afirmar
  Local (Ollama e afins): privacidade total no seu PC
    bom para dado sensivel que nao pode sair da maquina

Regra pratica:
  teste os 3 principais com SEU prompt real de trabalho
  compare tempo de revisao, nao beleza da primeira frase
  quem exige menos retrabalho ganha a assinatura</pre>
<p>Analogia de óculos de grau: não existe armação perfeita para todos os rostos, existe a que você testou e enxergou melhor. Rode o mesmo prompt de trabalho nas três principais, cronometre a revisão de cada resposta e fique com a que deixa menos trabalho para trás. Lealdade a fornecedor não paga conta; retrabalho menor paga.</p>
<h2>5. Onde o tempo realmente volta (os quatro dividendos)</h2>
<ol>
<li><strong>Rascunho zero:</strong> nunca mais começar página em branco. A IA entrega a primeira versão mediana em segundos e você passa o tempo lapidando em vez de cavando o início.</li>
<li><strong>Leitura acelerada:</strong> resumo mais perguntas dirigidas rendem compreensão dez vezes mais rápida de documentos longos. Você lê o resumo, questiona o essencial e só abre o original onde importa.</li>
<li><strong>Feedback imediato:</strong> revisar seu próprio texto com a IA antes do chefe encontra erro de tom, repetições e furos lógicos enquanto ainda dá tempo de corrigir sem vergonha.</li>
<li><strong>Tutor particular permanente:</strong> qualquer assunto vira explicação em camadas para qualquer nível, a qualquer hora, com exemplos do seu contexto. Aprendizado contínuo sem depender de agenda de curso.</li>
</ol>
<pre>CHECKLIST DE ADOCAO EM 7 DIAS:
[ ] dia 1-2: 1 tarefa real/dia com prompt de 6 elementos
[ ] dia 3-4: integrar IA na ferramenta que voce ja usa
[ ] dia 5: medir minutos economizados (anotar no relogio)
[ ] dia 6: montar biblioteca pessoal de prompts aprovados
[ ] dia 7: escolher o proximo fluxo para automatizar</pre>
<div class="tip">⚠ Armadilha silenciosa: entregar texto cru da IA sem revisar. O mercado percebe estilo genérico em segundos — e percebe ainda mais rápido quando o texto vem sem a sua voz, sem dado conferido e sem a decisão que só você pode tomar. Use a IA em oitenta por cento do processo e assine com os seus vinte por cento de julgamento; é esse vinte que separa profissional de operador de ferramenta.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha dois fluxos da sua área no mapa da seção um e execute um de cada hoje com prompt completo. Cronometre o tempo manual antigo e o novo.</li>
<li>Integre a IA numa ferramenta que você já usa (resumo de thread no Gmail, fórmula pedida no Excel ou transcrição de reunião) e documente onde a fricção caiu.</li>
<li>Teste seu prompt mais importante em três IAs diferentes e escolha pela menor revisão necessária. Guarde o vencedor e o prompt numa biblioteca pessoal.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cada área profissional tem fluxos concretos onde a IA paga a assinatura: atas, copies, follow-ups, relatórios e simulados.</li>
<li>IA integrada à ferramenta de trabalho elimina copiar-e-colar e multiplica o ganho de cada tarefa.</li>
<li>Automação com n8n/Make usa a IA como cérebro dentro de um fluxo executado por máquinas, começando por um processo mensurável.</li>
<li>Escolha entre ChatGPT, Claude, Gemini, Copilot, Perplexity e modelos locais testando com seu prompt real e medindo revisão.</li>
<li>Os dividendos reais são rascunho zero, leitura acelerada, feedback imediato e tutoria permanente sob demanda.</li>
</ul>`,
'it-3': `<p><strong>Nesta aula, você vai aprender a sair de usuário eficiente para criador de sistemas com IA, como agentes inteligentes funcionam na prática, quais serviços com IA empresas pequenas já pagam em 2026, um plano de trinta dias para montar o primeiro serviço vendável e os limites éticos e legais de trabalhar com automação e dados.</strong></p>
<h2>1. De usuário a criador: o leque de oportunidades em três níveis</h2>
<p>Dominar IA como usuário dobra produtividade, mas o salto financeiro acontece quando você vende resultado para quem não tem tempo de aprender. Há três degraus claros: economizar o próprio tempo, vender serviço repetível e construir sistemas que trabalham sozinhos. Cada degrau exige um tipo diferente de entrega.</p>
<pre>NIVEL 1 — Usuario eficiente:
  economiza 1 a 2h/dia nas proprias tarefas
  (as aulas 1 e 2 deste curso = este nivel completo)
  entrega: rapidez e qualidade no seu trabalho atual

NIVEL 2 — Power user que vende resultado:
  "faco seus relatorios em minutos com IA" (servico)
  templates de prompt validados no seu nicho (produto)
  entrega: tempo devolvido ao cliente, nao a ferramenta

NIVEL 3 — Construtor de sistemas:
  chatbot de atendimento (n8n + API de IA)
  agentes que executam sequencia completa
    (pesquisar → redigir → enviar → registrar)
  micro-SaaS com IA embutida em problema especifico
  entrega: operacao funcionando sem voce presente</pre>
<p>Analogia de escada profissional: o primeiro degrau você sobe para si, o segundo para clientes determinados e o terceiro para processos inteiros. Quem tenta pular direto para o terceiro sem dominar o primeiro constrói sistema que ninguém sabe operar; quem estaciona no primeiro para sempre troca economias de minutos por grandes contratos perdidos.</p>
<h2>2. Agentes de IA: o que são de verdade (sem marketing)</h2>
<p>Agente não é robô com vontade própria: é programa que segue um ciclo curto — objetivo, plano, uso de ferramenta, observação do resultado e ajuste — até concluir a tarefa ou pedir ajuda. A inteligência mora no modelo; a capacidade de agir mora nas ferramentas que você conecta a ele.</p>
<pre>CICLO DO AGENTE (leia como receita):
  OBJETIVO claro → PLANO em passos → usa FERRAMENTA
    → observa resultado → ajusta plano → repete
    → entrega ou escalona para humano

Ferramentas possiveis por agente:
  busca web | execucao de codigo | leitura de arquivos
  APIs: e-mail, CRM, planilha, agenda, WhatsApp
  memoria de conversa: contexto da tarefa e decisoes

Produtos e frameworks reais:
  ChatGPT com tools e Claude com MCP (uso guiado)
  CrewAI / AutoGen (multiagentes para quem programa)
  no do AI Agent dentro do n8n (visual, sem codigo pesado)

Custo realista por tarefa automatizada:
  API de LLM + hospedagem = centavos a poucos reais
  quem cobra R$ 500+ pelo setup vende processo,
  nao-token: precifique o resultado, nao o custo tecnico</pre>
<p>Pense no agente como estagiário excelente com acesso limitado e checklist: ele pesquisa, rascunha, usa as planilhas que você autorizou e volta para conferência nos pontos que você definiu. Estagiário sem checklist e sem supervisão produz relatório inventado com formatação perfeita. O trabalho do construtor é desenhar checklist, limites e pontos de aprovação humana.</p>
<h2>3. Serviços com IA mais vendidos no freelance brasileiro</h2>
<ol>
<li><strong>Chatbot de WhatsApp ou site para pequenos negócios</strong> — responde horário, preço-base e agenda coleta de dados para o dono. Referência de mercado: R$ 500 a R$ 3.000 de implantação mais mensalidade de manutenção.</li>
<li><strong>Automação de e-mail e CRM com classificação por IA</strong> — cada mensagem entra classificada (urgente, venda, suporte) e roteada. Pequenas empresas pagam pela fila organizada, não pela tecnologia.</li>
<li><strong>Conteúdo em escala com revisão humana</strong> — blogs, newsletters e roteiros produzidos com IA e editados por você. Agências pagam por volume com qualidade controlada, nunca por texto cru.</li>
<li><strong>Análise de dados para leigos</strong> — "seus relatórios explicados": você conecta a base, a IA resume e você entrega conclusão em linguagem de negócio. Dado sem tradução não vende; tradução com método vende.</li>
<li><strong>Treinamento de equipe</strong> — workshops práticos de IA para empresas: R$ 1.500 a R$ 8.000 por dia conforme tamanho e personalização. Ensinar o que você já domina vira produto.</li>
</ol>
<pre>Como precificar sem chutar:
  custo tecnico (API + hospedagem) × margem de projeto
  + horas de desenho/implantacao + suporte mensal
  referencia: chatbot simples para comercio local
    setup R$ 990 + manutencao R$ 197/mes (exemplo)
  apresente em 3 pacotes: basico, completo, premium
    (cliente escolhe escopo, nao discute preco item a item)</pre>
<div class="tip">💡 A pergunta que vende serviço de IA não é "você usa ChatGPT?", é "quantas horas por semana sua equipe gasta fazendo X manualmente?". Processo caro e repetitivo é o orçamento do seu projeto. Mapeie dor medida em horas antes de mostrar qualquer demonstração técnica.</div>
<h2>4. Como começar em trinta dias (plano sem desculpa)</h2>
<pre>SEMANA 1 — dominar USUARIO:
  aulas 1-2 aplicadas todo dia nas suas tarefas reais
  biblioteca pessoal com 10 prompts validados
  meta: 1h/dia economizada comprovada no relogio

SEMANA 2 — montar 1 AUTOMACAO pessoal (n8n gratuito):
  exemplo ponta a ponta:
    e-mail novo → IA resume em 3 linhas → planilha de registro
  meta: fluxo rodando sozinho por 3 dias seguidos
  (se quebrar, conserte e documente o erro vencido)

SEMANA 3 — transformar em SERVICO de estudo:
  oferecer o mesmo fluxo a 3 negocios locais de graca
  em troca de depoimento + permissao de case (com prints)
  meta: 1 case com antes/depois mensuravel

SEMANA 4 — cobrar o primeiro pagante:
  mesmo que R$ 200: validacao vale mais que o valor
  contrato simples: escopo, prazo, suporte e cancelamento
  meta: pipeline com proposta enviada e follow-up agendado</pre>
<p>O plano é deliberadamente curto porque mercado de IA recompensa velocidade de prova, não perfeição de teoria. Uma automação simples funcionando para três negócios reais vale mais no currículo que meses de estudo sobre frameworks avançados sem nenhum cliente tocado.</p>
<h2>5. Ética, LGPD e o futuro do trabalho (com honestidade)</h2>
<ul>
<li><strong>IA substitui quem não usa, não quem domina:</strong> os levantamentos sobre adoção mostram deslocamento de tarefas repetitivas, com vantagem consistente para quem combina julgamento humano com velocidade de máquina.</li>
<li><strong>Transparência:</strong> informe quando conteúdo relevante foi gerado ou assistido por IA onde a confiança do público depende disso — materiais educativos, atendimento automatizado e conteúdo jornalístico lideram a lista.</li>
<li><strong>LGPD em pipelines:</strong> dados pessoais dentro de fluxos de IA exigem base legal, finalidade clara e respeito a direitos do titular. Um chatbot sem política de privacidade é risco jurídico disfarçado de inovação.</li>
<li><strong>Habilidades amplificadas:</strong> julgamento sob incerteza, comunicação, negociação e criatividade com contexto são justamente o que a IA potencializa quando você sabe dirigir. Ferramenta forte aumenta o valor de quem sabe decidir.</li>
<li><strong>Supervisão permanente:</strong> todo sistema com IA precisa ponto de revisão humana, registro de decisões e plano B quando o modelo erra em produção. Automação órfã é acidente adiado.</li>
</ul>
<div class="tip">⚠ Prometer autonomia total a clique é o erro comercial mais caro: agente sem supervisão inventa informação, envia no horário errado e apaga dado por engano, tudo com formatação perfeita. Venda sempre sistema com revisão humana nos pontos críticos, registre cada decisão do fluxo e deixe claro no contrato onde a máquina para e onde o humano assume.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte sua primeira automação ponta a ponta no n8n gratuito: gatilho de e-mail ou formulário, resumo por IA e registro em planilha. Deixe rodando por três dias e anote qualquer quebra.</li>
<li>Escolha um dos cinco serviços listados e escreva a oferta em três linhas: dor medida em horas, entrega concreta e preço de referência com três pacotes.</li>
<li>Ofereça um piloto gratuito a três negócios locais em uma semana, coletando depoimento e um número antes/depois para o seu primeiro case.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>IA tem três degraus de valor: economizar seu tempo, vender resultado repetível e construir sistemas autônomos supervisionados.</li>
<li>Agente é ciclo de objetivo, plano, ferramenta e ajuste, com limites e aprovações humanas desenhados por você.</li>
<li>Serviços pagos hoje incluem chatbots, automação de CRM, conteúdo revisado, análise traduzida e treinamento de equipes.</li>
<li>Trinta dias bastam para ir de usuário a primeiro cliente pagante com plano semanal executável e mensurável.</li>
<li>Ética e LGPD não são rodapé: transparência, base legal para dados e supervisão humana sustentam o negócio.</li>
</ul>`,'vd-1': `<p><strong>Nesta aula, você vai aprender a mentalidade de venda como diagnóstico em vez de empurrar produto, o funil de vendas em quatro etapas com os números de conversão de cada fase, as três perguntas que abrem qualquer conversa comercial, o método SPIN Selling para transformar dor em custo mensurável e onde praticar já esta semana com o que você tem.</strong></p>
<h2>1. Venda não é manipulação: é diagnóstico</h2>
<p>A crença que trava o iniciante é a de que vender é empurrar algo que a pessoa não quer. A prática profissional é oposta: venda é ajudar alguém a decidir sobre um problema real que ele já tem. Quem diagnostica bem, prescreve bem; quem prescreve bem, fecha sem precisar decorar frase de efeito. É o mesmo raciocínio do médico: ele não "empurra" remédio, ele examina, pergunta onde dói e só então receita.</p>
<p>Essa mudança de mentalidade muda tudo no comportamento: em vez de falar sem parar sobre o produto, você investiga a situação. A curiosidade genuína vira sua maior técnica. Cliente percebe em segundos se você está ali para resolver a dor dele ou para bater meta do mês — e compra de quem demonstrou estar do lado dele.</p>
<h2>2. O funil de vendas em quatro etapas</h2>
<pre>1. PROSPECCAO: encontrar quem tem o problema
   canais: indicacao, redes sociais, contato frio,
   eventos, marketplace, lista de clientes antigos
   meta saudavel: pipeline cheio toda semana

2. QUALIFICACAO: filtrar quem tem intencao real
   perguntas-chave: ha orcamento? ha urgencia?
   quem decide? o problema e prioridade agora?
   (reuniao com curioso sem decisor = hora perdida)

3. APRESENTACAO: mostrar a solucao PARA O PROBLEMA DELE
   nao o catalogo inteiro, nao a historia da empresa
   so os recursos que atacam a dor diagnosticada
   (apresentacao sob medida &gt; show de catalogo)

4. FECHAMENTO: pedir o negocio com clareza
   proposta com valor, escopo, prazo e proximo passo
   "fechamos assim?" dito sem rodeio no fim da conversa
   (pedido claro nao e agressao: e profissionalismo)</pre>
<p>Analogia de funil de cozinha: líquido entra largo em cima e sai concentrado embaixo porque cada etapa filtra impurezas. Quem joga todo mundo direto para a apresentação desperdiça horas com curioso; quem pula a qualificação fecha venda errada que volta como problema. As quatro etapas protegem seu tempo e o do cliente.</p>
<h2>3. Os números que todo vendedor acompanha</h2>
<p>Sem medir, toda semana parece igual e nenhum esforço vira aprendizado. A conta abaixo é o raio-x mínimo: cem contatos virando uma venda pelo caminho mais comum. Localizar em que etapa o funil entope diz exatamente onde investir a próxima semana de trabalho.</p>
<pre>FUNIL NUMERICO DE REFERENCIA:
  100 contatos → 30 respostas → 10 reunioes
  → 3 propostas → 1 venda fechada

DIAGNOSTICO POR ETAPA TRAVADA:
  poucos contatos?
    → prospeccao fraca: aumentar volume e canais
  contato sem resposta?
    → abordagem errada: dor antes de produto
  reuniao sem proposta?
    → diagnostico falho: faltou pergunta de dor e custo
  proposta sem fechamento?
    → objecoes nao tratadas na conversa anterior

Taxas para calcular toda sexta-feira:
  resposta = respostas / contatos
  reuniao   = reunioes / respostas
  proposta  = propostas / reunioes
  fechamento= vendas / propostas
  → melhore a menor taxa antes de qualquer outra meta</pre>
<div class="tip">💡 Regra prática de diagnóstico: escolha a menor taxa da semana e dedique a semana seguinte só a ela. Funil melhora por etapa, nunca por discurso motivacional genérico. Uma taxa corrigida vale mais que dez frases de efeito.</div>
<h2>4. As três perguntas que abrem qualquer conversa</h2>
<ol>
<li><strong>"Como funciona hoje [processo relacionado]?"</strong> — pergunta de situação. Ela revela o método atual, as ferramentas em uso e onde o processo emperra, sem você precisar supor nada.</li>
<li><strong>"O que mais te incomoda nisso?"</strong> — pergunta de dor. Ela tira o problema da lista genérica e coloca o item que realmente tira o sono do cliente na sua frente.</li>
<li><strong>"Se isso mudasse, o que significaria para você?"</strong> — pergunta de consequência e desejo. Ela faz o cliente verbalizar o valor da solução com as próprias palavras, que vendem melhor que qualquer argumento seu.</li>
</ol>
<p>Quem faz as perguntas com curiosidade genuína vira conselheiro, e conselheiro fecha venda. Observe a matemática da conversa: profissional que fala setenta por cento do tempo está palestrando; quem escuta setenta por cento está diagnosticando. Palestrante vira funcionário de produto; quem escuta vira dono da conversa.</p>
<h2>5. SPIN Selling: dor que vira número</h2>
<p>O método SPIN, clássico da venda consultiva, organiza a investigação em quatro tipos de pergunta. A virada acontece na terceira: quando a dor ganha preço por mês, a solução deixa de ser gasto e vira investimento com retorno calculável.</p>
<pre>S — Situacao: fatos do contexto atual
    "Hoje quem faz esse controle? Em qual ferramenta?"
    (necessaria, mas curta: nao vire interrogatorio)

P — Problema: as dores concretas do dia a dia
    "Onde esse processo mais trava ou gera retrabalho?"
    (aqui o cliente nomeia o que voce vai resolver)

I — Implicacao: quanto a dor custa por mes?
    "Se isso consome 6h/semana de quem ganha R$ 40/h,
     sao quase R$ 1.000/mes so de retrabalho. E o erro?"
    (dor quantificada = orcamento justificado)

N — Necessidade: a solucao faz sentido?
    "Se houvesse uma forma de cortar esse custo
     mantendo o restante como esta, valeria avaliar?"
    (o cliente pede a solucao antes de voce oferecer)</pre>
<p>Analogia de orçamento de oficina: o mecânico que só diz "precisa trocar" assusta; o que mostra a peça gasta, mede o desgaste e calcula quanto o carro perde por mês convence. SPIN é o mesmo gesto comercial: situação, dor, custo da dor e só então prescrição. Sem o passo do custo, preço parece caro; com ele, preço vira economia.</p>
<h2>6. Onde praticar já esta semana (sem estrutura nenhuma)</h2>
<ol>
<li><strong>Venda algo que você não usa</strong> em OLX ou marketplace aplicando as três perguntas ao comprador interessado. Produto simples treina diagnóstico puro sem pressão de meta.</li>
<li><strong>Peça a um amigo para te vender algo</strong> que você não quer comprar e analise em voz alta as técnicas dele: onde ele perguntou, onde empurrou, onde você travou.</li>
<li><strong>Reescreva sua abordagem atual</strong> com a regra dor antes de solução: primeira frase sobre o problema do cliente, produto só depois de ele confirmar a dor.</li>
</ol>
<div class="tip">⚠ Erro clássico do iniciante: apresentar o catálogo completo na primeira conversa. Cliente que recebe vinte recursos quando procurou resolver um problema conclui duas coisas: que você não entendeu a dor dele e que o preço será alto demais. Diagnóstico curto e apresentação sob medida vendem mais que biblioteca de funcionalidades despejada em uma ligação.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte seu funil numérico real da última semana: contatos, respostas, reuniões, propostas e vendas. Identifique a menor taxa e escreva a ação corretiva dela.</li>
<li>Conduza uma conversa usando SPIN completo, com a pergunta de implicação calculando custo mensal da dor em voz alta junto com o cliente.</li>
<li>Reescreva sua abordagem de abertura em três frases: situação, dor e consequência, sem mencionar produto na primeira frase.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Venda profissional é diagnóstico: quem entende a dor prescreve certo e fecha sem empurrar.</li>
<li>Funil em prospecção, qualificação, apresentação sob medida e fechamento claro protege tempo dos dois lados.</li>
<li>Conversões por etapa localizam onde o funil entope; corrija sempre a menor taxa primeiro.</li>
<li>Três perguntas — situação, dor e consequência — transformam vendedor em conselheiro de confiança.</li>
<li>SPIN quantifica a dor em custo mensal, e é aí que preço vira investimento justificável.</li>
</ul>`,
'vd-2': `<p><strong>Nesta aula, você vai aprender a tratar objeção como pedido de informação em vez de rejeição, a estrutura ARC de resposta, scripts prontos para as cinco objeções clássicas, as regras de negociação com trocas e BATNA, os quatro métodos de fechamento que funcionam sem pressão desonesta e por que o pós-venda é a venda que nunca acaba.</strong></p>
<h2>1. Objeção não é "não": é pedido de informação</h2>
<p>Cliente que objeta está ainda interessado no resultado, mas com uma dúvida bloqueando a decisão. Quem ouve objeção como rejeição desiste cedo ou discute; quem ouve como pergunta esclarece o bloqueio exato e reconduz a conversa. Objeção tratada com naturalidade fecha duas a três vezes mais que resposta decorada palavra por palavra.</p>
<pre>ESTRUTURA ARC (memorize a ordem):
  A — ACOLHER: validar sem concordar cegamente
      "Entendo perfeitamente, faz sentido se preocupar"
      (acolhimento baixa a guarda antes da resposta)
  R — ESCLARECER: descobrir a objecao REAL
      "O que te preocupa mais: o preco em si ou o
       momento de caixa para investir agora?"
      (metade das objecoes some ao ser nomeada)
  C — CONTORNAR/CONVERTER: responder ao bloqueio real
      + retomar o valor com pergunta de continuidade
      "...e resolvendo esse ponto, faz sentido seguirmos?"</pre>
<p>Analogia de portão com cadeado: discutir com o cadeado não abre nada; pedir a chave certa abre. Acolher baixa a resistência emocional, esclarecer encontra a chave e contornar gira a chave na fechadura certa. Pular direto para a resposta sem esclarecer é tentar dez chaves erradas na frente do cliente.</p>
<h2>2. As cinco objeções clássicas (com script de resposta)</h2>
<pre>"TA CARO"
  → "Caro comparado a que? E quanto custa NAO resolver?
     Se a dor custa cerca de R$ X por mes, o problema
     nao e o preco: e o custo de continuar como esta."
  (ancore no custo do problema, nunca brigue com o preco)

"VOU PENSAR"
  → "Claro, pensar e otimo. O que exatamente voce
     precisa avaliar: valor, prazo ou algum risco?"
  (transforme fuga generica em objecao especifica)

"DEPOIS EU VEJO"
  → "Sem problemas. Qual data faz sentido retomarmos?
     Te chamo no dia X ja com a proposta atualizada?"
  (depois sem data e nao eterno; compromisso com data e)
  (data marcada no calendario do cliente, nao na sua cabeca)

"JA TENHO FORNECEDOR"
  → "Otimo, sinal de que voce leva isso a serio.
     E se aparecesse algo que resolvesse [dor especifica
     que ele citou]? So para voce comparar sem compromisso."
  (sem atacar o atual: abra brecha pela dor nao resolvida)

"PRECISO FALAR COM O SOCIO / CHEFE"
  → "Perfeito. Ele costuma se importar mais com
     [prazo] ou com [investimento]? Assim ja deixo
     a proposta preparada para a pergunta dele."
  (mapeie o decisor real antes da reuniao com ele)</pre>
<p>Leia cada script como intenção, não como texto para recitar: o objetivo é sempre nomear o bloqueio real e recolocar o valor da solução na conversa. Script decorado soa robótico; intenção internalizada soa natural. Treine em voz alta até a resposta sair com suas palavras, mantendo a estrutura.</p>
<h2>3. Negociação: conceda só com troca</h2>
<p>Negociação amadora é leilão em que você só baixa o preço. Negociação profissional troca concessões equivalentes e protege margem. Antes de sentar à mesa, você precisa conhecer seu piso, seu teto e sua melhor alternativa fora do acordo.</p>
<pre>REGRAS QUE PROTEGEM SUA MARGEM:
  1. Nunca de desconto sem contrapartida
     "Se eu reduzir 10%, fechamos hoje com sinal de 30%
      e contrato de 6 meses?" (preco por compromisso)
  2. Negocie ESCOPO antes de preco
     remover um item mantem preco justo melhor
     que dar desconto tirando da sua margem
  3. Silencio apos a proposta
     quem fala primeiro depois do numero costuma ceder;
     aguente o silencio 5 segundos a mais que o normal
  4. Ancore alto, mas justificavel
     a primeira proposta ancora toda a conversa;
     ancora baixa demais vira teto imediato
  5. Conheca seu BATNA antes de negociar
     sua melhor alternativa se nao houver acordo aqui
     (outro cliente na fila? caixa para esperar?)
     Sem BATNA voce negocia de joelhos sem perceber</pre>
<p>Analogia de xadrez comercial: cada concessão sua exige uma peça equivalente do outro lado em troca — prazo, assinatura, indicação ou pagamento à vista. Concessão unilateral repetida ensina o cliente a pedir mais, porque funciona. Troca justa ensina que acordo bom é bom para os dois lados.</p>
<h2>4. Fechamento: os quatro métodos que funcionam</h2>
<pre>1. DIRETO:
   "Entao fechamos? Emito a proposta formal hoje
    com validade de 7 dias." (clareza sem desculpa)

2. ALTERNATIVO (escolha entre opcoes, nao sim/nao):
   "Prefere comecar mensal ou no plano trimestral
    com 10% de economia?" (a decisao vira QUAL opcao)

3. CONFIRMACAO:
   "Faz sentido seguirmos com esse escopo?
    So preciso do seu ok para reservar a agenda."
   (pequeno passo concreto apos o grande diagnostico)

4. ESCASSEZ REAL:
   "Tenho 2 vagas de implantacao para este mes.
    Qual delas garante a sua?" 
   (SO se for verdade: vaga inventada destroi reputacao
    e o cliente de verdade descobre na entrega)</pre>
<p>Fechamento é pedido claro de próximo passo, não pressão teatral. A maioria das vendas morre por falta de pedido explícito: conversa excelente termina com "qualquer coisa me chama" e o cliente entende como encerramento educado. Pergunte sempre: o que acontece agora, com quem, até quando?</p>
<h2>5. Pós-venda: a venda que nunca acaba</h2>
<ul>
<li><strong>Indicação no pico de satisfação:</strong> cliente satisfeito indica algumas vezes mais quando você pede logo após entregar valor visível. Esperar o favor natural é deixar o ativo mais barato da empresa apodrecer.</li>
<li><strong>Recompra mais barata que aquisição:</strong> reter e vender de novo para quem já confia custa normalmente uma fração do esforço de prospectar cliente novo. Base satisfeita é pipeline permanente.</li>
<li><strong>Prova social acumulada:</strong> cada entrega vira case contável: "o cliente X reduziu Y em Z dias". Prova concreta encurtando a próxima negociação mais que qualquer discurso.</li>
<li><strong>Follow-up com utilidade:</strong> volte com dado, ajuste ou novidade relevante para aquele cliente, não com "passando para lembrar que existo". Utilidade mantém porta aberta; lembrete fecha.</li>
</ul>
<div class="tip">💡 Treino de objeção que funciona: escreva as cinco objeções num cartão, responda cada uma em duas frases com as suas palavras e treine em voz alta até soar natural, não decorado. Objeção respondida com calma e estrutura fecha muito mais que discurso perfeito recitado como robô.</div>
<div class="tip">⚠ Nunca crie escassez falsa nem desconto fantasma para fechar. Cliente que descobre na semana seguinte que havia "vagas infinitas" ou que o preço despencou após a assinatura vira detrator público e devolve o dobro do ganho em reputação. Urgência honesta (prazo real, lote real, agenda real) vende sem cobrar pedágio moral.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva suas respostas naturais para as cinco objeções clássicas, treine em voz alta por três dias e grave um áudio comparando o primeiro e o último treino.</li>
<li>Defina por escrito seu BATNA, seu piso de preço e a contrapartida que você exige/propõe para cada desconto possível antes da próxima negociação.</li>
<li>Escolha um cliente satisfeito e peça indicação no pico de satisfação atual, oferecendo reciprocidade concreta em vez de pedido vago.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Objeção é pedido de informação: acolher, esclarecer o bloqueio real e converter com valor destrava a decisão.</li>
<li>Preço se ancora no custo de não resolver; "vou pensar" e "depois" viram objeção específica e data marcada.</li>
<li>Negociação troca concessões equivalentes, negocia escopo antes de preço e exige BATNA conhecida.</li>
<li>Fechamento pede próximo passo com clareza por método direto, alternativo, confirmação ou escassez verdadeira.</li>
<li>Pós-venda ativo gera indicação, recompra barata e prova social que encurtam toda negociação futura.</li>
</ul>`,
'vd-3': `<p><strong>Nesta aula, você vai aprender o que muda na venda digital em comparação com a presencial, a operar o WhatsApp como máquina comercial brasileira com velocidade e personalização, a transformar Instagram de vitrine em funil de conversa, a construir prova social que vende por você e o funil digital completo com métricas semanais para melhorar a etapa mais fraca.</strong></p>
<h2>1. O que muda na venda digital (confiança em outro formato)</h2>
<p>No presencial, confiança nasce do aperto de mão, da leitura corporal e da presença física. No digital, confiança nasce de conteúdo consistente, prova social visível, velocidade de resposta e promessa cumprida repetidamente. O funil ganha etapas de exposição antes da conversa, mas o princípio continua humano.</p>
<pre>MUDANCA DE CANAL, MESMA LOGICA:
  Fisico:  encontro → leitura corporal → confianca
           → conversa → proposta → fechamento
  Digital: conteudo → prova social → resposta rapida
           → conversa → diagnostico → proposta
           → fechamento com data e pagamento facilitado

FUNIL DIGITAL:
  atencao → interesse → confianca → decisao → compra
  e o pos-venda alimenta a proxima indicacao
  (conta compartilhada, print, depoimento viram combustivel)</pre>
<p>Analogia de loja de bairro versus loja online: na física, o dono cumprimenta pelo nome e o cliente vê o produto na mão; na digital, a vitrine é o feed, o balcão é o direct e a reputação é a soma de prints e depoimentos. Quem trata canal digital como panfleto digital perde a conversa que acontece no balcão.</p>
<h2>2. WhatsApp: a máquina de vendas brasileira</h2>
<p>O Brasil vende pelo WhatsApp porque conversa pelo WhatsApp. Lead que espera meia hora esfria, mensagem de catálogo frio apaga confiança e áudio de seis minutos sem pauta ninguém ouve inteiro. A operação profissional é simples, rápida e organizada por etiquetas.</p>
<pre>REGRAS DE OURO DO WHATSAPP COMERCIAL:
  1. Responder RAPIDO (lead que espera 30 min esfria)
     saudacao + pergunta de qualificacao em 2 mensagens
  2. Audio curto (30 a 60s) humaniza — com moderacao
     texto para numero e link; audio para conexao
  3. Personalizado &gt; template frio
     cite nome, contexto da conversa e a dor dele
     "Oi Ana, vi seu comentario sobre o frete..."
  4. Status diario: bastidor + prova social + oferta
     (vitrine para quem ja tem seu numero salvo)
  5. Etiquetas tipo CRM basico:
     Novo → Em conversa → Proposta enviada
     → Fechado / Perdido (com motivo registrado)
     nem que seja no bloco de notas organizado</pre>
<div class="tip">💡 Velocidade com personalização é a combinação que vende: responda em minutos citando algo específico da pessoa. Resposta rápida e genérica soa como robô; resposta lenta e perfeita encontra o cliente já comprado em outro lugar. As duas qualidades juntas são o seu diferencial mais barato.</div>
<h2>3. Instagram: do perfil ao direct (funil em oito segundos)</h2>
<pre>BIO (decisao em 8 segundos):
  "Ajudo [publico] a [resultado] com [metodo]"
  exemplo: "Ajudo lojas a vender pelo WhatsApp
            com diagnostico gratuito de 15 min"
  + link unico com a proxima acao clara

CONTEUDO (proporcao que sustenta conversao):
  70% valor util (resolve algo pequeno de verdade)
  20% bastidor (processo, erro, aprendizado)
  10% oferta direta (produto, preco, condicao)

DIRECT (onde a venda acontece):
  responder comentario/story com PERGUNTA curta
  (conversa inicia funil; link frio mata conversa)
  "Vi seu comentario sobre X — hoje voce usa qual metodo?"

HIGHLIGHTS (vendedor silencioso 24h):
  depoimentos | resultados | como funciona
  preco/faixa | perguntas frequentes | contato rapido</pre>
<p>Bio é placa de loja: quem você ajuda, a que resultado e qual é a porta de entrada. Conteúdo é a vitrine que atrai quem passa; direct é o balcão onde a conversa qualifica. Tratar feed como única entrega é abrir loja sem vendedor: movimento bonito, venda nenhuma.</p>
<h2>4. Prova social: o ativo número um do digital</h2>
<ol>
<li><strong>Peça depoimento específico:</strong> "O que mudou para você desde [data ou entrega]?" gera frase com causa, efeito e prazo. Depoimento genérico ("muito bom!") não vende nada.</li>
<li><strong>Print com autorização</strong> e dados sensíveis borrados. Prova real com permissão vale mais que elogio escrito por você sobre você mesmo.</li>
<li><strong>Números concretos:</strong> "de X para Y em Z dias" transforma opinião em evidência. Um número honesto pequeno vence um adjetivo enorme.</li>
<li><strong>Hierarquia de força:</strong> case em vídeo maior que texto, texto maior que print, print maior que você se elogiando. Colete no topo da hierarquia sempre que puder.</li>
</ol>
<pre>MODELO DE PEDIDO DE DEPOIMENTO (copie e adapte):
  "Oi [nome], obrigado pela confianca!
   Posso te pedir um favor rapido?
   Em 2 linhas: o que estava dificil antes
   e o que mudou depois de [entrega]?
   Publico com seu primeiro nome e cidade,
   sem nenhum dado sensivel."
  (pedido especifico + prazo curto + privacidade clara
   = taxa de resposta alta sem constrangimento)</pre>
<h2>5. Funil digital completo (exemplo de serviço)</h2>
<pre>Conteudo no Instagram/TikTok (atracao)
  → CTA unico: "comente DIAGNOSTICO" ou link na bio
  → WhatsApp/pagina de captura (qualifica com 3 perguntas)
    quem e voce? qual seu maior gargalo? ja tentou o que?
  → Diagnostico gratuito de 15-30 min
    (gera valor real + mostra autoridade sem vender pressa)
  → Proposta personalizada para a dor dele
    (orcamento generico de tabela nao fecha servico)
  → Fechamento com data + pagamento facilitado
  → Entrega excelente → depoimento → indicacao
    (o ciclo se fecha e o proximo cliente custa menos)</pre>
<p>Diagnóstico gratuito bom não é conversa de vendas disfarçada: é entrega curta de valor que prova competência. Quem sai do diagnóstico com um plano claro de três passos já percebeu o custo de não agir. Proposta personalizada converte esse custo em escopo fechável com próximo passo datado.</p>
<h2>6. Métricas do vendedor digital (revisão semanal)</h2>
<pre>ACOMPANHAMENTO SEMANAL OBRIGATORIO:
  conversas iniciadas / semana
  conversas → diagnostico agendado (%)
  diagnostico → proposta enviada (%)
  proposta → fechamento (%)
  ticket medio + taxa de recompra + indicacoes geradas

Diagnostico rapido:
  conversa nao vira diagnostico?
    → CTA fraco ou resposta lenta no WhatsApp
  diagnostico nao vira proposta?
    → faltou qualificacao de decisor e orcamento
  proposta nao fecha?
    → objecoes nao mapeadas na conversa anterior
  → melhore a etapa mais fraca antes de gerar mais trafego</pre>
<div class="tip">⚠ Disparo frio em massa no WhatsApp e no direct destrói reputação e pode gerar bloqueio do número e da conta. Venda digital escala por conversa qualificada e prova social, não por spam disfarçado de marketing. Lista comprada sem consentimento é passivo, não ativo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva sua bio no formato público, resultado, método e CTA único. Teste por sete dias medindo cliques e conversas iniciadas.</li>
<li>Organize seu WhatsApp com etiquetas de funil e responda a cinco conversas reais com personalização citando nome, contexto e dor.</li>
<li>Peça três depoimentos específicos usando o modelo acima e monte sua sequência de destaques com prova, processo e oferta.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Venda digital troca presença física por conteúdo, prova social, velocidade de resposta e consistência.</li>
<li>WhatsApp vende com resposta rápida, personalização, áudio curto moderado, status vivo e etiquetas de funil.</li>
<li>Instagram vende com bio clara, proporção setenta-vinte-dez de conteúdo e direct aberto por perguntas.</li>
<li>Prova social específica com números e autorização é o ativo que fecha venda sem você estar presente.</li>
<li>Funil completo vai de conteúdo a diagnóstico, proposta sob medida, fechamento datado e indicação que alimenta o ciclo.</li>
</ul>`,
'yt-1': `<p><strong>Nesta aula, você vai aprender a escolher um nicho pela interseção entre o que você sabe, o que gosta e o que o público procura, a validar a ideia em trinta minutos antes de gravar, a escrever a frase de posicionamento que resume o canal em uma linha, o protocolo dos primeiros dez vídeos, o setup mínimo real para começar e a construir a identidade básica do canal.</strong></p>
<h2>1. A decisão que define tudo: nicho não é tema, é interseção</h2>
<p>Canal genérico compete com milhões de canais idênticos pelo mesmo espectador distraído. Canal nichado compete com dezenas e é encontrado em minutos por quem já está procurando exatamente aquilo. A conta é simples: o YouTube distribui atenção por relevância, e relevância máxima aparece quando um vídeo responde à pergunta exata de um público específico, melhor que qualquer outro disponível.</p>
<pre>NICHO = INTERSECAO DE 3 CIRCULOS:
  1. o que voce SABE ou faz bem (experiencia, estudo, oficio)
  2. o que voce GOSTA de fazer por anos (sem enjoar no video 20)
  3. o que as PESSOAS PROCURAM (demanda demonstrada em busca)

  Faltou o circulo 1 &gt; voce nao sustenta credibilidade
  Faltou o circulo 2 &gt; voce desiste antes do canal andar
  Faltou o circulo 3 &gt; voce fala sozinho com perfeicao tecnica

EXEMPLO COMPARATIVO:
  Generico: "canal de games"
    - compete com milhoes, algoritmo nao sabe para quem indicar
  Nichado: "guia de LoL para suporte iniciante"
    - compete com dezenas, publico acha rapido na busca infinita
  Nichado nao significa tema minusculo: significa promessa clara
  para uma pessoa identificavel, com um problema nomeavel.</pre>
<p>Analogia de banca de feira: quem vende "de tudo um pouco" briga com o shopping inteiro e ninguém lembra o nome; quem vende só pastel de queijo perfeito na feira certa é procurado pelo nome em três semanas. Nicho é a banca certa com o produto certo: o público certo passa, reconhece e volta.</p>
<h2>2. Validação de nicho em trinta minutos (sem achar no escuro)</h2>
<ol>
<li><strong>Busque o tema no próprio YouTube:</strong> existem vídeos com dez mil ou mais visualizações respondendo à sua pergunta? Se ninguém viu nada parecido, ou o tema é novo demais ou não existe demanda — a busca diferencia.</li>
<li><strong>Procure canais pequenos crescendo:</strong> canais de um a dez mil inscritos gerando visualizações consistentes neste tema são o sinal de ouro: demanda real e oferta insatisfeita ao mesmo tempo. Canal gigante sozinho no tema significa barreira alta; canal pequeno crescendo significa porta aberta.</li>
<li><strong>Aplique o teste do tédio:</strong> você aguenta fazer cinquenta vídeos sobre isso? A maioria dos canais morre no vídeo vinte não por falta de talento, mas por ter escolhido tema que enjoa em seis semanas. Imagine o vídeo quarenta e sete antes de gravar o um.</li>
<li><strong>Anote concorrentes diretos e lacunas:</strong> liste cinco canais do nicho e escreva uma fraqueza de cada um: áudio ruim, título confuso, promessa vaga. Sua primeira vantagem competitiva nasce dessas lacunas.</li>
</ol>
<h2>3. Posicionamento: a frase que resume o canal</h2>
<p>Se você não consegue preencher a frase abaixo em uma respiração, o nicho ainda está nebuloso. Posicionamento apertado não limita o canal: ele acelera o reconhecimento, porque o algoritmo e o público entendem em segundos para quem o canal existe. Canal que tenta agradar todo mundo não é indicado para ninguém com precisão.</p>
<pre>MOLDE DO POSICIONAMENTO:
  "[Canal] ajuda [publico especifico] a [resultado concreto]
   com [formato ou metodo identificavel]"

  Exemplos preenchidos:
    "Canal que ensina ingles para desenvolvedores usando series"
    "Receitas baratas para universitario em ate 15 minutos"
    "Guia de suporte iniciante em LoL, do zero ao platina"

  Teste rapido: leia em voz alta para um amigo fora do nicho.
  Se ele nao repete a frase de volta com as proprias palavras,
  aperte o nicho ate caber em uma linha.</pre>
<p>Note que o molde não promete fama nem riqueza: promete ajuda identificável para pessoa identificável com caminho identificável. Essa é exatamente a unidade que o espectador compra com os próximos dez minutos de atenção e que o algoritmo consegue classificar para distribuir.</p>
<h2>4. Os primeiros dez vídeos: protocolo de descoberta</h2>
<p>Os dez primeiros vídeos não servem para viralizar. Servem para descobrir o que funciona para o seu público específico, com dados seus, não com dica genérica de blog. Divida o experimento em três blocos, cada um testando um tipo de porta de entrada.</p>
<pre>VIDEOS 1-3: PERGUNTA DE BUSCA (SEO)
  Titulos no formato: "como fazer X", "melhor Y para Z",
  "X passo a passo completo"
  O YouTube e o 2o maior motor de busca do mundo:
  conteudo de busca vive ANOS, enquanto feed vive dias.
  (esses 3 sao sua fundacao permanente de trafego)

VIDEOS 4-7: OPINIAO E ANALISE (autoridade)
  "por que X nao funciona", "a verdade sobre Y",
  "parei de fazer X por 30 dias: o que aconteceu"
  (aqui voce separa audiencia de curioso: opiniao retem)

VIDEOS 8-10: TENDENCIA E ENTRETENIMENTO (alcance)
  Formato mais leve sobre tema do momento do nicho,
  challenge, lista ou experimento publico.
  (menos producao, mais descoberta: o que o publico compartilha)

Objetivo unico dos 10: descobrir o que FUNCIONA
para o SEU publico — nao bater recorde de views.</pre>
<p>Analogia de laboratório culinário: nos primeiros dez pratos você testa sal, ponto e combinação em escala pequena antes de abrir restaurante. Quem quer abrir com o prato perfeito inventado na cabeça nunca abre. Dez vídeos são dez testes baratos que transformam palpite em mapa.</p>
<h2>5. Setup mínimo: comece com o que já está na sua casa</h2>
<pre>VIDEO:
  celular atual (1080p ja basta; 4K so se o aparelho aguenta)
  + luz natural de janela de dia
  + ring light simples (cerca de R$ 50) se o ambiente e escuro
  Posicao: a uns 1,5 metro da camera, olho na altura da lente

AUDIO (o item MAIS importante do setup):
  headset com microfone de lapela ou de mesa (cerca de R$ 80)
  ou gravacao em ambiente silencioso, sem eco de sala vazia
  Regra: imagem media com audio limpo retém;
          imagem otima com audio ruim espanta em 20 segundos

EDICAO E ARTE:
  CapCut gratis para cortar e legendar (curso proprio da Academy)
  Canva gratis para thumbnail e banner (curso proprio tambem)
  Investimento total para comecar: R$ 100 a R$ 150, se tanto
  Nada de esperar camera profissional para gravar o video 1</pre>
<p>Equipamento caro depois do canal funcionando compra qualidade; antes disso compra desculpa sofisticada para não publicar. O espectador perdoa resolução modesta e pune áudio ecoado, porque áudio sujo cansa o ouvido antes que o conteúdo tenha chance de convencer. Priorize microfone e silêncio, depois luz e só então qualquer outra coisa.</p>
<h2>6. Identidade básica do canal (montada em uma tarde)</h2>
<ul>
<li><strong>Nome:</strong> fácil de falar, de escrever e de lembrar. Evite números, hífens e grafias inventadas que ninguém reproduz de ouvido para um amigo: nome que não se espalha boca a boca amputa crescimento.</li>
<li><strong>Avatar e banner:</strong> mesma arte de marca nos dois, feita no Canva a partir da paleta definitiva. Visitante reconhece o canal no feed pela combinação de rosto ou símbolo mais cor.</li>
<li><strong>Descrição "Sobre":</strong> a frase de posicionamento, para quem o canal é, e a cadência prometida ("vídeos novos toda terça e sexta"). Cadência anunciada vira compromisso público que protege contra sumiço silencioso.</li>
<li><strong>Abertura padrão:</strong> mesma estrutura curta de introdução em todos os vídeos. Reconhecimento repetido vira hábito no público fiel, e hábito é o que transforma visualizador casual em inscrito que volta.</li>
</ul>
<div class="tip">💡 Regra do vídeo um: publique antes de estar pronto. O vídeo um é ruim — o de todo mundo é. O vídeo dez é melhor que o um de qualquer pessoa que ainda está esperando o equipamento ideal. A única maneira de chegar ao dez é gravar o um esta semana, com o celular que já está no seu bolso.</div>
<div class="tip">⚠ Nicho escolhido por dinheiro sem prazer real é armadilha de desistência programada. Tema lucrativo que você odeia produz vídeo arrastado, e o público percebe a obrigação em segundos. Se a interseção dos três círculos não fecha, mude o tema antes de investir um real: trocar de nicho no vídeo três custa uma tarde; trocar no vídeo trinta custa o canal.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Preencha a interseção dos três círculos por escrito e rode a validação de trinta minutos: buscas com dez mil ou mais de visualizações, um canal pequeno crescendo no tema e o teste dos cinquenta vídeos.</li>
<li>Escreva sua frase de posicionamento com público, resultado e formato, e leia em voz alta para alguém fora do nicho repetir com as próprias palavras.</li>
<li>Planeje os títulos dos seus dez primeiros vídeos nos três blocos (busca, opinião e tendência) e grave o primeiro esta semana com o setup mínimo, sem esperar comprar nada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Nicho forte é a interseção entre o que você sabe, o que gosta de fazer por anos e o que o público procura comprovadamente.</li>
<li>Validação em trinta minutos usa busca real, canal pequeno crescendo e o teste do tédio dos cinquenta vídeos.</li>
<li>Posicionamento cabe em uma frase com público específico, resultado concreto e formato identificável.</li>
<li>Primeiros dez vídeos são experimento dividido em busca, opinião e tendência, com objetivo de descobrir o que funciona, não viralizar.</li>
<li>Setup mínimo combina celular, luz de janela ou ring simples e áudio limpo, com investimento total em torno de cem a cento e cinquenta reais.</li>
</ul>`,'yt-1': `<p><strong>Nesta aula, você vai aprender a escolher nicho pela interseção entre habilidade, prazer duradouro e demanda real, a validar o nicho em trinta minutos, a escrever a frase de posicionamento que define o canal, o protocolo dos primeiros dez vídeos entre busca, autoridade e alcance, e o setup mínimo de áudio, luz e edição para começar gastando pouco.</strong></p>
<h2>1. A decisão que define tudo: nicho</h2>
<p>Nicho não é tema: é interseção. Canal genérico compete com milhões de canais iguais; canal nichado compete com dezenas e é achado pelo público certo em segundos. Quem se posiciona como "canal de games" some no oceano; quem se posiciona como "guia de LoL para suporte iniciante" vira nome conhecido em comunidade pequena e fiel.</p>
<pre>NICHO = INTERSECAO DE 3 CIRCULOS:
  1. o que voce SABE ou faz bem de verdade
     (experiencia, estudo, profissao, hobby serio)
  2. o que voce GOSTA a ponto de repetir por anos
     (a test do tedio: aguenta 50 videos disso?)
  3. o que as PESSOAS PROCURAM (demanda demonstrada)
     (videos existentes com views e buscas ativas)

Exemplos de aperto de nicho:
  generico:  canal de culinaria
  nichado:   "receitas de R$ 20 em 15 min para universitarios"
  generico:  canal de idiomas
  nichado:   "ingles para devs usando series e games"
  generico:  canal de financas
  nichado:   "sair do nome sujo em 90 dias com planilha simples"</pre>
<p>Analogia de faca de chef: lâmina larga e genérica corta tudo mal; lâmina específica corta um ingrediente perfeitamente. Nicho específico é a lâmina certa para o público que você quer atender. Aperte até caber em uma frase sem "e também" — se precisar de "e também", ainda está genérico.</p>
<h2>2. Validação de nicho em trinta minutos</h2>
<ol>
<li><strong>Busque o tema no YouTube</strong> e verifique se existem vídeos com dez mil visualizações ou mais. Sem demanda demonstrada, você estaria educando um mercado inteiro sozinho, o que é missão caríssima.</li>
<li><strong>Observe canais pequenos crescendo:</strong> canais de um a dez mil inscritos com vídeos recentes ganhando tração sinalizam demanda subatendida. Gigante consolidado sozinho no tema significa barreira alta.</li>
<li><strong>Aplique a teste do tédio:</strong> liste cinquenta títulos possíveis sem espremer. Se a lista seca antes de trinta, o nicho morre de monotonia antes de dar lucro. A maioria desiste por volta do vídeo vinte por falta de assunto, não por falta de talento.</li>
<li><strong>Confira monetização do tema:</strong> nichos com anunciante ativo (educação, finanças, tecnologia, negócio) pagam RPM maior que entretenimento genérico. Paixão sem anunciante vira hobby caro.</li>
</ol>
<pre>CHECKLIST DE VALIDACAO (30 min no relogio):
[ ] busca com 5+ videos acima de 10k views no tema
[ ] 2+ canais pequenos (1-10k inscritos) crescendo agora
[ ] lista de 50 titulos escrita sem repetir ideia
[ ] pelo menos 1 produto/servico vendavel ligado ao tema
[ ] concorrente direto identificado para estudar
  Se 4 de 5 marcados: nicho aprovado para os 10 primeiros</pre>
<h2>3. Posicionamento: a frase que te descreve</h2>
<pre>MOLDE OBRIGATORIO:
  "[Canal] ajuda [publico especifico] a [resultado concreto]
   com [formato ou metodo reconhecivel]"

Preenchimentos que funcionam:
  "Canal que ensina ingles para devs usando series"
    publico = devs, resultado = ingles, formato = series
  "Receitas baratas para universitario em 15 minutos"
    publico = universitario, resultado = economia+tempo
  "Guia de LoL para suporte iniciante em filas ranqueadas"
    publico = suporte iniciante, resultado = subir de elo

Se voce nao consegue preencher a frase, o nicho esta nebuloso:
  aperte ate ficar especifico; frase vaga = canal vago</pre>
<p>Posicionamento é promessa repetida até virar reputação. Cada vídeo deve caber dentro da frase ou pedir desculpa explícita ao público pelo desvio. Canal que promete X e entrega Y aleatório treina o público a não clicar mais, porque nunca sabe o que vai encontrar.</p>
<h2>4. Os primeiros dez vídeos: protocolo de descoberta</h2>
<p>Primeiros dez vídeos não servem para viralizar: servem para descobrir o que funciona no seu público específico. Misturar busca, opinião e tendência no começo gera três fontes de aprendizado simultâneas — descoberta, autoridade e alcance.</p>
<pre>VIDEOS 1-3: PERGUNTA DE BUSCA (SEO)
  titulos: "como fazer X", "melhor Y para Z",
           "X passo a passo completo"
  o YouTube e o 2o maior motor de busca do mundo
  conteudo de busca vive ANOS (feed vive dias)
  objetivo: ser encontrado por quem ja procura

VIDEOS 4-7: OPINIAO/ANALISE (autoridade)
  titulos: "por que X nao funciona", "a verdade sobre Y",
           "3 erros que todo iniciante comete em Z"
  objetivo: mostrar ponto de vista e ganhar confianca

VIDEOS 8-10: TENDENCIA/ENTRETENIMENTO (alcance)
  formato leve sobre tema quente do nicho + sua leitura
  objetivo: testar teto de alcance sem abandonar o nicho

Apos os 10: dobrar no formato que reteve mais
  (nao no que teve mais likes bonitos)</pre>
<div class="tip">💡 Regra do vídeo um: publique antes de se sentir pronto. O primeiro vídeo é ruim — o de todo mundo. O décimo é melhor que o primeiro de qualquer pessoa que ficou planejando. A única estrada até o décimo passa pelo primeiro publicado, analisado e assumido como aprendizado.</div>
<h2>5. Setup mínimo: comece com o que você tem</h2>
<p>Equipamento caro nunca salvou roteiro fraco; áudio limpo sempre salvou vídeo simples. O investimento inicial certo prioriza voz, luz e estabilidade, nesta ordem, por um motivo físico: o cérebro perdoa imagem média, não perdoa voz esquisita.</p>
<pre>VIDEO:
  celular atual em 1080p ou 4K + tripod simples
  luz natural de janela de dia ou ring light (~R$ 50)
  nunca luz atras de voce (vire silhueta)

AUDIO (item MAIS importante do setup):
  headset com microfone (~R$ 80) ou microfone de lapela
  gravar em ambiente silencioso, sem eco de banheiro
  teste de 10 segundos antes de gravar tudo
  audio ruim espanta mais rapido que imagem media

EDICAO E ARTE:
  CapCut gratis para editar (veja o curso de CapCut)
  Canva para thumbnail e identidade (veja o curso de Canva)

Investimento total para comecar: R$ 100 a R$ 150
  (a maior parte pode ser zero se o celular e a luz do dia bastam)</pre>
<h2>6. Identidade do canal: nome, banner e abertura fixa</h2>
<ul>
<li><strong>Nome:</strong> fácil de falar, escrever e lembrar. Evite números, hífens e trocadilhos que só você entende na primeira leitura.</li>
<li><strong>Banner e avatar:</strong> mesma arte de marca construída no Canva, com paleta e fonte estáveis. Reconhecimento visual rápido vale inscrições.</li>
<li><strong>Seção "Sobre":</strong> frase de posicionamento, para quem é o canal e cadência honesta: "vídeos toda terça e sexta". Promessa de cadência que você não cumpre destrói confiança em um mês.</li>
<li><strong>Abertura roteirizada:</strong> mesma estrutura de entrada em todo vídeo. Repetição vira hábito e hábito vira retorno semanal.</li>
</ul>
<div class="tip">⚠ Não espere câmera nova, microfone profissional e cenário perfeito para publicar o primeiro vídeo. Quem espera o setup completo publica zero vídeos; quem publica com celular e luz de janela acumula dez vídeos de aprendizado enquanto o perfeccionista ainda escolhe a cor da parede. Setup melhora com receita, audiência constrói com frequência.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva sua frase de posicionamento completa e liste cinquenta títulos possíveis dentro dela. Se a lista travar antes, aperte ou troque o nicho.</li>
<li>Rode a validação de trinta minutos: busque demanda, identifique dois canais pequenos crescendo e um concorrente direto para estudar.</li>
<li>Planeje os títulos dos dez primeiros vídeos distribuídos em busca, opinião e tendência, e grave o teste de áudio de dez segundos no seu ambiente real.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Nicho forte é interseção de habilidade, prazer duradouro e demanda comprovada, apertado até caber em uma frase.</li>
<li>Validação rápida checa views existentes, canais pequenos crescendo, cinquenta títulos possíveis e caminho de monetização.</li>
<li>Posicionamento em frase única — público, resultado e formato — governa título, série e promessa de cada vídeo.</li>
<li>Primeiros dez vídeos misturam busca para ser achado, opinião para autoridade e tendência para alcance.</li>
<li>Setup mínimo prioriza áudio limpo, luz frontal simples e edição gratuita; identidade visual e cadência completam a base.</li>
</ul>`,
'yt-2': `<p><strong>Nesta aula, você vai aprender a estrutura profissional de roteiro para vídeos de oito a dez minutos, os cinco hábitos de gravação que elevam qualquer celular a produção séria, o ritmo de edição que retém sem truque, o desenho de thumbnails honestas com CTR saudável e a publicação completa com título, descrição e capítulos otimizados.</strong></p>
<h2>1. Roteiro: o vídeo nasce antes da câmera ligar</h2>
<p>Vídeo improvisado até funciona na mão de quem já gravou cem; para quem grava os primeiros, roteiro é mapa que impede volta em círculo e silêncio morto. Roteiro profissional não é texto para decorar palavra por palavra: é sequência de blocos com intenção clara para cada bloco.</p>
<pre>ESTRUTURA PROFISSIONAL (video de 8 a 10 minutos):

1. GANCHO (0-15s): resultado/promessa do video
   "Neste video voce vai aprender X — e o erro
    que 90% comete no passo 2"
   (sem "oi gente, tudo bem? se inscreva no canal":
    inscricao se pede DEPOIS de provar valor)

2. CONTEXTUALIZACAO (15-45s): por que importa + mapa
   o problema em 1 frase + o que vem nos proximos blocos
   ("sao 3 passos: um, dois e o que muda tudo")

3. CONTEUDO: 3 a 5 blocos, cada um com:
   - ensina UMA coisa so
   - exemplo pratico ou tela demonstrada
   - microgancho de saida para o proximo bloco
     ("e o passo seguinte e o que a maioria ignora")

4. SINTESE (30s): recapitula os pontos em lista curta

5. CTA UNICO: 1 pedido (proximo video, comentario
   com palavra-chave ou material extra)
   nunca 3 pedidos em sequencia</pre>
<p>Analogia de viagem de carro: gancho é o destino anunciado na placa, contextualização é o mapa da rota, blocos são trechos com parada programada e síntese é a chegada conferida. Quem sai sem mapa chega, mas chega cansado e com metade da audiência perdida nas curvas.</p>
<h2>2. Gravação: os cinco hábitos que elevam a produção</h2>
<ol>
<li><strong>Olhe na lente, não na tela.</strong> Contato visual com a câmera é contato visual com o espectador. Olhar para o próprio rosto no monitor cria sensação de conversa com espelho e quebra a intimidade.</li>
<li><strong>Energia mais vinte por cento.</strong> A câmera "chupa" exatamente o exagero que você acha que está fazendo; a animação que parece artificial para você parece natural para quem assiste.</li>
<li><strong>Grave em blocos de frase completa:</strong> frase, pausa, respiro, repete se errar. A edição corta pausas e erros com facilidade quando o material chega limpo por frases.</li>
<li><strong>Áudio primeiro, sempre:</strong> teste dez segundos de gravação e escute no fone antes de continuar. Microfone longe transforma quarto em caverna ecoada.</li>
<li><strong>Fundo com profundidade:</strong> afaste-se da parede, coloque luz na sua frente (nunca atrás) e deixe um elemento de cenário atrás com distância. Encostado na parede, você vira foto de documento.</li>
</ol>
<pre>CHECKLIST DE GRAVACAO (2 minutos que salvam o video):
[ ] lente limpa, tripé travado, celular na altura dos olhos
[ ] luz na frente do rosto, sem sombra dura no fundo
[ ] teste de audio de 10s ouvido no fone
[ ] janela/ruido desligado, celular em modo nao perturbe
[ ] roteiro por blocos visivel fora do enquadramento
[ ] primeira frase gravada 2x (backup de abertura forte)</pre>
<h2>3. Edição: ritmo, tela e padrões que retêm</h2>
<p>Edição de YouTube mantém fala contínua sem matar naturalidade: corta silêncio e vício de linguagem, muda enquadramento em ênfases e mostra o que se fala em vez de só falar sobre. O espectador sente o ritmo como conversa bem editada, nunca como vídeo picotado.</p>
<pre>Cortes de fala: a cada 3 a 7 segundos limpar
  pausas longas, repeticoes e "ehhh" entre frases
Zoom sutil (105-110%): enfases pontuais mudam
  o enquadramento sem virar jump cut de vlog
B-roll / tela gravada: ILUSTRAR o que esta sendo dito
  (tutorial sem tela mostrada e radio com legenda)
Legendas pontuais: nomes tecnicos e termos novos
  sempre que a pronunciacao pode gerar duvida
Musica instrumental sutil: volume −25dB sob a voz
  (trilha que disputa com a fala vira irritacao)
Padroes de serie: mesmo preset de cor + mesma fonte
  de texto em TODOS os videos (identidade reconhecivel)</pre>
<div class="tip">💡 Linha de produção semanal: grave dois ou três vídeos no mesmo dia, com mesma luz, mesma energia e, se quiser, mesma roupa. Editar e publicar distribuído pela semana elimina o maior assassino de canais iniciantes: trocar de contexto toda terça à noite sem nada gravado.</div>
<h2>4. Thumbnails: anúncio honesto com CTR saudável</h2>
<pre>3 ELEMENTOS (como na aula de Canva, com regra extra):
  rosto com emocao + texto de 3 a 5 palavras
  em contraste maximo + contexto visual simples

Teste do mini: em 10% do tamanho ainda le?
Cores complementares ao feed para destacar no cinza
Serie: elemento comum (cor, borda ou posicao do rosto)
  = reconhecimento instantaneo do canal na inscricao

REGRA DE OURO ANTI-CLICKBAIT:
  thumbnail PROMETE exatamente o que o video ENTREGA
  nos primeiros 30 segundos
  clickbait vazia ganha clique e perde retencao;
  o algoritmo registra a decepcao e distribui menos
  da proxima vez — promessa cumprida distribui mais</pre>
<h2>5. Publicação completa: título, descrição e capítulos</h2>
<ul>
<li><strong>Título:</strong> benefício mais curiosidade em até sessenta caracteres. Modelos testados: "Como X sem Y", "O erro de X que custa caro", "X passo a passo para iniciante". Palavra de busca no começo ajuda o leitor apressado.</li>
<li><strong>Descrição:</strong> primeiras duas linhas são o gancho que aparece na busca e no compartilhamento; depois capítulos com tempos, links úteis e contexto. Descrição vazia é busca desperdiçada.</li>
<li><strong>Tags:</strong> relevância menor hoje; título, descrição e retenção mandam. Não gaste meia hora listando quarenta tags genéricas.</li>
<li><strong>Capítulos:</strong> o YouTube gera índice clicável a partir dos tempos marcados. Leitor apressado encontra o trecho e o algoritmo registra satisfação de busca.</li>
<li><strong>Horário consistente:</strong> teste faixas como dezoito a vinte horas em dias úteis e nove a onze em fim de semana, validando sempre nos seus próprios dados de audiência.</li>
</ul>
<pre>CHECKLIST DE PUBLICACAO:
[ ] titulo com beneficio + <=60 caracteres lido em voz alta
[ ] thumbnail aprovada no teste do mini (10%)
[ ] gancho dos primeiros 15s entrega a promessa do titulo
[ ] descricao: gancho + capitulos + links uteis
[ ] tela final apontando para video relacionado
[ ] cartao (card) em momento de virada, sem poluir
[ ] fixar comentario util ou pergunta para a comunidade</pre>
<div class="tip">⚠ Erro de honra que o algoritmo pune sem piedade: título e thumbnail prometendo um tema e vídeo entregando outro nos primeiros trinta segundos. Clique ganho com enganação vira abandono imediato, e abandono imediato ensina o sistema a distribuir menos o canal inteiro. Promessa cumprida rápido distribui; promessa adiada ou quebrada enterra.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva o roteiro em blocos de um vídeo de oito minutos com gancho, mapa, três a cinco blocos numerados e CTA único. Grave seguindo os blocos sem decorar texto.</li>
<li>Grave um teste completo aplicando lente, energia mais vinte, blocos de frase e teste de áudio antes. Escute o teste no fone e ajuste sala e microfone.</li>
<li>Produza título, thumbnail com teste do mini, descrição com capítulos e tela final para o mesmo vídeo. Publique e anote horário e promessa exata feita.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Roteiro em blocos — gancho, mapa, conteúdo numerado, síntese e CTA único — produz vídeo que avança sem enrolar.</li>
<li>Gravação profissional é olhar na lente, energia ampliada, frases em blocos, áudio testado e fundo com profundidade.</li>
<li>Edição retém cortando pausa a cada três a sete segundos, ilustrando a fala e mantendo padrão visual de série.</li>
<li>Thumbnail honesta une rosto, texto curto de alto contraste e teste do mini, prometendo o que o vídeo entrega cedo.</li>
<li>Publicação completa cuida de título até sessenta caracteres, descrição-gancho, capítulos, tela final e horário testado.</li>
</ul>`,
'yt-3': `<p><strong>Nesta aula, você vai aprender como o algoritmo do YouTube realmente distribui vídeos por CTR, retenção, sessão e recorrência, onde exatamente acontecem as quedas de atenção e como corrigi-las, o SEO de busca que gera tráfego por anos, o ritual de análise semanal de trinta minutos e os números verdadeiros de monetização com o jogo de longo prazo mapeado.</strong></p>
<h2>1. Como o algoritmo realmente pensa (satisfação medida)</h2>
<p>O YouTube não tem pena nem perseguição: ele maximiza satisfação da audiência porque espectador satisfeito fica mais tempo na plataforma e vê mais anúncios. Sua tarefa não é agradar robô: é produzir satisfação mensurável de forma repetível. Quatro sinais guiam toda decisão de distribuição.</p>
<pre>Sinais que o sistema mede:
  1. CTR (clique): thumbnail + titulo geram clique?
     a promessa apresentada
  2. RETENCAO (% assistido): a entrega cumpriu a promessa?
     media de visualizacao por video e por trecho
  3. SESSAO: depois do seu video, a pessoa ASSISTIU MAIS?
     (video que leva a proximo video vale ouro)
  4. RECORRENCIA: o publico volta para o canal?
     inscricao, retorno e tempo de exibicao do canal

Diagnosticos classicos:
  CTR alto + retencao baixa = clickbait (punicao)
  CTR baixo + retencao alta = joia escondida
    (mude thumbnail/titulo — o video e bom!)
  retencao alta + sessao baixa = beco sem saida
    (fortaleca ponte para o proximo video)</pre>
<p>Analogia de restaurante avaliado por aplicativo: nota alta com fila curta sinaliza comida boa mal divulgada; fila longa com nota baixa sinaliza marketing bom e comida ruim. CTR é a fila, retenção é a nota. Corrija o sinal que está doente antes de culpar o sistema inteiro.</p>
<h2>2. Retenção: os momentos que matam (e a correção de cada um)</h2>
<pre>0-30s — GANCHO DIRETO AO PONTO (maior queda):
  erro: "oi gente, hoje vou..." por 20 segundos
  correcao: resultado ou pergunta nos primeiros 5s
  "neste video: o erro que 90% comete no passo 2"
  depois sim, apresentacao curta se necessaria

30s-2min — PROMESSA CLARA DO MAPA:
  erro: enrolar contexto sem dizer o que vem
  correcao: "sao 3 passos; o terceiro muda tudo"
  (expectativa nomeada segura ate o bloco 3)

MEIO — MICROGANCHOS A CADA BLOCO:
  fim de cada bloco aponta o proximo:
  "e o proximo passo e o que a maioria ignora"
  sem ponte, cada bloco e uma nova chance de sair

FINAL — PONTE PARA O PROXIMO VIDEO:
  erro: "e isso, pessoal, ate mais" (queda final)
  correcao: tela final com video relacionado +
  frase-ponte: "continue aqui com o passo seguinte"
  (sessao alta distribui o canal inteiro)</pre>
<div class="tip">💡 O gráfico de retenção do YouTube Studio é o seu professor mais honesto: onde a curva despenca no minuto exato, ali está o trecho a cortar ou reescrever no próximo vídeo. Anote o minuto, a fala e a causa provável. Três correções anotadas valem mais que dez vídeos no escuro.</div>
<h2>3. SEO do YouTube: busca como tráfego eterno</h2>
<p>Feed dura dias; busca dura anos. Vídeo bem posicionado para uma pergunta que as pessoas digitam continua recebendo visita enquanto canal menor dorme. SEO no YouTube é, na prática, clareza de título somada a fala indexável e descrição rica.</p>
<ol>
<li><strong>Palavra-chave no título</strong>, de preferência nos primeiros quarenta caracteres: quem procura "como fazer X" encontra "Como fazer X..." antes de qualquer floreio.</li>
<li><strong>Fale a palavra-chave nos primeiros trinta segundos:</strong> a transcrição automática indexa o que é dito. Gancho bom para humano e para robô são a mesma frase clara.</li>
<li><strong>Descrição rica de duzentas palavras ou mais</strong> com variações naturais do tema mais capítulos com tempos. Texto digno de ser lido, não bloco de tags.</li>
<li><strong>Legendas ativadas</strong> melhoram indexação e acessibilidade ao mesmo tempo. Vídeo sem legenda perde busca e público surdo ou sem som.</li>
<li><strong>Playlists temáticas:</strong> "Curso de X" agrupando vídeos relacionados aumenta sessão e sinaliza autoridade no tema para o sistema.</li>
</ol>
<pre>MODELO DE TITULO OTIMIZADO PARA BUSCA:
  [palavra-chave] + [beneficio/tempo] + [publico]
  "Como fazer X em 10 minutos para iniciantes"
  "Melhor Y para Z: guia completo sem enrolacao"
  (curiosidade entra DEPOIS da clareza de busca,
   nunca substitui a palavra que o publico digita)</pre>
<h2>4. Análise semanal: o ritual de trinta minutos</h2>
<p>Canal que cresce trata domingo como laboratório: trinta minutos de leitura fria de números que decidem a pauta da semana seguinte. Sem ritual, cada vídeo é loteria; com ritual, cada vídeo vira experimento com hipótese.</p>
<pre>ROTINA NO YOUTUBE STUDIO (Analytics):
  1. VIDEOS: CTR + retencao media lado a lado
     (alto um, baixo outro = diagnostico imediato)
  2. GRAFICO DE RETENCAO: onde a curva despenca
     minuto exato → corte isso no proximo video
  3. TRAFEGO: busca vs sugestao vs navegacao
     (busca alta = evergreen; sugestao alta = momento)
  4. PUBLICO: "assistem tambem" lista concorrentes
     a estudar como quem visita a loja do vizinho
  5. DECISAO ESCRITA: faca MAIS do que reteve;
     nunca mais do que ja teve views bonitas no escuro

Formato da anotacao (1 linha por achado):
  "Video A: queda no min 1:20 (intro) → gancho direto"
  "Video B: CTR 4% retencao 68% → refazer thumbnail"
  "Tema C: busca = 70% do trafego → serie evergreen"</pre>
<p>Analogia de técnico de futebol: quem estuda o próximo adversário com planilha tira vantagem silenciosa de quem só treina chute. Análise semanal é a planilha do seu canal: adversário é o comportamento do seu público, e personagem principal é a curva de retenção.</p>
<h2>5. Monetização: os números reais sem fantasia</h2>
<pre>YPP (Programa de Parceiros):
  1.000 inscritos + 4.000h assistidas em 12 meses
  OU 10 milhoes de views em Shorts em 90 dias
  (requisitos oficiais; confira atualizacoes no Studio)

RPM BRASIL (receita por 1.000 views, varia MUITO):
  US$ 0,5 a 4 conforme nicho e pais do publico
  financas/tech/negocios: RPM alto (anunciante paga)
  entretenimento generico: RPM baixo
  100 mil views/mes a RPM US$ 1 = ~US$ 100 (ordem de grandeza)

Fontes reais (ordem tipica de entrada):
  1. Ads do YouTube (passivo, escala com views)
  2. Afiliados na descricao (produtos que voce USA)
  3. Patrocinio dedicado: R$ 500 a R$ 50 mil por video
     conforme alcance real e retencao comprovada
  4. Produto proprio (curso, ebook, mentoria)
     margem de 90%+ — o verdadeiro negocio do criador
  5. Membros do canal / Super Chat (comunidade fiel)</pre>
<p>Leitura honesta: anúncio sozinho raramente sustenta criador iniciante no Brasil. O negócio real nasce quando audiência nichada confia o suficiente para comprar solução sua — curso curto, planilha, mentoria. Vídeo gratuito constrói confiança; produto resolve o próximo degrau da mesma dor.</p>
<h2>6. O jogo de longo prazo (mapa de doze a vinte e quatro meses)</h2>
<pre>MESES 1-3: volume + aprendizado
  1 a 2 videos/semana, errando em publico com metodo
  meta: terminar os 10 primeiros e ler o primeiro grafico

MESES 4-6: dados apontam o formato vencedor
  dobrar no tema/estrutura que reteve, aposentar o resto
  meta: 1 serie evergreen de busca publicada

MESES 6-12: dobrar no que funciona + qualidade sobe
  audio, luz e roteiro melhores porque a base ja existe
  meta: primeiros reais de afiliado ou servico via canal

ANO 1-2: audiencia consolidada → monetizacao multipla
  ads + produto + parceria compondo renda real
  meta: canal como ativo, nao como aposta semanal

Verdade estatistica do jogo:
  canal que "explode" em 1 mes = excecao de sorte rara
  canal que CONSTROI em 18 meses = padrao profissional
  a maratona com sprints semanais vence o tiro de 100m isolado</pre>
<div class="tip">⚠ Não compre inscritos, visualizações nem "impulsionamento milagroso" de pacotes duvidosos. Além de violar termos da plataforma, público falso destrói CTR e retenção reais: o sistema aprende a mostrar seu vídeo para quem nunca vai clicar, e o canal inteiro adoece. Crescimento comprado é dívida com juros no algoritmo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Faça sua primeira análise semanal completa: CTR, retenção com minuto de queda, fonte de tráfego e uma decisão escrita para o próximo vídeo.</li>
<li>Reotimize um vídeo antigo de boa retenção e CTR baixo trocando apenas título e thumbnail. Meça o efeito por catorze dias.</li>
<li>Monte seu mapa de monetização em três fontes ordem de entrada, com produto próprio de primeiro degrau desenhado em uma frase.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Algoritmo distribui por satisfação medida: CTR como promessa, retenção como entrega, sessão e recorrência como lealdade.</li>
<li>Quedas de retenção moram em abertura sem gancho, contexto sem mapa, meio sem pontes e final sem próximo vídeo.</li>
<li>SEO de busca — palavra no título, fala inicial, descrição rica e legendas — gera tráfego eterno por anos.</li>
<li>Análise semanal de trinta minutos transforma gráfico em decisões escritas para a pauta seguinte.</li>
<li>Monetização real combina anúncios de RPM por nicho com afiliados, patrocínio e produto próprio de margem alta.</li>
</ul>`,
};
