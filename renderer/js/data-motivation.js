/* ============ FRASES MOTIVACIONAIS ============
   Categorias: disciplina, treino, estudos, dinheiro, vida, resiliência.
   A "frase do dia" é determinística (muda a cada dia, mesma p/ todos).
================================================ */

const MOTIVATION_QUOTES = [
  // ===== DISCIPLINA =====
  { text: 'Eles são melhores que você? Treine até SER.', author: 'Regra do ferro', category: 'disciplina' },
  { text: 'A disciplina é a ponte entre metas e realizações.', author: 'Jim Rohn', category: 'disciplina' },
  { text: 'Não quebre a corrente. Marca no calendário e não pare.', author: 'Jerry Seinfeld', category: 'disciplina' },
  { text: 'Entre o impulso e a ação existe um espaço. Nesse espaço está nossa liberdade.', author: 'Viktor Frankl', category: 'disciplina' },
  { text: 'Motivação começa. Hábito permanece.', author: 'Anônimo', category: 'disciplina' },
  { text: 'Você não precisa ter vontade. Precisa ter compromisso.', author: 'Anônimo', category: 'disciplina' },
  { text: 'O preço da disciplina é sempre pequeno. O peso do arrependimento é sempre enorme.', author: 'Anônimo', category: 'disciplina' },
  { text: 'Dificuldade é o preço, não a exceção.', author: 'William Eckersley', category: 'disciplina' },
  { text: 'Quem quer, arruma um jeito. Quem não quer arruma uma desculpa.', author: 'Anônimo', category: 'disciplina' },
  { text: 'Hoje é o dia mais solitário do resto da sua vida — porque amanhã a maioria já desistiu.', author: 'Anônimo', category: 'disciplina' },

  // ===== TREINO =====
  { text: 'O corpo alcança o que a mente acredita.', author: 'Anônimo', category: 'treino' },
  { text: 'Não existe dia de descanso. Só existe dia que avançou e dia que parou.', author: 'Anônimo', category: 'treino' },
  { text: 'A dor de hoje é a força de amanhã.', author: 'Anônimo', category: 'treino' },
  { text: 'Levantar é um hábito. Treinar é uma identidade.', author: 'Anônimo', category: 'treino' },
  { text: 'Se não der tempo para 1 hora, faça 20 minutos. Mas não faça zero.', author: 'Anônimo', category: 'treino' },
  { text: 'Seu corpo pode. Confie. Treine. Paciência.', author: 'Anônimo', category: 'treino' },
  { text: 'O ferro nunca mente. Você tira exatamente o que coloca.', author: 'Anônimo', category: 'treino' },
  { text: 'Cansado? Aprenda a descansar, não a desistir.', author: 'Anônimo', category: 'treino' },
  { text: 'Cada repetição é um voto para a pessoa que você quer ser.', author: 'Anônimo', category: 'treino' },
  { text: 'Daqui a 5 anos, você vai desejar ter treinado hoje.', author: 'Anônimo', category: 'treino' },

  // ===== ESTUDOS =====
  { text: 'Um minuto de cada dia, 365 minutos por dia... é uma hora por dia. Uma hora por dia, em um ano, são 15 dias inteiros de estudo.', author: 'Anônimo', category: 'estudos' },
  { text: 'O cérebro é como um músculo: só cresce sob tensão.', author: 'Anônimo', category: 'estudos' },
  { text: 'Quem diz que não tem tempo nunca vai encontrar. Quem diz que tem, sempre encontra.', author: 'Anônimo', category: 'estudos' },
  { text: 'Estude enquanto todos festejam. Estude enquanto todos dormem. É assim que a sala muda de tamanho.', author: 'Anônimo', category: 'estudos' },
  { text: 'A educação é a arma mais poderosa que você pode usar para mudar o mundo.', author: 'Nelson Mandela', category: 'estudos' },
  { text: 'Daqui a 10 anos, você vai querer ter começado hoje.', author: 'Karen Lamb', category: 'estudos' },
  { text: 'Não compare seu capítulo 1 com o capítulo 20 de alguém.', author: 'Anônimo', category: 'estudos' },
  { text: 'Ler é para a mente o que exercício é para o corpo.', author: 'Joseph Addison', category: 'estudos' },

  // ===== DINHEIRO =====
  { text: 'Não trabalhe por dinheiro. Trabalhe por ativos que geram dinheiro enquanto você dorme.', author: 'inspirado em Kiyosaki', category: 'dinheiro' },
  { text: 'O medo de perder R$ 100 custa mais caro que perder R$ 100.', author: 'Anônimo', category: 'dinheiro' },
  { text: 'Rico não é quem gasta muito. Rico é quem tem muito.', author: 'Anônimo', category: 'dinheiro' },
  { text: 'Juros compostos são a oitava maravilha do mundo. Quem entende, ganha. Quem não entende, paga.', author: 'inspirado em Einstein', category: 'dinheiro' },
  { text: 'Sua profissão paga as contas. Seus ativos constroem a liberdade.', author: 'Anônimo', category: 'dinheiro' },
  { text: 'Comece com o que tem. Invista no que pode. Tenha o que quer.', author: 'Anônimo', category: 'dinheiro' },
  { text: 'A melhor hora para começar foi há 10 anos. A segunda melhor é agora.', author: 'Provérbio', category: 'dinheiro' },

  // ===== VIDA =====
  { text: 'A única comparação justa é entre você de hoje e você de ontem.', author: 'Anônimo', category: 'vida' },
  { text: 'Não conte os dias. Faça os dias contarem.', author: 'Muhammad Ali', category: 'vida' },
  { text: 'O melhor momento para começar era ontem. O segundo melhor é agora.', author: 'Provérbio', category: 'vida' },
  { text: 'Se planear é perder tempo, então planeje 90% melhor.', author: 'Peter Drucker (adaptado)', category: 'vida' },
  { text: 'Você é a média das 5 pessoas com quem mais convive. Escolha bem.', author: 'Jim Rohn', category: 'vida' },
  { text: 'Ninguém vai te buscar. Vá buscar. Ninguém vai te esperar. Comece.', author: 'Anônimo', category: 'vida' },
  { text: 'Feliz não é quem tem pouco, mas quem curte muito.', author: 'Anônimo', category: 'vida' },
  { text: 'A vida é 10% o que acontece com você e 90% como você reage.', author: 'Charles Swindoll', category: 'vida' },

  // ===== RESILIÊNCIA =====
  { text: 'Coragem não é aquele que cai, e sim aquele que se recusa a ficar no chão.', author: 'Viola Davis (adaptado)', category: 'resiliencia' },
  { text: 'O arco-íris não existe sem chuva. A força não existe sem desafio.', author: 'Anônimo', category: 'resiliencia' },
  { text: 'Falhou? Aprenda. Tentou de novo? Já é mais que a maioria.', author: 'Anônimo', category: 'resiliencia' },
  { text: 'Pedra no caminho? vira degrau — ou vira parede, depende de onde você constrói.', author: 'Anônimo', category: 'resiliencia' },
  { text: 'Tudo o que você sempre quis está do outro lado da medo.', author: 'George Addair', category: 'resiliencia' },
  { text: 'Dias bons formatam o caráter. Dias ruins revelam.', author: 'Anônimo', category: 'resiliencia' },
  { text: 'Você sobreviveu a 100% dos seus piores dias. Nenhum vai ser o fim.', author: 'Anônimo', category: 'resiliencia' },
  { text: 'Recomeçar não é falhar. É se recusar a desistir.', author: 'Anônimo', category: 'resiliencia' }
];

// Frase do dia: determinística pela data (mesma para todos, muda a cada dia)
function quoteOfTheDay() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return MOTIVATION_QUOTES[dayOfYear % MOTIVATION_QUOTES.length];
}

const MOTIVATION_CATEGORIES = [
  { id: 'todas', name: 'Todas', icon: '✦' },
  { id: 'disciplina', name: 'Disciplina', icon: '⚡' },
  { id: 'treino', name: 'Treino', icon: '💪' },
  { id: 'estudos', name: 'Estudos', icon: '📖' },
  { id: 'dinheiro', name: 'Dinheiro', icon: '💰' },
  { id: 'vida', name: 'Vida', icon: '🌱' },
  { id: 'resiliencia', name: 'Resiliência', icon: '🛡' }
];