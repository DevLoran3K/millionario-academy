/* Aulas completas (deep) — Python: Do Zero à Faculdade
   DEEP_CONTENT_24 = py-9 .. py-16 (2º Semestre — Meio: POO e Python intermediário, Dias 76–150). */
const DEEP_CONTENT_24 = {

'py-9': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 76–84 de 300 · Nível: intermediário · Pré-requisito: Aulas 01–08 (funções, coleções, arquivos e exceções). <strong>Nesta aula, você vai aprender</strong> o que são classes e objetos, como definir atributos e métodos, o papel de <code>__init__</code> e de <code>self</code>, a diferença entre atributos de instância e de classe, métodos de classe e estáticos e encapsulamento na prática. Isso importa porque, a partir de agora, você para de espalhar dicionários e funções soltas e passa a modelar o problema com tipos próprios — a base de todo software que cresce sem virar um caos.</p>
<h2>Do script ao objeto</h2>
<p>No 1º semestre, a Agenda guardava contatos em dicionários. Funciona no exercício, mas nada impede <code>contato["telefone"] = "abc"</code> ou uma chave esquecida. A <strong>programação orientada a objetos (POO)</strong> agrupa <strong>estado</strong> (atributos) e <strong>comportamento</strong> (métodos) em um <strong>objeto</strong>, que passa a ser dono das próprias regras. Uma <strong>classe</strong> é o molde; um <strong>objeto</strong> ou instância é cada exemplar criado a partir dele. Vocabulário essencial: classe, instância, atributo e método — com classes em <code>PascalCase</code>.</p>
<h2>A primeira classe: __init__, self e métodos</h2>
<p>Ao chamar <code>ContaBancaria("Ana", 100)</code>, o Python cria o objeto e executa <code>__init__</code> para inicializar o estado. <code>__init__</code> não cria o objeto (isso é papel de <code>__new__</code>) nem devolve valor. Todo método de instância recebe <code>self</code>, a referência àquele objeto: <code>conta.depositar(50)</code> equivale a <code>ContaBancaria.depositar(conta, 50)</code>. Crie todos os atributos no <code>__init__</code>, para nenhum objeto nascer incompleto.</p>
<pre>class ContaBancaria:
    """Conta simples: o saldo só muda por meio de regras."""
    banco = "Millionario Bank"            # atributo de classe

    def __init__(self, titular, saldo_inicial=0.0):
        if not titular.strip():
            raise ValueError("titular não pode ser vazio")
        if saldo_inicial &lt; 0:
            raise ValueError("saldo inicial não pode ser negativo")
        self.titular = titular            # atributos de instância
        self.saldo = float(saldo_inicial)

    def depositar(self, valor):
        if valor &lt;= 0:
            raise ValueError("depósito deve ser positivo")
        self.saldo += valor

    def sacar(self, valor):
        if valor &lt;= 0 or valor &gt; self.saldo:
            raise ValueError("saque inválido")
        self.saldo -= valor

    def extrato(self):
        return f"{self.titular} — R$ {self.saldo:.2f}"


conta = ContaBancaria("Ana", 100)
conta.depositar(50)
print(conta.extrato())                    # Ana — R$ 150.00
print(conta.banco, ContaBancaria.banco)   # Millionario Bank Millionario Bank
try:
    conta.sacar(500)
except ValueError as erro:
    print("Recusado:", erro)              # Recusado: saque inválido
print(conta.__dict__)                     # {'titular': 'Ana', 'saldo': 150.0}</pre>
<p><code>conta.__dict__</code> mostra o estado daquele objeto; outra conta teria o próprio dicionário e não seria afetada. <code>banco</code> não aparece ali porque é atributo de classe, único e compartilhado. A validação no <code>__init__</code> garante a <strong>invariante</strong> da classe: não existe conta com titular vazio ou saldo negativo.</p>
<h2>Atributos de classe, @classmethod e @staticmethod</h2>
<p>Use atributo de classe para constantes, taxas padrão e contadores. O perigo são valores <strong>mutáveis</strong> (listas, dicionários): criados no corpo da classe, viram um único objeto para todas as instâncias. Estado mutável que pertence a cada objeto nasce no <code>__init__</code>. O <strong>método de classe</strong> (<code>@classmethod</code>) recebe <code>cls</code> e costuma servir de construtor alternativo; o <strong>método estático</strong> (<code>@staticmethod</code>) é um utilitário do tema da classe que não usa <code>self</code> nem <code>cls</code>.</p>
<pre>class TurmaComBug:
    alunos = []                       # uma lista para todas as turmas!

    def matricular(self, nome):
        self.alunos.append(nome)


a, b = TurmaComBug(), TurmaComBug()
a.matricular("Ana")
print(a.alunos, b.alunos)             # ['Ana'] ['Ana'] — o bug!


class Turma:
    escola = "Faculdade Python"

    def __init__(self, nome):
        self.nome = nome
        self.alunos = []              # lista própria de cada instância

    def matricular(self, nome):
        if nome in self.alunos:
            raise ValueError(f"{nome} já está matriculado")
        self.alunos.append(nome)

    @classmethod
    def noturna(cls, nome):
        return cls(f"{nome} (noturno)")   # construtor alternativo

    @staticmethod
    def nome_valido(nome):
        return bool(nome.strip()) and nome[0].isupper()


t1 = Turma("Python 101")
t2 = Turma.noturna("Python 101")
t1.matricular("Ana")
print(t1.alunos, t2.alunos)                # ['Ana'] []
print(t2.nome, Turma.nome_valido(""))      # Python 101 (noturno) False</pre>
<p>Em <code>Turma</code>, cada instância tem a própria lista; em <code>TurmaComBug</code>, as duas turmas compartilham a mesma. Prefira funções soltas no módulo a métodos estáticos desnecessários.</p>
<h2>Encapsulamento: o objeto protege suas regras</h2>
<p>Python não tem <code>private</code> como Java. O encapsulamento combina convenção e projeto: <code>atributo</code> é público, <code>_atributo</code> é protegido (uso interno) e <code>__atributo</code> sofre <em>name mangling</em>, virando <code>_Classe__atributo</code>. Não é segurança, mas comunica intenção e evita colisões em herança. O encapsulamento real está em manter o estado coerente por meio de operações que validam regras — e validar em todo método que altera o objeto, não só no <code>__init__</code>.</p>
<pre>class Cofre:
    def __init__(self, senha):
        self.__senha = str(senha)         # internamente: _Cofre__senha

    def abrir(self, tentativa):
        return str(tentativa) == self.__senha

    def trocar_senha(self, atual, nova):
        if not self.abrir(atual):
            raise PermissionError("senha atual incorreta")
        if len(str(nova)) &lt; 4:
            raise ValueError("a nova senha precisa ter ao menos 4 dígitos")
        self.__senha = str(nova)


cofre = Cofre(1234)
print(cofre.abrir(1234), cofre.abrir(9999))        # True False
cofre.trocar_senha(1234, 5678)
print(cofre.abrir(5678))                           # True
print(list(cofre.__dict__))                        # ['_Cofre__senha']
print(hasattr(cofre, "__senha"), hasattr(cofre, "_Cofre__senha"))   # False True</pre>
<p>Repare que <code>cofre.trocar_senha(1111, 4321)</code> falharia antes de alterar qualquer coisa: a regra mora no objeto. Use <code>_saldo</code>, <code>_senha</code> e similares quando o atributo tem regras; na próxima aula você verá <code>@property</code> como leitura controlada.</p>
<h2>Objetos que contêm objetos</h2>
<p>Atributos podem guardar listas e outros objetos. Um <code>Banco</code> tem várias <code>ContaBancaria</code>; alterar uma conta obtida pelo banco reflete no banco, pois ambos apontam para o mesmo objeto. Antes de codar, responda no papel: quais substantivos viram classes? Que dados guardam? Que ações executam? Que regras nunca podem ser violadas? Quem é dono de cada dado? O patrimônio total é responsabilidade do banco, que conhece todas as contas.</p>
<pre>class Banco:
    def __init__(self, nome):
        self.nome = nome
        self.contas = []

    def abrir_conta(self, titular, saldo_inicial=0.0):
        conta = ContaBancaria(titular, saldo_inicial)
        self.contas.append(conta)
        return conta

    def buscar(self, titular):
        for conta in self.contas:
            if conta.titular.lower() == titular.lower():
                return conta
        return None

    def patrimonio(self):
        total = 0.0
        for conta in self.contas:
            total += conta.saldo
        return total


banco = Banco("Millionario")
ana = banco.abrir_conta("Ana", 200)
banco.abrir_conta("Bruno")
ana.depositar(50)
print(banco.patrimonio())              # 250.0
print(banco.buscar("bruno").saldo)     # 0.0
print(banco.buscar("carla"))           # None</pre>
<p><code>buscar</code> devolve o objeto inteiro (ou <code>None</code>), e não uma cópia: quem recebe pode chamar <code>depositar</code> e alterar a conta real. Esse é o embrião de sistemas reais: <code>Banco</code> coordena, <code>ContaBancaria</code> cuida das regras da conta.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie <code>Retangulo</code> (base, altura) com <code>area()</code>, <code>perimetro()</code> e <code>eh_quadrado()</code>; dimensões menores ou iguais a zero geram <code>ValueError</code>.</li>
<li>Modele <code>Produto</code> (nome, preço, estoque) com <code>adicionar_estoque(qtd)</code> e <code>vender(qtd)</code>, sem nunca deixar o estoque negativo.</li>
<li>Acrescente à <code>Turma</code> <code>remover(nome)</code> (devolve <code>True</code>/<code>False</code>) e <code>melhor_aluno()</code> (nome do aluno de maior nota, ou <code>None</code> se vazia).</li>
<li>Explique em um comentário por que <code>alunos = []</code> no corpo da classe é um bug e prove com um código de 8 linhas que duas instâncias compartilham a lista.</li>
<li>Modele <code>Playlist</code> com objetos <code>Musica</code> (titulo, artista, duracao em segundos), métodos <code>adicionar</code>, <code>duracao_total()</code> em <code>mm:ss</code> e <code>buscar_por_artista(artista)</code>.</li>
<li>Refatore a Agenda Inteligente: troque os dicionários por uma classe <code>Contato</code> com validação de telefone e e-mail no <code>__init__</code> e método <code>para_dicionario()</code>, mantendo a gravação em arquivo funcionando.</li>
<li>Desafio: adicione <code>transferir(destino, valor)</code> a <code>Banco</code>, debitando da origem e creditando no destino só se o saque for válido; teste uma transferência válida e uma com saldo insuficiente.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Esquecer <code>self</code> nos parâmetros de um método: <code>TypeError: metodo() takes 0 positional arguments but 1 was given</code>.</li>
<li>Esquecer <code>self.</code> ao acessar um atributo dentro do método: <code>NameError</code> ou criação de variável local que some no fim da chamada.</li>
<li>Devolver valor dentro de <code>__init__</code>: <code>TypeError: __init__() should return None</code>.</li>
<li>Criar atributo só dentro de um <code>if</code> no <code>__init__</code>: alguns objetos ficam incompletos e geram <code>AttributeError</code> depois.</li>
<li>Usar lista ou dicionário como atributo de classe e ver dados vazando entre objetos.</li>
<li>Confundir classe com instância: chamar <code>ContaBancaria.depositar(50)</code> sem objeto ou comparar <code>type(conta) == "ContaBancaria"</code> em vez de <code>isinstance(conta, ContaBancaria)</code>.</li>
<li>Achar que <code>__senha</code> é segurança inviolável: é convenção de nome; dados sensíveis exigem criptografia (Aula 30).</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 10 quando:</strong> (1) explicar a diferença entre classe e objeto e entre atributo de instância e de classe; (2) escrever sem consultar uma classe com <code>__init__</code>, três métodos e validações; (3) justificar o papel de <code>self</code> e o que é name mangling; (4) distinguir <code>@classmethod</code>, <code>@staticmethod</code> e função comum; (5) modelar um problema pequeno listando classes, atributos, métodos e invariantes. Na próxima aula: herança, polimorfismo, <code>@property</code> e composição — como reutilizar e combinar classes sem duplicar código.</div>`,

'py-10': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 85–93 de 300 · Nível: intermediário · Pré-requisito: Aula 09 (classes, objetos, atributos, métodos e <code>__init__</code>). <strong>Nesta aula, você vai aprender</strong> herança e <code>super()</code>, polimorfismo e duck typing, classes abstratas com <code>abc</code>, encapsulamento com <code>@property</code> e setters e composição de objetos. Isso importa porque projetos reais têm dezenas de classes parecidas: sem reutilização você duplica código; com herança mal usada, cria hierarquias frágeis. O objetivo é escolher a ferramenta certa para cada relação entre classes.</p>
<h2>Herança: especializando uma classe existente</h2>
<p>Herança é a relação <strong>é-um</strong>: uma <code>ContaCorrente</code> é uma <code>Conta</code>, um <code>Gerente</code> é um <code>Funcionario</code>. Em <code>class ContaCorrente(Conta)</code>, a filha herda atributos e métodos da mãe e pode acrescentar membros ou <strong>sobrescrever</strong> métodos. Para reaproveitar a versão da mãe, chame <code>super()</code> — sobretudo no <code>__init__</code>. <code>isinstance(obj, Classe)</code> reconhece herança e <code>issubclass(Filha, Mãe)</code> testa a relação entre classes.</p>
<pre>class Conta:
    taxa_rendimento = 0.0

    def __init__(self, titular, saldo=0.0):
        self.titular = titular
        self._saldo = float(saldo)

    def sacar(self, valor):
        if valor &lt;= 0 or valor &gt; self._saldo:
            raise ValueError("saque inválido")
        self._saldo -= valor

    def render(self):
        self._saldo += self._saldo * self.taxa_rendimento

    def extrato(self):
        return f"{type(self).__name__} | {self.titular} | R$ {self._saldo:.2f}"


class ContaCorrente(Conta):
    taxa_rendimento = 0.005

    def __init__(self, titular, saldo=0.0, limite=500.0):
        super().__init__(titular, saldo)      # inicializa a parte Conta
        self.limite = limite

    def sacar(self, valor):                   # sobrescrita
        if valor &lt;= 0 or valor &gt; self._saldo + self.limite:
            raise ValueError("saque inválido ou limite excedido")
        self._saldo -= valor


class ContaPoupanca(Conta):
    taxa_rendimento = 0.01


contas = [ContaCorrente("Ana", 600.0), ContaPoupanca("Bruno", 1000.0)]
contas[0].sacar(300.0)
for conta in contas:
    conta.render()
    print(conta.extrato())
print(isinstance(contas[0], Conta), issubclass(ContaPoupanca, Conta))   # True True
print(ContaCorrente.__mro__)</pre>
<p>Saída: <code>ContaCorrente | Ana | R$ 301.50</code> (300 após o saque, mais 0,5% de rendimento) e <code>ContaPoupanca | Bruno | R$ 1010.00</code>. O <code>__mro__</code> mostra a ordem de resolução de métodos: <code>ContaCorrente</code>, <code>Conta</code>, <code>object</code>. Aqui <code>sacar</code> foi reescrito porque a regra mudou; se a regra fosse "a da mãe mais um acréscimo", usaríamos <code>super().sacar(valor)</code>.</p>
<h2>Polimorfismo: a mesma chamada, comportamentos diferentes</h2>
<p>Polimorfismo é tratar objetos de classes diferentes por uma interface comum: se todas as formas calculam <code>area()</code>, um laço sobre uma lista mista funciona sem <code>if</code> de tipo. Pelo <strong>duck typing</strong>, basta ter o método esperado — nem é preciso herdar de nada. Para um contrato explícito e para impedir a instanciação da classe base, usamos <code>ABC</code> e <code>@abstractmethod</code> do módulo <code>abc</code>.</p>
<pre>from abc import ABC, abstractmethod

class Forma(ABC):
    @abstractmethod
    def area(self):
        """Toda forma concreta precisa calcular sua área."""

    def descricao(self):
        return f"{type(self).__name__}: área {self.area():.2f}"


class Retangulo(Forma):
    def __init__(self, base, altura):
        if base &lt;= 0 or altura &lt;= 0:
            raise ValueError("dimensões devem ser positivas")
        self.base = base
        self.altura = altura

    def area(self):
        return self.base * self.altura


class Circulo(Forma):
    def __init__(self, raio):
        if raio &lt;= 0:
            raise ValueError("raio deve ser positivo")
        self.raio = raio

    def area(self):
        return 3.14159 * self.raio ** 2


formas = [Retangulo(4, 5), Circulo(3), Retangulo(2, 2)]
total = 0.0
for forma in formas:
    print(forma.descricao())
    total += forma.area()
print(f"Área total: {total:.2f}")
try:
    Forma()
except TypeError as erro:
    print("Forma é abstrata e não pode ser instanciada")</pre>
<p>Saída: <code>Retangulo: área 20.00</code>, <code>Circulo: área 28.27</code>, <code>Retangulo: área 4.00</code> e <code>Área total: 52.27</code>. O laço não pergunta o tipo: chama <code>descricao()</code>, que chama <code>area()</code>. Se surgir <code>Triangulo</code>, basta implementar <code>area()</code> e colocá-lo na lista — o laço não muda. Subclasse que esquece um <code>@abstractmethod</code> não pode ser instanciada: <code>TypeError</code>.</p>
<h2>Encapsulamento de verdade com @property</h2>
<p>Na Aula 09 protegemos o estado com métodos e <code>_atributo</code>. O decorador <code>@property</code> transforma um método em atributo somente leitura, e <code>@nome.setter</code> permite escrita validada: quem usa continua escrevendo <code>produto.preco = 30</code>, mas a regra sempre roda. Use propriedades para invariantes e valores calculados, não para tudo. O atributo interno precisa de outro nome (<code>_preco</code>), senão o setter chama a si mesmo e gera <code>RecursionError</code>.</p>
<pre>class Produto:
    def __init__(self, nome, preco):
        self.nome = nome
        self.preco = preco                # passa pelo setter abaixo

    @property
    def preco(self):
        return self._preco

    @preco.setter
    def preco(self, valor):
        if isinstance(valor, bool) or not isinstance(valor, (int, float)):
            raise TypeError("preço deve ser numérico")
        if valor &lt; 0:
            raise ValueError("preço não pode ser negativo")
        self._preco = round(float(valor), 2)

    @property
    def preco_com_desconto(self):
        return round(self._preco * 0.9, 2)      # somente leitura


p = Produto("Caderno", 25.5)
p.preco = 30
print(p.preco, p.preco_com_desconto)            # 30.0 27.0
try:
    p.preco = -5
except ValueError as erro:
    print("Recusado:", erro)                    # Recusado: preço não pode ser negativo
try:
    p.preco_com_desconto = 10                   # não existe setter
except AttributeError as erro:
    print("Somente leitura:", type(erro).__name__)   # Somente leitura: AttributeError</pre>
<p><code>self.preco = preco</code> no <code>__init__</code> já dispara o setter, então o objeto não nasce inválido; <code>p.preco = "caro"</code> gera <code>TypeError</code> e <code>p.preco = -5</code> mantém o valor anterior. Já <code>preco_com_desconto</code> só tem getter: atribuir gera <code>AttributeError</code>.</p>
<h2>Composição: "tem-um" em vez de "é-um"</h2>
<p>Composição é quando um objeto contém outros: um <code>Pedido</code> tem <code>ItemPedido</code>, um <code>Computador</code> tem <code>Processador</code> e <code>Memoria</code>. É mais flexível que herança porque não amarra a classe a uma hierarquia, permite trocar a peça interna e testar cada parte isoladamente. Regra prática: herança quando a relação é-um é verdadeira e a filha substitui a mãe sem surpresas; composição quando um objeto usa ou contém outro. Na dúvida, prefira composição.</p>
<pre>class ItemPedido:
    def __init__(self, produto, quantidade, preco_unitario):
        if quantidade &lt;= 0:
            raise ValueError("quantidade deve ser positiva")
        self.produto = produto
        self.quantidade = quantidade
        self.preco_unitario = preco_unitario

    def subtotal(self):
        return self.quantidade * self.preco_unitario


class Pedido:
    def __init__(self, cliente):
        self.cliente = cliente
        self.itens = []                   # Pedido TEM uma lista de ItemPedido

    def adicionar(self, item):
        self.itens.append(item)

    def resumo(self):
        total = 0.0
        linhas = [f"Cliente: {self.cliente}"]
        for item in self.itens:
            sub = item.subtotal()
            total += sub
            linhas.append(f"  {item.quantidade}x {item.produto}: R$ {sub:.2f}")
        linhas.append(f"Total: R$ {total:.2f}")
        return "\\n".join(linhas)


pedido = Pedido("Ana")
pedido.adicionar(ItemPedido("Caneta", 3, 2.5))
pedido.adicionar(ItemPedido("Caderno", 1, 18.0))
print(pedido.resumo())</pre>
<p>Saída: <code>Cliente: Ana</code>, <code>3x Caneta: R$ 7.50</code>, <code>1x Caderno: R$ 18.00</code> e <code>Total: R$ 25.50</code>. <code>Pedido</code> delega o subtotal a cada item e não precisa saber a regra de desconto; se ela mudar, só <code>ItemPedido</code> muda. O polimorfismo também aparece sem herança: qualquer objeto com o método <code>enviar(mensagem)</code> — e-mail, SMS, push — funciona como canal de um <code>Notificador</code>.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie <code>Funcionario</code> (nome, salário), <code>Gerente</code> (bônus de 20% em <code>salario_total()</code>) e <code>Estagiario</code> (bolsa-auxílio); some a folha de uma lista mista com polimorfismo, sem <code>isinstance</code>.</li>
<li>Proteja <code>salario</code> com <code>@property</code> e setter que recusa valores negativos ou não numéricos; teste um reajuste válido e um <code>str</code>.</li>
<li>Torne <code>Forma</code> abstrata com <code>area()</code> e <code>perimetro()</code>, adicione <code>Triangulo</code> validando a desigualdade triangular e comprove que <code>Forma()</code> gera <code>TypeError</code>.</li>
<li>Modele por composição <code>Computador</code> com <code>Processador</code> (modelo, nucleos) e <code>Memoria</code> (gigabytes), com <code>consumo_estimado()</code> e <code>pode_rodar(requisito_gb)</code>.</li>
<li>Explique em um parágrafo, com um exemplo de 10 linhas, quando herança seria pior que composição (dica: um professor que também é coordenador).</li>
<li>Desafio: crie <code>ProdutoFisico</code> e <code>ProdutoDigital</code> como subclasses de <code>Produto</code> com <code>frete()</code> (físico R$ 15,00; digital grátis) e um <code>Carrinho</code> composto que soma produtos e fretes.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Esquecer <code>super().__init__(...)</code> na subclasse: atributos herdados faltam e geram <code>AttributeError</code> depois.</li>
<li>Usar herança só para reaproveitar duas linhas, criando relações "é-um" falsas.</li>
<li>Dentro do método sobrescrito, chamar o próprio método em vez de <code>super()</code>: <code>RecursionError</code>.</li>
<li>No setter, atribuir ao mesmo nome da propriedade (<code>self.preco = valor</code>): recursão infinita. Use <code>self._preco</code>.</li>
<li>Instanciar classe abstrata ou esquecer um <code>@abstractmethod</code> na subclasse: <code>TypeError</code>.</li>
<li>Acessar <code>self.__x</code> do pai dentro da filha: o name mangling usa o nome da classe onde o código foi escrito.</li>
<li>Usar <code>type(obj) == Classe</code> em vez de <code>isinstance(obj, Classe)</code>: quebra o polimorfismo.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 11 quando:</strong> (1) usar <code>super()</code> corretamente em duas subclasses; (2) explicar polimorfismo e duck typing com um exemplo próprio; (3) escrever uma classe com <code>@property</code> e setter validando uma regra; (4) escolher entre herança e composição e justificar; (5) criar uma classe abstrata com <code>abc</code> e reconhecer quem não cumpre o contrato. Na próxima aula: métodos especiais (dunder), <code>dataclasses</code> e modelagem de domínio — o Python que faz seus objetos se comportarem como tipos nativos.</div>`,

'py-11': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 94–103 de 300 · Nível: intermediário · Pré-requisito: Aulas 09 e 10 (classes, herança, <code>@property</code> e composição). <strong>Nesta aula, você vai aprender</strong> a implementar métodos especiais (dunder) como <code>__str__</code>, <code>__repr__</code>, <code>__eq__</code>, <code>__hash__</code>, <code>__add__</code>, <code>__len__</code> e <code>__getitem__</code>, a usar <code>dataclasses</code> com validação e imutabilidade e a modelar um domínio com entidades, objetos de valor e invariantes. Isso importa porque é aqui que suas classes deixam de ser gavetas de dados e passam a se comportar como tipos nativos do Python, com igualdade, iteração e soma que fazem sentido para o negócio.</p>
<h2>O protocolo de dados: métodos especiais (dunder)</h2>
<p>Métodos com dois sublinhados antes e depois — <em>double underscores</em>, daí "dunder" — são chamados pelo interpretador quando você usa uma operação da linguagem. <code>str(x)</code> invoca <code>__str__</code>, <code>repr(x)</code> invoca <code>__repr__</code>, <code>a + b</code> invoca <code>__add__</code>, <code>a == b</code> invoca <code>__eq__</code>, <code>len(x)</code> invoca <code>__len__</code> e <code>x[i]</code> invoca <code>__getitem__</code>. Três regras de ouro: <code>__str__</code> é a forma legível para o usuário e <code>__repr__</code> é a forma técnica usada no REPL e dentro de listas; ao definir <code>__eq__</code> para comparar por valor, defina também um <code>__hash__</code> coerente; operadores como <code>__add__</code> devolvem um objeto novo e <code>NotImplemented</code> quando o outro operando não é compatível.</p>
<pre>class Ponto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __repr__(self):
        return f"Ponto({self.x!r}, {self.y!r})"

    def __str__(self):
        return f"({self.x}, {self.y})"

    def __eq__(self, outro):
        if not isinstance(outro, Ponto):
            return NotImplemented
        return self.x == outro.x and self.y == outro.y

    def __hash__(self):
        return hash((self.x, self.y))

    def __add__(self, outro):
        if not isinstance(outro, Ponto):
            return NotImplemented
        return Ponto(self.x + outro.x, self.y + outro.y)


p = Ponto(1, 2)
q = Ponto(1, 2)
print(p)                 # (1, 2)       -> __str__
print(repr(p))           # Ponto(1, 2)  -> __repr__
print(p == q, p is q)    # True False   -> igualdade por valor, objetos distintos
print(p + Ponto(3, 4))   # (4, 6)       -> __add__ devolve um Ponto novo
print(len({p, q}))       # 1            -> __hash__ + __eq__: mesmo ponto no conjunto</pre>
<p><code>p == q</code> é <code>True</code> mesmo com <code>p is q</code> falso: <code>__eq__</code> compara valores e <code>is</code> compara identidade. Sem <code>__hash__</code>, usar o objeto em <code>set</code> gera <code>TypeError: unhashable type</code>; com os dois coerentes, o conjunto guarda um único ponto.</p>
<h2>Containers: objetos que se comportam como listas</h2>
<p>Você não precisa herdar de <code>list</code> para criar uma coleção. Implemente <code>__len__</code>, <code>__getitem__</code> e <code>__contains__</code> e o objeto ganha <code>len()</code>, índices, fatias, <code>in</code> e até <code>for</code> (que chama <code>__getitem__(0)</code>, <code>__getitem__(1)</code>... até <code>IndexError</code>). A vantagem é controlar o que entra e não expor a lista interna.</p>
<pre>class Playlist:
    def __init__(self, nome):
        self.nome = nome
        self._musicas = []

    def adicionar(self, titulo):
        self._musicas.append(titulo)

    def __len__(self):
        return len(self._musicas)

    def __getitem__(self, indice):
        return self._musicas[indice]     # aceita índices negativos e fatias

    def __contains__(self, titulo):
        return titulo.lower() in (m.lower() for m in self._musicas)

    def __repr__(self):
        return f"Playlist({self.nome!r}, {len(self)} músicas)"


pl = Playlist("Foco")
pl.adicionar("Lo-fi")
pl.adicionar("Piano")
print(len(pl))              # 2
print(pl[0], pl[-1])        # Lo-fi Piano
print(pl[:])                # ['Lo-fi', 'Piano']
print("PIANO" in pl)        # True
print(pl)                   # Playlist('Foco', 2 músicas)
for faixa in pl:            # itera usando __getitem__ até IndexError
    print("-", faixa)</pre>
<p>Como <code>pl[:]</code> devolve uma lista comum, quem recebe a fatia não altera a playlist original. Para a fatia continuar sendo <code>Playlist</code>, trate <code>isinstance(indice, slice)</code> dentro de <code>__getitem__</code>. Note que <code>__repr__</code> chama <code>len(self)</code> sem problema: métodos especiais podem chamar uns aos outros.</p>
<h2>dataclasses: menos cerimônia, mais modelo</h2>
<p>Muitas classes existem só para guardar dados. O decorador <code>@dataclass</code> gera <code>__init__</code>, <code>__repr__</code> e <code>__eq__</code> a partir das anotações de tipo. Opções que importam: <code>frozen=True</code> torna o objeto imutável e <em>hashable</em>; <code>order=True</code> gera ordenação na ordem dos campos; <code>field(default_factory=list)</code> cria uma lista nova por instância; e <code>__post_init__</code> é onde você valida invariantes logo após a inicialização gerada.</p>
<pre>from dataclasses import dataclass, field

@dataclass(frozen=True)
class Dinheiro:
    centavos: int
    moeda: str = "BRL"

    def __post_init__(self):
        if type(self.centavos) is not int:
            raise TypeError("centavos deve ser int")
        if self.centavos &lt; 0:
            raise ValueError("centavos não pode ser negativo")

    def __add__(self, outro):
        if not isinstance(outro, Dinheiro) or outro.moeda != self.moeda:
            return NotImplemented
        return Dinheiro(self.centavos + outro.centavos, self.moeda)


@dataclass
class Pedido:
    cliente: str
    valores: list = field(default_factory=list)   # lista própria de cada pedido
    pago: bool = False

    @property
    def total(self):
        return sum(valor.centavos for valor in self.valores)


p1, p2 = Pedido("Ana"), Pedido("Ana")
p1.valores.append(Dinheiro(1290))
print(p1 == p2)                              # False: valores diferentes
print(p2.valores)                            # [] — lista não compartilhada
print(Dinheiro(100) + Dinheiro(250))         # Dinheiro(centavos=350, moeda='BRL')
print(p1.total)                              # 1290
d = Dinheiro(500)
try:
    d.centavos = 900
except Exception as erro:
    print(type(erro).__name__)               # FrozenInstanceError</pre>
<p><code>Dinheiro</code> é um <strong>objeto de valor</strong>: não tem identidade própria, vale pelo conteúdo e deve ser imutável — <code>frozen=True</code> também gera <code>__hash__</code> e permite usar instâncias como chaves de dicionário. <code>Pedido</code> é uma <strong>entidade</strong>: tem identidade e ciclo de vida, seu estado muda e a lista de valores precisa de <code>default_factory</code> para não ser compartilhada entre pedidos.</p>
<h2>Modelagem de domínio: as regras moram no modelo</h2>
<p>Modelagem de domínio é traduzir o negócio para classes que protegem as próprias regras. Em vez de dicionários soltos e validações espalhadas pelo <code>main()</code>, cada classe garante suas invariantes: uma turma não passa do limite de alunos, um dinheiro não fica negativo, um pedido pago não recebe novos itens. Se qualquer parte do sistema deve respeitar a regra, a regra pertence ao objeto — e testar o modelo passa a ser testar o negócio, sem depender de menu ou arquivo. Use dataclasses para classes centradas em dados; lógica e hierarquia pedem classes comuns.</p>
<pre>from dataclasses import dataclass, field

@dataclass
class Turma:
    codigo: str
    limite: int = 3
    alunos: list = field(default_factory=list)

    def __post_init__(self):
        if not self.codigo.strip():
            raise ValueError("código obrigatório")
        if self.limite &lt;= 0:
            raise ValueError("limite deve ser positivo")

    def matricular(self, nome):
        if nome in self.alunos:
            raise ValueError(f"{nome} já está matriculado")
        if len(self.alunos) &gt;= self.limite:
            raise ValueError("turma cheia")
        self.alunos.append(nome)

    def __len__(self):
        return len(self.alunos)

    def __contains__(self, nome):
        return nome in self.alunos


t = Turma("PY-101")
for nome in ("Ana", "Bruno", "Carla"):
    t.matricular(nome)
try:
    t.matricular("Davi")
except ValueError as erro:
    print("Recusado:", erro)                 # Recusado: turma cheia
print(len(t), "Ana" in t, "Davi" in t)       # 3 True False</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie <code>Vetor2D</code> com <code>__add__</code>, <code>__sub__</code>, <code>__mul__</code> por escalar, <code>__eq__</code>, <code>__repr__</code> e <code>__abs__</code> (módulo); devolva <code>NotImplemented</code> para tipos incompatíveis.</li>
<li>Implemente <code>Dinheiro</code> congelado com <code>__add__</code>, <code>__sub__</code> (recusando resultado negativo) e <code>__mul__</code> por inteiro; use duas instâncias como chaves de um dicionário e explique por que funciona.</li>
<li>Modele <code>@dataclass Aluno</code> com nome, matrícula e notas (<code>default_factory</code>), métodos <code>media()</code> e <code>aprovado(corte=7.0)</code>; valide notas entre 0 e 10 no <code>__post_init__</code>.</li>
<li>Crie <code>@dataclass(frozen=True, order=True) Versao(major, minor, patch)</code>, ordene uma lista de versões com <code>sorted</code> e compare <code>Versao(1, 2, 0) &lt; Versao(1, 10, 0)</code>.</li>
<li>Domínio de biblioteca: dataclasses <code>Livro</code>, <code>Usuario</code> e <code>Emprestimo</code>; um livro emprestado não pode ser emprestado de novo e a multa é R$ 2,00 por dia de atraso. Teste os casos.</li>
<li>Desafio: <code>Agenda</code> iterável (<code>__iter__</code>, <code>__len__</code>, <code>__contains__</code>) com dataclasses <code>Compromisso(inicio, fim, titulo)</code> que recusa compromissos com horário conflitante.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Definir <code>__eq__</code> sem <code>__hash__</code> e usar o objeto em <code>set</code> ou como chave de <code>dict</code>: <code>TypeError: unhashable type</code>.</li>
<li><code>__repr__</code> ou <code>__str__</code> devolvendo algo que não é <code>str</code>: <code>TypeError: __repr__ returned non-string</code>.</li>
<li>Usar lista como padrão de campo em dataclass (<code>itens: list = []</code>): <code>ValueError</code>; use <code>field(default_factory=list)</code>.</li>
<li>Definir só <code>__str__</code> e esperar que listas e o REPL a usem: eles chamam <code>__repr__</code>.</li>
<li>Implementar <code>__getitem__</code> sem levantar <code>IndexError</code> no fim: um <code>for</code> sobre o objeto nunca termina.</li>
<li>Tentar alterar campo de dataclass <code>frozen=True</code>: <code>FrozenInstanceError</code>; crie outra instância ou use <code>dataclasses.replace</code>.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 12 quando:</strong> (1) implementar <code>__str__</code>, <code>__repr__</code>, <code>__eq__</code>, <code>__hash__</code>, <code>__add__</code>, <code>__len__</code> e <code>__getitem__</code> com sentido; (2) explicar por que <code>__eq__</code> e <code>__hash__</code> andam juntos; (3) escolher entre dataclass e classe comum e justificar; (4) usar <code>frozen=True</code>, <code>order=True</code>, <code>default_factory</code> e <code>__post_init__</code>; (5) apontar onde moram as regras de negócio de um modelo. Na próxima aula: módulos, pacotes, <code>venv</code>, <code>pip</code> e organização de projetos — como transformar seus arquivos em um projeto profissional.</div>`,

'py-12': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 104–112 de 300 · Nível: intermediário · Pré-requisito: Aulas 07 e 09–11 (funções, módulos, classes e <code>dataclasses</code>). <strong>Nesta aula, você vai aprender</strong> a criar e importar módulos, a organizar pacotes com <code>__init__.py</code>, a isolar dependências com ambientes virtuais (<code>venv</code>), a gerenciar bibliotecas com <code>pip</code> e <code>requirements.txt</code>, a declarar metadados em <code>pyproject.toml</code> e a estruturar um projeto profissional. Isso importa porque código de verdade não vive em um arquivo só: sem organização e controle de dependências, o projeto funciona na sua máquina e quebra na de qualquer outra pessoa.</p>
<h2>Módulos: dividindo o programa em arquivos</h2>
<p>Todo arquivo <code>.py</code> é um <strong>módulo</strong>. Ao fazer <code>import imc</code>, o Python executa o arquivo uma vez, guarda o resultado em <code>sys.modules</code> e expõe tudo o que foi definido no topo como atributos do módulo. <code>from imc import classificar</code> traz apenas o nome escolhido; prefira <code>import imc</code> e chame <code>imc.classificar(...)</code>, pois fica claro de onde cada nome vem. Código executável fica dentro de <code>if __name__ == "__main__":</code>, verdadeiro só quando o arquivo roda diretamente. E nunca batize um arquivo com nome de módulo da biblioteca padrão — um <code>random.py</code> na sua pasta esconde o <code>random</code> verdadeiro.</p>
<pre># ---------- arquivo imc.py ----------
"""Cálculo de IMC (índice de massa corporal)."""

def calcular_imc(peso, altura):
    if altura &lt;= 0:
        raise ValueError("altura deve ser positiva")
    return peso / (altura ** 2)

def classificar(imc):
    if imc &lt; 18.5:
        return "abaixo do peso"
    if imc &lt; 25:
        return "peso normal"
    if imc &lt; 30:
        return "sobrepeso"
    return "obesidade"

if __name__ == "__main__":
    print(classificar(calcular_imc(70, 1.75)))     # peso normal

# ---------- arquivo app.py (na mesma pasta) ----------
import imc
from imc import classificar

valor = imc.calcular_imc(82, 1.78)
print(f"IMC = {valor:.1f} — {classificar(valor)}")   # IMC = 25.9 — sobrepeso</pre>
<pre>import math
import random
import sys

print(sys.version_info[:2])        # (3, 10) ou superior
print(sys.executable)              # deve apontar para o Python do .venv ativo
print(math.__file__)               # de onde o módulo foi carregado
print("math" in sys.modules)       # True — módulos ficam em cache
print(random.randint(1, 6))        # sorteio entre 1 e 6

# A pasta do script entra no sys.path; por isso nunca crie random.py nela!</pre>
<p>O nome especial <code>__name__</code> vale <code>"__main__"</code> quando o arquivo é executado diretamente e vale o nome do módulo quando ele é importado. É esse truque que permite ter um módulo testável e, ao mesmo tempo, executável. Já <code>sys.executable</code> mostra qual interpretador está rodando o código — dentro de um ambiente virtual ativado, ele aponta para o Python do <code>.venv</code>, o que ajuda a diagnosticar quando o <code>pip</code> instala no lugar errado.</p>
<pre># demo_modulo.py — execute com: python demo_modulo.py
"""Exemplo de módulo executável."""

VERSAO = "1.0"

def dobrar(x):
    return x * 2

print("__name__ vale:", __name__)      # __main__ quando executado direto

if __name__ == "__main__":
    print("Rodando como programa principal")
    print(dobrar(21), VERSAO)          # 42 1.0</pre>
<h2>Pacotes: pastas que organizam módulos</h2>
<p>Um <strong>pacote</strong> é uma pasta de módulos. O arquivo <code>__init__.py</code> marca a pasta como pacote regular (<em>namespace packages</em> dispensam o arquivo, mas ele continua recomendado). Ele pode ficar vazio ou expor a API pública, como <code>from .contas import Conta</code> e <code>__all__ = ["Conta"]</code>. Dentro do pacote, <strong>imports relativos</strong> (<code>from .contas import Conta</code>) só funcionam quando o pacote é importado ou executado com <code>python -m pacote.modulo</code> a partir da pasta que contém o pacote; fora dele, use <strong>imports absolutos</strong> (<code>from financas.contas import Conta</code>). Evite ciclos: se <code>a</code> importa <code>b</code> e <code>b</code> importa <code>a</code>, algum módulo será carregado pela metade.</p>
<pre># Estrutura: financas/__init__.py | financas/contas.py | financas/relatorios.py | main.py

# ---------- financas/contas.py ----------
class Conta:
    def __init__(self, titular, saldo=0.0):
        self.titular = titular
        self.saldo = float(saldo)

    def depositar(self, valor):
        if valor &lt;= 0:
            raise ValueError("valor inválido")
        self.saldo += valor

# ---------- financas/relatorios.py ----------
from .contas import Conta

def resumo(contas):
    total = sum(c.saldo for c in contas)
    return f"{len(contas)} conta(s) | saldo total R$ {total:.2f}"

# ---------- financas/__init__.py ----------
from .contas import Conta
__all__ = ["Conta"]

# ---------- main.py (rode da pasta que contém financas/) ----------
from financas import Conta
from financas.relatorios import resumo

c1, c2 = Conta("Ana", 100), Conta("Bruno", 250)
c1.depositar(50)
print(resumo([c1, c2]))     # 2 conta(s) | saldo total R$ 400.00</pre>
<h2>Ambientes virtuais (venv) e pip</h2>
<p>Instalar pacotes no Python global mistura versões de projetos diferentes e, mais cedo ou mais tarde, quebra algo. Um <strong>ambiente virtual</strong> (<code>venv</code>) é uma pasta com interpretador e <code>site-packages</code> próprios: o que você instala ali não afeta o sistema nem outros projetos. Crie um por projeto (normalmente chamado <code>.venv</code>), ative antes de trabalhar e nunca versione a pasta. Chame o pip como <code>python -m pip</code> para garantir que ele pertence ao interpretador ativo — se o pip "não for encontrado", o ambiente não está ativado.</p>
<pre># Windows (PowerShell ou Prompt de Comando)
py -m venv .venv                     # cria o ambiente na pasta do projeto
.venv\\Scripts\\activate               # ativa (o prompt mostra "(.venv)")
python -m pip install --upgrade pip
pip install requests==2.32.3         # instala uma versão fixa
pip freeze > requirements.txt        # congela o que está instalado
deactivate                           # sai do ambiente

# Linux / macOS
python3 -m venv .venv
source .venv/bin/activate

# Recriando o ambiente (após apagar .venv ou em outra máquina)
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
python -c "import sys; print(sys.executable)"</pre>
<h2>pip, requirements.txt e pyproject.toml</h2>
<p>Duas formas de registrar dependências: <code>requirements.txt</code> é uma lista de pacotes com versões fixas, ideal para reproduzir o ambiente de uma aplicação; <code>pyproject.toml</code> é o padrão moderno de metadados (PEP 621), com nome, versão, versão mínima do Python, dependências obrigatórias e opcionais de desenvolvimento, além de configuração de ferramentas como o pytest. Para projetos de aplicação, descreva o projeto no <code>pyproject.toml</code> e congele o ambiente em <code>requirements.txt</code>.</p>
<pre>[project]
name = "sistema-financeiro"
version = "0.1.0"
description = "Sistema financeiro pessoal em linha de comando"
requires-python = ">=3.10"
dependencies = []

[project.optional-dependencies]
dev = ["pytest>=8.0", "pytest-cov>=5.0"]

[tool.pytest.ini_options]
testpaths = ["tests"]</pre>
<h2>Organizando um projeto que vai crescer</h2>
<p>Um projeto que vai crescer segue uma estrutura previsível: código de aplicação em <code>src/</code>, testes espelhando os módulos em <code>tests/</code>, <code>README.md</code> explicando como instalar, rodar e testar, <code>.gitignore</code> mantendo lixo fora do controle de versão e arquivos de configuração na raiz. Segredos nunca entram no repositório: ficam em variáveis de ambiente, documentadas em um <code>.env.example</code> sem valores reais. Nomes de arquivos e módulos usam <code>snake_case</code>, minúsculos, sem acentos e sem espaços.</p>
<pre>sistema-financeiro/
  .venv/                  # ambiente virtual (NÃO versionar)
  .gitignore              # .venv/, __pycache__/, *.pyc, .pytest_cache/, .env
  pyproject.toml
  requirements.txt
  README.md               # como instalar, rodar e testar
  src/
    financas/
      __init__.py
      modelos.py
      persistencia.py
      cli.py
  tests/
    test_modelos.py</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie <code>calculadora.py</code> com <code>somar</code>, <code>subtrair</code>, <code>multiplicar</code> e <code>dividir</code> (com <code>ValueError</code> para divisão por zero) e um bloco <code>if __name__ == "__main__":</code> com três testes manuais; importe as funções em <code>main.py</code>.</li>
<li>Organize a Agenda do 1º semestre no pacote <code>agenda</code>, com <code>modelo.py</code>, <code>persistencia.py</code>, <code>cli.py</code> e <code>__main__.py</code>; execute com <code>python -m agenda</code> a partir da pasta que contém o pacote.</li>
<li>No seu projeto, crie <code>.venv</code>, ative, atualize o pip, instale <code>requests==2.32.3</code> e gere <code>requirements.txt</code>; depois apague <code>.venv</code>, recrie o ambiente e reinstale com <code>pip install -r requirements.txt</code>.</li>
<li>Escreva um <code>pyproject.toml</code> mínimo para o seu projeto e um <code>.gitignore</code> com <code>.venv/</code>, <code>__pycache__/</code>, <code>*.pyc</code>, <code>.pytest_cache/</code> e <code>.env</code>.</li>
<li>Teste o erro clássico: crie <code>random.py</code> na pasta do projeto com <code>print("fui importado")</code>, rode um script que faz <code>import random</code>, explique por que a biblioteca padrão não foi usada e apague o arquivo.</li>
<li>Desafio: deixe o esqueleto do sistema financeiro (próxima aula) pronto em <code>src/financas/</code> com <code>modelos.py</code>, <code>persistencia.py</code>, <code>cli.py</code>, <code>__init__.py</code> e um <code>README.md</code> com instalação e uso.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Criar <code>random.py</code>, <code>json.py</code> ou <code>string.py</code> na pasta do projeto: eles sombreiam a biblioteca padrão e quebram imports.</li>
<li>Deixar código executável no topo de um módulo que será importado; rode-o só dentro de <code>if __name__ == "__main__":</code>.</li>
<li>Import circular: <code>a.py</code> importa <code>b.py</code> e <code>b.py</code> importa <code>a.py</code>; mova o import para dentro da função ou inverta a dependência.</li>
<li>Instalar pacotes com o <code>pip</code> global, fora do venv, e não entender por que o projeto quebra em outra máquina.</li>
<li>Listar dependências sem versão em <code>requirements.txt</code>: hoje funciona, amanhã uma atualização quebra o projeto. Fixe versões (<code>pacote==x.y.z</code>).</li>
<li>Rodar <code>python financas/cli.py</code> esperando que imports relativos funcionem: execute com <code>python -m financas.cli</code>.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 13 quando:</strong> (1) criar módulo e pacote com <code>__init__.py</code> e explicar os dois tipos de import; (2) usar <code>if __name__ == "__main__":</code> sem hesitar; (3) criar, ativar, desativar e recriar um <code>.venv</code> nos dois sistemas; (4) fixar dependências em <code>requirements.txt</code> e descrever o projeto em <code>pyproject.toml</code>; (5) explicar por que não existe arquivo <code>random.py</code> no seu projeto. Na próxima aula: erros e exceções profissionais e testes automatizados com <code>unittest</code> e <code>pytest</code>.</div>`,

'py-13': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 113–121 de 300 · Nível: intermediário · Pré-requisito: Aulas 08 e 11–12 (exceções, <code>raise</code>, classes, <code>dataclasses</code> e projetos organizados). <strong>Nesta aula, você vai aprender</strong> a hierarquia das exceções, a criar exceções de domínio com contexto, a encadear erros com <code>raise ... from</code>, a aplicar boas práticas de tratamento e a escrever testes automatizados com <code>unittest</code> e <code>pytest</code> (fixtures, parametrização e organização). Isso importa porque software profissional não é o que nunca falha, e sim o que falha de forma previsível, informa o que fazer e tem uma rede de testes que avisa quando algo quebra.</p>
<h2>A hierarquia das exceções e o que capturar</h2>
<p>Toda exceção herda de <code>BaseException</code>; filhos diretos como <code>KeyboardInterrupt</code> e <code>SystemExit</code> não devem ser capturados por acidente, então nunca use <code>except:</code> pelado nem <code>except BaseException</code>. Os erros do dia a dia herdam de <code>Exception</code>: <code>ValueError</code> (conteúdo inválido), <code>TypeError</code> (tipo errado), <code>LookupError</code> (<code>IndexError</code>, <code>KeyError</code>), <code>OSError</code> (<code>FileNotFoundError</code>, <code>PermissionError</code>), <code>ZeroDivisionError</code> e <code>RuntimeError</code>. Os blocos <code>except</code> são testados de cima para baixo: liste sempre os mais específicos primeiro. Capture <code>Exception</code> só em fronteiras do sistema (menu principal, API), onde você registra o erro e segue; na regra de negócio, deixe a exceção subir.</p>
<h2>Exceções de domínio e contexto</h2>
<p>Em vez de <code>ValueError("erro")</code> genérico, crie uma família de exceções do seu domínio. Uma classe base (<code>ErroFinanceiro</code>) permite capturar todos os erros do módulo de uma vez; subclasses (<code>SaldoInsuficienteError</code>, <code>ValorInvalidoError</code>) permitem tratamentos específicos. Guarde no objeto os dados que ajudam a reagir ao problema (saldo, valor) e passe uma mensagem acionável para <code>super().__init__</code>, pois é ela que aparece no traceback e em <code>str(erro)</code>.</p>
<pre>class ErroFinanceiro(Exception):
    """Base de todos os erros de domínio financeiro."""


class SaldoInsuficienteError(ErroFinanceiro):
    def __init__(self, saldo, valor):
        self.saldo = saldo
        self.valor = valor
        super().__init__(
            f"Saldo insuficiente: tentou sacar R$ {valor:.2f}, disponível R$ {saldo:.2f}"
        )


class ValorInvalidoError(ErroFinanceiro):
    pass


def sacar(saldo, valor):
    if valor &lt;= 0:
        raise ValorInvalidoError("o valor do saque deve ser positivo")
    if valor &gt; saldo:
        raise SaldoInsuficienteError(saldo, valor)
    return saldo - valor


try:
    sacar(100, 250)
except SaldoInsuficienteError as erro:
    print(erro)                             # mensagem montada no __init__
    print("faltou:", erro.valor - erro.saldo)     # faltou: 150
print(sacar(100, 40))                       # 60</pre>
<p>Se um <code>except ErroFinanceiro</code> viesse antes do <code>except SaldoInsuficienteError</code>, o bloco genérico engoliria o específico. E quem chama pode capturar qualquer subclasse ou a base, conforme o nível de detalhe que precisa — polimorfismo aplicado a erros.</p>
<h2>raise from, else e finally</h2>
<p>Quando uma exceção de baixo nível (<code>FileNotFoundError</code>) vira uma de alto nível (<code>RuntimeError</code>), use <code>raise NovaExcecao(...) from erro</code>: a causa original fica preservada em <code>erro.__cause__</code> e o traceback mostra a origem real do problema. Lembre também de <code>else</code> (roda só se não houve exceção) e <code>finally</code> (roda sempre, ideal para liberar recursos).</p>
<pre>def carregar_config(caminho):
    try:
        with open(caminho, "r", encoding="utf-8") as arquivo:
            texto = arquivo.read().strip()
    except OSError as erro:
        raise RuntimeError(f"não foi possível ler {caminho}") from erro
    if not texto:
        raise ValueError("arquivo de configuração vazio")
    return texto


try:
    carregar_config("inexistente.cfg")
except RuntimeError as erro:
    print("Falha:", erro)                            # Falha: não foi possível ler inexistente.cfg
    print("Causa:", type(erro.__cause__).__name__)   # Causa: FileNotFoundError


def dividir(a, b):
    try:
        resultado = a / b
    except ZeroDivisionError:
        return None
    else:
        return resultado
    finally:
        print("tentativa concluída")


print(dividir(10, 2))   # imprime "tentativa concluída" e depois 5.0
print(dividir(10, 0))   # imprime "tentativa concluída" e depois None</pre>
<h2>Testes automatizados com unittest</h2>
<p>Teste manual não escala. Um teste automatizado é código que chama seu código e compara o resultado com o esperado em três passos: <strong>arrange</strong> (preparar), <strong>act</strong> (executar) e <strong>assert</strong> (verificar). Testes devem ser rápidos, independentes, repetíveis e focados no comportamento observável. O módulo <code>unittest</code> vem na biblioteca padrão e organiza testes em classes <code>TestCase</code> com métodos <code>test_*</code>. Salve as exceções e a função <code>sacar</code> em <code>banco.py</code> e crie <code>test_banco.py</code> na mesma pasta:</p>
<pre># test_banco.py — execute com: python -m unittest discover -v
import unittest

from banco import sacar, SaldoInsuficienteError, ValorInvalidoError


class TestSacar(unittest.TestCase):
    def test_saque_normal(self):
        self.assertEqual(sacar(100, 40), 60)

    def test_saque_de_todo_o_saldo(self):
        self.assertEqual(sacar(100, 100), 0)

    def test_saldo_insuficiente(self):
        with self.assertRaisesRegex(SaldoInsuficienteError, "insuficiente"):
            sacar(50, 80)

    def test_valor_nao_positivo(self):
        with self.assertRaises(ValorInvalidoError):
            sacar(100, 0)

    def test_varias_entradas_validas(self):
        casos = [(100, 1, 99), (100, 50, 50), (30, 30, 0)]
        for saldo, valor, esperado in casos:
            with self.subTest(saldo=saldo, valor=valor):
                self.assertEqual(sacar(saldo, valor), esperado)</pre>
<p><code>assertRaises</code> falha se a exceção não for lançada ou for de outro tipo; <code>assertRaisesRegex</code> também confere a mensagem, e <code>subTest</code> isola cada caso da tabela para que os demais continuem rodando. A regra de ouro: um teste deve falhar quando o comportamento está errado e passar quando está certo.</p>
<h2>pytest: testes concisos, fixtures e parametrização</h2>
<p>O <code>pytest</code> é a ferramenta mais usada pela comunidade: testes são funções <code>test_*</code> com <code>assert</code> comum, descobertas em arquivos <code>test_*.py</code>. Ele oferece <code>pytest.raises(..., match=...)</code>, <code>@pytest.mark.parametrize</code> para tabelas de casos, <code>@pytest.fixture</code> para preparar recursos e a fixture embutida <code>tmp_path</code>, que cria um diretório temporário por teste. Instale com <code>pip install pytest</code> e rode com <code>python -m pytest -q</code> (ou filtre com <code>-k palavra</code>).</p>
<pre># test_banco_pytest.py — execute com: python -m pytest -q
import pytest

from banco import sacar, SaldoInsuficienteError, ValorInvalidoError


def total_do_extrato(caminho):
    total = 0
    for linha in caminho.read_text(encoding="utf-8").splitlines():
        tipo, valor = linha.split(":")
        total += int(valor) if tipo == "entrada" else -int(valor)
    return total


def test_saque_normal():
    assert sacar(100, 40) == 60


@pytest.mark.parametrize("saldo, valor, esperado", [
    (100, 10, 90),
    (100, 50, 50),
    (30, 30, 0),
])
def test_saques_validos(saldo, valor, esperado):
    assert sacar(saldo, valor) == esperado


def test_saldo_insuficiente_detalha_o_erro():
    with pytest.raises(SaldoInsuficienteError, match="Saldo insuficiente") as info:
        sacar(50, 80)
    assert info.value.saldo == 50
    assert info.value.valor == 80


@pytest.fixture
def extrato_txt(tmp_path):
    arquivo = tmp_path / "extrato.txt"
    arquivo.write_text("entrada:100\\nsaida:40\\n", encoding="utf-8")
    return arquivo


def test_total_do_extrato(extrato_txt):
    assert total_do_extrato(extrato_txt) == 60</pre>
<p>Cada caso parametrizado vira um teste separado no relatório, e a fixture recebe <code>tmp_path</code> e devolve um <code>Path</code> pronto. Como o diretório é temporário e novo a cada execução, o teste não depende de arquivos deixados no disco. Cobertura (<code>pytest --cov</code>) ajuda a achar trechos nunca executados, mas 100% de linhas cobertas não garantem 100% das regras verificadas.</p>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie a hierarquia <code>ErroLojaError</code> → <code>EstoqueInsuficienteError</code> e <code>PrecoInvalidoError</code>; em <code>Produto.baixar(qtd)</code>, lance a exceção adequada guardando <code>disponivel</code> e <code>solicitado</code>; teste capturando pela classe base.</li>
<li>Implemente <code>validar_cpf(cpf)</code> que aceite 11 dígitos numéricos e recuse sequências repetidas lançando <code>ValueError</code>; escreva 5 testes com <code>unittest</code>, incluindo <code>assertRaisesRegex</code>.</li>
<li>Escreva testes <code>unittest</code> para <code>sacar</code> cobrindo saque normal, saldo total, valor zero, valor negativo e saldo insuficiente; rode com <code>python -m unittest discover -v</code>.</li>
<li>Instale o pytest no <code>.venv</code> e reescreva os testes com <code>assert</code>, <code>@pytest.mark.parametrize</code> e <code>pytest.raises(..., match=...)</code>.</li>
<li>Use <code>tmp_path</code> para testar <code>salvar_texto(caminho, texto)</code> e <code>ler_texto(caminho)</code>; teste também <code>carregar_config</code> com arquivo inexistente e verifique <code>erro.__cause__</code>.</li>
<li>Desafio: cubra com testes uma classe <code>Carrinho</code> (adicionar, remover, total, cupom) e rode <code>python -m pytest --cov=carrinho</code> instalando <code>pytest-cov</code>; explique um caso que não vale a pena testar.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li><code>except Exception: pass</code> ou <code>except:</code> pelado: esconde bugs e engole até <code>KeyboardInterrupt</code>; capture o tipo específico e trate ou registre.</li>
<li>Colocar <code>except Exception</code> antes de <code>except ValueError</code>: o caso específico nunca executa.</li>
<li>Esquecer de chamar <code>super().__init__(mensagem)</code> na exceção customizada: <code>str(erro)</code> fica vazio.</li>
<li><code>raise</code> dentro do <code>except</code> sem <code>from</code>: o traceback mostra "During handling..." e confunde a causa original.</li>
<li>Usar <code>assert</code> para validar entrada do usuário: com <code>python -O</code> os asserts são removidos do bytecode.</li>
<li>Testes que dependem da ordem de execução ou de arquivos reais no disco: use <code>tmp_path</code> e deixe cada teste independente.</li>
<li>Testar atributos privados ou número de chamadas internas em vez do comportamento observável: o teste quebra em qualquer refatoração.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 14 quando:</strong> (1) capturar exceções do tipo mais específico ao mais geral; (2) criar exceções de domínio com atributos e mensagem útil; (3) usar <code>raise ... from</code>, <code>else</code> e <code>finally</code> com propósito; (4) testar com <code>unittest</code> (<code>TestCase</code>, <code>assertRaises</code>, <code>subTest</code>) e com <code>pytest</code> (<code>parametrize</code>, <code>raises</code>, <code>tmp_path</code>); (5) rodar os dois runners sem consultar. Na próxima aula: iteradores, geradores, comprehensions e programação funcional — código expressivo e econômico em memória.</div>`,

'py-14': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 122–131 de 300 · Nível: intermediário · Pré-requisito: Aulas 06, 07 e 13 (coleções, funções e testes). <strong>Nesta aula, você vai aprender</strong> o protocolo de iteração (<code>iter</code>, <code>next</code>, <code>StopIteration</code>), a escrever iteradores e geradores (<code>yield</code>, <code>yield from</code>, <code>itertools</code>), a dominar comprehensions e generator expressions e a usar <code>lambda</code>, <code>map</code>, <code>filter</code>, <code>zip</code>, <code>sorted(key=...)</code>, <code>reduce</code> e <code>partial</code>. Isso importa porque processar dados de forma preguiçosa e expressiva economiza memória, simplifica pipelines e é a base de bibliotecas que você usará no resto do curso.</p>
<h2>Iteráveis, iteradores e o protocolo de iteração</h2>
<p>Um <strong>iterável</strong> é qualquer objeto que produz um <strong>iterador</strong> por meio de <code>iter(obj)</code> — listas, strings, arquivos, geradores. O <strong>iterador</strong> entrega os itens um a um em <code>next(it)</code> e sinaliza o fim levantando <code>StopIteration</code>. O <code>for</code> é açúcar sintático para esse ciclo: chama <code>iter()</code> uma vez e <code>next()</code> até o fim. Iteráveis podem ser percorridos quantas vezes você quiser; iteradores são de <strong>uso único</strong> e, depois de esgotados, continuam vazios. Para criar seu próprio iterador, implemente <code>__iter__</code> (devolve o próprio objeto) e <code>__next__</code> (devolve o próximo item ou levanta <code>StopIteration</code>).</p>
<pre>class ContagemRegressiva:
    """Iterador que conta de inicio até 1."""
    def __init__(self, inicio):
        self.atual = inicio

    def __iter__(self):
        return self                 # todo iterador é seu próprio iterável

    def __next__(self):
        if self.atual &lt;= 0:
            raise StopIteration     # sinaliza o fim da iteração
        valor = self.atual
        self.atual -= 1
        return valor


for numero in ContagemRegressiva(3):
    print(numero)                   # 3, 2, 1

nomes = ["Ana", "Bruno"]
it = iter(nomes)
print(next(it), next(it))           # Ana Bruno
try:
    next(it)
except StopIteration:
    print("iterador esgotado")      # iterador esgotado
print(list(it))                     # [] — o iterador é de uso único</pre>
<h2>Geradores: iteradores sem boilerplate</h2>
<p>Um <strong>gerador</strong> faz o trabalho de uma classe iteradora com uma função comum: basta usar <code>yield</code> em vez de <code>return</code>. A cada <code>next()</code>, a função executa até o próximo <code>yield</code>, devolve o valor e <strong>pausa</strong>, guardando variáveis locais e o ponto de retorno; quando termina, o Python levanta <code>StopIteration</code> sozinho. Como os valores são produzidos <strong>sob demanda</strong> (avaliação preguiçosa), um gerador pode representar sequências infinitas e processar arquivos gigantes com memória constante. <code>yield from</code> delega a iteração a outro iterável, e <code>itertools</code> traz geradores prontos como <code>islice</code>, <code>chain</code> e <code>combinations</code>.</p>
<pre>def pares(limite):
    for numero in range(limite):
        if numero % 2 == 0:
            yield numero


gerador = pares(10)
print(next(gerador))        # 0
print(list(gerador))        # [2, 4, 6, 8] — o 0 já foi consumido

def fibonacci():
    a, b = 0, 1
    while True:             # infinito, mas seguro: só calcula sob demanda
        yield a
        a, b = b, a + b

from itertools import islice
print(list(islice(fibonacci(), 10)))      # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

def achatar(lista):
    for item in lista:
        if isinstance(item, (list, tuple)):
            yield from achatar(item)      # delega a outro gerador
        else:
            yield item

print(list(achatar([1, [2, [3, 4]], 5])))   # [1, 2, 3, 4, 5]

# Generator expression: soma dos quadrados com memória constante
print(sum(n * n for n in range(1_000_000)))</pre>
<p>Compare: <code>[n * n for n in range(10_000_000)]</code> tenta alocar 10 milhões de inteiros de uma vez (centenas de MB), enquanto <code>sum(n * n for n in range(10_000_000))</code> usa memória constante. Essa é a diferença entre <strong>list comprehension</strong> (colchetes, materializa a lista) e <strong>generator expression</strong> (parênteses, preguiçosa). Use listas quando precisar dos dados várias vezes ou de <code>len()</code>; use geradores para consumir a sequência uma única vez.</p>
<h2>Comprehensions: listas, dicionários, conjuntos e geradores</h2>
<p>Comprehensions constroem coleções a partir de outras: <code>[expressao for item in iteravel if condicao]</code>. Troque os colchetes por chaves para criar dicionários (<code>{chave: valor for ...}</code>) ou conjuntos (<code>{valor for ...}</code>), e use parênteses para generator expression. Com dois ou mais <code>for</code>, a leitura é da esquerda para a direita, como laços aninhados. Legibilidade acima de esperteza: se houver vários filtros ou expressão longa, escreva um <code>for</code> comum — e nunca use comprehensions por efeito colateral, pois elas existem para <strong>produzir</strong> um valor.</p>
<pre>numeros = range(1, 11)

quadrados = [n ** 2 for n in numeros]
pares = [n for n in numeros if n % 2 == 0]
rotulos = {n: ("par" if n % 2 == 0 else "ímpar") for n in numeros}
tamanhos = {len(p) for p in ["sol", "lua", "estrela", "mar"]}
print(quadrados)               # [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
print(pares)                   # [2, 4, 6, 8, 10]
print(rotulos[3], rotulos[4])  # ímpar par
print(sorted(tamanhos))        # [3, 4, 7]

# Dois laços: a ordem é a mesma do for aninhado
coordenadas = [(x, y) for x in range(3) for y in range(2)]
print(coordenadas)
# [(0, 0), (0, 1), (1, 0), (1, 1), (2, 0), (2, 1)]

matriz = [[1, 2, 3], [4, 5, 6]]
transposta = [[linha[i] for linha in matriz] for i in range(3)]
print(transposta)              # [[1, 4], [2, 5], [3, 6]]

gastos = [120.0, 45.5, 300.0, 80.0, 15.0]
caros = [f"R$ {g:.2f}" for g in gastos if g &gt;= 100]
print(caros)                   # ['R$ 120.00', 'R$ 300.00']</pre>
<h2>Programação funcional: funções como valores</h2>
<p>Em Python, funções são objetos de primeira classe: podem ser atribuídas, passadas como argumento e devolvidas. <code>lambda argumentos: expressao</code> cria uma função anônima de uma linha, útil em critérios como <code>sorted(itens, key=lambda x: x["preco"])</code>. <code>map</code> e <code>filter</code> devolvem iteradores; <code>zip</code> combina iteráveis em tuplas e para no menor; <code>enumerate</code> associa índice e valor; <code>any</code> e <code>all</code> fazem curto-circuito lógico. Do <code>functools</code> vêm <code>reduce</code> (dobra o iterável em um valor) e <code>partial</code> (congela argumentos). Para transformar e filtrar, prefira comprehensions e generator expressions; use <code>lambda</code> em <code>key=</code>, <code>reduce</code> em reduções nomeadas e evite efeitos colaterais em <code>map</code>/<code>filter</code>.</p>
<pre>from functools import partial, reduce

transacoes = [
    {"tipo": "entrada", "valor": 1200.0, "categoria": "salario"},
    {"tipo": "saida", "valor": 350.0, "categoria": "moradia"},
    {"tipo": "saida", "valor": 89.9, "categoria": "lazer"},
    {"tipo": "entrada", "valor": 200.0, "categoria": "freela"},
    {"tipo": "saida", "valor": 60.0, "categoria": "lazer"},
]

saidas = list(filter(lambda t: t["tipo"] == "saida", transacoes))
valores = list(map(lambda t: t["valor"], saidas))
total_saidas = reduce(lambda acc, v: acc + v, valores, 0.0)
print(round(total_saidas, 2))     # 499.9

# O mesmo pipeline no estilo pythônico, com generator expression
total_saidas = sum(t["valor"] for t in transacoes if t["tipo"] == "saida")
print(round(total_saidas, 2))     # 499.9

# Ordenar por um critério calculado
maiores = sorted(transacoes, key=lambda t: t["valor"], reverse=True)[:2]
print([t["categoria"] for t in maiores])    # ['salario', 'moradia']


def aplicar_desconto(percentual, valor):
    return round(valor * (1 - percentual / 100), 2)


desconto_10 = partial(aplicar_desconto, 10)      # congela o percentual
print(list(map(desconto_10, [100, 50, 80])))     # [90.0, 45.0, 72.0]</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Escreva o iterador <code>ParesAte(n)</code> com <code>__iter__</code> e <code>__next__</code> e reescreva-o como gerador <code>pares_ate(n)</code>; compare os dois com <code>list()</code>.</li>
<li>Crie o gerador <code>ler_linhas(caminho)</code> que abre o arquivo com <code>with</code> e produz cada linha sem <code>\\n</code>; use-o para contar linhas e achar a linha mais longa de um arquivo de teste.</li>
<li>Reescreva com comprehensions: quadrados dos ímpares de 1 a 20; dicionário palavra → tamanho para uma frase; conjunto das iniciais de uma lista de nomes; matriz transposta.</li>
<li>Use <code>map</code>, <code>filter</code> e <code>reduce</code> para, a partir de uma lista de compras (nome, valor), calcular o total das compras acima de R$ 100; reescreva com generator expression e compare a legibilidade.</li>
<li>Com <code>zip</code>, <code>enumerate</code>, <code>any</code> e <code>all</code>, gere um relatório de alunos (nome, nota) mostrando posição, situação e se todos foram aprovados.</li>
<li>Desafio: construa um pipeline de geradores que leia um CSV simples (separado por vírgula, sem o módulo <code>csv</code>) e produza, sem carregar tudo em memória, o total por categoria e as três maiores despesas.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Tentar percorrer um gerador ou iterador duas vezes: na segunda vez ele está vazio. Guarde os itens em uma lista se precisar reutilizá-los.</li>
<li>Chamar <code>len()</code> em gerador, <code>map</code>, <code>filter</code> ou <code>zip</code>: <code>TypeError: object of type 'generator' has no len()</code>.</li>
<li>Fazer <code>list(fibonacci())</code> com um gerador infinito: o programa trava consumindo memória; use <code>islice</code> ou um critério de parada.</li>
<li>Confundir list comprehension com generator expression: colchetes materializam tudo; parênteses são preguiçosos e descartáveis.</li>
<li>Colocar efeitos colaterais (print, append em outra lista, gravar arquivo) dentro de comprehension: use um <code>for</code> explícito.</li>
<li><code>reduce</code> sem valor inicial em iterável vazio gera <code>TypeError: reduce() of empty iterable with no initial value</code>; passe o inicial (<code>0</code>, <code>0.0</code>, <code>[]</code>).</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 15 quando:</strong> (1) explicar iterável × iterador e escrever um iterador com <code>__iter__</code>/<code>__next__</code>; (2) escrever geradores com <code>yield</code>, <code>yield from</code> e <code>islice</code>; (3) escolher entre comprehension, generator expression e laço; (4) usar <code>lambda</code>, <code>sorted(key=...)</code>, <code>zip</code>, <code>enumerate</code>, <code>any</code>/<code>all</code>, <code>reduce</code> e <code>partial</code>; (5) justificar quando um pipeline preguiçoso economiza memória. Na próxima aula: decoradores, closures e gerenciadores de contexto — funções que modificam funções e o <code>with</code> por dentro.</div>`,

'py-15': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 132–140 de 300 · Nível: intermediário · Pré-requisito: Aulas 07, 13 e 14 (funções, exceções, iteradores e geradores). <strong>Nesta aula, você vai aprender</strong> closures e escopo com <code>nonlocal</code>, decoradores simples e com argumentos usando <code>functools.wraps</code>, empilhamento de decoradores e gerenciadores de contexto com <code>__enter__</code>/<code>__exit__</code> e <code>contextlib.contextmanager</code>. Isso importa porque esses são os mecanismos que o próprio Python usa em <code>@property</code>, <code>@dataclass</code>, <code>with open</code> e em frameworks como Flask e pytest — dominá-los é entender a linguagem por dentro.</p>
<h2>Funções são objetos: a base dos decoradores</h2>
<p>Funções em Python são objetos: podem ser guardadas em variáveis, passadas como argumento e devolvidas por outra função. Um <strong>decorador</strong> é uma função que recebe uma função, cria uma versão "embrulhada" que faz algo antes ou depois e devolve o embrulho. A sintaxe <code>@decorador</code> acima de <code>def f():</code> equivale a <code>f = decorador(f)</code>. O embrulho deve aceitar <code>*args, **kwargs</code> para servir a qualquer assinatura, devolver o resultado da função original e usar <code>@functools.wraps(funcao)</code> para preservar nome, documentação e outros metadados. Quando você empilha dois decoradores, o de baixo é aplicado primeiro.</p>
<h2>Closures e escopo: funções que lembram onde nasceram</h2>
<p>Uma <strong>closure</strong> é uma função interna que "lembra" variáveis do escopo onde foi criada, mesmo depois que a função externa terminou. O Python resolve nomes pela regra <strong>LEGB</strong>: escopo <strong>L</strong>ocal, <strong>E</strong>nclosing (função externa), <strong>G</strong>lobal e <strong>B</strong>uilt-in, nessa ordem. Se a função interna precisa <em>atribuir</em> a uma variável do escopo externo, usa <code>nonlocal nome</code>. Funções que criam e devolvem closures são fábricas: cada chamada produz uma função com seu próprio estado encapsulado — a base dos decoradores com argumentos.</p>
<pre>def criar_contador(inicio=0):
    contagem = inicio

    def incrementar(passo=1):
        nonlocal contagem          # autoriza alterar a variável do escopo externo
        contagem += passo
        return contagem

    return incrementar             # devolve a função interna, não o resultado


c1 = criar_contador()
c2 = criar_contador(10)
print(c1(), c1(), c1(5))           # 1 2 7
print(c2(2))                       # 12 — cada closure tem a própria contagem
print(c1.__code__.co_freevars)     # ('contagem',) — variável capturada


def criar_multiplicador(fator):
    def multiplicar(valor):
        return valor * fator       # 'fator' fica guardado no closure
    return multiplicar


dobro = criar_multiplicador(2)
triplo = criar_multiplicador(3)
print(dobro(7), triplo(7))         # 14 21</pre>
<h2>Decoradores na prática: cronômetro, repetição e cache</h2>
<p>Um decorador simples tem dois níveis de função; um decorador que recebe argumentos, como <code>@registrar("soma")</code>, tem três: a função externa recebe o argumento, a do meio recebe a função e a interna é o embrulho. <code>functools.lru_cache</code> é um decorador pronto que guarda resultados em um dicionário indexado pelos argumentos — desde que sejam <em>hashable</em>, como números, strings e tuplas.</p>
<pre>import time
from functools import wraps

def cronometrar(funcao):
    @wraps(funcao)                         # preserva __name__, __doc__ etc.
    def envoltorio(*args, **kwargs):       # aceita qualquer assinatura
        inicio = time.perf_counter()
        resultado = funcao(*args, **kwargs)
        duracao = time.perf_counter() - inicio
        print(f"[{funcao.__name__}] levou {duracao:.6f}s")
        return resultado                   # devolve o resultado original
    return envoltorio


@cronometrar
def somar_ate(n):
    """Soma de 1 até n."""
    return sum(range(n + 1))


print(somar_ate(1_000_000))
print(somar_ate.__name__, "|", somar_ate.__doc__)   # somar_ate | Soma de 1 até n.</pre>
<pre>from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    if n &lt; 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(50))                       # 12586269025 — instantâneo
print(fib.cache_info().hits)         # 49 chamadas resolvidas pelo cache

REGISTRO = {}

def registrar(nome):
    def decorador(funcao):
        REGISTRO[nome] = funcao
        return funcao                # devolve a função original, sem envoltório
    return decorador

@registrar("soma")
def somar(a, b):
    return a + b

@registrar("multiplicacao")
def multiplicar(a, b):
    return a * b

print(REGISTRO["soma"](2, 3), REGISTRO["multiplicacao"](2, 3))   # 5 6</pre>
<h2>Gerenciadores de contexto: o protocolo do with</h2>
<p>O comando <code>with</code> funciona com qualquer objeto que implemente o protocolo de gerenciador de contexto: <code>__enter__</code>, chamado ao entrar no bloco (e cujo retorno vai para a variável depois de <code>as</code>), e <code>__exit__</code>, chamado sempre na saída — normal ou por exceção. <code>__exit__</code> recebe o tipo da exceção, a exceção e o traceback (ou três <code>None</code> se tudo correu bem). Devolver <code>True</code> suprime a exceção; devolver <code>False</code> (ou nada) deixa que ela se propague. Para casos simples, o <code>contextlib.contextmanager</code> transforma uma função geradora com um único <code>yield</code> em gerenciador de contexto: o que vem antes do <code>yield</code> é o <code>__enter__</code> e o <code>finally</code> depois do <code>yield</code> é a limpeza.</p>
<pre>class Transacao:
    """Context manager: commit ao sair sem erro, rollback se houver exceção."""
    def __init__(self, banco):
        self.banco = banco

    def __enter__(self):
        self.banco["backup"] = list(self.banco["saldos"])
        print("BEGIN")
        return self.banco                 # valor recebido pelo 'as'

    def __exit__(self, tipo_erro, erro, traceback):
        if tipo_erro is None:
            self.banco["backup"] = None
            print("COMMIT")
        else:
            self.banco["saldos"] = self.banco["backup"]
            self.banco["backup"] = None
            print("ROLLBACK por:", erro)
        return False                      # False propaga a exceção; True a suprimiria


banco = {"saldos": {"Ana": 100, "Bruno": 50}, "backup": None}

with Transacao(banco) as b:
    b["saldos"]["Ana"] -= 30
    b["saldos"]["Bruno"] += 30
print(banco["saldos"])                    # {'Ana': 70, 'Bruno': 80}

try:
    with Transacao(banco) as b:
        b["saldos"]["Ana"] -= 500
        raise ValueError("saldo insuficiente")
except ValueError as erro:
    print("Exceção propagou:", erro)      # Exceção propagou: saldo insuficiente
print(banco["saldos"])                    # {'Ana': 70, 'Bruno': 80} — rollback funcionou</pre>
<pre>from contextlib import contextmanager, suppress

@contextmanager
def arquivo_seguro(caminho, modo="r"):
    arquivo = open(caminho, modo, encoding="utf-8")
    try:
        yield arquivo
    finally:
        arquivo.close()                   # fecha mesmo se o bloco levantar exceção

with arquivo_seguro("log.txt", "w") as f:
    f.write("primeira linha\\n")
with arquivo_seguro("log.txt") as f:
    print(f.read().strip())               # primeira linha

with suppress(FileNotFoundError):
    open("nao_existe.txt", "r", encoding="utf-8")
print("seguiu em frente mesmo sem o arquivo")</pre>
<h2>Laboratório da aula</h2>
<ol>
<li>Crie a closure <code>criar_saudacao(saudacao)</code> que devolve uma função para cumprimentar um nome; teste com "Olá" e "Boa noite" e mostre que uma não interfere na outra.</li>
<li>Crie <code>criar_limitador(limite)</code>: a função devolvida aceita um valor e só permite até <code>limite</code> chamadas; depois disso levanta <code>RuntimeError</code>. Use <code>nonlocal</code>.</li>
<li>Escreva o decorador <code>@contar_chamadas</code> que guarda em <code>funcao.chamadas</code> quantas vezes a função foi chamada e preserva o nome original com <code>wraps</code>.</li>
<li>Escreva <code>@repetir(n)</code> e <code>@atrasar(segundos)</code> (use <code>time.sleep</code>); empilhe os dois em uma função e explique em que ordem eles executam.</li>
<li>Use <code>@lru_cache</code> em <code>escada(n)</code> (formas de subir uma escada de 1 ou 2 degraus) e compare <code>escada(35)</code> com e sem cache medindo o tempo; mostre <code>cache_info()</code>.</li>
<li>Crie o gerenciador de contexto <code>ArquivoTemporario</code> (classe) que cria um arquivo ao entrar, escreve o texto recebido e apaga o arquivo ao sair — mesmo se ocorrer exceção; teste com e sem erro.</li>
<li>Reescreva <code>ArquivoTemporario</code> com <code>@contextmanager</code> e use <code>suppress(ValueError)</code> para ignorar conversões inválidas ao converter uma lista de textos em inteiros.</li>
<li>Desafio: construa um mini framework de testes com o decorador <code>@caso_de_teste</code>, que registra funções em uma lista, e um executor que roda cada caso com <code>try/except</code> e informa quantos passaram.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li>Esquecer <code>@wraps(funcao)</code>: a função decorada passa a se chamar <code>envoltorio</code>, perde a docstring e quebra ferramentas que inspecionam assinaturas.</li>
<li>Esquecer de <code>return envoltorio</code> no decorador ou de <code>return funcao(...)</code> no embrulho: a função decorada passa a devolver <code>None</code>.</li>
<li>Escrever <code>@repetir</code> quando o decorador espera <code>@repetir(3)</code> (ou o contrário): <code>TypeError</code> por níveis trocados.</li>
<li>Alterar variável do escopo externo sem <code>nonlocal</code>: <code>UnboundLocalError</code>.</li>
<li>Criar closures dentro de um laço sem capturar o valor atual: <code>[lambda: i for i in range(3)]</code> produz três funções que devolvem <code>2</code>; resolva com argumento padrão (<code>lambda i=i: i</code>) ou <code>functools.partial</code>.</li>
<li><code>__exit__</code> retornando <code>True</code> sem intenção: a exceção é engolida em silêncio e o bug fica invisível.</li>
<li>Esquecer o <code>try/finally</code> em volta do <code>yield</code> no <code>@contextmanager</code>: a limpeza não roda quando o bloco levanta exceção.</li>
<li>Passar lista ou dicionário para função decorada com <code>@lru_cache</code>: <code>TypeError: unhashable type</code>; converta para tupla.</li>
</ul>
<div class="tip">💡 <strong>Checklist de domínio — você está pronto para a Aula 16 quando:</strong> (1) explicar closure e a regra LEGB, usando <code>nonlocal</code> quando necessário; (2) escrever um decorador simples e um com argumentos, ambos com <code>@wraps</code> e <code>*args, **kwargs</code>; (3) usar <code>lru_cache</code> e explicar o que ele guarda; (4) implementar um gerenciador de contexto de classe com rollback em <code>__exit__</code>; (5) escrever um <code>@contextmanager</code> com <code>try/finally</code>; (6) reconhecer onde <code>@property</code>, <code>@dataclass</code> e <code>with open</code> usam esses mecanismos. Na próxima aula: JSON, CSV, regex, <code>datetime</code>, <code>pathlib</code> e o Projeto do 2º Semestre — o sistema financeiro pessoal que integra tudo.</div>`,

'py-16': `<p><strong>Ficha da aula:</strong> 2º Semestre · Meio · Dias 141–150 de 300 · Nível: intermediário · Pré-requisito: Aulas 10–15 (POO, exceções, testes e decoradores). <strong>Nesta aula, você vai aprender</strong> JSON e CSV, expressões regulares, <code>datetime</code>, <code>pathlib</code> e o Projeto do 2º Semestre — o Sistema Financeiro Pessoal — seguido da revisão geral. Isso importa porque transformam dados reais em software que funciona.</p>
<h2>JSON e CSV: dados em disco</h2>
<p>O <code>json</code> serializa dicionários, listas e primitivos com <code>dump</code>/<code>load</code> (arquivos) ou <code>dumps</code>/<code>loads</code> (strings): use <code>ensure_ascii=False</code>, <code>indent=2</code> e <code>asdict()</code> para dataclasses. O <code>csv</code> usa <code>newline=""</code> para vírgulas e aspas, com <code>DictReader</code>/<code>DictWriter</code>. Na volta é tudo <strong>texto</strong>: converta números e trate <code>ValueError</code> e <code>JSONDecodeError</code>.</p>
<pre>import csv
import json

dados = {"usuario": "ana", "saldo": 1250.5}
with open("dados.json", "w", encoding="utf-8") as f:
    json.dump(dados, f, ensure_ascii=False, indent=2)
with open("dados.json", encoding="utf-8") as f:
    print(json.load(f)["saldo"])             # 1250.5

with open("extrato.csv", "w", encoding="utf-8", newline="") as f:
    escritor = csv.writer(f)
    escritor.writerow(["data", "descricao", "valor"])
    escritor.writerow(["2026-03-01", "Salário", "3000.00"])
    escritor.writerow(["2026-03-02", "Mercado", "-250.40"])

total = 0.0
with open("extrato.csv", encoding="utf-8", newline="") as f:
    for linha in csv.DictReader(f):
        total += float(linha["valor"])
print(f"Total: R$ {total:.2f}")              # Total: R$ 2749.60</pre>
<h2>Expressões regulares com re</h2>
<p>Expressões regulares descrevem padrões; use <em>raw strings</em> (<code>r"..."</code>). Funções: <code>re.search</code>, <code>re.findall</code>, <code>re.sub</code>, <code>re.fullmatch</code> (valida a string inteira) e <code>re.compile</code>. Atalhos: <code>\\d</code>, <code>\\w</code> e <code>\\s</code> (dígito, letra/dígito/_ e espaço). Use <code>re.escape</code> com texto do usuário e evite <code>(.*)+</code> (<em>backtracking</em> catastrófico).</p>
<pre>import re

texto = "Ana: ana.silva@email.com, R$ 1.234,56 em 05/03/2026."
print(re.findall(r"[\\w.+-]+@[\\w-]+\\.[\\w.]+", texto))   # ['ana.silva@email.com']
print(re.findall(r"\\d{2}/\\d{2}/\\d{4}", texto))          # ['05/03/2026']
print(re.findall(r"R\\$\\s*([\\d.]+,\\d{2})", texto))       # ['1.234,56']

print(re.search(r"(?P&lt;dia&gt;\\d{2})/(?P&lt;mes&gt;\\d{2})/(?P&lt;ano&gt;\\d{4})", texto).groupdict())
print(re.fullmatch(r"[A-Za-z_]\\w*", "minha_variavel") is not None)   # True</pre>
<h2>Datas com datetime e caminhos com pathlib</h2>
<p><code>datetime</code> traz <code>date</code>, <code>datetime</code> e <code>timedelta</code>: converta texto com <code>strptime</code>, formate com <code>strftime</code> e, em arquivos, use ISO (<code>AAAA-MM-DD</code>); some durações com <code>timedelta</code>. <code>pathlib.Path</code> trata caminhos como objetos: <code>/</code> junta partes e há <code>exists()</code>, <code>mkdir()</code>, <code>write_text()</code>, <code>glob()</code> e <code>unlink()</code>; ancore em <code>Path(__file__).parent</code>.</p>
<pre>from datetime import date, timedelta
from pathlib import Path

hoje = date.today()
print(hoje + timedelta(days=30))          # vencimento em 30 dias
print(hoje.strftime("%d/%m/%Y"))          # dd/mm/aaaa

base = Path("dados")
base.mkdir(exist_ok=True)
arquivo = base / "extrato.json"          # / junta caminhos
arquivo.write_text('{"saldo": 100}', encoding="utf-8")
print(arquivo.exists(), arquivo.suffix, arquivo.stem)   # True .json extrato
arquivo.unlink()</pre>
<h2>Projeto do 2º Semestre — Sistema Financeiro Pessoal (Começo, Meio e Fim)</h2>
<p><strong>Objetivo:</strong> construir <code>financas.py</code>, um CLI que registra entradas e saídas, mostra saldo e resumo por categoria, remove por <code>id</code> e persiste em <code>dados.json</code>. <strong>Começo</strong> (141–142): modelo; <strong>Meio</strong> (143–147): carteira, JSON e CLI; <strong>Fim</strong> (148–150): testes e entrega.</p>
<p><strong>Requisitos (MVP):</strong></p>
<ul>
<li><strong>Modelo e regras:</strong> <code>Transacao</code> congelada (<code>valor_centavos</code> em centavos &gt; 0, <code>tipo</code> entrada/saida, <code>data</code> ISO, <code>id</code> de 8 caracteres), validada em <code>__post_init__</code>; saldo = entradas − saídas; remover <code>id</code> inexistente lança <code>ErroFinanceiro</code>.</li>
<li><strong>Persistência:</strong> JSON em <code>dados.json</code> (corrompido vira <code>.bak</code>) e gravação atômica (<code>.tmp</code> + <code>replace</code>).</li>
<li><strong>CLI:</strong> Nova, Listar, Resumo, Remover e Sair; opção inválida não encerra.</li>
<li><strong>Testes:</strong> ≥ 10 testes de modelo e repositório, incluindo JSON corrompido.</li>
</ul>
<p><strong>Roteiro:</strong> 141 esqueleto; 142 <code>ler_centavos</code> e testes; 143–144 <code>Carteira</code>; 145 <code>RepositorioJSON</code>; 146–147 CLI; 148 testes; 149 extensões; 150 entrega.</p>
<p><strong>Esqueleto comentado:</strong> copie, rode e complete os <code># TODO</code>.</p>
<pre># financas.py — esqueleto do Projeto do 2º Semestre
import hashlib
import json
from dataclasses import asdict, dataclass, field
from datetime import date
from pathlib import Path


class ErroFinanceiro(Exception):
    pass


@dataclass(frozen=True)
class Transacao:
    descricao: str
    valor_centavos: int
    categoria: str
    tipo: str                    # "entrada" ou "saida"
    data: str = field(default_factory=lambda: date.today().isoformat())

    def __post_init__(self):
        if not (self.descricao.strip() and self.categoria.strip()):
            raise ErroFinanceiro("descrição e categoria obrigatórias")
        if type(self.valor_centavos) is not int or self.valor_centavos &lt;= 0:
            raise ErroFinanceiro("valor deve ser inteiro positivo")
        if self.tipo not in ("entrada", "saida"):
            raise ErroFinanceiro("tipo deve ser entrada ou saida")
        try:
            date.fromisoformat(self.data)
        except ValueError as erro:
            raise ErroFinanceiro("data deve estar em AAAA-MM-DD") from erro

    @property
    def id(self):
        base = f"{self.data}|{self.descricao}|{self.categoria}|{self.tipo}|{self.valor_centavos}"
        return hashlib.sha1(base.encode("utf-8")).hexdigest()[:8]


class Carteira:
    def __init__(self, transacoes=None):
        self.transacoes = list(transacoes or [])

    @property
    def saldo_centavos(self):
        return sum((1 if t.tipo == "entrada" else -1) * t.valor_centavos
                   for t in self.transacoes)

    def adicionar(self, transacao):
        self.transacoes.append(transacao)

    def remover(self, id_transacao):
        for i, t in enumerate(self.transacoes):
            if t.id == id_transacao:
                return self.transacoes.pop(i)
        raise ErroFinanceiro("transação não encontrada")


class RepositorioJSON:
    def __init__(self, caminho="dados.json"):
        self.caminho = Path(caminho)

    def carregar(self):
        if not self.caminho.exists():
            return []
        try:
            dados = json.loads(self.caminho.read_text(encoding="utf-8"))
            return [Transacao(**item) for item in dados]
        except (json.JSONDecodeError, TypeError, ErroFinanceiro):
            self.caminho.replace(self.caminho.with_suffix(".bak"))
            return []

    def salvar(self, transacoes):
        temp = self.caminho.with_suffix(".tmp")
        dados = [asdict(t) for t in transacoes]
        temp.write_text(json.dumps(dados, ensure_ascii=False, indent=2), encoding="utf-8")
        temp.replace(self.caminho)              # troca atômica


def main():
    repo = RepositorioJSON("dados.json")
    carteira = Carteira(repo.carregar())
    while True:
        print("\\n1) Nova  2) Listar  3) Resumo  4) Remover  0) Sair")
        opcao = input("Opção: ").strip()
        if opcao == "0":
            repo.salvar(carteira.transacoes)
            print("Dados salvos. Até logo!")
            break
        elif opcao in ("1", "2", "3", "4"):
            pass  # TODO: Nova (campos em centavos), Listar, Resumo, Remover
        else:
            print("Opção inválida.")


if __name__ == "__main__":
    main()</pre>
<p><strong>Critérios de aceite:</strong> adicionar, listar, resumir, remover e reabrir mantendo os dados; testes passam; corromper <code>dados.json</code> gera <code>.bak</code>; transações idênticas repetem o <code>id</code> — documente a limitação.</p>
<h2>Laboratório da aula</h2>
<ol>
<li><strong>JSON:</strong> altere e salve <code>config.json</code>; trate um arquivo corrompido.</li>
<li><strong>CSV:</strong> leia um CSV com <code>DictReader</code> e escreva o resumo com <code>DictWriter</code>.</li>
<li><strong>Regex:</strong> extraia e-mails, datas e valores em reais de um texto; valide CEP com <code>fullmatch</code>.</li>
<li><strong>Datas e caminhos:</strong> liste os 5 próximos vencimentos e grave-os em <code>backup/vencimentos.txt</code> com <code>Path</code>.</li>
<li><strong>Projeto:</strong> complete o <code>main()</code> do <code>financas.py</code> e teste <code>ler_centavos</code>.</li>
<li><strong>Desafio:</strong> exporte para CSV, filtre por mês e crie um orçamento por categoria.</li>
</ol>
<h2>Erros comuns desta aula</h2>
<ul>
<li><code>json.dump</code> em dataclass dá <code>TypeError</code>: use <code>asdict()</code> ou <code>default=str</code>.</li>
<li>Abrir CSV sem <code>newline=""</code> gera linhas em branco; <code>split(",")</code> quebra com aspas.</li>
<li>Usar <code>re.match</code> para validar a string inteira (use <code>fullmatch</code>) ou esquecer <code>re.escape</code> com texto do usuário.</li>
<li>Tratar <code>timedelta(days=30)</code> como "um mês" ou misturar datas ingênuas e com fuso.</li>
<li>Gravar JSON direto no arquivo final: uma queda corrompe os dados; use <code>.tmp</code> + <code>replace()</code>.</li>
</ul>
<h2>Revisão geral do 2º Semestre</h2>
<ol>
<li>Atributo de instância × de classe: qual a diferença e o risco de uma lista na classe?</li>
<li>O que fazem <code>frozen=True</code> e <code>default_factory</code> e por que <code>__hash__</code> importa?</li>
<li>Qual a diferença entre <code>raise</code>, <code>raise ... from erro</code> e <code>except Exception: pass</code>?</li>
<li>List comprehension, generator expression e <code>yield</code>: quando usar cada um?</li>
<li>O que um decorador faz e o que um gerenciador de contexto garante?</li>
</ol>
<p><strong>Respostas:</strong> 1) O de instância é de cada objeto; o de classe é compartilhado — lista nele vaza estado. 2) <code>frozen=True</code> torna imutável e hashable; <code>default_factory</code> cria valor novo por instância; <code>set</code>/<code>dict</code> exigem hash coerente com <code>__eq__</code>. 3) <code>raise</code> dispara; <code>from erro</code> preserva a causa; <code>except Exception: pass</code> engole erros. 4) list comprehension materializa a lista; generator expression e <code>yield</code> geram valores sob demanda. 5) O decorador adiciona comportamento à função; o gerenciador de contexto limpa recursos ao sair do <code>with</code>, mesmo com exceção.</p>
<div class="tip">💡 <strong>Checklist de domínio — 2º Semestre concluído quando:</strong> (1) você lê e grava JSON e CSV com <code>encoding="utf-8"</code> e <code>newline=""</code>; (2) valida dados com <code>re</code> e <code>fullmatch</code>; (3) usa <code>datetime</code> e <code>pathlib</code>; (4) o <code>financas.py</code> persiste em JSON e passa nos testes. <strong>Parabéns — metade dos 300 dias!</strong> Na próxima aula: 3º Semestre — complexidade, busca, ordenação e recursão.</div>`

};
