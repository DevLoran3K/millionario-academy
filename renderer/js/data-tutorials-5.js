/* Biblioteca — tutoriais práticos (parte 5): Medicina & Saúde e Kali Linux
   Novas categorias: medicina, kali (além de servidores, ferramentas e estudo
   declaradas nas partes 6 e 7). Novos mockups: prontuario, medico, emergencia.
   Segurança: práticas clínicas e ofensivas são educativas, com dados fictícios
   e laboratório autorizado (ver avisos em cada tutorial). */
TUTORIAL_CATEGORIES.push(
  { id: 'medicina', name: 'Medicina & Saúde', icon: '🩺' },
  { id: 'kali', name: 'Kali & Segurança Ofensiva', icon: '🐉' },
  { id: 'servidores', name: 'Servidores & Infraestrutura', icon: '🖥️' },
  { id: 'ferramentas', name: 'Crie Sua Ferramenta', icon: '🛠️' },
  { id: 'estudo', name: 'Estudo, Pesquisa & Método', icon: '📚' }
);

Object.assign(TUTORIAL_MOCKS, {
  prontuario: {
    app: 'Prontuário Eletrônico (simulação)', icon: '📋', accent: '#22c55e', file: 'caso-ficticio-042',
    sidebarTitle: 'Navegação', sidebar: ['Pacientes (fictícios)', 'Atendimento', 'Anamnese', 'Exame físico', 'Hipóteses', 'Plano SOAP'],
    toolbar: ['Salvar rascunho', 'Adicionar nota', 'Assinar (simulação)', 'Imprimir resumo'],
    panelTitle: 'Campos SOAP', panel: ['S — Subjetivo', 'O — Objetivo', 'A — Avaliação', 'P — Plano', 'Sinais de alarme'],
    timeline: ['Queixa (QP)', 'HDA', 'Antecedentes', 'Exame', 'Conduta'],
    canvasTitle: 'Evolução do caso (fictício)',
    canvas: '<div class="mk-ev"><div class="mk-ev-item"><b>QP</b><span>Dor torácica há 2 horas (fictício)</span></div><div class="mk-ev-item"><b>HDA</b><span>Início súbito, aperto, irradia para braço esquerdo</span></div><div class="mk-ev-item"><b>SOAP</b><span>S registrado · O com sinais vitais · A com hipóteses · P definido</span></div></div>',
    zones: {
      sidebar: { label: 'Navegação do caso', hint: 'Percurso do atendimento: anamnese → exame → hipóteses → plano SOAP.' },
      toolbar: { label: 'Ações do prontuário', hint: 'Salve rascunho, adicione notas e só depois finalize o registro.' },
      canvas: { label: 'Evolução', hint: 'Cada campo do SOAP deve ser legível por outro profissional sem sua ajuda.' },
      panel: { label: 'Campos SOAP', hint: 'Separe o relato (S) dos achados (O), da avaliação (A) e do plano (P).' },
      timeline: { label: 'Linha do atendimento', hint: 'Siga a ordem: queixa, história, antecedentes, exame e conduta.' }
    }
  },
  medico: {
    app: 'Sinais Vitais — Simulação', icon: '🩺', accent: '#ef4444', file: 'afericao-adulto',
    sidebarTitle: 'Procedimentos', sidebar: ['PA auscultatória', 'Pulso radial', 'Frequência respiratória', 'Temperatura', 'SpO2', 'Antropometria'],
    toolbar: ['Iniciar aferição', 'Cronômetro 60 s', 'Registrar valores', 'Limpar'],
    panelTitle: 'Referências (adulto)', panel: ['PA < 120/80 mmHg', 'FC 60–100 bpm', 'FR 12–20 irpm', 'T 35,8–37,5 °C', 'SpO2 ≥ 95%'],
    timeline: ['Repouso 5 min', 'PA', 'FC/FR', 'T/SpO2', 'Registro'],
    canvasTitle: 'Painel do paciente simulado',
    canvas: '<div class="mk-grid"><div class="mk-grid-row mk-grid-head"><i>Vital</i><i>Valor</i><i>Unidade</i><i>Hora</i></div><div class="mk-grid-row"><i>PA</i><i>118/76</i><i>mmHg</i><i>09:10</i></div><div class="mk-grid-row"><i>FC</i><i>72</i><i>bpm</i><i>09:12</i></div><div class="mk-grid-row"><i>FR</i><i>16</i><i>irpm</i><i>09:13</i></div><div class="mk-grid-row"><i>SpO2</i><i>98</i><i>%</i><i>09:14</i></div></div>',
    zones: {
      sidebar: { label: 'Procedimentos de aferição', hint: 'Cada sinal vital tem técnica própria; comece sempre pelo repouso.' },
      toolbar: { label: 'Controles da medição', hint: 'Use cronômetro de 60 s para pulso e respiração e registre na hora.' },
      canvas: { label: 'Valores aferidos', hint: 'Compare com as referências, mas interprete no contexto clínico do caso.' },
      panel: { label: 'Referências', hint: 'Valores de referência orientam a leitura; alterações exigem reavaliação.' },
      timeline: { label: 'Sequência', hint: 'Repouso → PA → pulso/FR → temperatura/SpO2 → registro com hora.' }
    }
  },
  emergencia: {
    app: 'Simulação de Emergência — ABCDE', icon: '🚨', accent: '#f97316', file: 'parada-cardiorrespiratoria',
    sidebarTitle: 'Protocolo', sidebar: ['A — Via aérea', 'B — Ventilação', 'C — Circulação', 'D — Neurológico', 'E — Exposição', 'Reavaliar'],
    toolbar: ['Iniciar RCP', 'Metrônomo 110/min', 'DEA — analisar', 'Registrar tempo'],
    panelTitle: 'Ciclo de RCP', panel: ['30 compressões', '2 ventilações', '5–6 cm de profundidade', 'Trocar compressor em 2 min', 'Ritmo: FV/TV'],
    timeline: ['0–2 min', '2–4 min', '4–6 min', 'Debriefing'],
    canvasTitle: 'Cenário de laboratório (manequim)',
    canvas: '<div class="mk-ev"><div class="mk-ev-item"><b>Reconhecimento</b><span>Inconsciente + sem respiração normal em 10 s</span></div><div class="mk-ev-item"><b>RCP</b><span>100–120/min · 5–6 cm · retorno completo do tórax</span></div><div class="mk-ev-item"><b>DEA</b><span>Ligar, analisar, afastar todos e chocar se indicado</span></div></div>',
    zones: {
      sidebar: { label: 'ABCDE', hint: 'Avalie em ordem e trate o problema que ameaça a vida antes de avançar.' },
      toolbar: { label: 'Ações da parada', hint: 'Inicie compressões cedo, use metrônomo e registre o tempo de cada ciclo.' },
      canvas: { label: 'Cenário', hint: 'Transporte e execução do protocolo no manequim, sem pausas desnecessárias.' },
      panel: { label: 'Qualidade da RCP', hint: 'Profundidade, frequência, retorno completo e troca de compressor a cada 2 minutos.' },
      timeline: { label: 'Ciclos e debriefing', hint: 'Cada ciclo de 2 minutos é registrado; o debriefing fecha o aprendizado.' }
    }
  }
});

TUTORIALS.push(
  {
    id: 'med-anamnese', tool: 'Anamnese clínica', name: 'Anamnese completa: da queixa principal à síntese clínica', category: 'medicina', icon: '🩺', color: '#10b981', level: 'iniciante', minutes: 35, mockId: 'prontuario',
    tagline: 'Escuta ativa, HDA em cronologia, antecedentes, revisão de sistemas e síntese em uma frase.',
    intro: 'A anamnese é a ferramenta diagnóstica mais poderosa da clínica: bem conduzida, orienta o exame físico e os exames complementares. Aqui você treina um roteiro completo com paciente simulado e dados fictícios.',
    steps: [
      { t: 'Prepare o cenário e abra com escuta ativa', d: 'Escolha um caso fictício (idade, queixa, contexto), sente-se na mesma altura do paciente simulado, apresente-se e pergunte de forma aberta: "o que o trouxe aqui?". Deixe-o falar sem interromper e anote a queixa principal (QP) nas palavras dele, com o tempo de início.', zone: 'sidebar', tip: 'Comece pela QP espontânea: ela costuma ser o motivo real da consulta.' },
      { t: 'Desdobre a HDA em cronologia', d: 'Investigue a história da doença atual: início (súbito ou gradual), localização, caráter, intensidade (0 a 10), irradiação, fatores de melhora e piora, sintomas associados e evolução até agora. Use perguntas abertas primeiro e fechadas depois para completar lacunas.', zone: 'timeline', tip: 'Ordene a HDA como uma linha do tempo: início → evolução → estado atual.' },
      { t: 'Colha antecedentes, hábitos e contexto', d: 'Pergunte doenças prévias, cirurgias, alergias, medicamentos em uso (nome, dose, frequência), vacinas, tabaco, álcool, sono, alimentação, atividade física, história familiar e condições de moradia/trabalho. Registre também o que o paciente nega.', zone: 'panel', tip: 'Antecedentes e hábitos mudam a probabilidade de cada hipótese diagnóstica.' },
      { t: 'Faça a revisão de sistemas', d: 'Percorra cabeça aos pés com perguntas direcionadas: geral, pele, cabeça/pescoço, respiratório, cardiovascular, digestório, urinário, neurológico, musculoesquelético e psíquico. Anote sintomas positivos e negativos relevantes para o caso.', zone: 'canvas', tip: 'Sintomas negativos (ex.: "nega febre") também têm valor diagnóstico.' },
      { t: 'Dirija o exame físico a partir da história', d: 'Liste as manobras do exame físico que confirmam ou afastam cada hipótese. Execute em paciente simulado/manequim na ordem clássica (inspeção, palpação, percussão, ausculta) e registre achados com localização e lado.', zone: 'toolbar', tip: 'Exame físico sem pergunta clínica vira coleta de achados sem utilidade.' },
      { t: 'Feche com a síntese clínica e o registro', d: 'Escreva em uma frase: idade + QP + tempo + achado-chave, e liste 2 a 4 hipóteses hierarquizadas. Registre tudo em SOAP no prontuário simulado e comunique o plano ao paciente, incluindo sinais de alarme e retorno.', zone: 'canvas', tip: 'Se você não consegue resumir o caso em 4 linhas, a anamnese ainda tem lacunas.' }
    ],
    shortcuts: [['QP', 'Queixa principal nas palavras do paciente, com tempo'], ['HDA', 'História da doença atual em cronologia'], ['OPQRST', 'Início, fatores, qualidade, irradiação, intensidade e tempo'], ['SOAP', 'Subjetivo, Objetivo, Avaliação e Plano'], ['Síntese em 1 frase', 'Idade + QP + tempo + achado-chave']],
    practice: 'Em dupla ou com um caso escrito fictício, conduza a anamnese completa em 10 minutos, escreva a síntese em uma frase e registre SOAP no formulário. Peça ao colega para dizer o que ficou vago.',
    checklist: ['QP e HDA cronológica registradas nas palavras do paciente', 'Antecedentes, hábitos e alergias completos', 'Revisão de sistemas com positivos e negativos relevantes', 'Síntese em uma frase e hipóteses hierarquizadas', 'Registro SOAP compreensível por outro profissional'],
    errors: ['Disparar perguntas fechadas em sequência e enviesar as respostas.', 'Interromper o paciente antes de ele terminar a queixa principal.', 'Anotar interpretações no lugar do relato e esquecer alergias e medicamentos em uso.'],
    relatedCourses: ['cx-med-medicina', 'cx-med-semiologia', 'cx-med-fisiologia', 'cx-med-enfermagem', 'cx-med-farmacologia']
  },
  {
    id: 'med-sinais-vitais', tool: 'Sinais vitais', name: 'Sinais vitais na prática: PA, pulso, respiração, temperatura e SpO2', category: 'medicina', icon: '📊', color: '#ef4444', level: 'iniciante', minutes: 30, mockId: 'medico',
    tagline: 'Técnica correta de aferição, valores de referência, erros que alteram a leitura e registro com hora.',
    intro: 'Sinais vitais são a primeira triagem de gravidade em qualquer atendimento. Aprender a técnica correta evita leituras falsamente alteradas e permite reconhecer deterioração clínica cedo, com registro rastreável.',
    steps: [
      { t: 'Prepare o paciente e o material', d: 'Explique o procedimento, mantenha o paciente sentado ou deitado em repouso por 5 minutos, com pernas descruzadas e bexiga vazia. Separe esfigmomanômetro com manguito adequado à circunferência do braço, estetoscópio, termômetro, oxímetro e cronômetro.', zone: 'sidebar', tip: 'Manguito estreito superestima e manguito largo subestima a pressão arterial.' },
      { t: 'Afira a pressão arterial pelo método auscultatório', d: 'Apoie o braço na altura do coração, posicione o manguito 2 a 3 cm acima da fossa cubital, palpe o pulso radial e insufle até 30 mmHg acima do desaparecimento. Desinsufle a 2 a 3 mmHg por segundo: o primeiro som é a sistólica e o desaparecimento é a diastólica.', zone: 'toolbar', tip: 'Registre sempre o braço aferido (direito ou esquerdo) e a posição do paciente.' },
      { t: 'Meça pulso e frequência respiratória', d: 'Conte o pulso radial por 60 segundos completos, avaliando ritmo e amplitude. Conte a respiração observando o tórax por 60 segundos, preferencialmente sem avisar o paciente para não alterar o padrão. Registre frequência, ritmo e esforço respiratório.', zone: 'timeline', tip: 'Em ritmos irregulares, contar apenas 15 ou 30 segundos multiplicando gera erro.' },
      { t: 'Afira temperatura e saturação de oxigênio', d: 'Use termômetro conforme o local (axilar exige tempo de estabilização). No oxímetro, coloque o sensor em dedo aquecido, sem esmalte escuro ou unha postiça, aguarde a curva de pletismografia estabilizar e leia a SpO2 e a frequência de pulso.', zone: 'canvas', tip: 'Má perfusão periférica e esmalte podem causar leitura falsamente baixa de SpO2.' },
      { t: 'Compare com as referências e reavalie', d: 'Compare os valores com as referências para adulto em repouso (PA < 120/80 mmHg, FC 60–100 bpm, FR 12–20 irpm, T 35,8–37,5 °C, SpO2 ≥ 95%). Se houver alteração, repita a medição com técnica correta e avalie o contexto clínico.', zone: 'panel', tip: 'Um valor isolado não define conduta: tendência e contexto valem mais que leitura única.' },
      { t: 'Registre com unidade, hora e responsável', d: 'Anote cada valor com unidade, horário, local/braço e intercorrências. Comunique alterações importantes ao responsável e registre a conduta e a reavaliação no prontuário.', zone: 'panel', tip: 'Número sem unidade ou sem hora perde valor clínico e dificulta a continuidade do cuidado.' }
    ],
    shortcuts: [['PA', 'Pressão arterial em mmHg (sistólica/diastólica)'], ['FC', 'Frequência cardíaca em bpm por 60 s'], ['FR', 'Frequência respiratória em irpm por 60 s'], ['SpO2', 'Saturação periférica de oxigênio em %'], ['Regra do 5', 'Repouso de 5 min antes de afirir a PA']],
    practice: 'Em manequim ou colega (simulação), afira os cinco sinais vitais registrando em planilha com valor, unidade, hora e braço. Repita a PA com manguito de tamanho errado e compare a diferença.',
    checklist: ['Repouso de 5 minutos e manguito adequado ao braço', 'PA auscultatória com desinflação lenta e braço apoiado', 'Pulso e respiração contados por 60 segundos', 'SpO2 com onda de pletismografia estável', 'Todos os valores registrados com unidade, hora e responsável'],
    errors: ['Aferir PA logo após esforço, dor ou com o braço sem apoio.', 'Contar pulso ou respiração em 15 segundos e multiplicar.', 'Registrar valores sem unidade, horário ou lado do braço.'],
    relatedCourses: ['cx-med-fisiologia', 'cx-med-semiologia', 'cx-med-enfermagem', 'cx-med-emergencia', 'cx-med-medicina']
  },
  {
    id: 'med-soap', tool: 'Prontuário SOAP', name: 'Raciocínio clínico e prontuário SOAP: hipóteses, diferenciais e plano', category: 'medicina', icon: '📋', color: '#0ea5e9', level: 'intermediário', minutes: 35, mockId: 'prontuario',
    tagline: 'Separar Subjetivo, Objetivo, Avaliação e Plano; hierarquizar hipóteses e justificar conduta.',
    intro: 'O registro SOAP organiza o raciocínio clínico e garante comunicação segura entre profissionais. Neste tutorial você transforma um caso fictício em S, O, A e P com hipóteses justificadas, diferenciais e plano verificável.',
    steps: [
      { t: 'Escreva o Subjetivo com fidelidade', d: 'Registre QP, HDA em cronologia, antecedentes, hábitos e revisão de sistemas usando as palavras do paciente entre aspas quando relevante. Inclua sintomas positivos e negativos e o impacto na vida diária. Não coloque interpretações neste campo.', zone: 'panel', tip: 'O campo S responde: o que o paciente relata e sente?' },
      { t: 'Organize o Objetivo com dados mensuráveis', d: 'Liste sinais vitais com unidade e hora, achados do exame físico por aparelhos (com localização e lado) e resultados de exames disponíveis. Dados objetivos são fatos verificáveis, sem julgamento interpretativo.', zone: 'canvas', tip: 'Tudo o que você pode medir, ver ou tocar fica no O.' },
      { t: 'Construa a Avaliação com hipóteses hierarquizadas', d: 'Liste de 2 a 4 hipóteses em ordem de probabilidade. Para cada uma, cite os dados de S e O que a sustentam, um diagnóstico diferencial e um sinal de alarme que não pode ser perdido. Se algo não fecha, diga o que falta investigar.', zone: 'sidebar', tip: 'Hipótese sem justificativa e sem diferencial é palpite, não raciocínio clínico.' },
      { t: 'Defina o Plano com pergunta clínica para cada exame', d: 'Descreva exames complementares (o que cada um confirma ou afasta e o que fazer se alterado), conduta não farmacológica, tratamento se cabível, orientações, retorno e sinais de alarme que exigem atendimento imediato.', zone: 'toolbar', tip: 'Exame sem pergunta clínica gera gasto, atraso e achados incidentais que confundem.' },
      { t: 'Revise o prontuário como se fosse o plantonista seguinte', d: 'Releia o SOAP procurando abreviações obscuras, falta de horário, contradições entre S e O, hipóteses sem evidência e plano sem reavaliação. Corrija para que outro profissional entenda o caso e saiba exatamente o que fazer a seguir.', zone: 'timeline', tip: 'Faça o teste do plantão: outra pessoa lê o registro e conduz o caso sem te perguntar nada.' }
    ],
    shortcuts: [['S', 'Subjetivo: relato e história do paciente'], ['O', 'Objetivo: exame físico, sinais vitais e exames'], ['A', 'Avaliação: hipóteses, diferenciais e justificativa'], ['P', 'Plano: exames, conduta, orientações e retorno'], ['Red flag', 'Achado que muda a conduta imediatamente']],
    practice: 'Transforme um caso fictício escrito em registro SOAP completo. Depois troque com um colega: ele deve identificar as hipóteses, os diferenciais e os sinais de alarme apenas lendo o seu registro.',
    checklist: ['S com relato fiel e sem interpretação', 'O com sinais vitais, exame físico e exames com valores', 'A com 2–4 hipóteses hierarquizadas, justificadas e com diferenciais', 'P com exames justificados, conduta, orientações, retorno e sinais de alarme', 'Registro legível e sem abreviações ambíguas'],
    errors: ['Escrever a conduta no campo S e perder a separação entre relato e interpretação.', 'Listar hipóteses sem justificativa nem diferenciais.', 'Omitir sinais de alarme, retorno e reavaliação no plano.'],
    relatedCourses: ['cx-med-medicina', 'cx-med-semiologia', 'cx-med-farmacologia', 'cx-med-emergencia', 'cx-med-enfermagem']
  },
  {
    id: 'med-bls', tool: 'BLS / ACLS', name: 'BLS e ACLS: RCP de alta qualidade, DEA e ritmos chocáveis', category: 'medicina', icon: '🚨', color: '#f97316', level: 'intermediário', minutes: 40, mockId: 'emergencia',
    tagline: 'Reconhecer a parada, comprimir com qualidade, usar o DEA e seguir o algoritmo de ritmos.',
    intro: 'Na parada cardiorrespiratória, cada minuto sem compressões reduz a sobrevida. Este tutorial organiza a cadeia de sobrevivência, a técnica de RCP de alta qualidade e o uso do DEA em simulação, com foco nos ritmos chocáveis e não chocáveis.',
    steps: [
      { t: 'Reconheça a parada e acione ajuda + DEA', d: 'Verifique responsividade, respiração normal e pulso central em no máximo 10 segundos. Se inconsciente e sem respiração normal, acione o serviço de emergência, peça o DEA e inicie compressões imediatamente. Registre o horário de início.', zone: 'sidebar', tip: 'Gasping não é respiração normal: trate como parada cardiorrespiratória.' },
      { t: 'Execute compressões torácicas de alta qualidade', d: 'Posicione as mãos no centro do tórax, membros superiores estendidos, e comprima 5 a 6 cm com frequência de 100 a 120 por minuto, permitindo o retorno completo do tórax entre as compressões e minimizando interrupções. Use metrônomo como apoio.', zone: 'toolbar', tip: 'Retorno completo do tórax mantém a perfusão coronariana e cerebral.' },
      { t: 'Alterne ventilações 30:2 e troque o compressor', d: 'Sem via aérea avançada, faça ciclos de 30 compressões e 2 ventilações de 1 segundo cada, observando a elevação do tórax. Troque o compressor a cada 2 minutos (ou antes se houver fadiga) para manter a profundidade.', zone: 'canvas', tip: 'A fadiga reduz a profundidade em menos de 2 minutos mesmo sem o socorrista perceber.' },
      { t: 'Use o DEA e reconheça ritmos chocáveis', d: 'Ligue o DEA, fixe os eletrodos, afaste todos durante a análise e aplique o choque se indicado (FV ou TV sem pulso). Retome as compressões imediatamente após o choque, sem esperar para checar pulso.', zone: 'panel', tip: 'A desfibrilação precoce é o tratamento mais eficaz na fibrilação ventricular.' },
      { t: 'Siga o algoritmo para ritmos não chocáveis', d: 'Em assistolia e atividade elétrica sem pulso, mantenha RCP de alta qualidade, administre epinefrina o mais cedo possível e investigue causas reversíveis (5 H e 5 T). Em ritmos chocáveis, alterne choque, RCP e epinefrina a cada 3 a 5 minutos.', zone: 'timeline', tip: 'A cada ciclo de 2 minutos, revise ritmo, qualidade da RCP e causas reversíveis.' },
      { t: 'Faça o debriefing estruturado', d: 'Registre tempos, ritmos, intervenções e pausas. Reúna a equipe para revisar o que funcionou, o que pode melhorar e uma ação concreta para o próximo treinamento. Repita a simulação em 48 horas.', zone: 'timeline', tip: 'Debriefing transforma simulação em aprendizado duradouro: sem ele, os erros se repetem.' }
    ],
    shortcuts: [['CAB', 'Circulação, via aérea e ventilação (adulto)'], ['30:2', 'Relação compressão/ventilação sem via aérea avançada'], ['100–120/min', 'Frequência de compressões por minuto'], ['5–6 cm', 'Profundidade das compressões no adulto'], ['FV/TV', 'Ritmos chocáveis: desfibrilar imediatamente']],
    practice: 'Em manequim de simulação, execute 4 ciclos de 2 minutos de RCP com DEA: registre o tempo da primeira compressão, a qualidade (profundidade/frequência), as pausas e o tempo até o primeiro choque. Faça o debriefing em 5 pontos.',
    checklist: ['Reconhecimento em até 10 s e acionamento imediato do DEA', 'Compressões de 5–6 cm, 100–120/min com retorno completo', 'Ciclos 30:2 e troca de compressor a cada 2 minutos', 'DEA usado com afastamento da equipe e RCP retomada em seguida', 'Tempos e debriefing registrados'],
    errors: ['Interromper compressões por mais de 10 segundos.', 'Ventilar rápido e forte, aumentando a pressão intratorácica e reduzindo o retorno venoso.', 'Esquecer de afastar a equipe ou de conferir o ritmo antes de analisar o DEA.'],
    relatedCourses: ['cx-med-emergencia', 'cx-med-medicina', 'cx-med-fisiologia', 'cx-med-farmacologia', 'cx-med-enfermagem']
  },
  {
    id: 'kali-nmap', tool: 'Nmap', name: 'Nmap: reconhecimento, portas, versões e scripts NSE em laboratório autorizado', category: 'kali', icon: '🔎', color: '#22c55e', level: 'iniciante', minutes: 40, mockId: 'terminal',
    tagline: 'Descoberta de hosts, varredura de portas, detecção de serviços, NSE e relatório de inventário.',
    intro: 'O Nmap é a base do reconhecimento em segurança ofensiva ética. Neste tutorial você monta um inventário de rede de laboratório com evidências salvas e aprende o que cada opção faz. Todo teste pressupõe autorização escrita e alvo próprio ou de laboratório isolado.',
    steps: [
      { t: 'Defina escopo e autorização antes de qualquer comando', d: 'Anote alvo de laboratório (ex.: 10.10.10.0/24), objetivo, janela de teste e autorização. Confirme que a VM está em rede host-only ou NAT isolada e crie um snapshot. Nunca execute o Nmap contra redes de terceiros ou públicas.', zone: 'sidebar', tip: 'Sem autorização escrita, testar sistemas de terceiros é crime (Lei 12.737/2012).' },
      { t: 'Descubra hosts vivos com descoberta de rede', d: 'Rode nmap -sn 10.10.10.0/24 -oN hosts.txt para listar hosts ativos sem escanear portas. Na rede local o Nmap usa ARP, rápido e confiável. Analise quantos hosts responderam e compare com o inventário esperado do laboratório.', zone: 'canvas', tip: 'Host que não responde pode estar com firewall: use -Pn apenas com cautela e necessidade.' },
      { t: 'Varra portas TCP e registre o resultado', d: 'Use nmap -sV -T4 -p 1-1000 10.10.10.10 -oN portas.txt para portas mais comuns e detecção de versão. Depois amplie para todas as portas com nmap -p- --min-rate 1000 10.10.10.10 -oN todas.txt em laboratório. Salve sempre a saída (-oN ou -oX).', zone: 'toolbar', tip: 'A opção -oX gera XML para relatórios; -oN mantém o texto legível.' },
      { t: 'Aprofunde serviços com NSE', d: 'Rode nmap -sC -sV -p 80,443 10.10.10.10 -oN scripts.txt para a categoria default de scripts. Para scripts específicos use --script=http-title, --script=ssl-enum-ciphers ou --script=vuln apenas no alvo autorizado, e leia cada saída antes de concluir.', zone: 'panel', tip: 'Scripts vuln podem ser ruidosos e lentos: use com critério e no escopo.' },
      { t: 'Detecte serviços UDP mais comuns', d: 'UDP é lento: use nmap -sU --top-ports 20 10.10.10.10 -oN udp.txt no laboratório. Compare com o TCP e registre serviços como DNS (53), SNMP (161) e TFTP (69) quando aparecerem.', zone: 'timeline', tip: 'Serviços UDP costumam passar despercebidos e são vetores importantes.' },
      { t: 'Analise, cruze e escreva o relatório', d: 'Monte uma tabela com IP, porta, protocolo, serviço, versão, evidência (arquivo) e risco observado. Destaque serviços inesperados e relacione versões a vulnerabilidades conhecidas apenas como hipótese a validar. Entregue o inventário com data e escopo.', zone: 'panel', tip: 'O valor do Nmap está na análise: saída bruta sem interpretação não é relatório.' }
    ],
    shortcuts: [['-sn', 'Descoberta de hosts sem varredura de portas'], ['-sV', 'Detecção de versão dos serviços'], ['-p-', 'Todas as portas TCP (1–65535)'], ['-sC', 'Executa scripts NSE da categoria default'], ['-oN / -oX', 'Salva saída em texto ou XML'], ['-Pn', 'Assume host ativo (usa quando descoberta falha)']],
    practice: 'No seu laboratório isolado, execute descoberta, varredura de portas, detecção de versões e scripts default em uma VM alvo. Produza um inventário em tabela com evidências salvas e três achados priorizados por risco.',
    checklist: ['Escopo, autorização e snapshot registrados antes do teste', 'Saídas salvas em arquivos (-oN/-oX) com data e alvo', 'Portas TCP, UDP comuns e versões inventariadas', 'Scripts NSE interpretados e confirmados manualmente', 'Relatório com inventário, riscos e recomendação de correção'],
    errors: ['Executar varreduras fora do escopo ou em redes de terceiros.', 'Não salvar as saídas e perder a evidência do achado.', 'Interpretar porta fechada/filtrada como serviço inexistente sem validar (firewall).'],
    relatedCourses: ['cx-kali-kali', 'cx-kali-redes', 'cx-kali-web', 'cx-srv-servidores', 'cx-fbi-forense-digital']
  },
  {
    id: 'kali-wireshark', tool: 'Wireshark & tcpdump', name: 'Wireshark e tcpdump: captura, filtros e análise de tráfego', category: 'kali', icon: '🦈', color: '#3b82f6', level: 'intermediário', minutes: 45, mockId: 'wireshark',
    tagline: 'Capturar na interface certa, filtrar o que importa, seguir fluxo TCP e explicar cada camada.',
    intro: 'Analisar tráfego é enxergar a rede como ela é: pacotes, protocolos e conversas. Neste tutorial você captura tráfego de laboratório com tcpdump, abre no Wireshark, aplica filtros de exibição, segue um fluxo TCP e documenta o que encontrou.',
    steps: [
      { t: 'Escolha a interface e o escopo da captura', d: 'Descubra as interfaces com ip -br addr (ou ip link) e identifique a placa da rede de laboratório. Anote IP e interface. Toda captura deve ser feita em rede própria, com tráfego gerado por você e dados fictícios.', zone: 'sidebar', tip: 'Capturar em interface errada (ou loopback) gera arquivo vazio e perda de tempo.' },
      { t: 'Capture com tcpdump de forma controlada', d: 'Use sudo tcpdump -i eth0 -nn -c 20 para ver 20 pacotes no terminal e sudo tcpdump -i eth0 -nn -s 0 -w ~/lab/captura.pcap para salvar um arquivo completo. Limite a captura por contagem, tempo (-G) ou tamanho (-C) para não gerar arquivos gigantes.', zone: 'toolbar', tip: 'Use -nn para não resolver nomes/portas: a saída fica imediata e legível.' },
      { t: 'Gere tráfego de laboratório e abra no Wireshark', d: 'Em outra janela, acesse um site de teste com curl http://10.10.10.10, faça uma consulta DNS ou ping. Abra o .pcap no Wireshark e observe a lista de pacotes: número, tempo, origem, destino, protocolo, tamanho e informação.', zone: 'canvas', tip: 'Comece pelo panorama: veja o protocolo dos primeiros pacotes antes de filtrar.' },
      { t: 'Aplique filtros de exibição', d: 'Experimente filtros na barra superior: dns, http.request, tcp.flags.syn == 1, tls.handshake.type == 1, ip.addr == 10.10.10.10 && tcp.port == 80. Diferencie filtro de captura (BPF do tcpdump) de filtro de exibição do Wireshark.', zone: 'toolbar', tip: 'O filtro de exibição não altera o arquivo: você pode testar vários sem perder dados.' },
      { t: 'Siga um fluxo TCP e leia as camadas', d: 'Clique com o botão direito em um pacote relevante e escolha Follow → TCP Stream. Leia requisição e resposta em texto. Depois expanda o painel de detalhes do pacote e identifique Ethernet, IP (origem/destino/TTL), TCP (portas, flags, sequência) e aplicação (HTTP/DNS).', zone: 'panel', tip: 'Follow TCP Stream reconstrói a conversa inteira: é o jeito mais rápido de entender um fluxo.' },
      { t: 'Documente o achado com evidência', d: 'Salve a captura (.pcapng), exporte o fluxo seguido em texto e escreva um relatório curto: interface, filtro, o que foi transferido, horários e explicação de cada camada. Trate payloads com dados pessoais conforme a LGPD.', zone: 'timeline', tip: 'Captura sem anotação de contexto vale pouco: documente o que você pediu e o que voltou.' }
    ],
    shortcuts: [['dns', 'Filtro de exibição: só consultas/respostas DNS'], ['http.request', 'Somente requisições HTTP'], ['tcp.flags.syn == 1', 'Pacotes de abertura de conexão TCP'], ['Follow → TCP Stream', 'Reconstrói a conversa TCP em texto'], ['-w arquivo.pcap', 'tcpdump: grava a captura em arquivo'], ['-c 20', 'tcpdump: para após 20 pacotes']],
    practice: 'Capture no laboratório o acesso a uma página local (curl) e uma consulta DNS. Salve o .pcap, aplique 3 filtros de exibição diferentes, siga o fluxo HTTP e escreva um resumo de 5 linhas explicando origem, destino, porta e conteúdo da requisição.',
    checklist: ['Interface e rede de laboratório confirmadas antes da captura', 'Captura salva em .pcap com tamanho maior que zero', 'Três filtros de exibição aplicados e explicados', 'Fluxo TCP analisado com Follow TCP Stream', 'Relatório com evidência e respeito à privacidade/LGPD'],
    errors: ['Capturar sem limite por muito tempo e gerar arquivo gigante com dados sensíveis.', 'Confundir filtro de captura (tcpdump) com filtro de exibição (Wireshark).', 'Analisar tráfego de terceiros ou redes alheias sem autorização.'],
    relatedCourses: ['cx-kali-kali', 'cx-kali-redes', 'cx-kali-forense', 'cx-fbi-forense-digital', 'cx-srv-redes']
  },
  {
    id: 'kali-burp', tool: 'Burp Suite', name: 'Burp Suite: proxy, interceptação, Repeater e testes web autorizados', category: 'kali', icon: '🕷️', color: '#f97316', level: 'intermediário', minutes: 45, mockId: 'burp',
    tagline: 'Configurar proxy e CA, limitar o escopo, interceptar requisições e testar variações no Repeater.',
    intro: 'Aplicações web conversam por requisições HTTP. O Burp Suite coloca você no meio dessa conversa para entender, repetir e testar entradas de forma controlada. Use somente em aplicações próprias ou com autorização escrita (DVWA, Juice Shop, laboratório isolado).',
    steps: [
      { t: 'Configure o proxy e o escopo do laboratório', d: 'No Burp, confirme o listener em 127.0.0.1:8080 e configure o navegador de laboratório para usá-lo como proxy HTTP/HTTPS. Em Target → Scope, adicione apenas o domínio/IP do alvo de teste e marque para usar o escopo.', zone: 'sidebar', tip: 'Limite o escopo antes de navegar: evita interceptar contas e sites pessoais por engano.' },
      { t: 'Instale o certificado CA do Burp no navegador', d: 'Com o proxy ativo, acesse http://burp no navegador de laboratório, baixe o certificado CA e importe como autoridade confiável. Sem isso, o HTTPS gera alerta e você só vê requisições CONNECT sem conteúdo.', zone: 'toolbar', tip: 'Use um perfil de navegador só para o laboratório, separado do navegador pessoal.' },
      { t: 'Intercepte uma requisição e envie ao Repeater', d: 'Ative Proxy → Intercept is on, faça uma ação no alvo (login de teste, busca, acesso a item) e observe a requisição. Pressione Ctrl+R (ou botão direito → Send to Repeater) e desligue o Intercept para navegar normalmente.', zone: 'canvas', tip: 'Se o navegador parecer travado, quase sempre o Intercept está ligado esperando Forward.' },
      { t: 'Teste uma variação por vez no Repeater', d: 'No Repeater, altere um único parâmetro (ex.: id=1 para id=2, ou papel=usuario para admin em conta de teste), clique em Send e compare status, tamanho e corpo da resposta. Anote o que mudou e por quê.', zone: 'panel', tip: 'Uma variável por vez permite atribuir a causa do resultado com segurança.' },
      { t: 'Verifique controles de acesso e validação no servidor', d: 'Teste se o servidor valida autorização e dados: acesse recurso de outro usuário de teste, tente valores inválidos, negativos ou muito longos e envie métodos diferentes (GET/POST/PUT). Registre cada tentativa com requisição e resposta.', zone: 'panel', tip: 'Validação só no navegador (JavaScript) não é controle de segurança: o servidor precisa validar.' },
      { t: 'Documente o achado e proponha a correção', d: 'Salve a requisição e a resposta em evidencias/. Descreva: ativo, parâmetro, comportamento observado, impacto, severidade e correção recomendada (validação no servidor, controle de acesso, tokens, rate limit). Re-teste após a correção.', zone: 'timeline', tip: 'O relatório é o produto final: achado sem evidência e impacto não ajuda a corrigir.' }
    ],
    shortcuts: [['Ctrl+R', 'Enviar requisição selecionada ao Repeater'], ['Ctrl+I', 'Enviar ao Intruder'], ['Intercept is on/off', 'Ligar/desligar a interceptação do Proxy'], ['Forward / Drop', 'Encaminhar ou descartar a requisição interceptada'], ['Target → Scope', 'Limitar quais hosts o Burp intercepta']],
    practice: 'No DVWA ou Juice Shop do laboratório, configure o proxy e o CA, capture um login de teste, envie ao Repeater e teste três variações de um parâmetro. Documente um achado com requisição, resposta, impacto e correção sugerida.',
    checklist: ['Proxy configurado só no navegador de laboratório e escopo limitado', 'Certificado CA instalado e HTTPS inspecionado sem erro', 'Requisição interceptada e reenviada pelo Repeater', 'Variações testadas uma por vez com evidências salvas', 'Achado documentado com impacto e correção'],
    errors: ['Testar sites de terceiros por esquecer o escopo configurado.', 'Deixar o Intercept ligado e achar que o site travou.', 'Alterar vários parâmetros ao mesmo tempo e não saber o que causou o resultado.'],
    relatedCourses: ['cx-kali-kali', 'cx-kali-web', 'cx-kali-redes', 'cx-tool-seg', 'cx-tool-web']
  },
  {
    id: 'kali-metasploit', tool: 'Metasploit Framework', name: 'Metasploit Framework: exploit controlado em laboratório isolado', category: 'kali', icon: '💥', color: '#ef4444', level: 'intermediário', minutes: 50, mockId: 'terminal',
    tagline: 'Selecionar módulo pela versão do serviço, configurar RHOSTS/LHOST, validar com check e documentar a correção.',
    intro: 'O Metasploit reúne exploits e módulos de pós-exploração em um console. Usado sem critério, causa dano; usado com método, prova o impacto de uma vulnerabilidade e orienta a correção. Todo o tutorial ocorre em VM alvo própria e isolada, com autorização e snapshot.',
    steps: [
      { t: 'Isole o laboratório e valide o alvo', d: 'Confirme que a VM alvo (ex.: Metasploitable) está em rede host-only/NAT isolada, que você tem autorização e que existe um snapshot recente. Anote IP do alvo e IP da máquina atacante (ip -br addr) e teste conectividade com ping.', zone: 'sidebar', tip: 'Nunca aponte o Metasploit para sistemas reais de terceiros: sem autorização é crime.' },
      { t: 'Identifique serviço, versão e vulnerabilidade provável', d: 'Use o Nmap (nmap -sV -p- IP_DO_ALVO) para descobrir portas e versões. Pesquise a versão no Exploit-DB (searchsploit nome versao) ou no próprio console com search. Anote a correspondência entre serviço, versão e módulo.', zone: 'canvas', tip: 'Escolher exploit sem confirmar versão gera falhas e pode derrubar o serviço.' },
      { t: 'Selecione o módulo e leia as opções', d: 'No msfconsole, use use exploit/... e leia show options e show info. Verifique o ranking de confiabilidade, o alvo compatível e as opções obrigatórias (RHOSTS, RPORT, LHOST, LPORT, payload). Entenda o que o módulo faz antes de rodar.', zone: 'toolbar', tip: 'Módulos com ranking low exigem leitura do código e cuidado: podem travar o alvo.' },
      { t: 'Configure os parâmetros e valide com check', d: 'Defina RHOSTS como o IP do alvo de laboratório e LHOST como o IP da atacante. Rode check para verificar se a vulnerabilidade está presente antes de explorar. Salve o output em evidencias/. Em caso de dúvida sobre o parâmetro, consulte show options novamente.', zone: 'panel', tip: 'check costuma validar a falha com menos impacto do que o exploit completo.' },
      { t: 'Explore com prova de conceito mínima', d: 'Rode exploit, observe a abertura da sessão e colete apenas a evidência necessária: id, hostname, uname -a e data. Não altere arquivos, não crie persistência e não acesse dados de terceiros. Salve a saída em evidências e registre o horário.', zone: 'canvas', tip: 'Prova mínima (id/hostname) já demonstra impacto; o resto é desnecessário no laboratório.' },
      { t: 'Documente, remedie e restaure o ambiente', d: 'Descreva serviço, versão, CVE/módulo, impacto e correção (atualizar versão, desativar serviço, restringir rede). Aplique a correção no laboratório, repita o check (deve indicar não vulnerável), saia das sessões e restaure o snapshot.', zone: 'timeline', tip: 'Sem re-teste após a correção, não há prova de que a falha foi resolvida.' }
    ],
    shortcuts: [['msfconsole -q', 'Abre o console sem banner'], ['search', 'Busca módulos por nome, CVE ou plataforma'], ['show options', 'Lista parâmetros obrigatórios do módulo'], ['check', 'Valida se o alvo parece vulnerável'], ['sessions -l', 'Lista sessões abertas'], ['searchsploit', 'Busca exploits locais no Exploit-DB']],
    practice: 'Em laboratório isolado com uma VM vulnerável própria, selecione um serviço identificado pelo Nmap, configure o módulo correspondente, execute check e exploit, colete apenas id/hostname, proponha a correção, re-teste e restaure o snapshot.',
    checklist: ['Alvo, IP e autorização confirmados em rede isolada com snapshot', 'Serviço/versão identificados e módulo compatível escolhido', 'Opções revisadas e check executado antes do exploit', 'Evidência mínima salva com data e hora', 'Correção proposta, re-testada e snapshot restaurado'],
    errors: ['Disparar exploits em serviços de produção ou fora do escopo.', 'Usar módulos de baixa confiabilidade sem ler o código e sem snapshot.', 'Não restaurar o snapshot e deixar o laboratório comprometido.'],
    relatedCourses: ['cx-kali-kali', 'cx-kali-redes', 'cx-kali-web', 'cx-kali-forense', 'cx-fbi-forense-digital']
  }
);
