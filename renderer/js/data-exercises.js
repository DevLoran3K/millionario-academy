/* ============ EXERCÍCIOS ============
   Cada exercício: { id, course, title, statement, answer (aceita variações), hint }
================================================ */

const EXERCISES = [
  // ---- LÓGICA ----
  {
    id: 'ex-log-1', course: 'logica', title: 'Média de notas',
    statement: 'Uma prova tem 4 notas: 8, 7, 9 e 6. Qual é a média aritmética? Responda apenas com o número.',
    answer: '7.5', hint: 'Some as notas (8+7+9+6=30) e divida pela quantidade (4).'
  },
  {
    id: 'ex-log-2', course: 'logica', title: 'Módulo (resto)',
    statement: 'Quanto vale 17 % 4 (17 módulo 4)? Responda apenas com o número.',
    answer: '1', hint: '17 dividido por 4 é 4 e sobra 1. O módulo devolve o resto da divisão.'
  },
  {
    id: 'ex-log-3', course: 'logica', title: 'Laço de repetição',
    statement: 'Quantas vezes o loop "para (i=0; i<5; i++)" executa seu corpo? Responda com um número.',
    answer: '5', hint: 'i vale 0,1,2,3,4 — conte os valores.'
  },
  {
    id: 'ex-log-4', course: 'logica', title: 'Variável',
    statement: 'Qual palavra-descreve melhor: "espaço nomeado na memória que guarda um valor"? Responda: variável, função, loop ou array.',
    answer: 'variável', hint: 'É a caixa etiquetada da lição 2.'
  },

  // ---- JAVASCRIPT ----
  {
    id: 'ex-js-1', course: 'javascript', title: 'const vs let',
    statement: 'Em JavaScript moderno, qual palavra-chave declara uma constante que não pode ser reatribuída? (const, let, var ou static)',
    answer: 'const', hint: 'É a que você deve usar por padrão.'
  },
  {
    id: 'ex-js-2', course: 'javascript', title: 'Arrow function',
    statement: 'Qual método de array transforma cada elemento retornando um novo array? (map, filter, reduce, find)',
    answer: 'map', hint: 'Pense em "mapear" cada item para algo novo.'
  },
  {
    id: 'ex-js-3', course: 'javascript', title: 'Promise',
    statement: 'Qual palavra-chave pausa a execução até uma Promise resolver? (await, async, yield, defer)',
    answer: 'await', hint: 'Vem junto com a função async.'
  },
  {
    id: 'ex-js-4', course: 'javascript', title: 'DOM',
    statement: 'Qual método do DOM seleciona o PRIMEIRO elemento que bate com um seletor CSS? (querySelector, querySelectorAll, getElementById, createElement)',
    answer: 'querySelector', hint: 'O "All" seleciona todos; este seleciona só o primeiro.'
  },

  // ---- C# ----
  {
    id: 'ex-cs-1', course: 'csharp', title: 'Tipo inferido',
    statement: 'Em C#, qual palavra-chave faz o compilador inferir o tipo da variável? (var, auto, dynamic, let)',
    answer: 'var', hint: 'Não é "nada" — é uma palavra real.'
  },
  {
    id: 'ex-cs-2', course: 'csharp', title: 'Coleção dinâmica',
    statement: 'Qual coleção do C# cresce sozinha, diferente de array de tamanho fixo? (List, Array, Struct, Tuple)',
    answer: 'List', hint: 'List<T> é a resposta.'
  },
  {
    id: 'ex-cs-3', course: 'csharp', title: 'Exceções',
    statement: 'Qual bloco do try/catch/finally executa SEMPRE, com ou sem erro? (try, catch, finally, throw)',
    answer: 'finally', hint: 'Usado para limpeza de recursos.'
  },

  // ---- JAVA ----
  {
    id: 'ex-jv-1', course: 'java', title: 'Bytecode',
    statement: 'O código Java compila para ___ que roda na JVM. (bytecode, machine code, bytecode, source code)',
    answer: 'bytecode', hint: 'É a versão intermediária portátil.'
  },
  {
    id: 'ex-jv-2', course: 'java', title: 'Divisão inteira',
    statement: 'Em Java, quanto vale 10 / 3 (ambos int)? Responda com o número.',
    answer: '3', hint: 'Divisão entre inteiros descarta a parte decimal.'
  },
  {
    id: 'ex-jv-3', course: 'java', title: 'Coleção sem duplicatas',
    statement: 'Qual coleção do Java NÃO permite elementos duplicados? (List, Set, Map, Queue)',
    answer: 'Set', hint: 'HashSet é o exemplo clássico.'
  },

  // ---- REDES ----
  {
    id: 'ex-rd-1', course: 'redes', title: 'Porta HTTPS',
    statement: 'Qual porta o HTTPS usa por padrão? Responda com o número.',
    answer: '443', hint: 'HTTP é 80; HTTPS é uma acima... bem, não exatamente, mas é 443.'
  },
  {
    id: 'ex-rd-2', course: 'redes', title: 'DNS',
    statement: 'O que faz o DNS? (traduz nomes em IPs, criptografa dados, roteia pacotes, armazena sites)',
    answer: 'traduz nomes em IPs', hint: 'É a "agenda" da internet.'
  },
  {
    id: 'ex-rd-3', course: 'redes', title: 'TCP ou UDP',
    statement: 'Qual protocolo é CONFIÁVEL e garante ordem de chegada: TCP ou UDP?',
    answer: 'TCP', hint: 'O mais usado na web.'
  },
  {
    id: 'ex-rd-4', course: 'redes', title: 'Loopback',
    statement: 'Qual é o endereço IP de loopback (o próprio computador)? Responda com o IP completo.',
    answer: '127.0.0.1', hint: 'Começa com 127.'
  },

  // ---- CIBERSEGURANÇA ----
  {
    id: 'ex-cb-1', course: 'ciber', title: 'Tripé CIA',
    statement: 'No tripé da segurança, o "C" de Confidencialidade, Integridade e Disponibilidade — qual letra é "Integridade"? Responda: C, I ou D.',
    answer: 'I', hint: 'Integridade começa com I.'
  },
  {
    id: 'ex-cb-2', course: 'ciber', title: 'Hash de senha',
    statement: 'Para guardar senhas, qual algoritmo é recomendado: MD5, SHA-1, bcrypt ou AES?',
    answer: 'bcrypt', hint: 'É lento de propósito + usa salt.'
  },
  {
    id: 'ex-cb-3', course: 'ciber', title: 'SQL Injection',
    statement: 'Qual ataque injeta SQL malicioso em campos de texto para logar sem senha? Responda com as duas palavras.',
    answer: 'SQL Injection', hint: 'OWASP Top 10, item 1.'
  },
  {
    id: 'ex-cb-4', course: 'ciber', title: 'MFA',
    statement: 'O que significa MFA em segurança? (Multiple Factor Authentication, Multi Função de Acesso, Main Firewall Access, Master File Authority)',
    answer: 'Multiple Factor Authentication', hint: 'Duas ou mais formas de provar identidade.'
  },

  // ---- SQL ----
  {
    id: 'ex-sql-1', course: 'sql', title: 'SELECT',
    statement: 'Qual cláusula SQL filtra linhas? (WHERE, ORDER BY, GROUP BY, LIMIT)',
    answer: 'WHERE', hint: 'Vem depois do FROM.'
  },
  {
    id: 'ex-sql-2', course: 'sql', title: 'JOIN',
    statement: 'Qual JOIN traz TODAS as linhas da tabela esquerda, mesmo sem par na direita? (INNER, LEFT, RIGHT, FULL)',
    answer: 'LEFT', hint: 'O nome já diz: esquerda preservada.'
  },
  {
    id: 'ex-sql-3', course: 'sql', title: 'Contagem',
    statement: 'Qual função de agregação conta o número de linhas? (COUNT, SUM, AVG, MAX)',
    answer: 'COUNT', hint: 'COUNT(*) conta tudo.'
  },

  // ---- MATEMÁTICA ----
  {
    id: 'ex-mat-1', course: 'mat-base', title: 'Porcentagem',
    statement: 'Quanto é 20% de 150? Responda apenas com o número.',
    answer: '30', hint: '0,20 × 150 = 30.'
  },
  {
    id: 'ex-mat-2', course: 'mat-algebra', title: 'Equação do 1º grau',
    statement: 'Resolva: 3x + 6 = 21. x = ? Responda com o número.',
    answer: '5', hint: '3x = 15 → x = 5.'
  },
  {
    id: 'ex-mat-3', course: 'mat-geometria', title: 'Pitágoras',
    statement: 'Catetos 6 e 8. Hipotenusa = ? Responda com o número.',
    answer: '10', hint: '√(36+64) = √100 = 10. Triplo 3-4-5 × 2.'
  },
  {
    id: 'ex-mat-4', course: 'mat-calculo', title: 'Derivada',
    statement: 'Derivada de x³ é 3x². A derivada de x² é qual expressão? Responda: 2x, x², 3x ou 2.',
    answer: '2x', hint: 'Regra da potência: d/dx xⁿ = n·xⁿ⁻¹.'
  },

  // ---- INGLÊS ----
  {
    id: 'ex-ing-1', course: 'ingles', title: 'Present simple',
    statement: 'Complete: "She ___ to work every day." (go/goes/going). Responda com a forma correta.',
    answer: 'goes', hint: '3ª pessoa singular no present simple: verbo + es.'
  },
  {
    id: 'ex-ing-2', course: 'ingles', title: 'Falso cognato',
    statement: '"Pretend" em inglês significa: fingir, pretender ou entender?',
    answer: 'fingir', hint: 'Pretend ≠ pretender. É fingir!'
  },

  // ---- SEGURANÇA ----
  {
    id: 'ex-sec-1', course: 'redteam', title: 'Reconhecimento',
    statement: 'Qual ferramenta do nmap detecta SERVIÇOS e VERSÕES nas portas abertas? (dica: flag -s?) Responda com a flag completa.',
    answer: '-sV', hint: 'nmap -sV = version detection.'
  },
  {
    id: 'ex-sec-2', course: 'blueteam', title: 'Eventos Windows',
    statement: 'Evento 4625 repetido no Windows Security log indica o quê? Responda: brute force, logon sucesso ou backup.',
    answer: 'brute force', hint: '4625 = logon FAILURE. Vários em sequência = ataque.'
  },
  {
    id: 'ex-sec-3', course: 'ciber', title: 'CIA Triad',
    statement: 'No tripé CIA, o "I" é de Integridade. E o "D"? Responda com a palavra em português.',
    answer: 'disponibilidade', hint: 'Confidencialidade, Integridade e...?'
  },

  // ---- IA / TECNOLOGIA ----
  {
    id: 'ex-ia-1', course: 'ia', title: 'Overfitting',
    statement: 'Modelo com treino 99% e teste 60% sofre de: overfitting, underfitting ou dropout?',
    answer: 'overfitting', hint: 'Decorou o treino, não generaliza.'
  },
  {
    id: 'ex-ia-2', course: 'ia', title: 'LLM',
    statement: 'LLMs são treinados para prever o próximo o quê? Responda com uma palavra.',
    answer: 'token', hint: 'Palavra/pedaço de palavra.'
  },
  {
    id: 'ex-n8n-1', course: 'n8n', title: 'Trigger',
    statement: 'No n8n, o que INICIA um workflow? Responda: trigger, node ou webhook.',
    answer: 'trigger', hint: 'Gatilho.'
  },
  {
    id: 'ex-dv-1', course: 'devops', title: 'Docker',
    statement: 'Container compartilha o ___ do host (diferente de VM). Responda com uma palavra.',
    answer: 'kernel', hint: 'É o núcleo do SO.'
  },
  {
    id: 'ex-dv-2', course: 'devops', title: 'Kubernetes',
    statement: 'Qual recurso do k8s gerencia réplicas de pods e rollouts? (Deployment/Service/Pod/Node)',
    answer: 'Deployment', hint: 'O controlador de pods.'
  },

  // ---- FINANÇAS ----
  {
    id: 'ex-fin-1', course: 'financas', title: 'Ativo ou passivo?',
    statement: 'Carro que você usa todo dia é ativo ou passivo? Responda com uma palavra.',
    answer: 'passivo', hint: 'Tira dinheiro do bolso: desvaloriza, gasta combustível, IPVA.'
  },
  {
    id: 'ex-fin-2', course: 'financas', title: 'Reserva de emergência',
    statement: 'A reserva de emergência ideal cobre quantos meses do seu custo de vida? Responda com número.',
    answer: '6', hint: 'Entre 6 e 12 é o recomendado.'
  },
  {
    id: 'ex-fin-3', course: 'financas', title: 'Regra dos 4%',
    statement: 'Na regra dos 4%, quanto você precisa investido para gerar R$ 4.000/ano de renda passiva? Responda com o valor.',
    answer: '100000', hint: '4% de quanto = 4.000? Divida 4.000 por 0,04.'
  },
  {
    id: 'ex-fin-4', course: 'financas', title: 'Juros compostos',
    statement: 'O que faz os juros compostos enriquecerem no longo prazo: a taxa alta ou o ___? Responda com uma palavra.',
    answer: 'tempo', hint: 'Comece cedo > comece muito.'
  }
];