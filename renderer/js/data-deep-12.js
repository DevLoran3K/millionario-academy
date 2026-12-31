/* Aulas completas (deep) — Free Fire, Otimização, Esports, Game Dev */
const DEEP_CONTENT_12 = {
'ff-1': `<p><strong>Nesta aula, você vai aprender como o Free Fire funciona por dentro, o que cada um dos seis controles de sensibilidade faz, qual é o ciclo completo de uma partida e por que você deve gerar sua sensi base pelo aparelho em vez de copiar números de criadores de conteúdo.</strong></p>
<h2>1. O jogo como sistema, não como sorte</h2>
<p>Free Fire é um battle royale mobile da Garena para até 50 jogadores em partidas de cerca de dez minutos. Três camadas governam tudo: <strong>entrada</strong> (seu dedo, sua sensi, seu DPI e sua taxa de quadros), <strong>simulação</strong> (física, zona, armas, personagens e rede) e <strong>decisão</strong> (drop, loot, rotação e combate). Quem só treina a terceira camada continua refém das duas primeiras. É como pilotar um carro: saber a pista não basta se o volante está descalibrado e o motor esquenta. Esta aula calibra o volante; as seguintes calibram o motor e treinam o piloto.</p>
<p>O Free Fire MAX usa o mesmo núcleo de jogo, servidores e controles, mas gráficos e efeitos mais pesados, resolução maior e consumo maior de GPU, RAM e bateria. Para aparelho básico, a versão normal com gráfico suave costuma entregar FPS mais estável que o MAX bonito e engasgando. A regra competitiva, repetida neste arquivo inteiro, é simples: <strong>FPS estável vence gráfico bonito</strong>. Se o seu alvo é ranqueada, priorize fluidez; se é gravar conteúdo visual, teste o MAX fora da ranqueada.</p>
<h2>2. Os seis controles: o mapa completo da mira</h2>
<p>A escala de sensibilidade vai de 0 a 200. Cada controle governa um contexto diferente de câmera. Trocar um número sem saber o contexto é como girar botões de um rádio sem saber qual é volume e qual é sintonia: você muda o som, mas não sabe por quê.</p>
<pre>CONTROLE          O QUE ELE GOVERNA                      USO TÍPICO
Geral             Câmera sem mira: andar, girar, olhar  Giro 180º, reação
Ponto Vermelho    Mira aberta, sem luneta               Close e médio: o principal
Mira 2x           Luneta 2x                              Combate médio, ARs
Mira 4x           Luneta 4x                              Longa distância, taps
Mira AWM          Snipers: AWM, Kar98k, M82B             Precisão, flicks lentos
Olhadinha         Câmera livre: só olha, não mira        Escanear sem desarmar</pre>
<p>Analogia de câmera fotográfica: Geral é o zoom do corpo inteiro, Ponto Vermelho é o enquadramento principal, e as lunetas são recortes progressivos. Quanto maior o zoom, menor deve ser a sensibilidade, porque o mesmo movimento de dedo percorre um arco muito maior no mundo. Por isso, em qualquer tabela séria, a sequência decresce: Geral maior, AWM bem menor. Se a sua tabela tem AWM maior que Ponto Vermelho, ela está errada para o seu objetivo, salvo preferência pessoal extrema e documentada no treino.</p>
<h3>Velocidade de referência inicial</h3>
<pre>Ponto de partida equilibrado (referência 60Hz):
Geral 180 · Ponto Vermelho 170 · 2x 155 · 4x 145 · AWM 95 · Olhadinha 130

Referência frequente de quem prioriza headshot/drag:
Geral 185 · Ponto Vermelho 180 · 2x 160 · 4x 140 · AWM 85 · Olhadinha 120

Estes são PONTOS DE PARTIDA, não cópias finais.
Ajuste um controle por vez, em passos de 5.</pre>
<h2>3. O ciclo de uma partida inteira</h2>
<p>Uma partida boa é decidida antes do primeiro tiro. Pense nela como uma fila de quatro decisões encadeadas, em que erro cedo cobra juros no fim:</p>
<ol>
<li><strong>Drop:</strong> pouso quente traz mais loot e mais briga; pouso frio traz menos risco e menos recursos. Escolha pelo seu plano, não pelo impulso. Treino de queda é treino: chegue sabendo onde pousar e qual arma procurará.</li>
<li><strong>Loot:</strong> priorize arma primária e secundária utilizáveis, colete, capacete, boca do cano e mira. Um inventário bonito sem colete é decoração.</li>
<li><strong>Rotação:</strong> mova-se dentro da zona antecipando o fechamento. Quem corre da zona no último segundo chega cansado, exposto e sem posição.</li>
<li><strong>Combate e endgame:</strong> posicionamento vence mira, que vence arma. Na zona pequena, paciência e informação vencem agressividade gratuita.</li>
</ol>
<h2>4. Personagens, zona e informação</h2>
<p>Personagens com habilidades mudam ritmo: velocidade, cura, escudo e utilidades devem ser escolhidos pelo seu estilo e pela função no time, não pela skin. A zona não é um relógio decorativo: ela é um funil que força encontros. A cada fechamento, pergunte: onde estarão os outros quarenta? Essa pergunta transforma loot em rota. Áudio também é radar: passos, tiros distantes e veículos informam direção antes de você ver alguém. Jogador que joga sem som está jogando com um olho fechado.</p>
<pre>CHECKLIST DE PARTIDA (antes do primeiro tiro)
[ ] Drop definido: pouso, arma-alvo, rota de fuga
[ ] Zona lida: próxima área segura marcada mentalmente
[ ] Inventário mínimo: 2 armas, colete, capacete, cura
[ ] Áudio ligado e volume de efeitos audível
[ ] Placar mental: vou lutar ou rotacionar?</pre>
<div class="tip">💡 Regra de ouro de 2026: NÃO existe sensi mágica. Existe ponto de partida calibrado para o SEU aparelho, mais ajuste fino no treino. Gere sua base no Gerador de Sensi (menu Ferramentas), anote todos os seis números e só então entre no Clube de Tiro. Cópia sem contexto produz sensação emprestada, que some sob pressão.</div>
<div class="tip">⚠ Anti-ban: nunca use macros, scripts de auto-headshot, trigger bot, APK modado, painel ou qualquer app de terceiros que automatize mira, tiro ou movimento. Isso viola os termos da Garena e pode banir a conta, inclusive hardware em casos graves. Otimizar sistema é legítimo; automatizar jogada não é. Brevent, DPI e sensi manual são ajustes; automação de jogo é trapaça.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Anote sua sensi atual completa (os seis controles), sua DPI e seu modelo de aparelho. Gere uma nova base no Gerador de Sensi e liste onde os números diferem.</li>
<li>Jogue três partidas só observando o ciclo drop → loot → rotação → combate. Escreva, em uma linha cada, onde você perdeu tempo ou informação.</li>
<li>Identifique qual luneta você mais usa e treine apenas o controle dela por três dias, em passos de 5.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Free Fire equilibra entrada (sensi/DPI/FPS), simulação (zona/armas/personagens) e decisão; treinar só decisão não compensa entrada ruim.</li>
<li>Os seis controles são Geral, Ponto Vermelho, 2x, 4x, AWM e Olhadinha, em escala 0–200, com valores decrescentes conforme o zoom.</li>
<li>MAX é gráficos mais pesados no mesmo jogo: em aparelho básico, fluidez da versão normal costuma vencer.</li>
<li>O ciclo da partida é drop, loot, rotação, combate e endgame; posição e informação valem mais que highlights.</li>
<li>Profissionalismo é sistema: sensi gerada para o aparelho, rotina curta diária e revisão de mortes.</li>
</ul>`,
'ff-2': `<p><strong>Nesta aula, você vai aprender a ciência dos seis controles de sensibilidade: o que a sensi faz de verdade, por que ela muda com Hz, DPI e tamanho de tela, quais são as tabelas por categoria de aparelho e como calibrar sozinho no Clube de Tiro sem depender de tabela de streamer.</strong></p>
<h2>1. O que sensibilidade significa fisicamente</h2>
<p>Sensibilidade é a razão entre movimento do dedo e movimento da câmera. Valor alto: giro rápido, bom para arrasto de headshot e para virar em close. Valor baixo: câmera estável, bom para sniper e tiro de média e longa distância. Não existe valor bom no abstrato; existe valor que combina com seu aparelho, sua pegada, seu tamanho de dedo e sua arma principal. É uma equação pessoal, não um código de trapaça.</p>
<p>Analogia de direção hidráulica: sensi alta é direção leve — você vira o carro com um dedo, mas vibra em linha reta. Sensi baixa é direção dura — reta perfeita, curva lenta. Piloto ajusta a direção ao circuito; você ajusta a sensi ao modo que joga. Rush pede direção leve; sniper pede direção precisa. Tentar ser os dois com o mesmo número é o erro clássico de quem copia tabela alheia.</p>
<h2>2. A velocidade efetiva: DPI × sensi × tela</h2>
<p>O que seu dedo sente não é o número isolado, e sim a <strong>velocidade efetiva</strong>, produto da DPI do Android, da sensi do jogo, da taxa de atualização da tela (Hz) e da amostragem de toque. Por isso o mesmo 180 parece lento em um tablet e nervoso em um celular compacto de tela rápida.</p>
<pre>VELOCIDADE EFETIVA (conceito)
sentido = DPI_do_aparelho × sensi_do_jogo × resposta_da_tela

Hz da tela (60 / 90 / 120):
  tela mais rápida responde antes → sensi compensa menor (×0,94 a 0,97)

DPI alto:
  tela "menor" na escala do toque → sensi menor compensa

Tamanho da tela:
  tablet → gestos maiores → sensi base levemente maior</pre>
<p>Consequência prática: se você trocou de aparelho, sua sensi antiga não migra sozinha. Recalibre do zero a partir da base gerada para o novo dispositivo. E se você sobe a DPI, baixe a Geral para compensar; o Gerador de Sensi já faz essa conta quando você informa a DPI atual.</p>
<h2>3. Tabelas de referência por categoria</h2>
<pre>Valores de referência (seis controles, ordem: Geral, Red Dot, 2x, 4x, AWM, Olhadinha)

Android básico (2–3 GB de RAM):  190 · 185 · 170 · 155 · 105 · 150
Android médio/top + iPhone:      180 · 170 · 155 · 145 ·  95 · 130
Tablet:                          190 · 180 · 160 · 150 · 100 · 135
Emulador de PC:                  180 · 170 · 155 · 145 ·  95 · 130

Equilibrado (60Hz, referência):   180 · 170 · 155 · 145 ·  95 · 130
Headshot/drag (referência):       185 · 180 · 160 · 140 ·  85 · 120</pre>
<h2>4. Ajuste por estilo de jogo</h2>
<pre>ESTILO            AJUSTE SOBRE A BASE
Agressivo (rush): Geral +8 a +10, Ponto Vermelho +6, 2x +4
Sniper (longa):   Geral −12, Ponto Vermelho −10, AWM −15, Olhadinha −10
Equilibrado:      base sem alteração

Regra: mude UM controle por sessão de treino.
Anote data, valor antigo, valor novo e resultado.</pre>
<p>Estilo não é identidade fixa: você pode ser equilibrado na ranqueada solo e agressivo no squad. O que não pode é mudar tudo ao mesmo tempo e depois não saber qual mudança ajudou. Ciência amadora é exatamente isso: variáveis isoladas, registro escrito e repetição. Sem anotação, a memória inventa progresso.</p>
<h2>5. Método de calibração dos profissionais</h2>
<ol>
<li>Gere a sensi base em Ferramentas → Gerador de Sensi, com seu aparelho, DPI e Hz reais.</li>
<li>Vá ao Clube de Tiro (Treinamento) com a arma que você mais usa de verdade.</li>
<li>Alvo parado na altura da cabeça: se a mira <strong>passa</strong> do alvo, baixe 5; se <strong>gruda no peito</strong>, suba 5.</li>
<li>Teste alvos em movimento: arraste curto acompanhando. Tremeu ou passou direto? Sensi alta demais para aquele controle.</li>
<li>Repita por controle, nunca tudo junto. Close pede Ponto Vermelho; média pede 2x; sniper pede AWM.</li>
<li>Durma com a mudança. Consolidação motora acontece no sono; sensi nova testada por dez minutos ainda não é sua.</li>
</ol>
<pre>PLANILHA MÍNIMA DE CALIBRAÇÃO (copie para um bloco de notas)
Data | Controle | Antes | Depois | Arma | Resultado (1 linha)
Ex.: hoje | Red Dot | 170 | 175 | MP40 | drag parou no peito → subir mais 5 amanhã
Ex.: hoje | AWM | 95 | 90 | Kar98k | flicks estáveis em alvo móvel</pre>
<div class="tip">💡 Esqueça tabelas antigas de 100 em tudo: a escala atual é 0–200. E sensi de streamer só tende a funcionar se aparelho, DPI, Hz e pegada forem parecidos com os seus. Use tabela de creator como teto de referência, nunca como ponto final.</div>
<div class="tip">⚠ Anti-ban: sensi é ajuste manual dentro das opções do jogo e é seguro. O que bane é app ou macro de terceiros que move a mira, dispara automaticamente ou simula o dedo. Não instale painel de sensi, não use APK que promete headshot automático e não compartilhe conta com softwares suspeitos: a punição é da conta, não do fornecedor do hack.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Gere sua base no Gerador de Sensi e copie os seis valores para uma anotação datada.</li>
<li>No Clube de Tiro, calibre só o Ponto Vermelho em três sessões curtas, movendo 5 por vez e registrando o resultado.</li>
<li>Compare a sensação antes e depois de mudar a DPI em +40, compensando a Geral em −5 a −10.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Sensi é a razão dedo→câmera: alta acelera giro e drag; baixa estabiliza sniper e longa distância.</li>
<li>A velocidade efetiva depende de DPI, Hz, tamanho de tela e toque — por isso sensi muda por aparelho.</li>
<li>Use as tabelas por categoria como ponto de partida e ajuste por estilo em passos de 5.</li>
<li>Calibre um controle por vez no Clube de Tiro, com registro escrito de antes, depois e resultado.</li>
<li>Sensi manual é legítima; macro ou painel automático é risco de banimento.</li>
</ul>`,
'ff-3': `<p><strong>Nesta aula, você vai aprender o que é DPI no Android, onde ela fica, como ela se relaciona com a sensibilidade, como escolher resolução e gráficos para maximizar FPS e por que a taxa de amostragem de toque decide se o seu drag funciona em trocação.</strong></p>
<h2>1. DPI: a menor largura que muda tudo</h2>
<p>No Android, DPI (dots per inch) aparece nas Opções do Desenvolvedor como <strong>Menor largura</strong>. Ela define a escala de densidade de tudo na tela: textos, menus, botões e, principalmente, a tradução do toque em movimento de câmera. DPI maior apresenta elementos menores e acelera a resposta percebida; DPI menor amplia a interface e deixa o gesto mais arrastado. No iPhone não existe esse ajuste de sistema: lá, a compensação é feita só pela sensi do jogo.</p>
<p>Analogia de impressora: DPI é a resolução com que o sistema desenha o mundo. Trocar DPI sem recalibrar a sensi é trocar o papel e esperar a mesma assinatura — sai, mas sai diferente. Por isso aula de DPI e aula de sensi são o mesmo assunto visto de dois lados.</p>
<pre>DPI TÍPICO POR APARELHO (Android)
Básico:          400–480
Intermediário:   440–560
Topo de linha:   560–640
Tablet:          320–400
Emulador:        400–440

Faixa segura de referência: 300 a 1200
Fora da faixa segura: risco de layout quebrado em apps e jogos</pre>
<h2>2. A relação DPI × sensi, sem mistério</h2>
<p>Subiu a DPI → a mira parece mais rápida → <strong>baixe a sensi Geral</strong> para compensar. Desceu a DPI → tudo fica grande e lento → suba a sensi ou aceite gesto mais longo. A grandeza que importa é a velocidade efetiva, já vista na aula anterior. O Gerador de Sensi calcula essa compensação automaticamente quando você informa a DPI real do aparelho; usar a ferramenta com DPI inventada gera base inventada.</p>
<pre>COMPENSAÇÃO PRÁTICA (aproximação de treino)
DPI +40  → Geral −5 a −10
DPI +100 → Geral −10 a −20, Ponto Vermelho −5 a −10
DPI −40  → Geral +5 a +10

Depois de compensar: 10 min de Clube de Tiro
antes de declarar qualquer número como novo padrão.</pre>
<p>Detalhe que muita gente ignora: DPI alta deixa botões pequenos e pode prejudicar HUD de mãos grandes ou dedos largos. Se você precisa de DPI alta por causa da sensi, pode compensar aumentando o tamanho dos botões no HUD. Sistema e jogo são duas alavancas sobre o mesmo gesto.</p>
<h2>3. Resolução, qualidade gráfica e FPS</h2>
<pre>RESOLUÇÃO E DESEMPENHO
1280×720 (HD+)    → básicos: máximo FPS, imagem mais suave
1600×720          → intermediários: ponto de equilíbrio
2400×1080 (FHD+)  → topo de linha com folga térmica
Nativa            → só com 60+ FPS estáveis comprovados

No Android, a resolução do jogo segue a tela.
O ajuste fino é DPI + qualidade gráfica dentro do FF.</pre>
<p>Regra competitiva: <strong>FPS estável vence gráficos bonitos</strong>. Configuração de referência para ranqueada: gráfico Suave (ou Padrão se o aparelho sustentar sem cair), FPS no máximo disponível (Alto/Ultra), sombreamento desligado e alta resolução apenas se não derrubar quadros. Cada efeito visual desligado é GPU liberada para o que decide tiro: resposta ao arrasto.</p>
<h2>4. FPS: 30, 60 e 90/120 na prática</h2>
<ul>
<li><strong>30 FPS:</strong> jogável para andar e lootear, mas o arrasto de mira sofre em trocação porque a câmera atualiza metade das vezes.</li>
<li><strong>60 FPS:</strong> padrão competitivo atual; mira fluida, drag perceptível, qualquer aparelho mediano bem otimizado alcança.</li>
<li><strong>90/120 FPS:</strong> exige tela compatível, aparelho forte, modo desempenho e temperatura controlada; sem isso, vira número de marketing que despenca no endgame.</li>
</ul>
<p>Pense em FPS como o número de fotos por segundo do seu carro de corrida. A 30, você vê o inimigo em intervalos; a 60, vê o filme; a 120, vê microfreadas. Mas foto tremida por calor vale menos que foto estável. Por isso medimos FPS médio e mínimo durante três partidas, não o pico de um minuto.</p>
<h2>5. Taxa de amostragem de toque</h2>
<p>Telas modernas anunciam 180Hz, 240Hz ou mais de amostragem de toque: quantas vezes por segundo o sistema lê seu dedo. Isso afeta diretamente o drag headshot, que é um gesto curto e rápido. Se o toque é lido poucas vezes, o arrasto curto vira serrilhado; se é lido muitas vezes, o gesto sai contínuo. Aparelhos básicos têm toque mais lento: compense com sensi maior e arrasto um pouco mais longo, sem transformar o gesto em deslize de patinação no gelo.</p>
<pre>DIAGNÓSTICO RÁPIDO DE TOQUE + FPS
1. Clube de Tiro, arma fixa, gráfico Suave, FPS no máximo
2. 20 drags no mesmo alvo parado: anote quantos "grudaram"
3. Se o erro é serrilhado (mira pula): toque lento ou FPS caindo → suba sensi 5
4. Se o erro é overshoot (mira passa): sensi alta → baixe 5
5. Repita após 20 min de jogo: queda = térmico, não sensi</pre>
<div class="tip">💡 Prática da aula: anote a DPI atual em Opções do Desenvolvedor → Menor largura, gere a sensi com ela na ferramenta e compare com a sua atual. Na maioria dos casos, dois ou três controles vão mudar — e essa é a evidência de que você estava jogando com compensação errada.</div>
<div class="tip">⚠ Anti-ban: mudar DPI nas Opções do Desenvolvedor e ajustar sensi dentro do jogo são configurações legítimas do sistema e do próprio Free Fire. O que bane é usar app de terceiros para injetar toque, simular DPI por sobreposição automática ligada ao jogo ou automatizar mira. Ajuste manual, sim; automação, nunca.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Registre modelo, DPI, Hz da tela e taxa de toque anunciada; gere a sensi com esses dados reais.</li>
<li>Faça o diagnóstico de 20 drags em gráfico Suave e classifique o erro: serrilhado ou overshoot.</li>
<li>Teste a mesma sessão em Padrão e compare FPS mínimo ao fim de 20 minutos, não no primeiro minuto.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>DPI é a menor largura do Android: muda escala da interface e velocidade percebida do toque; iPhone não tem esse ajuste.</li>
<li>DPI × sensi é velocidade efetiva: subiu DPI, baixe a Geral; o Gerador de Sensi faz a conta com DPI real.</li>
<li>Resolução menor entrega mais FPS; configuração competitiva é Suave/Padrão com FPS máximo e sombras desligadas.</li>
<li>60 FPS estáveis vencem 120 oscilantes; meça mínimo e média, não pico.</li>
<li>Amostragem de toque alta favorece drag curto; toque lento pede sensi maior e gesto mais longo.</li>
</ul>`,
'ff-4': `<p><strong>Nesta aula, você vai aprender a montar HUD de verdade: os setups de dois, três e quatro dedos, tamanho e posição do botão de tiro, layout de referência, transparência, joystick e como criar presets testados para treino, rush e sniper.</strong></p>
<h2>1. HUD é ergonomia, não decoração</h2>
<p>HUD é o conjunto de botões que a interface coloca sob seus dedos. Um bom HUD coloca cada ação onde o dedo cai sem olhar. Jogador profissional não procura botão: ele sabe onde está, porque o layout foi desenhado para a mão dele, não copiado de uma foto. Pense no cockpit de um avião: pilotos experientes não olham para cada interruptor; o painel foi organizado pela frequência de uso. Seu HUD deve seguir a mesma lógica — ação mais frequente, dedo mais próximo.</p>
<p>Consequência: HUD copiado de pro só serve como ponto de partida. Se a mão dele é maior, o polegar dele é mais longo e o aparelho dele é maior, o layout dele sobre os seus dedos vira obstáculo. Copie a arquitetura (quais funções em quais cantos) e adapte tamanho e posição até o gesto sair sem pensar.</p>
<h2>2. Dois, três e quatro dedos: o que muda no teto de habilidade</h2>
<pre>SETUPS DE DEDOS (arquitetura, não número de botões)
2 dedos (polegares):
  movimento + câmera/tiro se disputam no mesmo dedo
  limitação: não mira, atira e anda ao mesmo tempo com liberdade

3 dedos (+ indicador direito):
  indicador separa mirar/olhadinha do tiro
  bom intermediário: mira enquanto o polegar atira

4 dedos (indicador + polegar de cada lado) — padrão competitivo:
  índice ESQ  = mira / olhadinha (botão de mira separado)
  polegar ESQ = movimento (joystick)
  índice DIR  = tiro
  polegar DIR = pulo, agachar, deitar, ações rápidas</pre>
<p>O salto de 2 para 3 dedos libera a mira independente do tiro. O salto de 3 para 4 dedos libera o pulo e o agachar sem soltar a câmera. Nenhum salto exige talento sobrenatural; exige duas semanas de sessões curtas até o novo dedo parar de disputar espaço. Quem muda para 4 dedos e desiste no terceiro dia concluiu apenas que mudança é desconfortável, não que ela é ruim.</p>
<h2>3. Botão de tiro: tamanho é estratégia</h2>
<pre>TAMANHO DO BOTÃO DE TIRO (percentual da tela)
Regra 2026: entre 35% e 60% da tela
  4 dedos: 35%–45% (sobra espaço para o indicador arrastar)
  3 dedos: 42%–50%
  2 dedos: 50%–60%

Posição: borda inferior, alcançável SEM esticar o polegar.
Teste real: segure o aparelho em posição natural de jogo;
o botão deve cair sob o dedo, não exigir que o dedo vá até ele.</pre>
<p>Botão pequeno demais vira alvo móvel para o dedo; botão grande demais cobre o inimigo e bloqueia o arrasto. O ponto ideal é o maior botão que ainda deixa o indicador deslizar alguns milímetros para o drag sem sair da área de tiro. Ajuste em incrementos pequenos e teste no Clube de Tiro com a arma que mais usa, porque MP40 e sniper pedem controles de dedo diferentes.</p>
<h2>4. Layout de referência e ajustes finos</h2>
<pre>LAYOUT DE REFERÊNCIA (4 dedos)
Canto ESQ:   botão de mira (scope) + olhadinha
Canto DIR:   tiro (grande) + pulo + agachar + deitar
Centro DIR:  recarregar + arma secundária + item de cura
Centro ESQ:  joystick + correr (manter próximo ao polegar)
Topo:        mapa/minimapa livres; mira central desobstruída</pre>
<ul>
<li><strong>Mira rápida (quick scope):</strong> botão de mira separado permite atirar sem abrir luneta — decisivo no close, onde abrir mira custa a vida.</li>
<li><strong>Agachar + deitar acessíveis juntos:</strong> o crouch spam de close exige acesso imediato dos dois, sem varrer a tela com o polegar direito.</li>
<li><strong>Transparência 60%–70%:</strong> você enxerga o cenário através dos botões; botão opaco é parede decorativa.</li>
<li><strong>Joystick:</strong> menor tende a giro mais preciso; maior tende a deslocamento mais rápido. Teste os dois extremos por um dia cada.</li>
<li><strong>Botão de tiro separado da câmera:</strong> em 3–4 dedos, o indicador atira enquanto o polegar arrasta a mira; não coloque os dois no mesmo dedo por economia de espaço.</li>
</ul>
<h3>Presets: um por intenção</h3>
<p>O jogo salva HUD por conta. Crie de dois a três presets com nomes claros — Treino, Rush e Sniper — e teste cada um no Clube de Tiro antes de levá-lo à ranqueada. Rush pede tiro e pulo enormes e olhadinha mínima; sniper pede mira grande e tiro menor; treino pode repetir o layout da ranqueada para não criar memória dupla. Preset que só existe no papel não é preset, é plano.</p>
<pre>ROTINA DE TESTE DE UM PRESET NOVO (20 min)
1. Clube de Tiro: 5 min só de movimento (strafe + pulo)
2. 5 min de drag com a arma principal do preset
3. 5 min de troca de arma + recarga sob pressão (alvos móveis)
4. 5 min de partida de treino: HUD atrapalhou alguma decisão?
Se sim: ajuste UMA posição por vez e repita amanhã.</pre>
<div class="tip">💡 HUD é pessoal: o melhor layout é o que você usa sem pensar. A base competitiva de quatro dedos é ponto de partida universal; tamanho, transparência e exata posição são assinatura da sua mão. Fotografe cada versão boa antes de mexer — HUD perdido por ajuste impaciente é frustração evitável.</div>
<div class="tip">⚠ Anti-ban: HUD é recurso oficial dentro do jogo, com salvar e sincronizar pela conta. O que bane é sobreposição de terceiros que simula toques, clica por você ou lê a tela para atirar. Usar overlay de macro, clicker automático ou app que toca sozinho na posição do botão de tiro viola os termos e arrisca banimento permanente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Mapeie sua mão: segure o aparelho em posição de jogo e marque onde cada dedo toca sem esticar.</li>
<li>Monte um preset de quatro dedos (ou três, se estiver começando) a partir do layout de referência e teste por 20 minutos no Clube de Tiro.</li>
<li>Ajuste o botão de tiro dentro da faixa do seu setup e fotografe a versão aprovada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>HUD é cockpit: ação frequente perto do dedo, sem olhar para a tela.</li>
<li>2 dedos limitam mira e movimento; 3 separam mira do tiro; 4 é o padrão competitivo completo.</li>
<li>Botão de tiro entre 35% e 60% conforme os dedos, alcançável sem esticar o polegar.</li>
<li>Mira rápida separada, agachar/deitar acessíveis e transparência de 60%–70% mudam trocação.</li>
<li>Crie presets Treino, Rush e Sniper e valide no Clube de Tiro antes da ranqueada.</li>
</ul>`,
'ff-5': `<p><strong>Nesta aula, você vai aprender por que apps em segundo plano derrubam seu FPS no meio da luta, o que é o Brevent e como ativá-lo sem root, quais comandos ADB seguros de animação, compilação e cache realmente ajudam, e qual ganho honesto esperar conforme a RAM do seu aparelho.</strong></p>
<h2>1. O problema invisível: segundo plano</h2>
<p>No Android, fechar um app nas recentes não o encerra de verdade. Serviços voltam sozinhos: mensageiro checando mensagens, rede social precarregando o feed, loja acordando para mostrar promoção. Em um celular de 3–4 GB de RAM, cada um desses processos rouba memória do jogo; quando a RAM aperta, o sistema despeja recursos do Free Fire no meio da trocação e precisa recarregá-los — o famoso engasgo exatamente quando você mais precisa de fluidez.</p>
<p>Analogia de cozinha pequena: você não tem fogão fraco, tem dez panelas ao mesmo tempo disputando o fogo. Brevent não compra fogão maior; ele tira as panelas que você não está usando. Por isso o ganho aparece como desaparecimento de travadas, não como FPS máximo maior.</p>
<h2>2. Brevent: o que é e como ativar sem root</h2>
<p>Brevent (<code>me.piebridge.brevent</code>) coloca apps em segundo plano em <strong>standby forçado</strong>: eles não se reiniciam sozinhos até você abri-los de novo. Usa ADB, a ponte oficial de depuração do Android, sem root. Em aparelhos de 3–4 GB com muitos apps, o ganho é real e visível — menos travadas no drop e em trocas com três ou mais inimigos. Em aparelhos de 8 GB ou mais, o ganho tende a quase nulo, porque o Android já gerencia bem a memória. Seja honesto com o diagnóstico antes de instalar qualquer coisa.</p>
<ol>
<li>Opções do Desenvolvedor → <strong>Depuração sem fio</strong> ativada (Android 11 ou superior).</li>
<li>Instale o Brevent da Play Store ou do APK oficial do desenvolvedor.</li>
<li>No Brevent, faça o emparelhamento sem fio do aparelho consigo mesmo, com o código de seis dígitos.</li>
<li>Ative o serviço e coloque na lista de congelamento os ladrões reais: redes sociais, lojas e jogos que você não abre todos os dias.</li>
</ol>
<pre>COMANDO BASE DO BREVENT (referência, via ADB/PC)
adb shell sh /data/data/me.piebridge.brevent/brevent.sh

O QUE ACONTECE NA PRÁTICA
App na lista + você fecha → standby forçado, sem reinício sozinho
App expira no standby    → encerramento total
App fora da lista        → intocado; mensageiro mantém push normal
Você abre o app          → ele simplesmente volta a funcionar</pre>
<h2>3. Otimizações ADB complementares e seguras</h2>
<pre># Animações do sistema a 0.5x (interface mais rápida):
settings put global window_animation_scale 0.5
settings put global transition_animation_scale 0.5
settings put global animator_duration_scale 0.5

# Compilar o Free Fire no modo speed (execução mais rápida):
cmd package compile -m speed com.dts.freefireth
# Free Fire MAX:
cmd package compile -m speed com.dts.freefiremax

# Manter apps em cache sob freezer (menos RAM roubada):
settings put global cached_apps_freezer_enabled enabled

# Reversão completa, se algo ficar estranho:
settings put global window_animation_scale 1
settings put global transition_animation_scale 1
settings put global animator_duration_scale 1
cmd package compile -m default com.dts.freefireth</pre>
<p>Três cuidados de método. Primeiro: <strong>um ajuste por vez</strong> — se aplicar animação, compilação e freezer juntos e algo piorar, você não sabe qual variável culpada. Segundo: comandos ADB exigem reativação após reiniciar o aparelho; comportamento é esperado, não defeito. Terceiro: Brevent não aumenta o FPS máximo, ele impede que o FPS despence nos piores momentos. Quem promete o contrário está vendendo placebo técnico.</p>
<h2>4. Otimize sem ADB primeiro</h2>
<ul>
<li><strong>Modo de jogo / Game Booster:</strong> modo desempenho, bloqueio de notificações e prioridade ao jogo.</li>
<li><strong>Desinstale ou desative</strong> o que você não usa — bloatware parado continua acordando serviços.</li>
<li><strong>Reinicie antes de sessões longas:</strong> limpa RAM acumulada e processos zumbis.</li>
<li><strong>Longe do carregador:</strong> calor gera throttle, e throttle derruba FPS com sete minutos de atraso.</li>
<li><strong>Sem capa</strong> em sessões competitivas: capinha grossa isola o calor onde ele mais faz mal.</li>
<li><strong>Wi-Fi 5GHz ou dados estáveis:</strong> ping baixo e constante vale mais que FPS alto com rede oscilando.</li>
</ul>
<h2>5. Rotina pré-partida de dois minutos</h2>
<pre>CHECKLIST PRÉ-PARTIDA
[ ] Brevent ativo; ladrões de background congelados
[ ] Modo jogo/desempenho ligado; notificações bloqueadas
[ ] Aparelho frio: sem sol, sem carregador, sem capa grossa
[ ] 15 min de Clube de Tiro para aquecer a mira (não o aparelho)
[ ] Uma rede só: 5GHz fixo ou 4G/5G, sem troca automática</pre>
<div class="tip">💡 Meça antes e depois: três partidas no drop mais quente do seu mapa, anotando travadas por partida. Se o problema era background, o Brevent reduz engasgos; se o problema era gráfico pesado ou calor, ele não resolverá — e essa resposta também é diagnóstico útil.</div>
<div class="tip">⚠ Ética e anti-ban: otimização de sistema — Brevent, ADB de animação e compilação, DPI manual — é ajuste legítimo de desempenho do aparelho. Já macros e scripts que automatizam jogada (auto-headshot, gatilho automático, clicker sobre o botão de tiro) violam os termos da Garena e banem a conta. Não use, não compre, não indique. A fronteira é simples: você ajusta o aparelho; quem joga continua sendo você.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Liste os dez apps que mais acordam em segundo plano no seu aparelho e decida quais entram na lista do Brevent.</li>
<li>Ative a depuração sem fio, emparelhe o Brevent e rode as três partidas de medição antes/depois.</li>
<li>Aplique apenas as animações a 0.5x via ADB, jogue uma sessão e compare a sensação de interface.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Fechar nas recentes não encerra serviços: background é o ladrão silencioso de RAM em aparelhos de 3–4 GB.</li>
<li>Brevent força standby sem root via ADB; ganho é real em RAM pequena e quase nulo em 8 GB ou mais.</li>
<li>Comandos seguros: animações 0.5x, package compile speed e cached_apps_freezer_enabled — todos reversíveis.</li>
<li>Brevent estabiliza o FPS mínimo; não inventa FPS máximo que o hardware não tem.</li>
<li>Otimização de sistema é legítima; automação de jogada por terceiros é motivo de banimento.</li>
</ul>`,
'ff-6': `<p><strong>Nesta aula, você vai aprender a anatomia do headshot: a posição inicial da mira, o gesto do drag passo a passo, os tipos de arrasto, o timing do um-tap, quais armas dominam cada distância na meta atual e um plano de treino diário de quinze minutos que cabe em qualquer rotina.</strong></p>
<h2>1. Por que a cabeça é tão difícil — e tão valiosa</h2>
<p>A cabeça do inimigo é poucos pixels na tela do celular, protegida por capacete e em movimento constante. Acertar exige três coisas alinhadas: posição da mira antes do tiro, gesto durante o tiro e leitura do movimento do alvo. O dano multiplicado da cabeça compensa a dificuldade: um tiro bem colocado muda a trocação inteira, especialmente em close, onde a janela de tempo é menor que um piscar.</p>
<p>Analogia de arremesso: o drag é como o follow-through do basquete. Você não mira a bola na cesta e espera; o gesto final acompanha o lançamento. Quem só posiciona a mira e clica está arremessando sem extensão de braço — o tiro sai, mas sem a curva que o levaria ao alvo.</p>
<h2>2. O segredo número um: mira no peito, antes de atirar</h2>
<pre>REGRA DO PEITO PARA CIMA
Mantenha a ponta da mira na altura do PEITO/OMBRO do inimigo
antes de começar a atirar.

Por quê: o drag sobe a mira para a cabeça em 1–2 pixels
de movimento. Se a mira começa no chão ou na cintura,
o arrasto precisa cobrir distância demais → erro.

Treino: aproxime SEM atirar, ajuste a altura, só então dispare.</pre>
<p>Posição inicial é 70% do headshot. Profissionais parecem ter reflexo sobre-humano porque a mira já chega no lugar certo; o gesto final é curto. Se você observa suas mortes e vê a mira começando no chão a cada tiro, o problema não é velocidade de dedo — é altura de partida. Corrija a partida e o drag fica curto, repetível e ensinável à memória muscular.</p>
<h2>3. O drag, passo a passo</h2>
<ol>
<li><strong>Início:</strong> mira no peito, dedo armado sobre o botão de tiro, ainda sem atirar.</li>
<li><strong>Disparo:</strong> atire e suba o dedo em movimento curto e rápido, de dois a três centímetros.</li>
<li><strong>Continuidade:</strong> não trave o gesto; o arrasto acontece durante o spray, não depois dele.</li>
<li><strong>Leitura:</strong> alvo parado pede arrasto reto; alvo correndo pede arrasto na direção dele, somando subida.</li>
</ol>
<pre>TIPOS DE DRAG (não são truques, são geometrias)
Reto vertical:      base — mira sobe em linha até a cabeça
"7" / circular:     alvos que pulam ou quebram lateralmente
Horizontal:         alvos correndo em transversal pura
Double drag:        dois micro-arrastes num spray longo
                    controlado (sobe, estabiliza, sobe de novo)</pre>
<p>Cada geometria responde a um padrão de movimento inimigo. Treinar só o reto vertical produz jogador excelente contra boneco parado e mediano contra gente. A progressão correta é: reto em alvo parado até automatizar, depois "7" contra alvo que pula, depois horizontal contra strafing, por fim composição livre em partida.</p>
<h2>4. Um-tap: timing de armas de tiro único</h2>
<p>Desert Eagle, M1014 e espingardas de perto premiam um tiro só, bem colocado. Aqui, o ritmo vale mais que a velocidade:</p>
<ul>
<li>Treine no Clube de Tiro com alvo parado: um tiro na cabeça, com a mira já posicionada antes do clique.</li>
<li>Respeite a estabilização: atirar no meio do arrasto anterior espalha o padrão; espere a mira assentar.</li>
<li>Ponto Vermelho entre 170 e 185 favorece um-tap rápido; sensi baixa demais transforma o gesto em empurrão.</li>
<li>Entre tiros, reposicione a altura no peito. Um-tap em série é altura inicial repetida, não sorte repetida.</li>
</ul>
<h2>5. Armas por distância e treino diário</h2>
<pre>META POR DISTÂNCIA (referência de escolha, não lei)
Close (&lt;10m):    MP40, UMP, Vector e SMGs de troca rápida
Médio (10–30m):  M4A1, SCAR, AK com mira 2x/3x
Longa (&gt;30m):    AWM, Kar98k, M82B e snipers com 4x
Todas:           muzzle/supressor e empunhadura coerentes
                 com o padrão de recuo da arma principal

PLANO DE 15 MINUTOS POR DIA
1) 5 min — alvo parado: drag reto, mirar 50 cabeças,
   foco total na posição inicial no peito
2) 5 min — alvos móveis: arrasto lateral somado à subida
3) 5 min — troca primária → secundária em close,
   simulando a decisão real de troca</pre>
<div class="tip">💡 Headshot é aproximadamente 40% configuração (sensi e HUD) e 60% repetição consciente. Quinze minutos todos os dias vencem três horas no fim de semana, porque a memória motora consolida no sono entre sessões. Consistência pequena e diária constrói gesto; maratona esporádica só constrói fadiga.</div>
<div class="tip">⚠ Anti-ban: drag é gesto manual do seu dedo sobre o botão de tiro, com sensi ajustada nas opções do jogo — prática legítima e ensinável. O que bane é macro, script, trigger bot ou app de terceiros que execute o arrasto ou dispare por você. Se um produto promete headshot sem treino, ele não está vendendo habilidade: está vendendo risco de banimento com embalagem bonita.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Durante uma semana, faça o plano de 15 minutos e anote diariamente quantos dos 50 drags parados acertaram a cabeça.</li>
<li>Filme (gravação de tela) dez tentativas de um-tap e verifique a altura inicial da mira antes de cada tiro.</li>
<li>Escolha uma geometria por semana — reto, "7", horizontal — e só avance quando ela sair sem pensar.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Headshot combina posição inicial, gesto durante o tiro e leitura do alvo.</li>
<li>A mira começa no peito/ombro: o drag cobre só um ou dois pixels até a cabeça.</li>
<li>Drag reto, em "7", horizontal e double drag respondem a padrões de movimento diferentes.</li>
<li>Um-tap premia estabilização e reposicionamento entre tiros, não clique ansioso.</li>
<li>Quinze minutos diários com registro vencem maratonas ocasionais; macro automática bane, gesto manual não.</li>
</ul>`,
'ff-7': `<p><strong>Nesta aula, você vai aprender movimentação como sistema de defesa: strafe, peek, crouch-jump e giro de 180 graus, como usar cada tipo de cobertura, como rotacionar lendo a zona cedo e como jogar o endgame de top 5 com paciência, contagem de inimigos e granadas.</strong></p>
<h2>1. Movimento é defesa, não enfeite</h2>
<p>Jogador parado é alvo resolvido: o inimigo só precisa alinhar a mira uma vez. Jogador em strafe constante obriga o adversário a recalcular a cada fração de segundo. Essa é a diferença mais barata entre iniciante e jogador médio — não custa sensi nova nem arma nova, custa hábito.</p>
<ul>
<li><strong>Strafe lateral constante em combate:</strong> nunca fique plantado trocando tiro em linha reta; desloque-se entre rajadas.</li>
<li><strong>Peek e retorno:</strong> saia da cobertura atirando por um a dois segundos e volte. Nunca fique exposto conversando com o inimigo no aberto.</li>
<li><strong>Crouch-jump (agachar e pular):</strong> em áreas abertas, alternar altura quebra a linha de mira inimiga e dificulta o headshot dele.</li>
<li><strong>Giro de 180 graus:</strong> treine virar e atirar rápido; Geral alta o bastante acelera a reação sem virar descontrole.</li>
</ul>
<p>Analogia de futebol: atacante que corre em linha reta é marcado fácil; quem muda de direção força o marcador a reagir. Seu strafe é o drible. E como no drible, a chave não é velocidade máxima contínua, é mudança de ritmo: ande, pare, acelere lateralmente no instante do tiro inimigo.</p>
<h2>2. Coberturas: três naturezas, três usos</h2>
<pre>TIPOS DE COBERTURA E O QUE ESPERAR DELAS
Cobertura dura (pedra, concreto):
  abriga o corpo inteiro; faça peek mínimo, exponha só
  o necessário para o tiro e volte
Cobertura mole (árvore, grama alta):
  NÃO confie — tiros atravessam e visão vaza dos dois lados
Cobertura alta (muro):
  agachado com a mira na altura da cabeça do inimigo,
  pronto para subir e atirar no peek dele
Sem cobertura:
  zigue-zague entre disparos; parado no aberto é presente</pre>
<p>Erro clássico de iniciante é tratar árvore como parede. O inimigo atira através dela, você toma dano de um lugar que julgava seguro e conclui que o jogo lagou. Não lagou: você leu mal o material. Cobertura boa é aquela cujo material você conhece; na dúvida, trate cobertura mole como esconderijo visual, nunca como escudo.</p>
<h2>3. Rotação: jogar posicionado antes de lutar</h2>
<ol>
<li><strong>Leia a zona cedo:</strong> a cada fechamento, marque sua rota antes de continuar loteando.</li>
<li><strong>Chegue antes:</strong> posição segura vale mais que posição com loot. Chegar primeiro à altura é metade da luta ganha.</li>
<li><strong>Centre o zone:</strong> bordas são armadilhas — inimigos vêm de todos os lados e sua fuga é uma só.</li>
<li><strong>Conte inimigos pelo som:</strong> abateu alguém? Há teammates por perto? Passos e veículos são seu radar.</li>
</ol>
<pre>SEQUÊNCIA DE ROTAÇÃO (antes de cada fechamento)
1. Próxima zona marca onde? Centro, borda ou altura?
2. Quem provavelmente vem da minha direção atual?
3. Há cobertura no caminho ou só campo aberto?
4. Preciso lutar agora ou só passar pela luta alheia?
Decida a rota em 10 segundos; não improvise correndo.</pre>
<p>Rotação é xadrez com relógio: cada fechamento elimina as casas ruins. Jogador que rotaciona cedo escolhe onde brigar; jogador que rotaciona tarde briga onde a zona escolheu para ele. Em battle royale, tempo é posição disfarçada.</p>
<h2>4. Habilidades, gelo e veículos</h2>
<p>Personagens de velocidade, cura ou escudo — como Chrono e kits de mobilidade da meta — mudam o ritmo da rotação: use velocidade para reposicionar, não apenas para brigar mais rápido. Moto é mobilidade de zona final e fuga; carro serve a rotas longas. Nunca finja de franco-atirador dentro de veículo parado: você vira alvo com endereço fixo. Quanto ao gelo (gloo wall), guarde ao menos dois para o endgame: é cobertura móvel que você carrega no bolso e decide onde plantar.</p>
<h2>5. Endgame: top 5 se joga com paciência</h2>
<pre>CHECKLIST DE ENDGAME (TOP 5)
1. Zona pequena: deite ou agache em posição com
   cobertura de frente, fora de rotas óbvias
2. Conte inimigos: quantos vivos? de onde vem o som?
3. Deixe o inimigo se mover primeiro — quem se move
   é caçado; quem espera, escolhe o tiro
4. Granadas antes da mira em zigue-zague: force a
   cobertura dele a virar problema dele</pre>
<div class="tip">💡 Assista às suas repetições: toda morte vira a pergunta eu estava posicionado ou exposto? Em ranqueada, a grande maioria das mortes é posicionamento, não mira. Revisar três mortes por semana ensina mais que três dias de clique repetido.</div>
<div class="tip">⚠ Anti-ban: movimentação avançada é habilidade manual sobre controles oficiais — strafe, pulo, agachar e giro com o dedo. O que bane é macro de crouch spam perfeito, script de giro automático ou app de terceiros que execute a sequência por você. Treine o dedo; não delegue o dedo a um programa.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Grave três partidas e marque cada morte como posicionamento, mira ou informação (algo que você não sabia).</li>
<li>Treine por uma semana o peek de um a dois segundos com retorno imediato, mesmo contra bots, até virar reflexo.</li>
<li>Jogue cinco partidas rotacionando cedo ao centro da próxima zona e compare sua posição média no endgame.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Movimento constante, peek curto e crouch-jump são defesa ativa contra mira inimiga.</li>
<li>Cobertura dura protege, cobertura mole só esconde; muro alto pede mira na altura da cabeça.</li>
<li>Rotação cedo ao centro da zona transforma tempo em posição e escolhe onde lutar.</li>
<li>Habilidades, gelo e veículos servem à rota tanto quanto ao combate.</li>
<li>No endgame, conte inimigos, deixe o outro se mover primeiro e use granada para quebrar cobertura.</li>
</ul>`,
'ff-8': `<p><strong>Nesta aula, você vai aprender como funciona a ranqueada, do Bronze ao Top 500, qual método realmente sobe patente sem depender de sorte, como progredir personagens, armas e clã em paralelo e como montar a rotina diária de um profissional, incluindo a regra anti-tilt que protege sua temporada.</strong></p>
<h2>1. O sistema de patentes, sem fumaça</h2>
<pre>PROGRESSÃO DE PATENTES
Bronze → Prata → Ouro → Platina → Diamante →
Heroico → Mestre (Grandmaster) → Top 500 (TPS)

Pontuação combina: vitória + abates + sobrevivência
                   + posição final
Duo, Squad e Clash pontuam de forma diferente
Temporada de ~1–2 meses, com reset parcial no início</pre>
<p>O reset parcial é detalhe estratégico: quem termina no Mestre recomeça perto de cima, quem termina no Ouro recomeça mais abaixo. Por isso defender patente no fim da temporada não é vaidade — é capital de partida da próxima. E por isso jogar a última semana tiltado pode custar meses de reconstrução.</p>
<h2>2. O método que sobe patente</h2>
<ol>
<li><strong>Escolha um modo e domine:</strong> especialista vence versátil em ranqueada. Um mapa, um estilo, uma arma-mãe.</li>
<li><strong>Entre aquecido:</strong> nunca caia direto na ranqueada de dedo frio; uma partida de treino ou dez minutos de Clube de Tiro primeiro.</li>
<li><strong>Consistência acima de highlight:</strong> top 5 repetido vale mais que quinze abates seguidos de morte no drop.</li>
<li><strong>Sessões curtas:</strong> três a cinco partidas com pausa; fadiga derruba taxa de vitória mais que inimigo.</li>
<li><strong>Revisão de uma morte por partida:</strong> posicionamento, mira ou informação? Anote uma linha e ajuste um hábito.</li>
</ol>
<p>Analogia de maratona: ranqueada é prova de ritmo, não de arrancada. Quem corre os primeiros quilômetros como se fossem cem metros aprende a lição no quilômetro trinta. Pontos de sobrevivência e posição são o seu ritmo; abate bonito é a torcida na arquibancada.</p>
<h2>3. Progressão paralela: personagens, armas, eventos e clã</h2>
<ul>
<li><strong>Personagens:</strong> priorize kits úteis ao seu estilo — mobilidade e cura antes de qualquer skin.</li>
<li><strong>Armas:</strong> suba a arma-mãe do close e do médio; colecionar todas é vaidade que dilui treino.</li>
<li><strong>Eventos:</strong> login diário e eventos temporais entregam os melhores itens gratuitos do jogo.</li>
<li><strong>Clã ativo:</strong> treino com gente boa, eventos de clã com XP e rede de squad confiável.</li>
</ul>
<pre>ROTINA DIÁRIA DE PRO (formato mínimo viável)
15 min  Clube de Tiro: drag + um-tap + movimentação
3–5     Partidas ranqueadas com foco em consistência
5 min   Revisão das mortes: uma linha por partida
10 min  Foco da semana (ex.: semana do drag em "7")
—       Sono e tela longe antes de dormir:
        a memória motora consolida dormindo</pre>
<h2>4. Tilt: o erro que destrói temporadas</h2>
<p>O padrão é sempre o mesmo: você perde por erro próprio ou lag, joga bravo para recuperar, joga pior porque está bravo, perde mais. A ira cobra juros compostos. Regra prática e inegociável: <strong>duas derrotas seguidas significam pausa de trinta minutos</strong>. Levante, beba água, caminhe. Volte apenas calmo, com a próxima partida tratada como primeira do dia. Jogador de rank alto não é quem nunca perde; é quem interrompe a espiral no segundo degrau.</p>
<h2>5. Metas por temporada</h2>
<pre>PLANEJE A TEMPORADA ANTES DE CLICAR EM JOGAR
Semana 1–2:  base de sensi/HUD + aquecimento diário
Semana 3–4:  volume ranqueado no modo escolhido
Semana 5+:   manutenção de patente + revisão de mortes
Última semana: proteger a patente final (reset parcial)

Meta honesta = patente alcançável com rotina,
não patente de vídeo alheio de jogador full-time.</pre>
<div class="tip">🏆 O caminho para Heroico e Mestre em uma temporada cabe numa frase: um modo, rotina diária, revisão de mortes e tilt controlado. Não é dom raríssimo; é sistema repetível. Você acabou de receber o sistema inteiro — agora ele é rotina ou papel.</div>
<div class="tip">⚠ Anti-ban: subir de patente com macro, mod ou conta comprada não é progressão, é atalho com data de validade. A Garena bane conta, devolve a patente ao zero histórico e pode punir o aparelho. Jogue com sua conta, seus dedos e seu aparelho otimizado; toda patente conquistada assim é sua para sempre.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha seu modo principal da temporada e escreva a meta de patente defensável, não a fantasia.</li>
<li>Adote a rotina diária por sete dias, registrando aquecimento, partidas e uma morte revisada por dia.</li>
<li>Pratique a regra anti-tilt: após duas derrotas, pause trinta minutos e anote se voltou mais lúcido.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Patentes vão de Bronze ao Top 500; reset parcial da temporada premia quem defende a posição final.</li>
<li>Um modo dominado, aquecimento, consistência e sessões curtas sobem patente com método.</li>
<li>Personagens úteis, duas armas-mãe, eventos e clã ativo compõem a progressão paralela.</li>
<li>A rotina pro é curta e diária, com revisão escrita e sono consolidando a memória motora.</li>
<li>Duas derrotas seguidas pedem pausa de trinta minutos: tilt controlado protege a temporada.</li>
</ul>`,
'ot-1': `<p><strong>Nesta aula, você vai aprender como o Android gerencia memória e processos, por que fechar tudo nas recentes é um mito, quais são os quatro ladrões reais de desempenho, quais ferramentas nativas já resolvem metade do problema e por que armazenamento acima de 90% degrada até jogo leve.</strong></p>
<h2>1. Antes de otimizar, entenda o sistema</h2>
<p>Celular não é PC. O Android foi desenhado para aparelhos com pouca RAM, bateria finita e conexão intermitente, então ele gerencia memória de forma agressiva: mantém apps recentes prontos para reabrir rápido e mata o que considera descartável quando falta espaço. Entender essa filosofia explica por que metade das dicas de internet funciona, um quarto é neutra e um quarto é placebo perigoso.</p>
<p>Analogia de biblioteca: a RAM é a mesa do bibliotecário. Manter livros recentes sobre a mesa não é bagunça — é velocidade de atendimento. Fechar tudo é limpar a mesa a cada cliente: você gasta esforço para, logo em seguida, recolocar os mesmos livros. O problema real não é livro na mesa; é gente entrando pela porta dos fundos sem você chamar.</p>
<h2>2. Ciclo de vida de um app Android</h2>
<pre>ESTADOS DE UM APP (simplificado)
Foreground (em uso):        memória garantida, prioridade total
Cached/recentes:            na mesa — pode ser morto a qualquer
                            momento se o jogo pedir espaço
Background services:        música, sync, push, localização
                            rodando devagar sem você usar
Zombie/relaunch:            serviços que reiniciam o app
                            sozinhos após você fechar</pre>
<p>Perceba que o estado perigoso não é o cached — o sistema mata cached sem cerimônia quando o jogo precisa. O perigoso é o background service com CPU acordando: ele disputa ciclos com o jogo em tempo real, gera calor e drena bateria ao mesmo tempo.</p>
<h2>3. O mito de fechar tudo</h2>
<p>Android é feito para manter apps em cache. Fechar tudo manualmente nas recentes não libera nada útil de forma duradoura: o sistema reabre o que precisa e você ainda paga o custo de reabrir depois, com tela fria e dados recarregando. A otimização verdadeira ataca <strong>serviços persistentes</strong> — auto-start, sync em loop, push de apps que você nem abre — e não a lista de recentes.</p>
<h2>4. Os quatro ladrões de desempenho</h2>
<ol>
<li><strong>Auto-start:</strong> apps que iniciam com o sistema ou com qualquer evento (rede social, loja, app de limpeza).</li>
<li><strong>Services persistentes:</strong> sincronização, notificações push e localização em laço contínuo.</li>
<li><strong>Preload agressivo do fabricante:</strong> marcas pré-carregam apps para a abertura parecer rápida, pagando com sua RAM.</li>
<li><strong>Bloatware:</strong> apps de fábrica esquecidos, rodando para sempre em troca de nada.</li>
</ol>
<h2>5. Ferramentas nativas que já resolvem metade</h2>
<ul>
<li><strong>Game Booster / Modo Jogos</strong> (Xiaomi, Samsung, Motorola e outras): modo desempenho, bloqueio de notificações e prioridade de CPU ao jogo.</li>
<li><strong>Otimizar bateria por app:</strong> Configurações → Apps → Bateria → restrinja apps que você não usa em segundo plano.</li>
<li><strong>Permissões de auto-start:</strong> desative para tudo que não for essencial à sua vida imediata.</li>
<li><strong>Armazenamento:</strong> acima de 90% cheio, a memória flash degrada e tudo engasga até em tarefas simples.</li>
</ul>
<pre>AUDITORIA RÁPIDA DE BACKGROUND (5 minutos)
Configurações → Apps → Bateria:
  apps com uso em segundo plano que você não reconhece
Configurações → Apps → Início automático (conforme a marca):
  redes sociais, lojas e limpadores fora da lista essencial
Game Booster: uso de RAM/CPU por app nas últimas horas
Anote os três maiores consumidores antes de desativar qualquer coisa.</pre>
<pre>ARMAZENAMENTO: O VILÃO SILENCIOSO
Flash com mais de 90% ocupado:
  escrita lenta → jogo engasga ao carregar recursos
Mantenha 15%–20% livres:
  → limpeza de cache mensal dos apps pesados
  → fotos e vídeos para nuvem ou computador
  → desinstalar (não só desativar) o que você não usa

DIAGNÓSTICO ANTES DE REMÉDIO
Instale (ou use) um monitor de FPS do Game Booster.
Sem medir FPS e ping, você otimiza no escuro.</pre>
<p>Esse último ponto merece destaque porque separa técnico de palpiteiro: qualquer otimização séria começa com linha de base. Três partidas medidas antes, três depois, mesma rede, mesma temperatura. Sem isso, sensação subjetiva — que melhora com qualquer placebo bem contado — vira método.</p>
<div class="tip">💡 Diagnóstico antes de remediar: meça FPS médio, mínimo e ping por três partidas. Metade do que a internet chama de otimização é placebo, e medir é o antídoto mais barato que existe.</div>
<div class="tip">⚠ Anti-ban e segurança: gerenciar auto-start, bateria e cache nas configurações do Android é legítimo. Já apps de terceiros que prometem acelerar o jogo injetando toque, mostrando hack ou automatizando cliques violam os termos dos jogos e podem banir sua conta. Otimize o sistema pelas configurações oficiais; nunca instale acelerador mágico de origem duvidosa.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Meça FPS e ping em três partidas e anote médias e mínimos antes de mudar qualquer coisa.</li>
<li>Liste auto-start e bateria em segundo plano de todos os apps; desative nos não essenciais.</li>
<li>Libere espaço até ficar com pelo menos 15% livres e repita a medição na mesma rede.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Android mantém recentes em cache por design; fechar tudo é esforço sem ganho duradouro.</li>
<li>O custo real está em serviços de background, auto-start, preload dos fabricantes e bloatware.</li>
<li>Game Booster, bateria por app e permissões de auto-start resolvem parte grande do problema.</li>
<li>Armazenamento acima de 90% degrada a flash e engasga até jogos leves; mantenha 15%–20% livres.</li>
<li>Sem medição de FPS e ping, não há otimização — só palpite.</li>
</ul>`,
'ot-2': `<p><strong>Nesta aula, você vai aprender o guia completo de ADB e Brevent sem root: ativar a depuração com e sem PC, emparelhar o Brevent no Android 11 ou superior, entender o que standby forçado realmente faz e aplicar os comandos seguros de animação, compilação e cache — com a reversão completa.</strong></p>
<h2>1. O que é ADB, em uma frase</h2>
<p>Android Debug Bridge é o canal oficial de depuração que o próprio Android traz de fábrica. Ele permite executar comandos de sistema sem root, com a permissão do fabricante — é a fundação do Brevent e das otimizações avançadas deste curso. Ferramenta poderosa e oficial não é sinônimo de ferramenta para qualquer comando: use apenas comandos documentados, em aparelho próprio, sabendo reverter.</p>
<h2>2. Ativar depuração: dois caminhos</h2>
<pre>COM PC (caminho clássico)
1. Opções do Desenvolvedor: 7 toques no número da build
   em "Sobre o telefone"
2. Depuração USB ativada
3. Conectar o cabo e autorizar a depuração no celular

SEM PC (Android 11+, caminho do Brevent)
1. Opções do Desenvolvedor → Depuração SEM FIO ativada
2. Emparelhar com o código de 6 dígitos exibido
3. O próprio aparelho se autoriza pela rede Wi-Fi</pre>
<p>Analogia de chave de fenda oficial: o fabricante entrega a ferramenta porque técnicos precisam dela. Usar para ajustar animações e congelar background é uso de manutenção. Usar script desconhecido de vídeo aleatório é entregar a chave a estranho — o caminho mais curto para brick, spyware ou aparelho inutilizável.</p>
<h2>3. Brevent: instalação, ativação e efeito real</h2>
<ol>
<li>Instale o Brevent (Play Store: <code>me.piebridge.brevent</code>, app oficial do desenvolvedor piebridge).</li>
<li>Abra e siga o emparelhamento sem fio — sem PC — ou conecte via ADB com cabo.</li>
<li>Ative o serviço; o comando base do servidor é mostrado abaixo.</li>
<li>Adicione à lista de congelamento os ladrões reais: redes sociais, lojas e jogos que você não abre todo dia.</li>
</ol>
<pre>COMANDO BASE DO SERVIDOR
adb shell sh /data/data/me.piebridge.brevent/brevent.sh

SEMÂNTICA DO FREEZE
App na lista + fechado por você:
  → standby forçado; não reinicia sozinho
App expira no standby:
  → encerramento total dos serviços
App fora da lista:
  → intocado; mensageiro escolhido continua com push normal

Você abre o app quando quer: ele só para de roubar
recursos enquanto você não o está usando.</pre>
<h2>4. Comandos ADB de otimização: seguros e reversíveis</h2>
<pre># Animações do sistema a 0.5x (interface mais ágil):
settings put global window_animation_scale 0.5
settings put global transition_animation_scale 0.5
settings put global animator_duration_scale 0.5

# Compilar apps no modo speed (execução otimizada):
cmd package compile -m speed com.dts.freefireth
cmd package compile -m speed com.dts.freefiremax

# Congelar apps em cache (menos RAM roubada):
settings put global cached_apps_freezer_enabled enabled

# Reverter TUDO, se algo der errado:
settings put global window_animation_scale 1
settings put global transition_animation_scale 1
settings put global animator_duration_scale 1
cmd package compile -m default com.dts.freefireth
cmd package compile -m default com.dts.freefiremax</pre>
<h2>5. Limites honestos (para não vender ilusão)</h2>
<ul>
<li>Requer reativação após reiniciar o aparelho: ADB não persiste por reboot sem root — comportamento esperado.</li>
<li>Em aparelhos com 8 GB ou mais de RAM, o ganho do Brevent é pequeno; o problema dele é de aparelhos de 3–4 GB.</li>
<li>Não aumenta o FPS máximo; estabiliza o FPS mínimo — que é onde partidas são decididas.</li>
<li>Cada comando aqui é reversível pelas linhas de reversão acima; se não sabe reverter, não aplique.</li>
</ul>
<div class="tip">🔒 Segurança: ADB dá controle amplo do aparelho. Use somente em aparelho próprio, apenas com comandos documentados como estes, e baixe o Brevent da loja oficial. Nunca rode otimizadores mágicos de vídeo aleatório — é o atalho mais curto para brick ou spyware.</div>
<div class="tip">⚠ Anti-ban: Brevent e ADB de sistema são otimização legítima do aparelho e não tocam no jogo. O limite aparece quando um app de terceiros automatiza jogada dentro do Free Fire — mira automática, clique automático, macro de tiro. Isso viola os termos da Garena e bane a conta. Congele backgrounds, nunca delegue seus dedos.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Ative as Opções do Desenvolvedor e a depuração sem fio; emparelhe o Brevent com código de seis dígitos.</li>
<li>Aplique apenas as animações a 0.5x e compare a fluidez da interface por um dia.</li>
<li>Compile o Free Fire com -m speed, jogue três partidas medidas e depois teste a reversão em um app menos importante.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>ADB é a ponte oficial de depuração do Android: poderosa, sem root, mas exige comandos conhecidos.</li>
<li>Depuração sem fio no Android 11+ elimina o PC no caminho do Brevent.</li>
<li>Brevent força standby de apps listados: eles param de acordar sozinhos, mas abrem normalmente.</li>
<li>Animações 0.5x, compile speed e cached freezer são seguros, graduais e reversíveis.</li>
<li>ADB não persiste após reiniciar; em RAM grande o ganho é pequeno — honestidade técnica primeiro.</li>
</ul>`,
'ot-3': `<p><strong>Nesta aula, você vai aprender por que o celular trava quando esquenta, quais fatores térmicos importam, qual é o protocolo anti-throttle de custo zero, como configurar e monitorar FPS de verdade e por que bateria degradada e economia de energia são inimigos silenciosos da partida.</strong></p>
<h2>1. Throttling: o celular se protegendo de você</h2>
<p>Processador e placa de vídeo atingem um limite térmico de segurança. Ao chegar nele, o sistema reduz clock e voltagem — o chamado throttling — para esfriar antes de danificar o hardware. O efeito prático: o FPS cai exatamente quando a partida esquenta, porque a partida esquentou o aparelho. Em battle royale, a queda no fim de jogo mata mais que inimigo, porque vem acompanhada de atraso de toque e câmera pesada.</p>
<p>Analogia de corredor: ninguém larga a 100% numa maratona. O corpo regula o ritmo para terminar. Seu celular faz o mesmo: começa forte por dez minutos e depois administra. Quem entende isso joga o protocolo inteiro, não apenas o primeiro sprint.</p>
<h2>2. Os cinco fatores térmicos</h2>
<pre>FATORES QUE ACELERAM O THROTTLE
1. Sol direto:        jogar na janela é assar o aparelho
2. Carregando:        calor da carga + calor do jogo = calor dobrado
3. Capa grossa:       isola o dissipador justamente onde ele precisa respirar
4. Ambiente quente:   acima de 30°C, o throttle chega mais cedo
5. Sessão longa:      30+ minutos de jogo = temperatura de regime</pre>
<p>Note que nenhum fator é defeito de fábrica. São condições de uso. Por isso a solução térmica é comportamental antes de ser técnica: ambiente, capa, carregador e pausas decidem mais que qualquer aplicativo.</p>
<h2>3. Protocolo anti-throttle de custo zero</h2>
<ol>
<li><strong>Jogue sem carregador;</strong> se precisar carregar, use cooler externo junto.</li>
<li><strong>Tire a capa</strong> em sessões competitivas; capa é cobertor em aparelho com febre.</li>
<li><strong>Ambiente ventilado:</strong> perto de ventilação, nunca sob sol direto.</li>
<li><strong>Cooler externo Peltier</strong> (faixa de referência R$ 60–150): a melhor otimização física que existe para sessão longa.</li>
<li><strong>Pausas de cinco minutos a cada 40–50 minutos:</strong> a temperatura volta ao normal e você também.</li>
</ol>
<h2>4. Configurar e monitorar FPS como adulto</h2>
<pre>CONFIGURAÇÃO DE REFERÊNCIA
No jogo:     gráfico Suave/Padrão + FPS no máximo disponível
No sistema:  Modo Desempenho do Game Booster ligado
Monitor:     overlay de FPS do próprio booster ou app dedicado

META REAL: FPS MÉDIO ESTÁVEL &gt; FPS máximo instável
45 constantes vencem oscilação de 60 caindo para 30</pre>
<ul>
<li><strong>Aparelho básico:</strong> Suave + FPS máximo disponível, sombras desligadas.</li>
<li><strong>Intermediário:</strong> Padrão + Alto, sombras desligadas, alta resolução só se sustentar.</li>
<li><strong>Topo de linha:</strong> pode testar Ultra somente se sustentar 60 FPS com temperatura sob controle.</li>
</ul>
<p>Regra de ouro competitiva: <strong>fluidez maior que beleza</strong>. Um armário detalhado que custa dez quadros por segundo custa também a trocação que você perde olhando para ele. Gráfico é meio; FPS estável é o fim.</p>
<h2>5. Bateria: o outro lado da moeda térmica</h2>
<pre>REGRAS DE BATERIA PARA JOGAR BEM
Modo economia de energia = CPU lenta = jogo engasgando
  → nunca jogue com economia ligada em sessão competitiva
Jogue entre 20% e 80% de carga:
  → menor pressão térmica e elétrica sobre o aparelho
Bateria degradada (uso intenso por 2+ anos):
  → throttle precoce; troca de R$ 80–200 costuma salvar
    um aparelho que parecia "morto para jogos"</pre>
<div class="tip">💡 Teste dos vinte minutos: rode três partidas seguidas cronometrando o FPS. Se o desempenho cai após a segunda, seu inimigo é térmico — aplique o protocolo antes de culpar o jogo ou a sensi.</div>
<div class="tip">⚠ Anti-ban e segurança térmica: cooler, capa removida e modo desempenho são ajustes físicos e de sistema legítimos. O que não combina com competição justa é app de terceiros que promete FPS infinito injetando código no jogo ou automatizando controles — além de risco de banimento, pode aquecer o aparelho até dano permanente. Performance sustentável é a única que termina a partida.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Faça o teste dos vinte minutos: três partidas medidas, anotando FPS a cada cinco minutos.</li>
<li>Repita com capa removida, sem carregador e longe do sol; compare a curva de queda.</li>
<li>Verifique a saúde da bateria nas configurações e decida se ela entra no orçamento de manutenção.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Throttling é a proteção térmica do aparelho reduzindo clock — e FPS — sob calor.</li>
<li>Sol, carregador, capa, ambiente quente e sessões longas aceleram a queda de desempenho.</li>
<li>O protocolo gratuito é sem carregador, sem capa, ventilação, pausas e cooler externo se o orçamento permitir.</li>
<li>Configure gráfico para FPS estável e monitore médio e mínimo, não pico.</li>
<li>Economize energia fora do jogo; bateria degradada pede troca, não aplicativo milagroso.</li>
</ul>`,
'ot-4': `<p><strong>Nesta aula, você vai aprender a separar ping de FPS, por que Wi-Fi 5GHz com canal único vence rede oscilante, quando dados móveis são melhores, como diagnosticar latência e perda de pacote em três testes e quais configurações do aparelho eliminam picos no meio da partida.</strong></p>
<h2>1. Dois lags diferentes, um só culpado aparente</h2>
<pre>DUAS MEDIDAS QUE O BRASILEIRO CHAMA DE "LAG"
FPS  = quadros por segundo do APARELHO
       → fluidez da imagem e resposta da câmera
Ping = latência da REDE
       → tempo de ida e volta até o servidor do jogo

O ideal competitivo: os dois baixos e, sobretudo, ESTÁVEIS.
Oscilação dói mais que número médio alto.</pre>
<p>Analogia de conversa telefônica com eco: FPS baixo é você falando enrolado; ping alto é a outra pessoa demorando para responder. A conversa quebra das duas formas, mas o remédio é diferente — fonoaudiólogo ou operadora. Confundir os dois faz você formatar o celular por um problema de roteador, erro caro e comum.</p>
<h2>2. Wi-Fi: o ajuste que mais resolve</h2>
<ul>
<li><strong>5GHz sempre que roteador e aparelho suportarem:</strong> menos interferência e latência mais baixa que a faixa de 2.4GHz.</li>
<li><strong>2.4GHz vive lotado:</strong> micro-ondas, Bluetooth e vizinhos disputam a faixa; o ping oscila sozinho.</li>
<li><strong>Perto do roteador:</strong> sinal fraco significa reconexões; reconexão no meio da trocação é teleporte com nome técnico.</li>
<li><strong>Reinicie o roteador uma vez por semana:</strong> a memória dele satura como qualquer computador esquecido.</li>
</ul>
<h2>3. Dados móveis: quando a torre vence o roteador</h2>
<pre>QUANDO O 4G/5G É A MELHOR REDE
Sinal forte (3+ barras) ≈ ou melhor que Wi-Fi lotado
Desative troca automática Wi-Fi ↔ dados:
  o celular alternando de rede no meio da partida
  cria pico de ping garantido
UM CANAL SÓ durante a partida — sem exceções</pre>
<p>O conceito técnico é troca de rota: cada alternância obriga o jogo a renegociar caminho até o servidor, e essa renegociação aparece como congelamento. Escolher a melhor rede antes de entrar e travá-la é otimização de rede de verdade, gratuita e imediata.</p>
<h2>4. Diagnóstico em três testes</h2>
<pre>TESTES DE REDE (meça durante o horário em que você joga)
1. Ping ao roteador: ideal abaixo de 10ms e estável
2. Ping a 8.8.8.8:    abaixo de 50ms no 4G,
                    abaixo de 30ms em fibra boa
3. Perda de pacotes: 0% — qualquer perda vira
                    teleporte e tiro que volta

No terminal (Termux, exemplo):
ping 8.8.8.8</pre>
<p>Diagnóstico bom é repetível: horário, rede e resultado anotados. Se o ping ao roteador já oscila, o problema está dentro de casa; se o roteador está estável e o destino oscila, investigue provedor ou distância ao servidor. Cada salto localizado elimina uma suspeita.</p>
<h2>5. Configurações do aparelho e servidor</h2>
<ul>
<li><strong>Modo avião + Wi-Fi</strong> durante a partida: corta chamadas e notificações que picam o ping.</li>
<li><strong>Desative sincronização automática</strong> de apps pesados enquanto joga.</li>
<li><strong>Prioridade de rede do booster:</strong> alguns Game Boosters reservam banda para o jogo em primeiro plano.</li>
<li><strong>VPN só com motivo:</strong> rota melhor justifica; VPN ruim adiciona de 20 a 80ms de latência sem cerimônia.</li>
<li><strong>Servidor próximo:</strong> no Free Fire, escolha a região mais perto (Brasil). Longe demais soma 30–80ms de base, e nenhum ajuste salva física.</li>
</ul>
<div class="tip">💡 Regra dos três segundos: se o ping oscila mais de 30ms entre picos, o problema é de rede — interferência ou troca de canal — não de aparelho. Resolva a rede antes de formatar o celular ou culpar o jogo.</div>
<div class="tip">⚠ Anti-ban: estabilizar rede com 5GHz, modo avião e booster oficial é legítimo. O que viola os termos é usar VPN ou app de terceiros para mascarar região com vantagem competitiva, falsificar ping ou automatizar conexão dentro do jogo. Jogue no seu servidor, com sua rede, e deixe a latência vir da infraestrutura — não de atalho.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Meça ping ao roteador e a 8.8.8.8 no seu horário de jogo, em Wi-Fi 5GHz e em 2.4GHz, e compare.</li>
<li>Desative a troca automática de rede e jogue duas partidas em canal único, anotando picos.</li>
<li>Reinicie o roteador, repita uma medição e registre se a estabilidade mudou.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>FPS é do aparelho; ping é da rede. Trate cada um com o remédio certo.</li>
<li>Wi-Fi 5GHz perto do roteador, com roteador reiniciado semanalmente, é a base doméstica.</li>
<li>4G/5G forte pode vencer Wi-Fi lotado; o essencial é uma rede só durante a partida.</li>
<li>Ping ao roteador abaixo de 10ms, destino abaixo de 30–50ms e perda zero são as metas de diagnóstico.</li>
<li>Estabilidade vence média: oscilação acima de 30ms é problema de rede, não de hardware.</li>
</ul>`,
'ot-5': `<p><strong>Nesta aula, você vai aprender a rotina semanal de manutenção que mantém qualquer celular rápido por anos: limpeza correta de cache, armazenamento livre, debate honesto sobre atualizações, a lista do que nunca fazer e os sinais claros de que chegou a hora de trocar bateria ou aparelho.</strong></p>
<h2>1. Celular rápido é hábito, não aplicativo</h2>
<p>A tese central desta aula é desconfortável para quem procura botão mágico: não existe app de aceleração que substitua dez minutos semanais de manutenção. O Android degrada por acúmulo — cache inchado, storage cheio, dezenas de serviços acordando, bateria cansada. A rotina abaixo ataca o acúmulo na origem, antes de ele virar sintoma.</p>
<p>Analogia de carro: troca de óleo, calibragem e revisão barata mantêm o motor vivo. Ninguém resolve motor batendo com aditivo vendido em vídeo. Celular é igual: manutenção curta e contínua vence cirurgia dramática e tardia.</p>
<h2>2. Rotina semanal de dez minutos</h2>
<ol>
<li><strong>Cache:</strong> Configurações → Apps → limpe o cache (não os dados) dos apps pesados que você usa.</li>
<li><strong>Armazenamento:</strong> mantenha mais de 15% livres; fotos e vídeos para nuvem ou computador.</li>
<li><strong>Notificações:</strong> desative cinco apps cujas notificações você nunca lê — elas acordam a tela e os serviços.</li>
<li><strong>Reinicie uma vez por semana:</strong> limpa memória acumulada, processos zumbis e vazamentos menores.</li>
</ol>
<pre>CAIXA DE FERRAMENTAS DA ROTINA
Limpeza de cache ≠ apagar dados:
  cache limpo = app rebaixa o desnecessário e segue logado
  dados apagados = app volta ao zero (login, progresso local)
Guarde o "limpar dados" para apps com problema real.</pre>
<h2>3. Atualizações: o debate honesto</h2>
<pre>POLÍTICA SENSATA DE UPDATES
SISTEMA (Android e patches de segurança): ATUALIZE
  correções de segurança e desempenho moram aqui
JOGOS: atualize quando o desenvolvedor pedir
  se um update degradou (relatos coincidentes),
  aguarde o patch de correção em vez de sofrer junto
APPS DE FÁBRICA QUE VOCÊ NÃO USA: não atualize
  atualizar bloatware é alimentar o que você ignora</pre>
<p>Atualizar sistema não é opcional por vaidade: patches de segurança fecham brechas reais, e correções de performance dos fabricantes só chegam por essa porta. Já o medo de atualizar jogo tem fundamento quando a própria comunidade documenta queda após uma versão — nesse caso, esperar o hotfix é inteligência, não superstição.</p>
<h2>4. O que nunca fazer</h2>
<ul>
<li><strong>Limpadores mágicos e aceleradores de RAM:</strong> em geral placebo que consome dados e exibe anúncio.</li>
<li><strong>Task killers agressivos:</strong> o Android já gerencia; matar processo só gasta bateria reabrindo depois.</li>
<li><strong>APK modado de jogo:</strong> banimento e malware com probabilidade próxima de certeza.</li>
<li><strong>Root sem necessidade:</strong> perde garantia, quebra o modelo de segurança e pode travar apps de banco.</li>
<li><strong>Antivírus pagos de cartilha antiga:</strong> no Android moderno, Play Protect atualizado e bom senso bastam para o usuário comum.</li>
</ul>
<h2>5. Quando trocar — bateria, aparelho e backup</h2>
<pre>SINAIS DE QUE O APARELHO CHEGOU AO LIMITE
- FPS máximo cai a cada update do jogo, mesmo otimizado
- Saúde da bateria abaixo de ~70%: troca de R$ 80–200
  costuma devolver vida competitiva inteira
- 2–3 GB de RAM em 2026: jogos atuais não foram feitos para ele
- Sem patches de segurança há mais de 6 meses

Antes de trocar, tente o arsenal barato:
Brevent + ADB + limpeza + cooler
= 1–2 anos extras por R$ 0–150</pre>
<p>E o backup, a parte que ninguém faz antes de precisar: fotos e vídeos para Google Fotos ou computador; WhatsApp com backup automático no Drive; jogos sempre vinculados à conta (Garena, Google), nunca apenas à memória do aparelho. Aparelho otimizado e sem backup é castelo sem porta de emergência: funciona até o dia em que precisa fugir.</p>
<div class="tip">💡 Celular otimizado não é app mágico: é storage livre, auto-start desligado, reinício semanal e bateria saudável. Oitenta por cento do ganho mora aí; Brevent e ADB são o restante, importantes e secundários.</div>
<div class="tip">⚠ Anti-ban e segurança digital: APK modificado, limpador que pede permissão total e root desnecessário são a tríade que derruba conta e aparelho. Baixe jogos da loja oficial, mantenha a conta vinculada e nunca teste "otimizador" que pede para tocar no jogo por você. Manutenção é nas configurações do sistema; automação de jogada continua sendo violação passível de banimento.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Execute a rotina semanal completa hoje e anote quanto espaço livre você recuperou.</li>
<li>Desative notificações de cinco apps ignorados e auto-start dos não essenciais.</li>
<li>Verifique saúde da bateria, último patch de segurança e se o backup está ativo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Manutenção semanal de dez minutos previne o acúmulo que vira lentidão crônica.</li>
<li>Limpe cache, não dados; mantenha mais de 15% de armazenamento livre.</li>
<li>Atualize sistema sempre; em jogo degradado por update, aguarde o patch documentado.</li>
<li>Nunca use limpador mágico, task killer agressivo, APK modado ou root sem necessidade.</li>
<li>Bateria abaixo de 70%, RAM de 2–3 GB e patches vencidos sinalizam troca — backup sempre antes.</li>
</ul>`,
'ot-6': `<p><strong>Nesta aula, você vai executar o projeto final: o setup completo do celular em cinco fases sequenciais — limpeza, sistema, jogo, físico e rede — com comandos ADB reais, checklist imprimível, resultado esperado antes/depois e o plano de manutenção contínua.</strong></p>
<h2>1. A lógica das cinco fases</h2>
<p>Otimizar na ordem errada gera conclusão errada: se você calibra sensi com o aparelho cheio de background e quente, a sensi aprovada nasce contaminada. A sequência abaixo remove primeiro o ruído (limpeza e sistema), depois configura a entrada (jogo), depois elimina o ambiente hostil (físico e rede). É o mesmo raciocínio de um laboratório: limpa a bancada antes de medir qualquer coisa.</p>
<h2>2. Fase 1 — Limpeza (trinta minutos)</h2>
<ol>
<li>Desinstale apps não usados de verdade — não apenas desative.</li>
<li>Libere pelo menos 15% do armazenamento.</li>
<li>Desative auto-start de tudo que não é essencial.</li>
<li>Limpe cache dos apps pesados e reinicie o aparelho.</li>
</ol>
<h2>3. Fase 2 — Sistema (vinte minutos)</h2>
<pre>ANIMAÇÕES E COMPILAÇÃO (comandos reais, reversíveis)
settings put global window_animation_scale 0.5
settings put global transition_animation_scale 0.5
settings put global animator_duration_scale 0.5
cmd package compile -m speed com.dts.freefireth
cmd package compile -m speed com.dts.freefiremax
settings put global cached_apps_freezer_enabled enabled

BREVENT (Android 11+, sem PC)
adb shell sh /data/data/me.piebridge.brevent/brevent.sh
+ lista de freeze: redes sociais, lojas e jogos parados
Reversão: animações para 1 e compile -m default</pre>
<p>Aplique uma variável de cada vez se quiser saber o tamanho do efeito de cada uma; aplique todas se o objetivo é apenas o setup final — mas meça antes e depois das cinco fases, para ter o documento do antes/depois que comprova o método no seu próprio aparelho.</p>
<h2>4. Fase 3 — Jogo (quinze minutos)</h2>
<pre>CONFIGURAÇÃO COMPETITIVA DE JOGO
Gráfico Suave/Padrão + FPS no máximo disponível
Sombras desligadas; alta resolução só sem queda de FPS
Sensi: Ferramentas → Gerador de Sensi (com DPI real)
       + calibração no Clube de Tiro, um controle por vez
HUD: montado no seu padrão de dedos, preset testado
DPI: coerente com a sensi (subiu DPI, baixe a Geral)</pre>
<h2>5. Fases 4 e 5 — Físico e rede</h2>
<pre>FASE FÍSICA (custo zero a ~R$ 150)
- Cooler Peltier se você joga 1h+ seguido
- Sem capa em sessão ranqueada
- Sem carregador durante a partida

FASE REDE (dez minutos)
- 5GHz fixo ou 4G/5G estável: UMA rede só
- Ping medido: abaixo de 50ms e ESTÁVEL
- Modo avião + Wi-Fi na partida
  (ou notificações bloqueadas pelo booster)</pre>
<p>O resultado esperado, medido no mesmo local e horário, tem formato claro: antes, FPS oscilando entre 30 e 60, travadas no drop, ping picando e aparelho quente; depois, FPS estável no máximo sustentável do hardware, trocação sem engasgo, ping consistente, temperatura sob controle e sensi calibrada para o seu dedo. Se alguma fase não mudou nada, ela diagnosticou que aquela fase não era o seu gargalo — informação tão valiosa quanto o ganho.</p>
<h2>Manutenção contínua</h2>
<ul>
<li><strong>Semanal:</strong> limpeza de cache, 15% livre e reinício.</li>
<li><strong>Mensal:</strong> revisar auto-start, apps novos e lista do Brevent.</li>
<li><strong>Por temporada de jogo:</strong> recalibrar sensi, porque updates mudam a meta.</li>
<li><strong>Trimestral:</strong> medir FPS e ping de novo; o aparelho e a rede mudam sem avisar.</li>
</ul>
<pre>REGISTRO DO PROJETO (antes/depois)
Medida          Antes (3 partidas)     Depois (3 partidas)
FPS médio       ____                   ____
FPS mínimo      ____                   ____
Ping médio/max  ____                   ____
Travadas/drop   ____                   ____
Temperatura     ____                   ____</pre>
<div class="tip">🏁 Projeto final: aplique as cinco fases no SEU aparelho e documente o antes/depois com a tabela acima. Esse registro vira o seu padrão para qualquer celular futuro — método transferível, não dica decorada.</div>
<div class="tip">⚠ Anti-ban: todas as cinco fases são ajustes de sistema, de configurações oficiais do jogo ou de ambiente físico — nada toca na jogabilidade por terceiros. O limite é claro: Brevent, ADB documentado, DPI manual, sensi nas opções e HUD oficial são legítimos; macro, mod, clicker automático ou painel de mira violam os termos da Garena e banem a conta. Otimize o aparelho inteiro, jogue sempre você.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Meça a linha de base (três partidas) e preencha a coluna Antes da tabela.</li>
<li>Execute as cinco fases na ordem, uma sessão para cada, sem pular a limpeza.</li>
<li>Repita as três partidas no mesmo horário e rede e feche o documento antes/depois.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>As cinco fases removem ruído antes de calibrar: limpeza, sistema, jogo, físico e rede.</li>
<li>ADB real — animações 0.5x, compile speed, cached freezer e Brevent — é reversível e documentado.</li>
<li>Sensi gerada com DPI real, HUD testado e gráfico para FPS estável completam a fase de jogo.</li>
<li>Cooler, sem capa e sem carregador tratam o térmico; rede única e estável trata o ping.</li>
<li>O antes/depois medido é a prova e o manual de manutenção do seu método.</li>
</ul>`,
'es-1': `<p><strong>Nesta aula, você vai aprender como o ecossistema de esports funciona como indústria, onde você está na pirâmide competitiva, o que separa amador de profissional em rotina, revisão, consistência, time e físico, quais são as funções de um elenco e qual é um plano realista de doze meses até scrims sérios.</strong></p>
<h2>1. Esports é indústria, não passatempo com troféu</h2>
<p>Esportes eletrônicos movimentam bilhões em audiência, direitos de transmissão, patrocínio, salários, bolsas de estudo e carreiras completas fora da arena: treinador, analista, fisioterapeuta, editor e agente. Free Fire, League of Legends, Valorant, Counter-Strike, Fortnite e Mobile Legends têm cenas próprias, ligas próprias e economia própria. Entender essa estrutura muda sua pergunta de eu sou bom? para <strong>em que camada dessa indústria quero competir primeiro?</strong></p>
<p>Analogia do futebol de base: todo craque passou por escolinha, torneio municipal e time amador antes do contrato. Quem pula etapas não é ousado; é invisível. A pirâmide recompensa quem produz evidência repetível — ranking, replay revisado, treino com time — em camadas sucessivas.</p>
<h2>2. A pirâmide competitiva</h2>
<pre>PIRÂMIDE COMPETITIVA (do topo à base)
Topo:    Ligas profissionais (CBLOL, FFPL e equivalentes)
         salário, contrato, patrocínio, transmissão
Meio:    Times amadores sérios
         scrims regulares, coach, playbook, análise
Base:    Torneios abertos online, clãs, comunidades
         Clashs e eventos de plataforma
Você:    rotina de treino + ranking + revisão de partidas

Cada camada exige a prova da anterior.
Não se candidata a scrim séro sem base demonstrável.</pre>
<h2>3. O que separa amador de profissional</h2>
<ol>
<li><strong>Rotina com objetivo:</strong> treino não é jogar muito; é executar o bloco certo para a fraqueza da semana.</li>
<li><strong>Revisão de replays:</strong> assistir às próprias mortes e se criticar com anotação — a parte que ninguém quer fazer e que mais separa níveis.</li>
<li><strong>Consistência sob pressão:</strong> repetir o básico no automático quando o coração acelera, não inventar heroísmo.</li>
<li><strong>Time:</strong> comunicação limpa, funções definidas, playbooks ensaiados em scrim.</li>
<li><strong>Físico e mental:</strong> sono, exercício e controle de tilt. Atleta de esports cuida do corpo porque a profissão é executada com reflexo e atenção.</li>
</ol>
<h2>4. Funções em um elenco</h2>
<pre>POSTOS DE UM TIME COMPETITIVO
IGL (In-Game Leader): estratégia, rotações, chamadas
                      em tempo real — voz que decide
Fragger:              eliminador; agressividade calculada
                      dentro do plano, não solo heroico
Suporte:              utilitários, cura, cobertura e
                      informação para o time respirar
Sniper/especialista:  longa distância, ângulos, picks
Coach (fora do jogo): análise, treino, mental e draft
                      de situações — não grita no ouvido</pre>
<p>Conhecer sua função é conhecer seu limite de decisão: o fragger não redesenha a rotação no meio da partida, e o IGL não abandona a chamada para caçar abate. Times ruins têm cinco capitães; times bons têm papéis claros e um canal de comunicação curto.</p>
<h2>5. O caminho dos torneios e o plano de doze meses</h2>
<ul>
<li><strong>Eventos oficiais e Clashs</strong> da plataforma: entradas gratuitas ou baratas, visibilidade real.</li>
<li><strong>Torneios comunitários</strong> organizados em Discord: porta de entrada para times amadores.</li>
<li><strong>Circuitos oficiais</strong> (FFPL e equivalentes): exigem conta qualificada e nível ranqueado.</li>
<li><strong>Scrims blocks:</strong> treinos fechados contra outros times, combinados nas comunidades.</li>
</ul>
<pre>PLANO REALISTA DE 12 MESES
Meses 1–3:   rotina diária + ranking (meta: Heroico no FF)
             + revisão de 1 morte por partida
Meses 4–6:   clã ativo + torneios comunitários
             + uma função principal definida
Meses 7–12:  scrims regulares com time amador sério
             + coach ou capitão experiente revisando VODs

Atalho honesto não existe; método encurtando
o caminho existe — e é este plano.</pre>
<div class="tip">💡 Trate sua evolução como portfólio: patente, clipes de decisão revisada, histórico em torneios comunitários e referência de capitão valem mais que promessa de talento. Times recrutam evidência, não potencial declarado.</div>
<div class="tip">⚠ Anti-ban e integridade: scrim, torneio oficial e ranking são os únicos atalhos legítimos. Macro, mod, conta comprada, boost de terceiro ou combinação de resultado destroem carreira em uma punição — e banimento em liga costuma ser público. Compita com sua conta, seu aparelho e sua função; reputação limpa é ativo profissional.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Defina sua camada atual na pirâmide e a evidência que falta para a próxima.</li>
<li>Escolha uma função principal e liste três responsabilidades dela que você executará em toda partida.</li>
<li>Monte seu plano de doze meses com metas mensuráveis por trimestre, começando pela rotina.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Esports é indústria com ligas, salários e carreiras de apoio; entenda a camada em que você joga.</li>
<li>A pirâmide exige prova sucessiva: ranking e revisão antes de scrim sério, scrim antes de liga.</li>
<li>Profissionalismo é rotina, revisão, consistência, time e cuidado físico-mental.</li>
<li>Funções claras — IGL, fragger, suporte, sniper e coach — evitam cinco capitães em campo.</li>
<li>O plano de doze meses encadeia base ranqueada, comunidade e scrims, sem atalho de banimento.</li>
</ul>`,
'es-2': `<p><strong>Nesta aula, você vai aprender a carreira paralela de criador de conteúdo em jogos: como escolher plataforma por objetivo, o ciclo de crescimento de vídeos curtos, como construir comunidade em live, quais são os números honestos de monetização e qual é o equipamento mínimo para começar com o que você já tem.</strong></p>
<h2>1. Conteúdo monetiza em paralelo à carreira de jogador</h2>
<p>Você não precisa ser pro para ganhar com conteúdo. Anúncios, assinaturas, doações, parcerias e — a maior fatia quando a audiência amadurece — patrocínio de lojas e marcas do seu nicho compõem uma carreira paralela real. Para muita gente, ela é inclusive a porta para organizações: criadores trazem público, e público atrai time.</p>
<p>Analogia de funil: habilidade de jogo é o produto; conteúdo é a distribuição. Produto excelente sem distribuição fica na prateleira. Distribuição consistente com produto honesto constrói audiência que nenhum highlight isolado constrói.</p>
<h2>2. Plataformas por objetivo, não por moda</h2>
<pre>PLATAFORMAS E SEU PAPEL (use 1 principal + 1 de apoio)
YouTube:  alcance e busca (SEO), vídeo longo + Shorts;
          o algoritmo entrega para não inscritos
TikTok:   crescimento mais rápido em cortes verticais
          de 30–60s com gancho forte no início
Twitch:   comunidade ao vivo, assinaturas e doações;
          programa de afiliados constrói receita recorrente
Kick:     divisão de receita mais generosa ao criador,
          plataforma em crescimento — acompanhe as regras

Regra: 1 canal principal feito toda semana vale
mais que 4 canais abandonados no meio do mês.</pre>
<h2>3. O ciclo de crescimento que funciona</h2>
<ol>
<li><strong>Nicho claro:</strong> sensi e dicas de Free Fire para Android básico vence canal de games genérico, porque promessa específica encontra público específico.</li>
<li><strong>Formato curto com gancho:</strong> Shorts e cortes de 30–60 segundos precisam capturar em três segundos.</li>
<li><strong>Consistência:</strong> três a cinco vídeos por semana ensinam, por volume, o que funciona no seu canal.</li>
<li><strong>Loop de audiência:</strong> o curto leva ao vídeo longo e à live; a live gera os cortes da semana.</li>
<li><strong>Análise de retenção:</strong> retenção maior que visualizações brutas — quem retém, o algoritmo empurra.</li>
</ol>
<pre>MODELO DE PRODUÇÃO SEMANAL (sustentável)
2 lives fixas      → 1 live rende 5–10 cortes aproveitáveis
3–5 vídeos curtos  → gancho nos 3 primeiros segundos,
                     legenda queimada, CTA no final
1 vídeo longo/sem  → tutorial completo do nicho
                     (sensi, HUD, otimização, gameplay)
30 min de análise  → retenção, CTR e comentários:
                     ajuste a próxima pauta por dado</pre>
<h2>4. Live: comunidade antes de número</h2>
<ul>
<li><strong>Horário fixo:</strong> comunidade precisa saber quando te encontrar.</li>
<li><strong>Interação constante:</strong> leia o chat, responda, lembre nomes de quem volta.</li>
<li><strong>Metas visíveis</strong> de seguidores e marcos do canal dão propósito à sessão.</li>
<li><strong>Cortes da live</strong> viram conteúdo da semana inteira: uma transmissão alimenta sete dias.</li>
</ul>
<h2>5. Monetização honesta e equipamento mínimo</h2>
<pre>FAIXAS HONESTAS DE RECEITA (referência, varia com nicho)
0–1 mil seguidores:   R$ 0–100/mês (anúncios mínimos)
1–10 mil:             R$ 100–800/mês (anúncios + subs + parcerias)
10–100 mil:           R$ 800–5.000/mês (publicidades nichadas)
100 mil+:             carreira full-time torna-se possível

Fontes paralelas: treinos pagos, venda de setup de
sensi/HUD, afiliados de periféricos, coaching de iniciantes.

EQUIPAMENTO MÍNIMO PARA COMEÇAR
Vídeo: gravador do próprio celular (1080p60) ou OBS
Áudio: headset com microfone decente — áudio ruim
       espanta mais que vídeo médio
Edição: CapCut (grátis) — cortes, legendas, música
Thumb: Canva (grátis) — rosto, título curto, contraste</pre>
<p>A ordem de investimento é áudio, luz simples e só então câmera melhor. Espectador perdoa imagem mediana; não perdoa voz estourada por uma hora. E a disciplina de análise — trinta minutos olhando retenção e comentários — é o que transforma publicação em aprendizado do canal, não em loteria semanal.</p>
<div class="tip">💡 A conta que mais cresce raramente é a mais talentosa: é a mais consistente. Publique mesmo com três visualizações. O algoritmo recompensa quem não desiste, e cada vídeo é uma aula para o próximo.</div>
<div class="tip">⚠ Anti-ban e direitos: conteúdo sobre jogo é permitido, mas hack, macro, mod ou conta comprada em vídeo destroem monetização e reputação — e podem gerar banimento da conta usada em live. Use apenas gameplay legítimo, respeite direitos autorais de música e imagem, declare publicidade quando houver e nunca ensine trapaça como atalho: patrocinador sério foge de criador tóxico.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha um nicho em uma frase e uma plataforma principal; escreva três pautas dos próximos sete dias.</li>
<li>Produza cinco cortes de 30–60 segundos com gancho nos três primeiros segundos e meça retenção.</li>
<li>Faça uma live de teste em horário fixo e transforme os melhores momentos em conteúdo da semana.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Conteúdo é distribuição da sua habilidade: monetiza em paralelo e atrai times e patrocinadores.</li>
<li>Escolha plataforma por objetivo e sustente um canal principal com consistência semanal.</li>
<li>Nicho específico, gancho de três segundos, cortes e análise de retenção formam o ciclo de crescimento.</li>
<li>Live com horário fixo e interação constrói comunidade que rende cortes para a semana.</li>
<li>Comece com áudio decente e ferramentas gratuitas; receita cresce com audiência nichada e confiança.</li>
</ul>`,
'gd-1': `<p><strong>Nesta aula, você vai aprender o coração de todo jogo — o game loop — com código real em C# e GDScript, por que delta time impede velocidade dependente de FPS, os conceitos de entidade, componente, collider e máquina de estados, como escolher engine e como terminar seu primeiro jogo jogável nesta semana.</strong></p>
<h2>1. O game loop: todo jogo é este ciclo</h2>
<p>De Candy Crush a um título AAA, todo jogo executa a mesma sequência dezenas de vezes por segundo: ler entrada, atualizar o mundo e desenhar o resultado. A 60 FPS, esse ciclo precisa caber em cerca de 16,6 milissegundos. Entender o loop é entender onde cada sistema mora: física e IA na atualização; sprites e câmera na renderização; teclado e toque na entrada.</p>
<pre>PSEUDOCÓDIGO UNIVERSAL DO LOOP
while (jogo_rodando) {
    processar_input();       // teclado, toque, gamepad
    atualizar_mundo(dt);     // física, IA, lógica
                             // dt = duração do frame atual
    renderizar();            // desenhar na tela
}
// 60 FPS = loop completo 60 vezes por segundo</pre>
<pre>UNITY (C#) — O LOOP DENTRO DO MonoBehaviour
using UnityEngine;

public class Jogador : MonoBehaviour
{
    public float velocidade = 5f; // metros por segundo

    void Update()
    {
        float dt = Time.deltaTime;
        float x = Input.GetAxis("Horizontal");
        float y = Input.GetAxis("Vertical");
        transform.position += new Vector3(x, y, 0f)
                            * velocidade * dt;
    }
}</pre>
<pre>GODOT (GDScript) — O MESMO LOOP, OUTRA SINTAXE
extends CharacterBody2D

@export var velocidade: float = 220.0

func _physics_process(delta: float) -&gt; void:
    var entrada := Input.get_vector("esq", "dir", "cima", "baixo")
    velocity = entrada * velocidade
    move_and_slide()</pre>
<h2>2. Delta time: o erro que torna jogo rápido em PC forte</h2>
<pre>ERRADO (depende do FPS da máquina):
posicao += velocidade
// a 120 FPS o objeto anda o dobro do que a 60 FPS

CERTO (independente do FPS):
movimento = velocidade * dt;   // metros por SEGUNDO
posicao += movimento;
// teste: trave o FPS em 30 e em 120 — o nível
// precisa continuar idêntico nos dois casos</pre>
<p>Esse é provavelmente o primeiro bug conceitual de todo iniciante, e o mais barato de evitar: velocidade sempre é distância por tempo, e tempo de frame sempre multiplica. Em engines, <code>Time.deltaTime</code> no Unity e <code>delta</code> no Godot entregam exatamente isso — use nos dois, inclusive para animações procedurais.</p>
<h2>3. Quatro conceitos que organizam qualquer engine</h2>
<ul>
<li><strong>Entidade:</strong> qualquer objeto do jogo — jogador, inimigo, bala — descrito por dados mais comportamento.</li>
<li><strong>Componente:</strong> bloco reutilizável acoplado à entidade: sprite, collider, vida, controlador. Unity industrializou esse padrão como GameObject + Components.</li>
<li><strong>Collider:</strong> forma matemática de colisão (caixa, círculo, cápsula) invisível na tela e decisiva na física.</li>
<li><strong>Sprite/Mesh:</strong> a imagem ou modelo 3D efetivamente renderizado; colisão raramente usa a forma visual exata.</li>
<li><strong>Máquina de estados:</strong> jogador parado, correndo, pulando, atacando — cada estado com regras e transições próprias, sem virar espaguete de condicionais.</li>
</ul>
<h2>4. Escolher engine pelo projeto, não pelo hype</h2>
<pre>ENGINES DE REFERÊNCIA
Unity (C#):       padrão da indústria mobile/indie brasileira,
                  maior mercado de trabalho, ecossistema vasto
Godot (GDScript): grátis e open source, leve, excelente 2D;
                  ótima porta de entrada sem custo
Unreal (C++/BP):  AAA 3D e Blueprint visual;
                  pesado demais para mobile simples
GameMaker:        2D rápido e prototipagem ágil
Motor próprio:    excelente para APRENDER por dentro;
                  publicar nele raramente compensa

Critério prático: o jogo que você quer fazer
cabe melhor em qual ferramenta — e qual você
sustenta por 90 dias seguidos?</pre>
<h2>5. Seu primeiro jogo, nesta semana</h2>
<ol>
<li>Instale Godot ou Unity e crie o projeto com uma cena vazia.</li>
<li>Quadrado-jogador que anda com setas ou WASD (código acima).</li>
<li>Coletáveis em círculo que somam pontos ao encostar.</li>
<li>Inimigo que persegue: mover na direção do jogador a cada frame.</li>
<li>Game over ao tocar o inimigo, com botão de reiniciar.</li>
</ol>
<pre>GODOT — INIMIGO QUE PERSEGUE (IA mínima honesta)
extends CharacterBody2D

@export var velocidade: float = 120.0 # menor que o jogador
var alvo: Node2D

func _physics_process(delta: float) -&gt; void:
    if alvo == null:
        return
    var direcao := (alvo.global_position - global_position).normalized()
    velocity = direcao * velocidade
    move_and_slide()</pre>
<p>Repare na decisão de design escondida no código: velocidade do inimigo menor que a do jogador. Um jogo justo nasce de números comparados, não de dificuldade chutada. Teste furos de equilíbrio já nesta versão mínima: se o jogador não consegue fugir, o problema é aritmético, não de engine.</p>
<div class="tip">💡 Jogo pronto maior que jogo perfeito. Seu primeiro projeto terá bugs e arte de quadrado: termine, publique a versão simples e faça o segundo melhor. Foi assim que todo dev que você admira começou — com um loop rodando e um game over funcionando.</div>
<div class="tip">⚠ Anti-ban conceitual aplicado ao desenvolvimento: jamais distribua seu jogo com cheat embutido, mod de terceiros de jogo alheio ou maquinário de automação vendida como trapaça. Além de violar termos de loja e de leis de direitos autorais, destrói reputação profissional. Desenvolva mecânicas originais, use assets com licença clara e publique pela via oficial das lojas.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente o loop completo: jogador que anda, três coletáveis com pontos e um perseguidor.</li>
<li>Troque o movimento para velocidade/delta e teste o nível travando FPS baixo e alto.</li>
<li>Adicione game over ao encostar no inimigo e um botão de reinício funcional.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Todo jogo roda entrada → atualização → renderização, 60 vezes por segundo a 60 FPS.</li>
<li>Multiplique velocidade por delta time sempre; movimento sem dt depende da máquina do jogador.</li>
<li>Entidade, componente, collider, sprite e máquina de estados organizam qualquer engine.</li>
<li>Unity maximiza mercado mobile; Godot maximiza custo zero e leveza 2D.</li>
<li>Termine o primeiro loop jogável nesta semana e aprenda pelo ciclo completo.</li>
</ul>`,
'gd-2': `<p><strong>Nesta aula, você vai aprender física para jogos com código real, os tipos de colisão e quando otimizar com grades espaciais, o game feel completo — squash, screen shake, partículas e áudio em três camadas — e como câmera com suavização transforma um protótipo correto em um jogo que responde ao jogador.</strong></p>
<h2>1. Física de jogo é física com orçamento de frame</h2>
<p>Engines de jogo não simulam Newton com precisão de laboratório: simulam o suficiente para parecerem convincentes em 16 milissegundos. Gravidade, impulso de pulo, atrito e raycast cobrem a imensa maioria dos jogos 2D e de plataforma, e todos cabem em poucas linhas.</p>
<pre>FÓRMULAS QUE RESOLVEM 90% DO 2D
Gravidade:
  velocidade.y += gravidade * dt;
  posicao.y    += velocidade.y * dt;
Pulo (impulso instantâneo):
  velocidade.y = -forca_pulo;   // sinal conforme o eixo Y da engine
Atrito/deslize:
  velocidade *= 0.9;            // aplicado por frame no chão
Raycast ("existe algo na linha A→B?"):
  tiros, visão do inimigo, chão sob os pés,
  distância até a parede à frente</pre>
<pre>UNITY (C#) — PULO COM GRAVIDADE DA ENGINE
using UnityEngine;

[RequireComponent(typeof(Rigidbody2D))]
public class Personagem : MonoBehaviour
{
    public float forcaPulo = 8f;
    private Rigidbody2D rb;
    private bool noChao;

    void Awake() =&gt; rb = GetComponent&lt;Rigidbody2D&gt;();

    void Update()
    {
        if (Input.GetButtonDown("Jump") &amp;&amp; noChao)
        {
            rb.linearVelocity = new Vector2(rb.linearVelocity.x, forcaPulo);
            noChao = false;
        }
    }
}</pre>
<pre>GODOT (GDScript) — O MESMO PERSONAGEM
extends CharacterBody2D

@export var forca_pulo: float = -320.0
@export var gravidade: float = 980.0

func _physics_process(delta: float) -&gt; void:
    if not is_on_floor():
        velocity.y += gravidade * delta
    if Input.is_action_just_pressed("pular") and is_on_floor():
        velocity.y = forca_pulo
    move_and_slide()</pre>
<h2>2. Colisão: simples primeiro, escalável quando doer</h2>
<ul>
<li><strong>AABB (caixa):</strong> retângulos alinhados — resolve a imensa maioria dos jogos 2D com custo mínimo.</li>
<li><strong>Círculo:</strong> distância centro a centro — perfeito para áreas de efeito, balas e coletáveis.</li>
<li><strong>Pixel-perfect:</strong> sprite exato — jogos retrô em que a silhueta manda; caro e raramente necessário.</li>
<li><strong>Grade espacial / quadtree:</strong> com mil objetos, testar todos contra todos é quadrático; particionar o espaço devolve custo quase linear.</li>
</ul>
<p>A regra de engenharia é medir antes de otimizar: cem objetos em teste par a par são dez mil verificações por frame e nem incomodam. Mil objetos são um milhão — aí a grade espacial deixa de ser elegância e vira sobrevivência.</p>
<h2>3. Game feel: o suco que separa amador de profissional</h2>
<pre>JUICE: TODA AÇÃO MERECE RESPOSTA VISÍVEL
Pulo:        squash and stretch — achata antes de subir,
             estica no ar, achata ao pousar
Dano:        screen shake de 2–3 frames + flash vermelho
             + knockback (empurrão na direção oposta)
Coleta:      partículas + som curto + número flutuante (+10)
Morte:       slow motion de 0,2s ou explosão de partículas
UI:          botão escala para 1,05 no hover/toque

Regra de ouro: se o jogador FAZ algo, o jogo RESPONDE
visivelmente em menos de 100ms.</pre>
<p>Game feel, chamado de <em>juice</em> em inglês, é a camada de retorno imediato que impede o jogo de parecer um PDF animado. O protótipo correto move o quadrado; o protótipo com juice comunica peso, impacto e conquista. A diferença entre os dois é exatamente a diferença entre jogo de aula e jogo que alguém joga duas vezes.</p>
<h2>4. Câmera e screen shake com código</h2>
<pre>UNITY (C#) — CÂMERA QUE SEGUE COM LERP
public Vector3 alvo;
public float suavizacao = 0.1f; // lerp por frame

void LateUpdate()
{
    Vector3 destino = new Vector3(alvo.x, alvo.y, -10f);
    transform.position = Vector3.Lerp(transform.position, destino, suavizacao);
}</pre>
<ul>
<li><strong>Lerp:</strong> a câmera persegue o jogador com atraso amortecido em vez de colar nele; tremida de perseguição some.</li>
<li><strong>Look-ahead:</strong> desloca a câmera levemente na direção do movimento — o jogador enxerga o caminho, não só o passado.</li>
<li><strong>Screen shake por trauma:</strong> shake = trauma ao quadrado, com o trauma decaindo; impacto grande treme forte no início e assenta natural, sem oscilação robótica.</li>
</ul>
<h2>5. Áudio: metade do game feel</h2>
<pre>AS TRÊS CAMADAS DE ÁUDIO DE UM JOGO
1. SFX de ação (tiro, pulo, coleta):
   curtos, variados — 3–4 variações por evento
   para nada soar como robô repetindo loop
2. Feedback de estado:
   vida baixa = batimento cardíaco audível;
   perigo = camada tensa que entra aos poucos
3. Trilha adaptativa:
   camadas que entram e saem com a intensidade
   da cena, em vez de uma música plana para tudo</pre>
<p>Áudio bom também é emergência de acessibilidade: jogadores com som desligado precisam ler o impacto na tela, e jogadores com visão limitada precisam ouvi-lo. As duas camadas se reforçam quando projetadas juntas, não quando uma é improviso sobre a outra.</p>
<div class="tip">💡 Teste do mudo: desligue o som do seu jogo. Se você ainda sente cada ação pelo feedback visual — squash, shake, partículas — o game feel está sólido. Se o jogo vira slides mudos, falta juice, e falta na camada mais barata de adicionar.</div>
<div class="tip">⚠ Anti-ban e integridade técnica: game feel é efeito visual e sonoro sobre mecânicas legítimas. O que viola termos de loja e de jogos de terceiros é distribuir cheat, aimbot ou automação como recurso do seu jogo ou mod de jogo alheio. Juice bom não precisa de trapaça: precisa de timing, contraste e som bem colocado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Adicione squash and stretch ao pulo e à aterrissagem do seu personagem e compare a sensação.</li>
<li>Implemente coleta com partículas, som curto e número flutuante; meça a resposta em menos de 100ms.</li>
<li>Crie o teste do mudo: jogue trinta segundos sem som e liste o que deixou de comunicar.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Física de jogo cobre gravidade, pulo, atrito e raycast com poucas fórmulas aplicadas por delta.</li>
<li>AABB resolve a maioria do 2D; grade espacial só se torna necessária com centenas de objetos.</li>
<li>Game feel é resposta visível em menos de 100ms: squash, shake, flash, partículas e número flutuante.</li>
<li>Câmera com lerp, look-ahead e trauma decaindo elimina tremida e dá peso ao movimento.</li>
<li>Áudio em três camadas — ação, estado e trilha adaptativa — sustenta metade da sensação de impacto.</li>
</ul>`,
'gd-3': `<p><strong>Nesta aula, você vai aprender IA de inimigos do básico ao bom com máquina de estados em código real, pathfinding A* sem mistério, dificuldade dinâmica que mantém o jogador em fluxo e o caminho completo de publicação na Google Play e na App Store, com custos, revisão e checklist pré-lançamento.</strong></p>
<h2>1. IA de inimigos: cinco degraus de comportamento</h2>
<pre>DO SIMPLES AO BOM (cada degrau adiciona decisão)
1. PERSEGUIR: mover na direção do jogador
   (velocidade MENOR que a do jogador!)
2. PATRULHA: waypoints — rota de guarda repetida
3. ESTADO: patrulha → viu o jogador? → persegue
   → perdeu de vista? → volta patrulhando
4. FLANQUEAR: contornar em vez de ir em linha reta
5. FORMAÇÃO: grupo que cerca com papéis definidos
   (bloqueia, ataca, espera a vez)</pre>
<p>O degrau 1 já ensina a lição central: perseguidor na mesma velocidade do jogador é sentença de morte por aritmética. IA boa nasce de desigualdades deliberadas — velocidade, visão, reação — declaradas como constantes de design.</p>
<h2>2. Máquina de estados finita (FSM): o padrão da indústria</h2>
<pre>ESTADOS: IDLE, PATROL, CHASE, ATTACK, FLEE, DEAD
TRANSIÇÕES: IDLE→PATROL (timer) · PATROL→CHASE (vê o jogador)
CHASE→ATTACK (no alcance) · CHASE→PATROL (sumiu por 3s)
ATTACK→COOLDOWN→ATTACK (recuperação entre golpes)
QUALQUER → DEAD      (vida menor ou igual a zero)</pre>
<pre>GODOT (GDScript) — FSM MÍNIMA E LEGÍVEL
extends CharacterBody2D

enum Estado { IDLE, PATROL, CHASE, ATTACK, DEAD }
var estado: Estado = Estado.PATROL
var alvo: Node2D
@export var velocidade: float = 120.0
@export var raio_visao: float = 180.0
@export var alcance_ataque: float = 34.0

func _physics_process(delta: float) -&gt; void:
    match estado:
        Estado.PATROL:
            patrulhar(delta)
            if alvo != null and distancia_ate(alvo) &lt; raio_visao:
                estado = Estado.CHASE
        Estado.CHASE:
            perseguir(delta)
            if distancia_ate(alvo) &lt; alcance_ataque:
                estado = Estado.ATTACK
        Estado.ATTACK:
            atacar(delta)</pre>
<pre>UNITY (C#) — O MESMO PADRÃO, VERSÃO COMPACTA
public enum EstadoInimigo { Idle, Patrulha, Persegue, Ataca, Morto }
public EstadoInimigo estado = EstadoInimigo.Patrulha;
public float raioVisao = 8f, alcanceAtaque = 1.5f, velocidade = 3f;

void Update()
{
    float dist = Vector3.Distance(transform.position, jogador.position);
    if (estado == EstadoInimigo.Patrulha &amp;&amp; dist &lt; raioVisao)
        estado = EstadoInimigo.Persegue;
    else if (estado == EstadoInimigo.Persegue &amp;&amp; dist &lt; alcanceAtaque)
        estado = EstadoInimigo.Ataca;
}</pre>
<h2>3. Pathfinding A*: achar caminho sem atravessar parede</h2>
<p>Com obstáculos, perseguir em linha reta entala o inimigo na primeira quina. O A* pontua cada célula da grade por <strong>custo gasto (g) mais estimativa até o alvo (h)</strong>. As engines entregam o caminho pronto: NavigationMesh na Unity e AStarGrid2D no Godot — seu trabalho é desenhar a grade navegável.</p>
<pre>CONCEITO A* (sem código)
f(célula) = g(célula) + h(célula)
g = custo da origem até a célula · h = estimativa ao alvo
Menor f vence; obstáculo = custo infinito.
Resultado: rota contornando paredes, sem linha reta cega.</pre>
<h2>4. Dificuldade dinâmica: fluxo sem o jogador notar</h2>
<pre>AJUSTE INVISÍVEL PELA PERFORMANCE RECENTE
Derrotas repetidas   → inimigos um pouco mais fracos
Sequência de vitórias → inimigos um pouco mais fortes
Habilidade medida (MMR) → escala dano/vida por faixa

Regra do fluxo: desafio constante mantém o jogador
nem no tédio nem na frustração — os dois extremos
esvaziam a sessão de jogo em minutos.</pre>
<p>Bem feita, é invisível; mal feita, o jogador percebe o mundo se rendendo e perde o respeito pelo desafio. Ajuste em degraus pequenos, com teto e piso: nunca zere a ameaça nem vire parede intransponível.</p>
<h2>5. Publicação: o caminho completo das lojas</h2>
<pre>GOOGLE PLAY (Android)
  Conta de desenvolvedor: US$ 25, pagamento único
  Build assinada (keystore) em formato AAB
  Ficha: ícone, capturas, descrição, política de privacidade
  Revisão: de horas a 7 dias (conteúdo sensível demora mais)

APP STORE (iOS)
  Apple Developer: US$ 99 por ANO
  Build via Mac ou CI em nuvem
  Revisão de 1–7 dias, regras mais rígidas de conteúdo

GRÁTIS NÃO É GRÁTIS: publicar custa a taxa;
o jogo em si pode ser gratuito.
MONETIZAÇÃO (depois do jogo bom):
  anúncios (AdMob), compras no app (IAP), versão premium
  Regra de ouro: jogabilidade primeiro, ganância depois.</pre>
<h2>6. Checklist pré-publicação</h2>
<ul>
<li>Testado em três ou mais aparelhos reais, com resoluções e desempenho diferentes.</li>
<li>Sem crash no fluxo principal: instalação → tutorial → jogatina → game over → reinício.</li>
<li>Tamanho controlado: abaixo de 100 MB no Android, assets comprimidos com critério.</li>
<li>Política de privacidade preenchida se o jogo coleta qualquer dado (LGPD no Brasil, GDPR na Europa).</li>
<li>Classificação indicativa declarada com honestidade, sem estética de um público e conteúdo de outro.</li>
</ul>
<pre>BUILD DE RELEASE (conceito, Unity/Godot)
1. Cenas de release, sem debug  2. Assine com a keystore
   OFICIAL (perdê-la = perder a identidade do app)
3. Gere AAB/iOS e teste em aparelho limpo
4. Console: ficha inteira  5. Teste compra/anúncio
   NA BUILD DA LOJA, não só no editor</pre>
<div class="tip">💡 Publique seu primeiro jogo mesmo simples — o do loop com coletáveis. O ciclo completo (build, assinatura, loja, avaliações, atualização) ensina mais que dez projetos inacabados. O marco eu tenho um jogo na loja muda quem você é como desenvolvedor.</div>
<div class="tip">⚠ Anti-ban e conformidade: loja derruba jogo com cheat, automação de terceiros, política de privacidade falsa ou monetização enganosa — e conta suspensa repete o padrão em todo o catálogo. Publique mecânicas originais, assets licenciados e ficha honesta; a via oficial é a única que constrói carreira em vez de encerrá-la num aviso de remoção.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente a FSM IDLE/PATROL/CHASE/ATTACK no seu perseguidor, com transição por distância e linha de visão.</li>
<li>Ative o pathfinding da engine no seu cenário com obstáculos e observe a rota contornando paredes.</li>
<li>Monte o checklist pré-publicação completo do seu primeiro jogo e gere a primeira build assinada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>IA evolui de perseguir a patrulhar, entrar em estado, flanquear e formar — cada degrau é uma decisão a mais.</li>
<li>Máquina de estados finita organiza o comportamento com transições explícitas e legíveis em C# ou GDScript.</li>
<li>A* soma custo gasto e heurística sobre a grade; use NavigationMesh ou AStarGrid2D da engine.</li>
<li>Dificuldade dinâmica em degraus pequenos mantém fluxo sem o jogador perceber manipulação.</li>
<li>Publique pela via oficial: keystore guardada, AAB, ficha completa, privacidade e revisão das lojas.</li>
</ul>`,
};
