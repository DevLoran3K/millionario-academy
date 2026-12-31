/* ============ CURSOS: CRIPTO, ESPAÇO, ROBÓTICA, IOT, CLOUD, QA, ÁGIL ============ */

const COURSES_TECH2 = [
{
  id: 'bitcoin',
  name: 'Bitcoin, Cripto e Descentralização',
  icon: '₿',
  tag: '120 aulas · 240 dias',
  category: 'Tecnologia',
  duration: '240 dias',
  desc: 'Do funcionamento técnico da blockchain ao mercado: como o Bitcoin funciona, mineração, DeFi, riscos e regulação.',
  lessons: [
    {
      id: 'bc-1', title: 'Aula 1 — O que é Bitcoin e como funciona', minutes: 18,
      videoSearch: 'como funciona bitcoin blockchain explicacao',
      content: `
<h2>O problema que o Bitcoin resolveu</h2>
<p>Como enviar dinheiro sem banco no meio, sem confiar em ninguém, em um mundo onde todos podem copiar arquivos? Em 2008, o whitepaper de Satoshi Nakamoto respondeu com a <strong>blockchain</strong>: um ledger público, imutável e mantido por milhares de computadores.</p>
<h2>Blockchain em 5 minutos</h2>
<pre>1. Alguém quer enviar 1 BTC para alguém
2. Assina a transação com sua CHAVE PRIVADA (prova de propriedade)
3. A transação vai para a rede (mempool)
4. MINEROS agrupam transações em um BLOCO
5. O bloco é resolvido por prova de trabalho (PoW) e acorrentado
   ao bloco anterior (hash do bloco anterior vai no próximo)
6. Rede valida: alterar 1 bloco = recalcular tudo à frente = inviável</pre>
<h2>Conceitos que todo investidor/estudante precisa</h2>
<pre>BLOCO:          ~1000+ transações, criado a cada ~10 min
HASH:           impressão digital de 64 caracteres (SHA-256)
CHAVE PRIVADA: assinatura digital (NUNCA compartilhe)
CHAVE PÚBLICA: endereço para receber (hash da chave pública)
NODE:           computador completo da rede (valida tudo)
MINERAÇÃO:      computadores resolvendo puzzles p/ validar blocos
HALVING:        a cada 210k blocos (~4 anos), a recompensa cai pela metade
SUPPLY:         21 milhões de BTC (nunca mais que isso)</pre>
<h2>Por que o valor? (a tese)</h2>
<ul>
<li><strong>Escassez digital programada:</strong> 21M fixos vs dinheiro ilimitado dos bancos centrais</li>
<li><strong>Descentralização:</strong> ninguém confisca, congela ou inacha</li>
<li><strong>Rede de confiança:</strong> validação por criptografia, não por instituição</li>
<li><strong>Portabilidade:</strong> 1 BTC vale do mesmo jeito em qualquer país</li>
</ul>
<h2>Ethereum e "cripto" além do Bitcoin</h2>
<pre>BITCOIN:  dinheiro digital + reserva de valor (conservador)
ETHEREUM: computador mundial — "contratos inteligentes"
         (programas que rodam sozinhos na blockchain)
ALTCOINS: todo o resto (Solana, Cardano...) — mais risco,
         menos descentralização na maioria dos casos
STABLECOINS: tokens "atrelados" ao dólar (USDT, USDC) —
         ponte entre cripto e moeda real</pre>
<div class="tip">💡 Aula 1 desafio: instale uma carteira simples (ex: carteiras não-custodia como BlueWallet ou Electrum para BTC) e RECEBA alguns centavos de BTC (faucets de testnet são grátis). Ver a transação aparecer no explorador (mempool.space) em tempo real é o momento "ahh, entendi".</div>`
    },
    {
      id: 'bc-2', title: 'Aula 2 — Mineração, redes e segurança', minutes: 16,
      videoSearch: 'como funciona mineracao bitcoin hashrate',
      content: `
<h2>Mineração: o que realmente acontece</h2>
<p>Minerros gastam eletricidade e hardware resolvendo um puzzle criptográfico: achar um nonce tal que o hash do bloco comece com N zeros. Quem acerta leva a recompensa (BTC novo + taxas). A dificuldade se ajusta para bloco a cada 10 min.</p>
<pre>Hash do bloco deve começar com X zeros:
  mais zeros = mais tentativas = mais difícil
Dificuldade se readjista a cada 2016 blocos (~2 semanas)

HASHRATE: força total da rede (EH/s = exahashes/segundo)
  Brasil: pólo de mineração (energia hidrelétrica barata)
  Clima:  mineradoras migram para onde a energia é barata</pre>
<h2>Como minerar (a verdade honesta)</h2>
<ul>
<li><strong>CPU/GPU:</strong> impossível lucrar com BTC desde 2013</li>
<li><strong>ASIC:</strong> máquinas exclusivas (antminer S21 etc) — R$ 20-50k + energia industrial + resfriamento</li>
<li><strong>Pools:</strong> ninguém mina solo — junta força e divide proporcionalmente (F2Pool, AntPool, ViaBTC)</li>
<li><strong>Conta a energia:</strong> se sua eletricidade custa R$ 1/kWh, provavelmente não é viável</li>
</ul>
<h2>Outras consensos (para entender os outros projetos)</h2>
<pre>PoW (Proof of Work):   energia = segurança (Bitcoin)
PoS (Proof of Stake):  stake = segurança (Ethereum 2.0,
                       99,95% mais eficiente energeticamente)
DPoS, PoH (Solana):    variantes com trade-offs próprios</pre>
<h2>Ataques: o que pode e não pode</h2>
<pre>❌ Hackear a blockchain: inviável (51% do hashrate =
   bilhões/dia em hardware; e o dano destrói a própria moeda)
⚠ Ataque 51%: teoricamente possível em MOEDAS PEQUENAS
✅ O que realmente hackeiam: CORRETORAS, pontes (bridges),
   carteiras com malware, esquemas de pirâmide
→ "Not your keys, not your coins": a custodia é o frágil</pre>
<h2>Privacidade e rastreabilidade</h2>
<p>Bitcoin é PÚBLICO: todas as transações são visíveis em qualquer explorador (mempool.space). Anonimato parcial ≠ anonimato. Mixers são controversos e corretoras reguladas seguem regras KYC/AML.</p>
<div class="tip">💡 Segurança prática: seed phrase (12-24 palavras) NUNCA digital (screenshot, nuvem, e-mail). Papel ou metal, 2 cópias em lugares diferentes. Perdeu a seed = perdeu tudo, sem "recuperação de senha".</div>`
    },
    {
      id: 'bc-3', title: 'Aula 3 — Mercado: como funciona, ciclos e riscos', minutes: 16,
      videoSearch: 'mercado criptomoedas como investir ciclos',
      content: `
<h2>Como o preço se forma</h2>
<p>Oferta e demanda 24/7 em corretoras globais. Fatores que movem: halving (escassez), juros/taxas de bancos centrais, adoção institucional (ETFs à vista nos EUA desde 2024), regulação, ciclos de liquidez macro.</p>
<h2>O ciclo histórico do Bitcoin (~4 anos, ligado ao halving)</h2>
<pre>2012-13: alta → bolha → queda -80%
2016-17: alta → bolha → queda -84%
2020-21: alta → topo → queda -77%
2024-25: halving abril/2024 → ETFs → novo ciclo?

Padrão: ~12-18 meses pós-halving de euforia,
       depois correção de 70-85%. NÃO é garantia —
       é histórico. Cada ciclo tem catalisadores próprios.</pre>
<h2>Onde comprar (Brasil)</h2>
<ul>
<li><strong>Corretoras locais:</strong> Mercado Bitcoin, Foxbit, Bexs — BRL, PIX, NF-e, suporte em pt</li>
<li><strong>Exchanges globais:</strong> Binance, Kraken, Coinbase — mais pares/liquidez, KYC mais pesado</li>
<li><strong>ETFs na B3:</strong> BITH11 e similares — BTC dentro da B3, sem carteira, via corretora comum</li>
<li><strong>Taxas a comparar:</strong> maker/taker (0-0,6%), saque (rede), spread — leia miudinho</li>
</ul>
<h2>Custódia: a decisão mais importante</h2>
<pre>CORRETORA (custodial): prático, mas "eles" guardam a chave
  → risco: falência (FTX!), bloqueio, freeze
CARTEIRA PRÓPRIA (non-custodial): você guarda a seed
  → risco: VOCÊ (perdeu seed? caiu? malware?)
Regra: só mantenha na corretora o que está "trabalhando"
(o resto vai pra carteira própria — hardware wallet
(Trezor, Ledger) para valores relevantes)</pre>
<h2>Gestão de risco (o que separa quem sobrevive)</h2>
<ol>
<li><strong>Só invista o que pode PERDER</strong> — cripto é classe de risco EXTREMO</li>
<li><strong>Posição:</strong> 1-10% do patrimônio, nunca mais (mesmo convicto)</li>
<li><strong>DCA:</strong> compras programadas mensais — mata o timing emocional</li>
<li><strong>Imposto (Brasil):</strong> ganho de capital: 15% a 22,5% conforme o ganho; movimentações acima de R$ 30k/mês: declare na IN 1888; regras mudam — sempre consulte a legislação vigente</li>
<li><strong>Escroe de armadilhas:</strong> "robô de ganho diário", "pirâmide de mineração na nuvem", "sinal garantido" — 100% golpe</li>
</ol>
<div class="tip">💡 Teste do sono: se a posição tira seu sono, é tamanho demais. Cripto já viu 5 quedas de 80% em 15 anos — quem sobrevive é quem dimensiona posição para aguentar o pior dia.</div>`
    },
    {
      id: 'bc-4', title: 'Aula 4 — DeFi, NFTs, regulação e o futuro', minutes: 16,
      videoSearch: 'defi finanças descentralizadas explicacao',
      content: `
<h2>DeFi: finanças sem banco</h2>
<p>Contratos inteligentes (Ethereum, Solana...) que replicam serviços financeiros — código aberto, auditável, sem intermediário:</p>
<pre>DEX (exchange descentralizada): Uniswap — troca tokens
  sem corretora (liquidez de usuários em pools)
LENDING: Aave, Compound — deposita e rende,
  toma emprestado com colateral (overcollateralização)
STABLECOINS: USDC/USDT — ponte com o dólar
YIELD FARMING: estratégias de rendimento (alto risco!)
  → a maioria dos "farmers" experiente impermanent loss</pre>
<h2>Riscos de DeFi (o lado obscuro)</h2>
<ul>
<li><strong>Bugs de contrato:</strong> código com falha = dinheiro drenado (sem FGC, sem seguro)</li>
<li><strong>Rug pulls:</strong> criadores fogem com a liquidez</li>
<li><strong>Impermanent loss:</strong> em pools, a variação de preço come seu retorno</li>
<li><strong>Complexidade:</strong> cada protocolo = nova superfície de erro</li>
</ul>
<h2>NFTs e tokenização</h2>
<pre>NFT: token NÃO-fungível — certificadode autenticidade
  digital (arte, música, ingressos, docs)
  → bolha 2021 estourou; uso real: ingressos,
    propriedade de jogos, tokenização de RWA
RWA (Real World Assets): o futuro institucional —
  imóveis, títulos, ações tokenizados na blockchain
  (BlackRock, Franklin Templeton já atuam aqui)</pre>
<h2>Regulação: o mapa</h2>
<pre>BRASIL: Lei 14.478/2022 — marco legal dos provedores
  de cripto (BC regulamenta, KYC obrigatório)
  + IN 1888 (Banco Central) para exchanges
EUA: SEC/CFTC brigando por jurisdição; ETFs aprovados
UE: MiCA — regulamento completo e detalhado
→ tendência global: cripto VIRA regulada (não mais faroeste)</pre>
<h2>O futuro (convergências reais)</h2>
<ul>
<li><strong>Pagamentos:</strong> stablecoins já movimentam remessas mais baratas que SWIFT</li>
<li><strong>Layer 2:</strong> Lightning (BTC) e Arbitrum/optimize (ETH) — transações rápidas e baratas em cima da rede base</li>
<li><strong>Identidade digital:</strong> certificados verificáveis on-chain</li>
<li><strong>IA + blockchain:</strong> procedência de conteúdo, pagamentos machine-to-machine</li>
</ul>
<div class="tip">🏁 Fecho do curso: entenda o protocolo, respeite o risco, estude antes de entrar em qualquer "oportunidade". No mundo cripto, quem estuda sobrevive; quem aposta, alimenta os estudos dos outros. DYOR (Do Your Own Research) é lei.</div>`
    }
  ]
},
{
  id: 'satelites',
  name: 'Satélites e Tecnologia Espacial',
  icon: '🛰',
  tag: '120 aulas · 240 dias',
  category: 'Ciência',
  duration: '240 dias',
  desc: 'Órbitas, tipos de satélites, GPS, observação da Terra, CubeSats e a nova economia espacial.',
  lessons: [
    {
      id: 'sat-1', title: 'Aula 1 — Como órbitas funcionam', minutes: 16,
      videoSearch: 'orbitas satelite como funciona leogeo',
      content: `
<h2>A órbita é uma queda contínua</h2>
<p>Satélites não estão "sem gravidade" — estão CAINDO permanentemente, mas com velocidade horizontal tal que a curvatura da queda acompanha a curvatura da Terra. Newton, com um canhão imaginário no topo de uma montanha, explicou tudo.</p>
<h2>As 3 órbitas que importam</h2>
<pre>LEO (Low Earth Orbit): 160-2.000 km
  → ISS (408 km), Starlink (~550 km), satellites de
    observação. Vantagem: baixa latência, imagem nítida.
    Desvantagem: precisam de constelações (cada um
    passa rápido sobre o mesmo ponto)

MEO (Medium Earth Orbit): 2.000-35.786 km
  → GPS (20.180 km), Galileo. Cobertura global com
    poucos satélites, latência média.

GEO (Geoestacionária): 35.786 km, período = 1 dia
  → parece "parada" sobre um ponto. TV, meteorologia
    (meteosat), telecom.
    Para cobrir os polos, GEO não serve (ela "vê" a
    Terra de lado)</pre>
<h2>A matemática básica (sem sofrimento)</h2>
<pre>Velocidade orbital: v = √(GM/r)
  → órbita mais BAIXA = mais RÁPIDA (ISS: 7,7 km/s!)
  → órbita mais ALTA = mais LENTA (GEO: 3,1 km/s)
Período: T = 2π√(r³/GM)
  → LEO dá 1 volta em ~90 min; GEO em 24h</pre>
<h2>Tipos de órbita especiais</h2>
<pre>SSO (Sun-Synchronous): passa sempre no mesmo horário
  local → imagem comparável (satélites climáticos)
MOLNIYA: muito elíptica, cobre latitudes altas
  (comunicações Rus/Rússia em regiões extremas)
HEO: alta excentricidade — "fica parada" sobre hemisférios</pre>
<h2>Delta-v: o combustível da ambição</h2>
<p>Mudar de órbita custa delta-v (variação de velocidade). Levar 1 kg de LEO para GEO custa ~4 km/s de delta-v — daí foguetes multiestágios e a obsessão da engenharia com eficiência. Órbitas baixas = lançamento barato; GEO = lançamento caro.</p>
<div class="tip">💡 Curiosidade que abre conversa em qualquer lugar: satélites em LEO "reentram" em anos (arrasto atmosférico residual) — por isso a ISS precisa de reboost ocasionalmente; satélites velhos viram "cemitério orbital" ou desintegram controlado.</div>`
    },
    {
      id: 'sat-2', title: 'Aula 2 — Tipos de satélites e aplicações', minutes: 16,
      videoSearch: 'tipos de satelites aplicacoes comunicacao observacao',
      content: `
<h2>Comunicações</h2>
<pre>TV/broadcast: GEO (DirecTV, Sky, TV por satélite)
Internet: constelações LEO (Starlink: ~6.000 satélites,
  OneWeb, Kuiper) — latência 20-40ms vs 600ms da GEO
Backhaul: conectar ilhas, aviões (Starlink Aviation),
  navios, plataformas offhshore
Dados IoT: satélites LEO para rastreamento/agritech
  em áreas sem cobertura celular (SpaceXY, Hiber)</pre>
<h2>Observação da Terra (Earth Observation)</h2>
<pre>Óptica: Landsat (desde 1972! 50+ anos de imagem),
  Sentinel-2 (Europa), CBERS (Brasil+China)
  → agricultura (NDVI), desmatamento, urbanização
Radar (SAR): atravessa nuvem e noite
  → Sentinel-1, COSMO-SkyMed, ICEYE (constelação
    de microsatélites SAR comercial)
  → deformação de solo (antes de deslizamentos!),
    navios, inundação
Térmica/infravermelho: queimadas, vulcões, consumo
Hiperspectral: "quem é quem" mineralógico e agrícola</pre>
<h2>Navegação (GNSS)</h2>
<pre>GPS (EUA, 1978), GLONASS (Rússia), Galileo (UE),
BeiDou (China), NavIC (Índia), QZSS (Japão)
→ seu celular usa TODOS ao mesmo tempo (A-GPS)</pre>
<h2>Científicos e exploração</h2>
<pre>Telescópios: Hubble, James Webb (L2, 1,5M km!),
  Euclid (mapa 3D do universo), Gaia (mapa estelar)
Clima: Sentinel, meteosat, NOAA — previsões e alertas
Ciência de vácuo: microgravidade (fármacos, fibras)
Exploração: Artemis (Lua), sondas planetárias (Mars,
  Europa Clipper, Dragonfly em Titã)</pre>
<h2>Brasil no espaço</h2>
<ul>
<li>CBERS: parceria Brasil-China, satélites de observação desde 1993</li>
<li>Amazonia-1 (CDU-1): satélites brasileiros (INPE)</li>
<li>Alcântara: base de lançamento estratégica (no equador, a rotação da Terra oferece ~465 m/s de "grátis" — vantagem física real)</li>
<li>Agência Espacial Brasileira (AEB) + programa Espacial Brasileiro</li>
</ul>
<div class="tip">💡 Aplicação no seu dia: o "mapa" do Google usa imagens de satélite + GPS + IA. Carreira em espaço não é só astronauta — é dados, software, hardware e análise. O mercado espacial global movimenta US$ 500bi+/ano.</div>`
    },
    {
      id: 'sat-3', title: 'Aula 3 — GPS: como seu celular sabe onde está', minutes: 14,
      videoSearch: 'como funciona gps trilateracao',
      content: `
<h2>Trilateração: o princípio</h2>
<p>O satélite diz: "estou no ponto X, e minha mensagem levou T segundos". Multiplicando T pela velocidade da luz = distância até você. Com 3 distâncias, você está na interseção de 3 esferas = seu ponto. A 4ª distância resolve o relógio do seu celular (que NÃO é atômico).</p>
<h2>Por que 4 satélites (não 3)?</h2>
<pre>3 esferas → 2 pontos possíveis (um é absurdo: no espaço
  ou no outro hemisfério) → resolve com contexto
MAS: o erro do relógio do celular vira erro de posição
  (1 µs de erro = 300 m!)
4ª variável = correção do relógio (clock bias)
→ por isso GPS precisa de visada de 4+ satélites</pre>
<h2>Os erros e como são corrigidos</h2>
<ul>
<li><strong>Atmosfera:</strong> sinal atrasa na ionosfera/troposfera → modelos de correção + 2 frequências</li>
<li><strong>Multipercurso:</strong> sinal quica em prédios → cidade = "canyon" de erro; correção em receivers modernos</li>
<li><strong>Efemérides:</strong> a órbita exata do satélite é calculada e transmitida</li>
</ul>
<h2>Precisão: do celular ao geodesista</h2>
<pre>GPS básico (smartphone): 3-10 metros
A-GPS + Wi-Fi + células: melhor em cidade
DGPS/RTK (correção local): 1-3 centímetros (agronegócio!)
  → trator autônomo aplica insumo EXATO (Piloto automático
    RTK = 2-3 cm de repetibilidade)
PPK/RTK em drones: mapeamento com cm de precisão
PPP: precisão global sem base local (starlink corrections)</pre>
<h2>Aplicações que você usa todo dia</h2>
<ol>
<li>Navegação (maps, Waze)</li>
<li>Sincronização de redes (torres/celular acertam segundos atômicos via GPS)</li>
<li>Bancos: timestamp de transações</li>
<li>Agronegócio: plantio/pulverização de precisão (Brasil = potência)</li>
<li>Aviação/marítima, resgate (COSPAS-SAR: o GPS também AVISA que você foi resgatado — mensagem de retorno)</li>
<li>Ciência: monitoramento de placas tectônicas (mm/ano)</li>
</ol>
<h2>GNSS e o futuro</h2>
<p>Receivers modernos usam GPS+GLONASS+Galileo+BeiDou juntos: mais satélites = mais rápido e confiável. Galileo é o mais preciso (1m) e o mais "civil".BeiDou cobre a Ásia. E China/Rússia/UE/Índia têm seus próprios sistemas por soberania — depender do GPS dos EUA deixou de ser opção.</p>
<div class="tip">💡 Teste você mesmo: abra qualquer app de GPS e veja quantos satélites seu celular "vê" (apps como GPSTest no Android). Em área aberta: 20-30 satélites. É uma rede de ~31 satélites GPS orbitando você AGORA (somando GLONASS, Galileo e BeiDou: mais de 100 ativos).</div>`
    },
    {
      id: 'sat-4', title: 'Aula 4 — CubeSats, new space e carreira', minutes: 15,
      videoSearch: 'cubesat new space mercado espacial carreira',
      content: `
<h2>A revolução: CubeSats e smallsats</h2>
<pre>CubeSat: satélite do tamanho de uma caixa de leite (1U = 10×10×10 cm)
  peso: 1-2 kg por U; padrões de deploy
  custo: de US$ 3k (estudantil) a US$ 1-5M (comercial)
  vs satélite tradicional: US$ 100-500M

Consequência: o espaço DEMOCRATIZOU:
  universidade com seu próprio CubeSat
  startup com constelação de 100+ microsatélites
  país pequeno com missão própria</pre>
<h2>New space: o novo ecossistema</h2>
<ul>
<li><strong>SpaceX:</strong> reusabilidade (Falcon 9 pousa e revoa), Starlink (constelação de internet), Starship (100+ t para órbita, preço/launch 10x menor)</li>
<li><strong>Blue Origin:</strong> turismo suborbital, New Glenn</li>
<li><strong>Rocket Lab:</strong> lançamentos dedicados pequenos (Electron)</li>
<li><strong>Marketplace de lançamentos:</strong> Transporter (SpaceX) vende "carona" a preço fixo</li>
</ul>
<h2>Aplicações comerciais que pagam as contas</h2>
<pre>Imagens: Planet (400+ satélites, mapa diário da Terra),
  Maxar (imagem militar/comercial de alta resolução),
  ICEYE (SAR: navio, inundação, deformação)
IoT espacial: rastreio de contêineres, gado, oleodutos
  (SpaceXY, Lacuna, Hiber)
Navegação precisa: RTK via satélite (Fossa6,
  Starlink corrections)
Communications: Starlink/DirecTV/Inmarsat/Viasat
  (avião, cruzeiro, remoto, defesa)</pre>
<h2>Carreiras no setor espacial (o mapa)</h2>
<pre>ENGENHARIA: aeroespacial (no Brasil: ITA, Unesp-Guaratinguetá, Mauá), eletrônica, software
DADOS: análise de imagem de satélite (sensoriamento remoto),
  SIG, machine learning em SAR/óptica —
  AGRO é o maior empregador de dados espaciais no Brasil
DIREITO/NEGÓCIOS: direito espacial, licenciamento,
  seguros, financiamento de missões
CIÊNCIA: astronomia, física, ciências planetárias
TURISMO: suborbital (2027+), orbital (década de 2030)

Salários: competitivos com tech; o diferencial é
  o SETOR crescer 8-10% a.a. e precisar de gente</pre>
<h2>Como começar (Brasil)</h2>
<ol>
<li>Estude: matemática/física/programação (a base é sempre a mesma)</li>
<li>Projetos: CubeSat universitário (competição CanSat/UBAT), dados Sentinel/Landsat GRÁTIS no Earth Explorer</li>
<li>QGIS + Python (geopandas/rasterio) = habilidade de mercado imediato</li>
<li>Rede: eventos (SpaceBR, Small Sat Conference), comunidades de sensoriamento remoto</li>
</ol>
<div class="tip">💡 O atalho mais prático para entrar no setor espacial sem ser engenheiro aero: DOMINE DADOS DE SATÉLITE. Imagens são grátis (Sentinel/Landsat), empresas pagam por quem sabe analisá-las (agro, clima, mineração, defesa). Curso de Python + SIG + sensoriamento remoto = porta de entrada real.</div>`
    }
  ]
},
{
  id: 'robotica',
  name: 'Robótica e Automação',
  icon: '🤖',
  tag: '120 aulas · 240 dias',
  category: 'Engenharia',
  duration: '240 dias',
  desc: 'Sensores, atuadores, Arduino, cinemática, ROS e a indústria 4.0 — do brinquedo à fábrica.',
  lessons: [
    {
      id: 'rb-1', title: 'Aula 1 — Anatomia de um robô', minutes: 16,
      videoSearch: 'o que e robotica sensores atuadores',
      content: `
<h2>Robô = percepção + decisão + ação</h2>
<pre>SENSOR (percepção)  → CONTROLADOR (cérebro) → ATUADOR (músculo)
   câmera, LiDAR         PLC, Arduino, ROS        motor, servo
   ultrassônico          Raspberry Pi             pistão, LED
   encoder, IMU          (lógica/IA)              roda, pinça
   microfone                                       display</pre>
<h2>Sensores: o catálogo essencial</h2>
<pre>Distância: ultrassônico (HC-SR04, R$ 10), LiDAR
  (RPLIDAR, 360°), infravermelho (Sharp, curto)
Posição: encoder (motor sabe quantas girou),
  IMU (acelerômetro+giro+bússola — MPU6050, R$ 15)
Visão: câmera (OpenCV = visão computacional clássica),
  câmeras de profundidade (RealSense, OAK-D)
Ambiente: DHT22 (temp/umidade), BMP280 (pressão),
  MQ (gases), LDR (luz), mic/buzzer
Força: célula de carga + HX711 (balança)</pre>
<h2>Atuadores: os músculos</h2>
<pre>Motor DC: rotação contínua (robô de competição)
  → driver L298N/TB6600 (ponte H: velocidade + direção)
Servo: ângulo preciso (0-180°) — braços, garras
  → PWM de 50Hz; servo digital = mais preciso/carro
Stepper: passo a passo (impressora 3D, CNC)
  → cada pulso = 1,8°; posição aberta sem feedback
Motor brushless + ESC: drones, robôs avançados
Pneumático/hidráulico: indústria (força bruta)</pre>
<h2>Controladores: o cérebro</h2>
<pre>Arduino UNO (Atmega328): protótipos, 5V, simples,
  linguagem C/C++ amigável — o "hello world" da robótica
ESP32: como Arduino MAS com Wi-Fi+Bluetooth, dual-core,
  240MHz — o padrão moderno (R$ 25-40)
Raspberry Pi (computer): Linux completo, câmera,
  Python, ROS, IA — para robôs "inteligentes"
PLC (CLP): indústria — robustez, 24V, ladder logic,
  opera onde Arduino não sobrevive (calor, poeira, ruído)
Jetson Nano/Orin: IA embarcada (visão, redes neurais)</pre>
<h2>Grid de referência: o primeiro robô</h2>
<pre>Robô seguidor de linha (o clássico):
  2 motores DC + driver + 2 sensores infravermelho
  (QTR) + Arduino + bateria LiPo
  Lógica: linha à esquerda → curva esq;
          à direita → curva dir; ambos preto → frente
  Custo: R$ 80-150 | Tempo: 1 fim de semana
  Ensina: sensor→decisão→ação, PWM, ponte H, bateria</pre>
<h2>Segurança (sério)</h2>
<ul>
<li>Bateria LiPo: nunca perfure, nunca carregue sem supervisão, carregamento balanceado — incêndio real</li>
<li>Motores com força esmagam: proteções físicas em robôs industriais</li>
<li>Indústria: normas ISO 10218 (robôs), CAT 3/4, light curtains, E-stop</li>
</ul>
<div class="tip">💡 Kit inicial recomendado: Arduino UNO ou ESP32 + protoboard + sensor ultrassônico + servo + 2 motores DC + driver + bateria. R$ 120-180 e 20 projetos possíveis. Comece pelo seguidor de linha — é o "olá mundo" que ensina tudo.</div>`
    },
    {
      id: 'rb-2', title: 'Aula 2 — Programação embarcada e Arduino', minutes: 16,
      videoSearch: 'arduino curso completo programacao embarcada',
      content: `
<h2>Estrutura de um programa Arduino</h2>
<pre>void setup() {          // roda 1x (inicialização)
  pinMode(9, OUTPUT);   // configura pino
  Serial.begin(9600);   // comunicação serial
}

void loop() {           // roda PARA SEMPRE
  int leitura = digitalRead(2);  // lê sensor
  digitalWrite(13, leitura);      // age sobre atuador
  delay(100);                     // pausa
}</pre>
<h2>Variáveis e tipos (C/C++)</h2>
<pre>int contador = 0;        // inteiro 16 bits
float tensao = 4.2;      // decimal
const int PINO = 13;     // constante (otimiza)
bool ligado = true;
char letra = 'A';
unsigned long micros_agora = micros();  // tempo preciso</pre>
<h2>Leituras analógicas e PWM</h2>
<pre>// ADC 10 bits: 0-1023 para 0-5V
int valor = analogRead(A0);       // 0-1023
float tensao = valor * (5.0 / 1023.0);

// PWM: "digital que finge ser analógico" (8 bits 0-255)
analogWrite(9, 128);   // 50% de duty cycle (motor 50%)
// Servo: pulso de 1-2ms a cada 20ms
servo.write(90);       // 90 graus</pre>
<h2>Funções úteis do ecossistema</h2>
<pre>millis()      // ms desde o boot — NUNCA use delay()
              // em projeto real: use millis() para
              // "não bloquear" (múltiplas tarefas)
map(x, 0, 1023, 0, 255)   // reescala
constrain(x, min, max)    // limita
tone(buzzer, 440, 500)    // som
String (cuidado: fragmenta memória RAM!)</pre>
<h2>O padrão não bloqueante (millis)</h2>
<pre>unsigned long anterior = 0;
const long INTERVALO = 1000;

void loop() {
  unsigned long agora = millis();
  if (agora - anterior >= INTERVALO) {
    anterior = agora;
    fazAlgo();   // roda 1x/segundo SEM travar o resto
  }
  leSensor();    // isso roda CONTINUAMENTE (sem delay!)
}</pre>
<h2>Comunicação</h2>
<pre>Serial: depuração e comando (9600/115200 baud)
I2C: 2 fios para muitos sensores (SDA/SCL; endereço
  de cada dispositivo — 0x76 = BMP280, 0x68 = DS3231)
SPI: mais rápido, mais pinos (display, SD card)
UART: TX/RX cruzados (GPS, Bluetooth HC-05)
Wi-Fi/BT (ESP32): WebServer, MQTT, control por app</pre>
<h2>Bibliotecas que economizam semanas</h2>
<pre>DHT sensor library (DHT22)
Adafruit MPU6050 (IMU)
Servo.h (servomotores)
Wire.h (I2C), SPI.h, ESP32: PubSubClient (MQTT)
NewPing (ultrassônico), AccelStepper (stepper)</pre>
<div class="tip">💡 Regra de ouro do embarcado: SEPARAR leitura de decisão de ação. Loop: (1) lê sensores rápido, (2) decide a cada intervalo, (3) age. Delay() em qualquer lugar = robô "surdo" durante a pausa.</div>`
    },
    {
      id: 'rb-3', title: 'Aula 3 — Cinemática, ROS e IA embarcada', minutes: 16,
      videoSearch: 'ros robot operating system curso',
      content: `
<h2>Cinemática: matemática do movimento</h2>
<pre>Graus de liberdade (GD): quantos movimentos independentes
  braço robótico industrial: 6 GD (posição+orientação
  completas no espaço — "a regra dos 6")
Cinemática direta: conhecendo os ângulos das juntas,
  onde está a ponta? (trigonomética: sen/cosseno)
Cinemática inversa: onde QUERO a ponta → que ângulos?
  (mais difícil; base de programação de braços)</pre>
<h2>ROS (Robot Operating System)</h2>
<p>Não é um SO — é um framework/middleware: mensagens padrão entre componentes ("nós") de robôs. Padrão da academia e da indústria.</p>
<pre>Conceitos:
  NODE: processo (driver da câmera, controle, planejamento)
  TOPIC: mensagens publicadas/assinadas (pub/sub)
  SERVICE: requisição/resposta
  ACTION: tarefas longas com feedback (ir ao ponto X)
  MSG: formato padronizado (geometry_msgs/Twist)

Comandos essenciais:
  ros2 run turtlesim turtle_teleop_key  (hello world)
  rostopic list / echo / pub
  ros2 node list
  rqt_graph (visualiza a comunicação!)</pre>
<h2>Gazebo: simulador</h2>
<p>Simule robôs e mundos FÍSICOS antes do hardware: física de contato, sensores simulados (LiDAR, câmera, IMU), dinâmica de grupo. Workflow: sim → testa → transfere para o real (sim-to-real).</p>
<h2>IA embarcada (o presente do setor)</h2>
<pre>Visão computacional:
  OpenCV: detecção de objetos clássica (contornos, cores)
  YOLO (via ultralytics): detecção por deep learning
    em tempo real — "robô que enxerga"
  Raspberry Pi + câmera + YOLO nano = R$ 400
Voz: Whisper (transcrição), comandos de voz
Decisão: reforço (aprender por recompensa — em sim!)
Edge AI: Jetson Nano/Rock 5 — redes neurais no robô</pre>
<h2>Navegação autônoma (SLAM)</h2>
<ol>
<li>Odometria: encoders estimam movimento (acumula erro!)</li>
<li>SLAM: "e mapear e localizar ao mesmo tempo" — o robô constrói o mapa do ambiente enquanto se posiciona nele</li>
<li>LiDAR 2D (RPLIDAR R$ 300) + slam_toolbox (ROS2) = navegação real</li>
<li>Path planning: A*/Dijkstra (global) + DWA/TEB (local, evita obstáculos)</li>
</ol>
<h2>Projeto integrador sugerido</h2>
<pre>Robô seguidor de linha → robô que DESVIA de obstáculos
(ultrassônico) → robô com braço servo (pega objetos)
→ robô com câmera (seguimento de rosto/objeto)
→ com ROS2 no Raspberry Pi (navegação SLAM)
Cada etapa = 1 mês de estudo + 1 marco no portfólio</pre>
<div class="tip">💡 Não pule etapas: quem tenta SLAM+IA sem base de Arduino/motores trava na hora. A pirâmide: eletrônica → programação → mecânica → ROS → IA. Cada degrau habilita o próximo.</div>`
    },
    {
      id: 'rb-4', title: 'Aula 4 — Indústria 4.0: CLPs e automação fabril', minutes: 15,
      videoSearch: 'clp industria 40 automacao industrial',
      content: `
<h2>O que é Indústria 4.0</h2>
<p>Convergência: OT (tecnologia operacional — máquinas) + IT (TI — dados) + IoT industrial. Fábricas que se auto-otimizam: sensores em tudo, dados em tempo real, IA decidindo, robôs collaborando.</p>
<h2>CLP (PLC): o cérebro da indústria</h2>
<pre>Por que CLP e não Arduino?
  → 24V industrial (imune a ruído), -25 a 60°C,
    antivibração, ciclo determinístico (escaneia
    entradas→resolve→saídas em ms garantidos),
    suporte 20+ anos, programador troável sem parar a linha

Marcas: Siemens (TIA Portal), Rockwell/Allen-Bradley,
  Schneider, WEG (brasileira!), Delta (custo-benefício)
Linguagens (IEC 61131-3):
  Ladder (LD): gráfico de contatos — o clássico
  Function Block (FBD): blocos visuais
  Structured Text (ST): texto tipo Pascal — moderno
  Instruction List: assembly (legado, evite)</pre>
<h2>Ladder: a lógica que move o mundo</h2>
<pre>|──[ BOTAO ]──[/ PARADA ]──( MOTOR )──|
Se botão E não-parada → motor liga (SELAMENTO:
  contato auxiliar paralelo ao botão = memória)

Padrões essenciais:
  Partida direta (motor mono-giro)
  Reversão (intertravamento — NUNCA os 2 juntos!)
  Estrela-triângulo (partida suave de motor grande)
  Contator + relé térmico (proteção contra sobrecorrente)
  Tempo (TON/TOF), contador (CTU/CTD)</pre>
<h2>Sensores industriais</h2>
<pre>Indutivo: detecta METAL (sem contato, 2-15mm)
Capacitivo: qualquer material (incluindo líquido)
Fotoelétrico: barrareira (objeto passa → pulso)
Mecânico/fim de curso: posicionamento físico
Encoder: posição/velocidade precisa (automação)
Pressão/vazão/nível: processos (química, alimentos)</pre>
<h2>Comunicação industrial (o "TCP/IP das fábricas")</h2>
<pre>Modbus RTU/TCP: o "HTTP" simples do setor (registros)
PROFINET (Siemens), EtherNet/IP (Rockwell)
OPC UA: padrão unificado IT/OT, segurança embutida
IO-Link: sensores inteligentes plug-and-play
TSN: tempo real sobre Ethernet (o futuro convergido)</pre>
<h2>Dados e IA na fábrica</h2>
<ul>
<li><strong>SCADA/IHMI:</strong> supervisão e telas dos operadores</li>
<li><strong>Historiador:</strong> banco de dados de processo (todo segundo, por anos)</li>
<li><strong>Manutenção preditiva:</strong> vibração + temperatura + IA → "o rolamento vai falhar em 12 dias" — para a linha ANTES de parar do jeito errado</li>
<li><strong>Gêmeo digital:</strong> réplica virtual da linha para simular antes de mexer no real</li>
<li><strong>Visão computacional:</strong> inspeção de qualidade (defeito em ms, sem cansar)</li>
</ul>
<h2>Carreira em automação (Brasil)</h2>
<pre>Técnico em automação/eletrônica: mercado imediato
  (integrais, integradores, manutenção industrial)
Engenheiro de automação: projetos, CLP, robôs
  → salários: R$ 4-8k técnico sênior, R$ 8-20k engenheiro
Certificações que valem: Siemens TIA, Allen-Bradley,
  WEG CLP, FANUC (robôs), segurança (ISO 13849)
Setores: alimentos, autopeças, papel/celulose,
  mineração, energia, farma — todos automatizando</pre>
<div class="tip">💡 caminho prático: curso de CLP (WEG/Siemens têm trilhas) + kit ladder simulador (Logix Pro, PLCSIM) + projeto pessoal (esteira com contagem, semáforo, portão). Automação é a profissão "à prova de IA": alguém precisa fazer a fábrica FÍSICA funcionar — e é muito bem paga.</div>`
    }
  ]
},
{
  id: 'iot',
  name: 'IoT e Sistemas Embarcados',
  icon: '📡',
  tag: '120 aulas · 240 dias',
  category: 'Engenharia',
  duration: '240 dias',
  desc: 'Internet das Coisas na prática: ESP32, MQTT, dashboards, segurança e projetos reais.',
  lessons: [
    {
      id: 'iot-1', title: 'Aula 1 — Arquitetura de IoT e protocolos', minutes: 16,
      videoSearch: 'iot internet das coisas arquitetura mqtt',
      content: `
<h2>O que é IoT (de verdade)</h2>
<p>Coisa = objeto físico com sensores/atuadores + conectividade + dados. A "I" de Internet é opcional conceitualmente, mas na prática: dispositivo → rede → nuvem/servidor → ação/dashboard.</p>
<h2>Arquitetura de referência (3 camadas + borda)</h2>
<pre>DISPOSITIVO (edge): sensor + MCU + radio
  → ESP32/ESP8266 (Wi-Fi/BT, R$ 25), Raspberry Pi Pico W
REDE/TRANSPORTE: Wi-Fi, Ethernet, BLE, LoRa, NB-IoT, 4G/5G
PLATAFORMA: broker MQTT, nuvem (AWS IoT, Azure,
  HiveMQ, Mosquitto self-hosted), banco de dados
APLICAÇÃO: dashboard (Grafana), app mobile, alertas,
  automações (Node-RED, Home Assistant)</pre>
<h2>Protocolos: o cardápio</h2>
<pre>MQTT: pub/sub leve sobre TCP — O padrão de IoT
  broker central; tópicos ("casa/sala/temperatura")
  QoS 0/1/2 (entrega), last will, retain
  → consome ~bytes; ideal para bateria
HTTP/REST: request/response — simples, pesado
  para telemetria contínua (bom para config/API)
CoAP: "MQTT sobre UDP" — redes restritas
BLE (Bluetooth Low Energy): curto alcance, bateria
  de moeda (fitness, beacon, health)
LoRa/LoRaWAN: km de alcance, décimos de mW,
  rede comunitária/privada — smart city, agro
NB-IoT/LTE-M: celular de baixa potência, cobertura
  da operadora, plano por dispositivo
Zigbee/Thread: malha doméstica (smart home)</pre>
<h2>MQTT na prática (o protocolo que você vai usar)</h2>
<pre>Tópicos: hierarquia com "/"
  fabrica1/linha2/sensor9/temperatura
  casa/sala/luz/comando (comando)
  casa/sala/luz/status (retorno)

Broker (Mosquitto grátis):
  mosquitto_pub -t "casa/teste" -m "olá"
  mosquitto_sub -t "casa/#" -v

Payload: JSON (legível) ou binário/compacto (bateria)</pre>
<h2>Edge computing: processar perto</h2>
<p>Nem tudo vai para a nuvem: filtro de outliers no dispositivo, agregação (min/hora em vez de a cada segundo), decisão local (alarme mesmo sem internet), privacidade (dado sensível não sai de casa). A "borda" economiza banda, latência e conta de nuvem.</p>
<h2>Exemplos reais por setor</h2>
<pre>Agro: solo + clima + irrigação automática (LoRa)
Indústria: manutenção preditiva (vibração+temp)
Cidade: semáforos adaptativos, coleta de lixo otimizada
Casa: termostato, segurança, energia (Home Assistant)
Saúde: monitoramento remoto, tag de paciente
Logística: cold chain (vacina/comida), rastreamento</pre>
<div class="tip">💡 Kit inicial IoT: ESP32 + DHT22 + resistor + breadboard (R$ 60) + broker gratuito (HiveMQ Cloud/Hetzner Mosquitto) + Node-RED para dashboard. Em 1 tarde você tem telemetria no celular. Esse projeto solo vale mais que 10 certificados.</div>`
    },
    {
      id: 'iot-2', title: 'Aula 2 — ESP32 na prática: do sensor ao dashboard', minutes: 16,
      videoSearch: 'esp32 mqtt node-red dashboard projeto',
      content: `
<h2>Setup do ESP32 (10 minutos)</h2>
<ol>
<li>Instale Arduino IDE (ou PlatformIO — mais profissional)</li>
<li>Adicione board manager: "esp32" (URL da Espressif)</li>
<li>Placa: "ESP32 Dev Module" → selecione porta COM</li>
<li>Hello world: Blink no pino 2 (LED onboard)</li>
</ol>
<h2>Lendo sensores (DHT22)</h2>
<pre>#include &lt;DHT.h&gt;
#define PINO_DHT 4
#define TIPO_DHT DHT22
DHT dht(PINO_DHT, TIPO_DHT);

void setup() {
  Serial.begin(115200);
  dht.begin();
}
void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  if (isnan(t)) { Serial.println("erro leitura"); }
  delay(2000);  // DHT22: 1 leitura a cada 2s
}</pre>
<h2>Conectando ao Wi-Fi</h2>
<pre>#include &lt;WiFi.h&gt;
WiFi.begin("SUA_REDE", "senha");
while (WiFi.status() != WL_CONNECTED) {
  delay(500); Serial.print(".");
}
Serial.println(WiFi.localIP());</pre>
<h2>Publicando no broker MQTT</h2>
<pre>#include &lt;PubSubClient.h&gt;
WiFiClient espClient;
PubSubClient mqtt(espClient);

void setup() {
  mqtt.setServer("broker.hivemq.com", 1883);
  mqtt.connect("esp32-sala");
}
void loop() {
  if (!mqtt.connected()) { mqtt.connect("esp32-sala"); }
  mqtt.loop();  // mantém conexão viva
  static uint32_t ult = 0;
  if (millis() - ult &gt; 5000) {
    ult = millis();
    char buf[64];
    sprintf(buf, "{\\"t\\":%.1f,\\"h\\":%.1f}",
            dht.readTemperature(), dht.readHumidity());
    mqtt.publish("casa/sala/dht22", buf);
  }
}</pre>
<h2>Dashboard com Node-RED (sem código)</h2>
<ol>
<li>Node-RED: npm install -g node-red (ou Docker)</li>
<li>Nó "mqtt in" → tópico casa/sala/dht22 → broker</li>
<li>Nó "json" → parseia o payload</li>
<li>Nó "function" → extrai temp/umid</li>
<li>Nó "ui_chart"/"ui_gauge" → dashboard no browser</li>
<li>Deploy → acesse localhost:1880 → gráfico em tempo real</li>
</ol>
<h2>Atuando: controle reverso</h2>
<pre>Dispositivo ASSINA comando: mqtt.subscribe("casa/sala/rele")
Callback: se payload == "ON" → digitalWrite(RELE, HIGH)
Publica status de volta: "casa/sala/rele/status"
→ app/dashboard liga a lâmpada e vê o retorno</pre>
<h2>Persistência: banco de dados</h2>
<pre>Node-RED → nó "file"/"sqlite"/"influxdb"
InfluxDB + Grafana = stack padrão de telemetria:
  ESP32 → MQTT → Node-RED → InfluxDB → Grafana
  (histórico, gráficos, alertas, dashboards)
Para produção: HiveMQ/TDM, AWS IoT Core, ThingsBoard</pre>
<h2>Projetos do curso (portfólio)</h2>
<ol>
<li>Estação climática (DHT22 + BMP280 → dashboard)</li>
<li>Rega automática de plantas (solo + relé + schedule)</li>
<li>Monitor de energia (sensor YHDC SCT-013 + ESP32)</li>
<li>Alarme com notificação (MQTT + Telegram bot)</li>
<li>Rastreador GPS (NEO-6M + LoRa para área rural)</li>
</ol>
<div class="tip">💡 Cada projeto: suba no GitHub com README (esquema, código, foto). 5 projetos de IoT no portfólio > qualquer certificado — é assim que se consegue vaga/contrato em IoT.</div>`
    },
    {
      id: 'iot-3', title: 'Aula 3 — Segurança IoT e deployment', minutes: 14,
      videoSearch: 'seguranca iot vulnerabilidades hardening',
      content: `
<h2>Por que segurança IoT é CRÍTICO</h2>
<p>Câmeras/hubs comprometidos = espionagem; termostatos = botnet; fechaduras = risco físico. Casos reais: a botnet Mirai escalou com DVRs e câmeras IP — 600 mil dispositivos; em 2016, derrubou serviços de meio dos EUA. Dispositivo IoT burro + senha default = convite aberto.</p>
<h2>As 10 regras de hardening IoT</h2>
<ol>
<li><strong>Mude TODAS as senhas default</strong> (admin/admin é o ataque nº 1)</li>
<li><strong>WPA2/WPA3 + rede separada (VLAN/guest) para IoT</strong> — nunca na mesma rede do notebook/PC</li>
<li><strong>Firewall: bloqueie IoT de sair para internet</strong> (dispositivo não precisa de nuvem russa)</li>
<li><strong>Atualize firmware</strong> — e verifique se o fabricante ATUALIZA (critério de compra)</li>
<li><strong>MQTT com autenticação + TLS</strong> (user/senha + porta 8883; nunca 1883 puro em produção)</li>
<li><strong>Desative serviços que não usa</strong> (telnet, UPnP, debug)</li>
<li><strong>Privilégio mínimo:</strong> dispositivo só publica nos SEUS tópicos (ACL no broker)</li>
<li><strong>Segredos fora do código:</strong> credenciais em NVS/secure element, não hardcoded</li>
<li><strong>Monitore:</strong> dispositivo que começa a fazer tráfego estranho = comprometido</li>
<li><strong>Descarte limpo:</strong> reset de fábrica + revogação de credenciais antes de vender/jogar fora</li>
</ol>
<h2>Vulnerabilidades clássicas (para reconhecer)</h2>
<pre>Senha default/fixa em todo dispositivo do modelo
Firmware sem update há anos (CVEs conhecidos)
Interface web local sem autenticação
Backdoor do fabricante (comum em câmeras baratas)
MQTT aberto (broker público sem senha)
"Phone home" para servidor estranho no DNS</pre>
<h2>Como testar o seu (básico defensivo)</h2>
<ul>
<li>nmap na rede local: portas abertas do dispositivo? (23/telnet, 80/http devem estar fechadas se não usadas)</li>
<li>Wireshark: para onde o dispositivo fala? (domínios/IPs desconhecidos = sinal de alerta)</li>
<li>Shodan/Censys: seu dispositivo está EXPOSTO na internet pública? (deve ser NUNCA)</li>
</ul>
<h2>Deployment: do protótipo à produção</h2>
<pre>PROTO TIPO (protótipo): ESP32 + broker público gratuito
PILOTO: broker próprio (Hetzner/Raspberry), TLS,
  banco local, dashboard Grafana, monitoramento
PRODUÇÃO: nuvem IoT (AWS IoT/Azure/ThingsBoard),
  provisionamento em escala, OTA update,
  fleet management, SLA, backup

OTA (Over-The-Air): atualize firmware remotamente —
  Arduino OTA + particionamento (seguro: rollback
  se o update falhar — senão você "bricka" o campo)</pre>
<h2>Custo real de operação</h2>
<pre>100 dispositivos, 1 msg/min:
  broker: R$ 0-50/mês (VPS pequena ou free tier)
  nuvem: ~US$ 1-5/mês (AWS IoT pricing)
  banco: incluso
  → IoT escala BARATO; o caro é manutenção física</pre>
<div class="tip">🏁 Fecho: IoT é a união de 3 mundos — embarcado (ESP32), rede (MQTT/LoRa) e dados (dashboard/IA). Quem domina o trio constrói produtos reais: agro inteligente, eficiência energética, smart city. Comece pelo projeto da Aula 2 e itere a Segurança como checklist final de todo device.</div>`
    }
  ]
}
];