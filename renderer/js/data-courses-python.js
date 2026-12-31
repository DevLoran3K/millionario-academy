/* ============ CURSO FLAGSHIP: PYTHON — DO ZERO À FACULDADE ============
   Trilha completa em 4 semestres (300 dias): começo, meio e fim.
   Nível faculdade: cada aula é um bloco de ~9 dias com teoria, código,
   laboratório, projeto e checklist. As aulas completas (deep) ficam em
   data-deep-23.js (1º semestre), data-deep-24.js (2º),
   data-deep-25.js (3º) e data-deep-26.js (4º).
====================================================================== */

const COURSES_PYTHON = [
{
  id: 'python',
  name: 'Python — Do Zero à Faculdade',
  icon: '🐍',
  tag: 'Faculdade · 4 semestres',
  duration: '300 dias',
  category: 'Programação',
  desc: 'A trilha mais completa do app: 4 semestres (começo, meio e fim) para sair do zero e chegar ao nível profissional — fundamentos, POO, algoritmos, bancos, APIs, dados, IA, testes, deploy e projeto final. Cada aula é um bloco de dias com teoria, código, laboratório e projeto.',
  lessons: [
    { id: 'py-1', title: 'Aula 01 · Boas-vindas à faculdade de Python: instalação, primeiro programa e método de estudo', minutes: 25, level: 'básico', videoSearch: 'curso python para iniciantes primeira aula', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-2', title: 'Aula 02 · Variáveis, tipos de dados e operadores: a matéria-prima dos programas', minutes: 25, level: 'básico', videoSearch: 'python variaveis tipos de dados operadores', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-3', title: 'Aula 03 · Entrada, saída e decisões: if, elif, else e lógica booleana', minutes: 25, level: 'básico', videoSearch: 'python if elif else exercicios', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-4', title: 'Aula 04 · Repetição: while, for, range e como pensar em laços', minutes: 25, level: 'básico', videoSearch: 'python while for range loops', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-5', title: 'Aula 05 · Strings: domine texto, fatiamento e formatação', minutes: 25, level: 'básico', videoSearch: 'python strings fatiamento format', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-6', title: 'Aula 06 · Listas, tuplas, dicionários e conjuntos: coleções na prática', minutes: 25, level: 'básico', videoSearch: 'python listas dicionarios tuplas conjuntos', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-7', title: 'Aula 07 · Funções, escopo, módulos e a biblioteca padrão', minutes: 25, level: 'básico', videoSearch: 'python funcoes modulo biblioteca padrao', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },
    { id: 'py-8', title: 'Aula 08 · Arquivos, exceções e Projeto do 1º Semestre: agenda inteligente + revisão final', minutes: 25, level: 'básico', videoSearch: 'python arquivos excecoes projeto crud', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 1º semestre.</p>' },

    { id: 'py-9', title: 'Aula 09 · POO I: classes, objetos, atributos, métodos e __init__', minutes: 25, level: 'intermediário', videoSearch: 'python orientacao a objetos classes', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-10', title: 'Aula 10 · POO II: herança, polimorfismo, encapsulamento e composição', minutes: 25, level: 'intermediário', videoSearch: 'python heranca polimorfismo composicao', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-11', title: 'Aula 11 · Métodos especiais (dunder), dataclasses e modelagem de domínio', minutes: 25, level: 'intermediário', videoSearch: 'python dunder dataclasses', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-12', title: 'Aula 12 · Módulos, pacotes, ambientes virtuais (venv), pip e organização de projetos', minutes: 25, level: 'intermediário', videoSearch: 'python venv pip modulos pacotes', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-13', title: 'Aula 13 · Erros e exceções profissionais + testes com unittest e pytest', minutes: 25, level: 'intermediário', videoSearch: 'python excecoes pytest unittest', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-14', title: 'Aula 14 · Iteradores, geradores, comprehensions e programação funcional', minutes: 25, level: 'intermediário', videoSearch: 'python geradores iteradores list comprehension', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-15', title: 'Aula 15 · Decoradores, closures e gerenciadores de contexto: o Python elegante', minutes: 25, level: 'intermediário', videoSearch: 'python decoradores closures context manager', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },
    { id: 'py-16', title: 'Aula 16 · JSON, CSV, regex, datetime e pathlib + Projeto do 2º Semestre: sistema financeiro', minutes: 25, level: 'intermediário', videoSearch: 'python json csv regex datetime pathlib', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 2º semestre.</p>' },

    { id: 'py-17', title: 'Aula 17 · Complexidade, busca, ordenação e recursão em Python', minutes: 25, level: 'avançado', videoSearch: 'python algoritmos complexidade ordenacao busca', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-18', title: 'Aula 18 · Estruturas de dados na prática: pilhas, filas, deque, heaps, árvores e grafos', minutes: 25, level: 'avançado', videoSearch: 'python estruturas de dados grafos arvores heap', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-19', title: 'Aula 19 · Tipagem estática (type hints, mypy), PEP 8/20 e arquitetura de projetos', minutes: 25, level: 'avançado', videoSearch: 'python type hints mypy pep8 arquitetura', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-20', title: 'Aula 20 · Concorrência: threading, multiprocessing, asyncio e o GIL', minutes: 25, level: 'avançado', videoSearch: 'python asyncio threading multiprocessing gil', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-21', title: 'Aula 21 · Bancos de dados com SQLite e SQL no Python: CRUD, transações e ORM', minutes: 25, level: 'avançado', videoSearch: 'python sqlite banco de dados sql', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-22', title: 'Aula 22 · HTTP, APIs REST, requests e FastAPI: consumindo e criando serviços', minutes: 25, level: 'avançado', videoSearch: 'python fastapi rest api', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-23', title: 'Aula 23 · Ciência de dados com NumPy, Pandas e Matplotlib: análise de dados real', minutes: 25, level: 'avançado', videoSearch: 'python pandas numpy matplotlib analise de dados', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },
    { id: 'py-24', title: 'Aula 24 · Automação, web scraping e bots + Projeto do 3º Semestre: painel de dados automatizado', minutes: 25, level: 'avançado', videoSearch: 'python automacao web scraping selenium openpyxl', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 3º semestre.</p>' },

    { id: 'py-25', title: 'Aula 25 · Padrões de projeto (Design Patterns) em Python', minutes: 25, level: 'sênior', videoSearch: 'design patterns python padroes de projeto', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-26', title: 'Aula 26 · Testes de verdade: TDD, mocks, cobertura, qualidade e integração contínua', minutes: 25, level: 'sênior', videoSearch: 'python tdd pytest mock cobertura ci', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-27', title: 'Aula 27 · Django e Flask: desenvolvimento web full-stack em Python', minutes: 25, level: 'sênior', videoSearch: 'python django flask full stack', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-28', title: 'Aula 28 · Machine Learning com scikit-learn: regressão, classificação e avaliação', minutes: 25, level: 'sênior', videoSearch: 'python scikit-learn machine learning', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-29', title: 'Aula 29 · Deep Learning e IA moderna: PyTorch, NLP, LLMs e APIs de IA', minutes: 25, level: 'sênior', videoSearch: 'python pytorch nlp llm inteligencia artificial', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-30', title: 'Aula 30 · Performance, segurança e empacotamento: profiling, PyInstaller e PyPI', minutes: 25, level: 'sênior', videoSearch: 'python performance profiling seguranca pyinstaller', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-31', title: 'Aula 31 · Docker, deploy, CI/CD e cloud: colocando Python em produção', minutes: 25, level: 'sênior', videoSearch: 'python docker deploy ci cd cloud', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' },
    { id: 'py-32', title: 'Aula 32 · Projeto final (TCC), portfólio, entrevistas e carreira Python + revisão geral', minutes: 25, level: 'sênior', videoSearch: 'carreira python desenvolvedor entrevista portfolio', content: '<p>Aula completa (versão longa de faculdade) carregada pelo arquivo de aulas deep do 4º semestre.</p>' }
  ]
}
];
