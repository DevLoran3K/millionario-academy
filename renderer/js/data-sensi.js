/* ============ GERADOR DE SENSI — FREE FIRE ============
   Fórmula calibrada com dados de guias/creators de 2026 (escala 0-200):
   - velocidade efetiva = DPI × sensi (constante)
   - Hz mais alto = sensi levemente menor
   - estilo (agressivo/sniper) e dedos ajustam os 6 controles
   - DPI do usuário compensa proporcionalmente
   Arquivo puro (sem DOM) para ser testável.
================================================ */

const SENSI_BASE = {
  basico:   { geral: 190, red: 185, x2: 170, x4: 155, awm: 105, olho: 150, dpiMin: 400, dpiMax: 480, res: '1600×720 (HD+)' },
  medio:    { geral: 180, red: 170, x2: 155, x4: 145, awm: 95,  olho: 130, dpiMin: 440, dpiMax: 560, res: '1600×720 ou 2400×1080' },
  topo:     { geral: 180, red: 170, x2: 155, x4: 145, awm: 95,  olho: 130, dpiMin: 560, dpiMax: 640, res: 'Nativa (se sustentar 60+ FPS)' },
  iphone:   { geral: 180, red: 170, x2: 155, x4: 145, awm: 95,  olho: 130, dpiMin: null, dpiMax: null, res: 'Nativa (sem ajuste de DPI no iOS)' },
  tablet:   { geral: 190, red: 180, x2: 160, x4: 150, awm: 100, olho: 135, dpiMin: 320, dpiMax: 400, res: '2000×1200' },
  emulator: { geral: 180, red: 170, x2: 155, x4: 145, awm: 95,  olho: 130, dpiMin: 400, dpiMax: 440, res: '1920×1080' }
};

const SENSI_HZ = { 60: 1.0, 90: 0.97, 120: 0.94 };

const SENSI_STYLE = {
  equilibrado: { geral: 0, red: 0, x2: 0, x4: 0, awm: 0, olho: 0 },
  agressivo:   { geral: 10, red: 8, x2: 5, x4: 0, awm: 0, olho: 5 },
  sniper:      { geral: -12, red: -10, x2: -5, x4: -5, awm: -15, olho: -10 }
};

const SENSI_FINGERS = {
  2: { geral: -6, red: -4, x2: 0, x4: 0, awm: 0, olho: 0, botao: '50-60%' },
  3: { geral: 0, red: 0, x2: 0, x4: 0, awm: 0, olho: 0, botao: '42-50%' },
  4: { geral: 6, red: 4, x2: 3, x4: 0, awm: 0, olho: 0, botao: '35-45%' }
};

function generateSensi(deviceId, hz, style, fingers, dpiUser) {
  const base = SENSI_BASE[deviceId] || SENSI_BASE.medio;
  const hzF = SENSI_HZ[hz] || 1.0;
  const st = SENSI_STYLE[style] || SENSI_STYLE.equilibrado;
  const fg = SENSI_FINGERS[fingers] || SENSI_FINGERS[4];

  // DPI recomendada do aparelho (se o usuário não informar, usa a média)
  let dpi = dpiUser > 0 ? dpiUser : null;
  if (!dpi && base.dpiMin) dpi = Math.round((base.dpiMin + base.dpiMax) / 2 / 20) * 20;

  // Compensação DPI: velocidade efetiva = DPI × sensi (constante)
  const dpiF = dpi ? Math.min(1.35, Math.max(0.6, 460 / dpi)) : 1.0;

  const calc = (v, add, dpiAffected, dpiWeight) => {
    let x = v * hzF + add;
    if (dpiAffected) x *= (1 + (dpiF - 1) * dpiWeight);
    return Math.round(Math.min(200, Math.max(20, x)));
  };

  return {
    geral:  calc(base.geral, st.geral + fg.geral, true, 1.0),
    red:    calc(base.red,   st.red   + fg.red,   true, 1.0),
    x2:     calc(base.x2,    st.x2    + fg.x2,    true, 0.8),
    x4:     calc(base.x4,    st.x4,               true, 0.6),
    awm:    calc(base.awm,   st.awm,              true, 0.3),
    olho:   calc(base.olho,  st.olho,             true, 0.8),
    dpi: dpi,
    dpiRange: base.dpiMin ? `${base.dpiMin}-${base.dpiMax}` : 'n/a (iOS)',
    botao: fg.botao,
    res: base.res
  };
}