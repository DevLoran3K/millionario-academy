/* ============ PLAYER DE MÚSICA ============
   Gera trilha sonora ambiente via Web Audio API (sem arquivos externos).
   3 faixas: "Foco Profundo" (ambient), "Energia" (ritmada), "Relax" (calma).
================================================ */

class MusicPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.playing = false;
    this.currentTrack = 0;
    this.nodes = [];
    this.trackIndex = 0;
  }

  tracks = [
    { name: 'Foco Profundo', desc: 'Ambiente para estudar', bpm: 60, key: 'A minor', type: 'ambient' },
    { name: 'Energia Criativa', desc: 'Batida suave para codar', bpm: 90, key: 'D minor', type: 'energetic' },
    { name: 'Noite Estelar', desc: 'Calma para relaxar', bpm: 50, key: 'C major', type: 'relax' }
  ];

  ensureContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.4;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  // Frequências (escala pentatônica para soar bem sempre)
  static noteFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  start(index) {
    this.ensureContext();
    this.stop();
    this.trackIndex = index !== undefined ? index : this.currentTrack;
    this.currentTrack = this.trackIndex;
    this.playing = true;

    const track = this.tracks[this.trackIndex];
    const now = this.ctx.currentTime;

    // Ganho individual da faixa
    this.trackGain = this.ctx.createGain();
    this.trackGain.gain.value = 0;
    this.trackGain.connect(this.masterGain);
    this.trackGain.gain.linearRampToValueAtTime(1, now + 2);

    switch (track.type) {
      case 'ambient': this.playAmbient(now, track); break;
      case 'energetic': this.playEnergetic(now, track); break;
      case 'relax': this.playRelax(now, track); break;
    }
  }

  stop() {
    if (this.trackGain) {
      const now = this.ctx ? this.ctx.currentTime : 0;
      try {
        this.trackGain.gain.cancelScheduledValues(now);
        this.trackGain.gain.setValueAtTime(this.trackGain.gain.value, now);
        this.trackGain.gain.linearRampToValueAtTime(0, now + 0.5);
      } catch (e) {}
      const old = this.trackGain;
      setTimeout(() => { try { old.disconnect(); } catch (e) {} }, 700);
      this.trackGain = null;
    }
    for (const n of this.nodes) {
      try { n.stop && n.stop(); } catch (e) {}
      try { n.disconnect(); } catch (e) {}
    }
    this.nodes = [];
    this.playing = false;
  }

  toggle() {
    if (this.playing) this.stop();
    else this.start();
  }

  next() {
    const i = (this.trackIndex + 1) % this.tracks.length;
    this.start(i);
  }

  prev() {
    const i = (this.trackIndex - 1 + this.tracks.length) % this.tracks.length;
    this.start(i);
  }

  setVolume(v) {
    this.ensureContext();
    this.masterGain.gain.value = v;
  }

  // ---------- FAIXA 1: AMBIENT (pads longos + sino suave) ----------
  playAmbient(now, track) {
    const ctx = this.ctx;
    // Pad: A minor — A2, C3, E3, A3 (acorde sustentado)
    const chord = [45, 48, 52, 57]; // midi
    chord.forEach((midi, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sine';
      osc.frequency.value = MusicPlayer.noteFreq(midi);
      // leve detune para espessura
      osc.detune.value = (i - 1.5) * 4;
      filter.type = 'lowpass';
      filter.frequency.value = 900;
      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(0.12, now + 3 + i * 0.5);
      // LFO de volume (respiração)
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08 + i * 0.015;
      lfoGain.gain.value = 0.04;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.trackGain);
      osc.start(now);
      lfo.start(now);
      this.nodes.push(osc, lfo, gain, filter, lfoGain);
    });

    // Sinos ocasionais (notas da escala de A minor)
    const scale = [69, 72, 74, 76, 79, 81]; // A4 C5 D5 E5 G5 A5
    const bellInterval = () => {
      if (!this.playing) return;
      const t = ctx.currentTime;
      const midi = scale[Math.floor(Math.random() * scale.length)];
      this.bell(t, MusicPlayer.noteFreq(midi), 0.05);
      setTimeout(bellInterval, 3000 + Math.random() * 5000);
    };
    setTimeout(bellInterval, 2000);
  }

  bell(t, freq, vol) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 3.5);
    osc.connect(gain);
    gain.connect(this.trackGain);
    osc.start(t);
    osc.stop(t + 4);
    this.nodes.push(osc, gain);
  }

  // ---------- FAIXA 2: ENERGÉTICA (baixo + arpejo + hi-hat) ----------
  playEnergetic(now, track) {
    const ctx = this.ctx;
    const bpm = track.bpm;
    const beat = 60 / bpm;

    // Baixo: D2 pulsando (D minor)
    const bassNotes = [38, 38, 41, 43]; // D2 D2 F2 G2
    let bassTime = now;
    const bassLoop = () => {
      if (!this.playing) return;
      const t = ctx.currentTime;
      bassNotes.forEach((midi, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = 'sawtooth';
        osc.frequency.value = MusicPlayer.noteFreq(midi);
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        filter.Q.value = 8;
        const start = t + i * beat;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.16, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + beat * 0.9);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.trackGain);
        osc.start(start);
        osc.stop(start + beat);
        this.nodes.push(osc, gain, filter);
      });
      setTimeout(bassLoop, beat * 4 * 1000);
    };
    bassLoop();

    // Arpejo: D minor (D4 F4 A4 D5)
    const arp = [62, 65, 69, 74];
    let arpStep = 0;
    const arpLoop = () => {
      if (!this.playing) return;
      const t = ctx.currentTime;
      const midi = arp[arpStep % arp.length];
      arpStep++;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'triangle';
      osc.frequency.value = MusicPlayer.noteFreq(midi + 12);
      filter.type = 'lowpass';
      filter.frequency.value = 2500;
      gain.gain.setValueAtTime(0.07, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + beat * 0.5);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.trackGain);
      osc.start(t);
      osc.stop(t + beat * 0.6);
      this.nodes.push(osc, gain, filter);
      setTimeout(arpLoop, (beat / 2) * 1000);
    };
    arpLoop();

    // Hi-hat (ruído filtrado)
    const hatLoop = () => {
      if (!this.playing) return;
      const t = ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.05;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 8000;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.03, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(this.trackGain);
      src.start(t);
      this.nodes.push(src, gain, hp);
      setTimeout(hatLoop, (beat / 2) * 1000);
    };
    hatLoop();
  }

  // ---------- FAIXA 3: RELAX (piano suave + chuva sutil) ----------
  playRelax(now, track) {
    const ctx = this.ctx;
    // Piano: C major — notas tocadas em padrão Calmo
    const pattern = [60, 64, 67, 72, 67, 64]; // C4 E4 G4 C5 G4 E4
    let step = 0;
    const noteLoop = () => {
      if (!this.playing) return;
      const t = ctx.currentTime;
      const midi = pattern[step % pattern.length];
      step++;
      // Piano simulado: 2 osciladores + envelope rápido
      [0, 0.003].forEach((detune, k) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        osc.type = k === 0 ? 'sine' : 'triangle';
        osc.frequency.value = MusicPlayer.noteFreq(midi);
        osc.detune.value = detune * 100;
        filter.type = 'lowpass';
        filter.frequency.value = 3000;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(k === 0 ? 0.12 : 0.05, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.trackGain);
        osc.start(t);
        osc.stop(t + 2.5);
        this.nodes.push(osc, gain, filter);
      });
      setTimeout(noteLoop, 1400);
    };
    noteLoop();

    // "Chuva": ruído rosa filtrado bem baixo
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + 0.029 * white;
      b1 = 0.985 * b1 + 0.032 * white;
      b2 = 0.950 * b2 + 0.048 * white;
      data[i] = (b0 + b1 + b2) * 0.15;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1200;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.05;
    noise.connect(lp);
    lp.connect(noiseGain);
    noiseGain.connect(this.trackGain);
    noise.start(now);
    this.nodes.push(noise, lp, noiseGain);
  }
}