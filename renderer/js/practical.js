/* ============ PRÁTICAS PROFISSIONAIS (motor dos laboratórios) ============
   Dá aos laboratórios das aulas geradas um roteiro de prática de verdade:
   - PRACTICAL_FRAMES: método passo a passo por área (Medicina, Kali,
     Servidores, Ferramentas, Termux, OSINT, FBI e método geral), com
     materiais, segurança, "por que" e "como verificar" em cada etapa,
     plano de trabalho e diagnóstico de problemas.
   - PRACTICAL_RECIPES (data-practices.js, data-practices-2.js e
     data-practices-3.js): receitas específicas por tema (nmap, nginx,
     anamnese, argparse, zsh, google dorks...), com comandos, configuração
     ou código reais e comentados + critérios de aceite.
   - practicalFor(course, topic) escolhe a receita aplicável; quando não há
     receita, university.js usa o frame da área + o material real da aula.
   Tudo é determinístico e funciona no browser e nos testes (vm).
   Conteúdo educativo: práticas clínicas, de segurança e de infraestrutura
   exigem ambiente autorizado, supervisão e conformidade legal.
======================================================================= */

const PRACTICAL_RECIPES = [];

const PRACTICAL_FRAMES = {
  medicina: {
    name: 'Roteiro de prática clínica simulada',
    safety: 'Prática educativa com dados fictícios. Nunca use dados reais de pacientes fora de ambiente autorizado; condutas em pacientes reais exigem profissional habilitado e supervisão.',
    materials: 'Avental, estetoscópio, esfigmomanômetro, termômetro, oxímetro, lanterna, cronômetro, formulário de anamnese, prontuário fictício e caderno de registro.',
    steps: [
      ['Prepare o cenário e o paciente simulado', 'Escolha um caso fictício ligado a <strong>{T}</strong> (colega ou manequim), defina idade, sexo, queixa e sinais esperados. Por quê: simular antes de atender reduz erros e treina comunicação. Verifique: roteiro escrito em uma página, ambiente silencioso e material de exame à mão.'],
      ['Conduza a anamnese estruturada', 'Pergunte identificação, queixa principal (QP) e história da doença atual (HDA) em cronologia: início, localização, caráter, intensidade, fatores de melhora/piora e sintomas associados. Por quê: 70% a 80% dos diagnósticos vêm de uma boa história. Verifique: você consegue resumir a HDA em 4 linhas sem olhar.'],
      ['Colha antecedentes e hábitos', 'Registre doenças prévias, cirurgias, alergias, medicamentos em uso, história familiar, hábitos (sono, alimentação, tabaco, álcool) e contexto social. Por quê: antecedentes mudam a probabilidade de cada hipótese. Verifique: nenhum campo importante ficou em branco.'],
      ['Realize o exame físico na ordem clássica', 'Inspeção → palpação → percussão → ausculta, comparando lados e explicando ao paciente o que fará. Aplique as manobras específicas de <strong>{T}</strong>. Por quê: a técnica padronizada evita achar só o que já se esperava. Verifique: achados registrados com localização e lado.'],
      ['Aferir sinais vitais e medidas', 'PA com manguito adequado e braço na altura do coração, FC por 60 s, FR por 1 min, temperatura e SpO2. Por quê: são a primeira triagem de gravidade. Verifique: valores anotados com unidade e horário.'],
      ['Formule hipóteses e peça exames com justificativa', 'Liste 2 a 4 hipóteses em ordem de probabilidade, diga o que cada exame confirma ou afasta e o que fazer diante de resultado alterado. Por quê: exame sem pergunta clínica vira gasto e atraso. Verifique: cada exame tem uma pergunta e uma conduta associada.'],
      ['Defina a conduta e registre em SOAP', 'Organize: medidas não farmacológicas, conduta farmacológica (se cabível), orientações, retorno e sinais de alarme. Registre S (subjetivo), O (objetivo), A (avaliação) e P (plano). Por quê: o registro é comunicação entre profissionais e proteção legal. Verifique: outro colega entende o caso lendo apenas o SOAP.']
    ],
    pre: `ROTEIRO DE CONSULTA SIMULADA — {T}
Paciente (fictício): [nome], [idade], [sexo], procedência [cidade]
QP: "..." há [tempo]
HDA: início / localização / caráter / intensidade / fatores de melhora e piora / sintomas associados
Antecedentes: doenças, cirurgias, alergias, medicamentos em uso, hábitos, história familiar
Exame físico: PA __/__ mmHg · FC __ bpm · FR __ irpm · T __ °C · SpO2 __%
Hipóteses: 1) ... 2) ... 3) ...
Plano: exames / conduta / orientações / retorno / sinais de alarme
SOAP: S | O | A | P
Avaliação: o que confirma ou afasta {T}? o que mudaria na conduta?`,
    check: [
      'Anamnese completa (QP, HDA cronológica, antecedentes e hábitos) registrada.',
      'Exame físico de <strong>{T}</strong> executado na ordem correta e com achados descritos.',
      'Sinais vitais aferidos com técnica e unidades corretas.',
      'Hipóteses hierarquizadas, exames justificados e plano no formato SOAP.'
    ],
    troubleshoot: [
      ['Ausculta com ruído demais', 'Membrana do estetoscópio mal apoiada ou ambiente ruidoso', 'Apoie o diafragma com firmeza, peça silêncio e compare com o lado oposto'],
      ['PA muito diferente entre braços', 'Manguito de tamanho errado ou braço sem apoio', 'Reavalie com manguito adequado, braço apoiado e paciente em repouso de 5 min'],
      ['História confusa e sem cronologia', 'Perguntas longas e interrupções', 'Use perguntas abertas e depois ordene início → evolução → estado atual']
    ],
    proTip: 'Grave a simulação (áudio ou vídeo) e preencha uma lista de verificação do OSCE: técnica, comunicação, tempo e registro. Repita o caso em 48 horas — a segunda execução é onde o aprendizado realmente fixa.',
    errors: [
      'Decidir a conduta antes de terminar a anamnese e o exame físico.',
      'Anotar valores sem unidade, lado ou horário, perdendo rastreabilidade.',
      'Prescrever sem checar alergias, comorbidades e medicamentos em uso.'
    ]
  },
  kali: {
    name: 'Laboratório isolado com autorização',
    safety: 'Somente em laboratório próprio ou com autorização escrita (escopo, alvos, datas e contato). Nunca aponte ferramentas para sistemas de terceiros, redes públicas ou alvos reais sem contrato.',
    materials: 'VM Kali Linux, VM alvo (Metasploitable, OWASP Juice Shop ou similar), rede host-only/NAT isolada, snapshots, terminal e caderno de evidências.',
    steps: [
      ['Registre o escopo e prepare o ambiente', 'Anote alvo, objetivo, horário e autorização; confirme que a VM está em rede isolada e tire um snapshot. Por quê: limite de alvo e reversibilidade evitam dano acidental. Verifique: ping no alvo de laboratório e snapshot listado.'],
      ['Reconheça o alvo com método', 'Descubra hosts e serviços com Nmap, começando por descoberta e evolução para versões e scripts. Registre a saída com -oN. Por quê: enumeração é a base de <strong>{T}</strong>. Verifique: arquivo de evidência salvo e lido.'],
      ['Enumerar o que foi encontrado', 'Aprofunde cada serviço: banners, diretórios, usuários, compartilhamentos ou versões. Compare com documentação oficial e bases de vulnerabilidades. Por quê: achado sem contexto gera falso positivo. Verifique: cada achado tem serviço, versão e fonte.'],
      ['Validar a vulnerabilidade com prova controlada', 'Use o mínimo necessário para confirmar o problema (sem dano, sem persistência, sem exfiltração). Por quê: PoC mínimo mostra impacto real sem cruzar a linha. Verifique: evidência (saída, captura, hash) guardada em evidencias/.'],
      ['Entenda cada comando, flag e módulo', 'Explique em voz alta o que cada opção faz e por que ela foi escolhida. Por quê: decoreba quebra em qualquer variação. Verifique: como verificar: você consegue escrever a linha sem copiar.'],
      ['Documente o achado e a remediação', 'Escreva: descrição, ativo, evidência, severidade CVSS, impacto e recomendação de correção; re-teste após a correção. Por quê: o relatório é o produto de <strong>{T}</strong>. Verifique: outro profissional corrige o problema lendo o relatório.'],
      ['Defenda e limpe o ambiente', 'Aplique a correção no alvo de laboratório, valide com nova varredura e restaure o snapshot. Por quê: quem defende entende o ataque por inteiro. Verifique: dashboard/checklist de correção + registro das ações.']
    ],
    pre: `# LABORATÓRIO AUTORIZADO — {T} (alvo fictício de laboratório)
mkdir -p ~/lab/{S}/evidencias
nmap -sn 10.10.10.0/24 -oN ~/lab/{S}/evidencias/hosts.txt
# Descubra portas e versões do alvo de prática (0 a 5 portas mais comuns)
nmap -sV -p 21,22,80,443,445,3308 10.10.10.10 -oN ~/lab/{S}/evidencias/portas.txt
# Registre data, objetivo e resultado de cada passo:
date -Is | tee -a ~/lab/{S}/evidencias/diario.txt
# Antes de testar qualquer achado, guarde a saída bruta:
# comando > ~/lab/{S}/evidencias/saida.txt 2>&1
# Lembre: sem autorização escrita, o teste é ilegal (Lei 12.737/2012 e LGPD).`,
    check: [
      'Escopo e autorização registrados antes de qualquer comando.',
      'Evidências salvas em arquivo (comando, saída, data e alvo).',
      'Cada achado de <strong>{T}</strong> explicado em linguagem própria, sem copiar o tutorial.',
      'Relatório com severidade, impacto e remediação validada por novo teste.'
    ],
    troubleshoot: [
      ['Host não aparece no nmap', 'Descoberta por ARP bloqueada ou VM em rede errada', 'Confirme a interface (ip addr) e teste ping; use -Pn apenas quando a descoberta falhar'],
      ['Serviço aparece com versão errada', 'Banner alterado ou porta filtrada', 'Use -sV com --version-intensity e confirme com outra ferramenta (curl/netcat)'],
      ['Ferramenta pede dependência ou módulo ausente', 'Pacote Ruby/Python não instalado', 'Use apt/sudo ou o gerenciador do framework e registre a instalação no diário do laboratório']
    ],
    proTip: 'Mantenha um arquivo diario.txt com data, comando executado e aprendizado. Refaça a aula em um alvo diferente do laboratório: quem só reproduz no mesmo alvo decora; quem repete em outro alvo aprende o método.',
    errors: [
      'Executar qualquer ferramenta sem autorização ou fora do escopo autorizado.',
      'Não salvar evidências: sem saída registrada não há relatório confiável.',
      'Confundir achado potencial com vulnerabilidade explorada sem PoC controlado.'
    ]
  },
  servidores: {
    name: 'Implantação em servidor de laboratório',
    safety: 'Use VM ou VPS de teste sob sua responsabilidade. Exponha apenas portas necessárias, nunca bancos ou painéis administrativos abertos à internet, e mantenha backup/snapshot antes de mudar.',
    materials: 'VM Linux (Debian/Ubuntu), terminal, editor (nano/vim), cliente SSH, snapshot, domínio de teste e um caderno de anotações (runbook).',
    steps: [
      ['Planeje e documente antes de instalar', 'Escreva o que será instalado, portas, usuários, diretórios de dados e como verificar sucesso para <strong>{T}</strong>. Por quê: plano evita mudanças sem rastro. Verifique: runbook de 5 linhas + snapshot da VM criado.'],
      ['Prepare o sistema base', 'Atualize pacotes, configure fuso/hostname, crie usuário de trabalho e registre versões. Por quê: base atualizada evita vulnerabilidades conhecidas. Verifique: versão do sistema e dos pacotes em evidencias/versoes.txt.'],
      ['Instale e configure o serviço', 'Aplique a configuração mínima, comentada e salva em arquivo, começando pelo caso mais simples. Por quê: configuração mínima é mais fácil de entender e de proteger. Verifique: arquivo de configuração guardado no diretório do projeto.'],
      ['Valide o funcionamento normal', 'Teste com comandos reais (curl, ss, systemctl, psql...) e confirme logs sem erros. Por quê: não basta o serviço subir; precisa responder. Verifique: saída esperada registrada e endpoint/porta respondendo.'],
      ['Teste o que pode falhar', 'Simule porta fechada, credencial errada, quórum/dado inválido e restart do servidor. Por quê: falha simulada revela configuração frágil. Verifique: anote o que aconteceu e o que aprendeu.'],
      ['Automatize, proteja e faça backup', 'Ative firewall, usuário com mínimo privilégio, logs, atualizações e backup automático testado com restauração. Por quê: <strong>{T}</strong> só é produção quando resiste a falhas. Verifique: backup restaurado em diretório temporário e comparação de arquivos.'],
      ['Documente e faça revisão final', 'Atualize o runbook com comandos, portas, caminhos, erros e contatos. Por quê: o próximo plantão precisa operar sem você. Verifique: um colega executa o runbook do zero sem te perguntar nada.']
    ],
    pre: `# IMPLANTAÇÃO — {T} (Ubuntu/Debian de laboratório)
sudo apt update && sudo apt -y upgrade
sudo timedatectl set-timezone America/Sao_Paulo
mkdir -p ~/lab/{S}/evidencias && cd ~/lab/{S}
# Registre tudo o que for feito e pedido:
script -a evidencias/sessao-$(date +%F).log
# Verifique portas ouvindo ANTES de expor qualquer serviço:
sudo ss -tulpn | grep LISTEN | tee evidencias/portas-listen.txt
# Teste de resposta do serviço local (ajuste a porta conforme a aula):
curl -sS -I http://127.0.0.1:80 | tee evidencias/http-headers.txt
# Aplique mudança em arquivo de configuração sempre com backup:
sudo cp /etc/nginx/nginx.conf /etc/nginx/nginx.conf.bkp
sudo nginx -t && sudo systemctl reload nginx
# Backup de saída: snapshot da VM + cópia de config/principais dados.`,
    check: [
      'Runbook curto escrito antes de começar e atualizado ao final.',
      'Serviço de <strong>{T}</strong> responde ao teste real e os logs não mostram erro.',
      'Falhas simuladas (restart, credencial errada, porta fechada) foram testadas.',
      'Firewall, mínimo privilégio e backup com restauração validada.'
    ],
    troubleshoot: [
      ['O serviço não inicia', 'Erro de sintaxe ou porta ocupada', 'Leia journalctl -u servico -n 50, valide o arquivo de config e confira ss -tulpn'],
      ['Funciona local, não externo', 'Firewall, bind em 127.0.0.1 ou regra de nuvem', 'Confira ufw/firewall do provedor, endereço de escuta e teste com curl do lado de fora'],
      ['Mudança quebrou tudo', 'Aplicação sem validação e sem rollback', 'Restaure o backup (cp), valide a sintaxe antes do reload e registre a causa no runbook']
    ],
    proTip: 'Anote no runbook o erro e a correção exata de cada problema. Em infraestrutura, conhecer o comando de verificação (systemctl status, journalctl, ss, dig, curl -v) vale mais do que decorar arquivos de configuração.',
    errors: [
      'Alterar produção sem snapshot, backup ou plano de retorno.',
      'Abrir banco, porta de gerenciamento ou debug para a internet inteira.',
      'Rodar tudo como root quando um usuário com privilégio mínimo resolveria.'
    ]
  },
  ferramenta: {
    name: 'Sprint de construção da ferramenta',
    safety: 'Use dados e sistemas próprios; respeite limites de APIs e sites (robots, termos de uso, LGPD). Não colete dados pessoais sem base legal nem automatize ações abusivas.',
    materials: 'Python 3.11+ (ou Node), VS Code, Git, terminal, ambiente virtual, conta no GitHub, caderno de requisitos e um problema real bem escolhido.',
    steps: [
      ['Feche o escopo em uma frase', 'Defina o problema, o usuário e o que a ferramenta faz e NÃO faz em <strong>{T}</strong>. Por quê: escopo claro evita projeto que nunca termina. Verifique: definição de pronto com 3 critérios testáveis.'],
      ['Monte o esqueleto mínimo navegável', 'Crie repositório, ambiente virtual e um arquivo com o fluxo principal rodando com entrada de exemplo. Por quê: validar cedo é mais barato do que só no fim. Verifique: comando roda de ponta a ponta e mostra saída clara.'],
      ['Implemente um incremento de cada vez', 'Adicione a funcionalidade de <strong>{T}</strong> em ciclos pequenos: código → teste manual → commit. Por quê: passos pequenos localizam erro em segundos. Verifique: todo commit deixa o projeto executável.'],
      ['Teste os três casos essenciais', 'Caso feliz, caso-limite (entrada vazia, arquivo grande, número negativo) e caso de erro (arquivo inexistente, sem permissão). Por quê: software de verdade é medido no que faz quando dá errado. Verifique: cada caso tem mensagem e comportamento esperados.'],
      ['Melhore a experiência de uso', 'Mensagens claras, ajuda (--help), logs, códigos de saída e configuração por arquivo/variável de ambiente. Por quê: <strong>{T}</strong> precisa ser usado por outras pessoas. Verifique: um colega usa sem você explicar.'],
      ['Empacote e distribua', 'Crie README, testes automatizados, build (PyInstaller ou pacote) e release versionado. Por quê: ferramenta que não chega ao usuário não resolve problema. Verifique: instalação limpa em outra pasta/pessoa funciona.'],
      ['Publique, colete retorno e mantenha', 'Publique no GitHub/PyPI, escreva changelog, trate issues e planeje a próxima versão. Por quê: manutenção é parte do produto. Verifique: issue registrada e respondida no repositório.']
    ],
    pre: `# {T} — primeiro incremento executável da ferramenta
from dataclasses import dataclass

@dataclass
class Resultado:
    item: str
    ok: bool
    detalhe: str = ""

def executar(entrada: str) -> Resultado:
    """Regra central da ferramenta: comece pelo caso mais simples."""
    if not entrada.strip():
        return Resultado(entrada, False, "entrada vazia")
    return Resultado(entrada.strip(), True, "processado")

if __name__ == "__main__":
    for exemplo in ["exemplo", ""]:
        print(executar(exemplo))`,
    check: [
      'Definição de pronto com 3 critérios testáveis escrita antes de codar.',
      'Projeto roda com um comando e tem --help/README mínimo.',
      'Caso feliz, caso-limite e caso de erro testados e registrados.',
      'Build/release gerado e testado em pasta limpa por outra pessoa.'
    ],
    troubleshoot: [
      ['Funciona na sua máquina e falha em outra', 'Dependência não declarada ou caminho absoluto', 'Congele dependências (requirements/pyproject), use caminhos relativos e teste em pasta limpa'],
      ['Erro difícil de reproduzir', 'Falta de mensagem de contexto', 'Adicione logging com entrada, etapa e erro original; crie um teste que reproduza o caso'],
      ['Ferramenta lenta em dados maiores', 'Algoritmo/consulta ineficiente ou rede síncrona', 'Meça primeiro (time/perf), depois otimize o gargalo real com cache ou processamento em lote']
    ],
    proTip: 'Versionamento semântico na prática: 0.1.0 primeiro protótipo, 1.0.0 primeira versão estável, 2.0.0 quando quebra compatibilidade. Escreva um exemplo real no README com entrada e saída — é o que faz alguém experimentar sua ferramenta.',
    errors: [
      'Tentar construir todas as funcionalidades antes de colocar a primeira versão rodando.',
      'Não tratar erros: a ferramenta quebra com stack trace em vez de mensagem útil.',
      'Publicar sem README, licença e instruções de instalação.'
    ]
  },
  termux: {
    name: 'Oficina de terminal no Android (Termux)',
    safety: 'Use o seu próprio aparelho e instale o Termux pelo F-Droid ou pelas releases oficiais do GitHub (a versão antiga da Play Store está descontinuada). Não é preciso root. Desconfie de scripts prontos de terceiros, faça backup dos seus arquivos e nunca teste redes, serviços ou alvos sem autorização.',
    materials: 'Android 8 ou superior com Termux e Termux:API (F-Droid), cerca de 2 GB livres, Wi-Fi, teclado externo opcional, conta no GitHub e caderno de anotações.',
    steps: [
      ['Instale, atualize e conheça o ambiente', 'Instale o Termux pelo F-Droid, abra o terminal e rode <strong>pkg update && pkg upgrade -y</strong>. Por quê: a base atualizada evita erros de dependência em <strong>{T}</strong>. Verifique: pkg --version responde e não há atualizações pendentes.'],
      ['Libere o armazenamento e organize o laboratório', 'Rode <strong>termux-setup-storage</strong> e autorize o acesso; crie <strong>~/lab/{S}/evidencias</strong> para guardar saídas e anotações. Por quê: separar laboratório de arquivos pessoais evita bagunça e perda de dados. Verifique: ls ~/storage mostra as pastas do aparelho e a pasta do laboratório existe.'],
      ['Instale apenas o que a prática pede', 'Use <strong>pkg install -y ...</strong> somente com os pacotes da aula, leia a saída do gerenciador e anote as versões em evidencias/ambiente.txt com <strong>termux-info</strong>. Por quê: menos pacotes significam menos conflitos, menos espaço e menos superfície de risco. Verifique: cada comando da prática aparece no PATH (which/command -v).'],
      ['Execute a prática de <strong>{T}</strong> passo a passo', 'Siga o roteiro da aula em blocos pequenos, lendo cada linha antes de rodar. Por quê: no celular, um comando destrutivo digitado sem atenção pode apagar arquivos pessoais. Verifique: registre comando, saída e horário no diário do laboratório.'],
      ['Altere uma variável e provoque um erro', 'Repita a prática mudando um parâmetro (caminho, porta, pacote ou opção) e depois remova de propósito uma etapa para ver a mensagem de erro. Por quê: entender a falha é o que transforma comando decorado em habilidade. Verifique: você explica a causa e a correção em duas frases.'],
      ['Documente, faça backup e limpe', 'Guarde configurações em ~/dotfiles, copie o diário para a nuvem ou PC via <strong>termux-setup-storage</strong>/SSH e remova pacotes que não vai mais usar. Por quê: o ambiente precisa sobreviver a uma troca de celular. Verifique: backup restaurado em pasta limpa e diário com resumo de 5 linhas.'],
      ['Proteja o aparelho e revise', 'Revise permissões concedidas ao Termux e aos complementos, mantenha atualizações em dia e reforce bloqueio de tela. Por quê: <strong>{T}</strong> só é útil se o aparelho continuar seguro. Verifique: lista de permissões e pacotes instalados registrada no diário.']
    ],
    pre: `# TERMUX — {T} (aparelho próprio, sem root)
pkg update && pkg upgrade -y
termux-setup-storage
mkdir -p ~/lab/{S}/evidencias && cd ~/lab/{S}
termux-info | tee evidencias/ambiente.txt
# Instale apenas o necessário para a aula:
pkg install -y git curl nano
# Registre data, comando e resultado de cada passo:
date -Is | tee -a evidencias/diario.txt
# Faça backup das configurações antes de mudar qualquer coisa:
cp ~/.zshrc ~/.zshrc.bkp 2>/dev/null
cp -r ~/.termux ~/.termux.bkp 2>/dev/null
# Testes de rede: somente no seu aparelho ou em laboratório autorizado.`,
    check: [
      'Termux instalado pelo F-Droid e atualizado com pkg update && pkg upgrade.',
      'Armazenamento liberado e pasta ~/lab/{S}/evidencias com diário e ambiente.txt.',
      'Prática de <strong>{T}</strong> executada, com variação e erro provocado registrados.',
      'Configurações salvas em dotfiles/backup e resumo de 5 linhas escrito.'
    ],
    troubleshoot: [
      ['pkg update falha ao baixar pacotes', 'Espelho/repositório instável ou sem conexão', 'Teste a internet no navegador, rode termux-change-repo para outro espelho e repita pkg update'],
      ['Comando não encontrado', 'Pacote não instalado ou PATH do Termux alterado', 'Instale com pkg install, confira com command -v e revise ~/.bashrc e ~/.zshrc'],
      ['termux-setup-storage não cria ~/storage', 'Permissão de armazenamento negada no Android', 'Rode o comando de novo e autorize na caixa de diálogo; verifique nas configurações do app'],
      ['Processo morre ao bloquear a tela', 'Android suspende apps em segundo plano', 'Use termux-wake-lock durante tarefas longas, desative otimização de bateria para o Termux e libere depois']
    ],
    proTip: 'Instale apenas o que vai usar e mantenha um arquivo dotfiles no GitHub com ~/.zshrc, ~/.termux/termux.properties e a lista de pacotes (pkg list-installed). Em 10 minutos você restaura todo o ambiente em um celular novo.',
    errors: [
      'Baixar o Termux de lojas ou sites não oficiais e instalar um aplicativo modificado.',
      'Rodar scripts prontos da internet sem ler o que cada linha faz.',
      'Apagar arquivos do armazenamento compartilhado sem conferir o caminho com pwd e ls.'
    ]
  },
  osint: {
    name: 'Mesa de investigação OSINT com fontes rastreáveis',
    safety: 'Trabalhe apenas com fontes abertas, dados públicos e informações sobre você ou sobre organizações com base legal e finalidade legítima. Não acesse contas de terceiros, não faça engenharia social, não persiga nem exponha pessoas e nunca baixe, compre ou utilize bases de dados vazadas. Respeite a LGPD, a LAI, o Marco Civil da Internet e os termos de uso de cada fonte.',
    materials: 'Navegador com perfil dedicado à pesquisa (sem logins pessoais), planilha ou documento para registrar fontes, gerenciador de senhas, bloco de anotações, acesso a fontes oficiais (Diário Oficial, Portal da Transparência, HIBP) e, se necessário, VPN confiável.',
    steps: [
      ['Escreva a pergunta e a base legal', 'Defina em uma frase o que você quer descobrir sobre <strong>{T}</strong>, para quem é o relatório e qual base legal/finalidade autoriza o uso de dados pessoais. Por quê: investigação sem pergunta vira curiosidade e risco jurídico. Verifique: pergunta, escopo, prazo e base legal registrados na ficha do caso.'],
      ['Monte a ficha do caso e a lista de fontes', 'Crie uma tabela com fonte, URL, data/hora do acesso, o que foi encontrado e grau de confiança (alta, média, baixa). Por quê: rastreabilidade é o que separa OSINT de boato. Verifique: cada linha tem link, horário e responsável.'],
      ['Colete primeiro em fontes primárias e oficiais', 'Priorize diários oficiais, portais de transparência, registros públicos, sites institucionais e documentos originais. Por quê: fontes primárias reduzem ruído e são mais difíceis de contestar. Verifique: você consegue apontar o documento original de cada afirmação importante.'],
      ['Pesquise em fontes secundárias e cruzadas', 'Use buscadores, arquivos históricos (Wayback Machine), redes públicas e ferramentas da aula sempre dentro dos termos de uso e sem interagir com pessoas. Por quê: <strong>{T}</strong> exige triangulação, não uma única fonte. Verifique: achados relevantes aparecem em pelo menos duas fontes independentes.'],
      ['Separe fato, inferência e hipótese', 'Classifique cada achado: fato comprovado por documento, inferência lógica ou hipótese a confirmar. Anote também a hipótese alternativa. Por quê: relatórios confiáveis distinguem o que foi provado do que foi suposto. Verifique: nenhuma inferência está escrita como se fosse fato.'],
      ['Arquive as evidências e monte a linha do tempo', 'Salve captura ou PDF da página com data/hora, guarde o link original e, quando possível, o endereço arquivado; ordene os eventos cronologicamente. Por quê: páginas mudam e evidência sem contexto se perde. Verifique: cada evento da linha do tempo aponta para uma fonte arquivada.'],
      ['Redija o relatório, revise e descarte o excesso', 'Estruture: sumário, pergunta, método, achados, fontes, limitações e conclusão. Peça revisão a um colega e elimine dados pessoais que não sejam necessários ao objetivo. Por quê: o produto final de <strong>{T}</strong> precisa ser verificável e proporcional. Verifique: outro analista refaz o caminho lendo apenas o relatório.']
    ],
    pre: `FICHA DE INVESTIGAÇÃO OSINT — {T}
Caso nº: ____  Analista: ____  Data/hora de início: ____
Pergunta de pesquisa: ____
Base legal e finalidade: ____ (LGPD / LAI / dados públicos)
Limites do escopo (o que NÃO será coletado): ____
Fonte 1: URL ____ | Acesso: ____ | Confiança: alta/média/baixa
Fonte 2: URL ____ | Acesso: ____ | Confiança: alta/média/baixa
Fato comprovado: ____
Inferência: ____  |  Hipótese alternativa: ____
Limitações e riscos: ____
Produto: sumário / método / achados / fontes / limitações / conclusão`,
    check: [
      'Pergunta de pesquisa, escopo e base legal registrados antes da coleta.',
      'Cada achado de <strong>{T}</strong> acompanha fonte, data/hora e grau de confiança.',
      'Fato, inferência e hipótese alternativa aparecem separados no relatório.',
      'Relatório revisado por outra pessoa, com limitações e descarte de dados desnecessários.'
    ],
    troubleshoot: [
      ['Muitos resultados com o mesmo nome', 'Homônimos e grafias diferentes', 'Cruze nome completo, cidade, profissão ou período e registre apenas o que a fonte confirma'],
      ['Fonte principal saiu do ar', 'Página alterada ou removida', 'Use o link arquivado (Wayback Machine) ou captura com data/hora e registre a limitação'],
      ['Informação só aparece em site duvidoso', 'Fonte secundária sem autoria ou sem documento original', 'Trate como hipótese não confirmada e procure documento oficial ou segunda fonte independente'],
      ['Dados pessoais fora do escopo', 'Coleta sem necessidade ou sem base legal', 'Interrompa a coleta, exclua o que não é necessário e registre a decisão na ficha do caso']
    ],
    proTip: 'Use a regra das duas fontes: nenhum achado entra na conclusão se não estiver sustentado por pelo menos duas origens independentes (ou por um documento oficial primário). Guarde sempre o link original e o link arquivado — e lembre que a LGPD vale para o seu caderno de pesquisa também.',
    errors: [
      'Confundir coincidência de nome com a mesma pessoa (homônimos).',
      'Baixar, comprar ou consultar bases vazadas de terceiros: além de antiético, é ilegal.',
      'Publicar dados pessoais de terceiros sem finalidade legítima, base legal e minimização.'
    ]
  },
  fbi: {
    name: 'Prática investigativa com método e cadeia de custódia',
    safety: 'Conteúdo educativo com cenários fictícios. Em casos reais, atue apenas dentro da lei, com autorização, preservação de vestígios e supervisão de profissional habilitado.',
    materials: 'Cenário simulado, luvas/EPI, lacres e formulário de custódia, câmera ou celular, caderno, cronômetro, normas impressas (CPP art. 158-A a 158-F) e material da aula.',
    steps: [
      ['Isole e documente o cenário', 'Delimite a área, registre entrada e saída, fotografe antes de tocar em qualquer coisa e numere vestígios (V-01, V-02...). Por quê: <strong>{T}</strong> só tem valor se a cena for preservada. Verifique: croqui, fotos e lista de vestígios coerentes.'],
      ['Colete com técnica e EPI', 'Use luvas e recipientes adequados (papel para úmidos, antiestático para eletrônicos, rígido para cortantes), um recipiente por vestígio. Por quê: contaminação e mistura destroem o valor probatório. Verifique: cada item embalado, lacrado e rotulado.'],
      ['Registre a cadeia de custódia', 'Preencha quem coletou, quando, onde, como e cada transferência de guarda. Por quê: sem rastreabilidade a prova pode ser impugnada. Verifique: formulário sem campos vazios e assinado.'],
      ['Aplique o método científico', 'Formule hipótese, liste evidências que a sustentam e que a refutam, teste explicações alternativas. Por quê: <strong>{T}</strong> não é opinião, é raciocínio verificável. Verifique: ao menos uma hipótese alternativa considerada.'],
      ['Documente fontes e achados', 'Registre fonte, data, hora e link de cada informação (OSINT, laudo, banco de dados) e separe fato de inferência. Por quê: rastreabilidade vale ouro em relatório e em juízo. Verifique: cada afirmação tem origem rastreável.'],
      ['Redija o relatório com objetividade', 'Estrutura: sumário, objetivo, metodologia, achados, limitações e conclusão fundamentada; use linguagem sóbria e sem juízo de valor. Por quê: o relatório comunica <strong>{T}</strong> a quem vai decidir. Verifique: leitura por terceiro leigo em 5 minutos.'],
      ['Revise e contrarie a própria conclusão', 'Peça a um colega para atacar o raciocínio e anote as fragilidades; ajuste o texto. Por quê: revisão crítica é o que separa análise de suposição. Verifique: apontamentos incorporados em evidências.']
    ],
    pre: `FORMULÁRIO DE PRÁTICA — {T}
Caso (fictício): ____  Data/hora: ____  Local: ____
Vestígios: V-01 ____  V-02 ____  V-03 ____
Coleta: quem, onde, como, recipiente e lacre nº ____
Cadeia de custódia: coleta → transporte → recebimento → análise → descarte
Hipótese principal: ____
Hipótese alternativa: ____
Evidência que confirma: ____
Evidência que refuta: ____
Limitações: ____
Relatório: sumário / método / achados / limitações / conclusão`,
    check: [
      'Cena isolada e vestígios numerados antes de qualquer manuseio.',
      'Cadeia de custódia completa, sem campos em branco.',
      'Hipótese principal e alternativa confrontadas com evidências.',
      'Relatório revisado por outra pessoa e limitações declaradas.'
    ],
    troubleshoot: [
      ['Vestígio úmido mofou', 'Acondicionado em recipiente fechado', 'Use embalagem de papel respirável e transporte refrigerado quando cabível'],
      ['Lacre violado sem registro', 'Falha de conferência no recebimento', 'Registre a divergência imediatamente por escrito e fotografe o lacre'],
      ['Conclusão vaga', 'Faltam fatos ou hipóteses alternativas', 'Volte aos achados, separe fato de inferência e reescreva a conclusão']
    ],
    proTip: 'Use a regra dos cinco "Q" em cada transferência: quem, quando, onde, por quê e como. Se a resposta não estiver escrita no formulário, a custódia está incompleta.',
    errors: [
      'Tocar nos vestígios sem EPI ou misturar itens de locais diferentes.',
      'Confundir hipótese com fato no relatório.',
      'Copiar conclusões sem citar a fonte e sem registrar a data.']
  },
  matematica: {
    name: 'Seminário de resolução de problemas matemáticos',
    safety: 'Prática puramente matemática com lápis, papel e calculadora. Todo o raciocínio deve ser escrito passo a passo, com hipóteses explícitas, unidades corretas e verificação independente do resultado — sem atalhos nem respostas decoradas.',
    materials: 'Caderno ou folhas quadriculadas, lápis, borracha, régua, calculadora científica (opcional), tabela de derivadas/integrais ou formulário do curso e o enunciado transcrito com atenção.',
    steps: [
      ['Leia o enunciado e identifique o objeto matemático', 'Reescreva o problema com suas palavras e classifique o objeto central de <strong>{T}</strong>: é uma função, uma equação, uma integral, uma matriz, uma distribuição de probabilidades ou uma demonstração? Por quê: nomear o objeto orienta a escolha do método. Como verificar: você consegue dizer o que é dado, o que é pedido e quais são as restrições em uma frase.'],
      ['Registre hipóteses, domínio e notação', 'Antes de calcular, anote as hipóteses (continuidade, diferenciabilidade, invertibilidade, independência, sinal dos parâmetros) e o domínio válido de <strong>{T}</strong>. Por quê: a maioria dos erros em matemática nasce de aplicar uma regra fora das condições em que ela vale. Como verificar: cada símbolo usado foi definido e o domínio está escrito explicitamente.'],
      ['Construa um exemplo concreto e uma estimativa', 'Substitua os parâmetros por números simples ou examine um caso particular para prever a ordem de grandeza e o sinal do resultado de <strong>{T}</strong>. Por quê: um caso concreto revela se a fórmula faz sentido antes de você se perder na álgebra. Como verificar: a estimativa e o resultado final são compatíveis em sinal, ordem de grandeza e unidades.'],
      ['Desenvolva a dedução em passos justificados', 'Cada igualdade ou desigualdade deve vir acompanhada da propriedade que a autoriza (definição, teorema, regra da cadeia, integração por partes, linearidade, axioma de probabilidade). Por quê: em matemática, o caminho vale tanto quanto a resposta. Como verificar: ao reler, você consegue citar a justificativa de cada passagem sem consultar o gabarito.'],
      ['Verifique por um segundo método independente', 'Confira o resultado de <strong>{T}</strong> por outro caminho: derivação da primitiva, substituição na equação original, caso-limite, gráfico aproximado, soma dos resíduos ou argumento de simetria. Por quê: a verificação independente detecta erros de sinal, de fator e de domínio. Como verificar: os dois métodos conduzem ao mesmo valor dentro da precisão adotada.'],
      ['Analise existência, unicidade e casos-limite', 'Pergunte quando a solução deixa de existir, quando é única e o que muda nos extremos do domínio (parâmetro tendendo a zero, denominador anulando, matriz singular, evento impossível). Por quê: casos-limite revelam a estrutura profunda do conceito. Como verificar: você escreve ao menos um caso-limite e explica seu comportamento.'],
      ['Redija a síntese e crie uma variação própria', 'Escreva a solução final em cinco linhas — hipótese, método, desenvolvimento, resultado e verificação — e proponha uma variação do problema trocando um dado. Por quê: explicar e generalizar consolida o aprendizado e prepara para problemas novos. Como verificar: a síntese é compreensível para um colega e a variação é resolvida corretamente.']
    ],
    pre: `SEMINÁRIO DE MATEMÁTICA — {T}
1) Objeto matemático: [função / equação / integral / matriz / probabilidade / demonstração]
2) Dados: ____   Pedido: ____   Restrições e domínio: ____
3) Hipóteses: ____
4) Exemplo concreto ou caso particular: ____
5) Dedução passo a passo (com justificativa em cada linha):
   [1] ____  (propriedade: ____)
   [2] ____  (propriedade: ____)
   [3] ____  (propriedade: ____)
6) Resultado final (com unidades, se houver): ____
7) Verificação por método independente: ____
8) Caso-limite analisado: ____
9) Síntese em 5 linhas + variação proposta: ____`,
    check: [
      'Enunciado reescrito, objeto matemático de <strong>{T}</strong> identificado e domínio registrado.',
      'Dedução completa com uma justificativa matemática para cada passagem.',
      'Resultado verificado por um segundo método independente e compatível com a estimativa inicial.',
      'Caso-limite analisado e síntese de cinco linhas escrita com variação própria.'
    ],
    troubleshoot: [
      ['A conta não fecha e o sinal parece trocado', 'Erro de sinal em distribuição, regra da cadeia ou sinal da integral', 'Refaça a passagem isolando um termo por linha; substitua um valor teste e compare com o resultado original'],
      ['Cheguei a uma expressão sem sentido ou divisão por zero', 'Domínio ou hipótese não verificados', 'Volte ao início, escreva o domínio e identifique o valor que anula o denominador; trate-o como caso separado'],
      ['Não sei qual método usar', 'Falta de classificação do objeto matemático', 'Pergunte se o pedido é taxa de variação (derivada), acumulação (integral), proporção (razão), contagem (combinatória) ou incerteza (probabilidade)'],
      ['A resposta parece certa, mas não consigo justificar', 'Passagem memorizada sem propriedade identificada', 'Reescreva a solução citando o teorema ou definição ao lado de cada igualdade; se não conseguir, estude novamente a teoria']
    ],
    proTip: 'Resolva o mesmo problema em duas folhas: na primeira, apenas o desenvolvimento; na segunda, apenas a justificativa de cada linha. Depois, explique a solução em voz alta como se estivesse no quadro de uma universidade — sem consultar. A clareza da explicação é o melhor termômetro de domínio matemático.',
    errors: [
      'Aplicar uma fórmula sem verificar se as hipóteses do teorema são satisfeitas.',
      'Pular a verificação independente e aceitar a primeira expressão obtida.',
      'Misturar unidades, esquecer o domínio ou tratar um caso-limite como se fosse o caso geral.'
    ]
  },
  default: {
    name: 'Oficina de prática guiada',
    safety: 'Use ambiente de estudo ou laboratório. Quando a prática envolver outras pessoas, dados pessoais ou sistemas, respeite a LGPD, a autorização e as normas da área.',
    materials: 'Material da aula, caderno ou editor, cronômetro, acesso ao ambiente de prática (físico ou digital) e a lista de critérios de aceite desta página.',
    steps: [
      ['Prepare o ambiente e defina o entregável', 'Reúna materiais e escreva em uma frase o resultado concreto que você terá ao final da prática sobre <strong>{T}</strong>. Por quê: começar pelo entregável evita estudo disperso. Verifique: entregável mensurável anotado.'],
      ['Reproduza o exemplo do zero', 'Refaça o material de trabalho etapa por etapa sem copiar, anotando onde travou. Por quê: reprodução ativa encontra lacunas de compreensão. Verifique: exemplo funciona e cada passo foi explicado em voz alta.'],
      ['Altere uma variável por vez', 'Mude um dado, uma restrição ou uma ordem e preveja o resultado antes de testar. Por quê: <strong>{T}</strong> se revela nas variações, não no exemplo único. Verifique: previsão comparada com o observado.'],
      ['Provoque um erro de propósito', 'Omita um passo, troque a ordem ou force condição inválida e observe. Por quê: reconhecer o erro simulado evita o erro real. Verifique: mensagem/sintoma anotado com a causa.'],
      ['Resolva o desafio em situação nova', 'Aplique o conceito a um caso diferente ligado à área do curso. Por quê: transferir é a prova de que houve aprendizado. Verifique: solução explicada em 5 linhas.'],
      ['Registre, revise e repita em 48 horas', 'Escreva resumo de 5 linhas (o que fiz, aprendi e ficou em dúvida) e refaça a prática sem consultar. Por quê: revisão espaçada consolida memória. Verifique: segunda execução mais rápida e sem erros.']
    ],
    pre: `PLANO DE PRÁTICA — {T}
Entregável: [o que você terá ao final, em uma frase mensurável]
Passo 1 — Preparar: materiais e critérios de aceite
Passo 2 — Reproduzir: refaça o exemplo do zero, sem copiar
Passo 3 — Variar: mude uma variável por vez e preveja o resultado
Passo 4 — Quebrar: provoque um erro e explique a causa
Passo 5 — Desafio: aplique {T} em uma situação nova
Passo 6 — Registrar: resumo de 5 linhas e revisão em 48 horas`,
    check: [
      'Entregável mensurável definido antes de começar.',
      'Exemplo reproduzido do zero e explicado em voz alta.',
      'Uma variação e um erro provocado registrados com causa e correção.',
      'Resumo de 5 linhas escrito e prática reagendada para 48 horas.'
    ],
    troubleshoot: [
      ['Não sei por onde começar', 'Escopo grande demais', 'Reduza para o menor entregável útil e faça só ele primeiro'],
      ['Fiz copiando e não aprendi', 'Falta de recuperação ativa', 'Feche o material e refaça de memória; compare e corrija as diferenças'],
      ['O resultado ficou diferente do esperado', 'Premissa errada ou passo pulado', 'Compare com o roteiro passo a passo e isole a primeira divergência']
    ],
    proTip: 'Estude em ciclos de 25 a 40 minutos com pausas curtas. Ao final de cada ciclo, tente explicar <strong>{T}</strong> em três frases sem olhar o material.',
    errors: [
      'Ler ou assistir de forma passiva, sem produzir nada com as próprias mãos.',
      'Mudar várias coisas ao mesmo tempo e não saber o que causou o resultado.',
      'Pular o registro: sem anotar, a prática não vira conhecimento reaproveitável.'
    ]
  }
};

function practicalNorm(s) {
  return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Domínio de prática a partir do curso (prefixos do catálogo profissional + palavras-chave).
function practicalDomainOf(course) {
  const id = String((course && course.id) || '');
  if (/^cx-med-/.test(id)) return 'medicina';
  if (/^cx-kali-/.test(id)) return 'kali';
  if (/^cx-srv-/.test(id)) return 'servidores';
  if (/^cx-tool-/.test(id)) return 'ferramenta';
  if (/^cx-trms-/.test(id)) return 'termux';
  if (/^cx-osint-/.test(id)) return 'osint';
  if (/^cx-fbi-/.test(id)) return 'fbi';
  // Matemática pura e aplicada (cursos mat-*, Math 55a/21a de Harvard e os 20 cursos cx-* de Matemática Aplicada)
  if (/^mat-/.test(id) || /^harvard-math(55a|21a)$/.test(id)) return 'matematica';
  if (/^cx-(pre-calculo|calculo-1|calculo-2|calculo-3|algebra-linear|edo|edp|metodos-numericos|otimizacao|probabilidade|estatistica-inferencial|estatistica-multivariada|analise-combinatoria|teoria-grafos|teoria-numeros|logica-matematica|mat-financeira|modelagem-matematica|historia-matematica|mat-olimpica)$/.test(id)) return 'matematica';
  // Fallback restrito a cursos cuja categoria/nome é explicitamente Matemática
  // (não converte R, Ciência de Dados, Estatística Social ou Ensino de Matemática
  // em laboratório de matemática pura).
  const catOnly = practicalNorm(course && course.category);
  const nameOnly = practicalNorm(course && course.name);
  if (/^matematica(\b|$)/.test(catOnly) || /^matematica(\b|$)/.test(nameOnly)) return 'matematica';
  const hay = practicalNorm([course && course.name, course && course.category, course && course.desc].join(' '));
  if (/medicina|enfermagem|farmacolog|semiologia|anatomia|fisiologia|saude publica|epidemiolog|nutricao|fisioterapia/.test(hay)) return 'medicina';
  if (/termux/.test(hay)) return 'termux';
  if (/osint/.test(hay)) return 'osint';
  if (/forense|custodia|investiga|fbi|criminalistica|pericia/.test(hay)) return 'fbi';
  return 'default';
}

function practicalFrameOf(domain) {
  return PRACTICAL_FRAMES[domain] || PRACTICAL_FRAMES.default;
}

// Escolhe a receita mais específica para o tópico dentro do domínio do curso.
function practicalFor(course, topic) {
  if (!Array.isArray(PRACTICAL_RECIPES) || !PRACTICAL_RECIPES.length) return null;
  const dom = practicalDomainOf(course);
  const hay = practicalNorm([topic, course && course.name].join(' '));
  let fallback = null;
  let best = null;
  let bestScore = Infinity;
  for (let i = 0; i < PRACTICAL_RECIPES.length; i++) {
    const r = PRACTICAL_RECIPES[i];
    if (!r || !r.re) continue;
    const m = r.re.exec(hay);
    if (!m) continue;
    if (r.domain === dom) {
      // Prefere a receita cujo termo aparece primeiro no tópico (mais específica);
      // em empate, o termo mais longo vence.
      const score = m.index * 1000 - Math.min(m[0].length, 999);
      if (score < bestScore) { bestScore = score; best = r; }
    }
    // Sem fallback entre domínios: um curso de Matemática nunca recebe receita
    // de programação/segurança, e um curso genérico usa o próprio frame + aula.
  }
  return best || fallback;
}

// Lista de receitas por domínio (usada em testes e na documentação de cada área).
function practicalRecipesOf(domain) {
  return PRACTICAL_RECIPES.filter(r => !domain || r.domain === domain);
}
