/* ============================================================================
   GPS RELATIVITY — 6 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   ============================================================================ */

window.GPS_RELATIVITY_DIAGRAMS = (() => {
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

  function drawStep1Clock(ctx, t, w, h) {
    const cx = 78;
    const cy = h * 0.52;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();

    const orbit = t * 3.4;
    for (let i = 0; i < 3; i++) {
      const a = orbit + (i * Math.PI * 2) / 3;
      const ex = cx + Math.cos(a) * 22;
      const ey = cy + Math.sin(a) * 14;
      ctx.fillStyle = i === 0 ? '#fbbf24' : '#e0f2fe';
      ctx.beginPath();
      ctx.arc(ex, ey, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }

    const tick = (Math.sin(t * 10) + 1) * 0.5;
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.35 + tick * 0.6})`;
    ctx.beginPath();
    ctx.moveTo(cx + 40, cy);
    ctx.lineTo(cx + 58, cy);
    ctx.stroke();

    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 150; x < w - 16; x++) {
      const y = 46 + Math.sin((x + t * 90) * 0.18) * 10;
      if (x === 150) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const sqY = 108;
    ctx.strokeStyle = '#a78bfa';
    ctx.beginPath();
    for (let x = 150; x < w - 16; x++) {
      const bit = Math.floor((x + t * 70) / 14) % 2;
      const y = sqY + (bit ? -12 : 12);
      if (x === 150) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    drawLabel(ctx, '¹³³Cs hyperfine  9.192631770 GHz', 148, 28, '#7dd3fc');
    drawLabel(ctx, 'divided GPS timebase  10.23 MHz', 148, 86, '#5eead4');
    drawLabel(ctx, 'factory set  10.22999999543 MHz', 148, 140, '#fbbf24');
  }

  function drawStep2Signal(ctx, t, w, h) {
    const satX = 42;
    const satY = 40;
    const phoneX = w - 48;
    const phoneY = h - 36;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(satX - 10, satY - 6, 20, 12);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(phoneX - 8, phoneY - 14, 16, 26);

    const prog = (t * 0.35) % 1;
    for (let i = 0; i < 5; i++) {
      const p = (prog + i * 0.18) % 1;
      const x = satX + (phoneX - satX) * p;
      const y = satY + (phoneY - satY) * p;
      ctx.strokeStyle = `rgba(45, 212, 191, ${0.85 - p * 0.5})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 8 + p * 10, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(125, 211, 252, 0.7)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(satX, satY);
    ctx.lineTo(phoneX, phoneY);
    ctx.stroke();
    ctx.setLineDash([]);

    drawLabel(ctx, 'L1  1575.42 MHz   λ ≈ 19 cm', 70, 24, '#99f6e4');
    drawLabel(ctx, 'PRN bits slide until the code locks', 70, h - 14, '#c4b5fd');
    drawLabel(ctx, 'Δt × c  =  range', w - 16, 24, '#fde68a', 'right');
  }

  function drawStep3Phone(ctx, t, w, h) {
    const px = w * 0.52;
    const py = h * 0.58;
    const sats = [
      { x: 48, y: 36, c: '#38bdf8' },
      { x: w - 52, y: 32, c: '#2dd4bf' },
      { x: 70, y: h - 28, c: '#fbbf24' },
      { x: w - 64, y: h - 30, c: '#a78bfa' }
    ];
    sats.forEach((s, i) => {
      const r = 28 + ((t * 18 + i * 16) % 46);
      ctx.strokeStyle = s.c;
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = s.c;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.28)';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(px, py);
      ctx.stroke();
    });
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.stroke();
    drawLabel(ctx, 'solve  x, y, z, clock bias', 12, 16, '#e0f2fe');
    drawLabel(ctx, '4 satellites  →  4 unknowns', 12, h - 10, '#c4b5fd');
  }

  function drawStep4Ground(ctx, t, w, h) {
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(28, h - 38, 70, 18);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(48, h - 38);
    ctx.lineTo(63, h - 62);
    ctx.lineTo(78, h - 38);
    ctx.fill();

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(w - 78, 28, 22, 12);

    const pulse = (t * 0.5) % 1;
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.9 - pulse * 0.5})`;
    ctx.beginPath();
    ctx.arc(63, h - 62, 10 + pulse * 36, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();

    const earthT = 40 + Math.sin(t * 2.2) * 2;
    const satT = 40 + Math.sin(t * 2.2 + 0.9) * 8;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
    ctx.fillRect(118, 28, 150, 52);
    ctx.fillRect(118, 90, 150, 52);
    drawLabel(ctx, 'EARTH CLOCK', 128, 46, '#93c5fd');
    drawLabel(ctx, `${earthT.toFixed(2)} ns`, 128, 66, '#e0f2fe');
    drawLabel(ctx, 'SAT CLOCK', 128, 108, '#fbbf24');
    drawLabel(ctx, `${satT.toFixed(2)} ns`, 128, 128, '#fde68a');

    const drift = 18 + Math.sin(t * 1.4) * 10;
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(286, 54);
    ctx.lineTo(286 + drift, 54);
    ctx.stroke();
    drawLabel(ctx, 'residual', 292, 46, '#fda4af');
    drawLabel(ctx, 'maser vs orbit clock', 118, h - 12, '#cbd5e1');
  }

  function drawStep5Relativity(ctx, t, w, h) {
    const bars = [
      { label: 'SR  velocity', val: -7.2, color: '#38bdf8', max: 50 },
      { label: 'GR  gravity', val: 45.7, color: '#fbbf24', max: 50 },
      { label: 'NET  orbit', val: 38.5, color: '#fb7185', max: 50 }
    ];
    bars.forEach((b, i) => {
      const y = 28 + i * 40;
      drawLabel(ctx, b.label, 12, y + 4, '#cbd5e1');
      const mid = 168;
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath();
      ctx.moveTo(mid, y - 8);
      ctx.lineTo(mid, y + 16);
      ctx.stroke();
      const wobble = 1 + Math.sin(t * 2 + i) * 0.03;
      const width = (b.val / b.max) * 120 * wobble;
      ctx.fillStyle = b.color;
      if (width >= 0) ctx.fillRect(mid, y - 4, width, 14);
      else ctx.fillRect(mid + width, y - 4, -width, 14);
      drawLabel(ctx, `${b.val > 0 ? '+' : ''}${b.val.toFixed(1)} μs/day`, mid + 128, y + 8, b.color);
    });
    drawLabel(ctx, 'uncorrected range  ≈  11.5 km / day', 12, h - 10, '#fda4af');
  }

  function drawStep6Uplink(ctx, t, w, h) {
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(24, h - 36, 64, 16);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(w - 70, 26, 22, 12);

    const p = (t * 0.42) % 1;
    const x = 56 + (w - 126) * p;
    const y = h - 48 + (26 - (h - 48)) * p;
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(56, h - 48);
    ctx.lineTo(w - 59, 32);
    ctx.stroke();
    ctx.setLineDash([]);

    const packets = ['af0 bias', 'af1 drift', 'relativity', 'ephemeris'];
    packets.forEach((name, i) => {
      const yy = 58 + i * 22;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(108, yy - 12, 150, 18);
      ctx.strokeStyle = i === Math.floor(t * 1.4) % 4 ? '#34d399' : 'rgba(110,195,255,0.28)';
      ctx.strokeRect(108, yy - 12, 150, 18);
      drawLabel(ctx, name, 118, yy + 2, '#d1fae5');
    });
    drawLabel(ctx, 'upload  →  corrected timestamp', 12, 18, '#6ee7b7');
  }

  function draw(ctx, stepId, t, w, h) {
    drawGrid(ctx, w, h);
    switch (stepId) {
      case 1:
        drawStep1Clock(ctx, t, w, h);
        break;
      case 2:
        drawStep2Signal(ctx, t, w, h);
        break;
      case 3:
        drawStep3Phone(ctx, t, w, h);
        break;
      case 4:
        drawStep4Ground(ctx, t, w, h);
        break;
      case 5:
        drawStep5Relativity(ctx, t, w, h);
        break;
      case 6:
        drawStep6Uplink(ctx, t, w, h);
        break;
      default:
        drawStep1Clock(ctx, t, w, h);
    }
  }

  return { draw };
})();
