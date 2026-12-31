/* ============ EXPLICADOR DE CÓDIGO LINHA A LINHA ============
   Aprimora cada <pre> de aulas, tutoriais e respostas da IA:
   - detecta a linguagem (JS/TS, Python, SQL, HTML, CSS, Shell, Java/C#,
     JSON, roteiro/checklist ou texto genérico);
   - gera um painel ".code-explain" com número da linha, o trecho e uma
     explicação didática em pt-BR (motor determinístico de regras);
   - toolbar com badge de linguagem, contagem de linhas, Copiar, alternar
     Explicação e "🤖 Explicar com IA" (abre o Tutor com o código no contexto).
   Tudo é criado com DOM/textContent — nunca injeta HTML do código.
================================================================ */

const CE_LANG_LABEL = {
  js: 'JavaScript / TypeScript', python: 'Python', sql: 'SQL', html: 'HTML',
  css: 'CSS', shell: 'Shell / Terminal', java: 'Java / C#', json: 'JSON',
  roteiro: 'Roteiro / Checklist', texto: 'Texto estruturado'
};

function ceDetectLanguage(code, hint) {
  const h = String(hint || '').toLowerCase();
  if (/python|\.py\b/.test(h)) return 'python';
  if (/sql/.test(h)) return 'sql';
  if (/html|xml/.test(h)) return 'html';
  if (/css/.test(h)) return 'css';
  if (/shell|bash|sh\b|zsh|powershell|ps1|console|terminal/.test(h)) return 'shell';
  if (/json/.test(h)) return 'json';
  if (/java|c#|csharp|cs\b/.test(h)) return 'java';
  if (/javascript|typescript|js\b|ts\b|node/.test(h)) return 'js';
  const c = String(code || '').trim();
  if (/^#!\/.*(ba)?sh|^#!\/usr\/bin\/env\s+(bash|sh|node|python)/m.test(c)) return 'shell';
  if (/^Traceback \(most recent call last\)/m.test(c) || /^\s*(File "[^"]+", line \d+|\w+Error:)/m.test(c)) return 'python';
  if (/^\s*(SELECT|INSERT INTO|UPDATE|DELETE FROM|CREATE TABLE|WITH|ALTER TABLE)\b/im.test(c) && /\b(FROM|WHERE|VALUES|SET|INTO|JOIN)\b/i.test(c)) return 'sql';
  if (/^\s*<!DOCTYPE html|<html[\s>]|<head[\s>]|<body[\s>]|<\/(div|section|body|html)>/im.test(c)) return 'html';
  if (/^\s*(def|async def)\s+\w+\s*\(|^\s*(from\s+[\w.]+\s+)?import\s+\w+|^\s*elif\s+.*:|^\s*print\s*\(/m.test(c) && !/^\s*(const|let|var)\s/m.test(c)) return 'python';
  if (/^\s*(public\s+)?(class|interface)\s+\w+|System\.out\.println|Console\.WriteLine|using\s+System|public\s+static\s+void\s+main/m.test(c)) return 'java';
  if (/^\s*(const|let|var)\s+[\w${}\[\]]+\s*=|=>|console\.log\(|document\.(querySelector|getElementById)|addEventListener\(|function\s+\w+\s*\(/m.test(c)) return 'js';
  if (/^\s*[.#@a-zA-Z][^{}\n]*\{\s*$/m.test(c) && /^\s*[a-z-]+\s*:\s*[^;]+;?\s*$/m.test(c)) return 'css';
  if (/^\s*(npm|npx|yarn|pnpm|git|docker|docker-compose|kubectl|helm|terraform|ansible|ansible-playbook|pip3?|node|python3?|curl|wget|cd|ls|pwd|mkdir|chmod|chown|chgrp|cp|mv|rm|cat|touch|find|grep|sed|awk|tar|zip|unzip|export|source|echo|tee|apt|apt-get|brew|winget|choco|yum|dnf|sudo|ssh|scp|rsync|systemctl|journalctl|ufw|iptables|nginx|certbot|fail2ban-client|crontab|psql|mysql|mariadb|sqlite3|ss|netstat|ip|ping|dig|nslookup|nc|netcat|tcpdump|tshark|nmap|aircrack-ng|hydra|john|hashcat|sqlmap|gobuster|ffuf|nikto|wpscan|searchsploit|msfconsole|openssl|uname|hostname|whoami|id|df|du|free|top|htop|kill|pkill|service|make|cmake|gcc)\s+/m.test(c)) return 'shell';
  if (/^\s*[{[]\s*$/m.test(c) && /^\s*"[\w .-]+"\s*:/.test(c)) return 'json';
  if (/^(ROTEIRO|CHECKLIST|MAPA|PROJETO|PLANO|GUIA|FLUXO|AO FINAL|ETAPAS|CEN[ÁA]RIO|MATERIAL|PASSOS|ESTRUTURA|OBJETIVO)\b/im.test(c) || /^\s*\[[ xX✓]?\]\s+/m.test(c) || /^[├└│]|^\s{2,}\|-/m.test(c)) return 'roteiro';
  if (!/[{};=<>()[\]]/.test(c)) return 'texto';
  return 'js';
}

// ---------- helpers de análise ----------
function ceClean(line, lang) {
  const raw = String(line);
  const t = raw.trim();
  if (!t) return { code: raw, comment: null, wholeComment: false };
  if (/^(#|\/\/|--|<!--|\/\*|\*)/.test(t) && !/^#!/.test(t)) return { code: raw, comment: t.replace(/^(#|\/\/|--|<!--|\/\*|\*)\s?/, '').replace(/\*\/\s*$/, ''), wholeComment: true };
  let base = raw, comment = null;
  if (lang === 'python' || lang === 'shell') {
    const m = raw.match(/^(.+?)\s+#\s*(.+)$/);
    if (m && !/["'][^"']*#/.test(m[1])) { base = m[1]; comment = m[2].trim(); }
  } else if (lang === 'sql') {
    const m = raw.match(/^(.+?)\s+--\s*(.+)$/);
    if (m) { base = m[1]; comment = m[2].trim(); }
  } else if (lang === 'js' || lang === 'java') {
    const m = raw.match(/^(.+?)\s+\/\/\s*(.+)$/);
    if (m && !/["'`][^"'`]*\/\//.test(m[1])) { base = m[1]; comment = m[2].trim(); }
  } else if (lang === 'css') {
    const m = raw.match(/^(.+?)\s*\/\*\s*(.+?)\s*\*\/\s*$/);
    if (m && !/^\s*\/\*/.test(t)) { base = m[1]; comment = m[2].trim(); }
  } else if (lang === 'html') {
    const m = raw.match(/^(.+?)\s*<!--\s*(.+?)\s*-->\s*$/);
    if (m) { base = m[1]; comment = m[2].trim(); }
  }
  return { code: base.trim(), comment, wholeComment: false };
}

// cadeia de regras: [regex, função(que recebe match e trecho) → explicação]
const CE_RULES = {
  js: [
    [/^\/\//, () => 'Comentário de linha: o interpretador ignora este texto; serve para documentar a intenção do código.'],
    [/^(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+?);?$/, (m, c) => `Declara a variável "${m[2]}" com ${m[1]} e guarda o resultado de ${m[3]}. ${m[1] === 'const' ? 'Por ser const, não pode receber nova atribuição depois.' : 'let/var permitem reatribuir o valor depois.'}`],
    [/^(const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*(async\s*)?\(([^)]*)\)\s*=>/, (m) => `Cria a função ${m[2]} (arrow function${m[3] ? ' assíncrona' : ''}) que recebe (${m[4] || 'nenhum parâmetro'}). O corpo vem depois de "=>"; funções assim são muito usadas em callbacks.`],
    [/^(async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)/, (m) => `Define a função${m[1] ? ' assíncrona' : ''} "${m[2]}" com os parâmetros (${m[3] || 'nenhum'}). O bloco entre { } só executa quando a função é chamada.`],
    [/^(if|else if)\s*\((.+)\)\s*\{?$/, (m) => `Avalia a condição (${m[2]}). Se o resultado for verdadeiro, executa o bloco a seguir; caso contrário, o fluxo segue para o else (se existir).`],
    [/^else\b\s*\{?$/, () => 'Caminho alternativo do if: este bloco roda quando a condição anterior foi falsa.'],
    [/^for\s*\((.+)\)\s*\{?$/, (m) => `Laço de repetição: o cabeçalho (${m[1]}) define início, condição de parada e incremento. O bloco interno se repete enquanto a condição for verdadeira.`],
    [/^while\s*\((.+)\)\s*\{?$/, (m) => `Enquanto a condição (${m[1]}) for verdadeira, o bloco é repetido. Cuidado para alterar algo dentro do laço que faça a condição ficar falsa.`],
    [/^switch\s*\((.+)\)\s*\{?$/, (m) => `Seleciona um entre vários caminhos comparando o valor de (${m[1]}) com cada case.`],
    [/^case\s+(.+?):$/, (m) => `Caso específico do switch: executa quando o valor testado for igual a ${m[1]}.`],
    [/^return\b\s*(.*)$/, (m) => `Encerra a função e devolve ${m[1] ? m[1].replace(/;$/, '') : 'undefined'} como resultado para quem a chamou.`],
    [/^console\.(log|error|warn|info)\s*\((.*)\)\s*;?$/, (m) => `Imprime (${m[2] || 'valor'}) no console pelo método console.${m[1]} — usado para depurar e acompanhar o que o programa está fazendo.`],
    [/^class\s+([A-Za-z_$][\w$]*)(?:\s+extends\s+([\w$]+))?/, (m) => `Declara a classe "${m[1]}"${m[2] ? ` que herda de ${m[2]}` : ''}. Classe é um molde para criar objetos com atributos e métodos próprios.`],
    [/^(import|export)\b(.*)$/, (m) => `${m[1] === 'import' ? 'Importa' : 'Exporta'} módulos/valores (${m[2].trim() || 'do pacote'}) para organizar o código em arquivos separados.`],
    [/^(try|catch|finally)\b/, (m) => (m[1] === 'try' ? 'Bloco protegido: se ocorrer um erro aqui dentro, a execução salta para o catch.' : m[1] === 'catch' ? 'Tratamento de erro: recebe a exceção lançada no try e evita que o programa quebre.' : 'Bloco finally: executa sempre, com ou sem erro — ideal para liberar recursos.')],
    [/^throw\s+(new\s+)?(.+?);?$/, (m) => `Lança um erro (${m[2]}) interrompendo o fluxo normal até que algum catch trate a exceção.`],
    [/await\s+(.+?);?$/, (m) => `Aguarda a conclusão de ${m[1]} (operação assíncrona, como rede ou arquivo) antes de seguir para a próxima linha.`],
    [/^(document|window|navigator|localStorage)\.(.+?);?$/, (m) => `Interage com o navegador/ambiente pelo objeto ${m[1]}.${m[2].split('(')[0]} — aqui o código acessa recursos da página, eventos ou armazenamento.`],
    [/(addEventListener)\s*\(\s*['"]([^'"]+)['"]/, (m) => `Registra um "ouvinte" para o evento "${m[2]}": a função de callback só roda quando o usuário/sistema dispara esse evento.`],
    [/^(break|continue)\s*;?$/, (m) => (m[1] === 'break' ? 'Interrompe o laço/switch imediatamente e sai dele.' : 'Pula o restante da iteração atual do laço e vai para a próxima.')],
    [/^([A-Za-z_$][\w$.\[\]]*)\s*(\+\+|--|\+=|-=|\*=|\/=|=)\s*(.+?);?$/, (m) => `Atualiza ${m[1]} usando o operador "${m[2]}" com ${m[3]}. ${m[2] === '+=' ? 'Isso soma o valor à variável e guarda o novo total nela.' : ''}`],
    [/^[A-Za-z_$][\w$.]*\s*\(.*\)\s*;?$/, (m) => `Chama/executa uma função com os argumentos indicados: ${c}. O resultado pode ser usado na linha seguinte ou descartado.`],
    [/^[\]})]+[;,]?$/, () => 'Fecha o bloco, objeto ou chamada aberta nas linhas anteriores e devolve o fluxo ao nível de cima.'],
    [/^.*=>.*$/, (m) => `Expressão com arrow function (=>): define uma função curta em que os parâmetros ficam à esquerda e o corpo/retorno à direita.`]
  ],
  python: [
    [/^#/, (m, c) => `Comentário em Python (começa com #): ${c.replace(/^#\s?/, '') || 'o interpretador ignora esta linha'}. Use para explicar o porquê do código.`],
    [/^Traceback \(most recent call last\)/, () => 'Início do traceback: relatório de erro do Python com a pilha de chamadas que levou à exceção. Leia de baixo para cima: a última linha traz o tipo do erro e a mensagem.'],
    [/^File "([^"]+)", line (\d+), in (.+)$/, (m) => `Quadro da pilha: a execução passou pelo arquivo ${m[1]}, linha ${m[2]}, dentro de ${m[3]}. Use essa informação para abrir o ponto exato do código que falhou.`],
    [/^(\w*(Error|Exception|Interrupt|Exit)):?\s*(.*)$/, (m) => `Exceção do tipo ${m[1]}${m[3] ? `: ${m[3]}` : ''}. Ela interrompe o programa se não for tratada por um bloco try/except; a mensagem indica a causa provável.`],
    [/^(async\s+)?def\s+(\w+)\s*\(([^)]*)\)\s*:/, (m) => `Define${m[1] ? ' a função assíncrona' : ' a função'} "${m[2]}" que recebe (${m[3] || 'nenhum parâmetro'}). O corpo deve ficar indentado nas linhas seguintes e só roda quando a função é chamada.`],
    [/^class\s+(\w+)(?:\(([^)]*)\))?\s*:/, (m) => `Declara a classe "${m[1]}"${m[2] ? ` herdando de ${m[2]}` : ''}. Classes agrupam dados (atributos) e comportamentos (métodos) em um molde reutilizável.`],
    [/^(from\s+[\w.]+\s+)?import\s+(.+)$/, (m) => `Importa ${m[2]} ${m[1] ? `do módulo ${m[1].replace(/^from\s+|import\s+$/g, '').trim()}` : ''} para usar funções/classes já prontas da biblioteca.`],
    [/^(if|elif)\s+(.+?)\s*:\s*$/, (m) => `${m[1] === 'if' ? 'Se' : 'Senão, se'} a condição (${m[2]}) for verdadeira, o bloco indentado abaixo é executado.`],
    [/^else\s*:\s*$/, () => 'Bloco alternativo: executa quando nenhuma das condições if/elif anteriores foi verdadeira.'],
    [/^for\s+(.+?)\s+in\s+(.+?)\s*:\s*$/, (m) => `Laço for: a cada repetição, ${m[1]} recebe o próximo item de ${m[2]} e o bloco indentado é executado.`],
    [/^while\s+(.+?)\s*:\s*$/, (m) => `Enquanto (${m[1]}) for verdadeiro, repete o bloco indentado. Garanta que a condição possa se tornar falsa para evitar loop infinito.`],
    [/^(return|yield)\b\s*(.*)$/, (m) => m[1] === 'return' ? `Devolve ${m[2] || 'None'} para quem chamou a função e encerra sua execução.` : `Produz ${m[2] || 'o próximo valor'} como um gerador, mantendo o estado da função entre chamadas.`],
    [/^print\s*\((.*)\)\s*$/, (m) => `Mostra ${m[1] || 'o valor'} na saída padrão (terminal). É o principal recurso para inspecionar resultados e depurar.`],
    [/^try\s*:\s*$/, () => 'Início do bloco protegido: erros lançados aqui podem ser capturados pelo except.'],
    [/^(except|finally)\b.*:\s*$/, (m) => m[1] === 'except' ? 'Captura uma exceção do bloco try, permitindo tratar o erro sem encerrar o programa.' : 'Bloco que sempre executa, com ou sem exceção — útil para fechar arquivos/conexões.'],
    [/^with\s+(.+?)\s+as\s+(\w+)\s*:\s*$/, (m) => `Abre o contexto ${m[1]} e o associa a "${m[2]}"; ao sair do bloco, o Python fecha/libera o recurso automaticamente.`],
    [/^with\s+(.+?)\s*:\s*$/, (m) => `Gerenciador de contexto (${m[1]}): abre o recurso e garante a liberação automática ao final do bloco.`],
    [/^@\w+/, (m) => `Decorador: modifica o comportamento da função/classe definida logo abaixo (ex.: registrar rota, exigir login).`],
    [/^([a-zA-Z_]\w*)\s*=\s*(.+)$/, (m) => `Atribui a variável "${m[1]}" o valor/resultado de ${m[2]}. Em Python não é preciso declarar o tipo: ele é inferido pelo valor.`],
    [/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=)\s*(.+)$/, (m) => `Atualiza "${m[1]}" com o operador "${m[2]}" usando ${m[3]} e guarda o novo valor na própria variável.`],
    [/^(raise|assert)\s+(.+)$/, (m) => m[1] === 'raise' ? `Lança uma exceção (${m[2]}) para sinalizar um erro que deve ser tratado por quem chamou.` : `Verifica a condição (${m[2]}): se for falsa, gera AssertionError — usado em testes e validações.`],
    [/^(break|continue|pass)\b/, (m) => m[1] === 'pass' ? 'Instrução vazia (placeholder): mantém o bloco sintaticamente válido sem fazer nada.' : m[1] === 'break' ? 'Sai imediatamente do laço.' : 'Pula para a próxima repetição do laço.'],
    [/^[a-zA-Z_][\w.]*\s*\(.*\)\s*$/, (m) => `Chama uma função/método com os argumentos indicados: ${c}. O retorno pode ser guardado em variável ou usado na expressão.`],
    [/:\s*$/, () => 'Linha que termina com ":" e abre um novo bloco: as linhas seguintes devem estar indentadas (4 espaços) para pertencer a ele.']
  ],
  sql: [
    [/^--/, (m, c) => `Comentário SQL (--): ${c.replace(/^--\s?/, '') || 'ignorado pelo banco'}.`],
    [/^SELECT\b(.*)$/i, (m) => `SELECT: escolhe quais colunas serão devolvidas (${m[1].trim() || 'campos'}).${/\bDISTINCT\b/i.test(c) ? ' DISTINCT elimina linhas duplicadas do resultado.' : ''}${/COUNT\s*\(|SUM\s*\(|AVG\s*\(|MAX\s*\(|MIN\s*\(/i.test(c) ? ' Inclui função de agregação, que resume várias linhas em um único valor.' : ''}${/\bAS\b/i.test(c) ? ' AS dá um apelido (alias) à coluna.' : ''}`],
    [/^FROM\b(.*)$/i, (m) => `FROM: define a tabela de origem dos dados (${m[1].trim()}). Sem FROM o SELECT só calcula expressões/constantes.`],
    [/^(INNER\s+|LEFT\s+|RIGHT\s+|FULL\s+|CROSS\s+)?JOIN\s+(\S+)/i, (m) => `${(m[1] || 'INNER ').trim()} JOIN: combina cada linha da tabela atual com linhas de ${m[2]} usando a condição do ON. ${/^LEFT/i.test(m[1] || '') ? 'LEFT mantém todas as linhas da tabela da esquerda, mesmo sem correspondência.' : ''}`],
    [/^ON\b(.*)$/i, (m) => `ON: condição que liga as duas tabelas no JOIN (${m[1].trim()}). É o que evita o produto cartesiano.`],
    [/^WHERE\b(.*)$/i, (m) => `WHERE: filtra as linhas ANTES de agrupar (${m[1].trim()}). Só passam as que satisfazem a condição.`],
    [/^(AND|OR)\b(.*)$/i, (m) => `${m[1].toUpperCase()}: operador lógico que${m[1].toUpperCase() === 'AND' ? ' exige que as duas condições sejam verdadeiras' : ' aceita se pelo menos uma das condições for verdadeira'} (${m[2].trim()}).`],
    [/^GROUP BY\b(.*)$/i, (m) => `GROUP BY: agrupa linhas com os mesmos valores em ${m[1].trim()}; funções de agregação passam a calcular um resultado por grupo.`],
    [/^HAVING\b(.*)$/i, (m) => `HAVING: filtra os grupos DEPOIS do GROUP BY (${m[1].trim()}), diferente do WHERE, que filtra linhas antes.`],
    [/^ORDER BY\b(.*)$/i, (m) => `ORDER BY: ordena o resultado por ${m[1].trim()}. ${/\bDESC\b/i.test(c) ? 'DESC = do maior para o menor.' : 'ASC (padrão) = do menor para o maior.'}`],
    [/^LIMIT\b(.*)$/i, (m) => `LIMIT: devolve no máximo ${m[1].trim()} linhas — útil para paginação e testes rápidos.`],
    [/^INSERT INTO\s+(\S+)\s*(\(([^)]+)\))?/i, (m) => `INSERT INTO: adiciona novas linhas na tabela ${m[1]}${m[3] ? `, informando as colunas (${m[3]})` : ''}.`],
    [/^VALUES\s*(.*)$/i, (m) => `VALUES: os dados que serão inseridos (${m[1].trim()}). Cada conjunto entre parênteses vira uma nova linha.`],
    [/^UPDATE\s+(\S+)/i, (m) => `UPDATE: altera linhas existentes da tabela ${m[1]}. Sempre combine com WHERE para não atualizar a tabela inteira.`],
    [/^SET\s+(.*)$/i, (m) => `SET: define os novos valores das colunas (${m[1].trim()}).`],
    [/^DELETE FROM\s+(\S+)/i, (m) => `DELETE FROM: remove linhas da tabela ${m[1]}. Sem WHERE, todas as linhas são apagadas.`],
    [/^CREATE\s+(TABLE|INDEX|VIEW)\s+(\S+)/i, (m) => `CREATE ${m[1].toUpperCase()}: cria o objeto ${m[2]} no banco (estrutura de tabela, índice de busca ou visão salva).`],
    [/^ALTER TABLE\s+(\S+)\s+(.*)$/i, (m) => `ALTER TABLE: modifica a estrutura da tabela ${m[1]} (${m[2].trim()}).`],
    [/^DROP\s+(TABLE|INDEX|VIEW)\s+(\S+)/i, (m) => `DROP ${m[1].toUpperCase()}: remove definitivamente o objeto ${m[2]}. Use com muita cautela.`],
    [/^WITH\s+(\w+)\s+AS\s*\(/i, (m) => `WITH: inicia uma CTE (Common Table Expression) chamada "${m[1]}", uma consulta temporária nomeada que pode ser reutilizada no SELECT principal.`],
    [/^CASE\b/i, () => 'CASE: inicia uma expressão condicional dentro do SQL (parecido com if/elif/else), avaliada linha a linha.'],
    [/^WHEN\s+(.+?)\s+THEN\s+(.+)$/i, (m) => `WHEN ... THEN: se a condição (${m[1]}) for verdadeira, o resultado é ${m[2]}.`],
    [/^ELSE\s+(.+)$/i, (m) => `ELSE: valor usado quando nenhum WHEN anterior foi verdadeiro (${m[1]}).`],
    [/^END\b/i, () => 'END: encerra a expressão CASE.'],
    [/^UNION(\s+ALL)?\b/i, (m) => `UNION${m[1] ? ' ALL' : ''}: empilha o resultado de duas consultas. ${m[1] ? 'ALL mantém duplicatas.' : 'Sem ALL, remove linhas duplicadas.'}`],
    [/^\(?SELECT\b/i, () => 'SELECT de uma subconsulta: consulta interna cujo resultado alimenta a consulta externa.'],
    [/^ON CONFLICT|^ON DUPLICATE/i, () => 'Cláusula de conflito (upsert): define o que fazer quando a inserção viola uma restrição única (ex.: atualizar em vez de falhar).']
  ],
  html: [
    [/^<!--/, (m, c) => `Comentário HTML: ${c.replace(/^<!--\s?|\s?-->$/g, '') || 'não aparece na página'}.`],
    [/^<!DOCTYPE/i, () => 'Declaração DOCTYPE: informa ao navegador que o documento usa HTML5 (modo padrão de renderização).'],
    [/^<html\b/i, () => 'Elemento raiz do documento: envolve todo o conteúdo da página e indica o idioma com o atributo lang.'],
    [/^<\/html>/i, () => 'Fecha o elemento raiz <html>.'],
    [/^<head\b/i, () => 'Abre o <head>: metadados da página (título, codificação, CSS, scripts) que não aparecem diretamente no conteúdo.'],
    [/^<\/head>/i, () => 'Fecha o <head>.'],
    [/^<body\b/i, () => 'Abre o <body>: tudo o que fica aqui dentro é visível ao usuário.'],
    [/^<\/body>/i, () => 'Fecha o <body>.'],
    [/^<meta\b[^>]*charset=["']?([^"'\s>]+)/i, (m) => `Meta charset="${m[1]}": define a codificação de caracteres para acentos e símbolos aparecerem corretamente.`],
    [/^<meta\b[^>]*name=["']([^"']+)["'][^>]*content=["']([^"']*)/i, (m) => `Meta "${m[1]}": fornece informação para navegadores/buscadores (valor: ${m[2].slice(0, 80)}).`],
    [/^<meta\b/i, () => 'Tag <meta>: metadado do documento (viewport, descrição, autor, palavras-chave).'],
    [/^<title>(.*?)<\/title>/i, (m) => `Título da página exibido na aba do navegador: "${m[1]}".`],
    [/^<link\b[^>]*href=["']([^"']+)["']/i, (m) => `Link para recurso externo (${m[1]}), normalmente uma folha de estilos CSS ou ícone.`],
    [/^<script\b[^>]*src=["']([^"']+)["']/i, (m) => `Carrega o script JavaScript externo "${m[1]}".`],
    [/^<style\b/i, () => 'Abre um bloco de CSS embutido na página (afeta apenas este documento).'],
    [/^<h([1-6])\b[^>]*>(.*?)<\/h\1>/i, (m) => `Título de nível H${m[1]}: "${m[2].replace(/<[^>]+>/g, '')}". H1 é o título principal; H2–H6 organizam seções em hierarquia.`],
    [/^<(div|section|main|header|footer|nav|article|aside|form)\b/i, (m) => `Tag estrutural <${m[1]}>: organiza o layout${m[1] === 'section' ? ' em uma seção temática' : m[1] === 'nav' ? ' da navegação' : m[1] === 'main' ? ' do conteúdo principal' : m[1] === 'form' ? ' de um formulário' : ''}.`],
    [/^<(p|span|strong|em|b|i|small|mark)\b/i, (m) => `Tag de texto <${m[1]}>: ${m[1] === 'p' ? 'parágrafo' : m[1] === 'span' ? 'trecho inline sem quebra' : m[1] === 'strong' || m[1] === 'b' ? 'destaque em negrito' : m[1] === 'em' || m[1] === 'i' ? 'ênfase em itálico' : 'texto com estilo semântico'}.`],
    [/^<(ul|ol|li)\b/i, (m) => `<${m[1]}>: ${m[1] === 'ul' ? 'lista não ordenada (marcadores)' : m[1] === 'ol' ? 'lista ordenada (numerada)' : 'item de lista'}.`],
    [/^<a\b[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/i, (m) => `Link <a> que aponta para "${m[1]}" e mostra o texto "${m[2].replace(/<[^>]+>/g, '')}" ao clicar.`],
    [/^<img\b[^>]*src=["']([^"']+)["'][^>]*alt=["']([^"']*)["']/i, (m) => `Imagem <img> carregada de "${m[1]}"; o alt "${m[2]}" descreve a imagem para leitores de tela e aparece se ela não carregar.`],
    [/^<img\b[^>]*src=["']([^"']+)["']/i, (m) => `Imagem <img> carregada de "${m[1]}". Inclua sempre o atributo alt para acessibilidade.`],
    [/^<(input|button|select|textarea|label)\b[^>]*?(?:type=["']([^"']+)["'])?[^>]*>(.*?)(?:<\/\1>)?$/i, (m) => `Controle de formulário <${m[1]}>${m[2] ? ` do tipo "${m[2]}"` : ''}: ${m[1] === 'button' ? 'botão clicável' : m[1] === 'label' ? 'rótulo associado a um campo' : 'permite a entrada de dados pelo usuário'}.${m[3] ? ` Conteúdo/rótulo: "${m[3].replace(/<[^>]+>/g, '').slice(0, 60)}".` : ''}`],
    [/^<(table|thead|tbody|tr|th|td)\b/i, (m) => `Tag de tabela <${m[1]}>: ${m[1] === 'table' ? 'inicia a tabela' : m[1] === 'tr' ? 'linha' : m[1] === 'th' ? 'célula de cabeçalho' : m[1] === 'td' ? 'célula de dado' : m[1] === 'thead' ? 'cabeçalho' : 'corpo'}.`],
    [/^<([a-z][\w-]*)\b([^>]*)>/i, (m) => `Abre o elemento <${m[1]}>${m[2] ? ` com os atributos${m[2].replace(/\s+/g, ' ').trim().slice(0, 90)}` : ''}.`],
    [/^<\/([a-z][\w-]*)>/i, (m) => `Fecha o elemento </${m[1]}> delimitando onde ele termina.`],
    [/^[^<]+$/, (m) => `Texto/conteúdo visível dentro do elemento atual: "${c.slice(0, 80)}".`]
  ],
  css: [
    [/^\/\*/, (m, c) => `Comentário CSS: ${c.replace(/^\/\*\s?|\s?\*\/$/g, '') || 'ignorado pelo navegador'}.`],
    [/^@media\s*(.*)\{\s*$/, (m) => `Media query (${m[1]}): aplica as regras internas apenas quando a tela/condição corresponde (ex.: largura máxima para celular).`],
    [/^@keyframes\s+([\w-]+)/, (m) => `Define a animação "${m[1]}": os blocos from/to (ou %) descrevem os estados intermediários usados por animation.`],
    [/^@(import|font-face|supports)\b(.*)$/, (m) => `Regra @${m[1]}: ${m[1] === 'import' ? 'importa outro arquivo CSS' : m[1] === 'font-face' ? 'declara uma fonte personalizada' : 'aplica regras condicionalmente se o navegador suportar o recurso'} (${m[2].trim().slice(0, 70)}).`],
    [/^\.([\w-]+)\s*[,{]\s*$/, (m) => `Seletor de classe .${m[1]}: aplica os estilos abaixo a todo elemento com class="${m[1]}".`],
    [/^#([\w-]+)\s*[,{]\s*$/, (m) => `Seletor de ID #${m[1]}: estiliza o elemento com id="${m[1]}" (deve ser único na página).`],
    [/^([a-z][a-z0-9]*)\s*[,{]\s*$/, (m) => `Seletor de elemento <${m[1]}>: afeta todas as tags desse tipo na página.`],
    [/^([^{}]+)\{\s*$/, (m) => `Abre um bloco de regras para o seletor "${m[1].trim().slice(0, 80)}": as declarações internas valem para os elementos que casam com ele.`],
    [/^\}\s*$/, () => 'Fecha o bloco de regras CSS atual.'],
    [/^--([\w-]+)\s*:\s*(.+?);?\s*$/, (m) => `Variável CSS "--${m[1]}" recebe ${m[2]}. Depois pode ser reutilizada com var(--${m[1]}) para manter o tema consistente.`],
    [/^([a-z-]+)\s*:\s*(.+?);?\s*$/, (m) => {
      const p = m[1], v = m[2].replace(/;$/, '');
      const map = {
        color: `Define a cor do texto como ${v}.`, background: `Define o fundo (${v}) — cor, gradiente ou imagem.`, 'background-color': `Cor de fundo do elemento: ${v}.`,
        display: `Controla como o elemento se comporta no layout (${v}: block, flex, grid, inline, none…).`, flex: `Ativa/ajusta o Flexbox (${v}) para distribuir e alinhar filhos em uma dimensão.`,
        grid: `Define o layout em grade (${v}) para organizar filhos em linhas e colunas.`, gap: `Espaço entre itens de flex/grid: ${v}.`,
        padding: `Espaço interno entre a borda e o conteúdo: ${v}.`, margin: `Espaço externo ao redor do elemento: ${v}.`,
        border: `Borda do elemento (${v}).`, 'border-radius': `Arredonda os cantos em ${v}.`, width: `Largura do elemento: ${v}.`, height: `Altura do elemento: ${v}.`,
        'font-size': `Tamanho da fonte: ${v}.`, 'font-weight': `Peso/negrito da fonte: ${v}.`, 'font-family': `Família tipográfica usada no texto: ${v}.`,
        'line-height': `Altura da linha (espaçamento vertical do texto): ${v}.`, 'text-align': `Alinhamento horizontal do texto: ${v}.`,
        position: `Define o método de posicionamento (${v}: relative, absolute, fixed, sticky…).`, top: `Deslocamento a partir do topo (${v}) quando posicionado.`, left: `Deslocamento a partir da esquerda (${v}) quando posicionado.`,
        opacity: `Opacidade de 0 (invisível) a 1 (opaco): ${v}.`, transition: `Animação suave ao mudar de estado (${v}).`, transform: `Transformação geométrica (${v}: translate, scale, rotate…).`,
        animation: `Aplica uma animação @keyframes (${v}).`, 'box-shadow': `Sombra ao redor da caixa (${v}).`, 'z-index': `Camada de empilhamento (${v}): valores maiores ficam na frente.`,
        overflow: `Controla o que acontece quando o conteúdo excede a caixa (${v}).`, cursor: `Aparência do cursor sobre o elemento (${v}).`, content: `Conteúdo gerado por pseudo-elemento: ${v}.`
      };
      return map[p] || `Declara a propriedade CSS "${p}" com o valor ${v}, ajustando a aparência/comportamento do elemento selecionado.`;
    }],
    [/^[^{}]+,\s*$/, (m) => `Continua a lista de seletores ("${m[0].replace(/[,{]/g, '').trim()}"): todos os seletores listados compartilham as mesmas regras.`]
  ],
  shell: [
    [/^#!/, (m) => `Shebang: indica qual interpretador deve executar o script (${c.replace(/^#!\s*/, '')}).`],
    [/^#/, (m, c) => `Comentário de shell: ${c.replace(/^#\s?/, '') || 'ignorado pelo interpretador'}.`],
    [/^(npm|npx|yarn|pnpm)\s+(install|i|add|run\s+\w+|start|test|build|init|create|publish)\b(.*)$/, (m) => `Gerenciador de pacotes ${m[1]}: "${m[2]}${m[3] || ''}" — ${/^(install|i|add)$/.test(m[2]) ? 'baixa e registra dependências do projeto' : /^(test)$/.test(m[2]) ? 'executa a suíte de testes definida no package.json' : /^(build)$/.test(m[2]) ? 'gera a versão de produção' : /^run/.test(m[2]) ? 'roda um script do package.json' : 'executa a tarefa indicada'}.`],
    [/^git\s+(\w[\w-]*)\b(.*)$/, (m) => {
      const g = m[1]; const map = { init: 'inicializa um novo repositório Git na pasta', add: 'prepara (stage) alterações para o próximo commit', commit: 'salva um ponto no histórico com as alterações preparadas', push: 'envia commits locais para o repositório remoto', pull: 'baixa e integra alterações do remoto', clone: 'copia um repositório remoto para a máquina', status: 'mostra arquivos modificados e preparados', branch: 'lista/cria branches (ramificações)', checkout: 'troca de branch ou restaura arquivos', switch: 'muda para outra branch', merge: 'integra outra branch na atual', log: 'mostra o histórico de commits', fetch: 'baixa referências do remoto sem integrar', rebase: 'reaplica commits sobre outra base', remote: 'gerencia repositórios remotos', tag: 'cria/lista marcadores de versão', stash: 'guarda alterações temporariamente', restore: 'descarta alterações de arquivos', reset: 'move o ponteiro da branch/desfaz mudanças' };
      return `Git ${g}${m[2] ? ` (${m[2].trim().slice(0, 70)})` : ''}: ${map[g] || 'executa o comando Git indicado'}.`;
    }],
    [/^cd\s+(.+)$/, (m) => `Muda o diretório atual para ${m[1]} (.. sobe um nível; ~ vai para a pasta do usuário).`],
    [/^ls\b(.*)$/, (m) => `Lista arquivos e pastas do diretório atual${m[1] ? ` com as opções${m[1]}` : ''}.`],
    [/^mkdir\s+(.+)$/, (m) => `Cria a pasta ${m[1].replace(/-p\s+/, '')} (a opção -p cria também os diretórios-pai e ignora se já existir).`],
    [/^(rm|cp|mv|cat|touch|chmod|chown|pwd|echo|find|grep|sed|awk|tar|zip|unzip)\b(.*)$/, (m) => {
      const cmd = m[1]; const map = { rm: 'remove arquivos/pastas (cuidado com -rf)', cp: 'copia arquivos ou pastas', mv: 'move ou renomeia arquivos', cat: 'mostra o conteúdo de um arquivo no terminal', touch: 'cria um arquivo vazio ou atualiza a data de modificação', chmod: 'altera permissões de leitura/escrita/execução', chown: 'altera o dono de arquivos', pwd: 'mostra o caminho do diretório atual', echo: 'imprime um texto no terminal (ou grava em arquivo com >)', find: 'procura arquivos por nome/tipo', grep: 'filtra linhas que casam com um padrão', sed: 'edita/substitui texto em fluxo', awk: 'processa e extrai campos de texto', tar: 'empacota/desempacota arquivos', zip: 'compacta arquivos', unzip: 'descompacta arquivos' };
      return `Comando ${cmd}${m[2] ? ` (${m[2].trim().slice(0, 80)})` : ''}: ${map[cmd]}.`;
    }],
    [/^(node|python3?|pip3?|java|dotnet|go|cargo|rustc|gcc|g\+\+)\b(.*)$/, (m) => `Executa a ferramenta ${m[1]} com os argumentos${m[2] || ' (modo interativo)'} — roda código, instala pacotes ou compila o projeto.`],
    [/^(docker|docker-compose|kubectl|terraform|aws|gcloud|az)\b(.*)$/, (m) => `Comando de infraestrutura ${m[1]} (${m[2].trim().slice(0, 80)}): gerencia contêineres, cluster ou recursos de nuvem.`],
    [/^(curl|wget)\b(.*)$/, (m) => `Faz requisição HTTP com ${m[1]} (${m[2].trim().slice(0, 80)}) — baixa páginas/arquivos ou testa APIs.`],
    [/^export\s+(\w+)=(.*)$/, (m) => `Exporta a variável de ambiente ${m[1]} com valor ${m[2]} para os processos filhos. Nunca coloque segredos reais em arquivos versionados.`],
    [/^(\w+)=(.+)$/, (m) => `Atribui à variável de shell ${m[1]} o valor ${m[2]}.`],
    [/^sudo\s+([\w-]+)(.*)$/, (m) => `Executa "${m[1]}"${m[2] ? ` (${m[2].trim().slice(0, 70)})` : ''} com privilégios de superusuário (sudo). Use só quando necessário e revise o comando antes de confirmar.`],
    [/^(apt|apt-get|brew|winget|choco|dnf|yum)\b(.*)$/, (m) => `Gerenciador de pacotes do sistema via ${m[1]} (${m[2].trim().slice(0, 70)}): instala, atualiza ou remove softwares.`],
    [/^(systemctl|journalctl|service)\s+([\w-]+)(.*)$/, (m) => `Operação "${m[2]}" com ${m[1]}${m[3] ? ` (${m[3].trim().slice(0, 60)})` : ''}: ${/^journalctl$/.test(m[1]) ? 'consulta os logs do sistema/serviço' : 'gerencia o serviço (start, stop, restart, status, enable, reload)'}.`],
    [/^(ssh|scp|rsync)\s+(.+)$/, (m) => `Conexão/transferência segura com ${m[1]}: ${m[2].trim().slice(0, 80)}. Confira usuário, host e chave antes de executar.`],
    [/^(nmap|sqlmap|gobuster|ffuf|nikto|wpscan|hydra|john|hashcat|msfconsole|searchsploit)\b(.*)$/, (m) => `Ferramenta de segurança ${m[1]}${m[2] ? ` com os argumentos ${m[2].trim().slice(0, 80)}` : ''}. Use somente em laboratório próprio ou com autorização escrita (escopo definido).`],
    [/^(if|then|else|fi|for|do|done|while)\b/, (m) => `Estrutura de controle do shell ("${m[1]}"): ${m[1] === 'fi' || m[1] === 'done' ? 'encerra o bloco iniciado antes' : 'inicia/continua uma decisão ou repetição'}.`],
    [/\|\s*(grep|head|tail|sort|uniq|wc|awk|sed|xargs)\b/, (m) => `Pipe (|): envia a saída do comando anterior como entrada do próximo (${m[1]}), encadeando filtros.`],
    [/>>?\s*(\S+)/, (m) => `Redirecionamento: envia a saída para o arquivo ${m[1]} (>> acrescenta ao final; > sobrescreve).`],
    [/^&&|\|\|/, () => 'Operador lógico de shell: && executa o próximo comando só se o anterior der certo; || executa se o anterior falhar.'],
    [/^\.\//, () => 'Executa um script/programa localizado no diretório atual (./arquivo).'],
    [/^([A-Za-z][\w.-]*)(?:\s+(.*))?$/, (m) => `Executa o comando "${m[1]}"${m[2] ? ` com os argumentos ${m[2].slice(0, 80)}` : ''} no terminal. Rode "${m[1]} --help" (ou consulte a documentação) para entender cada opção antes de usar em produção.`]
  ],
  java: [
    [/^\/\//, (m, c) => `Comentário de linha: ${c.replace(/^\/\/\s?/, '') || 'ignorado pelo compilador'}.`],
    [/^\/\*/, (m, c) => `Comentário de bloco: ${c.replace(/^\/\*\s?/, '') || 'documentação do código'}.`],
    [/^(package)\s+([\w.]+);?/, (m) => `Declara o pacote ${m[2]}: funciona como um namespace que agrupa classes relacionadas.`],
    [/^(using)\s+([\w.]+);?/, (m) => `Importa o namespace ${m[2]} (C#) para usar seus tipos sem escrever o nome completo.`],
    [/^import\s+([\w.*]+);?/, (m) => `Importa ${m[1]} para usar classes/bibliotecas prontas neste arquivo.`],
    [/^(public\s+)?(abstract\s+)?(class|interface|enum)\s+(\w+)(?:\s+extends\s+(\w+))?(?:\s+implements\s+([\w, ]+))?/, (m) => `Declara ${m[3] === 'interface' ? 'a interface' : m[3] === 'enum' ? 'o enum' : 'a classe'}${m[1] ? ' pública' : ''} "${m[4]}"${m[5] ? ` que herda de ${m[5]}` : ''}${m[6] ? ` e implementa ${m[6]}` : ''}.`],
    [/^(public|private|protected)?\s*(static\s+)?(final\s+)?void\s+(\w+)\s*\(([^)]*)\)/, (m) => `Declara o método${m[1] ? ' ' + m[1] : ''}${m[2] ? ' estático' : ''} "${m[4]}" com parâmetros (${m[5] || 'nenhum'}) e sem retorno (void).`],
    [/^(public|private|protected)?\s*(static\s+)?(final\s+)?(int|long|double|float|boolean|char|String|var|void|[A-Z]\w*(?:<[^>]+>)?(?:\[\])?)\s+(\w+)\s*=\s*(.+?);?$/, (m) => `Declara a variável "${m[5]}" do tipo ${m[4]} e atribui ${m[6]}. Em linguagens tipadas como Java/C#, o tipo precisa ser compatível com o valor.`],
    [/^(public|private|protected)?\s*(static\s+)?(final\s+)?(int|long|double|float|boolean|char|String|var|[A-Z]\w*(?:<[^>]+>)?(?:\[\])?)\s+(\w+)\s*\(([^)]*)\)/, (m) => `Declara o método "${m[5]}" que retorna ${m[4]} e recebe (${m[6] || 'nenhum parâmetro'}).`],
    [/^(System\.out\.println|Console\.WriteLine|print|println)\s*\((.*)\)\s*;?$/, (m) => `Imprime (${m[2]}) no console — usado para saída de dados e depuração.`],
    [/^(if|else if)\s*\((.+)\)\s*\{?$/, (m) => `Condição: se (${m[2]}) for verdadeira, executa o bloco entre chaves a seguir.`],
    [/^else\b\s*\{?$/, () => 'Bloco alternativo: roda quando o if anterior foi falso.'],
    [/^(for|while)\s*\((.+)\)\s*\{?$/, (m) => `Laço de repetição ${m[1]} com controle (${m[2]}): o bloco interno executa enquanto a condição se mantiver verdadeira.`],
    [/^return\b\s*(.*?);?$/, (m) => `Retorna ${m[1] || 'void'} e encerra a execução do método atual.`],
    [/^(try|catch|finally)\b/, (m) => m[1] === 'try' ? 'Bloco protegido: exceções lançadas aqui podem ser capturadas no catch.' : m[1] === 'catch' ? 'Captura e trata a exceção lançada no try, evitando que o programa termine.' : 'Bloco finally: sempre executado, com ou sem exceção.'],
    [/^throw\s+(new\s+)?(.+?);?$/, (m) => `Lança a exceção ${m[2]}, interrompendo o fluxo normal até ser capturada.`],
    [/^(switch)\s*\((.+)\)\s*\{?$/, (m) => `Switch sobre (${m[2]}): compara o valor com cada case e executa o trecho correspondente.`],
    [/^case\s+(.+?):$/, (m) => `Caso do switch para quando o valor for ${m[1]}. Termine com break para não "vazar" para o próximo case.`],
    [/^(break|continue)\s*;?$/, (m) => m[1] === 'break' ? 'Sai imediatamente do laço ou switch.' : 'Pula para a próxima iteração do laço.'],
    [/^([\w.]+)\s*(\+\+|--|\+=|-=|\*=|\/=|=)\s*(.+?);?$/, (m) => `Atualiza ${m[1]} com "${m[2]}" e ${m[3]}.`],
    [/^[A-Z]\w*(?:<[^>]+>)?\s+\w+\s*=\s*new\s+([\w<>]+)\s*\((.*)\)\s*;?$/, (m) => `Cria um novo objeto do tipo ${m[1]} chamando o construtor com (${m[2]}) e guarda a referência na variável.`],
    [/^[A-Za-z_][\w.]*\s*\(.*\)\s*;?$/, (m) => `Chama o método/função com os argumentos indicados: ${c}.`],
    [/^[\]})]+[;,]?$/, () => 'Fecha o bloco/classe/método aberto anteriormente.']
  ],
  json: [
    [/^\{$/, () => 'Abre um objeto JSON: conjunto de pares "chave": valor entre chaves.'], [/^\}$/, () => 'Fecha o objeto JSON atual.'],
    [/^\[$/, () => 'Abre uma lista (array) JSON: sequência ordenada de valores entre colchetes.'], [/^\]$/, () => 'Fecha a lista JSON atual.'],
    [/^"([\w .-]+)"\s*:\s*"([^"]*)"(,?)$/, (m) => `Chave "${m[1]}" recebe o texto "${m[2]}"${m[3] ? '; a vírgula separa do próximo par' : ' (último par deste objeto, sem vírgula)'}.`],
    [/^"([\w .-]+)"\s*:\s*(-?\d+(?:\.\d+)?)(,?)$/, (m) => `Chave "${m[1]}" recebe o número ${m[2]}${m[3] ? ', seguido de vírgula' : ''}. Em JSON, números não usam aspas.`],
    [/^"([\w .-]+)"\s*:\s*(true|false|null)(,?)$/, (m) => `Chave "${m[1]}" recebe o valor booleano/nulo ${m[2]}${m[3] ? ',' : ''}.`],
    [/^"([\w .-]+)"\s*:\s*\{$/, (m) => `Chave "${m[1]}" abre um objeto aninhado (um objeto dentro de outro).`],
    [/^"([\w .-]+)"\s*:\s*\[$/, (m) => `Chave "${m[1]}" abre uma lista de valores.`],
    [/^"([^"]+)"(,?)$/, (m) => `Item de texto "${m[1]}" dentro de uma lista${m[2] ? '; a vírgula separa do próximo item' : ''}.`],
    [/^(-?\d+(?:\.\d+)?)(,?)$/, (m) => `Item numérico ${m[1]} dentro de uma lista${m[2] ? ',' : ''}.`],
    [/^(true|false|null)(,?)$/, (m) => `Valor ${m[1]} dentro de uma lista${m[2] ? ',' : ''}.`],
    [/^\},?$/, () => 'Fecha um objeto aninhado; a vírgula (se houver) indica que há mais itens no nível acima.'], [/^\],?$/, () => 'Fecha uma lista aninhada.']
  ],
  roteiro: [
    [/^(ROTEIRO|CHECKLIST|MAPA|PROJETO|PLANO|GUIA|FLUXO|AO FINAL|ETAPAS|CEN[ÁA]RIO|MATERIAL|PASSOS|ESTRUTURA|OBJETIVO|EXEMPLO)[^—\-:]*[—\-:]?\s*(.*)$/i, (m) => `Título do bloco: indica o objetivo desta etapa (${m[0].trim().slice(0, 90)}).`],
    [/^\[[ xX✓]?\]\s*(.*)$/, (m) => `Item de checklist: "${m[1]}". Marque conforme concluir — cada caixa é uma evidência de que você executou a etapa.`],
    [/^\d+[.)]\s*(.*)$/, (m) => `Passo numerado: ${m[1]}. Siga na ordem e registre o resultado antes de avançar.`],
    [/^[-*•]\s*(.*)$/, (m) => `Item de lista: ${m[1]}.`],
    [/^[├└│]/, (m) => `Ramo do mapa/diagrama: "${c.replace(/[├└│─]/g, '').trim() || 'conexão'}" — mostra como este conceito se liga ao tópico acima.`],
    [/^\s{2,}\S/, (m) => `Detalhamento indentado: ${c.trim()} — complementa ou exemplifica o item anterior.`],
    [/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9\s\-—:/()]{4,}$/, (m) => `Rótulo de seção: "${c}" — agrupa os itens seguintes.`],
    [/:\s*$/, () => `Linha que introduz uma lista/explicação: "${c.slice(0, 80)}".`],
    [/[.!?]\s*$/, () => `Orientação: ${c}`],
  ],
  texto: [
    [/^[-*•]\s*(.*)$/, (m) => `Item de lista: ${m[1]}.`],
    [/^\d+[.)]\s*(.*)$/, (m) => `Passo numerado: ${m[1]}.`],
    [/^\s*[├└│]/, (m) => `Ramo do diagrama: ${c.trim()}.`],
    [/:\s*$/, () => `Linha que introduz um conteúdo: "${c.slice(0, 90)}".`],
    [/[.!?]\s*$/, (m) => `Frase explicativa: ${c.slice(0, 140)}`]
  ]
};

function ceExplainBase(base, lang) {
  const rules = CE_RULES[lang] || CE_RULES.texto;
  for (const [re, fn] of rules) {
    const m = base.match(re);
    if (m) { try { return fn(m, base); } catch (e) { break; } }
  }
  const t = base.trim();
  if (!t) return '';
  if (lang === 'js' && /^[\w$.\[\]]+\s*\(/.test(t)) return `Executa/avalia a chamada ${t.slice(0, 90)}.`;
  if (lang === 'python' && t.endsWith(':')) return 'Abre um bloco: as linhas seguintes indentadas pertencem a esta estrutura.';
  if (/^[A-Za-z_][\w.]*\s*\(.*\)\s*;?$/.test(t)) return `Chama a função/método presente na linha (${t.slice(0, 80)}) e usa ou descarta o retorno.`;
  if (/^[\]})]+[;,]?$/.test(t)) return 'Fecha uma estrutura aberta nas linhas anteriores.';
  if (/^[A-Za-zÀ-ÿ][^<>{};=]*$/.test(t)) return `Texto/descrição: ${t.slice(0, 140)}.`;
  return `Instrução "${t.slice(0, 92)}": analise os valores, operadores e o efeito dela no estado do programa.`;
}

function explainCodeLine(line, lang) {
  const raw = String(line == null ? '' : line);
  if (!raw.trim()) return 'Linha em branco: separa blocos lógicos e melhora a legibilidade do código.';
  const info = ceClean(raw, lang);
  if (!info.code && info.comment) return `Comentário: "${info.comment}". O interpretador ignora o texto; ele documenta a intenção para humanos.`;
  let base = info.code;
  if (lang === 'shell') base = base.replace(/^\$\s+/, '');
  let desc = ceExplainBase(base, lang);
  if (info.comment) desc += ` O comentário no fim da linha esclarece: "${info.comment}".`;
  if (lang === 'texto' || lang === 'roteiro') return desc;
  if (base !== base.trimEnd()) { /* espaços finais não importam */ }
  return desc;
}

function explainCode(code, langHint, maxLines) {
  const lang = ceDetectLanguage(code, langHint);
  const all = String(code == null ? '' : code).replace(/\r\n?/g, '\n').split('\n');
  // remove última linha vazia causada por quebra final
  if (all.length > 1 && all[all.length - 1] === '') all.pop();
  const cap = maxLines || 120;
  const out = [];
  for (let i = 0; i < Math.min(all.length, cap); i++) {
    out.push({ n: i + 1, code: all[i], desc: explainCodeLine(all[i], lang) });
  }
  return { language: lang, label: CE_LANG_LABEL[lang] || lang, totalLines: all.length, lines: out, truncated: all.length > cap };
}

// ---------- render no DOM ----------
function ceToast(msg) {
  if (typeof showToast === 'function') { try { showToast(msg); return; } catch (e) {} }
}

function ceEnhanceOne(pre) {
  if (!pre || pre.closest('.code-block') || pre.dataset.ceDone === '1') return;
  const raw = pre.textContent || '';
  if (!raw.trim()) return;
  pre.dataset.ceDone = '1';
  const hint = (pre.querySelector('code') && (pre.querySelector('code').className + ' ' + (pre.querySelector('code').dataset.lang || ''))) || pre.className || '';
  const res = explainCode(raw, hint);
  const wrapper = document.createElement('div');
  wrapper.className = 'code-block';
  wrapper.dataset.lang = res.language;
  wrapper.dataset.lines = String(res.totalLines);

  const bar = document.createElement('div');
  bar.className = 'cb-toolbar';
  const badge = document.createElement('span');
  badge.className = 'cb-lang';
  badge.textContent = '⌨ ' + res.label;
  const count = document.createElement('span');
  count.className = 'cb-count';
  count.textContent = res.totalLines + (res.totalLines === 1 ? ' linha' : ' linhas');
  bar.appendChild(badge); bar.appendChild(count);

  const actions = document.createElement('div');
  actions.className = 'cb-actions';
  const bCopy = document.createElement('button');
  bCopy.type = 'button'; bCopy.className = 'cb-btn'; bCopy.dataset.ceCopy = '1'; bCopy.textContent = '📋 Copiar';
  const bToggle = document.createElement('button');
  bToggle.type = 'button'; bToggle.className = 'cb-btn cb-toggle active'; bToggle.dataset.ceToggle = '1'; bToggle.textContent = '🔍 Explicação';
  const bAI = document.createElement('button');
  bAI.type = 'button'; bAI.className = 'cb-btn cb-ai'; bAI.dataset.ceAi = '1'; bAI.textContent = '🤖 Explicar com IA';
  actions.appendChild(bCopy); actions.appendChild(bToggle); actions.appendChild(bAI);
  bar.appendChild(actions);
  wrapper.appendChild(bar);

  // move o <pre> original para dentro do wrapper (continua visível)
  pre.parentNode.insertBefore(wrapper, pre);
  wrapper.appendChild(pre);

  const panel = document.createElement('div');
  panel.className = 'code-explain';
  const head = document.createElement('div');
  head.className = 'ce-head';
  head.textContent = '🔍 Cada linha explicada — ' + res.label;
  panel.appendChild(head);
  const list = document.createElement('div');
  list.className = 'ce-list';
  for (const ln of res.lines) {
    const row = document.createElement('div');
    row.className = 'ce-row' + (ln.code.trim() ? '' : ' ce-empty');
    const num = document.createElement('span'); num.className = 'ce-num'; num.textContent = ln.n;
    const codeEl = document.createElement('code'); codeEl.className = 'ce-code'; codeEl.textContent = ln.code.trim() ? ln.code : ' ';
    const desc = document.createElement('span'); desc.className = 'ce-desc'; desc.textContent = ln.desc;
    row.appendChild(num); row.appendChild(codeEl); row.appendChild(desc);
    list.appendChild(row);
  }
  panel.appendChild(list);
  if (res.truncated) {
    const note = document.createElement('div');
    note.className = 'ce-more';
    note.textContent = `Mostrando as primeiras ${res.lines.length} de ${res.totalLines} linhas. Use "🤖 Explicar com IA" para uma análise completa deste bloco.`;
    panel.appendChild(note);
  }
  wrapper.appendChild(panel);

  bCopy.addEventListener('click', (e) => {
    e.stopPropagation();
    const done = () => { bCopy.textContent = '✓ Copiado!'; setTimeout(() => { bCopy.textContent = '📋 Copiar'; }, 1600); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(raw).then(done).catch(() => ceToast('Não foi possível copiar.'));
      else ceToast('Área de transferência indisponível.');
    } catch (err) { ceToast('Não foi possível copiar.'); }
  });
  bToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = wrapper.classList.toggle('ce-collapsed');
    bToggle.classList.toggle('active', !open);
    panel.style.display = open ? 'none' : '';
  });
  bAI.addEventListener('click', (e) => {
    e.stopPropagation();
    if (typeof window.askTutorWithCode === 'function') window.askTutorWithCode(raw, res.label);
    else ceToast('Tutor IA indisponível.');
  });
}

function enhanceCodeBlocks(container) {
  const root = container || document;
  root.querySelectorAll('pre').forEach(pre => {
    if (pre.closest('.code-block')) return;
    ceEnhanceOne(pre);
  });
}

window.enhanceCodeBlocks = enhanceCodeBlocks;
window.explainCode = explainCode;
window.detectCodeLanguage = ceDetectLanguage;
