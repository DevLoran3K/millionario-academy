/* ============ PRÁTICAS PROFISSIONAIS — Kali & Servidores ============
   Receitas específicas usadas pelos laboratórios das aulas (university.js).
   Cada receita: title, goal, pre (comandos/config comentados), steps
   (o que fazer + por quê + como verificar), check e errors.
   Segurança: todo teste ofensivo pressupõe autorização escrita e
   laboratório isolado (ver PRACTICAL_FRAMES.kali.safety).
==================================================================== */

// ================= KALI / SEGURANÇA OFENSIVA ÉTICA =================
PRACTICAL_RECIPES.push(
  {
    domain: 'kali', re: /nmap|descoberta de hosts|deteccao de servicos|varredura de portas/,
    title: 'Nmap — inventário de hosts, portas e serviços', tool: 'Nmap',
    goal: 'Mapear uma rede de laboratório e entregar um inventário com hosts ativos, portas abertas, versões de serviço e evidências salvas.',
    pre: `# Alvo de laboratório (nunca use em redes de terceiros)
ALVO=10.10.10.10
# 1) Descoberta de hosts vivos na rede isolada
nmap -sn 10.10.10.0/24 -oN hosts.txt
# 2) Portas abertas + versão do serviço (TCP)
nmap -sV -T4 -p 1-1000 $ALVO -oN portas.txt
# 3) Scripts padrão (banner, título HTTP, TLS básico)
nmap -sC -sV -p 80,443 $ALVO -oN scripts.txt
# 4) Todas as portas TCP (laboratório; a taxa acelera a varredura)
nmap -p- --min-rate 1000 $ALVO -oN todas.txt
# 5) Serviços UDP mais comuns (mais lento)
nmap -sU --top-ports 20 $ALVO -oN udp.txt`,
    steps: [
      ['Defina escopo e alvo', 'Anote autorização, IP e janela de teste; use a variável ALVO para não digitar o endereço errado. <strong>Por quê:</strong> escopo claro evita teste fora do permitido. <strong>Como verificar:</strong> echo $ALVO mostra o IP de laboratório correto.'],
      ['Descubra hosts vivos', '-sn faz descoberta sem varredura de portas (ARP na rede local). <strong>Por quê:</strong> monta o inventário da rede antes de aprofundar. <strong>Como verificar:</strong> hosts.txt lista os IPs com resposta.'],
      ['Varra portas e detecte versões', '-sV envia sondas para identificar serviço e versão; -T4 acelera em rede confiável. <strong>Por quê:</strong> a versão indica possíveis vulnerabilidades. <strong>Como verificar:</strong> portas.txt mostra porta/protocolo/estado/versão.'],
      ['Rode scripts NSE com critério', '-sC ativa a categoria default; para scripts específicos use --script=http-title ou --script=vuln apenas no alvo autorizado. <strong>Por quê:</strong> NSE automatiza checagens que você validaria à mão. <strong>Como verificar:</strong> cada script executado aparece com saída em scripts.txt.'],
      ['Leia, cruze e documente', 'Compare a saída de todas.txt com portas.txt; anote serviços inesperados e achados. <strong>Por quê:</strong> o valor está na análise, não no comando. <strong>Como verificar:</strong> cada linha do inventário tem porta, serviço, versão, evidência e risco.'],
    ],
    check: ['Arquivos hosts.txt, portas.txt e scripts.txt salvos com data e alvo.', 'Inventário final com porta, serviço, versão e risco de cada achado.', 'Nenhum comando executado fora do IP de laboratório autorizado.'],
    errors: ['Rodar -p- em redes grandes sem permissão (ruidoso e ilegal fora do escopo).', 'Confiar só no -sn e concluir que host bloqueado está desligado (use -Pn com cautela).', 'Não salvar a saída (-oN/-oX) e perder a evidência do achado.']
  },
  {
    domain: 'kali', re: /wireshark|tcpdump|captura|trafego|pacotes|follow tcp/,
    title: 'Wireshark e tcpdump — captura e análise de tráfego', tool: 'Wireshark / tcpdump',
    goal: 'Capturar uma conversa de laboratório, isolar o fluxo relevante com filtros e explicar o que viaja em cada camada.',
    pre: `# Captura no terminal (descubra a interface com: ip -br addr)
sudo tcpdump -i eth0 -nn -c 20
# Salve um arquivo para abrir no Wireshark (pcap)
sudo tcpdump -i eth0 -nn -s 0 -w ~/lab/captura.pcap
# Só tráfego HTTP de um host de laboratório
sudo tcpdump -i eth0 -nn 'tcp port 80 and host 10.10.10.10'
# No Wireshark, filtros de exibição úteis:
# http.request or dns or tls.handshake.type == 1
# Right-click em um pacote > Follow > TCP Stream`,
    steps: [
      ['Escolha a interface certa', 'Rode ip -br addr e identifique a placa da rede do laboratório. <strong>Por quê:</strong> capturar na interface errada resulta em arquivo vazio. <strong>Como verificar:</strong> o tcpdump mostra pacotes chegando ao vivo.'],
      ['Capture pouco e salve', 'Limite com -c (contagem) e grave em .pcap com -w. <strong>Por quê:</strong> capturas enormes são difíceis de analisar; o pcap permite reabrir depois. <strong>Como verificar:</strong> ls -lh captura.pcap mostra tamanho maior que zero.'],
      ['Aplique filtros de exibição', 'Comece por dns, depois http.request, depois tcp.flags.syn == 1. <strong>Por quê:</strong> filtro reduz o ruído e destaca a conversa que importa. <strong>Como verificar:</strong> a barra superior mostra a quantidade de pacotes filtrados.'],
      ['Siga o fluxo TCP', 'Use Follow > TCP Stream e leia a conversa completa em texto. <strong>Por quê:</strong> enxergar requisição e resposta juntas revela o comportamento do protocolo. <strong>Como verificar:</strong> identifique método, host, cabeçalhos e resposta.'],
      ['Explique e documente', 'Escolha um pacote e descreva o que cada camada (Ethernet, IP, TCP, aplicação) faz. <strong>Por quê:</strong> entender camadas é base para segurança e infraestrutura. <strong>Como verificar:</strong> anote o fluxo em 5 linhas no relatório.']
    ],
    check: ['Captura .pcap salva com origem, interface e horário anotados.', 'Filtro de exibição usado e explicado no relatório.', 'Um fluxo TCP analisado com Follow TCP Stream e resumido em 5 linhas.'],
    errors: ['Capturar sem limite em produção, gerando arquivos gigantes e exposição de dados.', 'Confundir filtro de captura (BPF do tcpdump) com filtro de exibição do Wireshark.', 'Analisar tráfego de terceiros sem autorização (viola privacidade e lgpd).']
  },
  {
    domain: 'kali', re: /burp|owasp zap|\bzap\b|proxy|interceptacao/,
    title: 'Burp Suite / OWASP ZAP — proxy e interceptação web', tool: 'Burp Suite / OWASP ZAP',
    goal: 'Interceptar uma requisição de laboratório, alterar um parâmetro e registrar a resposta para documentar o achado.',
    pre: `# 1) Configure o navegador de laboratório para usar o proxy 127.0.0.1:8080
# 2) Instale o certificado CA do Burp (http://burp) e confie nele no navegador
# 3) Em Proxy > Intercept, deixe "Intercept is on" no escopo autorizado
# 4) Envie uma requisição do alvo de laboratório e observe:
GET /api/produtos?id=1 HTTP/1.1
Host: alvo.lab
Cookie: sessao=valor-de-teste
# 5) Envie ao Repeater (Ctrl+R) e teste variações no alvo AUTORIZADO
# 6) Salve a requisição e a resposta em evidencias/ para o relatório`,
    steps: [
      ['Configure o escopo', 'Em Target > Scope, inclua apenas o domínio do laboratório. <strong>Por quê:</strong> o escopo limita interceptação e evita tocar em outros sites do navegador. <strong>Como verificar:</strong> requisições fora do escopo aparecem cinzas.'],
      ['Instale o certificado CA', 'Baixe o CA em http://burp e importe como autoridade confiável. <strong>Por quê:</strong> sem isso o HTTPS não é descriptografado e você só vê CONNECT. <strong>Como verificar:</strong> o navegador abre o https do laboratório sem aviso de certificado.'],
      ['Intercepte e envie ao Repeater', 'Ative Intercept, capture uma requisição, pressione Ctrl+R (Repeater). <strong>Por quê:</strong> o Repeater permite reenviar variações controladas. <strong>Como verificar:</strong> a aba Repeater mostra a requisição e a resposta.'],
      ['Teste uma variação por vez', 'Altere um parâmetro (id=1 para id=2), observe status, tamanho e corpo. <strong>Por quê:</strong> mudar uma coisa por vez permite atribuir a causa do resultado. <strong>Como verificar:</strong> registre requisição, resposta e conclusão.'],
      ['Documente impacto e correção', 'Classifique o achado e sugira validação no servidor e controle de acesso. <strong>Por quê:</strong> <strong>o relatório é o produto final.</strong> <strong>Como verificar:</strong> outro profissional entende e corrige lendo o texto.']
    ],
    check: ['Proxy configurado apenas no navegador de laboratório.', 'Requisição capturada, reenviada e evidência salva (request + response).', 'Achado descrito com impacto e correção sugerida.'],
    errors: ['Testar sites de terceiros por engano (sem escopo e sem autorização).', 'Esquecer de desligar o Intercept e achar que o site travou.', 'Alterar vários parâmetros juntos e não conseguir explicar o resultado.']
  },
  {
    domain: 'kali', re: /sqlmap|injecao sql/,
    title: 'sqlmap — validando injeção SQL em laboratório', tool: 'sqlmap',
    goal: 'Confirmar de forma controlada uma injeção SQL em aplicação vulnerável de laboratório e documentar a correção com consulta parametrizada.',
    pre: `# Alvo de laboratório (DVWA / Juice Shop / app própria com falha proposital)
TARGET="http://alvo.lab/item?id=1"
# 1) Teste básico com nível e risco baixos
sqlmap -u "$TARGET" --level=2 --risk=1 --batch
# 2) Enumerar bancos e tabelas do ambiente de teste
sqlmap -u "$TARGET" --dbs --batch
sqlmap -u "$TARGET" --tables -D teste --batch
# 3) Correção esperada no código da aplicação (exemplo em Python):
# cursor.execute("SELECT * FROM itens WHERE id = %s", (item_id,))
# Nunca concatene entrada do usuário na string SQL:
# ERRADO: "SELECT * FROM itens WHERE id = " + item_id`,
    steps: [
      ['Confirme o alvo do laboratório', 'Verifique se a URL pertence à aplicação de teste e anote autorização. <strong>Por quê:</strong> sqlmap envia milhares de requisições e só pode rodar no que é seu. <strong>Como verificar:</strong> o host resolve para a VM de laboratório.'],
      ['Execute o teste inicial', 'Use --level e --risk baixos e --batch para aceitar os padrões. <strong>Por quê:</strong> o teste básico mostra se o parâmetro é injetável sem sobrecarregar. <strong>Como verificar:</strong> a saída informa o tipo de injeção e o DBMS.'],
      ['Enumerar apenas o necessário', 'Liste bancos e tabelas de teste com --dbs e --tables. <strong>Por quê:</strong> provar o acesso já demonstra o impacto; extrair dados reais é desnecessário. <strong>Como verificar:</strong> salve a saída em evidencias/sqlmap.txt.'],
      ['Explique a causa raiz', 'Mostre como a entrada chega à consulta sem parametrização. <strong>Por quê:</strong> achar a linha vulnerável permite corrigir de verdade. <strong>Como verificar:</strong> você aponta o trecho de código responsável.'],
      ['Escreva a correção', 'Substitua a concatenação por consulta parametrizada e valide no laboratório. <strong>Por quê:</strong> a defesa é o objetivo final da aula. <strong>Como verificar:</strong> repita o teste e o sqlmap não confirma mais a injeção.']
    ],
    check: ['Teste executado apenas contra o alvo de laboratório.', 'Saída salva com o tipo de injeção e o parâmetro afetado.', 'Correção com consulta parametrizada aplicada e re-testada.'],
    errors: ['Testar em sites de terceiros (crime previsto na Lei 12.737/2012).', 'Usar --risk=3 ou --level=5 sem necessidade e gerar ruído/indisponibilidade.', 'Documentar só o resultado sem explicar a causa raiz.']
  },
  {
    domain: 'kali', re: /metasploit|searchsploit|exploit/,
    title: 'Metasploit — exploit controlado em laboratório isolado', tool: 'Metasploit Framework',
    goal: 'Selecionar um módulo adequado ao alvo de laboratório, validar a vulnerabilidade, abrir uma sessão e documentar a correção.',
    pre: `msfconsole -q
# 1) Pesquise o serviço/versão encontrado pelo Nmap
search vsftpd
# 2) Selecione o módulo e liste as opções obrigatórias
use exploit/unix/ftp/vsftpd_234_backdoor
show options
# 3) Configure apenas parâmetros do alvo de laboratório
set RHOSTS 10.10.10.12
set LHOST 10.10.10.5
# 4) Valide o alvo e explore
check
exploit
# 5) Na sessão aberta, colete apenas a evidência (id, hostname)
# 6) Saia (exit), restaure o snapshot e documente versão, CVE e correção`,
    steps: [
      ['Identifique o serviço e a versão', 'Use o Nmap da aula anterior (portas + versões). <strong>Por quê:</strong> escolher exploit sem versão exata gera falhas e risco de crash. <strong>Como verificar:</strong> anote serviço, versão e porta.'],
      ['Pesquise o módulo certo', 'No msfconsole use search; fora dele use searchsploit para consultar o Exploit-DB. <strong>Por quê:</strong> há módulos para muitos CVEs e o ranking indica os confiáveis. <strong>Como verificar:</strong> o módulo selecionado corresponde à versão do alvo.'],
      ['Configure e valide', 'Informe RHOSTS/LHOST do laboratório e rode check antes de exploit. <strong>Por quê:</strong> check costuma validar a presença da falha com menos risco. <strong>Como verificar:</strong> check responde que o alvo é vulnerável.'],
      ['Execute e colete a evidência', 'Rode exploit, confirme a sessão e capture apenas id/hostname. <strong>Por quê:</strong> a prova de conceito mínima evita dano e mostra o impacto real. <strong>Como verificar:</strong> saída da sessão salva em evidencias/.'],
      ['Documente e remede', 'Registre CVE, versão, impacto e correção (atualizar/restringir acesso). <strong>Por quê:</strong> sem correção validada o achado volta a aparecer. <strong>Como verificar:</strong> repita o check após corrigir: agora não vulnerável.']
    ],
    check: ['Alvo e parâmetros do laboratório conferidos antes do exploit.', 'Evidência mínima (id/hostname) salva com horário.', 'Relatório com CVE, impacto, correção aplicada e reteste.'],
    errors: ['Disparar exploits em serviços de produção ou fora do escopo.', 'Usar módulos com ranking baixo sem ler o código/aviso de falha.', 'Não restaurar o snapshot da VM após a prática.']
  },
  {
    domain: 'kali', re: /hydra|john|hashcat|forca bruta|hashes|senhas/,
    title: 'Auditoria de senhas — Hydra, John e Hashcat', tool: 'Hydra / John the Ripper / Hashcat',
    goal: 'Medir a força de senhas de um laboratório com dicionários/máscaras curtas e produzir recomendações de política e proteção.',
    pre: `# 1) Gere hashes de teste (nunca use senhas reais de terceiros)
echo -n "SenhaForte!2026" | md5sum
# 2) John com arquivo de hash e wordlist curta de laboratório
echo "5f4dcc3b5aa765d61d8327deb882cf99" > lab.hash
john --format=raw-md5 --wordlist=lista-lab.txt lab.hash
# 3) Hashcat com máscara (modo 0 = MD5; limite de tentativas)
hashcat -m 0 -a 3 lab.hash ?u?l?l?l?d?d --potfile-path pot.txt
# 4) Hydra apenas em serviço de laboratório, lista pequena e -t 4
hydra -l admin -P lista-lab.txt ssh://10.10.10.12 -t 4 -f
# 5) Defesa: argon2id/bcrypt com custo adequado + MFA + rate limit`,
    steps: [
      ['Prepare o laboratório', 'Crie usuário de teste na VM alvo e uma lista com 20 senhas conhecidas. <strong>Por quê:</strong> o objetivo é entender o custo de quebra, não invadir contas. <strong>Como verificar:</strong> o usuário de laboratório existe e a lista tem poucas linhas.'],
      ['Ataque offline ao hash', 'Rode John e Hashcat no seu arquivo lab.hash. Meça tempo e tentativas por segundo. <strong>Por quê:</strong> mostra por que hashes rápidos (MD5/SHA1) são inadequados para senhas. <strong>Como verificar:</strong> saída mostra senha encontrada e velocidade.'],
      ['Ataque online com cautela', 'Use Hydra com -t 4 e -f contra o SSH do laboratório; monitore bloqueios (fail2ban). <strong>Por quê:</strong> demonstra por que rate limit e bloqueio são essenciais. <strong>Como verificar:</strong> registre tentativas até bloqueio.'],
      ['Compare algoritmos e custo', 'Anote tempo para MD5 vs bcrypt/argon2 (use um hash bcrypt de teste). <strong>Por quê:</strong> sustenta a recomendação técnica com números. <strong>Como verificar:</strong> tabela comparativa no relatório.'],
      ['Recomende e teste defesa', 'Sugira senha longa/única, MFA, argon2id, limite de tentativas e bloqueio. <strong>Por quê:</strong> auditoria sem recomendação não protege ninguém. <strong>Como verificar:</strong> ative fail2ban e repita o Hydra: conexões bloqueadas.']
    ],
    check: ['Trabalhou apenas com hashes/contas do laboratório.', 'Mediu tempo de quebra e comparou algoritmos.', 'Recomendações de senha, MFA, hash forte e rate limit documentadas.'],
    errors: ['Usar listas gigantes ou força bruta em serviços de terceiros.', 'Não monitorar bloqueio de conta e travar usuários legítimos no laboratório.', 'Guardar senhas encontradas em relatório sem anonimizar.']
  },
  {
    domain: 'kali', re: /gobuster|ffuf|nikto|wpscan|diretorios|subdominios/,
    title: 'Gobuster, ffuf, Nikto — enumeração web', tool: 'Gobuster / ffuf / Nikto',
    goal: 'Descobrir diretórios, arquivos e cabeçalhos esquecidos em um servidor web de laboratório usando wordlists e filtros.',
    pre: `# Diretórios e arquivos (wordlist comum do Kali)
gobuster dir -u http://alvo.lab -w /usr/share/wordlists/dirb/common.txt -o dirs.txt
# ffuf com filtro de tamanho/status para reduzir falsos positivos
ffuf -u http://alvo.lab/FUZZ -w /usr/share/wordlists/dirb/common.txt -fc 404 -fs 0
# Subdomínios de um domínio de TESTE que você controla
gobuster dns -d lab.local -w /usr/share/wordlists/subdomains-top1mil.txt
# Nikto: arquivos e cabeçalhos expostos
nikto -h http://alvo.lab -o nikto.txt
# Confirme cada achado manualmente com curl -i antes de relatar`,
    steps: [
      ['Valide o alvo e defina a wordlist', 'Confirme que alvo.lab é seu servidor de laboratório e escolha uma lista adequada (evite listas enormes). <strong>Por quê:</strong> cada requisição é registrada e pode sobrecarregar o servidor. <strong>Como verificar:</strong> curl -I http://alvo.lab responde 200/301/404.'],
      ['Descubra diretórios', 'Rode gobuster dir e depois refine com ffuf usando filtro de status/tamanho. <strong>Por quê:</strong> páginas de erro do mesmo tamanho geram falsos positivos. <strong>Como verificar:</strong> cada caminho encontrado responde de forma diferente do 404 padrão.'],
      ['Verifique robots, backups e painéis', 'Leia /robots.txt, procure extensões .bak/.old/.zip e painéis administrativos expostos. <strong>Por quê:</strong> é onde ficam vazamentos comuns. <strong>Como verificar:</strong> salve status e tamanho de cada resposta.'],
      ['Confirme manualmente', 'Use curl -i no caminho encontrado e leia cabeçalhos. <strong>Por quê:</strong> ferramenta aponta; o humano confirma. <strong>Como verificar:</strong> evidência em arquivo com HTTP status e corpo.'],
      ['Relate e proponha correção', 'Descreva o achado, o risco e a correção (remover painel exposto, bloquear rotas, autenticação). <strong>Por quê:</strong> enumeração só tem valor se vira defesa. <strong>Como verificar:</strong> re-teste após a correção sem sucesso na descoberta.']
    ],
    check: ['Wordlist curta e alvo exclusivamente de laboratório.', 'Achados confirmados com curl e salvos em evidências.', 'Recomendações de correção e re-teste descritos no relatório.'],
    errors: ['Rodar wordlists enormes sem necessidade (ruído, logs e possível indisponibilidade).', 'Relatar páginas 404 como vulnerabilidade (falso positivo por não validar).', 'Desrespeitar robots.txt e termos de uso em alvos que não são seus.']
  },
  {
    domain: 'kali', re: /aircrack|bettercap|wi-fi|monitor mode|handshake|rede sem fio/,
    title: 'Auditoria Wi-Fi em rede própria com Aircrack-ng', tool: 'Aircrack-ng / Bettercap',
    goal: 'Capturar o handshake de uma rede sem fio de laboratório criada por você e medir a resistência da senha configurada.',
    pre: `# SOMENTE na sua rede de teste (roteador de laboratório). Nunca em redes alheias.
sudo airmon-ng check kill
sudo airmon-ng start wlan0            # cria wlan0mon em modo monitor
sudo airodump-ng wlan0mon             # lista redes: BSSID e canal
# Capture o handshake da SUA rede (troque canal e BSSID pelos valores vistos)
sudo airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w labwifi wlan0mon
# Com um cliente de teste reconectando, pare (Ctrl+C) e verifique o arquivo .cap
# Teste com sua própria lista curta de senhas candidatas:
aircrack-ng -w lista-lab.txt -b AA:BB:CC:DD:EE:FF labwifi-01.cap
sudo airmon-ng stop wlan0mon && sudo systemctl restart NetworkManager`,
    steps: [
      ['Prepare a rede de laboratório', 'Configure um roteador de teste com senha conhecida e um celular/notebook como cliente. <strong>Por quê:</strong> você precisa da rede e do cliente sob seu controle. <strong>Como verificar:</strong> o cliente conecta e navega na rede de teste.'],
      ['Ative o modo monitor', 'airmon-ng check kill encerra processos que atrapalham e start cria a interface monitor. <strong>Por quê:</strong> capturar handshake exige ver quadros de gerenciamento. <strong>Como verificar:</strong> airodump-ng lista redes próximas.'],
      ['Capture o handshake', 'Deixe a captura no canal/BSSID da sua rede e reconecte o cliente de teste. <strong>Por quê:</strong> o handshake acontece na associação do cliente. <strong>Como verificar:</strong> o airodump indica WPA handshake: BSSID.'],
      ['Avalie a resistência da senha', 'Rode aircrack-ng com uma lista curta contendo a senha real de teste. <strong>Por quê:</strong> mostra que senhas curtas/comuns caem em minutos. <strong>Como verificar:</strong> tempo de descoberta anotado.'],
      ['Compare defesas e documente', 'Teste WPA3, senha longa e PMF (se o roteador permitir) e recomende. <strong>Por quê:</strong> a auditoria existe para melhorar a configuração. <strong>Como verificar:</strong> relatório com antes/depois e recomendações.']
    ],
    check: ['Rede sem fio de laboratório própria usada em todos os testes.', 'Handshake capturado e tempo de quebra da senha de teste medido.', 'Recomendações (WPA3, senha longa, PMF, WPS desligado) documentadas.'],
    errors: ['Capturar handshake de redes de terceiros (violação de privacidade e crime).', 'Esquecer de restaurar o NetworkManager e ficar sem internet após o teste.', 'Usar lista gigante e achar que a senha é forte só porque não caiu em 1 minuto.']
  },
  {
    domain: 'kali', re: /enum4linux|smb|impacket|bloodhound|active directory/,
    title: 'SMB e Active Directory — enumeração autorizada', tool: 'enum4linux / smbclient / Impacket / BloodHound',
    goal: 'Enumerar usuários, grupos e compartilhamentos de um domínio de laboratório e mapear caminhos de privilégio para recomendar correções.',
    pre: `# Controlador de domínio de laboratório (DC01) em rede isolada
enum4linux -a 10.10.10.20 | tee smb-enum.txt
# Sessão anônima: listar compartilhamentos
smbclient -L //10.10.10.20 -N
# Impacket: consultar usuários via SAMR no lab
impacket-samrdump lab.local/operador:SenhaLab@10.10.10.20
# Cuidado com lockout: uma senha errada repetida bloqueia contas reais
# BloodHound: importe a coleta do SharpHound feita no laboratório e analise
# caminhos marcados como "Path" — remova permissões excessivas depois`,
    steps: [
      ['Isole o domínio de laboratório', 'Use um DC de teste (Windows Server eval ou samba). Anote domínio, IP e credenciais de teste. <strong>Por quê:</strong> AD real de terceiros nunca é alvo. <strong>Como verificar:</strong> ping e resolução DNS do domínio de lab funcionam.'],
      ['Enumere SMB e usuários', 'Use enum4linux -a, smbclient -L e impacket-samrdump. <strong>Por quê:</strong> compartilhamentos e contas são as portas de entrada clássicas. <strong>Como verificar:</strong> salve as saídas em smb-enum.txt.'],
      ['Mapeie privilégios com BloodHound', 'Colete os dados no lab com SharpHound e importe; busque caminhos até Domain Admins. <strong>Por quê:</strong> mostra como um usuário comum chegaria ao controle total. <strong>Como verificar:</strong> registre ao menos um caminho encontrado.'],
      ['Identifique permissões excessivas', 'Liste grupos admin, ACLs amplas e senhas em scripts/compartilhamentos. <strong>Por quê:</strong> cada excesso é um caminho de ataque. <strong>Como verificar:</strong> tabela de achados com conta e permissão.'],
      ['Corrija e re-teste', 'Remova da administração local quem não precisa, ative LAPS, segmentação e limite tentativas. <strong>Por quê:</strong> a defesa prática é a conclusão da aula. <strong>Como verificar:</strong> o caminho mapeado deixa de existir após a correção.']
    ],
    check: ['Domínio e DC exclusivamente de laboratório.', 'Usuários, compartilhamentos e um caminho de privilégio documentados.', 'Correções de ACL/grupos aplicadas e re-testadas.'],
    errors: ['Repetir autenticações sem controlar lockout e bloquear contas.', 'Deixar o domínio de lab exposto à internet.', 'Relatar usuários enumerados sem explicar o risco de exposição.']
  },
  {
    domain: 'kali', re: /volatility|autopsy|binwalk|ghidra|radare2|memoria|forense|firmware|reversa|sleuth/,
    title: 'Forense e engenharia reversa — memória, disco e firmware', tool: 'Volatility / Autopsy / Binwalk / Ghidra',
    goal: 'Analisar uma imagem de laboratório preservando a evidência e extrair artefatos que respondam a uma pergunta investigativa.',
    pre: `# Registre o hash ANTES de analisar (cadeia de custódia)
sha256sum imagem-lab.raw | tee cadeia-hash.txt
# Volatility 3: informações da memória e processos
vol -f memoria-lab.raw windows.info
vol -f memoria-lab.raw windows.pslist
vol -f memoria-lab.raw windows.netscan
# Autopsy: crie o caso, adicione a imagem como Data Source (nunca edite o original)
# Binwalk: identifique assinaturas e sistemas de arquivos em firmware
binwalk firmware-lab.bin
# Ghidra: abra o binário em projeto separado e renomeie funções aos poucos`,
    steps: [
      ['Preserve a evidência', 'Calcule SHA-256 da imagem e trabalhe sempre sobre cópia em modo leitura. <strong>Por quê:</strong> sem hash não se prova integridade. <strong>Como verificar:</strong> hash salvo em cadeia-hash.txt e cópia separada.'],
      ['Responda a uma pergunta objetiva', 'Ex.: "qual processo abriu conexão externa?" ou "há arquivo oculto no firmware?". <strong>Por quê:</strong> análise sem pergunta vira garimpo interminável. <strong>Como verificar:</strong> pergunta escrita no início do relatório.'],
      ['Analise memória ou disco', 'No Volatility use windows.pslist, windows.netscan e windows.cmdline; no Autopsy aplique filtros de tipo/linha do tempo. <strong>Por quê:</strong> processos, conexões e arquivos apagados contam a história. <strong>Como verificar:</strong> cada artefato importante salvo como evidência.'],
      ['Extraia e valide artefatos', 'Com Binwalk extraia assinaturas (-e); com Ghidra/radare2 identifique funções e strings relevantes. <strong>Por quê:</strong> a interpretação precisa de evidência extraída e testável. <strong>Como verificar:</strong> artefato extraído tem hash e descrição.'],
      ['Monte o relatório forense', 'Descreva método, ferramentas, achados, limitações e conclusão. <strong>Por quê:</strong> outra pessoa deve poder reproduzir a análise. <strong>Como verificar:</strong> relatório contém hashes, caminhos dos artefatos e data/hora.']
    ],
    check: ['Hash da imagem registrado antes da análise.', 'Pergunta investigativa respondida com artefatos documentados.', 'Relatório com método, achados, limitações e cadeia de custódia.'],
    errors: ['Abrir a evidência original em vez de uma cópia.', 'Concluir sem registrar a origem de cada artefato.', 'Analisar casos reais sem perícia habilitada e autorização legal.']
  },
  {
    domain: 'kali', re: /osint|recon-ng|theharvester|maltego|exiftool|metadados/,
    title: 'OSINT e metadados — coleta ética em fontes abertas', tool: 'theHarvester / Recon-ng / ExifTool / Maltego',
    goal: 'Responder a uma pergunta de inteligência usando apenas fontes públicas, com rastreabilidade completa das fontes.',
    pre: `# 1) Defina a pergunta e o escopo antes de coletar
# 2) theHarvester: e-mails e subdomínios em fontes públicas
theHarvester -d exemplo.com -b public -l 100
# 3) ExifTool: leia metadados de arquivo de laboratório
exiftool foto-lab.jpg
# 4) Remova metadados sensíveis antes de publicar arquivo seu:
exiftool -all= foto-publicar.jpg
# 5) Recon-ng: workspace e módulo de fontes públicas
recon-ng
> workspaces create lab-osint
> marketplace search
# 6) Registre fonte, data, hora e link de cada informação no relatório`,
    steps: [
      ['Defina a pergunta e os limites', 'Ex.: "quais subdomínios públicos a organização de laboratório expõe?". <strong>Por quê:</strong> coleta sem pergunta vira acúmulo inútil de dados. <strong>Como verificar:</strong> pergunta e escopo escritos em uma linha.'],
      ['Use apenas fontes abertas', 'Cadastros, sites, imprensa, registros públicos, redes sociais públicas. <strong>Por quê:</strong> método OSINT exige legalidade e ética — sem contas falsas, senhas vazadas ou engenharia social. <strong>Como verificar:</strong> cada dado tem URL e data de consulta.'],
      ['Corrobore e separe fato de hipótese', 'Compare a mesma informação em duas fontes independentes. <strong>Por quê:</strong> uma fonte única pode estar desatualizada ou errada. <strong>Como verificar:</strong> tabela com dado, fonte 1, fonte 2 e confiança.'],
      ['Analise metadados com cuidado', 'ExifTool mostra GPS, câmera e datas em fotos de teste. <strong>Por quê:</strong> metadados podem expor localização e rotina. <strong>Como verificar:</strong> descreva quais campos foram encontrados e como removê-los (-all=).'],
      ['Entregue relatório rastreável', 'Estruture achados, fontes, limitações e recomendações de proteção digital. <strong>Por quê:</strong> o produto do OSINT é a análise com fonte, não a coleta bruta. <strong>Como verificar:</strong> toda afirmação tem referência.'],
    ],
    check: ['Pergunta e escopo definidos antes da coleta.', 'Somente fontes públicas e lícitas usadas, com URL e data.', 'Achados corroborados, com fato separado de inferência.'],
    errors: ['Usar dados vazados ou criar perfis falsos (invasão de privacidade).', 'Publicar dados pessoais desnecessários (violação da LGPD).', 'Relatar conclusão sem citar a fonte rastreável.']
  },
  {
    domain: 'kali', re: /laboratorio|escopo|autorizacao|relatorio|cvss|etica|carreira|instalacao|snapshot|kali em maquina|portfolio|lynis|hardening|openvas|vulnerabilidade|remediacao|curl|\bhttp\b|gitleaks|segredo|netcat|banner|\bgit\b/,
    title: 'Laboratório, escopo e relatório de pentest', tool: 'Kali Linux em laboratório isolado',
    goal: 'Montar o laboratório isolado, registrar autorização/escopo e produzir um relatório de pentest com pontuação CVSS.',
    pre: `# Estrutura mínima de relatório de pentest
# 1. Resumo executivo (para decisores, sem jargão)
# 2. Escopo e regras de engajamento (autorização, alvos, janela, contato)
# 3. Metodologia e ferramentas (Nmap, Burp, etc.) + data/hora
# 4. Achados: título, ativo, evidência, severidade CVSS, impacto
# 5. Remediação recomendada e referências (CWE/OWASP)
# 6. Anexos: saídas brutas, linha do tempo e snapshots
# Dica de CVSS 3.1: AV (rede/adjacente/local/físico), AC (complexidade),
# PR (privilégios), UI (interação), S (escopo), C/I/A (impacto).`,
    steps: [
      ['Monte o laboratório isolado', 'VM Kali + VM alvo em rede host-only/NAT, snapshot antes de cada prática e nenhum serviço exposto à internet. <strong>Por quê:</strong> você pode testar sem afetar terceiros. <strong>Como verificar:</strong> ip -br addr mostra IPs da rede interna somente.'],
      ['Formalize escopo e autorização', 'Escreva alvos, exclusões, janela de teste, contato de emergência e regras de engajamento. <strong>Por quê:</strong> autorização é o que separa pentest de crime. <strong>Como verificar:</strong> documento com data e assinatura (mesmo que fictício no lab).'],
      ['Documente cada teste com evidência', 'Salve comando, saída, horário e ativo em evidencias/. <strong>Por quê:</strong> achado sem evidência não é auditável. <strong>Como verificar:</strong> cada achado referencia um arquivo de evidência.'],
      ['Calcule a severidade com CVSS', 'Atribua as métricas base e calcule a nota; explique o impacto ao negócio em linguagem clara. <strong>Por quê:</strong> prioriza o que corrigir primeiro. <strong>Como verificar:</strong> vetor CVSS anotado ao lado de cada achado.'],
      ['Recomende, re-teste e arquive', 'Sugira correções específicas, teste após a correção e guarde lições aprendidas. <strong>Por quê:</strong> o objetivo é reduzir risco. <strong>Como verificar:</strong> relatório com status corrigido/pendente por achado.']
    ],
    check: ['Laboratório isolado com snapshots e sem exposição à internet.', 'Escopo e autorização registrados antes dos testes.', 'Relatório com resumo executivo, achados em CVSS, evidências, remediação e re-teste.'],
    errors: ['Testar sem autorização escrita (crime de invasão de dispositivo informático).', 'Entregar saída bruta da ferramenta sem análise.', 'Expor o laboratório na internet e permitir uso por terceiros.']
  }
);

// ================= SERVIDORES & INFRAESTRUTURA =================
PRACTICAL_RECIPES.push(
  {
    domain: 'servidores', re: /\bssh\b|chaves.*tunel|acesso seguro/,
    title: 'SSH seguro — chaves, hardening e túnel', tool: 'OpenSSH',
    goal: 'Habilitar acesso SSH por chave em um servidor de laboratório, desativar senha/root e criar um túnel local para serviço interno.',
    pre: `# No servidor de laboratório (Ubuntu/Debian)
sudo apt install -y openssh-server
sudo useradd -m -s /bin/bash operador && sudo passwd operador
sudo mkdir -p /home/operador/.ssh && sudo chmod 700 /home/operador/.ssh
# No cliente: gere chave ed25519 e envie a pública
ssh-keygen -t ed25519 -C "operador@lab"
ssh-copy-id operador@10.10.10.30
# /etc/ssh/sshd_config: PasswordAuthentication no / PermitRootLogin no
sudo sshd -t && sudo systemctl reload ssh
# Túnel local para um banco que escuta só em 127.0.0.1:5432
ssh -L 5433:127.0.0.1:5432 operador@10.10.10.30`,
    steps: [
      ['Crie o usuário de trabalho', 'Adicione um usuário com sudo sob demanda e chave ed25519. <strong>Por quê:</strong> evitar root direto reduz o impacto de um vazamento. <strong>Como verificar:</strong> ssh operador@10.10.10.30 conecta pedindo a chave.'],
      ['Desative senha e login de root', 'Edite sshd_config com PasswordAuthentication no e PermitRootLogin no. <strong>Por quê:</strong> remove força bruta e um alvo óbvio. <strong>Como verificar:</strong> sshd -t antes do reload e teste de login com senha falhando.'],
      ['Use túnel para serviços internos', 'ssh -L 5433:127.0.0.1:5432 encaminha sua porta local para o banco no servidor. <strong>Por quê:</strong> o banco não precisa ficar exposto. <strong>Como verificar:</strong> conecte localmente em 127.0.0.1:5433.'],
      ['Registre e proteja', 'Ative fail2ban/UFW, registre acesso no relatório e guarde a chave privada com permissão 600. <strong>Por quê:</strong> boa prática é defesa em camadas. <strong>Como verificar:</strong> ls -l ~/.ssh/id_ed25519 mostra -r-------- e ufw status permite só SSH.']
    ],
    check: ['Acesso por chave funcionando e login por senha desativado.', 'sshd -t validado antes do reload.', 'Túnel local testado para o serviço interno e UFW ativo.'],
    errors: ['Abrir SSH para 0.0.0.0 com senha fraca e root liberado.', 'Recarregar o sshd sem testar (sshd -t) e perder o acesso.', 'Versionar chave privada no Git (vazamento imediato).']
  },
  {
    domain: 'servidores', re: /systemd|processos|servicos/,
    title: 'systemd — criando e operando um serviço', tool: 'systemd',
    goal: 'Transformar uma aplicação em serviço systemd com usuário dedicado, reinício automático e logs consultáveis.',
    pre: `# /etc/systemd/system/minha-app.service
[Unit]
Description=Minha aplicação de laboratório
After=network.target

[Service]
User=operador
WorkingDirectory=/opt/minha-app
ExecStart=/usr/bin/python3 /opt/minha-app/app.py
Restart=on-failure
RestartSec=3

[Install]
WantedBy=multi-user.target

# Comandos:
sudo systemctl daemon-reload
sudo systemctl enable --now minha-app
sudo systemctl status minha-app --no-pager
journalctl -u minha-app -n 50 --no-pager`,
    steps: [
      ['Crie a unit com usuário dedicado', 'Escreva o arquivo .service em /etc/systemd/system com User=operador e caminhos absolutos. <strong>Por quê:</strong> evita rodar aplicação como root. <strong>Como verificar:</strong> systemd-analyze verify minha-app.service sem erros.'],
      ['Recarregue e ative', 'daemon-reload lê a nova unit; enable --now liga já e no boot. <strong>Por quê:</strong> o serviço precisa voltar sozinho após reinício do servidor. <strong>Como verificar:</strong> systemctl is-enabled minha-app retorna enabled.'],
      ['Verifique status e logs', 'Leia systemctl status e journalctl -u minha-app -n 50. <strong>Por quê:</strong> status mostra o estado e os últimos logs mostram a causa de falhas. <strong>Como verificar:</strong> o serviço aparece active (running) sem erros.'],
      ['Teste falha e reinício', 'Mate o processo (kill) e veja Restart=on-failure agir. <strong>Por quê:</strong> mostra a resiliência configurada. <strong>Como verificar:</strong> o PID muda e o serviço volta ativo.'],
      ['Documente a unit', 'Anote caminho, usuário, porta e como consultar logs no runbook. <strong>Por quê:</strong> operação precisa saber diagnosticar. <strong>Como verificar:</strong> outra pessoa reinicia e checa o serviço só com o runbook.']
    ],
    check: ['Unit criada com usuário dedicado e caminhos absolutos.', 'systemctl is-enabled = enabled e is-active = active.', 'Logs consultados via journalctl e teste de reinício validado.'],
    errors: ['ExecStart com caminho relativo (systemd não usa seu shell).', 'Editar a unit sem daemon-reload e achar que não funcionou.', 'Rodar a aplicação como root sem necessidade.']
  },
  {
    domain: 'servidores', re: /nginx|proxy reverso|virtual hosts|balanceador|site estatico/,
    title: 'Nginx — site, proxy reverso e validação', tool: 'Nginx',
    goal: 'Publicar um site estático e encaminhar /api/ para uma aplicação local, com validação de sintaxe e teste por Host.',
    pre: `sudo apt install -y nginx
sudo mkdir -p /var/www/lab && echo "ok" | sudo tee /var/www/lab/index.html
# /etc/nginx/sites-available/lab
server {
    listen 80;
    server_name lab.local;
    root /var/www/lab;
    index index.html;
    location /api/ { proxy_pass http://127.0.0.1:8000/; }
}
sudo ln -s /etc/nginx/sites-available/lab /etc/nginx/sites-enabled/lab
sudo nginx -t && sudo systemctl reload nginx
curl -i -H "Host: lab.local" http://127.0.0.1/
# Logs para diagnóstico:
sudo tail -n 20 /var/log/nginx/error.log`,
    steps: [
      ['Crie o virtual host', 'Defina server_name, root e index para o site de laboratório. <strong>Por quê:</strong> virtual hosts permitem vários sites no mesmo servidor. <strong>Como verificar:</strong> nginx -t aponta syntax is ok.'],
      ['Ative o site e recarregue', 'Crie o symlink em sites-enabled e use reload (sem queda) após nginx -t. <strong>Por quê:</strong> testar antes evita derrubar o servidor inteiro. <strong>Como verificar:</strong> systemctl is-active nginx = active.'],
      ['Teste com cabeçalho Host', 'curl -i -H "Host: lab.local" http://127.0.0.1/ simula o domínio sem DNS. <strong>Por quê:</strong> isola o teste do DNS. <strong>Como verificar:</strong> resposta HTTP 200 e corpo correto.'],
      ['Configure o proxy reverso', 'location /api/ com proxy_pass para a aplicação local na porta 8000. <strong>Por quê:</strong> a aplicação não fica exposta diretamente. <strong>Como verificar:</strong> curl para /api/ retorna a resposta da aplicação e aparece no log de acesso.'],
      ['Adicione TLS e logs', 'Use Certbot com um domínio real de teste e monitore error.log/access.log. <strong>Por quê:</strong> HTTPS é padrão e logs são seu diagnóstico. <strong>Como verificar:</strong> https responde com certificado válido e redirect 301 de http.']
    ],
    check: ['nginx -t sem erros e serviço ativo após reload.', 'Site responde 200 com Host correto e /api/ chega à aplicação.', 'TLS configurado (quando houver domínio) e logs monitorados.'],
    errors: ['Recarregar sem nginx -t e deixar o serviço fora do ar.', 'Esquecer o symlink em sites-enabled e o site não subir.', 'Passar o proxy sem barra final e quebrar os caminhos da API.']
  },
  {
    domain: 'servidores', re: /ufw|iptables|firewall|fail2ban/,
    title: 'Firewall e fail2ban — política padrão de negar', tool: 'UFW / iptables / fail2ban',
    goal: 'Aplicar firewall com negação padrão, liberar apenas SSH/HTTP/HTTPS e bloquear força bruta com fail2ban.',
    pre: `sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable && sudo ufw status numbered
# fail2ban contra SSH
sudo apt install -y fail2ban
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
# Ver regras e tentativas bloqueadas:
sudo iptables -L -n --line-numbers
sudo journalctl -u fail2ban -n 30 --no-pager`,
    steps: [
      ['Defina a política padrão', 'Default deny incoming e allow outgoing antes de qualquer regra. <strong>Por quê:</strong> minimize a superfície: só entra o que é necessário. <strong>Como verificar:</strong> ufw status verbose mostra Default: deny (incoming).'],
      ['Libere apenas o essencial', 'OpenSSH primeiro (para não se trancar fora), depois 80/443. <strong>Por quê:</strong> cada porta aberta é um serviço a proteger. <strong>Como verificar:</strong> ufw status numbered lista somente essas regras.'],
      ['Ative e teste de fora', 'Ative o UFW e teste conexões do cliente; portas não liberadas devem dar timeout. <strong>Por quê:</strong> valida a política na prática. <strong>Como verificar:</strong> nmap do cliente mostra só 22/80/443 abertas.'],
      ['Instale e configure fail2ban', 'Ative a jail sshd e verifique com fail2ban-client status sshd. <strong>Por quê:</strong> derruba tentativas repetidas de senha/força bruta. <strong>Como verificar:</strong> após tentativas erradas o IP aparece como banned.'],
      ['Documente e monitore', 'Anote regras, portas e logs no runbook. <strong>Por quê:</strong> mudanças de firewall sem registro quebram serviços. <strong>Como verificar:</strong> runbook com comando de restauração (ufw disable) em caso de erro.']
    ],
    check: ['Default deny incoming ativo e apenas portas necessárias liberadas.', 'Acesso SSH preservado após ativar o firewall.', 'fail2ban ativo com jail sshd e bloqueio verificado.'],
    errors: ['Ativar UFW sem liberar SSH e perder o acesso ao servidor.', 'Liberar o banco de dados (5432/3306) para a internet.', 'Não registrar as regras para o próximo plantão.']
  },
  {
    domain: 'servidores', re: /bind|dns|dhcp|dnsmasq/,
    title: 'DNS e DHCP — zona local e resolução', tool: 'BIND9 / dnsmasq',
    goal: 'Criar a zona lab.local no BIND9 com registros A/CNAME válidos e testar a resolução com dig.',
    pre: `sudo apt install -y bind9 bind9utils
# /etc/bind/named.conf.local
zone "lab.local" {
    type master;
    file "/etc/bind/db.lab.local";
};
# /etc/bind/db.lab.local (SOA + NS + A + CNAME)
@   IN SOA ns1.lab.local. admin.lab.local. (2026010101 3600 600 86400 300)
@   IN NS  ns1.lab.local.
ns1 IN A   10.10.10.30
www IN A   10.10.10.30
api IN CNAME www.lab.local.
# Validação e teste
sudo named-checkconf
sudo named-checkzone lab.local /etc/bind/db.lab.local
sudo systemctl restart bind9
dig @127.0.0.1 www.lab.local +short`,
    steps: [
      ['Declare a zona', 'Em named.conf.local, aponte a zona lab.local para o arquivo de dados. <strong>Por quê:</strong> sem declaração o BIND não responde por ela. <strong>Como verificar:</strong> named-checkconf sem erros.'],
      ['Monte os registros', 'SOA com número de série, NS, registros A e CNAME. <strong>Por quê:</strong> SOA/NS são obrigatórios e CNAME aponta apelidos. <strong>Como verificar:</strong> named-checkzone retorna zone lab.local/IN: loaded serial.'],
      ['Recarregue e consulte', 'Reinicie o bind9 e use dig @127.0.0.1 para consultar direto no servidor. <strong>Por quê:</strong> testar no próprio DNS isola problema de rede. <strong>Como verificar:</strong> www.lab.local retorna 10.10.10.30 e api retorna o CNAME.'],
      ['Configure o cliente', 'Aponte o cliente para usar 10.10.10.30 como DNS e teste a resolução. <strong>Por quê:</strong> valida o caminho completo. <strong>Como verificar:</strong> dig www.lab.local @10.10.10.30 +short pelo cliente.'],
      ['Aumente o serial ao mudar', 'A cada alteração de zona incremente o serial do SOA antes de recarregar. <strong>Por quê:</strong> secundários detectam mudanças pelo serial. <strong>Como verificar:</strong> serial no arquivo maior que o anterior.']
    ],
    check: ['named-checkconf e named-checkzone passam sem erro.', 'dig retorna os registros A e CNAME esperados.', 'Cliente configurado usando o DNS de laboratório.']
    , errors: ['Esquecer ponto final nos FQDNs (named interpreta como relativo e duplica a zona).', 'Alterar a zona sem incrementar o serial do SOA.', 'Abrir recursão do BIND para a internet sem necessidade.']
  },
  {
    domain: 'servidores', re: /docker|compose/,
    title: 'Docker e Compose — imagem enxuta, volume e rede', tool: 'Docker / Docker Compose',
    goal: 'Conteinerizar uma aplicação simples com imagem enxuta, rodar via Compose com banco e volume persistente, e publicar apenas a porta necessária.',
    pre: `# Dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER 1000:1000
EXPOSE 8000
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
# Build e execução com reinício automático
docker build -t minha-api:1.0 .
docker run -d --name api --restart unless-stopped -p 127.0.0.1:8000:8000 minha-api:1.0
# docker-compose.yml: api + banco com volume persistente
services:
  api:
    build: .
    ports: ["127.0.0.1:8000:8000"]
    depends_on: [db]
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: senha-lab
    volumes: ["pgdata:/var/lib/postgresql/data"]
volumes:
  pgdata:`,
    steps: [
      ['Escreva o Dockerfile mínimo', 'Use imagem slim fixada, copie requirements antes do código e rode como usuário não-root. <strong>Por quê:</strong> builds em cache e containers menos vulneráveis. <strong>Como verificar:</strong> docker build termina sem erro.'],
      ['Rode publicando só em localhost', '-p 127.0.0.1:8000:8000 limita o acesso à máquina; o banco não publica porta. <strong>Por quê:</strong> expor porta 0.0.0.0 em nuvem abre o serviço para a internet. <strong>Como verificar:</strong> docker ps mostra a porta 127.0.0.1:8000.'],
      ['Crie o Compose com volume', 'Defina serviços api e db, volume pgdata e depends_on. <strong>Por quê:</strong> dados do banco precisam persistir entre recriações. <strong>Como verificar:</strong> docker compose up -d e docker compose ps com ambos saudáveis.'],
      ['Teste persistência e logs', 'Recrie o container da API e confirme que os dados do banco continuam; leia docker compose logs. <strong>Por quê:</strong> volume sem teste é suposição. <strong>Como verificar:</strong> dado criado antes do restart continua lá depois.'],
      ['Limpe e documente', 'Use docker compose down (sem -v para preservar dados) e documente imagens, portas e volumes. <strong>Por quê:</strong> operação precisa saber o que é descartável. <strong>Como verificar:</strong> runbook lista comandos e volumes.']
    ],
    check: ['Imagem construída com usuário não-root e tag fixa.', 'Portas publicadas apenas em 127.0.0.1; banco sem porta pública.', 'Volume persistente testado após recriação e logs verificados.'],
    errors: ['Publicar -p 8000:8000 em nuvem sem firewall e expor a API.', 'Usar :latest sem fixar versão e quebrar deploys.', 'Rodar docker compose down -v e apagar o volume de dados.']
  },
  {
    domain: 'servidores', re: /kubernetes|pods|deployments|services/,
    title: 'Kubernetes — Deployment e Service na prática', tool: 'kubectl / Kubernetes',
    goal: 'Implantar uma API em cluster local (kind/minikube/k3s), escalar réplicas, ver logs e testar rollback.',
    pre: `# deployment.yaml (laboratório)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels: { app: api }
  template:
    metadata:
      labels: { app: api }
    spec:
      containers:
      - name: api
        image: minha-api:1.0
        ports: [{ containerPort: 8000 }]
---
apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  selector: { app: api }
  ports: [{ port: 80, targetPort: 8000 }]
# kubectl apply -f deployment.yaml
# kubectl get pods,svc && kubectl logs deploy/api
# kubectl scale deploy/api --replicas=4
# kubectl port-forward svc/api 8080:80`,
    steps: [
      ['Prepare o cluster local', 'Use kind, minikube ou k3s e confirme kubectl get nodes. <strong>Por quê:</strong> praticar sem custo de nuvem. <strong>Como verificar:</strong> o nó aparece Ready.'],
      ['Aplique o Deployment', 'kubectl apply -f deployment.yaml cria 2 réplicas com labels. <strong>Por quê:</strong> o Deployment mantém o estado desejado. <strong>Como verificar:</strong> kubectl get pods mostra 2 pods Running.'],
      ['Exponha com Service e teste', 'Service com selector app: api e port-forward 8080:80. <strong>Por quê:</strong> pods mudam de IP; o Service dá endereço estável. <strong>Como verificar:</strong> curl localhost:8080 responde.'],
      ['Escale, leia logs e faça rollback', 'kubectl scale, kubectl logs e kubectl rollout undo. <strong>Por quê:</strong> operar é escalar, diagnosticar e voltar atrás. <strong>Como verificar:</strong> réplicas mudam e o rollout history registra revisões.'],
      ['Documente recursos e limites', 'Anote namespace, imagens, portas e comandos no runbook. <strong>Por quê:</strong> sem isso o cluster vira caixa-preta. <strong>Como verificar:</strong> kubectl get all -n laboratorio confere com o runbook.']
    ],
    check: ['Deployment com 2 réplicas Running e Service respondendo.', 'Escala e rollback testados com saída registrada.', 'Runbook com namespace, imagens e comandos de diagnóstico.'],
    errors: ['Usar :latest e não saber qual versão está rodando.', 'Service sem selector correto (endpoints vazios).', 'Aplicar em cluster compartilhado sem namespace próprio.']
  },
  {
    domain: 'servidores', re: /postgres|mysql|mariadb|redis|banco/,
    title: 'Banco de dados em produção — usuário, backup e restauração', tool: 'PostgreSQL / MySQL',
    goal: 'Criar banco e usuário com privilégio mínimo, gerar backup lógico e comprovar a restauração em um banco novo.',
    pre: `# PostgreSQL no laboratório
sudo apt install -y postgresql
sudo -u postgres psql -c "CREATE USER app WITH PASSWORD 'SenhaLab';"
sudo -u postgres psql -c "CREATE DATABASE appdb OWNER app;"
sudo -u postgres psql -d appdb -c "CREATE TABLE itens (id serial PRIMARY KEY, nome text NOT NULL);"
# Backup lógico e teste real de restauração
pg_dump -Fc appdb > appdb-$(date +%F).dump
createdb appdb_restore
pg_restore -d appdb_restore appdb-$(date +%F).dump
# Confira os dados restaurados:
psql -d appdb_restore -c "SELECT count(*) FROM itens;"
# Segurança: listen_addresses local e porta 5432 fechada no firewall`,
    steps: [
      ['Instale e crie usuário/banco', 'Crie o papel app e o banco appdb com dono app. <strong>Por quê:</strong> a aplicação não deve usar o superusuário postgres. <strong>Como verificar:</strong> psql com app conecta ao appdb.'],
      ['Modele a tabela mínima', 'Crie a tabela com chave primária e NOT NULL e insira 2 registros de teste. <strong>Por quê:</strong> dados para validar o backup. <strong>Como verificar:</strong> SELECT mostra os registros.'],
      ['Gere o backup lógico', 'pg_dump -Fc gera formato custom compacto. <strong>Por quê:</strong> permite restauração seletiva com pg_restore. <strong>Como verificar:</strong> arquivo .dump existe e tem tamanho > 0.'],
      ['Restaure e compare', 'Crie appdb_restore e restaure o dump; conte registros. <strong>Por quê:</strong> backup que nunca foi restaurado não é backup. <strong>Como verificar:</strong> contagem igual à do banco original.'],
      ['Feche o acesso e documente', 'Mantenha listen_addresses local, firewall bloqueando 5432 e runbook com comando de restauração. <strong>Por quê:</strong> banco exposto é um dos maiores riscos. <strong>Como verificar:</strong> ss -tulpn mostra 5432 em 127.0.0.1 e o runbook está completo.']
    ],
    check: ['Usuário de aplicação sem superusuário e banco criado.', 'Backup gerado e restaurado com contagem conferida.', 'Porta do banco não exposta e runbook de restauração escrito.'],
    errors: ['Usar postgres/superusuário na aplicação.', 'Nunca testar a restauração do backup.', 'Abrir 5432/3306 para a internet sem TLS e firewall.']
  },
  {
    domain: 'servidores', re: /backup|rsync|cron|restauracao|rto|rpo|contingencia/,
    title: 'Backup com rsync, cron e restauração testada', tool: 'rsync / cron',
    goal: 'Automatizar backup incremental diário com retenção e provar a restauração de um arquivo apagado.',
    pre: `# ORIGEM=/var/www/lab  DESTINO=/backup/lab
mkdir -p "$DESTINO"
DESTINO_DIA="$DESTINO/$(date +%F)"
LINK="--link-dest=$DESTINO/$(date -d yesterday +%F)"
# 1º backup: copia tudo; dias seguintes usam hardlinks do dia anterior
rsync -aHAX --delete $LINK "$ORIGEM/" "$DESTINO_DIA/"
# Agendar no cron (crontab -e): todo dia às 02:30
# 30 2 * * * /usr/local/bin/backup-lab.sh >> /var/log/backup-lab.log 2>&1
# TESTE de restauração: copie de volta para /tmp e compare
rsync -a "$DESTINO_DIA/" /tmp/restauracao-lab/
diff -r "$ORIGEM" /tmp/restauracao-lab/ && echo "RESTAURACAO OK"`,
    steps: [
      ['Defina RPO e RTO', 'Escreva de quanto em quanto tempo o backup roda (RPO) e em quanto tempo restaurar (RTO). <strong>Por quê:</strong> orienta a frequência e o teste. <strong>Como verificar:</strong> valores anotados no runbook.'],
      ['Crie o script de backup', 'Use rsync -aHAX com --link-dest para incremental e --delete para refletir exclusões. <strong>Por quê:</strong> economiza espaço mantendo versões diárias. <strong>Como verificar:</strong> execute à mão e veja a pasta do dia criada.'],
      ['Agende com cron ou systemd timer', 'Adicione a linha no crontab e registre a saída em log. <strong>Por quê:</strong> backup manual é esquecido. <strong>Como verificar:</strong> aguarde a execução ou rode a linha do cron manualmente.'],
      ['Teste a restauração', 'Restaure um arquivo para /tmp e compare com diff. <strong>Por quê:</strong> o teste prova que o backup é utilizável. <strong>Como verificar:</strong> diff sem diferenças e mensagem RESTAURACAO OK.'],
      ['Guarde cópia externa e monitore', 'Envie uma cópia para outro local (outro servidor/nuvem) e crie alerta se o backup falhar. <strong>Por quê:</strong> backup no mesmo disco não protege contra incêndio/ransomware. <strong>Como verificar:</strong> cópia externa existe e alerta configurado.']
    ],
    check: ['Script incremental testado manualmente com log.', 'Agendamento no cron/timer ativo e registrado.', 'Restauração comparada com diff e cópia externa configurada.'],
    errors: ['Nunca testar a restauração (backup só existe de verdade quando restaura).', 'Guardar backup apenas no mesmo servidor/disco.', 'Usar rsync --delete sem conferir a origem (pode apagar o destino errado).']
  },
  {
    domain: 'servidores', re: /prometheus|grafana|zabbix|logs|journald|rsyslog|monitor/,
    title: 'Monitoramento e logs — métricas, alertas e diagnóstico', tool: 'Prometheus / Grafana / journald',
    goal: 'Coletar métricas e logs de um servidor de laboratório, criar uma consulta e um alerta simples e diagnosticar um incidente simulado.',
    pre: `# Logs do sistema e de um serviço
journalctl -u nginx -n 100 --no-pager
journalctl -u nginx --since "1 hour ago" -p err
# Prometheus + node_exporter com Docker (laboratório)
docker run -d --name prometheus -p 127.0.0.1:9090:9090 \\
  -v "$PWD/prometheus.yml:/etc/prometheus/prometheus.yml" prom/prometheus
# prometheus.yml
scrape_configs:
  - job_name: node
    static_configs:
      - targets: ["10.10.10.30:9100"]
# Consulta PromQL: uso de CPU por modo
# rate(node_cpu_seconds_total{mode!="idle"}[5m])
# Alerta (exemplo): disponibilidade do alvo
# up == 0`,
    steps: [
      ['Centralize logs primeiro', 'Use journalctl para serviços systemd e configure rsyslog para centralizar. <strong>Por quê:</strong> sem logs não há diagnóstico. <strong>Como verificar:</strong> journalctl -u nginx mostra eventos recentes.'],
      ['Instale o exportador de métricas', 'node_exporter no servidor alvo e Prometheus coletando em :9100. <strong>Por quê:</strong> métricas objetivas mostram tendência antes da falha. <strong>Como verificar:</strong> Targets no Prometheus mostram o alvo UP.'],
      ['Crie uma consulta útil', 'Use rate(node_cpu_seconds_total{mode!="idle"}[5m]) e memória disponível. <strong>Por quê:</strong> consulta certa responde a pergunta operacional. <strong>Como verificar:</strong> o gráfico no Grafana mostra a métrica ao longo do tempo.'],
      ['Configure um alerta', 'Alerta de alvo down (up == 0) e disco > 85%. <strong>Por quê:</strong> monitorar sem alertar é só enfeite. <strong>Como verificar:</strong> pare o node_exporter e receba o alerta.'],
      ['Simule um incidente e diagnostique', 'Pare o nginx, encontre o erro no journal e no alerta, corrija e registre o post-mortem. <strong>Por quê:</strong> treina o ciclo real de operação. <strong>Como verificar:</strong> timeline do incidente documentada.']
    ],
    check: ['Logs de serviço consultáveis via journalctl/centralizados.', 'Prometheus com alvo UP e gráfico de CPU no Grafana.', 'Alerta testado (alvo down) e post-mortem de incidente simulado.'],
    errors: ['Monitorar sem alertas ou alertas sem teste.', 'Coletar métricas demais e nunca olhar (ruído).', 'Expor Prometheus/Grafana sem autenticação na internet.']
  },
  {
    domain: 'servidores', re: /ansible|terraform|ci\/cd|github actions|gitlab|versionamento|segredo|variavel de ambiente/,
    title: 'Automação — Ansible idempotente e pipeline CI/CD', tool: 'Ansible / Git / GitHub Actions',
    goal: 'Provisionar um servidor web com playbook idempotente validado por --check e versionado no Git com pipeline de lint.',
    pre: `# ansible/inventory.ini
[web]
10.10.10.30 ansible_user=operador
# ansible/playbook.yml
- hosts: web
  become: true
  tasks:
    - name: Atualizar cache do apt
      apt: { update_cache: true, cache_valid_time: 3600 }
    - name: Instalar nginx
      apt: { name: nginx, state: present }
    - name: Serviço habilitado e ativo
      systemd: { name: nginx, enabled: true, state: started }
# Valide antes de aplicar:
ansible-playbook -i ansible/inventory.ini ansible/playbook.yml --check
ansible-playbook -i ansible/inventory.ini ansible/playbook.yml
# Rode de novo: changed=0 (idempotência)`,
    steps: [
      ['Monte inventário e playbook', 'Separe hosts por grupo e descreva o estado desejado em tarefas declarativas. <strong>Por quê:</strong> o mesmo playbook serve para 1 ou 100 servidores. <strong>Como verificar:</strong> ansible-inventory --list mostra o grupo web.'],
      ['Valide com --check', 'Rode o playbook em modo simulação antes de aplicar. <strong>Por quê:</strong> mostra o que mudaria sem alterar nada. <strong>Como verificar:</strong> o resumo mostra as tarefas que seriam executadas.'],
      ['Aplique e comprove idempotência', 'Execute duas vezes: a segunda deve terminar com changed=0. <strong>Por quê:</strong> idempotência é a base da automação confiável. <strong>Como verificar:</strong> segundo run sem mudanças e nginx ativo no destino.'],
      ['Versione no Git', 'Commit do inventário, playbook e README; nunca segrede em texto puro (use ansible-vault). <strong>Por quê:</strong> histórico e revisão de mudanças. <strong>Como verificar:</strong> git log mostra commits e o vault está criptografado.'],
      ['Crie o pipeline de CI', 'No GitHub Actions, rode ansible-lint e ansible-playbook --syntax-check a cada push. <strong>Por quê:</strong> erro de sintaxe descoberto antes de produção. <strong>Como verificar:</strong> o check verde aparece no Pull Request.']
    ],
    check: ['Playbook idempotente: segunda execução com changed=0.', 'Segredos protegidos com ansible-vault (fora do texto puro).', 'Pipeline de lint/syntax-check rodando no GitHub Actions.'],
    errors: ['Usar comandos shell quando existe módulo idempotente.', 'Comitar senhas/chaves no inventário.', 'Aplicar sem --check em servidor existente e quebrar configuração.']
  },
  {
    domain: 'servidores', re: /tls|certbot|lets|vpn|wireguard|openvpn|raid|lvm|hardening|samba|nfs|ldap|kvm|proxmox|vps|runbook|capacidade|documentacao|tcp\/ip|sub-redes|vlan|modelo osi|roteamento|apache|permiss|usuario|diretorio|linux/,
    title: 'Hardening, TLS e operação — checklist de produção', tool: 'Linux / Certbot / WireGuard',
    goal: 'Aplicar um checklist de endurecimento em servidor de laboratório (usuário, firewall, TLS, backup de /etc) e documentar o runbook.',
    pre: `# Checklist de hardening de servidor Linux (laboratório)
sudo apt update && sudo apt -y upgrade
sudo adduser deploy && sudo usermod -aG sudo deploy
sudo ufw default deny incoming
sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable
# TLS gratuito com Certbot (precisa de domínio real apontando para o servidor)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d lab.exemplo.com --redirect --agree-tos -m admin@exemplo.com
sudo certbot renew --dry-run
# Backup de /etc antes de qualquer mudança:
sudo tar czf /root/etc-backup-$(date +%F).tgz /etc
# Auditoria rápida com Lynis (instale pelo repositório do sistema)
sudo lynis audit system | tail -n 20`,
    steps: [
      ['Atualize e crie usuário de trabalho', 'Upgrade do sistema e usuário deploy no grupo sudo. <strong>Por quê:</strong> corrige vulnerabilidades e elimina uso de root. <strong>Como verificar:</strong> apt list --upgradable vazio e id deploy mostra sudo.'],
      ['Aplique o firewall mínimo', 'Default deny, libere SSH, 80 e 443. <strong>Por quê:</strong> reduz superfície de ataque. <strong>Como verificar:</strong> ufw status verbose e um scan externo só veem essas portas.'],
      ['Ative TLS e renovação', 'Certbot configura HTTPS e redirect; renew --dry-run testa a renovação. <strong>Por quê:</strong> certificado expirado derruba o serviço e assusta usuários. <strong>Como verificar:</strong> https abre sem aviso e o dry-run termina com sucesso.'],
      ['Faça backup da configuração e audite', 'Compacte /etc antes de mudar e rode Lynis para achar pontos fracos. <strong>Por quê:</strong> rollback rápido e visão objetiva do hardening. <strong>Como verificar:</strong> arquivo .tgz criado e relatório do Lynis com itens anotados.'],
      ['Documente o runbook', 'Escreva: como acessar, portas abertas, onde ficam logs, backups e como reverter. <strong>Por quê:</strong> operação sem runbook depende de memória. <strong>Como verificar:</strong> outra pessoa executa o runbook e obtém o mesmo resultado.']
    ],
    check: ['Sistema atualizado, usuário deploy com sudo e root SSH bloqueado.', 'UFW ativo com apenas portas necessárias e TLS válido com renovação testada.', 'Backup de /etc, auditoria Lynis e runbook de operação escritos.'],
    errors: ['Ativar firewall sem liberar SSH e se trancar fora do servidor.', 'Esquecer de testar a renovação do certificado.', 'Mudar configurações sem backup de /etc nem plano de rollback.']
  }
);
