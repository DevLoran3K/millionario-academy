const { app, BrowserWindow, ipcMain, Notification, Menu, shell } = require('electron');
const path = require('path');
const fs = require('fs');

// Se o app for iniciado por um terminal/script cuja saída padrão já foi fechada,
// qualquer log (console.log/warn/error) falha com EPIPE. Sem este tratamento, o
// Node derruba o processo principal com "Uncaught Exception: EPIPE: broken pipe".
[process.stdout, process.stderr].forEach((stream) => {
  if (stream && typeof stream.on === 'function') stream.on('error', () => {});
});
const _log = console.log.bind(console);
const _warn = console.warn.bind(console);
const _error = console.error.bind(console);
console.log = (...args) => { try { _log(...args); } catch (e) {} };
console.warn = (...args) => { try { _warn(...args); } catch (e) {} };
console.error = (...args) => { try { _error(...args); } catch (e) {} };

// Registra um handler de IPC que nunca rejeita. Se algo dentro dele falhar, o
// erro é registrado em log e o renderer recebe um valor de fallback, em vez de
// o Electron disparar "Error occurred in handler..." e derrubar o app.
function handleIpc(channel, fn, fallback) {
  ipcMain.handle(channel, async (event, ...args) => {
    try {
      return await fn(event, ...args);
    } catch (e) {
      console.error(`[ipc:${channel}] ${(e && e.stack) || e}`);
      try { return typeof fallback === 'function' ? fallback(event, ...args) : fallback; }
      catch (e2) { return null; }
    }
  });
}

let mainWindow = null;

// Modo de verificação interna (MILL_OFFSCREEN=1): a janela existe e o app roda
// normalmente, mas nunca é exibida na tela — usado apenas pelos testes
// automatizados via CDP, para não interferir no uso do computador.
const OFFSCREEN = process.env.MILL_OFFSCREEN === '1';

const DATA_DIR = path.join(app.getPath('userData'), 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    show: false,
    frame: false,
    icon: path.join(__dirname, 'renderer', 'assets', 'icon.png'),
    backgroundColor: '#0a0a12',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      backgroundThrottling: OFFSCREEN ? false : true
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  // Captura erros/warnings do console do renderer para diagnóstico
  const levelNames = ['VERBOSE', 'INFO', 'WARNING', 'ERROR'];
  mainWindow.webContents.on('console-message', (event, level, message, line, sourceId) => {
    const tag = levelNames[level] || level;
    if (tag === 'ERROR' || tag === 'WARNING') {
      console.log(`[renderer:${tag}] ${sourceId}:${line} ${message}`);
    }
  });

  mainWindow.webContents.on('render-process-gone', (event, details) => {
    console.log(`[renderer-gone] reason=${details.reason} exitCode=${details.exitCode}`);
  });

  mainWindow.once('ready-to-show', () => {
    if (!OFFSCREEN) mainWindow.show();
  });

  mainWindow.on('closed', () => { mainWindow = null; });
}

// ---------- IPC: janela custom ----------
ipcMain.on('window:minimize', () => mainWindow && mainWindow.minimize());
ipcMain.on('window:maximize', () => {
  if (!mainWindow) return;
  if (mainWindow.isMaximized()) mainWindow.unmaximize();
  else mainWindow.maximize();
});
ipcMain.on('window:close', () => mainWindow && mainWindow.close());

// ---------- IPC: notificações nativas ----------
handleIpc('notify', (event, payload) => {
  try {
    const { title, body } = payload || {};
    if (Notification.isSupported()) {
      const n = new Notification({ title: String(title || ''), body: String(body || ''), silent: false });
      n.show();
      return true;
    }
  } catch (e) {
    console.error('[notify] ' + ((e && e.message) || e));
  }
  return false;
}, false);

// ---------- IPC: abrir links externos (videoaulas YouTube etc) ----------
handleIpc('open-external', async (event, url) => {
  try {
    // só http/https — nunca file:// ou protocolo arbitrário
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
      await shell.openExternal(url);
      return true;
    }
  } catch (e) {}
  return false;
}, false);

// ---------- IPC: persistência de progresso ----------
handleIpc('store:load', (event, key) => {
  try {
    ensureDataDir();
    const file = path.join(DATA_DIR, `${String(key || 'progress')}.json`);
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) { return null; }
}, null);

handleIpc('store:save', (event, payload) => {
  try {
    const { key, value } = payload || {};
    ensureDataDir();
    const file = path.join(DATA_DIR, `${String(key || 'progress')}.json`);
    fs.writeFileSync(file, JSON.stringify(value), 'utf8');
    return true;
  } catch (e) { return false; }
}, false);

// ============================================================
// TUTOR IA REAL — proxy OpenAI-compatible no processo principal
// A chave fica somente em userData/ai-config.json (nunca vai ao renderer
// nem aos logs). O renderer só recebe hasKey/keyMasked. O fetch acontece
// aqui para manter a CSP restritiva (default-src 'self') no renderer.
// ============================================================
const AI_PROVIDERS = {
  openai: { name: 'OpenAI', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', env: ['OPENAI_API_KEY'] },
  groq: { name: 'Groq', baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile', env: ['GROQ_API_KEY'] },
  openrouter: { name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', model: 'openai/gpt-4o-mini', env: ['OPENROUTER_API_KEY'] },
  gemini: { name: 'Google Gemini', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-2.0-flash', env: ['GEMINI_API_KEY', 'GOOGLE_API_KEY'] },
  ollama: { name: 'Ollama (local)', baseUrl: 'http://localhost:11434/v1', model: 'llama3.2', env: [] },
  custom: { name: 'Personalizado (OpenAI-compatível)', baseUrl: '', model: '', env: ['MILL_AI_KEY'] }
};
const AI_DEFAULTS = { provider: 'openai', baseUrl: AI_PROVIDERS.openai.baseUrl, model: AI_PROVIDERS.openai.model, temperature: 0.6, keys: {} };
const AI_ABORTS = new Map();

function aiConfigFile() { return path.join(app.getPath('userData'), 'ai-config.json'); }

function readAiConfig() {
  let raw = {};
  try {
    const file = aiConfigFile();
    if (fs.existsSync(file)) raw = JSON.parse(fs.readFileSync(file, 'utf8')) || {};
  } catch (e) { raw = {}; }
  const provider = AI_PROVIDERS[raw.provider] ? raw.provider : AI_DEFAULTS.provider;
  const preset = AI_PROVIDERS[provider];
  const keys = (raw.keys && typeof raw.keys === 'object') ? raw.keys : {};
  return {
    provider,
    baseUrl: typeof raw.baseUrl === 'string' && raw.baseUrl.trim() ? raw.baseUrl.trim() : preset.baseUrl,
    model: typeof raw.model === 'string' && raw.model.trim() ? raw.model.trim() : preset.model,
    temperature: typeof raw.temperature === 'number' && isFinite(raw.temperature) ? Math.min(2, Math.max(0, raw.temperature)) : AI_DEFAULTS.temperature,
    keys
  };
}

function writeAiConfig(cfg) {
  try { fs.writeFileSync(aiConfigFile(), JSON.stringify(cfg, null, 2), { encoding: 'utf8', mode: 0o600 }); return true; }
  catch (e) { console.log('[ai-config] falha ao salvar: ' + e.message); return false; }
}

function aiEnvKey(provider) {
  if (process.env.MILL_AI_KEY && process.env.MILL_AI_KEY.trim()) return { key: process.env.MILL_AI_KEY.trim(), source: 'env', varName: 'MILL_AI_KEY' };
  const preset = AI_PROVIDERS[provider];
  const vars = (preset && preset.env) || [];
  for (const name of vars) {
    if (process.env[name] && process.env[name].trim()) return { key: process.env[name].trim(), source: 'env', varName: name };
  }
  return { key: '', source: 'none', varName: vars[0] || 'MILL_AI_KEY' };
}

function aiResolveKey(cfg) {
  const stored = cfg.keys && typeof cfg.keys[cfg.provider] === 'string' ? cfg.keys[cfg.provider].trim() : '';
  if (stored) return { key: stored, source: 'stored', varName: aiEnvKey(cfg.provider).varName };
  return aiEnvKey(cfg.provider);
}

function aiPublicConfig() {
  const cfg = readAiConfig();
  const resolved = aiResolveKey(cfg);
  const hasKey = !!resolved.key;
  const keyMasked = hasKey ? (resolved.key.length <= 4 ? '••••' : '••••' + resolved.key.slice(-4)) : '';
  return {
    provider: cfg.provider,
    providerName: (AI_PROVIDERS[cfg.provider] || {}).name || cfg.provider,
    baseUrl: cfg.baseUrl,
    model: cfg.model,
    temperature: cfg.temperature,
    hasKey,
    keyMasked,
    keySource: resolved.source,
    envVar: resolved.varName || 'MILL_AI_KEY',
    requiresKey: !aiIsLocal(cfg.baseUrl, cfg.provider),
    providers: Object.keys(AI_PROVIDERS).map(id => ({ id, name: AI_PROVIDERS[id].name, baseUrl: AI_PROVIDERS[id].baseUrl, model: AI_PROVIDERS[id].model }))
  };
}

function aiIsLocal(baseUrl, provider) {
  if (provider === 'ollama') return true;
  try {
    const h = new URL(baseUrl).hostname;
    return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]';
  } catch (e) { return false; }
}

function aiEndpoint(baseUrl) {
  let base = String(baseUrl || '').trim().replace(/\/+$/, '');
  if (/\/chat\/completions$/i.test(base)) return base;
  return base + '/chat/completions';
}

function aiFriendlyError(status, detail) {
  const extra = detail ? ' Detalhe: ' + String(detail).replace(/\s+/g, ' ').slice(0, 220) : '';
  if (status === 401) return 'Chave de API inválida ou sem permissão (401). Confira a chave e o provedor nas configurações do Tutor.' + extra;
  if (status === 402) return 'Créditos insuficientes no provedor (402). Verifique o saldo da sua conta.' + extra;
  if (status === 403) return 'Acesso negado pelo provedor (403). Verifique permissões da chave e o modelo escolhido.' + extra;
  if (status === 404) return 'Modelo ou endpoint não encontrado (404). Confira a URL base e o nome do modelo.' + extra;
  if (status === 429) return 'Limite de uso atingido (429). Aguarde alguns instantes ou verifique sua cota.' + extra;
  if (status >= 500) return 'O provedor de IA está com instabilidade (HTTP ' + status + '). Tente novamente em instantes.' + extra;
  return 'Erro do provedor de IA (HTTP ' + status + ').' + extra;
}

function aiNetworkError(e) {
  const msg = String((e && e.message) || e || '');
  if (/abort/i.test(msg) || (e && e.name === 'AbortError')) return 'Geração interrompida.';
  return 'Não foi possível conectar ao provedor de IA. Verifique sua internet, a URL base e se o serviço local (ex.: Ollama) está rodando. (' + msg.slice(0, 120) + ')';
}

const AI_FALLBACK_CONFIG = {
  provider: 'openai', providerName: 'OpenAI', baseUrl: AI_DEFAULTS.baseUrl, model: AI_DEFAULTS.model,
  temperature: 0.6, hasKey: false, keyMasked: '', keySource: 'none', envVar: 'OPENAI_API_KEY', requiresKey: true, providers: []
};

handleIpc('ai:get-config', () => {
  try { return aiPublicConfig(); }
  catch (e) { return AI_FALLBACK_CONFIG; }
}, () => AI_FALLBACK_CONFIG);

handleIpc('ai:set-config', (event, payload) => {
  try {
    const p = payload && typeof payload === 'object' ? payload : {};
    const cfg = readAiConfig();
    if (typeof p.provider === 'string' && AI_PROVIDERS[p.provider]) {
      if (p.provider !== cfg.provider && p.baseUrl === undefined) {
        cfg.baseUrl = AI_PROVIDERS[p.provider].baseUrl;
        if (p.model === undefined) cfg.model = AI_PROVIDERS[p.provider].model;
      }
      cfg.provider = p.provider;
    }
    if (typeof p.baseUrl === 'string') cfg.baseUrl = p.baseUrl.trim().slice(0, 500);
    if (typeof p.model === 'string') cfg.model = p.model.trim().slice(0, 200);
    if (typeof p.temperature === 'number' && isFinite(p.temperature)) cfg.temperature = Math.min(2, Math.max(0, p.temperature));
    const prov = cfg.provider;
    if (!cfg.keys || typeof cfg.keys !== 'object') cfg.keys = {};
    if (p.clearKey) { delete cfg.keys[prov]; }
    else if (typeof p.apiKey === 'string' && p.apiKey.trim()) { cfg.keys[prov] = p.apiKey.trim().slice(0, 500); }
    const saved = writeAiConfig(cfg);
    return Object.assign(aiPublicConfig(), { saved });
  } catch (e) { return Object.assign(aiPublicConfig(), { saved: false, error: e.message }); }
}, () => Object.assign({}, AI_FALLBACK_CONFIG, { saved: false }));

handleIpc('ai:test', async () => {
  const cfg = readAiConfig();
  const resolved = aiResolveKey(cfg);
  const local = aiIsLocal(cfg.baseUrl, cfg.provider);
  if (!resolved.key && !local) return { ok: false, error: 'Configure uma chave de API para testar a conexão.', keySource: 'none' };
  if (!cfg.baseUrl) return { ok: false, error: 'Informe a URL base do provedor (ex.: https://api.openai.com/v1).' };
  if (!cfg.model) return { ok: false, error: 'Informe o nome do modelo.' };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30000);
  const t0 = Date.now();
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (resolved.key) headers.Authorization = 'Bearer ' + resolved.key;
    if (cfg.provider === 'openrouter') { headers['HTTP-Referer'] = 'https://millionario.academy'; headers['X-Title'] = 'Milionario Academy'; }
    const url = aiEndpoint(cfg.baseUrl);
    if (!/^https?:\/\//i.test(url)) return { ok: false, error: 'URL base inválida: use http:// ou https://.' };
    const res = await fetch(url, {
      method: 'POST', headers, signal: ctrl.signal,
      body: JSON.stringify({ model: cfg.model, messages: [{ role: 'user', content: 'Responda apenas: OK' }], max_tokens: 16, temperature: 0, stream: false })
    });
    const text = await res.text();
    let data = null; try { data = JSON.parse(text); } catch (e) {}
    if (!res.ok) {
      const detail = data && data.error ? (data.error.message || data.error) : text.slice(0, 180);
      return { ok: false, error: aiFriendlyError(res.status, typeof detail === 'string' ? detail : ''), latency: Date.now() - t0 };
    }
    const reply = data && data.choices && data.choices[0] && (data.choices[0].message ? data.choices[0].message.content : data.choices[0].text);
    return { ok: true, latency: Date.now() - t0, model: cfg.model, provider: cfg.providerName || cfg.provider, reply: String(reply || '').slice(0, 120) };
  } catch (e) {
    if (e && e.name === 'AbortError') return { ok: false, error: 'Tempo esgotado (30s) ao conectar ao provedor.', latency: Date.now() - t0 };
    return { ok: false, error: aiNetworkError(e), latency: Date.now() - t0 };
  } finally { clearTimeout(timer); }
}, () => ({ ok: false, error: 'Não foi possível testar a conexão agora. Tente novamente.' }));

handleIpc('ai:chat', async (event, payload) => {
  const p = payload && typeof payload === 'object' ? payload : {};
  const id = typeof p.id === 'string' ? p.id.slice(0, 80) : '';
  const send = (type, extra) => {
    try { if (!event.sender.isDestroyed() && id) event.sender.send('ai:event', Object.assign({ id, type }, extra || {})); } catch (e) {}
  };
  // Emite o evento de erro E devolve o mesmo erro no retorno do IPC: assim o
  // renderer recebe a mensagem real mesmo se a resposta do invoke chegar antes do evento.
  const fail = (error, extra) => {
    send('error', Object.assign({ error }, extra || {}));
    return Object.assign({ ok: false, error }, extra || {});
  };
  if (!id) return { ok: false, error: 'Requisição inválida.' };
  const cfg = readAiConfig();
  const resolved = aiResolveKey(cfg);
  const local = aiIsLocal(cfg.baseUrl, cfg.provider);
  if (!resolved.key && !local) return fail('Nenhuma chave de API configurada. Abra as configurações do Tutor e informe sua chave (ou use Ollama local).');
  if (!cfg.baseUrl) return fail('URL base do provedor não configurada.');
  if (!cfg.model) return fail('Modelo não configurado.');
  const url = aiEndpoint(cfg.baseUrl);
  if (!/^https?:\/\//i.test(url)) return fail('URL base inválida: use http:// ou https://.');
  const messages = [];
  if (typeof p.system === 'string' && p.system.trim()) messages.push({ role: 'system', content: p.system.slice(0, 12000) });
  if (Array.isArray(p.messages)) {
    for (const m of p.messages.slice(-40)) {
      if (m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim()) {
        messages.push({ role: m.role, content: m.content.slice(0, 16000) });
      }
    }
  }
  if (!messages.some(m => m.role === 'user')) return fail('Nenhuma mensagem do usuário.');
  const temperature = typeof p.temperature === 'number' && isFinite(p.temperature) ? Math.min(2, Math.max(0, p.temperature)) : cfg.temperature;
  const maxTokens = Math.min(4000, Math.max(64, parseInt(p.maxTokens, 10) || 1200));
  const ctrl = new AbortController();
  AI_ABORTS.set(id, ctrl);
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; try { ctrl.abort(); } catch (e) {} }, 120000);
  try {
    const headers = { 'Content-Type': 'application/json', 'Accept': 'text/event-stream, application/json' };
    if (resolved.key) headers.Authorization = 'Bearer ' + resolved.key;
    if (cfg.provider === 'openrouter') { headers['HTTP-Referer'] = 'https://millionario.academy'; headers['X-Title'] = 'Milionario Academy'; }
    const res = await fetch(url, {
      method: 'POST', headers, signal: ctrl.signal,
      body: JSON.stringify({ model: cfg.model, messages, temperature, max_tokens: maxTokens, stream: true })
    });
    if (!res.ok) {
      let detail = '';
      try { const t = await res.text(); try { const j = JSON.parse(t); detail = j && j.error ? (j.error.message || String(j.error)) : t; } catch (e2) { detail = t; } } catch (e) {}
      return fail(aiFriendlyError(res.status, String(detail || '')));
    }
    const ct = String(res.headers.get('content-type') || '').toLowerCase();
    if (ct.includes('application/json') && !ct.includes('event-stream')) {
      // Alguns provedores locais respondem JSON único mesmo pedindo stream.
      const raw = await res.text();
      let data = null; try { data = JSON.parse(raw); } catch (e) {}
      const msg = data && data.choices && data.choices[0] && (data.choices[0].message ? data.choices[0].message.content : data.choices[0].text);
      if (msg) send('delta', { delta: String(msg) });
      send('done', {});
      return { ok: true };
    }
    if (!res.body) return fail('Resposta sem corpo do provedor.');
    const reader = res.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let gotAny = false;
    let doneSent = false;
    let streamError = '';
    const handleLine = (line) => {
      const l = line.trim();
      if (!l || l.startsWith(':')) return;
      const payloadStr = l.startsWith('data:') ? l.slice(5).trim() : l;
      if (!payloadStr) return;
      if (payloadStr === '[DONE]') { doneSent = true; return; }
      let obj = null;
      try { obj = JSON.parse(payloadStr); } catch (e) { return; }
      if (obj && obj.error) { streamError = aiFriendlyError(500, obj.error.message || String(obj.error)); send('error', { error: streamError }); doneSent = true; return; }
      const choice = obj && obj.choices && obj.choices[0];
      const delta = choice && ((choice.delta && choice.delta.content) || (choice.message && choice.message.content) || choice.text);
      if (typeof delta === 'string' && delta.length) { gotAny = true; send('delta', { delta }); }
    };
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      buffer += decoder.decode(chunk.value, { stream: true });
      let idx;
      while ((idx = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 1);
        handleLine(line);
      }
    }
    buffer += decoder.decode();
    if (buffer.trim()) handleLine(buffer);
    if (streamError) return { ok: false, error: streamError };
    if (!gotAny) return fail('O provedor respondeu sem conteúdo de texto. Confira o modelo escolhido.');
    send('done', {});
    return { ok: true, text: 'stream' };
  } catch (e) {
    if (timedOut) return fail('Tempo limite esgotado (120s) aguardando o provedor de IA.');
    if (e && (e.name === 'AbortError' || /abort/i.test(String(e.message || '')))) return fail('Geração interrompida.', { aborted: true });
    return fail(aiNetworkError(e));
  } finally {
    clearTimeout(timer);
    AI_ABORTS.delete(id);
  }
}, () => ({ ok: false, error: 'Não foi possível falar com o provedor de IA agora. Tente novamente.' }));

handleIpc('ai:abort', (event, id) => {
  const ctrl = AI_ABORTS.get(String(id || ''));
  if (ctrl) { try { ctrl.abort(); } catch (e) {} return true; }
  return false;
}, false);

// Uma única instância do app: abrir o atalho de novo foca a janela existente
// em vez de criar outra janela/processo (evita janelas duplicadas e cliques "mortos").
const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow && !OFFSCREEN) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      if (!mainWindow.isVisible()) mainWindow.show();
      mainWindow.focus();
    }
  });

  app.whenReady().then(() => {
    app.setAppUserModelId('com.millionario.academy');
    Menu.setApplicationMenu(null);
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}