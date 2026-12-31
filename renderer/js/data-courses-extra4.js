/* ============ CURSOS EXTRA 4: CIÊNCIAS DA NATUREZA (5 cursos) ============ */

const COURSES_EXTRA4 = [
{
  id: 'literatura', name: 'Literatura Brasileira', icon: '📚', tag: '120 aulas · 240 dias', category: 'Vida', duration: '240 dias',
  desc: 'De Caminha às vozes da periferia: os textos que constroem o Brasil — e como lê-los.',
  lessons: [
    {
      id: 'lit-1', title: 'Dos primeiros escritos a Machado de Assis', minutes: 14,
      videoSearch: 'literatura brasileira barroco romanticismo machado',
      content: `
<h2>Por que literatura importa</h2>
<p>Literatura é a memória emocional de um povo. Ler literatura brasileira é entender o Brasil por dentro, não pelos manuais.</p>
<h2>Barroco e Arcadismo</h2>
<pre>CARTA DE CAMINHA (1500): o documento de
nascimento, lido com crítica colonial.

BARROCO: conflito fé x pecado.
O grande nome: GREGÓRIO DE MATOS (Bahia),
o "Boca do Inferno" — sonetos sacros e
profanos, sátira ao poder.

ARCADISMO (MG, séc. XVIII): Gonzaga
("Mariliília"), Cláudio Manuel da Costa —
vida simples e pastoril, com a Inconfidência ao fundo.</pre>
<h2>Romantismo (1836-1881)</h2>
<pre>1ª GERAÇÃO nacionalista: José de Alencar
(O Guarani, Iracema — o índio herói)
2ª GERAÇÃO boêmia: Álvares de Azevedo
3ª GERAÇÃO abolicionista: Castro Alves
(O Navio Negreiro — poesia como martelo)</pre>
<h2>Realismo: Machado de Assis</h2>
<pre>MEMÓRIAS PÓSTUMAS DE BRÁS CUBAS (1881):
narrador pós-morto conta a própria história
— ironia e metaficção 100 anos antes da moda.

DOM CASMURRO: Bentinho narra o suposto
adultério de Capitu. Narrador DESCONFIÁVEL;
"traiu ou não?" discutido há 140 anos.

OUTROS: O Ateneu (Pompeia), O Mulato
(Aluísio Azevedo, naturalismo), Os Sertões
(Euclides, 1902), Triste Fim de Policarpo
Quaresma (Lima Barreto, 1915).</pre>
<div class="tip">💡 Comece por contos e "Brás Cubas" (capítulos curtos). Machado se lê aos 20 E aos 50 — a obra muda com você.</div>`
    },
    {
      id: 'lit-2', title: 'Modernismo, boom de 56 e vozes contemporâneas', minutes: 13,
      videoSearch: 'literatura brasileira modernismo clarice rosa',
      content: `
<h2>Semana de Arte Moderna (1922)</h2>
<p>São Paulo: Mário e Oswald de Andrade, Villa-Lobos, Graça Aranha. A arte brasileira se declara autônoma. Oswald: Pau-Brasil e Antropofagia (devorar o de fora e cuspir algo novo). Mário: Macunaíma, o "herói sem nenhum caráter". Lobato: Uirapuru e o Sítio do Picapau Amarelo.</p>
<h2>1930: a geração social</h2>
<pre>GRACILIANO RAMOS: Vidas Secas (1938)
RACHEL DE QUEIROZ: O Quinze (1930)
JORGE AMADO: Capitães da Areia (1937)</pre>
<h2>1945-1964: o boom introspectivo</h2>
<pre>DRUMMOND: Sentimento do Mundo (1940)
CABRAL: Morte e Vida Severina (1955)
ROSA: Grande Sertão: Veredas (1956)
CLARICE: Perto do Coração Selvagem (1943),
A Paixão Segundo G.H. (1964)
LYGIA: As Meninas (1973)</pre>
<h2>Contemporânea: vozes plurais</h2>
<pre>HATOUN: Dois Irmãos (1999)
FERRÉZ: Capão Pecado (2000) — periferia
CONCEIÇÃO EVARISTO: Becos da Memória
(escrevivência: o conceito dela)
ITAMAR VIEIRA JR: Torto Arado (2019)
ADÉLIA PRADO: Bagagem (1976)</pre>
<h2>Como ler sem culpa</h2>
<ol>
<li>Comece pelo prazer: conto, crônica, o romance que te pegue</li>
<li>Abandone livro chato sem medo</li>
<li>Canônico se lê quando quiser</li>
<li>Contexto ajuda: cada obra responde à sua época</li>
</ol>
<div class="tip">💡 1 conto por semana (Lygia, Machado, Clarice, Ferréz). Em 3 meses você tem repertório para conversar sobre tudo.</div>`
    }
  ]
},
{
  id: 'astronomia', name: 'Astronomia e Astrofísica', icon: '🔭', tag: '120 aulas · 240 dias', category: 'Ciência', duration: '240 dias',
  desc: 'Do Sistema Solar à cosmologia: estrelas, galáxias, o universo inteiro — e como observar tudo isso à noite.',
  lessons: [
    {
      id: 'asm-1', title: 'O Sistema Solar: vizinhança e escala', minutes: 14,
      videoSearch: 'sistema solar astronomia curso',
      content: `
<h2>O Sol: a estrela que é tudo</h2>
<p>4,6 bilhões de anos, 99,86% da massa do sistema. Fusão de hidrogênio a 15 milhões de graus. A luz leva 8 minutos até a Terra. Ciclo solar de 11 anos afeta satélites e redes.</p>
<h2>Os planetas</h2>
<pre>MERCÚRIO: craterado, ano de 88 dias
VÊNUS: 465°C (efeito estufa extremo)
TERRA: água líquida, vida
MARTE: o maior vulcão (Olympus Mons);
  Perseverance e Curiosity rodando agora
JÚPITER: gigante gasoso; Lua Europa
  (oceano sob o gelo)
SATURNO: anéis finos; Titã (lagos de metano)
ÚRANO E NETUNO: gigantes de gelo;
  ventos de até 2.100 km/h</pre>
<h2>Corpos menores</h2>
<p>Cintura de asteroides (entre Marte e Júpiter), Cintura de Kuiper (Plutão, Arrokoth, Eris — Plutão rebaixado em 2006). Cometas: a cauda aponta para longe do Sol. Meteoritos caem no Brasil também (registros raros, como o do meteorito de Santa Luzia/MG).</p>
<h2>A escala que muda a cabeça</h2>
<p>Se o Sol fosse um grão de arroz, a Terra seria um grão de sal a 12 cm, e a estrela mais próxima (Proxima Centauri) ficaria a 4.000 km — a distância de São Paulo ao Rio. O espaço é solitário: 99,99% é vazio.</p>
<div class="tip">💡 App SkySafari ou Stellarium apontam o celular para o céu e identificam tudo. Lua cheia é ruim para galáxias, ótima para crateras.</div>`
    },
    {
      id: 'asm-2', title: 'Estrelas e galáxias: a vida cósmica', minutes: 14,
      videoSearch: 'evolução estelar galáxias astronomia',
      content: `
<h2>Nascimento e morte das estrelas</h2>
<pre>Nebulosa colapsa → protoestrela
→ fusão inicia: sequência principal
(90% da vida)

Massa decide o destino:
- até ~8 masses solares: gigante vermelha
  → nebulosa planetária → anã branca
- acima disso: SUPERNOVA → estrela de
  nêutrons ou buraco negro

Os elementos pesados (ferro, ouro, urânio)
são forjados nessas mortes:
"somos poeira de estrela" — literalmente.</pre>
<h2>Classificação</h2>
<p>Diagrama Hertzsprung-Russell: luminosidade x temperatura. Classes espectrais O B A F G K M (quentes a frias). O Sol é G2, amarelo.</p>
<h2>Distâncias: a escada cósmica</h2>
<pre>1. PARALAXE: trigonometria orbital
   (Gaia mapeou bilhões de estrelas)
2. CEIFIDAS: período revela luminosidade
   (Leavitt, 1908)
3. SUPERNOVAS tipo Ia: velas padrão</pre>
<h2>A Via Láctea</h2>
<p>Espiral barreda de 100 mil anos-luz, 100-400 bilhões de estrelas. O Sol vive no braço de Órion, a 26 mil anos-luz do centro — onde está Sagittarius A*, um buraco negro de 4,3 milhões de massas solares (imagem da Event Horizon Telescope, 2022). Matéria escura: 85% da massa.</p>
<h2>Galáxias</h2>
<p>Tipos: espirais, elípticas, irregulares. Via Láctea e Andrômeda colidem em 4,5 bilhões de anos ("Milkomeda"). Superaglomerado local: Laniakea.</p>
<div class="tip">💡 Conceito-chave: matéria comum (você, estrelas, galáxias) é só 5% do universo. Matéria escura 27%, energia escura 68%.</div>`
    },
    {
      id: 'asm-3', title: 'Cosmologia: a história do universo', minutes: 14,
      videoSearch: 'cosmologia big bang universo',
      content: `
<h2>O Big Bang: não foi uma explosão</h2>
<p>Foi uma expansão do próprio espaço, de um estado denso e quente. Evidências: expansão (Hubble, 1929), fundo cósmico de micro-ondas (2,7 K, Penzias/Wilson 1965) e abundância de elementos leves (75% H, 25% He).</p>
<h2>Linha do tempo</h2>
<pre>10^-35 s: inflação
minutos: H e He formados
380.000 anos: átomos; CMB liberado
200-400 milhões: primeiras estrelas
1 bilhão: primeiras galáxias
4,6 bilhões: Sol e Terra
13,8 bilhões: hoje — e a expansão
ACELERA</pre>
<h2>Energia escura e matéria escura</h2>
<p>Em 1998, supernovas distantes mostraram que a expansão acelera: a energia escura (~68%) é o mistério. A matéria escura (~27%) segura galáxias (Vera Rubin, anos 70: rotação "impossível" sem massa invisível).</p>
<h2>O destino do universo</h2>
<p>Com aceleração constante: BIG FREEZE (tudo esfria e se dilui — o mais provável). Escala temporal: 10^100+ anos.</p>
<h2>Fenômenos extremos</h2>
<ul>
<li> Ondas gravacionais: fusões de buracos negros (LIGO, 2015)</li>
<li> Pulsares: relógios cósmicos de precisão</li>
<li> Exoplanetas: 5.000+ confirmados; JWST caça biomarcadores em atmosferas</li>
</ul>
<div class="tip">💡 Complementos: "Cosmos" (Carl Sagan), APOD (Astronomy Picture of the Day) — 1 imagem cósmica por dia, para sempre.</div>`
    }
  ]
},
{
  id: 'geologia', name: 'Geologia: a Dinâmica da Terra', icon: '🌋', tag: '120 aulas · 240 dias', category: 'Ciência', duration: '240 dias',
  desc: 'Placas tectônicas, rochas, terremotos, vulcões e a história de 4,6 bilhões de anos no chão.',
  lessons: [
    {
      id: 'geol-1', title: 'Interior, tectônica e rochas', minutes: 13,
      videoSearch: 'geologia tectônica placas rochas',
      content: `
<h2>O planeta em camadas</h2>
<pre>CROSTA: 5-70 km (oceanica fina; continental
granítica e flutuante)
MANTO: até 2.900 km (convecção move placas)
NUCLEO EXTERNO: líquido (gera o campo magnético)
NUCLEO INTERNO: sólido (~5.400°C)</pre>
<h2>Tectônica de placas</h2>
<pre>DIVERGENTE: placas se separam (dorsais;
  Rift Valley Africano)
CONVERGENTE: subducção (Andes, Chile)
  ou colisão (Himalaias)
TRANSFORMANTE: deslizamento (San Andreas)</pre>
<h2>As 3 famílias de rochas</h2>
<pre>Ígneas: cristalizadas de magma (granito,
  basalto, obsidiana)
Sedimentares: fragmentos depositados
  (arenito, calcário) — fósseis só aqui
Metamórficas: transformadas por
  pressão/calor (mármore, xisto, gnaisse)</pre>
<h2>Terremotos e vulcões</h2>
<p>Terremoto: elástico rebound em falhas; magnitude é logarítmica (M7 = 32x M6 em energia). Tsunami: deslocamento vertical do leito marinho. Vulcões: estratovulcões explosivos (Vesúvio) x escudos fluidos (Havaí). No Brasil: vulcanismo extinto — os derrames da Serra Geral (130 Ma) formam os planaltos do sul.</p>
<h2>Minerais</h2>
<p>8 elementos = 98% da crosta (O, Si, Al, Fe, Ca, Na, K, Mg). Silicatos dominam. Escala Mohs: talco (1) a diamante (10).</p>
<div class="tip">💡 Apps de campo: USGS Earthquakes (tempo real), PeakVisor (picos), Rockd (minerais por foto).</div>`
    },
    {
      id: 'geol-2', title: 'Superfície, tempo geológico e o Brasil', minutes: 13,
      videoSearch: 'geologia tempo geológico fósseis brasil',
      content: `
<h2>Água, gelo e vento: os escultores</h2>
<pre>INTEMPERISMO físico (gelo racha a rocha),
químico (karst: cavernas em calcário),
biológico (raízes)
EROSÃO: rios cortam vales em milhões de
anos; o Sul tem vales em U de glaciações
do Permiano (único registro no Brasil)</pre>
<h2>Tempo geológico</h2>
<pre>PRECAMBRIANO (4,6 bi - 541 Ma): vida celular
PALEOZOICO: explosão câmbrica; a GRANDE
  MORTE (252 Ma: 96% das espécies marinhas)
MESOZOICO: dinossauros; Chicxulub (66 Ma)
CENOZOICO: mamíferos; humanos nos últimos
300 mil anos (99% da história: sem humanos)</pre>
<h2>Fósseis e datação</h2>
<p>Formação: enterramento rápido (sedimento, âmbar, gelo). Datação relativa: estratigrafia e fósseis-índice. Absoluta: radiométrica (U-Pb em zircão; C-14 até 50 mil anos). A idade da Terra (4,54 bi) vem de meteoritos.</p>
<h2>Geologia do Brasil</h2>
<pre>CRÁTONS: Amazonian (3,6 bi, o mais antigo
das Américas), São Francisco
QUADRILÁTERO FERRÍFERO (MG): ferro de
2,5 bi — base da siderurgia
SERRA GERAL: derrames basálticos (130 Ma)
BACIAS: Amazonas (gás/petróleo), Paraná
(carvão, urânio), Potiguar (sal)
ÁGUA: aquífero Guarani (1,2 milhão km²)</pre>
<h2>Recursos</h2>
<p>Nióbio: o Brasil é o maior produtor mundial (Araxá/MG). Ferro, bauxita, manganês, ouro nos greenstone belts. Petróleo do pré-sal. Urânio em Caetité.</p>
<div class="tip">💡 Dos 16 tipos de solo do mundo, 12 ocorrem no Brasil. Uma volta de 4 dias atravessa 4,6 bilhões de anos de história — literalmente.</div>`
    }
  ]
},
{
  id: 'meteorologia', name: 'Meteorologia e Clima', icon: '🌦', tag: '120 aulas · 240 dias', category: 'Ciência', duration: '240 dias',
  desc: 'Das nuvens à mudança climática: como funciona o tempo, como se prevê e para onde vamos.',
  lessons: [
    {
      id: 'met-1', title: 'Atmosfera e fenômenos: o tempo que você vive', minutes: 13,
      videoSearch: 'meteorologia curso nuvens frente fria',
      content: `
<h2>A atmosfera em camadas</h2>
<pre>TROPOSFERA: 0-12 km (onde tudo acontece;
-6,5°C por km de altitude)
ESTRATOSFERA: 12-50 km (ozônio, UV)
MESOSFERA/TERMOSFERA: meteoros queimam</pre>
<h2>O motor do tempo</h2>
<p>O Sol aquece o equador mais que os polos. Essa diferença de energia vira circulação (células de Hadley, Ferrel, Polar) + força de Coriolis (rotação da Terra) → ventos dominantes (alísios) e jet streams que guiam as frentes.</p>
<h2>Nuvens</h2>
<pre>ALTAS: cirros (gelo); cirrocúmulos
 ("peixinhos": mudança a caminho)
MÉDIAS: altocúmulos; nimbostratos
 (chuva lenta e persistente)
BAIXAS: stratus (cinza); cumulus (algodão);
 cumulonimbus (torre: trovoada, granizo,
 rajada — o topo em forma de bigorna)</pre>
<h2>Frentes e fenômenos severos</h2>
<pre>FRENTE FRIA: ar frio empurra o quente por
baixo → tempestade rápida
FRENTE QUENTE: desliza por cima →
chuva contínua
TROVÃO: a luz chega antes — conte os
segundos até o som, divida por 3 = km
GRANIZO: correntes ascendentes
congelam gotículas (Sul/Sudeste no
inverno)
TORNADO: comum no Sul (~100/ano, fracos)</pre>
<h2>Previsão: ciência do caos</h2>
<p>Modelos numéricos dividem a atmosfera em células 3D e integram as equações. ECMWF (Europeu) é o melhor do mundo; CPTEC/INPE é a referência tropical. Lorenz (1963): o efeito borboleta — previsão útil de 3-5 dias; "30 dias" é probabilidade.</p>
<div class="tip">💡 Fontes brasileiras: CPTEC/INPE, Simepar (PR), MetSul (RS), Inmet. Dados grátis: Open-Meteo e Windy.</div>`
    },
    {
      id: 'met-2', title: 'Clima, El Niño e a mudança em curso', minutes: 13,
      videoSearch: 'mudança climática el niño clima',
      content: `
<h2>Clima não é tempo</h2>
<p>Tempo: o estado da atmosfera agora. Clima: padrão de 30+ anos (normais climatológicas do OMM). "Está frio hoje" e "o inverno está mais quente que a média" são afirmações de escalas diferentes.</p>
<h2>Zonas climáticas e o Brasil</h2>
<pre>EQUATORIAL: Amazônia (chuva o ano todo)
TROPICAL: a maior parte do país (verão
chuvoso, inverno seco)
SUBTROPICAL: Sul (estações definidas, geadas)
SEMÍÁRIDO: Sertão/Caatinga (único bioma
100% brasileiro; adaptado à seca)</pre>
<h2>ENSO: El Niño e La Niña</h2>
<pre>EL NIÑO: Pacífico equatorial aquece
→ Sul chuvoso, Norte/Nordeste seco
LA NIÑA: Pacífico esfria
→ Nordeste chuvoso, Sul seco
Eventos extremos em cadeia (2023-24:
El Niño forte + seca amazônica histórica)</pre>
<h2>Mudança climática: o consenso</h2>
<p>IPCC AR6: aquecimento de 1,1-1,2°C desde a pré-indústria; causa: gases de efeito estufa (CO₂ de fósseis a ~420 ppm — o maior em 2-3 milhões de anos, registrado em gelos). Efeitos visíveis: ondas de calor (40°C+ no Sul em 2023-24), secas amazônicas com rios em mínimas históricas, enchente do RS em 2024, derretimento de geleiras.</p>
<h2>As duas frentes de resposta</h2>
<pre>MITIGAÇÃO (cortar a causa):
- transição energética (Brasil: 90%+
  limpa — hídrica, eólica, solar)
- agro de baixo carbono (plantio direto:
  35 milhões de ha, o maior do mundo)
ADAPTAÇÃO (conviver):
- cidades resilientes (drenagem, sombra)
- cultivares resistentes, irrigação
  inteligente</pre>
<h2>Instrumentos</h2>
<ul>
<li> Acordo de Paris (2015); COP30 em Belém (2025)</li>
<li> Código Florestal (2012): reserva legal e APPs — o principal campo de batalha ambiental do país</li>
</ul>
<div class="tip">💡 Carreira: INPE, institutos estaduais, agro (seguro climático), energia (previsão eólica/solar), aviação. Meteorologia + dados + agro = emprego garantido nos próximos 30 anos.</div>`
    }
  ]
},
{
  id: 'meio-ambiente', name: 'Meio Ambiente e Sustentabilidade', icon: '🌱', tag: '120 aulas · 240 dias', category: 'Ciência', duration: '240 dias',
  desc: 'Ecossistemas, biomas brasileiros, crises ambientais e soluções reais — sem catastrofismo e sem cinismo.',
  lessons: [
    {
      id: 'amb-1', title: 'Ecossistemas e os biomas do Brasil', minutes: 13,
      videoSearch: 'biomas brasileiros ecossistemas',
      content: `
<h2>A teia da vida</h2>
<p>Produtores (plantas) → consumidores → decompositores (fungos e bactérias: a reciclagem do mundo). A energia perde 90% a cada nível trófico — por isso as cadeias são curtas.</p>
<h2>Serviços ecossistêmicos</h2>
<p>Água limpa, polinização (75% da produção alimentar depende), clima regulado, solo fértil, medicina, saúde mental. A avaliação econômica desses serviços é a fronteira da economia verde.</p>
<h2>Biodiversidade brasileira</h2>
<ul>
<li>~55 mil espécies de plantas (maior do mundo)</li>
<li>3 mil espécies de peixes de água doce (recorde mundial)</li>
<li>18% de toda a vida conhecida</li>
<li>Ameaças (HIPPCO): habitat, invasoras, poluição, população, clima</li>
<li>Mata Atlântica: só 12% de pé, onde vivem 80 milhões de pessoas</li>
</ul>
<h2>Os 6 biomas</h2>
<pre>AMAZÔNIA (49%): maior floresta do mundo;
gera 50% da chuva do continente
  (rios voadores); monitorada pelo INPE
CERRADO (24%): savana nacional; raízes de
10 m; fogo adaptado; o bioma mais
desmatado (~2% protegido integral);
fronteira agrícola: MATOPIBA
CAATINGA (11%): único bioma 100% BR;
semiárido; convivência com a seca
(cisternas, tecnologia)
PAMPA (2%): campos do Sul; pecuária;
ameaça da conversão agrícola
MATA ATLÂNTICA (12% de pé): hotspot
mundial; APPs e reserva legal são a chave
PANTANAL: a maior planície inundável
contínua do mundo; o bioma da onça-pintada</pre>
<h2>Conservação: instrumentos reais</h2>
<ul>
<li> Unidades de Conservação: integrais x uso sustentável (~10% do território; meta 30x30)</li>
<li> Código Florestal (2012): reserva legal (80% Amazônia Legal, 35% Cerrado, 20% demais) e APPs</li>
<li> Corredores ecológicos: fragmentação mata mais que caça</li>
</ul>
<div class="tip">💡 Carreira: licenciamento, ESG, crédito de carbono (mercado em crescimento), bioeconomia — a floresta em pé vale mais (açaí, castanha, madeira Manejada, fármacos).</div>`
    },
    {
      id: 'amb-2', title: 'Crises ambientais e soluções concretas', minutes: 13,
      videoSearch: 'sustentabilidade soluções mudanças climáticas',
      content: `
<h2>As grandes crises</h2>
<pre>1. CLIMA: 1,2°C já; 2023-24 Primeiro
   ano acima de 1,5°C (pontualmente)
2. BIODIVERSIDADE: 1 milhão de espécies
   em risco (IPBES); colapso de insetos
3. POLUIÇÃO: plásticos (micro em todo
   lugar), ar (6,7 milhões de mortes/ano)
4. ÁGUA: SP 2014-15 e 2021 (Cantareira
   a 5% — gestão, não só chuva)
5. SOLO: erosão e degradação</pre>
<h2>Soluções que já existem</h2>
<pre>ENERGIA: solar (a mais barata da história
em locais ensolarados — o Brasil é potência);
eólica offshore; 90%+ da eletricidade BR
já é limpa
AGRO: plantio direto (35 milhões de ha),
ILPF (o sistema de trópico mais admirado
do mundo), SAF (agrofloresta: cacau, açaí)
CIDADES: drenagem sustentável (a enchente
de 2024: cidade impermeabilizada = água
correndo), sombreamento (asfalto 50°C
x parque 30°C), corredores elétricos
CIRCULAR: reduzir e reusar antes de
reciclar; logística reversa (Lei 12.305);
compostagem (40% do lixo é orgânico)</pre>
<h2>O papel individual (sem culpa tóxica)</h2>
<p>A alavanca é coletiva: voto, carreira (ESG, energia, agro), consumo (certificações FSC, orgânicos), dinheiro (bancos que financiam desmatamento são pressionáveis). Cuidado com greenwashing: leia metas verificáveis, não adjetivos.</p>
<h2>Agenda 2030 (ODS)</h2>
<p>17 Objetivos de Desenvolvimento Sustentável da ONU. O Brasil é referência em indicadores — exceto desmatamento, que subiu 2019-2022 e caiu 2023-2025: prova de que política pública funciona.</p>
<div class="tip">💡 A crise ambiental é a maior oportunidade de engenharia, negócio e carreira do século: energia limpa, agro regenerativo, cidades resilientes, bioeconomia. Quem entende o problema E a solução constrói o século.</div>`
    }
  ]
}
];