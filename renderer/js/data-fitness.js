/* ============ TREINOS EM CASA ============
   Planos por nível, sem equipamento (progressão opcional).
   Cada exercício: nome, séries, repetições ou duração, descanso.
================================================ */

const FITNESS_PLANS = [
{
  id: 'fit-iniciante',
  name: 'Iniciante — Despertar',
  icon: '🌅',
  level: 'Iniciante',
  duration: '15-20 min',
  desc: 'Para quem está começando (ou voltou). Corpo inteiro, impacto zero, zero desculpas.',
  schedule: '3x por semana (seg/qua/sex)',
  exercises: [
    { name: 'Polichinelo', sets: 2, reps: '30 seg', rest: '30 seg', tip: 'Ritmo leve. Aquece o corpo todo.' },
    { name: 'Agachamento na cadeira (sentar e levantar)', sets: 3, reps: '10-12', rest: '45 seg', tip: 'Desça até encostar e suba sem pressa. Joelhos para fora.' },
    { name: 'Flexão na parede ou joelhos', sets: 3, reps: '8-12', rest: '45 seg', tip: 'Corpo reto da cabeça ao joelho. Peito toca a parede/chão.' },
    { name: 'Prancha (joelhos ou completa)', sets: 3, reps: '15-30 seg', rest: '40 seg', tip: 'Contraia abdômen e glúteo. Não deixe o quadril cair.' },
    { name: 'Elevação de quadril (ponte)', sets: 3, reps: '12-15', rest: '40 seg', tip: 'Aperte o glúteo no topo por 1 segundo.' },
    { name: 'Marcha no lugar (joelhos altos)', sets: 2, reps: '40 seg', rest: '30 seg', tip: 'Finalize elevando os joelhos até a cintura.' }
  ]
},
{
  id: 'fit-intermediario',
  name: 'Intermediário — Construção',
  icon: '⚡',
  level: 'Intermediário',
  duration: '25-35 min',
  desc: 'Força e resistência com peso do corpo. Para quem já move o corpo há algumas semanas.',
  schedule: '4x por semana',
  exercises: [
    { name: 'Polichinelo rápido', sets: 2, reps: '60 seg', rest: '30 seg', tip: 'Aumento de batimentos progressivo.' },
    { name: 'Agachamento búlgaro ( pé de trás no sofá)', sets: 3, reps: '8 por perna', rest: '60 seg', tip: 'O exercício mais eficiente para pernas em casa.' },
    { name: 'Flexão completa (ou declínio)', sets: 4, reps: '8-15', rest: '60 seg', tip: 'Desça até 90° no cotovelo. Se travar antes, use joelhos.' },
    { name: 'Afundo alternado', sets: 3, reps: '10 por perna', rest: '60 seg', tip: 'Joelho de trás beija o chão. Tronco ereto.' },
    { name: 'Prancha completa', sets: 3, reps: '45-60 seg', rest: '45 seg', tip: 'Corpo reto. Respire, não prenda o ar.' },
    { name: 'Escalador (mountain climber)', sets: 3, reps: '30 seg', rest: '45 seg', tip: 'Joelho ao peito alternado, ritmo forte.' },
    { name: 'Superman (lombar)', sets: 3, reps: '12', rest: '40 seg', tip: 'Eleve braços e pernas simultaneamente, segure 2 seg.' }
  ]
},
{
  id: 'fit-avancado',
  name: 'Avançado — Elite',
  icon: '🔥',
  level: 'Avançado',
  duration: '40-50 min',
  desc: 'Alta intensidade para quem já tem base. HIIT + força. Progresão semanal.',
  schedule: '5x por semana',
  exercises: [
    { name: 'Burpee completo', sets: 4, reps: '10-15', rest: '60 seg', tip: 'Peito no chão, salto no topo. O rei dos exercícios em casa.' },
    { name: 'Agachamento com salto', sets: 4, reps: '12', rest: '60 seg', tip: 'Explosão máxima, pouso suave.' },
    { name: 'Flexão diamante (tríceps)', sets: 4, reps: '8-12', rest: '60 seg', tip: 'Mãos em losango sob o peito. Cotovelos rentes.' },
    { name: 'Afundo com salto (alternado)', sets: 3, reps: '8 por perna', rest: '60 seg', tip: 'Altura máxima, pouso controlado.' },
    { name: 'Prancha com toque no ombro', sets: 3, reps: '20 toques', rest: '45 seg', tip: 'Quadril parado — o desafio é a rotação.' },
    { name: 'Mountain climber cruzado', sets: 3, reps: '40 seg', rest: '45 seg', tip: 'Joelho oposto ao cotovelo. Core queimando.' },
    { name: 'Pike push-up (ombro)', sets: 3, reps: '8-10', rest: '60 seg', tip: 'Quadril alto, cabeça ao chão. Força de ombro real.' },
    { name: 'Prancha lateral', sets: 2, reps: '30-45 seg', rest: '30 seg', tip: 'Cada lado. Corpo em prancha vertical. Quadril alto.' }
  ]
},
{
  id: 'fit-cardio',
  name: 'Cardio em Casa — Queima',
  icon: '❤️‍🔥',
  level: 'Todos',
  duration: '20-30 min',
  desc: 'Sem salto, sem impacto (apartamento tranquilo!), coração forte.',
  schedule: '3x por semana',
  exercises: [
    { name: 'Marcha rápida no lugar', sets: 1, reps: '3 min', rest: '0 seg', tip: 'Aquecimento: braços movendo junto.' },
    { name: 'Step touch lateral', sets: 3, reps: '45 seg', rest: '20 seg', tip: 'Passo para o lado com braço acima. Baixo impacto.' },
    { name: 'Joelho alto sem impacto (alternado)', sets: 3, reps: '40 seg', rest: '25 seg', tip: 'Ritmo constante, respiração controlada.' },
    { name: 'Shadow box (socos no ar)', sets: 3, reps: '45 seg', rest: '25 seg', tip: 'Gire o quadril a cada soco. Divertido E eficaz.' },
    { name: 'Corrida estática (slow jacks adaptado)', sets: 3, reps: '40 seg', rest: '25 seg', tip: 'Braços abrem/fecham, pernas abrem/fecham sem salto.' },
    { name: 'Caminhada no lugar (recuperação)', sets: 1, reps: '2 min', rest: '0 seg', tip: 'Respire fundo 4 seg, solte em 6 seg.' }
  ]
},
{
  id: 'fit-mobilidade',
  name: 'Mobilidade & Recuperação',
  icon: '🧘',
  level: 'Todos',
  duration: '15-20 min',
  desc: 'Para dias de descanso ativo: articulações, coluna e mente. Ideal antes de dormir.',
  schedule: 'Diário ou pós-treino',
  exercises: [
    { name: 'Gato-camelo (coluna)', sets: 2, reps: '10 lentos', rest: '15 seg', tip: 'Arqueie e curve a coluna sincronizado com a respiração.' },
    { name: 'Alongamento do gato-cão', sets: 2, reps: '8', rest: '15 seg', tip: 'Quadril para cima, peito para baixo. Panturrilha esticando.' },
    { name: 'Pombo (glúteo)', sets: 2, reps: '45 seg', rest: '15 seg', tip: 'Cada lado. Perna da frente dobrada no chão. Respire no alongamento.' },
    { name: 'Torção deitada (coluna)', sets: 2, reps: '30 seg', rest: '15 seg', tip: 'Cada lado. Joelho cruza o corpo, cabeça olha para o lado oposto.' },
    { name: 'Alongamento posterior (posterior)', sets: 2, reps: '30 seg', rest: '15 seg', tip: 'Cada lado. Joelho esticado, alcance os pés sem travar respiração.' },
    { name: 'Respiração 4-7-8', sets: 3, reps: '4 ciclos', rest: '0 seg', tip: 'Inspire 4 seg, segure 7, solte 8. Sistema nervoso em modo reset.' }
  ]
}
];