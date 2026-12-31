/* ============ PRÁTICAS PROFISSIONAIS — Medicina & Ferramentas ============
   Receitas específicas por tema usadas pelos laboratórios das aulas geradas.
   Medicina: prática clínica simulada (dados fictícios, supervisão habilitada).
   Ferramentas: construção, testes, empacotamento e publicação de software.
========================================================================= */

// ================= MEDICINA & SAÚDE =================
PRACTICAL_RECIPES.push(
  {
    domain: 'medicina', re: /anamnese|queixa principal|\bhda\b|historia patologica|revisao de sistemas/,
    title: 'Anamnese estruturada — da queixa à síntese clínica', tool: 'Entrevista clínica',
    goal: 'Conduzir uma anamnese completa de paciente simulado e terminar com uma síntese clínica em uma frase.',
    pre: `ROTEIRO DE ANAMNESE (paciente simulado)
1. Identificação: nome, idade, sexo, profissão, procedência
2. QP: "o que o trouxe aqui?" + tempo de início (ex.: "dor no peito há 2 horas")
3. HDA em cronologia: início → localização → caráter → intensidade → fatores de melhora/piora → sintomas associados
4. Antecedentes: doenças, cirurgias, alergias, medicamentos em uso, vacinas
5. Hábitos: sono, alimentação, tabaco, álcool, atividade física
6. História familiar e contexto social
7. Revisão de sistemas (cabeça aos pés)
8. Síntese: [idade] + [QP] + [tempo] + [achado-chave]`,
    steps: [
      ['Inicie com perguntas abertas', 'Pergunte "o que o trouxe aqui?" e deixe o paciente falar sem interromper. <strong>Por quê:</strong> a queixa espontânea costuma ser a principal. <strong>Como verificar:</strong> você anotou a QP nas palavras do paciente.'],
      ['Detalhe a HDA em cronologia', 'Aplique as dimensões da dor/sintoma: início, localização, caráter, intensidade (0–10), fatores de melhora/piora e sintomas associados. <strong>Por quê:</strong> a HDA é responsável pela maior parte das hipóteses. <strong>Como verificar:</strong> resuma a HDA em 4 linhas sem consultar.'],
      ['Colha antecedentes e hábitos', 'Pergunte doenças, cirurgias, alergias, medicamentos, tabaco, álcool, sono, alimentação e história familiar. <strong>Por quê:</strong> antecedentes mudam a probabilidade das hipóteses. <strong>Como verificar:</strong> nenhum campo importante em branco.'],
      ['Faça a revisão de sistemas', 'Percorra cabeça aos pés com perguntas direcionadas. <strong>Por quê:</strong> sintomas negativos e positivos refinam o diagnóstico. <strong>Como verificar:</strong> pelo menos 5 sistemas revisados.'],
      ['Feche com a síntese clínica', 'Diga em uma frase: idade + QP + tempo + achado-chave; liste 2–3 hipóteses. <strong>Por quê:</strong> organiza o raciocínio e comunica à equipe. <strong>Como verificar:</strong> a síntese poderia ser dita em um plantão em 10 segundos.']
    ],
    check: ['QP e HDA cronológica registradas.', 'Antecedentes, hábitos e revisão de sistemas completos.', 'Síntese em uma frase e hipóteses hierarquizadas.'],
    errors: ['Fazer perguntas fechadas em excesso e enviesar as respostas.', 'Interromper o paciente antes de ele terminar a queixa principal.', 'Registrar interpretação no lugar das palavras do paciente.']
  },
  {
    domain: 'medicina', re: /sinais vitais|pressao arterial|temperatura|pulso|respiracao|afericao/,
    title: 'Sinais vitais — aferição, valores e registro', tool: 'Esfigmomanômetro / oxímetro / termômetro',
    goal: 'Aferir os cinco sinais vitais em paciente simulado com técnica correta e registrar valores com unidade e hora.',
    pre: `SINAIS VITAIS — REFERÊNCIAS (ADULTO EM REPOUSO)
PA: ~120/80 mmHg | FC: 60–100 bpm | FR: 12–20 irpm | T: 35,8–37,5 °C | SpO2: >= 95%
TÉCNICA DA PA:
- repouso 5 min, sentado, perna descruzada, braço apoiado na altura do coração
- manguito 2 a 3 cm acima da fossa cubital (largura = 40% do braço)
- insuflar até ~30 mmHg acima do desaparecimento do pulso radial; desinflar 2–3 mmHg/s
ANOTAR: PA ___/___ mmHg (D/E) · FC ___ bpm · FR ___ irpm · T ___ °C · SpO2 ___% · Hora ___:___`,
    steps: [
      ['Prepare o paciente e o material', 'Explique o procedimento, deixe o paciente sentado em repouso por 5 minutos e escolha o manguito adequado. <strong>Por quê:</strong> técnica e repouso evitam leituras falsamente altas. <strong>Como verificar:</strong> braço apoiado e manguito ajustado.'],
      ['Aferir a pressão arterial', 'Palpe o pulso radial, insufle até 30 mmHg acima do desaparecimento, desinsufle a 2–3 mmHg/s e registre primeiro o som (sistólica) e o desaparecimento (diastólica). <strong>Por quê:</strong> este é o método auscultatório padrão. <strong>Como verificar:</strong> valore anotado com braço D/E.'],
      ['Meça pulso, respiração e temperatura', 'Pulso radial por 60 s; respiração observando o tórax por 60 s sem avisar; temperatura conforme o termômetro. <strong>Por quê:</strong> contagem completa em 1 minuto evita erro em arritmias. <strong>Como verificar:</strong> anotação com unidade e hora.'],
      ['Meça a SpO2', 'Oxímetro em dedo aquecido, sem esmalte escuro, aguarde a curva estabilizar. <strong>Por quê:</strong> má perfusão periférica e esmalte alteram a leitura. <strong>Como verificar:</strong> valor com onda de pletismografia estável.'],
      ['Compare e registre em prontuário', 'Compare com as referências e registre alterações e conduta. <strong>Por quê:</strong> sinal vital alterado é gatilho de reavaliação. <strong>Como verificar:</strong> valores registrados com data, hora e responsável.']
    ],
    check: ['Técnica da PA: repouso, manguito correto, braço apoiado e desinflação lenta.', 'Cinco sinais vitais medidos e registrados com unidade e hora.', 'Valores comparados com as referências e alterações comunicadas.'],
    errors: ['Medir PA após esforço ou com o braço sem apoio, superestimando o valor.', 'Contar pulso ou respiração em 15 s e multiplicar (erro em ritmos irregulares).', 'Registrar número sem unidade, horário ou lado do braço.']
  },
  {
    domain: 'medicina', re: /exame fisico|exame cardiovascular|exame respiratorio|exame abdominal|exame neurologico|exame locomotor|ausculta|palpacao|inspecao|semiologia|manobras/,
    title: 'Exame físico por aparelhos — inspeção à ausculta', tool: 'Estetoscópio / semiologia',
    goal: 'Executar o exame físico do segmento estudado na ordem clássica, comparando lados e descrevendo achados normais e alterados.',
    pre: `SEQUÊNCIA DO EXAME FÍSICO
1. Inspeção (comparar lados, simetria, forma, movimento)
2. Palpação (superficial -> profunda; avaliar dor, massas, temperatura)
3. Percussão (som claro, maciço, timpânico)
4. Ausculta (ruídos cardíacos, pulmonares ou hidroaéreos abdominais)
ACHADOS: descrever localização/sentido, quando surgem, intensidade e comparação
Exemplo: "ruídos hidroaéreos presentes, 4 por minuto, em todos os quadrantes"`,
    steps: [
      ['Prepare e explique', 'Desnude apenas a região necessária, mantenha o paciente confortável e explique cada etapa. <strong>Por quê:</strong> reduz ansiedade e melhora a qualidade do exame. <strong>Como verificar:</strong> anote posição e região examinada.'],
      ['Inspecione antes de tocar', 'Observe forma, simetria, circulação e movimentos; compare lados. <strong>Por quê:</strong> achados visuais guiam a palpação. <strong>Como verificar:</strong> descreva ao menos 3 achados de inspeção.'],
      ['Palpe com técnica', 'Superficial e depois profunda (exceto abdome, onde se palpa antes de percutir/auscultar na ordem correta). <strong>Por quê:</strong> a palpação localiza dor, massas e alterações de tônus. <strong>Como verificar:</strong> localização e característica dos achados descritas.'],
      ['Percuta e ausculte', 'Use o estetoscópio apoiado com firmeza; compare lados e descreva os ruídos. <strong>Por quê:</strong> ausculta revela sopros, ruídos adventícios e timbre. <strong>Como verificar:</strong> descreva os achados com localização e fase (ex.: inspiratória).'],
      ['Registre e sintetize', 'Anote achados normais e alterados por região e relacione com as hipóteses. <strong>Por quê:</strong> exame sem descrição estruturada perde valor. <strong>Como verificar:</strong> registro completo em linguagem técnica.']
    ],
    check: ['Ordem clássica respeitada no segmento examinado.', 'Comparação entre lados feita e documentada.', 'Achados descritos com localização, característica e fase.'],
    errors: ['Palpar/percutir antes de inspecionar e perder achados visuais.', 'Auscultar sobre roupa, gerando ruído que imita som patológico.', 'Descrever achado sem localização (ex.: "ruído presente" sem dizer onde).']
  },
  {
    domain: 'medicina', re: /\bsoap\b|prontuario|raciocinio clinico|hipoteses diagnosticas|registro clinico/,
    title: 'Prontuário SOAP e raciocínio clínico', tool: 'Prontuário clínico',
    goal: 'Transformar um caso simulado em registro SOAP estruturado com hipóteses justificadas e plano claro.',
    pre: `PRONTUÁRIO SOAP — EXEMPLO ESTRUTURAL
S (Subjetivo): relato do paciente — QP, HDA, antecedentes, sintomas
O (Objetivo): exame físico (sinais vitais, achados) e exames disponíveis
A (Avaliação): hipóteses em ordem de probabilidade + justificativa + diagnósticos diferenciais
P (Plano): exames, tratamento, orientações, retorno e sinais de alarme
Exemplo de A: "Homem de 55 anos, dor torácica típica há 30 min + sudorese + fator de risco: síndrome coronariana aguda como primeira hipótese."
Exemplo de P: "ECG em 10 min, troponina, AAS se indicado, monitorização, contato com cardiologia."`,
    steps: [
      ['Registre o Subjetivo com fidelidade', 'Anote QP, HDA, antecedentes e hábitos nas palavras do paciente. <strong>Por quê:</strong> o relato é a base da avaliação. <strong>Como verificar:</strong> S contém todos os dados da anamnese.'],
      ['Organize o Objetivo', 'Liste sinais vitais, exame físico por aparelhos e exames já disponíveis com valores e unidades. <strong>Por quê:</strong> dados objetivos sustentam a avaliação. <strong>Como verificar:</strong> O não contém interpretação, só achados.'],
      ['Construa a Avaliação', 'Liste hipóteses em ordem de probabilidade, justificando cada uma com S e O e citando diferenciais. <strong>Por quê:</strong> raciocínio explícito é auditável. <strong>Como verificar:</strong> cada hipótese tem ao menos uma evidência e um red flag considerado.'],
      ['Defina o Plano', 'Exames pedidos com justificativa, tratamento, orientações, retorno e sinais de alarme. <strong>Por quê:</strong> plano fecha o raciocínio e comunica a conduta. <strong>Como verificar:</strong> cada exame tem pergunta clínica e conduta associada.'],
      ['Revise o prontuário', 'Leia como se fosse outro profissional e corrija ambiguidades, abreviações obscuras e falta de horário. <strong>Por quê:</strong> o prontuário será lido por toda a equipe. <strong>Como verificar:</strong> outra pessoa entende o caso lendo apenas o SOAP.']
    ],
    check: ['S, O, A e P preenchidos sem misturar interpretação em S/O.', 'Hipóteses hierarquizadas com justificativa e diferenciais.', 'Plano com exames justificados, orientações, retorno e sinais de alarme.'],
    errors: ['Escrever a conduta no campo S e perder a estrutura do raciocínio.', 'Listar hipóteses sem justificativa ou evidência.', 'Omitir sinais de alarme e retorno nas orientações.']
  },
  {
    domain: 'medicina', re: /prescricao|farmaco|antibiotico|analgesico|anti-inflamatorio|anti-hipertensivo|diabetes|asma|dpoc|dose|medicamento|via de administracao|anti-inflamatorio/,
    title: 'Prescrição e farmacologia — cálculo e segurança', tool: 'Receituário / farmacologia clínica',
    goal: 'Montar uma prescrição educativa de caso simulado com dose calculada, checagem de alergias/interações e orientações.',
    pre: `CHECKLIST DE PRESCRIÇÃO SEGURA (CASO SIMULADO)
1. Dados do paciente: nome fictício, idade, peso, altura, função renal/hepática
2. Alergias e medicamentos em uso (checar interações)
3. Indicação: qual problema este medicamento resolve?
4. Dose: [mg/kg/dia] x [peso kg] = ____ mg/dia, dividida em ___ tomadas
5. Via e apresentação disponíveis | concentração: ___ mg/mL
6. Volume por dose: dose (mg) / concentração (mg/mL) = ____ mL
7. Tempo de tratamento e data de reavaliação
8. Orientações e sinais de reavaliação imediata
Os dados são fictícios e para estudo: prescrição real exige profissional habilitado.`,
    steps: [
      ['Confirme dados e alergias', 'Registre idade, peso (para dose por kg), função renal/hepática, alergias e medicamentos em uso. <strong>Por quê:</strong> evita reações e interações graves. <strong>Como verificar:</strong> lista de alergias e uso preenchida.'],
      ['Justifique a indicação', 'Diga qual diagnóstico/hipótese o fármaco trata e qual o objetivo terapêutico. <strong>Por quê:</strong> prescrição começa pela indicação. <strong>Como verificar:</strong> indicação escrita em uma frase.'],
      ['Calcule a dose passo a passo', 'Aplique mg/kg/dia × peso, divida pelo número de tomadas e converta para mL usando a concentração. <strong>Por quê:</strong> erro de unidade provoca dano. <strong>Como verificar:</strong> refaça o cálculo e confira via de administração.'],
      ['Verifique interações e contraindicações', 'Compare o fármaco com alergias, função renal/hepática e medicamentos em uso. <strong>Por quê:</strong> polifarmácia é fator de risco. <strong>Como verificar:</strong> registre uma interação relevante ou "sem interações conhecidas".'],
      ['Escreva o receituário e as orientações', 'Use letra legível, sem abreviaturas, com dose, via, intervalo, duração e reavaliação. <strong>Por quê:</strong> clareza evita erro de dispensação. <strong>Como verificar:</strong> a "farmácia" (colega) entende sem perguntar.']
    ],
    check: ['Dose calculada com unidade correta e refeita para conferência.', 'Alergias, interações e função renal/hepática checadas.', 'Prescrição e orientações completas, legíveis e com retorno definido.'],
    errors: ['Confundir mg com mL ou esquecer a concentração ao converter.', 'Não checar alergias e interações antes de prescrever.', 'Omitir duração, via ou retorno na receita e nas orientações.']
  },
  {
    domain: 'medicina', re: /eletrocardiograma|\becg\b|ritmo|intervalos/,
    title: 'ECG básico — ritmo, frequência e intervalos', tool: 'Eletrocardiograma',
    goal: 'Sistematizar a leitura de um ECG de laboratório em 6 passos e identificar ritmo, frequência, eixos e alterações principais.',
    pre: `LEITURA SISTEMÁTICA DO ECG (25 mm/s; 1 quadradão = 0,20 s)
1. Ritmo: P antes de todo QRS? ritmo sinusal?
2. Frequência: 300 / nº de quadradões entre R-R (regular) ou 6 s x QRS em 6 s
3. Intervalos: PR 120–200 ms | QRS < 120 ms | QTc (regra de Bazett)
4. Eixo: derivações I e aVF (normal: ambas positivas)
5. Morfologia: sobrecargas, bloqueios, isquemia (supra/infra de ST, T invertida)
6. Conclusão: ritmo + frequência + achados → exemplo: "ritmo sinusal, 78 bpm, sem alterações agudas"`,
    steps: [
      ['Confirme a qualidade e a calibração', 'Verifique velocidade (25 mm/s) e voltagem (10 mm/mV), artefatos e derivações identificadas. <strong>Por quê:</strong> traçado mal calibrado muda a frequência. <strong>Como verificar:</strong> marque 10 mm = 1 mV no traçado.'],
      ['Determine o ritmo', 'Procure onda P antes de cada QRS, com morfologia constante. <strong>Por quê:</strong> separa sinusal de fibrilação/flutter e arritmias. <strong>Como verificar:</strong> ritmo descrito como sinusal ou não sinusal.'],
      ['Calcule a frequência', 'Ritmo regular: 300 dividido pelo número de quadradões entre R-R. <strong>Por quê:</strong> taquicardia/bradicardia orientam a conduta. <strong>Como verificar:</strong> conta confere com 6 s × número de QRS.'],
      ['Meça intervalos e eixo', 'PR 120–200 ms, QRS < 120 ms, QTc; eixo por I e aVF. <strong>Por quê:</strong> bloqueios e distúrbios de condução aparecem aqui. <strong>Como verificar:</strong> valores anotados com unidade.'],
      ['Analise ST/T e conclua', 'Procure supradesnivelamento ou infra de ST, T invertida e sobrecargas. <strong>Por quê:</strong> isquemia é achado crítico. <strong>Como verificar:</strong> conclusão em 1 linha + conduta sugerida.']
    ],
    check: ['Leitura nos 6 passos registrada para o mesmo traçado.', 'Frequência e intervalos medidos com unidade.', 'Conclusão objetiva com achados críticos destacados.'],
    errors: ['Ver frequência só por "olhômetro" sem medir R-R.', 'Confundir artefato de movimento com fibrilação ventricular.', 'Concluir sem comparar com ECG anterior quando existir.']
  },
  {
    domain: 'medicina', re: /gasometria|hemograma|funcao renal|funcao hepatica|acido-base|creatinina|serie vermelha|serie branca|exames/,
    title: 'Interpretação de exames — passo a passo com valores', tool: 'Gasometria / hemograma / função renal',
    goal: 'Interpretar um conjunto de exames simulados de forma sistemática, distinguindo valores normais, alterações e próxima conduta.',
    pre: `GASOMETRIA — EXEMPLO DE LEITURA (valores de referência aproximados)
pH 7,35–7,45 | PaCO2 35–45 mmHg | HCO3 22–26 mEq/L | PaO2 80–100 mmHg | BE -2 a +2
1. pH < 7,35 = acidemia; > 7,45 = alcalemia
2. PaCO2: alteração na mesma direção do pH = distúrbio respiratório
3. HCO3: alteração na mesma direção do pH = distúrbio metabólico
4. Compensação esperada + ânion gap (Na - Cl - HCO3) quando acidose metabólica
HEMOGRAMA: Hb 12–16 g/dL | Ht 36–48% | Leucócitos 4.000–11.000/mm3 | Plaquetas 150–450 mil/mm3
FUNÇÃO RENAL: creatinina 0,6–1,2 mg/dL | ureia 15–45 mg/dL | TFG (CKD-EPI)`,
    steps: [
      ['Leia os valores contra as referências', 'Separe o que está normal, alto ou baixo com unidade e valor de referência. <strong>Por quê:</strong> interpretação começa pela comparação sistemática. <strong>Como verificar:</strong> tabela com valor, referência e classificação.'],
      ['Siga a ordem da gasometria', 'pH → PaCO2 → HCO3 → compensação → oxigenação. <strong>Por quê:</strong> a ordem evita rotular distúrbio misto como simples. <strong>Como verificar:</strong> você nomeia o distúrbio primário e a compensação.'],
      ['Interprete hemograma e função renal', 'Avalie as três séries do hemograma e creatinina/ureia/TFG. <strong>Por quê:</strong> anemia, infecção e lesão renal mudam a conduta. <strong>Como verificar:</strong> hipótese para cada alteração relevante.'],
      ['Relacione com o quadro clínico', 'Pergunte se cada alteração é compatível com a história do paciente simulado. <strong>Por quê:</strong> exame fora de contexto pode enganar. <strong>Como verificar:</strong> cite dado clínico que corrobora cada achado.'],
      ['Defina próximos passos', 'Proponha repetição, exame complementar ou conduta e registre no prontuário. <strong>Por quê:</strong> interpretação sem conduta fica incompleta. <strong>Como verificar:</strong> plano com prazo e reavaliação.']
    ],
    check: ['Valores comparados com referência e classificados.', 'Distúrbio primário e compensação identificados na gasometria.', 'Achados relacionados ao quadro clínico com plano de reavaliação.'],
    errors: ['Interpretar gasometria sem olhar a oxigenação (PaO2/SpO2).', 'Citar alteração isolada sem correlacionar com a clínica.', 'Usar valores de referência como diagnóstico em vez de apoio.']
  },
  {
    domain: 'medicina', re: /\bbls\b|acls|rcp|parada cardiorrespiratoria|ritmos chocaveis|reanimacao/,
    title: 'BLS e ACLS — RCP de alta qualidade e ritmos chocáveis', tool: 'Simulação de parada cardiorrespiratória',
    goal: 'Executar um ciclo de RCP no manequim simulado com 30:2, DEA e troca de compressor em 2 minutos, seguindo o algoritmo.',
    pre: `CADEIA DE SOBREVIVÊNCIA
1. Reconhecer a PCR: inconsciente + sem respiração normal (ver 10 s) -> chamar ajuda + DEA
2. Compressões: centro do tórax, 5–6 cm, 100–120/min, retorno completo
3. Relação 30:2 (sem via aérea avançada); trocar compressor a cada 2 min
4. DEA: ligar ao presenciar; analisar ritmo; chocar se indicado; retomar RCP imediatamente
5. Ritmos chocáveis (FV/TV sem pulso): desfibrilar + epinefrina 1 mg IV a cada 3–5 min
6. Ritmos não chocáveis (assistolia/AESP): RCP + epinefrina precoce; buscar causas (5 H e 5 T)`,
    steps: [
      ['Reconheça e acione o protocolo', 'Confirme inconsciência, respiração anormal e pulso central em até 10 s; peça ajuda e o DEA. <strong>Por quê:</strong> o tempo até a primeira compressão define a sobrevida. <strong>Como verificar:</strong> em simulação, a primeira compressão ocorre em menos de 30 s.'],
      ['Realize compressões de alta qualidade', 'Mãos no centro do tórax, 5–6 cm de profundidade, 100–120/min, retorno completo. <strong>Por quê:</strong> profundidade e velocidade adequadas mantêm perfusão. <strong>Como verificar:</strong> feedback do manequim ou metrônomo com 30 compressões em ~18 s.'],
      ['Alterne ventilação 30:2', 'Após 30 compressões, 2 ventilações de 1 s cada; troque de compressor a cada 2 minutos. <strong>Por quê:</strong> a fadiga reduz a profundidade rapidamente. <strong>Como verificar:</strong> troca registrada no ciclo de 2 min.'],
      ['Use o DEA e reconheça o ritmo', 'Ligue o DEA, afaste todos na análise, choque se indicado e retome RCP imediatamente. <strong>Por quê:</strong> a desfibrilação precoce é o tratamento da FV/TV. <strong>Como verificar:</strong> fluxo do simulado sem pausas desnecessárias.'],
      ['Registre e faça o debriefing', 'Anote tempos, intervenções, ritmos e o que melhorar. <strong>Por quê:</strong> debriefing melhora a próxima reanimação. <strong>Como verificar:</strong> relatório com linha do tempo e 3 pontos de melhoria.']
    ],
    check: ['Primeira compressão em menos de 30 s e qualidade mantida (5–6 cm, 100–120/min).', 'DEA usado com análise e choque quando indicado, RCP retomada imediatamente.', 'Troca de compressor a cada 2 min e debriefing registrado.'],
    errors: ['Interromper compressões por mais de 10 s durante análise/ventilação.', 'Ventilar rápido e forte, aumentando a pressão intratorácica.', 'Esquecer de afastar a equipe antes do choque ou conferir o ritmo duas vezes.']
  },
  {
    domain: 'medicina', re: /sepse|choque|avc|infarto|\biam\b|via aerea|politrauma|emergencias respiratorias|emergencia|ferramenta/,
    title: 'Emergências — ABCDE, sinais de gravidade e conduta inicial', tool: 'Protocolo de emergências',
    goal: 'Aplicar o ABCDE em um caso simulado de emergência, reconhecer os sinais de gravidade e escrever as primeiras condutas com tempos-alvo.',
    pre: `ATENDIMENTO INICIAL — ABCDE (adulto simulado)
A: via aérea + proteção de coluna | B: ventilação/oxigenação (SpO2 alvo)
C: circulação, pulso, PA, acesso venoso, controle de hemorragia
D: nível de consciência (Glasgow) e pupilas
E: exposição com controle de hipotermia
TEMPOS-ALVO: AVC -> reconhecer e acionar trombólise; IAM -> ECG em 10 min;
sepse -> antibiótico e lactato em até 1 hora; politrauma -> estabilizar antes de transportar
COMUNICAR: chamar ajuda cedo e registrar hora de cada ação`,
    steps: [
      ['Avalie A e B', 'Verifique permeabilidade da via aérea, proteja a coluna cervical e avalie ventilação/SpO2. <strong>Por quê:</strong> hipóxia e obstrução matam primeiro. <strong>Como verificar:</strong> via aérea pérvia e oxigenação iniciada quando necessário.'],
      ['Avalie C com sinais vitais e perfusão', 'Pulso, PA, tempo de enchimento capilar, acesso venoso e controle de sangramentos. <strong>Por quê:</strong> choque é a causa evitável mais frequente. <strong>Como verificar:</strong> PA, FC e perfusão registradas com hora.'],
      ['Avalie D e E com escalas', 'Glasgow, pupilas, glicemia e exame segmentar após exposição. <strong>Por quê:</strong> alteração neurológica e hipoglicemia mudam a conduta. <strong>Como verificar:</strong> Glasgow e pupilas anotados.'],
      ['Acione protocolo específico e metas de tempo', 'Para AVC: escala de Cincinnati e tempo de início; IAM: ECG em 10 min; sepse: lactato + antibiótico em 1 h; trauma: prevenir hipotermia e transportar com segurança. <strong>Por quê:</strong> tempo é tecido. <strong>Como verificar:</strong> horário de cada meta registrado.'],
      ['Reavalie e documente', 'Reavalie ABCDE após cada intervenção, registre o que mudou e comunique a equipe. <strong>Por quê:</strong> emergência é dinâmica. <strong>Como verificar:</strong> relatório com linha do tempo das intervenções.']
    ],
    check: ['ABCDE aplicado em ordem, sem parar na primeira alteração.', 'Metas de tempo do quadro específico registradas.', 'Reavaliação e comunicação documentadas.'],
    errors: ['Fazer anamnese longa antes de avaliar via aérea e circulação.', 'Esquecer de checar glicemia em alteração de consciência.', 'Não registrar a hora do início dos sintomas (essencial em AVC e IAM).']
  },
  {
    domain: 'medicina', re: /acesso venoso|coleta|curativo|sonda|procedimento/,
    title: 'Procedimentos básicos — acesso venoso, coleta e curativo', tool: 'Técnica asséptica',
    goal: 'Executar um procedimento básico em manequim com técnica asséptica, materiais conferidos e registro completo.',
    pre: `CHECKLIST DE PROCEDIMENTO (MANEQUIM)
1. Reunir materiais e conferir validade/esterilidade
2. Higienizar as mãos e explicar o procedimento ao paciente
3. Escolher o local (veia calibrosa e reta; preferir membro não dominante)
4. Antissepsia em movimentos circulares de dentro para fora
5. Punção/coleta com técnica; um recipiente por amostra, rotulado
6. Fixar, proteger e descartar perfurocortantes em caixa rígida
7. Registrar: local, tamanho do cateter, data/hora, quem realizou e intercorrências`,
    steps: [
      ['Confira materiais e prepares o ambiente', 'Reúna luvas, antisséptico, cateter/agulhas, gaze, curativo, tubos etiquetados. <strong>Por quê:</strong> faltar material no meio do procedimento aumenta risco. <strong>Como verificar:</strong> lista conferida antes de tocar no paciente.'],
      ['Faça higiene e antissepsia', 'Lave as mãos, use luvas e faça antissepsia do local com a técnica correta. <strong>Por quê:</strong> infecção relacionada à assistência é evitável. <strong>Como verificar:</strong> antissepsia de dentro para fora por pelo menos 3 aplicações.'],
      ['Execute a punção ou o procedimento', 'Puncione com o bisel para cima, verifique refluxo e avance o cateter sem contraindicações. <strong>Por quê:</strong> técnica correta reduz falha e hematoma. <strong>Como verificar:</strong> refluxo presente e cateter bem posicionado no manequim.'],
      ['Fixe e descarte com segurança', 'Fixe com cobertura estéril, identifique a data e descarte o perfurocortante em caixa rígida. <strong>Por quê:</strong> acidente com material biológico é risco ocupacional. <strong>Como verificar:</strong> cobertura estéril intacta e caixa de descarte usada.'],
      ['Registre o procedimento', 'Anote local, material, data/hora, responsável e orientações. <strong>Por quê:</strong> rastrear acessos e curativos evita complicações. <strong>Como verificar:</strong> registro completo no prontuário simulado.']
    ],
    check: ['Materiais conferidos e técnica asséptica respeitada do início ao fim.', 'Descarte de perfurocortantes correto e curativo estéril.', 'Registro com local, data, hora e responsável.'],
    errors: ['Tocar no local após a antissepsia (contaminação).', 'Reencapar agulhas (risco de acidente).', 'Omitir o registro ou a data do curativo/acesso.']
  },
  {
    domain: 'medicina', re: /etica|bioetica|comunicacao|seguranca do paciente|osce|simulacao|pediatria|saude da mulher|prenatal|saude mental|risco de suicidio|avaliacao|relacao medico/,
    title: 'OSCE, comunicação e segurança do paciente', tool: 'Simulação clínica avaliada',
    goal: 'Ser avaliado em uma estação de OSCE com checklist público: comunicação, técnica, raciocínio e registro, recebendo feedback estruturado.',
    pre: `ESTAÇÃO OSCE — AVALIAÇÃO (exemplo de critérios)
[ ] Apresentou-se e cumprimentou o paciente simulado
[ ] Explicou o que iria fazer e pediu consentimento
[ ] Usou linguagem acessível e escuta ativa
[ ] Fez a técnica principal com sequência correta
[ ] Registrou achados e conduta em SOAP
[ ] Comunicou sinais de alarme e retorno
[ ] Cumpriu o tempo da estação (ex.: 8 min)
FEEDBACK: o que funcionou / o que melhorar / 1 ação concreta para a próxima`,
    steps: [
      ['Leia a estação e planeje 30 s', 'Identifique a tarefa, o tempo e o que será avaliado. <strong>Por quê:</strong> começar sem entender o pedido é a falha mais comum. <strong>Como verificar:</strong> você repete o objetivo em voz alta para si mesmo.'],
      ['Abra com comunicação clara', 'Apresente-se, confirme identificação, explique o procedimento e peça consentimento. <strong>Por quê:</strong> comunicação é competência avaliada e reduz ansiedade. <strong>Como verificar:</strong> o paciente simulado entendeu o que vai acontecer.'],
      ['Execute a técnica com raciocínio falado', 'Narre achados e decisões enquanto examina, sem prometer diagnóstico. <strong>Por quê:</strong> o avaliador precisa ver seu raciocínio. <strong>Como verificar:</strong> checklist técnico cumprido sem atropelos.'],
      ['Feche com plano e sinais de alarme', 'Resuma achados, oriente retorno e sinais de alerta. <strong>Por quê:</strong> encerramento estruturado é parte da consulta. <strong>Como verificar:</strong> orientações repetidas de forma clara e registradas.'],
      ['Receba o feedback e repita', 'Anote pontos fortes, fracos e um plano de prática; repita a estação em 48 h. <strong>Por quê:</strong> repetição com feedback é o que melhora desempenho. <strong>Como verificar:</strong> segunda execução com pontuação maior no checklist.']
    ],
    check: ['Comunicação inicial e consentimento cumpridos.', 'Técnica executada no tempo com raciocínio exposto.', 'Feedback recebido e plano de repetição registrado.'],
    errors: ['Focar só na técnica e ignorar a comunicação com o paciente.', 'Prometer diagnóstico ou resultado antes de completar a avaliação.', 'Não registrar orientações nem sinais de alarme ao final.']
  }
);

// ================= CRIE SUA PRÓPRIA FERRAMENTA =================
PRACTICAL_RECIPES.push(
  {
    domain: 'ferramenta', re: /\bcli\b|argparse|typer|click|ux de terminal|subcomandos|rich|toml|configuracao|variavel de ambiente|logging|tratamento de erros/,
    title: 'CLI profissional em Python — argparse, saída e códigos de saída', tool: 'Python / argparse',
    goal: 'Criar uma CLI com subcomandos, --help claro, validação de entrada, saída legível e códigos de saída corretos.',
    pre: `# ferramenta.py — CLI mínima e completa
import argparse, sys, json

def processar(entrada: str) -> dict:
    if not entrada.strip():
        raise ValueError("entrada vazia")
    return {"entrada": entrada.strip(), "tamanho": len(entrada.strip())}

def main() -> int:
    p = argparse.ArgumentParser(prog="minhaf", description="Analisa uma entrada.")
    sub = p.add_subparsers(dest="comando", required=True)
    c = sub.add_parser("analisar", help="Analisa o texto informado")
    c.add_argument("entrada", help="texto a analisar")
    c.add_argument("--json", action="store_true", help="saída em JSON")
    args = p.parse_args()
    try:
        r = processar(args.entrada)
    except ValueError as e:
        print(f"erro: {e}", file=sys.stderr)
        return 2
    print(json.dumps(r, ensure_ascii=False) if args.json else r["entrada"])
    return 0

if __name__ == "__main__":
    raise SystemExit(main())`,
    steps: [
      ['Defina os comandos e a entrada', 'Liste subcomandos (ex.: analisar, versao) e argumentos obrigatórios/opcionais. <strong>Por quê:</strong> prever o uso guia a API da CLI. <strong>Como verificar:</strong> python ferramenta.py --help lista tudo.'],
      ['Implemente o núcleo separado da CLI', 'Escreva a função processar() sem print/parse de argumentos. <strong>Por quê:</strong> o núcleo fica testável e reutilizável. <strong>Como verificar:</strong> chamar processar("abc") direto no Python funciona.'],
      ['Trate erros e códigos de saída', 'Entrada inválida → mensagem no stderr e return 2; sucesso → 0. <strong>Por quê:</strong> scripts e pipelines dependem do código de saída. <strong>Como verificar:</strong> echo $? mostra 0 ou 2 conforme o caso.'],
      ['Melhore a saída e o --help', 'Use --json opcional, mensagens curtas, exemplos no epilog. <strong>Por quê:</strong> UX de terminal é o que faz a ferramenta ser adotada. <strong>Como verificar:</strong> um colega usa sem você explicar.'],
      ['Empacote como comando instalável', 'Adicione pyproject.toml com [project.scripts] apontando para main. <strong>Por quê:</strong> o usuário digita minhaf direto no terminal. <strong>Como verificar:</strong> pip install -e . e depois minhaf --help.']
    ],
    check: ['--help documenta todos os subcomandos e argumentos.', 'Erros vão para stderr e retornam código diferente de 0.', 'Núcleo testável separado da CLI e entrada instalada via pip install -e .'],
    errors: ['Colocar toda a lógica dentro do main() e dificultar testes.', 'Imprimir erro no stdout e retornar 0 (quebra pipelines).', 'Mensagens em inglês/português misturadas sem padrão.']
  },
  {
    domain: 'ferramenta', re: /pyinstaller|executavel|inno setup|instalador/,
    title: 'PyInstaller — sua ferramenta vira executável', tool: 'PyInstaller / Inno Setup',
    goal: 'Gerar um executável único do seu CLI, testar em pasta limpa e preparar um instalador Windows simples.',
    pre: `# Ambiente limpo de build
py -3.12 -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt pyinstaller
# Gere o executável (um arquivo, sem console só se for GUI)
pyinstaller --noconfirm --clean --onefile --name minha-ferramenta ^
  --icon assets\\icone.ico --collect-all rich ferramenta.py
# Teste em pasta limpa (sem o código-fonte):
mkdir C:\\temp\\teste-exe && copy dist\\minha-ferramenta.exe C:\\temp\\teste-exe\\
C:\\temp\\teste-exe\\minha-ferramenta.exe --help
# Inno Setup: compile o script .iss que aponta para dist\\minha-ferramenta.exe
# iscc instalador.iss  -> gera Setup_minha-ferramenta.exe`,
    steps: [
      ['Prepare o build em ambiente limpo', 'Crie um venv só para build e instale requirements + pyinstaller. <strong>Por quê:</strong> evita incluir pacotes desnecessários e reduz o tamanho. <strong>Como verificar:</strong> pip list mostra só o necessário.'],
      ['Descubra arquivos de dados e imports escondidos', 'Use --add-data para templates/ícones e --collect-all/--hidden-import quando o módulo é importado dinamicamente. <strong>Por quê:</strong> o exe não enxerga arquivos do projeto automaticamente. <strong>Como verificar:</strong> o exe roda um comando que usa o arquivo embutido.'],
      ['Gere e teste em pasta limpa', 'Rode pyinstaller e copie só o .exe para uma pasta vazia. <strong>Por quê:</strong> o teste revela dependências que só existiam na sua máquina. <strong>Como verificar:</strong> --help e fluxo principal funcionam fora do projeto.'],
      ['Crie o instalador', 'No Inno Setup, aponte o script para o .exe, ícone, atalho e página de licença. <strong>Por quê:</strong> usuário final não usa zip. <strong>Como verificar:</strong> instale em VM limpa e desinstale.'],
      ['Automatize o build no CI', 'Adicione workflow que roda pyinstaller em tag v* e anexa o exe/instalador ao release. <strong>Por quê:</strong> garante build reproduzível. <strong>Como verificar:</strong> release de teste contém o artefato gerado.']
    ],
    check: ['Executável gerado com --onefile e testado em pasta limpa.', 'Arquivos de dados e módulos dinâmicos incluídos via --add-data/--collect-all.', 'Instalador criado e build reproduzível no CI.'],
    errors: ['Testar só dentro do projeto e distribuir um exe que falha fora dele.', 'Esquecer --add-data e ter erro de arquivo não encontrado.', 'Não fixar versões de pacotes e quebrar o build depois.']
  },
  {
    domain: 'ferramenta', re: /empacotamento|pyproject|pypi|versionamento|licenca/,
    title: 'Empacotamento — pyproject, build e publicação no PyPI', tool: 'pyproject.toml / build / twine',
    goal: 'Transformar o projeto em pacote instalável (wheel + sdist), validar com build e publicar em TestPyPI com versão semântica.',
    pre: `# pyproject.toml (mínimo)
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
[project]
name = "minha-ferramenta"
version = "0.1.0"
description = "Ferramenta que faz X"
requires-python = ">=3.10"
license = {text = "MIT"}
[project.scripts]
minhaf = "minha_ferramenta.cli:main"
# Build e checagem dos artefatos
python -m build
python -m twine check dist/*
# Publicar primeiro em teste (revise antes!)
python -m twine upload --repository testpypi dist/*
pip install --index-url https://test.pypi.org/simple/ minha-ferramenta
# Versão semântica: 0.1.0 -> 0.1.1 (correção) / 0.2.0 (novo recurso) / 1.0.0 (estável)`,
    steps: [
      ['Escreva o pyproject.toml', 'Defina nome, versão, descrição, licença, requires-python e entrypoint [project.scripts]. <strong>Por quê:</strong> é o padrão moderno de empacotamento Python. <strong>Como verificar:</strong> pip install -e . instala e cria o comando.'],
      ['Organize o pacote', 'Coloque o código em uma pasta do pacote (ex.: minha_ferramenta/) e o README. <strong>Por quê:</strong> o build inclui o que está declarado no pacote. <strong>Como verificar:</strong> python -m build gera .whl e .tar.gz em dist/.'],
      ['Valide os artefatos', 'Rode twine check e instale o wheel em um venv novo. <strong>Por quê:</strong> pega metadados inválidos antes de publicar. <strong>Como verificar:</strong> twine check PASSED e o comando funciona no venv limpo.'],
      ['Publique em TestPyPI', 'Crie token de API, faça upload no testpypi e instale de lá. <strong>Por quê:</strong> ensaia a publicação sem sujar o índice oficial. <strong>Como verificar:</strong> pip install do TestPyPI funciona.'],
      ['Publique e versione', 'Suba a versão estável no PyPI com tag Git v0.1.0 e changelog. <strong>Por quê:</strong> rastrear versão é essencial para usuários. <strong>Como verificar:</strong> pip install minha-ferramenta em ambiente limpo.']
    ],
    check: ['pyproject.toml completo e pip install -e . funcionando.', 'python -m build gera wheel e sdist, twine check PASSED.', 'Publicação ensaiada em TestPyPI e versão tagueada no Git.'],
    errors: ['Usar setup.py legado sem necessidade e nomes de pacote inválidos.', 'Publicar sem testar instalação em ambiente limpo.', 'Reutilizar versão já publicada (PyPI rejeita sobrescrita).']
  },
  {
    domain: 'ferramenta', re: /github actions|integracao continua|release|git|branches|pull requests|ci\/cd/,
    title: 'GitHub Actions — CI que testa e release que entrega', tool: 'Git / GitHub Actions',
    goal: 'Configurar um pipeline que roda testes/lint em cada push e publica um release automático quando uma tag é criada.',
    pre: `# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:
jobs:
  testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt pytest
      - run: pytest -q
      - run: python -m build
# Fluxo de branches: feature/x -> Pull Request -> revisão -> merge na main
# Release: git tag v0.1.0 && git push origin v0.1.0 (dispara workflow de release)`,
    steps: [
      ['Crie o workflow de CI', 'Defina gatilhos (push/PR), checkout, setup da linguagem e passos de teste. <strong>Por quê:</strong> cada mudança é validada automaticamente. <strong>Como verificar:</strong> o check aparece e passa no Pull Request.'],
      ['Torne o CI rápido e confiável', 'Rode só testes necessários, use cache de dependências e falhe com saída clara. <strong>Por quê:</strong> CI lento é ignorado. <strong>Como verificar:</strong> o pipeline termina em poucos minutos e mostra o teste que falhou.'],
      ['Trabalhe com branches e PRs', 'Uma branch por mudança, commits pequenos e descritivos, PR com contexto e checklist. <strong>Por quê:</strong> histórico legível e revisão de código. <strong>Como verificar:</strong> git log mostra mudanças compreensíveis.'],
      ['Automatize o release por tag', 'Em tag v*, rode build e anexe artefatos ao GitHub Release. <strong>Por quê:</strong> elimina passos manuais e erros de empacotamento. <strong>Como verificar:</strong> o release da tag contém exe/wheel gerados.'],
      ['Proteja a main', 'Exija PR e check verde para merge; nunca comite segredos. <strong>Por quê:</strong> evita quebra e vazamentos. <strong>Como verificar:</strong> branch protection habilitada e secrets configurados no repositório.']
    ],
    check: ['Workflow de CI roda em push/PR e falha corretamente quando um teste quebra.', 'Fluxo branch → PR → merge documentado no README.', 'Release automático por tag com artefatos anexados.'],
    errors: ['Colocar segredos direto no YAML em vez de usar GitHub Secrets.', 'Workflow sem versões fixas de actions e dependências.', 'Fazer push direto na main sem PR e sem revisão.']
  },
  {
    domain: 'ferramenta', re: /fastapi|\bapi\b|autenticacao|rotas|front-end/,
    title: 'FastAPI — API com validação e documentação automática', tool: 'FastAPI / Uvicorn',
    goal: 'Criar uma API com rotas GET/POST, validação por modelo e documentação em /docs, testada com curl.',
    pre: `# app.py — API mínima com validação
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI(title="Minha API")
itens = {}

class ItemIn(BaseModel):
    nome: str = Field(min_length=1, max_length=80)

@app.post("/itens", status_code=201)
def criar(item: ItemIn):
    novo_id = len(itens) + 1
    itens[novo_id] = item.nome
    return {"id": novo_id, "nome": item.nome}

@app.get("/itens/{item_id}")
def obter(item_id: int):
    if item_id not in itens:
        raise HTTPException(status_code=404, detail="não encontrado")
    return {"id": item_id, "nome": itens[item_id]}

# Rodar: uvicorn app:app --reload
# Testar: curl -X POST http://127.0.0.1:8000/itens -H "Content-Type: application/json" -d '{"nome":"teste"}'
# Docs interativas: http://127.0.0.1:8000/docs`,
    steps: [
      ['Modele a entrada com Pydantic', 'Defina ItemIn com tipos e limites. <strong>Por quê:</strong> a validação vem antes da sua lógica e evita dados inválidos. <strong>Como verificar:</strong> enviar nome vazio retorna 422 automaticamente.'],
      ['Implemente as rotas', 'Crie POST /itens (201) e GET /itens/{id} com 404 quando não existir. <strong>Por quê:</strong> códigos HTTP corretos são parte do contrato da API. <strong>Como verificar:</strong> curl mostra 201, 200 e 404 nos casos certos.'],
      ['Teste a documentação interativa', 'Abra /docs e execute uma requisição pelo Swagger gerado. <strong>Por quê:</strong> documentação viva acelera integração. <strong>Como verificar:</strong> o schema mostra os campos e a resposta do POST aparece na tela.'],
      ['Adicione persistência e autenticação', 'Troque o dicionário em memória por SQLite e proteja rotas com token/API key. <strong>Por quê:</strong> dados precisam sobreviver ao restart e ser acessados com segurança. <strong>Como verificar:</strong> reinicie a API e o item criado continua lá; rota sem token retorna 401.'],
      ['Documente e publique', 'README com exemplos de curl e deploy em container/Uvicorn atrás de proxy. <strong>Por quê:</strong> API sem documentação de uso não é adotada. <strong>Como verificar:</strong> outra pessoa segue o README e faz um POST com sucesso.']
    ],
    check: ['Validação Pydantic ativa e códigos HTTP corretos (201/200/404/422).', 'Testes com curl e /docs executados.', 'Persistência e autenticação adicionadas (quando a ferramenta exigir).'],
    errors: ['Retornar 200 em erro (o cliente não detecta a falha).', 'Expor a API sem autenticação e sem limite de requisições.', 'Guardar segredos/chaves no código-fonte.']
  },
  {
    domain: 'ferramenta', re: /sqlite|banco de dados/,
    title: 'SQLite na prática — esquema, CRUD e backup', tool: 'SQLite / sqlite3',
    goal: 'Criar banco SQLite com chave primária, inserir/consultar/atualizar/apagar com parâmetros e fazer backup consistente.',
    pre: `import sqlite3
con = sqlite3.connect("dados.db")
con.execute("PRAGMA foreign_keys = ON")
con.execute("""CREATE TABLE IF NOT EXISTS itens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  criado_em TEXT DEFAULT CURRENT_TIMESTAMP)""")
# Inserir com parâmetros (nunca concatene entrada do usuário!)
con.execute("INSERT INTO itens (nome) VALUES (?)", ("Primeiro item",))
con.commit()
# Consultar
for linha in con.execute("SELECT id, nome, criado_em FROM itens ORDER BY id"):
    print(linha)
# Atualizar e apagar com WHERE obrigatório
con.execute("UPDATE itens SET nome = ? WHERE id = ?", ("Item atualizado", 1))
con.execute("DELETE FROM itens WHERE id = ?", (1,))
con.commit()
# Backup consistente (com a conexão aberta)
with sqlite3.connect("backup.db") as bkp:
    con.backup(bkp)
con.close()`,
    steps: [
      ['Modele o esquema mínimo', 'Crie tabela com chave primária, NOT NULL e timestamps. <strong>Por quê:</strong> integridade começa no esquema. <strong>Como verificar:</strong> PRAGMA table_info(itens) lista as colunas.'],
      ['Implemente CRUD com parâmetros', 'Use ? e tupla como parâmetro em INSERT/UPDATE/DELETE. <strong>Por quê:</strong> evita SQL injection e erros de aspas. <strong>Como verificar:</strong> teste com nome contendo aspas funciona.'],
      ['Faça backup e teste restauração', 'Use con.backup() ou o comando .backup; abra a cópia e conte registros. <strong>Por quê:</strong> copiar o arquivo com o banco aberto pode corromper. <strong>Como verificar:</strong> o backup abre e tem os mesmos dados.'],
      ['Valide desempenho e transações', 'Use transações para lotes (BEGIN/COMMIT) e índices em colunas de busca. <strong>Por quê:</strong> inserir linha a linha é lento e não atômico. <strong>Como verificar:</strong> tempo de inserção em lote cai e EXPLAIN QUERY PLAN usa índice.'],
      ['Documente o esquema', 'Anote tabelas, campos e consultas mais usadas no README. <strong>Por quê:</strong> quem mantém precisa entender os dados. <strong>Como verificar:</strong> README permite recriar o banco do zero.']
    ],
    check: ['Esquema com PK, NOT NULL e timestamps.', 'CRUD com parâmetros (?) e commit em transações.', 'Backup consistente gerado e restaurado com sucesso.'],
    errors: ['Concatenar entrada do usuário no SQL.', 'UPDATE/DELETE sem WHERE e perder todos os dados.', 'Guardar datas como texto em formato inconsistente.']
  },
  {
    domain: 'ferramenta', re: /scraping|playwright/,
    title: 'Scraping responsável com Playwright', tool: 'Playwright',
    goal: 'Extrair dados de uma página pública permitida, com espera explícita, seletores estáveis, rate limit e registro da fonte.',
    pre: `pip install playwright && playwright install chromium
# coletar.py — extração respeitosa
from playwright.sync_api import sync_playwright
import time

URL = "https://site-autorizado.exemplo/publico"
with sync_playwright() as p:
    nav = p.chromium.launch(headless=True)
    page = nav.new_page()
    page.goto(URL, wait_until="networkidle", timeout=30000)
    # Prefira seletores semânticos/estáveis (data-testid, role) a classes geradas
    itens = page.locator("[data-testid='item']").all_inner_texts()
    for texto in itens[:20]:
        print(texto.strip())
    time.sleep(1)  # rate limit entre páginas
    nav.close()
# Antes: confira robots.txt, termos de uso e LGPD. Nunca colete dados pessoais sem base legal.`,
    steps: [
      ['Verifique permissão e limites', 'Leia robots.txt, termos de uso e escolha páginas públicas sem dados pessoais. <strong>Por quê:</strong> scraping abusivo bloqueia IP e pode ser ilegal. <strong>Como verificar:</strong> anote a URL e a regra que permite a coleta.'],
      ['Inspecione a página e escolha seletores', 'Abra o DevTools, prefira atributos estáveis (data-testid, role, name). <strong>Por quê:</strong> classes mudam e quebram o scraper. <strong>Como verificar:</strong> o seletor encontra os itens no teste manual.'],
      ['Escreva a extração com esperas explícitas', 'Use wait_until e locators; evite sleep longo e frágil. <strong>Por quê:</strong> a página é dinâmica e nem sempre carrega na hora. <strong>Como verificar:</strong> a execução imprime exatamente a quantidade esperada de itens.'],
      ['Adicione rate limit e tratamento de erro', 'Pausa entre requisições, timeout, tentativa com backoff e log do que falhou. <strong>Por quê:</strong> respeitar o servidor e não perder dados silenciosamente. <strong>Como verificar:</strong> simule erro de rede e veja a mensagem de log.'],
      ['Salve com esquema e documente', 'Grave JSON/CSV com URL, data/hora e campos tipados; README com limites e uso. <strong>Por quê:</strong> rastreabilidade e reprodutibilidade. <strong>Como verificar:</strong> o arquivo gerado abre e tem os campos esperados.']
    ],
    check: ['robots.txt/termos verificados e apenas dados públicos coletados.', 'Seletores estáveis, esperas explícitas e rate limit no código.', 'Dados salvos com URL, data e campos tipados.'],
    errors: ['Ignorar robots.txt e derrubar o site com requisições em massa.', 'Coletar dados pessoais sem base legal (LGPD).', 'Usar seletores frágeis por posição/XPath absoluto.']
  },
  {
    domain: 'ferramenta', re: /bot|telegram|discord|automacao de planilhas|planilhas/,
    title: 'Bots e automações — Telegram e planilhas', tool: 'Python / Bot API / openpyxl',
    goal: 'Criar um bot de Telegram que responde a comandos e uma automação de planilha que gera relatório, com token fora do código.',
    pre: `# bot.py — bot mínimo com long polling (sem framework)
import os, time, requests
TOKEN = os.environ["TELEGRAM_TOKEN"]  # nunca hardcode o token!
API = f"https://api.telegram.org/bot{TOKEN}"
offset = 0
while True:
    r = requests.get(f"{API}/getUpdates", params={"timeout": 25, "offset": offset}).json()
    for u in r.get("result", []):
        offset = u["update_id"] + 1
        msg = u.get("message") or {}
        chat = (msg.get("chat") or {}).get("id")
        texto = (msg.get("text") or "").strip().lower()
        if not chat:
            continue
        resposta = {"start": "Olá! Envie /relatorio", "/relatorio": "Relatório: 0 pendências"}.get(texto, "Comando não reconhecido. Use /start")
        requests.post(f"{API}/sendMessage", json={"chat_id": chat, "text": resposta})
    time.sleep(1)
# Automação de planilha: pip install openpyxl
# from openpyxl import load_workbook; wb = load_workbook("dados.xlsx")`,
    steps: [
      ['Crie o bot e guarde o token com segurança', 'Fale com o BotFather, gere o token e coloque em variável de ambiente ou arquivo .env fora do Git. <strong>Por quê:</strong> token vazado permite sequestrar o bot. <strong>Como verificar:</strong> print(os.environ["TELEGRAM_TOKEN"]) funciona e o token não aparece no repositório.'],
      ['Responda a comandos com lógica separada', 'Função responder(texto) → resposta; o loop só cuida da API. <strong>Por quê:</strong> testar a lógica fica fácil e o código fica limpo. <strong>Como verificar:</strong> /start e /relatorio respondem no chat de teste.'],
      ['Trate erros e limite de taxa', 'Capture exceções de rede, use timeout e sleep entre ciclos; limite respostas por usuário. <strong>Por quê:</strong> APIs têm limite e quedas são normais. <strong>Como verificar:</strong> simule exceção e veja o bot continuar rodando.'],
      ['Automatize a planilha', 'Com openpyxl leia/atualize células e gere um relatório com totais; salve em novo arquivo. <strong>Por quê:</strong> elimina trabalho manual repetitivo. <strong>Como verificar:</strong> abra o arquivo gerado e confira os valores.'],
      ['Agende e documente', 'Use cron/Agendador de Tarefas para rodar o relatório e documente comandos e permissões no README. <strong>Por quê:</strong> automação precisa rodar sozinha. <strong>Como verificar:</strong> a tarefa agendada gera o arquivo no horário previsto.']
    ],
    check: ['Token fora do código (variável de ambiente) e lógica testável separada do loop.', 'Bot respondendo aos comandos no chat de teste com tratamento de erro.', 'Relatório de planilha gerado e agendamento documentado.'],
    errors: ['Comitar o token do bot no repositório (revogue imediatamente se acontecer).', 'Responder sem rate limit e ser bloqueado pela API.', 'Automação sem log nem tratamento de erro (falha em silêncio).']
  },
  {
    domain: 'ferramenta', re: /ollama|ia local|prompt/,
    title: 'IA local com Ollama — API compatível com OpenAI', tool: 'Ollama',
    goal: 'Rodar um modelo local, chamar via API compatível com OpenAI e construir uma função com prompt estruturado e fallback.',
    pre: `# 1) Instale o Ollama e baixe um modelo leve
ollama pull llama3.2
ollama run llama3.2 "Explique em 2 frases o que é uma API"
# 2) A API local responde em http://localhost:11434/v1 (compatível com OpenAI)
# test.py — chamada com a biblioteca openai
from openai import OpenAI
client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")  # chave local fictícia
resp = client.chat.completions.create(
    model="llama3.2",
    messages=[
        {"role": "system", "content": "Responda em JSON válido com os campos titulo e resumo."},
        {"role": "user", "content": "Texto: relatório de vendas do trimestre."},
    ],
    temperature=0.2,
)
print(resp.choices[0].message.content)`,
    steps: [
      ['Instale e teste o modelo local', 'Baixe um modelo compatível com sua RAM e faça um teste no terminal. <strong>Por quê:</strong> valida a instalação antes de codar. <strong>Como verificar:</strong> ollama list mostra o modelo e a resposta sai em segundos.'],
      ['Chame a API OpenAI-compatível', 'Use base_url local e api_key fictícia; escolha modelo e temperatura. <strong>Por quê:</strong> o mesmo código funciona depois com qualquer provedor compatível. <strong>Como verificar:</strong> o script imprime uma resposta coerente.'],
      ['Estruture o prompt e a saída', 'Peça formato específico (JSON com campos), dê exemplo e use temperatura baixa. <strong>Por quê:</strong> reduz respostas vagas e facilita o parse. <strong>Como verificar:</strong> json.loads(resposta) funciona em 3 execuções seguidas.'],
      ['Valide e trate falhas', 'Verifique campos obrigatórios; se o JSON falhar, tente de novo com correção ou fallback. <strong>Por quê:</strong> modelos locais podem variar a formatação. <strong>Como verificar:</strong> o código não quebra com resposta inválida simulada.'],
      ['Meça e integre à sua ferramenta', 'Registre tempo de resposta e RAM; exponha como comando/função com opção de desligar. <strong>Por quê:</strong> IA local custa recurso da máquina do usuário. <strong>Como verificar:</strong> benchmark registrado e opção --sem-ia funcionando.']
    ],
    check: ['Modelo local rodando e chamada OpenAI-compatível feita com sucesso.', 'Prompt com formato definido e validação da resposta.', 'Tempo/RAM medidos e fallback quando a IA não estiver disponível.'],
    errors: ['Assumir que a saída sempre será JSON válido (valide e trate).', 'Usar temperatura alta e pedir precisão.', 'Colocar chave real de nuvem em código de exemplo local.']
  },
  {
    domain: 'ferramenta', re: /agente|function calling|servidor mcp|\bmcp\b/,
    title: 'Agentes e MCP — ferramentas para a IA usar', tool: 'Function calling / servidor MCP',
    goal: 'Definir uma ferramenta (função) com schema, deixar o modelo escolher quando chamá-la e executar a ação com confirmação humana.',
    pre: `# tools.py — função real + schema para o modelo
import json
def calcular_total(preco: float, quantidade: int) -> dict:
    if preco < 0 or quantidade <= 0:
        return {"erro": "valores inválidos"}
    return {"total": round(preco * quantidade, 2)}

SCHEMA = [{
  "type": "function",
  "function": {
    "name": "calcular_total",
    "description": "Calcula preco x quantidade de um item",
    "parameters": {
      "type": "object",
      "properties": {
        "preco": {"type": "number"},
        "quantidade": {"type": "integer"}
      },
      "required": ["preco", "quantidade"]
    }
  }
}]
# Loop do agente:
# 1) envie messages + tools=SCHEMA
# 2) se a resposta tiver tool_calls, execute a função localmente
# 3) devolva o resultado como role="tool" e chame o modelo de novo
# 4) pare quando a resposta for texto final`,
    steps: [
      ['Escolha uma ferramenta útil e segura', 'Comece com funções puras (cálculo, consulta local, leitura de arquivo permitido) e efeitos reversíveis. <strong>Por quê:</strong> agentes erram; ações irreversíveis exigem confirmação. <strong>Como verificar:</strong> a função tem teste unitário próprio.'],
      ['Escreva o schema com descrições claras', 'Tipos, campos obrigatórios e descrição em linguagem natural do que a função faz. <strong>Por quê:</strong> o modelo escolhe a ferramenta pelas descrições. <strong>Como verificar:</strong> o schema valida em JSON Schema.'],
      ['Implemente o loop de tool calls', 'Receba tool_calls, execute localmente por nome, devolva role=tool e repita até texto final. <strong>Por quê:</strong> é o ciclo que caracteriza um agente. <strong>Como verificar:</strong> o logs mostram a ferramenta chamada e o resultado.'],
      ['Adicione limites e confirmação', 'Max de iterações, timeout, validação de argumentos e aprovação humana antes de ações sensíveis. <strong>Por quê:</strong> evita loops e dano. <strong>Como verificar:</strong> simule ação sensível e veja o pedido de confirmação.'],
      ['Exponha como servidor MCP', 'Empacote as ferramentas em um servidor MCP (stdio/HTTP) e conecte ao cliente compatível. <strong>Por quê:</strong> MCP padroniza o uso por diferentes assistentes. <strong>Como verificar:</strong> o cliente lista e executa a ferramenta via servidor.']
    ],
    check: ['Função local testada separadamente e com validação de entrada.', 'Schema com descrições claras e loop de tool calls funcionando.', 'Limites de iterações e confirmação para ações sensíveis implementados.'],
    errors: ['Deixar o modelo executar ações destrutivas sem confirmação.', 'Schemas vagos que fazem o modelo chamar a ferramenta errada.', 'Loop sem limite máximo de iterações (custo e travamento).']
  },
  {
    domain: 'ferramenta', re: /pytest|benchmark|desempenho|otimizacao|testes/,
    title: 'Testes e desempenho — pytest, casos-limite e benchmark', tool: 'pytest / timeit',
    goal: 'Escrever testes que cobrem caso feliz, limite e erro; medir desempenho antes e depois de otimizar.',
    pre: `# test_ferramenta.py
import pytest
from ferramenta import processar

def test_caso_feliz():
    assert processar("abc")["tamanho"] == 3

def test_limite():
    with pytest.raises(ValueError):
        processar("   ")

@pytest.mark.parametrize("entrada,esperado", [("a", 1), ("ab", 2), ("abc", 3)])
def test_varias_entradas(entrada, esperado):
    assert processar(entrada)["tamanho"] == esperado
# Rodar: pytest -q
# Benchmark simples: python -m timeit -s "from ferramenta import processar" "processar('abc')"
# Meça antes de otimizar e registre o resultado no changelog`,
    steps: [
      ['Liste os comportamentos esperados', 'Para cada função, escreva frases: "dado X, retorna Y"; "dado inválido, levanta ValueError". <strong>Por quê:</strong> testes nascem da especificação. <strong>Como verificar:</strong> cada requisito tem ao menos um teste.'],
      ['Escreva testes no pytest', 'Use asserts simples, pytest.raises para erros e parametrize para variações. <strong>Por quê:</strong> pytest é legível e poderoso. <strong>Como verificar:</strong> pytest -q mostra todos passando.'],
      ['Cubra casos-limite e regressões', 'Entrada vazia, número negativo, texto muito longo e o bug corrigido vira teste. <strong>Por quê:</strong> é onde os erros moram. <strong>Como verificar:</strong> quebre o código de propósito e veja o teste falhar.'],
      ['Meça o desempenho com timeit', 'Meça a função com dados reais antes de qualquer otimização. <strong>Por quê:</strong> otimizar sem medir pode piorar. <strong>Como verificar:</strong> número de repetições/segundo anotado.'],
      ['Otimize o gargalo e compare', 'Altere só o ponto mais lento, rode testes e benchmark de novo. <strong>Por quê:</strong> mudança guiada por dados. <strong>Como verificar:</strong> testes continuam verdes e o tempo caiu.']
    ],
    check: ['Testes para caso feliz, limite e erro passando no pytest.', 'Regressão do último bug coberta por teste.', 'Benchmark antes/depois registrado com testes verdes.'],
    errors: ['Testar só o caminho feliz e nunca o erro.', 'Otimizar sem medir e aumentar a complexidade sem ganho.', 'Testes que dependem de rede/arquivos externos sem controle.']
  },
  {
    domain: 'ferramenta', re: /ideia|requisitos|escopo|layout|projeto|documentacao|mkdocs|docker|telemetria|atualizacao|monetizacao|comunidade|portfolio|electron|vs code|prototipo|problema|extensoes|ferramenta/,
    title: 'Do requisito ao release — projeto, docs e distribuição', tool: 'Método de produto',
    goal: 'Transformar a ideia em README + roadmap + primeiro release funcional, com documentação e distribuição em Docker/instalador.',
    pre: `# README.md — estrutura que converte visitante em usuário
# Minha Ferramenta
Uma frase: o que resolve e para quem.
## Instalação
pip install minha-ferramenta   (ou baixe o release)
## Uso em 30 segundos
minhaf analisar "exemplo"     -> saída esperada
## Exemplos reais (3 casos)
## Configuração (arquivo TOML / variáveis de ambiente)
## Limitações e privacidade (o que coleta? idealmente nada por padrão)
## Como contribuir e licença (MIT)
# Git: git init -> commits pequenos -> tag v0.1.0 -> GitHub Release
# Docs: mkdocs.yml com Material for MkDocs (site/, nav:) + gh-deploy`,
    steps: [
      ['Escreva o problema e a definição de pronto', 'Uma frase para o problema, público e 3 critérios de aceite. <strong>Por quê:</strong> alinha expectativa e evita scope creep. <strong>Como verificar:</strong> um colega lê e repete o objetivo sem dúvida.'],
      ['Crie a menor versão útil', 'Um comando principal que resolve o caso mais comum de ponta a ponta. <strong>Por quê:</strong> protótipo funcional gera feedback real. <strong>Como verificar:</strong> exemplo do README roda em pasta limpa.'],
      ['Documente com README + docs', 'Instalação, uso em 30 s, exemplos, configuração, limitações e licença; MkDocs para páginas detalhadas. <strong>Por quê:</strong> documentação é parte do produto. <strong>Como verificar:</strong> alguém de fora instala seguindo só o README.'],
      ['Distribua em canais simples', 'Release com binário/instalador, wheel no PyPI e/ou imagem Docker com tag fixa. <strong>Por quê:</strong> reduz barreira de entrada. <strong>Como verificar:</strong> instalação limpa em outra máquina funciona.'],
      ['Publique, colete feedback e itere', 'GitHub Issues, changelog, versionamento semântico e roadmap curto; telemetria opt-in só se respeitar a LGPD. <strong>Por quê:</strong> manutenção é o que mantém a ferramenta viva. <strong>Como verificar:</strong> issue real respondida e próxima versão publicada.']
    ],
    check: ['Problema, público e critérios de aceite escritos.', 'README permite instalar e usar em 30 segundos sem ajuda.', 'Primeiro release publicado e canal de feedback aberto (issues/changelog).'],
    errors: ['Construir meses sem mostrar nada a ninguém.', 'README sem exemplo executável (só descrição vaga).', 'Coletar telemetria sem consentimento nem aviso de privacidade.']
  }
);
