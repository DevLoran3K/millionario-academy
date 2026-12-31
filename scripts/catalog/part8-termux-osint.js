/* Catálogo de cursos — parte 8: Termux & Android + OSINT & Investigação Digital
   Extensão da Formação Profissional Prática (9 cursos, 300 aulas cada):
   - Termux & Linux no Android (4 cursos) — terminal, ferramentas, personalização e Termux:API
   - OSINT & Investigação Digital (5 cursos) — método, ferramentas, e-mails, nomes e dados vazados
   Todas as áreas usam trilha profissional (track) e 40 tópicos próprios (ownOnly: true):
   a grade usa 100% dos tópicos da área. Conteúdo educativo com ênfase em ética,
   autorização, LGPD/LAI e uso exclusivo de fontes abertas e dados próprios. */
module.exports = [
  {
    key: 'termux', cat: 'Termux & Linux no Android', tag: 'TERMUX · 300 aulas', ownOnly: true,
    track: [
      'Instalação segura pelo F-Droid, pkg e preparação do ambiente no Android',
      'Comandos essenciais: arquivos, permissões, editores de texto e compactação',
      'Personalização completa: zsh, Oh My Zsh, fontes, cores, temas e atalhos',
      'Ferramentas de desenvolvimento: Python, Node.js, Git, Neovim e compilação',
      'Rede e serviços: SSH, servidor web local, cron, Termux:Boot e tmux',
      'Termux:API, automação com Termux:Tasker, segurança, backup e desempenho'
    ],
    topics: [
      'Termux: o que é, instalação segura via F-Droid e primeiro terminal', 'Atualização de pacotes com pkg update e pkg upgrade',
      'Permissão de armazenamento com termux-setup-storage', 'Repositórios, espelhos e gerenciamento de pacotes com pkg',
      'Navegação por arquivos e diretórios no shell', 'Permissões chmod, chown e links simbólicos no Android',
      'Editores de texto no terminal: nano e vim', 'Compactação e busca com tar, grep e find',
      'Trocar o shell padrão para zsh e instalar Oh My Zsh', 'Temas, plugins e aliases no Oh My Zsh',
      'Personalização visual: fontes, cores e paleta do terminal', 'Estilo do terminal com Termux Styling e barra de status',
      'Neovim no celular: configuração e plugins essenciais', 'VS Code no Termux com code-server',
      'Git e GitHub: clone, commit e chave SSH', 'Dotfiles: versionando suas configurações do Termux',
      'Python no Termux: instalação e ambiente virtual', 'Node.js, npm e JavaScript no Termux',
      'Compilando programas com clang e gcc no Android', 'Scripts em shell: variáveis, funções e argumentos',
      'Rede no Termux: curl, wget e diagnóstico com ping e DNS', 'Nmap e auditoria de rede autorizada pelo Termux',
      'SSH: conectando em servidores e chaves ed25519', 'Servidor SSH local no Termux para transferir arquivos',
      'Servidor web local no Termux com Python para estudar', 'Termux:API: notificações, clipboard e sensores do Android',
      'Termux:API: câmera, SMS, contatos e localização com privacidade', 'Termux:Tasker e intents para automação no Android',
      'Agendamento de tarefas com cron e Termux:Boot', 'Script de inicialização com .bashrc e .zshrc',
      'Bots e automações no celular com Python', 'Backup e sincronização das suas configurações',
      'Aquecimento, bateria e desempenho: boas práticas no Termux', 'Segurança no Termux: permissões, atualizações e F-Droid',
      'Root e não-root: o que muda no Termux', 'GPG e criptografia de arquivos no celular',
      'Markdown, notas e segundo cérebro com Neovim no Termux', 'Multiplexação de terminal com tmux no Android',
      'Depuração de erros, logs e desempenho no Termux', 'Projeto final: ambiente seguro de desenvolvimento no bolso'
    ],
    courses: [
      ['cx-trms-termux', 'Termux: Linux e Terminal no Android do Zero', '📱', 'Instale o Termux com segurança no Android, domine o terminal, pacotes, permissões, armazenamento e SSH sem precisar de root.'],
      ['cx-trms-ferramentas', 'Ferramentas Termux: Pacotes, Código e Segurança', '🧰', 'pkg, Python, Node, Git, Neovim, SSH, curl, nmap e tmux: as ferramentas essenciais do Termux aplicadas em projetos reais no celular.'],
      ['cx-trms-personalizacao', 'Personalização do Termux: Visual, Shell e Produtividade', '🎨', 'Deixe o Termux com a sua cara: zsh, Oh My Zsh, temas, fontes, cores, atalhos, Neovim, prompt e dotfiles versionados.'],
      ['cx-trms-api', 'Termux:API e Automação no Android', '⚙️', 'Termux:API na prática: notificações, clipboard, sensores, câmera, bateria, Termux:Tasker, Termux:Boot e automação consciente no Android.']
    ]
  },
  {
    key: 'osint', cat: 'OSINT & Investigação Digital', tag: 'OSINT · 300 aulas', ownOnly: true,
    track: [
      'Método OSINT: ciclo de inteligência, escopo, hipóteses e base legal',
      'Ética e limites: LGPD, LAI, Marco Civil e proteção de dados pessoais',
      'Busca avançada: Google Dorks, Wayback Machine e fontes oficiais',
      'Pessoas e organizações: nomes, empresas, CNPJ, processos e vínculos',
      'E-mails, contas e dados vazados: verificação defensiva e resposta a incidentes',
      'Evidências, relatório, verificação contra desinformação e OPSEC do pesquisador'
    ],
    topics: [
      'OSINT: definição, ciclo de inteligência e método profissional', 'Planejamento da investigação: escopo, perguntas e requisitos',
      'Ética, LGPD, LAI e limites legais da coleta em fontes abertas', 'Fontes abertas, primárias e secundárias: como avaliar confiabilidade',
      'Google Dorks: operadores de busca avançada', 'Bing, DuckDuckGo e buscas alternativas sem personalização',
      'Wayback Machine e arquivos históricos de páginas', 'Busca por usernames: Sherlock, Maigret e WhatsMyName',
      'Instagram, TikTok e Facebook: pegada digital e perfis públicos', 'LinkedIn e GitHub: dados profissionais e segredos expostos',
      'OSINT de e-mails: validação de formato e registros MX', 'Cabeçalhos de e-mail: leitura de remetente, rota e SPF/DKIM/DMARC',
      'Have I Been Pwned e verificação de e-mails em vazamentos', 'Gravatar, contas associadas e pegada digital do e-mail',
      'OSINT de nomes: busca estruturada e variações de grafia', 'Pessoas: processos judiciais, diários oficiais e transparência',
      'Currículo Lattes, academia e produção científica de pessoas', 'Redes de parentesco e vínculos familiares com fontes públicas',
      'Empresas: consulta de CNPJ, sócios e quadro societário', 'Licitações, contratos e Portal da Transparência',
      'Imóveis, cartórios e registros públicos de propriedade', 'Geolocalização: mapas, satélite e Street View',
      'Endereço IP, DNS, WHOIS e ASN: infraestrutura exposta', 'Shodan, Censys e busca de dispositivos na internet',
      'Metadados EXIF e análise de imagens', 'Busca reversa de imagens: Yandex, TinEye e verificação',
      'Vídeos e deepfakes: InVID, quadros-chave e trilha de origem', 'Documentos, PDFs e planilhas: metadados e autoria',
      'Dados vazados: o que são vazamentos e como funcionam', 'Verificando se seus dados vazaram: HIBP, senhas e domínios',
      'Resposta a vazamento de credenciais: senhas, 2FA e passkeys', 'Dados vazados de terceiros: lei, ética e o que nunca fazer',
      'Monitoramento contínuo e alertas de exposição', 'Ferramentas OSINT: theHarvester, Maltego e Recon-ng',
      'OSINT Framework e catálogo de fontes por tipo de alvo', 'Automação em Python: scripts de coleta educados e limites',
      'Verificação de informações e combate à desinformação', 'Relatório OSINT: estrutura, evidências e linha do tempo',
      'OPSEC do pesquisador: anonimato, VPN e proteção de fontes', 'Projeto final: dossiê OSINT com fontes rastreáveis'
    ],
    courses: [
      ['cx-osint-osint', 'OSINT: Fundamentos, Método e Ética', '🔎', 'Metodologia OSINT profissional: ciclo de inteligência, planejamento, coleta, verificação, relatório e limites legais (LGPD, LAI, Marco Civil).'],
      ['cx-osint-ferramentas', 'Ferramentas OSINT: Coleta e Análise', '🧭', 'theHarvester, Sherlock, Maltego, ExifTool, Wayback Machine, OSINT Framework, Google Dorks e scripts em Python para investigação ética.'],
      ['cx-osint-emails', 'OSINT de E-mails e Contas', '📧', 'OSINT de e-mails: MX, cabeçalhos, SPF, DKIM, DMARC, Gravatar, HIBP e pegada digital para validar contas e investigar com ética.'],
      ['cx-osint-nomes', 'OSINT de Nomes, Pessoas e Empresas', '👤', 'Busca estruturada por nomes e pessoas: variações, homônimos, processos, diários oficiais, Lattes, empresas, CNPJ e vínculos públicos.'],
      ['cx-osint-vazados', 'Dados Vazados: Verificação, Resposta e Proteção', '🛡️', 'Saiba se seus dados vazaram, avalie o risco, troque senhas com 2FA e passkeys, monitore exposição e cumpra a LGPD sem usar dados de terceiros.']
    ]
  }
];
