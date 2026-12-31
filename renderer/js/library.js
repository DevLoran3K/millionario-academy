/* ============ BIBLIOTECA: LÓGICA DE DOCUMENTOS E TUTORIAIS ============
   Conecta OFFICIAL_DOCS e TUTORIALS (data-docs*.js / data-tutorials*.js)
   aos cursos e aulas geradas:
   - docsForCourse(course, topic) → documentos oficiais recomendados
   - tutorialsForCourse(course, topic) → tutoriais práticos do curso
   - pickTutorialForLesson(...) → tutorial determinístico por aula
   - tutorialInlineHTML / docsInlineHTML → blocos HTML usados por university.js
   Depende apenas dos dados globais (funciona no browser e em testes Node/vm).
====================================================================== */

function libNorm(s) {
  return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function docById(id) {
  if (typeof OFFICIAL_DOCS === 'undefined') return null;
  return OFFICIAL_DOCS.find(d => d.id === id) || null;
}

function tutorialById(id) {
  if (typeof TUTORIALS === 'undefined') return null;
  return TUTORIALS.find(t => t.id === id) || null;
}

// ---------- regras: cursos → tutoriais ----------
const TUTORIAL_RULES = [
  // Termux e OSINT (Fase 3) têm prioridade sobre as regras genéricas de segurança/forense:
  { re: /osint|inteligencia de fontes abertas|investigacao digital|fontes abertas/, ids: ['osint-google-dorks', 'osint-email', 'osint-vazados', 'osint-nomes', 'osint-relatorio'] },
  { re: /termux/, ids: ['trms-primeiros-passos', 'trms-personalizacao', 'trms-ferramentas', 'trms-termux-api', 'trms-automacao'] },
  // Novas áreas profissionais (têm prioridade na ordem de escolha por aula):
  { re: /medicina|anatomia|fisiologia|semiologia|farmacolog|enfermagem|emergencia|sinais vitais|saude publica|epidemiolog|clinica medica|\bbls\b|\bacls\b|\brcp\b|sus\b/, ids: ['med-anamnese', 'med-sinais-vitais', 'med-soap', 'med-bls'] },
  { re: /kali|pentest|seguranca ofensiva|red team|hacking etico|teste de invasao|nmap|wireshark|burp|metasploit|analise de trafego|auditoria de seguranca|varredura de vulnerab/, ids: ['kali-nmap', 'kali-wireshark', 'kali-burp', 'kali-metasploit', 'srv-ssh-ufw'] },
  { re: /servidor|servidores|infraestrutura|linux|devops|docker|kubernetes|nginx|redes de computadores|administracao de redes|sysadmin|\bsre\b|virtualizacao|backup|postgres|mysql/, ids: ['srv-linux', 'srv-ssh-ufw', 'srv-nginx', 'srv-docker', 'srv-backup'] },
  { re: /crie sua propria ferramenta|ferramenta propria|construir ferramenta|fastapi|pyinstaller|argparse|cli profissional|function calling|ollama|agentes? de ia|servidor mcp|\bmcp\b/, ids: ['tool-cli-python', 'tool-pyinstaller', 'tool-gh-actions', 'tool-ia-local', 'tool-fastapi'] },
  { re: /canva/, ids: ['canva-essencial', 'canva-redes', 'canva-apresentacao'] },
  { re: /photoshop|tratamento digital|edicao de fotografia|edicao fotografica/, ids: ['photoshop-camadas', 'lightroom-revelacao'] },
  { re: /illustrator|identidade visual|ilustracao|logotipo|logo\b|marca\b|vetor/, ids: ['illustrator-vetor', 'figma-ui'] },
  { re: /figma|design system|design de interface|\bux\b|\bui\b|prototipo|prototipagem de interface/, ids: ['figma-ui'] },
  { re: /lightroom|fotografia/, ids: ['lightroom-revelacao', 'photoshop-camadas'] },
  { re: /capcut|reels|shorts|edicao de video|producao audiovisual|filmmaking|social media|redes sociais/, ids: ['capcut-reels', 'canva-redes'] },
  { re: /premiere|cinema|documentario|audiovisual/, ids: ['premiere-fluxo', 'aftereffects-motion'] },
  { re: /after effects|motion|animacao|stop motion/, ids: ['aftereffects-motion', 'premiere-fluxo'] },
  { re: /obs\b|streaming|live\b|transmissao|transmissao ao vivo|youtube|podcast/, ids: ['obs-streaming', 'capcut-reels'] },
  { re: /power bi|business intelligence|dashboard/, ids: ['powerbi-dashboard', 'excel-tabelas-dinamicas'] },
  { re: /excel|planilha|tabela dinamica/, ids: ['excel-formulas', 'excel-tabelas-dinamicas'] },
  { re: /notion|produtividade|gestao de projetos|organizacao pessoal|habitos|segundo cerebro/, ids: ['notion-segundo-cerebro'] },
  { re: /vs code|vscode|\bgit\b|github|programacao|desenvolvimento de software|engenharia de software|python|javascript|typescript|node|react|backend|frontend|logica de programacao|algoritmo|estrutura de dados|ciencia da computacao|flutter|java\b|c#|php|go\b|rust/, ids: ['vscode-produtividade', 'github-pr'] },
  { re: /wordpress|\bsite\b|seo\b|freelance|loja virtual|e-commerce|web design|html|css/, ids: ['wordpress-site', 'ga4-metricas'] },
  { re: /analytics|metricas|marketing digital|trafego|growth|youtube/, ids: ['ga4-metricas', 'meta-ads'] },
  { re: /meta ads|\bads\b|anuncio|trafego pago|campanha publicitaria|publicidade/, ids: ['meta-ads', 'canva-redes'] },
  { re: /dna|genetica|genomica|\bstr\b|codis|biologia molecular/, ids: ['dna-forense-workflow', 'cadeia-custodia'] },
  { re: /forense|pericia|criminalistica|cena do crime|vestigio|cadeia de custodia|custodia|investiga|osint|cibernetica|cyber|crime|fbi|policia|seguranca publica/, ids: ['cadeia-custodia', 'dna-forense-workflow'] }
];

const CATEGORY_TUTORIALS = {
  'Artes & Design': ['canva-essencial', 'figma-ui', 'canva-redes', 'photoshop-camadas', 'illustrator-vetor'],
  'Comunicação & Mídia': ['canva-redes', 'capcut-reels', 'obs-streaming', 'premiere-fluxo'],
  'Games & Mídia Digital': ['obs-streaming', 'aftereffects-motion', 'canva-redes'],
  'Dados & IA': ['excel-formulas', 'powerbi-dashboard', 'excel-tabelas-dinamicas', 'notion-segundo-cerebro', 'tool-ia-local'],
  'Negócios & Finanças': ['excel-formulas', 'excel-tabelas-dinamicas', 'notion-segundo-cerebro', 'ga4-metricas', 'gestao-pratica'],
  'Empreendedorismo & Inovação': ['canva-essencial', 'notion-segundo-cerebro', 'meta-ads', 'wordpress-site', 'gestao-pratica'],
  'Educação & Docência': ['canva-apresentacao', 'obs-streaming', 'notion-segundo-cerebro', 'educacao-aula'],
  'FBI & Investigação': ['cadeia-custodia', 'dna-forense-workflow', 'kali-wireshark'],
  'Marketing': ['ga4-metricas', 'meta-ads', 'canva-redes'],
  'Design': ['canva-essencial', 'figma-ui', 'canva-redes'],
  'Produtividade': ['excel-formulas', 'excel-tabelas-dinamicas', 'notion-segundo-cerebro', 'estudo-ativo'],
  'Engenharia': ['excel-tabelas-dinamicas', 'notion-segundo-cerebro', 'estudo-ativo', 'matematica-problemas'],
  'Segurança': ['vscode-produtividade', 'github-pr', 'srv-ssh-ufw', 'kali-nmap'],
  'Programação': ['vscode-produtividade', 'github-pr', 'tool-cli-python', 'tool-fastapi', 'tool-gh-actions'],
  'Tecnologia': ['vscode-produtividade', 'github-pr', 'notion-segundo-cerebro', 'tool-ia-local', 'srv-docker'],
  'Gestão & Tecnologia': ['excel-tabelas-dinamicas', 'notion-segundo-cerebro', 'gestao-pratica', 'tool-gh-actions', 'srv-docker'],
  'Harvard': ['estudo-ativo', 'ciencia-pesquisa', 'escrita-academica', 'matematica-problemas', 'vscode-produtividade'],
  'Saúde & Medicina': ['med-anamnese', 'med-sinais-vitais', 'med-soap', 'med-bls', 'treino-saude'],
  'Medicina & Saúde': ['med-anamnese', 'med-sinais-vitais', 'med-soap', 'med-bls', 'treino-saude'],
  'Direito & Política': ['direito-irac', 'escrita-academica', 'estudo-ativo', 'ciencia-pesquisa'],
  'Humanidades & História': ['estudo-ativo', 'escrita-academica', 'ciencia-pesquisa'],
  'Espaço & Terra': ['ciencia-pesquisa', 'estudo-ativo', 'matematica-problemas', 'excel-tabelas-dinamicas'],
  'Ciências Sociais': ['ciencia-pesquisa', 'escrita-academica', 'estudo-ativo'],
  'Meio Ambiente': ['ciencia-pesquisa', 'estudo-ativo', 'excel-tabelas-dinamicas'],
  'Matemática Aplicada': ['matematica-problemas', 'estudo-ativo', 'excel-tabelas-dinamicas'],
  'Relações Internacionais & Defesa': ['estudo-ativo', 'escrita-academica', 'ciencia-pesquisa', 'direito-irac'],
  'Psicologia & Bem-estar': ['estudo-ativo', 'treino-saude', 'escrita-academica'],
  'Idiomas & Culturas': ['idiomas-rotina', 'estudo-ativo'],
  'Gastronomia & Turismo': ['oficios-pratica', 'estudo-ativo', 'gestao-pratica'],
  'Esportes & Performance': ['treino-saude', 'estudo-ativo', 'gestao-pratica'],
  'Segurança Ofensiva & Kali': ['kali-nmap', 'kali-wireshark', 'kali-burp', 'kali-metasploit', 'srv-ssh-ufw'],
  'Servidores & Infraestrutura': ['srv-linux', 'srv-ssh-ufw', 'srv-nginx', 'srv-docker', 'srv-backup'],
  'Crie Sua Própria Ferramenta': ['tool-cli-python', 'tool-pyinstaller', 'tool-gh-actions', 'tool-ia-local', 'tool-fastapi'],
  'Termux & Linux no Android': ['trms-primeiros-passos', 'trms-personalizacao', 'trms-ferramentas', 'trms-termux-api', 'trms-automacao'],
  'OSINT & Investigação Digital': ['osint-google-dorks', 'osint-email', 'osint-vazados', 'osint-nomes', 'osint-relatorio'],
  'Infraestrutura': ['srv-linux', 'srv-ssh-ufw', 'srv-docker', 'srv-backup'],
  'Negócios': ['excel-formulas', 'notion-segundo-cerebro', 'gestao-pratica', 'ga4-metricas', 'meta-ads'],
  'Matemática': ['matematica-problemas', 'estudo-ativo', 'excel-tabelas-dinamicas'],
  'Idiomas': ['idiomas-rotina', 'estudo-ativo'],
  'Vida': ['treino-saude', 'estudo-ativo', 'notion-segundo-cerebro'],
  'Games': ['obs-streaming', 'capcut-reels', 'aftereffects-motion'],
  'Educação': ['educacao-aula', 'canva-apresentacao', 'estudo-ativo'],
  'Ciência': ['ciencia-pesquisa', 'estudo-ativo', 'matematica-problemas'],
  'Ofícios': ['oficios-pratica', 'estudo-ativo'],
  'Faculdade': ['estudo-ativo', 'escrita-academica', 'matematica-problemas', 'ciencia-pesquisa']
};

function tutorialsForCourse(course, topic) {
  if (!course || typeof TUTORIALS === 'undefined') return [];
  if (libIsMathCourse(course)) {
    return ['matematica-problemas', 'estudo-ativo'].map(tutorialById).filter(Boolean);
  }
  const hay = libNorm([course.id, course.name, course.category, course.desc, topic].join(' '));
  const ids = [];
  const add = (id) => { if (id && !ids.includes(id) && tutorialById(id)) ids.push(id); };
  for (const r of TUTORIAL_RULES) if (r.re.test(hay)) r.ids.forEach(add);
  const catIds = CATEGORY_TUTORIALS[course.category] || [];
  catIds.forEach(add);
  // Termux e OSINT (Fase 3) usam apenas os tutoriais da própria trilha: evita que regras
  // genéricas (Kali, servidores, programação) se misturem e sejam escolhidas por engano.
  if (/termux/.test(hay)) return ids.filter(id => /^trms-/.test(id)).map(tutorialById);
  if (/osint/.test(hay)) return ids.filter(id => /^osint-/.test(id)).map(tutorialById);
  return ids.map(tutorialById);
}

// Cursos de Matemática (pura e aplicada) recebem apenas tutoriais de método de
// estudo/resolução de problemas — nunca VS Code, Git, Excel, design ou programação.
function libIsMathCourse(course) {
  if (!course) return false;
  const id = String(course.id || '');
  if (/^mat-/.test(id) || /^harvard-math(55a|21a)$/.test(id)) return true;
  if (/^cx-(pre-calculo|calculo-1|calculo-2|calculo-3|algebra-linear|edo|edp|metodos-numericos|otimizacao|probabilidade|estatistica-inferencial|estatistica-multivariada|analise-combinatoria|teoria-grafos|teoria-numeros|logica-matematica|mat-financeira|modelagem-matematica|historia-matematica|mat-olimpica)$/.test(id)) return true;
  const cat = libNorm(course.category || '');
  const name = libNorm(course.name || '');
  return /^matematica(\b|$)/.test(cat) || /^matematica(\b|$)/.test(name);
}

function pickTutorialForLesson(course, topic, seed) {
  const list = tutorialsForCourse(course, topic);
  if (!list.length) return null;
  return list[Math.abs(seed || 0) % list.length];
}

// ---------- regras: cursos → documentos oficiais ----------
const DOC_RULES = [
  // Termux (Fase 3): documentação oficial vem primeiro.
  { re: /termux/, ids: ['termux-wiki', 'lgpd', 'marco-civil', 'owasp-top10'] },
  // Dados vazados: LGPD primeiro (base legal), depois Lei 12.737, LAI e RFC 5322.
  { re: /vazad|breach|dados vazados|credenciais expostas?/, ids: ['lgpd', 'lei-12737', 'lai-12527', 'rfc-5322'] },
  // OSINT de e-mails: formato da mensagem (RFC 5322) primeiro.
  { re: /osint.*e-?mails?|e-?mails?.*osint/, ids: ['rfc-5322', 'lgpd', 'lai-12527', 'lei-12737'] },
  // OSINT em geral: LAI, LGPD, Marco Civil e RFC 5322.
  { re: /osint|inteligencia de fontes abertas|investigacao digital|fontes abertas/, ids: ['lai-12527', 'lgpd', 'marco-civil', 'rfc-5322'] },
  // Saúde: legislação do SUS, ANVISA e enfermagem antes das regras genéricas.
  { re: /medicina|anatomia|fisiologia|semiologia|farmacolog|enfermagem|emergencia|saude publica|epidemiolog|clinica medica|saude coletiva|\bsus\b|anvisa|vigilancia sanitaria|bioetica/, ids: ['sus-8080', 'anvisa-9782', 'enfermagem-7498', 'cf88'] },
  // Segurança ofensiva / Kali: limite legal (Lei 12.737/2012) vem primeiro.
  { re: /kali|seguranca ofensiva|pentest|red team|hacking etico|teste de invasao|invasao de dispositivo|delito informatico|analise de trafego|wireshark|nmap|burp|metasploit/, ids: ['lei-12737', 'crimes-ciberneticos', 'lgpd', 'marco-civil'] },
  // Servidores & Infraestrutura.
  { re: /servidor|infraestrutura de ti|infraestrutura de redes|linux|docker|kubernetes|nginx|devops|\bsre\b|sysadmin|redes de computadores|administracao de redes|postgres|mysql/, ids: ['iso-27001', 'nist-csf', 'marco-civil', 'lgpd'] },
  // Criação de ferramentas próprias.
  { re: /crie sua propria ferramenta|ferramenta propria|construir ferramenta|fastapi|pyinstaller|cli profissional|argparse|ollama|function calling|servidor mcp/, ids: ['marco-civil', 'lgpd', 'iso-27001', 'nist-csf'] },
  { re: /dna|genetica|genomica|\bstr\b|codis|forense|pericia|criminalistica|vestigio|cadeia de custodia|custodia/, ids: ['cpp-custodia', 'fbi-qas-dna', 'fbi-swgdam', 'iso-27037', 'fre-901'] },
  { re: /fbi|investiga|policia|seguranca publica|inteligencia|osint|terrorismo|cibernetica|\bcyber\b|crime/, ids: ['fbi-diog', 'fbi-ic3', 'fbi-nibrs', 'fbi-bau', 'miranda', 'daubert', 'cpp-custodia', 'marco-civil', 'crimes-ciberneticos'] },
  // A regra de LGPD/privacidade vem ANTES da regra genérica de Direito:
  // assim um curso de LGPD recebe primeiro a própria LGPD, e não só o bloco constitucional.
  { re: /lgpd|privacidade|protecao de dados|governanca de dados/, ids: ['lgpd', 'marco-civil', 'gdpr', 'iso-27001'] },
  { re: /design|marketing|publicidade|midia|comunicacao|audiovisual|fotografia|video|conteudo|social media/, ids: ['marco-civil', 'cdc', 'lgpd', 'cf88'] },
  { re: /programacao|python|javascript|desenvolvimento|software|computacao|algoritmo|tecnologia|\bweb\b|mobile|devops|cloud|banco de dados|\bsql\b|react|java\b/, ids: ['lgpd', 'marco-civil', 'iso-27001', 'nist-csf'] },
  { re: /direito|constitui|legal|justica|politica|cidadania|estado|penal|processo/, ids: ['cf88', 'cpp', 'cp-brasil', 'daubert'] },
  { re: /seguranca|ciber|hacker|malware|cloud|firewall|owasp|devsecops|red team|blue team|\bsoc\b|criptografia|vulnerab/, ids: ['nist-csf', 'owasp-top10', 'iso-27001', 'marco-civil', 'crimes-ciberneticos'] },
  { re: /dados|inteligencia artificial|\bia\b|machine learning|algoritmo|estatistica|analise de dados/, ids: ['lgpd', 'nist-csf', 'gdpr'] },
  { re: /educa|pedagog|docencia|ensino|escola|professor|curriculo|bncc/, ids: ['bncc', 'ldb', 'cf88', 'eca'] },
  { re: /crianca|adolescente|educacao infantil|jovem/, ids: ['eca', 'cf88', 'bncc'] },
  { re: /trabalho|\brh\b|empreg|clt|carreira|gestao de pessoas|recursos humanos/, ids: ['clt', 'cf88', 'anticorrupcao'] },
  { re: /empresa|negocio|empreended|compliance|financa|contrato|consumidor|marketing|vendas|e-commerce|comercio|administracao|auditoria/, ids: ['cdc', 'anticorrupcao', 'clt', 'lgpd'] },
  { re: /saude|medicina|enfermagem|psicologia|clinica|bioetica|nutricao|farmacia|fisioterapia/, ids: ['cf88', 'eca', 'lgpd'] },
  { re: /qualidade|\biso\b|processo|producao|engenharia|manufatura|gestao/, ids: ['iso-9001', 'iso-27001', 'nist-csf'] },
  { re: /droga|arma|violencia|homicidio|roubo|furto|estelionato|fraude|lavagem|corrupcao/, ids: ['drogas', 'cp-brasil', 'cpp', 'cf88', 'crimes-ciberneticos'] }
];

function docsForCourse(course, topic, seed) {
  if (!course || typeof OFFICIAL_DOCS === 'undefined') return [];
  if (libIsMathCourse(course)) {
    // Matemática pura não recebe documentos de programação/segurança/negócios
    // disparados por palavras como "Programação linear" ou "algoritmos".
    return ['cf88', 'lgpd'].map(docById).filter(Boolean);
  }
  const hay = libNorm([course.id, course.name, course.category, course.desc, topic].join(' '));
  const ids = [];
  const add = (id) => { if (id && !ids.includes(id) && docById(id)) ids.push(id); };
  for (const r of DOC_RULES) {
    if (r.re.test(hay)) {
      // rotação determinística das opções da regra para variar entre cursos
      const rot = r.ids.length ? r.ids.length : 1;
      const start = Math.abs(seed || 0) % rot;
      for (let k = 0; k < r.ids.length; k++) add(r.ids[(start + k) % r.ids.length]);
    }
  }
  if (!ids.length) { add('cf88'); add('lgpd'); }
  return ids.slice(0, 4).map(docById).filter(Boolean);
}

// ---------- blocos HTML inline para university.js ----------
function tutorialInlineHTML(tut, mode, seed) {
  if (!tut) return '';
  const compact = mode !== 'full';
  const n = compact ? 3 : Math.min(5, tut.steps.length);
  const start = Math.abs(seed || 0) % tut.steps.length;
  const picked = [];
  for (let k = 0; k < n; k++) picked.push(tut.steps[(start + k) % tut.steps.length]);
  const stepsHtml = picked.map((s, i) => `<li><strong>${s.t}</strong> — ${s.d}${s.tip ? ' <em>Dica: ' + s.tip + '</em>' : ''}</li>`).join('\n');
  const sc = tut.shortcuts.slice(0, compact ? 4 : 6).map(x => `<tr><td><code>${x[0]}</code></td><td>${x[1]}</td></tr>`).join('');
  let html = '';
  html += `<div class="lesson-tutorial" data-tutorial-embed="${tut.id}">`;
  html += `<h2>🎓 Tutorial prático: ${tut.name}</h2>`;
  html += `<p><strong>${tut.tool}</strong> · Nível ${tut.level} · ~${tut.minutes} min · Categoria: ${tut.category}. ${tut.intro}</p>`;
  html += tutorialMockHTML(tut.mockId, null);
  html += `<h3>Passo a passo (${compact ? 'versão rápida' : 'tutorial guiado'})</h3>`;
  html += `<ol class="tut-steps-inline">\n${stepsHtml}\n</ol>`;
  html += `<h3>Atalhos que economizam tempo</h3><table class="shortcut-table"><thead><tr><th>Atalho</th><th>Ação</th></tr></thead><tbody>${sc}</tbody></table>`;
  if (!compact) {
    html += `<h3>Prática proposta</h3><p>${tut.practice}</p>`;
    html += `<h3>Checklist do tutorial</h3><ul>` + tut.checklist.map(c => `<li>☐ ${c}</li>`).join('') + `</ul>`;
    html += `<h3>Erros comuns</h3><ul>` + tut.errors.map(e => `<li>${e}</li>`).join('') + `</ul>`;
  } else {
    html += `<p><strong>Desafio rápido:</strong> ${tut.practice}</p>`;
  }
  html += `<p><button class="inline-tut-btn" data-open-tutorial="${tut.id}">🎓 Abrir tutorial completo de ${tut.tool} na Biblioteca</button> <span class="inline-muted">(passos interativos, mockup e checklist)</span></p>`;
  html += `</div>`;
  return html;
}

function docsInlineHTML(docs) {
  if (!docs || !docs.length) return '';
  const items = docs.map(d => `<li><strong>${d.icon} ${d.title}</strong> — ${d.org} (${d.year}). ${d.why} <button class="inline-doc-btn" data-open-doc="${d.id}">📜 Abrir ficha comentada</button></li>`).join('\n');
  return `<div class="lesson-docs"><h2>📜 Documentos oficiais para aprofundar</h2>` +
    `<p>Fontes normativas e técnicas relacionadas a esta aula. As fichas trazem resumo, dispositivos comentados, aplicação prática e o link da fonte oficial.</p>` +
    `<ul class="doc-inline-list">\n${items}\n</ul></div>`;
}

function tutorialCardHTML(tut, completed) {
  return `<div class="lib-card tut-card" data-tutorial-card="${tut.id}">
    <div class="lib-card-top"><span class="lib-card-ico" style="background:${tut.color}22;border-color:${tut.color}66">${tut.icon}</span>
    <span class="lib-card-cred">${tut.tool} · ${tut.minutes} min</span></div>
    <div class="lib-card-title">${tut.name}</div>
    <div class="lib-card-desc">${tut.tagline}</div>
    <div class="lib-card-foot"><span class="lib-chip">${tut.level}</span><span class="lib-chip">${tut.steps.length} passos</span>${completed ? '<span class="lib-chip lib-chip-done">✓ concluído</span>' : ''}</div>
  </div>`;
}

function docCardHTML(doc, read) {
  const cat = (typeof DOC_CATEGORIES !== 'undefined' ? DOC_CATEGORIES.find(c => c.id === doc.category) : null) || { name: doc.category, icon: '📄' };
  return `<div class="lib-card doc-card" data-doc-card="${doc.id}">
    <div class="lib-card-top"><span class="lib-card-ico" style="background:rgba(212,175,55,.14);border-color:rgba(212,175,55,.4)">${doc.icon}</span>
    <span class="lib-card-cred">${cat.icon} ${cat.name}</span></div>
    <div class="lib-card-title">${doc.short || doc.title}</div>
    <div class="lib-card-desc">${doc.summary}</div>
    <div class="lib-card-foot"><span class="lib-chip">${doc.org}</span><span class="lib-chip">${doc.year}</span>${read ? '<span class="lib-chip lib-chip-done">✓ estudado</span>' : ''}</div>
  </div>`;
}
