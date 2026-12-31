/* ============ PROVAS / EXAMES ============
   Avaliação por área: múltipla escolha com explicação.
   Aprovação: 70%. XP: proporcional à nota.
================================================ */

const EXAMS = [
{
  id: 'exam-logica',
  title: 'Prova — Lógica de Programação',
  courseArea: 'logica',
  desc: 'Variáveis, condições, loops, arrays e funções.',
  questions: [
    { q: 'Qual estrutura repete um bloco enquanto uma condição for verdadeira?', options: ['if/else', 'while', 'switch', 'for...of'], correct: 1, explanation: 'while executa ENQUANTO a condição for verdadeira. if decide uma vez; switch compara valores; for...of percorre coleções.' },
    { q: 'Em maioria das linguagens, o primeiro índice de um array é:', options: ['1', '0', '-1', 'depende da linguagem'], correct: 1, explanation: 'C, Java, JavaScript, C#, Python: índices começam em 0.' },
    { q: 'Quanto vale 10 % 3 (módulo)?', options: ['3', '3.33', '1', '0'], correct: 2, explanation: '10 dividido por 3 = 3 com resto 1. O módulo devolve o resto.' },
    { q: 'O que é uma função pura?', options: ['Uma que imprime na tela', 'Uma que sempre retorna o mesmo valor para as mesmas entradas e não causa efeitos colaterais', 'Uma que recebe um array', 'Uma função anônima'], correct: 1, explanation: 'Função pura: mesmas entradas → mesma saída, sem modificar nada de fora. Base de código testável.' },
    { q: 'Loop com corpo executando 0 vezes é possível com:', options: ['while (sempre)', 'do-while', 'for clássico com condição falsa desde o início', 'if'], correct: 2, explanation: 'do-while executa pelo menos 1 vez. For clássico checa a condição ANTES: se falsa, 0 execuções.' },
    { q: 'Qual pilar de POO esconde os detalhes internos de uma classe?', options: ['Herança', 'Polimorfismo', 'Encapsulamento', 'Abstração'], correct: 2, explanation: 'Encapsulamento: dados protegidos, acesso por métodos públicos.' },
    { q: 'Array = [3, 1, 4, 1, 5]. Após arr[1] = 9, qual o array?', options: ['[3, 9, 4, 1, 5]', '[3, 1, 9, 1, 5]', '[9, 1, 4, 1, 5]', 'erro'], correct: 0, explanation: 'Índice 1 é o segundo elemento: o 1 vira 9.' },
    { q: 'Quantas vezes o loop "for i de 1 até 10 (inclusive)" executa?', options: ['9', '10', '11', '8'], correct: 1, explanation: '1,2,3,4,5,6,7,8,9,10 = 10 iterações.' }
  ]
},
{
  id: 'exam-js',
  title: 'Prova — JavaScript',
  courseArea: 'javascript',
  desc: 'Sintaxe, DOM, promises e assíncrono.',
  questions: [
    { q: 'Qual palavra-chave declara uma constante em JS moderno?', options: ['var', 'let', 'const', 'static'], correct: 2, explanation: 'const: não reatribuível. Use por padrão; let quando muda; esqueça var.' },
    { q: 'O que imprime? console.log(typeof null)', options: ['"null"', '"object"', '"undefined"', 'erro'], correct: 1, explanation: 'Bug histórico de JS: typeof null === "object". null é "ausência de valor" mas o tipo diz object.' },
    { q: 'Qual método transforma CADA elemento de um array?', options: ['filter', 'map', 'reduce', 'find'], correct: 1, explanation: 'map: 1 entrada → 1 saída, array do mesmo tamanho. filter reduz, reduce agrega, find retorna o primeiro.' },
    { q: 'O que faz "await" dentro de função async?', options: ['Bloqueia a thread principal', 'Pausa a execução da função até a Promise resolver, sem travar o event loop', 'Cria uma nova thread', 'Não faz nada'], correct: 1, explanation: 'await pausa DENTRO da função async; o event loop continua livre para outras tarefas.' },
    { q: 'Qual seleciona o PRIMEIRO elemento que bate com o seletor?', options: ['querySelectorAll', 'getElementById', 'querySelector', 'createElement'], correct: 2, explanation: 'querySelector retorna o primeiro match (ou null). querySelectorAll retorna todos (NodeList).' },
    { q: 'O que é uma closure?', options: ['Um tipo de loop', 'Função que lembra as variáveis do escopo onde foi criada', 'Uma promise pendente', 'Um método de array'], correct: 1, explanation: 'Closure: função + seu escopo léxico. Base de módulos, contadores e callbacks.' },
    { q: '[1,2,3].flatMap(x => [x, x*10]) retorna:', options: ['[1,10,2,20,3,30]', '[1,2,3]', '[[1,10],[2,20],[3,30]]', 'erro'], correct: 0, explanation: 'flatMap mapeia e achata um nível: cada x vira [x, x*10], tudo concatenado.' },
    { q: 'Promise.all rejeita quando:', options: ['Todas as promises rejeitam', 'Qualquer uma das promises rejeita', 'Nenhuma rejeita', 'Timeout'], correct: 1, explanation: 'all: falha rápido (1 rejeita → todas rejeitam). allSettled espera todas sem falhar.' }
  ]
},
{
  id: 'exam-matematica',
  title: 'Prova — Matemática',
  courseArea: 'mat-base',
  desc: 'Frações, porcentagem, equações e geometria.',
  questions: [
    { q: 'Quanto é 15% de 200?', options: ['15', '20', '30', '35'], correct: 2, explanation: '0,15 × 200 = 30.' },
    { q: 'Resolva: 2x + 6 = 14. x = ?', options: ['2', '4', '6', '10'], correct: 1, explanation: '2x = 8 → x = 4.' },
    { q: 'Quanto é 1/2 + 1/3?', options: ['2/5', '5/6', '1/5', '3/6'], correct: 1, explanation: 'MMC = 6: 3/6 + 2/6 = 5/6.' },
    { q: 'Um produto de R$ 80 com desconto de 25% custa:', options: ['R$ 20', 'R$ 55', 'R$ 60', 'R$ 65'], correct: 2, explanation: '80 × 0,75 = 60.' },
    { q: 'Delta (b²-4ac) de x²-4x+4 é:', options: ['0 (uma raiz)', 'positivo', 'negativo', '4'], correct: 0, explanation: '(-4)² - 4(1)(4) = 16-16 = 0 → raiz dupla x=2. Note: x²-4x+4 = (x-2)².' },
    { q: 'Área de um círculo de raio 2:', options: ['4π', '2π', '8π', '16π'], correct: 0, explanation: 'A = πr² = π·4 = 4π ≈ 12,57.' },
    { q: 'Catetos 5 e 12. Hipotenusa = ?', options: ['15', '13', '17', '14'], correct: 1, explanation: '√(25+144) = √169 = 13. Triplo clássico 5-12-13.' },
    { q: 'Juros: R$ 1000 a 10% ao ano por 2 anos (compostos) rendem:', options: ['R$ 200', 'R$ 210', 'R$ 1210 no total', 'R$ 1200 no total'], correct: 1, explanation: 'M = 1000×1,1² = 1210 → juros = R$ 210. Simples daria 200.' }
  ]
},
{
  id: 'exam-redes',
  title: 'Prova — Redes',
  courseArea: 'redes',
  desc: 'TCP/IP, DNS, portas e protocolos.',
  questions: [
    { q: 'Qual porta o HTTPS usa por padrão?', options: ['80', '443', '22', '25'], correct: 1, explanation: '443 = HTTPS. 80 = HTTP, 22 = SSH, 25 = SMTP.' },
    { q: 'O que faz o DNS?', options: ['Criptografa dados', 'Traduz nomes de domínio em IPs', 'Roteia pacotes', 'Armazena sites'], correct: 1, explanation: 'DNS = agenda da internet: google.com → 142.250.x.x.' },
    { q: 'TCP vs UDP: qual é confiável e garante ordem?', options: ['UDP', 'TCP', 'ambos', 'nenhum'], correct: 1, explanation: 'TCP: conexão, ordem, reenvio (web, email). UDP: rápido sem garantia (streaming, jogos).' },
    { q: 'Quantas camadas tem o modelo OSI?', options: ['4', '5', '6', '7'], correct: 3, explanation: '7: Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace, Físico.' },
    { q: '127.0.0.1 é:', options: ['IP público', 'loopback (o próprio computador)', 'IP de broadcast', 'gateway padrão'], correct: 1, explanation: '127.0.0.1 = localhost. Teste: ping 127.0.0.1 verifica a stack TCP/IP.' },
    { q: 'Qual camada do OSI o roteador opera principalmente?', options: ['2 (Enlace)', '3 (Rede)', '4 (Transporte)', '7 (Aplicação)'], correct: 1, explanation: 'Roteador = camada 3 (IP). Switch = camada 2 (MAC).' },
    { q: 'O handshake TCP tem quantas vias?', options: ['2', '3', '4', '5'], correct: 1, explanation: 'SYN → SYN-ACK → ACK. Três mensagens para abrir conexão.' },
    { q: 'Qual comando mostra o caminho de saltos até um destino?', options: ['ping', 'tracert/traceroute', 'nslookup', 'netstat'], correct: 1, explanation: 'tracert (Windows) / traceroute (Linux) lista cada roteador do caminho.' }
  ]
},
{
  id: 'exam-ciber',
  title: 'Prova — Cibersegurança',
  courseArea: 'ciber',
  desc: 'OWASP, criptografia, autenticação e fundamentos de ataque/defesa.',
  questions: [
    { q: 'O tripé da segurança (CIA) é:', options: ['Confidencialidade, Integridade, Disponibilidade', 'Criptografia, Acesso, Autenticação', 'Controle, Auditoria, Compliance', 'Código, Infra, Application'], correct: 0, explanation: 'CIA Triad: Confidencialidade, Integridade, Disponibilidade — base de toda segurança da informação.' },
    { q: 'Para guardar senhas, use:', options: ['MD5 rápido', 'Texto cifrado com AES', 'bcrypt/Argon2 com salt', 'Base64'], correct: 2, explanation: 'Hash lento + salt (bcrypt/Argon2). MD5/SHA-1 são rápidos demais (força bruta viável). Base64 não é criptografia.' },
    { q: 'SQL Injection é prevenido com:', options: ['Esconder o banco', 'Prepared statements / queries parametrizadas', 'Senhas mais fortes', 'Firewall'], correct: 1, explanation: 'Parametrizar separa código de dados: o input nunca vira SQL executável.' },
    { q: 'XSS permite ao atacante:', options: ['Interceptar pacotes de rede', 'Injetar scripts que executam no navegador de vítimas', 'Desligar servidores', 'Roubar chaves SSH'], correct: 1, explanation: 'Cross-Site Scripting: código malicioso roda no browser da vítima (roubo de sessão, defacement).' },
    { q: 'MFA bloqueia a maioria dos ataques porque:', options: ['É mais rápido de digitar', 'Roubar a senha não basta — precisa do segundo fator', 'Criptografa a conexão', 'Esconde o servidor'], correct: 1, explanation: 'Algo que você sabe + algo que você tem. Senha vazada sozinha não abre a conta.' },
    { q: 'O que é engenharia social?', options: ['Ataque a cabos de rede', 'Manipulação psicológica para fazer pessoas revelarem informações ou comet actions inseguras', 'Análise de código', 'Escaneamento de portas'], correct: 1, explanation: 'Phishing, pretexting, baiting: exploram CONFIANÇA e urgência, não vulnerabilidades técnicas.' },
    { q: 'HTTPS protege contra:', options: ['Vírus no computador', 'Interceptação e leitura da comunicação em trânsito (MITM)', 'SQL Injection', 'Phishing de e-mail'], correct: 1, explanation: 'TLS criptografa o canal: ninguém no meio lê/altera. (Não protege endpoint infectado.)' },
    { q: 'Privilégio mínimo significa:', options: ['Todos com acesso admin', 'Cada usuário/programa só acessa o estritamente necessário', 'Remover todos os logs', 'Usar uma conta única'], correct: 1, explanation: 'Menor privilégio = menor dano se a conta cair. Base de Zero Trust.' }
  ]
},
{
  id: 'exam-sql',
  title: 'Prova — SQL',
  courseArea: 'sql',
  desc: 'SELECT, JOIN, agregações e transações.',
  questions: [
    { q: 'Qual cláusula filtra LINHAS antes de agrupar?', options: ['HAVING', 'WHERE', 'ORDER BY', 'LIMIT'], correct: 1, explanation: 'WHERE filtra antes do GROUP BY; HAVING filtra DEPOIS de agregar.' },
    { q: 'INNER JOIN retorna:', options: ['Todas as linhas de ambas as tabelas', 'Somente as linhas com par na outra tabela', 'Só a esquerda', 'Aleatório'], correct: 1, explanation: 'INNER = interseção. LEFT JOIN preservaria todas as da esquerda.' },
    { q: 'COUNT(*) conta:', options: ['Colunas não-nulas', 'Todas as linhas (incluindo NULLs)', 'Valores distintos', 'Chaves primárias'], correct: 1, explanation: 'COUNT(*) = todas as linhas. COUNT(coluna) ignora NULLs daquela coluna.' },
    { q: 'PRIMARY KEY é:', options: ['Qualquer coluna', 'Identificador único e não-nulo de cada linha', 'Sempre a primeira coluna por convenção apenas', 'Uma foreign key'], correct: 1, explanation: 'PK: única + NOT NULL. Garante que cada registro é identificável.' },
    { q: 'BEGIN ... COMMIT implementa:', options: ['Indexação', 'Transação (atomicidade ACID)', 'Replicação', 'Backup automático'], correct: 1, explanation: 'Tudo ou nada: ou COMMIT (persiste) ou ROLLBACK (desfaz). Base de integridade.' },
    { q: 'Para acelerar queries em WHERE/JOIN frequentemente, cria-se:', options: ['Mais tabelas', 'Índices', 'Views', 'Stored procedures'], correct: 1, explanation: 'Índice = sumário da tabela: busca binária ao invés de full scan. Custo: escrita mais lenta + espaço.' },
    { q: 'DELETE sem WHERE faz o quê?', options: ['Apaga a tabela inteira incluindo estrutura', 'Apaga TODAS as linhas (estrutura fica)', 'Erro de sintaxe', 'Apaga só a primeira'], correct: 1, explanation: 'Apaga todas as linhas. TRUNCATE/ZAP é mais rápido; DROP remove a tabela. Sempre WHERE!' },
    { q: 'SELECT nome FROM usuarios ORDER BY idade DESC traz:', options: ['Mais novos primeiro', 'Mais velhos primeiro', 'Ordem alfabética', 'Ordem de inserção'], correct: 1, explanation: 'DESC = decrescente: idade maior primeiro → os mais VELHOS primeiro. ASC (padrão) = mais novos primeiro.' }
  ]
},
{
  id: 'exam-financas',
  title: 'Prova — Finanças',
  courseArea: 'financas',
  desc: 'Juros, investimentos, renda e liberdade financeira.',
  questions: [
    { q: 'Reserva de emergência ideal cobre:', options: ['1 mês de custos', '3-6 meses dos seus custos', '2 anos de custos', 'Não é necessária'], correct: 1, explanation: '3-6 meses em liquidez diária (Tesouro Selic/CDB 100% CDI). Impede dívidas em imprevistos.' },
    { q: 'Ativo é:', options: ['Carro que você usa', 'Qualquer coisa que coloca dinheiro no seu bolso', 'Casa onde você mora', 'Computador gamer'], correct: 1, explanation: 'Definição de Kiyosaki: ativo põe dinheiro no bolso; passivo tira. Casa própria = passivo (custeia).' },
    { q: 'Juros compostos de R$ 500/mês a ~1% ao mês em 30 anos rendem aproximadamente:', options: ['R$ 180.000', 'R$ 300.000', 'R$ 500.000+', 'R$ 1 milhão+'], correct: 2, explanation: '≈ R$ 500k+ (aportes R$ 180k + juros R$ 320k+). O tempo faz o trabalho pesado.' },
    { q: 'Dívida de cartão rotativo (~300%+ a.a.) deve ser:', options: ['Ignorada', 'Prioridade máxima após a reserva mínima', 'Parcelada no mínimo por anos', 'Nunca mentioned'], correct: 1, explanation: 'Nenhum investimento rende o quanto o rotativo cobra. Quitar dívida cara = retorno garantido.' },
    { q: 'Regra dos 4% para liberdade financeira: patrimônio necessário ≈', options: ['Custo anual × 4', 'Custo anual ÷ 0,04 (ex: R$ 60k/ano → R$ 1,5M)', 'Custo anual × 25', 'Não existe regra'], correct: 1, explanation: 'Retirar 4%/ano com histórico de mercado sustentável = renda perpétua. R$ 5k/mês → R$ 1,5M.' },
    { q: 'Diversificação significa:', options: ['Ter 10 ações diferentes da mesma empresa', 'Espalhar entre classes, setores e geografias', 'Investir tudo quando "der certo"', 'Comprar cripto e esperar'], correct: 1, explanation: 'Não colocar todos os ovos na mesma cesta: classes (renda fixa/variável), setores, países.' },
    { q: 'A melhor primeira passo financeiro é:', options: ['Comprar crypto agora', 'Gastar menos do que ganha e montar reserva', 'Fazer day trade', 'Pegar empréstimo para investir'], correct: 1, explanation: 'Base de tudo: fluxo positivo + reserva. Sem isso, qualquer estratégia desmorona no primeiro imprevisto.' },
    { q: 'FIIs são úteis para:', options: ['Ficar rico da noite pro dia', 'Renda mensal isenta de IR + diversificação imobiliária', 'Substituir reserva de emergência', 'Pagamento de dívidas'], correct: 1, explanation: 'Fundos imobiliários pagam "aluguéis" mensais isentos para PF. Mas não são reserva (oscilam).' }
  ]
},
{
  id: 'exam-ia',
  title: 'Prova — IA & ML',
  courseArea: 'ia',
  desc: 'Fundamentos de machine learning e LLMs.',
  questions: [
    { q: 'Machine learning difere de programação clássica porque:', options: ['É mais rápido', 'Você dá exemplos e o sistema descobre as regras', 'Não usa dados', 'Só funciona com internet'], correct: 1, explanation: 'Clássico: regras + dados → respostas. ML: dados + respostas → regras (modelo aprendido).' },
    { q: 'O que é overfitting?', options: ['Modelo treinado rápido demais', 'Modelo que decora os dados de treino e falha no mundo real', 'Falta de dados', 'Erro de rede'], correct: 1, explanation: 'Treino excelente, teste ruim. Remédios: mais dados, regularização, validação cruzada.' },
    { q: 'LLMs são treinados para prever:', options: ['Verdades absolutas', 'O próximo token (palavra/pedaço) dado o contexto', 'Futuro do mundo', 'Respostas de banco de dados'], correct: 1, explanation: 'Previsão de próximo token — e o suficiente para gerar linguagem coerente. Daí as "alucinações": plausível ≠ verdadeiro.' },
    { q: 'RAG (Retrieval-Augmented Generation) serve para:', options: ['Acelerar o modelo', 'Dar conhecimento externo/documentos ao LLM no momento da pergunta', 'Substituir o treinamento', 'Reduzir preço da API'], correct: 1, explanation: 'Busca documentos relevantes → injeta no prompt → resposta fundamentada (menos alucinação, dados atualizados).' },
    { q: 'Gradient descent é usado para:', options: ['Visualizar dados', 'Ajustar pesos da rede reduzindo o erro', 'Dividir datasets', 'Tokenizar texto'], correct: 1, explanation: 'Backpropagation calcula a contribuição de cada peso ao erro; gradient descent ajusta na direção que minimiza.' },
    { q: 'Prompt engineering eficaz inclui:', options: ['Pedir de forma vaga', 'Ser específico, dar contexto/papel, definir formato e exemplos', 'Sempre usar 1000 tokens', 'Nunca dar exemplos'], correct: 1, explanation: 'Clareza + contexto + formato + few-shot examples = salto de qualidade na saída.' },
    { q: 'Temperature alta em um LLM resulta em:', options: ['Respostas mais determinísticas', 'Saída mais criativa/variada', 'Respostas mais curtas', 'Mais rápido'], correct: 1, explanation: 'Temp 0-0.3 = factual/consistente. 0.8+ = criativo. Use baixo para código/dados, alto para ideas.' },
    { q: 'Um agente de IA é:', options: ['Um chatbot simples', 'LLM + ferramentas + loop de planejamento/execução/observação', 'Um tipo de banco de dados', 'Um prompt longo'], correct: 1, explanation: 'Agente: recebe objetivo → planeja → usa ferramentas (busca, código, APIs) → observa resultado → ajusta. Automação com IA.' }
  ]
},
{
  id: 'exam-redteam',
  title: 'Prova — Red Team',
  courseArea: 'redteam',
  desc: 'Pentest, OSINT, exploração e AD.',
  questions: [
    { q: 'Antes de qualquer pentest, é OBRIGATÓRIO ter:', options: ['VPN paga', 'Autorização por escrito com escopo definido', 'Acesso root prévio', 'Licença Windows'], correct: 1, explanation: 'Sem contrato/autorização escrita = crime (art. 154 CP). Escopo define o que pode e o que não pode.' },
    { q: 'OSINT é:', options: ['Ataque de força bruta', 'Inteligência coletada de fontes ABERTAS (sem invadir nada)', 'Exploração de buffer overflow', 'Malware personalizado'], correct: 1, explanation: 'Open Source Intelligence: whois, redes sociais, GitHub, Shodan. A base do reconhecimento.' },
    { q: 'nmap -sV faz o quê?', options: ['Escaneia todas as portas', 'Detecta SERVIÇOS e VERSÕES nas portas abertas', 'Explora vulnerabilidades', 'Faz phishing'], correct: 1, explanation: '-sV = version detection: saber a versão exata do serviço revela CVEs conhecidas.' },
    { q: 'Kerberoasting ataca:', options: ['Senhas de usuários comuns', 'Contas de SERVIÇO do AD (pede TGS e crackeia offline)', 'Firewalls', 'Switches'], correct: 1, explanation: 'Service principals têm hash recuperável; senhas fracas de serviço = porta de entrada.' },
    { q: 'BloodHound mapeia:', options: ['Topologia de rede física', 'Grafo de confiança no AD (caminhos até admin)', 'Tráfego web', 'Logs de firewall'], correct: 1, explanation: 'Coleta relações (grupos, sessões, ACLs) e acha caminhos de usuário comum → domain admin.' },
    { q: 'Pass-the-Hash permite:', options: ['Crackear senhas', 'Autenticar usando o HASH sem conhecer a senha', 'Roubar chaves SSH', 'Desligar domínios'], correct: 1, explanation: 'Hash NTLM é "a senha" para o Windows: capturou, usou. Por que hash forte + LAPS importam.' },
    { q: 'Relatório de pentest profissional deve conter:', options: ['Apenas screenshots', 'Exec summary + vulnerabilidades com evidência + remediação priorizada', 'Somente a lista de CVEs', 'Nada (é verbal)'], correct: 1, explanation: 'Dois públicos: executivo (risco/negócio) e técnico (reprodução + fix). O relatório É o produto.' },
    { q: 'Bug bounty legal exige:', options: ['Nada — hackeie tudo', 'Seguir as regras do programa (escopo, relatório, conduta)', 'Ser contratado pela empresa', 'Ter OSCP'], correct: 1, explanation: 'Cada plataforma tem policy: escopo definido, reportar vez, não destruir dados. Respeitar = carreira; ignorar = process.' }
  ]
},
{
  id: 'exam-bluiteam',
  title: 'Prova — Blue Team',
  courseArea: 'blueteam',
  desc: 'SOC, resposta a incidentes, forense e hardening.',
  questions: [
    { q: 'O primeiro passo na contenção de ransomware é:', options: ['Pagar o resgate', 'Isolar a máquina afetada (não desligar)', 'Reiniciar o servidor', 'Avisar a mídia'], correct: 1, explanation: 'Isolar impede propagação; desligar perde evidências de memória. Backups verificados DEPOIS.' },
    { q: 'SIEM é:', options: ['Antivírus de endpoint', 'Plataforma que centraliza logs, correlaciona e alerta', 'Firewall de nova geração', 'Sistema de backup'], correct: 1, explanation: 'Security Information and Event Management: o "cérebro" de detecção do SOC.' },
    { q: 'Evento 4625 repetido no Windows indica:', options: ['Logon bem-sucedido', 'Múltiplas falhas de logon → possível brute force', 'Criação de usuário', 'Instalação de serviço'], correct: 1, explanation: '4625 = logon failure. Vários em sequência + um sucesso = conta comprometida.' },
    { q: 'EDR difere do antivírus tradicional por:', options: ['Ser mais barato', 'Monitorar COMPORTAMENTO e telemetry (não só assinaturas)', 'Não precisar de update', 'Rodar só em servidores'], correct: 1, explanation: 'EDR: comportamento de processo, linha de comando, injeções — pega malware zero-day que assinatura não conhece.' },
    { q: 'Cadeia de custódia serve para:', options: ['Acelerar a investigação', 'Garantir que evidências sejam ADMISSÍVEIS (origem e integridade documentadas)', 'Esconder logs', 'Backup de dados'], correct: 1, explanation: 'Quem coletou, quando, como, hash de integridade. Sem isso, forense vira especulação.' },
    { q: 'Regra 3-2-1-1-0 de backup:', options: ['3 senhas, 2 fatores...', '3 cópias, 2 mídias, 1 offsite, 1 imutável/offline, 0 erros (testado)', 'Backup diário semanal mensal anual', 'Não existe regra'], correct: 1, explanation: 'Cobre ransomware (imutável), desastre físico (offsite) e o erro clássico: backup nunca testado.' },
    { q: 'MFA resistente a phishing é:', options: ['SMS', 'TOTP (Google Authenticator)', 'FIDO2 / Passkeys (chave física)', 'Perguntas de segurança'], correct: 2, explanation: 'SMS e TOTP são phisháveis (proxy em tempo real). FIDO2 vincula ao domínio: phishing não captura.' },
    { q: 'Least privilege no AD significa:', options: ['Todos admin', 'Usuários só com os acessos estritamente necessários + revisão periódica', 'Remover todos os usuários', 'Uma conta master única'], correct: 1, explanation: 'Menos contas privilegiadas = menor superfície de ataque. Access reviews trimestrais.' }
  ]
},
{
  id: 'exam-devops',
  title: 'Prova — DevOps & Cloud',
  courseArea: 'devops',
  desc: 'Docker, Kubernetes, CI/CD e AWS.',
  questions: [
    { q: 'Container difere de VM porque:', options: ['É mais seguro por padrão', 'Compartilha o kernel do host (leve, sobe em ms)', 'Rodar mais rápido que código nativo', 'Não precisa de imagem'], correct: 1, explanation: 'VM virtualiza hardware (GBs, minutos). Container isola processos no mesmo kernel (MBs, ms).' },
    { q: 'No Dockerfile, múltiplos estágios (multi-stage) servem para:', options: ['Rodar 2 apps', 'Imagem final pequena (build tools ficam fora)', 'Paralelizar build', 'Testar múltiplas SOs'], correct: 1, explanation: 'Stage de build compila; stage final copia só o artefato. nginx:alpine ~190MB vs 1GB.' },
    { q: 'Kubernetes Deployment gerencia:', options: ['Somente imagens', 'Réplicas de pods, updates e rollbacks', 'Apenas redes', 'Apenas storage'], correct: 1, explanation: 'Desired state: réplicas, estratégia de rollout, health. k8s converge automaticamente.' },
    { q: 'CI (Continuous Integration) significa:', options: ['Deploy automático em produção', 'Integração frequente com build+testes automáticos a cada commit', 'Backup contínuo', 'Code review manual'], correct: 1, explanation: 'Cada merge valida o sistema inteiro. Bug detectado em minutos, não semanas.' },
    { q: 'IAM na AWS define:', options: ['Preços', 'Quem (identidade) pode fazer o quê (ações) em quais recursos', 'Regiões disponíveis', 'Latência'], correct: 1, explanation: 'Políticas JSON: principal + ação + recurso. Menor privilégio = menor superfície de ataque.' },
    { q: 'Load balancer serve para:', options: ['Armazenar dados', 'Distribuir tráfego entre múltiplas instâncias (disponibilidade + escala)', 'Criptografar disco', 'Fazer backup'], correct: 1, explanation: 'Se uma instância morre, o LB manda para as outras. Zero-downtime scaling.' },
    { q: 'Health check em container existe para:', options: ['Estética', 'Permitir orquestrador saber se o app está REALMENTE pronto/saudável', 'Reduzir logs', 'Acelerar boot'], correct: 1, explanation: 'Processo vivo ≠ app funcional. Liveness/readiness probes guiam restart e tráfego.' },
    { q: 'Infra as código (IaC) traz qual benefício principal?', options: ['Mais cliques', 'Infra versionada, reproduzível e revisável (git)', 'Menos segurança', 'Deploy mais lento'], correct: 1, explanation: 'Terraform/CloudFormation: ambiente inteiro em código → dev/prod idênticos, rollback fácil, auditoria.' }
  ]
},
{
  id: 'exam-ingles',
  title: 'Prova — Inglês',
  courseArea: 'ingles',
  desc: 'Gramática essencial e vocabulário de trabalho.',
  questions: [
    { q: 'Complete: She ___ to work every day.', options: ['go', 'goes', 'going', 'gone'], correct: 1, explanation: 'Present simple, 3ª pessoa singular: verbo + es → "goes". Erro nº 1 de brasileiros.' },
    { q: 'Complete: I ___ here since 2019.', options: ['live', 'lived', "have lived", 'am living'], correct: 2, explanation: '"since + ponto no tempo" pede present perfect: have/has + participle.' },
    { q: 'Qual é o plural de "child"?', options: ['childs', 'childes', 'children', 'childrens'], correct: 2, explanation: 'Irregular: child → children. (mouse → mice, foot → feet, person → people.)' },
    { q: '"I\'m going to study medicine" expressa:', options: ['Decisão do momento', 'Intenção/plano já decidido', 'Passado', 'Hábito'], correct: 1, explanation: 'going to = plano/intenção prévia. will = decisão do momento/predição sem evidência.' },
    { q: 'Complete: If I ___ rich, I would travel.', options: ['am', 'was', 'were', 'be'], correct: 2, explanation: 'Second conditional: were para todas as pessoas (subjuntivo). "If I would" nunca.' },
    { q: 'O phrasal verb "give up" significa:', options: ['Devolver', 'Desistir', 'Aceitar', 'Começar'], correct: 1, explanation: 'give up = desistir/abandonar. (give back = devolver, give out = distribuir.)' },
    { q: 'Em inglês, "pretend" significa:', options: ['Entender', 'Fingir', 'Pretender', 'Compreender'], correct: 1, explanation: 'Falso cognato clássico: pretend = fingir. "Pretender" (intender) = intend/plan to.' },
    { q: '"ASAP" em contexto profissional significa:', options: ['At Some Approved Pace', 'As Soon As Possible', 'All Systems Active Protocol', 'Automated Service Access Point'], correct: 1, explanation: 'As soon as possible = o quanto antes. Urgência padrão em e-mails/tickets.' }
  ]
},
{
  id: 'exam-n8n',
  title: 'Prova — n8n & Automação',
  courseArea: 'n8n',
  desc: 'Workflows, integrações e automação.',
  questions: [
    { q: 'O que é um TRIGGER num workflow n8n?', options: ['A ação final', 'O evento que INICIA o workflow (webhook, cron, app event)', 'Um tipo de nó de código', 'O log de execuções'], correct: 1, explanation: 'Workflow = Trigger (gatilho) → nós de ação encadeados.' },
    { q: 'Para chamar qualquer API REST no n8n, usa-se o nó:', options: ['Code', 'HTTP Request', 'Function', 'Merge'], correct: 1, explanation: 'HTTP Request: método, URL, auth, body — qualquer API vira nó.' },
    { q: 'Expressão {{ $json.campo }} no n8n referencia:', options: ['Variável global', 'O campo "campo" do item JSON atual', 'O próximo nó', 'O banco de dados'], correct: 1, explanation: '$json = dados do item atual; $node["Nome"].json = saída de nó específico.' },
    { q: 'Idempotência em webhooks evita:', options: ['Webhooks lentos', 'Processar o mesmo evento duas vezes (duplicatas)', 'Falhas de API', 'Erros de sintaxe'], correct: 1, explanation: 'Stripe/retries disparam duplicados: verifique ID único antes de processar de novo.' },
    { q: 'Vantagem do n8n self-hosted sobre Zapier:', options: ['É mais bonito', 'Dados ficam na sua infra (LGPD) + custo fixo em escala', 'Não precisa de internet', 'É mais rápido que código'], correct: 1, explanation: 'Self-hosted = privacidade + sem cobrança por task. Zapier escala caro.' },
    { q: 'O nó Error Trigger serve para:', options: ['Criar erros proativos', 'Reagir quando OUTRO workflow falha (alerta, retry)', 'Testar workflows', 'Deletar execuções'], correct: 1, explanation: 'Fluxo de erro separado: notifica Slack, tenta de novo, escala para humano.' }
  ]
},
{
  id: 'exam-python',
  title: 'Prova — Python (Faculdade · 4 semestres)',
  courseArea: 'python',
  desc: 'Fundamentos, tipos, coleções, funções, POO, exceções, algoritmos e boas práticas — a avaliação geral da trilha de 300 dias.',
  questions: [
    { q: 'Em Python, o que as expressões 10 // 3 e 10 % 3 retornam, respectivamente?', options: ['3 e 1', '3.33 e 1', '3 e 3', '4 e 0'], correct: 0, explanation: '// é a divisão inteira (piso): 10 // 3 = 3. % é o resto: 10 % 3 = 1. Já 10 / 3 devolve 3.333... (float).' },
    { q: 'Qual coleção Python é imutável e pode ser usada como chave de dicionário?', options: ['list', 'set', 'tuple', 'dict'], correct: 2, explanation: 'Tuplas são imutáveis e hashable (se contiverem apenas elementos imutáveis); listas, conjuntos e dicionários são mutáveis e não servem como chave.' },
    { q: 'O que bool([]), bool("") e bool("0") retornam, respectivamente?', options: ['True, True, True', 'False, False, True', 'False, False, False', 'True, False, True'], correct: 1, explanation: 'Lista vazia e string vazia são "falsy". A string "0" tem um caractere, logo é "truthy" — cuidado ao validar entradas de texto.' },
    { q: 'Em b = a, onde a é uma lista, o que acontece?', options: ['b recebe uma cópia independente', 'b e a apontam para a mesma lista (alias)', 'Ocorre SyntaxError', 'b se transforma em tupla'], correct: 1, explanation: 'A atribuição copia a referência, não a lista. Para uma cópia independente use a.copy(), a[:] ou list(a).' },
    { q: 'Qual método de dicionário devolve um valor padrão sem gerar KeyError quando a chave não existe?', options: ['get()', 'keys()', 'popitem()', 'clear()'], correct: 0, explanation: 'd.get(chave, padrao) devolve o padrão (ou None) se a chave estiver ausente. d[chave] lança KeyError.' },
    { q: 'Considere def f(x, lista=[]): lista.append(x); return lista. Após chamar f(1) e depois f(2), o que se obtém?', options: ['[1] e [2]', '[1] e [1, 2] — o padrão mutável é compartilhado entre chamadas', 'None e None', 'SyntaxError'], correct: 1, explanation: 'O valor padrão é criado uma única vez, na definição da função. Por isso use lista=None e crie a lista dentro da função.' },
    { q: 'Para garantir que um arquivo seja fechado mesmo se ocorrer uma exceção durante a leitura/escrita, usa-se:', options: ['Apenas open()', 'with open(...) as f:', 'try: open()', 'fechar manualmente só no fim do programa'], correct: 1, explanation: 'O bloco with é um gerenciador de contexto: fecha o arquivo automaticamente ao sair do bloco, com ou sem erro.' },
    { q: 'Por que o except: "pelado" (sem tipo de exceção) é considerado má prática?', options: ['Porque só funciona em Python 2', 'Porque captura qualquer exceção, inclusive erros de programação/sistema que deveriam aparecer, escondendo bugs', 'Porque é mais lento que except ValueError', 'Porque não pode ser usado com try'], correct: 1, explanation: 'Capture o tipo mais específico possível (ValueError, FileNotFoundError...). O except pelado engole até KeyboardInterrupt/SystemExit e mascara defeitos.' },
    { q: 'Em uma classe Python, qual método especial é chamado automaticamente para inicializar os atributos de uma instância recém-criada?', options: ['__str__', '__init__', '__call__', '__del__'], correct: 1, explanation: '__init__(self, ...) inicializa a instância após a criação. __str__ define a representação textual; __call__ permite chamar o objeto como função.' },
    { q: 'O que sorted(["banana", "kiwi", "abacaxi"], key=len) retorna?', options: ["['abacaxi', 'banana', 'kiwi']", "['kiwi', 'banana', 'abacaxi']", "['banana', 'kiwi', 'abacaxi']", 'Erro: len não aceita strings'], correct: 1, explanation: 'key=len ordena pelo tamanho: kiwi (4), banana (6), abacaxi (7). A lista original não é modificada (sorted devolve nova lista).' },
    { q: 'Qual é o resultado de [x * x for x in range(5) if x % 2 == 0]?', options: ['[0, 4, 16]', '[0, 1, 4, 9, 16]', '[4, 16]', '[0, 4]'], correct: 0, explanation: 'range(5) gera 0,1,2,3,4; o filtro mantém os pares 0, 2 e 4; elevados ao quadrado: 0, 4 e 16.' },
    { q: 'Qual é a saída de print(f"{3.14159:.2f}")?', options: ['3.14', '3.14159', '3.142', '3.1'], correct: 0, explanation: 'O especificador :.2f formata com exatamente 2 casas decimais e arredonda: 3.14.' }
  ]
}
];