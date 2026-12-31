/* ============ CURSOS: FREE FIRE, OTIMIZAÇÃO MOBILE, ESPORTS, GAMES ============
   Cursos longos e completos — do zero ao avançado.
================================================ */

const COURSES_GAMES = [
{
  id: 'freefire',
  name: 'Free Fire — Do Zero ao Pro',
  icon: '🔥',
  tag: '120 aulas · 240 dias',
  category: 'Games',
  duration: '240 dias',
  desc: 'Curso completo: sensi, DPI, HUD, Brevent/otimização, headshot, movimentação, ranking e mentalidade pro.',
  lessons: [
    {
      id: 'ff-1', title: 'Aula 1 — Introdução: como o Free Fire funciona por dentro', minutes: 20,
      videoSearch: 'free fire guia completo iniciante 2026',
      content: `
<h2>Bem-vindo ao curso mais completo de Free Fire</h2>
<p>Aqui você não vai copiar sensi de YouTuber — vai entender <strong>como o jogo funciona</strong> para criar a SUA configuração. Jogadores que entendem o sistema evoluem; quem copia, estagna.</p>
<h2>O que é o Free Fire (e o MAX)</h2>
<p>Battle royale mobile da Garena: até 50 jogadores, partidas de ~10 min, personagens com habilidades, armas, veiculos e o Zone (a área que fecha). O Free Fire MAX é a versão gráfica pesada — mesmo jogo, mesmos controles, exige mais do aparelho.</p>
<h2>Os 6 controles de sensibilidade (escala 0-200)</h2>
<pre>Geral           → movimento da câmera sem mira (andar, girar)
Ponto Vermelho  → mira aberta (sem luneta) — a mais usada
Mira 2x         → luneta 2x (combate médio)
Mira 4x         → luneta 4x (longa distância)
Mira AWM        → snipers (AWM, Kar98k, M82B)
Olhadinha       → câmera livre (só olha, não mira)</pre>
<div class="tip">💡 Regra de ouro de 2026: NÃO existe sensi mágica. Existe ponto de partida calibrado pro SEU aparelho + ajuste no treino. É exatamente isso que a ferramenta "Gerador de Sensi" (menu Ferramentas) faz por você.</div>
<h2>O ciclo de uma partida</h2>
<ol>
<li><strong>Drop:</strong> escolha de landing (quente = mais XP/risco, frio = mais loot/segurança)</li>
<li><strong>Loot:</strong> arma primária + secundária, colete, capacete, muzzle, mira</li>
<li><strong>Rotacão:</strong> mover-se dentro do zone antecipando o fechamento</li>
<li><strong>Combate:</strong> posicionamento > mira > arma (nessa ordem)</li>
<li><strong>Endgame:</strong> zona pequena — paciência vence agressividade</li>
</ol>
<h2>Mentalidade prog</h2>
<p>Pro players não têm "secrets": eles têm <strong>rotina de treino</strong> (clube de tiro 15 min/dia), revisão de partidas (mortes: por quê?) e consistência. Este curso te dá o sistema; a rotina é sua.</p>
<div class="tip">🎯 Prática da aula: abra o Gerador de Sensi (Ferramentas), gere sua sensi base e anote. Na Aula 2 você vai entender cada número.</div>`
    },
    {
      id: 'ff-2', title: 'Aula 2 — Sensibilidade: a ciência dos 6 controles', minutes: 25,
      videoSearch: 'sensibilidade free fire 2026 como calcular',
      content: `
<h2>O que a sensibilidade REALMENTE faz</h2>
<p>Sensi = quão rápido a mira/câmera responde ao seu dedo. Valor alto = giro rápido (bom para drag headshot e rush); valor baixo = mira estável (bom para sniper e distância).</p>
<h2>Valores de referência 2026 (escala 0-200)</h2>
<pre>Ponto de partida equilibrado (60Hz):
Geral 180 · Ponto Vermelho 170 · 2x 155 · 4x 145 · AWM 95 · Olhadinha 130

Headshot/drag (referência de creators):
Geral 185 · Ponto Vermelho 180 · 2x 160 · 4x 140 · AWM 85 · Olhadinha 120</pre>
<h2>Por que a sensi muda por aparelho</h2>
<p>O que seu dedo sente é a <strong>velocidade efetiva</strong> = DPI × sensi do jogo. O mesmo número em telas/taxas diferentes produz sensações diferentes:</p>
<ul>
<li><strong>Hz da tela (60/90/120):</strong> telas rápidas respondem mais → sensi levemente menor (×0,94-0,97)</li>
<li><strong>DPI do Android:</strong> DPI alto = tela "menor" na escala do toque → sensi menor compensa</li>
<li><strong>Tamanho da tela:</strong> tablet = movimentos maiores → sensi base um pouco maior</li>
</ul>
<h2>Valores por categoria de aparelho (base 60Hz)</h2>
<pre>Android básico (2-3GB RAM):  190 · 185 · 170 · 155 · 105 · 150
Android médio/top + iPhone:  180 · 170 · 155 · 145 ·  95 · 130
Tablet:                      190 · 180 · 160 · 150 · 100 · 135
Emulador PC:                 180 · 170 · 155 · 145 ·  95 · 130</pre>
<h2>Ajustes por estilo de jogo</h2>
<pre>Agressivo (rush/curta):  Geral +8 a +10, Red Dot +6, 2x +4
Sniper (longa):          Geral -12, Red Dot -10, AWM -15, Olhadinha -10
Equilibrado:             base</pre>
<h2>Método de calibração (o que os pros fazem)</h2>
<ol>
<li>Gere a sensi base (Ferramentas → Gerador de Sensi)</li>
<li>Vá ao <strong>Clube de Tiro</strong> (Treinamento) com a arma que mais usa</li>
<li>Alvo parado na cabeça: se a mira PASSA do alvo → baixe 5; se GRUDA no peito → suba 5</li>
<li>Teste alvos se movendo: arraste curto acompanhando — tremeu? sensi alta demais</li>
<li>Um controle por vez. Nunca mude tudo junto (você não saberá o que funcionou)</li>
</ol>
<div class="tip">⚠ Esqueça tabelas antigas "100 em tudo" — a escala mudou para 0-200. E sensi de streamer só funciona se o aparelho dele for parecido com o seu.</div>`
    },
    {
      id: 'ff-3', title: 'Aula 3 — DPI, resolução e taxa de quadros', minutes: 20,
      videoSearch: 'dpi free fire 2026 qual melhor',
      content: `
<h2>DPI: o que é e onde fica</h2>
<p>DPI (dots per inch) no Android = <strong>Menor largura</strong> nas Opções do Desenvolvedor. Muda a escala de TUDO na tela (textos, menus, botões) e a velocidade de resposta ao toque. No iPhone não existe ajuste de DPI.</p>
<pre>DPI típico por aparelho:
Básico:      400-480
Intermediário: 440-560
Top de linha: 560-640
Tablet:      320-400
Emulador:    400-440

Faixa segura geral: 300 a 1200</pre>
<h2>A relação DPI ↔ Sensi</h2>
<p>Subiu o DPI → a mira parece mais rápida → <strong>baixe a sensi Geral</strong> para compensar. A velocidade efetiva (DPI × sensi) é o que importa. O Gerador de Sensi calcula isso automaticamente quando você informa a DPI.</p>
<h2>Resolução e desempenho</h2>
<pre>Resolução menor = mais FPS = mais fluidez:
1280×720 (HD+)  → aparelhos básicos, máximo FPS
1600×720        → intermediários (sweet spot)
2400×1080 (FHD) → top de linha
Nativa          → só se o aparelho sustenta 60+ FPS estáveis</pre>
<p>No Android, a "resolução" do jogo segue a tela; o ajuste fino é via DPI + qualidade gráfica no FF (Suave > Padrão > Ultra).</p>
<h2>FPS: o número que decide partidas</h2>
<ul>
<li><strong>30 FPS:</strong> jogável, mas arrasto de mira sofre em trocação</li>
<li><strong>60 FPS:</strong> padrão competitivo — mira fluida, drag funciona</li>
<li><strong>90/120 FPS:</strong> só com telacompatible + aparelho forte + modo desempenho</li>
</ul>
<h2>Gráficos no Free Fire</h2>
<pre>Regra: FPS estável > gráficos bonitos.
Config competitiva:
  Gráfico: Suave (ou Padrão se o aparelho segura)
  FPS: Alto/Ultra (o máximo disponível)
  Sombreamento: Desligado
  Alta resolução: só se não cair FPS</pre>
<h2>Taxa de amostragem de toque</h2>
<p>Celulares com tela rápida (240Hz+ touch) respondem melhor a arrastos curtos — o "drag headshot" depende disso. Aparelhos básicos têm touch lento: compense com sensi maior e arrasto mais longo.</p>
<div class="tip">🎯 Prática: anote a DPI atual do seu aparelho (Opções do Desenvolvedor → Menor largura), gere a sensi com ela na ferramenta e compare com sua sensi atual. Provavelmente mudará 2-3 controles.</div>`
    },
    {
      id: 'ff-4', title: 'Aula 4 — HUD: botões, layout e dedos', minutes: 18,
      videoSearch: 'hud free fire 4 dedos layout 2026',
      content: `
<h2>O que é HUD</h2>
<p>HUD = layout dos botões na tela. Um bom HUD coloca cada ação onde seu dedo cai SEM olhar. Jogador pro não olha botão — ele sabe onde está.</p>
<h2>Os 3 setups de dedos</h2>
<pre>2 dedos (polegares): iniciante. Limita mira+tiro simultâneos
3 dedos (+indicador direito): mira/olhadinha separadas do tiro
4 dedos (índice+polegar em cada lado): padrão competitivo —
   índice ESQ = mira/olhadinha | polegar ESQ = movimento
   índice DIR = tiro | polegar DIR = pulo/crouch/acoes</pre>
<h2>Botão de tiro: tamanho e posição</h2>
<pre>Regra 2026: botão entre 35% e 60% da tela.
4 dedos: 35-45% (sobra espaço para arrastar)
3 dedos: 42-50%
2 dedos: 50-60%

Posição: borda inferior, alcançável SEM esticar o polegar.
Teste:_segure o celular em posição natural — o botão deve cair no dedo.</pre>
<h2>Layout de referência (4 dedos)</h2>
<pre>Canto ESQ:    botão mira (scope) + olhadinha
Canto DIR:    tiro (grande) + pulo + agachar + deitar
Centro DIR:   recarga + arma secundária + medicine
Centro ESQ:   movimento (joystick) + correr
Topo:         mapa, mini-mapa, mira central</pre>
<h2>Ajustes finos que mudam tudo</h2>
<ul>
<li><strong>Mira rápida (quick scope):</strong> botão de mira separado permite atirar sem abrir luneta (hiper importante no close)</li>
<li><strong>Botão de agachar + deitar juntos:</strong> o "crouch spam" de close exige acesso imediato</li>
<li><strong>Transparência:</strong> botões 60-70% transparentes — você enxerga o cenário através deles</li>
<li><strong>Tamanho do joystick:</strong> pequeno = giro mais preciso; grande = movimento mais rápido</li>
</ul>
<h2>Salve e sincronize</h2>
<p>O FF salva HUD por conta. Crie 2-3 presets (treino, rush, sniper) e teste cada um no Clube de Tiro antes de usar em ranqueada.</p>
<div class="tip">💡 HUD é pessoal — o "melhor layout" é o que VOCÊ usa sem pensar. Copie a base de um pro do seu estilo e adapte tamanho/posição até ficar natural.</div>`
    },
    {
      id: 'ff-5', title: 'Aula 5 — Brevent e otimização Android (FPS estável)', minutes: 22,
      videoSearch: 'brevent free fire otimizar celular fps',
      content: `
<h2>O problema: apps em segundo plano</h2>
<p>No Android, fechar app pelas "recentes" NÃO o encerra de verdade: serviços voltam sozinhos (mensageiro checando, rede social precarregando). Em celular com 3-4GB de RAM, cada app desses rouba memória do jogo → o FF recarrega recursos no meio da luta → <strong>engasgos quando você mais precisa</strong>.</p>
<h2>O que é o Brevent</h2>
<p>Brevent (me.piebridge.brevent) coloca apps em segundo plano em <strong>standby forçado</strong> — eles não reiniciam sozinhos até VOCÊ abrir de novo. Usa ADB (Depuração), sem root.</p>
<h2>Como ativar (sem root, sem PC — Android 11+)</h2>
<ol>
<li>Opções do Desenvolvedor → <strong>Depuração sem fio</strong> (wireless debugging) ATIVADO</li>
<li>Instale o Brevent (Play Store / APK oficial)</li>
<li>No Brevent, pareie o aparelho consigo mesmo (emparelhamento wireless)</li>
<li>Ative: o app fica gerenciando os backgrounds automaticamente</li>
</ol>
<pre>Comando base (via ADB/com PC, referência):
adb shell sh /data/data/me.piebridge.brevent/brevent.sh</pre>
<h2>Ganho REAL (seja honesto consigo mesmo)</h2>
<pre>3-4GB RAM + muitos apps: ganho REAL e visível
  → menos travadas no drop e em trocas com 3+ inimigos
8GB+ RAM: ganho quase NULO (Android já gerencia bem)

Brevent não AUMENTA o FPS máximo —
ele IMPEDE o FPS de despencar nos piores momentos.</pre>
<h2>Otimizações ADB complementares (seguras)</h2>
<pre># Animações do sistema a 0.5x (UI mais rápida):
settings put global window_animation_scale 0.5
settings put global transition_animation_scale 0.5
settings put global animator_duration_scale 0.5

# Compilar o FF no modo speed (execução mais rápida):
cmd package compile -m speed com.dts.freefireth
# (Free Fire MAX: com.dts.freefiremax)

# Limitar processos em cache (menos RAM roubada):
settings put global cached_apps_freezer_enabled enabled</pre>
<h2>Otimizações sem ADB (faça primeiro!)</h2>
<ul>
<li>Game Booster / Modo Jogos do aparelho: modo desempenho + bloqueio de notificações</li>
<li>Desinstalar/desativar apps que você não usa</li>
<li>Reiniciar antes de sessões longas (limpa RAM e cache térmico)</li>
<li>Jogar longe do carregador (calor = throttle = queda de FPS)</li>
<li>Capinha removida em sessões competitivas (temperatura)</li>
<li>Wi-Fi 5GHz ou dados estáveis: ping baixo > FPS alto em trocação</li>
</ul>
<div class="tip">⚖️ Ética e banimento: otimização de sistema (Brevent, ADB, DPI) é ajuste legítimo de desempenho. Já macros/scripts que AUTOMATIZAM jogada (auto-headshot, trigger bot) violam os termos e BANEM a conta. Não use, não compre, não induza ninguém.</div>
<h2>Rotina pré-partida (2 minutos)</h2>
<ol>
<li>Fechar tudo além do FF (Brevent faz isso sozinho)</li>
<li>Modo jogo/desempenho ativado + notificações bloqueadas</li>
<li>Aparelho frio (sem sol/carregador)</li>
<li>15 min de Clube de Tiro para "aquecer" a mira</li>
</ol>`
    },
    {
      id: 'ff-6', title: 'Aula 6 — Headshot: mira, drag e um-tap', minutes: 20,
      videoSearch: 'como dar headshot free fire drag 2026',
      content: `
<h2>Anatomia do headshot</h2>
<p>A cabeça é 1 pixel no seu monitor de celular — acertar exige alinhamento + movimento + timing. O dano da cabeça no FF é multiplicado (capacete reduz, mas o dano "vermelho" sempre dói mais).</p>
<h2>A posição da mira (o segredo nº 1)</h2>
<pre>Regra do "peito para cima":
Mantenha a Mira PONTA-RETO na altura do PEITO/OMBRO
do inimigo antes de atirar.

Por quê? O drag sobe a mira para a cabeça em 1-2 pixels
de movimento. Se a mira começa no chão, o arrasto
precisa cobrir distância demais → erro.</pre>
<h2>O drag (puxada)</h2>
<ol>
<li><strong>Início:</strong> mira no peito, ARMADO (antes de mirar)</li>
<li><strong>Disparo:</strong> atire E suba o dedo em movimento curto e rápido (2-3 cm)</li>
<li><strong>Continuidade:</strong> não trave — o arrasto acontece DURANTE o spray</li>
<li><strong>Leitura:</strong> alvo parado = drag reto; alvo correndo = arraste na direção dele + suba</li>
</ol>
<h2>Tipos de drag</h2>
<pre>Reto vertical:  o básico — mira sobe em linha
"7" / circular:  para alvos que pulam/lado (contorna capinha de movimento)
Horizontale:    alvos correndo em transversal
Double drag:    dois micro-arrastes (spray longo controlado)</pre>
<h2>Um-tap (single fire)</h2>
<p>Armas de um tiro (Desert Eagle, M1014, MP40 de perto): o timing é tudo.</p>
<ul>
<li>Treine no Clube de Tiro: alvo parado → 1 tiro na cabeça, mira JÁ posicionada</li>
<li>Ritmo: não atire antes da mira ESTABILIZAR no alvo (aftertouch)</li>
<li>Sensi de Red Dot alta (170-185) favorece um-tap rápido</li>
</ul>
<h2>Armas por distância (meta 2026)</h2>
<pre>Close (&lt;10m):   MP40, UMP, Vector, Troca de SMG
Médio (10-30m): M4A1, SCAR, AK (com mira 2x/3x)
Longa (&gt;30m):   AWM, Kar98k, M82B, sniper com 4x
Todas:          ponteira (supressor+precisão) e empunhadura</pre>
<h2>Plano de treino (15 min/dia)</h2>
<ol>
<li>5 min: alvo parado, drag reto, 50 cabeças (foco em posição inicial)</li>
<li>5 min: alvos se movendo, arrasto lateral+vertical</li>
<li>5 min: troca rápida arma primária→secundária (close real)</li>
</ol>
<div class="tip">💡 Headshot é 40% config (sensi/HUD), 60% repetição consciente. 15 min TODO dia > 3h no fim de semana. Seu muscle memory precisa de sono entre as sessões.</div>`
    },
    {
      id: 'ff-7', title: 'Aula 7 — Movimentação, cobertura e rotação', minutes: 18,
      videoSearch: 'movimentacao free fire avancada girascop',
      content: `
<h2>Movimento é defesa</h2>
<p>Jogador parado é alvo fácil. O básico que separa iniciante de médio:</p>
<ul>
<li><strong>Nunca pare de se mover em combate</strong> (strafe lateral constante)</li>
<li><strong>Peek e returns:</strong> saia da cobertura atirando 1-2s, volte — nunca "converse" com o inimigo na aberta</li>
<li><strong>Crouch-jump:</strong> agache+eleve em lugares abertos (dificulta headshot inimigo)</li>
<li><strong>Giro 180°:</strong> treine virar e atirar rápido (treino de câmera Geral alto)</li>
</ul>
<h2>Coberturas: tipos e uso</h2>
<pre>Coberta dura (pedra/concreto): abrigue o corpo, espreite (peek) mínimo
Coberta mole (árvore/grama):   NÃO confie — tiro perfura/atravessa
Coberta alta (muro):          agachado + mira na altura da cabeça
Sem coberta:                  mova-se em zigue-zague entre disparos</pre>
<h2>Rotação: o jogo posicionado</h2>
<ol>
<li><strong>Leia o zone cedo:</strong> a cada fechamento, marque sua rota ANTES de lootear</li>
<li><strong>Chegue antes:</strong> posição segura > posição com loot. Ter a alta é meta</li>
<li><strong>Centre o zone:</strong> bordas = armadilha (inimigos de todos os lados)</li>
<li><strong>Conte inimigos:</strong> abateu? Tem teammates por perto? O som (passos/moto) é sua radar</li>
</ol>
<h2>Uso de habilidades e veículos</h2>
<ul>
<li>Personagens: kits de cura/movimento (K, Chrono, A13...) mudam rotação — use velocidade para reposicionar, não só para brigar</li>
<li>Moto: melhor mobilidade no zone final; carro para rotas longas. Nunca seja francotirador em veículo parado</li>
<li>Gloos/medkits: guarde 2 gloos para o endgame (muro temporário = cobertura móvel)</li>
</ul>
<h2>Endgame (top 5)</h2>
<pre>1. Zona pequena: deite-se em posição com cobertura de frente
2. Conte inimigos: quantos vivos? por onde vem o som?
3. Espere o inimigo se MOVER primeiro (quem se move é caçado)
4. Granadas > mira em endgame (força cobertura)</pre>
<div class="tip">💡 Assista suas replays (o FF grava): toda morte = pergunta "eu estava posicionado ou exposto?". 80% das mortes em ranqueada são posicionamento, não mira.</div>`
    },
    {
      id: 'ff-8', title: 'Aula 8 — Ranking, progressão e rotina de pro', minutes: 18,
      videoSearch: 'como subir de patente free fire ranqueada 2026',
      content: `
<h2>O sistema de ranqueada</h2>
<pre>Patentes: Bronze → Prata → Ouro → Platina → Diamante →
          Heroico → Mestre (Grandmaster) → TPS (Top 500)

Pontos: victoria + abates + sobrevivência + posição
Duo/Squad/Clash: cada modo pontua diferente
Temporada: ~1-2 meses — reset parcial no início</pre>
<h2>Como subir de verdade (o método)</h2>
<ol>
<li><strong>Escolha 1 modo</strong> e domine (especialista > versátil em ranqueada)</li>
<li><strong>Jogue sóbrio e aquecido:</strong> nunca entre "dezoito" direto — 1 partida treino primeiro</li>
<li><strong>Consistência > highlights:</strong> top 5 sempre vale mais que 15 abates e morrer dropando</li>
<li><strong>Sessão curta:</strong> 3-5 partidas com pausa — fadiga derruba win rate mais que inimigo</li>
<li><strong>Revisão:</strong> 1 morte por partida analisada (por que? posicionamento? mira? info?)</li>
</ol>
<h2>Progressão paralela</h2>
<ul>
<li><strong>Personagens:</strong> foque nos úteis para seu estilo (kits de mobilidade/cura antes de skins)</li>
<li><strong>Armas:</strong> suba a "arma-mãe" do seu close e do seu médio — não colete todas</li>
<li><strong>Eventos:</strong> login diário + eventos temporais dão os melhores itens grátis</li>
<li><strong>Clã:</strong> clã ativo = treino com gente boa + eventos de clã (XP livre)</li>
</ul>
<h2>A rotina de um pro (copie o sistema)</h2>
<pre>15 min  Clube de Tiro (drag + um-tap + movimentação)
3-5     Partidas ranqueadas (foco em consistência)
5 min   Revisão das mortes (notas no papel/app)
10 min  Treino específico da semana (ex: semana do drag "7")
---     Sono e tela longe antes de dormir (muscle memory consolida)</pre>
<h2>Erro que destrói a progressão</h2>
<p>Tilt: perdeu por culpa propia/lag → jogou "para recuperar" → jogou PIOR → perdeu mais. Regra: <strong>2 derrotas seguidas = pausa de 30 min</strong>. Volta só calmo.</p>
<div class="tip">🏆 O caminho pro Heroico/Mestre em 1 temporada: 1 modo + rotina diária + revisão + tilt controlado. Não é dom — é sistema. E sistema você acabou de receber.</div>`
    }
  ]
},
{
  id: 'otimizacao',
  name: 'Otimização Mobile & Brevent Profissional',
  icon: '⚡',
  tag: '120 aulas · 240 dias',
  category: 'Games',
  duration: '240 dias',
  desc: 'Torne qualquer celular mais rápido: ADB, Brevent, DPI, FPS, térmico, rede e manutenção — sem root e com segurança.',
  lessons: [
    {
      id: 'ot-1', title: 'Aula 1 — Como o Android gerencia memória e processos', minutes: 18,
      videoSearch: 'android como funciona memoria ram gerenciador processos',
      content: `
<h2>Antes de otimizar, entenda</h2>
<p>Celular não é PC: a RAM é gerenciada de forma agressiva pelo Android. Entender isso explica POR QUE cada otimização funciona (ou é placebo).</p>
<h2>O ciclo de vida de um app Android</h2>
<pre>Foreground (em uso)     → memória garantida
Cached (recentes)       → pode ser morto a qualquer momento
Background services     → rods slowly (música, sync, push)
Zombie/relaunch         → apps se reiniciam sozinhos por serviços</pre>
<h2>RAM: o mito do "fechar tudo"</h2>
<p>Android É feito para manter apps em cache — fechar tudo manualmente NÃO libera nada útil (o sistema reabre o que precisa). O problema real: <strong>services em background</strong> que comem CPU/RAM/bateria sem você usar.</p>
<h2>Os 4 ladrões de desempenho</h2>
<ol>
<li><strong>Auto-start:</strong> apps que iniciam sozinhos (redes sociais, lojas, limpeza)</li>
<li><strong>Services persistentes:</strong> sync, push, localização em loop</li>
<li><strong>Preload/agressivo de OEM:</strong> fabricantes pré-carregam apps "para abrir rápido"</li>
<li><strong>Bloatware:</strong> apps de fábrica que rodam para sempre</li>
</ol>
<h2>Ferramentas nativas que já resolvem 50%</h2>
<ul>
<li><strong>Game Booster/Modo Jogos</strong> (Xiaomi, Samsung, Motorola...): performance mode + bloqueio de notificações + prioridade de CPU pro jogo</li>
<li><strong>Adaptar bateria:</strong> Config → Apps → Bateria → otimizar apps que não usa</li>
<li><strong>Permissões de auto-start:</strong> desative para TUDO que não é essencial</li>
<li><strong>Armazenamento:</strong> acima de 90% cheio, tudo trava (flash UFS degrada)</li>
</ul>
<h2>Armazenamento: o vilão silencioso</h2>
<pre>Flash com &gt;90% ocupado: escrita lenta → jogo engasga ao carregar
Mantenha 15-20% livres:
  → cache limpo mensalmente
  → fotos para nuvem/PC
  → desinstale (não só "desative") apps que não usa</pre>
<div class="tip">💡 Diagnóstico antes de remediar: instale um monitor de FPS (ou use o do próprio Game Booster). Sem medir, você otimiza no escuro — e metade do que "otimiza" na internet é placebo.</div>`
    },
    {
      id: 'ot-2', title: 'Aula 2 — ADB e Brevent: o guia completo sem root', minutes: 22,
      videoSearch: 'brevent adb otimizar android sem root guia',
      content: `
<h2>O que é ADB</h2>
<p>Android Debug Bridge: canal oficial de depuração que o Android traz de fábrica. Permite comandos de sistema SEM root. Base do Brevent e das otimizações avançadas.</p>
<h2>Ativar Depuração (2 caminhos)</h2>
<pre>COM PC (clássico):
1. Opções do Desenvolvedor (7 toques na build em "Sobre")
2. Depuração USB → ativar
3. Conectar cable → autorizar no celular

SEM PC (Android 11+, usado pelo Brevent):
1. Opções do Desenvolvedor → Depuração SEM FIO
2. Emparelhar com código de 6 dígitos
3. O próprio aparelho se autoriza via Wi-Fi</pre>
<h2>Brevent: instalação e ativação</h2>
<ol>
<li>Instale o Brevent (Play Store: me.piebridge.brevent — app oficial do dev piebridge)</li>
<li>Abra → siga o emparelhamento wireless (sem PC) ou via ADB com cable</li>
<li>Comando base do servidor:
    adb shell sh /data/data/me.piebridge.brevent/brevent.sh</li>
<li>Adicione apps à lista de "freeze" (os ladrões: redes sociais, lojas, jogos que não joga)</li>
</ol>
<h2>O que o Brevent faz de verdade</h2>
<pre>App na lista + fechado (botão voltar):
  → standby forçado (não reinicia sozinho)
App expira em standby:
  → força encerramento total
App fora da lista:
  → intocado (mensageiro continua push normal)</pre>
<p>Você abre o app normalmente quando quiser — ele só PARA de roubar recursos em background.</p>
<h2>Comandos ADB de otimização (seguros e reversíveis)</h2>
<pre># Animações do sistema 0.5x (UI mais ágil):
settings put global window_animation_scale 0.5
settings put global transition_animation_scale 0.5
settings put global animator_duration_scale 0.5

# Compilar apps no modo speed (execução otimizada):
cmd package compile -m speed com.dts.freefireth
cmd package compile -m speed com.dts.freefiremax

# Congelar apps em cache (menos RAM roubada):
settings put global cached_apps_freezer_enabled enabled

# Reverter TUDO (se algo der errado):
settings put global window_animation_scale 1
settings put global transition_animation_scale 1
settings put global animator_duration_scale 1
cmd package compile -m default com.dts.freefireth</pre>
<h2>Limites honestos</h2>
<ul>
<li>Requer reativação após REINICIAR o aparelho (ADB não persiste reboot sem root)</li>
<li>Em 8GB+ RAM o ganho é pequeno — o problema do Brevent é de aparelhos 3-4GB</li>
<li>Não aumenta FPS máximo; estabiliza FPS mínimo (onde a partida decide)</li>
</ul>
<div class="tip">🔒 Segurança: ADB dá controle total do aparelho. Use APENAS em aparelho próprio, com comandos documentados (como estes). Nunca rode "otimizadores mágicos" de vídeo aleatório — é o caminho mais curto para brick ou spyware.</div>`
    },
    {
      id: 'ot-3', title: 'Aula 3 — FPS, aquecimento e térmico', minutes: 16,
      videoSearch: 'celular esquentando jogos throttle como resolver',
      content: `
<h2>Por que o celular trava quando esquenta</h2>
<p>CPU/GPU atinge limite térmico → o sistema REDUZ a velocidade (throttling) para esfriar → FPS cai exatamente quando você mais precisa. Em battle royale, a queda de FPS no "final de partida quente" mata mais que inimigo.</p>
<h2>Os fatores térmicos</h2>
<pre>1. Sol/direto:      jogar na janela = panela
2. Carregando:      carga gera calor + jogo gera calor = duplo
3. Capa grossa:     isola o dissipador (muitos apps têm "área fria")
4. Ambiente:        30°C+ = throttle mais rápido
5. Sessão longa:    30+ min de jogo = temperatura de regime</pre>
<h2>Protocolo anti-throttle (custo zero)</h2>
<ol>
<li><strong>Jogue sem carregador</strong> (ou com carregador + cooler se for extremo)</li>
<li><strong>Capa fora</strong> em sessões competitivas</li>
<li><strong>Ambiente ventilado:</strong> perto de ventilação, nunca sob sol</li>
<li><strong>Cooler externo (Peltier):</strong> R$ 60-150 — a melhor otimização física que existe</li>
<li><strong>Pausas a cada 40-50 min:</strong> 5 min fora = temperatura volta</li>
</ol>
<h2>FPS: configurar e MONITORAR</h2>
<pre>No jogo:     Gráfico Suave/Padrão + FPS Alto/Ultra
No sistema:  Modo Desempenho (Game Booster)
Monitor:     overlay de FPS do Game Booster ou app dedicado
Meta:        FPS MÉDIO estável &gt; FPS máximo picado
             (10 FPS caindo de 60 a 30 PIOR que 45 constantes)</pre>
<h2>Gráficos vs FPS: a decisão certa</h2>
<table-style>
Regra de ouro competitiva: <strong>fluidez &gt; beleza</strong>.
<ul>
<li>Aparelho básico: Suave + FPS máximo disponível</li>
<li>Intermediário: Padrão + Alto, sombras desligado</li>
<li>Top: pode tentar Ultra se sustentar 60 FPS com temperatura</li>
</ul>
</table-style>
<h2>Bateria: o outro lado da moeda</h2>
<ul>
<li>Modo economia de energia = CPU lenta = jogo travando (NUNCA joga assim)</li>
<li>Jogar com 20-80% de bateria: pressão térmica e elétrica menor</li>
<li>Bateria degradada (&gt;2 anos, muitos ciclos) = throttling precoce → troca custa R$ 80-200 e salva o aparelho</li>
</ul>
<div class="tip">💡 Teste dos 20 minutos: rode 3 partidas seguidas cronometrando FPS (app de monitor). Se o FPS cai depois da 2ª, seu inimigo é térmico — aplique o protocolo acima antes de culpar o jogo.</div>`
    },
    {
      id: 'ot-4', title: 'Aula 4 — Rede: ping, lag e estabilidade', minutes: 14,
      videoSearch: 'diminuir ping free fire wifi 5ghz estabilizar',
      content: `
<h2>Ping vs FPS: os dois lagames</h2>
<pre>FPS  = quadros por segundo (aparelho) → fluidez da imagem
Ping = latência de rede (WiFi/dados) → tempo até o servidor
JACKPOT: os dois baixos e ESTÁVEIS</pre>
<h2>Wi-Fi: o ajuste que mais resolve</h2>
<ul>
<li><strong>5GHz SEMPRE</strong> (se roteador e aparelho suportam): menos interferência, menos latência que 2.4GHz</li>
<li>2.4GHz vive Lotado: micro-ondas, Bluetooth, vizinhos — ping oscila sozinho</li>
<li>Perto do roteador: sinal 2 barras = reconexões = "teleporte" no jogo</li>
<li>Reiniciar roteador 1x/semana: memória dele satura (caixa de lixo)</li>
</ul>
<h2>Dados móveis: quando é melhor</h2>
<pre>4G/5G com bom sinal (3+ barras) ≈ ou &gt; Wi-Fi lotado
Desative "Wi-Fi assistente"/"troca automática de rede"
  → o celular alternando Wi-Fi↔4G no meio da partida = pico de ping
CANAL FIXO: uma rede só, durante a partida</pre>
<h2>Diagnóstico de rede em 3 comandos</h2>
<pre>1. Ping ao roteador:  deve ser &lt; 10ms e estável
2. Ping 8.8.8.8:      &lt; 50ms (4G) / &lt; 30ms (fibra)
3. Teste de perda:    0% packet loss ou o lag "teleporta"

App de teste: Speedtest ou "Ping" no terminal
  (Termux: ping 8.8.8.8)</pre>
<h2>Configurações do aparelho</h2>
<ul>
<li>Modo avião + Wi-Fi durante partida: corta chamadas/notificações que picam o ping</li>
<li>Desative sync automático em jogo (Google, apps)</li>
<li>"Rede dedicada" do jogo (alguns Game Boosters têm modo de prioridade de rede)</li>
<li>VPN: SÓ se o servidor exigir rota melhor — VPN ruim ADICIONA 20-80ms</li>
</ul>
<h2>Servidor e região</h2>
<p>No FF, escolha servidor/região mais próxima (Brasil: LOS/BR). Longe = +30-80ms de base, não tem otimização que salve.</p>
<div class="tip">💡 Regra dos 3 segundos: se seu ping oscila mais que 30ms entre picos, o problema é rede (interferência/troca de rede), não aparelho. Resolva por cima antes de formatar celular.</div>`
    },
    {
      id: 'ot-5', title: 'Aula 5 — Manutenção: limpeza, updates e longevidade', minutes: 14,
      content: `
<h2>Rotina semanal (10 minutos)</h2>
<ol>
<li><strong>Cache:</strong> Config → Apps → limpeza de cache (não dados!) dos apps que usa</li>
<li><strong>Armazenamento:</strong> manter &gt;15% livres (foto/vídeo para nuvem ou PC)</li>
<li><strong>Notificações:</strong> desative 5 apps que NUNCA lê</li>
<li><strong>Reiniciar:</strong> 1x por semana (limpa memória acumulada e processos zumbi)</li>
</ol>
<h2>Atualizações: o debate honesto</h2>
<pre>SISTEMA (Android/patch de segurança): ATUALIZE
  → segurança e correções de desempenho
APP (jogos): atualize se o desenvolvedor pedir
  → mas se um update DEGRADOU (relatos), aguarde o patch
Fábrica (bloatware): não atualize apps de fábrica que você não usa</pre>
<h2>O que NUNCA fazer</h2>
<ul>
<li>❌ "Limpadores mágicos" e apps de "acelerar RAM" (são placebo/predadores de dados)</li>
<li>❌ Task killers agressivos (o Android já gerencia; matar processos gasta BATERIA reabrindo)</li>
<li>❌ APK "modado" de jogo (ban + malware quase garantido)</li>
<li>❌ Root sem necessidade (perde garantia, quebra segurança, banca apps de banco)</li>
<li>❌ Antivírus pagos de playbook — para Android moderno, Play Protect + bom senso bastam</li>
</ul>
<h2>Quando pensar em upgrade</h2>
<pre>Sinais de que o aparelho chegou no limite:
- FPS máximos caem a cada update de jogo
- Bateria &lt; 70% de saúde (troca: R$ 80-200, vale a pena)
- 2-3GB RAM em 2026: jogos modernos não rodam bem
- Sem patches de segurança há 6+ meses

Antes de trocar:Brevent + ADB + limpeza + cooler
= mais 1-2 anos de vida útil por R$ 0-150</pre>
<h2>Backup: a parte que ninguém faz</h2>
<ul>
<li>Fotos/vídeos: Google Fotos ou backup manual p/ PC</li>
<li>WhatsApp: backup no Google Drive (semanal automático)</li>
<li>Jogos: progresso vinculado à conta (Garena/Gmail) — NUNCA jogue só em conta de aparelho</li>
</ul>
<div class="tip">💡 Celular otimizado não é "app mágico" — é rotina: storage livre, auto-start desligado, restart semanal, bateria saudável. 80% do ganho vem daí; o resto é Brevent/ADB.</div>`
    },
    {
      id: 'ot-6', title: 'Aula 6 — Projeto final: o setup completo do celular', minutes: 15,
      content: `
<h2>O checklist definitivo (siga na ordem)</h2>
<h3>Fase 1 — Limpeza (30 min)</h3>
<ol>
<li>Desinstale apps não usados (de verdade, não só desative)</li>
<li>Libere 15%+ do armazenamento</li>
<li>Desative auto-start de tudo que não é essencial</li>
<li>Cache limpo + restart</li>
</ol>
<h3>Fase 2 — Sistema (20 min)</h3>
<ol>
<li>Opções do Desenvolvedor: animações 0.5x (ou via ADB)</li>
<li>Game Booster: modo desempenho + bloqueio de notificações</li>
<li>Compilar jogos no modo speed (comando da Aula 2)</li>
<li>freeze de background: Brevent ativo (Android 11+: wireless)</li>
</ol>
<h3>Fase 3 — Jogo (15 min)</h3>
<ol>
<li>Gráfico Suave/Padrão + FPS máximo</li>
<li>Sensi gerada na ferramenta (Ferramentas → Gerador de Sensi) + calibração no Clube de Tiro</li>
<li>HUD montado no seu padrão de dedos</li>
<li>DPI ajustada (se Android) coerente com a sensi</li>
</ol>
<h3>Fase 4 — Físico (custo zero a R$ 150)</h3>
<ol>
<li>Cooler Peltier (se joga 1h+ seguido)</li>
<li>Sem capa em sessão ranqueada</li>
<li>Sem carregador durante a partida</li>
</ol>
<h3>Fase 5 — Rede (10 min)</h3>
<ol>
<li>5GHz fixo ou 4G/5G estável (uma rede só)</li>
<li>Ping testado: &lt;50ms estável</li>
<li>Modo avião + Wi-Fi durante partida (ou notificações bloqueadas)</li>
</ol>
<h2>Resultado esperado</h2>
<pre>Antes:  FPS oscilando 30-60, travadas no drop,
        ping picando, celular quente, sensações de "lag"
Depois: FPS estável no máximo do aparelho,
        sem travadas em trocas, ping consistente,
        temperatura controlada, sensi calibrada</pre>
<h2>Manutenção contínua</h2>
<ul>
<li>Semanal: limpeza + restart</li>
<li>Mensal: revisar auto-start e apps novos</li>
<li>Por temporada de jogo: recalibrar sensi (updates mudam a meta)</li>
</ul>
<div class="tip">🏁 Projeto final: aplique as 5 fases no SEU aparelho e meça (FPS + ping antes/depois). O antes/depois documentado é a prova de que o método funciona — e vira seu padrão para qualquer celular.</div>`
    }
  ]
},
{
  id: 'esports',
  name: 'Esportes Eletrônicos',
  icon: '🏆',
  tag: '120 aulas · 240 dias',
  category: 'Games',
  duration: '240 dias',
  desc: 'Carreira competitiva: treinos, times, torneios, streaming e o ecossistema de esports.',
  lessons: [
    {
      id: 'es-1', title: 'Aula 1 — O ecossistema de esports', minutes: 15,
      videoSearch: 'como ser profissional esports carreira',
      content: `
<h2>Esports é indústria</h2>
<p>Bilhões em audiência, ligas profissionais, salários, bolsas de estudo e carreiras completas — não é só "jogar muito". Free Fire, LoL, Valorant, CS, Fortnite, Mobile Legends: cada um com sua cena.</p>
<h2>A pirâmide competitiva</h2>
<pre>Topo:    ligas profissionais (CBLOL, FFPL, etc) — salário + contrato
         times amadores sérios (scrim × scrim, coach)
Base:    torneios abertos (online), comunidades, clashes
       você: rotina de treino + ranking + revisão</pre>
<h2>O que separa amador de pro</h2>
<ol>
<li><strong>Rotina:</strong> treino com objetivo (não "jogar muito")</li>
<li><strong>Revisão:</strong> assistir replays e se criticar (a parte que ninguém quer fazer)</li>
<li><strong>Consistência:</strong> execução no automático sob pressão</li>
<li><strong>Time:</strong> comunicação, funções definidas, playbooks</li>
<li><strong>Físico/mental:</strong> sono, exercício, tilt control — atleta de esports cuida do corpo</li>
</ol>
<h2>Funções em times</h2>
<pre>IGL (In-Game Leader):   estratégia, rotações, chamadas
Fragger:                o eliminador, agressividade calculada
Support:                utilitários, cura, cobertura
Sniper/ESPC:            longa distância, info
Coach (treinador):      fora do jogo — análise, treino, mental</pre>
<h2>Torneios: o caminho</h2>
<ul>
<li>Clash oficiais e eventos da plataforma (entradas grátis/baratas)</li>
<li>Torneios comunitários (Discord) — porteira para times</li>
<li>Circuitos oficiais (FFPL, etc) — exigem conta + nível ranqueado</li>
<li>Scrim blocks: treinos contra outros times (rede Discord de comunidades)</li>
</ul>
<div class="tip">💡 Plano realista de 12 meses: 3 meses de rotina+rank (Heroico), 3 meses em clã/torreios comunitários, 6 meses em scrim/times amadores. Sem atalho — com método.</div>`
    },
    {
      id: 'es-2', title: 'Aula 2 — Streaming, conteúdo e monetização', minutes: 15,
      videoSearch: 'como crescer na twitch youtube jogos brasil',
      content: `
<h2>Carreira paralela: criar conteúdo</h2>
<p>Mesmo sem ser pro, conteúdo monetiza: ads, subscrições, doações, parcerias e — o maior — <strong>patrocínio de lojas/produ</strong> que busca criadores do seu nicho.</p>
<h2>Plataformas</h2>
<pre>YouTube:  melhor alcance/SEO, vídeo longo + Shorts
          (algoritmo entrega para não-inscritos)
TikTok:   crescimento mais rápido, cortes verticais
Twitch:   comunidade ao vivo, subs/doações, afiliados
Kick:     split mais generoso, em crescimento</pre>
<h2>O ciclo de crescimento (YouTube/TikTok)</h2>
<ol>
<li><strong>Nicho claro:</strong> "sensi e tips de FF para Android básico" > "canal de games"</li>
<li><strong>Formato:</strong> Shorts/cortes 30-60s com gancho nos 3 primeiros segundos</li>
<li><strong>Consistência:</strong> 3-5 vídeos/semana (quantidade ensina o que funciona)</li>
<li><strong>CTA:</strong> leve para o vídeo longo/canal (loop de audiência)</li>
<li><strong>Análise:</strong> retenção &gt; views (retém = algoritmo empurra)</li>
</ol>
<h2>Live: construindo comunidade</h2>
<ul>
<li>Horário fixo (comunidade sabe quando te achar)</li>
<li>Interação constante: leia o chat, responda, lembre dos nomes</li>
<li>Metas de canal visíveis (subs, follows) dão propósito à live</li>
<li>Cortes da live = conteúdo para a semana (1 live → 5-10 shorts)</li>
</ul>
<h2>Monetização real (números honestos)</h2>
<pre>0-1k seguidores:    R$ 0-100/mês (ads mínimo)
1k-10k:             R$ 100-800/mês (ads + subs + parcerias pequenas)
10k-100k:           R$ 800-5.000/mês (publis nichadas)
100k+:              carreira full-time possível

Alternativas:      clã/treinos pagos, venda de sensi/HUD setup,
                   afiliados de periféricos, coach de iniciantes</pre>
<h2>Equipamento mínimo (comece com o que tem)</h2>
<ul>
<li>Gravar gameplay: app de gravação do próprio celular (1080p60) ou OBS + emulador</li>
<li>Áudio: headset com microfone decente (áudio ruim espanta mais que vídeo médio)</li>
<li>Edição: CapCut (grátis) — cortes, legendas, música</li>
<li>Thumbnails: Canva (grátis)</li>
</ul>
<div class="tip">💡 A conta que mais cresce não é a mais talentosa — é a mais CONSISTENTE. Publique mesmo com 3 views. O algoritmo recompensa quem não desiste, e cada vídeo é aula para o próximo.</div>`
    }
  ]
},
{
  id: 'gamedev',
  name: 'Desenvolvimento de Jogos',
  icon: '🎮',
  tag: '120 aulas · 240 dias',
  category: 'Games',
  duration: '240 dias',
  desc: 'Game loops, engines (Unity/Godot), física, IA de inimigos e publicação nas lojas.',
  lessons: [
    {
      id: 'gd-1', title: 'Aula 1 — Game loop e fundamentos', minutes: 16,
      videoSearch: 'game development fundamentals game loop',
      content: `
<h2>O game loop: o coração de todo jogo</h2>
<pre>while (jogo_rodando) {
    processar_input();      // teclado, toque, gamepad
    atualizar_mundo(dt);    // física, IA, lógica (dt = tempo do frame)
    renderizar();           // desenhar na tela
}
// 60 FPS = loop 60x por segundo (16,6ms por frame)</pre>
<p>Todo jogo — de Candy Crush a GTA — é esse loop com camadas em cima.</p>
<h2>Delta time (dt): por que jogos não podem "ir mais rápido em PC forte"</h2>
<pre>movimento = velocidade * dt;  // metros por SEGUNDO
// err: posição += velocidade (depende do FPS!)
// certo: posição += velocidade * dt (independe do FPS)</pre>
<h2>Conceitos fundamentais</h2>
<ul>
<li><strong>Entidade:</strong> qualquer objeto do jogo (player, inimigo, bala) — dados + comportamento</li>
<li><strong>Componente:</strong> bloco reutilizável de comportamento (sprite, collider, vida)</li>
<li><strong>Collider:</strong> forma matemática de colisão (caixa, círculo, polígono)</li>
<li><strong>Sprite/Mesh:</strong> a imagem/modelo renderizado</li>
<li><strong>State machine:</strong> player em estados (parado, correndo, pulando, atacando) — cada um com regras</li>
</ul>
<h2>Engine: escolher uma</h2>
<pre>Unity (C#):      padrão da indústria mobile/indie, maior mercado de trabalho
Godot (GDScript): grátis, open source, leve, ótimo para 2D e começar
Unreal (C++/BP):AAA 3D, Blueprint visual, pesado para mobile
GameMaker:       2D rápido, prototipagem
Motor próprio:   só para APRENDER (não para publicar)</pre>
<h2>Seu primeiro jogo (nesta semana)</h2>
<ol>
<li>Instale Godot ou Unity</li>
<li>Cene: player (quadrado) que anda com setas/WASD</li>
<li>Coletáveis (círculos) que somam pontos</li>
<li>Inimigo que persegue (IA simples: mover na direção do player)</li>
<li>Game over quando encosta</li>
</ol>
<div class="tip">💡 Jogo pronto > jogo perfeito. Seu primeiro projeto terá bugs — publique (inclusive para ninguém) e faça o segundo melhor. É assim todo mundo começou.</div>`
    },
    {
      id: 'gd-2', title: 'Aula 2 — Física, colisão e game feel', minutes: 16,
      videoSearch: 'game feel juice effect design',
      content: `
<h2>Física para jogos</h2>
<pre>Gravidade:     posicao.y += velocidade.y * dt; velocidade.y += gravidade * dt;
Pulo:          velocidade.y = -forca_pulo (impulso instantâneo)
Atrito:        velocidade *= 0.9 (por frame) — deslize natural
Raycast:       "existe algo na linha X→Y?" — tiros, visão, chão</pre>
<h2>Colisões</h2>
<ul>
<li><strong>AABB (caixa):</strong> retângulos — o 90% dos jogos 2D</li>
<li><strong>Círculo:</strong> distâncias — áreas de efeito, bullets</li>
<li><strong>Pixel-perfect:</strong> sprite exato (jogos retrô)</li>
<li><strong>Spatial hashing/quadtree:</strong> com 1000+ objetos, não teste todos contra todos (O(n²) → O(n))</li>
</ul>
<h2>Game feel: o "suco" (juice) que separa amador de pro</h2>
<pre>Toda ação merece feedback:
- Pulo: squash & stretch (achatam antes de subir)
- Dano: screen shake 2-3 frames + flash vermelho + knockback
- Coleta: partículas + som + número flutuante (+10!)
- Morte: slow motion de 0.2s ou explosion de partículas
- UI: botões escalam 1.05 no hover/touch</pre>
<p>Regra: se o jogador FAZ algo, o jogo RESPONDE visivelmente em &lt;100ms.</p>
<h2>Câmera</h2>
<ul>
<li>Seguir player com lerp (suavização): camera.pos = lerp(camera.pos, player.pos, 0.1)</li>
<li>Look-ahead: câmera desloca na direção do movimento</li>
<li>Screen shake: trauma que decai (shake = trauma², mais natural)</li>
</ul>
<h2>Áudio: metade do game feel</h2>
<pre>3 camadas:
1. SFX de ação (tiro, pulo, coleta) — curtos, variados (3-4 variações)
2. Feedback de estado (vida baixa = som de batimento)
3. Trilha adaptativa (layers que entram/saem por intensidade)</pre>
<div class="tip">💡 Teste do mudo: desligue o som do seu jogo. Se ainda "sente" as ações (feedback visual claro), o game feel está sólido. Se não, falta juice.</div>`
    },
    {
      id: 'gd-3', title: 'Aula 3 — IA de inimigos e publicação', minutes: 16,
      videoSearch: 'como publicar jogo google play store',
      content: `
<h2>IA de inimigos (do básico ao bom)</h2>
<pre>1. PERSEGUIR: mover na direção do player (velocidade &lt; player!)
2. PATRULHA: waypoints (rotas de guarda)
3. ESTADO: patrulha → vê player? → persegue → perdeu? → volta
4. FLANKING: inimigos que contornam em vez de ir em linha reta
5. FORMAÇÃO: grupo que cerca (papéis: bloqueia, ataca, espera)</pre>
<h2>Máquina de estados (FSM) — o padrão da indústria</h2>
<pre>estados: IDLE, PATROL, CHASE, ATTACK, FLEE, DEAD
transições:
  IDLE → PATROL (timer)
  PATROL → CHASE (player em raio de visão + linha de visão limpa)
  CHASE → ATTACK (distância &lt; alcance)
  CHASE → PATROL (player fora de raio por 3s)
  ATTACK → COOLDOWN → ATTACK
  qualquer → DEAD (vida &lt;= 0)</pre>
<h2>Pathfinding: A* (o algoritmo)</h2>
<p>Encontra caminho em grid/mapa com obstáculos. Custo = g(movido) + h(distância restante até alvo, heurística). Engines prontas: NavigationMesh (Unity), AStar (Godot).</p>
<h2>Dificuldade dinâmica</h2>
<pre>Adapte sem ninguém notar:
-muitos jogos: inimigos mais fracos após o player perder muito
-skill-based: escala de dano/vida por nível de habilidade (MMR)
- Regra: desafio constante = fluxo (nem tédio, nem frustração)</pre>
<h2>Publicação: o caminho das lojas</h2>
<pre>GOOGLE PLAY:
  conta developer (US$ 25, única)
  app assinado (keystore) + AAB
  ficha: ícone, screenshots, descrição, política de privacidade
  review: horas a 7 dias (conteúdo sensível = mais demorado)

APP STORE (iOS):
  conta Apple Developer (US$ 99/ANO)
  Mac ou cloud CI para build
  review 1-7 dias, regras mais rígidas

GRATUITO: publicar é grátis; lojas cobram taxa única/anual.
MONETIZAÇÃO: ads (AdMob), IAP (compras), premium.
  Regra de ouro: jogo FIRST, monetização depois de jogabilidade boa.</pre>
<h2>Checklist antes de publicar</h2>
<ul>
<li>Testado em 3+ aparelhos reais (resoluções/FPS)</li>
<li>Sem crash em fluxo principal (instalação → tutorial → gameplay → game over → restart)</li>
<li>Tamanho: &lt;100MB (Android), assets comprimidos</li>
<li>Política de privacidade se coleta dados (LGPD/GDPR)</li>
<li>Classificação indicativa preenchida</li>
</ul>
<div class="tip">💡 Publique seu primeiro jogo MESMO simples (o do game loop + coletáveis). O ciclo completo (build → loja → reviews → update) ensina mais que 10 projetos inacabados. Milestone: "eu tenho um jogo na loja" muda quem você é como dev.</div>`
    }
  ]
}
];