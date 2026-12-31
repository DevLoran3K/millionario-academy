/* ============ SISTEMA DE TEMAS & PARTÍCULAS ============
   Cada tema tem animação própria em canvas.
   - dark: estrelas sutil
   - snow: neve caindo com vento
   - space: galáxia girando + estrelas cadentes
   - hacker: chuva de caracteres (matrix)
   - blackhole: partículas sugadas por um disco de acreção
   - glass: bolhas de vidro flutuando
======================================================== */

const THEMES = [
  { id: 'dark',      name: 'Escuro',        desc: 'Padrão minimalista',            color: '#0a0a12' },
  { id: 'harvard',   name: 'Harvard',       desc: 'Crimson e ouro — estilo Ivy League', color: '#7a1424' },
  { id: 'snow',      name: 'Neve',          desc: 'Flocos de neve caindo',         color: '#16283c' },
  { id: 'space',     name: 'Espaço',        desc: 'Galáxias e estrelas cadentes',  color: '#1a0f3c' },
  { id: 'hacker',    name: 'Hacker',        desc: 'Chuva de código Matrix',        color: '#04120a' },
  { id: 'blackhole', name: 'Buraco Negro',  desc: 'Discos de acreção e luz',       color: '#1a0d05' },
  { id: 'glass',     name: 'Liquid Glass',  desc: 'Bolhas de vidro líquido',       color: '#16233c' },
  { id: 'ios',       name: 'iOS Glass',     desc: 'Vidro vibrante estilo iOS 26',  color: '#1c2340' },
  { id: 'aurora',    name: 'Aurora',        desc: 'Luzes do norte dançando',       color: '#04121a' },
  { id: 'cyberpunk', name: 'Cyberpunk',     desc: 'Neon rosa e ciano',            color: '#12041a' },
  { id: 'ocean',     name: 'Oceano',        desc: 'Bolhas subindo e raios de sol', color: '#041a2a' },
  { id: 'rain',      name: 'Chuva',         desc: 'Gotas e ondulações',            color: '#0a1018' },
  { id: 'fire',      name: 'Fogo',          desc: 'Brasas e chamas subindo',       color: '#1a0803' },
  { id: 'forest',    name: 'Floresta',      desc: 'Folhas caídas e vaga-lumes',    color: '#08140a' },
  { id: 'neve-rosa', name: 'Neve Rosa',     desc: 'Flocos cor-de-rosa gelados',    color: '#2a1020' },
  { id: 'gelo',      name: 'Gelo',          desc: 'Neve azul cristalina rápida',   color: '#0a1a2a' },
  { id: 'chuva-neon',name: 'Chuva Neon',    desc: 'Gotas ciano sobre a cidade',    color: '#04121c' },
  { id: 'chuva-dourada', name: 'Chuva Dourada', desc: 'Gotas âmbar calmas',        color: '#1a1204' },
  { id: 'tempestade',name: 'Tempestade',    desc: 'Chuva forte com vento',         color: '#0c1016' },
  { id: 'lava',      name: 'Lava',          desc: 'Brasas vermelhas intensas',     color: '#200400' },
  { id: 'fogo-azul', name: 'Fogo Azul',     desc: 'Chamas frias e hipnóticas',     color: '#020818' },
  { id: 'matrix-roxo', name: 'Matrix Roxo', desc: 'Código roxo estilo reboot',     color: '#12041c' },
  { id: 'matrix-vermelho', name: 'Matrix Vermelho', desc: 'Código vermelho de alerta', color: '#180204' },
  { id: 'oceano-profundo', name: 'Oceano Profundo', desc: 'Azul escuro abissal',   color: '#010a18' },
  { id: 'aurora-rosa', name: 'Aurora Rosa', desc: 'Luzes do norte em magenta',     color: '#14041a' },
  { id: 'cyberpunk-verde', name: 'Cyberpunk Verde', desc: 'Neon tóxico digital',   color: '#02140a' },
  { id: 'galaxia-dourada', name: 'Galáxia Dourada', desc: 'Espiral em âmbar',      color: '#1c1204' },
  { id: 'neblina',   name: 'Neblina',       desc: 'Vidro etéreo e lento',          color: '#101418' },
  { id: 'bolhas-festa', name: 'Bolhas de Festa', desc: 'Vidro colorido vibrante',  color: '#1c0824' },
  { id: 'brisas-outono', name: 'Brisas de Outono', desc: 'Folhas âmbar e crimson', color: '#180c04' },
  { id: 'floresta-neon', name: 'Floresta Neon', desc: 'Vaga-lumes fluorescentes',  color: '#04180c' }
];

// Presets: temas que reutilizam um engine existente com parâmetros novos
const THEME_PRESETS = {
  'harvard':         { engine: 'snow',  tint: [222, 184, 90],  countMul: 0.5, speedMul: 0.42 },
  'neve-rosa':       { engine: 'snow',  tint: [255, 182, 220], countMul: 1.2 },
  'gelo':            { engine: 'snow',  tint: [160, 220, 255], countMul: 0.7, speedMul: 1.4 },
  'chuva-neon':      { engine: 'rain',  tint: [120, 225, 255], countMul: 1.1 },
  'chuva-dourada':   { engine: 'rain',  tint: [255, 214, 130], countMul: 0.9, speedMul: 0.8 },
  'tempestade':      { engine: 'rain',  tint: [205, 215, 235], countMul: 1.6, speedMul: 1.5 },
  'lava':            { engine: 'fire',  hueBase: 8,  countMul: 1.3 },
  'fogo-azul':       { engine: 'fire',  hueBase: 205, countMul: 1.0 },
  'matrix-roxo':     { engine: 'hacker', tint: [190, 120, 255], countMul: 1.0 },
  'matrix-vermelho': { engine: 'hacker', tint: [255, 85, 85],  countMul: 1.0 },
  'oceano-profundo': { engine: 'ocean', tint: [70, 140, 255], countMul: 0.8 },
  'aurora-rosa':     { engine: 'aurora', hueBase: 315, countMul: 1.0 },
  'cyberpunk-verde': { engine: 'cyberpunk', tint: [0, 255, 150], countMul: 0.9 },
  'galaxia-dourada': { engine: 'space', hueBase: 42, countMul: 0.9 },
  'neblina':         { engine: 'glass', hueBase: 205, countMul: 0.45 },
  'bolhas-festa':    { engine: 'glass', hueBase: 300, countMul: 1.3 },
  'brisas-outono':   { engine: 'forest', hueBase: 22, countMul: 1.1 },
  'floresta-neon':   { engine: 'forest', hueBase: 90, neon: true, countMul: 0.8 }
};

class ThemeEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.theme = 'dark';
    this.particles = [];
    this.shootingStars = [];
    this.t = 0;
    this.raf = null;
    this.resize = this.resize.bind(this);
    this.loop = this.loop.bind(this);
    window.addEventListener('resize', this.resize);
    this.resize();
    this._running = true;
    this.setTheme('dark');
    this.raf = requestAnimationFrame(this.loop);
  }

  resize() {
    this.w = this.canvas.width = window.innerWidth;
    this.h = this.canvas.height = window.innerHeight;
  }

  setTheme(id) {
    this.theme = id;
    const preset = THEME_PRESETS[id] || null;
    this.preset = preset;
    this.engine = preset ? preset.engine : id;
    document.body.className = 'theme-' + id;
    this.particles = [];
    this.shootingStars = [];
    this.galaxyCore = null;
    this.buildParticles();
  }

  // helper: cor de tint do preset (ou fallback)
  tintStr(fallback) {
    const t = this.preset && this.preset.tint;
    return t ? t.join(',') : fallback;
  }

  startLoop() {
    if (this._running) return;
    this._running = true;
    this.raf = requestAnimationFrame(this.loop);
  }

  stopLoop() {
    this._running = false;
    if (this.raf) { cancelAnimationFrame(this.raf); this.raf = null; }
    try { this.ctx.clearRect(0, 0, this.w, this.h); } catch (e) {}
  }

  buildParticles() {
    const { w, h } = this;
    const P = this.particles;
    this.galaxyCore = null; // invalida cache ao reconstruir partículas
    const pr = this.preset || {};
    const cm = pr.countMul || 1;      // multiplicador de partículas
    const sm = pr.speedMul || 1;      // multiplicador de velocidade
    const hb = pr.hueBase;            // base de matiz (hue)

    switch (this.engine) {
      case 'dark':
        for (let i = 0; i < Math.round(90 * cm); i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.3,
                   a: Math.random() * 0.5 + 0.15, tw: Math.random() * 0.02 + 0.005, phase: Math.random() * Math.PI * 2 });
        }
        break;

      case 'snow':
        for (let i = 0; i < Math.round(160 * cm); i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 3 + 1,
                   vy: (Math.random() * 0.8 + 0.3) * sm, vx: 0,
                   drift: Math.random() * 0.6 + 0.2, phase: Math.random() * Math.PI * 2,
                   a: Math.random() * 0.6 + 0.3 });
        }
        break;

      case 'space': {
        // galáxia: partículas orbitando centro
        const cx = w * 0.72, cy = h * 0.3;
        for (let i = 0; i < Math.round(260 * cm); i++) {
          const arm = Math.floor(Math.random() * 3);
          const dist = Math.pow(Math.random(), 0.6) * Math.min(w, h) * 0.34 + 8;
          const angle = dist * 0.012 + arm * (Math.PI * 2 / 3) + (Math.random() - 0.5) * 0.5;
          P.push({ cx, cy, dist, angle, speed: 0.0016 + Math.random() * 0.0012,
                   r: Math.random() * 1.6 + 0.4,
                   hue: (hb !== undefined ? hb : 250) + Math.random() * 60,
                   a: Math.random() * 0.7 + 0.25 });
        }
        // estrelas fixas de fundo
        for (let i = 0; i < 120; i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.1 + 0.2,
                   a: Math.random() * 0.6 + 0.1, tw: Math.random() * 0.03 + 0.005, phase: Math.random() * 6.28, fixed: true });
        }
        break;
      }

      case 'hacker': {
        const cols = Math.floor(w / 16);
        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF<>/{}[]()+=-*&#$%';
        for (let i = 0; i < cols; i++) {
          P.push({ x: i * 16 + 4, y: Math.random() * h, speed: Math.random() * 3 + 1.5,
                   chars, len: Math.floor(Math.random() * 18 + 8),
                   trail: Array.from({ length: 22 }, () => chars[Math.floor(Math.random() * chars.length)]) });
        }
        break;
      }

      case 'blackhole': {
        const cx = w * 0.5, cy = h * 0.45;
        for (let i = 0; i < 340; i++) {
          const dist = Math.random() * Math.min(w, h) * 0.55 + 40;
          P.push({ cx, cy, dist, angle: Math.random() * Math.PI * 2,
                   speed: (0.004 + Math.random() * 0.004) * (200 / (dist + 60)),
                   shrink: 0.02 + Math.random() * 0.05,
                   r: Math.random() * 1.8 + 0.5,
                   hue: 20 + Math.random() * 35,
                   a: Math.random() * 0.8 + 0.2 });
        }
        break;
      }

      case 'glass':
        for (let i = 0; i < Math.round(40 * cm); i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h,
                   r: Math.random() * 42 + 12,
                   vx: (Math.random() - 0.5) * 0.35, vy: -(Math.random() * 0.3 + 0.08),
                   a: Math.random() * 0.1 + 0.04,
                   hue: (hb !== undefined ? hb : 170) + Math.random() * 60,
                   wobble: Math.random() * 6.28, wobbleSpeed: Math.random() * 0.02 + 0.005 });
        }
        break;

      case 'ios':
        // blobs vibrantes estilo iOS 26 (gradientes fluidos)
        for (let i = 0; i < 7; i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h,
                   r: Math.random() * 180 + 120,
                   vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
                   hue: [210, 265, 320, 190, 285, 240, 300][i],
                   a: 0.16 + Math.random() * 0.1,
                   pulse: Math.random() * 6.28, pulseSpeed: 0.008 + Math.random() * 0.008 });
        }
        break;

      case 'aurora':
        // cortinas de luz ondulantes
        for (let i = 0; i < 5; i++) {
          P.push({ x: 0, y: h * (0.15 + i * 0.14),
                   amp: 30 + Math.random() * 50, freq: 0.004 + Math.random() * 0.003,
                   speed: 0.01 + Math.random() * 0.012, phase: Math.random() * 6.28,
                   hue: (hb !== undefined ? hb : 140) + i * 35, a: 0.1 + Math.random() * 0.08,
                   thickness: 60 + Math.random() * 80 });
        }
        // estrelas fixas
        for (let i = 0; i < 100; i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h * 0.7, r: Math.random() * 1.2 + 0.2,
                   a: Math.random() * 0.6 + 0.1, tw: Math.random() * 0.03 + 0.005, phase: Math.random() * 6.28, fixed: true });
        }
        break;

      case 'cyberpunk': {
        // grid em perspectiva + chuva digital rosa/ciano
        const cols = Math.floor(w / 18);
        const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789';
        for (let i = 0; i < cols; i++) {
          P.push({ x: i * 18 + 4, y: Math.random() * h, speed: Math.random() * 2.5 + 1,
                   chars, len: Math.floor(Math.random() * 14 + 6),
                   pink: Math.random() < 0.35,
                   trail: Array.from({ length: 18 }, () => chars[Math.floor(Math.random() * chars.length)]) });
        }
        break;
      }

      case 'ocean':
        // bolhas subindo + raios de luz
        for (let i = 0; i < Math.round(70 * cm); i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h,
                   r: Math.random() * 5 + 1.5, vy: -(Math.random() * 0.7 + 0.2),
                   drift: Math.random() * 0.5 + 0.1, phase: Math.random() * 6.28,
                   a: Math.random() * 0.35 + 0.1 });
        }
        for (let i = 0; i < 4; i++) {
          P.push({ x: w * (0.15 + i * 0.25), angle: -0.3 + Math.random() * 0.2,
                   width: 40 + Math.random() * 60, a: 0.03 + Math.random() * 0.03,
                   sway: Math.random() * 6.28, ray: true });
        }
        break;

      case 'rain':
        // gotas caindo rápido + ondulações
        for (let i = 0; i < Math.round(220 * cm); i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h,
                   len: Math.random() * 14 + 6, vy: (Math.random() * 9 + 7) * sm,
                   a: Math.random() * 0.3 + 0.1 });
        }
        break;

      case 'fire':
        // brasas subindo
        for (let i = 0; i < Math.round(130 * cm); i++) {
          P.push({ x: Math.random() * w, y: h + Math.random() * h,
                   r: Math.random() * 2.6 + 0.8, vy: -(Math.random() * 1.6 + 0.5) * sm,
                   vx: (Math.random() - 0.5) * 0.6,
                   hue: (hb !== undefined ? hb : 15) + Math.random() * 25, life: Math.random(),
                   flicker: Math.random() * 6.28 });
        }
        break;

      case 'forest':
        // folhas caídas girando + vaga-lumes
        for (let i = 0; i < Math.round(45 * cm); i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h,
                   r: Math.random() * 5 + 3, vy: Math.random() * 0.7 + 0.25,
                   rot: Math.random() * 6.28, rotSpeed: (Math.random() - 0.5) * 0.04,
                   drift: Math.random() * 0.8 + 0.2, phase: Math.random() * 6.28,
                   hue: (hb !== undefined ? hb : 25) + Math.random() * 30, a: Math.random() * 0.5 + 0.3 });
        }
        for (let i = 0; i < 25; i++) {
          P.push({ x: Math.random() * w, y: Math.random() * h,
                   r: Math.random() * 2 + 1, vx: (Math.random() - 0.5) * 0.4,
                   vy: (Math.random() - 0.5) * 0.3, glow: Math.random() * 6.28,
                   glowSpeed: 0.02 + Math.random() * 0.03, firefly: true });
        }
        break;
    }
  }

  loop() {
    if (!this._running) return;
    const { ctx, w, h } = this;
    ctx.clearRect(0, 0, w, h);
    this.t++;

    switch (this.engine) {
      case 'dark': this.drawStars(); break;
      case 'snow': this.drawSnow(); break;
      case 'space': this.drawSpace(); break;
      case 'hacker': this.drawHacker(); break;
      case 'blackhole': this.drawBlackHole(); break;
      case 'glass': this.drawGlass(); break;
      case 'ios': this.drawIos(); break;
      case 'aurora': this.drawAurora(); break;
      case 'cyberpunk': this.drawCyberpunk(); break;
      case 'ocean': this.drawOcean(); break;
      case 'rain': this.drawRain(); break;
      case 'fire': this.drawFire(); break;
      case 'forest': this.drawForest(); break;
    }

    this.raf = requestAnimationFrame(this.loop);
  }

  drawStars() {
    const { ctx } = this;
    for (const p of this.particles) {
      const alpha = p.a + Math.sin(this.t * p.tw + p.phase) * 0.15;
      ctx.fillStyle = `rgba(200,210,255,${Math.max(0, alpha)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();
    }
  }

  drawSnow() {
    const { ctx, w, h } = this;
    for (const p of this.particles) {
      p.phase += 0.01;
      p.x += Math.sin(p.phase) * p.drift + 0.15;
      p.y += p.vy;
      if (p.y > h + 5) { p.y = -5; p.x = Math.random() * w; }
      if (p.x > w + 5) p.x = -5;
      ctx.fillStyle = `rgba(${this.tintStr('235,245,255')},${p.a})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();
    }
  }

  drawSpace() {
    const { ctx } = this;
    // estrelas fixas piscando
    for (const p of this.particles) {
      if (!p.fixed) continue;
      const alpha = p.a + Math.sin(this.t * p.tw + p.phase) * 0.2;
      ctx.fillStyle = `rgba(230,225,255,${Math.max(0, alpha)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();
    }
    // galáxia
    for (const p of this.particles) {
      if (p.fixed) continue;
      p.angle += p.speed;
      const x = p.cx + Math.cos(p.angle) * p.dist;
      const y = p.cy + Math.sin(p.angle) * p.dist * 0.42;
      ctx.fillStyle = `hsla(${p.hue}, 85%, 72%, ${p.a})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, 6.28);
      ctx.fill();
    }
    // núcleo brilhante (cacheia o centro uma única vez por frame)
    const core = this.galaxyCore || (this.galaxyCore = this.particles.find(p => !p.fixed));
    if (core) {
      const g = ctx.createRadialGradient(core.cx, core.cy, 0, core.cx, core.cy, 60);
      g.addColorStop(0, 'rgba(255,240,255,0.5)');
      g.addColorStop(1, 'rgba(255,240,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(core.cx, core.cy, 60, 0, 6.28);
      ctx.fill();
    }

    // estrelas cadentes
    if (Math.random() < 0.012 && this.shootingStars.length < 3) {
      this.shootingStars.push({
        x: Math.random() * this.w * 0.8, y: Math.random() * this.h * 0.3,
        vx: 7 + Math.random() * 5, vy: 3 + Math.random() * 2.5,
        life: 1
      });
    }
    for (let i = this.shootingStars.length - 1; i >= 0; i--) {
      const s = this.shootingStars[i];
      s.x += s.vx; s.y += s.vy; s.life -= 0.014;
      if (s.life <= 0) { this.shootingStars.splice(i, 1); continue; }
      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
      grad.addColorStop(0, `rgba(255,255,255,${s.life})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9);
      ctx.stroke();
    }
  }

  drawHacker() {
    const { ctx, h } = this;
    ctx.font = '14px Cascadia Code, Consolas, monospace';
    for (const p of this.particles) {
      p.y += p.speed;
      if (p.y > h + p.len * 16) { p.y = -p.len * 16; p.x = Math.floor(Math.random() * (this.w / 16)) * 16 + 4; }
      for (let j = 0; j < p.trail.length; j++) {
        const y = p.y - j * 16;
        if (y < -16 || y > h + 16) continue;
        const alpha = (1 - j / p.trail.length) * 0.85;
        if (j === 0) {
          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          p.trail[j] = p.chars[Math.floor(Math.random() * p.chars.length)];
        } else {
          ctx.fillStyle = `rgba(${this.tintStr('34,255,102')},${alpha * 0.7})`;
        }
        ctx.fillText(p.trail[j], p.x, y);
        if (Math.random() < 0.02) p.trail[j] = p.chars[Math.floor(Math.random() * p.chars.length)];
      }
    }
  }

  drawBlackHole() {
    const { ctx, w, h } = this;
    const cx = w * 0.5, cy = h * 0.45;
    const R = 26; // raio do horizonte de eventos

    // halo ambiente do disco de acreção
    const g = ctx.createRadialGradient(cx, cy, R + 8, cx, cy, 230);
    g.addColorStop(0, 'rgba(255,150,50,0.16)');
    g.addColorStop(0.4, 'rgba(255,100,30,0.07)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 230, 0, 6.28);
    ctx.fill();

    // arco de lensagem gravitacional (luz dobrada por cima do buraco)
    ctx.strokeStyle = 'rgba(255,190,120,0.22)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 2.6, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,215,155,0.12)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 3.3, Math.PI * 1.2, Math.PI * 1.8);
    ctx.stroke();

    // partículas orbitando e caindo (com beaming Doppler: lado que se
    // aproxima do observador brilha mais — assimetria do disco)
    for (const p of this.particles) {
      p.angle += p.speed;
      p.dist -= p.shrink;
      if (p.dist < 26) {
        p.dist = Math.min(w, h) * 0.55 + Math.random() * 60;
        p.angle = Math.random() * 6.28;
      }
      const x = cx + Math.cos(p.angle) * p.dist;
      const y = cy + Math.sin(p.angle) * p.dist * 0.38;
      const heat = 1 - p.dist / (Math.min(w, h) * 0.55);
      const doppler = 0.5 + 0.5 * Math.cos(p.angle); // 1 = lado brilhante
      ctx.fillStyle = `hsla(${p.hue + heat * 25}, 95%, ${52 + heat * 26 + doppler * 8}%, ${Math.min(1, p.a * (0.45 + doppler * 0.75))})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r * (1 + heat * 0.6), 0, 6.28);
      ctx.fill();
    }

    // horizonte de eventos (o vazio absoluto)
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 6.28);
    ctx.fill();

    // anel de fótons (luz orbitando a 1.32R — o anel fino brilhante)
    ctx.save();
    ctx.shadowColor = 'rgba(255,180,90,0.9)';
    ctx.shadowBlur = 14;
    ctx.strokeStyle = 'rgba(255,216,152,0.92)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.32, 0, 6.28);
    ctx.stroke();
    ctx.restore();

    // sombra interna (profundidade entre horizonte e anel)
    ctx.strokeStyle = 'rgba(0,0,0,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.1, 0, 6.28);
    ctx.stroke();
  }

  drawGlass() {
    const { ctx, w, h } = this;
    for (const p of this.particles) {
      p.wobble += p.wobbleSpeed;
      p.x += p.vx + Math.sin(p.wobble) * 0.25;
      p.y += p.vy;
      if (p.y < -p.r * 2) { p.y = h + p.r; p.x = Math.random() * w; }
      if (p.x < -p.r * 2) p.x = w + p.r;
      if (p.x > w + p.r * 2) p.x = -p.r;

      const grad = ctx.createRadialGradient(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.1, p.x, p.y, p.r);
      grad.addColorStop(0, `hsla(${p.hue}, 70%, 80%, ${p.a * 1.6})`);
      grad.addColorStop(0.75, `hsla(${p.hue}, 60%, 65%, ${p.a * 0.5})`);
      grad.addColorStop(1, `hsla(${p.hue}, 60%, 60%, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();

      // brilho superior
      ctx.fillStyle = `rgba(255,255,255,${p.a * 1.2})`;
      ctx.beginPath();
      ctx.ellipse(p.x - p.r * 0.32, p.y - p.r * 0.38, p.r * 0.22, p.r * 0.13, -0.6, 0, 6.28);
      ctx.fill();
    }
  }

  // iOS Glass: blobs vibrantes fluidos (estilo iOS 26 / Liquid Glass)
  drawIos() {
    const { ctx, w, h } = this;
    for (const p of this.particles) {
      p.x += p.vx; p.y += p.vy;
      p.pulse += p.pulseSpeed;
      // quica nas bordas mantendo o blob dentro da tela
      if (p.x < -p.r) p.x = w + p.r;
      if (p.x > w + p.r) p.x = -p.r;
      if (p.y < -p.r) p.y = h + p.r;
      if (p.y > h + p.r) p.y = -p.r;
      const rr = p.r * (1 + Math.sin(p.pulse) * 0.12);
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr);
      grad.addColorStop(0, `hsla(${p.hue}, 90%, 65%, ${p.a})`);
      grad.addColorStop(0.6, `hsla(${p.hue + 20}, 85%, 55%, ${p.a * 0.5})`);
      grad.addColorStop(1, `hsla(${p.hue}, 80%, 50%, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rr, 0, 6.28);
      ctx.fill();
    }
  }

  // Aurora: cortinas de luz do norte ondulantes
  drawAurora() {
    const { ctx, w, h } = this;
    // estrelas de fundo
    for (const p of this.particles) {
      if (!p.fixed) continue;
      const alpha = p.a + Math.sin(this.t * p.tw + p.phase) * 0.2;
      ctx.fillStyle = `rgba(220,235,255,${Math.max(0, alpha)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.fill();
    }
    // cortinas
    for (const p of this.particles) {
      if (p.fixed) continue;
      p.phase += p.speed;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const y = p.y + Math.sin(x * p.freq + p.phase) * p.amp
                + Math.sin(x * p.freq * 0.5 + p.phase * 1.3) * p.amp * 0.5;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      // fecha a cortina voltando
      for (let x = w; x >= 0; x -= 8) {
        const y = p.y + p.thickness + Math.sin(x * p.freq + p.phase) * p.amp
                + Math.sin(x * p.freq * 0.5 + p.phase * 1.3) * p.amp * 0.5;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, p.y - p.amp, 0, p.y + p.thickness + p.amp);
      grad.addColorStop(0, `hsla(${p.hue}, 90%, 60%, 0)`);
      grad.addColorStop(0.4, `hsla(${p.hue}, 90%, 60%, ${p.a})`);
      grad.addColorStop(0.7, `hsla(${p.hue + 40}, 90%, 55%, ${p.a * 0.7})`);
      grad.addColorStop(1, `hsla(${p.hue + 60}, 90%, 50%, 0)`);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  // Cyberpunk: chuva digital neon (rosa + ciano) sobre grid
  drawCyberpunk() {
    const { ctx, w, h } = this;
    const tRGB = this.preset && this.preset.tint;
    // grid horizontal sutil
    ctx.strokeStyle = tRGB ? `rgba(${tRGB.join(',')},0.05)` : 'rgba(255,0,128,0.05)';
    ctx.lineWidth = 1;
    for (let y = 0; y < h; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.font = '14px Cascadia Code, Consolas, monospace';
    for (const p of this.particles) {
      p.y += p.speed;
      if (p.y > h + p.len * 16) { p.y = -p.len * 16; }
      const neon = p.pink ? '330, 100%, 65%' : '180, 100%, 60%';
      for (let j = 0; j < p.trail.length; j++) {
        const y = p.y - j * 16;
        if (y < -16 || y > h + 16) continue;
        const alpha = (1 - j / p.trail.length) * 0.8;
        if (j === 0) {
          ctx.fillStyle = `rgba(255,255,255,${alpha})`;
          p.trail[j] = p.chars[Math.floor(Math.random() * p.chars.length)];
        } else if (tRGB) {
          ctx.fillStyle = `rgba(${tRGB.join(',')}, ${alpha * 0.75})`;
        } else {
          ctx.fillStyle = `hsla(${neon}, ${alpha * 0.75})`;
        }
        ctx.fillText(p.trail[j], p.x, y);
        if (Math.random() < 0.03) p.trail[j] = p.chars[Math.floor(Math.random() * p.chars.length)];
      }
    }
  }

  // Oceano: bolhas subindo + raios de luz
  drawOcean() {
    const { ctx, w, h } = this;
    // raios de luz (desenhados primeiro, atrás)
    for (const p of this.particles) {
      if (!p.ray) continue;
      p.sway += 0.003;
      const sway = Math.sin(p.sway) * 30;
      ctx.save();
      ctx.globalAlpha = p.a;
      const grad = ctx.createLinearGradient(p.x, 0, p.x + sway, h);
      grad.addColorStop(0, 'rgba(120,220,255,0.5)');
      grad.addColorStop(1, 'rgba(120,220,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(p.x - p.width / 2, 0);
      ctx.lineTo(p.x + p.width / 2, 0);
      ctx.lineTo(p.x + sway + p.width, h);
      ctx.lineTo(p.x + sway - p.width, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    // bolhas
    for (const p of this.particles) {
      if (p.ray) continue;
      p.phase += 0.02;
      p.x += Math.sin(p.phase) * p.drift;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      ctx.strokeStyle = `rgba(${this.tintStr('160,225,255')},${p.a})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, 6.28);
      ctx.stroke();
      // brilho da bolha
      ctx.fillStyle = `rgba(200,240,255,${p.a * 0.5})`;
      ctx.beginPath();
      ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.25, 0, 6.28);
      ctx.fill();
    }
  }

  // Chuva: gotas rápidas + ondulações no "chão"
  drawRain() {
    const { ctx, w, h } = this;
    const tint = this.tintStr('170,200,230');
    ctx.strokeStyle = `rgba(${tint},0.5)`;
    ctx.lineWidth = 1.2;
    for (const p of this.particles) {
      p.y += p.vy;
      p.x += 1.2; // vento
      if (p.y > h) { p.y = -20; p.x = Math.random() * w - 40; }
      if (p.x > w + 20) p.x = -20;
      ctx.strokeStyle = `rgba(${tint},${p.a})`;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 1.2 * 2, p.y - p.len);
      ctx.stroke();
    }
  }

  // Fogo: brasas subindo com flicker
  drawFire() {
    const { ctx, w, h } = this;
    for (const p of this.particles) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(this.t * 0.05 + p.flicker) * 0.4;
      p.flicker += 0.1;
      p.life -= 0.004;
      if (p.y < -10 || p.life <= 0) {
        p.y = h + 10; p.x = Math.random() * w; p.life = 0.6 + Math.random() * 0.4;
      }
      const alpha = p.life * 0.8 * (0.7 + Math.sin(p.flicker) * 0.3);
      ctx.fillStyle = `hsla(${p.hue}, 100%, ${50 + p.life * 20}%, ${alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.6 + p.life * 0.6), 0, 6.28);
      ctx.fill();
    }
    // brilho quente na base
    const grad = ctx.createLinearGradient(0, h, 0, h * 0.6);
    grad.addColorStop(0, 'rgba(255,80,20,0.08)');
    grad.addColorStop(1, 'rgba(255,80,20,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);
  }

  // Floresta: folhas girando + vaga-lumes pulsando
  drawForest() {
    const { ctx, w, h } = this;
    for (const p of this.particles) {
      if (p.firefly) {
        // vaga-lume: flutua e pulsa
        p.x += p.vx; p.y += p.vy;
        p.glow += p.glowSpeed;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const glowAlpha = (Math.sin(p.glow) * 0.5 + 0.5) * 0.9;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
        grad.addColorStop(0, `rgba(180,255,120,${glowAlpha})`);
        grad.addColorStop(1, 'rgba(180,255,120,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 5, 0, 6.28);
        ctx.fill();
        ctx.fillStyle = `rgba(220,255,180,${glowAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.8, 0, 6.28);
        ctx.fill();
        continue;
      }
      // folha
      p.phase += 0.015;
      p.rot += p.rotSpeed;
      p.y += p.vy;
      p.x += Math.sin(p.phase) * p.drift;
      if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = `hsla(${p.hue}, 70%, 45%, ${p.a})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.5, 0, 0, 6.28);
      ctx.fill();
      // nervura da folha
      ctx.strokeStyle = `hsla(${p.hue}, 60%, 35%, ${p.a})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-p.r, 0);
      ctx.lineTo(p.r, 0);
      ctx.stroke();
      ctx.restore();
    }
  }
}