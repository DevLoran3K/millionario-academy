/* Aulas completas (deep) — PHP, Flutter, Spring, Vue, GraphQL, Microserviços, Web3 */
const DEEP_CONTENT_15 = {
'ph-1': `<p><strong>Nesta aula, você vai aprender:</strong> o PHP moderno da era 8.x (tipagem opcional, strict_types, match, JIT), como o PHP enxerga uma requisição pelas superglobais, o fluxo completo de um formulário seguro do HTML à validação e ao banco com PDO, e as quatro defesas obrigatórias contra SQL Injection, XSS, vazamento de senhas e session fixation — com código real comentado em cada etapa.</p>
<h2>1. O PHP de hoje não é o PHP de 2010</h2>
<p>Percorra qualquer estatística séria e o quadro se repete: o PHP move uma fatia enorme da web — WordPress sozinho responde por mais de 40% de todos os sites do mundo, e atrás dele estão Laravel, WooCommerce, milhares de e-commerces, painéis de agências e APIs internas de empresas brasileiras. A linguagem que muita gente imagina como "script solto de 2005" passou por uma reescrita profunda: versões 7 e 8 trouxeram tipagem opcional em parâmetros e retornos, o JIT (compilação just-in-time) para cargas numéricas, expressões <code>match</code>, arrow functions, propriedades <code>readonly</code>, named arguments, atributos e enums. O resultado é uma linguagem concorrente com qualquer stack para sistemas web clássicos, com um ecossistema de hospedagem absurdamente barato e abundante — praticamente todo provedor do planeta oferece PHP por alguns reais, o que explica sua longevidade.</p>
<p>Pense no PHP como o <strong>balcão de uma padaria</strong>: cada requisição é um cliente que chega com um pedido; o servidor executa o script do início ao fim, produz a resposta (HTML, JSON ou redirecionamento) e <em>esquece tudo</em> — o próximo cliente é atendido do zero. Essa simplicidade stateless é a razão de o PHP escalar tão bem em hospedagem compartilhada: não há processo permanente guardando estado entre requisições no modelo clássico.</p>
<h2>2. Sintaxe essencial: tipos, funções e match</h2>
<pre>&lt;?php
declare(strict_types=1); // reprova tipos incompatíveis (erro claro, não conversão silenciosa)

$nome = "Rafael";        // variável dinâmica: sempre começa com $
$idade = 25;             // int inferido pelo valor
$preco = 19.90;          // float
$ativo = true;           // bool
$texto = "Idade: " . $idade;  // CONCATENAÇÃO é com ponto (.), não com +

function saudar(string $nome): string {  // tipo no parâmetro e no retorno
    return "Olá, " . $nome;
}

// match (PHP 8): o switch moderno — é EXPRESSÃO, retorna valor
$rango = match (true) {
    $idade &lt; 18 =&gt; "menor",
    $idade &lt; 60 =&gt; "adulto",
    default      =&gt; "idoso",
};
echo saudar($nome) . " — " . $rango; // Olá, Rafael — adulto</pre>
<p>Dois detalhes eliminam uma classe inteira de bugs. Primeiro, <code>declare(strict_types=1)</code> no topo desliga as conversões automáticas perigosas: passar uma string onde a função espera int gera TypeError imediato, em vez de um valor torto que só quebra três telas depois. Segundo, o <code>match</code> compara com identidade estrita (<code>===</code>), não sofre fall-through como o <code>switch</code> antigo e <em>obriga</em> a cubrir todos os casos com <code>default</code> — classificações e roteamentos de estado ficam legíveis numa única expressão.</p>
<h2>3. Superglobais: como o PHP enxerga a requisição</h2>
<pre>$_GET['id']        // query string: /busca.php?id=42
$_POST['email']    // corpo de formulário POST
$_REQUEST          // junção de GET/POST/COOKIE — EVITE (ambíguo e perigoso)
$_SESSION['user']  // dados da sessão (exige session_start() ANTES de qualquer saída)
$_FILES['arquivo'] // upload: ['name'], ['tmp_name'], ['size'], ['error']
$_SERVER['REQUEST_METHOD'] // GET, POST, PUT...
$_SERVER['REMOTE_ADDR']    // IP do cliente (atrás de proxy, valide com cuidado)
$_COOKIE['tema']   // cookie enviado pelo navegador</pre>
<p>As superglobais são o <strong>formulário que o cliente entrega no balcão</strong>: tudo ali é não confiável por definição, porque qualquer pessoa pode montar uma requisição à mão com curl e enviar valores que o seu HTML jamais produziria. Trate cada superglobal como suspeita até validá-la. Note ainda que <code>$_SESSION</code> só funciona depois de <code>session_start()</code>, e que essa chamada precisa ocorrer antes de qualquer <code>echo</code> ou espaço em branco fora do PHP — erro clássico de quem vê "headers already sent".</p>
<h2>4. Formulário → processamento: o fluxo clássico completo</h2>
<pre>&lt;form method="post" action="processa.php"&gt;
  &lt;input name="email" type="email" required maxlength="120"&gt;
  &lt;input name="senha" type="password" required minlength="8"&gt;
  &lt;button type="submit"&gt;Entrar&lt;/button&gt;
&lt;/form&gt;

// processa.php
$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
if ($email === false || $email === null) {
    http_response_code(422);
    exit("E-mail inválido.");
}
$senha = filter_input(INPUT_POST, 'senha', FILTER_UNSAFE_RAW);
if ($senha === null || strlen($senha) &lt; 8) {
    http_response_code(422);
    exit("Senha curta demais.");
}</pre>
<p>O atributo <code>required</code> no HTML é apenas ergonomia de UX — o atacante ignora o navegador e envia o que quiser. A validação de verdade acontece no servidor, com <code>filter_input</code>: <code>FILTER_VALIDATE_EMAIL</code> devolve <code>false</code> para e-mail malformado, e você responde 422 com mensagem clara. Senhas nunca devem passar por filtros que as alterem: capture o valor bruto, imponha comprimento mínimo e deixe o hash (seção seguinte) cuidar do resto. Em aplicações reais, essa camada vira uma classe <em>Validator</em> reutilizável ou as Form Requests do Laravel.</p>
<div class="tip">⚠ Erro de iniciante que vira brecha: confiar na validação do navegador ou concatenar <code>$_POST</code> direto numa query SQL. Se o dado veio da requisição, ele é hostil até prova em contrário — valide, tipifique e parametrize. Sempre.</div>
<h2>5. Segurança desde o dia 1: PDO, XSS, senhas e sessão</h2>
<pre>$pdo = new PDO(
    "mysql:host=localhost;dbname=app;charset=utf8mb4",
    $user, $pass,
    [PDO::ATTR_ERRMODE =&gt; PDO::ERRMODE_EXCEPTION] // exceção em vez de false silencioso
);

// (1) SQL INJECTION: prepared statement — o dado NUNCA vira SQL
$stmt = $pdo-&gt;prepare("SELECT id, nome, senha_hash FROM usuarios WHERE email = ?");
$stmt-&gt;execute([$email]);
$usuario = $stmt-&gt;fetch(PDO::FETCH_ASSOC);

// (2) SENHA: hash irreversível (bcrypt/argon2) — nunca MD5/SHA1!
if ($usuario &amp;&amp; password_verify($senhaDigitada, $usuario['senha_hash'])) {
    session_regenerate_id(true); // (4) evita session fixation no login
    $_SESSION['user_id'] = $usuario['id'];
}

// (3) XSS: TODA saída de dado do usuário passa por htmlspecialchars
echo "&lt;p&gt;Olá, " . htmlspecialchars($usuario['nome'], ENT_QUOTES, 'UTF-8') . "&lt;/p&gt;";
$hashParaGravar = password_hash($senhaDigitada, PASSWORD_ARGON2ID);</pre>
<ul>
<li><strong>SQL Injection:</strong> use PDO com prepared statements — o valor viaja separado do SQL e jamais é executado como código. Concatenar <code>"... WHERE id = " . $_GET['id']</code> é a brecha clássica dos vazamentos históricos.</li>
<li><strong>XSS:</strong> toda saída passa por <code>htmlspecialchars()</code> — um nome como <code>&lt;script&gt;...</code> vira texto inofensivo em vez de JavaScript executando no navegador da vítima.</li>
<li><strong>Senhas:</strong> <code>password_hash()</code> / <code>password_verify()</code> com bcrypt ou argon2id — funções lentas de propósito, resistentes a força bruta sobre bancos vazados.</li>
<li><strong>Sessão:</strong> <code>session_regenerate_id(true)</code> logo após o login destrói o ID antigo e impede o ataque de session fixation, em que o atacante planta um ID e espera a vítima se autenticar nele.</li>
</ul>
<div class="tip">💡 Setup em 5 minutos: XAMPP ou Laragon (Windows/Mac) sobem Apache + PHP + MySQL locais sem configurar nada. Ter o PHP rodando na sua máquina é o ambiente ideal para estudar sem medo de quebrar produção — e é exatamente assim que agências brasileiras rodam o dia a dia.</div>
<div class="tip">💡 Analogia para fixar: prepared statement é como entregar o pedido num formulário timbrado em vez de gritar pelo balcão. O atendente (banco) lê os campos nos lugares certos — mesmo que você escreva "1; DROP TABLE" no campo nome, ele é tratado como texto, nunca como ordem.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um formulário de cadastro (nome, e-mail, senha) com <code>processa.php</code>, validação com <code>filter_input</code>, hash com <code>password_hash</code> e INSERT via PDO prepared statement numa tabela <code>usuarios</code>. Teste enviando um e-mail inválido e um nome com tag HTML.</li>
<li>Crie a tela de login que busca o usuário por e-mail, valida com <code>password_verify</code>, chama <code>session_regenerate_id(true)</code> e exibe o nome escapado com <code>htmlspecialchars</code>. Depois tente um XSS manual no campo nome para confirmar que ele aparece como texto.</li>
<li>Adicione um contador de visitas por sessão (<code>$_SESSION['visitas']++</code>) e uma proteção simples: após 5 tentativas de senha errada, bloqueie o IP por 60 segundos gravando a data no banco.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>PHP 8 moderno: <code>strict_types</code>, tipos em parâmetros/retornos, <code>match</code> como expressão, JIT e performance real — roda WordPress, Laravel e APIs em produção.</li>
<li>Superglobais (<code>$_GET</code>, <code>$_POST</code>, <code>$_SESSION</code>, <code>$_FILES</code>, <code>$_SERVER</code>) são a matéria-prima não confiável de toda requisição; <code>$_SESSION</code> exige <code>session_start()</code> antes de qualquer saída.</li>
<li>Validação no servidor com <code>filter_input</code> e códigos HTTP corretos (422); validação no navegador é só UX.</li>
<li>Segurança em quatro camadas: prepared statements (SQLi), <code>htmlspecialchars</code> (XSS), <code>password_hash/verify</code> com argon2/bcrypt, e <code>session_regenerate_id()</code> no login.</li>
<li>Ambiente local com XAMPP/Laragon reproduz fielmente o servidor de produção e acelera o aprendizado prático.</li>
</ul>`,
'ph-2': `<p><strong>Nesta aula, você vai aprender:</strong> a usar o Composer (o gerenciador de pacotes do PHP), a estrutura MVC do Laravel e o Eloquent ORM, a expor uma API REST completa com <code>apiResource</code> e JSON Resources, a autenticar clientes com Sanctum (tokens Bearer) e o ecossistema — Blade, filas, notificações, painéis admin — que explica por que o Laravel virou a escolha premium do backend PHP no Brasil e no mundo.</p>
<h2>1. Composer: o npm do PHP</h2>
<pre>composer create-project laravel/laravel meuapp   # projeto completo, pronto para rodar
composer require guzzlehttp/guzzle                # instala um pacote (vai para vendor/)
composer dump-autoload                            # regenera o mapa de classes (PSR-4)
php artisan serve                                 # servidor de desenvolvimento (:8000)
php artisan make:model Post -mcr                  # model + migration + controller + resource</pre>
<p>O Composer resolveu o problema histórico de "copiar pasta de biblioteca na mão": ele baixa pacotes do Packagist, resolve versões compatíveis e gera um autoloader PSR-4 — você escreve <code>use App\Models\Post;</code> e o framework encontra o arquivo sozinho, sem nenhum <code>require</code> manual. O <code>vendor/</code> guarda as dependências (nunca edite nada ali; nunca commite a pasta sem necessidade), e o <code>composer.json</code> é o manifesto versionado do projeto. O <code>php artisan</code> é a CLI oficial do Laravel: gera código, roda migrations, limpa caches e administra filas.</p>
<p>Analogia direta: se no Node você tem <code>npm install</code> e <code>node_modules</code>, no PHP tem <code>composer require</code> e <code>vendor</code> — e se no Laravel o <code>artisan</code> é o seu maço de chaves: abre todas as portas repetitivas do projeto com um comando só.</p>
<h2>2. Estrutura MVC: cada pasta com um dono</h2>
<pre>routes/web.php        → rotas web (URL → ação, com sessão/cookies)
routes/api.php        → rotas de API (stateless, JSON)
app/Http/Controllers  → lógica das requisições HTTP
app/Models            → tabelas e relacionamentos (Eloquent)
resources/views       → templates Blade (.blade.php)
database/migrations   → versionamento do schema (up/down)
database/seeders      → dados iniciais de demonstração
config/               → configurações por ambiente (.env fora do git)

// rota + controller (o mapa URL → código)
Route::get('/usuarios', [UserController::class, 'index']);</pre>
<p>No MVC, o Model conhece os dados, a View apresenta e o Controller costura os dois a partir da requisição. A regra de ouro continua a mesma de qualquer framework maduro: o Controller traduz HTTP (valida entrada, chama o caso de uso, monta a resposta) e não concentra regra de negócio nem SQL; o Model/Eloquent cuida de persistência e relacionamentos. As migrations são o Git do banco: cada alteração de schema é um arquivo versionado com <code>up()</code> (aplica) e <code>down()</code> (desfaz), rodado com <code>php artisan migrate</code> — nada de alterar tabela na mão em produção.</p>
<h2>3. Eloquent: o banco como objetos fluentes</h2>
<pre>$ativos = User::where('ativo', true)
              -&gt;orderBy('nome')
              -&gt;paginate(20);            // query fluente, paginação pronta

$primeira = User::findOrFail($id);       // 404 automático se não existe
User::create(['nome' =&gt; 'Ana', 'email' =&gt; 'ana@exemplo.com']); // INSERT seguro (mass assignment protegido por $fillable)

$post = Post::with('autor')-&gt;findOrFail(1); // eager loading: evita N+1 queries
foreach ($post-&gt;autor-&gt;posts as $p) { /* relação inversa funciona automaticamente */ }

// scope reutilizável no Model:
public function scopeAtivos($q) { return $q-&gt;where('ativo', true); }
User::ativos()-&gt;count();</pre>
<p>O Eloquent transforma cada tabela num objeto com métodos encadeáveis: <code>where</code>, <code>orderBy</code>, <code>with</code> (carrega relacionamentos em uma única query — a cura oficial do problema N+1), <code>paginate</code> (com links e metadados prontos). Relacionamentos como <code>hasMany</code>, <code>belongsTo</code> e <code>belongsToMany</code> são declarados uma vez no Model e viram acesso fluente (<code>$user-&gt;posts</code>) nos dois sentidos. O <code>create()</code> em massa é protegido por <code>$fillable</code>: só os campos listados podem ser preenchidos por input do usuário — defesa em profundidade contra mass-assignment attacks.</p>
<div class="tip">⚠ Pegadinha clássica: esquecer de carregar o relacionamento com <code>with('autor')</code> e deixar o Eloquent disparar uma query por linha dentro do loop (o famoso N+1). Em lista de 100 posts, são 101 queries. Sempre que iterar uma coleção e acessar relações, faça eager loading — ou ative <code>Model::preventLazyLoading()</code> em desenvolvimento para o erro aparecer na hora.</div>
<h2>4. API REST completa com apiResource e Resources</h2>
<pre>// routes/api.php — as 5 rotas REST de uma vez, sem cerimônia:
Route::apiResource('posts', PostController::class);
// GET    /api/posts        index    GET    /api/posts/{id}  show
// POST   /api/posts        store    PUT    /api/posts/{id}  update
// DELETE /api/posts/{id}   destroy

// app/Http/Controllers/PostController.php
public function index()
{
    return Post::with('autor')-&gt;paginate(20); // JSON + links de paginação
}

public function store(StorePostRequest $request)
{
    $post = $request-&gt;user()-&gt;posts()-&gt;create($request-&gt;validated());
    return response()-&gt;json(new PostResource($post), 201);
}

// app/Http/Resources/PostResource.php — o contrato público da API
class PostResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' =&gt; $this-&gt;id,
            'titulo' =&gt; $this-&gt;titulo,
            'autor' =&gt; new AutorResource($this-&gt;whenLoaded('autor')),
        ];
    }
}</pre>
<p>O <code>apiResource</code> gera de uma vez as rotas RESTful padrão, e o <strong>JSON Resource</strong> resolve um problema sutil e caríssimo: desacoplar o formato público da API do desenho interno do banco. Se amanhã você renomear uma coluna, a API continua devolvendo <code>titulo</code> — o Resource é a camada de tradução. Some a isso as Form Requests (validação declarativa, separada do controller) e você tem um contrato estável, documentável e testável.</p>
<h2>5. Autenticação com Sanctum: tokens para API e SPA</h2>
<pre>// login: valida credenciais e emite token opaco (guardado hasheado no banco)
public function login(LoginRequest $request)
{
    $user = User::where('email', $request-&gt;email)-&gt;first();
    if (!$user || !Hash::check($request-&gt;senha, $user-&gt;password)) {
        abort(401, 'Credenciais inválidas');
    }
    $token = $user-&gt;createToken('mobile')-&gt;plainTextToken;
    return ['token' =&gt; $token, 'user' =&gt; $user];
}

// uso em toda requisição protegida:
Route::middleware('auth:sanctum')-&gt;group(function () {
    Route::apiResource('posts', PostController::class);
});

// cliente: Authorization: Bearer {token}</pre>
<p>O Sanctum tem dois modos que cobrem quase tudo: <strong>stateful</strong> (sessão cookie httpOnly, ideal para a SPA servida do mesmo domínio) e <strong>tokens pessoais</strong> (<code>Authorization: Bearer</code>, para apps mobile e clientes terceiros) — o token em texto puro é mostrado uma única vez; no banco fica só o hash dele. Tokens podem ter escopo (<code>['posts:write']</code>) e expiração, e o usuário pode revogá-los individualmente. É a autenticação de API mais simples de operar no ecossistema PHP.</p>
<h2>6. O ecossistema que faz o Laravel valer a pena</h2>
<ul>
<li><strong>Blade:</strong> templates com componentes — herança de layout (<code>@extends</code>), includes e componentes reutilizáveis, como JSX simplificado para quem vem do front.</li>
<li><strong>Eloquent:</strong> ORM elegante com relations, scopes, casts automáticos (JSON, datas Carbon, enums) e eventos de model.</li>
<li><strong>Queue/Jobs:</strong> filas (database, Redis, SQS) para e-mail, relatórios e processamento pesado fora da requisição — com retries e dead-letter prontos.</li>
<li><strong>Notifications:</strong> e-mail, SMS, Slack e banco de dados num único canal declarativo a partir de uma classe.</li>
<li><strong>Nova/Filament:</strong> painéis administrativos gerados a partir dos models — o CRUD interno que agências entregam na primeira semana.</li>
<li><strong>Agendamento:</strong> o scheduler do Artisan (cron declarativo em PHP) para jobs recorrentes.</li>
</ul>
<p>O argumento de mercado é direto: vagas de PHP/Laravel são constantes no Brasil — agências, e-commerces, fintechs em sistemas legados que precisam de gente nova, e também projetos novos. No trabalho autônomo, a combinação WordPress customizado + API Laravel + manutenção recorrente paga boletos com previsibilidade. As empresas pagam pelo Laravel porque ele entrega em dias o que frameworks minimalistas levam semanas montando à mão: auth, filas, e-mail, testes e admin.</p>
<div class="tip">💡 Projeto de portfólio (1 fim de semana): API de encurtador de URL com Laravel — registro com Sanctum, redirecionamento 302, analytics de cliques por dia e testes com PHPUnit cobrindo os endpoints principais. Você sai com um case real, testado e publicável no GitHub.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um projeto Laravel com <code>composer create-project</code>, gere um model <code>Produto</code> com migration e factory, e exponha um CRUD completo via <code>apiResource</code> com paginação e eager loading.</li>
<li>Crie um <code>PostResource</code> que exponha apenas <code>id</code>, <code>titulo</code> e o autor carregado condicionalmente com <code>whenLoaded</code>. Renomeie uma coluna no banco e confirme que a API pública não muda.</li>
<li>Implemente login com Sanctum emitindo token, proteja as rotas de escrita com <code>auth:sanctum</code>, crie um teste PHPUnit cobrindo login válido, login inválido e acesso sem token (401).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Composer + Packagist + autoload PSR-4: dependências declaradas, reproduzíveis e versionadas; <code>artisan</code> gera código e administra o app.</li>
<li>Estrutura MVC clara: rotas → controllers → models Eloquent; migrations versionam o schema como código.</li>
<li>Eloquent fluente com eager loading (<code>with</code>) resolve o N+1; <code>$fillable</code> protege contra mass assignment.</li>
<li><code>apiResource</code> gera o CRUD REST; JSON Resources estabilizam o contrato público da API independentemente do banco.</li>
<li>Sanctum cobre SPA com sessão cookie e mobile/API com tokens Bearer hasheados, com escopos e revogação.</li>
<li>Ecossistema (Blade, filas, notificações, Nova/Filament) comprime semanas de infraestrutura em dias — daí a demanda constante por devs Laravel.</li>
</ul>`,
'fl-1': `<p><strong>Nesta aula, você vai aprender:</strong> por que o Flutter renderiza a própria interface com Skia/Impeller em vez de depender de WebView, o essencial do Dart (inferência, <code>final</code> vs <code>const</code>, null safety e futures), o modelo mental "tudo é widget" com Stateless e Stateful, e os widgets de layout que resolvem 90% das telas reais — incluindo o hot reload que muda o ritmo de quem programa mobile.</p>
<h2>1. Por que Flutter: um código, todas as telas, performance real</h2>
<p>React Native traduz JavaScript para componentes nativos; Flutter toma o caminho oposto: ele <strong>desenha cada pixel</strong> com seu próprio motor gráfico (Skia, hoje Impeller), compilando Dart para código nativo ARM/x86. Isso elimina a classe inteira de problemas "a tela do iOS se comportou diferente da do Android" — o widget é o mesmo desenho nos dois sistemas — e entrega animações a 60/120 fps mesmo em aparelhos modestos, porque não existe ponte entre camadas. O custo é óbvio: você abre mão de componentes 100% nativos em troca de consistência visual total e de um único codebase para Android, iOS, web e desktop. Não é à toa que Google Pay, Alibaba e Xianyu apostaram nele em produção pesada.</p>
<p>Pense no Flutter como uma <strong>gráfica própria em vez de gráfica terceirizada</strong>: em vez de encomendar cada peça para a plataforma (Android desenha assim, iOS assado), você imprime a revista inteira na sua prensa e só entrega o resultado pronto. O layout é sempre o que você codificou, em qualquer aparelho.</p>
<h2>2. Dart em dez minutos: tipos, imutabilidade e null safety</h2>
<pre>void main() {
  var nome = 'Rafael';          // inferência: o tipo é String
  final idade = 25;             // imutável em runtime (preferência do ecossistema)
  const pi = 3.14159;           // constante de COMPILAÇÃO (substituída no build)

  final itens = &lt;String&gt;[];      // lista tipada; final = não reatribuir a variável
  itens.add('café');            // ...mas o CONTEÚDO pode mudar

  // null safety nativo: o compilador sabe onde null pode morar
  String? talvez;               // pode ser null (o ? declara)
  print(talvez?.length);        // safe call: null.prop vira null, sem crash
  print(talvez ?? 'vazio');     // elvis: usa o lado direito se o esquerdo for nulo
  print(talvez ??= 'padrão');   // atribui só se for nulo

  // late: inicializa tarde, antes do primeiro uso
  late final DateTime agora;
  agora = DateTime.now();
}</pre>
<p>Três decisões de linguagem explicam a produtividade do Dart. <strong><code>final</code> é a preferência</strong>: o que não precisa mudar "depois" nasce como <code>final</code>, e o analisador avisa quando você esquece — menos estado mutável, menos bug fantasma. <strong><code>const</code></strong> é mais forte: valores conhecidos em tempo de compilação, reutilizáveis pelo engine de renderização sem realocar widgets a cada rebuild. E a <strong>null safety</strong> embutida desde o Dart 3 eliminou o <code>NullPointerException</code> de restaurante: tipos nuláveis são escritos (<code>String?</code>), o compilador exige tratar o caso, e <code>?.</code>/<code>??</code> são a sintaxe oficial de defesa.</p>
<h2>3. Async em Dart: Future, async/await e Streams</h2>
<pre>Future&lt;String&gt; buscarUsuario(int id) async {
  await Future.delayed(Duration(seconds: 1)); // simula rede
  return 'Usuária $id carregada';
}

Future&lt;void&gt; main() async {
  final nome = await buscarUsuario(7);   // espera sem travar a UI
  print(nome);

  try {
    await buscarUsuario(-1);
  } catch (e) {
    print('erro tratado: $e');
  }
}

// Stream: sequência de eventos no tempo (WebSocket, sensores, localização)
Stream&lt;int&gt; contar() async* {
  for (var i = 1; i &lt;= 5; i++) {
    await Future.delayed(Duration(seconds: 1));
    yield i; // emite 1, 2, 3...
  }
}</pre>
<p>Em Dart, <code>Future</code> é uma promessa de valor único futuro — o equivalente ao Promise do JavaScript — e <code>async/await</code> o escreve sequencialmente. <code>Stream</code> é a versão "rio": valores ao longo do tempo, perfeito para WebSocket, contadores e qualquer fonte contínua. A regra prática: operações de rede e disco retornam <code>Future</code>; eventos contínuos retornam <code>Stream</code>. Misturar os dois (tratar um rio como se fosse um valor) é a fonte nº 1 de telas que "não atualizam nunca".</p>
<h2>4. Tudo é widget: StatelessWidget e a árvore de UI</h2>
<pre>class MinhaApp extends StatelessWidget {
  const MinhaApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Academy App',
      home: Scaffold(
        appBar: AppBar(title: const Text('Olá')),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Text('Bem-vindo!'),
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: () { /* ação */ },
                child: const Text('Clique'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}</pre>
<p>No Flutter não existe "tag" nem "view": existe <code>Widget</code> — texto é widget, margem é widget, gesto é widget. Widgets são <strong>descrições imutáveis</strong> da UI num instante; quando o estado muda, o framework executa <code>build()</code> de novo e reconcilia a árvore antiga com a nova, reaproveitando os elementos que não mudaram. <code>StatelessWidget</code> é a fotografia perfeita do dado recebido: <code>build</code> puro, sem estado próprio. O <code>Scaffold</code> monta a estrutura clássica (AppBar + corpo + FAB), o <code>Column</code> empilha filhos na vertical, o <code>Center</code> centraliza — o vocabulário de layout que você usará em toda tela.</p>
<h2>5. StatefulWidget: quando a tela precisa lembrar</h2>
<pre>class Contador extends StatefulWidget {
  const Contador({super.key});
  @override
  State&lt;Contador&gt; createState() =&gt; _ContadorState();
}

class _ContadorState extends State&lt;Contador&gt; {
  int _count = 0; // o ESTADO vive aqui, fora do widget imutável

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text('Cliques: $_count'), // interpolação de string
        ElevatedButton(
          onPressed: () {
            setState(() { _count++; }); // avisa: rebuild!
          },
          child: const Text('+1'),
        ),
      ],
    );
  }
}</pre>
<p>O <code>StatefulWidget</code> divide o trabalho em duas classes: o widget (configuração imutável: título, callback, valores iniciais) e o <code>State</code> (a memória mutável da tela). Chamar <code>setState()</code> é a declaração formal "meu estado mudou, reconstrua minha subárvore" — sem ele, a variável muda por baixo e a tela continua exibindo o valor velho, o bug número um de quem começa. Regra de bolso: estado que pertence a uma única tela mora num <code>StatefulWidget</code>; estado que atravessa telas pede gerenciador de estado (aula seguinte).</p>
<div class="tip">⚠ Dois erros de principiante custam caro: (1) esquecer o <code>setState</code> e achar que "o Flutter não atualizou"; (2) colocar listas longas num <code>Column</code> com todos os filhos — a engine constrói tudo de uma vez e a rolagem engasga. Para listas, <code>ListView.builder</code> constrói sob demanda; para estado, <code>setState</code> sempre envolvendo a mutação.</div>
<h2>6. Layout essentials: o vocabulário completo</h2>
<pre>Row / Column        → filhos na horizontal / vertical
Expanded / Flexible → ocupa o espaço restante (proporcional)
Container           → padding, margin, cor, borda, sombra num widget só
SizedBox            → espaço fixo (width/height) ou vazio espaçador
Stack + Positioned  → sobreposição (badge sobre ícone, foto + gradiente)
Padding / Align     → respiro interno / alinhamento pontual
ListView.builder    → listas longas com construção preguiçosa (lazy!)
GridView.builder    → grade de produtos/fotos
FutureBuilder       → desenha loading / erro / dados de um Future
StreamBuilder       → idem, para valores contínuos de uma Stream</pre>
<p>Layout no Flutter segue uma frase mental: <strong>"constraints go down, sizes go up"</strong> — o pai impõe limites aos filhos, os filhos escolhem seu tamanho dentro deles, e o pai posiciona. Com <code>Expanded</code>, o filho absorve o espaço que sobra; com <code>Container</code>, você compõe caixa visual; com <code>Stack</code>, sobrepõe camadas. E as listas: <code>ListView.builder</code> só constrói os itens visíveis (o <em>builder</em> é chamado sob demanda durante a rolagem) — numa lista de 10 mil itens, isso é a diferença entre 60 fps e travamento.</p>
<div class="tip">💡 O superpoder é o <strong>hot reload</strong>: salve o arquivo (tecla r no terminal) e a mudança aparece em menos de um segundo <em>sem perder o estado</em> — contador, formulário preenchido e posição da rolagem intactos. Instale o Flutter SDK + VS Code/Android Studio e rode <code>flutter create app</code> hoje; o ciclo "salvou, viu, ajustou" muda seu ritmo de aprendizado.</div>
<div class="tip">💡 Dica de performance: marque construtores com <code>const</code> sempre que possível (<code>const Text('...')</code>). O compilador deduplica esses widgets e o rebuild fica visivelmente mais barato — o analisador do Dart (flutter_lints) já sugere isso automaticamente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um app com <code>flutter create</code> contendo um contador StatefulWidget com botões de incrementar, decrementar e zerar — experimente remover o <code>setState</code> para ver exatamente o que acontece na tela.</li>
<li>Monte uma tela de perfil com <code>Column</code>, <code>Container</code> decorado, <code>Row</code> com <code>Expanded</code> para dividir botões e um <code>Stack</code> com badge sobre o avatar.</li>
<li>Carregue 500 itens numa <code>ListView.builder</code> alimentada por um <code>Future</code> com delay, tratando os três estados no <code>FutureBuilder</code>: loading, erro e dados.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Flutter desenha a própria UI (Skia/Impeller, código nativo compilado): mesma tela em Android/iOS/web/desktop, sem WebView, 60+ fps.</li>
<li>Dart: <code>var</code> (inferência), <code>final</code> (imutável em runtime, preferência), <code>const</code> (tempo de compilação) e null safety com <code>String?</code>, <code>?.</code> e <code>??</code>.</li>
<li><code>Future</code> + <code>async/await</code> para valores únicos assíncronos; <code>Stream</code> para sequências de eventos no tempo.</li>
<li>StatelessWidget descreve a UI; StatefulWidget separa configuração imutável de estado mutável; <code>setState</code> dispara o rebuild.</li>
<li>Layout: constraints descem, tamanhos sobem; <code>Expanded</code>, <code>Container</code>, <code>Stack</code> e <code>ListView.builder</code> (lazy) cobrem quase toda tela real.</li>
<li>Hot reload (&lt;1s, preservando estado) é o ciclo de desenvolvimento mais rápido do mobile — use desde o primeiro dia.</li>
</ul>`,
'fl-2': `<p><strong>Nesta aula, você vai aprender:</strong> a escolher o gerenciador de estado certo (de <code>setState</code> ao Riverpod moderno, passando por Provider e Bloc), a navegar de forma declarativa com go_router (rotas tipadas, parâmetros e guards), a consumir APIs com Dio/http tratando loading, erro e dados, e o checklist completo de publicação na Play Store e na App Store — incluindo custos, assinaturas de build e monetização que realmente funciona.</p>
<h2>1. Gerenciamento de estado: a decisão que define a arquitetura</h2>
<pre>setState  → estado local de UMA tela (contador, aba, formulário)
Provider  → estado simples compartilhado (oficial, herança do InheritedWidget)
Riverpod  → Provider evoluído: testável, sem BuildContext — padrão 2026
Bloc/Cubit→ eventos e estados previsíveis (apps grandes, equipes, auditoria)

final contadorProvider = StateProvider&lt;int&gt;((ref) =&gt; 0); // Riverpod

// leitura reativa em qualquer widget:
final total = ref.watch(carrinhoProvider);      // reconstrói ao mudar
ref.read(carrinhoProvider.notifier).adicionar(item); // ação, sem rebuild</pre>
<p>A pergunta certa não é "qual o melhor gerenciador?", e sim "a que distância o estado precisa viajar?". Estado de uma tela só: <code>setState</code> basta e é o mais testável. Atravessou para duas ou três telas (usuário logado, carrinho): Provider/Riverpod. Precisa de rastreabilidade total de cada evento — fintech, saúde, qualquer coisa auditável: Bloc/Cubit, onde toda mudança é um evento nomeado e entra num log. O Riverpod virou o padrão de facto da comunidade porque remove a dependência de <code>BuildContext</code>, permite testar providers isolados e compila-verifica acessos — menos magia, mais previsibilidade.</p>
<p>Analogia de encanamento: <code>setState</code> é a torneira da pia (só aquela tela bebe), Provider/Riverpod é a caixa d'água do prédio (distribui para todos os andares), Bloc é o sistema de tratamento com medidor em cada cano (você sabe exatamente quem abriu o quê e quando).</p>
<h2>2. Navegação declarativa com go_router</h2>
<pre>final router = GoRouter(
  initialLocation: '/',
  redirect: (context, state) {
    final logado = ref.read(authProvider);
    final naRotaPublica = state.matchedLocation.startsWith('/login');
    if (!logado &amp;&amp; !naRotaPublica) return '/login'; // guard global
    return null;
  },
  routes: [
    GoRoute(path: '/', builder: (_, __) =&gt; const Home()),
    GoRoute(
      path: '/perfil/:id',
      builder: (_, s) =&gt; Perfil(id: s.pathParameters['id']!),
    ),
    GoRoute(path: '/config', builder: (_, __) =&gt; const Config()),
  ],
);

// uso nos widgets:
context.go('/perfil/42');    // substitui a pilha (raiz nova, sem "voltar")
context.push('/config');     // empilha (botão voltar disponível)
context.pop();               // volta uma tela</pre>
<p>O go_router (mantido pela equipe do Flutter) descreve as rotas como <strong>declaração do estado desejado da URL/navegação</strong>, não como uma sequência de empilhar/desempilhar ordens imperativas. Isso destrava deep links, URLs na web, restauração de estado após kill do app e guards centralizados: o <code>redirect</code> avalia autenticação antes de qualquer tela montar. Parâmetros de caminho (<code>/perfil/:id</code>) chegam tipados via <code>pathParameters</code>, e <code>go</code> vs <code>push</code> expressam exatamente a intenção: trocar a raiz ou abrir um detalhe sobre a pilha atual.</p>
<div class="tip">⚠ Regra de guard que evita app preso em loop: nunca redirecione para a rota em que você já está. O redirect acima compara a localização pública antes de mandar para <code>/login</code> — sem essa checagem, usuário deslogado em <code>/login</code> é mandado para <code>/login</code> infinitamente e a tela congela.</div>
<h2>3. Consumindo APIs: Dio, modelos e os três estados da tela</h2>
<pre>final dio = Dio(BaseOptions(
  baseUrl: 'https://api.exemplo.com',
  connectTimeout: const Duration(seconds: 10),
  headers: {'Accept': 'application/json'},
));

dio.interceptors.add(InterceptorsWrapper(
  onRequest: (options, handler) {
    final token = tokenStore.ler();
    if (token != null) options.headers['Authorization'] = 'Bearer $token';
    handler.next(options);
  },
));

final res = await dio.get('/itens');
final itens = (res.data as List)
    .map((j) =&gt; Item.fromJson(j as Map&lt;String, dynamic&gt;))
    .toList();

// na tela, sempre os três estados:
FutureBuilder&lt;List&lt;Item&gt;&gt;(
  future: carregarItens(),
  builder: (ctx, snap) {
    if (snap.hasError) return const Text('Não foi possível carregar.');
    if (!snap.hasData) return const CircularProgressIndicator();
    return ItemList(itens: snap.data!);
  },
)</pre>
<p>Na prática você consumirá APIs com o <code>http</code> (oficial, mínimo) ou com Dio (interceptors, retry, cancelamento e upload com progresso — o canivete suíço). O interceptor injeta o token Bearer em toda requisição sem espalhar código pelo app, e o <code>Item.fromJson</code> converte o JSON em objeto tipado na fronteira: dentro do app, ninguém mexe em <code>Map</code> cru. E toda tela assíncrona tem <strong>três estados visíveis</strong> — carregando, erro, dados. Tela que só trata o caminho feliz é a tela que congela em produção quando o Wi-Fi do usuário decide descansar.</p>
<h2>4. Publicação: o checklist que separa hobby de produto</h2>
<pre>ANDROID (Play Store):
  conta desenvolvedor: US$ 25, pagamento ÚNICO
  flutter build appbundle          → gera o .aab assinado (formato atual)
  ficha completa: ícone 512px, screenshots por dispositivo,
    descrição, classificação de conteúdo, política de privacidade
  revisão: de horas a 3 dias

iOS (App Store):
  Apple Developer Program: US$ 99/ANO (recorrente!)
  flutter build ipa → envio via Transporter/Xcode
  TestFlight primeiro (testadores internos/externos)
  revisão: 1 a 3 dias típicos, mais se houver IAP

EM AMBOS:
  versionamento: versionName (pubspec) + buildNumber crescente a cada envio
  permissões justificadas (cada permissão sem uso claro = risco de rejeição)
  tamanho: abaixo de ~100 MB no Android para downloads celulares
  keystore Android: GUARDE como segredo — perder = nunca mais atualizar o app</pre>
<p>Publicar é 20% gerar o binário e 80% administrar o funil de revisão: ficha da loja localizada, capturas em vários tamanhos, política de privacidade acessível (obrigatória se o app coleta qualquer dado), idade/classificação declarada e permissões justificadas uma a uma. A armadilha irreversível é a <strong>keystore do Android</strong>: ela assina todas as atualizações futuras do app — perdê-la significa abandonar aquele app_id para sempre. Guarde-a em cofre de senhas com backup, e o <code>key.properties</code> fora do git. No iOS, o custo anual empurra muitos devs brasileiros a publicar no Android primeiro e só abrir a conta Apple quando houver receita ou cliente pagando a anuidade.</p>
<h2>5. Monetização mobile: o que funciona de verdade</h2>
<ul>
<li><strong>Ads (AdMob/ironSource):</strong> receita por mil impressões (RPM) no Brasil é baixa; só escala com volume grande de usuários ativos diários. Banner poluente derruba retenção — recompensados funcionam melhor.</li>
<li><strong>IAP/assinatura:</strong> o modelo que funciona — conteúdo/vidas/remoção de ads por compra única, ou assinatura mensal/anual com trial. Assinatura é receita recorrente e previsível.</li>
<li><strong>Híbrido:</strong> grátis com limites generosos + premium que remove fricção. É o padrão de apps de hábitos, finanças e produtividade.</li>
<li><strong>Advertência de retenção:</strong> monetização antes de o loop principal ser satisfatório mata o app na origem — primeiro o usuário volta, depois você cobra.</li>
</ul>
<div class="tip">💡 Projeto de portfólio que muda entrevistas: app de hábitos com Riverpod (estado), SharedPreferences (persistência local), gráficos com fl_chart e <strong>publicação real na Play Store</strong>. "Eu tenho um app publicado, com usuários reais" vale mais do que qualquer certificado — e o link da loja é a prova em qualquer processo seletivo.</div>
<div class="tip">💡 Truque de entrevista: ao descrever seu app, fale a sequência completa — estado (Riverpod), navegação (go_router com guard), API (Dio com interceptor Bearer) e publicação (AAB assinado + TestFlight). Essa narrativa sozinha sinaliza nível pleno, porque cobre o ciclo inteiro de um produto mobile sério.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Refatore um contador simples para Riverpod: <code>StateProvider</code> lido com <code>watch</code> em duas telas diferentes, provando que as duas refletem a mesma fonte de verdade.</li>
<li>Monte um go_router com três rotas, uma rota parametrizada (<code>/detalhe/:id</code>) e um guard global que manda usuário deslogado para <code>/login</code> sem entrar em loop.</li>
<li>Consuma uma API pública de teste (JSONPlaceholder) com Dio + interceptor de token, mapeie para um model com <code>fromJson</code> e trate loading/erro/dados num <code>FutureBuilder</code>. Em seguida, gere o <code>appbundle</code> de release e revise o checklist da Play Store item a item.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Estado pela distância: <code>setState</code> (uma tela) → Riverpod (compartilhado, padrão atual) → Bloc/Cubit (eventos auditáveis em apps grandes).</li>
<li>go_router é declarativo: rotas nomeadas por URL, parâmetros tipados, deep links e guards via <code>redirect</code> — cuidado redobrado com loops de redirect.</li>
<li>Dio + interceptors injetam Bearer e centralizam retry/timeout; <code>fromJson</code> na fronteira tipifica o JSON; toda tela assíncrona trata loading, erro e dados.</li>
<li>Publicação: Play US$ 25 uma vez, Apple US$ 99/ano; AAB assinado e IPA via TestFlight; keystore é irrecuperável se perdida.</li>
<li>Monetização que funciona: híbrido grátis+premium e assinaturas; ads rendem com volume e punem retenção quando abusivos.</li>
<li>Um app publicado de verdade é o portfólio mais convincente — priorize terminar e subir um produto pequeno.</li>
</ul>`,
'spr-1': `<p><strong>Nesta aula, você vai aprender:</strong> como a Inversão de Controle e a Injeção de Dependência do Spring destacam a regra de negócio do framework, como gerar um projeto completo no Spring Initializr, a anatomia de um controller REST moderno com validação e HTTP semantics corretos, o mapa das anotações que resolvem 90% do trabalho diário e a arquitetura em camadas que permite testar serviços sem banco nem servidor HTTP.</p>
<h2>1. O que é Spring (e por que ele domina o enterprise)</h2>
<p>O Spring é, antes de tudo, um <strong>framework de IoC — Inversão de Controle</strong>: você declara <em>o que</em> cada componente precisa (um repositório, um serviço de e-mail, um pool de conexões) e o container instancia, injeta e gerencia o ciclo de vida por você. Essa inversão tem consequência prática enorme: seu código de negócio não conhece framework, não instancia dependências com <code>new</code> espalhado e pode ser testado trocando implementações por mocks. Sobre essa base vêm transações declarativas (<code>@Transactional</code>), segurança integrada, cache, mensageria, testes e observabilidade — tudo por anotações e beans. É por isso que bancos, seguradoras, telecoms e e-commerces de grande porte padronizam em Spring Boot há mais de uma década: o custo de trocar de framework no meio de um sistema bancário é maior que qualquer vantagem teórica de outro.</p>
<p>Pense no container como um <strong>maître d'hôtel cinematográfico</strong>: você declara no cardápio "preciso de um garçom que saiba abrir vinho" (<code>@Service</code> com dependências no construtor) e o maître entrega o profissional certo, na hora certa, sem você caçar ninguém pela cozinha. O seu código descreve intenções; o framework resolve o encanamento.</p>
<h2>2. Primeira API: do Initializr ao controller funcionando</h2>
<pre>// start.spring.io → Maven + Java 21 + Spring Boot 3.x
// dependências: Spring Web, Spring Data JPA, PostgreSQL, Validation

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService service;

    // INJEÇÃO DE DEPENDÊNCIA por construtor: explícita, testável, final
    public UsuarioController(UsuarioService service) {
        this.service = service;
    }

    @GetMapping
    public List&lt;Usuario&gt; listar() {
        return service.listar();
    }

    @PostMapping
    public ResponseEntity&lt;Usuario&gt; criar(@RequestBody @Valid Usuario u) {
        Usuario salvo = service.salvar(u);
        return ResponseEntity.status(201).body(salvo); // 201 Created
    }
}</pre>
<p>Três decisões fazem esse controller ser o padrão ouro da indústria. Primeiro, <strong>injeção por construtor</strong> (não por campo com <code>@Autowired</code>): dependências obrigatórias explícitas, classe testável com <code>new UsuarioController(mock)</code>, campos <code>final</code>. Segundo, <strong>semântica HTTP correta</strong>: criação responde <code>201 Created</code> com o recurso no corpo, leitura responde 200 com a lista — clientes, gateways e monitores leem esses códigos. Terceiro, <code>@Valid</code> dispara a validação declarativa do Bean Validation (<code>@NotBlank</code>, <code>@Email</code>, <code>@Size</code> na entidade/DTO) antes de o método rodar: pedido inválido nem chega à regra de negócio.</p>
<h2>3. O mapa de anotações que resolve 90%</h2>
<pre>@Service / @Repository / @RestController → componentes viram BEANS do container
@Autowired (implícito no construtor)     → o container injeta as dependências
@GetMapping @PostMapping @PutMapping @PatchMapping @DeleteMapping → rotas REST
@PathVariable   → /usuarios/{id}         → parâmetro de URL tipado
@RequestParam   → /busca?q=java&amp;pagina=2 → query string (filtros, paginação)
@RequestBody    → corpo JSON desserializado no objeto
@Valid + BindingResult / erro 400       → validação Bean Validation
@RestControllerAdvice                   → erros globais viram JSON consistente
@ExceptionHandler                       → trata exceções por tipo → status HTTP
@Configuration + @Bean                   → configuração manual de objetos
@Value("\${app.nome}") / @ConfigurationProperties → config tipada do application.yml</pre>
<p>Memorize a divisão de trabalho: anotações de <em>componente</em> (<code>@Service</code>, <code>@Repository</code>, <code>@Controller</code>) dizem ao container "gerencie esta classe"; anotações de <em>mapeamento</em> ligam HTTP a métodos; anotações de <em>binding</em> (<code>@PathVariable</code>, <code>@RequestParam</code>, <code>@RequestBody</code>) traduzem a requisição; e o <code>@RestControllerAdvice</code> global captura exceções e devolve um corpo de erro uniforme — em vez de cada controller inventar seu próprio formato de falha. Esse último é o diferencial entre API de tutorial e API de produção: cliente recebe sempre <code>{timestamp, status, erro, mensagem, path}</code>.</p>
<h2>4. Camadas: cada classe sabe exatamente o seu trabalho</h2>
<pre>Controller (HTTP)  → traduz requisição, valida entrada, devolve status/corpo
   ↓ chama
Service (negócio)  → regra, transação, orquestração entre repositórios
   ↓ chama
Repository (dados) → Spring Data JPA: queries tipadas, sem SQL manual
   ↓
Database           → PostgreSQL/MySQL

// Controller NÃO sabe de SQL; Service NÃO sabe de HTTP.
// Consequência: testes de service rodam SEM banco (Mockito mocka o repository),
// e testes de controller rodam sem regra (mocka o service).</pre>
<p>A arquitetura em camadas é uma <strong>linha de montagem com postos fixos</strong>: cada requisição entra pelo controller (porteiro que confere a credencial), passa pela regra de negócio no service (o especialista), desce ao repository (o almoxarifado que busca as peças) e volta. Essa separação compra duas coisas impagáveis: <strong>testabilidade</strong> — você testa a regra trocando o repository por um mock, sem subir banco; e <strong>substituibilidade</strong> — trocar PostgreSQL por outro banco, ou HTTP por mensageria, toca uma camada, não o sistema inteiro.</p>
<h2>5. application.yml: configuração séria, segredo fora do código</h2>
<pre>spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/app
    username: \${DB_USER:postgres}
    password: \${DB_PASS}          # segredo via variável de ambiente
  jpa:
    hibernate.ddl-auto: validate  # NUNCA "update" em produção!
    show-sql: false
  profiles:
    active: \${SPRING_PROFILES_ACTIVE:dev}

server:
  port: 8080
  error:
    include-stacktrace: never     # stack trace não vai para o cliente</pre>
<p>O <code>application.yml</code> é o painel de configuração do app, com perfis por ambiente (<code>dev</code>, <code>staging</code>, <code>prod</code>) que sobrescrevem valores sem tocar em código. Duas regras não negociáveis: <strong>segredos vêm de variáveis de ambiente</strong> (<code>\${DB_PASS}</code>), jamais commitados — o repositório é público ou vazado mais cedo ou mais tarde; e <code>ddl-auto: validate</code> em produção, porque <code>update</code> deixa o Hibernate alterar schema sozinho (e alterar schema <em>errado</em> em silêncio às 3h da manhã). Schema em produção muda por migration versionada (Flyway/Liquibase), nunca por chute do ORM.</p>
<div class="tip">⚠ Armadilha de campo: injetar dependência diretamente no campo (<code>@Autowired private UsuarioService service</code>) deixa a classe impossível de testar sem o container e esconde dependências obrigatórias. Injeção <strong>por construtor</strong>, campos <code>final</code> — sempre. O Spring injeta pelo construtor automaticamente quando há um só.</div>
<div class="tip">💡 Atalho de carreira: gere o projeto em <strong>start.spring.io</strong> (Maven ou Gradle, Java 21, dependências marcadas na interface) e suba a primeira API no mesmo dia. "Spring Boot no currículo + uma API real, testada e no GitHub" destrava entrevistas no mercado Java brasileiro, que continua contratando em escala graças a bancos, fintechs e consultorias.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Gere um projeto no Spring Initializr com Web, Data JPA, PostgreSQL e Validation; crie entidade <code>Usuario</code>, controller REST com GET/POST, injeção por construtor e resposta 201 na criação.</li>
<li>Adicione um <code>@RestControllerAdvice</code> global que converta validação e "não encontrado" em JSON padronizado com timestamp, status e mensagem — e teste um POST inválido para ver o corpo do erro.</li>
<li>Externalize usuário/senha do banco para variáveis de ambiente no <code>application.yml</code>, crie perfis <code>dev</code> e <code>prod</code> e confirme que <code>ddl-auto</code> está como <code>validate</code> no perfil de produção.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Spring Boot = IoC + injeção de dependência + autoconfiguração: você declara o que precisa; o container entrega, testa e gerencia o ciclo de vida.</li>
<li>Controller REST moderno: injeção por construtor, <code>@Valid</code> antes da regra, status HTTP corretos (201 na criação) e <code>ResponseEntity</code> explícito.</li>
<li>Anotações-chave: componentes viram beans, mapeamentos ligam URLs, bindings traduzem a requisição e <code>@RestControllerAdvice</code> padroniza erros.</li>
<li>Camadas Controller → Service → Repository: HTTP não conhece SQL, negócio não conhece HTTP — testes unitários sem infraestrutura.</li>
<li><code>application.yml</code> com perfis e segredos via ambiente; <code>ddl-auto: validate</code> em produção, schema por migration.</li>
</ul>`,
'spr-2': `<p><strong>Nesta aula, você vai aprender:</strong> a persistir com Spring Data JPA sem escrever SQL (repositórios derivados do nome do método, <code>@Query</code> JPQL e relacionamentos sob demanda), a identificar e corrigir o problema N+1, a proteger a API com Spring Security e JWT stateless (senhas com BCrypt, filtro antes do controller), e o conjunto de testes — MockMvc, Mockito, Testcontainers, JaCoCo — que separa o desenvolvedor júnior do pleno no mercado Java enterprise.</p>
<h2>1. Spring Data JPA: repositórios derivados de graça</h2>
<pre>@Entity
public class Usuario {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;

    @Column(unique = true, nullable = false)
    private String email;
    // getters/setters (ou Lombok @Getter/@Setter)
}

public interface UsuarioRepository
        extends JpaRepository&lt;Usuario, Long&gt; {

    // query methods: o Spring deriva a consulta do NOME do método
    Optional&lt;Usuario&gt; findByEmail(String email);
    List&lt;Usuario&gt; findByNomeContainingIgnoreCase(String nome);
    List&lt;Usuario&gt; findByAtivoTrueOrderByNomeAsc();

    // quando o nome não basta, JPQL explícito e parametrizado:
    @Query("SELECT u FROM Usuario u WHERE u.email = :e")
    Optional&lt;Usuario&gt; buscarPorEmail(@Param("e") String email);
}</pre>
<p>O Spring Data elimina a camada mais repetitiva do backend Java: ao declarar <code>interface X extends JpaRepository&lt;Entity, Long&gt;</code>, você ganha <code>save</code>, <code>findById</code>, <code>findAll</code>, <code>delete</code> e paginação prontos. E com os <strong>query methods</strong> — <code>findByNomeContainingIgnoreCase</code> — o framework lê o nome do método, interpreta a gramática (<em>findBy + propriedade + operador + modificadores</em>) e gera a consulta. Para casos complexos, <code>@Query</code> com JPQL parametrizada (<code>:e</code> via <code>@Param</code>) mantém tipagem e segurança contra injection — JPQL nunca concatena string de usuário.</p>
<h2>2. Relacionamentos JPA e o vilão N+1</h2>
<pre>@ManyToOne / @OneToMany / @ManyToMany / @OneToOne
// regra de ouro: coleções com fetch LAZY (padrão), escalar dono com EAGER quando fizer sentido

// O PROBLEMA N+1: 1 query busca 100 pedidos...
// ...e acessar pedido.getCliente() dispara +1 query por pedido = 101 consultas!

// A CURA declarativa:
@Query("SELECT p FROM Pedido p JOIN FETCH p.cliente JOIN FETCH p.itens")
List&lt;Pedido&gt; buscarCompletos();

// ou por método:
@EntityGraph(attributePaths = {"cliente", "itens"})
List&lt;Pedido&gt; findAll();

// fora da transação, prefira projeções/DTOs desenhados para a tela</pre>
<p>Relacionamentos JPA espelham o banco relacional: <code>@ManyToOne</code> do lado "muitos", <code>@OneToMany</code> com a coleção, <code>@ManyToMany</code> com tabela de junção. O padrão <strong>LAZY</strong> em coleções evita carregar o grafo inteiro por acidente — os dados só vêm quando você acessa. Mas LAZY tem um preço escondido: o <strong>N+1</strong>. Uma tela lista 100 pedidos e, ao imprimir o nome do cliente de cada um, o Hibernate roda 100 queries extras — o sistema parece certo em desenvolvimento e colapsa em produção com 100 mil linhas. A cura é explícita: <code>JOIN FETCH</code> ou <code>@EntityGraph</code> declaram na consulta o que deve vir junto, trocando 101 viagens por uma. Em APIs, a forma moderna é projetar DTOs de saída enxutos (records) carregados por consultas desenhadas para a tela.</p>
<div class="tip">⚠ Sintoma clássico de N+1 em produção: endpoint que levava 40 ms em dev leva 4 segundos com dados reais — e o log de SQL mostra a mesma consulta repetida mil vezes. Ligue <code>show-sql</code> em homologação, conte as queries por requisição e trate qualquer repetição como bug de performance, não como detalhe.</div>
<h2>3. Spring Security: o padrão JWT stateless</h2>
<pre>// filtro que valida o JWT ANTES de a requisição chegar ao controller
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -&gt; csrf.disable())          // API stateless: sem sessão de formulário
            .sessionManagement(s -&gt; s.sessionCreationPolicy(STATELESS))
            .authorizeHttpRequests(auth -&gt; auth
                .requestMatchers("/api/public/**", "/api/auth/**").permitAll()
                .anyRequest().authenticated())
            .addFilterBefore(jwtFilter,
                UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();        // NUNCA MD5/SHA-1 em senhas!
    }
}

// fluxo de login: AuthenticationManager valida credenciais → emite JWT assinado
// cada requisição seguinte: header Authorization: Bearer {jwt}
// filtro extrai, valida assinatura/exp, preenche o SecurityContext</pre>
<p>APIs REST modernas são <strong>stateless</strong>: o servidor não guarda sessão; cada requisição carrega suas credenciais no header <code>Authorization: Bearer {jwt}</code>. O JWT é um token assinado (HMAC ou chave RSA) contendo quem é o usuário (<code>sub</code>), papéis e expiração — o servidor valida a assinatura e dispensa consultar o banco a cada chamada. No Spring Security, essa validação mora num <code>OncePerRequestFilter</code> registrado <em>antes</em> do filtro de usuário/senha: se o token é válido, o <code>SecurityContext</code> é populado e o controller roda autenticado; se não, 401 imediato. Senhas são guardadas com <strong>BCrypt</strong> (função lenta e com salt por usuário, resistente a vazamento de banco) — MD5/SHA-1 são rápidos demais para isso e historicamente entregaram milhões de senhas a dicionários públicos.</p>
<h2>4. Testes: o divisor entre júnior e pleno</h2>
<pre>@SpringBootTest + @AutoConfigureMockMvc → API inteira de ponta a ponta (HTTP falso)
@WebMvcTest + @MockBean (Mockito)       → controller isolado, service mockado
@DataJpaTest                            → repository contra banco em memória rápido

// Testcontainers: PostgreSQL/MySQL REAL em Docker durante o teste
@Testcontainers
class PedidoRepositoryIT {
    @Container
    static PostgreSQLContainer&lt;?&gt; pg = new PostgreSQLContainer&lt;&gt;("postgres:16");
    // sobe em segundos, morre ao fim — sem "funciona na minha máquina"
}

// JaCoCo: cobertura medida no build (meta saneada: 80% nos services críticos)
./mvnw test jacoco:report</pre>
<p>Três camadas de teste cobrem os três riscos. <strong>Unitário</strong> (Mockito): service com repository mockado — rápido, roda em milissegundos, foca a regra. <strong>Slice de controller</strong> (<code>@WebMvcTest</code> + MockMvc): valida HTTP, JSON, status e segurança sem subir o app inteiro. <strong>Integração</strong> (<code>@SpringBootTest</code> + Testcontainers): sobe PostgreSQL real em Docker, exercita JPA, constraints e SQL de verdade — o tipo de bug que banco em memória (H2) esconde. Some o JaCoCo medindo cobertura (meta prudente de ~80% no <em>service</em>, onde mora a regra) e você tem o pacote que empresas enterprise exigem em entrevista: não "sei Spring", e sim "sei provar que meu Spring funciona".</p>
<h2>5. O ecossistema completo que você vai usar</h2>
<ul>
<li><strong>Spring Cloud:</strong> microserviços com gateway, config central, service discovery e circuit breaker (Resilience4j).</li>
<li><strong>Spring Batch:</strong> processamento em lote transacional — conciliação, importação, relatórios pesados.</li>
<li><strong>Spring for Apache Kafka / AMQP:</strong> mensageria com filas e eventos, consumidores idempotentes.</li>
<li><strong>Testcontainers:</strong> infraestrutura de teste como código (banco, Kafka, Redis reais via Docker).</li>
<li><strong>GraalVM native:</strong> binário nativo com startup em milissegundos e footprint mínimo — a ponte do Java para serverless.</li>
<li><strong>Spring Data REST / HAL:</strong> repositórios expostos como API com hiperlinks, quando o CRUD é trivial.</li>
</ul>
<p>Nenhum outro ecossistema cobre com o mesmo nível de maturidade o caminho completo: <code>CRUD</code> com JPA → segurança JWT → mensageria → lote → cloud com microsserviços → imagem nativa. É por isso que o Spring persiste há duas décadas em bancos e seguradoras: trocar custa mais do que continuar, e a documentação + comunidade respondem qualquer dúvida em minutos. Dominar esse caminho inteiro é o plano de carreira Java mais seguro do mercado brasileiro.</p>
<div class="tip">💡 Roadmap prático de 3 semanas: (1) API CRUD com JPA e boas consultas (cuide do N+1); (2) Spring Security + JWT com BCrypt e filtro próprio; (3) testes com MockMvc e Testcontainers subindo PostgreSQL real. Portfólio final: API de e-commerce com catálogo, carrinho e pedidos autenticados — o projeto que entrevistas de Java realmente pedem.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie as entidades <code>Cliente</code> e <code>Pedido</code> com <code>@OneToMany</code> LAZY, exponha um endpoint que lista pedidos com cliente e itens via <code>JOIN FETCH</code>, e comprove com <code>show-sql</code> o número de queries antes e depois.</li>
<li>Implemente login com <code>AuthenticationManager</code>, emissão de JWT assinado, filtro <code>OncePerRequestFilter</code> validando o Bearer, senhas com <code>BCryptPasswordEncoder</code> e rotas públicas liberadas (<code>/api/auth/**</code>).</li>
<li>Escreva um teste de integração com Testcontainers (PostgreSQL em Docker) cobrindo repository e um teste MockMvc cobrindo 401 sem token, 201 no cadastro e 400 em payload inválido.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Spring Data JPA: <code>JpaRepository</code> dá o CRUD; query methods derivados do nome e <code>@Query</code> JPQL parametrizada cobrem o resto sem SQL manual.</li>
<li>Relacionamentos LAZY por padrão; N+1 se cura com <code>JOIN FETCH</code>/<code>@EntityGraph</code> ou projeções DTO desenhadas para a tela.</li>
<li>Spring Security stateless: filtro JWT antes do controller, <code>STATELESS</code>, CSRF desabilitado em API, senhas com BCrypt — nunca MD5.</li>
<li>Testes em três camadas — Mockito (unitário), MockMvc (slice HTTP), Testcontainers (banco real) — com cobertura JaCoCo medida.</li>
<li>Ecossistema: Cloud, Batch, Kafka, Testcontainers e GraalVM native cobrem do monolito corporativo ao serverless.</li>
</ul>`,
'vw-1': `<p><strong>Nesta aula, você vai aprender:</strong> a reatividade automática do Vue 3 baseada em Proxies, a Composition API com <code>script setup</code> (<code>ref</code>, <code>reactive</code>, <code>computed</code>, <code>watch</code> e ciclo de vida), as diretivas que você usará em toda tela (v-if, v-for com :key, v-model, v-bind, v-on, v-slot) e o contrato de componentes via props tipadas e emits — o trio que explica por que o Vue é chamado de framework equilibrado.</p>
<h2>1. Por que Vue é o "equilibrado"</h2>
<p>Todo framework front-end resolve o mesmo problema — ligar estado a tela — pagando um preço diferente. O Angular cobra cerimônia (decorators, injeção, módulos) em troca de estrutura total; o React "puro" devolve quase tudo para você montar (router, estado, HTTP) em troca de liberdade. O Vue fica no meio de propósito: sintaxe de template em HTML familiar para quem vem do backend, reatividade automática por Proxies (você muda o dado, a tela acompanha sozinha) e uma documentação considerada a melhor do ecossistema JavaScript. O resultado prático: curva de aprendizado suave, bundle enxuto e performance comparable aos concorrentes — motivo de adoção ampla em e-commerces, dashboards internos e, no Brasil, na VTEX e em agências que entregam dezenas de lojas por ano.</p>
<p>Analogia útil: o Vue é o <strong>carro automático bem equipado</strong>. O Angular é o câmbio manual de corrida (controle total, exige perícia), o React puro é o kit de montagem (liberdade total, você instala tudo). No Vue, você gira a chave, usa os assistentes que já vêm e foca em dirigir — que, no nosso caso, é o domínio do negócio.</p>
<h2>2. Composition API com script setup: reatividade declarativa</h2>
<pre>&lt;script setup&gt;
import { ref, computed, onMounted, watch } from 'vue'

const contador = ref(0)                              // estado reativo (primitivo embrulhado)
const dobro = computed(() =&gt; contador.value * 2)     // derivado: recalcula só quando muda

function incrementa() { contador.value++ }

watch(contador, (novo, antigo) =&gt; {
  console.log('contador:', antigo, '-&gt;', novo)    // efeito colateral vigiado
})

onMounted(() =&gt; { console.log('componente montado!') }) // ciclo de vida
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="incrementa"&gt;{{ contador }}&lt;/button&gt;
  &lt;p&gt;Dobro: {{ dobro }}&lt;/p&gt;
&lt;/template&gt;</pre>
<p>A <code>script setup</code> (Vue 3) é a forma enxuta de escrever componentes: tudo que é declarado no topo fica automaticamente disponível no template, sem a cerimônia da Options API (<code>data()</code>, <code>methods</code>, <code>computed</code> como opções separadas). A reatividade funciona por Proxies do ES2015: o <code>ref</code> embrulha valores primitivos num objeto reativo (daí o <code>.value</code> no script, dispensado no template), o <code>computed</code> memoriza o resultado e só recalcula quando uma dependência muda de fato, e o <code>watch</code> observa mudanças para efeitos colaterais (buscar dados, sincronizar URL). O ciclo de vida vira funções importadas — <code>onMounted</code>, <code>onUnmounted</code> — composíveis como qualquer função JavaScript.</p>
<h2>3. ref vs reactive: a regra que evita 80% das dúvidas</h2>
<pre>// ref: valores primitivos — use .value no script, automático no template
const nome = ref('Ana')
const idade = ref(30)
console.log(nome.value) // 'Ana'

// reactive: objetos e arrays — acesso direto, sem .value
const form = reactive({ email: '', senha: '', termos: false })
form.email = 'ana@exemplo.com' // reatividade profunda automática

// ao desestruturar, perde reatividade — use toRefs():
const { email } = toRefs(form) // email vira ref reativo de verdade</pre>
<p>A confusão clássica é desestruturar um <code>reactive</code> e esperar que a cópia continue reagindo: <code>const { email } = form</code> extrai o valor <em>atual</em> como string comum e quebra o vínculo. A saída oficial é <code>toRefs(form)</code>, que converte cada propriedade em <code>ref</code>. Regra prática de time: <strong>primitivos com <code>ref</code>, objetos com <code>reactive</code> (ou <code>ref</code> com objeto também funciona)</strong>, derivados sempre com <code>computed</code> — nunca recalcule na mão dentro de um <code>watch</code> o que um <code>computed</code> resolve declarativamente.</p>
<h2>4. Diretivas essenciais: o vocabulário de toda tela</h2>
<pre>v-if / v-else-if / v-else  → renderiza condicionalmente (cria/destroi o DOM)
v-show                     → só alterna display:none (mantém no DOM, ideal p/ toggles frequentes)
v-for="(item, i) in lista" :key="item.id" → listas (a :key é OBRIGATÓRIA e estável)
v-model="form.email"       → two-way binding em inputs (valor + evento juntos)
v-model.trim / .number     → modificadores úteis
:disabled="carregando"     → v-bind dinâmico de atributo (shorthand :)
:class="{ ativo: aberto }" → classe condicional
@submit.prevent="salvar"   → v-on de eventos (shorthand @), .prevent evita reload
v-slot / #header           → slots nomeados de composição (layout flexível)</pre>
<p>As diretivas são o HTML estendido do Vue. Duas merecem regra rígida. <strong><code>v-for</code> sempre com <code>:key</code> estável</strong> (o <code>id</code> da entidade, nunca o índice quando a lista reordena): sem chave, o Vue reconcilia por posição e embaralha inputs/estados quando itens são inseridos no meio. E <strong><code>v-if</code> vs <code>v-show</code></strong>: <code>v-if</code> cria e destrói o nó (caro, certo para conteúdo raro), <code>v-show</code> só alterna <code>display</code> (barato, certo para abas e tooltips que alternam muito). O <code>v-model</code> fecha o ciclo formulário↔estado sem boilerplate de <code>:value</code> + <code>@input</code> escrito na mão.</p>
<div class="tip">⚠ Bug silencioso favorito de quem vem do React: usar o índice do <code>v-for</code> como <code>:key</code> numa lista editável. Remover o primeiro item faz o Vue "reaproveitar" o input errado — campo de texto troca de lugar visualmente. Use ID estável da entidade; índice só em listas estáticas e imutáveis.</div>
<h2>5. Componentes: props para baixo, emits para cima</h2>
<pre>&lt;!-- Botao.vue --&gt;
&lt;script setup&gt;
const props = defineProps({
  texto: { type: String, required: true },
  desabilitado: { type: Boolean, default: false },
  variante: { type: String, default: 'primario' }
})
const emit = defineEmits(['clicar', 'abrir'])
&lt;/script&gt;

&lt;template&gt;
  &lt;button
    :disabled="desabilitado"
    :class="variante"
    @click="() =&gt; emit('clicar')"&gt;
    {{ texto }}
  &lt;/button&gt;
&lt;/template&gt;

&lt;!-- uso no pai --&gt;
&lt;Botao texto="Salvar" variante="primario" @clicar="salvar" /&gt;</pre>
<p>O contrato de um componente Vue é fluxo unidirecional: o pai passa dados por <strong>props</strong> (somente leitura — o filho nunca muta a prop, sob pena de quebrar a previsibilidade), e o filho pede mudanças emitindo <strong>eventos</strong> (<code>emit('clicar')</code>). Com TypeScript, <code>defineProps&lt;{ texto: string }&gt;()</code> tipifica tudo em tempo de compilação — prop faltando ou errada vira erro no editor, não bug em produção. E os slots resolvem a composição flexível: o filho define <em>onde</em> o conteúdo entra (<code>&lt;slot name="header" /&gt;</code>), o pai decide <em>o que</em> vai ali — o mesmo mecanismo por trás de cards, modais e layouts reutilizáveis.</p>
<div class="tip">💡 Setup em 1 minuto: <code>npm create vue@latest</code> (create-vue) pergunta TypeScript, Vue Router, Pinia e Vitest e entrega o projeto completo com Vite. Vue + Vite = DX imbatível: servidor instantâneo, hot reload cirúrgico e build otimizado. É o ponto de partida oficial recomendado pela documentação.</div>
<div class="tip">💡 Analogia final para fixar o modelo mental: props são a <strong>corrente para baixo</strong> (dados descem do pai ao filho), emits são a <strong>bomba para cima</strong> (eventos sobem do filho ao pai). Quem mistura os dois fluxos — filho alterando prop, pai lendo estado interno do filho — cria acoplamento que aparece como bug meses depois.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um componente de contador com <code>script setup</code>: <code>ref</code> para o valor, <code>computed</code> para o dobro e o triplo, e um <code>watch</code> que registra histórico — tudo sem Options API.</li>
<li>Monte uma lista de tarefas com <code>v-for</code> e <code>:key</code> por <code>id</code>, input com <code>v-model</code>, remoção de item e alternância <code>v-show</code> para o campo de observação (sem <code>v-if</code>).</li>
<li>Crie um componente <code>Cartao</code> com props tipadas (titulo, descricao), slot nomeado para ações e emit de confirmação; demonstre o pai consumindo os três mecanismos.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Vue 3 equilibra cerimônia e liberdade: template HTML familiar, reatividade automática por Proxies, documentação referência do ecossistema.</li>
<li>Composition API com <code>script setup</code>: <code>ref</code> (primitivos), <code>reactive</code> (objetos), <code>computed</code> (derivados memoizados), <code>watch</code> (efeitos), ciclo de vida por funções.</li>
<li><code>toRefs()</code> preserva reatividade ao desestruturar objetos reativos.</li>
<li>Diretivas: <code>v-if</code>/<code>v-show</code> com critério de custo, <code>v-for</code> sempre com <code>:key</code> estável, <code>v-model</code> em formulários, <code>@click.prevent</code> em eventos.</li>
<li>Componentes: props descem (somente leitura), emits sobem, slots compõem layouts; TypeScript tipifica o contrato.</li>
<li><code>npm create vue@latest</code> + Vite entregam o projeto completo em um minuto — comece por aí.</li>
</ul>`,
'vw-2': `<p><strong>Nesta aula, você vai aprender:</strong> a centralizar o estado global com Pinia (stores tipadas com state, getters e actions), a rotear SPAs com Vue Router (rotas aninhadas, parâmetros, lazy loading e guardas de autenticação) e a dar o salto full-stack com o Nuxt 3 (SSR para SEO, rotas por pasta, auto-imports e servidor de API no mesmo projeto) — e exatamente quando escolher cada abordagem em projetos reais.</p>
<h2>1. Pinia: o estado global oficial, sem boilerplate</h2>
<pre>// stores/usuario.js
import { defineStore } from 'pinia'
import { api } from '@/services/api'

export const useUsuarioStore = defineStore('usuario', {
  state: () =&gt; ({ nome: '', email: '', logado: false }),

  getters: {
    inicial: (s) =&gt; s.nome.charAt(0).toUpperCase(),
    estaAutenticado: (s) =&gt; s.logado &amp;&amp; s.email.length &gt; 0,
  },

  actions: {
    async login(email, senha) {
      const dados = await api.login(email, senha) // { token, nome }
      this.nome = dados.nome
      this.email = email
      this.logado = true
      localStorage.setItem('token', dados.token)
    },
    logout() {
      this.nome = ''
      this.logado = false
      localStorage.removeItem('token')
    },
  },
})

// em qualquer componente, de qualquer lugar da árvore:
const store = useUsuarioStore()
await store.login('ana@exemplo.com', 'segredo123')
&lt;!-- no template: {{ store.inicial }} reage automaticamente --&gt;</pre>
<p>A Pinia é a loja oficial de estado do Vue (substituiu o Vuex): uma store é um <code>defineStore</code> com três seções — <strong>state</strong> (os dados), <strong>getters</strong> (derivados memoizados, como <code>computed</code> globais) e <strong>actions</strong> (métodos, inclusive assíncronos, que mutam o estado). A grande virada em relação ao Vuex é a ausência de cerimônia: sem <em>mutations</em> separadas, sem módulos aninhados obrigatórios — ação assíncrona é só uma função <code>async</code> que atribui <code>this.nome = ...</code>. E como a store é um composable, qualquer componente a importa e compartilha a mesma instância reativa, com devtools dedicados para inspecionar cada mutação.</p>
<h2>2. Vue Router: rotas, parâmetros, lazy e guards</h2>
<pre>import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/login', name: 'login', component: Login },
  {
    path: '/perfil/:id',
    name: 'perfil',
    component: () =&gt; import('./views/Perfil.vue'), // lazy loading
    props: true, // :id vira prop tipada do componente
  },
  {
    path: '/checkout',
    component: () =&gt; import('./views/Checkout.vue'),
    meta: { requiresAuth: true },
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }, // catch-all 404
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to) =&gt; {
  const store = useUsuarioStore()
  if (to.meta.requiresAuth &amp;&amp; !store.estaAutenticado) {
    return { name: 'login', query: { redirect: to.fullPath } } // guard!
  }
  return true
})

export default router</pre>
<p>O Vue Router 4 é declarativo e poderoso: rotas aninhadas para layouts (área logada com sidebar compartilhada), <code>props: true</code> para transformar parâmetro de URL em prop do componente, e <strong>lazy loading</strong> com <code>() =&gt; import(...)</code> — a página administrativa só baixa quando o usuário navega até ela, cortando o bundle inicial drasticamente. A peça central de segurança de UX é o <code>beforeEach</code>: guarda global que intercepta toda navegação, consulta a Pinia e redireciona deslogados para o login <em>guardando a URL de destino</em> (<code>?redirect=/checkout</code>) para devolver o usuário ao lugar certo após autenticar. Guards por rota (<code>beforeEnter</code>) cuidam dos casos locais.</p>
<h2>3. Nuxt 3: o Vue full-stack com SSR, SEO e API no mesmo projeto</h2>
<pre>npx nuxi init meuapp        # estrutura completa (ou: npm create nuxt@latest)
# dentro do projeto:
pages/index.vue             → rota /
pages/produtos/index.vue    → rota /produtos
pages/perfil/[id].vue       → rota /perfil/:id (convenção de pasta)
server/api/usuarios.get.ts  → endpoint GET /api/usuarios (Nitro, mesmo deploy)
server/api/produtos.post.ts → endpoint POST com validação

// app.vue não é mais página: é o SHELL (layout raiz com NuxtPage dentro)
&lt;template&gt;
  &lt;NuxtLayout&gt;
    &lt;NuxtPage /&gt;
  &lt;/NuxtLayout&gt;
&lt;/template&gt;

// dados com SSR (o HTML já nasce com conteúdo — SEO e primeira pintura rápida):
const { data: produtos } = await useFetch('/api/produtos')
const { data: sessao } = await useFetch('/api/auth/sessao', { key: 'sessao' })</pre>
<p>O Nuxt 3 pega o Vue + Router + Pinia e adiciona a camada que muda o jogo para sites públicos: <strong>SSR</strong> (server-side rendering — o HTML chega pronto ao Google e ao primeiro paint do usuário), <strong>rotas por estrutura de pastas</strong> (criar <code>pages/perfil/[id].vue</code> cria a rota, sem configurar nada), <strong>auto-imports</strong> (composables e componentes usados sem import manual) e o <strong>Nitro</strong>, um servidor embutido que serve endpoints em <code>server/api/</code> no mesmo deploy — front e back num repositório só, com tipagem compartilhada. Para e-commerce e blogs, isso significa SEO nativo sem reescrever a SPA em framework separado.</p>
<div class="tip">⚠ Pegadinha de SSR que quebra em produção: usar <code>window</code>, <code>localStorage</code> ou <code>document</code> fora de <code>onMounted</code>. No servidor esses objetos não existem — a página renderiza no servidor, hidrata no cliente, e qualquer acesso direto derruba a requisição com <em>ReferenceError</em>. Guarde todo código browser-only dentro de <code>onMounted</code> ou <code>process.client</code>.</div>
<h2>4. Quando usar cada um: a matriz de decisão</h2>
<pre>Vue puro (Vite + Router + Pinia):
  SPA interna, dashboard logado, sistema administrativo,
  aplicação que ninguém acessa por busca orgânica.
  → bundle menor, DX mais simples, deploy estático trivial.

Nuxt 3:
  site público, e-commerce, blog, landing page com SEO,
  produto full-stack pequeno/médio com um só framework.
  → SSR/SSG, rotas por pasta, API embutida, meta tags por página.

Vue + backend separado (Laravel/Spring/Node):
  quando o backend já existe, é grande ou tem equipe própria.
  → Vue consome a API (REST/GraphQL) como SPA, sem acoplar deploy.</pre>
<p>A escolha não é sobre gosto, é sobre <strong>quem encontra o seu produto</strong>. Se o usuário chega logado, por link interno ou app instalado — ninguém indexa um dashboard no Google — SPA pura com Vite entrega mais rápido e com menos infraestrutura. Se o usuário chega pelo buscador (e-commerce, conteúdo, captação), o SSR do Nuxt é obrigatório para o HTML nascer indexável, e o ganho de ter API+front num deploy só acelera produtos pequenos de forma desproporcional. E quando o backend é um legado robusto (o Laravel da aula de PHP, o Spring da aula de Java), consuma-o como SPA: acoplar front ao servidor de API dentro do Nuxt geraria dois donos para um deploy.</p>
<div class="tip">💡 Mercado real: há menos vagas Vue do que React no Brasil — mas também — <strong>menos concorrência por vaga</strong>, e presença forte em agências e e-commerce (a VTEX construiu sua plataforma com Vue). Portfólio recomendado: e-commerce com Nuxt (catálogo em SSR, carrinho em Pinia, checkout falando com API real) — demonstra de uma vez as três camadas desta aula.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma store Pinia de carrinho com getters de total e quantidade, actions de adicionar/remover item e persistência do token de autenticação em <code>localStorage</code>.</li>
<li>Configure o Vue Router com layout logado aninhado, rota <code>/perfil/:id</code> com <code>props: true</code>, lazy loading nas páginas pesadas e um guard global que preserva a URL de destino no redirect para login.</li>
<li>Suba um projeto Nuxt com <code>pages/produtos/[id].vue</code> consumindo dados via <code>useFetch</code> em SSR, um endpoint Nitro em <code>server/api/</code> e meta tags dinâmicas por produto.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pinia: <code>defineStore</code> com state, getters memoizados e actions assíncronas — estado global sem a cerimônia do Vuex.</li>
<li>Vue Router: rotas aninhadas, <code>props: true</code>, lazy loading por <code>import()</code> e guard global <code>beforeEach</code> consultando a store.</li>
<li>Nuxt 3: SSR para SEO, rotas por pasta, auto-imports, <code>useFetch</code> e API Nitro no mesmo projeto/deploy.</li>
<li>Código browser-only em SSR vive dentro de <code>onMounted</code> — <code>window</code>/<code>localStorage</code> no setup quebram a renderização.</li>
<li>Matriz de escolha: SPA Vite para sistemas logados, Nuxt para sites públicos/full-stack pequeno, Vue consumindo API legada quando o backend manda no deploy.</li>
<li>Ecossistema VTEX/agências sustenta demanda real com menos concorrência — o portfólio Nuxt completo é o diferencial.</li>
</ul>`,
'gql-1': `<p><strong>Nesta aula, você vai aprender:</strong> o problema estrutural do REST (over/under-fetching e cachoeiras de requisições) que o GraphQL resolve com uma única requisição declarativa, como desenhar um schema tipado (tipos, nullables, queries, mutations, subscriptions), como funcionam resolvers de campo preguiçosos e o ecossistema prático — Apollo, Yoga, playground e codegen — para sair do zero à API em produção.</p>
<h2>1. O problema do REST que o GraphQL resolve</h2>
<pre>REST (o modelo clássico):
  GET /api/usuario/1                  → traz o usuário inteiro...
  GET /api/usuario/1/posts            → ...mas faltam os posts
  GET /api/post/10/comentarios        → 3ª requisição
  GET /api/usuario/7 (autor de cada comentário) → 4ª, 5ª...
  // over-fetching: campos que a tela nem usa
  // under-fetching: faltou dado → nova ida ao servidor

GraphQL (1 requisição, você DECLARA o formato exato):
query {
  usuario(id: 1) {
    nome
    posts(titulo: "import") {
      titulo
      comentarios(ultimo: 3) { texto autor { nome } }
    }
  }
}</pre>
<p>No REST, o servidor decide o formato de cada endpoint e o cliente se adapta: tela de perfil precisa de nome do usuário, 3 posts recentes e os autores dos comentários — e recebe pacotes genéricos que incluem campos inúteis (over-fetching, banda desperdiçada em rede móvel) ou fica faltando dados e dispara requisições em cascata (under-fetching, a clássica "cachoeira" que espera um request para disparar o próximo). O GraphQL inverte o controle: o cliente envia um documento declarando exatamente a árvore que quer, e o servidor responde só com isso, num único round-trip. Com três clientes (web, iOS, Android) cada um pedindo formatos diferentes, essa diferença deixa de ser elegância e vira economia de banda e velocidade percebida.</p>
<p>Analogia de restaurante: o REST é o <strong>cardápio fixo</strong> — pratos combinados, você come o que veio (e às vezes sobra comida). O GraphQL é o <strong>buffet por montagem</strong>: você aponta exatamente os ingredientes e quantidades do seu prato, e a cozinha devolve só o que pediu, numa bandeja única.</p>
<h2>2. Schema: o contrato tipado que todo cliente compartilha</h2>
<pre>type Usuario {
  id: ID!
  nome: String!
  email: String          # nullable: pode vir null
  posts: [Post!]!        # lista não-nula de itens não-nulos
  criadoEm: DateTime!
}

type Post {
  id: ID!
  titulo: String!
  autor: Usuario!
  comentarios: [Comentario!]!
}

type Query {
  usuario(id: ID!): Usuario
  usuarios(limit: Int = 10, offset: Int = 0): [Usuario!]!
  buscarPosts(termo: String!): [Post!]!
}

type Mutation {
  criarUsuario(nome: String!, email: String!): Usuario!
  publicarPost(titulo: String!, conteudo: String!): Post!
}

type Subscription {
  postCriado: Post!      # tempo real via WebSocket
}

// ! = obrigatório (non-null) — o compilador do cliente valida contra este contrato</pre>
<p>O schema SDL (GraphQL Schema Definition Language) é o contrato: cada campo declara tipo e nulabilidade (<code>!</code>), cada operação lista argumentos com valores default. Duas propriedades mudam o jogo em equipe. Primeiro, o schema é <strong>validável mecanicamente</strong>: um cliente que pede campo inexistente ou tipo errado recebe erro antes de qualquer execução — fim da classe de bugs "o front esperava <code>nomeCompleto</code> e a API mandava <code>nome</code>". Segundo, ele é <strong>versionável por adição</strong>: campos novos entram sem quebrar clientes antigos (que simplesmente não os pedem), eliminando o versionamento <code>/v1/</code> <code>/v2/</code> endêmico do REST.</p>
<h2>3. Resolvers: onde a query vira código</h2>
<pre>// Apollo Server ou GraphQL Yoga — mesma anatomia:
const resolvers = {
  Query: {
    usuario: (_, { id }) =&gt; db.usuarios.findById(id),
    usuarios: (_, { limit }) =&gt; db.usuarios.findMany({ take: limit }),
  },
  Mutation: {
    criarUsuario: (_, { nome, email }) =&gt;
      db.usuarios.create({ data: { nome, email } }),
    publicarPost: (_, { titulo, conteudo }, context) =&gt; {
      if (!context.user) throw new Error('Não autenticado');
      return db.posts.create({ data: { titulo, conteudo, autorId: context.user.id } });
    },
  },
  Usuario: {
    // resolver de CAMPO: preguiçoso — só executa se o cliente pedir o campo
    posts: (usuario) =&gt; db.posts.findMany({ where: { autorId: usuario.id } }),
  },
  Post: {
    autor: (post) =&gt; db.usuarios.findById(post.autorId),
  },
}</pre>
<p>A execução do GraphQL é uma <strong>caminhada pela árvore da query</strong>: para cada campo pedido, o servidor chama o resolver correspondente (<code>Query.usuario</code>, depois <code>Usuario.posts</code>, depois <code>Post.autor</code>...). O ponto crucial é a <em>preguiça</em> dos resolvers de campo: <code>Usuario.posts</code> só roda se o documento pedir <code>posts</code> — campo não pedido não custa consulta. O primeiro argumento é o pai (o objeto sendo resolvido), o segundo são os argumentos declarados, o terceiro é o contexto (JWT validado, loaders, banco) compartilhado pela requisição. Essa assinatura uniforme é o que permite escalar de um blog a uma federação de microsserviços.</p>
<div class="tip">⚠ Erro de modelagem que custa caro: expor o banco cru no schema. Campo <code>senhaHash</code> ou <code>tokenReset</code> que vazou num <code>type Usuario</code> vira campo consultável por qualquer cliente. O schema é uma <strong>superfície pública</strong> — modele o que o cliente pode ver, nunca a tabela inteira.</div>
<h2>4. Mutations e Subscriptions: escrever e reagir em tempo real</h2>
<pre>mutation PublicarPost($titulo: String!, $conteudo: String!) {
  publicarPost(titulo: $titulo, conteudo: $conteudo) {
    id
    titulo
    autor { nome }
  }
}
// variáveis tipadas: nada de concatenar string na query (anti injection por design)

// Subscription: o servidor EMPURRA quando o evento acontece
type Subscription {
  postCriado: Post!
}
// cliente assina via WebSocket → chat, notificações, placar ao vivo,
// painel de operações — sem polling a cada 3 segundos</pre>
<p>Mutations são as escritas (criar, atualizar, deletar), sempre via variáveis tipadas — o documento nunca embute valores crus interpolados, o que fecha a porta de injection por construção. Subscriptions invertem a direção: o cliente assina um evento e o servidor empurra via WebSocket quando ele ocorre — chat, feed ao vivo, notificações. A ressalva arquitetural é real: subscriptions mantêm conexão persistente, o que pede atenção a balanceamento e ao armazenamento do <em>pubsub</em> entre instâncias (Redis pub/sub em produção multi-instância).</p>
<h2>5. Erros, nullables e o contrato de evolução</h2>
<ul>
<li><strong>Erros parciais:</strong> um campo que falha devolve <code>null</code> naquele ponto e registra em <code>errors[]</code> — o resto da resposta chega normalmente. O cliente decide: mostrar o parcial ou tratar como erro total.</li>
<li><strong>Nullables como estratégia:</strong> campos novos nascem nuláveis; promover a <code>!</code> depois é breaking change. Regra de ouro da evolução: adicione, nunca remova nem estreite, sem janela de depreciação.</li>
<li><strong>Introspection:</strong> a capacidade do servidor de descrever o próprio schema — é o que alimenta o playground. Em produção, pode ser desligada por segurança (ver aula seguinte).</li>
</ul>
<div class="tip">💡 Ferramentas do ecossistema: <strong>Apollo Server/Client</strong> (os mais maduros, com cache normalizado no cliente), <strong>GraphQL Yoga</strong> (servidor leve, spec completa, sobe em minutos), <strong>GraphiQL/Altair</strong> (playground interativo — documentação viva do schema) e <strong>codegen</strong>, que gera tipos TypeScript a partir do schema e elimina bugs de nome entre front e back em tempo de compilação.</div>
<div class="tip">💡 Comece certo: graphql.org/learn é o tutorial oficial e excelente. Monte um schema de blog (usuários, posts, comentários) com Yoga + SQLite num fim de semana — subscriptions, mutations e resolvers preguiçosos aprendidos na prática valem mais que qualquer slide.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe o schema de um blog (Usuario, Post, Comentario) com Query, Mutation e Subscription de <code>postCriado</code>, respeitando non-null apenas no que é garantido pelo banco.</li>
<li>Implemente os resolvers com Yoga + SQLite: <code>Query.usuario</code>, <code>Mutation.publicarPost</code> exigindo usuário no contexto e <code>Usuario.posts</code> como resolver de campo preguiçoso.</li>
<li>Escreva uma mutation com variáveis tipadas, uma query aninhada profunda pedindo autor dos comentários, e gere os tipos TypeScript do cliente com codegen.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>REST serve formato fixo (over/under-fetching, cascatas); GraphQL deixa o cliente declarar a árvore exata numa requisição só.</li>
<li>Schema SDL tipado é o contrato validável: <code>!</code> marca non-null, variáveis tipam entradas, evolução por adição evita versões <code>/v2/</code>.</li>
<li>Resolvers executam por campo, preguiçosamente: campo não pedido não vira consulta; contexto carrega auth e loaders da requisição.</li>
<li>Mutations com variáveis fecham injection por design; subscriptions empurram eventos via WebSocket (chat, tempo real).</li>
<li>Erros são parciais por campo (<code>null</code> + <code>errors[]</code>); schema é superfície pública — nunca exponha a tabela inteira.</li>
<li>Apollo, Yoga, GraphiQL e codegen formam a stack prática: servidor maduro, playground vivo e tipos gerados no cliente.</li>
</ul>`,
'gql-2': `<p><strong>Nesta aula, você vai aprender:</strong> a resolver o vilão número um do GraphQL em produção (o problema N+1 e a cura com DataLoader: batching + cache por requisição), a defender a API contra queries maliciosas com depth limit, complexity analysis e rate limiting, a autenticar via contexto com Bearer JWT e diretivas, a paginar do jeito certo com cursores Relay — e a matriz honesta de decisão REST vs GraphQL para não pagar infra-complexidade onde ela não se paga.</p>
<h2>1. O vilão nº 1: N+1 queries (e a cura chamada DataLoader)</h2>
<pre>// O CENÁRIO: cliente pede 100 posts com o autor de cada um
//  1 query lista os 100 posts
//  → resolver Post.autor roda 100x (1 por post)
//  → cada execução busca 1 usuário = 101 consultas no total!

// A CURA: DataLoader (batching + cache POR REQUISIÇÃO)
import DataLoader from 'dataloader'

const userLoader = new DataLoader(async (ids) =&gt; {
  const users = await db.usuarios.whereIn('id', ids) // 1 query só!
  const byId = new Map(users.map(u =&gt; [u.id, u]))
  return ids.map(id =&gt; byId.get(id) ?? null)          // ordem importa!
})

// criado por requisição, dentro do context do servidor:
context: async ({ req }) =&gt; ({ userLoader: new DataLoader(batchUsers) })

// resolver vira 1 linha:
Post: {
  autor: (post, _, { userLoader }) =&gt; userLoader.load(post.autorId),
}</pre>
<p>O N+1 nasce da mesma preguiça elegante que é a força do GraphQL: o resolver de campo roda uma vez por pai. Pediu 100 posts com autor? São 100 buscas individuais — em desenvolvimento com 5 linhas parece rápido; em produção com 10 mil posts vira uma rajada que derruba o banco. O <strong>DataLoader</strong> resolve juntando as chamadas do mesmo tick do event loop num lote único: em vez de 100 <code>SELECT ... WHERE id = ?</code>, ele emite um <code>WHERE id IN (...)</code> só, e ainda memoiza por requisição (pedir o mesmo autor duas vezes na mesma query custa uma busca). Duas regras de implementação: o array devolvido precisa vir <strong>na mesma ordem dos ids pedidos</strong> (mapeie por id, não devolva na ordem do banco), e o loader é <strong>por requisição</strong> — instância global vazaria dados entre usuários.</p>
<h2>2. Depth e complexity limits: a defesa contra queries hostis</h2>
<pre>// query maliciosa: aninhamento infinito explora resolvers preguiçosos
{ usuario { amigos { amigos { amigos { amigos { ... } } } } } }
// profundidade 100 = milhares de resolvers por requisição — DoS declarativo

// DEFESAS em produção:
queryComplexity: (query) =&gt; limitar custo total (ex: 500 pontos)
  // campo caro (lista grande, resolver pesado) custa mais pontos
maxDepth: 10                          // teto de aninhamento
rate limiting por IP/token            // requisições por minuto
timeout de query                      // mata execução longa
persisted queries em clientes próprios // só hashes pré-registrados executam

// e o óbvio que esquecem:
playground/introspection DESLIGADOS em produção (só staging)</pre>
<p>Diferente do REST, em que o servidor controla o custo de cada endpoint, no GraphQL <strong>o cliente escreve o programa que o servidor executará</strong> — e um cliente hostil (ou só mal otimizado) pode escrever um programa caríssimo. As defesas são em camadas: <strong>depth limit</strong> corta aninhamento patológico; <strong>complexity analysis</strong> soma o custo estimado de cada campo (listas e resolvers pesados pesam mais) e rejeita acima do teto; <strong>rate limit</strong> por IP/token e timeout fecham o cerco no tempo. Para apps próprios, <em>persisted queries</em> (só hashes de queries pré-registradas rodam) eliminam a superfície por completo — é o padrão de clientes mobile sérios.</p>
<div class="tip">⚠ Checklist de hardening que ninguém pode esquecer: introspecção desligada, playground fora de produção, depth ≤ 10–15, complexity com teto público documentado, timeout por operação e rate limit por identidade. GraphQL sem essa camada não é "API moderna" — é um amplificador de DoS com boa documentação.</div>
<h2>3. Autenticação: Bearer no contexto, checagem no resolver</h2>
<pre>// header padrão de qualquer API moderna: Authorization: Bearer {jwt}
const server = createYoga({
  context: async ({ request }) =&gt; {
    const header = request.headers.get('authorization') ?? ''
    const token = header.replace('Bearer ', '')
    const user = token ? verificarJwt(token) : null // lança ou null se inválido
    return { user, userLoader: new DataLoader(batchUsers) }
  },
})

// resolver protege campo a campo:
Mutation: {
  publicarPost: (_, dados, { user }) =&gt; {
    if (!user) throw new GraphQLError('Não autenticado', { extensions: { code: 'UNAUTHENTICATED' } })
    if (!user.podePublicar) throw new GraphQLError('Sem permissão', { extensions: { code: 'FORBIDDEN' } })
    return db.posts.create({ data: { ...dados, autorId: user.id } })
  },
}
// alternativa declarativa: diretiva @auth(requires: ADMIN) no schema + wrapper de resolvers</pre>
<p>A autenticação GraphQL segue o padrão universal das APIs: o cliente manda <code>Authorization: Bearer {jwt}</code>, o servidor valida a assinatura e a expiração na criação do contexto e injeta o usuário em <code>context.user</code> — disponível para todos os resolvers daquela requisição, junto dos loaders. A autorização fina (quem pode fazer o quê) mora no resolver ou numa diretiva <code>@auth</code> aplicada ao schema: campo sensível nasce protegido por padrão, e o erro volta tipado (<code>UNAUTHENTICATED</code> 401 vs <code>FORBIDDEN</code> 403), permitindo ao front reagir certo — redirecionar para login ou mostrar "sem permissão".</p>
<h2>4. Paginação do jeito certo: cursores Relay Connection</h2>
<pre>type PostConnection {
  edges: [PostEdge!]!
  pageInfo: PageInfo!
  totalCount: Int
}
type PostEdge {
  cursor: String!     # marcador opaco da posição (base64 de id/ordenação)
  node: Post!
}
type PageInfo {
  hasNextPage: Boolean!
  endCursor: String
}
type Query {
  posts(first: Int = 20, after: String): PostConnection!
}

// cliente pagina sem OFFSET:
// { posts(first: 20, after: "eyJpZCI6NDB9") { edges { node { titulo } } pageInfo { hasNextPage endCursor } } }</pre>
<p>Paginação por <code>OFFSET</code> degrada quadraticamente em tabelas grandes (o banco lê e descarta milhões de linhas a cada página) e quebra com inserções concorrentes. O padrão <strong>Relay Connection</strong> usa cursores opacos: <code>first: 20, after: "cursor"</code> pede os próximos 20 <em>a partir daquela posição</em>, traduzido internamente para <code>WHERE id &gt; ultimo ORDER BY id LIMIT 21</code> — custo constante por página, estável com dados novos chegando. O <code>pageInfo</code> diz se há mais páginas e qual o cursor seguinte, e a estrutura <code>edges/node</code> padroniza clientes de listas infinitas em qualquer linguagem.</p>
<h2>5. REST vs GraphQL: a matriz honesta de decisão</h2>
<pre>REST vence quando:
  - API pública simples, poucos clientes, contrato estável
  - cache HTTP/CDN é o ganho principal (GETs cacheáveis por URL)
  - upload/download de arquivos, webhooks, integrações triviais
  - equipe pequena sem folga para operar proteções extras

GraphQL vence quando:
  - app próprio com N telas (web + mobile) pedindo formatos distintos
  - agregações profundas (dashboard montado de 6 origens)
  - equipes que querem contrato tipado versionável por adição
  - clientes com banda cara (mobile) onde over-fetching dói no bolso

CUSTO REAL do GraphQL: depth/complexity/cache/DataLoader
não vêm de graça — é infra que o REST já resolve com CDN e HTTP.</pre>
<p>Não existe vencedor universal — existe <strong>custo total de propriedade</strong>. O REST traz de brinde um ecossistema de cache HTTP maduro (CDN serve GET público sem tocar no servidor), semântica de status testada por décadas e a curva de aprendizado mais baixa do mercado. O GraphQL cobra pedágio: você ganha flexibilidade de consulta e contrato tipado, e paga com DataLoader, limites de profundidade/complexidade, cache próprio no cliente e uma superfície de abuso que precisa ser defendida ativamente. A pergunta que decide: "teremos três clientes com telas radicalmente diferentes e agregações profundas?" Se sim, o pedágio se paga. Se o produto é "CRUD público com cache", REST puro entrega mais com menos equipe.</p>
<div class="tip">💡 No currículo, "GraphQL + DataLoader + autenticação JWT + limites de complexidade" é diferencial real: pouquíssimas vagas pedem GraphQL e quase ninguém sabe fazê-lo seguro. Estude sobre um schema que você já domina (blog, loja) — some o N+1 resolvido e o hardening, e você está acima de 95% dos tutoriais.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reproduza o N+1 listando 50 posts com autor, conte as queries no log do banco e elimine-as com DataLoader — confirmando 2 consultas no total e cache de autor repetido na mesma requisição.</li>
<li>Adicione as defesas completas: depth máximo, complexity com teto, rate limit por token e introspecção desligada em ambiente de produção.</li>
<li>Exponha <code>posts</code> como Relay Connection (<code>edges</code>, <code>pageInfo</code>, cursor opaco) e consuma duas páginas consecutivas num scroll infinito sem OFFSET.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>N+1 é o preço da preguiça de resolvers de campo; DataLoader cura com batching (<code>IN</code> único) + cache por requisição, devolvendo na ordem pedida.</li>
<li>GraphQL dá ao cliente o poder de escrever o programa: depth limit, complexity analysis, rate limit, timeout e persisted queries são defesa obrigatória.</li>
<li>Auth entra pelo contexto (<code>Bearer JWT</code> validado uma vez) e se aplica no resolver/diretiva, com erros tipados 401/403.</li>
<li>Paginação Relay por cursores opacos troca OFFSET degradante por custo constante e estabilidade sob inserções.</li>
<li>Decisão honesta: REST para API pública/cacheável/simples; GraphQL para múltiplos clientes, agregações profundas e contrato tipado — pagando a infra de proteção.</li>
</ul>`,
'mic-1': `<p><strong>Nesta aula, você vai aprender:</strong> a verdade incômoda sobre microsserviços (não é objetivo, é meio — e começa-se pelo monolito modular), os quatro critérios que justificam extrair serviços, o plano de migração gradual pelo padrão Strangler Fig com bounded contexts de DDD, a comunicação síncrona vs assíncrona (HTTP/gRPC, filas e eventos Kafka) e os padrões essenciais — API Gateway, Service Discovery, Circuit Breaker, Saga e Outbox.</p>
<h2>1. A verdade que ninguém conta em tutorial</h2>
<p>Microsserviços <strong>não são o objetivo — são um meio</strong> para dois fins específicos: escalar partes do sistema independentemente e permitir que muitas equipes deployem sem colidir. Netflix e Amazon pagam o preço operacional porque têm centenas de engenheiros e tráfego global; uma startup de cinco devs com vinte microsserviços paga o mesmo preço (observabilidade distribuída, deploys coordenados, transações quebradas em sagas, rede no caminho crítico de tudo) sem colher nenhum dos dois benefícios. A regra que separa arquitetos sênior de entusiasta é simples: <strong>comece com um monolito modular bem dividido; extraia serviços quando a dor aparecer, um de cada vez.</strong> O monolito modular guarda a velocidade de um deploy só com fronteiras internas claras — e cada extração futura vira um refator, não uma reescrita.</p>
<p>Pense no monolito como um <strong>food truck bem organizado</strong>: um dono, uma cozinha, cardápio enxuto — entrega rápido e muda o giro em minutos. Microsserviços são a <strong>praça de alimentação</strong>: cada loja escala e abre seu horário, mas você precisa de segurança, limpeza comum, estacionamento e uma administração central. Para cinco clientes por dia, a praça é prejuízo travestido de arquitetura.</p>
<h2>2. Quando microsserviços realmente valem a pena</h2>
<ul>
<li><strong>Equipes grandes que colidem no mesmo deploy:</strong> 40 devs num monolito só = fila de merge, release train atrasado, um bug de um time bloqueando o deploy de todos. Serviços separados desacoplam o calendário de entrega.</li>
<li><strong>Componentes com escalas muito diferentes:</strong> processamento de foto/vídeo consome 50x mais CPU que o checkout; escalar o todo para atender a parte é queimar dinheiro — escalar só o serviço pesado é economia direta.</li>
<li><strong>Tecnologias heterogêneas por domínio:</strong> núcleo transacional em Java, ML em Python, tempo real em Go — cada bounded context com a stack que sua natureza pede, sem guerra de framework.</li>
<li><strong>Isolamento de falhas em função crítica:</strong> se o chat de recomendação cair, o pagamento precisa continuar de pé. Serviço isolado falha sozinho; módulo do monolito derruba o processo inteiro.</li>
<li><strong>Conformidade e fronteiras de segurança:</strong> dados de pagamento segregados por exigência regulatória não devem morar no mesmo deploy do blog público.</li>
</ul>
<p>O inverso também precisa ser dito em voz alta: se você é um time pequeno, o produto ainda não achou tração e o gargalo é <em>descobrir o que construir</em>, microsserviços são imposto operacional sobre a única vantagem que você tem — velocidade. A literatura chama de <strong>monólito distribuído</strong> o pior dos mundos: todos os custos de distribuir sem nenhum benefício de desacoplar, porque os serviços deployam juntos, compartilham banco e falham juntos.</p>
<h2>3. Como quebrar um monolito: Strangler Fig passo a passo</h2>
<ol>
<li><strong>Monolito modular primeiro:</strong> divida o código em módulos por domínio com fronteiras respeitadas (módulo de pedidos não acessa tabela do módulo de estoque direto — só pela API interna do módulo vizinho).</li>
<li><strong>Identifique bounded contexts (DDD)</strong> — catálogo, pedidos, pagamentos, estoque, usuários: cada um com seu modelo de linguagem ("cliente" no contexto vendas é outra coisa que "cliente" no suporte).</li>
<li><strong>Extraia um serviço por vez</strong>, começando pelo de menor risco e maior dor (notificações e e-mails são o clássico primeiro candidato: desacoplados por natureza).</li>
<li><strong>Interponha gateway/proxy:</strong> a URL pública continua a mesma; o gateway roteia o contexto extraído para o serviço novo e o restante fica no monolito — usuários não percebem nada.</li>
<li><strong>Nunca faça big bang rewrite:</strong> reescrever tudo em paralelo é a forma mais confiável de atrasar o produto por um ano. Migração gradual, serviço a serviço, com o sistema vivo o tempo todo.</li>
</ol>
<pre>// O roteamento Estrangulador na prática (o cliente nunca percebe):
cliente → API Gateway (URL pública inalterada)
            ├─ /api/catalogo/*   → serviço de catálogo (extraído)
            ├─ /api/notificacoes/* → serviço de e-mail (extraído)
            └─ /api/pedidos/*    → monolito modular (ainda não extraído)

// cada rota migra quando o serviço novo estiver provado atrás do gateway;
// rollback = apontar a rota de volta ao monolito (minutos, não dias)</pre>
<p>O nome Strangler Fig vem da árvore que cresce sobre a antiga e a substitui sem derrubá-la: o serviço novo nasce pequeno ao redor do monolito, absorve tráfego por uma rota de cada vez e, no fim, o tronco antigo pode ser removido. A disciplina crítica está no passo 1 — sem módulos internos bem desenhados, "extrair" vira cirurgia sem anatomia: ninguém sabe o que puxa o quê.</p>
<h2>4. Comunicação: síncrona para respostas, eventos para fatos</h2>
<pre>SÍNCRONA (request/response) — quando precisa da resposta AGORA:
  HTTP/REST   → simples, depurável, cacheável; JSON verboso
  gRPC        → protobuf binário, contratos tipados, streaming;
                ~10x mais rápido que JSON em chamadas internas

ASSÍNCRONA (mensagens/eventos) — quando o fato basta:
  Filas (RabbitMQ/SQS)   → COMANDO: "processe este pedido"
                            (1 consumidor, retry, ordem por fila)
  Eventos (Kafka)        → FATO: "pedido criado em 2026-..."
                            (N consumidores independentes lêem o mesmo log:
                             estoque, e-mail, analytics, antifraude)

Regra de bolso: entre serviços, prefira EVENTOS.
Se o serviço de e-mail cair, o pedido já foi criado — nada quebra.
Chamada síncrona em cadeia: se o e-mail cair, o checkout inteiro cai junto.</pre>
<p>A distinção que organiza a arquitetura: <strong>comando</strong> pede trabalho ("processe o pedido X") e normalmente tem um dono executor; <strong>evento</strong> anuncia um fato que já aconteceu ("o pedido X foi criado") e qualquer número de interessados reage sem o publicador saber quem são. Essa assimetria é o desacoplamento que torna microsserviços viáveis: o serviço de pedidos publica <code>PedidoCriado</code> uma única vez, e estoque baixa, e-mail sai, analytics conta e antifraude vigia — cada um no seu ritmo, cada um podendo cair sem derrubar os outros. Chamadas síncronas em cadeia criam o temido <strong>acoplamento temporal</strong>: todos precisam estar de pé ao mesmo tempo, e a disponibilidade do conjunto é o produto das disponibilidades individuais.</p>
<h2>5. Os padrões essenciais (e o problema que cada um resolve)</h2>
<ul>
<li><strong>API Gateway:</strong> uma porta de entrada — roteamento para serviços, autenticação central, rate limiting, TLS e agregação de respostas. Cliente fala com um endereço só.</li>
<li><strong>Service Discovery:</strong> instâncias sobem e descem o tempo todo; registro de serviços (Consul, etcd, DNS do Kubernetes) permite encontrar "onde está o serviço de estoque agora" sem IP fixo.</li>
<li><strong>Circuit Breaker:</strong> dependência falhando repetidamente → circuito abre e falha rápido, dando respiro ao serviço doente em vez de afogar o chamador em timeouts.</li>
<li><strong>Saga:</strong> transação distribuída sem lock global — sequência de passos locais (criar pedido → reservar estoque → cobrar) com ações compensatórias em caso de falha (cancelar reserva, estornar).</li>
<li><strong>Transactional Outbox:</strong> grava o fato na tabela local <em>na mesma transação</em> do dado e um relay publica depois — elimina o fantasma " salvou no banco mas o evento se perdeu" (e o inverso).</li>
<li><strong>Database per Service:</strong> cada serviço dono do seu schema; ninguém acessa a tabela do vizinho — integrações só por API/eventos.</li>
</ul>
<pre>// Saga de pedido com compensações (transação distribuída sem lock global):
passo 1: criar pedido            → compensação: cancelar pedido
passo 2: reservar estoque        → compensação: liberar reserva
passo 3: cobrar pagamento        → compensação: estornar cobrança
passo 4: confirmar e notificar   → (ponto de não-retorno: fato consumado)

// Outbox: o passo grava dado + evento na MESMA transação local;
// um relay publica o evento depois — nunca "salvou mas não publicou"</pre>
<div class="tip">⚠ Anti-padrão nº 1 de quem começa: <strong>microsserviços com banco compartilhado</strong>. Se dois serviços leem a mesma tabela, eles estão acoplados pelo schema — qualquer alteração vira deploy coordenado e você recriou o monolito com rede no meio, pagando latência de rede pelo privilégio. Um serviço, um banco.</div>
<h2>6. O mapa para estudar de verdade</h2>
<p>Arquitetura distribuída é um campo com literatura sólida, e uma leitura organiza todas as outras: <strong>"Designing Data-Intensive Applications"</strong>, de Martin Kleppmann — consistência, replicação, particionamento, streaming e o vocabulário exato para qualquer entrevista sênior. Some a isso os catálogos de padrões (Saga, Outbox, CQRS, Event Sourcing) e você passa a enxergar sistemas grandes como composições de peças conhecidas, não como mágica inatingível.</p>
<div class="tip">💡 Exercício mental que fixa tudo: desenhe o seu e-commerce atual como monolito modular (catálogo, carrinho, pedidos, pagamentos, notificações). Para cada extração candidata, responda: "que dor esta extração cura, e que custo operacional ela cobra?" Se não houver dor nomeável, não extraia.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Pegue um sistema monolítico de estudo (CRUD completo) e redesenhe-o como monolito modular: liste módulos, fronteiras e o que cada módulo expõe — sem rede, sem serviços separados ainda.</li>
<li>Escolha o primeiro serviço a extrair (notificações é o candidato clássico), desenhe o evento <code>PedidoCriado</code> com payload e os consumidores interessados, e justifique comando vs evento para cada integração.</li>
<li>Desenhe a saga completa de um pedido (criar → reservar estoque → cobrar → confirmar) nomeando a compensação de cada passo em caso de falha.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Microsserviços são meio, não objetivo: velocidade de deploy por equipe e escala independente são os benefícios; o resto é custo operacional.</li>
<li>Justificativas reais: colisão de deploys, escalas divergentes, stacks heterogêneas, isolamento de falhas crítico, segregação regulatória.</li>
<li>Comece monolito modular; migre por Strangler Fig: bounded contexts, um serviço por vez, gateway roteando, nunca big-bang rewrite.</li>
<li>Comunicação: síncrona (HTTP/gRPC) para resposta imediata; filas para comandos, eventos Kafka para fatos — prefira eventos entre serviços.</li>
<li>Padrões: API Gateway, Service Discovery, Circuit Breaker, Saga com compensação, Outbox transacional, um banco por serviço.</li>
<li>Banco compartilhado entre serviços é monolito distribuído: o pior dos dois mundos.</li>
</ul>`,
'mic-2': `<p><strong>Nesta aula, você vai aprender:</strong> a desenhar para a falha inevitável — circuit breaker em três estados, retry com backoff exponencial e jitter, timeout universal, bulkhead e degradação graciosa; os três pilares da observabilidade (logs estruturados, métricas com golden signals, traces distribuídos) e a cultura SLI/SLO/SLA com error budget; e as duas ferramentas de correção em sistemas distribuídos — idempotência com chave e consistência eventual honesta.</p>
<h2>1. Resiliência: o sistema vai falhar, a questão é quando</h2>
<pre>Circuit Breaker (máquina de 3 estados):
  CLOSED  (normal)     → falhas passam; contador de erros sobe
        erros &gt; limiar (ex: 50% em 20 chamadas)
  OPEN    (falha rápido) → rejeita sem tentar: protege o serviço doente
        após timeout (ex: 30s)
  HALF-OPEN            → deixa 1 chamada de teste passar
        sucesso → CLOSED      falha → OPEN (recomeça o timeout)

Retry com BACKOFF exponencial + jitter:
  tentativas em 1s, 2s, 4s, 8s... (+ aleatório p/ evitar "thundering herd")
  ⚠ retry só em operação IDEMPOTENTE (senão cobra o cliente 2x!)

Timeout em TODA chamada externa — sem timeout, espera é infinita
  e um serviço lento vira um serviço morto por tabela.

Bulkhead (anteparo de navio): pools de threads/conexões separados —
  o pool do pagamento não é consumido pela lentidão do buscador.

Degradação graciosa: recomendação fora do ar?
  mostra "mais vendidos" no lugar — sistema "pior, mas de pé"
  vale infinitamente mais que sistema perfeito e caído.</pre>
<p>Em sistema distribuído a pergunta mental muda de "e se falhar?" para "quando falhar, quanto do estrago eu contenho?". O <strong>circuit breaker</strong> é a contenção temporal: detectou padrão de falha, abre o circuito e falha na hora — paradoxalmente, falhar rápido <em>protege</em> os dois lados (o doente descansa, o chamador libera recursos e pode degradar). O <strong>retry com backoff exponencial e jitter</strong> é a contenção da instabilidade transitória: tenta de novo espaçando cada vez mais, com aleatoriedade para que mil clientes não retomem juntos e derrubem o serviço que mal se levantou. <strong>Timeout universal</strong> é a regra sem exceção: chamada sem timeout é dívida que vence em cascata. E o <strong>bulkhead</strong> — compartimentos estanques como no navio — garante que o incêndio fique num compartimento só.</p>
<div class="tip">⚠ A regra que protege o bolso do cliente e o seu emprego: retry <strong>somente</strong> em operação idempotente. Repetir um POST de cobrança sem chave de idempotência é cobrar duas vezes com a melhor das intenções. Timeout, retry e breaker são configurados por integração — nunca por achismo global.</div>
<h2>2. Observabilidade: os três pilares sem os quais você anda no escuro</h2>
<pre>LOGS estruturados (JSON, sempre com trace_id):
  {"ts":"...","level":"ERROR","trace_id":"8f3a...","servico":"pedidos",
   "msg":"estoque recusou reserva","pedido_id":12345}
  → pesquisável, correlacionável entre serviços pela MESMA corrente

MÉTRICAS (Prometheus): os 4 golden signals por serviço
  Latência (p50/p95/p99 — nunca só a média!), Tráfego, Erros, Saturação
  → alerta dispara ANTES do cliente reclamar

TRACES (OpenTelemetry): a jornada completa de 1 requisição
  gateway → auth → pedidos → estoque → pagamento
  → a cascata visual mostra onde os 800ms se perderam, span a span

Sem os três: incidente vira arqueologia às 3h da manhã com print de terminal.</pre>
<p>Observabilidade é a capacidade de responder perguntas sobre o sistema que você <em>não previu</em> fazer — exatamente o que logs de texto livre e prints não entregam. <strong>Logs estruturados</strong> com <code>trace_id</code> costuram serviços distintos numa única história pesquisável. <strong>Métricas</strong> pelos quatro golden signals (latência em percentis p95/p99 — a média esconde o sofrimento dos 5% piores —, tráfego, erros e saturação) viram alerta antes da reclamação. <strong>Traces distribuídos</strong> desenham a cascata de spans da requisição: você vê, sem adivinhar, em qual salto os milissegundos evaporaram. Juntos, os três são a diferença entre "o sistema está lento" (opinião) e "o span de estoque no serviço X consome 700 ms desde o deploy das 14h" (diagnóstico).</p>
<h2>3. SLI, SLO, SLA e error budget: a cultura da confiabilidade</h2>
<pre>SLI (indicador): a métrica — "99,9% das requisições &lt; 300ms"
SLO (objetivo interno): a meta — "SLI ≥ 99,9% em 30 dias"
SLA (contrato): compromisso com o cliente, com penalidade financeira

Error budget: 0,1% de 30 dias ≈ 43 minutos de "tempo para errar"
  budget sobrando → pode lançar feature arriscada, experimentar
  budget queimado → congela features, foco total em estabilidade

É o equilíbrio SRE em uma frase: confiabilidade é recurso
que se gasta deliberadamente, não perfeição infinita.</pre>
<p>A engenharia de confiabilidade (SRE, do Google) transformou disponibilidade em <strong>orçamento negociável</strong>. O SLO define quanto de falha o produto tolera (99,9% ≈ 43 minutos/mês); enquanto houver orçamento, o time pode lançar feature rápido e gastar uma fatia dele; quando o orçamento acaba, a conversa muda — nada novo entra até a confiabilidade voltar. O SLI mede o que o usuário sente (latência percebida, taxa de sucesso), o SLA é o contrato jurídico com penalidade, e o SLO é a meta interna mais exigente que o SLA. Essa cultura resolve o cabo de guerra eterno entre produto ("lança!") e operação ("não lança!") com um número que ambos respeitam.</p>
<h2>4. Idempotência e consistência eventual: as duas verdades distribuídas</h2>
<pre>// Idempotency-Key: seguro contra retry duplicado em pagamentos
POST /pagamentos
Idempotency-Key: 6f1c9a2e-... (UUID gerado pelo cliente)
→ 1ª vez: processa, grava resultado associado à chave
→ retry com a MESMA chave: devolve o resultado guardado, NÃO cobra de novo
→ chaves expiram por TTL (ex: 24h); payload divergente na mesma chave = 409

// Consistência eventual é o NORMAL distribuído:
"pedido criado" publicado → estoque confirma em segundos
→ UI mostra "processando..." com honestidade
→ nunca minta: dado ainda não confirmado não é dado confirmado

// Outbox garante o par (dado + evento) na mesma transação local.</pre>
<p>Dois mecanismos sustentam a corretude quando não há transação global. A <strong>idempotência por chave</strong> torna retries seguros: o cliente gera uma <code>Idempotency-Key</code> (UUID) por intenção de pagamento; o servidor grava a chave com o resultado na primeira execução e, diante de repetição, devolve o resultado guardado sem reprocessar — a cobrança acontece exatamente uma vez, por mais que a rede repita. E a <strong>consistência eventual</strong> é tratada com honestidade de interface: entre "pedido criado" e "estoque confirmado" existe uma janela de segundos em que a UI mostra "processando..." — fingir sincronia onde há fila é mentir para o usuário e gerar suporte.</p>
<h2>5. A stack prática de estudo</h2>
<ul>
<li><strong>Orquestração:</strong> Kubernetes — serviços, escalonamento, self-healing (o curso de DevOps da Academy destrincha o caminho).</li>
<li><strong>Mensageria:</strong> Kafka para eventos duráveis/replay, RabbitMQ/SQS para filas de comando com roteamento flexível.</li>
<li><strong>Observabilidade:</strong> Prometheus (métricas) + Grafana (dashboards/alertas) + Loki (logs) + Tempo/Jaeger (traces) — a trinca Grafana/Loki/Tempo sobrevive a qualquer nuvem.</li>
<li><strong>Contratos versionados:</strong> OpenAPI para REST, schema protobuf para gRPC, schema de eventos com compatibilidade testada no CI.</li>
<li><strong>Resiliência como biblioteca:</strong> Resilience4j (Java), Polly (.NET), tenacity (Python) — breaker, retry e bulkhead declarativos.</li>
</ul>
<p>Montar essa stack em laboratório (um docker-compose com dois serviços, Kafka, Prometheus e Grafana) ensina mais sobre sistemas distribuídos que um semestre de teoria: você vê o breaker abrir, o trace atravessar três serviços e a métrica de saturação subir quando injeta lentidão de propósito. <em>Chaos engineering</em> — matar instâncias em homologação para provar contenção — é a versão profissional desse aprendizado.</p>
<div class="tip">💡 Teste rápido de maturidade arquitetural: aponte para qualquer dependência externa do sistema e pergunte "onde estão timeout, retry com backoff, circuit breaker e dashboard?". Se faltar um dos quatro, o sistema tem uma data marcada com as 3h da manhã — e o incidente vai cobrar a dívida com juros.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Implemente um circuit breaker de três estados (CLOSED/OPEN/HALF-OPEN) protegendo a chamada ao serviço de estoque, com timeout de 2s e fallback para "estoque indisponível no momento".</li>
<li>Implemente <code>Idempotency-Key</code> num endpoint de pagamento simulado: mesma chave retorna o mesmo resultado sem reprocessar; mesma chave com payload diferente retorna 409.</li>
<li>Suba Prometheus + Grafana apontando para um serviço instrumentado e crie dashboards dos 4 golden signals com alerta de latência p99.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Resiliência: breaker (3 estados) falha rápido para proteger; retry com backoff+jitter só em idempotentes; timeout universal; bulkhead compartimenta; degradação graciosa mantém de pé.</li>
<li>Observabilidade em 3 pilares: logs JSON com trace_id, métricas (golden signals, p95/p99) e traces OpenTelemetry ponta a ponta.</li>
<li>SLI/SLO/SLA e error budget transformam confiabilidade em recurso orçado: sobrou, lança; acabou, estabiliza.</li>
<li>Idempotência por chave torna retry seguro em pagamentos; consistência eventual pede UI honesta ("processando...").</li>
<li>Stack de estudo: Kubernetes + Kafka/RabbitMQ + Prometheus/Grafana/Loki/Tempo + contratos versionados.</li>
</ul>`,
'w3-1': `<p><strong>Nesta aula, você vai aprender:</strong> o que um smart contract realmente é (programa determinístico e imutável executado por uma rede, com dinheiro real em risco), a escrever e entender seu primeiro contrato Solidity completo — estado, eventos, construtor, visibilidade e controle de acesso —, o vocabulário operacional do EVM (<code>msg.sender</code>, <code>msg.value</code>, <code>require</code>, <code>mapping</code>, <code>modifier</code>, gas) e o padrão ERC-20 com OpenZeppelin, além das ferramentas do desenvolvedor on-chain.</p>
<h2>1. O que é um smart contract (e por que ele muda o jogo)</h2>
<p>Um smart contract é um <strong>programa que roda numa blockchain pública</strong> — Ethereum e suas redes-irmãs (EVM) são as principais. Três propriedades definem tudo o resto. É <strong>determinístico</strong>: todos os nós executam o mesmo código e chegam ao mesmo resultado para a mesma entrada, o que permite consenso sem autoridade central. É <strong>imutável após o deploy</strong>: o bytecode gravado no endereço não se edita — correções exigem novo contrato (ou arquiteturas de proxy upgradeável, um tema avançado). E é <strong>manipulado com dinheiro real</strong>: o contrato guarda e transfere ativos (ETH, tokens) sob custódia do próprio código; um bug não é um erro 500 — é perda irreversível de fundos. A Solidity, linguagem principal do ecossistema, tem sintaxe próxima do JavaScript/TypeScript, o que encurta a curva de quem já programa para a web.</p>
<p>Analogia precisa: um smart contract é uma <strong>máquina de venda automática de vidro blindado numa praça pública</strong>. As regras do que ela entrega estão visíveis para qualquer um auditar; ninguém consegue enfiar a mão e trocar o troco por fora — mas também ninguém consegue consertá-la depois de instalada sem trocar a máquina inteira. Código como lei, para o bem e para o mal.</p>
<h2>2. Seu primeiro contrato, linha a linha</h2>
<pre>// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Contador {
    uint256 public numero;              // estado público (storage) — custa gas gravar!
    address public dono;                // endereço de quem deployou

    event ContagemAtualizada(uint256 novo); // log on-chain barato p/ a UI ouvir

    constructor() {
        dono = msg.sender;              // quem chamou o deploy vira o dono
    }

    function incrementar() public {
        numero += 1;
        emit ContagemAtualizada(numero);
    }

    function resetar() external {       // external: só chamável de fora (mais barato)
        require(msg.sender == dono, "não é o dono"); // reverte se falhar
        numero = 0;
    }
}</pre>
<p>Leia o contrato como um cofre com regras impressas na porta. <strong>Estado</strong> (<code>numero</code>, <code>dono</code>) vive na <em>storage</em> da blockchain — persistente para sempre, replicado por milhares de nós: por isso gravar nela é a operação mais cara que existe (ver gas adiante). O <strong>constructor</strong> roda uma única vez, no deploy, e captura <code>msg.sender</code> — o endereço de quem chamou, que aqui vira o dono privilegiado. A função <code>resetar</code> combina <code>external</code> (visibilidade mais econômica para chamadas externas) com <code>require</code>: se a condição falhar, a transação reverte inteira e o gas restante é estornado. Cada incremento emite um <strong>evento</strong> — log barato e indexável que a interface escuta para atualizar a tela sem consultar o estado a cada segundo.</p>
<h2>3. O vocabulário operacional do EVM</h2>
<pre>msg.sender   → quem chamou a função: a "sessão" da blockchain
               (não há login: a assinatura da carteira É a identidade)
msg.value    → ETH enviado JUNTO com a chamada, em wei
               (1 ether = 10^18 wei — wei é a menor unidade)
msg.block.number / block.timestamp → contexto do bloco atual

require(condicao, "mensagem") → se false, REVERTE tudo (estado volta atrás)
revert("motivo")            → reverte incondicionalmente
assert                      → invariante interna (uso raro, consome gas no erro)

mapping(address =&gt; uint256) public saldos;  // hash table: quem tem quanto
// mapping NÃO é iterável: não existe "listar todas as chaves" on-chain

modifier onlyOwner() {
    require(msg.sender == dono, "sem permissão");
    _;  // o _ marca ONDE o corpo da função entra
}

⚠ GAS: cada instrução/operação custa; storage é CARÍSSIMO.
   Otimização de gas é disciplina de design, não micro-otimização cosmética.</pre>
<p>Quatro conceitos aparecem em todo contrato sério. <code>msg.sender</code> é a identidade: não existe cookie nem sessão — a transação é assinada pela chave privada, e o endereço resultante é quem você é. <code>msg.value</code> carrega o pagamento embutido na chamada, sempre em wei. <code>require</code>/<code>revert</code> são o sistema de validação: condição falsa desfaz a transação inteira atomicamente (ou tudo acontece, ou nada) — a atomicidade é uma das grandes garantias que a blockchain oferece de graça. E <code>mapping</code> é a hash table fundamental para saldos e permissões, com a peculiaridade de não ser enumerável: para listar membros, você mantém um array paralelo ou indexa eventos com um indexador externo (The Graph).</p>
<h2>4. Visibilidade, tipos e segurança de aritmética</h2>
<pre>// tipos inteiros: uint256 (0 a 2^256-1), int128 (com sinal), address, bool, bytes32
// visibilidade: public (getter automático), private, internal, external
// payable: função que pode RECEBER ether (msg.value &gt; 0)

function depositar() external payable {
    saldos[msg.sender] += msg.value;    // Solidity 0.8+: overflow/underflow
}                                       // estouram com revert automático

// na 0.8+, aritmética tem "checked math" nativo:
// 2^256 - 1 + 1 NÃO envolve silenciosamente — a transação reverte.
// (contratos antigos, &lt;0.8, precisavam da biblioteca SafeMath)</pre>
<p>Desde a Solidity 0.8, três das classes de bug mais caras da história viraram erro de compilação/transação: overflow/underflow revertem automaticamente (antes era preciso colar SafeMath em toda conta), o construtor é explícito e funções que recebem ether declaram <code>payable</code>. Ainda assim, duas disciplinas continuam suas: <strong>visibilidade mínima</strong> (estado <code>private</code> por padrão; <code>public</code> gera getter e expõe leitura) e <strong>validação de chamador em toda função sensível</strong> — o histórico de hacks de acesso aberto é longo e didático (aula seguinte).</p>
<h2>5. ERC-20: o padrão que move a economia tokenizada</h2>
<pre>// use OpenZeppelin: código AUDITADO por milhões de dólares em produção.
// NUNCA reimplemente token na mão para dinheiro real.
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MeuToken is ERC20 {
    constructor() ERC20("Meu Token", "MTK") {
        // mint inicial: 1.000.000 tokens com 18 casas decimais
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }
}
// contrato pronto herda: transfer, approve/allowance, totalSupply,
// eventos Transfer/Approval — a mesma interface em toda carteira e DEX</pre>
<p>O ERC-20 padroniza a interface de tokens fungíveis (o mesmo comportamento em USDT, nas altcoins e em programas de fidelidade tokenizados): <code>transfer</code>, <code>approve</code> + <code>transferFrom</code> (gasto autorizado por terceiro), <code>balanceOf</code>, <code>totalSupply</code> e os eventos <code>Transfer</code>/<code>Approval</code>. Como toda carteira, câmbio e protocolo sabe falar essa interface, um token novo nasce interoperável. A regra de ouro da profissão: <strong>herde da OpenZeppelin</strong>, biblioteca auditada que segura bilhões — reimplementar transferência de tokens "para aprender" ou "para economizar gas" é a forma mais rápida de sumir com o dinheiro de alguém por um detalhe de allowance esquecido.</p>
<h2>6. Gas: a economia que governa o código</h2>
<p>Toda execução na EVM é paga em <strong>gas</strong>, uma unidade que precifica computação para impedir loops infinitos e spam: quem chama paga, o preço flutua com a demanda da rede (congestionamento em dia de lançamento popular pode multiplicar o custo por 10). Gravar um slot novo de storage custa ordens de magnitude mais que ler variável de memória; eventos são o mecanismo barato de registrar histórico; <code>external</code> costuma ser mais barato que <code>public</code> porque evita copiar arrays da calldata. O desenvolvedor Solidity pensa economicamente: estado permanente é caro, recomputar é barato, log é baratíssimo — e interface boa lê eventos em vez de varrer storage.</p>
<div class="tip">⚠ A regra que vale mais que qualquer outra nesta aula: <strong>nunca coloque dinheiro real num contrato que você escreveu sem auditoria profissional</strong>. Em web3, bug explorado = perda irreversível, sem suporte, sem estorno, sem "ligar para o banco". Estude e quebre tudo na testnet até o dia em que um auditor assine o relatório.</div>
<h2>7. Ferramentas do desenvolvedor</h2>
<pre>Remix (remix.ethereum.org): IDE no navegador, zero setup — comece aqui hoje
Hardhat / Foundry:          frameworks locais (testes, deploy, fork da rede, debug)
Sepolia (testnet):          ETH grátis via faucet para testar sem gastar nada
Etherscan:                  explorador — código-fonte verificado é PÚBLICO
Slither:                    análise estática (padrões perigosos antes do deploy)</pre>
<p>O fluxo de desenvolvimento é surpreendentemente familiar para quem vem da web: escreve, compila, testa localmente, deploya numa testnet com ether falso, verifica o código no explorador (qualquer pessoa pode auditar o que está rodando — transparência radical que o código proprietário tradicional não oferece) e só então considera a rede principal. O <strong>fork local</strong> (Hardhat/Foundry simulando a mainnet com estado real) permite testar contra contratos já deployados sem gastar um wei.</p>
<div class="tip">💡 Primeiro dia, sem instalar nada: abra o remix.ethereum.org, cole o contrato Contador desta aula, compile com a 0.8.24, deploye na VM JavaScript do Remix e chame <code>incrementar()</code> e <code>resetar()</code> pelos botões. Ver uma transação "confirmar" — mesmo simulada — fixa mais que uma hora de leitura.</div>
<h2>Exercício proposto</h2>
<ol>
<li>No Remix, compile e deploye o <code>Contador</code>: incremente, tente <code>resetar()</code> com outra conta e explique por que a chamada reverte com a mensagem.</li>
<li>Crie um <code>Cofre</code> com <code>mapping(address =&gt; uint256)</code> de saldos, função <code>depositar() payable</code>, <code>sacar()</code> com <code>require</code> de saldo e o padrão checks-effects-interactions.</li>
<li>Deploye um ERC-20 da OpenZeppelin na Sepolia, transfira entre duas contas de teste e localize a transação e o código verificado no Etherscan.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Smart contract = código determinístico, imutável e custodiando ativos reais na EVM; Solidity 0.8+ é a linguagem padrão com sintaxe JS-like.</li>
<li>Estado vive em storage (caro), eventos são logs baratos para a UI, <code>require</code> reverte atomicamente, <code>msg.sender</code>/<code>msg.value</code> são identidade e pagamento.</li>
<li><code>mapping</code> não é iterável; <code>modifier</code> reutiliza validação; aritmética 0.8+ tem checked math nativa.</li>
<li>ERC-20 padroniza tokens fungíveis interoperáveis — sempre via OpenZeppelin auditada, nunca reimplementada.</li>
<li>Gas precifica tudo: storage ≫ computação ≫ eventos; pensar economicamente é parte do design.</li>
<li>Remix → testnet Sepolia → Etherscan: fluxo de estudo sem custo, com transparência total do código deployado.</li>
</ul>`,
'w3-2': `<p><strong>Nesta aula, você vai aprender:</strong> a arquitetura completa de uma DApp (front-end React/Next, biblioteca de carteira, leitura indexada com The Graph e fluxo de assinatura via MetaMask), o essencial de ethers.js/viem para ler e escrever no contrato, os cinco hacks históricos que todo dev Solidity precisa conhecer para não repeti-los, a caixa de ferramentas de segurança profissional (análise estática, fuzzing, auditoria, bounties) e o mercado real de carreiras web3.</p>
<h2>1. DApp: a arquitetura front-end + contrato</h2>
<pre>Stack típica de produção:
  Frontend:  React/Next.js + wagmi/viem (ou ethers.js) para carteira e chamadas
  Contrato:  Solidity (OpenZeppelin) + Hardhat/Foundry (testes e deploy)
  Leitura:   The Graph — indexa eventos on-chain em GraphQL consultável
  Carteira:  MetaMask/WalletConnect — conecta, assina, paga o gas

FLUXO completo de uma ação:
  1. usuário conecta a carteira (endereço vira identidade)
  2. app lê estado on-chain (grátis, via nó/RPC)
  3. usuário CONFIRMA e assina a transação na carteira
  4. rede minera o bloco (segundos), gas é debitado
  5. contrato emite evento → UI atualiza ao ouvir o log
  // não há "botão salvar" no servidor: salvar = está no bloco, ou não está</pre>
<p>Uma DApp (aplicação descentralizada) inverte a arquitetura web clássica: <strong>não existe servidor de negócio confiável</strong>. A verdade mora no contrato, a identidade é a carteira (assinatura criptográfica substitui login/senha), a "atualização de banco" é uma transação pública paga em gas, e a leitura em escala não varre a cadeia inteira — um indexador como <strong>The Graph</strong> escaneia eventos e serve consultas GraphQL rápidas (histórico de transferências, listas de NFTs, rankings). O front-end, em compensação, é tecnologia web normal: React, Next, Tailwind — o que muda é a camada de conexão com a carteira e a disciplina de estados (conectando, aguardando assinatura, pendente no bloco, confirmada, revertida).</p>
<p>Pense na carteira como o <strong>caixa eletrônico que também é o documento de identidade</strong>: ela prova quem você é assinando cada ordem, saca o valor do gas a cada operação e não pede permissão a nenhum banco no caminho. Por isso UX de DApp precisa educar: "assine na carteira" é o novo "clique em salvar".</p>
<h2>2. ethers.js essencial: ler é grátis, escrever custa</h2>
<pre>import { ethers } from 'ethers'

// provider: ponte com a rede (nó RPC); signer: carteira que ASSINA escritas
const provider = new ethers.BrowserProvider(window.ethereum)
const signer = await provider.getSigner()               // MetaMask aprova

const contrato = new ethers.Contract(ENDERECO, ABI, signer)

await contrato.incrementar()        // WRITE: abre a MetaMask, paga gas, minera
const n = await contrato.numero()   // READ (view): grátis, instantâneo, sem gas

contrato.on('ContagemAtualizada', (novo) =&gt; {
  console.log('novo valor na cadeia:', novo) // UI reativa a eventos reais
})

// alternativa moderna: viem + wagmi (tipagem de ponta a ponta, hooks React)</pre>
<p>Com ethers.js (ou seu sucessor tipado, viem, combinado ao wagmi para React), o front fala com o contrato como se fosse um objeto local descrito pela <strong>ABI</strong> (interface JSON gerada na compilação). Funções <code>view</code>/<code>pure</code> são chamadas de leitura gratuitas — dá para <code>await contrato.numero()</code> à vontade. Escritas partem como transações: a MetaMask pede a senha/assinatura, a rede minera em segundos, e a interface precisa de estados explícitos de pendência e erro (transação revertida tem motivo no explorador). Ouvir eventos com <code>contrato.on(...)</code> é o padrão de atualização em tempo real sem polling.</p>
<h2>3. Os cinco hacks históricos (estude para não repeti-los)</h2>
<pre>1. REENTRANCY — o clássico que derrubou o The DAO (2016, ~US$ 60M à época):
   contrato devolve fundos ANTES de atualizar o saldo →
   contrato atacante reentra na função de saque repetidamente
   e drena tudo no mesmo bloco.
   → Defense: Checks-Effects-Interactions (valida, ATUALIZA estado,
     só então interage) + ReentrancyGuard da OpenZeppelin.

2. OVERFLOW/UNDERFLOW — aritmética estoura o limite do tipo (Solidity &lt; 0.8):
   saldo de 1 + (-2) vira o maior número do universo.
   → Defense: Solidity 0.8+ tem checked arithmetic nativo.

3. ACCESS CONTROL FALHO — função sensível sem require de dono:
   "resetar()" ou "sacarTudo()" aberta para o mundo.
   → Defense: onlyOwner/modifiers, papéis (AccessControl), revisão
     de TODA função external/public no checklist.

4. ORACLE MANIPULATION — preço de mercado manipulado (flash loan):
   atacante infla o preço num bloco só e toma o empréstimo irrigado.
   → Defense: oráculos descentralizados (Chainlink) com TWAP/valor
     mediano, nunca preço de um único pool raso.

5. FRONT-RUNNING — ver a transação no mempool e copiar com gas maior:
   em leilões e mint disputados, quem paga mais chega primeiro.
   → Defense: commit-reveal, leilões em lote (batch auctions),
     proteção MEV na camada de rede.</pre>
<p>Cada hack histórico virou padrão defensivo com nome próprio, e conhecê-los é o conteúdo mínimo de qualquer entrevista web3 séria. A <strong>reentrância</strong> ensinou a ordem sagrada checks-effects-interactions: valide, atualize <em>todo</em> o estado, e só então transfira valores — porque a transferência pode chamar código de terceiro que volta e sonda o contrato no meio da operação. <strong>Controle de acesso</strong> falho ensinou que função pública sem <code>require</code> é porta destrancada com placa de cofre. <strong>Oráculos</strong> manipuláveis ensinaram que preço spot de um pool raso é opinião, não fato. E o <strong>front-running</strong> lembra que o mempool público é um ambiente hostil onde intenções são visíveis antes de executarem.</p>
<div class="tip">⚠ Mentalidade obrigatória: na EVM, <strong>todo contrato que seu contrato chama é hostil</strong> até prova em contrário — inclusive tokens, oráculos e "bibliotecas" recém-descobertas. Trate retorno inesperado, callback e reentrância como cenários padrão de ataque, não como edge cases. Paranoia aqui é requisito de cargo.</div>
<h2>4. Segurança profissional: o processo completo</h2>
<ul>
<li><strong>Análise estática:</strong> Slither (padrões perigosos conhecidos) e Mythril rodam no CI antes de qualquer deploy — pegam reentrância óbvia, acesso aberto, tx.origin mal usado.</li>
<li><strong>Testes com fuzzing/invariantes:</strong> Foundry (<code>forge test</code> com fuzzers e <em>invariant testing</em>) martela o contrato com milhões de entradas aleatórias procurando quebrar invariantes ("a soma dos saldos nunca excede o total").</li>
<li><strong>Auditoria externa:</strong> para TVL (valor total travado) relevante, firmas como OpenZeppelin, Certora e Trail of Bits revisam linha a linha e publicam relatório — o selo que investidores exigem.</li>
<li><strong>Bounties:</strong> o Immunefi paga recompensas que chegam a US$ 10 milhões por bug crítico reportado com prova — caçar bugs em protocolos é carreira legítima e currículo público.</li>
<li><strong>Multisig e timelock no tesouro:</strong> fundos e upgrades sob chaves distribuídas (Gnosis Safe) com atraso de execução — ninguém move o cofre sozinho e sem aviso.</li>
</ul>
<p>Segurança web3 é um <strong>processo contínuo, não uma revisão única</strong>: análise estática no commit, testes de invariante em cada PR, auditoria antes de TVL relevante, bounty permanente depois do lançamento e monitoramento on-chain de anomalias. O custo de pular etapas é assimétrico de forma brutal: uma auditoria custa dezenas de milhares de dólares; um drain bem-sucedido custa o protocolo inteiro, para sempre, em público.</p>
<h2>5. Mercado e carreiras: salários, nichos e portfólio</h2>
<pre>Solidity dev (remoto, valores brasileiros aproximados):
  Júnior:      R$ 6–12 mil/mês (USD em protocolos gringos paga mais)
  Pleno/Sênior: R$ 15–40 mil/mês

NICHOS ATIVOS:
  DeFi (empréstimos, exchanges, derivativos on-chain)
  Infraestrutura (tooling, indexadores, clientes, segurança)
  NFTs e gaming on-chain
  DAOs (governança e tesourarias programáveis)
  RWA — tokenização de ativos reais (a onda institucional atual:
        títulos, imóveis, crédito tokenizados)

Certificações formais pesam pouco neste mercado.
Portfólio verificável vale mais: contratos deployados, audits limpos,
contribuições em protocolos e bounties encontradas.</pre>
<p>O mercado web3 paga em dólar, contrata remoto e avalia <strong>prova pública de trabalho</strong>: endereços de contratos seus na testnet/mainnet, repositórios com testes, relatórios de auditoria sem achados críticos e, no limite, bounties reivindicadas no Immunefi. A curva de salários é íngreme porque a oferta de devs que dominam Solidity <em>e</em> segurança é pequena frente à demanda de protocolos que movimentam bilhões sob código imutável. Para quem entra agora, os nichos em expansão são RWA (ativos reais tokenizados, puxado pela demanda institucional) e infraestrutura/segurança — onde a escassez de gente boa é maior.</p>
<div class="tip">💡 Roadmap prático de seis semanas: (1) Remix — dominar o básico; (2) Hardhat/Foundry com testes e invariantes; (3) ERC-20 e ERC-721 próprios via OpenZeppelin; (4) DApp completa com React + viem/wagmi lendo e escrevendo; (5) fork de um protocolo real e caça a um bug em testnet. Portfólio on-chain é público e verificável — o currículo mais honesto que existe.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Conecte uma DApp mínima (HTML + ethers, ou React + viem): leia <code>numero()</code> do Contador, chame <code>incrementar()</code> com assinatura na MetaMask e atualize a tela ouvindo o evento.</li>
<li>Escreva um contrato de saque vulnerável à reentrância, explore-o num teste local com contrato atacante e corrija com checks-effects-interactions + ReentrancyGuard.</li>
<li>Rode o Slither num contrato de estudo, corrija todos os achados de severidade alta/média e escreva um teste de invariante com Foundry (saldos nunca quebram).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>DApp = front web + contrato como fonte de verdade + carteira como identidade + indexador (The Graph) para leitura em escala; salvar é minerar.</li>
<li>ethers/viem: leituras são gratuitas e tipadas pela ABI; escritas são transações assinadas com estados pendente/confirmada/revertida explícitos.</li>
<li>Cinco hacks históricos viraram defesas nomeadas: reentrância (CEI + guard), overflow (0.8+), access control (modifiers), oráculos (Chainlink/TWAP), front-running (commit-reveal).</li>
<li>Segurança contínua: Slither no CI, fuzzing/invariantes Foundry, auditoria externa, bounties Immunefi, multisig no tesouro.</li>
<li>Carreiras: júnior R$ 6–12 mil, sênior R$ 15–40 mil (remoto/USD); nichos DeFi, infra, NFT, DAO e RWA; portfólio on-chain verificável vale mais que certificado.</li>
</ul>`
};
