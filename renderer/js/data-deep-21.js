/* Aulas completas (deep) — Drones, SEO, Tráfego Pago, Social Media, E-commerce, Nutrição, Carreira */
const DEEP_CONTENT_21 = {
'dron-1': `<p><strong>Nesta aula, você vai aprender como um drone voa de verdade, o que observar na compra do hardware e, principalmente, como operar dentro da regulamentação brasileira de ANAC e DECEA:</strong> categorias por peso, cadastro SISANT, altura máxima, linha de visada, distâncias de aeródromos e o protocolo seguro do primeiro voo.</p>
<h2>Como um drone voa: física simples, controle sofisticado</h2>
<p>Pense no drone como uma mesa voadora com quatro motores. Duas hélices giram em um sentido e as outras duas no sentido oposto; isso cancela o torque que faria o aparelho girar sozinho. Acelerando os quatro motores juntos, ele sobe. Acelerando mais os motores traseiros e inclinando o corpo para a frente, o ar é empurrado para trás e para baixo, e o drone avança. O mesmo princípio vale para os lados: inclinar lateralmente acelera um par de motores. Não há asas nem pás inclinadas como no helicóptero: há empuxo vetorizado pela inclinação do corpo inteiro.</p>
<p>O que mantém isso estável não é o piloto a cada milissegundo, e sim sensores. A unidade IMU (acelerômetros e giroscópios) percebe inclinação e rotação; o barômetro mede pressão e ajuda a manter altitude; o GPS fixa posição horizontal ao ar livre; sensores ópticos e de distância ajudam em voos baixos e internos. O controlador de voo ajusta milhares de vezes por segundo a rotação de cada motor. Por isso um drone moderno parece “inteligente”: a estabilidade básica é automática, e o piloto comanda intenções — subir, avançar, girar, parar.</p>
<pre>MAPA DOS MODOS DE VOO
GPS / GNSS (outdoor): mantém posição, resiste a
  vento moderado, permite return-to-home preciso
Optical flow / VPS (indoor ou baixo):
  usa câmera inferior para “ver” o chão;
  não depende de GPS, alcance limitado
Manual / Sport / Acrobático:
  resposta rápida, menos assistência;
  usado em FPV — exige treino em simulador
FPV: câmera em tempo real nos goggles;
  o piloto “pilota de dentro” da aeronave</pre>
<h2>Hardware: o que realmente importa na compra</h2>
<p>Marketing de drone adora megapixels, mas o profissional olha conjunto. <strong>Sensor maior</strong> capta mais luz e entrega imagem limpa com menos ruído, sobretudo ao entardecer. Um sensor de 1/1.3 pol. é um bom patamar em modelos compactos atuais, muito acima dos sensores minúsculos de brinquedo. <strong>Gimbal de três eixos</strong> é decisivo: ele desacopla mecanicamente a câmera dos solavancos do corpo e produz vídeo cinematográfico sem tremer. Sem gimbal, só resta estabilização digital, que corta a imagem e falha em movimento brusco.</p>
<p><strong>Autonomia</strong> de 25 a 45 minutos é o limite prático das baterias de lítio polímero em drones de consumo; vento, frio, peso extra e acelerações derrubam esse número. Por isso profissionais compram baterias extras e planejam a missão com reserva, nunca esperando zerar no ar. A <strong>transmissão de vídeo</strong> (famílias como O3/O4 da DJI) anuncia 10 a 20 km em condições ideais, sem obstáculos e com antenas bem posicionadas — na prática urbana ou com árvores e prédios, o alcance útil é bem menor. Resistência ao vento é expressa em níveis (ex.: nível 5, em torno de 30 km/h): acima disso, o drone gasta energia só para ficar parado e pode derivar.</p>
<pre>CHECKLIST DE COMPRA POR USO
Foto/vídeo casual: sensor maior + gimbal 3 eixos
  + 4K/60; RAW/D-Log se for editar cor
Mapeamento: câmera mecânica confiável,
  GPS/RTK se o modelo permitir, baterias extras
Inspeção: zoom óptico ou térmica (payload),
  sensores de obstáculo, tempo de voo real
Todo uso sério: return-to-home (RTH) por
  bateria baixa e perda de sinal, geofencing,
  hélices e peças de reposição disponíveis
  no Brasil, seguro avaliado antes do contrato</pre>
<h2>Regulamentação no Brasil: ANAC, DECEA e SISANT</h2>
<p>No Brasil, drone é aeronave, não brinquedo aéreo solto. A ANAC trata da aeronave e do operador (RBAC-E nº 94 e cadastro), enquanto o DECEA/Comando da Aeronáutica cuida do controle do espaço aéreo (ICA 100-40 e portais de consulta). As regras mudam e têm exceções por classe, finalidade e local; por isso a obrigação profissional é consultar as fontes oficiais atuais antes de cada operação, e não confiar em vídeo antigo. A lógica, porém, é estável: quanto maior e mais arriscado o voo, mais exigências.</p>
<pre>RESUMO REGULATÓRIO — VERIFIQUE SEMPRE O VIGENTE
Abaixo de 250 g: regras mais leves, mas NÃO
  libera voar sobre pessoas nem em área restrita
250 g até 25 kg: em geral, cadastro no SISANT
  e identificação da aeronave; operação
  recreativa/profissional conta com limites
Acima de 25 kg: certificação de aeronavegabilidade
  e exigências muito maiores (operação especial)
Teto usual: 120 m de altura sobre o terreno
 (400 ft), salvo autorização específica
VLOS: manter o drone em linha de visada
  visual direta; com observador quando exigido
Longe de aeródromos, hospitais, presídios,
  áreas militares e multidões; consulte o portal
  DECEA / aplicativo oficial antes de TODO voo
Comercial: cadastro/identificação conforme a
  classe, seguro quando exigido pelo cliente
  ou pela operação, e plano de voo documentado</pre>
<p>Três erros concentram a maioria das autuações: voar perto de aeroporto sem perceber a zona de restrição, sobrevoar pessoas e aglomerados, e perder a visada atrás de prédios ou árvores achando que “o sinal aguenta”. A tecnologia permite ver longe pelo vídeo, mas a regra clássica (VLOS) pede que o operador enxergue a aeronave. Em FPV recreativo ou profissional, observador e procedimentos aprovados entram na equação. Multas podem passar de R$ 5.000, com apreensão do equipamento e responsabilização por danos — sem falar no risco a aeronaves tripuladas, que é o motivo real da regra.</p>
<div class="tip">⚠ Alerta de regulamentação de drones: nunca decole sem checar no portal oficial do DECEA se o ponto é zona restrita, sem respeitar altura máxima, distância de aeródromos e proibição de sobrevoo de multidões. Drone abaixo de 250 g não é “livre de regra”, e cadastro SISANT, identificação e autorização dependem de peso, finalidade e local. Em dúvida, não voe: consulte ANAC/DECEA e documente a operação.</div>
<h2>Primeiro voo: protocolo que evita prejuízo</h2>
<ol>
<li><strong>Escolha o cenário:</strong> área aberta, sem pessoas, animais, veículos, redes elétricas e obstáculos; vento abaixo de cerca de 20 km/h para iniciantes e previsão checada nos próximos 30 minutos.</li>
<li><strong>Prepare o equipamento:</strong> baterias do drone e do controle carregadas, hélices firmes e sem trincas, cartão formatado, lentes limpas, firmware atualizado e calibração de IMU/bússola seguindo o aplicativo.</li>
<li><strong>Configure segurança:</strong> altura de retorno (RTH) acima dos obstáculos locais (ex.: 30 m em área com árvores), retorno automático por bateria baixa ativado e limites de distância coerentes com sua experiência.</li>
<li><strong>Comece baixo e perto:</strong> suba 5 a 10 m, teste cada comando por vez (subir, descer, girar, avançar, recuar) e aprenda quanto o drone “anda” depois do comando. Pousar com folga de bateria é habilidade, não covardia.</li>
<li><strong>Use simulador antes:</strong> DJI Flight Simulator, Liftoff, Velocidrone e similares treinam reflexos, orientação e emergência sem custo de hélice. Duas horas de simulador valem mais que dez decolagens nervosas.</li>
</ol>
<div class="tip">💡 Regulamentação é o filtro que separa profissional de amador: quem opera dentro das regras (cadastro, espaço aéreo consultado, seguro, plano de voo) consegue contrato; quem ignora, paga multa ou perde o drone. No primeiro mês, registre hora, local, vento e bateria de cada voo em um caderno: esse diário vira prova de experiência.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte uma tabela comparando três drones reais (peso, sensor, autonomia declarada, resistência ao vento, preço) e indique qual serve para vídeo casual, qual para mapeamento e por quê, sem copiar só o folder.</li>
<li>Escolha um ponto da sua cidade, consulte o portal oficial do DECEA para drones e escreva: pode voar ali? Até que altura? Há restrição de aeródromo no raio? Justifique com o que encontrar.</li>
<li>Faça um plano de primeiro voo de 20 minutos com checklist pré-voo, ponto de decolagem, altura de RTH, rota de fuga e critério objetivo para abortar (vento, bateria abaixo de X%, falha de GPS).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Drone multirotor voa inclinando o corpo e acelerando pares de hélices em sentidos opostos; IMU, barômetro e GPS estabilizam automaticamente.</li>
<li>Na compra, pesam mais sensor, gimbal de três eixos, autonomia real, transmissão confiável e recursos de segurança do que o número de megapixels isolado.</li>
<li>No Brasil, ANAC e DECEA regulam aeronave, operador e espaço aéreo; SISANT, altura de 120 m, VLOS e distanciamento de aeródromos são pontos centrais a confirmar sempre.</li>
<li>Primeiro voo seguro exige área aberta, pouco vento, calibração, RTH configurado e prática prévia em simulador.</li>
<li>Operar dentro da regra não é burocracia: é o que permite cobrar, assinar contrato e não colocar a segurança aérea em risco.</li>
</ul>`,
'seo-1': `<p><strong>Nesta aula, você vai aprender como o Google encontra, entende e ordena páginas, e como construir a fundação técnica e on-page que permite a qualquer site competir:</strong> crawl, indexação, ranking, Core Web Vitals, mobile-first, dados estruturados, títulos, metadescrições, headings, imagens e intenção de busca.</p>
<h2>O motor por trás de tudo: rastrear, indexar, ranquear</h2>
<p>SEO começa com uma cadeia de três etapas. No <strong>crawl</strong> (rastreamento), robôs seguem links e descobrem URLs novas ou alteradas. Na <strong>indexação</strong>, o Google processa o conteúdo, entende tema, idioma e estrutura e guarda a página no índice — como catalogar um livro pela capa, sumário e autoria. No <strong>ranking</strong>, para cada consulta ele ordena as páginas candidatas por relevância, qualidade e sinais de autoridade. Se uma etapa falha, as seguintes nem acontecem: página bloqueada por robots.txt não indexa; página indexada mas lenta e confusa não sobe.</p>
<p>A analogia certa é uma biblioteca infinita com um bibliotecário perfeccionista. Ele não “gosta” do seu site; ele quer entregar ao leitor a melhor resposta para a pergunta feita. Relevância é responder ao tema; qualidade é responder bem, com informação confiável e experiência de uso decente; autoridade é o restante do ecossistema indicando que você merece ser ouvido. SEO técnico garante que o bibliotecário consiga ler suas páginas. SEO de conteúdo garante que, ao ler, ele encontre a resposta que procura.</p>
<pre>FLUXO GOOGLE — ONDE CADA PROBLEMA MORA
1. CRAWL: robô descobre a URL (links, sitemap)
   Falha típica: site bloqueado, sem links internos,
   orçamento de crawl gasto em URLs inúteis
2. INDEX: Google entende e guarda a página
   Falha típica: noindex acidental, canonical errada,
   conteúdo duplicado, página só com JavaScript
3. RANK: ordena para cada busca
   Falha típica: resposta fraca, intenção errada,
   lentidão, falta de links e de autoridade
Diagnóstico: sempre confirme em qual etapa
  está o problema antes de “melhorar textos”</pre>
<h2>SEO técnico: a fundação invisível</h2>
<p><strong>Velocidade</strong> é medida pelos Core Web Vitals. <strong>LCP</strong> (Largest Contentful Paint) indica quando o maior elemento visível carrega: bom abaixo de 2,5 segundos. <strong>CLS</strong> (Cumulative Layout Shift) mede pulos de layout: bom abaixo de 0,1. <strong>INP</strong> (Interaction to Next Paint) mede a resposta à interação: bom abaixo de 200 ms. Não são “notinhas de prova”; são experiência real de quem abre no celular com rede mediana. Imagem pesada, fonte que empurra texto e script que trava o clique derrubam ranking e conversão juntos.</p>
<p><strong>Mobile-first</strong> significa que o Google indexa prioritariamente a versão móvel: layout responsivo não é opcional, é a versão oficial do seu site para o buscador. <strong>HTTPS</strong> virou padrão básico de confiança. Um <strong>sitemap.xml</strong> limpo lista as URLs importantes; <strong>robots.txt</strong> deve bloquear só o que não deve ser rastreado (áreas privadas, parâmetros inúteis), nunca o conteúdo que você quer vender. <strong>URLs legíveis</strong> como /seo/curso-completo ajudam humanos e sistemas a entender o tema, enquanto /p?id=4821 não diz nada. <strong>Canonical</strong> resolve duplicações (mesmo conteúdo em várias URLs, por exemplo com parâmetros de campanha) apontando a versão principal. <strong>Dados estruturados</strong> (schema.org) traduzem partes da página — produto, preço, avaliação, FAQ, artigo — para resultados enriquecidos na SERP, com estrelas, preço e trechos expandidos quando elegíveis.</p>
<pre>TABELA CORE WEB VITALS (METAS “BOAS”)
Métrica   O que mede              Meta boa
LCP       Carregamento visível    &lt; 2,5 s
CLS       Estabilidade visual     &lt; 0,1
INP       Resposta ao clique/toque &lt; 200 ms
Causa comum LCP alto: imagem hero pesada,
  servidor lento, recurso que bloqueia render
Causa comum CLS alto: imagem sem dimensão,
  fonte que troca e empurra o título, banner tardio
Causa comum INP alto: JavaScript pesado na thread,
  tarefa longa após o toque, excesso de scripts</pre>
<h2>SEO on-page: cada página com um trabalho claro</h2>
<p>O título (<strong>title</strong>) continua sendo um dos sinais on-page mais fortes e o texto que aparece em azul na SERP. Boa prática: 50 a 60 caracteres, termo principal no início quando fizer sentido natural e benefício ou diferencial claro. “SEO: curso completo do zero ao avançado” informa; “Curso Completo” sozinho não informa nada. A <strong>meta description</strong> (150 a 160 caracteres) não ranqueia diretamente, mas decide cliques: é o texto de venda que aparece sob o título, e um CTR maior reforça o resultado. Escreva-a como anúncio honesto, com a promessa que a página realmente cumpre.</p>
<p>O <strong>H1</strong> é o título visível da página — em geral, um por URL, refletindo exatamente a busca que ela atende. <strong>H2 e H3</strong> formam a hierarquia semântica: o Google lê essa árvore para entender quais são os tópicos e subtópicos. Um artigo com cinco H2 genéricos (“Introdução”, “Considerações”) desperdiça estrutura; subtítulos que são perguntas reais do usuário funcionam melhor. <strong>Imagens</strong> pedem nome de arquivo descritivo, texto alternativo (alt) útil para acessibilidade e contexto, compressão e formato moderno como WebP. <strong>Links internos</strong> são a assinatura de arquitetura: páginas relacionadas se reforçam, o usuário navega mais e a autoridade interna flui para onde você quer priorizar.</p>
<pre>MODELO DE ESTRUTURA ON-PAGE (1 PÁGINA)
Title (50-60c): termo principal + benefício
  Ex.: Curso de SEO Completo: do Zero ao Pro
Meta description (150-160c): promessa + prova
  Ex.: Aprenda técnica, conteúdo e links em
  aulas diretas. Comece grátis, sem enrolação.
H1: a promessa titulada da página (1 só)
H2: dúvidas/problema central (pergunta real)
  H3: detalhe, exemplo ou passo
H2: solução / método / passo a passo
H2: prova, FAQ e próximo passo (CTA)
Imagens: nome descritivo + alt + WebP
Links internos: 3-6 para páginas irmãs
  com texto âncora natural e variado</pre>
<h2>Intenção de busca: o conceito que mudou o SEO</h2>
<p>Palavra-chave é sintoma; <strong>intenção</strong> é o diagnóstico. Quem digita “como fazer X” quer aprender; quem digita “melhor X 2026” quer comparar antes de decidir; quem digita “comprar X” quer a oferta. Escrever uma página comercial para uma busca informacional (ou o contrário) é responder à pergunta errada com capricho. Antes de pesquisar volume, pergunte: que tipo de página domina a primeira página para esse termo hoje? Formato, profundidade, tipo de mídia e até tom devem espelhar essa intenção — e depois superar a execução dos concorrentes.</p>
<pre>INTENÇÃO x FORMATO DE PÁGINA
Informacional “como faz X” ....... guia/tutorial
Comercial “melhor X” ............. comparativo/ranking
Transacional “comprar X” ......... página de produto/oferta
Navegacional “site oficial X” .... homepage/página da marca
Local “X perto de mim” ........... página local + ficha da empresa
Regra: 1 página = 1 intenção dominante.
Misturar “como faz” com “comprar” na mesma
  URL gera canibalização e resposta morna.</pre>
<div class="tip">💡 Ferramentas: Google Search Console é obrigatório — é o Google falando diretamente com você sobre indexação, consultas e cliques. PageSpeed Insights e o relatório de experiência do Search Console medem Core Web Vitals na prática. Keyword Planner e Google Trends ajudam em demanda; Ahrefs/Semrush entram quando você precisa de análise profunda de concorrentes e links.</div>
<div class="tip">⚠ Alerta: SEO não aceita atalho estrutural. Esconder texto, bloquear o robô por engano, indexar páginas duplicadas de filtro ou comprar pacotes de “ranqueamento garantido” costumam gerar queda punitiva. Audite antes de produzir: velocidade, indexação e canônicas erradas fazem conteúdo excelente invisível.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Audite um site real no Search Console: liste páginas indexadas, excluídas e com erro; identifique uma correção técnica (noindex indevido, canonical errada, problema de cobertura) e priorize pela página mais valiosa.</li>
<li>Reescreva title, meta description e H1 de uma página existente seguindo os limites de caracteres e a intenção “melhor X” ou “como faz X”, justificando cada escolha em uma frase.</li>
<li>Meça LCP, CLS e INP de uma página no PageSpeed e proponha três correções concretas (imagem, fonte, script) ordenadas pelo impacto esperado.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O Google trabalha em três etapas — crawl, indexação e ranking — e falha em qualquer uma apaga o resultado das outras.</li>
<li>Core Web Vitals (LCP, CLS, INP), mobile-first, HTTPS, sitemap, canonical e dados estruturados formam a fundação técnica.</li>
<li>Title, meta description, H1 único, hierarquia H2/H3, imagens otimizadas e links internos organizam cada página como um caso com trabalho definido.</li>
<li>Intenção de busca manda no formato: informacional pede guia, comercial pede comparação, transacional pede oferta.</li>
<li>Search Console é a fonte primária de diagnóstico; ferramenta paga complementa, não substitui o canal oficial.</li>
</ul>`,
'dron-2': `<p><strong>Nesta aula, você vai aprender onde o drone vira negócio — agro com NDVI e pulverização, construção com ortomosaico e volumetria, inspeção industrial, mineração, meio ambiente e cinema FPV — e como transformar um voo em entrega técnica:</strong> planejamento de missão, sobreposição de imagens, processamento, análise e proposta comercial.</p>
<h2>Os mercados que pagam: problema, não passeio</h2>
<p>Cliente não compra “voo de drone”; compra uma decisão mais barata, rápida ou segura. No campo, NDVI (índice de vegetação baseado em luz visível e infravermelho próximo) revela vigor das plantas antes de o olho perceber: áreas stressadas aparecem diferentes no mapa e recebem tratamento localizado. Pulverização com drone substitui trator em talhões pequenos, terrenos inclinados ou culturas altas, com precisão cirúrgica e sem compactar solo. Contagem de plantas e análise térmica completam o ciclo agronômico.</p>
<p>Na construção, o ortomosaico atualiza a foto aérea da obra, a volumetria calcula terra movida e estoque de material, e o acompanhamento semanal permite ao dono fiscalizar avanço sem visitar o canteiro. Em inspeção, torres, linhas de transmissão, painéis solares, fachadas e chaminés são avaliados com câmera e termografia: custo frequentemente muito menor que rapel, guindaste ou andaime, e risco humano drasticamente reduzido. Mineração usa o drone para volume de pilhas e recuperação de áreas degradadas; meio ambiente e defesa, para fiscalização, busca e resgate. Em mídia, o drone virou a câmera que o cinema sempre quis: planos impossíveis, seguros e repetíveis.</p>
<pre>TABELA DE APLICAÇÃO x ENTREGÁVEL x VALOR
Agro NDVI ......... mapa de vigor + relatório
  por talhão: economiza insumo, salva área
Pulverização ...... aplicação localizada:
  menos produto, menos compactação de solo
Construção ........ ortomosaico + volumetria:
  medições semanais auditáveis da obra
Inspeção solar .... termografia: célula defeituosa
  aparece quente antes de virar prejuízo
Inspeção industrial: foto termográfica de torre,
  linha, fachada: 10x mais barato que rapel
Mineração/ambiente: volume de pilhas, mapa de
  degradação, evidência para fiscalização
Mídia/FPV ......... plano cinematográfico:
  o voo é a linguagem, não só o registro</pre>
<h2>Mapeamento fotogramétrico: a técnica em quatro tempos</h2>
<p>Planejar é voar no papel primeiro. A missão é desenhada com sobreposição frontal de 70% a 80% e lateral de 60% a 70% entre fotos vizinhas: é essa redundância que permite ao software “costurar” as imagens em 3D. Altitude define resolução espacial (GSD): a cerca de 100 m de altura, algo em torno de 3 cm por pixel é típico em câmera comum bem configurada; mais baixo, mais detalhe e mais fotos, mais tempo e mais processamento. Vento, trajetória em linhas conforme o terreno e pontos de controle no solo (GCPs) ou posicionamento RTK/PPK definem a acurácia.</p>
<p>Processar com Pix4D, DroneDeploy, WebODM (open source) ou equivalentes gera ortomosaico, modelo digital de elevação, nuvem de pontos e modelo 3D. Analisar é onde o cliente percebe valor: medir distâncias e áreas, calcular volumes, gerar curvas de nível, comparar evolução semanal e, no agro, interpretar NDVI por talhão. Entregar um pendrive de fotos sem essa camada de análise é vender voo; entregar mapa interpretado é vender serviço técnico com diária e recorrência.</p>
<pre>ROTEIRO DE MISSÃO DE MAPEAMENTO
1. BRIEFING: área, produto final, precisão
   exigida, prazo, restrições (altura, vizinhos,
   aeródromo) e quem assina o laudo
2. PLANEJAMENTO: polígono da área, sobreposição
   75% frontal / 65% lateral, altitude pelo GSD,
   pontos de controle ou fluxo RTK/PPK
3. VOO: checagem meteorológica, baterias,
   calibração no local, voo completo sem
   “atalhos” que furem a sobreposição
4. PROCESSAMENTO: alinhamento, densificação,
   ortomosaico, MDS/MDT, nuvem de pontos
5. ENTREGA: mapa + relatório com medidas,
   volumes ou NDVI, limitações e próximos passos</pre>
<h2>Cinema e FPV: quando o voo vira linguagem</h2>
<p>O FPV profissional inaugurou um estilo próprio: atravessar janelas, perseguir carros em movimento, mergulhar de um penhasco e revelar um cenário em um único plano-sequência. DJI FPV e sistemas analógicos/ digitais de corrida oferecem respostas e câmeras diferentes; o ponto comum é que a habilidade mora no dedo do piloto. Simulador obrigatório, hélices sobressalentes, bateria gerenciada e ensaios do trajeto por ângulos externos fazem parte do orçamento invisível de cada cena bonita. Sem treino, FPV real é crash certo — e, pior, risco a terceiros.</p>
<h2>Contrato, orçamento e segurança da operação</h2>
<p>Profissionalismo aparece antes da decolagem: proposta com escopo (área, produto final, prazo, revisões), preço por projeto ou diária, responsabilidade sobre autorizações e acesso ao local, critérios de remarcação por clima, uso de imagem, seguro e termo de entrega. Diárias de operador em agro e inspeção frequentemente ficam entre R$ 800 e R$ 3.000; mapeamento topográfico por projeto pode variar de R$ 3.000 a R$ 15.000 conforme área, precisão e produto. São faixas de referência de mercado, não tabela oficial: quem precifica soma deslocamento, baterias, processamento, seguro, imposto e margem.</p>
<pre>MODELO RESUMIDO DE PROPOSTA (ADAPTE COM ADVOGADO)
Objeto: levantamento aéreo de [área] com
  [ortomosaico/volumetria/NDVI/inspeção], em
  [local/data], produto final [arquivos/relatório]
Operador declara: cadastro/identificação
  da aeronave conforme a classe, consulta ao
  espaço aéreo, plano de voo e seguro [se houver]
Cliente declara: autorização de acesso, veracidade
  das informações do local, ponto de contato
Clima: voo remarcado sem custo se vento/chuva
  impedir a operação segura; remarcação por
  desistência do cliente segue regra escrita
Entrega e uso: prazos, formatos, revisões,
  direito de uso das imagens e limitações técnicas
Preço: [valor] = operação + processamento +
  relatório + deslocamento; pagamento [regra]</pre>
<div class="tip">💡 Entrada realista: comece com drone leve abaixo de 250 g, treine cerca de 20 horas em simulador, faça voos livres seguros e ofereça um primeiro mapeamento de sítio ou chácara conhecida. Um ortomosaico bem entregue vira portfólio; portfólio vira contrato; contrato bem documentado vira recorrência.</div>
<div class="tip">⚠ Alerta de regulamentação de drones: aplicação profissional não dispensa regra. Pulverização, inspeção sobre infraestrutura e voo sobre obra exigem consulta ao espaço aéreo, cadastro conforme a classe, equipe em terra quando aplicável, briefing com o cliente e plano de emergência. “Só uma fotinha rápida” sobre energia, rodovia ou multidão é exatamente a operação que gera multa e acidente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe uma missão de mapeamento para uma área de 10 hectares: defina altitude, sobreposição, produto final e quais medidas o cliente poderá extrair do resultado.</li>
<li>Escreva uma proposta de uma página para inspeção térmica de painéis solares de uma fazenda hipotética, com escopo, entregáveis, preço composto e critérios de remarcação por clima.</li>
<li>Monte um checklist de briefing de segurança para voo de inspeção em torre: zona de exclusão, vento máximo, observador, comunicação por rádio e plano se houver perda de sinal.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Agro (NDVI, pulverização, contagem), construção (ortomosaico, volumetria), inspeção e mineração pagam porque o drone decide com mapa, não com achismo.</li>
<li>Mapeamento sério exige sobreposição alta, GSD compatível com a precisão pedida e processamento que gera ortomosaico, elevação e nuvem de pontos.</li>
<li>FPV virou linguagem cinematográfica própria, mas depende de simulador, ensaio e disciplina de segurança.</li>
<li>Proposta profissional detalha escopo, autorizações, clima, entrega, uso de imagem e composição de preço.</li>
<li>O caminho de entrada combina drone leve, treino intenso, case real documentado e operação sempre dentro da regulamentação.</li>
</ul>`,
'seo-2': `<p><strong>Nesta aula, você vai aprender a transformar páginas soltas em autoridade temática:</strong> arquitetura pillar/cluster, topical authority, E-E-A-T e páginas YMYL, link building white hat, métricas que guiam decisão no Search Console e um plano prático de 90 dias com atualização de conteúdo.</p>
<h2>Pilar e cluster: o Google entende conjuntos</h2>
<p>Um site que tenta “falar de tudo” com artigos órfãos parece turista em todos os temas. A arquitetura que funciona inverte isso: uma <strong>pillar page</strong> é o guia definitivo do tema-mãe (“Guia completo de SEO”), e <strong>clusters</strong> são 10 a 20 artigos que aprofundam subtemas (“SEO técnico”, “Core Web Vitals”, “intenção de busca”). Cada cluster linka para o pilar com texto âncora natural e os clusters se conectam entre si quando o tema realmente conversa. O conjunto sobe porque o Google reconhece <strong>autoridade temática</strong>: profundidade e cobertura coerente valem mais que páginas isoladas e superficiais.</p>
<p>A regra de ouro é severa: <strong>uma página, uma intenção</strong>. Misturar “como fazer” com “comprar” na mesma URL gera canibalização — duas páginas disputando a mesma busca e nenhuma respondendo perfeitamente. Antes de escrever, pergunte qual versão da intenção aquela URL vai atender e ligue-a às vizinhas corretas. Estrutura é estratégia visível: o mapa de links internos mostra ao buscador e ao usuário onde está o conhecimento profundo.</p>
<pre>MAPA PILAR x CLUSTER (EXEMPLO DE TEMA)
PILAR: Guia Completo de SEO (intenção ampla)
  ↑ linka de todos os clusters
CLUSTER TÉCNICO
  - Core Web Vitals na prática
  - Sitemap, robots e canonical
  - Dados estruturados (schema)
CLUSTER CONTEÚDO
  - Intenção de busca
  - Title, meta e headings
  - Atualização de conteúdo antigo
CLUSTER AUTORIDADE
  - E-E-A-T e páginas YMYL
  - Digital PR e link building ético
Ligação: cluster → pilar (principal) e
  cluster → cluster quando o tema cruza</pre>
<h2>E-E-A-T: experiência, especialidade, autoridade e confiança</h2>
<p>O framework E-E-A-T, do guia de avaliadores de qualidade do Google, resume por que algumas páginas merecem confiança e outras não. <strong>Experience</strong> (experiência demonstrada), <strong>Expertise</strong> (conhecimento real), <strong>Authoritativeness</strong> (ser reconhecido como fonte) e <strong>Trustworthiness</strong> (confiança: transparência, contato, política clara, reviews honestas) são sinais cada vez mais centrais. Na prática: autoria visível com credenciais reais, fontes citadas, dados verificáveis, página “sobre” séria e informações de contato acessíveis. Conteúdo sem rosto, sem fonte e sem responsável pede para não ser confiado.</p>
<p>Em temas <strong>YMYL</strong> — Your Money, Your Life: saúde, finanças, direito, segurança e compras de impacto — a exigência dobra. Um artigo de saúde sem autor profissional, um comparativo financeiro sem metodologia ou uma recomendação jurídica copiada de IA sem revisão são riscos ao usuário e ao próprio site. Nesses nichos, demonstrar experiência prática, citar diretrizes oficiais e deixar revisão especializada explícita não é enfeite: é condição de entrada.</p>
<pre>CHECKLIST E-E-A-T POR PÁGINA (10 ITENS)
[ ] Autoria nomeada com credencial real
[ ] Data de publicação/atualização visível
[ ] Fontes primárias citadas (não só outros blogs)
[ ] Metodologia quando há comparação ou teste
[ ] Experiência demonstrada (foto, bastidor, dado)
[ ] Sobre, contato e política do site acessíveis
[ ] Erros corrigidos com nota de atualização
[ ] Afiliações/comercial transparentes
[ ] Especialista revisor em temas YMYL
[ ] Nenhuma afirmação técnica sem lastro verificável</pre>
<h2>Autoridade: links como votos, não como decoração</h2>
<p>Backlink continua sendo voto de confiança, mas voto ponderado: um link editorial de site relevante e confiável vale mais que cem links de diretório genérico. A forma sustentável de merecer links é produzir algo que outros queiram citar: estudo com dados próprios, ferramenta ou calculadora útil, guia definitivo, conjunto de exemplos reais. <strong>Digital PR</strong> transforma dados exclusivos em notícia e referência. <strong>Guest posts</strong> só fazem sentido em veículos que o seu cliente respeita; se o parceiro jamais seria seu cliente ou referência, a troca é spam disfarçado.</p>
<p>Comprar links, montar PBN (rede privada de sites) ou fazer troca em massa é exatamente o comportamento que o sistema anti-spam do Google, o SpamBrain, detecta. O prejuízo aparece como queda de posição, perda de tráfego e meses para recuperar confiança. Link building sério é lento porque reputação é lenta — e é justamente por isso que ela vale.</p>
<pre>PLANILHA DE MÉTRICAS SEO (FÓRMULAS ÚTEIS)
CTR = cliques ÷ impressões × 100
  Posição alta + CTR baixo = title/meta fracos
Posição média: acompanhar por cluster,
  não por keyword isolada (volatilidade engana)
Conversão orgânica = ações de valor ÷
  sessões orgânicas (lead, venda, cadastro)
Prioridade por página = (impressões × CTR atual)
  cruzado com potencial de CTR no topo (1-3)
Refresh score: página antiga com impressões
  caindo e posição 8-20 = candidata a atualizar</pre>
<h2>Métricas e estratégia de 90 dias</h2>
<p>No Search Console, acompanhe <strong>impressões e cliques</strong>, posição média por cluster, CTR e, sobretudo, <strong>conversão orgânica</strong>. Tráfego que não vira negócio é vaidade com gráfico bonito. Página na posição 3 com CTR de 2% provavelmente tem título e descrição fracos; página com muitas impressões e poucos cliques pode ter intenção casada errada. A ordem de ataque prioriza páginas com demanda real, posição próxima do topo e potencial comercial claro.</p>
<pre>PLANO DE 90 DIAS (MODELO ADAPTÁVEL)
Dias 1-30: FUNDACÃO
  Search Console, auditoria técnica, velocidade,
  arquitetura pilar/cluster, 10 conteúdos novos
Dias 31-60: PROFUNDIDADE
  Mais 15-20 conteúdos, 1 ativo linkável
  (calculadora/estudo/guia), autorias e fontes
Dias 61-90: AUTORIDADE E REFRESH
  Digital PR com dados, parcerias legítimas,
  atualização dos conteúdos antigos que caíram
Semana típica: 2 conteúdos, 1 refresh,
  monitoramento de CTR/posição por cluster
MODELO DE OUTREACH ÉTICO (RESUMO)
Assunto: dado útil para [tema] dos seus leitores
Corpo: quem você é, o dado/ferramenta em 3 linhas,
  link direto, liberdade total de uso com citação</pre>
<div class="tip">💡 Verdade incômoda: SEO é maratona de 6 a 12 meses para resultado consistente, mas é composto — conteúdo bom ranqueia e vende por anos. É o tráfego mais barato por clique que existe e o único que trabalha enquanto você dorme, desde que a fundação técnica esteja certa.</div>
<div class="tip">⚠ Alerta contra promessas milagrosas: ninguém garante posição 1, comprar link “seguro” não existe e ferramenta nova não substitui arquitetura e qualidade. Desconfie de quem vende ranking sem mostrar Search Console, método e histórico: em SEO, o curto prazo comprado vira penalidade longa.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe o mapa pillar/cluster de um tema à sua escolha com 1 pilar, 3 clusters e pelo menos 12 títulos de artigos, indicando a intenção de cada URL.</li>
<li>Audite uma página YMYL qualquer com o checklist E-E-A-T e reescreva o bloco de autoria/fontes que faltava, sem inventar credencial.</li>
<li>Crie a planilha de priorização de refresh: liste 10 páginas com impressões, posição média e CTR e escolha as três primeiras para atualizar, justificando com os números.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pillar page e clusters constroem autoridade temática mostrando cobertura profunda e coerente de um tema.</li>
<li>Uma página atende uma intenção dominante; misturar intenções gera canibalização e resposta morna.</li>
<li>E-E-A-T exige autoria, fontes, experiência demonstrada e transparência — dobrando a exigência em temas YMYL.</li>
<li>Links legítimos nascem de conteúdo citável e PR com dados; compra de link e PBN atraem penalidade do SpamBrain.</li>
<li>O plano de 90 dias combina técnica, produção, ativo linkável, PR e refresh, medido por impressões, CTR, posição por cluster e conversão.</li>
</ul>`,
'traf-1': `<p><strong>Nesta aula, você vai aprender a lógica econômica do tráfego pago nas duas grandes plataformas:</strong> como funciona o leilão no Meta Ads e no Google Ads, a estrutura campanha–conjunto–anúncio, públicos de núcleo, lookalike e remarketing, Search, PMax, Shopping e Demand Gen — e por que rastreamento de conversão é o alicerce de tudo.</p>
<h2>A lógica do leilão: qualidade vale desconto</h2>
<p>Em plataformas de anúncio você não compra só espaço; entra em um leilão repetido a cada impressão. A fórmula conceitual é lance multiplicado pela <strong>qualidade estimada do anúncio</strong> e pela <strong>taxa de conversão esperada</strong>. Um anúncio relevante, com criativo que prende atenção e página que converte, pode pagar menos por resultado do que um lance alto e mediano. Por isso o jogo não é apenas “gastar mais”: é melhorar criativo, público e oferta até o sistema entender que vale exibir você. É uma meritocracia algorítmica com viés comercial — e entender isso muda onde você investe tempo.</p>
<pre>FÓRMULA CONCEITUAL DO LEILÃO
Score = Lance × Qualidade do anúncio ×
        Taxa de conversão esperada
Resultado: relevância + conversão
  reduzem o custo por resultado
Erro clássico: subir lance para compensar
  criativo fraco = pagar caro pelo mediano
Leitura prática: CPM e CPA altos pedem
  primeiro diagnóstico de criativo/oferta</pre>
<h2>Meta Ads: objetivo manda, estrutura organiza</h2>
<p>Cada campanha escolhe <strong>um objetivo principal</strong>: reconhecimento, tráfego, engajamento, leads, apps ou vendas. O algoritmo otimiza para cumprir esse objetivo; pedir “vendas” com rastreamento de “clique” é pedir a coisa errada com budget certo. A hierarquia é <strong>campanha</strong> (objetivo e orçamento), <strong>conjunto</strong> (público, placements e orçamento por conjunto) e <strong>anúncio</strong> (criativo, copy e CTA). Misturar públicos com comportamentos muito diferentes no mesmo conjunto é como misturar amostras de laboratório: você nunca sabe o que funcionou.</p>
<p><strong>Público de núcleo</strong> nasce de interesses e comportamentos declarados. <strong>Lookalike</strong> modela usuários semelhantes aos seus melhores clientes — o “ouro” quando a base de compradores é limpa e suficiente. <strong>Remarketing</strong> atinge quem já visitou, interagiu ou abandonou; converte de 3 a 10 vezes mais porque a fricção já caiu. O <strong>Advantage+</strong> entrega com IA e público aberto: funciona bem quando conversões são confiáveis e criativos são fortes, porque, na prática, <strong>o criativo vira o direcionamento</strong>. Público amplo com anúncio ruim é só desperdício em escala.</p>
<pre>ESTRUTURA META ADS (MODELO LIMPO)
Campanha: OBJETIVO VENDAS (1 objetivo)
  Conjunto 1: PROSPECÇÃO ampla/Advantage+
    Anúncio A: vídeo UGC 0-3s gancho
    Anúncio B: estático com prova específica
    Anúncio C: depoimento com resultado
  Conjunto 2: LOOKALIKE compradores 1%
    Anúncio A/B (mesmos criativos vencedores)
  Conjunto 3: REMARKETING 180 dias
    Quem viu produto/adicionou ao carrinho
Budget: separar prospecção de remarketing;
  nunca deixar remarketing “comer” a verba toda</pre>
<h2>Google Ads: capturar intenção já existente</h2>
<p>No <strong>Search</strong>, o usuário pesquisa com intenção pronta. Keywords em correspondência exata, de frase e ampla têm níveis diferentes de controle; <strong>palavras negativas</strong> são o corte de prejuízo (“grátis” para quem vende produto pago, por exemplo). <strong>PMax (Performance Max)</strong> mistura busca, YouTube, Display, Gmail e Shopping com IA: exige feed de produtos, criativos e conversões bem configurados, senão a IA otimiza para o sinal errado. <strong>Shopping</strong> usa o catálogo do Merchant Center, e <strong>Demand Gen</strong> cria demanda em inventário visual para topo de funil. Google premia quem combina intenção de busca com página que responde exatamente àquela consulta.</p>
<pre>ESTRUTURA GOOGLE ADS (MODELO)
Search: grupos por intenção e palavra-chave
  + negativas revisadas toda semana
  Página de destino casa com o termo buscado
PMax: 1 campanha por objetivo/catálogo,
  com assets (título, imagem, vídeo) completos
Shopping: feed Merchant Center limpo,
  preço/estoque atualizados, título no padrão
  da busca (atributo + produto + diferencial)
Demand Gen: descoberta visual para topo
  de funil, criativo forte, sem esperar clique
  imediato como única métrica de valor</pre>
<h2>Conversões: sem rastreamento, sem otimização</h2>
<p>Sem medir, a campanha vira doação elegante para a plataforma. O alicerce é <strong>Pixel da Meta + tag do Google (idealmente via Google Tag Manager) + API de conversões</strong>, porque restrições de privacidade e o iOS14+ quebraram o rastreamento só por navegador. Eventos típicos formam o funil: <strong>ViewContent → AddToCart → InitiateCheckout → Purchase</strong>, sempre com valores reais quando houver venda. O algoritmo otimiza para o evento que você pede: peça compra, não clique; peça lead qualificado, não visita. Testar evento no modo de depuração antes de gastar é o básico que separa gestor de curioso.</p>
<pre>CHECKLIST DE RASTREAMENTO MÍNIMO
[ ] Pixel Meta instalado e disparando PageView
[ ] Eventos com valores: ViewContent,
    AddToCart, InitiateCheckout, Purchase/Lead
[ ] API de conversões (CAPI) ativa no servidor
[ ] Tag do Google via GTM, conversões importadas
[ ] Teste em tempo real sem duplicar eventos
[ ] Deduplicação: navegador + servidor sem
    contagem dupla (parâmetros de evento iguais)
[ ] Página de conversão separada do botão clicado
Regra: otimize para o evento de NEGÓCIO,
  nunca para a métrica mais fácil de inflar</pre>
<div class="tip">💡 Primeiros R$ 500 de teste bem usados: divida em 3 criativos × 2 públicos, deixe rodar perto de 7 dias sem mexer a cada hora (fase de aprendizado), mate o que tiver CTR abaixo de 1% ou CPA até o dobro da meta, e escale o vencedor em 20% a 30% a cada 2 a 3 dias, não de uma vez.</div>
<div class="tip">⚠ Alerta contra promessas milagrosas em tráfego: ninguém garante ROAS, “hack” de algoritmo ou conta que nunca cai. Ganho sustentável vem de criativo testado, oferta clara, rastreamento íntegro e matemática de margem. Quem promete milagre costuma esconder o custo por clique real — peça sempre CPA, ROAS e LTV na mesma tela.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe a estrutura completa de uma campanha Meta de vendas fictícia com prospecção, lookalike e remarketing separados, indicando objetivo, evento de otimização e budget de cada conjunto.</li>
<li>Monte a lista de palavras negativas inicial de uma campanha de busca para um produto pago, com pelo menos 15 termos de intenção incompatível.</li>
<li>Escreva o checklist de rastreamento para uma loja fictícia, da ViewContent à compra com valor, incluindo o teste de duplicidade navegador/servidor.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O leilão premia lance multiplicado por qualidade e conversão esperada: criativo e página ruins encarecem qualquer orçamento.</li>
<li>Meta Ads exige um objetivo por campanha e estrutura clara de campanha, conjunto e anúncio; lookalike e remarketing são alavancas centrais.</li>
<li>Google Ads captura intenção no Search, escala com PMax e Shopping e cria demanda com Demand Gen — sempre com negativas e feed limpos.</li>
<li>Pixel, tag via GTM e API de conversões formam o alicerce; o algoritmo otimiza exatamente o evento que você pede.</li>
<li>Teste inicial pequeno e disciplinado vence aposta alta e ansiosa: aprenda, mate o fraco, escale o vencedor aos poucos.</li>
</ul>`,
'traf-2': `<p><strong>Nesta aula, você vai aprender o que de fato move o resultado em mídia paga:</strong> por que o criativo responde por cerca de 70% do desempenho, anatomia de vídeo que para o scroll, fórmulas de copy, tabela de métricas CPM–ROAS–frequência, matemática de CAC/LTV e o ciclo semanal de otimização e escala.</p>
<h2>Criativo: 70% do resultado é o anúncio</h2>
<p>Com público cada vez mais automatizado por IA, o criativo virou o direcionamento. É ele que diz, em três segundos, para quem é, qual problema resolve e por que clicar. Formatos que funcionam em 2026 combinam autenticidade e prova: <strong>UGC</strong> (vídeo “caseiro” de pessoa real, o rei do feed), depoimento com resultado específico, demonstração do produto em poucos segundos, antes/depois (com cautela: políticas das plataformas restringem esse formato em nichos como saúde e estética) e imagem estática com texto forte, o formato subestimado que converte exatamente por ser legível em um piscar.</p>
<p>A anatomia do vídeo eficiente tem três blocos. Nos <strong>0 a 3 segundos</strong>, gancho visual ou falado: o problema na tela, uma afirmação específica ou um movimento que interrompe o dedo. De <strong>3 a 15 segundos</strong>, demonstração ou transformação sem enrolação. De <strong>15 a 30 segundos</strong>, prova e um único CTA. A legenda segue a mesma lógica: a primeira linha é o gancho, porque o resto vive escondido atrás do “ver mais”. Quem começa o vídeo explicando a empresa perde o leilão antes de o produto aparecer.</p>
<pre>ROTEIRO DE VÍDEO QUE PARA O SCROLL (30s)
0-3s GANCHO: problema na tela + frase específica
  Ex.: “Sua loja perde venda no checkout?”
3-15s DEMO: produto em uso real, resultado visível,
  sem logotipo dançando na tela
15-25s PROVA: número, depoimento curto, bastidor
25-30s CTA ÚNICO: “Teste por 7 dias” (um verbo)
Legenda: linha 1 = gancho; linha 2 = benefício;
  linha 3 = CTA. Hashtag não salva criativo fraco.
Teste: 3 ganchos × mesmo corpo = isola o gancho</pre>
<h2>Copy: fórmulas curtas, prova específica</h2>
<p><strong>AIDA</strong> organiza a sequência atenção–interesse–desejo–ação. <strong>PAS</strong> comprime em problema, agitação da dor e solução. Os <strong>4U</strong> (urgent, unique, ultra-specific, useful) lapidam títulos. Em qualquer fórmula, prova específica vence adjetivo vazio: “2.347 alunos” vale mais que “muitos alunos”; “em 30 dias” vale mais que “rápido”; “reduziu o tempo de fechamento de 6 para 2 dias” vale mais que “aumente suas vendas”. Número, prazo e nome do beneficiário transformam promessa em evidência — e evidência é o que o leilão premia com conversão esperada maior.</p>
<pre>BIBLIOTECA DE COPY (ADAPTE SEM COPIAR PROMESSA)
AIDA — Atenção: gancho do problema em 1 linha
  Interesse: mecanismo do produto em 1 frase
  Desejo: resultado + prova com número
  Ação: CTA único e sem custo de leitura
PAS — Problema nomeado; Agitação: custo real
  da dor; Solução: apresentação direta
4U — Título útil, único, ultraespecífico, urgente
  quando o prazo for verdadeiro (nunca invente)
Prova: [número] + [prazo] + [quem] &gt; “muitos”</pre>
<h2>Métricas que decidem: a mesa do dono</h2>
<p><strong>CPM</strong> (custo por mil impressões) alto — acima de R$ 30 em muitos contextos — denuncia criativo ou público fraco, ou saturação. <strong>CTR</strong> saudável costuma ficar na faixa de 1% a 2%; abaixo de 0,8%, o problema está quase sempre no gancho. <strong>CPC</strong> traduz o clique clicado; <strong>CPA</strong> (custo por aquisição) é a métrica do dono, a que entra no caixa. <strong>ROAS</strong> relaciona receita a gasto, e <strong>frequência</strong> acima de 3 a 4 indica saturação: a mesma pessoa vendo o mesmo anúncio repetido demais pede criativo novo. Analise sempre por anúncio, nunca só pela campanha agregada, onde um vencedor esconde três cadáveres.</p>
<pre>TABELA DE DIAGNÓSTICO RÁPIDO
CPM &gt; 30 ......... criativo/público fraco ou saturado
CTR &lt; 0,8% ....... gancho não para o scroll
CTR 1-2% ......... base saudável para testar oferta
CPC alto + CTR ok  página/oferta derruba conversão
CPA 2x a meta .... mate ou corrija criativo/página
Frequência &gt; 3-4  fadiga: troque gancho e imagem
ROAS &lt; break-even . pare, recalcule margem (abaixo)
ROAS &gt; 3x ........ candidato a escala gradual
Regra: 1 sintoma = 1 hipótese = 1 teste por vez</pre>
<h2>Otimização: ciclo semanal sem ansiedade</h2>
<ol>
<li>Analise CPA e ROAS <strong>por anúncio</strong> e mova budget dos piores para os melhores (o clássico 20% do investimento nos 20% melhores criativos).</li>
<li>Mate o que está claramente abaixo da meta depois de gasto mínimo comparável; duplicar o vencedor com novo gancho testa o elemento certo.</li>
<li>Produza 2 a 3 criativos novos por semana: fadiga é certeza, não hipótese, e criativo é estoque da campanha.</li>
<li>Escale verticalmente (mesmo anúncio, budget +20% a 30% por dia) ou horizontalmente (novos públicos e plataformas com o criativo já validado).</li>
<li>Reavalie oferta e página: às vezes o gargalo não é o anúncio, e sim preço, frete, prova ou velocidade do checkout.</li>
</ol>
<h2>Orçamento: a matemática que permite escalar</h2>
<p>A pergunta “quanto posso pagar por cliente?” se responde com o <strong>LTV</strong> (valor do cliente no tempo). Regra prática conservadora: <strong>CAC máximo = LTV ÷ 3</strong>, ajustada pela margem real. Se um produto gera R$ 900 por ano e o cliente fica em média 2 anos, o LTV é R$ 1.800 e o CAC máximo prudente ronda R$ 600. Com CPA atual de R$ 400, há espaço saudável para escalar; com CPA de R$ 700, crescer é queimar caixa com comemoração. ROAS de break-even também nasce da margem: se a margem de contribuição é 40%, vender gastando mais que 40% da receita em mídia é prejuízo aritmético, por mais bonito que o gráfico pareça.</p>
<pre>PLANILHA CAC / LTV / ROAS (EXEMPLO NUMÉRICO)
Ticket médio: R$ 250    Margem contribuição: 45%
Compras/ano/cliente: 2  Anos de vínculo: 2
LTV (receita) = 250 × 2 × 2 = R$ 1.000
LTV (margem)  = 1.000 × 45% = R$ 450
CAC máximo prudente (LTV receita ÷ 3) ≈ R$ 333
Break-even de mídia = margem = 45% da receita
  → ROAS mínimo ≈ 1 ÷ 0,45 = 2,2x
CPA atual R$ 220 = saudável (abaixo do teto)
CPA atual R$ 400 = acima do teto: corrigir antes
ROAS = receita de mídia ÷ gasto de mídia
CAC = gasto total ÷ clientes novos no período</pre>
<div class="tip">💡 Carreira em tráfego: gestor certificado (Meta Blueprint e Google Skillshop, gratuitos) cobra tipicamente R$ 1.500 a R$ 5.000 por mês e por conta, mais variável por resultado. O mercado não carece de quem aperta botão; carece de quem domina criativo e planilha ao mesmo tempo — essa combinação é o profissional raro.</div>
<div class="tip">⚠ Alerta contra promessas milagrosas em tráfego e social: “ROAS garantido”, “dobre em 7 dias” e “hack secreto” são marketing de quem vende curso, não de quem opera conta. Exija sempre a tríade CPA, ROAS e margem na mesma conversa, e desconfie de captura de tela sem período, gasto e moeda comparáveis.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva três anúncios para o mesmo produto usando AIDA, PAS e 4U, cada um com prova específica (número + prazo) e um único CTA.</li>
<li>Calcule o CAC máximo e o ROAS de break-even de um negócio com ticket de R$ 180, 3 compras ao ano, 1,5 ano de vínculo e margem de 35%, e decida se um CPA de R$ 160 é saudável.</li>
<li>Monte o ciclo de otimização de uma semana solicitando relatórios por anúncio, com regra escrita de corte, duplicação e escala.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Com público automatizado, criativo é direcionamento: gancho em 3 segundos decide o leilão.</li>
<li>Vídeo eficiente combina gancho, demonstração, prova e CTA único; copy usa AIDA, PAS e 4U com números específicos.</li>
<li>CPM, CTR, CPC, CPA, ROAS e frequência formam a mesa de diagnóstico lida por anúncio.</li>
<li>Otimização é ciclo semanal: corte o fraco, duplique o vencedor com variação, renove estoque de criativos.</li>
<li>CAC máximo nasce do LTV e da margem; escalar sem essa conta é prejuízo bem maquiado.</li>
</ul>`,
'smed-1': `<p><strong>Nesta aula, você vai aprender social media como profissão de estratégia, e não como função de “postar bonito”:</strong> os quatro passos (audiência, mensagem, canais e métricas), construção de persona com dados, pilares de conteúdo e tom de voz, calendário editorial sustentável, reciclagem de ideias e copy de gancho para os três primeiros segundos.</p>
<h2>O que é social media de verdade</h2>
<p>Social media profissional é estratégia aplicada a redes sociais: definir público, mensagem, canais, ritmo de produção e métricas — e executar com consistência até virar ativo comercial. A diferença de preço entre o “postador de posts” e o estrategista não é capricho de mercado: um entrega arte; o outro entrega audiência qualificada, conversa que vira demanda e relatório que orienta decisão. Empresas pagam 3 a 5 vezes mais pelo segundo porque ele responde à pergunta que importa — o que esse conteúdo faz pelo negócio?</p>
<p>Pense no perfil como uma loja em uma avenida movimentada. Vitrine bonita atrai olhar, mas quem vende é a combinação de localização certa (canal), proposta clara (mensagem), fluxo constante (ritmo) e caixa registrado (métricas). Sem estratégia, o feed vira coleção de artes desconexas disputando atenção com todo mundo e convertendo ninguém.</p>
<pre>OS 4 PASSOS DA ESTRATÉGIA (ORDEM IMPORTA)
1. AUDIÊNCIA: quem é, onde está, qual dor resolve
   Persona com dados (clientes reais, pesquisa),
   nunca achismo com nome inventado e foto de banco
2. MENSAGEM: 3 pilares de conteúdo + tom de voz
   O que a marca defende, ensina e entretém
3. CANAIS: onde a audiência já está
   Nem toda marca precisa de TikTok; B2B pede
   LinkedIn, visual pede Instagram, profundidade
   pede YouTube, descoberta pede TikTok/Shorts
4. MÉTRICAS: o que é sucesso neste objetivo
   Alcance, engajamento, leads ou vendas —
   combinar com o negócio antes do primeiro post</pre>
<h2>Persona e pilares: o mapa antes do conteúdo</h2>
<p><strong>Persona</strong> boa nasce de evidência: clientes atuais, entrevistas, perguntas frequentes do atendimento, dados de busca e comportamento no perfil. Nome e idade são o menos importante; pesam rotina, vocabulário, objeções, onde consome conteúdo e o que já tentou antes. <strong>Pilares de conteúdo</strong> organizam a mensagem em três territórios que a marca pode sustentar por meses: por exemplo, em uma clínica odontológica, “prevenção sem medo”, “antes e depois real” (dentro das regras do setor) e “bastidor humano do consultório”. <strong>Tom de voz</strong> fecha o sistema: formal ou irreverente, técnico ou acessível, institucional ou próximo — uma pessoa consegue reconhecer a marca mesmo sem ler o nome.</p>
<pre>TEMPLATE DE PERSONA + PILARES
Persona: [nome fictício], [idade/faixa], [cidade]
Trabalho/rotina: ..................................
Dor principal (na linguagem dela): ..............
O que já tentou e por que falhou: ...............
Onde está: Instagram/TikTok/LinkedIn/YouTube
Objeção nº 1: ....................................
Desejo em 1 frase: ..............................
Pilar 1 EDUCAR: ..................................
Pilar 2 CONECTAR: .................................
Pilar 3 CONVERTER (oferta com contexto): .........
Tom de voz: [sério/irreverente] porque ..........
Proibido na marca: [promessa, tom, tema] ........</pre>
<h2>Calendário editorial: consistência vence intensidade</h2>
<p>Ritmo sustentável vale mais que maratona de duas semanas. Referências honestas: Instagram com 3 a 5 posts de feed por semana mais stories; TikTok com 1 a 2 vídeos por dia quando o volume é a estratégia de descoberta; LinkedIn com 2 a 3 por semana; YouTube com 1 longo por semana mais cortes. A distribuição clássica <strong>70% valor, 20% conexão, 10% oferta</strong> impede o feed de virar vitrine de promoção e mantém a audiência alimentada por utilidade e identificação. E cada ideia de ouro deve ser reciclada: vira carrossel, reels, story, thread e item de newsletter, com gancho adaptado a cada formato.</p>
<pre>CALENDÁRIO DE 2 SEMANAS (MODELO INSTAGRAM)
Seg: Reels educativo (pilar 1) + story enquete
Ter: Carrossel passo a passo (pilar 1)
Qua: Bastidor humano (pilar 2) + story caixinha
Qui: Reels depoimento/prova (pilar 2)
Sex: Post de oferta contextual (pilar 3, 10%)
Sáb: Reciclagem viral do nicho (remake útil)
Dom: Planejamento + stories de rotina/leitura
Regras: 2-4 semanas de antecedência; slots
  fixos para datas do nicho e respostas rápidas;
  lote de produção evita postagem improvisada</pre>
<h2>Copy e gancho: os três primeiros segundos decidem</h2>
<p>O scroll é implacável: as três primeiras linhas ou segundos filtram quem continua. Ganchos que funcionam nomeiam um segredo útil (“Ninguém te conta isso sobre [tema]”), um teste pessoal (“Eu testei [X] por 30 dias e…”), um erro comum (“3 erros que [público] comete em [situação]”), um resultado sem o sacrifício tradicional, ou uma pergunta que incomoda e exige resposta mental. O gancho não pode ser mentira: ele é a promessa do primeiro parágrafo, e o restante precisa entregar exatamente aquilo.</p>
<pre>BIBLIOTECA DE GANCHOS (PREENCHA COM SEU NICHO)
“Ninguém te conta isso sobre [tema]”
“Eu testei [solução] por 30 dias: o resultado”
“3 erros que [persona] comete em [ocasiao]”
“O [resultado desejado] que [persona] quer
  sem [sacrifício comum]”
“Pare de [hábito] se você quer [resultado]”
“Se você [dor], leia isto antes de [decisão]”
Gancho bom = específico + verificável no conteúdo</pre>
<h2>Ferramentas e produção semanal profissional</h2>
<p>O profissional trabalha com sistema, não com inspiração diária. <strong>Agendamento</strong> no Meta Business Suite (gratuito), Later ou Buffer; <strong>criação</strong> no Canva e edição de vídeo no CapCut; <strong>análise</strong> nos insights nativos complementados por Metricool ou Iconosquare; <strong>organização</strong> em Notion ou Trello, onde o calendário é sagrado. Lote de produção semanal (roteiro, gravação, edição) reduz custo por conteúdo e sobra tempo para o que algoritmo não faz: conversar, colaborar e responder rapidamente.</p>
<div class="tip">💡 Exercício que vira portfólio: escolha um negócio local real e monte o plano completo dele — persona, três pilares, calendário de duas semanas e cinco posts prontos com gancho e CTA. Esse documento é a sua amostra de trabalho e, ao mesmo tempo, o plano que você pode vender.</div>
<div class="tip">⚠ Alerta contra promessas milagrosas em social: viralizar não é estratégia, comprar seguidor não é audiência e “post todo dia” sem pilar é ruído. Quem garante crescimento explosivo em 30 dias está vendendo sorte; profissional promete processo, constância e relatório honesto de aprendizado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Construa uma persona com dados de um negócio real (entrevista, comentários ou atendimento) e defina seus três pilares e tom de voz em uma página.</li>
<li>Monte um calendário de duas semanas na proporção 70/20/10, incluindo reciclagem de uma mesma ideia em três formatos diferentes.</li>
<li>Escreva dez ganchos para o mesmo tema usando seis modelos da biblioteca, marcando quais são verificáveis no conteúdo que você entregaria.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Social media profissional é estratégia: audiência, mensagem, canais e métricas definidas antes do primeiro post.</li>
<li>Persona nasce de dados reais; pilares e tom de voz organizam meses de conteúdo reconhecível.</li>
<li>Calendário sustentável (70% valor, 20% conexão, 10% oferta) com reciclagem vence intensidade passageira.</li>
<li>Gancho específico nos três primeiros segundos decide o scroll — e precisa ser cumprido pelo conteúdo.</li>
<li>Ferramentas de agendamento, criação e análise transformam produção em sistema semanal repetível.</li>
</ul>`,
'smed-2': `<p><strong>Nesta aula, você vai aprender como cada plataforma distribui conteúdo, como gerar engajamento humano real e quais métricas colocam você no painel do profissional:</strong> salvamentos no Instagram, retenção no TikTok, comentários no LinkedIn e CTR/retenção no YouTube, gestão de crise, construção de comunidade e precificação de carreira em social media.</p>
<h2>O algoritmo: o que cada plataforma quer de você</h2>
<p>Toda plataforma otimiza duas coisas: <strong>tempo de permanência</strong> e interação relevante. No Instagram, salvamentos e compartilhamentos sinalizam utilidade — conteúdo para guardar e enviar viaja. No TikTok, retenção (assistir até o fim) e rewatches mandam, e os três primeiros segundos são o jogo inteiro. No LinkedIn, comentários qualificados geram discussão, e discussão distribui mais que like. No YouTube, CTR da thumbnail e retenção durante o vídeo decidem a próxima recomendação. A regra universal é simples de enunciar e difícil de executar: conteúdo que faz a pessoa agir — salvar, comentar, compartilhar, assistir de novo — recebe distribuição.</p>
<pre>MAPA ALGORITMO x SINAL FORTE x FORMATO
Instagram: salvamento + compartilhamento
  Formato: carrossel útil, reels com salvar
TikTok: retenção + rewatch (3s iniciais)
  Formato: gancho imediato, loop, série
LinkedIn: comentário substancial
  Formato: texto com opinião, caso, pergunta real
YouTube: CTR da thumb + retenção
  Formato: título promissor cumprido no vídeo
Stories/DM: resposta e conversa 1 a 1
  Formato: bastidor, enquete, atendimento rápido</pre>
<h2>Engajamento real: a parte humana que o algoritmo lê</h2>
<p>Responda todos os comentários na <strong>primeira hora</strong>: essa janela inicial concentra sinal e conversa. Perguntas de verdade — que exigem frase, não só emoji — geram threads que o sistema lê como comunidade. Colaborações multiplicam alcance qualificado: collab post, live com outro perfil do nicho, dueto ou stitch bem executados. E a <strong>DM</strong> é o canal mais subestimado: conversa um a um vira cliente porque reduz fricção, tira dúvida e cria confiança em linguagem natural. Comunidade (grupo, comentários fixados, rituais semanais) retém porque pertencimento pesa mais que novidade.</p>
<pre>ROTINA DE ENGAJAMENTO (60-90 MIN/DIA)
Primeira hora pós-post: responder comentários
  com pergunta de retorno, nunca só “obrigado”
Stories: 1 enquete/caixinha que gera resposta real
DM: objetivo de conversas iniciadas por semana,
  com roteiro de atendimento e sem spam
Colaboração: 1 ação/semana (collab, live, dueto)
Comunidade: ritual fixo (tema da semana,
  destaque de seguidores, bastidor ao vivo)
Checklist: responder, perguntar, colaborar,
  conversar, reconhecer — nessa ordem de esforço</pre>
<h2>Métricas: o painel que decide o próximo post</h2>
<p><strong>Alcance</strong> conta quantas pessoas viram; <strong>engajamento</strong> (curtidas + comentários + compartilhamentos + salvamentos divididos pelo alcance) na faixa de 1% a 5% já é saudável para muitas contas, e acima de 7% costuma marcar viral de nicho. <strong>Crescimento</strong> deve ser lido com ceticismo: mil seguidores errados valem zero, porque audiência errada derruba taxa de resposta e confunde o algoritmo do perfil. <strong>Clique, lead e venda</strong> são as métricas de negócio. No vídeo, a <strong>curva de retenção</strong> mostra exatamente onde a audiência caiu; o próximo roteiro corta aquilo.</p>
<pre>PLANILHA DE MÉTRICAS SEMANAL (FÓRMULAS)
Engajamento % = (curtidas+comentários+
  compartilhamentos+salvamentos) ÷ alcance × 100
  1-5% saudável; &gt; 7% viral de nicho (investigue)
Crescimento/semana = seguidores novos −
  perdidos; cruze com leads, não só com o número
Retenção 3s / 50% / fim: onde a curva despenca
  é onde seu gancho ou ritmo falhou
CTR de perfil/link = cliques ÷ visualizações
Leads por conteúdo = conversão por post/tema;
  o tema que gera lead vira série editorial
Meta: relatório semanal de 1 página com
  3 aprendizados e 3 testes da próxima semana</pre>
<h2>Crise, marca e palavra final sobre carreira</h2>
<p>Comentário negativo pede fato, calma e velocidade. Se houver erro real, reconheça e corrija publicamente: crise bem resolvida cria mais lealdade que elogio fácil. Nunca apague crítica construtiva — apagar destrói confiança e ainda gera print. Trend só entra se o nicho permitir tom; marca séria em trend de palhaçada paga com reputação. E há o fechamento comercial: social media júnior sustenta R$ 1.500 a R$ 3.000 por mês com 1 a 2 contas; pleno e estrategista, R$ 3.000 a R$ 8.000 com estratégia, execução e relatório; especialistas em vídeo, tráfego ou comunidade chegam a R$ 5.000 a R$ 15.000. O combo raro — social media + vídeo (CapCut/Reels) + dados — é o profissional que o mercado disputa.</p>
<div class="tip">💡 Porta de entrada comprovada: gerencie as redes do seu próprio projeto por 90 dias com relatório semanal de uma página. Case com números reais (crescimento qualificado, engajamento, leads gerados) vale mais que qualquer certificado na hora de fechar o primeiro cliente.</div>
<div class="tip">⚠ Alerta contra promessas milagrosas em social: seguidores comprados, engajamento de fazenda de curtidas e “viral garantido” destroem a leitura do algoritmo e a prova social da marca. Se um fornecedor promete número bonito sem mostrar origem, retenção e conversão, ele está vendendo maquiagem de painel.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Para uma conta real, calcule engajamento % das últimas dez postagens e compare com a faixa saudável, indicando quais formatos performam melhor.</li>
<li>Escreva um playbook de crise de uma página: como responder elogio, crítica construtiva, erro factual e ataque em até 30 minutos.</li>
<li>Monte três pacotes de serviço de social media (júnior, pleno, especialista) com entregáveis, frequência de relatório e preço à altura do mercado descrito.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cada plataforma distribui por sinais próprios: salvamento e compartilhamento, retenção, comentário qualificado, CTR e retenção.</li>
<li>Engajamento real nasce de resposta rápida, perguntas verdadeiras, colaboração, DM ativa e comunidade com ritual.</li>
<li>O painel profissional cruza alcance, engajamento %, crescimento qualificado, retenção e conversão — vaidade isolada não decide.</li>
<li>Crise se responde com fato e correção pública; apagar crítica construtiva custa confiança.</li>
<li>Carreira cresce quando social media vira estratégia, vídeo e dados — e o case com números fecha cliente.</li>
</ul>`,
'ecom-1': `<p><strong>Nesta aula, você vai aprender os modelos de negócio do comércio eletrônico brasileiro e como montar a loja certa para cada um:</strong> estoque próprio, dropshipping, print on demand, marketplace e canal próprio; plataformas como Nuvemshop, Shopify e WooCommerce; anatomia da página de produto, fotografia e checkout que converte com Pix.</p>
<h2>Modelos de negócio: margem, risco e quem é o dono do cliente</h2>
<p>Todo e-commerce é uma escolha entre margem, risco e controle. <strong>Estoque próprio</strong> entrega margem maior e experiência controlada, mas imobiliza capital e sofre obsolescência. <strong>Dropshipping</strong> vende sem estoque porque o fornecedor envia direto: margem menor e dor real em prazo, qualidade e devolução — o cliente culpa a sua loja, não o fornecedor invisível. <strong>Print on demand</strong> imprime sob demanda (camisetas, canecas): risco quase zero, e o ativo é o design. <strong>Marketplace</strong> (Shopee, Mercado Livre, Amazon) entrega tráfego pronto em troca de comissão frequentemente entre 12% e 20%, com marca própria limitada. <strong>Canal próprio</strong> (loja em Shopify, Nuvemshop ou WooCommerce) devolve margem cheia, dados do cliente e marca — e devolve também o problema do tráfego, que passa a ser seu.</p>
<p>A estratégia madura combina canais com papéis distintos: marketplace para gerar caixa e volume com tráfego emprestado, canal próprio para construir marca, dados e LTV (valor do cliente no tempo). Depender de um único canal é alavanca e fragilidade ao mesmo tempo: mudou a regra do marketplace, mudou o seu negócio inteiro.</p>
<pre>TABELA MODELOS: MARGEM x RISCO x CONTROLE
Estoque próprio: margem alta | risco de capital
  parado/obsolescência | controle total da entrega
Dropshipping: margem menor | risco em prazo,
  qualidade e troca | controle baixo da operação
Print on demand: risco mínimo | margem por peça
  menor | design é o ativo, produção terceirizada
Marketplace: tráfego pronto | comissão 12-20%,
  pouca marca | visibilidade alugada
Canal próprio: margem cheia, dados do cliente
  (o ativo real) | tráfego é responsabilidade sua</pre>
<h2>Plataformas no Brasil: comece simples, escale com sistema</h2>
<p><strong>Nuvemshop</strong> é a porta nacional de melhor custo-benefício para começar: simples, Pix em reais integrado, estrutura pronta para vender. <strong>Shopify</strong> é a plataforma global robusta, com ecossistema de apps enorme e custo que cresce com a operação. <strong>WooCommerce</strong> dá controle total sobre WordPress — e transfere a você o papel de TI: plugins, segurança, performance e atualização. Para <strong>infoprodutos</strong>, plataformas como Kiwify, Cakto e Yampi resolvem checkout, entrega digital e afiliação. Quando crescer, integradores como AnyMarket e Bling passam a orquestrar estoque e pedidos entre loja própria e marketplaces.</p>
<pre>MATRIZ DE PLATAFORMA POR MOMENTO
Começando agora: Nuvemshop (simplicidade + Pix)
Escala global/apps: Shopify (robustez, custo maior)
Controle absoluto/conteúdo: WooCommerce
  (você vira o TI: segurança e performance)
Infoproduto: Kiwify/Cakto/Yampi
Marketplaces + loja própria: integrador
  (AnyMarket/Bling: estoque único, pedido único)
Critério de troca: custo total por pedido,
  não mensalidade isolada (apps e taxas contam)</pre>
<h2>Anatomia da página que converte (e do checkout que salva)</h2>
<p>Acima da dobra, três decisões rápidas: <strong>foto profissional</strong> com fundo limpo e escala humana, <strong>preço</strong> sem susto e <strong>chamada para ação</strong> visível. No corpo, descrição por <strong>benefício</strong>, não por ficha técnica: “mantém a bebida quente por 12 horas” vende mais que “aço inoxidável 500 ml” — embora a especificação deva aparecer para quem compara. Prova social com avaliação e foto de cliente reduz risco percebido; FAQ responde às cinco objeções reais levantadas no atendimento; garantia e política de troca claras transformam medo em clique.</p>
<p>O <strong>checkout</strong> é onde morre a maior parte das vendas possíveis (abandono frequentemente perto de 70%). Poucos campos (e-mail e entrega enxutos), <strong>Pix</strong> em destaque — o Brasil paga Pix, que costuma responder por 40% a 60% das conversões em lojas bem montadas —, cartão e boleto como alternativas, frete transparente <strong>antes</strong> do pagamento (surpresa no fim gera abandono certo) e selos de segurança visíveis completam o básico. Cada campo extra é uma pequena taxa de desistência cobrada em silêncio.</p>
<pre>CHECKLIST DE PÁGINA DE PRODUTO QUE VENDE
[ ] Foto principal com escala e fundo limpo
[ ] Título com produto + benefício principal
[ ] Preço, parcelamento e Pix em destaque
[ ] Descrição por benefício + especificação curta
[ ] Prova social com foto e nota visíveis
[ ] FAQ com as 5 objeções reais do atendimento
[ ] Garantia, prazo e troca escritos sem letra miúda
[ ] CTA com verbo claro e estoque/prazo honestos
CHECKOUT: campos mínimos, Pix primeiro,
  frete calculado cedo, sem cadastro forçado
  desnecessário, suporte visível em caso de erro</pre>
<h2>Fotografia, validação e o erro de estocar antes da hora</h2>
<p>Fonte de luz natural difusa (uma janela basta) ou softbox, fundo branco ou neutro e <strong>5 a 8 fotos</strong> por produto: frente, verso, detalhe, escala com objeto conhecido, uso real e embalagem. Um vídeo curto de 15 a 30 segundos girando o produto e mostrando o uso converte mais que foto estática porque responde à pergunta “como isso é na mão?”. E a validação vem antes do estoque: monte uma página, invista um valor pequeno em tráfego segmentado e observe se o custo por aquisição fecha na margem. Se não fechar, mude produto ou ângulo antes de comprar volume — estoque é aposta; página testada é evidência.</p>
<div class="tip">💡 Validação antes de estoque: uma página bem feita com R$ 50 de tráfego dirigido ensina mais que um mês de especulação. Se o CPA (custo por aquisição) fecha dentro da margem, monte a loja completa; se não fecha, o ajuste é em produto, preço ou comunicação — não na quantidade comprada.</div>
<div class="tip">⚠ Alerta: dropshipping vendido como “renda sem trabalhar” esconde prazo longo, qualidade variável e devolução cara. Sem fornecedor auditado, rastreio honesto e política de troca simples, o barato vira chargeback (estorno) e avaliação destruída. Promessa milagrosa de e-commerce costuma ignorar frete, imposto e atendimento.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Compare estoque próprio, dropshipping e canal próprio para um produto fictício em uma tabela de margem estimada, risco e investimento inicial.</li>
<li>Escolha uma plataforma para uma loja fictícia e justifique com custo total mensal estimado, integrações necessárias e plano de Pix e marketplaces.</li>
<li>Reescreva a página de um produto real trocando especificação por benefício, adicionando FAQ com cinco objeções e um checklist de fotos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Estoque, dropshipping, print on demand, marketplace e canal próprio trocam margem, risco e controle em proporções diferentes.</li>
<li>Nuvemshop simplifica o começo, Shopify escala globalmente, WooCommerce exige TI próprio e plataformas de infoproduto resolvem o digital.</li>
<li>Página que converte mostra foto com escala, benefício, prova social, FAQ e garantia logo na decisão.</li>
<li>Checkout enxuto com Pix, frete transparente cedo e poucos campos ataca o abandono onde ele nasce.</li>
<li>Validar com página e tráfego pequeno antes de estocar transforma aposta em evidência.</li>
</ul>`,
'ecom-2': `<p><strong>Nesta aula, você vai aprender a operação que sustenta a loja depois da venda:</strong> logística e prazos brasileiros, embalagem, trocas, fiscal (NF-e, Simples Nacional), cálculo de frete, e a matemática completa de CAC, LTV, margem de contribuição e regra de ouro LTV maior que 3× CAC — com indicadores de pós-venda e recuperação de carrinho.</p>
<h2>Logística: o produto disfarçado de prazo</h2>
<p>No Brasil, prazo é argumento de venda ou motivo de desistência. Para São Paulo e capitais, o cliente espera <strong>1 a 3 dias</strong>; interestadual, <strong>3 a 7 dias</strong> é a faixa realista conforme origem e destino. Prometer prazo impossível para converter e explicar depois é trocar clique por avaliação ruim. O antídoto é prazo real e <strong>rastreio automático</strong> por e-mail e WhatsApp a cada etapa (pedido confirmado, enviado, em trânsito, saiu para entrega): a ansiedade que viraria chamado de suporte vira acompanhamento tranquilo.</p>
<p>A operação fecha o ciclo. <strong>Embalagem</strong> é experiência: unboxing bem pensado vira post espontâneo e recompra. <strong>Trocas e devoluções</strong> precisam de processo simples — devolução cara e burocrática perde o cliente; devolução bem resolvida tende a gerar recompra porque prova que a loja é séria. No <strong>fiscal</strong>, a regra é emitir <strong>NF-e em todas as vendas</strong>, inclusive para MEI (a venda interestadual exige), com regime Simples Nacional e contador acompanhando. Custo de envio se negocia em comparador como Melhor Envio ou Frenet (“nunca” pague tabela cheia de balcão), e <strong>frete grátis a partir de um valor X</strong> só existe quando o X é calculado pela margem — frete grátis no achismo é desconto invisível.</p>
<pre>CHECKLIST DE EXPEDIÇÃO SEM DOR
[ ] Pedido separado por conferência (item/quantidade)
[ ] Embalagem adequada ao avesso do produto:
    proteção, lacre, nota fiscal, etiqueta legível
[ ] Código de rastreio gerado e enviado no mesmo dia
[ ] Mensagem automática: postado → em trânsito →
    saiu para entrega → entregue/avalie
[ ] Política de troca com prazo, canal e passo a passo
[ ] Estoque sincronizado entre loja e marketplaces
[ ] Endereço e CEP validados antes da coleta
SLA interno: postar em até 24h úteis; avisar
  o cliente se qualquer etapa atrasar</pre>
<h2>A matemática: CAC, LTV e margem de contribuição</h2>
<p><strong>CAC</strong> é o custo de aquisição por cliente novo: gasto total com aquisição dividido por clientes novos no período. <strong>LTV</strong> é quanto o cliente vale ao longo do tempo: ticket médio multiplicado por frequência de compra e por anos de vínculo. A regra de sustentabilidade clássica pede <strong>LTV acima de 3× o CAC</strong>. Exemplo: LTV de R$ 300 com CAC de R$ 100 é saudável; LTV de R$ 300 com CAC de R$ 300 significa empatar na aquisição e torcer para outras receitas — e CAC acima do LTV é queima de caixa vendendo “muito”.</p>
<p>Antes do CAC caber, a <strong>margem de contribuição</strong> precisa existir: preço menos custo do produto, frete, taxas da plataforma e do meio de pagamento, impostos e embalagem. Se essa margem não cobre o CAC, crescer é acelerar prejuízo com gráficos bonitos. O dono que conhece os três números — margem unitária, CAC e LTV — sabe exatamente quando pode gastar mais em mídia e quando precisa melhorar produto, ticket ou recompra.</p>
<pre>PLANILHA DE ECONOMIA UNITÁRIA (EXEMPLO)
Preço de venda: R$ 120,00
(–) Produto: R$ 38,00
(–) Frete líquido (cliente paga parte): R$ 9,00
(–) Taxas plataforma/pagamento (12%): R$ 14,40
(–) Impostos estimados: R$ 6,00
(–) Embalagem: R$ 2,60
= Margem de contribuição: R$ 50,00 (41,7%)
CAC atual: R$ 38,00 → sobra R$ 12,00 por pedido
LTV margem (2 compras/ano × 2 anos × R$ 50) = R$ 200
Teste LTV ÷ CAC (receita): se ticket LTV receita
  = 120 × 4 = R$ 480; 480 ÷ 38 ≈ 12,6x (folgado)
Frete grátis a partir de: margem do pedido
  precisa cobrir o frete médio (ex.: R$ 22)
  → só libera acima de R$ 199 neste exemplo</pre>
<h2>Operação que escala: giro, avaria e recompra</h2>
<p>Depois dos números, a loja vive de indicadores operacionais. <strong>Prazo médio de postagem</strong>, <strong>taxa de avaria/ extravio</strong>, <strong>tempo médio de resolução de chamado</strong>, <strong>taxa de devolução</strong>, <strong>giro de estoque</strong> por produto (curva ABC: poucos itens geram a maior receita) e <strong>taxa de recompra</strong> dizem mais sobre saúde do negócio que o faturamento bruto. Produto com giro alto e margem baixa pede negociação com fornecedor; produto parado pede promoção orientada, não desconto no escuro.</p>
<p>O <strong>pós-venda</strong> é onde o LTV nasce: confirmação de entrega, pesquisa curta de satisfação, conteúdo de uso do produto, cupom de recompra com prazo e programa de indicação transformam comprador único em cliente. E a <strong>recuperação de carrinho abandonado</strong> deve ser régua respeitosa e consentida: lembrete em até 1 hora, reforço com prova e garantia no dia seguinte e, por último, incentivo calculado pela margem — nunca spam diário, que viola confiança e pode violar a LGPD.</p>
<pre>PAINEL DE INDICADORES (METAS DE REFERÊNCIA)
Postagem: média &lt; 24h úteis
Avaria/extravio: acompanhar por transportadora
Devolução: separar motivo (tamanho, defeito,
  arrependimento) — cada motivo pede correção
Recompra 90d: % que volta; baixo = problema
  de produto, preço percebido ou pós-venda
Carrinho abandonado: lembrete 1h → prova/garantia
  24h → incentivo com margem (consentimento LGPD)
Curva ABC: A (giro alto) nunca sem estoque;
  C (parado) promoção ou descontinuidade
MODELO WHATSAPP (1 MENSAGEM, SEM SPAM)
“Olá, [nome]! Seu pedido [nº] foi postado.
 Rastreio: [link]. Qualquer dúvida, responda
 aqui. Obrigado pela confiança — [loja]”</pre>
<div class="tip">💡 Regra de bolso do dono: antes de comemorar faturamento, olhe margem de contribuição, CAC e recompra. Loja que vende muito com margem negativa é uma máquina de perder dinheiro depressa — e logística cara ou frete mal calculado é a causa silenciosa mais comum.</div>
<div class="tip">⚠ Alerta fiscal e de promessa: vender interestadual sem NF-e, prometer frete grátis sem calcular margem e copiar prazo de concorrente de outro estado geram autuação, prejuízo e chargeback. Antes de escalar mídia para outra região, rode a planilha unitária com o frete real daquela praça.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte a economia unitária de um produto fictício com preço, produto, frete, taxas, impostos e embalagem, e calcule a margem de contribuição.</li>
<li>Defina o valor mínimo para frete grátis usando a margem calculada e o frete médio real por região, justificando o número.</li>
<li>Escreva a régua de pós-venda e recuperação de carrinho em três toques, com textos curtos, consentimento e critério de parada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Prazo real, rastreio automático a cada etapa e postagem rápida transformam logística em argumento de venda.</li>
<li>Embalagem, troca simples e NF-e (inclusive MEI no interestadual) sustentam reputação e conformidade fiscal.</li>
<li>CAC, LTV e margem de contribuição decidem se crescer é lucro ou prejuízo acelerado; a referência é LTV acima de 3× CAC.</li>
<li>Frete deve ser comparado em agregador e o frete grátis precisa nascer da margem, nunca do achismo.</li>
<li>Pós-venda, recompra e recuperação consentida de carrinho são onde o LTV de verdade se constrói.</li>
</ul>`,
'nutr-1': `<p><strong>Nesta aula, você vai aprender os fundamentos científicos da nutrição sem terrorismo alimentar nem modinha:</strong> energia e macronutrientes (proteína, carboidrato e gordura) com faixas por quilo, micronutrientes, fibra, leitura de rótulo em um minuto, hidratação e suplementos com evidência — o que vale, o que não vale e quando procurar profissional.</p>
<h2>Energia e macronutrientes: as três contas do corpo</h2>
<p>Corpo funciona com energia medida em <strong>calorias (kcal)</strong>: gasto basal (manter-se vivo), atividade física e digestão dos alimentos. Macronutrientes são os fornecedores dessa energia e da matéria-prima. <strong>Proteína</strong> constrói e repara músculo, enzimas, hormônios e sistema imune: referência geral de 0,8 a 1,6 g por quilo de peso ao dia, conforme nível de atividade e objetivo (sedentário na base, ativo e em treino de força no topo). <strong>Carboidrato</strong> é o combustível preferencial de cérebro e músculo em esforço, com participação típica de 40% a 55% das calorias — a qualidade manda: fibra é o que separa grão integral de refinado. <strong>Gordura</strong> sustenta hormônios, absorção de vitaminas e energia densa: faixa comum de 20% a 35% das calorias, priorizando insaturadas (azeite, abacate, castanhas, peixe).</p>
<p>A analogia útil é a de uma obra: proteína é tijolo e cimento, carboidrato é a energia dos operários, gordura é o encanamento e a fiação que fazem a casa funcionar. Cortar um deles por ideologia é parar a obra para economizar no material errado. O ajuste fino vem de objetivo, rotina, exames e preferência — nunca de regra única para todo mundo.</p>
<pre>TABELA DE MACROS POR QUILO (PESSOA DE 70 KG)
Proteína 0,8 g/kg = 56 g/dia (mínimo sedentário)
Proteína 1,2 g/kg = 84 g/dia (ativo moderado)
Proteína 1,6 g/kg = 112 g/dia (treino de força)
Carboidrato 45% de 2.000 kcal = 900 kcal ÷ 4 = 225 g
Gordura 30% de 2.000 kcal = 600 kcal ÷ 9 ≈ 67 g
Energia: proteína 4 kcal/g, carboidrato 4 kcal/g,
  gordura 9 kcal/g, álcool 7 kcal/g (vazio nutricional)
Exemplo de prato: frango 120 g (~30 g proteína)
  + arroz cozido 1 xícara (~4 g) + feijão 1 concha
  (~5 g) + azeite 1 col. sopa (~14 g gordura)</pre>
<h2>Micronutrientes e fibra: as engrenagens invisíveis</h2>
<p>Vitaminas (A, C, D, E, K e complexo B) e minerais (ferro, cálcio, magnésio, zinco, iodo) não dão energia, mas <strong>regulam</strong> praticamente tudo: visão, imunidade, ossos, hemoglobina, neurotransmissores. Como nenhum alimento isolado tem tudo, o atalho prático é a <strong>diversidade de cores</strong> no prato ao longo da semana. A <strong>fibra</strong> merece capítulo próprio: 25 a 30 g por dia (a maioria não alcança) sustentam intestino, saciedade, controle glicêmico e colesterol. Fontes: feijões, aveia, frutas com casca, verduras e grãos integrais. Aumente gradualmente e com água — fibra sem líquido vira constipação, não saúde.</p>
<pre>FONTES PRÁTICAS (MACRO/MICRO/FIBRA)
Proteína: ovos, frango, peixe, feijões, lentilha,
  iogurte natural, leite, carnes em rodízio
Carboidrato de qualidade: arroz integral, aveia,
  batata-doce, mandioca cozida, frutas inteiras
Gordura boa: azeite, abacate, castanhas,
  amendoim natural, peixes oleosos
Ferro: feijão + vitamina C (limão/laranja juntos)
Cálcio: leite, iogurte, queijos, couve, brócolis
Fibras campeãs: feijão, aveia, chia/linhaça,
  fruta com casca, verduras folhosas</pre>
<h2>Leitura de rótulo: o curso rápido de um minuto</h2>
<ol>
<li><strong>Ingredientes em ordem:</strong> o primeiro é o maior componente. Açúcar (ou xarope, maltodextrina) entre os três primeiros transforma o produto em doce com marketing.</li>
<li><strong>“Light”, “natural” e “zero” não são sinônimo de saúde:</strong> light significa redução de algum componente específico e pode compensar com mais sódio, gordura ou aditivo.</li>
<li><strong>Tabela nutricional e %VD:</strong> 5% ou menos de um nutriente por porção é pouco; 20% ou mais é contribuição relevante. Compare sempre por 100 g, não pela porção fantasiosa do rótulo.</li>
<li><strong>Lista longa e impronunciável</strong> é sinal clássico de ultraprocessado. Teste simples: o que a sua avó reconheceria como comida?</li>
</ol>
<pre>CHECKLIST DE RÓTULO EM 60 SEGUNDOS
[ ] 1º ingrediente é comida ou açúcar/gordura?
[ ] Fibra por 100 g: maior é melhor
[ ] Sódio por 100 g: menor é melhor
[ ] Açúcares adicionados presentes? Quantos nomes?
[ ] Gordura saturada e trans na tabela
[ ] Nº de ingredientes e aditivos conhecidos
[ ] Porção do rótulo = porção que você come?
Comparar 2 produtos pela coluna por 100 g
  elimina o truque da porção encolhida</pre>
<h2>Hidratação e suplementos: evidência sem hype</h2>
<p>Referência prática de água: cerca de <strong>35 ml por quilo ao dia</strong> (70 kg ≈ 2,4 litros), ajustada por calor, exercício e saúde. Sede já é sinal de desidratação leve; urina persistentemente escura pede mais líquido. Café conta para hidratação e não desidrata no consumo habitual — mito desmontado —, mas não substitui água como hábito. Água de coco sem açúcar adicionado é hidratante natural simpático, não elixir.</p>
<p>Suplemento <strong>complementa</strong>, nunca substitui comida. Com evidência razoável para muitos perfis: <strong>creatina</strong> (força e energia muscular, o suplemento mais estudado), <strong>vitamina D</strong> (deficiência comum com pouca exposição solar, confirme em exame), <strong>whey</strong> quando a proteína da dieta não fecha e <strong>ômega 3</strong> para quem não come peixe. Sem evidência ou com risco: “detox”, queimadores milagrosos e vitaminas em dose excessiva (hipervitaminose é real). Dose, interação com medicamentos e exames exigem nutricionista ou médico — automedicação nutricional também é automedicação.</p>
<div class="tip">💡 Exercício transformador de três dias: fotografe tudo o que come e bebe e analise com o checklist de rótulo e a tabela de macros. Consciência visual vale mais que memória otimista: o prato real sempre diz mais que a intenção.</div>
<div class="tip">⚠ Alerta: nenhuma cápsula compensa dieta pobre, sono ruim e sedentarismo, e suplemento comprado por promessa de rede social pode ter dose errada, contaminação ou interação perigosa. Antes de suplementar, faça exames, leia rótulo e busque profissional — especialmente gestantes, adolescentes e usuários de medicação contínua.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Calcule suas metas de proteína (0,8 / 1,2 / 1,6 g/kg) e água (35 ml/kg) e compare com um dia alimentar fotodocumentado.</li>
<li>Compare dois produtos de mesma categoria pela coluna por 100 g (fibra, sódio, açúcar) e justifique a escolha em três linhas.</li>
<li>Monte um prato de almoço com pelo menos três cores, proteína completa e uma fonte de fibra, estimando proteína aproximada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Energia vem de proteína, carboidrato e gordura em participações ajustáveis; proteína varia de 0,8 a 1,6 g/kg conforme atividade e objetivo.</li>
<li>Micronutrientes regulam o corpo todo: diversidade de cores é o atalho prático para cobrir vitaminas e minerais.</li>
<li>Fibra (25 a 30 g/dia) sustenta intestino, saciedade e glicemia — com aumento gradual e água.</li>
<li>Rótulo se lê pela ordem dos ingredientes e pela coluna por 100 g; light e natural não garantem saúde.</li>
<li>Hidratação gira em torno de 35 ml/kg; suplemento só complementa, com evidência e acompanhamento profissional.</li>
</ul>`,
'nutr-2': `<p><strong>Nesta aula, você vai aprender a transformar nutrição em prato, rotina e comportamento:</strong> o método do prato saudável de Harvard adaptado ao arroz e feijão brasileiro, fome física x emocional x ambiental, por que a melhor dieta é a sustentável, marcadores de saúde que importam e a cozinha prática de batch cook que salva a semana.</p>
<h2>O prato saudável: metade cor, equilíbrio simples</h2>
<p>O modelo mais fotografável da nutrição continua sendo o prato de Harvard: <strong>metade</strong> verduras e legumes de cores variadas, <strong>um quarto</strong> de proteína, <strong>um quarto</strong> de carboidrato de qualidade, com gordura boa (azeite, castanhas) e água como bebida padrão. No Brasil, isso não é dieta importada: é arroz, feijão, salada, frango ou peixe e fruta, a base que sempre funcionou em casa. Arroz com feijão, aliás, já entrega proteína de boa qualidade pela combinação de aminoácidos — patrimônio nacional, não carência.</p>
<p>O problema moderno não está nessa base, e sim no entorno: ultraprocessado como regra, açúcar líquido diário, fritura como método padrão e porções que ensinam o estômago errado. A dieta brasileira feita em casa é uma das melhores do mundo quando há variedade real; o prato saudável é menos uma receita nova e mais um retorno bem organizado ao que já sabemos comer.</p>
<pre>3 PRATOS-MODELO (MONTE, NÃO COPIE CEGA)
Almoço BR: ½ salada variada + ¼ frango grelhado
  + ¼ arroz/feijão + azeite + fruta de sobremesa
Jantar leve: ½ legumes cozidos + ¼ peixe assado
  + ¼ batata-doce + salada verde com limão
Café reforçado: ovos + pão integral + queijo
  minas + mamão com aveia + café sem excesso
Regra visual: se metade do prato não tem cor
  de verdade (não é ketchup), reequilibre</pre>
<h2>Comportamento: por que comemos além da fome</h2>
<p><strong>Fome física</strong> nasce do estômago vazio, da glicemia e dos sinais hormonais (grelina sobe, leptina sinaliza saciedade). <strong>Fome emocional</strong> nasce de ansiedade, tédio, tristeza e recompensa: segue o ciclo gatilho → comida → alívio rápido → culpa → novo gatilho. <strong>Fome ambiental</strong> nasce do entorno: porção gigante, tela ligada, comida à vista e conveniência — comemos sem perceber. Distinguir as três é metade da solução, porque cada uma pede remédio diferente: comida de verdade, pausa e estratégia emocional, ou reorganização do ambiente.</p>
<p>As ferramentas são comportamentais, não moralistas. Comer <strong>sem tela</strong> devolve sabor e percepção de saciedade. Servir <strong>no prato</strong>, e não direto da travessa à boca, limita o piloto automático. <strong>Mastigar devagar</strong> dá tempo (perto de 20 minutos) para os sinais de saciedade chegarem. E <strong>planejar a compra</strong> decide metade das refeições: o que está em casa é o que será comido — geladeira e despensa são a primeira “dieta”.</p>
<pre>DIÁRIO DE GATILHO (2 MINUTOS POR REFEIÇÃO)
Hora | O que comi | Fome 1-10 | Tipo (F/E/A)
Emoção/ambiente naquele momento: ..........
Estava com tela? Porção servida por quem? ..
Alternativa que funcionaria hoje: ..........
Padrão da semana (repete quando?): .........
F = física, E = emocional, A = ambiental
Em 7 dias o padrão fica óbvio sem esforço</pre>
<h2>Dieta: o que tem evidência e o que é teatro</h2>
<p>A melhor dieta é a que você sustenta: dieta com prazo de validade é falha programada, e o efeito sanfona é o recibo biológico disso. O padrão com evidência de longo prazo é o <strong>mediterrânico adaptado ao Brasil</strong> — comida de verdade, azeite e gorduras boas, leguminosas, verduras, peixe e proteína adequada. Para perder peso, <strong>déficit moderado de 300 a 500 kcal/dia</strong> (perda sustentável em torno de 0,5 kg por semana para muitas pessoas), <strong>proteína alta + treino de força</strong> para preservar músculo e <strong>sono de 7 a 9 horas</strong> — privação de sono eleva grelina e dispara fome de açúcar no dia seguinte.</p>
<p>O que não tem evidência sólida: detox de suco, shake substituto permanente, cortar grupos inteiros sem necessidade clínica. Glúten e lactose só saem por sensibilidade ou diagnóstico; carboidrato não é vilão, ultraprocessado é. Quem promete perder 10 kg em uma semana sem mudar rotina está vendendo água, músculo e frustração — e a conta chega em exame alterado.</p>
<pre>PLANO SEMANA REALISTA (MODELO, NÃO PRESCRIÇÃO)
Meta janela: déficit 300-500 kcal/dia se objetivo
  for perda; manutenção = equilíbrio percebido
Proteína: alvo diário em g/kg (ver aula anterior)
Força: 2-4x/semana; passos diários progressivos
Sono: horário fixo de dormir/acordar 7-9h
Pesagem: média semanal, não oscilação diária
Revisão quinzenal: fome, energia, roupa, exames
Ajuste: faltou constância? corrija ambiente
  antes de apertar caloria mais uma vez</pre>
<h2>Saúde, cozinha prática e o fechamento honesto</h2>
<p>Marcadores que importam no check-up anual: glicemia, perfil lipídico, pressão arterial, IMC acompanhado da <strong>circunferência da cintura</strong> (o risco real mora na gordura visceral), além de exames guiados por idade e histórico. Sedentarismo se combate com <strong>150 minutos semanais</strong> de atividade moderada (referência OMS) ou equivalente vigoroso. Sono é regulador hormonal gratuito e subestimado. Saúde mental entra pela rotina: quem dorme e come mal sente tudo pior — e tende a comer e dormir pior ainda, em ciclo.</p>
<p>A cozinha que salva é batch cook de domingo: duas horas preparam proteínas (frango desfiado, feijão, arroz), legumes cortados e bases para a semana. A montagem vira fórmula de 10 minutos: proteína + carboidrato + duas cores de legume + gordura boa. A compra segue lista fixa (maioria hortifrúti) e nunca com fome: mercado com fome sai mais caro e pior. Nutrição não é ideologia; é biologia mais comportamento, repetida em ambiente bem desenhado.</p>
<pre>BATCH COOK DE DOMINGO (2H) + LISTA FIXA
Bloco 1 (45 min): feijão, arroz, frango desfiado
Bloco 2 (45 min): legumes da semana lavados e
  cortados, salada em potes, ovos cozidos
Bloco 3 (30 min): molho/azeite temperado, fruta
  higienizada, porções de café da manhã prontas
Montagem 10 min: proteína + carbo + 2 cores +
  gordura boa (+ sobremesa fruta, se quiser)
Lista 80/20: 80% hortifruti e frescos,
  20% mercearia; nunca comprar com fome</pre>
<div class="tip">💡 Quem domina a cozinha de casa domina a própria saúde: o feijão, arroz, salada e fruta de verdade são patrimônio brasileiro; o vilão moderno é o ultraprocessado e o açúcar líquido diário. Comece pelo batch de domingo, não pela dieta da moda.</div>
<div class="tip">⚠ Alerta: perda de peso rápida extrema, corte de grupo alimentar sem diagnóstico e uso de medicamentos ou “canetas” sem acompanhamento médico são riscos reais, não atalhos. Em doença crônica, exame alterado ou relação conturbada com comida, procure nutricionista, médico e, quando indicado, apoio psicológico.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte três pratos no método Harvard com ingredientes brasileiros comuns e fotografe um deles comparando com o seu almoço habitual.</li>
<li>Mantenha o diário de gatilhos por sete dias e identifique um padrão de fome emocional ou ambiental, propondo um ajuste de ambiente.</li>
<li>Planeje um batch cook de domingo de duas horas com lista de compras 80/20 e quatro montagens de refeição de 10 minutos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Prato Harvard adaptado ao Brasil: metade verduras e legumes, um quarto de proteína, um quarto de carboidrato de qualidade.</li>
<li>Arroz com feijão já é proteína completa: a base brasileira em casa é forte; o problema é o ultraprocessado ao redor.</li>
<li>Fome física, emocional e ambiental pedem respostas diferentes; sem tela, porção no prato e mastigação lenta ajudam nas três.</li>
<li>Dieta sustentável combina padrão mediterrânico/brasileiro, déficit moderado quando há perda de peso, proteína, força e sono.</li>
<li>Check-up com cintura, 150 minutos semanais de atividade e batch cook transformam intenção em rotina.</li>
</ul>`,
'carr-1': `<p><strong>Nesta aula, você vai aprender a construir posicionamento profissional que o mercado entende e paga melhor:</strong> nicho como enquadramento em vez de limitação, os três eixos habilidade–reputação–oportunidade, LinkedIn como funil (headline, sobre, experiência por resultado), portfólio que prova futuro e autoconhecimento como bússola.</p>
<h2>Posicionamento: a pergunta central da carreira</h2>
<p>“Sou dev” coloca você em uma fila infinita de pessoas iguais. “Desenvolvedor que automatiza processos de pequenas empresas com n8n e IA, entregue em 30 dias” coloca você em um enquadramento: problema nomeado, cliente reconhecível, método e prazo. Essa frase não diminui você; ela <strong>enquadra</strong> você na cabeça de quem contrata. Especialista claro cobra tipicamente de 3 a 5 vezes o generalista difuso porque reduz o risco percebido da decisão: quem contrata não compra horas, compra a certeza de que aquele problema já foi resolvido por aquela pessoa.</p>
<p>Pense em posicionamento como a placa da loja em uma rua comercial. Placa genérica (“comércio em geral”) não guia ninguém; placa específica (“especialista em fechaduras, aberta agora, atende em 30 minutos”) faz o cliente certo parar. A sua carreira é a mesma rua: clareza atrai quem já está procurando exatamente aquilo.</p>
<pre>FÓRMULA DE POSICIONAMENTO (PREENCHA E TESTE)
[Função] para [cliente identificável]
que [problema específico] com
[método/stack] em [prazo/resultado]
Ex.: “Analista de dados para clínicas
  multilocalidade que transforma planilha de
  agenda em previsão de receita mensal”
Anti-modelo: cargo solto + “buscando
  oportunidades” + lista de ferramentas sem dor
Teste: um estranho repete seu valor em
  10 segundos? Se não, simplifique a frase</pre>
<h2>Os três eixos: onde a carreira realmente acontece</h2>
<p>Carreira é interseção de três eixos. <strong>Habilidade</strong> é o que você entrega: técnica mais comportamental (comunicação, priorização, confiabilidade). <strong>Reputação</strong> é o que dizem de você quando você sai da sala: entregas documentadas, relações cuidadas e presença consistente. <strong>Oportunidade</strong> é onde a demanda está: setor, empresa, momento e orçamento. Habilidade sem reputação é invisível; reputação sem oportunidade é frustração; oportunidade sem habilidade é fraude prestes a ser exposta. Diagnosticar qual eixo falta evita o erro clássico de estudar mais quando o problema era visibilidade — ou de postar mais quando o problema era capacidade.</p>
<pre>DIAGNÓSTICO POR EIXO (NOTA 1-10 HONESTA)
Habilidade: entregas reais? resultado medido?
  última habilidade atualizada há menos de 1 ano?
Reputação: alguém recomendaria você por nome?
  cases, depoimentos e entrega no prazo existem?
Oportunidade: você sabe quais empresas/setores
  contratam isso agora, com que salário/faixa?
Ação do eixo menor: 1 projeto, 1 case publicado
  ou 10 conversas de mercado nas próximas 2 semanas
Regra: trabalhe o gargalo, não o eixo favorito</pre>
<h2>LinkedIn: o funil de oportunidades que trabalha todo dia</h2>
<p>A <strong>headline</strong> é a primeira linha que o recrutador lê: cargo + stack ou especialidade + valor. “Buscando oportunidades” não informa nada; “Desenvolvedor full-stack | React + Node | automações com IA para PMEs” permite triagem em segundos. O <strong>sobre</strong> é conversa, não currículo: arco pessoal (como chegou), o que resolve hoje, prova curta e contato direto. <strong>Experiência</strong> por resultado (“reduzi o tempo de relatório de 6 horas para 20 minutos automatizando X”) vence lista de tarefas (“responsável por relatórios”).</p>
<p><strong>Postagem</strong> consistente sobre o seu nicho (aprendizado público, bastidor de projeto, opinião técnica fundamentada) faz o recrutador encontrar você quando a vaga abre. <strong>Networking</strong> produtivo é comentar com substância em posts da área — conversa vale mais que pedido direto — e enviar uma mensagem de valor por semana para dez pessoas-alvo: um case, um dado útil, uma apresentação generosa. Pedido seco de emprego para estranho é spam com foto profissional.</p>
<pre>MODELO HEADLINE + SOBRE (ADAPTE À SUA ÁREA)
Headline: [Cargo] | [stack/especialidade] |
  [valor para cliente identificável]
Sobre (4 blocos curtos):
  1) De onde venho (1-2 linhas, sem biografia longa)
  2) O que resolvo hoje + para quem
  3) Prova: resultado com número em 1 frase
  4) Contato direto + chamado (“me chame para X”)
Experiência: verbo de ação + objeto + resultado
  “Automatizei X: de A para B (número), em C”
Postagens: 2-3/semana no nicho; comentários
  com substância contam tanto quanto o post</pre>
<h2>Portfólio e autoconhecimento: prova e bússola</h2>
<p>Portfólio mostra o que você <strong>quer</strong> fazer, não tudo o que já fez em qualquer ordem. Desenvolvedor: GitHub organizado, README por projeto (problema, solução, tecnologias, demo) e projetos publicados e acessíveis. Designer: Behance ou portfólio curado com 8 a 12 peças fortes, não zoológico de exercícios. Dados: notebook público e case com resultado real. Qualquer área: case de uma página — contexto, ação, resultado com número. E <strong>autoconhecimento</strong> orienta tudo: o que você faz bem que elogiam, o que faz sem pedirem (energia) e que problema resolve de graça formam a interseção do posicionamento natural, de menor atrito e maior sustentabilidade.</p>
<pre>TEMPLATE DE CASE DE 1 PÁGINA (UNIVERSAL)
Título: resultado em 1 frase (verbo + número)
Contexto: cliente/setor, problema, restrição
Ação: o que você fez, em que ordem, com o quê
Resultado: número antes/depois (tempo, custo,
  receita, erro, satisfação) + depoimento se houver
Artefato: link/demo/print que prova a entrega
Próximo passo: “faço isso para [perfil] em [prazo]”
Mantenha 3 cases assim: é portfólio, roteiro
  de entrevista e argumento de negociação num só</pre>
<div class="tip">💡 Exercício de uma hora, efeito imediato: escreva headline, seção “sobre” e três cases de uma página cada. Se você travar em qualquer parte, encontrou o trabalho real de carreira: ainda não decidiu o que quer vender — e decidir é o primeiro passo.</div>
<div class="tip">⚠ Alerta contra promessa milagrosa de carreira: nenhum curso, diploma ou hack de LinkedIn substitui entrega comprovada, e título inflado sem prova é desmascarado na primeira entrevista técnica séria. Posicionamento honesto e específico atrai a vaga certa; pose genérica atrai comparação com todo mundo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva seu posicionamento em uma frase usando a fórmula função–cliente–problema–método e teste se um estranho repete o valor em 10 segundos.</li>
<li>Reescreva headline e sobre do seu LinkedIn (ou rascunhe se não tiver) com prova numérica e contato direto.</li>
<li>Produza um case de uma página no template contexto–ação–resultado para o melhor trabalho que você já fez, mesmo que pequeno.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Nicho específico enquadra em vez de limitar: especialista claro cobra múltiplas vezes o generalista difuso.</li>
<li>Carreira vive na interseção de habilidade, reputação e oportunidade; trabalhe sempre o eixo gargalo.</li>
<li>LinkedIn eficiente combina headline com valor, sobre em formato de conversa, experiência por resultado e presença semanal no nicho.</li>
<li>Portfólio curado mostra o futuro que você quer vender, provado por cases com números.</li>
<li>Autoconhecimento (elogio alheio, energia espontânea, problema resolvido de graça) aponta o posicionamento sustentável.</li>
</ul>`,
'carr-2': `<p><strong>Nesta aula, você vai aprender a converter posicionamento em oferta de trabalho:</strong> preparação estruturada antes da entrevista, respostas que funcionam para “fale sobre você”, pontos fracos e pretensão salarial, perguntas inteligentes para fazer ao entrevistador, negociação de pacote com BATNA e o jogo de longo prazo — brag document, rede de indicações e skill stacking.</p>
<h2>Antes: preparação que separa candidato de torcedor</h2>
<p>Entrevista boa começa dias antes. Pesquise a empresa: produto, clientes, notícias recentes, cultura declarada e LinkedIn do time que vai te receber. <strong>Decodifique a vaga</strong>: quais são as três dores centrais que aquela descrição tenta resolver agora? Depois prepare <strong>cinco histórias STAR</strong> (situação, tarefa, ação, resultado), uma para cada dor provável — quem conta caso concreto com número vence quem lista qualidades no abstrato. E prepare <strong>três perguntas para eles</strong>, porque entrevista é via dupla: sua pergunta boa revela senioridade e interesse real.</p>
<pre>MAPA DE PREPARAÇÃO (1 PÁGINA POR VAGA)
Empresa: produto, cliente, notícia recente,
  como o time se apresenta publicamente
Vaga em 3 dores: (1) ........ (2) ........ (3) ........
STAR 1-5: situação → tarefa → minha ação →
  resultado com número (1 para cada dor provável)
Provas: link de case/portfólio para cada história
Perguntas minhas: primeiro trimestre, maior
  desafio do time, como sucesso é medido
Logística: formato, duração, quem entrevista,
  teste técnico esperado e material permitido</pre>
<h2>Durante: respostas curtas, concretas e para frente</h2>
<p>“Fale sobre você” pede arco de 90 segundos: passado relevante → o que você faz hoje → por que esta vaga. Biografia completa desde a infância é erro clássico. “Pontos fracos” pede um fraco real mais a ação concreta que você toma sobre ele; “perfeccionista” é detectado em dois segundos como resposta decorada. “Pretensão salarial” pede pesquisa prévia de faixa (Glassdoor, Levels.fyi, conversas de mercado) e resposta em <strong>intervalo justificado</strong>, ou abertura à composição do pacote completo. E “por que sair?” nunca recebe mal do empregador anterior — o entrevistador ouve “ele falará mal de mim amanhã”; a forma madura aponta para frente: “busco crescimento em X, que aqui a vaga oferece”.</p>
<pre>ROTEIROS-ESPINHA (ADAPTE, NÃO DECORAR)
Fale sobre você (90s):
  “Trabalhei com [passado, 1 linha]. Hoje resolvo
  [problema] para [perfil], com [resultado]. Vi
  esta vaga porque [dor da empresa] casa com [case].”
Ponto fraco honesto:
  “[fraqueza real].][ação atual: sistema/prática].
  Resultado parcial: [evidência curta].”
Pretensão: “Pesquisei a faixa para [cargo/região]:
  algo entre [piso] e [teto] conforme pacote
  (variável, benefícios, formato). Posso detalhar
  o que ancora esse intervalo.”
Perguntas que você faz: “Como seria meu primeiro
  trimestre? Qual o maior desafio do time hoje?
  Como o sucesso nesta posição é medido?”</pre>
<h2>Negociação: a hora que define anos de remuneração</h2>
<p>Regras práticas: quem fala o número primeiro ancora a conversa — por isso, quando possível, deixe a empresa abrir ou trabalhe com faixa bem pesquisada. Negocie o <strong>pacote</strong>, não só o salário: variável, benefícios, vale-refeição/alimentação, plano de carreira, formato de trabalho, bônus, treinamento e data de revisão. Nunca aceite no impulso: “vou pensar e retorno em [prazo curto]” é elegante e protege. Tenha <strong>BATNA</strong> (sua melhor alternativa fora daquela oferta): sem plano B, você negocia de joelhos; com processo em andamento, negocia com postura.</p>
<p>É comum no Brasil salto de remuneração ao trocar de empresa (frequentemente citado na casa de 30%), mas trocar só por dinheiro tem custo: aprender vale mais no primeiro ano, ganhar vale mais a partir do segundo, quando a reputação interna já rende promoção. Aceite com gratidão, confirme por escrito o combinado importante e entregue cedo — a reputação começa no “sim”.</p>
<pre>PLANILHA DE NEGOCIAÇÃO DE PACOTE (EVITE OLHAR SALÁRIO)
Base mensal: ................................
Variável/bônus (regra e teto realista): ......
Benefícios valorizados (VR/VA, saúde, outros):
Formato e deslocamento (custo de tempo/dinheiro):
Plano de carreira e revisão (quando, por quê): ..
Aprendizado do ano 1 (mentoria, escopo, exposição):
BATNA: outra proposta/processo ou custo de esperar
Piso inegociável / alvo / teto da faixa pesquisada
Frase de pausa: “Obrigado pela proposta. Vou
  revisar o pacote completo e retorno até [dia].”</pre>
<h2>O jogo de longo prazo: reputação que contrata você</h2>
<p>A cada 18 a 24 meses, atualize currículo, LinkedIn e portfólio mesmo empregado: estar pronto é mais barato que buscar no desespero. Relacionamentos superam aplicação fria — grande parte das vagas é preenchida por indicação e rede responsável, e a vaga visível é, muitas vezes, a que sobrou depois que o mercado interno já escolheu. Documente suas entregas no <strong>brag document</strong>: toda conquista com número, contexto e artefato, guardada mês a mês; é dele que saem avaliação, promoção e argumento salarial.</p>
<p>Ensine o que sabe: quem compartilha conhecimento vira referência e liderança técnica muito antes do cargo formal. Nos tipos de inteligência de carreira, o <strong>especialista</strong> profundo vence em nicho disputado, o <strong>generalista conector</strong> (PM, gestor, consultor) vence em amplitude, e o <strong>combo raro de 2 a 3 habilidades</strong> — desenvolvedor que comunica, dados com negócio, design com código — é o skill stacking, a estratégia mais valiosa do século porque poucos constroem combinações raras.</p>
<pre>BRAG DOCUMENT (MODELO MENSAL, 15 MIN)
Data | Projeto | Contexto | Minha ação |
Resultado com número | Artefato/link | Quem viu
Ex.: “Mar | Onboarding | churn alto no passo 2 |
 redesenhei copy+ordem | conclusão +18% | print do
 funil | time de produto inteiro”
Uso: revisão anual, pedido de promoção,
  entrevista nova e case de portfólio — um
  só arquivo alimenta os quatro canais</pre>
<div class="tip">💡 Fechamento prático: carreira não é escada fixa, é trilha em construção. Quem constrói habilidade, reputação, rede e portfólio nunca depende de uma única porta — encontra várias. Comece hoje pelo headline do LinkedIn: a carreira que você descreve com clareza é a que você passa a perseguir.</div>
<div class="tip">⚠ Alerta: aceitar proposta por impulso, falar mal do empregador anterior e negociar sem alternativa são três erros que custam anos. Pausa de um dia, narrativa sempre para a frente e BATNA trabalhando em paralelo são proteções profissionais, não frieza.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha uma vaga real e preencha o mapa de preparação de uma página: três dores, cinco histórias STAR e três perguntas suas.</li>
<li>Grave um áudio de 90 segundos de “fale sobre você” no formato passado relevante → presente → por que esta vaga, e corte tudo que não for evidência.</li>
<li>Monte sua planilha de pacote com piso, alvo, teto, BATNA atual e frase de pausa, pesquisando a faixa da sua função em duas fontes de mercado.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Preparação vence improviso: empresa pesquisada, três dores da vaga decodificadas e cinco histórias STAR com número.</li>
<li>Respostas boas são curtas e concretas: arco de 90 segundos, fraco real com ação, pretensão em faixa pesquisada.</li>
<li>Negociação é de pacote completo, com pausa para pensar e BATNA real sustentando a postura.</li>
<li>Trocar por aprendizado no ano 1 e por ganho depois costuma valer mais que o salto imediato isolado.</li>
<li>Brag document, rede de indicações, ensino público e skill stacking constroem a carreira de longo prazo.</li>
</ul>`
};
