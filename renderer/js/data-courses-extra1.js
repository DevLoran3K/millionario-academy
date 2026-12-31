/* ============ CURSOS EXTRA 1: PROGRAMAÇÃO & TECH (14) ============ */

const COURSES_EXTRA1 = [
{
  id: 'php', name: 'PHP & Backend Web', icon: '🐘', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'A linguagem que roda 75% da web: WordPress, Laravel, APIs e o backend que move a internet.',
  lessons: [
    {
      id: 'ph-1', title: 'Fundamentos de PHP: sintaxe e formulários', minutes: 15,
      videoSearch: 'php curso completo basico',
      content: `
<h2>O PHP hoje não é o PHP de 2010</h2>
<p>PHP 8+ é tipado opcionalmente, rápido (JIT), com expressões arrow, match, readonly e atributos nomeados. Roda WordPress (43% da web), Laravel (framework premium) e APIs próprias.</p>
<h2>Sintaxe essencial</h2>
<pre>&lt;?php
declare(strict_types=1);

$nome = "Rafael";        // variável com $
$idade = 25;             // sem tipo declarado (dinâmico)
$soma = 10 + 5;          // concatenação é com . (ponto!)

function saudar(string $nome): string {
    return "Olá, " . $nome;
}

// match (PHP 8) — switch moderno
$rango = match(true) {
    $idade &lt; 18 =&gt; "menor",
    $idade &lt; 60 =&gt; "adulto",
    default     =&gt; "idoso"
};</pre>
<h2>Superglobais: como o PHP vê a requisição</h2>
<pre>$_GET['id']       // query string
$_POST['email']   // formulário
$_SESSION['user'] // sessão (sempre session_start())
$_FILES['arquivo']// upload
$_SERVER[...]     // headers, IP, método</pre>
<h2>Formulário → processamento (o clássico)</h2>
<pre>&lt;form method="post" action="processa.php"&gt;
  &lt;input name="email" type="email" required&gt;
  &lt;button&gt;Enviar&lt;/button&gt;
&lt;/form&gt;

// processa.php
$email = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
if (!$email) { die("email inválido"); }  // NUNCA confie no input</pre>
<h2>Segurança desde o dia 1</h2>
<ul>
<li><strong>SQL Injection:</strong> use PDO com prepared statements — nunca concatene SQL</li>
<li><strong>XSS:</strong> toda saída passa por htmlspecialchars()</li>
<li><strong>Senhas:</strong> password_hash() / password_verify() (bcrypt/argon2)</li>
<li><strong>sessão:</strong> session_regenerate_id() no login (session fixation)</li>
</ul>
<pre>// PDO — o jeito certo de query
$pdo = new PDO("mysql:host=localhost;dbname=app;charset=utf8mb4", $user, $pass, [
    PDO::ATTR_ERRMODE =&gt; PDO::ERRMODE_EXCEPTION,
]);
$stmt = $pdo-&gt;prepare("SELECT * FROM users WHERE email = ?");
$stmt-&gt;execute([$email]);
$usuario = $stmt-&gt;fetch(PDO::FETCH_ASSOC);</pre>
<div class="tip">💡 Setup: XAMPP/Laragon (Windows/Mac) sobe Apache+PHP+MySQL local em 5 minutos. PHP rodando local = ambiente ideal para estudar sem medo.</div>`
    },
    {
      id: 'ph-2', title: 'Laravel, Composer e APIs REST', minutes: 15,
      videoSearch: 'laravel curso api rest composer',
      content: `
<h2>Composer: o npm do PHP</h2>
<pre>composer create-project laravel/laravel meuapp
composer require guzzlehttp/guzzle
composer dump-autoload
vendor/bin/... → artisan (CLI do Laravel)</pre>
<h2>Laravel: estrutura MVC</h2>
<pre>routes/web.php     → rotas (URL → ação)
app/Http/Controllers → lógica das requisições
app/Models        → tabelas (Eloquent ORM)
resources/views   → templates Blade
database/migrations → versionamento do schema

// rota + controller
Route::get('/usuarios', [UserController::class, 'index']);

// Eloquent: query como objeto
$users = User::where('ativo', true)-&gt;orderBy('nome')-&gt;get();
User::create(['nome' =&gt; 'Ana', 'email' =&gt; 'a@b.com']);</pre>
<h2>API REST com Laravel</h2>
<pre>// rotas/api.php
Route::apiResource('posts', PostController::class);

// controller de retorno JSON
public function index() {
    return Post::with('autor')-&gt;paginate(20);
}
// resources automáticos: api/resources/posts (recursos JSON)</pre>
<h2>Autenticação: Sanctum</h2>
<pre>// login emite token
POST /api/login {email, senha} → {token}
// uso: Authorization: Bearer {token}
// Sanctum = guards.stateful (SPA) + tokens (mobile/API)</pre>
<h2>Ecossistema que faz Laravel valer a pena</h2>
<ul>
<li><strong>Blade:</strong> template com componentes (como JSX simplificado)</li>
<li><strong>Eloquent:</strong> ORM elegante — relations, scopes, casts</li>
<li><strong>Queue/Jobs:</strong> filas para e-mail e processamento pesado</li>
<li><strong>Notifications:</strong> e-mail/Slack/database num só lugar</li>
<li><strong>Nova/Filament:</strong> painéis admin gerados automaticamente</li>
</ul>
<h2>Mercado de trabalho</h2>
<p>Vagas PHP/Laravel são constantes no Brasil (agências, e-commerce, sistemas legados + novos). Freelance: sites WordPress custom + APIs Laravel = renda recorrente com manutenção.</p>
<div class="tip">💡 Projeto de portfólio: API de "encurtador de URL" com Laravel (registro, redirecionamento, analytics de cliques, token de auth). Em 1 fim de semana você tem um case real com testes.</div>`
    }
  ]
},
{
  id: 'flutter', name: 'Flutter & Dart — Apps Multiplataforma', icon: '📱', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Um código, Android + iOS + web + desktop: o framework de UI mais produtivo do mercado mobile.',
  lessons: [
    {
      id: 'fl-1', title: 'Dart e widgets: o básico sólido', minutes: 15,
      videoSearch: 'flutter dart curso basico widgets',
      content: `
<h2>Por que Flutter?</h2>
<p>1 código → Android, iOS, web e desktop com performance near-native (renderiza seus próprios widgets via Skia/Impeller, não depende de WebView). O padrão de startups e apps de grandes empresas (Google Pay, Alibaba, Xianyu).</p>
<h2>Dart em 10 minutos</h2>
<pre>void main() {
  var nome = 'Rafael';        // inferência
  final idade = 25;           // imutável (preferência!)
  const pi = 3.14159;         // constante de compilação

  // null safety nativo
  String? talvez;             // pode ser null
  print(talvez?.length);      // safe call
  print(talvez ?? 'vazio');   // elvis operator

  // futures/async
  Future&lt;String&gt; buscar() async {
    await Future.delayed(Duration(seconds: 1));
    return 'dados';
  }
}</pre>
<h2>Tudo é widget</h2>
<pre>class MinhaApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: Text('Olá')),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text('Bem-vindo!'),
              ElevatedButton(
                onPressed: () { /* ação */ },
                child: Text('Clique'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}</pre>
<h2>Stateful: quando a tela muda</h2>
<pre>class Contador extends StatefulWidget { ... }

class _ContadorState extends State&lt;Contador&gt; {
  int _count = 0;
  @override
  Widget build(BuildContext context) {
    return Text('$_count');  // interpolation
    // botão: setState(() { _count++; }) → re-render
  }
}</pre>
<h2>Layout essentials</h2>
<pre>Row / Column     → horizontal / vertical
Expanded         → ocupa espaço restante
Container        → padding, margin, cor, borda
SizedBox         → espaço fixo
ListView.builder → listas longas (lazy!)
Stack + Positioned → sobreposição
FutureBuilder / StreamBuilder → dados assíncronos</pre>
<div class="tip">💡 Hot reload (r) é o superpoder do Flutter: salva e vê a mudança em menos de 1 segundo sem perder estado. Instale o Flutter SDK + VS Code/Android Studio e rode "flutter create app" hoje.</div>`
    },
    {
      id: 'fl-2', title: 'Estado, navegação e publicação nas lojas', minutes: 15,
      videoSearch: 'flutter provider riverpod navegação publicar',
      content: `
<h2>Gerenciamento de estado (a decisão certa)</h2>
<pre>setState     → telas simples, estado local
Provider     → state simples compartilhado (oficial)
Riverpod     → Provider evolved (testável, sem context) — padrão 2026
Bloc/Cubit   → estados previsíveis (apps grandes/equipes)

Regra: comece com setState → migre para Riverpod
quando o estado atravessar 2+ widgets.</pre>
<h2>Navegação</h2>
<pre>// go_router (oficial, declarativo):
final router = GoRouter(routes: [
  GoRoute(path: '/', builder: (_, __) =&gt; Home()),
  GoRoute(path: '/perfil/:id',
    builder: (_, s) =&gt; Perfil(id: s.pathParameters['id']!)),
]);

// Navegação imperativa:
context.go('/perfil/42');
context.push('/config');  // empilha (voltar disponível)</pre>
<h2>Consumindo APIs</h2>
<pre>// dio ou http
final res = await dio.get('https://api.exemplo.com/itens');
final itens = (res.data as List).map(Item.fromJson).toList();

// com FutureBuilder:
FutureBuilder&lt;List&lt;Item&gt;&gt;(
  future: carregarItens(),
  builder: (ctx, snap) {
    if (snap.hasError) return Text('Erro');
    if (!snap.hasData) return CircularProgressIndicator();
    return ItemList(itens: snap.data!);
  },
)</pre>
<h2>Publicação: o checklist</h2>
<pre>ANDROID:
  google play console (US$ 25, única vez)
  flutter build appbundle → AAB assinado
  ficha: ícone 512px, screenshots, política privacidade
  review: horas a 3 dias

iOS:
  Apple Developer (US$ 99/ANO — caro, só se tiver Mac/iOS)
  flutter build ipa → TestFlight → review 1-3 dias

Ambos: versionamento (pubspec +build number),
  permissões justificadas, tamanho &lt; 100MB (Android)</pre>
<h2>Monetização mobile</h2>
<ul>
<li>Ads (AdMob/ironSource): RPM baixo no Brasil, escala com volume</li>
<li>IAP/compras no app: assinatura é o modelo que funciona</li>
<li>Híbrido: grátis com limits + premium</li>
</ul>
<div class="tip">💡 Projeto portfólio: app de hábitos com Riverpod (estado), SharedPreferences (persistência local), gráficos (fl_chart) e publicação real na Play Store. "Eu tenho um app publicado" muda qualquer entrevista.</div>`
    }
  ]
},
{
  id: 'spring', name: 'Spring Boot — Java Enterprise', icon: '🍃', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'O framework do Java corporativo: APIs, segurança, JPA e o ecossistema que banca bancos inteiros.',
  lessons: [
    {
      id: 'spr-1', title: 'IoC, Injeção de Dependência e REST', minutes: 15,
      videoSearch: 'spring boot curso basico api rest',
      content: `
<h2>O que é Spring (e por que domina enterprise)</h2>
<p>Framework de IoC (Inversão de Controle): você descreve O QUE precisa; o container entrega COMO. Injeção de dependência, transações, segurança, cache — tudo declarativo. Base de bancos, seguradoras e e-commerce de grande porte.</p>
<h2>Primeira API (Spring Initializr)</h2>
<pre>// start.spring.io: Maven, Java 21, deps: Web, JPA, Security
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

    public UsuarioController(UsuarioService service) {
        this.service = service;  // INJEÇÃO por construtor
    }

    @GetMapping
    public List&lt;Usuario&gt; listar() { return service.listar(); }

    @PostMapping
    public ResponseEntity&lt;Usuario&gt; criar(@RequestBody @Valid Usuario u) {
        return ResponseEntity.status(201).body(service.salvar(u));
    }
}</pre>
<h2>As anotações que resolvem 90%</h2>
<pre>@Service / @Repository / @Controller  → beans
@Autowired (via construtor)            → injeção
@GetMapping/@PostMapping/@PutMapping/@DeleteMapping
@PathVariable / @RequestParam / @RequestBody
@Valid + BindingResult                 → validação
@RestControllerAdvice                  → erros globais
@Configuration + @Bean                 → config manual</pre>
<h2>Camadas (a arquitetura padrão)</h2>
<pre>Controller (HTTP) → Service (regra de negócio)
→ Repository (dados) → Database

Controller não sabe de SQL; Service não sabe de HTTP.
Testes de service rodam SEM banco (mock do repository).</pre>
<h2>application.yml</h2>
<pre>spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/app
    username: \${DB_USER}
    password: \${DB_PASS}   # segredos fora do código
  jpa:
    hibernate.ddl-auto: validate  # nunca update em prod!</pre>
<div class="tip">💡 Spring Initializr (start.spring.io) gera o projeto completo com Maven/Gradle pronto. "Spring" no currículo + 1 API real no GitHub = entrevistas destravadas no mercado Java.</div>`
    },
    {
      id: 'spr-2', title: 'JPA, Security e o ecossistema completo', minutes: 15,
      videoSearch: 'spring data jpa security hibernate',
      content: `
<h2>Spring Data JPA: repositórios de graça</h2>
<pre>@Entity
public class Usuario {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    @Column(unique = true, nullable = false)
    private String email;
    // getters/setters...
}

public interface UsuarioRepository extends JpaRepository&lt;Usuario, Long&gt; {
    // query methods por NOME:
    Optional&lt;Usuario&gt; findByEmail(String email);
    List&lt;Usuario&gt; findByNomeContainingIgnoreCase(String nome);

    @Query("SELECT u FROM Usuario u WHERE u.email = :e")
    Optional&lt;Usuario&gt; buscarPorEmail(@Param("e") String email);
}</pre>
<h2>Relações JPA</h2>
<pre>@ManyToOne / @OneToMany / @ManyToMany / @OneToOne
// sempre com fetch LAZY (padrão em coleções)
// e cuidado com N+1 queries (use JOIN FETCH ou @EntityGraph)</pre>
<h2>Spring Security: o padrão JWT</h2>
<pre>// filtro que valida JWT antes de chegar no controller
SecurityFilterChain:
  .csrf().disable()  // API stateless
  .authorizeHttpRequests()
    .requestMatchers("/api/public/**").permitAll()
    .anyRequest().authenticated()
  .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)

// login: AuthenticationManager → valida → emite JWT
// senhas: BCryptPasswordEncoder (nunca MD5!)</pre>
<h2>Testes: o que separa júnior de pleno</h2>
<pre>@SpringBootTest + @AutoConfigureMockMvc → API inteira
@Testcontainers → PostgreSQL/MySQL real em Docker
Mockito → mocks de service no test de controller
Jacoco → cobertura medida (meta: 80% em service)</pre>
<h2>Ecossistema que você vai usar</h2>
<ul>
<li><strong>Spring Cloud:</strong> microservices (gateway, config, discovery)</li>
<li><strong>Spring Batch:</strong> jobs de processamento em lote</li>
<li><strong>Spring Kafka/Rabbit:</strong> mensageria</li>
<li><strong>Testcontainers:</strong> infraestrutura de teste como código</li>
<li><strong>GraalVM native:</strong> binário startup em ms (serverless Java)</li>
</ul>
<div class="tip">💡 Roadmap de estudo: 1 semana API CRUD com JPA → 1 semana Security+JWT → 1 semana testes (MockMvc+Testcontainers) → portfólio: API de e-commerce com catálogo, carrinho e pedidos autenticados.</div>`
    }
  ]
},
{
  id: 'vue', name: 'Vue.js — O Framework Equilibrado', icon: '💚', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Sintaxe amigável, performance absurda e o ecossistema do Nuxt: o framework que devs amam estudar.',
  lessons: [
    {
      id: 'vw-1', title: 'Vue 3: reatividade, componentes e Composition API', minutes: 14,
      videoSearch: 'vue 3 curso basico composition api',
      content: `
<h2>Por que Vue é o "equilibrado"</h2>
<p>Menos cerimonial que Angular, mais estruturado que React "puro". A sintaxe de template (HTML) é familiar; a reatividade é automática (proxies). Documentação considerada a melhor do ecossistema JS.</p>
<h2>Composition API (Vue 3 — o padrão)</h2>
<pre>&lt;script setup&gt;
import { ref, computed, onMounted } from 'vue'

const contador = ref(0)                    // estado reativo
const dobro = computed(() =&gt; contador.value * 2)  // derivado

function incrementa() { contador.value++ }

onMounted(() =&gt; { console.log('montou!') })
&lt;/script&gt;

&lt;template&gt;
  &lt;button @click="incrementa"&gt;{{ contador }}&lt;/button&gt;
  &lt;p&gt;Dobro: {{ dobro }}&lt;/p&gt;
&lt;/template&gt;</pre>
<h2>Diretivas essenciais</h2>
<pre>v-if / v-else / v-show   → condicionais
v-for="(item, i) in lista" → listas (com :key SEMPRE)
v-model                   → two-way binding (input!)
v-bind (:prop)            → binding dinâmico
v-on (@evento)            → handlers
v-slot                    → slots (composição)</pre>
<h2>Componentes e props</h2>
<pre>&lt;!-- Botao.vue --&gt;
&lt;script setup&gt;
const props = defineProps({
  texto: { type: String, required: true },
  desabilitado: Boolean
})
const emit = defineEmits(['clicar'])
&lt;/script&gt;
&lt;template&gt;
  &lt;button :disabled="desabilitado" @click="emit('clicar')"&gt;
    {{ texto }}
  &lt;/button&gt;
&lt;/template&gt;

// uso: &lt;Botao texto="Salvar" @clicar="salvar" /&gt;</pre>
<h2>Reatividade profunda: reactive vs ref</h2>
<pre>// ref: para valores primitivos (use .value)
const nome = ref('Ana')
// reactive: para objetos (sem .value)
const form = reactive({ email: '', senha: '' })</pre>
<div class="tip">💡 Setup: "npm create vue@latest" (create-vue) pergunta TypeScript, router, pinia e testes — projeto completo em 1 minuto. Vue + Vite = DX imbatível.</div>`
    },
    {
      id: 'vw-2', title: 'Pinia, Router e Nuxt: apps completos', minutes: 14,
      videoSearch: 'pinia vue router nuxt curso',
      content: `
<h2>Pinia: o estado global oficial</h2>
<pre>// stores/usuario.js
export const useUsuarioStore = defineStore('usuario', {
  state: () =&gt; ({ nome: '', logado: false }),
  getters: {
    inicial: (s) =&gt; s.nome.charAt(0).toUpperCase()
  },
  actions: {
    async login(email, senha) {
      const dados = await api.login(email, senha)
      this.nome = dados.nome
      this.logado = true
    }
  }
})

// em qualquer componente:
const store = useUsuarioStore()
store.login('a@b.com', '123')</pre>
<h2>Vue Router: rotas e guards</h2>
<pre>const routes = [
  { path: '/', component: Home },
  { path: '/perfil/:id', component: Perfil, props: true },
  { path: '/admin', component: Admin,
    meta: { requiresAuth: true },
    beforeEnter: (to, from) =&gt; {
      if (!estaLogado) return '/login'  // guard
    }
  }
]
// lazy loading: () =&gt; import('./views/Admin.vue')</pre>
<h2>Nuxt 3: o Vue full-stack</h2>
<pre>npx nuxi init meuapp
// SSR (SEO!), SSG, rotas por pasta (pages/),
// auto-imports, useFetch/useAsyncData,
// nitro server (APIs no mesmo projeto)

// app.vue vira página automatically:
pages/index.vue → /
pages/perfil/[id].vue → /perfil/:id
server/api/usuarios.get.ts → API endpoint</pre>
<h2>Quando usar cada um</h2>
<pre>Vue puro (Vite):  SPA interna, dashboard logado
Nuxt:             sites públicos, e-commerce, SEO,
                  full-stack com um só framework</pre>
<div class="tip">💡 Vagas Vue no Brasil: menos que React, mas com MENOS concorrência por vaga e presença forte em agências/e-commerce (VTEX usa Vue!). Portfólio: e-commerce com Nuxt (catálogo SSR + carrinho Pinia).</div>`
    }
  ]
},
{
  id: 'graphql', name: 'GraphQL & APIs Modernas', icon: '◈', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Consulte exatamente o que precisa: schemas tipados, resolvers, subscriptions e o guia definitivo.',
  lessons: [
    {
      id: 'gql-1', title: 'GraphQL: queries, mutations e schemas', minutes: 14,
      videoSearch: 'graphql curso basico queries mutations',
      content: `
<h2>O problema do REST que o GraphQL resolve</h2>
<pre>REST: /api/usuario → /api/usuario/posts → /api/post/1/comentarios
  (3-5 requests, over/under-fetching)

GraphQL: 1 request, você DECLARA o formato exato:
query {
  usuario(id: 1) {
    nome
    posts(titulo: "import") {
      titulo
      comentarios(ultimo: 3) { texto autor { nome } }
    }
  }
}</pre>
<h2>Schema: o contrato tipado</h2>
<pre>type Usuario {
  id: ID!
  nome: String!
  email: String
  posts: [Post!]!
}

type Query {
  usuario(id: ID!): Usuario
  usuarios(limit: Int = 10): [Usuario!]!
}

type Mutation {
  criarUsuario(nome: String!, email: String!): Usuario!
}

// ! = obrigatório (non-null)</pre>
<h2>Resolvers: onde a mágica acontece</h2>
<pre>// Apollo Server / GraphQL Yoga
const resolvers = {
  Query: {
    usuario: (_, { id }) =&gt; db.usuarios.find(id),
  },
  Mutation: {
    criarUsuario: (_, { nome, email }) =&gt;
      db.usuarios.create({ nome, email }),
  },
  Usuario: {
    // resolver de campo (lazy — só roda se pedirem)
    posts: (usuario) =&gt; db.posts.where({ autorId: usuario.id })
  }
}</pre>
<h2>Subscriptions: tempo real</h2>
<pre>type Subscription {
  postCriado: Post!
}
// cliente recebe push via WebSocket quando
// alguém publica — chat, notificações, live feeds</pre>
<h2>Ferramentas do ecossistema</h2>
<ul>
<li><strong>Apollo Client/Server:</strong> os mais maduros (React/Vue/Swift/Android)</li>
<li><strong>GraphQL Yoga:</strong> server leve e rápido (spec completa)</li>
<li><strong>GraphiQL/Altair:</strong> playground interativo (documentação viva)</li>
<li><strong>codegen:</strong> gera tipos TS a partir do schema (fim dos bugs de nome!)</li>
</ul>
<div class="tip">💡graphql.org/learn é o tutorial oficial — excelente. Monte um schema de blog (usuarios, posts, comentários) com Yoga + SQLite num fim de semana: você entende o conceito inteiro na prática.</div>`
    },
    {
      id: 'gql-2', title: 'Arquitetura, performance e segurança em produção', minutes: 14,
      videoSearch: 'graphql performance n+1 dataloader segurança',
      content: `
<h2>O vilão nº 1: N+1 queries</h2>
<pre>1 query lista 100 posts
→ resolver de campo roda 100x (1 por post)
→ cada um busca seu autor = 101 queries!

Solução: DATALOADER ( batching + cache por request)
const userLoader = new DataLoader(async (ids) =&gt; {
  return db.usuarios.whereIn('id', ids)  // 1 query só!
})
// resolver: usuario: (post) =&gt; userLoader.load(post.autorId)</pre>
<h2>Depth e complexity limits</h2>
<pre>// query maliciosa: aninhamento infinito
{ usuario { amigos { amigos { amigos { ... } } } } }

Defesas:
- depth limit (ex: máx 10 níveis)
- complexity analysis (custo por campo/resolver)
- rate limiting por IP/token
- queries só em produção: desligue o playground!</pre>
<h2>Autenticação</h2>
<pre>// header padrão: Authorization: Bearer &lt;jwt&gt;
// no contexto do server:
context: async ({ req }) =&gt; {
  const token = req.headers.authorization?.replace('Bearer ', '')
  const user = token ? verificarJwt(token) : null
  return { user }
}
// resolvers checam context.user (diretivas @auth)</pre>
<h2>Paginação: Relay cursors</h2>
<pre>type Connection {
  edges: [PostEdge!]!
  pageInfo: PageInfo!  // hasMore, endCursor
}
// first: 20, after: "cursor" — evita OFFSET em tabelas grandes</pre>
<h2>REST vs GraphQL: quando cada um</h2>
<pre>REST: APIs simples/públicas, cache HTTP,
      arquivos, poucos clientes
GraphQL: apps próprios com múltiplas views
      (mobile+web), agregações complexas,
      equipes que querem contrato tipado
Custo: GraphQL exige mais infra de proteção
      (depth/complexity/cache não vem de graça)</pre>
<div class="tip">💡 No currículo: "GraphQL + DataLoader + autenticação JWT" é diferencial real — poucas vagas pedem e quase ninguém sabe fazer seguro. Estude com o schema de um app que você já conhece (blog, loja).</div>`
    }
  ]
},
{
  id: 'microservicos', name: 'Microservices & Arquitetura', icon: '🏛', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Como sistemas grandes são construídos: serviços, mensageria, resiliência e decisões de arquitetura.',
  lessons: [
    {
      id: 'mic-1', title: 'Monolito vs Microservices: a decisão certa', minutes: 14,
      videoSearch: 'microservicos arquitetura curso',
      content: `
<h2>A verdade que ninguém conta</h2>
<p>Microservices NÃO é o objetivo — é um meio. Netflix/Amazon usam porque escala e equipes independently deployam. Startup de 5 devs com 20 microservices = inferno operacional. <strong>Comece monolito modular; extraia serviços quando a dor aparecer.</strong></p>
<h2>Quando microservices VALEM a pena</h2>
<ul>
<li>Equipes grandes que colidem no mesmo deploy</li>
<li>Componentes com escalas MUITO diferentes (foto vs pagamento)</li>
<li>Necessidade de tech heterogênea (ML em Python, core em Java)</li>
<li>Isolamento de falhas/crítico (falha no chat ≠ fora o site)</li>
</ul>
<h2>Como quebrar um monolito (strangler fig)</h2>
<ol>
<li>Monolito modular: módulos bem definidos por domínio</li>
<li>Identifique bounded contexts (DDD: catálogo, pedidos, pagamentos...)</li>
<li>Extraia 1 serviço por vez, começando pelo de menor risco</li>
<li>Proxy/gateway roteia: o resto nem percebe</li>
<li>Nunca "big bang rewrite" — migração gradual ou morte</li>
</ol>
<h2>Comunicação entre serviços</h2>
<pre>SÍNCRONA (request/response):
  HTTP/gRPC — quando precisa da resposta AGORA
  (gRPC: protobuf, 10x mais rápido que JSON)

ASSÍNCRONA (eventos/mensagens):
  fila (RabbitMQ/SQS) — comando: "processe o pedido"
  eventos (Kafka) — fato: "pedido criado" →
    estoque, e-mail, analytics reagem sozinhos

Regra: entre serviços, prefira EVENTOS
(desacopla: se o e-mail cair, o pedido não morre)</pre>
<h2>Padrões essenciais</h2>
<ul>
<li><strong>API Gateway:</strong> 1 porta de entrada (roteamento, auth, rate limit)</li>
<li><strong>Service Discovery:</strong> serviços se acham (Consul, k8s DNS)</li>
<li><strong>Circuit Breaker:</strong> serviço cai → falha rápido, não cascata</li>
<li><strong>Saga:</strong> transações distribuídas (pedido→estoque→pagamento com compensação)</li>
<li><strong>Outbox:</strong> publicar evento + salvar no MESMO banco (consistência)</li>
</ul>
<div class="tip">💡 "Designing Data-Intensive Applications" (Martin Kleppmann) é O livro da área. Se ler 1 técnico este ano, que seja esse — vira a linguagem comum de qualquer entrevista de sênior.</div>`
    },
    {
      id: 'mic-2', title: 'Resiliência, observabilidade e na prática', minutes: 14,
      videoSearch: 'circuit breaker observabilidade distributed tracing',
      content: `
<h2>Resiliência: o sistema vai falhar, questão quando</h2>
<pre>Circuit Breaker:
  CLOSED (normal) → falhas &gt; limiar → OPEN
  OPEN (falha rápido, sem tentar) → timeout → HALF-OPEN
  HALF-OPEN: 1 teste → sucesso? CLOSED : OPEN

Retry com BACKOFF exponencial + jitter:
  1s, 2s, 4s... (+aleatório para não "thundering herd")
  ⚠ retry só em operação IDEMPOTENTE (senão cobra 2x!)

Timeout em TODA chamada externa (sem timeout = espera infinita)

Bulkhead: isola recursos (pool de threads do
  pagamento separado do resto — falha 1 não derruba 2)

Graceful degradation: sem recomendação? mostra popular.
  Sistema "pior mas de pé" &gt; sistema fora.</pre>
<h2>Observabilidade: os 3 pilares</h2>
<pre>LOGS:    eventos estruturados (JSON) com trace_id
METRICS: Prometheus — latência p95/p99, throughput,
         erros, saturação (os 4 golden signals)
TRACES:  OpenTelemetry — o pedido atravessou
         gateway→auth→pedido→estoque→pg; onde atrasou?</pre>
<h2>SLI/SLO/SLA (a cultura de confiabilidade)</h2>
<pre>SLI: métrica ("99,9% das requisições &lt; 300ms")
SLO: meta interna ("99,9% mensal")
SLA: contrato com cliente (com penalidade)

Error budget: 0,1% de 30 dias = ~43 min de
  "tempo para errar" — acabou? congela features,
  foco em estabilidade. O equilíbrio SRE real.</pre>
<h2>Idempotência e consistência</h2>
<pre>Idempotency-Key no header de pagamentos:
  retry com mesma key → servidor reconhece e
  NÃO processa 2x (banco de keys + TTL)

Consistência eventual é o normal distribuído:
  "pedido criado" → estoque confirma em segundos
  → UI mostra "processando..." (nunca minta)</pre>
<h2>Na prática (stack de estudy comum)</h2>
<ul>
<li>Orquestração: Kubernetes (curso de DevOps da Academy)</li>
<li>Mensageria: Kafka (eventos) + RabbitMQ (filas)</li>
<li>Observabilidade: Grafana + Loki + Tempo</li>
<li>Contratos: OpenAPI (REST) / schema (gRPC) versionados</li>
</ul>
<div class="tip">💡 Sinal de arquitetura madura: toda dependência externa tem timeout, retry com backoff, circuit breaker e dashboard. Se falta 1 desses, o sistema vai te morder na 3h da manhã.</div>`
    }
  ]
},
{
  id: 'web3', name: 'Web3, Solidity e Smart Contracts', icon: '⛓', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Contratos inteligentes na prática: Solidity, segurança, DApps e o desenvolvimento descentralizado.',
  lessons: [
    {
      id: 'w3-1', title: 'Solidity: escrevendo seu primeiro contrato', minutes: 15,
      videoSearch: 'solidity curso basico smart contracts',
      content: `
<h2>O que é um smart contract</h2>
<p>Programa que roda numa blockchain (Ethereum e afins). Determinístico, imutável após deploy (sem upgrade simples), e MANIPULADO COM DINHEIRO REAL. Solidity é a linguagem principal (sintaxe similar a JS).</p>
<h2>Seu primeiro contrato</h2>
<pre>// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract Contador {
    uint256 public numero;              // estado público (storage)
    address public dono;                // quem deployou

    event ContagemAtualizada(uint256 novo);  // log on-chain

    constructor() {
        dono = msg.sender;              // quem chamou o deploy
    }

    function incrementar() public {
        numero += 1;
        emit ContagemAtualizada(numero);
    }

    function resetar() external {
        require(msg.sender == dono, "não é o dono");
        numero = 0;
    }
}</pre>
<h2>Conceitos que todo dev Solidity precisa</h2>
<pre>msg.sender   → quem chamou (a "sessão" da blockchain)
msg.value    → ETH enviado com a chamada (em wei!)
require/if-revert → validação (gas estornado no revert)
events       → logs baratos para a UI ouvir
mapping      → hash table (address =&gt; saldo)
modifier     → reuso de validação (onlyOwner, whenNotPaused)

⚠ GAS: cada operação custa; storage é CARÍSSIMO.
  otimização de gas = disciplina (não micro-otimização)</pre>
<h2>Token ERC-20 (o padrão que move a cripto)</h2>
<pre>// use OpenZeppelin (AUDITADO, não reimplemente!)
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MeuToken is ERC20 {
    constructor() ERC20("Meu Token", "MTK") {
        _mint(msg.sender, 1000000 * 10**decimals());
    }
}</pre>
<h2>Ferramentas do dev</h2>
<pre>Remix (remix.ethereum.org): browser, sem setup — comece aqui
Hardhat/Foundry: frameworks locais (testes, deploy, debug)
testnet (Sepolia): ETH grátis de faucet para testar
Etherscan: verificar contrato (código público!)</pre>
<div class="tip">💡 Regra de ouro: NUNCA coloque dinheiro real em contrato que você mesmo escreveu sem AUDITORIA. Em web3, bug = perda irreversível. Estude na testnet até o dia do audit.</div>`
    },
    {
      id: 'w3-2', title: 'DApps, segurança e o mercado web3', minutes: 14,
      videoSearch: 'dapp ethereum etherscan web3js frontend',
      content: `
<h2>DApp: frontend + contrato</h2>
<pre>Stack típico:
  Frontend: React/Next + ethers.js ou wagmi/viem
  Contrato: Solidity (OpenZeppelin + Hardhat/Foundry)
  Leitura: The Graph (indexação de eventos)
  Carteira: MetaMask (conecta, assina, paga gas)

Fluxo: usuário conecta carteira → app lê estado
on-chain → usuário assina transação → gas pago →
evento emitido → UI atualiza em segundos</pre>
<h2>ethers.js essencial</h2>
<pre>const provider = new ethers.BrowserProvider(window.ethereum)
const signer = await provider.getSigner()
const contrato = new ethers.Contract(ENDEREÇO, ABI, signer)

await contrato.incrementar()          // write (gas!)
const n = await contrato.numero()     // read (grátis)
contrato.on("ContagemAtualizada", (n) =&gt; ...)</pre>
<h2>Os 5 hacks clássicos (estude para NÃO repeti-los)</h2>
<pre>1. REENTRANCY: chamador reentra no contrato antes
   do estado atualizar → drena fundos
   → Defense: Checks-Effects-Interactions + ReentrancyGuard
2. OVERFLOW: aritmética estoura (Solidity &lt;0.8)
   → Defense: 0.8+ tem checked arithmetic nativo
3. ACCESS CONTROL: função sensible sem require
   → Defense: onlyOwner/modifiers (The DAO foi assim)
4. ORACLE MANIPULATION: preço manipulado via flash loan
   → Defense: oráculos descentralizados (Chainlink)
5. FRONT-RUNNING: ver a transação no mempool e
   copiar com gas maior → Defense: comproments/reveal</pre>
<h2>Segurança profissional</h2>
<ul>
<li>Slither/Mythril: análise estática automática</li>
<li>Testes com fuzzing (Foundry: forge test com invariants)</li>
<li>Auditoria externa para TVL relevante (Certora, OpenZeppelin)</li>
<li>Bounties: Immunefi paga até US$ 10M por bug crítico</li>
</ul>
<h2>Mercado e carreiras</h2>
<pre>Solidity dev júnior:  R$ 6-12k/mês (remoto/USD)
Pleno/sênior:         R$ 15-40k/mês
DeFi, NFT, infra, DAOs, RWA (tokenização de
  ativos reais — a onda institucional atual)
Certificações: pouca; portfólio (contratos +
  audits + bounties) vale 10x certificado</pre>
<div class="tip">💡 Roadmap: Remix (1 semana) → Hardhat + testes (2 semanas) → ERC-20/721 próprios (2 semanas) → DApp completo com React (2 semanas) → caçe um bug em protocolo de testnet (bounty educacional). Portfólio on-chain é público e verificável — seu currículo mais honesto.</div>`
    }
  ]
},
{
  id: 'unity', name: 'Unity & C# — Desenvolvimento de Jogos 3D', icon: '🕹', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'A engine que fez 60% dos jogos mobile e metade dos indie: C#, física, animação e publicação.',
  lessons: [
    {
      id: 'uny-1', title: 'Unity: cena, scripts e física', minutes: 15,
      videoSearch: 'unity curso basico C# game development',
      content: `
<h2>Por que Unity</h2>
<p>Engine nº 1 em mobile e indie (Genshin, Among Us, Cuphead, Origins of...): C# acessível, Asset Store gigante, build para 20+ plataformas. Alternativa gratuita: Godot (curso de Game Dev da Academy).</p>
<h2>Anatomia de uma cena</h2>
<pre>GAMEOBJECT: objeto na cena (contêiner)
  └─ COMPONENTES: o que ele FAZ
     Transform (posição/rotação/escala)
     MeshRenderer + Material (aparece)
     BoxCollider/CapsuleCollider (colisão)
     Rigidbody (física: gravidade, força)
     Scripts C# (comportamento)</pre>
<h2>C# no Unity: o ciclo de vida</h2>
<pre>using UnityEngine;

public class Player : MonoBehaviour
{
    public float velocidade = 5f;
    Rigidbody rb;

    void Awake()   { rb = GetComponent&lt;Rigidbody&gt;(); }  // init
    void Start()   { /* 1º frame */ }
    void Update()  { /* TODO frame (input) */ }
    void FixedUpdate() { /* física (timer fixo) */ }
    void OnCollisionEnter(Collision c) { /* colidiu */ }
}</pre>
<h2>Movimento com Rigidbody (o jeito físico)</h2>
<pre>void Update() {
    float h = Input.GetAxisRaw("Horizontal");
    float v = Input.GetAxisRaw("Vertical");
    transform.Translate(new Vector3(h, 0, v) * velocidade * Time.deltaTime);
    // Time.deltaTime = MOVIMENTO INDEPENDENTE DE FPS
}
// pulo: rb.AddForce(Vector3.up * forcaPulo, ForceMode.Impulse)</pre>
<h2>Colisões e triggers</h2>
<pre>Collider: IS TRIGGER? → sensor (coleta, área)
  → OnCollisionEnter (físico) / OnTriggerEnter (sensor)
Layer Collision Matrix: quais layers colidem (performance)
Tags: identificar objetos ("Inimigo", "Moeda", "Player")</pre>
<h2>UI e game feel</h2>
<pre>Canvas (UI) → Button, Slider, TextMeshPro (fontes)
Screen shake: coroutines + Random.insideUnitSphere
Partículas: Particle System (moedas, impacto, sangue stylized)
Câmera: Cinemachine (seguimento suavizado PRONTO)</pre>
<div class="tip">💡 Primeiro projeto real: "colete runner" — cubo anda para frente (transform.Translate z), coletáveis spawnam com trigger + pontos, obstáculo = game over (scene reload). 1 semana, 3 scripts, e você entende 80% da engine.</div>`
    },
    {
      id: 'uny-2', title: 'Animação, IA de inimigos e publicação', minutes: 14,
      videoSearch: 'unity animator navmesh publicar play store',
      content: `
<h2>Animator: states e blend trees</h2>
<pre>Animator Controller: grafo de estados
  Idle → Walk → Run (blend tree por velocidade)
  Jump, Fall, Land, Attack, Dead
Parâmetros: speed (float), grounded (bool), ataque (trigger)
C# controla: animator.SetFloat("speed", rb.velocity.magnitude)

Mecanim Humanoid: qualquer rig humanoid compartilha
  animações (mixamo.com = biblioteca GRÁTUS da Adobe)</pre>
<h2>NavMesh: inimigos que perseguem</h2>
<pre>1. Window → AI → Navigation → Static: pinte áreas caminháveis
2. Bake: a engine calcula a malha de navegação
3. NavMeshAgent no inimigo:
   agent.SetDestination(player.transform.position)
   → perseguição com desvio de obstáculos automático

FSM do inimigo (padrão do curso de Robótica):
  PATROL (waypoints) → vê player? → CHASE → perto? ATTACK
  perdeu visão 3s → volta PATROL</pre>
<h2>Object pooling (performance mobile)</h2>
<pre>Iniciar/destroir projéteis a cada frame = GC spikes.
Pool: pré-aloque N objetos, reative/desative:
  Queue&lt;GameObject&gt; pool;
  var bala = pool.Count &gt; 0 ? pool.Dequeue() : Instantiate(...)</pre>
<h2>Build e publicação</h2>
<pre>File → Build Settings → plataforma → Build
ANDROID: keystore própria (JAMAIS perca — assina updates),
  AAB para Play (US$ 25 única), otimizações:
  IL2CPP, ARM64, texture compression, automatic signing
iOS: conta Apple (US$ 99/ano), certificados + provisioning
Steam: US$ 100 por jogo, Page + wishlist = marketing</pre>
<h2>Monetização mobile games</h2>
<ul>
<li>Ads recompensados ("veja anúncio → vida extra") — o que mais funciona</li>
<li>Remove ads (IAP R$ 10-30) + cosméticos/skins</li>
<li>Battle pass: recorrência (trabalhoso, só com retenção boa)</li>
<li>Regra: jogo FIRST. Monetização antes da jogabilidade matar retenção = morte</li>
</ul>
<div class="tip">💡 Publique no itch.io (grátis, sem burocracia) seu primeiro jogo — até o "colete runner". Ter um link jogável do seu jogo é o portfólio mais poderoso que existe na indústria de games.</div>`
    }
  ]
},
{
  id: 'sql-avancado', name: 'SQL Avançado & Performance', icon: '🗃', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Window functions, CTEs, tuning real e os padrões que separam o dev que sabe SQL do que DECORA SQL.',
  lessons: [
    {
      id: 'sqlx-1', title: 'Window functions, CTEs e queries de analista', minutes: 15,
      videoSearch: 'sql window functions cte avancado',
      content: `
<h2>Window functions: o superpoder do SQL</h2>
<pre>SELECT
  vendedor, mes, receita,
  SUM(receita) OVER (PARTITION BY vendedor) AS total_vendedor,
  SUM(receita) OVER (ORDER BY mes) AS acumulado,
  LAG(receita) OVER (ORDER BY mes) AS mes_anterior,
  RANK() OVER (ORDER BY receita DESC) AS ranking,
  AVG(receita) OVER (PARTITION BY vendedor ORDER BY mes
                     ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS media_movel
FROM vendas;

// GROUP BY achata linhas; WINDOW mantém cada linha
// e traz a agregação do "vizinhança"</pre>
<h2>CTEs recursivas: hierarquias e grafos</h2>
<pre>// organograma, categorias aninhadas, árvore de BOM:
WITH arvore AS (
  SELECT id, nome, id_pai, 1 AS nivel
  FROM categorias WHERE id_pai IS NULL
  UNION ALL
  SELECT c.id, c.nome, c.id_pai, a.nivel + 1
  FROM categorias c JOIN arvore a ON c.id_pai = a.id
)
SELECT * FROM arvore;</pre>
<h2>CTEs encadeadas: legibilidade profissional</h2>
<pre>WITH mensal AS (
  SELECT date_trunc('month', data) m, SUM(total) receita
  FROM pedidos GROUP BY 1
),
crescimento AS (
  SELECT m, receita,
    receita / LAG(receita) OVER (ORDER BY m) - 1 AS cresc
  FROM mensal
)
SELECT * FROM crescimento WHERE cresc &gt; 0.1 ORDER BY m;</pre>
<h2>Queries de analista que caem em entrevista</h2>
<pre>// retenção por coorte:
SELECT date_trunc('month', primeiro_acesso) coorte,
       COUNT(DISTINCT user_id) novos,
       COUNT(DISTINCT CASE WHEN acesso_mes = 1 THEN user_id END) ativos
FROM ...

// top N por grupo (clássico!):
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY categoria
    ORDER BY preco DESC) rn FROM produtos
) t WHERE rn &lt;= 3;</pre>
<h2>SET operations e pivô</h2>
<pre>UNION (distinct) / UNION ALL (todos) / INTERSECT / EXCEPT
// pivô manual com agregação condicional:
SELECT mes,
  SUM(CASE WHEN canal = 'web' THEN receita END) web,
  SUM(CASE WHEN canal = 'loja' THEN receita END) loja
FROM vendas GROUP BY mes;</pre>
<div class="tip">💡 Pratique no pgexercises.com ou SQLBolt (grátis, browser). Domínio de window functions + CTEs = nível "analista de dados sênior" em qualquer entrevista.</div>`
    },
    {
      id: 'sqlx-2', title: 'Indexes, tuning e arquitetura de dados', minutes: 14,
      videoSearch: 'sql index performance tuning explain',
      content: `
<h2>Como o banco lê seus dados</h2>
<pre>SEM índice: FULL TABLE SCAN — lê linha por linha
COM índice (B-tree): busca binária — salta direto

EXPLAIN ANALYZE SELECT ...;
// leia o plano: onde está o custo? Seq Scan em
// tabela de 10M linhas = você acabou de achar o bug</pre>
<h2>Índices: regras de ouro</h2>
<ul>
<li>INDEX em colunas frequentes de WHERE, JOIN, ORDER BY</li>
<li>Composto: ordem importa! (a,b) serve para a e a+b — não para b só</li>
<li>UNIQUE: índice + integridade de uma vez</li>
<li>PARCIAL: índice só de linhas relevantes (WHERE ativo=true)</li>
<li>COBERTURA: INCLUDE (colunas do SELECT) evita heap fetch</li>
<li>⚠ TODO índice deixa INSERT/UPDATE mais lento — índice é dívida técnica</li>
</ul>
<h2>As queries que matam produção</h2>
<pre>SELECT *               → traga só o necessário
LIKE '%texto'          → não usa índice (full scan)
                             → trigram (PG) ou full-text search
FUNÇÃO na coluna do WHERE: WHERE DATE(criado)='2026-01-01'
  → bloqueia índice; use range: criado &gt;= '2026-01-01' AND &lt; ...
OFFSET gigante         → paginação por cursor (WHERE id &gt; último)
N+1 na aplicação       → JOIN ou batch</pre>
<h2>Modelagem: normalização vs desnormalização</h2>
<pre>3FN (padrão): sem redundância, integridade máxima
Desnormalizar (contagem, cache) SOMENTE com
  medição — leitura 100x mais frequente que escrita</pre>
<h2>Arquitetura além do banco único</h2>
<ul>
<li><strong>Read replica:</strong> leituras em cópia, escrita no primário</li>
<li><strong>Sharding:</strong> divide dados por chave (scale horizontal)</li>
<li><strong>Cache (Redis):</strong> queries quentes fora do banco</li>
<li><strong>Particionamento:</strong> tabelas gigantes por data/região</li>
<li><strong>Análítico (warehouse):</strong> OLTP não roda relatório — copie para lake/warehouse</li>
</ul>
<div class="tip">💡 Teste de sênior: "essa query tá lenta, o que faz?" — resposta certa: EXPLAIN ANALYZE primeiro, índice segundo, reescrever por último. Nunca otimize no achismo.</div>`
    }
  ]
},
{
  id: 'nosql', name: 'NoSQL: MongoDB, Redis e when-to-use', icon: '🍃', tag: '120 aulas · 240 dias', category: 'Programação', duration: '240 dias',
  desc: 'Bancos não-relacionais na prática: documentos, chave-valor, agregações e a arquitetura polyglot.',
  lessons: [
    {
      id: 'nos-1', title: 'MongoDB: documentos, CRUD e agregação', minutes: 14,
      videoSearch: 'mongodb curso basico aggregation',
      content: `
<h2>Documentos vs tabelas</h2>
<pre>// SQL: user em tabela, posts em outra (JOIN)
// MongoDB: user COM posts embutidos (documento):
{
  _id: ObjectId("..."),
  nome: "Rafael",
  email: "rafa@x.com",
  posts: [
    { titulo: "Meu post", tags: ["dev"], curtidas: 12 },
    { titulo: "Outro", tags: ["vida"], curtidas: 3 }
  ],
  criadoEm: ISODate("2026-01-01")
}
// schema FLEXÍVEL: documentos da mesma "collection"
// podem ter campos diferentes (cuidado: vire o caos)</pre>
<h2>CRUD com o driver (Node)</h2>
<pre>const col = db.collection('usuarios')

await col.insertOne({ nome: 'Ana', idade: 30 })
await col.find({ idade: { $gt: 18 } }).toArray()
await col.updateOne({ _id: id }, { $set: { idade: 31 } })
await col.deleteMany({ idade: { $lt: 12 } })

// operadores: $gt $lt $in $regex $and $or $exists</pre>
<h2>Aggregation pipeline (o poder real)</h2>
<pre>db.vendas.aggregate([
  { $match: { ano: 2026 } },              // filtra (como WHERE)
  { $group: { _id: "$vendedor",
              total: { $sum: "$valor" },
              qtd: { $sum: 1 } } },        // GROUP BY
  { $sort: { total: -1 } },
  { $limit: 10 }
])
// stages encadeados = pipeline de ETL no banco</pre>
<h2>Index e modelagem</h2>
<pre>db.usuarios.createIndex({ email: 1 }, { unique: true })
db.posts.createIndex({ titulo: "text" })     // full-text
db.posts.createIndex({ tags: 1 })             // array index

EMBED vs REFERENCE:
  embed: dados que sempre andam juntos (endereço do user)
  reference: dados grandes/compartilhados (posts de milhões)
  regra: como seu código ACESSA, não como normaliza</pre>
<h2>Quando MongoDB NÃO é a escolha</h2>
<ul>
<li>Dados altamente relacionais (financeiro, estoque complexo)</li>
<li>Transações multi-linha críticas (hoje o Mongo tem transações, mas SQL é mais maduro)</li>
<li>Relatórios analíticos pesados (use warehouse)</li>
</ul>
<div class="tip">💡 MongoDB Atlas (free tier) roda no browser sem instalar nada — comece hoje com o cluster gratuito e a playground de queries.</div>`
    },
    {
      id: 'nos-2', title: 'Redis, cache e arquitetura polyglot', minutes: 13,
      videoSearch: 'redis cache curso chave valor',
      content: `
<h2>Redis: o banco na memória</h2>
<pre>String:  SET sessao:abc "user=42" EX 3600   (TTL!)
Hash:    HSET user:42 nome "Ana" email "a@b"
List:    LPUSH fila "tarefa1" / BRPOP (consumer)
Set:     SADD online:users 42 43 / SISMEMBER
Sorted Set: ZADD ranking 100 "player1"  (leaderboard!)
Stream:  eventos type-intrinsic (consumidor groups)

Tudo em memória: leituras ~0.1ms, escritas ~0.2ms
Persistência opcional (RDB snapshot / AOF log)</pre>
<h2>Cache: o padrão que salva banco</h2>
<pre>1. app recebe GET /produtos/123
2. checa Redis: cache.hit? → responde (0.5ms)
3. miss? → consulta PostgreSQL (20ms) → grava Redis (TTL 5min)

Invalidation — os 2 jeitos:
  TTL (simples, aceita dado levemente velho)
  delete explícito no write (cache-aside, consistente)

⚠ Armadilhas: thundering herd (cache expira com
  10k requests simultâneos → lock/mutex), cache
  stampede, memória cara (evicção LRU automática)</pre>
<h2>Usos além de cache</h2>
<ul>
<li><strong>Sessões:</strong> estado de login fora do servidor web (escala horizontal)</li>
<li><strong>Rate limiting:</strong> INCR + EXPIRE por IP/token</li>
<li><strong>Filas leves:</strong> BullMQ (Node) / Celery (Python) sobre Redis</li>
<li><strong>Pub/Sub:</strong> eventos em tempo real entre serviços</li>
<li><strong>Leaderboard:</strong> sorted sets (ZREVRANGE top 10)</li>
<li><strong>Presença:</strong> quem está online agora (SET + TTL)</li>
</ul>
<h2>Arquitetura polyglot persistence</h2>
<pre>Cada banco para o que é MELHOR:
  PostgreSQL  → núcleo transacional (pedidos, usuários)
  MongoDB     → catálogo flexível (e-commerce)
  Redis       → cache, sessões, filas, tempo real
  Elasticsearch → busca full-text complexa
  ClickHouse  → analytics/OLAP billions de linhas

"Use o banco certo para cada dado" — não dogma.</pre>
<div class="tip">💡 Redis no currículo abre porta: cache + filas + rate limit são os 3 padrões de escala mais pedidos em entrevista de backend. instale via Docker: docker run -p 6379:6379 redis e pratique com redis-cli.</div>`
    }
  ]
},
{
  id: 'terraform', name: 'Terraform & Infra as Code', icon: '🏗', tag: '120 aulas · 240 dias', category: 'Infraestrutura', duration: '240 dias',
  desc: 'Infraestrutura como código de verdade: módulos, estados, planos e o padrão de todo cloud engineer.',
  lessons: [
    {
      id: 'ter-1', title: 'Terraform: recursos, providers e state', minutes: 14,
      videoSearch: 'terraform curso basico iaac',
      content: `
<h2>O que é IaC e por que Terraform</h2>
<pre>Infra como CÓDIGO: servidores, redes, bancos
descritos em arquivos versionados (git).
Resultado: ambiente recriável, revisável em PR,
  sem "clique acidental em produção".

Terraform = padrão multi-cloud (AWS, Azure, GCP,
  Kubernetes, Cloudflare, Datadog... 3000+ providers)</pre>
<h2>Seu primeiro código</h2>
<pre>// main.tf
terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~&gt; 5.0" }
  }
}
provider "aws" { region = "us-east-1" }

resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t3.micro"
  tags = { Name = "servidor-web" }
}</pre>
<h2>O ciclo (3 comandos, sempre)</h2>
<pre>terraform init     # baixa providers/modules
terraform plan     # O QUE vai mudar? (read before act!)
terraform apply    # aplica (pede confirmação)

terraform destroy  # destrói tudo do state</pre>
<h2>State: o arquivo da verdade</h2>
<pre>terraform.tfstate: mapeamento código ↔ recursos reais
  ⚠ NUNCA commite no git (segredos em claro!)
  → state REMOTO: S3+DynamoDB (lock), Terraform Cloud,
    Azure Blob, GCS — obrigatório em equipe
  workspaces: dev/staging/prod no mesmo código</pre>
<h2>Variáveis e outputs</h2>
<pre>variable "regiao" {
  type    = string
  default = "us-east-1"
}
resource "aws_instance" "web" {
  instance_type = var.instance_type
}
output "ip_publico" { value = aws_instance.web.public_ip }

// terraform.tfvars: valores locais (não commitar segredos)
// secrets: Vault, SSM Parameter Store, ou variáveis
//   de ambiente TF_VAR_* — nunca em texto no repo</pre>
<div class="tip">💡 Prática sem conta cloud: Docker provider! Suba containers com Terraform localmente (hashicorp.com/edu/terraform tem labs grátis). Conceito 100% igual, custo zero.</div>`
    },
    {
      id: 'ter-2', title: 'Módulos, ambientes e pipelines', minutes: 13,
      videoSearch: 'terraform modules workspace CI CD',
      content: `
<h2>Módulos: infra reutilizável</h2>
<pre>// modules/vpc/main.tf — você escreve 1x
// usa em N projetos:
module "vpc" {
  source = "./modules/vpc"
  cidr   = "10.0.0.0/16"
}
// ou do registry público (terraform.google.com/registry):
// módulos AWS/VPC/EKS prontos e auditados</pre>
<h2>Ambientes: DRY sem perigo</h2>
<pre>estruturas comuns:
  envs/dev, envs/staging, envs/prod
  cada um: main.tf +.tfvars + state separado

⚠ Regra: state SEPARADO por ambiente (workspace
  é o Jeito fácil, mas dirs+pasta state é mais seguro)
  → prod apply nunca compete com dev</pre>
<h2>Refatoração segura</h2>
<pre>1. mv / moved blocks (renomeia sem destruir)
2. plan SIEMPRE antes de apply
3. terraform state mv/rm para remanejar
4. -target só em emergência (code smell)
5. destroy em prod = 2 pessoas + janela</pre>
<h2>Terraform no CI/CD</h2>
<pre>PR → plan automático (comment no PR com o diff!)
merge main → apply automático (com approval)
  → GitHub Actions: hashicorp/setup-terraform
  → plan em PR, apply em push (branch protection)
  → drift detection agendado (plan diário)

Drift = alguém mudou console na mão; o state
não sabe. Plan revela e você reconcilia.</pre>
<h2>O que else não faz (honestidade)</h2>
<ul>
<li>Configuração DENTRO de VMs (use Ansible/Cloud-init)</li>
<li>Deploy de aplicação (CD: ArgoCD, GitHub Actions)</li>
<li>Segredos dinâmicos (Vault faz melhor)</li>
<li>Terraform = PROVISIONA; as outras ferramentas CONFIGURAM/ENTREGAM</li>
</ul>
<div class="tip">💡 Certificação HashiCorp Terraform Associate é a de melhor custo-benefício em infra: estudo de 2-4 semanas, salário cloud sobe junto. combine com o curso de DevOps da Academy = stack completa.</div>`
    }
  ]
},
{
  id: 'linux-admin', name: 'Administração Linux Professional', icon: '🐧', tag: '120 aulas · 240 dias', category: 'Infraestrutura', duration: '240 dias',
  desc: 'Do shell ao servidor: systemd, rede, segurança, performance e os servidores que rodam a internet.',
  lessons: [
    {
      id: 'lin-1', title: 'Sistema: processos, serviços e systemd', minutes: 14,
      videoSearch: 'linux adm sistemas systemd processos',
      content: `
<h2>O que torna Linux "o sistema dos servidores"</h2>
<p>Grátis, estável (uptime de anos), multiusuário, scriptável, roda de smartwatch a supercomputador. 90%+ da nuvem, toda internet (roteadores, servidores) e Android (kernel Linux) dependem dele.</p>
<h2>Gerenciamento de processos</h2>
<pre>ps aux / ps -ef        → processos (colunas chave: PID, %CPU, %MEM, CMD)
top / htop             → monitor interativo (htop: melhor)
kill PID / kill -9     → encerrar (-9 = força, último recurso)
nice/renice            → prioridade CPU
jobs bg fg             → controle do shell
nohup cmd &             → sobrevive ao logout
tmux/screen            → sessões persistentes (SERVIDOR!)</pre>
<h2>systemd: o init moderno</h2>
<pre>systemctl status nginx        → serviço
systemctl start/stop/enable   → ciclo de vida
  enable = inicia no boot

# seu próprio serviço:
# /etc/systemd/system/meuapp.service
[Unit]
Description=Meu App
After=network.target
[Service]
ExecStart=/usr/bin/node /opt/app/index.js
Restart=always
User=appuser
[Install]
WantedBy=multi-user.target</pre>
<h2>Journalctl: logs de sistema</h2>
<pre>journalctl -u nginx -f        → follow do serviço
journalctl --since "1 hour ago"
journalctl -p err             → só erros
journalctl -k                 → kernel (dmesg)</pre>
<h2>Usuários, grupos e permissões (avanzado)</h2>
<pre>useradd -m -s /bin/bash dev; passwd dev
usermod -aG sudo,dev dev
chmod: rwx por dono/grupo/outro (755, 644, 600)
chown user:group arquivo
ACLs: setfacl (permissões além do dono/grupo)
sudoers: visudo SEMPRE (editar à mão = risk de lockout)</pre>
<h2>Agendamento e execução</h2>
<pre>crontab -e:
  0 2 * * * /opt/backup.sh        → backup diário 2h
  */5 * * * * /opt/check.sh       → a cada 5 min
systemd timers: mais moderno (logs integrados, dependências)
at: execução única agendada</pre>
<div class="tip">💡 Instale uma VM Ubuntu Server (ou WSL2) e faça TUDO desta aula nela: criar usuário sem root, serviço systemd próprio, cron de backup. Admin se aprende com as mãos no sistema, não lendo.</div>`
    },
    {
      id: 'lin-2', title: 'Rede, segurança e troubleshooting de servidor', minutes: 14,
      videoSearch: 'linux rede firewall ssh troubleshooting servidor',
      content: `
<h2>Rede no Linux</h2>
<pre>ip a / ip addr          → interfaces e IPs
ip r                    → rotas (gateway padrão)
ss -tulpn               → portas abertas (substitui netstat)
 resolvectl /etc/resolv.conf → DNS
ping/curl/traceroute/mtr → diagnóstico caminho
dig +short dominio.com  → DNS direto
nmcli                   → NetworkManager (desktop/server)</pre>
<h2>Firewall: ufw/firewalld/nftables</h2>
<pre>ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp    → SSH (sempre antes de enabling!)
ufw allow 80,443/tcp
ufw enable
ufw status numbered

⚠ Abra o SSH ANTES de ativar o firewall (ou tranca você pra fora)
firewalld: zones (public/internal) — padrão RHEL/Rocky</pre>
<h2>SSH hardened (o server que não morre)</h2>
<pre>/etc/ssh/sshd_config:
  PermitRootLogin no
  PasswordAuthentication no   → só key
  PubkeyAuthentication yes
  Port 2222                   → obscurece bots (com firewall!)
  MaxAuthTries 3
fail2ban: bane IP após N falhas de login
  → o ataque nº 1 em servidor exposto é credential stuffing</pre>
<h2>Segurança em camadas (checklist)</h2>
<ul>
<li>Updates automáticos: unattended-upgrades (segurança)</li>
<li>Mínimo de serviços: desabilite o que não usa (systemctl disable)</li>
<li>App roda como usuário sem root (nunca root:root em produção)</li>
<li>Backups 3-2-1 testados (restore drill!)</li>
<li>Auditoria: auditd (quem fez o quê)</li>
<li>Monitoring: node_exporter + Grafana ou Netdata</li>
</ul>
<h2>Troubleshooting sistemático (o método)</h2>
<pre>Serviço não responde?
1. systemctl status X     → está rodando? erros?
2. journalctl -u X -n 50  → o que o log diz?
3. ss -tulpn              → porta escutando? em qual IP?
4. curl localhost:porta   → responde localmente?
5. firewall?              → ufw status / nft list
6. recursos?              → free -h, df -h, top (RAM/disco/CPU)
7. rede externa?          → ping gateway, dig DNS

Disco cheio é a causa nº 1 de "mystery failure":
  df -h → du -sh /* | sort -h → logs/temp!</pre>
<div class="tip">💡 "How to Ask Questions the Smart Way" + o método acima = você vira a pessoa que RESOLVE problema de servidor. Admin Linux é a base de DevOps, SRE e segurança — este curso é a fundação de todos.</div>`
    }
  ]
},
{
  id: 'devsecops', name: 'DevSecOps & Segurança de Aplicação', icon: '🔐', tag: '120 aulas · 240 dias', category: 'Segurança', duration: '240 dias',
  desc: 'Segurança que flui no pipeline: SAST, DAST, secrets, supply chain e a cultura shift-left.',
  lessons: [
    {
      id: 'dso-1', title: 'Shift-left: segurança no ciclo de desenvolvimento', minutes: 14,
      videoSearch: 'devsecops shift left sast dast pipeline',
      content: `
<h2>O que é DevSecOps</h2>
<p>Segurança não é etapa do fim — é responsabilidade de todos no fluxo. "Shift left": encontrar vulnerabilidade no código (custo R$ 10) vale 100x mais que em produção (custo: breach, LGPD, reputação).</p>
<h2>As ferramentas do pipeline</h2>
<pre>SAST (estático — lê o código):
  Semgrep, SonarQube, CodeQL, Snyk Code
  → ache SQLi/XSS/hardcoded secrets no PR

DAST (dinâmico — ataca rodando):
  OWASP ZAP, Nuclei
  → rode em staging a cada deploy

SCA (dependências):
  Dependabot, Renovate, Trivy, OWASP Dependency-Check
  → CVEs de libs de terceiro (a maioria dos breaches!)

Secrets scanning:
  gitleaks, trufflehog
  → senha/chave commitada por acidente = o clássico</pre>
<h2>Pipeline de exemplo (GitHub Actions)</h2>
<pre>- name: Secrets scan
  uses: gitleaks/gitleaks-action@v2
- name: SAST (Semgrep)
  uses: semgrep/semgrep-action@v1
- name: Scan deps + imagem (Trivy)
  run: trivy fs . && trivy image minha-app
- name: DAST em staging (ZAP baseline)
  run: zap-baseline.py -t https://staging.app</pre>
<h2>Cultura: os 3 princípios</h2>
<ol>
<li><strong>Como todos são responsáveis:</strong> dev escreve teste de segurança; segurança ensina dev (guilds, office hours)</li>
<li><strong>Automate gates, não bloqueios humanos:</strong> PR com vulnerabilidade crítica = build vermelho automático; revisão de segurança só para o que é crítico/complexo</li>
<li><strong>Feed forward:</strong> cada incidente vira regra automatizada (a vulnerabilidade X não entra de novo)</li>
</ol>
<h2>Threat modeling (o superpoder)</h2>
<pre>Antes de codar a feature:
1. DESENHE o fluxo de dados (STRIDE por componente)
2. Pergunte: o que pode DAR errado? (spoofing, tampering,
   repúdio, info disclosure, DoS, elevation)
3. Mitigue o que for viável; aceite o resto DOCUMENTADO
Ferramentas: OWASP Threat Dragon, Microsoft TMT</pre>
<div class="tip">💡 Comece com 1 coisa: gitleaks no seu repo (5 min) + Dependabot (1 clique). Depois adicione Semgrep. Segurança em camadas incrementais &gt; "segurança total" que nunca chega.</div>`
    },
    {
      id: 'dso-2', title: 'Supply chain, containers e resposta a comprometimento', minutes: 13,
      videoSearch: 'supply chain security container security resposta incidente',
      content: `
<h2>Supply chain: o vetor moderno</h2>
<pre>SolarWinds, xz-utils (backdoor em lib de compressão!),
event-stream, ua-parser-js: ataques NÃO entram pelo
seu código — entram pela SUA dependência.

Defesas:
  - Lockfiles commitados (package-lock, go.sum)
  - Pin de versões + hash verification (npm ci, pip-tools)
  - Imagens base oficiais + digest pinned
  - SBOM (Software Bill of Materials): CycloneDX/Syft
  - Assinatura: Sigstore/cosign (imagem assinada)
  - Rebuild regular (dependência parada = CVE acumulado)</pre>
<h2>Security de containers</h2>
<pre>Dockerfile:
  FROM alpine/distroless (superfície mínima)
  USER appuser (nunca root)
  COPY só o necessário (.dockerignore!)
  imagem immutável em runtime (read-only fs)

Runtime:
  Trivy/Grype scan na imagem
  seccomp/AppArmor/SELinux: chamadas de sistema restritas
  gVisor/Kata: sandbox por container (multi-tenant)
  Kubernetes: PodSecurityStandards, NetworkPolicies
    (deny-all default + allowlist)</pre>
<h2>Resposta a comprometimento (o que fazer quando</h2>
<h3>algo entra)</h3>
<ol>
<li><strong>Contenha:</strong> isole (não desligue — memória é evidência); revogue credenciais/chaves EXPOSTAS</li>
<li><strong>Avise:</strong> LGPD: ANPD + afetados em prazo razoável; contrato com cliente pode exigir horas</li>
<li><strong>Investigue:</strong> logs, imagem forense, IOC (hash, IP, domínio) — volatily no curso de Blue Team</li>
<li><strong>Eradique:</strong> patch da falha, rotate TUDO, reconstrua imagem do zero</li>
<li><strong>Post-mortem:</strong> blameless — como o processo permitiu? 1 lição = 1 automação</li>
</ol>
<h2>Compliance que paga salário</h2>
<pre>LGPD: proteção de dados (DPO, RIPD, base legal)
ISO 27001: SGSI certificado (empresa vende para enterprise)
SOC 2: relatórios de controle (SaaS que vende para EUA)
PCI-DSS: cartão (e-commerce)
→ certificações + DevSecOps = o dev de segurança
  mais valorizado do mercado (R$ 15-35k/mês sênior)</pre>
<div class="tip">💡 Certificações que abrem porta: OSCP (ataque), CompTIA Security+ (base), CISSP (gestão, sênior), e a gratuita: TryHackMe + HackTheBox + PortSwigger Academy (web). Portfólio de labs + 1 CVE/hall of fame = currículo real.</div>`
    }
  ]
},
{
  id: 'suporte-hardware', name: 'Hardware & Suporte de TI', icon: '🔧', tag: '120 aulas · 240 dias', category: 'Infraestrutura', duration: '240 dias',
  desc: 'Montagem, diagnóstico e manutenção: a porta de entrada real da TI brasileira (e o caminho para tudo).',
  lessons: [
    {
      id: 'hdp-1', title: 'Hardware: peças, montagem e upgrade', minutes: 14,
      videoSearch: 'montagem computador hardware peças curso',
      content: `
<h2>Anatomia do PC (o que cada peça faz)</h2>
<pre>CPU:   o cérebro (Intel/AMD — soquetes mudam!)
Placa-mãe (motherboard): conecta tudo (chipset,
  soquete, RAM suportada, slots M.2/PCIe)
RAM:   memória de trabalho (DDR4/DDR5 — capacity
  e velocidade; dual channel = 2 pentes idênticos)
GPU:   placa de vídeo (jogos, IA, edição — ou
  GPU integrada na CPU para uso básico)
SSD:   armazenamento (NVMe M.2 = 10x mais rápido
  que SATA; NVMe Gen4 é o padrão 2026)
Fonte (PSU): a peça mais negligenciada — 80 Plus
  Bronze/Gold, potência real (não "pico")
Gabinete: airflow (2+ fans: frente entra, trás sai)</pre>
<h2>Montagem passo a passo (à prova de erro)</h2>
<ol>
<li>Superfície isolada (não carpete — estática)</li>
<li>CPU no soquete (alinhamento do triângulo; ALavanca sem força)</li>
<li>RAM nos slots corretos (geralmente A2+B2 para dual)</li>
<li>M.2 SSD (parafuso, sem forçar)</li>
<li>Placa-mãe no gabinete (standoffs!)</li>
<li>Fonte (ventilador para baixo em gabinetes padrão)</li>
<li>Cabo front-panel (power switch — o que mais confunde)</li>
<li>GPU no PCIe x16 (clique da trava)</li>
<li>Cable management (airflow + estética)</li>
<li>Primeiro boot: BIOS → XMP/EXPO (RAM speed!) → instalar SO</li>
</ol>
<h2>Diagnóstico de defeitos (o método)</h2>
<pre>Não liga: cabo → fonte (papel clip test) → botão do case
Liga sem imagem: RAM (teste 1 pente, limpar contatos
  com borracha) → GPU → beep codes/LED da placa-mãe
Trava na BIOS: storage desconectado? CMOS reset (bateria)
Liga e desliga: curto (standoff faltando?), fonte fraca
Lento: HDD mecânico → SSD; 4GB RAM → 8+; thermal paste
  seca (CPU quente = throttle)
Telas azuis: RAM (memtest86), disco (SMART), driver</pre>
<h2>Ferramentas do técnico</h2>
<ul>
<li>Chave Phillips nº 2 (imã na ponta = paz)</li>
<li>Pulseira antiestática (ou tocar metal antes)</li>
<li>Pen drive bootável (Ventoy: Windows/Linux/memtest)</li>
<li>HWMonitor/GPU-Z (temperatura), CrystalDiskInfo (saúde SSD)</li>
<li>Multímetro básico (fonte, tomadas)</li>
<li>Sopro/comprimido ar + pincel (limpeza = vida útil)</li>
</ul>
<div class="tip">💡 Pratique: monte/desmonte um PC velho (OLX: R$ 200-400). Desmontar 3 máquinas = diagnóstico afiado. Suporte de TI é a porta de entrada da carreira: help desk → infra/dev → senioridade com base prática real.</div>`
    },
    {
      id: 'hdp-2', title: 'Redes caseiras, suporte e carreira em TI', minutes: 13,
      videoSearch: 'suporte ti help desk carreira rede casa',
      content: `
<h2>Rede residencial profissional</h2>
<pre>Roteador: posição CENTRAL, elevada, longe de micro-ondas
  e metal (armário = prisão do Wi-Fi)
2.4GHz: alcance, compatibilidade com IoT antigo
5GHz: velocidade, alcance curto (gaming/streaming)
6GHz (Wi-Fi 6E/7): o novo "cabo sem fio"
Canais: app Wi-Fi Analyzer → escolha o menos lotado
Mesh: casa grande = 2-3 nodes (ONE nome, ONE senha)
Repetidor: última opção (mete metade da velocidade)
Cabo Ethernet: onde possível, SEMPRE (gaming, office)
QoS no roteador: priorize a máquina que importa</pre>
<h2>Suporte: o fluxo que resolve</h2>
<ol>
<li><strong>Escute e reproduza:</strong> o que exatamente acontece? quando? desde quando?</li>
<li><strong>Isole a camada:</strong> físico (cabo/luz) → rede (ping) → sistema → aplicativo</li>
<li><strong>Mude 1 coisa por vez:</strong> teste e registre (mudar 3 = não sabe o que funcionou)</li>
<li><strong>Documente:</strong> ticket com sintoma, causa, solução (knowledge base = o ativo da equipe)</li>
<li><strong>Escalar com contexto:</strong> o nível 2 recebe diagnóstico, não "não funciona"</li>
</ol>
<h2>Os 10 chamados mais comuns (e a causa real)</h2>
<pre>"Internet lenta" → Wi-Fi saturado / plano / device com update
"Computador lento" → HDD mecânico / RAM / malware / startup
"Não imprime" → fila travada / driver / papel (sim, papel)
"Esqueci a senha" → reset + MFA + política de senhas
"E-mail não chega" → DNS / caixa cheia / filtro
"Monitor sem sinal" → cabo / RAM / GPU (o clássico)
"Wi-Fi cai" → canal / roteador antigo / interferência
"Áudio não sai" → dispositivo padrão errado (70% dos casos)
"Notebook aquece" → pasta térmica / ventoinha / superfície
"Blu-ray... tela azul" → RAM/driver/update pendente</pre>
<h2>A carreira de TI (mapa real)</h2>
<pre>ENTRY: help desk / suporte N1 (6-12 meses)
  → certificações: CompTIA A+ (hardware),
    Network+ (rede), Microsoft/ AWS Fundamentals
MID:   N2/N3, infra, desktop support, NOC
  → Linux, redes (Cisco CCNA), cloud basics
SENIOR: dev/DevOps/admin/cloud/security
  → os cursos de Programação/DevOps/Redes/
    Segurança desta Academy são o caminho</pre>
<h2>Mercado brasileiro</h2>
<p>Suporte/help desk: R$ 1.5-3k inicial, com crescimento rápido para infra/dev (R$ 5-20k). TI é uma das poucas áreas onde entrada sem diploma + certificação + portfólio é caminho REAL e validado.</p>
<div class="tip">💡 Plano de 90 dias: 1) monte/pratique hardware, 2) rede da própria casa dominada (Wi-Fi analyzer + QoS), 3) monte um laboratório (VMs + rede simulada), 4) estude para A+ ou Linux Essentials. Primeiro estágio de suporte sai em meses, não anos.</div>`
    }
  ]
}
];