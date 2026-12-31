/* Catálogo de cursos — parte 7: Formação Profissional Prática (24 cursos, 300 aulas cada)
   4 novas áreas, todas com trilha profissional (track), 40 tópicos próprios
   (ownOnly: true → a grade usa 100% dos tópicos da área, sem misturar com outros cursos):
   - Medicina & Saúde (7 cursos)
   - Segurança Ofensiva & Kali (5 cursos) — laboratório autorizado e ética
   - Servidores & Infraestrutura (6 cursos)
   - Crie Sua Própria Ferramenta (6 cursos)
   Cada curso: 2 aulas de abertura próprias (track) + 298 geradas (teoria, laboratório
   prático detalhado, exercícios, projeto, revisão e estudo de caso). */
module.exports = [
  {
    key: 'medicina', cat: 'Medicina & Saúde', tag: 'MEDICINA · 300 aulas', ownOnly: true,
    track: [
      'Anamnese, exame físico e raciocínio clínico estruturado (SOAP)',
      'Interpretação de sinais vitais, exames laboratoriais e eletrocardiograma',
      'Emergências: BLS/ACLS, sepse, AVC, infarto e politrauma',
      'Farmacologia aplicada e prescrição segura',
      'Ética médica, bioética, comunicação e segurança do paciente',
      'Prática em laboratório de habilidades e simulação clínica (OSCE)'
    ],
    topics: [
      'Anamnese completa: identificação, queixa principal e HDA', 'História patológica pregressa e antecedentes familiares',
      'Revisão de sistemas e hábitos de vida', 'Sinais vitais: temperatura, pulso, respiração e pressão arterial',
      'Exame físico geral e avaliação do estado geral', 'Exame cardiovascular: inspeção, palpação, ausculta e bulhas',
      'Exame respiratório: ausculta pulmonar e ruídos adventícios', 'Exame abdominal: inspeção, palpação, percussão e ausculta',
      'Exame neurológico: nível de consciência e pares cranianos', 'Exame locomotor e avaliação musculoesquelética',
      'Raciocínio clínico e hipóteses diagnósticas', 'Prontuário SOAP e registro clínico de qualidade',
      'Eletrocardiograma: ritmo, frequência e intervalos', 'Gasometria arterial e distúrbios ácido-base',
      'Hemograma e interpretação das séries vermelha e branca', 'Função renal: creatinina, ureia e taxa de filtração',
      'Função hepática e enzimas cardíacas', 'Prescrição médica segura e vias de administração',
      'Farmacologia: farmacocinética e farmacodinâmica', 'Antibióticos: classes, espectro e uso racional',
      'Analgésicos, anti-inflamatórios e opioides', 'Anti-hipertensivos e manejo da hipertensão',
      'Diabetes mellitus: diagnóstico e tratamento', 'Asma e DPOC: crise e manutenção',
      'BLS: parada cardiorrespiratória e RCP de alta qualidade', 'ACLS: algoritmos de PCR e ritmos chocáveis',
      'Sepse e choque: reconhecimento e bundle da primeira hora', 'AVC agudo: escala de Cincinnati e trombólise',
      'Infarto agudo do miocárdio: ECG e conduta inicial', 'Emergências respiratórias e via aérea difícil',
      'Politrauma e atendimento inicial ABCDE', 'Acesso venoso periférico e coleta de exames',
      'Sondas, curativos e procedimentos básicos', 'Pediatria: avaliação e principais emergências',
      'Saúde da mulher: pré-natal e intercorrências', 'Saúde mental: entrevista e risco de suicídio',
      'Ética médica, bioética e sigilo profissional', 'Comunicação clínica e relação médico-paciente',
      'Segurança do paciente e prevenção de erros', 'Simulação clínica e OSCE: como ser avaliado'
    ],
    courses: [
      ['cx-med-medicina', 'Medicina: Formação Clínica e Prática', '🩺', 'Anamnese, exame físico, raciocínio clínico, farmacologia, emergências e ética: formação médica completa com prática simulada.'],
      ['cx-med-anatomia', 'Anatomia Humana Aplicada à Clínica', '🦴', 'Sistemas esquelético, muscular, nervoso e visceral com correlação clínica, palpação e pontos anatômicos de exame.'],
      ['cx-med-fisiologia', 'Fisiologia Humana e Fisiopatologia', '🫀', 'Do potencial de ação ao equilíbrio ácido-base: como o corpo funciona e o que muda na doença, com casos e gráficos.'],
      ['cx-med-semiologia', 'Semiologia Médica: Anamnese e Exame Físico', '🔎', 'Entrevista clínica, técnicas de exame por aparelho, manobras semiológicas, registros e interpretação dos achados.'],
      ['cx-med-farmacologia', 'Farmacologia Clínica e Prescrição Segura', '💊', 'Farmacocinética, interações, grupos terapêuticos, cálculo de doses, receituário e prevenção de erros de medicação.'],
      ['cx-med-emergencia', 'Emergências Médicas: BLS, ACLS e UTI', '🚑', 'Parada cardiorrespiratória, sepse, AVC, IAM, trauma, via aérea e drogas vasoativas com algoritmos e simulação prática.'],
      ['cx-med-enfermagem', 'Enfermagem e Cuidados Clínicos na Prática', '🩹', 'Sinais vitais, medicações, curativos, sondas, prontuário e segurança do paciente com procedimentos passo a passo.']
    ]
  },
  {
    key: 'kali', cat: 'Segurança Ofensiva & Kali', tag: 'KALI · 300 aulas', ownOnly: true,
    track: [
      'Fundamentos jurídicos e éticos: autorização, escopo e regras de engajamento',
      'Reconhecimento e enumeração com Nmap, Netcat, Gobuster e DNS',
      'Análise de tráfego com Wireshark e tcpdump',
      'Testes web com Burp Suite, OWASP ZAP e sqlmap',
      'Exploração controlada em laboratório isolado com Metasploit',
      'Auditoria de senhas, Wi-Fi, Active Directory e forense com Kali'
    ],
    topics: [
      'Nmap: descoberta de hosts e portas', 'Nmap Scripting Engine (NSE) na enumeração', 'Netcat e banner grabbing',
      'Wireshark: captura e filtros de exibição', 'tcpdump: análise de pacotes no terminal', 'Gobuster e ffuf: descoberta de diretórios e subdomínios',
      'Nikto e WPScan: varredura de servidores web', 'Burp Suite: proxy e interceptação HTTP', 'OWASP ZAP: spider e varredura passiva',
      'sqlmap: injeção SQL em ambiente autorizado', 'Metasploit Framework: módulos e sessões', 'searchsploit e Exploit-DB: pesquisa de vulnerabilidades',
      'Hydra: teste de força bruta autorizado', 'John the Ripper e Hashcat: auditoria de hashes', 'Aircrack-ng e monitor mode em rede própria',
      'Bettercap e ataques de rede em laboratório', 'Enum4linux e SMB: enumeração de compartilhamentos', 'Impacket e BloodHound: Active Directory',
      'Recon-ng e theHarvester: OSINT estruturado', 'Maltego e análise de vínculos', 'ExifTool e metadados de arquivos',
      'Binwalk: análise de firmware', 'Ghidra e radare2: engenharia reversa', 'Volatility: análise de memória',
      'Autopsy e Sleuth Kit: forense de disco', 'Lynis e hardening de Linux', 'OpenVAS: gestão de vulnerabilidades',
      'Wireshark: follow TCP stream e TLS', 'Nmap: detecção de serviços e versões', 'Curl e HTTP: entendendo requisições',
      'git e GitLeaks: segredos em repositórios', 'Hashcat: modos e máscaras', 'Kali Linux: instalação e atualização segura',
      'Kali em máquina virtual e snapshot', 'Laboratório isolado: VMs, redes host-only e alvos', 'Escopo, autorização e regras de engajamento',
      'Relatório de pentest: achados e severidade CVSS', 'Remediação e comunicação de vulnerabilidades', 'Ética hacker e divulgação responsável',
      'Carreira: certificações e portfólio em segurança'
    ],
    courses: [
      ['cx-kali-kali', 'Kali Linux: Ferramentas e Operação Ética', '🐉', 'Do terminal ao relatório: domine as principais ferramentas do Kali em laboratório isolado, sempre com autorização e ética.'],
      ['cx-kali-redes', 'Pentest em Redes e Infraestrutura', '🌐', 'Reconhecimento, enumeração de serviços, SMB, Active Directory, pivoting e relatório em testes de invasão de redes.'],
      ['cx-kali-web', 'Pentest de Aplicações Web com Kali', '🕸️', 'Burp Suite, ZAP, sqlmap, Gobuster e OWASP Top 10: metodologia web completa em alvos autorizados e laboratório.'],
      ['cx-kali-wifi', 'Auditoria Wi-Fi e Redes Sem Fio', '📶', 'Monitor mode, captura de handshake, Aircrack-ng e Bettercap em redes próprias: auditoria ética, defesas e relatório.'],
      ['cx-kali-forense', 'Forense Digital e Resposta a Incidentes com Kali', '🧪', 'Aquisição, análise de disco e memória com Autopsy, Volatility, Binwalk e ferramentas forenses, preservando evidências.']
    ]
  },
  {
    key: 'servidores', cat: 'Servidores & Infraestrutura', tag: 'SERVIDORES · 300 aulas', ownOnly: true,
    track: [
      'Administração Linux: arquivos, usuários, permissões e systemd',
      'Rede e serviços: DNS, DHCP, HTTP, proxy reverso e TLS',
      'Contêineres: Docker, Compose e Kubernetes na prática',
      'Bancos de dados em produção: PostgreSQL e MySQL com backup',
      'Segurança: SSH, firewall, fail2ban, hardening e LGPD',
      'Observabilidade, automação e entrega contínua (CI/CD)'
    ],
    topics: [
      'Linux: estrutura de diretórios e comandos essenciais', 'Usuários, grupos e permissões no Linux', 'Processos, systemd e criação de serviços',
      'SSH: chaves, acesso seguro e túnel', 'UFW e iptables: firewall na prática', 'Fail2ban: protegendo serviços contra força bruta',
      'Nginx: virtual hosts e sites estáticos', 'Nginx como proxy reverso e balanceador', 'Apache: configuração e módulos',
      'TLS e Let Encrypt com Certbot', 'BIND9: servidor DNS autoritativo', 'DHCP e dnsmasq na prática',
      'PostgreSQL: instalação, usuários e backup', 'MySQL e MariaDB em produção', 'Redis: cache e filas',
      'Docker: imagens, volumes e redes', 'Docker Compose: aplicações multi-contêiner', 'Kubernetes: pods, deployments e services',
      'Backup com rsync, cron e testes de restauração', 'Monitoramento com Prometheus e Grafana', 'Zabbix: inventário e alertas',
      'Logs centralizados com journald e rsyslog', 'Ansible: automação de configuração', 'Terraform: infraestrutura como código',
      'CI/CD com GitHub Actions e GitLab CI', 'Git: versionamento para infraestrutura', 'Samba: compartilhamento de arquivos',
      'NFS: montagem e permissões', 'LDAP e autenticação centralizada', 'WireGuard: VPN site-to-site',
      'OpenVPN: acesso remoto seguro', 'RAID e LVM: armazenamento confiável', 'Virtualização com KVM e Proxmox',
      'Hardening de servidores Linux', 'Gestão de segredos e variáveis de ambiente', 'Contingência, RTO e RPO na prática',
      'VPS: provisionamento e primeiros passos', 'Operação e plantão: runbooks e incidentes', 'Capacidade e desempenho do servidor',
      'Documentação de infraestrutura e inventário'
    ],
    courses: [
      ['cx-srv-servidores', 'Servidores Linux: do Zero à Produção', '🖥️', 'Provisione, configure, proteja e monitore servidores Linux de verdade: SSH, Nginx, Docker, banco, backup e TLS.'],
      ['cx-srv-linux', 'Administração Linux Profissional', '🐧', 'Terminal, usuários, permissões, systemd, redes, pacotes, logs, firewall e automação para administrar qualquer servidor.'],
      ['cx-srv-redes', 'Redes, TCP/IP e Infraestrutura', '🌐', 'Modelo OSI, endereçamento IP, sub-redes, DNS, DHCP, roteamento, VLANs, firewall e diagnóstico de redes.'],
      ['cx-srv-docker', 'Docker, Kubernetes e Contêineres em Produção', '🐳', 'Imagens, volumes, Compose, redes, registry, Kubernetes e deploy de aplicações com boas práticas de segurança.'],
      ['cx-srv-banco', 'Bancos de Dados em Produção: PostgreSQL e MySQL', '🗄️', 'Instalação, modelagem, SQL, índices, usuários, replicação, backup e restauração de bancos de dados reais.'],
      ['cx-srv-devops', 'DevOps, CI/CD e Automação de Servidores', '⚙️', 'Git, pipelines, Ansible, Terraform, monitoramento, infraestrutura como código e cultura de confiabilidade.']
    ]
  },
  {
    key: 'ferramenta', cat: 'Crie Sua Própria Ferramenta', tag: 'FERRAMENTAS · 300 aulas', ownOnly: true,
    track: [
      'Transformar uma dor real em ferramenta útil e bem definida',
      'CLIs profissionais em Python com argparse, rich e testes',
      'Aplicações com FastAPI, SQLite e front-end',
      'IA local com Ollama, agentes e function calling',
      'Distribuição: PyInstaller, GitHub Actions, PyPI e instaladores',
      'Documentação, versionamento, licenciamento e manutenção'
    ],
    topics: [
      'Da ideia ao produto: escolhendo o problema da sua ferramenta', 'Requisitos, escopo e definição de pronto', 'Layout de projeto Python e boas práticas',
      'CLI com argparse: argumentos e subcomandos', 'CLI moderna com Typer e Click', 'Saída colorida e tabelas com Rich',
      'Configuração com arquivos TOML e variáveis de ambiente', 'Logging estruturado e tratamento de erros', 'Testes automatizados com pytest',
      'Empacotamento com pyproject.toml', 'PyInstaller: gerando um executável .exe', 'Instalador Windows com Inno Setup',
      'Publicação no PyPI passo a passo', 'Versionamento semântico e changelog', 'Git, branches e pull requests',
      'GitHub Actions: integração contínua', 'GitHub Actions: release automática', 'Documentação com MkDocs e README excelente',
      'Licenças open source e escolha de modelo', 'APIs com FastAPI: rotas e validação', 'Banco de dados SQLite na prática',
      'Autenticação e segurança em APIs', 'Front-end leve: HTML, CSS e JavaScript', 'Aplicativos desktop com Electron',
      'Extensões para VS Code', 'Web scraping responsável com Playwright', 'Bots para Telegram e Discord',
      'Automação de planilhas e relatórios', 'IA local com Ollama e API compatível com OpenAI', 'Prompt estruturado e saídas confiáveis',
      'Agentes com function calling', 'Construindo um servidor MCP', 'Do protótipo ao produto: UX de terminal',
      'Benchmark e otimização de desempenho', 'Docker para distribuir sua ferramenta', 'Telemetria opcional e privacidade',
      'Atualização automática e canais de release', 'Monetização: open core, licenças e suporte', 'Comunidade, issues e manutenção',
      'Portfólio: mostrando sua ferramenta ao mundo'
    ],
    courses: [
      ['cx-tool-build', 'Como Fazer Sua Própria Ferramenta: do Zero ao Produto', '🛠️', 'Escolha o problema, construa a ferramenta, teste, empacote, publique e mantenha: o método completo para criar a sua.'],
      ['cx-tool-cli', 'Ferramentas de Linha de Comando com Python', '⌨️', 'argparse, Typer, Rich, configuração, logs, testes e empacotamento: CLIs que profissionais gostam de usar.'],
      ['cx-tool-ia', 'Construa Sua Própria IA Local e Agentes', '🤖', 'Rode modelos com Ollama, crie uma API compatível com OpenAI, prompts confiáveis, agentes com ferramentas e servidores MCP.'],
      ['cx-tool-web', 'Construa Aplicações Web Completas', '🧱', 'FastAPI, SQLite, autenticação, front-end, APIs, deploy e documentação: do banco de dados ao usuário final.'],
      ['cx-tool-bot', 'Bots e Automações do Zero', '🔁', 'Bots de Telegram e Discord, automação de planilhas, scraping responsável e tarefas agendadas que economizam horas.'],
      ['cx-tool-seg', 'Construa Ferramentas de Segurança Éticas', '🛡️', 'Desenvolva scanners, analisadores de logs e validadores de configuração para defesa, sempre com autorização e ética.']
    ]
  }
];
