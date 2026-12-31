/* Aulas completas (deep) — Unity, SQL Avançado, NoSQL, Terraform, Linux Admin, DevSecOps, Suporte/Hardware */
const DEEP_CONTENT_16 = {
'uny-1': `<p><strong>Nesta aula, você vai aprender a anatomia completa de uma cena Unity, o ciclo de vida de um MonoBehaviour, movimento físico com Rigidbody, colisões, triggers, UI e game feel — e por que Unity continua sendo a engine número um de mobile e indie.</strong></p>
<h2>Por que Unity domina mobile e indie</h2>
<p>Unity está por trás de Genshin Impact, Among Us, Cuphead e de mais da metade dos jogos mobile. Razões: C# acessível, Asset Store que poupa semanas e build para Android, iOS, PC, console e WebGL num projeto só. Analogia: canteiro completo, você monta com componentes testados. Godot é a alternativa gratuita, forte em 2D, mas o mercado segue no Unity.</p>
<h2>Anatomia de uma cena: GameObject é só um contêiner</h2>
<p>GameObject não "é" o personagem: é pasta vazia com nome e posição. O comportamento mora nos <strong>Components</strong> — Transform, MeshRenderer/Material, Collider, Rigidbody e script. Combinação de peças em vez de classe gigante. Hierarquia é árvore: o pai movimenta os filhos.</p>
<pre>GameObject: objeto na cena (apenas contêiner)
  └─ COMPONENTES: o que ele FAZ
     Transform       (posição, rotação, escala) — todo objeto tem um
     MeshRenderer + Material (aparece na tela)
     BoxCollider / CapsuleCollider (colisão)
     Rigidbody       (física: gravidade, força, massa)
     Animator        (animações)
     Scripts C#      (comportamento que você escreve)</pre>
<h2>Ciclo de vida: Awake, Start, Update e FixedUpdate</h2>
<p>Todo script herda de <code>MonoBehaviour</code> e a engine chama métodos em momentos previsíveis. <strong>Awake</strong> roda uma vez ao nascer: referências com GetComponent. <strong>Start</strong> roda antes do primeiro frame, com todos os Awake prontos: inicializa estado. <strong>Update</strong> roda todo frame com frequência variável: input e lógica visual moram aqui. <strong>FixedUpdate</strong> roda em timer fixo (50/s): é o lugar da física, pois o solver exige passo constante. Confundir os dois causa tremida em 120 Hz e pulo que funciona no PC e falha no celular.</p>
<pre>using UnityEngine;

public class Player : MonoBehaviour
{
    public float velocidade = 5f;
    public float forcaPulo = 7f;
    private Rigidbody rb;
    private bool noChao;

    void Awake()
    {
        rb = GetComponent&lt;Rigidbody&gt;(); // referência cedo, 1 vez só
    }

    void Start()
    {
        // todo mundo já executou Awake: seguro inicializar aqui
    }

    void Update()
    {
        // input por frame (frequência variável): apenas LER aqui
        if (Input.GetButtonDown("Jump") &amp;&amp; noChao)
        {
            pular = true; // aplicar a força no FixedUpdate
        }
    }

    void FixedUpdate()
    {
        // física com passo fixo: forças e velocidades aqui
        Vector3 vel = rb.velocity;
        vel.x = Input.GetAxisRaw("Horizontal") * velocidade;
        vel.z = Input.GetAxisRaw("Vertical") * velocidade;
        rb.velocity = vel;
        if (pular) { rb.AddForce(Vector3.up * forcaPulo, ForceMode.Impulse); pular = false; }
    }
    private bool pular;
}</pre>
<p>Detalhe profissional: <code>Time.deltaTime</code> converte movimento por frame em movimento por segundo. Sem ele, um objeto anda o dobro num monitor de 120 Hz comparado a um de 60 Hz. Multiplique sempre deslocamentos em Update por <code>Time.deltaTime</code>. Em FixedUpdate isso não é necessário, pois o passo já é constante.</p>
<h2>Movimento físico vs movimento direto</h2>
<p>Duas filosofias. <strong>Transform.Translate</strong> é teleporte suave: ignora gravidade e atravessa parede. <strong>Rigidbody</strong> respeita o mundo: colide, desliza, recebe explosão. Para personagem com física real, use Rigidbody preservando a velocidade Y ao mexer na horizontal. Plataformas e coletáveis pedem Translate, mais simples e barato. Analogia: andar num palco vazio versus sala cheia de móveis que empurram de volta.</p>
<pre>void Update()
{
    float h = Input.GetAxisRaw("Horizontal");
    float v = Input.GetAxisRaw("Vertical");
    // jeito simples (sem física):
    transform.Translate(new Vector3(h, 0, v) * velocidade * Time.deltaTime);
}

// pulo com impulso (força instantânea, independente de massa/total):
rb.AddForce(Vector3.up * forcaPulo, ForceMode.Impulse);</pre>
<h2>Colisões, triggers, tags e layers</h2>
<p>Collider decide se é sólido ou sensor. Sem <strong>Is Trigger</strong>, gera <code>OnCollisionEnter</code>; com, é sensor que deixa atravessar (moeda, zona de dano) e gera <code>OnTriggerEnter</code>. <strong>Tags</strong> nomeiam papéis ("Player", "Moeda") sem depender do nome do objeto. <strong>Layers</strong> na Collision Matrix desligam colisões inúteis entre grupos — ganho real de performance no mobile. Regra de ouro: camadas para física, tags para lógica.</p>
<pre>// sensor de coleta: atravessa, mas avisa quem entrou
void OnTriggerEnter(Collider outro)
{
    if (outro.CompareTag("Moeda"))
    {
        outro.gameObject.SetActive(false);
        pontos += 10;
        AtualizarHUD();
    }
}

// sólido: parede, chão, obstáculo
void OnCollisionEnter(Collision col)
{
    if (col.gameObject.CompareTag("Obstaculo"))
        GameOver();
}</pre>
<h2>UI, câmera e game feel</h2>
<p>Toda UI vive sob um <strong>Canvas</strong>: botões, sliders, textos — use TextMeshPro, não o Text legado. Câmera fixa em jogo livre treme e enjoa: use <strong>Cinemachine</strong> (seguimento suavizado, shake, transições prontas). Game feel são as micro-respostas — shake no dano, partículas na moeda, clique, squash ao pousar — que não mudam a regra, mas ficam na memória do jogador.</p>
<div class="tip">💡 Primeiro projeto real: "colete runner" — cubo anda no eixo Z, moedas com trigger somam pontos, obstáculo sólido reinicia a cena. Três scripts e 80% da engine na prática.</div>
<div class="tip">⚠ Nunca aplique força dentro de Update: frequência variável; física exige passo fixo. Sintoma clássico: perfeito no PC de 144 Hz, quebrado no celular.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie o colete runner: Player com Rigidbody, 10 moedas com trigger, 3 obstáculos e HUD com TextMeshPro.</li>
<li>Mova a física para FixedUpdate preservando a velocidade Y; pule só ao tocar o chão.</li>
<li>Layer "Inimigo" na Collision Matrix sem colidir com moedas; compare antes e depois.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>GameObject é contêiner; comportamento mora nos Components.</li>
<li>Awake referencia, Start inicializa, Update lê input, FixedUpdate aplica física.</li>
<li>Use Rigidbody para interação física real e Transform.Translate para movimento simples.</li>
<li>Trigger é sensor; colisão é sólido; tags identificam, layers filtram física.</li>
<li>Time.deltaTime torna o movimento independente do FPS da máquina.</li>
<li>Cinemachine, partículas e shake compõem o game feel que retém o jogador.</li>
</ul>`,
'uny-2': `<p><strong>Nesta aula, você vai aprender Animator e blend trees, patrulha e perseguição com NavMesh, object pooling para mobile, e o caminho completo de build e publicação nas lojas.</strong></p>
<h2>Animator: estados, transições e blend trees</h2>
<p>Animação em Unity é uma máquina de estados visual: cada estado é um clipe (Idle, Walk, Run, Attack, Dead) e setas são transições condicionadas a parâmetros — <code>speed</code> float, <code>grounded</code> bool, <code>attack</code> trigger. A <strong>blend tree</strong> mistura clipes por um parâmetro: velocidade 0–2 funde Idle com Walk; 2–6, Walk com Run, sem cortes. O <strong>Mecanim Humanoid</strong> abstrai o esqueleto: rigs humanoid válidos compartilham animações (biblioteca gratuita Mixamo, da Adobe). Erro comum: animar por tempo em Update; o certo é escrever parâmetros e deixar o grafo decidir.</p>
<pre>// código escreve parâmetros; o Animator decide a transição
void Update()
{
    float vel = rb.velocity.magnitude;
    animator.SetFloat("speed", vel);
    animator.SetBool("grounded", estaNoChao);
}

public void Atacar()
{
    animator.SetTrigger("attack"); // trigger dispara uma única vez
}</pre>
<h2>NavMesh: inimigos que acham o caminho</h2>
<p>Perseguição manual com Translate faz o inimigo andar em linha reta e travar na primeira parede. O <strong>NavMesh</strong> resolve isso calculando, uma vez, a malha de áreas caminháveis do cenário (bake). Depois, cada agente apenas pede "chegue até este ponto" e a engine desvia de obstáculos automaticamente. O fluxo tem três passos: marque o cenário como navegável (Static), abra Window, AI, Navigation e clique em Bake; adicione NavMeshAgent ao inimigo; chame <code>SetDestination</code> com a posição do alvo. Mais importante que perseguir é decidir <strong>quando</strong> perseguir: a máquina de estados finita (FSM) clássica é PATROL em waypoints, CHASE ao ver o jogador, ATTACK a curta distância, e volta à patrulha após perder o alvo por alguns segundos. Essa FSM sai de qualquer tutorial de IA e sustenta jogos inteiros.</p>
<pre>// FSM do inimigo: patrulha -&gt; persegue -&gt; ataca
public enum EstadoInimigo { Patrulha, Perseguir, Atacar }

void Update()
{
    float dist = Vector3.Distance(transform.position, alvo.position);
    switch (estado)
    {
        case EstadoInimigo.Patrulha:
            agent.SetDestination(waypoints[atual]);
            if (dist &lt; 8f) estado = EstadoInimigo.Perseguir;
            break;
        case EstadoInimigo.Perseguir:
            agent.SetDestination(alvo.position);
            if (dist &lt; 1.8f) estado = EstadoInimigo.Atacar;
            else if (dist &gt; 12f) estado = EstadoInimigo.Patrulha;
            break;
        case EstadoInimigo.Atacar:
            animator.SetTrigger("attack");
            if (dist &gt; 2.5f) estado = EstadoInimigo.Perseguir;
            break;
    }
}</pre>
<p>O bake precisa ser refeito quando o cenário muda (porta que abre, ponte que cai). Em cenários dinâmicos, prefira NavMeshSurface com rebuild parcial ou agentes com obstacle avoidance, não rebake a cada frame — rebake contínuo destrói o FPS no mobile.</p>
<h2>Object pooling: performance sem GC spike</h2>
<p>Instanciar e destruir projéteis a cada segundo força o GC a varrer a heap: são os travamentos de frame em jogo leve. <strong>Object pooling</strong> troca isso por pré-alocação: N objetos desativados na largada, ativa ao usar, devolve à fila ao terminar. Custo previsível e zero durante o jogo. Aplique em balas, explosões e textos de dano. Analogia: cadeiras guardadas na sala, não construir a mesa a cada refeição.</p>
<pre>public class PoolDeBalas : MonoBehaviour
{
    private Queue&lt;GameObject&gt; pool = new Queue&lt;GameObject&gt;();
    public GameObject prefabBala;
    public int tamanhoInicial = 30;

    void Start()
    {
        for (int i = 0; i &lt; tamanhoInicial; i++)
        {
            var b = Instantiate(prefabBala);
            b.SetActive(false);
            pool.Enqueue(b);
        }
    }

    public GameObject Pegar(Vector3 posicao)
    {
        GameObject b = pool.Count &gt; 0 ? pool.Dequeue() : Instantiate(prefabBala);
        b.transform.position = posicao;
        b.SetActive(true);
        return b;
    }

    public void Devolver(GameObject b)
    {
        b.SetActive(false);
        pool.Enqueue(b);
    }
}</pre>
<h2>Build e publicação: o que a loja exige</h2>
<p>Build mora em File, Build Settings. No <strong>Android</strong>, a assinatura é identidade: crie o keystore e guarde-o como senha de banco — perde-lo é nunca mais atualizar o jogo. A Play exige bundle AAB, ARM64 e IL2CPP. No <strong>iOS</strong>: conta Apple US$ 99/ano, certificados e provisioning profiles; sem Mac, build em nuvem. No <strong>Steam</strong>: US$ 100 por jogo, página e wishlists antes do lançamento. Otimize textura por plataforma, atlas de sprites e resolução proporcional ao hardware.</p>
<pre># checklist mental de build Android
- keystore guardado fora do projeto (backup seguro!)
- IL2CPP + ARM64 + AAB (formato exigido pela Play)
- compressão de textura: ASTC para mobile moderno
- ícone 512x512 + feature graphic para a ficha
- target API atualizado conforme exigência do ano</pre>
<h2>Monetização de jogos mobile sem matar a retenção</h2>
<p>Jogo primeiro, monetização depois: loja perfeita não salva jogo chato. O que funciona: <strong>anúncios recompensados</strong> (jogador escolhe participar, converte melhor que banner); <strong>remoção de ads</strong> por R$ 10–30 e cosméticos sem pay-to-win; <strong>battle pass</strong> só com retenção comprovada e conteúdo sazonal. Nunca trave progressão essencial atrás de pagamento — jogadores detectam e abandonam.</p>
<div class="tip">💡 Publique seu primeiro jogo no itch.io: grátis, sem burocracia de loja, link jogável em minutos. Ter uma URL onde alguém joga seu jogo vale mais, em entrevista de games, que qualquer certificado.</div>
<div class="tip">⚠ Bundle AAB e keystore: perder o keystore Android significa perder a conta do jogo para sempre. Faça backup criptografado antes do primeiro upload, não depois do susto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um Animator com blend tree Idle/Walk/Run governada por velocidade e trigger de ataque.</li>
<li>Faça bake do NavMesh, implemente a FSM Patrulha/Perseguir/Atacar e teste o desvio de obstáculos.</li>
<li>Substitua Instantiate de projéteis por pooling e gere um build Android AAB com IL2CPP e ARM64.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Animator mistura clipes via parâmetros; blend tree suaviza por velocidade.</li>
<li>NavMesh faz bake uma vez e agentes desviam de obstáculos sozinhos.</li>
<li>FSM de inimigo: patrulha, persegue, ataca, volta — padrão reutilizável em qualquer gênero.</li>
<li>Object pooling elimina GC spikes de objetos frequentes no mobile.</li>
<li>Android exige AAB, IL2CPP, ARM64 e keystore guardado com segurança.</li>
<li>Monetize depois de divertir: recompensado, IAP cosmético e remoção de ads.</li>
</ul>`,
'sqlx-1': `<p><strong>Nesta aula, você vai aprender window functions de agregação e ranking, CTEs simples, encadeadas e recursivas, queries clássicas de analista — coortes e top N por grupo — e operações de conjunto com pivô condicional.</strong></p>
<h2>Window functions: agregar sem achatar</h2>
<p>O GROUP BY resume linhas: mil vendas viram um total por vendedor. Mas perguntas de negócio querem a linha original com contexto: "esta venda no total do vendedor", "receita acumulada", "comparada ao mês anterior". Window functions agregam sobre uma <strong>janela</strong> de vizinhas e devolvem o resultado em cada linha, sem colapsar. Sintaxe: função, OVER, e dentro PARTITION BY (grupo que não achata), ORDER BY (ordem) e ROWS BETWEEN (vizinhos). Analogia: GROUP BY é a média num boletim único; window escreve a média ao lado de cada aluno.</p>
<pre>SELECT
  vendedor, mes, receita,
  SUM(receita) OVER (PARTITION BY vendedor) AS total_vendedor,
  SUM(receita) OVER (ORDER BY mes) AS acumulado,
  LAG(receita) OVER (ORDER BY mes) AS mes_anterior,
  RANK() OVER (ORDER BY receita DESC) AS ranking,
  AVG(receita) OVER (
    PARTITION BY vendedor ORDER BY mes
    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
  ) AS media_movel_3m
FROM vendas;</pre>
<p>Três famílias: <strong>agregadas de janela</strong> (SUM, COUNT, AVG com OVER); <strong>ranking</strong> — RANK pula em empate (1, 1, 3), DENSE_RANK não (1, 1, 2), ROW_NUMBER força unicidade; e <strong>vizinhas</strong> (LAG, LEAD, FIRST_VALUE) que enxergam antes e depois. LAG/LEAD sustentam todo cálculo de crescimento.</p>
<h2>CTEs: queries com capítulos nomeados</h2>
<p>Uma CTE (Common Table Expression) é uma subconsulta nomeada com WITH, lida de cima para baixo como uma receita: primeiro o passo mensal, depois o crescimento, por fim o filtro. Isso substitui subqueries aninhadas ilegíveis. CTEs encadeadas são o padrão profissional: cada bloco faz uma transformação nomeada, o plano é o mesmo de uma query bem escrita e outro dev entende em segundos. Três níveis de SELECT viram três CTEs — legibilidade é manutenibilidade.</p>
<pre>WITH mensal AS (
  SELECT date_trunc('month', data) AS m,
         SUM(total) AS receita
  FROM pedidos
  GROUP BY 1
),
crescimento AS (
  SELECT m, receita,
         receita / NULLIF(LAG(receita) OVER (ORDER BY m), 0) - 1 AS cresc
  FROM mensal
)
SELECT * FROM crescimento
WHERE cresc &gt; 0.1
ORDER BY m;</pre>
<p>O <code>NULLIF</code> protege a divisão: LAG do primeiro mês é NULL e dividir por zero é erro; NULLIF vira o resultado em NULL em vez de exceção. Cuidado que separa query de entrevista de query de produção.</p>
<h2>CTE recursiva: hierarquias e árvores</h2>
<p>Categorias, organogramas e BOMs têm profundidade desconhecida: JOIN fixo de 3 níveis falha numa árvore de 7. A CTE recursiva usa dois blocos — <strong>caso base</strong> (raízes, id_pai NULL) e <strong>passo recursivo</strong> (filhos dos encontrados, nível somado) — unidos por UNION ALL até esgotar. O nível permite indentar e ordenar a saída.</p>
<pre>WITH RECURSIVE arvore AS (
  SELECT id, nome, id_pai, 1 AS nivel
  FROM categorias
  WHERE id_pai IS NULL

  UNION ALL

  SELECT c.id, c.nome, c.id_pai, a.nivel + 1
  FROM categorias c
  JOIN arvore a ON c.id_pai = a.id
)
SELECT * FROM arvore ORDER BY nivel, nome;</pre>
<p>Postgres e MySQL 8 usam WITH RECURSIVE; SQL Server, WITH direto. Trave a profundidade (nivel menor que 20): ciclo de dados não pode virar recursão infinita.</p>
<h2>Queries de analista que caem em entrevista</h2>
<p>Duas perguntas aparecem em toda entrevista de dados. <strong>Top N por grupo</strong>: 3 produtos mais caros por categoria — ROW_NUMBER particionado, filtrado fora (window não entra no WHERE da mesma query). <strong>Coorte de retenção</strong>: usuários pelo mês da primeira visita e quantos voltaram nos meses 1, 2, 3 — MIN(data) define a coorte, DATEDIFF de meses posiciona o acesso, COUNT DISTINCT condicionais contam.</p>
<pre>-- top 3 por categoria
SELECT * FROM (
  SELECT p.*,
         ROW_NUMBER() OVER (
           PARTITION BY categoria ORDER BY preco DESC
         ) AS rn
  FROM produtos p
) t
WHERE rn &lt;= 3;

-- coorte simplificada (PostgreSQL)
SELECT date_trunc('month', primeiro_acesso) AS coorte,
       COUNT(DISTINCT user_id) AS novos,
       COUNT(DISTINCT CASE WHEN mes_relativo = 1 THEN user_id END) AS ativos_m1,
       COUNT(DISTINCT CASE WHEN mes_relativo = 2 THEN user_id END) AS ativos_m2
FROM (
  SELECT user_id,
         MIN(data) OVER (PARTITION BY user_id) AS primeiro_acesso,
         (EXTRACT(YEAR FROM age(date_trunc('month', data),
                                date_trunc('month', MIN(data) OVER (PARTITION BY user_id))))
          * 12 + EXTRACT(MONTH FROM age(date_trunc('month', data),
                                date_trunc('month', MIN(data) OVER (PARTITION BY user_id)))))::int AS mes_relativo,
         data
  FROM acessos
) x
GROUP BY 1
ORDER BY 1;</pre>
<h2>Operações de conjunto e pivô condicional</h2>
<p><code>UNION</code> deduplica; <code>UNION ALL</code> mantém tudo e roda mais rápido — use ALL por padrão. <code>INTERSECT</code> é o comum aos dois ("compraram nas duas lojas"), <code>EXCEPT</code> é só do primeiro ("cadastrados que nunca compraram"). O pivô portável é agregação condicional com CASE dentro de SUM, uma coluna por valor, em qualquer banco.</p>
<pre>SELECT mes,
  SUM(CASE WHEN canal = 'web'  THEN receita ELSE 0 END) AS web,
  SUM(CASE WHEN canal = 'loja' THEN receita ELSE 0 END) AS loja
FROM vendas
GROUP BY mes;

-- quem comprou nas duas: INTERSECT
SELECT user_id FROM compras_web
INTERSECT
SELECT user_id FROM compras_loja;</pre>
<div class="tip">💡 Pratique sem instalar nada: pgexercises.com e SQLBolt rodam no navegador com bancos reais. Window functions mais CTEs bem escritas são o divisor entre "sei SQL básico" e "analista de dados sênior" em qualquer processo seletivo.</div>
<div class="tip">⚠ ROW_NUMBER, RANK e DENSE_RANK parecem iguais em empate — e a entrevista testa exatamente isso: RANK salta, DENSE não. Saiba declarar a diferença antes de escolher.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva relatório mensal com receita acumulada, média móvel de 3 meses e variação sobre o mês anterior usando LAG com NULLIF.</li>
<li>Resolva top 3 produtos por categoria com ROW_NUMBER e explique por que o filtro de rn não pode ficar no WHERE interno.</li>
<li>Monte coorte de retenção de 3 meses e identifique em quais meses a evasão é maior.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Window function agrega sem achatar: PARTITION BY, ORDER BY e ROWS BETWEEN.</li>
<li>RANK salta em empate, DENSE_RANK não, ROW_NUMBER força unicidade.</li>
<li>CTEs encadeadas transformam relatório em receita legível passo a passo.</li>
<li>CTE recursiva resolve hierarquias de profundidade desconhecida com caso base e UNION ALL.</li>
<li>Top N por grupo e coortes são as duas queries clássicas de entrevista.</li>
<li>Pivô portável é agregação condicional com CASE dentro de SUM.</li>
</ul>`,
'sqlx-2': `<p><strong>Nesta aula, você vai aprender como o banco executa suas queries com EXPLAIN ANALYZE, as regras de ouro de índices B-tree e compostos, os padrões lentos que derrubam produção e a arquitetura além do banco único.</strong></p>
<h2>Como o banco lê: full scan versus índice</h2>
<p>Sem índice, buscar um usuário por e-mail exige ler a tabela inteira linha por linha: o famoso <strong>full table scan</strong>, custo linear que em 10 milhões de linhas vira segundos (e depois minutos) por consulta. Um índice B-tree é uma árvore ordenada de chaves que permite busca binária: o banco salta direto para a página certa em poucas comparações, custo logarítmico. A ferramenta para enxergar o plano real é <code>EXPLAIN ANALYZE</code>, que mostra não só o plano estimado, mas o tempo real, as linhas retornadas e onde o custo mora. "Seq Scan em tabela grande" no plano é o diagnóstico visual de uma query doente. Analogia: full scan lê a biblioteca inteira; índice é o catálogo que leva direto à estante.</p>
<pre>EXPLAIN ANALYZE
SELECT id, nome, email
FROM usuarios
WHERE email = 'ana@empresa.com';

-- leia: tipo de scan, tempo real, linhas estimadas vs reais, buffers</pre>
<h2>Índices: regras de ouro e o preço</h2>
<p>Índice acelera leitura de colunas frequentes em WHERE, JOIN e ORDER BY, mas cobra em cada escrita: insert e update precisam manter a árvore atualizada. As regras práticas: <strong>índice composto</strong> respeita ordem — (a,b) serve para buscar só por a ou por a e b, mas não só por b; a coluna mais seletiva e mais usada em igualdade vem primeiro. <strong>UNIQUE</strong> entrega índice e integridade numa tacada. <strong>Índice parcial</strong> indexa só o subconjunto quente (WHERE ativo = true): menor, mais rápido, e todo índice é uma dívida que precisa se pagar em leituras. <strong>Índice de cobertura</strong> inclui as colunas do SELECT e evita voltar à tabela (index-only scan). Cardinalidade importa: indexar coluna booleana com dois valores quase nunca compensa isolada.</p>
<pre>-- composto: útil para (status) e para (status, criado_em)
CREATE INDEX idx_pedidos_status_data
  ON pedidos (status, criado_em DESC);

-- parcial: só linhas ativas ocupam o índice
CREATE INDEX idx_usuarios_ativos_email
  ON usuarios (email) WHERE ativo = true;

-- cobertura: SELECT id, nome nunca toca a tabela
CREATE INDEX idx_usuarios_email_nome
  ON usuarios (email) INCLUDE (nome);

CREATE UNIQUE INDEX idx_usuarios_email_unico
  ON usuarios (email);</pre>
<h2>As queries que matam produção</h2>
<p>Quatro anti-padrões respondem pela maioria dos incidentes de performance. <strong>SELECT estrela</strong> traz colunas que ninguém usa e impede index-only scan. <strong>LIKE '%texto'</strong> com curinga à esquerda não usa índice B-tree (a árvore ordena pelo começo da string) — solução é índice trigram no Postgres ou busca full-text dedicada. <strong>Função sobre a coluna no WHERE</strong> (DATE(criado_em) = hoje) desliga o índice; reescreva como faixa de valores. <strong>OFFSET gigante</strong> em paginação faz o banco ler e descartar milhões de linhas: troque por paginação por cursor (WHERE id maior que último_id). Some a isso o <strong>N+1 da aplicação</strong>: uma query para listar, N para buscar os filhos — resolva com JOIN ou batch.</p>
<pre>-- ERRADO: função na coluna desliga o índice
SELECT * FROM pedidos WHERE DATE(criado_em) = '2026-01-01';

-- CERTO: faixa, sargável, usa índice
SELECT id, total FROM pedidos
WHERE criado_em &gt;= '2026-01-01'
  AND criado_em &lt;  '2026-01-02';

-- ERRADO: OFFSET 1000000 lê e joga fora um milhão de linhas
-- CERTO: cursor/keyset pagination
SELECT id, total FROM pedidos
WHERE id &gt; 1042099
ORDER BY id
LIMIT 50;</pre>
<h2>Normalização versus desnormalização com medição</h2>
<p>A 3FN elimina redundância: cada fato mora num lugar só. Desnormalizar (contador de curtidas, pré-agregado) troca integridade por velocidade. Regra: <strong>somente com medição</strong>, quando a leitura domina e o EXPLAIN provou o JOIN como gargalo. No palpite, surgem duas fontes da verdade e divergência silenciosa.</p>
<h2>Arquitetura além do banco único</h2>
<p>Escalar tem camadas. <strong>Read replica</strong> absorve leituras (nunca o que acabou de escrever: há atraso). <strong>Particionamento</strong> divide tabela gigante por data ou região. <strong>Sharding</strong> distribui por chave — escala real, perdendo JOINs fáceis. <strong>Redis</strong> tira queries quentes do banco. <strong>Warehouse</strong> separado: relatório pesado nunca roda no OLTP. Ordem: índice, reescrita, cache, réplica, partição, sharding por último.</p>
<pre>-- particionamento por mês (PostgreSQL declarativo)
CREATE TABLE eventos (
  id bigint NOT NULL,
  criado_em timestamptz NOT NULL,
  payload jsonb
) PARTITION BY RANGE (criado_em);

CREATE TABLE eventos_2026_01
  PARTITION OF eventos
  FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');</pre>
<div class="tip">💡 Teste de sênior: "essa query está lenta, o que você faz?" Resposta certa, nesta ordem: EXPLAIN ANALYZE primeiro, índice segundo, reescrita por último. Quem otimiza no achismo cria índice errado e paga escrita para sempre.</div>
<div class="tip">⚠ Todo índice deixa INSERT e UPDATE mais lentos. Índice sem medição de benefício é dívida técnica com juros pagos em toda escrita da tabela.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Capture o plano de uma consulta lenta com EXPLAIN ANALYZE e identifique scan, tempo real e desvio de estimativa.</li>
<li>Reescreva uma query com DATE() no WHERE como faixa sargável e compare os planos antes e depois.</li>
<li>Converta paginação OFFSET em paginação por cursor e justifique para tabelas acima de um milhão de linhas.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Full scan é linear; índice B-tree é busca binária na árvore ordenada.</li>
<li>EXPLAIN ANALYZE revela scan, tempo real e divergências de estimativa.</li>
<li>Composto respeita ordem; parcial e de cobertura pagam só o que vale.</li>
<li>LIKE à esquerda, função na coluna e OFFSET gigante são anti-padrões clássicos.</li>
<li>Desnormalize somente com medição; 3FN é o padrão seguro.</li>
<li>Escale em camadas: índice, reescrita, cache, réplica, partição, sharding por último.</li>
</ul>`,
'nos-1': `<p><strong>Nesta aula, você vai aprender o modelo de documentos do MongoDB — JSON natural, schema flexível —, CRUD com operadores, aggregation pipeline passo a passo, índices e a decisão embed versus referência.</strong></p>
<h2>Documentos versus tabelas: o dado como na aplicação</h2>
<p>No SQL, um usuário com seus posts mora em tabelas separadas e exige JOIN para reconstruir o objeto que a aplicação usa. No MongoDB, o documento guarda o agregado inteiro: usuário com posts embutidos, etiquetas e datas, num único registro JSON-like. Isso espelha o objeto da aplicação e elimina o mapeamento objeto-relacional. A contrapartida é o <strong>schema flexível</strong>: documentos da mesma collection podem ter campos diferentes, o que acelera evolução sem migrações, mas sem governança vira caos em meses — campos com typo, tipos mistos para a mesma chave. A disciplina moderna é validar com JSON Schema na collection e versionar o formato. Analogia: tabela é formulário rígido; documento é prontuário narrativo — livre, mas exige disciplina.</p>
<pre>{
  _id: ObjectId("65f1c2a9b4e8d1234567abcd"),
  nome: "Rafael",
  email: "rafa@exemplo.com",
  endereco: { cidade: "Sao Paulo", uf: "SP" },
  posts: [
    { titulo: "Meu post", tags: ["dev", "carreira"], curtidas: 12 },
    { titulo: "Outro post", tags: ["vida"], curtidas: 3 }
  ],
  criadoEm: ISODate("2026-01-15T10:30:00Z")
}</pre>
<h2>CRUD com operadores</h2>
<p>Operadores com cifrão: <code>$gt</code>, <code>$in</code>, <code>$regex</code>, <code>$exists</code>, <code>$and</code>/<code>$or</code>. Updates: <code>$set</code> define, <code>$push</code> acrescenta em array, <code>$inc</code> incrementa atômico (contador seguro), <code>$unset</code> remove. $inc e $push são atômicos por documento, sem lock de aplicação. Projeção em <code>find</code> devolve só os campos pedidos — o "sem SELECT estrela" do NoSQL.</p>
<pre>const col = db.collection('usuarios');

await col.insertOne({ nome: 'Ana', idade: 30, papel: 'admin' });
const adultos = await col.find({ idade: { $gt: 18 } }).toArray();
await col.updateOne({ _id: id }, { $set: { idade: 31 } });
await col.updateOne({ email: 'ana@exemplo.com' }, { $inc: { curtidas: 1 } });
await col.updateOne({ _id: id }, { $push: { tags: 'novo' } });
await col.deleteMany({ idade: { $lt: 12 } });

// projeção: só nome e email voltam
await col.find({}, { projection: { nome: 1, email: 1, _id: 0 } }).toArray();</pre>
<h2>Aggregation pipeline: ETL dentro do banco</h2>
<p>O pipeline encadeia estágios como esteira: cada um recebe e devolve documentos. <code>$match</code> filtra (primeiro, sempre: com índice muda tudo), <code>$group</code> agrega ($sum, $avg, $first), <code>$sort</code>/<code>$limit</code> ordenam e cortam, <code>$lookup</code> junta outra collection (caro), <code>$unwind</code> explode arrays, <code>$project</code> remodela. Eficiência: filtre cedo, projete cedo, agrupe o mínimo.</p>
<pre>db.vendas.aggregate([
  { $match: { ano: 2026, status: 'pago' } },
  { $group: {
      _id: '$vendedor',
      total: { $sum: '$valor' },
      qtd: { $sum: 1 },
      ticketMedio: { $avg: '$valor' }
  } },
  { $sort: { total: -1 } },
  { $match: { qtd: { $gte: 5 } } },
  { $limit: 10 }
]);
// $match primeiro = menos documento atravessando a esteira</pre>
<h2>Índices e modelagem: embed ou referência</h2>
<p>Sem índice, sweep de collection é o full scan de sempre. Compound respeita ordem; em array vira multikey; "text" busca textual; TTL expira sessões sozinho. A decisão central: <strong>embed versus reference</strong>. Embuta o que é lido e muda junto, com dono único (endereço); referencie o grande e compartilhado (produto de milhões de pedidos). Modele pelo <strong>acesso</strong>, não pela teoria: embed excessivo gera documento gigante; referência excessiva, N+1 no cliente.</p>
<pre>db.usuarios.createIndex({ email: 1 }, { unique: true });
db.posts.createIndex({ tags: 1 });              // multikey: indexa cada tag
db.posts.createIndex({ titulo: 'text' });       // busca textual
db.sessoes.createIndex({ expiraEm: 1 }, { expireAfterSeconds: 0 }); // TTL

// embed: endereco vive e muda com o usuario (1 leitura)
// referencia: produtoId em pedidos (produto lido por milhoes)</pre>
<h2>Quando MongoDB NÃO é a escolha certa</h2>
<p>Domínios altamente relacionais — financeiro, estoque com consistência forte, relatórios analíticos pesados — pedem relacional com transações maduras e JOINs declarativos. O MongoDB moderno tem transações multi-documento, mas o custo operacional e de modelagem muda o veredito: se a pergunta do negócio é relacional ("produtos que fornecedores entregaram atrasados no trimestre"), o SQL responde em uma query e o documento exige pipeline com $lookup e cuidado. Saber quando não usar é tão parte do seniorato quanto dominar o pipeline.</p>
<div class="tip">💡 MongoDB Atlas free tier roda no navegador sem instalar nada: suba o cluster grátis, abra o Data Explorer e rode as queries desta aula hoje. Prática com dados reais fixa mais que leitura.</div>
<div class="tip">⚠ Schema flexível sem validador vira campo de produção inconsistente: idade como número num documento e texto em outro. Ative JSON Schema validation na collection desde o dia um.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Modele um usuário com endereços embutidos e pedidos por referência, justificando cada decisão pelo padrão de leitura.</li>
<li>Escreva pipeline de vendas do ano com match inicial, group por vendedor e sort por total.</li>
<li>Crie índice único de e-mail, índice multikey de tags e índice TTL de sessões; comprove com explain.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Documento espelha o objeto da aplicação; schema flexível exige validador.</li>
<li>Operadores cifrão fazem filtros, e $inc/$push são updates atômicos seguros.</li>
<li>Pipeline eficiente filtra cedo, projeta cedo e agrupa o mínimo.</li>
<li>Embed para dados que andam juntos; referência para o compartilhado e grande.</li>
<li>Índices multikey, únicos e TTL cobrem os casos NoSQL típicos.</li>
<li>Relacional pesado e analítico clássico continuam no SQL.</li>
</ul>`,
'nos-2': `<p><strong>Nesta aula, você vai aprender Redis em profundidade — estruturas, TTL e persistência —, padrões de cache e suas armadilhas, usos além de cache e a arquitetura polyglot persistence.</strong></p>
<h2>Redis: estruturas de dados em memória</h2>
<p>Redis é um servidor de estruturas de dados em memória, acessível por rede, com operações atômicas e latência de rede como principal custo. Cada tipo resolve uma família de problemas: <strong>String</strong> para chave-valor simples com TTL; <strong>Hash</strong> para objetos pequenos com campos; <strong>List</strong> para filas; <strong>Set</strong> para conjuntos únicos (online, tags); <strong>Sorted Set</strong> para ranking por score — leaderboard pronto com um comando; <strong>Stream</strong> para log de eventos com consumer groups. Tudo opera em microssegundos dentro do servidor: o teto prático é a rede, não o processador. Persistência é opcional e complementar: snapshot RDB periódico e log AOF contínuo — cache puro pode desligar ambos e aceitar perda em restart.</p>
<pre>SET sessao:abc123 "user=42" EX 3600          # string com TTL de 1h
HSET user:42 nome "Ana" email "ana@exemplo.com"
LPUSH fila:emails "tarefa-1"                 # fila simples
SADD online:users 42 43 44                   # conjunto único
SISMEMBER online:users 42                    # 1 = online
ZADD ranking 1500 "player1"                  # sorted set = placar
ZREVRANGE ranking 0 9 WITHSCORES             # top 10
INCR contador:visitas                        # atômico!</pre>
<h2>Cache-aside: o padrão que salva o banco</h2>
<p>O desenho clássico é cache-aside: a aplicação consulta o Redis; acerto responde em sub-milissegundo local; erro busca no banco primário, grava no cache com TTL e responde. Invalidação tem dois sabores: <strong>TTL</strong>, simples e tolerante a dado levemente velho; <strong>delete explícito na escrita</strong>, mais consistente: ao alterar o produto, apague a chave em vez de atualizá-la, e a próxima leitura repovoa com dado novo. A armadilha famosa é o <strong>thundering herd</strong>: chave quente expira e milhares de requisições simultâneas batem no banco ao mesmo tempo. Mitigações: TTL com jitter (cada chave expira num instante aleatório), lock distribuído para uma requisição reconstruir o valor, e stale-while-revalidate servindo o valor velho enquanto regenera.</p>
<pre># fluxo cache-aside (pseudo-código com Redis real)
valor = redis.get("produto:123")
if valor: return json(valor)                  # hit: ~0,5ms local

# miss: reconstruir 1x, demais esperam via lock curto
with redis.lock("lock:produto:123", timeout=5):
    valor = redis.get("produto:123")
    if not valor:
        valor = db.query("SELECT ... WHERE id = 123")
        redis.setex("produto:123", 300, json(valor))  # TTL 5min
return valor

# na escrita do produto: redis.delete("produto:123")</pre>
<h2>Usos além de cache: sessões, filas e tempo real</h2>
<p>Três usos aparecem em praticamente toda vaga de backend. <strong>Sessões</strong> fora do servidor web permitem escalar horizontalmente: qualquer instância lê o login do Redis central em vez de guardá-lo em memória local. <strong>Rate limiting</strong> usa INCR com expiração por janela — contador por IP que zera sozinho. <strong>Filas e pub/sub</strong> sustentam jobs assíncronos (BullMQ em Node, Celery em Python sobre Redis) e eventos em tempo real. Leaderboard com sorted set e presença com set mais TTL completam o kit. A regra de dimensionamento: Redis é RAM caríssima por gigabyte comparada a disco — use como camada quente, nunca como arquivo morto.</p>
<pre># rate limit: 100 requisições por minuto por IP
chave = "ratelimit:" + ip
atual = INCR chave
if atual == 1: EXPIRE chave 60
if atual &gt; 100: rejeitar com 429

# leaderboard (sorted set já criado na seção 1)
ZADD ranking 2350 "voce"
ZREVRANK ranking "voce"    # sua posição atual</pre>
<h2>Cache não é banco: evicção e limites</h2>
<p>Quando a memória acaba, o Redis evicta chaves conforme a política configurada (LRU é o padrão sensato para cache: sai o menos usado recentemente). Isso significa que dado em cache é por definição <strong>descartável</strong>: se a aplicação quebra porque a chave sumiu, o desenho está errado. Outros limites práticos: valores gigantes (strings de dezenas de megabytes) bloqueiam operações de todos; chave quente única concentra carga num slot; e persistência desabilitada significa cache frio após restart — aquecimento gradual necessário. Pensar cache como aceleração regenerável, nunca como fonte da verdade, evita a classe inteira de incidentes.</p>
<h2>Polyglot persistence: cada banco no seu papel</h2>
<p>Arquitetura polyglot é usar o armazenamento certo para cada tipo de dado em vez de forçar um banco para tudo. Núcleo transacional — usuários, pedidos, pagamentos — no PostgreSQL, com integridade referencial. Catálogo flexível de e-commerce no MongoDB. Cache, sessões, filas e ranking no Redis. Busca full-text complexa no Elasticsearch/OpenSearch. Analytics de bilhões de linhas no ClickHouse ou warehouse. O custo é operacional: mais sistemas para monitorar, backup e consistência entre eles vira responsabilidade da aplicação (outbox, eventos). Adote um banco novo quando o atual provar limite medido — polyglot por moda é complexidade sem retorno.</p>
<div class="tip">💡 Suba Redis local em um comando — docker run -p 6379:6379 redis — e pratique com redis-cli: crie ranking, sessão com TTL e rate limit. Cache, filas e rate limit são os três padrões de escala mais cobrados em entrevista de backend.</div>
<div class="tip">⚠ Nunca trate cache como fonte da verdade: evicção, restart e expiração vão apagar suas chaves. Se perder o Redis derruba o sistema, você desenhou um banco disfarçado de cache.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente cache-aside de produto com TTL e delete explícito na escrita, medindo hit e miss.</li>
<li>Monte rate limiter por IP com INCR e EXPIRE e teste o limite de 100 por minuto.</li>
<li>Crie leaderboard com sorted set e presença online com TTL; explique o papel de cada estrutura.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>String, Hash, List, Set, Sorted Set e Stream cobrem cache, fila e ranking.</li>
<li>Cache-aside: hit responde rápido; miss busca no banco e repovoa com TTL.</li>
<li>Invalidação por TTL ou delete na escrita; jitter e lock evitam thundering herd.</li>
<li>Sessões centralizadas e rate limiting INCR+EXPIRE são usos clássicos.</li>
<li>Evicção LRU torna cache descartável por definição.</li>
<li>Polyglot: cada dado no banco cujo modelo combina com seu acesso.</li>
</ul>`,
'ter-1': `<p><strong>Nesta aula, você vai aprender infraestrutura como código com Terraform: providers, recursos, o ciclo init/plan/apply e o state remoto com lock — a base de todo cloud engineer moderno.</strong></p>
<h2>IaC: infraestrutura versionada como código</h2>
<p>Infraestrutura como código descreve servidores, redes e bancos em arquivos texto versionados no Git, em vez de clicar em console. O ganho não é preguiça: é reprodutibilidade em PR revisável, ambiente recriado do zero em minutos para disaster recovery, e fim do clique acidental em produção. Terraform venceu a disputa de IaC porque é <strong>multi-cloud e declarativo</strong>: você declara o estado desejado ("uma instância t3.micro nesta região com estas tags") e a ferramenta calcula o caminho até ele, em AWS, Azure, GCP, Kubernetes, Cloudflare e mais de três mil providers. Analogia: console é cozinhar de memória todo dia; IaC é a receita escrita que qualquer pessoa executa igual.</p>
<h2>Providers, recursos e HCL</h2>
<p>A linguagem HCL descreve blocos: <code>terraform</code> com <code>required_providers</code> fixa versões (pinar versão é reproducibility: "5.0" flutuante hoje é surpresa amanhã), <code>provider</code> configura credenciais e região, <code>resource</code> declara um objeto real com tipo e nome local. Referências entre recursos usam a forma tipo.nome.atributo: <code>aws_instance.web.public_ip</code>. O primeiro apply baixa o provider, cria a instância e grava o mapeamento no state. Manter provider pinado em faixa compatível (<code>~&gt; 5.0</code> significa maior ou igual a 5.0 e menor que 6.0) equilibra segurança de patch com previsibilidade.</p>
<pre>terraform {
  required_version = "~&gt; 1.9"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~&gt; 5.0"
    }
  }
}

provider "aws" {
  region = var.regiao
}

resource "aws_instance" "web" {
  ami           = data.aws_ami.ubuntu.id
  instance_type = "t3.micro"

  tags = {
    Name        = "servidor-web"
    Ambiente    = var.ambiente
    ManagedBy   = "terraform"
  }
}</pre>
<h2>O ciclo de três comandos: init, plan, apply</h2>
<p><code>terraform init</code> baixa providers e módulos e prepara o backend. <code>terraform plan</code> é leitura obrigatória: mostra criações, alterações no lugar e destróis antes de qualquer mudança — nunca aplique sem ler o plano, é ali que mora o "replace em vez de update" que derruba serviço. <code>terraform apply</code> executa e pede confirmação digitada. <code>terraform destroy</code> apaga tudo que está no state. <code>terraform fmt</code> formata e <code>terraform validate</code> confere sintaxe: rode no CI antes do plan. O hábito profissional é plan em todo PR, apply só na main protegida (aula seguinte fecha esse ciclo).</p>
<pre>terraform fmt -check
terraform validate
terraform init
terraform plan -out=tfplan
terraform show tfplan      # leia ANTES de aplicar
terraform apply tfplan     # aplica exatamente o plano revisado</pre>
<h2>State: o arquivo da verdade (e do perigo)</h2>
<p>O <code>terraform.tfstate</code> mapeia código para recursos reais, guarda IDs e pode conter segredos em claro. Consequências diretas: <strong>nunca commite state no Git</strong>; em equipe, state local significa dois applies simultâneos disputando o mesmo arquivo — corrupção e recursos duplicados. A solução é <strong>backend remoto com lock</strong>: S3 com DynamoDB para lock na AWS, Terraform Cloud, GCS ou Azure Blob. Com lock, um segundo apply espera (ou falha) em vez de pisar no primeiro. State separado por ambiente é obrigatório: dev e prod jamais compartilham state, porque destroy em pasta errada com state certo ainda é desastre com endereço certo.</p>
<pre>terraform {
  backend "s3" {
    bucket         = "minha-empresa-terraform-state"
    key            = "prod/rede/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
  required_providers {
    aws = { source = "hashicorp/aws", version = "~&gt; 5.0" }
  }
}</pre>
<h2>Variáveis, tfvars, outputs e data sources</h2>
<p><code>variable</code> declara entrada tipada com default; <code>terraform.tfvars</code> (fora do Git) ou variáveis de ambiente <code>TF_VAR_nome</code> fornecem valores. Segredos reais moram em cofre (Vault), Parameter Store ou Secret Manager — nunca em texto no repositório. <code>output</code> expõe resultados (IP público, endpoint do banco) para consumo de outras stacks e pipelines. <code>data</code> sources leem recursos existentes sem gerenciá-los: a AMI Ubuntu mais recente, a zona hospedada, um VPC pré-existente. Essa separação entre "gerencio" e "leio" permite compor stacks de equipes diferentes sem acoplar estados.</p>
<pre>variable "regiao" {
  type    = string
  default = "us-east-1"
}

variable "ambiente" {
  type = string
  validation {
    condition     = contains(["dev", "staging", "prod"], var.ambiente)
    error_message = "Ambiente deve ser dev, staging ou prod."
  }
}

data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"]  # Canonical oficial
  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
}

output "ip_publico" {
  value = aws_instance.web.public_ip
}</pre>
<div class="tip">💡 Sem conta cloud, sem custo: use o provider Docker do Terraform para declarar containers localmente. O ciclo init/plan/apply e o state são idênticos — o conceito transfere 100% para AWS.</div>
<div class="tip">⚠ State no Git vaza segredos e quebra com edição simultânea. Backend remoto com lock não é refinamento: é pré-requisito para qualquer apply em equipe.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Declare uma instância com AMI via data source, tags por variável validada e output de IP; rode init, plan e leia o plano antes do apply.</li>
<li>Mova o state para backend S3 com DynamoDB de lock e prove que dois applies não correm juntos.</li>
<li>Extraia segredos para variáveis de ambiente TF_VAR e confirme que nenhum valor sensível está no repositório.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>IaC torna infra reprodutível, revisável e recuperável por replay do código.</li>
<li>Provider pinado mais resource declarativo compõem o HCL mínimo viável.</li>
<li>Plan antes de apply, sempre: o plano é a revisão do que vai mudar.</li>
<li>State guarda a verdade e segredos: remoto, com lock, fora do Git.</li>
<li>Variáveis tipadas, outputs e data sources compõem stacks sem acoplar.</li>
<li>Destroy com state certo em ambiente certo — endereço e arquivo importam.</li>
</ul>`,
'ter-2': `<p><strong>Nesta aula, você vai aprender módulos reutilizáveis, organização de ambientes, refatoração segura sem destruir recursos, drift detection e Terraform dentro do pipeline CI/CD.</strong></p>
<h2>Módulos: escrever infra uma vez, usar em todo lugar</h2>
<p>Copiar e colar blocos de VPC, EKS ou banco entre projetos é a receita para cinco cópias divergentes do mesmo erro. <strong>Módulo</strong> é um pacote de recursos com entradas (variáveis) e saídas (outputs): você escreve a VPC uma vez, com CIDR, sub-redes e NAT parametrizáveis, e cada projeto chama com seus valores. O registry público mantém módulos auditados da AWS para VPC, EKS e RDS prontos para pinar por versão. Módulo bem desenhado tem contrato pequeno: poucas variáveis obrigatórias, defaults sensatos, outputs estáveis. Analogia de software: é a sua biblioteca interna — refatorar o módulo conserta todos os consumidores de uma vez (e quebra todos de uma vez, se a interface mudar).</p>
<pre>module "vpc" {
  source  = "./modules/vpc"
  cidr    = "10.0.0.0/16"
  regiao  = var.regiao
  tags    = { Ambiente = var.ambiente }
}

module "eks" {
  source          = "terraform-aws-modules/eks/aws"
  version         = "20.0.0"
  cluster_name    = "producao"
  cluster_version = "1.30"
  vpc_id          = module.vpc.vpc_id
  subnet_ids      = module.vpc.subnets_privadas
}</pre>
<h2>Ambientes sem perigo: um state por ambiente</h2>
<p>A estrutura profissional separa ambientes por diretório: <code>envs/dev</code>, <code>envs/staging</code>, <code>envs/prod</code>, cada um com seu main, seu tfvars e <strong>seu state remoto próprio</strong>. Workspaces (<code>terraform workspace select prod</code>) são atalho aceitável em time pequeno, mas diretórios com backend distinto tornam o erro de target impossível por construção. Regra absoluta: <strong>prod apply nunca compete com dev</strong>, e destroy em prod exige duas pessoas e janela combinada. O tfvars de produção nunca mora no laptop do dev: variáveis sensíveis vêm do pipeline ou do cofre.</p>
<pre>infra/
  modules/
    vpc/
    banco/
  envs/
    dev/      main.tf  backend.tf  terraform.tfvars
    staging/  main.tf  backend.tf  terraform.tfvars
    prod/     main.tf  backend.tf  (segredos: pipeline/cofre)</pre>
<h2>Refatoração segura: moved blocks e state mv</h2>
<p>Renomear um recurso no código sem o Terraform saber faz o plano propor "destruir o antigo, criar o novo" — para um banco, isso é perda de dados com cerimônia. Três ferramentas evitam o desastre. <strong>Moved blocks</strong> declaram "recurso antigo agora chama assim" e o apply apenas anota no state, sem tocar na infra. <code>terraform state mv</code> faz o mesmo manualmente para legados. <strong>Import blocks</strong> trazem recurso criado no console para o código: declarado o bloco e o ID, o próximo plan vira "nada a fazer". A disciplina acompanha: plan sempre antes, <code>-target</code> só em emergência (apply parcial deixa o grafo inconsistente), e nunca destroy em prod sem revisão dupla.</p>
<pre>moved {
  from = aws_instance.web_antigo
  to   = aws_instance.web
}

import {
  to = aws_s3_bucket.logs
  id = "meu-bucket-de-logs-existente"
}

# fluxo de renomeação segura:
# 1. adiciona o bloco moved
# 2. terraform plan  -&gt; deve mostrar APENAS "moved", zero destroy
# 3. terraform apply</pre>
<h2>Drift: quando a realidade sai do código</h2>
<p>Drift é a divergência entre state e realidade: alguém abriu porta no console, aumentou instância na mão, ou um script legado mexeu por fora. O state não sabe de nada disso — até o próximo plan, que reconcilia e propõe desfazer o desvio (ou adotá-lo importando). A prática madura é <strong>detecção agendada</strong>: plan diário no pipeline que falha se houver drift fora de uma allowlist conhecida. Drift não tratado vira o clássico "funciona, mas ninguém sabe por quê" — e, pior, um apply meses depois desfaz silenciosamente a correção manual que salvou um incidente.</p>
<h2>Terraform no CI/CD</h2>
<p>O desenho padrão tem três momentos. No <strong>PR</strong>, plan automático comenta o diff no pull request: revisor aprova plano, não intenção. No <strong>merge para main</strong>, apply com aprovação manual ou ambiente protegido do GitHub Actions. <strong>Agendado</strong>, plan de drift noturno acusa desvio. Actions oficiais (<code>hashicorp/setup-terraform</code>) cuidam da instalação; credenciais cloud moram em OIDC federado (sem chave estática de longa vida) ou secrets de ambiente protegido. Separação de poderes: quem escreve não aprova o próprio apply em prod.</p>
<pre>name: terraform
on:
  pull_request:
    paths: ["infra/**"]
  push:
    branches: [main]
jobs:
  plan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3
      - run: terraform init
      - run: terraform plan -no-color
  apply:
    if: github.event_name == 'push'
    environment: producao       # aprovação manual aqui
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3
      - run: terraform init
      - run: terraform apply -auto-approve</pre>
<h2>O que Terraform não faz (honestidade de escopo)</h2>
<p>Terraform provisiona: cria o servidor, a rede e o banco. Ele <strong>não configura</strong> o que roda dentro da VM (use Ansible ou cloud-init), <strong>não entrega aplicação</strong> (CD com ArgoCD ou Actions), e <strong>não guarda segredo dinâmico</strong> (Vault faz melhor). Confundir provisionamento com configuração gera Terraformfiles de milhares de linhas com null_resource de SSH — o sintoma está no nome: resource nulo fazendo trabalho que não é dele. Stack madura combina as três ferramentas, cada uma na sua camada.</p>
<div class="tip">💡 A certificação HashiCorp Terraform Associate tem o melhor custo-benefício de infra: duas a quatro semanas de estudo e conversa salarial diferente. Combine com o curso de DevOps da Academy para a stack completa.</div>
<div class="tip">⚠ Renomear recurso sem moved/import sugere destroy+create. Se o plan mostra destroy de banco ou cluster, pare: o problema é mapeamento de state, não a infra.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Extraia a VPC para módulo local com variáveis de CIDR e tags; consuma em dev e staging.</li>
<li>Renomeie um recurso usando moved block e prove com plan que nenhum destroy é proposto.</li>
<li>Adicione job de plan em PR comentando o diff e job agendado de drift detection.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Módulo é biblioteca de infra: contrato pequeno, versão pinada, outputs estáveis.</li>
<li>Ambiente certo, state certo, tfvars certo — prod isolado por construção.</li>
<li>Moved e import blocks refatoram sem destruir recurso real.</li>
<li>Drift é desvio console versus código; plan agendado o denuncia.</li>
<li>PR gera plan comentado; merge protegido gera apply aprovado.</li>
<li>Terraform provisiona; Ansible configura; CD entrega.</li>
</ul>`,
'lin-1': `<p><strong>Nesta aula, você vai aprender administração Linux de verdade: processos e sinais, systemd com serviços próprios, journalctl, usuários, permissões e agendamento com cron e timers.</strong></p>
<h2>Por que Linux roda o mundo</h2>
<p>Linux é gratuito, com uptime medido em anos, multiusuário e scriptável. Mais de 90% da nuvem, a internet de servidores e o Android (kernel Linux) dependem dele. O admin não é o "cara do terminal": é quem garante que serviço crítico sobreviva a reboot, disco cheio e invasão. Esta aula vai de processos a units systemd.</p>
<h2>Processos: ps, top, sinais e sessões persistentes</h2>
<p>Processo é programa em execução, identificado por PID, dono (UID), CPU e memória. <code>ps aux</code> fotografa todos; <code>top</code> e <code>htop</code> monitoram ao vivo (htop é o painel que você vai abrir primeiro). <strong>Sinais</strong> são mensagens ao processo: SIGTERM (15) pede encerramento educado, SIGKILL (9) é o machado sem cleanup — último recurso, porque mata sem salvar estado. <code>nice</code> e <code>renice</code> ajustam prioridade de CPU. No shell, <code>jobs</code>, <code>bg</code> e <code>fg</code> gerenciam o que você suspendeu; <code>nohup comando &amp;</code> sobrevive ao fechamento do terminal; <code>tmux</code> mantém sessões persistentes em servidor — a habilidade que separa "rodei na mão" de "operei de verdade".</p>
<pre>ps aux --sort=-%mem | head -20     # maiores consumidores de RAM
htop                               # monitor interativo (F9 mata, F6 ordena)
kill 1234                          # SIGTERM educado primeiro
kill -9 1234                       # SIGKILL: só se o termo ignorou

nice -n 10 ./relatorio-pesado.sh   # prioridade menor (não incomoda)
nohup ./worker.sh &gt; worker.log 2&gt;&amp;1 &amp;
tmux new -s deploy                 # sessão que sobrevive ao logout
tmux attach -t deploy</pre>
<h2>systemd: o init que gerencia serviços</h2>
<p>Systemd é o processo 1 de quase toda distribuição moderna: sobe serviços em paralelo respeitando dependências, reinicia o que caiu, coleta logs centralizados e aplica limites de recurso. Unidades <code>.service</code> têm três seções: [Unit] descrição e dependências (After=rede), [Service] o comando (ExecStart), usuário e política de restart, [Install] quando entra no boot. <code>systemctl enable</code> liga no boot; <code>start/stop/restart</code> controlam agora; <code>status</code> mostra saúde e últimos logs. Serviço rodando como root sem necessidade é falha de segurança desenhada: declare <code>User=</code> de aplicação dedicado.</p>
<pre># /etc/systemd/system/meuapp.service
[Unit]
Description=Minha Aplicacao Node
After=network.target

[Service]
Type=simple
User=appuser
WorkingDirectory=/opt/app
ExecStart=/usr/bin/node /opt/app/index.js
Restart=always
RestartSec=3
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target

# ativar:
systemctl daemon-reload
systemctl enable --now meuapp
systemctl status meuapp</pre>
<h2>journalctl: logs de sistema num só lugar</h2>
<p>O journal substitui a caça manual em /var/log: filtre por unidade, janela de tempo e severidade. <code>journalctl -u nginx -f</code> acompanha um serviço; <code>--since "1 hour ago"</code> recorta a janela do incidente; <code>-p err</code> só erros; <code>-k</code> mostra o kernel (Discos, OOM killer mora ali). Em incidente, journalctl é a primeira testemunha chamada — e frequentemente a última necessária.</p>
<pre>journalctl -u meuapp -f                 # seguir ao vivo
journalctl -u meuapp --since "2 hours ago" -p warning
journalctl -b -1 -p err                 # boot anterior, só erros
journalctl -k | grep -i "out of memory" # OOM: quem o kernel matou</pre>
<h2>Usuários, grupos e permissões</h2>
<p>Permissão é matriz dono/grupo/outros × ler/escrever/executar (755, 644, 600). <code>useradd -m -s /bin/bash dev</code> cria usuário; <code>usermod -aG sudo dev</code> promove. ACLs (<code>setfacl</code>) estendem quando um quarto dono é preciso. Sudoers se edita <strong>sempre</strong> com <code>visudo</code> (ele valida sintaxe): à mão, um erro tranca você fora do sudo. Guia: cada serviço, seu usuário, mínimo privilégio.</p>
<pre>useradd -m -s /bin/bash dev
passwd dev
usermod -aG sudo,dev dev

chmod 750 /opt/app            # dono rwx, grupo rx, outros nada
chmod 600 /opt/app/.env       # segredos: só o dono lê
chown -R appuser:appuser /opt/app
ls -l /opt/app                # confira antes de liberar

sudo visudo                   # valide SEMPRE por aqui</pre>
<h2>Agendamento: cron, at e systemd timers</h2>
<p>Cron é a agenda do sistema: cinco campos minuto, hora, dia do mês, mês, dia da semana. <code>crontab -e</code> edita o seu; cada usuário tem a sua. Para tarefas de sistema, prefira <strong>systemd timers</strong>: têm log no journal, dependência de rede declarada e atraso aleatório (distribui carga). <code>at</code> agenda execução única. Erro clássico do cron que "não roda": PATH mínimo do cron não enxerga <code>node</code> nem <code>python</code> — use caminhos absolutos e redirecione saída para arquivo de log, cron sem log é tarefa fantasma.</p>
<pre># crontab -e do usuario de backup
0 2 * * * /usr/local/bin/backup.sh &gt;&gt; /var/log/backup.log 2&gt;&amp;1
*/5 * * * * /opt/app/bin/healthcheck.sh

# timer systemd equivalente (mais moderno):
# meu-backup.timer: OnCalendar=daily, RandomizedDelaySec=1h
# meu-backup.service: ExecStart=/usr/local/bin/backup.sh</pre>
<div class="tip">💡 Monte uma VM Ubuntu Server (ou WSL2) e execute tudo desta aula nela: usuário sem root, serviço systemd próprio, cron de backup com log. Administração se aprende com as mãos no sistema, não decorando comando.</div>
<div class="tip">⚠ SIGKILL (kill -9) não dá chance de salvar arquivo nem liberar banco: use TERM primeiro, KILL só quando o processo ignora o pedido educado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie usuário de aplicação sem privilégio sudo e publique seu app como serviço systemd com Restart=always.</li>
<li>Investigue um crash induzido só com journalctl: unidade, janela de tempo e severidade err.</li>
<li>Agende backup diário às 2h com timer systemd e log no journal; prove a execução.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>PID, sinais e prioridade governam processos; tmux/nohup sobrevivem ao logout.</li>
<li>systemd sobe, reinicia e registra serviços por unidades declarativas.</li>
<li>journalctl filtra por unidade, tempo e severidade — primeira testemunha do incidente.</li>
<li>Permissões dono/grupo/outros mais ACLs aplicam mínimo privilégio.</li>
<li>visudo valida sudoers; edição manual causa lockout.</li>
<li>Cron agenda; timers systemd são o padrão moderno com log embutido.</li>
</ul>`,
'lin-2': `<p><strong>Nesta aula, você vai aprender rede, firewall e SSH hardened em Linux, a checklist de segurança em camadas e o método sistemático de troubleshooting de servidor.</strong></p>
<h2>Rede no Linux: ip, ss e DNS</h2>
<p>Três comandos respondem quase toda pergunta de rede. <code>ip a</code> lista interfaces e endereços; <code>ip r</code> mostra rotas e gateway padrão; <code>ss -tulpn</code> lista portas escutando, com processo — substitui o antigo netstat. DNS se consulta com <code>dig</code> (resposta crua) ou <code>dig +short</code> (só o valor). Para o caminho até um destino, <code>ping</code> testa alcance, <code>curl -v</code> testa HTTP de verdade (headers, TLS, status) e <code>mtr</code> mostra onde no caminho o pacote morre. A ordem de diagnóstico amadurece com o tempo: interface tem IP? rota existe? porta escuta? DNS resolve? só então a aplicação.</p>
<pre>ip -br a                     # interfaces resumidas
ip r                         # gateway padrão
ss -tulpn                    # quem escuta o quê (root vê o PID)
dig +short exemplo.com       # DNS em uma linha
curl -I https://exemplo.com  # headers HTTP sem baixar o corpo
mtr exemplo.com              # onde o caminho quebra</pre>
<h2>Firewall: ufw, firewalld e nftables</h2>
<p>Firewall de host é a última linha antes do serviço. No Ubuntu, <code>ufw</code> simplifica: política padrão negar entrada, permitir saída, abrir portas nomeadas. No mundo RHEL/Rocky, <code>firewalld</code> com zones (public, internal) por interface. Por baixo de ambos: <code>nftables</code>, o framework moderno que substitui iptables. A sequência segura importa mais que o comando: <strong>abra o SSH antes de ativar</strong>, e rode com sessão aberta em backup até confirmar acesso pela nova porta. Firewall sem SSH liberado é o lockout clássico do primeiro dia de admin.</p>
<pre>ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp             # SSH primeiro, sempre
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow from 203.0.113.10 to any port 22 proto tcp  # SSH só do meu IP
ufw enable
ufw status numbered
nft list ruleset             # conferindo por baixo do ufw</pre>
<h2>SSH hardened: fechar a porta dos fundos</h2>
<p>O ataque número um a servidor exposto é credential stuffing: milhões de tentativas de senha contra a porta 22. A defesa em camadas: <strong>só chave pública</strong> (PasswordAuthentication no), <strong>sem root direto</strong> (PermitRootLogin no, sudo sobe quando precisa), <strong>fail2ban</strong> bane IP após N falhas, e trocar a porta para 2222 apenas obscurece bot preguiçoso — defesa bônus, nunca substituta do resto. Limite também tentativas por conexão (MaxAuthTries 3) e valide a config com <code>sshd -t</code> antes do restart, com sessão aberta de resgate.</p>
<pre># /etc/ssh/sshd_config (trecho endurecido)
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
Port 2222
MaxAuthTries 3
AllowUsers dev deploy

sudo sshd -t                 # testa antes de aplicar
sudo systemctl restart ssh
# fail2ban: bantime apos falhas repetidas
sudo apt install -y fail2ban
sudo systemctl enable --now fail2ban</pre>
<h2>Checklist de segurança em camadas</h2>
<p>Servidor seguro é soma de camadas pequenas: <strong>updates automáticos</strong> de segurança (unattended-upgrades), <strong>mínimo de serviços</strong> (o que não usa, desabilita), <strong>app sem root</strong> (usuário dedicado, arquivo 600), <strong>backup 3-2-1 testado</strong> com restore drill — backup não testado é esperança arquivada —, <strong>auditoria</strong> com auditd registrando quem fez o quê, e <strong>monitoramento</strong> (node_exporter com Grafana ou Netdata) para ver CPU, RAM e disco antes do usuário reclamar. Nenhuma camada sozinha basta; a pilha inteira é o que separa servidor de alvo fácil.</p>
<pre># inventário rápido de exposição
systemctl list-units --type=service --state=running
ss -tulpn                      # tudo escutando aqui?
dpkg -l | grep -i security     # pacotes de segurança instalados
ls -la /opt/app/.env           # segredo com 600?
# restore drill: monte o backup de ontem numa VM saparada e abra o app</pre>
<h2>Troubleshooting sistemático: o método em sete passos</h2>
<p>Serviço não responde vira caos sem método. A sequência que resolve nove em cada dez incidentes: <strong>1</strong> systemctl status diz se roda e os últimos erros; <strong>2</strong> journalctl da unidade conta a história; <strong>3</strong> ss prova se a porta escuta e em qual IP; <strong>4</strong> curl em localhost isola "app morta" de "rede bloqueando"; <strong>5</strong> firewall confere; <strong>6</strong> recursos: <code>free -h</code>, <code>df -h</code>, top para RAM, disco e CPU; <strong>7</strong> rede externa: ping ao gateway, dig no DNS. A causa número um de falha misteriosa é <strong>disco cheio</strong> por log esquecido: <code>df -h</code> depois <code>du -sh /*</code> encontra o culpado em segundos.</p>
<pre># disco cheio: o diagnóstico de 30 segundos
df -h
du -sh /var/log/* | sort -h | tail
journalctl --disk-usage
sudo journalctl --vacuum-time=7d   # mantém 7 dias, libera o resto

# app morta ou rede bloqueando?
curl -v http://127.0.0.1:3000/health
ss -tlnp | grep 3000</pre>
<div class="tip">💡 O método acima mais a disciplina de documentar cada incidente transformam você na pessoa que resolve servidor. Admin Linux é a fundação de DevOps, SRE e segurança — dominar o básico elimina metade dos sustos dessas áreas.</div>
<div class="tip">⚠ Ativar firewall sem liberar o SSH primeiro tranca você para fora. Abra a porta, confirme por nova sessão, só então feche o resto — nessa ordem, sempre.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Endureça um servidor de laboratório: chave-only, sem root, fail2ban e ufw com SSH liberado.</li>
<li>Simule disco cheio com arquivo grande e ache o culpado usando apenas df, du e journalctl.</li>
<li>Execute o método de sete passos num serviço parado de propósito e documente cada camada testada.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>ip, ss e dig respondem interface, porta e DNS em segundos.</li>
<li>Firewall em ordem segura: SSH aberto antes de ativar.</li>
<li>SSH hardened é chave-only, sem root e com fail2ban.</li>
<li>Segurança é pilha: updates, mínimo de serviços, auditoria e backup testado.</li>
<li>Troubleshooting segue camadas: serviço, log, porta, local, firewall, recurso, rede.</li>
<li>Disco cheio por log antigo é a causa número um de falha misteriosa.</li>
</ul>`,
'dso-1': `<p><strong>Nesta aula, você vai aprender DevSecOps e o shift-left na prática: SAST, DAST, SCA e secrets scanning, um pipeline completo em GitHub Actions e threat modeling com STRIDE.</strong></p>
<h2>DevSecOps: segurança onde o código nasce</h2>
<p>DevSecOps é a prática de embutir segurança no fluxo de desenvolvimento, não numa auditoria de fim de trimestre. O princípio econômico é brutal: vulnerabilidade encontrada no código custa a correção de uma linha; encontrada em produção custa incidente, notificação LGPD, reputação e multa. <strong>Shift-left</strong> é mover a detecção para a esquerda do ciclo — commit, PR, build — onde o autor ainda tem o contexto fresco. Isso não significa o time de segurança sumir: significa que segurança vira gates automáticos e educação contínua, não gargalo humano de aprovação. Analogia de engenharia: freio se projeta no carro, não se instala no penhasco.</p>
<h2>As quatro famílias de ferramentas do pipeline</h2>
<p><strong>SAST</strong> (estático) lê o código sem executar e caça padrões como SQL injection, XSS e segredo hardcoded — Semgrep, SonarQube, CodeQL. <strong>DAST</strong> (dinâmico) ataca a aplicação rodando em staging, como um pentester automatizado — OWASP ZAP, Nuclei. <strong>SCA</strong> (análise de composição) inventaria dependências e cruza com bases de CVE: é onde mora a maioria dos breaches modernos, porque seu código é 10% e suas libs são 90%. <strong>Secrets scanning</strong> caça chave e senha commitada por acidente, o incidente clássico de uma sexta à tarde. Cada família enxerga uma classe diferente: SAST não roda o app, DAST não lê o código, SCA não conhece sua regra de negócio.</p>
<pre># mapa rápido: o que cada ferramenta enxerga
SAST    Semgrep/CodeQL      -> SQLi, XSS, segredo no fonte (pre-merge)
SCA     Trivy/Dependabot    -> CVE em dependencia (pre-merge + agendado)
Secrets gitleaks/trufflehog -> chave commitada (pre-commit + historico)
DAST    ZAP baseline/Nuclei -> app rodando em staging (pos-deploy)
IaC     tfsec/Checkov       -> S3 publico, SG aberto (no plan do Terraform)</pre>
<h2>Pipeline de exemplo em GitHub Actions</h2>
<p>Um pipeline DevSecOps mínimo encadeia as quatro famílias antes do deploy: secrets scan no push, SAST no PR, SCA de código e imagem, DAST em staging após o deploy. Gates bloqueiam apenas o crítico confirmado — vulnerabilidade alta com exploração conhecida barra o merge; ruído médio vira issue rastreada, porque pipeline que trava tudo por ruído é pipeline que o time desliga. Resultado do scan vai como artefato e comentário no PR: o autor vê o problema sem sair da revisão.</p>
<pre>name: devsecops
on: [pull_request, push]
jobs:
  segredo:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: gitleaks/gitleaks-action@v2

  sast:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: semgrep/semgrep-action@v1
        with:
          config: auto

  deps-e-imagem:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: trivy fs --severity HIGH,CRITICAL .
      - run: docker build -t minha-app .
      - run: trivy image --severity HIGH,CRITICAL minha-app</pre>
<h2>Cultura: três princípios que fazem o pipeline funcionar</h2>
<ol>
<li><strong>Responsabilidade compartilhada:</strong> dev escreve teste de segurança junto do teste funcional; segurança ensina dev em sessões curtas, não em memorando.</li>
<li><strong>Gates automáticos, não bloqueio humano:</strong> crítico confirmado deixa o build vermelho sozinho; revisão manual de segurança só para design novo e dado sensível.</li>
<li><strong>Feed-forward:</strong> cada incidente vira regra automatizada nova — a classe daquela vulnerabilidade não entra de novo nem por acidente.</li>
</ol>
<p>Sem essa cultura, ferramenta vira teatro: scan roda, relatório acumula, e o único resultado é uma planilha de CVEs sem dono. O pipeline é 20% do trabalho; dono, prazo e severidade tratados são os outros 80%.</p>
<h2>Threat modeling: pensar como atacante antes de codar</h2>
<p>Threat modeling é desenhar o fluxo de dados da feature e perguntar, por componente, o que pode dar errado — antes da primeira linha. O acrônimo <strong>STRIDE</strong> guia a pergunta: <strong>S</strong>poofing (alguém se passando por outro), <strong>T</strong>ampering (dado alterado no caminho), <strong>R</strong>epudiation (negar ter feito), <strong>I</strong>nformation disclosure (vazar), <strong>D</strong>enial of service (derrubar), <strong>E</strong>levation (privilégio indevido). Para cada ameaça viável você mitiga, transfere ou aceita por escrito. Ferramentas gratuitas: OWASP Threat Dragon e Microsoft Threat Modeling Tool. Trinta minutos de STRIDE numa feature de pagamento economizam o incidente inteiro.</p>
<pre># exemplo STRIDE em login com MFA
Ativo: endpoint /login + cofre de senhas
S: credential stuffing    -&gt; MFA + rate limit + breached-password check
T: token alterado        -&gt; assinatura HMAC/JWT verificada no servidor
R: "nao fui eu"          -&gt; log imutavel de tentativas e sucessos
I: stack trace vazando    -&gt; erro generico ao cliente, detalhe so no log
D: flood no login        -&gt; rate limit por IP + conta
E: admin via parametro    -&gt; papel decidido no servidor, nunca no cliente</pre>
<div class="tip">💡 Comece pequeno e real: gitleaks no repositório (cinco minutos) mais Dependabot ligado (um clique). Depois Semgrep no PR. Segurança incremental funcionando bate segurança total que nunca chega.</div>
<div class="tip">⚠ Segredo commitado não se resolve com delete: está no histórico Git para sempre. Rotacione a credencial imediatamente e trate como vazada.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Adicione gitleaks e Dependabot a um repositório existente e corrija o primeiro achado real.</li>
<li>Monte a job de SAST com Semgrep em PR e configure bloqueio apenas para achados críticos.</li>
<li>Faça STRIDE de uma feature de login com MFA e documente mitigação ou aceite explícito por ameaça.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Shift-left troca custo de incidente por custo de linha corrigida no PR.</li>
<li>SAST lê código, DAST ataca rodando, SCA inventaria dependências, secrets caça vazamento.</li>
<li>Gate bloqueia crítico confirmado; ruído vira issue com dono e prazo.</li>
<li>Cultura fecha o ciclo: responsabilidade de todos e feed-forward de incidentes.</li>
<li>STRIDE estrutura a pergunta "o que pode dar errado" por componente.</li>
<li>Segredo commitado se rotaciona, nunca apenas se apaga.</li>
</ul>`,
'dso-2': `<p><strong>Nesta aula, você vai aprender segurança de supply chain com SBOM e assinatura, hardening de containers e Kubernetes, resposta a incidentes passo a passo e o mapa de compliance que paga salário.</strong></p>
<h2>Supply chain: o ataque que entra pela dependência</h2>
<p>SolarWinds, xz-utils (backdoor em lib de compressão presente no Linux), event-stream e ua-parser-js contam a mesma história: o atacante não quebra seu código, ele envenena algo que você instala confiando. A defesa moderna tem camadas. <strong>Lockfiles commitados</strong> pinam a árvore exata (package-lock.json, go.sum, poetry.lock) e <code>npm ci</code> instala só aquilo, com verificação de integridade. <strong>Pin de imagem por digest</strong> impede troca silenciosa da base. <strong>SBOM</strong> (Software Bill of Materials, padrão CycloneDX gerado por Syft) é o inventário do que você embarcou — sem SBOM, na pergunta "você usa a lib X vulnerável?", a resposta honesta é "não sei". <strong>Assinatura com cosign/Sigstore</strong> prova que a imagem saiu do seu pipeline, e o runtime pode exigir assinatura válida.</p>
<pre># gerar SBOM e assinar a imagem (pipeline)
syft packages minha-app --output cyclonedx-json &gt; sbom.json
cosign sign --key cosign.key minha-imagem:1.0.0
cosign verify --key cosign.pub minha-imagem:1.0.0

# lockfile é contrato: instale exatamente a árvore travada
npm ci               # falha se lockfile divergir do package.json
pip-compile          # gera requirements com hashes pinados</pre>
<h2>Segurança de containers: do Dockerfile ao runtime</h2>
<p>Container seguro nasce no Dockerfile: base mínima (distroless/alpine), usuário não-root, COPY só do necessário com .dockerignore levando embora .git e segredos, e sistema de arquivos read-only em runtime quando possível. No build, Trivy/Grype varrem CVEs da imagem. Em runtime, <code>seccomp</code> e AppArmor restringem chamadas de sistema, e em multi-tenant sério, gVisor/Kata adicionam sandbox por container. No Kubernetes, <code>PodSecurityStandards</code> proíbem runAsRoot e privilégio, e <code>NetworkPolicy</code> com deny-all padrão garante que pod só fala com quem foi explicitamente liberado — o equivalente de rede ao mínimo privilégio.</p>
<pre>FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY src ./src
USER node                      # nunca root em runtime
EXPOSE 8080
CMD ["node", "src/index.js"]

# Kubernetes: pod sem root e sem privilégio
securityContext:
  runAsNonRoot: true
  runAsUser: 1000
  allowPrivilegeEscalation: false
  capabilities:
    drop: ["ALL"]</pre>
<h2>Resposta a incidentes: os cinco movimentos</h2>
<p>Quando algo entra, improviso custa evidência. A sequência profissional: <strong>1 Conter</strong> isolando o host da rede sem desligar (memória RAM é evidência volátil) e revogando credenciais expostas — chave vazada se rotaciona na hora. <strong>2 Comunicar</strong>: LGPD exige aviso à ANPD e aos afetados em prazo razoável quando há risco; contrato com cliente pode exigir horas, não dias. <strong>3 Investigar</strong>: logs centralizados, imagem forense, indicadores de comprometimento (hashes, IPs, domínios) caçando persistência. <strong>4 Erradicar</strong>: patch da causa, rotação de tudo, reconstrução do zero a partir de imagem limpa — limpar filesystem comprometido é teatro. <strong>5 Post-mortem blameless</strong>: como o processo permitiu, e cada lição vira uma automação (regra de pipeline, alerta, runbook).</p>
<pre># contenção imediata (ordem importa)
# 1. isolar host (manter ligado para forense)
# 2. revogar chaves/sessoes suspeitas
aws ec2 isolate-instance i-0123exemplo 2&gt;/dev/null || echo "isolar no console/SG"
# 3. snapshot do disco para análise posterior
# 4. coletar journalctl/logs antes de qualquer limpeza
journalctl --since "1 hour ago" &gt; /tmp/incidente-$(date +%F).log</pre>
<h2>Compliance que abre porta (e salário)</h2>
<p>Conformidade não é burocracia decorativa: é o que enterprise exige antes de assinar. <strong>LGPD</strong> governa dados pessoais no Brasil — base legal, direitos do titular, DPO, relatório de impacto (RIPD) e notificação de incidente. <strong>ISO 27001</strong> certifica o sistema de gestão de segurança que habilita vender para grandes empresas. <strong>SOC 2</strong> é o relatório de confiança para SaaS que vende aos EUA. <strong>PCI-DSS</strong> rege quem processa cartão. Profissional que entrega DevSecOps com essas molduras em mente alcança faixas seniores de R$ 15 a 35 mil — porque ele destrava venda, não só fecha porta.</p>
<div class="tip">💡 Trilha de certificação com retorno medido: CompTIA Security+ (base), OSCP (ataque hands-on), CISSP (gestão sênior), e prática gratuita contínua em TryHackMe, HackTheBox e PortSwigger Academy. Portfólio de labs mais um reconhecimento em hall of fame vale mais que selo no LinkedIn.</div>
<div class="tip">⚠ Desligar o servidor comprometido rápido parece prudente e destrói evidência em RAM: processos maliciosos, conexões ativas e chaves em memória somem no power-off. Isole, fotografe, depois desligue.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Gere SBOM CycloneDX de uma imagem com Syft e assine-a com cosign; configure verificação no deploy.</li>
<li>Endureça um Dockerfile: base mínima, usuário não-root, .dockerignore e scan Trivy bloqueando crítico.</li>
<li>Escreva runbook de incidente com contenção, comunicação LGPD, investigação e post-mortem blameless.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Supply chain é o vetor dominante: lockfile, SBOM e assinatura são a defesa.</li>
<li>Container mínimo nasce no Dockerfile e se completa com seccomp e usuário não-root.</li>
<li>Kubernetes seguro combina PodSecurity e NetworkPolicy deny-all.</li>
<li>Incidente segue conter, comunicar, investigar, erradicar, aprender.</li>
<li>LGPD, ISO 27001, SOC 2 e PCI-DSS viram receita quando destravam cliente enterprise.</li>
<li>Evidência volátil manda: isole sem desligar antes de limpar qualquer coisa.</li>
</ul>`,
'hdp-1': `<p><strong>Nesta aula, você vai aprender a anatomia do PC peça por peça, montagem à prova de erro em dez passos, diagnóstico metódico de defeitos e o kit de ferramentas do técnico de hardware.</strong></p>
<h2>Anatomia do PC: o que cada peça faz (e cobra)</h2>
<p><strong>CPU</strong> é o cérebro, mas exige soquete compatível: Intel e AMD trocam pinagem quase a cada geração, e CPU certa em placa errada não encaixa — literalmente. A <strong>placa-mãe</strong> conecta tudo: chipset define o que ela suporta, slots de RAM e M.2 definem o teto de upgrade. <strong>RAM</strong> é a memória de trabalho: DDR4 e DDR5 não são intercambiáveis, velocidade vem de latência e megatransfers, e <strong>dual channel</strong> (dois pentes iguais nos slots certos) quase dobra a banda. <strong>GPU</strong> dedicada cuida de jogos, IA e edição; integrada serve ao escritório com economia. <strong>SSD NVMe M.2</strong> entrega várias vezes a velocidade de um SATA e é o upgrade com maior retorno por real em máquina antiga. <strong>Fonte (PSU)</strong> é a peça mais negligenciada: selos 80 Plus (Bronze, Gold) medem eficiência, e potência deve ser a real contínua, nunca o "pico" do marketing. Gabinete com fluxo — fans na frente puxando, atrás soprando — decide temperatura.</p>
<pre>CPU Intel/AMD          -&gt; soquete+chipset da placa mandam na compatibilidade
Placa-mae              -&gt; slots M.2/PCIe, geracao de RAM suportada
RAM DDR4/DDR5          -&gt; par igual em A2+B2 = dual channel (banda dobrada)
GPU dedicada/integrada -&gt; jogos/IA/edicao pedem dedicada; escritorio, integrada basta
SSD NVMe Gen4          -&gt; padrao 2026; ~5-7 GB/s contra ~0,55 GB/s do SATA
Fonte 80 Plus Gold     -&gt; potencia real continua, com folga de 20-30%
Gabinete com airflow   -&gt; 2+ fans: frente entra ar frio, tras sai quente</pre>
<h2>Montagem passo a passo à prova de erro</h2>
<p>Montez sobre mesa isolada — nada de carpete, que acumula estática capaz de queimar peça em silêncio. A ordem importa: <strong>1</strong> CPU no soquete alinhando o triângulo dourado, alavanca sem força (resistência é pino torto anunciando); <strong>2</strong> RAM nos slots do manual (em placas comuns, A2+B2 para dual) até o clique duplo; <strong>3</strong> SSD M.2 com parafuso, sem inclinar à força; <strong>4</b> placa-mãe no gabinete sobre standoffs — esquecer standoff é curto-circuito clássico; <strong>5</strong> fonte com ventilador para baixo nos gabinetes padrão; <strong>6</strong> cabos do painel frontal (power, reset, LEDs) — o passo que mais confunde iniciante, manual resolve em dois minutos; <strong>7</strong> GPU no PCIe x16 até o clique da trava, com conector de força quando houver; <strong>8</b> cabos organizados fora do caminho do ar; <strong>9</b> primeiro boot na BIOS: ativar <strong>XMP/EXPO</strong> para a RAM rodar na velocidade comprada (sem isso, roda no básico); <strong>10</b> instalar o sistema operacional.</p>
<ol>
<li>Superfície isolada, pulseira antiestática ou mão no metal do gabinete antes de tocar nas peças.</li>
<li>CPU no soquete pelo triângulo; RAM em A2+B2; M.2 parafusado sem forçar.</li>
<li>Standoffs sempre; painel frontal pelo manual; GPU com clique e força quando aplicável.</li>
<li>BIOS: XMP/EXPO ligado, ordem de boot conferida, versões atualizadas se necessário.</li>
</ol>
<h2>Diagnóstico de defeitos: o método antes do palpite</h2>
<p>A ordem do diagnóstico paga o técnico: <strong>não liga</strong> vai de cabo da parede à fonte (teste do clipe no fio verde) ao botão do gabinete curto-circuitado com chave de fenda; <strong>liga sem imagem</strong> é RAM primeiro (um pente por vez, limpeza de contatos com borracha) depois GPU, lendo beep codes e LEDs de debug da placa; <strong>trava na BIOS</strong> sugere storage ou CMOS para resetar; <strong>liga e desliga</strong> é curto (standoff faltando) ou fonte fraca; <strong>lentidão</strong> é HDD mecânico pedindo SSD, RAM curta e pasta térmica seca causando throttle; <strong>telas azuis</strong> pedem memtest86 para RAM, SMART para disco e investigação de driver. Uma variável por vez, registrada: trocar três coisas e "funcionou" ensina nada.</p>
<pre>NAO LIGA        -&gt; cabo, fonte (clipe no verde), botao do case
SEM IMAGEM      -&gt; RAM 1 pente + borracha, GPU, beep/LED da placa
TRAVA NA BIOS   -&gt; storage solto, reset CMOS (bateria 2 min)
LIGA E DESLIGA  -&gt; curto por standoff, fonte subdimensionada
LENTO           -&gt; HDD-&gt;SSD, 4GB-&gt;8GB+, pasta termica seca
TELA AZUL       -&gt; memtest86 (RAM), SMART (disco), driver recente</pre>
<h2>Ferramentas e software de bancada</h2>
<p>O kit enxuto resolve 90%: chave Phillips número 2 com ponta magnetizada, pulseira antiestática, ar comprimido e pincel (limpeza é manutenção preventiva real), pendrive bootável multiboot com Ventoy (Windows, Linux, memtest na mesma mídia), multímetro básico para fonte e tomada. No software: HWMonitor e GPU-Z para temperaturas, CrystalDiskInfo para saúde do SSD, memtest86 bootável para RAM suspeita. Documente cada máquina atendida — sintoma, causa, solução; esse caderno vira seu conhecimento reutilizável e, depois, o da equipe.</p>
<pre># checklist de bancada antes de fechar o gabinete
[ ] standoffs conferidos (nenhum parafuso solto na placa)
[ ] RAM em A2+B2 com clique duplo, XMP/EXPO ligado na BIOS
[ ] M.2 parafusado, GPU com trava e alimentacao auxiliar
[ ] cabos do painel frontal conferidos no manual
[ ] temperaturas: HWMonitor idle 35-50C, stress abaixo de 85C
[ ] memtest86 1 passada sem erros em RAM suspeita</pre>
<div class="tip">💡 Pratique comprando um PC velho barato (R$ 200 a 400) e montando/desmontando três vezes. Desmontar máquinas reais três vezes afia diagnóstico mais que cinquenta vídeos.</div>
<div class="tip">⚠ Eletricidade estática invisível queima componente sem faísca: mesa isolada, pulseira ou mão no gabinete aterrado antes de qualquer toque em RAM, placa e processador.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um PC do zero seguindo os dez passos, ativando XMP/EXPO na BIOS na primeira partida.</li>
<li>Simule três defeitos (RAM mal encaixada, cabo frontal trocado, fonte fraca) e diagnostique com o método.</li>
<li>Monte pendrive Ventoy com instaladores e memtest86 e crie ficha de diagnóstico reutilizável.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Soquete, chipset e geração de RAM definem compatibilidade antes de qualquer compra.</li>
<li>Dual channel e NVMe são os upgrades de maior retorno por real.</li>
<li>Fonte de qualidade e airflow decidem estabilidade silenciosamente.</li>
<li>Montagem tem ordem: CPU, RAM, M.2, placa, fonte, painel, GPU, BIOS com XMP.</li>
<li>Diagnóstico muda uma variável por vez, do sintoma mais barato ao mais caro.</li>
<li>Estática, standoff e pasta térmica são os três vilões clássicos da bancada.</li>
</ul>`,
'hdp-2': `<p><strong>Nesta aula, você vai aprender rede residencial profissional com Wi-Fi e mesh, o fluxo de suporte que resolve chamado, os dez incidentes mais comuns com causa real e o mapa de carreira de TI no Brasil.</strong></p>
<h2>Rede residencial como profissional</h2>
<p>Roteador é rádio: posição central e elevada, longe de micro-ondas, espelhos e dentro de armário de metal — armário é prisão de sinal. As bandas têm papéis: <strong>2,4 GHz</strong> alcança longe e conversa com IoT antigo, à velocidade de sobra para lâmpada inteligente; <strong>5 GHz</strong> entrega velocidade com alcance menor, ideal para streaming e jogos; <strong>6 GHz (Wi-Fi 6E/7)</strong> é o "cabo sem fio" na mesma sala. Escolha de canal com app tipo Wi-Fi Analyzer: o canal menos lotado vence, e vizinho de apartamento é interferência a contornar. Casa grande pede <strong>mesh</strong> — dois a três nodes com um nome e uma senha só, roaming transparente. Repetidor é última opção porque devolve metade da velocidade. Onde há mesa fixa de trabalho ou jogo, <strong>Ethernet sempre</strong>: cabo não sofre interferência nem vizinho. QoS no roteador prioriza a máquina que importa quando o download disputa banda.</p>
<pre>POSICAO     centro + elevado + longe de metal/micro-ondas
2.4 GHz     alcance e IoT antigo (lento, longe)
5 GHz       velocidade curta (streaming/jogo na mesma area)
6 GHz       Wi-Fi 6E/7: velocidade de cabo no mesmo comodo
MESH        casa grande: 2-3 nodes, UM nome, UMA senha
REPETIDOR   ultima opcao (custa metade da velocidade)
ETHERNET    mesa fixa e jogo competitivo: cabo sempre
QoS         prioriza o notebook de trabalho sobre o download</pre>
<h2>O fluxo de suporte que resolve (e escala)</h2>
<p>Suporte maduro segue cinco movimentos. <strong>Escute e reproduza</strong>: o que acontece exatamente, desde quando, em qual tela — "não funciona" não é sintoma, é o começo da conversa. <strong>Isole a camada</strong>: físico (cabo, LED, fonte) caminha para rede (ping, DNS), sistema, aplicativo — cada camada aprovada elimina um andar do prédio. <strong>Mude uma coisa por vez</strong> e registre: mudar três e funcionar não ensina qual curou. <strong>Documente no ticket</strong> sintoma, causa e solução: a base de conhecimento é o ativo que transforma o N2 de amanhã em resolução de ontem. <strong>Escale com contexto</strong> ao N2: diagnóstico parcial vale ouro; empurrar o chamado cru devolve o problema com juros.</p>
<ol>
<li>Escute e reproduza: sintoma exato, frequência, desde quando.</li>
<li>Isole a camada: físico, rede, sistema, aplicativo — nessa ordem.</li>
<li>Uma mudança por vez, registrada e testada.</li>
<li>Ticket completo vira base de conhecimento da equipe.</li>
<li>Escalação carrega diagnóstico, não apenas o problema.</li>
</ol>
<h2>Os dez chamados mais comuns (e a causa real)</h2>
<p>ADR (abordagem de diagnóstico rápido) lista o que o help desk ouve toda semana — e a causa verdadeira costuma ser mais simples que o relato. "Internet lenta" é Wi-Fi saturado, plano no limite ou atualizador em segundo plano. "Computador lento" é HDD mecânico, RAM curta, malware ou programa de startup. "Não imprime" é fila travada, driver ou — sim — papel. "Esqueci a senha" se previne com MFA e gestor de senhas. "E-mail não chega" é DNS, caixa cheia ou filtro agressivo. "Monitor sem sinal" é cabo, RAM ou GPU, o clássico trio. "Wi-Fi cai" é canal lotado ou roteador idoso. "Áudio não sai" é dispositivo padrão errado em 70% dos casos. "Notebook aquece" é pasta térmica, ventoinha ou uso sobre a cama. Tela azul é RAM, driver ou update pendente. Quem conhece a lista resolve em minutos o que o iniciante investiga por horas.</p>
<pre>"Internet lenta"     -&gt; Wi-Fi saturado, plano, update em background
"PC lento"           -&gt; HDD mecanico, RAM, malware, startup
"Nao imprime"        -&gt; fila travada, driver, papel atolado
"Esqueci a senha"    -&gt; reset + MFA + gestor de senhas
"E-mail nao chega"   -&gt; DNS, caixa cheia, filtro de spam
"Sem sinal no monitor"-&gt; cabo, RAM mal encaixada, GPU
"Wi-Fi cai"          -&gt; canal lotado, roteador velho, interferencia
"Sem audio"          -&gt; dispositivo padrao errado (70% dos casos)
"Esquenta demais"    -&gt; pasta termica, ventoinha, superficie macia
"Tela azul"          -&gt; RAM, driver, update pendente</pre>
<h2>Carreira de TI: o mapa real brasileiro</h2>
<p>A porta de entrada é suporte N1/help desk (R$ 1.5 a 3 mil): seis a doze meses aprendendo gente, processo e diagnóstico sob pressão. <strong>Certificações de entrada</strong> aceleram: CompTIA A+ (hardware), Network+ (rede), fundamentos Microsoft ou AWS. O meio do mapa é N2/N3, infra, desktop support e NOC, somando Linux, CCNA e nuvem básica. O destino sênior — desenvolvimento, DevOps, administração cloud, segurança — usa exatamente os cursos de Programação, DevOps, Redes e Segurança desta Academy como ponte. TI é das poucas áreas onde entrada sem diploma, com certificação, prática e portfólio documentado, é caminho real e validado por milhares de carreiras.</p>
<pre>ENTRADA  help desk N1 (6-12 meses)          R$ 1,5-3k
         A+ / Network+ / cloud fundamentals
MEIO     N2/N3, infra, NOC, desktop         R$ 3-6k
         Linux + CCNA + nuvem basica
SENIOR   dev / DevOps / cloud / seguranca   R$ 5-20k+
         cursos da Academy = a ponte completa</pre>
<div class="tip">💡 Plano de 90 dias: monte e desmonte hardware real, domine a rede da própria casa com Wi-Fi Analyzer e QoS, monte laboratório com VMs, e estude para A+ ou Linux Essentials. Estágio de suporte aparece em meses, não em anos.</div>
<div class="tip">⚠ Mudar três coisas de uma vez e dar certo não é solução: é superstição com resultado. Uma variável por teste — ou você nunca saberá o que curou o chamado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Otimize a rede da sua casa: posição do roteador, canal pelo analyzer, mesh se necessário e QoS.</li>
<li>Atenda três chamados simulados dos dez clássicos aplicando o fluxo de cinco movimentos com ticket.</li>
<li>Monte plano de 90 dias com certificação-alvo, laboratório e meta de candidatura a estágio.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Posição, banda, canal e mesh decidem Wi-Fi antes de qualquer gasto.</li>
<li>Ethernet onde há ponto fixo; repetidor é último recurso.</li>
<li>Suporte resolve em camadas: reproduzir, isolar, mudar uma coisa, documentar.</li>
<li>Os dez chamados clássicos têm causa simples conhecida — decore a lista.</li>
<li>Help desk N1 é porta real: 6 a 12 meses até infra, nuvem e desenvolvimento.</li>
<li>Ticket bem escrito é base de conhecimento e argumento de promoção.</li>
</ul>`,
};
