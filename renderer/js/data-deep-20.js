/* Aulas completas (deep) — Eletricidade, Mecânica, Marcenaria, Solda, Ágil, Product, Impressão 3D, CAD, Domótica */
const DEEP_CONTENT_20 = {
'eletr-1': `<p><strong>Nesta aula, você vai aprender...</strong> as quatro grandezas que governam toda instalação elétrica — tensão, corrente, resistência e potência —, calcular consumo e dimensionar condutores pela Lei de Ohm, distinguir corrente contínua de alternada, identificar fase, neutro e terra, entender o papel do DR e do disjuntor e aplicar, sem exceção, as regras de segurança da NR-10 e da ABNT NBR 5410.</p>
<h2>As 4 grandezas: a base de toda a elétrica</h2>
<p>Pense na rede elétrica como um sistema hidráulico. A <strong>tensão (V)</strong> é a pressão que empurra a água pelos canos; a <strong>corrente (A)</strong> é a vazão, quantos elétrons atravessam o fio por segundo; a <strong>resistência (Ω, ômega)</strong> é o estreitamento do cano, que dificulta a passagem; e a <strong>potência (W)</strong> é o trabalho útil entregue no fim da linha, como a força com que a água gira uma turbina. Quem entende essas quatro grandezas nunca mais chuta um fio: calcula, escolhe a seção, escolhe o disjuntor e prevê a conta de luz. A Lei de Ohm costura tudo: <em>V = R × I</em>. Se você conhece dois valores, encontra o terceiro. A potência elétrica é <em>P = V × I</em> em corrente contínua e, em circuitos monofásicos puramente resistivos (chuveiro, ferro, lâmpada incandescente), a mesma relação vale na prática: um chuveiro de 220 V submetido a 20 A consome 220 × 20 = 4.400 W, ou seja, 4,4 kW. Energia é potência multiplicada pelo tempo: um chuveiro de 4,4 kW ligado por 30 minutos consome 2,2 kWh (kW × h). Multiplique por doze meses e você terá a parte mais pesada da conta de luz da família brasileira.</p>
<pre>TENSÃO (V)  : "pressao" que empurra os eletrons
CORRENTE (A): fluxo de cargas por segundo
RESISTENCIA: R = V / I   (unidade: ohm)
POTENCIA (W): P = V x I
ENERGIA (kWh): E = P(kW) x tempo(h)

Lei de Ohm:  V = R x I    =&gt;    I = V / R

Exemplo resolvido (chuveiro):
  V = 220 V , I = 20 A
  R = V / I = 220 / 20 = 11 ohm
  P = V x I = 220 x 20 = 4400 W = 4,4 kW
  Banho de 30 min: E = 4,4 x 0,5 = 2,2 kWh
  Tarifa residencial tipica: R$ 0,85/kWh
  Custo do banho = 2,2 x 0,85 = R$ 1,87

Conta mensal rapida:
  Chuveiro 4,4 kW x 1 h/dia x 30 dias = 132 kWh
  Geladeira ~150 W ligada 16 h/dia efetivas
             = 0,15 x 16 x 30 = 72 kWh
  Ar-condicionado 1.500 W x 5 h x 30 = 225 kWh</pre>
<p>Note o método: sempre converta para kW antes de multiplicar pelas horas, e sempre desconfie de quem informa apenas a potência de pico. A resistência do chuveiro muda quando você troca a chave verão/inverno: na posição verão, parte da resistência sai do circuito, a corrente cai e o banho sai menos quente — exatamente o comportamento previsto por <em>I = V/R</em>. Lâmpadas LED são o oposto do chuveiro: consomem 8 a 12 W onde a incandescente consumia 60 W, mas a corrente que pedem da rede continua pequena; o ganho aparece na conta e na temperatura dos fios.</p>
<h2>Corrente contínua x corrente alternada</h2>
<p>Em <strong>corrente contínua (CC)</strong>, os elétrons fluem sempre num único sentido, como a água de uma queda d'água: pilhas, baterias de automóvel, painéis fotovoltaicos e a saída de fontes eletrônicas trabalham em CC, sempre com um polo positivo e um negativo bem definidos. Em <strong>corrente alternada (CA)</strong>, o sentido inverte 60 vezes por segundo no Brasil — daí os 60 Hz da rede. A grande vantagem histórica da CA é o transformador: ele eleva ou reduz a tensão com eficiência altíssima e quase sem perdas, o que permitiu transportar energia das hidrelétricas a centenas de quilômetros em alta tensão (pouca corrente, pouca perda por efeito Joule nos cabos) e rebaixá-la na subestação do bairro para 127 V ou 220 V. Foi a chamada "guerra das correntes" do fim do século XIX: venceu a CA de Tesla e Westinghouse justamente por essa transportabilidade. Hoje as duas convivem: a rede entrega CA na tomada, e cada aparelho eletrônico converte internamente para a CC de que o circuito precisa.</p>
<pre>CC (corrente continua):
  Sentido unico | Pilha 1,5 V | Bateria auto 12 V
  Painel solar ~30-45 V por modulo
  Simbolo: reta com... linha continua

CA (corrente alternada):
  Sentido alterna 60 vezes/s no Brasil (60 Hz)
  Tomada residencial: 127 V ou 220 V
  Transformador muda a tensao (so funciona em CA)
  Transporte: alta tensao = baixa corrente = menos perda

Conversao CA -&gt; CC: fonte/retificador (dentro do aparelho)
Conversao CC -&gt; CA: inversor (solar, nobreak)</pre>
<h3>127 V ou 220 V: por que as duas tensões coexistem?</h3>
<p>Redes antigas foram construídas em 127 V (herança do padrão americano de 110 V adaptado); outras regiões adotaram 220 V. Aparelhos com chave seletora 127/220 ou bivolt eletrônico funcionam nas duas, mas um aparelho de 127 V ligado em 220 V queima em segundos: um chuveiro de 127 V ligado em 220 V ferve a resistência, derrete conexões e pode incendiar. Antes de ligar qualquer coisa, leia a etiqueta: tensão, frequência e potência são o "documento de identidade" do aparelho.</p>
<h2>Os 3 fios da tomada e os dispositivos de proteção</h2>
<p>A tomada brasileira (padrão NBR 14136) tem três pinos com funções distintas. A <strong>fase</strong> (condutor energizado, geralmente preto ou vermelho) é o fio "vivo": é nele que aparece a tensão em relação à terra. O <strong>neutro</strong> (azul ou branco) fecha o circuito e conduz a corrente de volta à subestação; em condições normais ele também pode apresentar tensão pequena em relação à terra, por isso <strong>neutro não é terra</strong> — confundi-los é um erro clássico e perigoso. O <strong>terra</strong> (verde ou verde-amarelo) é o condutor de proteção: não conduz corrente em operação normal, mas oferece um caminho de baixíssima resistência para a terra quando algo dá errado, forçando a atuação da proteção. Cortar o fio terra, ligá-lo ao neutro na tomada ou simplesmente enrolá-lo e escondê-lo na caixa "porque nunca deu problema" elimina a última linha de defesa da instalação.</p>
<pre>FASE   : condutor energizado (preto/vermelho)
         e onde esta a tensao em relacao a terra
NEUTRO : retorno do circuito (azul)
         NAO e terra! pode ter tensao indutiva
TERRA  : protecao (verde ou verde-amarelo)
         NUNCA corte, NUNCA ligue ao neutro

DISJUNTOR (termo-magnetico):
  Termico: bimetal desarma apos segundos/minutos
           em sobrecarga (corrente acima da nominal)
  Magnetico: bobina desarma em milissegundos
           em curto-circuito (corrente enorme)

DR - Dispositivo Diferencial Residual:
  Compara corrente que sai pela fase com a que
  volta pelo neutro. Diferenca = fuga para algum lugar.
  Uso residencial: 30 mA (protecao de pessoas)
  Atuacao: em ate 30 ms (0,03 s)
  Sem DR, uma fuga de 200 mA pela carcaça de uma
  geladeira pode matar antes do disjuntor perceber.</pre>
<p>O disjuntor termomagnético protege <em>a instalação</em> (os fios) contra sobrecarga e curto-circuito; ele não foi feito para proteger pessoas de choque, porque uma corrente de 30 mA — suficiente para parar o coração — está muito abaixo da capacidade de um disjuntor de 16 A. Quem protege pessoas é o DR: ele soma vetorialmente as correntes de ida e volta e, se faltarem mais de 30 mA (diferença entre o que sai pela fase e o que volta pelo neutro), desliga o circuito em milissegundos, antes que a fibrilhação ventricular ocorra. Aterramento funciona em conjunto: a haste fincada no solo oferece resistência abaixo de 20 Ω (a NBR 5410 pede, em geral, valores baixos e a equipotencialização de massas metálicas), de modo que uma carcaça energizada por defeito desvie a corrente para a terra e force o disparo rápido do DR ou do disjuntor. Sem terra, a carcaça fica esperando a mão de alguém para fechar o circuito — através do corpo.</p>
<h2>Segurança: as regras que salvam vidas</h2>
<p>Eletricidade não perdoa aprendizado por tentativa e erro. A NR-10, norma regulamentadora do trabalho em instalações elétricas, organiza a prevenção em procedimentos: desenergizar, impedir reenergização, verificar ausência de tensão, aterrar quando aplicável, sinalizar e só então trabalhar. Em casa, traduza isso em hábito absoluto: desligue o disjuntor do circuito, trave ou sinalize para ninguém religar sem você saber, e <strong>teste com multímetro</strong> entre fase e terra e entre fase e neutro antes de tocar em qualquer condutor. Detector de tensão sem contato é útil como triagem, mas não dispensa a medição com instrumento confiável. Água conduz corrente e reduz a resistência da pele: chuveiro, torneira e piso molhado com instalação defeituosa são a combinação clássica do acidente doméstico. Extensões improvisadas, emendas com fita isolante enrolada no ar e "gatos" no quadro são o princípio de incêndio mais comum em residências.</p>
<ol>
<li><strong>Desenergize e comprove:</strong> desligue no quadro, volte ao ponto com a chave de teste ou multímetro e confirme zero tensão entre todos os pares de condutores. Só depois encoste.</li>
<li><strong>Água e eletricidade não se misturam:</strong> nada de trocar chuveiro com o piso molhado, ferramentas molhadas na bancada ou mãos úmidas abrindo o quadro. Seque, calce-se com solado isolante e trabalhe com calma.</li>
<li><strong>DR em área molhada é obrigatório na prática:</strong> banheiro, cozinha, lavanderia e área externa sem DR significam casa sem guarda-costas elétrico.</li>
<li><strong>Extensão improvisada é incêndio adiado:</strong> fio fino demais para a carga esquenta, derrete o isolamento e incendeia tapete ou cortina. Se precisa de extensão permanente, o problema é o projeto: falta tomada.</li>
<li><strong>Na dúvida, chame um eletricista habilitado:</strong> a NR-10 classifica o trabalho com eletricidade como perigoso por natureza. Respeito não é heroísmo: é o que separa o profissional do obituário.</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL: choque elétrico mata em frações de segundo e sem aviso — a corrente de 30 mA já pode causar parada cardíaca. Nunca trabalhe em circuito energizado para "ganhar tempo", nunca anule o terra de um aparelho e nunca confie apenas no detector sem contato: desligue no quadro e meça com multímetro antes de tocar no fio.</div>
<h2>Ferramentas do eletricista e norma de referência</h2>
<p>O kit mínimo sério combina instrumento de medida, ferramenta isolada e material de conexão confiável. Com conectores modernos do tipo Wago, a conexão ganha velocidade e repetibilidade, mas continua exigindo bom contato mecânico: fio sem fio descascado corretamente (10 a 12 mm), sem fios rompidos no corte e sem torção improvisada. A fita isolante 3M/19 mm de qualidade serve para acabamento de emendas bem feitas, não para substituir conector em emenda de distribuição. Em quadros sob carga, a termografia (câmera termográfica) revela pontos quentes invisíveis a olho nu — disjuntor folgado, borne oxidado, fio aquecendo — e é a ferramenta de manutenção preventiva de maior valor por real investido em condomínios e indústrias.</p>
<pre>Multimetro digital: tensao CA/CC, continuidade
  (bip), resistencia, corrente (com alicate)
Detector de tensao sem contato: triagem rapida
Alicate universal e de bico isolados (1000 V)
Chaves de fenda isoladas PH e flat
Descascador automatico (precisao do corte)
Fita isolante de qualidade + conectores Wago
Termografia: camera infravermelha p/ quadros
  sob carga (pontos quentes = mau contato)

Norma domestica: ABNT NBR 5410
  Instalacoes eletricas de baixa tensao
  (o "catecismo" da eletrica brasileira)</pre>
<div class="tip">💡 A norma brasileira de instalações de baixa tensão é a ABNT NBR 5410, complementada pela NR-10 para segurança do trabalho. Eletricista com formação técnica/curso profissionalizante, NR-10 atualizado e prática supervisionada constrói reputação e remuneração muito acima da média do "faz-tudo": autônomos bem avaliados faturam R$ 2–6 mil/mês, e especializações (fotovoltaico, automação, quadros industriais) multiplicam esse teto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule o consumo mensal em kWh e o custo aproximado de um chuveiro de 5.500 W usado 20 minutos por dia por duas pessoas, considerando tarifa de R$ 0,90/kWh. Depois refaça a conta para chuveiro de 4.400 W na posição inverno e compare.</li>
<li>Desenhe no caderno (ou fotografe, com o quadro desenergizado) o quadro elétrico da sua casa ou de um familiar: identifique disjuntor geral, DR, circuitos de luz, tomadas e chuveiro. Liste o que estiver sem identificação e o que não tiver DR, e proponha a ordem de correção.</li>
<li>Com um multímetro emprestado, meça a tensão entre fase e terra e entre fase e neutro em duas tomadas (sempre com o circuito ligado apenas para medir, sem abrir fiação). Registre os valores e explique por que fase–neutro está próximo do nominal e fase–terra também deve estar.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Tensão é pressão, corrente é fluxo, resistência é oposição e potência é V × I; a Lei de Ohm (V = R × I) e a energia em kWh explicam dimensionamento, escolha de chuveiro e conta de luz.</li>
<li>Corrente alternada de 60 Hz venceu o transporte porque o transformador muda sua tensão com eficiência; a CC de pilhas, baterias e painéis solares convive com ela em cada aparelho eletrônico.</li>
<li>Fase energiza, neutro retorna e terra protege: cortar ou improvisar o terra elimina a proteção das pessoas, e neutro jamais substitui terra.</li>
<li>Disjuntor protege a instalação contra sobrecarga e curto; DR de 30 mA protege pessoas contra fuga de corrente, desligando em milissegundos.</li>
<li>Segurança é procedimento: desenergizar, impedir religamento, comprovar ausência de tensão com multímetro e só então trabalhar — com a NBR 5410 como referência e a NR-10 como cultura.</li>
</ul>`,
'meca-1': `<p><strong>Nesta aula, você vai aprender...</strong> como o motor de combustão interna transforma combustível em movimento pelo ciclo Otto de quatro tempos, como funcionam arrefecimento, lubrificação, injeção eletrônica, ignição e transmissão, por que correia dentada rompida pode destruir um motor, e como suspensão, freios, direção, bateria, alternador e diagnóstico OBD-II se conectam num único sistema que você vai aprender a interrogar com método.</p>
<h2>O motor: o coração térmico e o ciclo Otto</h2>
<p>Um motor a gasolina ou etanol não "queima empurrando" de forma contínua como uma turbina: ele explode em pulsos controlados dentro de cilindros. No <strong>ciclo Otto de quatro tempos</strong>, cada cilindro executa admissão (a mistura de ar e combustível entra com a válvula aberta), compressão (o pistão sobe e espreme a mistura num volume pequeno), combustão/expansão (a vela produz a faísca, a mistura detona e a pressão empurra o pistão para baixo gerando a única fase que produz trabalho) e escape (os gases queimados saem pelo coletor). Quatro tempos ocupam duas voltas completas do virabrequim, de modo que cada cilindro só empurra uma vez a cada duas rotações; com quatro cilindros defasados, sempre há algum pistão em expansão, e o torque sai razoavelmente uniforme. A ordem de acendimento típica de um quatro-cilindros em linha é <strong>1-3-4-2</strong>, pensada para equilibrar esforços no virabrequim e nas bielas e reduzir vibração. Componentes como bloco, pistões, bielas, virabrequim, cabeçote, válvulas de admissão e escape, comando de válvulas e correias sincronizam o conjunto: a <strong>correia dentada</strong> (ou corrente de comando) garante que as válvulas abram exatamente quando o pistão está no ponto certo. Em motores ditos "de interferência", se a correia arrebenta com o motor girando, pistões encontram válvulas abertas e o reparo vira cabeçote novo, válvulas empenadas e mão de obra de cinco cifras. Por isso a troca preventiva da correia, com tensionadores e bomba d'água quando o manual manda, não é gasto: é seguro contra prejuízo.</p>
<pre>CICLO OTTO (4 tempos = 2 voltas do virabrequim):
 1 ADMISSAO    : mistura ar+combustivel entra
 2 COMPRESSAO  : pistao sobe, mistura comprime
 3 COMBUSTAO   : faísca da vela -&gt; expansao
                 (unica fase que produz trabalho)
 4 ESCAPE      : gases queimados saem

Ordem de acendimento (4 cilindros): 1-3-4-2

Correia dentada / corrente de comando:
  Sincroniza virabrequim x comando de valvulas
  Rompeu em motor de interferencia?
  Pistao encontra valvula aberta = motor destruido
  Prevencao: trocar pelo prazo do manual
  (tipico: kit completo 60-80 mil km)</pre>
<p>Analogia útil: o motor é como uma orquestra de cilindros tocando em sequência. Se um músico desafina (vela fraca, bico travado), o ritmo inteiro quebra e o carro trepida em marcha lenta — sintoma que você vai aprender a decodificar na próxima aula. Se o maestro (comando de válvulas) perde a partitura (correia fora do ponto), a orquestra desanda de uma vez.</p>
<h2>Os sistemas essenciais: arrefecimento, óleo, combustível e ignição</h2>
<p>O <strong>arrefecimento</strong> mantém o motor na faixa de 90 a 105 °C com líquido aditivado circulando por bomba d'água, radiador, mangueiras e válvula termostática, que só libera o fluxo pleno quando a temperatura ideal é atingida. Falha aqui — vazamento, ventoinha morta, termostática travada fechada — leva ao superaquecimento, que em poucos minutos queima a junta do cabeçote, empena o cabeçote e mistura água no óleo: o reparo clássico e mais caro da oficina. O <strong>óleo lubrificante</strong>, por sua vez, é o sangue do motor: a bomba pressuriza o circuito para bronzinas do virabrequim e do comando, o filtro retém partículas e a película de óleo evita contato metal-metal. Óleo baixo, vencido ou de especificação errada significa desgaste acelerado e, no limite, fundir bronzinas — o motor literalmente trava. A <strong>injeção eletrônica</strong> dosifica combustível com precisão: a central (ECU) lê sensores de rotação, temperatura, pressão/rotação do ar (MAP/MAF) e posição da borboleta, comanda bicos multiponto ou de injeção direta e escuta a <strong>sonda lambda</strong> no escape para corrigir a mistura em ciclo fechado. A <strong>ignição</strong> transforma a baixa tensão da bateria em pulsos de dezenas de milhares de volts nas velas, hoje com bobinas individuais por cilindro (coil-on-plug) ou bobina dupla; falha num cilindro vira código P030x no scanner, trepidação característica e consumo disparado.</p>
<pre>ARREFECIMENTO: aditivo + bomba + radiador
  + termostatica. Superaquecimento =&gt; junta do
  cabecote queimada (reparo classico e caro)

OLEO: bomba + filtro. Troca tipica a cada
  10 mil km ou pelo manual (tempo tambem conta)
  Oleo baixo =&gt; bronzina funde =&gt; motor trava

INJECAO: bicos multiponto (MPI) ou direta (DI)
  Sonda lambda no escape corrige a mistura
  Sensores: rotacao, MAP/MAF, temperatura,
            borboleta (corpo de aceleracao)

IGNICAO: velas + bobinas. Falha num cilindro
  = trepidacao + consumo + codigo P030x
  (P0300 generico; P0301..P0304 por cilindro)</pre>
<h2>Transmissão, suspensão, freios e direção</h2>
<p>A <strong>transmissão</strong> entrega ao volante o torque que o motor produz, multiplicado nas relações de marcha: na manual, embreagem (platô, disco e atuador) acopla e desacopla o motor da caixa; na automática clássica, um conversor de torque substitui a embreagem e um conjunto planetário troca as marchas; a CVT varia a relação continuamente com polias e correia metálica; a DCT (dupla embreagem) automatiza a manual com trocas quase instantâneas. Em todas, fluido correto e nível correto são vida: câmbio automático com fluido degradado patina, tranca e quebra. A <strong>suspensão</strong> — molas, amortecedores, bandejas, buchas, pivôs e barra estabilizadora — mantém as rodas coladas no asfalto absorvendo irregularidades: batida seca ao passar em buraco costuma ser bucha ou batente deteriorado, e o carro que "pula" e não assenta após uma lombada denuncia amortecedor morto, que alonga a distância de frenagem e destrói o pneu. Os <strong>freios</strong> convertem energia cinética em calor: pastilhas sobre discos na dianteira (e frequentemente na traseira), lonas em tambores em modelos simples, ABS modulando a pressão para não travar as rodas. O fluido DOT 4 é higroscópico — absorve umidade do ar — e fluido velho ferve em frenagem prolongada, gerando bolhas compressíveis e pedal fundo e esponjoso; por isso a troca a cada dois anos é item de segurança, não de calendário comercial. A <strong>direção</strong> hidráulica usa bomba e fluido sob pressão; a elétrica (EPS) usa motor assistido controlado pela central, sem fluido, mas exige scanner e bateria saudável para funcionar.</p>
<pre>SUSPENSAO: amortecedor + mola + bandeja/bucha
  Batida seca = bucha/batente; "pula" apos buraco
  = amortecedor morto

FREIOS: disco/pastilha ou tambor/lona + ABS
  Fluido DOT 4: troca a cada 2 anos
  Fluido velho ferve =&gt; pedal afunda (bolhas)

DIRECAO: hidraulica (fluido) ou eletrica EPS
  EPS sem fluido, mas exige bateria e scanner

TRANSMISSAO: manual (embreagem) / automatica
  (conversor) / CVT / DCT dupla embreagem
  Fluido do cambio: quem diz "lifetime" sem
  troca esta abreviando a vida da caixa</pre>
<h2>Elétrica, eletrônica e o scanner OBD-II</h2>
<p>A rede elétrica do automóvel orbita a <strong>bateria de 12 V</strong> (tipicamente 45 a 70 Ah nos compactos) e o <strong>alternador</strong>, que a recarrega enquanto o motor gira, acionado por correia acessória: correia cortada significa bateria que esvazia em minutos de uso noturno e carro que para no meio do caminho. Um testador de bateria e carga, em trinta segundos, separa "bateria morta" de "alternador que não carrega" de "motor de partida pesado" — diagnóstico que resolve a maioria dos "não liga". Desde o início dos anos 2010, a porta <strong>OBD-II</strong> (padrão On-Board Diagnostics) é obrigatória no Brasil nos veículos novos: conecte um scanner — do profissional ao Bluetooth de R$ 100–300 — e leia códigos de falha (DTCs), dados ao vivo (rotação, temperatura, avanço, correção de combustível) e o freeze frame, o retrato das condições no instante da falha. Airbags e ABS são sistemas de segurança pirotécnicos e eletro-hidráulicos: desligue a bateria e aguarde o tempo indicado no manual antes de mexer próximo a bolsas infláveis, e nunca teste resistência em circuito de airbag com multímetro comum.</p>
<pre>Bateria 12 V (45-70 Ah): testador revela a causa
  de ~80% dos "nao liga" em 30 segundos
Alternador: recarrega rodando; correia cortada
  =&gt; bateria descarrega =&gt; carro para

OBD-II (padrao desde ~2010 no Brasil):
  Leitura DTC (ex.: P0301 = falha cilindro 1)
  Dados ao vivo + freeze frame da falha
  Scanner Bluetooth: R$ 100-300 (uso domestico)

SRS/Airbag: desligue a bateria e aguarde
  antes de mexer; nunca meça com multimetro
  o circuito do airbag (risco de disparo)</pre>
<div class="tip">⚠ SEGURANÇA REAL: trabalhe sempre com o carro em superfície plana, calçado nas rodas, no freio de estacionamento e, ao levantar com macaco, apoiado em cavaletes — macaco sozinho não sustenta ninguém. Desligue a bateria antes de mexer perto de airbags e nunca entre sob um veículo apoiado apenas no macaco: é a causa clássica de morte em garagens domésticas.</div>
<div class="tip">💡 Aprenda com o manual do proprietário do seu carro, que é o documento mais subestimado da relação dono–veículo: ali estão óleo, correia, fusíveis e pressões corretos para o seu motor, não para "carros em geral". Combine com canais técnicos de referência (como ChrisFix, em inglês, para procedimentos gerais) e pense em carro como sistema: cada sintoma é o fim de uma cadeia causal que você vai aprender a percorrer.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe o ciclo Otto em quatro blocos indicando, em cada um, posição do pistão, válvulas e o que acontece com a mistura; explique por que só uma das fases produz trabalho e por que a ordem 1-3-4-2 equilibra o motor.</li>
<li>Localize no seu carro (ou no de um familiar, com o motor frio): reservatório do líquido de arrefecimento, vareta do óleo, filtro de ar e bateria. Fotografe cada um e anote o nível e o aspecto (cor do aditivo, nível do óleo entre marcações).</li>
<li>Liste três sintomas clássicos de cada sistema (arrefecimento, ignição, freios) e a causa mais provável: superaquecimento com vazamento visível; trepidação em marcha lenta com P030x; pedal fundo após descida. Justifique cada associação.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O ciclo Otto de quatro tempos produz trabalho só na combustão; a correia de comando sincroniza virabrequim e válvulas, e seu rompimento em motor de interferência destrói o conjunto.</li>
<li>Arrefecimento, óleo, injeção eletrônica e ignição são os quatro pilares térmicos e de alimentação: falha em qualquer um vira superaquecimento, desgaste, mistura errada ou cilindro morto.</li>
<li>Suspensão, freios e direção definem segurança dinâmica: amortecedor morto alonga a frenagem, fluido de freio velho ferve e pedal afunda.</li>
<li>Bateria e alternador sustentam toda a eletrônica; o scanner OBD-II transforma intuição em evidência, com códigos, dados ao vivo e freeze frame.</li>
<li>Manual do proprietário e manutenção preventiva são o contrato entre dono e carro: quem lê o manual troca a peça certa, na hora certa.</li>
</ul>`,
'meca-2': `<p><strong>Nesta aula, você vai aprender...</strong> o método profissional de diagnóstico automotivo em seis passos — entrevistar, reproduzir, observar, ler códigos, isolar e reparar-testando —, traduzir sintomas clássicos ("não liga", trepida, puxa para um lado, vibra em alta) em causas prováveis por sistema, montar o calendário de manutenção preventiva que custa um décimo do reparo corretivo e equipar-se com as ferramentas básicas e seguras do dono do carro.</p>
<h2>O método de diagnóstico: do sintoma à causa</h2>
<p>Diagnóstico ruim é a troca de peças por palpite: troca-se vela, bobina, bico, e o problema continua porque ninguém entrevistou o sintoma. O mecânico experiente trabalha como médico: primeiro a anamnese. <strong>Quando</strong> o defeito aparece — motor frio ou quente, em subida, em curva, ao frear, ao acelerar, só em marcha lenta? <strong>Como</strong> começou — de repente após chuva, gradualmente, após uma revisão? Depois, <strong>reproduza</strong> você mesmo: sintoma que você não viu não está confirmado. Em seguida, <strong>observe</strong> com todos os sentidos: ruídos (metálico pode ser pré-ignição ("batida de pino"), rangido de correia, assobio de vazamento de vácuo), fumaças (azulada denuncia óleo queimando por anéis ou retentores; branca e densa, líquido de arrefecimento na câmara; preta, mistura rica demais) e cheiros (doce de etilenoglicol vazando = arrefecimento; queimado de embreagem patinando ou de isolação elétrica). Só então leia os códigos com o scanner, isole sistema por sistema com testes dirigidos e, ao reparar, <strong>refaça o teste original</strong> que evidenciou o sintoma. Diagnóstico é eliminação metódica, não adivinhação.</p>
<pre>METODO EM 6 PASSOS:
 1 ENTREVISTAR : quando? frio/quente? subindo?
                 freiando? acelerando? curva?
 2 REPRODUZIR  : confirme o sintoma voce mesmo
 3 OBSERVAR    : ruido? fumaca? cheiro?
                 azul=oleo | branco=agua/oleo
                 preto=combustivel demais
                 doce=arrefecimento vazando
 4 LER CODIGOS : scanner OBD-II (P0xxx powertrain)
                 Freeze frame = foto da falha
 5 ISOLAR      : sistema por sistema, teste por teste
                 (ex.: desliga bobina cilindro a
                  cilindro e ouve a mudanca)
 6 REPARAR     : corrija e REPITA o teste original</pre>
<h2>Sintomas clássicos e suas causas prováveis</h2>
<p>A tabela abaixo não substitui o teste, mas ordena a investigação. "Não liga" se divide em duas famílias: o motor <em>gira mas não pega</em> (falta combustível, faísca ou compressão) e o motor <em>nem gira</em> (bateria, alternador, motor de partida, imobilizador/código da chave). Trepidação em marcha lenta com lâmpada de injeção acesa aponta misfire: vela, bobina ou bico de um cilindro, ou coxim do motor rompido amplificando a vibração. Engasgo ao acelerar ("pifa") sugere corpo de borboleta sujo, sensor MAF/MAP contaminado ou filtro de ar saturado, que empobrecem ou enriquecem indevidamente a mistura. Puxar para um lado ao pilotar pode ser alinhamento, freio dianteiro travando de um lado ou pneu com pressão desigual; vibração só em alta velocidade pede balanceamento, roda empenada, pivô/bandeja com folga ou pneu deformado. Falha após chuva costuma ser umidade em bobinas e cabos: seque, limpe conectores e considere spray hidrofóbico apropriado — problema intermitente de origem elétrica some e volta com a umidade.</p>
<pre>"NAO PEGA" - motor gira mas nao pega:
  combustivel (bomba fraca, bico travado,
  filtro entupido) | faisca (vela, bobina,
  sensor de rotacao) | compressao (rara)
"NAO GIRA" - nem sinal de partida:
  bateria descarregada, alternador que nao
  carrega, motor de partida, imobilizador

TREPIDA em marcha lenta: misfire (P030x),
  vela/bobina/bico, coxim do motor (mount)
PIFA ao acelerar: corpo de borboleta sujo,
  MAF/MAP, filtro de ar saturado
PUXA PARA UM LADO: alinhamento, freio
  travado de um lado, pressao desigual
VIBRA EM ALTA: balanceamento, roda empenada,
  pivos/bandejas com folga, pneu deformado
FALHA APOS CHUVA: umidade em bobina/cabos
  -&gt; seque, limpe conectores, proteja</pre>
<h2>Manutenção preventiva: o calendário que salva</h2>
<p>Manutenção preventiva é a tradução financeira do bom senso: cada item barato trocado no prazo evita um item caro quebrado fora de hora. O óleo e o filtro seguem o manual (tipicamente 10 mil km ou seis meses, o que vier primeiro, com especificação exata de viscosidade e norma do fabricante). Velas de irídio duram 60–100 mil km, as de cobre/paládio, 20–40 mil; fluido de freio, dois anos; líquido de arrefecimento, dois a quatro anos conforme o aditivo; fluido de câmbio automático, mesmo quando o folheto diz "lifetime sealed", a experiência das transmissões mostra que trocas entre 40 e 80 mil km evitam patinação e quebra prematura — siga o manual do seu modelo e guarde comprovantes. A correia dentada fecha o ciclo crítico: kit completo (correia + tensionadores + polias, e bomba d'água quando acionada por ela) entre 60 e 80 mil km ou pelo prazo em anos, o que ocorrer primeiro. Pastilhas de freio vivem de 30 a 50 mil km conforme o estilo de condução; pneus pedem rodízio a cada 10 mil km, pressão conferida mensalmente (cada 1 psi a menos aumenta consumo e desgaste de ombros) e alinhamento/balanceamento anuais ou após impactos. Filtros de ar, cabine e combustível completam o ciclo de respiração do carro.</p>
<pre>PREVENTIVA (manual do fabricante manda):
 OLEO + filtro ....... 10 mil km ou 6 meses
 VELAS ................ 20-40 mil (iridio 60-100 mil)
 FLUIDO DE FREIO ...... 2 anos (higroscopico!)
 ARREFECIMENTO ........ 2-4 anos conforme aditivo
 FLUIDO CAMBIO AUTO ... 40-80 mil km (mesmo "sealed")
 CORREIA DENTADA ...... kit completo 60-80 mil km
 PASTILHAS DE FREIO ... 30-50 mil km (dirigir conta)
 PNEUS ............... rodizio 10 mil, pressao mensal
 FILTROS ............. ar, cabine, combustivel
 SUSPENSAO ........... inspecao anual apos 60 mil

Conta que convence:
 preventiva completa ano .......... ~R$ 1.500
 cabeçote + mao de obra ........... R$ 5.000+
 motor fundido .................... R$ 12.000+
 Regra de ouro: prevenir custa ~1/10 de corrigir</pre>
<h2>Torque, ferramentas e o kit do dono</h2>
<p>Aperto não é força bruta: é torque especificado, medido em728 newton-metro, e convertido com chave torquímetro calibrada. Rodas apertam com o padrão em estrela, por etapas, e reapertar após os primeiros 50–100 km é boa prática. O kit doméstico sensato inclui macaco hidráulico compatível com o veículo (nunca confie só no macaco de emergência para trabalhar sob o carro), cavaletes com capacidade folgada, chave de roda, torquímetro, manômetro de pneu, scanner Bluetooth OBD-II e um caderno ou planilha de bordo com datas e quilometragens de cada serviço. Fluido de freio e aditivos entram com critério: produto correto, especificação correta, sem misturar normas incompatíveis. Ferramenta errada transforma serviço de uma hora em dano de um dia: ferramenta certa é parte do diagnóstico.</p>
<ol>
<li><strong>Macaco + cavaletes + cunhas:</strong> primeiro a segurança, sempre. Carro levantado só no macaco e você por baixo é a receita do acidente fatal.</li>
<li><strong>Torquímetro:</strong> parafuso de roda, tampa de válvula e cabeçote apertam ao torque do manual — folga vaza e vibra, excesso espana e trinca.</li>
<li><strong>Scanner OBD-II Bluetooth (R$ 100–300):</strong> lê códigos e dados ao vivo; guarde o freeze frame antes de apagar qualquer coisa.</li>
<li><strong>Manômetro e registro de bordo:</strong> pressão mensal e histórico de manutenções valem mais que qualquer "olho clínico".</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL: nunca trabalhe sob veículo apoiado apenas no macaco — use cavaletes em pontos estruturais do manual, cones e calços nas rodas opostas. Fluido de freio é cáustico e higroscópico; líquido de arrefecimento quente pressurizado queima a pele: abra o reservatório só com o motor frio e longe do rosto.</div>
<div class="tip">💡 Regra de ouro da oficina honesta: manutenção preventiva custa cerca de um décimo do reparo corretivo. Carro bem cuidado é economia pura — e dono que entende o básico não é refém de oficina, mas também sabe reconhecer quando o serviço deve ir para o profissional. Oficina boa é parceira, não inimiga: leve histórico, peça orçamento por escrito e compare.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte a tabela de sintomas do seu carro: registre três comportamentos atuais (ruído, vibração, consumo) e, para cada um, escreva a hipótese por sistema e o primeiro teste barato que confirmaria ou descartaria a hipótese.</li>
<li>Com o scanner, leia os códigos atuais (se houver), anote o freeze frame completo (rotação, temperatura, velocidade) e só depois apague — explicando por escrito o que cada código significa antes de trocar qualquer peça.</li>
<li>Construa o calendário preventivo dos próximos 24 meses do seu veículo a partir do manual: data, quilometragem estimada, item, custo estimado e onde será feito. Some o total anual e compare com o preço de um único reparo corretivo típico.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Diagnóstico profissional segue método: entrevistar, reproduzir, observar, ler códigos, isolar por sistema e reparar repetindo o teste original.</li>
<li>Sintomas clássicos apontam sistemas: "gira e não pega" é combustível/faísca/compressão; "nem gira" é bateria, alternador, partida ou imobilizador.</li>
<li>Trepidação em lenta é misfire até prova em contrário; engasgo ao acelerar sugere borboleta, MAF/MAP ou filtro; vibração em alta é balanceamento, roda ou pivô.</li>
<li>Preventiva no manual — óleo, velas, fluidos, correia, freios, pneus e filtros — custa cerca de um décimo da corretiva e preserva o valor de revenda.</li>
<li>Torquímetro, cavaletes, scanner e registro de bordo são a diferença entre dono cuidadoso e dono refém da oficina.</li>
</ul>`,
'marc-1': `<p><strong>Nesta aula, você vai aprender...</strong> a montar uma bancada mínima funcional, entender a madeira como material vivo — umidade, grão, defeitos e espécies brasileiras —, dominar as seis junções que resolvem 90% dos projetos (de esquadro a rabo de andorinha), usar cola e parafuso com critério técnico e aplicar o método "medir duas vezes, cortar uma" com desenho, lista de cortes e teste em seco antes da cola definitiva.</p>
<h2>A bancada: o espaço que cria o artesão</h2>
<p>Marcenaria começa antes da primeira tábua: começa na bancada bem montada, porque bancada bagunçada produz peça torta. O kit mínimo viável combina corte (serra circular manual ou tico-tico; a serra de bancada/mesa é o primeiro grande upgrade quando o orçamento permite, pois transforma o corte em operação repetível e segura), lixamento (lixadeira orbital com discos de várias gramaturas), furação e fixação (parafusadeira/furadeira com jogo de brocas), grampos — sempre mais grampos do que você acha necessário, quatro a seis para começar — e instrumentos de referência: esquadro metálico, fita métrica de qualidade, nível e lápis de carpinteiro. Iluminação boa (luz lateral rasante revela imperfeições na hora do acabamento), coleta de pó (aspirador de pó potente acoplado às máquinas) e piso firme completam o ateliê mínimo. Princípio organizador: tudo o que você usa toda hora fica ao alcance da mão sem você soltar a peça; tudo o que espirra pó fica longe do que vai receber acabamento.</p>
<pre>BANCADA MINIMA VIÁVEL:
  Serrotes/tico-tico ou circular manual
  Lixadeira orbital + discos 80/120/180/220
  Parafusadeira/furadeira + brocas e bits
  Grampos: 4 a 6 (nunca sao demais)
  Esquadro metalico, fita metrica, nivel 60cm
  Upgrade n.1: serra de mesa (corte repetivel)

Fluxo da bancada:
  Medir -&gt; Marcar -&gt; Cortar (fora da linha)
  -&gt; Aplainar/lixar -&gt; Teste em seco
  -&gt; Colar/parafusar -&gt; Acabar</pre>
<h2>A madeira: entendendo o material vivo</h2>
<p>Madeira não é material morto de prateleira: é material higroscópico que troca água com o ambiente, expande e retrai acompanhando a umidade do ar, e trabalha de forma diferente no sentido do comprimento (estável) e no sentido radial/tangencial (pode mover milímetros importantes numa porta). Por isso a regra de ouro é comprar madeira já seca, entre 12% e 15% de umidade para uso interno, ou secá-la você mesmo empilhando com espaçadores (sarrafos) em local arejado e protegido de sol direto, por meses — madeira verde racha, empena e abre juntas. O <strong>grão</strong> orienta tudo: o corte longitudinal acompanha o grão e produz peças resistentes; cortar contra o grão arranca lascas (tear-out). Defeitos pedem leitura: nós podem virar destaque estético ou ponto fraco conforme o esforço; fissuras de topo (fendas nas extremidades) exigem corte de sobra ou selagem; brocas de cupim denunciam infestação que se trata com produto específico e, em peças estruturais, com descarte. Espécies brasileiras de uso corrente: eucalipto (rápido, barato e estável se bem seco — o padrão do marceneiro moderno), pinus (leve, macio e fácil, ideal para internas e estruturas pintadas), madeiras nobres de alta densidade como ipê (extremamente durável para externos, exige origem certificada e manejo legal) e mestres como mogno (controlado por legislação ambiental — compre sempre com nota e procedência).</p>
<pre>ESPECIES (uso corrente no Brasil):
 Eucalipto: barato, estavel se SECO (padrao)
 Pinus: leve, facil, p/ internas/pintura
 Ipe: durissima, externa, certificacao legal
 Mogno/jequiritiba: nobres, controlar origem

UMIDADE ALVO: 12-15% (uso interno)
 Secagem natural: empilhar com sarrafos
 espaçadores, local arejado, sem sol direto
 Madeira verde = racha, empena, abre junta

GRAO: corte alonga o grao = resistente;
 contra o grao = lasca (tear-out).
DEFEITOS: no (ponto fraco/destaque), fenda
 de topo (corte a sobra), cupim (tratar/descartar)</pre>
<h3>Orientação do grão e movimentos da madeira</h3>
<p>Num tampo de mesa, as tábuas devem ter o grão orientado no mesmo sentido longitudinal, e a fixação à base precisa permitir movimento: parafusos em furos alongados (rasgos) na mão francesa ou botão de madeira permitem que o tampo "respire" sem empenar ou rachar. Em portas e painéis, o quadro flutuante dentro da moldura é a solução clássica: o painel encaixa sem cola nas laterais para expandir livremente. Quem cola tampo maciço de ponta a ponta sem prever movimento está fabricando uma rachadura com data marcada.</p>
<h2>As 6 junções que resolvem 90% dos projetos</h2>
<p>Junção é onde projeto vira móvel ou vira sucata. A <strong>junta de esquadro (butt joint)</strong>, duas peças em "L" topo a topo, é a mais simples: cola de topo sozinha é fraca (fibra contra fibra), então reforça-se com cavilhas, parafusos ou cantoneiras. A <strong>cavidade e rebaixo (dado/rabbet)</strong> — um rebaixo longitudinal que recebe a borda da outra peça — é o padrão de caixas, prateleiras e gavetas: rígido, bonito e rápido de executar com serra e formão. A <strong>lingueta e rebaixo</strong> (tongue-and-groove) reforça painéis e fundos. A <strong>macho e fêmea (mortise-tenon)</strong>, espiga que entra no encaixe esculpido, é a junção estrutural real de cadeiras, portas e bancos: cola em todas as faces, cunhada quando se quer travar sem parafuso. A <strong>meia-esquadra com cavilhas (dowels)</strong> une cantos a 45° com discrição e resistência mecânica, guiada por gabarito de furação. E a joia da coroa, o <strong>rabo de andorinha (dovetail)</strong>, trava mecanicamente duas peças sem implorar força à cola — a escolha para gavetas finas e caixas que serão abertas durante décadas; executa-se com serra de dorso fino ou tico-tico e acerta-se com formão e lima.</p>
<pre>1 ESQUADRO (butt): topo x topo. Fraca na cola;
   reforcar com cavilha/parafuso/cantoneira.
2 DADO/REBAIXO: encaixe em L rebaixado.
   Padrao de caixas e prateleiras. Rigida.
3 LINGUETA E REBAIXO: lingueta num lado,
   ranhura no outro. Paineis e fundos.
4 MACHO E FEMEA (mortise-tenon): espiga no
   encaixe esculpido. Cadeiras, portas, bancos.
   Cola em todas as faces + cunha se preciso.
5 MEIA-ESQUADRA + CAVILHAS: cantos a 45 graus
   com pinos de madeira. Discreta e forte.
6 RABO DE ANDORINHA: trava mecanica sem parafuso.
   Gavetas e caixas finas. Serra fina + formao.</pre>
<h2>Cola e parafuso: a dupla imortal</h2>
<p>A cola PVA (branca ou amarela, para madeira) bem aplicada forma juntas mais fortes que a própria madeira: na ruptura, a madeira quebra antes da cola, porque a cola penetra nos poros e polimeriza ligando fibras vizinhas. O segredo está na superfície (limpa, sem poeira de lixamento, sem brilho de óleo), na quantidade (camada fina e contínua, sem excesso escorrendo), na pressão (grampos por 30–60 minutos, cura completa em 24 horas) e no tempo de abertura (trabalhe dentro dos minutos úteis do rótulo). Parafuso, por sua vez, pede <strong>pré-furo sempre</strong> — madeira dura racha sem ele — e, em alvenaria, bucha adequada ao substrato (maciça × cerâmica vazada). Cavilhas de madeira são reforço estético e mecânico ao mesmo tempo: dois pinos por junta de esquadro valem mais que quatro parafusos aparentes. Erro clássico: parafusar a seco em madeira densa sem pré-furar e ainda comemorar a "força" — até a primeira fenda aparecer.</p>
<ol>
<li><strong>Cola PVA:</strong> superfície limpa e justa, camada fina e contínua, grampos sem aperto excessivo (excesso espreme a cola para fora e deixa a junta faminta), cura de 24 h antes de carregar.</li>
<li><strong>Parafuso:</strong> pré-furo com broca um pouco menor que o corpo do parafuso, escareação para a cabeça assentar, e bucha certa para alvenaria.</li>
<li><strong>Cavilhas:</strong> gabarito de furação garante alinhamento dos furos nos dois lados; cola nas cavilhas e pressão moderada.</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL: serra circular e serra de mesa cortam sem piedade e sem segunda chance — use empurrador e guia sempre, nunca passe a mão sobre a linha de corte para "conferir", e proteja olhos, ouvidos e pulmões: pó fino de madeira (e formaldeído de MDF/MDP) é cancerígeno em exposição prolongada. Óculos, protetor auricular, máscara PFF2 e exaustão são equipamentos do ofício, não acessórios opcionais.</div>
<h2>Método: medir 2×, cortar 1×</h2>
<p>O método profissional é uma sequência que não se pula: desenho à mão com todas as medidas; lista de materiais e de cortes otimizada (aproveitar a chapa/tábua no menor número de cortes, com sobra de segurança de 5–10 mm em cada peça); marcação com esquadro e ponta fina (a linha é a promessa do corte); corte <strong>fora da linha</strong>, deixando 1 mm para ajuste com plaina, formão ou lixa; e <strong>teste em seco</strong> — monte tudo sem cola, confira esquadro nas diagonais e só então desmonte, cole e grampeie. Cada etapa pulada volta como retrabalho: peça fora de esquadro não cola certa por mais grampo que você coloque. Primeiro projeto real recomendado: uma banqueta simples ou um suporte de celular em madeira maciça, com uma junta de esquadro com cavilha e acabamento em óleo — tamanho pequeno, aprendizado completo.</p>
<pre>SEQUENCIA QUE NAO SE PULA:
 1 Desenho com medidas (papel serve)
 2 Lista de materiais + lista de cortes
   otimizada (sobra 5-10 mm por peca)
 3 Marcar com esquadro e lapis fino
 4 Cortar FORA da linha (deixar 1 mm)
 5 Ajuste fino: plaina / formao / lixa
 6 TESTE EM SECO: montar sem cola, conferir
   diagonais iguais (= esquadro perfeito)
 7 Entao sim: colar, grampear, curar 24 h</pre>
<div class="tip">💡 Errar é o método: cada projeto imperfeito ensina exatamente a medida que o próximo vai acertar de primeira. Fotografe seus erros com a mesma atenção dos acertos, anote a causa e transforme a bancada num caderno de laboratório — é assim que amador vira marceneiro profissional.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Projete no papel um banqueta de 45 cm de altura com tampo de 35 × 35 cm: desenhe vistas, liste materiais com sobra de 10 mm por peça e indique a junção escolhida para cada encontro, justificando a escolha.</li>
<li>Execute duas amostras de 15 cm: uma junta de esquadro com cavilhas e uma de dado em L. Cole, grampeie, cure 24 h e teste a resistência torcendo à mão; registre qual método de reforço você usaria em prateleira carregada e por quê.</li>
<li>Monte um painel-teste de madeira verde versus madeira seca ao lado de uma janela por sete dias, fotografando diariamente: documente empenamento, fendas e movimento, e conclua por que a umidade inicial decide a qualidade da junta.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Bancada mínima funcional combina corte, lixamento, furação, grampos e instrumentos de referência; serra de mesa é o primeiro upgrade estrutural.</li>
<li>Madeira é material vivo: umidade de 12–15%, grão orientado e secagem correta decidem se a peça racha, empena ou envelhece bem.</li>
<li>Seis junções resolvem 90% dos casos: esquadro reforçado, dado, lingueta, macho-fêmea, meia-esquadra com cavilha e rabo de andorinha.</li>
<li>Cola PVA bem aplicada supera a madeira; parafuso pede pré-furo; cavilha discreta reforça sem aparecer.</li>
<li>Método "medir 2×, cortar 1×" com desenho, lista otimizada, corte fora da linha e teste em seco separa o artesão do retrabalho.</li>
</ul>`,
'marc-2': `<p><strong>Nesta aula, você vai aprender...</strong> transformar madeira bruta em peça com acabamento profissional — preparação da superfície em degraus de lixamento, escolha entre verniz, stain, esmalte, óleo e cera conforme o uso —, precificar projetos com fórmula explícita de material, horas, overhead e margem, executar os produtos que pagam a oficina (painéis ripados, mesas industriais, home office planejado) e operar o ateliê com segurança respiratória, auditiva e contra incêndio.</p>
<h2>Acabamento: 70% do resultado é preparação</h2>
<p>A diferença entre trabalho amador e profissional quase nunca está no produto aplicado por último: está na preparação. Um acabamento sobre superfície mal preparada mostra cada arranhão a 120 sob o verniz, porque o acabamento transparente não esconde — ele evidencia. A sequência clássica de lixamento progressivo — 80, depois 120, 180 e 220 — remove marcas de serra e plaina sem pular degraus: pular de 80 para 180 deixa riscos profundos do disco grosso que o disco fino não alcança, e eles reaparecem assim que o óleo ou verniz molha a madeira. Aspire o pó entre cada gramatura (pó grosso sobre lixa fina vira lama abrasiva), quebre levemente as arestas com uma passada de lixa 220 dobrada na mão (o "quebra-vivo" que transforma canto vivo em acabamento caro ao tato) e só então aplique. Em superfícies a pintar com esmalte opaco, a preparação inclui massa para madeira nos poros e nós, lixamento da massa curada e primer — o esmalte revela, com crueldade fotográfica, cada imperfeição não corrigida.</p>
<pre>PREPARO (70% do resultado):
 Lixa progressiva: 80 -&gt; 120 -&gt; 180 -&gt; 220
 Nao pular grama: risco grosso fica sob verniz
 Aspirar o po entre gramaturas
 Quebrar arestas (lixa 220 dobrada na mao)
 P/ esmalte opaco: massa + primer + lixar

APLICAÇAO:
 Pano/esponja ou pistola, camadas FINAS
 Lixar leve (220) entre demaos
 Ambiente sem poeira, ventilado
 Po de lixamento entre demaos = defeito</pre>
<h2>Escolhendo o acabamento: verniz, stain, óleo, cera</h2>
<p>Cada acabamento resolve um problema diferente. O <strong>verniz</strong> forma película dura sobre a superfície: protege e realça o grão; o incolor interno serve a móveis, o marítimo ou de alta resistência ao UV, a externos e peças que veem água. O <strong>stain</strong> (mancha corante) pigmente a madeira sem esconder o veio: escurece ou tinge mantendo o desenho do grão visível — ideal para uniformizar lotes de madeira de tons diferentes. O <strong>esmalte</strong> sintético ou à base d'água entrega cor sólida e total: é o acabamento do móvel nórdico branco, do planejado colorido, e exige preparação impecável. O <strong>óleo de linhaça polimerizado ou óleo de tungue</strong> penetra nos poros em vez de formar película espessa: realça tons, deixa toque natural e madeira respirando, com manutenção simples (nova demão onde desgastou, sem lixar tudo). A <strong>cera</strong> de abelha/carnaúba aplicada sobre óleo ou goma-laca dá brilho suave e toque premium a peças decorativas prontas. Mesa de jantar com uso diário pede verniz ou óleo endurecido; painel decorativo pede stain ou óleo; bancada de cozinha pede acabamento alimentarmente seguro após cura completa (óleo mineral/vegetal próprio para contato com alimentos, conforme o fabricante).</p>
<pre>VERNIZ   : pelicula dura. Interno x maritimo (UV/agua)
STAIN    : cor + graao visivel (uniformiza lotes)
ESMALTE  : cor solida total (preparo impecavel)
OLEO     : penetra, toque natural, manutencao facil
           linhaça polimerizado / tungstenio (tung)
CERA     : brilho suave sobre oleo/goma-laca
           (movel pronto, toque "caro")

Teste rapido de escolha:
 agua pinga e mancha? -&gt; externo: verniz maritimo
 quer so escurecer? -&gt; stain
 cor fechada? -&gt; esmalte (+primer)
 quer toque natural? -&gt; oleo + cera</pre>
<h2>Projetos que vendem: do hobby à renda</h2>
<p>O mercado paga por três coisas: problema resolvido, estética reconhecível e prazo cumprido. Os campeões de venda em marcenaria contemporânea brasileira são os <strong>painéis ripados</strong> (ripas de madeira maciça ou MDF amadeirado sobre estrutura, frequentemente com fita LED embutida — o hit do design de interiores), as <strong>mesas de madeira maciça com base metálica</strong> em estilo industrial (o tampo é a estrela, a base se compra ou se encomenda a serralheiro parceiro), as <strong>prateleiras flutuantes e nichos modulares</strong>, as <strong>cabeceiras de cama</strong> combinando madeira e estofado, o <strong>home office planejado</strong> (demanda que explodiu com o trabalho remoto: mesa sob medida, estante, divisor de ambiente) e o mobiliário de jardim — pergolados, bancos, espreguiçadeiras e decks em madeiras duráveis certificadas. Cada um tem curva de aprendizado: ripado ensina precisão repetitiva (espaçamentos iguais ao décimo de milímetro percebidos a metros de distância); mesa industrial ensina colagem de tampo e movimento da madeira; home office ensina medição de ambiente real e compatibilização com elétrica e tomadas do cliente.</p>
<ul>
<li><strong>Painéis ripados com LED:</strong> estrutura de sarrafos, ripas espaçadas com gabarito, fita LED difusa atrás — acabamento de alto impacto com processo repetitivo.</li>
<li><strong>Mesa industrial:</strong> tampo maciço colado com grampos longos, base metálica em perfil — o clássico que sustenta preço premium.</li>
<li><strong>Home office sob medida:</strong> mesa + estante + suporte de CPU/cabos, medidos no ambiente com milímetros reais, não com a planta do construtor.</li>
<li><strong>Jardim e externo:</strong> deck, pergolado e banco em madeira durável certificada com acabamento UV — ticket alto, sazonalidade de primavera/verão.</li>
</ul>
<h2>Precificação: a fórmula do marceneiro</h2>
<p>Preço de marcenaria se constrói, não se chuta. Some <strong>material</strong> (madeira com perda de corte de 10–15%, cola, parafuso, acabamento, ferragens, LED e estrutura), <strong>horas de mão de obra</strong> multiplicadas pelo seu valor-hora (some tudo o que você faz: desenho, compra, corte, montagem, acabamento, instalação e deslocamento — não só o tempo de serra), <strong>overhead</strong> (energia, desgaste e amortização de ferramentas, transporte, aluguel proporcional) e só então aplique a <strong>margem</strong> sobre o subtotal (30–50% em peça sob medida bem posicionada). O exemplo abaixo usa um painel ripado de 2,5 m. O erro fatal do iniciante é cobrar "material mais um trocado": no fim do mês trabalhou de graça para o cliente e ainda pagou para entregar. Orçamento vai <strong>por escrito</strong>, com escopo detalhado (medidas, material, acabamento, o que está incluído e excluído), prazo, condições de pagamento e sinal de 50% antes do primeiro corte — nunca comece sem sinal.</p>
<pre>PREÇO = material + horas + overhead + margem

Exemplo - painel ripado 2,5 m:
 material (ripas+estrutura+fixacao+LED) R$ 400
 horas (12 h x R$ 40/h) ................ R$ 480
 overhead (ferramenta, energia, transp) R$ 120
 subtotal .............................. R$ 1.000
 margem 30-50%: ................. R$ 1.300-1.500

Sua hora-honesta:
 (custo mensal incluindo seu salario alvo)
 / (horas realmente faturaveis no mes)
 Ex.: R$ 6.000 / 120 h = R$ 50/h</pre>
<h2>Segurança no ateliê: o vilão é silencioso</h2>
<p>O pó fino de madeira é carcinogênico em exposição prolongada, e o MDF/MDP libera formaldeído — o "cheiro de móvel novo" é resina da chapa. Proteção respiratória com máscara adequada (PFF2 no mínimo para lixamento, respirador com filtro para aplicações de acabamento com solvente), óculos de proteção, protetor auricular (serra de mesa passa fácil de 90 dB) e luvas apenas fora das máquinas rotativas (luva presa em serra arranca o dedo junto) formam o uniforme do ofício. A coleta de poeira — extrator e aspirador acoplados a cada máquina — é controle de engenharia: protege pulmão hoje e evita a atmosfera explosiva de pó acumulado que, em oficinas fechadas, já causou explosões reais. Ferramentas de corte pedem empurrador e guia em serra de mesa, disco correto para o material, guarda reinstalada após cada troca de disco. Extintor ABC visível, nenhum inflamável (thinner, verniz, óleo de linhaça usado com panos — pano com óleo secando sozinho pode entrar em combustão espontânea) guardado em lata metálica fechada. Segurança de ateliê é produtividade: quem respira bem trabalha mais anos.</p>
<ol>
<li><strong>Respiração:</strong> PFF2 para poeirar, respirador com filtro químico para solventes; extração localizada nas máquinas.</li>
<li><strong>Olhos e ouvidos:</strong> óculos de impacto e abafador em qualquer operação de corte ou lixamento contínuo.</li>
<li><strong>Corte:</strong> empurrador, guia de corte paralelo, guarda no lugar; nada de luvas ou panos enrolados perto de disco girando.</li>
<li><strong>Incêndio:</strong> extintor ABC acessível e panos oleosos em lata metálica fechada — combustão espontânea de pano é um incêndio real e silencioso.</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL: panos embebidos em óleo de linhaça ou solvente, abandonados dobrados sobre a bancada, podem aquecer e entrar em combustão espontânea durante a noite — o incêndio começa sem faísca nenhuma. Guarde trapos oleosos sempre em recipiente metálico com tampa, longe de calor, e nunca durma com o ateliê cheio de pano oleoso espalhado.</div>
<div class="tip">💡 Carreira: marceneiro bom é escasso e bem pago — R$ 3–8 mil/mês em geral, mais nos nichos de planejados e madeira nobre. Instagram e portfólio fotográfico são a vitrine que elimina o intermediário: comece com um projeto de portfólio na casa de um familiar, fotografe o antes/durante/depois com boa luz e transforme cada peça entregue em anúncio permanente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Prepare duas amostras idênticas de pinus (uma com lixamento 80→220 completo, outra com salto 80→180): aplique o mesmo óleo nas duas e fotografe sob luz rasante, registrando quais riscos "desaparecem" em cada caso.</li>
<li>Precifique um projeto real seu (prateleira, painel ou mesa) pela fórmula completa — material com perda, horas medidas com cronômetro, overhead e margem — e compare com o preço que você cobraria por intuição. Explique a diferença.</li>
<li>Monte sua checklist de segurança do ateliê com foto de cada item no lugar: extração, EPIs, extintor, lata de panos oleosos e guarda da serra. Marque o que falta comprar nesta semana.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Acabamento é 70% preparação: lixamento progressivo sem pular gramaturas, aspiração entre passes e arestas quebradas decidem o verniz final.</li>
<li>Verniz protege, stain tinge sem esconder o grão, esmalte cobre tudo, óleo penetra com toque natural e cera finaliza — escolha pelo uso, não pela moda.</li>
<li>Painéis ripados, mesas industriais, home office e mobiliário externo são os projetos que pagam a oficina porque resolvem problema visível do cliente.</li>
<li>Preço = material + horas × valor-hora + overhead + margem, por escrito, com sinal de 50% antes do primeiro corte.</li>
<li>Pó de madeira e formaldeído de chapa são riscos ocupacionais reais: máscara, extração, proteção auditiva e lata metálica para panos oleosos são o básico inegociável.</li>
</ul>`,
'sold-1': `<p><strong>Nesta aula, você vai aprender...</strong> o que é soldar por fusão e por que a penetração — não a aparência — define qualidade, os três processos fundamentais (MIG/MAG, TIG e eletrodo revestido) com gases, consumíveis e amperagens típicas, os EPIs e cuidados ambientais que evitam queimaduras oculares, intoxicação por fumos e incêndio, e o preparo da junta — limpeza, ajuste, ponteado e posição — que responde por 80% de uma solda aprovada.</p>
<h2>O que é soldar: fusão, poça e cordão</h2>
<p>Soldar é unir metais por <strong>fusão</strong>: o arco elétrico (ou a chama) eleva a temperatura local acima do ponto de fusão do metal-base, as bordas derretem, um material de adição preenche a junta quando necessário, e ao solidificar forma-se o cordão de solda — uma peça única, contínua, cujas propriedades dependem de penetração, gás de proteção, velocidade e limpeza. Uma solda boa é quase invisível por fora porque por dentro fundiu de verdade: a interface metal-base/metal-de-solda não existe mais como linha fraca. O soldador experiente lê a <strong>poça de fusão</strong> como quem lê o velocímetro: brilhante e fluida demais pode indicar calor excessivo; opaca e "preguiçosa", falta de penetração — a temida fusão fria, que parece unida e descola sob carga. Solda não se aprende em vídeo: aprende-se queimando arame, repetindo cordões até a mão obedecer ao olho.</p>
<pre>SOLDA POR FUSÃO:
 Arco ~3.000-5.000 C derrete a borda das pecas
 (+) material de adicao preenche a junta
 Ao solidificar: uma peca unica (cordao)
 Qualidade = penetracao + protecao gasosa
            + velocidade + limpeza

Poça fluida demais  = calor excessivo
Poça "preguiçosa"   = falta de penetracao
"Stack of dimes"    = moedas empilhadas,
                      cordao regular (bom sinal)</pre>
<h2>Os 3 processos fundamentais</h2>
<p>O <strong>MIG/MAG</strong> (Metal Inert/Active Gas) alimenta arame contínuo através da tocha enquanto um gás protege a poça: o mais fácil de aprender e o mais produtivo para estruturas, chapas e serralheria. Gás CO₂ puro é barato e de boa penetração em aço carbono; a mistura 75% argônio/25% CO₂ (ou 80/20) dá arco mais suave, menos respingo e cordão mais bonito em chapas finas. O <strong>TIG</strong> (Tungsten Inert Gas) mantém o arco entre um eletrodo de tungstênio não consumível e a peça, enquanto a outra mão alimenta vareta de adição e o pedal (ou botão) controla a corrente: precisão e acabamento superiores para inox, alumínio e tubos, ao custo da maior curva de coordenação — pé, duas mãos e olho ao mesmo tempo. O <strong>eletrodo revestido</strong> (stick/SMAW) queima um eletrodo cuja cobertura gera gás protetor e escória sobre o cordão: dispensa garrafa de gás, tolera vento e sujeira moderada de campo, e é o "canivete suíço" estrutural — o E7018 é o eletrodo nobre de qualidade estrutural (baixo hidrogênio, cordão limpo), o E6010 é o de raiz forte em tubulação. Somam-se ainda o oxiacetileno (manutenção e brasagem tradicional), a brasagem (une sem fundir o metal-base, ideal para junções delicadas e materiais diferentes) e processos especiais industriais (plasma, arco submerso).</p>
<pre>MIG/MAG (arame continuo + gas):
 Gas: CO2 puro (barato, penetra) ou
      75% Ar / 25% CO2 (suave, menos respingo)
 Arame: 0,6-0,8 mm chapa fina; 1,0-1,2 mm estrutura
 Típico: 80-220 A conforme espessura

TIG (tungstenio + gas + vareta manual):
 Precisao maxima: inox, aluminio, tubos
 Argonio puro; aluminio pede CA (alta frequencia)
 O mais dificil: mao, mao e pe coordenados

ELETRODO REVESTIDO (stick):
 Sem gas externo; gerador de escoria protetora
 E7018: estrutural nobre | E6010: raiz forte
 Campo, vento, estrutura pesada</pre>
<h2>Parâmetros de partida por espessura e material</h2>
<p>Regra prática de bancada para MIG em aço carbono: cerca de <strong>25–30 A por milímetro de espessura</strong> em junta de topo com bom ajuste, ajustando pela observação da poça. Chapa de 1 mm pede algo como 60–90 A com arame fino e avanço rápido; 3 mm, em torno de 120–160 A; 6 mm, 180–220 A em múltiplos passes quando a junta exige. Porosidade em cordão que "estava bom" costuma ser gás acabando a meio do passe, bocal de tocha entupido ou distância bico-peça longa demais, que arrasta ar para dentro da proteção. Processo TIG pede corrente menor e controle fino — tipicamente 1 A por 0,03–0,04" (aprox. 25–30 A/mm em chapas finas de inox, com argônio dos dois lados do tubo — a "purga" interna que evita que a raiz oxide e fique com cores de arco-íris, sinal de proteção comprometida). Eletrodo revestido segue a tabela do fabricante do consumível: um E7018 de 3,25 mm trabalha tipicamente entre 110 e 160 A.</p>
<pre>REGRA MIG (aco carbono, junta de topo):
 ~25-30 A por mm de espessura (ajustar pela poça)
 1 mm:   60-90 A   arame 0,6-0,8 mm, rapido
 3 mm:   120-160 A arame 0,8-1,0 mm
 6 mm:   180-220 A multipasse se exigir

Bico-peça MIG: 10-15 mm (longo demais = poro)
Indica problema:
 Poro inesperado = gas acabando, bocal sujo,
 distancia longa, corrente de ar (vento)
 Purga TIG ausente = raiz colorida (oxidaçao)</pre>
<h2>Segurança: EPIs e ambiente não são opcionais</h2>
<p>O arco emite ultravioleta capaz de queimar a córnea em segundos de exposição direta: a "queimadura de olho de solda" dói de forma lancinante horas depois e incapacita. A máscara com filtro automático (tonalidade 9–13 regulável; 11–12 é o ponto de partida usual em MIG) e o vidro comum escuro substituindo apenas em emergência com tonalidade correta são inegociáveis — nunca solder "só um pontinho" olhando de lado. Faíscas a mais de 1.500 °C exigem jaqueta de raspa ou avental de couro, luvas de cano comprido, calçado de segurança fechado e perneiras quando se solda acima da cabeça; a roupa sintética derrete grudando na pele. Os fumos metálicos são tóxicos: ventilação localizada ou exaustão é requisito, e o caso clássico é o galvanizado — o zinco vaporiza e causa a febre dos fumos metálicos; remova o revestimento da zona de solda antes. Cilindros de gás presos com corrente em carrinho ou parede (válvula quebrada vira foguete), área limpa de inflamáveis num raio generoso, extintor ao alcance e nada de solda perto de tanque de combustível sem esvaziamento, limpeza e inertização técnicas.</p>
<ol>
<li><strong>Máscara automática (sombra 11–13):</strong> olhar o arco sem proteção queima a córnea; a dor do "olho de solda" aparece horas depois e dura a noite inteira.</li>
<li><strong>Vestimenta de raspa + luvas de cano + botas:</strong> faísca e respingo a mais de 1.000 °C furam roupa sintética e grudam na pele.</li>
<li><strong>Ventilação e fumos:</strong> exaustão localizada sempre; galvanizado pede remoção do zinco na zona, pigmentos e tintas pedem remoção mecânica prévia.</li>
<li><strong>Cilindros e incêndio:</strong> garrafas fixadas, longe de calor; extintor ABC por perto e área de no mínimo 3 m sem inflamáveis — faísca viaja longe e cai onde você não vê.</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL: nunca solde olhando o arco sem máscara adequada, mesmo "por um segundo" — a queimadura ultravioleta da córnea é uma das dores mais intensas que existem e chega sem avisar. E nunca solde sobre ou perto de recipientes que tiveram combustível sem preparo técnico profissional: vapor residual explode. Se a peça cheira a solvente ou gasolina, pare e chame quem sabe inertizar.</div>
<h2>Preparação da junta: 80% da solda boa</h2>
<p>Solda boa começa antes do arco: <strong>limpeza</strong> completa da zona (graxa, tinta, primer, ferrugem e carepa removidas com escova de aço, esmeril ou disco de desbaste — impureza vira poro, inclusão e trinca), <strong>ajuste</strong> com folga uniforme entre as peças (encostamento perfeito em chapa fina; abertura calibrada em chanfro para penetração total em chapa grossa), <strong>ponteado</strong> (tacks) firme a cada 10–20 cm para segurar o alinhamento sem distorcer, e escolha de <strong>posição</strong> começando sempre pela plana. Chanfro em V, X ou U distribui o metal de adição onde a penetração completa é necessária; raiz mal executada é o ponto de partida de quase toda falha em teste de qualificação. Distorção térmica se combate com sequência de pontos, travamento em gabaritos e passes alternados — a peça contrai ao esfriar e puxa a junta; quem solda correndo deixa a estrutura torta.</p>
<pre>PREPARO (antes do arco):
 1 LIMPEZA: graxa/tinta/ferrugem/carepa fora
    (impureza = poro, inclusao, trinca)
 2 AJUSTE: folga uniforme; chanfro p/ chapa grossa
    (V, X ou U conforme espessura e acesso)
 3 PONTEADO (tack): firme a cada 10-20 cm
    segura alinhamento sem distorcer
 4 POSIÇAO: plana primeiro (1F/1G);
    vertical e teto depois de dominar a plana
 5 Anti-distorção: pontos sequenciais,
    gabarito, passes alternados</pre>
<h2>Máquinas, consumíveis e curso</h2>
<p>O ponto de partida sensato para o iniciante é uma inversora MIG 220 V sincronizada (ou multiprocesso MIG/TIG/eletrodo) na faixa de R$ 1.500–3.500, alimentada por circuito dedicado de 16–20 A com DR — a máquina exige a sua própria tomada, aterramento e cabo dimensionado, não extensão de rolo. Gás vem em cilindro com regulador e fluxômetro: vazão típica de 10–14 L/min em MIG com bocal comum. Arame de 0,8 mm cobre a maior parte dos serviços de serralheria; 1,0–1,2 mm entra em estrutura. O aprendizado sério no Brasil é o curso do SENAI (padrão-ouro de qualificação) combinado com prática semanal deliberada: horas de arco semanais valem mais que semanas de vídeo. O "clico" da poça estável e o cordão em moedas empilhadas são viciantes — e se conquistam com repetição orientada.</p>
<div class="tip">💡 Solda se aprende soldando: escolha a plana, monte chapas de 3 mm limpas e ponteadas, e solde linhas retas até o cordão sair uniforme antes de qualquer peça real. Curso SENAI + bancada própria + 50 cordões de treino valem mais que qualquer máquina cara parada.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Prepare quatro chapas de aço carbono de 3 mm (limpeza completa, ponteado firme) e solde um cordão em junta de topo em posição plana, registrando amperagem, velocidade e aspecto da poça. Fotografe o cordão e identifique um defeito presente.</li>
<li>Compare três amostras em chapa galvanizada: sem remoção do zinco versus zona escovada antes de soldar. Registre porosidade e odor, e explique a febre dos fumos metálicos a partir do experimento.</li>
<li>Monte o posto de solda completo (máscara regulada, raspa, luvas, exaustão, cilindros fixados, extintor) e fotografe cada item no lugar certo — depois remova um item por vez e descreva qual acidente ele previne.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Soldar é fundir bordas e solidificar uma peça única: penetração e proteção gasosa definem qualidade, e a poça fluida demais ou preguiçosa denuncia o erro.</li>
<li>MIG/MAG é produtivo e rápido, TIG é precisão máxima, eletrodo revestido é o canivete de campo — cada processo com gás, consumível e faixa de corrente próprios.</li>
<li>Amperagem inicial segue a regra de 25–30 A/mm em aço carbono, ajustada pela leitura da poça, do bocal e do comportamento do arco.</li>
<li>Máscara correta, raspa, ventilação, cilindros fixados e área limpa de inflamáveis não são opcionais: UV queima córnea e fumo de zinco intoxica.</li>
<li>Limpeza, ajuste com folga uniforme, ponteado e posição plana respondem por 80% da solda aprovada — o arco só confirma o preparo.</li>
</ul>`,
'sold-2': `<p><strong>Nesta aula, você vai aprender...</strong> a anatomia do cordão perfeito e os ângulos de tocha que o produzem, a escalada das posições de solda da plana ao tubo 6G do certificado, as técnicas corretas por material — aço carbono, inox com purga, alumínio com trajetória própria e galvanizado com remoção do zinco — e o dicionário completo de defeitos (poro, escória, socavamento, fusão fria) com causa, prevenção e correção, além dos testes de qualidade que separam soldar bonito de soldar aprovado.</p>
<h2>Anatomia do cordão perfeito</h2>
<p>Um cordão de qualidade se reconhece à distância: largura uniforme ao longo de todo o passe, ondulações regulares como moedas empilhadas ("stacking dimes"), superfície sem poros visíveis, reforço (altura acima da superfície) moderado e transição suave para o metal-base nas bordas, sem socavamento (valeta no pé do cordão). Na técnica MIG, a tocha trabalha aproximadamente perpendicular à peça (90°) com ângulo de trabalho/avanço de 15–20° no sentido do deslocamento, permitindo empurrar a poça no passe de raiz ou puxá-la nos passes de acabamento conforme o eletrodos... — no eletrodo revestido a regra se ajusta: trabalha-se com ângulo de arraste, mantendo o arco curto, com o eletrodo inclinado 10–20° contra o avanço. A velocidade certa mantém a poça no tamanho onde o metal fundido molha as duas bordas sem escorrer: rápida demais, o cordão fica estreito, alto e sem fusão lateral; lenta demais, a poça acumula, o reforço cresce e surgem mordeduras e distorção. O soldador lê o cordão como uma partitura: cada ondulação irregular conta uma história de hesitação, mudança de velocidade ou ângulo errado.</p>
<pre>CORDÃO BOM:
 Largura uniforme | ondulacao regular
 (moedas empilhadas - "stacking dimes")
 Sem poro | sem socavamento excessivo
 Transicao suave p/ metal-base nas bordas

ANGULOS:
 MIG: tocha ~90 a peça, inclinar 15-20 graus
      no sentido do avanco (empurrar/puxar)
 Stick: eletrodo 10-20 graus contra o avanco,
      arco curto (3-4 mm), arraste constante
Velocidade: poça molha as 2 bordas sem escorrer
 Rapida demais = estreito e sem fusao lateral
 Lenta demais = reforço alto + mordedura</pre>
<h2>As posições de solda: a escalada do soldador</h2>
<p>As posições definem a dificuldade porque a gravidade deixa de trabalhar a seu favor. A <strong>plana (1F filete / 1G junta de topo)</strong> é a escola: poça estável, leitura fácil, cordão nasce redondo — todo soldador deve dominá-la antes de qualquer outra. A <strong>horizontal (2F/2G)</strong> pede controle do escorrimento lateral; a <strong>vertical (3F/3G)</strong>, geralmente ascendente, constrói o cordão como uma pequena prateleira que sustenta o passe seguinte — a posição nobre dos montadores de estruturas. A <strong>teto (4F/4G)</strong> inverte tudo: a poça quer cair no seu rosto, e a técnica vira desenho com o material antes de cair. O ápice clássico é a <strong>6G</strong>: tubo fixo a 45°, soldado em todas as posições numa única junta — é o exame que qualifica o soldador de tubulação industrial, com passe de raiz, enchimento e acabamento inspecionados. A progressão pedagógica é simples e inegociável: plana até o cordão sair de olhos fechados, depois horizontal, vertical, teto, tubo.</p>
<pre>1F/1G PLANA ......... escola (dominar primeiro)
2F/2G HORIZONTAL .... controla escorrimento lateral
3F/3G VERTICAL ...... ascendente: "prateleira" que
                      sustenta o passe seguinte
4F/4G TETO .......... gravidade contra voce
6G TUBO 45 GRAUS .... exame de qualificacao:
                      raiz + enchimento + acabamento
                      inspecionados em todas posicoes

Ordem de treino: plana -&gt; horizontal -&gt;
vertical -&gt; teto -&gt; tubo. Nao pule etapa.</pre>
<h2>Técnicas por material</h2>
<p>Cada material impõe seu protocolo. O <strong>aço carbono</strong> é o terreno de entrada: MIG básico para serralheria e chapa, eletrodo E7018 para estrutural qualificado. O <strong>aço inoxidável</strong> exige TIG para qualidade estética e sanitária; esquenta menos e mais devagar que o carbono, distorce mais, e a raiz precisa de purga de argônio interno para não oxidar — raiz com cores de arco-íris (azul, roxo, palha) denuncia proteção comprometida e fragilidade à corrosão. O <strong>alumínio</strong> possui camada de óxido de altíssimo ponto de fusão sobre metal que funde fácil: pede limpeza mecânica e química rigorosa, escova de inox dedicada (nunca a mesma do aço), MIG com roldana e liner de teflon (o arame macio amassa e trava no sistema comum) ou TIG em corrente alternada, que quebra o óxido a cada meio ciclo. O <strong>galvanizado</strong> exige a remoção do zinco da zona de solda (escovação/esmerilhamento até o metal-base limpo) antes do cordão: o zinco que vaporiza gera fumos tóxicos e bolhas que viram poros na junta.</p>
<pre>AÇO CARBONO: MIG serralheria; E7018 estrutural
INOX: TIG + purga de argonio interna
 Raiz colorida (azul/roxo/palha) = protecao falha
ALUMINIO: oxido funde a 2.072 C, metal a 660 C
 MIG: roldana + liner de teflon (arame amassa)
 TIG CA: quebra o oxido a cada meio ciclo
 Escova de inox DEDICADA (nunca misturar)
GALVANIZADO: remover o zinco da zona ANTES
 (fumos toxicos + poros se soldar sobre ele)</pre>
<h2>Defeitos: o dicionário da correção</h2>
<p>Defeito de solda tem defeito, causa e remédio — e o soldador aprende a cadeia completa. <strong>Porosidade</strong> (bolhas de gás presas no cordão) nasce de gás insuficiente ou contaminado, superfície suja, distância bico-peça longa ou corrente de ar roubando a proteção; corrige-se limpando, encurtando a tocha, conferindo vazão (10–14 L/min em MIG) e eliminando vento. <strong>Inclusão de escória</strong> é escória do passe anterior prendida sob o seguinte: causa é limpeza entre passes pulada, ângulo que fecha a vala ou corrente baixa demais para fluidificar; remove-se com picadeira e escova em cada passe, sem negociação. <strong>Socavamento (undercut)</strong>, a valeta no pé do cordão, vem de corrente excessiva ou ângulo de tocha que derrete a borda sem repô-la com metal; reduz-se a energia e trabalha-se com tecido (zigue-zague) correto nos cantos. <strong>Falta de fusão/fusão fria</strong> é o defeito mentiroso: a superfície parece unida, mas a interface não fundiu — nasce de energia baixa, velocidade alta ou ângulo que não aponta o arco para a junta; o teste destrutivo ou o ensaio de macroataque revela, e a prevenção é energia calculada e poça lida com calma. <strong>Trincas</strong> denunciam resfriamento rápido, material incompatível ou hidrogênio (eletrodo úmido!): eletrodo E7018 guardado aberto absorve umidade do ar em dias — estufa de manutenção a 100–120 °C devolve a qualidade.</p>
<pre>PORO: gas insuficiente/sujo, tocha longa,
  vento roubando protecao, superficie suja
  -&gt; limpar, encurtar bico-peça, conferir vazao
ESCORIA PRESA: limpeza entre passes pulada,
  vala fechada pelo angulo, corrente baixa
  -&gt; picadeira + escova em TODO passe
SOCAVAMENTO: energia alta ou angulo errado
  derrete o pe do cordao sem repor metal
  -&gt; reduzir corrente, tecer nos cantos
FUSAO FRIA: energia baixa / velocidade alta
  (parece unido, nao esta) - o defeito mentiroso
TRINCA: resfriamento rapido, eletrodo umido
  (E7018 absorve umidade: estufa 100-120 C)</pre>
<h2>Qualidade e ensaios: bonito não basta</h2>
<p>A inspeção visual apanha porosidade superficial, socavamento, reforço excessivo e desalinhamento — mas fusão fria e trinca subsuperficial escapam ao olho. A indústria responde com ensaios não destrutivos: <strong>líquido penetrante</strong> revela trincas superficiais por capilaridade; <strong>partícula magnética</strong> (materiais ferromagnéticos) acusa descontinuidades que chegam à superfície; <strong>ultrassom</strong> mapeia defeitos internos por eco; e <strong>radiografia</strong> fotografa a junta por dentro. Na bancada de aprendizagem, o ensaio destrutivo educa: corte uma junta de topo soldada, lixe e ataque com ácido apropriado (macroataque) para enxergar a penetração real do seu cordão — uma única seção transversal vale meses de impressão. O soldador qualificado é aquele cuja junta passa no ensaio, não na selfie: normas como AWS D1.1 (estrutural) e ASME IX (tubulação e caldeiras) definem critérios de aceitação por aplicação, e o certificado 6G abre as portas das obras industriais que pagam o dobro da diária de serralheria comum.</p>
<pre>INSPEÇAO VISUAL: poro, socavamento, reforço,
  alinhamento (pega o grosso; nao ve fusao fria)

ENSAIOS NAO DESTRUTIVOS:
 Liquido penetrante: trinca superficial
 Particula magnetica: so em material magnetico
 Ultrassom: mapa interno por eco
 Radiografia: foto da junta por dentro

Bancada: corte + macroataque ensina mais
 que qualquer video (ve a penetracao REAL)

Normas: AWS D1.1 (estrutural) / ASME IX (tubo)
Certificado 6G = tubo 45 graus qualificado</pre>
<div class="tip">⚠ SEGURANÇA REAL: eletrodo E7018 úmido gera hidrogênio na poça e trinca a solda horas depois do cordão pronto — guarde consumível aberto em estufa a 100–120 °C e descarte eletrodo que ficou exposto dias. E jamais solde galvanizado sem remover o zinco da zona: o vapor de zinco causa febre dos fumos metálicos (calafrios, febre alta, mal-estar por 24–48 h) e ainda porosa o cordão.</div>
<div class="tip">💡 A progressão que funciona: plana em chapa limpa até o cordão sair uniforme com qualquer mão, depois horizontal e vertical nas mesmas chapas, repetindo macroataque a cada estágio. Quem pula a plana e vai direto ao teto aprende defeito; quem domina a base aprende posição em dias.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Solde três cordões planos em chapa de 6 mm com amperagens crescentes (baixa, calculada, alta), corte e faça macroataque em cada um: identifique em qual aparece fusão fria e em qual aparece socavamento excessivo.</li>
<li>Repita o mesmo cordão em horizontal e vertical ascendente na mesma chapa, documentando velocidade, ângulo de tocha e defeitos típicos de cada posição com fotografias lado a lado.</li>
<li>Deliberadamente produza porosidade (afaste o bico 30 mm da peça por um trecho) e depois corrija encurtando a distância e limpando a superfície: fotografe o antes/depois e escreva a causa-raiz a partir do dicionário de defeitos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cordão perfeito tem largura uniforme, ondulação regular, transição suave e ausência de poros e socavamento, obtido com ângulo e velocidade corretos.</li>
<li>Posições escalam em dificuldade: plana (escola), horizontal, vertical ascendente, teto e tubo 6G a 45° do certificado industrial.</li>
<li>Cada material pede protocolo: carbono é a base, inox exige TIG com purga, alumínio pede teflon/CA e limpeza dedicada, galvanizado exige remoção do zinco.</li>
<li>Defeitos têm causa mecânica identificável — poro é gás, escória é limpeza pulada, socavamento é energia, fusão fria é energia baixa mascarada.</li>
<li>Qualidade se prova com ensaio: visual para superfície, penetrante e ultrassom para o interno, macroataque na bancada para aprender de verdade.</li>
</ul>`,
'agil-1': `<p><strong>Nesta aula, você vai aprender...</strong> a origem e os quatro valores do Manifesto Ágil de 2001, a estrutura completa do Scrum — papéis, artefatos e cerimônias —, como escrever user stories no formato Como/Quero/Para com critérios de aceitação, estimar em story points sem cair na armadilha de converter pontos em horas e o que significa "pronto" pela Definition of Done que torna o incremento realmente entregável.</p>
<h2>O Manifesto Ágil (2001) e a mudança de paradigma</h2>
<p>Em fevereiro de 2001, dezessete desenvolvedores experientes se reuniram numa estação de esqui em Utah e assinaram um documento curto que reorganizou como o mundo constrói software. O Manifesto Ágil declara quatro valores: <strong>indivíduos e interações</strong> acima de processos e ferramentas; <strong>software funcionando</strong> acima de documentação abrangente; <strong>colaboração com o cliente</strong> acima de negociação de contrato; e <strong>responder a mudanças</strong> acima de seguir um plano. Note o "acima de" com cuidado: não é "não documente nunca", "não faça plano" ou "contrato não importa" — é uma hierarquia. Quando os dois lados entram em conflito, o Agile manda pesar mais o lado esquerdo. O contexto era o fracasso dos modelos em cascata (waterfall): meses de especificação, meses de construção e a descoberta tardia de que o cliente queria outra coisa. O Agile inverte a aposta: entregue valor pequeno e cedo, mostre para quem usa, aprenda, ajuste e repita — ciclos curtos compram informação antes que o erro custe caro.</p>
<pre>MANIFESTO AGIL (2001) — 4 valores:
 1 Individuos e interacoes &gt; processos
 2 Software funcionando &gt; documentacao
 3 Colaboracao com cliente &gt; contrato
 4 Responder a mudancas &gt; seguir o plano

NAO e "anti-documento/anti-plano":
 e HIERARQUIA. Em conflito, pesa o lado esquerdo.
12 principios: entregas frequentes, mudanca
 bem-vinda, trabalho diario dev+negocio,
 individuos motivados, conversa face a face...</pre>
<h2>Scrum: papéis, artefatos e cerimônias</h2>
<p>O Scrum é o framework ágil mais difundido porque dá estrutura mínima sem burocracia. Nos <strong>papéis</strong>: o <strong>Product Owner</strong> é o dono do valor do produto — prioriza o backlog, decide o que entra primeiro e responde pelo resultado diante do cliente; o <strong>Scrum Master</strong> é guardião do processo e facilitador — remove impedimentos, protege o time de interrupções e atua como coach da cultura, não como chefe nem babá do time; e o <strong>Time de Desenvolvimento</strong>, de três a nove pessoas multifuncionais e auto-organizadas, decide <em>como</em> construir. Nos <strong>artefatos</strong>: o <strong>Product Backlog</strong> é a lista ordenada de tudo o que o produto pode conter, expressa em itens de valor (user stories); o <strong>Sprint Backlog</strong> é o plano do time para a sprint — objetivo, itens selecionados e tarefas; e o <strong>Incremento</strong> é o resultado utilizável ao fim da sprint, que só conta como incremento se satisfizer a Definition of Done. Nas <strong>cerimônias</strong>: a <strong>Sprint</strong> é o ciclo fixo de uma a quatro semanas (ritmo constante gera previsibilidade); o <strong>Planning</strong> acorda o objetivo e o escopo da sprint; a <strong>Daily</strong> de quinze minutos sincroniza o time (o que fiz, o que farei, o que me bloqueia — conversa de coordenação, não relatório ao PO); a <strong>Review</strong> demonstra o incremento a stakeholders reais e coleta feedback; e a <strong>Retrospectiva</strong> é o time melhorando o próprio processo — a cerimônia que faz todas as outras funcionarem.</p>
<pre>PAPEIS:
 Product Owner : dono do VALOR -&gt; prioriza backlog
 Scrum Master  : facilitador/coach do processo
                 (remove impedimentos; NAO e chefe)
 Time (3-9)    : multifuncional, auto-organizado
                 decide COMO construir

ARTEFATOS:
 Product Backlog = lista ordenada de valor
 Sprint Backlog  = plano da sprint (objetivo+itens)
 Incremento = funciona e passa na Definition of Done

CERIMONIAS:
 Sprint 1-4 sem (ritmo fixo) | Planning (objetivo)
 Daily 15' (sincronia) | Review (demo+feedback)
 Retrospectiva (melhoria do processo)</pre>
<h2>User Stories estruturadas: o átomo do backlog</h2>
<p>O item de backlog ágil clássico é a <strong>user story</strong>: uma frase curta na voz do usuário — "Como [usuário], quero [ação/função], para [benefício]". A frase sozinha, porém, não constrói nada: ela precisa de <strong>critérios de aceitação</strong> verificáveis, escritos em linguagem que PO, dev e QA leem igual. O formato Dado/Quando/Então (Given/When/Then) transforma desejo em teste: "Dado um usuário logado com carrinho cheio, quando ele confirma o Pix, então o pedido é criado e o estoque é baixado". Uma story bem escrita também respeita o mnemônico INVEST: Independent (independente de outras para poder repriorizar), Negotiable (detalhes negociáveis, não contrato), Valuable (valor para o usuário, não tarefa interna), Estimable (time consegue estimar), Small (cabe numa sprint) e Testable (critério de aceitação verificável). Story grande demais se quebra em fatias verticais — cada fatia entregue de ponta a ponta (tela + regra + banco + teste), nunca em camadas horizontais (só o banco hoje, só a tela mês que vem).</p>
<pre>FORMATO CLASICO:
 "Como [usuario], quero [acao], para [beneficio]."
 Ex.: "Como cliente recorrente, quero salvar meu
  endereco de entrega, para nao redigitar a cada pedido."

CRITERIO DE ACEITACAO (Dado/Quando/Entao):
 DADO usuario logado com carrinho cheio,
 QUANDO ele confirma o pagamento Pix,
 ENTAO o pedido e criado, estoque baixado
 e e-mail de confirmacao enviado em 1 min.

INVEST: Independent, Negotiable, Valuable,
 Estimable, Small, Testable
Story grande -&gt; quebrar em FATIAS VERTICAIS
 (ponta a ponta), nunca horizontais</pre>
<h2>Story points, velocidade e Definition of Done</h2>
<p>Estimativa ágil é <strong>relativa</strong>: o time compara histórias entre si a partir de uma referência conhecida (uma story de referência vale, digamos, 3 pontos) e atribui 1, 2, 3, 5, 8, 13… — a sequência de Fibonacci reduz a falsa precisão e força a conversa sobre tamanho real. Converter ponto em hora ("1 ponto = 1 hora") destrói o sistema: vira contabilidade disfarçada e o time infla pontos para "cumprir meta". A <strong>velocidade</strong> — pontos entregues e aceitos por sprint — é instrumento de previsão, não meta de cobrança: se o time entrega entre 28 e 34 pontos há quatro sprints, o PO planeja o roadmap nessa faixa; cobrar 40 pontos inventa comportamento de jogo. A <strong>Definition of Done</strong> é o contrato de qualidade do time: código revisado, testes passando, documentação mínima, acessibilidade básica e deployável. Sem DoD, "pronto" significa coisas diferentes para dev, QA e PO — e o incremento acumula dívida invisível que explode na release.</p>
<pre>ESTIMATIVA RELATIVA (nao em horas):
 Ref conhecida = 3 pts. Comparar: 1, 2, 3, 5, 8, 13
 (Fibonacci reduz falsa precisao)
 1 ponto =/= 1 hora (converter destroi o sistema)

VELOCIDADE: pts aceitos/sprint (media ultimas 4)
 Uso: PREVISAO do roadmap, nao meta de cobranca
 Ex.: time entrega 28-34/sprint -&gt; planejar nessa faixa

DEFINITION OF DONE (exemplo de time):
 [ ] codigo revisado   [ ] testes verdes
 [ ] acessivel (teclado+leitor)  [ ] docs minimas
 [ ] telemetria basica [ ] deployavel em producao
Sem DoD: "pronto" e opiniao, nao criterio</pre>
<div class="tip">⚠ ARMADILHA REAL: cobrar meta de pontos ("precisamos de 40 pontos nesta sprint") ou converter ponto em hora transforma estimativa em jogo — o time infla histórias, sprint vira teatro e a previsibilidade morre. Velocidade serve para o PO prometer datas com honestidade, não para o gestor cobrar produtividade: produtividade ágil se mede em valor entregue e aceito, não em pontos somados.</div>
<div class="tip">💡 Certificação acessível: Scrum Fundamentals ou PSM I (Scrum.org) e CSPO para Product Owners — baratas e pedidas em vagas. O estudo sério começa pelo guia oficial gratuito em scrumguides.org: 15 páginas que definem papéis, artefatos e eventos sem jargão de consultoria.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva dez user stories de um produto que você usa diariamente, no formato Como/Quero/Para, cada uma com dois critérios de aceitação em Dado/Quando/Então e marcação INVEST (qual é Small, qual precisa quebrar).</li>
<li>Estime três dessas histórias em story points usando uma referência conhecida e justifique as comparações em voz alta para um colega: quais incertezas apareceram durante a conversa de estimativa?</li>
<li>Redija a Definition of Done de um time de aplicativo de delivery: liste no máximo oito itens verificáveis e explique o que acontece com o incremento se um deles for ignorado.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O Manifesto Ágil hierarquiza: pessoas e interações, software funcionando, colaboração e mudança valem mais que processo, documento, contrato e plano.</li>
<li>Scrum dá papéis enxutos (PO, Scrum Master, time auto-organizado), três artefatos (backlogs e incremento) e cinco eventos com propósito distinto.</li>
<li>User story é frase de valor com critérios Dado/Quando/Então verificáveis, no espírito INVEST: pequena, testável e fatiável verticalmente.</li>
<li>Story points medem tamanho relativo, não horas; velocidade é média de previsão do PO, jamais meta de cobrança do gestor.</li>
<li>Definition of Done é o contrato de "pronto" do time — sem ela, cada cerimônia vira negociação sobre o que significa terminar.</li>
</ul>`,
'agil-2': `<p><strong>Nesta aula, você vai aprender...</strong> o fluxo contínuo do Kanban — visualizar, limitar trabalho em progresso (WIP) e medir lead e cycle time —, quando escolher Scrum, Kanban ou Scrumban, ler burn-down, velocity e métricas DORA sem transformar métrica em meta, aplicar ágil fora da TI (marketing, educação, vida pessoal) e reconhecer o fake agile que troca cerimônia por teatro.</p>
<h2>Kanban: visualizar, limitar e fluir</h2>
<p>O Kanban nasceu na Toyota e conquistou o trabalho do conhecimento porque ataca o desperdício mais invisível da empresa moderna: trabalho começado e não terminado. Seus princípios são diretos — <strong>visualizar</strong> o fluxo num quadro com colunas que representam etapas reais, <strong>limitar o WIP</strong> (work in progress, trabalho em andamento) em cada coluna, <strong>gerir o fluxo</strong> puxando trabalho quando há capacidade (pull, não push), tornar as políticas explícitas e melhorar continuamente a partir de dados. A regra de ouro cabe numa frase: <em>pare de começar e comece a terminar</em>. Um time com doze itens "em andamento" e zero entregas não é colaborativo; é congestionado — cada item aberto consome contexto, retrabalho e tempo de resposta. Com limite de WIP (por exemplo, "Fazendo: máx. 3"), o quadro força a conversa que resolve gargalo: o cartão parado há seis dias em revisão não está esperando mão de obra, está esperando permissão para terminar.</p>
<pre>PRINCIPIOS KANBAN:
 1 Visualizar o trabalho (quadro = verdade)
 2 Limitar WIP (trabalho em progresso)
 3 Gerir o fluxo (puxar, nao empurrar)
 4 Politicas explicitas (regras visiveis)
 5 Melhorar continuamente (com dados)

QUADRO:
 A FAZER        | FAZENDO (max 3) | EM REVISAO (max 2) | FEITO
  [cartao]      | [   ] [   ] [   ] | [  ] [  ]      |

Pare de comecar, comece a TERMINAR:
 WIP alto = lead time alto = cliente espera
</pre>
<h2>Lead time, cycle time e a Lei de Little</h2>
<p>Duas métricas governam o fluxo. O <strong>cycle time</strong> mede quanto tempo um item leva do início do trabalho até estar pronto ("em andamento" até "feito"). O <strong>lead time</strong> é mais amplo: do momento em que o pedido entra no sistema até a entrega ao cliente — inclui a fila de espera, que em geral domina o total. A relação entre eles é a <strong>Lei de Little</strong>: tempo médio no sistema = itens em andamento ÷ taxa de conclusão. Em números: se um time mantém em média 9 tarefas abertas e conclui 3 por dia, cada tarefa espera cerca de 3 dias no sistema; se reduzir o WIP para 6 mantendo a vazão, o tempo cai para 2 dias sem ninguém trabalhar mais rápido. É por isso que limitar WIP é a alavanca mais barata de velocidade que existe: você não acelera pessoas, remove fila.</p>
<pre>CYCLE TIME: inicio do trabalho -&gt; pronto
LEAD TIME : pedido entra -&gt; entregue ao cliente
 (inclui tempo de fila em "A FAZER")

LEI DE LITTLE: tempo medio = WIP / vazao
 Ex.: WIP 9, conclui 3/dia -&gt; 3 dias no sistema
      WIP 6, conclui 3/dia -&gt; 2 dias (sem acelerar!)
Conclusao: limite WIP -&gt; lead time cai sozinho
Meça a DISTRIBUIÇAO (percentil 85), nao so a media</pre>
<h2>Scrum × Kanban × Scrumban: escolhendo o método</h2>
<p>Scrum, Kanban e Scrumban não são times rivais; são respostas para demandas diferentes. O <strong>Scrum</strong>, com sprints fixas, papéis definidos e cerimônias de inspeção, encaixa em construção de produto com escopo negociável a cada ciclo e stakeholders que querem demonstrações periódicas. O <strong>Kanban puro</strong>, sem sprints, governado por pull e limites de WIP, encaixa em suporte, operações, atendimento e demandas que chegam imprevisíveis — ninguém planeja "a sprint dos incêndios". O <strong>Scrumban</strong> é o híbrido honesto: mantém planejamento e review em ritmo, mas substitui o compromisso de escopo da sprint pelo fluxo contínuo com WIP limitado — popular em times que precisam de previsibilidade gerencial sem a rigidez do sprint backlog fechado. A escolha se faz pela natureza da demanda (previsível × variável), pela necessidade de inspeção formal e pela cultura de melhoria contínua que o time sustenta de verdade.</p>
<pre>SCRUM    : sprints fixas, papeis, cerimonias
           Demanda de produto, inspecao periodica
KANBAN   : fluxo continuo, pull, limite de WIP
           Suporte/operacoes, demanda variavel
SCRUMBAN : ritmo tipo sprint + fluxo com WIP
           Hibrido honesto de adaptacao

Pergunta de escolha:
 A demanda chega em lotes plane-javeis? -&gt; Scrum
 A demanda chega gotejando imprevisivel? -&gt; Kanban
 Precisa dos dois? -&gt; Scrumban</pre>
<h2>Métricas que importam — e o erro de virar meta</h2>
<p>O <strong>burn-down</strong> desenha o trabalho restante contra o tempo: linha caindo na diagonal ideal significa sprint saudável; patamar horizontal até a véspera significa problema descoberto tarde. A <strong>velocity</strong> (pontos por sprint) serve à previsão descrita na aula anterior — nunca como alvo. O <strong>lead time</strong> mede a velocidade de resposta percebida pelo cliente. No nível de engenharia e entrega, o framework <strong>DORA</strong> consolidou quatro métricas que distinguem times de elite: frequência de deploy, lead time para mudanças, tempo médio de recuperação (MTTR) e taxa de falha de mudança. Juntas, elas respondem: entregamos com frequência? com rapidez? recuperamos incidentes em minutos ou dias? e quantas entregas voltam como defeito? O erro clássico é transformar qualquer dessas métricas em meta individual ("seu velocity precisa subir") — métrica pressionada deixa de medir a realidade e passa a medir a esperteza do time em inflá-la (a Lei de Goodhart: quando uma medida vira meta, deixa de ser boa medida).</p>
<pre>BURN-DOWN: restante vs tempo (sprint saudavel
 = queda continua; patamar = problema adiado)
VELOCITY: previsibilidade, NAO meta de cobranca
LEAD TIME: ideia -&gt; entrega (o que cliente sente)

DORA (entrega de software):
 Deploy frequency ................ alta e melhor
 Lead time for changes ........... curto e melhor
 MTTR (recuperacao) .............. minutos &gt; dias
 Change failure rate ............. baixa e melhor

Lei de Goodhart: metrica virada meta
 deixa de medir a realidade (pontos inflados)</pre>
<h2>Ágil fora da TI e a sprint pessoal</h2>
<p>O Agile nasceu no software, mas seus mecanismos são gerais: ciclos curtos com feedback valem em qualquer trabalho criativo ou operacional. Equipes de <strong>marketing</strong> rodam sprints de campanhas com retrospectiva semanal sobre criativos; <strong>educação</strong> projeta unidades como incrementos com avaliação formativa a cada ciclo; e o uso mais subestimado de todos é o <strong>pessoal</strong>: backlog de vida priorizado, planning de domingo, daily de cinco minutos em notas, review e retrospectiva semanais. Em quatro semanas de sprint pessoal, os padrões aparecem com clareza desconfortável: o que atrasa sua vida raramente é falta de tempo; é WIP alto demais (trinta projetos abertos, nenhum concluído) e ausência de limite. O método ágil pessoal é, no fundo, Kanban para a própria atenção.</p>
<ol>
<li><strong>Backlog pessoal:</strong> tudo o que ronda sua cabeça, escrito e priorizado — fora da cabeça, no quadro.</li>
<li><strong>WIP limitado:</strong> no máximo três frentes ativas por semana; o resto espera na fila, visível e sem culpa.</li>
<li><strong>Review domingo:</strong> o que entregou valor real? O que foi ruído? Ajuste a fila, não a autoestima.</li>
</ol>
<h2>Anti-padrões: o fake agile</h2>
<p>Fake agile é cerimônia sem consequência: a daily vira interrogatório do chefe ("e aí, já acabou?"), a retrospectiva termina sem nenhum experimento de melhoria, o planning aceita escopo que não cabe na sprint porque "o cliente pediu", e o Scrum Master virou secretário que marca reuniões e cobra relatório. Métrica como meta (velocity 100 a qualquer custo) infla pontos e corrói a estimativa honesta. O PO que "decide sozinho" sem o time e sem cliente não prioriza — aposta. O antídoto é estrutural: daily voltada ao plano da sprint (não a prestação de contas), retrospectiva com dono e prazo para cada melhoria, Definition of Done defendida pelo time e PO presente na review com stakeholders reais. Ágil não é o quadro na parede: é a velocidade com que o time transforma feedback em mudança.</p>
<pre>FAKE AGILE - sinais:
 Daily = interrogatorio do chefe
 Retrospectiva sem mudanca nenhuma
 Planning que aceita escopo impossivel
 Scrum Master = secretario/baba do time
 PO decide sozinho (aposta, nao prioridade)

ANTIDOTO:
 Daily voltada ao plano da sprint
 Retro com dono+prazo por melhoria
 DoD defendida pelo time
 Review com cliente real na sala</pre>
<div class="tip">⚠ ARMADILHA REAL: transformar velocity ou qualquer métrica ágil em meta de cobrança individual destrói o sistema inteiro — o time infla pontos, esconde impedimentos e a previsibilidade morre. Métrica boa orienta a conversa de melhoria; métrica-meta compra teatro. Se um número subiu depois que virou cobrança, desconfie da subida, não do time.</div>
<div class="tip">💡 Prática imediata: rode uma sprint pessoal de uma semana — backlog completo das suas tarefas, planning no domingo, daily de cinco minutos em notas, review e retrospectiva no domingo seguinte. Em quatro ciclos você enxerga seus gargalos com a clareza que nenhum aplicativo de produtividade entrega.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe o quadro Kanban do seu trabalho atual com colunas reais e limites de WIP iniciais: conte os itens em andamento hoje e calcule o lead time implícito pela Lei de Little.</li>
<li>Escolha entre Scrum, Kanban e Scrumban para três situações (desenvolvimento de produto novo, mesa de suporte, equipe de marketing) justificando pela natureza da demanda e pelo tipo de inspeção necessária.</li>
<li>Liste os quatro sinais de fake agile presentes (ou ausentes) no seu ambiente e proponha um antídoto estrutural por sinal, com dono e prazo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Kanban visualiza o fluxo e limita o WIP: pare de começar, comece a terminar — e o lead time cai sem acelerar ninguém.</li>
<li>Lei de Little conecta WIP, vazão e tempo no sistema; reduzir itens abertos é a forma mais barata de entregar mais rápido.</li>
<li>Scrum serve a produto com inspeção periódica; Kanban, à demanda variável contínua; Scrumban, ao híbrido honesto dos dois.</li>
<li>Burn-down, velocity, lead time e DORA orientam melhoria; virar qualquer um em meta de cobrança (Lei de Goodhart) corrompe a medida.</li>
<li>Ágil fora da TI funciona com o mesmo esqueleto: backlog, WIP limitado, review e retrospectiva — inclusive na vida pessoal.</li>
</ul>`,
'pmx-1': `<p><strong>Nesta aula, você vai aprender...</strong> o papel real do Product Manager na interseção de negócio, tecnologia e UX, o discovery contínuo que evita construir a coisa errada (entrevistas, dados, protótipos e Jobs to be Done), as frameworks de priorização RICE, MoSCoW, Valor × Complexidade e Kano com contas trabalhadas, e como OKRs alinham o time sem virar checklist burocrático de recursos humanos.</p>
<h2>O papel: o CEO do produto sem a arrogância</h2>
<p>O Product Manager é frequentemente descrito como "CEO do produto" — metáfora útil se entendida com precisão: ele responde pelo <strong>o que</strong> construir e pelo <strong>por quê</strong>, mas não "gerencia" pessoas como um chefe de equipe. Seu trabalho é gerar clareza compartilhada na interseção de três domínios: <strong>negócio</strong> (viabilidade, receita, estratégia), <strong>tecnologia</strong> (viabilidade técnica, custo de suporte, dívida) e <strong>UX</strong> (desejabilidade, usabilidade, valor percebido). Na prática, isso se traduz em responsabilidades concretas: formular visão e estratégia do produto; manter e priorizar o backlog com critérios explícitos; conduzir discovery (descobrir o que vale construir antes de construir); alinhar stakeholders divergentes — vendas quer feature, suporte quer estabilidade, liderança quer narrativa — traduzindo cada interesse na linguagem do problema do usuário; e responder por métricas de resultado (retenção, receita, adoção), nunca por métricas de saída (quantidade de features lançadas). PM que mede sucesso por "entregou 12 features no trimestre" construiu o relatório da própria irrelevância.</p>
<pre>PM = NEGOCIO x TECNOLOGIA x UX
 Decide O QUE construir e POR QUE
 (nao gerencia pessoas - gera CLAREZA)

 Responsabilidades:
  - visao e estrategia do produto
  - backlog e priorizacao (com criterio explicito)
  - discovery (o que vale construir?)
  - alinhamento: vendas, tech, design, lideranca, cliente
  - metricas de RESULTADO (nao de output)

Analogia: tradutor que fala 3 linguas
 e assina o "por que" de cada entrega</pre>
<h2>Discovery: não construa a coisa errada</h2>
<p>A frase mais cara do desenvolvimento de produto é "queremos um app". Antes dela, três perguntas obrigatórias: <strong>que problema</strong> isso resolve, <strong>para quem</strong>, com <strong>que frequência</strong> e intensidade? Discovery contínuo responde com métodos combinados. <strong>Entrevistas com usuários</strong> revelam o comportamento real por trás dos pedidos de feature — a heurística clássica de Nielsen sugere que cinco usuários expõem cerca de 85% dos problemas graves de usabilidade de uma interface. <strong>Análise de dados</strong> mostra onde as pessoas desistem: o funil de onboarding, o passo do checkout, o relatório nunca aberto. <strong>Protótipos de papel ou cliqueável</strong> testam a solução por custo próximo de zero antes de qualquer linha de código. E o framework <strong>Jobs to be Done</strong> reformula o produto como progresso: o usuário "contrata" uma solução para avançar numa situação — "quando viajo a trabalho, quero reembolsar despesas sem guardar papel, para fechar o relatório no voo de volta". Quem contrata é a situação, não a ferramenta; concorrentes reais incluem planilha, WhatsApp e o hábito de não fazer nada.</p>
<pre>Problema antes de solucao:
 "Queremos um app" -&gt; QUE PROBLEMA?
 PARA QUEM? COM QUE FREQUENCIA?

Discovery continuo:
 - Entrevistas: 5 usuarios revelam ~85% dos
   problemas graves (heuristica de Nielsen)
 - Dados/funil: onde as pessoas DESISTEM
 - Prototipo de papel/clique: testar a custo ~zero
 - Framework JTBD: "quando [situacao], quero
   [progresso], para [resultado]"
Ex. JTBD: "Quando viajo a trabalho, quero
 reembolsar sem guardar papel, p/ fechar no voo"</pre>
<h2>Priorização: RICE, MoSCoW, Valor × Complexidade e Kano</h2>
<p>Priorizar é decidir o que <em>não</em> fazer agora — e fazê-lo com critério repetível. O <strong>RICE</strong> ordena iniciativas por <em>Reach × Impact × Confidence ÷ Effort</em>: alcance (quantas pessoas/sessões afetadas), impacto (efeito esperado por pessoa, numa escala 0,25–3), confiança (quão certos estamos, 0–100%) e esforço (pessoa-mês). A conta abaixo ilustra: uma notificação de renovação que alcança 10 mil usuários/mês, com impacto 1 e confiança 90%, dividida por 2 pessoas-mês, pontua 4.500 — imbatível contra uma automação interna que alcança 40 usuários, embora esta doa mais no suporte. O <strong>MoSCoW</strong> classifica Must/Should/Could/Won't have — simples, mas exige disciplina para o Must caber no prazo real. O quadrante <strong>Valor × Complexidade</strong> separa quick wins (alto valor, baixa complexidade) de big bets (alto valor, alta complexidade) e de tarefas de preenchimento. O modelo <strong>Kano</strong> distingue atributos básicos (sua ausência destrói satisfação, presença passa despercebida — login seguro), de performance (quanto mais, melhor — bateria, velocidade) e de encantamento (inesperados que deliciam — o relatório automático bem escrito). Ninguém prioriza bem com uma única lente; PM maduro combina as quatro conforme a decisão.</p>
<pre>RICE = (Reach x Impact x Confiança) / Esforço
 Ex.: renovacao: 10000 x 1 x 0,9 / 2 = 4.500
      automacao:    40 x 2 x 0,8 / 1 =    64
  (a prioridade muda quando a conta e explicita)

MoSCoW: Must / Should / Could / Won't
  Disciplina: o MUST tem de caber no prazo real

Valor x Complexidade:
 quick wins &gt; big bets &gt; preenchimento &gt; evitar

KANO:
 Basico: ausente destroi, presente passa batido
 Performance: mais e melhor (velocidade, bateria)
 Encantamento: inesperado que deleita
 Invertido: presente irrita (anuncio intrusivo)</pre>
<h2>OKRs: o alinhamento sem burocracia</h2>
<p>OKR (Objectives and Key Results) é o sistema de alinhamento que separa direção de tarefa. O <strong>Objetivo</strong> é qualitativo e inspirador — "ser o app mais amado do deslocamento"; os <strong>Key Results</strong> são três a cinco resultados mensuráveis que provam o objetivo: NPS &gt; 60, retenção D30 &gt; 40%, onboarding mediano &lt; 2 minutos. A regra de ouro, aprendida com o Google que popularizou o método: OKR é bússola do time, não meta de RH para bônus. Quando o KR vira checklist de avaliação individual, o time escolhe KRs fáceis, esconde risco e o sistema morre — a literatura clássica recomenda mirar cerca de 70% de atingimento em KRs bem calibrados: 100% consistente sinaliza objetivo tímido. O PM traduz o objetivo da empresa em KRs de produto e protege os KRs da inflação de iniciativas: cada feature entra no backlog responder a um KR, ou explica por que é exceção.</p>
<pre>OBJETIVO (qualitativo, inspirador):
 "Ser o app mais amado do deslocamento"
KEY RESULTS (mensuraveis, 3-5):
 KR1 NPS &gt; 60
 KR2 retencao D30 &gt; 40%
 KR3 onboarding mediano &lt; 2 min

Regras duras:
 OKR e NORTE, nao checklist de bonus de RH
 Mirar ~70% de atingimento (100% = objetivo timido)
 Feature sem KR = exceção a justificar</pre>
<div class="tip">⚠ ARMADILHA REAL: construir a solução antes de validar o problema é o erro mais caro do PM — o roadmap cheio de features que ninguém pediu. E OKR atrelado a bônus individual destrói a honestidade dos KRs em um trimestre: o time passa a escolher metas fáceis. Discovery antes de delivery, e KR como bússola, não como salário.</div>
<div class="tip">💡 Primeiro passo real de carreira: pegue um aplicativo que você usa e escreva o product backlog dele como se fosse o PM — vinte user stories priorizadas com conta RICE explícita. Esse documento, bem feito, é o case que abre entrevista de PM júnior e prova que você sabe decidir com critério, não por gosto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Entreviste três usuários de um produto que você usa (ou observe reviews públicos): extraia um Job to be Done completo por pessoa e transforme em duas user stories com critério de aceitação.</li>
<li>Calcule o RICE de cinco iniciativas hipotéticas de um e-commerce (frete grátis, Pix em 1 clique, programa de fidelidade, busca por voz, redesign do checkout): alcance, impacto, confiança e esforço declarados por escrito.</li>
<li>Redija um Objetivo e três Key Results mensuráveis para um produto da sua escolha, justificando por que cada KR prova o objetivo e qual feature do backlog atual não serve a nenhum deles.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>PM decide o que construir e por quê na interseção negócio × tecnologia × UX — respondendo por resultado, não por quantidade de features.</li>
<li>Discovery contínuo (entrevistas, dados de funil, protótipos baratos, Jobs to be Done) evita o erro mais caro: construir bem a coisa errada.</li>
<li>RICE explicita a conta de priorizar; MoSCoW, Valor × Complexidade e Kano completam as lentes conforme a decisão.</li>
<li>OKR alinha com objetivo inspirador e 3–5 KRs mensuráveis — bússola do time a ~70%, jamais checklist de bônus.</li>
<li>Prioridade sem critério escrito vira política de corredor: o backlog precisa mostrar a conta que sustenta cada decisão.</li>
</ul>`,
'pmx-2': `<p><strong>Nesta aula, você vai aprender...</strong> as cinco categorias de métricas de produto (aquisição, ativação, retenção, receita e referência) e a North Star Metric que resume o valor entregue, o desenho estatisticamente honesto de um teste A/B — hipótese, randomização, tamanho amostral e significância —, o roadmap por resultados Now/Next/Later que substitui promessas de feature, a rotina semanal real do PM e os documentos essenciais que transformam decisão em execução.</p>
<h2>Métricas de produto: as cinco categorias e a North Star</h2>
<p>Todo produto vive ou morre por um funil que se pode resumir em cinco perguntas. <strong>Aquisição</strong>: quantos chegam e a que custo (CAC, canais, taxa de conversão visitante→cadastro)? <strong>Ativação</strong>: quantos alcançam o "aha moment" — a primeira percepção de valor — e quanto tempo leva (onboarding em &lt; 2 minutos, primeiro relatório gerado, primeira música ouvida)? <strong>Retenção</strong>: quantos voltam em D1, D7, D30, mês após mês? É a métrica que não mente: produto sem retenção é balde furado, e nenhum canal de aquisição salva vazamento eterno. <strong>Receita</strong>: LTV (valor do cliente no tempo), ARPU (receita média por usuário) e conversão para pago sustentam o negócio; a razão saudável clássica é LTV:CAC &gt; 3. <strong>Referência</strong>: NPS, indicações e crescimento orgânico provam que o valor percebido se converte em recomendação. Acima das cinco paira a <strong>North Star Metric</strong>: uma única métrica que captura o valor central entregue — minutos ouvidos no Spotify, noites reservadas no Airbnb, mensagens enviadas em escala humana no WhatsApp. Quando todo o time sabe dizer a North Star e o que a move, o roadmap se auto-organiza.</p>
<pre>5 CATEGORIAS (funil da vida do produto):
 AQUISIÇAO : CAC, canais, conversao visita-&gt;cadastro
 ATIVAÇAO  : % que alcanca o "aha moment"
 RETENÇAO  : D1/D7/D30 (a metrica que nao mente)
 RECEITA   : LTV, ARPU, conversao p/ pago
 REFERENCIA: NPS, indicacao, organico

Saude financeira: LTV / CAC &gt; 3
PAYBACK do CAC: meses p/ receita cubrir aquisicao

NORTH STAR (1 metrica do valor central):
 Spotify = minutos ouvidos | Airbnb = noites reservadas
 WhatsApp = mensagens | "qual a nossa?" = norte do time</pre>
<h2>Curvas de retenção: ler o gráfico que não mente</h2>
<p>Retenção se lê em curva: percentual de coorte ativa ao longo do tempo. Produto que encontra encaixe (product-market fit) mostra a curva achatando num patamar — usuários que ficam porque o problema voltou. Curva que desce até zero sem platô denuncia valor insuficiente ou ativação quebrada. Dois diagnósticos práticos: retenção D1 baixa com aquisição alta costuma ser promessa de marketing que o produto não entrega; retenção inicial boa com queda no D7 indica que o primeiro valor foi percebido, mas a rotina de retorno não se formou. Corrija na ordem: primeiro a ativação (chegar ao aha), depois o hábito (motivo para voltar), só então escale aquisição — anunciar para balde furado é comprar vazamento mais caro.</p>
<pre>LEITURA DA CURVA DE RETENÇAO:
 Achatou num patamar = encaixe (PMF): usuarios ficam
 Descendo a zero sem plato = vazamento (corrigir ANTES de escalar)
D1 baixa + aquisicao alta = promessa que o produto nao entrega
 D1 boa, D7 caindo = aha existe, habito nao se formou
Ordem de conserto: ativar -&gt; reter -&gt; escalar aquisicao</pre>
<h2>A/B testing: decidir com dados, não com opinião</h2>
<p>O teste A/B compara duas versões com tráfego dividido aleatoriamente para isolar o efeito de uma mudança. O protocolo honesto tem cinco passos: <strong>hipótese</strong> explícita ("se reduzirmos o formulário para 3 campos, a conversão sobe"), <strong>randomização</strong> 50/50 (ou proporcional justificada) em nível de usuário, <strong>tamanho amostral calculado</strong> a partir do efeito mínimo que interessa detectar e do poder estatístico desejado — testar dois dias e decidir "no olho" é horóscopo com gráfico —, <strong>significância</strong> (p &lt; 0,05 como convenção, lida com efeito prático, não só estatístico) e atenção ao efeito novidade: usuários novos e antigos reagem diferente à mudança nos primeiros dias. Nem todo teste deve "vencer": um resultado nulo bem medido é informação valiosa, pois prova que aquela alavanca não move a métrica — e libera o time para a próxima hipótese. Testar tudo com tudo ao mesmo tempo, parar no primeiro p &lt; 0,05 olhando todo dia (peeking) e otimizar métrica de vaidade são os três vícios que invalidam o método.</p>
<pre>PROTOCOLO A/B HONESTO:
 1 Hipotese: "se mudar X, metrica Y sobe Z%"
 2 Randomizar 50/50 por usuario (nao por sessao)
 3 Amostra calculada ANTES (poder estatistico)
    efeito minimo detectavel + confianca 95%
 4 Significancia p &lt; 0,05 + efeito pratico relevante
 5 Vigiar efeito novidade (D1 difere do D7)

Vicios que invalidam:
 parar ao espiar "ficou significativo?" todo dia
 mudar 3 coisas de uma vez (qual causou o ganho?)
 testar 2 dias e decidir no olho = horoscopo</pre>
<h2>Roadmap por resultados: Now / Next / Later</h2>
<p>Roadmap clássico com datas ("feature X em março, Y em junho") vira promessa inquebrável: quando o discovery descobre que X era a coisa errada, a data continua cobrando. O roadmap moderno organiza por <strong>resultado e ordem de aprendizado</strong>: <em>Now</em> são os compromissos do trimestre em execução; <em>Next</em> são itens validados por discovery, prontos para entrar quando Now terminar; <em>Later</em> são hipóteses ainda sem validação — ideias legítimas, não promessas. Agrupe por <strong>temas</strong> orientados a resultado, não por lista de features: "reduzir churn no onboarding" contém cadastros, tutoriais e e-mails, mas comunica um objetivo a stakeholder e cliente. Stakeholder pede prazo de feature; o PM responde com prazo de resultado e tranqüilidade de ordem — a comunicação muda de "atrasou" para "aprendizado concluiu que a semana que vem é Next, não Now".</p>
<pre>RUIM: feature + data ("X em marco")
 -&gt; vira promessa inquebrável

BOM: resultado + ordem
 NOW   = em execucao (compromisso do trimestre)
 NEXT  = validado por discovery (fila imediata)
 LATER = hipotese (ainda sem validacao)

Temas &gt; features soltas:
 "Reduzir churn no onboarding" agrupa 5 features
 com 1 objetivo comunicavel ao cliente</pre>
<h2>A rotina do PM e os documentos essenciais</h2>
<p>O dia real do PM alterna olhar externo e interno. <strong>Manhã</strong>: dashboard de métricas do dia (North Star, funil, alertas), daily do time removendo bloqueios, uma conversa com stakeholder ou cliente. <strong>Tarde</strong>: refinement do backlog para deixar stories prontas, escrita (PRD, specs, one-pagers), decisões de priorização registradas, bloco de discovery (entrevista ou análise de dados). <strong>Semana</strong>: review com stakeholders mostrando incremento e aprendizado, retrospectiva do processo, leitura semanal de métricas e coorte. Blocos de foco no calendário não são luxo: PM sem tempo protegido de escrita e pensamento vira apagador de incêndio permanente. Os documentos que sustentam a função são poucos e enxutos: o <strong>PRD</strong> (problema, solução proposta, métricas de sucesso, escopo e fora de escopo), o <strong>one-pager de visão</strong> (por que este produto existe, para quem, qual a North Star) e as <strong>release notes</strong> — a comunicação subestimada com o cliente que transforma deploy técnico em valor percebido.</p>
<pre>MANHA: dashboard (North Star+funil) -&gt; daily
 -&gt; 1 conversa stakeholder/cliente
TARDE: refinement -&gt; escrita (PRD) -&gt; decisao
 -&gt; discovery (entrevista ou dado)
SEMANA: review c/ stakeholders -&gt; retro
 -&gt; analise semanal de metricas/coortes

Bloco de foco AGENDADO: sem ele, PM so apaga incendio

Documentos essenciais (3):
 PRD (problema, solucao, sucesso, escopo)
 One-pager de visao (porque existe, p/ quem)
 Release notes (deploy vira valor percebido)</pre>
<div class="tip">⚠ ARMADILHA REAL: interromper teste A/B ao primeiro sinal de significância espiando o resultado todo dia (peeking) fabrica falsos positivos — com espiadelas repetidas, o acaso "significa" sem efeito real. Calcule a amostra antes, rode o prazo inteiro e decida uma vez: rigor estatístico é o que separa experimento de horóscopo.</div>
<div class="tip">💡 Carreira: a escada é APM (Associate PM) → PM → Senior → Group/VP, com faixas brasileiras típicas de R$ 8–20 mil (júnior/pleno) e R$ 20–45 mil (sênior), e patamares muito além em empresas globais remotas. O caminho de entrada mais rápido continua sendo ser o PM do próprio projeto paralelo — com discovery, métricas e roadmap documentados para mostrar na entrevista.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Defina a North Star Metric de um produto que você conhece, justificando por que ela captura o valor central melhor que CAC ou receita isolados, e liste duas métricas de entrada que a movem.</li>
<li>Desenhe um teste A/B completo para o checkout de um e-commerce: hipótese, métrica primária, tamanho amostral e duração estimados, regra de parada e o que fazer com resultado nulo.</li>
<li>Monte um roadmap Now/Next/Later de um trimestre para um produto fictício, agrupado em temas com resultado mensurável, e reescreva uma promessa de feature com data como comunicação por tema.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Métricas de produto cobrem aquisição, ativação, retenção, receita e referência; retenção é a que não mente e deve ser consertada antes de escalar aquisição.</li>
<li>A North Star resume o valor central numa métrica: minutos ouvidos, noites reservadas — o norte que organiza o roadmap inteiro.</li>
<li>A/B honesto exige hipótese, randomização, amostra calculada antes e leitura de significância com efeito prático; espiar e parar cedo invalida.</li>
<li>Roadmap Now/Next/Later por temas e resultados substitui promessa de feature com data — comunicação por aprendizado, não por calendário.</li>
<li>Rotina do PM protege blocos de foco para discovery e escrita; PRD, one-pager e release notes são os documentos que fazem a decisão virar execução.</li>
</ul>`,
'ip3-1': `<p><strong>Nesta aula, você vai aprender...</strong> o mapa completo das tecnologias de manufatura aditiva — FDM por filamento, resina SLA/DLP/LCD, SLS e processos especiais —, o fluxo ponta a ponta do arquivo à peça (modelagem, orientação, fatiamento, impressão e pós-processamento), os parâmetros de camada, infill, paredes, temperatura e suporte que decidem sucesso ou falha, e a escolha de materiais (PLA, PETG, ABS/ASA, TPU, nylon-CF e resinas) pelo uso real da peça, não pelo hype.</p>
<h2>As tecnologias: o mapa da manufatura aditiva</h2>
<p>Impressão 3D não é uma tecnologia, é uma família. A <strong>FDM/FFF</strong> (fusão de filamento) empurra termoplástico derretido por um bico e deposita camadas sucessivas: é a mais comum e barata (impressoras desktop de R$ 1.200 a R$ 4.000), aceita dezenas de materiais de PLA a nylon com fibra de carbono, e exibe as linhas de camada de 0,1 a 0,3 mm características do processo. A <strong>resina</strong> (SLA, DLP ou LCD) cura resina fotopolimerizável líquida com luz ultravioleta — laser varrendo ou tela mascarando a camada inteira —, entregando detalhe absurdo para miniaturas, joias, peças dentárias e protótipos de encaixe fino, ao custo de manejo rigorosamente tóxico (luvas de nitrila sempre, ambiente ventilado, cura UV pós-processo obrigatória e descarte correto de resíduo). O <strong>SLS</strong> (sinterização seletiva a laser) funde pó de nylon camada a camada sem suportes, produzindo peças funcionais fortes para uso final — mas o equipamento industrial passa de US$ 100 mil. Completam o mapa DMLS/SLM para metal (aeroespacial e médico), cerâmica por argila, areia para moldes de fundição e até impressão de alimentos. A pergunta certa não é "qual a melhor impressora", e sim "qual processo entrega a peça que preciso, em que material, com que tolerância".</p>
<pre>FDM/FFF (filamento termoplastico):
 Barata e comum; camada 0,1-0,3 mm visivel
 PLA, PETG, ABS, TPU, nylon+CF
 Impressora desktop: R$ 1.200-4.000

RESINA (SLA/DLP/LCD):
 Luz UV cura resina liquida; detalhe extremo
 Minucias, joia, dentario, encaixes finos
 Toxica: luva + ventilacao + pos-cura UV

SLS (laser em po de nylon):
 Peca funcional forte, sem suportes
 Industrial: US$ 100k+

ESPECIAIS: metal DMLS/SLM (aero/med), ceramica,
 areia p/ fundicao, alimentos (chocolate, pizza)</pre>
<h2>O fluxo completo: do arquivo à peça</h2>
<p>Quatro etapas separam o modelo digital do objeto na mão. <strong>Modelagem</strong>: você projeta no CAD próprio (Fusion 360, FreeCAD, ou Tinkercad para iniciantes absolutos) ou baixa modelos prontos de bibliotecas como Printables, Thingiverse e MakerWorld — milhões de peças testadas pela comunidade, com fotos de quem já imprimiu. <strong>Orientação</strong>: a posição na mesa de impressão decide onde haverá suportes, onde a peça é forte (camadas aderem melhor quando o esforço não abre as interfaces) e onde a superfície fica bonita; girar o modelo 10° pode salvar horas de suporte. <strong>Fatiamento</strong>: o slicer (Cura, PrusaSlicer, OrcaSlicer) traduz o STL/3MF em <strong>G-code</strong> — instruções camada a camada de movimento, temperatura, extrusão e ventilação; é aqui que parâmetros viram física. <strong>Impressão</strong>: a primeira camada é a crítica — mesa limpa, nivelamento correto (ou mesh automático compensado) e brim/adesivo quando necessário decidem se a peça descola na metade. <strong>Pós-processamento</strong>: remover suportes, lixar, primear, pintar e envernizar transformam "plástico impresso" em produto acabado.</p>
<pre>1 MODELAGEM   : CAD proprio ou biblioteca
                (Printables, Thingiverse, MakerWorld)
2 ORIENTAÇAO  : posicao define suportes, forca
                entre camadas e acabamento visivel
3 FATIAMENTO  : slicer -&gt; G-code camada a camada
4 IMPRESSAO   : 1a camada e a critica (mesa limpa
                + nivelada; brim se preciso)
5 POS         : suporte fora, lixar, primer,
                tinta spray, verniz

G-code (amostra comentada):
 G28            ; home de todos os eixos
 M104 S200      ; bico a 200 C (PLA)
 M140 S60       ; mesa a 60 C
 G92 E0         ; zera extrusor
 G1 X10 Y10 F3000  ; camada 1 comecando</pre>
<h2>Parâmetros que decidem: camada, infill, paredes, temperatura</h2>
<p>Cinco parâmetros respondem pela maioria dos sucessos e fracassos. A <strong>altura de camada</strong>: 0,20 mm é o padrão equilibrado; 0,08 mm entrega detalhe fino pela metade da velocidade; 0,28 mm acelera peças utilitárias grandes aceitando linhas visíveis. O <strong>infill</strong> (preenchimento interno): 10–20% basta para a maioria das peças decorativas e funcionais leves, e padrões como gyroid distribuem resistência em todas as direções melhor que a grade simples. As <strong>paredes (perimeters)</strong>: 2–3 contornos valem mais, mecanicamente, que dobrar o infill — é a casca que recebe o esforço e protege o interior. A <strong>temperatura</strong> do bico e da mesa por material: PLA 200–220 °C com mesa a 60 °C; PETG pede 230–250 °C e mesa 70–80 °C; ABS/ASA, 240–260 °C com câmara fechada, senão a peça racha por contração térmica. <strong>Suportes</strong>: estruturas sacrificiais sob projeções impossíveis de imprimir no ar — suportes em árvore (tree) nascem do modelo e economizam material e remoção; regra prática: projeções até 45° costumam imprimir sem suporte com boa ponte de filamento.</p>
<pre>ALTURA DE CAMADA:
 0,28 mm velocidade | 0,20 mm padrao | 0,08 detalhe

INFILL: 10-20% p/ maioria; gyroid &gt; grid
PAREDES: 2-3 contornos (mais forte que mais infill)

TEMPERATURA:
 PLA : bico 200-220 C, mesa 60 C
 PETG: bico 230-250 C, mesa 70-80 C
 ABS : bico 240-260 C, mesa 100-110 C + CAMARA FECHADA

SUPORTES: tree economiza; ate ~45 graus
 costuma passar sem suporte (ponte)</pre>
<h2>Materiais: quando usar cada um</h2>
<p>O material é a peça antes do formato. <strong>PLA</strong> é o padrão de entrada: barato, sem cheiro, rígido, fácil de imprimir — mas amolece com calor (um suporte de celular no painel do carro em janeiro vira escultura derretida) e degrada com UV prolongado. <strong>PETG</strong>, o "ABS fácil", combina resistência mecânica, resistência à água e impressão sem câmara fechada, sendo a escolha de trabalho para suportes, peças de contato ocasional e uso externo abrigado; atenção ao stringing (fios entre pontos) típico de PETG úmido. <strong>ABS/ASA</strong> suportam impacto e calor de motor e cabine; o ASA é a versão para exterior porque não amarela ao sol. <strong>TPU</strong> é o flexível por excelência (capas, vedações, buchas, próteses suaves) e pede extrusora adequada e velocidade baixa. <strong>Nylon com fibra de carbono</strong> entra em peças de engenharia leves e rígidas que antes eram usinadas. Nas resinas, as versões "tough/ABS-like" aproximam o detalhe fino da resistência funcional em peças pequenas — sempre com cura completa e luvas durante o manuseio.</p>
<pre>PLA : padrao barato e facil; amolece c/ calor/UV
PETG: "ABS facil" - resistente, a prova d'agua,
      sem camara; fungo "stringing" se umido
ABS : impacto e calor; exige camara fechada
ASA : o ABS de exterior (nao amarela ao sol)
TPU : flexivel (capas, vedacoes); velocidade baixa
NYLON+CF: engenharia leve e rigida

RESINA: tough/ABS-like p/ detalhe funcional
 (curar 100%; luva e ventilacao sempre)</pre>
<div class="tip">⚠ SEGURANÇA REAL: resina líquida não curada é tóxica e sensibilizante — trabalhe sempre com luvas de nitrila, óculos e ventilação, cure por completo em estação UV antes de tocar sem luva e descarte resíduo como material perigoso, nunca no ralo. Bico a 200+ °C e mesa quente queimam em contato: nunca toque o hotend durante a impressão.</div>
<div class="tip">💡 Comece certo: um filamento PLA e três benchmarks clássicos — cubo de calibração (XYZ/calibration cube para medir tolerância), Benchy (o barquinho que testa tudo) e um suporte de celular (peça útil na primeira semana). Cada falha tem nome e solução documentados: spaghetti (descolamento), warping (empeno de cantos) e pé de elefante (primeira camada esmagada) somem com mesa nivelada, adesão e z-offset corretos.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Imprima um Benchy em PLA a 0,20 mm com 15% de infill gyroid e 3 paredes; fotografe defeitos (stringing, camadas, ponte da cabine) e corrija um parâmetro por vez até o resultado ficar limpo.</li>
<li>Oriente a mesma peça (um suporte em L) em duas posições — plana e inclinada a 45° —, compare tempo, gramas de suporte e resistência à flexão torcendo cada amostra.</li>
<li>Monte a tabela material × uso para cinco peças do seu cotidiano (suporte de celular no carro, capa de celular, engrenagem de brinquedo, vaso interno, suporte de prateleira) justificando PLA, PETG, TPU ou ABS/ASA em cada caso.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Manufatura aditiva é família: FDM barato e versátil, resina de detalhe extremo, SLS funcional industrial, além de metal, cerâmica e areia.</li>
<li>O fluxo é modelar/orientar, fatiar para G-code, imprimir com primeira camada impecável e pós-processar até o acabamento de produto.</li>
<li>Camada, infill gyroid, paredes, temperatura por material e suportes em árvore decidem 90% do resultado — antes de qualquer upgrade de máquina.</li>
<li>PLA é o padrão fácil, PETG o coringa resistente, ABS/ASA os de calor e exterior, TPU o flexível e nylon-CF o de engenharia.</li>
<li>Resina exige protocolo tóxico completo (luva, ventilação, cura UV total) e benchmarks clássicos ensinam mais que qualquer curso rápido.</li>
</ul>`,
'ip3-2': `<p><strong>Nesta aula, você vai aprender...</strong> onde a impressão 3D muda o jogo de verdade — prototipagem em 24 horas, ferramentais internos, medicina personalizada, arquitetura e peças descontinuadas —, os quatro modelos de negócio que transformam máquina em renda (sob demanda, nicho local, produto próprio e venda de modelos STL), a precificação por hora-máquina com margem que sustenta o serviço e os limites honestos do processo para não prometer o que a injeção entrega melhor.</p>
<h2>Onde a impressão 3D muda o jogo</h2>
<p>A impressão aditiva vence onde o volume é baixo, a geometria é complexa ou o prazo é crítico. Na <strong>prototipagem</strong>, uma caixa de produto sai do CAD em 24 horas contra dias e custo alto de usinagem — o designer testa encaixe, ergonomia e estética antes de investir em molde. Nos <strong>ferramentais internos</strong>, a própria fábrica imprime gabaritos (jigs), berços (fixtures) e máscaras (molds) para montar seus produtos: imprimir a peça que imprime a peça, o bootstrap industrial que elimina o gargalo de fornecedor único. Na <strong>medicina</strong>, próteses de mão custam dezenas de reais em material contra milhares de dólares comerciais, guias cirúrgicos personalizados orientam o corte exato, modelos pré-operatórios permitem ensaiar a cirurgia em escala real, e órteses infantis são reimpressas conforme a criança cresce — custo marginal zero, dignidade alta. Na <strong>arquitetura e engenharia</strong>, maquetes que levavam semanas de artesão saem em horas. E há o caso mais nobre de todos: a <strong>peça descontinuada</strong> do carro dos anos 1990, da máquina agrícola ou do eletrodoméstico que o fabricante abandonou — você faz a engenharia reversa (mede, modela, imprime) e mantém o mundo funcionando.</p>
<pre>PROTOTIPAGEM: caixa de produto em 24 h
 (usinagem/CNC antes: dias + caro)
FERRAMENTAIS: jigs, fixtures e berços da
 propria fabrica (a peca que imprime a peca)
MEDICINA: protese de mao (material ~R$ 50
 vs R$ 5.000 comercial), guias cirurgicos,
 modelos pre-operatorios, orteses infantis
ARQUITETURA: maquete em horas (antes: semanas)
PECA DESCONTINUADA: engenharia reversa e
 reimpressao = manter o mundo funcionando</pre>
<h2>Design for AM: projetar para o processo</h2>
<p>Peça impressa bem-sucedida é desenhada para o processo, não apesar dele. Três regras resumem o Design for Additive Manufacturing: projetar com <strong>suportes mínimos</strong> (geometrias autossustentáveis até 45°, ângulos mortos resolvidos com chanfros em vez de tetos planos), orientar a peça para que as <strong>forças não abram as camadas</strong> (a linha de camada é o plano fraco: esforço de tração perpendicular às camadas rompe onde longitudinal aguenta), e respeitar <strong>tolerâncias reais</strong> de FDM (encaixes funcionam com 0,2–0,4 mm de folga; furo impresso sai menor que o nominal e pede broca de acabamento). Paredes alinhadas à espessura do bico em múltiplos exatos (0,4 mm × 3 = 1,2 mm) evitam vazios entre perímetros que o fatiador não sabe preencher com nada além de defeito. Quem ignora o processo imprime o CAD de injeção e colhe suporte em tudo, peça fraca na direção errada e encaixe que não fecha.</p>
<pre>DESIGN FOR AM (3 regras):
 1 Suportes minimos: autossustentavel ate 45 graus;
    chanfro em vez de teto plano
 2 Forca NAO abre camada: tracao perpendicular
    as camadas = ponto fraco; oriente a favor
 3 Tolerancia FDM real: folga 0,2-0,4 mm;
    furo impresso sai menor -&gt; broca de acabamento
 Paredes multiplas do bico (0,4 x 3 = 1,2 mm)
 Encaixe projetado p/ injeção nao fecha impresso</pre>
<h2>O negócio: quatro modelos que pagam a máquina</h2>
<p>Impressora parada é capital dormindo; quatro modelos transformam capacidade ociosa em receita. Na <strong>impressão sob demanda</strong>, você combina catálogo público (milhões de modelos em Printables/MakerWorld) com sua capacidade de imprimir e cobrar por grama e por hora-máquina — o marketplace é o catálogo, a sua bancada é a fábrica. No <strong>nicho local B2B</strong>, a mina de ouro silenciosa: indústria e assistência técnica que dependem de peça importada com prazo de semanas pagam bem por reposição local em 48 horas — engrenagem de transportador, tampa de sensor, suporte quebrado de máquina fora de linha. No <strong>produto próprio</strong>, luminárias, organizadores, decorativos e colecionáveis com design seu transformam margem de serviço em margem de produto. Na <strong>venda de modelos digitais</strong>, o STL bem projetado e fotografado rende de forma repetida em marketplaces — renda passiva real para quem modela bem uma vez. O denominador comum: você não vende "horas de impressora", vende a solução do problema do cliente com prazo que a cadeia tradicional não entrega.</p>
<pre>1 SOB DEMANDA : catalogo publico + sua maquina
   cobrar por grama / hora-maquina
2 NICHO LOCAL B2B (a mina de ouro):
   fabrica pagando bem por reposicao em 48 h
   (paca importada = semanas; voce = dias)
3 PRODUTO PROPRIO: luminarias, organizadores,
   decorativos (margem de produto, nao servico)
4 DESIGN: vender STL em marketplaces
   (modelar bem 1 vez, vender repetido)</pre>
<h2>Precificação: hora-máquina é custo real</h2>
<p>Preço de impressão 3D se constrói sobre quatro parcelas: <strong>material</strong> (gramas × custo por quilo da bobina, com perda de suporte e purge), <strong>horas de máquina</strong> × tarifa-hora (energia, amortização da impressora, manutenção: bico, correias, tela, vidro — quem ignora a tarifa quebra ao primeiro defeito de hotend), <strong>pós-processamento</strong> (remover suporte, lixar, primear, pintar, embalar) e <strong>margem</strong>. O erro clássico do prestador iniciante é cobrar "R$ X por grama" incluindo tudo e descobrir que uma peça difícil de 80 g comeu três horas entre suporte travado e lixamento. A tarifa-hora honesta sai da conta: impressora de R$ 2.500 amortizada em 2.000 horas de vida útil = R$ 1,25/h só de capital, mais energia e manutenção — R$ 2/h é piso realista em operação doméstica bem organizada. Anote tempo real de máquina e de pós em cada serviço nas primeiras dez peças: seu preço nasce dos seus números, não dos fóruns.</p>
<pre>PREÇO = material + (h-maquina x tarifa)
      + pos-processo + margem

Exemplo (Benchy grande):
 80 g PLA ................. R$ 10
 8 h maquina x R$ 2/h ..... R$ 16
 pos-processo ............. R$ 10
 subtotal R$ 36 -&gt; venda R$ 70-90

Tarifa-hora honesta:
 maquina R$ 2.500 / 2.000 h = R$ 1,25/h capital
 + energia + manutencao =&gt; ~R$ 2/h operar e piso
Grama isolada esconde o pos-processo (a armadilha)</pre>
<h2>Limites honestos: onde a injeção ganha</h2>
<p>Transparência vende mais que hype. Em <strong>volume</strong>, a moldagem por injeção vence por ordens de magnitude: dez mil peças idênticas saem da injetora a custo unitário que a FDM não aproxima — a 3D ganha no lote pequeno, no personalizado e no urgente. Em <strong>resistência isotrópica</strong>, a peça injetada é homogênea nas três direções, enquanto a impressa carrega o plano fraco entre camadas: peça estrutural crítica pede projeto consciente ou outro processo. Em <strong>acabamento de superfície</strong>, a linha de camada de 0,2 mm sempre denuncia o processo em peça de consumo visível — passa em protótipo, reprova em prateleira de loja premium sem pós-processamento sério. E a resina cobra disciplina permanente: ventilação, luvas, cura total e descarte correto são custos de operação, não detalhes. Quem conhece os limites posiciona a oferta onde o processo é imbatível — customização, urgência, geometria impossível e reposição — e não briga com a injetora no terreno dela.</p>
<ul>
<li><strong>Velocidade de massa:</strong> injeção entrega milhares; 3D ganha em lote pequeno, único e urgente.</li>
<li><strong>Isotropia:</strong> plano entre camadas é o ponto fraco estrutural — oriente a força a favor das camadas.</li>
<li><strong>Acabamento:</strong> linha de camada visível exige pós-processo para peça premium de prateleira.</li>
<li><strong>Resina:</strong> toxicidade permanente — luva, ventilação, cura UV total e descarte como resíduo perigoso.</li>
</ul>
<div class="tip">⚠ SEGURANÇA REAL: resina não curada é sensibilizante tóxico — luva de nitrila, ventilação e cura UV completa antes de qualquer contato sem proteção, e descarte como resíduo perigoso, nunca no ralo. Impressora trabalhando sem vigilância em ambiente com inflamáveis é risco de incêndio: câmara fechada para ABS reduz fumos, mas não dispensa detecção de fumaça no ambiente.</div>
<div class="tip">💡 Tendência estrutural: a manufatura aditiva descentraliza a produção como a internet descentralizou a informação — cada bairro com sua pequena fábrica de peças. Quem combina operação de máquina, ciência de materiais e escuta do problema do cliente constrói negócio local com margem global; quem vende só "hora de impressora" compete com a máquina do vizinho.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Precifique três serviços reais (uma peça decorativa, um suporte funcional e uma reposição B2B hipotética) com material, hora-máquina medida no slicer, pós-processo cronometrado e margem — e compare com cobrança por grama simples.</li>
<li>Escolha uma peça descontinuada do seu entorno (eletrodoméstico, veículo, ferramenta): meça, modele em CAD simples, imprima em PETG com folgas de 0,3 mm e teste o encaixe, registrando ajustes necessários.</li>
<li>Escreva a página de limites do seu futuro serviço: três situações em que você recusaria o trabalho em 3D e indicaria injeção, usinagem ou compra pronta — com a justificativa técnica.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>A impressão 3D muda o jogo em protótipo rápido, ferramental interno, medicina personalizada e reposição de peça descontinuada.</li>
<li>Design for AM projeta com suportes mínimos, força a favor das camadas e tolerâncias reais de FDM — o CAD de injeção não se imprime.</li>
<li>Quatro modelos pagam a máquina: sob demanda, nicho B2B local, produto próprio e venda de STL.</li>
<li>Preço honesto soma material, hora-máquina tarifada, pós-processo cronometrado e margem — grama isolada esconde o custo que quebra o prestador.</li>
<li>Em volume, isotropia e acabamento de prateleira, a injeção vence: posicione a oferta onde customização, urgência e geometria impossível decidem.</li>
</ul>`,
'eletr-2': `<p><strong>Nesta aula, você vai aprender...</strong> a montar e ler um quadro elétrico residencial como o cérebro da casa, dimensionar circuitos de iluminação, tomadas, cozinha, ar-condicionado e chuveiro pela corrente e pela seção do condutor, calcular queda de tensão em trechos longos, garantir terra, equipotencialização e DR nos pontos certos e diagnosticar desarmes, choques em carcaça e luzes piscando sem trocar peças no escuro.</p>
<h2>O quadro elétrico: o cérebro e o mapa da casa</h2>
<p>Pense no quadro como o quadro de distribuição de uma estação: entra um feixe principal pela <strong>entrada padrão da concessionária</strong> — medidor, proteção geral e ponto de aterramento — e saem circuitos independentes, cada um com disjuntor, seção de fio e área de atendimento próprios. Essa independência é o coração da segurança: um curto na tomada da sala desarma só aquele circuito, sem apagar a casa inteira, e um chuveiro sobrecarregado não derruba a geladeira. Um quadro legível tem etiqueta em cada disjuntor ("cozinha — bancada", "banheiro — chuveiro", "ar suíte"), diagrama unifilar colado na porta e espaço de reserva para circuitos futuros. Quadro sem identificação transforma qualquer defeito em caça ao tesouro no escuro.</p>
<pre>ENTRADA -&gt; MEDIDOR -&gt; DISJUNTOR GERAL -&gt; BARRAMENTOS
  |
  +-- Iluminacao .......... 1,5 mm2 / 10 A
  +-- Tomadas sociais ..... 2,5 mm2 / 16-20 A
  +-- Tomadas cozinha ..... 2,5 mm2 / 20 A (dedicado)
  +-- Geladeira/forno ..... circuito dedicado
  +-- Ar-condicionado ..... 4-6 mm2 / 20-25 A
  +-- Chuveiro ............ 6-10 mm2 / 40-50 A
  +-- Area externa/piscina  DR 30 mA + IP65+
  +-- Carregador VE ....... circuito dedicado 32 A

Analogia: cada disjuntor = uma torneira com
registro proprio. Fecha uma, o resto continua.</pre>
<p>O disjuntor geral dimensiona-se pela carga total prevista e pela capacidade da entrada; os parciais protegem cada grupo de fios. A coordenação é simples de entender com um exemplo: um disjuntor de 20 A protege um circuito de 2,5 mm² porque, antes que o fio aqueça a ponto de derreter a isolação, ele desarma. Se você colocar um disjuntor de 32 A num fio de 2,5 mm² "para parar de desarmar", trocou o fusível por um incêndio programado: o fio vira o elemento mais fraco do circuito — e elemento fraco em elétrica aquece, derrete e incendeia.</p>
<h2>Dimensionamento básico: corrente, seção e potência</h2>
<p>Dimensionar é casar três números: a <strong>corrente de projeto</strong> do circuito, a <strong>capacidade do condutor</strong> e a <strong>corrente nominal do disjuntor</strong>, nessa ordem. Primeiro some as potências das cargas do circuito e divida pela tensão: em 220 V, um ar-condicionado de 9.000 BTU consome cerca de 800–1.000 W, ou seja, 4–5 A; um chuveiro de 5.500 W em 220 V pede 25 A, mas em 127 V pede 43 A — mesma potência, corrente quase dobrada, fio e disjuntor completamente diferentes. Depois escolha a seção com folga para temperatura, agrupamento de cabos e método de instalação (eletroduto embutido esquenta mais que cabo ao ar). Como referência rápida residencial, a prática brasileira consagra: 1,5 mm² para iluminação até cerca de 15 A, 2,5 mm² para tomadas até cerca de 21 A, 4 mm² até cerca de 28 A, 6 mm² entre 34 e 41 A e 10 mm² entre 50 e 59 A — sempre confirmando na ABNT NBR 5410 e nas tabelas do fabricante do cabo, porque a capacidade real depende do método de instalação.</p>
<pre>METODO EM 3 PASSOS:
 1) I = P / V
    Chuveiro 5500 W em 220 V: I = 5500/220 = 25 A
    O mesmo chuveiro em 127 V: I = 5500/127 = 43 A
 2) Escolha a secao pela corrente (referencia):
    1,5 mm2 ate ~15 A  | 2,5 mm2 ate ~21 A
    4 mm2 ate ~28 A    | 6 mm2 ate 34-41 A
    10 mm2 ate 50-59 A
 3) Disjuntor <= capacidade do fio (nunca acima!)
    Fio 2,5 mm2 -&gt; disjuntor max. 20 A (ref. pratica)
    Fio 6 mm2   -&gt; disjuntor 32-40 A conforme a carga

Regra de ouro: o disjuntor protege O FIO,
nao o aparelho. Subdimensionar o fio e
"resolver" com disjuntor maior = incendio.</pre>
<h3>Queda de tensão: o ladrão invisível dos trechos longos</h3>
<p>Mesmo com a seção correta pela corrente, um circuito longo — uma oficina no fundo do quintal, uma bomba distante — pode perder tensão no caminho porque o cobre tem resistência por metro. A queda excessiva faz motores rodarem fracos e aquecerem, lâmpadas acenderem amarelas e aparelhos eletrônicos desligarem sozinhos. A NBR 5410 limita a queda total a poucos por cento a partir da origem; na prática, trecho longo pede seção maior que a mínima por corrente. Fórmula aproximada monofásica: queda (V) ≈ 2 × comprimento (m) × corrente (A) × 0,0172 / seção (mm²), onde 0,0172 é a resistividade do cobre a cerca de 20 °C. Um chuveiro a 25 m do quadro pedindo 25 A num fio de 6 mm² perde cerca de 2 × 25 × 25 × 0,0172 / 6 ≈ 3,6 V — aceitável; com o mesmo circuito em 2,5 mm² perderia 8,6 V e aqueceria a ponta. Por isso "fio mais grosso para trecho longo" não é capricho: é física.</p>
<pre>QUEDA DE TENSAO (aprox. monofasico):
  queda(V) = 2 x L(m) x I(A) x 0,0172 / S(mm2)

Exemplo: chuveiro 25 A, L = 25 m
  S = 6 mm2 : 2x25x25x0,0172/6  = 3,6 V  (ok)
  S = 2,5 mm2: 2x25x25x0,0172/2,5 = 8,6 V (ruim)

Limite prudencial NBR 5410: poucos % do total
Trecho longo -&gt; secao maior, mesmo se a
corrente "caberia" num fio mais fino.</pre>
<h2>Os circuitos que toda casa precisa</h2>
<p>A norma e a experiência mandam separar o que a intuição junta. <strong>Cozinha</strong> concentra as maiores cargas de tomada — micro-ondas, forno elétrico, lava-louças, cafeteira — e pede ao menos dois circuitos: um para a bancada e outro para geladeira e eletros fixos, para que desligar um não desligue a conservação dos alimentos. <strong>Banheiro</strong> exige circuito próprio para o chuveiro, DR de 30 mA e <strong>equipotencialização</strong>: ligar todas as partes metálicas acessíveis (torneiras, registros, banheira metálica, condutor de terra) ao mesmo potencial, para que ninguém vire a ponte entre dois potenciais diferentes tocando a torneira e o chuveiro ao mesmo tempo. <strong>Áreas externas e piscina</strong> pedem DR, caixas e tomadas com vedação IP65 ou superior e proteção contra jatos d'água. A <strong>terra física</strong> — haste(s) galvanizada(s) fincada(s), com resistência medida, valor de referência abaixo de 20 Ω em residências comuns, condutor de proteção contínuo até o quadro — é a espinha dorsal silenciosa de tudo isso.</p>
<ol>
<li><strong>Cozinha:</strong> mínimo 2 circuitos de tomadas (bancada + fixos) e circuito dedicado para forno/lava-louças acima de 2.000 W.</li>
<li><strong>Banheiro:</strong> tomadas longe do chuveiro, DR de 30 mA, chuveiro em circuito exclusivo, equipotencialização de metais.</li>
<li><strong>Área externa/piscina:</strong> DR, IP65+, nenhum emenda exposta sem caixa vedada.</li>
<li><strong>Ar-condicionado e chuveiro:</strong> sempre circuito dedicado, fio calculados pela corrente real da etiqueta, nunca por "mais ou menos".</li>
<li><strong>Reserva:</strong> 20–30% de posições livres no quadro para o futuro (carregador de carro, ar novo, automação).</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL — NR-10 sem atalho: só trabalhe desenergizado, com o circuito desligado no quadro, religamento impedido por cadeado/etiqueta e ausência de tensão comprovada com multímetro entre fase–terra e fase–neutro. EPI obrigatório conforme o risco: óculos, luvas isolantes quando aplicável, ferramentas isoladas 1.000 V e calçado com solado isolante. Nunca anule o terra "porque está dando choque na carcaça": choque na carcaça é a terra avisando que faltou antes — corrija a causa, ligue um DR e chame eletricista habilitado com NR-10 em dia.</div>
<h2>Diagnóstico: desarma, pisca, dá choque</h2>
<p>Três sintomas dominam a chamada de emergência doméstica. <strong>Disjuntor desarmando sempre</strong> é sobrecarga ou curto: identifique o circuito pelo quadro etiquetado, desligue as cargas dele e religue — se desarma limpo, sobrecarga progressiva (ligaram mais aparelhos); se desarma no ato, curto ou defeito de isolamento no trecho. <strong>Desarma só quando o chuveiro liga</strong> denuncia fio subdimensionado, borne folgado aquecendo ou chuveiro em fim de vida com fuga na resistência. <strong>Choque ao tocar a geladeira ou a carcaça da máquina</strong> é sinal vermelho absoluto: terra ausente, rompido ou resistência altíssima, e o DR que deveria salvar pode estar inexistente ou defeituoso — <strong>pare de usar, desenergize o circuito e trate como urgência</strong>. <strong>Luzes piscando</strong> quando geladeira ou ar ligam apontam mau contato: borne frouxo, emenda oxidada ou, pior, neutro frouxo no quadro — neutro interrompido faz a tensão de 220 V se repartir desigualmente entre circuitos de 127 V e queima eletrodomésticos em série. Neutro frouxo é um dos defeitos mais destrutivos de uma instalação.</p>
<pre>SINTOMA -&gt; HIPOTESE -&gt; PRIMEIRO TESTE:
Disjuntor cai ao religar (limpo)
  -&gt; curto ou fuga grave no trecho
  -&gt; desligue cargas; se cair vazio, isole por trechos
Disjuntor cai so com chuveiro ligado
  -&gt; fio fino, borne folgado ou resistencia com fuga
  -&gt; medir corrente com alicate + inspecao termica
Choque na carcaca da geladeira
  -&gt; TERRA AUSENTE/RUIM (URGENTE)
  -&gt; desenergizar, nao "testar de novo"
Luzes piscam com motor ligando
  -&gt; mau contato ou NEUTRO FROUXO no quadro
  -&gt; reapertar bornes (desenergizado!) e medir</pre>
<h2>Evolução: solar, smart home e carro elétrico</h2>
<p>A instalação moderna continua a mesma física da aula anterior, com três camadas novas. O <strong>fotovoltaico on-grid</strong> gera em corrente contínua nos painéis, inverte para alternada sincronizada com a rede e injeta o excedente, abatendo o consumo medido — pelo marco brasileiro de <strong>geração distribuída</strong>, com projeto, homologação na concessionária e proteção inversora anti-ilhamento. A <strong>casa inteligente</strong> (iluminação e tomadas por Zigbee, Thread/Matter ou Wi-Fi) não muda o dimensionamento dos circuitos, mas pede neutro na caixinha, quadro com espaço e rede estável. O <strong>carregador de veículo elétrico em modo 3</strong> (wallbox) é uma carga contínua e pesada — 32 A dedicados, cabo próprio do quadro à garagem, DR tipo A ou B conforme o fabricante e, idealmente, programável para carregar com o excedente solar do meio-dia em vez do pico da noite. Quem dimensiona a casa pensando nessas três camadas não precisa refazer o quadro em cinco anos.</p>
<pre>SOLAR ON-GRID: painel CC -&gt; inversor CA
  sincronizado -&gt; quadro -&gt; rede (credito kWh)
  Protecoes: anti-ilhamento, DPR, seccionamento
  CC com disjuntor/fusivel especifico p/ CC

VEICULO ELETRICO (wallbox modo 3):
  Circuito dedicado 32 A, fio 6 mm2 (ref.)
  DR tipo A/B conforme o carregador
  Carregar no excedente solar = custo ~zero</pre>
<div class="tip">💡 Pratique com segurança: monte um painel didático fora da rede — disjuntor, DR, interruptor, lâmpada e tomada ligados por cabos flexíveis a uma fonte limitada ou bancada de treinamento de instituto técnico — e refaça a montagem dez vezes até conferir de olhos fechados. Elétrica se aprende com repetição supervisionada: curso técnico, NR-10, estágio acompanhado e só depois a casa do cliente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Com o quadro desenergizado e a foto do diagrama, liste todos os circuitos da sua casa com seção e disjuntor de cada um; calcule, pela etiqueta, a corrente de cada carga fixa e marque qualquer circuito em que o disjuntor esteja acima da capacidade prudencial do fio.</li>
<li>Calcule a queda de tensão de um circuito hipotético de 30 m alimentando um ar-condicionado de 1.200 W em 220 V (I ≈ 5,5 A) nas seções de 2,5 mm² e 4 mm² usando a fórmula da aula; diga qual seção você instalaria e por quê.</li>
<li>Escreva o plano de correção de um banheiro sem DR e sem equipotencialização: ordem de serviços, materiais (DR 30 mA, condutores, bornes), custo estimado e quais testes comprovarão o reparo (continuidade do terra, atuação do DR pelo botão de teste).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O quadro distribui circuitos independentes identificados; cada disjuntor protege o fio do seu circuito, nunca "segura" sobrecarga por insistência.</li>
<li>Dimensionar é casar I = P/V, seção do condutor e disjuntor nessa ordem — e conferir a queda de tensão em trechos longos com a fórmula aproximada.</li>
<li>Cozinha com dois circuitos, banheiro com DR e equipotencialização, externa com IP65+ e terra medida abaixo de 20 Ω são o mínimo sério.</li>
<li>Desarme repetido é sobrecarga ou curto; choque em carcaça é terra defeituosa e urgência; luz piscando denuncia mau contato ou neutro frouxo.</li>
<li>Solar on-grid, automação e wallbox de 32 A são cargas novas sobre a mesma física — quem prevê espaço e circuito dedicado não refaz a instalação.</li>
</ul>`,
'cdx-1': `<p><strong>Nesta aula, você vai aprender...</strong> por que desenho técnico é o contrato entre ideia e execução, como as projeções ortográficas transformam o objeto 3D em vistas 2D legíveis no Brasil (método europeu/ISO) e no padrão americano, a anatomia completa das cotas — linhas, setas, datum, tolerâncias e rugosidade —, os elementos especiais de seção, detalhe e simbologia, e o espectro de ferramentas do Tinkercad ao SolidWorks com criterio real de escolha.</p>
<h2>Por que desenho técnico importa: o contrato da fabricação</h2>
<p>Um desenho técnico não é uma ilustração bonita da peça: é o <strong>contrato</strong> entre quem projeta e quem fabrica. Cada cota é uma obrigação mensurável; cada tolerância, a margem de liberdade permitida ao executor; cada símbolo de rugosidade, o acabamento exigido. Peça mal desenhada é peça mal fabricada por culpa do papel, não da mão de obra — e o litígio entre projetista e oficina nasce quase sempre de uma cota ambígua. As normas ABNT e ISO são a gramática dessa língua: formato de folha, tipos de linha, projeções, cotas e símbolos padronizados para que um engenheiro em São Paulo e um torneiro em Recife leiam o mesmo desenho sem tradutor. Quem domina desenho técnico lê qualquer projeto do mundo; quem não domina depende de quem desenhou por ele para sempre.</p>
<pre>DESENHO TECNICO = CONTRATO ideia x execucao
 Cota = obrigacao mensuravel
 Tolerancia = liberdade permitida ao executor
 Rugosidade = acabamento EXIGIDO (com numero)
Normas ABNT/ISO = gramatica universal
 (folha, linhas, projecoes, cotas, simbolos)
Peca mal desenhada e mal fabricada
 por culpa do PAPEL, nao da mao de obra</pre>
<h2>As projeções: como o 3D vira 2D</h2>
<p>Uma peça tridimensional só cabe numa folha bidimensional por <strong>projeção ortográfica</strong>: raios paralelos projetam as arestas sobre planos perpendiculares, gerando vistas sem distorção de escala. No <strong>método europeu</strong> (primeiro diedro, padrão ISO adotado no Brasil), a vista de cima aparece <em>abaixo</em> da vista de frente, e a vista lateral esquerda aparece à <em>direita</em> — o objeto "rola" sobre o plano. No <strong>método americano</strong> (terceiro diedro), as vistas se comportam como transparentes: a de cima fica acima, a esquerda fica à esquerda. O exemplo clássico é o cilindro: de frente e de lado, dois retângulos idênticos; de cima, um círculo — três vistas descrevem inequivocamente um objeto que uma única vista só sugere. Regra de ouro: cada vista mostra duas dimensões; o conjunto mínimo legível combina frente, topo e lado, acrescido da perspectiva isométrica como ilustração de leitura (a isométrica comunica forma, mas nunca substitui a cota).</p>
<pre>PROJEÇAO ORTOGRAFICA (raios paralelos, sem distorcer)

METODO EUROPEU (1o diedro - ISO - BRASIL):
 Vista de cima fica ABAIXO da frontal
 Vista lateral esq. fica a DIREITA da frontal
 (objeto "rola" sobre o plano)

METODO AMERICANO (3o diedro):
 Vista de cima fica ACIMA | esquerda a ESQUERDA
 (como olhar atraves do vidro transparente)

Cilindro: frente=lado=retangulo | topo=circulo
Minimo legivel: frente + topo + lado (+ isometrico ilustra)</pre>
<h2>Cotas: a informação que fabrica</h2>
<p>Cotar é tomar decisões de fabricação por escrito. Cada dimensão cotada carrega linha de cota com setas, linhas de extensão a partir da geometria e o valor numérico. Três disciplinas sustentam a cotagem correta. Primeira: <strong>nunca cotar a mesma dimensão duas vezes</strong> — cota duplicada gera conflito quando uma muda e a outra não. Segunda: <strong>cote a partir do datum</strong>, a superfície de referência onde a peça encaixa ou apoia no conjunto — as cotas partem de onde a peça vive no mundo, não de origens arbitrárias do desenho. Terceira: <strong>toda dimensão que afeta função precisa de tolerância</strong> quando o encaixe importa: "10 ± 0,1" é liberdade calibrada; o sistema <strong>H7/g6</strong> padroniza encaixes eixo–furo (H maiúsculo para furo, com folga e classe de precisão). O símbolo de <strong>rugosidade Ra</strong> fecha o contrato: "liso" não é adjetivo, é número em micrômetros — Ra 3,2 µpromédio de usinagem comum, Ra 0,8 de retífica fina, Ra 6,3 de desbaste.</p>
<pre>ANATOMIA DA COTA:
 Linha de cota (setas) + linhas de extensao + valor
 Regras:
  1 NUNCA cotar a mesma dimensao 2 vezes
  2 Cotar a partir do DATUM (superficie de encaixe)
  3 Tolerancia onde ha funcao de encaixe

Exemplos:
 10 ± 0,1 mm ....... liberdade calibrada
 Furo 25 H7 ........ sistema ISO eixo-furo (precisao)
 Eixo 25 g6 ........ folga deslizante fina

RUGOSIDADE Ra (micrometros):
 6,3 desbaste | 3,2 usinagem comum | 0,8 retifica
"Liso" sem numero nao e especificacao</pre>
<h2>Elementos especiais: seções, detalhes e simbologias</h2>
<p>Três recursos expandem o poder do desenho. <strong>Seções e cortes</strong> removem virtualmente o material diante do plano de corte, exibindo o interior com hachuras a 45° sobre a matéria cortada — é assim que se desenha o interior de uma carcaça, de um eixo vazado ou de um molde. <strong>Detalhes ampliados</strong> isolam região crítica (uma rosca fina, um filete) em escala maior, com círculo de chamada ligando os dois lugares da folha. A <strong>simbologia</strong> normalizada cobre roscas (linha fina e chanfro convencionados), soldas (seta e triângulo na linha de cota), chavetas, engrenagens e acabamentos superficiais — sem ela, cada desenho inventaria um alfabeto. O <strong>carimbo</strong> (legenda no canto da folha) é o documento vivo do projeto: título, escala, material, autor, data, número de revisão e tolerâncias gerais. Desenho sem carimbo atualizado é desenho órfão: ninguém sabe qual revisão a oficina está fabricando.</p>
<pre>SEÇAO/CORTE: plano corta o material;
 hachura a 45 graus sobre a materia cortada
 interior de carcaca, eixo vazado, molde

DETALHE: circulo de chamada -&gt; ampliacao
 da regiao critica (rosca fina, filete)

SIMBOLOGIA padronizada: roscas, soldas
 (seta/triangulo), chavetas, engrenagens

CARIMBO (a alma do documento):
 titulo | escala | material | autor | data
 revisao | tolerancias gerais | projecao
Sem carimbo = desenho orfao (qual revisao?)</pre>
<h2>O espectro de ferramentas: do bloco ao aeroespacial</h2>
<p>A escolha da ferramenta de desenho e modelagem segue a complexidade do problema, não o marketing. O <strong>Tinkercad</strong> (navegador, blocos) é a porta de entrada absoluta: crianças e adultos aprendem 3D sem instalar nada. O <strong>FreeCAD</strong>, aberto e paramétrico, é a entrada séria sem custo de licença. O <strong>Fusion 360</strong> da Autodesk é o padrão maker e startup moderno — gratuito para uso pessoal/comercial limitado, com modelagem, montagem, simulação básica e CAM no mesmo ambiente. <strong>SolidWorks, CATIA e NX</strong> dominam a indústria pesada (automotivo, aeroespacial): superfícies complexas, milhões de peças em montagem, ferramentas de chapa e molde — caros, exigindo estações potentes e muito salário associado. O <strong>AutoCAD</strong> permanece onipresente no 2D: arquitetura, elétrica predial e instalações ainda falam a língua DWG. A carreira não exige a ferramenta mais cara; exige portfólio de peças modeladas com desenho cotado correto em qualquer uma delas.</p>
<pre>TINKERCAD : blocos no navegador (iniciante abs.)
FREECAD   : aberto, parametrico (entrada seria)
FUSION 360: padrao maker/startup (gratis uso pessoal)
SOLIDWORKS/CATIA/NX: industria pesada (carro/aero)
AUTOCAD   : o 2D classico (arq., elet., instalacoes)

Carreira pede PORTFOLIO com desenho cotado,
 nao a licenca mais cara do mercado</pre>
<div class="tip">⚠ ARMADILHA REAL: cota duplicada ou datum mal escolhido não é erro cosmético — gera peça boa desenhada e peça errada fabricada, com a oficina impossível de culpar. Antes de imprimir o desenho, confira: cada dimensão funcional cotada uma única vez, a partir da superfície de encaixe, com tolerância onde há função. Esse minuto de revisão vale o dia inteiro de retrabalho.</div>
<div class="tip">💡 Prática que fixa: desenhe o seu quarto em escala 1:50 no papel milimetrado e depois modele no Tinkercad/Fusion, conferindo com a trena na mesa real. Se o modelo bate com a realidade, você entendeu escala e projeção; se não bate, volte ao lápis — a discrepância ensina onde você errou a leitura.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe à mão, nas três vistas ortográficas no método europeu, um bloco retangular com um furo passante vertical e um rebaixo lateral; cote cada dimensão uma única vez a partir de um datum justificado.</li>
<li>Escolha um encaixe eixo–furo de 20 mm para uma peça que desliza (tampa de guia): atribua o sistema H/g adequado e defina tolerância e Ra justificando pela função de deslizamento.</li>
<li>Modele no Tinkercad ou Fusion a mesma peça do item 1 e gere o desenho 2D com carimbo completo (título, escala, material, método de projeção, revisão) pronto para uma oficina ler sem perguntar nada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Desenho técnico é o contrato entre ideia e fabricação: normas ABNT/ISO são a gramática que toda oficina lê sem tradutor.</li>
<li>Projeção ortográfica gera vistas sem distorção; o Brasil usa o método europeu (primeiro diedro), e três vistas mínimas descrevem o objeto.</li>
<li>Cotagem correta não duplica dimensão, parte do datum de encaixe e tolerancia onde há função — com rugosidade Ra em número, não em adjetivo.</li>
<li>Seções com hachura, detalhes ampliados, simbologia padronizada e carimbo vivo completam a linguagem do projeto.</li>
<li>Ferramentas vão do Tinkercad ao CATIA; o que contrata é portfólio com desenho cotado correto, não a licença mais cara.</li>
</ul>`,
'cdx-2': `<p><strong>Nesta aula, você vai aprender...</strong> o paradigma paramétrico do CAD 3D moderno — intenção descrita por sketches restritos e árvore de recursos que refaz o modelo inteiro ao mudar um parâmetro —, as boas práticas de modelagem que evitam o "modelo espaguete", montagens e planilhas-configurador, a lógica do BIM para construção civil com compatibilização de disciplinas e dimensões 4D/5D, e o caminho aberto do KiCad para esquemático e PCB, do desenho à placa fabricada.</p>
<h2>O paradigma paramétrico: descrever a intenção</h2>
<p>O CAD moderno não desenha linhas: descreve <strong>intenções</strong>. Em vez de "um círculo de 8 mm em algum lugar", você declara: "furo centrado neste corpo, com 8 mm de diâmetro, coaxial com este eixo — e se o eixo mudar de posição, o furo acompanha". O fluxo é sempre o mesmo: um <strong>sketch</strong> 2D sobrecarregado de restrições geométricas (coincidência, paralelismo, perpendicularidade, simetria, concentricidade e cotas nomeadas) vira recurso 3D por extrusão, revolução, loft ou varredura; cada recurso entra na <strong>árvore de histórico</strong> e o modelo é a soma ordenada dessas operações. Mudar uma dimensão no início da árvore refaz tudo que depende dela — é isso que torna o modelo paramétrico e é também sua armadilha: sketch sub-restrito (com graus de liberdade flutuando) muda de forma a cada edição como massa de modelar. Restrição completa no sketch é a alma da estabilidade: o computador deixa de adivinhar e passa a obedecer a sua intenção.</p>
<pre>PARAMETRICO = descrever INTENÇAO, nao desenho:
 "furo no centro, 8 mm, coaxial com o eixo"
 (mudou o eixo -&gt; o furo ACOMPANHA)

Fluxo:
 Sketch 2D restrito -&gt; Recurso 3D -&gt; Arvore
  extrusao | revolucao | loft | varredura
 Restrições: coincidente, paralela, perpendicular,
 simetria, concentricidade, cotas NOMEADAS
Sketch sub-restrito = massa de modelar
 (muda de forma a cada edicao - evite)</pre>
<h2>Boas práticas: o modelo que sobrevive à manutenção</h2>
<p>Modelo espaguete — histórico longo, sketches exóticos, nomes como "Extrude7" — é pesadelo de quem herda o arquivo seis meses depois. Quatro práticas mantêm o modelo saudável. <strong>Nomeie corpos e recursos</strong> com linguagem do produto ("Furo mancal", "Rebaixo tampa"), não com a ordem de clique. Prefira <strong>sketches simples e simétricos</strong>: simetria declarada no sketch é intenção que o solver defende; histórico curto comfeatures robustos sobrevive a mudanças que quebram cadeias longas. Para produtos com várias peças, use <strong>montagens (assembly)</strong> — cada peça seu arquivo, referências estáveis entre elas, interferências detectadas pelo próprio sistema. E ligue uma <strong>planilha de parâmetros</strong> ao modelo para virar configurador: muda o comprimento, a largura derivada atualiza, furos acompanham, desenho técnico regenera. É o fim do "refazer o projeto para cada cliente" e o começo do "variar a família de produtos por tabela".</p>
<ul>
<li><strong>Nomes com significado:</strong> corpos e recursos nomeados pelo produto ("Base", "Furo mancal"), nunca pela ordem de criação.</li>
<li><strong>Sketch simples e simétrico:</strong> simetria declarada, cotas nomeadas — histórico curto e solver feliz.</li>
<li><strong>Assembly para múltiplas peças:</strong> arquivo por peça, referências externas estáveis, checagem de interferência automática.</li>
<li><strong>Planilha-configurador:</strong> parâmetros ligados ao modelo geram a família inteira de variantes sem redesenhar.</li>
</ul>
<h2>BIM: o 3D que carrega informação de construção</h2>
<p>O BIM (Building Information Modeling) não é "3D bonito de prédio": é um <strong>banco de dados geométrico</strong> onde cada parede, viga, tubo e válvula carrega material, custo, fornecedor, norma e plano de manutenção. O <strong>Revit</strong> da Autodesk lidera a arquitetura; ArchiCAD disputa o nicho; o Tekla domina o aço estrutural detalhado. O ganho decisivo é a <strong>compatibilização</strong>: arquitetura, estrutura, hidráulica, elétrica e ar-condicionado no mesmo modelo federado, com o clash detection denunciando o cano que atravessa a viga <em>antes</em> da obra — quando resolver custa um clique, não uma demolição. As dimensões extras completam o ciclo de vida: <strong>3D</strong> geometria, <strong>4D</strong> tempo (cronograma ligado ao modelo — a obra simulada antes de existir), <strong>5D</strong> custos (quantitativos extraídos automaticamente). No Brasil, o Decreto nº 10.306/2020 incentiva o BIM em obras públicas federais, e os escritórios que dominam o fluxo estão contratando — o profissional de BIM é o tradutor entre 18 disciplinas que antes só se encontravam no canteiro.</p>
<pre>BIM = Building Information Modeling
 Nao e so 3D: e INFORMAÇAO por elemento
 (parede com material, custo, fornecedor, manutencao)

Software: Revit (lider) | ArchiCAD | Tekla (aco)
COMPATIBILIZAÇAO: disciplinas no mesmo modelo
 Clash detection: cano x viga resolvido no PC
 (antes: demoliçao no canteiro)

3D geometria | 4D tempo/cronograma | 5D custo
Brasil: Decreto 10.306/2020 incentiva BIM
 em obras publicas -&gt; demanda de profissionais</pre>
<h2>Setores, KiCad e o caminho do portfólio</h2>
<p>O CAD paga em quatro grandes setores. Na <strong>manufatura</strong>, peças, moldes e ferramentais em CAD mecânico alimentam CNC e impressão industrial. Na <strong>construção</strong>, o BIM coordena arquitetura, estrutura e instalações (MEP). Na <strong>eletrônica</strong>, esquemáticos e placas de circuito impresso nascem em ferramentas dedicadas. E em <strong>aeroespacial/automotivo</strong>, superfícies classe A e simulação integral vivem em CATIA e NX. O <strong>KiCad</strong>, sucesso open source e gratuito, cobre o ciclo eletrônico completo: esquemático com bibliotecas gigantes de componentes, layout de PCB com regras de projeto, saída para fabricação em provedores como JLCPCB/PCBWay por valores irrisórios em lote — do schematic à placa soldada em uma semana de bancada. Para converter habilidade em contratação, o kit é estável: curso de CAD mecânico sobre uma ferramenta real + <strong>portfólio de cinco peças modeladas do zero com desenho técnico cotado</strong> ao lado de cada modelo 3D. O Fusion 360 oferece certificação oficial Autodesk Certified acessível para estruturar o estudo e sinalizar o nível ao recrutador.</p>
<pre>SETORES QUE PAGAM CAD:
 Manufatura: pecas, moldes, tooling
 Construcao: BIM (arq/estrutura/MEP)
 Eletronica: esquematico + PCB (KiCad, gratis)
 Aero/auto: superficies (CATIA, NX)

KICAD (open source):
 Esquemático -&gt; Layout PCB -&gt; Fab JLCPCB/PCBWay
 Da ideia a placa soldada em ~1 semana de bancada

KIT DE CONTRATAÇAO:
 Curso (1 ferramenta real) + portfolio de 5 pecas
 modeladas do zero COM desenho cotado ao lado
Fusion 360: certificacao Autodesk Certified</pre>
<div class="tip">⚠ ARMADILHA REAL: sketch sub-restrito ou referência externa quebrada não é detalhe de estilo — é modelo que muda de forma sozinho a cada edição e trava a manutenção da peça por anos. Antes de entregar qualquer modelo, verifique: sketches totalmente restritos, nomes legíveis, sem erros de árvore destacados em vermelho. Modelo sem esses três cuidados vira dívida técnica que o próximo engenheiro paga.</div>
<div class="tip">💡 Portfólio que contrata: cinco peças do mundo real modeladas do zero (suporte, mancal, caixa, engate, flange), cada uma acompanhada do desenho técnico cotado, da montagem com uma peça parceira e de uma foto da peça impressa ou usinada conferindo com o modelo. Quem mostra esse pacote não precisa convencer ninguém de que sabe CAD.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Modele um mancal de bancada (base + furo coaxial + dois furos de fixação) com sketch totalmente restrito, recursos nomeados e simetria declarada; mude o diâmetro do furo principal e confirme que o modelo inteiro acompanha sem quebrar.</li>
<li>Monte uma planilha de parâmetros com três variantes de comprimento para uma prateleira (600/900/1200 mm) ligada ao modelo 3D, e gere o desenho técnico das três a partir da tabela.</li>
<li>Desenhe no KiCad um esquemático simples (LED + resistor + botão alimentados por USB) com layout de PCB de uma camada, exporte os arquivos de fabricação e estime o custo de lote de dez placas em provedor web.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>CAD paramétrico descreve intenção: sketch restrito, recursos nomeados e árvore de histórico — mudar um parâmetro refaz o modelo inteiro.</li>
<li>Boas práticas nomeiam corpos, preferem sketches simétricos curtos, usam montagens para múltiplas peças e viram configurador com planilha ligada.</li>
<li>BIM é banco de dados geométrico: compatibilização por clash detection e dimensões 4D (tempo) e 5D (custo) antes da obra.</li>
<li>Setores pagadores vão da manufatura à construção, da eletrônica (KiCad gratuito até a placa fabricada) ao aeroespacial.</li>
<li>Portfólio de cinco peças com desenho cotado ao lado do modelo 3D é o kit que transforma habilidade CAD em contratação.</li>
</ul>`,
'domo-1': `<p><strong>Nesta aula, você vai aprender...</strong> a diferença entre casa inteligente de verdade (que percebe, decide e age) e gadget isolado, o mapa completo de protocolos — Zigbee em malha, Z-Wave dedicado, Wi-Fi, Bluetooth/BLE, Matter sobre Thread e MQTT — com critérios de escolha por alcance e consumo, a decisão arquitetural entre hub local, nuvem e híbrido, o papel do Home Assistant como coração privado em Pi ou Docker, e a fundação de rede (VLAN de IoT, bandas e roteador) sem a qual nenhuma automação fica de pé.</p>
<h2>Casa inteligente de verdade: percebe, decide, age</h2>
<p>Ligar a luz falando com a assistente é controle remoto com overdose de marketing. Casa inteligente de verdade executa um ciclo completo sem você: <strong>percebe</strong> o ambiente (presença, luminosidade, temperatura, umidade, abertura de porta), <strong>decide</strong> segundo regras suas (se ninguém em casa à noite, simule presença acendendo sequências; se o sol bate na fachada oeste, feche a cortina), e <strong>age</strong> sobre o mundo (luz, cortina, ar, válvula, alarme). A distinção é econômica: gadget isolado resolve um gesto que o interruptor já resolvia; automação integrada elimina categorias inteiras de preocupação — a luz do corredor que acende sozinha com sua presença à noite, a planta regada nas férias, o vazamento detectado antes de virar dano estrutural. Comece sempre pelo problema, nunca pelo dispositivo: "o corredor escuro às 3h da manhã" compra um sensor e uma lâmpada; "quero uma casa inteligente" compra uma prateleira de arrependimentos.</p>
<pre>CASA INTELIGENTE = percebe -&gt; decide -&gt; age
 Percebe: presenca, luz, temperatura, porta
 Decide : regras SUAS (horario, presenca, clima)
 Age    : luz, cortina, ar, valvula, alarme

Gadget isolado = colecionavel caro
Automacao real = elimina preocupacao
Comece pelo PROBLEMA, nunca pelo dispositivo</pre>
<h2>Os protocolos: o mapa das línguas da casa</h2>
<p>Dispositivos inteligentes conversam em protocolos diferentes, e escolher errado condena a casa a pilhas eternas, alcance curto ou dependência de nuvem distante. O <strong>Zigbee</strong> é a malha econômica campeã: cada dispositivo com tomada funciona como repetidor do sinal, o consumo é baixissimo (sensores rodam anos com uma pilha), e o ecossistema (Aqara, Philips Hue, IKEA) é o mais povoado do setor. O <strong>Z-Wave</strong> opera em frequência dedicada, fora do Wi-Fi congestionado, com malha igualmente robusta — mais caro, menos interferência, excelente para fechaduras e alarmes. O <strong>Wi-Fi</strong> é o onipresente: todo câmera e alto-falante pede IP no seu roteador, o que é ótimo para tráfego alto e péssimo para cinquenta sensores (a rede doméstica lota e cada device consome dezenas de vezes mais energia). O <strong>Bluetooth/BLE</strong> resolve alcance curto e conexão direta — fechaduras, sensores de porta, controle por proximidade. O <strong>Matter</strong> é o padrão unificador escrito por Apple, Google, Amazon e Samsung: protocolo de aplicação sobre Thread (malha IP de baixo consumo) ou sobre Wi-Fi/Ethernet, com a promessa — cumprida em campo — de um dispositivo certificado falar com qualquer hub certificado. O <strong>MQTT</strong> é o protocolo dos construtores: mensageria publicar/assinar com broker local, base técnica de sistemas como o Home Assistant e de praticamente todo DIY sério.</p>
<pre>ZIGBEE : malha (cada plugue repete sinal), anos
         de pilha; ecossistema enorm como Hue/Aqara
Z-WAVE : malha em frequencia propria, menos
         interferencia, mais caro (fechaduras)
WI-FI  : alto trafego (cameras); lota a rede
         em dezenas de devices - criterio: trafego
BLE    : curto alcance direto (fechadura, sensor)
MATTER : padrao universal sobre Thread/Wi-Fi/
         Ethernet (Apple+Google+Amazon+Samsung)
MQTT   : publicar/assinar com broker LOCAL
         (a base do DIY serio / Home Assistant)

Regra pratica:
 Sensor a pilha -&gt; Zigbee/Thread/Z-Wave
 Camera/streaming -&gt; Wi-Fi ou cabo
 Dispositivo novo 2024+ -&gt; exigir Matter</pre>
<h2>Arquitetura: hub local, nuvem ou híbrido</h2>
<p>Onde roda a inteligência decide privacidade, latência e longevidade. O modelo <strong>cloud-first</strong> (Alexa, Google Home, aplicativos de marca) é o mais fácil de ligar: hub da empresa na nuvem orquestra tudo, funciona de qualquer lugar — e morre junto se a empresa desliga o serviço, muda o app ou exige assinatura; device de empresa que fecha vira peso de papel na sua parede, história repetida em dezenas de casos reais. O modelo <strong>hub local</strong> (Home Assistant, Homey, Hubitat, ecossistemas Sonoff com firmware aberto) executa tudo dentro da sua casa: sem internet, sem latência de nuvem, sem telemetria obrigatória, e integra Zigbee, Z-Wave, Wi-Fi e MQTT sob as suas regras. A estratégia madura é sequencial: comece com a conveniência da nuvem para aprender e testar em pequena escala; migre para o local quando automação virar estilo de vida e lock-in virar risco inaceitável. A regra de bolso: se perde a internet e a casa "apaga" junto, sua arquitetura está errada.</p>
<pre>HUB CENTRAL LOCAL (Home Assistant, Homey...):
 Roda NA SUA CASA: sem nuvem, sem latencia,
 sem queda de internet, PRIVADO
 Integra Zigbee/Z-Wave/Wi-Fi/MQTT/Matter

CLOUD-FIRST (Alexa/Google/app de marca):
 Facil comecar; depende da empresa
 Empresa fecha -&gt; device morto na sua casa
 Caiu a internet -&gt; casa apaga junto (erro!)

ESTRATEGIA: testar na nuvem -&gt; migrar p/ local
 Teste: desligue a internet. A casa continua?</pre>
<h2>Home Assistant: o coração local e suas automações</h2>
<p>O <strong>Home Assistant</strong> é o sistema nervoso local mais completo do mercado aberto. Instala-se num Raspberry Pi com SSD (conjunto ao redor de R$ 400), em Docker numa máquina existente, ou na placa oficial Yellow. Sobre ele rodam painéis (dashboards por cômodo), mais de mil integrações nativas e a comunidade HACS ("loja" de extensões), com o modelo mental das automações em três peças: <strong>gatilho</strong> (o que dispara — presença detectada, horário, temperatura), <strong>condição</strong> (o contexto que valida — sol a pino, ninguém dormindo, dia útil) e <strong>ação</strong> (o que fazer — fechar cortina, ligar o ar, notificar). A automação abaixo lê como frase, não como código, e é exatamente essa legibilidade que torna o sistema sustentável por décadas: daqui a dez anos você lê a regra e entende a casa.</p>
<pre>INSTALACAO TIPICA:
 Raspberry Pi + SSD (~R$ 400) | Docker | Yellow oficial
 1000+ integracoes + HACS (comunidade)
 Dashboards por comodo

MODELO MENTAL: gatilho -&gt; condicao -&gt; acao
 GATILHO  : presenca (celular/geofence) + horario
 CONDICAO : sol a pino na fachada oeste
 ACAO     : fechar cortinas + ligar ar a 24 C
           + notica "chegando em casa, clima pronto"
 -&gt; a casa decide sem voce (e sem nuvem)</pre>
<h2>Rede: a fundação que ninguém vê (e todos pagam)</h2>
<p>Nenhuma automação sobrevive a rede mal feita. Três fundações: primeiro, <strong>rede de IoT separada</strong> (VLAN própria ou rede guest isolada) — dispositivos inteligentes são a superfície de ataque mais fraca da casa (firmware esquecido, senha padrão), e o isolamento impede que uma webcam comprometida alcance seu notebook com documentos. Segundo, <strong>roteador e cobertura estáveis acima de qualquer gadget</strong>: o vilão número um do "sistema lento" e do device que cai é rede doméstica improvisada, não o protocolo. Terceiro, <strong>discriminar bandas</strong>: 5 GHz para streaming e trabalho (vazão), 2,4 GHz para dispositivos IoT (alcance e penetração em paredes) — misturar tudo num SSID só economiza uma senha e paga com instabilidade. Endereços fixos ou reserva DHCP para hubs e câmeras, senhas únicas por sistema e firmware atualizado fecham a fundação: depois dela, automação é camada de aplicação; antes dela, é castelo sobre areia.</p>
<ol>
<li><strong>IoT isolado:</strong> VLAN ou rede guest separada para dispositivos inteligentes — webcam hackeada não alcança o notebook.</li>
<li><strong>Roteador antes do gadget:</strong> cobertura e estabilidade de rede valem mais que o décimo sensor comprado.</li>
<li><strong>Bandas separadas:</strong> 5 GHz para streaming/trabalho, 2,4 GHz para IoT de alcance — e IPs reservados para hub e câmeras.</li>
</ol>
<div class="tip">⚠ SEGURANÇA REAL: dispositivo inteligente com senha padrão ou firmware abandonado é porta dos fundos da sua rede — troque toda credencial de fábrica no primeiro dia, isole a rede de IoT do restante da casa e prefira equipamentos com caminho local (Matter/Thread/Zigbee) aos exclusivamente dependentes de nuvem: o histórico do setor inclui empresas que desligaram o servidor e mataram o produto na parede do cliente.</div>
<div class="tip">💡 Kit inicial racional (R$ 300–600): uma lâmpada Zigbee, um sensor de porta ou presença, um plugue inteligente e um hub compatível — e automatize um problema real (luz do corredor à noite, rega das plantas nas férias) antes de colecionar gadgets. Aprender o padrão de automação em um cômodo vale mais que encher a casa de dispositivos sem regra.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha três problemas reais da sua casa (corredor escuro, esquecem luz acesa, plantas sem rega) e monte para cada um a tríade gatilho–condição–ação com protocolo e dispositivo recomendados.</li>
<li>Desenhe a arquitetura da sua rede atual: liste dispositivos por banda (2,4/5 GHz), identifique o que está na mesma rede do notebook e proponha a VLAN de IoT com plano de migração em uma tarde.</li>
<li>Compare dois cenários para uma sensor de porta hipotético (Zigbee a pilha × Wi-Fi): consumo estimado anual, alcance necessário e o que acontece com cada um se a internet cair por uma semana.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Casa inteligente percebe, decide e age; gadget isolado só repete o gesto do interruptor com marketing melhor.</li>
<li>Protocolos se escolhem por tráfego e energia: Zigbee/Thread/Z-Wave para sensores a pilha em malha, Wi-Fi para câmeras, Matter como padrão universal.</li>
<li>Hub local (Home Assistant) executa sem nuvem, sem latência e sem lock-in; cloud-first é rampa de entrada, não destino.</li>
<li>Automação boa se escreve em gatilho → condição → ação legível: a casa decide sozinha porque você escreveu a regra com clareza.</li>
<li>Rede é a fundação: IoT isolado em VLAN, roteador estável e bandas separadas sustentam qualquer automação.</li>
</ul>`,
'domo-2': `<p><strong>Nesta aula, você vai aprender...</strong> o panteão de automações que realmente resolvem problemas — chegada e saída por geofencing, conforto climático, segurança com sensores e válvulas, energia orquestrada e luz natural —, a higiene de segurança da casa conectada (senhas únicas, 2FA, firmware, rede isolada e preferência por local), e a casa como usina: solar fotovoltaico com payback, tarifa branca, bateria, wallbox de veículo elétrico e carregamento na energia excedente, tudo fechado com manutenção e backup que mantêm o sistema vivo por anos.</p>
<h2>As automações que resolvem: o panteão</h2>
<p>Depois da fundação (rede, hub, um ou dois dispositivos), as automações de maior valor prático seguem um roteiro previsível. <strong>Chegada e saída</strong> por geofencing: o celular detecta a aproximação e a casa prepara o ambiente (ar na temperatura, luzes do caminho acesas), enquanto a saída "arma" o modo ausência, desliga o desnecessário e simula presença à noite com sequências de luz. <strong>Conforto climático</strong>: sensores de temperatura e umidade disparam ventilador, climatizador ou umidificador antes do desconforto aparecer — a casa reage à derivação lenta do ambiente, não ao seu suor. <strong>Segurança e proteção patrimonial</strong>: sensores de fumaça, gás e inundação com alarmes, notificações imediatas e, no nível mais sério, corte automático de válvula de água ou gás — a automação que salva casa e vida de verdade, porque age em minutos quando você está dormindo ou viajando. <strong>Energia</strong> (detalhada na próxima seção): a casa consome quando o sol produz. <strong>Luz natural</strong>: sensores de luminosidade ajustam cortinas e persianas acompanhando o sol, economizando ar-condicionado e preservando o conforto visual sem você virar operador de persiana.</p>
<pre>CHEGADA/SAIDA (geofencing):
 Celular se aproxima -&gt; ar pronto, luz do caminho
 Saida -&gt; modo ausencia + presenca simulada a noite

CONFORTO: temperatura/umidade disparam
 ventilador/climatizador ANTES do desconforto

SEGURANÇA (o nivel serio):
 Fumaca/gas/inundacao -&gt; alarme + corte de
 VALVULA (agua/gas) + notificacao imediata

LUZ NATURAL: sensor de luminosidade move
 cortinas/persianas (conforto + menos ar-condicionado)
ENERGIA: casa consome quando o sol produz (abaixo)</pre>
<h2>Segurança da casa inteligente: higiene é o sistema</h2>
<p>Cada dispositivo conectado é um computador com câmera, microfone ou acesso físico à sua rede — e a maioria roda firmware de fornecedor chinês com ciclo de atualização curto. A higiene defensável tem cinco camadas. <strong>Senhas únicas e fortes</strong> em tudo, sem exceção: o padrão "admin/admin" de fábrica é convite aberto, e reutilizar a senha do e-mail no hub transforma um vazamento alheio em invasão da sua casa. <strong>Dois fatores (2FA)</strong> onde o sistema oferece, especialmente em contas de nuvem e acesso remoto. <strong>Firmware atualizado</strong> como rotina: device esquecido sem patch é a porta dos fundos clássica dos relatórios de incidentes domésticos. <strong>Rede de IoT isolada</strong>, como visto na aula anterior — a webcam comprometida fica confinada na VLAN sem caminho até o notebook. E <strong>preferência estrutural por local</strong>: dispositivos Matter/Thread/Zigbee controláveis sem nuvem não dependem da saúde financeira de uma startup do outro lado do mundo para continuar acendendo a sua luz.</p>
<ol>
<li><strong>Senhas únicas e fortes em tudo:</strong> nada de "admin/admin" nem de repetir a senha do e-mail no hub — cada sistema, uma credencial única guardada em cofre.</li>
<li><strong>2FA onde existir:</strong> priorize nas contas de nuvem e no acesso remoto — é o cadeado que sobrevive ao vazamento de senha.</li>
<li><strong>Firmware como rotina:</strong> atualize hub, roteador e dispositivos; o esquecido é a porta dos fundos.</li>
<li><strong>Rede de IoT isolada:</strong> VLAN/guest separa a webcam do notebook — comprometimento fica contido.</li>
<li><strong>Prefira local:</strong> Matter/Thread/Zigbee sem nuvem obrigatória; desligue o que não usa (câmera de sala em modo permanente é espiã potencial).</li>
</ol>
<h2>Energia: a casa como usina</h2>
<p>Com geração própria, a casa inteligente muda de categoria: deixa de ser consumidora esperta e vira <strong>produtora que orquestra o próprio consumo</strong>. O solar fotovoltaico residencial brasileiro — país entre os de maior irradiação do mundo — opera sob a norma de geração distribuída da ANEEL: painéis geram CC, o inversor converte para CA sincronizada com a rede, o excedente é injetado e compensado em créditos de energia. Payback típico de quatro a seis anos em telhados regulares, variando com tarifa, enquadramento fiscal e consumo diurno. A automação entra no detalhe que multiplica o retorno: <strong>deslocar consumo para a janela solar</strong> (aquecedor de água, lava-louças, carregamento do carro elétrico, climatização preventiva da casa antes do pico), <strong>tarifa branca</strong> (energia barata fora do pico, cara no horário de ponta — a casa consome barato por regra, não por sorte) e <strong>bateria estacionária</strong> quando a tarifa ou a confiabilidade justificam, guardando o excedente do meio-dia para a noite. O veículo elétrico fecha o círculo com wallbox modo 3 (7,4–22 kW, circuito dedicado) ou modo 2 na tomada comum em emergência: a regra de ouro é carregar com a energia que o telhado está produzindo agora — o excedente que viraria crédito barato vira quilômetro rodado.</p>
<pre>SOLAR RESIDENCIAL (geracao distribuida ANEEL):
 Painel CC -&gt; inversor CA sincronizado -&gt; rede
 Excedente vira credito; payback tipico 4-6 anos
BRASIL: irradiacao entre as maiores do mundo

AUTOMAÇAO DE ENERGIA (onde mora o ganho):
 1 Deslocar consumo p/ janela solar
    (aquecedor, lava-loucas, pre-climatizar)
 2 Tarifa branca: consumir fora do pico POR REGRA
 3 Bateria: excedente do meio-dia p/ a noite
 4 Carro eletrico: wallbox modo 3 (7,4-22 kW)
    carregar com o EXCEDENTE que esta sobrando
"Nao e a bateria que paga a conta: e a regra
 que move o consumo para quando o sol paga"</pre>
<h2>Privacidade: o que a casa conta sobre você</h2>
<p>Automação coleta o mapa íntimo da rotina: quando acorda, quando sai, quando dorme, quais cômodos frequenta. Em arquitetura local, esse mapa fica na sua casa; em nuvem, fica no banco de dados de uma empresa que pode ser vendida, invadida ou requisitada. A defesa é a mesma da segurança, estendida ao dado: <strong>minimizar coleta</strong> (sensor de presença conta pessoas, não identifica rostos — prefira o primeiro quando basta), <strong>revisar permissões</strong> de assistentes e câmeras periodicamente (microfone sempre ligado em sala de reunião doméstica é decisão, não padrão), e <strong>preferir processamento local</strong> para o que é rotina privada. Privacidade em casa inteligente não é paranoia de especialista: é a diferença entre a sua agenda morando no seu Pi e morando no data center alheio.</p>
<pre>O QUE A CASA CONTA:
 quando acorda/sai/dorme, comodos, visitas,
 habitos de consumo (mapa intimo da rotina)

Defesa:
 Minimizar: presenca (conta) &gt; camera (identifica)
 Revisar permissoes periodicamente
 Processamento LOCAL p/ rotina privada
Pergunta-guia: "esse dado precisa sair de casa?"</pre>
<h2>Manutenção e evolução: a casa que dura</h2>
<p>Casa inteligente envelhece em silêncio: pilha de sensor que morre sem avisar, hub sem backup, atualização que muda um nome de entidade e quebra três automações no domingo de manhã. A manutenção que evita o colapso é simples e periódica. <strong>Baterias</strong>: painel dedicado de níveis de bateria com alerta aos 20% — o sensor "morto" silencioso é a falha clássica que destrói a confiança no sistema. <strong>Backup semanal do Home Assistant</strong> (configuração, dashboards e add-ons) guardado fora do hub: restore em trinta minutos salva o mês, e sem backup o domingo vira reconstrução do zero. <strong>Atualizações com método</strong>: leia notas, atualize hub e integrações com folga de agenda, nunca na véspera de viagem. E a <strong>escala incremental</strong>: comece com cinco dispositivos, aprenda os padrões, documente as regras como quem escreve manual da casa — casa inteligente madura é iteração com memória, não compra em lote.</p>
<pre>MANUTENÇAO QUE SUSTENTA:
 BATERIAS: painel com alerta &lt;20% (o sensor
   "morto" silencioso e a falha classica)
 BACKUP semanal do hub (config+addons) fora dele
   restore em 30 min salva o mes
 ATUALIZAR com metodo: notas lidas, folga de
   agenda, nunca na vespera de viagem
 ESCALA: 5 devices -&gt; aprender padroes -&gt; expandir
 (casa inteligente e iteracao, nao compra)</pre>
<div class="tip">⚠ SEGURANÇA REAL: nunca instale wallbox de veículo elétrico ou circuito de bateria/solar de alta potência como "tomada adaptada" — circuito dedicado dimensionado, DR/DPS corretos e instalação por eletricista habilitado (NR-10/NBR 5410). Bateria estacionária de lítio exige BMS, ventilação e instalação conforme norma do fabricante: fogo de bateria de lítio não se apaga com extintor comum e consome-se em minutos.</div>
<div class="tip">💡 Carreira: o integrador de automação residencial é o ofício em alta da década — instaladores certificados em Zigbee/Matter, projetistas de hotelaria inteligente e manutenção preditiva de condomínios disputam um mercado de retrofit (casas já construídas) gigante e mal atendido no Brasil. Quem domina rede + hub local + elétrica básica resume três profissões num ticket só.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva cinco automações completas (gatilho, condição, ação) para sua casa real cobrindo chegada, conforto, segurança, energia e luz natural, indicando protocolo e sensor de cada uma.</li>
<li>Faça a auditoria de segurança dos seus dispositivos atuais: senhas trocadas, 2FA ligado, firmware atualizado e rede de IoT isolada — liste o que falta e a ordem de correção em uma tarde.</li>
<li>Estime o payback de um sistema solar hipotético para seu consumo atual (tarifa, insolação da região, consumo diurno estimado) e crie três regras de deslocamento de consumo para a janela solar.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O panteão de automações resolve problemas concretos: geofencing de chegada/saída, conforto climático, segurança com corte de válvulas e luz natural automática.</li>
<li>Higiene de segurança é sistema: senhas únicas, 2FA, firmware atualizado, rede de IoT isolada e preferência por controle local sem nuvem.</li>
<li>Com solar, a casa vira usina: desloca consumo para a janela solar, explora tarifa branca, usa bateria com regra e carrega o carro com o excedente.</li>
<li>Privacidade se defende minimizando coleta e processando rotina localmente — o mapa dos seus hábitos não precisa morar fora de casa.</li>
<li>Manutenção periódica (baterias alertadas, backup semanal, atualizações com método) é o que separa sistema vivo de coleção de gadgets mortos.</li>
</ul>`
};
