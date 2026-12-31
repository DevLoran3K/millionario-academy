/* ============ BIBLIOTECA: TUTORIAIS PRÁTICOS PASSO A PASSO ============
   22 tutoriais de ferramentas reais (Canva, Photoshop, Illustrator, Figma,
   Lightroom, CapCut, Premiere, After Effects, OBS, Excel, Power BI, Notion,
   VS Code, GitHub, WordPress, Google Analytics 4, Meta Ads) e de rotinas
   periciais (cadeia de custódia e pipeline de DNA forense).
   Cada tutorial tem mockup visual interativo (zonas clicáveis), passos,
   atalhos, prática, checklist e erros comuns. Também são injetados nas
   aulas geradas de cursos relacionados (ver library.js + university.js).
   Partes: data-tutorials.js (mocks + 6), data-tutorials-2.js (+8),
   data-tutorials-3.js (+8).
===================================================================== */

const TUTORIAL_CATEGORIES = [
  { id: 'design', name: 'Design & Criatividade', icon: '🎨' },
  { id: 'video', name: 'Vídeo & Motion', icon: '🎬' },
  { id: 'dados', name: 'Dados & Produtividade', icon: '📊' },
  { id: 'dev', name: 'Código & Web', icon: '💻' },
  { id: 'marketing', name: 'Marketing & Métricas', icon: '📣' },
  { id: 'fbi', name: 'FBI & Perícias', icon: '🕵️' }
];

// ---------- Mockups visuais (janela de aplicativo em CSS) ----------
const TUTORIAL_MOCKS = {
  canva: {
    app: 'Canva', icon: '🎨', accent: '#00c4cc', file: 'post-instagram',
    sidebarTitle: 'Ferramentas', sidebar: ['Modelos', 'Elementos', 'Textos', 'Marca', 'Uploads', 'Projetos'],
    toolbar: ['Redimensionar', 'Fundo', 'Compartilhar', 'Exportar'],
    panelTitle: 'Propriedades', panel: ['Cor', 'Fonte', 'Transparência', 'Posição', 'Animação'],
    timeline: ['Página 1', 'Página 2', 'Página 3'],
    canvasTitle: 'Página em branco',
    canvas: '<div class="mk-post"><b>SEU TÍTULO AQUI</b><span>arraste, alinhe e aplique sua marca</span></div>',
    zones: {
      sidebar: { label: 'Barra lateral', hint: 'Modelos, elementos, textos, uploads e marca ficam aqui.' },
      toolbar: { label: 'Barra superior', hint: 'Redimensionar, fundo, compartilhar e exportar o design.' },
      canvas: { label: 'Página', hint: 'Área de criação: clique para adicionar elementos e arraste para posicionar.' },
      panel: { label: 'Propriedades', hint: 'Ajuste cor, fonte, transparência, posição e animação do elemento selecionado.' },
      timeline: { label: 'Páginas', hint: 'Organize páginas, duplique ou reordene os elementos da apresentação.' }
    }
  },
  photoshop: {
    app: 'Photoshop', icon: '🖼️', accent: '#31a8ff', file: 'foto-editada.psd',
    sidebarTitle: 'Ferramentas', sidebar: ['Mover', 'Seleção', 'Laço', 'Pincel', 'Máscara', 'Zoom'],
    toolbar: ['Modo de mesclagem', 'Opacidade', 'Bloquear', 'Filtros'],
    panelTitle: 'Camadas', panel: ['Ajuste de cor', 'Máscara de camada', 'Texto', 'Fundo', 'Grupo'],
    timeline: ['Histórico 01', 'Histórico 02', 'Histórico 03'],
    canvasTitle: 'Documento', canvas: '<div class="mk-photo"><i></i><i></i><i></i><span>imagem + camadas de ajuste</span></div>',
    zones: {
      sidebar: { label: 'Caixa de ferramentas', hint: 'Seleção, laço, pincel, máscara e zoom.' },
      toolbar: { label: 'Opções da ferramenta', hint: 'Modo de mesclagem, opacidade e bloqueio da camada ativa.' },
      canvas: { label: 'Tela', hint: 'A imagem é editada em camadas não destrutivas: nada é apagado de verdade.' },
      panel: { label: 'Painel de camadas', hint: 'Organize camadas, adicione máscaras e ajustes sem destruir o original.' },
      timeline: { label: 'Histórico', hint: 'Volte passos anteriores se algo sair errado.' }
    }
  },
  illustrator: {
    app: 'Illustrator', icon: '✒️', accent: '#ff9a00', file: 'logo-vetorial.ai',
    sidebarTitle: 'Ferramentas', sidebar: ['Seleção', 'Caneta', 'Formas', 'Pincel', 'Conta-gotas', 'Arte-final'],
    toolbar: ['Traçado', 'Aderência', 'Alinhar', 'Expandir'],
    panelTitle: 'Aparência', panel: ['Preenchimento', 'Traço', 'Espessura', 'Cantos', 'Efeitos'],
    timeline: ['Camada 1', 'Camada 2', 'Camada 3'],
    canvasTitle: 'Prancheta', canvas: '<div class="mk-vector"><svg viewBox="0 0 120 80"><circle cx="38" cy="40" r="24"/><rect x="58" y="18" width="44" height="44" rx="10"/><path d="M12 70 L60 10 L108 70 Z" fill="none" stroke="currentColor" stroke-width="4"/></svg><span>vetor = matemática, escala sem perder qualidade</span></div>',
    zones: {
      sidebar: { label: 'Ferramentas', hint: 'A Caneta cria curvas por pontos de ancoragem e alças.' },
      toolbar: { label: 'Barra de controle', hint: 'Ajusta traçado, aderência e alinhamento do objeto selecionado.' },
      canvas: { label: 'Prancheta', hint: 'Desenhe em formas fechadas; use Pathfinder para unir e subtrair.' },
      panel: { label: 'Aparência', hint: 'Controle preenchimento, traço, espessura e efeitos ao vivo.' },
      timeline: { label: 'Camadas', hint: 'Separe fundo, símbolo e tipografia em camadas nomeadas.' }
    }
  },
  figma: {
    app: 'Figma', icon: '🧩', accent: '#a259ff', file: 'app-design.fig',
    sidebarTitle: 'Camadas', sidebar: ['Frame Home', 'Header', 'Card', 'Button/Primary', 'Navbar'],
    toolbar: ['Mover', 'Frame', 'Forma', 'Texto', 'Comentário', 'Apresentar'],
    panelTitle: 'Propriedades', panel: ['Auto Layout', 'Preenchimento', 'Borda', 'Efeito', 'Variantes'],
    timeline: ['Desktop 1440', 'Mobile 390', 'Componentes'],
    canvasTitle: 'Frame Desktop', canvas: '<div class="mk-ui"><div class="mk-ui-nav"></div><div class="mk-ui-hero"></div><div class="mk-ui-row"><div></div><div></div><div></div></div></div>',
    zones: {
      sidebar: { label: 'Camadas e assets', hint: 'Frames, componentes e grupos aparecem aqui em árvore.' },
      toolbar: { label: 'Ferramentas', hint: 'Ative o modo Componente (Ctrl+Alt+K) para reutilizar elementos.' },
      canvas: { label: 'Canvas', hint: 'Crie frames para cada tela; arraste componentes para instanciar.' },
      panel: { label: 'Design/Prototype', hint: 'Defina Auto Layout, cores, variantes e conexões de protótipo.' },
      timeline: { label: 'Páginas e protótipo', hint: 'Organize fluxos e teste a navegação clicando em Apresentar.' }
    }
  },
  lightroom: {
    app: 'Lightroom', icon: '🌄', accent: '#61c9f4', file: 'ensaio-006.dng',
    sidebarTitle: 'Ferramentas', sidebar: ['Biblioteca', 'Revelar', 'Recortar', 'Máscaras', 'Remoção', 'Exportar'],
    toolbar: ['Antes/Depois', 'Presets', 'Sincronizar', 'Copiar ajustes'],
    panelTitle: 'Ajustes básicos', panel: ['Exposição', 'Contraste', 'Sombras', 'Temperatura', 'Clareza'],
    timeline: ['Foto 01', 'Foto 02', 'Foto 03', 'Foto 04'],
    canvasTitle: 'Revelação', canvas: '<div class="mk-photo"><i></i><i></i><i></i><span>antes ↔ depois: histograma e ajustes não destrutivos</span></div>',
    zones: {
      sidebar: { label: 'Módulos', hint: 'Biblioteca organiza; Revelar edita; Exportar gera os arquivos finais.' },
      toolbar: { label: 'Barra rápida', hint: 'Compare antes/depois e sincronize ajustes entre fotos do mesmo ensaio.' },
      canvas: { label: 'Foto', hint: 'Comece pela exposição e balanço de branco; depois corrija cor e detalhe.' },
      panel: { label: 'Ajustes', hint: 'Exposição, contraste, sombras, temperatura e clareza guiam o olhar.' },
      timeline: { label: 'Filmstrip', hint: 'Navegue pelas fotos e marque as melhores com estrelas e cores.' }
    }
  },
  capcut: {
    app: 'CapCut', icon: '🎬', accent: '#ff4d6d', file: 'reels-01',
    sidebarTitle: 'Mídia', sidebar: ['Mídia', 'Áudio', 'Texto', 'Efeitos', 'Transições', 'Legendas'],
    toolbar: ['Proporção 9:16', 'Encaixe', 'Velocidade', 'Remover fundo'],
    panelTitle: 'Ajustes do clipe', panel: ['Escala', 'Posição', 'Opacidade', 'Volume', 'Curvas'],
    timeline: ['Vídeo A', 'Vídeo B', 'Trilha sonora', 'Legenda'],
    canvasTitle: 'Prévia 9:16', canvas: '<div class="mk-phone"><div class="mk-phone-video">▶</div><div class="mk-phone-cap">Legenda dinâmica</div><div class="mk-phone-ui">❤ 💬 ↗</div></div>',
    zones: {
      sidebar: { label: 'Mídia e recursos', hint: 'Importe clipes, escolha trilha, legendas automáticas e efeitos.' },
      toolbar: { label: 'Barra do projeto', hint: 'Fixe 9:16, 1:1 ou 16:9 e ajuste velocidade e enquadramento.' },
      canvas: { label: 'Prévia', hint: 'O que você vê aqui é exatamente o que será exportado.' },
      panel: { label: 'Ajustes do clipe', hint: 'Escala, posição, opacidade, volume e curvas do trecho selecionado.' },
      timeline: { label: 'Linha do tempo', hint: 'Corte (split), arraste e ordene clipes; adicione legendas e música.' }
    }
  },
  premiere: {
    app: 'Premiere Pro', icon: '🎞️', accent: '#9999ff', file: 'documentario.prproj',
    sidebarTitle: 'Painéis', sidebar: ['Projeto', 'Origem', 'Efeitos', 'Áudio', 'Legendas', 'Marcadores'],
    toolbar: ['Seleção', 'Faca', 'Deslizar', 'Pena', 'Mão', 'Texto'],
    panelTitle: 'Efeitos e controles', panel: ['Motion', 'Opacidade', 'Lumetri Color', 'Áudio ganho', 'Transição'],
    timeline: ['V1: A-roll', 'V2: B-roll', 'A1: Diálogo', 'A2: Música'],
    canvasTitle: 'Monitor de programa', canvas: '<div class="mk-edit"><div class="mk-edit-pic">16:9</div><div class="mk-edit-bars"><i></i><i></i><i></i><i></i><i></i></div></div>',
    zones: {
      sidebar: { label: 'Painéis', hint: 'Importe, organize bins e abra os efeitos que vai aplicar.' },
      toolbar: { label: 'Ferramentas', hint: 'Faca (C) corta; seleção (V) move; pena cria trajetos de movimento.' },
      canvas: { label: 'Monitor de programa', hint: 'Assista ao resultado da timeline em tempo real.' },
      panel: { label: 'Controles de efeito', hint: 'Ajuste movimento, cor (Lumetri) e níveis de áudio com precisão.' },
      timeline: { label: 'Timeline', hint: 'Separe trilhas de vídeo (V) e áudio (A); use marcadores para organizar a narrativa.' }
    }
  },
  aftereffects: {
    app: 'After Effects', icon: '✨', accent: '#d9a6ff', file: 'motion-intro.aep',
    sidebarTitle: 'Painéis', sidebar: ['Projeto', 'Composição', 'Texto', 'Formas', 'Efeitos', 'Render'],
    toolbar: ['Seleção', 'Mão', 'Zoom', 'Câmera', 'Roto', 'Puppet'],
    panelTitle: 'Propriedades', panel: ['Posição', 'Escala', 'Rotação', 'Opacidade', 'Easy Ease'],
    timeline: ['Camada Título', 'Camada Logo', 'Camada Fundo', 'Composição 1920x1080'],
    canvasTitle: 'Composição', canvas: '<div class="mk-ae"><div class="mk-ae-title">MOTION</div><div class="mk-ae-keys"><i></i><i></i><i></i><i></i></div><div class="mk-ae-curve"></div></div>',
    zones: {
      sidebar: { label: 'Painéis', hint: 'Crie composições, importe assets e adicione efeitos.' },
      toolbar: { label: 'Ferramentas', hint: 'Selecione camadas e ative ferramentas de máscara e marionete.' },
      canvas: { label: 'Composição', hint: 'Pré-visualize a animação; guias e grades ajudam no alinhamento.' },
      panel: { label: 'Transformar', hint: 'Ative o cronômetro para criar keyframes e aplique Easy Ease para suavizar.' },
      timeline: { label: 'Timeline', hint: 'Organize camadas, keyframes e expressões; pré-componha grupos.' }
    }
  },
  obs: {
    app: 'OBS Studio', icon: '📡', accent: '#4dd0e1', file: 'aula-ao-vivo',
    sidebarTitle: 'Cenas', sidebar: ['Cena Aula', 'Cena Câmera', 'Cena Tela', 'Fonte: Microfone', 'Fonte: Captura', 'Fonte: Overlay'],
    toolbar: ['Iniciar transmissão', 'Iniciar gravação', 'Estúdio', 'Configurações'],
    panelTitle: 'Controles', panel: ['Transição', 'Duração', 'Mixer de áudio', 'Filtros'],
    timeline: ['Transmissão', 'Gravação', 'Replay Buffer'],
    canvasTitle: 'Prévia', canvas: '<div class="mk-obs"><div class="mk-obs-frame"><span>LIVE</span></div><div class="mk-obs-chat"><i></i><i></i><i></i></div></div>',
    zones: {
      sidebar: { label: 'Cenas e fontes', hint: 'Cenas agrupam fontes; clique no olho para exibir ou ocultar.' },
      toolbar: { label: 'Controles principais', hint: 'Inicie a transmissão ou gravação; use o modo Estúdio para preparar a cena.' },
      canvas: { label: 'Prévia', hint: 'Arraste e redimensione fontes na prévia; trave para evitar mover sem querer.' },
      panel: { label: 'Controles e mixer', hint: 'Monitore o áudio (evite pico no vermelho) e aplique filtros de ruído.' },
      timeline: { label: 'Status', hint: 'Indicadores de transmissão e gravação: observe taxa de quadros e perda de pacotes.' }
    }
  },
  excel: {
    app: 'Excel', icon: '📊', accent: '#217346', file: 'controle-financeiro.xlsx',
    sidebarTitle: 'Ribbon', sidebar: ['Arquivo', 'Página Inicial', 'Inserir', 'Fórmulas', 'Dados', 'Revisão'],
    toolbar: ['fx Barra de fórmulas', 'Classificar', 'Filtrar', 'Formatar como tabela'],
    panelTitle: 'Formatar célula', panel: ['Número', 'Alinhamento', 'Preenchimento', 'Borda', 'Proteção'],
    timeline: ['Planilha1', 'Resumo', 'Dashboard'],
    canvasTitle: 'Planilha', canvas: '<div class="mk-grid"><div class="mk-grid-row mk-grid-head"><i>A</i><i>B</i><i>C</i><i>D</i></div><div class="mk-grid-row"><i>Data</i><i>Receita</i><i>Custo</i><i>Lucro</i></div><div class="mk-grid-row"><i>01/03</i><i>4200</i><i>2100</i><i>=B2-C2</i></div><div class="mk-grid-row"><i>02/03</i><i>3800</i><i>1900</i><i>=SOMA(B2:B3)</i></div></div>',
    zones: {
      sidebar: { label: 'Ribbon', hint: 'Cada aba agrupa comandos: Dados para tabela dinâmica, Fórmulas para auditoria.' },
      toolbar: { label: 'Barra de fórmulas', hint: 'Mostra o conteúdo real da célula: valores calculados aparecem na planilha, fórmulas aqui.' },
      canvas: { label: 'Planilha', hint: 'Transforme o intervalo em Tabela (Ctrl+T) para referências estruturadas e fórmulas que crescem sozinhas.' },
      panel: { label: 'Formatar células', hint: 'Defina moeda, percentual, alinhamento e proteção de células de fórmula.' },
      timeline: { label: 'Abas', hint: 'Separe dados brutos, cálculos e dashboard em abas distintas.' }
    }
  },
  powerbi: {
    app: 'Power BI Desktop', icon: '📈', accent: '#f2c811', file: 'painel-vendas.pbix',
    sidebarTitle: 'Exibição', sidebar: ['Relatório', 'Dados', 'Modelo', 'DAX', 'Atualizar'],
    toolbar: ['Obter dados', 'Transformar dados', 'Atualizar', 'Publicar'],
    panelTitle: 'Campos e visuais', panel: ['Faturamento', 'Região', 'Mês', 'Meta', 'Medida DAX'],
    timeline: ['Página 1: Visão Geral', 'Página 2: Vendas', 'Página 3: Clientes'],
    canvasTitle: 'Tela do relatório', canvas: '<div class="mk-bi"><div class="mk-bi-kpi"><b>R$ 1,2 mi</b><span>Faturamento</span></div><div class="mk-bi-chart"><i style="height:40%"></i><i style="height:70%"></i><i style="height:55%"></i><i style="height:90%"></i><i style="height:65%"></i></div></div>',
    zones: {
      sidebar: { label: 'Modos de exibição', hint: 'Relatório mostra visuais; Dados mostra tabelas; Modelo mostra relacionamentos.' },
      toolbar: { label: 'Página Inicial', hint: 'Obter dados → Transformar (Power Query) → Modelar → Visualizar → Publicar.' },
      canvas: { label: 'Relatório', hint: 'Arraste campos e medidas para criar KPIs, gráficos e filtros (slicers).' },
      panel: { label: 'Dados e visuais', hint: 'Marque campos para o visual selecionado e crie medidas DAX reutilizáveis.' },
      timeline: { label: 'Páginas', hint: 'Uma página por pergunta de negócio: visão geral, tendência, detalhamento.' }
    }
  },
  notion: {
    app: 'Notion', icon: '🗂️', accent: '#e5e5e5', file: 'Segundo Cerebro',
    sidebarTitle: 'Workspace', sidebar: ['Início', 'Capturas', 'Projetos', 'Estudos', 'Biblioteca', 'Arquivo'],
    toolbar: ['+ Novo', 'Filtro', 'Ordenar', 'Visualização'],
    panelTitle: 'Propriedades', panel: ['Status', 'Prazo', 'Área', 'Prioridade', 'Tags'],
    timeline: ['Hoje', 'Esta semana', 'Banco de ideias'],
    canvasTitle: 'Projetos', canvas: '<div class="mk-notion"><div class="mk-notion-row"><b>Curso Python</b><span>Em andamento</span></div><div class="mk-notion-row"><b>Portfólio</b><span>A fazer</span></div><div class="mk-notion-row"><b>Leituras</b><span>Concluído</span></div></div>',
    zones: {
      sidebar: { label: 'Barra lateral', hint: 'Mantenha poucas páginas de topo: captura, projetos, estudos e arquivo.' },
      toolbar: { label: 'Controles do banco', hint: 'Crie visualizações de tabela, quadro, calendário e galeria do mesmo banco de dados.' },
      canvas: { label: 'Página', hint: 'Blocos viram tabelas, listas e callouts; use / para inserir qualquer bloco.' },
      panel: { label: 'Propriedades', hint: 'Padronize status, prazos, área e prioridade para filtrar fácil.' },
      timeline: { label: 'Visões', hint: 'Separe visões do mesmo banco: hoje, semana, concluídos e ideias.' }
    }
  },
  vscode: {
    app: 'VS Code', icon: '💻', accent: '#007acc', file: 'app.js',
    sidebarTitle: 'Explorador', sidebar: ['src/', 'index.html', 'app.js', 'style.css', 'package.json', 'Testes'],
    toolbar: ['Arquivo', 'Editar', 'Seleção', 'Executar', 'Terminal'],
    panelTitle: 'Extensões', panel: ['Prettier', 'ESLint', 'GitLens', 'Live Server', 'Error Lens'],
    timeline: ['PROBLEMAS 0', 'TERMINAL', 'SAÍDA', 'PORTAS'],
    canvasTitle: 'Editor', canvas: '<div class="mk-code"><div><i>1</i><span><b>const</b> app = <em>document</em>.<u>querySelector</u>(<q>#app</q>);</span></div><div><i>2</i><span><b>function</b> <u>init</u>() {</span></div><div><i>3</i><span>&nbsp;&nbsp;<b>return</b> app;</span></div><div><i>4</i><span>}</span></div></div>',
    zones: {
      sidebar: { label: 'Explorador', hint: 'Abra a pasta do projeto (não apenas um arquivo) para Git e terminal funcionarem bem.' },
      toolbar: { label: 'Comandos', hint: 'Ctrl+Shift+P abre a paleta de comandos: qualquer ação vira busca.' },
      canvas: { label: 'Editor', hint: 'Ctrl+P busca arquivos; F12 vai à definição; Alt+Shift+F formata.' },
      panel: { label: 'Extensões', hint: 'Instale apenas o necessário: Prettier, ESLint, GitLens e suporte à linguagem.' },
      timeline: { label: 'Painel inferior', hint: 'Terminal integrado (Ctrl+`) e aba Problemas mostram erros em tempo real.' }
    }
  },
  github: {
    app: 'GitHub', icon: '🐙', accent: '#6e40c9', file: 'meu-projeto',
    sidebarTitle: 'Repositório', sidebar: ['Code', 'Issues', 'Pull requests', 'Actions', 'Projects', 'Wiki'],
    toolbar: ['main ▾', 'New file', 'Add file', 'Code ▾'],
    panelTitle: 'Revisão', panel: ['Files changed', 'Checks', 'Reviewers', 'Labels', 'Merge'],
    timeline: ['Commits', 'Branches', 'Tags'],
    canvasTitle: 'Pull request', canvas: '<div class="mk-gh"><div class="mk-gh-pr"><b>#12 Adiciona tutorial de Canva</b><span>3 commits · 2 arquivos alterados</span></div><div class="mk-gh-diff"><i>+ novo tutorial</i><i>- texto obsoleto</i></div></div>',
    zones: {
      sidebar: { label: 'Abas do repositório', hint: 'Código, issues, pull requests e actions organizam o trabalho.' },
      toolbar: { label: 'Branch e arquivos', hint: 'Crie uma branch por tarefa e nunca trabalhe direto na main em equipe.' },
      canvas: { label: 'Conteúdo', hint: 'Commits pequenos e mensagens claras contam a história da mudança.' },
      panel: { label: 'Revisão do PR', hint: 'Leia o diff, responda comentários, aguarde checks verdes e só então faça merge.' },
      timeline: { label: 'Histórico', hint: 'Commits, branches e tags documentam a evolução do projeto.' }
    }
  },
  wordpress: {
    app: 'WordPress', icon: '🌍', accent: '#21759b', file: 'meu-site.com/wp-admin',
    sidebarTitle: 'Painel', sidebar: ['Posts', 'Mídia', 'Páginas', 'Aparência', 'Plugins', 'Configurações'],
    toolbar: ['+ Novo', 'Personalizar', 'Editar página', 'Visualizar'],
    panelTitle: 'Publicação', panel: ['Status', 'Visibilidade', 'Publicar em', 'Permalink', 'Categorias'],
    timeline: ['Rascunho', 'Revisão', 'Publicado'],
    canvasTitle: 'Editor de blocos', canvas: '<div class="mk-wp"><div class="mk-wp-hero">Título do site</div><div class="mk-wp-block">Bloco de parágrafo…</div><div class="mk-wp-block mk-wp-img">Imagem destacada</div><div class="mk-wp-block">Botão de ação</div></div>',
    zones: {
      sidebar: { label: 'Menu do admin', hint: 'Páginas para conteúdo fixo; Posts para artigos; Aparência para tema e menus.' },
      toolbar: { label: 'Barra superior', hint: '+ Novo cria conteúdo; Personalizar abre o editor de tema.' },
      canvas: { label: 'Editor', hint: 'Monte páginas com blocos; use título H1 único e imagens otimizadas.' },
      panel: { label: 'Publicação', hint: 'Revise status, permalink, categoria e imagem destacada antes de publicar.' },
      timeline: { label: 'Ciclo', hint: 'Rascunho → revisão de leitura → publicação → divulgação.' }
    }
  },
  ga4: {
    app: 'Google Analytics 4', icon: '📈', accent: '#f9ab00', file: 'propriedade-site',
    sidebarTitle: 'Relatórios', sidebar: ['Tempo real', 'Aquisição', 'Engajamento', 'Retenção', 'Monetização', 'Explorar'],
    toolbar: ['Período ▾', 'Comparar', 'Adicionar comparação', 'Compartilhar'],
    panelTitle: 'Dimensões', panel: ['Origem/mídia', 'Sessão', 'Usuário', 'Evento', 'Conversão'],
    timeline: ['Visão geral', 'Páginas', 'Eventos', 'Funil'],
    canvasTitle: 'Relatório', canvas: '<div class="mk-ga"><div class="mk-ga-kpi"><b>12,4 mil</b><span>Usuários ativos</span></div><div class="mk-ga-chart"><i style="height:35%"></i><i style="height:60%"></i><i style="height:45%"></i><i style="height:80%"></i><i style="height:55%"></i><i style="height:95%"></i></div></div>',
    zones: {
      sidebar: { label: 'Relatórios', hint: 'Comece por Aquisição (de onde vêm) e Engajamento (o que fazem).' },
      toolbar: { label: 'Período e comparação', hint: 'Sempre compare períodos equivalentes para não tirar conclusões erradas.' },
      canvas: { label: 'Cartões', hint: 'Clique em um cartão para detalhar por dimensão; use Explorar para relatórios próprios.' },
      panel: { label: 'Dimensões e métricas', hint: 'Sessão, usuário, evento e conversão são a base; evite métricas de vaidade.' },
      timeline: { label: 'Temas', hint: 'Funil: aquisição → engajamento → conversão → retenção.' }
    }
  },
  metaads: {
    app: 'Meta Ads Manager', icon: '📣', accent: '#1877f2', file: 'campanha-lancamento',
    sidebarTitle: 'Estrutura', sidebar: ['Campanha', 'Conjunto de anúncios', 'Anúncio 1', 'Anúncio 2', 'Anúncio 3'],
    toolbar: ['Criar', 'Editar', 'Duplicar', 'Regras automáticas'],
    panelTitle: 'Público e orçamento', panel: ['Objetivo', 'Público', 'Posicionamentos', 'Orçamento', 'Otimização'],
    timeline: ['Rascunho', 'Em análise', 'Ativo', 'Pausado'],
    canvasTitle: 'Prévia do anúncio', canvas: '<div class="mk-ads"><div class="mk-ad-card"><div class="mk-ad-img">criativo 4:5</div><b>Título do anúncio</b><span>Texto curto com benefício + chamada para ação</span><div class="mk-ad-cta">Saiba mais</div></div><div class="mk-ad-metrics"><i>CTR</i><i>CPC</i><i>CPA</i><i>ROAS</i></div></div>',
    zones: {
      sidebar: { label: 'Hierarquia', hint: 'Campanha = objetivo; conjunto = público, orçamento e posicionamentos; anúncio = criativo.' },
      toolbar: { label: 'Ações', hint: 'Crie, duplique testes e use regras automáticas para pausar o que não performa.' },
      canvas: { label: 'Prévia e métricas', hint: 'Teste um criativo por vez para saber o que causou a diferença.' },
      panel: { label: 'Configuração', hint: 'Defina público, orçamento e evento de otimização antes de publicar.' },
      timeline: { label: 'Status', hint: 'Anúncios passam por análise; evite editar enquanto aprendem.' }
    }
  },
  custodia: {
    app: 'Fluxo de Cadeia de Custódia', icon: '🔗', accent: '#fbbf24', file: 'caso-042',
    sidebarTitle: '10 etapas (CPP 158-B)', sidebar: ['Reconhecimento', 'Isolamento', 'Fixação', 'Coleta', 'Acondicionamento', 'Transporte', 'Recebimento', 'Processamento', 'Armazenamento', 'Descarte'],
    toolbar: ['EPI completo', 'Fotografar', 'Numerar vestígios', 'Lacrar'],
    panelTitle: 'Formulário de custódia', panel: ['Nº do vestígio', 'Data/hora', 'Local', 'Responsável', 'Hash/assinatura'],
    timeline: ['Cena', 'Central de custódia', 'Laboratório', 'Descarte autorizado'],
    canvasTitle: 'Mesa de vestígios', canvas: '<div class="mk-ev"><div class="mk-ev-item"><b>V-01</b><span>Recipiente lacrado · swab</span></div><div class="mk-ev-item"><b>V-02</b><span>Embalagem de papel · projétil</span></div><div class="mk-ev-item"><b>V-03</b><span>Pendrive · saco antiestático</span></div></div>',
    zones: {
      sidebar: { label: 'Etapas legais', hint: 'As dez etapas do art. 158-B devem ser documentadas em sequência, sem atalhos.' },
      toolbar: { label: 'Ações na cena', hint: 'EPI, fotografia, numeração e lacre evitam contaminação e perda de rastreabilidade.' },
      canvas: { label: 'Vestígios', hint: 'Cada vestígio recebe recipiente particularizado, lacrado e rotulado com número único.' },
      panel: { label: 'Registro', hint: 'Quem, quando, onde, por quê e como: toda transferência é assinada e datada.' },
      timeline: { label: 'Trilha do vestígio', hint: 'Cena → central de custódia → laboratório → descarte autorizado, sempre com registro.' }
    }
  },
  dna: {
    app: 'Pipeline de DNA Forense', icon: '🧬', accent: '#34d399', file: 'amostra-042',
    sidebarTitle: 'Fluxo SWGDAM/QAS', sidebar: ['Coleta', 'Extração', 'Quantificação', 'Amplificação (PCR)', 'Eletroforese', 'Interpretação', 'CODIS'],
    toolbar: ['Controle positivo', 'Controle negativo', 'Branco de extração', 'Revisão técnica'],
    panelTitle: 'Limiares validados', panel: ['Analítico (RFU)', 'Estocástico', 'Stutter', 'Drop-out', 'Drop-in'],
    timeline: ['Amostra', 'Perfil', 'Revisão', 'Relatório'],
    canvasTitle: 'Eletroferograma', canvas: '<div class="mk-dna"><div class="mk-dna-peaks"><i style="height:30%"></i><i style="height:80%"></i><i style="height:45%"></i><i style="height:95%"></i><i style="height:38%"></i><i style="height:70%"></i><i style="height:28%"></i></div><div class="mk-dna-loci"><span>D3S1358</span><span>vWA</span><span>FGA</span><span>D8S1179</span></div></div>',
    zones: {
      sidebar: { label: 'Etapas do laboratório', hint: 'Cada etapa tem controles e documentação; nenhuma pula a validação.' },
      toolbar: { label: 'Controles de qualidade', hint: 'Controles positivos, negativos e brancos detectam falhas e contaminação.' },
      canvas: { label: 'Dados brutos', hint: 'Picos representam alelos (STRs); altura em RFU indica quantidade de DNA.' },
      panel: { label: 'Limiares validados', hint: 'Limiares definem o que é alelo real; misturas exigem análise estatística (LR).' },
      timeline: { label: 'Do vestígio ao relatório', hint: 'Coleta → laboratório → revisão técnica → relatório → pesquisa no CODIS.' }
    }
  }
};

function tutorialMockHTML(mockId, activeZone) {
  const m = TUTORIAL_MOCKS[mockId] || TUTORIAL_MOCKS.canva;
  const z = activeZone && m.zones[activeZone];
  const zoneClass = (name) => 'mock-zone mock-' + name + (activeZone === name ? ' hl' : '');
  const chips = (arr) => arr.map((x, i) => '<span class="mock-chip' + (i === 0 ? ' on' : '') + '">' + x + '</span>').join('');
  const sideItems = m.sidebar.map((x, i) => '<div class="mock-item' + (i === 0 ? ' active' : '') + '">' + x + '</div>').join('');
  const panelChips = m.panel.map((x) => '<span class="mock-chip">' + x + '</span>').join('');
  const clips = m.timeline.map((x, i) => '<div class="mock-clip' + (i === 0 ? ' on' : '') + '"><span>' + x + '</span></div>').join('');
  const hint = z
    ? '<b>▶ ' + z.label + ':</b> ' + z.hint
    : 'Interface ilustrativa de <b>' + m.app + '</b> — clique em um passo para destacar a área correspondente.';
  return '<div class="mock-window" style="--mk-accent:' + (m.accent || '#7c6cff') + '">' +
    '<div class="mock-titlebar"><span class="mock-dots"><i></i><i></i><i></i></span><span class="mock-app">' + m.icon + ' ' + m.app + '</span><span class="mock-file">' + (m.file || 'projeto') + '</span></div>' +
    '<div class="mock-body">' +
      '<aside class="' + zoneClass('sidebar') + '" data-zone="sidebar"><div class="mock-zone-title">' + m.sidebarTitle + '</div>' + sideItems + '</aside>' +
      '<div class="mock-main">' +
        '<div class="' + zoneClass('toolbar') + '" data-zone="toolbar">' + chips(m.toolbar) + '</div>' +
        '<div class="' + zoneClass('canvas') + '" data-zone="canvas"><div class="mock-canvas-title">' + m.canvasTitle + '</div>' + (m.canvas || '') + '</div>' +
        '<div class="' + zoneClass('timeline') + '" data-zone="timeline">' + clips + '</div>' +
      '</div>' +
      '<aside class="' + zoneClass('panel') + '" data-zone="panel"><div class="mock-zone-title">' + m.panelTitle + '</div>' + panelChips + '</aside>' +
    '</div>' +
    '<div class="mock-hint" data-mock-hint>' + hint + '</div>' +
  '</div>';
}

const TUTORIALS = [
  {
    id: 'canva-essencial', tool: 'Canva', name: 'Canva do zero: seu primeiro design em 10 minutos', category: 'design', icon: '🎨', color: '#00c4cc', level: 'iniciante', minutes: 25, mockId: 'canva',
    tagline: 'Da página em branco ao arquivo exportado: interface, elementos, alinhamento e exportação.',
    intro: 'Canva é um editor de design por blocos e camadas que roda no navegador. Neste tutorial você domina o fluxo completo: escolher formato, montar a hierarquia visual, alinhar, aplicar a marca e exportar no formato certo para cada canal.',
    steps: [
      { t: 'Crie o projeto no formato certo', d: 'Clique em Criar um design (ou use a barra lateral de Modelos) e escolha o tamanho: 1080 × 1080 px para feed, 1080 × 1920 px para stories/reels, 1920 × 1080 px para apresentação 16:9. Definir o formato correto no início evita reprocessar tudo depois.', zone: 'sidebar', tip: 'Para impressão, use 300 DPI e margem de segurança de 5 mm.' },
      { t: 'Monte o fundo e a hierarquia', d: 'Selecione a página e clique em Fundo para escolher cor sólida, gradiente ou textura. Aplique a regra 60-30-10: cor dominante, cor secundária e cor de destaque. Fundos escuros com texto claro costumam ter mais contraste.', zone: 'toolbar', tip: 'Use a paleta da marca em vez de cores aleatórias.' },
      { t: 'Adicione título e subtítulo', d: 'Pressione T (ou Textos na barra lateral) e digite o título. Diferencie pesos: título em negrito (48–72 pt), subtítulo menor (24–32 pt). Ative a caixa de seleção para arrastar; mantenha no máximo 3 blocos de texto por peça.', zone: 'canvas', tip: 'Evite mais de duas fontes: uma para título, uma para corpo.' },
      { t: 'Insira elementos e respeite as margens', d: 'Vá em Elementos, pesquise formas, ícones e linhas. Arraste para a página e redimensione pelos cantos. Use linhas guias roxas que aparecem automaticamente para alinhar e centralizar. Deixe uma margem interna de pelo menos 60 px.', zone: 'canvas', tip: 'Use o botão Posição para alinhar e distribuir vários elementos por igual.' },
      { t: 'Aplique cores da marca e ajuste fino', d: 'Com o elemento selecionado, abra o painel de Propriedades: troque cor, transparência, posição (X/Y) e, se quiser, ative a Animação (elevar, pulsar, deslizar). Copie o estilo com Ctrl+Alt+C e cole em outros elementos.', zone: 'panel', tip: 'Transparência entre 10% e 20% em formas de fundo cria profundidade sem poluir.' },
      { t: 'Exporte no formato ideal', d: 'Confira o nome do arquivo, vá em Compartilhar → Baixar. Para redes sociais use PNG (qualidade) ou JPG (tamanho menor); para impressão, PDF para impressão com marcas de corte; para vídeo, MP4 1080p. Ative Baixar página atual se houver várias páginas.', zone: 'toolbar', tip: 'Salve uma cópia do template com a marca para reutilizar em novos posts.' }
    ],
    shortcuts: [['T', 'Inserir caixa de texto'], ['R', 'Inserir retângulo'], ['L', 'Inserir linha'], ['Ctrl+D', 'Duplicar elemento selecionado'], ['Ctrl+G', 'Agrupar elementos'], ['Ctrl+Z', 'Desfazer último passo']],
    practice: 'Crie um post 1080 × 1080 anunciando uma aula gratuita: fundo em gradiente, título curto, subtítulo, uma forma de destaque e um botão fake com chamada para ação. Exporte em PNG e publique em uma pasta de portfólio.',
    checklist: ['Defini o formato correto antes de começar', 'Usei no máximo 2 fontes e 3 cores da paleta', 'Alinhei com guias e mantive margens internas', 'Exportei o arquivo no formato certo para o canal'],
    errors: ['Começar sem formato definido e cortar conteúdo na exportação.', 'Exagerar em fontes, cores e animações ao mesmo tempo.', 'Exportar em tamanho gigante quando o destino é um story (use 1080 × 1920 px).'],
    relatedCourses: ['canva', 'cx-design-grafico', 'cx-design-fundamentos', 'cx-design-fundamentos', 'cx-marketing-digital']
  },
  {
    id: 'canva-redes', tool: 'Canva', name: 'Canva para redes sociais: posts, carrosséis e stories que retêm', category: 'design', icon: '📱', color: '#00c4cc', level: 'intermediário', minutes: 35, mockId: 'canva',
    tagline: 'Grade de conteúdo, carrossel com narrativa, capa de Reels e consistência de marca.',
    intro: 'Produzir um post bonito é fácil; manter consistência em dezenas de peças é o que constrói marca. Aqui você aprende um sistema de kits no Canva: marca cadastrada, templates reutilizáveis, carrossel sequencial e exportação em lote.',
    steps: [
      { t: 'Cadastre sua marca no Canva', d: 'Na barra lateral abra Marca → Cores da marca e Fontes da marca. Adicione os códigos HEX da paleta e os logos em PNG com fundo transparente. Com isso, qualquer elemento aplica a identidade em um clique.', zone: 'sidebar', tip: 'Uma paleta com 5 cores (2 principais, 2 neutras, 1 destaque) é suficiente.' },
      { t: 'Escolha o formato da peça', d: 'Use 1080 × 1350 px (retrato 4:5) para feed com mais área útil; 1080 × 1920 px para stories e capas de Reels; 1080 × 1080 px para carrossel clássico. Mantenha o mesmo formato por série para parecer profissional no perfil.', zone: 'sidebar', tip: 'Capas de Reels devem deixar a área central livre para o rosto/imagem.' },
      { t: 'Estruture o gancho nos primeiros segundos', d: 'No topo da peça escreva uma promessa curta e específica (até 8 palavras), em fonte grande. Abaixo, um apoio com uma frase de contexto. Capriche no contraste: texto claro em fundo escuro ou vice-versa.', zone: 'canvas', tip: 'Teste lendo no celular de longe: se não entender em 2 segundos, aumente a fonte.' },
      { t: 'Monte carrossel como história', d: 'Crie 5 a 7 páginas: capa (promessa), problema, 3 páginas de conteúdo (1 ideia por página), resumo e chamada para ação. Use o painel de Páginas para duplicar layouts e manter a mesma posição de título e indicador de página (1/6).', zone: 'timeline', tip: 'Mantenha a repetição: mesmo local de título, mesma cor de destaque.' },
      { t: 'Refine tipografia e alinhamento', d: 'Selecione cada bloco e ajuste no painel de Propriedades: espaçamento de letras para títulos em caixa alta (2–6%) e altura de linha entre 1,2 e 1,4. Alinhe tudo com a régua e distribua margens iguais nas bordas.', zone: 'panel', tip: 'Crie um retângulo invisível (transparência 0%) para centralizar com precisão.' },
      { t: 'Exporte em lote e programe', d: 'Baixe todas as páginas como PNG (ou PDF padrão para documento). Para Reels, exporte MP4 com animação leve. Organize tudo em uma pasta compartilhada do projeto e use um calendário editorial para publicar.', zone: 'toolbar', tip: 'Nomeie arquivos com data e objetivo: 2026-03-10_carrossel_python-p1.png.' }
    ],
    shortcuts: [['Ctrl+Shift+S', 'Salvar modelo compartilhado'], ['Ctrl+Alt+C', 'Copiar estilo'], ['Ctrl+Alt+V', 'Colar estilo'], ['Ctrl+Alt+K', 'Duplicar página'], ['Esc', 'Sair da edição de texto']],
    practice: 'Monte um carrossel de 6 páginas sobre 3 dicas de produtividade usando a mesma marca: capa, problema, três dicas e CTA final. Exporte como PNG e escreva a legenda com gancho, contexto e chamada para salvar.',
    checklist: ['Cadastrei cores e fontes da marca', 'Mantive o mesmo formato e grid em todas as páginas', 'Cada página tem uma única ideia principal', 'Exportei todas as páginas e escrevi a legenda'],
    errors: ['Misturar fontes e cores a cada página, quebrando a identidade visual.', 'Colocar parágrafos longos na imagem em vez de dividir em páginas.', 'Esquecer a área segura dos stories (bordas superior e inferior ficam atrás da interface).'],
    relatedCourses: ['canva', 'cx-marketing-digital', 'cx-marketing-digital', 'social-media', 'cx-comunicacao-social']
  },
  {
    id: 'canva-apresentacao', tool: 'Canva', name: 'Apresentações profissionais no Canva: do roteiro ao modo apresentador', category: 'design', icon: '📽️', color: '#00c4cc', level: 'intermediário', minutes: 30, mockId: 'canva',
    tagline: 'Storytelling em slides, grid consistente, gráficos simples e apresentação ao vivo.',
    intro: 'Uma boa apresentação é 70% estrutura e 30% design. Neste tutorial você transforma um roteiro em slides claros, com hierarquia visual, dados simples e recursos de apresentação ao vivo do Canva.',
    steps: [
      { t: 'Escreva o roteiro em 5 blocos', d: 'Antes de abrir o editor, defina: gancho (problema), contexto, solução, evidências e chamada final. Coloque 1 ideia por slide e transforme cada bloco em título de slide. A apresentação 16:9 (1920 × 1080 px) é o padrão para projetores e telas.', zone: 'sidebar', tip: 'Se o slide precisa de mais de 30 palavras, ele está fazendo o trabalho de um documento.' },
      { t: 'Defina o tema visual e o fundo', d: 'Escolha um modelo limpo ou comece em branco e defina fundo (escuro ou claro) e paleta. Use no máximo 2 cores de destaque. Aplicar o tema antes de escrever evita retrabalho visual.', zone: 'toolbar', tip: 'Combine com o logotipo da instituição em versão que tenha contraste.' },
      { t: 'Aplique a regra do título observável', d: 'Cada slide deve ter um título que é a conclusão da ideia: em vez de Resultados, use Crescemos 32% no trimestre. Título entre 36 e 54 pt, corpo entre 20 e 28 pt. Nunca projete fonte menor que 18 pt.', zone: 'canvas', tip: 'Títulos como frases completas ajudam o público a acompanhar mesmo se se distrair.' },
      { t: 'Adicione dados com gráficos simples', d: 'Vá em Elementos → Gráficos e escolha barras ou linha. Insira apenas os dados necessários e destaque em cor de acento a barra ou ponto mais importante. Escreva uma frase de leitura ao lado do gráfico.', zone: 'canvas', tip: 'Gráfico de pizza só com até 4 categorias; para comparação, prefira barras horizontais.' },
      { t: 'Padronize posições e transições', d: 'Use o painel de Propriedades para alinhar títulos na mesma posição em todos os slides (X e Y fixos). Adicione transições suaves (Deslizar ou Dissolver) com duração de 0,3 a 0,5 s — sem efeitos exagerados. Duplique o slide base para os próximos.', zone: 'panel', tip: 'Selecione todos os slides iguais com Shift+clique para aplicar o mesmo alinhamento.' },
      { t: 'Apresente com modo apresentador e cronômetro', d: 'Clique em Apresentar → Modo apresentador: você vê notas, próximo slide e cronômetro enquanto o público vê só o slide. Ative também as notas do apresentador em cada slide. Exporte em PDF para enviar e em PPTX se precisarem editar.', zone: 'toolbar', tip: 'Ensaie uma vez cronometrando: 1 slide a cada 60–90 segundos é um bom ritmo.' }
    ],
    shortcuts: [['Page Down / →', 'Próximo slide em apresentação'], ['B', 'Tela preta (pausa visual)'], ['Ctrl+Enter', 'Apresentar'], ['Alt+arrastar', 'Duplicar elemento'], ['Ctrl+;', 'Mostrar/ocultar guias']],
    practice: 'Converta um resumo de artigo ou projeto em 6 slides: capa, problema, solução, dados, evidências e CTA. Apresente em 4 minutos usando o modo apresentador e receba feedback de uma pessoa.',
    checklist: ['Cada slide tem apenas uma ideia e um título em forma de conclusão', 'Fonte mínima 18 pt e contraste alto', 'Gráficos com leitura escrita ao lado', 'Ensaiado com cronômetro e notas do apresentador'],
    errors: ['Copiar texto do documento para os slides.', 'Usar animações e transições em excesso.', 'Gráficos sem título nem contexto de leitura.'],
    relatedCourses: ['canva', 'cx-design-grafico', 'cx-comunicacao-ciencia', 'cx-comunicacao-corporativa', 'harvard-writing']
  }
];
