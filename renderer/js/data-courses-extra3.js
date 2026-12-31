/* ============ CURSOS EXTRA 3: HUMANAS (5 cursos) ============ */

const COURSES_EXTRA3 = [
{
  id: 'filosofia', name: 'Filosofia — Pensar com Rigor', icon: '🏛', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'Da Grécia à era digital: lógica, ética e as grandes perguntas — o treino mental que atravessa todas as áreas.',
  lessons: [
    {
      id: 'fil-1', title: 'Filosofia Antiga: Sócrates, estoicos e a boa vida', minutes: 15,
      videoSearch: 'filosofia antigua so crates estoicos',
      content: `
<h2>O que filosofia realmente é</h2>
<p>Não é opinião sobre tudo — é o exercício organizado de pensar sobre as fundações: o que existe? como sabemos? como devemos viver? Toda ciência nasceu da filosofia.</p>
<h2>Sócrates: a sabedoria começa na dúvida</h2>
<pre>"Só sei que nada sei"
Método socrático (maiêutica):
  1. perguntar até a pessoa notar o que não sabe
  2. gerar clareza juntos (perguntas)
  3. reconhecer a própria ignorância = primeiro passo

Aplicação hoje: antes de debater, pergunte
"o que você quer dizer com X?" — 80% dos
conflitos são definições não alinhadas.</pre>
<h2>Platão e Aristóteles</h2>
<pre>PLATÃO: mundo das ideias perfeitas vs
  mundo sensível (alegoria da caverna)
ARISTÓTELES: a forma está na matéria
  → lógica (silogismo), ética do meio-termo
  → eudaimonia: florescimento por hábito
  "Nós somos o que repetidamente fazemos."</pre>
<h2>Estoicos: a filosofia que virou tendência</h2>
<pre>Sêneca, Epicteto (escravo→filósofo), Marco Aurélio (imperador)

DICOTOMIA DO CONTROLE:
  depende de você: julgamentos, ações, valores
  não depende: opinião alheia, clima, economia
  → sofrimento = querer controlar o segundo
  → liberdade = focar no primeiro

Premeditatio malorum: ensaio mental adverso
Amor fati: usar tudo como material
Memento mori: a morte dá urgência e sentido

Estoicismo ≠ indiferença: é compromisso
com o controlável + aceitação serena do resto.</pre>
<h2>Epicuro: o prazer como ausência de dor</h2>
<pre>Mal-entendido: "epicúro = festeiro"
Real: hedonismo racional — o prazer máximo
é a ataraxia (tranquilidade da alma):
amigos, comida simples, mente sem perturbação</pre>
<div class="tip">💡 Leitura primária acessível: Meditações (Marco Aurélio), Cartas a Lucílio (Sêneca), Enchiridion (Epicteto). Um capítulo por dia muda a rotina mental.</div>`
    },
    {
      id: 'fil-2', title: 'Filosofia Moderna: razão, eu e contrato', minutes: 14,
      videoSearch: 'filosofia moderna descartes kant',
      content: `
<h2>Descartes: a virada para o sujeito</h2>
<pre>"Penso, logo existo" (Cogito, ergo sum)
Método da dúvida radical: duvidar de tudo
até sobrar algo firme → a dúvida duvida
→ eu penso → existo

O ponto de partida não é mais Deus/mundo:
é a CONSCIÊNCIA.</pre>
<h2>Empirismo vs Racionalismo</h2>
<pre>DESCARTES: conhecimento por dedução
LOCKE: mente = tábula rasa; tudo da experiência
HUME: ceticismo — não vemos causalidade,
  só sucessão constante
KANT: síntese — conhecimento começa na
  experiência, mas tem estruturas a priori
  (espaço/tempo/causalidade = "óculos da mente")</pre>
<h2>Kant: o imperativo categórico</h2>
<pre>"Age apenas segundo uma máxima que possas
querer que se torne lei universal"

Teste prático: sua ação viraria lei universal?
  Mentir universalizada → confiança impossível
  → contradição → errado

Pessoas são FIM, nunca apenas meio.
→ base filosófica dos direitos humanos.</pre>
<h2>O contrato social</h2>
<pre>HOBBES: estado de natureza = guerra de todos
  → contrato → Leviatã (Estado absoluto)
LOCKE: direitos naturais (vida, liberdade,
  propriedade); Estado serve ou é deposição
  → base da independência dos EUA
ROUSSEAU: o homem é bom, a sociedade corrompe
  → "vontade geral" e crítica à desigualdade</pre>
<h2>Utilitarismo e Rawls</h2>
<pre>BENTHAM/MILL: maior felicidade do maior número
→ base do direito penal utilitário
Crítica: pode sacrificar minorias
RAWLS: justiça como fairness — véu de
  ignorância: que regras você criaria sem
  saber qual lugar ocupa?</pre>
<div class="tip">💡 Cada filósofo = uma pergunta: Descartes (o que posso saber?), Kant (como devo agir?), Hume (por que creo no sol de amanhã?). Pratique: passe uma opinião sua pelo teste kantiano e pelo utilitarista.</div>`
    },
    {
      id: 'fil-3', title: 'Contemporânea: existencialismo, poder e linguagem', minutes: 14,
      videoSearch: 'existencialismo nietzsche foucault',
      content: `
<h2>Nietzsche: valores após a morte de Deus</h2>
<pre>"Deus morreu" = diagnóstico: a base de
valores desmoronou; vem o niilismo.
Resposta: CRIAR valores (übermensch:
o self que se supera)

Vontade de poder: impulso de crescimento
Eterno retorno: viveria esse ciclo
infinitamente? Então viva diferente.

Atenção: a irmã distorceu o arquivo
para uso nazista — estude pelo texto.</pre>
<h2>Existencialismo: liberdade como peso</h2>
<pre>SARTRE: "a existência precede a essência"
→ você é o que FAZ (projeto + escolha)
"Condenado a ser livre"
Má-fé: fingir que não escolhe

BEAUVOIR: nasce-se mulher, torna-se mulher
→ o "feminino" como construção situacional

CAMUS: o absurdo = apelo ao sentido ×
silêncio do mundo → resposta: REVOLTA
(viver lúcido, sem garantia)</pre>
<h2>Foucault: poder, saber e corpo</h2>
<pre>Poder não é só "o Estado proíbe":
  MICROFÍSICA — está em toda relação
  (escola, hospital, prisão)
DISCIPLINA: produz corpos dóceis
SABER-PODER: cada época define o que
  conta como "verdade"
BIOPOLÍTICA: o poder gere vidas
  (hoje: dados, métricas, algoritmos)

Uso correto: lente de questionamento,
não manual de paranoia.
"Sempre pergunte: quem define o normal?"</pre>
<h2>A virada linguística</h2>
<pre>WITTGENSTEIN I: linguagem retrata fatos;
  "o que não se pode dizer, se deve calar"
WITTGENSTEIN II: significado = USO
  (jogos de linguagem; família de usos)
→ filosofia vira terapia conceitual:
  problemas = confusões de linguagem</pre>
<h2>Pensamento brasileiro</h2>
<ul>
<li>Darcy Ribeiro: o povo como construção cultural</li>
<li>Sergio Buarque de Holanda: o "homem cordial"</li>
<li>Florestan Fernandez: o brasileiro como o outro</li>
<li>Fanon: descolonização psíquica (Pele Negra, Máscaras Brancas)</li>
</ul>
<div class="tip">💡 Fecho do curso: pegue um fenômeno atual (algoritmo, trabalho, corpo) e analise com uma lente: dicotomia estoica? imperativo kantiano? microfísica do poder? Filosofia que desce à internet é ferramenta.</div>`
    }
  ]
},
{
  id: 'psicologia', name: 'Psicologia Geral', icon: '🧠', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'Como a mente funciona de verdade: cognição, emoção, desenvolvimento e comportamento — sem autoajuda barata.',
  lessons: [
    {
      id: 'psic-1', title: 'O que é psicologia + cognição', minutes: 15,
      videoSearch: 'psicologia geral curso cognição memória',
      content: `
<h2>Psicologia = ciência</h2>
<pre>Estudo científico do comportamento e dos
processos mentais: hipótese → método →
dados → revisão por pares.

Não é: leitura a frio, "energias",
tarô com nome chique.
Psicólogo: profissional regulamentado
(Lei 4.119/1962) ≠ psiquiatra (médico,
prescreve) ≠ "coach" sem formação.</pre>
<h2>As grandes escolas</h2>
<pre>ESTRUTURALISTA/FUNCIONALISTA: decompor
  a mente / para que serve
PSICANÁLISE (Freud): inconsciente
  → hoje: poucos achados replicados,
  mas conceitos entraram na cultura
BEHAVIORISMO (Skinner): comportamento
  = reforço → base dos TCCs e de hábito
HUMANISTA (Rogers, Maslow): potencial,
  autorealização
COGNITIVISTA (50+): mente = processamento
  de informação → base da neurociência atual</pre>
<h2>Atenção: o gargalo</h2>
<pre>Atenção → memória de trabalho (~4-7 itens)
→ memória de longo prazo

Multi-tasking é mito: o cérebro ALTERNA
e paga pedágio (~20% por troca).

Inattentional blindness: o gorila invisível
— você não vê o óbvio quando focado em outro lugar.</pre>
<h2>Memória: o arquivo que reescreve</h2>
<pre>Sensória (&lt;1s) → curto prazo → longo prazo
(codificação + armazenamento + recobrança)

Esquemas organizam: conhecimento prévio
= melhor memória (estudar CONECTANDO funciona)

Memória é RECONSTRUTIVA (Loftus):
  perguntas sugestionais criam falsas
  memórias ("quando bateu" vs "encostou":
  97% vs 32% memorizam o impacto)
  → testemunha infantil: cuidado com
  perguntas indutoras</pre>
<div class="tip">💡 Teste você mesmo: Stroop test e n-back online. 5 minutos provando que sua intuição sobre a mente não é confiável.</div>`
    },
    {
      id: 'psic-2', title: 'Emoção, motivação e viés', minutes: 14,
      videoSearch: 'psicologia emoção motivacao vieses',
      content: `
<h2>Emoção não é o oposto da razão</h2>
<pre>Damásio: pacientes com lesão que desconecta
emoção do raciocínio → PARALISIA de decisão.
Sem emoção não há escolha.

Regulação (Gross) — da mais à menos eficaz:
  1. reavaliação cognitiva (mudar o significado)
  2. atenção (desviar da ruminação)
  3. ressignificação da situação
  4. supressão expressiva (⚠ a pior:
     custa memória e relação)</pre>
<h2>Motivação: autodeterminação</h2>
<pre>DECI & RYAN: 3 necessidades psicológicas
  AUTONOMIA (eu escolho)
  COMPETÊNCIA (eu consigo)
  VÍNCULO (eu pertenço)
→ ambiente que satisfaz = motivação intrínseca
→ recompensa externa por prazer: overjustification
  (pagar por atividade prazerosa REDUZ o prazer)

FLOW (Csikszentmihalyi): desafio ≈ habilidade
+ feedback claro + foco total = imersão</pre>
<h2>Vieses cognitivos (os bugs mentais)</h2>
<pre>CONFIRMAÇÃO: buscamos o que confirma
DISPONIBILIDADE: julgamos pelo fácil de lembrar
ÂNCORA: o 1º número ancora tudo
PROPRIEDADE: o que é "meu" vale mais
PERDA: perder dói 2x mais que ganhar
(EXCESSO DE CONFIANÇA: 80% se acham acima da média)
EFEITO ILLUSORY TRUTH: repetição = "verdade"</pre>
<h2>Decisão: Sistema 1 × Sistema 2</h2>
<pre>KAHNEMAN: S1 rápido/emocional; S2 lento/preguiçoso
→ a maioria das escolhas é S1 endossado pelo S2

Debiasing que funciona:
  pré-mortem ("isso falhou, por quê?")
  critérios + pesos explícitos
  "o que o cético diria?"
  reversível? rápido. irreversível? devagar.</pre>
<div class="tip">💡 Aplicação hoje: identifique 1 decisão da semana tomada pelo S1 e reescreva com pré-mortem. Viés não observado é viés que decide por você.</div>`
    },
    {
      id: 'psic-3', title: 'Desenvolvimento, social e saúde mental', minutes: 14,
      videoSearch: 'psicologia desenvolvimento social saúde mental',
      content: `
<h2>Desenvolvimento</h2>
<pre>PIAGET: 4 estágios cognitivos (a noção de
  "criança pensa diferente" é legado dele)

VYGOTSKY: aprendizagem é social antes de individual
  ZDP (zona de desenvolvimento proximal):
  o que a criança faz com ajuda
  → "andaimes" (scaffolding): suporte
  graduado, retirado gradualmente

ERIKSON: 8 fases psicossociais — identidade
  na adolescência, integridade na velhice.
  Desenvolvimento NÃO termina aos 18.</pre>
<h2>Psicologia social</h2>
<pre>CONFORMIDADE (Asch): 75% seguem o grupo
  errado pelo menos 1 vez
OBEDIÊNCIA (Milgram): 65% administram
  "choque letal" por ordem de jaleco
  → o mal banal são contextos
DISONÂNCIA COGNITIVA (Festinger):
  crença × ação conflitam → mudamos a crença
  → base da persuasão e do marketing
EFEITO ESPECTADOR: quanto mais gente,
  menor a ajuda (difusão de responsabilidade)
  → peça ajuda a UMA pessoa específica</pre>
<h2>Apego</h2>
<pre>BOWLBY/AINSWORTH: vínculos iniciais formatam
expectativas de relação (modelos internos)
  SEGURO: explora, confia, regula
  ANSEIOSO: hiperprocura validação
  EVITANTE: hiperautossuficiência
  DESORGANIZADO: conflitos (trauma)
→ estilos mudam na vida adulta
  (earned security: segurança construída)</pre>
<h2>Saúde mental: o que é evidence-based</h2>
<pre>TRANSTORNO = padrões que causam sofrimento
  ou disfunção (não "tristeza normal")

TCC: padrão-ouro para ansiedade, depressão,
  TOC, fobias (meta-análises confirmam)
MEDICAÇÃO: quando indicada — biologia
  tratável, não "fraqueza"
ISO...SOLO: isolamento crônico é fator de
  risco (Holt-Lunstad: tanto quanto fumar)
SONO: 7-9h; privação = déficit cognitivo</pre>
<h2>Quando procurar ajuda</h2>
<ul>
<li>Sofrimento persistente (&gt;2 semanas) que afeta trabalho/relações</li>
<li>Ansiedade paralisa, pânico recorrente</li>
<li>Ideação suicida: CVV 188 (gratuito, 24h)</li>
<li>Substâncias como régua de humor</li>
</ul>
<div class="tip">💡 Letramento em psicologia é defesa: você identifica viés em propaganda, disonância em debate — e busca ajuda cedo, sem drama, para você e sua família.</div>`
    }
  ]
},
{
  id: 'sociologia', name: 'Sociologia: a Sociedade Decodificada', icon: '👥', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'Estruturas, desigualdade, trabalho e cultura: as lentes que explicam o mundo além do senso comum.',
  lessons: [
    {
      id: 'socio-1', title: 'Os clássicos: Durkheim, Weber e Marx', minutes: 14,
      videoSearch: 'sociologia durkheim weber marx',
      content: `
<h2>A imagem sociológica</h2>
<pre>C. Wright Mills: biografia × história social
→ seu desemprego é "fracasso pessoal" ou
"reestruturação econômica"?
→ sua ansiedade é "química" ou "pressão competitiva"?
As duas — saber a diferença é poder.</pre>
<h2>Durkheim: fatos sociais</h2>
<pre>FATOS SOCIAIS: maneiras de agir/pensar
externas ao indivíduo e coercitivas
(a moda, a língua, a norma)
→ "tratem os fatos sociais como coisas"

SOLIDARIEDADE:
  MECÂNICA: semelhança (sociedades pequenas)
  ORGÂNICA: divisão do trabalho
ANOMIA: quando as normas desmoronam
(estudo sobre suicídio: fato social,
não apenas individual)</pre>
<h2>Weber: sentido e burocracia</h2>
<pre>AGIR SOCIAL: comportamento com sentido
subjetivo voltado ao outro

DOMINAÇÃO legítima (3 tipos):
  TRADICIONAL ("sempre foi assim")
  CARISMÁTICA (líder excecional... excepcional)
  RACIONAL-LEGAL (burocracia)

BUROCRACIA: a "gaiola de ferro"
→ eficiente E desumanizante
→ o dilema de hospital, banco e Estado

DESSACRALIZAÇÃO DO MUNDO: a racionalização
expulsa o mistério; a ciência explica
mas não diz "o que fazer"</pre>
<h2>Marx: trabalho, classe e ideologia</h2>
<pre>MATERIALISMO HISTÓRICO: a base econômica
condiciona a superestrutura (lei, religião,
cultura, Estado)
→ "história da luta de classes"

MAIS-VALIA: o trabalho produz mais do que
custa o salário → a diferença vira lucro
→ exploração é ESTRUTURA, não maldade

ALIENAÇÃO: o trabalhador não se reconhece
no produto, no processo, nos colegas

IDELOGIA: as ideias da classe dominante
são as ideias dominantes
→ "mérito" oculta ponto de partida desigual</pre>
<div class="tip">💡 Exercício: pegue 1 "escolha pessoal" sua (curso, cidade, emprego) e mapeie 3 fatores estruturais. Senso comum: "eu escolhi". Sociologia: "dentro de que margem eu escolhi".</div>`
    },
    {
      id: 'socio-2', title: 'Sociedade contemporânea: trabalho, corpo e tecnologia', minutes: 13,
      videoSearch: 'sociologia contemporanea trabalho precarização',
      content: `
<h2>O trabalho mudou (e a lei não)</h2>
<pre>FORDISMO (1913-70s): produção em massa,
emprego estável, carreira, contrato social

FLEXIBILIZAÇÃO (1980s+): terceirização,
"flexibilidade" = instabilidade

ECONOMIA DE PLATAFORMA:
  app é "empresa", você é "parceiro"
  → sem CLT: sem férias, 13º, INSS
  ALGORITMOGESTÃO: o chefe é código
  (nota, rota, bloqueio) — opacidade
  total sobre POR QUE você foi avaliado assim
  → "autoexploração": gerir-se como CEO
  de si mesmo (Han: sociedade do cansaço)</pre>
<h2>Desigualdade: números que importam</h2>
<ul>
<li>1% mais rico concentra parcela desproporcional da renda (WID/Receita)</li>
<li>Mobilidade social no Brasil: baixa — filho de pobre permanece pobre na maioria dos estudos</li>
<li>Salários de mulheres e pessoas negras abaixo da média (IBGE/IPEA)</li>
<li>Educação: a variável que mais move renda — e a que mais desigual no acesso</li>
</ul>
<h2>Corpo e identidade</h2>
<pre>BUTLER: gênero como performativo
( não o que você é, o que você faz
repetidamente — atos que se cristalizam)

BOURDIEU: capital cultural e habitus
→ o "gosto" é CLASSIFICADO: "música culta"
vs "pop" = posição social disfarçada
→ a escola premia o capital da classe
média/alta → reproduz desigualdade
com "mérito"</pre>
<h2>Tecnologia e poder</h2>
<pre>ZUBOFF: capitalismo de vigilância
→ dados comportamentais como matéria-prima
→ cada "grátis" paga com privacidade

CASTELLS: poder nas redes; exclusão digital
como nova forma de exclusão
(quem não está online não existe
civicamente: banco, governo, emprego)</pre>
<h2>Como sociólogos sabem disso?</h2>
<ul>
<li>Quantitativo: surveys (IBGE, DataFolha), censos</li>
<li>Qualitativo: etnografia, entrevistas, grupos focais</li>
<li>Misto: análise de redes sociais, logs (com ética)</li>
</ul>
<div class="tip">💡 Leitura de saída: "Sociedade Contemporânea" (Giddens). Sociologia bem muda como você lê jornal: toda manchete tem estrutura, interesse e quem não foi ouvido.</div>`
    }
  ]
},
{
  id: 'historia-arte', name: 'História da Arte', icon: '🎨', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'De Lascaux aos NFTs: entender a arte é entender a história humana vista pelos olhos.',
  lessons: [
    {
      id: 'hart-1', title: 'Da pré-história ao Barroco', minutes: 14,
      videoSearch: 'história da arte renascimento',
      content: `
<h2>Pré-história: a primeira revolução</h2>
<pre>Lascaux (~17.000 a.C.), Altamira,
Serra da Capivara (PI): animal, movimento,
mão humana → cognição simbólica
(o gesto de pintar = o que nos torna humanos)</pre>
<h2>Antiguidade: sagrado e poder</h2>
<pre>EGITO: eternidade, proporção canônica
GRÉCIA: a revolução humanista
  arcaico rígido → clássico (Policleto:
  cânone, contrapposto) → helenístico
  (emoção: Laocoonte)
ROMA: propaganda em mármore e concreto
  retrato verista (o poder é biográfico)
  arco, cúpula (Panteão)</pre>
<h2>Idade Média: arte como teologia</h2>
<pre>ROMÂNICO: muralhas, abóbadas — fé fortaleza
GÓTICO (1140+): arco ogival + contraforte
+ vitral = a LUZ entra (Deus como luz)
→ vitrais ensinavam o analfabeto
→ sem perspectiva (tamanho = importância)</pre>
<h2>Renascimento: o homem mede tudo</h2>
<pre>1420-1600, Itália (mecenato Médici + clássicos):
  PERSPECTIVA (Brunelleschi/Alberti:
  matemática da visão)
  ANATOMIA (Leonardo dissecou; Michelangelo)
  SFUMATO (transição luz-sombra)
  MECENAS: arte financiada por poder
Grandes: Leonardo, Michelangelo, Rafael,
Botticelli, Ticiano; Norte: Dürer, Van Eyck (óleo!)</pre>
<h2>Barroco: o contraste</h2>
<pre>Contrarreforma: a Igreja cativa pelos
afetos (Caravaggio: luz dramática,
santos com pés sujos)
Bernini: escultura que rompe o mármore
→ barroco = contraste: luz/sombra,
dor/êxtase, céu/inferno</pre>
<div class="tip">💡 Método FIT para ver arte: Formal (linha, cor, forma), Iconográfico (o que representa), Contextual (quando/por quê), Teórica (como as teorias leem). 30 min por obra, 3 obras por visita.</div>`
    },
    {
      id: 'hart-2', title: 'Modernidade e contemporâneo: a arte explode', minutes: 13,
      videoSearch: 'história da arte moderna contemporânea',
      content: `
<h2>Século XIX: a câmera muda tudo</h2>
<pre>FOTOGRAFIA (1839) → "a pintura morreu?"
Não: ela se libertou de retratar o real:
IMPRESSIONISMO: capturar a LUZ e o instante
(Monet — "Impression, Sunrise" deu nome
ao movimento e foi escarnecida)
PÓS-IMPRESSIONISMO: Van Gogh (emoção na cor),
Cézanne (geometria → cubismo), Gauguin</pre>
<h2>As vanguardas do século XX</h2>
<pre>FAUVISMO: cor pura (Matisse)
CUBISMO (1907): múltiplos ângulos (Picasso)
EXPRESSAOISMO: angústia (Munch: O Grito)
DADA (1916): urinal assinado (Duchamp)
→ a arte é a IDEA, não o objeto
SURREALISMO: inconsciente + acaso (Dalí)
BAUHAUS: arte + técnica + função →
design moderno ("less is more")
→ 50 anos que valeram 500 do passado</pre>
<h2>Pós-guerra: Nova York assume</h2>
<pre>ABSTRACT EXPRESSIONISM: Pollock drip
→ Paris perde o centro
POP ART (Warhol): latas Campbell, Marilyn
→ arte consome e é consumida
MINIMALISMO: "o que você vê é o que é"
CONCEITUAL: a ideia &gt; objeto
→ a arte vira argumento filosófico</pre>
<h2>Contemporâneo: global e digital</h2>
<pre>→ fim do cânone ocidental único:
Basquiat (do gueto ao museu), Frida Kahlo
redescoberta, Tarsila, Vik Muniz,
Beatriz Milhazes, arte indígena
contemporânea como soberania
INSTALAÇÃO/PERFORMANCE/VÍDEO: novos meios
NFT (2021+): Beeple US$ 69M → proveniência
on-chain, autoria, originalidade em debate</pre>
<h2>O mercado (sem ingenuidade)</h2>
<ul>
<li>Leilões formam preço (não "valor")</li>
<li>Galerias = filtro de legitimidade</li>
<li>Museus = memória e política de acervo</li>
<li>Lavagem de dinheiro via arte é documentada (OCCRP)</li>
</ul>
<div class="tip">💡 Exercício final: escolha 1 obra de cada período e responda: o que ela respondia na época? E o que responde hoje? Museu vira reflexão quando você faz essa pergunta.</div>`
    }
  ]
},
{
  id: 'historia-brasil', name: 'História do Brasil', icon: '🇧🇷', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'De Cabral à república digital: colônia, império e democracia — o Brasil sem mitos e sem cinismo.',
  lessons: [
    {
      id: 'hbr-1', title: 'Brasil Colônia: formação, escravidão e resistência', minutes: 15,
      videoSearch: 'história do brasil colônia',
      content: `
<h2>Antes de 1500</h2>
<p>Milhares de nações originárias: línguas, agricultura, cerâmica, cidades (Serra da Capivara: presença humana antigo em debate científico). O "descobrimento" é a visão europeia; para os povos originários, foi encontro — ou invasão.</p>
<h2>A colônia pelos ciclos econômicos</h2>
<pre>PAU-BRASIL (1500-1530): escambo com
  nativos; depois espoliado

AÇÚCAR (séc. XVI-XVII): Pernambuco,
  engenhos, latifúndio, monocultura,
  sociedade de classes rígida
  → base: ESCRAVIDÃO africana
  (~4,9 milhões trazidos — o maior
  tráfico atlântico da história)

OURO (séc. XVIII): Minas; o "quinto"
  (20% imposto) sufoca; Inconfidência
  (1789, Tiradentes): primeira expressão
  de identidade política brasileira</pre>
<h2>Resistência: agência, não só vitimização</h2>
<pre>QUILOMBO PALMARES (Zumbi, ~1630-1694):
  100 anos de estado negro armado
  contra a potência colonial da época
  → 20/11: Dia da Consciência Negra
  (feriado nacional desde 2024)
  → quilombolas: comunidades
  constitucionais (ADCT art. 68)

Outras frentes: revoltas (Malê 1835),
  fugas, acordos, sincretismo,
  redes de informação — a história
  negra é também de AGÊNCIA</pre>
<h2>Administração colonial</h2>
<pre>Capitanias hereditárias (1534): falharam
Geral Governo (1548): centralização
Sesmarias: origem do latifúndio
Jesuítas: catequese + economia (aldeias)
Marquês de Pombal (1750s): reformas,
  expulsão dos jesuítas, Companhia
  do Pará e do Maranhão</pre>
<h2>1808: o invertido</h2>
<p>A corte foge para o Brasil (Napoleão). O Brasil abre portos, vira Reino Unido (1815) — pela primeira vez na história moderna, a colônia vira sede do império. Em 1822, a Independência nasce desse invertido: manutenção da unidade, da monarquia — e da escravidão.</p>
<div class="tip">💡 Fontes para ir além: "Casa-Grande & Senzala" (Freyre — reler com crítica), "Formação do Brasil Contemporâneo" (Sergio Buarque), historiografia negra contemporânea (a historiografia negra contemporânea renovou a área).</div>`
    },
    {
      id: 'hbr-2', title: 'Império: Pedro I, Regência e Pedro II', minutes: 14,
      videoSearch: 'história do brasil império dom pedro',
      content: `
<h2>Primeiro Reinado (1822-1831)</h2>
<pre>Dom Pedro I:
  Independência (7/4) mantendo unidade
  + monarquia + escravidão
  Constituição 1824: outorgada, poder
  MODERADOR (o imperador árbitro),
  voto censitário (renda)
  → desgaste: autoritarismo + custos
  → abdicação (1831)</pre>
<h2>Período Regencial (1831-1840)</h2>
<pre>Regências + revoltas PROVINCIAIS:
  Cabanagem (PA, 1835-40): a mais popular
  Sabinada (BA), Balaiada (MA),
  Farroupilha (RS, 1835-45): 10 anos
  de Estado rio-grandense

O Brasil desmanchou? NÃO:
  a unidade foi REAFIRMADA — e a
  instabilidade exigiu um forte
  centralizador → volta da monarquia</pre>
<h2>Golpe da Maioridade (1840)</h2>
<p> Pedro II coroado aos 14 anos: estabilidade política enquanto a Europa revolucionava. O Segundo Reinado foi o OÁSIS regional — e construiu o país.</p>
<h2>Segundo Reinado: café, ferrovia e escravidão</h2>
<pre>CAFÉ: Vale do Paraíba → Oeste Paulista
  (terra roxa!) → imigração europeia
  (substituição gradual do trabalho)
FERROVIA: integração + capital inglês
Parlamento: liberais × conservadores
  (rodízio + pactos — o "coronelismo" rural se forma)</pre>
<h2>A abolição lenta e cortada</h2>
<pre>1850: Lei Eusébio de Queirós (fim do
  tráfico — pressão inglesa)
1871: Lei do Ventre Livre (filho de
  escrava "livre" até 21 — ficção)
1885: Sexagenários (60+)
13/05/1888: LEI ÁUREA — assinada pela
  princesa Isabel, SEM indemnização
  aos escravizados, SEM terra, SEM escola
→ 135 anos de pós-abolição sem integração
  = a explicação estrutural da exclusão</pre>
<h2>O fim da monarquia (1889)</h2>
<pre>3 forças contra o regime:
  1. ESCRAVOCRATA: perde tudo com a Áurea
  2. MILITAR: questão militar +
     positivismo ("ordem e progresso")
  3. BURGUESIA: sem representação
→ 15/11/1889: Proclamação MILITAR
  (Deodoro): sem sangue, sem povo,
  sem consulta — república nascida
  de golpismo de elite</pre>
<div class="tip">💡 Método de estudo por período: quem decide? quem paga a conta? quem fica de fora? Se souber responder os três, você entendeu a história — não decorou.</div>`
    },
    {
      id: 'hbr-3', title: 'República: de Café com Leite à democracia digital', minutes: 14,
      videoSearch: 'história do brasil república',
      content: `
<h2>República Velha (1889-1930)</h2>
<pre>POLÍTICA DO CAFÉ COM LEITE:
  SP × MG — rodízio presidencial +
  política dos governadores (coronelismo:
  voto de cabresto) → a fraude como sistema

1891: primeira república constitucional
  (sufrágio masculino relativo)
Encilhamento (1889-91): inflação e
  especulação; Rui reorganiza</pre>
<h2>Era Vargas (1930-1945)</h2>
<pre>Revolução de 1930: Getúlio no poder
Estado Novo (1937-45): ditadura,
  censura (DIP), CLT (1943: direitos
  trabalhistas — controle + proteção)
  → industrialização acelerada
  (CSN, Vale), nacionalismo econômico
Contradição: direitos sociais sob
  ditadura — o debate permanece</pre>
<h2>Democracia restaurada e a instabilidade</h2>
<pre>1946: constituição democrática
  Dutra (1946-55): US filiações,
  milagre industrial inicial
JK (1956-61): Brasília (planalto),
  50 anos em 5, nacional-desenvolvimentismo,
  construtivismo (Niemeyer)
→ 1961: Jânio renuncia; João
  Goulart assume; radicalização</pre>
<h2>Ditadura Militar (1964-1985)</h2>
<pre>Golpe 31/03/1964 (contexto:
  guerra fria, reforma agrária em debate)
AI-5 (1968): o ano mais duro —
  censura, cassações, tortura (comissões
  da verdade documentaram)
Milagre econômico (1968-73): 10%+ PIB
  mas dívida externa + desigualdade
Abertura lenta e gradual (Geisel→Figueiredo)
1979: Lei da Anistia ("os dois lados" —
  debatida até hoje)
1984: Diretas Já (1,6 milhão na Paulista;
  emenda derrotada)
1985: Tancredo → Sarney: democracia de volta</pre>
<h2>Nova República</h2>
<pre>1988: CONSTITUINTE CIDADÃ (a mais longa
  — direitos sociais, liberdade de expressão,
  multipartidarismo)
1989-92: Collor (1º direta pós-ditadura;
  impeachment por pedaladas/corrupção)
Itamar: Plano REAL (1994: fim da
  hiperinflação que matou 3 moedas em 5 anos)
FHC (1995-2002): estabilização,
  privatisações, Mercosul maduro
LULA (2003-2010): crescimento, Bolsa
  Família, 8 anos de expansão de renda
DILMA (2011-2016): impeachment (pedaladas)
2018: Bolsonaro | 2022: Lula (3º mandato)
→ polarização digital, desinformação,
  transição energética, IA no trabalho:
  o presente como objeto de história</pre>
<h2>Conceitos que explicam o Brasil</h2>
<ul>
<li>CORONELISMO: poder local = terra + clientelismo (Viana)</li>
<li>MANDARINISMO: política como troca de cargos</li>
<li>JEITINHO: a regra burlada por afeto (norma informal ≠ corrupção)</li>
<li>PERSONALISMO: o líder acima das instituições</li>
<li>PATRIMONIALISMO: público × privado confundidos (conceito consolidado por Raymundo Faoro)</li>
</ul>
<div class="tip">💡 Leitura de saída: "Raízes do Brasil" (Sergio Buarque de Holanda) + "O Povo Brasileiro" (Darcy Ribeiro) + "1964: O Golpe" (com historiografia recente). História do Brasil é debate vivo — quem entende o passado negocia o presente.</div>`
    }
  ]
}
];