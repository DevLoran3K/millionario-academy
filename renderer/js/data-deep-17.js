/* Aulas completas (deep) — Power BI, Visão Computacional, NLP, MLOps, Malware, OSINT */
const DEEP_CONTENT_17 = {
'pbi-1': `<p><strong>Nesta aula, você vai aprender o fluxo completo de BI — conectar, transformar com Power Query (M), modelar em estrela, relacionar sem ambiguidade e deixar o dataset pronto para refresh automático.</strong></p>
<h2>BI é decisão repetível, não planilha manual</h2>
<p>Business Intelligence transforma dados brutos em <strong>decisão que se repete igual toda manhã</strong>, sem copiar e colar. Uma planilha manual quebra na semana seguinte; um modelo BI roda de madrugada e entrega o mesmo indicador no celular do gestor. O Power BI lidera no Brasil porque integra com Excel, SQL Server, Azure e APIs. Analogia da <strong>cozinha industrial</strong>: dado bruto é ingrediente em caixa, Power Query é o preparo padronizado, o modelo é o prato servido — ninguém come a caixa.</p>
<h2>Power Query: cada clique vira código M reproduzível</h2>
<p>No Desktop e no Excel moderno, toda transformação é gravada como <strong>código M</strong> no Advanced Editor: sequência nomeada de etapas reexecutável em <em>Atualizar</em> quando a fonte muda. Mesclar é o JOIN (colunas por chave); anexar é o UNION (empilhar linhas, como doze arquivos mensais). Confundir os dois multiplica linhas ou esconde meses — compare linhas antes e depois de cada junção.</p>
<pre>let
    Fonte = Csv.Document(File.Contents("C:\\dados\\vendas.csv")),
    Cab = Table.PromoteHeaders(Fonte, [PromoteAllScalars=true]),
    Tipos = Table.TransformColumnTypes(Cab, {
        {"id_pedido", Int64.Type}, {"data", type date},
        {"valor", type number}, {"cliente", type text}}),
    Limpo = Table.Distinct(
        Table.SelectRows(Tipos, each [valor] &lt;&gt; null and [valor] &gt;= 0),
        {"id_pedido"}),
    Faixa = Table.AddColumn(Limpo, "faixa",
        each if [valor] &gt;= 1000 then "Premium" else "Padrao", type text)
in
    Faixa</pre>
<p>Três hábitos separam ETL amador de profissional: tipos <strong>declarados explicitamente</strong> (data como data, valor como número — texto disfarçado quebra soma); nulos e negativos cortados <strong>antes</strong> de calcular (lixo vira número errado com aparência de verdade); duplicados removidos pela chave natural (<code>id_pedido</code>), problema clássico de reexportação de ERP. Caminhos e limiares vivem em <strong>parâmetros</strong>, nunca hardcoded.</p>
<h2>Mesclar com LeftOuter e conferir a cardinalidade</h2>
<pre>let
    Pedidos = Table.TransformColumnTypes(
        Table.PromoteHeaders(Csv.Document(File.Contents("pedidos.csv"))),
        {{"id_cliente", Int64.Type}, {"valor", type number}}),
    Clientes = Table.TransformColumnTypes(
        Table.PromoteHeaders(Csv.Document(File.Contents("clientes.csv"))),
        {{"id_cliente", Int64.Type}, {"cliente", type text}, {"uf", type text}}),
    Cruzado = Table.NestedJoin(Pedidos, {"id_cliente"}, Clientes,
        {"id_cliente"}, "cli", JoinKind.LeftOuter),
    Final = Table.ExpandTableColumn(Cruzado, "cli",
        {"cliente","uf"}, {"cliente","uf"})
in Final</pre>
<p>O <code>LeftOuter</code> preserva todos os pedidos, mesmo sem cliente cadastrado — decisão consciente. Se multiplicar linhas, a chave não é única na dimensão. Registrar "entraram N, saíram M, descartados K" em cada etapa separa relatório auditável de palpite com gráfico.</p>
<h2>Modelo em estrela: fato no centro, dimensões ao redor</h2>
<p>A <strong>tabela fato</strong> guarda eventos mensuráveis em volume (vendas, pedidos): muitas linhas, chaves e números somáveis. As <strong>dimensões</strong> guardam contexto único e legível (produto, cliente, data). É o livro do hotel: milhares de lançamentos com códigos, explicados uma vez nas páginas de referência. O modelo achatado falha por inflar memória, criar caminhos de filtro <strong>ambíguos</strong> que somam errado em DAX e inviabilizar correções (renomear produto em dez milhões de linhas versus mil na dimensão). O VertiPaq foi desenhado para a estrela.</p>
<pre>CREATE TABLE dim_produto (
  id_produto INT PRIMARY KEY, nome VARCHAR(100),
  categoria VARCHAR(50), marca VARCHAR(50));
CREATE TABLE dim_data (
  data DATE PRIMARY KEY, ano INT, mes INT,
  nome_mes VARCHAR(3), trimestre INT);
CREATE TABLE fato_vendas (
  id_pedido INT, id_produto INT, id_cliente INT,
  data DATE, quantidade INT, valor DECIMAL(12,2));</pre>
<h3>Relacionamentos e a tabela de calendário</h3>
<p>A cardinalidade padrão é <strong>um-para-muitos</strong>: um produto em muitas vendas. Muitos-para-muitos é exceção justificada — cada relação extra é caminho extra de filtro e risco de dupla contagem. A <strong>tabela de calendário</strong> é onde amadores quebram: datas contínuas, sem buracos, de janeiro a dezembro mesmo que a fato comece em março, marcada como tabela de datas — sem isso, YTD e comparações falham. Datas como texto ("01/02/2026") são bomba dia/mês: converta no Power Query e tipe geografias como geográficas, para o mapa não criar "Brasil" e "BRASIL" como países distintos.</p>
<div class="tip">💡 Baixe o exemplo Contoso da Microsoft e reconstrua o modelo em estrela dele em uma tarde — isso elimina a maioria dos erros de iniciante.</div>
<div class="tip">⚠ Se o refresh de hoje contiver muito menos linhas que o de ontem, pare e investigue a fonte antes de avisar a diretoria. BI que entrega número errado com confiança destrói credibilidade por meses.</div>
<h2>Preparar para produção: refresh, gateway e documentação</h2>
<p>Modelo bom sobrevive ao tempo: parâmetros, tipos explícitos, chaves únicas validadas, nomes de coluna estáveis (mudar nome na origem quebra consultas — schema é contrato) e descrição de negócio em cada tabela. Ao publicar, o <strong>refresh agendado</strong> executa o M de madrugada; fontes locais exigem um <strong>gateway</strong> como ponte segura. Documente o que cada coluna inclui e exclui — daqui a seis meses o modelo precisa responder sozinho.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Com um CSV público de vendas, monte no Power Query um ETL com tipos explícitos, remoção de duplicados por chave e registro de linhas antes/depois de cada etapa.</li>
<li>Modele em estrela (fato + produto, cliente e calendário contínuo de um ano) e documente a cardinalidade de cada relação.</li>
<li>Quebre de propósito renomeando uma coluna na fonte, rode o refresh, corrija pelo parâmetro/schema e anote o procedimento como manual de incidentes.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>BI é decisão repetível: conectar, transformar (M), modelar, calcular, visualizar e publicar com refresh.</li>
<li>Power Query grava cada clique como código M reproduzível; tipos explícitos e contagem antes/depois são obrigatórios.</li>
<li>Mesclar (JOIN) junta colunas por chave; anexar (UNION) empilha linhas — confundir os dois corrompe o resultado.</li>
<li>Estrela: fato mensurável no centro, dimensões descritivas ao redor, um-para-muitos como padrão.</li>
<li>Calendário contínuo marcado como tabela de datas é pré-requisito de toda análise temporal.</li>
<li>Parâmetros, schema estável e gateway preparam o refresh agendado.</li>
</ul>`,
'pbi-2': `<p><strong>Nesta aula, você vai aprender DAX a fundo: contexto de filtro versus contexto de linha, CALCULATE, iteradores, DIVIDE, time intelligence com calendário, variáveis VAR e as práticas de performance de medidas profissionais.</strong></p>
<h2>Contextos são tudo: a lente que muda a foto</h2>
<p>DAX não é Excel. No Excel, cada fórmula calcula uma célula; em DAX, a mesma medida produz números diferentes conforme o <strong>contexto</strong> em que é avaliada. Imagine uma câmera: a medida é a foto, o contexto é a lente — fatiadores, visuais e relacionamentos enquadram o recorte. Se o usuário selecionou UF = SP e janeiro, toda medida enxerga apenas esse recorte. Daí nasce a regra de ouro: <strong>cálculo que depende de filtro é medida</strong>, porque medidas vivem no contexto de filtro e são recalculadas a cada exibição; colunas calculadas vivem no contexto de linha, são materializadas uma vez, gastam memória e não reagem a fatiadores.</p>
<h2>CALCULATE: a função que muda o contexto</h2>
<p>O <code>CALCULATE</code> é a função mais importante do DAX porque <strong>sobrescreve temporariamente o contexto de filtro</strong> e reavalia a expressão. É como um desvio de rota: você entra na rua lateral (seu filtro), calcula e volta à estrada (filtros do visual intocados). Com ele, <code>[Vendas SP]</code> não é uma nova soma — é a mesma receita de vendas reaplicada sob outro filtro, o que garante consistência entre todos os números do painel. O <code>ALL()</code> remove filtros de uma tabela e produz o total geral, base de qualquer percentual do total.</p>
<pre>Vendas Total = SUM(fato_vendas[valor])

Vendas SP = CALCULATE([Vendas Total], dim_cliente[uf] = "SP")

Percentual do Total =
DIVIDE([Vendas Total],
       CALCULATE([Vendas Total], ALL(dim_cliente)))

Margem % = DIVIDE([Receita] - [Custo], [Receita])</pre>
<p>Note o <code>DIVIDE</code>: ele trata divisão por zero retornando BLANK em vez de erro — essencial quando um recorte novo zera o denominador e não deve derrubar o relatório inteiro. Note também a <strong>composição</strong>: medidas chamam medidas ([Receita], [Custo], [Vendas Total]) em vez de duplicar somas. Conceito definido uma vez, reusado em toda parte; se a regra muda, você corrige num lugar só.</p>
<h2>Iteradores: quando o contexto de linha aparece dentro da medida</h2>
<p>Funções como <code>SUMX</code> e <code>AVERAGEX</code> varrem a tabela <strong>linha a linha</strong>, criando contexto de linha temporário dentro da medida — é o caso de quantidade vezes preço de cada venda. Usar SUMX onde SUM basta desperdiça performance; tentar somar produto de duas colunas sem iterador gera erro de contexto. A arte está em iterar sobre o <strong>menor conjunto possível</strong>: sobre dimensões pequenas (datas, clientes) a medida voa; sobre a fato inteira, exige justificativa.</p>
<pre>Receita Calculada =
SUMX(fato_vendas, fato_vendas[quantidade] * fato_vendas[preco])

Ticket Medio = DIVIDE([Receita], COUNTROWS(fato_vendas))

Media Movel 3M =
AVERAGEX(DATESINPERIOD(dim_data[data], MAX(dim_data[data]), -3, MONTH),
         [Vendas Total])</pre>
<h2>Time intelligence: YoY, YTD e MTD sobre o calendário</h2>
<p>Comparar com o ano anterior, acumulado no ano e variação percentual são as três perguntas que executivos fazem primeiro — e todas dependem da tabela de datas contínua marcada no modelo, vista na aula anterior. <code>SAMEPERIODLASTYEAR</code> desloca o contexto um ano para trás; <code>TOTALYTD</code> acumula do início do ano à data do contexto; <code>DATEADD</code> desloca por dias, meses ou anos com flexibilidade maior. Sem calendário sem buracos, essas funções retornam BLANK silenciosamente — o erro mais traiçoeiro do DAX, porque o relatório "funciona" exibindo nada.</p>
<pre>Vendas Ano Anterior =
CALCULATE([Vendas Total], SAMEPERIODLASTYEAR(dim_data[data]))

Variacao YoY =
DIVIDE([Vendas Total] - [Vendas Ano Anterior],
       [Vendas Ano Anterior])

YTD = TOTALYTD([Vendas Total], dim_data[data])
MTD = TOTALMTD([Vendas Total], dim_data[data])</pre>
<h2>VAR/RETURN e performance de produção</h2>
<p>Medidas longas com subtotais repetidos são ilegíveis e recalculam o mesmo trecho várias vezes. <code>VAR</code> nomeia subresultados avaliados uma única vez; <code>RETURN</code> entrega o final. É performance e comunicação ao mesmo tempo: o próximo analista lê os nomes em vez de desmontar parênteses. Outras regras práticas: <strong>evite CALCULATE dentro de coluna calculada</strong>; desconfie de <code>FILTER</code> sobre a tabela fato (varredura cara); prefira agregações simples sobre colunas, que o VertiPaq otimiza. Ao escrever, pergunte: dá para formular como soma sob filtro? Então essa é a forma rápida.</p>
<pre>Clientes Acima da Meta =
VAR limite = 100000
VAR selecionados =
    FILTER(ALL(dim_cliente), [Vendas Total] &gt; limite)
RETURN
    CALCULATE([Vendas Total], selecionados)</pre>
<p>Nomes de medidas devem falar a língua do negócio ("Receita % Meta", nunca "Medida 23"), formatação numérica (R$ #,##0,00) pertence à medida para todo visual herdar, e medidas críticas ganham descrição no modelo. Em empresas maduras, o conjunto certificado de medidas vira <strong>a definição oficial</strong> de cada indicador: quando comercial e financeiro discordam sobre a receita, a resposta está na medida, não num e-mail.</p>
<div class="tip">💡 Aprenda DAX por reprodução deliberada: esconda uma medida de um relatório existente e tente reconstruí-la com CALCULATE antes de olhar a definição. "The Definitive Guide to DAX" (Ferrari e Russo, SQLBI) é a bíblia da área.</div>
<div class="tip">⚠ Nunca fixe em coluna calculada um número que o usuário filtra. Se "receita SP" é coluna e o fatiador muda para RJ, o valor continua paulista e ninguém percebe até a auditoria. Dinâmico é medida — sempre.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie Vendas Total, Vendas por UF com CALCULATE, Percentual do Total com ALL e Margem % com DIVIDE; confira cada número contra uma soma direta no SQL.</li>
<li>Implemente Ano Anterior (SAMEPERIODLASTYEAR), YoY e YTD sobre a tabela de datas e explique, com um fatiador de mês, por que o acumulado muda corretamente.</li>
<li>Reescreva uma medida com VAR/RETURN e compare legibilidade e tempo no Performance Analyzer do Desktop.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Contexto de filtro (recorte do visual) versus contexto de linha (dentro de iteradores) explica todo o comportamento do DAX.</li>
<li>Medidas são dinâmicas; colunas calculadas são fixas e exceção. Cálculo filtrável é medida, sempre.</li>
<li>CALCULATE muda o contexto temporariamente; ALL() produz totais gerais para percentuais.</li>
<li>DIVIDE trata divisão por zero; medidas devem compor-se chamando outras medidas.</li>
<li>Time intelligence exige calendário contínuo marcado; sem ele, YTD/YoY retornam BLANK silencioso.</li>
<li>VAR/RETURN dá legibilidade e velocidade; iterar pouco e evitar CALCULATE em coluna são regras de ouro.</li>
</ul>`,
'pbi-3': `<p><strong>Nesta aula, você vai aprender a desenhar dashboards que executivo entende em dez segundos, escolher visuais que comunicam, dar interatividade com slicers e bookmarks, e publicar com governança, gateway, RLS e datasets compartilhados.</strong></p>
<h2>Pirâmide invertida: uma tela, uma pergunta</h2>
<p>Dashboard bom responde <strong>uma pergunta por tela</strong> — "como estão as vendas?" — em pirâmide invertida: topo com KPIs grandes, meio com tendências, base com detalhe. Analogia da <strong>manchete de jornal</strong>: o leitor decide em segundos. Se o KPI exige caça ao tesouro entre oito gráficos, o executivo volta à planilha confiável e o BI morre. Limite prático: <strong>5 a 7 visuais</strong>, uma cor de marca, cinzas e verde/vermelho só para bom/ruim. Título deve afirmar a <em>conclusão</em> ("Sudeste concentra 61% da receita"), não nomear o gráfico.</p>
<h2>Visuais que comunicam — e os que sabotam</h2>
<p>Cada visual responde a uma pergunta distinta. <strong>Card/KPI</strong>: "quanto?" — número grande, o mais lido. <strong>Linha</strong>: "como evolui?" — tendência temporal versus ano anterior. <strong>Barras/colunas</strong>: "quem ganha?" — comparação entre categorias. <strong>Mapa</strong>: "onde?" — intensidade por região. <strong>Matriz</strong>: "detalhe sob demanda" — pivot com drill ano, mês, dia. <strong>Gauge</strong> só quando a meta é o centro absoluto; fora isso, card com barra comunica igual. Evite pizza com mais de cinco fatias, radar e 3D decorativo.</p>
<h2>Medidas de KPI: meta, atingimento e sinalização</h2>
<p>Por trás de cada card há medidas DAX compostas. Atingimento é razão entre realizado e meta; sinalização condicional é medida que retorna texto/hexadecimal aplicada via formatação condicional — nunca pinte à mão, porque o fatiador muda e a cor mente.</p>
<pre>Receita Meta = 500000
Pct Atingido Meta = DIVIDE([Receita], [Receita Meta])

Sinal Meta =
VAR pct = [Pct Atingido Meta]
RETURN IF(pct &gt;= 1, "Acima da meta",
       IF(pct &gt;= 0.8, "Perto da meta", "Abaixo da meta"))

Cor Sinal =
SWITCH([Sinal Meta], "Acima da meta", "#1B7F4D",
       "Perto da meta", "#C9A227", "#B3261E")</pre>
<p>Camadas separadas (número, rótulo, cor) permitem trocar a cor institucional sem tocar a lógica. A meta, constante aqui, em produção mora em tabela por período e região, somada sob os filtros vivos.</p>
<h2>Interatividade: slicers, drill, tooltips e bookmarks</h2>
<p>Interatividade é conversa, não decoração. <strong>Slicers</strong> de período, região e categoria devem ser visíveis — filtro escondido gera "o número está errado". <strong>Drill-down</strong> expande ano, mês, dia. <strong>Páginas de tooltip</strong> mostram detalhe do ponto sem trocar de tela. <strong>Bookmarks</strong> guardam visões ("resumo executivo" versus "detalhe operacional"). <strong>Drillthrough</strong> salta do agregado ao registro, propagando filtros. Cada camada responde à pergunta seguinte do gestor.</p>
<h2>Publicação, gateway e governança de verdade</h2>
<p>Publicar é transformar arquivo em <strong>produto com dono</strong>: workspace da equipe (não pessoal, que morre com o autor), workspaces por área, papéis viewer/contributor, refresh agendado e <strong>gateway</strong> para fontes locais. Acima de tudo, um <strong>dataset compartilhado e certificado</strong> — "mesma base, mesma verdade". Dez receitas divergentes são piores que nenhum dashboard.</p>
<pre>// Regra de RLS (Row-Level Security) em DAX — tabela restrita por gerente
[Gerente Pode Ver] =
VAR usuario = USERPRINCIPALNAME()
RETURN
    SELECTCOLUMNS(
        FILTER(dim_loja, dim_loja[gerente_email] = usuario),
        "id_loja", dim_loja[id_loja])</pre>
<p>A RLS filtra lojas pelo e-mail logado (<code>USERPRINCIPALNAME()</code>): cada gerente vê só as suas lojas, no mesmo dataset certificado. Segurança em BI é o dado certo para a pessoa certa, com trilha de acesso.</p>
<div class="tip">💡 Portfólio que abre entrevistas: baixe dados públicos de dadosabertos.gov.br, monte "Vendas por região no Brasil" com KPIs na pirâmide, slicers, drill ano-mês e uma página de detalhe em tooltip. Publique capturas no LinkedIn — dashboard claro viraliza entre recrutadores.</div>
<div class="tip">⚠ Nunca compartilhe relatório BI com acesso total ao dataset subjacente "para facilitar". Viewer vê o relatório; contributor edita o modelo. Misturar os papéis entrega a base inteira a quem só precisava de um gráfico — e gripou vazamento sem hacker.</div>
<pre>// DAX de suporte: variacao versus periodo anterior (cards de tendencia)
Variacao vs Ano Anterior =
DIVIDE([Receita] - [Receita Ano Anterior], [Receita Ano Anterior], 0)</pre>
<h2>Carreira em BI: onde o salário senta</h2>
<p>Analista BI no Brasil: R$ 3–8 mil (júnior/pleno); sênior/arquiteto: R$ 8–18 mil, com demanda em todas as áreas. O combo que mais valoriza é <strong>SQL + DAX + Python</strong> — SQL audita, DAX define, Python prevê e automatiza. Quem só arrasta gráfico compete com estagiário de tutorial; quem modela em estrela entra na faixa disputada.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Com dados públicos, monte uma página em pirâmide invertida: três cards KPI no topo, uma tendência anual no meio e um ranking por região na base; títulos afirmando conclusões.</li>
<li>Crie as medidas de meta, % atingido e sinalização condicional (número, texto, cor) e aplique a cor via formatação condicional — sem pintar nada à mão.</li>
<li>Publique num workspace de teste com refresh agendado, papéis viewer/contributor diferenciados e uma regra de RLS por UF; documente quem pode ver o quê.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Uma tela responde uma pergunta; pirâmide invertida coloca KPI no topo e detalhe na base, com 5–7 visuais no máximo.</li>
<li>Card responde "quanto", linha "como evolui", barras "quem compara", mapa "onde", matriz "detalhe sob demanda".</li>
<li>Medidas de meta e sinalização separam número, rótulo e cor em camadas reutilizáveis.</li>
<li>Slicers visíveis, drill, tooltips, bookmarks e drillthrough conduzem a conversa até a decisão.</li>
<li>Workspace de equipe, gateway, refresh agendado e dataset certificado garantem uma única verdade oficial.</li>
<li>RLS por usuário entrega o mesmo relatório com recortes seguros por gerente, loja ou região.</li>
</ul>`,
'cvx-1': `<p><strong>Nesta aula, você vai aprender visão computacional clássica com OpenCV: imagem como matriz de números, conversões e cortes, filtros e limiarização, detecção por cor, contornos, Hough e Haar, até processar vídeo frame a frame.</strong></p>
<h2>Imagem é matriz: o computador não "vê", ele conta</h2>
<p>Para o computador, uma foto colorida é um <strong>array H × W × 3</strong>: altura, largura e três canais (no OpenCV, a leitura padrão é BGR — detalhe que já derrubou muita cor). Cada pixel vale 0–255 por canal. Visão clássica é <strong>álgebra sobre matrizes</strong> para realçar bordas, formas e regiões. Analogia da <strong>planilha de fotografia</strong>: cada célula guarda uma intensidade; resize e crop são rearranjos; um filtro é fórmula que combina vizinhas. Quem domina numpy domina metade do OpenCV.</p>
<pre>import cv2
import numpy as np

img = cv2.imread("foto.jpg")            # array H x W x 3 (BGR)
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
print(gray.shape)                       # (altura, largura)

menor = cv2.resize(img, (800, 600))
recorte = img[100:300, 50:250]          # [y1:y2, x1:x2] na imagem original
invertida = cv2.flip(img, 1)            # espelho horizontal</pre>
<p>Fatiamento em numpy é <code>[y, x]</code> (linha, coluna) — inverter os eixos é o bug silencioso nº 1: o código roda, mas recorta a região errada. Tons de cinza têm duas dimensões só: economizar canais reduz o custo de todo o pipeline.</p>
<h2>Filtros e pré-processamento: limpar antes de interpretar</h2>
<p>Sensores geram ruído, sombras e contraste pobre. O pré-processamento é <strong>lavar os ingredientes</strong> antes da receita: blur gaussiano contra ruído, equalização de histograma para contraste, threshold para separar figura e fundo e morfologia para costurar ou apagar regiões. O Canny então resume a imagem ao esqueleto — onde a intensidade muda abruptamente — e formas viram geometria mensurável.</p>
<pre>blur = cv2.GaussianBlur(gray, (5, 5), 0)
bordas = cv2.Canny(blur, 50, 150)
_, binaria = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)
kernel = np.ones((5, 5), np.uint8)
fechada = cv2.morphologyEx(binaria, cv2.MORPH_CLOSE, kernel)
equalizada = cv2.equalizeHist(gray)  # estica o contraste</pre>
<p>Cada parâmetro tem significado físico: o kernel (5×5) define a vizinhança mistura; 50/150 do Canny separam borda fraca de forte (com histerese); o 127 do threshold é palpite que, em produção, vira Otsu adaptativo conforme a iluminação. Mudar número sem entender o efeito funciona na demo e quebra na câmera real.</p>
<h2>Detecção clássica: cor, contornos, template e Hough</h2>
<p>Antes das redes neurais, cinco técnicas clássicas já detectavam muito bem. <strong>Cor em HSV</strong> com <code>inRange</code> (mais robusto à luz que RGB). <strong>Contornos</strong> com <code>findContours</code> viram polígonos mensuráveis. <strong>Template matching</strong> desliza um padrão procurando o melhor encaixe. <strong>Hough</strong> encontra linhas e círculos perfeitos — placas, moedas, rodas. <strong>Haar cascade</strong> detecta rostos rápido: ótimo ponto de partida, datado para produção.</p>
<pre>hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
mascara_verde = cv2.inRange(hsv, np.array([35, 40, 40]),
                            np.array([85, 255, 255]))
contornos, _ = cv2.findContours(mascara_verde,
                                cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
for c in contornos:
    if cv2.contourArea(c) &gt; 500:
        x, y, w, h = cv2.boundingRect(c)
        cv2.rectangle(img, (x, y), (x + w, y + h), (0, 255, 0), 2)</pre>
<p>O filtro por área mínima é a lição escondida: sem ele, cada ruído vira "detecção". Pipelines clássicos vivem de <strong>limiares de sanidade</strong> — área, aspecto, solidez — que descartam o fisicamente impossível antes da decisão.</p>
<h2>Vídeo é uma pilha de frames: o loop que processa o mundo</h2>
<p>Vídeo é <strong>sequência de imagens</strong> lidas uma a uma: o mesmo pipeline de foto roda dentro de um <code>while True</code>, e o FPS vira o orçamento do algoritmo — a 30 FPS, cada frame tem ~33 ms para existir. Webcam, arquivo ou stream IP mudam só a fonte; o loop é idêntico.</p>
<pre>cap = cv2.VideoCapture(0)   # 0 = webcam; caminho de arquivo tambem vale
while True:
    ok, frame = cap.read()
    if not ok:
        break
    cinza = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    bordas = cv2.Canny(cinza, 50, 150)
    cv2.imshow("bordas", bordas)
    if cv2.waitKey(1) &amp; 0xFF == ord("q"):
        break
cap.release(); cv2.destroyAllWindows()</pre>
<p>O <code>waitKey(1)</code> exibe a janela e processa eventos; sem ele, congela. A máscara <code>&amp; 0xFF</code> é compatibilidade entre sistemas. Meça o FPS real: pipeline de 4 FPS numa câmera de 30 não "detecta menos" — ele <strong>perde o evento</strong> entre frames.</p>
<div class="tip">💡 Projeto clássico de portfólio em um fim de semana: detector de rosto com Haar cascade sobre a webcam, evoluindo para contagem de pessoas com caixas delimitadoras. Demo ao vivo com webcam impressiona mais que qualquer slide.</div>
<div class="tip">⚠ Nunca confie em cor com limiar fixo sob luz que muda. Troque a fonte de luz da sala e seu "verde" some. Em produção, trabalhe em HSV com faixas validadas na cena real ou migre para modelo aprendido — o custo da iluminação errada é detecção zero.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Carregue uma foto, converta para cinza, aplique blur, Canny e threshold e salve cada etapa; anote o efeito físico de variar um parâmetro por vez.</li>
<li>Segmente um objeto por cor em HSV, extraia contornos com área mínima e desenhe caixas; teste sob duas iluminações diferentes e registre o que quebrou.</li>
<li>Monte o loop de webcam com contador de rostos (Haar) medindo o FPS real; compare o custo de rodar o pipeline em cinza versus em colorido.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Imagem colorida é array H × W × 3 em BGR; fatiamento é [y, x] — inverter eixos é o bug silencioso nº 1.</li>
<li>Pré-processamento (blur, equalização, threshold, morfologia) limpa a cena antes de interpretar.</li>
<li>Canny resume a imagem a bordas; contornos transformam regiões em geometria mensurável.</li>
<li>Detecção clássica: cor em HSV, contornos, template matching, Hough e Haar cascade.</li>
<li>Vídeo é sequência de frames; FPS real do loop define o orçamento de tempo por frame.</li>
<li>Limiares de sanidade (área mínima, aspecto) eliminam falsas detecções antes da decisão.</li>
</ul>`,
'cvx-2': `<p><strong>Nesta aula, você vai aprender visão computacional com deep learning: por que CNNs aprendem hierarquias de features, como detectar objetos em tempo real com YOLO, as quatro tarefas da visão, transfer learning com poucos dados e como avaliar modelos com honestidade.</strong></p>
<h2>Por que CNNs dominam: elas aprendem as regras</h2>
<p>Na visão clássica, você descreve a regra ("forma de U sobre rodas é carro"). Na <strong>CNN</strong>, filtros aprendem dos dados: camadas iniciais detectam bordas e cantos, as seguintes combinam textura e partes, as últimas reconhecem o objeto — <strong>hierarquia de abstração</strong>. O pooling comprime guardando o sinal essencial.</p>
<p>Analogia do <strong>aprendiz de cozinha</strong>: no clássico, você entrega a receita de cada prato; na CNN, mostra milhares de pratos prontos e o aprendiz descobre o que os distingue. Resultado: robustez a luz, ângulo e oclusão — onde regras à mão desabam. O preço é dado rotulado e validação rigorosa: a rede aprende também os vícios dos dados.</p>
<pre>import torch.nn as nn

class CNN(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(64, 128, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2))
        self.head = nn.Linear(128 * 8 * 8, num_classes)

    def forward(self, x):
        x = self.features(x).flatten(1)
        return self.head(x)</pre>
<p>Convolução + ReLU extrai padrões, MaxPooling comprime, o <code>flatten</code> entrega à cabeça — modularidade que o transfer learning explora.</p>
<h2>YOLO: detecção em tempo real com um olhar só</h2>
<p>Detectar é responder três perguntas: <strong>o que</strong> é, <strong>onde</strong> está (caixa) e <strong>com que confiança</strong>. O YOLO faz isso em uma passada — "you only look once". YOLOv8/v11 rodam de 30 a 100+ FPS em GPU; o nano roda até em CPU.</p>
<pre>from ultralytics import YOLO
import cv2

model = YOLO("yolov8n.pt")  # nano: pre-treinado no COCO
cap = cv2.VideoCapture("rua.mp4")
while True:
    ok, frame = cap.read()
    if not ok:
        break
    r = model(frame, conf=0.45, verbose=False)[0]
    for box in r.boxes:
        x1, y1, x2, y2 = [int(v) for v in box.xyxy[0].tolist()]
        classe = model.names[int(box.cls[0])]
        conf = float(box.conf[0])
        cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
        cv2.putText(frame, classe + " " + format(conf, ".2f"),
                    (x1, y1 - 8), cv2.FONT_HERSHEY_SIMPLEX, 0.6,
                    (0, 255, 0), 2)
    cv2.imshow("deteccao", frame)
    if cv2.waitKey(1) &amp; 0xFF == ord("q"):
        break
cap.release(); cv2.destroyAllWindows()
results = model.track(source="video.mp4", persist=True, verbose=False)</pre>
<p>O <strong>limiar de confiança</strong> (<code>conf=0.45</code>) equilibra falso positivo contra omissão — ajuste-o pela consequência do erro. <code>xyxy</code>, <code>cls</code> e <code>conf</code> devolvem geometria, classe e certeza. E o <code>track</code> mantém identidade entre frames: contar pessoas, não só apontar caixas.</p>
<h2>As quatro tarefas da visão (não confunda)</h2>
<p>Toda aplicação se encaixa em quatro perguntas. <strong>Classificação</strong>: um rótulo por imagem (ResNet, EfficientNet). <strong>Detecção</strong>: caixas com classe (YOLO, Faster R-CNN). <strong>Segmentação</strong>: pixel a pixel — tumor, satélite, peça (Mask R-CNN, SAM, U-Net). <strong>Keypoints</strong>: esqueleto e postura (MediaPipe, MoveNet).</p>
<h2>Transfer learning: dataset pequeno, modelo grande</h2>
<p>Ninguém deveria treinar uma CNN do zero para detectar defeitos na sua linha de produção. O <strong>transfer learning</strong> reaproveita um modelo pré-treinado no ImageNet (1,4 milhão de imagens): congela-se a base que já sabe ver bordas e texturas e treina-se apenas uma cabeça nova para as suas classes. Com <strong>100 a 1.000 imagens por classe</strong> já se obtém resultado útil, contra cem mil do zero. A <strong>augmentation</strong> — rotações, crops, brilho, ruído — multiplica artificialmente o dataset e ensina invariância às variações que a câmera real vai produzir.</p>
<pre>from ultralytics import YOLO

model = YOLO("yolov8n.pt")  # comeca de pesos genericos COCO
model.train(data="dataset.yaml", epochs=50, imgsz=640,
            batch=16, augment=True, mosaic=True, patience=10)
metricas = model.val(data="dataset.yaml", split="val")
print("mAP deteccao:", metricas.box.map)
print("precision:", metricas.box.mp)
print("recall:", metricas.box.mr)
model.export(format="onnx", imgsz=640)  # deploy leve depois</pre>
<h2>Métricas honestas e projetos de portfólio</h2>
<p>A métrica que importa não é "accuracy": é <strong>precision, recall e mAP</strong>. Em base com 99% de gatos, dizer sempre "gato" acerta 99% e não serve para nada. Teste em dados reais diversos — câmera pior, luz contrária, objeto menor: viés de dataset vira erro de campo.</p>
<p>Portfólio rápido: contador de pessoas na webcam; defeitos em dataset público MVTec; placas com detecção + OCR; U-Net em pele/retina públicos; gestos com MediaPipe Hands. Cinco demos valem mais que dez certificados.</p>
<div class="tip">💡 Stack de estudo sem custo: Python + OpenCV + ultralytics no Google Colab (GPU grátis). Roadmap: curso CS231n da Stanford (gratuito) e prática em competições de visão no Kaggle, onde dados e leaderboard são reais.</div>
<div class="tip">⚠ Nunca avalie detector só por "accuracy" ou pela foto bonita da demonstração. Reporte precision e recall por classe no conjunto de validação e teste sob luz e câmera piores que as do treino — é lá que o modelo quebra em produção.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Rode o YOLO nano sobre um vídeo de rua: desenhe caixas com classe e confiança, varie o limiar <code>conf</code> e anote como falsos positivos e omissões mudam.</li>
<li>Treine com transfer learning em duas classes suas (100–300 imagens por classe, com augmentation) e compare mAP contra o modelo pronto do COCO.</li>
<li>Exporte o melhor modelo para ONNX, meça o FPS em CPU e escreva um parágrafo sobre onde ele roda e onde quebra.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>CNNs aprendem hierarquia de features (borda, textura, objeto); visão clássica descreve regras à mão.</li>
<li>YOLO detecta classe, caixa e confiança em uma passada só, com tracking por vídeo em tempo real.</li>
<li>Quatro tarefas: classificar, detectar, segmentar pixel a pixel e estimar keypoints — escolha antes de rotular.</li>
<li>Transfer learning + augmentation: 100–1.000 imagens por classe bastam a partir de pesos pré-treinados.</li>
<li>Avalie com precision, recall e mAP por classe, nunca com accuracy crua em base desbalanceada.</li>
<li>ONNX/TensorRT levam o modelo para edge: celular, Raspberry Pi e câmera industrial.</li>
</ul>`,
'nlx-1': `<p><strong>Nesta aula, você vai aprender o pipeline clássico de NLP: tokenização e normalização, vetorização com TF-IDF e embeddings, as tarefas fundamentais e um classificador de sentimento completo com sklearn, avaliado sem autoengano.</strong></p>
<h2>O que é NLP e por que o pipeline importa</h2>
<p>Processamento de Linguagem Natural faz o computador <strong>entender, interpretar e gerar</strong> texto: tradução, chatbots, busca, sentimento, resumo e extração de documentos. Analogia da <strong>esteira de fábrica</strong>: texto entra bruto e sai decisão, passando pelas mesmas estações — tokenização, normalização, vetorização, modelo. Quem pula estação paga em bug invisível: modelo treinado de um jeito e servido de outro é a causa nº 1 do "funcionava no notebook".</p>
<h2>Tokenização e normalização: o texto antes dos números</h2>
<p><strong>Tokenização</strong> quebra a frase em unidades. A <strong>normalização</strong> decide o que some: minúsculas, stopwords ("o", "a", "de"), acentos, <em>stemming</em> (raiz: "correndo" vira "corr") ou <em>lematização</em> (dicionário: "melhor" vira "bom"). Remover acento ajuda busca e destrói sentimento ("não é" versus "não e"). Regra de ouro: <strong>normalização de treino é a de inferência, idêntica, no mesmo código</strong>.</p>
<pre>import spacy
nlp = spacy.load("pt_core_news_sm")  # modelo de portugues
doc = nlp("Os clientes NÃO gostaram do NOVO atendimento!")

tokens = [t.text.lower() for t in doc]
stop = nlp.Defaults.stop_words
limpos = [t.lemma_.lower() for t in doc
          if not t.is_stop and not t.is_punct]

from nltk.stem import RSLinguaStemmer  # stemming pt-BR
stemmer = RSLinguaStemmer()
raizes = [stemmer.stem(t) for t in limpos]
print(tokens)
print(limpos)   # lemas, sem stopwords
print(raizes)   # raizes: gost, atend... (aproximacao)</pre>
<p>O spaCy entrega <strong>lema</strong> com gramática; o stemmer do NLTK corta sufixo por regra, rápido e grosseiro. Em classificação, o TF-IDF com n-gramas costuma dispensar ambos. O erro clássico é limpar o treino com um e servir com outro.</p>
<h2>Vetorização: texto vira número (três gerações)</h2>
<p>Modelos leem vetores. <strong>Bag of Words</strong> conta ocorrências — matriz esparsa, cega à ordem. <strong>TF-IDF</strong> pondera pela raridade: "o" pesa pouco, "derrapagem" pesa muito. <strong>Embeddings</strong> (word2vec, GloVe, transformers) são vetores densos em que proximidade é significado: <em>rei − homem + mulher ≈ rainha</em>.</p>
<pre>from sklearn.feature_extraction.text import TfidfVectorizer

corpus = [
    "atendimento excelente, recomendo demais",
    "atendimento pessimo, nunca volto",
    "produto bom e entrega rapida",
    "entrega atrasou tres dias, pessimo",
]
vet = TfidfVectorizer(ngram_range=(1, 2), min_df=1)
X = vet.fit_transform(corpus)
print(vet.get_feature_names_out())
print("formato:", X.shape)  # documentos x termos (esparsa)
print(X.toarray().round(2))</pre>
<p>O <code>ngram_range=(1, 2)</code> inclui bigramas ("atendimento pessimo"), capturando negação que palavra sozinha perde. O <code>min_df</code> poda termos raros. O TF-IDF é simples, rápido e forte em spam e sentimento.</p>
<h2>As tarefas clássicas e seus modelos</h2>
<p><strong>Classificação</strong> (spam, sentimento, tópicos): Naive Bayes, SVM, logística — depois transformers. <strong>NER</strong> (quem, onde, quando): spaCy e modelos de sequência. <strong>Parsing</strong>: estrutura gramatical. <strong>Similaridade</strong>: busca e dedup por cosseno. <strong>Resumo</strong>: extrativo (seleciona) versus abstrativo (gera).</p>
<h2>Sentimento na prática: do TextBlob ao pipeline completo</h2>
<p>Sentimento mede polaridade de −1 a +1. TextBlob serve para protótipo; produção usa classificador nos seus rótulos, com pipeline sklearn encapsulando vetorização e modelo para treino e serviço nunca divergirem.</p>
<pre>from textblob import TextBlob
blob = TextBlob("O atendimento foi pessimo!")
print(round(blob.sentiment.polarity, 2))  # negativo, perto de -1

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

Xtr, Xte, ytr, yte = train_test_split(
    textos, rotulos, test_size=0.2, random_state=42,
    stratify=rotulos)
pipe = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2), min_df=2)),
    ("clf", LogisticRegression(max_iter=1000))])
pipe.fit(Xtr, ytr)
print(classification_report(yte, pipe.predict(Xte),
                            target_names=["neg", "pos"]))</pre>
<p>O <code>stratify</code> preserva proporções; o <code>Pipeline</code> garante a mesma vetorização nos dois lados; o relatório mostra F1 <strong>por classe</strong> — é ali que se descobre se o modelo só acerta a majoritária. Datasets: IMDb (inglês) e tweets em português públicos.</p>
<h2>Avaliação honesta: onde o modelo erra importa</h2>
<p><strong>Accuracy</strong> só funciona com classes balanceadas: 99% positivas e "sempre positivo" acerta 99% sem aprender nada. Use F1 por classe e <strong>matriz de confusão</strong> — negação, ironia e classe rara são os suspeitos de sempre. E o teste <strong>nunca</strong> pode vazar para o treino.</p>
<div class="tip">💡 Duo clássico para aprender: NLTK (algoritmos didáticos) + spaCy (produção rápida em português). Projeto de uma tarde: classificador de notícias com dataset público do Kaggle — portfólio imediato.</div>
<div class="tip">⚠ O bug mais caro do NLP clássico é treinar com uma normalização e servir com outra. Congele tokenização, stopwords e vetorizador dentro do mesmo objeto serializável do pipeline — se o serviço não usa o exato mesmo código, ele não é o modelo que foi avaliado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Tokenize frases em português com spaCy: compare token, lema e raiz do stemmer e decida, com justificativa, qual usar em classificação.</li>
<li>Monte o pipeline TF-IDF + regressão logística para sentimento com 200 frases rotuladas suas; reporte F1 por classe e leia a matriz de confusão.</li>
<li>Introduza propositalmente uma divergência de normalização entre treino e teste e quantifique a queda de F1 — depois elimine o erro com o Pipeline.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pipeline clássico: tokenizar, normalizar, vetorizar, modelar — sempre com o mesmo código em treino e serviço.</li>
<li>Stemming corta por regra; lematização devolve a forma de dicionário com gramática.</li>
<li>Bag of Words conta; TF-IDF pondera pela raridade; embeddings colocam significado em vetores densos.</li>
<li>Tarefas: classificação, NER, parsing, similaridade e resumo, cada uma com modelo próprio.</li>
<li>Sentimento sério é pipeline TF-IDF + classificador, não biblioteca pronta de protótipo.</li>
<li>Sem accuracy crua: precision, recall, F1 por classe, matriz de confusão e teste intocado.</li>
</ul>`,
'nlx-2': `<p><strong>Nesta aula, você vai aprender a revolução dos transformers: atenção como mecanismo de contexto, modelos pré-treinados do Hugging Face, fine-tuning no seu domínio, LLMs com prompts e RAG — e os limites éticos de usar linguagem de máquina em produção.</strong></p>
<h2>Attention is all you need: a palavra olha para todas</h2>
<p>Em 2017, <em>"Attention is All You Need"</em> trocou redes que liam palavra por palavra por um mecanismo em que <strong>cada token observa todos os outros</strong> e escolhe a quem prestar atenção. É isso que desambigua: "banco do rio" versus "banco sacar" recebem contextos opostos. (analogia do escritório aberto: cada um enxerga o quadro inteiro).</p>
<p>Duas consequências: o treino <strong>paraleliza</strong> em GPU e escala a bilhões de parâmetros; e o pré-treinamento massivo gera representações reutilizáveis — BERT, GPT e Llama são primos da mesma arquitetura.</p>
<h2>Hugging Face: a biblioteca de modelos que dispensa treinar do zero</h2>
<p>O Hugging Face é o "GitHub dos modelos": pesos abertos mais a biblioteca <code>transformers</code>, onde a abstração <code>pipeline</code> resolve uma tarefa em uma linha — tokenização, modelo e pós-processamento inclusos.</p>
<pre>from transformers import pipeline

sentimento = pipeline(
    "sentiment-analysis",
    model="nlptown/bert-base-multilingual-uncased-sentiment")
print(sentimento("Atendimento excelente, recomendo!"))
print(sentimento("O produto chegou quebrado e atrasado."))

gerador = pipeline("text-generation",
                   model="gpt2")
resumo = pipeline("summarization")
qa = pipeline("question-answering")
tradutor = pipeline("translation_en_to_pt")</pre>
<h2>Fine-tuning: adaptar o gigante ao seu domínio</h2>
<p>Fine-tuning ajusta o pré-treinado com <strong>seus rótulos</strong>: centenas a poucos milhares de exemplos especializam tickets, e-mails e moderação. Congela-se a base, adiciona-se cabeça de classificação e treina-se em GPU por horas — 2 mil tickets em 8 categorias rendem F1 acima de 0,9.</p>
<pre>from transformers import (AutoTokenizer, AutoModelForSequenceClassification,
                          Trainer, TrainingArguments)
from datasets import load_dataset

model_name = "neuralmind/bert-base-portuguese-cased"
tokenizer = AutoTokenizer.from_pretrained(model_name)
ds = load_dataset("text", data_files="tickets.csv")
ds = ds.map(lambda x: tokenizer(x["texto"], truncation=True))
ds = ds.train_test_split(test_size=0.2, seed=42)

model = AutoModelForSequenceClassification.from_pretrained(
    model_name, num_labels=8)
args = TrainingArguments(output_dir="saida",
                         num_train_epochs=3, per_device_train_batch_size=16,
                         evaluation_strategy="epoch", save_strategy="no")
trainer = Trainer(model=model, args=args,
                  train_dataset=ds["train"], eval_dataset=ds["test"])
trainer.train()
print(trainer.evaluate())</pre>
<p>Três cuidados: <strong>truncagem</strong> (<code>truncation=True</code>) ao tamanho do modelo, split estratificado com seed reproduzível e avaliação por época — em domínio específico, duas ou três épocas bastam; a décima só decora o treino.</p>
<h2>LLMs em produção: prompts, RAG e ajuste econômico</h2>
<p>Com LLMs, três técnicas dominam. <strong>Prompting</strong>: exemplos few-shot e cadeia de raciocínio orientam sem tocar nos pesos. <strong>RAG</strong>: a pergunta busca trechos reais na base vetorial e o modelo responde sobre eles — conhecimento fresco sem retreinar. <strong>LoRA/QLoRA</strong>: adaptadores pequenos sobre o modelo congelado, cabendo em GPU modesta. Agentes somam ferramentas e loop, sempre com supervisão nos passos irreversíveis.</p>
<pre>from sentence_transformers import SentenceTransformer
import numpy as np

# Busca semantica minima (RAG): embedding, nao palavra-chave
modelo = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")
docs = ["Politica de reembolso: 7 dias uteis apos a entrega.",
        "Prazo de garantia estendida: 12 meses adicionais.",
        "Frete gratis acima de R$ 299 para todo o Brasil."]
emb = modelo.encode(docs, normalize_embeddings=True)
pergunta = modelo.encode(["em quanto tempo recebo meu dinheiro de volta?"],
                         normalize_embeddings=True)
scores = emb @ pergunta[0]
print("doc mais relevante:", docs[int(np.argmax(scores))])
print("similaridade:", round(float(scores.max()), 3))</pre>
<p>A busca semântica por cosseno encontra "reembolso" mesmo quando a pergunta diz "receber meu dinheiro de volta" — ponte impossível para TF-IDF puro. Em produção, embeddings + vector DB + LLM citando o trecho: o RAG enxuto.</p>
<h2>Aplicações que pagam (e a ética que acompanha)</h2>
<p>Onde o dinheiro está: busca semântica em bases corporativas; análise de reputação e mídia social em escala; extração de campos de NF, contratos e formulários; chatbots com conhecimento real da empresa via RAG; moderação automática de conteúdo; assistentes de revisão e legibilidade em textos jurídicos. O diferencial é <strong>avaliar</strong> (benchmarks, ELO, revisão humana).</p>
<p>Modelos refletem vieses do corpus (gênero, raça, região) e os amplificam sem medição. Dados pessoais esbarram na <strong>LGPD</strong>: decisão automatizada sobre pessoa exige revisão humana. Conteúdo gerado pede transparência de proveniência, sobretudo contra deepfakes.</p>
<div class="tip">💡 Roadmap enxuto e gratuito: curso oficial de NLP do Hugging Face (com certificado) + CS224n de Stanford + um projeto público por mês no Kaggle. NLP com LLMs é a especialização mais demandada de 2026 no Brasil.</div>
<div class="tip">⚠ Nunca jogue dados pessoais ou segredos da empresa em LLM de terceiro sem contrato de tratamento. Prompt vira log, log vira vazamento. Em produção, anonimize PII na entrada e registre quais dados saíram da sua fronteira.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Compare, nos mesmos 200 textos, a pipeline pronta do Hugging Face contra o TF-IDF da aula de NLP clássico; reporte F1 por classe dos dois.</li>
<li>Faça fine-tuning de um BERT em português em um dataset seu pequeno (500+ exemplos) e registre params, épocas e F1 de cada rodada.</li>
<li>Monte uma busca semântica mínima sobre 30 documentos seus com embeddings multilíngues e liste três perguntas em que palavra-chave falharia.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Atenção: cada token olha para todos e escolhe o contexto — resolve ambiguidade como "banco".</li>
<li>Transformers paralelizam o treino e escalam: BERT, GPT e Llama são a mesma família.</li>
<li>Hugging Face <code>pipeline</code> dá linha de base em uma linha; fine-tuning vence com seus rótulos.</li>
<li>LLMs em produção combinam prompting, RAG para conhecimento fresco e LoRA para ajuste barato.</li>
<li>Embeddings permitem busca semântica: significado, não casamento de palavras.</li>
<li>Viés, privacidade e LGPD são requisitos de engenharia, não burocracia posterior.</li>
</ul>`,
'mpl-1': `<p><strong>Nesta aula, você vai aprender MLOps desde o problema: por que modelos morrem em produção, o ciclo de vida completo do dado ao modelo versionado, feature stores sem training-serving skew e os quatro tipos de teste que protegem ML de verdade.</strong></p>
<h2>O problema: "funcionava na minha máquina"</h2>
<p>Modelos não morrem de matemática errada; morrem de <strong>processo</strong>: dados que mudam sem ninguém notar (drift), código sem versão, ausência de teste e deploy manual feito na sexta à noite. MLOps é DevOps aplicado ao ciclo de vida do ML — tratar modelo como software que envelhece. (analogia da cozinha: receita=código, ingrediente=dado, ficha=experimento).</p>
<h2>O ciclo de vida: da métrica de negócio ao loop de retreino</h2>
<p>Tudo começa na <strong>definição</strong>: traduzir negócio em métrica ML mensurável — "reduzir churn" vira "recall acima de 0,8 nos clientes que cancelam". Depois: <strong>dados</strong> coletados e versionados, <strong>experimentos</strong> registrados com parâmetros e métricas, <strong>empacotamento</strong> de modelo + dependências + versão, <strong>deploy</strong> em API, batch ou edge, <strong>monitoramento</strong> contínuo e <strong>retreino</strong> que fecha o loop.</p>
<pre>1. DEFINICAO: metrica de negocio para metrica ML
   ("reduzir churn" vira recall &gt; 0.8 em quem cancela)
2. DADOS: coleta, versionamento (DVC), qualidade
3. EXPERIMENTO: treinar, comparar, registrar
   (MLflow/W&amp;B: cada run com params + metrica)
4. EMPACOTAR: modelo + dependencias + versao
5. DEPLOY: API, batch ou edge
6. MONITORAR: drift, latencia, performance
7. RETREINAR: dado novo gera modelo novo (loop)</pre>
<h2>Versionar tudo: código, dado, modelo e ambiente</h2>
<p>Reprodutibilidade não é luxo: é a diferença entre "o modelo caiu 4 pontos" e conseguir <strong>reproduzir o culpado</strong>. Versiona-se o código no git, os dados com <strong>DVC</strong> ou snapshots de lake, os modelos no <strong>MLflow Model Registry</strong> (com estágios staging e produção) e o ambiente com <code>requirements.txt</code> congelado ou Docker.</p>
<pre>import mlflow
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import f1_score

mlflow.set_experiment("churn")
with mlflow.start_run(run_name="rf-v3"):
    mlflow.log_param("n_estimators", 300)
    mlflow.log_param("max_depth", 8)
    mlflow.autolog()
    modelo = RandomForestClassifier(n_estimators=300, max_depth=8,
                                    random_state=42)
    modelo.fit(X_train, y_train)
    f1 = f1_score(y_val, modelo.predict(X_val))
    mlflow.log_metric("f1", f1)
    mlflow.sklearn.log_model(modelo, "modelo",
                             registered_model_name="churn-model")
    print("F1 validacao:", round(f1, 4))</pre>
<p>O <code>start_run</code> cria um registro imutável da experiência: parâmetros, métricas e artefato juntos. O <code>registered_model_name</code> promove o modelo ao registry, de onde o deploy consome <strong>versão nomeada</strong>, nunca "o arquivo que estava na pasta".</p>
<h2>Features: o trabalho invisível que quebra em silêncio</h2>
<p>A <em>feature store</em> centraliza o cálculo e o reuso de variáveis: "gasto médio em 30 dias" definida uma vez serve ao churn e ao upsell, testada uma vez. O vilão aqui é o <strong>training-serving skew</strong>: treinar com uma versão da feature e servir com outra — por exemplo, média calculada offline incluindo o futuro, impossível em tempo real. A defesa é <strong>um único pipeline</strong> (Feast, Tecton ou Airflow próprio), igual em treino e inferência.</p>
<pre># Mesma funcao nos dois lados: treino e servico
def media_gasto_30d(historico, agora):
    janela = historico[historico["data"] &lt; agora]
    ultimos = janela[janela["data"] &gt;= agora - pd.Timedelta(days=30)]
    return ultimos["valor"].mean()

# linha de treino: agora = data do evento (sem futuro!)
# linha de servico: agora = instante do request
# Um vazamento aqui infla validacao e derruba producao.</pre>
<p>O comentário final é a aula em uma frase: qualquer feature que espiaria o futuro no treino produz validação otimista e produção decepcionante. Proibir o futuro por construção — corte temporal explícito por linha — é a vacina.</p>
<h2>Os quatro testes de um sistema de ML</h2>
<p>Software clássico testa funções; ML testa também <strong>dados e comportamento</strong>. <strong>Unit</strong>: preprocessing com entradas e saídas esperadas. <strong>Data</strong>: schema, faixas, nulos e distribuição (Great Expectations). <strong>Model</strong>: métrica mínima em holdout mais checagens de fairness por grupo. <strong>System</strong>: a API responde no contrato, latência sob teto, erro tratado.</p>
<pre>def test_schema_e_faixas(df_churn):
    assert "gasto_30d" in df_churn.columns
    assert df_churn["gasto_30d"].isna().mean() &lt; 0.01
    assert df_churn["gasto_30d"].between(0, 100000).all()

def test_modelo_minimo(modelo, X_val, y_val):
    f1 = f1_score(y_val, modelo.predict(X_val))
    assert f1 &gt;= 0.75, f"F1 caiu para {f1:.3f}"

def test_contrato_api(cliente):
    r = cliente.post("/predict", json={"gasto_30d": 250.0})
    assert r.status_code == 200
    assert "prob_churn" in r.json()</pre>
<p>Os testes cobrem dado, comportamento e contrato; o piso de F1 transforma degradação em <strong>falha que bloqueia promoção</strong>.</p>
<div class="tip">💡 Comece por uma ferramenta só: MLflow cobre tracking + registry e ensina a mentalidade inteira do MLOps. Registre três experimentos reais com métricas diferentes e compare — o resto é extensão natural.</div>
<div class="tip">⚠ Nunca promova modelo "na mão" colando pickle novo no servidor. Sem versão, sem registro e sem teste de piso, você não tem rollback nem explicação quando o indicador despenca às três da manhã.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Registre três experimentos no MLflow (varie parâmetros) e compare runs por F1; promova o vencedor ao registry como staging.</li>
<li>Extraia uma feature em função única usada em treino e "serviço" simulado, impondo corte temporal sem futuro; prove com um teste.</li>
<li>Escreva os quatro testes (unit, data, model, system) de um classificador simples e faça um deles falhar de propósito para ver o pipeline barrar.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>MLOps é processo: modelos morrem por drift, falta de versão, ausência de teste e deploy manual.</li>
<li>Ciclo completo: definição, dados, experimento, empacotamento, deploy, monitoramento e retreino.</li>
<li>Versionar código (git), dado (DVC/snapshot), modelo (registry) e ambiente (lockfiles/Docker).</li>
<li>Feature store reutiliza e centraliza; o mesmo código em treino e inferência elimina o skew.</li>
<li>Vazamento temporal infla validação: feature só usa informação disponível no instante da predição.</li>
<li>Quatro testes obrigatórios: unitário, de dados, de modelo com piso de métrica e de sistema.</li>
</ul>`,
'mpl-2': `<p><strong>Nesta aula, você vai aprender a servir modelos em produção: APIs online, batch, edge e streaming, contêineres e rollout seguro, monitoramento de drift com PSI e KS, os dois tipos de drift e retreino automatizado com shadow deploy.</strong></p>
<h2>Formas de servir: latência e vida real decidem</h2>
<p>Servir modelo é escolher onde a predição acontece. <strong>API online</strong> (REST, FastAPI): resposta em milissegundos por requisição, para fraude e busca. <strong>Batch</strong>: pipeline noturno pontua a base inteira, para recomendação, score de crédito e mailing. <strong>Edge</strong>: modelo convertido para ONNX/TFLite/TensorRT roda no dispositivo, sem rede e com privacidade. <strong>Streaming</strong>: evento entra, feature computa, predição sai e a ação dispara em tempo real.</p>
<p>A analogia é o <strong>posto de saúde</strong>: triagem imediata na porta (online), exames em lote agendados (batch), agente comunitário com kit portátil (edge) e telemetria contínua (streaming). Nenhuma forma é "a melhor": fraude pune latência, crédito pune pressa, celular pune dependência de rede.</p>
<pre>from fastapi import FastAPI
import joblib, pandas as pd

app = FastAPI(title="churn-api")
modelo = joblib.load("modelo_churn_v3.joblib")

@app.get("/health")
def health():
    return {"status": "ok", "modelo": "churn-v3"}

@app.post("/predict")
def predict(payload: dict):
    # MESMO pipeline de features do treino (sem skew)
    linha = pd.DataFrame([payload])
    prob = float(modelo.predict_proba(linha)[0][1])
    return {"prob_churn": round(prob, 4),
            "alto_risco": prob &gt; 0.7}</pre>
<p>O endpoint expõe saúde e predição com o modelo carregado em memória — nada de reler disco por requisição. O limiar de ação (0,7) é decisão de negócio aplicada sobre a probabilidade, testável e ajustável sem retreinar.</p>
<h2>Contêiner, rollout gradual e o direito de voltar atrás</h2>
<p><strong>Docker</strong> empacota modelo, dependências e código em artefato reproduzível — "funciona na minha máquina" morre aqui. <strong>Kubernetes</strong> escala réplicas, faz rollout gradual e rollback em segundos. <strong>Serverless</strong> serve volume variável (cuidado com cold start). <strong>Nunca sirva 100% de uma vez</strong>: A/B test (5%) ou <em>shadow deploy</em> (paralelo, sem servir) primeiro.</p>
<pre>FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py modelo_churn_v3.joblib ./
EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]</pre>
<h2>Monitoramento: o modelo está vivo?</h2>
<p>Modelo em produção degrada por três vias. <strong>Dados de entrada</strong>: a distribuição das features mudou? (PSI e teste KS comparam a base de referência com a atual.) <strong>Performance</strong>: métricas em produção contra o holdout. <strong>Sistema</strong>: latência p99, taxa de erro e throughput via Prometheus e Grafana.</p>
<pre>import numpy as np

def psi(ref, atual, bins=10):
    cortes = np.quantile(ref, np.linspace(0, 1, bins + 1))
    cortes[0], cortes[-1] = -np.inf, np.inf
    pr = np.histogram(ref, cortes)[0] / len(ref)
    pa = np.histogram(atual, cortes)[0] / len(atual)
    pr, pa = np.clip(pr, 1e-4, None), np.clip(pa, 1e-4, None)
    return float(np.sum((pa - pr) * np.log(pa / pr)))

referencia = df_treino["gasto_30d"].dropna().values
hoje = requests_hoje["gasto_30d"].values
valor = psi(referencia, hoje)
print("PSI gasto_30d:", round(valor, 4))
# regra pratica: &lt; 0.1 estavel | 0.1-0.25 investigar | &gt; 0.25 drift</pre>
<p>O PSI resume a distância entre distribuições em faixas de ação padrão. Abaixo de 0,1, siga a vida; entre 0,1 e 0,25, investigue a causa; acima de 0,25, trate como drift confirmado e dispare o processo de retreino.</p>
<h2>Os dois vilões: data drift e concept drift</h2>
<p><strong>Data drift</strong>: P(X) muda — o público ou o comportamento muda ("a Black Friday altera o padrão de compra"). <strong>Concept drift</strong>: P(Y|X) muda — a própria relação quebra ("o que antes previa cancelamento já não prevê"). O modelo treinado em 2019 erra em 2026 pelos dois motivos somados. Resposta: alerta, diagnóstico, retreino e promoção via registry — <strong>nunca hot-swap</strong>.</p>
<h2>Retreino automatizado com humano no loop</h2>
<p>Gatilhos de retreino: redução automática por drift detectado, calendário (ex.: semanal) ou queda de métrica em produção. Em domínios críticos, promoção exige <strong>aprovação humana</strong>; candidato passa por shadow deploy antes de servir.</p>
<pre># Pseudocodigo do loop de retreino (orquestrado por Airflow/CI)
if psi_alto(feature_critica) or dias_desde_ultimo &gt;= 7:
    candidato = treinar(dados_novos_janela_90d)
    if f1(candidato) &gt; f1(champion) + 0.01:
        subir_shadow(candidato, dias=4)
        comparar_shadow_e_champion()
        if aprovado_por_humano():
            promover_no_registry(candidato, versao="v4")
            deploy_rollout_gradual(candidato, pct=[5, 25, 100])</pre>
<h2>Carreira MLOps</h2>
<p><strong>MLOps Engineer</strong> no Brasil: R$ 12–30 mil, com escassez real de profissionais. Perfil vencedor: dev que entende ML, ou cientista que entrega software. Stack que paga: Python, Docker, Kubernetes, MLflow, Airflow e cloud (AWS/Azure/Google ML).</p>
<div class="tip">💡 Shadow deploy é o superpoder barato do MLOps: o modelo novo já processa tráfego real, você só não usa a saída dele. Em quatro dias de shadow você compara erros reais sem arriscar uma decisão sequer.</div>
<div class="tip">⚠ Drift sem monitoramento vira predição errada com confiança total. Se você não mede PSI, latência e métrica em produção, seu modelo já está degradando — você só não sabe a data.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Sirva um classificador com FastAPI + Dockerfile, exponha <code>/health</code> e <code>/predict</code> e teste o contrato com pytest.</li>
<li>Calcule o PSI de duas features num dataset público comparando dois períodos; classifique o resultado na régua 0,1/0,25 e proponha a ação.</li>
<li>Simule shadow deploy: rode dois modelos sobre o mesmo tráfego de teste, compare discordâncias e escreva o critério de promoção que você usaria.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Online para latência, batch para volume, edge para privacidade/offline, streaming para tempo real.</li>
<li>Docker torna o artefato reproduzível; Kubernetes dá escala, rollout gradual e rollback.</li>
<li>Promoção nunca é 100% imediata: A/B test ou shadow deploy primeiro.</li>
<li>Monitorar três frentes: distribuição das features (PSI/KS), performance e latência/erros.</li>
<li>Data drift muda P(X); concept drift muda P(Y|X) — o retreino responde aos dois.</li>
<li>Retreino automatizado com comparação ao champion e aprovação humana no loop.</li>
</ul>`,
'mwa-1': `<p><strong>Nesta aula, você vai aprender os fundamentos da análise de malware em laboratório isolado: o ecossistema de ameaças, análise estática sem executar nada, ferramentas do analista, IOCs e — antes de tudo — a segurança do laboratório.</strong></p>
<h2>O ecossistema das ameaças: nomes que importam</h2>
<p>Malware causa dano, espiona ou extorque. <strong>Ransomware</strong> criptografa e pede resgate (WannaCry, LockBit). <strong>Trojan</strong> se disfarça de legítimo. <strong>Rootkit</strong> esconde a própria presença. <strong>Spyware/stalkerware</strong> monitora vítimas (nível Pegasus). <strong>Worm</strong> se replica em rede sem hospedeiro. <strong>Botnet</strong> vira exército zumbi (Mirai). <strong>Backdoor</strong> mantém acesso remoto secreto; <strong>adware</strong> força propaganda. <strong>Packers/criptores</strong> ofuscam tudo. Classificar a família é o primeiro passo: cada tipo pede contramedida diferente.</p>
<h2>Análise estática: entender sem executar</h2>
<p>A estática examina o arquivo <strong>sem detoná-lo</strong> — autópsia antes de ligar o paciente. Começa pelo <strong>hash</strong> (MD5/SHA-256) no VirusTotal e no OTX: conhecida? Quantos AVs detectam? Depois <strong>strings</strong> (URLs, caminhos, chaves), <strong>metadados</strong> PE (compilador, empacotador) e <strong>imports</strong>: <code>CryptGenRandom</code> + <code>VirtualAllocEx</code> + <code>WriteProcessMemory</code> juntos são red flag de criptografia em memória e injeção. <strong>Entropia</strong> alta de seção denuncia empacotamento (UPX, Themida).</p>
<pre># Laboratorio isolado: triagem estatica de amostra (sem executar)
sha256sum amostra.exe
file amostra.exe
strings -n 8 amostra.exe | grep -i -E "http|\\\\|\\.exe|powershell"
certutil -hashfile amostra.exe SHA256
python -c "import pefile; p = pefile.PE('amostra.exe'); print([s.Name.decode().strip(chr(0)) + ' entropia=' + format(s.get_entropy(), '.2f') for s in p.sections])"
capa amostra.exe</pre>
<p>Cada comando responde uma pergunta: o hash fixa a identidade; <code>file</code> confirma o formato (extensão mente); <code>strings</code> pesca texto útil; <code>pefile</code> lista entropia (acima de 7,5, dado empacotado); o <code>capa</code> classifica capacidades ("ler clipboard", "persistir via Run key"). Triagem boa leva minutos.</p>
<h2>Ferramentas do analista (caixa mínima)</h2>
<ul>
<li><strong>VirusTotal</strong>: triagem global — com a ressalva de que amostras enviadas viram públicas; use a versão privada quando a investigação exige sigilo.</li>
<li><strong>PEStudio / Detect It Easy (DIE)</strong>: inspeção de PE no Windows — imports, seções, overlay, assinaturas.</li>
<li><strong>Ghidra</strong> (NSA, gratuito), <strong>radare2/</strong> e <strong>objdump</strong>: disassembly e descompilação para ler lógica.</li>
<li><strong>strings, file, binwalk</strong>: forense básica em Linux, inclusive firmware com estruturas embutidas.</li>
<li><strong>capa</strong>: capacidades automáticas em linguagem humana, ponte entre estática e relatório.</li>
</ul>
<h2>IOCs: a munição da defesa</h2>
<p><strong>IOCs</strong> são os artefatos extraíveis: hashes, IPs/domínios de C2, padrões de registro, User-Agents e mutexes. Em <strong>STIX/TAXII</strong>, alimentam firewall, EDR e SIEM — um analista estuda, a organização inteira bloqueia. IOC bom é preciso e acionável.</p>
<pre>indicators:
  hashes:  [e3b0c442... "amostra X"]   # sha256
  domains: ["c2-exemplo-malicioso.invalid"]
  mutex:   "Global\\AtualizaSvc2026"
  paths:   ["%APPDATA%\\upd\\svc.exe",
            "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"]
# formato STIX/TAXII: compartilha com firewall, EDR e SIEM</pre>
<p>O domínio <code>.invalid</code> é reservado de propósito: IOC de laboratório nunca aponta para infraestrutura real. Hash para arquivo, domínio para rede, mutex para processo, caminho para persistência.</p>
<pre># Triagem rapida de PE no Windows (VM de laboratorio, amostra nao executada)
dumpbin /headers amostra.exe | findstr /I "machine subsystem"
dumpbin /imports amostra.exe | findstr /I "Crypt VirtualAlloc WriteProcess"</pre>
<h2>Segurança do laboratório: a aula dentro da aula</h2>
<p>Analisar sem isolamento é manipular material biológico sem luvas. Regras: <strong>VM isolada</strong>, sem bridge, <strong>snapshot antes de cada análise</strong>; nunca em máquina com dados reais; rede <em>host-only</em> com <strong>INetSim/FakeNet</strong> fingindo internet; e amostras anti-VM (checagem de CPU, MAC, processos) vão para sandbox dedicado — ANY.RUN, Hybrid Analysis, Joe.</p>
<ol>
<li>Trate <strong>toda</strong> amostra como viva, mesmo "binário de teste": a classificação errada é o erro nº 1.</li>
<li>Snapshot antes, restauração depois: o laboratório volta ao estado limpo em um clique.</li>
<li>Sem internet real a partir da VM de análise; tráfego sai só pelo simulador ou pelo sandbox dedicado.</li>
<li>Hashes e IOCs podem ser compartilhados; a amostra, jamais fora do circuito de laboratório.</li>
</ol>
<div class="tip">💡 Labs gratuitos e seguros para treinar: trilha de Malware Analysis no TryHackMe, Sherlocks no HackTheBox e a Malware-Traffic-Analysis.net, com PCAPs reais de infecções documentadas. Você aprende o ofício sem tocar em amostra viva na sua máquina.</div>
<div class="tip">⚠ Nunca execute amostra no sistema principal "só para ver" nem baixe malware fora de laboratório isolado. Um clique errado fora da VM tem acesso às suas contas, documentos e rede — e persistência é desenhada exatamente para sobreviver ao seu arrependimento.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte sua VM isolada com snapshot limpo e simulador de rede; documente a checklist antes de qualquer detonação.</li>
<li>Faça a triagem estática completa de uma amostra de laboratório (hash, file, strings, capa, imports do PE) e liste três IOCs.</li>
<li>Classifique dez famílias de malware pelo comportamento descrito na aula e justifique cada contramedida correspondente.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Famílias: ransomware, trojan, rootkit, spyware, worm, botnet, backdoor e adware — cada uma com defesa própria.</li>
<li>Estática sem executar: hash, strings, metadados de PE, imports suspeitos e entropia alta de seção.</li>
<li>Ferramentas-base: VirusTotal, PEStudio/DIE, Ghidra, capa, além de strings/file/binwalk.</li>
<li>IOCs (hash, C2, mutex, caminhos) em STIX/TAXII alimentam firewall, EDR e SIEM.</li>
<li>Laboratório isolado com snapshot e rede simulada é pré-condição absoluta, não preferência.</li>
<li>Anti-VM existe: quando a amostra fareja o ambiente, use sandbox dedicado.</li>
</ul>`,
'mwa-2': `<p><strong>Nesta aula, você vai aprender análise dinâmica em laboratório isolado: observar o malware executando com Process Monitor, Wireshark e Regshot, reconhecer persistência, C2 e coleta, usar sandboxes automatizados e ler memória com Volatility.</strong></p>
<h2>Dinâmica: ver o comportamento, não só o corpo</h2>
<p>A análise estática lê o binário; a <strong>dinâmica</strong> executa a amostra no laboratório isolado e observa o que ela <em>faz</em>: arquivos criados, chaves de registro alteradas, processos filhos, conexões de rede. O ambiente é o mesmo da aula anterior — VM sem rede real, snapshot limpo, simuladores de internet — agora com sensores ligados antes da detonação.</p>
<p>No Windows, o quarteto clássico é <strong>Process Monitor</strong> (ProcMon: cada leitura/escrita em arquivo e registro, com processo e caminho), <strong>Process Explorer</strong> (árvore de processos, handles e DLLs carregadas), <strong>Regshot</strong> (fotografia do registro antes/depois: o que mudou é a persistência) e <strong>Wireshark</strong> (o tráfego completo: DNS, HTTP, beaconing). O <strong>x64dbg</strong> entra para análise avançada com debugger. No Linux: <code>strace</code> (chamadas de sistema), <code>auditd</code>, <code>tcpdump</code> e sandboxes como o CAPEv2.</p>
<pre># Laboratorio isolado (Linux): observar chamadas e rede da amostra
sudo strace -f -e trace=file,network,process -o analise.log ./amostra_lab
grep -E "openat|connect|execve" analise.log | head -50
sudo tcpdump -i any -w captura_lab.pcap port not 22
# Windows (VM lab): ProcMon filtrando pelo PID da amostra,
# Regshot antes/depois, Wireshark na interface host-only</pre>
<p>O <code>-f</code> do strace segue processos filhos — malware raramente trabalha sozinho. Filtrar por <code>openat/connect/execve</code> separa o essencial (o que abriu, para onde conectou, o que executou) do ruído. No Windows, a mesma lógica: filtre o ProcMon pelo nome/PID da amostra e o relatório vira comportamento legível.</p>
<h2>O que observar: quatro comportamentos-assinatura</h2>
<p><strong>Persistência</strong>: o malware quer sobreviver ao reboot — chaves <code>Run</code> do registro, tarefas agendadas, serviços, pasta Startup. <strong>C2</strong> (comando e controle): DNS estranhos, <em>beaconing</em> regular (mesmo tamanho de pacote a cada X minutos, como um pulso) e domínios gerados por algoritmo (DGA). <strong>Coleta</strong>: varredura de documentos, screenshots, keylogging, clipboard e credenciais de navegador. <strong>Impacto</strong>: criptografia em massa com extensão nova e nota de resgate — ransomware confirmado em flagrante.</p>
<pre>Comportamentos tipicos para registrar no relatorio de lab:
  PERSISTENCIA: Run key, tarefa agendada, servico novo
  C2: beacon a cada 60s, DNS para dominio gerado (DGA)
  COLETA: leitura em massa de Documentos, clipboard
  IMPACTO: arquivos renomeados (.lock) + ransom note .txt
Registrar: processo, caminho, horario, artefato (IOC)</pre>
<p>Hábitos de analista: anote <strong>processo + caminho + horário + artefato</strong> de cada evento relevante. "Modificou o registro" é vaga; "svc.exe criou Run\Atualizacao apontando para %APPDATA%\\upd\\svc.exe às 14:03" é IOC publicável.</p>
<h2>Sandboxes automatizados: a detonação terceirizada</h2>
<p>Quando a amostra detecta VM ou o volume aperta, delega-se a sandbox dedicada: <strong>CAPE2</strong> (open source, relatórios de comportamento completos, configs extraídas e regras YARA geradas), <strong>Hybrid Analysis</strong> e <strong>ANY.RUN</strong> (cloud, com versão gratuita), <strong>Joe Sandbox</strong> (enterprise). Fluxo fixo: subir, aguardar, ler, extrair IOCs, publicar e mapear no ATT&amp;CK.</p>
<pre># Fluxo de laboratorio com sandbox (amostra de treino, VM isolada)
1. snapshot limpo do guest de analise
2. subir amostra no CAPEv2 / Hybrid Analysis / ANY.RUN
3. aguardar detonacao (5-10 min) com rede simulada
4. ler relatorio: processos, arquivos, registro, rede
5. extrair IOCs (hash, dominios C2, mutex, caminhos)
6. publicar IOCs + mapeamento MITRE ATT&amp;CK no RELATORIO</pre>
<h2>Memória: quando o arquivo some (fileless)</h2>
<p>Malware moderno <em>fileless</em> vive só em memória — <strong>Living off the Land</strong>: usa ferramentas legítimas do sistema (PowerShell, WMI) e não deixa arquivo para o antivírus achar. A resposta é forense de memória com <strong>Volatility</strong>: extrair processos, conexões, DLLs injetadas e strings da RAM.</p>
<pre># Forense de memoria (imagem coletada no lab isolado)
vol.py -f memoria_lab.raw pslist
vol.py -f memoria_lab.raw netscan
vol.py -f memoria_lab.raw dlllist -p 2840
vol.py -f memoria_lab.raw cmdline
vol.py -f memoria_lab.raw strings | grep -i -E "powershell|http" | head</pre>
<h2>Do arquivo ao contexto: threat intelligence</h2>
<p>Uma amostra isolada diz pouco; contextualizada, diz tudo. <strong>Quem assina?</strong> Grupo APT conhecido ou operação de ransomware-as-a-service? <strong>Quando surgiu?</strong> Primeiro envio visto em bases como VirusTotal e OTX. <strong>Infraestrutura compartilhada?</strong> Mesmo C2 entre amostras indica campanha única. E o <strong>MITRE ATT&amp;CK</strong> dá a língua comum: <code>T1055</code> (injeção de processo), <code>T1071</code> (protocolo de aplicação para C2), <code>T1547</code> (persistência via Run key).</p>
<div class="tip">💡 Fluxo profissional completo: triagem (VirusTotal + estática) → detonação em sandbox isolado → extração de IOCs → publicação para a blue team → mapeamento ATT&amp;CK → relatório. Pratique esse fluxo em amostras de laboratório do TryHackMe até virar reflexo.</div>
<div class="tip">⚠ Detonar amostra "só para olhar" dentro da VM sem ProcMon, Wireshark e Regshot ligados é desperdiçar a única encenação: snapshot volta, mas a observação não. Sensores primeiro, detonação depois — sempre.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Detone uma amostra de laboratório na VM isolada com ProcMon, Regshot e Wireshark gravando; produza a lista de eventos com processo, caminho e horário.</li>
<li>Classifique os comportamentos observados em persistência, C2, coleta e impacto, e mapeie cada um para um ID do MITRE ATT&amp;CK.</li>
<li>Suba a mesma amostra de treino em um sandbox público, compare o relatório automático com sua observação manual e extraia os IOCs comuns.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Dinâmica é observar executando: arquivo, registro, processo e rede sob sensores.</li>
<li>Quarteto Windows: ProcMon, Process Explorer, Regshot e Wireshark; no Linux, strace e tcpdump.</li>
<li>Quatro assinaturas: persistência, C2 com beaconing/DGA, coleta e impacto destrutivo.</li>
<li>Sandboxes (CAPEv2, Hybrid Analysis, ANY.RUN, Joe) detonam e relatam em minutos.</li>
<li>Malware fileless exige forense de memória com Volatility: pslist, netscan, dlllist, cmdline.</li>
<li>IOCs publicados e mapeados no ATT&amp;CK transformam análise em defesa coletiva.</li>
</ul>`,
'mwa-3': `<p><strong>Nesta aula, você vai aprender o nível avançado do ofício em laboratório: escrever regras YARA para caçar famílias de malware, ler binários com Ghidra e x64dbg, dissecar um caso de ransomware com método e montar a carreira de analista.</strong></p>
<h2>YARA: o "grep" semântico do mundo malware</h2>
<p>Buscar uma string isolada em milhões de arquivos gera ruído; uma <strong>regra YARA</strong> combina strings, sequências de bytes e condições lógicas para identificar uma família inteira — inclusive variantes. É o "grep" que entende contexto: vale a string do C2 <em>ou</em> o padrão hexadecimal da rotina de criptografia, com contagem mínima e metadados de autoria. Equipes publicam regras em repositórios como o YARA-Rules oficial e os feeds de fornecedores (Kaspersky, Mandiant, Fortinet), e a sua regra entra na caça proativa (<em>hunt</em>) de discos, redes e sandboxes.</p>
<pre>rule Familia_Ransom_X_Lab {
    meta:
        description = "Familia de laboratorio X: rotina de criptografia"
        author = "equipe-seguranca"
        data = "2026-01-15"
    strings:
        $s1 = "chave_de_criptografia_lab" ascii wide
        $hex = { 8B 55 08 74 24 83 C4 0C }  // prologo tipico
        $c2 = "c2-lab.invalid" nocase
        $mz = { 4D 5A }
    condition:
        $mz at 0 and 2 of ($s1, $hex, $c2)
}</pre>
<p>A estrutura tem três blocos: <code>meta</code> documenta a regra para quem herdar o plantão; <code>strings</code> declara os marcadores (texto ASCII/UTF-16, hex com curingas, nocase); <code>condition</code> decide — aqui, arquivo PE exigindo 2 dos 3 marcadores comportamentais. O domínio <code>.invalid</code> é proposital em exemplo de laboratório.</p>
<pre># Varredura de laboratorio com a CLI do YARA
yara -r regras_lab/familia_x.yar corpus_de_treino/
yara -r regras_lab/familia_x.yar --print-string-offsets amostra.exe
yarac regras_lab/familia_x.yar regras_lab/subindo.yarc</pre>
<p>O <code>-r</code> varre recursivo um diretório inteiro; <code>--print-string-offsets</code> mostra onde cada marcador casou (prova para o relatório); e o <code>yarac</code> compila para formato binário usado por sandboxes e scanners. A regra compilada é o artefato que o SOC distribui para caçar a família na frota inteira.</p>
<h2>Engenharia reversa: o nível profundo</h2>
<p>Estática e dinâmica respondem "o que faz"; <strong>engenharia reversa</strong> responde "como faz". O <strong>Ghidra</strong> (da NSA, gratuito) descompila o binário para pseudocódigo em C legível — entende-se a lógica sem montar assembly linha a linha. O <strong>x64dbg</strong> é o debugger interativo para executar passo a passo com breakpoints. O <strong>IDA Pro</strong> segue o padrão industrial, mas o Ghidra cobre cerca de 80% do uso prático sem custo. <strong>Crackmes</strong> (desafios legais) treinam sem risco.</p>
<p>Analogia da <strong>perícia mecânica</strong>: estática fotografa o motor, dinâmica liga a chave, reversa desmonta peça por peça.</p>
<pre># Fluxo de reversa em laboratorio (amostra de treino, VM isolada)
# 1. abrir no Ghidra: auto-analysis + listar imports suspeitos
# 2. renomear funcoes pelos strings vizinhas (assinatura, C2)
# 3. descompilar a rotina suspeita e anotar o pseudocodigo
# 4. confirmar em x64dbg: breakpoint na API critica
# 5. registrar: algoritmo, chaves, protocolo, artefatos
# Saida: regra YARA + IOCs + paragrafo de relatorio</pre>
<p>Renomear funções ("gera_chave", "envia_beacon") transforma pseudocódigo em narrativa auditável; o breakpoint confirma em execução.</p>
<h2>Dissecando ransomware em laboratório (com método)</h2>
<ol>
<li><strong>Snapshot antes</strong> da detonação, com ProcMon, Wireshark e Regshot gravando — a encenação é única.</li>
<li>Detonar na VM isolada com rede simulada (INetSim/FakeNet) e registrar: extensão nova, nota de resgate, chaves alteradas, domínios de C2.</li>
<li>Extrair IOCs e identificar a família com serviços da comunidade: <strong>ID Ransomware</strong> e o portal <strong>No More Ransomware</strong>.</li>
<li>Verificar decriptador público: projetos como <strong>Emsisoft</strong> e AV-test mantêm chaves mestras quando a família tem falha explorável.</li>
<li>Restaurar o snapshot e escrever o relatório: família, comportamento, IOCs, ATT&amp;CK e recomendações.</li>
</ol>
<p>Método importa porque a janela é curta: o ransomware detona uma vez e o estado se perde. Tudo que não foi capturado na encenação vira suposição.</p>
<h2>Carreira: entrar, crescer e ser disputado</h2>
<p>A entrada típica é o <strong>SOC/IR</strong> com curiosidade pelo assunto (6–12 meses de prática deliberada), com <strong>Security+</strong> e <strong>eJPT</strong> como primeiros selos. No nível intermediário, analista de malware com <strong>BTL1</strong>, <strong>CySA+</strong> e a <strong>GCIH</strong> da SANS. Sênior vira <strong>threat researcher</strong> ou <strong>reverse engineer</strong>, com <strong>GREM</strong> (certificação de reversa da SANS) e — principalmente — portfólio público de análises. Salários: R$ 10–25 mil CLT no Brasil; remoto internacional em USD 80–150 mil, com escassez global de analistas.</p>
<p>Reputação rápida: uma análise publicada por mês (blog/GitHub) e leitura diária de relatórios. Portfólio de dissecações é a credencial que manda.</p>
<div class="tip">💡 Caminho gratuito de excelência: trilhas SOC e Malware do TryHackMe + Malware-Traffic-Analysis.net + crackmes legais para reversa + um relatório público por mês. Em um ano você tem o portfólio que a vaga sênior exige.</div>
<div class="tip">⚠ Regra YARA frouxa caça demais: um marcador genérico ("http" sozinho) gera falso positivo em massa e queima a confiança do SOC. Exija combinação de marcadores comportamentais e teste a regra em corpus limpo antes de distribuir.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva uma regra YARA com meta, três strings (texto, hex e C2 de laboratório) e condição "2 de 3"; valide em corpus de amostras de treino e em arquivos limpos.</li>
<li>Desmonte um crackme iniciante no Ghidra: renomeie funções, descompile a rotina principal e confirme um breakpoint no x64dbg.</li>
<li>Simule a dissecação completa de um ransomware de laboratório: sensores, detonação, família, IOCs, ATT&amp;CK e decriptador — tudo em um relatório de duas páginas.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>YARA combina marcadores (texto, hex, condição lógica) para caçar famílias, não arquivos únicos.</li>
<li>Meta, strings e condition: a anatomia de uma regra publicável e auditável.</li>
<li>Ghidra descompila para pseudocódigo; x64dbg confirma em execução; crackmes treinam sem risco.</li>
<li>Dissecação de ransomware: snapshot, sensores, detonação isolada, IOCs e família identificada.</li>
<li>Comunidade anti-ransom (ID Ransomware, No More Ransomware, Emsisoft) mantém decriptadores.</li>
<li>Carreira: SOC → analista → researcher; GREM/GCIH e portfólio público decidem o sênior.</li>
</ul>`,
'osi-1': `<p><strong>Nesta aula, você vai aprender OSINT desde o fundamento: definir a pergunta certa, os pilares da pesquisa, o arsenal de ferramentas por tipo de alvo, os dorks que multiplicam o Google e como verificar mídia sem cair em fake.</strong></p>
<h2>O que é OSINT (e o que não é)</h2>
<p><strong>OSINT</strong> é coletar e correlacionar informação de <strong>fontes públicas</strong> para responder perguntas verificáveis: jornalista confirma fato de guerra, perito monta cadeia de evidência, empresa faz due diligence. Analogia: fonte pública é testemunha que mente — verdade só no cruzamento.</p>
<p>Limite claro: OSINT usa o que já está <strong>publicamente exposto</strong>. Invadir conta, furar perfil fechado ou comprar dado vazado não é OSINT — é crime. O investigador sério documenta, respeita a finalidade e para onde a lei manda.</p>
<h2>Os pilares da pesquisa (nesta ordem)</h2>
<ol>
<li><strong>Defina a pergunta</strong>: "esta pessoa é quem diz ser?" rende investigação; "pesquisar fulano" rende achismo.</li>
<li><strong>Comece pelo óbvio</strong>: nome completo, e-mail, telefone, @username, foto, placa, CNPJ.</li>
<li><strong>Correlacione</strong>: cada fonte confirma ou refuta a outra — mínimo de duas independentes por fato.</li>
<li><strong>Documente</strong>: captura de tela com URL e data, em pasta organizada. Evidência sem cadeia não vale nada.</li>
</ol>
<p>Sem pergunta, mar de dados inútil; sem correlação, rumor; sem documentação, prova nenhuma.</p>
<h2>O arsenal por tipo de alvo</h2>
<p><strong>Pessoas</strong>: namechk/whatsmyname rastreiam o @ por centenas de redes — correlação de username é assinatura forte. <strong>E-mail</strong>: holehe (presença em serviços) e Have I Been Pwned (vazamentos). <strong>Foto</strong>: reversa no Google, TinEye e Yandex; PimEyes pede cautela ética/legal. <strong>Infra</strong>: whois, dig, <code>crt.sh</code> (subdomínios esquecidos), Shodan/Censys (dispositivos expostos), Wayback Machine.</p>
<p><strong>Dados abertos BR</strong>: ReceitaWS (CNPJ), Escavador (processos), diários oficiais, IBGE, cartórios. E a <strong>geolocalização</strong> visual, que a próxima aula aprofunda.</p>
<pre># Checagens publicas e passiveis (alvo seu ou autorizado por escrito)
exiftool foto_publica.jpg            # camera, data e GPS embutidos
whois exemplo.org.br
dig +short MX exemplo.org.br
curl -s "https://crt.sh/?q=%25.exemplo.org.br&output=json" | head -c 600
# presenca do PROPRIO e-mail em vazamentos conhecidos:
# Have I Been Pwned (consulta apenas do titular / com autorizacao)</pre>
<p>OSINT madura é <strong>passiva</strong>: EXIF lê o que a foto confessa, whois/DIG mostram dono e e-mail, <code>crt.sh</code> enumera subdomínios — tudo sem tocar no alvo.</p>
<h2>Google Fu: operadores que multiplicam a busca</h2>
<p>Operadores devolvem a fatia exata, não a web inteira: <code>site:</code> restringe domínio, <code>filetype:</code> mira PDF, <code>intitle:</code>/<code>inurl:</code> título e endereço, <code>related:</code> vizinhos, <code>after:</code>/<code>before:</code> recortam o tempo.</p>
<pre>site:linkedin.com/in "nome da pessoa" "cidade"
filetype:pdf "nome da empresa" relatorio anual
intitle:"residential proxy" login
"@" gmail.com OR outlook.com "comercial" cidade
related:exemplo-de-noticia.com
inurl:login site:.gov.br
after:2026-01-01 before:2026-12-31 "nome do evento"</pre>
<p>O poder está na <strong>combinação</strong>: o primeiro cruza nome e cidade; <code>inurl:login</code> pesca exposição clássica de reconhecimento; <code>after:</code> separa fato de boato reciclado.</p>
<h2>Verificação de mídia: real ou fabricada?</h2>
<p>Foto e vídeo circulam descontextualizados. Protocolo em quatro movimentos: <strong>1)</strong> reversa até a fonte original; <strong>2)</strong> EXIF (câmera, GPS, data); <strong>3)</strong> cruzamento com evento sabido; <strong>4)</strong> <strong>InVID/Verification Handbook</strong> quebra vídeo em frames. Um "não" derruba a publicação.</p>
<pre>import subprocess, json

def exif_resumo(caminho):
    saida = subprocess.run(["exiftool", "-json", caminho],
                           capture_output=True, text=True).stdout
    meta = json.loads(saida)[0]
    chaves = ["CreateDate", "GPSPosition", "Model", "ImageSize"]
    return {k: meta.get(k, "ausente") for k in chaves}

print(exif_resumo("foto_recebida.jpg"))
# Compare CreateDate/GPS com o local e a data alegados na legenda.</pre>
<p>Divergência entre EXIF e legenda é o sinal mais barato de fake — e a prova mais limpa do relatório.</p>
<div class="tip">💡 Treino diário gratuito: pegue uma foto pública qualquer e rode o protocolo completo — reversa, EXIF, contexto. Trinta minutos por dia por um mês transformam "achismo" em olho treinado de verificador.</div>
<div class="tip">⚠ Ética e lei no Brasil: OSINT usa fonte pública, mas perfil fechado não vira público por truque técnico. LGPD exige finalidade legítima para dado pessoal — perseguição e assédio são crime, e investigador sério documenta, não expõe pessoas.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha uma pergunta verificável (ex.: "esta empresa existe no endereço declarado?") e responda-a só com fontes públicas, citando URL e data de cada evidência.</li>
<li>Monte cinco dorks avançados para um tema seu e compare resultados com a busca comum; anote quantas buscas cada conjunto economizou.</li>
<li>Verifique uma imagem de rede social com busca reversa + EXIF + contexto de evento, concluindo "real", "real descontextualizada" ou "fabricada", com as provas.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>OSINT é inteligência de fontes públicas com pergunta, correlação e documentação — nunca invasão.</li>
<li>Pilares: definir a pergunta, começar pelo óbvio, correlacionar em duas fontes, documentar com URL e data.</li>
<li>Ferramentas por alvo: username, e-mail, foto reversa, whois/DNS/crt.sh, Wayback e dados abertos BR.</li>
<li>Operadores de busca (site, filetype, intitle, after/before) fatiam a web com precisão cirúrgica.</li>
<li>Verificação de mídia: fonte original, EXIF, contexto de evento e ferramentas de frames InVID.</li>
<li>Limite legal e ético: finalidade legítima sob LGPD; perseguição é crime, não investigação.</li>
</ul>`,
'osi-2': `<p><strong>Nesta aula, você vai aprender o workflow profissional de OSINT: triagem, hipóteses à prova de viés, coleta sistemática, correlação com dupla fonte, geolocalização por sombras e placas, os casos que definiram a área e as ferramentas de grafo.</strong></p>
<h2>O workflow: rotina de quem publica e assina</h2>
<p>OSINT profissional é processo auditável em seis estações. <strong>1) Triagem</strong>: o que já se sabe. <strong>2) Hipóteses</strong>: explicações rivais, buscando ativamente o que as <em>refuta</em> (antídoto ao viés de confirmação). <strong>3) Coleta</strong>: primárias antes de agregadores. <strong>4) Correlação</strong>: cada fato com duas fontes independentes. <strong>5) Síntese</strong>: linha do tempo + mapa. <strong>6) Relatório</strong>: conclusão, evidências e <strong>limitações declaradas</strong>.</p>
<p>Analogia da <strong>redação investigativa</strong>: hipótese é pauta, correlação é checagem com testemunhas que não conversaram, limitação declarada é credibilidade. Omitir o que não provou é fraude por omissão.</p>
<pre>relatorio_osint/
  01_briefing.md          # pergunta, escopo, prazo, limites legais
  02_hipoteses.md         # H1, H2, H3 + o que refutaria cada uma
  03_evidencias/          # capturas com URL + data no nome do arquivo
  04_linha_do_tempo.csv   # data | fato | fonte 1 | fonte 2
  05_sintese.md           # conclusao, confianca, LIMITACOES
# Regra: fato sem 2 fontes independentes = hipotese, nao achado</pre>
<p>A estrutura de pastas <em>é</em> o relatório em gestação. Uma fonte sustenta hipótese; duas independentes sustentam fato.</p>
<h2>Geolocalização: o mundo como pista</h2>
<p>Geolocalizar é ler o cenário: <strong>placas</strong> por país/cidade, <strong>arquitetura</strong> por região, <strong>vegetação</strong> por clima, <strong>sombras</strong> por latitude/hora, <strong>mobiliário urbano</strong> por município.</p>
<pre># Leitura de cenario por foto (OSINT visual)
foto: praca de esquina, fim de tarde
  placa: formato de municipios do interior paulista
  sombra: aponta norte-noroeste (equador proximo)
  vegetacao: palmeiras + grama seca = tropical de altitude
conclusao: interior de SP, entardecer; confirmar no Street View</pre>
<p>Observação crua primeiro, hipótese depois, confirmação por Street View por último. Cinco elementos convergentes valem mais que um palpite brilhante.</p>
<h2>Casos que definiram a área</h2>
<ul>
<li><strong>Bellingcat e o MH17</strong>: rastreamento do míssil por fotos, metadados e geolocalização — o caso que provou o método.</li>
<li><strong>Verificação de guerra</strong>: jornalismo confirmou atrocidades por imagens geolocalizadas, desmentindo propaganda.</li>
<li><strong>Forense policial</strong>: usernames cruzados ligam perfis "anônimos" a empresas e endereços.</li>
<li><strong>Corporativo</strong>: due diligence e fraude de seguro desmontadas por EXIF antigo em foto de "desastre".</li>
</ul>
<p>Denominador comum: pergunta testável, fonte primária, correlação e publicação com evidência. O caso muda de tamanho; a <strong>disciplina é a mesma</strong>.</p>
<h2>Ferramentas de workflow: grafo e automação</h2>
<p><strong>Maltego</strong> grafa relações; <strong>SpiderFoot</strong> automatiza fontes (com parcimônia); <strong>Metagoofil</strong> lê metadados de documentos. A <strong>planilha organizada</strong> resolve a maioria dos casos.</p>
<pre># Coleta passiva (alvo publico/autorizado, uso moderado)
metagoofil.py -d exemplo.org.br -t pdf,doc -o metadados_lab/
spiderfoot -s exemplo.org.br -m sfp_dnsresolve,sfp_whois
exiftool -r -csv fotos_publicas > fotos.csv</pre>
<p>Documento, infraestrutura e foto convergem para a mesma entidade. A coleta é a parte fácil; o relatório nasce na correlação.</p>
<h2>Linha do tempo: onde a narrativa se prova</h2>
<p>Quase toda investigação deságua em uma <strong>linha do tempo</strong>: evento, data, fonte um, fonte dois.</p>
<pre>import csv
from datetime import datetime

linhas = [
    ("2026-03-04 18:12", "Post anuncia inauguração da filial", "rede social publica", "nota no diario oficial"),
    ("2026-03-05 09:40", "Foto da fachada com placa nova", "EXIF: GPS confere", "Street View atualizado"),
    ("2026-03-06 07:15", "Primeira venda registrada", "cupom em foto publica", "cadastro CNPJ ativo"),
]
with open("linha_do_tempo.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["data", "fato", "fonte_1", "fonte_2"])
    w.writerows(linhas)
print("linhas:", len(linhas), "| ordenadas:", all(
    datetime.strptime(linhas[i][0], "%Y-%m-%d %H:%M") &lt;= datetime.strptime(linhas[i+1][0], "%Y-%m-%d %H:%M")
    for i in range(len(linhas) - 1)))</pre>
<p>O script confere a ordenação — o teste que pega a conclusão apoiada em evento que só acontece depois. Duas fontes por linha, zero narrativa inventada.</p>
<h2>Carreira aplicada</h2>
<p>Onde OSINT paga: <strong>verificação jornalística</strong>, <strong>inteligência corporativa</strong> (due diligence, antifraude), <strong>reconhecimento autorizado</strong> de pentest, <strong>forense/perícia</strong> e ONGs investigativas. Inglês + método + portfólio: um relatório público vale mais que dez cursos.</p>
<div class="tip">💡 Comece hoje, sem ferramenta paga: geolocalize uma foto pública enumerando cinco elementos do cenário e cruze um username em três redes. Trinta minutos por dia, por um mês, e o olho de investigador aparece nas suas leituras de mundo.</div>
<div class="tip">⚠ A tentação mortal é publicar a hipótese como fato para ganhar o furo ou o like. Em OSINT, o relatório vale pelas limitações declaradas tanto quanto pelas conclusões — uma afirmação sem segunda fonte derruba a reputação construída em dez casos certos.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Execute o workflow em miniatura sobre um caso público: briefing, três hipóteses com refutadores, coleta, correlação e relatório com limitações.</li>
<li>Geolocalize duas fotos públicas usando cinco elementos de cenário cada e confirme com Street View ou base pública, registrando confiança por elemento.</li>
<li>Monte uma pasta de relatório completa (briefing, evidências datadas, linha do tempo CSV e síntese) sobre um tema verificável da sua cidade.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Workflow em seis estações: triagem, hipóteses rivais, coleta, correlação, síntese e relatório com limitações.</li>
<li>Viés de confirmação: buscar ativamente o que refuta a hipótese favorita.</li>
<li>Geolocalização lê placas, sombras, vegetação, mobiliário urbano e letreiros como um conjunto.</li>
<li>Casos definidores (MH17, verificação de guerra) provaram o método com fonte primária e correlação.</li>
<li>Maltego grafa, SpiderFoot automatiza com moderação, Metagoofil lê documentos; planilha resolve o resto.</li>
<li>Fato exige duas fontes independentes; uma só sustenta hipótese — e o relatório declara isso.</li>
</ul>`,
};
