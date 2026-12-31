/* Biblioteca - documentos oficiais (parte 7): OSINT, dados e Termux
   Nova categoria: osint (OSINT, Dados & Privacidade).
   Documentos: LAI (Lei 12.527/2011), RFC 5322 (Internet Message Format)
   e Termux Wiki (documentação oficial do Termux). */
DOC_CATEGORIES.push({ id: 'osint', name: 'OSINT, Dados & Privacidade', icon: '🔎' });

OFFICIAL_DOCS.push(
  {
    id: 'lai-12527',
    title: 'Lei nº 12.527/2011 - Lei de Acesso à Informação (LAI)',
    short: 'Lei 12.527/2011 - LAI',
    org: 'Congresso Nacional - Presidência da República',
    year: 2011,
    category: 'osint',
    icon: '📂',
    tipo: 'Lei federal ordinária',
    ambito: 'Brasil (União, Estados, Distrito Federal e Municípios)',
    fontes: 'Planalto - texto oficial',
    summary: 'Regulamenta o direito constitucional de acesso à informação pública (art. 5º, XXXIII, art. 37, § 3º, e art. 216, § 2º, da Constituição). Fixa que publicidade é a regra e sigilo é a exceção, disciplina a transparência ativa e passiva, o procedimento de pedido de acesso (prazo de 20 dias, prorrogável por mais 10), os recursos, os prazos de classificação de informações sigilosas e a proteção das informações pessoais.',
    why: 'É a base legal do OSINT com fontes públicas no Brasil: garante o direito de obter dados de órgãos e entidades públicas, explica o que pode ser acessado por qualquer pessoa, o que exige pedido formal e o que permanece restrito. Entender a LAI evita confundir informação pública com dado pessoal sigiloso e dá o caminho correto quando o dado não está publicado.',
    points: [
      'A publicidade é preceito geral e o sigilo é exceção; o acesso deve ser assegurado de forma objetiva, ágil, transparente e em linguagem de fácil compreensão (arts. 3º e 5º).',
      'Transparência ativa (art. 8º): órgãos devem divulgar, independentemente de pedido, competências, repasses, despesas, licitações, contratos, programas e perguntas frequentes, inclusive em sites oficiais.',
      'Qualquer interessado pode pedir informação por qualquer meio legítimo, com identificação do requerente e especificação do pedido, sem precisar justificar o motivo (art. 10).',
      'O acesso é imediato quando a informação está disponível; caso contrário, o prazo é de até 20 dias, prorrogável por mais 10 dias mediante justificativa expressa (art. 11).',
      'Informações sigilosas são classificadas como ultrassecretas (25 anos), secretas (15 anos) ou reservadas (5 anos), contados da produção do documento (art. 24).',
      'Informações pessoais relativas à intimidade, vida privada, honra e imagem têm acesso restrito por até 100 anos, independentemente de classificação de sigilo (art. 31).',
      'Negativa de acesso pode ser recorrida em 10 dias à autoridade superior, e, no Executivo federal, à Controladoria-Geral da União (arts. 15 e 16).'
    ],
    articles: [
      { ref: 'Art. 5º', text: 'É dever do Estado garantir o direito de acesso à informação, que será franqueada, mediante procedimentos objetivos e ágeis, de forma transparente, clara e em linguagem de fácil compreensão.', comment: 'É o fundamento da LAI: acesso à informação pública é regra, não favor. Use este artigo para argumentar contra exigências desnecessárias.' },
      { ref: 'Art. 10, § 3º', text: 'São vedadas quaisquer exigências relativas aos motivos determinantes da solicitação de informações de interesse público.', comment: 'Ao protocolar um pedido, você não precisa explicar para que quer a informação. Exija o número de protocolo e acompanhe os prazos.' },
      { ref: 'Art. 11, §§ 1º e 2º', text: 'Não sendo possível conceder o acesso imediato, o órgão ou entidade que receber o pedido deverá, em prazo não superior a 20 (vinte) dias, comunicar a data, local e modo da consulta, indicar as razões da recusa ou informar que não possui a informação. O prazo poderá ser prorrogado por mais 10 (dez) dias, mediante justificativa expressa, da qual será cientificado o requerente.', comment: 'Memorize 20 + 10 dias: é o prazo máximo para resposta. Sem justificativa expressa, a prorrogação é irregular e pode ser questionada.' },
      { ref: 'Art. 24, caput e § 1º', text: 'A informação em poder dos órgãos e entidades públicas, observado o seu teor e em razão de sua imprescindibilidade à segurança da sociedade ou do Estado, poderá ser classificada como ultrassecreta, secreta ou reservada. Os prazos máximos de restrição de acesso, contados da produção, são: ultrassecreta, 25 anos; secreta, 15 anos; e reservada, 5 anos.', comment: 'Sigilo tem prazo e hipóteses taxativas (art. 23). Transcorrido o prazo, a informação torna-se automaticamente de acesso público (art. 24, § 4º).' },
      { ref: 'Art. 31, caput e § 1º', text: 'O tratamento das informações pessoais deve ser feito de forma transparente e com respeito à intimidade, vida privada, honra e imagem das pessoas, bem como às liberdades e garantias individuais. As informações pessoais relativas à intimidade, vida privada, honra e imagem terão seu acesso restrito, independentemente de classificação de sigilo e pelo prazo máximo de 100 (cem) anos a contar da sua data de produção.', comment: 'A LAI não serve para obter dados pessoais sigilosos de terceiros. É a fronteira entre transparência pública e privacidade que todo analista OSINT precisa respeitar.' }
    ],
    apply: [
      'Antes de abrir um pedido, verifique se o dado já está publicado no portal de transparência do órgão (transparência ativa). Só então protocole o pedido via Lei 12.527/2011, especificando formato, período e órgão.',
      'Ao receber negativa de acesso, confira o fundamento (art. 23/24) e o prazo de classificação; se a recusa não for fundamentada, registre recurso em até 10 dias (art. 15).',
      'Em investigações OSINT, trate dados pessoais obtidos em fontes públicas conforme o art. 31 e a LGPD: colete o mínimo, registre a finalidade e não exponha dados de terceiros no relatório.'
    ],
    relatedCourses: ['cx-osint-osint', 'cx-osint-nomes', 'cx-osint-ferramentas', 'cx-osint-vazados', 'cx-fbi-osint'],
    link: 'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',
    citation: 'BRASIL. Lei nº 12.527, de 18 de novembro de 2011. Regula o acesso a informações previsto no inciso XXXIII do art. 5º, no inciso II do § 3º do art. 37 e no § 2º do art. 216 da Constituição Federal. Diário Oficial da União, Brasília, DF, 18 nov. 2011.'
  },
  {
    id: 'rfc-5322',
    title: 'RFC 5322 - Internet Message Format (Formato de Mensagem da Internet)',
    short: 'RFC 5322 - IMF',
    org: 'IETF - Internet Engineering Task Force (Network Working Group)',
    year: 2008,
    category: 'osint',
    icon: '📧',
    tipo: 'Padrão técnico (Standards Track)',
    ambito: 'Internet (global)',
    fontes: 'RFC Editor - texto oficial',
    summary: 'Define o Internet Message Format (IMF), a sintaxe e parte da semântica das mensagens de e-mail: a seção de cabeçalhos (header fields) com From, Sender, Reply-To, Date, Message-ID, Return-Path, Received e Subject, a estrutura de endereços, datas com fuso horário e o corpo da mensagem. É a referência técnica para ler cabeçalhos completos e entender por que o campo From, sozinho, não prova quem enviou a mensagem.',
    why: 'Todo analista OSINT de e-mails lê cabeçalhos e precisa distinguir remetente exibido (From/Reply-To), campos de rastreamento (Return-Path/Received) e o que pertence ao formato da mensagem. A RFC 5322 mostra que From pode exibir qualquer nome, que os trace fields são inseridos pelos servidores de transporte e que autenticação (SPF, DKIM, DMARC) e transporte (SMTP, RFC 5321) estão em outras especificações.',
    points: [
      'A mensagem é composta por header fields (nome, dois-pontos e corpo do campo) e, opcionalmente, corpo, separados por uma linha vazia (CRLF); linhas devem ter no máximo 998 caracteres, recomendado 78 (seções 2.1.1 e 2.3).',
      'Os únicos campos obrigatórios são a data de origem (Date) e o(s) originador(es) (From) — na prática, sistemas adicionam To, Subject e Message-ID (seção 3.6).',
      'Os originator fields são From, Sender (quando aplicável) e, opcionalmente, Reply-To; o From indica o autor da mensagem e pode ser acompanhado de um display-name livre (seção 3.6.2).',
      'Message-ID, In-Reply-To e References (seção 3.6.4) identificam a mensagem e encadeiam conversas; o domínio do Message-ID é apenas um indício, não prova de origem.',
      'Trace fields (Return-Path e Received, seção 3.6.7) registram o caminho da mensagem e devem ser lidos de baixo para cima; são inseridos pelos servidores, não pelo autor.',
      'A RFC 5322 define o conteúdo da mensagem, não o envelope nem a autenticação: SMTP (RFC 5321), MIME (RFC 2045-2049), SPF (RFC 7208), DKIM (RFC 6376) e DMARC (RFC 7489) são documentos separados.',
      'Endereços seguem local-part@domain (seção 3.4.1) e datas seguem a seção 3.3, com dia da semana opcional e fuso no formato +hhmm.'
    ],
    articles: [
      { ref: 'Seção 3.6.2', text: 'The originator fields of a message consist of the from field, the sender field (when applicable), and optionally the reply-to field.', comment: 'From é o autor indicado pelo remetente; não é autenticação. Em phishing, o display-name do From costuma imitar uma marca enquanto o endereço real é outro.' },
      { ref: 'Seção 3.6.4', text: 'Message-ID, In-Reply-To e References compõem os campos de identificação: o Message-ID deve estar presente e ser único, e os outros ligam a mensagem a respostas anteriores.', comment: 'Ao analisar e-mails, copie o Message-ID inteiro: por ser único, ele não aparece em outro assunto e ajuda a correlacionar mensagens em incidentes.' },
      { ref: 'Seção 3.6.7', text: 'Trace fields (Return-Path e Received) são acrescentados ao longo do transporte e não devem ser reordenados; o Return-Path registra o remetente de retorno usado entrega.', comment: 'Compare From com Return-Path e leia os Received de baixo para cima para reconstruir a rota real antes de acusar falsificação.' },
      { ref: 'Seção 2.2', text: 'Header fields are lines beginning with a field name, followed by a colon (":"), followed by a field body, and terminated by CRLF.', comment: 'Ao colar um cabeçalho no relatório, preserve os nomes dos campos como estão; eles não diferenciam maiúsculas de minúsculas, mas a grafia usual facilita a leitura.' }
    ],
    apply: [
      'Ao analisar um e-mail no OSINT, copie o cabeçalho completo (Mostrar original), destaque From, Return-Path, Received, Message-ID e Authentication-Results e compare os campos antes de concluir qualquer coisa.',
      'Use a lista de campos da RFC 5322 como guia de leitura: campos que o cliente exibe (From, Reply-To) podem ser manipulados; a autenticação depende de SPF, DKIM e DMARC, documentos separados.',
      'Em relatórios, cite a RFC 5322 como referência do formato da mensagem e evite afirmar que o From sozinho prova autoria: você estaria ignorando a diferença entre conteúdo e envelope.'
    ],
    relatedCourses: ['cx-osint-emails', 'cx-osint-osint', 'cx-osint-vazados', 'cx-osint-ferramentas', 'cx-osint-nomes'],
    link: 'https://datatracker.ietf.org/doc/html/rfc5322',
    citation: 'RESNICK, P. (Ed.). RFC 5322: Internet Message Format. Internet Engineering Task Force, Network Working Group, Standards Track, out. 2008. Disponível em: https://datatracker.ietf.org/doc/html/rfc5322. Acesso em: 30 dez. 2026.'
  },
  {
    id: 'termux-wiki',
    title: 'Termux Wiki - Documentação Oficial do Termux (Linux e Terminal no Android)',
    short: 'Termux Wiki',
    org: 'Termux Project - comunidade oficial (wiki.termux.com)',
    year: 2025,
    category: 'seguranca',
    icon: '📱',
    tipo: 'Documentação técnica (wiki oficial)',
    ambito: 'Android (global)',
    fontes: 'Termux Wiki; repositório termux/termux-app no GitHub',
    summary: 'Documentação oficial do Termux, emulador de terminal e ambiente Linux para Android sem necessidade de root. Reúne instruções de instalação pelo F-Droid ou GitHub (a versão da Play Store está descontinuada), gerenciamento de pacotes com pkg, armazenamento compartilhado com termux-setup-storage, servidor SSH na porta 8022, personalização via ~/.termux, serviços com termux-services e os complementos Termux:API, Termux:Boot e Termux:Tasker.',
    why: 'Quem estuda Termux no celular precisa de uma referência confiável para instalar de fonte oficial, entender o que roda sem root, escolher pacotes corretos e usar os complementos (API, Boot, Tasker) com a mesma assinatura. O wiki evita tutoriais desatualizados e explica conceitos do ambiente, como o sandbox do app, a porta SSH padrão e os limites do armazenamento compartilhado.',
    points: [
      'Instale o Termux pelo F-Droid ou pelas releases do GitHub; a versão da Play Store é antiga, descontinuada e não recebe atualizações de segurança.',
      'Os complementos Termux:API, Termux:Boot, Termux:Tasker e Termux:Widget precisam vir da mesma origem do Termux para que a assinatura e as permissões funcionem.',
      'O ambiente roda em sandbox sem root, com home em /data/data/com.termux/files/home e prefixo /data/data/com.termux/files/usr; root é opcional e não necessário para o dia a dia.',
      'O comando pkg é um invólucro sobre o apt/dpkg e gerencia pacotes (update, upgrade, install, uninstall, show, search) e espelhos com termux-change-repo.',
      'termux-setup-storage cria ~/storage com atalhos como shared, downloads e dcim, expondo o armazenamento compartilhado do aparelho — cuidado com dados sensíveis.',
      'O servidor OpenSSH do Termux escuta por padrão na porta 8022 (sshd no app, ssh -p 8022 no cliente); os serviços podem ser gerenciados com termux-services (sv-enable, sv status).',
      'A aparência fica em ~/.termux (termux.properties, colors.properties, font.ttf) e é aplicada com termux-reload-settings; tarefas longas pedem termux-wake-lock/termux-wake-unlock.',
      'termux-info lista versões do Termux, do Android, da CPU e dos repositórios; termux-change-repo ajuda quando um espelho está lento ou fora do ar.'
    ],
    articles: [
      { ref: 'Instalação (F-Droid e GitHub)', text: 'A documentação oficial orienta instalar o Termux pelo F-Droid ou pelas releases do repositório oficial no GitHub e alerta que a versão da Play Store está descontinuada, sem atualizações de segurança.', comment: 'Baixe também o Termux:API e outros complementos pelo mesmo canal. Misturar F-Droid e GitHub gera assinaturas diferentes e erros de permissão.' },
      { ref: 'Gerenciamento de pacotes (pkg)', text: 'O pkg funciona como um invólucro do apt/dpkg do Debian: pkg update e pkg upgrade atualizam índices e pacotes, pkg install instala e termux-change-repo seleciona um espelho alternativo de Mirrors by termux.dev.', comment: 'Atualize antes de instalar. Quando um download falhar, troque o espelho em vez de instalar arquivos soltos por fora.' },
      { ref: 'Armazenamento compartilhado', text: 'termux-setup-storage pede permissão de armazenamento ao Android e cria o diretório ~/storage com atalhos como shared, downloads, dcim, movies e music; a pasta privada do app permanece em /data/data/com.termux/files/home.', comment: 'Use ~/lab (área privada) para laboratório e dados sensíveis; a pasta compartilhada pode ser lida por outros apps.' },
      { ref: 'Acesso remoto e serviços (SSH / termux-services)', text: 'O servidor SSH do Termux usa a porta 8022 por padrão e o pacote openssh é instalado com pkg install openssh. Com termux-services, serviços como sshd e crond são ativados por sv-enable e verificados com sv status.', comment: 'A porta 8022 é padrão do Termux e não conflita com a porta 22 do PC. Mantenha o acesso apenas na rede local e encerre o serviço depois do uso.' },
      { ref: 'Personalização e Termux:API', text: 'As configurações visuais ficam em ~/.termux (termux.properties para teclas extras e comportamento, colors.properties para a paleta e font.ttf para a fonte) e são recarregadas com termux-reload-settings. O pacote termux-api, em conjunto com o app Termux:API, expõe notificações, clipboard, sensores, bateria e localização.', comment: 'Aplique o tema primeiro em um backup de ~/.termux: assim você reverte se a fonte ou as cores ficarem ilegíveis.' }
    ],
    apply: [
      'Ao montar o laboratório no celular, siga o wiki: instale Termux e Termux:API pelo F-Droid, rode pkg update && pkg upgrade, termine com termux-setup-storage e registre as versões com termux-info.',
      'Configure o SSH na porta 8022 com chave ed25519 e use-o apenas na rede local para transferir arquivos do PC; nunca exponha a porta no roteador de casa.',
      'Antes de personalizar, copie ~/.termux para ~/dotfiles; crie colors.properties com contraste legível e extra-keys com ESC, TAB, CTRL, ALT e setas, então aplique com termux-reload-settings.'
    ],
    relatedCourses: ['cx-trms-termux', 'cx-trms-ferramentas', 'cx-trms-personalizacao', 'cx-trms-api', 'cx-srv-linux'],
    link: 'https://wiki.termux.com/wiki/Main_Page',
    citation: 'TERMUX PROJECT. Termux Wiki: documentação oficial do emulador de terminal e ambiente Linux para Android. GitHub: termux/termux-app, 2025. Disponível em: https://wiki.termux.com/wiki/Main_Page. Acesso em: 30 dez. 2026.'
  }
);
