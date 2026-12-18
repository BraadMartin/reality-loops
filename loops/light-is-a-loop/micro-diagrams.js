/* ============================================================================
   LIGHT IS A LOOP — 8 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   2D canvas views of charge, E, B, induction, c, spectrum, and vacuum.
   ============================================================================ */

window.LIGHT_LOOP_DIAGRAMS = (() => {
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

  function arrow(ctx, x1, y1, x2, y2, color, width = 1.6) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - ux * 7 - uy * 3.4, y2 - uy * 7 + ux * 3.4);
    ctx.lineTo(x2 - ux * 7 + uy * 3.4, y2 - uy * 7 - ux * 3.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function sine(ctx, x0, y0, w, amp, phase, color, cycles = 2) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = x0 + (i / 80) * w;
      const y = y0 + Math.sin((i / 80) * Math.PI * 2 * cycles + phase) * amp;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawStage1(ctx, w, h, t) {
    const cx = 78;
    const cy = h * 0.52;
    const osc = Math.sin(t * 3.2) * 22;
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 28);
    ctx.lineTo(cx, h - 22);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, cy - osc, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(cx, cy + osc, 8, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, '+', cx + 14, cy - osc + 4, '#7dd3fc');
    drawLabel(ctx, '−', cx + 14, cy + osc + 4, '#fda4af');
    for (let i = 0; i < 5; i++) {
      const x = 130 + i * 46;
      const a = Math.sin(t * 3.2 - i * 0.7);
      arrow(ctx, x, cy, x, cy - a * 28, `rgba(56, 189, 248, ${0.35 + Math.abs(a) * 0.6})`);
    }
    drawLabel(ctx, 'accelerating dipole', 18, 18, '#fbbf24');
    drawLabel(ctx, 'changing E leaves the source →', 150, h - 12, '#93adc9');
  }

  function drawStage2(ctx, w, h, t) {
    const y0 = h * 0.55;
    sine(ctx, 24, y0, w - 48, 34, t * 3.4, '#38bdf8', 2.2);
    const sampleX = 24 + ((t * 40) % (w - 48));
    const sampleY = y0 + Math.sin(((sampleX - 24) / (w - 48)) * Math.PI * 4.4 + t * 3.4) * 34;
    arrow(ctx, sampleX, y0, sampleX, sampleY, '#e0f2fe', 2);
    drawLabel(ctx, 'E(x, t)  vertical  ·  ∂E/∂t ≠ 0', 18, 18, '#38bdf8');
    drawLabel(ctx, 'amplitude = brightness', 18, h - 12, '#93adc9');
  }

  function drawStage3(ctx, w, h, t) {
    const cx = w * 0.38;
    const cy = h * 0.54;
    const grow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.8));
    arrow(ctx, cx, cy + 36, cx, cy - 36 * grow, '#38bdf8', 2.2);
    drawLabel(ctx, 'E rising', cx + 10, cy - 40, '#7dd3fc');
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 18 * i * grow, 12 * i * grow, 0, 0.15, Math.PI * 1.7);
      ctx.stroke();
    }
    drawLabel(ctx, 'curl B', cx + 58, cy + 8, '#c4b5fd');
    drawLabel(ctx, 'changing E  →  curling B', 18, 18, '#a78bfa');
    drawLabel(ctx, 'E × B points forward', 18, h - 12, '#93adc9');
  }

  function drawStage4(ctx, w, h, t) {
    const y0 = h * 0.55;
    sine(ctx, 24, y0, w - 48, 30, t * 3.4, '#818cf8', 2.2);
    drawLabel(ctx, 'B(x, t)  sideways  ·  in phase with E', 18, 18, '#a78bfa');
    const marks = [0.2, 0.45, 0.7];
    marks.forEach((u, i) => {
      const x = 24 + u * (w - 48);
      const y = y0 + Math.sin(u * Math.PI * 4.4 + t * 3.4) * 30;
      ctx.fillStyle = i === 1 ? '#c4b5fd' : '#818cf8';
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
    drawLabel(ctx, '∂B/∂t is largest as B crosses zero', 18, h - 12, '#93adc9');
  }

  function drawStage5(ctx, w, h, t) {
    const cx = w * 0.4;
    const cy = h * 0.54;
    const swing = Math.sin(t * 2.8);
    arrow(ctx, cx - 40, cy, cx + 40 * Math.abs(swing) + 8, cy, '#a78bfa', 2.2);
    drawLabel(ctx, 'B changing', cx - 18, cy - 14, '#c4b5fd');
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, 16 * i, 20 * i, Math.PI / 2, 0.2, Math.PI * 1.75);
      ctx.stroke();
    }
    arrow(ctx, cx, cy + 42, cx, cy - 42 * swing, '#2dd4bf', 2);
    drawLabel(ctx, 'new E', cx + 12, cy + 48, '#5eead4');
    drawLabel(ctx, 'changing B  →  curling E', 18, 18, '#2dd4bf');
    drawLabel(ctx, 'Faraday induction in empty space', 18, h - 12, '#93adc9');
  }

  function drawStage6(ctx, w, h, t) {
    const yE = h * 0.38;
    const yB = h * 0.68;
    const phase = t * 3.6;
    sine(ctx, 28, yE, w - 70, 20, phase, '#38bdf8', 2.4);
    sine(ctx, 28, yB, w - 70, 16, phase, '#a78bfa', 2.4);
    const travel = 28 + ((t * 55) % (w - 90));
    arrow(ctx, travel, h * 0.52, travel + 28, h * 0.52, '#f472b6', 2);
    drawLabel(ctx, 'E', 14, yE + 4, '#38bdf8');
    drawLabel(ctx, 'B', 14, yB + 4, '#a78bfa');
    drawLabel(ctx, 'self-sustaining  ·  v = c', 18, 18, '#f472b6');
    drawLabel(ctx, 'c = 1 / √(μ₀ ε₀)', 18, h - 12, '#93adc9');
  }

  function drawStage7(ctx, w, h, t, spectrum) {
    const spec = spectrum || { t: 0.5, wavelengthNm: 550, name: 'Green', color: '#34d399' };
    const grd = ctx.createLinearGradient(24, 0, w - 24, 0);
    grd.addColorStop(0, '#ef4444');
    grd.addColorStop(0.2, '#f59e0b');
    grd.addColorStop(0.4, '#84cc16');
    grd.addColorStop(0.55, '#22d3ee');
    grd.addColorStop(0.75, '#3b82f6');
    grd.addColorStop(1, '#a855f7');
    ctx.fillStyle = grd;
    ctx.fillRect(24, 36, w - 48, 16);
    const x = 24 + spec.t * (w - 48);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x - 1.5, 30, 3, 28);
    const cycles = 1.4 + spec.t * 2.2;
    sine(ctx, 24, h * 0.68, w - 48, 22, t * 3.2, spec.color, cycles);
    drawLabel(ctx, `${spec.name}  ·  ${spec.wavelengthNm.toFixed(0)} nm`, 18, 18, spec.color);
    drawLabel(ctx, 'higher frequency → shorter wavelength', 18, h - 12, '#93adc9');
  }

  function drawStage8(ctx, w, h, t) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(18, 40, 70, 78);
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(18, 40, 70, 78);
    drawLabel(ctx, 'source', 30, 84, '#fbbf24');
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(w - 88, 40, 70, 78);
    ctx.strokeStyle = '#2dd4bf';
    ctx.strokeRect(w - 88, 40, 70, 78);
    drawLabel(ctx, 'absorb', w - 76, 84, '#5eead4');
    sine(ctx, 96, h * 0.5, w - 192, 18, t * 3.5, '#e2e8f0', 2);
    drawLabel(ctx, 'vacuum gap — no ether, no air required', 18, 18, '#e2e8f0');
    drawLabel(ctx, 'E ↔ B continues until a charge absorbs it', 18, h - 12, '#93adc9');
  }

  function draw(ctx, stepId, simTime, w, h, spectrum) {
    drawGrid(ctx, w, h);
    if (stepId === 1) drawStage1(ctx, w, h, simTime);
    else if (stepId === 2) drawStage2(ctx, w, h, simTime);
    else if (stepId === 3) drawStage3(ctx, w, h, simTime);
    else if (stepId === 4) drawStage4(ctx, w, h, simTime);
    else if (stepId === 5) drawStage5(ctx, w, h, simTime);
    else if (stepId === 6) drawStage6(ctx, w, h, simTime);
    else if (stepId === 7) drawStage7(ctx, w, h, simTime, spectrum);
    else drawStage8(ctx, w, h, simTime);
  }

  return { draw };
})();
