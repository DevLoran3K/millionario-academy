/* ============ CURSOS DE VIDA & CARREIRA ============
   Método Harvard de aprendizado, Hábitos & Vícios, UX/UI,
   Marketing Digital, Negócios.
================================================ */

const COURSES_LIFE = [
{
  id: 'harvard',
  name: 'Como Aprender — Método Harvard',
  icon: '🎓',
  tag: 'Aprendizado',
  duration: '240 dias',
  category: 'Vida',
  desc: 'Técnicas dos melhores aprendizes do mundo: memorização, estudo profundo e foco absoluto.',
  lessons: [
    {
      id: 'hv-1', title: 'Aprender a aprender: os fundamentos', minutes: 14,
      content: `
<h2>O mito do "génio"</h2>
<p>Harvard, MIT e Stanford não formam gente com cérebros diferentes — formam gente que ESTUDA diferente. A diferença entre quem aprende rápido e quem sofre é MÉTODO, não talento.</p>
<h2>Dois modos de atenção (neurociência básica)</h2>
<pre>MODO FOCADO:  circuito direto, como when praticas
              piano/leitura. Rápido, automático.

MODO DIFUSO:  relaxado, como quando caminhas
              e ideias surgem. Conecta áreas largas.

O cérebro alterna entre os DOIS. Os melhores
aprendizes usam os dois de propósito:
estudo focado → pausa difusa → volta focado.</pre>
<h2>Chunking: a unidade do conhecimento</h2>
<pre>Chunk = pacote de informação com significado.
Ex: "T-C-A" não é 3 letras — é um padrão
que você reconhece inteiro.

Como criar chunks:
1. Focar intensely num pedaço
2. Entender o que leva a quê
3. Praticar dentro e fora do contexto

Expertise = chunk library gigante + acesso rápido.</pre>
<h2>Ilusões de aprendizado (o perigo)</h2>
<pre>Ler de novo ≠ aprender (fluência ilusória)
Grifo bonito ≠ entender
Assistir aula ≠ saber fazer

Aprender DE VERDADE exige:
recall ativo (fechar o livro e lembrar),
espaçamento, e intercalação.</pre>
<h2>As 4 técnicas que mudam tudo (próximas lições)</h2>
<ol>
<li><strong>Active recall:</strong> testar-se em vez de reler</li>
<li><strong>Spaced repetition:</strong> rever no momento de esquecer</li>
<li><strong>Interleaving:</strong> misturar assuntos/tipos</li>
<li><strong>Feynman:</strong> explicar como se ensinassem uma criança</li>
</ol>
<div class="tip">💡 O estudo que PARECE mais difícil é geralmente o que FUNCIONA melhor. Dificuldade desejável (desirable difficulty) é o princípio por trás de tudo — inclusive dos treinos físicos.</div>`
    },
    {
      id: 'hv-2', title: 'Active recall, repetição espaçada e Feynman', minutes: 14,
      content: `
<h2>Active recall: o rei dos métodos</h2>
<p>Fechar o livro e TENTAR lembrar. O esforço de recuperação fortalece a memória muito mais que reler.</p>
<pre>Comum (fraco):      reler o capítulo 3x
Eficaz (forte):     ler 1x → fechar → escrever tudo
                    que lembra → abrir → corrigir

Estudo clássico: quem faz recall ativo lembra
~50% mais depois de 1 semana que quem relê.</pre>
<h2>Spaced repetition: contra a curva do esquecimento</h2>
<pre>Ebbinghaus (1885): esquecemos ~50-80% em 1 semana
sem revisão.

Cronograma que funciona:
1º revisão: 1 dia depois
2º: 3 dias depois
3º: 1 semana depois
4º: 2 semanas → 1 mês → 3 meses

Ferramenta: Anki (grátis, algoritmo SRS embutido).
Crie cards ao estudar, revise 10-20 min/dia.</pre>
<h2>Interleaving: misturar para consolidar</h2>
<pre>Praticar AAAA BBBB CCCC (bloqueio) parece melhor
mas o teste final mostra: AAABBBCCC (misturado)
gera PERFORMANCE muito maior.

Por quê? O cérebro aprende a ESCOLHER a técnica,
não só executá-la. Contextos mistos = flexibilidade.

Ex: em matemática, problemas de capítulos diferentes
misturados > blocos por capítulo.</pre>
<h2>Técnica Feynman: ensinar para aprender</h2>
<ol>
<li>Escolha o conceito e escreva o nome num papel</li>
<li>Explique como se fosse para uma criança de 12 anos</li>
<li>Trave? → VOLTE ao material, estude só aquela parte</li>
<li>Simplifique analogias até fluir sem jargão</li>
</ol>
<p>Jargão esconde entendimento. Se você não consegue explicar simples, você não entende.</p>
<h2>Pomodoro e foco profundo</h2>
<pre>25 min foco TOTAL (celular longe, abas fechadas)
5 min pausa real (levantar, olhar longe — não rede social!)
4 pomodoros → pausa longa de 20-30 min

Sem pausa = fadiga cognitiva = rende menos por hora.
O segredo não é estudar mais horas,
é estudar com MAIS QUALIDADE por hora.</pre>
<h2>Notas Cornell (o formato que funciona)</h2>
<pre>| Notas (durante a aula/leitura)     |
|------------------------------------|
| Palavras-chave | Perguntas         |
|------------------------------------|
| Resumo (3-4 frases, com suas       |
| palavras, no fim)                  |
</pre>
<div class="tip">💡 Combine no mesmo dia: aula → notas Cornell (tarde) → cards Anki (noite) → recall ativo (dia seguinte). Esse ciclo é o "stack" dos melhores estudantes do mundo.</div>`
    },
    {
      id: 'hv-3', title: 'Memória de trabalho e estado mental', minutes: 12,
      content: `
<h2>Memória de trabalho: o gargalo</h2>
<pre>Sua memória de trabalho guarda ~4-7 itens.
É AQUI que a mágica (e o aprendizado) acontece.

Implicação prática: material demais de uma vez
= sobrecarga = nada entra. Pedaços pequenos,
com tempo para consolidar.</pre>
<h2>Sono: o consolidador oficial</h2>
<pre>Durante o sono profundo, o cérebro TRANSFERE
o do dia para memória de longo prazo.

Estudar → dormir 7-9h → lembrar.
Virar a noite "para estudar mais" =
jogar fora o que estudou.

Regra: após sessão de estudo intensa,
dormir bem VALE mais que a 2ª sessão.</pre>
<h2>Exercício físico e cognição</h2>
<pre>Aeróbico 20 min → BDNF (fator de crescimento
neuronal) → melhor memória e aprendizado.

Estudos: alunos que caminham/correm 15 min
antes de estudar retêm mais conteúdo.
O corpo e a mente são um sistema só.</pre>
<h2>Atenção dividida: o maior mito moderno</h2>
<pre>O cérebro NÃO multi-tarefa — ele alterna rápido.
Cada troca custa 20% de produtividade
(ATS/UC Berkeley).

"Estudo com série ligada" = estudei menos.
"Respondo WhatsApp codando" = dois mal feitos.

Deep work (Cal Newport): blocos sem
qualquer distrator valem por horas fragmentadas.</pre>
<h2>Higiene digital</h2>
<ul>
<li>Celular em OUTRO cômodo durante estudo (não só virado pra baixo)</li>
<li>Notificações OFF — cada notificação é uma hijack do foco</li>
<li>Abas: fecha tudo que não é a tarefa atual</li>
<li>Rede social = slot machine; o "reforço intermitente" vicia o cérebro no próximo check</li>
</ul>
<h2>Estado mental: o ponto de partida</h2>
<pre>Estrés agudo LEVE: melhora performance (Yerkes-Dodson)
Estrés crônico: mata hipocampo = mata memória

Anti-estresse básico: respiração 4-7-8,
caminhada, sol da manhã, contato com natureza.

Não é "mimos": é neurobiologia aplicada.</pre>
<div class="tip">💡 O estudante de alta performance não é o que estuda 12h. É o que estuda 4h em estado ótimo: sono, exercício, foco e método. Otimize o sistema, não as horas.</div>`
    }
  ]
},
{
  id: 'habitos',
  name: 'Hábitos, Disciplina e Superação de Vícios',
  icon: '🔥',
  tag: 'Mente',
  duration: '240 dias',
  category: 'Vida',
  desc: 'Como largar vícios, hackear a dopamina, construir disciplina e virar a chave de vez.',
  lessons: [
    {
      id: 'hb-1', title: 'Como funciona um vício (e por que você não é fraco)', minutes: 14,
      content: `
<h2>Vício não é falha de caráter — é neurociência</h2>
<p>Toda recompensa (comer, sexo, jogo, droga, scroll infinito) dispara <strong>dopamina</strong>. O problema: o cérebro se ADAPTA ao excesso.</p>
<h2>O ciclo do vício</h2>
<pre>GATILHO (estresse, tédio, lugar, gente)
  → AÇÃO (comportamento do vício)
  → RECOMPENSA (pico de dopamina)
  → APRENDIZAGEM (cérebro grava: "faça isso de novo
     quando sentir o gatilho")
  → GATILHO... (loop fechado)</pre>
<h2>Downregulation: o preço do excesso</h2>
<pre>Muito pico de dopamina → cérebro REDUZ receptores.
Consequência:
- coisas normais ficam sem graça (prazer anédônico)
- você precisa de MAIS para sentir o mesmo (tolerância)
- abstinência = ansiedade, irritação, vazio

Isso NÃO é "quem você é". É fisiologia —
e fisiologia se REVERTE com tempo e estratégia.</pre>
<h2>Reversão: o caminho de volta</h2>
<ol>
<li><strong>Detectar gatilhos:</strong> por 1 semana, anote QUANDO e POR QUE sentiu vontade (diário de gatilhos)</li>
<li><strong>Substituir, não só suprimir:</strong> mesmo gatilho, resposta diferente (vontade de fumar → 10 respirações ou caminhada)</li>
<li><strong>Aumentar fricção:</strong> dificuldade entre impulso e ação quebra o loop (app blocker, não ter em casa, tirar da rotina)</li>
<li><strong>Ambiente &gt; força de vontade:</strong> redesign do ambiente vence discurso interno sempre</li>
</ol>
<h2>Dopamina detox (o que é real)</h2>
<pre>O detox "hard" de 30 dias sem estimulação não é
ciência séria, mas o CONCEITO central é:

Reduzir as FONTES DE PICO FÁCIL (scroll, pornô,
jogos, junk, compras) permite que o cérebro
RESENSIBILIZE receptores → prazer volta nas
coisas normais (estudo, treino, conversa).

Na prática: 2 semanas de redução agressiva
das fontes artificiais + rotina com esforço
= reset perceptível.</pre>
<h2>Recaída: parte do processo</h2>
<pre>Dados: recuperação de qualquer vício envolve
múltiplas tentativas. Recaída ≠ fracasso total.

Regra anti-recaída:
- uma recaída não anota 30 dias de progresso
- analise O GATILHO da recaída (o que veio antes?)
- ajuste a estratégia, volte IMEDIATAMENTE
- "nunca mais" vs "só hoje": cada dia é uma escolha</pre>
<div class="tip">💡 Se o vício é químico grave (álcool, drogas), busca ajuda profissional — CAPS, AA, psiquiatra. Força de vontade sozinha não cura doença crônica, e pedir ajuda é o ato mais forte que existe.</div>`
    },
    {
      id: 'hb-2', title: 'Disciplina: o sistema que funciona', minutes: 14,
      content: `
<h2>Disciplina não é nasce-se-tem</h2>
<pre>Força de vontade é como um músculo:
fila, satura, recupera. Quem "tem disciplina"
não resiste mais — ele PRECISA menos resistir.

O segredo dos disciplinados: eles estruturaram a
vida para precisar de menos decisões.</pre>
<h2>Identidade antes de resultado</h2>
<pre>Fraco:   "quero parar de fumar"
Forte:   "eu não sou fumante"

Objetivo (o quê) vs Processo (como) vs
IDENTIDADE (quem). A última é a mais poderosa:
cada ação é um VOTO para o tipo de pessoa
que você quer ser.

"Estou treinando" ≠ "quero treinar".
A frase que você diz sobre si mesmo muda
o comportamento — mude a frase, mude você.</pre>
<h2>Hábitos atômicos: as 4 leis (James Clear)</h2>
<pre>Fazer um hábito:
1. óbvio     → deixe visível (garrafa em cima da mesa)
2. atraente  → junte com o que você gosta (podcast só no treino)
3. fácil     → comece ridículo de tão fácil (2 min)
4. satisfatório → recompensa imediata (check no calendário)

Desfazer um hábito: inverte as leis
1. invisível → esconda/afaste
2. pouco atraente → reframe dos custos
3. difícil   → aumente fricção
4. insatisfatório → contrato de hábito (consequência pública)</pre>
<h2>Regra dos 2 minutos</h2>
<pre>"Ler 30 min" → abre porta para não começar.
"LER 1 PÁGINA" → começa.

Um hábito novo deve levar menos de 2 min
na versão inicial. Padronize a ENTRADA,
a saída escala sozinha (lei do compostion:
você otimiza o que já faz)</pre>
<h2>Stacking: empilhar hábitos</h2>
<pre>DEPOIS DE [hábito atual], EU [hábito novo].

"Depois de escovar os dentes, vou meditar 2 min"
"Depois do café, vou escrever 100 palavras"
"Depois de chegar do trabalho, treino direto"

O hábito antigo puxa o novo. Sem força de vontade
envolvida na memória.</pre>
<h2>Ambiente: a alavanca secreta</h2>
<ul>
<li>Mesa limpa = mente limpa (caos visual drena)</li>
<li>Fruta na bancada, refrigerante no fundo do armário</li>
<li>Celular fora do quarto = sono e foco de volta</li>
<li>Grupo importa: você é a média dos 5 com quem mais convive — escolha gente que normaliza o que você quer ser</li>
</ul>
<h2>Consistência > intensidade</h2>
<pre>Treino de 20min TODO DIA >>>>> treino de 3h
1x por semana (que te faz sentir destroyed e
desiste na semana 2).

A pergunta não é "quão intenso?" mas
"quão sustentável?" — e comece pequeno
demais para falhar.</pre>
<div class="tip">💡 "Eles são melhores que você? Treine até ser." Não é frases de ginásio — é a lei da composição aplicada: 1% melhor todo dia = 37x melhor em um ano. 1% pior = você desce a ladeira junto.</div>`
    },
    {
      id: 'hb-3', title: 'Mentalidade de crescimento e resiliência', minutes: 12,
      content: `
<h2>Fixed vs Growth mindset (Carol Dweck, Stanford)</h2>
<pre>FIXED:  "talento é que tem" → evita desafios
        (provar que não é capaz é mais fácil
         que tentar e descobrir)

GROWTH: "habilidade se constrói" → busca desafios
        erro = dado, não sentença

Estudo: alunos com growth mindset melhoram
notas ao longo do ano; fixed estagnam.
O mindset É profecia autorrealizável.</pre>
<h2>A linguagem que reprograma</h2>
<pre>"não consigo"        → "não consigo AINDA"
"sou ruim nisso"     → "estou aprendendo isso"
"errrei"             → "aprendi o que não funciona"
"é difícil"          → "está me construindo"
"eles são melhores"  → "eles foram antes; eu treino agora"

Power of YET: o "ainda" transforma identidade
de fixa para aberta.</pre>
<h2>Resiliência: voltar melhor</h2>
<pre>Antifragilidade (Taleb): algumas coisas
MELHORAM com caos (músculo, imunidade,
carreira com fracassos analisados).

Protocolo pós-fracasso:
1. Fato: o que exatamente aconteceu? (sem drama)
2. causa: por quê? (5 porquês)
3. Lição: o que faço diferente?
4. Plano: próxima tentativa com ajuste
5. Soltar: o próximo ciclo começa agora</pre>
<h2>Comparação: o ladrão de alegria</h2>
<pre>"Comparar é jogar o jogo de outra pessoa" — Roosevelt

Você compara os SEUS bastidores com o PALCO
dos outros. Instagram = highlights real.

Compare-se apenas com você de 1 mês atrás:
progresso visível = motor sustentável.
progresso invisível = raiz (é assim que
todo mundo constrói qualquer coisa)</pre>
<h2>Propósito > motivação</h2>
<pre>Motivação é clima: vem e vai.
Propósito é clima + estação: sustenta.

"Para que?" forte aguenta "como?" difícil.
Escreva sua resposta em 1 frase.
Releia todo dia antes de decidir o óbvio
(desistir, procrastinar, aceitar menos).</pre>
<h2>Rituais diários que sustentam tudo</h2>
<ul>
<li>Manhã: sol nos olhos + água + movimento 5 min (ancora o dia)</li>
<li>Trabalho: bloco deep work ANTES de qualquer rede social</li>
<li>Noite: revisar o dia em 3 linhas (o que funcionou? o que ajusto?)</li>
<li>Semanal: 1 dia de "reset" (limpeza, planejamento, treino forte)</li>
</ul>
<div class="tip">💡 Mentalidade não é pensamento positivo — é estratégia de longo prazo. Cada "ainda", cada ajuste pós-erro, cada escolha de ambiente: tijolo por tijolo, você reconstrói quem você pode ser.</div>`
    }
  ]
},
{
  id: 'uxui',
  name: 'UX/UI Design',
  icon: '🎨',
  tag: 'Design',
  duration: '240 dias',
  category: 'Design',
  desc: 'Experiência e interface: como criar produtos que as pessoas AMAM usar.',
  lessons: [
    {
      id: 'ux-1', title: 'UX fundamentals: pensar como o usuário', minutes: 13,
      content: `
<h2>UX vs UI (a diferença)</h2>
<pre>UX (User Experience): COMO FUNCIONA — fluxos,
  informação, jornada, satisfação.
UI (User Interface):  COMO APARECE — cores,
  tipografia, botões, espaçamento.

UI sem UX = botão lindo no lugar errado.
UX sem UI = funcional, mas ninguém confia.</pre>
<h2>As 10 usabilidades de Nielsen (checklist de ouro)</h2>
<ol>
<li>Visibilidade do status (o que está acontecendo?)</li>
<li>Linguagem real (falar a língua do usuário)</li>
<li>Liberdade e controle (undo, sair fácil)</li>
<li>Consistência (mesma coisa = mesmo comportamento)</li>
<li>Prevenir erros (melhor que mensagem de erro)</li>
<li>Reconhecer ao invés de lembrar (opções visíveis)</li>
<li>Flexibilidade (iniciante e expert)</li>
<li>Minimalismo (cada elemento extra compete)</li>
<li>Ajuda quando necessário (contextual)</li>
<li>Ajuda documentar sem interromper</li>
</ol>
<h2>Heurísticas na prática</h2>
<pre>Lei de Fitts: alvo maior e mais perto = mais rápido
Lei de Hick: mais opções = decisão mais lenta
Lei de Jakob: usuários passam a vida em OUTROS sites;
  esperam que o seu funcione como os que já conhecem
Lei de Miller: 7±2 itens na memória de trabalho →
  agrupe, pagina, organize</pre>
<h2>Processo de design (double diamond)</h2>
<pre>Descobrir (muito problema?) → Definir (o problema certo)
→ Desenvolver (muitas soluções) → Definir (a melhor)
→ Entregar (testar com gente real)</pre>
<h2>Pesquisa que não é cara</h2>
<ul>
<li>5 usuários já revelam 85% dos problemas de usabilidade (Nielsen)</li>
<li>Teste de corredor: pergunte "o que você faria agora?" e cale a boca</li>
<li>Analytics: onde as pessoas DESISTEM (funil)</li>
<li>Review mining: leia avaliações de concorrentes (dor mapeada de graça)</li>
</ul>
<div class="tip">💡 A regra do polegar: se VOCÊ (designer) trava no próprio produto, o usuário desiste em 5 segundos. Simplicidade não é estética — é respeito.</div>`
    },
    {
      id: 'ux-2', title: 'UI profissional: hierarquia, cor e tipografia', minutes: 13,
      content: `
<h2>Hierarquia visual: o guia do olho</h2>
<pre>O olho percorre: F-pattern (texto) e Z-pattern (páginas)

Hierarquia por:
1. Tamanho (maior = primeiro lido)
2. Peso (bold > regular)
3. Cor (contraste alto = destaque)
4. Espaço em torno (respiro = importância)

1 tela = 1 objetivo principal. Se tudo grita,
nada é ouvido.</pre>
<h2>Cores: sistema, não decoração</h2>
<pre>60-30-10: 60% dominante, 30% secundária,
10% acento (CTA!)

Acessibilidade:
- contraste mínimo 4.5:1 (texto normal)
- nunca use COR como único indicador
  (daltônicos: vermelho/verde não basta)
- palette: primária + neutros + semânticas
  (success, warning, error)</pre>
<h2>Tipografia: a voz visual</h2>
<pre>2 fontes no máximo (uma display, uma texto)
Corpo: 16px mínimo (mobile: 16px!)
Entrelinha: 1.5x para leitura confortável
Medida: 45-75 caracteres por linha
Escala: 1.25x ou 1.333x (h1 > h2 > h3...)</pre>
<h2>Espaçamento: o sistema 8pt</h2>
<pre>Todos os espaçamentos múltiplos de 8:
8, 16, 24, 32, 40, 48...

Consistência = profissionalismo inconsciente.
Usuário não vê o grid, mas SENTE a ordem.</pre>
<h2>Estados de componente (o que separa júnior de pleno)</h2>
<pre>Todo botão/link/input precisa ter:
- default
- hover
- active (pressionado)
- focus (navegação por teclado!)
- disabled
- loading
- error/empty/success (contextos)

Design estático sem estados = protótipo de
feira. Estados são o produto real.</pre>
<h2>Ferramentas do ofício</h2>
<pre>Figma: padrão da indústria (colab, protótipo, dev mode)
Pen & papel: ideação mais rápida sempre
Componentes: design system (tokens, variantes)
Handoff: specs de espaçamento/cor para dev</pre>
<div class="tip">💡 Copie os bons até entender: recrie interfaces que você ama (pixel perfect). É o equivalente a copiar solos de piano — muscle memory antes da autoria.</div>`
    }
  ]
},
{
  id: 'marketing',
  name: 'Marketing Digital',
  icon: '📣',
  tag: 'Marketing',
  duration: '240 dias',
  category: 'Negócios',
  desc: 'Tráfego, funil, copywriting e conversão — como fazer produto e marca venderem.',
  lessons: [
    {
      id: 'mk-1', title: 'Funil de vendas: o mapa completo', minutes: 13,
      content: `
<h2>O funil clássico (e suas versões)</h2>
<pre>TOPO (descoberta):  pessoa não te conhece
  → conteúdo, ads, SEO, viral

MEIO (consideração): pessoa te conhece,
  avalia → email, comparativos, cases

FUNDO (decisão): pronta para comprar
  → oferta, prova social, garantia

PÓS (retenção): recompra e indicação
  → o funil reinicia (LTV)</pre>
<h2>AISC: a estrutura de toda copy</h2>
<pre>A — Atenção: ganche que para o scroll
    ("Você está pagando caro sem saber")
I — Interesse: fato/dado que prende
    ("87% desistem no checkout por...")
S — Desejo: transformação concreta
    ("imagine fechar 5 vendas por semana...")
C — Ação: um único próximo passo
    ("clique e garanta sua vaga")</pre>
<h2>Copywriting: princípios que convertem</h2>
<ul>
<li>Clareza > criatividade: ninguém compra o que não entende</li>
<li>Um produto, UMA promessa, UM público</li>
<li>Benefício &gt; característica ("durma quente" vs "espuma memory foam")</li>
<li>Especificidade vende: "3x mais rápido" > "muito rápido"</li>
<li>Prova social: números, depoimentos, logos</li>
<li>Urgência real (deadline de verdade) > urgência fake</li>
</ul>
<h2>Métricas que pagam o boleto</h2>
<pre>CTR:     cliques / impressões (anúncio funciona?)
CPC:     custo por clique (caro demais?)
CPA:     custo por aquisição (vs LTV!)
Conv.:   % que fecha (landing/checkout funciona?)
ROAS:    retorno sobre gasto em ads (&gt;3 = saudável)
LTV:CAC: valor do cliente / custo (3:1 mínimo)

Otimize a métrica CERTA do estágio CERTO.</pre>
<h2>Tráfego: orgânico vs pago</h2>
<pre>ORGÂNICO (SEO, conteúdo, social):
  lento para começar, composto no tempo,
  custo marginal ~0. Ativo de longo prazo.

PAGO (ads):
  velocidade imediata, escala comprável,
  para de pagar = para de vender.

Estratégica: pago para validar rápido,
orgânico para escalar barato. Os dois juntos.</pre>
<h2>Email: o canal que é SEU</h2>
<pre>Algoritmo de rede social pode te derrubar.
Sua lista de email é sua (você exporta).

Sequência de boas-vindas (automatizada):
Dia 0: entrega o que prometeu + quem você é
Dia 2: história/protagonista (conexão)
Dia 4: prova social + objeção quebrada
Dia 7: oferta suave com deadline real

Newsletter semanal de valor > 30 promos.</pre>
<div class="tip">💡 Marketing não é manipular — é conectar oferta certa, pessoa certa, no momento certo, com a mensagem certa. Manipulação quebra confiança uma vez; conexão constrói para sempre.</div>`
    },
    {
      id: 'mk-2', title: 'Marca pessoal e presença digital', minutes: 11,
      content: `
<h2>Por que marca pessoal em 2026?</h2>
<pre>Empresas contratam PESSOAS, não currículos.
Clientes confiam em ROSTOS, não em logos.

Sua marca = o que dizem de você quando
você não está na sala. Construa de propósito
ou será construída por acaso (GOLPES).</pre>
<h2>Posicionamento: a pergunta central</h2>
<pre>"Sou dev" (todo mundo é)
vs
"Dev que automatiza processos de pequenas
empresas com n8n e IA, entregando resultado
em 30 dias" (você é A opção)

Nicho não te pequena — te ENQUADRA.
Especialista cobra 3-5x generalista.</pre>
<h2>Onde construir presença</h2>
<pre>LinkedIn: B2B, recrutadores, clientes corporativos
  → 2-3 posts/semana, comentários valem mais
YouTube: profundidade, autoridade, SEO eterno
  → 1 vídeo/semana sobre o seu nicho
Instagram/TikTok: alcance, bastidores, comunidade
  → consistência &gt; perfeição
GitHub/portfólio: PROVA para devs
  → projetos públicos com README decente</pre>
<h2>Conteúdo que funciona</h2>
<ul>
<li>ENSINE o que faz (tutorial, bastidor, erro)</li>
<li> Mostre o caminho, não só o troféu</li>
<li>Recicle: 1 ideia → thread, vídeo, carrossel, newsletter</li>
<li>Consistência semanal &gt; explosão e sumiço</li>
</ul>
<h2>Networking assimétrico</h2>
<pre>Dê valor ANTES de pedir:
- compartilhe um recurso que ajudou alguém
- indique um contato sem nada em troca
- comente com substância (não "top!")

Regra: 1 mensagem de valor/semana para
10 pessoas da sua rede-alvo. Em 6 meses,
a porta abre SOZINHA.</pre>
<h2>Monetização da audiência</h2>
<pre>1. Serviço/freelance (seu tempo → dinheiro)
2. Produto digital (curso, template, ebook)
3. Afiliados (comissão por indicação honesta)
4.Patrocínio (marca paga pela atenção)
5. Comunidade paga (recorrência real)

Ordem: serviço ensina o mercado → produto
digital escala → audiência paga as pontas.</pre>
<div class="tip">💡 Comece HOJE com o que você já sabe: documente o que aprendeu esta semana num post. Documentar > criar do zero. Sua jornada É o conteúdo — e cada post é um tijolo da marca que te leva aonde você quer.</div>`
    }
  ]
},
{
  id: 'negocios',
  name: 'Negócios e Empreendedorismo',
  icon: '💼',
  tag: 'Negócios',
  duration: '240 dias',
  category: 'Negócios',
  desc: 'Validar ideias, vender, precificar e escalar — o fundamentals de quem constrói coisa própria.',
  lessons: [
    {
      id: 'ng-1', title: 'Validação: não queime meses à toa', minutes: 13,
      content: `
<h2>O erro nº 1 de todo empreendedor</h2>
<p>Construir por meses algo que ninguém quer. A solução: validar ANTES de construir.</p>
<h2>O problema certo</h2>
<pre>"Tenho uma ideia" não é problema — é hipótese.
Perguntas que revelam:
1. QUE dor essa coisa resolve?
2. Para QUEM exatamente?
3. Como resolvem hoje (concorrente/planilha/gambiarra)?
4. Quanto essa dor custa hoje?

Se a resposta não convence VOCÊ, não convence ninguém.</pre>
<h2>Validação barata (nesta ordem)</h2>
<ol>
<li><strong>Falar com 10 pessoas do público</strong> (não amigos!): "como você resolve X hoje?" — escute, não venda</li>
<li><strong>Landing page + ads R$ 100:</strong> mede cliques e signups reais</li>
<li><strong>Smoke test:</strong> "produto" fake (uma página) descrevendo o que existiria → mede intenção</li>
<li><strong>Pré-venda:</strong> pessoa PAGA (ou deixa email com cartão) antes de existir → validação máxima</li>
<li><strong>MVP de verdade:</strong> só depois dos sinais acima</li>
</ol>
<h2>MVP: versão mínima que ensina</h2>
<pre>Minimal = o MENOR conjunto que testar a
hipótese principal (não o produto completo).

Ex: delivery de comida saudável
  MVP: WhatsApp + cardápio de 5 pratos +
  1 bairro. Sem app, sem estoque, sem logo.

Se ninguém pede o MVP, o app não salvaria.</pre>
<h2>Métricas de tração</h2>
<pre>Retenção é a métrica que não mente:
  as pessoas VOLTAVAM sem empurrar?

Custo:
  CAC (custo aquisição) &lt; LTV (valor do cliente)

Velocidade:
  crescimento % semana a semana (early)

Sequência: retenção → tração → escala.
Escala sem retenção = balde furado.</pre>
<h2>Lean startup em 1 frase</h2>
<pre>Construir → Medir → Aprender (loop),
com hipóteses explícitas e mínimo desperdício.

Cada feature sem métrica associada = aposta.
Empreendedor não aposta: mede.</pre>
<div class="tip">💡 A melhor ideia do mundo morre sem validação — e a medíocre validada vira negócio real. Não se apaixone pela solução; apaixone-se pelo problema e deixe o mercado escolher o caminho.</div>`
    },
    {
      id: 'ng-2', title: 'Precificação e vendas: a arte de cobrar justo', minutes: 13,
      content: `
<h2>Precificação: os 3 métodos</h2>
<pre>1. CUSTO + margem (piso, não teto):
   custo + quanto quer ganhar
   → ignora o VALOR para o cliente

2. CONCORRÊNCIA (referência):
   alinhe ao mercado, mas diferencie
   → corre o risco de ser "mais um"

3. VALOR (o certo):
   quanto o cliente GANA com isso?
   preço = % do valor gerado
   → é por isso que consultoria cobra 10x
     o preço da planilha: o RESULTADO é 10x</pre>
<h2>Oferta irresistível (value stack)</h2>
<pre>Não venda "horas" — venda TRANSFORMAÇÃO.

Estrutura:
- resultado principal prometido
- o que inclui (entregáveis claros)
- bônus que removem objeção
- garantia (inverte o risco para você)
- urgência/escassez REAL (vagas limitadas de verdade)</pre>
<h2>Preço: psicologia que funciona</h2>
<ul>
<li>3 opções (bom/melhor/premium) → a do meio vende (ancoragem)</li>
<li>Preço por resultado &gt; preço por hora (escala sem vender tempo)</li>
<li>Aumento de preço: teste em novos clientes; antigos mantêm por contrato</li>
<li>Nunca peça desconto: ofereça REMOVER escopo</li>
</ul>
<h2>O funil de vendas pessoal (freelancer/agência)</h2>
<pre>Prospecção (10 contatos/dia, todo dia)
  → Conversa de diagnóstico (doa real)
  → Proposta (oferta, não orçamento)
  → Follow-up (3-5 toques — a venda está NELE)
  → Fechamento (próximo passo COM data)
  → Entrega + depoimento + indication

Stat real: 80% das vendas exigem 5+ follow-ups.
A maioria desiste no 2. Seja o 20%.</pre>
<h2>Objeções: o roteiro</h2>
<pre>"Tá caro" → "caro comparado a quê? O que
            acontece se não resolver isso?"
"Vou pensar" → "perfeito — o que exatamente
            você precisa avaliar? Podemos
            resolver essa dúvida agora?"
"Depois" → "entendo. Quando faria sentido?
            Te chamo dia X?"

Objeção = pedido de MAIS informação, não rejeição.</pre>
<h2>Escalar: de freelancer a negócio</h2>
<ol>
<li>Venda seu tempo (freelance)</li>
<li>Padronize a entrega (processo, template)</li>
<li>Venda resultado (produto/serviço fechado)</li>
<li>Contrate para executar (equipe)</li>
<li>Você vende e orienta (negociador/CEO)</li>
</ol>
<div class="tip">💡 Quem não sabe vender, tem o melhor produto do mundo e fatura zero. Venda é músculo: comece vendendo algo pequeno toda semana. Em 6 meses, a conversa deixa de doer.</div>`
    }
  ]
}
];