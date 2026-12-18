/* ============================================================================
   MOLECULAR CLOCK — 10 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   2D canvas views from E-box chemistry to SCN entrainment
   ============================================================================ */

window.MOLECULAR_CLOCK_DIAGRAMS = (() => {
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

  function drawLabel(ctx, text, x, y, color) {
    ctx.fillStyle = color || '#93adc9';
    ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(text, x, y);
  }

  function protein(ctx, x, y, r, fill, stroke, label) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    if (label) {
      ctx.fillStyle = '#041018';
      ctx.font = 'bold 9px ui-sans-serif, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + 3);
      ctx.textAlign = 'left';
    }
  }

  function dnaHelix(ctx, x0, x1, y, t, colorA, colorB) {
    ctx.lineWidth = 1.6;
    for (let strand = 0; strand < 2; strand++) {
      ctx.beginPath();
      ctx.strokeStyle = strand ? colorB : colorA;
      for (let x = x0; x <= x1; x += 3) {
        const yy = y + Math.sin((x - x0) * 0.09 + t * 1.6 + strand * Math.PI) * 10;
        if (x === x0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  }

  function draw1(ctx, w, h, t) {
    dnaHelix(ctx, 24, w - 24, h * 0.62, t, '#38bdf8', '#2dd4bf');
    const bob = Math.sin(t * 2.1) * 3;
    protein(ctx, w * 0.42, h * 0.38 + bob, 16, '#fbbf24', '#fde68a', 'CLK');
    protein(ctx, w * 0.54, h * 0.38 - bob, 16, '#38bdf8', '#7dd3fc', 'BM1');
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(w * 0.48, h * 0.5);
    ctx.lineTo(w * 0.48, h * 0.62);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, 'E-BOX  CACGTG', w * 0.38, h * 0.88, '#fde68a');
    drawLabel(ctx, 'CLOCK:BMAL1 HETERODIMER', 12, 16, '#fbbf24');
  }

  function draw2(ctx, w, h, t) {
    dnaHelix(ctx, 20, w - 20, h * 0.55, t * 0.6, '#64748b', '#475569');
    const px = 40 + ((t * 38) % (w - 90));
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(px, h * 0.42, 28, 16);
    ctx.fillStyle = '#e0f2fe';
    ctx.font = '9px ui-monospace, monospace';
    ctx.fillText('Pol II', px + 2, h * 0.53);
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + 14, h * 0.42);
    for (let i = 0; i < 18; i++) {
      ctx.lineTo(px + 14 - i * 3, h * 0.28 + Math.sin(t * 4 + i * 0.5) * 4);
    }
    ctx.stroke();
    drawLabel(ctx, 'Per / Cry PRE-mRNA GROWING', 12, 16, '#38bdf8');
    drawLabel(ctx, 'TRANSCRIPTION BUBBLE', 12, h - 8, '#93adc9');
  }

  function draw3(ctx, w, h, t) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.fillRect(0, 0, w * 0.42, h);
    ctx.fillStyle = 'rgba(45, 212, 191, 0.08)';
    ctx.fillRect(w * 0.58, 0, w * 0.42, h);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(w * 0.42, 0, w * 0.16, h);
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 2;
    ctx.strokeRect(w * 0.44, h * 0.28, w * 0.12, h * 0.44);
    const p = (t * 0.35) % 1;
    const mx = w * 0.18 + p * w * 0.64;
    ctx.strokeStyle = '#5eead4';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < 22; i++) {
      const x = mx - 28 + i * 2.4;
      const y = h * 0.5 + Math.sin(i * 0.7 + t * 5) * 5;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawLabel(ctx, 'NUCLEUS', 12, 16, '#38bdf8');
    drawLabel(ctx, 'PORE', w * 0.45, 16, '#2dd4bf');
    drawLabel(ctx, 'CYTOPLASM', w * 0.64, 16, '#99f6e4');
  }

  function draw4(ctx, w, h, t) {
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, h * 0.62);
    ctx.lineTo(w - 20, h * 0.62);
    ctx.stroke();
    const rx = 50 + ((t * 42) % (w - 120));
    ctx.fillStyle = '#c4b5fd';
    ctx.beginPath();
    ctx.ellipse(rx, h * 0.5, 22, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4c1d95';
    ctx.font = '9px ui-sans-serif, sans-serif';
    ctx.fillText('80S', rx - 10, h * 0.53);
    const chain = 8 + ((t * 6) % 18);
    ctx.strokeStyle = '#f0abfc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rx + 18, h * 0.42);
    for (let i = 0; i < chain; i++) {
      ctx.lineTo(rx + 22 + i * 4, h * 0.32 + Math.sin(i * 0.8 + t * 3) * 5);
    }
    ctx.stroke();
    protein(ctx, w - 48, h * 0.32, 14, '#a78bfa', '#ddd6fe', 'PER');
    drawLabel(ctx, 'RIBOSOME TRANSLATING Per mRNA', 12, 16, '#c4b5fd');
  }

  function draw5(ctx, w, h, t) {
    protein(ctx, w * 0.38, h * 0.52, 28, '#a78bfa', '#ddd6fe', 'PER');
    const n = 5;
    for (let i = 0; i < n; i++) {
      const ang = -0.8 + i * 0.4 + Math.sin(t + i) * 0.05;
      const px = w * 0.38 + Math.cos(ang) * 40;
      const py = h * 0.52 + Math.sin(ang) * 34;
      const on = ((t * 0.7 + i * 0.18) % 1) > 0.35;
      ctx.fillStyle = on ? '#fb7185' : 'rgba(251, 113, 133, 0.25)';
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff1f2';
      ctx.font = '8px ui-monospace, monospace';
      ctx.fillText('P', px - 3, py + 3);
    }
    protein(ctx, w * 0.74, h * 0.4 + Math.sin(t * 2) * 4, 16, '#fb7185', '#fecdd3', 'CK1');
    drawLabel(ctx, 'PROGRESSIVE PER PHOSPHORYLATION', 12, 16, '#fb7185');
    drawLabel(ctx, 'CK1δ / CK1ε', w * 0.66, h - 10, '#fecdd3');
  }

  function draw6(ctx, w, h, t) {
    dnaHelix(ctx, 24, w - 24, h * 0.7, t * 0.4, '#334155', '#1e293b');
    const push = 10 + Math.sin(t * 1.6) * 6;
    protein(ctx, w * 0.34, h * 0.4, 15, '#fbbf24', '#fde68a', 'CLK');
    protein(ctx, w * 0.46, h * 0.4, 15, '#38bdf8', '#7dd3fc', 'BM1');
    protein(ctx, w * 0.62 + push * 0.2, h * 0.36, 15, '#a78bfa', '#ddd6fe', 'PER');
    protein(ctx, w * 0.74 + push * 0.2, h * 0.4, 15, '#fb7185', '#fecdd3', 'CRY');
    ctx.fillStyle = 'rgba(192, 132, 252, 0.85)';
    ctx.font = 'bold 11px ui-sans-serif, sans-serif';
    ctx.fillText('REPRESSION', w * 0.38, h * 0.22);
    drawLabel(ctx, 'PER/CRY BLOCK CLOCK/BMAL1', 12, 16, '#c084fc');
  }

  function draw7(ctx, w, h, t) {
    protein(ctx, 56, h * 0.5, 16, '#a78bfa', '#ddd6fe', 'PER');
    const tags = 4;
    for (let i = 0; i < tags; i++) {
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(78 + i * 10, h * 0.38 + Math.sin(t * 3 + i) * 2, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;
    ctx.strokeRect(w * 0.48, h * 0.28, 70, 64);
    ctx.fillStyle = '#9d174d';
    ctx.fillRect(w * 0.52, h * 0.34, 54, 52);
    const chew = (t * 0.5) % 1;
    protein(ctx, w * 0.48 - chew * 40, h * 0.5, 10, '#c084fc', '#f5d0fe', '');
    ctx.fillStyle = '#fda4af';
    for (let i = 0; i < 7; i++) {
      const px = w * 0.72 + ((t * 30 + i * 16) % 70);
      ctx.fillRect(px, h * 0.46 + (i % 3) * 8, 8, 3);
    }
    drawLabel(ctx, 'Ub', 78, h * 0.28, '#f9a8d4');
    drawLabel(ctx, '26S PROTEASOME', w * 0.48, 16, '#f472b6');
    drawLabel(ctx, 'PEPTIDES', w * 0.74, h - 10, '#fda4af');
  }

  function draw8(ctx, w, h, t) {
    const mid = h * 0.55;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.moveTo(24, mid);
    ctx.lineTo(w - 16, mid);
    ctx.stroke();
    function wave(color, phase, amp) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 24; x < w - 16; x++) {
        const y = mid - Math.sin((x / (w - 40)) * Math.PI * 2 + t * 1.2 + phase) * amp;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    wave('#38bdf8', 0, 28);
    wave('#a78bfa', -1.1, 22);
    wave('#fbbf24', 1.4, 18);
    const hx = 24 + ((t * 28) % (w - 48));
    ctx.strokeStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(hx, 22);
    ctx.lineTo(hx, h - 18);
    ctx.stroke();
    drawLabel(ctx, 'Per mRNA', 28, 16, '#38bdf8');
    drawLabel(ctx, 'PER protein', 100, 16, '#a78bfa');
    drawLabel(ctx, 'CLOCK/BMAL1', 190, 16, '#fbbf24');
    drawLabel(ctx, '~24 h', w - 52, h - 8, '#34d399');
  }

  function draw9(ctx, w, h, t) {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.ellipse(w * 0.62, h * 0.55, 70, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fde047';
    ctx.stroke();
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.55, 12, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.7 + i * 0.16) % 1;
      const x = 18 + p * (w * 0.48);
      const y = 28 + i * 16;
      ctx.fillStyle = `rgba(253, 224, 71, ${1 - p})`;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    protein(ctx, w * 0.72, h * 0.42, 10, '#facc15', '#fef08a', '');
    ctx.strokeStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(w * 0.78, h * 0.42);
    ctx.quadraticCurveTo(w * 0.9, h * 0.3, w - 16, h * 0.55);
    ctx.stroke();
    drawLabel(ctx, '480 nm PHOTONS', 12, 16, '#fde047');
    drawLabel(ctx, 'ipRGC / MELANOPSIN', w * 0.48, h - 8, '#fef08a');
  }

  function draw10(ctx, w, h, t) {
    protein(ctx, 48, h * 0.5, 16, '#fde047', '#fef08a', 'RGC');
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(66, h * 0.5);
    ctx.lineTo(w * 0.42, h * 0.5);
    ctx.stroke();
    const pulse = (t * 0.8) % 1;
    ctx.fillStyle = '#fdba74';
    ctx.beginPath();
    ctx.arc(66 + pulse * (w * 0.42 - 66), h * 0.5, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(251, 146, 60, 0.2)';
    ctx.strokeStyle = '#fb923c';
    ctx.beginPath();
    ctx.ellipse(w * 0.62, h * 0.52, 58, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let i = 0; i < 9; i++) {
      const nx = w * 0.62 + Math.cos(i * 0.7 + t) * 28;
      const ny = h * 0.52 + Math.sin(i * 0.9) * 16;
      ctx.fillStyle = i % 2 ? '#fdba74' : '#fb923c';
      ctx.beginPath();
      ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabel(ctx, 'GLUTAMATE / PACAP', 12, 16, '#fb923c');
    drawLabel(ctx, 'SCN  →  Per1/Per2 INDUCTION', w * 0.4, h - 8, '#fdba74');
  }

  const DRAW = {
    1: draw1,
    2: draw2,
    3: draw3,
    4: draw4,
    5: draw5,
    6: draw6,
    7: draw7,
    8: draw8,
    9: draw9,
    10: draw10
  };

  function draw(ctx, stepId, t, w, h) {
    drawGrid(ctx, w, h);
    const fn = DRAW[stepId] || draw1;
    fn(ctx, w, h, t);
  }

  return { draw };
})();
