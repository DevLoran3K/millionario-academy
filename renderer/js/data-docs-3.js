/* Biblioteca — documentos oficiais (parte 3): Segurança, Tecnologia e Normas */
OFFICIAL_DOCS.push(
  {
    id: 'crimes-ciberneticos',
    title: 'Lei dos Crimes Cibernéticos (Lei nº 12.737/2012) e Lei nº 14.155/2021',
    short: 'Lei Carolina Dieckmann + Fraudes Eletrônicas',
    org: 'Congresso Nacional',
    year: 2012,
    category: 'seguranca',
    icon: '🖥️',
    tipo: 'Leis ordinárias',
    ambito: 'Brasil',
    fontes: 'Planalto — textos oficiais',
    summary: 'A Lei 12.737/2012 tipificou a invasão de dispositivo informático e alterou o Código Penal; a Lei 14.155/2021 agravou penas de furto e estelionato cometidos por meio eletrônico ou informático. Juntas, formam a base do direito penal digital brasileiro.',
    why: 'Profissionais de segurança, desenvolvedores, peritos e empreendedores digitais precisam conhecer os limites legais de testes de intrusão, acesso a sistemas e proteção de dados de usuários.',
    points: [
      'Art. 154-A do Código Penal (incluído pela Lei 12.737/2012): invadir dispositivo informático alheio, conectado ou não à rede, com violação indevida de mecanismo de segurança e fim de obter, adulterar ou destruir dados, ou instalar vulnerabilidades.',
      'Formas qualificadas: prejuízo econômico, obtenção de comunicações privadas, segredos industriais ou informações sigilosas, e difusão desses dados.',
      'Lei 14.155/2021: aumentou penas do furto qualificado mediante fraude eletrônica (art. 155, § 4º-B) e tipificou a fraude eletrônica (art. 171, § 2º-A), com reclusão de 4 a 8 anos e multa.',
      'Ações penais e representações: atenção às condições de procedibilidade e à competência quando o crime é praticado em rede.',
      'Lei 12.965/2014 (Marco Civil) e Lei 13.709/2018 (LGPD) complementam a proteção de dados e registros.'
    ],
    articles: [
      { ref: 'CP, art. 154-A', text: 'Invadir dispositivo informático alheio, conectado ou não à rede de computadores, mediante violação indevida de mecanismo de segurança e com o fim de obter, adulterar ou destruir dados ou informações sem autorização expressa ou tácita do titular.', comment: 'Exige violação de mecanismo de segurança e finalidade específica. Testes autorizados (pentest com escopo assinado) são lícitos.' },
      { ref: 'CP, art. 154-A, § 3º', text: 'Qualifica-se a pena se da invasão resulta obtenção de conteúdo de comunicações eletrônicas privadas, segredos industriais, comerciais ou informações sigilosas, ou controle remoto não autorizado do dispositivo.', comment: 'Sanções mais graves para vazamento de dados e espionagem digital.' },
      { ref: 'CP, art. 171, § 2º-A', text: 'Fraude eletrônica: obter vantagem ilícita em prejuízo de outrem mediante artifício, ardil ou qualquer outro meio fraudulento, valendo-se de dispositivo eletrônico ou informático, com reclusão de 4 a 8 anos e multa.', comment: 'Pena superior ao estelionato comum; causas de aumento para vítimas idosas ou vulneráveis (Lei 14.155/2021).' },
      { ref: 'CP, art. 155, § 4º-B', text: 'Furto mediante fraude eletrônica, com destruição ou rompimento de obstáculo à subtração de valores.', comment: 'Aplicado a golpes bancários digitais e invasão de contas; conecta-se à análise de evidências digitais.' }
    ],
    apply: [
      'Em testes de segurança, sempre tenha autorização escrita, escopo definido e canal de comunicação.',
      'Em aplicações financeiras, implemente autenticação multifator, antifraude e registro de auditoria.',
      'Ao investigar incidentes, preserve evidências com hash e cadeia de custódia antes de qualquer análise.'
    ],
    relatedCourses: ['cx-fbi-ciber', 'cx-fbi-forense-digital', 'redteam', 'blueteam', 'devsecops', 'cx-fbi-lei'],
    link: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm',
    citation: 'BRASIL. Lei nº 12.737, de 30 de novembro de 2012. Brasília, DF: Presidência da República, 2012. BRASIL. Lei nº 14.155, de 27 de maio de 2021. Brasília, DF: Presidência da República, 2021.'
  },
  {
    id: 'gdpr',
    title: 'Regulamento Geral sobre a Proteção de Dados da União Europeia (GDPR — Regulamento UE 2016/679)',
    short: 'GDPR',
    org: 'Parlamento Europeu e Conselho da União Europeia',
    year: 2016,
    category: 'seguranca',
    icon: '🇪🇺',
    tipo: 'Regulamento',
    ambito: 'União Europeia (efeito extraterritorial)',
    fontes: 'EUR-Lex — texto oficial',
    summary: 'Marco europeu de proteção de dados pessoais que influenciou a LGPD brasileira. Estabelece princípios, bases legais, direitos dos titulares, obrigações de controladores e operadores, notificação de violações e sanções severas.',
    why: 'Empresas que oferecem bens ou serviços a pessoas na União Europeia ou monitoram seu comportamento precisam cumprir o GDPR. Comparar GDPR e LGPD é essencial para atuação internacional em privacidade e segurança.',
    points: [
      'Princípios (art. 5º): licitude, lealdade e transparência; limitação de finalidade; minimização; exatidão; limitação de conservação; integridade e confidencialidade; responsabilidade (accountability).',
      'Bases legais (art. 6º): consentimento, execução de contrato, obrigação legal, interesses vitais, tarefa pública e interesses legítimos.',
      'Direitos dos titulares (arts. 15 a 22): acesso, retificação, apagamento (direito ao esquecimento), limitação, portabilidade, oposição e decisões automatizadas.',
      'Notificação de violações à autoridade de controle em até 72 horas após o conhecimento (art. 33), quando houver risco.',
      'Sanções (art. 83): multas de até 20 milhões de euros ou 4% do faturamento global anual, o que for maior.'
    ],
    articles: [
      { ref: 'Art. 5º', text: 'Dados pessoais devem ser tratados de forma lícita, leal e transparente, para finalidades determinadas, com minimização e limitação de conservação, garantindo integridade, confidencialidade e responsabilidade.', comment: 'Os sete princípios funcionam como teste rápido para qualquer projeto de dados.' },
      { ref: 'Art. 6º', text: 'O tratamento é lícito somente se houver consentimento, contrato, obrigação legal, interesses vitais, tarefa de interesse público ou interesses legítimos.', comment: 'Diferentemente da LGPD, o GDPR não tem hipótese autônoma de proteção ao crédito; comparações são frequentes em provas.' },
      { ref: 'Art. 17', text: 'Direito ao apagamento: o titular pode obter a eliminação de dados quando não forem mais necessários, quando retirar o consentimento ou quando o tratamento for ilícito.', comment: 'Conhecido como direito ao esquecimento; tem exceções (liberdade de expressão, obrigação legal, interesse público).' },
      { ref: 'Art. 33', text: 'Em caso de violação de dados pessoais, o controlador notifica a autoridade de controle sem demora injustificada e, sempre que possível, até 72 horas após tomar conhecimento.', comment: 'Exige plano de resposta a incidentes documentado e critérios para avaliar risco aos titulares.' }
    ],
    apply: [
      'Faça um registro de atividades de tratamento (ROPA) e mantenha políticas de retenção.',
      'Em produtos com usuários europeus, implemente consentimento granular e opções de portabilidade e exclusão.',
      'Compare cada requisito do GDPR com a LGPD para desenhar programas de privacidade globais.'
    ],
    relatedCourses: ['lgpd', 'cx-governanca-dados', 'cx-fbi-ciber', 'hx-conlaw', 'cx-fbi-lei'],
    link: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
    citation: 'UNIÃO EUROPEIA. Regulamento (UE) 2016/679 do Parlamento Europeu e do Conselho, de 27 de abril de 2016. Jornal Oficial da União Europeia, 2016.'
  },
  {
    id: 'nist-csf',
    title: 'NIST Cybersecurity Framework (CSF) 2.0',
    short: 'NIST CSF 2.0',
    org: 'National Institute of Standards and Technology (EUA)',
    year: 2024,
    category: 'seguranca',
    icon: '🛡️',
    tipo: 'Framework voluntário',
    ambito: 'Internacional',
    fontes: 'NIST — publicação oficial',
    summary: 'Estrutura de referência para gestão de riscos cibernéticos, aplicável a organizações de qualquer porte. A versão 2.0 ampliou o escopo e criou a função GOVERN, com seis funções: Govern, Identify, Protect, Detect, Respond e Recover.',
    why: 'É uma das linguagens mais usadas no mercado de segurança para estruturar programas, comunicar maturidade a executivos e organizar controles. Cai em certificações e entrevistas técnicas.',
    points: [
      'GOVERN (GV): estratégia de segurança, papéis e responsabilidades, política, gestão de riscos, cadeia de suprimentos e supervisão.',
      'IDENTIFY (ID): inventário de ativos, ambiente de negócio, avaliação de riscos e melhoria.',
      'PROTECT (PR): gestão de identidades, conscientização, proteção de dados, plataformas e infraestrutura.',
      'DETECT (DE): monitoramento contínuo, detecção de eventos adversos e análise.',
      'RESPOND (RS) e RECOVER (RC): resposta a incidentes, comunicação, mitigação e restauração.'
    ],
    articles: [
      { ref: 'Core', text: 'A estrutura essencial organizada por funções, categorias e subcategorias, com referências informativas a normas como ISO/IEC 27001 e CIS Controls.', comment: 'Use o Core para mapear controles existentes e identificar lacunas sem começar do zero.' },
      { ref: 'Profiles', text: 'Perfis descrevem o estado atual (Current) e o estado-alvo (Target) de segurança cibernética da organização.', comment: 'A diferença entre os perfis orienta o plano de ação e o orçamento de segurança.' },
      { ref: 'Tiers', text: 'Quatro níveis de implementação da gestão de riscos: Parcial, Informado pelo Risco, Repetível e Adaptativo.', comment: 'Tiers não medem maturidade de controles específicos, mas o grau de governança e integração com a gestão de riscos.' },
      { ref: 'GOVERN', text: 'Novidade da versão 2.0: a função Govern pode ser adotada por qualquer organização, independentemente do setor, e enfatiza a responsabilidade da liderança.', comment: 'Conecte com ISO 27001 (cláusula 5 — liderança) e com requisitos de conselhos e alta administração.' }
    ],
    apply: [
      'Faça um assessment com base nas subcategorias e classifique maturidade atual e alvo.',
      'Estruture o plano de segurança em torno das seis funções e apresente indicadores por função.',
      'Integre com ISO 27001 e CIS Controls usando as referências informativas do framework.'
    ],
    relatedCourses: ['blueteam', 'cloud-security', 'devsecops', 'cx-fbi-ciber', 'cx-fbi-forense-digital'],
    link: 'https://www.nist.gov/cyberframework',
    citation: 'NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY. The NIST Cybersecurity Framework (CSF) 2.0. NIST CSWP 29. Gaithersburg, MD: NIST, 2024.'
  },
  {
    id: 'owasp-top10',
    title: 'OWASP Top 10:2021 — Riscos de Segurança em Aplicações Web',
    short: 'OWASP Top 10',
    org: 'OWASP Foundation',
    year: 2021,
    category: 'seguranca',
    icon: '🕸️',
    tipo: 'Referência técnica',
    ambito: 'Internacional',
    fontes: 'owasp.org — página oficial',
    summary: 'Lista de conscientização dos dez riscos mais críticos em segurança de aplicações web, elaborada por comunidade aberta com base em dados de vulnerabilidades reais. Muito usada em revisões de código, pentests e programas de AppSec.',
    why: 'É o vocabulário básico de segurança de aplicações: toda pessoa que desenvolve, testa ou revisa sistemas deve reconhecer essas categorias e saber mitigá-las.',
    points: [
      'A01 — Broken Access Control (controle de acesso quebrado).',
      'A02 — Cryptographic Failures (falhas criptográficas).',
      'A03 — Injection (injeção: SQL, comandos, XSS em contextos específicos).',
      'A04 — Insecure Design e A05 — Security Misconfiguration.',
      'A06 — Vulnerable and Outdated Components; A07 — Identification and Authentication Failures; A08 — Software and Data Integrity Failures; A09 — Security Logging and Monitoring Failures; A10 — Server-Side Request Forgery (SSRF).'
    ],
    articles: [
      { ref: 'A01:2021', text: 'Controle de acesso quebrado: falhas que permitem visualizar, alterar ou excluir dados de outros usuários ou executar funções fora das permissões.', comment: 'Mitigações: negação por padrão, verificação server-side, testes automatizados de autorização e IDs não sequenciais.' },
      { ref: 'A03:2021', text: 'Injeção: dados não confiáveis interpretados como comandos ou consultas (SQL, NoSQL, SO, ORM, templates).', comment: 'Use consultas parametrizadas, validação de entrada, escape contextual e privilégio mínimo no banco.' },
      { ref: 'A07:2021', text: 'Falhas de identificação e autenticação: senhas fracas, reutilização de credenciais, ausência de MFA e gestão de sessão inadequada.', comment: 'Implemente MFA, limite tentativas, bloqueie sessões após logout e monitore credential stuffing.' },
      { ref: 'A10:2021', text: 'Server-Side Request Forgery: a aplicação busca um recurso remoto sem validar a URL fornecida pelo usuário.', comment: 'Mitigações: allowlist de destinos, bloqueio de IPs internos e redes segregadas.' }
    ],
    apply: [
      'Inclua verificações de OWASP Top 10 no code review e nos testes de segurança.',
      'Priorize correções pelo risco de negócio e implemente logging e monitoramento (A09).',
      'Estude o OWASP ASVS para requisitos detalhados e o Cheat Sheet Series para receitas de correção.'
    ],
    relatedCourses: ['ciber', 'devsecops', 'redteam', 'blueteam', 'cx-fbi-ciber', 'cx-fbi-forense-digital'],
    link: 'https://owasp.org/Top10/',
    citation: 'OWASP FOUNDATION. OWASP Top 10:2021 — The Ten Most Critical Web Application Security Risks. 2021.'
  },
  {
    id: 'iso-27001',
    title: 'ISO/IEC 27001:2022 — Sistemas de Gestão de Segurança da Informação',
    short: 'ISO/IEC 27001:2022',
    org: 'ISO/IEC',
    year: 2022,
    category: 'normas',
    icon: '📐',
    tipo: 'Norma internacional',
    ambito: 'Internacional',
    fontes: 'ISO — catálogo oficial',
    summary: 'Norma que especifica requisitos para estabelecer, implementar, manter e melhorar um Sistema de Gestão de Segurança da Informação (SGSI). A versão 2022 reorganizou o Anexo A em 93 controles distribuídos em quatro temas.',
    why: 'É a norma mais reconhecida para certificação de segurança da informação. Empresas exigem ISO 27001 em licitações, contratos com bancos e due diligence de fornecedores.',
    points: [
      'Abordagem por processos e pensamento baseado em risco (PDCA) aplicado à segurança da informação.',
      'Cláusulas 4 a 10: contexto da organização, liderança, planejamento, suporte, operação, avaliação de desempenho e melhoria.',
      'Anexo A (2022): 93 controles em 4 temas — organizacionais (37), pessoas (8), físicos (14) e tecnológicos (34).',
      'Avaliação de riscos e tratamento de riscos são obrigatórios e devem ser documentados.',
      'Certificação envolve auditoria interna, auditoria de certificação e manutenção periódica.'
    ],
    articles: [
      { ref: 'Cláusula 4', text: 'A organização deve determinar questões internas e externas, partes interessadas e o escopo do SGSI.', comment: 'Escopo mal definido é a principal causa de auditorias problemáticas.' },
      { ref: 'Cláusula 6', text: 'Planejamento: ações para riscos e oportunidades, avaliação de riscos de segurança da informação e declaração de aplicabilidade.', comment: 'Use metodologia consistente de avaliação (probabilidade x impacto) e revise anualmente.' },
      { ref: 'Anexo A — tema tecnológico', text: '34 controles cobrindo gestão de identidades, criptografia, segurança de redes, desenvolvimento seguro, monitoramento e resposta a incidentes.', comment: 'Os novos controles de 2022 incluem inteligência de ameaças, segurança em nuvem e prevenção de vazamento de dados.' },
      { ref: 'Cláusula 9 e 10', text: 'Monitoramento, medição, auditoria interna, análise crítica pela direção, não conformidade e melhoria contínua.', comment: 'Segurança da informação é ciclo: medir, revisar e melhorar continuamente.' }
    ],
    apply: [
      'Comece pelo escopo e pela avaliação de riscos antes de escolher controles.',
      'Mapeie controles ISO 27001 com NIST CSF e LGPD para evitar duplicidade de políticas.',
      'Mantenha evidências de treinamento, análise crítica, auditorias e ações corretivas.'
    ],
    relatedCourses: ['blueteam', 'cloud-security', 'cx-governanca-dados', 'cx-fbi-ciber', 'devsecops', 'cx-qualidade'],
    link: 'https://www.iso.org/standard/27001',
    citation: 'ISO/IEC. ISO/IEC 27001:2022 — Information security, cybersecurity and privacy protection — Information security management systems — Requirements. Genebra: ISO, 2022.'
  }
);
