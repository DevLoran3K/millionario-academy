/* Biblioteca — documentos oficiais (parte 4): Normas técnicas e documentos públicos do FBI */
OFFICIAL_DOCS.push(
  {
    id: 'iso-9001',
    title: 'ISO 9001:2015 — Sistemas de Gestão da Qualidade',
    short: 'ISO 9001:2015',
    org: 'ISO',
    year: 2015,
    category: 'normas',
    icon: '📏',
    tipo: 'Norma internacional',
    ambito: 'Internacional',
    fontes: 'ISO — catálogo oficial',
    summary: 'Estabelece requisitos para um Sistema de Gestão da Qualidade (SGQ) orientado à satisfação do cliente e à melhoria contínua. Adota abordagem por processos, pensamento baseado em risco e ciclo PDCA.',
    why: 'Norma de gestão mais adotada no mundo: aparece em indústrias, serviços, laboratórios e até escritórios. Entender seus requisitos ajuda em auditorias, licitações e projetos de melhoria.',
    points: [
      'Abordagem por processos: entradas, atividades, saídas e interações devem ser compreendidas e gerenciadas.',
      'Pensamento baseado em risco: identificar riscos e oportunidades que afetam a conformidade e a satisfação do cliente.',
      'Estrutura de alto nível (HLS) com cláusulas 4 a 10: contexto, liderança, planejamento, suporte, operação, avaliação e melhoria.',
      'Não exige manual da qualidade obrigatório; exige informação documentada necessária ao funcionamento do SGQ.',
      'Melhoria contínua por meio de auditoria interna, análise crítica, não conformidades e ações corretivas.'
    ],
    articles: [
      { ref: 'Cláusula 4 e 5', text: 'A organização deve compreender seu contexto, partes interessadas e escopo do SGQ, com liderança demonstrando comprometimento e foco no cliente.', comment: 'Liderança precisa participar de revisões e prover recursos, não apenas assinar políticas.' },
      { ref: 'Cláusula 6', text: 'Planejamento: tratar riscos e oportunidades, definir objetivos da qualidade mensuráveis e planejar mudanças.', comment: 'Objetivos SMART e indicadores claros são o coração da cláusula.' },
      { ref: 'Cláusula 8', text: 'Operação: planejamento e controle operacional, requisitos de produtos e serviços, projetos, provisão externa, produção e liberação.', comment: 'Controle de fornecedores e rastreabilidade são pontos muito auditados.' },
      { ref: 'Cláusula 9 e 10', text: 'Avaliação de desempenho (monitoramento, medição, auditoria interna, análise crítica) e melhoria (não conformidade, ação corretiva, melhoria contínua).', comment: 'Ação corretiva deve atacar a causa raiz, não apenas o sintoma.' }
    ],
    apply: [
      'Mapeie os processos-chave em SIPOC (fornecedores, entradas, processo, saídas, clientes).',
      'Defina indicadores e metas por processo e revise-os periodicamente.',
      'Registre não conformidades com análise de causa (5 porquês, Ishikawa) e verifique a eficácia da ação.'
    ],
    relatedCourses: ['cx-qualidade', 'cx-producao', 'cx-adm', 'cx-gestao-projetos', 'cx-auditoria'],
    link: 'https://www.iso.org/standard/62085.html',
    citation: 'ISO. ISO 9001:2015 — Sistemas de gestão da qualidade — Requisitos. Genebra: ISO, 2015.'
  },
  {
    id: 'iso-27037',
    title: 'ISO/IEC 27037:2012 — Identificação, Coleta, Aquisição e Preservação de Evidências Digitais',
    short: 'ISO/IEC 27037',
    org: 'ISO/IEC',
    year: 2012,
    category: 'normas',
    icon: '💾',
    tipo: 'Norma internacional',
    ambito: 'Internacional',
    fontes: 'ISO — catálogo oficial',
    summary: 'Diretrizes para lidar com evidências digitais potenciais de forma que sejam preservadas e aceitas em procedimentos disciplinares, administrativos ou judiciais. Define papéis, princípios de integridade e documentação.',
    why: 'Base técnica da perícia digital. Explica por que isolar a cena digital, usar bloqueadores de escrita, calcular hashes, documentar cada passo e manter a cadeia de custódia.',
    points: [
      'Define papéis: responsável pela cena digital (DES), primeiro respondente, coletor, transportador e analista.',
      'Princípios: preservar, evitar alterações, registrar documentação completa, garantir rastreabilidade e integridade.',
      'Processo: identificação, coleta, aquisição (cópia bit a bit quando viável), preservação e transporte.',
      'Uso de hash (MD5/SHA-1/SHA-256) para verificar integridade das cópias.',
      'Documentação de cadeia de custódia com data, hora, responsável e descrição de cada transferência.'
    ],
    articles: [
      { ref: 'Aquisição', text: 'A aquisição pode ser estática (dispositivo desligado) ou dinâmica (dispositivo ligado, com prioridade para dados voláteis, como memória RAM).', comment: 'Decida a ordem de volatilidade: registradores e RAM antes do disco; nunca ligue um dispositivo apreendido sem avaliar o risco de alteração.' },
      { ref: 'Integridade', text: 'Evidências digitais devem ser protegidas contra alteração, com uso de bloqueadores de escrita, mídias forenses estéreis e verificação criptográfica de integridade.', comment: 'Hash antes e depois da cópia demonstráveis são a prova de que nada foi alterado.' },
      { ref: 'Cadeia de custódia', text: 'Registro contínuo que documenta quem manuseou a evidência, quando, onde, por quê e como, desde a apreensão até a apresentação em juízo.', comment: 'Compare com o CPP, arts. 158-A a 158-F: os conceitos de integridade e rastreabilidade são universais.' },
      { ref: 'Documentação', text: 'Todo procedimento deve ser registrado com fotografias, notas, data/hora confiável, responsáveis e resultados de verificação.', comment: 'Relatórios forenses precisam ser reproduzíveis por outro perito.' }
    ],
    apply: [
      'Monte um kit de resposta: bloqueadores de escrita, HDs/mídias forenses, etiquetas, lacres, câmera, formulários de custódia.',
      'Sempre registre hash SHA-256 no início e no fim da aquisição.',
      'Em nuvem, colete por API/exportação auditável e documente data, hora, conta e metadados.'
    ],
    relatedCourses: ['cx-fbi-forense-digital', 'cx-fbi-ciber', 'cx-fbi-investigacao', 'cx-fbi-forense', 'cx-fbi-dna'],
    link: 'https://www.iso.org/standard/44381.html',
    citation: 'ISO/IEC. ISO/IEC 27037:2012 — Guidelines for identification, collection, acquisition and preservation of digital evidence. Genebra: ISO, 2012.'
  },
  {
    id: 'fbi-qas-dna',
    title: 'FBI Quality Assurance Standards for Forensic DNA Testing Laboratories (2020)',
    short: 'FBI QAS — Laboratórios de DNA Forense',
    org: 'Federal Bureau of Investigation — Laboratory Division',
    year: 2020,
    category: 'fbi',
    icon: '🧬',
    tipo: 'Padrão de qualidade',
    ambito: 'Estados Unidos (referência internacional)',
    fontes: 'fbi.gov — Laboratory Quality Assurance Standards',
    summary: 'Padrões de garantia da qualidade exigidos dos laboratórios que realizam testes de DNA forense para o sistema de justiça criminal dos EUA e para inclusão de perfis em bancos como o CODIS. Abrange organização, pessoal, instalações, validação, análise, revisão, auditorias e proficiência.',
    why: 'É a espinha dorsal da qualidade em genética forense: explica por que validação de métodos, controles, revisão por pares e auditorias são obrigatórias antes de um perfil entrar no CODIS.',
    points: [
      'Programa de qualidade documentado: manual de QA, responsabilidades e revisão anual.',
      'Competência e treinamento do pessoal: qualificação técnica, educação continuada e testes de proficiência.',
      'Controle de evidências e amostras: recebimento, armazenamento, rastreabilidade e prevenção de contaminação.',
      'Validação de métodos e software: estudos de precisão, reprodutibilidade, sensibilidade e limites.',
      'Revisão técnica e administrativa dos relatórios; auditorias internas e externas; ações corretivas documentadas.'
    ],
    articles: [
      { ref: 'Pessoal e treinamento', text: 'Analistas e revisores técnicos precisam de qualificação comprovada: graduação relevante, treinamento, testes de competência e proficiência semestral/anual conforme o escopo.', comment: 'Garantia da qualidade começa pelas pessoas: sem competência comprovada, o resto não se sustenta.' },
      { ref: 'Validação', text: 'Antes de usar um método ou software na rotina, o laboratório deve validar seu desempenho (limites, precisão, sensibilidade, reprodutibilidade) e documentar os resultados.', comment: 'Vale para kits de extração, PCR, eletroforese, análise de dados e softwares de genotipagem probabilística.' },
      { ref: 'Revisão dos relatórios', text: 'Todo relatório deve passar por revisão técnica por outro analista qualificado e por revisão administrativa antes da liberação.', comment: 'A dupla checagem reduz erros de transcrição e interpretação, que podem levar a condenações injustas.' },
      { ref: 'Auditorias e proficiência', text: 'Auditorias anuais e testes de proficiência periódicos avaliam a conformidade e a competência do laboratório; falhas geram planos de ação corretiva.', comment: 'Documente não conformidades, causa raiz, ação corretiva e verificação de eficácia.' }
    ],
    apply: [
      'Estude o QAS junto com as diretrizes SWGDAM: um define qualidade, o outro orienta a interpretação.',
      'Em laboratórios didáticos, simule um manual de QA com controle de amostras e revisão por pares.',
      'Questões de prova costumam explorar revisão técnica, validação e testes de proficiência.'
    ],
    relatedCourses: ['cx-fbi-dna', 'cx-fbi-forense', 'cx-fbi-investigacao', 'cx-fbi-academia'],
    link: 'https://www.fbi.gov/services/laboratory/quality-assurance-and-standards',
    citation: 'FEDERAL BUREAU OF INVESTIGATION. Quality Assurance Standards for Forensic DNA Testing Laboratories. Washington, DC: FBI Laboratory, 2020.'
  },
  {
    id: 'fbi-swgdam',
    title: 'SWGDAM Interpretation Guidelines for Autosomal STR Typing (2017)',
    short: 'SWGDAM — Diretrizes de Interpretação STR',
    org: 'Scientific Working Group on DNA Analysis Methods (SWGDAM)',
    year: 2017,
    category: 'fbi',
    icon: '🔬',
    tipo: 'Diretrizes técnicas',
    ambito: 'Estados Unidos (referência internacional)',
    fontes: 'swgdam.org / fbi.gov',
    summary: 'Diretrizes técnicas para interpretar perfis de STR autossômicos em genética forense: validação, limites analíticos e estocásticos, determinação de número de contribuintes, misturas, dropout/drop-in, estatística e critérios para pesquisa no CODIS.',
    why: 'Explica como um perfil de DNA é de fato interpretado — e por que amostras mistas e de baixa qualidade exigem modelos estatísticos sofisticados, em vez de comparação visual simples.',
    points: [
      'Validação interna de limiares (thresholds): analítico, estocástico, homozigoto e de mistura.',
      'Interpretação de perfis únicos e de misturas: número mínimo de contribuintes, componentes obrigatórios e possíveis.',
      'Fenômenos a considerar: degradação, inibição, drop-out, drop-in, stutter, picos pull-up e contaminação.',
      'Abordagens estatísticas: razão de verossimilhança (LR), probabilidades de exclusão e programas probabilísticos validados.',
      'Critérios de elegibilidade para o CODIS: quantidade mínima de loci, qualidade e políticas de pesquisa.',
      'Relatórios devem explicar limitações, premissas e conclusões em linguagem compreensível.'
    ],
    articles: [
      { ref: 'Limiares analíticos', text: 'Definem a altura mínima de pico para que um alelo seja reconhecido; limiares estocásticos indicam quando efeitos de baixa quantidade de DNA tornam a interpretação incerta.', comment: 'Valide os limiares com estudos internos do laboratório; documente a base estatística.' },
      { ref: 'Misturas', text: 'Em misturas, o analista deve determinar o número de contribuintes e classificar alelos como obrigatórios ou possíveis, documentando premissas.', comment: 'Misturas de dois ou mais contribuintes são comuns em vestígios de contato e exigem softwares probabilísticos.' },
      { ref: 'Interpretação estatística', text: 'A força da evidência é frequentemente expressa por razão de verossimilhança (LR), comparando a probabilidade das evidências sob as hipóteses de acusação e defesa.', comment: 'LR não é probabilidade de culpa; é o peso da evidência para atualizar crenças prévias.' },
      { ref: 'CODIS', text: 'Perfis elegíveis são pesquisados nos índices do CODIS (forense, condenados, desaparecidos, vestígios); correspondências passam por confirmação e revisão.', comment: 'Correspondência de banco de dados é pista investigativa, não prova final: exige confirmação e contexto.' }
    ],
    apply: [
      'Ao estudar um caso, separe: dados brutos (eletroferograma), interpretação (alelos) e conclusão estatística (LR).',
      'Treine leitura de eletroferogramas: eixo x (tamanho em pares de bases), eixo y (RFU) e painéis de loci.',
      'Sempre questione premissas: número de contribuintes, população de referência e limitações do software.'
    ],
    relatedCourses: ['cx-fbi-dna', 'cx-fbi-forense', 'cx-fbi-investigacao', 'cx-fbi-academia'],
    link: 'https://www.swgdam.org/',
    citation: 'SCIENTIFIC WORKING GROUP ON DNA ANALYSIS METHODS. SWGDAM Interpretation Guidelines for Autosomal STR Typing by Forensic DNA Testing Laboratories. 2017.'
  },
  {
    id: 'fbi-nibrs',
    title: 'FBI Uniform Crime Reporting (UCR) Program e NIBRS',
    short: 'FBI UCR / NIBRS',
    org: 'Federal Bureau of Investigation — Criminal Justice Information Services (CJIS)',
    year: 2021,
    category: 'fbi',
    icon: '📊',
    tipo: 'Sistema nacional de estatísticas criminais',
    ambito: 'Estados Unidos',
    fontes: 'fbi.gov — Crime Data Explorer / UCR',
    summary: 'Programa nacional de estatísticas criminais dos EUA. O NIBRS (National Incident-Based Reporting System) coleta dados detalhados por incidente: ofensas, vítimas, autores, propriedade, armas e circunstâncias, substituindo a contagem sumária do SRS.',
    why: 'Mostra como dados criminais são estruturados para análise, policiamento baseado em evidências e políticas públicas. Útil para quem estuda análise criminal, inteligência e gestão policial.',
    points: [
      'UCR: programa iniciado em 1930; coleta voluntária de dados de agências policiais locais, estaduais e federais.',
      'NIBRS: sistema incident-based com 52 ofensas do Grupo A (mais graves e detalhadas) e 10 do Grupo B (menos graves, dados de prisão).',
      'Fim da hierarchy rule: no NIBRS todas as ofensas de um incidente são registradas, não apenas a mais grave.',
      'Segmentos de registro: administrativo, incidente, ofensa, vítima, autor, prisão, propriedade e circunstâncias.',
      'Aplicações: análise de hotspots, hate crimes, uso de força, prevenção e transparência pública.'
    ],
    articles: [
      { ref: 'Incidente', text: 'Unidade básica do NIBRS: um ou mais offenses cometidos no mesmo local e momento, por um ou mais autores, contra uma ou mais vítimas.', comment: 'Entender a definição de incidente evita dupla contagem e distorções estatísticas.' },
      { ref: 'Group A offenses', text: '52 ofensas criminais com coleta detalhada de vítimas, autores, relações, armas, drogas e circunstâncias.', comment: 'Inclui homicídio, agressão, roubo, furto, fraude, crimes sexuais, crimes cibernéticos e outros.' },
      { ref: 'Hierarchy rule', text: 'Regra antiga do SRS que registrava apenas a ofensa mais grave de um incidente; foi eliminada no NIBRS para retratar todas as ofensas.', comment: 'A mudança melhora a análise de crimes conexos e violência doméstica.' },
      { ref: 'Qualidade dos dados', text: 'Agências revisam e validam registros antes do envio; o FBI publica relatórios anuais e o Crime Data Explorer para consulta pública.', comment: 'Dados abertos permitem pesquisas independentes e checagem de políticas públicas.' }
    ],
    apply: [
      'Em análise criminal, normalize dados por população, área e período antes de comparar cidades.',
      'Estude o dicionário de dados do NIBRS para entender como incidentes são codificados.',
      'Conecte estatística criminal a prevenção e alocação de recursos, evitando apenas viés punitivo.'
    ],
    relatedCourses: ['cx-fbi-investigacao', 'cx-fbi-inteligencia', 'cx-fbi-perfilacao', 'cx-fbi-academia', 'cx-analise-dados'],
    link: 'https://www.fbi.gov/how-we-can-help-you/more-fbi-services-and-information/ucr',
    citation: 'FEDERAL BUREAU OF INVESTIGATION. Uniform Crime Reporting (UCR) Program — National Incident-Based Reporting System (NIBRS). Washington, DC: FBI CJIS Division.'
  },
  {
    id: 'fbi-ic3',
    title: 'FBI Internet Crime Complaint Center (IC3) — Relatórios Anuais e Categorias de Fraude',
    short: 'FBI IC3',
    org: 'Federal Bureau of Investigation — Internet Crime Complaint Center',
    year: 2024,
    category: 'fbi',
    icon: '🌐',
    tipo: 'Centro de denúncias e relatórios',
    ambito: 'Estados Unidos (impacto global)',
    fontes: 'ic3.gov — relatórios anuais',
    summary: 'O IC3 recebe denúncias de crimes cibernéticos e publica relatórios anuais com padrões, categorias e tendências de fraudes na internet. É referência mundial para estudar engenharia social, fraude financeira digital e resposta a incidentes.',
    why: 'Mostra o cenário real de crimes digitais: categorias mais denunciadas, táticas de criminosos e recomendação de reportar rapidamente. Base para aulas de cibersegurança, OSINT e crimes financeiros.',
    points: [
      'Canal oficial de denúncia: qualquer pessoa pode registrar um incidente em ic3.gov (não é emergência; em caso de perigo imediato ligue para a polícia local).',
      'Categorias recorrentes: Business Email Compromise (BEC), phishing/spoofing, ransomware, fraude de investimento, suporte técnico falso, extorsão e sextorsão.',
      'Business Email Compromise (BEC): fraude que usa e-mails comprometidos para desviar pagamentos ou obter dados; alta perda financeira.',
      'Tendências: uso de IA por criminosos (deepfakes, texto sintético), fraudes com criptomoedas e esquemas de suporte técnico.',
      'Parcerias: IC3 atua com FBI field offices, grupos de resposta a incidentes e autoridades internacionais.'
    ],
    articles: [
      { ref: 'BEC', text: 'Business Email Compromise: criminosos se passam por executivos, fornecedores ou clientes para induzir transferências e compartilhamento de dados sensíveis.', comment: 'Verificação por segundo canal e regras de aprovação de pagamentos são controles essenciais.' },
      { ref: 'Phishing/Spoofing', text: 'Envio de mensagens fraudulentas que imitam marcas ou pessoas confiáveis para roubar credenciais, instalar malware ou obter dados.', comment: 'Treine usuários, implemente MFA resistente a phishing e monitore domínios semelhantes.' },
      { ref: 'Ransomware', text: 'Malware que criptografa dados e exige resgate; denúncias enfatizam não incentivar pagamento e acionar plano de resposta e recuperação.', comment: 'Backups offline, segmentação de rede e testes de restauração reduzem o impacto.' },
      { ref: 'Denúncia', text: 'Denunciantes fornecem dados do incidente, contas envolvidas, valores, datas e evidências disponíveis; os dados alimentam relatórios e inteligência.', comment: 'Quanto mais rápido o reporte, maior a chance de bloqueio de transações e contenção.' }
    ],
    apply: [
      'Use as categorias do IC3 para montar um catálogo de riscos e treinamentos de conscientização.',
      'Em simulações de phishing (com autorização), meça cliques e taxas de reporte, não apenas punições.',
      'Estude os relatórios anuais em vez de apenas manchetes: observe tendências por faixa etária, região e canal.'
    ],
    relatedCourses: ['cx-fbi-ciber', 'cx-fbi-financeiro', 'cx-fbi-forense-digital', 'cx-fbi-osint', 'ciber'],
    link: 'https://www.ic3.gov/',
    citation: 'FEDERAL BUREAU OF INVESTIGATION. Internet Crime Report. Washington, DC: Internet Crime Complaint Center (IC3), edições anuais.'
  }
);
