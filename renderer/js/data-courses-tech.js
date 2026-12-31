/* ============ CURSOS DE TECNOLOGIA ============
   IA & Machine Learning, n8n & Automação, DevOps/Cloud, Data Science.
================================================ */

const COURSES_TECH = [
{
  id: 'ia',
  name: 'Inteligência Artificial & ML',
  icon: '🤖',
  tag: 'IA',
  duration: '240 dias',
  category: 'Tecnologia',
  desc: 'Do conceito de rede neural a LLMs e prompt engineering — a tecnologia que define a década.',
  lessons: [
    {
      id: 'ia-1', title: 'Como uma IA aprende: fundamentos', minutes: 15,
      content: `
<h2>O que é Machine Learning?</h2>
<p>Programa tradicional: você escreve as regras. Machine Learning: você dá EXEMPLOS e o programa descobre as regras sozinho.</p>
<pre>Clássico:  dados + regras  → respostas
ML:        dados + respostas → regras (modelo)</pre>
<h2>Os 3 tipos de aprendizado</h2>
<pre>SUPERVISIONADO: com rótulos (gato/foto → "gato")
  regressão (prever número: preço, temperatura)
  classificação (prever categoria: spam/não spam)

NÃO SUPERVISIONADO: sem rótulos (agrupar padrões)
  clustering, redução de dimensionalidade

POR REFORÇO: aprende por recompensa (jogos, robótica,
  RLHF de LLMs — é assim que o ChatGPT foi "afinado")</pre>
<h2>Rede neural (a ideia)</h2>
<pre>Camadas de "neurônios" artificiais:
entrada → camadas ocultas → saída

Cada conexão tem um PESO (w). Aprender =
ajustar pesos para minimizar o ERRO.

função de ativação (sigmoid, ReLU) traz
não-linearidade — sem ela, a rede só faria
somas lineares (uma linha reta, por pior que fosse)</pre>
<h2>Treino: o loop sagrado</h2>
<ol>
<li><strong>Forward:</strong> dados passam pela rede → previsão</li>
<li><strong>Erro:</strong> comparação previsão vs realidade (loss function)</li>
<li><strong>Backward:</strong> backpropagation calcula quanto cada peso contribuiu pro erro</li>
<li><strong>Gradient descent:</strong> ajusta pesos NA direção que reduz o erro</li>
<li>Repete milhões de vezes com dados diferentes</li>
</ol>
<h2>Overfitting: o vilão</h2>
<pre>Modelo decorou os dados de treino em vez de
aprender o padrão. Na vida real: fracasso.

Sinais: treino 99%, teste 60%
Remédios: mais dados, regularização (dropout),
          simplificar modelo, validação cruzada</pre>
<h2>Por que a explosão recente?</h2>
<ul>
<li>Dados: internet gerou bilhões de exemplos</li>
<li>GPUs: paralelizaram treinamento (uma rede que levaria séculos em CPU, treina em dias)</li>
<li>Arquiteturas: Transformers (2017, "Attention is All You Need") → GPT, BERT, tudo moderno</li>
</ul>
<div class="tip">💡 Não precisa de matemática avançada para COMEÇAR: use frameworks (scikit-learn, PyTorch) que escondem a matemática. Mas entender o loop acima é o que separa quem usa de quem entende.</div>`
    },
    {
      id: 'ia-2', title: 'LLMs e Transformer: o motor da IA atual', minutes: 15,
      content: `
<h2>O que é um LLM?</h2>
<p>Large Language Model: rede neural treinada em texto MASSIVO para prever a próxima palavra (token). O suficiente para conversar, programar, resumir, traduzir.</p>
<h2>Attention: o mecanismo mágico</h2>
<pre>"O banco estava à margem do rio, então ela
 reservou uma mesa."

Que banco? (dinheiro ou assento?)
→ Attention permite que cada palavra "olhe"
  para todas as outras e decida o contexto.

Transformer (2017): atenção em vez de recorrente
→ paraleliza treinamento → escala para bilhões
  de parâmetros → emergem capacidades.</pre>
<h2>Tokens: a moeda dos LLMs</h2>
<pre>texto → tokens (pedaços de ~4 caracteres)
"programação" ≈ 3 tokens
Preço de API: por 1M tokens (entrada + saída)
Contexto: quantos tokens o modelo "vê" por vez
  (4K → 128K → 1M+ tokens: evolução recente)</pre>
<h2>Engenharia de Prompt: a habilidade do ano</h2>
<pre>1. SEJA ESPECÍFICO:
   ❌ "escreva sobre finanças"
   ✅ "escreva 3 parágrafos sobre juros
       compostos para iniciantes de 20 anos"

2. DÊ CONTEXTO E PAPEL:
   "Você é um professor de matemática didático..."

3. FORMATO DE SAÍDA:
   "responda em JSON com chaves X, Y, Z"

4. EXEMPLOS (few-shot):
   "Exemplo de entrada → saída: ... agora faça: ..."

5. COTEDE PENSAMENTO:
   "pense passo a passo antes de responder"</pre>
<h2>Alucinacão: o bug fundamental</h2>
<p>LLMs PREVÊEM texto plausível, não verdade. Quando não sabem, inventam com confiança. Mitigações:</p>
<ul>
<li>RAG: dar documentos de referência no contexto</li>
<li>Exigir citações/fontes</li>
<li>Validação humana para decisões críticas</li>
<li>Temperature baixa (0-0.3) para factual, alta (0.8+) para criatividade</li>
</ul>
<h2>Fine-tuning vs RAG vs Prompt</h2>
<pre>Prompt:    muda só a pergunta (grátis, imediato)
RAG:       adiciona conhecimento externo no contexto
           (base de conhecimento atualizável)
Fine-tune: retreina o modelo com seus dados
           (estilo/tarefa específica, caro e lento)</pre>
<h2>Agentes: LLM + ferramentas</h2>
<p>Loop: objetivo → plano → usa ferramenta (busca, código, API) → observa resultado → ajusta → repete. É assim que IAs "executam tarefas" — e a maior onda de produtos de 2024-2026.</p>
<div class="tip">💡 Prompt engineering é a habilidade de maior retorno imediato: não requer matemática, só clareza de comunicação. E clareza de comunicação é uma habilidade HUMANA que a IA amplifica.</div>`
    },
    {
      id: 'ia-3', title: 'Construindo com IA: projetos reais', minutes: 13,
      content: `
<h2>Stack do construtor de IA moderno</h2>
<pre>APIs:      OpenAI, Anthropic, Google (LLMs como serviço)
Open src:  Llama, Mistral (rodando local/privado)
Vector DB: Pinecone, Weaviate, pgvector (memória RAG)
Frameworks: LangChain, LlamaIndex (orquestração)
Local:     Ollama (roda LLM no seu notebook)</pre>
<h2>Projeto 1: Chatbot com seus documentos (RAG)</h2>
<ol>
<li>Quebrar documentos em chunks (~500 tokens)</li>
<li>Gerar embeddings (vetores de significado) e salvar no vector DB</li>
<li>Pergunta do usuário → embedding → busca similaridade</li>
<li>Top chunks relevantes vão no prompt como contexto</li>
<li>LLM responde BASEADO nos documentos (menos alucinação)</li>
</ol>
<h2>Projeto 2: Automação com function calling</h2>
<pre>// você descreve ferramentas pro modelo:
tools = [
  { name: "consultar_clima", params: {...} },
  { name: "agendar_reuniao", params: {...} }
]
// modelo decide QUAL ferramenta usar e COM quais
// argumentos, você EXECUTA e devolve o resultado
// → IA vira orquestradora de ações reais</pre>
<h2>Projeto 3: Pipeline de dados com IA</h2>
<pre>classificação automática de tickets de suporte:
  entrada: texto do cliente
  modelo: zero-shot "classifique: bug/duvida/elogio/reclamacao"
  saída: categoria + urgência → roteia automaticamente
  ROI: economiza horas de triagem humana/dia</pre>
<h2>Ética e responsabilidade</h2>
<ul>
<li>Vieses: modelo reflete dados de treino (podem ser enviesados)</li>
<li>Privacidade: não mande PII/dados de clientes para APIs públicas sem contrato</li>
<li>Transparência: usuário sabe que está falando com IA?</li>
<li>LGPD: dados pessoais em sistemas com IA seguem a lei</li>
</ul>
<h2>Carreira em IA: os caminhos</h2>
<pre>AI Engineer:    integrar LLMs em produtos (MAIOR demanda)
ML Engineer:    treinar/deployar modelos próprios
Data Scientist: análise, modelos estatísticos
Prompt/AI Ops:  otimização de prompts e pipelines
Research:       matemática pesada (mestrado/doutorado)</pre>
<div class="tip">💡 O mercado de AI Engineer explode: empresas querem QUEM INTEGRA IA, não só quem entende a teoria. Comece construindo: um bot de WhatsApp com GPT, um resumo automático de e-mails... portfólio > certificado.</div>`
    }
  ]
},
{
  id: 'n8n',
  name: 'n8n & Automação de Workflows',
  icon: '🔁',
  tag: 'Automação',
  duration: '240 dias',
  category: 'Tecnologia',
  desc: 'Automatize tudo sem programar (e com código quando precisar): n8n, Zapier, integração de sistemas.',
  lessons: [
    {
      id: 'n8-1', title: 'Fundamentos de automação e n8n', minutes: 14,
      content: `
<h2>O que é automação de workflow?</h2>
<p>Conectar sistemas para que dados fluam sozinhos: formulário → CRM → e-mail → planilha → Slack, tudo automático, 24/7, sem erro humano.</p>
<h2>Por que n8n?</h2>
<pre>Zapier/Make:  SaaS, fácil, caro em escala
n8n:          open source, self-hosted (grátis!),
              nodos de código (JS) quando precisar,
              dados não saem da sua infra (LGPD!)
Node-RED:     IoT-focused, menos "business"

n8n é o ponto doce: visual como Zapier,
poderoso como código, dono dos seus dados.</pre>
<h2>Instalação</h2>
<pre># Docker (recomendado):
docker run -it --rm --name n8n \\
  -p 5678:5678 \\
  -v n8n_data:/home/node/.n8n \\
  docker.n8n.io/n8nio/n8n

# ou npm:
npm install n8n -g && n8n

# abra: http://localhost:5678</pre>
<h2>Anatomia de um workflow</h2>
<pre>TRIGGER (gatilho) → AÇÕES (nós encadeados)

Gatilhos típicos:
- Webhook (outra sistema te chama)
- Cron (agendado: todo dia às 9h)
- App trigger (novo e-mail, novo lead...)
- Manual (você clica)</pre>
<h2>Conceitos-chave</h2>
<pre>Nó (Node):    uma unidade de trabalho
Conexão:      fluxo de dados entre nós
Expressão:    {{ $json.campo }} — dados dinâmicos
Item:         cada execução processa N itens (batch)
Branch:       IF/Switch direcionam fluxos diferentes
Loop:         Split In Batches processa de N a N</pre>
<h2>Seu primeiro workflow (exemplo real)</h2>
<pre>Lead novo no Typeform
  → IF: e-mail termina com "@empresa.com"?
     → SIM: criar deal no HubSpot + Slack "lead corporate!"
     → NÃO: adicionar à newsletter + e-mail de boas-vindas
  → tudo logado numa planilha Google Sheets</pre>
<div class="tip">💡 Comece automatizando SUA PRÓPRIA dor: backup de planilha, resumo de e-mails, post automático. Automação que você usa todo dia = automação que você aprende de verdade.</div>`
    },
    {
      id: 'n8-2', title: 'Integrações reais: APIs, webhooks e código', minutes: 15,
      content: `
<h2>Nós HTTP Request: o canivete suíço</h2>
<p>Qualquer API com REST vira nó no n8n:</p>
<pre>Método: POST
URL: https://api.exemplo.com/v1/orders
Auth: Predefined Credential (token salvo seguro)
Body JSON:
{
  "customer": "{{ $json.email }}",
  "total": {{ $json.price }},
  "items": {{ JSON.stringify($json.items) }}
}
→ resposta sai como $json para os próximos nós</pre>
<h2>Webhook: seu sistema chamando o n8n</h2>
<pre>1. Nó Webhook → copia a URL
2. Configure no sistema de origem (Stripe, GitHub...)
3. Cada evento → POST na URL → workflow dispara
4. Use "Respond to Webhook" para devolver resposta

Exemplo: Stripe "payment succeeded" → n8n
→ atualiza pedido no ERP → envia comprovante</pre>
<h2>Nó Code: JavaScript dentro do fluxo</h2>
<pre>// transformar dados complexos:
const pedidos = $input.all().map(item =&gt; item.json);

const resumido = pedidos.reduce((acc, p) =&gt; {
  acc[p.status] = (acc[p.status] || 0) + 1;
  return acc;
}, {});

return [{ json: resumido }];</pre>
<h2>Erros e resiliência</h2>
<pre>Error Trigger nó: captura workflow que falhou
Retry: em nós de API (backoff automático)
Continue: "continue on fail" para não parar o fluxo
Idempotência: verificar se já processou (evita
  processar 2x o mesmo webhook → use ID único)</pre>
<h2>Casos de uso que vendem (freelance!)</h2>
<ul>
<li><strong>Lead → CRM → WhatsApp automático</strong> (agências pagam bem)</li>
<li><strong>E-mail → classificação → pasta + task</strong> (escritórios)</li>
<li><strong>E-commerce: pedido → estoque → logística → NF</strong></li>
<li><strong>Scraping monitorado → alerta Slack</strong> (preço mudou!)</li>
<li><strong>Relatório semanal automático</strong> (dados → PDF → e-mail)</li>
</ul>
<h2>Preços de mercado (referência 2026)</h2>
<pre>Workflow simples:        R$ 300 - 800
Integração multi-sistema: R$ 1.500 - 5.000
Manutenção mensal:       R$ 200 - 1.000/mês
Automação como serviço:  o MESMO workflow
  vendido para 10 clientes = renda recorrente</pre>
<div class="tip">💡 Automação é a porta de entrada mais lucrativa do freelance técnico em 2026: pouca concorrência, ROI visível pro cliente, e cada projeto vira mais um no portfólio.</div>`
    },
    {
      id: 'n8-3', title: 'n8n avançado: AI nodes e produção', minutes: 12,
      content: `
<h2>Nós de AI no n8n</h2>
<pre>OpenAI/Anthropic node: chat completion com prompt
Text Classifier: classifica texto com IA
Sentiment: análise de sentimento
Embeddings + Vector Store: RAG pronto!
AI Agent node: orquestrador com ferramentas

Workflow de IA completo sem escrever código:
Webhook → AI Agent (com docs no vector store)
→ resposta → Slack/e-mail</pre>
<h2>Sub-workflows e organização</h2>
<pre>Execute Workflow node: reutiliza lógica
Sticky notes: documente cada seção
Naming: "CRM - Criar Lead" (sistema - ação)
Versionamento: n8n tem history nativo
Ambientes: dev/prod com variáveis de ambiente</pre>
<h2>Produção séria</h2>
<pre>VPS ou servidor próprio (R$ 20-40/mês):
  Docker Compose + Caddy (HTTPS grátis)
  postgres como database (não use o default!)
  N8N_ENCRYPTION_KEY guardada (senhas dos nós!)
  Backups do volume + do Postgres
  Monitoramento: health endpoint + uptime robot

Executions: log de cada execução (debug!)
  "Save data: success only" para produção</pre>
<h2>Escalando: filas e volume</h2>
<pre>Alto volume (>1000 execuções/dia):
  modo queue (workers separados)
  Redis como fila
  múltiplos workers horizontais
  webhook batching no destino</pre>
<h2>Integração com código próprio</h2>
<pre>Seu servidor Node/Go pode expor API interna
→ n8n chama via HTTP Request
→ ou execute script Python/Node direto no nó Code
  (configuração N8N_BLOCK_ENV_ACCESS)</pre>
<h2>Roadmap de aprendizado</h2>
<ol>
<li>Semana 1: instalar, UI, triggers básicos, HTTP Request</li>
<li>Semana 2: expressões, IF/loops, Google Sheets, e-mail</li>
<li>Semana 3: webhooks reais, Error handling, sub-workflows</li>
<li>Semana 4: AI nodes, produção (VPS), primeiro cliente</li>
</ol>
<div class="tip">💡 O mercado de "automação" explodiu com IA: toda empresa quer automatizar e quase ninguém sabe. 4 semanas de estudo focado te colocam na frente de 95% — e o primeiro cliente sai do seu próprio trabalho automatizado.</div>`
    }
  ]
},
{
  id: 'devops',
  name: 'DevOps, Cloud e Infraestrutura',
  icon: '☁️',
  tag: 'Infra',
  duration: '240 dias',
  category: 'Infraestrutura',
  desc: 'Docker, Kubernetes, CI/CD, AWS e a engenharia que faz software chegar em produção.',
  lessons: [
    {
      id: 'dv-1', title: 'Containers: Docker do zero', minutes: 14,
      content: `
<h2>O problema que o Docker resolve</h2>
<p>"Funciona na minha máquina" → o meme mais famoso da engenharia. Container empacota código + dependências + config num pacote IMUTÁVEL que roda igual em qualquer lugar.</p>
<h2>VM vs Container</h2>
<pre>VM:      hardware virtual + SO completo (GBs, minutos)
Container: processos isolados que compartilham o kernel
         do host (MBs, milissegundos)

Docker = container Linux com ferramenta amigável</pre>
<h2>Comandos essenciais</h2>
<pre>docker run -d -p 8080:80 nginx     // roda nginx
docker ps                           // rodando
docker logs -f &lt;id&gt;                // logs
docker exec -it &lt;id&gt; bash          // dentro do container
docker build -t minha-app .        // build da imagem
docker stop/rm &lt;id&gt;                // para/remove

docker compose up -d               // multiplos serviços</pre>
<h2>Dockerfile profissional</h2>
<pre># app Node
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                    // cache de camadas!
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY package*.json ./
RUN npm ci --omit=dev
USER node                      // nunca root!
CMD ["node", "dist/main.js"]</pre>
<h2>Boas práticas</h2>
<ul>
<li>Imagem pequena: alpine/slim (nginx:1.25 ≈ 190MB vs 1GB)</li>
<li>Múltiplos estágios: build tools não vão pra produção</li>
<li>.dockerignore: node_modules, .git, .env FORA da imagem</li>
<li>Secrets via environment/vault, NUNCA no Dockerfile</li>
<li>USER não-root: container rodando como root = risco</li>
<li>Healthcheck: HEALTHCHECK CMD curl -f localhost/health</li>
</ul>
<h2>Docker Compose: stack completa</h2>
<pre>services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DB_URL: postgres://user:pass@db/app
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:16
    volumes: [pgdata:/var/lib/postgresql/data]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready"]
volumes:
  pgdata:</pre>
<div class="tip">💡 Volumes para dados (banco!), imagens para código. Container é gado (substituído), não pet (cuidado manual): se morrer, sobe outro igual.</div>`
    },
    {
      id: 'dv-2', title: 'Kubernetes e orquestração', minutes: 14,
      content: `
<h2>O que o Kubernetes (k8s) faz</h2>
<p>Orquestrador: gerencia containers em MULTÍPLES máquinas — escala, self-healing, rollout, balanceamento. É o sistema operacional da nuvem.</p>
<h2>Conceitos fundamentais</h2>
<pre>Pod:        1+ containers (unidade mínima)
Deployment: gerencia pods (réplicas, updates, rollback)
Service:    rede estável para os pods (load balance interno)
Ingress:    HTTP externo → services
ConfigMap/Secret: configuração e segredos
Namespace:  isolamento lógico (dev/staging/prod)
Node:       máquina do cluster</pre>
<h2>Manifests na prática</h2>
<pre>apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  selector:
    matchLabels: { app: api }
  template:
    metadata:
      labels: { app: api }
    spec:
      containers:
      - name: api
        image: registry.com/api:1.2.3
        ports: [{ containerPort: 3000 }]
        resources:
          requests: { memory: "128Mi", cpu: "100m" }
          limits:   { memory: "256Mi" }
        livenessProbe:
          httpGet: { path: /health, port: 3000 }</pre>
<h2>Comandos do dia a dia</h2>
<pre>kubectl get pods -A              // tudo rodando
kubectl describe pod X           // detalhe (debug!)
kubectl logs -f deploy/api       // logs
kubectl exec -it pod -- sh       // dentro
kubectl apply -f deploy.yaml     // aplica mudança
kubectl rollout undo deploy/api  // rollback!
kubectl scale deploy/api --replicas=10</pre>
<h2>Self-healing: a mágica</h2>
<pre>Pod morreu? k8s sobe outro.
Node morreu? pods migram sozinhos.
Liveness falhou? reinicia o container.
Readiness falhou? tira do load balance.

Você define o ESTADO DESEJADO; k8s converge pra lá.
(filosofia: reconciliation loop)</pre>
<h2>Quando k8s NÃO vale a pena</h2>
<ul>
<li>App pequeno + 1 servidor: Docker Compose ou PaaS basta</li>
<li>Equipe pequena sem expertise: k8s exige aprendizado real</li>
<li>Custo: cluster gerenciado (EKS/GKE) + complexidade &gt; benefício inicial</li>
</ul>
<h2>Trilha de aprendizado</h2>
<ol>
<li>Docker sólido (essencial, sem atalho)</li>
<li>kubectl + kind/minikube local (aprenda em casa)</li>
<li>Deploy real: um cluster gratuito (GKE free tier, Orbita, etc)</li>
<li>Helm (package manager), ingress, cert-manager</li>
<li>CKA (certificação que abre portas)</li>
</ol>
<div class="tip">💡 K8s é a habilidade de infra mais bem paga — e a mais temida. Quem domina Docker + k8s básico já está no top 15% dos devs de infra. O segredo: aprenda local (kind), nunca pule o Docker.</div>`
    },
    {
      id: 'dv-3', title: 'CI/CD e cloud (AWS na prática)', minutes: 14,
      content: `
<h2>CI/CD: o pipeline automático</h2>
<pre>Commit → Build → Testes → Deploy (staging) → Deploy (prod)

CI (Continuous Integration): merge automático testado
CD (Continuous Delivery/Deploy): release sem toque manual

Benefício: deploy vira entediante (e é assim que deve ser)</pre>
<h2>GitHub Actions (exemplo real)</h2>
<pre>name: deploy
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci && npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - run: docker build -t registry/app .
      - run: docker push registry/app
      # + deploy no servidor/k8s</pre>
<h2>Conceitos de cloud computing</h2>
<pre>IaaS:  EC2 (VMs), VPC (rede)          → infra como serviço
PaaS:  Elastic Beanstalk, Render, Railway → deploy sem gerenciar server
SaaS:  GitHub, Notion                  → software pronto
FaaS:  Lambda, Cloud Functions         → código por evento

Modelo de preço: paga o que usa (vs datacenter próprio)</pre>
<h2>AWS: os serviços que importam primeiro</h2>
<pre>Compute:  EC2 (VM), Lambda (serverless), ECS/EKS (containers)
Storage:  S3 (quaisquer arquivos), EBS (disco)
Network:  VPC, ALB (load balancer), Route53 (DNS), CloudFront (CDN)
Database: RDS (gerenciado), DynamoDB (NoSQL)
IAM:      quem pode o quê (políticas — O serviço mais importante!)
CloudWatch: logs e métricas</pre>
<h2>IAM: segurança cloud nº 1</h2>
<pre>- Nunca use root da conta no dia a dia
- Users/roles com MENOR privilégio possível
- MFA obrigatório para humanos
- Access keys ROTACIONADAS; prefira roles temporárias
- Budget alarm desde o dia 1 (fatura surprise é real)</pre>
<h2>Observabilidade</h2>
<pre>Logs:     centralizados (CloudWatch, Loki, ELK)
Métricas:  Prometheus + Grafana (padrão mercado)
Tracing:   OpenTelemetry (pedidos através de serviços)
Alertas:   page quando SLA queima, não "disco 80%"

SLO/SLI:  defina o que é "funcionando" com números</pre>
<h2>Custos: a habilidade invisível</h2>
<ul>
<li>Tagge tudo (time, ambiente, serviço) → sabe quem gastou o quê</li>
<li>Ambientes dev: desligar fora do expediente (economia de 60%+)</li>
<li>Reserved Instances/Savings Plans para carga estável</li>
<li>CloudFinOps é carreira inteira — e salário alto</li>
</ul>
<div class="tip">💡 DevOps não é ferramenta, é cultura: você constrói, você opera (you build it, you run it). Aprenda o ciclo completo: código → teste → deploy → monitor → on-call. É o perfil mais completo da engenharia.</div>`
    }
  ]
},
{
  id: 'datascience',
  name: 'Ciência de Dados',
  icon: '📈',
  tag: 'Dados',
  duration: '240 dias',
  category: 'Tecnologia',
  desc: 'Coletar, limpar, analisar e comunicar dados — a profissão que transforma dados em decisão.',
  lessons: [
    {
      id: 'ds-1', title: 'O fluxo do dado: do caos à decisão', minutes: 13,
      content: `
<h2>O pipeline completo</h2>
<pre>Coleta → Limpeza → Exploração → Modelagem →
Comunicação → Ação

A maioria dos dados "ruins" é limpeza mal feita,
não modelagem errada.</pre>
<h2>Tipos de dados</h2>
<pre>Estruturado:   tabelas (SQL, CSV) — 80% dos casos
Semiestruturado: JSON, XML, logs
Não estruturado: texto, imagem, áudio, vídeo</pre>
<h2>Coleta</h2>
<ul>
<li>APIs REST (dados públicos: governos, bolsa, clima)</li>
<li>Web scraping (respeitando robots.txt e ToS!)</li>
<li>Webhooks e eventos (dados de produto)</li>
<li>Bancos (export, CDC)</li>
</ul>
<h2>Limpeza: 80% do trabalho real</h2>
<pre>Problemas clássicos:
- valores faltantes (NaN, null, vazio) → remover/imputar
- duplicatas → deduplicar por chave
- outliers → investigar (é erro ou é o mundo real?)
- formatos inconsistentes ("25", "25 anos", "25,5")
- datas em formatos diferentes

Ferramentas: pandas (Python), SQL, OpenRefine,
Excel/Sheets para volumes pequenos</pre>
<h2>Análise exploratória (EDA)</h2>
<pre>objetivo: conhecer os dados antes de modelar
1. Estatísticas descritivas (média, mediana, dist)
2. Distribuições (histogramas)
3. Relações (scatter, correlação)
4. Agrupamentos (group by)
5. Hipóteses que surgem AQUI</pre>
<h2>Comunicação: a habilidade que te promove</h2>
<pre>Regra: analista que não comunica = não existe.

- Comece pela RESPOSTA, não pela metodologia
- Gráfico limpo &gt; tabela complexa
- "Dados mostram X, então sugiro Y"
- Audience: técnico? executivo? → linguagem diferente
- Storytelling: contexto → tensão → resolução</pre>
<h2>Stack do cientista de dados</h2>
<pre>SQL:       OBRIGATÓRIO (toda entrevista)
Python:    pandas, numpy, matplotlib, scikit-learn
Notebooks: Jupyter (exploração interativa)
BI:        Power BI, Tableau, Metabase (dashboards)
Versionamento: Git (sim, dados também!)</pre>
<div class="tip">💡 Ciência de dados = estatística + programação + negócios. Quem só tem uma das três não dura. A terceira (negócios) é a mais esquecida e a que mais diferencia salário.</div>`
    },
    {
      id: 'ds-2', title: 'Estatística aplicada e SQL analítico', minutes: 14,
      content: `
<h2>SQL analítico: além do básico</h2>
<pre>-- window functions (o poder analítico):
SELECT
  vendedor,
  mes,
  receita,
  SUM(receita) OVER (PARTITION BY vendedor ORDER BY mes) AS acumulado,
  AVG(receita) OVER (PARTITION BY vendedor) AS media_vendedor,
  ROW_NUMBER() OVER (ORDER BY receita DESC) AS ranking
FROM vendas;

-- CTEs (queries legíveis em camadas):
WITH mensal AS (
  SELECT date_trunc('month', data) AS mes, SUM(total) AS receita
  FROM pedidos GROUP BY 1
)
SELECT mes, receita,
  LAG(receita) OVER (ORDER BY mes) AS mes_anterior
FROM mensal;</pre>
<h2>Estatística que resolve negócio</h2>
<pre>A/B test (o santo graal):
1. Hipótese: "botão verde aumenta clique em 5%"
2. Dividir tráfego 50/50 (randomização!)
3. Coletar até tamanho amostral suficiente
4. Teste de significância (p-valor &lt; 0,05)
5. DECIDIR com base em dados, não em opinião

Tamanho amostral: mais dados ≠ sempre melhor;
  o necessário é calculado (poder estatístico)</pre>
<h2>Correlação vs causalidade (de novo, com raiva)</h2>
<pre>Pizza vendida ↔ afogamentos: correlação 0.8!
Causa real: verão (confounding variable).

Para CAUSALIDADE: experimento controlado (A/B)
ou métodos causais (DID, regressão com controles).

Pergunta que salva carreiras:
"Eu poderia ter CAUSED isso, ou só observei?"</pre>
<h2>Métricas de negócio que importam</h2>
<pre>Retention:   % que volta (a métrica nº 1 de produto)
Churn:       % que cancela
LTV:         valor no tempo do cliente
CAC:         custo de aquisição (LTV:CAC &gt; 3 = saudável)
Cohort:      análise por grupo de entrada (não misture!)
Funil:       conversão por etapa (visitante → lead → cliente)</pre>
<h2>Dashboard que os executivos OLHAM</h2>
<ul>
<li>1 tela, 5-7 métricas, objetivo claro</li>
<li>Tendência no tempo &gt; número isolado</li>
<li>Meta/real sempre visível</li>
<li>Drill-down para o detalhe quando necessário</li>
<li>Atualização automática (ninguém confia em dashboard stale)</li>
</ul>
<div class="tip">💡 A pergunta certa em toda reunião de dados: "O que vamos FAZER diferente com essa informação?" Análise sem ação é hobby.</div>`
    }
  ]
}
];