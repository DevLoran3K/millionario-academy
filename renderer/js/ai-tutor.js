/* ============ TUTOR IA REAL (cliente renderer) ============
   Não existe mais "bot" com respostas prontas: cada resposta vem de um
   modelo de linguagem real via API OpenAI-compatible. A chamada de rede é
   feita pelo processo principal (main.js) e transmitida em streaming por
   IPC ('ai:event'). A chave de API nunca chega aqui.

   API:
   - new TutorAI(): histórico, contexto, callbacks onDelta/onDone/onError.
   - loadConfig() / saveConfig(p) / testConnection()
   - setContext({course, lesson, code, language, extra}) / clearContext()
   - ask(text) → Promise<string> (resolve quando o streaming termina)
   - abort() → interrompe a geração atual
   - clearHistory()
   Utilitários globais: renderMarkdownLite(md) e buildTutorSystemPrompt(ctx).
================================================================ */

function tutorEscapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// Formatação inline segura (o texto já foi escapado antes).
function tutorInline(s) {
  let out = String(s || '');
  const codes = [];
  out = out.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000C' + (codes.length - 1) + '\u0000'; });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  out = out.replace(/\u0000C(\d+)\u0000/g, (m, i) => '<code>' + codes[Number(i)] + '</code>');
  return out;
}

// Markdown leve → HTML sanitizado (títulos, listas, negrito, código inline,
// blocos ``` com linguagem, citações, links http/https e parágrafos).
function renderMarkdownLite(src) {
  const lines = String(src == null ? '' : src).replace(/\r\n?/g, '\n').split('\n');
  let html = '';
  let inCode = false, codeLang = '', codeBuf = [];
  let list = null, para = [];
  const closeList = () => { if (list) { html += '</' + list + '>'; list = null; } };
  const flushPara = () => {
    if (para.length) {
      html += '<p>' + para.map(x => tutorInline(tutorEscapeHtml(x))).join('<br>') + '</p>';
      para = [];
    }
  };
  const closeAll = () => { flushPara(); closeList(); };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fence = line.match(/^\s*```\s*([\w+#.-]*)\s*$/);
    if (fence) {
      if (inCode) {
        html += '<pre><code class="lang-' + tutorEscapeHtml((codeLang || '').toLowerCase()) + '" data-lang="' + tutorEscapeHtml(codeLang || '') + '">' + tutorEscapeHtml(codeBuf.join('\n')) + '</code></pre>';
        inCode = false; codeBuf = []; codeLang = '';
      } else {
        closeAll();
        inCode = true; codeLang = fence[1] || '';
      }
      continue;
    }
    if (inCode) { codeBuf.push(line); continue; }
    if (!line.trim()) { closeAll(); continue; }
    const h = line.match(/^(#{1,6})\s+(.+)$/);
    if (h) {
      closeAll();
      const lvl = Math.min(4, Math.max(3, h[1].length + 2));
      html += '<h' + lvl + '>' + tutorInline(tutorEscapeHtml(h[2])) + '</h' + lvl + '>';
      continue;
    }
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) { closeAll(); html += '<hr>'; continue; }
    const bq = line.match(/^\s*>\s?(.*)$/);
    if (bq) { closeAll(); html += '<blockquote>' + tutorInline(tutorEscapeHtml(bq[1])) + '</blockquote>'; continue; }
    const ul = line.match(/^\s*[-*+•]\s+(.+)$/);
    if (ul) {
      flushPara();
      if (list !== 'ul') { closeList(); html += '<ul>'; list = 'ul'; }
      html += '<li>' + tutorInline(tutorEscapeHtml(ul[1])) + '</li>';
      continue;
    }
    const ol = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (ol) {
      flushPara();
      if (list !== 'ol') { closeList(); html += '<ol>'; list = 'ol'; }
      html += '<li>' + tutorInline(tutorEscapeHtml(ol[1])) + '</li>';
      continue;
    }
    closeList();
    para.push(line);
  }
  if (inCode) {
    // bloco de código não fechado: ainda renderiza o que foi recebido
    html += '<pre><code class="lang-' + tutorEscapeHtml((codeLang || '').toLowerCase()) + '" data-lang="' + tutorEscapeHtml(codeLang || '') + '">' + tutorEscapeHtml(codeBuf.join('\n')) + '</code></pre>';
  }
  closeAll();
  return html || '<p class="tm-empty">…</p>';
}

// Prompt de sistema: define papel didático + injeta o contexto real da tela.
function buildTutorSystemPrompt(context, cfg) {
  const c = context || {};
  const lines = [];
  lines.push('Você é o Tutor IA do Millionário Academy, uma plataforma de estudos completa em português do Brasil.');
  lines.push('Sua missão é ensinar de verdade: explique conceitos com clareza, use exemplos concretos, proponha prática e verifique a compreensão. Adapte a profundidade ao nível do aluno e responda sempre em pt-BR (a menos que o aluno peça outro idioma).');
  lines.push('Regras de formato: use Markdown (títulos curtos com ##, listas, negrito e blocos ```linguagem). Sempre que escrever código, coloque em bloco cercado com a linguagem e comente as partes importantes. Seja completo, porém direto, sem enrolação.');
  lines.push('Honestidade: se não tiver certeza ou faltar informação, diga o que sabe e o que precisa ser verificado; nunca invente fontes, artigos, leis ou URLs. Para temas jurídicos, policiais ou periciais, deixe claro que o conteúdo é educativo e que o texto oficial e os procedimentos locais devem ser consultados.');
  if (c.course) {
    lines.push('Contexto do curso: ' + (c.course.name || c.course.id || '') + (c.course.category ? ' (categoria: ' + c.course.category + ')' : '') + '.');
    if (c.course.desc) lines.push('Descrição do curso: ' + String(c.course.desc).slice(0, 320));
  }
  if (c.lesson) {
    lines.push('Aula atual: "' + (c.lesson.title || '') + '"' + (c.lesson.level ? ' — nível ' + c.lesson.level : '') + '.');
  }
  if (c.extra) lines.push('Contexto adicional: ' + String(c.extra).slice(0, 800));
  if (c.code) {
    lines.push('O aluno está com o seguinte bloco de código aberto na aula (linguagem: ' + (c.language || 'não informada') + '). Use-o como referência ao responder:');
    lines.push('```' + (String(c.language || '').toLowerCase().split(/[ /]/)[0] || '') + '\n' + String(c.code).slice(0, 6000) + '\n```');
  }
  if (cfg && cfg.model) lines.push('Modelo em uso: ' + cfg.model + '.');
  return lines.join('\n');
}

class TutorAI {
  constructor() {
    this.history = [];        // [{role:'user'|'assistant', content}]
    this.context = null;      // {course, lesson, code, language, extra}
    this.config = null;       // configuração pública (sem chave)
    this.busy = false;
    this.currentId = null;
    this._pending = null;     // {resolve, text, done}
    this._listenerReady = false;
    this.onDelta = null;      // (delta, fullText) => void
    this.onDone = null;       // (fullText) => void
    this.onError = null;      // (message, aborted) => void
    this.onConfig = null;     // (config) => void
    this._bind();
  }

  _bind() {
    if (this._listenerReady) return;
    if (!window.millApp || typeof window.millApp.onAiEvent !== 'function') return;
    this._listenerReady = true;
    window.millApp.onAiEvent((ev) => {
      if (!ev || !this.currentId || ev.id !== this.currentId) return;
      if (ev.type === 'delta' && typeof ev.delta === 'string') {
        const p = this._pending;
        if (!p) return;
        p.text += ev.delta;
        if (typeof this.onDelta === 'function') { try { this.onDelta(ev.delta, p.text); } catch (e) {} }
      } else if (ev.type === 'done') {
        this._finish(null, false);
      } else if (ev.type === 'error') {
        this._finish(ev.error || 'Erro desconhecido na IA.', !!ev.aborted);
      }
    });
  }

  _finish(error, aborted) {
    const p = this._pending;
    if (!p) return;
    this._pending = null;
    this.busy = false;
    this.currentId = null;
    p.done = true;
    if (error) {
      if (typeof this.onError === 'function') { try { this.onError(error, aborted); } catch (e) {} }
      p.resolve({ ok: false, error, aborted: !!aborted, text: p.text });
    } else {
      if (p.text.trim()) {
        this.history.push({ role: 'user', content: p.userText });
        this.history.push({ role: 'assistant', content: p.text });
        if (this.history.length > 16) this.history = this.history.slice(-16);
      }
      if (typeof this.onDone === 'function') { try { this.onDone(p.text); } catch (e) {} }
      p.resolve({ ok: true, text: p.text });
    }
  }

  async loadConfig() {
    if (!window.millApp || typeof window.millApp.aiGetConfig !== 'function') {
      this.config = { provider: 'openai', providerName: 'OpenAI', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', temperature: 0.6, hasKey: false, keyMasked: '', keySource: 'none', envVar: 'OPENAI_API_KEY', requiresKey: true, providers: [] };
    } else {
      try { this.config = await window.millApp.aiGetConfig(); }
      catch (e) { this.config = null; }
    }
    if (typeof this.onConfig === 'function' && this.config) { try { this.onConfig(this.config); } catch (e) {} }
    return this.config;
  }

  async saveConfig(payload) {
    if (!window.millApp || typeof window.millApp.aiSetConfig !== 'function') return null;
    try {
      this.config = await window.millApp.aiSetConfig(payload || {});
      if (typeof this.onConfig === 'function' && this.config) { try { this.onConfig(this.config); } catch (e) {} }
      return this.config;
    } catch (e) { return null; }
  }

  async testConnection() {
    if (!window.millApp || typeof window.millApp.aiTest !== 'function') return { ok: false, error: 'IPC de IA indisponível.' };
    try { return await window.millApp.aiTest(); }
    catch (e) { return { ok: false, error: String((e && e.message) || e) }; }
  }

  isConfigured() {
    const c = this.config;
    if (!c) return false;
    return !!c.baseUrl && !!c.model && (!!c.hasKey || c.requiresKey === false || c.provider === 'ollama');
  }

  setContext(ctx) { this.context = ctx || null; }
  clearContext() { this.context = null; }
  clearHistory() { this.history = []; }

  async ensureConfigured() {
    if (!this.config) await this.loadConfig();
    return this.isConfigured();
  }

  async ask(text) {
    const msg = String(text == null ? '' : text).trim();
    if (!msg) return { ok: false, error: 'Mensagem vazia.' };
    if (this.busy) return { ok: false, error: 'Aguarde a resposta atual terminar ou interrompa a geração.' };
    this._bind();
    if (!window.millApp || typeof window.millApp.aiChat !== 'function') return { ok: false, error: 'Integração de IA indisponível neste ambiente.' };
    const cfg = this.config || await this.loadConfig();
    if (!this.isConfigured()) return { ok: false, error: 'Nenhuma IA configurada. Abra as configurações do Tutor e informe provedor, modelo e chave de API (ou use Ollama local).' };
    const id = 'ai-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    this.currentId = id;
    this.busy = true;
    const messages = this.history.slice(-12).concat([{ role: 'user', content: msg }]);
    const system = buildTutorSystemPrompt(this.context, cfg);
    const temperature = cfg && typeof cfg.temperature === 'number' ? cfg.temperature : 0.6;
    const payload = { id, messages, system, temperature, maxTokens: 1600 };
    return new Promise((resolve) => {
      const p = { resolve, text: '', userText: msg, done: false };
      this._pending = p;
      const safety = setTimeout(() => {
        if (this._pending === p) { this._finish('Tempo limite local esgotado aguardando resposta. Tente novamente.', false); }
      }, 135000);
      const finishOnce = (res) => { clearTimeout(safety); resolve(res); };
      p.resolve = finishOnce;
      Promise.resolve(window.millApp.aiChat(payload)).then((res) => {
        if (this._pending === p) {
          if (res && res.ok === false && !p.done) this._finish((res && res.error) || 'A IA não retornou resposta. Verifique a configuração.', false);
        } else if (!p.done) {
          // invoke resolveu antes de qualquer evento: fallback de erro
          this._finish((res && res.error) || 'A IA encerrou sem responder. Verifique a configuração e tente novamente.', false);
        }
      }).catch((e) => {
        if (this._pending === p) this._finish('Falha ao chamar a IA: ' + String((e && e.message) || e), false);
      });
    });
  }

  abort() {
    const id = this.currentId;
    if (!id) return false;
    try {
      if (window.millApp && typeof window.millApp.aiAbort === 'function') window.millApp.aiAbort(id);
    } catch (e) {}
    // não finaliza imediatamente: o main responde com evento 'error' aborted
    setTimeout(() => { if (this.currentId === id) this._finish('Geração interrompida.', true); }, 2500);
    return true;
  }
}

window.TutorAI = TutorAI;
window.renderMarkdownLite = renderMarkdownLite;
window.buildTutorSystemPrompt = buildTutorSystemPrompt;
