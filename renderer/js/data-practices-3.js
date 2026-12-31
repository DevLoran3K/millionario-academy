/* ============ PRÁTICAS PROFISSIONAIS — Termux & Linux no Android ============
   Receitas específicas usadas pelos laboratórios das aulas (university.js).
   Cada receita: title, goal, pre (comandos/config comentados), steps
   (o que fazer + por que + como verificar), check e errors.
   Segurança: use o seu próprio aparelho, instale apenas de fontes oficiais
   (F-Droid/GitHub), faça backup das configurações e nunca teste redes ou
   serviços de terceiros sem autorização. Nada aqui exige root. */

PRACTICAL_RECIPES.push(
  {
    domain: 'termux', re: /instalacao|f-droid|primeiro terminal|termux-setup-storage|armazenamento|nao-root|nao root|root e nao-root|root\b/,
    title: 'Termux — instalação segura, armazenamento e primeiro terminal', tool: 'Termux (F-Droid)',
    goal: 'Instalar o Termux de fonte oficial, atualizar os pacotes, liberar o armazenamento e deixar um ambiente de laboratório organizado no celular.',
    pre: `# 1) Instale Termux e Termux:API pelo F-Droid (evite APK de site aleatório)
# 2) Abra o terminal e atualize os repositórios:
pkg update && pkg upgrade -y
# 3) Libere o armazenamento compartilhado e autorize no Android:
termux-setup-storage
# 4) Registre o ambiente no seu diário de laboratório:
termux-info | tee ~/storage/shared/termux-ambiente.txt
# 5) Crie a pasta de trabalho e comprove a escrita:
mkdir -p ~/lab/primeiros-passos/evidencias
echo "ok em $(date -Is)" >> ~/lab/primeiros-passos/evidencias/diario.txt
# 6) Veja os atalhos de armazenamento criados:
ls -la ~/storage`,
    steps: [
      ['Instale apenas de fonte oficial', 'Baixe o Termux e o complemento Termux:API pelo F-Droid ou pelas releases do GitHub do projeto. <strong>Por quê:</strong> a versão antiga da Play Store está descontinuada e não recebe correções de segurança. <strong>Como verificar:</strong> o app abre normalmente e pkg --version responde no terminal.'],
      ['Atualize os pacotes antes de qualquer coisa', 'Rode pkg update e depois pkg upgrade -y, lendo os avisos sobre arquivos de configuração alterados. <strong>Por quê:</strong> pacotes antigos causam erros de dependência em Python, Node e Git. <strong>Como verificar:</strong> a última linha informa que não há atualizações pendentes.'],
      ['Libere o armazenamento com consciência', 'Execute termux-setup-storage e autorize o acesso na caixa de diálogo do Android; entenda que ~/storage/shared dá acesso à pasta compartilhada. <strong>Por quê:</strong> você precisa importar e exportar arquivos sem expor o resto do aparelho. <strong>Como verificar:</strong> ls ~/storage lista dcim, downloads, movies e shared.'],
      ['Crie a estrutura do laboratório', 'Monte ~/lab/nome-da-pratica/evidencias, escreva um arquivo de teste e confira o conteúdo com cat. <strong>Por quê:</strong> separar dados de laboratório de arquivos pessoais evita bagunça e perda de evidências. <strong>Como verificar:</strong> cat no diario.txt mostra a data e a palavra ok.'],
      ['Entenda root e não-root', 'Verifique com id e whoami o seu usuário sandbox e leia por que o Termux funciona sem root. <strong>Por quê:</strong> a maioria das práticas não precisa de root e rodar como root aumenta o risco. <strong>Como verificar:</strong> você explica a diferença entre um app sandbox e um aparelho com root.'],
      ['Documente e faça backup inicial', 'Copie ~/.termux e as configurações que criar para uma pasta de backup e anote no diário as versões instaladas. <strong>Por quê:</strong> ao trocar de celular existe um caminho rápido para restaurar o ambiente. <strong>Como verificar:</strong> o backup existe em ~/lab/backup-termux e contém os arquivos esperados.']
    ],
    check: ['Termux e Termux:API instalados de fonte oficial e pacotes atualizados.', 'termux-setup-storage autorizado e pastas ~/storage visíveis.', 'Laboratório criado com diario.txt e ambiente registrado.', 'Diferença entre sandbox sem root e root explicada no diário.'],
    errors: ['Instalar um Termux modificado de sites de download de APK e expor o aparelho.', 'Conceder acesso ao armazenamento sem entender que a pasta compartilhada fica legível pelo app.', 'Sair do terminal durante o pkg upgrade e deixar pacotes pela metade.']
  },
  {
    domain: 'termux', re: /\bpkg\b|gerenciamento de pacotes|repositorios|espelhos|mirror|instalar pacotes|remover pacotes/,
    title: 'pkg e gerenciamento de pacotes no Termux', tool: 'pkg / apt',
    goal: 'Instalar, listar, atualizar e remover pacotes com pkg, trocar de espelho quando necessário e manter o ambiente enxuto e reproduzível.',
    pre: `# Atualize o índice e os pacotes instalados:
pkg update && pkg upgrade -y
# Procure um pacote antes de instalar:
pkg search editor
# Instale só o necessário para a prática:
pkg install -y git curl nano
# Liste o que está instalado (útil para backup do ambiente):
pkg list-installed | tee ~/lab/pacotes-instalados.txt
# Veja informações de um pacote:
pkg show git
# Remova o que não usa mais:
pkg uninstall -y nano
# Se os downloads falharem, escolha outro espelho:
termux-change-repo
# Limpe o cache de pacotes:
pkg autoclean`,
    steps: [
      ['Atualize índices e pacotes em sequência', 'Rode pkg update e pkg upgrade separadamente, lendo a lista do que será alterado. <strong>Por quê:</strong> atualizar depois de instalar mistura versões e dificulta diagnosticar erros. <strong>Como verificar:</strong> os dois comandos terminam sem erro e sem atualizações pendentes.'],
      ['Pesquise antes de instalar', 'Use pkg search termo para descobrir o nome exato do pacote e pkg show pacote para ver versão, dependências e tamanho. <strong>Por quê:</strong> nomes mudam entre repositórios (python, nodejs-lts, neovim) e errar gera comando não encontrado. <strong>Como verificar:</strong> o nome encontrado existe em pkg show.'],
      ['Instale com o mínimo necessário', 'Instale um pacote por vez ou em grupo pequeno com pkg install -y e leia as mensagens sobre dependências. <strong>Por quê:</strong> pacotes grandes ocupam espaço e trazem serviços que você talvez não use. <strong>Como verificar:</strong> command -v no binário e execução da versão (--version).'],
      ['Registre o estado do ambiente', 'Salve pkg list-installed em um arquivo e version isso no seu backup. <strong>Por quê:</strong> reproduzir o ambiente em outro aparelho fica trivial a partir da lista de pacotes. <strong>Como verificar:</strong> o arquivo tem os pacotes da prática e fica salvo no laboratório.'],
      ['Remova e limpe com critério', 'Desinstale o que não usa com pkg uninstall e rode pkg autoclean; confira antes o que será removido. <strong>Por quê:</strong> menos pacotes significam menos atualizações e menos superfície de risco. <strong>Como verificar:</strong> pkg list-installed já não mostra o pacote removido.'],
      ['Resolva falhas de repositório', 'Se aparecer erro de download, rode termux-change-repo e escolha outro espelho de Mirrors by termux.dev; depois repita pkg update. <strong>Por quê:</strong> espelhos regionais podem estar lentos ou fora do ar. <strong>Como verificar:</strong> pkg update conclui e pkg install volta a funcionar.']
    ],
    check: ['pkg update e pkg upgrade executados sem erro.', 'Pacotes da prática instalados e versões registradas no arquivo de ambiente.', 'Lista pkg list-installed salva no laboratório.', 'Pacote desnecessário removido e cache limpo.'],
    errors: ['Instalar dezenas de pacotes de tutorial aleatório e encher o armazenamento.', 'Rodar pkg upgrade interativo sem acompanhar os arquivos de configuração alterados.', 'Misturar pkg de repositório externo não confiável e quebrar as assinaturas do ambiente.']
  },
  {
    domain: 'termux', re: /navegacao|arquivos e diretorios|permissoes chmod|chmod|chown|links simb|editores de texto|\bnano\b|\bvim\b|compactacao|\btar\b|\bgrep\b|\bfind\b|scripts em shell|variaveis|funcoes/,
    title: 'Shell, arquivos e permissões no Termux', tool: 'Bash / coreutils',
    goal: 'Navegar, criar, editar, buscar, compactar e proteger arquivos no terminal do Android com comandos essenciais e permissões corretas.',
    pre: `# Navegação e inspeção:
pwd; ls -lah; cd ~/lab; mkdir -p projeto/{notas,scripts,dados}
# Criar e editar:
echo "minha primeira nota" > projeto/notas/ideia.md
nano projeto/notas/ideia.md   # salve com Ctrl+O, Enter e saia com Ctrl+X
# Permissões: r=4, w=2, x=1 (dono, grupo, outros)
chmod 600 projeto/notas/ideia.md
chmod 700 projeto/scripts
# Link simbólico:
ln -s ~/lab/projeto/notas ~/notas-lab
# Buscar e compactar:
grep -rn "nota" projeto/
find projeto -type f -name "*.md"
tar -czf ~/lab/projeto-backup.tar.gz -C ~/lab projeto`,
    steps: [
      ['Navegue com orientação', 'Pratique pwd, ls -lah, cd e cd .., observe onde está antes de criar ou remover algo. <strong>Por quê:</strong> quase todo acidente no terminal acontece por estar na pasta errada. <strong>Como verificar:</strong> você identifica a pasta atual e lista o conteúdo com tamanhos legíveis.'],
      ['Crie e edite arquivos no terminal', 'Monte a árvore projeto/notas, projeto/scripts e projeto/dados, escreva com echo e edite no nano ou vim. <strong>Por quê:</strong> saber editar sem editor gráfico é pré-requisito para configurar qualquer serviço. <strong>Como verificar:</strong> cat no arquivo mostra exatamente o texto salvo.'],
      ['Aplique permissões com lógica numérica', 'Use chmod 600 em arquivos privados, 700 em pastas de scripts e 755 em programas executáveis; teste criar um link simbólico com ln -s. <strong>Por quê:</strong> permissão errada expõe dados ou impede a execução. <strong>Como verificar:</strong> ls -l mostra os bits rwx esperados e o link aponta para o destino certo.'],
      ['Busque com grep e find', 'Encontre uma palavra em vários arquivos com grep -rn e localize arquivos por padrão com find -type f -name. <strong>Por quê:</strong> localizar rapidamente é metade do diagnóstico de erro. <strong>Como verificar:</strong> o resultado lista apenas os caminhos e linhas esperados.'],
      ['Compacte e restaure um backup', 'Gere um .tar.gz de uma pasta, liste o conteúdo com tar -tzf e extraia em um diretório temporário para conferir. <strong>Por quê:</strong> backup que não é testado não serve como backup. <strong>Como verificar:</strong> os arquivos restaurados batem com os originais usando diff -r.'],
      ['Escreva um script com funções', 'Crie scripts/relatorio.sh com variáveis, uma função que conta linhas e o shebang correto, dê permissão com chmod +x e execute. <strong>Por quê:</strong> automatizar tarefas repetitivas é o começo da produtividade no Termux. <strong>Como verificar:</strong> o script imprime a contagem correta para dois arquivos diferentes.']
    ],
    check: ['Estrutura projeto/ criada e navegação sem usar caminhos absolutos.', 'Arquivo editado no nano/vim com permissão 600 e pasta de scripts 700.', 'Busca com grep -rn e find retornando os resultados esperados.', 'Backup .tar.gz gerado, listado e restaurado com diff sem diferenças.', 'Script com variável, função e permissão de execução funcionando.'],
    errors: ['Executar rm -rf em variável vazia ou na pasta errada sem conferir com pwd e ls.', 'Usar chmod 777 em tudo: qualquer app ou usuário pode alterar os arquivos.', 'Criar link simbólico com caminho relativo errado e achar que o arquivo sumiu.']
  },
  {
    domain: 'termux', re: /zsh|oh-my-zsh|shell padrao|aliases|tema|prompt/,
    title: 'Zsh e Oh My Zsh no Termux: shell padrão, tema e plugins', tool: 'Zsh / Oh My Zsh',
    goal: 'Trocar o shell padrão para zsh, instalar o Oh My Zsh e configurar tema, plugins e aliases úteis sem quebrar o ambiente.',
    pre: `# 1) Instale o zsh e utilitários:
pkg install -y zsh git curl
# 2) Defina o zsh como shell padrão (reabra o Termux depois):
chsh -s zsh
# 3) Instale o Oh My Zsh (leia o instalador antes de executar):
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"
# 4) Edite ~/.zshrc: tema, plugins e aliases
nano ~/.zshrc
#   ZSH_THEME="robbyrussell"
#   plugins=(git termux debian python)
#   alias ll="ls -lah"
#   alias lab="cd ~/lab"
# 5) Aplique as mudanças sem fechar o terminal:
source ~/.zshrc
# 6) Guarde suas configurações em um repositório de dotfiles:
mkdir -p ~/dotfiles && cp ~/.zshrc ~/dotfiles/`,
    steps: [
      ['Instale o zsh e confirme a versão', 'Rode pkg install -y zsh e verifique com zsh --version antes de trocar o shell. <strong>Por quê:</strong> validar o binário evita ficar sem shell funcional. <strong>Como verificar:</strong> a versão do zsh é exibida sem erro.'],
      ['Troque o shell padrão com cuidado', 'Use chsh -s zsh, feche e abra o Termux e confira com echo $SHELL. <strong>Por quê:</strong> o Termux só aplica o novo shell em uma sessão nova. <strong>Como verificar:</strong> o prompt muda e $SHELL aponta para o caminho do zsh.'],
      ['Instale o Oh My Zsh lendo o instalador', 'Baixe ou inspecione o install.sh oficial antes de executar e rode o comando de instalação. <strong>Por quê:</strong> executar script remoto sem ler é um risco de segurança. <strong>Como verificar:</strong> ~/.oh-my-zsh existe e o arquivo ~/.zshrc foi criado ou atualizado.'],
      ['Configure tema, plugins e aliases', 'Edite ~/.zshrc definindo ZSH_THEME, plugins (git, termux, python) e aliases como ll e lab; aplique com source ~/.zshrc. <strong>Por quê:</strong> plugins dão produtividade e aliases reduzem comandos longos. <strong>Como verificar:</strong> o novo tema aparece e os aliases executam o esperado.'],
      ['Teste a recuperação de emergência', 'Simule um erro de sintaxe no .zshrc e use zsh --norc para abrir uma sessão limpa e corrigir. <strong>Por quê:</strong> um shell quebrado não pode impedir você de consertar o arquivo. <strong>Como verificar:</strong> você corrige o arquivo e as sessões normais voltam a abrir.'],
      ['Versione suas configurações', 'Copie ~/.zshrc e outros arquivos de configuração para ~/dotfiles, crie um repositório Git e envie para o GitHub. <strong>Por quê:</strong> dotfiles versionados restauram o ambiente em minutos. <strong>Como verificar:</strong> um clone limpo do repositório contém os arquivos esperados.']
    ],
    check: ['zsh instalado e definido como shell padrão (echo $SHELL confirma).', 'Oh My Zsh instalado e tema/plugins/aliases configurados no .zshrc.', 'Sessão nova aplica o tema e os aliases funcionam.', 'Recuperação com zsh --norc testada e dotfiles salvos em ~/dotfiles.'],
    errors: ['Fechar o Termux antes de testar o zsh e ficar com o shell padrão apontando para um binário quebrado.', 'Copiar um .zshrc gigante da internet com plugins não instalados e travar a inicialização.', 'Executar scripts remotos sem ler o conteúdo e sem conferir a origem.']
  },
  {
    domain: 'termux', re: /personalizacao visual|fontes|cores|paleta|termux styl|estilo do terminal|barra de status/,
    title: 'Visual do Termux: fontes, cores, teclas extras e barra de status', tool: 'Termux Styling',
    goal: 'Personalizar fontes, paleta de cores, teclas extras e propriedades do terminal com backup e possibilidade de voltar ao padrão.',
    pre: `# 1) Faça backup das configurações atuais:
mkdir -p ~/lab/backup-termux
cp -r ~/.termux ~/lab/backup-termux/ 2>/dev/null
# 2) Abra as propriedades do terminal:
mkdir -p ~/.termux
nano ~/.termux/termux.properties
#   extra-keys = [['ESC','/','-','HOME'],['TAB','CTRL','ALT','LEFT','DOWN','UP','RIGHT']]
#   use-black-ui = true
#   terminal-cursor-style = block
#   bell-character = ignore
# 3) Fonte: baixe uma fonte monoespaçada (ex.: JetBrains Mono ou Fira Code)
#    e copie para ~/.termux/font.ttf
# 4) Paleta de cores (exemplo de tema escuro):
nano ~/.termux/colors.properties
#   background=#0d1117
#   foreground=#e6edf3
#   cursor=#58a6ff
#   color0=#161b22
#   color1=#ff7b72
#   color2=#7ee787
#   color3=#d29922
#   color4=#58a6ff
#   color5=#bc8cff
#   color6=#39c5cf
#   color7=#b1bac4
# 5) Aplique sem fechar o terminal:
termux-reload-settings
# 6) Para voltar ao padrão: apague os arquivos e rode termux-reload-settings de novo.`,
    steps: [
      ['Faça backup antes de estilizar', 'Copie ~/.termux para o laboratório e confirme que termux.properties e colors.properties originais foram guardados. <strong>Por quê:</strong> uma fonte ou cor inválida pode deixar o texto ilegível. <strong>Como verificar:</strong> a pasta de backup contém os arquivos originais.'],
      ['Configure teclas extras e comportamento', 'Edite ~/.termux/termux.properties adicionando extra-keys com ESC, TAB, CTRL, ALT e setas, além de opções como cursor e uso de interface escura. <strong>Por quê:</strong> ter CTRL e ESC no teclado do celular é indispensável para vim, tmux e atalhos. <strong>Como verificar:</strong> após termux-reload-settings as teclas aparecem acima do teclado e funcionam.'],
      ['Instale uma fonte monoespaçada legível', 'Baixe uma fonte como JetBrains Mono ou Fira Code do site oficial, copie o arquivo .ttf para ~/.termux/font.ttf e recarregue as configurações. <strong>Por quê:</strong> fonte monoespaçada legível reduz erros de leitura de código. <strong>Como verificar:</strong> os caracteres ficam nítidos e alinhados no terminal.'],
      ['Aplique uma paleta de cores com contraste', 'Crie ~/.termux/colors.properties com oito cores ANSI (color0 a color7) e as cores de fundo, texto e cursor; valide o contraste. <strong>Por quê:</strong> paleta coerente evita texto invisível em saídas do git e de erros. <strong>Como verificar:</strong> um comando como ls --color e um diff colorido continuam legíveis.'],
      ['Teste a restauração do padrão', 'Renomeie temporariamente os arquivos personalizados, rode termux-reload-settings e confirme que o visual padrão volta; depois restaure os seus. <strong>Por quê:</strong> mudanças de visual precisam ser reversíveis. <strong>Como verificar:</strong> o terminal volta ao estilo original e depois recupera o seu tema.'],
      ['Salve o tema em dotfiles', 'Copie ~/.termux/termux.properties, colors.properties e font.ttf para ~/dotfiles/termux e comite no Git. <strong>Por quê:</strong> o visual faz parte do ambiente reproduzível. <strong>Como verificar:</strong> outro aparelho consegue aplicar o mesmo tema copiando a pasta e rodando termux-reload-settings.']
    ],
    check: ['Backup de ~/.termux feito antes das mudanças.', 'termux.properties com extra-keys funcionais e preferências definidas.', 'Fonte legível instalada e paleta com bom contraste aplicada.', 'Tema restaurado ao padrão e depois reaplicado sem erros.', 'Arquivos de estilo salvos em dotfiles.'],
    errors: ['Aplicar fonte corrompida ou com formato errado e deixar o terminal sem texto legível.', 'Escolher cores de baixo contraste e não conseguir ler mensagens de erro.', 'Alterar o visual sem backup e não saber os valores originais.']
  },
  {
    domain: 'termux', re: /neovim|\bnvim\b|code-server|vs code|markdown|segundo cerebro/,
    title: 'Neovim, VS Code remoto e Markdown no celular', tool: 'Neovim / code-server',
    goal: 'Configurar o Neovim para editar código e Markdown com conforto no Termux, instalar plugins básicos e conhecer a alternativa code-server.',
    pre: `# 1) Instale Neovim e ferramentas de busca:
pkg install -y neovim ripgrep git
# 2) Crie a configuração ~/.config/nvim/init.lua
mkdir -p ~/.config/nvim
nano ~/.config/nvim/init.lua
#   vim.opt.number = true
#   vim.opt.relativenumber = true
#   vim.opt.expandtab = true
#   vim.opt.shiftwidth = 2
#   vim.opt.termguicolors = true
#   vim.g.mapleader = " "
#   vim.keymap.set("n", "<leader>w", ":w<CR>")
#   vim.keymap.set("n", "<leader>q", ":q<CR>")
# 3) Abra um arquivo Markdown de teste:
mkdir -p ~/lab/notas && nvim ~/lab/notas/estudo.md
# 4) Comandos essenciais: i (inserir), Esc, :w (salvar), :q (sair), :wq
# 5) Para instalar plugins, use um gerenciador (ex.: lazy.nvim) lendo a doc oficial.
# 6) Alternativa para interface gráfica no navegador:
#    pkg install -y nodejs-lts && npm install -g code-server && code-server`,
    steps: [
      ['Instale Neovim e confira a versão', 'Rode pkg install -y neovim ripgrep e verifique com nvim --version. <strong>Por quê:</strong> versões antigas mudam opções de configuração em Lua. <strong>Como verificar:</strong> a versão exibida é recente e o comando abre o editor.'],
      ['Crie um init.lua mínimo e comentado', 'Monte ~/.config/nvim/init.lua com opções de número relativo, indentação, termguicolors, leader e dois atalhos de salvar e sair. <strong>Por quê:</strong> uma configuração pequena é fácil de entender e de manter no celular. <strong>Como verificar:</strong> :set number? responde number e os atalhos leader+w e leader+q funcionam.'],
      ['Pratique a edição sem mouse', 'Abra um arquivo, entre em modo inserção com i, edite, volte com Esc, salve com :w e saia com :q; pratique também dd, yy, p, /busca e :%s/antigo/novo/g. <strong>Por quê:</strong> no celular o teclado é limitado e comandos econômicos rendem mais. <strong>Como verificar:</strong> você cria e edita um arquivo inteiro apenas com o teclado.'],
      ['Organize notas em Markdown', 'Crie ~/lab/notas com arquivos .md usando títulos com #, listas com - e blocos de código com três crases; abra no Neovim com realce de sintaxe. <strong>Por quê:</strong> Markdown é leve, legível no terminal e sincroniza com qualquer serviço. <strong>Como verificar:</strong> a estrutura dos títulos e listas está clara no arquivo salvo.'],
      ['Instale um plugin com critério', 'Siga a documentação oficial do gerenciador escolhido (por exemplo lazy.nvim) e instale um plugin pequeno como um tema ou telescópio, testando depois de cada passo. <strong>Por quê:</strong> plugins em excesso deixam o editor lento no celular. <strong>Como verificar:</strong> o plugin carrega sem erro e o tempo de abertura continua aceitável.'],
      ['Conheça o code-server como alternativa', 'Se precisar de interface gráfica, instale nodejs-lts, instale code-server com npm, defina senha e acesse pelo navegador em 127.0.0.1 com túnel SSH. <strong>Por quê:</strong> o VS Code no navegador ajuda em telas maiores, mas exige cuidado com porta e senha. <strong>Como verificar:</strong> a página abre autenticada e nenhuma porta fica aberta sem senha.']
    ],
    check: ['Neovim instalado com init.lua comentado e atalhos funcionando.', 'Edição completa de um arquivo sem usar mouse (inserir, salvar, buscar, substituir).', 'Pasta de notas Markdown criada e legível.', 'Plugin instalado e testado sem degradar a abertura.', 'Alternativa code-server conhecida com acesso local seguro.'],
    errors: ['Copiar uma configuração gigante de Neovim com plugins que não existem no Termux.', 'Tentar usar atalhos de VS Code no Neovim e travar no modo errado (saia com Esc).', 'Expor code-server sem senha ou em porta aberta para a rede.']
  },
  {
    domain: 'termux', re: /\bgit\b|github|dotfiles|clon[ea]|commit|repositorio|backup|sincroniz/,
    title: 'Git, GitHub e dotfiles no Termux', tool: 'Git + OpenSSH',
    goal: 'Configurar Git e chave SSH no celular, versionar os dotfiles do Termux e manter um backup remoto seguro das configurações.',
    pre: `# 1) Instale Git e OpenSSH:
pkg install -y git openssh
# 2) Identidade nos commits:
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
git config --global init.defaultBranch main
# 3) Chave SSH ed25519 (proteja com passphrase):
ssh-keygen -t ed25519 -C "termux@meu-aparelho"
cat ~/.ssh/id_ed25519.pub
# Copie a chave pública para GitHub > Settings > SSH and GPG keys
ssh -T git@github.com
# 4) Crie o repositório de dotfiles e envie:
mkdir -p ~/dotfiles && cd ~/dotfiles
git init
cp ~/.zshrc ~/dotfiles/ 2>/dev/null
cp -r ~/.termux ~/dotfiles/termux 2>/dev/null
git add . && git commit -m "feat: dotfiles iniciais do Termux"
git remote add origin git@github.com:SEU-USUARIO/termux-dotfiles.git
git push -u origin main
# 5) Restaurar em outro aparelho:
git clone git@github.com:SEU-USUARIO/termux-dotfiles.git ~/dotfiles`,
    steps: [
      ['Configure identidade e padrões do Git', 'Defina user.name, user.email, init.defaultBranch e editor padrão no ~/.gitconfig. <strong>Por quê:</strong> commits sem identidade ou na branch errada geram retrabalho. <strong>Como verificar:</strong> git config --list mostra os valores definidos.'],
      ['Gere uma chave SSH ed25519 com passphrase', 'Rode ssh-keygen -t ed25519, salve em ~/.ssh/id_ed25519, defina permissão 600 e copie apenas a chave pública para o GitHub. <strong>Por quê:</strong> chave ed25519 é moderna e a passphrase protege o aparelho perdido. <strong>Como verificar:</strong> ssh -T git@github.com autentica com sucesso sem pedir senha.'],
      ['Crie o repositório de dotfiles', 'Monte ~/dotfiles com .zshrc, pasta termux e um README explicando o que é cada arquivo; inicialize o Git e faça o primeiro commit. <strong>Por quê:</strong> configurações versionadas são a forma mais rápida de restaurar o ambiente. <strong>Como verificar:</strong> git log mostra o commit e git status está limpo.'],
      ['Envie para o GitHub com segurança', 'Adicione o remoto SSH, faça push da branch main e confirme que nenhum segredo (chaves privadas, tokens) foi enviado. <strong>Por quê:</strong> vazar uma chave privada compromete suas contas. <strong>Como verificar:</strong> o repositório remoto mostra os arquivos e git status está sincronizado.'],
      ['Teste a restauração em pasta limpa', 'Clone o repositório em ~/lab/restauracao, copie os arquivos para os locais originais ou crie links simbólicos e reabra o terminal. <strong>Por quê:</strong> o backup só vale quando a restauração é testada. <strong>Como verificar:</strong> tema, aliases e configurações voltam a funcionar após o clone.'],
      ['Configure um backup periódico', 'Crie um script ou rotina que faça commit e push das mudanças dos dotfiles e agende com cron ou lembrete semanal. <strong>Por quê:</strong> configurações mudam com frequência e o backup precisa acompanhar. <strong>Como verificar:</strong> uma alteração de teste é commitada e aparece no GitHub após a rotina.']
    ],
    check: ['Identidade do Git configurada e chave SSH ed25519 autorizada no GitHub.', 'Repositório de dotfiles criado com README e primeiro commit limpo.', 'Nenhum arquivo sensível (chave privada, token) presente no repositório.', 'Restauração testada em pasta limpa com tema e aliases funcionando.', 'Rotina de backup definida e testada com uma alteração real.'],
    errors: ['Enviar ~/.ssh/id_ed25519 (chave privada) ou tokens para o GitHub.', 'Criar chave sem passphrase e perder o celular com acesso à conta.', 'Fazer backup só no próprio celular: se o aparelho quebrar, tudo se perde.']
  },
  {
    domain: 'termux', re: /python|node\.?js|\bnpm\b|javascript|clang|\bgcc\b|compilando|ambiente virtual/,
    title: 'Python, Node.js e compilação no Termux', tool: 'Python / Node.js / Clang',
    goal: 'Preparar ambientes de Python e Node.js quebrados em projetos separados e compilar um programa simples em C no Termux.',
    pre: `# Python + ambiente virtual do projeto:
pkg install -y python git clang make
python -m venv ~/lab/py-venv
source ~/lab/py-venv/bin/activate
pip install --upgrade pip
pip install requests
python -c "import requests; print(requests.__version__)"
deactivate
# Node.js LTS + npm:
pkg install -y nodejs-lts
node -v && npm -v
mkdir -p ~/lab/node-app && cd ~/lab/node-app
npm init -y
npm install lodash
# Compilando C com clang:
mkdir -p ~/lab/c && cd ~/lab/c
printf '#include <stdio.h>\\nint main(void){ printf("ola Termux\\\\n"); return 0; }\\n' > ola.c
clang ola.c -o ola && ./ola
# Congele dependências: pip freeze > requirements.txt | package-lock.json`,
    steps: [
      ['Instale Python, Node.js LTS e compilador', 'Rode pkg install -y python nodejs-lts clang make e confira as versões com python --version, node -v e clang --version. <strong>Por quê:</strong> saber exatamente as versões evita diferenças entre aparelhos. <strong>Como verificar:</strong> os três comandos respondem sem erro e aparecem no ambiente registrado.'],
      ['Crie um ambiente virtual Python isolado', 'Monte ~/lab/py-venv com python -m venv, ative com source e instale um pacote pequeno como requests; saia com deactivate. <strong>Por quê:</strong> ambientes isolados impedem que um projeto quebre o outro. <strong>Como verificar:</strong> o prompt mostra o ambiente ativo e o import funciona só dentro dele.'],
      ['Congele e reproduza dependências', 'Gere requirements.txt com pip freeze, apague o ambiente de teste e recrie a partir do arquivo. <strong>Por quê:</strong> dependências declaradas tornam o projeto reproduzível. <strong>Como verificar:</strong> o novo ambiente instala as mesmas versões e executa o script.'],
      ['Crie um projeto Node.js mínimo', 'Em ~/lab/node-app rode npm init -y, instale uma dependência, escreva um index.js que a utilize e execute com node index.js. <strong>Por quê:</strong> o fluxo init, install, run é a base de qualquer ferramenta JavaScript. <strong>Como verificar:</strong> o programa imprime a saída esperada e o package-lock.json foi gerado.'],
      ['Compile e execute um programa em C', 'Crie ola.c, compile com clang ola.c -o ola, execute com ./ola e analise o arquivo gerado com file ola. <strong>Por quê:</strong> entender compilação ajuda a diagnosticar pacotes nativos que falham no Termux. <strong>Como verificar:</strong> o executável imprime a mensagem e file identifica um binário ELF do Android.'],
      ['Documente o ambiente de desenvolvimento', 'Anote em ~/lab/ambiente-dev.md os comandos de instalação, versões, como ativar o venv e como rodar o projeto. <strong>Por quê:</strong> daqui a um mês você não vai lembrar dos detalhes. <strong>Como verificar:</strong> outra pessoa segue o documento em um aparelho limpo e reproduz os três exemplos.']
    ],
    check: ['Python, Node.js LTS e clang instalados com versões registradas.', 'Ambiente virtual Python criado, dependências congeladas e reinstalação testada.', 'Projeto Node.js com npm init, dependência instalada e script executando.', 'Programa C compilado com clang e executado com sucesso.', 'Documento de ambiente com passos reproduzíveis.'],
    errors: ['Instalar bibliotecas Python com pip global misturando projetos pessoais e de estudo.', 'Usar pip install de pacotes nativos sem compilador e receber erros de build sem entender a causa.', 'Rodar npm install em qualquer pasta pessoal e espalhar node_modules pelo armazenamento.']
  },
  {
    domain: 'termux', re: /\brede\b|redes\b|curl|wget|ping|\bdns\b|nmap|ssh\b|servidor ssh|servidor web|http/,
    title: 'Rede, SSH e pequenos servidores locais no Termux', tool: 'curl / OpenSSH / Python http.server',
    goal: 'Diagnosticar a rede pelo terminal, conectar por SSH com chave e subir um servidor local temporário sem expor o aparelho à internet.',
    pre: `# 1) Instale as ferramentas de rede e servidor SSH:
pkg install -y curl wget openssh nmap dnsutils iproute2
# 2) Diagnóstico básico da rede local:
ip -br addr
ping -c 3 1.1.1.1
# 3) Testes HTTP e DNS:
curl -sS -I https://example.com
dig +short example.com
# 4) SSH no Termux usa a porta 8022:
sshd
ssh -p 8022 127.0.0.1 "whoami"
# 5) Servidor web local (somente na rede local, pare com Ctrl+C):
mkdir -p ~/lab/site && echo "<h1>Lab Termux</h1>" > ~/lab/site/index.html
cd ~/lab/site && python -m http.server 8080 --bind 127.0.0.1
# 6) Nmap apenas no próprio aparelho ou em alvo autorizado:
nmap -sT -p 8022,8080 127.0.0.1`,
    steps: [
      ['Descubra o endereço e teste a conectividade', 'Use ip -br addr para ver a interface e o IP, depois ping -c 3 1.1.1.1 e ping -c 3 exemplo.com para separar falha de IP de falha de DNS. <strong>Por quê:</strong> diagnóstico em camadas evita culpar a rede errada. <strong>Como verificar:</strong> você sabe dizer se o problema está no Wi-Fi, no IP ou no DNS.'],
      ['Inspecione HTTP e DNS com curl e dig', 'Rode curl -sS -I https://example.com, salve os cabeçalhos e consulte registros com dig +short example.com e dig MX. <strong>Por quê:</strong> status HTTP, redirecionamentos e DNS explicam muitos erros de aplicação. <strong>Como verificar:</strong> o status 200/301 e os registros aparecem na saída registrada no diário.'],
      ['Ative o servidor SSH local com chave', 'Rode sshd, gere uma chave com ssh-keygen -t ed25519, autorize a pública em ~/.ssh/authorized_keys e conecte com ssh -p 8022 127.0.0.1. <strong>Por quê:</strong> a porta 8022 é a padrão do Termux e permite transferir arquivos com scp ou rsync. <strong>Como verificar:</strong> o login remoto funciona e whoami mostra o usuário correto.'],
      ['Suba um servidor web temporário e seguro', 'Crie ~/lab/site com index.html, rode python -m http.server 8080 --bind 127.0.0.1 e acesse com curl http://127.0.0.1:8080. <strong>Por quê:</strong> limitar a 127.0.0.1 impede que outros dispositivos da rede acessem seus arquivos. <strong>Como verificar:</strong> o curl devolve o HTML e a porta só aparece em 127.0.0.1 no ss -tulpn.'],
      ['Teste portas apenas no próprio aparelho', 'Use nmap -sT -p 8022,8080 127.0.0.1 para ver serviços locais abertos e encerre o que não estiver usando. <strong>Por quê:</strong> entender portas abertas é o primeiro passo de higiene de segurança móvel. <strong>Como verificar:</strong> o relatório lista apenas os serviços que você iniciou e a limpeza deixa ss -tulpn vazio.'],
      ['Documente a topologia e encerre tudo', 'Anote IP, porta SSH, comandos de start/stop e pare os serviços (sshd e http.server) ao final. <strong>Por quê:</strong> servidor esquecido ligado consome bateria e expõe dados. <strong>Como verificar:</strong> após encerrar, ss -tulpn não mostra mais as portas 8022 e 8080.']
    ],
    check: ['Diagnóstico de IP, ping e DNS executado e registrado.', 'curl e dig usados para inspecionar HTTP e DNS com saída salva.', 'SSH local por chave na porta 8022 funcionando.', 'Servidor web acessível apenas em 127.0.0.1 e encerrado ao final.', 'Nenhum teste de rede feito fora do próprio aparelho ou de laboratório autorizado.'],
    errors: ['Subir http.server em 0.0.0.0 em rede pública e expor arquivos pessoais.', 'Rodar nmap contra redes de terceiros ou redes Wi-Fi públicas sem autorização.', 'Deixar sshd ativo com senha fraca ou sem saber o próprio IP e perder o controle do serviço.']
  },
  {
    domain: 'termux', re: /termux:?api|notificacoes|clipboard|sensores|camera|\bsms\b|contatos|localizacao|tasker|intents?/,
    title: 'Termux:API — notificações, clipboard, sensores e automação', tool: 'Termux:API',
    goal: 'Integrar scripts do Termux a recursos do Android com o app complementar Termux:API, usando permissões mínimas e dados do próprio aparelho.',
    pre: `# 1) Instale o app Termux:API pelo F-Droid (mesma origem do Termux)
# 2) Instale o pacote de comandos:
pkg install -y termux-api jq
# 3) Teste notificação e clipboard:
termux-notification --title "Laboratório" --content "Script concluído"
termux-clipboard-set "texto de teste"
termux-clipboard-get
# 4) Consulte bateria, sensores e localização (autorize no Android):
termux-battery-status | jq '.percentage, .temperature'
termux-sensor -l
termux-location -p network
# 5) Notificação com ação de comando (exemplo):
termux-notification --title "Backup" --content "Toque para confirmar" --button1 "OK" --button1-action "termux-toast Backup OK"
# 6) Privacidade: use clipboard, SMS e contatos apenas com dados seus;
#    não colete localização nem leia mensagens de terceiros sem base legal.`,
    steps: [
      ['Instale o complemento e o pacote corretos', 'Instale o aplicativo Termux:API pelo F-Droid (mesma assinatura do Termux) e o pacote termux-api no terminal. <strong>Por quê:</strong> o app e o pacote precisam combinar; origens diferentes causam falha de permissão. <strong>Como verificar:</strong> termux-battery-status devolve um JSON com nível de bateria.'],
      ['Crie notificações e teste o clipboard', 'Envie uma notificação com título e conteúdo, defina e leia o clipboard com termux-clipboard-set e termux-clipboard-get. <strong>Por quê:</strong> notificações são a forma mais simples de um script avisar que terminou. <strong>Como verificar:</strong> a notificação aparece na barra e o texto lido é idêntico ao gravado.'],
      ['Leia sensores e bateria do próprio aparelho', 'Use termux-sensor -l para listar sensores, termux-sensor -s <nome> -n 3 para amostras e termux-battery-status com jq para extrair campos. <strong>Por quê:</strong> entender os dados brutos é o primeiro passo de qualquer automação confiável. <strong>Como verificar:</strong> você obtém três leituras consecutivas e identifica o que cada campo significa.'],
      ['Peça permissões mínimas e explique cada uma', 'Ao usar termux-location, termux-camera-photo ou termux-sms-list, autorize apenas o necessário e registre no diário por que o script precisa daquela permissão. <strong>Por quê:</strong> privacidade e LGPD começam pelo princípio da minimização. <strong>Como verificar:</strong> o script só acessa recursos indispensáveis e você revoga a permissão depois do teste.'],
      ['Monte uma automação com Termux:Tasker', 'Crie um script executável em ~/.termux/tasker/backup.sh e chame-o pelo Termux:Tasker a partir de um perfil do Tasker ou por intent (am startservice). <strong>Por quê:</strong> combinar gatilhos do Android com scripts dá poderes de automação sem root. <strong>Como verificar:</strong> o script grava um log com data e hora a cada execução do gatilho.'],
      ['Aplique privacidade e limpeza', 'Revise as permissões do Termux e do Termux:API nas configurações do Android, apague dados sensíveis do clipboard e desative comandos que não usa. <strong>Por quê:</strong> automatizar acesso a SMS, câmera ou localização aumenta o impacto de um aparelho perdido. <strong>Como verificar:</strong> só permanecem permissões justificadas no diário de laboratório.']
    ],
    check: ['Termux:API (app e pacote) instalado da mesma fonte e respondendo.', 'Notificação, clipboard e battery-status funcionando com saída registrada.', 'Sensores listados e três leituras coletadas.', 'Script de automação executado via Tasker/intent com log.', 'Permissões revisadas e reduzidas ao mínimo necessário.'],
    errors: ['Instalar o Termux:API do F-Droid e o Termux do GitHub com assinaturas diferentes e obter erro de permissão.', 'Tentar acessar SMS, contatos ou localização de terceiros sem consentimento e base legal.', 'Deixar o clipboard com senhas ou tokens e permitir que qualquer app leia os dados.']
  },
  {
    domain: 'termux', re: /cron|agendamento|termux:?boot|script de inicializacao|\.bashrc|\.zshrc|\bbots?\b|automacoes|tmux|multiplexacao/,
    title: 'Automação no Termux: cron, Termux:Boot, .bashrc e tmux', tool: 'cronie / Termux:Boot / tmux',
    goal: 'Agendar scripts com cron, iniciar rotinas com o Termux:Boot, persistir aliases e manter sessões vivas com tmux.',
    pre: `# 1) Instale cronie, termux-services, tmux e o app Termux:Boot (F-Droid):
pkg install -y cronie termux-services tmux
# 2) Ative o crond e reinicie o Termux:
sv-enable crond
# 3) Edite a agenda (caminho absoluto e log com data):
crontab -e
#   30 7 * * * /data/data/com.termux/files/home/lab/rotina.sh >> ~/lab/rotina.log 2>&1
# 4) Veja a agenda e o status:
crontab -l
sv status crond
# 5) Inicialização automática com Termux:Boot:
mkdir -p ~/.termux/boot
nano ~/.termux/boot/start-lab.sh
#   #!/data/data/com.termux/files/usr/bin/sh
#   termux-wake-lock
#   crond
#   chmod +x ~/.termux/boot/start-lab.sh
# 6) Sessão persistente com tmux:
tmux new -s lab
#   Ctrl+B, depois D para desanexar; tmux attach -t lab para voltar
# 7) Aliases e funções persistentes em ~/.bashrc ou ~/.zshrc:
alias lab="cd ~/lab"; source ~/.bashrc`,
    steps: [
      ['Prepare o script e teste manualmente', 'Crie ~/lab/rotina.sh com shebang, variáveis, caminho absoluto do log e uma saída clara; dê chmod +x e execute duas vezes. <strong>Por quê:</strong> se falha na mão, também falhará no cron, onde ninguém vê a saída. <strong>Como verificar:</strong> o log recebe duas linhas com data e hora corretas.'],
      ['Instale e ative o crond', 'Instale cronie e termux-services com pkg, rode sv-enable crond e confirme o status com sv status crond. <strong>Por quê:</strong> o Termux não traz cron ativo por padrão; sem o serviço a agenda nunca roda. <strong>Como verificar:</strong> o status mostra run: crond: (pid ...) em execução.'],
      ['Agende com caminho absoluto e log', 'Edite crontab -e com uma linha de teste a cada minuto usando caminho absoluto e redirecionamento de saída; aguarde e confira o log. <strong>Por quê:</strong> o cron tem ambiente mínimo e não enxerga aliases nem PATH personalizado. <strong>Como verificar:</strong> a linha do log aparece no minuto seguinte e depois você ajusta o horário real.'],
      ['Automatize o boot com Termux:Boot', 'Instale o app Termux:Boot, abra-o uma vez, crie ~/.termux/boot/start-lab.sh executável com wake-lock, crond e o que precisar; reinicie o aparelho e teste. <strong>Por quê:</strong> tarefas agendadas só funcionam depois que o serviço sobe após reiniciar. <strong>Como verificar:</strong> após o boot, os processos esperados estão ativos sem você abrir o terminal.'],
      ['Organize aliases, funções e sessões tmux', 'Adicione aliases e funções ao ~/.bashrc ou ~/.zshrc, recarregue com source e use tmux new/attach/detach para manter uma sessão de estudo viva. <strong>Por quê:</strong> tmux evita perder um build ou script quando o app é fechado. <strong>Como verificar:</strong> os aliases funcionam em nova sessão e tmux ls mostra a sessão lab ativa.'],
      ['Documente a automação e o bot', 'Se fizer um bot ou script recorrente, registre tokens em variáveis de ambiente protegidas (nunca no código), limites de uso e como desligar; descreva tudo no README. <strong>Por quê:</strong> automação sem documentação e sem limites vira risco e consumo de bateria. <strong>Como verificar:</strong> você consegue pausar a rotina com um comando e o README explica como reativar.']
    ],
    check: ['Script de rotina executado manualmente e com log datado.', 'crond ativo via sv-enable e crontab com caminho absoluto funcionando.', 'Termux:Boot configurado e testado após reiniciar o aparelho.', 'Sessão tmux criada, desanexada e reanexada.', 'Aliases/funções persistentes e documentação de como pausar a automação.'],
    errors: ['Usar caminho relativo ou alias dentro do crontab e o agendamento falhar silenciosamente.', 'Ativar dezenas de rotinas sem monitorar bateria e consumo de dados.', 'Colocar tokens de bot diretamente no script versionado em vez de variável de ambiente.']
  },
  {
    domain: 'termux', re: /seguranca|gpg|criptografia|projeto final|desempenho|bateria|depuracao|logs|ambiente seguro/,
    title: 'Segurança, criptografia, desempenho e diagnóstico no Termux', tool: 'GnuPG / termux-wake-lock / logs',
    goal: 'Proteger arquivos com GPG, diagnosticar erros e lentidão, controlar bateria em tarefas longas e entregar o ambiente seguro de projeto final.',
    pre: `# 1) Atualize e audite o ambiente:
pkg update && pkg upgrade -y
pkg list-installed | wc -l
# 2) Criptografe um arquivo de teste com senha forte (AES256):
pkg install -y gnupg
echo "dados sensiveis de laboratorio" > ~/lab/segredo.txt
gpg --symmetric --cipher-algo AES256 ~/lab/segredo.txt
rm ~/lab/segredo.txt
gpg --decrypt ~/lab/segredo.txt.gpg
# 3) Diagnóstico de erros e desempenho:
termux-info
top -b -n 1 | head -n 15
df -h ~
# 4) Tarefa longa sem o Android suspender:
termux-wake-lock
# ... execute a tarefa e depois libere:
termux-wake-unlock
# 5) Limpeza:
pkg autoclean
rm -rf ~/.cache/* 2>/dev/null
# 6) Projeto final: README com pacotes, backups, permissões e rotina de atualização.`,
    steps: [
      ['Atualize e audite pacotes e permissões', 'Rode pkg update && pkg upgrade, liste pacotes instalados e revise as permissões especiais concedidas ao Termux nas configurações do Android. <strong>Por quê:</strong> ambiente desatualizado e permissões excessivas são as maiores fontes de risco. <strong>Como verificar:</strong> não há atualizações pendentes e só existem permissões justificadas.'],
      ['Criptografe arquivos com GPG', 'Use gpg --symmetric --cipher-algo AES256 para proteger um arquivo, apague o original e teste a decifragem; depois apague também o .gpg de teste. <strong>Por quê:</strong> backups e notas sensíveis não podem ficar em texto puro no armazenamento compartilhado. <strong>Como verificar:</strong> sem a senha o conteúdo é ilegível e com a senha o texto volta idêntico.'],
      ['Diagnostique erros com logs e comandos', 'Reproduza um erro de propósito, leia a mensagem completa, verifique código de saída com echo $? e registre sintoma, causa e correção no diário. <strong>Por quê:</strong> ler o erro inteiro evita tentativa e erro às cegas. <strong>Como verificar:</strong> o diário contém ao menos um erro diagnosticado com a causa correta.'],
      ['Meça desempenho, memória e bateria', 'Use top, df -h, free e termux-battery-status antes e depois de uma tarefa pesada; compare temperatura e tempo. <strong>Por quê:</strong> o celular tem limites térmicos e de bateria diferentes de um PC. <strong>Como verificar:</strong> você identifica o recurso limitante (CPU, espaço ou memória) com números.'],
      ['Use wake-lock com responsabilidade', 'Ative termux-wake-lock apenas durante a tarefa longa, monitore a notificação e libere com termux-wake-unlock ao terminar. <strong>Por quê:</strong> sem wake-lock o Android mata o processo; com ele ligado para sempre a bateria acaba. <strong>Como verificar:</strong> a tarefa termina sem ser interrompida e a notificação de wake-lock some ao final.'],
      ['Monte o projeto final seguro', 'Reúna README com lista de pacotes, backup em dotfiles, arquivos sensíveis criptografados, rotina de atualização semanal e checklist de permissões. <strong>Por quê:</strong> o projeto final prova que você sabe operar, proteger e restaurar o ambiente. <strong>Como verificar:</strong> você restaura tudo em um aparelho limpo seguindo apenas o README.']
    ],
    check: ['Ambiente atualizado, pacotes auditados e permissões revisadas.', 'Arquivo criptografado com GPG e teste de decifragem realizado.', 'Pelo menos um erro diagnosticado com logs e registrado no diário.', 'Uso de wake-lock testado e liberado ao final.', 'Projeto final com README, backup, criptografia e rotina de atualização documentados.'],
    errors: ['Guardar senhas, tokens ou backups sem criptografia na pasta compartilhada.', 'Manter termux-wake-lock ligado o dia inteiro e destruir a autonomia da bateria.', 'Apagar arquivos com curinga (rm -rf ~/*) sem conferir o caminho e perder o laboratório.']
  }
);
