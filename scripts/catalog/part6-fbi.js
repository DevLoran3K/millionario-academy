/* Catálogo de cursos — parte 6: FBI & Investigação (18 cursos, 300 aulas cada)
   Formação no padrão de cursos profissionais: da Academia do FBI (Quantico)
   às ciências forenses, inteligência, forense digital, direito e gestão de crises.
   Todos os cursos têm 2 aulas de abertura próprias (track) + 298 geradas. */
module.exports = [
  {
    key: 'fbi', cat: 'FBI & Investigação', tag: 'FBI · 300 aulas',
    mix: ['osint', 'ciber', 'redteam', 'blueteam', 'devsecops', 'lgpd', 'redes', 'ia', 'sql', 'psicologia', 'harvard-justice', 'harvard-negotiation', 'harvard-leadership'],
    track: [
      'Ética, legalidade e direitos fundamentais em toda ação investigativa',
      'Preservação de cena, vestígios e cadeia de custódia (CPP, art. 158-A a 158-F)',
      'Método científico aplicado à investigação: hipótese, evidência, refutação e relatório',
      'Entrevista, interrogatório e negociação baseados em evidências',
      'Análise de dados, inteligência e OSINT com rastreabilidade das fontes',
      'Comunicação de crise, relatórios técnicos e testemunho em juízo'
    ],
    topics: [
      'História e estrutura do FBI', 'Academia do FBI em Quantico', 'Ética e código de conduta federal',
      'Ciclo da investigação criminal', 'Teoria dos três indícios e método hipotético-dedutivo', 'Isolamento e preservação da cena de crime',
      'Cadeia de custódia passo a passo', 'Coleta e acondicionamento de vestígios', 'Fotografia e croqui forense',
      'Papiloscopia e impressões latentes', 'Genética forense e perfis STR', 'Interpretação de misturas de DNA',
      'Bancos de dados CODIS e IAFIS/NGI', 'Balística interna, externa e terminal', 'Confronto balístico e NIBIN',
      'Química e toxicologia forense', 'Documentoscopia e grafoscopia', 'Forense digital e evidências eletrônicas',
      'Aquisição e hashing de mídias', 'Análise de dispositivos móveis', 'Ciclo de inteligência',
      'OSINT e pegada digital', 'Análise estruturada de inteligência', 'Contrainteligência e segurança operacional',
      'Crimes cibernéticos e resposta a incidentes', 'Ransomware e extorsão digital', 'Fraudes financeiras e BEC',
      'Lavagem de dinheiro e rastreamento de ativos', 'Criptoativos em investigações', 'Perfilamento criminal e análise comportamental',
      'Entrevista e interrogatório (métodos PEACE e baseados em ciência)', 'Negociação em crises e reféns', 'Contraterrorismo e prevenção à radicalização',
      'Proteção de infraestruturas críticas', 'Direito aplicado à investigação federal', 'Mandados, buscas e Quarta Emenda',
      'Cooperação internacional e cartas rogatórias', 'Gestão de crises e comando de incidentes', 'Relatórios, depoimentos e testemunho em juízo',
      'Estudos de caso e lições aprendidas'
    ],
    courses: [
      ['cx-fbi-academia', 'FBI Academy: Formação do Agente Especial', '🕵️', 'Da admissão em Quantico ao primeiro caso: treinamento físico, tiro, defesa pessoal, ética, Direito, ciências forenses e investigação federal.'],
      ['cx-fbi-investigacao', 'Investigação Criminal Federal: Teoria e Prática', '🔎', 'Ciclo da investigação, coleta de evidências, hipóteses, vigilância, relatórios, cadeia de custódia e estudos de caso reais do FBI.'],
      ['cx-fbi-inteligencia', 'Inteligência Estratégica e Ciclo de Inteligência', '📡', 'Fontes, coleta, análise, disseminação, análise estruturada, indicadores de alerta, contrainteligência e apoio à decisão.'],
      ['cx-fbi-osint', 'OSINT: Inteligência de Fontes Abertas e Investigações Digitais', '🌐', 'Coleta ética em fontes abertas, pegadas digitais, registros públicos, geolocalização, mídias sociais e relatórios de inteligência.'],
      ['cx-fbi-forense', 'Ciências Forenses e Criminalística', '🔬', 'Isolamento de cena, vestígios, química, toxicologia, biologia, balística, documentos e cadeia de custódia aplicada à perícia.'],
      ['cx-fbi-dna', 'Genética Forense: DNA, STR e CODIS', '🧬', 'Coleta, extração, quantificação, PCR, eletroforese capilar, interpretação de perfis, SWGDAM, QAS e busca em bancos CODIS.'],
      ['cx-fbi-impressoes', 'Papiloscopia, Impressões Digitais e Biometria', '👆', 'Datiloscopia, pontos característicos, revelação de impressões latentes, AFIS, IAFIS/NGI, rastreamento palmar e identificação humana.'],
      ['cx-fbi-ciber', 'Divisão Cibernética do FBI: Crimes e Defesa', '💻', 'Ameaças cibernéticas, intrusões, ransomware, fraude eletrônica, resposta a incidentes, evidências digitais e cooperação internacional.'],
      ['cx-fbi-forense-digital', 'Forense Digital e Evidências Eletrônicas', '🗄️', 'Preservação, aquisição, hashing, análise de discos, memória, celulares, nuvem e cadeia de custódia de evidências digitais.'],
      ['cx-fbi-perfilacao', 'Perfilamento Criminal e Análise Comportamental', '🧠', 'Análise comportamental, psicologia criminal, assinatura e modus operandi, análise de vínculo, ameaças e apoio investigativo.'],
      ['cx-fbi-entrevista', 'Entrevista, Interrogatório e Negociação', '🗣️', 'Métodos baseados em ciência, PEACE, escuta ativa, detecção de inconsistências, confissões confiáveis, reféns e comunicação tática.'],
      ['cx-fbi-terrorismo', 'Contraterrorismo e Segurança Nacional', '🛡️', 'Prevenção, radicalização, monitoramento legal, cooperação interagências, proteção de infraestruturas críticas e gestão de crises.'],
      ['cx-fbi-financeiro', 'Crimes Financeiros, Fraudes e Lavagem de Dinheiro', '💰', 'Fraudes corporativas, esquemas Ponzi, BEC, cripto, rastreamento de ativos, PLD/FT, cooperação e recuperação de valores.'],
      ['cx-fbi-balistica', 'Balística Forense, Trajetória e Explosivos', '🎯', 'Armas de fogo, projéteis, estriamento, confronto balístico, NIBIN, trajetória, resíduos de tiro e resposta a explosivos.'],
      ['cx-fbi-documentos', 'Documentoscopia, Grafoscopia e Fraudes Documentais', '📄', 'Análise de documentos, escrita manual, assinaturas, alterações, documentos de segurança, passaportes e perícia de falsificações.'],
      ['cx-fbi-casos', 'Grandes Casos do FBI: Estudos Investigativos', '🗂️', 'Análise de casos marcantes: metodologia, erros e acertos, perfilamento, análise de vínculo, imprensa, provas e lições para investigadores.'],
      ['cx-fbi-lei', 'Direito Aplicado à Investigação Federal', '⚖️', 'Quarta Emenda, mandados, buscas, Miranda, cadeia de custódia, devido processo, cooperação internacional e contraste com o processo penal brasileiro.'],
      ['cx-fbi-lideranca', 'Liderança, Gestão de Crises e Comando', '🚨', 'Comando de incidentes, tomada de decisão sob pressão, comunicação de crise, negociação, trabalho em equipe e liderança ética.']
    ]
  }
];
