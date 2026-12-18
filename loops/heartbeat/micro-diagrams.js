/* ============================================================================
   HEARTBEAT — 8 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   Ion leaks, calcium sparks, gap junctions, valves, pumps
   ============================================================================ */

window.HEARTBEAT_DIAGRAMS = (() => {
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
    ctx.fillStyle = color;
    ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(text, x, y);
  }

  function drawIon(ctx, x, y, label, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#041018';
    ctx.font = '700 8px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y + 3);
    ctx.textAlign = 'left';
  }

  function drawMembrane(ctx, x, y, w, h) {
    ctx.fillStyle = 'rgba(56, 189, 248, 0.10)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = 'rgba(251, 113, 133, 0.10)';
    ctx.fillRect(x, y + h, w, 28);
  }

  function drawStage1(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    drawMembrane(ctx, 18, 48, w - 36, 18);
    drawLabel(ctx, 'OUTSIDE  Na⁺ rich', 22, 22, '#93adc9');
    drawLabel(ctx, 'INSIDE   SA-NODE CYTOSOL', 22, h - 10, '#93adc9');

    // HCN pore
    ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.fillRect(w * 0.46, 44, 18, 26);
    ctx.fillStyle = '#04070f';
    ctx.fillRect(w * 0.46 + 6, 46, 6, 22);

    for (let i = 0; i < 5; i++) {
      const p = (t * 0.35 + i * 0.18) % 1;
      const x = w * 0.48 + Math.sin(i) * 4;
      const y = 28 + p * 52;
      drawIon(ctx, x, y, i % 2 ? 'K' : 'Na', i % 2 ? '#a78bfa' : '#38bdf8');
    }

    // Voltage ramp
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = 28 + i * 2.1;
      const y = 128 - ((t * 18 + i) % 80) * 0.42;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawLabel(ctx, 'I_f LEAK  →  Vm DRIFTS −60 → −40 mV', 22, 40, '#fbbf24');
  }

  function drawStage2(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    const fire = 0.5 + 0.5 * Math.sin(t * 4.2);
    ctx.fillStyle = `rgba(251, 113, 133, ${0.18 + fire * 0.35})`;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, 86, 78, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(w * 0.5 - 10, 48, 20, 28);
    for (let i = 0; i < 7; i++) {
      const p = (t * 0.7 + i * 0.12) % 1;
      drawIon(ctx, w * 0.5 + Math.sin(i * 1.7) * 22, 40 + p * 58, 'Ca', '#fb7185');
    }
    drawLabel(ctx, 'THRESHOLD −40 mV  ·  L-TYPE Ca²⁺ UPSTROKE', 18, 22, '#fb7185');
    drawLabel(ctx, fire > 0.72 ? 'SA NODE FIRED' : 'CHANNELS OPENING', 18, h - 10, '#fecdd3');
  }

  function drawStage3(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    const cells = [48, 118, 188, 258, 328];
    cells.forEach((x, i) => {
      const local = (t * 0.55 - i * 0.12 + 4) % 1;
      const glow = Math.max(0, 1 - Math.abs(local - 0.35) * 4);
      ctx.fillStyle = `rgba(56, 189, 248, ${0.12 + glow * 0.55})`;
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.4;
      roundRect(ctx, x - 26, 52, 52, 58, 8);
      ctx.fill();
      ctx.stroke();
      if (i < cells.length - 1) {
        ctx.fillStyle = '#2dd4bf';
        ctx.fillRect(x + 26, 76, 40, 8);
      }
    });
    drawLabel(ctx, 'ATRIAL SHEET  ·  GAP JUNCTIONS PASS CURRENT', 16, 22, '#38bdf8');
    drawLabel(ctx, 'CONDUCTION 0.5–1.0 m/s   →   P WAVE', 16, h - 10, '#93adc9');
  }

  function drawStage4(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(28, 86);
    ctx.bezierCurveTo(90, 86, 110, 86, 150, 86);
    ctx.stroke();
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(150, 86);
    ctx.lineTo(250, 86);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(250, 86);
    ctx.lineTo(356, 86);
    ctx.stroke();

    const wait = (t * 0.28) % 1;
    const x = wait < 0.55 ? 28 + wait / 0.55 * 122 : 150 + (wait - 0.55) / 0.45 * 200;
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.arc(x, 86, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(167, 139, 250, 0.18)';
    roundRect(ctx, 148, 48, 104, 76, 10);
    ctx.fill();
    drawLabel(ctx, 'ATRIA', 28, 42, '#38bdf8');
    drawLabel(ctx, 'AV NODE DELAY', 156, 42, '#a78bfa');
    drawLabel(ctx, 'HIS / VENTRICLES', 268, 42, '#f97316');
    drawLabel(ctx, 'PR INTERVAL 120–200 ms  ·  ATRIA FINISH EMPTYING', 16, h - 10, '#c4b5fd');
  }

  function drawStage5(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    const squeeze = 0.5 + 0.5 * Math.sin(t * 3.4);
    const len = 150 - squeeze * 38;
    const x0 = (w - len) / 2;
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0, 78);
    ctx.lineTo(x0 + len, 78);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const x = x0 + 10 + i * ((len - 20) / 7);
      ctx.fillStyle = '#fdba74';
      ctx.fillRect(x, 62, 6, 32);
    }
    for (let i = 0; i < 10; i++) {
      const p = (t * 0.8 + i * 0.09) % 1;
      drawIon(ctx, 40 + (i % 5) * 62, 28 + p * 18, 'Ca', '#fb7185');
    }
    drawLabel(ctx, 'Ca²⁺ SPARKS  →  TROPONIN  →  CROSS-BRIDGE PULL', 16, 22, '#fb923c');
    drawLabel(ctx, squeeze > 0.55 ? 'SARCOMERE SHORTENING' : 'Ca²⁺ RISING', 16, h - 10, '#fed7aa');
  }

  function drawStage6(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    const open = (Math.sin(t * 2.6) + 1) * 0.5;
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(70, 120);
    ctx.quadraticCurveTo(120, 40, 192, 48);
    ctx.quadraticCurveTo(250, 54, 300, 36);
    ctx.stroke();

    ctx.save();
    ctx.translate(192, 70);
    ctx.rotate(-0.5 * open);
    ctx.fillStyle = '#fecaca';
    ctx.fillRect(-4, -28, 8, 28);
    ctx.restore();
    ctx.save();
    ctx.translate(192, 70);
    ctx.rotate(0.5 * open);
    ctx.fillStyle = '#fecaca';
    ctx.fillRect(-4, 0, 8, 28);
    ctx.restore();

    for (let i = 0; i < 9; i++) {
      const p = (t * 0.65 + i * 0.1) % 1;
      ctx.fillStyle = `rgba(248, 113, 113, ${0.35 + (1 - p) * 0.5})`;
      ctx.beginPath();
      ctx.arc(80 + p * 230, 108 - p * 62, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabel(ctx, 'AORTIC VALVE OPENS  ·  ~70 mL STROKE VOLUME', 16, 22, '#ef4444');
    drawLabel(ctx, open > 0.45 ? 'EJECTION' : 'ISOVOLUMETRIC PEAK', 16, h - 10, '#fecaca');
  }

  function drawStage7(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    drawMembrane(ctx, 18, 50, w - 36, 18);
    ctx.fillStyle = 'rgba(45, 212, 191, 0.9)';
    ctx.fillRect(w * 0.28, 46, 16, 26);
    ctx.fillRect(w * 0.62, 46, 16, 26);
    ctx.fillStyle = '#04070f';
    ctx.fillRect(w * 0.28 + 5, 48, 6, 22);
    ctx.fillRect(w * 0.62 + 5, 48, 6, 22);

    for (let i = 0; i < 6; i++) {
      const p = (t * 0.42 + i * 0.14) % 1;
      drawIon(ctx, 70 + i * 42, 78 - p * 46, 'K', '#2dd4bf');
    }

    // Pump
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w * 0.5, 112, 16, t, t + Math.PI * 1.4);
    ctx.stroke();
    drawLabel(ctx, 'K⁺ LEAVES  ·  Na⁺/K⁺ ATPase RESTORES GRADIENTS', 16, 22, '#2dd4bf');
    drawLabel(ctx, 'REFRACTORY: CELL CANNOT REFIRE YET', 16, h - 10, '#99f6e4');
  }

  function drawStage8(ctx, w, h, t) {
    drawGrid(ctx, w, h);
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const x = 18 + i * 2.15;
      const ph = ((i / 160) + t * 0.12) % 1;
      let v;
      if (ph < 0.55) v = -60 + (ph / 0.55) * 20;
      else if (ph < 0.68) v = -40 + Math.sin(((ph - 0.55) / 0.13) * Math.PI) * 48;
      else v = 8 - (ph - 0.68) * 210;
      const y = 92 - v * 0.7;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(18, 92 - (-40) * 0.7);
    ctx.lineTo(w - 18, 92 - (-40) * 0.7);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, 'PACEMAKER POTENTIAL  ·  LEAK RESTARTS AFTER RESET', 16, 22, '#f472b6');
    drawLabel(ctx, 'THRESHOLD', w - 78, 92 - (-40) * 0.7 - 4, '#fbbf24');
    drawLabel(ctx, 'NO BRAIN REQUIRED  ·  CLOCK REARMS IN DIASTOLE', 16, h - 10, '#fbcfe8');
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  const DRAW = {
    1: drawStage1,
    2: drawStage2,
    3: drawStage3,
    4: drawStage4,
    5: drawStage5,
    6: drawStage6,
    7: drawStage7,
    8: drawStage8
  };

  function draw(ctx, stepId, simTime, w, h) {
    const fn = DRAW[stepId] || drawStage1;
    fn(ctx, w, h, simTime);
  }

  return { draw };
})();
