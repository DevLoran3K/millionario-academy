/* Aulas completas (deep) — Bitcoin, Satélites, Robótica, IoT */
const DEEP_CONTENT_13 = {
'bc-1': `<p><strong>Nesta aula, você vai aprender...</strong> o problema que Satoshi Nakamoto resolveu em 2008, como uma blockchain funciona passo a passo, hash, chave privada, chave pública, node, bloco, mempool, halving e oferta de 21 milhões, a tese de valor, Bitcoin versus Ethereum, altcoins e stablecoins, e como criar uma carteira, receber na testnet e verificar em um explorador sem expor nenhuma chave.</p>
<h2>1. O problema de confiança que o Bitcoin resolveu</h2>
<p>Enviar dinheiro exige responder a três perguntas difíceis: quem é o remetente, quanto ele tem e como impedir que gaste duas vezes a mesma moeda? Antes do Bitcoin, a resposta era um intermediário: banco, processadora de cartão, cartório. Você não confiava no destinatário, confiava no intermediário que anotava saldos e impedia a duplicação. O problema é que esse intermediário cobra, demora, congela contas, censura transações e pode falhar. E em arquivos digitais há um paradoxo: copiar é trivial. Se dinheiro fosse apenas um arquivo, eu poderia copiar o saldo e gastar duas vezes.</p>
<p>A resposta de Satoshi, no whitepaper de 2008, foi trocar confiança em uma instituição por verificação matemática feita por milhares de computadores que não confiam uns nos outros. Pense na analogia de um livro-razão público e gigante, escrito a lápis por uma multidão: cada página nova (bloco) referencia a anterior por uma impressão digital (hash). Para falsificar uma página antiga, seria preciso reescrever todas as seguintes mais rápido que toda a multidão honesta — na prática, inviável. Não há servidor central para desligar, nem senha mestra para roubar.</p>
<h2>2. O fluxo completo de uma transação</h2>
<p>Quando você envia bitcoin, não há moedas físicas viajando. Sua carteira seleciona saldos não gastos anteriores, chamados de UTXOs (Unspent Transaction Outputs), cria uma transação indicando entrada, saída e troco, e assina com a chave privada. A assinatura prova propriedade sem revelar a chave — como assinar um cheque cuja assinatura qualquer auditor pode conferir, mas ninguém consegue imitar. Se a assinatura estiver errada, a rede rejeita.</p>
<pre>1. Remetente quer enviar 0,010 BTC para um endereco
2. Carteira monta a transacao: entradas (UTXOs), saidas, taxa
3. Assina com a CHAVE PRIVADA -- prova de propriedade (ECDSA/secp256k1)
4. Transacao assinada vai para a rede e entra na MEMPOOL
   (fila de transacoes pendentes nos nodes)
5. MINERADORES agrupam transacoes em um BLOCO candidato
6. Minerador resolve a prova de trabalho (PoW): acha um nonce
   tal que SHA-256(hash do cabecalho) fique abaixo do alvo
7. Bloco valido e propagado; nodes conferem TUDO e, se ok,
   encadeiam ao bloco anterior (header contem o hash anterior)
8. Outras confirmacoes (padrao de mercado: 3 a 6) reduzem
   risco de reorganizacao (reorg) a praticamente zero</pre>
<p>Repare na divisão de papéis. O <strong>node</strong> (nó) guarda a cadeia completa e confere cada regra: assinatura válida, UTXO não gasto, soma das saídas menor que as entradas, bloco dentro do limite de tamanho e dificuldade. O <strong>minerador</strong> não decide sozinho: ele propõe um bloco; se violar uma regra, todos os nodes o rejeitam e ele perde energia e recompensa. Essa separação entre propor e validar é o coração da descentralização — milhares de validadores independentes tornam a censura e a alteração retroativa economicamente absurdas.</p>
<h2>3. Os seis conceitos que destravam todo o resto</h2>
<pre>BLOCO:          lote de ~2.000-4.000 transacoes (limite ~4M vB),
                criado a cada ~10 minutos em media
HASH (SHA-256): saida de 256 bits, 64 caracteres hexadecimais;
                avalanche: mudar 1 bit muda tudo
CHAVE PRIVADA:  numero secreto de 256 bits; quem tem Assina
                e gasta. NUNCA compartilhar, nunca fotografar
CHAVE PUBLICA:  derivada da privada (curva secp256k1); pode
                ser exposta, mas carteiras usam enderecos
ENDERECO:       hash da chave publica em formatos como
                bc1q... (SegWit/bech32), taxas menores
NODE:           computador que valida e guarda a blockchain
                inteira (~500 GB+); nao minera necessariamente</pre>
<p>A analogia do cofre ajuda: a chave privada é a combinação secreta; a pública é a fechadura que qualquer pessoa pode ver e usar para verificar quem abriu; o endereço é o número da caixa onde depositam. Confundir essas três camadas é a origem da maioria dos erros de iniciante. E note: <strong>saldo não fica dentro da carteira</strong>. A carteira guarda chaves e sabe consultar a blockchain para somar seus UTXOs. Perder a carteira sem backup da semente não perde as moedas na rede — perde o acesso a elas. Daí a frase que você verá em toda esta aula: <em>not your keys, not your coins</em>.</p>
<h2>4. Operando de verdade: node, carteira e explorador</h2>
<p>Teoria sem prática vira opinião. As três ferramentas abaixo são o kit mínimo de quem quer verificar, em vez de confiar. O Bitcoin Core roda um node completo; o <code>bitcoin-cli</code> conversa com ele; o explorador público mempool.space mostra blocos, mempool e taxas em tempo real. Na testnet você pratica com moedas sem valor — errar ali é grátis.</p>
<pre># Instalar e subir um node completo (exemplo Linux/Debian)
# Baixe o binario oficial de bitcoincore.org e confira o SHA256
tar -xzf bitcoin-27.0-x86_64-linux-gnu.tar.gz
./bitcoin-27.0/bin/bitcoind -testnet -daemon \
  -server=1 -txindex=0 -blocksonly=0
sleep 5
./bitcoin-27.0/bin/bitcoin-cli -testnet getblockchaininfo
# {"chain":"testnet","blocks":2600000,...} sincronizando...

# Criar carteira descritor offline (NAO guarde a chave aqui!)
# bitcoin-cli -testnet createwallet "aula1"

# Consultar endereco, saldo e historico (carteira watch-only ok)
bitcoin-cli -testnet -rpcwallet=aula1 getnewaddress
bitcoin-cli -testnet -rpcwallet=aula1 getbalance
bitcoin-cli -testnet -rpcwallet=aula1 listtransactions 5</pre>
<pre># Verificacao publica sem instalar nada (explorador)
# mempool.space/testnet mostra:
#  - ultimo bloco, tempo medio entre blocos (~10 min)
#  - taxas em sat/vB (estimativa de confirmacao)
#  - sua transacao: pesquisar o endereco/txid recebido
#
# Teste pratico (testnet, gratis):
# 1) gere endereco na carteira (BlueWallet/Electrum testnet)
# 2) pegue satoshis em uma faucet de testnet
# 3) abra o explorador e assista a tx entrar na mempool
# 4) aguarde 1-6 confirmacoes e confira o saldo</pre>
<div class="tip">💡 Desafio da aula 1: instale uma carteira não-custodial simples (BlueWallet ou Electrum), ative a testnet, receba satoshis de faucet e acompanhe a transação no mempool.space. Ver a transação aparecer na mempool e depois em um bloco, em tempo real, é o momento "agora entendi" — e custa zero.</div>
<h2>5. Por que o Bitcoin teria valor? Escassez e moeda neutra</h2>
<p>Valor não vem de decreto. Vem de escassez verificável, utilidade e demanda. O Bitcoin combina os três de um jeito inédito para um ativo digital: emissão <strong>programada e auditável</strong> por qualquer node, teto de 21 milhões, emissão atual menor que 1% da oferta por ano e halving a cada 210 mil blocos cortando a emissão pela metade. Compare com moedas fiduciárias, cuja oferta bancos centrais expandem por decisão política. Some a isso portabilidade total (a chave viaja na cabeça ou em metal), divisibilidade até o satoshi (10⁻⁸ BTC), neutralidade (ninguém emite, congela ou confisca por chave privada alheia) e resistência à censura.</p>
<pre>Emissao programada (recompensa por bloco):
  2009-2012: 50 BTC/bloco      2016-2020: 12,5 BTC/bloco
  2012-2016: 25 BTC/bloco      2020-2024: 6,25 BTC/bloco
  2024-2028: 3,125 BTC/bloco  (halving abril/2024)
  ~2140: ultimo satoshi emitido; teto total = 21.000.000 BTC
Estimativa de blocos/dia: 144  -&gt;  ~450 BTC/dia pos-2024
Soma geometrica: 210.000 * (50+25+12,5+...+0,00000001)
  = 21 milhoes (quase; satoshis sao indivisiveis na pratica)</pre>
<p>Além do Bitcoin, o ecossistema se divide em camadas de risco. <strong>Ethereum</strong> é um computador mundial de contratos inteligentes — programas que executam sozinhos na rede, base de DeFi e NFTs. <strong>Altcoins</strong> como Solana ou Cardano buscam outras combinações de velocidade, custo e descentralização, geralmente com mais risco e dependência de fundação ou validadores concentrados. <strong>Stablecoins</strong> (USDT, USDC) são tokens atrelados ao dólar, usados como ponte entre cripto e moeda fiduciária e como meio de pagamento — mas dependem do emissor guardar reservas e honrar resgate. Entender essa hierarquia evita comparar um ativo de reserva de valor com um token de aplicativo como se fossem a mesma classe.</p>
<div class="tip">⚠ ALERTA — seed phrase e offline: suas 12 ou 24 palavras (BIP-39) são a chave mestra. Anote em papel ou metal, teste a restauração com valor pequeno, guarde duas cópias em locais diferentes e jamais digite a seed em site, e-mail, nuvem, foto ou mensageiro. Quem pede sua seed está pedindo seu dinheiro. Para valores relevantes, use hardware wallet e assine transações offline.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Instale uma carteira não-custodial, gere um endereço de testnet, receba satoshis de faucet e localize a transação no explorador, anotando txid, número de confirmações e taxa paga em sat/vB.</li>
<li>Calcule, a partir da tabela de recompensas, quantos BTC novos entram por dia após o halving de 2024 e em quantos anos a emissão anual cai abaixo de 1% da oferta circulante.</li>
<li>Explique em um parágrafo, sem jargão, por que alterar um bloco antigo exige refazer a prova de trabalho de todos os blocos seguintes — e por que nodes honestos rejeitam uma cadeia adulterada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Blockchain é um livro-razão público e encadeado por hashes; alterar o passado exige refazer o futuro mais rápido que a rede honesta.</li>
<li>Transações são assinadas com a chave privada, entram na mempool, são agrupadas em blocos minerados por prova de trabalho e validadas por nodes independentes.</li>
<li>Hash SHA-256, chave privada, chave pública, endereço, node e mineração são papéis distintos — confundir chave com saldo é erro clássico.</li>
<li>A oferta é limitada a 21 milhões de BTC, com halving a cada 210 mil blocos reduzindo a emissão de forma programada e auditável.</li>
<li>A tese de valor combina escassez verificável, descentralização, portabilidade e neutralidade — não promessa de emissor central.</li>
<li>Ethereum, altcoins e stablecoins ocupam nichos diferentes, com riscos distintos do ativo de reserva de valor.</li>
</ul>`,
'bc-2': `<p><strong>Nesta aula, você vai aprender...</strong> o que mineradores realmente fazem, nonce, alvo, dificuldade e ajuste a cada 2016 blocos, hashrate e pools, por que CPU e GPU não mineram Bitcoin com lucro desde 2013, custo de energia e ASICs, prova de trabalho versus prova de participação e variantes, ataques de 51%, o que de fato é hackeado, privacidade, rastreabilidade e o protocolo de custódia que protege sua seed.</p>
<h2>1. Mineração é uma loteria verificável, não um mistério</h2>
<p>Minerar é gastar eletricidade tentando milhões de combinações por segundo até achar um cabeçalho de bloco cujo hash SHA-256 caia abaixo de um alvo (target) definido pela rede. O cabeçalho contém hash do bloco anterior, raiz Merkle das transações, timestamp, nonce e bits de dificuldade. Como SHA-256 é uma função unidirecional, não existe atalho: só resta testar, testar e testar. Quem acerta primeiro propaga o bloco, recebe a recompensa de bloco recém-emitido mais as taxas, e todos os outros descartam seus candidatos e começam de novo no bloco seguinte.</p>
<p>A analogia da rifa calibrada funciona: imagine uma rifa global em que cada bilhete custa energia e o prêmio sai, em média, a cada dez minutos. Para manter essa média mesmo quando mais gente entra, a rede aperta ou afrouxa o número de zeros exigidos — isso é o <strong>ajuste de dificuldade</strong>. Se o hashrate dobra, a dificuldade sobe e o tempo volta a cerca de dez minutos. Se mineradores desligam máquinas, a dificuldade desce. O sistema se autorregula sem gerente.</p>
<pre>Hash do bloco deve ser MENOR que o alvo (target):
  alvo pequeno  -&gt; hash comecando com muitos zeros
  mais zeros    = mais tentativas = mais dificil
  cada zero hex extra multiplica o trabalho por ~16x

Dificuldade se reajusta a cada 2016 blocos (~2 semanas):
  nova_dificuldade = dificuldade_atual *
                     (tempo_real_dos_2016 / tempo_alvo_20160min)
  com limite de variacao de 4x por ajuste

HASHRATE: tentativas por segundo de TODA a rede
  1 EH/s = 10^18 hashes/segundo (exa-hashes)
  ordens atuais: centenas de EH/s (confira em tempo real)
</pre>
<h2>2. A economia real: ASIC, pool e conta de luz</h2>
<p>A pergunta honesta é: quanto custa um terahash e quanto ele rende? Desde 2013, chips especializados calibram a corrida: um ASIC moderno entrega dezenas a centenas de TH/s consumindo alguns quilowatts, milhares de vezes mais eficiente que uma GPU. Mesmo assim, minerar sozinho (solo) é uma loteria de pagamentos raros: você pode trabalhar meses sem achar um bloco. Por isso existem <strong>pools de mineração</strong> — F2Pool, AntPool, ViaBTC e outras — que somam o hashrate dos participantes e dividem a recompensa proporcionalmente às shares enviadas, suavizando a variância.</p>
<pre># Estimativa rapida de viabilidade (coloque SEUS numeros)
# ASIC hipotetico: 200 TH/s, 3.500 W, preco R$ 35.000
# Energia: 3,5 kW * 24 h * 30 dias = 2.520 kWh/mes
# A R$ 0,35/kWh: R$ 882/mes | A R$ 0,90/kWh: R$ 2.268/mes
rendimento_mensal_BTC = (seu_THs / hashrate_total_THs) * BTC_por_dia * 30
# Exemplo: 200 / 600_000_000 (600 EH/s) * 450 BTC/dia * 30
#        = 0,0000045 BTC/dia ~ 0,000135 BTC/mes (~R$ 80 a R$ 600k/BTC)
# Conclusao: sem energia barata e escala, o prejuizo e certo.

# Clientes de pool (exemplo cgminer/bmminer em SOC do ASIC):
# cgminer -o stratum+tcp://pool.exemplo.com:3333 \
#         -u carteira.endereco.worker1 -p x
# Worker = sua maquina identificada dentro do pool
</pre>
<p>O Brasil tem uma vantagem real nessa conta: energia hidrelétrica abundante e, em regiões com excedente renovável, tarifas industriais competitivas. Mineradoras migram para onde o quilowatt-hora é barato e sobra — inclusive aproveitando queima de gás, energia solar ou eólica ociosa, estabilizando a rede em troca de interromper consumo em picos. A decisão é um problema de engenharia elétrica e finanças, não de torcer para o preço. Se a sua tarifa residencial passa de R$ 0,80/kWh, a resposta, para quase todo o mundo, é: não mine Bitcoin em casa; compre participando do mercado, com risco dimensionado.</p>
<h2>3. Consensos alternativos e seus trade-offs</h2>
<p>Prova de trabalho (PoW) ancora a segurança no mundo físico: atacar exige gastar energia e hardware. <strong>Prova de participação</strong> (PoS), adotada pelo Ethereum em 2022, ancora a segurança em capital travado (stake): validadores depositam ETH, validam blocos e perdem parte do depósito se agirem mal. A redução de consumo energético foi superior a 99%, e a barreira de entrada mudou de eletricidade para capital. <strong>DPoS</strong> e mecanismos como <strong>Proof of History</strong> da Solana buscam outra fronteira — delegação de votos e relógio verificável — com ganhos de velocidade e custos de descentralização distintos. Não existe consenso perfeito: existe escolha explícita entre descentralização, desempenho, custo energético e complexidade.</p>
<pre>PoW (Proof of Work):   energia = seguranca (Bitcoin)
  + seguranca fisica testada; nao depende de capital previo
  - consumo elevado; concentracao geografica de miners

PoS (Proof of Stake):  stake travado = seguranca (Ethereum)
  + ~99,95% menos energia; validador com 32 ETH
  - seguranca economica; risco de concentracao de stake

DPoS / PoH e variantes (Solana, EOS...):
  + milhares de tx/s e latencia baixa
  - poucos validadores efetivos; checkpoints e fundacao</pre>
<h2>4. Ataques: o que é impossível, caro ou real</h2>
<p>Um <strong>ataque de 51%</strong> exigiria controlar mais hashrate que todo o resto da rede somado, por tempo suficiente para reverter transações confirmadas. No Bitcoin isso significa bilhões de dólares em ASICs e energia por dia de ataque — e o sucesso destruiria a confiança na moeda que o atacante acabou de virar dono majoritário, desvalorizando seu saque. Em <strong>moedas pequenas</strong>, com hashrate modesto, esse ataque já aconteceu. A lição prática: liquidez e hashrate são métricas de segurança, não só de preço.</p>
<pre>NAO acontece na pratica (Bitcoin):
  - forjar assinatura sem a chave privada
  - alterar bloco antigo aceito pelos nodes honestos
  - "imprimir" BTC fora das regras (nodes rejeitam)

Caro demais hoje, possivel em moedas pequenas:
  - ataque de 51%: reorg, gasto duplo em corretoras

O QUE REALMENTE E HACKEDO (99% dos casos):
  - corretoras e pontes (bridges) com bugs ou chaves quentes
  - carteiras com malware, phishing, fake de seed phrase
  - esquemas de piramide, "mineracao em nuvem" falsa
  - usuarios que guardam chave em foto, nuvem ou e-mail
Conclusao: a custodia e o elo fragil, nao a criptografia.</pre>
<h2>5. Privacidade, rastreabilidade e custódia</h2>
<p>Bitcoin é <strong>pseudônimo e público</strong>: endereços, valores, taxas e grafos de transações são visíveis em qualquer explorador. Técnicas de coinjoin e carteiras com CoinJoin misturam entradas para dificultar correlação; a Lightning Network move a maioria dos pagamentos para fora da cadeia, revelando apenas abertura e fechamento de canais. Corretoras reguladas aplicam KYC/AML e congelam depósitos de origem ilícita conhecida. Privacidade no Bitcoin é engenharia deliberada, não padrão — e ignorar a rastreabilidade ao declarar impostos é convidar problema com a Receita.</p>
<pre># Derivar enderecos e auditar sem expor a chave privada
# Electrum (watch-only): carteira nova -&gt; "Anexar" -&gt; colar
#   xpub/ypub/zpub (somente leitura) gerado OFFLINE
# Com xpub voce ve saldo e movimentacoes, mas NAO gasta.
# Para gastar, a assinatura acontece no dispositivo offline.

# Bitcoin Core: assinar offline (conceito)
bitcoin-cli -rpcwallet=watchonly createrawtransaction \
  '[{"txid":"...","vout":0}]' '{"destino":0.001}'
# 1) assine em maquina offline com a carteira completa
# 2) importe a transacao assinada na watch-only e transmita
# 3) confirme no explorador (txid nao muda ao transmitir)
</pre>
<div class="tip">💡 Segurança prática em três camadas: (1) seed em papel/metal, duas cópias, locais separados; (2) hardware wallet para valores relevantes e transação de teste pequena antes de montante grande; (3) corretora apenas para operar — saldo parado vai para autocustódia. Revise o plano de herança de quem você ama: seed sem instrução vira herança inacessível.</div>
<div class="tip">⚠ ALERTA — seed phrase nunca é digital: 12-24 palavras não vão para foto, nuvem, e-mail, WhatsApp ou gerenciador comum. Digite a seed somente no dispositivo oficial da sua hardware wallet, offline, longe de câmera. Qualquer site, suporte ou pop-up pedindo a seed é golpe. Perdeu a seed, perdeu tudo — não existe recuperar senha no Bitcoin.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Com um ASIC hipotético de 200 TH/s e 3,5 kW, calcule o kWh mensal e o custo a R$ 0,35 e a R$ 0,90 por kWh; depois estime a receita mensal supondo 600 EH/s de rede e 450 BTC/dia emitidos. Conclua se minerar em casa é viável.</li>
<li>Compare PoW e PoS em uma tabela de quatro linhas: fonte da segurança, consumo, barreira de entrada e principal risco de concentração.</li>
<li>Liste três vetores reais de perda (corretora, phishing de seed, ponte vulnerável) e, para cada um, a contramedida de custódia correspondente.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Minerar é procurar um hash abaixo do alvo; quem acha, propaga o bloco e recebe recompensa mais taxas.</li>
<li>A dificuldade se reajusta a cada 2016 blocos para manter o intervalo médio próximo de dez minutos.</li>
<li>ASICs, pools e tarifa de energia decidem a viabilidade — CPU e GPU perderam para o Bitcoin em 2013.</li>
<li>PoW ancora segurança em energia; PoS, em capital travado; cada consenso explicita um trade-off diferente.</li>
<li>Ataque de 51% no Bitcoin é economicamente absurdo; os roubos reais miram corretoras, pontes, malware e usuários descuidados.</li>
<li>Bitcoin é público e rastreável; privacidade exige técnica deliberada, e custódia exige seed offline e teste de restauração.</li>
</ul>`,
'bc-3': `<p><strong>Nesta aula, você vai aprender...</strong> como o preço do Bitcoin se forma em mercados globais que nunca fecham, o papel de ETFs, juros, liquidez e halving nos ciclos históricos de aproximadamente quatro anos, onde comprar com segurança no Brasil, taxas de maker e taker, spread e saque, custódia custodial versus autocustódia, DCA, dimensionamento de posição, impostos e as armadilhas clássicas que drenam iniciantes.</p>
<h2>1. Preço é descoberta coletiva em mercado 24 horas</h2>
<p>Não existe um preço oficial do Bitcoin. Cada corretora casa ordens de compra e venda em seu livro, e arbitragem entre praças mantém os preços alinhados com diferenças de poucos dólares. Quem compra na baixa liquidez de madrugada paga spread maior; quem vende em pânico na queda realiza o prejuízo que a tese prometia evitar. Entender mercado é entender <strong>microestrutura</strong>: livro de ofertas, spread entre melhor compra e melhor venda, profundidade, slippage em ordens grandes e taxas de maker/taker que punem quem exige liquidez imediata.</p>
<pre># Leitura basica de mercado (conceitos, nao recomendacao)
spread   = melhor_venda - melhor_compra   (custo de entrar/sair)
maker    = voce poe limite e ESPERA      (taxa menor, as vezes 0)
taker    = voce cruza o spread agora     (taxa maior, execucao certa)
slippage = preco executado vs preco esperado em ordem grande

# Exemplo numerico simples:
# BTC em USD 100.000, spread USD 10 = 0,01% (liquido)
# Altcoin em USD 2, spread USD 0,10 = 5% (caro para sair)
# Ordem de R$ 100 mil em livro raso pode sair 1-3% pior.

# API publica util para estudar (sem chave, sem ordem):
# GET https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT
# GET https://mempool.space/api/v1/fees/recommended</pre>
<p>Os vetores de preço se somam. <strong>Escassez programada</strong> reduz fluxo novo a cada halving. <strong>Fluxo institucional</strong> — ETFs à vista aprovados nos EUA a partir de 2024 — criou demanda recorrente de gestores e fundos de pensão que não gerenciam chave privada. <strong>Macro</strong> pesa: juros altos encarecem ativos de risco e fortalecem o dólar; afrouxamento monetário costuma beneficiar liquidez global. <strong>Regulação</strong> define onde o capital pode entrar sem medo jurídico. <strong>Narrativa</strong> acelera tudo em euforia e evapora no inverno cripto.</p>
<h2>2. Ciclos: padrão histórico, não promessa</h2>
<p>O Bitcoin viveu ciclos de euforia e colapso ligados, em parte, ao halving quadrienal e ao ciclo de liquidez macro. Cada ciclo teve catalisador próprio: varejo via corretoras em 2013 e 2017, estímulos monetários e empresas em tesouraria em 2020-2021, ETFs e halving de 2024. Profundidade de queda entre 70% e 85% repetiu-se; duração variou. Quem trata ciclo como relógio quebra: o próximo pode ser mais raso por causa de ETF, ou mais violento por choque macro.</p>
<pre>Ciclo historico aproximado (pico -&gt; fundo):
  2013: topo ~US$ 1.150   -&gt; fundo ~US$ 170    (-85%)
  2017: topo ~US$ 19.700  -&gt; fundo ~US$ 3.200  (-84%)
  2021: topo ~US$ 69.000  -&gt; fundo ~US$ 15.500 (-77%)
  2024: halving abril + ETFs a vista nos EUA
        novo ciclo? fluxo institucional muda a dinamica

Padrao util (NAO garantia):
  fase de acumulo -&gt; alta com halving -&gt; euforia 12-18 meses
  -&gt; realizacao e inverno -&gt; construcao de base
Uso correto: dimensionar posicao para SOBREVIVER ao pior caso.
Uso errado: alavancar porque "o halving sempre sobe".</pre>
<h2>3. Onde comprar no Brasil — e quanto custa de verdade</h2>
<p>Três rotas dominam. <strong>Corretoras locais</strong> (Mercado Bitcoin, Foxbit, Bexs e similares) aceitam PIX, emitem nota e oferecem suporte em português, com pares em reais e conformidade fiscal mais simples. <strong>Exchanges globais</strong> (Binance, Kraken, Coinbase) têm mais pares e liquidez, KYC mais pesado e, para grandes valores, atrito cambial e fiscal a administrar. <strong>ETFs na B3</strong> como BITH11 e congéneres dão exposição dentro da corretora comum, sem gerenciar chave — em troca de taxa de administração e de você não possuir o ativo diretamente. A melhor rota depende de valor, frequência e tolerância a custódia.</p>
<pre># Comparacao de custo total de uma compra de R$ 1.000
# Corretora local (exemplo ilustrativo de tabela):
#  maker 0,00-0,25% | taker 0,25-0,60% | saque BTC: taxa de rede
#  spread BTC/BRL tipico: 0,1-0,5% em horario liquido
# Global:
#  maker 0,02-0,10% | taker 0,05-0,10% + spread e conversao
#  saque: rede fixa (ex.: 0,0002 BTC) -&gt; pesa em valores pequenos
# ETF B3:
#  corretagem (muitas vezes zero) + taxa adm. anual do fundo
#  spread da bolsa + sem saque de BTC (exposicao, nao posse)

# Script Python para registrar taxas pagas (imposto futuro):
import json, urllib.request
url = "https://mempool.space/api/v1/fees/recommended"
dados = json.load(urllib.request.urlopen(url))
print("sat/vB prioridade:", dados["fastestFee"],
      "| meia hora:", dados["halfHourFee"],
      "| lenta:", dados["hourFee"])</pre>
<h2>4. Custódia: a decisão que elimina ou salva você</h2>
<p>Na <strong>corretora custodial</strong>, a chave é delas: prático, com recuperação de senha e seguro parcial, mas exposto a falência (FTX, 2022), bloqueio, freeze regulatório e uso de seus ativos para fins que você não aprovou. Na <strong>autocustódia</strong>, a chave é sua: ninguém confisca, mas ninguém devolve se você perder a seed, cair em phishing ou instalar malware. A regra operacional de sobreviventes é simples: corretora é conta de giro para operar; carteira própria, preferencialmente hardware wallet, é cofre do patrimônio parado.</p>
<pre>FLUXO RECOMENDADO (valores de longo prazo):
PIX -&gt; corretora (KYC) -&gt; compra -&gt; saque integral
     -&gt; hardware wallet (seed em metal, offline)
     -&gt; transacao de teste pequena -&gt; confirmacao
     -&gt; envio do valor real -&gt; 3-6 confirmacoes

Checagens antes de confiar numa carteira:
  [ ] seed gerada NO dispositivo, nunca digitada online
  [ ] restauracao testada com valor pequeno
  [ ] firmware oficial, tela confere endereco e valor
  [ ] duas copias da seed, locais diferentes, sem foto</pre>
<div class="tip">💡 Teste do sono, versão operacional: se uma queda de 50% na posição impede você de dormir, comer ou pagar contas, a posição está grande demais — independentemente da convicção. Reduza até o pior dia ser apenas desagradável. Cripto já sofreu cinco quedas acima de 70% em quinze anos; quem sobrevive dimensiona para o pior caso, não para o caso base.</div>
<h2>5. Gestão de risco, DCA e impostos</h2>
<p>Gestão de risco não é planilha de corretora: é decisão prévia sobre quanto você pode perder sem mudar de vida. A literatura de sobrevivência converge em quatro regras. Primeiro, <strong>apenas capital de risco</strong>: dinheiro de reserva de emergência, FGTS ou parcela da casa não entra. Segundo, <strong>faixa de alocação</strong>: 1% a 10% do patrimônio para a imensa maioria, teto rígido mesmo em euforia. Terceiro, <strong>DCA</strong> (dollar-cost averaging): compras mensais de valor fixo transformam volatilidade em aliado e removem o timing emocional. Quarto, <strong>imposto e registro</strong>: no Brasil, ganhos de capital em cripto seguem alíquotas de 15% a 22,5% conforme faixa do ganho mensal, com declaração de operações e, acima de R$ 30 mil mensais, obrigações acessórias previstas na IN 1888. Regras mudam: consulte a legislação vigente e um contador antes de operar volume relevante. Ignorância fiscal não é defesa.</p>
<pre># DCA simples: compra fixa mensal, sem tentar acertar topo/fundo
investimento_mensal = 500.00  # R$, exemplo didatico
precos = [350000, 520000, 410000, 380000, 610000]  # BRL hipoteticos
total_btc, total_investido = 0.0, 0.0
for preco in precos:
    total_btc += investimento_mensal / preco
    total_investido += investimento_mensal
preco_medio = total_investido / total_btc
print(f"BTC acumulado: {total_btc:.8f} | preco medio: R$ {preco_medio:,.2f}")
# Licao: o preco medio suaviza extremos; disciplina vence adivinhacao.

# Armadilhas = golpe ate prova contraria:
#  - robo de ganho diario garantido, sinal VIP infalivel
#  - piramide de mineracao em nuvem, aluguel de hashrate milagroso
#  - suporte pedindo seed, airdrop que exige assinar contrato cego</pre>
<div class="tip">⚠ ALERTA — corretora não é cofre: saldos parados em exchange ficam expostos a falência, bloqueio e vazamento. Mova o excedente para autocustódia com hardware wallet, seed offline em metal e teste de restauração. E nunca, sob nenhuma justificativa, digite sua seed phrase em site, planilha compartilhada ou app não oficial.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule o custo total de comprar R$ 2.000 em BTC em uma corretora local (taker 0,5%, spread 0,3%) versus um ETF na B3, e compare com o custo de sacar para hardware wallet.</li>
<li>Monte uma planilha de DCA de doze meses com valor fixo mensal, preço médio ponderado e patrimônio em um cenário de queda de 75% no mês 6. Qual alocação máxima, em % do seu patrimônio, mantém o teste do sono?</li>
<li>Escreva seu procedimento de declaração fiscal: onde registrar compras, vendas, taxas e saques, e quais limiares (como os R$ 30 mil/mês da IN 1888) disparam obrigações acessórias.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O preço se forma em livros de ofertas globais 24/7; spread, profundidade e taxa maker/taker definem seu custo real.</li>
<li>Halving, ETFs, juros globais, liquidez macro e regulação movem os ciclos — padrão histórico não é garantia de retorno.</li>
<li>Ciclos anteriores caíram 77% a 85% do topo ao fundo; dimensionar posição para sobreviver é a estratégia central.</li>
<li>Corretora serve para operar; autocustódia com hardware wallet protege o patrimônio parado.</li>
<li>DCA com valor fixo mensal remove timing emocional e suaviza o preço médio ao longo do tempo.</li>
<li>Impostos no Brasil: ganho de capital de 15% a 22,5% e obrigações acessórias por volume — lege vigente e registre tudo.</li>
</ul>`,
'bc-4': `<p><strong>Nesta aula, você vai aprender...</strong> o que é DeFi e como contratos inteligentes replicam bancos sem intermediário, DEX, lending, stablecoins, yield farming e perda impermanente, os riscos reais de bugs, rug pulls, pontes e complexidade, NFTs e tokenização de ativos do mundo real, o mapa regulatório de Brasil, Estados Unidos e União Europeia, e as convergências futuras em pagamentos, Layer 2, identidade digital e IA.</p>
<h2>1. DeFi: serviços financeiros como programas abertos</h2>
<p>Finanças descentralizadas (DeFi) são contratos inteligentes — programas públicos e auditáveis executando regras financeiras sem operador central. Uma exchange descentralizada (DEX) como Uniswap troca tokens diretamente entre carteiras usando pools de liquidez de usuários. Um protocolo de empréstimo como Aave aceita depósitos que rendem e libera empréstimos supercolateralizados: para tomar R$ 100 emprestados, você trava R$ 150 em garantia, porque o protocolo não conhece seu nome nem processa sua falência no tribunal. Stablecoins como USDC e USDT servem como dólar programável dentro desse sistema.</p>
<pre>DEX: Uniswap (AMM)
  pool ETH/USDC com preco automatico pela formula x*y=k
  sem livro de ordens: pool fornece liquidez, cobra taxa
  voce e o "banco" que empresta liquidez (e assume IL)

LENDING: Aave / Compound
  deposito -&gt; aToken/cToken rende juros de tomadores
  emprestimo -&gt; colateral &gt;= 125-150% do valor
  liquidacao automatica se colateral cair abaixo do limite

# Exemplo numerico de supercolateralizacao:
colateral = 1500.0   # USD em ETH travado
emprestimo = 1000.0  # USD em stablecoin
razao = colateral / emprestimo          # 1,50 (150%)
limite_liquidacao = 1.25                # abaixo disso, o robo liquida
margem = (razao - limite_liquidacao) / limite_liquidacao
print(f"Razao: {razao:.2f}x | margem ate liquidacao: {margem:.1%}")</pre>
<p>A analogia correta é a de uma máquina de venda automática financeira: regras visíveis, execução impessoal, sem caixa para persuadir. Isso reduz custo de intermediação e abre serviço a quem não tem conta bancária. O preço é outro: <strong>código é lei e bug é destino</strong>. Não há estorno, gerente ou FGC. E cada protocolo novo é uma superfície nova de erro — auditoria reduz risco, não elimina.</p>
<h2>2. Perda impermanente e a matemática do provedor de liquidez</h2>
<p>Prover liquidez em pool AMM parece render grátis: você deposita dois ativos e recolhe taxas. O custo oculto é a <strong>perda impermanente</strong> (impermanent loss, IL): quando os preços relativos divergem, o algoritmo rebalanceia sua posição vendendo o ativo que valorizou e comprando o que desvalorizou, de modo que você sai com menos valor que simplesmente segurar os tokens originais. IL é permanente se você sair no vale; impermanente enquanto você permanece no pool e o preço volta. Yield farming soma estratégias empilhadas — pool, empréstimo do recibo, staking do recibo — multiplicando retorno e risco de interação.</p>
<pre># Perda impermanente em pool 50/50 (formula padrao AMM)
import math
def impermanent_loss(ratio_preco):
    # ratio_preco = preco_final / preco_inicial do par
    return 2 * math.sqrt(ratio_preco) / (1 + ratio_preco) - 1

for mudanca in [1.25, 1.5, 2.0, 3.0, 5.0]:
    il = impermanent_loss(mudanca)
    print(f"Preco x{mudanca}: IL = {il:.2%} vs hold")
# x2 -&gt; IL ~= -5,7% | x5 -&gt; IL ~= -25,5%
# Taxas do pool precisam SUPERAR a IL para valer a pena.

# Regra de bolso:
# par estavel/stable (USDC/USDT): IL ~0, taxas baixas
# par volatil/volatil (ETH/ALT): IL alta, exige taxa alta
</pre>
<h2>3. Riscos DeFi: onde o dinheiro realmente some</h2>
<ul>
<li><strong>Bugs de contrato:</strong> uma linha errada em protocolo que guarda milhões vira drenagem em minutos. Sem seguro, sem estorno.</li>
<li><strong>Rug pulls:</strong> criadores lançam token, atraem liquidez e fogem com o pool. Regra: liquidez travada e equipe identificada não são detalhes, são o produto.</li>
<li><strong>Pontes (bridges):</strong> mover ativos entre redes concentra chaves e contratos; pontes estão entre os maiores roubos históricos do setor.</li>
<li><strong>Oracle manipulada:</strong> preço falso alimenta empréstimos e liquidações fraudulentas.</li>
<li><strong>Complexidade composta:</strong> cada integração nova (pool sobre empréstimo sobre staking) adiciona um ponto de falha silencioso.</li>
<li><strong>Perda impermanente e liquidação:</strong> risco econômico, não hack — você perde por matemática, não por invasor.</li>
</ul>
<pre># Checklist minimo antes de interagir com qualquer protocolo
[ ] codigo auditado por empresa conhecida? relatorio publico?
[ ] TVL (valor travado) relevante e historico de incidentes?
[ ] liquidez travada/bloqueada por periodo verificavel?
[ ] contrato e upgradeavel por multisig? quem sao os signatarios?
[ ] voce testou com valor trivial em carteira separada?
[ ] entende liquidacao, IL e saida em cenario de panico?

# Exploradores uteis (somente leitura):
#  DeFiLlama: TVL, taxas e receita por protocolo
#  Etherscan/Solscan: contrato, holders, honeyes pots</pre>
<h2>4. NFTs e tokenização: do hype ao uso real</h2>
<p>Um NFT é um token não-fungível: um registro único de propriedade ou vínculo — arte digital, ingresso, item de jogo, certificado. A bolha especulativa de 2021 estourou porque preço de revenda substituiu utilidade. O uso durável aparece onde unicidade importa: ingressos infalsificáveis, colecionáveis de jogos com posse real, credenciais e documentos verificáveis. A fronteira institucional é <strong>RWA</strong> (Real World Assets): títulos do Tesouro, crédito privado, imóveis e fundos tokenizados, com BlackRock, Franklin Templeton e gestoras brasileiras emitindo produtos lastreados. Tokenizar não elimina risco jurídico do ativo subjacente — apenas muda a forma de registro e liquidação.</p>
<pre>NFT util quando:
  - unicidade importa (ingresso, titulo, item de jogo)
  - transferencia programavel reduz fraude/custo
  - direitos sao claros (o que o token GARANTE de fato?)

RWA tipico:
  ativo real (titulo publico, imovel, credito)
    -&gt; custodiado por instituicao regulada
    -&gt; token na chain representa fracao/direito
    -&gt; liquidez 24/7 e liquidacao atomica (DvP)
  Risco continua: emissor, custodia do lastro, regulacao</pre>
<h2>5. Regulação: o faroeste virou sistema financeiro</h2>
<p>Tendência global convergente: cripto <strong>regulada</strong>, não banida nem livre. No Brasil, a Lei 14.478/2022 criou o marco legal dos prestadores de serviços de ativos virtuais, com o Banco Central regulamentando e exigindo KYC dos provedores; a IN 1888 instituiu declarações de operações. Nos Estados Unidos, SEC e CFTC disputaram jurisdição até a aprovação de ETFs à vista e um marco legislativo em construção sistematizar competência. A União Europeia aprovou o MiCA, regulamento completo para emissores e prestadores. Para o investidor, regulação significa menos anonimato para lavar dinheiro — e menos espaço para golpe operar em praça pública.</p>
<pre>Mapa regulatorio resumido:
BRASIL: Lei 14.478/2022 + normas BC -&gt; KYC, segregacao,
  declaracao (IN 1888); ganho de capital 15% a 22,5%
EUA:    SEC (valores mobiliarios) x CFTC (commodities);
  ETFs a vista de BTC (2024) e ETH; marco em debate
UE:     MiCA -&gt; licenca unica, regras de emissao/reserva
  para stablecoins, protecao ao consumidor
GLOBAL: GAFI/Travel Rule -&gt; origem/destino em transferencias
        entre prestadores (acima de limiares)</pre>
<h2>6. Futuro: pagamentos, Layer 2, identidade e IA</h2>
<p>Quatro convergências são mais que narrativa. <strong>Pagamentos:</strong> stablecoins liquidam remessas internacionais em minutos por frações de centavo, disputando com SWIFT em custo e horário. <strong>Layer 2:</strong> Lightning no Bitcoin e rollups como Arbitrum no Ethereum executam transações fora da camada base e ancoram segurança nela — velocidade de uso com liquidação da rede principal. <strong>Identidade:</strong> credenciais verificáveis on-chain permitem provar diploma ou habilitação sem telefonar para a universidade. <strong>IA + blockchain:</strong> registro de procedência de conteúdo e pagamentos máquina-máquina entre agentes autônomos exigem trilhas auditáveis que nenhum banco de dados privado oferece com a mesma credibilidade neutra.</p>
<div class="tip">💡 DYOR (Do Your Own Research) é lei operacional: antes de qualquer protocolo, responda em voz alta — quem guarda as chaves, quem pode mudar o contrato, onde está o dinheiro em caso de bug e como você sai em pânico em dez minutos. Se não souber responder, o tamanho correto da posição é zero.</div>
<div class="tip">⚠ ALERTA — DeFi não tem botão de reembolso: assinar uma transação maliciosa com sua carteira entrega os fundos ao contrato, sem FGC e sem prazo de arrependimento. Use carteira separada para DeFi, comece com valores triviais, revise permissões (allowances) e revogue aprovações antigas. Sua seed phrase jamais é solicitada por protocolo legítimo — quem pede, rouba.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule a perda impermanente de um pool ETH/USDC se o ETH dobra e se cai pela metade, e estime quanta taxa o pool precisaria gerar para compensar cada cenário.</li>
<li>Aplique o checklist de seis itens a um protocolo DeFi real (somente leitura no DeFiLlama e no explorador) e escreva um veredito de investir ou ficar de fora, com justificativas.</li>
<li>Compare, em tabela, Lei 14.478/2022 (Brasil), MiCA (UE) e o arranjo SEC/CFTC (EUA): quem regula, o que exige de KYC e como tratam stablecoins.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>DeFi replica serviços financeiros com contratos inteligentes abertos: DEX, lending supercolateralizado e stablecoins.</li>
<li>Provedores de liquidez pagam perda impermanente; taxas precisam superar a divergência de preços para compensar.</li>
<li>Bugs, rug pulls, pontes vulneráveis e oráculos manipulados são os vetores reais de perda — sem seguro nem estorno.</li>
<li>NFTs úteis são ingressos, itens e credenciais; tokenização RWA leva títulos e crédito para a cadeia com lastro regulado.</li>
<li>Regulação converge globalmente: Brasil (Lei 14.478/2022), UE (MiCA) e EUA (SEC/CFTC) exigem KYC e licenciamento.</li>
<li>Pagamentos com stablecoins, Layer 2, identidade verificável e IA com procedência são as convergências concretas.</li>
</ul>`,
'sat-1': `<p><strong>Nesta aula, você vai aprender...</strong> por que uma órbita é uma queda contínua, como Newton explicou com um canhão imaginário, as órbitas LEO, MEO e GEO com suas altitudes, velocidades e usos, as fórmulas v = raiz(GM/r) e T = 2π√(r³/GM), órbitas especiais como SSO, Molniya e HEO, delta-v como custo de manobra e por que a ISS precisa de reimpulsos.</p>
<h2>1. Órbita é cair sem parar — e errar a Terra</h2>
<p>Satélites não flutuam sem gravidade. A 400 km de altura, a gravidade terrestre ainda vale cerca de 89% do valor da superfície. O que mantém um satélite no céu é <strong>velocidade horizontal</strong>: ele cai em direção ao planeta ao mesmo tempo em que avança para frente, e a curvatura da trajetória acompanha a curvatura da Terra. Newton ilustrou com um canhão no topo de uma montanha: balas fracas caem perto, balas fortes fazem a primeira volta e caem atrás do canhão — viraram órbita. A ISS, a 7,66 km/s, envolve o planeta em cerca de 90 minutos; os astronautas estão em queda livre permanente, e é exatamente isso que chamamos de microgravidade.</p>
<h2>2. LEO, MEO e GEO: altitude decide tudo</h2>
<pre>LEO (Low Earth Orbit): 160 a 2.000 km
  ISS 408 km a 7,7 km/s | Starlink ~550 km
  + latencia baixa (ms), imagem nitida, sinal forte
  - passa rapido: exige constelacao (milhares de satelites)

MEO (Medium Earth Orbit): 2.000 a 35.786 km
  GPS ~20.180 km, Galileo, GLONASS, BeiDou
  + cobertura global com ~24-31 satelites por sistema
  - latencia media; precisa de receptores dedicados

GEO (Geostationaria): 35.786 km, periodo = 1 dia sideral
  velocidade ~3,1 km/s = rotacao da Terra: parece parada
  + ideal para TV, meteorologia (Meteosat), telecom
  - nao ve os polos; latencia ~600 ms ida e volta</pre>
<p>A analogia do pintor e do fotógrafo ajuda: GEO é o pintor fixo de um hemisfério — vê sempre o mesmo quadro, com nuvens e tempestades em tempo contínuo. LEO é o fotógrafo de baixa altitude que passa correndo: detalhe altíssimo, mas precisa de uma frota inteira para revisitar o mesmo ponto todo dia. MEO é o compromisso orbital da navegação. Escolher órbita é escolher <strong>tempo de revisita, resolução e latência</strong> — não existe órbita melhor no abstrato, existe órbita adequada à missão.</p>
<h2>3. A matemática orbital mínima, sem sofrimento</h2>
<pre>Velocidade circular:  v = sqrt(GM/r)
  G = 6,674e-11 N m2/kg2 | M(Terra) = 5,972e24 kg
  r = raio orbital a partir do CENTRO da Terra
  LEO 400 km: v ~= 7,7 km/s  | GEO: v ~= 3,1 km/s
  (orbita mais BAIXA = mais RAPIDA)

Periodo (lei de Kepler):  T = 2*pi*sqrt(r^3/(GM))
  LEO ~90 min | MEO GPS ~11,8 h | GEO 23h56min (dia sideral)

# Python: periodo para uma altitude qualquer
import math
GM = 3.986e14        # m3/s2, constante gravitacional terrestre
R_TERRA = 6371000    # m
def periodo_min(alt_km):
    r = R_TERRA + alt_km*1000
    return 2*math.pi*math.sqrt(r**3/GM)/60
for alt in [408, 550, 20180, 35786]:
    print(alt, round(periodo_min(alt),1), "min")</pre>
<p>Repare no dia sideral geossíncrono: GEO não orbita em 24 horas de relógio civil, mas em 23h56min — o tempo de a Terra girar 360 graus em relação às estrelas. Embutir esse detalhe numa prova (ou num software de rastreamento) separa quem decorou de quem entendeu. Também note a terceira lei de Kepler disfarçada: <strong>T² proporcional a r³</strong>. Dobrar o raio multiplica o período por aproximadamente 2,8. Toda altitude tem preço em velocidade, e toda velocidade tem preço em propulsão.</p>
<h2>4. Órbitas especiais e o custo delta-v</h2>
<pre>SSO (Sun-Synchronous): orbita polar inclinada ~98 graus;
  passa sempre no mesmo horario local -&gt; imagens
  comparaveis entre datas (clima, agricultura)

MOLNIYA: orbita muito eliptica (apogeu ~40.000 km)
  "pendura" sobre altas latitudes; usada para
  comunicacao em regioes polares e auroras

HEO (Highly Elliptical): excentricidade alta;
  lenta no apogeu, rapida no perigeu

Delta-v: mudanca de velocidade para manobrar
  LEO -&gt; GEO: ~4 km/s de delta-v (mais que dobrar energia)
  foguete multiestagio = stages descartaveis para nao
  carregar tanque vazio o caminho todo</pre>
<p><strong>Delta-v</strong> é a moeda universal da astronáutica: somar velocidades custa propulsor, e propulsor custa massa, e massa custa mais propulsor — a tirania da equação de foguete de Tsiolkovsky. Mudar de órbita, corrigir inclinação ou fugir da gravidade consome delta-v, e o orçamento total de uma missão é uma planilha de delta-v disputado item a item. Por isso lançamentos a partir do equador ganham de graça cerca de 465 m/s da rotação terrestre — vantagem física real que explica a posição estratégica de Alcântara, no Maranhão. E por isso órbitas baixas são baratas de alcançar, mas exigem constelações; GEO é cara de alcançar, mas cobre um terço do planeta com um único satélite.</p>
<div class="tip">💡 Curiosidade com consequência prática: em LEO há arrasto atmosférico residual — a ISS perde altitude continuamente e recebe reimpulsos periódicos de naves acopladas. Satélites abandonados em órbita baixa reentram e desintegram em anos; os de GEO, não: viram vizinhos permanentes no cinturão geoestacionário, exigindo posições coordenadas internacionalmente.</div>
<div class="tip">⚠ Cuidado conceitual: altitude não é raio orbital. Nas fórmulas, r mede do centro da Terra — somar 6.371 km à altitude antes de calcular. Usar só a altitude subestima velocidade e período, erro clássico em exercícios e em código de aluno. E fora da Terra, GM muda: Lua e Marte têm constantes próprias.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule com o script da aula o período orbital de um satélite a 800 km e a velocidade circular correspondente; compare com a ISS e explique a diferença pelo raio orbital.</li>
<li>Por que GEO não serve para comunicação nos polos, e que tipo de órbita (Molniya ou polar) resolve esse problema? Justifique com cobertura e tempo de permanência.</li>
<li>Estime o delta-v de LEO para GEO sabendo que a velocidade cai de 7,7 para 3,1 km/s e que a manobra de Hohmann usa dois impulsos; por que o total supera a simples diferença?</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Orbitar é cair continuamente com velocidade horizontal suficiente para acompanhar a curvatura terrestre.</li>
<li>LEO (160–2.000 km) dá latência baixa e exige constelações; MEO sustenta GNSS; GEO parece fixa sobre um ponto.</li>
<li>Velocidade orbital v = √(GM/r) e período T = 2π√(r³/GM): mais baixo, mais rápido; GEO fecha em um dia sideral.</li>
<li>SSO padroniza horário de passagem para imagens comparáveis; Molniya e HEO servem a altas latitudes.</li>
<li>Delta-v é o custo universal de manobra; lançamento perto do equador economiza cerca de 465 m/s de rotação.</li>
<li>Arrasto em LEO derruba órbitas em anos; GEO exige coordenação de slots por ser permanente.</li>
</ul>`,
'sat-2': `<p><strong>Nesta aula, você vai aprender...</strong> os quatro grandes papéis dos satélites — comunicação, observação da Terra, navegação GNSS e ciência — com exemplos reais como Starlink, Landsat, Sentinel, CBERS e Hubble, diferenças entre óptica, radar SAR, infravermelho e hiperspectral, constelações de navegação de cada potência e o papel do Brasil com INPE, CBERS, Amazônia-1 e a base de Alcântara.</p>
<h2>1. Comunicação: do broadcast à internet em avião e navio</h2>
<p>Comunicação por satélite nasceu como retransmissão: GEO recebe um sinal de um ponto e o espalha para um continente — televisão, rádio e telefonia de longa distância. A revolução atual é a constelação LEO de banda larga: milhares de satélites a cerca de 550 km entregam conectividade com latência de 20 a 40 ms, contra cerca de 600 ms de uma GEO (a luz ainda precisa subir 36 mil km e voltar, duas vezes). Backhaul conecta ilhas, plataformas offshore, navios e aeronaves; IoT via satélite rastreia contêineres, gado e oleodutos onde não há torre celular.</p>
<pre>GEO broadcast: DirecTV, Sky, TV por satelite
  1 satelite cobre ~1/3 da Terra; latencia ~600 ms

LEO banda larga: Starlink (~6.000+ satelites),
  OneWeb, Kuiper (Amazon)
  latencia 20-40 ms; terminais com antena phased-array
  handover entre satelites a cada poucos minutos

IoT satelital: telemetria esparsa em LEO
  rastreio de conteiner, gado, sensor agricola
  (mensagens pequenas, bateria de anos)</pre>
<p>A analogia do farol e da rede de repetidores de rua resume o trade-off: GEO é um farol único e poderoso que ilumina longe, mas demora a responder; LEO é milhares de lampiões próximos — resposta rápida, mas infraestrutura imensa. Para vídeo ao vivo e difusão ampla, o farol vence em custo por espectador. Para conversa interativa, telemedicina e internet em aeronave, só a rede densa resolve.</p>
<h2>2. Observação da Terra: quatro maneiras de enxergar</h2>
<pre>OPTICA (luz visivel / multiespectral):
  Landsat (desde 1972), Sentinel-2 (ESA), CBERS (BR-CN)
  -&gt; agricultura (NDVI), desmatamento, urbanizacao
  limitacao: nuvem e noite apagam a cena

RADAR SAR (micro-ondas, ativo):
  Sentinel-1, COSMO-SkyMed, ICEYE (microsatelites)
  atravesa nuvem e noite; mede deformacao de solo
  -&gt; deslizamento iminente, inundacao, navios "escuros"

Termica / infravermelho: queimadas, vulcoes, ilha de calor
Hiperspectral: assinatura quimica por pixel
  -&gt; mineralogia, saude da lavoura, qualidade da agua</pre>
<p>Sentinela climática civil mais importante do planeta, o programa Copernicus europeu mantém famílias Sentinel dedicadas: óptica multiespectral gratuita, radar de abertura sintética que enxerga através de tempestade e dados abertos que alimentam do mapa de desmatamento amazônico à resposta a enchentes. O Landsat, ativo desde 1972, é o arquivo histórico mais longo da Terra em observação contínua — meio século comparável pixel a pixel. Aprenda a ler um NDVI: vegetação vigorosa reflete perto do infravermelho próximo e absorve vermelho; solo exposto e água fazem o oposto. Com aritmética de bandas, imagens gratuitas viram mapa de lavoura.</p>
<pre># NDVI com rasterio: o seu primeiro mapa de vegetacao
# pip install rasterio numpy
import rasterio, numpy as np
with rasterio.open("sentinel2_cena.tif") as src:
    vermelho = src.read(4).astype("float32")   # banda B04
    infra    = src.read(8).astype("float32")   # banda B08 NIR
ndvi = (infra - vermelho) / (infra + vermelho + 1e-6)
# NDVI &gt; 0,7 vegetacao densa | 0,3-0,7 esparsa | &lt; 0,2 solo/agua
print("NDVI medio da cena:", float(ndvi.mean()))
print("Fracao vegetacao densa:", float((ndvi &gt; 0,7).mean()))</pre>
<h2>3. Navegação GNSS: cada potência, sua constelação</h2>
<p>GPS (Estados Unidos, operacional desde os anos 1980), GLONASS (Rússia), Galileo (União Europeia), BeiDou (China), NavIC (Índia) e QZSS (Japão) formam a família GNSS. Seu telefone escuta todos simultaneamente (A-GPS), o que acelera a primeira posição e melhora o resultado em cânions urbanos. A multiplicidade é política e técnica: depender de um único sistema estrangeiro para sincronizar redes elétricas, bancos e aviação virou risco de soberania. O Galileo europeu tornou-se referência civil de precisão e busca e salvamento bidirecional.</p>
<pre>Sistema    Operador        Satelites tipicos   Uso destaque
GPS        EUA              ~31                 global, militar+civil
GLONASS    Russia           ~24                 global
Galileo    Uniao Europeia   ~28 (+reserva)      civil, 1 m, SAR retorno
BeiDou BDS China            ~44 (MEO+GEO+IGSO)  Asia-Pacifico forte
NavIC      India            7 (GEO/HEO)         regional indiana
QZSS       Japao            4+                  reforco Asia-Oceania</pre>
<h2>4. Ciência, exploração e o Brasil no espaço</h2>
<p>Telescópios orbitais escapam da atmosfera que distorce e absorve luz: Hubble no ótico/UV, James Webb no infravermelho a 1,5 milhão de km no ponto L2, Gaia mapeando a Via Láctea, Euclid sondando a energia escura. Missões de clima e previsão do tempo sustentam cada previsão meteorológica. Plataformas em microgravidade produzem fármacos e fibras impossíveis na Terra. Sondas como Europa Clipper e o futuro Dragonfly em Titã inauguram a exploração de oceanos sob gelo.</p>
<p>O Brasil construiu capacidade real nesse mapa. A parceria com a China produz a série <strong>CBERS</strong> de observação desde 1993 — hoje referência gratuita para o mundo tropical. O satélite <strong>Amazônia-1</strong>, do INPE, inaugurou a plataforma nacional de imageamento. A <strong>base de Alcântara (MA)</strong>, a apenas 2 graus do equador, aproveita os 465 m/s da rotação terrestre e mira lançamentos comerciais — vantagem geométrica que poucos países possuem. Some telescópios, estações de rastreio e empresas de sensoriamento remoto, e o retrato é de ecossistema vivo, ainda que subdimensionado frente ao potencial.</p>
<div class="tip">💡 Aplicação no seu dia: todo mapa digital combina camada de satélite (óptica e radar), posição GNSS e inteligência artificial para rotular ruas e desmatamento. Baixe uma cena gratuita do Sentinel-2 no Copernicus Data Space e calcule o NDVI: é o exercício de entrada para agricultura de precisão, meio ambiente e defesa.</div>
<div class="tip">⚠ Cuidado de interpretação: imagem óptica com nuvem não é imagem ruim — é observação impossibilitada. Para monitoramento contínuo em região chuvosa, SAR é o sensor correto; para saúde de lavoura, NDVI exige cena sem nuvem e correção atmosférica. Trocar o sensor muda a conclusão, mesmo com o mesmo software.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Baixe uma cena Sentinel-2 gratuita, calcule o NDVI com o script da aula e classifique a fração de vegetação densa, esparsa e não-vegetada da cena.</li>
<li>Para três missões — TV continental, internet em navio no Atlântico Sul e alerta de enchente em região nublada — escolha GEO, LEO ou SAR e justifique com latência, cobertura e sensor.</li>
<li>Liste os sistemas GNSS e indique qual combinação seu telefone usa; explique por que a União Europeia manteve um sistema próprio mesmo com o GPS americano disponível.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>GEO difunde com um satélite e latência alta; constelações LEO entregam banda larga interativa com dezenas de milissegundos.</li>
<li>Óptica gratuita (Landsat, Sentinel-2, CBERS) monitora agricultura e desmatamento, mas nuvem bloqueia a cena.</li>
<li>Radar SAR atravessa nuvem e noite, mede deformação de solo e detecta navios — sensor de monitoramento contínuo.</li>
<li>NDVI combina infravermelho próximo e vermelho para mapear vigor vegetal com aritmética de bandas.</li>
<li>GPS, GLONASS, Galileo, BeiDou, NavIC e QZSS coexistem; telefones os ouvem juntos para posição mais rápida.</li>
<li>Brasil atua com CBERS, Amazônia-1, INPE e Alcântara — base equatorial com vantagem física de lançamento.</li>
</ul>`,
'sat-3': `<p><strong>Nesta aula, você vai aprender...</strong> a trilateração por tempo de voo da luz, por que o GPS exige quatro satélites em vez de três, o erro do relógio do celular convertido em erro de posição, correções de ionosfera, troposfera, multipath e efemérides, níveis de precisão de A-GPS a RTK centimétrico, aplicações de sincronização a placas tectônicas e como inspecionar os satélites visíveis com seu próprio telefone.</p>
<h2>1. Trilateração: três distâncias, um ponto</h2>
<p>Cada satélite GPS transmite continuamente sua posição e o horário exato da transmissão, sincronizado por relógios atômicos. Seu receptor registra o instante de chegada; a diferença multiplicada pela velocidade da luz é a distância até o satélite. Com distâncias a três satélites conhecidos, sua posição está na interseção de três esferas — matematicamente, dois pontos possíveis, um dos quais descartado por estar no espaço ou no hemisfério errado. É uma régua de luz medindo o planeta inteiro, com cada satélite anunciando onde está.</p>
<pre>distancia = c * (t_recebido - t_transmitido)
  c = 299.792.458 m/s (velocidade da luz no vacuo)
  erro de 1 microssegundo = ~300 metros de erro!

# Pseudorange medido por satelite i:
#   rho_i = distancia_real_i + c * (erro_relogio_receptor)
#                   + atraso_atmosfera + ruido
# Desconhecidas: x, y, z do receptor + erro do relogio (dt)
# Quatro incognitas -&gt; minimo de QUATRO satelites.

# Intuicao geometrica:
# 1 satelite: voce esta numa esfera
# 2 satelites: circulo de intersecao
# 3 satelites: 2 pontos possiveis
# 4 satelites: ponto + correcao do relogio resolvidos</pre>
<h2>2. Por que quatro, e não três? O relógio é a quarta incógnita</h2>
<p>Um relógio de quartzo de telefone deriva milissegundos por dia — o suficiente para erros de centenas de quilômetros se fosse tratado como verdade. O receptor resolve isso incluindo o <strong>viés do relógio</strong> (clock bias) como quarta incógnita: entre os satélites visíveis, o algoritmo estima posição e simultaneamente quanto o relógio local está adiantado ou atrasado. É como ajustar o relógio pela chegada do sinal correto dos quatro relógios atômicos em órbita. Sistemas multi-GNSS modernos veem dezenas de satélites e resolvem por mínimos quadrados, com geometria diluída (DOP) baixa quando os sinais vêm de direções bem distribuídas.</p>
<pre># Mini trilateracao em Python (sem relogio: 3 satelites ideais)
import numpy as np
# Satelites em km (coordenadas ficticias simplificadas)
sats = np.array([[20000.,0.,0.],
                 [0.,20000.,0.],
                 [0.,0.,20000.]])
dists = np.array([21000.,20500.,21500.])  # km, medidas
# Resolve |X - Si|^2 = di^2 por linearizacao (subtrai eq. 1):
A = 2*(sats[1:] - sats[0])
b = (dists[0]**2 - dists[1:]**2
     + (sats[1:]**2).sum(axis=1) - (sats[0]**2).sum())
x = np.linalg.solve(A, b)
print("Posicao estimada (km):", x)
# Com 4+ satelites reais: minimos quadrados com clock bias
# incluindo pseudoranges corrigidos de ionosfera/troposfera.</pre>
<h2>3. Erros: atmosfera, ricochete e órbita conhecida</h2>
<ul>
<li><strong>Ionosfera:</strong> plasma entre 60 e 1.000 km atrasa o sinal dependendo da frequência — receptores de dupla frequência (L1/L5) medem e corrigem; modelos Klobuchar ajudam os de frequência única.</li>
<li><strong>Troposfera:</strong> vapor d'água e pressão atrasam o sinal poucos metros; modelos meteorológicos padrões corrigem a maior parte.</li>
<li><strong>Multipath (multipercurso):</strong> sinal quica em prédios, água e solo, chegando atrasado; em cânion urbano é o erro dominante e nenhuma fórmula o elimina por completo.</li>
<li><strong>Efemérides e relógio do satélite:</strong> cada satélite transmite sua órbita precisa e correções de relógio; estações terrestres monitoram e atualizam continuamente.</li>
<li><strong>Geometria (DOP):</strong> satélites agrupados de um lado tornam a solução instável; distribuição ampla sobre o céu derruba o erro.</li>
</ul>
<h2>4. Escada de precisão: do telefone ao trator centimétrico</h2>
<pre>Smartphone (codigo C/A, 1 frequencia): 3-10 m
A-GPS + Wi-Fi + torres celulares: melhora inicial/indoor
SBAS (WAAS/EGNOS): ~1-2 m (aviacao, levantamento simples)
DGPS (correcao local por codigo): ~0,5-1 m

RTK (Real-Time Kinematic, portadora + base local): 1-3 cm
  -&gt; trator autonomo aplica insumo no lugar exato
  -&gt; drone mapeando com precisao de levantamento
PPK: pos-processamento da portadora (aeroespacial)
PPP: correcoes globais via satelite, sem base local,
  convergencia de minutos, precisao ~2-10 cm</pre>
<p>O salto do RTK impressiona porque usa a <strong>fase da portadora</strong>: em vez de medir apenas quando o código chegou, conta ciclos da onda (20 cm no GPS L1), resolvendo a ambiguidade inteira entre base e rover. Resultado típico: repetibilidade de 2 a 3 cm em plantio e pulverização — o trator volta ao mesmo sulco na colheita sem marcadores no solo. O Brasil, potência agrícola, é também potência em agricultura de precisão guiada por GNSS centimétrico.</p>
<h2>5. Aplicações invisíveis e científicas</h2>
<ol>
<li><strong>Navegação:</strong> mapas, Waze e logística de frotas — o caso óbvio.</li>
<li><strong>Sincronização:</strong> torres de celular, redes elétricas e data centers acertam seus relógios por GPS; uma falha de GNSS é falha de temporização nacional.</li>
<li><strong>Finanças:</strong> carimbos de tempo de transações e liquidação dependem de tempo atômico rastreável.</li>
<li><strong>Agronegócio:</strong> plantio, pulverização variável e colheita automática com repetibilidade centimétrica.</li>
<li><strong>Aviação e resgate:</strong> pouso por instrumentos e sistema COSPAS-SARSAT, que recebe alertas e pode devolver confirmação de resgate.</li>
<li><strong>Geociências:</strong> estações contínuas medem deriva de placas tectônicas em milímetros por ano — GPS como instrumento científico geodésico.</li>
</ol>
<div class="tip">💡 Teste você mesmo agora: instale um app como GPSTest (Android) ou equivalente e conte os satélites com sinal em área aberta — tipicamente 20 a 30, somando GPS, GLONASS, Galileo e BeiDou. São mais de cem satélites ativos sustentando a posição que seu telefone mostra, cada um com relógio atômico e órbita publicada.</div>
<div class="tip">⚠ Armadilha de precisão: "tempo de primeira fixação" longo após ligar o receptor é normal (precisa baixar efemérides completas). E precisão de 3 metros em céu aberto não se transfere para dentro de túnel ou galpão: sem visada de céu, receptor algum resolve física que não existe. Multipath urbano pode empurrar a solução pela rua errada.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule o erro de posição de um receptor cujo relógio está adiantado em 2 microssegundos, e explique por que esse erro aparece como deslocamento radial comum às quatro pseudoranges.</li>
<li>Rode o script de trilateração, perturbe uma distância em 10 km e observe o deslocamento da solução; repita com quatro satélites e mínimos quadrados.</li>
<li>Em campo aberto e em rua entre prédios altos, registre número de satélites e precisão estimada no aplicativo; relacione a diferença a DOP e multipath.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Posição nasce de distância por tempo de voo da luz até pelo menos quatro satélites conhecidos.</li>
<li>A quarta incógnita é o viés do relógio do receptor: 1 microssegundo de erro vale cerca de 300 metros.</li>
<li>Ionosfera, troposfera, multipath, efemérides e geometria (DOP) dominam o orçamento de erro.</li>
<li>Telefone entrega metros; RTK com portadora e base local entrega centímetros para agro e drones.</li>
<li>GNSS sincroniza telecom, energia e finanças e mede placas tectônicas em milímetros por ano.</li>
<li>Receptores multi-GNSS ouvem GPS, GLONASS, Galileo e BeiDou juntos: mais satélites, fixação melhor.</li>
</ul>`,
'sat-4': `<p><strong>Nesta aula, você vai aprender...</strong> como o CubeSat de 10 centímetros democratizou o acesso ao espaço, padrões 1U, custos e implantação, o ecossistema New Space com SpaceX, Rocket Lab, Blue Origin e o serviço de carona Transporter, aplicações comerciais que pagam as contas em imagens, IoT espacial e navegação precisa, e o mapa de carreiras espaciais com o caminho prático brasileiro por dados de satélite, QGIS e Python.</p>
<h2>1. CubeSat: o satélite do tamanho de uma caixa de leite</h2>
<p>Um CubeSat é um satélite cúbico padronizado em unidades U de 10 × 10 × 10 cm e 1 a 2 kg por unidade. Nascido em universidades nos anos 2000, o padrão fixou dimensões, interfaces de separação (P-POD) e eletrônica embarcada disponível em prateleira. O resultado foi brutal: de missões de centenas de milhões de dólares para instrumentos comerciais de dezenas a centenas de milhares, e projetos estudantis de poucos milhares. Universidades lançam seu próprio satélite; startups constroem constelações de centenas; países pequenos operam missão própria.</p>
<pre>Padrao CubeSat:
  1U = 10 x 10 x 10 cm, 1-2 kg (limite ~1,33 kg/U, nanosat)
  3U = 10 x 10 x 30 cm (formato comum academico)
  6U/12U: microsatelites com mais potencia e massa

Custos orientativos:
  estudantil (componentes COTS): US$ 3 mil - 50 mil
  comercial dedicado: US$ 1-5 milhoes
  satelite tradicional grande: US$ 100-500 milhoes
  lancamento carona (Transporter): preco fixo por kg/U

Padrões honestos:
  - vida util tipica em LEO baixa: 1-5 anos (arrasto)
  - sem propulsao na maioria: apenas orientacao (ADCS)
  - conformidade com detritos: plano de reentrada exigido</pre>
<h2>2. New Space: reusabilidade e carona como regra</h2>
<p>O ecossistema New Space inverteu a lógica do programa espacial clássico. A SpaceX tornou o primeiro estágio do Falcon 9 reutilizável — pouso propulsivo e revoo semanas depois — colapsando o custo por quilograma a órbita. O Starship mira escala seguinte, com preço por lançamento uma ordem de magnitude menor. A Rocket Lab vende lançamentos dedicados pequenos pelo Electron; a Blue Origin opera turismo suborbital e o foguete orbital New Glenn. O serviço Transporter, da SpaceX, virou prateleira de caronas: data de ida marcada, preço por massa tabelado, dezenas de CubeSats dividindo um lançamento.</p>
<pre># Economia do lancamento (ordens de grandeza publicas)
# Falcon 9 (reutilizavel): ~US$ 67 mi por lancamento
#   capacidade LEO ~22,8 t -&gt; ~US$ 3 mil/kg
# Electron dedicada (pequena): ~US$ 7,5 mi / 300 kg
#   ~US$ 25 mil/kg, mas data e orbita dedicadas
# Transporter (carona): preco fixo por slot 1U/3U/6U

# Implicacao para CubeSat universitario brasileiro:
# 1) monte em padrao aceito (3U e o mais flexivel)
# 2) reserve carona com 12-24 meses de antecedencia
# 3) licenca AEB/ANATEL e plano de descarte orbital
# 4) estacao terrena propria ou servico compartilhado</pre>
<h2>3. Aplicações comerciais que pagam as contas</h2>
<pre>PLANET: imagem diaria da Terra com 400+ satelites
  (-&gt; agro, floresta, infra: revisar todo dia muda decisoes)
MAXAR: imagem de altissima resolucao (militar/comercial)
ICEYE: constelacao SAR comercial (navio, enchente,
  deformacao perigosa detectavel de orbita)

IoT espacial: telemetria esparsa para conteiner,
  gado e oleoduto sem cobertura celular
Navegacao precisa: correcoes RTK entregues por satelite
Comunicacao: Starlink, Viasat, Inmarsat em aviao,
  cruzeiro, plataforma, defesa e remoto</pre>
<p>O ponto econômico central: quem paga a conta do espaço não é turismo, é <strong>informação operacional</strong>. Uma seguradora precifica risco de lavoura com série temporal de satélite; uma mineradora monitora barragem por radar orbital semanal; uma frota rastreia contêiner a cada passagem em LEO. O satélite virou sensor de infraestrutura crítica — e o gargalo mudou de hardware para <strong>processamento</strong>: milhões de imagens pedem pipelines de dados, não mais foguetes.</p>
<h2>4. Carreiras: muito além de astronauta</h2>
<pre>Engenharia: aeroespacial (ITA, UNESP-Guaratingueta,
  Maua), eletronica, software embarcado, estruturas
Dados: sensoriamento remoto, SIG, machine learning
  em optica e SAR -&gt; AGRO e o maior empregador BR
Direito/negocios: direito espacial, licenciamento,
  seguros, financiamentos, ITU (frequencias e slots)
Ciencia: astronomia, fisica, ciencias planetarias
Operacoes: estacao terrena, dinamica orbital, TT&amp;C
Turismo: suborbital (presente) e orbital (proxima decada)</pre>
<p>O mercado espacial global movimenta meio trilhão de dólares por ano e cresce próximo de 8 a 10% ao ano, demandando gente em todas essas frentes. A porta de entrada mais rápida hoje não é o curso de engenharia aeroespacial — é <strong>dados</strong>. Imagens Sentinel e Landsat são gratuitas; empresas pagam por quem sabe transformá-las em NDVI de lavoura, mapa de queimada e alerta de inundação. Python com rasterio e geopandas, mais QGIS, colocam você no mercado em meses.</p>
<h2>5. Como começar no Brasil, com projeto real</h2>
<ol>
<li>Base: matemática, física e programação — a tríade que sustenta qualquer cadeira do setor.</li>
<li>Projetos: equipe universitária de CubeSat, competições tipo CanSat, ou repositório público de análise com dados Sentinel/Landsat.</li>
<li>Ferramentas: QGIS para inspeção visual e fluxo manual; Python (rasterio, geopandas, scikit-image) para pipeline reproduzível.</li>
<li>Rede: eventos do setor, comunidades de sensoriamento remoto e editais de PBIA/FAPESP/CNPq para pesquisa aplicada.</li>
</ol>
<pre># Pipeline minimo de portfólio: serie NDVI de talhao agricola
# pip install rasterio geopandas shapely
import rasterio, numpy as np, glob
datas = sorted(glob.glob("sentinel2/talhao_*.tif"))
for caminho in datas:
    with rasterio.open(caminho) as src:
        red = src.read(4).astype("float32")
        nir = src.read(8).astype("float32")
    ndvi = (nir - red) / (nir + red + 1e-6)
    print(caminho[-14:], "NDVI medio:", round(float(ndvi.mean()),3))
# Saida: serie temporal por data -&gt; relatorio de vigor da lavoura
# Publique com README, mapa e limitacoes: portfolio avaliavel.</pre>
<div class="tip">💡 O atalho profissional mais direto: domine dados de satélite. Imagens gratuitas, ferramentas abertas e demanda pagante em agro, clima, mineração e defesa. Um portfólio com três análises reproduzíveis (NDVI, queimada, inundação) vale mais que qualquer certificado isolado.</div>
<div class="tip">⚠ Sustentabilidade orbital é requisito, não enfeite: constelações devem prever descarte, passivação e reentrada. Sem plano de fim de missão aprovado, agência reguladora nega licença — e detrito orbital é risco físico real para todo o ecossistema. CubeSat barato não é licença para abandonar lixo em órbita.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Projete um CubeSat 3U educacional: orçamento de massa, potência e orçamento financeiro separados por subsistema (estrutura, ADCS, comunicação, payload), indicando o que é COTS e o que exigiria desenvolvimento.</li>
<li>Execute o pipeline NDVI temporal sobre três cenas do mesmo talhão e escreva um parágrafo de interpretação agronômica com limitações (nuvem, resolução, época).</li>
<li>Compare duas rotas de lançamento para o mesmo CubeSat — carona Transporter versus dedicada — em custo por kg, flexibilidade orbital e prazo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>CubeSats padronizam o satélite em caixas de 10 cm e cortam custo de milhões para milhares de dólares.</li>
<li>Reutilização (Falcon 9) e carona tabelada (Transporter) transformaram lançamento em serviço com preço público.</li>
<li>Imagens diárias, SAR comercial e IoT espacial sustentam o negócio porque vendem informação operacional.</li>
<li>O gargalo migrou do foguete para o processamento: pipelines de dados espaciais são a habilidade escassa.</li>
<li>Carreiras incluem engenharia, dados, direito espacial, operações de estação terrena e negócios.</li>
<li>No Brasil, a entrada prática é Python + SIG sobre dados gratuitos Sentinel/Landsat, com portfólio publicado.</li>
</ul>`,
'rb-1': `<p><strong>Nesta aula, você vai aprender...</strong> a anatomia completa de um robô como sistema de percepção, decisão e ação, o catálogo essencial de sensores e atuadores com custos reais, como ponte H, PWM, servo e motor de passo funcionam, a diferença entre Arduino, ESP32, Raspberry Pi, PLC e Jetson, e como montar o primeiro robô seguidor de linha por cerca de R$ 120.</p>
<h2>1. Robô é um laço: perceber, decidir, agir</h2>
<p>Todo robô, do aspirador ao braço industrial de seis eixos, é o mesmo laço de controle em três estágios. Sensores transformam o mundo físico em sinais elétricos (distância, luz, temperatura, força); o controlador interpreta esses sinais e aplica uma lógica ou um modelo de inteligência artificial; atuadores convertem comandos em movimento, calor, luz ou som. Sem realimentação, não há robô — há apenas uma máquina cega repetindo um roteiro. A boa robótica nasce de entender o laço inteiro, e não de decorar pinos de uma placa.</p>
<p>A analogia corporal é útil: sensor é sentido (pele, olho, ouvido interno do labirinto), controlador é o cérebro e a medula, atuador é o músculo. Um robô com cálculo sofisticado e sensor ruim enxerga mal para sempre; um robô com sensor excelente e atuador fraco interpreta o mundo e não consegue agir. Projetar robô é dimensionar os três elos com folga compatível.</p>
<pre>SENSOR (percepcao)   -&gt; CONTROLADOR (cerebro) -&gt; ATUADOR (musculo)
 camera, LiDAR           Arduino / ESP32            motor DC, servo
 ultrassonico, IMU       Raspberry Pi (Linux)       stepper, brushless
 encoder, DHT22          PLC (industria)            pistao, rele
 celula de carga         Jetson (IA embarcada)      pinca, LED, display

Laço fechado (feedback): mede -&gt; compara com alvo -&gt; corrige
Laço aberto: executa sem medir (impressora 3D no inicio do passo,
  caminhao de brinquedo sem encoder) -&gt; erro acumula sem correcao</pre>
<h2>2. Sensores: o catálogo que resolve 90% dos projetos</h2>
<pre>Distancia:
  HC-SR04 ultrassonico (R$ 10-20): 2 cm a 4 m, cone ~30 graus
  Sharp IR: 10-80 cm, preciso perto, leitura continua
  LiDAR RPLIDAR (R$ 300+): varredura 360 graus, mapa 2D
Posicao e movimento:
  Encoder rotativo: conta pulsos = quantas voltas o motor deu
  IMU MPU6050 (R$ 15): acelerometro + giroscopio + bussola
Visao: camera USB/CSI + OpenCV; profundidade RealSense/OAK-D
Ambiente: DHT22 (temp/umidade), BMP280 (pressao/altitude),
  MQ-2 (gas), LDR (luz), microfone MAX4466
Forca: celula de carga + HX711 (balanca digital)</pre>
<p>Escolher sensor é escolher <strong>unidade, alcance e taxa de erro</strong>. O ultrassônico barato falha em superfícies moles ou inclinadas, que absorvem ou desviam o eco; o infravermelho da Sharp mede bem perto, mas satura longe; encoder nenhum sabe onde o robô está no mapa — só quantos pulsos girou, e escorregamento de roda vira erro acumulado. Nada disso é defeito de compra: é física do princípio de medição. Some à decisão o protocolo: analógico direto, I2C, SPI ou UART, pois cada barramento ocupa pinos e tempo de loop.</p>
<h2>3. Atuadores: os músculos e como dirigi-los</h2>
<pre>Motor DC com caixa de reducao: rotacao continua
  driver L298N ou TB6612 (ponte H): velocidade + sentido
  PWM 0-255 define a velocidade media aplicada

Servo padrao (SG90/metal): angulo 0-180 graus
  sinal PWM 50 Hz: pulso 1-2 ms dentro de janela de 20 ms
  servo.write(90) =&gt; ~1,5 ms =&gt; eixo no centro

Motor de passo (NEMA 17): 200 passos/volta = 1,8 grau/passo
  driver A4988/TMC2209: passo + direcao, microstep 1/16
  posicao aberta SEM encoder: precisao por contagem

Brushless + ESC: drone e robo rapido (tres fases, sem escova)
Pneumatico/hidraulico: forca industrial bruta</pre>
<p>A ponte H merece atenção porque aparece em todo robô móvel: quatro chaves em formato de letra H permitem inverter a polaridade sobre o motor e, com PWM, dosear velocidade nos dois sentidos — inclusive frear curto-circuitando os terminais. Driver subdimensionado é a causa número um de robô que anda torto: queda de tensão sob carga, aquecimento e proteção térmica cortando potência no meio da curva. Servo, por sua vez, é posição, não velocidade: pedir 90 graus é pedir destino; pedir rotação contínua exige servo modificado ou motor DC com encoder.</p>
<h2>4. Controladores: do Arduino ao CLP industrial</h2>
<pre>Arduino UNO (ATmega328P): 5 V, C/C++, prototipo
  pinos digitais 14, analogicos 6 (ADC 10 bits)
ESP32: Wi-Fi + Bluetooth, dual-core 240 MHz, ADC 12 bits
  padrao moderno para IoT/robotica (R$ 25-40)
Raspberry Pi: Linux completo, camera, Python, ROS, IA
  custo maior, consumo maior, poder computacional total
Jetson Nano/Orin: GPU embarcada para redes neurais
PLC/CLP: 24 V industrial, ladder, deterministico,
  opera em calor, poeira, ruido e vibracao por anos</pre>
<p>A regra de escolha é potência proporcional ao problema: LED piscando e seguidor de linha são tarefa de microcontrolador; visão computacional com rede neural pede Linux com GPU; linha de produção pede CLP certificado e suporte de décadas. Usar Raspberry Pi para piscar um LED desperdiça energia e adiciona um sistema operacional que pode travar; usar Arduino para rodar YOLO em tempo real é fisicamente impossível. Arquitetura certa é a menor que resolve — com margem.</p>
<h3>4.1 O primeiro robô: seguidor de linha</h3>
<p>O clássico projeto de entrada combina dois motores DC com driver, dois sensores infravermelhos de refletância (módulos tipo QTR ou TCRT5000), Arduino ou ESP32, chave liga-desliga e bateria. A lógica cabe em quatro linhas: linha só à esquerda, curva à esquerda; à direita, curva à direita; linha nos dois sensores, reto; nenhum sensor, procura girando. Custo realista de R$ 80 a R$ 150 e uma tarde de montagem. Ele ensina sensor→decisão→ação, PWM, ponte H, alimentação e depuração serial — a base sobre a qual todo o resto se constrói.</p>
<pre>// Seguidor de linha minimo (ESP32/Arduino): logica completa
const int PIN_ESQ = 34, PIN_DIR = 35;      // sensores IR
const int M1A = 25, M1B = 26, PWM1 = 27;   // motor esquerdo
const int M2A = 14, M2B = 15, PWM2 = 4;    // motor direito
void girar(int pwm1, int pwm2){
  analogWrite(PWM1, abs(pwm1)); analogWrite(PWM2, abs(pwm2));
}
void loop(){
  int esq = digitalRead(PIN_ESQ), dir = digitalRead(PIN_DIR);
  if (esq==0 &amp;&amp; dir==0)      girar(180,180);   // linha no meio: reto
  else if (esq==0)           girar(60,200);    // linha a esquerda
  else if (dir==0)           girar(200,60);    // linha a direita
  else                       girar(-150,150);  // perdeu: gira buscando
}</pre>
<div class="tip">💡 Kit inicial recomendado: ESP32 ou Arduino UNO, protoboard, HC-SR04, um servo SG90, dois motores DC com rodas, driver L298N ou TB6612, bateria e jumpers — R$ 120 a R$ 180. Com ele você executa seguidor de linha, desvio de obstáculo, braço de duas juntas e estação climática. Vinte projetos saem da mesma caixa.</div>
<div class="tip">⚠ ALERTA de segurança elétrica: bateria LiPo maltratada é risco de incêndio real — nunca perfure, dobre ou carregue sem supervisão, use carregador balanceado e guarde em bolsa ignífuga. Motores com torque esmagam dedos e quebram garra servo. Em robôs industriais valem normas como ISO 10218, cortinas de luz e botões de emergência. Robô de bancada também exige e-stop mental: desligue antes de ajustar.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Para três tarefas (estufa que ventila sozinha, drone de inspeção e esteira fabril), escolha sensor, atuador e controlador e justifique cada escolha por alcance, protocolo e ambiente.</li>
<li>Dimensione um driver para dois motores DC de 6 V e 1,5 A de stall: qual corrente contínua o driver precisa suportar e por que a folha de dados de pico engana?</li>
<li>Monte (ou simule) o seguidor de linha da aula e registre, via serial, a transição de estados em uma curva em S; explique cada transição pela leitura dos sensores.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Robô é laço percepção→decisão→ação; elo fraco em qualquer estágio limita o sistema inteiro.</li>
<li>Sensores se escolhem por alcance, erro típico e protocolo — ultrassônico, IR, encoder, IMU e câmera têm físicas distintas.</li>
<li>Ponte H com PWM dá velocidade e sentido a motores DC; servo é posição; motor de passo é contagem de ângulos.</li>
<li>Arduino/ESP32 para o simples, Raspberry Pi/Jetson para visão e IA, PLC para indústria determinística.</li>
<li>Seguidor de linha é o "olá, mundo" da robótica: barato, rápido e didático em todos os subsistemas.</li>
<li>LiPo e torque exigem disciplina: carregamento supervisionado, proteções e hábito de desligar antes de ajustar.</li>
</ul>`,
'rb-2': `<p><strong>Nesta aula, você vai aprender...</strong> a estrutura setup/loop de um programa embarcado, tipos e variáveis em C/C++, leitura analógica por ADC e saída PWM, servo por pulso de 1 a 2 ms, por que <code>delay()</code> é veneno e millis() é o padrão não-bloqueante, comunicação Serial, I2C, SPI e UART com endereços reais, e o acervo de bibliotecas que economiza semanas de trabalho.</p>
<h2>1. A arquitetura setup/loop em um parágrafo</h2>
<p>Todo sketch Arduino segue uma única ideia: <code>setup()</code> roda uma vez para configurar pinos, taxas seriais e bibliotecas; <code>loop()</code> roda para sempre, lendo sensores, decidindo e acionando atuadores. Não há sistema operacional, não há threads por padrão: tudo é uma função que volta ao início. Essa simplicidade é a força e a armadilha do embarcado — se uma parte bloqueia, o sistema inteiro congela. Daí nasce a regra de ouro desta aula: separar leitura rápida, decisão periódica e ação imediata.</p>
<pre>void setup() {              // roda UMA vez
  pinMode(9, OUTPUT);       // pino como saida
  pinMode(2, INPUT);        // pino como entrada
  Serial.begin(115200);     // debug serial rapido
}
void loop() {               // roda PARA SEMPRE
  int leitura = digitalRead(2);
  digitalWrite(13, leitura);
  // nada de delay() aqui em projeto serio
}</pre>
<h2>2. Variáveis e tipos: o mínimo confortável de C/C++</h2>
<pre>int contador = 0;                 // inteiro pequeno
unsigned int pulsos = 0;          // so positivos
float tensao = 4.2;               // decimal simples
double precisao = 3.14159265;     // decimal com folga
const int PINO_LED = 13;          // constante: compilador otimiza
bool ligado = true;
char letra = 'A';
unsigned long agora_ms = millis();      // relogio do sistema
unsigned long agora_us = micros();      // precisao de microssegundo
byte endereco_i2c = 0x68;               // MPU6050 tipico</pre>
<p>Embarcado cobra alfabetização numérica: <code>int</code> no Arduino é 16 bits e estoura em 32.767; <code>float</code> tem cerca de sete dígitos significativos, insuficiente para guardar coordenadas com precisão de centímetro em metros absolutos; <code>String</code> do Arduino fragmenta a RAM de 2 KB e falha depois de horas — prefira <code>char buf[64]</code> e <code>snprintf</code>. Constantes com <code>const</code> não são estilo: são otimização e documentação viva do código.</p>
<h2>3. ADC, PWM e servo: três sinais, três ideias</h2>
<pre>// Leitura analogica: ADC converte tensao em numero
int bruto = analogRead(A0);                 // 0-1023 (10 bits)
float tensao = bruto * (5.0 / 1023.0);      // volta para volts
float percent = map(bruto, 0, 1023, 0, 100);

// PWM: liga/desliga rapido; media proporcional ao duty cycle
analogWrite(9, 128);   // 128/255 ~= 50% (motor pela metade)
analogWrite(9, 255);   // 100%
analogWrite(9, 0);     // 0%

// Servo: pulso de 1-2 ms repetido a cada 20 ms (50 Hz)
#include &lt;Servo.h&gt;
Servo garra;
void setup(){ garra.attach(9); }
void loop(){ garra.write(90); }   // ~1,5 ms =&gt; centro</pre>
<p>O ADC de 10 bits quantiza uma faixa de 0 a 5 V em 1.024 degraus de aproximadamente 4,9 mV: variação menor que isso é invisível, e ruído de fonte faz o valor dançar entre degraus vizinhos — média de algumas leituras resolve. No ESP32 o ADC é de 12 bits, mas pinos com Wi-Fi ativo têm não-linearidade conhecida: leia a documentação do chip antes de confiar em medição metrológica. PWM, por sua vez, não é tensão analógica: é média temporal. Um LED aceso a 50% a 490 Hz parece meio-brilho ao olho, mas um motor sente torque pulsante — frequência importa.</p>
<h2>4. millis() e o loop não-bloqueante: a aula dentro da aula</h2>
<p><code>delay(1000)</code> congela o programa por um segundo inteiro: nenhum sensor é lido, nenhum botão responde, nenhum pacote MQTT sai. Em projeto real, tempo se agenda com <code>millis()</code>: guarde o instante da última execução e, quando a diferença atingir o intervalo, execute a tarefa e atualize a marca. O loop continua girando, sensores são lidos a cada volta, e múltiplas tarefas coexistem com ritmos diferentes — telemetria a cada 5 s, controle a cada 50 ms, LED piscando a cada 500 ms.</p>
<pre>unsigned long ultimo_envio = 0;
unsigned long ultimo_led = 0;
const unsigned long INTERVALO_MQTT = 5000;
const unsigned long INTERVALO_LED = 500;

void loop(){
  unsigned long agora = millis();
  if (agora - ultimo_envio &gt;= INTERVALO_MQTT){
    ultimo_envio = agora;
    envia_telemetria();          // 1 vez a cada 5 s
  }
  if (agora - ultimo_led &gt;= INTERVALO_LED){
    ultimo_led = agora;
    digitalWrite(2, !digitalRead(2));  // pisca sem travar
  }
  int valor = analogRead(A0);    // leitura continua, sem pausa
  if (valor &gt; 700) aciona_alarme();
}</pre>
<p>Detalhe profissional: a subtração de <code>unsigned long</code> é segura mesmo quando <code>millis()</code> estoura aos 49 dias, porque a aritmética modular preserva a diferença — desde que intervalos fiquem muito abaixo do estouro. Compare sempre por diferença, nunca por igualdade ou por &gt; sobre o valor absoluto.</p>
<h2>5. Comunicação: Serial, I2C, SPI, UART e rádio</h2>
<pre>Serial (UART/ USB): debug e comando, 9600-115200 baud
  Serial.println("valor="); Serial.println(valor);
I2C: 2 fios (SDA/SCL), muitos perifericos, endereco unico
  0x68 = MPU6050 / DS3231 | 0x76 = BMP280 | 0x27 = LCD 16x2
  Wire.begin(); Wire.requestFrom(0x68, 6);
SPI: rapido, 4 fios, full-duplex (display, cartao SD)
UART: TX com RX cruzados, GPS NEO-6M (9600), HC-05 Bluetooth
ESP32: Wi-Fi (WebServer, MQTT) e BLE nativos</pre>
<h2>6. Bibliotecas: não reinvente o que já funciona</h2>
<p>O ecossistema Arduino economiza semanas quando você importa o que a comunidade testou: <code>DHT</code> para o sensor de temperatura e umidade, <code>Adafruit MPU6050</code> para a IMU, <code>Servo</code> para atuadores angulares, <code>Wire</code>/<code>SPI</code> para barramentos, <code>PubSubClient</code> para MQTT no ESP32, <code>NewPing</code> para ultrassônico e <code>AccelStepper</code> para motores de passo com rampa suave. A regra é importar, ler o exemplo oficial, adaptar e só então escrever código próprio no que é específico do seu projeto.</p>
<pre>// Esqueleto completo ESP32: DHT22 + MQTT nao-bloqueante
#include &lt;WiFi.h&gt;
#include &lt;PubSubClient.h&gt;
#include &lt;DHT.h&gt;
#define PIN_DHT 4
DHT dht(PIN_DHT, DHT22);
WiFiClient esp; PubSubClient mqtt(esp);
unsigned long ult = 0;
void setup(){
  Serial.begin(115200); dht.begin();
  WiFi.begin("REDE", "SENHA");
  while (WiFi.status() != WL_CONNECTED) delay(200);
  mqtt.setServer("broker.exemplo.com", 1883);
}
void loop(){
  if (!mqtt.connected()) mqtt.connect("esp32-robo1");
  mqtt.loop();
  if (millis() - ult &gt; 2000){
    ult = millis();
    char buf[80];
    snprintf(buf, sizeof(buf), "{\"t\":%.1f,\"h\":%.1f}",
             dht.readTemperature(), dht.readHumidity());
    mqtt.publish("robo/oficina/dht22", buf);
  }
}</pre>
<div class="tip">💡 Regra de ouro do embarcado: separe leitura, decisão e ação. Leia sensores a cada volta, decida em intervalos com millis(), aja na hora. Quem escreve delay() em projeto com comunicação descobre, da pior maneira, que o robô fica surdo durante a pausa — e que telemetria some exatamente no evento importante.</div>
<div class="tip">⚠ ALERTA de bancada: nunca ligue 5 V em pino de ESP32 (tolerância de 3,3 V na maioria dos pinos) e nunca conecte motor direto em pino de GPIO — use driver com transistor ou ponte H, com fonte adequada e capacitor de desacoplamento. curto em bancada queima placa, bateria e, no limite, a mesa. Confira cátodo, ânodo e terra antes de energizar.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva um sketch que usa delay(1000) para piscar LED e ler sensor para millis() não-bloqueante com três ritmos simultâneos (LED 500 ms, leitura 100 ms, envio 5 s).</li>
<li>Calcule a resolução em volts de um ADC de 10 bits em 5 V e de 12 bits em 3,3 V; quantas leituras médias você precisa para reduzir ruído de ±2 degraus a menos de 1 mV equivalentes?</li>
<li>Leia um BMP280 por I2C (0x76) e um MPU6050 (0x68) na mesma placa; documente pinos SDA/SCL, pull-ups e como uma colisão de endereço seria resolvida.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>setup() configura uma vez; loop() lê, decide e age para sempre — tudo em um único fio de execução.</li>
<li>Tipos em embarcado têm limites físicos: int 16 bits, float ~7 dígitos e String fragmenta RAM pequena.</li>
<li>ADC quantiza tensão, PWM dosa média temporal e servo responde a pulso de 1-2 ms a cada 20 ms.</li>
<li>delay() congela o sistema; millis() agenda tarefas sem bloquear leitura e comunicação.</li>
<li>I2C compartilha dois fios com endereços únicos; SPI é rápido; UART conversa com GPS e Bluetooth.</li>
<li>Bibliotecas testadas pela comunidade resolvem sensores e protocolos — seu código entra no específico.</li>
</ul>`,
'rb-3': `<p><strong>Nesta aula, você vai aprender...</strong> graus de liberdade e a diferença entre cinemática direta e inversa, o que o ROS 2 realmente é — nodes, tópicos, serviços e ações — com comandos essenciais, como simular no Gazebo antes de quebrar hardware, visão computacional clássica e por YOLO, SLAM com LiDAR e a pirâmide de aprendizado que vai do seguidor de linha à navegação autônoma.</p>
<h2>1. Cinemática: contar graus de liberdade</h2>
<p>Um braço robótico industrial tem seis graus de liberdade porque posicionar uma ferramenta no espaço exige três coordenadas de posição e três de orientação; com menos, ele alcança um ponto mas não escolhe a atitude da garra. A <strong>cinemática direta</strong> responde "dados os ângulos das juntas, onde está a ponta?" com trigonometria encadeada — senos e cossenos de cada elo somados. A <strong>cinemática inversa</strong> inverte a pergunta: "quero a ponta aqui, que ângulos resolvem?" — problema mais difícil, com múltiplas soluções e singularidades onde o braço perde uma direção de movimento útil.</p>
<pre>Graus de liberdade (GD):
  braco industrial 6 GD = posicao (x,y,z) + orientacao
  robo movel 2 GD (avanca + gira) + SLAM resolve o resto
  garra simples: 1 GD adicional (abre/fecha)

Direta: angulos -&gt; pose da ponta (encadeie transformacoes)
Inversa: pose desejada -&gt; angulos (Jacobiano, iterativo)
Singularidade: cotovelo totalmente esticado = trava
  matematica; projetista mantem margem de trabalho</pre>
<p>Transformações homogêneas encadeiam rotações e translações de junta em junta: cada elo multiplica a matriz do anterior até a ferramenta. Na prática, bibliotecas como KDL do ROS ou IKFast geram essas contas; o engenheiro as entende para saber quando a solução não existe (alvo fora do alcance) ou é perigosa (passa perto de singularidade ou colide consigo mesmo). Cinemática é geometria com consequência física.</p>
<h2>2. ROS 2: o sistema nervoso padrão dos robôs</h2>
<p>ROS — Robot Operating System — não é um sistema operacional: é um framework de middleware que padroniza como processos de um robô conversam. Cada função vira um <strong>node</strong> (driver de câmera, controlador, planejador); nodes trocam mensagens por <strong>tópicos</strong> em modelo publish/subscribe, chamam <strong>serviços</strong> de requisição/resposta e delegam tarefas longas a <strong>ações</strong> com feedback. A padronização de mensagens (geometry_msgs/Twist para velocidade, sensor_msgs/LaserScan para LiDAR) permite trocar um sensor sem reescrever o cérebro.</p>
<pre># ROS 2: comandos essenciais de bancada
ros2 run turtlesim turtlesim_node        # simulador 2D
ros2 topic list                           # tópicos ativos
ros2 topic echo /turtle1/pose             # ver mensagens
ros2 node list                            # nodes rodando
rqt_graph                                 # grafo: quem fala com quem

# Publicar velocidade no topico padrao:
ros2 topic pub /turtle1/cmd_vel \
  geometry_msgs/msg/Twist "{linear: {x: 1.0}, angular: {z: 0.5}}"</pre>
<p>No robô real, o equivalente prático são tópicos com nomes divergentes entre driver e aplicação, <code>launch</code> esquecido ao subir a stack e QoS incompatível entre publicador e assinante — causas reais de "a câmera não publica" mesmo em equipe experiente. Conferir grafo (rqt_graph) antes de caçar bug em código economiza horas.</p>
<h3>2.1 Gazebo e o fluxo sim-to-real</h3>
<p>O Gazebo simula física de contato, sensores (LiDAR, câmera, IMU) e mundos completos antes de qualquer parafuso. O fluxo profissional é <strong>simular → testar autônomo → transferir ao hardware</strong> (sim-to-real): o mesmo node ROS roda no mundo simulado e no robô real, mudando apenas drivers de baixo nível. Quebrar um robô de R$ 3 mil em teste é caro; quebrar o modelo no simulador é grátis.</p>
<h2>3. SLAM e planejamento: onde estou, o que há ao redor</h2>
<ol>
<li><strong>Odometria:</strong> encoders estimam o movimento integrando rotações de roda — simples e acumulando erro de escorregamento a cada volta.</li>
<li><strong>SLAM:</strong> localização e mapeamento simultâneos — o robô constrói o mapa do ambiente enquanto se posiciona nele, corrigindo a própria deriva com o LiDAR.</li>
<li><strong>Stack típica:</strong> RPLIDAR 2D (R$ 300) + slam_toolbox no ROS 2 + costmap para navegação.</li>
<li><strong>Planejamento:</strong> A* ou Dijkstra no plano global; DWA ou TEB localmente, desviando de obstáculos em tempo real.</li>
</ol>
<pre>#_launch minimo conceitual (Python, ROS 2)
from launch import LaunchDescription
from launch_ros.actions import Node
def gera():
    return LaunchDescription([
        Node(package="slam_toolbox", executable="async_slam_toolbox_node"),
        Node(package="nav2_bringup", executable="navigation_launch.py"),
    ])
# Em campo: ligar driver do lidar, do encoder (odom)
# e do slam, depois do nav2. Ordem importa:
# sem odometria, o mapa gira junto com o robo.</pre>
<h2>4. IA embarcada: enxergar e reconhecer</h2>
<p>Visão clássica com OpenCV detecta cores, bordas e contornos com regras explícitas — rápido, explicável e suficiente para seguir uma linha ou contar peças. Aprendizado profundo com YOLO (família ultralytics) detecta objetos genéricos em tempo real, aprendendo exemplos em vez de regras. Voz entra com Whisper, que transcreve fala offline em modelos pequenos. Decisão por reforço aprende por recompensa — quase sempre em simulador, porque um robô real quebrando milhares de vezes não é currículo viável. O hardware escalona: Raspberry Pi + câmera roda YOLO-nano; Jetson Nano/Orin acelera redes neurais de verdade.</p>
<pre># Deteccao em tempo real com YOLO (ultralytics)
# pip install ultralytics opencv-python
from ultralytics import YOLO
modelo = YOLO("yolov8n.pt")            # nano: rapido e leve
resultado = modelo("frame.jpg")[0]
for caixa in resultado.boxes:
    x1, y1, x2, y2 = map(int, caixa.xyxy[0])
    rotulo = modelo.names[int(caixa.cls[0])]
    confianca = float(caixa.conf[0])
    print(rotulo, round(confianca,2), (x1,y1,x2,y2))
# No robo: webcam -&gt; YOLO -&gt; se "pessoa" perto: para e avisa.</pre>
<div class="tip">💡 Pirâmide de aprendizado, sem atalho: eletrônica e Arduino → programação embarcada → mecânica e motores → ROS/simulação → IA. Quem pula para SLAM sem saber ler encoder trava na sexta-feira; quem sobe degrau por degrau publica um marco por mês no portfólio — seguidor, desvio, braço, câmera, navegação.</div>
<div class="tip">⚠ ALERTA sim-to-real: simulador perdoa o que o mundo não perdoa. Atrito de roda, reflexo de LiDAR em vidro, latência de rede e ruído de IMU diferem do modelo — valide em etapas com velocidade reduzida, zona livre e botão de emergência ao alcance. IA embarcada também alucina: detector com limiar baixo vai disparar em poster de pessoa. Teste adverso faz parte do plano, não é etapa opcional.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Para um braço 3 GD planar, escreva a cinemática direta (comprimentos L1, L2; ângulos θ1, θ2) e calcule a pose da ponta para dois conjuntos de ângulos.</li>
<li>Suba o turtlesim, liste tópicos e nodes, publique Twist combinando reta e curva e explique o grafo gerado pelo rqt_graph.</li>
<li>Rode YOLOv8n em três imagens suas (interior, rua, foto com pessoa) e reporte precisão qualitativa, falsos positivos e tempo por inferência na sua máquina.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Seis graus de liberdade posicionam e orientam a ferramenta; cinemática inversa é o problema difícil.</li>
<li>ROS 2 padroniza nodes, tópicos, serviços e ações para trocar hardware sem reescrever o sistema.</li>
<li>Gazebo permite sim-to-real: mesmo software, primeiro no simulador, depois no robô com cautela.</li>
<li>SLAM constrói mapa e posição ao mesmo tempo; planejamento global e local completam a navegação.</li>
<li>OpenCV resolve regras visuais simples; YOLO detecta objetos genéricos em tempo real embarcado.</li>
<li>A pirâmide eletrônica→programação→mecânica→ROS→IA evita travar no degrau que você pulou.</li>
</ul>`,
'rb-4': `<p><strong>Nesta aula, você vai aprender...</strong> o que define a Indústria 4.0 como convergência OT+IT+IoT, por que o CLP vence o Arduino na fábrica, linguagens IEC 61131-3 com foco em Ladder, selamento, intertravamento e temporizadores, sensores industriais, redes Modbus, PROFINET, EtherNet/IP e OPC UA, SCADA, manutenção preditiva, gêmeo digital e o mapa de carreira em automação no Brasil com salários e certificações.</p>
<h2>1. Indústria 4.0: OT encontra IT</h2>
<p>Indústria 4.0 é a convergência entre tecnologia operacional (máquinas, CLP, sensores) e tecnologia da informação (dados, nuvem, IA) via IoT industrial. A fábrica instrumentada mede vibração, temperatura, pressão e produção em cada estação; esses dados alimentam manutenção preditiva, visão computacional de qualidade e otimização em tempo real. O robô colaborativo ao lado do operador, o gêmeo digital da linha inteira e o painel SCADA são peças do mesmo sistema — não três projetos separados.</p>
<p>A analogia é a do corpo com sistema nervoso completo: sensores são nervos periféricos, CLP é medula com reflexos rápidos e determinísticos, SCADA e nuvem são o córtex que planeja e aprende. Reflexo não sobe ao córtex para decidir parar a prensa: para na medula em milissegundos. Arquitetura certa separa tempos de resposta por camada.</p>
<h2>2. CLP (PLC): o cérebro que a fábrica exige</h2>
<pre>Por que CLP e nao Arduino?
  alimentacao 24 V industrial, imunidade a ruido
  faixa -25 a 60 C, antivibracao, poeira e umidade
  ciclo deterministico: le entradas -&gt; resolve logica
    -&gt; escreve saidas em ms garantidos
  suporte de pecas por 10-20 anos, troca a quente
  certificacoes de seguranca (SIL/PL) disponiveis

Marcas e ambientes:
  Siemens (TIA Portal) | Rockwell/Allen-Bradley (Studio 5000)
  Schneider (EcoStruxure) | WEG clp brasileiro
  Delta (custo-beneficio) | simuladores: PLCSIM, LogixPro</pre>
<p>Linguagens IEC 61131-3: <strong>Ladder (LD)</strong> desenha contatos e bobinas como diagrama elétrico — a língua franca do chão de fábrica; <strong>Function Block (FBD)</strong> liga blocos visuais; <strong>Structured Text (ST)</strong> programa em texto tipo Pascal, moderno e poderoso para receitas e cálculos; <strong>Sequential Function Chart (SFC)</strong> modela sequências passo a passo; Instruction List é legado e deve ser evitado. Profissional fluente lê Ladder para entender a máquina e escreve ST para a complexidade.</p>
<h2>3. Ladder essencial: selo, intertravamento e tempo</h2>
<pre>|--[ BOTAO ]--+--[ PARADA NC ]--( MOTOR )--|
|            |                               |
+--[ AUX_MOTOR ]-----------------------------+
Selamento: contato auxiliar em paralelo com o botao
mantem o motor ligado apos soltar o botao.
Parada NC (normalmente fechada): quebra a cadeia
se pressionada, em qualquer condicao.

Reversao segura: contatos NC cruzados impedem ligar
os dois contatores juntos (curto de alimentacao!)
Estrela-triangulo: partida suave de motor grande
Temporizadores: TON (liga apos tempo) | TOF (desliga apos)
Contadores: CTU sobe | CTD desce | CTUD ambos</pre>
<p>O intertravamento de reversão é o exemplo mais didático da aula: dois contatores que ligam o motor nos sentidos oposto e horário. Se ambos fecharem juntos, haverá curto-circuito direto na alimentação. A solução em Ladder coloca um contato NC de cada contator na bobina do outro — nunca os dois ao mesmo tempo, por construção lógica. Some relé térmico (proteção contra sobrecorrente), fusíveis e botoeira com parada de emergência categoria adequada, e você tem a gramática mínima de partida de motor industrial.</p>
<pre>// Structured Text equivalente (parada de emergencia + selo)
IF Botao AND NOT Parada AND NOT FalhaTermica THEN
    Motor := TRUE;        (* selo mantem apos soltar *)
END_IF;
IF Parada OR FalhaTermica THEN
    Motor := FALSE;
END_IF;
TempoPartida(IN := Motor, PT := T#500ms, Q =&gt; MotorPronto);</pre>
<h2>4. Sensores e redes industriais</h2>
<pre>Sensores:
  Indutivo: detecta METAL sem contato (2-15 mm)
  Capacitivo: qualquer material, inclusive liquido
  Fotoeletrico: barreira interrompida = pulso
  Fim de curso mecanico: posicionamento fisico confiavel
  Encoder absoluto/incremental: posicao e velocidade
  Pressao, vazao, nivel, temperatura: variaveis de processo

Redes (o "TCP/IP" da fabrica):
  Modbus RTU (serial RS-485) / TCP: registros, simples e ubicuo
  PROFINET (Siemens) | EtherNet/IP (Rockwell): tempo real
  OPC UA: padrao unificado IT/OT com seguranca embutida
  IO-Link: sensor inteligente plug-and-play com diagnostico
  TSN: tempo real sobre Ethernet padrao (fronteira)</pre>
<h2>5. Dados, SCADA e manutenção preditiva</h2>
<ul>
<li><strong>SCADA/IHMI:</strong> telas de supervisão do operador — estado da linha, alarmes, receitas.</li>
<li><strong>Historiador:</strong> banco de dados de processo guardando cada segundo por anos; base de auditoria e de treino de modelos.</li>
<li><strong>Manutenção preditiva:</strong> vibração + temperatura + corrente analisadas por modelos que apontam "rolamento falha em 12 dias" — a parada vira planejada.</li>
<li><strong>Gêmeo digital:</strong> réplica virtual da linha para simular troca de receita antes de mexer no real.</li>
<li><strong>Visão computacional:</strong> inspeção de qualidade em milissegundos, sem fadiga, registrando defeito com foto.</li>
</ul>
<pre># Conceito de manutencao preditiva (vibracao de rolamento)
import statistics
amostras_rms = [2.1, 2.3, 2.2, 2.6, 3.1, 3.8, 4.4]  # mm/s, dias
limite_alerta, limite_critico = 3.0, 4.5
for dia, valor in enumerate(amostras_rms, 1):
    status = "OK" if valor &lt; limite_alerta else \
             "ALERTA" if valor &lt; limite_critico else "PARAR"
    print(f"Dia {dia}: {valor} mm/s -&gt; {status}")
# Tendencia crescente vale mais que um pico isolado:
# slope positivo por 5 dias = planejar troca na proxima janela.</pre>
<h2>6. Carreira em automação no Brasil</h2>
<p>O mercado paga bem quem resolve o chão de fábrica: técnico em automação/eletrônica entra por integradoras e manutenção com salários iniciais de R$ 3–5 mil e sênior na faixa de R$ 4–8 mil; engenheiro de automação projeta sistemas CLP/robôs com R$ 8–20 mil conforme setor e região. Certificações com valor de mercado: Siemens TIA Portal, Allen-Bradley, WEG CLP, robótica FANUC/KUKA e segurança funcional ISO 13849. Setores famintos: alimentos, autopeças, papel e celulose, mineração, energia e farmacêutico.</p>
<div class="tip">💡 Caminho prático: trilha oficial gratuita/barata do fabricante (WEG e Siemens têm trilhas) + simulador (PLCSIM, LogixPro) + três projetos no portfólio — esteira com contagem e rejeição, semáforo industrial temporizado e portão com intertravamento. Automação é profissão à prova de IA: alguém precisa fazer a fábrica física funcionar, com segurança e determinismo.</div>
<div class="tip">⚠ ALERTA de segurança funcional: CLP não é brinquedo de bancada quando move prensa, calandra ou robô — parada de emergência, cortina de luz e circuito de segurança seguem categorias de desempenho (ISO 13849) e nunca dependem só de software. Intertravamento elétrico entre contatores opostos é obrigatório; confiar em "o programa não deixa" já causou acidentes reais. Em dúvida, desenergize e chame o responsável.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe em Ladder a partida direta com selo e parada NC, depois a reversão com intertravamento cruzado; explique por que os dois contatores jamais fecham juntos.</li>
<li>Escreva em Structured Text um TON de 500 ms que só habilita "MotorPronto" após partida estável, e um CTU que conta peças e zera a cada lote de 12.</li>
<li>Com a tabela de vibração da aula, calcule a tendência linear dos 7 dias e indique em que dia você agendaria a troca do rolamento.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Indústria 4.0 une OT determinística e IT analítica: reflexo no CLP, inteligência no SCADA e na nuvem.</li>
<li>CLP vence Arduino em 24 V, robustez ambiental, ciclo garantido e suporte de décadas.</li>
<li>Ladder domina a leitura de máquina; ST cuida de receitas e lógica complexa (IEC 61131-3).</li>
<li>Selo, intertravamento de reversão e temporizadores formam a gramática de partida de motores.</li>
<li>Modbus, PROFINET, EtherNet/IP, OPC UA e IO-Link conectam sensores, CLP e sistemas.</li>
<li>Manutenção preditiva transforma vibração em parada planejada — carreira técnica valorizada no Brasil.</li>
</ul>`,
'iot-1': `<p><strong>Nesta aula, você vai aprender...</strong> a definição operacional de IoT como sistema dispositivo→rede→plataforma→aplicação, a arquitetura em camadas com edge computing, o cardápio completo de protocolos com MQTT à frente — tópicos, QoS, last will e retain —, comandos Mosquitto para testar broker, e exemplos setoriais de agro LoRa a cold chain logística.</p>
<h2>1. O que é IoT de verdade: sistema, não gadget</h2>
<p>IoT é um sistema: objeto físico com sensores e atuadores, conectividade adequada ao alcance e à bateria, plataforma que recebe e organiza os dados, e aplicação que transforma telemetria em decisão ou alarme. Um sensor de temperatura sozinho é termômetro; com rádio, identidade, broker e dashboard, vira infraestrutura. A pergunta de projeto nunca é "qual placa usar", e sim "qual decisão este dado alimenta, com que atraso aceitável e com que autonomia de energia".</p>
<p>A analogia do sistema nervoso volta, agora em escala de cidade: nervo é o rádio (Wi-Fi, LoRa, celular), medula é a borda que decide localmente (alarme sem internet), córtex é a plataforma que aprende padrões em meses de dados. Nem todo sinal precisa subir ao córtex instantaneamente: agregação na borda (mínima, média e máxima por hora) corta banda e custo sem perder decisão.</p>
<pre>Arquitetura de referencia (4 planos):
DISPOSITIVO (edge): sensor + MCU + radio
  ESP32 (Wi-Fi/BT) | Pico W | STM32 + modem | placa LoRa
REDE/TRANSPORTE: Wi-Fi, Ethernet, BLE, LoRa/LoRaWAN,
  NB-IoT, LTE-M, 4G/5G — alcance x bateria x custo
PLATAFORMA: broker MQTT, nuvem (AWS/Azure),
  banco de series temporais, regras e alertas
APLICACAO: dashboard (Grafana/Node-RED), app, automacao
  (Home Assistant), integracao com ERP/agronomia</pre>
<h2>2. Protocolos: escolha por alcance, bateria e custo</h2>
<pre>MQTT: publish/subscribe leve sobre TCP — o padrao de IoT
  broker central, topicos hierarquicos, QoS 0/1/2
  last-will e retain; payload JSON ou binario compacto
HTTP/REST: request/response — bom para config e API,
  pesado para telemetria continua em bateria
CoAP: sobre UDP, para redes restritas e dispositivos fracos
BLE: curto alcance, bateria de moeda (beacon, wearable)
LoRa/LoRaWAN: km de alcance, mW de consumo,
  rede privada/comunitaria (smart city, agro)
NB-IoT/LTE-M: celular de baixa potencia, SIM por dispositivo
Zigbee/Thread: malha domestica (lampadas, sensores, fechaduras)</pre>
<p>Cada protocolo é uma fronteira de compromisso. MQTT minimiza bytes e complexidade ao delegar distribuição ao broker. LoRa troca taxa (bit/s baixos) por alcance de quilômetros e anos de bateria em uma célula. NB-IoT terceiriza cobertura para a operadora com custo mensal por chip. Escolher por moda (sempre Wi-Fi) condena sensor de campo a tomar de tomada ou trocar bateria todo mês; escolher certo faz o dispositivo dormir 99% do tempo e acordar para transmitir.</p>
<h2>3. MQTT na prática: tópicos são endereços de decisão</h2>
<p>Um tópico MQTT é uma hierarquia separada por barras que nomeia <strong>onde</strong> um dado pertence: <code>fabrica1/linha2/sensor9/temperatura</code> para telemetria, terminando em <code>/comando</code> para atuar e <code>/status</code> para confirmar. Wildcards permitem assinar famílias inteiras: <code>casa/#</code> escuta tudo sob a casa. O QoS define a garantia: QoS 0 "no máximo uma vez" para telemetria contínua, QoS 1 "pelo menos uma vez" para eventos, QoS 2 "exatamente uma vez" para comando crítico. <strong>Last Will</strong> publica mensagem automática se o dispositivo cair, e <strong>retain</strong> guarda a última mensagem para quem assinar depois — estados e presença nascem dessas duas propriedades.</p>
<pre># Broker Mosquitto local (teste em 2 terminais)
mosquitto_pub -h localhost -t "casa/sala/temperatura" -m "24.5"
mosquitto_sub -h localhost -t "casa/#" -v
# Com autenticacao e TLS (producao, porta 8883):
# mosquitto_pub -h broker.exemplo.com -p 8883 \
#   -u sensor_sala -P "senha-forte" --cafile ca.crt \
#   -t "casa/sala/temperatura" -m '{"t":24.5,"h":61}'

# Retain: ultimo estado fica guardado para novos assinantes
mosquitto_pub -t "casa/sala/rele/status" -m "OFF" -r
# Last-will (definido na conexao do dispositivo):
# topico: casa/sala/rele/status | payload: offline | QoS 1</pre>
<pre># Cliente Python minimo paho-mqtt (receber e publicar)
import paho.mqtt.client as mqtt, json, time
broker = mqtt.Client(client_id="pc-consumidor")
broker.connect("localhost", 1883)
broker.subscribe("casa/sala/#")
broker.loop_start()
for i in range(5):
    broker.publish("casa/sala/temperatura",
                   json.dumps({"t": 24 + i*0.1}))
    time.sleep(1)
broker.loop_stop()
print("telemetria publicada; veja no mosquitto_sub")</pre>
<h2>4. Edge computing: decidir perto, economizar longe</h2>
<p>Nem todo dado precisa virar tráfego. Na borda você filtra outliers (salto de 200 °C em sensor quebrado), agrega por janela (média de cada minuto em vez de leitura por segundo), alarma localmente mesmo sem internet (sirene dispara com rede caída) e preserva privacidade (câmera de quarto só publica evento, nunca o vídeo). A borda economiza banda, latência e conta de nuvem — e é onde a decisão de segurança física raramente pode esperar um round-trip.</p>
<pre># Regra de borda: filtrar, agregar, alarmar local
leituras = []
def a_cada_segundo(valor_cru):
    if valor_cru &gt; 85.0:            # outlier fisico impossivel aqui
        return                      # descarta sem publicar
    leituras.append(valor_cru)
    if valor_cru &gt; 70.0:            # alarme LOCAL imediato
        aciona_rele_desliga()
    if len(leituras) == 60:         # 1 msg/min em vez de 60
        publica_media(sum(leituras)/60)
        leituras.clear()</pre>
<h2>5. Exemplos reais por setor</h2>
<pre>Agro: umidade de solo + clima -&gt; irrigacao automatica (LoRa)
Industria: vibracao + temperatura -&gt; manutencao preditiva
Cidade: semaforo adaptativo, rota de coleta de lixo otimizada
Casa: termostato, presenca, energia (Home Assistant)
Saude: tag de paciente, monitoramento de geladeira de vacina
Logistica: cold chain (vacina/comida) com registro continuo</pre>
<div class="tip">💡 Kit inicial de uma tarde: ESP32 + DHT22 + protoboard (cerca de R$ 60), broker gratuito (HiveMQ Cloud ou Mosquitto em VPS) e Node-RED para dashboard. Você termina o dia com telemetria no celular — e um projeto de portfólio que vale mais que certificado isolado.</div>
<div class="tip">⚠ ALERTA de arquitetura: broker público sem senha na porta 1883 não é ambiente de teste aceitável para dados reais — qualquer pessoa assina seus tópicos e publica comandos. Use credenciais por dispositivo, TLS na porta 8883 e rede separada para IoT. Telemetria de estufa é brincadeira comparada a fechadura e alarme: trate comando como ato físico com consequência.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe o namespace de tópicos para uma estufa com três setores (solo, clima, irrigação) e indique QoS de telemetria, comando e status.</li>
<li>Suba o Mosquitto local, publique com retain um status OFF e assine depois para comprovar a entrega imediata; defina um last-will e derrube o cliente para vê-lo disparar.</li>
<li>Para um sensor de solo a 3 km do galpão sem Wi-Fi, compare LoRa, NB-IoT e 4G em alcance, bateria estimada e custo mensal por dispositivo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>IoT é sistema em quatro planos: dispositivo, rede, plataforma e aplicação orientada a decisão.</li>
<li>Edge decide perto: filtra outlier, agrega por janela e alarma sem internet.</li>
<li>MQTT organiza o mundo em tópicos hierárquicos com QoS 0/1/2, retain e last-will.</li>
<li>LoRa vence em campo distante com bateria; NB-IoT, onde há operadora; Wi-Fi, onde há tomada.</li>
<li>Broker com TLS e credencial por dispositivo é pré-requisito, não refinamento.</li>
<li>Agro, indústria, cidade, casa, saúde e logística pagam por telemetria contínua e confiável.</li>
</ul>`,
'iot-2': `<p><strong>Nesta aula, você vai aprender...</strong> a preparar o ambiente ESP32 em dez minutos com Arduino IDE ou PlatformIO, ler o DHT22 com tratamento de erro, conectar ao Wi-Fi com feedback serial, publicar JSON em MQTT com PubSubClient sem bloquear o laço, montar dashboard visual no Node-RED, atuar na mão inversa com relé assinado e persistir tudo em InfluxDB com Grafana.</p>
<h2>1. Setup em dez minutos: placa, porta e blink</h2>
<ol>
<li>Instale a Arduino IDE (ou PlatformIO no VS Code, mais profissional para projetos com várias placas).</li>
<li>Adicione o suporte ESP32 em <strong>Gerenciador de Placas</strong> pela URL oficial da Espressif.</li>
<li>Selecione <strong>ESP32 Dev Module</strong> e a porta serial correta (COM no Windows, /dev/ttyUSB no Linux).</li>
<li>Carregue o Blink no LED embutido (pino 2): confirma toolchain, driver USB e cabo de dados — cabo só de carga é a causa clássica de "placa não aparece".</li>
</ol>
<pre>// Blink de sanidade (pino 2 = LED onboard na maioria das placas)
void setup(){ pinMode(2, OUTPUT); }
void loop(){
  digitalWrite(2, HIGH); delay(500);
  digitalWrite(2, LOW);  delay(500);
}
// Se nao piscar: troque o cabo, a porta USB ou o driver CH340/CP2102.</pre>
<h2>2. Sensor DHT22: ler devagar e desconfiar</h2>
<p>O DHT22 é um sensor digital de temperatura e umidade que impõe disciplina: uma leitura válida a cada dois segundos no mínimo, checksum interno e falha frequente reconhecível por <code>isnan()</code>. Ignorar o NaN e publicar lixo contamina banco inteiro; tratar erro e reusar a última leitura válida é o padrão profissional. Cabos longos pedem pull-up adequado e alimentação de 3,3 V no ESP32.</p>
<pre>#include &lt;DHT.h&gt;
#define PINO_DHT 4
#define TIPO_DHT DHT22
DHT dht(PINO_DHT, TIPO_DHT);

void setup(){
  Serial.begin(115200);
  dht.begin();
}
void loop(){
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  if (isnan(t) || isnan(h)){
    Serial.println("erro de leitura DHT22");
  } else {
    Serial.printf("T=%.1f C  H=%.1f %%\n", t, h);
  }
  delay(2000);   // DHT22: respeitar ~2 s entre leituras
}</pre>
<h2>3. Wi-Fi e MQTT sem bloquear o robô</h2>
<pre>#include &lt;WiFi.h&gt;
void conectaWifi(){
  WiFi.begin("SUA_REDE", "SENHA_FORTE");
  while (WiFi.status() != WL_CONNECTED){
    delay(500); Serial.print(".");
  }
  Serial.println(WiFi.localIP());
}

#include &lt;PubSubClient.h&gt;
WiFiClient espClient;
PubSubClient mqtt(espClient);
void conectaMqtt(){
  mqtt.setServer("broker.hivemq.com", 1883);
  while (!mqtt.connected()){
    if (mqtt.connect("esp32-sala-01")) Serial.println("MQTT ok");
    else { Serial.print("falha MQTT "); delay(2000); }
  }
}</pre>
<p>O <code>while</code> de conexão Wi-Fi é aceitável uma única vez no boot; depois disso, reconexão deve ser tentada sem congelar o loop para sempre — e no loop principal, <code>mqtt.loop()</code> mantém heartbeat, fila e callbacks vivos. Publicação usa buffer <code>char[80]</code> com <code>snprintf</code> em vez de <code>String</code>, e o ritmo é controlado por <code>millis()</code> (veja a aula de programação embarcada): telemetria a cada 5 s, leitura sensível a cada 2 s, tudo sem <code>delay()</code> no meio.</p>
<pre>// Loop nao-bloqueante: telemetria a cada 5 s
static unsigned long ult = 0;
void loop(){
  if (WiFi.status() != WL_CONNECTED) conectaWifi();
  if (!mqtt.connected()) conectaMqtt();
  mqtt.loop();
  if (millis() - ult &gt; 5000){
    ult = millis();
    float t = dht.readTemperature();
    float h = dht.readHumidity();
    if (!isnan(t) &amp;&amp; !isnan(h)){
      char buf[80];
      snprintf(buf, sizeof(buf), "{\"t\":%.1f,\"h\":%.1f}", t, h);
      mqtt.publish("casa/sala/dht22", buf);
    }
  }
}</pre>
<h2>4. Dashboard Node-RED sem escrever HTML</h2>
<ol>
<li>Instale o Node-RED com <code>npm install -g node-red</code> ou suba via Docker.</li>
<li>Nó <strong>mqtt in</strong> assinando <code>casa/sala/dht22</code> no seu broker.</li>
<li>Nó <strong>json</strong> convertendo o payload em objeto.</li>
<li>Nó <strong>function</strong> extraindo <code>msg.payload.t</code> e <code>.h</code> para saídas separadas.</li>
<li>Nós <strong>ui_chart</strong> e <strong>ui_gauge</strong> do Dashboard desenhando série e medidor.</li>
<li><strong>Deploy</strong> e abra <code>localhost:1880</code>: gráfico em tempo real na tela.</li>
</ol>
<pre>// No function do Node-RED: separar grandezas
msg.payload = msg.payload.t;   // saida 1: temperatura
msg2 = { payload: msg.payload.h };  // saida 2: umidade
return [msg, msg2];
// Erro tipico: payload chega como string se o no json
// nao estiver ligado -&gt; msg.payload.t vira undefined.</pre>
<h2>5. Mão inversa: comandar o dispositivo</h2>
<p>IoT de verdade fecha o laço: o dashboard publica comando, o dispositivo assina, age e confirma status. O ESP32 assina <code>casa/sala/rele</code>, o callback compara o payload com "ON" e aciona o pino do relé; em seguida publica <code>casa/sala/rele/status</code> com ON, OFF ou ERRO. Sem confirmação, uma lâmpada "acesa" no dashboard pode estar desligada por queda de Wi-Fi — status é verdade, comando é intenção.</p>
<pre>void callback(char* topico, byte* payload, unsigned int tam){
  char cmd[16] = {0};
  memcpy(cmd, payload, min(tam, 15u));
  if (strcmp(topico, "casa/sala/rele") == 0){
    if (strcmp(cmd, "ON") == 0){
      digitalWrite(PINO_RELE, HIGH);
      mqtt.publish("casa/sala/rele/status", "ON");
    } else if (strcmp(cmd, "OFF") == 0){
      digitalWrite(PINO_RELE, LOW);
      mqtt.publish("casa/sala/rele/status", "OFF");
    }
  }
}
// No setup, apos conectar:
// mqtt.setCallback(callback);
// mqtt.subscribe("casa/sala/rele");</pre>
<h2>6. Persistência: InfluxDB + Grafana, o stack padrão</h2>
<p>Dashboard ao vivo não substitui histórico. O stack clássico de telemetria encadeia ESP32 → MQTT → Node-RED → <strong>InfluxDB</strong> (banco de séries temporais otimizado para timestamp+valor) → <strong>Grafana</strong> (painéis, alertas e relatórios). Para produção multi-cliente, plataformas como ThingsBoard, AWS IoT Core ou Azure IoT Hub agregam provisionamento, OTA e gestão de frota. SQLite serve para piloto local; InfluxDB escala para milhões de pontos sem drama.</p>
<pre># Docker minimo: broker + Node-RED + InfluxDB + Grafana
# docker-compose.yml (trecho de servicos)
services:
  mosquitto:
    image: eclipse-mosquitto:2
    ports: ["1883:1883", "8883:8883"]
  nodered:
    image: nodered/node-red:latest
    ports: ["1880:1880"]
  influxdb:
    image: influxdb:2
    ports: ["8086:8086"]
    environment: { DOCKER_INFLUXDB_INIT_MODE: setup }
  grafana:
    image: grafana/grafana:latest
    ports: ["3000:3000"]
# Subir: docker compose up -d
# Grafana: Add data source -&gt; InfluxDB -&gt; bucket telemetria</pre>
<div class="tip">💡 Portfólio vence certificado: publique cada projeto no GitHub com README (esquema de ligação, código comentado, foto da montagem e print do dashboard). Estação climática, rega automática com sensor de solo e relé, medidor de energia com SCT-013, alarme com notificação no Telegram e rastreador GPS com LoRa rural são cinco marcos que contratantes entendem em dez segundos.</div>
<div class="tip">⚠ ALERTA de bancada e de rede: relé aciona carga real (lâmpada, bomba) — isole 220 V, use módulo com optoacoplador e nunca prototipe com rede energizada em protoboard. E separe a rede IoT da rede dos seus computadores (VLAN/guest): um ESP32 comprometido não pode virar ponte para o notebook com o banco aberto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Modifique o sketch para publicar um JSON com t, h e uptime em segundos; no Node-RED, separe as três saídas e monte gauge de temperatura e gráfico de umidade.</li>
<li>Implemente o comando de relé com callback e status de retorno; force uma queda de Wi-Fi e observe no dashboard a divergência entre comando enviado e status real.</li>
<li>Suba InfluxDB + Grafana via Docker do exemplo, envie 24 h de dados sintéticos a 1/min e crie um alerta de temperatura acima de 30 °C.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Ambiente ESP32 pronto = IDE atualizada, board certa, porta certa e cabo de dados (não só de carga).</li>
<li>DHT22 exige 2 s entre leituras e tratamento de NaN antes de publicar qualquer número.</li>
<li>Wi-Fi conecta no boot; MQTT se mantém com mqtt.loop() e telemetria agendada por millis().</li>
<li>JSON compacto com snprintf substitui String fragmentante em microcontrolador.</li>
<li>Node-RED monta dashboard visual: mqtt in → json → function → chart/gauge em minutos.</li>
<li>Comando sem status é intenção; InfluxDB + Grafana transformam telemetria em histórico auditável.</li>
</ul>`,
'iot-3': `<p><strong>Nesta aula, você vai aprender...</strong> por que dispositivos IoT dominaram as maiores botnets da história, as dez regras de hardening com rede separada, TLS, ACL e segredos fora do código, vulnerabilidades clássicas para reconhecer, testes defensivos com nmap, Wireshark e Shodan, a escada protótipo→piloto→produção com OTA seguro e o custo real de operar cem dispositivos.</p>
<h2>1. O caso Mirai: câmera burra vira exército</h2>
<p>Em 2016, a botnet Mirai escravizou cerca de 600 mil dispositivos IoT — câmeras IP, DVRs e roteadores com senha padrão de fábrica — e derrubou serviços centrais de meio mundo num ataque DDoS histórico. Nenhum dos aparelhos era "hacker": eram produtos baratos, nunca atualizados e expostos à internet com admin/admin. Efeito colateral de dispositivo comprometido varia do incômodo (seu termostato minerando cripto) ao físico (fechadura que abre, câmera que espiona o quarto, alarme que silencia). IoT sem hardening é convite com endereço público.</p>
<pre>Casos que viraram manchete (padrao repetido):
  - Mirai (2016): 600 mil dispositivos, senha default
  - DVR/cameras com backdoor do fabricante "escondido"
  - Broker MQTT aberto: qualquer um publica comando
  - Firmware de 2019 rodando em 2026 sem patch

Licao comum: o ataque nao explorou fisica quantica.
Explorou configuracao padrao + exposicao publica.</pre>
<h2>2. As dez regras de hardening IoT</h2>
<ol>
<li><strong>Troque toda senha padrão</strong> — admin/admin é o ataque nº 1 do ecossistema.</li>
<li><strong>Rede separada para IoT</strong> (VLAN ou rede guest, WPA2/WPA3): dispositivo comprometido não alcança seu notebook nem o NAS.</li>
<li><strong>Egresso mínimo:</strong> bloqueie o IoT de iniciar conexões para a internet sem necessidade documentada; DNS estranho é alarme.</li>
<li><strong>Firmware atualizado</strong> — e compre de fabricantes que publicam correções (critério de compra, não detalhe).</li>
<li><strong>MQTT com autenticação + TLS</strong> na porta 8883; porta 1883 pura só em bancada isolada.</li>
<li><strong>Desative o que não usa:</strong> Telnet, UPnP, SSH aberto e interfaces de debug.</li>
<li><strong>Privilégio mínimo com ACL:</strong> cada dispositivo publica só nos seus tópicos e assina só os seus comandos.</li>
<li><strong>Segredos fora do código:</strong> credenciais em NVS segura/elemento seguro, nunca gravadas no Git.</li>
<li><strong>Monitore tráfego:</strong> destino novo, volume novo e horário novo em dispositivo previsível = investigar.</li>
<li><strong>Descarte limpo:</strong> reset de fábrica e revogação de credenciais antes de vender, doar ou jogar fora.</li>
</ol>
<h2>3. Vulnerabilidades clássicas: reconheça o padrão</h2>
<pre>Senha fixa igual em todo dispositivo do modelo
Firmware sem atualizacao ha anos (CVE publica e exploravel)
Interface web local sem autenticacao (qualquer um na LAN comanda)
Porta Telnet/SSH aberta com credencial do manual
Broker MQTT publico sem usuario/senha (comando global)
"Phone home" para dominio desconhecido no DNS do dispositivo
App companion que envia credencial em texto puro</pre>
<p>A ACL do broker é o coração silencioso dessa lista. Sem ela, um sensor de temperatura roubado pode publicar em <code>#</code> e comandar a fechadura da casa — o problema deixa de ser "um dispositivo" e vira "a rede inteira de dispositivos". Com ACL, cada identidade fala apenas o seu vocabulário: o DHT publica em <code>casa/sala/dht22</code>, nada mais.</p>
<pre># Mosquitto: um usuario por dispositivo + ACL por topico
# mosquitto.conf (trechos)
listener 8883
tls_certfile     /etc/mosquitto/certs/broker.crt
tls_keyfile      /etc/mosquitto/certs/broker.key
tls_cafile       /etc/mosquitto/certs/ca.crt
require_certificate false
password_file /etc/mosquitto/passwd
acl_file      /etc/mosquitto/acl

# acl — usuario so acessa os PROPRIOS topicos
user sensor_sala
topic write casa/sala/dht22
topic read  casa/sala/rele
user rele_sala
topic read  casa/sala/rele
topic write casa/sala/rele/status</pre>
<h2>4. Teste defensivo básico do seu quintal</h2>
<ul>
<li><strong>nmap na LAN:</strong> quais portas cada dispositivo abre? Telnet (23) e HTTP sem dono na lista são perguntas imediatas.</li>
<li><strong>Wireshark:</strong> para onde o dispositivo fala nos primeiros minutos ligado? Domínios desconhecidos em DNS/HTTPS merecem investigação antes de confiar.</li>
<li><strong>Shodan/Censys:</strong> seu IP público aparece expondo câmera, broker ou painel? Dispositivo IoT exposto à internet pública é estado errado por definição.</li>
</ul>
<pre># Varredura defensiva rapida na sua LAN (uso autorizado)
nmap -sn 192.168.15.0/24                 # quem esta na rede
nmap -sV 192.168.15.42                    # portas/servicos do alvo
# Sinais de alerta: 23/tcp telnet, 80/http sem login,
# 1883/tcp mqtt sem TLS, 554/tcp rtsp de camera exposta

# No ESP32: credencial em NVS, nunca no codigo-fonte
#include &lt;Preferences.h&gt;
Preferences prefs;
prefs.begin("iot", false);
String senha = prefs.getString("mqtt_pass", "");
// Provisionamento: pagina local ou BLE na primeira liga,
// depois a credencial vive so na memoria nao-volatil.</pre>
<h2>5. Deployment: do protótipo à produção com OTA seguro</h2>
<pre>PROTOTIPO: ESP32 + broker gratuito, dados descartaveis
PILOTO: broker proprio (VPS/Raspberry), TLS 8883,
  banco local (InfluxDB), dashboard Grafana, monitoramento
PRODUCAO: nuvem IoT (AWS/Azure/ThingsBoard), provisionamento
  em escala, OTA com rollback, gestao de frota, backup, SLA

OTA seguro (ArduinoOTA + particoes):
  duas particoes de app: atualiza a inativa, reinicia nela
  se boot falhar, bootloader volta a particao anterior
  -&gt; sem isso, update quebrado "bricka" dispositivo no campo</pre>
<p>O custo operacional surpreende quem superestima a nuvem: cem dispositivos publicando uma mensagem por minuto cabem em uma VPS pequena (R$ 0–50/mês) ou no free tier de AWS IoT (ordem de US$ 1–5/mês no volume citado), com banco incluso no piloto. O custo real de IoT é <strong>manutenção física</strong>: bateria trocada, sensor corroído, telhado visitado. Projetar sem plano de campo é projetar para falhar no mês oito.</p>
<div class="tip">💡 Checklist de entrega de todo device: senhas trocadas, firmware atual, rede IoT separada, broker com TLS+ACL, segredo fora do código, serviços mortos desligados e teste nmap limpo. Fotografe a etiqueta com MAC/IP e guarde no gerenciador — inventário de frota começa na bancada, não no chamado de suporte.</div>
<div class="tip">⚠ ALERTA de exposição: nunca exponha câmera, broker MQTT, Node-RED ou Grafana diretamente à internet com redirecionamento de porta. Use VPN (WireGuard) ou túnel (Tailscale) para acesso remoto, e trate painel administrativo público como convite a invasão automatizada em minutos. Dispositivo seu visível no Shodan é incidente em andamento, não curiosidade.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva o arquivo ACL para três dispositivos (sensor DHT, relé de bomba e controlador de estufa) garantindo que nenhum publique fora do seu namespace.</li>
<li>Execute nmap apenas na rede LIBERADA da sua casa/bancada, liste portas abertas por dispositivo e classifique cada uma como necessária, desnecessária ou perigosa.</li>
<li>Desenhe seu plano OTA com duas partições: sequência de download, verificação de imagem, troca de slot e rollback automático em falha de boot.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Mirai provou que senha padrão + exposição pública transformam gadget barato em botnet global.</li>
<li>Hardening = senha única, rede IoT separada, egresso mínimo, firmware patch e serviços mortos desligados.</li>
<li>MQTT seguro usa TLS 8883, credencial por dispositivo e ACL que confina cada um ao seu tópico.</li>
<li>Segredos vivem em NVS/elemento seguro — nunca no repositório de código.</li>
<li>nmap, Wireshark e Shodan revelam exposição e "phone home" suspeito em minutos de teste defensivo.</li>
<li>Produção exige OTA com rollback, gestão de frota e plano de manutenção física de campo.</li>
</ul>`,
};
