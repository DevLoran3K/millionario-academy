/* ============ CURSOS DE IDIOMAS ============
   Inglês (do zero ao avançado) e Japonês (fundamentos).
================================================ */

const COURSES_LANGS = [
{
  id: 'ingles',
  name: 'Inglês do Zero ao Avançado',
  icon: '🇬🇧',
  tag: 'Idioma',
  duration: '240 dias',
  category: 'Idiomas',
  desc: 'O idioma dos negócios, da programação e do mundo: gramática essencial, vocabulário e fluência.',
  lessons: [
    {
      id: 'ing-1', title: 'Fundamentos: pronúncia e sons que não existem no português', minutes: 15,
      content: `
<h2>Os sons que o português não tem</h2>
<p>O maior desafio do brasileiro não é gramática — é a pronúncia. O inglês tem sons que não existem no português:</p>
<ul>
<li><strong>/θ/</strong> (th de "think"): língua entre os dentes, sem voz. NÃO é "t" nem "f".</li>
<li><strong>/ð/</strong> (th de "this"): igual, mas com vibração. NÃO é "d".</li>
<li><strong>/ɪ/</strong> (short i de "sit"): entre o "i" e o "e". "Sheep" (ɪː) vs "ship" (ɪ) — mudam o significado!</li>
<li><strong>/æ/</strong> (cat): boca mais aberta que o "a" português.</li>
<li><strong>/ʃ/</strong> (she), <strong>/ʒ/</strong> (vision), <strong>/tʃ/</strong> (chat), <strong>/dʒ/</strong> (job).</li>
<li><strong>/r/</strong> do inglês: retroflexo, a língua NÃO vibra (diferente do "r" português).</li>
<li><strong>Vogais longas vs curtas:</strong> "full" /ʊ/ vs "fool" /uː/, "ship" vs "sheep".</li>
</ul>
<h2>O alfabeto fonético (básico)</h2>
<pre>ship  /ʃɪp/     sheep /ʃiːp/
cat   /kæt/     cut   /kʌt/
think /θɪŋk/    this  /ðɪs/
world /wɜːrld/  work  /wɜːrk/</pre>
<h2>A sílaba tônica (stress)</h2>
<p>Errar a sílaba tônica é quase pior que errar som: "PRE-sent" (presente) vs "pre-SENT" (apresentar). Palavras de 2 sílabas: substantivo adjetivos geralmente tônica na 1ª ("REcord"), verbos na 2ª ("reCORD").</p>
<h2>Reduções e connected speech</h2>
<pre>"want to"  → "wanna"
"going to" → "gonna"
"what do you" → "whadaya"
"him/her" → "im/im" (fracos)</pre>
<p>Nativos conectam palavras. É por isso que "fala rápido demais" pra você — não é velocidade, é junção.</p>
<div class="tip">💡 Treine com shadowing: pegue um áudio de 30s, ouça, repita IMITANDO ritmo e som, Grave-se e compare. 10 min/dia vale mais que 1h de gramática.</div>`
    },
    {
      id: 'ing-2', title: 'Gramática essencial I: to be, presentes e artigos', minutes: 15,
      content: `
<h2>O verbo TO BE (ser/estar) — o mais importante</h2>
<pre>eu sou/estou        I AM
você é/está         YOU ARE
ele/ela é/está      HE/SHE/IT IS
nós somos/estamos   WE ARE
vocês são/estão     YOU ARE
eles são/estão      THEY ARE

contrações: I'm, you're, he's, we're, they're</pre>
<h2>Present Simple (hábitos, fatos)</h2>
<pre>Eu trabalho todos os dias: I work every day.
Ela trabalha: SHE WORKS (terceira pessoa: +s!)
Eu não trabalho: I DON'T work.
Ela não trabalha: She DOESN'T work.
Você trabalha? DO you work? / DOES she work?</pre>
<div class="tip">⚠ O erro nº 1 de brasileiros: esquecendo o -S da 3ª pessoa ("he work" ❌ → "he works" ✅).</div>
<h2>Present Continuous (agora, momento)</h2>
<pre>ESTOU trabalhando agora: I AM working now.
ele está dormindo: he IS sleeping.
verbo to be + verbo-ING</pre>
<h2>Artigos: a, an, the</h2>
<pre>a  + som de consoante: a car, a book
an + som de vogal:     an apple, an hour (h mudo!)
the = algo específico: the car (aquele carro)

GENERICOs: "I like coffee" (café em geral, sem artigo)
Especifico: "the coffee is cold" (aquele café aqui)</pre>
<h2>Plurais irregulares (decore)</h2>
<pre>man → men | woman → women | child → children
foot → feet | tooth → teeth | mouse → mice
person → people | city → cities
foot→feet, leaf→leaves, knife→knives</pre>
<h2>There is / There are</h2>
<pre>HAVE (posse):     I HAVE a car.
EXISTIR (there is): THERE IS a car (na garagem).
"Eu tenho uma ideia" = I HAVE an idea (not "there is").</pre>`
    },
    {
      id: 'ing-3', title: 'Gramática essencial II: passados e futuros', minutes: 15,
      content: `
<h2>Past Simple (passado concluído)</h2>
<pre>Verbos regulares: +ed (work → worked, play → played)
Irregulares: DECADE-LOS (go → went, see → saw, take → took,
              make → made, come → came, get → got,
              do → did, have → had, be → was/were)

Negativa/pergunta com DID:
I WORKED → I DIDN'T work (volta à forma base!)
DID you go? → Yes, I did. / No, I didn't.</pre>
<h2>Present Perfect (conexão passado-presente)</h2>
<p>O tempo mais difícil para brasileiros — não existe equivalente exato:</p>
<pre>HAVE/HAS + participle passado
I have lived here for 5 years. (moro aqui há 5 anos — ainda moro)
She has just arrived. (ela acabou de chegar)
I have never been to Japan. (nunca fui — na vida)</pre>
<h2>Simple vs Perfect — a diferença que importa</h2>
<pre>"I lost my keys." (perdi — foco no fato)
"I've lost my keys." (perdi — e AINDA não as achei, relevância agora)

"For/Since" → normalmente perfect:
for 5 years | since 2019</pre>
<h2>Futuro: will vs going to vs presente</h2>
<pre>WILL: decisão do momento, promessa, previsão sem evidência
  "It's cold." → "I'll close the window."
GOING TO: intenção/plano já decidido, previsão com evidência
  "I'm going to study medicine." (plano)
  "Look at those clouds — it's going to rain."
PRESENTE: agenda fixa
  "The flight leaves at 6pm."</pre>
<h2>Conditionals (as 4 estações)</h2>
<pre>Zero:  If you heat water, it boils. (verdade)
1st:   If it rains, I will stay home. (real possível)
2nd:   If I won the lottery, I would buy a house. (hipótese agora)
3rd:   If I had studied, I would have passed. (arrependimento passado)</pre>
<div class="tip">⚠ 2nd conditional: "If I WERE rich" (were para todas as pessoas — subjuntivo). E nunca "would" no if: "If I would" ❌.</div>`
    },
    {
      id: 'ing-4', title: 'Vocabulário estratégico e phrasal verbs', minutes: 14,
      content: `
<h2>As 1000 palavras que resolvem 80%</h2>
<p>Estudos mostram: as 1000 palavras mais frequentes cobrem ~80% de qualquer texto em inglês. Priorize:</p>
<ul>
<li>Pronomes, preposições, conectivos (but, because, although, however)</li>
<li>Verbos de alta frequência: get, take, make, go, come, know, think, see, want, give, use, find, tell, ask, work, call, try, need</li>
</ul>
<h2>O verbo GET (o canivete suíço)</h2>
<pre>GET tem +50 significados:
chegar:      When did you get?
conseguir:    I got the job!
entender:     I get it. (entendi!)
ficar (estado): I got angry.
comprar/pegar: I need to get milk.
receber:      Did you get my email?</pre>
<h2>Phrasal verbs essenciais</h2>
<pre>give up        = desistir
give back      = devolver
take off       = decolar / tirar (roupa)
take up        = começar (hobby)
turn on/off    = ligar/desligar
turn down      = recusar / baixar (volume)
look for       = procurar
look after     = cuidar de
look forward to = ansiar por
run out of     = ficar sem
put up with    = tolerar
figure out     = descobrir/resolver
show up        = aparecer
get along with = se dar bem com</pre>
<h2>Collocations (combinações naturais)</h2>
<pre>"fazer um pergunta" ❌ → "ASK a question" ✅
"tirar uma decisão" ❌ → "MAKE a decision" ✅
"pegar um ônibus" ✅ "catch/take the bus"
"pesado" (trabalho) → "heavy workload", não "hard work" (esse existe mas outro sentido)</pre>
<h2>Técnicas de memória</h2>
<ul>
<li><strong>Anki/SRS:</strong> repetição espaçada — o sistema certo de flashcards</li>
<li><strong>Contexto &gt; lista:</strong> aprenda frases inteiras, não palavras soltas</li>
<li><strong>Imersão:</strong> séries com legenda em INGLÊS (não português!), podcasts, YouTube de temas que você já ama</li>
</ul>
<div class="tip">💡 Regra de ouro: 20 min/dia de input comprehensível (você entende 80-90%) > 2h de estudo forçado na semana.</div>`
    },
    {
      id: 'ing-5', title: 'Inglês para programação e negócios', minutes: 14,
      content: `
<h2>Vocabulário dev essencial</h2>
<pre>deploy          = implantar (publicar)
bug / fix       = erro / corrigir
build           = compilar/construir
branch / merge  = ramo / mesclar
pull request    = pedido de pull
feature         = funcionalidade
framework       = framework
library         = biblioteca
dependency      = dependência
endpoint        = endpoint (API)
request/response= requisição/resposta
schema          = esquema
query           = consulta
backup          = cópia de segurança
downtime        = tempo parado
scalability     = escalabilidade
trade-off       = compromisso (decisão entre prós e contras)</pre>
<h2>Frases do dia a dia de dev</h2>
<pre>"It's up to you."        = com você / com você decidir
"It works on my machine." = clássico 😄
"Let me circle back."    = volto no assunto
"Can you walk me through it?" = pode me guiar passo a passo?
"That's a quick win."    = isso é uma vitória rápida
"We need to ship it."    = precisamos lançar
"It's a known issue."    = é um problema conhecido
"Low-hanging fruit."     = oportunidades fáceis</pre>
<h2>Reuniões e Slack</h2>
<pre>ASAP            = as soon as possible (o quanto antes)
TBD / TBC       = to be determined / confirmed (a confirmar)
FYI             = for your information (para sua info)
TL;DR           = too long; didn't read (resumo)
sync / sync up  = reunião rápida de alinhamento
blocker         = o que está te impedindo
standup         = reunião diária (scrum)</pre>
<h2>Entrevistas técnicas — o que esperar</h2>
<pre>"Walk me through your project."   (conte sobre seu projeto)
"What would you do differently?"  (o que faria diferente?)
"Handle edge cases."              (trate casos extremos)
"Time/space complexity?"          (complexidade?)
"Scale it to 1M users."           (escale para 1M de usuários)</pre>
<h2>E-mail profissional</h2>
<pre>Hi [nome], / Hello [nome],
I hope this email finds you well.
I'm reaching out about...
Please find attached...
Looking forward to hearing from you.
Best regards, / Cheers, [seu nome]</pre>
<div class="tip">💡 Inglês + programação = salário global. Devs que falam inglês acessam vagas que pagam 2-5x em dólar/euro trabalhando do Brasil.</div>`
    }
  ]
},
{
  id: 'japones',
  name: 'Japonês Fundamental',
  icon: '🇯🇵',
  tag: 'Idioma',
  duration: '240 dias',
  category: 'Idiomas',
  desc: 'Hiragana, katakana, primeiras palavras e gramática básica — comece sua jornada no japonês.',
  lessons: [
    {
      id: 'jp-1', title: 'Hiragana: o alfabeto básico', minutes: 20,
      content: `
<h2>Por que começar pelo hiragana?</h2>
<p>O japonês tem 3 sistemas de escrita: <strong>hiragana</strong> (som base), <strong>katakana</strong> (empréstimos) e <strong>kanji</strong> (ideogramas chineses). O hiragana é usado para gramática, finais de palavras e palavras sem kanji. Sem ele, você não lê nada.</p>
<h2>A estrutura: 46 sons básicos</h2>
<p>Cada símbolo = 1 som (sílaba). Organizados em colunas de vogais (a, i, u, e, o):</p>
<pre>A I U E O:  あ い う え お   (a i u e o)
KA KI KU KE KO:    か き く け こ   (ka ki ku ke ko)
TA TI TU TE TO:  た ち つ て と
NA NI NU NE NO:  な に ぬ ね の
HA HI HU HE HO:  は ひ ふ へ ほ
MA MI MU ME MO:  ま み む め も
YA YU YO:        や ゆ よ
RA RI RU RE RO:  ら り る れ ろ
WA N:            わ ん</pre>
<h2>Combinações (youon)</h2>
<pre>き+や = きゃ (kya)  し+ゃ = しゃ (sha)  ち+ゃ = ちゃ (cha)
に+ゅ = にゅ (nyu)  ひ+ょ = ひょ (hyo)  み+ゃ = みゃ (mya)</pre>
<h2>Os sons especiais</h2>
<pre>っ (tsu pequeno) = geminação/pausa: 切手 kitte (selo) — o っ segura o som por um beat
ー = alonga a vogal anterior: コーヒー = kōhī (café)
を = partícula de objeto (lê-se "o", escreve-se "wo")
ん = som "n" final:_pan = pan (pão)</pre>
<h2>Como estudar (método que funciona)</h2>
<ol>
<li><strong>Dia 1-3:</strong> coluna A (あいうえお) + KA + SA — escreva à mão repetidamente</li>
<li><strong>Dia 4-7:</strong> TA, NA, HA</li>
<li><strong>Dia 8-10:</strong> MA, YA, RA, WA, N</li>
<li><strong>Dia 11-14:</strong> vocêon + dupla consoante (っ) + alongamento</li>
<li><strong>Depois:</strong> leitura de palavras reais + app de flashcards (Anki)</li>
</ol>
<div class="tip">💡 Escrever À MÃO acelera a memorização muito mais que digitar. Use papel quadriculado: cada karakter cabe num quadrado, com traços na ordem certa.</div>`
    },
    {
      id: 'jp-2', title: 'Katakana e primeiras palavras', minutes: 15,
      content: `
<h2>Katakana: os empréstimos</h2>
<p>Mesmos 46 sons do hiragana, mas usado para palavras estrangeiras, nomes próprios, som de animais e ênfase. Se você aprende hiragana, metade do caminho do katakana já está andado.</p>
<pre>ア イ ウ エ オ     (a i u e o)
カ キ ク ケ コ     (ka ki ku ke ko)
サ シ ス セ ソ     (sa shi su se so)
タ チ ツ テ ト     (ta chi tsu te to)
ナ ニ ヌ ネ ノ     (na ni nu ne no)
ハ ヒ フ ヘ ホ     (ha hi fu he ho)
マ ミ ム メ モ     (ma mi mu me mo)
ヤ ユ ヨ           (ya yu yo)
ラ リ ル レ ロ     (ra ri ru re ro)
ワ ヲ ン           (wa wo n)</pre>
<h2>Exemplos reais (você já conhece!)</h2>
<pre>コンピュータ  konpyūta  = computador
テスト        tesuto   = teste (test!)
インターネット intānetto = internet
スマホ        sumaho   = smartphone (encurtado de スマートフォン)
ゲーム        gēmu     = game
コーヒー      kōhī     = coffee
レストラン    resutoran = restaurant
アルバイト    arubaito = part-time job (alemão Arbeit!)</pre>
<h2>Primeiras palavras e frases</h2>
<pre>こんにちは    konnichiwa   = olá (dia)
おはよう      ohayō        = bom dia (informal: ohayō gozaimasu)
こんばんは    konbanwa     = boa noite (chegada)
さようなら    sayōnara     = tchau (até logo)
ありがとう    arigatō      = obrigado
すみません    sumimasen    = com licença / desculpe
はい/いいえ   hai / iie    = sim / não
おねがいします onegaishimasu = por favor (peço)
どうぞ        dōzo         = por favor (ofereça)
いただきます   itadakimasu  = (antes de comer)
ごちそうさま   gochisōsama  = (depois de comer)</pre>
<h2>Números</h2>
<pre>1 いち ichi | 2 に ni | 3 さん san | 4 よん yon
5 ご go | 6 ろく roku | 7 なな nana | 8 はち hachi
9 きゅう kyū | 10 じゅう jū
100 ひゃく hyaku | 1000 せん sen | 10000 まん man</pre>
<div class="tip">💡 さん (san) depois de qualquer nome = senhor/sra. Japanese usam MUITO. Nunca use seu nome com san você mesmo (é para os outros).</div>`
    },
    {
      id: 'jp-3', title: 'Gramática básica: a estrutura da frase', minutes: 15,
      content: `
<h2>A ordem é INVERTIDA em relação ao português</h2>
<pre>Português: Eu (sujeito) como (verbo) sushi (objeto).
           SOV → Sujeito-Objeto-Verbo? NÃO: SVO

Japonês:   Eu sushi como.  → SOV!
          Watashi wa sushi o tabemasu.
           (eu TOPIC sushi OBJETO como-educado)

O verbo SEMPRE vai no FIM.</pre>
<h2>As partículas (as "palavrinhas" que tudo sustenta)</h2>
<pre>は (wa)  = tópico: "quanto a..." — Watashi WA = "eu, quanto a mim"
が (ga)  = sujeito gramatical (foco/emphasis)
を (o)   = objeto direto: sushi O tabemasu
に (ni)  = direção/tempo/local: Tokyo NI ikimasu (vou para Tóquio)
で (de)  = local da ação: library DE benkyō (estudo na biblioteca)
の (no)  = posse: Watashi NO hon = "meu livro" (lit. "eu-de livro")
も (mo)  = também: Watashi MO = "eu também"
か (ka)  = pergunta: Ikimasu KA? (você vai?)</pre>
<h2>Verbo: a forma educada (-masu)</h2>
<pre>taberu (comer, grupo 2) → tabeMASU (como)
nomu (beber, grupo 1)   → nomiMASU (bebo)
suru (fazer, irregular) → shiMASU
kuru (vir, irregular)   → kiMASU

passado: -mashita   |  negativo: -masen
presente: tabemasy   |  negativo passado: tabemashita</pre>
<h2>Frases completas</h2>
<pre>私は日本語を勉強しています。
Watashi wa nihongo o benkyō shite imasu.
= Eu estou estudando japonês.

今日は寒いです。
Kyō wa samui desu.
= Hoje está frio. (samui = adjetivo, conjuga como verbo!)

コーヒーを飲みますか。
Kōhī o nomimasu ka.
= Você vai tomar café?</pre>
<h2>Adjetivos: i e na</h2>
<pre>Adj I (terminam em い): samui (frio), takai (caro), oishii (gostoso)
  presente: samui desu  |  passado: samukatta desu
  negativo: samukunai   |  negativo passado: samukunakatta

Adj N (precisam de な): shizuka (quieto) → shizuka NA heya
  presente: shizuka desu  |  passado: shizuka DESHITA
  negativo: shizuka JAN AI (casual) / ja arimasen (formal)</pre>
<div class="tip">💡 A boa notícia: o japonês NÃO tem plural, NÃO conjuga por pessoa, NÃO tem gênero. Gramática mais simples que a maioria — a dificuldade real é escrita e honrificas (keigo), que vem depois.</div>`
    },
    {
      id: 'jp-4', title: 'Sobrevivência: situações reais e cultura', minutes: 12,
      content: `
<h2>No restaurante</h2>
<pre>一つください。Hitotsu kudasai.        = Um, por favor.
おすすめは？Osusume wa?               = Qual é a recomendação?
おいしい！Oishii!                     = Está delicioso!
お会計おねがいします。Okaikei onegaishimasu. = A conta, por favor.
ごちそうさまでした。Gochisōsama deshita.  = (ao sair) Obrigado pela refeição!</pre>
<h2>Indo e pedindo direção</h2>
<pre>〜はどこですか？...wa doko desu ka?  = Onde fica ...?
トイレはどこですか？Toire wa doko desu ka? = Onde fica o banheiro?
駅はここから近いですか？Eki wa kokochikara chikai desu ka? = A estação é perto daqui?
まっすぐ Massugu = em frente | ひだり Hidari = esquerda | みぎ Migi = direita</pre>
<h2>Apresentações</h2>
<pre>はじめまして。Hajimemashite. = Prazer em conhecê-lo.
ブラジルから来ました。Burajiru kara kimashita. = Vim do Brasil.
ブラジル出身です。Burajiru shusshin desu. = Sou do Brasil.
よろしくお願いします。Yoroshiku onegaishimasu. = cuide de mim / conta comigo (frase-curinga japonesa!)</pre>
<h2>Níveis de formalidade (resumo)</h2>
<pre> Casual  → amigosh: oishii, hai
Polite   → -masu/-desu: oishii desu, hai (trabalho, desconhecidos)
Keigo    → empresarial: formas especiais (fase avançada)</pre>
<h2>Cultura que evita gafes</h2>
<ul>
<li>Não sopre nariz em mesa; fungar discretamente ok.</li>
<li>Não aponte com o dedo (use a mão inteira ou queixe a cabeça).</li>
<li>Tatemae (face pública) vs honne (verdadeiro sentimento) — leia entre linhas.</li>
<li>"Talvez" é raro: japoneses preferem não dizer "não" direto — "é um pouco difícil..." pode significar não.</li>
<li>No trem: celular no silencioso, sem ligações.</li>
</ul>
<div class="tip">💡 Yoroshiku onegaishimasu é a frase mais importante: abre portas em qualquer situação — apresentação, pedido, agradecimento, acordo. Decore e use sempre.</div>`
    }
  ]
}
];