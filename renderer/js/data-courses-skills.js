/* ============ CURSOS PROFISSIONAIS / HABILIDADES ============
   Excel, Canva, CapCut, IA no trabalho, Vendas e YouTube.
================================================ */

const COURSES_SKILLS = [
{
  id: 'excel',
  name: 'Excel e Planilhas — do Zero ao avançado',
  icon: '📊',
  tag: '120 aulas · 240 dias',
  category: 'Produtividade',
  duration: '240 dias',
  desc: 'A habilidade mais pedida em qualquer vaga: fórmulas, tabelas dinâmicas, dashboards e automação.',
  lessons: [
    {
      id: 'xl-1', title: 'Aula 1 — Fundamentos e fórmulas essenciais', minutes: 16,
      videoSearch: 'excel curso completo iniciantes',
      content: `
<h2>Por que Excel ainda domina o mercado</h2>
<p>10 anos depois, nenhuma ferramenta de BI substituiu a planilha no dia a dia: É onde o dado nasce, é onde a decisão é calculada. "Excel básico" é pré-requisito em 80% das vagas administrativas — e o que separa quem automatiza de quem digita.</p>
<h2>Anatomia da planilha</h2>
<pre>COLUNA: letras (A, B, C...)
LINHA: números (1, 2, 3...)
CÉLULA: interseção (A1) — o endereço de tudo
FAIXA: A1:A10 (intervalo de células)
FORMULA: sempre começa com "=" — sem "=", é texto</pre>
<h2>As 10 fórmulas que resolvem 90% dos casos</h2>
<pre>SOMA:        =SOMA(A1:A10)
MÉDIA:       =MÉDIA(B1:B50)
MÁX/MÍN:     =MÁXIMO(...)/=MÍNIMO(...)
CONT.NÚM:    =CONT.NÚM(A1:A100)   (células com número)
CONT.VAZIO:  =CONT.VALOR(A1:A100) (não vazias)
SE:          =SE(A1&gt;7; "Aprovado"; "Reprovado")
E/OU:        =E(A1&gt;0; B1&lt;10)      (todas / uma)
CONT.SE:     =CONT.SE(A1:A100; "SP")   (condição)
SOMASE:      =SOMASE(A1:A100; "SP"; B1:B100) (soma condicional)
MÉDIASE:     =MÉDIASE(...)</pre>
<h2>Referências: o conceito que muda tudo</h2>
<pre>A1   → RELATIVA: ao arrastar, muda (A2, A3...)
$A$1 → ABSOLUTA: trava linha E coluna ($ congela)
A$1  → trava só a linha
$A1  → trava só a coluna

Caso clássico: tabela de comissão ao lado
  =B2*$E$1  → arraste para baixo: B2,B3... multiplicam
  sempre pela taxa FIXA de E1 ✅</pre>
<h2>Formatas úteis (não só números)</h2>
<pre>=CONCATENAR(A1; " "; B1)  ou  =A1&" "&B1
=ARRUMADO(...)/=TEXTO(..., "0.00")  (casas decimais)
=MAIÚSCULA(MÍNUSCULA...)  (padronizar texto)
=ESQUERDA(DIREITA...)/EXT.TEXTO(...; n)  (pedaços)
=HOJ()  =AGORA()  (data/hora dinâmicas)</pre>
<h2>Boas práticas desde o dia 1</h2>
<ol>
<li>1 linha = 1 registro; 1 coluna = 1 campo (NUNCA misture título com dado)</li>
<li>Sem células mescladas no meio de tabelas (quebra filtros/procuras)</li>
<li>Números são números, texto é texto (alinhamento padrão entrega)</li>
<li>Nomeie faixas importantes (Fórmulas → Definir Nome)</li>
</ol>
<div class="tip">💡 Exercício: monte uma planilha de controle pessoal (gastos do mês com categorias), calcule total por categoria com SOMASE e uma média com MÉDIASE. 20 minutos que valem o curso todo.</div>`
    },
    {
      id: 'xl-2', title: 'Aula 2 — PROCV, tabelas dinâmicas e gráficos', minutes: 16,
      videoSearch: 'excel procv vlookup tabela dinâmica',
      content: `
<h2>PROCV/X: a consulta que paga o salário</h2>
<pre>=PROCV(valor_procurado; tabela; nº_coluna; FALSO)

Ex: buscar o preço do produto pelo código
  =PROCV(A2; F2:G100; 2; FALSO)
  A2 = código | F2:G100 = tabela (código na 1ª col)
  2 = devolve a 2ª coluna (preço) | FALSO = correspondência exata

⚠ Erros clássicos:
  #N/D → valor não existe (ou espaço sobrando no texto)
  VERDADEIRO por engano → ordem alfabética bagunça o resultado
  → use SEMPRE FALSO (0) para busca exata

MODERNO: =XLOOKUP(valor; coluna_onde; coluna_retorno)
  → não conta colunas, não quebra se inserir coluna,
    trata "não encontrado" nativamente. Office 365/2021+</pre>
<h2>Tabela dinâmica: o superpoder</h2>
<pre>Inserir → Tabela Dinâmica → selecione os dados
  LINHAS: o que quer listar (ex: vendedor)
  COLUNAS: segunda dimensão (ex: mês)
  VALORES: o que calcular (SOMA de vendas)
  FILTROS: recortar (ex: região)

Em 30 segundos: "vendas por vendedor por mês" —
sem UMA fórmula. Ela agrupa, soma, conta, percentual.

Atualizar após mudar dados: botão direito → Atualizar
Formato de relatório → "Em formato de tabela" (limpo)
Mostrar valores como → % do total do coluna (análise)</pre>
<h2>Gráficos que comunicam</h2>
<pre>BARRAS: comparar categorias | COLUNAS: séries temporais
LINHA: evolução no tempo |pizza: % do todo (máx 5 fatias)
DISPERSÃO: correlação | RADAR: perfil (evite!)

Regras de design:
  - título que DIZ a conclusão ("SP lidera vendas", não "Vendas")
  - sem efeito 3D (distorce leitura)
  - eixo Y começando em zero para barras
  - 1 cor de destaque para o dado importante</pre>
<h2>Dashboard simples (o entregável que impressiona)</h2>
<ol>
<li>Base de dados limpa (1 linha = 1 registro)</li>
<li>2-3 tabelas dinâmicas alimentando a mesma fonte</li>
<li>Gráficos ligados às dinâmicas</li>
<li>Segmentações de dados (clicáveis: mês, região)</li>
<li>Tudo numa aba "Dashboard" só com gráficos (sem grades)</li>
</ol>
<h2>Truques de produtividade</h2>
<pre>Ctrl + Setas: navega o bloco de dados
Ctrl + Shift + L: liga/desliga filtros
F4: repete a última ação (ou trava referência)
Alt + = : AutoSoma automática
Formatar como Tabela (Ctrl+Alt+F... Ctrl+T):
  → fórmulas se expandem sozinhas, filtros automáticos
Validação de dados: lista suspensa em célula
Congelar painéis (Exibir): cabeçalho sempre visível</pre>
<div class="tip">💡 Projeto: pegue uma base real (vendas, gastos, notas), monte dashboard com tabela dinâmica + segmentações + 3 gráficos. Mostre em entrevista: planilha bem feita vale mais que certificado.</div>`
    },
    {
      id: 'xl-3', title: 'Aula 3 — Automação: macros, Power Query e Google Sheets', minutes: 15,
      videoSearch: 'power query excel automação macros',
      content: `
<h2>Power Query: o fim do copiar-colar</h2>
<p>Conector de ETL embutido no Excel: transforma, limpa e consolida dados de forma GRAVADA (cada passo fica registrado — você reaplica com 1 clique quando a fonte mudar).</p>
<pre>Fluxo típico:
  Dados → Obter Dados (CSV, pasta, web, banco...)
  Editor do Power Query:
    remover colunas | separar por delimitador
    substituir valores | alterar tipos
    mesclar consultas (JOIN entre tabelas)
    anexar (empilhar 12 meses em 1)
  Close & Apply → tabela limpa no Excel
  Semana que vem: botão "Atualizar" = tudo refaz sozinho</pre>
<h2>Macros e VBA (noção estratégica)</h2>
<pre>Gravador de macros: automações simples sem código
  (ex: formatar relatório toda manhã)
VBA: o código por trás — aprenda o básico:
  Sub Rotina()
    Range("A1").Value = "Olá"
    For Each c In Range("A1:A10")
      If c.Value > 100 Then c.Interior.Color = vbRed
    Next
  End Sub
⚠ Macro só roda em .xlsm (habilitar conteúdo)

Quando automatizar: tarefa repetiu 3x?
  → 1ª vez manual, 2ª com fórmula, 3ª com macro/Power Query</pre>
<h2>Google Sheets: o complemento obrigatório</h2>
<pre>Mesma lógica, nuvem, colaboração em tempo real:
  =PROCV/=IMPORTRANGE (puxa dados de outra planilha!)
  =QUERY(...) → SQL dentro da planilha
  Gravação de macros + Apps Script (JavaScript!)
  → grátis, roda em qualquer navegador, integra Forms

Diferença Excel×Sheets: Excel ganha em Power Query,
  volumes gigantes e integração desktop; Sheets ganha
  em colaboração e gratuidade. Ambos valem no currículo.</pre>
<h2>Estruturas de dados para automação</h2>
<pre>1 aba "BASE" (dados brutos, nunca editar à mão)
1 aba "TRANSF" (Power Query/fórmulas — motor)
1 abas "RELATÓRIO" (saída limpa para o chefe)
→ separação fonte/processo/saída = manutenção fácil</pre>
<h2>Onde praticar (dados grátis)</h2>
<ul>
<li>dadosabertos.gov.br e portais de transparência (CSV reais)</li>
<li>IBGE (SIDRA) — censo, inflação, municípios</li>
<li>Kaggle — bases para análise</li>
<li>Suas próprias planilhas do dia a dia (a melhor base)</li>
</ul>
<div class="tip">🏁 Fecho: Excel é escada — fundamentos → análise → automação. Em 3 meses de prática com projeto real você vira "a pessoa das planilhas" do seu trabalho/curso. E isso abre porta: quem domina dado vira o próximo analista.</div>`
    }
  ]
},
{
  id: 'canva',
  name: 'Canva e Design para Não-Designers',
  icon: '🎨',
  tag: '120 aulas · 240 dias',
  category: 'Design',
  duration: '240 dias',
  desc: 'Crie artes profissionais sem saber design: composição, cores, tipografia e templates que vendem.',
  lessons: [
    {
      id: 'cv-1', title: 'Aula 1 — Princípios visuais que separam amador de pro', minutes: 15,
      videoSearch: 'canva curso completo design iniciantes',
      content: `
<h2>Design não é dom — é princípios</h2>
<p>Você não precisa "ter olho" para criar arte boa. Precisa aplicar 5 princípios em qualquer composição. O resto (Canva, Figma, papel) é ferramenta.</p>
<h2>Os 5 princípios (CRAP)</h2>
<pre>C — CONTRASTE: o diferente destaca-se
    título GRANDE + texto pequeno = hierarquia
    fundo escuro + texto claro = legibilidade
    SEM contraste = tudo grita = nada é lido

R — REPETIÇÃO: elementos repetidos criam unidade
    mesma fonte nos títulos; mesma cor de acento;
    mesmo estilo de borda em tudo

A — ALINHAMENTO: nada "jogado" sem razão
    todo elemento deve se alinhar a um do anterior
    (guide/linha de referência — o Canva mostra)

P — PROXIMIDADE: itens relacionados agrupam-se
    perto = junto; longe = separado
    (título colado no PARÁGRAFO dele, não flutuando)</pre>
<h2>Cor: o sistema 60-30-10</h2>
<pre>60% cor dominante (fundo/neutro)
30% cor secundária (blocos, formas)
10% cor de destaque (CTA, preço, botão!)

Regras de bolso:
  - 2-3 cores máximo por arte
  - contraste texto-fundo: escuro×claro SEMPRE
  - daltônicos: nunca só cor para informar
    (cor + ícone + texto)</pre>
<h2>Tipografia: 2 fontes bastam</h2>
<pre>1 fonte DISPLAY (títulos — personalidade)
1 fonte TEXTO (corpo — legibilidade)

Escala: título 3x maior que corpo mínimo
Legibilidade: corpo ≥ 18px em post, ≥ 24px em story
NUNCA: 3+ fontes, justificado em coluna estreita,
  fonte cursiva em texto longo</pre>
<h2>Espaço em branco = luxo</h2>
<p>Amador enche cada pixel. Pro deixa RESPIRAR. Margem generosa, 1 ideia por elemento, ar entre blocos. O vazio conduz o olho — é o "ar condicionado" da arte.</p>
<h2>Canva: o fluxo de trabalho profissional</h2>
<ol>
<li>Escolha template (ponto de partida, não destino)</li>
<li>ADAPTE: cores da sua marca (Estilo → Marca), fontes, textos</li>
<li>Remova elementos que não servem (menos é mais)</li>
<li>Alinee TUDO (selecione múltiplos → Posição → Alinhar)</li>
<li>Exporte certo: PNG para web, PDF para impressão, JPG para foto</li>
</ol>
<div class="tip">💡 Exercício: refaça uma arte que você já fez (post, flyer, slide) aplicando os 5 princípios CRAP. A diferença é imediata — e é esse "antes/depois" que ensina design de verdade.</div>`
    },
    {
      id: 'cv-2', title: 'Aula 2 — Canva na prática: posts, apresentações e PDF', minutes: 15,
      videoSearch: 'canva posts instagram apresentação tutorial',
      content: `
<h2>Formatos que você vai produzir</h2>
<pre>POST feed: 1080×1080 (quadrado) ou 1080×1350 (retrato)
STORY/REEL: 1080×1920
CAPA YouTube: 1280×720
APRESENTAÇÃO: 1920×1080
PDF: tamanho A4 ou carta
LOGO: 1000×1000 (fundo transparente no Pro)</pre>
<h2>Carrossel que retém (o formato que cresce)</h2>
<ol>
<li>Slide 1: GANCHO (pergunta ou afirmação forte — para o scroll)</li>
<li>Slides 2-7: 1 ideia por slide, sequência numerada ("2/7")</li>
<li>Slide 8: recapitulação + CTA (salve, comente, link)</li>
<li>Elemento de continuidade: seta/parte da imagem "vazando" para o próximo slide</li>
</ol>
<h2>Marca consistente (Configuração de Marca)</h2>
<ul>
<li>Suba: logo (PNG transparente), paleta (5 cores), 2 fontes</li>
<li>Templates salvos: crie 3-4 "esqueletos" (post, story, capa) com sua marca</li>
<li>Toda arte nova começa do template → consistência automática</li>
</ul>
<h2>Apresentações que não entediam</h2>
<pre>Regra 1 idea/slide (se precisa de 2 slides, são 2 ideias)
Texto MÍNIMO (você fala, o slide ilustra)
Imagem grande &gt; bullet points
Transição única entre todos (sem pirotecnia)
Apresentar em modo tela cheia: 18 slides × 30s = 9 min</pre>
<h2>PDF e documentos profissionais</h2>
<ul>
<li>Currículo: template limpo, 1 coluna, foto opcional, PDF export</li>
<li>Proposta/orçamento: capa + capítulos numerados + rodapé com contato</li>
<li>Mídia kit: quem você é + o que faz + números + contato</li>
</ul>
<h2>Recursos que economizam horas</h2>
<pre>Removedor de fundo (Pro): recorte em 1 clique
Plano de fundo: biblioteca de fotos/vídeos
Redimensionamento Mágico (Pro): 1 design → todos formatos
Marca d'água/posicionamento: salvar como preset
Agendamento: publicar direto no Instagram (Pro)
Histórico de versões: nunca perde o anterior</pre>
<div class="tip">💡 Produção em lote: dedique 2h/semana para criar TODAS as artes da semana de uma vez (mesmo "modo"). Trocar de contexto é o que mata a produtividade criativa.</div>`
    },
    {
      id: 'cv-3', title: 'Aula 3 — Design aplicado: thumbnail, logo e portfólio', minutes: 14,
      videoSearch: 'thumbnail youtube design logo canva',
      content: `
<h2>Thumbnail de YouTube: o anúncio do vídeo</h2>
<pre>Regra dos 3 elementos: rosto (emoção) + texto (3-5 palavras)
  + contexto visual. Nada mais.

Texto: CONTRASTE máximo (amarelo/branco com contorno
  preto), fonte BOLD, MAIÚSCULAS, ≤5 palavras
Rosto: expressão clara (surpresa, dúvida, alegria)
  — olhos olham para o texto/chamada
Cores: saturadas, complementares (o feed é cinza —
  você precisa DESTOAR)
Teste do mini: reduza a 10% — ainda lê-se? Se não,
  simplify (a maioria vê no celular pequeno)</pre>
<h2>Logo: o mínimo viável profissional</h2>
<ol>
<li>Defina personalidade (sério? divertido? tech? orgânico?)</li>
<li>Tipografia > ícone no início (lettermark: iniciais estilizadas)</li>
<li>2 fontes no máximo, 2-3 cores, funcione em PRETO E BRANCO</li>
<li>Teste: 32×32 px (favicon) ainda reconhecível?</li>
<li>Versões: horizontal, quadrada (avatar), simplificada (mono)</li>
</ol>
<p>⚠ Evite: ícones genéricos de banco (a "nuvem" de todo mundo), gradientes multicoloridos, sombras 3D datadas. Menos = atemporal.</p>
<h2>Peças que todo negócio precisa (e você pode vender)</h2>
<pre>1. Kit de marca (logo + paleta + fontes + papel timbrado)
2. Templates de post (5-10 layouts da identidade)
3. Cartão de visita + panfleto
4. Apresentação comercial (10 slides)
5. Assinatura de e-mail
6. Capa para redes (Facebook/LinkedIn/YouTube)

Preço médio freelancer 2026: R$ 150-800 por peça,
  kit completo R$ 800-3.000 (conforme portfólio)</pre>
<h2>Portfólio que fecha contrato</h2>
<ol>
<li>Monte 5-8 peças FICTÍCIAS de marcas que você admira (ou "rebranding" de negócio local)</li>
<li>Organize por CATEGORIA (marca, social, impresso, thumbnail)</li>
<li>Mostre o ANTES/DEPOIS quando existir (reforma visual vende)</li>
<li>Hospede grátis: Canva (link público), Behance, Notion, Instagram</li>
</ol>
<h2>Ética e direitos</h2>
<ul>
<li>Elementos do Canva: uso permitido em design; NÃO registre como marca sua</li>
<li>Fonte com licença: confira (muitas são grátis para uso comercial)</li>
<li>Cliente final: entregue os arquivos editáveis ou PDF — combine no contrato</li>
</ul>
<div class="tip">🏁 Fecho: design aplicado = resolver problema de comunicação com estética. Seu portfólio começa HOJE: escolha UM negócio da sua rua e refaça a arte dele de graça. Antes/depois + depoimento = seu primeiro case profissional.</div>`
    }
  ]
},
{
  id: 'capcut',
  name: 'Edição de Vídeo (CapCut) — Reels e Shorts',
  icon: '🎬',
  tag: '120 aulas · 240 dias',
  category: 'Marketing',
  duration: '240 dias',
  desc: 'Edite vídeos que prendem atenção: cortes, ritmo, legendas, áudio e o formato vertical que domina.',
  lessons: [
    {
      id: 'cpt-1', title: 'Aula 1 — Os fundamentos da edição que prendem', minutes: 15,
      videoSearch: 'capcut edição video tutorial completo',
      content: `
<h2>Edição é RITMO, não corte</h2>
<p>Vídeo prende porque o cérebro não consegue antecipar o próximo frame. Cortar, zoom, mudança de ângulo e som "resetam" a atenção a cada poucos segundos.</p>
<h2>A regra de ouro do ritmo</h2>
<pre>Hook (0-3s): gancho visual/fala — SEM intro, SEM logo
  "Isso aqui mudou meu vídeo" > "Olá pessoal, tudo bem?"
Corpo: 1 ideia a cada 5-15s; corte a cada 2-4s
  (conversa) ou 1-2s (dinâmico/b-roll)
CTA final: 1 pedido só (seguir, salvar, comentário)</pre>
<h2>Cortes essenciais</h2>
<pre>CORTE SECO: ponto final de fala → próximo frame
  (elimine "ééé...", respirações, silêncios)
JUMP CUT: zoom no mesmo enquadramento (comum em vlog)
CUTAWAY: imagem de apoio sobre a fala (b-roll)
  → regra: b-roll ILUSTRAR o que é dito
L-CUT/J-CUT: áudio desencontrado do vídeo
  (voz continua sobre a imagem nova — suaviza)</pre>
<h2>Formato vertical (o padrão 2026)</h2>
<pre>9:16 (1080×1920): Reels, TikTok, Shorts, Status
Regra dos 30%: topo e base livres para UI das apps
  (nome de usuário, botão, legenda da plataforma)
Texto importante no "safe area" central
Legendas SEMPRE (85% assiste sem som em algum momento)</pre>
<h2>CapCut: fluxo de trabalho</h2>
<ol>
<li>Importe tudo (vídeos, áudios, imagens) → New Project</li>
<li>Monte a "esqueleto": corte a fala inteira primeiro (rimovendo erros)</li>
<li>Ritmo: b-roll, zooms e transições na sequência</li>
<li>Legendas automáticas (Auto captions) → revise (nome próprio erra!)</li>
<li>Música/efeitos sonoros → volume BAIXO (-20dB sob a voz)</li>
<li>Exporte: 1080p, 30 ou 60fps, "recomendado" no bitrate</li>
</ol>
<h2>Áudio: metade da qualidade percebida</h2>
<pre>Regras rápidas:
  - Voz SEMPRE à frente (música 15-20% do volume)
  - Reduza ruído (CapCut tem: "Reduzir ruído")
  - Normalização de voz (-3 a -6 dB de pico)
  - Efeito sonoro de "whoosh/pop" em transições
    (sutil! cada corte com som = poluição)</pre>
<div class="tip">💡 Exercício: pegue um vídeo seu de 3 min (qualquer fala) e edite em 60s mantendo 3 mensagens. O corte brutal de 180s→60s ensina mais que qualquer tutorial: você vai descobrir O QUE REALMENTE importa dizer.</div>`
    },
    {
      id: 'cpt-2', title: 'Aula 2 — Legendas, texto animado e efeitos', minutes: 14,
      videoSearch: 'capcut legendas animadas texto efeitos',
      content: `
<h2>Legendas: o item que mais retém</h2>
<pre>Estilo que funciona:
  - Fonte BOLD com contorno/sombra (legível em qualquer fundo)
  - 1-3 palavras por vez (karaoke) ou frases curtas
  - Posição fixa no terço inferior (fora do safe area da UI)
  - Destaque de palavra-chave em cor da marca (1 cor!)

CapCut: Legendas automáticas → revisar em lote
  (corrigir nomes próprios e gírias — a IA erra)
Tempo: legenda entra com a fala (sem delay)</pre>
<h2>Texto animado: hierarquia em movimento</h2>
<pre>Título/hook: entra com "pop" (escala 0→100% em 0.2s)
Bullet points: entram um a um SINCRONIZADOS com a fala
  (o texto acompanha o roteiro — nunca adianta)
Números/dados: destaque com cor + leve zoom

Animais de texto: MÁXIMO 2 estilos por vídeo
  (mais que isso = carnival, não comunicação)</pre>
<h2>Efeitos e transições com propósito</h2>
<pre>Transições: use 2-3 no máximo por vídeo
  (corte seco > transição brega; zoom blur e
   whip pan funcionam; estrelas/coração NUNCA)
Efeitos: realce (brilho), shake (impacto),
  blur (foco seletivo) — a serviço da ÊNFASE
Velocidade: ramp (lento→rápido) em ação;
  timelapse para esperas; slow motion para clímax</pre>
<h2>B-roll: o segredo dos vídeos caros</h2>
<pre>O que filmar (banco pessoal):
  - mãos digitando, café, teclado, tela do celular
  - Caminhos: cidade, natureza, escritório
  - objetos do nicho (produto, ferramenta)
Uso: sobre a fala, ilustrando o que é dito
  (2-4s cada, SEMPRE com movimento leve — zoom
   ou pan — imagem estática parece erro)</pre>
<h2>Cor: o look profissional</h2>
<pre>CapCut: Ajustar → brilho/contraste/saturação
  - +5 a +10 saturação (vídeo "acorda")
  - Contraste +5-10 (menos "lavado")
  - Presets: crie 1 LUT/ajuste e APLIQUE em tudo
    (consistência de feed = identidade visual)
⚠ Não exagere: pele natural > laranja saturado</pre>
<h2>Ritmo com música (o truque do algoritmo)</h2>
<ol>
<li>Escolha a música PRIMEIRO (trending ou da marca)</li>
<li>Marque as batidas (CapCut: "Ritmo" → detecção automática)</li>
<li>Sincronize cortes/zooms nas batidas</li>
<li>Vídeo que "dança" com o áudio = retenção +</li>
</ol>
<div class="tip">💡 Legenda é acessibilidade É estratégia: 85% dos usuários de rede assistem sem som em algum momento. Vídeo sem legenda = 85% do público perde metade.</div>`
    },
    {
      id: 'cpt-3', title: 'Aula 3 — Do vídeo à audiência: publicação e estratégia', minutes: 14,
      videoSearch: ' reels shorts estratégia crescimento',
      content: `
<h2>O ciclo do conteúdo vertical</h2>
<pre>IDEIA → ROTEIRO (3 frases) → GRAVAÇÃO (1 take limpo)
→ EDIÇÃO (ritmo) → LEGENDA DO POST (não do vídeo!)
→ PUBLICAÇÃO (horário do seu público) → ANÁLISE (retenção)
→ PRÓXIMO (o que reteve 100%? faça mais disso)</pre>
<h2>Roteiro de 30 segundos (fórmula)</h2>
<pre>0-3s  GANCHO: afirmação polêmica/pergunta/resultado
      ("Seu vídeo não cresce por UM motivo")
3-10s CONTEXTO: o problema (dor do público)
10-25s CONTEÚDO: 2-3 pontos rápidos, concretos
25-30s CTA: 1 pedido ("salva pra não esquecer")</pre>
<h2>Publicação: o que importa de verdade</h2>
<pre>HORÁRIO: teste 2-3 horários por 2 semanas
  (dados dos seus seguidores > dica genérica)
LEGENDA do post: primeira linha = gancho;
  3-5 hashtags do NICHO (não #fyp #viral vazias)
CAPA: escolha frame forte (ou sobe capa custom)
FREQUÊNCIA: consistência &gt; volume
  (3/semana mantido por 6 meses &gt; 7/dia por 2 semanas)</pre>
<h2>Analytics: os 3 números que decidem</h2>
<pre>1. RETENÇÃO (% que assiste até o fim)
   &gt;70% = conteúdo forte; &lt;30% = corte o vídeo
   ou melhore o gancho
2. TAXA DE COMPARTILHAMENTO
   o algoritmo mais pesado (conteúdo "útil")
3. SEGUIDORES GANHOS/VÍDEO
   qualidade acima de viralidade vazia</pre>
<h2>Monetização realista</h2>
<pre>Programas de bônus/ads: variam por plataforma/país
  → não conte com isso no início
O dinheiro REAL do criador pequeno:
  1. Serviços (edição, social media, consultoria)
     → portfólio = seus vídeos
  2. Produtos digitais (curso, template, ebook)
  3. Parcerias nichadas (micro-influencer R$ 200-2.000)
  4. Afiliados honestos (produto que VOCÊ usa)</pre>
<h2>Ética e segurança</h2>
<ul>
<li>Direitos autorais: música só da biblioteca licenciada da plataforma (fora = mudo ou processo)</li>
<li>Conteúdo de terceiros: transforma (comenta, reage, educa) — não repostas seco</li>
<li>Privacidade: borre rosto/placa de terceiros em público</li>
<li>Saúde mental: comentário é chuva — leia, aprenda, não absorva</li>
</ul>
<div class="tip">🏁 Fecho: edição é ofício, audiência é consequência. Domine o ofício (esta aula + prática 30 vídeos) e a estratégia (análise semanal) fazem o resto. Seu primeiro caso: edite 10 vídeos de 30s sobre o que você SABE — publique, analise, itere.</div>`
    }
  ]
},
{
  id: 'ia-trabalho',
  name: 'IA no Trabalho — Produtividade Real',
  icon: '🤖',
  tag: '120 aulas · 240 dias',
  category: 'Tecnologia',
  duration: '240 dias',
  desc: 'Use ChatGPT, Claude e afins para trabalhar o dobro com metade do esforço — sem depender de mágica.',
  lessons: [
    {
      id: 'it-1', title: 'Aula 1 — Como IAs funcionam (e onde elas mentem)', minutes: 15,
      videoSearch: 'como funciona chatgpt ia explicacao',
      content: `
<h2>O modelo mental correto</h2>
<p>LLM (ChatGPT, Claude, Gemini...) = máquina de prever o próximo token, treinada em texto massivo. Não "sabe" fatos como um banco — ele GENERA a resposta mais provável. Por isso:</p>
<ul>
<li>✅ excelente para: rascunhar, resumir, traduzir, explicar, programar, brainstorm</li>
<li>⚠️ perigosa para: datas, números, citações, leis, fatos recentes (ALUCINAÇÃO)</li>
</ul>
<h2>Alucinação: o bug que você precisa conhecer</h2>
<pre>O modelo PREENCHE lacunas com texto plausível:
  - citação inventada (autor+obra que não existem)
  - dado estatístico errado com cara de certo
  - lei/regra desatualizada
Regra de ouro: FATOS VERIFICÁVEIS → confirme na fonte.
  Texto/ideia/estrutura → confie e refine.</pre>
<h2>Prompt engineering: a habilidade do ano</h2>
<pre>FRACO:  "escreve um e-mail"
FORTE:  "Você é assistente executiva. Escreva e-mail
  profissional para cliente solicitando reunião sobre
  o projeto X (prazo: sexta). Tom: cordial e direto.
  Máx 120 palavras. Formato: assunto + 2 parágrafos."</pre>
<h2>Os 6 elementos de um bom prompt</h2>
<ol>
<li>PAPEL: "Você é [especialista]..."</li>
<li>TAREFA: o verbo concreto ("reescreva", "resuma", "critique")</li>
<li>CONTEXTO: para quem, por quê, situação</li>
<li>FORMATO: bullets? tabela? palavras? tom?</li>
<li>EXEMPLO (few-shot): 1-2 exemplos do que você quer</li>
<li>CRITÉRIO: "evite jargão", "inclua fontes", "máx 3 parágrafos"</li>
</ol>
<h2>Iteração: o diálogo é o produto</h2>
<pre>R1: prompt inicial → resposta 70% boa
R2: "melhore o tom para mais formal"
R3: "encurte 30% e adicione exemplo prático"
R4: "agora escreva a versão para cliente final"
→ 4 rodadas = resultado profissional.
  Prompt "perfeito de primeira" não existe.</pre>
<h2>O que NUNCA colar numa IA</h2>
<ul>
<li>Dados de clientes/empresas sob sigilo ou LGPD</li>
<li>Senhas, chaves, documentos pessoais</li>
<li>Saúde/financeiro individual sem anonimizar</li>
<li>→ Anonimize: "Pessoa A", "Empresa X", valores genéricos</li>
</ul>
<div class="tip">💡 Exercício: pegue uma tarefa real sua de hoje (e-mail, relatório, estudo) e refaça com a IA usando os 6 elementos. Compare com sua versão manual. Em 1 semana essa comparação vira hábito — e 2h de trabalho por dia devolvidas.</div>`
    },
    {
      id: 'it-2', title: 'Aula 2 — Fluxos de trabalho com IA por área', minutes: 15,
      videoSearch: 'chatgpt produtividade trabalho fluxos',
      content: `
<h2>IA por função (o mapa prático)</h2>
<pre>ADMINISTRATIVO
  - ata de reunião: áudio/transcrição → resumo + ações
  - e-mails em massa personalizados
  - planilhas: fórmulas pedidas em linguagem natural
  - documentos: padronizar, resumir, comparar versões

MARKETING
  - pautas e calendários editoriais (30 ideias em 5 min)
  - copies: A/B de títulos e CTAs
  - análise de comentários → insights de público
  - roteiros de vídeo/reels

VENDAS
  - pesquisa de prospect (site → resumo + abordagem)
  - follow-up personalizado após reunião
  - objection handling: simule o cliente difícil

FINANCEIRO/RH
  - conciliação explicada, relatórios comentados
  - descrições de vaga, perguntas de entrevista
  - políticas internas: revisar clareza

ESTUDOS/CONCURSOS
  - explicar conceito até você entender ("me explique
    como se eu tivesse 12 anos")
  - simulados e correção dissertativa
  - cronograma de estudos personalizado</pre>
<h2>IA + suas ferramentas (o combo vencedor)</h2>
<pre>Word/Docs: copilot/Gemini ou colar texto → revisar
Excel: pedir fórmula em linguagem natural → colar
Gmail: "resume este thread" (nativo)
Meet/Zoom: transcrição → IA resume + ações
Apresentações: Gamma/Tome (slides por prompt) ou
  Claude/ChatGPT gera o roteiro → você monta</pre>
<h2>Automação com IA (o nível seguinte)</h2>
<pre>n8n/Make + API de IA:
  e-mail chega → IA classifica → roteia/responde
  planilha nova → IA resume → Slack
  formulário → IA qualifica lead → CRM
→ é literalmente o curso de n8n da Academy:
  IA é o "cérebro", n8n é o "corpo"</pre>
<h2>Qual IA para quê (2026)</h2>
<pre>ChatGPT (OpenAI): generalista, ecossistema grande
Claude (Anthropic): textos longos e análise cuidadosa
Gemini (Google): integração Google/YouTube
Copilot: dentro do Office/GitHub
Perplexity: pesquisa com fontes citadas
Local (Ollama): privacidade total, roda no seu PC

Regra: teste os 3 principais com SEU prompt real.
  Cada um tem "sotaque" — encontre seu par.</pre>
<h2>Produtividade: onde o tempo volta</h2>
<ol>
<li>Rascunho zero: nunca mais começar página em branco</li>
<li>Leitura ativa: 10x mais rápido resumindo + questionando</li>
<li>Feedback imediato: revise seu texto com a IA antes do chefe</li>
<li>Aprendizado acelerado: tutor particular 24/7 para qualquer assunto</li>
</ol>
<div class="tip">💡 Armadilha a evitar: IA é COMPANHEIRA de trabalho, não substituta. Quem entrega o texto cru da IA sem revisar perde a própria voz — e o mercado já percebe. Use para 80%, assine com seus 20% de julgamento.</div>`
    },
    {
      id: 'it-3', title: 'Aula 3 — Criando com IA: agentes, automação e novos serviços', minutes: 14,
      videoSearch: 'agentes ia automação servicios freelance',
      content: `
<h2>De usuário a criador: o leque de oportunidades</h2>
<pre>NÍVEL 1 — Usuário eficiente: economiza 1-2h/dia
  (o curso inteiro até aqui = esse nível)

NÍVEL 2 — Power user: vende resultado
  "faço seus relatórios com IA" (serviço)
  templates de prompt para seu nicho (produto digital)

NÍVEL 3 — Construtor: cria sistemas
  chatbot de atendimento (n8n + API)
  agentes que executam tarefas (pesquisar → redigir → enviar)
  micro-SaaS com IA embutida</pre>
<h2>Agentes de IA: o que são de verdade</h2>
<pre>Loop: OBJETIVO → plano → usa FERRAMENTA →
  observa resultado → ajusta → repete

Ferramentas possíveis: busca web, execução de código,
  APIs (e-mail, CRM, planilha), arquivos

Produtos: ChatGPT com tools, Claude com MCP,
  CrewAI/AutoGen (frameworks), n8n AI Agent node
Custo real: API de LLM + hosting — centavos a
  reais por tarefa automatizada</pre>
<h2>Serviços com IA mais vendidos (freelance 2026)</h2>
<ol>
<li><strong>Chatbot de WhatsApp/site</strong> para pequenos negócios (R$ 500-3.000 setup + mensalidade)</li>
<li><strong>Automação de e-mail/CRM</strong> com classificação por IA (n8n/Make)</li>
<li><strong>Conteúdo em escala</strong>: blogs/newsletters com revisão humana (agências pagam por volume)</li>
<li><strong>Análise de dados para leigos</strong>: "meus relatórios explicados"</li>
<li><strong>Treinamento de equipe</strong>: workshops de IA para empresas (R$ 1.500-8.000/dia)</li>
</ol>
<h2>Como começar (30 dias)</h2>
<pre>Semana 1: domine USUÁRIO (aulas 1-2, prática diária)
Semana 2: monte 1 AUTOMAÇÃO pessoal (n8n free):
  ex: e-mail → IA resume → planilha
Semana 3: transforme em SERVIÇO: ofereça a 3
  negócios locais de graça → depoimento + case
Semana 4: cobre pelo primeiro pagante (mesmo R$ 200:
  validação > dinheiro)</pre>
<h2>Ética e futuro do trabalho</h2>
<ul>
<li>IA não substitui quem sabe USAR — substitui quem não usa (dado de survey após survey)</li>
<li>Transparência: diga quando conteúdo é gerado por IA onde relevante</li>
<li>LGPD: dados pessoais em pipelines de IA exigem base legal</li>
<li>Habilidades humanas que a IA AMPLIFICA (não substitui): julgamento, comunicação, negociação, criatividade com contexto</li>
</ul>
<div class="tip">🏁 Fecho: a janela de quem DOMINA IA agora é de anos, não meses — como foi com internet nos anos 90. Cada aula prática aplicada no SEU trabalho hoje vale mais que 10 cursos teóricos. Escolha 1 fluxo da Aula 2 e automatize esta semana.</div>`
    }
  ]
},
{
  id: 'vendas',
  name: 'Vendas e Negociação',
  icon: '🤝',
  tag: '120 aulas · 240 dias',
  category: 'Negócios',
  duration: '240 dias',
  desc: 'A habilidade de maior retorno: prospectar, apresentar, contornar objeções e fechar — sem ser chato.',
  lessons: [
    {
      id: 'vd-1', title: 'Aula 1 — Mentalidade e o funil de vendas', minutes: 15,
      videoSearch: 'curso de vendas iniciante funil',
      content: `
<h2>Venda não é manipulação — é diagnóstico</h2>
<p>A crença que trava iniciantes: "vender é empurrar". A verdade: venda é AJUDAR alguém a decidir. Quem diagnostica bem, prescreve bem — e quem prescreve bem, fecha.</p>
<h2>O funil em 4 etapas</h2>
<pre>PROSPECÇÃO: encontrar quem tem o problema
  (indicicação, redes sociais, frio, eventos)
QUALIFICAÇÃO: filtrar quem tem real intenção
  (orçamento? urgência? autoridade de decisão?)
APRESENTAÇÃO: mostrar a solução para O PROBLEMA DELE
  (não o catálogo inteiro!)
FECHAMENTO: pedir o negócio com clareza e próximo passo</pre>
<h2>Os números que todo vendedor acompanha</h2>
<pre>Taxa de conversão por etapa:
  100 contatos → 30 respostas → 10 reuniões → 3 propostas → 1 venda
Se algo trava, é aquela etapa:
  pouco contato? → prospecção fraca
  contato sem resposta? → abordagem errada
  reunião sem proposta? → diagnóstico falho
  proposta sem fechamento? → objeções não tratadas</pre>
<h2>As 3 perguntas que abrem qualquer conversa</h2>
<ol>
<li>"Como funciona hoje [processo relacionado]?" (situação)</li>
<li>"O que mais te incomoda nisso?" (dor)</li>
<li>"Se isso mudasse, o que significaria para você?" (consequência/desejo)</li>
</ol>
<p>Quem faz as perguntas com genuína curiosidade vira CONSELHEIRO — e conselheiro fecha venda.</p>
<h2>Profile: SPIN Selling (clássico que funciona)</h2>
<pre>S — Situação: fatos do contexto
P — Problema: as dores
I — Implicação: "quanto isso te custa por mês?"
  (a dor fica QUANTIFICÁVEL — aqui a venda acontece)
N — Necessidade: "se houvesse forma de resolver, faria sentido?"</pre>
<h2>Onde praticar já (esta semana)</h2>
<ol>
<li>Venda algo que não usa (OLX, marketplace): aplique as 3 perguntas ao comprador</li>
<li>Peça a um amigo para "te vender" algo: analise as técnicas dele</li>
<li>Reescreva sua abordagem: dor antes de solução, sempre</li>
</ol>
<div class="tip">💡 Regra de ouro: quem faz 70% das perguntas ganha a conversa. Vendedor palestrante é funcionário; vendedor que escuta é dono.</div>`
    },
    {
      id: 'vd-2', title: 'Aula 2 — Objeções, negociação e fechamento', minutes: 15,
      videoSearch: 'contornar objeções técnicas de fechamento vendas',
      content: `
<h2>Objeção não é "não" — é pedido de informação</h2>
<pre>Estrutura ARC:
  A — ACOLHER: "Entendo perfeitamente..."
  R — ESCLARECER: "O que te preocupa mais: X ou Y?"
  C — CONTORNAR/CONVERTER: responder à objeção REAL
     + retomar o valor ("...e com isso resolvido,
     faz sentido seguirmos?")</pre>
<h2>As 5 objeções clássicas (e as respostas)</h2>
<pre>"TÁ CARO"
  → caro comparado a quê? quanto custa NÃO resolver?
    (ancore no custo do problema, não no preço)
"VOU PENSAR"
  → "claro — o que exatamente você precisa avaliar?"
    (transforme fuga em objeção específica)
"DEPOIS"
  → "sem problemas. Qual data faz sentido? Te chamo
    dia X com a proposta atualizada?" (compromisso com data)
"JÁ TENHO FORNECEDOR"
  → "ótimo — e se aparecesse algo que resolvesse
    [dor específica]? Só para comparar..." (sem atacar)
"PRECISO FALAR COM O SÓCIO"
  → "perfeito. Ele costuma se importar mais com
    [X] ou [Y]? Assim já deixo preparado"
    (mapeie o decisor real)</pre>
<h2>Negociação: conceda só com troca</h2>
<pre>Regras:
  1. Nunca dê desconto sem contrapartida
     ("se eu reduzir 10%, e fecharmos hoje/signarmos
      6 meses?")
  2. Negocie ESCOPO antes de preço
     (remover item > dar desconto)
  3. Silêncio após a proposta: quem fala primeiro cede
  4. Ancore alto (mas justificável): a primeira
     proposta ancora toda a conversa
  5. Conheça seu BATNA: sua melhor alternativa se
     não houver acordo. Sem BATNA = sem poder</pre>
<h2>Fechamento: os 4 métodos que funcionam</h2>
<pre>1. DIRETO: "Então fechamos? Emito a proposta hoje."
2. ALTERNATIVO: "Prefere começar mensal ou trimestral?"
   (não "sim ou não" — "qual das opções")
3. CONFIRMAÇÃO: "Faz sentido seguirmos com X? Só
   preciso do seu OK para agendar."
4. ESCASSEZ REAL: "Tenho 2 vagas para este mês —
   qual garante a sua?" (SÓ se for verdade!)</pre>
<h2>Pós-venda: a venda que nunca acaba</h2>
<ul>
<li>Indicação: cliente satisfeito indica 3-5x (peça no pico de satisfação — logo após entrega de valor)</li>
<li>Recompra: cliente existente custa 1/5 para reter vs adquirir novo</li>
<li>Prova social: cada venda vira case ("o cliente X conseguiu Y")</li>
</ul>
<div class="tip">💡 Treino de objeção: escreva as 5 objeções num cartão, responda cada uma em 2 frases, e treine em voz alta até soar natural (não decorado). Objeção respondida com naturalidade fecha 2-3x mais que resposta decorada.</div>`
    },
    {
      id: 'vd-3', title: 'Aula 3 — Venda digital: social, WhatsApp e funil online', minutes: 14,
      videoSearch: 'vendas digitais whatsapp instagram funil',
      content: `
<h2>O que muda na venda digital</h2>
<pre>Físico: confiança no encontro, leitura corporal
Digital: confiança em CONTEÚDO + PROVA SOCIAL +
  velocidade de resposta + consistência

O funnel muda: atenção → interesse → decisão →
  confiança → compra (e o pós-venda alimenta
  a próxima indicação)</pre>
<h2>WhatsApp: a máquina de vendas brasileira</h2>
<pre>Regras de ouro:
  1. Responder RÁPIDO (lead que espera 30 min esfria)
  2. Áudio curto (30-60s) humaniza — use com moderação
  3. Mensagem personalizada > template frio
     (cite o nome, o contexto, o problema dele)
  4. Status daily: bastidores + prova social + oferta
     (sua vitrine para quem já te tem)
  5. Etiquetas/CRM básico: novo → contato → proposta
     → fechado/perdido (nem que seja no bloco de notas)</pre>
<h2>Instagram: do perfil ao direct</h2>
<pre>BIO: quem você ajuda + como + CTA (link)
  ("Ajudo [público] a [resultado] com [método]")
CONTEÚDO: 70% valor, 20% bastidor, 10% oferta
DIRECT: responda comentário/story com pergunta
  (conversa inicia funil — não dispare link frio)
HIGHLIGHTS: depoimentos, resultados, FAQ, como funciona</pre>
<h2>Prova social: o ativo nº 1 do digital</h2>
<ol>
<li>Peça depoimento ESPECÍFICO: "o que mudou para você desde [data]?"</li>
<li>Print com autorização (borre dados sensíveis)</li>
<li>Números concretos: "de X para Y em Z dias"</li>
<li>Case em vídeo > texto > print > texto seu elogiando</li>
</ol>
<h2>Funil digital completo (exemplo de serviço)</h2>
<pre>Conteúdo no Instagram/TikTok (atrai)
  → CTA: "comente X / link na bio"
  → Página ou WhatsApp (qualifica: 3 perguntas)
  → Diagnóstico gratuito 15-30 min (gera valor +
    mostra autoridade)
  → Proposta personalizada (não orçamento genérico)
  → Fechamento com data + pagamento facilitado
  → Entrega excelente → depoimento → indicação</pre>
<h2>Métricas do vendedor digital</h2>
<pre>Conversas iniciadas/semana
Conversas → diagnóstico agendado (%)
Diagnóstico → proposta (%)
Proposta → fechamento (%)
Ticket médio + recompra + indicações
→ revise semanalmente; melhore a etapa mais fraca</pre>
<div class="tip">🏁 Fecho: venda digital é venda humana com escala. O algoritmo entrega a AUDIÊNCIA; a CONVERSÃO é sua: resposta rápida, prova social, diagnóstico e fechamento com data. Domine os 4 e qualquer nicho vira seu mercado.</div>`
    }
  ]
},
{
  id: 'youtube',
  name: 'YouTube do Zero à Audiência',
  icon: '📺',
  tag: '120 aulas · 240 dias',
  category: 'Marketing',
  duration: '240 dias',
  desc: 'Crie canal, produza com o que tem e cresça com estratégia: nicho, SEO, retenção e monetização.',
  lessons: [
    {
      id: 'yt-1', title: 'Aula 1 — Nicho, posicionamento e os primeiros 10 vídeos', minutes: 15,
      videoSearch: 'criar canal youtube do zero nicho',
      content: `
<h2>A decisão que define tudo: NICHO</h2>
<pre>Nicho = interseção entre:
  1. o que você SABE/faz bem
  2. o que você GOSTA de fazer por anos
  3. o que as PESSOAS PROCURAM (demanda)

Genérico ("canal de games"): compete com milhões
Nichado ("guia de LoL para suporte iniciante"):
  compete com 50 — e o público te acha RÁPIDO</pre>
<h2>Validação de nicho (30 minutos)</h2>
<ol>
<li>Busque no YouTube: seu tema tem vídeos com 10k+ views?</li>
<li>Canais pequenos (1-10k inscritos) crescem nesse tema? (sinal de demanda sub-atendida)</li>
<li>Você aguenta fazer 50 vídeos disso? (a test do tédio — a maioria desiste no vídeo 20)</li>
</ol>
<h2>Posicionamento: a frase que te descreve</h2>
<pre>"[Canal] ajuda [público] a [resultado] com [formato]"
  "Canal que ensina inglês para dev usando séries"
  "Receitas baratas para universitário em 15 min"
Se você não consegue preencher a frase, o nicho
  ainda está nebuloso — aperte até ficar específico.</pre>
<h2>Os primeiros 10 vídeos (protocolo)</h2>
<pre>Vídeos 1-3: PERGUNTA DE BUSCA (SEO)
  "como fazer X", "melhor Y para Z", "X passo a passo"
  → YouTube é 2º maior motor de busca do mundo:
    conteúdo de busca vive ANOS (vs feed: dias)
Vídeos 4-7: OPINIÃO/ANÁLISE (autoridade)
  "por que X não funciona", "a verdade sobre Y"
Vídeos 8-10: TENDÊNCIA/ENTRETENIMENTO (alcance)
  formato mais leve, tema do momento do nicho

Objetivo dos 10 primeiros: DESCOBRIR O QUE FUNCIONA
  para o SEU público — não viralizar.</pre>
<h2>Setup mínimo (comece com o que tem)</h2>
<pre>Vídeo: celular atual (4K/1080p60) + luz natural
  (janela de dia) ou ring light (R$ 50)
Áudio: o item MAIS importante — headset com microfone
  (R$ 80) ou gravar em ambiente silencioso
  (áudio ruim espanta mais que imagem média)
Edição: CapCut (grátis) — veja o curso de CapCut
Thumbnail: Canva — veja o curso de Canva

Investimento total para começar: R$ 100-150</pre>
<h2>Identidade do canal</h2>
<ul>
<li>Nome: fácil de falar, de escrever, de lembrar (evite números/hífens)</li>
<li>Banner + avatar: mesma arte de marca (Canva)</li>
<li>Sobre: a frase de posicionamento + para quem + cadência ("vídeos toda terça")</li>
<li>ROTEIRO padrão: mesma estrutura de abertura em todo vídeo (reconhecimento = hábito)</li>
</ul>
<div class="tip">💡 Regra do vídeo 1: publique antes de estar "pronto". O vídeo 1 é ruim — todo mundo. O vídeo 10 é melhor que o 1 de QUALQUER pessoa. A única forma de chegar ao 10 é gravar o 1.</div>`
    },
    {
      id: 'yt-2', title: 'Aula 2 — Produção: roteiro, gravação e edição', minutes: 15,
      videoSearch: 'roteiro youtube gravação edição tutorial',
      content: `
<h2>Roteiro: o vídeo nasce aqui</h2>
<pre>ESTRUTURA PROFISSIONAL (vídeo de 8-10 min):

1. GANCHO (0-15s): o resultado/promessa do vídeo
   "Neste vídeo você vai aprender X — e o erro
    que 90% comete no passo 2"
   (sem "oi gente, tudo bem? se inscreve no canal")

2. CONTEXTUALIZAÇÃO (15-45s): por que isso importa
   + o que vai ver (mapa do vídeo)

3. CONTEÚDO: 3-5 blocos, cada um com:
   - ensina UMA coisa
   - exemplo prático/tela
   - microgancho de saída ("e o próximo é o que
     muda tudo")

4. SÍNTESE (30s): recapitulação dos pontos

5. CTA ÚNICO: 1 pedido (vídeo seguinte, comentário,
   material extra) — nunca 3 pedidos</pre>
<h2>Gravação: os 5 hábitos que elevam</h2>
<ol>
<li><strong>Olhe na LENTE</strong> (não na tela/monitor) — contato visual</li>
<li><strong>Energia +20%</strong>: câmera "chupa" sua energia; animação artificial parece natural</li>
<li><strong>Grave em blocos</strong>: frase completa, pausa, respire, repita a frase (edição corta as pausas)</li>
<li><strong>Áudio primeiro</strong>: teste 10s de áudio antes de gravar tudo (microfone longe = sala ecoando)</li>
<li><strong>Fundo com profundidade</strong>: não encostado na parede; luz na frente (nunca atrás)</li>
</ol>
<h2>Edição: o ritmo que retém</h2>
<pre>Corte a cada 3-7s em fala (elimine pausas/"ééé")
Zoom sutil (105%) em ênfases — muda o enquadramento
B-roll: ilustrar o que é dito (tutorial = tela gravada!)
Legendas para nomes técnicos/termos novos
Música: instrumental sutil, volume -25dB sob a voz
Padrões: mesmo preset de cor + mesma fonte de texto
  em TODOS os vídeos (identidade)</pre>
<h2>Thumbnails: o anúncio do vídeo</h2>
<pre>3 elementos: rosto (emoção) + texto (3-5 palavras,
  contraste máximo) + contexto visual
Teste do mini: em 10% do tamanho, ainda lê?
Cores complementares ao feed (destaque)
SERIE: thumbnail com elemento comum (cor/borda)
  = reconhecimento de canal
NÃO clickbait vazia: a thumbnail PROMETE o que o
  vídeo ENTREGA (retenção pune promessa não cumprida)</pre>
<h2>Publicação</h2>
<ul>
<li>Título: benefício + curiosidade ("Como X sem Y" / "O erro de X") — ≤60 caracteres</li>
<li>Descrição: 2 primeiras linhas = gancho (aparece na busca) + capítulos (timestamps) + links</li>
<li>Tags: menos relevantes hoje; capriche em título/descrição</li>
<li>Capítulos: o YouTube gera índice — retenção agrada</li>
<li>Publicação: horário consistente (testar: 18-20h dias de semana; 9-11h fim de semana — valide nos seus dados)</li>
</ul>
<div class="tip">💡 Production line: grave 2-3 vídeos no MESMO dia (mesma luz, mesma energia, mesma roupa se quiser) e distribua na semana. Trocar de contexto é o que mata canais iniciantes.</div>`
    },
    {
      id: 'yt-3', title: 'Aula 3 — Crescimento: algoritmo, retenção e monetização', minutes: 14,
      videoSearch: 'crescer no youtube retenção monetização',
      content: `
<h2>Como o algoritmo REALMENTE pensa</h2>
<pre>O YouTube não "tem pena" nem "odeia" você:
  ele maximiza SATISFAÇÃO da audiência.
Sinais que ele mede:
  1. CTR (thumbnail+titulo → clique): a promessa
  2. RETENÇÃO (% assistido): a entrega cumpriu?
  3. Sessão: seu vídeo fez a pessoa ASSISTIR MAIS?
  4. Recorrência: o público volta pro canal?

CTR alto + retenção baixa = clickbait (punição)
CTR baixo + retenção alta = jóia escondida
  (mude thumbnail/título — o vídeo é bom!)</pre>
<h2>Retenção: os momentos que matam</h2>
<pre>0-30s: gancho direto ao ponto (maior queda!)
  "hoje eu vou X" — sem intro de 20s
30s-2min: promise o valor com clareza
Meio: microganchos a cada bloco ("e o próximo
  é o que a maioria ignora")
Final: NÃO diga "é isso, pessoal" (queda final
  mata sessão) — leve para o PRÓXIMO vídeo
  (end screen com vídeo relacionado)</pre>
<h2>SEO do YouTube (busca = tráfego eterno)</h2>
<ol>
<li>Palavra-chave no TÍTULO (primeiros 40 caracteres)</li>
<li>Fale a palavra-chave nos primeiros 30s (transcrição conta)</li>
<li>Descrição rica: 200+ palavras com variações + capítulos</li>
<li>Arquivo de legenda/captions melhoram indexação</li>
<li>Playlist temática: "Curso de X" agrupa + retenção de sessão</li>
</ol>
<h2>Análise semanal (30 min, todo domingo)</h2>
<pre>YouTube Studio → Analytics:
  1. Vídeos: CTR + retenção média (gráfico de
     retenção: onde a curva despenca?)
  2. Pico de queda no MINUTO EXATO → corte isso
     no próximo vídeo
  3. Tráfego: busca vs sugestão vs explora
  4. Público: "assistem também" = concorrentes
     a estudar
  5. Decisão: faça MAIS do que reteve, NUNCA
     mais do que views bonitas</pre>
<h2>Monetização: os números reais</h2>
<pre>YPP (Parceiros): 1.000 inscritos + 4.000h assistidas
  (ou 10M views em Shorts/90 dias)
RPM Brasil: US$ 0,5-4 por 1.000 views (nicho importa!)
  Finanças/tech/negócio: RPM alto
  Entretenimento genérico: RPM baixo

Fontes reais (na ordem de entrada):
  1. Ads do YouTube (passivo, escala com views)
  2. Afiliados (descrição: produtos que você USA)
  3. Patrocínio (R$ 500-50k por vídeo conforme alcance)
  4. Produto próprio (curso/ebook/mentoria — margem
     de 90%+; o verdadeiro negócio do criador)
  5. Membros do canal / Super Chat (comunidade)</pre>
<h2>O jogo de longo prazo</h2>
<pre>Meses 1-3: volume + aprendizado (1-2/semana)
Meses 4-6: dados dizem o formato vencedor
Meses 6-12: dobrar no que funciona + qualidade++
Ano 1-2: audiência consolidada → monetização múltipla

Canais que "explodem" em 1 mês são exceção de
  sorte; canais que CONSTROEM em 18 meses são
  o padrão dos profissionais.</pre>
<div class="tip">🏁 Fecho: YouTube é maratona com sprint semanal. O sistema é: nicho → produção constante → análise → iterate. 50 vídeos bem feitos num nicho valem mais que 500 genéricos. Comece pelo vídeo 1 — ele vai ser ruim, e isso está planejado.</div>`
    }
  ]
}
];