/* ============ CURSOS EXTRA 6: 18 CURSOS (total = 100) ============ */

const COURSES_EXTRA6 = [
{
  id: 'agile', name: 'Scrum e Métodos Ágeis', icon: '🔄', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Como times de verdade entregam valor: Scrum, Kanban, cerimônias e a cultura ágil que funciona.',
  lessons: [
    {
      id: 'agil-1', title: 'O Manifesto Ágil e o Scrum', minutes: 13,
      videoSearch: 'scrum agile cursobasico',
      content: `
<h2>O manifesto (2001) e o que ele mudou</h2>
<p>17 desenvolvedores se juntaram e propuseram: indivíduos e interações mais que processos; software funcionando mais que documentação; colaboração com o cliente mais que negociação de contrato; responder a mudanças mais que seguir um plano. Não é antiprocesso — é valorizar mais cada lado.</p>
<h2>Scrum: os papéis</h2>
<pre>Product Owner (PO): dono do VALOR do produto;
  prioriza o backlog (o que fazer primeiro)
Scrum Master: facilitador do processo; remove
  impedimentos; guarda a cultura (não é chefe)
Time de Desenvolvimento: 3-9 pessoas multifuncionais,
  auto-organizadas (quem faz, decide como fazer)</pre>
<h2>Os artefatos</h2>
<pre>Product Backlog: lista ordenada de tudo que
  o produto pode ter (itens = user stories:
  "como [usuário], quero [ação], para [benefício]")
Sprint Backlog: o que o time se compromete
  a entregar na sprint
Incremento: o produto funcionando ao fim da
  sprint (critério: "pronto" = Definition of Done)</pre>
<h2>As cerimônias (events)</h2>
<pre>Sprint: ciclo de 1-4 semanas (ritmo fixo)
Planning: o que entra na sprint e como
Daily (15 min): o que fiz, o que farei,
  o que me bloqueia — status, não relatório
Review: demo do incremento com stakeholders
Retrospectiva: o time reflete e melhora o
  processo (a cerimônia que faz as outras
  funcionarem)</pre>
<h2>Story points e velocidade</h2>
<p>Estimativa RELATIVA (comparada com referência, não em horas). A velocidade (pontos entregues por sprint) emerge — não se cobra meta de pontos (vira jogo).</p>
<div class="tip">💡 Certificação: Scrum Fundamentals/PSM I (Scrum.org) ou CSPO — baratas e pedidas. Estude pelo Guide oficial do Scrum (grátis em scrumguides.org).</div>`
    },
    {
      id: 'agil-2', title: 'Kanban, métricas e ágil fora do TI', minutes: 12,
      videoSearch: 'kanban metricas fluxo',
      content: `
<h2>Kanban: o fluxo contínuo</h2>
<pre>Princípios: visualizar o trabalho (quadro),
  limitar WIP (trabalho em progresso),
  gerir o fluxo, tornar políticas explícitas,
  melhorar continuamente

Quadro clássico: A FAZER | FAZENDO (WIP limit!) | FEITO
Colunas com limite: "FAZENDO (máx 3)"
  → parar de começar e COMEÇAR A TERMINAR
Métrica: lead time / cycle time (quanto tempo
  cada item leva do início ao fim)</pre>
<h2>Scrum × Kanban × Scrumban</h2>
<pre>Scrum: sprints fixas, papéis definidos
  (times com demanda previsível)
Kanban: fluxo contínuo, sem sprints
  (suporte, operações, demandas variáveis)
Scrumban: híbrido (sprints + limite de WIP)</pre>
<h2>Métricas ágeis (as que importam)</h2>
<pre>Burn-down: trabalho restante vs tempo
  (a sprint vai acabar no prazo?)
Velocity: pontos por sprint (previsibilidade,
  não meta)
Lead time: ideia → entrega (velocidade de
  resposta ao cliente)
DORA (devops): deploy frequency, lead time
  for changes, MTTR, change failure rate
  → as 4 métricas que provam cultura ágil</pre>
<h2>Ágil fora de TI</h2>
<ul>
<li>Marketing: sprints de campanha, retro semanal</li>
<li>Educação: projetos com ciclos e feedback</li>
<li>Pessoal: backlog pessoal priorizado + revisão semanal (o método mais subestimado)</li>
</ul>
<h2>Anti-padrões (o ágil falso)</h2>
<pre>❌ "Fake agile": dailies viram interrogatório,
  retros que ninguém muda nada, sprint sem
  planning real
❌ Métrica como meta (velocity 100 a qualquer
  custo = story points inflados)
❌ Scrum master como escrov... como escravo
  do time (ele é facilitador, não babá)
❌ "O PO decide sozinho" (prioridade sem
  time e sem cliente = aposta)</pre>
<div class="tip">💡 Prática: rode uma sprint PESSOAL de 1 semana: backlog suas tarefas, planning de domingo, daily de 5 min (notas), review + retro no domingo. Em 4 semanas você tem clareza absurda do que atrasa sua vida.</div>`
    }
  ]
},
{
  id: 'product', name: 'Product Management', icon: '🎯', tag: '120 aulas · 240 dias', category: 'Negócios', duration: '240 dias',
  desc: 'A ponte entre negócio, tecnologia e UX: descobrir, priorizar e entregar produtos que as pessoas querem.',
  lessons: [
    {
      id: 'pmx-1', title: 'O que faz um PM e discovery', minutes: 13,
      videoSearch: 'product management curso basico',
      content: `
<h2>O papel: o "CEO do produto" (sem a arrogância)</h2>
<pre>PM = interseção de negócio × tecnologia × UX
  → decide O QUE construir e POR QUÊ
  (não gerencia pessoas — gera CLAREZA)

Responsabilidades:
  - visão e estratégia do produto
  - backlog e priorização
  - discovery (o que construir?)
  - alinhamento stakeholder (vendas, tech,
    design, liderança, cliente)
  - métricas de resultado (não de output)</pre>
<h2>Discovery: não construa a coisa errada</h2>
<pre>Problema antes de solução:
  "queremos um app" → QUE PROBLEMA isso
  resolve, PARA QUEM, com que frequência?

Métodos de discovery contínuo:
  - entrevistas com usuários (5 já revelam
    85% dos problemas — Nielsen)
  - análise de dados (onde as pessoas
    desistem? o funil diz)
  - protótipos de papel (testar antes de
    codar custa R$ 0)
  - jobs to be done: "o usuário CONTRATA
    o produto para QUANDO... para [situação]?"</pre>
<h2>Priorização: as frameworks</h2>
<pre>RICE: Reach × Impact × Confidence ÷ Effort
  (alcance, impacto, confiança, esforço)
MoSCoW: must/should/could/won't
  (o clássico)
Value vs Complexity: quadrante rápido
  (quick wins > big bets incertas)
Kano: básico / performance / delírio
  (o que é esperado, o que encanta, o que
  diferencia — e o que ninguém quer)</pre>
<h2>OKRs: o alinhamento</h2>
<pre>O (objetivo): inspirador, qualitativo
  "Ser o app mais amado do commute"
KR (key results): mensuráveis, 3-5
  KR1: NPS &gt; 60
  KR2: retenção D30 &gt; 40%
  KR3: tempo médio de onboarding &lt; 2 min

⚠ OKR não é meta de RH para cobrar —
  é o norte do time (se virar checklist
  de bônus, morreu)</pre>
<div class="tip">💡 Primeiro passo real: pegue um app que você usa e escreva o product backlog dele como se fosse PM (20 user stories priorizadas com RICE). Esse exercício é o "case" que abre entrevista de PM júnior.</div>`
    },
    {
      id: 'pmx-2', title: 'Métricas, roadmap e a rotina do PM', minutes: 12,
      videoSearch: 'product metrics roadmap A B testing',
      content: `
<h2>Métricas de produto (as 5 categorias)</h2>
<pre>AQUISISIÇÃO... AQUISIÇÃO: CAC, canais
ATIVÇÃO: % que completa o "aha moment"
  (o primeiro valor percebido)
RETENÇÃO: a métrica que não mente
  (D1, D7, D30; curvas de retenção)
RECEITA: LTV, ARPU, conversão
  (LTV:CAC &gt; 3 = saudável)
RECOMENDAÇÃO/REFERÊNCIA: NPS, orgânico

NORTH STAR METRIC: 1 métrica que resume
  o valor entregue (ex: Spotify =
  minutos ouvidos; Airbnb = noites
  reservadas) → alinha o time inteiro</pre>
<h2>A/B testing: decidir com dados</h2>
<pre>1. Hipótese: "se mudarmos X, métrica Y sobe"
2. Dividir tráfego (50/50, randomizado)
3. Tamanho amostral calculado (poder
   estatístico — não teste por 2 dias!)
4. Significância (p &lt; 0,05) — e cuidado
   com picos de novelty
5. ⚠ Nem todo teste deve vencer: teste
   que NÃO muda métrica também é resposta
   (aprende o que não funciona)</pre>
<h2>Roadmap: now / next / later</h2>
<pre>❌ Roadmap com datas ("feature X em março")
   → vira promessa inquebrável
✅ Roadmap por RESULTADO e ordem:
   Now: o time está fazendo (compromissos)
   Next: validado, entra na próxima sprint
   Later: hipóteses (ainda sem discovery)

Temas (themes) &gt; features soltas:
   "Reduzir churn no onboarding" agrupa
   5 features com um objetivo claro</pre>
<h2>A rotina do PM (o dia real)</h2>
<pre>Manhã: métricas do dia (dashboard), daily
  do time (bloqueios), 1 conversa com
  stakeholder/cliente
Tarde: refinement do backlog, escrita
  (PRD/specs), decisão priorizada,
  discovery (entrevista ou dados)
Semana: review com stakeholders, retro,
  análise semanal de métricas
⚠ Blocos de foco no calendário: PM sem
  bloco de escrita/pensamento só apaga
  incêndios</pre>
<h2>Documentos essenciais</h2>
<ul>
<li> PRD (Product Requirements Document): problema, solução, métricas de sucesso, escopo</li>
<li> One-pager de visão: por que este produto existe</li>
<li> Release notes: comunicação com cliente (skill subestimada)</li>
</ul>
<div class="tip">💡 Carreira: APM (Associate PM) → PM → Senior → Group/VP. Salários: R$ 8-20k (júnior/pleno), R$ 20-45k (sênior), muito além em startups globais remotas. O caminho de entrada mais rápido: seja o PM do seu próprio projeto (side project com discovery + métricas documentadas).</div>`
    }
  ]
},
{
  id: 'impressao-3d', name: 'Impressão 3D e Prototipagem', icon: '🖨', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Do arquivo ao objeto: FDM e resina, fatiamento, materiais e como a manufatura aditiva virou negócio.',
  lessons: [
    {
      id: 'ip3-1', title: 'Tecnologias e o fluxo completo', minutes: 13,
      videoSearch: 'impressao 3d curso basico fdm',
      content: `
<h2>As tecnologias (o mapa)</h2>
<pre>FDM/FFF (filamento termoplástico):
  a mais comum e barata; PLA, ABS, PETG,
  TPU (flexível), nylon, fibra de carbono
  → qualidade: camadas visíveis (0,1-0,3 mm)
  → custo: impressora R$ 1.200-4.000
RESINA (SLA/DLP/LCD):
  luz cura resina líquida; detalhes ABSURDOS
  (minúrias, joias, dentário)
  → resina tóxica (luvas + ventilação!)
  → pós-cura UV obrigatória
SLS (sinterizado a laser): pó de nylon
  fundido por laser; peças funcionais fortes
  → industrial (US$ 100k+)
Outros: metal (DMLS/SLM — aero/med),
  argila (cerâmica), areia (fundição),
  comida (chocolate/pizza — sim)</pre>
<h2>O fluxo completo (do arquivo à peça)</h2>
<pre>1. MODELAGEM: CAD próprio (Fusion 360,
   FreeCAD, Tinkercad para iniciantes)
   ou download (Printables, Thingiverse,
   MakerWorld)
2. ORIENTAÇÃO: posição na mesa afeta
   suportes e força entre camadas
3. FATIAMENTO (slicer): Cura, PrusaSlicer,
   Orca — gera o G-code (camada a camada)
4. IMPRESSÃO: primeiro layer é o crítico
   (aderência: bed limpo + levelado)
5. PÓS: remover suportes, lixar,
   pintura (primer → spray → verniz)</pre>
<h2>Parâmetros que importam</h2>
<pre>Camada (layer height): 0,2 mm padrão;
  0,08 detalhes; 0,28 velocidade
Preenchimento (infill): 10-20% basta para
  a maioria das peças (gyroid &gt; grid)
Paredes (perimeters): 2-3 (mais forte que
  mais infill)
Temperatura: PLA 200-220°C; ABS 240-260
  (+câmara fechada senão racha)
Suportes: onde necessário; tree supports
  economizam material</pre>
<h2>Materiais: quando usar cada</h2>
<pre>PLA: o padrão (biodegradável, sem cheiro,
  rígido; degrada com calor/UV)
PETG: o "ABS fácil" (resistente,
  à prova d'água, comida-safe relativo)
ABS/ASA: resistente ao impacto e calor;
  ASA = o de exterior (não amarela)
TPU: flexível (capas, vedações, próteses)
Nylon+CF: engenharia (leves e fortes)
Resina tough/ABS-like: peças funcionais
  pequenas com detalhe</pre>
<div class="tip">💡 Comece: compre um filamento de PLA e imprima 3 benchmarks (calibration cube, Benchy, telefone suporte... suporte de celular). Errar 10x é o método — cada falha (spaghetti, warping, elephant foot) tem nome e solução no YouTube.</div>`
    },
    {
      id: 'ip3-2', title: 'Aplicações reais e o negócio da manufatura aditiva', minutes: 12,
      videoSearch: 'impressao 3d negocios aplicacoes',
      content: `
<h2>Onde a impressão 3D muda jogos</h2>
<pre>PROTOTIPAGEM: caixa de produto em 24h
  (antes: usinagem/CNC = dias + caro)
FERRAMENTAIS: molds, jigs, fixtures da
  própria fábrica (imprimir a peça que
  imprime a peça — o "bootstrap")
MEDICINA: próteses de mão (R$ 50 de
  material vs R$ 5.000), guias cirúrgicos,
  modelos pré-operatórios, órteses
  infantis (a criança "cresce" e a
  órtese é reimpressa — custo zero)
ARQUITETURA/ENGENHARIA: maquetes em horas
  (antes: semanas de artesão)
EDUCAÇÃO: aprender geometria/física
  com o objeto na mão
PEÇAS DESCONTINUADAS: o carro dos anos
  90 que não tem reposição — você
  reverse-engineer e reimprime (o caso
  mais nobre: manter o mundo funcionando)</pre>
<h2>O negócio: prestação de serviço</h2>
<pre>1. IMPRESSÃO SOB DEMANDA: catálogo
   (MakerWorld/Printables tem milhões de
   modelos) + sua capacidade de imprimir
   → cobrar por grama/hora de máquina
2. NICHO LOCAL: peças reposição,brindes,
   placas, troféus, cosméticos gamers,
   peças industriais (a mina de ouro B2B: a fábrica que depende de peça importada paga bem por reposição local em 48h)
3. PRODUTO PRÓPRIO: artesanato técnico
   (luminárias, organizadores, decorativos, action figures)
4. DESIGN: vender modelos (STL) em
   marketplaces (renda passiva real)</pre>
<h2>Precificação</h2>
<pre>PREÇO = material + (horas máquina × tarifa)
        + post-processo + margem

Ex: Benchy grande
  material (80 g PLA): R$ 10
  máquina (8h × R$ 2/h): R$ 16
  post-processo: R$ 10
  subtotal: R$ 36 → venda R$ 70-90
⚠ Horímetro = o custo real
  (impressora 24/7 comunitária é o
  modelo de factory</pre>
<h2>Limites honestos</h2>
<ul>
<li>Velocidade: produção em massa ainda é injeção (a 3D ganha em customização e lotes pequenos)</li>
<li>Resina: manejo tóxico exige disciplina (ventilação, luvas, descarte correto)</li>
<li>Design for AM: peças devem ser pensadas para o processo (suportes mínimos, força entre camadas, tolerâncias)</li>
</ul>
<div class="tip">💡 Tendência: a manufatura aditiva descentraliza a produção (cada bairro com "fábrica de peças"), assim como a internet descentralizou a informação. Quem opera máquinas + entende materiais + resolve problema de cliente constrói negócio local com margem global.</div>`
    }
  ]
},
{
  id: 'cad', name: 'CAD e Desenho Técnico', icon: '📐', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'A linguagem universal da engenharia: desenho técnico, CAD 2D/3D e BIM — do lápis ao modelo digital.',
  lessons: [
    {
      id: 'cdx-1', title: 'Desenho técnico: a linguagem da engenharia', minutes: 13,
      videoSearch: 'desenho tecnico curso norm',
      content: `
<h2>Por que desenho técnico importa</h2>
<p>Desenho é o contrato entre ideia e execução: uma peça mal desenhada é mal fabricada. Normas (ABNT/ISO) são a gramática — todo engenheiro, técnico e designer lê e escreve essa língua.</p>
<h2>As projeções: como o 3D vira 2D</h2>
<pre>DIEDRICO (europeu/Brasil): o cilindro
  com 2 círculos... → 2 retângulos +
  2 círculos em vistas separadas
  → padrão ISO no Brasil
AMERICANO (1º diedro... primeiro diedro):
  vistas "empilhadas" (o cilindro entre
  as vistas)
Regra de ouro: cada vista mostra 2 dimensões;
  3 vistas (frente, topo, lado) + isométrica</pre>
<h2>Cotas: a informação que fabrica</h2>
<pre>CADA dimensão tem: linha de cota (com
  setas), linha de apoio, valor
  → NUNCA duplamente cotar a mesma dimensão
  → cotar da superfície de referência
    (datum) — onde a peça ENCAIXA
Tolerâncias: 10 ± 0,1 (ajuste), 10 H7/g6
  (encaixe precisa — eixos e mancais)
Acabamento: símbolos de rugosidade (Ra)
  — a superfície "lisa" tem número</pre>
<h2>Elementos especiais</h2>
<ul>
<li>Secções: corte interno (hachuras 45° mostram o material)</li>
<li>Detalhes: ampliação de região crítica</li>
<li>Simbologia: roscas, chavetas, soldas, eixos</li>
<li>Legendas e carimbo: título, escala, material, autor, data, revisão (o documento vive do carimbo)</li>
</ul>
<h2>Ferramentas: o espectro</h2>
<pre>TINKERCAD (tinkercad.com): 3D para
  iniciantes absoluto (blocos) — comece aqui
FREECAD: open source, paramétrico,
  a porta de entrada séria
FUSION 360 (Autodesk): o padrão maker/
  startup (grátis para uso pessoal)
SOLIDWORKS/CATIA/NX: indústria (cars,
  aero) — caros, empregados, poderosos
AutoCAD: o 2D clássico (arquitetura,
  elétrica — ainda onipresente)</pre>
<div class="tip">💡 Prática: desenhe seu próprio quarto em escala (1:50) no papel milimetrado E no Tinkercad/Fusion. Depois meça a mesa real: se o modelo bate, você entendeu escala. Se não, volte ao lápis.</div>`
    },
    {
      id: 'cdx-2', title: 'CAD 3D paramétrico e BIM', minutes: 12,
      videoSearch: 'cad 3d parametrico bim curso',
      content: `
<h2>O paradigma paramétrico</h2>
<pre>Você descreve a INTENÇÃO, não o desenho:
  "este furo está no centro, com 8 mm,
   e se o eixo mudar, o furo acompanha"

Fluxo: sketch (2D com restrição) →
  recurso (extrusão, revolução, filete) →
  histórico de operações (árvore)
  → mudar uma dimensão refaz TUDO
Restrições (coincidentes, paralelas,
  perpendiculares, simetria) = a alma
  do modelo (sem elas, é desenho livre)</pre>
<h2>Boas práticas de modelagem</h2>
<ul>
<li>Nomeie os corpos/recursos (o "modelo espaguete" é pesadelo de manutenção)</li>
<li>Sketches simples e simétricos (histórico curto = modelo estável)</li>
<li>Use montagens (assembly) para produtos com peças múltiplas</li>
<li>Planilha ligada a parâmetros (o "configurador": muda tamanho, o modelo inteiro se adapta)</li>
</ul>
<h2>BIM: o 3D da construção civil</h2>
<pre>BIM (Building Information Modeling):
  não é só 3D — é INFORMAÇÃO
  (cada parede tem material, custo,
  fornecedor, manutenção)

Revit (Autodesk) é o líder; ArchiCAD,
  Tekla (estrutural)
→ Compatibilização:
  arquitetura + estrutura + hidráulica
  no mesmo modelo (o "clash detection"
  acha o cano que atravessa a viga
  ANTES da obra)
→ 4D (tempo/obra), 5D (custos)
→ No Brasil: Decreto 10.306/2020
  incentiva BIM em obras públicas —
  e os escritórios contratam</pre>
<h2>Setores e empregos</h2>
<ul>
<li>Manufatura: peças, moldes, tooling (CAD mecânico)</li>
<li>Construção: BIM (arquitetura/estrutura/MEP)</li>
<li>Elétrica/eletrônica: esquemas e PCBs (Altium, KiCad — open source e excelente)</li>
<li>Áeroespacial/automotivo: superfícies (CATIA, NX)</li>
</ul>
<h2>KiCad: o eletrônico que vale estudar</h2>
<p>Esquemático + PCB em ferramenta open source gratuita; a comunidade maker gigante; bibliotecas de componentes prontas; saída para fabricação (JLCPCB/PCBWay) barata. Do schematic ao PCB impresso em 1 semana — o hardware também é ofício digital.</p>
<div class="tip">💡 Certificação/diferencial: curso de CAD mecânico + portfólio de 5 peças modeladas do zero (com desenho técnico cotado) = o kit que contratadores procuram. Fusion 360 tem certificação oficial (Autodesk Certified) gratuita para estudar.</div>`
    }
  ]
},
{
  id: 'domotica', name: 'Automação Residencial e Smart Home', icon: '🏠', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Sua casa inteligente de verdade: protocolos, automações, energia e privacidade — sem dependência de gigante.',
  lessons: [
    {
      id: 'domo-1', title: 'Protocolos e arquitetura', minutes: 13,
      videoSearch: 'domotica smart home protocolos zigbee',
      content: `
<h2>O que é casa inteligente (de verdade)</h2>
<p>Não é "falar com o Alexa para ligar a luz" — é a casa que PERCEBE, DECIDE e AGE sozinha (presença, luz, horário, clima, energia, segurança). Automação real resolve problemas; gadget isolado é colecionável.</p>
<h2>Os protocolos (o mapa)</h2>
<pre>ZIGBEE: malha (cada dispositivo repe
  sinal), baixo consumo, milhares de
  devices (Xiaomi, Aqara, Philips Hue)
  → o melhor custo/benefício
Z-WAVE: malha, frequência própria
  (menos interferência, mais caro)
WI-FI: todo device precisa do roteador
  (fácil, mas consome e lota a rede)
  → para devices de alto tráfego
BLUETOOTH/BLE: curto alcance, direto
  (fechaduras, sensores de porta)
 MATTER: o padrão unificador
  (Apple/Google/Amazon/Samsung) —
  "USB do smart home": interoperável,
  sobre Thread (malha) ou Wi-Fi/Ethernet
MQTT: o protocolo dos geeks (broker
  local, tudo seu) — base do Home
  Assistant</pre>
<h2>Arquitetura: hub, nuvem ou local?</h2>
<pre>HUB CENTRAL (Home Assistant, Homey,
  Hubitat/Sonoff):
  → roda LOCAL (sem nuvem = sem latência,
  sem queda de internet, privado)
  → integra Zigbee/Z-Wave/Wi-Fi/MQTT
CLOUD-FIRST (Alexa/Google/Aqara app):
  → fácil de começar; depende de empresa
  → device de empresa que fecha =
    device morto na sua casa
REGRA: comece cloud para testar, migre
  para local quando vire estilo de vida</pre>
<h2>Home Assistant: o coração local</h2>
<pre>Instalação: Raspberry Pi + SSD (R$ 400)
  ou Docker em qualquer máquina
  ou Home Assistant Yellow (oficial)
Interface: dashboards, automações
  (gatilho → condição → ação),
  +1000 integrações (HACS: a comunidade)
Exemplo de automação:
  GATILHO: presença (celular) + horário
  CONDIÇÃO: sol a pino
  AÇÃO: fechar cortinas + ligar ar
  → a casa decide sem você</pre>
<h2>Rede: a fundação</h2>
<ul>
<li> VLAN/rede de IoT separada: dispositivos inteligentes isolados do seu notebook (segurança)</li>
<li> Roteador estável > qualquer device (o Vilão... o vilão nº 1 de "casa lenta" é rede mal configurada)</li>
<li> 5 GHz para streaming; 2.4 GHz para IoT (alcance)</li>
</ul>
<div class="tip">💡 Kit inicial (R$ 300-600): 1 smart bulb Zigbee, 1 sensor de porta/movimento, 1 plugue inteligente + hub compatível. Automatize 1 problema real (luz do corredor à noite, rega das plantas) antes de colecionar gadgets.</div>`
    },
    {
      id: 'domo-2', title: 'Automações que valem, energia e privacidade', minutes: 12,
      videoSearch: 'automacao residencial energia privacidade',
      content: `
<h2>As automações que resolvem (o panteão)</h2>
<pre>CHEGADA/SAÍDA: geofencing (celular
  detecta distância → luzes, ar e
  alarme se ajustam sozinhos)
CONFORTO: temperatura/húmido disparam
  ventilador/umidificador
SEGURANÇA: sensor de fumaça/gás/inundação
  → alarme + corte de válvula + notificação
  (o que salva casa e vida de verdade)
ENERGIA: solar + bateria + automação
  → casa gasta energia quando o sol
  é barato/abundante (o futuro que já
  chegou: tarifa branca + excedente
  vendido)
LUZ NATURAL: sensor de luminosidade
  ajusta cortinas/persianas (conforto
  + ar condicionado menos work)</pre>
<h2>Segurança da casa inteligente</h2>
<ol>
<li> Senhas únicas e fortes em TUDO (o padrão "admin/admin" é convite)</li>
<li> 2FA onde existir; firmware atualizado (o device esquecido é a porta dos fundos)</li>
<li> Rede de IoT isolada (VLAN/guest): hackearam a webcam? o notebook está fora de alcance</li>
<li> Desligue devices que não usa (câmera na sala = espiã potencial)</li>
<li> Prefira devices locais (Matter/Thread/Zigbee local) aos cloud-only</li>
</ol>
<h2>Energia: a casa como usina</h2>
<pre>SOLAR RESIDENCIAL:
  o Brasil é potência (resolução
  ANEEL... norma de geração distribuída)
  → painel + inversor + monitoring;
  payback típico 4-6 anos
  → com bateria: autonomia e tarifa
    branca otimizada
CARRO ELÉTRICO em casa: modo 2 (tomada)
  ou modo 3 (wallbox 7,4-22 kW);
  automação carrega na solar de
  excess (o "V2H" chega ao Brasil)</pre>
<h2>Manutenção e evolução</h2>
<ul>
<li> BATERIAS: sensor de bateria baixa no dashboard (o sensor "morto" silencioso é a falha clássica)</li>
<li> BACKUP do Home Assistant (config + add-ons): restore em 30 min salva o mês</li>
<li> ESCALA: comece com 5 devices, aprenda padrões, só então expanda (casa inteligente é iteração, não compra)</li>
</ul>
<div class="tip">💡 Carreira: integrador de automação é o ofício em alta (instaladores certificados Zigbee/Matter, projetistas de hotelaria inteligente, manutenção preditiva). O mercado de retrofit (casas existentes) no Brasil é gigante e quase ninguém atende bem.</div>`
    }
  ]
},
{
  id: 'drones', name: 'Drones e Tecnologia Aérea', icon: '🚁', tag: '120 aulas · 240 dias', category: 'Tecnologia', duration: '240 dias',
  desc: 'Do voo à regulation: como pilotar, mapear, inspecionar e trabalhar com drones — inclusive como profissão.',
  lessons: [
    {
      id: 'dron-1', title: 'Voo, hardware e regulamentação', minutes: 13,
      videoSearch: 'drones curso basico voo regras',
      content: `
<h2>Como um drone voa</h2>
<pre>4 hélices = 4 graus de liberdade:
  2 pares em sentidos opostos
  (anti-torque)
  acelerar todas = sobe
  inclinar para frente = avança (os
  motores de trás aceleram)
IMU + GPS + barômetro: o "equilíbrio
  interno" (o drone se estabiliza sozinho)
Modos: GPS (estável, volta ao ponto se
  perder sinal) / optical flow (indoor) /
  manual (acrobático)
FPV: câmera em tempo real no goggles
  (a experiência imersiva real)</pre>
<h2>O hardware (o que importa na compra)</h2>
<pre>CÂMERAS: sensor (1/1.3" é o bom),
  4K/60fps, gimbal de 3 eixos (estabilização)
AUTONOMIA: 25-45 min (o limite físico
  das baterias de lítio)
TRANSMISSÃO: O3/O4 (DJI) = 10-20 km
  de vídeo estável
ANTIVENTO: nível 5 (resiste a ~30 km/h)
SEGURANÇA: return-to-home por bateria
  baixa/sinal perdido; geofencing</pre>
<h2>Regulamentação no Brasil (DECEA)</h2>
<pre>CATEGORIAS:
  &lt; 250 g: regras leves (brinquedo...)
  → ainda assim: não voe sobre pessoas
  250 g - 25 kg: cadastro no SISANT
    (gratuito) para voar acima de
    limites; acima de 25 kg: certificado
REGRAS GERAIS:
  - máx 120 m de altura
  - visão direta (VLOS) ou com
    observador (FPV)
  - afastamento de aeroportos
    (aeródromos: zona de restrição — cheque no portal DECEA antes de TODO voo)
  - não sobrevoe multidões
  - identifique o drone (matrícula
    ANAC para uso comercial)
  → multas: R$ 5.000+ e apreensão
  (a regra não é burocracia: é
  segurança aérea real)</pre>
<h2>Primeiro voo (o protocolo)</h2>
<ol>
<li>Área aberta, sem pessoas, sem obstáculos; vento &lt; 20 km/h</li>
<li>Bateria carregada (das 2: drone E controle)</li>
<li>Calibração de bússola/IMU no app</li>
<li>Modo iniciante (velocidade limitada, retorno automático ativo)</li>
<li>Voo baixo e lento: aprenda a resposta aos comandos</li>
<li>SIMULADOR antes (DJI Flight Simulator, Liftoff, Velocidrone): 2 horas de simulador = o primeiro voo real sem susto</li>
</ol>
<div class="tip">💡 Regulamentação é o filtro que separa profissional de amador: quem opera dentro das regras (cadastro, espaço aéreo, seguro) consegue contrato — e quem ignora, paga multa ou perde o drone.</div>`
    },
    {
      id: 'dron-2', title: 'Aplicações profissionais: mapeamento, inspeção e agro', minutes: 12,
      videoSearch: 'drones aplicacoes mapeamento agricultura',
      content: `
<h2>Os mercados que pagam</h2>
<pre>AGRO: NDVI (índice de vegetação: saúde da planta),
  pulverização (drones agrícolas: os drones de pulverização substituem trator
  em talhões pequenos e precisão
  cirúrgica), contagem de plantas,
  análise de solo por térmica
CONSTRUÇÃO: ortomosaico (mapa
  atualizado da obra), volumetria
  (cálculo de terra movida),
  acompanhamento semanal (o dono
  vê a evolução sem pisar no barro)
INSPEÇÃO: torres, linhas de
  transmissão, paneles solares,
  fachadas, chaminés
  → inspeção com drone custa 10x
  menos que rapel/balgão e é
  mais segura
MINERAÇÃO/MEIO AMBIENTE: volume
  de pilhas, mapeamento de áreas
  de degradação, busca e resgate, fiscalização
EVENTOS/MÍDIA: filmagem cinematográfica
  (o drone é a câmera que o cinema
  inteiro queria)</pre>
<h2>Mapeamento: a técnica</h2>
<pre>1. PLANEJAR: missão com sobreposição
   (70-80% front + 60-70% lateral
   → o software "costura" as fotos)
2. VOO: altitude define resolução
   (100 m ≈ 3 cm/pixel)
3. PROCESSAR: Pix4D, DroneDeploy,
   WebODM (open source) → ortomosaico,
   nuvem de pontos, modelo 3D
4. ANALISAR: medidas, volumes,
   curvas de nível, NDVI</pre>
<h2>Cinema eFPV... e FPV</h2>
<pre>DJI FPV/Analog FPV: a câmera que
  atravessa janelas, persegue carros,
  faz "dive" — o estilo que virou
  linguagem própria (the FPV look)
Equipamento: goggles + drone FPV +
  prática (simulador obrigatório:
  FPV real sem treino = crash certo)</pre>
<h2>Carreira e certificação</h2>
<ul>
<li>certificado DECEA de piloto remoto — o caminho legal)</li>
<li>Operador de drone agrícola: NR-18/NR-35 (altura) + treinamento específico</li>
<li>Diária de operador: R$ 800-3.000 (agro/inspeção); mapeamento topográfico: projeto de R$ 3.000-15.000</li>
<li>Segmento em crescimento: fiscalização, seguro (vistoria prévia), bodycam... → energia (painel solar com térmica acha célula defeituosa)</li>
</ul>
<div class="tip">💡 Entrada real: compre um drone leve (DJI Mini, &lt;250 g), treine 20h no simulador, faça 10 voos livres, e ofereça 1 mapeamento de sítio/chácara de conhecido com ortomosaico gratuito — o case vira portfólio, o portfólio vira contrato.</div>`
    }
  ]
},
{
  id: 'seo', name: 'SEO e Posicionamento no Google', icon: '🔍', tag: '120 aulas · 240 dias', category: 'Marketing', duration: '240 dias',
  desc: 'Aparecer quando o cliente pesquisa: técnica on-page, conteúdo e autoridade — o tráfego que não para de trabalhar.',
  lessons: [
    {
      id: 'seo-1', title: 'Como o Google funciona e SEO técnico', minutes: 13,
      videoSearch: 'seo curso completo google',
      content: `
<h2>O motor por trás de tudo</h2>
<pre>3 fases: CRAWL (bots descobrem páginas)
→ INDEX (entendem e guardam)
→ RANK (ordenam por relevância
+ qualidade + autoridade)

Google quer 1 coisa: a melhor resposta
para a busca do usuário — e o conteúdo
que responde melhor sobe.</pre>
<h2>SEO técnico: a fundação</h2>
<pre>VELOCIDADE: Core Web Vitals
  (LCP &lt; 2,5s, CLS &lt; 0,1, INP &lt; 200 ms)
MOBILE-FIRST: o Google indexa a versão
  mobile (responsive é obrigatório)
HTTPS: sinal de segurança (básico hoje)
  → SEM robots.txt bloqueando o que
  deve ser indexado; SEM noindex
  acidental
SITEMAP.XML: o mapa para o robô
URLs limpas: /seo/curso-completo
  (não /p?id=4821)
DADOS ESTRUTURADOS (schema.org):
  o "idioma extra" para o Google
  (FAQ, produto, recipe, article —
  rich results na SERP)
CANONICAL: evita conteúdo duplicado
  (mesma página em várias URLs)</pre>
<h2>SEO on-page: cada página é um caso</h2>
<pre>TITLE: 50-60 caracteres, keyword no
  início + benefício ("SEO Curso
  Completo: do Zero ao Pro em 30 Dias")
META DESCRIPTION: 150-160, copywriting
  (não ranqueia diretamente — CTR sim)
H1: 1 por página, reflete a busca
H2/H3: estrutura semântica (o Google
  lê a hierarquia)
IMAGENS: alt descritivo + compressão
  (WebP) + nomes de arquivo descritivos
LINKS INTERNOS: conecte conteúdo
  relacionado (a autoridade flui;
  o usuário encontra mais)</pre>
<h2>Intenção de busca: o conceito que
   mudou o SEO</h2>
<pre>INFORMACIONAL: "como faz X" (blog)
COMERCIAL: "melhor X 2026" (comparativo)
TRANSACIONAL: "comprar X" (produto)
NAVEGacional: "site oficial X"
→ Escreva para a INTENÇÃO, não para
  a keyword. A keyword é o sintoma
  da intenção.</pre>
<div class="tip">💡 Ferramentas grátis: Google Search Console (OBRIGATÓRIO — é o Google falando com você), PageSpeed Insights, Keyword Planner, Google Trends. Paga: Ahrefs/Semrush (autoridade e keywords).</div>`
    },
    {
      id: 'seo-2', title: 'Conteúdo, autoridade e a estratégia que funciona', minutes: 12,
      videoSearch: 'conteudo seo link building',
      content: `
<h2>Conteúdo: o pilar e o cluster</h2>
<pre>PILLAR PAGE: o guia definitivo sobre
  o tema-mãe ("Guia Completo de X")
CLUSTER: 10-20 artigos que aprofundam
  subtemas, todos linkando entre si
  e de volta ao pilar
→ o Google entende domínio de tema
  (topical authority) e sobe o conjunto

Regra de ouro: 1 página = 1 intenção.
  Não misture "como faz" com "comprar"
  na mesma página (canibalização).</pre>
<h2>E-E-A-T: a qualidade que conta</h2>
<pre>Experience, Expertise, Authoritativeness,
  Trustworthiness (o framework do
  Quality Rater Guidelines)
→ autoria visível (quem escreveu,
  credenciais)
→ fontes citadas (dados, estudos)
→ site confiável (contato, sobre,
  política, reviews)
→ YMYL (Your Money Your Life): saúde,
 finanças, juridique... jurídico e
  compra exigem E-E-A-T REDOBRADO</pre>
<h2>Autoridade: links que importam</h2>
<pre>BACKLINK = voto de confiança
  → 1 link de site relevante e forte
  vale mais que 100 de diretório
COMO CONSEGUIR (white hat):
  - conteúdo 10x melhor (linkbait:
    estudos, ferramentas grátis,
    calculadoras, guias definitivos)
  - digital PR (dados exclusivos que
    jornalistas citam)
  - parcerias e guest posts com
    critérios (o site parceiro seria
    seu cliente? se não, é spam)
NUNCA: comprar link, PBN, troca
  em massa — o SpamBrain do Google
  pune (e o prejuízo é seu)</pre>
<h2>Métricas SEO (as que guiam)</h2>
<ul>
<li> Impressões e cliques na SERP (Search Console)</li>
<li> Posição média por keyword-cluster</li>
<li> CTR (se posição alta e CTR baixo: title/description fracos)</li>
<li> Conversão orgânica (tráfego que vira negócio — não só visitas)</li>
</ul>
<h2>A estratégia de 90 dias</h2>
<pre>Dias 1-30: técnico (GSC, velocidade,
  estrutura) + 10 conteúdos cluster
Dias 31-60: 20 conteúdos + linkbait
  (ferramenta/calculadora) + autorias
Dias 61-90: digital PR + atualização
  dos conteúdos antigos (content
  refresh: o SEO mais subestimado —
  página envelhecida recupera ranking)</pre>
<div class="tip">💡 Verdade incômoda: SEO é maratona (6-12 meses para resultado consistente) e composto (conteúdo bom ranqueia e vende por anos). É o tráfego mais barato por clique que existe — e o único que trabalha enquanto você dorme.</div>`
    }
  ]
},
{
  id: 'trafego', name: 'Tráfego Pago: Meta e Google Ads', icon: '📈', tag: '120 aulas · 240 dias', category: 'Marketing', duration: '240 dias',
  desc: 'Comprar atenção com retorno: estrutura de campanhas, criativos, métricas e otimização real.',
  lessons: [
    {
      id: 'traf-1', title: 'Estrutura de campanhas e leilão', minutes: 13,
      videoSearch: 'trafego pago meta ads google ads curso',
      content: `
<h2>Como funciona o leilão (a lógica)</h2>
<pre>Não é "quem paga mais vence":
  Lance × Qualidade da propaganda ×
  Taxa de conversão esperada
→ anúncio relevante e que converte
  paga MENOS por resultado
→ o jogo é qualidade, não só budget</pre>
<h2>Meta Ads (Facebook/Instagram)</h2>
<pre>OBJETIVO (escolha 1, não 3):
  reconhecimento / tráfego /
  engajamento / app / leads / vendas
  → o algoritmo entrega para quem
  CUMPRE o objetivo (errar o objetivo
  = resultado errrado)

ESTRUTURA:
  Campanha (objetivo + budget)
    → Conjunto (público + placement +
      budget por ad set)
      → Anúncio (criativo: imagem/
        vídeo + copy + CTA)

PÚBLICOS:
  núcleo (interesses/comportamentos)
  lookalike (semelhantes aos seus
  clientes — o ouro)
  retargeting (quem já te conhece —
  converte 3-10x mais)
  ⚠ advantage+ (IA entrega aberta):
  funciona, mas exige criativos
  fortes (o público é a IA)</pre>
<h2>Google Ads (intenção)</h2>
<pre>SEARCH: o usuário PESQUISA (intenção
  pronta) — keywords exata/frase/
  ampla (com controle)
  → negative keywords: o que corta
    prejuízo ("grátis" quando você
    é pago)
PMax: híbrido (busca+shopping+display+
  youtube com IA) — o padrão atual
  (exige feed e conversões bem configuradas)
SHOPPING: catálogo de produtos
  (feed Merchant Center)
DEMANDA... DEMAND GEN: o Google
  cria demanda (youtube/gmail/mapas)
  — topo de funil</pre>
<h2>Conversões: o alicerce</h2>
<pre>SEM rastreamento = sem campanha boa:
  Pixel Meta + Tag Google + API
  de conversões (iOS14+ matou o
  rastreamento antigo)
Eventos: ViewContent → AddToCart →
  Purchase (valores reais)
⚠ O algoritmo otimiza para o evento
  que você pede — peça o evento
  CERTO (compra, não clique)</pre>
<div class="tip">💡 Primeiros R$ 500 de teste: divida em 3 criativos × 2 públicos; deixe rodar 7 dias sem mexer (fase de aprendizado); mate o que tem CTR &lt; 1% ou CPA 2x acima da meta; escale o vencedor em 20-30% a cada 2-3 dias.</div>`
    },
    {
      id: 'traf-2', title: 'Criativos, métricas e otimização', minutes: 12,
      videoSearch: 'criativos Facebook ads otimização',
      content: `
<h2>Criativo: 70% do resultado</h2>
<pre>Hoje, com público automatizado (IA),
  o CRIATIVO É o direcionamento.

Formatos que funcionam (2026):
  UGC (vídeo "caseiro" de pessoa
  real — o rei do feed)
  Depoimento com resultado específico
  Demo do produto em 5s
  Before/after (com cuidado: políticas
  do Meta proíbem antes/depois em
  certos nichos — saúde/estética)
  Estático com texto forte (o
  subestimado que converte)

Anatomia do vídeo que para o scroll:
  0-3s: gancho visual/fala (o problema)
  3-15s: demonstração/transformação
  15-30s: prova + CTA único
LEGENDA: primeira linha = gancho
  (o resto é esconderijo do "mais")</pre>
<h2>Copy: as fórmulas</h2>
<pre>AIDA: Atenção → Interesse → Desejo → Ação
PAS: Problema → Agitação → Solução
4U: Urgent, Unique, Ultra-specific,
  Useful (título)
Prova específica: "2.347 alunos" &gt;
  "muitos alunos"; "em 30 dias" &gt;
  "rápido"</pre>
<h2>As métricas que decidem</h2>
<pre>CPM: custo por 1000 impressões
  (se &gt; R$ 30: criativo/público fraco
  ou saturado)
CTR: cliques/impressões
  (1-2% ok; &lt; 0,8%: criativo fraco)
CPC: custo por clique
CPA: custo por aquisição (a métrica
  do dono)
ROAS: retorno sobre gasto
  (meta do negócio: 3x mínimo)
Frequência: &gt; 3-4 = saturação
  (troque criativo)</pre>
<h2>Otimização: o ciclo semanal</h2>
<ol>
<li> Analise CPA/ROAS por ANÚNCIO (não por campanha)</li>
<li> Mate os piores (20% do budget nos 20% melhores)</li>
<li> Duplique os vencedores com variables... com variações do gancho</li>
<li> Teste 2-3 criativos novos toda semana (fadiga é certeza, não se)</li>
<li> Escala vertical (mesmo anúncio, mais budget: +20-30%/dia) ou horizontal (novos públicos/plataformas)</li>
</ol>
<h2>Orçamento: a matemática do dono</h2>
<pre>LTV (valor do cliente) ÷ 3 = CAC máximo
  → se seu produto dá R$ 900/ano de
  valor e dura 2 anos: LTV R$ 1.800
  → CAC máx: R$ 600 (margem permite)
  → seu CPA atual R$ 400? há espaço para escalar</pre>
<div class="tip">💡 Carreira: gestor de tráfego certificado (Meta Blueprint grátis, Google Ads... Google Skillshop) é um dos freelance/multi-cliente mais rentáveis do marketing (R$ 1.500-5.000/mês por conta + variável). O mercado não carece de quem ENTENDE a matemática — carece de quem entende o criativo E a planilha.</div>`
    }
  ]
},
{
  id: 'social-media', name: 'Social Media e Conteúdo', icon: '📱', tag: '120 aulas · 240 dias', category: 'Marketing', duration: '240 dias',
  desc: 'Estratégia, calendário e métricas de redes sociais: o profissional que as empresas disputam.',
  lessons: [
    {
      id: 'smed-1', title: 'Estratégia: posicionamento e calendário', minutes: 13,
      videoSearch: 'social media estrategia curso',
      content: `
<h2>O que é social media (de verdade)</h2>
<p>Não é "postar bonito". É ESTRATÉGIA: definir público, mensagem, canais, ritmo e métricas — e executar com consistência. O profissional que domina estratégia cobra 3-5x o "postador de posts".</p>
<h2>Os 4 passos da estratégia</h2>
<ol>
<li><strong>AUDIÊNCIA:</strong> quem é, onde está, o que dor resolve (persona com dados, não achismo)</li>
<li><strong>MENSAGEM:</strong> 3 pilares de conteúdo (o que a marca defende/ensina/entretém) + tom de voz definido (formal? irreverente?)</li>
<li><strong>CANAIS:</strong> onde a audiência está (nem toda marca precisa de TikTok; LinkedIn para B2B; Instagram para visual; YouTube para profundidade)</li>
<li><strong>MÉTRICAS:</strong> o que é sucesso (alcance? engajamento? leads? vendas?) — combine com o negócio</li>
</ol>
<h2>Calendário editorial: o esqueleto</h2>
<pre>FREQUÊNCIA SUSTENTÁVEL:
  Instagram: 3-5 feed/semana + stories diários
  TikTok: 1-2/dia (volume ensina)
  LinkedIn: 2-3/semana
  YouTube: 1/semana (longo) + shorts

REGRAS DE OURO:
  - 70% valor (educa/entretém/inspira),
    20% conexão (bastidor/pessoal),
    10% oferta
  - Consistência &gt; perfeição (3/semana
    por 6 meses &gt; 7/dia por 2 semanas)
  - Reciclagem: 1 ideia vira carrossel,
    reels, story, thread, newsletter
  - Calendário com 2-4 semanas de
    antecipação + slots para
    atualidades (trending sounds,
    datas comemorativas DO NICHO)</pre>
<h2>Copy para redes: o gancho</h2>
<pre>Os 3 primeiros segundos/linhas decidem
  TUDO (o scroll é implacável)

Ganchos que funcionam:
  "Ninguém te conta isso sobre [tema]"
  "Eu testei [X] por 30 dias e..."
  "3 erros que [público] comete em..."
  "O [resultado] que [persona] quer
   sem [sacrifício comum]"
  Pergunta que incomoda (a pessoa
  precisa responder mentalmente)</pre>
<h2>Ferramentas do profissional</h2>
<ul>
<li> Agendamento: Meta Business Suite (grátis), Later, Buffer</li>
<li> Criação: Canva (curso da Academy), CapCut (reels)</li>
<li> Análise: insights nativos + Metricool/Iconosquare</li>
<li> Organização: Notion/Trello (o calendário é sagrado)</li>
</ul>
<div class="tip">💡 Exercício: escolha um negócio local real e monte o plano completo dele (persona, 3 pilares, calendário de 2 semanas, 5 posts prontos). Esse documento é seu portfólio — e o plano real que você vende.</div>`
    },
    {
      id: 'smed-2', title: 'Engajamento, comunidades e métricas', minutes: 12,
      videoSearch: 'engajamento redes sociais metricas',
      content: `
<h2>O algoritmo: o que ele quer</h2>
<pre>Cada plataforma otimiza TEMPO DE PERMANÊNCIA
  e INTERAÇÃO RELEVANTE:

Instagram: salvamentos + compartilhamentos
  (conteúdo "útil" viaja)
TikTok: retenção (assistiu até o fim?)
  + rewatches — os 3 primeiros segundos
  são o jogo
LinkedIn: comentários qualificados
  (discussão &gt; like)
YouTube: CTR da thumb + retenção

Regra universal: conteúdo que FAZ ALGO
  (salvar, comentar, compartilhar,
  assistir de novo) é distribuído.</pre>
<h2>Engajamento real (a parte humana)</h2>
<ul>
<li> Responda TODOS os comentários na 1ª hora (a janela de ouro do algoritmo)</li>
<li> Faça perguntas de verdade (resposta de 1 palavra não conta)</li>
<li> Colabore: collab post, live com outro perfil, dueto/stitch</li>
<li> DM é o canal mais subestimado: conversa 1 a 1 vira cliente</li>
<li> Comunidade: grupos, comentários fixados, "clube" — pertencimento retém</li>
</ul>
<h2>Métricas: o painel do profissional</h2>
<pre>ALCANCE: quantas pessoas viram
ENGAJAMENTO: (curti+coment+compart+
  salva)/alcance — 1-5% é bom, &gt;7%
  é viral de nicho
CRESCIMENTO: seguidores novos/semana
  (mas: qualidade &gt; quantidade —
  1000 seguidores errados = 0)
CLIQUE/LEAD: o que importa para o
  negócio (link, DM, formulário)
RETENÇÃO (vídeo): onde a curva cai
  → corte o que derruba nos próximos</pre>
<h2>Crise e marca</h2>
<ul>
<li> Comentário negativo: responda com facts, calma, e se houver erro real: reconheça + corrija publicamente (a crise bem resolvida cria mais lealdade que o elogio)</li>
<li> Nunca apague crítica construtiva (apaga a confiança)</li>
<li> Trending: só entre se o nicho permitir (marca séria em trend de palhaçada = dano)</li>
</ul>
<h2>Carreira e precificação</h2>
<pre>SOCIAL MEDIA júnior: R$ 1.500-3.000/mês
  (gestão de 1-2 contas)
Pleno/estrategista: R$ 3.000-8.000
  (estratégia + execução + relatório)
Especialistas (tráfego, vídeo,
  comunidade): R$ 5.000-15.000
Agência: 5-15 contas com time

Combo vencedor: social media + vídeo
  (CapCut/Reels) + dados (planilha de
  métricas) = o profissional que o
  mercado paga bem</pre>
<div class="tip">💡 Porta de entrada: gerencie as redes do seu próprio projeto/nególio por 90 dias com relatório semanal. O case com números reais (crescimento, engajamento, leads gerados) vale mais que qualquer certificado.</div>`
    }
  ]
},
{
  id: 'e-commerce', name: 'E-commerce e Vendas Online', icon: '🛒', tag: '120 aulas · 240 dias', category: 'Negócios', duration: '240 dias',
  desc: 'Da loja virtual à entrega: plataformas, checkout que converte, logística e os números do negócio digital.',
  lessons: [
    {
      id: 'ecom-1', title: 'Montando a loja: plataforma e produto', minutes: 13,
      videoSearch: 'ecommerce curso como criar loja',
      content: `
<h2>Os modelos de negócio</h2>
<pre>ESTOQUE PRÓPRIO: margem maior, risco
  (capital parado, obsolescência)
DROP SHIPPING: vende sem estoque
  (fornecedor envia) — margem menor,
  logística de terceiro (atenção:
  prazos e qualidade são a dor)
PRINT ON DEMAND: sob demanda (camisetas,
  canecas) — zero risco, design é o ativo
MARKETPLACE (Shopee, ML, Amazon):
  tráfego pronto, comissão 12-20%,
  menos marca própria
CANAL PRÓPRIO (loja Shopify/Nuvemshop/
  WooCommerce): marca, dados do cliente
  (o ativo real), margem cheia,
  tráfego é seu problema

Estratégica: marketplace para caixa,
  canal próprio para marca e LTV.</pre>
<h2>Plataformas (Brasil)</h2>
<pre>NUVEMSHOP: nacional, simples, Pix BRL
  integrado — o melhor custo/benefício
  para começar
SHOPIFY: global, apps, caro em escala
  (transação própria) mas robusto
WOOCOMMERCE: WordPress, controle total,
  você é o TI (plugins, segurança)
Yampi/Kiwify/Cakto: infoprodutos
LOJA INTEGRADA: Shopify + marketplace
  (integradores: AnyMarket, Bling)</pre>
<h2>Anatomia da página que converte</h2>
<pre>ACIMA DA DOBRA:
  título do produto + fotos
  profissionais (fundo limpo, ângulos,
  escala humana) + preço + CTA

CORPO:
  descrição por BENEFÍCIO (não
  especificação — "mantém 12h quente"
  &gt; "aço inox 500 ml")
  prova social (avaliações com foto)
  FAQ (as 5 objeções reais)
  garantia clara (devolução, troca)

CHECKOUT (onde se perde 70%):
  mínimo de campos (e-mail + entrega)
  Pix (o Brasil paga Pix — 40-60% das
  conversões) + cartão + boleto
  frete transparente e ANTES do
  pagamento (surpresa no final =
  carrinho abandonado)
  selos de segurança visíveis</pre>
<h2>Fotografia de produto</h2>
<ul>
<li> Luz natural difusa (janela) ou softbox; fundo branco/Neutro</li>
<li> 5-8 fotos por produto: frente, verso, detalhe, escala (com objeto conhecido), uso real, embalagem</li>
<li> Vídeo de 15-30s (gira o produto): converte mais que foto</li>
</ul>
<div class="tip">💡 Validação antes de estoque: teste o produto com 1 página + 50 reais de tráfego (curso de tráfego da Academy). Se o CPA fecha, monte a loja; se não, mude produto/ângulo antes de investir em estoque.</div>`
    },
    {
      id: 'ecom-2', title: 'Logística, CAC/LTV e a operação', minutes: 12,
      videoSearch: 'logistica ecommerce LTV CAC',
      content: `
<h2>Logística: o produto disfarçado</h2>
<pre>PRAZO é o mata-mata brasileiro:
  SP/capitais: 1-3 dias (cliente
  espera isso ou desiste)
  interestadual: 3-7 dias
  → comunique prazo REAL + rastreio
  automático (e-mail/WhatsApp a cada
  etapa: a ansiedade vira suporte)

OPERAÇÃO:
  embalagem (experiência de unboxing:
  o momento que gera post espontâneo)
  trocas/devoluções: processo simples
  (devolução cara = cliente perdido;
  devolução bem resolvida = recompra)
  fiscal: NF-e para tudo (mesmo MEI — a venda interestadual
  exige; Simples Nacional + contador)

CUSTOS DE ENVIO:
  Melhor Envio/Frenet (cotações
  comparadas) — nunca pague a tabela
  cheia dos Correios direto
 FRETE GRÁTIS a partir de X: o X
  calculado pela margem (não no
  achismo)</pre>
<h2>Os números: CAC, LTV e a matemática</h2>
<pre>CAC: custo de aquisição por cliente
  (gasto com ads ÷ novos clientes)
LTV: valor do cliente no tempo
  (ticket médio × compras × anos)

REGRA: LTV &gt; 3× CAC (sustentável)
  → LTV R$ 300, CAC R$ 100: saudável
  → CAC R$ 300: queima caixa (mesmo
    vendendo muito)

MARGEM DE CONTRIBUIÇÃO:
  preço - produto - frete - taxas
  - impostos - embalagem
  → se a margem não cobre o CAC,
  o crescimento é falência acelerada digitalização, a maior
  impressão de dinheiro da história
GUERRA NA UCRÂNIA
  (2022): a guerra volta à
  Europa; a ordem pós-1945
  em teste; o mundo se divide
  em blocos novamente
IA (2022-): GPT, generativa,
  o trabalho e a informação
  em mutação — a maior
  disrupção desde a internet
MUDANÇA CLIMÁTICA: o aquecimento
  de 1,2°C+; eventos extremos;
  a transição energética como
  geopolítica (o lítio, os
  semicondutores, as rotas)</pre>
<h2>O que a história mundial ensina</h2>
<ul>
<li> Nenhum progresso é linear: impérios caem, ideias renascem, o progresso avança em zigzag</li>
<li> Toda "ordem natural" é construída (e disputável): fronteiras, moedas, direitos</li>
<li> O presente é efeito de causas de séculos: entender o hoje exige o ontem</li>
<li> A história não tem lição pronta — tem padrões: quem os percebe navega melhor o futuro</li>
</ul>
<div class="tip">💡 Trilha de estudo: "Sapiens" (Harari) para o panorama, "Armas, Germes e Aço" (Diamond) para as sociedades, "21 Lições para o Século 21" (Friedman) para o contemporâneo. 1 livro/mês e a sua leitura de mundo muda permanentemente.</div>`
    }
  ]
},
{
  id: 'nutricao', name: 'Nutrição e Saúde Basilar', icon: '🥗', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'Comer bem com ciência, não com achismo: macros, micros, leitura de rótulo e o prato que cura (e o que adoece).',
  lessons: [
    {
      id: 'nutr-1', title: 'Os fundamentos: macros e micros', minutes: 13,
      videoSearch: 'nutricao basica macros curso',
      content: `
<h2>O que o corpo precisa (a base)</h2>
<pre>ENERGIA: calorias (kcal) — a moeda
  do gasto (basal + atividade +
  digestão)
MACRONUTRIENTES (as 3 contas):
  PROTEÍNA: blocos construtivos
    (músculo, enzima, imuno...)
    → 0,8-1,6 g/kg/dia (sedentário
    a ativo)
  CARBOIDRATO: combustível
    preferencial do cérebro e
    músculo → 40-55% das calorias
    (com moderação de rafinado:
    fibra é o que separa o
    integral do refino)
  GORDURA: hormônios, absorção
    de vitaminas, energia densa
    → 20-35% (priorize insaturada:
    azeite, abacate, castanha,
    peixe)

MICRONUTRIENTES (as engrenagens):
  vitaminas (A, C, D, E, K,
  complexo B) e minerais (ferro,
  cálcio, magnésio, zinco, iodo)
  → não dão energia; REGULAM
  → a diversidade de cores no
  prato é o atalho prático</pre>
<h2>Fibra: o nutriente esquecido</h2>
<p>25-30 g/dia (não alcançados pela maioria). Intestino, saciedade, glicemia, colesterol — tudo depende. Fontes: feijões, aveia, frutas com casca, verduras, grãos integrais. Ações: aumente gradual + água (o excesso sem água = constipação).</p>
<h2>Leitura de rótulo: o curso rápido</h2>
<ol>
<li> INGREDIENTES na ordem (o 1º é omaior... → o maior; açúcar em 3º nome = produto doce)</li>
<li> "Light/natural/zero" não é saúde (light = menos de algo; pode ser mais de outro)</li>
<li> Tabela nutricional: %VD (valor diário) — 5% ou menos de uma vitamina = pouco; 20%+ = relevante</li>
<li> Lista longa de ingredientes = ultraprocessado (regra NOVA: o que a vovó não reconheceria)</li>
</ol>
<h2>Hidratação</h2>
<pre>~35 ml/kg/dia (70 kg ≈ 2,4 L)
Sede já é sinal de desidratação
leve; urina escura = mais água
Café conta (não desidrata — mito
desmontado), mas não substitui
Água de coco: hidratante natural
  (sem açúcar adicionado)</pre>
<h2>Suplementos: a verdade honesta</h2>
<pre>Suplemento = complemento, não
 substituto de comida
Vale considerar (com evidência):
  creatina (força/energia muscular:
  o mais estudado do mundo),
  vitamina D (maioria dos
  brasileiros tem deficiência —
  sol insuficiente),
  whey (praticidade proteica),
  ômega 3 (se não come peixe)
Não vale (a maioria): "detox",
  queimadores, "shake milagroso",
  vitamina em excesso (hipervitaminose
  é real)
⚠ Sempre com profissional (nutricionista/
  médico) — dose errada é risco</pre>
<div class="tip">💡 Exercício transformador: fotografe TUDO que você come por 3 dias (app ou caderno). Depois analise com os critérios da aula. A consciência é o primeiro Nutricionista — e o prato real sempre diz mais que a memória.</div>`
    },
    {
      id: 'nutr-2', title: 'O prato na prática: dieta, comportamento e saúde', minutes: 12,
      videoSearch: 'alimentacao saudavel dieta pratica',
      content: `
<h2>O prato saudável (o modelo que funciona)</h2>
<pre>Método do Harvard (o prato
  saudável real):
  ½ prato: verduras e legumes
  (cores variadas)
  ¼: proteína (feijão + ovo +
  peixe + carnes em rodízio —
  o brasileiro já come proteina
  completa com arroz+feijão!)
  ¼: carboidrato de qualidade
  (arroz integral, batata,
  raízes — integral > refinado)
  gordura boa: azeite, castanha
  ultraprocessado: a exceção
  (não a regra)

⚠ A dieta brasileira é uma das
  melhores do mundo quando
  feita em casa: arroz, feijão,
  salada, frango, peixe, fruta
  — o problema não é a base,
  é o ultraprocessado e a
  quantidade de açúcar/fritura</pre>
<h2>Comportamento: por que comemos</h2>
<pre>FOME FÍSICA: estômago vazio,
  glicemia, leptina/grelina (sinal de fome)
FOME EMOCIONAL: ansiedade,
  tédio, tristeza, recompensa
  (o ciclo: gatilho → comida →
  alívio → culpa → mais gatilho)
FOME AMBIENTAL: porção grande,
  TV ligada, celular, conveniência
  → comer sem perceber

FERRAMENTAS:
  - comer sem tela (sabor e
    saciedade voltam)
  - porção no prato (não na
    travessa — a visão engana)
  - mastigar devagar (20 min:
    a saciedade chega)
  - planejar (compra = o que
    você tem em casa é o que
    você come)</pre>
<h2>Dieta: o que funciona (e o que não)</h2>
<pre>⚠ A melhor dieta é a que você
  sustenta — "dieta" com prazo
  é falha programada (efeito
  sanfona documentado)

O que tem evidência:
  - padrão mediterrânico/
    brasileiro-balanceado (o
    que funciona a longo prazo)
  - déficit calórico
    moderado para perder (300-500
    kcal — perda de 0,5 kg/
    semana sustentável)
  - proteína alta + força para
    manter músculo no emagrecimento
  - sono (privação = grelina
    alta = fome de açúcar no
    dia seguinte)

O que NÃO tem: detox, shake
  substituto permanente, cortar
  grupo inteiro sem necessidade
  (glúten/lactose só se
  sensitivo/diagnóstico)</pre>
<h2>Saúde: os marcadores que importam</h2>
<ul>
<li> Check-up anual: glicemia, perfil lipídico, pressão, IMC + cintura (o risco real é visceral)</li>
<li> Sedentarismo: 150 min/semana (OMS) — o "remédio" gratuito</li>
<li> Sono: 7-9h (o sono é o regulador hormonal que ninguém suplementa)</li>
<li> Saúde mental: comece pela rotina (curso de Hábitos da Academy)</li>
</ul>
<h2>Cozinha prática: a rotina que salva</h2>
<pre>DOMINGO (2h): batch cook
  (proteínas: frango desfiado,
  feijão, arroz; legumes cortados)
MONTAGEM: proteína + carboidrato
  + 2 cores de legume + gordura
  boa = 10 minutos por refeição
COMPRA: lista fixa (80% hortifruti,
  20% mercearia); nunca com fome
  (o mercado com fome = 30% mais
  caro e pior)</pre>
<div class="tip">💡 Fechamento: nutrição não é ideologia — é biologia + comportamento. O prato brasileiro de verdade (feijão, arroz, salada, fruta) é patrimônio; o vilão moderno é o ultraprocessado e o açúcar líquido. Quem domina a cozinha de casa domina a própria saúde.</div>`
    }
  ]
},
{
  id: 'carreira', name: 'Carreira, LinkedIn e Entrevistas', icon: '💼', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'Construir e vender a própria carreira: posicionamento, LinkedIn, portfólio, entrevista e negociação salarial.',
  lessons: [
    {
      id: 'carr-1', title: 'Posicionamento: a marca que você é', minutes: 13,
      videoSearch: 'carreira posicionamento profissional',
      content: `
<h2>O posicionamento: a pergunta central</h2>
<pre>"Sou dev" (todo mundo é)
vs
"Dev que automatiza processos
de pequenas empresas com n8n
e IA, entregue em 30 dias"
(você é A opção)

Nicho não te pequena — te ENQUADRA.
Especialista cobra 3-5x
generalista (o mercado paga
por clareza)</pre>
<h2>O mapa da carreira (os 3 eixos)</h2>
<pre>1. HABILIDADE: o que você entrega
   (skill técnica + comportamental)
2. REPUTAÇÃO: o que dizem de você
   (entregas + relação + presença)
3. OPORTUNIDADE: onde a demanda
   está (setor, empresa, momento)

Carreira = interseção dos 3.
Habilidade sem reputação é
invisível; reputação sem
oportunidade é frustração;
oportunidade sem habilidade
é fraude exposta.</pre>
<h2>LinkedIn: o funil de oportunidades</h2>
<pre>HEADLINE (a linha que o recrutador
 lê primeiro):
 ❌ "Buscando oportunidades"
 ✅ "Desenvolvedor Full-Stack |
 React + Node | Automações com IA"
 (cargo + stack + valor)

SOBRE: arco pessoal (história,
 o que resolve, prova, contato)
 — o CV é documento; o "sobre"
 é conversa

EXPERIÊNCIA: resultado, não
 tarefa ("reduzi X em Y%" >
 "responsável por Z")

POSTAGEM: 2-3x/semana sobre
 seu nicho (aprendizado,
 bastidor, opinião técnica)
 → o recrutador te ENCONTRA
 quando você é visível no
 tema que ele procura

NETWORKING: comente com
 substância em posts de
 gente da sua área (a
 conversa vale mais que
 o pedido direto);
 1 mensagem de valor/semana
 para 10 pessoas-alvo</pre>
<h2>Portfólio: a prova que vale</h2>
<ul>
<li> Dev: GitHub organizado (README de cada projeto: problema, solução, tech, demo) + projetos PUBLICEADOS</li>
<li> Designer: Behance/Instagram (8-12 peças boas curadas)</li>
<li> Dados: notebook público + case com resultado real</li>
<li> Qualquer área: case de 1 página (contexto → ação → resultado com número)</li>
<li> Regra: portfólio mostra o que você QUER fazer (o zoológico confunde)</li>
</ul>
<h2>Auditória... Autoconhecimento: o bússola... a bússola</h2>
<pre>3 perguntas honestas (escreva):
  1. O que eu faço bem que as
     pessoas elogiam?
  2. O que eu faço sem que
     me peçam (energia)?
  3. Que problema do mundo
     eu resolvo de graça?
→ a interseção é seu posicionamento
  natural (o caminho de menor
  atrito e maior sustentabilidade)</pre>
<div class="tip">💡 Exercício de 1 hora: escreva seu headline, "sobre" e 3 cases em 1 página. Se travar em qualquer parte, você ainda não decidiu o que quer — e este é o primeiro trabalho de carreira real.</div>`
    },
    {
      id: 'carr-2', title: 'Entrevista, negociação e o jogo de longo prazo', minutes: 12,
      videoSearch: 'entrevista emprego negociação salario',
      content: `
<h2>Antes: a preparação estruturada</h2>
<ol>
<li> Pesquise a empresa (produto, notícias, cultura, LinkedIn do time)</li>
<li> Decodifique a vaga: as 3 dores centrais (o que eles precisam resolver AGORA)</li>
<li> Prepare 5 histórias STAR (situação, tarefa, ação, resultado) — cada dor da vaga tem uma história sua</li>
<li> Prepare 3 perguntas para ELES (a entrevista é via dupla)</li>
</ol>
<h2>Durante: as respostas que funcionam</h2>
<pre>"Fale sobre você": arco de 90s
  (passado relevante → o que
  você faz hoje → por que
  esta vaga) — nunca a biografia
  completa

"Pontos fracos": 1 real + o que
  você faz sobre ele (a resposta
  "perfeccionista" é detectada
  em 2 segundos)

"Pretensão": pesquise a faixa
  (Glassdoor, Levels.fyi,
  conversas) e dê RANGE
  justificado; ou: "tenho
  flexibilidade conforme o
  pacote completo"

"Por que sair?": NUNCA fale
  mal do anterior (o entrevistador
  ouve: "ele falará mal de mim")
  → "busco [crescimento X]"
  (sempre para frente)

Perguntas que você faz:
  "Como seria o primeiro
  trimestre nesta posição?"
  "Qual o maior desafio do
  time hoje?"
  "Como o sucesso é medido?"
  (mostra orientação a resultado)</pre>
<h2>Negociação: a hora que define anos</h2>
<pre>REGRAS:
  1. Nunca dê o número primeiro
     (quem fala ancora)
  2. Negocie o PACOTE (salário +
     benefício + VR + plano de
     carreira + home office)
  3. "Vou pensar e retorno" —
     sempre (a decisão a quente
     é decisão ruim)
  4. Tenha BATNA (a alternativa):
     sem opção B, você negocia
     de joelhos
  5. Aceite com gratidão e
     entregue (a reputação
     começa no "sim")

⚠ Aumento de 30% ao TROCAR de
  empresa é comum no Brasil —
  mas não troque só por dinheiro:
  aprender vale mais no ano 1,
  ganhar vale a partir do 2</pre>
<h2>O jogo de longo prazo</h2>
<ul>
<li> A cada 18-24 meses: atualize currículo, LinkedIn e portfólio (estar pronto é mais barato que buscar no desespero)</li>
<li> Relacionamentos > aplicação: 70% das vagas são preenchidas por indicação/rede (a vaga visível é a que sobra)</li>
<li> Documente suas entregas (o "brag document": toda conquista com número, guardada — a avaliação e a promoção se constroem nele)</li>
<li> Ensine: quem compartilha conhecimento é promovido (liderança técnica começa ensinando)</li>
</ul>
<h2>Os 4 tipos de inteligência de carreira</h2>
<pre>ESPECIALISTA: profundidade única
  (o top 5% do nicho ganha mais
  que generalista medíocre)
GENERALISTA...GENERALIST: amplitude
  (o "conector" entre áreas —
  PM, gestor, consultor)
ESPECIALISTA EM 2-3 COISAS
  RARAS: o combo raro (dev +
  comunicação; dados + negócio)
  → a estratégia mais valiosa
  do século (o "skill stacking"
  de Scott Adams)</pre>
<div class="tip">💡 Fechamento: carreira não é escada — é trilha em construção. Quem constrói (habilidade + reputação + rede + portfólio) nunca depende de uma porta: encontra várias. Comece pelo headline do LinkedIn hoje — a carreira que você descreve é a carreira que você persegue.</div>`
    }
  ]
}
];