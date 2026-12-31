/* Aulas completas (deep) — Python: Do Zero à Faculdade
   DEEP_CONTENT_26 = py-25 .. py-32 (4º Semestre — Fim / Sênior: Engenharia de Software, IA, Deploy, TCC e Carreira, Dias 226–300). */
const DEEP_CONTENT_26 = {

'py-25': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 226–234 de 300 · Nível: sênior · Pré-requisito: Aulas 09–15 (POO, dunder methods, decoradores) e Aula 19 (arquitetura). <strong>Nesta aula, você vai aprender</strong> o que são padrões de projeto, por que Python os implementa de forma mais leve que Java ou C++, e como aplicar Strategy, Factory, Adapter, Facade, Observer, Decorator e Singleton sem complicar o código. Isso importa porque, em entrevistas de pleno e sênior e em code reviews, você será cobrado não por decorar 23 padrões da “Gangue dos Quatro”, mas por reconhecer o problema certo, escolher a solução mais simples e justificá-la com clareza.</p>
<h2>O que é (e o que não é) um padrão de projeto</h2>
<p>Um padrão de projeto é uma solução reutilizável para um problema recorrente de design de software, descrita com nome, contexto, solução e consequências. O catálogo mais famoso é o livro <em>Design Patterns</em>, de 1994, de Gamma, Helm, Johnson e Vlissides — a “Gangue dos Quatro” (GoF) — com 23 padrões em três famílias:</p>
<ul>
<li><strong>Criacionais:</strong> como criar objetos (Factory, Builder, Singleton).</li>
<li><strong>Estruturais:</strong> como compor objetos (Adapter, Facade, Decorator).</li>
<li><strong>Comportamentais:</strong> como objetos colaboram (Strategy, Observer, State).</li>
</ul>
<p>Padrão não é receita para copiar: é vocabulário. Dizer “usei Strategy no frete” comunica a intenção em três palavras. Mas <strong>padrões existem para resolver problemas, não para exibir conhecimento</strong>: em Python, muitos padrões que exigiam interfaces e classes em Java viram uma função ou um módulo de cinco linhas.</p>
<h2>Strategy: trocando algoritmos em tempo de execução</h2>
<p>Numa loja com três regras de frete — retirada (grátis), correios (R$ 15 fixos) e transportadora (R$ 8 mais R$ 1,20 por kg) — o iniciante escreve um <code>if</code> gigante. O padrão <strong>Strategy</strong> encapsula cada algoritmo em uma função intercambiável com a mesma assinatura, para que o contexto não conheça as regras.</p>
<pre>from typing import Callable

def frete_retirada(peso: float) -> float:
    return 0.0

def frete_correios(peso: float) -> float:
    return 15.0

def frete_transportadora(peso: float) -> float:
    return 8.0 + 1.20 * peso

def calcular_frete(peso: float, estrategia: Callable[[float], float]) -> float:
    if peso &lt;= 0:
        raise ValueError("peso deve ser positivo")
    return round(estrategia(peso), 2)

ESTRATEGIAS = {
    "retirada": frete_retirada,
    "correios": frete_correios,
    "transportadora": frete_transportadora,
}

print(calcular_frete(3, ESTRATEGIAS["transportadora"]))  # 11.6
print(calcular_frete(0.5, frete_retirada))               # 0.0</pre>
<p><code>calcular_frete</code> não muda quando surge uma quarta modalidade: basta acrescentar a função ao dicionário, que já funciona como fábrica. E os testes podem injetar uma função falsa.</p>
<h2>Factory: centralizando a criação de objetos</h2>
<p>Criar objetos com validação ou escolha de subclasse espalhada pelo projeto vira dívida técnica. A <strong>Factory</strong> concentra essa regra em um ponto — em Python, uma função fábrica ou um <code>classmethod</code> como <code>from_json</code>.</p>
<pre>from abc import ABC, abstractmethod

class Notificador(ABC):
    @abstractmethod
    def enviar(self, destino: str, mensagem: str) -> str:
        ...

class Email(Notificador):
    def enviar(self, destino: str, mensagem: str) -> str:
        return f"EMAIL para {destino}: {mensagem}"

class Sms(Notificador):
    def enviar(self, destino: str, mensagem: str) -> str:
        return f"SMS para {destino}: {mensagem}"

def criar_notificador(tipo: str) -> Notificador:
    mapa = {"email": Email, "sms": Sms}
    if tipo not in mapa:
        raise ValueError(f"tipo desconhecido: {tipo}")
    return mapa[tipo]()

n = criar_notificador("sms")
print(n.enviar("11999990000", "Pedido saiu"))  # SMS para 11999990000: Pedido saiu</pre>
<p>O cliente depende só da abstração e da fábrica: para acrescentar WhatsApp, cria-se a classe e registra-se no mapa. O <code>@abstractmethod</code> impede instanciar <code>Notificador()</code> e documenta a intenção.</p>
<h2>Singleton e o jeito Python: módulos e injeção de dependência</h2>
<p>O Singleton garante uma única instância de uma classe e um ponto global de acesso. Em Python, um <strong>módulo já é um singleton</strong>: é executado uma vez e guardado em <code>sys.modules</code> — configurações compartilhadas podem ser só um objeto em <code>config.py</code>. A implementação clássica com <code>__new__</code> aparece em entrevistas, mas traz estado global difícil de testar.</p>
<pre># config.py — o módulo é naturalmente único
CONFIG = {"ambiente": "producao", "timeout": 30}

# implementação clássica com __new__, cobrada em entrevistas
class Singleton:
    _instancia = None

    def __new__(cls):
        if cls._instancia is None:
            cls._instancia = super().__new__(cls)
        return cls._instancia

a, b = Singleton(), Singleton()
print(a is b)   # True</pre>
<p>Prefira <strong>injeção de dependência</strong>: receba a configuração como argumento e entregue uma versão temporária nos testes. Para inicialização preguiçosa e segura para threads, use um <code>threading.Lock</code> ou uma função <code>get_config()</code>.</p>
<h2>Adapter e Facade: integrando o que você não controla</h2>
<p><strong>Adapter</strong> converte a interface de uma classe existente para a que o seu código espera — o padrão de quem integra SDKs e APIs legadas. <strong>Facade</strong> oferece uma porta única para um subsistema complexo: por exemplo, uma classe que orquestra estoque, cobrança, nota fiscal e e-mail atrás de <code>finalizar_pedido</code>, liberando o estoque se o pagamento falhar.</p>
<pre># Legado que não podemos alterar: retorno em centavos e nome arcaico
class CobrancaLegada:
    def efetuar_debito(self, valor_em_centavos: int) -> dict:
        return {"status": "OK", "valor": valor_em_centavos}

class GatewayPagamento:          # interface esperada pelo código novo
    def cobrar(self, valor: float) -> bool:
        ...

class AdaptadorCobranca(GatewayPagamento):
    def __init__(self, legado: CobrancaLegada) -> None:
        self._legado = legado

    def cobrar(self, valor: float) -> bool:
        centavos = int(round(valor * 100))
        return self._legado.efetuar_debito(centavos).get("status") == "OK"

gateway: GatewayPagamento = AdaptadorCobranca(CobrancaLegada())
print(gateway.cobrar(49.9))  # True</pre>
<p>Se o fornecedor mudar a API, só o adaptador muda. A Facade reduz o acoplamento e esconde a ordem das operações e as compensações quando uma etapa falha.</p>
<h2>Observer e Decorator: avisando e envolvendo sem modificar</h2>
<p><strong>Observer</strong> define uma dependência um-para-muitos: quando o objeto observado muda de estado, os inscritos são notificados. É a base de eventos e hooks — e em Python uma lista de funções basta.</p>
<pre>class Carrinho:
    def __init__(self) -> None:
        self.itens: list[tuple[str, float]] = []
        self.observadores: list = []

    def adicionar(self, nome: str, preco: float) -> None:
        self.itens.append((nome, preco))
        total = sum(p for _, p in self.itens)
        for avisar in self.observadores:
            avisar(total)

carrinho = Carrinho()
carrinho.observadores.append(lambda t: print(f"total: R$ {t:.2f}"))
carrinho.observadores.append(lambda t: print("frete grátis!") if t >= 100 else None)
carrinho.adicionar("teclado", 60.0)   # total: R$ 60.00
carrinho.adicionar("mouse", 50.0)     # total: R$ 110.00 e frete grátis!</pre>
<p>O <strong>Decorator</strong> (padrão estrutural — não confundir com a sintaxe <code>@</code>, embora ela ajude a implementá-lo) adiciona responsabilidades a um objeto dinamicamente: log, cache, autorização e tempo, sem poluir a função original.</p>
<pre>import functools
import time

def medir_tempo(funcao):
    @functools.wraps(funcao)
    def envoltorio(*args, **kwargs):
        inicio = time.perf_counter()
        resultado = funcao(*args, **kwargs)
        print(f"{funcao.__name__}: {time.perf_counter() - inicio:.6f}s")
        return resultado
    return envoltorio

@medir_tempo
def soma_lista(numeros: list[int]) -> int:
    return sum(numeros)

print(soma_lista(list(range(100_000))))  # tempo e 4999950000</pre>
<p>Sem <code>functools.wraps</code>, <code>soma_lista.__name__</code> viraria “envoltorio”; com ele, os metadados são preservados. O mesmo molde permite empilhar decoradores (<code>@log</code>, <code>@cache</code>, <code>@autenticar</code>).</p>
<h2>Padrões demais: o anti-padrão da engenharia excessiva</h2>
<p>Existe nome para o exagero: <em>patternitis</em>, ou superengenharia. Criar interface, fábrica e singleton para um script de 40 linhas é imaturidade. Antes de aplicar um padrão, pergunte: (1) o problema existe hoje ou estou adivinhando o futuro (YAGNI)? (2) função, dicionário ou composição resolvem? (3) a regra vai variar em direções diferentes?</p>
<ul>
<li>Regras intercambiáveis → <strong>Strategy</strong>; criação complexa → <strong>Factory</strong>.</li>
<li>Integrar SDK incompatível → <strong>Adapter</strong>; muitas etapas em sequência → <strong>Facade</strong>.</li>
<li>Eventos → <strong>Observer</strong>; log, cache e tempo → <strong>Decorator</strong>.</li>
<li>Estado global único → módulo ou injeção de dependência; evite Singleton mágico.</li>
</ul>
<p>Ponte com a próxima aula: todo padrão deve ser testável. Receber o notificador, o gateway ou a estratégia como parâmetro permite trocar a dependência real por um dublê — exatamente o que você fará com mocks e <code>pytest</code> na Aula 26.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Implemente um Strategy de desconto (sem desconto, 10% prata, 20% ouro) com dicionário e <code>aplicar_desconto(valor, nivel)</code>, que rejeita nível desconhecido com <code>ValueError</code>.</li>
<li>Crie a Factory <code>criar_backend(nome)</code> com <code>MemoriaBackend</code>, <code>JsonBackend(caminho)</code> (gravando de verdade) e <code>SqliteBackend(caminho)</code>, todos com <code>salvar(dados)</code>; use os três no mesmo cliente.</li>
<li>Escreva um Adapter para <code>ImpressoraAntiga</code>, cujo <code>imprimir_texto(txt)</code> só aceita maiúsculas sem acento, expondo <code>imprimir(mensagem)</code> ao código novo.</li>
<li>Construa um Observer de estufa: <code>SensorTemperatura</code> notifica funções inscritas quando a leitura passa de 35 graus, com alerta no console e histórico em lista.</li>
<li>Implemente <code>@contar_chamadas</code>, um Decorator que conta as chamadas de cada função e imprime o total ao final, preservando o nome com <code>functools.wraps</code>.</li>
<li>Refatore o painel de dados do 3º semestre com uma Facade e registre por escrito um padrão escolhido e um recusado para o TCC, justificando pelo YAGNI.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Confundir o padrão Decorator com a sintaxe <code>@</code>: relacionados, mas não sinônimos.</li>
<li>Criar Singleton com estado global mutável e sofrer com testes que interferem entre si.</li>
<li>Usar classes abstratas em excesso quando uma função de primeira classe resolveria.</li>
<li>Colocar regra de negócio na Facade: ela orquestra, não decide regras de domínio.</li>
<li>Esquecer <code>functools.wraps</code> em decoradores e perder os metadados da função original.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 26 quando:</strong> (1) explica as três famílias de padrões; (2) implementa Strategy com funções e dicionário; (3) escreve uma Factory com validação de tipo; (4) justifica quando NÃO usar Singleton; (5) adapta uma API legada sem alterá-la; (6) reconhece Observer e Decorator em código real; (7) aplicou um padrão no próprio projeto com justificativa escrita. Na próxima aula: testes de verdade com TDD, mocks, cobertura, ruff/black e integração contínua.</div>`,

'py-26': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 235–243 de 300 · Nível: sênior · Pré-requisito: Aula 13 (exceções, unittest e pytest) e Aula 25 (injeção de dependência). <strong>Nesta aula, você vai aprender</strong> a desenvolver guiado por testes (TDD), escrever testes unitários e de integração com <code>pytest</code>, usar fixtures, parametrização e mocks, medir cobertura com critério, automatizar qualidade com <code>ruff</code>, <code>black</code> e <code>mypy</code> e rodar tudo em integração contínua. Isso importa porque código sem testes é código que ninguém tem coragem de mudar: a suíte devolve a liberdade de evoluir sem medo.</p>
<h2>Por que testar de verdade</h2>
<p>Testes automatizados não provam que não há bugs: dão três garantias — <strong>rede de segurança</strong> para refatorar, <strong>documentação executável</strong> do comportamento e <strong>feedback rápido</strong> de design. Um teste bem escrito é a melhor especificação de uma regra de negócio, porque precisa ser verdadeiro e roda a cada alteração. A pirâmide orienta a distribuição:</p>
<ul>
<li><strong>Unitário:</strong> uma função ou classe, sem rede nem banco; milissegundos; é a base.</li>
<li><strong>Integração:</strong> camadas reais conversando (serviço + banco, rota HTTP + cliente de teste); segundos.</li>
<li><strong>Ponta a ponta (E2E):</strong> a aplicação inteira simulando o usuário; minutos; use pouco.</li>
<li><strong>Bons testes:</strong> rápidos, determinísticos, independentes, legíveis e com um único motivo para falhar.</li>
</ul>
<h2>TDD: vermelho, verde, refatorar</h2>
<p>No <strong>TDD</strong> (Desenvolvimento Guiado por Testes), o teste vem antes do código. O ciclo é <em>Red → Green → Refactor</em>: escreva um teste pequeno que falha pelo motivo certo; implemente o mínimo para passar; limpe o código mantendo tudo verde; repita. O ganho é um design mais simples, porque você usa a interface antes de construí-la. Vamos construir um carrinho começando pelos testes:</p>
<pre># tests/test_carrinho.py — escrito PRIMEIRO (estado vermelho)
import pytest
from carrinho import Carrinho

def test_carrinho_novo_tem_total_zero():
    assert Carrinho().total() == 0

def test_adicionar_item_soma_ao_total():
    c = Carrinho()
    c.adicionar("livro", 30.0, quantidade=2)
    assert c.total() == 60.0

def test_valor_negativo_e_rejeitado():
    with pytest.raises(ValueError, match="negativo"):
        Carrinho().adicionar("caneta", -1.0)

@pytest.mark.parametrize("qtd,esperado", [(0, 0.0), (1, 10.0), (3, 30.0)])
def test_varias_quantidades(qtd, esperado):
    c = Carrinho()
    c.adicionar("caneta", 10.0, quantidade=qtd)
    assert c.total() == esperado</pre>
<p>Rodando <code>pytest</code>, tudo falha porque o módulo <code>carrinho</code> ainda não existe — o primeiro vermelho. A implementação mínima é:</p>
<pre># carrinho.py — implementação mínima para deixar os testes verdes
class Carrinho:
    def __init__(self) -> None:
        self.itens: list[tuple[str, float, int]] = []

    def adicionar(self, nome: str, preco: float, quantidade: int = 1) -> None:
        if preco &lt; 0 or quantidade &lt; 0:
            raise ValueError("valores negativos não são permitidos")
        self.itens.append((nome, preco, quantidade))

    def total(self) -> float:
        return sum(preco * qtd for _, preco, qtd in self.itens)</pre>
<p>Depois do verde, a refatoração pode extrair uma dataclass <code>Item</code>, rodando <code>pytest -q</code> a cada passo. Todo teste segue o arranjo <strong>AAA</strong>: <em>Arrange</em> (cenário), <em>Act</em> (ação) e <em>Assert</em> (verificação).</p>
<h2>Fixtures, isolamento e dependências temporárias</h2>
<p>Uma <strong>fixture</strong> é um recurso preparado antes do teste e destruído depois. O <code>pytest</code> injeta fixtures pelo nome dos parâmetros e cada teste recebe uma instância nova. Já o <code>monkeypatch</code>, usado no laboratório, substitui variáveis de ambiente e funções durante o teste e desfaz tudo ao final.</p>
<pre># tests/conftest.py — disponível para todos os testes da pasta
import pytest
from carrinho import Carrinho

@pytest.fixture
def carrinho_abastecido():
    c = Carrinho()
    c.adicionar("caderno", 25.0, quantidade=2)
    return c

# tests/test_carrinho.py
def test_total_da_fixture(carrinho_abastecido):
    assert carrinho_abastecido.total() == 50.0</pre>
<p>Use a fixture embutida <code>tmp_path</code> para gravar arquivos em pasta temporária exclusiva do teste, sem sujar o repositório.</p>
<h2>Mocks e dublês de teste sem se enganar</h2>
<p>Um <strong>dublê de teste</strong> substitui uma dependência real: <em>stub</em> devolve respostas programadas, <em>mock</em> registra chamadas e <em>fake</em> é uma implementação simplificada, como um banco em memória. A biblioteca padrão oferece <code>unittest.mock</code> com <code>MagicMock</code> e <code>patch</code>. Regra de ouro: <strong>simule só o que você não controla ou o que é lento e externo</strong> (SMTP, HTTP, pagamento, relógio). Se a sua regra só é testável com mock, o problema é acoplamento no design.</p>
<pre># notificador.py
import smtplib

def enviar_boas_vindas(email: str) -> str:
    with smtplib.SMTP("smtp.exemplo.com", 587) as servidor:
        servidor.sendmail("bot@exemplo.com", [email], "Bem-vindo!")
    return f"enviado para {email}"

# tests/test_notificador.py
from unittest.mock import MagicMock, patch
from notificador import enviar_boas_vindas

@patch("notificador.smtplib.SMTP")
def test_envio_de_email(mock_smtp):
    conexao = MagicMock()
    mock_smtp.return_value.__enter__.return_value = conexao

    resultado = enviar_boas_vindas("ana@exemplo.com")

    assert resultado == "enviado para ana@exemplo.com"
    conexao.sendmail.assert_called_once()</pre>
<ul>
<li><strong>Onde aplicar o <code>patch</code>:</strong> no caminho onde o objeto é usado (<code>notificador.smtplib.SMTP</code>), não onde foi definido. É o erro nº 1 de quem começa com mocks.</li>
<li><strong>Verifique comportamento, não implementação:</strong> afirme sobre o resultado e chamadas relevantes; testar detalhes internos quebra a suíte a cada refatoração.</li>
<li><strong>Alternativa mais limpa:</strong> injeção de dependência (Aula 25) — receba o enviador como parâmetro e passe um dublê, sem <code>patch</code>.</li>
</ul>
<h2>Cobertura: o que o número esconde</h2>
<p><strong>Cobertura de código</strong> mede a proporção de linhas executadas pelos testes. É um farol, não uma garantia: uma linha pode rodar sem que nenhum <code>assert</code> verifique o resultado. Use cobertura de ramos e leia as linhas descobertas para achar caminhos esquecidos (erros, listas vazias, permissões). Meta razoável para o TCC: 80% em serviço e domínio, sem transformar a porcentagem em fetiche.</p>
<pre># instalação: pip install pytest pytest-cov
pytest --cov=src --cov-report=term-missing     # lista as linhas descobertas
pytest --cov=src --cov-branch --cov-report=html  # relatório em htmlcov/index.html
pytest --cov=src --cov-fail-under=80           # falha se a cobertura cair</pre>
<h2>Qualidade automática: ruff, black, mypy e pre-commit</h2>
<p>Ferramentas de qualidade tiram a discussão de estilo do code review. O <code>ruff</code> é um linter e formatador rápido que aponta imports fora de ordem, variáveis não usadas e bugs comuns; o <code>black</code> formata com estilo único; o <code>mypy</code> verifica os <em>type hints</em> estaticamente. Todos se configuram no <code>pyproject.toml</code> e rodam no <strong>pre-commit</strong> antes de cada commit.</p>
<pre># pyproject.toml (trecho)
[tool.ruff]
line-length = 100
[tool.ruff.lint]
select = ["E", "F", "I", "UP", "B", "SIM"]

[tool.pytest.ini_options]
testpaths = ["tests"]
addopts = "-q --cov=src --cov-report=term-missing"

[tool.mypy]
python_version = "3.12"
strict = true

# comandos:
ruff check . --fix    # linter (corrige o que for seguro)
ruff format .         # formata (ou: black .)
mypy src              # tipos
pytest                # testes com cobertura</pre>
<h2>Integração contínua: o porteiro automático do repositório</h2>
<p><strong>Integração contínua</strong> (CI) é rodar lint, tipos e testes a cada <em>push</em> e a cada <em>pull request</em>, em um servidor limpo; se algo falha, o merge é bloqueado. No GitHub isso é um arquivo YAML em <code>.github/workflows/ci.yml</code>:</p>
<pre>name: Qualidade e Testes
on: [push, pull_request]

jobs:
  testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Instalar dependências
        run: pip install -e ".[dev]"
      - name: Lint e formatação
        run: |
          ruff check .
          ruff format --check .
      - name: Tipos
        run: mypy src
      - name: Testes com cobertura
        run: pytest --cov=src --cov-fail-under=80</pre>
<p>Para funcionar, o projeto precisa de um <code>pyproject.toml</code> com o extra <code>[dev]</code> listando <code>pytest</code>, <code>pytest-cov</code>, <code>ruff</code> e <code>mypy</code> (Aula 30 aprofunda o empacotamento). Proteja a branch <code>main</code> exigindo o check verde e nunca grave segredos no repositório.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie o projeto <code>loja_tdd</code> no ciclo vermelho-verde-refatorar para três regras: cupom de 10% acima de R$ 100, frete grátis acima de R$ 150 e estoque que não fica negativo; um commit por fase.</li>
<li>Escreva testes com <code>parametrize</code> para <code>validar_cpf(cpf)</code>, que aceita só 11 dígitos e rejeita sequências repetidas como <code>11111111111</code>.</li>
<li>Use <code>monkeypatch</code> para testar uma função que lê <code>DATABASE_URL</code> e lança <code>RuntimeError</code> quando ela não existe; use <code>tmp_path</code> para testar a gravação de um relatório.</li>
<li>Mocke com <code>patch</code> uma função que busca um CEP via HTTP (sucesso, 404 e timeout); depois refaça injetando a função de busca como parâmetro e compare.</li>
<li>Rode <code>pytest --cov</code> no projeto do 3º semestre ou no TCC, escolha três linhas descobertas, escreva testes para elas e registre a cobertura antes e depois.</li>
<li>Configure <code>ruff</code>, <code>mypy</code> e <code>pytest</code> no <code>pyproject.toml</code>, zere os avisos e publique o CI no GitHub; abra um pull request com um teste que falha de propósito e veja o bloqueio.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Fazer <code>patch("smtplib.SMTP")</code> em vez de <code>patch("notificador.smtplib.SMTP")</code>: o teste acaba usando a rede de verdade.</li>
<li>Testes que dependem da ordem de execução ou de estado global; cada um monta o próprio cenário.</li>
<li>Buscar 100% de cobertura com testes sem <code>assert</code>: cobertura alta não significa confiança.</li>
<li>Escrever todos os testes só no final: sem o ciclo vermelho-verde, você perde o ganho de design do TDD.</li>
<li>Deixar o CI vermelho “para resolver depois”; pipeline que falha sempre deixa de ser levado a sério.</li>
<li>Subir <code>.env</code> ou tokens para o repositório: mesmo apagados depois, ficam no histórico do Git.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 27 quando:</strong> (1) aplica o ciclo Red-Green-Refactor sem consultar; (2) organiza a suíte com fixtures e <code>parametrize</code>; (3) simula dependências externas sem tocar na rede; (4) interpreta o relatório <code>term-missing</code>; (5) roda <code>ruff</code>, <code>ruff format</code> e <code>mypy</code> sem avisos; (6) tem CI verde no GitHub. Na próxima aula: Django e Flask — desenvolvimento web full-stack com rotas, ORM, templates e autenticação.</div>`,

'py-27': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 244–253 de 300 · Nível: sênior · Pré-requisito: Aula 21 (SQL), Aula 22 (HTTP, REST e FastAPI) e Aulas 25–26 (padrões e testes). <strong>Nesta aula, você vai aprender</strong> a construir aplicações web completas com os dois frameworks mais usados do Python: Flask (micro, flexível) e Django (completo, com ORM, admin e autenticação prontos), passando por rotas, templates, ORM, migrações, formulários, autenticação e segurança. Isso importa porque a maior parte das vagas de Python no Brasil é para web e backend, e saber escolher e defender o framework — entendendo o que acontece por baixo de cada requisição — separa quem monta tutoriais de quem coloca sistemas em produção.</p>
<h2>Do pedido HTTP à resposta: o que Flask e Django têm em comum</h2>
<p>Nos dois, o cliente envia uma requisição HTTP e o framework a encaminha para uma função que devolve uma resposta (HTML ou JSON). O padrão é o da Aula 22: <strong>rota → visão → modelo → template</strong>. A diferença está no quanto cada framework traz pronto:</p>
<ul>
<li><strong>Flask:</strong> micro-framework — rotas, templates Jinja2 e sessão; você escolhe ORM, autenticação e estrutura. Ideal para APIs pequenas, protótipos e para entender cada peça.</li>
<li><strong>Django:</strong> “baterias inclusas” — ORM, migrações, admin, autenticação, formulários e proteção CSRF integrados. Ideal para sistemas com muitos cadastros e regras de negócio.</li>
<li><strong>FastAPI (Aula 22):</strong> foco em APIs assíncronas com validação por type hints e documentação OpenAPI automática.</li>
</ul>
<h2>Flask na prática: rotas, templates e CRUD com SQLAlchemy</h2>
<p>Instale com <code>pip install flask flask-sqlalchemy</code>. No exemplo de lista de tarefas com SQLite, repare em três detalhes: a rota dinâmica usa <code>&lt;int:tarefa_id&gt;</code>, o formulário envia <code>POST</code> e o redirecionamento após gravar evita reenvio ao atualizar a página (padrão PRG).</p>
<pre># app.py — Flask + SQLAlchemy (pip install flask flask-sqlalchemy)
from flask import Flask, flash, redirect, render_template, request, url_for
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config["SECRET_KEY"] = "troque-esta-chave-em-producao"
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///tarefas.db"
db = SQLAlchemy(app)

class Tarefa(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(120), nullable=False)
    feita = db.Column(db.Boolean, default=False)

@app.get("/")
def listar():
    tarefas = db.session.execute(db.select(Tarefa).order_by(Tarefa.id)).scalars().all()
    return render_template("lista.html", tarefas=tarefas)

@app.post("/adicionar")
def adicionar():
    titulo = request.form.get("titulo", "").strip()
    if not titulo:
        flash("Informe um título")
        return redirect(url_for("listar"))
    db.session.add(Tarefa(titulo=titulo))
    db.session.commit()
    return redirect(url_for("listar"))

@app.post("/concluir/&lt;int:tarefa_id&gt;")
def concluir(tarefa_id: int):
    tarefa = db.get_or_404(Tarefa, tarefa_id)
    tarefa.feita = not tarefa.feita
    db.session.commit()
    return redirect(url_for("listar"))

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)</pre>
<p>O template Jinja2 recebe a lista em <code>tarefas</code> e escapa o conteúdo automaticamente, o que protege contra XSS:</p>
<pre>&lt;!-- templates/lista.html --&gt;
&lt;!doctype html&gt;
&lt;html lang="pt-BR"&gt;&lt;body&gt;
  &lt;h1&gt;Tarefas&lt;/h1&gt;
  {% for m in get_flashed_messages() %}&lt;p&gt;&lt;strong&gt;{{ m }}&lt;/strong&gt;&lt;/p&gt;{% endfor %}
  &lt;form method="post" action="{{ url_for('adicionar') }}"&gt;
    &lt;input name="titulo" placeholder="Nova tarefa" required&gt;
    &lt;button type="submit"&gt;Adicionar&lt;/button&gt;
  &lt;/form&gt;
  &lt;ul&gt;{% for t in tarefas %}&lt;li&gt;{{ t.titulo }} — {{ "feita" if t.feita else "pendente" }}&lt;/li&gt;{% endfor %}&lt;/ul&gt;
&lt;/body&gt;&lt;/html&gt;</pre>
<p>Em projetos maiores, use <strong>application factory</strong> (<code>create_app()</code>) e <strong>blueprints</strong>, o que permite testar com <code>app.test_client()</code> e rodar com Gunicorn. Para autenticação, nunca guarde senhas em texto puro: use <code>generate_password_hash</code> e <code>check_password_hash</code> (Werkzeug, vem com o Flask) e a <code>session</code> assinada pelo <code>SECRET_KEY</code> — ou a extensão Flask-Login.</p>
<pre>from functools import wraps
from flask import flash, redirect, request, session, url_for
from werkzeug.security import check_password_hash, generate_password_hash

def criar_usuario(email: str, senha: str) -> dict:
    return {"email": email, "senha_hash": generate_password_hash(senha)}

def autenticar(usuario: dict, senha: str) -> bool:
    return check_password_hash(usuario["senha_hash"], senha)

def login_obrigatorio(funcao):
    @wraps(funcao)
    def envoltorio(*args, **kwargs):
        if "usuario_id" not in session:
            flash("Faça login para continuar")
            return redirect(url_for("login", proximo=request.path))
        return funcao(*args, **kwargs)
    return envoltorio

u = criar_usuario("ana@exemplo.com", "SenhaForte#1")
print(autenticar(u, "SenhaForte#1"))  # True
print(autenticar(u, "errada"))        # False</pre>
<h2>Django na prática: projeto, models, views, URLs e admin</h2>
<p>Django se organiza em MVT (Model-Template-View). O ORM gera SQL a partir de classes Python, e as migrações versionam o esquema do banco:</p>
<pre># instalação: pip install "django&gt;=5.0"
django-admin startproject config .
python manage.py startapp projetos
python manage.py makemigrations   # gera migrações a partir dos models
python manage.py migrate          # aplica as migrações no banco
python manage.py createsuperuser  # cria usuário para o admin
python manage.py runserver        # desenvolvimento: http://127.0.0.1:8000</pre>
<p>As visões recebem <code>request</code> e devolvem uma resposta renderizada. O decorador <code>@login_required</code> protege rotas, e o <code>ForeignKey</code> liga cada projeto ao seu dono:</p>
<pre># projetos/models.py
from django.contrib.auth.models import User
from django.db import models

class Projeto(models.Model):
    nome = models.CharField(max_length=120)
    dono = models.ForeignKey(User, on_delete=models.CASCADE, related_name="projetos")
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-criado_em"]

    def __str__(self) -> str:
        return self.nome

# projetos/views.py
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, render
from .models import Projeto

@login_required
def lista_projetos(request):
    projetos = Projeto.objects.filter(dono=request.user).select_related("dono")
    return render(request, "projetos/lista.html", {"projetos": projetos})

@login_required
def detalhe_projeto(request, projeto_id: int):
    projeto = get_object_or_404(Projeto, pk=projeto_id, dono=request.user)
    return render(request, "projetos/detalhe.html", {"projeto": projeto})

# projetos/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("projetos/", views.lista_projetos, name="lista_projetos"),
    path("projetos/&lt;int:projeto_id&gt;/", views.detalhe_projeto, name="detalhe_projeto"),
]</pre>
<pre># projetos/forms.py — formulário validado para criar projetos
from django import forms
from .models import Projeto

class ProjetoForm(forms.ModelForm):
    class Meta:
        model = Projeto
        fields = ["nome"]</pre>
<p>No <code>config/urls.py</code>, inclua as rotas com <code>path("", include("projetos.urls"))</code>. A autenticação já vem pronta: defina <code>LOGIN_URL = "login"</code> e <code>LOGIN_REDIRECT_URL = "lista_projetos"</code> em <code>settings.py</code> e registre <code>LoginView</code> e <code>LogoutView</code> nas URLs. Em <code>admin.py</code>, <code>admin.site.register(Projeto)</code> libera um painel gratuito.</p>
<h2>Segurança e escolha do framework</h2>
<p>Os dois frameworks protegem contra SQL injection quando você usa o ORM e contra XSS quando os templates escapam variáveis automaticamente. Contra CSRF, o Django já ativa a proteção (exige <code>{% csrf_token %}</code> no formulário) e o Flask exige validação manual do token. Regras que você não pode esquecer:</p>
<ul>
<li><strong>SECRET_KEY e senhas:</strong> leia de variáveis de ambiente; nunca versione o arquivo <code>.env</code>.</li>
<li><strong>DEBUG = False</strong> e <strong>ALLOWED_HOSTS</strong> preenchido em produção: com <code>DEBUG=True</code>, o Django exibe código e configuração nas páginas de erro; use HTTPS e cookies <code>Secure</code>/<code>HttpOnly</code>.</li>
<li><strong>Senhas:</strong> sempre com hash (<code>User.objects.create_user</code> no Django; <code>generate_password_hash</code> no Flask).</li>
<li><strong>Servidor:</strong> nunca use <code>runserver</code> nem <code>app.run(debug=True)</code>; use Gunicorn ou Uvicorn atrás de Nginx (Aula 31).</li>
</ul>
<p>Como escolher? Para um painel com muitos cadastros e prazo curto, Django entrega mais em menos tempo. Para uma API enxuta ou microserviço, Flask ou FastAPI são mais diretos. Em Flask, decida ORM, autenticação e estrutura desde o primeiro dia; em Django, respeite as convenções. E <strong>escreva testes de rotas</strong>: no Flask com <code>app.test_client()</code>; no Django com <code>django.test.Client</code>.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Rode o app Flask de tarefas, adicione três tarefas, marque uma como concluída e inspecione o banco com <code>sqlite3</code>; depois crie a rota <code>POST /remover/&lt;int:tarefa_id&gt;</code>.</li>
<li>Reescreva o app Flask como application factory com um blueprint <code>tarefas</code> e crie um teste com <code>app.test_client()</code> que verifica o redirecionamento e a criação de uma tarefa.</li>
<li>Acrescente login ao app Flask: usuário com hash de senha, rotas de login e logout e o decorador <code>login_obrigatorio</code> protegendo as rotas de tarefas.</li>
<li>Crie o projeto Django <code>portfolio</code> com o app <code>projetos</code>, registre o modelo no admin, rode as migrações e cadastre dois projetos.</li>
<li>Adicione ao Django a lista de projetos com template, login obrigatório e uma view de criação com <code>ModelForm</code> validado; teste com <code>Client</code>.</li>
<li>Escreva um texto curto comparando Flask e Django para o seu TCC: qual escolher, por quê e o que você ganha e perde em cada caso.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Deixar <code>debug=True</code> ou <code>DEBUG=True</code> em produção: expõe código, configurações e o console interativo.</li>
<li>Usar <code>db.create_all()</code> como estratégia de migração em produção; no Django, use sempre <code>makemigrations</code> e <code>migrate</code>.</li>
<li>Montar SQL com f-string ou concatenação; use o ORM ou consultas parametrizadas.</li>
<li>Esquecer o <code>{% csrf_token %}</code> nos formulários POST do Django (erro 403) ou não validar o token no Flask.</li>
<li>Fazer consultas dentro de laços de template (problema N+1): use <code>select_related</code> ou <code>joinedload</code>.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 28 quando:</strong> (1) explica o ciclo requisição → rota → visão → template; (2) cria um CRUD Flask com SQLAlchemy e Jinja2; (3) cria um CRUD Django com models, migrações, views e URLs; (4) protege rotas com autenticação e hash de senha; (5) lista riscos de segurança e como evitá-los; (6) justifica a escolha entre Flask e Django. Na próxima aula: Machine Learning com scikit-learn — regressão, classificação, avaliação e ética.</div>`,

'py-28': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 254–262 de 300 · Nível: sênior · Pré-requisito: Aula 23 (NumPy, Pandas e Matplotlib) e Aula 26 (testes e avaliação). <strong>Nesta aula, você vai aprender</strong> o que é aprendizado de máquina, o fluxo completo de um projeto com <code>scikit-learn</code> (dados, separação treino/teste, pré-processamento, treino, avaliação e ajuste), como funcionam regressão e classificação, quais métricas usar em cada caso, como evitar vazamento de dados com pipelines e por que ética, viés e LGPD fazem parte do trabalho. Isso importa porque modelos são fáceis de treinar e difíceis de avaliar bem: a diferença entre um profissional e um entusiasta está em medir o que importa, desconfiar de resultados bons demais e assumir responsabilidade pelas decisões que o modelo apoia.</p>
<h2>O que é aprendizado de máquina</h2>
<p>Aprendizado de máquina é programar por exemplos: em vez de escrever regras explícitas, fornecemos dados históricos e o algoritmo descobre padrões estatísticos que generalizam para casos novos. Em <strong>aprendizado supervisionado</strong> temos pares (entrada X, resposta y): se y é contínuo (preço, temperatura), é <strong>regressão</strong>; se y é uma categoria (fraude ou não fraude), é <strong>classificação</strong>. Em <strong>não supervisionado</strong> não há y, e buscamos agrupamentos ou estrutura, como segmentar clientes com K-Means. Em <strong>aprendizado por reforço</strong>, um agente aprende por tentativa e recompensa.</p>
<ul>
<li><strong>Supervisionado:</strong> regressão linear e logística, árvores, random forest, gradient boosting, SVM, KNN.</li>
<li><strong>Não supervisionado:</strong> K-Means, DBSCAN, PCA e regras de associação.</li>
<li><strong>Overfitting:</strong> o modelo decora o treino e vai mal em dados novos; <strong>underfitting:</strong> é simples demais e vai mal em tudo.</li>
<li><strong>Generalização:</strong> o que importa é o desempenho em dados que o modelo nunca viu — daí a separação treino/teste e a validação cruzada.</li>
</ul>
<h2>Primeiro projeto: regressão com dados reais</h2>
<p>Vamos prever o preço médio de casas na Califórnia com regressão linear. O fluxo é sempre o mesmo: carregar os dados em um <code>DataFrame</code>, separar X e y, dividir treino e teste, treinar, prever e medir o erro <em>no teste</em>.</p>
<pre># pip install scikit-learn pandas
import pandas as pd
from sklearn.datasets import fetch_california_housing
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

dados = fetch_california_housing(as_frame=True)
X, y = dados.data, dados.target  # y em centenas de milhares de dólares

X_treino, X_teste, y_treino, y_teste = train_test_split(
    X, y, test_size=0.2, random_state=42
)
modelo = LinearRegression()
modelo.fit(X_treino, y_treino)
previsoes = modelo.predict(X_teste)

print("MAE:", round(mean_absolute_error(y_teste, previsoes), 3))
print("R2:", round(r2_score(y_teste, previsoes), 3))
pares = sorted(zip(dados.feature_names, modelo.coef_), key=lambda p: -abs(p[1]))
for nome, coef in pares[:3]:
    print(f"{nome}: {coef:.3f}")</pre>
<p>Métricas de regressão: <strong>MAE</strong> (erro absoluto médio, na unidade do alvo), <strong>RMSE</strong> (penaliza erros grandes) e <strong>R²</strong> (fração da variância explicada; 1 é perfeito, 0 é empate com a média). Coeficientes ajudam a interpretar, mas correlação não é causalidade: “um quarto a mais aumenta o preço em X” é associação estatística, não lei. E o modelo aprende vieses dos dados históricos — preços antigos reproduzem a desigualdade daquele período.</p>
<h2>Pipelines: pré-processamento sem vazamento de dados</h2>
<p>Dados reais têm valores ausentes, escalas diferentes e colunas categóricas. O <code>Pipeline</code> encadeia pré-processamento e modelo em um único objeto, e o <code>ColumnTransformer</code> aplica transformações diferentes por tipo de coluna. O ganho não é estético: o <em>fit</em> do <code>StandardScaler</code> e do <code>OneHotEncoder</code> acontece só no treino e é reaplicado no teste, evitando <strong>vazamento de dados</strong> (data leakage).</p>
<pre># pip install scikit-learn pandas
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

rng = np.random.default_rng(42)  # dados fictícios: idade, salario, cidade, plano
X_treino = pd.DataFrame({
    "idade": rng.integers(18, 70, 200),
    "salario": rng.normal(4500, 1500, 200).round(2),
    "cidade": rng.choice(["SP", "RJ", "BH"], 200),
    "plano": rng.choice(["basic", "premium"], 200),
})
y_treino = (X_treino["salario"] &gt; 4500).astype(int)
X_teste = X_treino.iloc[:40].copy()

numericas = ["idade", "salario"]
categoricas = ["cidade", "plano"]
preparo = ColumnTransformer([
    ("num", Pipeline([
        ("nulos", SimpleImputer(strategy="median")),
        ("escala", StandardScaler()),
    ]), numericas),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categoricas),
])
modelo = Pipeline([
    ("preparo", preparo),
    ("classificador", LogisticRegression(max_iter=1000)),
])
modelo.fit(X_treino, y_treino)
probabilidades = modelo.predict_proba(X_teste)[:, 1]
print(probabilidades.round(2)[:3])  # três primeiras probabilidades previstas</pre>
<h2>Classificação e avaliação honesta</h2>
<p>Na classificação, acurácia engana: num dataset com 95% de negativos, um modelo que sempre diz “negativo” acerta 95% e é inútil. Por isso olhamos a <strong>matriz de confusão</strong>, a <strong>precisão</strong> (dos que o modelo marcou como positivos, quantos são), o <strong>recall</strong> (dos positivos reais, quantos foram encontrados) e o <strong>F1</strong> (média harmônica dos dois). Em diagnóstico médico ou detecção de fraude, recall alto costuma valer mais; em filtros de spam, precisão alta evita bloquear mensagens legítimas. A curva ROC e a área sob ela (ROC AUC) resumem o desempenho em todos os limiares.</p>
<pre>from sklearn.datasets import load_breast_cancer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
from sklearn.model_selection import cross_val_score, train_test_split

dados = load_breast_cancer(as_frame=True)
X, y = dados.data, dados.target  # 0 = maligno, 1 = benigno
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=7
)
clf = RandomForestClassifier(n_estimators=200, random_state=7)
clf.fit(X_tr, y_tr)
pred = clf.predict(X_te)
print(confusion_matrix(y_te, pred))
print(classification_report(y_te, pred, target_names=["maligno", "benigno"]))
print("ROC AUC:", round(roc_auc_score(y_te, clf.predict_proba(X_te)[:, 1]), 3))
print("CV (5 dobras):", round(cross_val_score(clf, X, y, cv=5).mean(), 3))</pre>
<p>Note o <code>stratify=y</code>, que mantém a proporção das classes no treino e no teste, e a <code>cross_val_score</code>, que repete treino e avaliação em cinco divisões para dar uma estimativa mais estável. Na <strong>validação cruzada</strong>, cada exemplo é usado uma vez para validar e nas demais dobras para treinar. Se você ajusta hiperparâmetros olhando o teste, o teste deixa de ser uma medida honesta — use validação ou <code>GridSearchCV</code>:</p>
<pre>from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

busca = GridSearchCV(
    make_pipeline(StandardScaler(), SVC(probability=True)),
    param_grid={"svc__C": [0.1, 1, 10], "svc__kernel": ["linear", "rbf"]},
    cv=5, scoring="f1", n_jobs=-1,
)
busca.fit(X_tr, y_tr)
print(busca.best_params_, round(busca.best_score_, 3))
print("teste final:", round(busca.score(X_te, y_te), 3))</pre>
<h2>Ética, viés e LGPD: o modelo não é neutro</h2>
<p>Um modelo aprende com dados produzidos por pessoas e instituições e, por isso, herda preconceitos e desigualdades. Se um histórico de contratação favoreceu um grupo, o classificador de currículos aprende a repetir isso; se as fotos de treino de reconhecimento facial incluem poucas pessoas negras, o erro para esse grupo será maior. Avaliar justiça (fairness) significa medir desempenho e taxas de decisão por subgrupos, documentar limitações, ouvir pessoas afetadas e prever revisão humana para decisões sensíveis (crédito, saúde, emprego, justiça).</p>
<ul>
<li><strong>LGPD e privacidade:</strong> trate dados pessoais com finalidade definida, colete o mínimo, anonimize ou pseudonimize quando possível, controle acesso e registre consentimento.</li>
<li><strong>Viés e representatividade:</strong> compare taxas de aprovação e erro entre grupos; um modelo bom na média pode ser nocivo para minorias.</li>
<li><strong>Explicabilidade:</strong> prefira modelos interpretáveis (regressão logística, árvores pequenas) em decisões sensíveis e explique limitações.</li>
<li><strong>Responsabilidade:</strong> o modelo é apoio, não oráculo; mantenha trilha de auditoria, canal de contestação e um responsável pela decisão final.</li>
</ul>
<pre>import pandas as pd

# Taxa de aprovação por grupo: um teste simples de paridade demográfica
avaliacoes = pd.DataFrame({
    "grupo": ["A", "A", "A", "A", "B", "B", "B", "B"],
    "aprovado": [1, 1, 1, 0, 1, 0, 0, 0],
})
taxas = avaliacoes.groupby("grupo")["aprovado"].mean()
razao = taxas.min() / taxas.max()
print(taxas.round(2))                       # A: 0.75 | B: 0.25
print("razão de impacto:", round(razao, 2))  # 0.33 — abaixo de 0.80 acende alerta</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Reproduza o exemplo da Califórnia, troque o <code>random_state</code> e compare MAE e R²; depois substitua a regressão linear por <code>RandomForestRegressor</code> e explique a diferença.</li>
<li>No dataset do câncer de mama, reduza o limiar de decisão para 0,3 (use <code>predict_proba</code>) e mostre o que acontece com precisão e recall.</li>
<li>Monte um pipeline completo (imputação, padronização, one-hot e modelo) para um CSV com valores ausentes e uma coluna categórica, treinando com <code>RandomForestClassifier</code>.</li>
<li>Rode um <code>GridSearchCV</code> com pelo menos quatro combinações de hiperparâmetros e explique por que o modelo não deve ser escolhido pelo resultado do teste.</li>
<li>Calcule a taxa de aprovação por grupo em um dicionário de 20 registros fictícios, a razão de impacto e escreva duas medidas de mitigação.</li>
<li>Escreva a seção “Ética e limitações” de um relatório fictício: dados usados, públicos afetados, riscos, mitigação e como uma pessoa pode contestar uma decisão.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Treinar e avaliar nos mesmos dados: você mede memória, não generalização.</li>
<li>Fazer <code>fit</code> do scaler ou do encoder em todo o dataset antes do split: vazamento de dados.</li>
<li>Usar acurácia em classes desbalanceadas e declarar vitória.</li>
<li>Ajustar hiperparâmetros no conjunto de teste até ele “melhorar”.</li>
<li>Confundir correlação com causalidade ao interpretar coeficientes ou importâncias.</li>
<li>Ignorar de onde vêm os dados e qual o impacto do modelo sobre pessoas reais.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 29 quando:</strong> (1) diferencia regressão, classificação e agrupamento; (2) monta um fluxo treino/teste com <code>train_test_split</code> estratificado; (3) escolhe MAE, RMSE, R², precisão, recall, F1 ou ROC AUC conforme o problema; (4) usa <code>Pipeline</code> e <code>ColumnTransformer</code> sem vazamento; (5) aplica validação cruzada e <code>GridSearchCV</code>; (6) avalia viés e riscos à luz da LGPD. Na próxima aula: Deep Learning e IA moderna com PyTorch, NLP, LLMs e APIs de IA.</div>`,

'py-29': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 263–271 de 300 · Nível: sênior · Pré-requisito: Aula 28 (scikit-learn, métricas e ética) e Aula 23 (NumPy). <strong>Nesta aula, você vai aprender</strong> como uma rede neural aprende (neurônio, ativação, função de perda, gradiente e retropropagação), como treinar modelos com PyTorch, o que são representações vetoriais e NLP, como funcionam os grandes modelos de linguagem (LLMs), como consumir APIs de IA com segurança e responsabilidade e como aplicar conceitos de RAG e embeddings em projetos próprios. Isso importa porque a IA deixou de ser laboratório e virou infraestrutura: quem entende o que há por baixo — e o que pode dar errado — usa modelos como ferramenta; quem só copia chamadas de API vira refém deles.</p>
<h2>Do neurônio ao gradiente: como uma rede aprende</h2>
<p>Um neurônio artificial recebe números, multiplica cada um por um <strong>peso</strong>, soma tudo, adiciona o <strong>viés</strong> e passa o resultado por uma <strong>função de ativação</strong> não linear (ReLU, sigmoide, tangente hiperbólica). Empilhando camadas de neurônios temos um <strong>perceptron multicamadas</strong> (MLP), capaz de aproximar funções não lineares. O aprendizado acontece em quatro passos repetidos: (1) <strong>forward</strong> — a rede calcula uma previsão; (2) a <strong>função de perda</strong> mede o erro; (3) o <strong>backpropagation</strong> calcula, pela regra da cadeia, quanto cada peso contribuiu para o erro; (4) o <strong>otimizador</strong> (SGD, Adam) ajusta os pesos na direção que reduz a perda. O PyTorch faz isso com <em>autograd</em>: você escreve a conta em tensores e ele monta o grafo de derivadas automaticamente.</p>
<pre># pip install torch
import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]], requires_grad=True)
y = (x ** 2).sum()
y.backward()
print(x.grad)   # tensor([[2., 4.], [6., 8.]]) — derivada de x^2 é 2x
print("GPU disponível:", torch.cuda.is_available())</pre>
<h2>PyTorch na prática: treinando uma MLP</h2>
<p>Vamos resolver o problema das duas luas (<code>make_moons</code>), impossível de separar com uma reta. O código cobre o ciclo completo: dados, tensores, modelo, perda, otimizador, épocas, lotes embaralhados e avaliação.</p>
<pre>import torch
from torch import nn
from torch.utils.data import DataLoader, TensorDataset
from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X, y = make_moons(n_samples=1000, noise=0.2, random_state=42)
X = StandardScaler().fit_transform(X)
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42
)
X_tr = torch.tensor(X_tr, dtype=torch.float32)
y_tr = torch.tensor(y_tr, dtype=torch.long)
X_te = torch.tensor(X_te, dtype=torch.float32)
y_te = torch.tensor(y_te, dtype=torch.long)

modelo = nn.Sequential(
    nn.Linear(2, 32), nn.ReLU(),
    nn.Linear(32, 32), nn.ReLU(),
    nn.Linear(32, 2),
)
otimizador = torch.optim.Adam(modelo.parameters(), lr=0.01)
perda = nn.CrossEntropyLoss()
carregador = DataLoader(TensorDataset(X_tr, y_tr), batch_size=32, shuffle=True)

for epoca in range(50):
    modelo.train()
    for xb, yb in carregador:
        otimizador.zero_grad()
        saida = modelo(xb)
        erro = perda(saida, yb)
        erro.backward()
        otimizador.step()

modelo.eval()
with torch.no_grad():
    acertos = (modelo(X_te).argmax(dim=1) == y_te).float().mean()
print(f"acurácia no teste: {acertos:.3f}")</pre>
<p>Pontos que separam quem sabe de quem só copiou: <code>zero_grad()</code> zera os gradientes acumulados a cada lote; <code>CrossEntropyLoss</code> espera logits e alvos inteiros (<code>long</code>); <code>modelo.eval()</code> e <code>torch.no_grad()</code> desligam o grafo na avaliação. Acompanhe também a perda em um conjunto de validação: se o treino cai e a validação sobe, há overfitting — pare antes (early stopping) ou regularize. Redes maiores não são automaticamente melhores: com 1.000 exemplos, uma MLP pequena basta. Para imagens, use CNNs; para sequências, Transformers.</p>
<h2>De palavras a significado: NLP e embeddings</h2>
<p>Processamento de linguagem natural (NLP) evoluiu em camadas. A abordagem clássica transforma o texto em vetores de contagem (bag-of-words, TF-IDF) para alimentar regressão logística ou Naive Bayes — ainda uma linha de base forte. Depois vieram os <strong>embeddings</strong>: cada palavra ou frase vira um vetor denso em que proximidade geométrica significa proximidade de sentido. Redes recorrentes (RNN, LSTM) processavam sequências palavra a palavra, mas perdiam contexto em textos longos; os <strong>Transformers</strong> (“Attention Is All You Need”, 2017) substituíram a recorrência por <strong>atenção</strong>, que olha todas as posições ao mesmo tempo e paraleliza o treino em GPUs. É a arquitetura de BERT, GPT e de quase toda a IA generativa atual.</p>
<pre># pip install sentence-transformers  (na primeira execução baixa um modelo pequeno)
from sentence_transformers import SentenceTransformer, util

modelo = SentenceTransformer("all-MiniLM-L6-v2")
frases = [
    "como criar um ambiente virtual",
    "configurar venv no python",
    "receita de bolo de cenoura",
]
vetores = modelo.encode(frases, normalize_embeddings=True)
print(round(float(util.cos_sim(vetores[0], vetores[1])), 3))  # alto, cerca de 0.7
print(round(float(util.cos_sim(vetores[0], vetores[2])), 3))  # baixo, perto de 0.1</pre>
<p>Com vetores normalizados, a similaridade de cosseno (produto escalar) mede o quanto duas frases tratam do mesmo assunto. Isso viabiliza busca semântica, recomendação, agrupamento de documentos e a etapa de recuperação do RAG. Em projetos reais de NLP, comece com TF-IDF + regressão logística para ter uma linha de base honesta antes de partir para um Transformer — e sempre avalie com dados que o modelo não viu.</p>
<h2>LLMs e APIs de IA: usando modelos com responsabilidade</h2>
<p>Um <strong>grande modelo de linguagem</strong> (LLM) é uma rede Transformer gigante treinada para prever o próximo token de uma sequência; em escala, aprende gramática, fatos e padrões de raciocínio, e modelos de conversa passam ainda por ajuste de instruções e alinhamento. Para usar um LLM você não treina nada: chama uma <strong>API</strong> (OpenAI, Anthropic, Google e outras) ou roda um modelo aberto localmente (Ollama, llama.cpp). Conceitos essenciais: <strong>tokens</strong> (medem custo e limite), <strong>janela de contexto</strong> (quanto cabe no prompt), <strong>temperatura</strong> (0 é mais determinístico; valores altos variam mais) e <strong>prompt de sistema</strong> (instruções permanentes de papel e formato).</p>
<pre># pip install openai  |  defina OPENAI_API_KEY no ambiente (nunca no código!)
import os
from openai import OpenAI

cliente = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
resposta = cliente.chat.completions.create(
    model="gpt-4o-mini",
    temperature=0.2,
    messages=[
        {"role": "system", "content": "Você é um tutor de Python objetivo."},
        {"role": "user", "content": "Explique list comprehension em duas frases."},
    ],
)
print(resposta.choices[0].message.content)
print("tokens usados:", resposta.usage.total_tokens)</pre>
<p>Quando o prompt sozinho não basta, duas técnicas dominam o mercado. O <strong>RAG</strong> (geração aumentada por recuperação) busca trechos relevantes em uma base própria com embeddings e os injeta no contexto, reduzindo alucinações e permitindo citar fontes. O <strong>fine-tuning</strong> (muitas vezes com LoRA) especializa o modelo em formato ou estilo, mas exige dados rotulados e custa mais — tente prompt + RAG primeiro.</p>
<pre>def buscar(pergunta: str, base: list[str], modelo, k: int = 2) -> list[str]:
    v_pergunta = modelo.encode(pergunta, normalize_embeddings=True)
    v_base = modelo.encode(base, normalize_embeddings=True)
    notas = (v_base @ v_pergunta).argsort()[::-1][:k]
    return [base[i] for i in notas]

# usando o modelo e a lista "frases" do exemplo anterior:
print(buscar("como isolar dependências?", frases, modelo))
# Em um RAG real: monte o prompt com os trechos recuperados e exija citar a fonte.</pre>
<h2>Ética e responsabilidade em IA</h2>
<p>Modelos de linguagem <strong>alucinam</strong>: produzem textos fluentes e falsos com a mesma confiança dos verdadeiros. Podem repetir vieses, ser manipulados por <em>prompt injection</em> (instruções maliciosas escondidas em páginas ou documentos) e expor dados sensíveis. Na LGPD, enviar dados pessoais de terceiros a uma API estrangeira sem base legal e contrato é problema jurídico, não detalhe técnico; e usar IA sem declarar em trabalho acadêmico é violação de integridade.</p>
<ul>
<li><strong>Nunca</strong> coloque chaves de API no código, no front-end ou no repositório; use variáveis de ambiente e limites de gasto.</li>
<li>Não envie dados pessoais, senhas, prontuários ou segredos comerciais a APIs sem contrato e base legal; avalie modelos locais.</li>
<li>Verifique fatos e números em fontes primárias; trate a resposta como rascunho, não como verdade.</li>
<li>Documente no seu projeto onde a IA é usada, quais dados entram, quais riscos existem e quem revisa as saídas.</li>
</ul>
<h2>Laboratório da aula</h2>
<ol>
<li>Calcule à mão o gradiente de <code>y = (x ** 2).sum()</code> para a matriz do exemplo e compare com <code>x.grad</code>; mude a expressão para <code>(x ** 3).sum()</code> e confira de novo.</li>
<li>Treine a MLP variando neurônios (8, 32, 128) e épocas (10, 50, 300); registre acurácia de treino e teste e identifique quando aparece overfitting.</li>
<li>Resolva o mesmo problema com <code>MLPClassifier</code> do scikit-learn e compare acurácia, tempo e esforço de código.</li>
<li>Gere embeddings para oito frases sobre o tema do seu TCC, calcule a matriz de similaridade de cosseno e liste os três pares mais parecidos.</li>
<li>Construa um mini RAG sobre suas anotações: <code>buscar</code>, prompt com os trechos e três perguntas; verifique se cada resposta é sustentada pela fonte.</li>
<li>Chame uma API de LLM (ou um modelo local via Ollama) pedindo a saída em JSON com <code>temperature=0</code> e <code>temperature=1</code>. Depois escreva uma política de uso de IA para o seu TCC: o que pode, o que não pode e como declarar o uso.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Achar que mais neurônios e mais épocas sempre melhoram: sem validação, você só aumenta o overfitting.</li>
<li>Esquecer <code>optimizer.zero_grad()</code>, ou avaliar com o modelo em modo de treino e com grafo ativo.</li>
<li>Passar alvos <code>float</code> para <code>CrossEntropyLoss</code> ou usar MSE em classificação com logits.</li>
<li>Versionar a chave da API ou colocá-la em código de front-end: ela será encontrada e abusada.</li>
<li>Repassar respostas do LLM sem verificar e enviar dados pessoais de usuários para APIs externas sem contrato.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 30 quando:</strong> (1) explica forward, perda, backpropagation e otimizador; (2) treina uma MLP em PyTorch com DataLoader, <code>zero_grad</code> e avaliação correta; (3) explica embeddings, similaridade de cosseno, RNN, atenção e Transformer; (4) usa uma API de LLM com variável de ambiente, temperatura e limite de custo; (5) descreve RAG e quando preferi-lo ao fine-tuning; (6) lista riscos éticos e legais e como mitigá-los. Na próxima aula: performance, segurança e empacotamento — profiling, PyInstaller, build e publicação no PyPI.</div>`,

'py-30': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 272–281 de 300 · Nível: sênior · Pré-requisito: Aula 12 (módulos, pacotes e venv), Aula 19 (tipagem e arquitetura) e Aula 26 (testes e CI). <strong>Nesta aula, você vai aprender</strong> a medir e otimizar desempenho com <code>timeit</code>, <code>cProfile</code> e cache, a proteger aplicações (segredos, senhas, SQL injection, <code>pickle</code>, dependências vulneráveis), a empacotar um projeto no formato <code>src</code> com <code>pyproject.toml</code>, gerar distribuições e publicar no PyPI e no TestPyPI, e a transformar seu programa em executável com PyInstaller. Isso importa porque escrever código que funciona no seu computador é metade do caminho: a outra metade é ele ser rápido onde precisa, seguro contra ataques reais e instalável por qualquer pessoa — inclusive por um recrutador.</p>
<h2>Otimizar sem medir é chute: profiling</h2>
<p>Donald Knuth escreveu que “otimização prematura é a raiz de todo o mal”. A regra prática: primeiro faça funcionar, tenha testes, meça, encontre o gargalo real e só então otimize — de preferência com um teste que comprove o ganho. <code>timeit</code> mede trechos pequenos com repetição; <code>cProfile</code> mostra onde o programa passa o tempo; <code>tracemalloc</code> investiga consumo de memória. Na maioria dos projetos Python, os campeões de ganho são escolhas de algoritmo e estrutura de dados (O(n) dentro de O(n) vira O(n²)), uso de estruturas corretas (<code>set</code>/<code>dict</code> para busca, <code>deque</code> para filas, geradores para não materializar listas), funções nativas (escritas em C), cache e, em cálculo numérico, vetorização com NumPy.</p>
<pre>import cProfile
import pstats
from io import StringIO

def soma_quadrados(n: int) -> int:
    total = 0
    for i in range(n):
        total += i * i
    return total

perfil = cProfile.Profile()
perfil.enable()
soma_quadrados(300_000)
perfil.disable()

fluxo = StringIO()
pstats.Stats(perfil, stream=fluxo).sort_stats("cumtime").print_stats(5)
print(fluxo.getvalue())</pre>
<p>Compare implementações com <code>timeit</code> várias vezes antes de concluir — ruído térmico e outros processos mudam o resultado. E use <code>functools.lru_cache</code> quando a função é pura (mesma entrada, mesma saída) e cara:</p>
<pre>import timeit
from functools import lru_cache

def loop(n: int) -> int:
    total = 0
    for i in range(n):
        total += i * i
    return total

t1 = timeit.timeit("loop(200_000)", globals=globals(), number=5)
t2 = timeit.timeit("sum(i * i for i in range(200_000))", number=5)
print(f"laço explícito: {t1:.4f}s | sum com generator: {t2:.4f}s")

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(100))  # instantâneo; sem cache, a versão recursiva seria inviável</pre>
<h2>Segurança em Python: segredos, entradas e dependências</h2>
<p>Aplicações reais são atacadas todos os dias por varreduras automáticas. A boa notícia é que a maior parte das falhas vem de um punhado de erros conhecidos. <strong>Segredos</strong> nunca ficam no código: vão para variáveis de ambiente ou para um gerenciador de segredos, e o arquivo <code>.env</code> entra no <code>.gitignore</code>. <strong>Senhas</strong> são guardadas com algoritmo lento e sal (scrypt, bcrypt ou argon2), nunca com MD5, SHA-1 ou <code>hash()</code>. <strong>Entradas externas</strong> (formulários, URLs, arquivos, respostas de APIs) são sempre validadas antes de uso. <strong>SQL</strong> usa consultas parametrizadas — nunca concatenação. E <strong>pickle</strong> jamais deve desserializar dados de terceiros: ele pode executar código arbitrário; para dados externos use JSON.</p>
<pre># pip install python-dotenv  |  from dotenv import load_dotenv; load_dotenv()
import os

TOKEN = os.environ.get("API_TOKEN")
if not TOKEN:
    raise SystemExit("Defina API_TOKEN no .env (que fica no .gitignore, nunca no código)")</pre>
<pre>import hashlib
import hmac
import secrets

def gerar_hash(senha: str) -> bytes:
    sal = secrets.token_bytes(16)
    return sal + hashlib.scrypt(senha.encode("utf-8"), salt=sal, n=2**14, r=8, p=1)

def conferir(senha: str, guardado: bytes) -> bool:
    sal, hash_salvo = guardado[:16], guardado[16:]
    novo = hashlib.scrypt(senha.encode("utf-8"), salt=sal, n=2**14, r=8, p=1)
    return hmac.compare_digest(novo, hash_salvo)

guardado = gerar_hash("SenhaForte#2026")
print(conferir("SenhaForte#2026", guardado))  # True
print(conferir("senhaerrada", guardado))      # False</pre>
<p>Repare no <code>hmac.compare_digest</code>: comparar hashes com <code>==</code> em tempo variável pode abrir brechas de temporização. Outras armadilhas clássicas: <code>eval()</code> em texto do usuário, <code>subprocess.run(..., shell=True)</code> com entrada não confiável, caminhos montados com <code>../</code> (path traversal) e logs que gravam senhas ou tokens. Ferramentas ajudam a auditar: <code>bandit</code> analisa seu código em busca de padrões inseguros e <code>pip-audit</code> verifica vulnerabilidades conhecidas nas dependências instaladas.</p>
<pre># ERRADO: concatenação permite SQL injection
# cursor.execute("SELECT id FROM usuarios WHERE email = '" + email + "'")

# CERTO: consulta parametrizada — o banco trata o valor como dado, não como SQL
cursor.execute("SELECT id, email FROM usuarios WHERE email = ?", (email,))

# NUNCA use pickle.loads() em dados de terceiros; para dados externos, prefira json.loads().

# Auditoria no terminal:
# pip install bandit pip-audit
# bandit -r src
# pip-audit</pre>
<h2>Empacotando seu projeto: do src ao PyPI</h2>
<p>Um projeto instalável tem uma estrutura previsível: o código em <code>src/meu_pacote/</code>, os testes em <code>tests/</code>, <code>README.md</code>, <code>LICENSE</code> e um <code>pyproject.toml</code> que declara build, metadados, dependências e scripts de linha de comando. A partir daí, <code>python -m build</code> gera dois arquivos em <code>dist/</code>: o <strong>sdist</strong> (código-fonte, <code>.tar.gz</code>) e a <strong>wheel</strong> (<code>.whl</code>, pacote pronto para instalar). <code>twine</code> valida e envia. Use o TestPyPI primeiro, com nome único (ex.: <code>seunome-estudos-py</code>), porque nomes no PyPI são globais e permanentes, e siga versionamento semântico (<code>MAIOR.MENOR.CORREÇÃO</code>).</p>
<pre># pyproject.toml — exemplo com hatchling
[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[project]
name = "seunome-estudos-py"
version = "0.1.0"
description = "Utilitários de estudo do curso Python do Zero à Faculdade"
readme = "README.md"
requires-python = "&gt;=3.10"
license = { text = "MIT" }
authors = [{ name = "Seu Nome", email = "voce@exemplo.com" }]
dependencies = ["requests&gt;=2.31"]

[project.optional-dependencies]
dev = ["pytest", "pytest-cov", "ruff", "mypy", "build", "twine"]

[project.scripts]
meu-app = "meu_pacote.cli:main"</pre>
<pre># estrutura: src/meu_pacote/__init__.py, src/meu_pacote/cli.py, tests/, README.md, LICENSE
python -m venv .venv
.venv/Scripts/activate            # Linux/macOS: source .venv/bin/activate
pip install -U pip build twine
python -m build                   # gera dist/ (sdist .tar.gz + wheel .whl)
twine check dist/*                # valida README e metadados
twine upload --repository testpypi dist/*   # publique primeiro no TestPyPI
twine upload dist/*               # publicação oficial no PyPI
pip install seunome-estudos-py    # qualquer pessoa no mundo instala a sua versão</pre>
<h2>PyInstaller: seu programa como executável</h2>
<p>Para entregar um aplicativo a quem não tem Python instalado, o <strong>PyInstaller</strong> embala o interpretador, as bibliotecas e o seu código em um executável. É útil para ferramentas internas e scripts de desktop, mas tem limites: o executável precisa ser gerado em cada sistema operacional (não há compilação cruzada), pesa dezenas de megabytes, antivírus às vezes sinalizam falsos positivos e arquivos de dados precisam ser incluídos com <code>--add-data</code> e localizados em tempo de execução.</p>
<pre># pip install pyinstaller
pyinstaller --onefile --windowed --name MeuApp app.py
# dados extras: --add-data "dados.csv;."   (Windows)  ou  "dados.csv:."  (Linux/macOS)
# saída: dist/MeuApp.exe (Windows) ou dist/MeuApp (Linux/macOS)

# No código, para achar o arquivo de dados empacotado:
# import sys, pathlib
# base = pathlib.Path(getattr(sys, "_MEIPASS", pathlib.Path(__file__).parent))
# caminho_dados = base / "dados.csv"</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Use <code>cProfile</code> e <code>timeit</code> para comparar duas implementações de contagem de palavras em um texto de 100 mil palavras: uma com lista <code>in</code> e outra com <code>collections.Counter</code> e <code>split()</code>. Registre tempos e complexidades.</li>
<li>Aplique <code>@lru_cache</code> em uma função recursiva de Fibonacci ou de moedas (troco) e meça a diferença com e sem cache para n = 35.</li>
<li>Rode <code>bandit -r src</code> e <code>pip-audit</code> em um projeto seu; corrija os achados e anote cada correção.</li>
<li>Escreva um módulo de cadastro com senhas usando <code>hashlib.scrypt</code> e <code>hmac.compare_digest</code>, com testes para senha correta, incorreta e hashes diferentes para a mesma senha (por causa do sal).</li>
<li>Publique um pacote utilitário seu: crie <code>pyproject.toml</code>, README e licença, rode <code>python -m build</code>, <code>twine check</code> e envie ao TestPyPI; instale em um venv limpo usando <code>--index-url https://test.pypi.org/simple/</code>.</li>
<li>Transforme um script com interface de linha de comando (use <code>argparse</code> ou o console script do pacote) em executável com PyInstaller e teste em outra pasta sem Python no PATH.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Otimizar por intuição sem medir: 90% do tempo costuma estar em 10% do código que você nem imaginava.</li>
<li>Rodar <code>pip-audit</code> e <code>bandit</code> só no final; inclua-os no CI.</li>
<li>Usar <code>lru_cache</code> em função que depende de estado mutável ou de horário: respostas velhas erradas.</li>
<li>Publicar no PyPI com nome já existente, versão repetida ou README vazio; o <code>twine check</code> existe para isso.</li>
<li>Salvar <code>.env</code>, <code>dist/</code>, <code>build/</code>, <code>__pycache__</code> e o ambiente <code>.venv</code> no Git — o <code>.gitignore</code> resolve.</li>
<li>Usar <code>pickle</code> ou <code>eval</code> em arquivos baixados ou enviados por usuários.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 31 quando:</strong> (1) usa <code>timeit</code> e <code>cProfile</code> para medir antes de otimizar; (2) explica quando <code>lru_cache</code>, <code>set</code>, <code>deque</code> e geradores resolvem gargalos; (3) mantém segredos em variáveis de ambiente e senhas com hash + sal; (4) evita SQL injection, <code>pickle</code> e <code>eval</code> com dados externos; (5) roda <code>bandit</code> e <code>pip-audit</code>; (6) tem um pacote publicado no TestPyPI e um executável gerado com PyInstaller. Na próxima aula: Docker, deploy, CI/CD e cloud — colocando Python em produção.</div>`,

'py-31': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 282–290 de 300 · Nível: sênior · Pré-requisito: Aulas 26 (testes e CI), 27 (Django/Flask) e 30 (empacotamento e segurança). <strong>Nesta aula, você vai aprender</strong> o que muda quando um sistema Python sai do seu computador e vai para produção: servidores WSGI/ASGI, Docker e Docker Compose, deploy em VPS e em provedores de nuvem, pipelines de CI/CD que testam, constroem a imagem e publicam, além de observabilidade, health checks e um checklist de go-live. Isso importa porque o mercado não paga por código que só roda no seu notebook: paga por serviços disponíveis, seguros, atualizáveis e recuperáveis quando algo falha às 3 da manhã.</p>
<h2>Do desenvolvimento à produção: 12 fatores e servidor de verdade</h2>
<p>O servidor de desenvolvimento do Flask ou do Django não foi feito para a internet: é lento, não se recupera de falhas e não suporta carga real. A arquitetura mínima de produção é <strong>Nginx</strong> (proxy reverso, HTTPS, arquivos estáticos) → <strong>Gunicorn</strong> (vários processos WSGI para Flask/Django) ou <strong>Uvicorn</strong> (ASGI, para FastAPI e código assíncrono) → aplicação → banco de dados. O guia <em>Twelve-Factor App</em> resume as boas práticas: configuração em variáveis de ambiente, processos sem estado, logs na saída padrão, paridade entre ambientes, dependências declaradas, descarte rápido de processos com falha e migrações executadas como tarefa única, não no boot de cada réplica.</p>
<pre># app.py — trecho pronto para produção (Flask)
import os
from flask import Flask, jsonify

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]

@app.get("/health")
def health():
    return jsonify(status="ok"), 200

# requirements.txt: flask==3.0.3 | gunicorn==22.0.0
# produção: gunicorn --bind 0.0.0.0:8000 --workers 2 --access-logfile - app:app
# FastAPI/ASGI: uvicorn main:app --host 0.0.0.0 --port 8000 --workers 2</pre>
<p>Em produção, a configuração é lida do ambiente e validada no boot: se faltar uma variável obrigatória, o processo falha na hora — e não horas depois, no meio de uma requisição.</p>
<pre># config.py — configuração validada por ambiente (12 fatores)
import os

def exigir(nome: str) -&gt; str:
    valor = os.environ.get(nome)
    if not valor:
        raise RuntimeError(f"variável obrigatória ausente: {nome}")
    return valor

class Config:
    secret_key = exigir("SECRET_KEY")
    database_url = os.environ.get("DATABASE_URL", "sqlite:///app.db")
    debug = os.environ.get("APP_DEBUG", "0") == "1"</pre>
<h2>Docker: a mesma aplicação em qualquer máquina</h2>
<p>Uma <strong>imagem</strong> Docker é um pacote imutável com sistema base, dependências e código; um <strong>contêiner</strong> é uma instância em execução dela. O ganho é a paridade: se funciona na sua máquina e na imagem, funciona no CI, no servidor e na nuvem. Boas práticas no Dockerfile: base enxuta (<code>python:3.12-slim</code>), instalar dependências antes de copiar o código (cache de camadas), <code>--no-cache-dir</code>, usuário sem privilégios, healthcheck e <code>.dockerignore</code> deixando de fora <code>.venv</code>, <code>.git</code> e <code>.env</code>. O exemplo usa multi-stage build: instala tudo em um estágio e copia só o resultado.</p>
<pre># Dockerfile — multi-stage para imagem enxuta
FROM python:3.12-slim AS build
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt

FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY --from=build /install /usr/local
COPY app.py .
RUN useradd --create-home appuser
USER appuser
EXPOSE 8000
HEALTHCHECK CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')"
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "2", "app:app"]</pre>
<p>Com o Docker instalado, use <code>docker build -t minha-api:1.0 .</code>, <code>docker run -p 8000:8000 -e SECRET_KEY=abc minha-api:1.0</code> e <code>docker compose up --build</code>. O Docker Compose descreve vários serviços — aqui, a aplicação e um PostgreSQL — em um arquivo único, com rede própria, volume persistente e verificação de saúde antes de subir a API:</p>
<pre># docker-compose.yml
services:
  web:
    build: .
    ports:
      - "8000:8000"
    environment:
      - SECRET_KEY=dev-apenas-local
      - DATABASE_URL=postgresql://app:app@db:5432/appdb
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:16-alpine
    environment:
      - POSTGRES_USER=app
      - POSTGRES_PASSWORD=app
      - POSTGRES_DB=appdb
    volumes:
      - dados_db:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 5
volumes:
  dados_db:</pre>
<h2>CI/CD: do commit à implantação sem mão humana no meio</h2>
<p><strong>Integração contínua</strong> roda qualidade e testes a cada mudança; <strong>entrega/implantação contínua</strong> (CD) leva o artefato aprovado até produção de forma automática e repetível. O pipeline típico tem quatro estágios: testar (lint, tipos, testes) → construir (imagem Docker versionada pelo SHA do commit) → publicar (registry como GHCR ou Docker Hub) → implantar (provedor de nuvem ou servidor). Segredos ficam em <em>Secrets</em> do repositório, nunca no YAML. O workflow abaixo roda a cada push na branch <code>main</code> e só publica a imagem se os testes passarem:</p>
<pre>name: CI e Deploy
on:
  push:
    branches: [main]

jobs:
  testar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements-dev.txt
      - run: ruff check .
      - run: pytest -q

  publicar:
    needs: testar
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v5
        with:
          push: true
          tags: ghcr.io/\${{ github.repository }}:latest</pre>
<h2>Cloud, VPS e o caminho até produção</h2>
<p>Há três caminhos comuns. <strong>VPS</strong> (servidor Linux alugado): custo baixo e controle total, mas você cuida de sistema operacional, firewall, Nginx, systemd, backups e atualizações. <strong>PaaS</strong> (Render, Railway, Fly.io): conecta o repositório, define variáveis de ambiente e o deploy acontece a cada push, com HTTPS e escala sob demanda — ideal para portfólio, MVP e TCC. <strong>Nuvem gerenciada</strong> (AWS, Google Cloud, Azure): você combina App Runner/ECS/Lambda, banco gerenciado, S3 e cofre de segredos, pagando pelo uso; é o padrão corporativo. Regras para todos: HTTPS sempre, banco com backup automático, menor privilégio (IAM), configuração por ambiente e nunca <code>DEBUG=True</code>.</p>
<pre># /etc/systemd/system/minhaapi.service — sobe sozinho no boot da VPS
[Unit]
Description=Minha API Python
After=network.target

[Service]
User=appuser
WorkingDirectory=/srv/minhaapi
EnvironmentFile=/srv/minhaapi/.env
ExecStart=/srv/minhaapi/.venv/bin/gunicorn --bind 127.0.0.1:8000 app:app
Restart=always

[Install]
WantedBy=multi-user.target

# sudo systemctl daemon-reload ; sudo systemctl enable --now minhaapi
# journalctl -u minhaapi -f   (logs em tempo real)</pre>
<p>Depois do deploy, um smoke test em Python valida o serviço e faz o pipeline falhar (saída 1) se o <code>/health</code> não responder:</p>
<pre># smoke_test.py — roda no pipeline depois do deploy
import json
import sys
import urllib.request

URL = "https://minha-api.onrender.com/health"
try:
    with urllib.request.urlopen(URL, timeout=10) as resposta:
        dados = json.load(resposta)
    print("status:", resposta.status, dados)
    sys.exit(0 if dados.get("status") == "ok" else 1)
except Exception as erro:
    print("falha no smoke test:", erro)
    sys.exit(1)</pre>
<p>Observabilidade fecha o ciclo: logs em JSON, endpoint de saúde monitorado, rastreamento de erros (Sentry e similares), métricas de latência e taxa de erro (Prometheus/Grafana ou o painel do provedor) e alertas para quem está de plantão. Migrações merecem cuidado: prefira mudanças compatíveis para trás (adicionar coluna anulável, migrar dados, depois remover), rode-as como etapa única antes de trocar o tráfego e mantenha a versão anterior pronta para rollback. Estratégias <em>blue-green</em> (dois ambientes, troca de tráfego) e <em>canary</em> (liberar para uma fração dos usuários) reduzem o risco de uma versão nova derrubar todo mundo. O formatador abaixo gera esses logs em JSON:</p>
<pre># logging_json.py — logs estruturados em JSON para produção
import json
import logging

class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -&gt; str:
        return json.dumps({"nivel": record.levelname, "msg": record.getMessage()}, ensure_ascii=False)

logger = logging.getLogger("api")
handler = logging.StreamHandler()
handler.setFormatter(JsonFormatter())
logger.addHandler(handler)
logger.setLevel(logging.INFO)
logger.info("aplicação iniciada")
# saída: {"nivel": "INFO", "msg": "aplicação iniciada"}</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Dockerize o TCC: escreva <code>Dockerfile</code> multi-stage e <code>.dockerignore</code>, rode com <code>docker run</code> e suba API + PostgreSQL com <code>docker compose</code>; prove que os dados persistem após <code>restart</code>.</li>
<li>Troque o servidor de desenvolvimento por Gunicorn (ou Uvicorn) e configure o endpoint <code>/health</code>; compare a latência com <code>curl -w "%{time_total}"</code>.</li>
<li>Publique a imagem no GHCR pelo GitHub Actions usando <code>\${{ secrets.GITHUB_TOKEN }}</code> e versione a tag com o SHA do commit em vez de <code>latest</code>.</li>
<li>Faça deploy do TCC em um PaaS gratuito (Render, Railway ou Fly.io), configure variáveis de ambiente e o start, e registre a URL no README.</li>
<li>Configure um serviço systemd em uma máquina virtual Linux com <code>Restart=always</code> e logs em arquivo; simule uma queda e verifique a recuperação automática.</li>
<li>Monte o checklist de go-live do seu TCC com evidências: link do CI verde, URL HTTPS respondendo, backup configurado, alerta de erro ativo e procedimento de rollback escrito.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Rodar <code>flask run</code>, <code>runserver</code> ou <code>app.run()</code> em produção: servidor de desenvolvimento não é seguro nem escalável.</li>
<li>Copiar a pasta inteira no <code>docker build</code> antes de instalar dependências ou sem <code>.dockerignore</code>: imagem gigante, lenta e com segredos dentro.</li>
<li>Rodar o contêiner como root e embutir <code>SECRET_KEY</code> ou senhas no <code>Dockerfile</code> e no compose versionado.</li>
<li>Usar apenas <code>latest</code> em produção sem versionar a imagem: fica impossível saber o que roda e voltar atrás.</li>
<li>Rodar migrações no boot de todas as réplicas ao mesmo tempo: corrida de migração e erros intermitentes.</li>
<li>Tratar deploy como evento único: sem monitoramento, backup testado e rollback, o primeiro incidente vira crise.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 32 (e para o TCC) quando:</strong> (1) explica a diferença entre servidor de desenvolvimento e Gunicorn/Uvicorn; (2) escreve um Dockerfile multi-stage com usuário sem privilégios e healthcheck; (3) sobe API + banco com Docker Compose; (4) tem pipeline que testa, constrói e publica a imagem no GHCR; (5) fez um deploy real com HTTPS e variáveis de ambiente; (6) configura logs, healthcheck e alerta de erro; (7) aplica o checklist de go-live. Na próxima aula: Projeto Final (TCC), portfólio, entrevistas, carreira e a revisão geral dos 300 dias.</div>`,

'py-32': `<p><strong>Ficha da aula:</strong> 4º Semestre · Fim · Dias 291–300 de 300 · Nível: sênior · Pré-requisito: todas as aulas anteriores. <strong>Nesta aula, você vai aprender</strong> a planejar e executar o Projeto Final (TCC) em dez dias — tema, requisitos, arquitetura, cronograma, código e critérios de avaliação —, montar portfólio e currículo, encarar dez perguntas de entrevista e revisar os 300 dias para traçar os próximos passos de carreira. Isso importa porque o que separa quem termina um curso de quem entra no mercado é evidência: um projeto bem entregue, um repositório que se explica sozinho e segurança para falar do próprio código.</p>
<h2>Projeto Final (TCC) — Começo, Meio e Fim</h2>
<p>O TCC é uma aplicação Python completa que resolve um problema pequeno de verdade. Escolha um recorte entregável em 10 dias: 400 a 900 linhas, 25 a 50 testes, README completo e deploy público.</p>
<p><strong>Temas sugeridos</strong> (escolha UM):</p>
<ul>
<li><strong>Finanças pessoais:</strong> API FastAPI com login e limites por categoria.</li>
<li><strong>Agendamento (Django):</strong> login, admin, horários e e-mail.</li>
<li><strong>Classificador de textos:</strong> sentimentos ou spam com scikit-learn e API.</li>
<li><strong>Painel de dados:</strong> ETL com Pandas, banco local e dashboard.</li>
<li><strong>Assistente com RAG:</strong> busca semântica com citação da fonte.</li>
</ul>
<p><strong>Requisitos mínimos de aprovação:</strong></p>
<ul>
<li><strong>Funcional:</strong> três histórias de ponta a ponta, com dados persistindo.</li>
<li><strong>Código:</strong> camadas separadas, funções tipadas, sem segredos no repositório.</li>
<li><strong>Qualidade:</strong> testes verdes, cobertura ≥ 70% em serviço/domínio, <code>ruff</code>, <code>mypy</code> e CI verdes.</li>
<li><strong>Entrega:</strong> README completo, prints, link do deploy, <code>Dockerfile</code> e licença.</li>
<li><strong>Defesa:</strong> relatório (5–8 páginas), vídeo de 3 minutos e arguição.</li>
</ul>
<p><strong>Critérios de avaliação (100 pontos):</strong> funcionalidade 30; arquitetura 15; testes e CI 15; documentação e defesa 20; deploy e segurança 10; ética e evolução 10.</p>
<p><strong>Arquitetura de referência.</strong> A apresentação (API, CLI ou página) valida a entrada e chama o serviço, que aplica as regras e fala com um repositório — memória nos testes, SQLite/PostgreSQL em produção; o código fica em <code>src/meu_tcc/</code>, com <code>tests/</code>, <code>Dockerfile</code> e CI.</p>
<p><strong>Cronograma de 10 dias</strong> (291 a 300), duas a três horas por dia, repositório sempre entregável:</p>
<ol>
<li><strong>Dia 291 — Escopo:</strong> tema, histórias com aceite, repositório e README.</li>
<li><strong>Dia 292 — Esqueleto:</strong> pastas, <code>pyproject.toml</code>, configuração, modelos e banco.</li>
<li><strong>Dia 293 — Domínio:</strong> entidades, repositório em memória e SQLite, testes.</li>
<li><strong>Dia 294 — Regras:</strong> serviços, casos de uso e erros, no ciclo TDD.</li>
<li><strong>Dia 295 — Interface:</strong> rotas ou comandos, validação e autenticação.</li>
<li><strong>Dia 296 — Integração:</strong> dados de exemplo, fluxo completo, erros HTTP e logs.</li>
<li><strong>Dia 297 — Qualidade:</strong> cobertura ≥ 70%, <code>ruff</code>, <code>mypy</code> e CI.</li>
<li><strong>Dia 298 — Deploy:</strong> <code>Dockerfile</code>, imagem, PaaS com HTTPS e link no README.</li>
<li><strong>Dia 299 — Documentação:</strong> README com diagrama, relatório, vídeo e ensaio.</li>
<li><strong>Dia 300 — Entrega e defesa:</strong> versão <code>v1.0.0</code>, release, apresentação e retrospectiva.</li>
</ol>
<p><strong>Esqueleto de código.</strong> Comece pelo domínio e pelo repositório (exemplo: controle de despesas).</p>
<pre># src/meu_tcc/models.py
from dataclasses import dataclass

@dataclass(frozen=True)
class Despesa:
    descricao: str
    valor: float
    categoria: str
    def __post_init__(self) -> None:
        if self.valor &lt;= 0 or not self.descricao.strip():
            raise ValueError("valor positivo e descrição obrigatórios")</pre>
<pre># src/meu_tcc/repository.py
from .models import Despesa

class RepositorioMemoria:  # para SQLite, implemente os mesmos métodos
    def __init__(self) -> None:
        self.itens: list[Despesa] = []
    def adicionar(self, despesa: Despesa) -> int:
        self.itens.append(despesa)
        return len(self.itens)
    def total_por_categoria(self) -> dict[str, float]:
        totais: dict[str, float] = {}
        for d in self.itens:
            totais[d.categoria] = round(totais.get(d.categoria, 0.0) + d.valor, 2)
        return totais</pre>
<pre># src/meu_tcc/service.py
from .models import Despesa
from .repository import RepositorioMemoria

class ServicoDespesas:
    def __init__(self, repo: RepositorioMemoria, limite: float = 1000.0) -> None:
        self._repo = repo
        self._limite = limite
    def registrar(self, descricao: str, valor: float, categoria: str) -> int:
        despesa = Despesa(descricao.strip(), valor, categoria.strip().lower())
        return self._repo.adicionar(despesa)
    def resumo(self) -> dict:
        totais = self._repo.total_por_categoria()
        total = round(sum(totais.values()), 2)
        return {"total": total, "por_categoria": totais, "acima_do_limite": total &gt; self._limite}

servico = ServicoDespesas(RepositorioMemoria())
servico.registrar("Almoço", 32.5, "alimentacao")
print(servico.resumo())</pre>
<pre># tests/test_service.py
from meu_tcc.repository import RepositorioMemoria
from meu_tcc.service import ServicoDespesas

def test_registrar_e_resumir():
    servico = ServicoDespesas(RepositorioMemoria(), limite=100.0)
    servico.registrar("Livro", 60.0, "Educação")
    servico.registrar("Café", 50.0, "alimentacao")
    assert servico.resumo()["total"] == 110.0
    assert servico.resumo()["acima_do_limite"] is True</pre>
<h2>Portfólio e entrevistas</h2>
<p>Recrutadores olham GitHub, LinkedIn e currículo em poucos minutos. No portfólio, fixe três a cinco repositórios com README explicando o problema, como rodar, como testar e onde ver a demo, sem segredos no histórico. No currículo de uma página: contato, resumo, projetos com resultados mensuráveis (“API com 45 testes, cobertura 82%, Docker e deploy no Render”), habilidades e formação. Treine respostas em voz alta com a estrutura STAR (Situação, Tarefa, Ação, Resultado).</p>
<p><strong>Dez perguntas de entrevista Python — respostas resumidas:</strong></p>
<ol>
<li><strong>Lista, tupla, conjunto e dicionário?</strong> Lista: mutável, ordenada. Tupla: imutável, útil como chave. Conjunto: sem ordem nem duplicatas. Dicionário: chave única para valor, ambos com busca O(1).</li>
<li><strong>GIL: threads, processos ou asyncio?</strong> Um thread por vez executa bytecode: threads para I/O, multiprocessing para CPU e asyncio para muitas conexões.</li>
<li><strong>Decoradores?</strong> Função que recebe outra e devolve uma nova, adicionando comportamento sem tocar no original; usa <code>@nome</code> e <code>functools.wraps</code>.</li>
<li><strong>Gerador?</strong> Função com <code>yield</code> que entrega valores sob demanda e economiza memória em arquivos grandes e pipelines.</li>
<li><strong>Cópia rasa × profunda; argumento padrão mutável?</strong> <code>copy()</code> copia o contêiner externo; <code>deepcopy()</code>, em profundidade. Argumento padrão é avaliado uma vez: use <code>None</code> e crie a lista dentro.</li>
<li><strong><code>*args</code> e <code>**kwargs</code>?</strong> Empacotam posicionais em tupla e nomeados em dicionário; na chamada, desempacotam. Use para repassar argumentos.</li>
<li><strong>Exceções em produção?</strong> Capturo exceções específicas, registro com contexto sem dados sensíveis, crio exceções de domínio e evito <code>except:</code> pelado.</li>
<li><strong>Como garante qualidade?</strong> TDD nas regras, testes rápidos, <code>ruff</code>, <code>mypy</code>, CI que bloqueia merge com falha e cobertura de 70-80% em serviço/domínio.</li>
<li><strong>Conte um projeto e uma decisão difícil.</strong> Em STAR: contexto, restrições, alternativas (Django × Flask, SQLite × PostgreSQL), decisão, resultado e aprendizado.</li>
<li><strong>Erro só em produção: como investiga?</strong> Leio logs, vejo o que mudou no deploy, reproduzo localmente, isolo a causa, corrijo com teste do bug e registro a causa raiz.</li>
</ol>
<h2>Revisão geral dos 300 dias</h2>
<p>Você começou imprimindo “Olá, mundo” e chega aqui entregando uma aplicação testada, conteinerizada e publicada. No <strong>1º semestre</strong> (1–75): sintaxe, tipos, coleções, funções, arquivos e exceções. No <strong>2º</strong> (76–150): POO, dataclasses, venv, testes, decoradores e o sistema financeiro. No <strong>3º</strong> (151–225): algoritmos, estruturas de dados, tipagem, concorrência, SQLite, FastAPI e Pandas. No <strong>4º</strong> (226–300): padrões, TDD, web, ML, IA, segurança, empacotamento, Docker, cloud e TCC.</p>
<ul>
<li><strong>Você domina</strong> Python idiomático, tipado, legível e testado, com cada decisão explicável.</li>
<li><strong>Você domina</strong> modelar projetos em camadas, aplicar padrões e integrar serviços.</li>
<li><strong>Você domina</strong> criar APIs e aplicações web com Flask, Django e FastAPI, com autenticação e segurança.</li>
<li><strong>Você domina</strong> treinar e questionar modelos de ML e IA, empacotar bibliotecas, usar Docker e implantar com CI/CD.</li>
</ul>
<p><strong>Próximos passos de carreira.</strong> Comece como estagiário, trainee ou júnior em backend, dados ou automação; pleno e sênior vêm com autonomia, arquitetura e mentoria. Nos próximos seis meses, aprofunde uma especialização — <em>backend</em>, <em>dados</em>, <em>IA</em> ou <em>DevOps</em> — com SQL avançado, cloud, orquestração, MLOps e Kubernetes. Nos próximos 30 dias: publique um pacote no PyPI, contribua com open source, escreva dois artigos, participe de comunidades (PyCon, Django Girls) e peça revisão do seu TCC.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Escreva o escopo do TCC em uma página: problema, público, três histórias com aceite, tecnologias e exclusões.</li>
<li>Crie o repositório com <code>src/</code>, <code>pyproject.toml</code>, README, licença, <code>.gitignore</code> e CI; proteja a branch <code>main</code>.</li>
<li>Implemente uma fatia vertical (uma história) do modelo à interface, com quatro testes.</li>
<li>Rode <code>ruff check</code>, <code>mypy src</code> e <code>pytest --cov=src</code>; registre os números no README.</li>
<li>Dockerize e faça o deploy público; grave um vídeo de 3 minutos com problema, arquitetura, demo e limitações.</li>
<li>Responda as dez perguntas cronometrado e escreva a retrospectiva dos 300 dias: três forças, três lacunas e o plano para os próximos 30 dias.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Escolher escopo grande demais e entregar metade sem deploy, testes ou README.</li>
<li>Deixar o TCC para os últimos três dias: sem cronograma, a defesa vira improviso.</li>
<li>Copiar README genérico ou tutorial sem entender cada linha — a banca pergunta.</li>
<li>Esconder limitações; reconhecer o que falta e propor melhorias mostra maturidade.</li>
<li>Decorar respostas sem saber justificar decisões do próprio código.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — curso concluído quando:</strong> (1) o TCC atende aos requisitos e está publicado com link, README e CI verde; (2) você explica cada arquivo sem consultar; (3) tem portfólio, LinkedIn e currículo revisados; (4) responde as dez perguntas com exemplos próprios; (5) publicou um pacote ou contribuiu com open source; (6) tem plano de carreira para os próximos 30 dias. <strong>Parabéns — você percorreu os 300 dias, os 4 semestres e as 32 aulas do curso Python: Do Zero à Faculdade!</strong> Não há próxima aula: a próxima etapa é a sua carreira. Continue praticando, publique, colabore e ajude quem está começando.</div>`

};
