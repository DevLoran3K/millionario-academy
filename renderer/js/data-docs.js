/* ============ BIBLIOTECA: DOCUMENTOS OFICIAIS COMENTADOS ============
   29 documentos de referência (Constituição, leis federais, normas técnicas,
   GDPR, NIST, OWASP, ISO e documentos públicos do FBI / perícia).
   Cada ficha traz: resumo, por que importa, pontos-chave, dispositivos
   comentados, aplicação prática, cursos relacionados, link da fonte oficial
   e citação pronta. Conteúdo educativo — consulte sempre a fonte oficial.
   As fichas são distribuídas em data-docs.js, data-docs-2.js e data-docs-3.js.
=================================================================== */

const DOC_CATEGORIES = [
  { id: 'constituicao', name: 'Constituição & Direitos', icon: '⚖️' },
  { id: 'leis-br', name: 'Leis Federais (Brasil)', icon: '🇧🇷' },
  { id: 'educacao', name: 'Educação', icon: '🎓' },
  { id: 'trabalho', name: 'Trabalho & Empresas', icon: '💼' },
  { id: 'seguranca', name: 'Segurança & Tecnologia', icon: '🛡️' },
  { id: 'normas', name: 'Normas Técnicas', icon: '📐' },
  { id: 'fbi', name: 'FBI & Ciências Forenses', icon: '🕵️' },
  { id: 'justica', name: 'Justiça & Evidências (EUA)', icon: '🏛️' }
];

const OFFICIAL_DOCS = [
  {
    id: 'cf88',
    title: 'Constituição da República Federativa do Brasil de 1988',
    short: 'Constituição Federal',
    org: 'Assembleia Nacional Constituinte',
    year: 1988,
    category: 'constituicao',
    icon: '📜',
    tipo: 'Constituição',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'A lei fundamental do Brasil: organiza o Estado, distribui competências e garante direitos fundamentais individuais, sociais, coletivos e políticos. É a base de todo o ordenamento jurídico e o ponto de partida para entender LGPD, Marco Civil, CDC, ECA e legislação educacional.',
    why: 'Nenhuma lei infraconstitucional pode contrariar a Constituição. Estudar direitos fundamentais, devido processo legal e garantias penais é obrigatório para quem trabalha com Direito, segurança pública, investigação, educação, gestão pública ou tecnologia que trate dados pessoais.',
    points: [
      'Art. 5º: igualdade, legalidade, devido processo legal, contraditório, ampla defesa e vedação às provas ilícitas.',
      'Art. 5º, XI e XII: inviolabilidade do domicílio e sigilo das comunicações, com exceções previstas em lei e ordem judicial.',
      'Arts. 205 a 214: educação como direito de todos, dever do Estado e da família, com autonomia universitária e valorização dos profissionais.',
      'Art. 225: meio ambiente ecologicamente equilibrado como direito de todos e dever de preservação.',
      'Arts. 144 e 228: segurança pública como dever do Estado e direito de todos; inimputabilidade penal de menores de 18 anos.'
    ],
    articles: [
      { ref: 'Art. 5º, LIV e LV', text: 'Ninguém será privado da liberdade ou de seus bens sem o devido processo legal; aos litigantes são assegurados o contraditório e a ampla defesa.', comment: 'É a espinha dorsal do processo justo: toda investigação e todo julgamento devem respeitar procedimento legal, direito de defesa e recurso.' },
      { ref: 'Art. 5º, LVI', text: 'São inadmissíveis, no processo, as provas obtidas por meios ilícitos.', comment: 'Explica por que cadeia de custódia, mandados e consentimento válido importam tanto: prova obtida de forma ilegal pode ser descartada.' },
      { ref: 'Art. 5º, XI', text: 'A casa é asilo inviolável: ninguém pode nela penetrar sem consentimento do morador, salvo flagrante delito ou desastre, para prestar socorro, ou durante o dia, por determinação judicial.', comment: 'Fixe as quatro exceções e o detalhe do horário: busca domiciliar por ordem judicial, em regra, só durante o dia.' },
      { ref: 'Art. 205', text: 'A educação, direito de todos e dever do Estado e da família, será promovida e incentivada com a colaboração da sociedade, visando ao pleno desenvolvimento da pessoa, seu preparo para a cidadania e sua qualificação para o trabalho.', comment: 'Fundamento da LDB e da BNCC. Use como abertura em provas, planos de aula e projetos educacionais.' },
      { ref: 'Art. 228', text: 'São penalmente inimputáveis os menores de dezoito anos, sujeitos às normas da legislação especial.', comment: 'Conecta-se ao ECA: adolescente autor de ato infracional recebe medida socioeducativa, não pena criminal.' }
    ],
    apply: [
      'Ao analisar qualquer caso, verifique primeiro se há norma constitucional aplicável (direito fundamental, competência, garantia processual).',
      'Em trabalhos acadêmicos, cite artigo, inciso e alínea antes de comentar o conteúdo.',
      'Em investigação ou perícia, pergunte sempre: a medida respeita o art. 5º e a reserva de jurisdição?'
    ],
    relatedCourses: ['cx-fbi-lei', 'hx-conlaw', 'cx-constitucional', 'cx-fbi-academia'],
    link: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
    citation: 'BRASIL. Constituição da República Federativa do Brasil de 1988. Brasília, DF: Presidência da República, 1988.'
  },
  {
    id: 'lgpd',
    title: 'Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)',
    short: 'LGPD',
    org: 'Congresso Nacional',
    year: 2018,
    category: 'leis-br',
    icon: '🔐',
    tipo: 'Lei ordinária',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial e ANPD',
    summary: 'Regula o tratamento de dados pessoais no Brasil, inclusive no ambiente digital, com fundamento na privacidade, na autodeterminação informativa e no livre desenvolvimento da personalidade. Aplica-se a pessoas físicas e jurídicas, públicas e privadas.',
    why: 'Todo sistema, app, campanha de marketing, atendimento ou investigação que manipule dados de pessoas precisa de base legal, finalidade, medidas de segurança e respeito aos direitos do titular. É uma das leis mais cobradas em entrevistas de tecnologia, jurídico e negócios.',
    points: [
      'Princípios do art. 6º: finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação e responsabilização.',
      'Bases legais do art. 7º: consentimento, obrigação legal, administração pública, contrato, legítimo interesse, proteção da vida e da saúde, entre outras.',
      'Dados sensíveis (art. 5º, II): origem racial ou étnica, convicção religiosa, opinião política, saúde, vida sexual, genética e biometria.',
      'Direitos do titular (art. 18): confirmação, acesso, correção, anonimização, portabilidade, eliminação e informação sobre compartilhamento.',
      'Incidentes de segurança (art. 48) devem ser comunicados à ANPD e aos titulares afetados; sanções vão de advertência a multa de até 2% do faturamento, limitada a R$ 50 milhões por infração (art. 52).'
    ],
    articles: [
      { ref: 'Art. 6º, I a X', text: 'Tratamento deve observar finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização.', comment: 'Memorize os dez princípios: são o critério para avaliar qualquer projeto ou política de dados.' },
      { ref: 'Art. 7º', text: 'O tratamento só pode ocorrer nas hipóteses legais: consentimento, cumprimento de obrigação legal, administração pública, estudo, contrato, exercício de direitos, vida, saúde, legítimo interesse ou proteção do crédito.', comment: 'Sem base legal não há tratamento válido. Escolha a base antes de coletar o dado e documente a justificativa.' },
      { ref: 'Art. 18', text: 'O titular tem direito a confirmação, acesso, correção, anonimização, bloqueio, eliminação, portabilidade, informação sobre compartilhamento e revogação do consentimento.', comment: 'Produtos digitais devem oferecer painel de privacidade e canal para atender esses pedidos em prazo razoável.' },
      { ref: 'Art. 46', text: 'Agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas, aptas a proteger os dados de acessos não autorizados e de situações acidentais ou ilícitas.', comment: 'Criptografia, controle de acesso, patch management, backups e logs entram aqui.' },
      { ref: 'Art. 48', text: 'O controlador deve comunicar à ANPD e ao titular a ocorrência de incidente que possa acarretar risco ou dano relevante.', comment: 'Tenha um plano de resposta a incidentes: detectar, conter, avaliar risco, notificar e documentar.' }
    ],
    apply: [
      'Antes de lançar uma funcionalidade, preencha um inventário de dados: qual dado, finalidade, base legal, prazo de retenção e quem acessa.',
      'Em campanhas de marketing, registre o consentimento e ofereça descadastro simples.',
      'Em estudos acadêmicos, anonimize dados pessoais sempre que possível e revise o comitê de ética quando houver seres humanos.'
    ],
    relatedCourses: ['lgpd', 'cx-governanca-dados', 'cx-fbi-lei', 'cx-fbi-ciber', 'cx-fbi-forense-digital'],
    link: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    citation: 'BRASIL. Lei nº 13.709, de 14 de agosto de 2018. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018.'
  },
  {
    id: 'marco-civil',
    title: 'Marco Civil da Internet (Lei nº 12.965/2014)',
    short: 'Marco Civil da Internet',
    org: 'Congresso Nacional',
    year: 2014,
    category: 'leis-br',
    icon: '🌐',
    tipo: 'Lei ordinária',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil. Fixa neutralidade da rede, proteção da privacidade, guarda obrigatória de registros e regime de responsabilidade dos provedores.',
    why: 'É o alicerce jurídico de qualquer produto ou investigação digital: define quando logs devem ser guardados, como dados podem ser requisitados e em que hipóteses a plataforma responde por conteúdo de terceiros.',
    points: [
      'Fundamentos (art. 2º): liberdade de expressão, proteção da privacidade e dos dados pessoais, neutralidade da rede e responsabilização dos agentes.',
      'Neutralidade (art. 9º): provedores devem tratar de forma isonômica qualquer tráfego, sem discriminação por conteúdo, origem, destino ou serviço.',
      'Guarda de registros: conexão por 1 ano (art. 13) e acesso a aplicações por 6 meses (art. 15), em ambiente controlado e seguro.',
      'Responsabilidade civil (arts. 18 a 21): em regra, o provedor de aplicações só responde por conteúdo de terceiros após ordem judicial específica e descumprimento.',
      'Dados cadastrais (art. 22) podem ser requisitados por autoridade administrativa, mediante requisição fundamentada, e registros de conexão/acesso somente por ordem judicial.'
    ],
    articles: [
      { ref: 'Art. 7º', text: 'Direitos do usuário: inviolabilidade da intimidade e vida privada, sigilo do fluxo e das comunicações armazenadas, informação clara sobre coleta e uso de dados e exclusão definitiva dos dados informados.', comment: 'Combine com a LGPD: privacidade e proteção de dados são direitos complementares.' },
      { ref: 'Art. 10', text: 'A guarda e disponibilização de registros de conexão e de acesso a aplicações atende à finalidade de proteção da privacidade e deve ocorrer em ambiente controlado e seguro.', comment: 'Logs não são para monitorar usuários de forma indiscriminada: finalidade, segurança e acesso restrito são exigências legais.' },
      { ref: 'Art. 13 e Art. 15', text: 'Registros de conexão: 1 ano. Registros de acesso a aplicações de internet: 6 meses, para pessoas jurídicas com fins econômicos no Brasil.', comment: 'Decore os prazos: são cobrados em provas e definem a janela de investigação.' },
      { ref: 'Art. 19', text: 'O provedor de aplicações só pode ser responsabilizado civilmente por danos decorrentes de conteúdo gerado por terceiros se, após ordem judicial específica, não tomar as providências cabíveis.', comment: 'Exceção relevante: conteúdos de nudez ou atos sexuais não consentidos (art. 21) têm regime mais protetivo.' }
    ],
    apply: [
      'Ao desenhar um app, defina política de logs, prazo de retenção e controle de acesso antes de ir ao ar.',
      'Em investigações, peça primeiro dados cadastrais (requisição administrativa fundamentada) e depois registros, via ordem judicial.',
      'Estude de forma ética: nunca tente coletar dados de terceiros sem autorização válida.'
    ],
    relatedCourses: ['cx-fbi-ciber', 'cx-fbi-forense-digital', 'cx-fbi-osint', 'hx-conlaw', 'cx-fbi-lei'],
    link: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm',
    citation: 'BRASIL. Lei nº 12.965, de 23 de abril de 2014. Marco Civil da Internet. Brasília, DF: Presidência da República, 2014.'
  },
  {
    id: 'cdc',
    title: 'Código de Defesa do Consumidor (Lei nº 8.078/1990)',
    short: 'Código de Defesa do Consumidor',
    org: 'Congresso Nacional',
    year: 1990,
    category: 'leis-br',
    icon: '🛍️',
    tipo: 'Código',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Disciplina as relações de consumo no Brasil, com normas de ordem pública e interesse social. Traz direitos básicos do consumidor, responsabilidade objetiva dos fornecedores, prazos de reclamação, direito de arrependimento e vedação a cláusulas abusivas.',
    why: 'E-commerce, marketing, contratos, prestação de serviços e atendimento ao cliente passam por aqui. Empreendedores e profissionais de produto precisam conhecer responsabilidade, garantia e publicidade.',
    points: [
      'Direitos básicos (art. 6º): informação clara, proteção contra publicidade enganosa, reparação de danos e facilitação da defesa dos direitos.',
      'Responsabilidade objetiva por fato do produto ou serviço (arts. 12 e 14), independe de culpa em regra.',
      'Vício do produto (art. 18): fornecedor tem 30 dias para sanar; se não resolver, o consumidor escolhe substituição, devolução ou abatimento.',
      'Direito de arrependimento (art. 49): 7 dias para desistir em compras realizadas fora do estabelecimento comercial.',
      'Cláusulas abusivas (art. 51) são nulas de pleno direito, como limitações vexatórias de defesa.'
    ],
    articles: [
      { ref: 'Art. 6º, III', text: 'Informação adequada e clara sobre produtos e serviços, com especificação correta de quantidade, características, composição, qualidade e preço, bem como dos riscos.', comment: 'Atenção às letras miúdas e à rotulagem: transparência é obrigação legal.' },
      { ref: 'Art. 12', text: 'O fabricante, produtor, construtor e importador respondem pelos danos causados por defeitos decorrentes de projeto, fabricação, montagem, fórmulas, manipulação, apresentação ou acondicionamento.', comment: 'Excludentes: não colocou o produto no mercado, defeito inexistente ou culpa exclusiva do consumidor ou de terceiro.' },
      { ref: 'Art. 26', text: 'Prazos para reclamar de vícios aparentes ou de fácil constatação: 30 dias para produtos e serviços não duráveis e 90 dias para duráveis.', comment: 'Vícios ocultos contam a partir do momento em que ficarem evidentes.' },
      { ref: 'Art. 49', text: 'O consumidor pode desistir do contrato, no prazo de 7 dias a contar da assinatura ou do ato de recebimento do produto ou serviço, quando a compra ocorrer fora do estabelecimento comercial.', comment: 'Vale para compras online, por telefone e telemarketing. Regras claras no site evitam litígios.' }
    ],
    apply: [
      'E-commerces devem exibir política de trocas, prazos de entrega, preços totais e canal de atendimento de forma clara antes da compra.',
      'Em publicidade, não use informações enganosas nem omita riscos relevantes.',
      'Em contratos, revise cláusulas de cancelamento, renovação automática e limitação de responsabilidade.'
    ],
    relatedCourses: ['cx-ecommerce', 'cx-consumidor', 'cx-marketing-digital', 'cx-adm'],
    link: 'https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm',
    citation: 'BRASIL. Lei nº 8.078, de 11 de setembro de 1990. Código de Proteção e Defesa do Consumidor. Brasília, DF: Presidência da República, 1990.'
  },
  {
    id: 'cp-brasil',
    title: 'Código Penal (Decreto-Lei nº 2.848/1940)',
    short: 'Código Penal',
    org: 'Presidência da República',
    year: 1940,
    category: 'leis-br',
    icon: '⚖️',
    tipo: 'Código',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Define crimes e penas no Brasil. Divide-se em Parte Geral (aplicação da lei, crime, culpabilidade, penas, extinção da punibilidade) e Parte Especial (tipos penais, como furto, roubo, estelionato e crimes contra a administração pública).',
    why: 'Para investigar, julgar, defender ou estudar segurança pública é indispensável dominar a estrutura do crime: tipicidade, ilicitude, culpabilidade e as elementares de cada tipo penal. Muitas leis especiais complementam o Código.',
    points: [
      'Princípio da legalidade (art. 1º): não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.',
      'Relação de causalidade (art. 13) e critérios de imputação (art. 18): dolo e culpa.',
      'Crimes contra o patrimônio: furto (art. 155), roubo (art. 157), extorsão (art. 159) e estelionato (art. 171).',
      'Crimes contra a administração pública: peculato (art. 312), concussão (art. 316), corrupção passiva (art. 317) e ativa (art. 333).',
      'Leis especiais relevantes: drogas (Lei 11.343/2006), armas (Lei 10.826/2003), lavagem (Lei 9.613/1998) e crimes cibernéticos (Lei 12.737/2012).'
    ],
    articles: [
      { ref: 'Art. 1º', text: 'Não há crime sem lei anterior que o defina. Não há pena sem prévia cominação legal.', comment: 'Legalidade estrita: tipos penais não comportam analogia em prejuízo do réu.' },
      { ref: 'Art. 13', text: 'O resultado, de que depende a existência do crime, somente é imputável a quem lhe deu causa. Considera-se causa a ação ou omissão sem a qual o resultado não teria ocorrido.', comment: 'Base da imputação objetiva; estude também as concausas relativamente e absolutamente independentes.' },
      { ref: 'Art. 155 e Art. 157', text: 'Furto: subtrair coisa móvel alheia para si ou para outrem. Roubo: a mesma subtração mediante grave ameaça ou violência, ou depois de havê-la reduzido à impossibilidade de resistência.', comment: 'A presença de violência ou grave ameaça é o divisor de águas entre furto e roubo.' },
      { ref: 'Art. 171', text: 'Estelionato: obter, para si ou para outrem, vantagem ilícita, em prejuízo alheio, induzindo ou mantendo alguém em erro, mediante artifício, ardil ou qualquer outro meio fraudulento.', comment: 'A fraude eletrônica foi tipificada no § 2º-A pela Lei 14.155/2021, com pena mais severa.' },
      { ref: 'Art. 312 e Art. 317', text: 'Peculato: apropriar-se de dinheiro, valor ou bem público de que tem a posse em razão do cargo. Corrupção passiva: solicitar ou receber vantagem indevida para si ou para outrem.', comment: 'Pilar do combate à corrupção; conecta-se à Lei Anticorrupção e à Lei de Licitações.' }
    ],
    apply: [
      'Ao estudar um caso, identifique tipo penal, elemento subjetivo, resultado e nexo causal antes de discutir pena.',
      'Diferencie crimes comuns, hediondos e equiparados para entender regime de pena e benefícios.',
      'Combine o Código Penal com legislação especial e jurisprudência dos tribunais superiores.'
    ],
    relatedCourses: ['cx-fbi-lei', 'cx-fbi-investigacao', 'cx-penal', 'cx-fbi-financeiro'],
    link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
    citation: 'BRASIL. Decreto-Lei nº 2.848, de 7 de dezembro de 1940. Código Penal. Brasília, DF: Presidência da República, 1940.'
  },
  {
    id: 'cpp',
    title: 'Código de Processo Penal (Decreto-Lei nº 3.689/1941)',
    short: 'Código de Processo Penal',
    org: 'Presidência da República',
    year: 1941,
    category: 'leis-br',
    icon: '🏛️',
    tipo: 'Código',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Regula a investigação, a ação penal e o processo criminal no Brasil: inquérito policial, provas, medidas cautelares, busca e apreensão, prisões e julgamento. Foi atualizado pelo Pacote Anticrime (Lei 13.964/2019), que criou a cadeia de custódia.',
    why: 'É a base processual de qualquer investigação no Brasil: define quem pode investigar, como provas são produzidas e validadas, prazos, direitos do investigado e limites das medidas coercitivas.',
    points: [
      'Inquérito policial (arts. 4º a 23): procedimento administrativo, inquisitivo e dispensável, destinado a colher elementos de informação.',
      'Atribuições do delegado (art. 6º) e iniciativa da ação penal (art. 5º).',
      'Prova pericial (arts. 155 a 184) e cadeia de custódia (arts. 158-A a 158-F).',
      'Busca e apreensão (arts. 240 a 250) e prisão em flagrante (arts. 301 a 310).',
      'Nulidades e garantias do devido processo legal (arts. 563 a 573).'
    ],
    articles: [
      { ref: 'Art. 5º', text: 'A ação penal é pública, salvo quando a lei expressamente a declara privativa do ofendido; a iniciativa cabe ao Ministério Público, ao ofendido ou seu representante, e ao delegado por portaria nos crimes de ação pública incondicionada.', comment: 'Entenda a diferença entre titularidade da ação e presidência do inquérito.' },
      { ref: 'Art. 155', text: 'O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar sua decisão exclusivamente nos elementos informativos colhidos na investigação.', comment: 'Prova produzida no inquérito não basta sozinha para condenar: precisa passar pelo contraditório em juízo.' },
      { ref: 'Art. 158-A a 158-F', text: 'Cadeia de custódia: conjunto de procedimentos para rastrear e documentar a história cronológica do vestígio, com etapas de reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte.', comment: 'É o tema central de perícia e investigação técnica. Falha na custódia pode comprometer a validade da prova.' },
      { ref: 'Art. 240', text: 'A busca e apreensão podem ser determinadas de ofício pelo juiz, requeridas pelo Ministério Público ou representadas pela autoridade policial, quando houver fundada suspeita de que alguém oculta objeto ou elemento de prova.', comment: 'Fundada suspeita deve ser objetiva e motivada; mandados devem observar os requisitos legais.' },
      { ref: 'Art. 302 a 304', text: 'Prisão em flagrante: o agente é preso quando está cometendo o crime, acaba de cometê-lo ou é perseguido logo após em situação que faça presumir a autoria.', comment: 'O auto de prisão em flagrante deve ser comunicado ao juiz, ao MP e à Defensoria em 24h (art. 306, § 1º).' }
    ],
    apply: [
      'Monte checklists de validade da prova: origem lícita, autoridade competente, fundamentação, cadeia de custódia.',
      'Em estudos de caso, diferencie elementos de informação (inquérito) de prova judicializada.',
      'Estude o CPP em paralelo à Constituição e à jurisprudência do STF e STJ.'
    ],
    relatedCourses: ['cx-fbi-lei', 'cx-fbi-investigacao', 'cx-fbi-forense', 'cx-processual'],
    link: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm',
    citation: 'BRASIL. Decreto-Lei nº 3.689, de 3 de outubro de 1941. Código de Processo Penal. Brasília, DF: Presidência da República, 1941.'
  },
  {
    id: 'eca',
    title: 'Estatuto da Criança e do Adolescente (Lei nº 8.069/1990)',
    short: 'ECA — Estatuto da Criança e do Adolescente',
    org: 'Congresso Nacional',
    year: 1990,
    category: 'leis-br',
    icon: '🧒',
    tipo: 'Lei ordinária',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Dispõe sobre a proteção integral à criança e ao adolescente. Fixa direitos fundamentais, prioridade absoluta, medidas de proteção, ato infracional e medidas socioeducativas, além da rede de proteção.',
    why: 'Fundamental para educadores, assistentes sociais, profissionais de saúde, segurança pública e investigadores. Define como o Estado e a sociedade devem agir diante de ameaça ou violação de direitos de crianças e adolescentes.',
    points: [
      'Art. 4º: dever da família, comunidade, sociedade e Poder Público de assegurar, com absoluta prioridade, direitos como vida, saúde, educação e convivência familiar.',
      'Art. 98: medidas de proteção são aplicáveis quando direitos são ameaçados ou violados por ação ou omissão da sociedade, do Estado, dos pais ou em razão da própria conduta.',
      'Art. 101: medidas específicas incluem encaminhamento aos pais, orientação, matrícula obrigatória, acolhimento e inclusão em programas de auxílio.',
      'Art. 103 e 104: ato infracional é a conduta descrita como crime ou contravenção praticada por criança ou adolescente; menores de 18 anos são penalmente inimputáveis.',
      'Art. 112: medidas socioeducativas — advertência, obrigação de reparar o dano, prestação de serviços à comunidade, liberdade assistida, semi-liberdade e internação.'
    ],
    articles: [
      { ref: 'Art. 4º', text: 'É dever da família, da comunidade, da sociedade em geral e do Poder Público assegurar, com absoluta prioridade, a efetivação dos direitos referentes à vida, à saúde, à alimentação, à educação, ao esporte, ao lazer, à profissionalização, à cultura, à dignidade, ao respeito, à liberdade e à convivência familiar e comunitária.', comment: 'Prioridade absoluta significa primazia de atendimento e destinação privilegiada de recursos.' },
      { ref: 'Art. 18', text: 'É dever de todos velar pela dignidade da criança e do adolescente, pondo-os a salvo de qualquer tratamento desumano, violento, aterrorizante, vexatório ou constrangedor.', comment: 'Base para políticas de proteção escolar e combate ao bullying e à violência institucional.' },
      { ref: 'Art. 70', text: 'É dever de todos prevenir a ocorrência de ameaça ou violação dos direitos da criança e do adolescente.', comment: 'Prevenção é política pública: escolas, famílias e serviços de saúde atuam em rede.' },
      { ref: 'Art. 98', text: 'As medidas de proteção à criança e ao adolescente são aplicáveis sempre que os direitos reconhecidos nesta Lei forem ameaçados ou violados por falta, omissão ou abuso dos pais ou responsável, em razão de sua conduta ou em virtude da própria condição.', comment: 'Nem toda medida de proteção pressupõe ato infracional; muitas decorrem de vulnerabilidade social.' }
    ],
    apply: [
      'Em projetos educacionais, inclua protocolos de escuta protegida e encaminhamento à rede de proteção.',
      'Em matérias jornalísticas ou estudos de caso, preserve a identidade de crianças e adolescentes.',
      'Diferencie medidas de proteção (art. 101) de medidas socioeducativas (art. 112).'
    ],
    relatedCourses: ['cx-fbi-forense', 'cx-fbi-entrevista', 'cx-psicologia-desenvolvimento', 'cx-educacao-infantil', 'cx-fbi-investigacao'],
    link: 'https://www.planalto.gov.br/ccivil_03/leis/l8069.htm',
    citation: 'BRASIL. Lei nº 8.069, de 13 de julho de 1990. Estatuto da Criança e do Adolescente. Brasília, DF: Presidência da República, 1990.'
  }
];
