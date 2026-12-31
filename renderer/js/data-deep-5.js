/* Aulas completas (deep) — Redes, Cibersegurança e SQL */
const DEEP_CONTENT_5 = {

'rd-1': `<p><strong>Nesta aula, você vai aprender</strong> o que é uma rede de computadores, como classificar redes por alcance (PAN, LAN, MAN e WAN), os formatos físicos chamados topologias (barramento, estrela, anel e malha), o papel de cada dispositivo — hub, switch, roteador, access point e modem — e os conceitos de nó, largura de banda e latência. Isso importa porque toda aplicação moderna, de um streaming ao PIX, pressupõe máquinas trocando dados com regras comuns; sem entender essa base, qualquer diagnóstico de internet vira tentativa e erro.</p>
<h2>Rede é conversa regulada entre máquinas</h2>
<p>Uma rede é um conjunto de dispositivos conectados que trocam dados segundo protocolos combinados. Pense em duas pessoas conversando num idioma comum: o meio (ar, cabo, fibra) carrega a voz, e é o protocolo que define quem fala e como confirma que foi ouvido. No modelo cliente-servidor, um computador pede (o navegador) e outro responde (o servidor). Sem redes, não haveria internet, streaming nem nuvem.</p>
<p>Dois números resumem a qualidade: <strong>largura de banda</strong> (bits por segundo que cabem no canal, como a largura de uma estrada) e <strong>latência</strong> (tempo de ida e volta, em milissegundos). Fibra tem muita banda e pouca latência; satélite pode ter banda suficiente, mas latência alta para gerar atraso na conversa.</p>
<h2>Classificação por alcance: PAN, LAN, MAN e WAN</h2>
<p>A escala geográfica define os nomes que você verá em provas e em documentações reais. <strong>PAN</strong> (<em>Personal Area Network</em>) cobre poucos metros ao redor de uma pessoa: Bluetooth de um fone, relógio inteligente conectado ao celular. <strong>LAN</strong> (<em>Local Area Network</em>) é a rede local de uma casa, escritório ou escola, tipicamente Ethernet ou Wi-Fi sob administração de uma única organização. <strong>MAN</strong> (<em>Metropolitan Area Network</em>) interliga pontos dentro de uma cidade, como campi de uma universidade ou a rede de uma prefeitura.</p>
<p><strong>WAN</strong> (<em>Wide Area Network</em>) é a rede ampla: a internet é a maior WAN, formada por milhares de LANs e MANs interligadas por provedores. Classificação descreve alcance, não velocidade: uma LAN de 10 gigabits supera uma WAN antiga via rádio, embora esta alcance continentes.</p>
<pre># No Windows, veja a sua placa de rede e o IP local (a sua LAN)
ipconfig

# Nome e MAC da interface, endereço IPv4, máscara e gateway
ipconfig /all

# Linux: o equivalente direto
ip a</pre>
<h2>Topologias: o desenho físico (ou lógico) das conexões</h2>
<p>Topologia é o arranjo das ligações. No <strong>barramento</strong>, todos compartilham um único cabo com terminadores nas pontas: era barato, mas uma ruptura derrubava tudo e colisões eram frequentes — hoje é apenas memória histórica. Na <strong>estrela</strong>, cada dispositivo tem seu cabo até um switch central: é o padrão atual de escritórios e casas, porque uma falha afeta só aquela estação e a troca do centro evolui para switches mais rápidos.</p>
<p>No <strong>anel</strong>, cada nó conecta dois vizinhos e o sinal circula: raro em LANs modernas, presente em redes industriais e anéis ópticos. Na <strong>malha</strong>, há múltiplos caminhos, como na internet: mais cara, porém tolerante a falhas, pois o tráfego desvia. O Wi-Fi "mesh" residencial usa essa ideia com vários emissores que se comunicam.</p>
<pre># Teste a conectividade com o gateway da sua LAN (roteador)
ping 192.168.0.1

# Veja quais endereços locais a sua máquina conhece (cache ARP)
arp -a

# Linux/macOS: mesma tabela ARP
arp -a</pre>
<h2>Dispositivos: quem faz o quê em cada camada</h2>
<p>Confundir hub, switch e roteador é erro clássico de iniciante. O <strong>hub</strong> apenas repete eletricamente tudo o que recebe para todas as portas: não aprende endereços, desperdiça banda e expõe o tráfego de todos — por isso sumiu do mercado. O <strong>switch</strong> aprende o MAC de cada porta e encaminha quadros só ao destino correto (camada 2).</p>
<p>O <strong>roteador</strong> conecta redes diferentes e decide o caminho por endereços IP: camada 3. É ele que liga sua LAN à internet e escolhe, salto a salto, por onde pacotes seguem. O <strong>access point</strong> (AP) traduz entre o meio sem fio e a rede cabeada, estendendo a LAN via Wi-Fi. O <strong>modem</strong> converte sinais: modula e demodula para o meio de transmissão do provedor (fibra, cabo coaxial, DSL, rádio). Em casa, um único aparelho costuma acumular modem, roteador, switch e AP — mas conceitualmente são quatro funções distintas, e separá-las facilita qualquer diagnóstico.</p>
<div class="tip">💡 Diferença chave para nunca esquecer: o switch decide por <strong>MAC</strong> dentro da rede local; o roteador decide por <strong>IP</strong> entre redes diferentes. Se o destino está na mesma LAN, quem entrega é o switch; se está fora, quem entrega é o roteador (via gateway).</div>
<h2>Meios de transmissão e o que observar na prática</h2>
<p>Cabo de par trançado (Cat5e/Cat6) domina dentro de prédios; fibra óptica carrega luz por quilômetros com baixa perda e sustenta as WANs; o rádio (Wi-Fi, 4G, 5G) elimina o fio ao custo de interferência. Na prática, verifique primeiro o físico — cabos firmes, LEDs, fonte: nenhum software resolve um cabo desconectado.</p>
<pre># Confirme velocidade negociada da interface (Windows, PowerShell)
Get-NetAdapter | Format-Table Name, LinkSpeed, Status

# Linux: velocidade e estado da interface
ethtool eth0 | grep -E "Speed|Link detected"</pre>
<div class="tip">⚠ Um sintoma de APIPA (endereço 169.254.x.x) quase sempre indica que a máquina pediu IP por DHCP e ninguém respondeu: verifique cabo, Wi-Fi associado e o serviço DHCP do roteador antes de culpar a internet.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Execute <code>ipconfig /all</code> e identifique endereço IPv4, máscara, gateway padrão e endereço MAC; anote quais pertencem à LAN e quais apontam para fora dela.</li>
<li>Desenhe a topologia da sua casa ou escritório: onde estão modem, roteador, switch, APs e cabos? Classifique cada trecho como PAN, LAN ou WAN.</li>
<li>Meça a latência até o gateway e até um servidor público com <code>ping</code> e explique, com suas palavras, por que banda larga não garante latência baixa.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Rede é troca de dados entre dispositivos sob protocolos comuns; cliente pede, servidor responde.</li>
<li>Alcance define PAN (pessoal), LAN (local), MAN (metropolitana) e WAN (ampla, a internet).</li>
<li>Topologias principais: barramento (legado), estrela (padrão atual), anel (raro) e malha (resiliente).</li>
<li>Hub repete para todos; switch encaminha por MAC na camada 2; roteador encaminha por IP na camada 3.</li>
<li>AP dá acesso sem fio e modem converte sinais do meio do provedor; aparelhos domésticos juntam tudo num só.</li>
<li>Largura de banda é capacidade do canal; latência é o tempo de viagem — métricas diferentes e complementares.</li>
</ul>`,

'rd-2': `<p><strong>Nesta aula, você vai aprender</strong> o modelo OSI de sete camadas e o modelo TCP/IP prático, como a encapsulação transforma dados em segmento, pacote e quadro, e como a desencapsulação desfaz esse caminho no destino. Isso importa porque depurar redes é, no fundo, localizar em qual camada está o problema — do cabo desconectado ao certificado vencido — e você não consegue isolar a falha certa sem esse mapa.</p>
<h2>Por que modelos em camadas?</h2>
<p>Comunicar dois computadores é problema grande demais para uma peça só. A solução é fatiar: cada camada resolve uma fatia estreita e oferece um serviço simples à de cima, escondendo a complexidade de baixo. Como no correio: você entrega a carta lacrada e ele cuida de endereçamento, transporte e entrega.</p>
<p>O modelo mais ensinado em cursos e certificações é o <strong>OSI</strong> (<em>Open Systems Interconnection</em>), com sete camadas. Repare que a internet real consolidou-se em torno do <strong>TCP/IP</strong>, mais enxuto; os dois descrevem o mesmo sistema com recortes diferentes, e saber traduzir um para o outro é metade do aprendizado.</p>
<pre>7. Aplicação     → HTTP, FTP, SMTP (o que você usa)
6. Apresentação  → formatação, codificação, TLS
5. Sessão        → abre, mantém e fecha conversas
4. Transporte    → TCP/UDP (portas, confiabilidade)
3. Rede          → IP (endereçamento e roteamento)
2. Enlace        → Ethernet, Wi-Fi, MAC (quadros, switch)
1. Físico        → bits, cabos, sinais, fibra óptica</pre>
<h2>O que cada camada faz de verdade</h2>
<p>A <strong>física</strong> move bits: cabos, tensões, frequências. O <strong>enlace</strong> organiza quadros com MAC de origem/destino no segmento local — camada do switch. A <strong>rede</strong> adiciona IPs e decide rotas entre redes — camada do roteador.</p>
<p>O <strong>transporte</strong> entrega de processo a processo por portas, garantindo ordem (TCP) ou apenas disparando (UDP). A <strong>sessão</strong> gerencia a conversa; a <strong>apresentação</strong> traduz formatos e criptografa (TLS); a <strong>aplicação</strong> é o protocolo visível ao usuário: HTTP, SMTP, DNS. "A camada 3 estava boa e a 7 quebrou" quer dizer: roteava, só a aplicação caiu.</p>
<h2>Modelo TCP/IP: o mapa que a internet usa</h2>
<p>O TCP/IP comprime as sete camadas em quatro (ou cinco): <strong>aplicação</strong> (absorve aplicação, apresentação e sessão do OSI), <strong>transporte</strong>, <strong>internet</strong> e <strong>acesso à rede</strong>. É este modelo que importa na prática: firewall vive na fronteira internet/transporte; certificado TLS já fica acima do detalhamento usual dele.</p>
<pre># Compare os dois modelos lado a lado
# OSI:       Aplicação | Apresentação | Sessão | Transporte | Rede | Enlace | Físico
# TCP/IP:    Aplicação | Transporte   | Internet            | Acesso à rede
#
# Regra de tradução rápida:
# - Switch, MAC, Wi-Fi  = Enlace (OSI) / Acesso (TCP/IP)
# - Roteador, IP        = Rede (OSI)   / Internet (TCP/IP)
# - Porta, TCP, UDP     = Transporte nos dois modelos</pre>
<h2>Encapsulação: cada camada coloca um envelope</h2>
<p>Ao enviar um e-mail, os dados descem pela pilha ganhando cabeçalhos. Na aplicação, nasce a mensagem; a camada de transporte adiciona porta de origem e destino e um número de sequência, formando um <strong>segmento</strong> (TCP) ou <strong>datagrama</strong> (UDP). A camada de rede acrescenta IPs de origem e destino: vira <strong>pacote</strong>. O enlace envolve tudo com endereços MAC e uma soma de verificação de quadro: vira <strong>quadro</strong>, que finalmente vira bits no fio, na fibra ou no rádio.</p>
<ol>
<li>Dados da aplicação (ex.: o corpo do e-mail em HTTP ou SMTP).</li>
<li>Mais o cabeçalho TCP: segmento.</li>
<li>Mais o cabeçalho IP: pacote.</li>
<li>Mais o cabeçalho Ethernet: quadro.</li>
<li>Mais codificação física: bits viajando pelo meio.</li>
</ol>
<p>No recebimento, a <strong>desencapsulação</strong> remove os cabeçalhos na ordem inversa até entregar os dados ao programa certo, identificado pela porta. Roteador lê só até a rede; switch só o enlace. Intermediários não precisam entender o e-mail para entregar o pacote — é isso que permite à internet escalar.</p>
<pre># Gere tráfego e observe a pilha em ação no seu próprio sistema
ping -n 4 8.8.8.8

# Veja as portas locais associadas ao tráfego (camada de transporte)
netstat -ano | findstr 443

# Linux: o equivalente com ss
ss -tulpn</pre>
<div class="tip">💡 Mnemônico OSI, de cima para baixo: <strong>A</strong>lguns <strong>P</strong>essoas <strong>S</strong>ão <strong>T</strong>ão <strong>R</strong>icas <strong>E</strong> <strong>F</strong>elizes — Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace, Físico. A frase sobrevive a décadas de prova exatamente porque é ridícula o bastante para ser lembrada.</div>
<h2>Como o modelo guia o diagnóstico</h2>
<p>Diante de "sem internet", suba a pilha em ordem: há luz no cabo (física)? A placa negociou link e pegou IP (enlace e rede local)? O <code>ping</code> ao gateway responde (rede)? O <code>ping</code> a um IP público responde (rede/internet)? O nome resolve (aplicação DNS)? O navegador abre (aplicação HTTP)? Cada teste elimina uma ou mais camadas. Essa disciplina transforma horas de reinício aleatório em minutos de isolamento preciso — é o mesmo método que a aula de ferramentas de diagnóstico detalha comando a comando.</p>
<div class="tip">⚠ Não decore camadas como lista de prova: decore o <em>serviço</em> de cada uma. Quem não usa HTTP para culpar a camada de aplicação, quem não troca cabo para culpar a física, está investigando na camada errada.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Para cada item — cabo de rede, endereço MAC, IP, porta 443, certificado TLS, página HTTP — indique a camada OSI e a camada TCP/IP correspondente e justifique em uma frase.</li>
<li>Descreva a encapsulação de uma mensagem de chat em cinco passos, nomeando segmento, pacote e quadro e dizendo qual cabeçalho cada intermediário (switch e roteador) consegue ler.</li>
<li>Simule mentalmente um diagnóstico: o <code>ping</code> ao gateway funciona, o <code>ping</code> a 8.8.8.8 também, mas o navegador não resolve nomes. Em qual camada está a falha e qual comando confirma?</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O modelo OSI tem sete camadas, da física (bits) à aplicação (HTTP); o TCP/IP as comprime em quatro práticas.</li>
<li>Cada camada oferece um serviço simples à de cima e esconde a complexidade da de baixo.</li>
<li>Encapsulação: dados viram segmento (TCP), pacote (IP) e quadro (enlace) ao ganhar cabeçalhos.</li>
<li>Desencapsulação no destino remove os cabeçalhos na ordem inversa até entregar ao programa certo.</li>
<li>Switch lê só o enlace, roteador lê só a rede: intermediários não precisam entender o conteúdo.</li>
<li>Diagnóstico eficiente é subir a pilha camada a camada, eliminando hipóteses com testes simples.</li>
</ul>`,

'rd-3': `<p><strong>Nesta aula, você vai aprender</strong> o que é um endereço IP, como funcionam IPv4 e IPv6, máscaras e CIDR, sub-redes com rede e broadcast calculados, endereços privados, loopback e APIPA, além do papel do NAT que permite a milhares de casas compartilharem IPs públicos. Isso importa porque IP é a identidade lógica de toda comunicação: quase todo erro de rede — do DHCP falho à porta bloqueada — aparece primeiro como conflito ou configuração errada de endereço.</p>
<h2>IPv4: quatro octetos, 32 bits, esgotamento real</h2>
<p>Um endereço IP identifica logicamente um dispositivo na rede, como o endereço de uma casa identifica onde entregar correspondências. O IPv4 usa 32 bits divididos em quatro octetos de 0 a 255 separados por pontos: <code>192.168.1.10</code> é um exemplo típico de rede doméstica. O espaço total é 2 elevado a 32, aproximadamente 4,3 bilhões de endereços — número que parecia infinito nos anos 1980 e se esgotou conforme bilhões de celulares, câmeras e sensores entraram na rede.</p>
<pre>Formato IPv4: 4 octetos de 0-255 separados por pontos
Exemplo:      192.168.1.10
Total:        2^32 ≈ 4,3 bilhões de endereços (esgotado na prática)</pre>
<p>A escassez explica o <strong>NAT</strong> e a lentidão da transição ao IPv6. Públicos são roteáveis na internet; privados só existem em LANs.</p>
<h2>Faixas especiais que você precisa reconhecer de olho</h2>
<ul>
<li><strong>Privadas:</strong> <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code> (172.16 a 172.31) e <code>192.168.0.0/16</code> — não roteáveis na internet.</li>
<li><strong>Loopback:</strong> <code>127.0.0.0/8</code>, consagrado como <code>127.0.0.1</code> — "este computador", sem sair da máquina.</li>
<li><strong>Link-local/APIPA:</strong> <code>169.254.0.0/16</code> — autoconfigurado quando o DHCP falha; sinal de rede quebrada.</li>
<li><strong>Broadcast:</strong> último endereço da sub-rede (ex.: <code>192.168.1.255</code> num /24) — fala com todos de uma vez.</li>
</ul>
<p>Ver <code>169.254.x.x</code> no <code>ipconfig</code> é a luz de reserva do painel: a máquina tentou falar e ninguém respondeu. Já <code>127.0.0.1</code> confirma a pilha TCP/IP local viva, antes de suspeitar de cabos e provedores.</p>
<h2>Máscara, CIDR e sub-redes: dividir para organizar</h2>
<p>Um IP sozinho diz quem é o dispositivo; a <strong>máscara</strong> diz onde ele está: quantos bits identificam a rede e quantos sobram para os hosts. Na notação CIDR, <code>/24</code> significa 24 bits de rede e 8 de host — máscara 255.255.255.0 —, com 256 endereços, dos quais dois são reservados (o endereço da rede e o de broadcast), restando 254 hosts utilizáveis. Dividir uma rede grande em sub-redes menores reduz broadcast, organiza departamentos e permite regras de segurança diferentes por trecho.</p>
<pre>IP:        192.168.1.10
Máscara:   255.255.255.0   (/24)
Rede:      192.168.1.0     (início da sub-rede, não atribuível)
Broadcast: 192.168.1.255   (fala com todos da sub-rede)
Gateway:   192.168.1.1     (roteador, porta de saída da LAN)</pre>
<p>O cálculo é uma operação AND bit a bit entre IP e máscara para achar a rede, e negar a máscara para achar o broadcast. Com /26 sobram 6 bits de host (64 endereços, 62 úteis); com /30, apenas 2 hosts úteis, modelo clássico de enlace ponto a ponto. Saber trocar entre CIDR e quantidade de hosts sem calculadora apressada é habilidade de entrevista e de plantão 3h da manhã.</p>
<h2>IPv6: 128 bits e o fim da escassez</h2>
<p>O IPv6 usa 128 bits em oito grupos hexadecimais de quatro dígitos: <code>2001:0db8:85a3:0000:0000:8a2e:0370:7334</code>. O total de endereços é 2 elevado a 128, cerca de 340 undecilhões — número tão grande que a escassez deixa de ser preocupação de engenharia. Zeros à esquerda podem ser omitidos e sequências de zeros colapsam uma única vez em <code>::</code>, então o exemplo acima reduz-se a <code>2001:db8:85a3::8a2e:370:7334</code>. Endereços começando por <code>fe80:</code> são link-local, válidos só no segmento; os globais começam tipicamente por <code>2</code> ou <code>3</code>.</p>
<pre># Veja seus endereços IPv4 e IPv6 reais
ipconfig

# Teste o loopback IPv6 (sempre ::1)
ping ::1

# Linux: endereço e prefixo IPv6 de cada interface
ip -6 addr show</pre>
<p>No IPv6 não há NAT obrigatório nem broadcast clássico: cada dispositivo pode ter endereço global único, e a descoberta usa multicast direcionado. A transição é gradual porque os protocolos não conversam diretamente entre si.</p>
<h2>NAT e DHCP: os dois trabalhadores invisíveis da sua casa</h2>
<p>Seu roteador tem um IP público (ou um compartilhado pelo provedor, no CGNAT) e distribui IPs privados. O <strong>NAT</strong> traduz endereços e portas mantendo uma tabela de sessões: por isso milhares de clientes funcionam atrás de um único IP público. Quem distribui os privados é o <strong>DHCP</strong>: IP, máscara, gateway e DNS como empréstimo renovável.</p>
<div class="tip">💡 <code>192.168.0.1</code> ou <code>192.168.1.1</code>? Quase todo roteador residencial usa um dos dois como gateway padrão. Se o navegador não abre a página de configuração, o primeiro passo é confirmar no <code>ipconfig</code> qual é o gateway real da sua interface.</div>
<pre># Renove o endereço DHCP e limpe o cache DNS (Windows)
ipconfig /release
ipconfig /renew
ipconfig /flushdns

# Exiba o lease completo recebido: IP, máscara, gateway, servidor DHCP
ipconfig /all</pre>
<div class="tip">⚠ Atribuir IP fixo igual ao de outra máquina na mesma sub-rede causa conflito de IP: a conexão pisca, cai e volta para os dois lados. Sempre reserve faixas para IPs fixos fora do pool DHCP do roteador.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Para a rede <code>192.168.1.0/24</code>, calcule rede, broadcast e número de hosts úteis; repita para <code>10.0.0.0/26</code> e explique a diferença de escala.</li>
<li>Localize seu IPv4, máscara, gateway e servidores DHCP/DNS com <code>ipconfig /all</code> e classifique seu endereço como público, privado, loopback ou APIPA.</li>
<li>Escreva o endereço IPv6 <code>2001:0db8:0000:0000:0000:ff00:0042:8329</code> na forma comprimida, justificando cada regra de compressão aplicada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>IPv4 tem 32 bits (4,3 bilhões de endereços) e se esgotou; IPv6 tem 128 bits e resolve a escassez definitivamente.</li>
<li>Faixas privadas (10/8, 172.16/12, 192.168/16) só existem em LANs; 127.0.0.1 é loopback; 169.254.x.x denuncia falha de DHCP.</li>
<li>Máscara/CIDR divide rede e hosts: um /24 tem 254 hosts úteis; rede e broadcast são reservados.</li>
<li>Gateway é o endereço do roteador dentro da sub-rede, a porta de saída para outras redes.</li>
<li>NAT traduz IPs e portas privados para o IP público do roteador, compartilhando um único endereço público.</li>
<li>DHCP distribui IP, máscara, gateway e DNS automaticamente — e IPs fixos devem ficar fora do pool dele.</li>
</ul>`,

'rd-4': `<p><strong>Nesta aula, você vai aprender</strong> a diferença entre TCP e UDP na camada de transporte, o handshake de três vias, confiabilidade, ordem e retransmissão versus velocidade sem garantia, as portas que identificam cada aplicação e a janela de congestionamento. Isso importa porque escolher o protocolo errado — download lento em tempo real ou áudio picotado em arquivo — é um erro de projeto que nenhuma otimização posterior resolve barato.</p>
<h2>O IP entrega pacotes; o transporte entrega à aplicação certa</h2>
<p>O endereço IP leva o pacote até a máquina certa, mas uma máquina roda dezenas de programas ao mesmo tempo: navegador, e-mail, jogo, chamadas. As <strong>portas</strong> são os apartamentos dentro do prédio: o IP é o endereço da rua, a porta é o número do apartamento. A camada de transporte usa portas de origem e destino para multiplexar fluxos simultâneos e decide o contrato de entrega: garantido e ordenado (TCP) ou rápido e best-effort (UDP). Analogia útil: TCP é carta registrada com aviso de recebimento; UDP é panfleto jogado da janela — chega mais rápido, mas ninguém assina nada.</p>
<pre># Portas bem conhecidas no seu sistema
# 22 SSH | 25/587 SMTP | 53 DNS | 80 HTTP | 443 HTTPS | 3389 RDP
# UDP: 53 DNS, 123 NTP, 500/4500 VPN, voz e jogos online

# No Windows, veja quem escuta cada porta UDP e TCP
netstat -ano | findstr LISTENING</pre>
<h2>TCP: confiável, ordenado e um pouco mais lento</h2>
<p>O <strong>TCP</strong> (<em>Transmission Control Protocol</em>) estabelece conexão antes de enviar dados, num aperto de mão de três vias: o cliente manda <strong>SYN</strong>, o servidor responde <strong>SYN-ACK</strong> e o cliente confirma com <strong>ACK</strong>. A partir daí, cada byte recebe número de sequência; o receptor confirma o que recebeu (ACKs cumulativos) e o emissor retransmite o que se perdeu. Na prática, isso garante três propriedades que UDP não promete: entrega, ordem e ausência de duplicatas visíveis para a aplicação.</p>
<pre>Cliente → Servidor: SYN        (quero abrir conexão, minha sequência é x)
Servidor → Cliente: SYN-ACK    (aceito, minha sequência é y)
Cliente → Servidor: ACK        (perfeito, conexão estabelecida!)</pre>
<p>Esse rigor custa latência de handshake, cabeçalhos maiores e controles de fluxo e de congestionamento. Em troca, a aplicação recebe um fluxo contínuo e ordenado: perfeito para web (HTTP/HTTPS clássico), e-mail, arquivos, SSH e banco de dados. Pacote perdido é reenviado antes de a aplicação ver qualquer buraco.</p>
<h2>UDP: dispare, não espere, não reenvie</h2>
<p>O <strong>UDP</strong> (<em>User Datagram Protocol</em>) não abre conexão, não numera sequências para retransmitir e não confirma recebimento: cada datagrama sai com um cabeçalho mínimo (portas e checksum simples) e segue sozinho. É <strong>rápido</strong> justamente porque abre mão do controle. Se um datagrama se perde, a aplicação decide o que fazer: ignorar, pedir outro, ou tratar como irrelevante.</p>
<p>Essa troca faz sentido quando dado velho é pior que dado perdido. Numa chamada de voz (VoIP), reenviar um pacote de áudio atrasado de 300 ms só piora a conversa; melhor seguir. Em streaming ao vivo e jogos, a posição mais recente do jogador importa mais que a sequência completa; em DNS, uma consulta pequena cabe num datagrama só e, se falhar, basta repetir a pergunta. Protocolos modernos como QUIC (HTTP/3) rodam sobre UDP justamente para reconstruir confiabilidade com mais agilidade e sem o custo do handshake TCP clássico.</p>
<pre># Teste de latência percebida: a qualidade depende do protocolo da aplicação
ping 8.8.8.8

# Veja conexões TCP estabelecidas e o processo dono de cada porta
netstat -ano | findstr ESTABLISHED

# Linux: UDP escutando e TCP estabelecidas numa linha só
ss -tulpn</pre>
<h2>Portas: o mapa de serviços da rede</h2>
<p>Portas de 0 a 1023 são privilegiadas e associadas a serviços padrão; de 1024 a 49151 são registradas; acima disso, efêmeras escolhidas pelo cliente. Saber o mapa básico acelera qualquer leitura de <code>netstat</code>: 22 SSH, 25 e 587 SMTP (envio de e-mail), 53 DNS, 80 HTTP, 443 HTTPS, 993 IMAPS, 3306 MySQL, 5432 PostgreSQL, 3389 RDP do Windows.</p>
<pre>22    SSH (acesso remoto seguro)
25/587 SMTP (envio de e-mail) e 993 IMAPS (leitura segura)
53    DNS (nomes em IPs)
80    HTTP (web sem criptografia) | 443 HTTPS (web com TLS)
3306  MySQL | 5432 PostgreSQL | 3389 RDP | 5060 SIP (voz)</pre>
<p>Um firewall olha exatamente para essa tupla — IP de origem, IP de destino, porta e protocolo — ao permitir ou bloquear. Fechar uma porta significa deixar de escutar nela; abrir significa anunciar ao mundo, ou à sua rede, que um programa espera conexões ali. Guardar essa responsabilidade é o tema central da aula de redes seguras.</p>
<h2>Como escolher: a pergunta certa antes do protocolo</h2>
<p>A regra prática permanece: <strong>TCP quando a chegada importa; UDP quando a velocidade importa</strong>. Streaming de vídeo sob demanda tolera buffers e usa TCP; ao vivo de baixíssima latência prefere UDP com adaptatividade. Download de arquivo jamais usa UDP puro sem camada de confiabilidade por cima, enquanto telemetria de sensores pode descartar pacotes antigos sem drama. Em entrevistas, a resposta completa menciona handshake, retransmissão, ordem, controle de fluxo e de congestionamento — não apenas "TCP é confiável".</p>
<div class="tip">💡 Streaming tolera perda e download não: por isso vídeo ao vivo usa UDP e transferência de arquivo usa TCP. Se a pergunta for "perder um pacote quebra tudo?", a resposta indica o protocolo.</div>
<div class="tip">⚠ Não confunda "TCP é confiável" com "TCP é rápido": o handshake e as retransmissões custam tempo. Em tempo real, insistir em reenviar dado velho piora a experiência — prefira UDP com descartes bem pensados.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Explique o handshake de três vias em três frases, dizendo qual campo (SYN, ACK, número de sequência) cada mensagem carrega e por que dois passos não bastariam.</li>
<li>Classifique em TCP ou UDP justificando: download de ISO de 4 GB, chamada de voz, consulta DNS, jogo online em tempo real e envio de e-mail.</li>
<li>Execute <code>netstat -ano</code>, identifique três portas em LISTENING, descubra o processo dono de cada uma e anote o serviço correspondente.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>IP entrega à máquina; a porta entrega ao programa certo dentro dela.</li>
<li>TCP abre conexão com handshake SYN, SYN-ACK e ACK, e garante entrega ordenada com retransmissão.</li>
<li>UDP não abre conexão nem retransmite: rápido, leve e adequado a tempo real e consultas curtas.</li>
<li>Portas padrão: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 587 SMTP, 3306/5432 bancos de dados.</li>
<li>TCP paga latência e cabeçalho pelo rigor; UDP transfere a responsabilidade de confiabilidade à aplicação.</li>
<li>Regra de escolha: chegada importa, TCP; velocidade e frescor importam, UDP.</li>
</ul>`,

'rd-5': `<p><strong>Nesta aula, você vai aprender</strong> como o DNS traduz nomes em endereços IP por meio de resolução recursiva com cache e TTL, como funcionam requisições HTTP, métodos e códigos de status, e por que HTTPS (HTTP mais TLS com certificados) tornou-se o padrão obrigatório da web. Isso importa porque "o site não abre" é, na maioria das vezes, uma falha em uma dessas três etapas — nome, rota ou aplicação — e cada uma tem sintoma e conserto próprios.</p>
<h2>DNS: a agenda telefônica da internet</h2>
<p>Ninguém memoriza sequências de números para visitar sites. O <strong>DNS</strong> (<em>Domain Name System</em>) traduz nomes legíveis em IPs: quando você digita um endereço, o navegador pergunta ao sistema, que pergunta a um servidor resolver, tipicamente o do seu provedor ou um público como 8.8.8.8. Só depois da resposta é que a conexão TCP ou QUIC começa a partir para o endereço descoberto.</p>
<pre># Consulte o DNS diretamente
nslookup google.com

# Veja todos os tipos de registro mais comuns de um domínio
nslookup -type=ANY exemplo.com

# Linux/macOS com dig: resposta completa, TTL e servidor usado
dig google.com +short</pre>
<p>Registros DNS importantes: <strong>A</strong> mapeia nome para IPv4; <strong>AAAA</strong> para IPv6; <strong>CNAME</strong> cria apelido apontando para outro nome; <strong>MX</strong> indica servidores de e-mail do domínio; <strong>TXT</strong> guarda textos de verificação e políticas como SPF e DKIM; <strong>NS</strong> delega a zona aos servidores autoritativos. Um erro de MX derruba o e-mail sem tocar no site — mais um caso em que saber o mapa evita culpar a camada errada.</p>
<h2>Resolução recursiva e TTL: onde o cache mora</h2>
<ol>
<li>O navegador consulta seu próprio cache e o cache do sistema operacional.</li>
<li>Sem resposta, pergunta ao resolver recursivo (ISP ou DNS público).</li>
<li>O resolver, se também não tiver em cache, pergunta às raízes (<em>root servers</em>).</li>
<li>A raiz aponta para o servidor do TLD (<code>.com</code>, <code>.br</code>); este aponta para o autoritativo do domínio.</li>
<li>O autoritativo responde o IP com um <strong>TTL</strong>, e cada cache intermediário respeita esse tempo antes de perguntar de novo.</li>
</ol>
<p>O TTL equilibra frescor e carga: TTL alto reduz consultas, mas atrasa mudanças; TTL baixo permite migração rápida, mas martela os servidores. É por isso que, após trocar o IP de um site, parte do mundo enxerga o novo endereço antes — exatamente como manda o TTL antigo. Limpar o cache local com <code>ipconfig /flushdns</code> resolve apenas a máquina atual, não o cache global.</p>
<pre># Limpe o cache DNS local após uma mudança de IP (Windows)
ipconfig /flushdns

# Teste se o nome resolve pelo resolver público (DNS vira camada isolável)
nslookup www.google.com 8.8.8.8</pre>
<h2>HTTP: requisições, métodos e status</h2>
<p>Com o IP em mãos, o navegador fala <strong>HTTP</strong>: um protocolo texto-base de pedido e resposta sobre uma conexão. O método diz a intenção: <code>GET</code> lê, <code>POST</code> envia e cria, <code>PUT</code>/<code>PATCH</code> atualizam, <code>DELETE</code> remove. Cabeçalhos carregam idioma, tipo de conteúdo, cookies e autenticação; o corpo carrega os dados quando aplicável.</p>
<pre>GET /index.html HTTP/1.1     → pedir uma página (sem corpo)
POST /login HTTP/1.1          → enviar credenciais (com corpo)

200 OK                        → sucesso
301/302                       → redirecionamento permanente/temporário
400 Bad Request               → pedido mal formado
401/403                       → sem autenticação / sem permissão
404 Not Found                 → recurso não existe
500 Internal Server Error     → erro do servidor
502/503                       → gateway ruim / serviço indisponível</pre>
<p>Os códigos formam famílias lógicas: 2xx sucesso, 3xx redireciona (o cliente deve seguir o <code>Location</code>), 4xx erro do cliente, 5xx erro do servidor. Ler o status certo encurta diagnósticos: 404 não é "site fora do ar", é "endereço de recurso inexistente"; 503 com DNS resolvendo indica backend sobrecarregado ou em manutenção.</p>
<h2>HTTPS: HTTP envolto por TLS</h2>
<p>O <strong>HTTPS</strong> é HTTP mais <strong>TLS</strong>: antes de qualquer dado útil, cliente e servidor negociam chaves, autenticam o servidor por <strong>certificado digital</strong> emitido por uma autoridade confiável e passam a cifrar tudo com criptografia simétrica rápida. Quem estiver no meio — Wi-Fi de café, provedor — enxerga apenas metadados e volumes, não senhas, cartões nem mensagens.</p>
<pre># Inspecione status, cabeçalhos e certificado pelo terminal
curl -I https://www.google.com

# Modo verboso: mostre apenas o resumo da negociação TLS
curl -v https://www.google.com -o NUL</pre>
<p>O cadeado na barra do navegador significa HTTPS ativo e certificado válido para aquele domínio. Certificado vencido, nome diferente do domínio ou cadeia não confiável disparam avisos que não devem ser contornados com "avançar mesmo assim" em nenhum site que peça senha ou dados de pagamento.</p>
<div class="tip">💡 Verifique o cadeado do navegador: HTTPS ativo significa conexão cifrada e servidor autenticado. Em HTTP puro, qualquer intermediário na rota pode ler e até modificar o que trafega.</div>
<div class="tip">⚠ Sintoma clássico de DNS quebrado: <code>ping 8.8.8.8</code> responde (a internet alcança), mas <code>ping google.com</code> falha por nome não resolvido. Nesse caso o reparo é no resolver/DNS — trocar para 8.8.8.8 ou 1.1.1.1 confirma em segundos.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Use <code>nslookup</code> e <code>dig</code> para listar registros A, AAAA, MX e NS de um domínio real e explique a função de cada um em uma frase.</li>
<li>Com <code>curl -I</code>, abra um site e um endereço inexistente; anote os códigos de status e classifique cada um pela família (2xx, 4xx, 5xx).</li>
<li>Descreva, em ordem, a jornada completa ao digitar um endereço novo: DNS recursivo com cache e TTL, conexão, TLS e pedido HTTP.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>DNS traduz nomes em IPs via caches, resolver recursivo, raízes, TLD e autoritativo, respeitando o TTL.</li>
<li>Registros A, AAAA, CNAME, MX, TXT e NS servem a web, IPv6, apelidos, e-mail, verificação e delegação.</li>
<li>HTTP usa métodos (GET, POST, PUT, DELETE) e status em famílias 2xx, 3xx, 4xx e 5xx para descrever o desfecho.</li>
<li>HTTPS adiciona TLS: servidor autenticado por certificado e tráfego cifrado de ponta a ponta.</li>
<li>Ping por IP funcionando com ping por nome falhando é assinatura quase certa de problema de DNS.</li>
<li><code>curl -I</code> e <code>curl -v</code> enxergam status, cabeçalhos e negociação TLS sem abrir o navegador.</li>
</ul>`,

'rd-6': `<p><strong>Nesta aula, você vai aprender</strong> a caixa de ferramentas de diagnóstico de redes — <code>ping</code>, <code>ipconfig</code>, <code>nslookup</code>, <code>tracert</code>, <code>netstat</code>, <code>curl</code> — e um método em camadas para resolver "sem internet" sem chutar. Isso importa porque suporte e engenharia de redes se pagam exatamente aqui: transformar um sintoma vago ("a internet caiu") em uma camada culpada, com um comando que a incrimina.</p>
<h2>Pense em camadas, teste de baixo para cima</h2>
<p>Analogia de encanamento: antes de trocar a torneira, confirme se chega água da rua, se a tubulação passa pelo apartamento e se o registro está aberto. Em rede, a ordem é idêntica: pilha TCP/IP local (loopback), rede local (gateway), saída para a internet (um IP público), nome (DNS) e aplicação (HTTP cabendo no navegador). Cada teste que passa elimina um andar inteiro de suspeitos; cada teste que falha aponta o andar do problema.</p>
<pre># Nível 1: a pilha TCP/IP desta máquina responde?
ping 127.0.0.1

# Nível 2: a rede local até o roteador responde?
ping 192.168.1.1

# Nível 3: destino público por IP (sem DNS envolvido)
ping 8.8.8.8

# Nível 4: o mesmo destino pelo nome (DNS funcionando?)
ping google.com</pre>
<p>Se o nível 2 falha, o problema é físico ou de LAN: cabo, Wi-Fi associado, IP errado, roteador desligado. Se 2 passa e 3 falha, a LAN está viva mas a saída WAN caiu — modem, link do provedor ou rota do roteador. Se 3 passa e 4 falha, a internet alcança por IP e o defeito é DNS puro. Se os quatro passam e o navegador falha, suba para a aplicação: proxy, certificado, antivírus com filtro ou serviço remoto específico.</p>
<h2>Os comandos essenciais, um a um</h2>
<p><code>ping</code> envia ICMP à máquina certa e mede latência e perda; na primeira linha das respostas você lê o IP destino real. <code>ipconfig</code> (Windows) ou <code>ip a</code> (Linux) mostra IP, máscara, gateway e DNS atual — incluindo o temido 169.254.x.x de falha DHCP. <code>nslookup</code> pergunta diretamente ao DNS e revela qual servidor respondeu.</p>
<pre>ping google.com
tracert google.com

ipconfig /all
nslookup google.com

netstat -an
netstat -ano | findstr 443</pre>
<p><code>tracert</code> (Windows) ou <code>traceroute</code> (Linux) revela cada salto até o destino: um asterisco persistente num salto intermediário pode ser apenas um roteador que ignora ICMP, mas um corte total a partir de um salto descreve onde o caminho morreu. <code>netstat</code> lista conexões e portas escutando; a flag <code>-o</code> acrescenta o PID para casar porta com processo, e o <code>findstr</code> filtra sem precisar pagar a lista inteira.</p>
<h2>Conectividade medida: ping, curl e o navegador</h2>
<p>Latência se lê no ping em milissegundos: LAN saudável responde em 1–5 ms; um servidor nacional, dezenas de ms; intercontinental, acima de 100 ms. Perda de pacotes no meio de uma sequência estável indica congestionamento ou link ruim, não "lentidão de computador". Já <code>curl</code> testa a aplicação com precisão cirúrgica: status, cabeçalhos, redirecionamentos e tempo de cada fase, sem o ruído visual do navegador.</p>
<pre># Latência e perda até um destino por nome
ping -n 10 google.com

# HTTP cru: status e cabeçalhos de resposta, sem baixar o corpo
curl -I https://www.google.com

# Tempo por fase: DNS, conexão, TLS e primeiro byte
curl -o NUL -s -w "dns=%{time_namelookup} connect=%{time_connect} tls=%{time_appconnect} ttfb=%{time_starttransfer}\n" https://www.google.com</pre>
<p>No navegador, o painel <strong>F12, aba Network</strong>, mostra requisição a requisição: URL, método, status, tamanho e tempos. É o mesmo espírito do <code>curl</code>, porém com o contexto da página. Quando usuário e suporte enxergam o mesmo status 502 ou o mesmo erro de certificado, a discussão troca de achismo para evidência.</p>
<h2>Escuta local: portas, processos e tabela ARP</h2>
<p>Diagnosticar a máquina dos outros exige diagnosticar a sua escuta. <code>netstat -ano</code> mostra quem escuta em cada porta IPv4; no Linux, <code>ss -tulpn</code> faz o mesmo com colunas mais limpas. A tabela ARP (<code>arp -a</code>) traduz IPs locais em endereços MAC recentes — útil para confirmar se o gateway responde na camada de enlace. <code>ipconfig /flushdns</code> limpa o cache de nomes quando uma mudança de DNS tarda a aparecer.</p>
<pre># Quem escuta o quê, com o processo dono (Windows)
netstat -ano | findstr LISTENING

# Linux: escuta TCP/UDP com processo
ss -tulpn

# Cache ARP e limpeza de DNS local
arp -a
ipconfig /flushdns</pre>
<h2>Quando escalar: Wireshark e a leitura fina</h2>
<p>Acima do ping mora a captura de pacotes. O <strong>Wireshark</strong> registra e disseca quadros em cada camada: você vê SYNs perdidos, retransmissões TCP, respostas DNS erradas e certificados problemáticos. É nível profissional de investigação, reservado aos casos em que os comandos simples já eliminaram o óbvio. A regra continua sendo a mesma: ferramenta poderosa depois da hipótese certa, não antes dela.</p>
<div class="tip">💡 Aprender a diagnosticar em camadas — físico, rede local, internet, DNS, aplicação — economiza horas do ciclo "reinicia e reza". Anote qual nível falhou: é a diferença entre um relato inútil e um chamado acionável.</div>
<div class="tip">⚠ Um salto com asteriscos no <code>tracert</code> não prova falha: muitos roteadores ignoram ICMP propositalmente. Falha convincente é o caminho morrer <em>e</em> o destino nunca responder, não um salto mudo no meio.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Execute a escada de quatro níveis (127.0.0.1, gateway, 8.8.8.8, google.com) e registre latência de cada um, explicando o que cada sucesso elimina de suspeita.</li>
<li>Liste o que escuta na sua máquina com <code>netstat -ano | findstr LISTENING</code> e identifique o processo de duas portas desconhecidas.</li>
<li>Use <code>curl -I</code> contra um site e contra um endereço inexistente; compare status e cabeçalhos e conclua em qual camada cada caso vive.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Diagnóstico eficiente testa de baixo para cima: loopback, LAN, IP público, DNS e, por último, aplicação.</li>
<li><code>ping</code> mede latência e perda; <code>ipconfig</code> revela IP, máscara, gateway e o 169.254.x.x de DHCP falho.</li>
<li><code>nslookup</code> isola o DNS; <code>tracert</code> mostra os saltos até o destino e onde o caminho morre.</li>
<li><code>netstat -ano</code> casa portas escutando com processos donos via PID.</li>
<li><code>curl -I</code> e tempos por fase testam HTTP/TLS sem navegador; F12 Network mostra o mesmo com contexto.</li>
<li>Wireshark é o nível profissional: captura e disseca pacotes quando os comandos simples já eliminaram o óbvio.</li>
</ul>`,

'cb-1': `<p><strong>Nesta aula, você vai aprender</strong> os fundamentos da segurança da informação: a tríade CIA (confidencialidade, integridade e disponibilidade), as ameaças mais comuns — malware, phishing, engenharia social, intermediário e força bruta — e os princípios de menor privilégio, defesa em profundidade e confiança zero. Isso importa porque toda decisão de segurança, do antivírus doméstico ao pentest corporativo, é uma negociação explícita entre essas três letras e um orçamento de risco.</p>
<h2>O tripé CIA: o que significa "seguro"</h2>
<p>Segurança da informação protege três atributos. <strong>Confidencialidade</strong>: só pessoas autorizadas leem — senhas cifradas, permissões de arquivo, criptografia em trânsito. <strong>Integridade</strong>: os dados não foram alterados sem detecção — hashes de arquivos, assinaturas digitais, controles de versão. <strong>Disponibilidade</strong>: o sistema funciona quando precisa — backups, redundância, proteção contra negação de serviço.</p>
<p>Analogia de cofre com três fechaduras diferentes: confidencialidade é ninguém ver o que está dentro; integridade é você perceber se alguém mexeu nas dobradiças; disponibilidade é a porta abrir rápido quando você chega com a chave. Um ransomware viola sobretudo a disponibilidade (e extorque pela confidencialidade); uma fraude bancária viola integridade (valores alterados); um vazamento viola confidencialidade. Classificar o incidente nessa tríade organiza a resposta inteira.</p>
<h2>Ameaças comuns e como elas se manifestam</h2>
<ul>
<li><strong>Malware:</strong> família ampla — vírus que se anexa a arquivos, ransomware que cifra e pede resgate, spyware que espiona, trojan que finge ser legítimo.</li>
<li><strong>Phishing:</strong> mensagem falsa (e-mail, SMS, WhatsApp) que imita marca confiável e empurra a vítima a entregar credenciais num site clonado.</li>
<li><strong>Engenharia social:</strong> manipulação de pessoas, não de sistemas — a ligação do "suporte" pedindo o código recebido por SMS.</li>
<li><strong>MITM</strong> (<em>man-in-the-middle</em>): interceptação entre duas pontas, clássica em Wi-Fi aberto sem VPN.</li>
<li><strong>Força bruta:</strong> testar milhões de combinações contra login exposto, viável quando a senha é fraca e o sistema não limita tentativas.</li>
</ul>
<pre># Verifique a integridade de um arquivo seu com hash (laboratório local)
Get-FileHash .\relatorio.pdf -Algorithm SHA256

# Linux: o mesmo hash, pronto para comparar depois de uma cópia
sha256sum relatorio.pdf

# Save o hash esperado num .sha256 e confira com um comando só
sha256sum -c relatorio.pdf.sha256</pre>
<p>Repare na estratégia defensiva embutida no exercício: um hash guardado separadamente permite detectar adulteração <em>depois</em> do fato. Confidencialidade sem integridade é um cofre com janela: ninguém lê, mas qualquer um troca o conteúdo.</p>
<h2>Princípios de defesa que envelhecem bem</h2>
<p>O <strong>menor privilégio</strong> manda que cada usuário e programa acesse somente o estritamente necessário: o estagiário não precisa de admin do banco, e o serviço de impressão não precisa ler o folha de pagamento. A <strong>defesa em profundidade</strong> empilha camadas independentes — firewall, atualização, antivírus, backup testado, autenticação forte — de modo que falhar uma não derruba o prédio. O <strong>Zero Trust</strong> resume a postura moderna: nunca confie pela posição na rede; sempre verifique identidade, dispositivo e contexto a cada acesso.</p>
<pre># Veja permissões efetivas de uma pasta importante (menor privilégio em ação)
icacls C:\dados

# Linux: dono, grupo e bits de permissão de cada arquivo
ls -l

# Quem está escutando na sua máquina agora (superfície de ataque local)
netstat -ano | findstr LISTENING</pre>
<pre># Auditoria básica do SEU sistema (inventário antes de endurecer)
Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled

# Perfis ativos do firewall do Windows
netsh advfirewall show currentprofile

# Linux: atualizações de segurança pendentes, sem instalar nada
apt list --upgradable 2>/dev/null | head -20</pre>
<h2>Atacante e defensor: lados do mesmo conhecimento</h2>
<p>Um <strong>hacking ético</strong> (<em>white hat</em>) testa sistemas com autorização formal para encontrar falhas antes dos criminosos e documentá-las com evidências. Testes de penetração (<em>pentest</em>) e programas de recompensa por falhas (<em>bug bounty</em>) são profissões reais e bem pagas, com escopo, janela de teste e relatório como produtos. A diferença entre o pentester e o invasor não é a técnica — é a autorização por escrito, a ausência de dano e a obrigação de revelar ao dono.</p>
<p>No Brasil, invadir dispositivo ou sistema alheio sem autorização é crime (art. 154-A do Código Penal, além de sanções civis e trabalhistas), e a Lei 13.303 trata de segurança em estatais e empresas públicas. A lição prática: laboratório próprio ou ambiente contratado, nunca "rapidinho no site do vizinho". Essa fronteira também protege sua carreira: um portfólio de labs éticos vale mais que qualquer façanha sem permissão.</p>
<div class="tip">💡 Pense ataque e defesa como dois lados da mesma equação: cada técnica ofensiva conhecida vira um controle defensivo correspondente — hash para integridade, mínimo privilégio para contenção, backup testado para ransomware.</div>
<div class="tip">⚠ Nunca teste segurança em sistemas sem autorização por escrito. Conhecimento sem ética vira processo criminal: pratique apenas no seu laboratório, em VM própria ou em plataformas com escopo explicitamente liberado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Para um cenário de ransomware numa clínica, classifique o dano na tríade CIA e proponha um controle para cada letra violada.</li>
<li>Gere o SHA-256 de um arquivo seu, altere uma cópia com um caractere a mais e mostre como a detecção de integridade funciona na prática.</li>
<li>Audite sua máquina com <code>netstat -ano | findstr LISTENING</code> e liste quais portas escutam desnecessariamente para o seu uso.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Segurança protege confidencialidade (leitura autorizada), integridade (sem alterações) e disponibilidade.</li>
<li>Ameaças centrais: malware diverso, phishing, engenharia social, MITM e força bruta contra senhas fracas.</li>
<li>Menor privilégio limita dano; defesa em profundidade empilha controles; Zero Trust verifica sempre.</li>
<li>Hashes locais detectam adulteração de arquivos comparando antes e depois.</li>
<li>Hacker ético e invasor usam técnicas parecidas: o que separa um do outro é autorização escrita e relatório.</li>
<li>No Brasil, invasão não autorizada é crime: treine em laboratório próprio, VM ou plataforma com escopo liberado.</li>
</ul>`,

'cb-2': `<p><strong>Nesta aula, você vai aprender</strong> criptografia de ponta a ponta conceitual: hashes irreversíveis, cifras simétricas rápidas, cifras assimétricas de chave pública e privada, e como o HTTPS combina as três para autenticar servidores e cifrar o tráfego. Isso importa porque senhas, PIX, blockchain e toda a navegação com cadeado dependem dessas quatro peças — e confundi-las é a origem de metade dos erros de segurança em código real.</p>
<h2>Para que serve: esconder, provar e autenticar</h2>
<p>Criptografia transforma texto legível (<em>plaintext</em>) em ilegível (<em>ciphertext</em>) sem a chave correta. Os serviços que ela presta são três: <strong>confidencialidade</strong> (ninguém lê), <strong>integridade</strong> (ninguém altera sem ser percebido) e <strong>autenticidade</strong> (prova quem enviou). HTTPS, senhas armazenadas, assinaturas digitais, PIX e blockchain são combinações diferentes dessas primitivas, não mágica nova a cada sistema.</p>
<pre># Hash SHA-256 de uma senha de exemplo e de um arquivo real
echo -n "123456" | openssl dgst -sha256

# No Windows PowerShell, o equivalente para um arquivo seu
Get-FileHash .\arquivo.pdf -Algorithm SHA256</pre>
<h2>Hash: função de mão única com efeito avalanche</h2>
<p>Um <strong>hash</strong> mapeia entrada de qualquer tamanho para uma impressão digital de tamanho fixo. Para "123456", o SHA-256 produz uma sequência longa e aparentemente aleatória; mudar <em>um</em> caractere muda o resultado inteiro — o chamado <strong>efeito avalanche</strong>. A operação é irreversível na prática: não existe caminho de volta do hash à senha original, apenas a tentativa de adivinhar a entrada e comparar hashes.</p>
<ul>
<li><strong>Irrreversível</strong> por construção matemática: só se testa palpite para frente.</li>
<li>Uso correto: verificar integridade de arquivos e guardar senhas (com salt e algoritmo lento, logo abaixo).</li>
<li>Blockchain usa hashes encadeados para tornar adulteração retroativa detectável.</li>
<li><strong>NUNCA</strong> use MD5 ou SHA-1 para proteger senhas novas: são rápidos demais e colisões/falhas já foram demonstradas.</li>
</ul>
<pre># MD5 e SHA-256 da MESMA entrada: veja como o "dedo" muda por completo
echo -n "123456" | openssl dgst -md5
echo -n "123456" | openssl dgst -sha256
echo -n "123457" | openssl dgst -sha256</pre>
<h2>Simétrica: uma chave, velocidade máxima</h2>
<p>Na cifra <strong>simétrica</strong>, a mesma chave cifra e decifra: <strong>AES-256</strong> é o padrão moderno, rápido em hardware e capaz de processar gigabytes por segundo. É o motor de discos criptografados, backups e da sessão real do HTTPS. O problema clássico é a distribuição: como entregar a mesma chave secreta a duas partes que nunca se encontraram, sem que um terceiro a roube no caminho?</p>
<p>Guardar senhas, atenção: hash rápido como SHA-256 sozinho é uma escolha ruim para senhas, porque o atacante testa bilhões de palpites por segundo em GPU. Para senhas, exigem-se algoritmos deliberadamente lentos e com <strong>salt</strong> único por senha — bcrypt, scrypt e Argon2id — tema que a aula de autenticação aprofunda.</p>
<pre># Gera 32 bytes aleatórios: o tamanho de uma chave AES-256
openssl rand -hex 32

# Cifre um arquivo de laboratório seu e decifre de volta
openssl enc -aes-256-cbc -salt -in segredo.txt -out segredo.enc
openssl enc -d -aes-256-cbc -in segredo.enc -out segredo.txt</pre>
<h2>Assimétrica: o cofre público e a chave que abre</h2>
<p>Na cifra <strong>assimétrica</strong>, existe um par matematicamente ligado: a <strong>pública</strong>, compartilhada com todos, fecha o cadeado; a <strong>privada</strong>, guardada só pelo dono, abre. <strong>RSA</strong> e <strong>ECC</strong> sustentam HTTPS, assinatura digital e o PIX. São operações pesadas, lentas demais para volumes grandes — por isso, na prática, assimétrica <em>transporta</em> a chave simétrica da sessão, que então carrega o tráfego inteiro.</p>
<pre># Gere um par RSA de laboratório e publique só a parte pública
openssl genrsa -out privada.pem 2048
openssl rsa -in privada.pem -pubout -out publica.pem

# Assine um arquivo e verifique depois com a chave pública
openssl dgst -sha256 -sign privada.pem -out assinatura.bin relatorio.txt
openssl dgst -sha256 -verify publica.pem -signature assinatura.bin relatorio.txt</pre>
<p>A assinatura inverte o uso: o dono cifra com a <strong>privada</strong> e qualquer pessoa verifica com a <strong>pública</strong>. Se a verificação passa, duas conclusões seguem: o conteúdo não foi alterado e quem assinou possuía a privada correspondente. É a base de certificados, atualizações de software confiáveis e documentos eletrônicos.</p>
<h2>HTTPS na prática: a combinação das três peças</h2>
<ol>
<li>Servidor apresenta um <strong>certificado digital</strong> contendo sua chave pública, assinado por uma autoridade confiável.</li>
<li>O navegador valida emissor, domínio e validade; se algo falha, ele avisa em vez de fingir segurança.</li>
<li>O navegador gera uma chave simétrica temporária da sessão, cifra-a com a pública do servidor e envia.</li>
<li>Só o servidor, com a privada, recupera essa chave; daí em diante, AES simétrico e rápido cifra toda a conversa.</li>
</ol>
<pre># Veja a negociação real registrada pelo curl
curl -v https://www.google.com -o NUL</pre>
<div class="tip">💡 Salt + bcrypt/Argon2 ao guardar senhas: o salt único derrota tabelas pré-computadas e o algoritmo lento derrota a força bruta — projete o armazenamento assumindo que o banco vai vazar um dia.</div>
<div class="tip">⚠ Nunca invente criptografia caseira nem reutilize chave privada vazada: implementações "próprias" de cifra quebram em silêncio. Use bibliotecas auditadas (OpenSSL, libsodium) e padrões atuais como AES-GCM e TLS 1.3.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule o SHA-256 de uma palavra e da mesma palavra com um caractere trocado; explique o efeito avalanche com os dois resultados lado a lado.</li>
<li>Cifre um arquivo seu com AES-256 via OpenSSL, apague o texto puro, decifre de volta e confirme a igualdade com um novo hash.</li>
<li>Descreva em quatro passos como o HTTPS usa certificado, chave pública e chave simétrica de sessão, indicando onde cada algoritmo entra.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Criptografia entrega confidencialidade, integridade e autenticidade combinando primitivas simples.</li>
<li>Hash é irreversível e sensível a qualquer mudança (avalanche); MD5/SHA-1 não servem para senhas novas.</li>
<li>Simétrica (AES-256) é rápida e ideal para volumes, mas exige distribuir a chave em segredo.</li>
<li>Assimétrica (RSA/ECC) resolve a distribuição com par pública/privada e sustenta assinaturas digitais.</li>
<li>O HTTPS usa assimétrica para trocar a chave simétrica da sessão e então cifra tudo rapidamente.</li>
<li>Senhas pedem bcrypt/Argon2 com salt único — lentidão proposital é a defesa, não um defeito.</li>
</ul>`,

'cb-3': `<p><strong>Nesta aula, você vai aprender</strong> o OWASP Top 10, o catálogo oficial das falhas web mais críticas: injeção de SQL, XSS, autenticação quebrada, controle de acesso falho, má configuração, desserialização insegura, componentes vulneráveis, log insuficiente, SSRF e clickjacking. Isso importa porque a imensa maioria dos vazamentos reais nasce de uma dessas dez portas abertas — e cada uma tem defesa conhecida, barata e testável em laboratório.</p>
<h2>O OWASP Top 10: o mapa oficial do risco web</h2>
<p>O OWASP (<em>Open Web Application Security Project</em>) publica periodicamente o ranking das vulnerabilidades web mais frequentes e impactantes. Conhecer o Top 10 é o equivalente a estudar o terreno antes da batalha: você sabe onde o inimigo costuma entrar e, sobretudo, onde a defesa costuma falhar por distração. As categorias mudam de edição para edição, mas os clássicos persistem porque têm causa raiz simples — confiar em entrada do usuário.</p>
<h2>1. Injection (injeção de SQL): a concatenação assassina</h2>
<pre>// Vulnerável (NUNCA faça isto):
"SELECT * FROM users WHERE user = '" + entrada + "' AND senha = '" + senha + "'"

// Ataque em laboratório local: entrada = ' OR '1'='1' --
-- SELECT * FROM users WHERE user = '' OR '1'='1' --' AND senha = '...'
-- → a condição vira sempre verdadeira: loga sem senha!

// Defesa: prepared statement (o banco separa código de dados)
cursor.execute("SELECT * FROM users WHERE user = ? AND senha = ?", (usuario, senha_hash))</pre>
<p>A injeção acontece quando dados do usuário são concatenados como se fossem código SQL. Com prepared statements (placeholders <code>?</code>), o banco compila a consulta uma vez e trata a entrada sempre como valor, jamais como instrução — a aspas vira apenas uma aspas. A mesma lógica vale para comandos de sistema e LDAP: <strong>nunca concatene entrada em comando</strong>.</p>
<h2>2. XSS: quando o navegador executa o atacante</h2>
<pre>&lt;!-- Ataque guardado em comentário de laboratório (DVWA) --&gt;
&lt;script&gt;alert(document.cookie)&lt;/script&gt;

&lt;!-- Defesa: escapar toda saída antes de embutir em HTML --&gt;
&lt;p&gt;Olá, &lt;?= htmlspecialchars($nome, ENT_QUOTES, 'UTF-8') ?&gt;&lt;/p&gt;</pre>
<p>No <strong>XSS</strong> (<em>Cross-Site Scripting</em>), o atacante injeta JavaScript que o navegador da vítima executa com as permissões do site legítimo: roubo de sessão, ações em nome da vítima, redirecionamentos. O XSS <em>armazenado</em> persiste no banco e atinge todos que virem a página; o <em>refletido</em> volta na resposta imediata de uma busca ou erro. A defesa central é escapar a saída conforme o contexto (HTML, atributo, JavaScript, URL são contextos diferentes) e aplicar uma <strong>Content-Security-Policy</strong> restritiva como segunda camada.</p>
<h2>3–5: autenticação, acesso IDOR e configuração insegura</h2>
<p><strong>Autenticação quebrada</strong> reúne senhas fracas ou reutilizadas, sessões previsíveis, recuperação de senha frouxa e ausência de limite de tentativas — como o clássico "admin/admin" de fábrica. <strong>Falhas de controle de acesso</strong> incluem o IDOR: trocar o id na URL (<code>/pedido/123</code> para <code>/pedido/124</code>) e enxergar o pedido de outra pessoa porque o servidor confiou no cliente. A defesa é autorização no servidor a cada recurso: "este usuário pode ver este pedido?".</p>
<p><strong>Configuração insegura</strong> cobre padrões de fábrica não alterados, serviços de debug ligados em produção, listagem de diretórios, mensagens de erro verbosas e portas de banco expostas à internet. Uma página de erro que revela stack trace e caminhos internos entrega ao atacante um mapa gratuito da sua arquitetura.</p>
<pre># Em laboratório LOCAL seu, liste cabeçalhos de segurança presentes/ausentes
curl -sI http://localhost:8000/

# Procure endpoints sensíveis expostos por engano (somente no seu app)
curl -s http://localhost:8000/.env</pre>
<h2>6–10: o resto do Top 10 que derruba empresa grande</h2>
<ul>
<li><strong>Componentes vulneráveis:</strong> biblioteca desatualizada com CVE pública explorável em massa — inventário de dependências e atualização contínua são obrigatórios.</li>
<li><strong>Desserialização insegura:</strong> confiar em objeto serializado vindo do cliente permite execução de código ao reconstruí-lo cegamente.</li>
<li><strong>Log e monitoramento insuficientes:</strong> invasão que dura meses porque ninguém registrou tentativas de login nem correlacionou alertas.</li>
<li><strong>SSRF</strong> (<em>Server-Side Request Forgery</em>): o servidor é induzido a chamar URLs internas (metadata de nuvem, serviços privados) como se fosse ele mesmo pedindo.</li>
<li><strong>Clickjacking:</strong> site malicioso embute o seu em transparência total e captura cliques para ações que a vítima não percebeu.</li>
</ul>
<p>Cada item tem o mesmo arco: causa raiz conhecida, exploração relativamente simples, defesa documentada e barata. O relatório de incidente pós-mortem quase sempre encontra não uma falha exótica de criptografia, mas um Top 10 ignorado — dependência vencida, log desligado, IDOR nunca testado.</p>
<div class="tip">🛡 Valide a <strong>entrada</strong> e escape a <strong>saída</strong>: essa é a regra número um da segurança web. Prepared statements contra injeção, escape contextual contra XSS e autorização no servidor contra IDOR são a fundação.</div>
<div class="tip">⚠ Teste tudo apenas no seu laboratório local (DVWA, app próprio, VM): payloads de injeção contra qualquer sistema de terceiros, mesmo "só para ver", configuram invasão ilegal.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva uma consulta concatenada insegura como prepared statement em qualquer linguagem e comente por que o payload <code>' OR '1'='1' --</code> deixa de funcionar.</li>
<li>Num laboratório local DVWA ou app próprio, demonstre um XSS armazenado e depois aplique escape de saída, registrando antes/depois.</li>
<li>Audite seu projeto: liste dependências com versão, cheque cabeçalhos com <code>curl -sI</code> e teste um IDOR trocando o id de um recurso seu.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O OWASP Top 10 cataloga as falhas web mais críticas e frequentes, com o arco comum de entrada confiável demais.</li>
<li>Injeção de SQL nasce de concatenar entrada como código; prepared statements separam código de dados.</li>
<li>XSS executa JavaScript da vítima; defesa é escape contextual de saída mais CSP restritiva.</li>
<li>Autenticação quebrada e IDOR liberam contas e dados de terceiros por confiança no cliente.</li>
<li>Má configuração, dependências vulneráveis, desserialização e log insuficiente sustentam invasões longas.</li>
<li>SSRF faz o servidor atacar a própria infraestrutura; clickjacking sequestra cliques embutindo o site.</li>
</ul>`,

'cb-4': `<p><strong>Nesta aula, você vai aprender</strong> como guardar senhas corretamente com algoritmos lentos e salt, os ataques a senhas (dicionário, força bruta, rainbow tables e credential stuffing), a autenticação multifator e o uso de gerenciadores e passkeys. Isso importa porque a senha continua sendo, empiricamente, o elo mais fraco — e o mais barato de fortalecer com decisões tomadas uma única vez no desenho do sistema.</p>
<h2>Como senhas devem morar no banco</h2>
<pre>ERRADO:  senha = "123456"              (texto puro: vazou, acabou)
RUIM:    hash = MD5("123456")           (rápido demais, quebrado)
BOM:     hash = bcrypt("123456")        (lento de propósito + salt único)
MELHOR:  hash = Argon2id("123456")      (estado da arte atual)</pre>
<p>Jamais armazene a senha original. Ao cadastrá-la, o servidor calcula um <strong>hash com salt</strong>: uma sequência aleatória única por senha, concatenada antes do hash, de modo que dois usuários com a mesma senha produzam hashes diferentes. No login, repete-se o cálculo com o salt guardado e comparam-se os resultados — a senha circula uma vez e nunca repousa em claro.</p>
<pre># Python real com bcrypt (pip install bcrypt)
import bcrypt

senha = "cavalo-bateria-grampo-correto".encode()
salt = bcrypt.gensalt(rounds=12)          # custo 12: lento de propósito
registrado = bcrypt.hashpw(senha, salt)   # guarde ESTE valor no banco

bcrypt.checkpw(b"tentativa-do-usuario", registrado)  # True ou False no login</pre>
<h2>Ataques a senhas: do dicionário ao vazamento em massa</h2>
<ul>
<li><strong>Dicionário:</strong> listas de senhas mais usadas (rockyou.txt tem bilhões de entradas reais vazadas) testadas em ordem de probabilidade.</li>
<li><strong>Força bruta:</strong> testar combinações sistemáticas; inviável contra senhas longas e hashes lentos, devastador contra senhas curtas e MD5.</li>
<li><strong>Rainbow tables:</strong> hashes pré-computados de dicionários inteiros; morrem com salt único por senha.</li>
<li><strong>Credential stuffing:</strong> usuário e senha vazados de um site são testados automaticamente em dezenas de outros, capturando quem reutiliza senha.</li>
</ul>
<pre># Entropia aproximada em bits: log2(combinacoes possiveis)
# "abcd1234" pequeno no alfabeto: quebra em minutos com GPU
# "cavalo-bateria-grampo-correto": 4 palavras -> espaco astronomico

# Gere uma senha aleatória longa para teste em laboratório
openssl rand -base64 24</pre>
<h2>MFA: o segundo fator que derruba 99% do automatizado</h2>
<p>A autenticação multifator combina tipos diferentes de prova: algo que você <strong>sabe</strong> (a senha), algo que você <strong>tem</strong> (aplicativo autenticador TOTP, chave física, celular) e algo que você <strong>é</strong> (impressão digital, face). Um atacante com a senha vazada ainda esbarra no segundo fator — razão pela qual adoção de MFA bloqueia a imensa maioria dos acessos automatizados e de credential stuffing.</p>
<p>Hierarquia prática de fatores modernos: <strong>passkeys/WebAuthn</strong> (chaves FIDO2 no dispositivo, resistentes a phishing porque vinculadas ao domínio) no topo; aplicativos TOTP no meio; SMS como último recurso, vulnerável a interceptação e troca de SIM. Códigos de recuperação devem ser gerados, guardados offline e tratados como senhas.</p>
<h2>Política forte sem guerra com o usuário</h2>
<p>Frases-senha (<em>passphrases</em>) vencem no critério que importa — entropia real: <code>"cavalo-bateria-grampo-correto"</code> tem quatro palavras raras somando dezenas de bits, é digitável e memorizável. Já <code>"P@ssw0rd1!"</code> troca letras por símbolos previsíveis, termina em padrão corporativo antigo e está no topo de todo dicionário de ataque. Regras sensatas modernas: mínimo de comprimento razoável, bloquear senhas já vazadas (listas públicas de referência), permitir gerenciadores e paste, e limitar tentativas online com espera crescente.</p>
<div class="tip">💡 Use um gerenciador (Bitwarden, KeePass, 1Password): senhas únicas e aleatórias por site, geradas pela máquina. Você decora apenas a senha mestra — o resto da higiene vira automática.</div>
<h2>Sinais de alerta no seu próprio sistema</h2>
<p>Se um login aceita tentativas ilimitadas por segundo, se a recuperação de senha revela parte da senha, se o banco guarda texto puro "temporariamente" há dois anos, o sistema está pedindo para aparecer no próximo vazamento. Auditar o próprio armazenamento — conferir se há coluna de senha legível, se o algoritmo é atual, se o custo do bcrypt está calibrado — é exercício de casa pago em entrevistas técnicas e em auditorias reais.</p>
<pre># Conferindo um banco SQLite de laboratório: qual é o formato guardado?
sqlite3 app.db "SELECT email, substr(senha_hash,1,7) FROM usuarios LIMIT 5;"
# Esperado: prefixos $2b$ (bcrypt) ou $argon2id$ — nunca a senha em claro</pre>
<div class="tip">⚠ Senha reutilizada significa que um vazamento derruba todas as suas contas: o credential stuffing automatiza exatamente essa economia do atacante. Unicidade por site + MFA é o pacote mínimo sério.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva o cadastro e o login de um usuário usando bcrypt em Python, imprimindo o hash salvo e provando que duas senhas iguais geram hashes diferentes.</li>
<li>Estime a entropia de <code>abcd1234</code>, <code>P@ssw0rd1!</code> e de uma passphrase de quatro palavras, justificando por que comprimento vence complexidade teatral.</li>
<li>Ative MFA com aplicativo autenticador em três contas suas e guarde os códigos de recuperação num gerenciador.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Senhas nunca repousam em claro: guardam-se hashes lentos com salt único (bcrypt, Argon2id).</li>
<li>Dicionário, força bruta, rainbow tables e credential stuffing exploram senhas curtas, rápidas e reutilizadas.</li>
<li>Salt único mata tabelas pré-computadas; lentidão proposital mata a taxa de palpites em GPU.</li>
<li>MFA combina saber, ter e ser; passkeys resistem a phishing melhor que TOTP, e SMS é o mais fraco.</li>
<li>Passphrases longas entregam entropia memorizável superior a símbolos decorativos previsíveis.</li>
<li>Gerenciador com senha única por site elimina o combustível do credential stuffing.</li>
</ul>`,

'cb-5': `<p><strong>Nesta aula, você vai aprender</strong> a montar redes seguras com firewall baseado em regras, VPN com túneis criptografados, segmentação por VLANs, IDS/IPS e hardening básico de sistemas. Isso importa porque "trancar a porta" em rede é decisão contínua: cada porta aberta, cada serviço desnecessário e cada Wi-Fi aberto sem túnel é uma superfície que alguém, em algum lugar, está sondando neste exato momento.</p>
<h2>Firewall: o porteiro com a lista de regras</h2>
<p>Um firewall filtra tráfego segundo origem, destino, porta e protocolo. A regra pode ser tão direta quanto bloquear a entrada de qualquer IP para a porta 3389 (RDP, alvo favorito de ransomware) ou permitir saída apenas onde faz sentido. A analogia é o porteiro de prédio comercial: ele não julga intenções, apenas confere credencial e destino contra a lista — e bloqueia por padrão o que não está na lista.</p>
<pre># Windows Defender Firewall: bloquear RDP vindo da internet
netsh advfirewall firewall add rule name="Bloquear RDP WAN" dir=in action=block protocol=TCP localport=3389

# Linux (ufw): padrão fechado, depois abrir só SSH e HTTPS
sudo ufw default deny incoming
sudo ufw allow 22/tcp
sudo ufw allow 443/tcp
sudo ufw enable</pre>
<p>Firewall de host protege a máquina individual; firewall de rede protege segmentos inteiros na borda. Em nuvem, grupos de segurança cumprem o mesmo papel com regras por recurso. A disciplina saudável é <em>negar por padrão e permitir por exceção documentada</em>: cada abertura precisa de dono, justificativa e revisão periódica.</p>
<h2>VPN: túnel cifrado através do território alheio</h2>
<p>Uma <strong>VPN</strong> cria um túnel criptografado entre você e a rede de destino, invisível a intermediários. Em Wi-Fi público de aeroporto ou café, ela impede leitura e manipulação do tráfego por quem controla o roteador local. As tecnologias que você encontrará: <strong>OpenVPN</strong> (madura, UDP/TCP), <strong>WireGuard</strong> (moderna, rápida, código enxuto) e <strong>IPSec</strong> (clássica de ambientes corporativos).</p>
<pre># Linux: suba um túnel WireGuard já configurado em wg0.conf
sudo wg-quick up wg0

# Confira o túnel e a rota padrão pelo túnel
sudo wg show
ip route | grep default</pre>
<p>VPN protege o caminho, não o destino: um site malicioso continua malicioso por dentro do túnel. E VPN doméstica gratuita pode monetizar seus metadados — a escolha do provedor é parte da política de segurança, não detalhe de consumo.</p>
<h2>Segmentação: poucos cômodos, chaves diferentes</h2>
<p>Separar redes transforma um incidente local em incidente contido. Coloque dispositivos IoT (TVs, lâmpadas, câmeras) numa <strong>VLAN</strong> própria sem acesso aos seus notebooks; servidores realizam uma VLAN trancada; convidados recebem uma terceira, com internet mas sem enxergar a LAN principal. Se uma câmera comprometida for usada para minerar ou atacar, ela bate na parede da segmentação em vez de passear pela casa inteira.</p>
<pre># Veja as interfaces e confirme em que rede cada uma está
ipconfig /all

# Linux: VLANs e rotas atuais do host
ip -d link show</pre>
<h2>IDS/IPS: o vigilante e o segurança da porta</h2>
<p>Um <strong>IDS</strong> (detecção) observa o tráfego, compara com assinaturas e comportamentos e alerta; um <strong>IPS</strong> (prevenção) alerta <em>e</em> bloqueia em linha. O caminho entre eles mede latência e risco de falso positivo. <strong>Snort</strong> e <strong>Suricata</strong> são os IDS/IPS abertos padrão de mercado, com regras comunitárias atualizadíssimas. Em redes pequenas, o equivalente simples é ligar alertas de login, revisar logs e manter o roteador com firmware atual.</p>
<h2>Hardening básico: fechar o que você não precisa</h2>
<ul>
<li>Desligar serviços e portas não utilizados — porta fechada não recebe ataque.</li>
<li>Atualizar sempre: grande parte das invasões explora CVE já corrigido há meses.</li>
<li>Desabilitar contas e senhas em branco; SSH somente com chave, sem senha.</li>
<li>Logs centralizados e revisados: invasão sem registro é invasão sem prazo de validade.</li>
</ul>
<pre># Audite o que a sua máquina anuncia hoje
netstat -ano | findstr LISTENING

# Linux: o mesmo inventário com ss
ss -tulpn

# Teste externo controlado: só contra o SEU servidor, no seu laboratório
curl -sI https://o-seu-servidor-exemplo.com</pre>
<div class="tip">💡 A maioria dos ataques explora portas abertas por descuido, não falhas exóticas: feche o que não precisa, atualize o que precisa e registre quem tentou entrar no que restou aberto.</div>
<div class="tip">⚠ Nunca exponha RDP (3389), banco de dados (3306/5432) ou painel de administração direto na internet: use VPN e firewall com lista de origens, porque a varredura automática dessas portas começa em minutos.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva cinco regras de firewall para um notebook pessoal (bloquear RDP, permitir por padrão negado, liberar saída web) justificando cada uma.</li>
<li>Liste com <code>netstat</code> ou <code>ss</code> tudo que escuta na sua máquina e feche ou desative dois serviços que você não usa.</li>
<li>Desenhe a segmentação de uma casa com VLANs para IoT, convidados e dispositivos pessoais, indicando quais acessos cada grupo deve ter.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Firewall filtra por origem, destino, porta e protocolo; a postura sadia é negar por padrão.</li>
<li>VPN cifra o caminho em Wi-Fi público e redes remotas, sem proteger o destino final.</li>
<li>Segmentação com VLANs isola IoT, convidados e servidores, contendo o raio de uma invasão.</li>
<li>IDS alerta; IPS alerta e bloqueia; Snort e Suricata são as referências abertas.</li>
<li>Hardening é desligar o desnecessário, atualizar, usar chave SSH e centralizar logs.</li>
<li>RDP e bancos nunca ficam expostos à internet sem VPN e lista de origens.</li>
</ul>`,

'cb-6': `<p><strong>Nesta aula, você vai aprender</strong> o fluxo completo de um teste de penetração ético — reconhecimento, escaneamento, enumeração, exploração controlada, pós-exploração contida e relatório — com o <code>nmap</code> como ferramenta central, e onde praticar sem risco legal: Kali Linux, DVWA, TryHackMe e HackTheBox. Isso importa porque ética hacking é profissão com metodologia, escopo e entregável escrito; a diferença entre pentester e invasor é documental, não técnica.</p>
<h2>O trabalho do pentester, fase a fase</h2>
<ol>
<li><strong>Reconhecimento:</strong> coletar inteligência passiva — OSINT, registros WHOIS, inventários públicos como Shodan, subdomínios esquecidos.</li>
<li><strong>Escaneamento:</strong> descobrir hosts vivos, portas abertas e serviços respondentes (o território do <code>nmap</code>).</li>
<li><strong>Enumeração:</strong> aprofundar — versões exatas, usuários, compartilhamentos, banners e páginas de login.</li>
<li><strong>Exploração:</strong> tentar obter acesso com falhas confirmadas, manual ou com frameworks como Metasploit.</li>
<li><strong>Pós-exploração:</strong> demonstrar impacto: escalar privilégio, acessar dados de prova, sempre dentro do escopo assinado.</li>
<li><strong>Relatório:</strong> documentar evidências, severidade, causa raiz e correção recomendada — o produto final do trabalho.</li>
</ol>
<p>Pense no pentest como auditoria predial: você recebe a planta, a lista de portas que pode forçar e a proibição de derrubar paredes. O relatório é o laudo que o síndico usa para trocar fechaduras — sem ele, o passeio pelas portas não produziu valor algum.</p>
<h2>nmap: a ferramenta básica de escaneamento</h2>
<pre># Descoberta de hosts na sua rede de LABORATÓRIO (rede própria)
nmap -sn 192.168.1.0/24

# Versões dos serviços de um host do seu lab
nmap -sV 192.168.1.10

# Apenas as portas web clássicas, com scripts seguros de enumeração
nmap -p 80,443 --script http-title,http-headers 192.168.1.10</pre>
<p>As flags que resolvem 90% do dia a dia: <code>-sn</code> apenas descobre hosts vivos sem sondar portas; <code>-sV</code> tenta identificar versões dos serviços que escutam; <code>-p</code> restringe o intervalo de portas (omitir varre as mil mais comuns); <code>--script</code> roda categorias como <code>vuln</code> em laboratório controlado, nunca como varredura decorativa em rede alheia. Ler a saída exige cruzar porta, serviço, versão e CPE conhecido — o relatório nasce dessa tabela.</p>
<pre># Na sua VM de lab: cabeçalhos HTTP revelam servidor e stack
curl -sI http://192.168.1.10/

# Resolução e registros públicos de um domínio (reconhecimento passivo)
nslookup exemplo.com</pre>
<h2>Exploração contida: a fase que exige freio</h2>
<p>Explorar significa transformar uma hipótese ("este serviço tem a falha X") em prova ("entrei como usuário Y e li o arquivo de prova Z"), parando exatamente no ponto que demonstra o risco. Escalar privilégio além do necessário para a prova, exfiltrar dados reais ou persistir no sistema violam o contrato e destroem a confiança do cliente. Registre cada passo com horário, comando e evidência: um relatório sem reprodutibilidade é opinião, não laudo.</p>
<pre># Prova de conceito LOCAL: serviço HTTP do seu próprio lab respondendo?
curl -s http://localhost:8000/ | head -5

# Inventário passivo do que você publica no seu domínio
nslookup -type=MX seu-dominio-de-lab.com</pre>
<h2>Bug bounty: o mercado de recompensas</h2>
<p>Empresas listam programas públicos em plataformas como <strong>HackerOne</strong> e <strong>Bugcrowd</strong>, pagando por falhas válidas dentro de escopo publicado: domínios incluídos, tipos de falha aceitos e severidades. Comece por programas educacionais e ambientes de treino, construa reputação com relatórios claros e reproduzíveis, e avance para escopos maiores. A taxa de rejeição inicial é alta para todo mundo: relatório vago sem prova de impacto é o motivo número um.</p>
<h2>Laboratório seguro para treinar sem processo</h2>
<ul>
<li><strong>Kali Linux:</strong> distribuição com mais de 600 ferramentas de segurança pré-instaladas, para rodar em VM.</li>
<li><strong>DVWA</strong> (<em>Damn Vulnerable Web App</em>): aplicação web propositalmente falha, com níveis de dificuldade, para injeção, XSS e autenticação.</li>
<li><strong>TryHackMe / HackTheBox:</strong> máquinas virtuais legais e guiadas para invadir, com trilhas para iniciante ao avançado.</li>
<li><strong>Sua própria rede:</strong> escanear o roteador de casa e o notebook de lab, com o inventário guardado para comparar depois.</li>
</ul>
<div class="tip">💡 Documente como um profissional já no lab: objetivo, alvo dentro do escopo, comandos executados, evidência e recomendação. Esse caderno separado é o embrião do relatório que clientes pagam para receber.</div>
<div class="tip">⚠ Ética primeiro: só ataque o que é seu ou tem autorização escrita, com método e janela definidos. Conhecimento sem ética vira processo criminal — e o contrato do pentest é exatamente a linha que separa as duas carreiras.</div>
<h2>Exercício proposto</h2>
<ol>
<li>No seu laboratório, rode <code>nmap -sn</code> na rede local e <code>-sV</code> num host seu; monte uma tabela porta, serviço e versão com interpretação.</li>
<li>Suba o DVWA numa VM, explore uma falha de injeção em nível baixo e escreva a evidência como um parágrafo de relatório profissional.</li>
<li>Leia o escopo de um programa público de bug bounty e liste o que está dentro, o que está fora e que tipo de achado a plataforma recompensa.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pentest é metodologia em seis fases: reconhecimento, escaneamento, enumeração, exploração, pós-exploração e relatório.</li>
<li><code>nmap</code> descobre hosts (<code>-sn</code>), identifica versões (<code>-sV</code>) e enumera com scripts seguros em laboratório.</li>
<li><code>curl</code> revela cabeçalhos e stack do seu serviço; <code>nslookup</code> faz reconhecimento passivo de registros.</li>
<li>Exploração ética prova o risco e para: nada de exfiltrar dados reais ou persistir além do escopo.</li>
<li>Bug bounty em HackerOne e Bugcrowd paga falhas válidas, com reputação construída por relatórios reprodutíveis.</li>
<li>Treine em Kali, DVWA, TryHackMe, HackTheBox e na sua própria rede — sempre com autorização escrita.</li>
</ul>`,

'sql-1': `<p><strong>Nesta aula, você vai aprender</strong> o que é um banco de dados relacional, por que planilhas falham em escala, os tipos relacionais e não relacionais (SQL e NoSQL), e os conceitos de tabela, linha, coluna, chave primária e chave estrangeira. Isso importa porque quase toda aplicação guarda estado em banco — e modelar mal aqui significa duplicação, inconsistência e consultas impossíveis lá na frente.</p>
<h2>Dado bruto versus informação organizada</h2>
<p>Dado bruto é símbolo sem contexto: <code>"25"</code>, <code>"Rafael"</code>. Informação nasce da organização: "Rafael tem 25 anos" relaciona os símbolos num fato útil. Um <strong>banco de dados</strong> é o sistema que guarda esses fatos de forma confiável, consultável e concorrente — com regras de validade, backup e controle de acesso embutidos, não na boa vontade de quem edita a planilha.</p>
<p>A analogia do armário: a planilha é uma gaveta onde tudo é jogado junto; o banco relacional é o armário etiquetado, com pastas por assunto, travas por pasta e um índice remissivo. Achar um documento leva segundos, duas pessoas podem consultar ao mesmo tempo sem misturar papéis, e uma pasta não aceita um documento no formato errado.</p>
<h2>Por que não usar planilhas para guardar o sistema?</h2>
<ul>
<li><strong>Concorrência:</strong> milhares de usuários leem e escrevem ao mesmo tempo sem corromper o arquivo.</li>
<li><strong>Integridade:</strong> restrições (tipos, NOT NULL, CHECK, chaves) rejeitam dado inválido na entrada.</li>
<li><strong>Segurança:</strong> permissões granulares por tabela, coluna e operação.</li>
<li><strong>Escala:</strong> milhões de linhas consultadas com índices, não com rolagem infinita.</li>
<li><strong>Recuperação:</strong> transações e backups devolvem o sistema a um ponto consistente após falha.</li>
</ul>
<pre>-- Crie seu primeiro banco SQLite (arquivo único, zero servidor)
sqlite3 loja.db "CREATE TABLE IF NOT EXISTS clientes (id INTEGER PRIMARY KEY, nome TEXT NOT NULL);"

-- Liste as tabelas do banco atual
sqlite3 loja.db ".tables"

-- Veja a estrutura de uma tabela
sqlite3 loja.db ".schema clientes"</pre>
<h2>Relacional ou não relacional: duas filosofias</h2>
<p>O modelo <strong>relacional (SQL)</strong> organiza dados em tabelas com linhas e colunas ligadas por chaves: PostgreSQL, MySQL, SQL Server e o SQLite embutido dominam sistemas transacionais como lojas, bancos e o PIX. A linguagem SQL padroniza consulta e integridade, e o rigor de schema protege contra lixo silencioso.</p>
<p>O modelo <strong>não relacional (NoSQL)</strong> flexibiliza o formato: documentos JSON no MongoDB, chave-valor no Redis, colunas amplas em Cassandra. A troca é clara: flexibilidade e escala horizontal em troca de abandonar joins e garantias relacionais clássicas. A escolha madura não é "qual é melhor", e sim "meus dados têm relacionamentos rígidos e precisam de consistência imediata?" — quase sempre sim em sistemas de negócio, e os dois mundos coexistem em arquiteturas reais.</p>
<h2>Tabelas, linhas e colunas: a anatomia mínima</h2>
<p>Uma <strong>tabela</strong> é um conjunto de linhas (<em>rows</em>) com as mesmas <strong>colunas</strong>, cada uma com nome e tipo (texto, inteiro, real, data). A linha é um registro completo: um cliente, um produto, um pedido. Colunas definem a ficha cadastral; linhas são as fichas preenchidas. Um campo pode ser <strong>NULL</strong> quando a informação não se aplica ou é desconhecida — e NULL não é zero nem texto vazio: é ausência, governada por regras próprias em comparações e agregações.</p>
<pre>usuarios
id (PK) | nome    | email
1       | Rafael  | rafael@x.com

pedidos
id (PK) | usuario_id (FK para usuarios.id) | total
10      | 1                               | 250.00</pre>
<h2>Chaves: identidade e relacionamento</h2>
<p>A <strong>chave primária (PK)</strong> identifica cada linha sem ambiguidade: única e não nula, normalmente um <code>id</code> inteiro autoincremental ou um UUID. A <strong>chave estrangeira (FK)</strong> aponta para a PK de outra tabela e cria o relacionamento: <code>pedidos.usuario_id</code> referencia <code>usuarios.id</code>, e o banco garante que não existirá pedido de usuário fantasma. É a FK que permite juntar (JOIN) as duas tabelas numa consulta só, recuperando o nome de quem comprou sem duplicá-lo em cada pedido.</p>
<div class="tip">💡 Relacionamento é dado repetido que vira referência: um usuário, milhares de pedidos, e o nome dele mora num lugar só. Se o e-mail mudar, muda numa linha — e todos os pedidos enxergam a mudança.</div>
<pre>-- Unicidade, obrigatoriedade e domínio válido declarados no schema
CREATE TABLE usuarios (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  nome  TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  idade INTEGER CHECK (idade &gt;= 0)
);

INSERT INTO usuarios (nome, email, idade) VALUES ('Rafael', 'rafael@x.com', 25);
SELECT id, nome, email FROM usuarios;</pre>
<div class="tip">⚠ Duplicar nome e e-mail em cada pedido parece inofensivo até o primeiro e-mail errado: redundância sem chave estrangeira é inconsistência programada. Normalize cedo, com PK e FK desde o desenho.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie com SQLite as tabelas <code>usuarios</code> e <code>pedidos</code> com PK, FK, NOT NULL e UNIQUE, e insira dois registros ligados.</li>
<li>Tente inserir um pedido com <code>usuario_id</code> inexistente e registre o erro: que garantia a chave estrangeira acabou de demonstrar?</li>
<li>Compare sua modelagem com uma planilha equivalente: liste três inconsistências que a planilha permitiria e o banco bloqueia.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Dado bruto vira informação quando organizado; o banco é a organização confiável e concorrente desses fatos.</li>
<li>Planilhas falham em concorrência, integridade, segurança, escala e recuperação — o banco resolve as cinco.</li>
<li>Relacional (SQL) domina transacional; NoSQL (documentos, chave-valor) flexibiliza formato e escala horizontal.</li>
<li>Tabelas têm linhas com colunas tipadas; NULL significa ausência, não zero nem vazio.</li>
<li>PK identifica a linha; FK referencia outra tabela e sustenta os JOINs sem duplicar dados.</li>
<li>UNIQUE, NOT NULL e CHECK declaram regras no schema, rejeitando dado inválido na porta de entrada.</li>
</ul>`,

'sql-2': `<p><strong>Nesta aula, você vai aprender</strong> a consulta SQL mais importante de todas — o <code>SELECT</code> — com suas cláusulas <code>FROM</code>, <code>WHERE</code>, <code>ORDER BY</code> e <code>LIMIT</code>, operadores de comparação e padrões (<code>IN</code>, <code>BETWEEN</code>, <code>LIKE</code>, <code>IS NULL</code>), <code>DISTINCT</code>, aliases e funções de agregação como <code>COUNT</code>, <code>AVG</code>, <code>SUM</code>, <code>MIN</code> e <code>MAX</code>. Isso importa porque 80% do trabalho diário com bancos de dados é formular a pergunta certa e ler a resposta sem trazer a tabela inteira.</p>
<h2>A esqueleto da consulta: o que você pede e em que ordem o banco lê</h2>
<pre>SELECT coluna1, coluna2      -- o que trazer na resposta
FROM tabela                   -- de onde vêm as linhas
WHERE condicao                -- quais linhas sobrevivem (filtro)
ORDER BY coluna               -- em que ordem entregar
LIMIT n;                      -- quantas linhas no máximo</pre>
<p>Detalhe que derruba iniciante: a ordem de <em>escrita</em> não é a ordem de <em>execução</em>. O banco lógico lê <code>FROM</code> primeiro, filtra com <code>WHERE</code>, agrupa, filtra com <code>HAVING</code>, projeta as colunas do <code>SELECT</code> e só então ordena e limita. Entender essa ordem explica por que não se pode usar apelido de coluna no <code>WHERE</code>, mas pode no <code>ORDER BY</code> — o apelido nasce no <code>SELECT</code>, depois do filtro.</p>
<h2>Consultas reais, do trivial ao útil</h2>
<pre>-- Todos os usuarios (cuidado em produção: tabela inteira!)
SELECT * FROM usuarios;

-- Só as colunas de que você precisa
SELECT nome, email FROM usuarios;

-- Com filtro numérico
SELECT * FROM usuarios WHERE idade &gt;= 18;

-- Ordenado decrescente pelo preço, apenas os baratos
SELECT * FROM produtos WHERE preco &lt; 100 ORDER BY preco DESC;

-- Os 10 mais caros do catálogo
SELECT * FROM produtos ORDER BY preco DESC LIMIT 10;</pre>
<p>Trocar <code>SELECT *</code> por colunas explícitas não é purismo: é desempenho (menos dados trafegados), estabilidade (uma coluna nova na tabela não quebra sua tela) e segurança (você deixa de vazar colunas sensíveis sem perceber). O asterisco fica para exploração em terminal de estudo.</p>
<h2>Operadores no WHERE: o vocabulário de filtros</h2>
<pre>=  !=  &gt;  &lt;  &gt;=  &lt;=        -- comparações comuns
AND  OR  NOT                   -- lógica booleana (AND liga mais forte que OR)
IN (1, 2, 3)                   -- valor está na lista?
BETWEEN 10 AND 20              -- intervalo inclusivo
LIKE '%rafa%'                  -- texto contém (%) em qualquer posição
LIKE 'A%'                      -- texto começa com A
IS NULL / IS NOT NULL          -- ausência é NULL (nunca use = NULL)</pre>
<p>Três pegadinhas clássicas. Primeira: <code>NULL = NULL</code> resulta desconhecido, não verdadeiro — use <code>IS NULL</code>. Segunda: <code>LIKE</code> usa <code>%</code> para "qualquer sequência" e <code>_</code> para "um caractere"; sem curingas, <code>LIKE</code> vira igualdade. Terceira: precedência — <code>a OR b AND c</code> lê como <code>a OR (b AND c)</code>; parênteses explícitos em condições mistas são baratos e salvam auditorias.</p>
<pre>-- DISTINCT remove duplicatas da projeção
SELECT DISTINCT categoria FROM produtos;

-- Alias legível na saída e reusável no ORDER BY
SELECT nome AS produto, preco AS valor FROM produtos ORDER BY valor;

-- Múltiplas chaves: desempate lucro dentro da mesma categoria
SELECT * FROM produtos ORDER BY categoria ASC, preco DESC;</pre>
<h2>Agregação: resumir milhares de linhas em números</h2>
<pre>SELECT COUNT(*) FROM usuarios;                    -- quantos registros?
SELECT AVG(preco) FROM produtos;                  -- preço médio
SELECT SUM(total) FROM pedidos;                   -- soma de vendas
SELECT MIN(idade), MAX(idade) FROM usuarios;      -- extremos
SELECT COUNT(DISTINCT usuario_id) FROM pedidos;   -- compradores únicos</pre>
<p>Funções de agregação colapsam um conjunto de linhas num valor: sem <code>GROUP BY</code>, a consulta inteira vira uma linha-resumo. <code>COUNT(*)</code> conta linhas, <code>COUNT(coluna)</code> ignora NULLs, <code>COUNT(DISTINCT ...)</code> conta valores únicos — distinção que muda respostas de negócio ("quantos pedidos" versus "quantos clientes compraram"). <code>AVG</code> ignora NULLs, então a média exclui registros sem preço em vez de tratá-los como zero.</p>
<div class="tip">💡 <code>SELECT *</code> é ótimo para aprender e péssimo em produção: traga só as colunas de que precisa. Além de performance, você evita vazar colunas sensíveis que alguém adicionou à tabela depois.</div>
<div class="tip">⚠ Nunca compare com <code>= NULL</code>: use <code>IS NULL</code>. E desconfie de <code>LIKE '%texto%'</code> em colunas gigantes — o curinga inicial impede o uso de índice e pode transformar uma busca em varredura total.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte cinco consultas sobre uma tabela de produtos: filtro por preço, ordenação decrescente, top 5, busca por padrão de texto e contagem de categorias distintas.</li>
<li>Escreva uma condição com AND, OR e NOT que selecione clientes adultos de SP ou RJ, usando parênteses para explicitar a precedência.</li>
<li>Reporte COUNT, AVG, SUM, MIN e MAX de uma tabela sua e explique, com um exemplo, por que <code>COUNT(coluna)</code> difere de <code>COUNT(*)</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>SELECT</code> projeta colunas de uma tabela filtrada por <code>WHERE</code>, ordenada por <code>ORDER BY</code> e cortada por <code>LIMIT</code>.</li>
<li>A ordem lógica de execução (FROM, WHERE, SELECT, ORDER, LIMIT) explica limites de aliases e filtros.</li>
<li>Operadores incluem comparações, AND/OR/NOT, IN, BETWEEN, LIKE com coringas e IS NULL para ausência.</li>
<li><code>DISTINCT</code> remove duplicatas; <code>AS</code> nomeia a saída; múltiplas chaves de ORDER BY desempateiam.</li>
<li>Agregações COUNT, AVG, SUM, MIN e MAX resumem conjuntos; ignoram NULLs conforme a função.</li>
<li>Em produção, liste colunas explicitamente em vez de <code>SELECT *</code>.</li>
</ul>`,

'sql-3': `<p><strong>Nesta aula, você vai aprender</strong> JOINs relacionais — <code>INNER JOIN</code>, <code>LEFT JOIN</code> e combinações com RIGHT e FULL —, múltiplos JOINs com aliases, agrupamento com <code>GROUP BY</code> e filtro de grupos com <code>HAVING</code>, além das armadilhas de duplicação em contagens. Isso importa porque o poder do modelo relacional mora exatamente aqui: é o JOIN que transforma tabelas separadas em respostas de negócio completas, sem duplicar dados na modelagem.</p>
<h2>O poder do relacional: juntar sem duplicar</h2>
<p>Seu banco guardou <code>usuarios</code> e <code>pedidos</code> em tabelas separadas ligadas por chave estrangeira justamente para não duplicar nome e e-mail em cada compra. A pergunta "quais usuários compraram o quê, por quanto?" exige reunir as duas metades — e essa reunião chama-se <strong>JOIN</strong>: combinar linhas usando uma condição de ligação, quase sempre <code>pedidos.usuario_id = usuarios.id</code>. Analogia de planilhas impressas: o JOIN é colocar as duas folhas lado a lado e alinhá-las pela chave, linha por linha.</p>
<h2>INNER JOIN: só quem tem par</h2>
<pre>SELECT usuarios.nome, pedidos.total
FROM usuarios
INNER JOIN pedidos ON pedidos.usuario_id = usuarios.id;</pre>
<p>O <code>INNER JOIN</code> devolve apenas linhas que <em>combinam nos dois lados</em>: usuários sem nenhum pedido somem da resposta, e pedidos órfãos (que não deveriam existir se a FK funciona) também. É o JOIN padrão de relatórios de vendas: quem aparece tem, necessariamente, compra registrada. A cláusula <code>ON</code> define a regra de casamento; sem <code>ON</code> correto, o resultado vira produto cartesiano — cada usuário casando com cada pedido —, o erro mais espetacular e mais comum de iniciante.</p>
<h2>LEFT JOIN: todo mundo da esquerda, tenha par ou não</h2>
<pre>-- Todos os usuarios, mesmo sem pedidos (NULL onde não há par)
SELECT usuarios.nome, pedidos.total
FROM usuarios
LEFT JOIN pedidos ON pedidos.usuario_id = usuarios.id;</pre>
<p>O <code>LEFT JOIN</code> preserva <em>todas</em> as linhas da tabela da esquerda e preenche com NULL os campos da direita sem correspondência. Para "quais clientes nunca compraram?", o truque clássico é <code>LEFT JOIN ... WHERE pedidos.id IS NULL</code>: quem não achou par é exatamente quem nunca comprou. <code>RIGHT JOIN</code> espelha a lógica preservando a direita, e <code>FULL OUTER JOIN</code> preserva os dois lados (nem sempre disponível; emula-se com UNION de LEFT e RIGHT). A escolha entre INNER e LEFT é, no fundo, a definição de quem pode sumir da resposta.</p>
<pre># Clientes que nunca compraram: LEFT JOIN + IS NULL
SELECT u.nome
FROM usuarios u
LEFT JOIN pedidos p ON p.usuario_id = u.id
WHERE p.id IS NULL;</pre>
<h2>Vários JOINs: montar a resposta com três ou mais tabelas</h2>
<pre>SELECT u.nome, p.total, c.nome AS categoria
FROM usuarios u
JOIN pedidos p ON p.usuario_id = u.id
JOIN categorias c ON c.id = p.categoria_id
WHERE p.total &gt; 100;</pre>
<p>Aliases curtos (<code>u</code>, <code>p</code>, <code>c</code>) encurtam e qualificam colunas ambíguas — quando duas tabelas têm uma coluna <code>nome</code>, é o prefixo que salva. Juntar três tabelas segue a mesma mecânica encadeada: cada <code>JOIN</code> adiciona uma folha alinhada por uma nova chave. A ordem visual das tabelas raramente importa; o que importa é cada <code>ON</code> ligar a chave certa.</p>
<h2>GROUP BY e HAVING: de linhas a grupos resumidos</h2>
<pre>-- Total gasto por usuario, apenas quem passou de 500
SELECT u.nome, SUM(p.total) AS gastou
FROM usuarios u
JOIN pedidos p ON p.usuario_id = u.id
GROUP BY u.nome
HAVING SUM(p.total) &gt; 500
ORDER BY gastou DESC;</pre>
<p>O <code>GROUP BY</code> parte o resultado em grupos (um por usuário) e aplica a agregação dentro de cada grupo (<code>SUM</code> por cliente). Regra de ouro: toda coluna do <code>SELECT</code> que não é agregação precisa aparecer no <code>GROUP BY</code> — ou ser funcionalmente dependente da chave agrupada. Para contar corretamente, cuidado com duplicação: um JOIN um-para-muitos infla contagens; use <code>COUNT(DISTINCT p.id)</code> quando a pergunta for sobre pedidos únicos, não sobre linhas combinadas.</p>
<div class="tip">💡 INNER quando a ausência pode sumir da resposta; LEFT JOIN quando ela precisa aparecer (tipicamente com NULL para detectar quem nunca fez nada). Essa única escolha decide o significado do relatório inteiro.</div>
<div class="tip">⚠ <code>WHERE</code> filtra linhas <em>antes</em> de agrupar; <code>HAVING</code> filtra grupos <em>depois</em> de agregar. <code>WHERE SUM(total) &gt; 500</code> é erro de sintaxe lógico: agregação só existe no HAVING (e no SELECT).</div>
<pre>-- Contagem protegida contra inflação por JOIN
SELECT u.nome, COUNT(DISTINCT p.id) AS numero_de_pedidos, COALESCE(SUM(p.total), 0) AS gastou
FROM usuarios u
LEFT JOIN pedidos p ON p.usuario_id = u.id
GROUP BY u.id, u.nome
ORDER BY gastou DESC;</pre>
<p>O <code>COALESCE</code> traduz NULL em zero para clientes sem pedidos, evitando que relatórios somem "vazio" onde o negócio espera um número. E agrupar por <code>id</code> junto ao nome respeita a regra de dependência funcional mesmo em bancos que não a inferem sozinhos.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva INNER e LEFT JOIN entre usuarios e pedidos e compare os resultados explicando exatamente quais linhas diferem e por quê.</li>
<li>Aplique GROUP BY e HAVING para listar produtos cujas vendas somadas passam de um limite, ordenando pelo total.</li>
<li>Encontre os clientes que nunca compraram com LEFT JOIN e IS NULL, e conte pedidos com COUNT(DISTINCT) demonstrando a diferença para COUNT simples.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>JOIN combina linhas de tabelas ligadas por chave estrangeira, usando a condição do <code>ON</code>.</li>
<li><code>INNER JOIN</code> mantém só pares existentes; <code>LEFT JOIN</code> preserva toda a esquerda com NULL onde falta par.</li>
<li>RIGHT preserva a direita; FULL preserva ambos (emulado com UNION quando necessário).</li>
<li>Múltiplos JOINs encadeiam folhas novas com aliases que qualificam colunas ambíguas.</li>
<li><code>GROUP BY</code> resume por grupo; <code>HAVING</code> filtra o resumo depois da agregação.</li>
<li>COUNT(DISTINCT) e COALESCE protegem contagens e somas contra inflação e NULLs de JOINs.</li>
</ul>`,

'sql-4': `<p><strong>Nesta aula, você vai aprender</strong> a manipulação de dados com <code>INSERT</code>, <code>UPDATE</code> e <code>DELETE</code> sempre protegidos por <code>WHERE</code>, a definição de estrutura com DDL (<code>CREATE TABLE</code>, <code>ALTER TABLE</code>, <code>DROP TABLE</code>) e restrições, e transações ACID com <code>BEGIN</code>, <code>COMMIT</code> e <code>ROLLBACK</code>. Isso importa porque ddle e dml escritos sem cuidado são a causa clássica de perda de dados em produção — um WHERE esquecido apaga a tabela inteira em um piscar de olhos.</p>
<h2>DML: inserir, atualizar e apagar com rede de segurança</h2>
<pre>-- Inserir um registro
INSERT INTO usuarios (nome, email, idade)
VALUES ('Rafael', 'rafa@x.com', 25);

-- Inserir vários de uma vez
INSERT INTO usuarios (nome, email) VALUES
('Ana', 'ana@x.com'),
('Bruno', 'bruno@x.com');

-- Atualizar UM registro (SEMPRE com WHERE!)
UPDATE usuarios SET idade = 26 WHERE nome = 'Rafael';

-- Apagar UM registro (SEMPRE com WHERE!)
DELETE FROM usuarios WHERE id = 99;</pre>
<p>As As três sentenças seguem a mesma anatomia mental: <code>INSERT</code> declara colunas e valores explicitamente (nunca dependa da ordem física da tabela); <code>UPDATE</code> muda colunas definidas no <code>SET</code> para as linhas do <code>WHERE</code>; <code>DELETE</code> remove as linhas do <code>WHERE</code>. Sem <code>WHERE</code>, as duas últimas atingem a tabela inteira — sintaxe válida, desfecho catastrófico. Em inserções de aplicação, use parâmetros ligados (prepared statements) contra injeção, como visto no OWASP.</p>
<h2>O hábito profissional: SELECT antes, trans/limit depois</h2>
<pre>-- Antes de alterar: QUANTAS linhas o WHERE vai atingir?
SELECT * FROM usuarios WHERE idade &lt; 18;

-- Depois de testar, o mesmo WHERE na alteração
UPDATE usuarios SET idade = 18 WHERE id = 42;

-- Contagem de impacto antes de um DELETE em massa
SELECT COUNT(*) FROM pedidos WHERE criado_em &lt; '2024-01-01';</pre>
<p>Em bancos que suportam, acrescente <code>LIMIT</code> em lotes para processamentos grandes, registrando quantas linhas cada lote afetou (<code>ROWCOUNT</code> e afins). Para apagar sem perder rastreabilidade, considere <em>soft delete</em>: uma coluna <code>deletado_em</code> preenchida em vez de remoção física, com consultas filtrando os apagados. E faça backup verificado antes de qualquer DDL destrutiva: backup não testado é decoração.</p>
<h2>DDL: a estrutura também é código versionado</h2>
<pre>CREATE TABLE produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    preco REAL NOT NULL CHECK (preco &gt;= 0),
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE produtos ADD COLUMN estoque INTEGER DEFAULT 0;

DROP TABLE produtos;  -- apaga estrutura E dados, sem volta!</pre>
<p>DDL (<em>Data Definition Language</em>) define o esqueleto: tipos, PK, FK, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code> e valores padrão. <code>ALTER TABLE</code> evolui o schema com novas colunas e restrições; <code>DROP TABLE</code> destrói tudo sem pedir desculpas. Em equipes sérias, DDL vive em arquivos de migração versionados (com <code>up</code> e <code>down</code>), aplicados e revisados como código — nunca digitados direto no banco de produção numa sexta-feira.</p>
<div class="tip">💡 Antes de qualquer <code>UPDATE</code> ou <code>DELETE</code>: rode o <code>SELECT</code> com o mesmo <code>WHERE</code> e conte as linhas. Se a contagem surpreende, a alteração também surpreenderia — só que sem volta.</div>
<h2>Transações: tudo ou nada (ACID)</h2>
<pre>BEGIN;
UPDATE contas SET saldo = saldo - 100 WHERE id = 1;
UPDATE contas SET saldo = saldo + 100 WHERE id = 2;
COMMIT;   -- confirma as duas juntas; ou ROLLBACK para desfazer tudo</pre>
<p>Transferir 100 reais entre contas é uma operação de duas pernas: se o sistema cai entre o débito e o crédito, o dinheiro some do limbo. A <strong>transação</strong> empacota as duas em uma unidade atômica — ou as duas acontecem, ou nenhuma. É o coração do <strong>ACID</strong>: <strong>A</strong>tomicidade (tudo ou nada), <strong>C</strong>onsistência (do válido ao válido), <strong>I</strong>solamento (transações simultâneas não se enxergam no meio) e <strong>D</strong>urabilidade (confirmado, não se perde).</p>
<div class="tip">⚠ <code>UPDATE</code> e <code>DELETE</code> sem <code>WHERE</code> afetam a tabela inteira, e <code>DROP TABLE</code> apaga sem lixeira: treine em cópia local, teste o WHERE com SELECT e mantenha backup verificado antes de qualquer comando irreversível.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Insira três usuários e um lote de dois produtos; atualize um preço com WHERE e delete um registro errado, conferindo cada passo com SELECT.</li>
<li>Escreva o DDL de uma tabela de pedidos com PK, FK para usuarios, CHECK de total não negativo e TIMESTAMP padrão; depois adicione uma coluna com ALTER TABLE.</li>
<li>Simule uma transferência entre contas dentro de BEGIN/COMMIT e repita provocando um erro proposital no meio para observar o ROLLBACK.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li><code>INSERT</code> lista colunas e valores; <code>UPDATE</code> e <code>DELETE</code> exigem <code>WHERE</code> sob pena de mexer na tabela inteira.</li>
<li>O hábito seguro é SELECT com o mesmo WHERE e contagem antes de qualquer alteração destrutiva.</li>
<li>DDL define tipos, chaves e restrições; migrações versionadas são a forma profissional de evoluir o schema.</li>
<li><code>DROP TABLE</code> apaga estrutura e dados sem volta: backup verificado é pré-requisito, não luxo.</li>
<li>Transações garantem tudo-ou-nada via BEGIN, COMMIT e ROLLBACK.</li>
<li>ACID resume o contrato: atomicidade, consistência, isolamento e durabilidade.</li>
</ul>`,

'sql-5': `<p><strong>Nesta aula, você vai aprender</strong> por que consultas ficam lentas (varredura total), como índices B-tree aceleram <code>WHERE</code>, JOIN e <code>ORDER BY</code>, quando criá-los e quando evitá-los, como ler o plano com <code>EXPLAIN QUERY PLAN</code>, e normalização nas três primeiras formas normais. Isso importa porque a diferença entre uma consulta de 2 ms e uma de 20 segundos costuma ser um único índice bem colocado — ou a ausência dele.</p>
<h2>Sem índice, o banco lê o livro inteiro</h2>
<p>Imagine achar um nome no sumário de um livro versus ler página por página de 800 páginas. Sem índice, cada consulta por e-mail varre <em>todas</em> as linhas da tabela (<strong>full scan</strong>): o custo cresce proporcionalmente ao tamanho da tabela, e uma tabela de milhões de pedidos responde em segundos quando deveria responder em milissegundos. O <strong>índice</strong> é esse sumário ordenado: uma estrutura B-tree que guarda valores ordenados com ponteiro para a linha, permitindo ao banco pular direto ao alvo em O(log n) em vez de O(n).</p>
<h2>Criando índices: simples, compostos e com nome</h2>
<pre>CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_pedidos_data ON pedidos(criado_em);

-- Composto: serve buscas por usuario_id e, dentro dele, por data
CREATE INDEX idx_pedidos_usuario_data
ON pedidos(usuario_id, criado_em);</pre>
<p>Índice simples atende colunas consultadas sozinhas; <strong>índice composto</strong> atende padrões: <code>(usuario_id, criado_em)</code> acelera "pedidos do usuário X depois da data Y" e também buscas só por <code>usuario_id</code> (prefixo esquerdo), mas não apenas por <code>criado_em</code>. A ordem das colunas no composto é decisão de desenho, não detalhe cosmético — a mais seletiva e filtrada costuma liderar.</p>
<pre># Remova um índice obsoleto quando ele parar de se pagar
DROP INDEX IF EXISTS idx_usuarios_email;

# SQLite: recrie e analise estatísticas para o otimizador
ANALYZE;</pre>
<h2>Quando usar — e quando o índice atrapalha</h2>
<ul>
<li><strong>Use:</strong> colunas frequentes em <code>WHERE</code>, <code>JOIN</code> (chaves estrangeiras!) e <code>ORDER BY</code>.</li>
<li><strong>Use:</strong> colunas com muitos valores distintos (e-mail, CPF, código) — alta seletividade.</li>
<li><strong>Evite:</strong> colunas pouco consultadas ou de baixa cardinalidade (sexo, status) em tabelas pequenas.</li>
<li><strong>Evite:</strong> índice em tabela de escrita intensa sem consulta correspondente: cada INSERT/UPDATE mantém a árvore.</li>
</ul>
<p>Todo índice é uma segunda cópia ordenada dos dados: ocupa disco e cobra pedágio em toda escrita. Uma tabela com oito índices raramente consultados pode inserir duas, três vezes mais devagar. O ponto ótimo nasce de medir: <code>EXPLAIN</code> mostra, a carga real confirma, e índice sem uso comprovado sai do schema.</p>
<h2>EXPLAIN: enxergar o plano antes de culpar o hardware</h2>
<pre>EXPLAIN QUERY PLAN
SELECT * FROM usuarios WHERE email = 'x@x.com';

-- "SCAN usuarios"              = varredura total (ruim)
-- "SEARCH ... USING INDEX"     = pula pelo índice (ótimo)
-- "USE TEMP B-TREE FOR ORDER BY" = ordena em memória (custa tempo)</pre>
<p>O plano de execução é o raio-X da consulta: ele mostra <em>como</em> o banco pretende responder antes de responder. <code>SCAN</code> em tabela grande é o alarme número um; <code>SEARCH USING INDEX</code> é a confirmação de que o sumário foi consultado. Em outros bancos, <code>EXPLAIN ANALYZE</code> acrescenta tempos reais por nó — a ferramenta correta para provar onde os segundos nascem.</p>
<h2>Normalização: a estrutura que evita o índice desnecessário</h2>
<p>Índice acelera consulta sobre estrutura sã; <strong>normalização</strong> é tornar a estrutura sã, eliminando redundância que gera inconsistência. Três formas bastam para 99% dos sistemas:</p>
<ul>
<li><strong>1FN (primeira):</strong> valores atômicos — nada de "São Paulo, RJ" ou lista "a,b,c" numa célula só; cada campo guarda um valor só.</li>
<li><strong>2FN (segunda):</strong> cada coluna não-chave depende da chave primária <em>inteira</em> — nada de detalhe do produto morando na tabela de itens do pedido.</li>
<li><strong>3FN (terceira):</strong> nada depende de ninguém além da chave — cidade não determina o estado dentro da tabela de clientes se o estado já está na cidade; regra prática: "o atributo depende da chave, só da chave, e nada mais que a chave".</li>
</ul>
<pre>-- Antes (1FN violada): telefones numa célula só — impossível consultar
-- clientes: id=1, nome=Ana, telefones="11-9999, 21-8888"

-- Depois (1FN ok): uma linha por telefone, chave estrangeira puxando
CREATE TABLE telefones (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  numero TEXT NOT NULL
);</pre>
<div class="tip">💡 Regra prática: índice na coluna que sempre aparece no <code>WHERE</code> e nos JOINs, especialmente chaves estrangeiras. Mas cada índice custa espaço e velocidade de escrita — crie, meça com EXPLAIN e remova o que não se paga.</div>
<div class="tip">⚠ Índices não ressuscitam consulta mal escrita: <code>WHERE LOWER(email) = 'x'</code> ou <code>LIKE '%texto%'</code> anulam o índice e voltam ao scan. Se o plano mostra SCAN depois do índice criado, o problema é a forma do predicado, não a falta da estrutura.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Num banco de teste com milhares de linhas, compare EXPLAIN QUERY PLAN antes e depois de criar índice em e-mail, registrando SCAN versus SEARCH.</li>
<li>Crie um índice composto para a consulta "pedidos de um usuário num período" e explique por que a ordem das colunas importa.</li>
<li>Modele uma tabela com telefones em lista numa célula, normalize para 1FN com tabela separada e justifique cada forma normal aplicada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Sem índice, o banco varre a tabela inteira (<code>SCAN</code>); com índice B-tree, salta direto ao alvo (<code>SEARCH</code>).</li>
<li>Índices simples e compostos aceleram WHERE, JOIN e ORDER BY em colunas seletivas e frequentes.</li>
<li>Índice composto segue a regra do prefixo esquerdo: a ordem das colunas decide quais buscas ele serve.</li>
<li>Todo índice custa disco e velocidade de escrita: sem uso medido, ele atrapalha mais que ajuda.</li>
<li><code>EXPLAIN QUERY PLAN</code> revela o plano real e distingue varredura de salto indexado.</li>
<li>Normalização 1FN, 2FN e 3FN elimina redundância pela raiz, antes de qualquer índice.</li>
</ul>`,
};




