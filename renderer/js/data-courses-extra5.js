/* ============ CURSOS EXTRA 5: OFÍCIOS (7 cursos) ============ */

const COURSES_EXTRA5 = [
{
  id: 'eletricidade', name: 'Eletricidade e Instalações', icon: '⚡', tag: '120 aulas · 240 dias', category: 'Ofícios', duration: '240 dias',
  desc: 'Eletricidade do zero: segurança, componentes, circuitos residenciais e norma — o ofício que nunca sai de moda.',
  lessons: [
    {
      id: 'eletr-1', title: 'Fundamentos e segurança elétrica', minutes: 13,
      videoSearch: 'eletricidade básica curso eletricista',
      content: `
<h2>As 4 grandezas (a base de tudo)</h2>
<pre>TENSÃO (V): pressão elétrica | Corrente (A):
fluxo de cargas | Resistência (Ω): oposição
Potência (W): V × A | Energia (kWh): W × horas

Lei de Ohm: V = R × I
(chuveiro 220V × 20A = 4.400W = 4,4 kW)
Conta de luz: kWh × tarifa ≈ R$ 0,80-1,00</pre>
<h2>CC x CA</h2>
<p>Corrente contínua (pilhas, eletrônicos) x corrente alternada (tomadas: 60 Hz no Brasil). CA vence no transporte: transformers mudam tensão fácil.</p>
<h2>Os 3 fios da tomada</h2>
<pre>FASE (porte vida, geralmente preta/vermelha)
NEUTRO (retorno, azul/branco)
TERRA (proteção, verde/amarelo — NUNCA corte)

DR (diferencial-residual): detecta fuga de
corrente (>30 mA desarma em ms) — salva vida
DISJUNTOR: protege contra sobrecarga/curto
 aterramento: leva a corrente à terra</pre>
<h2>Segurança: as regras que salvam</h2>
<ol>
<li>Trabalhe SEMPRE desligado e verifique com multímetro</li>
<li>Água + eletricidade = combinação fatal</li>
<li>Extensões improvisadas = princípio de incêndio</li>
<li>Quadro sem DR em área molhada = risco</li>
<li>Na dúvida, chame eletricista habilitado
   (NR-10: trabalho em eletricidade é perigoso
   por natureza — respeito, não heroísmo)</li>
</ol>
<h2>Ferramentas do eletricista</h2>
<ul>
<li>Multímetro (tensão, continuidade, resistência)</li>
<li>Chave de teste / detector sem contato</li>
<li>Alicate universal, alicate de bico</li>
<li>Fita isolante 192, conectors wago (moderno)</li>
<li>TFM (termografia) para quadros sob carga</li>
</ul>
<div class="tip">💡 Norma de referência: NBR 5410 (instalações de baixa tensão) — o "catecismo" da elétrica brasileira. Eletricista com curso + NR-10 + prática ganha bem (R$ 2-6k/mês autônomo, mais com especializações).</div>`
    },
    {
      id: 'eletr-2', title: 'Instalação residencial na prática', minutes: 13,
      videoSearch: 'instalação elétrica residencial circuito',
      content: `
<h2>O quadro elétrico: o cérebro da casa</h2>
<pre>Entrada (padrão da concessionária:
  medidor + disjuntor geral + DR)
→ Distribuição: circuitos independentes
  Iluminação (1,5 mm² / disjuntor 10A)
  Tomadas (2,5 mm² / 16-20A)
  Ar-condicionado (4-6 mm² / circuito próprio 20-25A)
  Chuveiro (6-10 mm² / 40-50A — o vilão)
  Cozinha (circuitos dedicados: forno, lava-louças)</pre>
<h2>Dimensionamento básico</h2>
<pre>Seção do fio = f(corrente):
1,5 mm² até ~15A (iluminação)
2,5 mm² até ~21A (tomadas)
4 mm² até ~28A (chuveiro pequeno)
6 mm² até ~34-41A (ar condicionado, chuveiro)
10 mm² até ~50-59A (entrada, chuveiro forte)

⚠ Queda de tensão: runs longos exigem
fio mais grosso (cálculo na NBR 5410)</pre>
<h2>Circuitos que TODA casa precisa</h2>
<ul>
<li> Tomadas da cozinha: ao menos 2 circuitos (bancada + geladeira/forno)</li>
<li> Banheiro: circuitos separados + DR obrigatório + equipotamento (NBR 5410)</li>
<li> Área externa/piscina: DR + proteção IP65+</li>
<li> Terra física: hastes galvanizadas &lt; 20 Ω</li>
</ul>
<h2>Manutenção e diagnóstico</h2>
<pre>Disjuntor desarma sempre: curto ou
sobrecarga (identifique o circuito)
Disarma só quando chuveiro liga: fio
subdimensionado ou chuveiro com defeito
Choque ao tocar na geladeira: TERRA
ausente/ruim — URGENTE (DR não salva
se a terra sumiu e o neutro inverteu)
Luzes piscando: mau contato (aperto)
ou neutro frouxo (perigoso: queima eletros)</pre>
<h2>Evolução: casa inteligente e solar</h2>
<ul>
<li> Fotovoltaico: on-grid (injeta na rede, desconto na conta) — o Brasil é potência (norma de geração distribuída)</li>
<li> Smart home: automação de iluminação/tomadas (protocolos Zigbee/Wi-Fi/Matter)</li>
<li> Carregador de veículo elétrico: circuito dedicado 32A (modo 3)</li>
</ul>
<div class="tip">💡 Prática segura: monte um painel de treinamento (disjuntor + DR + lâmpada + tomada + botão) e refaça a instalação 10x. Elétrica se aprende com repetition supervisionada — curso técnico em elétrica + NR-10 + estágio é o caminho legal e lucrativo.</div>`
    }
  ]
},
{
  id: 'mecanica', name: 'Mecânica Automotiva', icon: '🔧', tag: '120 aulas · 240 dias', category: 'Ofícios', duration: '240 dias',
  desc: 'Do motor ao diagnóstico: como o carro funciona, o que dá errado e como resolver.',
  lessons: [
    {
      id: 'meca-1', title: 'Como o carro funciona', minutes: 13,
      videoSearch: 'mecânica automotiva motor curso',
      content: `
<h2>O motor: o coração térmico</h2>
<pre>Ciclo Otto (4 tempos):
1. ADMISSÃO: mistura ar+combustível entra
2. COMPRESSÃO: pistão sobe, mistura comprime
3. COMBUSTÃO: vela ignica... ignição → explosão
   empurra o pistão para baixo (força!)
4. ESCAPE: gases queimam saem

4 tempos x 2 voltas do virabrequim =
1 ciclo por cilindro. ordem de acendimento: 1-3-4-2 (4 cilindros)

Componentes: bloco, pistões, bielas,
virabrequim, cabeçote, válvulas, correias
sincronismo (correia dentada/corrente:
sincroniza virabrequim e comando — se
arrebentar em interference engine, o motor
ENROLA: reparo de 5 cifras)</pre>
<h2>Sistemas essenciais</h2>
<pre>ARREFECIMENTO: água aditivada + bomba
d'água + radiador + válvula termostática
→ superaquecimento = junta do cabeçote
  queimada (o reparo clássico)
ÓLEO: bomba + filtro + trocas a cada
  10 mil km (ou manual) — o motor vive
  do óleo; óleo baixo = fundir bronzinas
COMBUSTÍVEL: injeção eletrônica (multiponto/direta), bomba,
  bicos, sonda lambda (controla mistura)
IGNIÇÃO: velas + bobinas (falha em 1 cilindro = trepidação, consumo, código P030x no scanner)
TRANSMISSÃO: embreagem/caixa manual ou
automática (conversor/CVT/DCT) + diferenciais</pre>
<h2>Suspensão, freios e direção</h2>
<pre>SUSPENSÃO: amortecedores + molas +
bandejas/buchas (batida seca = bucha ou
amortecedor; "pula" após buracos = amortecedor morto)
FREIOS: disco/tambor + pastas/lonas +
fluido (DOT 4, troca a cada 2 anos —
fluido velho ferve: pedal afunda)
DIREÇÃO: hidráulica (fluido) ou elétrica
(EPS — sem fluido, mas scanner necessário)</pre>
<h2>Elétrica e eletrônica do carro</h2>
<ul>
<li> Bateria: 12V, 45-70 Ah; testador de bateria em 30 segundos revela 80% dos "não liga"</li>
<li> Alternador: carrega a bateria (correia do alternador cortada = carro para)</li>
<li> OBD-II: porta de diagnóstico padrão (desde 2010 no Brasil) — scanner lê códigos e dados em tempo real</li>
<li> Airbags/ABS: mexer exige conhecimento (sistema SRS desliga bateria primeiro!)</li>
</ul>
<div class="tip">💡 Aprenda com o manual do proprietário + YouTube técnico (Canal do mecânico de referência: canais como ChrisFix em inglês). Carro é sistema: puxe um fio mental de cada síntoma até a causa.</div>`
    },
    {
      id: 'meca-2', title: 'Diagnóstico e manutenção preventiva', minutes: 12,
      videoSearch: 'diagnóstico automotivo manutenção preventiva',
      content: `
<h2>O método de diagnóstico (o ofício real)</h2>
<ol>
<li> ENTREVISTAR: quando? frio/quente? em quê
   situação (subida, curva, freagem)?</li>
<li> REPRODUZIR: confirme o sintoma você mesmo</li>
<li> ESCUTAR/VER: ruído (metálico, rangido, assobio), fumaça (azul = óleo,
   branco = água/óleo, preto = combustível),
   cheiro (doce = arrefecimento, queimado =
   embreagem/elétrica)</li>
<li> LER CÓDIGOS: scanner OBD-II (códigos
   P0xxx = powertrain; freeze frame =
   condições do momento da falha)</li>
<li> ISOLAR: sistema por sistema, teste por teste</li>
<li> REPARAR e TESTAR: refaça o teste original</li>
</ol>
<h2>Sintomas clássicos e causas</h2>
<pre>NÃO LIGA (partida):
  motor dá partida mas não pega: combustível
  (bomba, bicos), faísca (velas, bobina),
  compressão (rara, mas existe)
  nem dá sinal: bateria, alternador,
  motor de partida, imobilizador
NÃO LIGA (após chuva): umidade em bobina/cabos molhadas (seque + secante)
TREPIDA em marcha lenta: vela/bobina
  (misfire), bicos, mount do motor
  (coxins)
PIFA ao acelerar: corpo de borboleta,
  sensor MAF/MAP, filtro sujo
Puxa para um lado: alinhamento, freio
  travado, pneumático
Vibra em alta: balanceamento, pivôs, bandejas, alinhamento</pre>
<h2>Manutenção preventiva (o que salva)</h2>
<pre>Revisões do manual = contrato de
garantia E vida útil:
ÓLEO+filtro: 10 mil km (ou 6 meses)
VELAS: 20-40 mil (íridio: 60-100 mil)
FLUIDOS: freio 2 anos, arrefecimento
  2-4 anos, câmbio 40-60 mil (mesmo
  "lifetime" exige troca!)
CORREIA DENTADA: 60-80 mil (kit completo)
FREIOS: pastas 30-50 mil (estilo de
  direção mata antes)
PNEUS: rodízio 10 mil, pressão mensal
  (1 km a cada 100... → 0,1 kg de
  combustível a cada 1 psi a menos)
FILTROS: ar, cabine, combustível (10-20 mil)
SUSPENSÃO: inspeção anual após 60 mil</pre>
<h2>Ferramentas básicas do dono</h2>
<ul>
<li> Macaco + chave de roda + cunha (segurança primeiro)</li>
<li> Torquímetro (aperto correto = segurança)</li>
<li> Scanner OBD-II Bluetooth (R$ 100-300)</li>
<li> Manômetro de pneu, fluido de freio, aditivos com critério</li>
</ul>
<div class="tip">💡 Regra de ouro: manutenção preventiva custa 1/10 do reparo corretivo. Carro bem cuidado é economia — e quem entende o básico não é refém de oficina (mas oficina boa é parceira, não inimiga).</div>`
    }
  ]
},
{
  id: 'marcenaria', name: 'Marcenaria e Woodworking', icon: '🪚', tag: '120 aulas · 240 dias', category: 'Ofícios', duration: '240 dias',
  desc: 'Da tábua ao móvel: ferramentas, junções, acabamentos e projetos que viram renda.',
  lessons: [
    {
      id: 'marc-1', title: 'Ferramentas e junções', minutes: 13,
      videoSearch: 'marcenaria ferramentas junções woodwork',
      content: `
<h2>A bancada: o espaço que cria o artesão</h2>
<pre>MÍNIMO VIÁVEL:
  serra (circular ou tico-tico), lixadeira
  (orbital), parafusadeira/furadeira,
  grampos (os melhores amigos: 4-6 clampes),
  esquadro, fita métrica, nível
  → serra de bancada/mesa de corte: quando
  o orçamento permitir, é o upgrade nº 1</pre>
<h2>A madeira: entendendo o material</h2>
<pre>MADEIRAS (Brasil):
  Eucalipto: rápido, barato, estável se
  bem seco — o padrão do marceneiro moderno
  Pinus: leve, fácil, para internas
  Ipê/Jequiritiba: duras,
  externas, nobres (manejo + certificação!)
  Mahogany... Mogno: o clássico (controlado)

SECA: madeira verde racha e empena.
  Compre seca (12-15% umidade) ou
  deixe secar meses (empilhada com
  espaçadores, arejada)
GRAÃ: lado de rachar (mais
  estável), face (lisa), corte (decorativa)
DEFEITOS: nós (reforço ou preenchimento),
  fissuras, cupim (brocas
  específicas + tratamento)</pre>
<h2>As 6 junções que resolvem 90%</h2>
<pre>1. ESQUADRO (butt joint): a mais simples
   (parafuso + cola — reforço: cavilha)
2. CAVIDADE E RECESSO (dado):
   o padrão de marcenaria (encaixe
   rebaixado — rígido e bonito)
3. LINGUETA E REBAIXO: reforço clássico (caixas, gavetas)
4. MACHO E FÊMEA (mortise-tenon):
   a junção REAL (cadeiras, portas)
5. MEIA-ESQUADRA (dowels/cavilhas):
   discreta, forte (furadeira de bancada
   guia com bucha)
6. RABO DE ARRAIA:
   a joia (caixas finas — serra
   coplanar ou tico-tico + lima)</pre>
<h2>Cola e parafuso: a dupla imortal</h2>
<ul>
<li> Cola PVA (branca/amarela): 90% das juntas mais fortes que a madeira (a junta colada rompe na madeira antes da cola)</li>
<li> Parafusos: pré-furo SEMPRE (madeira dura racha); buchas para fixação em alvenaria</li>
<li> Cavilhas: reforço estético + mecânico (furadeira de bancada com bucha guia)</li>
</ul>
<h2>Método: medir 2x, cortar 1x</h2>
<ol>
<li> Desenho com medidas (papel mesmo, à mão serve)</li>
<li> Lista de materiais + cortes otimizados (menos desperdício)</li>
<li> Marcações com esquadro (a linha é a promessa)</li>
<li> Corte fora da marca (deixe 1 mm, ajuste com plaina/lima)</li>
<li> teste em seco antes de colar</li>
</ol>
<div class="tip">💡 Primeiro projeto real: uma banqueta simples ou um suporte de celular de escritorio... de escritorio. errar é o método: cada projeto errado ensina a medida que o próximo vai acertar de primeira.</div>`
    },
    {
      id: 'marc-2', title: 'Projetos, acabamentos e o ofício como renda', minutes: 12,
      videoSearch: 'acabamento madeira marcenaria Verniz',
      content: `
<h2>Acabamento: a diferença amador/pro</h2>
<pre>PREPARO (70% do resultado):
  lixamento progressivo: 80 → 120 → 180
  → 220 (pular gritos = riscos visíveis
  sob tinta)
  bordas levemente quebradas (liga leve
  na aresta: acabamento "caro")

ACABAMENTOS:
  VERNIZ: protege + realça grão
    (incolor: neutro; marítimo/cor: externo)
  STAIN: cor sem esconder o grão
  ESMALTE: cor sólida (madeira branca
    = o clássico nórdico)
  ÓLEO DE LINHAÇA/tungado:
    penetra, toque natural, manutenção fácil
  CERA: brilho suave (mobília pronta)

APLICAÇÃO: pano/espatula em camadas
  finas, lixamento leve entre demãos
  (220), local sem poeira, ventilação</pre>
<h2>Projetos que vendem (o ofício vira negócio)</h2>
<ul>
<li> Painéis ripados (o hit do design brasileiro — parede de eucalipto + LED)</li>
<li> Mesas de madeira + base metálica (estilo industrial)</li>
<li> Prateleiras flutuantes e nichos modulares</li>
<li> Cabeceiras estofadas + madeira</li>
<li> Móveis planejados pequenos (home office: a demanda explodiu)</li>
<li> Deck/jardim: pergolado, banco, espreguiçadeira</li>
</ul>
<h2>Precificação do marceneiro</h2>
<pre>PREÇO = material + horas + overhead
        + margem

Exemplo: painel ripado 2,5m
  material (ripas, estrutura, fixação): R$ 400
  horas (12h × R$ 40/h): R$ 480
  overhead (ferramentas, energia,
  transporte): R$ 120
  subtotal: R$ 1.000
  margem 30-50%: R$ 1.300-1.500

⚠ Orçamento POR ESCRITO (escopo + prazo
+ sinal 50% — nunca comece sem sinal)</pre>
<h2>Segurança no ateliê</h2>
<ul>
<li> Proteção auditiva + óculos + respirador (pó de madeira é cancerígeno a longo prazo — formaldeído em MD!)</li>
<li> Coleta de pó (aspirador + exaustão) — o vilão silencioso</li>
<li> Empurradores/ guia nas serras (dedos são caros)</li>
<li> Extintor + local sem inflamáveis</li>
</ul>
<div class="tip">💡 Carreira: marceneiro bom é escasso e bem pago (R$ 3-8k/mês; especializados em planejados/nobreza: mais). Instagram + portfólio de projetos = a vitrine que traz cliente sem intermediário. Comece com 1 projeto de portfólio (casa de familiar) e fotografe tudo.</div>`
    }
  ]
},
{
  id: 'solda', name: 'Soldagem e Trabalho em Metal', icon: '🔥', tag: '120 aulas · 240 dias', category: 'Ofícios', duration: '240 dias',
  desc: 'MIG/TIG/eletrodo: os fundamentos da união por fusão — o ofício industrial mais valorizado.',
  lessons: [
    {
      id: 'sold-1', title: 'Processos e segurança', minutes: 13,
      videoSearch: 'solda mig tig curso básico',
      content: `
<h2>O que é soldar</h2>
<p>Unir metais por fusão: calor derrete a borda das peças (+ material de adição) formando o cordão de solda. A qualidade está na penetração e no cordão — e a solda boa é invisível por fora.</p>
<h2>Os 3 processos principais</h2>
<pre>MIG/MAG (arame contínuo + gás):
  o mais fácil de aprender; ideal p/
  iniciante e structures... estruturas
  (gás: CO2 puro ou 75/25 argônio/CO2)
TIG (eletrodo de tungstênio + gás):
  precisão e qualidade (aço inox, alumínio);
  o mais difícil (coordenação mão/olho/ pé)
ELETRODO REVESTIDO (stick):
  sem gás externo; para campo e
  estrutura (7018: a nobre; 6010: raiz)
  → o "canivete suíço" do soldador

Outros: MIG de curto-circuito (wire),
  oxiacetilenico (manutenção/reparo),
 brasagem (menos calor,
  junções delicadas)</pre>
<h2>Segurança: EPIs não são opcional</h2>
<ol>
<li> MÁSCARA de solda (automática: sombra 11-13) — "olho de solda" (queimadura de UV) dói por 12h</li>
<li> Luvas de cano + jaqueta de raspa (faíscas a 1.500°C)</li>
<li> Botas de segurança + perneiras</li>
<li> Ventilação (fumos de metal = tóxicos; zinco galvanizado = febre de fumos)</li>
<li> Extintor + área sem inflamáveis + cilindros fixados</li>
</ol>
<h2>Preparação: 80% da solda boa</h2>
<pre>1. LIMPEZA: graxa, tinta, ferrugem
   (esmeril + escova) — impureza =
   poro e falha
2. AJUSTE: peças alinhadas com gap
   uniforme (encostamento perfeito)
3. FIXAÇÃO: pontos de fixação (tack) a cada 10-20 cm
4. POSIÇÃO: plana (1F) é a mais fácil;
   vertical e teto exigem técnica
   (aprenda na plana antes de tudo)</pre>
<h2>Máquinas e consumo</h2>
<ul>
<li> MIG 220V (inversor): R$ 1.500-3.500 (o começo de tudo)</li>
<li> Gás: cilindro CO2/argônio + regulador + troca</li>
<li> Arame: 0,8 mm (chapas) / 1,0-1,2 mm (estruturas)</li>
<li> Eletricidade: a máquina pede circuito dedicado (16-20A)</li>
</ul>
<div class="tip">💡 Aprendizado real: curso SENAI (o padrão-ouro no Brasil) + prática semanal. Solda não se aprende só em vídeo — queima-se muito arame antes de o cordão sair redondo. Insista: o "clico" da poça de fusão é viciante.</div>`
    },
    {
      id: 'sold-2', title: 'Técnicas, posições e qualidade', minutes: 12,
      videoSearch: 'técnicas solda cordão pozition... posição',
      content: `
<h2>O cordão perfeito (anatomia)</h2>
<pre>Cordão bom: largura uniforme, faces
onduladas regulares ("stacking dimes"
— empilhamento de moedas), sem socavamento
excessivo, sem poro, escória removida.

Ângulos: tocha a 90° em relação à peça, ângulo de trabalho
15-20° no sentido do avanço</pre>
<h2>As posições de solda (a escalada)</h2>
<pre>1G/1F: PLANA — a mais fácil (aprenda aqui)
2G/2F: HORIZONTAL
3G/3F: VERTICAL (para cima: a mais nobre)
4G/4F: TETO — a mais difícil (gravidade
  contra você)
6G: tubo a 45° — o teste definitivo
  (o certificado de soldador começa aqui)</pre>
<h2>Técnicas por material</h2>
<pre>AÇO CARBONO: MIG básico, eletrodo 7018
  para estrutural (qualidade + certificação)
INOX: TIG obrigatório (qualidade estética)
  + purga de argônio interno (a raiz oxidada mostra cor de arco-íris = proteção comprometida)
ALUMÍNIO: MIG com roldana de teflon
  (o arame amassa no aço comum) ou TIG CA
  (oxidação rápida: técnica limpa)
GALVANIZADO: remova o zinco da zona
  (fumos tóxicos! + poros) — escove a
  zona antes de passar o cordão</pre>
<h2>Defeitos: o dicionário do reparo</h2>
<pre>PORO: gás insuficiente, superfície suja,
  distância de tocha longa
SLAG INCLUSÃO (escória presa): limpeza
  entre passadas pulada
SOBRECORTES... SUB-BANHO (undercut):
  energia alta ou ângulo errado
FUSÃO FRIA: pouca energia (parece unido
  mas não é) — solda "mentirosa"
AVC — PROVA DO ROSTO...
  → teste: peça para SORRIR (boca torta?),
  LEVANTAR os braços (um cai?),
  FALAR (frase sem sentido?)
  → qualquer sinal: 192 IMEDIATO
  (tempo = cérebro: "time is brain")

INFARTO: dor/opressão no peito (pode
  irradiar braço/mandíbula), sudorese,
  falta de ar, náusea
  → 192; vítima sentada, repouso;
  AAS 100-300 mg mastigado SE consciente
  e SEM alergia E sem orientação...
  → siga orientação do SAMU no telefone

CRISE CONVULSIVA:
  proteja a cabeça (algo macio),
  afaste objetos perigosos
  NÃO coloque nada na boca (mito:
  ninguém engole a língua)
  NÃO contenha os movimentos
  → após: posição lateral (recuperação)
  → se &gt;5 min, sequência de crises,
  ou primeira vez: 192

DIABETES:
  hipoglicemia (suor frio, tremor,
  confusão): consciente? açúcar
  rápido (suco, balas, colheres de
  açúcar) + ligar 192 se não melhorar
  hiperglicemia (sede, urina, sonolência):
  192 se grave
  inconsciente: NUNCA dê nada por
  boca; posição lateral; 192</pre>
<h2>Fraturas, entorses e trauma</h2>
<pre>REGRA DE OURO: não mova sem necessidade
  (fratura movida = dano a nervos/vasos)
  → imobilize o que DOEU (se possível
  com talas improvisadas: revista,
  papelão + ataduras)
FRATURA EXPOSTA: NÃO empurre o osso
  de volta; cubra com pano úmido
  limpo; controle hemorragia ao redor
HEMORRAGIA + fratura: hemorragia
  primeiro (mata mais rápido)
TRAUMA DE CRÂNIO/COLUNA (queda,
  acidente): NÃO mexa a cabeça/pescoço
  (estabilize com as mãos/roupa),
  192 SEMPRE
ENTORSE: repouso, gelo (20 min,
  protegido), elevação, compressão</pre>
<h2>Picadas e envenenamentos</h2>
<ul>
<li> Cobra: lave com água e sabão, mantenha a vítima IMÓVEL e o membro elevado, 192; NÃO torniquete, NÃO corte, NÃO chupe — o soro é o tratamento (antiofídico no hospital)</li>
<li> Queimadura química: remova a roupa contaminada, lave 20+ min com água</li>
<li> Ingestão: NÃO provoque vômito (corrosivos queimam 2x); leve a EMBALAGEM/rotulo ao hospital</li>
<li> Intoxicação por CO: abra janelas, tire a vítima para ar fresco, 192 (caixa de gás + inverno = clássico)</li>
</ul>
<h2>O kit e a preparação</h2>
<ul>
<li> Kit doméstico: gazes, ataduras, esparadrapo, luvas, tesoura, soro fisiológico, antisséptico, saco térmico, lanterna</li>
<li> Kit de carro: mesmo + cinto cortador + martelo quebra-vidro + luvas</li>
<li> Phone: 192/193 salvos + app de localização + endereço exato decorado (a ligação que falha: localização salva)</li>
<li> Reciclagem: reforce a cada 6-12 meses (o curso oficial + YouTube de resgate: canais de pré-hospitalar)</li>
</ul>
<div class="tip">💡 Fechamento: primeiros socorros é o curso que você faz uma vez na vida e usa a vida toda — ou salva alguém, ou evita que alguém salve você. O curso oficial (Cruz Vermelha, SAMU, bombeiros) custa R$ 50-150 e dura 1 dia. Marque na agenda: é o melhor investimento em tempo que existe.</div>`
    }
  ]
}
];