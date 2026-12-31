/* ============ PRÁTICAS PROFISSIONAIS — OSINT & Investigação Digital ============
   Receitas específicas usadas pelos laboratórios das aulas (university.js).
   Cada receita: title, goal, pre (comandos/roteiro comentado), steps
   (o que fazer + por que + como verificar), check e errors.
   Segurança: fontes abertas e dados públicos, com finalidade legítima e
   base legal (LGPD, LAI, Marco Civil). Proibido acessar contas de terceiros,
   fazer engenharia social ou baixar/comprar/usar bases de dados vazadas. */

PRACTICAL_RECIPES.push(
  {
    domain: 'osint', re: /definicao, ciclo|^osint:|ciclo de inteligencia|planejamento da investigacao|etica, lgpd|limites legais|fontes abertas, primarias|confiabilidade/,
    title: 'Ciclo OSINT: pergunta, base legal, coleta e hipóteses', tool: 'Ficha de caso / método',
    goal: 'Abrir um caso OSINT com pergunta delimitada, base legal, matriz de fontes e hipóteses concorrentes — sem coletar nada antes de planejar.',
    pre: `FICHA DE ABERTURA DE CASO OSINT
Caso: _________  Analista: _________  Data: ____/____/______
1) PERGUNTA DE PESQUISA (uma frase respondível):
   ______________________________________________________
2) PARA QUEM E POR QUÊ (decisão que o relatório apoia):
   ______________________________________________________
3) BASE LEGAL E FINALIDADE (LGPD art. 7o / LAI / dados públicos):
   ______________________________________________________
4) ESCOPO (inclui / NAO inclui):
   inclui: ______________________  nao inclui: ______________
5) CATEGORIAS DE FONTES (primarias, oficiais, secundarias):
   ______________________________________________________
6) HIPOTESE A: __________________  HIPOTESE B: ____________
7) RISCOS E DADOS PESSOAIS ENVOLVIDOS: ____________________
8) PRAZO E PRODUTO: ______________  Responsavel: __________
Regra de ouro: sem pergunta, base legal e escopo escritos, NAO iniciar coleta.`,
    steps: [
      ['Transforme o pedido em pergunta respondível', 'Delimite alvo, período, lugar e aspecto em uma única pergunta (ex.: uma empresa específica teve contrato público com o órgão X entre 2024 e 2026?). <strong>Por quê:</strong> pergunta vaga produz coleta infinita e relatório fraco. <strong>Como verificar:</strong> outra pessoa consegue responder sim, não ou um dado concreto lendo a pergunta.'],
      ['Registre base legal, finalidade e limites', 'Anote qual base legal/finalidade autoriza tratar dados pessoais, o que será coletado e o que está fora do escopo; se envolver terceiros, prefira dados públicos e agregados. <strong>Por quê:</strong> a LGPD se aplica a qualquer tratamento, inclusive no seu caderno de pesquisa. <strong>Como verificar:</strong> cada dado da lista de coleta tem justificativa e base legal.'],
      ['Liste hipóteses concorrentes antes de buscar', 'Escreva ao menos duas hipóteses (A e B) e o que cada uma prevê encontrar. <strong>Por quê:</strong> hipóteses explícitas reduzem o viés de confirmação, que faz o analista só enxergar o que quer. <strong>Como verificar:</strong> existe uma evidência que confirmaria e outra que refutaria cada hipótese.'],
      ['Mapeie fontes por categoria e confiabilidade', 'Monte uma tabela de fontes primárias (documento original, Diário Oficial), oficiais (portais do governo) e secundárias (imprensa, redes), atribuindo confiança inicial alta, média ou baixa. <strong>Por quê:</strong> fontes independentes e primárias sustentam conclusões em <strong>{T}</strong>. <strong>Como verificar:</strong> cada pergunta tem pelo menos duas fontes potenciais independentes.'],
      ['Faça uma coleta-semente mínima', 'Busque apenas o suficiente para validar a pergunta, registrar URL e data/hora e descobrir termos e identificadores que orientam a próxima rodada. <strong>Por quê:</strong> coletar tudo antes de entender o terreno gera ruído e desperdício. <strong>Como verificar:</strong> a ficha tem de 3 a 5 fontes registradas com link, data e o que confirmam.'],
      ['Revise o plano e só então amplie', 'Releia a ficha, corte dados desnecessários, ajuste hipóteses e defina a próxima rodada de coleta. <strong>Por quê:</strong> revisão do plano é mais barata do que retrabalho ou exposição indevida. <strong>Como verificar:</strong> a ficha está completa e você sabe exatamente qual é o próximo passo.']
    ],
    check: ['Pergunta de pesquisa única, delimitada e respondível.', 'Base legal, finalidade e limitações registradas na ficha do caso.', 'Pelo menos duas hipóteses concorrentes com evidências de confirmação e refutação.', 'Matriz de fontes com pelo menos 3 registros contendo URL, data/hora e confiança.', 'Plano de coleta revisado sem dados fora do escopo.'],
    errors: ['Começar a coletar antes de definir pergunta, escopo e base legal.', 'Escrever só uma hipótese e ignorar tudo o que a contradiz.', 'Anotar informação sem URL e sem data: achado sem rastreabilidade não serve ao relatório.']
  },
  {
    domain: 'osint', re: /google dorks|operadores de busca|\bgoogle\b|\bbing\b|duckduckgo/,
    title: 'Google Dorks e busca avançada com operadores', tool: 'Google / Bing / DuckDuckGo',
    goal: 'Encontrar documentos públicos indexados usando operadores de busca combinados, registrando cada consulta e validando os resultados em fontes oficiais.',
    pre: `# Laboratório de busca avançada (alvos públicos: sites oficiais e o seu próprio site)
# 1) Busca de documentos PDF em um domínio público:
site:gov.br filetype:pdf "transparencia" 2025
# 2) Combinação de operadores:
site:gov.br intitle:"licitacao" inurl:edital filetype:pdf -noticias
# 3) Excluir termos e usar OR:
"seguranca da informacao" (politica OR norma) site:gov.br filetype:pdf -"curso"
# 4) Página esquecida: cache e versões antigas
cache:exemplo.gov.br
# 5) Buscar no Wayback Machine (mais estável que cache):
#    https://web.archive.org/web/*/exemplo.gov.br/*
# 6) Registre cada consulta na planilha do caso:
#    data | buscador | query | resultados relevantes | URL | observacao
# Limite: nada de dorks para achar paineis, senhas ou dados privados de terceiros.`,
    steps: [
      ['Escolha um alvo público e defina o objetivo', 'Use um domínio oficial ou o seu próprio site e escreva o que procura (ex.: editais de licitação em PDF de 2025). <strong>Por quê:</strong> buscar sem objetivo gera dezenas de páginas irrelevantes. <strong>Como verificar:</strong> o objetivo cabe em uma frase com alvo, tipo de documento e período.'],
      ['Domine os operadores essenciais', 'Pratique site:, filetype:, intitle:, inurl:, allintext:, OR, aspas para frase exata e o sinal de menos para excluir termos. <strong>Por quê:</strong> operadores reduzem o ruído e revelam documentos que a busca simples não mostra. <strong>Como verificar:</strong> a mesma consulta com e sem operadores mostra uma diferença clara de precisão.'],
      ['Combine operadores em consultas progressivas', 'Comece amplo, acrescente um operador por vez e anote quantos resultados cada versão trouxe. <strong>Por quê:</strong> consultas encadeadas permitem saber qual operador trouxe o resultado útil. <strong>Como verificar:</strong> a tabela de consultas mostra a evolução do número de resultados.'],
      ['Valide o documento na fonte original', 'Abra o PDF e confirme órgão emissor, data, número do processo e se a URL pertence ao domínio oficial. <strong>Por quê:</strong> cópias em sites de terceiros podem estar alteradas ou desatualizadas. <strong>Como verificar:</strong> você tem o link oficial e o número de identificação do documento.'],
      ['Compare buscadores e registre limitações', 'Repita as duas melhores consultas no Bing e no DuckDuckGo, compare resultados e registre data/hora de cada busca. <strong>Por quê:</strong> resultados personalizados e índices diferentes mudam o que aparece. <strong>Como verificar:</strong> a planilha do caso contém buscador, consulta, data e link para cada achado.']
    ],
    check: ['Consulta ampla e refinada com operadores registradas na planilha do caso.', 'Pelo menos um documento oficial encontrado e validado na fonte original.', 'Comparação entre dois buscadores feita com data/hora registrada.', 'Nenhuma consulta voltada a painéis, credenciais ou dados privados de terceiros.'],
    errors: ['Confiar em snippets sem abrir o documento original.', 'Usar dorks para localizar dados privados, painéis administrativos ou senhas (além de antiético, pode ser crime).', 'Não registrar a consulta e não conseguir reproduzir o caminho até o achado.']
  },
  {
    domain: 'osint', re: /wayback|archive\.org|arquivos historicos|documentos, pdfs|\bpdfs?\b|planilhas|metadados e autoria/,
    title: 'Documentos, PDFs e Wayback Machine: autoria e histórico', tool: 'Wayback Machine / ExifTool / pdfinfo',
    goal: 'Recuperar versões antigas de páginas públicas, extrair metadados de documentos e registrar a trilha de evidências com hash e data/hora.',
    pre: `# 1) Versões arquivadas de uma URL pública (CDX API):
curl -s "https://web.archive.org/cdx/search/cdx?url=gov.br&output=json&limit=10&filter=statuscode:200"
# 2) Abra uma captura específica pelo timestamp retornado:
#    https://web.archive.org/web/20240101000000/https://www.gov.br/
# 3) Metadados de um PDF (em PC com poppler-utils e exiftool):
pdfinfo documento.pdf
exiftool -a -G1 -s documento.pdf | head -n 40
# 4) Integridade e identificação do arquivo:
sha256sum documento.pdf
file documento.pdf
# 5) Registre no diário do caso:
#    URL original | URL arquivada | timestamp | hash | autor/ferramenta | data do achado`,
    steps: [
      ['Salve o arquivo original e calcule o hash', 'Baixe o PDF ou documento da fonte oficial, guarde em evidencias/ sem editar e registre sha256sum e file. <strong>Por quê:</strong> o hash prova que a evidência não foi alterada depois. <strong>Como verificar:</strong> o hash está anotado junto com a URL e a data de acesso.'],
      ['Extraia metadados de autoria e criação', 'Use pdfinfo e exiftool para ler título, autor, criador, produtor, datas de criação e modificação. <strong>Por quê:</strong> metadados indicam ferramenta, autoria e possíveis inconsistências de <strong>{T}</strong>. <strong>Como verificar:</strong> você lista ao menos três campos e interpreta o que cada um significa.'],
      ['Consulte o histórico no Wayback Machine', 'Use a CDX API para listar capturas de uma URL pública e abra uma versão antiga para comparar com a atual. <strong>Por quê:</strong> páginas e documentos mudam, e a versão arquivada mostra o que existia em determinada data. <strong>Como verificar:</strong> a captura escolhida tem timestamp e URL original registrados.'],
      ['Compare versões e registre diferenças', 'Anote o que mudou entre duas capturas (texto removido, link alterado, documento substituído) citando os timestamps. <strong>Por quê:</strong> mudanças documentadas valem mais do que suposições. <strong>Como verificar:</strong> você consegue mostrar as duas versões e apontar a diferença exata.'],
      ['Avalie limites e autenticidade', 'Verifique se a captura é completa, se o domínio é oficial e se há assinatura digital ou outro indício de autenticidade. <strong>Por quê:</strong> capturas podem estar incompletas ou ser de páginas não oficiais. <strong>Como verificar:</strong> o relatório declara a origem, o hash e as limitações da cópia obtida.']
    ],
    check: ['Documento original salvo com hash SHA-256 e tipo identificado.', 'Metadados de autoria e datas extraídos e interpretados.', 'Captura do Wayback Machine com timestamp registrada e comparada com a atual.', 'Trilha de evidências com URL original, URL arquivada, hash e data/hora.'],
    errors: ['Editar ou renomear o arquivo original antes de calcular o hash.', 'Tratar metadados como prova definitiva de autoria: eles podem ser removidos ou forjados.', 'Citar uma página atual como se fosse a versão da época sem guardar a captura arquivada.']
  },
  {
    domain: 'osint', re: /usernames?|sherlock|maigret|whatsmyname|instagram|tiktok|facebook|linkedin|github|perfis publicos/,
    title: 'Usernames e perfis públicos com Sherlock, Maigret e verificação manual', tool: 'Sherlock / Maigret / WhatsMyName',
    goal: 'Mapear a pegada pública de um username (começando pelo seu próprio) em redes e repositórios, confirmando cada perfil manualmente e sem interação.',
    pre: `# 1) Ambiente Python isolado no PC (nunca instale Global sem necessidade):
python3 -m venv ~/osint-venv && source ~/osint-venv/bin/activate
pip install --upgrade pip
# 2) Sherlock (busca por username em centenas de sites):
pip install sherlock-project
sherlock meu_usuario_teste --timeout 10 --print-found
# 3) Maigret (relatório mais completo, em português):
pip install maigret
maigret meu_usuario_teste --top-sites 20 --timeout 10 --no-recursion
# 4) Conferência manual: abra cada perfil encontrado e registre:
#    URL | nome exibido | bio | data/hora | foto | sinais que confirmam a mesma pessoa
# 5) Nunca envie mensagens, follow, curtidas ou pedidos de amizade durante a pesquisa.
# Teste sempre primeiro com o SEU próprio username para medir falsos positivos.`,
    steps: [
      ['Prepare um ambiente Python isolado', 'Crie um venv, instale sherlock-project e maigret e confirme as versões antes de rodar qualquer consulta. <strong>Por quê:</strong> ferramentas OSINT mudam de dependências com frequência e o venv evita conflitos. <strong>Como verificar:</strong> os comandos respondem em --help dentro do ambiente ativado.'],
      ['Valide a ferramenta com o seu próprio username', 'Rode o Sherlock no seu próprio apelido e confira quantos resultados são realmente você. <strong>Por quê:</strong> medir falsos positivos no próprio perfil ensina a interpretar a saída. <strong>Como verificar:</strong> você calcula a taxa aproximada de acerto e lista os sites que mais erram.'],
      ['Pesquise o username do caso com limites', 'Use --timeout e, no Maigret, --top-sites para não disparar centenas de requisições; salve a saída bruta em evidencias/. <strong>Por quê:</strong> consultas agressivas violam termos de uso e podem bloquear seu IP. <strong>Como verificar:</strong> a saída foi salva e você registrou data/hora e parâmetros usados.'],
      ['Confirme cada perfil manualmente', 'Abra os perfis públicos encontrados, compare nome, bio, foto, links e data de criação e procure coerência com o caso. <strong>Por quê:</strong> username igual não garante a mesma pessoa: homônimos e contas abandonadas são comuns. <strong>Como verificar:</strong> cada perfil confirmado tem pelo menos dois sinais independentes anotados.'],
      ['Respeite limites de redes e privacidade', 'Não crie contas falsas, não interaja com pessoas, não acesse conteúdo privado nem contorne bloqueios; se o perfil for sensível, pare e registre a decisão. <strong>Por quê:</strong> engenharia social sem autorização viola termos de uso e pode configurar crime. <strong>Como verificar:</strong> o diário registra somente acessos a conteúdo público sem interação.'],
      ['Monte o mapa de pegada digital', 'Organize os perfis confirmados em uma tabela com URL, plataforma, dados públicos e confiança, e destaque contas antigas ou esquecidas. <strong>Por quê:</strong> esse mapa é o produto útil de <strong>{T}</strong> para o relatório ou para sua própria higiene digital. <strong>Como verificar:</strong> a tabela distingue perfis confirmados, prováveis e descartados.']
    ],
    check: ['Ambiente virtual Python criado e ferramentas instaladas com versão registrada.', 'Teste inicial feito com username próprio para calibrar falsos positivos.', 'Saída bruta salva com data/hora e parâmetros da consulta.', 'Cada perfil confirmado apresenta pelo menos dois sinais independentes.', 'Nenhuma interação, conta falsa ou tentativa de acesso a conteúdo privado.'],
    errors: ['Aceitar todo resultado do Sherlock como sendo da mesma pessoa sem conferência manual.', 'Rodar a ferramenta sem timeout e disparar centenas de requisições para redes sociais.', 'Enviar mensagens ou pedidos de amizade com perfil falso: risco de engenharia social e banimento.']
  },
  {
    domain: 'osint', re: /osint de e-?mails?|e-?mails?|cabecalhos? de e-?mail|registros mx|\bmx\b|spf\/dkim|gravatar|have i been pwned|pegada digital do e-?mail/,
    title: 'OSINT de e-mails: MX, cabeçalhos, SPF/DKIM/DMARC e exposição', tool: 'dig / analisador de cabeçalhos / HIBP',
    goal: 'Validar a infraestrutura de um domínio de e-mail, interpretar cabeçalhos completos e verificar a exposição de um endereço (começando pelo seu).',
    pre: `# 1) Registros do domínio (públicos, passivos):
dig +short MX exemplo.com.br
dig +short TXT exemplo.com.br
dig +short TXT _dmarc.exemplo.com.br
dig +short TXT seletor._domainkey.exemplo.com.br
# 2) Cabeçalho completo de um e-mail SEU (ex.: "Mostrar original" no Gmail):
#    Return-Path: <remetente@dominio>
#    Received: from ... by ...; data/hora
#    Authentication-Results: spf=pass dkim=pass dmarc=pass
#    From: Nome <endereco@dominio>
#    Message-ID: <...@dominio>
# 3) Exposição: consulte haveibeenpwned.com com o SEU e-mail
#    (anote breach, data e tipos de dados expostos)
# 4) Gravatar: verifique se o hash MD5 do e-mail tem perfil público
echo -n "seu-email@exemplo.com" | md5sum
# 5) Registre: endereço | domínio | MX | SPF/DKIM/DMARC | breaches | data/hora
# Limite: não tente adivinhar senhas nem acessar contas de terceiros.`,
    steps: [
      ['Valide o formato e separe domínio de caixa postal', 'Confira sintaxe do endereço, trate aliases com +tag e maiúsculas/minúsculas e identifique o domínio a consultar. <strong>Por quê:</strong> metade dos erros de <strong>{T}</strong> começa em endereço digitado errado ou em domínio descartável. <strong>Como verificar:</strong> você registra endereço normalizado, domínio e tipo de provedor.'],
      ['Consulte MX, SPF, DKIM e DMARC do domínio', 'Use dig para listar MX e TXT do domínio, o TXT _dmarc e o seletor DKIM quando público. <strong>Por quê:</strong> esses registros mostram quem envia e-mail pelo domínio e se há política antisspoofing. <strong>Como verificar:</strong> você anota os registros encontrados e classifica a política DMARC (none, quarantine ou reject).'],
      ['Leia o cabeçalho completo de um e-mail seu', 'Abra a opção de mostrar o original, identifique Return-Path, From, Message-ID, Received e Authentication-Results. <strong>Por quê:</strong> o cabeçalho revela a rota real da mensagem e o resultado SPF/DKIM/DMARC. <strong>Como verificar:</strong> você distingue remetente aparente (From) de remetente de retorno (Return-Path) e aponta a rota.'],
      ['Verifique exposição em vazamentos pelo HIBP', 'Consulte o seu próprio e-mail no Have I Been Pwned e registre breaches, datas e categorias de dados expostos. <strong>Por quê:</strong> saber o que vazou define a resposta necessária (senha, telefone, endereço). <strong>Como verificar:</strong> a tabela do caso lista cada breach e o tipo de dado comprometido.'],
      ['Cheque Gravatar e pegada pública do endereço', 'Calcule o MD5 do e-mail normalizado em minúsculas e veja se existe perfil público no Gravatar; pesquise o endereço em buscadores apenas para fontes públicas legítimas. <strong>Por quê:</strong> o e-mail conecta contas e apelidos, ampliando a compreensão da pegada digital. <strong>Como verificar:</strong> você separa o que é fato comprovado do que é associação provável.'],
      ['Documente a conclusão e as limitações', 'Resuma: provedor, política de autenticação, sinais de spoofing, exposição em breaches e recomendações (2FA, alias, senha única). <strong>Por quê:</strong> o relatório apoia decisão de segurança ou investigação. <strong>Como verificar:</strong> cada afirmação cita o registro, o cabeçalho ou a fonte consultada.']
    ],
    check: ['Endereço normalizado e domínio registrados.', 'Registros MX, SPF, DKIM e DMARC consultados com saída salva.', 'Cabeçalho completo de um e-mail próprio analisado (From x Return-Path x Received x Authentication-Results).', 'Exposição no HIBP registrada por breach e tipo de dado.', 'Conclusão com recomendações e limitações documentadas.'],
    errors: ['Tentar descobrir a caixa postal ou senha de terceiros a partir do domínio (não é OSINT passivo e é ilegal).', 'Concluir que um e-mail é falso só porque o From parece estranho, sem ler Authentication-Results e Return-Path.', 'Usar o e-mail de outra pessoa em consultas de vazamento sem base legal e finalidade.']
  },
  {
    domain: 'osint', re: /osint de nomes|\bnomes\b|pessoas|processos judiciais|diarios oficiais|lattes|producao cientifica|parentesco|familiares|homonimos/,
    title: 'OSINT de nomes e pessoas: variações, homônimos e fontes oficiais', tool: 'Diários oficiais / portais de transparência / Lattes',
    goal: 'Pesquisar um nome de forma estruturada, separando homônimos e confirmando vínculos apenas com fontes públicas e oficiais, sem expor dados sensíveis.',
    pre: `# ROTEIRO DE BUSCA POR NOME (fontes públicas e oficiais)
# 1) Normalize o nome e gere variações:
#    nome completo | sem acento | com sobrenomes abreviados | grafias antigas
# 2) Comece pelo seu próprio nome ou por pessoa pública/fictícia do exercício
# 3) Consultas em fontes oficiais (escolha conforme o caso):
#    - Diário Oficial da União: in.gov.br
#    - Diários oficiais estaduais/municipais: portais oficiais
#    - Portal da Transparência: portaldatransparencia.gov.br
#    - CNJ / tribunais: consultas processuais públicas
#    - TSE: candidaturas e contas eleitorais
#    - Lattes: buscatextual.cnpq.br
# 4) Para cada resultado, registre:
#    nome como consta | fonte | URL | data | data/hora do acesso | cidade/UF | dado
# 5) Homônimos: diferencie por cidade, filiação, data de nascimento, profissão
# 6) Nunca colete CPF completo, endereço residencial ou dados de menores sem
#    necessidade legal: o princípio da minimização da LGPD vale para o seu caderno.`,
    steps: [
      ['Normalize o nome e liste variações', 'Gere grafias sem acento, com e sem sobrenomes do meio, abreviações e possíveis erros de digitação. <strong>Por quê:</strong> registros antigos e digitalizações trazem variações que escapam de uma busca literal. <strong>Como verificar:</strong> a lista de variações está salva e cada uma foi testada ao menos uma vez.'],
      ['Busque primeiro em fontes oficiais', 'Pesquise o nome entre aspas em diários oficiais, Portal da Transparência, tribunais e TSE conforme a relevância para o caso. <strong>Por quê:</strong> fontes oficiais são a espinha dorsal de <strong>{T}</strong> e resistem a contestação. <strong>Como verificar:</strong> cada resultado relevante tem URL, data e trecho transcrito.'],
      ['Separe homônimos com critérios objetivos', 'Compare cidade/UF, filiação, data de nascimento, profissão e contexto; crie hipóteses de homônimo e descarte o que não tem confirmação cruzada. <strong>Por quê:</strong> atribuir atos a pessoa errada causa dano e invalida o relatório. <strong>Como verificar:</strong> cada vínculo atribuído ao nome tem pelo menos dois identificadores convergentes.'],
      ['Valide produção acadêmica e profissional', 'Consulte Lattes e portais de instituições para confirmar formação, vínculo profissional e áreas de atuação públicas. <strong>Por quê:</strong> dados curriculares públicos ajudam a distinguir pessoas e confirmar qualificações. <strong>Como verificar:</strong> o currículo citado pertence à pessoa correta segundo os identificadores do passo anterior.'],
      ['Mapeie apenas vínculos públicos relevantes', 'Se o caso exigir relações familiares ou societárias, use somente registros públicos (como QSA de empresas) e limite-se ao que responde à pergunta. <strong>Por quê:</strong> parentesco e vida privada são dados sensíveis e exigem finalidade legítima. <strong>Como verificar:</strong> cada vínculo registrado é sustentado por documento público e marcado como fato ou inferência.'],
      ['Monte a ficha da pessoa com minimização', 'Organize a ficha com nome, identificadores públicos necessários, fonte de cada dado, linha do tempo e lacunas, excluindo o que não serve ao objetivo. <strong>Por quê:</strong> <strong>{T}</strong> entrega uma síntese verificável, não um dossiê de curiosidades. <strong>Como verificar:</strong> outro analista reconstrói a ficha lendo apenas as fontes citadas.']
    ],
    check: ['Variações de grafia listadas e testadas em fontes oficiais.', 'Cada resultado com URL, data, data/hora de acesso e trecho transcrito.', 'Homônimos separados por pelo menos dois identificadores convergentes.', 'Dados pessoais limitados ao necessário para a finalidade declarada.', 'Ficha final separando fatos comprovados, inferências e lacunas.'],
    errors: ['Atribuir processo ou notícia a um homônimo só porque o nome é igual.', 'Coletar CPF, endereço ou dados de família sem necessidade legal e sem relação com a pergunta.', 'Copiar resultados de sites agregadores sem conferir o documento oficial de origem.']
  },
  {
    domain: 'osint', re: /empresas?|cnpj|socios|quadro societario|licitacoes|contratos|portal da transparencia|imoveis|cartorios|registros publicos|razao social|propriedade/,
    title: 'Empresas, CNPJ, licitações e registros públicos de imóveis', tool: 'Receita Federal / Portal da Transparência / Cartórios',
    goal: 'Levantar dados oficiais de uma empresa (CNPJ, sócios, contratos públicos) e entender como consultar registros de imóveis legalmente.',
    pre: `# ROTEIRO DE CONSULTA PÚBLICA DE EMPRESAS E BENS
# 1) Situação cadastral e QSA (dados abertos/Receita Federal):
#    https://solucoes.receita.fazenda.gov.br/servicos/cnpjreva/cnpjreva_solicitacao.asp
# 2) Contratos, licitações e sanções:
#    https://portaldatransparencia.gov.br
#    https://www.gov.br/compras (Compras.gov.br / PNCP: pncp.gov.br)
# 3) Diário Oficial da União (atos societários, nomeações):
#    https://www.in.gov.br
# 4) Juntas comerciais estaduais: atos constitutivos e alterações
# 5) Imóveis: matrícula é obtida em cartório de registro de imóveis
#    (certidão paga ou gratuita conforme o estado); não existe base pública
#    nacional de propriedade de imóveis. Use apenas imóveis do próprio caso.
# 6) Registre na planilha: CNPJ | razão social | data abertura | sócios |
#    contratos encontrados | fonte | URL | data/hora do acesso`,
    steps: [
      ['Confirme a identificação da empresa', 'Colete razão social, nome fantasia, CNPJ e natureza jurídica em fontes oficiais e compare com o que o caso informou. <strong>Por quê:</strong> CNPJ errado ou empresa homônima leva toda a análise ao lugar errado. <strong>Como verificar:</strong> o cartão CNPJ oficial confere com a razão social e o endereço informados no caso.'],
      ['Mapeie o quadro societário e alterações', 'Consulte o QSA e busque atos societários no Diário Oficial e na junta comercial quando acessíveis. <strong>Por quê:</strong> <strong>{T}</strong> passa por entender quem compõe e quem já compôs a sociedade. <strong>Como verificar:</strong> você lista sócios e administradores com data de entrada e fonte de cada informação.'],
      ['Cruze com contratos públicos e sanções', 'Pesquise o CNPJ e a razão social no Portal da Transparência e no Compras.gov.br/PNCP para achar contratos, licitações e eventuais sanções. <strong>Por quê:</strong> dados oficiais de gasto público são prova documental robusta. <strong>Como verificar:</strong> cada contrato encontrado tem número, órgão, valor, vigência e link oficial.'],
      ['Verifique registros de imóveis com cautela', 'Explique que a matrícula imobiliária é obtida em cartório de registro de imóveis e que não há base nacional pública; peça certidão apenas quando o caso e a base legal justificarem. <strong>Por quê:</strong> privacidade patrimonial e limites de acesso fazem parte da ética OSINT. <strong>Como verificar:</strong> o relatório registra o meio legal usado e o limite de acesso encontrado.'],
      ['Monte a linha do tempo corporativa', 'Ordene abertura, alterações societárias, contratos e sanções em ordem cronológica com a fonte ao lado de cada evento. <strong>Por quê:</strong> a linha do tempo revela padrões e incoerências que a lista solta esconde. <strong>Como verificar:</strong> cada evento tem data e link e não há eventos sem fonte.'],
      ['Valide e relacione com o objetivo', 'Reúna os achados que respondem à pergunta do caso, marque o que é fato e o que é inferência e descarte curiosidades sem relação. <strong>Por quê:</strong> <strong>{T}</strong> deve apoiar uma decisão, não virar um arquivo de dados aleatórios. <strong>Como verificar:</strong> o resumo responde à pergunta em até cinco linhas com fontes citadas.']
    ],
    check: ['CNPJ confirmado em fonte oficial com razão social, natureza e data de abertura.', 'Quadro societário e atos relevantes registrados com data e fonte.', 'Contratos/licitações/sanções conferidos no Portal da Transparência e no Compras.gov.br/PNCP.', 'Limites legais sobre imóveis e dados patrimoniais explicados no relatório.', 'Linha do tempo corporativa sem eventos sem fonte.'],
    errors: ['Confundir empresas com nomes parecidos ou usar CNPJ de filial como se fosse a matriz.', 'Tratar informação de site agregador como dado oficial sem abrir o portal do governo.', 'Tentar obter dados de propriedade de terceiros por meios duvidosos: a matrícula exige o caminho legal no cartório.']
  },
  {
    domain: 'osint', re: /geolocalizacao|mapas\b|satelite|street view|endereco ip|\bwhois\b|\basn\b|\bdns\b|shodan|censys|infraestrutura exposta|dispositivos na internet/,
    title: 'IP, DNS, WHOIS e infraestrutura: mapas e dispositivos expostos', tool: 'dig / RDAP / Shodan / mapas',
    goal: 'Transformar um IP ou domínio público em informações de rede rastreáveis (ASN, dono, DNS, serviços) e usar mapas para contextualizar um local público.',
    pre: `# 1) DNS público de um domínio:
dig +short A exemplo.com.br
dig +short MX exemplo.com.br
dig +short NS exemplo.com.br
# 2) Dono do IP e do bloco (RDAP público, sem WHOIS legado):
curl -s https://rdap.org/ip/8.8.8.8 | head -c 600
# 3) Serviços expostos na internet (use só em ativos seus ou com autorização):
#    Shodan: https://www.shodan.io  ->  org:"sua empresa" ou hostname:seudominio.com
#    Censys: https://search.censys.io ->  services.tls.certificates.leaf.subject...
# 4) Mapas e imagens de satélite/Street View: use para locais públicos,
#    confirme com pelo menos duas fontes e respeite direitos autorais.
# 5) Registre: IP/domínio | ASN | organização | país | DNS | achados | data/hora
# Limite: nunca acesse, escaneie ou explore dispositivos de terceiros.`,
    steps: [
      ['Resolva DNS e registre a infraestrutura básica', 'Use dig para A, AAAA, MX, NS e TXT de um domínio público e salve as respostas com data/hora. <strong>Por quê:</strong> DNS revela provedor, e-mail e serviços associados a <strong>{T}</strong>. <strong>Como verificar:</strong> a saída bruta está em evidencias/ e você identifica o provedor de DNS.'],
      ['Identifique IP, ASN e organização responsável', 'Consulte o IP no RDAP (rdap.org) e em serviços de ASN para saber bloco, país e organização; não use WHOIS legado como única fonte. <strong>Por quê:</strong> o RDAP é o registro público padronizado e rastreável. <strong>Como verificar:</strong> você anota ASN, organização e país com a URL da consulta.'],
      ['Pesquise ativos expostos apenas no escopo autorizado', 'Use Shodan ou Censys para consultar o seu próprio domínio ou ativos de um cliente autorizado, registrando os filtros usados. <strong>Por quê:</strong> esses mecanismos mostram serviços publicamente indexados e ajudam a avaliar a superfície de exposição. <strong>Como verificar:</strong> o relatório lista serviços encontrados, versão e recomendação de fechamento ou hardening.'],
      ['Contextualize locais com mapas e imagens', 'Compare mapa, imagem de satélite e Street View para um endereço público, anotando data da imagem e pontos de referência. <strong>Por quê:</strong> imagens ajudam a confirmar localização, mas podem estar desatualizadas. <strong>Como verificar:</strong> a localização é sustentada por pelo menos dois elementos independentes (via, prédio, coordenadas).'],
      ['Evite geolocalização indevida e EXIF alheio', 'Não use fotos pessoais de terceiros para descobrir residência ou rotina; para imóveis e locais sensíveis, limite-se ao que a finalidade autoriza. <strong>Por quê:</strong> localização é dado pessoal sensível e seu uso indevido gera dano e responsabilidade. <strong>Como verificar:</strong> o diário do caso registra a justificativa de cada local analisado.'],
      ['Consolide a ficha de infraestrutura', 'Reúna domínio, IP, ASN, provedor, DNS, serviços expostos e localização em uma ficha única com fontes e datas. <strong>Por quê:</strong> a visualização integrada é o entregável de <strong>{T}</strong>. <strong>Como verificar:</strong> outra pessoa reproduz as consultas usando os comandos e URLs anotados.']
    ],
    check: ['Consultas DNS (A, MX, NS, TXT) salvas com data/hora.', 'IP relacionado a ASN e organização via RDAP com URL registrada.', 'Shodan/Censys usados somente em ativos próprios ou autorizados.', 'Localização confirmada por dois elementos independentes e sem dados sensíveis desnecessários.', 'Ficha de infraestrutura consolidada e reproduzível.'],
    errors: ['Escanear ou acessar dispositivos de terceiros encontrados no Shodan (isso não é OSINT passivo e é crime).', 'Concluir localização exata a partir de uma única foto ou de um IP (IPs podem ser NAT, proxy ou CDN).', 'Publicar endereço residencial ou rotina de pessoas a partir de imagens, violando a LGPD.']
  },
  {
    domain: 'osint', re: /metadados exif|\bexif\b|analise de imagens|busca reversa de imagens|yandex|tineye|deepfakes?|invid|videos\b|quadros-chave/,
    title: 'Imagens, EXIF, busca reversa e verificação de vídeos', tool: 'ExifTool / Yandex / TinEye / InVID',
    goal: 'Extrair metadados de uma imagem própria ou pública, fazer busca reversa em vários buscadores e verificar contexto de vídeos e possíveis deepfakes.',
    pre: `# 1) Guarde o arquivo original e calcule o hash:
sha256sum foto.jpg && cp foto.jpg evidencias/foto-original.jpg
# 2) Metadados EXIF completos (em PC com exiftool):
exiftool -a -G1 -s foto.jpg
# 3) Pontos de atenção: GPS, data/hora original, câmera, software, autor
# 4) Busca reversa (faça em pelo menos dois buscadores):
#    - Yandex Images: https://yandex.com/images
#    - TinEye: https://tineye.com
#    - Google Lens: https://lens.google.com
# 5) Vídeo: instale a extensão InVID/WeVerify no navegador, extraia
#    quadros-chave e busque a origem do trecho mais antigo.
# 6) Registre: arquivo | hash | EXIF relevante | buscador | URLs de origem | data/hora
# Cuidado: EXIF pode ter sido removido ou editado; trate como indício, não prova.`,
    steps: [
      ['Preserve o original e calcule o hash', 'Copie a imagem para evidencias/ sem abrir no editor, calcule sha256sum e anote o nome original e a data de recebimento. <strong>Por quê:</strong> qualquer edição ou recompressão altera pixels e apaga metadados. <strong>Como verificar:</strong> o hash está registrado e a cópia de trabalho é separada da original.'],
      ['Extraia e interprete metadados EXIF', 'Rode exiftool -a -G1 -s e destaque GPS, data/hora original, modelo da câmera, software e autor; explique limitações. <strong>Por quê:</strong> em <strong>{T}</strong>, EXIF orienta a investigação, mas pode ser forjado ou removido por redes sociais. <strong>Como verificar:</strong> você lista os campos encontrados e diz quais sustentam alguma hipótese.'],
      ['Faça busca reversa em dois ou mais buscadores', 'Envie a imagem para Yandex, TinEye e Google Lens e compare resultados: mesma imagem, imagens parecidas, versões cortadas e data mais antiga. <strong>Por quê:</strong> cada buscador tem índice e algoritmos diferentes. <strong>Como verificar:</strong> a planilha lista buscador, resultados relevantes, URL mais antiga e data/hora da consulta.'],
      ['Verifique contexto e possíveis edições', 'Compare a imagem encontrada com a versão original, procure cortes, marcas dágua, elementos repetidos e inconsistências de iluminação ou texto. <strong>Por quê:</strong> imagens fora de contexto são usadas para desinformar. <strong>Como verificar:</strong> o relatório descreve as evidências visuais que sustentam ou refutam a autenticidade.'],
      ['Analise vídeos com InVID e quadros-chave', 'Instale InVID/WeVerify, extraia quadros-chave de um vídeo público e busque o trecho mais antigo para descobrir data e contexto originais. <strong>Por quê:</strong> vídeos são recortados e reaproveitados com legendas falsas. <strong>Como verificar:</strong> você registra o quadro analisado, as URLs encontradas e a data mais antiga com fonte.'],
      ['Conclua com grau de confiança', 'Resuma o que os metadados, a busca reversa e o contexto sustentam, classifique a confiança e registre lacunas. <strong>Por quê:</strong> conclusão honesta reconhece quando a imagem não pode ser autenticada. <strong>Como verificar:</strong> cada afirmação do laudo aponta para um arquivo, hash ou URL rastreada.']
    ],
    check: ['Arquivo original preservado com hash SHA-256.', 'EXIF extraído e interpretado com limitações explícitas.', 'Busca reversa feita em pelo menos dois buscadores com data/hora registrada.', 'Vídeo analisado com quadro-chave e origem mais antiga documentada.', 'Conclusão com grau de confiança e lacunas.'],
    errors: ['Abrir e salvar a imagem antes de extrair EXIF, apagando metadados.', 'Declarar que uma imagem é falsa ou verdadeira com base em um único buscador.', 'Publicar foto de pessoa privada encontrada em busca reversa sem base legal e finalidade.']
  },
  {
    domain: 'osint', re: /dados vazados|vazamentos?|vazaram|verificando se seus dados|resposta a vazamento|credenciais|2fa|passkeys|monitoramento continuo|exposicao|o que nunca fazer/,
    title: 'Dados vazados: verificação defensiva, resposta e proteção', tool: 'Have I Been Pwned / gerenciador de senhas / 2FA',
    goal: 'Verificar a exposição dos seus próprios dados, conter o risco de credenciais vazadas e documentar a resposta a incidentes sem nunca usar dados de terceiros.',
    pre: `# VERIFICAÇÃO DEFENSIVA (somente dos seus próprios dados)
# 1) Consulte os seus e-mails em https://haveibeenpwned.com
#    Anote: conta | breach | data | dados expostos (senha, telefone, endereço...)
# 2) Se for empresa, verifique também domínios em /DomainSearch
# 3) Procure senhas repetidas no seu gerenciador de senhas
# 4) Troque por senhas únicas (16+ caracteres) e ative 2FA ou passkey:
#    e-mail | banco | GitHub | redes sociais | lojas
# 5) Encerre sessões ativas e revogue tokens/apps antigos
# 6) Ative alertas: notificações do HIBP, alertas do gerenciador e revisão mensal
# 7) LGPD art. 48: se você trata dados de terceiros e houve incidente relevante,
#    avalie comunicação à ANPD e aos titulares
# 8) Registre: data | conta | breach | dados afetados | acao tomada | responsavel
# PROIBIDO: baixar, comprar, vender ou testar credenciais de terceiros
# (Lei 12.737/2012, LGPD e crimes ciberneticos).`,
    steps: [
      ['Verifique os seus próprios e-mails e domínios', 'Consulte cada conta sua no Have I Been Pwned, registre os breaches e os tipos de dados expostos e, se tiver domínio próprio, use a busca de domínio. <strong>Por quê:</strong> saber o que vazou define a resposta certa em <strong>{T}</strong>. <strong>Como verificar:</strong> a planilha do caso lista conta, breach, data e dados afetados.'],
      ['Classifique a gravidade de cada exposição', 'Diferencie e-mail + senha (risco de acesso), telefone/endereço (risco de phishing e golpe) e dados de pagamento (risco financeiro). <strong>Por quê:</strong> priorizar pelo risco real evita pânico e foco errado. <strong>Como verificar:</strong> cada item tem nível alto, médio ou baixo com justificativa.'],
      ['Contenha: senhas únicas, 2FA e sessões', 'Troque as senhas expostas por outras únicas geradas no gerenciador, ative 2FA (app ou chave física) ou passkey e encerre sessões ativas e apps autorizados. <strong>Por quê:</strong> uma senha vazada reutilizada abre todas as contas parecidas. <strong>Como verificar:</strong> você lista as contas corrigidas, o método de 2FA e a data da troca.'],
      ['Monitore e crie alertas contínuos', 'Ative notificações de novos vazamentos, revise dispositivos e sessões mensalmente e cadastre-se para alertas de domínio se for empresa. <strong>Por quê:</strong> vazamentos novos surgem com o tempo e a exposição não é evento único. <strong>Como verificar:</strong> existe uma rotina mensal documentada com responsável e data da última revisão.'],
      ['Documente a resposta e obrigações legais', 'Monte um relatório simples do incidente: o que vazou, quando, o que foi feito, quem foi afetado e se cabe comunicação à ANPD e aos titulares (LGPD art. 48). <strong>Por quê:</strong> registro e transparência reduzem danos e demonstram diligência. <strong>Como verificar:</strong> o relatório tem cronologia, ações e decisão fundamentada sobre notificação.'],
      ['Reforce o limite ético e legal', 'Recuse-se a baixar, comprar, vender ou testar credenciais de terceiros e explique por que isso configura crime (Lei 12.737/2012) e violação da LGPD, mesmo em nome da curiosidade ou de um teste. <strong>Por quê:</strong> dados vazados não são fonte aberta: foram obtidos de forma ilícita. <strong>Como verificar:</strong> o diário do caso registra apenas consultas defensivas aos seus próprios dados.']
    ],
    check: ['Contas próprias verificadas no HIBP com breaches e dados expostos registrados.', 'Exposições classificadas por gravidade com justificativa.', 'Senhas únicas, 2FA/passkey e encerramento de sessões executados.', 'Rotina de monitoramento com data e responsável definidos.', 'Relatório de incidente com decisão sobre notificação (LGPD art. 48).', 'Nenhum dado de terceiro baixado, comprado ou testado.'],
    errors: ['Baixar bases de vazamento ou testar logins de outras pessoas: é crime, mesmo que o dado esteja público.', 'Trocar apenas a senha da conta vazada e manter a mesma senha em outros sites.', 'Ignorar a exposição de telefone e e-mail usados em phishing depois do vazamento.']
  },
  {
    domain: 'osint', re: /ferramentas osint|theharvester|maltego|recon-ng|osint framework|automacao em python|scripts de coleta|python/,
    title: 'Ferramentas OSINT: theHarvester, Maltego, OSINT Framework e Python', tool: 'theHarvester / Maltego / OSINT Framework / Python',
    goal: 'Conhecer e executar ferramentas de coleta em escopo autorizado (seu domínio próprio), validar resultados e escrever um script Python educado com limites.',
    pre: `# 1) Ambiente isolado no PC:
python3 -m venv ~/osint-tools && source ~/osint-tools/bin/activate
pip install --upgrade pip
# 2) theHarvester (coleta passiva; use o SEU domínio ou alvo autorizado):
pip install theHarvester
theHarvester -d seu-dominio.com -b duckduckgo,bing -l 50
# 3) OSINT Framework: catálogo visual para escolher fontes por tipo de alvo
#    https://osintframework.com
# 4) Maltego CE: instale do site oficial e use apenas fontes legais;
#    comece por um domínio seu para entender transformações e entidades.
# 5) Recon-ng: módulos passivos em ambiente isolado
pip install recon-ng
# 6) Script Python educado (RDAP público), salvando o JSON bruto:
#    import requests, json, time, pathlib
#    r = requests.get("https://rdap.org/domain/exemplo.com", timeout=15,
#                     headers={"User-Agent": "osint-lab-estudo"})
#    time.sleep(2)  # respeite o servidor
#    pathlib.Path("evidencias/rdap.json").write_text(json.dumps(r.json(), indent=2))
# Limite: nada de brute force, credenciais ou coleta massiva de dados pessoais.`,
    steps: [
      ['Isole as ferramentas em um ambiente virtual', 'Crie um venv para OSINT, instale as ferramentas uma a uma e registre as versões em ambiente.txt. <strong>Por quê:</strong> pacotes de segurança mudam muito e conflitam com o Python do sistema. <strong>Como verificar:</strong> cada ferramenta responde a --help dentro do ambiente ativado.'],
      ['Rode theHarvester apenas em alvo autorizado', 'Use como alvo o seu próprio domínio ou um cliente com autorização, escolha fontes passivas (DuckDuckGo, Bing), limite resultados com -l e salve a saída. <strong>Por quê:</strong> coleta massiva gera ruído, bloqueios e problemas legais. <strong>Como verificar:</strong> a saída foi salva em evidencias/ com o comando e a data.'],
      ['Explore o OSINT Framework e o Maltego com método', 'Percorra a árvore do OSINT Framework para o seu tipo de alvo e, no Maltego CE, faça transformações a partir de um domínio seu entendendo cada entidade. <strong>Por quê:</strong> ferramentas visuais ajudam a enxergar relações, mas não substituem a validação. <strong>Como verificar:</strong> você explica o caminho escolhido e quais fontes cada transformação consultou.'],
      ['Valide e deduplicate resultados', 'Compare os achados das ferramentas com fontes oficiais, remova duplicidades e marque falso positivo; nunca registre resultado sem conferência. <strong>Por quê:</strong> ferramentas OSINT erram e produzem dados desatualizados. <strong>Como verificar:</strong> a planilha final tem apenas achados confirmados e o motivo de cada descarte.'],
      ['Escreva um script Python com limites e cache', 'Use requests com cabeçalho de identificação, timeout, pausa entre chamadas (time.sleep), gravação do JSON bruto e da data/hora; trate erros HTTP. <strong>Por quê:</strong> automação responsável respeita o servidor e mantém rastreabilidade. <strong>Como verificar:</strong> o script salva a evidência e você entende cada linha dele.'],
      ['Documente o uso ético e os termos de cada fonte', 'Anote para cada ferramenta/fonte os termos de uso, limites de requisição e restrições de dados pessoais aplicáveis ao caso. <strong>Por quê:</strong> usar ferramenta de terceiro não transfere a responsabilidade legal. <strong>Como verificar:</strong> o README do laboratório lista ferramenta, fonte, limite e base legal.']
    ],
    check: ['Ambiente virtual criado e versões das ferramentas registradas.', 'theHarvester executado apenas em alvo próprio/autorizado com saída salva.', 'OSINT Framework e Maltego explorados com método e fontes identificadas.', 'Resultados validados, deduplicados e falsos positivos descartados com justificativa.', 'Script Python com timeout, pausa, User-Agent e evidência salva.', 'Termos de uso e limites legais documentados por ferramenta.'],
    errors: ['Rodar theHarvester ou scripts em domínios de terceiros sem autorização.', 'Confiar na saída da ferramenta sem validar em fonte oficial.', 'Fazer scraping agressivo ignorando robots.txt, termos de uso e limites do servidor.']
  },
  {
    domain: 'osint', re: /verificacao de informacoes|desinformacao|relatorio|dossie|opsec|anonimato|\bvpn\b|protecao de fontes|linha do tempo/,
    title: 'Relatório OSINT, verificação e OPSEC do pesquisador', tool: 'Dossiê rastreável / OPSEC',
    goal: 'Transformar achados verificados em um relatório claro e reproduzível, com linha do tempo, fontes arquivadas e proteção do pesquisador e das fontes.',
    pre: `# ESTRUTURA DO RELATORIO OSINT (modelo)
# 1) SUMARIO EXECUTIVO (ate 5 linhas: pergunta + resposta + confianca)
# 2) PERGUNTA, ESCOPO E BASE LEGAL
# 3) METODOLOGIA (fontes consultadas, periodo, ferramentas, limitacoes)
# 4) ACHADOS (fato | evidencia | fonte | data/hora | confianca)
# 5) LINHA DO TEMPO (data | evento | fonte)
# 6) ANALISE (hipoteses confirmadas/refutadas, inferencias marcadas)
# 7) LIMITACOES E LACUNAS
# 8) ANEXOS (URLs, capturas, hashes SHA-256, consultas)
# OPSEC DO PESQUISADOR:
# - perfil de navegador separado, sem logins pessoais
# - VPN confiavel quando o caso exigir ocultar o IP do pesquisador
# - nao interagir com alvos nem usar contas reais em fontes sensiveis
# - minimizar dados pessoais e definir prazo de descarte do material
# - revisao por par antes da entrega`,
    steps: [
      ['Triangule e classifique cada achado', 'Confronte cada achado com pelo menos duas fontes independentes (ou um documento oficial primário) e classifique como fato, inferência ou hipótese. <strong>Por quê:</strong> a credibilidade de <strong>{T}</strong> depende de saber o que foi provado e com que força. <strong>Como verificar:</strong> a tabela de achados tem colunas de evidência, fonte e confiança preenchidas.'],
      ['Monte a linha do tempo e o dossiê', 'Ordene os eventos com data, descrição e fonte; escreva o relatório com sumário executivo, método, achados, análise, limitações e anexos. <strong>Por quê:</strong> estrutura padronizada facilita a leitura e a auditoria por terceiros. <strong>Como verificar:</strong> cada afirmação do relatório aponta para um anexo ou fonte numerada.'],
      ['Aplique verificação contra desinformação', 'Cheque data original, contexto, autoria e possíveis edições de cada conteúdo; desconfie de recortes virais e busque a fonte primária antes de citar. <strong>Por quê:</strong> conteúdo fora de contexto é a matéria-prima da desinformação. <strong>Como verificar:</strong> nenhum conteúdo entra no relatório sem origem e data confirmadas.'],
      ['Proteja você e suas fontes (OPSEC)', 'Separe perfil de navegador e máquina virtual quando necessário, evite logar em contas pessoais durante a pesquisa, use VPN confiável se o caso exigir e nunca interaja com alvos. <strong>Por quê:</strong> OPSEC evita vazar sua identidade, sua localização e a existência da investigação. <strong>Como verificar:</strong> o checklist de OPSEC está anexado com as decisões tomadas.'],
      ['Minimize, arquive e defina descarte', 'Guarde apenas o necessário, proteja os arquivos com senha ou criptografia, registre hashes e estabeleça prazo para apagar dados pessoais que não precisam ser retidos. <strong>Por quê:</strong> a LGPD exige finalidade, necessidade e segurança também no seu dossiê. <strong>Como verificar:</strong> existe um inventário de evidências com data prevista de descarte.'],
      ['Peça revisão por par e feche o caso', 'Outro analista revisa fontes, lógica e linguagem, aponta fragilidades e você corrige antes de entregar; registre a versão final e a data. <strong>Por quê:</strong> revisão crítica separa análise de suposição. <strong>Como verificar:</strong> os apontamentos do revisor foram respondidos e a versão final está versionada.']
    ],
    check: ['Achados triangulados e classificados como fato, inferência ou hipótese.', 'Relatório com sumário executivo, método, achados, linha do tempo, limitações e anexos.', 'Toda afirmação relevante com fonte ou anexo rastreável.', 'Checklist de OPSEC preenchido (perfil, VPN, sem interação, sem logins pessoais).', 'Inventário de evidências com criptografia e prazo de descarte.', 'Revisão por par registrada e versão final versionada.'],
    errors: ['Escrever opinião como fato e omitir limitações para deixar a conclusão mais forte.', 'Misturar vida pessoal e pesquisa no mesmo navegador, vazando identidade ou sessão.', 'Guardar dados pessoais além do prazo e sem necessidade, contrariando a LGPD.']
  }
);
