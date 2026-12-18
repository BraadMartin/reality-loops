/* ============================================================================
   THE PREDICTIVE BRAIN — 8 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   ============================================================================ */

window.PREDICTIVE_BRAIN_DIAGRAMS = (() => {
  function drawGrid(ctx, w, h) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#02060f';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  function drawLabel(ctx, text, x, y, color = '#bae6fd', align = 'left') {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = '600 10.5px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function liveState() {
    return window.PREDICTIVE_BRAIN_STATE || {
      mode: 'match',
      precision: 0.72,
      error: 0.12,
      belief: 'red apple',
      world: 'red apple'
    };
  }

  function drawApple(ctx, x, y, r, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.92, r, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + 4, y - r - 8, x + 8, y - r - 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawModel(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    const nodes = [
      { x: 192, y: 28, label: 'PFC  prior', c: '#a78bfa' },
      { x: 118, y: 72, label: 'IT  object', c: '#c084fc' },
      { x: 266, y: 72, label: 'context', c: '#818cf8' },
      { x: 78, y: 122, label: 'V1 edges', c: '#38bdf8' },
      { x: 192, y: 122, label: 'color', c: '#2dd4bf' },
      { x: 306, y: 122, label: 'pose', c: '#fbbf24' }
    ];
    const links = [
      [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [1, 5]
    ];
    ctx.lineWidth = 1.4;
    links.forEach(([a, b], i) => {
      const pulse = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.4 + i));
      ctx.strokeStyle = `rgba(167, 139, 250, ${pulse})`;
      ctx.beginPath();
      ctx.moveTo(nodes[a].x, nodes[a].y);
      ctx.lineTo(nodes[b].x, nodes[b].y);
      ctx.stroke();
    });
    nodes.forEach((n, i) => {
      const glow = 5.5 + Math.sin(t * 3 + i) * 1.2;
      ctx.fillStyle = n.c;
      ctx.beginPath();
      ctx.arc(n.x, n.y, glow, 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, n.label, n.x, n.y + 18, '#dbeafe', 'center');
    });
    drawLabel(ctx, 'HIDDEN CAUSES', 12, 16, '#a78bfa');
  }

  function drawPredict(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    const s = liveState();
    drawLabel(ctx, 'DESCENDING FORECAST', 12, 16, '#c084fc');
    const layers = ['PFC', 'IT', 'V4', 'V1'];
    layers.forEach((name, i) => {
      const y = 36 + i * 28;
      ctx.fillStyle = 'rgba(192, 132, 252, 0.12)';
      ctx.fillRect(18, y, 150, 20);
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)';
      ctx.strokeRect(18, y, 150, 20);
      drawLabel(ctx, name, 26, y + 14, '#e9d5ff');
      const waveX = 40 + ((t * 70 + i * 18) % 110);
      ctx.fillStyle = '#c084fc';
      ctx.beginPath();
      ctx.arc(waveX, y + 10, 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
    drawApple(ctx, 268, 86, 28, '#a78bfa', 0.35 + 0.2 * Math.sin(t * 2));
    drawLabel(ctx, `predict: ${s.belief}`, 268, 132, '#e9d5ff', 'center');
    drawLabel(ctx, 'ghost image waiting in V1', 268, 146, '#93adc9', 'center');
  }

  function drawSenses(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    drawLabel(ctx, 'PHOTON → 11-CIS RETINAL', 12, 16, '#38bdf8');
    for (let i = 0; i < 7; i++) {
      const x = 24 + ((t * 90 + i * 28) % 150);
      const y = 48 + (i % 3) * 18;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 16, y + 4);
      ctx.stroke();
    }
    const twist = Math.sin(t * 3.2) * 0.55;
    ctx.save();
    ctx.translate(230, 78);
    ctx.rotate(twist);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-28, 8);
    ctx.quadraticCurveTo(-8, -18, 10, 4);
    ctx.quadraticCurveTo(22, 18, 32, -6);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(-28, 8, 5, 0, Math.PI * 2);
    ctx.arc(32, -6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawLabel(ctx, 'chromophore twist', 230, 128, '#bae6fd', 'center');
    drawLabel(ctx, 'opsin cascade → spike', 230, 144, '#93adc9', 'center');
  }

  function drawEvidence(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    drawLabel(ctx, 'ASCENDING FEATURE LADDER', 12, 16, '#2dd4bf');
    const cols = [
      { x: 48, label: 'LGN' },
      { x: 128, label: 'V1' },
      { x: 208, label: 'V4' },
      { x: 288, label: 'IT' }
    ];
    cols.forEach((c, i) => {
      ctx.fillStyle = 'rgba(45, 212, 191, 0.12)';
      ctx.fillRect(c.x - 28, 36, 56, 92);
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.5)';
      ctx.strokeRect(c.x - 28, 36, 56, 92);
      for (let k = 0; k < 5; k++) {
        const yy = 48 + k * 16;
        const on = Math.sin(t * 4 + i + k) > -0.15;
        ctx.fillStyle = on ? '#2dd4bf' : 'rgba(45, 212, 191, 0.18)';
        ctx.fillRect(c.x - 18, yy, 36, 8);
      }
      drawLabel(ctx, c.label, c.x, 146, '#99f6e4', 'center');
      if (i < cols.length - 1) {
        const px = c.x + 28 + ((t * 50) % 52);
        ctx.fillStyle = '#5eead4';
        ctx.beginPath();
        ctx.arc(px, 82, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  function drawError(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    const s = liveState();
    drawLabel(ctx, 'SENSE  −  PREDICTION', 12, 16, '#fbbf24');
    drawApple(ctx, 70, 82, 26, s.mode === 'surprise' ? '#fb923c' : '#ef4444', 0.95);
    drawLabel(ctx, 'sense', 70, 128, '#fecaca', 'center');
    drawLabel(ctx, '−', 128, 88, '#f8fafc', 'center');
    drawApple(ctx, 186, 82, 26, '#a78bfa', 0.55);
    drawLabel(ctx, 'predict', 186, 128, '#e9d5ff', 'center');
    drawLabel(ctx, '=', 244, 88, '#f8fafc', 'center');
    const mag = Math.max(0.08, s.error);
    ctx.fillStyle = `rgba(251, 191, 36, ${0.25 + mag * 0.7})`;
    ctx.beginPath();
    ctx.arc(312, 82, 18 + mag * 16 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, `ε ${mag.toFixed(2)}`, 312, 128, '#fde68a', 'center');
    drawLabel(ctx, mag > 0.45 ? 'LARGE RESIDUAL' : 'SMALL RESIDUAL', 192, 148, '#fbbf24', 'center');
  }

  function drawPrecision(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    const s = liveState();
    drawLabel(ctx, 'GAIN ON PREDICTION ERROR', 12, 16, '#fb7185');
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.beginPath();
    ctx.moveTo(36, 128);
    ctx.lineTo(350, 128);
    ctx.moveTo(36, 128);
    ctx.lineTo(36, 32);
    ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = 36 + i * 7.6;
      const p = i / 40;
      const y = 128 - Math.pow(p, 1.15) * (40 + s.precision * 70);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = '#a78bfa';
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const x = 36 + i * 7.6;
      const p = i / 40;
      const y = 128 - Math.pow(1 - p, 1.15) * (40 + (1 - s.precision) * 70);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    const marker = 36 + s.precision * 304;
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(marker, 128, 4.5 + Math.sin(t * 4) * 0.8, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'sense gain', 48, 44, '#7dd3fc');
    drawLabel(ctx, 'prior gain', 250, 44, '#ddd6fe');
    drawLabel(ctx, `precision ${s.precision.toFixed(2)}`, 192, 148, '#fecdd3', 'center');
  }

  function drawUpdate(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    const s = liveState();
    drawLabel(ctx, 'PRIOR  ×  LIKELIHOOD  →  POSTERIOR', 12, 16, '#34d399');
    function bell(cx, color, width, height, label) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = -30; i <= 30; i++) {
        const x = cx + i * (width / 30);
        const y = 118 - Math.exp(-(i * i) / 180) * height;
        if (i === -30) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      drawLabel(ctx, label, cx, 140, color, 'center');
    }
    const surprise = s.mode === 'surprise';
    bell(78, '#a78bfa', 70, 62, 'prior');
    bell(192, '#38bdf8', 70, surprise ? 70 : 48, 'likelihood');
    const postShift = surprise ? 10 * Math.min(1, (t % 4) / 2) : 0;
    bell(306 + postShift, '#34d399', 70, 66, 'posterior');
    drawLabel(ctx, s.belief, 192, 32, '#ecfdf5', 'center');
  }

  function drawAct(ctx, t, w, h) {
    drawGrid(ctx, w, h);
    const s = liveState();
    drawLabel(ctx, 'NEXT FORECAST + SACCADE', 12, 16, '#38bdf8');
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.beginPath();
    ctx.ellipse(192, 86, 120, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
    const ang = t * 1.4;
    const px = 192 + Math.cos(ang) * 120;
    const py = 86 + Math.sin(ang) * 42;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    drawApple(ctx, 300, 86, 18, s.mode === 'surprise' ? '#fb923c' : '#ef4444', 0.9);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(78, 86);
    ctx.lineTo(118 + Math.sin(t * 2) * 6, 78);
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(70, 86, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(74, 86, 4, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'eye', 70, 112, '#cbd5e1', 'center');
    drawLabel(ctx, 'loop closes', 192, 146, '#7dd3fc', 'center');
  }

  const DRAWERS = {
    1: drawModel,
    2: drawPredict,
    3: drawSenses,
    4: drawEvidence,
    5: drawError,
    6: drawPrecision,
    7: drawUpdate,
    8: drawAct
  };

  function draw(ctx, stepId, simTime, w, h) {
    const fn = DRAWERS[stepId] || drawModel;
    fn(ctx, simTime, w, h);
  }

  return { draw };
})();
