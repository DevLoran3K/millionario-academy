/* Aulas completas (deep) — Cloud Security, LGPD, Espanhol, Francês, Alemão, Mandarim, Libras */
const DEEP_CONTENT_18 = {
'clx-1': `<p><strong>Nesta aula, você vai aprender por que a nuvem muda o modelo de ameaça, como funciona o shared responsibility model, como desenhar IAM com menor privilégio, quais são os cinco breaches cloud clássicos e como usar CSPM para encontrar configurações perigosas antes que um atacante encontre.</strong></p>
<h2>1. Por que a cloud é um alvo diferente</h2>
<p>Proteger um servidor antigo era, em grande parte, proteger portas, senhas de sistema operacional e um perímetro físico. Na nuvem, quase tudo vira chamada de API: console, SDK, CLI, Terraform e automações falam com planos de controle públicos autenticados por credenciais. Quem rouba uma credencial válida não precisa quebrar criptografia nem invadir um prédio; basta apresentar-se corretamente ao provedor. A analogia_harvard é simples: no datacenter tradicional, o ladrão precisava entrar no cofre; na cloud mal configurada, o cofre tem botão de abertura pela internet e a chave está colada na porta.</p>
<p>Configuração é código: um bucket ou política errada replica em segundos. Somam-se multi-tenancy e metadados. Cloud Security começa com identidade, configuração e telemetria, não com antivírus.</p>
<pre>Superfície cloud que você realmente controla:
- Identidades: usuários, roles, grupos, SSO, MFA
- Configuração: buckets, redes, criptografia, logs
- Workloads: VMs, Lambda, containers, Kubernetes
- Dados: classificação, retenção, compartilhamento
- Telemetria: CloudTrail, logs de fluxo, alertas

Regra prática: se está acessível por API,
precisa de dono, política mínima e log.</pre>
<h2>2. Shared responsibility: o contrato que ninguém lê</h2>
<p>AWS, Azure e GCP protegem o datacenter, o hardware, o hipervisor e a rede física. O cliente responde por dados, IAM, configuração de rede virtual, criptografia em repouso e em trânsito, sistema operacional quando usa IaaS e, principalmente, pela aplicação. A fronteira muda por serviço: em SaaS o provedor assume mais camadas; em IaaS quase tudo dentro da VM é seu. O erro fatal é traduzir "gerenciado" como "seguro por padrão". Serviço gerenciado não impede bucket público, role excessiva ou chave vazada.</p>
<p>Em auditoria, pergunte quem é responsável por cada camada e registre na arquitetura: patch do RDS pode ser do provedor, mas backup fora da conta e Security Group aberto são seus.</p>
<pre>Matriz rápida de responsabilidade:
Provedor: facilities, hardware, hipervisor, backbone
Cliente sempre: dados, IAM, políticas, retenção, revisão
Cliente em IaaS: SO, patches, firewall da instância, app
Cliente em SaaS: usuários, compartilhamentos, DLP

Breach típico = camada do cliente esquecida,
não invasão ao datacenter do provedor.</pre>
<div class="tip">⚠ A maioria dos incidentes cloud públicos nasce de configuração do cliente: storage exposto, chave commitada e permissão excessiva. "A nuvem foi hackeada" quase sempre significa "minha política permitiu".</div>
<h2>3. IAM: o novo perímetro e o menor privilégio</h2>
<p>IAM é a fronteira real. Conta root serve só para recuperação e tarefas irreversíveis, com MFA e hardware key quando possível. Humanos devem entrar por identidade federada no provedor de identidade corporativo, com SSO, MFA e sessões curtas. Workloads devem usar roles temporárias, nunca chaves de acesso de longa duração embutidas em código, imagem Docker ou variável esquecida em repositório.</p>
<p>Menor privilégio é desenhar ação, recurso e condição: Lambda que lê um objeto não precisa de <code>s3:*</code>. Revise acessos trimestralmente e remova permissões sem uso.</p>
<pre>{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::empresa-docs-publicos/*"],
      "Condition": {"Bool": {"aws:SecureTransport": "true"}}
    }
  ]
}
# Errado: s3:* em Resource "*" só para "destravar" o teste.
# Certo: ação mínima + recurso exato + condição útil.</pre>
<pre># AWS: auditar usuário e exigir MFA
aws iam get-account-summary
aws iam list-users
aws iam get-credential-report --query 'Content' --output text
aws iam simulate-principal-policy --policy-source-arn USUARIO_ARN --action-names s3:DeleteBucket

# Azure: papéis e atribuições
az role assignment list --all --output table
az ad user show --id usuario@empresa.com.br

# GCP: políticas IAM do projeto
gcloud projects get-iam-policy SEU_PROJETO --format=json</pre>
<h2>4. Os cinco breaches clássicos e o antídoto</h2>
<p>Primeiro, storage aberto: bucket S3 ou blob público indexável,backup exposto e snapshots compartilhados. Segundo, chaves vazadas: bots varrem GitHub e logs em minutos, por isso secret scanning deve rodar no push e chaves antigas precisam ser revogadas. Terceiro, SSRF contra metadados: uma aplicação vulnerável lê 169.254.169.254 e entrega credenciais temporárias da instância; mitigue com IMDSv2 obrigatório, hop limit 1 e bloqueio de metadados onde a aplicação não precisa. Quarto, permissões excessivas: função com admin transforma uma falha de código em comprometimento da conta. Quinto, Kubernetes exposto: API server ou etcd sem autenticação entrega secrets de todos os namespaces.</p>
<p>O caso Capital One combinou SSRF e permissões IAM mal compreendidas para alcançar storage. A lição é encadear controles: validar URL, limitar egress, role mínima e CSPM contínuo.</p>
<pre># Prowler (CSPM open source) em AWS/Azure/GCP
prowler aws --region sa-east-1 --output-formats html,text
prowler azure --output-formats html
prowler gcp --project SEU_PROJETO

# AWS nativo: achados e conformidade
aws securityhub get-findings --filters '{"RecordState":[{"Value":"ACTIVE","Comparator":"EQUALS"}]}'
aws guardduty list-detectors
aws config get-compliance-details-by-config-rule --config-rule-name s3-bucket-public-read-prohibited</pre>
<div class="tip">💡 Rode Prowler hoje na sua conta de estudos: em cerca de dez minutos você terá um relatório de misconfigurations com severidade e remediação. Corrija um achado crítico e documente o antes/depois.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe uma matriz de responsabilidade para um serviço IaaS, um PaaS e um SaaS que sua empresa usa, indicando dono de cada camada.</li>
<li>Escreva uma política JSON de menor privilégio para ler um bucket específico e explique por que ela falha se SecureTransport for false.</li>
<li>Liste três evidências que você coletaria nas primeiras duas horas após detectar uma access key vazada no GitHub.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Na cloud, credencial válida e configuração errada são equivalentes a acesso total.</li>
<li>O provedor protege a nuvem; o cliente protege dados, IAM, rede virtual e aplicação.</li>
<li>Root nunca no dia a dia; humanos via SSO+MFA e workloads via roles temporárias.</li>
<li>Os ataques dominantes são storage aberto, chaves vazadas, SSRF, excesso de permissão e Kubernetes exposto.</li>
<li>CSPM como Prowler e Security Hub transformam auditoria manual em rotina contínua.</li>
</ul>`,
'clx-2': `<p><strong>Nesta aula, você vai aprender a segmentar redes virtuais, fechar portas administrativas, proteger containers e Kubernetes, montar observabilidade de segurança com logs e alertas, mapear LGPD, ISO 27001, SOC 2 e PCI-DSS para controles técnicos e aplicar FinOps de segurança com tagging e IaC escaneada.</strong></p>
<h2>1. Rede virtual: defesa em profundidade de verdade</h2>
<p>Separe ambientes por conta ou subscription sempre que possível: desenvolvimento, homologação e produção não devem compartilhar o mesmo plano de controle sem barreiras. Dentro da VPC/VNet, crie camadas pública, privada de aplicação e privada de dados. Acesso administrativo moderno usa bastion, SSM Session Manager, IAP ou Azure Bastion, com sessão registrada; SSH aberto para a internet é convite permanente a scanners.</p>
<p>Security Groups são allowlists por instância; NACLs/subnets são a segunda cerca, stateless e útil para defesa em profundidade. Nunca exponha porta de administração para 0.0.0.0/0. Use VPC endpoints e private endpoints para que serviços falem sem IP público. Egress também importa: uma aplicação comprometida que pode falar com qualquer IP externo exfiltra com facilidade; restrinja destinos, use DNS/firewall central e registre fluxos.</p>
<pre>Desenho mínimo recomendado:
Conta/subscription por ambiente (dev / staging / prod)
VPC: subnet pública só para NAT/ALB gerenciado
Subnet app privada: sem IP público, sem rota direta aberta
Subnet dados privada: banco inacessível de fora
  Security Group SG-ALB: 443 de 0.0.0.0/0 (se público)
  Security Group SG-APP: 8080 apenas de SG-ALB
  Security Group SG-DB: 5432 apenas de SG-APP</pre>
<div class="tip">⚠ Porta 22 ou 3389 aberta para a internet é encontrada em segundos. Se precisa de acesso administrativo, use túnel privado autenticado e registre a sessão; exceção temporária exige dono, prazo e alerta.</div>
<h2>2. Containers e Kubernetes sem fantasia</h2>
<p>Imagem insegura é vulnerabilidade empacotada. Use base mínima, remova compiladores quando possível, assine imagens com Cosign, mantenha registry privado e bloqueie promoção de imagem com CVE crítico explorável. Em runtime, rode como não-root, monte root filesystem read-only, descarte capabilities desnecessárias, ative seccomp/AppArmor e aplique Pod Security Standards no perfil restricted para cargas sensíveis.</p>
<p>NetworkPolicy deve nascer deny-all e abrir apenas fluxos necessários entre namespaces. Secrets nunca em texto puro no YAML do Git: use External Secrets, Vault ou secret manager do provedor, com rotação e escopo por namespace. Para multi-tenancy real, considere gVisor ou Kata e nós separados por tenant; isolamento de namespace sozinho não é fronteira de segurança de hipervisor.</p>
<pre># Escaneamento e assinatura de imagem
trivy image --severity HIGH,CRITICAL --exit-code 1 registry.local/app:1.4.2
cosign sign --key cosign.key registry.local/app:1.4.2
cosign verify --key cosign.pub registry.local/app:1.4.2

# Pod seguro: essência de um manifesto restrito
# runAsNonRoot: true | readOnlyRootFilesystem: true
# allowPrivilegeEscalation: false | drop: ["ALL"]
kubectl apply -f networkpolicy-deny-all.yaml
kubectl get networkpolicy -A</pre>
<h2>3. Observabilidade: sem log não há investigação</h2>
<p>CloudTrail, Azure Activity Log e GCP Cloud Audit Logs registram chamadas de API. Centralize em conta de logs separada, com retenção mínima de 90 dias e imutabilidade quando o risco exigir. Alerte para login root, criação de chave, mudança de política IAM, alteração em bucket policy, desligamento de log e uso fora do horário. GuardDuty, Microsoft Defender for Cloud e Security Command Center detectam padrões conhecidos e anomalias; flow logs revelam exfiltração e varredura.</p>
<p>Log sem caso de uso é arquivo morto. Defina_owner, severidade, tempo de resposta e destino no SIEM. Teste o alerta: crie uma mudança inofensiva em homologação e prove que o time recebe, investiga e fecha com evidência.</p>
<pre># AWS: trilha, detector e flow logs habilitados
aws cloudtrail describe-trails
aws guardduty list-detectors
aws ec2 describe-flow-logs --filter Name=resource-id,Values=vpc-123

# Azure: diagnóstico e Defender
az monitor diagnostic-settings list --resource RG_RECURSO
az security pricing list --output table

# GCP: auditoria e centro de segurança
gcloud logging read 'protoPayload.methodName="google.iam.admin.v1.IAM.AllowPolicy"' --limit 20
gcloud scc findings list --organization=ORG_ID --limit=20</pre>
<h2>4. Conformidade e FinOps traduzidos para checklist</h2>
<p>Conformidade não é PDF: é controle verificável. LGPD exige base legal, contrato com operador e RIPD quando houver risco; ISO 27001 organiza o SGSI; SOC 2 comprova controles para clientes americanos; PCI-DSS exige segmentação rigorosa do ambiente de cartão. Use CIS Benchmarks como gabarito prático e automatic checks de Prowler, Security Hub ou Defender para transformar exigência em evidência.</p>
<p>FinOps de segurança fecha o ciclo: recurso órfão é superfície esquecida e custo. Exija tags de dono, ambiente e criticidade, bloqueie criação sem tag em política adequada, desligue snapshots sem dono e escaneie IaC no pull request com tfsec/Checkov antes do deploy.</p>
<pre>Mapeamento rápido requisito -&gt; controle:
LGPD dados -&gt; criptografia, DPA, RIPD, canal do titular
ISO 27001 A.5-A.8 -&gt; IAM, logs, fornecedores, continuidade
SOC 2 CC6/CC7 -&gt; acesso lógico, detecção, mudança controlada
PCI-DSS -&gt; segmentação CDE, MFA, WAF, logs de 1 ano
CIS -&gt; benchmarks AWS/Azure/GCP/Kubernetes como checks

# IaC no pipeline: falhar cedo é mais barato
checkov -d infra/ --framework terraform --quiet
tfsec infra/</pre>
<div class="tip">💡 Certificações que pagam: AWS Security Specialty, Azure SC-100 e estudo por CIS Benchmarks. O perfil mais disputado combina DevOps, cloud e segurança com evidência de automação, não só de console.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Desenhe uma VPC com três camadas e escreva quais portas cada Security Group abre, para quem e por quê.</li>
<li>Crie uma NetworkPolicy deny-all e outra que permita apenas app chamando banco no mesmo namespace.</li>
<li>Mapeie um requisito LGPD e um PCI-DSS para três controles técnicos verificáveis por log ou scan.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Segmente por conta, subnet e Security Group; administração só por acesso privado registrado.</li>
<li>Container seguro nasce na imagem, no manifesto restrito, na NetworkPolicy e no secret manager.</li>
<li>CloudTrail/auditoria, GuardDuty/Defender e flow logs precisam ir ao SIEM com alerta testado.</li>
<li>LGPD, ISO 27001, SOC 2 e PCI-DSS viram controles técnicos quando apoiados em CIS e evidências.</li>
<li>Tagging e scan de IaC reduzem custo e impedem misconfiguration de chegar à produção.</li>
</ul>`,
'lgp-1': `<p><strong>Nesta aula, você vai aprender os conceitos da LGPD, os dez princípios do art. 6º, as bases legais corretas para cada tratamento, os direitos do titular e o papel do encarregado, com checklists prontos para auditar uma empresa ou projeto.</strong></p>
<h2>1. O que é a LGPD e quem ela alcança</h2>
<p>A Lei 13.709/2018 disciplina coleta, uso, guarda, compartilhamento e eliminação de dados pessoais no Brasil. Ela se inspira no GDPR europeu, mas tem texto, autoridade e sanções próprios. Aplica-se a organizações no Brasil e também a quem trata dados de titulares localizados no país em hipóteses legais previstas no art. 3º. Analogia universitária: dados pessoais são um bem jurídico da pessoa, não um ativo livre da empresa; a empresa recebe permissão limitada para usar, com finalidade, prazo e dever de prestar contas.</p>
<p>Dado pessoal é informação que identifica ou torna identificável uma pessoa: nome, CPF, e-mail, telefone, foto, localização, hábitos de consumo e identificadores digitais. Dado sensível, art. 5º, II, merece proteção redobrada: origem racial, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual e dado biométrico ou genético. Quanto mais íntimo e discriminável, maior o risco e mais específica precisa ser a base legal.</p>
<pre>Conceitos que você precisa dominar (arts. 5º e 10):
TITULAR: pessoa a quem o dado se refere
CONTROLADOR: decide finalidade e meios
OPERADOR: trata em nome do controlador
ENCARREGADO (DPO): canal com titulares e ANPD
TRATAMENTO: coletar, usar, guardar, compartilhar, apagar
ANONIMIZADO: não identifica ninguém; se reversível,
  continua dado pessoal para fins de LGPD
PSEUDONIMIZADO: troca identificador, mas há chave;</pre>
<h2>2. Os dez princípios do art. 6º na prática</h2>
<p>Finalidade exige propósito legítimo e específico informado antes da coleta. Adequação pede compatibilidade entre uso real e finalidade anunciada. Necessidade impõe minimização: se CPF não é necessário para newsletter, não colete CPF. Livre acesso garante consulta facilitada. Qualidade exige exatidão e atualização. Transparência pede linguagem clara. Segurança e prevenção exigem medidas técnicas e administrativas. Não discriminação veda uso para fins ilícitos ou abusivos. Responsabilização e prestação de contas obrigam a demonstrar conformidade, não apenas afirmá-la.</p>
<p>Na prática diária, transforme cada princípio em pergunta de auditoria. Para que coletamos? Quem acessa? Por quanto tempo guardamos? Como corrigimos erro? Que prova temos?" Se a resposta for coletiva e vaga, o princípio não saiu do papel.</p>
<pre>Checklist de princípios (marque evidência, não intenção):
[ ] Finalidade escrita e comunicada ao titular
[ ] Dados mínimos para a finalidade (necessidade)
[ ] Acesso/correção funcionam em prazo definido
[ ] Dados exatos, com rotina de atualização
[ ] Criptografia, controle de acesso e logs (art. 46)
[ ] Medidas para prevenir dano (art. 46, parágrafo)
[ ] Sem uso discriminatório ou finalidade oculta
[ ] Encarregado identificado e acessível
[ ] Inventário (ROPA) atualizado por tratamento</pre>
<h2>3. Bases legais: consentimento não é tudo</h2>
<p>O Brasil reconhece bases para dados comuns e bases específicas para dados sensíveis. Consentimento precisa ser livre, informado, inequívoco, destacado e revogável a qualquer momento. Legítimo interesse exige balanceamento documentado entre interesse do controlador e direitos do titular. Cumprimento de obrigação legal explica folha de pagamento, notas fiscais e guarda trabalhista sem pedir consentimento. Execução de contrato sustenta entrega do serviço contratado. Proteção da vida e tutela da saúde justificam emergências e cuidados por profissionais. Pesquisa exige anonimização sempre que possível.</p>
<p>O erro clássico é pedir consentimento para tudo, inclusive onde a lei manda guardar. Isso cria falsa sensação de liberdade e contamina a prova: se o titular revoga o que era obrigação legal, a empresa fica entre descumprir a LGPD ou descumprir a lei fiscal/trabalhista.</p>
<pre>Bases legais — quando usar (exemplos):
Consentimento: marketing, cookies não essenciais, foto pública
Legítimo interesse: prevenção à fraude (com balanceamento)
Obrigação legal: folha, NF-e, guarda regulatória
Contrato: cadastro e entrega do serviço solicitado
Vida/saúde: emergência, hospital, tutela por profissional
Pesquisa: estudo com anonimização ou consentimento
Crédito: proteção ao crédito (art. 7º, X)

Para dado SENSÍVEL: use base do art. 11,
nunca "legítimo interesse" genérico.</pre>
<div class="tip">⚠ Consentimento inválido não vira válido com texto bonito. Se a coleta é obrigatória por lei, a base é obrigação legal; se é marketing opcional, precisa ser granular, destacado e fácil de revogar.</div>
<h2>4. Direitos do titular e o encarregado</h2>
<p>O titular pode pedir confirmação de tratamento, acesso, correção, anonimização/bloqueio/eliminação de dados excessivos, portabilidade, informação sobre compartilhamentos, informação sobre não consentir e revogação do consentimento, além de revisão de decisões automatizadas. O prazo legal de resposta confirmação/acesso resumido é imediato ou em até 15 dias na forma do art. 19; o mercado adota 15 dias como teto operacional prudente. Registre pedido, identidade verificada, sistema consultado, resposta e prazo.</p>
<pre>Fluxo de atendimento ao titular (DSR):
1. Receber no canal oficial do encarregado
2. Verificar identidade sem reter dado novo excessivo
3. Localizar em todos sistemas/operadores
4. Confirmar base legal e exceções de guarda
5. Entregar/correger/eliminar conforme o pedido
6. Registrar protocolo, prazo e evidência

Encarregado (art. 41): pessoa indicada pelo
controlador para dialogar com titulares e ANPD.</pre>
<div class="tip">💡 Autoavaliação rápida: sua empresa sabe a base legal de cada coleta, tem política visível, canal do titular e encarregado identificável? Se alguma resposta for não, existe passivo digital mensurável.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Classifique três coletas de uma empresa fictícia como dado comum ou sensível e indique a base legal adequada.</li>
<li>Escreva um fluxo DSR com prazos, sistemas envolvidos e evidência de cada etapa.</li>
<li>Reescreva uma cláusula de consentimento genérica tornando-a granular e revogável.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>A LGPD protege dado pessoal e, com mais força, dado sensível do titular.</li>
<li>Controlador decide, operador trata em nome dele e encarregado é o canal oficial.</li>
<li>Os princípios do art. 6º viram perguntas auditáveis de finalidade a prestação de contas.</li>
<li>Nem tudo é consentimento: obrigação legal, contrato e legítimo interesse têm hipóteses próprias.</li>
<li>Direitos do titular exigem canal, prazo, verificação e registro completo.</li>
</ul>`,
'lgp-2': `<p><strong>Nesta aula, você vai aprender como a ANPD fiscaliza e sanciona, qual é a estrutura completa de um RIPD com fluxo decisório, como montar um programa de conformidade em oito etapas, como responder a vazamentos e quais carreiras e certificações pagam em privacidade.</strong></p>
<h2>1. ANPD e sanções: a dor real</h2>
<p>A Autoridade Nacional de Proteção de Dados é autarquia federal criada pela Lei 14.460/2022, com poder de regulamentar, orientar, fiscalizar e sancionar. Publica guias, regulamentos e decisões que orientam mercado. A fiscalização pode começar por denúncia, representação, incidente público ou ação de ofício. Analogia: a ANPD é o árbitro e também o autor do manual; ignorar suas comunicações é jogar sem conhecer as regras que serão cobradas no fim.</p>
<p>As sanções do art. 52 incluem advertência, multa simples de até 2% do faturamento no Brasil do grupo, limitada a R$ 50 milhões por infração, multa diária, publicização da infração, bloqueio e eliminação de dados, suspensão parcial ou total do tratamento e até proibição de atividade de tratamento. Para micro e pequenas empresas há regime diferenciado, mas não imunidade. Reputação costuma doer mais que o valor: a publicidade expõe a falha a clientes e imprensa.</p>
<pre>Roteiro de conformidade mínimo (evidência):
[ ] Inventário/ROPA por sistema e finalidade
[ ] Base legal mapeada tratamento a tratamento
[ ] Política de privacidade clara e atualizada
[ ] Canal do titular + encarregado identificável
[ ] DPA com cada operador/fornecedor
[ ] Segurança: criptografia, acesso, logs (art. 46)
[ ] Plano de resposta a incidentes testado
[ ] Treinamento e cláusula de confidencialidade</pre>
<h2>2. RIPD: o documento que prova diligência</h2>
<p>O Relatório de Impacto à Proteção de Dados Pessoais é exigido quando o tratamento pode gerar risco elevado aos direitos dos titulares, em especial dados sensíveis, biometria, saúde, crianças e adolescentes, perfilamento em larga escala ou transferência internacional complexa. A ANPD pode requisitá-lo e o guia oficial oferece modelo. O RIPD não é burocracia: é a demonstração de que riscos foram identificados antes do dano.</p>
<p>Comece descrevendo finalidade, categorias de dados, titulares, sistemas, operadores, prazos e transferências. Depois identifique riscos como acesso indevido, vazamento, discriminação por perfil, uso secundário incompatível e reidentificação. Para cada risco, descreva probabilidade, impacto, medida preventiva/corretiva e risco residual. Feche com decisão fundamentada e assinaturas do encarregado e do responsável.</p>
<pre>Fluxo RIPD passo a passo:
1. Triagem: risco alto? sensível? escala? menores?
2. Descrever tratamento e fluxo de dados (diagrama)
3. Mapear operadores e transferências internacionais
4. Avaliar riscos: probabilidade x impacto
5. Mitigações: minimização, criptografia, acesso, logs
6. Risco residual e decisão: seguir / ajustar / não seguir
7. Assinatura encarregado + responsável (art. 38)

Pergunta-chave: se vazar amanhã, este documento
mostra diligência ou mostra improviso?</pre>
<div class="tip">⚠ Vazamento de dado pessoal relevante deve ser comunicado à ANPD e aos titulares afetados em prazo razoável, hoje disciplinado pelo regulamento de incidente. Esperar "ter certeza" enquanto o risco cresce agrava a infração.</div>
<h2>3. Programa de conformidade e transferência internacional</h2>
<p>O programa começa no inventário: o que existe, onde está, por quê, por quanto tempo e com quem é compartilhado. Em seguida vêm bases legais, política, direitos, contratos, segurança, resposta a incidentes e treinamento. Não pule etapas por ordem de facilidade; fornecedor sem DPA e sistema sem log são riscos vivos.</p>
<p>Transferência internacional segue o art. 33: país com nível adequado, garantias contratuais, normas corporativas globais, consentimento específico, execução de contrato ou hipóteses legais. Contratos com nuvem estrangeira precisam prever localização, suboperadores, criptografia, notificação de incidente e eliminação ao término. Em B2B, grandes empresas auditam fornecedores: estar adequado vira vantagem comercial e requisito de contrato.</p>
<pre>Resposta a incidente (primeiras horas):
1. Conter: isolar sistema, revogar acessos, preservar logs
2. Avaliar: quais dados, titulares, risco e status ANPD
3. Comunicar: encarregado, diretoria, ANPD/titulares se relevante
4. Registrar linha do tempo com evidências
5. Corrigir causa raiz e testar medida adotada
6. Revisar RIPD/inventário após o aprendizado

DPA mínimo: finalidade, instruções, confidencialidade,
medidas de segurança, suboperadores, incidente e retorno/eliminação.</pre>
<h2>4. Carreira em privacidade</h2>
<p>Encarregado pode ser funcionário ou serviço externo, remunerado entre R$ 8 mil e R$ 25 mil conforme porte e risco. Analista de privacidade atua em inventário, DSRs, contratos e treinamento, tipicamente entre R$ 4 mil e R$ 12 mil. Advogados e consultores digitais crescem porque cada startup, e-commerce, healthtech e fintech precisa comprovar conformidade para clientes e investidores. Certificações internacionais como CIPP/E, CIPM e CDPSE do IAPP/ISACA aumentam empregabilidade, mas experiência em caso real vale mais que selo isolado.</p>
<pre>Trilha prática de 60 dias:
Semanas 1-2: inventário e bases legais de um caso fictício
Semanas 3-4: política, canal DSR e matriz de operadores
Semanas 5-6: RIPD de biometria/saúde e plano de incidente
Semanas 7-8: simulado de vazamento com linha do tempo

Entregável público: modelo de ROPA + RIPD anonimizado.</pre>
<div class="tip">💡 Monte um portfólio com ROPA, fluxo DSR e RIPD fictício anonimizados. Em entrevista, mostrar documento bem estruturado vale mais que repetir artigos decorados.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Elabore a triagem e o sumário de um RIPD para reconhecimento facial em condomínio residencial.</li>
<li>Monte a linha do tempo das primeiras 6 horas de um vazamento com dados de saúde.</li>
<li>Liste cláusulas mínimas de um DPA com provedor de nuvem estrangeiro.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>A ANPD regulamenta, fiscaliza e aplica sanções que vão de advertência à proibição de tratamento.</li>
<li>Multa pode chegar a 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração, além do dano reputacional.</li>
<li>RIPD descreve tratamento, riscos, mitigações, risco residual e decisão assinada.</li>
<li>Conformidade exige inventário, bases legais, contratos, segurança, canal do titular e treinamento.</li>
<li>Privacidade virou requisito comercial: fornecedor adequado fecha contrato que o concorrente não fecha.</li>
</ul>`,
'esp-1': `<p><strong>Nesta aula, você vai aprender a pronúncia espanhola que destrava o sotaque brasileiro, os falsos cognatos que mais traem, uma base de vocabulário e pronomes para se apresentar e um método de imersão desde a primeira semana.</strong></p>
<h2>1. A vantagem brasileira e o risco do portunhol</h2>
<p>Brasileiros entendem grande parte do espanhol falado por causa do vocabulário latino comum e da fonologia relativamente transparente. Ouvir e compreender, porém, não equivale a falar. O desafio central é abandonar o portunhol sem cristalizar erros: trocar vogais portuguesas por vogais espanholas puras, respeitar rr e j, e aprender onde o português mente. Analogia: entender espanhol lendo é como reconhecer uma música; falar bem exige tocar o instrumento, com boca, língua e ouvido treinados em voz alta.</p>
<p>Comece eliminando a ideia de que espanhol é português simplificado. Há cognatos verdadeiros em abundância, mas também falsos amigos, gramática distinta e variação regional. A boa notícia: ortografia espanhola é mais fonética que a portuguesa e a frase básica é direta.</p>
<pre>Tabela de pronúncia essencial:
a = "á" curto | e = "ê" puro | i = "í" | o = "ô" | u = "ú"
h = muda sempre no início/m meio | b/v = mesmo som suave
j = "r" gutural forte | gu+güe = "gwê" | ll = som de y/iá
ñ = nh | rr = vibração múltipla | c+e/i,z = s/th conforme região
qu = k | x = normalmente "cs" | y = "i" ou "y" conforme posição

casa/queso/noche/año/perro: ca-sa / KE-so / NO-che / A-nho / PE-rro</pre>
<h2>2. As dez regras que corrigem o sotaque</h2>
<p>Primeiro, vogais sempre puras e curtas: <em>café</em> não tem ditongo final português. Segundo, <strong>j</strong> sai da garganta, como um r forte espanhol. Terceiro, <strong>h</strong> é muda em <em>hablar</em>. Quarto, <strong>ll</strong> em grande parte da América soa como <em>y</em> suavizado, por isso <em>llamar</em> tende a YA-mar. Quinto, <strong>rr</strong> distingue <em>pero</em> (mas) de <em>perro</em> (cachorro).</p>
<p>Na Espanha usa-se distinción: c antes de e/i e z frequentemente soam como th inglês. Na América Latina, predomina s. Não imite as duas ao mesmo tempo: escolha uma norma de escuta e seja consistente. B e V têm som próximo, mesmo na escrita.</p>
<pre>Treino de boca em voz alta (repita devagar):
La casa es grande. | El perro corre mucho.
La niña quiere jugar mañana. | Gracias por venir.
El jamón y el queso están en la mesa.
Yo hablo portugués y estoy estudiando español.

Regra de ouro: grave-se 1 minuto por dia;
compare o áudio consigo mesmo, não com um nativo perfeito.</pre>
<h2>3. Falsos cognatos e vocabulário-base</h2>
<p>Falso cognato é palavra parecida com sentido diferente ou parcialmente diferente. <em>Embarazada</em> significa grávida, não envergonhada; vergonha é <em>vergüenza</em>. <em>Éxito</em> é sucesso. <em>Oficina</em> na Espanha pode ser escritório, enquanto oficina mecânica é <em>taller</em>. <em>Lengua</em> serve para língua anatômica e idioma. <em>Pero</em> é mas; <em>perro</em> é cachorro.</p>
<p>Para sobreviver, domine pronomes, conectores e verbos de alta frequência antes de listas fantasiosas. Apresente-se com ser e estar já na aula 2, mas memorize a forma: yo soy, tú eres, él/ella es, nosotros somos, ustedes son.</p>
<pre>Pronomes e palavras de alta frequência:
yo/tú/él/ella | nosotros/as | vosotros/as (Espanha) | ustedes
esto/eso/aquí/allí | ahora/más tarde/temprano | mucho/poco
porque/pero/cuando/donde | también/tampoco/siempre | hoy/ayer/mañana

Verbos-base: ser, estar, tener, hacer, poder, querer,
saber, ir, ver, hablar, comer, vivir, trabajar, estudiar</pre>
<div class="tip">⚠ Não confie na primeira impressão do cognato. Ao encontrar palavra parecida, confira o sentido em frase real; embarazada é o exemplo clássico que muda completamente uma conversa.</div>
<h2>4. Imersão possível desde a semana um</h2>
<p>Imersão não exige morar fora. Use áudio original com legenda em espanhol, notícias curtas da BBC Mundo ou RTVE, músicas com letra aberta e podcasts para aprendizes como Notes in Spanish e Español con Juan. Troque o idioma do celular para espanhol e rotule objetos em casa. O cérebro aprende melhor quando a palavra está ligada a ação e contexto, não a tradução isolada.</p>
<pre>Diálogo-modelo de apresentação:
— Hola, ¿qué tal? Yo me llamo Ana. Soy de Brasil.
— Mucho gusto, Ana. Yo soy Carlos, de México.
— ¿Dónde vives ahora? — Vivo en São Paulo.
— ¿Hablas portugués? — Sí, hablo portugués y estoy
  aprendiendo español. — ¡Qué bueno!

Repita o diálogo trocando nome, país e cidade.</pre>
<div class="tip">💡 Leia uma notícia curta em voz alta por dez minutos ao dia. Pronúncia é musculatura: repetir trava-línguas e diálogos curtos muda o sotaque mais rápido que decorar listas.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Grave um minuto lendo a tabela e destaque rr, j, ll e ñ para revisar no dia seguinte.</li>
<li>Crie dez frases com falsos cognatos e traduza olhando o sentido, não a semelhança.</li>
<li>Adapte o diálogo trocando sua cidade e três verbos-base.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Brasileiro compreende muito espanhol, mas precisa treinar pronúncia para falar bem.</li>
<li>Vogais puras, h muda, j gutural, ll e rr são as correções de maior impacto.</li>
<li>Distinción é espanhola; na América Latina predomina o som de s.</li>
<li>Falsos cognatos exigem verificação contextual, especialmente embarazada e éxito.</li>
<li>Imersão diária curta com voz alta constrói base sólida desde a semana um.</li>
</ul>`,
'esp-2': `<p><strong>Nesta aula, você vai aprender a diferença prática entre ser e estar, a conjugação regular do presente, os irregulares que resolvem o dia a dia, o pretérito para ações concluídas e o futuro/condicional formados a partir do infinitivo.</strong></p>
<h2>1. Ser versus estar: essência e estado</h2>
<p>Português usa um verbo para muitas ideias; espanhol separa <strong>ser</strong>, ligado a identidade, origem, profissão, característica estável, material e hora, de <strong>estar</strong>, ligado a estado temporário, localização, condição e resultado de ação. A analogia é fotografar versus definir: ser diz o que a coisa é, estar diz como ela está naquele momento ou onde ela se encontra.</p>
<p>Há adjetivos cujo sentido muda com o verbo. <em>Es listo</em> é inteligente; <em>está listo</em> é pronto. <em>Es rico</em> descreve pessoa rica; <em>está rico</em> descreve comida saborosa. <em>Está malo</em> pode indicar doença ou comida estragada. Não traduza palavra por palavra; aprenda a construção inteira.</p>
<pre>SER: soy, eres, es, somos, sois, son
Soy médico. Es de Brasil. La casa es grande. Son las tres.
ESTAR: estoy, estás, está, estamos, estáis, están
Estoy cansado. Está en casa. La puerta está abierta. Está frío.

Mnemônico: SER = essência/fato; ESTAR = estado/local.</pre>
<h2>2. Presente regular e irregulares que importam</h2>
<p>Em <strong>-ar</strong>, o presente termina em o, as, a, amos, áis, an. Em <strong>-er/-ir</strong>, as terminações são muito parecidas: o, es, e, emos/imos, éis/ís, en. A maioria das frases diárias nasce de poucos verbos: ser, estar, tener, ir, hacer, poder, querer, saber e ver. Alguns mudam vogal, como poder (puedo) e querer (quiero); outros têm primeira pessoa especial, como tener (tengo) e hacer (hago).</p>
<p>Estude por blocos de uso: falar de si, rotina, trabalho, comida, deslocamento e opinião. Conjugar tabela sem frase produz memória curta; conjugar dentro de diálogos produz fala.</p>
<pre>Conjugação modelo:
hablar: hablo, hablas, habla, hablamos, habláis, hablan
comer: como, comes, come, comemos, coméis, comen
vivir: vivo, vives, vive, vivimos, vivís, viven

Irregulares úteis (yo/tú/él):
tengo/tienes/tiene | hago/haces/hace | puedo/puedes/puede
quiero/quieres/quiere | sé/sabes/sabe | veo/ves/ve
voy/vas/va | doy/das/da</pre>
<h2>3. Pretérito: passado concluído</h2>
<p>O pretérito narra fatos fechados no passado, marcados por ontem, no ano passado, já ou uma data. Para -ar, as marcas são é, aste, ó, amos, asteis, aron; para -er/-ir, í, iste, ió, imos, isteis, ieron, com acentuação nas formas de eu e ele/ela. Irregulares frequentes formam grupos: tener fez tuve; dizer fez dije; vir fez vine; poder fez pude; saber fez supe. Ser e ir compartilham fui, fuiste, fue.</p>
<p>A mudança ortográfica c para qu em hacer (hice) preserva som diante de e/i. Não decore alfabetos de exceções: aprenda famílias por radical e use em narrativas curtas sobre ontem.</p>
<pre>Pretérito que você usa amanhã:
Ayer hablé con Ana. Comimos pizza y vimos una película.
El año pasado viví en Madrid. Ella fue a la escuela.
Tuvimos una reunión importante. Hice la tarea y supe la verdad.

QUANDO: ontem, el año pasado, ya, una vez — fato fechado.</pre>
<h2>4. Futuro, condicional e porquês</h2>
<p>O futuro preserva o aluno preguiçoso: pegue o infinitivo inteiro e some é, ás, á, emos, éis, án. Assim, hablará e comerás saem sem trocar radical. Alguns verbos têm radical próprio, como tener (tendré), poder (podré), decir (diré) e hacer (haré). O condicional usa as terminações do imperfeito ao infinitivo: hablaría, comerías; expressa desejo educado, hipótese e pedido gentil.</p>
<p>Os porquês do espanhol espelham o português: <em>por qué</em> pergunta, <em>porque</em> responde, <em>por que</em> combina preposição e relativo, <em>por qué</em> final com acento pode aparecer isolado. A diferença é fonética e ortográfica, não lógica.</p>
<pre>Futuro e condicional:
Mañana hablaré con el cliente. | Tendré la respuesta hoy.
Yo comería pizza, pero trabajo hasta tarde.
¿Podría repetir, por favor? | Haría el informe mañana.

Porquês:
¿Por qué llegaste tarde? — Porque había tráfico.</pre>
<div class="tip">⚠ Não use estar para profissão, origem ou hora. Soy médico e es de Brasil são ser; estoy en casa e está enfermo são estar. O nativo percebe o erro imediatamente.</div>
<div class="tip">💡 Método eficiente para brasileiros: 70% input compreensível e 30% produção. Fale sozinho narrando ações em voz alta e use tandem quando houver base mínima.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva oito frases alternando ser e estar, incluindo dois adjetivos que mudam de sentido.</li>
<li>Conjugue eles/elas e nós de hablar, comer e poder no presente.</li>
<li>Narre três linhas sobre ontem usando pretérito e uma sobre amanhã usando futuro.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Ser expressa essência e fato; estar expressa estado, condição e localização.</li>
<li>Presente regular segue -ar, -er e -ir com padrões previsíveis.</li>
<li>Tener, hacer, poder, querer, saber e ir concentram os irregulares do dia a dia.</li>
<li>Pretérito marca passado concluído; futuro e condicional partem do infinitivo.</li>
<li>Aprender por frases e diálogos retém mais que tabelas isoladas.</li>
</ul>`,
'esp-3': `<p><strong>Nesta aula, você vai aprender o subjuntivo sem monstros, gatilhos relacionais e emocionais que o disparam, frases prontas de conversação natural, variações regionais de Espanha e América Latina e um plano realista de fluência em 90 dias.</strong></p>
<h2>1. Subjuntivo: fato versus hipótese</h2>
<p>O subjuntivo não é um tempo de passado; é um modo para apresentar conteúdo como desejo, dúvida, emoção, recomendação, possibilidade ou influência. Indicativo apresenta fato: <em>yo hablo español</em>. Quando outro sujeito quer, pede ou duvida, o verbo dependente entra no subjuntivo: <em>quiero que hables español</em>. A regra de formação é trocar a vogal temática a partir da forma de yo no presente: hablar gera hable; comer gera coma; vivir gera viva.</p>
<p>Cinco verbos essenciais quebram o padrão e devem ser decorados como bloco: ser (sea), ir (vaya), saber (sepa), haber (haya) e estar (esté). Sem eles, metade das frases reais trava.</p>
<pre>Formação prática:
hablar (hablo) -&gt; hable, hables, hable, hablemos, habléis, hablen
comer (como) -&gt; coma, comas, coma, comamos, comáis, coman
vivir (vivo) -&gt; viva, vivas, viva, vivamos, viváis, vivan
tener (tengo) -&gt; tenga | poder (puedo) -&gt; pueda

Esenciales: sea, vaya, sepa, haya, esté, dé</pre>
<h2>2. Gatilhos WEIRDO e o poder de ojalá</h2>
<p>Use o mnemônico WEIRDO: wishes, emotions, impersonal expressions, recommendations, doubt e ojalá. Querer que, alegrar-se que, ser importante que, recomendar que e duvidar que disparam subjuntivo. Ojalá, de origem árabe associada a Deus queira, pode abrir desejo sem conjunção que: <em>ojalá llueva</em>. É uma das marcas mais naturais do espanhol falado.</p>
<p>Observe sujeitos: se eu quero que eu mesmo faça, uso infinitivo; se quero que outro faça, subjuntivo. Esa lógica evita o erro mais comum. <em>Quiero estudiar</em> contrasta com <em>quiero que estudies</em>.</p>
<pre>Gatilhos com frase (tradução entre parênteses):
Quiero que vengas hoy. (quero que você venha hoje)
Me alegra que estés aquí. (alegro-me que esteja aqui)
Es importante que estudies. (é importante que estude)
Recomiendo que lo hagas. (recomendo que faça)
Dudo que sea verdad. (duvido que seja verdade)
Ojalá todo salga bien. (tomara que tudo saia bem)</pre>
<h2>3. Conversação natural e variações regionais</h2>
<p>Nativo não junta verbos como manual. Usa muletas e reações: <em>¿qué tal?</em>, <em>la verdad es que</em>, <em>o sea</em>, <em>bueno</em>, <em>ya veo</em>, <em>de nada</em> e <em>¡qué fuerte!</em>. Na Espanha ouve-se <em>qué guay</em>, <em>mola</em> e <em>chaval</em>, além de vosotros. No México surgem <em>chido</em> e o respeitoso <em>mande</em>. Na Argentina, voseo com vos cambia conjugações: <em>vos tenés</em>. Chile e Colômbia têm gírias de contexto; algumas podem ofender conforme tom.</p>
<p>Aprenda uma norma para produzir e muitas para compreender. Escolha espanhol neutro latino ou peninsular conforme destino, mas reconheça as outras.</p>
<pre>Diálogo natural:
— ¿Qué tal el viaje? — Muy bien, la verdad.
— ¿Conociste Oaxaca? — Sí, o sea, fui dos días.
— ¡Qué chévere! ¿Te gustó? — Me encantó. Ojalá vuelva pronto.

Muletas úteis: bueno, entonces, pues, mira, ¿sabes?</pre>
<div class="tip">⚠ Gíria regional não é neutra. Che, boludo, weón e termos semelhantes mudam de aceitação conforme intimidade e país; use primeiro espanhol neutro e observe o interlocutor.</div>
<h2>4. Plano de 90 dias e mercado</h2>
<p>Nos dias 1 a 30, fixe pronúncia, 500 palavras e presente. Nos dias 31 a 60, adicione pretérito, futuro e subjuntivo básico com conversação duas vezes por semana. Nos dias 61 a 90, consuma notícias e séries sem legenda, escreva diário de cinco linhas e faça tandem regular. A meta DELE B1/B2 mostra autonomia real; B2 costuma ser exigido em vagas internacionais.</p>
<p>No Brasil, espanhol abre logística, comércio exterior, agro, saúde de fronteira, atendimento bilíngue e tradução português-espanhol. É o maior par de localização da América Latina. Empresas como Mercado Libre e produtoras de streaming demandam revisão cultural, não só tradução literal.</p>
<pre>Rotina semanal enxuta:
2a-6a: 15 min escuta + 10 min fala em voz alta
Sábado: série com legenda em espanhol (sem áudio dublado)
Domingo: diário de 5 linhas + revisão de erros da semana

Meta mensurável: 1 conversa de 10 min sem trocar para português.</pre>
<div class="tip">💡 Melhor errado que calado: erro corrige; silêncio cristaliza. Fale, registre, revise a mesma frase com nativo ou professor e repita até virar automática.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Transforme cinco desejos em subjuntivo usando quiero que e es importante que.</li>
<li>Escreva um diálogo de oito turnos com três muletas naturais.</li>
<li>Monte seu calendário de 90 dias com input, produção e revisão semanal.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Subjuntivo marca hipótese, desejo, emoção, recomendação e dúvida.</li>
<li>A formação parte da vogal de yo e tem seis irregulares essenciais.</li>
<li>WEIRDO e ojalá são os atalhos de reconhecimento mais úteis.</li>
<li>Há Espanha, México, Argentina, Colômbia e Chile com normas perceptíveis.</li>
<li>Fluência em 90 dias exige escuta, fala diária e correção registrada.</li>
</ul>`,
'frx-1': `<p><strong>Nesta aula, você vai aprender as regras que tornam o francês legível, vogais nasais e o u francês, liaison, saudações de sobrevivência, números até 99 no sistema vigesimal e a conjugação de être e avoir sem trocar os verbos.</strong></p>
<h2>1. Por que o francês parece não se ler</h2>
<p>O francês tem ortografia histórica, mas não é caos. Aprenda poucas regras e a leitura muda. Em geral, consoante final é muda, com exceções frequentes em C, E, F, L e R, lembradas pela sigla <em>Careful</em>: se a palavra termina em c, e, f, l, r ou u, a letra costuma soar; fora, tende ao silêncio. Assim, <em>petit</em> termina em i sonoro e t mudo; <em>bonjour</em> preserva j e r.</p>
<p>Nasais como on, an, en e in produzem vogal nasalizada, sem pronunciar n final isolado. O u francês é um i dito com lábios arredondados, som inexistente em português. O r é gutural, próximo ao j espanhol. Liaison liga uma palavra à seguinte quando a primeira termina em consoante muda e a segunda começa por vogal: <em>les amis</em> soa com z de ligação.</p>
<pre>Tabela de leitura rápida:
Finais mudas: petit, grand, chat (t/d mudos em geral)
Careful (C-E-F-L-R-U): sac, café, neuf, sel, jour, tu
Nasais: bon, vin, lent, un (ar pelo nariz, sem n final claro)
u francês: tu = "tü"; ou = "u" português em tout
R gutural: Paris, rouge, merci (garganta leve)
Liaison: les amis, nous avons, très important</pre>
<h2>2. Saudações e frases de sobrevivência</h2>
<p>Na França, <em>bonjour</em> é obrigatório ao entrar em loja e funciona até o fim da tarde; <em>bonsoir</em> marca noite. <em>Salut</em> serve para oi e tchau entre amigos. <em>Merci beaucoup</em> agradece com intensidade, <em>s'il vous plaît</em> pede com cortesia e <em>pardon/excusez-moi</em> corrige uma aproximação. A cultura valoriza rituais breves de polidez; pular a saudação parece rude mesmo quando a frase seguinte está perfeita.</p>
<pre>Frases-modelo (português ao lado):
Bonjour, comment ça va? = Oi, como vai?
Ça va bien, merci. Et vous? = Vou bem. E você?
Enchanté(e). Je suis brésilien(ne). = Prazer. Sou brasileiro(a).
S'il vous plaît, l'addition. = A conta, por favor.
Où sont les toilettes? = Onde ficam os banheiros?
Je ne sais pas. = Eu não sei.</pre>
<h2>3. Números: base 20 escondida</h2>
<p>Até 16 há formas próprias, depois 17, 18 e 19 são dez mais unidade. De 20 a 60 o sistema parece decimal. A partir de 70, a França usa base 20: 70 é sessenta e dez, 80 é quatro vezes vinte, 90 é quatro vezes vinte e dez. Bélgica e Suíça usam septante, octante e nonante, mais regulares. Para entender falante francês, decore as três fórmulas e reconheça que 97 soa como quatro-vinte-dez-sete.</p>
<pre>Números essenciais:
0 zéro, 1 un, 2 deux, 3 trois, 4 quatre, 5 cinq
6 six, 7 sept, 8 huit, 9 neuf, 10 dix
11 onze, 12 douze, 17 dix-sept, 20 vingt
70 soixante-dix | 80 quatre-vingts | 90 quatre-vingt-dix
72 soixante-douze | 95 quatre-vingt-quinze</pre>
<div class="tip">⚠ Idade, fome, sede, calor, frio e medo usam avoir em francês. Diga j'ai 25 ans e j'ai faim; jamais être nessas construções. O português diz estou com fome, mas a lógica francesa é ter fome.</div>
<h2>4. Être e avoir: os dois pilares</h2>
<p><strong>Être</strong> cobre ser e estar: identidade, profissão, origem, característica, localização e estado com alguns adjetivos. <strong>Avoir</strong> significa ter e auxilia tempos compostos, além de expressar sensações corporais e idade. A troca é tão central que muda o significado da frase: <em>je suis prêt</em> (estou pronto) contrasta com construções de posse com avoir.</p>
<p>Pronome + verbo formam blocos automáticos. Aprenda leitura, audição e escrita das duas conjugações antes de tentar frases longas; elas aparecem em quase toda conversa.</p>
<pre>ÊTRE: je suis, tu es, il/elle est, nous sommes, vous êtes, ils sont
Je suis brésilien. Elle est fatiguée. Nous sommes à Paris.

AVOIR: j'ai, tu as, il/elle a, nous avons, vous avez, ils ont
J'ai un livre. Tu as faim? Il a vingt ans. Nous avons temps.

E mudo final: petite = pô-tit; liaison: les enfants.</pre>
<div class="tip">💡 Use Duolingo só como aquecimento. O salto vem com InnerFrench, noticiário com legenda em francês e repetição em voz alta das regras de leitura.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Leia em voz alta dez palavras terminadas em consoante e classifique qual final soa.</li>
<li>Escreva números de 67 a 99 misturando França e Bélgica/Suíça.</li>
<li>Crie um diálogo de chegada a um café usando bonjour, s'il vous plaît e l'addition.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>O francês fica previsível com finais mudos, Careful, nasais e liaison.</li>
<li>O u nasalizado e o r gutural são sons novos para brasileiros.</li>
<li>70, 80 e 90 seguem lógica vigesimal na França.</li>
<li>Être expressa ser/estar; avoir expressa ter, idade e sensações.</li>
<li>Polidez inicial com bonjour é parte da língua e da cultura.</li>
</ul>`,
'frx-2': `<p><strong>Nesta aula, você vai aprender o passé composé com avoir e être, a concordância do particípio, o futuro próximo e o futuro simples, as três formas de pergunta, a negativa ne...pas e conectores que elevam sua fala do nível turista ao nível funcional.</strong></p>
<h2>1. Passé composé: passado de ação concluída</h2>
<p>O passé composé combina avoir ou être no presente com o particípio passado. Verbos regulares terminam em é para -er, i para -ir/-oir conforme família e u para muitos -re. Irregulares essenciais incluem pris (pegar), fait (fazer), été (ser/estar), eu (ter), dit (dizer), vu (ver) e écrit (escrever). A escolha do auxiliar segue ideia: a maioria usa avoir; movimento, mudança de estado e reflexivos usam être.</p>
<p>Quando o auxiliar é être, o particípio concorda em gênero e número com o sujeito: <em>elle est allée</em>, <em>ils sont partis</em>. Com avoir, concordância ocorre apenas se houver objeto direto antes do verbo, regra que pode ficar para leitura guiada inicial; na fala, priorize auxiliar e particípio corretos.</p>
<pre>Formação e exemplos:
J'ai mangé. = Eu comi. | Nous avons fini. = Terminamos.
Il est allé à Paris. = Ele foi a Paris.
Elle est allée à Paris. = Ela foi a Paris.
Ils sont partis tôt. = Eles partiram cedo.
Verbes com être: aller, venir, arriver, partir, entrer,
sortir, monter, descendre, rester, tomber, naître, mourir
+ TODOS reflexivos: se lever, s'appeler, se coucher</pre>
<h2>2. Futuro próximo e futuro simples</h2>
<p>O futuro próximo usa aller conjugado mais infinitivo e domina a fala: <em>je vais manger</em>, <em>nous allons partir</em>. É intuitivo porque o movimento já foi aprendido. O futuro simples junta infinitivo às terminações ai, as, a, ons, ez, ont e aparece em escrita, previsões e compromissos formais. Alguns radicais mudam, como avoir (aurai), être (serai) e faire (ferai).</p>
<p>Para planos imediatos, futur proche soa natural. Para promessas, textos e projeções, futuro simples é mais preciso. Não force o futuro simples em conversa informal quando o nativo diria je vais.</p>
<pre>Je vais travailler demain. = Vou trabalhar amanhã.
Tu vas finir à quelle heure? = Vai terminar a que horas?
Nous allons visiter le musée. = Vamos visitar o museu.

Futuro simples: je travaillerai, tu finiras, il partira,
nous ferons, vous aurez, ils seront</pre>
<h2>3. Perguntas, negativas e conectores</h2>
<p>Há três registros de pergunta. Na fala informal, basta entonação ascendente: <em>tu viens?</em>. No padrão, <em>est-ce que tu viens?</em>. No formal, inverte-se sujeito e verbo: <em>viens-tu?</em>. A negativa clássica envolve o verbo conjugado com <em>ne...pas</em>; na oralidade, ne costuma cair e fica <em>je sais pas</em>. Outras negativas frequentes: jamais (nunca), plus (não mais), rien (nada) e aucun (nenhum).</p>
<p>Conectores dão arquitetura ao discurso. <em>Mais</em> opõe, <em>donc</em> conclui, <em>parce que</em> explica, <em>puisque</em> introduz causa conhecida, <em>cependant/pourtant</em> contrapõe, <em>en fait</em> corrige e <em>quand même</em> concede. Use poucos e bem.</p>
<pre>Est-ce que vous parlez portugais?
Tu parles portugais? (informal)
Parlez-vous portugais? (formal)

Je ne sais pas. | Je n'ai pas d'argent. | Il ne vient jamais.
D'abord, ensuite, enfin; déjà, encore, toujours; aussi/également.</pre>
<div class="tip">⚠ J'ai allé não existe: aller sempre usa être no passé composé. Diga je suis allé(e), com concordância quando o sujeito for feminino ou plural.</div>
<h2>4. Mundo francófono, estudo e carreira</h2>
<p>O francês não pertence só à França. Bélgica, Suíça e Canadá, sobretudo Quebec, mantêm uso oficial ou forte. Na África, cerca de dois terços dos falantes vivem em países como Senegal, Costa do Marfim, Marrocos e República Democrática do Congo, em contextos distintos. Organizações como ONU, União Europeia, OTAN, Cruz Vermelha e Olimpíadas usam francês como língua de trabalho.</p>
<p>Para empresas, francês combinado a direito, engenharia, comércio ou cooperação internacional abre portas em L'Oréal, LVMH, Total, Air France, ONGs e governos. O exame DELF/DALF certifica A1-C2 e pode ser vitalício conforme nível. Um plano de 60 dias alterna pronúncia, être/avoir, passé composé, futuro e imersão diária.</p>
<pre>Vocabulário de conectores em frase:
Je suis fatigué, donc je vais dormir. (então)
Il pleut, mais nous sortons quand même. (mesmo assim)
Parce que c'est important. | En fait, je préfère demain.
D'abord, ensuite et enfin: estrutura de apresentação.

Carreira: diplomacia, ONGs, luxo, energia, África francófona.</pre>
<div class="tip">💡 Em 60 dias: semanas 1-2 pronúncia e être/avoir; 3-4 passé composé e negativas; 5-6 futuro e conectores; depois podcast e série com legenda em francês todos os dias.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva seis frases no passé composé, três com avoir e três com être.</li>
<li>Reescreva três perguntas nos registros informal, padrão e formal.</li>
<li>Monte um parágrafo de seis linhas usando donc, parce que, mais e ensuite.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Passé composé une être/avoir ao particípio passado.</li>
<li>Verbos de movimento e reflexivos usam être e concordam com o sujeito.</li>
<li>Futuro próximo domina a fala; futuro simples marca escrita e formalidade.</li>
<li>Perguntas variam por entonação, est-ce que e inversão.</li>
<li>Francês abre Europa, Canadá, África e organizações internacionais.</li>
</ul>`,
'alm-1': `<p><strong>Nesta aula, você vai aprender a pronúncia alemã quase fonética, as vogais redondas ü e ö, saudações de sobrevivência, os números com unidade antes da dezena e os artigos der/die/das com truques de gênero que acertam a maioria das palavras.</strong></p>
<h2>1. A boa notícia: alemão se lê</h2>
<p>Depois do francês, o alemão parece um alívio: a relação entre letra e som é muito mais previsível. W soa como v de <em>Wasser</em> (água). S no início de sílaba soa como z, como em <em>Sonne</em> (sol), pronunciado "zonê". V é f, como em <em>Vater</em> (pai), "fatê". Z é ts, como em <em>Zeit</em> (tempo), "tsait". J é i deslizado, como em <em>Ja</em> (sim), "ya".</p>
<p>O e final é fechado, quase "ê": <em>beste</em> soa "bestê". Ditongos seguem padrões fixos: ei é ai (<em>nein</em> = "nain", não), ie é i longo (<em>wie</em> = "vii", como), eu/äu é oi (<em>Freund</em> = "froind", amigo) e au é au (<em>Haus</em> = "haus", casa). Quem domina essas oito trocas já lê metade do vocabulário cotidiano sem consultar dicionário.</p>
<pre>Tabela de pronúncia (letra -> som pt-BR):
W = v | S inicial = z | V = f | Z = ts | J = i (ya)
EI = ai | IE = i longo | EU/ÄU = oi | AU = au
CH = r de garganta suave | R = rolado de garganta
H após vogal: alonga a vogal (Sohn = "zoon")
SP/ST inicial: "schp"/"scht" (sprechen, Stadt)</pre>
<h2>2. Ü, Ö e CH: os três sons novos</h2>
<p>As vogais arredondadas são o maior desafio para brasileiros porque não existem em português. Para produzir ü, coloque a boca na forma de "i" sorrindo e diga "u": sai um som entre i e u, como em <em>über</em> (sobre). Para ö, coloque a boca de "o" e diga "e": sai um som entre e e o, como em <em>schön</em> (bonito).</p>
<p>O ch é gutural e suave, um raspar leve no fundo da garganta, parecido com o r espanhol de <em>jamón</em> dito baixo: <em>Bach</em> e <em>ich</em>. Depois de vogais claras, o ch fica mais fricativo; depois de consoantes, mais suave. Não tente o "c" português de "tch": o alemão empurra o ar pela garganta, não pela língua.</p>
<pre>Treino em voz alta (repita devagar):
schön = "cheun" (e com boca de o)
über = "über" (i com boca de u)
Buch (livro) | ich (eu) | Mädchen (menina)
Wasser trinken, bitte. | Wie heißt du?
Frühstück (café da manhã) | fünf (cinco) | zwölf (doze)</pre>
<h2>3. Saudações e sobrevivência</h2>
<p><em>Hallo</em> serve para qualquer hora entre amigos. <em>Guten Tag</em> é o bom dia/boa tarde formal até o início da noite; <em>Guten Morgen</em> vale até por volta das 11h e <em>Guten Abend</em> é boa noite na chegada. <em>Tschüss</em> é tchau informal e <em>Auf Wiedersehen</em> é o formal, literalmente "até nos vermos de novo".</p>
<p><em>Danke schön</em> intensifica o obrigado, <em>bitte</em> é por favor e também de nada, e <em>Entschuldigung</em> pede desculpa ou licença. <em>Wie geht's?</em> pergunta como vai, com resposta <em>Mir geht's gut, danke</em> (vou bem, obrigado). <em>Es tut mir leid</em> expressa pesar sincero.</p>
<pre>Frases-modelo:
Hallo! Wie geht's? = Oi! Como vai?
Guten Morgen, mein Name ist Ana. = Bom dia, meu nome é Ana.
Ich verstehe nicht. = Não entendo.
Sprechen Sie Englisch? = Você fala inglês?
Ein Wasser, bitte. = Uma água, por favor.
Bis morgen! = Até amanhã! | Bis später! = Até mais!</pre>
<h2>4. Números: unidade antes da dezena</h2>
<p>A pegadinha é a ordem: 13 é <em>dreizehn</em> (três-dez) e 21 é <em>einundzwanzig</em>, literalmente "um e vinte". A unidade vem antes, colada com und (e) à dezena: três e trinta é 33. Parece invertido para quem pensa em português, mas em trinta segundos vira automático porque a estrutura é sempre a mesma.</p>
<p>Dezenas regulares: 40 <em>vierzig</em>, 50 <em>funfzig</em>, 60 <em>sechzig</em>, 70 <em>siebzig</em>, 80 <em>achtzig</em>, 90 <em>neunzig</em>. Cem é <em>hundert</em>, mil é <em>tausend</em> e um milhão é <em>eine Million</em>. Para telefones, os alemães leem dígito a dígito, o que facilita o ouvido.</p>
<pre>1 eins, 2 zwei, 3 drei, 4 vier, 5 funf, 6 sechs,
7 sieben, 8 acht, 9 neun, 10 zehn, 11 elf, 12 zwolf
13 dreizehn, 20 zwanzig, 21 einundzwanzig
33 dreiunddreißig = "tres e trinta"
100 hundert | 1000 tausend | 1.000.000 eine Million
2026 = zweitausendsechsundzwanzig</pre>
<div class="tip">⚠ Nunca leia 21 como "zwanzig eins": em alemão a unidade sempre vem antes da dezena, e inverter a ordem gera outro número ou frase incompreensível ao telefone.</div>
<h2>5. Artigos der/die/das: o famoso gênero</h2>
<p>Todo substantivo alemão tem gênero gramatical, e o artigo faz parte da palavra. Não decore "mesa", decore "der Tisch" (a mesa). Isso não é pedantismo: sem o artigo, metade das frases seguintes (casos, adjetivos, pronomes) fica impossível.</p>
<p>Felizmente, sufixos preveem gênero em cerca de 80% dos casos. Masculino: -ing, -er, -or, -ismus, dias da semana, meses, estações e pontos cardeais. Feminino: -ung, -keit, -heit, -schaft, -ion, -tät. Neutro: diminutivos -chen/-lein, -ment, -um e infinitivos usados como substantivo.</p>
<pre>Masculino (der): der Mann, der Sommer, der Norden, der Alkohol
Feminino (die): die Frau, die Zeitung, die Freiheit, die Nation
Neutro (das): das Kind, das Madchen*, das Essen, das Experiment
*Excecao: das Madchen (a menina) e neutro porque -chen domina.

Excecoes celebres: die Sonne (o sol e feminino),
der Mond (a lua e masculino).</pre>
<div class="tip">💡 O curso gratuito "Nicos Weg" da Deutsche Welle (TV pública alemã) leva do A1 ao B1 com video e exercicios. E melhor recurso gratis do idioma: comece hoje pela pronuncia.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Grave-se lendo dez palavras com ü, ö e ch e compare amanha com a gravacao de hoje.</li>
<li>Escreva os numeros de 13 a 19 e de 21 a 29, marcando a unidade antes da dezena.</li>
<li>Liste 15 substantivos com artigo e classifique pelo sufixo quando houver regra.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Alemão é quase fonético: W=v, V=f, Z=ts, EI=ai e IE=i longo resolvem a leitura.</li>
<li>Ü e ö são vogais redondas inexistentes em português; ch é gutural suave.</li>
<li>Saudações são fixas e formais por horário: Morgen, Tag e Abend.</li>
<li>Números colocam a unidade antes da dezena, colada por und.</li>
<li>Der/die/das acompanha o substantivo; sufixos preveem gênero em 80% dos casos.</li>
</ul>`,
'alm-2': `<p><strong>Nesta aula, você vai aprender os quatro casos alemães sem pânico, a regra do verbo em segunda posição, negação com nicht e kein, perguntas, o passado falado perfekt, os modalverbos com a estrutura de colchetes e como o alemão abre o mercado DACH.</strong></p>
<h2>1. Os quatro casos: etiquetas de função</h2>
<p>Em português, a ordem da frase costuma dizer quem faz o quê. Em alemão, o artigo muda de forma conforme a função da palavra, o que permite mover elementos sem perder a cena. Analogia: os casos são etiquetas coloridas coladas em cada substantivo dizendo "sujeito", "objeto direto", "para quem" e "de quem".</p>
<p>Nominativo é o sujeito. Acusativo marca o objeto direto e só muda no masculino: der vira den. Dativo marca o objeto indireto: der/das viram dem, die vira der. Genitivo marca posse: der/des viram des, die vira der. Na conversação inicial, nominativo e acusativo resolvem 90% das frases; dativo e genitivo chegam com verbos e preposições fixas.</p>
<pre>Nominativo (sujeito): DER Mann sieht DEN Hund.
  (der Mann = o homem ve o cao; acusativo muda der-&gt;den)
Akkusativ (objeto): Er sieht DEN Mann. (ele ve o homem)
Dativ (a quem): Er gibt DEM Mann das Buch.
  (ele da o livro ao homem)
Genitiv (de quem): das Buch DES Mannes.
  (o livro do homem)

Tabela: masc der/den/dem/des | fem die/die/der/der |
neut das/das/dem/des | plural die/die/den/den</pre>
<h2>2. Preposições que mandam no caso</h2>
<p>Muitas preposições exigem caso fixo, e decorar o par preposição+caso elimina tentativas. Mit (com) e von (de), entre outras, pedem dativo. Für (para), ohne (sem) e durch (através de) pedem acusativo. Isso transforma frase: <em>mit dem Auto</em> é "de carro", <em>für dich</em> é "para você".</p>
<p>Segundo choque útil: vários verbos governam dativo mesmo sem preposição, como ajudar e agradecer. Não force acusativo por tradução do português; aprenda verbo+caso como bloco.</p>
<pre>Mit + Dativ: Ich fahre MIT DEM Auto. (vou de carro)
Fur + Akkusativ: Das ist FUR DICH. (isso e para voce)
Ohne + Akkusativ: ohne DEN Mantel (sem o casaco)
Von + Dativ: von DER Schule (da escola)

Verbos com dativo: helfen (ajudar), danken (agradecer)</pre>
<h2>3. Verbo em segunda posição e perguntas</h2>
<p>Em afirmativas, o verbo conjugado ocupa sempre a segunda posição, mesmo que outro elemento abra a frase. Se <em>im Supermarkt</em> (no supermercado) vem primeiro, o verbo continua em segundo: <em>Im Supermarkt kaufe ich Brot</em> (no supermercado compro pão). Essa regra é a espinha dorsal da sintaxe alemã.</p>
<p>Na pergunta sim/não, o verbo vai à primeira posição: <em>Kommst du?</em>. Na pergunta com palavra interrogativa, ela ocupa a primeira e o verbo a segunda: <em>Wo wohnst du?</em> (onde você mora?). A negação usa <em>nicht</em> para verbos e adjetivos e <em>kein</em> para substantivos sem artigo: <em>Ich habe kein Auto</em> (não tenho carro).</p>
<pre>Presente regular (machen = fazer):
ich mache, du machst, er macht, wir machen, ihr macht, sie machen

Ordem fixa: Heute (1) geht (2) er (3) nach Hause.
Pergunta: Kommst du? | Wo wohnst du?
Negacao: Ich habe KEIN Auto. | Ich komme NICHT.</pre>
<h2>4. Perfekt: o passado falado</h2>
<p>Para falar de passado, o alemão usa haben ou sein no presente mais o particípio ao fim da frase: <em>Ich habe Pizza gegessen</em> (eu comi pizza). A maioria dos verbos usa haben; movimento com mudança de lugar e verbos como werden, sein e bleiben usam sein. O particípio de verbos regulares recebe ge- no início e -t no fim: gemacht, gegessen (este é irregular).</p>
<p>Não confunda com o alemão escrito formal, que prefere pretérito simples em narração. Na conversa, no e-mail informal e na mensagem, perfekt é a norma falada.</p>
<pre>Ich habe Pizza gegessen. = Eu comi pizza.
Wir haben den Film gesehen. = Vimos o filme.
Er ist nach Hause gefahren. = Ele foi para casa.
Sie ist jung gekommen? -&gt; Sie ist jung angekommen.

Participle: machen-&gt;gemacht | essen-&gt;gegessen | fahren-&gt;gefahren</pre>
<div class="tip">⚠ Em perfekt, o particípio vai para o fim da frase. Ich gegessen habe Pizza inverte a lógica alemã e quebra o entendimento, mesmo com vocabulário certo.</div>
<h2>5. Modalverbos: o colchete alemão</h2>
<p>Können (poder saber), müssen (ter de), wollen (querer), dürfen (ter permissão), sollen (dever por instrução), mögen (gostar) e möchten (gostaria, educado) conjugam-se e empurram o infinitivo para o fim. A frase vira um parêntese aberto: o modal fica em segundo e o infinitivo fecha em último.</p>
<p>Essa estrutura, chamada de Satzklammer (colchete da frase), é a experiência mais "alemã" da língua: o ouvinte espera o fim para saber a ação principal. Com a prática, vira natural e elegante.</p>
<pre>Ich WILL nach Hause FAHREN. (quero ir para casa)
Du MUSST heute ARBEITEN. (precisa trabalhar hoje)
Ich MOCHTE ein Wasser, bitte. (gostaria de uma agua, por favor)

sollen = instrucao recebida | mussen = necessidade |
wollen = vontade | konnen = capacidade | durfen = permissao</pre>
<h2>6. Mercado DACH e plano de 90 dias</h2>
<p>DACH reúne Alemanha, Áustria, Suíça e Liechtenstein: cerca de 130 milhões de falantes e a maior economia europeia. A Alemanha é um dos maiores parceiros comerciais do Brasil em máquinas, veículos e químicos. No Brasil, alemão é valorizado em montadoras (Volkswagen, BMW, Mercedes, Bosch, ZF), indústria química (BASF), engenharia, pesquisa (Max Planck, Fraunhofer) e exportação.</p>
<p>Semanas 1-4: pronúncia, artigos e 300 palavras (Nicos Weg A1). Semanas 5-8: casos, modais e tandem. Semanas 9-12: perfekt e vocabulário de trabalho. Meta: A2-B1 e Goethe-Zertifikat A2.</p>
<pre>Carreiras que pagam com alemao+bases tecnicas:
Montadoras e fornecedores | BASF e quimica
Engenharia e TI na Alemanha (EUR 40-70k)
Pesquisa: Max Planck, Fraunhofer
Exportacao/importacao e traducao tecnica

Plano: estrutura primeiro, vocabulario depois.
Alemão e logico: regras fixas, excecoes raras.</pre>
<div class="tip">💡 Alemão não é impossível, é lógico: gramática quase matemática. Brasileiros com perfil de engenharia costumam fluir nele mais rápido que em francês, porque a regra não depende de ouvido absoluto.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Monte dez frases movendo um elemento para o início e mantendo o verbo em segunda posição.</li>
<li>Reescreva cinco frases com modal + infinitivo no fim, usando möchten e müssen.</li>
<li>Escreva um parágrafo em perfekt sobre seu fim de semana anterior.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Casos são etiquetas de função embutidas no artigo.</li>
<li>No acusativo só o masculino muda: der vira den.</li>
<li>Afirmativa mantém o verbo em segunda posição sempre.</li>
<li>Perfekt falado usa haben/sein mais particípio no fim.</li>
<li>Modalverbos criam o colchete com infinitivo final.</li>
<li>DACH e montadoras pagam prêmio a quem domina a estrutura.</li>
</ul>`,
'man-1': `<p><strong>Nesta aula, você vai aprender os quatro tons do mandarim com treino de ouvido, a tabela de pinyin para brasileiros, saudações de sobrevivência com caracteres, os números lógicos e por que som vem antes de escrita no método correto.</strong></p>
<h2>1. O que torna o chinês... chinês</h2>
<p>Tres pilares definem o mandarim. Primeiro, tons: a mesma sílaba com entonação diferente vira palavra diferente. Segundo, escrita por caracteres (hanzi), sem alfabeto; o pinyin é a transliteração oficial em letras latinas que permite aprender o som antes da escrita. Terceiro, ausência de flexão verbal: o verbo não muda por pessoa ou tempo, e a gramática se faz por posição e partículas.</p>
<p>Analogia de Harvard: deem ao aluno três interruptores novos: altura musical da voz, alfabeto de símbolos e frase montada por peças. Nenhum brasileiro nasce com o interruptor de tons ajustado, mas todos podem calibrá-lo com treino curto e diário.</p>
<pre>Os 3 pilares em uma frase:
Tons: ma com melodia diferente = mae, canabis... nao:
  mā mae | má cânhamo | mǎ cavalo | mà repreender
Pinyin: sistema oficial para digitar e estudar som
  (teclado de celular converte pinyin -&gt; hanzi)
Sem conjugacao: wo chi / ta chi (eu/ele como/come)</pre>
<div class="tip">⚠ Tom errado não é "sotaque bonitinho": é palavra errada. O clássico wèn (perguntar) versus wěn (beijar) mostra que a melodia decide o sentido e pode mudar uma conversa inteira.</div>
<h2>2. Os quatro tons (+ neutro) — o coracao do idioma</h2>
<p>O primeiro tom é alto e nível, como nota sustentada em canto: mā, mãe. O segundo sobe, como "hã?" de dúvida: má. O terceiro desce e sobe, o mais difícil para ocidentais: mǎ, cavalo. O quarto desce forte, como ordem seca: mà, repreender. O quinto, neutro, é curto e leve, como o "ma" final em mãe dito rápido.</p>
<p>Visualize os acentos: ā é linha reta no topo, á sobe para a direita, ǎ faz vale e à desce. Treine a sequência mā má mǎ mà por cinco minutos ao dia até o ouvido destravar. Não avance para vocabulário até distinguir os quatro em pares mínimos gravados.</p>
<pre>Sequencia-obrigatoria (repita com gesto da mao):
1o tom (alto nivel): mā — mao = 妈
2o tom (sobe): má — cânhamo = 麻
3o tom (cai-sobe): mǎ — cavalo = 马
4o tom (desce forte): mà — repreender = 骂
Neutro (leve): ma — partícula em 什么 (shénme, o que)

Pares que separam: wèn perguntar (问) / wěn beijar (吻)</pre>
<h2>3. Pinyin e as pegadinhas para brasileiros</h2>
<p>Q é um tch suave, quase "tchi" sem força: qī. X é sh frontal com sorriso, língua atrás dos dentes inferiores: xi. J é tdj palatalizado, aproximadamente "tchi" com língua no céu da boca: ji. Zh, ch, sh e r são retroflexos: a ponta da língua curva para trás, produzindo zh próximo de "dji" e ch de "tchi" aspirado.</p>
<p>C é ts aspirado (cài ≈ "tsái"), ü é u com boca de i (nǚ, mulher) e r final deixa nasalização tipo "rong". Os três maiores problemas brasileiros são ü, o trio q/x/j e os tons 2 e 3. Grave pares e repita com espelho para ver a boca.</p>
<pre>Tabela rgx para brasileiros:
q = tch suave | x = sh frontal sorrindo | j = tchi palatal
zh/ch/sh/r = retroflexos (lingua curvada)
c = ts com ar | ü = u com boca de i (nǚ = mulher, 女)
e = "ê" fechado/aberto conforme contexto
Er final: "rong" nasalizado leve</pre>
<h2>4. Saudações e sobrevivência</h2>
<p><em>Nǐ hǎo</em> (你好) é olá de dia a dia; acrescente <em>ma</em> para perguntar tudo bem: <em>Nǐ hǎo ma?</em> (你好吗？). Responda <em>Wǒ hěn hǎo</em> (我很好, vou bem) e agradeça com <em>Xièxie</em> (谢谢, obrigado), respondido por <em>Bù kèqì</em> (不客气, literalmente "sem cerimônia"). Tchau é <em>Zàijiàn</em> (再见), até logo é <em>Míngjiàn</em> (明天见).</p>
<p>Desculpe é <em>Duìbùqǐ</em> (对不起), sem problema <em>Méi guānxi</em> (没关系). Por favor é <em>Qǐng</em> (请). Não entendo é <em>Wǒ bù dǒng</em> (我不懂). Você fala inglês? <em>Shuō Yīngwén ma?</em> (说英文吗？). Pedir a conta é <em>Mǎidān</em> (买单).</p>
<pre>Diálogo-modelo (pinyin / hanzi / sentido):
— Nǐ hǎo ma? (你好吗？) Tudo bem?
— Wǒ hěn hǎo, xièxie. (我很好，谢谢。) Vou bem, obrigado.
— Nǐ xǐhuān Zhōngguó ma? (你喜欢中国吗？) Gosta da China?
— Xǐhuān. Wǒ shì Bāxīrén. (喜欢。我是巴西人。) Gosto. Sou brasileiro.

Repetir trocando nacionalidade e verbo de gosto.</pre>
<h2>5. Números: o sistema mais lógico do mundo</h2>
<p>De 1 a 10: yī, èr, sān, sì, wǔ, liù, qī, bā, jiǔ, shí. A partir daí tudo é composição: 11 é shí yī (dez e um), 20 é èr shí (dois dez), 21 é èr shí yī. Cem é bǎi, mil é qiān e dez mil ganha unidade própria wàn, como um degrau decimal autônomo.</p>
<p>Anos são lidos dígito a dígito: 2026 é èr líng èr liù (dois zero dois seis). Valores monetários e quantidades usam composição completa: 345 é sān bǎi sì shí wǔ (três centos, quatro dezenas, cinco). Sílabas curtas explicam a velocidade de cálculo mental atribuída a falantes.</p>
<pre>1一 yī, 2二 èr, 3三 sān, 4四 sì, 5五 wǔ
6六 liù, 7七 qī, 8八 bā, 9九 jiǔ, 10十 shí
11十一 shí yī | 20二十 èrshí | 21二十一 èrshí yī
100百 bǎi | 1000千 qiān | 10000万 wàn
345 = 三百四十五 (sān bǎi sì shí wǔ)</pre>
<div class="tip">💡 Semana 1 só com tons e pinyin, sem hanzi: dez minutos de pares mínimos por dia valem mais que decorar caracteres cedo demais.ChinesePod e apps de treino de tons ajudam.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Grave a sequência mā má mǎ mà e identifique os tons sem olhar o texto.</li>
<li>Escreva em pinyin e hanzi dez números aleatórios entre 11 e 999.</li>
<li>Adapte o diálogo trocando sua cidade, nacionalidade e um verbo de preferência.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Tons mudam o significado; melodia é parte da palavra.</li>
<li>Pinyin é a ponte oficial do som à escrita e ao teclado.</li>
<li>Q, x, j, retroflexos e ü são os pontos críticos brasileiros.</li>
<li>Saudações básicas cobrem 80% das interações de viagem.</li>
<li>Números chineses são composição transparente de unidades e potências.</li>
</ul>`,
'man-2': `<p><strong>Nesta aula, você vai aprender a gramática do mandarim por posição e partículas sem conjugações, o método de radicais para ler hanzi, como funciona o HSK, a digitação por pinyin e por que o chinês paga prêmio em negócios com a China.</strong></p>
<h2>1. Gramática justa: posição e partículas</h2>
<p>Não há conjugação: <em>wǒ chī</em> (我吃, eu como) e <em>tā chī</em> (他吃, ele come) compartilham o mesmo verbo. Não há plural obrigatório em rén (人, pessoa/pessoas), nem gênero gramatical. Tempo verbal complexo não existe: aspecto e circunstâncias aparecem por advérbios e partículas, não por flexão.</p>
<p>A ordem básica é sujeito + tempo + verbo + objeto: <em>Wǒ míngtiān qù xuéxiào</em> (我明天去学校) coloca amanhã entre sujeito e verbo, onde o português colocaria depois. A analogia é montar LEGO: cada peça entra por posição, e partículas pequenas funcionam como conectores invisíveis.</p>
<pre>Estrutura: SUJEITO + TEMPO + VERBO + OBJETO
Wǒ míngtiān qù xuéxiào. (我明天去学校)
= eu amanha ir escola ("vou a escola amanha")

Sem conjugacao: wǒ chī / tā chī
Sem plural/genero obrigatorios: rén 人 = pessoa(s)</pre>
<h2>2. O kit de partículas que faz a gramática</h2>
<p><em>Le</em> (了) marca aspecto perfectivo, ação concluída: <em>Wǒ chī le</em> (我吃了) é "já comi". <em>De</em> (的) indica posse e descrição: <em>wǒ de shū</em> (我的书) é meu livro. <em>Ma</em> (吗) transforma frase em pergunta sim/não: <em>Nǐ hǎo ma?</em> (你好吗？). <em>Bù</em> (不) nega antes do verbo: <em>Wǒ bù zhīdào</em> (我不知道, não sei).</p>
<p><em>Shì</em> (是) liga com "ser" em estrutura A shì B para identidade e ênfase: <em>Wǒ shì Bāxīrén</em> (我是巴西人, sou brasileiro). <em>Hěn</em> (很) liga sujeito a adjetivo: <em>Wǒ hěn máng</em> (我很忙, estou ocupado). <em>Hái</em> (还) e <em>yě</em> (也) expressam ainda e também.</p>
<pre>Kit essencial:
le 了: acao concluida — Wǒ chī le 我吃了 (ja comi)
de 的: posse — wǒ de shū 我的书 (meu livro)
ma 吗: pergunta sim/nao — Nǐ hǎo ma? 你好吗？
bu 不: negacao — Wǒ bù zhīdào 我不知道 (nao sei)
shi 是: ser/identidade — Wǒ shì Bāxīrén 我是巴西人
hen 很: liga adjetivo — Wǒ hěn máng 我很忙 (estou ocupado)</pre>
<div class="tip">⚠ Não procure tempo verbal no verbo: o mandarim marca aspecto com partículas e circunstância no início da frase. Wǒ míngtiān qù... já carrega o futuro sem flexão nenhuma.</div>
<h2>3. Hanzi por radicais: ler histórias, não decorar traços</h2>
<p>São necessários cerca de 3.000 caracteres para leitura jornalística básica e 5.000 para domínio funcional, contra 26 letras latinas. O método eficiente não é copiar listas: é reconhecer radicais, componentes com significado ou função fonética. 好 (hǎo, bom) soma mulher + filho; 明 (míng, brilhante) soma sol + lua; 休 (xiū, descansar) soma pessoa + árvore.</p>
<p>Estude com SRS (Anki) escrevendo à mão, porque reconhecer e produzir são habilidades distintas. O HSK gradua vocabulário de HSK1 a HSK6; HSK4, com cerca de 1.200 palavras, já permite conversação funcional. Input massivo com graded readers e dicionário Pleco acelera reconhecimento.</p>
<pre>Radicais que explicam caracteres:
好 hǎo (bom): 女 mulher + 子 filho
明 míng (brilhante): 日 sol + 月 lua
休 xiū (descansar): 亻pessoa + 木 arvore
人 rén (pessoa) | 木 mù (madeira) | 山 shān (montanha)

HSK: 1-6 | HSK4 ~1.200 palavras = conversa funcional
3.000 hanzi = jornal basico | 5.000 = dominio funcional</pre>
<h2>4. Digitar em pinyin e o mercado chinês</h2>
<p>No uso digital, você digita pinyin e o sistema escolhe o hanzi: escrever "nihao" vira 你好. Reconhecer caracteres é mínimo viável; escrever à mão salva quando o corretor erra e impressiona em contexto formal. Por isso o plano combina teclado pinyin desde o início com escrita manual progressiva.</p>
<p>A China é a segunda economia nominal e o maior parceiro comercial do Brasil desde 2009: soja, minério e petróleo contra máquinas, químicos, eletrodomésticos e telecom. Quem fala chinês negocia direto, sem intermediário. Carreiras valorizadas incluem comércio exterior, logística, agronegócio, engenharia de infraestrutura, tecnologia (Xiaomi, BYD, Huawei, Shein, Temu), tradução português-chinês, diplomacia e jornalismo. O prêmio salarial documentado varia de 15% a 40% sobre funções técnicas equivalentes.</p>
<pre>Plano realista de 90 dias:
Semanas 1-3: tons + pinyin + 100 frases (som antes de tudo)
Semanas 4-8: partículas + 300 palavras + 150 hanzi (HSK1)
Semanas 9-12: HSK2 + drama com legenda + HelloTalk

Mercado: China parceiro no1 do Brasil desde 2009.
Par pt-zh escasso e pago; HSK3 ja abre porta de negocio.</pre>
<div class="tip">💡 Mindset: chinês não é impossível, é diferente em tons, escrita e pragmática. Rotina diária de 30 minutos com imersão produz mais que maratonas esporádicas de fim de semana.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Escreva dez frases sujeito-tempo-verbo-objeto usando le, de e ma.</li>
<li>Decomponha cinco hanzi em radicais e monte uma história mnemônica para cada um.</li>
<li>Monte seu plano HSK de 90 dias com metas semanais de palavras e caracteres.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Sem conjugação, plural ou gênero obrigatórios: posição e partícula governam.</li>
<li>Le, de, ma, bù, shì e hěn resolvem aspecto, posse, pergunta, negação e ligação.</li>
<li>Hanzi se aprende por radicais e SRS com escrita manual.</li>
<li>Pinyin é o teclado oficial; corretor escolhe o caractere.</li>
<li>Comércio Brasil-China paga prêmio a quem negocia na língua.</li>
</ul>`,
'lbr-1': `<p><strong>Nesta aula, você vai aprender o que Libras é e o que ela não é, seu reconhecimento legal, o alfabeto manual por configuração de mão, os cinco parâmetros de todo sinal e por que expressão facial é gramática, não enfeite.</strong></p>
<h2>1. Libras não é português com as mãos</h2>
<p>Libras é língua natural, completa e independente, visual-espacial e tridimensional: duas mãos, corpo, espaço e rosto participam da frase. Foi reconhecida como língua oficial pela Lei 10.436/2002 e regulamentada pelo Decreto 5.626/2005. Não transfere a sintaxe do português para as mãos; tem gramática própria, história e variação regional como qualquer língua.</p>
<p>O que Libras não é: português sinalizado palavra a palavra, mímica sem gramática ou língua de sinais internacional única. ASL, Libras e língua francesa de sinais são línguas distintas, com vocabulário e gramática próprios. Analogia: Libras para português é como francês para inglês, parentesco de modalidade não confere tradução automática.</p>
<pre>Definição operacional:
Libras = língua visual-espacial com gramatica propria
Lei 10.436/2002 + Decreto 5.626/2005: reconhecimento oficial
NAO e: portugues sinalizado | mimica | lingua universal
Cada pais tem sua lingua de sinais (ASL ≠ Libras ≠ LSF)</pre>
<h2>2. Por que isso importa: inclusão real</h2>
<p>Estima-se mais de 10 milhões de brasileiros com alguma deficiência auditiva e cerca de 2 milhões de surdos. Para essa população, barreiras de informação afetam saúde, justiça, educação e emprego. Libras muda o atendimento em hospital, delegacia, escola, tribunal, cinema e serviços públicos.</p>
<p>Profissionais de saúde, direito, educação, segurança pública e tecnologia enfrentam obrigação crescente de acessibilidade, inclusive com intérprete em audiências e serviços essenciais previstos em lei. Aprender Libras é remover barreira, não fazer favor.</p>
<pre>Onde Libras muda vidas:
Saude: consulta, triagem, consentimento informado
Justica: audiencia, delegacia, defensoria
Educacao: aula inclusiva com interprete
Servicos: banco, transporte, evento, TV com janela de Libras</pre>
<div class="tip">⚠ Nunca grite, aproxime o rosto ou exija leitura labial como substituto da Libras. Comunicação com surdo em Libras usa as mãos, o rosto e o espaço; volume de voz não aumenta acessibilidade.</div>
<h2>3. Alfabeto manual (datilologia)</h2>
<p>O alfabeto manual brasileiro usa uma mão em 26 configurações posicionadas no espaço de sinalização. Ele serve sobretudo para nomes próprios, palavras sem sinal consagrado e situações de esclarecimento. Na comunidade surda, muitos nomes próprios têm "sinal de nome" estável, criado e adotado socialmente.</p>
<p>A velocidade real é lenta, letra a letra, razão pela qual surdos usam datilologia menos que ouvintes imaginam. Treine com espelho e vídeo curto, articulando cada configuração de dedos, palma e orientação. VLibras, dicionário digital oficial do governo, e canais públicos de ensino servem de referência visual.</p>
<pre>Configurações-âncora (descrição gloss):
A: punho fechado, polegar ao lado | B: mão estendida, dedos juntos
C: mão em C | D: indicador+polegar unidos, demais estendidos
E: dedos dobrados em garra curta | I: indicador para cima
J: indicador desenha J no ar | O: dedos em círculo
R: indicador+médio cruzados | U: indicador+médio juntos
V: indicador+médio separados | W: três dedos separados
Y: polegar+mínimo estendidos</pre>
<h2>4. Os cinco parâmetros: a fonética da língua de sinais</h2>
<p>Todo sinal combina cinco parâmetros; mudar um muda a palavra, como o tom muda em mandarim. Configuração de mão define forma. Orientação indica para onde a palma aponta. Localização é o ponto no corpo ou no espaço. Movimento é o deslocamento ou repetição. Expressão facial e corporal é componente gramatical: sobrancelha levantada marca pergunta sim/não, franzida marca pergunta com palavra interrogativa, inclinação de cabeça sinaliza condicional.</p>
<p>A boca também participa, inclusive com padrões para quantidades e intensificadores. Quem sinaliza sem rosto produz enunciado "robótico" e frequentemente ambíguo. Surdos leem primeiro o rosto e o corpo, depois as mãos.</p>
<pre>5 parâmetros (mude 1 = outra palavra):
1 CM configuração de mão | 2 OR orientação da palma
3 L ponto de localização | 4 M movimento
5 ENM expressão não manual (sobrancelha, cabeça, boca)

Sobrancelha erguida = pergunta sim/nao
Sobrancelha franzida = pergunta com QUE/ONDE/QUANDO</pre>
<div class="tip">💡 Comece por VLibras e vídeos curtos: alfabeto manual + 20 sinais de sobrevivência (oi, obrigado, ajuda, nome, como vai). Espelhar-se gravando é o treino que corrige mão e rosto ao mesmo tempo.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Datilologe seu nome e três cidades registrando em vídeo para revisão.</li>
<li>Descreva dois sinais alterando um parâmetro por vez e anote quando o sentido muda.</li>
<li>Treine perguntas sim/não e com palavra interrogativa só variando a expressão facial.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Libras é língua natural visual-espacial reconhecida por lei.</li>
<li>Não é português sinalizado, mímica ou código universal.</li>
<li>Alfabeto manual serve principalmente a nomes e esclarecimentos.</li>
<li>Cinco parâmetros compõem todo sinal.</li>
<li>Expressão facial é gramática: pergunta, negação e condição passam pelo rosto.</li>
</ul>`,
'lbr-2': `<p><strong>Nesta aula, você vai aprender a ordem SOV da Libras, marcação temporal no início da frase, negação e perguntas pelo rosto, o uso do espaço como memória visual, 50 sinais de sobrevivência com glosses e a ética de comunicação com a comunidade surda.</strong></p>
<h2>1. Gramática visual: outra lógica de frase</h2>
<p>A ordem típica nessa língua é Sujeito + Objeto + Verbo: português "Eu como maçã" vira EU MAÇÃ COMER. O tempo vai ao início como moldura temporal: "ONTEM EU FILME ASSISTIR". Negação combina sinal de NÃO com balanço de cabeça; perguntas combinam sobrancelha e inclinação com a palavra interrogativa ao fim ou em posição marcada.</p>
<p>Tópico é destacado por apontamento no espaço, que passa a funcionar como referência estável. Quantidades aparecem nos dedos (1 a 9, duas mãos para 10 a 99), e a boca pode acompanhar números e tamanhos. A lógica é simultânea: mãos, rosto e espaço dizem a frase ao mesmo tempo.</p>
<pre>Gloss (escrita da frase sinalizada):
EU MAÇÃ COMER = eu como maca
ONTEM EU FILME ASSISTIR = ontem eu vi (filme)
VOCÊ TRABALHO ONDE? = onde voce trabalha?
NÃO EU ENTENDER = eu nao entendo (cabeca nega junto)
QUANTO ISSO? + apontar = quanto custa isto?</pre>
<div class="tip">⚠ Na Libras a negação e a pergunta moram no rosto, não só nas mãos. Sinalizar a palavra certa com expressão neutra produz frase gramaticalmente errada.</div>
<h2>2. O espaço: a página onde a frase fica montada</h2>
<p>O espaço ao redor do corpo é a página da língua. Referências são colocadas em pontos: pessoa à frente para interlocutor, lateral para terceiros mencionados, e trajetórias verbais ligam esses pontos indicando quem age sobre quem. Uma vez colocado, um referente permanece naquele lugar na conversa.</p>
<p>O eixo do tempo varia por convenção regional, frequentemente com passado atrás e futuro à frente. Verbos direcionais concordam espacialmente: mover o sinal entre os pontos dos referentes expressa direção da ação. Por isso direcionalidade e expressão são sintaxe visível, não ornamento.</p>
<pre>Mapa mental de referencia:
A sua frente = voce/interlocutor
Esquerda/direita = personagens colocados na cena
Passado atras | futuro a frente (variacao regional)
Verbo move entre pontos = de quem para quem

Tecnica: coloque referente, mantenha o ponto,
depois aponte/verbo naquele lugar.</pre>
<h2>3. Vocabulário de sobrevivência (50 primeiros)</h2>
<p>Priorize sinais de interação e necessidade antes de listas temáticas extensas. Cada gloss abaixo resume mão, lugar e movimento; aprenda assistindo a demonstração porque texto não substitui a imagem. Comece por saudações, gentileza, ajuda e identidade, depois corpo, saúde e trabalho.</p>
<pre>Glossario essencial (descrição curta):
OI (aceno) | BOM-DIA | BOA-TARDE | BOA-NOITE | TUDO-BEM?
EU-BEM | OBRIGADO (mao sai do queixo a frente)
POR-FAVOR | DESCULPA | AJUDA? | EU-NÃO-ENTENDI
REPETE-DEVAGAR | NOME-SEU? | MEU-NOME (sinal ou soletracao)
QUE-HORA-SÃO? | ONDE? | BANHEIRO | COMER | BEBER
DORMIR | TRABALHAR | ESTUDAR | MÃE | PAI | FILHO
AMIGO | AMOR | SIM | NÃO | TALVEZ | DOER
MÉDICO | HOSPITAL | POLÍCIA | EU-PRECISO | VOCÊ-PODE?

Diálogo: — OI TUDO-BEM? — EU-BEM OBRIGADO. — NOME-SEU?</pre>
<h2>4. Intérpretes, leitura labial e ética</h2>
<p>Leitura labial complementa contexto, mas apenas parte dos fonemas é visível; não trate como substituto da Libras nem exija perfeição do interlocutor surdo. O intérprete de Libras é profissão regulamentada, com formação técnica/tecnológica e certificação de proficiência. Áreas com demanda incluem educação inclusiva, saúde, justiça, eventos, atendimento ao público e janela de Libras em televisão e streaming.</p>
<p>Ética mínima: não grite nem fale voltado para outro lado, não filme surdos sem consentimento, não transforme aprendizado em caridade performática. Corrija-se com alegria quando um surdo apontar erro; a comunidade tem cultura, humor e história próprios, e aprender é também entrar respeitosamente nessa conversa.</p>
<pre>Checklist de interacao respeitosa:
[ ] Manter contato visual e boa iluminacao
[ ] Falar um por vez, sem cobrir a boca
[ ] Confirmar entendimento sem repetir gritando
[ ] Pedir consentimento antes de gravar/fotografar
[ ] Usar interprete em saude/justica/servico formal
[ ] Aceitar correcao de nativo surdo com gratidao</pre>
<div class="tip">💡 Plano de 30 dias: semana 1 alfabeto + 10 sinais; semana 2 números, família e sobrevivência; semana 3 ordem SOV e expressões; semana 4 conversa com surdos em grupos e eventos. Meta: 50 sinais fluidos e apresentar-se em Libras.</div>
<h2>Exercício proposto</h2>
<ol>
<li>Reordene cinco frases do português para SOV e grave marcando tempo no início.</li>
<li>Coloque dois referentes no espaço e produza verbos direcionais entre eles.</li>
<li>Faça um diálogo de atendimento em saúde usando dez glosses de sobrevivência.</li>
</ol>
<h2>Resumo da aula</h2>
<ul>
<li>Libras organiza sujeito-objeto-verbo e antecipa o tempo.</li>
<li>Pergunta e negação são marcadas no rosto e na cabeça.</li>
<li>Espaço fixa referentes e verbos direcionais expressam papéis.</li>
<li>50 sinais de sobrevivência bastam para primeiras interações reais.</li>
<li>Respeito, consentimento e intérprete garantem comunicação digna.</li>
</ul>`,
};
