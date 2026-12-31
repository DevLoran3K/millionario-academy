/* ============ CURSO DE REDAÇÃO (ENEM/VESTIBULARES/CONCURSOS) ============
   8 aulas completas: do zero à nota 1000.
================================================ */

const COURSES_REDACAO = [
{
  id: 'redacao',
  name: 'Redação Nota 1000 — do Zero',
  icon: '✍️',
  tag: '120 aulas · 240 dias',
  category: 'Educação',
  duration: '240 dias',
  desc: 'Curso completo de dissertação-argumentativa: estrutura, argumentação, coesão, gramática, proposta de intervenção e prática com temas reais.',
  lessons: [
    {
      id: 'rda-1', title: 'Aula 1 — O que avalia a banca (as 5 competências)', minutes: 20,
      videoSearch: 'redacao enem competencias corretor como corrigir',
      content: `
<h2>Bem-vindo ao curso de redação mais completo</h2>
<p>Aqui você vai entender a redação como o CORRETOR entende — não como "texto bonito". Nota 1000 não é talento: é <strong>sistema</strong>. E sistema se aprende.</p>
<h2>O gênero cobrado: dissertação-argumentativa</h2>
<p>ENEM, concursos e a maioria das Vestibulares pedem: apresentar um <strong>tema social</strong>, defender um <strong>ponto de vista (tese)</strong> com <strong>argumentos</strong> e finalizar com <strong>proposta de intervenção</strong> (quem faz, o quê, como, para quê).</p>
<h2>As 5 competências (o espelho da sua nota)</h2>
<pre>C1 — Norma culta: gramática, ortografia, pontuação
C2 — Compreensão do tema + texto dissertativo-argumentativo
     (fugir do tema = nota zero na C2 e anulação!)
C3 — Argumentação: seleção e organização dos argumentos
     em defesa da tese (hierarquia, ordem)
C4 — Coesão: conectivos entre períodos e parágrafos
     (repetição de conector = perda; variedade = nota)
C5 — Proposta de intervenção COMPLETA (só no ENEM):
     agente + ação + meio/modo + finalidade + detalhamento</pre>
<p>Cada competência vale 0-200 pontos. A redação vale 1000 (ENEM). Média histórica brasileira: ~600-650. Quem passa em medicina/curso concorrido: 900+.</p>
<h2>Os 3 pecados capitais (reprovados silenciosos)</h2>
<ol>
<li><strong>Fuga ao tema:</strong> tangenciou = perde C2 inteira. A tese deve RESPONDER à pergunta do tema.</li>
<li><strong>Texto fora do gênero:</strong> narração, storytelling pessoal, "carta ao leitor" — zero pontos de C2/C3.</li>
<li><strong>Desrespeito aos direitos humanos:</strong> proposta absurdista = anulação.</li>
</ol>
<h2>Como este curso funciona</h2>
<ol>
<li>Aula 2: estrutura do texto (parágrafo perfeito)</li>
<li>Aula 3: argumentação e repertório sociocultural</li>
<li>Aula 4: coesão (o mapa dos conectivos)</li>
<li>Aula 5: gramática aplicada à redação</li>
<li>Aula 6: proposta de intervenção nota 200</li>
<li>Aula 7: método completo tema→texto (em 50 min)</li>
<li>Aula 8: prática guiada com temas + erros que anulam</li>
</ol>
<div class="tip">💡 Regra de ouro da aula 1: escreva REDAÇÃO toda semana desde hoje. Corrija com as 5 competências como checklist. Nota é consequência de repetição consciente.</div>`
    },
    {
      id: 'rda-2', title: 'Aula 2 — A estrutura: parágrafo perfeito e o texto inteiro', minutes: 20,
      videoSearch: 'estrutura redacao enem introducao desenvolvimento conclusao',
      content: `
<h2>A arquitetura de 4 parágrafos</h2>
<pre>P1 — INTRODUÇÃO (~4-5 linhas): contexto + tese
P2 — DESENVOLVIMENTO 1 (~6-7 linhas): argumento 1
P3 — DESENVOLVIMENTO 2 (~6-7 linhas): argumento 2
P4 — CONCLUSÃO (~5-6 linhas): proposta de intervenção

Total: 25-30 linhas (o ENEM dá 30 linhas — use todas!)</pre>
<h2>Introdução: o modelo "contexto → problema → tese"</h2>
<pre>1. CONTEXTO: alusão histórica, fato, obra, dados
   "Desde a Constituição de 1988, o Brasil garante..."
2. PROBLEMA: apresenta o tema como problema
   "...contudo, o saneamento básico ainda atinge
    apenas 60% da população."
3. TESE: seu posicionamento + os 2 eixos do texto
   "Nesse cenário, a crise persiste devido à
    negligência estatal E à desinformação midiática."</pre>
<div class="tip">💡 A tese é o GPS do texto: cada desenvolvimento MUST defender uma parte dela. Tese sem eixos = texto perdido. Eixos sem tese = parágrafo sem direção.</div>
<h2>Parágrafo de desenvolvimento: a estrutura TOPIC</h2>
<pre>T — Tópico frasal: 1 frase com o argumento
    ("Em primeira análise, a negligência estatal...")
O — Orientação: explica O QUE e POR QUE
    (o mecanismo: "o subfinanciamento das pastas
     públicas impede...")
P — Prova/repertório: dado, lei, filósofo, filme, fato
    ("Segundo o IBGE, apenas 12% dos municípios...")
I — Fechamento (análise crítica): conecta com a tese
    ("Evidencia-se, portanto, que o Estado falha
     em seu dever constitucional.")
C — (opcional) Conectivo de transição para o próximo</pre>
<h2>Conclusão: onde a proposta vive</h2>
<p>No ENEM: proposta de intervenção completa (Aula 6 ensina a fórmula). Em concursos/outras bancas: retomar a tese + síntese dos argumentos + fechamento crítico.</p>
<h2>O parágrafo em 3 erros mortais</h2>
<ol>
<li><strong>Parágrafo "cemitério":</strong> ideias jogadas sem hierarquia (1 parágrafo = 1 ideia central, sempre)</li>
<li><strong>Frases de 5 linhas:</strong> corte em 2-3; período longo demais = erro de pontuação e perda do leitor</li>
<li><strong>Começar com "É importante ressaltar que...":</strong> muleta sem conteúdo — o corretor vê mil por dia</li>
</ol>
<h2>Exercício da aula</h2>
<p>Escolha um tema (ex: "Desafios do combate à obesidade infantil no Brasil") e escreva APENAS a introdução no modelo contexto→problema→tese. Releia: sua tese tem 2 eixos claros? Ela responde "por que o problema persiste?"</p>
<div class="tip">💡 Estrutura é 40% da nota bruta. Decore o esqueleto (TOPIC + 4 parágrafos) até virar reflexo — aí sua mente livre para o conteúdo.</div>`
    },
    {
      id: 'rda-3', title: 'Aula 3 — Argumentação e repertório sociocultural', minutes: 22,
      videoSearch: 'repertorio sociocultural redacao como usar',
      content: `
<h2>O que é argumentar</h2>
<p>Argumento não é OPINIÃO — é opinião + RAZÃO pela qual ela deve ser levada a sério. Estrutura: <strong>tese → razão → prova → análise</strong>.</p>
<h2>Os 7 tipos de argumento (use variedade!)</h2>
<pre>1. AUTORIDADE: dados de IBGE/OMS/Unicef, leis,
   pensadores, especialistas
   "Segundo a OMS, o Brasil ocupa o 5º lugar..."
2. HISTÓRICO: passado que explica o presente
   "A herança escravocrata reflete-se na..."
3. COMPARATIVO: Brasil x outros países
   "Diferentemente da Noruega, onde..."
4. CAUSA E CONSEQUÊNCIA: encadeamento lógico
5. EXEMPLIFICAÇÃO: caso concreto que simboliza
6. DEFINITÓRIO: definir o conceito e discutir
7. CONCESSEE (contra-argumento): "Embora alguns
   aleguem X, Y é mais forte porque..."</pre>
<h2>Repertório sociocultural: o combinado secreto</h2>
<p>Repertório = conhecimento de OUTRA área que ilumina o tema. É o que diferencia nota 700 de nota 900+. Fontes que valem:</p>
<ul>
<li><strong>Filosofia:</strong> Foucault (vigilância/poder), Zygmunt Bauman (modernidade líquida), Kant (dever/imperativo), Hannah Arendt (banalidade do mal)</li>
<li><strong>Sociologia:</strong> Durkheim (fato social), Weber (burocracia), Marx (trabalho/classe), Bourdieu (capital cultural)</li>
<li><strong>História:</strong> Revolução Industrial, Ditaduras, escravidão, Lei Áurea, Vargas</li>
<li><strong>Direito:</strong> Constituição de 1988 (artigos!), ECA, LGPD, Statute da Pessoa Idosa</li>
<li><strong>Ciência/dados:</strong> IBGE, OMS, Unicef, Ipea, Datafolha, Atlas</li>
<li><strong>Cultura:</strong> filmes, séries, livros, documentários, canções ("Vossa Senhoria" de Gonzagão, "Epitafio" de Brecht)</li>
</ul>
<h2>COMO usar repertório (o erro de 90%)</h2>
<pre>❌ JOGAR: "Bauman disse que vivemos na modernidade
   líquida. Fim." (repertório solto, sem análise)

✅ COSTURAR: "Na 'modernidade líquida', conceito de
   Bauman, os vínculos se desfazem com rapidez —
   e é exatamente o que se observa na precarização
   do trabalho jovem no Brasil, onde..."
   (repertório + análise + conexão com o tema)</pre>
<div class="tip">💡 Fórmula: REPERTÓRIO + VERBO DE ANÁLISE (evidencia, denota, corrobora, expõe) + CONEXÃO COM O TEMA + FECHAMENTO DO PARÁGRAFO. Repertório sem análise é decoração.</div>
<h2>Banco de repertórios coringa (funcionam em quase tudo)</h2>
<ol>
<li><strong>Constituição de 1988</strong> — qualquer tema de direito/cidadania</li>
<li><strong>Modernidade líquida (Bauman)</strong> — vínculos, consumo, trabalho, redes</li>
<li><strong>Bananalidade do mal (Arendt)</strong> — omissão coletiva, crueldade normalizada</li>
<li><strong>Revolução Industrial</strong> — tecnologia, trabalho, ambiente</li>
<li><strong>Iluminismo</strong> — razão, progresso (e suas falhas)</li>
<li><strong>Ditadura Militar</strong> — democracia, censura, memória</li>
<li><strong>Ética do cuidado (care ethics)</strong> — saúde, idosos, infância</li>
</ol>
<h2>Exercício da aula</h2>
<p>Escolha 3 temas (saúde, educação, tecnologia). Para cada, monte: 1 argumento de autoridade + 1 histórico + 1 comparativo, cada um com repertório COSTURADO (frase completa). Esse hábito de banco de argumentos vale ouro na véspera da prova.</p>`
    },
    {
      id: 'rda-4', title: 'Aula 4 — Coesão: o mapa dos conectivos', minutes: 18,
      videoSearch: 'conectivos coesao referencial redacao enem',
      content: `
<h2>Coesão = as dobradiças do texto</h2>
<p>C4 avalia: cada parágrafo e período se conecta ao anterior? O leitor acompanha o fio? Repetir o mesmo conector ("Além disso" 3x) derruba pontos; variedade bem colocada = 200.</p>
<h2>Conectivos por função (decore por BLOCOS)</h2>
<pre>ADIÇÃO:      além disso, ademais, outrossim,
             somado a isso, não apenas... mas também
OPOSição:    contudo, todavia, entretanto,
             em contrapartida, por outro lado,
             embora, conquanto, ainda que
CONCESSÃO:   apesar de, ainda que, conquanto,
             posto que, embora
CONCLUSÃO:   portanto, logo, desse modo,
             dessa forma, diante do exposto,
             por conseguinte, em síntese
CAUSA:       visto que, uma vez que, dado que,
             porquanto, já que, em virtude de
CONSEQUÊNCIA: de modo que, resultando em,
             o que acarreta, o que gera, o que fomenta, levando a, propiciando
EXEMPLIFICAÇÃO: a exemplo de, como, isto é,
             tal qual, conforme
COMPARAÇÃO:  assim como, tal qual, da mesma
             forma, de modo análogo
FINALIDADE:  a fim de, para que, com o intuito
             de, com o fito de, com a finalidade de
TEMPO:       inicialmente, primeiramente,
             subsequently (posteriormente),
             entretanto (no meio), por fim</pre>
<h2>Coesão referencial: apontar sem repetir</h2>
<pre>O problema persiste. ELE afeta milhões.   (ele = o problema)
Essa realidade exige ação.                (essa realidade = o fato citado)
Tal cenário, portanto, deve mudar.        (tal cenário resume o parágrafo)
O Estado, esse agente histórico, omite-se. (aposto explicativo)</pre>
<p>Técnicas: pronomes (ele/ela/isso/este), sinônimos, hiperônimos ("o país" → "a nação" → "a esfera estatal"), elipse (esconder o sujeito quando óbvio).</p>
<h2>Regras práticas que valem ponto</h2>
<ol>
<li>1 conectivo por parágrafo no INÍCIO (abertura) — variado entre parágrafos</li>
<li>Conectivo de retomada no meio dos períodos ("nesse contexto", "diante disso")</li>
<li>NUNCA comece parágrafo com "Além disso" se o anterior já usou adição</li>
<li>Vírgula após conectivo deslocado: "Portanto, a proposta..." (a vírgula existe, o corretor nota)</li>
<li>"Desse modo" (modo) vs "Desse" (distância) — erro clássico de banca</li>
</ol>
<h2>Exercício da aula</h2>
<p>Pegue um texto seu antigo e: (1) circule TODOS os conectivos; (2) substitua os repetidos por sinônimos do mapa; (3) verifique se cada parágrafo ABRE com conectivo de relação com o anterior. Esse exercício isolado sobe 40-80 pontos em textos medianos.</p>
<div class="tip">💡 Monte seu próprio "mapa de conectivos" em uma folha: funções × conectivos. Cole na mesa de estudo. Na prova, variedade fluirá sem esforço.</div>`
    },
    {
      id: 'rda-5', title: 'Aula 5 — Gramática aplicada à redação', minutes: 20,
      videoSearch: 'virgula crase concordancia redacao erros',
      content: `
<h2>Gramática que Dói nota (C1 vale 200)</h2>
<p>Nenhum argumento sobrevive a um texto recheado de vírgula errada. Os 5 itens que mais derrubam nota:</p>
<h2>1. A vírgula sagrada (e seus 4 mandamentos)</h2>
<pre>NUNCA separe sujeito do verbo:
❌ "O governo, investiu em saúde."
❌ "Aqueles que estudam, conseguem."

SEMPRE isole orações intercaladas/aditivas:
✅ "O governo, entretanto, investiu tarde."
✅ "João, que estudou a noite toda, passou."

Vírgula ANTES de "que" explicativo (e não restritivo):
✅ "Brasília, que é a capital, recebe..." (explicativo)
❌ "Os alunos que estudam, passam." (restritivo = sem vírgula)</pre>
<h2>2. Concordância verbal: o sujeito distante</h2>
<pre>"Faz dois anos" (tempo decorrido = impessoal, singular!)
"Existe(m)?" — existe 1 coisa, existem várias
"Houve/Houveram": "Houveram problemas" ❌ → "HOUVE problemas" ✅ (haver de existir = impessoal, sempre singular)
"De menos de 100 reais" → "De ménos"... não: "Menos de 100" (menos é invariável)</pre>
<h2>3. Crase: os 3 casos que caem</h2>
<pre>✅ Fusão de preposição "a" + artigo "a":
   "Entreguei o relatório À coordenadora."
   "Vou À praia." (vas as a + as = às)
❌ Antes de verbo: "A partir de" (sem crase: "às partir" nunca)
❌ Entre palavras repetidas: "dia a dia", "frente a frente"
⚠ "Mas" (conjunção adversativa) ≠ "más" (advérbio/plural de mau):
   "Ela é má" vs "Ela estuda, mas não passa"</pre>
<h2>4. Regência: palavras que exigem preposição</h2>
<pre>Assistir A (ver/presenciar): "Assisto AO filme"
Assistir (ajudar): "Assisto o doente" (ambas existem!)
Visar A (objetivar): "Viso ao sucesso"
Visar (mirar/assinatura): "Visar o alvo"
Implicar (acarretar): NÃO exige "em" — "implica problemas" ✅
Preferir A B a B (nunca "mais do que")</pre>
<h2>5. Paralelismo e colocação pronominal</h2>
<pre>Paralelismo: "Gosto de nadar e de correr" (as 2 com "de")
Pronome: "me refiro" (próclise após palavra negativa/relativa:
  "não me refiro", "que me disse") — em início de frase,
  nunca próclise: "Me refiro a..." ❌ → "Refiro-me a..." ✅</pre>
<h2>Ortografia: os 10 que mais erram</h2>
<pre>mal/mas | céus/sessões/cenários | previlégio→privilégio
exceção (com ç) | parágrafo | cercear (cerca) vs sersar
minimizar | gratuito→gratuito | desfechar (armar) vs desfaçar
há (tempo passado/existir) vs a (distância/futuro):
  "Morei há 10 anos" / "Daqui a 10 anos"</pre>
<h2>Exercício da aula</h2>
<p>Reescreva seu último texto aplicando: (1) caça às vírgulas entre sujeito e verbo; (2) verificação de "houve/houveram"; (3) crase em 5 casos; (4) paralelismo nas enumerações. Um texto com 3 erros de C1 perde ~60 pontos — esse exercício vale mais que 10 redações novas.</p>`
    },
    {
      id: 'rda-6', title: 'Aula 6 — Proposta de intervenção nota 200', minutes: 18,
      videoSearch: 'proposta de intervencao enem 5 elementos',
      content: `
<h2>O que a banca exige (ENEM C5)</h2>
<p>Uma proposta COMPLETA tem <strong>5 elementos</strong>. Faltou um? Perde pontos. Todos presentes? 200 garantidos:</p>
<pre>1. AGENTE: quem vai agir (Estado, Ministério da
   Educação, ONGs, mídia, escolas, família, sociedade civil)
2. AÇÃO: o que será feito (verbo concreto)
3. MEIO/MODO: como será feito (por meio de, mediante)
4. FINALIDADE: para quê (a fim de, com o intuito de)
5. DETALHAMENTO: explicite UM dos 4 anteriores
   (mais um adjetivo/exemplo/dado que aprofunda)</pre>
<h2>A fórmula que nunca falha</h2>
<pre>"Portanto, o [AGENTE] deve [AÇÃO], por meio de
 [MEIO], a fim de [FINALIDADE], detalhadamente
 [DETALHAMENTO]."</pre>
<h2>Exemplo completo (tema: saúde mental nas escolas)</h2>
<pre>"Portanto, o MINISTÉRIO DA EDUCAÇÃO (agente) deve
 IMPLEMENTAR programas permanentes de acolhimento
 psicológico (ação), POR MEIO DE concursos públicos
 para psicólogos escolares e parcerias com universidades
 (meio), A FIM DE prevenir quadros de ansiedade e
 depressão entre estudantes (finalidade), BASTANDO
 que a cada unidade haja ao menos dois profissionais
 capacitados e que o acompanhamento comece já no
 ensino fundamental I (detalhamento)."</pre>
<h2>Agentes que funcionam (escolha o VIÁVEL)</h2>
<pre>Ministérios (Educação, Saúde, Fazenda, Cidadania)
Poder Judiciário / Legislativo (leis, fiscalização)
Prefeituras e governos estaduais (escala local)
Escolas e universidades (formação, conscientização)
Mídia (campanhas, cobertura responsável)
ONGs e sociedade civil (pressão, apoio)
Família (base social)

⚠ Evite: "a população deve..." (vago) e agentes
   que não têm poder de execução (ONG sozinha não
   muda política pública — combine: ONG + Ministério)</pre>
<h2>Meios que parecem reais (não utopia)</h2>
<pre>✅ "por meio de verbas do FNDE", "mediante campanhas
   nas redes sociais", "através de parcerias
   público-privadas", "com destinação de 10% do
   orçamento da pasta"
❌ "com educação no lar" (vago), "mudando a
   consciência das pessoas" (mágica, não política)</pre>
<h2>Finalidades que amarram ao tema</h2>
<p>A finalidade deve FECHAR o ciclo argumentativo: retome a causa do problema que você desenvolveu. Argumentou negligência estatal? Finalidade: "garantindo o pleno exercício da cidadania".</p>
<h2>Variações por banca</h2>
<pre>ENEM: 5 elementos obrigatórios (C5)
Concursos/Vestibulares: geralmente basta agente+ação+
  meio+finalidade; detalhamento = bônus
Sempre: 1 proposta completa > 2 propostas pela metade</pre>
<h2>Exercício da aula</h2>
<p>Escolha 3 temas do curso e escreva 1 proposta completa cada, marcando os 5 elementos entre colchetes. Troque com alguém (ou releia em voz alta): seu agente TEM poder de fazer a ação? O meio é executável? Sem mágica?</p>`
    },
    {
      id: 'rda-7', title: 'Aula 7 — O método completo: do tema ao texto em 50 min', minutes: 20,
      videoSearch: 'como escrever redacao enem em 50 minutos metodo',
      content: `
<h2>O relógio da prova (1h30 para 30 linhas)</h2>
<pre>0-10 min  LEITURA e planejamento (tema, repertórios, tese)
10-18 min Rascunho do esqueleto (4 parágrafos, tópicos)
18-25 min Escrever a versão "limpa" (pode ser direto na folha)
25-45 min REDAÇÃO FINAL (cópia caprichada da folha definitiva)
45-50 min Revisão (checklist de erros)
---       Margem: quem termina em 40 min ganha 10 min de revisão</pre>
<h2>Fase 1 — Decompor o tema (10 min)</h2>
<ol>
<li><strong>Palavras-chave:</strong> círculo os termos centrais (o tema é uma pergunta disfarçada)</li>
<li><strong>Limites:</strong> o tema NÃO fala de quê? (ex: "Descaminhos no Brasil contemporâneo" — não é sobre o Brasil colonial, nem só sobre economia)</li>
<li><strong>Causas:</strong> por que o problema existe? (liste 3: políticas, culturais, econômicas)</li>
<li><strong>Consequências:</strong> o que causa? (liste 3)</li>
<li><strong>Escolha 2 eixos</strong> para desenvolver (causa + consequência, ou 2 causas)</li>
</ol>
<h2>Fase 2 — Repertórios rápidos (5 min)</h2>
<p>Para cada eixo, lembre de 1 repertório do seu banco (Aula 3): lei, dado, filósofo, fato histórico, filme. Anote no rascunho: "D1: IBGE 60%" / "D2: Bauman".</p>
<h2>Fase 3 — Tese em 1 frase (2 min)</h2>
<pre>"O problema X persiste devido a [EIXO 1] e [EIXO 2],
 exigindo [SOLUÇÃO GERAL que a conclusão detalhará]."</pre>
<h2>Fase 4 — Esqueleto (8 min)</h2>
<pre>P1: contexto (repertório) + tema como problema + tese
P2: TÓPICO: eixo 1 | RAZÃO: mecanismo | PROVA: repertório 1 | ANÁLISE
P3: TÓPICO: eixo 2 | RAZÃO: mecanismo | PROVA: repertório 2 | ANÁLISE
P4: conectivo conclusivo + proposta 5 elementos</pre>
<h2>Fase 5 — Escrita e revisão (25 min)</h2>
<h3>Checklist de revisão (passe o dedo em cada item):</h3>
<ol>
<li>☐ Tese responde ao tema? (sem tangenciamento)</li>
<li>☐ Cada parágrafo tem 1 ideia central?</li>
<li>☐ Conectivos variados? (sem repetir "além disso")</li>
<li>☐ Vírgulas: nenhuma separando sujeito/verbo?</li>
<li>☐ "Houve" (não "houveram")? Crase correta?</li>
<li>☐ Proposta tem os 5 elementos?</li>
<li>☐ Letra legível? Marginou? Riscou (use 1 traço, não rabisco)?</li>
<li>☐ 25-30 linhas preenchidas?</li>
</ol>
<h2>Gestão de pânico</h2>
<p>Travou no meio? Pule para o parágrafo seguinte (deixe um "gancho" no final do parágrafo parado: "Diante desse cenário, ..."). Textos com 1 parágrafo fora de ordem ainda pontuam; texto em branco não.</p>
<div class="tip">💡 O método só funciona com TREINO: faça 1 redação completa por semana cronometrada (50 min). Em 8 semanas, o esqueleto sai automático e a nota sobe sozinha.</div>`
    },
    {
      id: 'rda-8', title: 'Aula 8 — Prática guiada: temas, modelos e erros que anulam', minutes: 25,
      videoSearch: 'redacao nota 1000 exemplo completo enem',
      content: `
<h2>Temas para treinar (ordem de dificuldade)</h2>
<ol>
<li>Invisibilidade do trabalho de cuidado na Brasil</li>
<li>Desafios para o combate à obesidade infantil</li>
<li>Democratização do acesso ao cinema como direito cultural</li>
<li>Manipulação do comportamento do usuário pelas big techs</li>
<li>Persistência da violência contra a mulher</li>
<li>Formação continuada de professores e educação digital</li>
<li>Desinformação nas eleições: desafios para a democracia</li>
<li>Crise hídrica no Brasil: acesso à água como desafio</li>
</ol>
<h2>Estrutura-modela completa (esqueleto para qualquer tema)</h2>
<pre>INTRO: [Alusão histórica/fato] + [o problema hoje] +
       [tese: causa 1 E causa 2]

D1: [Conectivo] + [tópico: causa 1] + [mecanismo:
    como causa 1 gera o problema] + [prova: dado/lei/
    pensador COSTURADO] + [análise crítica conectada
    à tese]

D2: [Conectivo diferente] + [tópico: causa 2] +
    [concessão opcional: "Embora X, Y..."] + [prova 2]
    + [análise]

CONCLUSÃO: [Portanto/Diante do exposto] + [Agente] +
    [Ação] + [Meio] + [Finalidade] + [Detalhamento]</pre>
<h2>Erros que ANULAM ou derretem a nota</h2>
<pre>❌ FUGA AO TEMA: tangenciou sem responder a pergunta
   central → C2 = 0 (e a redação pode ser anulada)
❌ GÊNERO NARRATIVO: "Lembro-me quando criança..." →
   não é dissertação → C2/C3 zeradas
❌ 1ª PESSOA em excesso: "eu acho", "eu vejo" →
   impessoalidade é do gênero (use: "é evidente que",
   "nota-se", "configura-se")
❌ DESRESPEITO AOS DH: proposta que fere direitos
   (ex: "punir com prisão" sem base) → anulação
❌ COPIA LITERAL do texto motivador → plágio
❌ Texto abaixo de 7 linhas → nota máxima limitada
❌ Letra ilegível / rasuras → o corretor lê 1000/dia,
   facilite a vida dele</pre>
<h2>Auto-correção profissional (use em toda redação)</h2>
<ol>
<li><strong>C1:</strong> releia caçando vírgula entre sujeito/verbo, "houve", crase, ortografia</li>
<li><strong>C2:</strong> sua tese RESPONDE ao tema? Repita a palavra-chave do tema na introdução e conclusão (sem copiar a frase inteira)</li>
<li><strong>C3:</strong> cada desenvolvimento PROVA uma parte da tese? Hierarquia: argumento mais forte no D1</li>
<li><strong>C4:</strong> conectivos todos diferentes? Referências (ele/isso/tal) apontam certo?</li>
<li><strong>C5:</strong> os 5 elementos da proposta estão marcados?</li>
</ol>
<h2>Plano de 8 semanas (a rotina que leva à nota)</h2>
<pre>Semana 1-2: 1 redação/semana (cronometrada 50 min)
            + correção com checklist das 5 competências
Semana 3-4: 1 redação + 1 introdução isolada (treino de tese)
Semana 5-6: 1 redação + 1 proposta de intervenção isolada
Semana 7-8: 2 redações completas + revisão cronometrada

Resultado: em 8 semanas você terá 10 redações corrigidas
pelo método — mais que a maioria dos cursinhos.</pre>
<h2>Para onde ir depois</h2>
<ul>
<li>Corrija redações de outros (ensinar = dominar): troque com colegas, corrija com o checklist</li>
<li>Leia os textos nota 1000 (o ENEM publica) — absorva o estilo, não decore</li>
<li>Atualize repertórios TODO mês (temas quentes: IA, clima, pós-pandemia)</li>
</ul>
<div class="tip">🏁 Você agora tem o sistema completo: estrutura + argumentação + coesão + gramática + proposta + método + prática. O que separa você da nota 900+ é apenas: escrever. Hoje. Com o tema da Aula 8. Vai.</div>`
    }
  ]
}
];