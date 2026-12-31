/* ============ VIDEOAULA OFFLINE (player de slides narrados) ============
   Cada videoaula gerada por university.js traz um bloco .videoaula-player
   com slides, tempos, capítulos, transcrição e narração em pt-BR.
   Este módulo controla: play/pause, slide anterior/próximo, barra de
   progresso, tempo, velocidade, legendas (CC), transcrição, capítulos,
   tela cheia e narração por voz (Web Speech API quando disponível,
   com avanço por temporizador em qualquer ambiente). 100% offline.
   API: window.VideoAula.init(escopo) / window.VideoAula.stop()
====================================================================== */
(function () {
  'use strict';
  const instances = new Set();

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function Player(root) {
    this.root = root;
    this.slides = Array.prototype.slice.call(root.querySelectorAll('[data-va-slide]'));
    this.chapters = Array.prototype.slice.call(root.querySelectorAll('[data-va-chapter]'));
    this.seek = root.querySelector('[data-va-seek]');
    this.timeEl = root.querySelector('[data-va-time]');
    this.playBtn = root.querySelector('[data-va="play"]');
    this.speedSel = root.querySelector('[data-va-speed]');
    this.transcript = root.querySelector('[data-va-transcript]');
    this.stage = root.querySelector('[data-va-stage]');
    this.secs = this.slides.map(function (s, i) {
      const v = parseFloat(s.dataset.sec || '0');
      return isFinite(v) && v > 0 ? v : 80 + i * 5;
    });
    this.starts = [];
    let acc = 0;
    for (let i = 0; i < this.secs.length; i++) { this.starts.push(acc); acc += this.secs[i]; }
    const declared = parseFloat(root.dataset.duration || '0');
    this.duration = isFinite(declared) && declared > 0 ? declared : acc;
    if (this.duration > acc + 1) this.secs[this.secs.length - 1] += this.duration - acc;
    this.time = 0;
    this.idx = 0;
    this.playing = false;
    this.ended = false;
    this.speed = 1;
    this.voiceOn = false;
    this.timer = null;
    this.lastTick = 0;
    this.synth = (typeof window !== 'undefined' && window.speechSynthesis) ? window.speechSynthesis : null;
    this.voiceSupported = !!(this.synth && typeof window.SpeechSynthesisUtterance === 'function');
    this._bind();
    this._render();
    root.setAttribute('data-va-ready', '1');
  }

  Player.prototype._bind = function () {
    const self = this;
    const root = this.root;
    root.addEventListener('click', function (e) {
      const btn = e.target.closest ? e.target.closest('[data-va]') : null;
      if (btn && root.contains(btn)) {
        const act = btn.getAttribute('data-va');
        if (act === 'play') self.toggle();
        else if (act === 'prev') self.prev();
        else if (act === 'next') self.next();
        else if (act === 'cc') self.toggleCC();
        else if (act === 'transcript') self.toggleTranscript();
        else if (act === 'fullscreen') self.toggleFullscreen();
        else if (act === 'voice') self.toggleVoice();
        return;
      }
      const ch = e.target.closest ? e.target.closest('[data-va-chapter]') : null;
      if (ch && root.contains(ch)) {
        self.goToSlide(parseInt(ch.getAttribute('data-va-chapter'), 10) || 0);
      }
    });
    if (this.stage) {
      this.stage.addEventListener('dblclick', function () { self.toggle(); });
    }
    if (this.seek) {
      this.seek.addEventListener('input', function () { self.seekTo(parseFloat(self.seek.value) || 0); });
    }
    if (this.speedSel) {
      this.speedSel.addEventListener('change', function () {
        const v = parseFloat(self.speedSel.value) || 1;
        self.speed = Math.min(2, Math.max(0.5, v));
        self._render();
        if (self.voiceOn && self.playing) self._speak();
      });
    }
  };

  Player.prototype._slideAt = function (t) {
    let idx = 0;
    for (let i = 0; i < this.starts.length; i++) {
      if (t + 0.001 >= this.starts[i]) idx = i; else break;
    }
    return Math.min(this.slides.length - 1, Math.max(0, idx));
  };

  Player.prototype._setSlide = function (i, force) {
    const n = Math.min(this.slides.length - 1, Math.max(0, i));
    const changed = force || n !== this.idx;
    this.idx = n;
    this.slides.forEach(function (s, k) {
      s.classList.toggle('active', k === n);
      s.setAttribute('aria-hidden', k === n ? 'false' : 'true');
    });
    this.chapters.forEach(function (c, k) {
      c.classList.toggle('active', k === n);
      c.setAttribute('aria-selected', k === n ? 'true' : 'false');
    });
    if (changed && this.voiceOn && this.playing) this._speak();
  };

  Player.prototype._render = function () {
    const t = Math.max(0, Math.min(this.duration, this.time));
    if (this.seek) this.seek.value = String(Math.round(t));
    if (this.timeEl) this.timeEl.textContent = fmtTime(t) + ' / ' + fmtTime(this.duration);
    if (this.playBtn) {
      this.playBtn.textContent = this.playing ? '⏸' : (this.ended ? '↻' : '▶');
      this.playBtn.setAttribute('aria-label', this.playing ? 'Pausar videoaula' : 'Reproduzir videoaula');
      this.playBtn.setAttribute('title', this.playing ? 'Pausar' : (this.ended ? 'Assistir novamente' : 'Reproduzir'));
    }
    this.root.classList.toggle('va-playing', this.playing);
    this.root.classList.toggle('va-ended', this.ended);
    this.root.setAttribute('data-va-state', this.playing ? 'playing' : (this.ended ? 'ended' : 'paused'));
    this.root.setAttribute('data-va-slide-atual', String(this.idx));
  };

  Player.prototype._tick = function () {
    const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    const dt = Math.min(0.6, Math.max(0, (now - this.lastTick) / 1000));
    this.lastTick = now;
    this.time = Math.min(this.duration, this.time + dt * this.speed);
    const nextIdx = this.time >= this.duration ? this.slides.length - 1 : this._slideAt(this.time);
    if (nextIdx !== this.idx) this._setSlide(nextIdx);
    if (this.time >= this.duration - 0.001) {
      this.time = this.duration;
      this.ended = true;
      this._stopTimer();
      this.playing = false;
      this._cancelSpeech();
      this._render();
      return;
    }
    this._render();
  };

  Player.prototype._stopTimer = function () {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
  };

  Player.prototype._cancelSpeech = function () {
    if (this.synth) { try { this.synth.cancel(); } catch (e) {} }
  };

  Player.prototype._speak = function () {
    if (!this.voiceSupported || !this.voiceOn || !this.slides[this.idx]) return;
    try {
      this.synth.cancel();
      const slide = this.slides[this.idx];
      const cap = slide.querySelector('[data-va-caption]');
      const text = cap ? cap.textContent : slide.textContent;
      const u = new window.SpeechSynthesisUtterance(String(text || '').slice(0, 1500));
      u.lang = 'pt-BR';
      u.rate = Math.min(1.8, Math.max(0.6, this.speed));
      u.pitch = 1;
      this.synth.speak(u);
    } catch (e) { /* narração por voz é opcional */ }
  };

  Player.prototype.play = function () {
    if (this.playing) return;
    if (this.ended || this.time >= this.duration - 0.01) {
      this.time = 0;
      this.ended = false;
      this._setSlide(0, true);
    }
    this.playing = true;
    this.lastTick = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    this._stopTimer();
    const self = this;
    this.timer = setInterval(function () { self._tick(); }, 180);
    this._render();
    if (this.voiceOn) this._speak();
  };

  Player.prototype.pause = function (silence) {
    if (!this.playing && !this.timer) { if (silence) this._cancelSpeech(); return; }
    this.playing = false;
    this._stopTimer();
    if (silence) this._cancelSpeech();
    this._render();
  };

  Player.prototype.toggle = function () {
    if (this.playing) this.pause(true); else this.play();
  };

  Player.prototype.seekTo = function (t) {
    this.time = Math.max(0, Math.min(this.duration, t));
    this.ended = this.time >= this.duration - 0.01;
    if (this.ended) this.time = this.duration;
    this._setSlide(this._slideAt(this.time), false);
    this._render();
    if (this.voiceOn && this.playing) this._speak();
  };

  Player.prototype.goToSlide = function (i) {
    const n = Math.min(this.slides.length - 1, Math.max(0, i));
    this.time = this.starts[n] || 0;
    this.ended = false;
    this._setSlide(n, true);
    this._render();
    if (this.voiceOn && this.playing) this._speak();
  };

  Player.prototype.prev = function () {
    if (this.time - (this.starts[this.idx] || 0) > 3) this.goToSlide(this.idx);
    else this.goToSlide(this.idx - 1);
  };

  Player.prototype.next = function () {
    this.goToSlide(Math.min(this.slides.length - 1, this.idx + 1));
  };

  Player.prototype.toggleCC = function () {
    const off = this.root.classList.toggle('va-cc-off');
    const btn = this.root.querySelector('[data-va="cc"]');
    if (btn) {
      btn.classList.toggle('active', !off);
      btn.setAttribute('aria-pressed', off ? 'false' : 'true');
    }
    const cap = this.slides[this.idx] && this.slides[this.idx].querySelector('[data-va-caption]');
    if (cap) cap.style.display = off ? 'none' : '';
  };

  Player.prototype.toggleTranscript = function () {
    if (!this.transcript) return;
    const hidden = !this.transcript.hasAttribute('hidden');
    if (hidden) this.transcript.setAttribute('hidden', ''); else this.transcript.removeAttribute('hidden');
    const btn = this.root.querySelector('[data-va="transcript"]');
    if (btn) btn.classList.toggle('active', !hidden);
  };

  Player.prototype.toggleVoice = function () {
    const btn = this.root.querySelector('[data-va="voice"]');
    if (!this.voiceSupported) {
      if (btn) { btn.classList.add('va-unavailable'); btn.title = 'Narração por voz indisponível neste ambiente — use as legendas e a transcrição'; }
      return;
    }
    this.voiceOn = !this.voiceOn;
    if (btn) {
      btn.classList.toggle('active', this.voiceOn);
      btn.setAttribute('aria-pressed', this.voiceOn ? 'true' : 'false');
      btn.textContent = this.voiceOn ? '🔈' : '🔊';
    }
    if (this.voiceOn && this.playing) this._speak(); else this._cancelSpeech();
  };

  Player.prototype.toggleFullscreen = function () {
    const el = this.root;
    try {
      if (document.fullscreenElement === el) {
        if (document.exitFullscreen) document.exitFullscreen();
        return;
      }
      // Já está no modo alternativo (pseudo-tela-cheia): o botão volta ao normal
      // e qualquer pedido de tela cheia ainda pendente é ignorado.
      if (el.classList.contains('va-pseudo-full')) {
        el._vaFsOp = (el._vaFsOp || 0) + 1;
        el.classList.remove('va-pseudo-full');
        return;
      }
      if (el.requestFullscreen) {
        const op = el._vaFsOp = (el._vaFsOp || 0) + 1;
        const current = function () { return el._vaFsOp === op; };
        let done = false;
        let timer = null;
        const pseudo = function () {
          if (done || !current()) return;
          done = true;
          if (document.fullscreenElement !== el) el.classList.add('va-pseudo-full');
        };
        const settle = function () {
          if (!current()) return;
          done = true;
          if (timer) clearTimeout(timer);
          if (document.fullscreenElement === el) el.classList.remove('va-pseudo-full');
        };
        // Se o navegador nem entrar nem rejeitar (ex.: janela oculta/minimizada),
        // o botão nunca fica "morto": cai no modo pseudo-tela-cheia.
        timer = setTimeout(pseudo, 220);
        const p = el.requestFullscreen();
        if (p && p.then) {
          p.then(settle, function () { if (!current()) return; done = false; pseudo(); });
        }
      } else {
        el.classList.toggle('va-pseudo-full');
      }
    } catch (e) { el.classList.toggle('va-pseudo-full'); }
  };

  function init(scope) {
    const host = scope || document;
    if (!host || !host.querySelectorAll) return 0;
    // Descarta players de aulas que já saíram do DOM (troca de aula/curso).
    instances.forEach(function (p) {
      try {
        if (p.root && !document.contains(p.root)) {
          p.pause(true);
          delete p.root.__vaPlayer;
          instances.delete(p);
        }
      } catch (e) {}
    });
    let n = 0;
    host.querySelectorAll('[data-videoaula]').forEach(function (root) {
      if (root.__vaPlayer) return;
      try {
        const p = new Player(root);
        root.__vaPlayer = p;
        instances.add(p);
        n++;
      } catch (e) { console.warn('[videoaula] falha ao iniciar player:', e); }
    });
    return n;
  }

  function stop() {
    instances.forEach(function (p) {
      try { p.pause(true); } catch (e) {}
      if (p.root && !document.contains(p.root)) {
        if (p.root.__vaPlayer === p) {
          delete p.root.__vaPlayer;
          instances.delete(p);
        }
      }
    });
  }

  window.VideoAula = { init: init, stop: stop, fmtTime: fmtTime, _instances: instances };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { init(document); });
  } else {
    setTimeout(function () { init(document); }, 0);
  }
})();
