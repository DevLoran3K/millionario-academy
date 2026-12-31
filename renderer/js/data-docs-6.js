/* Biblioteca — documentos oficiais (parte 6): Saúde, Enfermagem e Delitos Informáticos
   Nova categoria: saude (Medicina & Saúde). Documentos alinhados aos cursos
   profissionais de Medicina, Enfermagem, Farmacologia e Segurança Ofensiva (Kali). */
DOC_CATEGORIES.push({ id: 'saude', name: 'Saúde & Legislação Sanitária', icon: '🏥' });

OFFICIAL_DOCS.push(
  {
    id: 'sus-8080',
    title: 'Lei nº 8.080/1990 — Lei Orgânica da Saúde (Sistema Único de Saúde)',
    short: 'Lei 8.080/1990 — SUS',
    org: 'Congresso Nacional — Presidência da República',
    year: 1990,
    category: 'saude',
    icon: '🏥',
    tipo: 'Lei federal ordinária',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Dispõe sobre as condições para a promoção, proteção e recuperação da saúde, a organização e o funcionamento dos serviços correspondentes e dá outras providências. É a lei estruturante do Sistema Único de Saúde (SUS): define princípios, diretrizes, competências dos entes federativos, atribuições dos serviços e regras de financiamento e participação privada.',
    why: 'Todo profissional de saúde, gestor ou estudante que atua no Brasil precisa entender os princípios do SUS (universalidade, integralidade, equidade, descentralização e participação social) e os limites da iniciativa privada. É base para concursos, estágios, prática clínica e gestão de serviços de saúde.',
    points: [
      'A saúde é direito fundamental do ser humano e o Estado deve prover as condições indispensáveis ao seu pleno exercício (art. 2º).',
      'Determinantes e condicionantes da saúde incluem alimentação, moradia, saneamento, meio ambiente, trabalho, renda, educação, transporte e lazer (art. 3º).',
      'Princípios e diretrizes (art. 7º): universalidade de acesso, integralidade da assistência, equidade, descentralização, regionalização e hierarquização, participação da comunidade e publicidade.',
      'Competências federal, estadual e municipal são detalhadas nos arts. 16 a 19; o município assume papel central na execução dos serviços de atenção básica.',
      'A iniciativa privada pode participar de forma complementar, preferencialmente por entidades filantrópicas e sem fins lucrativos (art. 24), conforme as regras do SUS.',
      'A participação popular ocorre por meio das Conferências e dos Conselhos de Saúde (art. 37), órgãos colegiados de caráter permanente e deliberativo.',
      'O financiamento e a gestão orçamentária são disciplinados nos arts. 30 a 36 e alterados por normas posteriores (ex.: Lei Complementar nº 141/2012).'
    ],
    articles: [
      { ref: 'Art. 2º', text: 'A saúde é um direito fundamental do ser humano, devendo o Estado prover as condições indispensáveis ao seu pleno exercício.', comment: 'Fundamento constitucional e legal do SUS: conecta o direito à saúde (art. 196 da CF) ao dever do Estado.' },
      { ref: 'Art. 3º', text: 'Os níveis de saúde expressam a organização social e econômica do País; a saúde tem como determinantes e condicionantes, entre outros, alimentação, moradia, saneamento básico, meio ambiente, trabalho, renda, educação, transporte, lazer e acesso a bens e serviços essenciais.', comment: 'Explica por que saúde não se resolve só com consultas: condições sociais determinam o processo saúde-doença.' },
      { ref: 'Art. 7º', text: 'As ações e serviços públicos de saúde e os serviços privados contratados ou conveniados que integram o SUS obedecem a princípios como universalidade, integralidade, equidade, descentralização e participação da comunidade.', comment: 'Memorize os cinco princípios-âncora: universalidade, integralidade, equidade, descentralização e participação social.' },
      { ref: 'Art. 24', text: 'Quando as suas disponibilidades forem insuficientes para garantir a cobertura assistencial à população de uma determinada área, o SUS pode recorrer aos serviços ofertados pela iniciativa privada, em caráter complementar.', comment: 'A rede privada não substitui o SUS: participa de forma complementar, mediante contrato e fiscalização.' }
    ],
    apply: [
      'Em estágios e provas, use os princípios do art. 7º para justificar decisões de acolhimento, encaminhamento e organização de fluxos assistenciais.',
      'Ao analisar um caso de gestão, verifique se a conduta respeita integralidade e equidade, não apenas a disponibilidade financeira.',
      'Compare a Lei 8.080/1990 com a Constituição (arts. 196 a 200) e com a Lei Complementar 141/2012 para entender o financiamento do SUS.'
    ],
    relatedCourses: ['cx-med-medicina', 'cx-med-enfermagem', 'cx-med-emergencia', 'cx-med-fisiologia', 'cx-med-farmacologia'],
    link: 'https://www.planalto.gov.br/ccivil_03/leis/l8080.htm',
    citation: 'BRASIL. Lei nº 8.080, de 19 de setembro de 1990. Dispõe sobre as condições para a promoção, proteção e recuperação da saúde, a organização e o funcionamento dos serviços correspondentes e dá outras providências. Diário Oficial da União, Brasília, DF, 20 set. 1990.'
  },
  {
    id: 'anvisa-9782',
    title: 'Lei nº 9.782/1999 — Sistema Nacional de Vigilância Sanitária e criação da ANVISA',
    short: 'Lei 9.782/1999 — ANVISA',
    org: 'Congresso Nacional — Presidência da República',
    year: 1999,
    category: 'saude',
    icon: '🔬',
    tipo: 'Lei federal ordinária',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Define o Sistema Nacional de Vigilância Sanitária (SNVS), cria a Agência Nacional de Vigilância Sanitária (ANVISA) e o Conselho Nacional de Vigilância Sanitária, e disciplina a competência da União para regular, registrar, controlar, fiscalizar e inspecionar produtos, serviços, ambientes e processos que possam afetar a saúde pública.',
    why: 'Quem atua em saúde, farmácia, enfermagem, alimentos, cosméticos, dispositivos médicos ou gestão hospitalar lida diariamente com regras da ANVISA. Conhecer a lei esclarece o papel do SNVS na proteção da saúde e os limites entre vigilância sanitária e demais áreas de regulação.',
    points: [
      'A vigilância sanitária abrange ações de promoção e proteção da saúde, prevenção e controle de riscos, inclusive os decorrentes do ambiente, da produção e circulação de bens e da prestação de serviços de interesse da saúde.',
      'Compete à ANVISA coordenar o SNVS, propor normas, conceder registros e autorizações, fiscalizar e autuar estabelecimentos, produtos e serviços.',
      'O SNVS é integrado por órgãos e entidades da administração pública federal, estadual, distrital e municipal, com competências compartilhadas (arts. 6º a 10).',
      'Cabe à agência a regulação sanitária de portos, aeroportos e fronteiras, além de programas como farmacovigilância, tecnovigilância, hemovigilância e inspeção de boas práticas.',
      'As decisões e normas da ANVISA devem seguir processos transparentes, com participação social e evidência técnica; a lei prevê taxas e receitas próprias para financiamento.',
      'A atuação da agência se articula com o SUS, o Ministério da Saúde e os demais sistemas de vigilância, sem substituir as competências locais no atendimento e na inspeção sanitária.'
    ],
    articles: [
      { ref: 'Art. 1º', text: 'O Sistema Nacional de Vigilância Sanitária compreende o conjunto de ações definido pelo § 1º do art. 6º e pelos arts. 15 a 18 da Lei nº 8.080/1990, executado por instituições da administração pública direta e indireta da União, dos Estados, do Distrito Federal e dos Municípios, que exerçam atividades de regulação, normatização, controle e fiscalização na área de vigilância sanitária.', comment: 'Mostra que vigilância sanitária é rede integrada (SNVS), não apenas a ANVISA.' },
      { ref: 'Art. 6º', text: 'A Agência Nacional de Vigilância Sanitária terá por finalidade institucional promover a proteção da saúde da população, por intermédio do controle sanitário das cadeias produtivas de bens e serviços submetidos à vigilância sanitária.', comment: 'Finalidade institucional: proteger a saúde com controle sanitário das cadeias produtivas.' },
      { ref: 'Art. 8º', text: 'Compete à Agência proceder à revisão e ao acompanhamento da legislação na área de vigilância sanitária, coordenar o SNVS, estabelecer normas e padrões, conceder registros e autorizações e fiscalizar o cumprimento das normas.', comment: 'A ANVISA regula, normatiza, autoriza e fiscaliza — com poder de polícia sanitária.' },
      { ref: 'Art. 15', text: 'A Agência poderá determinar a apreensão, interdição cautelar ou definitiva de produtos, matérias-primas, equipamentos e estabelecimentos que representem risco à saúde.', comment: 'Medidas sanitárias são instrumento de proteção coletiva diante de risco comprovado e têm rito próprio.' }
    ],
    apply: [
      'Ao estudar farmacologia ou enfermagem, relacione cada classe de produto (medicamento, dispositivo, cosmético, alimento) às regras de registro e boas práticas da ANVISA.',
      'Em simulações de gestão hospitalar, diferencie notificação de eventos adversos (farmacovigilância/tecnovigilância) de conduta clínica individual.',
      'Leia normas técnicas da ANVISA junto com os conceitos de qualidade e segurança do paciente, citando sempre o texto oficial atualizado.'
    ],
    relatedCourses: ['cx-med-farmacologia', 'cx-med-enfermagem', 'cx-med-medicina', 'cx-med-emergencia', 'cx-med-fisiologia'],
    link: 'https://www.planalto.gov.br/ccivil_03/leis/l9782.htm',
    citation: 'BRASIL. Lei nº 9.782, de 26 de janeiro de 1999. Define o Sistema Nacional de Vigilância Sanitária, cria a Agência Nacional de Vigilância Sanitária, e dá outras providências. Diário Oficial da União, Brasília, DF, 27 jan. 1999.'
  },
  {
    id: 'enfermagem-7498',
    title: 'Lei nº 7.498/1986 — Regulamentação do Exercício Profissional da Enfermagem',
    short: 'Lei 7.498/1986 — Enfermagem',
    org: 'Congresso Nacional — Presidência da República',
    year: 1986,
    category: 'saude',
    icon: '👩‍⚕️',
    tipo: 'Lei federal ordinária (regulamentada pelo Decreto nº 94.406/1987)',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial; COFEN',
    summary: 'Regulamenta o exercício da enfermagem no Brasil e dispõe sobre as atividades privativas do enfermeiro, suas atribuições gerais e as funções de técnicos de enfermagem, auxiliares de enfermagem e parteiras. Distribui responsabilidades conforme a complexidade da assistência e a formação de cada categoria.',
    why: 'É a base legal da prática de enfermagem: define o que cada profissional pode fazer, quem responde por cuidados de maior complexidade e como funciona a supervisão. Essencial para estudantes, técnicos e enfermeiros atuarem com segurança jurídica e ética.',
    points: [
      'O exercício da enfermagem é livre em todo o território nacional, observadas as normas legais e os princípios éticos da profissão (art. 1º).',
      'São privativas do enfermeiro a consulta de enfermagem, a prescrição da assistência, os cuidados diretos a pacientes graves com risco de morte e os cuidados de maior complexidade técnica (art. 11).',
      'O enfermeiro também exerce direção, chefia, planejamento, pesquisa, educação e coordenação de serviços de enfermagem, além de participação em políticas de saúde.',
      'O técnico de enfermagem exerce atividades de nível médio, assistindo o enfermeiro e executando procedimentos de maior complexidade sob supervisão indireta.',
      'O auxiliar de enfermagem exerce atividades de nível fundamental, sob supervisão direta do enfermeiro, e a parteira exerce atividades obstétricas em situações previstas na lei.',
      'A lei foi regulamentada pelo Decreto nº 94.406/1987, que detalha atribuições e situações de emergência; o Código de Ética dos Profissionais de Enfermagem complementa as normas de conduta.'
    ],
    articles: [
      { ref: 'Art. 1º', text: 'É livre o exercício de qualquer das atividades profissionais de enfermagem em todo o território nacional, observadas as disposições contidas nesta lei.', comment: 'Reconhece a enfermagem como profissão regulamentada, com exigências próprias de formação e registro.' },
      { ref: 'Art. 11', text: 'O Enfermeiro exerce todas as atividades de enfermagem, cabendo-lhe privativamente a direção do órgão de enfermagem, a consulta, a prescrição da assistência, os cuidados diretos a pacientes graves e os cuidados de maior complexidade técnica.', comment: 'Lista as atividades privativas do enfermeiro: é o núcleo legal das competências profissionais.' },
      { ref: 'Art. 12', text: 'O Técnico de Enfermagem exerce as atividades auxiliares, de nível médio técnico, atribuídas à equipe de enfermagem, cabendo-lhe assistir o Enfermeiro e executar procedimentos de maior complexidade técnica sob supervisão indireta.', comment: 'Mostra a atuação em equipe: o técnico participa da assistência de maior complexidade com supervisão do enfermeiro.' },
      { ref: 'Art. 13', text: 'O Auxiliar de Enfermagem exerce atividades de nível médio, de natureza repetitiva, envolvendo serviços auxiliares de enfermagem sob supervisão direta do Enfermeiro.', comment: 'A diferença entre supervisão direta e indireta é um ponto frequente em concursos e na organização do cuidado.' }
    ],
    apply: [
      'Em atividades práticas e estágios, associe cada procedimento ao profissional habilitado e à forma de supervisão prevista na lei.',
      'Ao discutir casos de delegação, pergunte: a atividade é privativa do enfermeiro? Qual o nível de complexidade e de supervisão exigido?',
      'Estude a Lei 7.498/1986 em conjunto com o Decreto 94.406/1987 e o Código de Ética do COFEN para responder questões de conduta e responsabilidade.'
    ],
    relatedCourses: ['cx-med-enfermagem', 'cx-med-medicina', 'cx-med-emergencia', 'cx-med-farmacologia', 'cx-med-fisiologia'],
    link: 'https://www.planalto.gov.br/ccivil_03/leis/l7498.htm',
    citation: 'BRASIL. Lei nº 7.498, de 25 de junho de 1986. Dispõe sobre a regulamentação do exercício da enfermagem, e dá outras providências. Diário Oficial da União, Brasília, DF, 26 jun. 1986.'
  },
  {
    id: 'lei-12737',
    title: 'Lei nº 12.737/2012 — Delitos Informáticos (alterações ao Código Penal)',
    short: 'Lei 12.737/2012 — Delitos Informáticos',
    org: 'Congresso Nacional — Presidência da República',
    year: 2012,
    category: 'seguranca',
    icon: '💻',
    tipo: 'Lei federal ordinária (altera o Decreto-Lei nº 2.848/1940 — Código Penal)',
    ambito: 'Brasil',
    fontes: 'Planalto — texto oficial',
    summary: 'Conhecida como Lei Carolina Dieckmann, alterou o Código Penal para tipificar a invasão de dispositivo informático e outros crimes digitais (arts. 154-A, 266 e 298), além de disciplinar a interrupção de serviço telemático e a modificação de dados. O art. 154-A foi posteriormente alterado pela Lei nº 14.155/2021, que ampliou as penas e incluiu qualificadoras.',
    why: 'Define com precisão o limite legal entre teste de segurança autorizado e crime: invadir dispositivo alheio violando mecanismo de segurança, mesmo sem obter dados, é conduta típica. É leitura obrigatória para profissionais de segurança ofensiva, infraestrutura, suporte e qualquer pessoa que faça testes ou auditorias.',
    points: [
      'O art. 154-A pune invadir dispositivo informático alheio, conectado ou não à rede, mediante violação indevida de mecanismo de segurança, com o fim de obter, adulterar ou destruir dados sem autorização do titular ou de instalar vulnerabilidades.',
      'A pena original era de detenção de 3 meses a 1 ano e multa; a Lei nº 14.155/2021 alterou o art. 154-A para reclusão de 1 a 4 anos e multa, incluindo novas formas qualificadas.',
      'A invasão é qualificada quando resulta em obtenção de conteúdo de comunicações, dados sigilosos ou vantagem econômica, ou quando atinge sistemas de saúde, segurança pública, defesa, administração pública ou concessões de serviços públicos.',
      'O art. 266 § 2º pune interromper ou perturbar serviço telemático ou de informação de utilidade pública, ou impedir ou dificultar o seu restabelecimento.',
      'O art. 298 pune a modificação ou alteração não autorizada de sistema de comunicações ou de dados telemáticos.',
      'Autorização escrita e escopo definido são o que separam teste de segurança legítimo de conduta criminosa; testes em laboratório isolado próprio não configuram invasão a dispositivo alheio.'
    ],
    articles: [
      { ref: 'Art. 2º (art. 154-A do CP)', text: 'Invadir dispositivo informático de uso alheio, conectado ou não à rede de computadores, com o fim de obter, adulterar ou destruir dados ou informações sem autorização expressa ou tácita do usuário do dispositivo ou de instalar vulnerabilidades para obter vantagem ilícita.', comment: 'Redação original de 2012; a Lei 14.155/2021 deu nova redação e aumentou as penas — consulte sempre a versão atualizada.' },
      { ref: 'Art. 2º, §§ do art. 154-A', text: 'Nas mesmas penas incorre quem produz, oferece, distribui, vende ou difunde dispositivo ou programa de computador com o intuito de permitir a prática de invasão de dispositivo informático.', comment: 'Atenção: distribuir ou vender malware com essa finalidade também é crime, não apenas invadir.' },
      { ref: 'Art. 3º (art. 266, § 2º do CP)', text: 'Interromper ou perturbar serviço telemático ou de informação de utilidade pública, ou impedir ou dificultar-lhe o restabelecimento.', comment: 'Aplica-se a ataques de negação de serviço contra serviços de utilidade pública.' },
      { ref: 'Art. 4º (art. 298 do CP)', text: 'Modificar ou alterar, sem autorização, sistema de comunicações ou de dados telemáticos.', comment: 'Alterar configurações ou dados de terceiros sem permissão é conduta típica autônoma.' }
    ],
    apply: [
      'Antes de qualquer teste de segurança, documente autorização escrita com escopo, alvos, datas e contato — o que está fora do escopo é proibido.',
      'Em aulas de Kali, mantenha todo o tráfego em laboratório host-only/NAT isolado com VMs próprias e nunca aponte ferramentas para redes ou sistemas de terceiros.',
      'Ao estudar notícias de incidentes, identifique qual conduta se enquadra no art. 154-A, 266 ou 298 e quais qualificadoras poderiam incidir.'
    ],
    relatedCourses: ['cx-kali-kali', 'cx-kali-redes', 'cx-kali-web', 'cx-kali-wifi', 'cx-kali-forense'],
    link: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm',
    citation: 'BRASIL. Lei nº 12.737, de 30 de novembro de 2012. Dispõe sobre a tipificação criminal de delitos informáticos; altera o Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal); e dá outras providências. Diário Oficial da União, Brasília, DF, 3 dez. 2012.'
  }
);
