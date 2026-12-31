/* ============ CURSOS EXTRA 2: DADOS/IA, SEGURANÇA E IDIOMAS (13) ============ */

const COURSES_EXTRA2 = [
{
  id: 'powerbi', name: 'Power BI & Business Intelligence', icon: '📈', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Dashboards corporativos do dado bruto à decisão: modelagem, DAX, visualização e publicação.',
  lessons: [
    {
      id: 'pbi-1', title: 'Power BI: ETL, modelagem e o modelo em estrela', minutes: 15,
      videoSearch: 'power bi curso completo basico',
      content: `
<h2>O que é BI (e por que empresa paga por isso)</h2>
<p>Business Intelligence = transformar dados brutos em DECISÃO. Power BI (Microsoft) é o líder de mercado junto com Tableau/Qlik — e o mais pedido em vagas de dados no Brasil (integração natural com Excel, SQL Server e Azure).</p>
<h2>O fluxo de trabalho do BI</h2>
<pre>1. CONECTAR: Excel, CSV, SQL Server, web, APIs...
2. TRANSFORMAR (Power Query): limpar, tipar,
   mesclar, pivotar — TUDO gravado e repetível
3. MODELAR: relacionar tabelas (modelo em estrela)
4. CALCULAR: medidas DAX
5. VISUALIZAR: dashboards interativos
6. PUBLICAR: app.powerbi.com (compartilhar/refresh)</pre>
<h2>Power Query: o ETL escondido no Excel/BI</h2>
<pre>Operações que você faz cliques (e o PQR grava):
  remover colunas | usar primeira linha como cabeçalho
  substituir valores | alterar tipos | dividir coluna
  mesclar queries (JOIN) | anexar (UNION)
  agrupar | pivotar/despivotar | parâmetros

⚠ Cada passo fica no "Advanced Editor" — dados novos
entram, você clica "Atualizar" e TUDO se refaz.</pre>
<h2>Modelo em estrela (o padrão de ouro)</h2>
<pre>        FATO (transações: vendas, pedidos)
       /     |      \      \
   DIMProduto DIMCliente DIMData DIMLoja

FATO: muitos registros, números (vendas, qtde)
DIM: contexto descritivo (nome, categoria, data)
→ relatorios rápidos, DAX simples, sem ambiguidade
⚠ Power BI ODIA modelo chato: estrela > tudoAchato</pre>
<h2>Tipos de coluna que importam</h2>
<pre>Inteira/Decimal/Texto: dados
Data/Hora: SEMPRE (time intelligence depende!)
Booleano: flags
Geográfica: mapa automático
Marcar como DATA COMBINED quando vier "01/02/2026"
(ambiguidade dd/mm vs mm/dd = bug clássico)</pre>
<div class="tip">💡 Instale o Power BI Desktop (grátis, Windows) e baixe o sample do tutorial oficial ("Contoso"). Modelar o exemplo oficial em 1 tarde ensina mais que 10 vídeos.</div>`
    },
    {
      id: 'pbi-2', title: 'DAX: a linguagem dos cálculos', minutes: 15,
      videoSearch: 'dax power bi curso medidas',
      content: `
<h2>DAX ≠ Excel: contextos são TUDO</h2>
<pre>ROW CONTEXT: linha por linha (coluna calculada)
FILTER CONTEXT: o "recorte" atual (medida!)

Medida reage a fatiadores/filtros;
coluna calculada fixa (gasta memória).
REGRA: cálculo dinâmico = MEDIDA (sempre).</pre>
<h2>As fórmulas que resolvem 90%</h2>
<pre>Vendas Total = SUM(vendas[valor])
// ou: SUMX(vendas, vendas[qtde] * produtos[preco])

Vendas Mes Anterior =
  CALCULATE([Vendas Total],
    SAMEPERIODLASTYEAR(data[Date]))
  // ou DATEADD(data[Date], -1, MONTH)

Qtd Produtos = COUNTROWS(vendas)
% do Total = DIVIDE([Vendas Total],
               CALCULATE([Vendas Total], ALL()))
  // DIVIDE já trata divisão por zero!

Margem = DIVIDE([Receita] - [Custo], [Receita])</pre>
<h2>CALCULATE: a função mais importante</h2>
<pre>CALCULATE(expressão, filtros...)
  → muda o contexto de filtro e recalcula

Vendas SP = CALCULATE([Vendas Total], cliente[estado] = "SP")
Vendas Online = CALCULATE([Vendas Total], canal[tipo] = "online")
// é ISSO que faz dashboards interativos</pre>
<h2>Time intelligence (o diferencial)</h2>
<pre>YTD = TOTALYTD([Vendas Total], data[Date])
MTD = TOTALMTD(...)
YoY = DIVIDE([Vendas] - [Vendas LY], [Vendas LY])
Média Móvel 3m =
  AVERAGEX(VALUES(data[Mês]), [Vendas Total])</pre>
<h2>Boas práticas</h2>
<ul>
<li>Nomes claros: "Vendas % Meta" não "Medida 23"</li>
<li>Organize medidas em pastas (Vendas, Metas, Tempo)</li>
<li>Formato de página: string com FORMATO (R$ #,##0)</li>
<li>Performance: measures &gt; colunas calculadas; evita CALCULATE em coluna</li>
</ul>
<div class="tip">💡 DAX se aprende errando: pegue um relatório existente e tente reproduzir cada número. "The Definitive Guide to DAX" (Ferrari & Russo, SQLBI) é a bíblia — mas prática diária vale mais.</div>`
    },
    {
      id: 'pbi-3', title: 'Visualização, dashboards e publicação', minutes: 14,
      videoSearch: 'power bi dashboard design publicação',
      content: `
<h2>Design de dashboard que executivo ENTENDE</h2>
<pre>Layout em pirâmide invertida:
  TOPO: KPIs grandes (vendas, meta, % atingido)
  MEIO: tendências (linhas/colunas por tempo)
  BASE: detalhe (tabelas, rankings)

Regras:
  1 tela, 1 pergunta ("como estão as vendas?")
  5-7 visuais máximo
  Cores: 1 cor de marca + cinza + verde/vermelho
    só para bom/ruim (sem arco-íris)
  Título diz a CONCLUSÃO, não o nome do gráfico
  Filtros/slicers visíveis e evidentes</pre>
<h2>Visuais que comunicam</h2>
<pre>CARD/KPI: número grande (o mais lido!)
LINHA: tendência temporal
COLUNAS/BARRAS: comparação
MAPA: geografia (com camada de cor)
MATRIZ: tabela pivot (drill-down)
GAUGE: só quando meta é O centro (senão: card+barra)
⚠ Evite: pizza &gt;5 fatias, rosca, radar, 3D</pre>
<h2>Interatividade</h2>
<pre>Slicers: filtros por data/categoria/região
Drill-down: clique expande ano→mês→dia
Tooltips: página de detalhe ao passar o mouse
Bookmarks: trocar de visão (resumo ↔ detalhe)
Simulação de drillthrough com filtros</pre>
<h2>Publicação e governança</h2>
<pre>1. Publicar no "My Workspace" (app.powerbi.com)
2. Workspace da equipe: apps separados por área
3. Gateway: refresh automático de fontes locais
   (Excel/SQL no servidor da empresa)
4. Permissões: viewer (consulta) vs contributor (edita)
5. Linha de visão: dataset compartilhado
   (mesma base = mesma verdade para todos)</pre>
<h2>Carreira em BI</h2>
<pre>Analista BI: R$ 3-8k (júnior/pleno)
BI Sênior/Arquiteto: R$ 8-18k
Demandas: todo setor (vendas, financeiro, logística,
  marketing, RH) — BI é transversal
Combo valioso: SQL + DAX + Python = "analista completo"</pre>
<div class="tip">💡 Projeto portfólio: baixe dados públicos (dadosabertos.gov.br), monte dashboard de "Vendas por região no Brasil" com KPIs, slicers e drill. Publique no LinkedIn — dashboard bem feito viraliza em recrutador.</div>`
    }
  ]
},
{
  id: 'computer-vision', name: 'Visão Computacional', icon: '👁', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Fazer máquinas VEREM: OpenCV, detecção de objetos, redes neurais convolucionais e projetos reais.',
  lessons: [
    {
      id: 'cvx-1', title: 'OpenCV: imagens, filtros e detecção clássica', minutes: 14,
      videoSearch: 'opencv computer vision curso python',
      content: `
<h2>O que é Visão Computacional</h2>
<p>Fazer máquinas interpretarem imagens/vídeo: desde ler placa de trânsito até detectar fraude em seguro. Aplicação: inspeção industrial, diagnóstico médico, rastreamento, carros autônomos, AR/VR, segurança.</p>
<h2>Imagem = matriz de números</h2>
<pre>// imagem colorida = array H×W×3 (RGB)
import cv2
img = cv2.imread('foto.jpg')     // numpy array
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
print(gray.shape)                 // (altura, largura)

// operações: fatiamento, redimensionar, rotacionar
resize = cv2.resize(img, (800, 600))
crop = img[100:300, 50:250]      // [y1:y2, x1:x2]</pre>
<h2>Filtros e pré-processamento</h2>
<pre>blur = cv2.GaussianBlur(img, (5,5), 0)   // suavizar
edges = cv2.Canny(gray, 50, 150)          // contornos
thresh = cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)[1]
morph = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel)

// histograma: distribuição de brilho (base de equalização)
eq = cv2.equalizeHist(gray)</pre>
<h2>Detecção clássica (sem deep learning)</h2>
<pre>#1. Cor: cv2.inRange(hsv, lower, upper) → segmenta objeto
#2. Contornos: cv2.findContours → formas/bordas
#3. Template matching: cv2.matchTemplate → acha padrão
#4. Hough: linhas e CÍRCULOS (placas, moedas, rodas)
#5. Cascade (Haar): rostos — rápido mas datado</pre>
<h2>Video: tudo é sequência de frames</h2>
<pre>cap = cv2.VideoCapture(0)  // webcam ou arquivo
while True:
    ret, frame = cap.read()
    if not ret: break
    processar(frame)
    cv2.imshow('cam', frame)
    if cv2.waitKey(1) == ord('q'): break</pre>
<div class="tip">💡 Projeto clássico de portfólio: detector de rosto + contagem de pessoas na webcam (Haar cascade → depois YOLO). 1 fim de semana, demo ao vivo que impressiona.</div>`
    },
    {
      id: 'cvx-2', title: 'Deep learning aplicado: YOLO, segmentação e projetos', minutes: 14,
      videoSearch: 'yolo object detection deep learning',
      content: `
<h2>Por que CNNs dominam visão</h2>
<pre>Rede neural CONVOLUCIONAL:
  filtros aprendem features (borda → textura → objeto)
  pooling reduz dimensionalidade mantendo significado
  camadas profundas = hierarquia de abstração

vs clássica: você DESCREVE regras; CNN APRENDE
  as regras dos dados. Robusta a variação real.</pre>
<h2>YOLO: detecção em tempo real</h2>
<pre>from ultralytics import YOLO

model = YOLO('yolov8n.pt')  // nano: rápido
results = model('img.jpg')   // ou vídeo/stream
for r in results:
    boxes = r.boxes  // xyxy, classe, confiança

model.track('video.mp4')  // rastreamento com IDs
// YOLOv8/v11: estado da arte prático
// speed: 30-150+ FPS em GPU; CPU: viável em nano</pre>
<h2>Os 4 tarefas da visão</h2>
<pre>CLASSIFICAÇÃO: "isso é gato?" (res Net, EfficientNet)
DETECÇÃO: "onde estão os gatos?" (YOLO, Faster R-CNN)
SEGMENTAÇÃO: pixel a pixel (Mask R-CNN, SAM da Meta)
  → medicina (tumor), satélite (uso do solo), robótica
KEYPOINTS: esqueleto/postura (MoveNet, MediaPipe)</pre>
<h2>Transfer learning: seu dataset pequeno</h2>
<pre>1. Modelo pré-treinado (ImageNet: 1,4M imagens)
2. Congela base, treina "cabeça" nova para SUAS classes
3. Dados: 100-1000 imagens por classe JÁ BASTAM
   (vs 100k do zero)
4. Augmentation: rotações, crops, brilho, ruído
   → multiplica dataset artificialmente</pre>
<h2>Projetos que constroem portfólio</h2>
<ol>
<li>Contador de pessoas (webcam + YOLO + linhas de contagem)</li>
<li>Inspeção industrial (defeitos em peça — dataset MVTec público)</li>
<li>Leitura de placa (OCR + detecção — OpenALPR open source)</li>
<li>Segmentação médica (UNet em dataset público de pele/retina)</li>
<li>Gesture control (MediaPipe hands → controlar app com gestos)</li>
</ol>
<h2>Margem e honestidade do modelo</h2>
<pre>métricas: precision/recall/mAP — NÃO só "accuracy"
  (dataset 99% gato: modelo "sempre gato" = 99%!)
viés: testa em dados reais diversos
edge: TensorRT/ONNX para deploy em dispositivo
  (Raspberry Pi, celular, câmera industrial)</pre>
<div class="tip">💡 Stack de estudo: Python + OpenCV + PyTorch/ultralytics + Google Colab (GPU grátis). Roadmap: curso CS231n (Stanford, grátis) + prática em Kaggle (competições de visão com dados e leaderboard reais).</div>`
    }
  ]
},
{
  id: 'nlp', name: 'Processamento de Linguagem Natural', icon: '💬', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Fazer máquinas entenderem texto: de tokenização a transformers, sentiment analysis e chatbots.',
  lessons: [
    {
      id: 'nlx-1', title: 'NLP clássico: tokenização, vetores e sentiment', minutes: 14,
      videoSearch: 'nlp processamento linguagem natural curso',
      content: `
<h2>O que é NLP</h2>
<p>Fazer computadores entenderem, interpretarem e gerarem linguagem humana: tradutores, chatbots, busca, análise de sentimento, resumo automático, extração de dados de documentos.</p>
<h2>O pipeline clássico</h2>
<pre>TEXTO → tokenização → normalização → vetorização
→ modelo → saída

#1 Tokenização: frase em tokens/unidades
#2 Normalização: lowercase, stem/lemmatização,
   remover stopwords, acentos (depende da tarefa!)
#3 Vetorização: texto → números
#4 Modelo: whatever a tarefa pedir</pre>
<h2>Vetorização: como texto vira número</h2>
<pre># Bag of Words: contagem de palavras (sparse!)
# TF-IDF: peso = frequência × raridade no corpus
# embeddings: significado denso (word2vec, GloVe)
#   "rei" - "homem" + "mulher" ≈ "rainha" (!)

from sklearn.feature_extraction.text import TfidfVectorizer
X = TfidfVectorizer().fit_transform(corpus)</pre>
<h2>Tarefas clássicas (e modelos)</h2>
<pre>CLASSIFICAÇÃO: spam, sentimento, tópicos
  → Regras → Naive Bayes → SVM → transformers
NER (entidades nomeadas): quem/o quê/quando
  → spacy, modelos de sequência
PARSING sintático: estrutura da frase
SIMILARIDADE: busca, dedup, recomendação
TRADUÇÃO: seq2seq → transformers (mudança total)
RESUMO: extrativo (seleciona) vs abstrativo (gera)</pre>
<h2>Sentiment analysis na prática</h2>
<pre>from textblob import TextBlob  // pt/en
blob = TextBlob("O atendimento foi péssimo!")
blob.sentiment.polarity  // -1 a +1: -0.8 = negativo

// pipeline completo com sklearn:
vectorizer + LogisticRegression/NaiveBayes
dataset rotulado: IMDb (sentimento),
  tweets pt-br (disponíveis publicamente)</pre>
<h2>Avaliação honesta</h2>
<pre>accuracy só funciona com classes balanceadas
  (99% positivos: "sempre positivo" = 99%!)
precision/recall/F1 por classe
matriz de confusão: ONDE erra?
dataset de teste NUNCA visto no treino</pre>
<div class="tip">💡 NLTK + spaCy em Python: o duo clássico. Projeto inicial: classificador de notícias (dataset G1/Folha público no Kaggle) — 1 tarde e você tem um NLP no portfólio.</div>`
    },
    {
      id: 'nlx-2', title: 'Transformers, LLMs e aplicações modernas', minutes: 14,
      videoSearch: 'transformers huggingface llm nlp',
      content: `
<h2>A revolução: Attention (2017)</h2>
<pre>paper "Attention is All You Need" → Transformer
  cada token "olha" para TODOS os outros e decide
  o que importa no contexto
  ("banco" do rio vs banco financeiro: atenção!)

Paraleliza treino → escala para bilhões de
parâmetros → LLMs (GPT, Claude, Llama, Gemini)</pre>
<h2>Hugging Face: o GitHub do NLP</h2>
<pre># transformers: modelos pré-treinados prontos
from transformers import pipeline

 classifier = pipeline("sentiment-analysis",
     model="nlptown/bert-base-multilingual-uncased-sentiment")
 classifier("Atendimento excelente!")

 pipeline("text-generation"), ("translation_en_to_pt"),
 pipeline("summarization"), ("question-answering")...</pre>
<h2>Fine-tuning: adaptar ao SEU domínio</h2>
<pre>1. dataset rotulado do seu problema (centenas+)
2. BERT/RoBERTa base + camada de classificação
3. treinar (GPU/Colab: horas, não dias)
4. avaliar + deploy (ONNX, API rápida)

Exemplo real: classificar tickets de suporte
em 8 categorias com 2k exemplos → F1 &gt; 0.9</pre>
<h2>LLMs na prática (a onda atual)</h2>
<pre>Prompts: few-shot, chain-of-thought, RAG
Fine-tuning: LoRA/QLoRA (econômico em GPU)
Agentes: LLM + ferramentas + loop
Avaliação: benchmarks, ELO, avaliação humana
  (ver curso de IA da Academy para o panorama)</pre>
<h2>Aplicações que pagam</h2>
<ul>
<li>Busca semântica (embeddings + vector DB)</li>
<li>Análise de mídia social/reputação em escala</li>
<li>Extração de dados de documentos (NF, contratos)</li>
<li>Chatbots com conhecimento da empresa (RAG)</li>
<li>Moderação automática de conteúdo</li>
<li>Assistentes de escrita/legibilidade jurídica</li>
</ul>
<h2>Ética em NLP</h2>
<ul>
<li>Vieses: modelo reflete corpus (gênero, raça)</li>
<li>Privacidade: PII em dados de treino</li>
<li>LGPD: decisão automatizada sobre pessoa exige revisão</li>
<li>Deepfake/geração: marca d'água e transparência</li>
</ul>
<div class="tip">💡 Roadmap: curso oficial de NLP com Hugging Face (grátis, certificado) + CS224n (Stanford) + 1 projeto por mês no Kaggle. NLP + LLM é a especialização mais demandada de 2026.</div>`
    }
  ]
},
{
  id: 'mlops', name: 'MLOps — IA em Produção', icon: '⚙️', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Modelo no notebook é brinquedo: pipeline, deploy, monitoramento e ciclo de vida de ML em escala.',
  lessons: [
    {
      id: 'mpl-1', title: 'Pipeline de ML: do dado ao modelo versionado', minutes: 14,
      videoSearch: 'mlops pipeline machine learning production',
      content: `
<h2>O problema: "funciona na minha máquina"</h2>
<p>Modelos morrem em produção por: dados que mudam (drift), código sem versão, ausência de teste, deploy manual. MLOps = DevOps aplicado ao ciclo de vida de ML.</p>
<h2>O ciclo de vida de um projeto ML</h2>
<pre>1. DEFINIÇÃO: métrica de negócio → métrica ML
   ("reduzir churn" → recall &gt; 0.8 em churners)
2. DADOS: coleta, versionamento (DVC), qualidade
3. EXPERIMENTO: treinar, comparar, registrar
   (MLflow/W&amp;B: cada run com params+métrica)
4. EMPACOTAR: modelo + dependências + versão
5. DEPLOY: API, batch ou edge
6. MONITORAR: drift, latência, performance
7. RETREINAR: novo dado → novo modelo (loop)</pre>
<h2>Versionamento de tudo</h2>
<pre>código: git ( óbvio)
dados: DVC (data version control) ou lake + snapshots
modelos: MLflow Model Registry (staging → prod)
  cada modelo: versão, métricas, artefato, origem
reprodutibilidade: seed fixa + ambiente congelado
  (requirements.txt/conda/Docker)</pre>
<h2>Features: o trabalho invisível</h2>
<pre>Feature store: reuso de features entre projetos
  (feature "média_gasto_30d" usada por churn
   E por upsell — definida 1x, testada 1x)
Pipeline de feature: MESMO código em treino e
  inference (senão: training-serving skew!)
  → Feast, Tecton, ou feature pipeline no airflow</pre>
<h2>Testes de ML (os 4 tipos)</h2>
<ol>
<li>UNIT: funções de preprocessing (dados de entrada → saída esperada)</li>
<li>DATA: schema, ranges, nulos, distribuição (Great Expectations)</li>
<li>MODEL: métricas mínimas em holdout + fairness</li>
<li>SYSTEM: API responde, latência, contrato de entrada/saída</li>
</ol>
<div class="tip">💡 Ferramenta única que começa tudo: MLflow (tracking de experimentos + registry). Instale, registre 3 experimentos com métricas diferentes e veja a comparação — o resto do MLOps é extensão natural.</div>`
    },
    {
      id: 'mpl-2', title: 'Deploy, monitoramento e retraining', minutes: 13,
      videoSearch: 'mlops deploy monitoramento drift',
      content: `
<h2>Formas de servir um modelo</h2>
<pre>API REST (online):
  FastAPI + modelo carregado em memória
  → predição em ms por request (fraude, busca)
BATCH (offline):
  pipeline noturno pontua toda a base
  → recomendação, score de crédito, mailing
EDGE:
  modelo convertido (ONNX/TFLite/TensorRT)
  → dispositivo/celular (sem rede, privacidade)
STREAMING:
  evento → feature → predição → ação (real-time)</pre>
<h2>Container e orquestração</h2>
<pre>Docker: modelo + dependências + código (reprodutível)
Kubernetes: escala, rollout gradual, rollback
  (curso de DevOps da Academy = base)
Serverless: Lambda/Cloud Run para volume variável
  (cold start: cuidado com modelos grandes)
A/B test de modelo: 5% tráfego para o novo,
  compara métricas antes de promover</pre>
<h2>Monitoramento: o modelo está VIVO?</h2>
<pre>Dados de entrada (drift):
  distribuição das features mudou? (PSI/KS test)
  "cliente médio gasto R$ 200 → R$ 800" = outlier?
    ou mudança de público?
Performance (decay):
  métricas em produção &lt; holdout? dados de saída
    rotulados manualmente/amostra
Sistema:
  latência p99, taxa de erro, throughput
  (Prometheus + Grafana)</pre>
<h2>Drift: os dois vilões</h2>
<pre>DATA DRIFT: P(X) muda (público/comportamento)
CONCEPT DRIFT: P(Y|X) muda (relação quebra)
  → "black friday muda o que é padrão"
  → modelo treinado em 2019 erra em 2026

Resposta: alertas → retraining agendado ou
  sob demanda → novo modelo passa por teste
  → promote via registry (nunca hot-swap!)</pre>
<h2>Retraining automatizado</h2>
<pre>gatilhos: drift detector / calendário / métrica
pipeline: dados novos → features → treino →
  avaliação vs champion → promote? → deploy
humano no loop: promoção crítica exige aprovação
  (shadow deploy: modelo novo roda em paralelo
   sem servir, compara com champion por dias)</pre>
<h2>Carreira MLOps</h2>
<p>MLOps Engineer: R$ 12-30k (escassez real). Perfil: dev com noção de ML (ou ML com noção de dev). Stack: Python + Docker + k8s + MLflow + airflow + cloud. Certificação: AWS ML Specialty / Azure ML / Google ML Eng.</p>
<div class="tip">💡 Projeto completo de portfólio: API de predição de churn (dataset telecom público) com FastAPI + Docker + MLflow tracking + teste de drift simples. README com arquitetura = entrevista destravada.</div>`
    }
  ]
},
{
  id: 'malware', name: 'Análise de Malware', icon: '🦠', tag: '120 aulas · 240 dias', category: 'Segurança', duration: '240 dias',
  desc: 'Dissecar ameaças como profissional: análise estática, dinâmica, IOCs e threat intelligence.',
  lessons: [
    {
      id: 'mwa-1', title: 'Fundamentos: tipos de malware e análise estática', minutes: 15,
      videoSearch: 'analise malware estatica curso',
      content: `
<h2>O ecossistema das ameaças</h2>
<pre>RANSOMWARE: criptografa e pede resgate (WannaCry, LockBit)
TROJAN: se disfarça de software legítimo
ROOTKIT: esconde presença no sistema
SPYWARE/Stalkerware: monitora vítimas (casos Pegasus documentados)
WORM: se replica em rede (não precisa de host)
BOTNET: exército de máquinas zumbis (Mirai)
BACKDOOR: acesso remoto secreto
ADWARE: propaganda forçada + dados de navegação
Packers/criptadores: ofuscam a análise</pre>
<h2>Análise ESTÁTICA: sem executar</h2>
<pre>Hash: MD5/SHA256 → consulta VirusTotal/OTX
  (já conhecido? quantos AVs detectam?)
Strings: texto embutido (URLs, caminhos, chaves)
  strings -n 8 malware.exe | grep -i http
Metadados: compilador, packer, timestamp
  (Detect It Easy / PE-bear para Windows)
Análise de PE: imports (o que a API chama?),
  seções suspeitas, overlay
  → importa CryptGenRandom + VirtualAllocEx +
    WriteProcessMemory = red flag IMEDIATA
Packer/obfuscação: entropia alta de seção =
  provavelmente empacotado (UPX, Themida)</pre>
<h2>Ferramentas do analyst</h2>
<ul>
<li><strong>VirusTotal:</strong> triagem inicial (não confie cegamente — amostra privada?)</li>
<li><strong>PEstudio/DIE:</strong> inspeção de executáveis Windows</li>
<li><strong>objdump/radare2/Ghidra:</strong> disassembler/decompilador (GRÁTIS da NSA)</li>
<li><strong>strings, file, binwalk:</strong> Linux forensics básicos</li>
<li><strong>capa (Mandiant):</strong> classifica capacidades do binário automaticamente</li>
</ul>
<h2>IOCs: as munições do defense</h2>
<pre>Indicators of Compromise:
  - hashes de arquivos maliciosos
  - IPs/domínios de C2
  - padrões de registry/filesystem
  - User-Agents, mutexes
Formato: STIX/TAXII (padrão de troca)
  → alimenta firewall/EDR/SIEM da equipe</pre>
<h2>Segurança do LABORATÓRIO (crítico)</h2>
<ol>
<li>VM ISOLADA (sem rede bridge, snapshot antes de cada análise)</li>
<li>Nunca analyze em máquina com dados reais/suas contas</li>
<li>Host-only network + simuladores (INetSim, FakeNet) para ver C2 sem internet real</li>
<li>Cuidado com malware que detecta VM (check de CPU/mac/ process) — use sandboxes dedicated (Any.Run, Joe, Hybrid Analysis)</li>
</ol>
<div class="tip">💡 Labs grátis: TryHackMe (trilha "Malware Analysis"), HackTheBox (Sherlocks), Malware-Traffic-Analysis.net (PCAPs reais de infecções documentadas). Nunca baixe malware vivo sem lab isolado — esse é o erro nº 1 de iniciantes.</div>`
    },
    {
      id: 'mwa-2', title: 'Análise dinâmica: comportamento em ação', minutes: 14,
      videoSearch: 'analise dinamica malware sandbox procmon',
      content: `
<h2>Análise DINÂMICA: observar executando</h2>
<pre>Ambiente: VM isolada + snapshot + monitoração
Ferramentas Windows:
  Process Monitor (ProcMon): filesystem, registry,
    rede — TODOS os eventos do processo
  Process Explorer: árvore de processos, handles,
    assinaturas de DLL
  Regshot: snapshot antes/depois (o que mudou?)
  Wireshark: tráfego de rede (C2, exfiltração)
  x64dbg/Immunity: debugger (análise avançada)

Linux: strace, auditd, tcpdump, sandbox CAPE</pre>
<h2>O que observar (comportamento típico)</h2>
<pre>PERSISTÊNCIA:
  registry Run keys, scheduled tasks, serviços,
    arquivos em Startup, boot sector
C2 (command &amp; control):
  DNS estranho, beaconing regular (mesmo tamanho
    de pacote a cada X min), domínio DGA
COLETA:
  acessa documentos, screenshots, keylogging,
    clipboard, credenciais do browser
IMPACTO:
  criptografia em massa de arquivos + extensão
    nova + ransom note = RANSOMWARE confirmado</pre>
<h2>Sandbox automation</h2>
<pre>CAPEv2: sandbox open source completo (relatórios
  de comportamento, configs extraídas, YARA)
Hybrid Analysis / ANY.RUN: cloud grátis (trial)
  → sobe amostra, receive report pronto
Joe Sandbox: enterprise
Automação: suba amostra → espere 5-10 min →
  leia report → extraia IOCs → publique na equipe</pre>
<h2>Análise de memória (avançado)</h2>
<pre>Malware fileless (living off the land):
  executa em memória, não deixa arquivo
Volatility: extraia processos, conexões, injeções
  de DLL, strings da RAM
  → cmdlines revelam ofuscação base64/PowerShell</pre>
<h2>Threat intelligence: do arquivo ao contexto</h2>
<pre>Quem assina? (grupo APT? ransomware-as-a-service?)
Quando surgiu? (first seen em qual intel?)
Infraestrutura: C2 compartilhado = campanha
  → MISP: plataforma de troca de IOCs entre equipes
MITRE ATT&amp;CK: mapeie técnicas observadas
  (T1055 process injection, T1071 app layer protocol)</pre>
<div class="tip">💡 Fluxo profissional: triagem (VT+estática) → detonização em sandbox isolado → extração de IOCs → publicação para a blue team → mapeamento ATT&amp;CK → relatório. Cada amostra analisada vira conhecimento coletivo.</div>`
    },
    {
      id: 'mwa-3', title: 'YARA, engenharia reversa e carreira', minutes: 14,
      videoSearch: 'yara rules reverse engineering carreira',
      content: `
<h2>YARA: o "grep" do mundo malware</h2>
<pre>rule Ransomer_X {
    meta:
        description = "Detecta família X"
        author = "equipe"
    strings:
        $s1 = "random_string_da_malware"
        $s2 = { 8B 55 08 74 24 }  // bytes
        $url = "http://c2-malicioso.com" nocase
    condition:
        any of them
}</pre>
<ul>
<li>Assinaturas: strings, bytes, hex patterns</li>
<li>Condições lógicas: any/all/of, contagem, tamanho</li>
<li>YARA-Rules (Yara rules oficiais), Kaspersky/
  Mandiant/Fortinet publicam regras gratuitas</li>
<li>Uso: varredura de discos, redes, sandboxes,
  caça proativa (hunt) com regras da comunidade</li>
</ul>
<h2>Engenharia reversa: o nível profundo</h2>
<pre>Ghidra (NSA, grátis): descompila binário →
  pseudocódigo C legível
  → entenda a lógica sem montar
x64dbg: debugger interativo (breakpoints,
  registro, memória — crackmes legais para treinar)
IDA Pro: padrão industrial (caro; Ghidra cobre 80%)
Crackmes.one: desafios legais de reversa
  (o "gym" da engenharia reversia)</pre>
<h2>Live analysis de ransomware</h2>
<ol>
<li>Snapshot ANTES da detonação</li>
<li>Detone com ProcMon+Wireshark+Regshot gravando</li>
<li>Identifique: extensão nova, ransom note, chaves
  de registry alteradas, domínios C2</li>
<li>Extraia IOCs e publique (comunidade anti-ransom:
  NO MORE RANSOM, ID Ransomware para identificar família)</li>
<li>Decriptador: alguns têm falha (Key decryptor
  da Emsisoft/AVT publicam chaves mestres)</li>
</ol>
<h2>Carreira em malware analysis</h2>
<pre>ENTRY: SOC/IR analyst com curiosidade (6-12 meses)
  → certificações: CompTIA Security+, eJPT
MID: malware analyst (GCIW (SANS), CompTIA CySA+, BTL1)
SENIOR: threat researcher/reverse engineer
  → OSCP não é o foco aqui: GCIW, GREM,
    e portfólio de análises publicadas
Salário: R$ 10-25k CLT; internacional remoto
  USD 80-150k (escassez GLOBAL de analistas)</pre>
<div class="tip">💡 Caminho gratuito de excelência: TryHackMe (SOC→Malware) + Malware-Traffic-Analysis.net + comunidade OPCVX/Discord de analysts + publicar 1 análise por mês (blog/GitHub). Portfólio público de análises = a única credencial que importa na área.</div>`
    }
  ]
},
{
  id: 'osint', name: 'OSINT & Investigações Digitais', icon: '🔎', tag: '120 aulas · 240 dias', category: 'Segurança', duration: '240 dias',
  desc: 'Inteligência de fontes abertas: rastreamento, verificação, geoativa e investigations éticas.',
  lessons: [
    {
      id: 'osi-1', title: 'OSINT básico: as ferramentas do ofício', minutes: 14,
      videoSearch: 'osint investigacao fontes abertas curso',
      content: `
<h2>O que é OSINT</h2>
<p>Open Source Intelligence: coletar e correlacionar informação de fontes PÚBLICAS (redes sociais, sites, bancos de dados, metadados, dark web) para responder perguntas. Usado por: jornalistas, forenses, polícias, inteligência, equipe de segurança (recon de pentest) e qualquer um que precise VERIFICAR algo.</p>
<h2>Os pilares da pesquisa</h2>
<ol>
<li><strong>Defina a pergunta:</strong> "essa pessoa é quem diz ser?" &gt; "Pesquisar fulano"</li>
<li><strong>Comece pelo óbvio:</strong> nome, email, telefone, @username, foto, placa, documento</li>
<li><strong>Correlacione:</strong> cada fonte confirma/refuta a outra (nunca confie em 1 só)</li>
<li><strong>Documente:</strong> screenshot + URL + data (evidência OSINT precisa de cadeia)</li>
</ol>
<h2>Ferramentas essenciais</h2>
<pre>PESSOAS: namechk (username em 300 redes),
  socialbearing, whatsmyname
EMAIL: holehe, haveibeenpwned (vazamentos),
  email-format search
FOTO: Google Images reverse, TinEye, Yandex
  (Yandex é IMPACÁVEL em rostos), PimEyes (cuidado:
  uso ético/legal)
DOMÍNIOS/INFRA: whois, dig, crt.sh (certificados
  revelam subdomínios), Shodan/Censys (dispositivos
  expostos), Wayback Machine (site do passado!)
GEOLOCALIZAÇÃO: geoguessr-style — sombras, placas,
  arquitetura, vegetação, postes, tom de solo
REDES: Twitter/X advanced search, Reddit, Telegram
  (busca pública), Facebook Graph Search (limitado)
DADOS ABERTOS: ReceitaWS (CNPJ), escavador,
  diários oficiais, INPC/IBGE, cartórios online</pre>
<h2>Google Fu: o superpoder subestimado</h2>
<pre>site:linkedin.com/in "nome da pessoa" "cidade"
filetype:pdf "nome" currículo
intitle: "residential proxy" — erros de gente
"@" gmail.com OR outlook.com — emails públicos
related:nytimes.com — sites parecidos
inurl:login site:.gov.br — exposição gov
cache: / after:2026-01-01 before:2026-06-01</pre>
<h2>Verificação de mídia (fake ou real?)</h2>
<ol>
<li>Procure a imagem na fonte ORIGINAL (reverse)</li>
<li>Verifique metadata (EXIF: câmera, GPS sometimes)</li>
<li>Cruze data/local com eventos sabidos (inundações,
  shows, notícias do dia naquele lugar)</li>
<li>Ferramentas: InVID, NewsVerify, Amp(nte)
  (análise de frames de vídeo)</li>
</ol>
<div class="tip">💡 Ética e legal (Brasil): OSINT usa fontes PÚBLICAS — mas perfil fechado não vira público "esmiuçando" técnica. LGPD: dados pessoais têm finalidade; uso para perseguição/assédio é crime. Investigador sécio documenta, não expõe.</div>`
    },
    {
      id: 'osi-2', title: 'Casos reais, geolocalização e workflow profissional', minutes: 13,
      videoSearch: 'geolocalizacao osint caso real workflow',
      content: `
<h2>O workflow profissional (o processo BTK... ou melhor: a rotina real)</h2>
<pre>1. TRIAGEM: o que já se sabe? (briefing)
2. HIPÓTESES: o que explicaria os fatos?
   (confirmação E refutação — evite viés de
   confirmação: procure ativamente o CONTRÁRIO)
3. COLETA sistemática (fontes primárias &gt; agregadores)
4. CORRELAÇÃO: cada fato tem ≥2 fontes independentes?
5. SÍNTESE: linha do tempo + mapa de relações
6. RELATÓRIO: conclusão + evidências anexadas +
   limitações declaradas (o que NÃO foi possível provar)</pre>
<h2>Geolocalização: técnica avançada</h2>
<pre>Elementos que revelam LOCAL:
  - Placas de rua/transitárias (formato por país/cidade)
  - Arquitetura + materiais regionais
  - Vegetação (clima!) e tipo de solo
  - Sombras (posição do sol → latitude/hora)
  - Tom azul do céu, horizontal do horizonte
  - Postes, lixeiras, hidrantes (padrões municipais)
  - Letreiros de lojas/bancos/bandeiras
  - Pássaros/animais (bio-regionaismo)
  - Sinal de celular (MCC/MNC em metadados)
Prática: geoguessr treina o olho; depois aplique
  em foto REAL postada publicamente (com ética)</pre>
<h2>Casos que definiram a área</h2>
<ul>
<li><strong>Journalism teams:</strong> verification de guerra (Ucrânia, Síria) — OSINT salvou vidas e expondo atrocidades</li>
<li><strong>Bellingcat:</strong> MH17 — rastreamento de míssil via OSINT + metadados; o caso que provou o método</li>
<li><strong>Forense policial:</strong> elencações criminais por username cruzado</li>
<li><strong>Corporativo:</strong> due diligence de sócios, fraude de seguro (foto de "desastre" com EXIF de 2019)</li>
</ul>
<h2>Ferramentas de workflow</h2>
<pre>Maltego: grafo de relações (visual)
SpiderFoot: automação de OSINT (agressivo — use com cuidado)
Epieverything: browser que revela metadados de links
Metagoofil: extrai metadados de documentos públicos
JPFingle... (OSINT framework): correlação simples
Planilha/Notion: a ferramenta mais subestimada
  (planilha/Notion: organização > ferramenta sofisticada)</pre>
<h2>Carreira aplicada</h2>
<ul>
<li>Journalism verification (agências, TV, independents)</li>
<li>Intelligence corporativa (due diligence, fraude)</li>
<li>Security: recon de pentest (curso Red Team da Academy)</li>
<li>Forense digital/judiciário (perito)</li>
<li>NGO/journalism investigativo (prêmio internacional)</li>
</ul>
<div class="tip">💡 Comece HOJE: pegue uma foto pública qualquer e tente geolocalizar (5 elementos). Depois cruze um username em 3 redes sem usar ferramenta paga. OSINT é prática deliberada — 30 min/dia por 1 mês e seu "olho de investigator" evolui visivelmente.</div>`
    }
  ]
},
{
  id: 'cloud-security', name: 'Cloud Security', icon: '☁️', tag: '120 aulas · 240 dias', category: 'Segurança', duration: '240 dias',
  desc: 'Proteger o que roda na nuvem: IAM, redes, containers, conformidade e os breaches que mais acontecem.',
  lessons: [
    {
      id: 'clx-1', title: 'O vetor de ataque cloud e IAM', minutes: 14,
      videoSearch: 'cloud security aws azure iam curso',
      content: `
<h2>Por que cloud é um alvo diferente</h2>
<pre>Não é "servidor em datacenter remoto":
  - API pública para TUDO (console, SDK, CLI)
  - Credenciais = controle total (sem física envolvida)
  - Configuração é o código (erros em escala)
  - Multi-tenant: seu vizinho de infra é problema seu
  - Shared responsibility model (nuvem protege a
    nuvem; VOCÊ protege DENTRO dela)</pre>
<h2>O shared responsibility model (decore)</h2>
<pre>NUVEM protege: datacenter, hardware, rede física,
  hipervisor (AWS/GCP/Azure)
VOCÊ protege: dados, IAM (quem acessa o quê),
  configuração (buckets, portas, criptografia),
  sistema operacional (em IaaS), app, rede virtual

⚠ A maioria dos breaches cloud é CONFIGURAÇÃO do
  cliente, não hack da nuvem. Bucket S3 aberto =
  culpa sua (e há escândalos documentados).</pre>
<h2>IAM: o novo perímetro</h2>
<pre>Regras de ouro:
  1. Root/conta principal: MFA + NÃO usar no dia a dia
  2. Menor privilégio: role/política só com o necessário
     (s3:GetObject em ESSE bucket, não s3:* em tudo)
  3. Credenciais de longo prazo = dívida:
     prefira role temporária (STS), identity provider
     federado (SSO com AD/Okta)
  4. Access keys: rotação automática, varredura de
     keys commitadas (GitHub secret scanning, GitGuardian)
  5. Revisão trimestral: quem ainda precisa do quê?
     (access review — o auditor sempre pergunta)</pre>
<h2>Os 5 breaches cloud clássicos</h2>
<ol>
<li><strong>Storage aberto:</strong> S3/blob público com dados
   (CapitaOne... Capital One foi via IAM mal config +
   SSRF no WAF — R$ 80M em multa)</li>
<li><strong>Keys vazadas:</strong> GitHub commit com access key
   → bot varre em MINUTOS (o clássico da automação)</li>
<li><strong>Metadados SSRF:</strong> app vulnerável expõe
   169.254.169.254 → credenciais da instância</li>
<li><strong>Permissões excessivas:</strong> lambda com
   admin → RCE = conta inteira</li>
<li><strong>K8s exposto:</strong> API server sem auth na
   internet (Etcd aberto = todos os secrets)</li>
</ol>
<div class="tip">💡 Ferramenta que muda jogo: Cloud Security Posture Management (CSPM) — Prowler (open source, AWS/Azure/GCP/K8s), ScoutSuite, ou nativos (AWS Security Hub, GuardDuty). Roda Prowler no seu account HOJE: relatório de misconfigurations em 10 minutos.</div>`
    },
    {
      id: 'clx-2', title: 'Redes cloud, containers e conformidade', minutes: 13,
      videoSearch: 'kubernetes security cloud network vpc compliance',
      content: `
<h2>Rede virtual: o castelo de cartas</h2>
<pre>VPC/VNet: segmente por ambiente (dev/staging/prod)
  e por criticidade (público/interno/dados)
Security Groups (instance): allowlist por porta+origem
  → deny-all default + allow explícito (nunca 0.0.0.0/0
    em porta de admin!)
NACLS/subnets: segunda camada (defense in depth)
Private endpoints: serviço NUNCA precisa de IP público
  para falar com outro serviço (VPC endpoints)
VPN/Tunnel: acesso administrativo via bastion/SSM,
  nunca SSH aberto na internet (scans diários acham porta 22 aberta = tentativas em segundos)</pre>
<h2>Containers e Kubernetes</h2>
<pre>Imagens: scan (Trivy), base mínima (distroless),
  signed (cosign), registry privado
Runtime:
  - Pod Security Standards (restricted profile)
  - non-root + read-only rootfs + drop capabilities
  - seccomp/AppArmor: bloqueie chamadas perigosas
  - gVisor/Kata para multi-tenant real
Rede K8s: NetworkPolicy deny-all por default
  (namespace isolation — o "zero trust" k8s)
Secrets:External Secrets/Vault, NUNCA em texto no yaml (use sealed secrets
  ou secret manager)</pre>
<h2>Observabilidade de segurança</h2>
<pre>CloudTrail/Audit logs: TODA chamada de API
  → alertas: root login, IAM change, bucket
    policy change, key creation
GuardDuty/Defender: ameaças conhecidas + anomaly
Flow logs: tráfego rede (exfil para IP estranho)
  → centralize (SIEM — curso Blue Team)
  → retenção: 90 dias+ (forense exige histórico)</pre>
<h2>Conformidade: o mapa</h2>
<pre>LGPD: dados pessoais na cloud → base legal,
  DPO, RIPD, contrato com operador (DPA)
ISO 27001: SGSI (controles A.5-8 cloud específico)
SOC 2: US market (type I/II — auditado)
PCI-DSS: cartão (segmentação é o coração)
  → frameworks viram checklist técnico:
    CIS Benchmarks (cloud, k8s) = o "gabarito"
    prático que todo auditor usa</pre>
<h2>FinOps de segurança (bônus real)</h2>
<ul>
<li>Recursos órfãos = superfície + custo (snapshot de 2019 ninguém usa)</li>
<li>Tagging obrigatório (owner, env, criticidade)</li>
<li>Automação de segurança: IaC scan (tfsec/Checkov) no
  PR — misconfiguration morre antes do deploy</li>
</ul>
<div class="tip">💡 Certificações cloud security que pagam: AWS Security Specialty, Azure SC-100, e o CIS Benchmark como estudo. Combine: DevOps + Segurança + Cloud = o profissional mais disputado de 2026 (R$ 15-35k).</div>`
    }
  ]
},
{
  id: 'lgpd', name: 'LGPD & Proteção de Dados', icon: '⚖️', tag: '120 aulas · 240 dias', category: 'Negócios', duration: '240 dias',
  desc: 'A lei que transforma dados em responsabilidade: princípios, papéis, sanções e conformidade na prática.',
  lessons: [
    {
      id: 'lgp-1', title: 'LGPD: princípios, dados e os direitos do titular', minutes: 14,
      videoSearch: 'lgpd curso basica proteção dados',
      content: `
<h2>O que é a LGPD</h2>
<p>Lei Geral de Proteção de Dados (Lei 13.709/2018, em vigor total desde 2023): como os dados pessoais de brasileiros são coletados, usados, guardados e excluídos. Inspirada no GDPR europeu, aplicada por toda organização que trata dados no Brasil (ou de brasileiros, no mundo).</p>
<h2>Conceitos fundamentais</h2>
<pre>DADO PESSOAL: informação que identifica pessoa
  (nome, CPF, email, telefone, foto, localização,
   dados de saúde, biométricos...)
DADO SENSÍVEL: raça, religião, política, saúde,
  sexualidade, biometria, genético → PROTEÇÃO
  REDOBRADA (base legal específica!)
TITULAR: a pessoa a quem os dados se referem
TRATAMENTO: qualquer operação (coletar, armazenar,
  compartilhar, excluir — tudo é tratamento)
CONTROLADOR: decide FINALIDADE (quem usa os dados)
OPERADOR: trata em nome do controlador (ex: SaaS)</pre>
<h2>Os 10 princípios (art. 6º)</h2>
<ol>
<li>Finalidade: propósito legítimo e específico</li>
<li>Adequação: conexão com a finalidade</li>
<li>Necessidade: mínimo necessário (minimização)</li>
<li>Liberdade: consentimento sem surpresas</li>
<li>Transparência: informação clara ao titular</li>
<li>Qualidade: dados exatos, atualizados</li>
<li>Transparência (accountability): responsabilidade
   e prestação de contas</li>
<li>Não discriminação</li>
<li>Defesa do titular</li>
</ol>
<h2>Bases legais (as 10 — nem só consentimento)</h2>
<pre>CONSENTIMENTO: granular, destacado, fácil revogar
LEGITIMO INTERESSE: equilibrado com direitos
CUMPRIMENTO DE OBRIGAÇÃO: fiscal, trabalhista
PROTEÇÃO DA VIDA: emergência saúde
TUTELA DA SAÚDE: por profissional
RESEARCH: anonimizado ou consentimento
  (estudos com dados)
...

⚠ Erro clássico: achar que TUDO precisa de
  consentimento — folha de pagamento usa
  "obrigação legal", não consentimento.</pre>
<h2>Direitos do titular (o que o usuário pode pedir)</h2>
<ol>
<li>Acesso: "quais dados vocês têm de mim?"</li>
<li>Correção: dado errado → corrigir</li>
<li>Anonimização/eliminação: apagar (salvo
  obrigação legal de guarda)</li>
<li>Portabilidade: leva seus dados (formato interoperável)</li>
<li>Informação sobre compartilhamento</li>
<li>Revogação de consentimento</li>
</ol>
<p>Prazo de resposta: 15 dias (boa prática do mercado).
Canal oficial: encarregado (DPO) identificável
no site — OBRIGATÓRIO para a maioria das empresas.</p>
<div class="tip">💡 Autoavaliação rápida: sua empresa/projeto coleta dados? Tem política de privacidade visível? Sabe BASE LEGAL de cada coleta? Tem canal do titular? Se alguma resposta é "não" — você tem um passivo legal. O curso inteiro é o mapa para resolver.</div>`
    },
    {
      id: 'lgp-2', title: 'Conformidade na prática: ANPD, sanções e RIPD', minutes: 13,
      videoSearch: 'anpd fiscalizacao sancoes ripd compliance',
      content: `
<h2>A ANPD: quem manda</h2>
<pre>Autoridade Nacional de Proteção de Dados:
  regulamenta, fiscaliza, sanciona
  (autarquia federal desde 2022, pleno desde então)
Publica: guias, normas, decisões de sanção
  → acompanhe as comunicações oficiais (site gov)</pre>
<h2>Sanções (a dor real)</h2>
<pre>Multa: até 2% do faturamento Brasil
  (limitada a R$ 50M por infração)
Multas diárias, publicidade da infração
  (vergonha = dano reputacional maior)
Suspensão da atividade de tratamento
  (parar de operar = o núcleo do negócio)
⚠ Casos públicos já mostram: pequena empresa
  também é sancionada (dado vazado sem
  providência = agravante)</pre>
<h2>RIPD: o documento que salva</h2>
<pre>Relatório de Impacto à Proteção de Dados:
  quando tratar dados pode gerar RISCO aos titulares
  (saúde, biometria, perfil comportamental,
   crianças, grandes volumes)

Estrutura:
  1. descrição do tratamento (finalidade, dados,
     sistema, prazo)
  2. riscos identificados (acesso indevido, vazamento,
     discriminação por perfil)
  3. medidas mitigadoras (criptografia, controle
     acesso, anonimização, treinamento)
  4. assinatura do encarregado + responsável

O ANPD publicou guia com template — use.</pre>
<h2>Programa de conformidade (o roadmap)</h2>
<ol>
<li><strong>Inventário de dados:</strong> o que existe,
   onde, por quê, por quanto tempo (ROPA —
   registro das operações)</li>
<li><strong>Base legal por tratamento:</strong> mapeie
   cada coleta</li>
<li><strong>Política de privacidade:</strong> clara,
   acessível, atualizada (e em português simples)</li>
<li><strong>Canal do titular + DPO:</strong> respostas
   em prazo, registrado</li>
<li><strong>Contratos com operadores:</strong> DPA
   (Data Processing Agreement) com TODO fornecedor
   que toca dado (cloud, e-mail marketing, CRM)</li>
<li><strong>Segurança técnica:</strong> criptografia,
   controle acesso, logs (a LGPD EXIGE segurança —
   art. 46)</li>
<li><strong>Plano de resposta a incidentes:</strong>
   vazamento → notificar ANPD e titulares em
   prazo razoável</li>
<li><strong>Treinamento:</strong> equipe sabe o que
   pode/não pode fazer com dado</li>
</ol>
<h2>Carreira em privacy</h2>
<pre>DPO/Encarregado: R$ 8-25k (contratação ou externa)
Analista de privacidade: R$ 4-12k
Advogado/consultor digital: mercado em alta
  (cada startup, e-commerce, healthtech e fintech
   PRECISA — obrigação legal, não opcional)
Certificações: CIPP/E (IAPP), CIPM,
  CDPSE — as credenciais internacionais da área</pre>
<div class="tip">💡 A LGPD virou requirement de contrato B2B: grandes empresas AUDITAM fornecedoras. Empresa "adequada à LGPD" fecha contrato que a concorrente não fecha — privacidade é vantagem comercial, não só defesa.</div>`
    }
  ]
},
{
  id: 'espanhol', name: 'Espanhol — do Zero ao Fluente', icon: '🇪🇸', tag: '120 aulas · 240 dias', category: 'Idiomas', duration: '240 dias',
  desc: 'O idioma vizinho do Brasil: 600M de falantes, gramática transparente e aprendizado acelerado.',
  lessons: [
    {
      id: 'esp-1', title: 'Pronúncia e as primeiras 500 palavras', minutes: 14,
      videoSearch: 'espanhol para brasileiros curso basico',
      content: `
<h2>A vantagem brasileira</h2>
<p>Portuguentes entendem ~60% do espanhol falado (compreensão passiva). O desafio NÃO é entender — é FALAR semportuguês... sem portunhol e não ser entendido. Pronúncia correta destrava metade do caminho.</p>
<h2>Pronúncia: as 10 regras que corrigem o sotaque</h2>
<pre>1. VOGAIS: sempre puras (a é "á" curto, nunca "ê")
   "café" = ca-FÉ (sem ditongo!)
2. J = "R" forte (gouvelar): "jugar" = ju-GAR
3. GV no início: "hierv..." — "hermoso" = ER-moso
4. LL = "ya": "llamar" = YA-mar
5. Ñ = "nh": "mañana" = MA-nya
6. C (antes de e/i) e Z = em Espanha "th" (distinción);
   na América "s": "gracias" = GRASias/GRATHias
7. H = MUDA: "hablar" = a-BLAR
8. RR = vibrada múltipla: "perro" ≠ "pero"
9. B e V = mesmo som (b branda entre Vogais: "ave")
10. Ditongos: espanhol TEM mais ditongos que pt —
    "ei" "ai" "oi" soam JUNTOS</pre>
<h2>Falsos cognatos (os que traem)</h2>
<pre>embarrassed = avergonzado (não "embaraçada")
  "embaraçada" = confundida (confundido)
exito = sucesso | éxito (com acento)
oficina (ES) = escritório em PT
  (e "taller" em ES = oficina mecânica em PT)
cesta = cesto/basket; "cesta de lixo" = lixeira
lengua = língua (idioma ou anatomia)
sopa = sopa | pero = MAS
lapiz = lápis | sala = SALA | carpeta = PASTA</pre>
<h2>Os 100 verbos... as 50 palavras que resolvem</h2>
<pre>ser/estar (dois "ser"!) → lição 2
eu: yo | você: tú/usted | ele/ela: él/ella
nós: nosotros | vocês: vosotros (Espanha)/ustedes
coisas: cosa | gente: gente | tempo: tiempo
muito: mucho | pouco: poco | agora: ahora
aqui: aquí | lá: allí | também: también
mas: pero | porque: porque | quando: cuando
falar: hablar | querer: querer | poder: poder
ir: ir | fazer: hacer | ver: ver | saber: saber</pre>
<h2>Imersão desde a semana 1</h2>
<ul>
<li>Séries espanholas com áudio ORIGINAL (não dublado): "La Casa de Papel", "Élite", notícias (RTVE)</li>
<li>Música: reggaeton, pop latino (letras em sites de letra)</li>
<li>Podcasts: "Notes in Spanish", "Español con Juan" (grátis, níveis)</li>
<li>Celular em espanhol (vocabulário de interface grátis)</li>
</ul>
<div class="tip">💡 Exercício diário de 10 min: leia 1 notícia em espanhol (El País, BBC Mundo) em voz alta. A pronúncia melhora com MUSCULATURA — falar em voz alta é treino físico, não intelectual.</div>`
    },
    {
      id: 'esp-2', title: 'Gramática essencial: ser vs estar e tempos', minutes: 14,
      videoSearch: 'gramatica espanhol ser estar conjugacion',
      content: `
<h2>SER vs ESTAR: os dois "ser" (a alma do espanhol)</h2>
<pre>SER = essência (o que a coisa É)
  Profissão: Soy médico
  Origem: Soy de Brasil
  Característica: La casa es grande
  Hora: Son las tres
  Material: La mesa es de madera

ESTAR = estado (o que a coisa ESTÁ, temporário)
  Estado: Estoy cansado
  Local: Estoy en casa
  Condição: La puerta está abierta
  Clima: Está frío hoy

Mnemônico: SER = permanente/essência;
  ESTAR = posição/estado (P de posição, E de estar)
⚠ Adjetivo muda de sentido:
  es listo = é inteligente | está listo = está pronto
  es rico = é rico | está rico = está delicioso
  es malo = é mau | está malo = está doente</pre>
<h2>Presente: a conjugação regular</h2>
<pre>-AR (hablar): o, as, a, amos, áis, an
  hablo, hablas, habla, hablamos, habláis, hablan
-ER (comer): o, es, e, emos, éis, en
  como, comes, come, comemos, coméis, comen
-IR (vivir): o, es, e, imos, ís, en
  vivo, vives, vive, vivimos, vivís, viven

IRREGULARES que resolvem tudo (na prática):
  ser (soy, eres, es...), estar (estoy, estás...),
  ir (voy, vas...), tener (tengo, tienes...),
  hacer (hago, haces...), poder (puedo, puedes...
  O&gt;UE!), querer (quiero, quieres... e&gt;IE),
  saber (sé, sabes...), ver (veo, ves...)</pre>
<h2>Pretérito: passado que você vai usar amanhã</h2>
<pre>CONCEITO: ação concluída ("ontem", "ya", "el año pasado")
-hAR: é, iste, ió, imos, isteis, ieron
  hablé, hablaste, habló, hablamos, hablasteis, hablaron
-CER/-IR: í, iste, ió, imos, isteis, ieron
  comí, comiste, comió, comimos, comisteis, comieron

Irregulares (grupos):
  ter/tener: tuve, tuviste, tuvo...
  ser/ir: fui, fuiste, fue... (MESMO!)
  estar: estuve, estuviste...
  hacer: hice, hiciste... (c→qu no "hi")
  poder: pude | querer: quise | saber: supe
  decir: dije | venir: vine | poner: puse</pre>
<h2>Futuro e condicional (regra de OURO: infinitivo!)</h2>
<pre>FUTURO: infinitivo + é, ás, á, emos, éis, án
  hablaré, comerás, vivirá...
  (irregular: tendré, podré, diré, haré, podría)
CONDICIONAL: infinitivo + ía, ías, ía, íamos...
  hablaría, comerías... "Eu falaria..."
  (irregular: tendría, podría, diría, haría)</pre>
<h2>Por que "por que/porque/por qué/por quê" confunde</h2>
<pre>por qué = pergunta (no início/fim)
porque = resposta (porque = because)
por que = "por qual" / "por que motivo"
por quê = antes de pontuação
(exatamente como os "porquês" do português —
você JÁ SABE isso, só troque a pronúncia)</pre>
<div class="tip">💡 Método de estudo que funciona para brasileiros: 70% input (séries, música, leitura) + 30% output (falar sozinho, shadowing, tandem... LangTalk/HelloTalk com nativos). Gramática só o essencial — a imersão faz o resto.</div>`
    },
    {
      id: 'esp-3', title: 'Conversação, subjuntivo e mundo hispanofalante', minutes: 14,
      videoSearch: 'subjuntivo espanhol conversacion',
      content: `
<h2>O subjuntivo: o famoso "monstro"</h2>
<pre>É só isso: "querer que EU faça" vs "EU faço".
Indicativo = fato; Subjuntivo = hipotese...
  hipotético/desejo/dúvida/emoção.

Formação: vai para a outra vogal do presente "yo"
  HABLARO → hable, hables, hable...
  COMER → coma, comas...
  VIVIR → viva, vivas...
  (irregulares: tengo→tenga, sea, sé, vaya,
   haya, esté... — decore os 6 essenciais)

GATILHOS que disparam subjuntivo (WEIRDO):
  Wishes (queria que...), Emotions (me alegra que...),
  Impersonal (es importante que...), Recomendation
  (recomiendo que...), Doubt (dudo que...), Ojalá
  (ojalá llueva = "dx Deus chova")

Ojalá + subjuntivo = a frase mais espanhola
  de todas. Use com frequência.</pre>
<h2>Conversação: frases prontas que soam nativo</h2>
<pre>¿Qué tal? / ¿Cómo va? — e aí?
¡Qué guay! (Espanha) / ¡Qué chévere! (LATAM) — massa!
¿Me explicas? — explica?
La verdad es que... — a verdade é que...
O sea... — ou seja...
Bueno... — bom... (muleta universal)
¡Ya veo! — já entendi!
¿Ond...? / ¿De dónde...? — de onde...
De nada / No hay de qué — de nada
¡Qué fuerte! — que brutal!
Estoy harto/a — estou saturado
¿Tienes hora? — tem horas? (relógio)
hace un rato — há um tempo</pre>
<h2>Variações regionais (você vai encontrar todas)</h2>
<pre>Espanha: vosotros (vocês), distinción (c/z = "th"),
  guay, mola, chaval
México:usted (respeito), "¿Mande?" (o quê?),
  chido, güey
Argentina: vos (conjugação própria!), che, boludo
  (cuidado: pode ser ofensa), "dale"
Colômbia: "que más?", "parcero" (amigo), tonto
  (carinho ou insulto conforme tom)
Chile: "¿Cabro?", "weón" (contexto!), "al tiro"
Brasil-fronteira: portunhol é real e engraçado —
  use como ponte, nunca como destino</pre>
<h2>Plano de fluência (90 dias)</h2>
<pre>Dias 1-30: pronúncia + 500 palavras + presente
  (imersão 30 min/dia: série + podcast)
Dias 31-60: pretérito + futuro + subjuntivo base
  (conversação 2x/semana: italki/HelloTalk)
Dias 61-90: consumo real (notícias, filmes sem legenda)
  + produção diária (diário em espanhol, 5 linhas)
Meta: DELE B1/B2 — certificado que empresas pedem</pre>
<h2>Mercado e oportunidades</h2>
<ul>
<li>Brasil: espanhol = diferencial em logística, agro,
  comércio exterior, saúde (fronteiras), call center</li>
<li>Trabalho remoto para empresas espanholas/latinas
  (salários em EUR/USD — o "digital nomad" começa aqui)</li>
<li>Tradução/localização: par pt-es é o maior par
  da indústria (Mercado Libre, Netflix LATAM)</li>
</ul>
<div class="tip">💡 Regra de ouro: melhor ERRADO que calado. erro é sotaque; calar é estagnação. Fale feio, fale muito, corrija depois — é assim que 600M de pessoas falaram.</div>`
    }
  ]
},
{
  id: 'frances', name: 'Francês Essentials', icon: '🇫🇷', tag: '120 aulas · 240 dias', category: 'Idiomas', duration: '240 dias',
  desc: 'O idioma da diplomacia, do luxo e de 300M de falantes: pronúncia, gramática base e cultura.',
  lessons: [
    {
      id: 'frx-1', title: 'Pronúncia francesa e primeiras frases', minutes: 14,
      videoSearch: 'frances curso basico pronuncia',
      content: `
<h2>Por que francês "não se lê" (e como driblar)</h2>
<pre>A pronúncia francesa tem regras PRÓPRIAS —
aprenda as regras e você lê qualquer palavra:

1. Letras finais em geral MUDAS:
   petit = "pô-THI" (o t muda... não: o "t" final mudo,
   mas "petit" se lê "pôti")
   → regra: consoante final só soa em C-E-F-L-R-U
     (Careful: C = "s" antes de e/i; R final sempre soa)
2. Nasais: "on", "an", "in", "un", "om"
   → som nasal (ar pelo nariz, sem "n" final):
     "bon" = "bôn" (nasal), "vin" = "van" (nasal)
3. U vs OU: "tu" = "tü" (bico, como "u" de "urgência"
   forçado) vs "tout" = "tu" normal
   → o "u" francês NÃO existe em português:
     coloque "i" na boca e diga "u" — esse é o som
4. R: gutural (como o J espanhol, na garganta)
5. E mudo no final: "petite" = "pô-tit"
6. Liaison: a palavra se CONECTA:
   "les amis" = "l-z-a-MI" (o s do les vira z)</pre>
<h2>Saudações e sobrevivência</h2>
<pre>Bonjour = bom dia (até ~18h)
Bonsoir = boa noite (chegada)
Salut = oi/tchau (informal — serve para sair também!)
Au revoir = tchau | À bientôt = até logo
Merci (beaucoup) = obrigado (muito)
S'il vous plaît = por favor
Pardon / Excusez-moi = desculpe
Comment ça va? = como vai?
Ça va bien, merci = vou bem, obrigado
Enchanté = prazer
Oui / Non = sim / não
Je ne sais pas = não sei
L'argent, s'il vous plaît = a conta, por favor
Où sont les toilettes? = onde fica o banheiro?</pre>
<h2>Números (o sistema que quebra a sanidade)</h2>
<pre>0-16: zéro, un, deux, trois, quatre, cinq, six,
  sept, huit, neuf, dix, onze, douze... seize
17-19: dix-sept, dix-huit, dix-neuf
20: vingt | 21: vingt et un
⚠ 70-90 EM BASE 20 (sistema celta!):
70 = soixante-dix (60+10)
80 = quatre-vingts (4×20!)
90 = quatre-vingt-dix (4×20+10)
72 = soixante-douze | 95 = quatre-vingt-quinze
→ parece... parece loucura; é só decorar 5 fórmulas</pre>
<h2>Ser vs estar... não, être vs avoir</h2>
<pre>ÊTRE (ser/estar): je suis, tu es, il est,
  nous sommes, vous êtes, ils sont
  → Je suis brésilien. Il est fatigué.
AVOIR (ter — e auxiliair dos verbos!):
  j'ai, tu as, il a, nous avons, vous avez, ils ont
  → J'ai 25 ans. (idade com AVOIR, não être!)
  → J'ai faim (fome), j'ai soif (sede),
    j'ai chaud (calor), j'ai peur (medo)
  ⚠ Em francês, estado físico usa AVOIR:
  "estou com fome" = "tenho fome" (j'ai faim)</pre>
<div class="tip">💡 Ferramenta: Duolingo (base), mas o pulo do gato é "InnerFrench" (podcast para estudantes) e TF1/NEWS com legendas em francês. Pronúncia: assista "francês com sotaque brasileiro" no YouTube para mapear as diferenças.</div>`
    },
    {
      id: 'frx-2', title: 'Gramática base e o mundo francófono', minutes: 13,
      videoSearch: 'gramatica francesa passê composé',
      content: `
<h2>O passé composé (o passado que importa)</h2>
<pre>Formation: avoir/être (presente) + participle passado
  mangé (comer), fini (terminar), vendu (vender),
  pris (pegar), fait (fazer), été (ser/estar), eu (ter)

J'ai mangé = eu comi / comi
Nous avons fini = terminamos

Com ÊTRE (verbos de movimento/estado + reflexivos):
  aller, venir, arriver, partir, naître, mourir,
  tomber, rester, entrer, sortir, monter, descendre
  + TODOS os pronominais (se lever, s'appeler...)
  → o participle CONCORDA com o sujeito:
    Il est allé (ele foi)
    Elle est allée (ela foi — accordado!)
    Ils sont partis (eles partiram)

⚠ "J'ai allé" NÃO EXISTE — ir usa être:
  "Je suis allé" ✅</pre>
<h2>Futuro proche (o futuro informal: aller + infinitivo)</h2>
<pre>Je vais manger = vou comer
  (aller conjugado + verbo no infinitivo)
  → 90% do futuro falado é ISSO
Futuro simples (formal/escrito): inf + ai, as, a...
  je mangerai, tu finiras, il vendra...</pre>
<h2>Interrogação: os 3 jeitinhos</h2>
<pre>1. Entonação (informal): Tu viens? (tom ascendente)
2. Est-ce que (padrão): Est-ce que tu viens?
3. Inversão (formal): Viens-tu?
   Est-ce qu'il est français? → Il est français
Negativa: ne ... pas (embrulha o verbo conjugado)
  Je NE sais PAS | Je N'ai PAS d'argent
  (falado: o "ne" cai — "Je sais pas" é real)</pre>
<h2>Conectores que elevam o francês</h2>
<pre>mais (mas) | donc (então) | or (ora... porém)
parce que (porque) | parce que...
  ⚠ "parce que" (resposta) vs "parce que"...
  porque = parce que | já que = puisque
  no entanto = cependant/pourtant
  também = aussi (depois do verbo) / également
  já = déjà | ainda = encore / pas encore
  sempre = toujours | nunca = jamais (ne...jamais)
  primeiro = d'abord | depois = ensuite
  en fait = na verdade | quand même = mesmo assim</pre>
<h2>O mundo francófono (para onde o francês abre portas)</h2>
<ul>
<li><strong>França:</strong> 67M falantes; segunda economia da UE</li>
<li><strong>Bélgica, Suíça:</strong> oficial (Bruxelas, Genebra = capital da diplomacia)</li>
<li><strong>África:</strong> 2/3 dos falantes! RDC, Marrocos, Senegal, Costa do Marfim — a África que cresce fala francês</li>
<li><strong>Canadá:</strong> Quebec (30% da população — Nordamérica bilíngue)</li>
<li><strong>Organizações:</strong> ONU, UE, OTAN, Cruz Vermelha, Olimpíadas — francês é língua oficial de trabalho em TODAS</li>
</ul>
<h2>Carreira e estudo</h2>
<pre>Francês + negócio/direito/engenharia =
  ONU, ONGs internacionais, diplomacia,
  multinacionais (L'Oréal, LVMH, Total, Air France),
  África (mercado emergente de maior crescimento)
Exame: DELF/DALF (A1-C2) — válido vitaliciamente
  (o "CELPE-Bras" do francês)</pre>
<div class="tip">💡 Plano de 60 dias: pronúncia + être/avoir (semanas 1-2) → passé composé + negatives (3-4) → futuro + conectores (5-6) → imersão diária (podcast InnerFrench + série francesa). Meta: A2 funcional em 2 meses — o francês é O idioma que mais "premia" esforço inicial.</div>`
    }
  ]
},
{
  id: 'alemao', name: 'Alemão — Estrutura e Lógica', icon: '🇩🇪', tag: '120 aulas · 240 dias', category: 'Idiomas', duration: '240 dias',
  desc: 'A língua da engenharia e da economia europeia: pronúncia facetil, gramática lógica e mercado real.',
  lessons: [
    {
      id: 'alm-1', title: 'Pronúncia facetil... facetável e as primeiras palavras', minutes: 14,
      videoSearch: 'alemao curso basico pronuncia',
      content: `
<h2>A boa notícia: alemão se lê</h2>
<pre>Diferente do francês/inglês, o alemão é
FONÉTICO — as regras são quase universais:

W = "v" (Wasser = "vasser")
S (início sílaba) = "z" (Sonne = "zonê")
V = "f" (Vater = "fater")
Z = "ts" (Zeit = "tsait")
J = "i" (Ja = "ya")
E final = "ê" (beste = "bestê")
OU = "o" (schön) | Ü/Ö (vogais redondas alemãs):
  ü = diga "i" com boca de "u" | ö = diga "e" com boca de "o"
  (os sons mais difícil... os mais novos para brasileiros)
CH = "r" gargental suave (Bach = "Bach" gutural)
R = mais gutural que pt (quase "r" de "porta" rolando)
H final mudo... H após vogal = alonga: "Sohn" = "zoon"
  (h mudo = vogal longa; h inicial = aspirado leve)
SPR-/ST- no início: "tP"/"tS": sprechen = "chpechen"
  sprechen = "chpechen", Start = "schart"
EI = "ai" (nein = "nain") | IE = "i" longo (wie = "vii")
EU/ÄU = "oi" (Freund = "froind") | AU = "au" (Haus)</pre>
<h2>Saudações e sobrevivência</h2>
<pre>Hallo = oi | Guten Tag = bom dia
Guten Morgen = bom dia (até ~11h)
Guten Abend = boa noite (chegada)
Tschüss = tchau (informal) | Auf Wiedersehen = formal
Danke (schön) = obrigado | Bitte = por favor/de nada
Entschuldigung = desculpe | Wie geht's? = como vai?
Mir geht's gut, danke = vou bem
Ja / Nein = sim / não
Ich verstehe nicht = não entendo
Sprechen Sie Englisch? = fala inglês?
Ein Wasser, bitte = uma água, por favor
Es tut mir leid = sinto muito
Bis später = até mais | Bis morgen = até amanhã</pre>
<h2>Números (lógicos, mas com pegadinha)</h2>
<pre>1-12: eins, zwei, drei, vier, fünf, sechs, sieben,
  acht, neun, zehn, elf, zwölf
13-19: drei+zehn (dreizehn) — unidade ANTES
20: zwanzig | 21: einundzwanzig ("e um e vinte")
⚠ UNIDADE antes da dezena, COLADA:
  33 = dreiunddreißig ("três e trinta")
  → parece invertido; em 30 segundos você acostuma
40 = vierzig | 50 = fünfzig | 60 = sechzig
70 = siebzig | 80 = achtzig | 90 = neunzig
100 = hundert | 1000 = tausend
1.000.000 = eine Million</pre>
<h2>Artigos: der/die/das (o terror... o famoso)</h2>
<pre>TODO substantivo tem gênero (masculino, feminino, neutro):
  der Mann (o homem) | die Frau (a mulher)
  das Kind (a criança — neutro!)
  → o artigo faz parte da palavra — DECORE junto:
  "der Tisch" (nunca só "Tisch")

Truques de gênero (funcionam 80%):
  -MASCULINO: -ing, -er, -or, -ismus, dias/meses,
    clima, pontos cardeais (der Sommer, der Norden)
  -FEMININO: -ung, -keit, -heit, -schaft, -ion, -tät
    (die Zeitung, die Freiheit, die Nation)
  -NEUTRO: -chen, -lein, -ment, -um, infinitivos
    verbais como substantivo (das Mädchen, das Essen)

⚠ Exceções que surpreendem:
  das Mädchen ("a menina" = NEUTRO — diminutivo -chen)
  die Sonne (sol = feminino) | der Mond (lua = masculino)</pre>
<div class="tip">💡 App que funciona: "Deutsche Welle — Nicos Weg" (curso GRÁTIS da TV pública alemã, nível A1-Z1, vídeo + exercícios). É o melhor recurso grátis do idioma — comece hoje.</div>`
    },
    {
      id: 'alm-2', title: 'Gramática: casos, verbos e mercado alemão', minutes: 13,
      videoSearch: 'gramatica alema casos nominativ akkusativ',
      content: `
<h2>Os 4 casos (a lógica que assusta... que impressiona)</h2>
<pre>O artigo MUDA conforme a função da palavra:

NOMINATIVO (sujeito — quem faz):
  DER Mann sieht den Hund (o homem vê o cão)
AKKUSATIVO (objeto direto — o que recebe):
  der→DEN: er sieht DEN Mann (ele vê o homem)
  ⚠ só MASCULINO muda no akkusativ (der→den)
DATIVO (objeto indireto — a quem):
  er gibt DEM Mann das Buch (dá o livro AO homem)
  der→DEM, das→DEM, die→DER
GENITIVO (posse — de quem):
  das Buch DES Mannes (o livro do homem)
  der/des→DES, die/der→DER

Na prática: 90% das frases usam nominativo+akkusativ.
Dativo/genitivo chegam com verbos/preposições fixas
  (mit + dativo: "mit dem Auto" = de carro;
   für + akkusativ: "für dich" = para você)</pre>
<h2>Verbos: presente e a ordem das palavras</h2>
<pre>Conjugação regular (mach-):
  ich mache, du machst, er macht,
  wir machen, ihr macht, sie machen

ORDEM: verbo SEMPRE em 2ª posição (pergunta/resposta!)
  "Im Supermarkt KAufe ich Brot" (circunstancial
   primeiro → verbo continua em 2º)
FRASE NEGATIVA: "nicht" antes do fim; "kein" para
  substantivos sem artigo: Ich habe KEIN Auto

PERGUNTA: verbo 1º (Kommst du?) ou wh- palavra
  (Wo wohnst du? = onde você mora?)
PASSADO (falado): perfekt com "haben/sein"
  + participle no FIM: "Ich habe Pizza gegessen" (comido)
  → participle vai para o FIM da frase (característica!)</pre>
<h2>Modalverbos (o superpoder da conversa)</h2>
<pre>können (poder), müssen (ter que), wollen (querer),
dürfen (poder/ter permissão), sollen (dever),
mögen (gostar), möchten (gostaria — educado!)

Estrutura: modal conjugado em 2º + INFINITIVO no FIM
  Ich WILL nach Haus FAHREN
  (quero ir para casa)
  Du MUSST heute ARBEITEN (você tem que trabalhar hoje)
  → o infinitivo no fim = "sentence bracket"
  (a frase vira um parênteses aberto)</pre>
<h2>O mundo DACH (mercado que o alemão paga)</h2>
<pre>D-A-C: Alemanha (6), Áustria, Suíça + Liechtenstein
  → 130M falantes, 1ª economia europeia
  maior parceiro comercial do Brasil (máquinas, veículos, químicos)

Carreiras que usam alemão no Brasil:
  montadoras (VW, BMW, Mercedes, Bosch, ZF),
  indústria química (BASF), engenharia,
  pesquisa (Max Planck, Fraunhofer),
  exportação/importação, tradução/localização
Salários DE na Alemanha: €40-70k (engenharia/TI)
  → visto de trabalho qualificado é pathway real
    (Chancenkarte — cartão de oportunidades)</pre>
<h2>Plano de 90 dias</h2>
<pre>Semanas 1-4: pronúncia + artigos/gêneros + 300 palavras
  (Nicos Weg A1 completo)
Semanas 5-8: casos (nom/akk/dat) + modais + presente
  (Tandem/HelloTalk: parceiro alemão, troca pt)
Semanas 9-12: perfekt + vocabulário de trabalho +
  consumo (Deutsche Welle Top-Themen, Easy German no YouTube)
Meta: A2-B1 + Goethe-Zertifikat A2 (o diploma que
empresas alemãs no Brasil reconhecem)</pre>
<div class="tip">💡 Dica de quem estuda: alemão não é "impossível" — é LÓGICO. A gramática é quase matemática (regras fixas, exceções raras). Brazilianos com perfil de engenharia fluem mais rápido em alemão do que em inglês às vezes. Estrutura primeiro, vocabulário depois.</div>`
    }
  ]
},
{
  id: 'mandarin', name: 'Mandarim — Chinês Moderno', icon: '🇨🇳', tag: '120 aulas · 240 dias', category: 'Idiomas', duration: '240 dias',
  desc: 'O idioma mais falado do planeta: tons, pinyin, caracteres e o chinês dos negócios mundiais.',
  lessons: [
    {
      id: 'man-1', title: 'Tons, pinyin e as primeiras palavras', minutes: 14,
      videoSearch: 'mandarin curso basico tons pinyin',
      content: `
<h2>O que torna o chinês... chinês</h2>
<ol>
<li><strong>Tons:</strong> a MESMA sílaba com entonações diferentes = palavras diferentes</li>
<li><strong>Sem alfabeto:</strong> caracteres (hanzi) — mas o PINYIN é o alfabeto oficial romanizado (você aprende som com ele, caractere depois)</li>
<li><strong>Sem conjugação:</strong> verbo não muda (eu/como/ele come = wǒ chī / tā chī) — gramática é POSIÇÃO + partículas</li>
</ol>
<h2>Os 4 tons (+ 1 neutro) — o coração do idioma</h2>
<pre>1º tone (ā): alto e NÍVEL — "mãe" (mā)
   → como um canto sustentado de ópera
2º tone (á): subindo — como "hã?" de dúvida (má)
3º tone (ǎ): cai e sobe — o mais difícil
   (wǎ: meio descida, meio subida)
4º tone (à): descendo forte — como ordem
   "NOISSE!"... como "não!" seco (mà)
5º neutro (a): curto e leve (ma em "mama")

Exercício que destrava: repare a sequência
mā má mǎ mà — 5 min/dia até o ouvido "destravar".
Sem tom = palavra errada ENTREGA (bã... bài vs
bā = "barra"... não: mī... shū... o clássico:
"wèn" (perguntar) vs "wěn" (beijar) — o tom decide!)

Dica de memorização visual:
1 = ─ (linha reta) | 2 = ↗ | 3 = ↘↗ | 4 = ↘</pre>
<h2>Pinyin: as pegadinhas para brasileiros</h2>
<pre>q = "tch" suave (qī ≈ "tchi")
x = "sh" suave frontal (xi ≈ "shi" com sorriso)
j = "tchi" (ji ≈ "tchi")
zh/ch/sh/r = retroflexos (língua curvada:
  zh ≈ "dji", ch ≈ "tchi", sh ≈ "schi", r ≈ "j" bobo)
c = "ts" com ar (cài ≈ "tsaì")
ü = "u" com boca de "i" (nǚ = "nü" — mulher)
r final = "rong" nasalizado traço
e = "ô" fechado em "le", "ê" aberto em "men"... (contexto)

Os 3 que mais saem errado para brasileiros:
  ü, q/x/j, e os tons 2 e 3</pre>
<h2>Saudações e sobrevivência</h2>
<pre>Nǐ hǎo = olá | Nǐ hǎo ma? = tudo bem?
Wǒ hěn hǎo = vou bem | Xièxie = obrigado
Bù kèqì = de nada (literal: "não é cortesia")
Zàijiàn = tchau | Míngjiàn = até logo
Duìbùqǐ = desculpe | Méi guānxi = sem problemas
Qǐng = por favor | Shì / Bú shì = sim / não
Wǒ bù dǒng = não entendo
Shuō Yīngwén ma? = fala inglês?
dinheiro: qián | conta: "mǎidān" (pedir a conta)</pre>
<h2>Números (o sistema mais LÓGICO do mundo)</h2>
<pre>1-10: yī, èr, sān, sì, wǔ, liù, qī, bā, jiǔ, shí
11 = shí yī (dez + um) | 20 = èrshí (dois + dez)
21 = èrshí yī | 100 = bǎi | 1000 = qiān
10.000 = wàn (dezenar de mil! unidade própria)
100.000 = shíwàn | 1.000.000 = bǎiwàn

→ números se constroem como LEGOS:
  2026 = èr líng èr liù (dois zero dois seis)
  345 = sān bǎi sìshí wǔ (três centos quatro
  dezenas cinco)
Sequência numérica = composição direta.
Chinese people dont... — os chineses fazem contas
mentais mais rápido que nós (sílabas curtas!).</pre>
<div class="tip">💡 App para tons: "Pinyin Trainer" ou "ChinesePod" (áudio com repetição de tons). Regra de ouro da semana 1: só TONS e PINYIN — não tente caracteres ainda. Som primeiro, escrita depois (como criança).</div>`
    },
    {
      id: 'man-2', title: 'Gramática simples, caracteres e o mercado chinês', minutes: 13,
      videoSearch: 'charactere hanzi mercado chino negocios',
      content: `
<h2>Gramática: a mais "justa" do mundo</h2>
<pre>SEM conjugação: wǒ chī (eu como), tā chī (ele come)
SEM plural obrigatório: rén (pessoa/pessoas)
SEM gênero: nada de der/die/das
SEM tempo verbal complexo: aspecto com partículas

Estrutura básica: SUJEITO + TEMPO + VERBO + OBJETO
  Wǒ míntiān qù Xuéxiào
  (eu amanhã ir escola = "eu vou à escola amanhã")
  → TEMPO no início ou após sujeito (antes do verbo!)

PARTÍCULAS que fazem a gramática:
  le (le — aspecto perfectivo: ação completada)
    Wǒ chī le = eu comi (acabei de comer)
  de (de — posse/descrição): wǒ de shū = meu livro
  ma (ma — pergunta sim/não): Nǐ hǎo ma?
  hěn (bē... hěn — "muito/ser"): wǒ hěn máng
    (eu estou ocupado — hěn liga sujeito+adjetivo)
  bú/bù (bù — negação antes do verbo): wǒ bù zhīdào
  (eu não sei)
  hái (hái — ainda/também), yě (yě — também)
  shì (shì — "é": estrutura A shì B para ênfase:
    Wǒ shì Bāxīrén = eu sou brasileiro)</pre>
<h2>Caracteres (hanzi): a escrita que impressiona</h2>
<pre>~3.000 caracteres = leitura jornalística básica
~5.000 = domínio funcional
  (comparado: alfabeto latino = 26 letras!)

Método de estudo que funciona:
  1. RADICAIS: componentes (好 = mulher+filho;
     明 = sol+lua = "brilhante"; 休 = pessoa+árvore
     = "descansar") — caracteres são HISTÓRIA contada
  2. ANKI/SRS: flashcards com escrita à mão
     (reconhecer ≠ escrever; os dois contam)
  3. HSK: o exame oficial grada o vocabulário
     (HSK 1-6; HSK 4 ≈ 1.200 palavras = conversa)
  4. Input massivo: graded readers, apps (Skritter
     para escrita, Pleco = dicionário essential)

⚠ Digital first: pinyin é oficial em teclados/celulares —
  você DIGITA em pinyin e o corretor escolhe o hanzi.
  Reconhecer caracteres é o mínimo; escrever à mão
  é diferencial (e salva quando o corretor erra).</pre>
<h2>O mercado: por que chinês paga</h2>
<pre>Economia: 2ª maior do mundo (PIB nominal)
  parceiro comercial nº 1 do Brasil DESDE 2009:
  soja, minério, petróleo ←→ máquinas, químicos,
  eletrodomésticos, 5G
  → exportação/importação, logística, agronegócio
  = quem fala chinês negocia DIRETO (sem
   intermediário = margem)

Carreiras que valorizam:
  comércio exterior (câmbio... câmbio/china desk)
  engenharia (infrastructure chinesa no Brasil)
  tech (Xiaomi, BYD, Huawei, Shein, Temu —
   todas contratam quem fala a língua)
  tradução/localização (par pt-zh: escasso e pago)
  diplomacia/jornalismo internacional
Salário China: adicional de 15-40%
  sobre qualquer função técnica</pre>
<h2>Plano de 90 dias (realista)</h2>
<pre>Semanas 1-3: tons + pinyin + 100 frases de sobrevivência
  (som antes de tudo — sem exceção)
Semanas 4-8: gramática de partícula + 300 palavras +
  150 caracteres (HSK 1 completo)
Semanas 9-12: HSK 2 (300 palavras acumuladas) +
  imersão (dramas chineses com legenda,
  apps: HelloTalk para parceiro nativo)
Meta: HSK 2-3 em 3 meses = base sólida real.
  Chinês é maratona de década — mas HSK 3 já
  abre porta de negócio e destrava respeito
  cultural enorme.</pre>
<div class="tip">💡 Mindset correto: o chinês não é "impossível" — é DIFERENTE (tons + escrita + topo-down... top-down cultural). Brasileiros fluem em chinês com IMERSÃO + rotina diária de 30 min. A recompensa: 1,4 bilhão de falantes e o mercado que mais cresce do mundo.</div>`
    }
  ]
},
{
  id: 'libras', name: 'Libras — Língua Brasileira de Sinais', icon: '🤟', tag: '120 aulas · 240 dias', category: 'Idiomas', duration: '240 dias',
  desc: 'A língua oficial de comunicação surda no Brasil: alfabeto manual, gramática visual e inclusão real.',
  lessons: [
    {
      id: 'lbr-1', title: 'O que é Libras e o alfabeto manual (Fingermaking)', minutes: 15,
      videoSearch: 'libras curso basico alfabeto manual',
      content: `
<h2>Libras NÃO é "português com as mãos"</h2>
<pre>Libras = LÍNGUA natural, completa e independente:
  - gramática PRÓPRIA (ordem de frase, sintaxe visual)
  - língua VISUAL-ESPACIAL (3D: as duas mãos,
    o corpo, o espaço ao redor participam)
  - reconhecida como língua oficial pelo Brasil
    (Lei 10.436/2002 + Decreto 5.626/2005)

O que NÃO é Libras:
  ❌ Sinalizado manual (português "mancado" com mãos)
  ❌ Mímica/gestual (não tem gramática)
  ❌ "Língua de sinais internacional" (cada país
     tem a sua: ASL ≠ Libras ≠ LSFM)</pre>
<h2>Por que isso importa (inclusão real)</h2>
<ul>
<li>4ª língua mais falada... 10+ milhões de brasileiros
  com alguma deficiência auditiva; ~2 milhões de
  surdos (estimativa FEBRAPRAS)</li>
<li>Surdos brasileiros relatam: barreira de acesso
  à informação, saúde, justiça, educação, emprego</li>
<li>Libras muda vidas: atendimento, escola,
  delegacia, hospital, tribunais, cinema, events</li>
<li>Profissionais de saúde, direito, educação,
  segurança pública e TI têm OBRIGAÇÃO/legal
  (ex.: audiências exigem intérprete)</li>
</ul>
<h2>O alfabeto manual (datilologia)</h2>
<pre>26 letras com UMA mão (posicionadas no espaço):
  A = punho fechado, polegar para fora (lado)
  B = mão estendida, dedos juntos
  C = mão em "C"
  D = indicador + polegar tocam, outros estendidos
  E = dedos dobrados (garra curta)
  I = indicador para cima (polegar dentro)
  J = indicador desenha "J" no ar
  O = todos os dedos formam círculo
  R = indicador e médio cruzados
  U = indicador e médio juntos para cima
  V = indicador e médio separados (pacifier... V de vitória)
  W = três dedos separados
  Y = polegar e mínimo estendidos
  (e assim por diante — o alfabeto completo tem
   padrões por região da mão/polegar/dedos)

⚠ Velocidade real: datilologia é LENTA (letra a
letra). Surdos usam MUITO menos que ouvintes —
  nome próprio = soletração (ou "nome de mão"
  fixo, um sinal que representa a pessoa!)

Estude: alfabeto manual é a base de TUDO —
  decore com espelho + vídeo (canal "Libras
  Brasileira" ou DRE... apps: "Deaf Brush",
  "VLibras" — dicionário oficial do governo!)</pre>
<h2>Os 5 parâmetros de Libras (a fonética da língua)</h2>
<pre>Todo sinal tem 5 componentes — mudar UM
muda a palavra (como tom muda em chinês!):

1. HANDSHAPE (configuração da mão)
2. ORIENTATION/LUCA... ORIENTAÇÃO (para onde a palma)
3. LOCATION/POSIÇÃO (onde no corpo/espaço)
4. MOVEMENT/MOVIMENTO (se move? como?)
5. EXPRESSION/FACIAL (não é opcional — é GRAMÁTICA:
   sobrancelha levantada = pergunta sim/não;
   franzida = pergunta com wh-; cabeça inclinada
   = condicional; boca participa ("OO" para
   quantidades!)

→ A cara NÃO É ENFEITE. Sem expressão =
  sinal "robótico"/errado. Surdo "lê" o rosto
  primeiro, as mãos depois.</pre>
<div class="tip">💡 Recurso oficial e grátis: VLibras (dicionário digital do governo, site + app). Canais YouTube essenciais: "Libras Brasileira", "Viva a Libras", intérpretes públicos da TV. Comece pelo alfabeto + 20 sinais de sobrevivência (oi, obrigado, ajuda, nome, como vai).</div>`
    },
    {
      id: 'lbr-2', title: 'Gramática visual: estrutura, espaços e vocabulário', minutes: 14,
      videoSearch: 'libras gramatica estrutura frases',
      content: `
<h2>A gramática de Libras (lógica diferente do português)</h2>
<pre>ORDEM: Sujeito + Objeto + Verbo (SOV!)
  pt: "Eu como maçã"
  Libras: "EU MAÇÃ COMER"

TEMPO: no INÍCIO da frase (contexto temporal)
  "ONTEM EU FILME ASSISTIR" (ontem eu vi filme)
  (ou com relógio manual: "DUAS HORAS PASSADO...")

NEGATIVA: head shake + sinal de não
  (sem "ne... pas" — a negação é facial/espacial)

PERGUNTA: sobrancelha + head tilt + no fim
  "VOCÊ TRABALHO ONDE?" (com sobrancelha levantada)

TÓPICO: "QUANTO ISSO?" com apontamento
  no espaço = referência (o espaço LEMBRA as coisas)

NUMERAL/QUANTIDADE: dedos da mão (1-9),
  dois manos para 10-99; boca participa
  ("VINTE E TRÊS" — boca diz os números!)</pre>
<h2>O espaço: o "disco voador" da gramática</h2>
<pre>O espaço ao redor do corpo é a "página" de Libras:
  - pessoa falada À SUA FRENTE (you)
  - atrás de você (ele/ela — third person)
  - à esquerda/direita: colocação de personagens
    (você "posiciona" na cena e depois o verbo
    passa por eles no espaço = concordância visual)
  - referências fixas: "aqui/lá", "agora/depois"
    (eixo do tempo: passado atrás, futuro à frente
    — variação regional existe)

→ Surdo "vê" a frase montada no ar.
  É por isso que expressão e direcionalidade
  são OBRIGATÓRIAS: elas são a sintaxe.</pre>
<h2>Vocabulário de sobrevivência (os 50 primeiros)</h2>
<pre>BOM-DIA BOA-TARDE BOA-NOITE (sinais de período)
OI (aceno com a mão) | TUDO-BEM? | EU-BEM
OBRIGADO (mão do queixo para frente = "beijo no ar"
  variant... variant: mão sai do queixo)
POR-FAVOR | DESCULPA | AJUDA? | EU-NÃO-ENTENDI
REPETE-DE-NOVO (devagar!) | MAIS-DEPRESSA
NOME-SEU? | MEU-NOME-É (sinal próprio ou datilologia)
QUE-HORA-SÃO? | ONDE? | QUE-DIA-É?
BANHEIRO | COMER | BEBER | DORMIR | TRABALHAR
ESTUDO | MÃE | PAI | FILHO | AMIGO | AMOR
SIM | NÃO | TALVEZ | ESPERO
DOER | MÉDICO | HOSPITAL | POLÍCIA
EU-PRECISO | VOCÊ-PODE? | GRÁTIS...
  → "sem-problema" | "igualmente"</pre>
<h2>Interpretation e leitura labial (complementos)</h2>
<ul>
<li><strong>Leitura labial:</strong> ~60% dos fonemas
  brasileiros são visíveis nos lábios — surdos
  complementam com contexto (e NÃO é "ler lábios
  perfeitamente"; é uma das habilidades)</li>
<li><strong>Intérprete de Libras:</strong> profissão
  regulamentada; formação: tecnólogo em Libras
  (EAD possível: FACAMP, UFRJ... e cursos livres
  sérios) + exame de proficiência (CCL...
  recurso: prova do CONALLBRA)</li>
<li><strong>Áreas que contratam intérpretes:</strong>
  educação (inclusive ensino superior com
  Lei 13.146 — inclusión... inclusão), saúde,
  justiça, eventos, empresas (ESG/dei),
  tv/streaming (janela de Libras)</li>
</ul>
<h2>Ética fundamental</h2>
<ol>
<li>NUNCA "fale" com surdo gritando ou mexendo no celular na frente dele — LIBRAS é a comunicação</li>
<li>Não filme surdos sem consentimento</li>
<li>Aprender Libras ≠ "ajudar"; é remover barreira. Surdo corrige ouvinte que aprende: CORRIJA-SE COM ALEGRIA</li>
<li>Comunidade surda tem cultura própria (história, arte, humor) — respeite e estude</li>
</ol>
<div class="tip">💡 Plano de 30 dias: semana 1 alfabeto manual + 10 sinais; semana 2 números + família + sobrevivência; semana 3 estrutura SOV + expressões faciais; semana 4 conversa real com surdo (grupos de convivência, eventos, apps de troca). Meta: 50 sinais fluídos + apresentar-se em Libras. Em 90 dias: conversação básica real. Libras muda como você vê o mundo.</div>`
    }
  ]
}
];