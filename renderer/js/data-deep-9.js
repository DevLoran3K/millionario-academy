/* Aulas completas (deep) — Go, Rust, C/C++, Mobile, Shell, Git */
const DEEP_CONTENT_9 = {
'go-1': `<p><strong>Nesta aula, você vai aprender os fundamentos de Go: por que a linguagem nasceu no Google, como funciona um programa mínimo, variáveis e tipos com zero values, funções que devolvem erro como valor, structs e métodos com receivers por valor ou ponteiro, o controle de fluxo enxuto do <code>if</code> e do <code>for</code>, e o <code>defer</code> — tudo com código real e comentado.</strong></p>
<h2>Por que Go existe: simplicidade como estratégia</h2>
<p>Go foi criada no Google em 2009 porque os engenheiros passavam mais tempo esperando a compilação de C++ do que escrevendo código. A resposta foi uma linguagem deliberadamente pequena: cerca de 25 palavras reservadas, sem herança de classes, sem exceções, sem sobrecarga de operadores. O que Go ganha em troca é velocidade de compilação (segundos, mesmo em projetos enormes), um binário único e estático, sem dependências do sistema, e concorrência nativa com goroutines. É por isso que Docker, Kubernetes, Terraform e Prometheus são escritos em Go: operação simples, startup rápido e leitura fácil do código dos outros.</p>
<p>Pense em Go como um estojo de ferramentas bem organizado: poucas ferramentas, todas afiadas, impossíveis de combinar de formas bizarras. Outras linguagens são uma caixa com cem ferramentas onde metade funciona de três jeitos diferentes; a manutenção vira arqueologia. Em equipes, menos jeitos de fazer a mesma coisa significa menos reunião para decidir estilo — e o próprio <code>gofmt</code> impõe a formatação, eliminando discussões de tabulação para sempre.</p>
<h2>O programa mínimo e o ciclo de vida do módulo</h2>
<p>Todo arquivo Go começa declarando o <code>package</code>. O pacote <code>main</code> é especial: ele define um executável, e a função <code>main()</code> é o ponto de entrada obrigatório. O módulo (criado com <code>go mod init</code>) guarda o nome do projeto e as dependências em <code>go.mod</code> — o equivalente ao <code>package.json</code>, mas sem registry central obrigatório.</p>
<pre>// main.go — o "Olá, mundo" completo
package main // declara o pacote (main = executável)

import "fmt" // fmt = entrada/saída formatada da stdlib

func main() {
    fmt.Println("Olá, mundo!") // Println adiciona quebra de linha
}</pre>
<pre># o ciclo de vida essencial (terminal):
go run main.go        // compila em memória e executa
go build -o app .     // gera o binário ./app (arquivo único!)
go vet ./...          // analisa código suspeito (use sempre)
gofmt -w .            // formata todo o projeto automaticamente
go mod init meuapp    // cria go.mod na primeira vez</pre>
<p>Detalhe que surpreende quem vem de outras linguagens: import sem uso <strong>não compila</strong>. O compilador exige que você remova o que não usa. Isso parece chato na primeira semana e maravilhoso na primeira vez que você abre um projeto gigante de outra pessoa sem rastro de imports mortos.</p>
<h2>Variáveis, inferência e os zero values</h2>
<p>Go inicializa <strong>toda</strong> variável com um valor zero sensato. Não existe "variável não inicializada" com lixo de memória: <code>int</code> nasce <code>0</code>, <code>string</code> nasce <code>""</code>, <code>bool</code> nasce <code>false</code> e ponteiro nasce <code>nil</code>. Essa garantia elimina uma classe inteira de bugs clássicos de C.</p>
<pre>var x int = 42          // declaração explícita
y := 3.14               // := infere float64 (só dentro de função!)
z := "texto"            // infere string
const PI = 3.14159      // constante: compilada, não ocupa memória

// zero values — Go inicializa tudo, sempre:
var i int        // 0
var s string     // "" (vazia, mas válida)
var b bool       // false
var p *int       // nil (ponteiro para nada)
// var lista []int // nil (slice vazia; len(lista)==0 é verdade)</pre>
<div class="tip">💡 Regra prática: dentro de funções use <code>:=</code> (curto e legível); em declarações de pacote (nível global) use <code>var</code> ou <code>const</code>, porque <code>:=</code> é proibido fora de função. E desconfie de <code>float64</code> para dinheiro — use inteiros de centavos.</div>
<h2>Funções: múltiplos retornos e erro como valor</h2>
<p>Go não tem exceções. Em vez disso, funções que podem falhar devolvem um <code>error</code> junto do resultado, e quem chamou é obrigado a olhar para ele — o compilador não deixa ignorar sem querer (ferramentas como <code>errcheck</code> denunciam). Isso força o tratamento de erro a ficar visível no fluxo, linha a linha, em vez de escondido num <code>try</code> três funções acima.</p>
<pre>import "errors"

// erro como valor de retorno — o padrão idiomático:
func dividir(a, b int) (int, error) {
    if b == 0 {
        return 0, errors.New("divisão por zero")
    }
    return a / b, nil // nil = sem erro
}

resultado, err := dividir(10, 3)
if err != nil {
    // trate aqui, não "depois": o erro é parte do fluxo
    fmt.Println("falhou:", err)
    return
}
fmt.Println(resultado) // 3

// retorno nomeado (útil só em funções curtas):
func somar(a, b int) (soma int) {
    soma = a + b
    return // devolve soma "de graça"
}</pre>
<p>Retornos múltiplos também servem para o padrão <em>valor, ok</em> dos mapas (<code>v, existe := mapa[chave]</code>) e para funções que retornam um ponteiro e um booleano de sucesso. A lição de design: em Go, <strong>falhar é um caminho normal e tipado</strong>, não uma explosão que foge do escopo.</p>
<h2>Structs, métodos e receivers: valor ou ponteiro?</h2>
<p>Go não tem classes. O papel delas é das <strong>structs</strong> (registros com campos) mais <strong>métodos declarados fora da struct</strong> com um receiver entre parênteses. Campo com maiúscula é exportado (visível fora do pacote); minúscula é privado. A escolha do receiver é a decisão mais importante desta seção:</p>
<ul>
<li><strong>Receiver por valor</strong> <code>(u Usuario)</code>: recebe uma cópia. Use quando o método só lê, ou quando o tipo é pequeno e imutável.</li>
<li><strong>Receiver por ponteiro</strong> <code>(u *Usuario)</code>: recebe o endereço. Use quando o método modifica o original — e sempre que o valor seria caro de copiar.</li>
<li>Nunca misture os dois para o mesmo tipo sem razão: o compilador não proíbe, mas a legibilidade paga a conta depois.</li>
</ul>
<pre>type Usuario struct {
    Nome  string // exportado (começa com maiúscula)
    Email string
    Idade int
}

// método por VALOR: lê, não modifica (cópia barata aqui)
func (u Usuario) Apresentar() string {
    return fmt.Sprintf("Sou %s, %d anos", u.Nome, u.Idade)
}

// método por PONTEIRO: modifica o original
func (u *Usuario) Aniversario() {
    u.Idade++ // altera o Usuario de verdade
}

ana := Usuario{Nome: "Ana", Idade: 30}
fmt.Println(ana.Apresentar()) // Sou Ana, 30 anos
ana.Aniversario()             // ponteiro: Go chama (&amp;ana).Aniversario()
fmt.Println(ana.Idade)        // 31</pre>
<h2>Controle de fluxo enxuto: if sem parênteses, for único</h2>
<p>Go tem um único laço, o <code>for</code>, e nenhuma palavra obrigatória a mais por vaidade. O <code>if</code> não usa parênteses (mas as chaves são obrigatórias, sempre). Esses dois fatos juntos explicam por que código Go de desconhecidos parece familiar em minutos.</p>
<pre>// if com inicialização curta (escopo limitado ao if):
if x := calcular(); x &gt; 10 {
    fmt.Println("grande:", x)
} // x morre aqui — escopo higiênico!

for i := 0; i &lt; 10; i++ { }       // for clássico estilo C
for _, v := range nomes { }          // range: índice descartado, valor v
for idx, v := range nomes { }        // range com os dois
for { }                              // infinito (use com break/select)
for condicao { }                     // while disfarçado

// switch limpo, com inicialização opcional:
switch dia := hoje(); dia {
case "sábado", "domingo":
    fmt.Println("fim de semana")
default:
    fmt.Println("dia útil")
}</pre>
<h2>Defer: limpeza garantida sem finally</h2>
<p><code>defer</code> agenda uma chamada para o momento em que a função retorna — nem antes, nem depois, mesmo se um <code>panic</code> sair voando. É o mecanismo padrão para fechar arquivos, desbloquear mutexes e encerrar conexões. A analogia honesta: defer é o <code>try/finally</code> sem a cerimônia, e a ordem de execução é LIFO (último agendado, primeiro executado), como uma pilha de pratos.</p>
<pre>func processar(caminho string) error {
    arq, err := os.Open(caminho)
    if err != nil {
        return err // nada para fechar ainda
    }
    defer arq.Close() // fecha ao SAIR da função, qualquer caminho

    // ...processa o arquivo normalmente...
    return nil
} // Close roda aqui, mesmo se algo acima der panic</pre>
<div class="tip">⚠ Cuidado clássico: <code>defer</code> em loop grande acumula todas as chamadas até a função terminar — 10 mil arquivos abertos de uma vez. Nesses casos, feche explicitamente no corpo do loop ou extraia uma função auxiliar por iteração.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um módulo <code>conta</code> com uma struct <code>Conta{Titular string, Saldo float64}</code>, método por valor <code>Resumo()</code> e método por ponteiro <code>Depositar(v float64) error</code> que rejeita valores negativos devolvendo erro. Teste chamando <code>Depositar(-10)</code> e imprimindo o erro.</li>
<li>Escreva uma função <code>maiorDeTres(a, b, c int) int</code> usando <code>if</code> com inicialização curta, e outra versão com <code>switch</code>; compare o tamanho e a legibilidade das duas.</li>
<li>Simule o problema do defer em loop: abra e feche 5 arquivos com <code>defer</code> dentro de uma função separada chamada por iteração e explique, em um comentário, por que isso resolve a acumulação.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Go compila rápido, gera binário único estático e tem concorrência nativa — por isso domina a infraestrutura moderna (Docker, Kubernetes).</li>
<li>Toda variável nasce com zero value sensato (<code>0</code>, <code>""</code>, <code>false</code>, <code>nil</code>); <code>:=</code> infere o tipo dentro de funções.</li>
<li>Erro é valor de retorno obrigatório (<code>(resultado, error)</code>), nunca exceção escondida — o fluxo de falha fica visível.</li>
<li>Structs + métodos com receiver por valor (leitura) ou ponteiro (modificação); maiúscula exporta, minúscula encapsula.</li>
<li>Um laço só (<code>for</code>/<code>range</code>), <code>if</code> sem parênteses e <code>defer</code> LIFO garantem limpeza em qualquer caminho de saída.</li>
</ul>`,
'go-2': `<p><strong>Nesta aula, você vai aprender concorrência em Go de verdade: goroutines baratas gerenciadas pelo runtime, channels como estradas de comunicação tipadas, WaitGroup para esperar trabalhadores, select para ouvir vários canais, worker pools com channels bufferizados e o contexto para cancelar operações — o coração do Go moderno.</strong></p>
<h2>Goroutines: threads leves do tamanho de uma função</h2>
<p>Uma goroutine é uma função executada em paralelo pelo runtime de Go, com pilha inicial de cerca de 2 KB que cresce e encolhe conforme a necessidade. Uma thread do sistema operacional custa tipicamente 1 MB de pilha. Essa diferença de 500x significa que um servidor Go pode manter <strong>milhares</strong> de goroutines ativas sem suar, enquanto o modelo "uma thread por conexão" de outras plataformas desmorona ou exige pools complicados. Escrever <code>go f()</code> é tudo: a palavra <code>go</code> suspende o "quando" e entrega a tarefa ao escalonador.</p>
<p>A analogia certa é uma cozinha com um chef-escalonador: cada goroutine é um pedido na comanda; o runtime troca de pedido a cada bloqueio de I/O (rede, disco, canal) sem desperdiçar CPU. O problema que o programador precisa resolver sozinho é sincronização: quem termina quando, quem lê o quê, quem cancela quem.</p>
<pre>import (
    "fmt"
    "time"
)

func main() {
    go dizer("olá")   // executa em paralelo (goroutine leve!)
    dizer("mundo")    // na goroutine principal
    time.Sleep(10 * time.Millisecond) // gambiarra didática:
}                                      // em código real, use WaitGroup

func dizer(s string) { fmt.Println(s) }

// ERRO CLÁSSICO: main termina e mata todas as goroutines.
// Se a função principal retornar, o programa encerra na hora,
// goroutines pendentes ou não. Sempre sincronize a saída.</pre>
<div class="tip">💡 Goroutine custa ~2 KB (thread do SO: ~1 MB). Gova criar milhares sem suffer — mas quem encerra o programa é sempre a função <code>main</code> retornando. Sincronize com WaitGroup ou channels, nunca com <code>time.Sleep</code> em produção.</div>
<h2>Channels: as estradas entre goroutines</h2>
<p>Channels criam pipes tipados entre goroutines: você envia com <code>ch &lt;- valor</code> e recebe com <code>&lt;-ch</code>. Por padrão, channel é <strong>síncrono</strong>: enviar bloqueia até alguém receber, e receber bloqueia até alguém enviar. Esse encontro forçado é justamente a sincronização — não há dado lido "no meio do caminho" por engano. É a materialização do lema famoso de Go: <em>não se comunique compartilhando memória; compartilhe memória comunicando.</em></p>
<pre>ch := make(chan string) // canal sem buffer (síncrono)

go func() {             // função anônima em goroutine:
    ch &lt;- "resultado"   // envia: bloqueia até alguém receber
}()

msg := &lt;-ch             // recebe: bloqueia até alguém enviar
fmt.Println(msg)        // resultado (a goroutine já pode morrer)

// fechar um canal sinaliza "não vem mais nada":
go func() {
    defer close(ch) // quem envia fecha; quem recebe lê
    ch &lt;- "um"
    ch &lt;- "dois"
}()
for v := range ch {     // range termina quando o canal fecha
    fmt.Println(v)
}</pre>
<p>Regras que evitam deadlock: só quem envia fecha o canal; nunca envie em canal fechado (panic na hora); e se ninguém recebe, o remetente bloqueia para sempre. Deadlock em Go, aliás, é detectado pelo runtime em casos simples — o programa morre com a mensagem <em>fatal error: all goroutines are asleep</em>, que é a forma educada de dizer "você travou tudo".</p>
<h2>WaitGroup: esperar todos os trabalhadores</h2>
<p>Quando você dispara N goroutines e precisa do resultado de todas antes de seguir, a ferramenta é <code>sync.WaitGroup</code>: um contador que soma tarefas com <code>Add(1)</code>, decrementa com <code>Done()</code> ao fim de cada uma (normalmente via <code>defer</code>) e bloqueia em <code>Wait()</code> até zerar. É o "esperar o time terminar o relatório" da concorrência.</p>
<pre>var wg sync.WaitGroup

for _, url := range urls {
    wg.Add(1)                 // 1) registra a tarefa ANTES de lançar
    go func(u string) {       // passe u como parâmetro!
        defer wg.Done()       // garante o decremento, mesmo com panic
        buscar(u)             // seu trabalho concorrente aqui
    }(url)                    // 2) passa o valor na criação (não por closure tardia)
}
wg.Wait() // bloqueia até todas as Done() acontecerem

// NOTA HISTÓRICA: em Go antigo, capturar a variável do loop
// na closure causava todos lerem o ÚLTIMO valor. Desde o Go 1.22
// cada iteração tem sua variável — mas passar como parâmetro
// continua sendo o hábito mais seguro e legível.</pre>
<h2>Select: ouvir vários canais ao mesmo tempo</h2>
<p>E se duas fontes podem responder e você quer a primeira que chegar — ou desistir depois de um prazo? O <code>select</code> é um <code>switch</code> sobre canais: ele bloqueia até <em>algum</em> caso ficar pronto e executa esse caso. É a base de timeouts, de multiplexação e de loops de eventos em Go.</p>
<pre>select {
case msg := &lt;-canal1:
    fmt.Println("de 1:", msg)
case msg := &lt;-canal2:
    fmt.Println("de 2:", msg)
case &lt;-time.After(2 * time.Second): // canal de tempo: dispara após 2s
    fmt.Println("timeout! ninguém respondeu")
default: // opcional: não bloqueia se nada estiver pronto
    fmt.Println("sem mensagens agora")
}</pre>
<p>Com <code>default</code>, o <code>select</code> vira uma sondagem não-bloqueante; sem ele, é um espera-multicanal perfeita. Um padrão elegante é o loop de servidor: receber mensagens, sinais de shutdown e timers num único <code>for { select { ... } }</code>, sem threads de polling.</p>
<h2>Channels bufferizados e worker pools</h2>
<p>Um channel com buffer (<code>make(chan T, N)</code>) permite N envios sem receptor imediato — funciona como uma fila limitada. Bufferizado demais esconde backpressure; zerado expõe cada encontro. O padrão profissional que combina tudo é o <strong>worker pool</strong>: N goroutines eternas lendo de um canal de tarefas e escrevendo num canal de resultados, com o produtor alimentando e fechando ao terminar.</p>
<pre>// buffer: não bloqueia até encher (fila com capacidade fixa)
buffered := make(chan int, 10)

type Job struct{ URL string }

// worker pool: N workers (4) processando M tarefas (jobs):
jobs := make(chan Job, 100)        // fila de entrada
for i := 0; i &lt; 4; i++ {           // 4 trabalhadores fixos
    go worker(jobs)                // cada um lê do mesmo canal
}
go func() {                        // produtor em goroutine própria:
    for _, j := range todosJobs {  // alimenta a fila...
        jobs &lt;- j
    }
    close(jobs)                    // ...e fecha: workers saem do range
}()
// worker típico termina sozinho quando jobs fecha e esvazia.</pre>
<h2>Context: cancelamento que atravessa a pilha</h2>
<p>Em sistemas reais, metade da concorrência é sobre <strong>parar</strong>: timeout de HTTP, usuário fechou a aba, servidor desligando. O pacote <code>context</code> padroniza isso: um contexto carrega prazo, cancelamento e valores request-scoped, e operações de I/O respeitosas (HTTP, banco, RPC) ouvem o canal <code>Done()</code> do contexto. Cancelar o pai cancela todos os filhos — uma cascata limpa e previsível.</p>
<pre>ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel() // libera recursos do contexto ao sair

req, _ := http.NewRequestWithContext(ctx, "GET", url, nil)
resp, err := http.DefaultClient.Do(req)
// se passar 5s: a request é cancelada automaticamente,
// err == context.DeadlineExceeded (ou Canceled)

// numa goroutine, o padrão de escuta é:
select {
case &lt;-ctx.Done():       // prazo estourou ou cancel() foi chamado
    return ctx.Err()
case &lt;-outroCanal:
    // ...continua o trabalho...
}</pre>
<div class="tip">⚠ Nunca passe <code>context.Context</code> como campo de struct nem guarde um contexto global: ele é o primeiro parâmetro da função (<code>ctx</code>), flui para baixo na chamada e morre com a requisição. E channel nil em select bloqueia para sempre — útil como truque, venenoso como acidente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Baixe 5 URLs em paralelo com WaitGroup + goroutines, medindo o tempo total; compare com a versão sequencial e explique a diferença em um comentário no código.</li>
<li>Implemente um worker pool com 3 workers, 9 tarefas e um canal de resultados bufferizado; feche os canais na ordem certa e use <code>defer wg.Done()</code> em cada worker.</li>
<li>Crie um <code>select</code> com timeout de 100 ms escutando um canal que só recebe após 300 ms; trate o timeout imprimindo uma mensagem e cancelando com <code>context.WithTimeout</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Goroutines são funções paralelas de ~2 KB gerenciadas pelo runtime; <code>go f()</code> lança, e <code>main</code> retornando encerra tudo.</li>
<li>Channels são pipes tipados e (por padrão) síncronos: envio e recebimento se encontram; quem envia fecha, quem recebe faz <code>range</code> até o fim.</li>
<li><code>WaitGroup</code> (Add/Done/Wait) espera um time inteiro de goroutines terminar sem gambiarra de sleep.</li>
<li><code>select</code> ouve vários canais e <code>time.After</code>, implementando timeouts e multiplexação em um único ponto.</li>
<li>Worker pools combinam canal de tarefas bufferizado + N workers + produtor que fecha — o padrão de concorrência mais reutilizável de Go.</li>
<li><code>context</code> carrega prazo e cancelamento em cascata por toda a pilha de chamadas de I/O.</li>
</ul>`,
'go-3': `<p><strong>Nesta aula, você vai aprender Go na prática: subir uma API HTTP só com a biblioteca padrão, organizar um projeto profissional em camadas, tratar e embrulhar erros com <code>%w</code>, escrever testes com o pacote <code>testing</code> embutido e entender por que empresas escolhem Go para serviços de produção.</strong></p>
<h2>API HTTP com a stdlib (sem framework!)</h2>
<p>Go traz servidor HTTP completo na biblioteca padrão: roteamento, cliente, JSON e middleware são <code>net/http</code> + <code>encoding/json</code>. Para a maioria dos serviços, isso basta — menos dependências, menos superfície de ataque, binário menor. Frameworks como chi, echo ou gin entram quando o projeto cresce.</p>
<pre>package main

import (
    "encoding/json"
    "net/http"
)

type Resposta struct {
    OK       bool   \`json:"ok"\`
    Mensagem string \`json:"mensagem"\`
}

func handler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    // Encode escreve o JSON direto na resposta (sem bufim):
    json.NewEncoder(w).Encode(Resposta{OK: true, Mensagem: "oi"})
}

func main() {
    http.HandleFunc("/api", handler) // roteamento embutido
    http.ListenAndServe(":8080", nil) // bloqueia atendendo
}</pre>
<p>Repare nas tags <code>json:"ok"</code>: elas mapeiam o campo Go para o nome no JSON. Handler de API profissional valida métodos e entradas, define status corretos (201 ao criar, 400 entrada inválida, 404 recurso ausente) e nunca devolve stack trace ao cliente — detalhe interno fica no log.</p>
<h2>Servidor com timeouts e leitura de corpo</h2>
<pre>func criarUsuario(w http.ResponseWriter, r *http.Request) {
    if r.Method != http.MethodPost {
        http.Error(w, "método não permitido", http.StatusMethodNotAllowed)
        return
    }
    var in Usuario                    // struct de entrada
    if err := json.NewDecoder(r.Body).Decode(&amp;in); err != nil {
        http.Error(w, "JSON inválido", http.StatusBadRequest)
        return
    }
    // valide ANTES de tocar no banco:
    if in.Email == "" || in.Nome == "" {
        http.Error(w, "campos obrigatórios", http.StatusUnprocessableEntity)
        return
    }
    w.WriteHeader(http.StatusCreated) // 201 Created
    json.NewEncoder(w).Encode(in)
}

srv := &amp;http.Server{
    Addr:         ":8080",
    ReadTimeout:  5 * time.Second,  // defesas contra clientes lentos
    WriteTimeout: 10 * time.Second,
    IdleTimeout:  60 * time.Second,
}
srv.ListenAndServe()</pre>
<h2>Estrutura de projeto que escala</h2>
<p>Projetos Go médios seguem convenção simples: <code>cmd/</code> guarda os executáveis (um por binário), <code>internal/</code> guarda o código que não deve ser importado por outros módulos, e o restante fica na raiz do módulo. Dentro de <code>internal</code>, separe handlers (HTTP), services (regra de negócio) e repository (banco): o handler traduz HTTP, o service decide, o repository persiste.</p>
<pre>meuapp/
  cmd/api/main.go        // entry point: monta tudo, sobe servidor
  internal/
    handlers/            // handlers HTTP finos (só request/response)
    services/            // regra de negócio, casos de uso
    repository/          // SQL/banco: única camada que fala com DB
    model/               // structs e erros de domínio
  go.mod                 // módulo + dependências (go mod tidy gera)
  go.sum                 // hashes das dependências (não editar à mão)</pre>
<div class="tip">💡 Dependência em Go entra com <code>go get pacote@versao</code> e sai com <code>go mod tidy</code>. Commitar <code>go.mod</code> e <code>go.sum</code> torna o build reproduzível em qualquer máquina — inclusive no CI.</div>
<h2>Erros do jeito Go: contexto com %w</h2>
<p>Devolver <code>fmt.Errorf("contexto: %w", err)</code> embrulha o erro original preservando-o na cadeia: quem chama pode inspecionar com <code>errors.Is</code> (é este erro sentinela?) ou <code>errors.As</code> (é deste tipo?). A regra de ouro: erros de baixo nível ganham contexto a cada camada que sobe — sem esconder a causa.</p>
<pre>var ErrNaoEncontrado = errors.New("não encontrado") // erro sentinela

func buscar(id int) (*Usuario, error) {
    u, err := repo.Pegar(id)
    if err != nil {
        // %w preserva a cadeia; o texto dá o contexto da camada:
        return nil, fmt.Errorf("ao buscar usuário %d: %w", id, err)
    }
    return u, nil
}

// no handler, inspecione a cadeia (não compare strings!):
if errors.Is(err, ErrNaoEncontrado) {
    http.Error(w, "não encontrado", http.StatusNotFound)
    return
}</pre>
<h2>Testes built-in, sem framework</h2>
<p>Arquivos <code>*_test.go</code> no mesmo pacote ou em <code>pacote_test</code> declaram funções <code>TestXxx(t *testing.T)</code>. <code>go test ./...</code> roda tudo; <code>-race</code> liga o detector de data races (obrigatório ao mexer em concorrência); <code>-cover</code> mostra cobertura. Tabelas de casos (<em>table-driven tests</em>) são o idioma local.</p>
<pre>// arquivo: math_test.go
func TestSomar(t *testing.T) {
    casos := []struct{ a, b, want int }{
        {2, 3, 5}, {0, 0, 0}, {-1, 1, 0}, // tabela de casos
    }
    for _, c := range casos {
        if got := Somar(c.a, c.b); got != c.want {
            t.Errorf("Somar(%d,%d) = %d, want %d", c.a, c.b, got, c.want)
        }
    }
}
// go test ./...            // todos os pacotes
// go test -race -cover ./... // corrida + cobertura</pre>
<h2>Por que empresas amam Go</h2>
<ul>
<li><strong>Binário único estático:</strong> deploy é copiar um arquivo — sem "funciona na minha máquina", sem runtime para instalar.</li>
<li><strong>Startup em milissegundos e RAM mínima:</strong> perfeito para containers e Kubernetes, onde cada MB e segundo custam dinheiro.</li>
<li><strong>Concorrência nativa:</strong> escala para milhares de conexões sem frameworks pesados.</li>
<li><strong>gofmt obrigatório:</strong> o código de todo mundo parece igual; revisão de PR discute lógica, não estilo.</li>
</ul>
<div class="tip">⚠ <code>ListenAndServe</code> sem timeouts é o erro de principiante mais comum: um cliente que manda bytes devagar segura a conexão para sempre (Slowloris). Configure <code>ReadTimeout</code>, <code>WriteTimeout</code> e <code>IdleTimeout</code> desde o primeiro deploy.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Suba a API mínima com <code>/api</code> e um <code>POST /usuarios</code> que valida nome/email, devolve 201 e imprime no log o usuário criado.</li>
<li>Refatore o handler para chamar um service fictício e embrulhe o erro dele com <code>%w</code>; trate <code>ErrNaoEncontrado</code> com <code>errors.Is</code> devolvendo 404.</li>
<li>Escreva testes table-driven para a validação de usuário (válido, sem email, email sem @) e rode com <code>-race</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>A stdlib de Go já é um servidor HTTP completo: <code>net/http</code> + <code>encoding/json</code> bastam para a maioria das APIs.</li>
<li>Estrutura profissional: <code>cmd/</code> para executáveis, <code>internal/</code> com handlers, services e repository separados.</li>
<li>Erros ganham contexto com <code>%w</code> e são inspecionados com <code>errors.Is/As</code> — nunca por comparação de string.</li>
<li>Testes são built-in (<code>testing</code>), table-driven, com <code>-race</code> para concorrência e <code>-cover</code> para cobertura.</li>
<li>Binário único, startup rápido e formatação imposta fazem de Go a escolha padrão de infraestrutura moderna.</li>
</ul>`,
'rs-1': `<p><strong>Nesta aula, você vai aprender o coração do Rust: ownership (cada valor tem um dono e o move invalida o original), tipos <code>Copy</code>, borrowing com referências imutáveis e mutáveis, as regras do borrow checker e lifetimes — o sistema que elimina use-after-free e data races em tempo de compilação, sem garbage collector.</strong></p>
<h2>O problema que o Rust resolve</h2>
<p>Em C e C++, quem gerencia a memória é você: liberou cedo demais, acessou memória morta (use-after-free); liberou duas vezes, corrupção silenciosa (double-free). Estatísticas históricas apontam bugs de memória como cerca de 70% das vulnerabilidades graves. Rust torna essa classe de erro <strong>impossível de compilar</strong>: o compilador conhece, para cada valor, quem é o dono, quem empresta e quando tudo morre.</p>
<h2>As 3 regras do ownership</h2>
<ol>
<li>Cada valor tem exatamente <strong>um</strong> dono (owner) em qualquer instante.</li>
<li>Só um dono por vez: transferir posse é um <strong>move</strong>, que invalida o dono anterior.</li>
<li>Quando o dono sai de escopo, o valor é destruído (<code>drop</code>) automaticamente — sem <code>free</code> manual.</li>
</ol>
<pre>let s1 = String::from("oi"); // String vive na HEAP (alocada)
let s2 = s1;                 // MOVE! s1 deixa de existir aqui
// println!("{}", s1);       // ❌ ERRO: valor movido (use of moved value)

println!("{}", s2);          // ✅ s2 é a nova dona: "oi"

// Inteiros vivem na stack e são baratos: mover = copiar.
// String tem ponteiro+len+cap: copiar por baixo seria
// double-free. Por isso Rust MOVE por padrão.</pre>
<p>A analogia é um título de propriedade de imóvel: entregar a escritura a outra pessoa não deixa duas donas da mesma casa. Se quiser uma segunda casa igual, precisa construir outra (clone explícito) — e o código deixa isso visível.</p>
<h2>Copy: os tipos que são copiados bit a bit</h2>
<p>Tipos simples e de tamanho fixo implementam a trait <code>Copy</code>: atribuir copia os bits e o original continua válido. É o comportamento de inteiros, floats, bool, char e tuplas formadas só por tipos Copy. Todo o resto (String, Vec, structs com heap) é Move.</p>
<pre>let x = 5;
let y = x;              // x é i32 (Copy): continua funcionando
println!("{} {}", x, y); // ✅ 5 5

let nome = String::from("Ana");
let apelido = nome.clone(); // clone explícito = cópia profunda (custa!)
println!("{} {}", nome, apelido); // ✅ ambos vivos (e caros)

// Regra: precisa de duas cópias de heap? clone() resolve,
// mas considere passar &amp;T (empréstimo) antes de clonar.</pre>
<div class="tip">💡 Padrão de quem está aprendendo: quando o compilador reclama de move, primeiro tente <code>.clone()</code> (ponte rápida), depois entenda <em>por que</em> ele tem razão. Clone é muleta de aprendizado, não arquitetura.</div>
<h2>Borrowing: emprestar sem entregar a escritura</h2>
<p>Referências são <strong>empréstimos</strong>: <code>&amp;s</code> permite ler sem tomar posse; <code>&amp;mut s</code> permite modificar. Funções que só leem recebem <code>&amp;str</code> ou <code>&amp;T</code> e devolvem a posse ao terminar — o chamador continua dono. É assim que se evita clone desnecessário em 90% dos casos.</p>
<pre>fn tamanho(s: &amp;String) -&gt; usize { // recebe empréstimo imutável
    s.len()
} // empréstimo morre aqui; o chamador continua dono

let s = String::from("olá");
let r1 = &amp;s;  // empréstimo IMUTÁVEL (leitura)
let r2 = &amp;s;  // outro imutável: ok, leitores coexistem
println!("{} {} len={}", r1, r2, tamanho(&amp;s)); // ✅

let r3 = &amp;mut s; // empréstimo MUTÁVEL (escrita): só UM por vez
r3.push_str(" mundo");
// let r4 = &amp;s;  // ❌ imutável enquanto mutável vive = erro
println!("{}", r3); // "olá mundo"
println!("{}", s);  // ✅ depois que r3 morre, s volta a ser usável</pre>
<h2>As regras do borrow checker</h2>
<ul>
<li><strong>Muitos leitores OU um escritor — nunca ambos ao mesmo tempo.</strong> Se há um <code>&amp;mut</code> vivo, nenhum <code>&amp;</code> pode existir, e vice-versa.</li>
<li>Referências nunca vivem mais que o dono: nada de retornar <code>&amp;local</code> — o compilador barra a dangling reference.</li>
<li>Os empréstimos vivem só enquanto são usados (NLL): após o último uso, o valor volta a ser acessível — por isso o código acima funciona.</li>
</ul>
<p>Pense no escritor como alguém editando um documento aberto em um editor: enquanto ele edita, ninguém pode ler simultaneamente, senão lê metade da frase antiga e metade da nova — um data race. O borrow checker é o porteiro que garante essa exclusão <em>antes</em> do programa rodar.</p>
<h2>Lifetimes: nomear o tempo de vida</h2>
<p>Quase sempre o compilador infere lifetimes sozinho (você nem vê). Às vezes — quando uma função devolve referência derivada de parâmetros — é preciso dizer ao compilador qual entrada ela acompanha. O lifetime <code>'a</code> é essa etiqueta: "o retorno não vive além da entrada mais curta".</p>
<pre>// devolve referência à mais longa das duas strings:
fn mais_curta&lt;'a&gt;(a: &amp;'a str, b: &amp;'a str) -&gt; &amp;'a str {
    if a.len() &gt; b.len() { a } else { b }
    // 'a = "o retorno vive no máximo até o fim
    //        do empréstimo mais curto dos dois"
}

// ❌ isto NÃO compilaria (referência pendurada):
// fn pendurada() -&gt; &amp;String {
//     let s = String::from("oi");
//     &amp;s // s morre ao sair; retorno apontaria p/ lixo
// }</pre>
<div class="tip">⚠ O erro mais frustrante do iniciante é "cannot borrow as mutable because it is also borrowed as immutable": dois empréstimos vivos sobrepostos. A cura quase sempre é reduzir o escopo do empréstimo (usar e soltar logo) ou reestruturar quem é dono de quê — não desligar o checker, que não tem botão de desligar de propósito.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva <code>fn comprimento(s: &amp;String) -&gt; usize</code> e mostre que o chamador continua usando a String depois da chamada (sem clone nenhum).</li>
<li>Crie um pequeno escopo onde um <code>&amp;mut</code> vive e, dentro dele, tente um <code>&amp;</code> adicional: observe o erro, depois restructura para soltar o primeiro e rode com sucesso.</li>
<li>Implemente <code>mais_curta</code> com lifetime explícito e explique em comentário qual das duas entradas limita o tempo de vida do retorno.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Ownership: um dono por valor, move transfere a posse e invalida o anterior, drop libera ao sair do escopo.</li>
<li>Tipos <code>Copy</code> (inteiros, bool, floats) são copiados bit a bit; tipos de heap são movidos, e clone é explícito e custoso.</li>
<li>Borrowing: <code>&amp;T</code> permite muitos leitores; <code>&amp;mut T</code> permite um único escritor; os dois nunca coexistem.</li>
<li>O borrow checker proíbe referências penduradas e data races em tempo de compilação — sem GC e sem custo em runtime.</li>
<li>Lifetimes só aparecem quando o compilador não infere; nomeiam por quanto tempo um empréstimo pode viver.</li>
</ul>`,
'rs-2': `<p><strong>Nesta aula, você vai aprender o sistema de tipos do Rust: inteiros com e sem sinal e inferência forte, os enums <code>Option</code> (que aposentam o <code>null</code>) e <code>Result</code> (que aposentam exceções), structs com <code>impl</code>, pattern matching exaustivo com <code>match</code>/<code>if let</code> e as coleções <code>Vec</code>/<code>HashMap</code> com iteradores encadeáveis.</strong></p>
<h2>Tipos básicos e inferência</h2>
<p>Rust é fortemente tipado, mas raramente você anota tipos: o compilador infere das operações e do contexto. A notação é explícita onde importa — tamanho e sinal do inteiro (<code>i32</code>, <code>u64</code>) — porque overflow e sinalização são decisões de design, não detalhes.</p>
<pre>let i: i32 = 42;        // inteiro com sinal, 32 bits
let u: u64 = 100;       // sem sinal, 64 bits
let f: f64 = 3.14;      // ponto flutuante 64 bits
let b: bool = true;
let c: char = 'a';      // char Unicode de 4 bytes

let lista = vec![1, 2, 3]; // Vec&lt;i32&gt; inferido da macro vec!
let nome = "Ana";          // &amp;str inferido (referência imutável)
// sufixos forçam o tipo: let x = 42u8; let y = 3.14f32;</pre>
<h2>Option: aposentar o null</h2>
<p>Em Rust não existe <code>null</code>: "pode não existir" é um valor do enum <code>Option&lt;T&gt;</code>, com duas variantes, <code>Some(valor)</code> e <code>None</code>. O chamador é obrigado a lidar com os dois casos — esquecer de tratar ausência vira erro de compilação, não crash em produção às 3h da manhã.</p>
<pre>let achou: Option&lt;i32&gt; = Some(42);
let nada: Option&lt;i32&gt; = None;

let idade = usuario_atual().map(|u| u.idade); // Option&lt;u8&gt;
let rotulo = idade.map(|i| i.to_string()).unwrap_or("?".into());
// unwrap_or: Some -&gt; valor, None -&gt; padrão (sem panic!)

// ❌ unwrap() em produção = panic se None. Use unwrap_or,
// unwrap_or_default ou match, conforme a política do projeto.</pre>
<h2>Result: erro como tipo de retorno</h2>
<p>Falhar é representado por <code>Result&lt;T, E&gt;</code>: <code>Ok(valor)</code> ou <code>Err(erro)</code>. O operador <code>?</code> propaga o erro para cima de forma concisa — se for <code>Err</code>, a função retorna na hora já embrulhando; se for <code>Ok</code>, extrai o valor e segue. É o "erro como valor" do Go, turbinado com sintaxe.</p>
<pre>fn dividir(a: i32, b: i32) -&gt; Result&lt;i32, String&gt; {
    if b == 0 { Err(String::from("divisão por zero")) }
    else { Ok(a / b) }
}

match dividir(10, 2) {
    Ok(v)  =&gt; println!("= {}", v),   // 5
    Err(e) =&gt; println!("erro: {}", e),
}

// com ?: propaga sem match repetitivo
fn calcular() -&gt; Result&lt;i32, String&gt; {
    let q = dividir(10, 0)?; // Err volta daqui imediatamente
    Ok(q * 2)
}</pre>
<h2>Structs com construtor e métodos</h2>
<p>Structs são registros nomeados; comportamento vive num bloco <code>impl</code> ao lado. Métodos recebem <code>&amp;self</code> (leitura), <code>&amp;mut self</code> (modifica) ou <code>self</code> (consome a posse). <code>Self</code> dentro do impl é o próprio tipo — o construtor idiomático se chama <code>novo</code>.</p>
<pre>struct Usuario {
    nome: String,
    idade: u8,
    email: String,
}

impl Usuario {
    fn novo(nome: &amp;str, idade: u8) -&gt; Self {
        Self { nome: nome.into(), idade, email: String::new() }
    }
    fn apresentar(&amp;self) -&gt; String { // &amp;self: só lê
        format!("{} ({} anos)", self.nome, self.idade)
    }
    fn aniversario(&amp;mut self) {      // &amp;mut self: modifica
        self.idade += 1;
    }
}

let mut u = Usuario::novo("Ana", 30);
u.aniversario();
println!("{}", u.apresentar()); // Ana (31 anos)</pre>
<h2>Pattern matching: match, if let, desestruturação</h2>
<p><code>match</code> compara um valor a padrões e o compilador exige <strong>cobertura exaustiva</strong>: faltou um caso, não compila. É a maior rede de segurança da linguagem — adicionar uma variante a um enum quebra, em tempo de compilação, todos os <code>match</code> que precisam conhecê-la.</p>
<pre>match valor {
    1 =&gt; println!("um"),
    2 | 3 =&gt; println!("dois ou três"), // alternativas com |
    4..=6 =&gt; println!("de 4 a 6"),     // intervalo inclusivo
    _ =&gt; println!("outro"),            // _ = padrão coringa (obrigatório)
}

// if let: quando só UM caso interessa (dispensa o resto):
if let Some(nome) = usuario_opt {
    println!("olá {}", nome);
}

// desestruturação em tuplas e structs:
let (x, y) = ponto;
let Usuario { nome, idade, .. } = usuario; // .. ignora o resto</pre>
<h2>Coleções e iteradores preguiçosos</h2>
<p><code>Vec&lt;T&gt;</code> é o array dinâmico; <code>HashMap</code> é o dicionário. Iteradores são <strong>preguiçosos</strong> (lazy): <code>map</code>/<code>filter</code> só descrevem a transformação; nada roda até um consumidor (<code>collect</code>, <code>sum</code>, <code>for</code>) pedir os itens — e o otimizador funde tudo num único loop sem custo de abstração.</p>
<pre>use std::collections::HashMap;

let mut v = vec![1, 2, 3];
v.push(4);

let mut m: HashMap&lt;String, i32&gt; = HashMap::new();
m.insert("chave".into(), 42);
if let Some(&amp;valor) = m.get("chave") { // get devolve Option&lt;&amp;i32&gt;
    println!("{}", valor);
}

// pipeline preguiçoso, materializado só no collect:
let dobrados: Vec&lt;i32&gt; = v.iter().map(|x| x * 2).collect();
let pares: Vec&lt;_&gt; = v.iter().filter(|x| *x % 2 == 0).collect();
let soma: i32 = v.iter().sum(); // consumidor direto, sem Vec</pre>
<div class="tip">💡 Option + Result + match = assinatura honesta: se uma função pode falhar, o tipo diz; se pode não existir, o tipo diz. Quem chama é forçado pelo compilador a decidir o que fazer com os dois mundos.</div>
<div class="tip">⚠ <code>unwrap()</code> e <code>expect()</code> transformam <code>None</code>/<code>Err</code> em panic. Em código de produção, trate o erro ou propague com <code>?</code>; reserve o panic para invariantes que "nunca" acontecem — e documente por que você tem certeza.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva <code>media(notas: &amp;[f64]) -&gt; Option&lt;f64&gt;</code> que devolve <code>None</code> para lista vazia e trate o resultado com <code>match</code> na chamada, sem <code>unwrap</code>.</li>
<li>Crie o enum <code>Forma { Circulo(f64), Retangulo(f64, f64) }</code> com método <code>area()</code> usando <code>match</code> exaustivo; depois adicione <code>Triangulo(f64, f64)</code> e observe o compilador cobrar todos os matches.</li>
<li>Monte um <code>HashMap&lt;String, i32&gt;</code> de votos e some o total com um iterador encadeado (<code>values().sum()</code>), imprimindo o vencedor com <code>max_by_key</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Tipos explícitos onde importa (sinal/tamanho), inferência forte no resto do código.</li>
<li><code>Option&lt;T&gt;</code> substitui <code>null</code>: ausência é um caso que o compilador obriga a tratar.</li>
<li><code>Result&lt;T, E&gt;</code> + operador <code>?</code> propagam erros sem exceções nem pânico escondido.</li>
<li>Structs + <code>impl</code>: <code>&amp;self</code> lê, <code>&amp;mut self</code> modifica, <code>self</code> consome.</li>
<li><code>match</code> exaustivo é a rede de segurança: enum novo quebra a compilação onde faltar caso.</li>
<li>Iteradores são preguiçosos e fundíveis: pipeline <code>filter/map/collect</code> custa o mesmo que um loop manual.</li>
</ul>`,
'rs-3': `<p><strong>Nesta aula, você vai conhecer o Rust na prática: o Cargo e o ecossistema de crates, async com tokio e <code>join</code> de tarefas, onde Rust brilha (sistemas, WebAssembly, CLI, blockchain), seu desempenho comparado a C/C++ e a curva de aprendizado honesta — da briga com o borrow checker à produtividade real.</strong></p>
<h2>Cargo: build, deps e qualidade num comando só</h2>
<p>O Cargo é o gerenciador de pacotes e sistema de build do Rust. Um <code>Cargo.toml</code> declara nome, versão e dependências (<em>crates</em> do crates.io); o Cargo resolve versões, baixa, compila e cacheia. Junto vêm <code>fmt</code> (formata), <code>clippy</code> (o linter mais pedagógico da indústria, que frequentemente sugere a correção em texto) e <code>test</code> embutido.</p>
<pre># o ciclo de vida essencial:
cargo new meu-projeto     # cria projeto (binário por padrão)
cargo build               # compila (debug: rápido, otimiza nada)
cargo build --release     # compila otimizado em ./target/release
cargo run                 # compila e executa
cargo test                # roda os testes
cargo clippy              # lint com sugestões detalhadas
cargo fmt                 # formata automaticamente</pre>
<pre># Cargo.toml — dependências declaradas:
[dependencies]
serde = { version = "1", features = ["derive"] } # (de)serialização
tokio = { version = "1", features = ["full"] }   # runtime async
reqwest = { version = "0.12", features = ["json"] } # HTTP async

# features ligam capacidades opcionais da crate
# sem baixar nada além do necessário.</pre>
<h2>Async em Rust: tokio e tarefas concorrentes</h2>
<p>Async em Rust é baseado em <em>futures</em> preguiçosos: um <code>async fn</code> só progride quando o runtime (tokio) o executa. <code>#[tokio::main]</code> cria esse runtime; dentro dele, <code>await</code> suspende a tarefa sem bloquear a thread. O <code>tokio::join!</code> roda duas buscas em paralelo e espera as duas.</p>
<pre>#[tokio::main] // o runtime tokio vira o ponto de entrada
async fn main() -&gt; Result&lt;(), Box&lt;dyn std::error::Error&gt;&gt; {
    // duas requisições EM PARALELO (join!):
    let (a, b) = tokio::join!(
        buscar("https://api.a.com"),
        buscar("https://api.b.com"),
    );
    println!("A: {} bytes | B: {} bytes", a?.len(), b?.len());
    Ok(())
}

async fn buscar(url: &amp;str) -&gt; reqwest::Result&lt;String&gt; {
    reqwest::get(url).await?.text().await
    // .await? propaga o erro; .await entrega o corpo
}</pre>
<p>Detalhe estrutural importante: nada de threads compartilhando estado mutável por baixo dos panos. Tarefas async trocam valores por <code>await</code> e canais (<code>tokio::sync::mpsc</code>); o borrow checker continua valendo — uma referência não pode atravessar um <code>await</code> se os dados puderem mudar no meio. É mais chato no início e exatamente a razão de código async em Rust raramente ter data races.</p>
<h2>Onde Rust brilha</h2>
<ul>
<li><strong>Sistemas:</strong> kernels, drivers, embarcados — o Rust já está no kernel Linux e em componentes do Windows; a Microsoft reescreve partes críticas pela segurança de memória.</li>
<li><strong>WebAssembly:</strong> performance próxima à nativa dentro do browser, para processamento pesado no cliente.</li>
<li><strong>CLI tools:</strong> ripgrep (busca), fd (find), bat (cat) — substitutos rápidos e seguros das ferramentas Unix clássicas.</li>
<li><strong>Infraestrutura e rede:</strong> Cloudflare, AWS (Firecracker, a VM dos Lambda), Discord em serviços quentes.</li>
<li><strong>Blockchain:</strong> Solana, Polkadot, NEAR — quando bug de memória custa dinheiro literal.</li>
</ul>
<h2>Performance real: o empate com C/C++</h2>
<p>Sem garbage collector, sem pausas de "stop the world", com a mesma LLVM por trás: Rust empata com C/C++ em ~95% dos benchmarks e ganha em latência previsível por não ter coleta. Contra JS/Python/Java em tarefas de CPU, a diferença típica é de 10x–50x. O exemplo famoso: o ripgrep é cerca de 10x mais rápido que o grep clássico — escrito em Rust, com paralelismo automático sobre diretórios.</p>
<pre>Comparado a C/C++:  empata em ~95% dos casos.
Comparado a GC:     sem pausa de coleta, latência previsível.
Comparado a Python: 10-50x em CPU-bound típico.

# ripgrep na prática (a ferramenta que você vai instalar):
rg "padrao" ./projeto        # busca recursiva, paralela
rg -t rust "fn main" src     # filtra por tipo de arquivo
rg --count "TODO" .          # --count conta matches por arquivo</pre>
<div class="tip">💡 Benchmark honesto é com <code>--release</code>: a build de debug do Rust é deliberadamente lenta para compilar rápido. Quase todo "Rust é lento" que você ler por aí mediu a versão errada.</div>
<h2>A curva de aprendizado, sem marketing</h2>
<ul>
<li><strong>Semanas 1–2:</strong> sintaxe e tipos andam bem; ownership e borrow checker frustram (é o normal — todo mundo passa).</li>
<li><strong>Semanas 3–4:</strong> o modelo mental encaixa; você começa a prever o erro antes do compilador mostrar.</li>
<li><strong>Mês 2+:</strong> produtividade impressiona — a maioria dos bugs é pega na compilação, e refatorar fica barato porque os tipos garantem.</li>
</ul>
<div class="tip">⚠ Não "resolva" o borrow checker com <code>clone()</code> em todo lugar: funciona, mas esconde o desenho errado e custa performance. A pergunta certa é "quem deve ser o dono deste dado?" — redesenhe a posse (passe <code>&amp;T</code>, mova para uma função dona) e o erro some sozinho.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um projeto Cargo binário, formate com <code>cargo fmt</code>, rode <code>cargo clippy</code> e corrija todos os avisos que ele apontar.</li>
<li>Adicione tokio como dependência e implemente <code>buscar</code> com <code>join!</code> de duas URLs, tratando o <code>Result</code> com <code>?</code> em <code>main</code>.</li>
<li>Instale o ripgrep e compare o tempo dele contra o <code>grep -r</code> num repositório grande; anote a diferença e o motivo (paralelismo + algoritmo).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cargo resolve dependências, compila, testa, lint e formata — um toolchain coerente em vez de peças soltas.</li>
<li>Async com tokio: futures preguiçosos, <code>await</code> suspende sem bloquear, <code>join!</code> paraleliza com tipos seguros.</li>
<li>Rust brilha onde performance e memória se encontram: sistemas, WASM, CLIs rápidas, infra e blockchain.</li>
<li>Empata com C/C++ em ~95% dos casos, sem GC e com latência previsível — meça sempre com <code>--release</code>.</li>
<li>A curva é íngreme no início (ownership) e recompensa em produtividade a partir do segundo mês.</li>
</ul>`,
'cc-1': `<p><strong>Nesta aula, você vai aprender C de verdade: por que ela é a língua franca dos sistemas, o primeiro programa com <code>stdio</code>, tipos e <code>printf</code>, ponteiros como endereços explícitos, a divisão stack vs heap com <code>malloc/free</code>, arrays e strings — e os quatro bugs clássicos que definem a segurança de sistemas.</strong></p>
<h2>Por que aprender C</h2>
<p>C é a linguagem-mãe dos sistemas: kernels, drivers, embarcados e as extensões de linguagens que você usa todo dia (Python, PHP, Node e o próprio interpretador de várias delas são, por dentro, C). Entender C é entender o que a máquina faz quando qualquer programa roda: endereços, pilha, heap e ausência de rede de segurança. É também a melhor vacina contra o mito de que "linguagem abstrai tudo".</p>
<h2>O primeiro programa</h2>
<pre>#include &lt;stdio.h&gt;   // declara printf etc. (biblioteca padrão)

// main devolve int: 0 = sucesso, != 0 = erro (convenção Unix)
int main(void) {
    printf("Olá, mundo!\\n"); // \\n = quebra de linha
    return 0;
}
// compila: gcc -std=c11 -Wall -Wextra ola.c -o ola &amp;&amp; ./ola</pre>
<p>Note o que <strong>não</strong> existe: nada resolve por você. O <code>#include</code> cola declarações no arquivo; o compilador não confere tipos em chamadas sem protótipo (em C antigo isso era desastre — por isso <code>-Wall -Wextra</code> é obrigatório em qualquer projeto sério).</p>
<h2>Tipos e saída formatada</h2>
<pre>int idade = 25;            // inteiro (tipicamente 32 bits)
float preco = 19.99f;      // ~7 dígitos significativos
double alto = 19.99;       // ~15 dígitos (o padrão p/ decimais)
char letra = 'A';          // 1 byte; por dentro, um inteiro pequeno

printf("%d %f %c\\n", idade, preco, letra); // formatos casam com tipos
// %d int | %f double | %c char | %s string | %p ponteiro | %zu size_t</pre>
<div class="tip">💡 Errar o formato do <code>printf</code> (ex.: passar <code>double</code> onde pede <code>float</code> em varargs, ou <code>int</code> onde pede <code>long</code>) é undefined behavior: o compilador moderno avisa com <code>-Wall</code>, mas só quem liga os avisos enxerga. Ligue sempre.</div>
<h2>Ponteiros: o endereço é um valor</h2>
<p>Um ponteiro é uma variável que guarda um <strong>endereço de memória</strong>. <code>&amp;x</code> (operador endereço-de) obtém onde <code>x</code> mora; <code>*p</code> (desreferência) lê ou escreve o conteúdo naquele endereço. Ponteiros são a matéria-prima de arrays, strings, alocação dinâmica e das interfaces entre C e o resto do mundo.</p>
<pre>int x = 42;
int *p = &amp;x;        // p guarda o ENDEREÇO de x
printf("%d\\n", *p);  // 42 — desreferência: "o que está lá"
*p = 100;             // escreve ATRAVÉS do ponteiro...
printf("%d\\n", x);   // 100 — ...e x mudou de verdade!

int *nulo = NULL;     // ponteiro para lugar nenhum (definido)
if (nulo == NULL) {   // comparar com NULL evita crash óbvio
    printf("sem endereço\\n");
}</pre>
<h2>Stack vs heap: duas memórias, dois contratos</h2>
<p>A <strong>stack</strong> (pilha) é automática: variáveis locais nascem ao entrar na função e morrem ao sair, em ordem LIFO. A <strong>heap</strong> é manual: você pede com <code>malloc</code>, usa quando quiser e <strong>libera com <code>free</code></strong> — esquecer de liberar é memory leak; liberar e continuar usando é use-after-free. Essa responsabilidade explícita é o preço (e a utilidade) de C.</p>
<pre>// stack: automático, rápido, vida presa à função
int local = 5;

// heap: manual — você aloca, você libera
int *din = malloc(10 * sizeof(int)); // 10 inteiros consecutivos
if (din == NULL) { /* malloc falhou: trate! */ }
din[0] = 1;
free(din);    // LIBERA! esquecer = leak; usar depois = UB
din = NULL;   // boa prática: zera o ponteiro após liberar</pre>
<h2>Arrays e strings (são a mesma coisa)</h2>
<p>Em C, array é uma sequência contígua e string é um array de <code>char</code> terminado por <code>'\\0'</code>. Passar um array a uma função "decai" para um ponteiro ao primeiro elemento — e o tamanho <strong>não</strong> viaja junto, o que obriga a passar <code>n</code> separado e explica metade dos bugs de C.</p>
<pre>int nums[5] = {1, 2, 3, 4, 5};   // array de 5 ints na stack
char nome[] = "Rafael";          // 7 chars: 6 letras + '\\0'

void imprimir(int *v, int n) {   // recebe PONTEIRO + tamanho
    for (int i = 0; i &lt; n; i++) {
        printf("%d ", v[i]);     // v[i] ≡ *(v + i) — aritmética!
    }
}
imprimir(nums, 5);               // quem chama garante o n correto</pre>
<h2>Os bugs clássicos (conheça os inimigos)</h2>
<ul>
<li><strong>Buffer overflow:</strong> escrever além do array corrompe memória vizinha — base de exploits históricos.</li>
<li><strong>Use-after-free:</strong> acessar heap já liberada; o conteúdo pode ter sido reutilizado por outro dado.</li>
<li><strong>Memory leak:</strong> alocar e nunca liberar; em servidor, vira OOM com o tempo.</li>
<li><strong>Dangling pointer:</strong> ponteiro para memória cuja vida acabou (ex.: retornar endereço de variável local).</li>
</ul>
<div class="tip">⚠ A defesa nº 1 é ferramenta, não heroísmo: compile com <code>-Wall -Wextra -fsanitize=address,undefined</code> em desenvolvimento e rode <code>valgrind --leak-check=full</code> nos testes. C deixa você escrever qualquer coisa — inclusive o próprio funeral.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um programa que lê um inteiro, aloca um array do tamanho dele com <code>malloc</code>, preenche com 0..n−1, imprime e libera — sem leak (confira com valgrind).</li>
<li>Crie <code>trocar(int *a, int *b)</code> e prove com <code>printf</code> que os originais mudam; em seguida, tente retornar o endereço de uma variável local e observe o que acontece (e por quê).</li>
<li>Imite o bug: escreva um loop que passa do fim de um array de 3 elementos e rode com <code>-fsanitize=address</code> para ver o relatório. Depois corrija o limite.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>C expõe a máquina: endereços, stack e heap são conceitos da linguagem, não detalhes escondidos.</li>
<li>Ponteiro é endereço como valor: <code>&amp;x</code> obtém, <code>*p</code> desreferencia, <code>NULL</code> é o endereço vazio definido.</li>
<li>Stack é automática e LIFO; heap é manual com <code>malloc/free</code> — e o contrato é seu.</li>
<li>Array decai para ponteiro sem tamanho: a função recebe <code>(ponteiro, n)</code> e confia no chamador.</li>
<li>Overflow, use-after-free, leak e dangling pointer são os inimigos — sanitizers e valgrind são as armas.</li>
</ul>`,
'cc-2': `<p><strong>Nesta aula, você vai aprender C++ moderno: classes com construtor e encapsulamento, o padrão RAII que libera recursos no destrutor, smart pointers (<code>unique_ptr</code>/<code>shared_ptr</code>) que aposentam o <code>new/delete</code> manual, a STL com <code>vector</code> e algoritmos, e templates como generics com código gerado por tipo.</strong></p>
<h2>C++ é C mais abstrações com custo zero</h2>
<p>C++ mantém o modelo de memória de C e adiciona o que faltava: tipos definidos pelo programador (classes), coleções e algoritmos genéricos (STL), exceções e — a peça central — <strong>destrutores automáticos</strong> ao fim do escopo. A filosofia é "zero cost": você paga em tempo de execução só pelo que usa, e o que parece função simples (um vetor) é inline por padrão.</p>
<pre>#include &lt;iostream&gt;
#include &lt;string&gt;

class Conta {
private:                    // só a classe enxerga
    double saldo;
    std::string titular;
public:                     // interface pública
    // construtor: inicializa na declaração (lista de inicialização)
    Conta(std::string t, double s) : titular(t), saldo(s) {}

    void depositar(double v) { if (v &gt; 0) saldo += v; }
    double getSaldo() const { return saldo; } // const: não modifica
};

int main() {
    Conta c("Rafael", 1000.0);
    c.depositar(500);
    std::cout &lt;&lt; c.getSaldo() &lt;&lt; "\\n"; // 1500
}</pre>
<h2>RAII: o padrão de ouro do C++</h2>
<p><strong>RAII</strong> (Resource Acquisition Is Initialization): adquira o recurso no construtor, libere no destrutor. Como o destrutor roda <strong>sempre</strong> ao sair do escopo — inclusive quando uma exceção está viajando pela pilha — arquivo aberto fecha, mutex libera e memória volta, sem nenhum <code>finally</code>. É o ownership do Rust com sintaxe de C++: a vida do recurso é atada à vida do objeto.</p>
<pre>class Arquivo {
    FILE *f; // recurso cru, encapsulado
public:
    Arquivo(const char *nome) { f = fopen(nome, "r"); }
    ~Arquivo() { if (f) fclose(f); } // SEMPRE fecha, mesmo com exceção
    // (em código real: proibimos cópia com = delete)
};

{
    Arquivo a("dados.txt"); // abre aqui
} // fecha AUTOMATICAMENTE ao fim do bloco
// Nenhum fclose esquecido; nenhum leak em caminho de erro.</pre>
<h2>Smart pointers: RAII para a heap</h2>
<p><code>std::unique_ptr</code> é dono exclusivo: não copia, transfere posse com <code>std::move</code>, e libera no destrutor. <code>std::shared_ptr</code> compartilha por contagem de referências (e custa um pouco mais). As factories <code>make_unique</code>/<code>make_shared</code> são a forma segura de criar — alocam objeto e controle numa operação só.</p>
<pre>#include &lt;memory&gt;

auto p = std::make_unique&lt;Conta&gt;("Ana", 100);    // dono ÚNICO
auto s = std::make_shared&lt;Conta&gt;("Bruno", 200);   // dono COMPARTILHADO

p-&gt;depositar(50);        // -&gt; acessa como ponteiro normal
std::unique_ptr&lt;Conta&gt; q = std::move(p); // transfere posse (p fica vazio)
// fim do escopo: delete automático. NUNCA delete manual
// em C++ moderno — se você escreveu delete, repense.</pre>
<h2>STL: coleções e algoritmos prontos</h2>
<p>A <code>vector</code> é o array dinâmico que <strong>libera a própria memória</strong> (RAII de novo); <code>sort</code> e <code>find</code> são algoritmos genéricos sobre iteradores — escreva uma vez, rode sobre qualquer contêiner. Range-for e <code>auto</code> eliminam o ruído de iteradores na assinatura.</p>
<pre>#include &lt;vector&gt;
#include &lt;algorithm&gt;
#include &lt;unordered_map&gt;

std::vector&lt;int&gt; v = {5, 2, 8, 1}; // RAII: libera no fim do escopo
v.push_back(3);

std::sort(v.begin(), v.end());                  // ordena in-place
auto it = std::find(v.begin(), v.end(), 8);     // busca linear
for (int x : v) std::cout &lt;&lt; x &lt;&lt; " ";          // range-for moderno

std::unordered_map&lt;std::string, int&gt; mapa;      // dicionário hash
mapa["ana"] = 30;
if (auto f = mapa.find("ana"); f != mapa.end()) {
    std::cout &lt;&lt; f-&gt;second; // 30 (valor do par chave/valor)
}</pre>
<h2>Templates: generics que geram código</h2>
<p>Um template é uma <strong>fábrica de funções/classes</strong>: o compilador instancia uma versão concreta por tipo usado. Não há caixa nem conversão em runtime — <code>maior&lt;int&gt;</code> e <code>maior&lt;double&gt;</code> são funções diferentes geradas sob demanda.</p>
<pre>template &lt;typename T&gt;
T maior(T a, T b) { return a &gt; b ? a : b; }

int x = maior&lt;int&gt;(3, 5);     // 5 (instância int)
double y = maior(3.2, 1.1);   // 3.2 (T inferido dos argumentos)

// conceito em uma linha (C++20): restringe o T aceito
template &lt;typename T&gt;
    requires std::integral&lt;T&gt;
T dobro(T v) { return v * 2; }</pre>
<div class="tip">💡 C++ moderno (C++17/20) tem gosto de linguagem nova: <code>std::unique_ptr</code>, <code>auto</code>, range-for, structured bindings (<code>auto [k, v] = *it;</code>). Memória manual com <code>new/delete</code> é código legado — em projeto novo, trate como dívida técnica.</div>
<div class="tip">⚠ Regra de três do C++: se sua classe gerencia um recurso na mão (construtor, destrutor e cópia), você precisa pensar nos três — ou melhor, proibindo cópia (<code>Arquivo(const Arquivo&amp;) = delete;</code>) você elimina a classe inteira de double-free. Melhor ainda: embrulhe o recurso cru num smart pointer e suma com o problema.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Estenda <code>Conta</code> com método <code>sacar(double) bool</code> que só retira se houver saldo, e teste depositar/sacar até ficar zerado.</li>
<li>Reescreva a classe <code>Arquivo</code> proibindo cópia e movendo o <code>FILE*</code> para um <code>unique_ptr</code> com deleter customizado; abra um arquivo dentro de um bloco com exceção simulada e confirme que fechou.</li>
<li>Monte um <code>vector&lt;string&gt;</code> de nomes, ordene com <code>std::sort</code>, ache um nome com <code>std::find</code> e imprima o índice — tudo sem nenhum <code>new</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Classes em C++ são C com objetos: encapsulamento, construtor com lista de inicialização e métodos <code>const</code>.</li>
<li>RAII ata a vida do recurso ao escopo: destrutor sempre roda, mesmo com exceção — adeus leak esquecido.</li>
<li><code>unique_ptr</code> (dono exclusivo, sem cópia) e <code>shared_ptr</code> (contagem) substituem <code>new/delete</code> manual.</li>
<li>STL: <code>vector</code>/<code>unordered_map</code> com RAII + algoritmos genéricos sobre iteradores, <code>auto</code> e range-for.</li>
<li>Templates geram código por tipo: generics com custo zero e conceitos (C++20) restringindo parâmetros.</li>
</ul>`,
'cc-3': `<p><strong>Nesta aula, você vai aprender performance em sistemas: a hierarquia cache/RAM/SSD que decide tudo, as otimizações que realmente importam (algoritmo, localidade, alocações, branch prediction), benchmark honesto com profiler e sanitizers, quais linguagens usar para quê e as flags de compilador profissionais.</strong></p>
<h2>A hierarquia de velocidade manda no jogo</h2>
<p>O processador executa bilhões de operações por segundo, mas buscar um dado fora do cache custa ordens de magnitude mais. Por isso o gargalo clássico não é "a CPU é lenta", e sim "seus dados estão longe". A tabela abaixo é o mapa mental de todo engenheiro de performance:</p>
<pre>Cache L1:  ~1 ns    (dados quentes, junto do núcleo)
Cache L2:  ~4 ns
Cache L3:  ~12 ns
RAM:       ~100 ns  (100x mais lento que L1!)
SSD:       ~100 µs  (100.000x mais lento que cache)
Rede:      ~ms       (milhares de vezes pior)

→ Otimização nº 1: ACERTE O CACHE (localidade de dados!)
  Dado acessado em sequência cabe na mesma linha de cache.
  Dado saltando pela memória paga um miss por acesso.</pre>
<h2>As otimizações que realmente importam (nesta ordem)</h2>
<p><strong>1. Algoritmo.</strong> Trocar O(n²) por O(n log n) multiplica a velocidade com o crescimento do problema; micro-otimizar um algoritmo errado é polir um carro sem motor. <strong>2. Localidade.</strong> Percorrer um vetor em ordem usa cada byte da linha de cache; percorrer uma lista ligada salta de endereço em endereço. <strong>3. Menos alocações.</strong> Cada <code>malloc</code> no laço quente é custo e fragmentação — reutilize buffers e <code>reserve()</code> vetores. <strong>4. Branch prediction.</strong> <code>if</code> imprevisível no laço quente derruba o pipeline; ordene dados para o caminho previsível vencer.</p>
<pre>// AoS (Array de Structs): objetos completos juntos...
struct P { float x, y, z; int id; }; // 16 bytes (com padding)
// ...mas só uso x,y,z: desperdiço cache com id a cada acesso.

// SoA (Struct de Arrays): campos separados por uso —
float xs[N], ys[N], zs[N]; int ids[N]; // xs contíguo: cache feliz
for (int i = 0; i &lt; N; i++) { xs[i] *= 2.f; } // toca SÓ xs

std::vector&lt;int&gt; v; v.reserve(1'000'000); // reserva uma vez,
// em vez de realocar/re-copiar dobrando a cada push_back.</pre>
<h2>Benchmark honesto: meça antes de otimizar</h2>
<p>Knuth já dizia que otimização prematura é a raiz de todos os males — mas medir <em>onde</em> o tempo vai é engenharia, não palpite. O fluxo profissional: reproduza a lentidão com entrada realista, profile com <code>perf</code> (Linux) para achar o hotspot, mude <strong>uma</strong> coisa, meça de novo com o mesmo input.</p>
<pre># terminal: um retrato fiel do processo
perf record ./app &amp;&amp; perf report   # hotspot: função que domina o tempo
# (no Windows/macOS: VTune, Instruments ou o profiler da sua IDE)

# sanidade de memória (desde o dia 1, não "quando der tempo"):
valgrind --leak-check=full ./app   # leaks + acessos inválidos
# compilando com sanitizers (em dev/teste):
g++ -std=c++20 -g -fsanitize=address,undefined app.cpp -o app</pre>
<h2>Qual linguagem para quê (a tabela honesta)</h2>
<pre>C:     kernel, drivers, embarcados, APIs de baixo nível
       (controle total, zero abstração, zero rede de segurança)
C++:   games (Unreal!), motores, tempo real, bancos de dados,
       browsers, HFT — performance máxima com abstração
Rust:  o nível de C/C++ COM segurança de memória garantida
Go:    servidores/nuvem — produtividade &gt; micro-otimização
Python/JS: velocidade de desenvolvimento, tarefas I/O-bound

Regra prática: comece na linguagem PRODUTIVA do problema;
desça para C/C++/Rust só quando o profiler PROVAR que precisa.
O gargalo costuma ser algoritmo ou I/O — não a linguagem.</pre>
<h2>Compiladores e flags profissionais</h2>
<pre>gcc -O2 app.c -o app                    # otimização padrão de produção
clang++ -std=c++20 -O3 app.cpp -o app   # C++20 + agressivo
# -O0 debug (sem otimizar, fiel ao código-fonte)
# -O2 produção equilibrada | -O3 agressivo | -Ofast arriscado
#   (-Ofast quebra regras de float: use só sabendo o que faz)
# -g                 símbolos de debug (para profiler/gdb)
# -fsanitize=address caça buffer overflow / use-after-free
# -fsanitize=undefined pega UB (divisão por zero, overflow assinado)</pre>
<div class="tip">💡 <code>valgrind --leak-check=full</code> e <code>-fsanitize=address/undefined</code> teriam evitado décadas de CVEs. Ferramenta de sanidade não é luxo de quem escreve driver: é cinto de segurança de qualquer C/C++ que vá para produção.</div>
<div class="tip">⚠ O erro mais caro de performance é otimizar sem medir: você gasta semana acelerando a função errada (que era 2% do tempo) enquanto o gargalo real — uma query N+1, um disco, um lock — segue intacto. Profiler primeiro, opinião depois.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um programa que soma 10 milhões de inteiros em (a) vetor contíguo e (b) lista ligada; meça com <code>perf</code> ou relógio e explique a diferença pela cache.</li>
<li>Reescreva uma estrutura AoS para SoA somando só o campo <code>x</code> de N partículas e compare antes/depois com o mesmo input.</li>
<li>Compile o mesmo programa com <code>-O0</code>, <code>-O2</code> e <code>-O3</code>, cronometre os três e registre quanto cada nível vale no seu caso.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Cache L1 (~1 ns) vs RAM (~100 ns) vs SSD (~100 µs): localidade de dados é a otimização nº 1.</li>
<li>Ordem que importa: algoritmo → localidade (SoA) → menos alocações → branch prediction.</li>
<li>Meça com profiler (<code>perf</code>) antes de otimizar; mude uma coisa por vez, mesmo input.</li>
<li>C para sistemas crus, C++ para performance com abstração, Rust para os dois com segurança.</li>
<li>Flags profissionais: <code>-O2</code> em produção, <code>-g</code> p/ depurar, sanitizers address/undefined em dev.</li>
</ul>`,
'mob-1': `<p><strong>Nesta aula, você vai aprender Kotlin para Android: <code>val</code>/<code>var</code> e funções de expressão, o sistema de null safety que aposenta o NPE, data classes com <code>copy()</code>, o <code>when</code> como switch tipado, coroutines com <code>suspend</code> e Jetpack Compose declarativo — a stack moderna do Android oficial.</strong></p>
<h2>Kotlin: o Android oficial desde 2019</h2>
<p>O Google declarou Kotlin a linguagem preferencial do Android em 2019 (e o material novo com Java parou). Em relação ao Java, Kotlin é mais conciso, interoperável 100% (classes Java e Kotlin se chamam sem custo) e, principalmente, <strong>null-safe por design</strong>: "pode ser nulo?" faz parte do tipo, não de uma convenção esquecida num comentário.</p>
<h2>Sintaxe essencial: val, var e expressões</h2>
<pre>val nome = "Rafael"     // imutável (só leitura) — PREFIRA sempre
var contador = 0        // mutável (requer justificativa!)

fun somar(a: Int, b: Int): Int = a + b  // função de expressão (1 linha)

// inferência: o tipo sai do valor; anote quando ele não basta
val preco: Double = 19.99</pre>
<p>A preferência por <code>val</code> é o primeiro hábito Kotlin: variável mutável é exceção. Estado mutável escondido em todo canto é onde nascem bugs de concorrência e de UI piscando; o compilador te empurra para dados imutáveis e funções puras.</p>
<h2>Null safety: o ? que aposenta o NullPointerException</h2>
<pre>var s: String? = null   // o ? marca: PODE ser nulo
// s.length             // ❌ ERRO: String? não tem length garantido

s?.length               // safe call: se null, o resultado é null
s ?: "default"          // Elvis: se null, usa o default
s!!.length              // NÃO-NULO: só se você TEM certeza (⚠)

// unwrap seguro (idioma, sem !!):
val texto = s ?: return  // sem s, sai da função com default</pre>
<h2>Data classes e when exaustivo</h2>
<p><code>data class</code> gera de graça <code>equals</code>, <code>hashCode</code>, <code>toString</code> e — o mais usado — <code>copy()</code> com mudanças pontuais, perfeito para estado imutável de UI. O <code>when</code> substitui <code>switch</code>: intervalos, tipos e qualquer condição, sempre exaustivo sobre enums e sealed classes.</p>
<pre>data class Usuario(val nome: String, val idade: Int)

val u = Usuario("Ana", 30)
println(u.nome)                 // Ana
val u2 = u.copy(idade = 31)     // cópia com UM campo novo (u intacto)

val faixa = when (u.idade) {
    in 0..12 -&gt; "criança"
    in 13..17 -&gt; "adolescente"
    else -&gt; "adulto"           // else cobre o resto
}
println(faixa)                  // adulto</pre>
<h2>Coroutines: async sem callback hell</h2>
<p>Coroutine é uma função <code>suspend</code>: ela pode <strong>pausar</strong> esperando rede/disco sem bloquear a thread — o runtime retoma quando o resultado chega. <code>lifecycleScope.launch</code> agenda no ciclo de vida da tela (cancela sozinho ao destruir), e <code>Dispatchers.IO</code> tira o trabalho pesado da thread de UI, que <strong>nunca</strong> pode bloquear.</p>
<pre>import kotlinx.coroutines.*

suspend fun buscarUsuario(id: Int): Usuario {
    return withContext(Dispatchers.IO) { // background p/ I/O
        api.buscar(id)                   // Retrofit suspend: sem travar UI
    }
}

// na Activity/ViewModel:
lifecycleScope.launch {          // cancela junto com a tela
    val usuario = buscarUsuario(1)
    textoView.text = usuario.nome // de volta à thread principal
}</pre>
<h2>Jetpack Compose: UI declarativa</h2>
<p>Compose descreve a UI como funções que recebem estado e emitem widgets — a mesma filosofia de React/SwiftUI: mudou o estado, a árvore se recompõe. <code>remember</code> guarda o estado entre recomposições; <code>mutableStateOf</code> torna a leitura observável.</p>
<pre>@Composable
fun PerfilUsuario(usuario: Usuario) {
    Column {
        Text(text = usuario.nome, fontSize = 24.sp)
        Text(text = "\${usuario.idade} anos") // template interpolado
        Button(onClick = { /* ação */ }) {
            Text("Seguir")
        }
    }
}

@Composable
fun Contador() {
    var count by remember { mutableStateOf(0) } // estado observável
    Column {
        Text("Contado: $count")              // relê a cada mudança
        Button(onClick = { count++ }) { Text("+1") }
    }
}</pre>
<div class="tip">💡 Se você aprendeu React (estado → UI), Compose vai soar familiar: mesma filosofia declarativa, mesma armadilha de estado duplicado. Regra Kotlin/Compose: estado sobe para o dono mais próximo que todos os leitores compartilham.</div>
<h2>Arquitetura de um app Android profissional</h2>
<pre>ViewModel    → estado e lógica da tela (sobrevive à rotação de tela)
Activity     → telas e ciclo de vida (fino: só delega)
Repository   → fonte única de dados (rede + banco local)
Room         → banco SQLite local (cache offline)
Retrofit     → cliente HTTP tipado (resposta vira data class)
Hilt         → injeção de dependência (monta o grafo p/ você)</pre>
<div class="tip">⚠ Nunca faça rede na thread principal: no Android isso não é só lentidão, é <strong>crash</strong> (<code>NetworkOnMainThreadException</code>). Toda chamada de rede/disquete pesado vai para <code>Dispatchers.IO</code> via coroutine — e o resultado volta via estado observável, nunca por callback solto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Modele <code>data class Produto</code> e uma função <code>etiqueta(p: Produto?)</code> que usa safe call e Elvis para nunca quebrar com null.</li>
<li>Escreva um <code>when</code> exaustivo sobre um enum <code>Status</code> (ABERTO, PAGO, ENVIADO, CANCELADO) devolvendo cores/labels — e observe o compilador cobrar o caso que faltar.</li>
<li>Crie um composable <code>Contador</code> com <code>remember/mutableStateOf</code>, botões +1/−1 e um texto derivado do valor, sem nenhuma Activity.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Kotlin é o Android oficial: conciso, interop total com Java e null-safe por design.</li>
<li><code>val</code> preferido; <code>var</code> só com motivo — imutabilidade é o padrão, mutação é o desvio.</li>
<li><code>String?</code> + safe call <code>?.</code> + Elvis <code>?:</code> aposentam o NPE; <code>!!</code> é último recurso.</li>
<li><code>data class</code> + <code>copy()</code> dão estado imutável barato; <code>when</code> exaustivo cobre enums sem esquecer casos.</li>
<li>Coroutines (<code>suspend</code>, <code>Dispatchers.IO</code>, <code>lifecycleScope</code>) fazem async sem travar a UI nem vazar telas.</li>
<li>Compose é declarativo como React: estado observável em <code>remember/mutableStateOf</code> redesenha a tela.</li>
</ul>`,
'mob-2': `<p><strong>Nesta aula, você vai aprender Swift para iOS: <code>let</code>/<code>var</code> e funções com rótulos de argumento, optionals com <code>if let</code> e <code>guard let</code>, structs por valor, classes, protocols e extensions, SwiftUI declarativo com <code>@State</code>, e concorrência <code>async/await</code> com <code>.task</code> — o ecossistema Apple completo.</strong></p>
<h2>Swift: rápido, seguro, moderno</h2>
<p>Swift substituiu o Objective-C em 2014: tipado forte, compilado via LLVM, seguro por padrão (optionals em vez de ponteiros nulos) e a única via oficial para apps de iOS, macOS, watchOS e tvOS. A linguagem nasceu com concorrência estruturada em mente e o SwiftUI como forma moderna de declarar interfaces.</p>
<h2>Sintaxe essencial e rótulos de argumento</h2>
<pre>let nome = "Rafael"      // constante (preferência!)
var contador = 0         // variável mutável

func somar(_ a: Int, _ b: Int) -&gt; Int { // _ = sem rótulo externo
    return a + b
}
func mover(para destino: String) {   // destino é o rótulo na chamada
    print(destino)
}
mover(para: "perfil")    // chamada legível como frase em inglês</pre>
<p>Rótulos de argumento são o toque idiomático do Swift: o nome externo documenta o papel de cada parâmetro na chamada (<code>mover(para:)</code>), sem comentário. Internamente o parâmetro pode ter outro nome — API pública se lê como prosa.</p>
<h2>Optionals: null safety à la Swift</h2>
<pre>var s: String? = nil    // pode não existir (o ? marca)
s?.count                // optional chaining: nil → nil, sem crash
s ?? "default"          // nil coalescing: valor ou padrão

if let texto = s {      // unwrap seguro e local:
    print(texto)        // texto é String (não-optional) aqui
}

func validar(_ idade: Int?) {
    guard let idade = idade, idade &gt;= 18 else {
        return          // early exit: sai sem empilhar ifs
    }
    print("acesso liberado: \(idade)")
}</pre>
<p><code>guard let</code> é o idioma de "condição de saída": valida logo no topo e retorna cedo, deixando o caminho feliz sem indentação aninhada. <code>if let</code> vale quando você só quer usar o valor dentro de um bloco; <code>guard</code>, quando a ausência encerra o fluxo.</p>
<h2>Structs por valor, classes e protocols</h2>
<p>Structs em Swift são tipos por <strong>valor</strong>: atribuir copia o dado, e cada cópia é independente — o padrão para modelos de domínio. Classes são por <strong>referência</strong> (identidade compartilhada, herança), reservadas a objetos com identidade/vida própria (views, controllers). Protocolos declaram contratos; <code>extension</code> adiciona conformidades sem tocar no tipo original.</p>
<pre>struct Usuario {                 // valor: cópia independente
    let nome: String            // nunca muda após criar
    var idade: Int              // pode mudar

    func apresentar() -&gt; String {
        "\(nome), \(idade) anos"
    }
}

protocol Descriivel {           // contrato
    var descricao: String { get }
}

extension Usuario: Descriivel { // conformidade via extension
    var descricao: String { "Usuário \(nome)" }
}

let u = Usuario(nome: "Ana", idade: 30)
let copia = u                   // cópia por valor (independente!)
print(u.apresentar(), copia.descricao)</pre>
<h2>SwiftUI: UI declarativa (como Compose/React)</h2>
<p>No SwiftUI, uma <code>View</code> é uma struct cujo <code>body</code> descreve a hierarquia; propriedades <code>@State</code> são a fonte da verdade local — mudou, o body reexecuta e a tela se redesenha. É a mesma filosofia de Jetpack Compose e React: você declara <em>o que</em> a tela é para cada estado, e o framework cuida do "como".</p>
<pre>import SwiftUI

struct ContentView: View {
    @State private var count = 0 // estado local observável

    var body: some View {
        VStack { // empilha verticalmente
            Text("Contado: \(count)")
                .font(.title)
            Button("+1") { count += 1 } // muta @State → redesenha
                .buttonStyle(.borderedProminent)
        }
        .padding()
    }
}</pre>
<h2>Concorrência: async/await e .task</h2>
<p>Funções <code>async throws</code> suspendem sem bloquear thread; o runtime retoma quando o resultado chega. Na View, o modificador <code>.task</code> dispara a busca junto com o ciclo de vida da tela e cancela ao sair. Tipos <code>@MainActor</code> garantem que atualizações de UI aconteçam na thread principal.</p>
<pre>func buscarUsuario(id: Int) async throws -&gt; Usuario {
    let url = URL(string: "https://api.exemplo.com/usuarios/\(id)")!
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode(Usuario.self, from: data)
}</pre>
<pre>// na View, colado ao ciclo de vida:
.task {
    do {
        let usuario = try await buscarUsuario(id: 1)
        self.usuario = usuario  // @MainActor: seguro p/ UI
    } catch {
        print("erro: \(error)") // trate: mostre retry ao usuário
    }
}</pre>
<h2>Ecossistema Apple</h2>
<pre>SwiftUI   → UI moderna declarativa (View structs + @State)
UIKit     → UI clássica (ainda necessária em apps grandes/legados)
Combine   → reativo (publishers/subscribers, estilo Rx)
Core Data → persistência local no aparelho
SPM       → Swift Package Manager: dependências oficiais</pre>
<h2>Android vs iOS: o que esperar</h2>
<ul>
<li><strong>iOS:</strong> menos aparelhos para testar, maior receita média por usuário, revisão da Apple (1–7 dias) antes de publicar.</li>
<li><strong>Android:</strong> mais fragmentação de telas/versões, distribuição inicial mais livre.</li>
<li><strong>Código compartilhado:</strong> Kotlin Multiplatform, Flutter ou React Native — decisão de arquitetura (não de gosto): custo de duas bases vs. custo de abstração única.</li>
</ul>
<div class="tip">💡 Padrão moderno: SwiftUI no iOS + Jetpack Compose no Android. Quem sabe um aprende o outro em semanas — estado observável, recomposição e funções de view são transferíveis; o que muda é a sintaxe e o ecossistema em volta.</div>
<div class="tip">⚠ Force-unwrap (<code>!</code>) em optional é como <code>!!</code> do Kotlin: transforma ausência em crash. Use <code>if let</code>/<code>guard let</code>/coalescing; reserve <code>!</code> para o que o <em>compilador</em> realmente não consegue provar e você consegue — e documente por quê.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie <code>struct Produto</code> por valor com nome/preço, um protocolo <code>Descriivel</code> e a conformidade via <code>extension</code>; prove a cópia independente mutando uma instância.</li>
<li>Escreva <code>validar(_:)</code> com <code>guard let</code> que rejeita nil e menor de idade com early return, e mostre o caminho feliz sem nenhum aninhamento.</li>
<li>Monte um <code>ContentView</code> com <code>@State</code> contador e um botão −1 que nunca deixa o valor ficar negativo (valide no handler).</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Swift é a via oficial Apple: tipado forte, optionals no lugar de nulos e rótulos de argumento legíveis.</li>
<li>Optionals se desembrulham com <code>?.</code>, <code>??</code>, <code>if let</code> (uso local) e <code>guard let</code> (saída cedo).</li>
<li>Structs são valores (cópia independente, padrão para modelos); classes são referências para identidade.</li>
<li>Protocolos + extensions declaram contratos e completam tipos sem modificá-los.</li>
<li>SwiftUI repete a filosofia Compose/React: <code>@State</code> muda → body recompõe a tela.</li>
<li>Async/await com <code>.task</code> e <code>@MainActor</code> mantém rede fora da thread de UI e UI na thread certa.</li>
</ul>`,
'sh-1': `<p><strong>Nesta aula, você vai dominar o terminal Linux: navegação e inspeção de arquivos, criação/cópia/remoção segura, permissões <code>rwx</code> e os números 755/644/600, processos e saúde do sistema, rede pelo shell (curl, ssh, scp, portas) e os atalhos de histórico que mudam seu ritmo de trabalho.</strong></p>
<h2>O terminal: onde os profissionais trabalham</h2>
<p>Linux roda nuvem, servidores, supercomputadores, Android e praticamente toda a infraestrutura de produção. A interface de quem opera esses sistemas é o shell: um programa que lê seus comandos, executa, mostra o resultado e devolve o controle — milhares de vezes por dia, sem mouse. GUI é ótima para explorar; terminal é onde o trabalho repetível acontece.</p>
<h2>Navegação: saber onde você está</h2>
<pre>pwd                 # onde estou (print working directory)
ls -la              # lista tudo: -l detalhes, -a ocultos (.bashrc etc.)
cd /caminho/absoluto # vai para o caminho completo
cd ..               # volta um nível
cd ~                # casa (home) do usuário
cd -                # último diretório visitado (ida e volta!)
tree -L 2           # árvore de diretórios, 2 níveis (se instalado)</pre>
<p>Hábitos que pagam dividendos: <code>ls -la</code> antes de mexer (arquivos ocultos escondem configuração importante), <code>pwd</code> antes de qualquer <code>rm</code>, e <code>cd -</code> para alternar entre dois diretórios de trabalho sem digitar caminho duas vezes.</p>
<h2>Arquivos: criar, copiar, mover, apagar (com cautela)</h2>
<pre>mkdir nova_pasta          # cria diretório (mkdir -p cria pais juntos)
touch arquivo.txt         # cria vazio (ou atualiza o timestamp)
cp orig dest              # copia arquivo (cp -r pastas inteiras)
mv orig dest              # move/renomeia (cuidado: sem confirmação!)
rm arquivo                # remove arquivo (sem lixeira no Linux!)
rm -r pasta               # remove recursivo — CONFIRA o caminho antes
# rm -rf /  → o comando que destrói sistemas. Nunca.
cat arquivo               # mostra o conteúdo inteiro
less arquivo              # rola arquivo grande (q para sair)
head -20 arq / tail -20 arq  # primeiras/últimas 20 linhas
tail -f app.log           # segue o log em tempo real (Ctrl+C sai)
grep "termo" arquivo      # busca linhas com o termo (-i ignora caixa)
wc -l arquivo             # conta linhas</pre>
<div class="tip">💡 Antes de qualquer <code>rm -r</code>: rode <code>echo $CAMINHO</code> e <code>ls "$CAMINHO"</code> para ver o que será apagado. E prefira <code>mv</code> para "apagar por ora" — mover para uma pasta <code>.lixo/</code> é reversível; <code>rm</code> não é.</div>
<h2>Permissões: rwx em três papéis</h2>
<p>Cada arquivo tem dono e grupo, e três conjuntos de permissão: dono, grupo, outros. Cada conjunto é <code>r</code> (ler), <code>w</code> (escrever) e <code>x</code> (executar/atravessar). Numericamente: r=4, w=2, x=1 — some os bits de cada papel para obter o número.</p>
<pre>chmod +x script.sh         # torna executável (para rodar ./script.sh)
chmod 755 dir              # rwxr-xr-x: dono tudo; grupo/outros leem+executam
chmod 644 arquivo.txt      # rw-r--r--: arquivo comum (lê/escreve dono)
chmod 600 chave.pem        # rw-------: SÓ o dono (senhas e chaves!)
chown usuario:grupo arq    # muda o dono (em geral precisa sudo)

# leitura rápida dos números:
# 7 = rwx (4+2+1) | 6 = rw- (4+2) | 5 = r-x (4+1) | 0 = ---
ls -l                      # 1ª coluna: -rw-r--r-- = tipo + permissões</pre>
<h2>Processos e saúde do sistema</h2>
<pre>ps aux                  # retrato: todos os processos (USER PID %CPU %MEM)
top / htop              # monitor interativo ao vivo (htop é mais amigável)
kill PID                # encerra educado (SIGTERM): pede para sair
kill -9 PID             # mata à força (SIGKILL): sem conversa — último recurso
pgrep -f nome           # acha PID de um processo pelo nome

df -h                   # disco: usado/livre/tamanho (h = human-readable)
free -h                 # memória RAM e swap
uname -a                # kernel e arquitetura
uptime                  # ligado há quanto tempo + load average
# load &gt; nº de núcleos por tempo prolongado = CPU saturada</pre>
<h2>Rede no terminal</h2>
<pre>ping host               # conectividade básicas (ICMP) — perdi pacote?
curl https://api.com    # requisição HTTP: -I só headers, -s silencia
curl -X GET https://api.com/dados -H "Accept: application/json"
ssh usuario@servidor    # acesso remoto seguro (sua mesa no servidor)
scp arquivo.txt usuario@host:/destino/  # cópia segura de arquivo
ss -tulpn               # portas em escuta (substitui o netstat antigo)
# sudo ss -tulpn mostra também QUAL processo segura cada porta</pre>
<h2>Histórico: a memória do shell</h2>
<pre>!!                      # repete o ÚLTIMO comando inteiro
!ssh                    # repete o último que começou com "ssh"
Ctrl+R                  # busca interativa no histórico (digite e ache)
history | grep ssh      # vasculha o histórico completo
# alias permanente: echo "alias ll='ls -la'" &gt;&gt; ~/.bashrc &amp;&amp; source ~/.bashrc
alias ll='ls -la'       # alias de sessão (some ao fechar o terminal)</pre>
<div class="tip">💡 <code>!!</code> repete o último comando, <code>!ssh</code> repete o último que começou com ssh e Ctrl+R busca interativa. E o clássico: <code>alias ll='ls -la'</code> no <code>.bashrc</code> — digite uma vez, use para sempre.</div>
<div class="tip">⚠ <code>sudo</code> é poder de root: digite devagar, leia o comando uma segunda vez, e nunca cole comando sudo que você não entendeu linha a linha — "consertar permissão" com <code>chmod -R 777 /</code> transforma o servidor num convite aberto. Permissão mínima necessária, sempre (600 em segredos, 644 em arquivos, 755 em pastas executáveis).</div>
<h2>Exercício proposto</h2>
<ol>
<li>Explore o sistema: <code>pwd</code>, <code>ls -la ~</code>, <code>df -h</code>, <code>free -h</code> e <code>ss -tulpn</code>; anote onde está o espaço e quais portas seu ambiente escuta.</li>
<li>Crie a pasta <code>~/lab</code> com três arquivos, um executável (<code>chmod +x</code>) e um com <code>600</code>; liste com <code>ls -l</code> e explique cada número em voz alta.</li>
<li>Pratique o histórico: rode um <code>ls</code>, depois <code>!!</code>, depois Ctrl+R para buscar "ls" e confirme o atalho.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Terminal é a interface de operação de Linux/nuvem: rápido, repetível e sem mouse.</li>
<li>Navegação segura: <code>pwd</code> + <code>ls -la</code> antes de mexer; <code>cd -</code> alterna diretórios.</li>
<li>Arquivos: <code>cat/less/head/tail/grep/wc</code> leem; <code>cp/mv</code> movem; <code>rm</code> não tem volta.</li>
<li>Permissões rwx por papel valem 4/2/1: 755 pastas, 644 arquivos, 600 segredos.</li>
<li>Processos e saúde: <code>ps/top/kill/df/free/uptime</code> diagnosticam antes de virar incidente.</li>
<li>Rede pelo shell: <code>curl</code> testa APIs, <code>ssh/scp</code> acessam e copiam, <code>ss</code> mostra portas.</li>
</ul>`,
'sh-2': `<p><strong>Nesta aula, você vai aprender Bash scripting profissional: o script de backup com <code>set -euo pipefail</code> e cron, variáveis e o bug nº 1 (aspas), condicionais e loops sobre arquivos, funções com log e exit codes, e a filosofia Unix dos pipes — uma ferramenta por tarefa, compostas até virar automação.</strong></p>
<h2>Seu primeiro script (e já profissional)</h2>
<p>Um script Bash é um arquivo de texto com comandos, executado pelo interpretador. A primeira linha (<em>shebang</em>) diz qual interpretador usar. O padrão profissional começa com <code>set -euo pipefail</code>: erre rápido e barulhento — pare no primeiro erro, trate variável não definida como erro e falhe se qualquer elo de um pipe falhar.</p>
<pre>#!/bin/bash
# backup.sh — backup diário com data no nome da pasta
set -euo pipefail   # para no 1º erro; variável vazia = erro; pipe honesto

ORIGEM="/home/rafael/projetos"
DESTINO="/backups/$(date +%Y-%m-%d)"  # $(...) = captura a saída

mkdir -p "$DESTINO"                              # -p: cria sem reclamar se já existe
tar -czf "$DESTINO/projetos.tar.gz" "$ORIGEM"   # compacta+grava com data
echo "Backup concluído: $DESTINO"</pre>
<pre>chmod +x backup.sh   # torna executável (senão só bash backup.sh)
./backup.sh          # roda como programa

# agende no cron (crontab -e) — rode às 2h todo dia:
# 0 2 * * * /home/rafael/backup.sh
#         ↑ ↑ ↑ ↑ ↑
# min hora dia mês dia-da-semana</pre>
<h2>Variáveis e aspas: a fonte nº 1 de bugs</h2>
<p>Em Bash, uma variável sem aspas é <strong>quebrada em palavras</strong> pelo shell: um caminho com espaço vira dois argumentos e o script quebra em silêncio ou, pior, apaga o arquivo errado. A regra de ouro é defesa absoluta: <em>toda</em> expansão de variável entre aspas duplas.</p>
<pre>nome="Rafael Silva"
echo "$nome"        // ok: "Rafael Silva" (um argumento só)
echo $nome          // perigoso: vira DOIS argumentos (Rafael / Silva)
echo "\${nome}!"    // delimitação explícita quando cola em texto

# SEMPRE aspas duplas em variáveis: "$var"
# SEMPRE aspas em caminhos: "$MEU_DIR/sub pasta/arquivo.txt"
# Aspas simples NÃO expandem: '$var' imprime o literal $var</pre>
<h2>Condicionais e loops sobre arquivos</h2>
<p>Testes entre <code>[ ]</code> perguntam sobre existência e tipo de arquivo (<code>-f</code>, <code>-d</code>), sobre texto vazio (<code>-z</code>/<code>-n</code>) e sobre números (<code>-eq</code>, <code>-ne</code>, <code>-gt</code>). Loops percorrem globs (<code>*.log</code>), sequências e linhas de arquivo — o pão diário da automação.</p>
<pre>if [ -f "$arquivo" ]; then
    echo "existe e é arquivo"
elif [ -d "$arquivo" ]; then
    echo "é diretório"
else
    echo "não existe"
fi
# -f arquivo | -d diretório | -e existe | -z vazio | -n não-vazio
# números: -eq -ne -lt -le -gt -ge | texto: == != &lt; &gt; (dentro de [[ ]])

for f in *.log; do        # cada .log do diretório atual
    gzip -f "$f"          # comprime cada um (f = substitui .gz)
done

for i in {1..5}; do       # expansão de sequência
    echo "item $i"
done

while read -r linha; do   # linha a linha, -r preserva barras
    processar "$linha"
done &lt; entrada.txt</pre>
<h2>Funções, log e exit codes</h2>
<p>Todo comando termina com um <strong>exit code</strong>: <code>0</code> é sucesso, qualquer outro valor é falha — <code>$?</code> guarda o do último comando. Scripts profissionais encapsulam log em função, verificam cada passo com <code>||</code> e saem com código não-zero quando algo falha, para quem chamou (cron, CI, outro script) perceber.</p>
<pre>log() {
    echo "[$(date '+%H:%M:%S')] $*" &gt;&gt; "/var/log/meu-script.log"
    # $* = todos os argumentos da chamada, juntos
}

fazer_algo || { log "falhou ao executar"; exit 1; }
log "tudo certo: $?"
# $? = exit code do último comando (0 = sucesso)</pre>
<h2>Pipes e redirecionamento: a filosofia Unix</h2>
<p>A ideia fundadora do Unix: cada ferramenta faz <strong>uma</strong> coisa bem feita e fala por texto em stdin/stdout; o pipe (<code>|</code>) cola as ferramentas em pipelines maiores que a soma das partes. Redirecionamentos (<code>&gt;</code>, <code>&gt;&gt;</code>, <code>2&gt;&amp;1</code>) decidem para onde cada fluxo vai.</p>
<pre>cat acesso.log | grep "ERROR" | wc -l        # quantos erros no log?
ps aux | sort -k3 -rn | head -5              # 5 maiores consumidores de CPU
find . -name "*.js" | xargs wc -l            # linhas de todos os .js do projeto

comando &gt; arquivo      # stdout → arquivo (sobrescreve)
comando &gt;&gt; arquivo     # stdout → arquivo anexando
comando 2&gt;&amp;1          # stderr junto com stdout (mesmo destino)
comando &gt; disco.log 2&gt;&amp;1 # guarda saída E erros no log
comando &amp;              # background: libera o terminal</pre>
<div class="tip">💡 Filosofia Unix: script de 5 linhas que faz 1 coisa bem é script profissional. Se um script Bash passa de 200 linhas com lógica complexa, ele está pedindo para virar Python/Go — reconheça o sinal a tempo.</div>
<div class="tip">⚠ O par <code>set -euo pipefail</code> + aspas em toda variável elimina, de uma vez, a maioria dos "funcionava ontem" misteriosos. E script que mexe em arquivos merece <code>set -x</code> só durante o debug — ele imprime cada comando executado, salvando você do log cego quando algo some do disco.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Adapte o backup: pasta destino com data e hora, log em arquivo com <code>log()</code> e saída não-zero se o <code>tar</code> falhar; agende no cron para as 3h.</li>
<li>Escreva um script que varre <code>*.log</code>, conta linhas com <code>ERROR</code> via pipe e imprime um relatório nomeado "$arquivo: N erros".</li>
<li>Conserte um script quebrado à mão: crie um arquivo com espaço no nome e rode uma versão sem aspas e outra com aspas, comparando o erro.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Script profissional abre com shebang + <code>set -euo pipefail</code> e torna-se executável com <code>chmod +x</code>.</li>
<li>Aspas duplas em toda expansão: sem elas, espaços viram argumentos fantasmas — o bug nº 1 do Bash.</li>
<li>Condicionais <code>[ -f/-d/-z ]</code> e loops <code>for *.log</code> / <code>while read</code> automatizam arquivos.</li>
<li>Exit code <code>0</code>=sucesso; <code>|| { log; exit 1; }</code> faz o script confessar a falha, não escondê-la.</li>
<li>Pipes compõem ferramentas de propósito único; redirecionamentos separam stdout e stderr.</li>
<li>Cron (<code>0 2 * * *</code>) transforma script bom em automação que roda enquanto você dorme.</li>
</ul>`,
'gt-1': `<p><strong>Nesta aula, você vai aprender o Git do dia a dia: o modelo mental dos três estados (working directory, staging area, repositório), o fluxo <code>status/diff/add/commit/push</code>, Conventional Commits, como desfazer sem pânico (restore, amend, revert, reset) e o <code>.gitignore</code> que mantém segredos e lixo fora da história.</strong></p>
<h2>Controle de versão: a máquina do tempo do código</h2>
<p>Git é um sistema de <strong>controle de versão distribuído</strong>: cada clone é um repositório completo, com todo o histórico, capaz de trabalhar offline e publicar depois. Ele responde quem mudou o quê, quando e por quê — e deixa você voltar no tempo, experimentar em paralelo e colaborar sem guerra de arquivos. A unidade atômica é o <strong>commit</strong>: uma foto imutável e identificada por hash do projeto inteiro naquele instante.</p>
<h2>Os 3 estados (o modelo mental que resolve 90% das dúvidas)</h2>
<p>Quase toda confusão com Git nasce de não saber <em>em que estado</em> um arquivo está. São três lugares: a <strong>working directory</strong> (os arquivos que você está editando), a <strong>staging area</strong> (a "próxima foto" sendo montada) e o <strong>repositório</strong> (as fotos já tiradas, os commits).</p>
<pre>Working Directory → Staging Area → Repositório
   (mexendo)        (preparando)     (commitado)

git add arquivo.js  → da working p/ staging (só o que VOCÊ escolheu)
git commit -m "..." → do staging p/ o repositório (foto tirada)
git push            → do repositório local p/ o remoto (GitHub)</pre>
<p>A staging area é a invenção mais subestimada do Git: ela permite montar um commit <strong>cirúrgico</strong> — só a correção do bug, sem o debug que você fez junto nem o arquivo de teste esquecido.</p>
<h2>Fluxo diário (o loop de todo dev)</h2>
<pre>git status                    # o que mudou? (SEMPRE primeiro)
git diff                      # o diff detalhado do que mudou
git add arquivo.js            // staging seletivo, arquivo a arquivo
git add -p                    // staging interativo, pedaço a pedaço (hunks!)
git commit -m "feat: adiciona login"
git push origin main          // publica no remoto

# aliases que valem ouro no timing errado:
git diff --staged             # vê exatamente o que vai no próximo commit</pre>
<h2>Conventional Commits: mensagens que máquinas leem</h2>
<p>Mensagem de commit ruim é "ajustes" às 2h da manhã; boa é <strong>Conventional Commits</strong>: um prefixo de tipo + descrição imperativa no presente. A vantagem é mecânica: ferramentas geram changelog, agrupam por tipo e até sobem versão (semver) a partir do histórico.</p>
<pre>feat:     nova funcionalidade        (sobe MINOR)
fix:      correção de bug            (sobe PATCH)
docs:     documentação apenas
refactor: refatoração sem mudar comportamento
test:     testes novos/ajustados
chore:    manutenção, build, deps

# bom:  "fix: corrige validação de email no cadastro"
# ruim: "correções" · "ajustes" · "wip" · "a"
/* escopo opcional: feat(api): adiciona endpoint de users */</pre>
<h2>Desfazer sem pânico (cada ferramenta, um caso)</h2>
<p>Todo mundo erra; o Git foi desenhado para perdoar. A escolha depende de <em>onde</em> o erro mora: arquivo não commitado, staging, ou commit já feito. Regra-mestra: prefira <code>revert</code> (um commit novo que desfaz) para o que já foi publicado; use <code>reset</code> só no que nunca saiu da sua máquina.</p>
<pre>git restore arquivo           // descarta mudança NÃO commitada (some!)
git restore --staged arquivo  // tira do staging (mantém a edição)
git commit --amend            // edita o ÚLTIMO commit (mensagem ou conteúdo)
git revert HASH               // commit INVERSO: seguro e público (histórico!)
git reset --soft HEAD~1       // desfaz o commit, MANTÉM as mudanças staged
git reset --hard HEAD~1       // DESFAZ TUDO, inclusive edições — cuidado!</pre>
<h2>.gitignore: o que nunca entra na história</h2>
<p>Arquivos gerados, segredos e lixo de sistema não devem ser versionados: além de poluir, um <code>.env</code> commitado é um vazamento permanente (fica no histórico mesmo depois de apagado). O <code>.gitignore</code> na raiz declara os padrões; linhas começando com <code>#</code> são comentários.</p>
<pre>node_modules/    # dependências (reinstaláveis via npm ci)
.env             # SEGREDOS: senhas, tokens, chaves privadas
dist/            # saída de build (gerada, não versionada)
*.log            # logs de execução
.DS_Store        # lixo do macOS
__pycache__/     # cache do Python

# SEGREDO JÁ COMMITADO? Tire da árvore E do histórico:
# git rm --cached .env &amp;&amp; git commit -m "chore: remove .env"
# E ROTACIONE o segredo — ele já vazou para quem clonou.</pre>
<div class="tip">💡 <code>git status</code> e <code>git diff</code> são seus melhores amigos. Olhe antes de commitar SEMPRE — commit cego é a origem de metade dos desastres (e da outra metade, <code>git add .</code> com um <code>.env</code> junto).</div>
<div class="tip">⚠ <code>git reset --hard</code> e <code>git restore</code> apagam edições não commitadas <strong>sem confirmação e sem volta</strong>. Antes de usar, rode <code>git diff</code> e leia com calma; na dúvida, <code>git stash</code> (aula gt-3) guarda o estado para você pensar com calma.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Num repo de treino, faça três edições em arquivos diferentes, monte um commit cirúrgico com <code>git add -p</code> contendo só uma delas e confira com <code>git diff --staged</code>.</li>
<li>Escreva cinco mensagens e mapeie cada uma para o tipo Conventional correto (feat/fix/docs/refactor/chore).</li>
<li>Simule o erro: commite, arrependa-se com <code>revert</code>, depois refaça com <code>reset --soft</code> e explique a diferença de histórico entre os dois.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Git é distribuído e centrado em commits imutáveis identificados por hash.</li>
<li>Três estados: working → staging (sua escolha) → repositório; <code>add</code> e <code>commit</code> são o portão.</li>
<li>Fluxo diário: <code>status</code>, <code>diff</code>, <code>add -p</code>, commit Conventional, push.</li>
<li>Mensagens <code>feat/fix/docs/refactor/test/chore</code> alimentam changelog e versionamento automático.</li>
<li>Desfazer é seguro: <code>revert</code> para público, <code>reset --soft</code> para local, <code>restore</code> para edição descartável.</li>
<li><code>.gitignore</code> protege segredos (<code>.env</code>) e lixo — e segredo commitado vazou para sempre.</li>
</ul>`,
'gt-2': `<p><strong>Nesta aula, você vai dominar branches e integração: criar e trocar de linha do tempo com <code>switch</code>, merge fast-forward vs merge commit, resolver conflitos sem medo, rebase para histórico linear (e a regra de nunca rebasar o que é público) e o fluxo completo de Pull Request no GitHub.</strong></p>
<h2>Branches: linhas do tempo paralelas (grátis)</h2>
<p>Uma branch é só um <strong>ponteiro móvel</strong> para um commit: criar uma é O(1) e não copia nada. É por isso que o fluxo correto é barato — uma branch por tarefa, mergeada e apagada ao terminar. O HEAD aponta para a branch atual; commitar move o ponteiro junto.</p>
<pre>git branch                    # lista locais (* = atual)
git branch feature-login      # cria (sem trocar)
git switch feature-login      # troca para ela
git switch -c nova-feature    # cria + troca em um comando
# (equivalente antigo: git checkout -b nova-feature)

git log --oneline --graph --all  # desenha a árvore de branches
git branch -d feature-login      # apaga (só se já mergeada)</pre>
<h2>Merge: unindo histórias</h2>
<p><code>git merge feature</code> traz os commits da branch para a atual. Se a branch atual não avançou desde a separação, o Git apenas <strong>avança o ponteiro</strong> (fast-forward) — histórico linear, sem nó extra. Se os dois lados avançaram, ele cria um <strong>merge commit</strong> com dois pais, registrando fielmente a integração.</p>
<pre>git switch main
git merge feature-login

# fast-forward: main = A→B→C, feature = A→B→C→D→E
#   → main vira E (só anda o ponteiro, sem commit novo)

# merge commit: main avançou (A→B→X) e feature também (A→B→C)
#   → nasce M com pais X e C; o histórico conta a verdade</pre>
<h2>Conflitos: quando o Git pede sua opinião</h2>
<p>Conflito = as duas branches mexeram no mesmo trecho. O Git não decide por você: ele marca o arquivo com trechos das duas versões e para, esperando o humano. Conflito não é erro nem vergonha — é o sistema se recusando a adivinhar.</p>
<pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD               ← versão da branch ATUAL (main)
main fez assim
=======
branch fez assado
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature-login       ← versão da branch que entra

# resolva editando o arquivo: escolha um lado ou junte os dois,
# APAGUE os marcadores &lt;&lt;&lt;/===/&gt;&gt;&gt;, teste o resultado:
git add arquivo_resolvido
git commit   # conclui o merge (sem -m: abre o editor p/ a mensagem)</pre>
<div class="tip">💡 Para "ficar com o meu lado" inteiro num arquivo: <code>git checkout --ours arquivo</code> (atual) ou <code>--theirs arquivo</code> (a que está entrando), seguido de <code>git add</code>. Manual e cirúrgico também valem — conflito pequeno se resolve lendo o trecho, não decorando comando.</div>
<h2>Rebase: reescrever a própria linha</h2>
<p><code>rebase</code> pega seus commits e os refaz, um a um, sobre a nova ponta da main. O resultado é histórico <strong>linear</strong> (sem nós de merge), mais fácil de ler e de usar <code>bisect</code> depois. O preço: os commits ganham hashes novos (são cópias, não os originais) — por isso rebase só é seguro nos <em>seus</em> commits ainda não publicados.</p>
<pre>git switch feature-login
git rebase main              # seus commits por cima da main nova

# antes:  A—B—C (feature) · main virou A—D—E
# depois: A—D—E—B'—C' (linear! B' e C' são cópias com hash novo)

# ⚠ NUNCA rebase branches públicas/compartilhadas:
# todo mundo tem os hashes antigos; sua reescrita vira guerra
git push --force-with-lease  # força segura: só se ninguém mexeu</pre>
<h2>Merge vs rebase: a decisão em uma frase</h2>
<pre>merge:  preserva a verdade (QUANDO integrei), seguro p/ todos
rebase: histórico limpo, só para branches pessoais/não publicadas

Regra de bolso: REBASE local, MERGE público. Na dúvida, merge.
E antes de push em branch própria rebaseada:
git pull --rebase            # atualiza sem criar merge de sincronia</pre>
<h2>Fluxo GitHub em equipe (o padrão da indústria)</h2>
<ol>
<li>A issue descreve o trabalho (o quê, por quê, critérios de aceite).</li>
<li><code>git switch -c feat/login-123</code> — branch nomeada pela issue.</li>
<li>Commits pequenos e atômicos (um assunto por commit, Conventional).</li>
<li><code>git push -u origin feat/login-123</code> e abertura do Pull Request.</li>
<li>Review de um colega + CI verde (testes/lint/build automáticos).</li>
<li>Squash merge na main: os commits do PR viram um só, limpo.</li>
</ol>
<p>Some a isto a <strong>branch protection</strong> na main: proibido push direto, PR obrigatório, review obrigatório, checks passando. É a rede que impede tanto o acidente quanto o herói solo de sexta à noite.</p>
<div class="tip">⚠ O erro clássico é rebasar a main compartilhada e dar <code>push --force</code>: hashes mudam para todos e o time inteiro precisa sincronizar à mão. <code>--force-with-lease</code> só na sua branch, e só quando você sabe que é o único autor dela.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie <code>feat/cores</code>, faça dois commits rápidos e merge na main via fast-forward; depois repita o exercício com a main avançando em paralelo para gerar um merge commit.</li>
<li>Provoque um conflito editando a mesma linha nas duas branches; resolva à mão, apague os marcadores, teste e conclua o merge.</li>
<li>Rebaseie uma branch pessoal sobre uma main avançada e desenhe o antes/depois com <code>git log --graph --oneline --all</code>.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Branch é ponteiro móvel e barato: uma por tarefa, mergeada e apagada ao fim.</li>
<li>Merge fast-forward só anda o ponteiro; divergente, cria um merge commit com dois pais.</li>
<li>Conflito é pedido de opinião: edite, apague marcadores, teste, <code>add</code> e conclua.</li>
<li>Rebase reescreve seus commits sobre a main (linear!) — só em branch pessoal não publicada.</li>
<li>Regra: rebase local, merge público; <code>push --force-with-lease</code> apenas na própria branch.</li>
<li>Fluxo profissional: issue → branch → commits atômicos → PR com review+CI → squash merge.</li>
</ul>`,
'gt-3': `<p><strong>Nesta aula, você vai aprender o Git avançado de resgate e produtividade: stash para guardar emergência, bisect para caçar o commit que quebrou o sistema com busca binária, reflog para recuperar o "perdido", cherry-pick cirúrgico, tags de release, GitHub CLI e a higiene profissional de commits que times sérios exigem.</strong></p>
<h2>Stash: guardar a emergência sem commit falso</h2>
<p>Surge um incêndio no meio da sua função pela metade: você precisa trocar de branch <em>agora</em>, sem um commit quebrado só para "guardar". O <code>stash</code> empilha suas edições não commitadas, deixa a árvore limpa e devolve tudo depois com <code>pop</code>. Funciona como uma gaveta de emergência — ninguém confere o que há dentro até você pedir de volta.</p>
<pre>git stash                 # guarda as mudanças sujas (working + index)
git stash pop             # devolve a ÚLTIMA e remove da pilha
git stash list            # vê todas as guardadas (dezenas, se abusar)
git stash apply stash@{2} # aplica UMA específica sem removê-la
git stash push -m "login pela metade"  # nomeie! você vai agradecer</pre>
<p>Uso clássico: stash → troca de branch → "apaga" o incêndio → volta → <code>stash pop</code>. Alternativa limpa quando o trabalho já faz sentido: um commit temporário com <code>wip:</code> na própria branch — mas stash é o que é feito exatamente para o intervalo entre ideias.</p>
<h2>Bisect: caça ao bug em busca binária</h2>
<p>"Funcionava na v1.0, quebrou agora — em qual dos 40 mil commits?" Bisect responde com matemática: marca extremos bom/ruim e o Git testa o meio; você classifica, ele repete. Complexidade logarítmica: acha o culpado entre 1 milhão de commits em cerca de 20 testes.</p>
<pre>git bisect start
git bisect bad            # a versão ATUAL está quebrada
git bisect good v1.0      # a versão antiga funcionava
# O Git sorteia um commit do meio e pede o veredito:
#   rode o teste/comando → git bisect good  (ou bad)
#   repete até restar UM: o primeiro commit quebrou (culpado!)
git bisect reset          # termina e volta ao estado anterior</pre>
<p>Automatize quando o veredito é um comando: <code>git bisect run npm test</code> faz o vaivém sozinho. É a ferramenta que transforma "bug introduzido em algum lugar do trimestre" em uma tarde de sexta resolvível.</p>
<h2>Resgate: reflog, o seguro de vida do Git</h2>
<p>Apagou a branch errada? Commitou na branch errada? O Git quase nunca apaga de verdade na hora: o <strong>reflog</strong> registra cada movimento do HEAD por semanas, e dali você recupera qualquer commit "perdido" pelo hash. Pense nele como a lixeira de segurança que ninguém liga — até o dia em que salva o projeto.</p>
<pre>git reflog                       # TODO movimento do HEAD (seu histórico real)
# saída: a1b2c3d HEAD@{0}: commit: ...
#        9f8e7d6 HEAD@{1}: reset: ...

git checkout HASH -- arquivo     # restaura SÓ esse arquivo dessa versão
git cherry-pick HASH             # traz UM commit específico p/ cá
git switch -c recuperada HASH    # ressuscita branch a partir do reflog</pre>
<div class="tip">💡 "Perdi meu trabalho" quase sempre significa "não sei onde está no reflog". Antes de reescrever horas de código: <code>git reflog</code>, ache o hash do último estado bom e restaure. O Git esconde; ele raramente deleta.</div>
<h2>Tags e releases: marcos nomeados</h2>
<p>Uma tag aponta um nome estável (tipicamente <code>v1.2.0</code>) para um commit, com anotação e autor — é assim que releases e versões de biblioteca são marcadas. Tags leves são só ponteiros; tags anotadas (<code>-a</code>) são objetos com mensagem, assinatura opcional e peso histórico.</p>
<pre>git tag -a v1.0.0 -m "release inicial"   # anotada (o padrão sério)
git push origin v1.0.0                  # tags NÃO sobem no push comum!
git tag -l "v1.*"                       # lista por padrão
git describe --tags                     # onde você está vs a última tag

# fluxo de release típico:
#   bump de versão → tag vX.Y.Z → CI publica pacote/release notes</pre>
<h2>GitHub CLI (<code>gh</code>): o GitHub no terminal</h2>
<p>O <code>gh</code> conversa com a API do GitHub: PRs, issues e CI sem trocar de janela. Em script e no dia a dia, elimina o vaivém navegador↔terminal que come minutos por PR.</p>
<pre>gh pr create --fill            # cria PR usando mensagens dos commits
gh pr checkout 42              # baixa a branch do PR 42 localmente
gh pr merge 42 --squash        # mergeia com squash (revisão já feita)
gh issue create                # abre issue sem sair do terminal
gh run list                    # últimas execuções do CI
gh run watch                   # acompanha o CI ao vivo</pre>
<h2>Higiene profissional (o que separa amador de sênior)</h2>
<ul>
<li><strong>Commits atômicos:</strong> 1 mudança lógica = 1 commit reversível; misturar feature+refactor+typo num commit só impede bisect útil.</li>
<li><code>git pull --rebase</code> antes do push: sua branch sobre a remota nova, sem merge commits de sincronia.</li>
<li>Conventional commits + issue linkada no corpo (<code>fixes #123</code>) fecha a issue ao mergear.</li>
<li>Nunca commite <code>.env</code>, senhas, chaves, <code>node_modules</code> — e se commitou, rotacione o segredo (ele já vazou).</li>
<li>Revise com <code>git diff --staged</code> antes de cada commit: 10 segundos contra horas de arqueologia.</li>
</ul>
<div class="tip">⚠ <code>stash pop</code> depois de a branch mudar muito pode conflitar feio — e <code>drop</code> apaga a cópia de segurança. Em dúvida, use <code>stash apply</code> (mantém guardado) até conferir que tudo voltou; stash é cinto, não paraquedas de reserva.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie uma branch com trabalho pela metade, use <code>stash push -m</code>, troque para outra branch, volte e restaure com <code>apply</code> conferindo o <code>git status</code>.</li>
<li>Num repo de treino, introduza um bug num commit intermediário e ache o culpado com <code>git bisect start/bad/good</code> (e, se der, <code>bisect run</code>).</li>
<li>Apague uma branch recém-criada com trabalho não mergeado e recupere o commit pelo <code>reflog</code>, criando a branch de volta a partir do hash.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Stash guarda trabalho pela metade para trocar de branch sem commit falso; nomeie e use <code>apply</code> com cautela.</li>
<li>Bisect caça o primeiro commit com bug em log(n) testes — "quebrou quando?" vira pergunta respondível.</li>
<li>Reflog registra todo movimento do HEAD: quase nada se perde de verdade no Git.</li>
<li>Cherry-pick traz um commit cirúrgico; tags anotadas marcam releases (<code>v1.0.0</code> não sobe no push comum).</li>
<li><code>gh</code> leva PR, issue e CI para o terminal, cortando o vaivém de contexto.</li>
<li>Higiene: commits atômicos, <code>pull --rebase</code>, Conventional + <code>fixes #123</code>, zero segredo versionado.</li>
</ul>`
};
