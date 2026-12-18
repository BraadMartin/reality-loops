/* ============================================================================
   YOUR EYES NEVER HOLD STILL — 8 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   ============================================================================ */

window.EYES_HOLD_STILL_DIAGRAMS = (() => {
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

  function drawEyeOutline(ctx, cx, cy, r) {
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - r * 0.72, cy, r * 0.42, -0.9, 0.9);
    ctx.stroke();
  }

  function drawStep1(ctx, t, w, h) {
    const cx = 118;
    const cy = 82;
    drawEyeOutline(ctx, cx, cy, 46);
    const muscles = [
      { a: 0, name: 'LR' },
      { a: Math.PI, name: 'MR' },
      { a: -Math.PI / 2, name: 'SR' },
      { a: Math.PI / 2, name: 'IR' }
    ];
    muscles.forEach((m, i) => {
      const pull = 0.55 + 0.45 * Math.sin(t * 2.2 + i);
      const x2 = cx + Math.cos(m.a) * (58 + pull * 10);
      const y2 = cy + Math.sin(m.a) * (58 + pull * 10);
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.45 + pull * 0.4})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(m.a) * 46, cy + Math.sin(m.a) * 46);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      drawLabel(ctx, m.name, x2 + Math.cos(m.a) * 10, y2 + Math.sin(m.a) * 10, '#7dd3fc', 'center');
    });
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(cx - 34, cy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx - 34, cy, 3.2, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'FIXATION HOLD', 210, 36, '#38bdf8');
    drawLabel(ctx, 'tone balanced', 210, 56, '#93adc9');
    drawLabel(ctx, 'gaze error < 0.5°', 210, 76, '#e2e8f0');
    const drift = Math.sin(t * 1.4) * 6;
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(300, 110);
    ctx.lineTo(348, 110 + drift);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, 'slow drift', 300, 132, '#fbbf24');
  }

  function drawStep2(ctx, t, w, h) {
    drawEyeOutline(ctx, 250, 80, 50);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
    ctx.beginPath();
    ctx.moveTo(28, 48);
    ctx.lineTo(198, 70);
    ctx.lineTo(198, 90);
    ctx.lineTo(28, 112);
    ctx.closePath();
    ctx.fill();
    for (let i = 0; i < 7; i++) {
      const p = (t * 0.55 + i * 0.14) % 1;
      const x = 36 + p * 168;
      const y = 80 + Math.sin(i * 1.7) * 10 * (1 - p);
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(292, 80, 5, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'PHOTON STREAM', 24, 28, '#fbbf24');
    drawLabel(ctx, 'inverted foveal image', 188, 148, '#fde68a');
    drawLabel(ctx, '11-cis → all-trans', 24, 148, '#93adc9');
  }

  function drawStep3(ctx, t, w, h) {
    drawLabel(ctx, 'GANGLION SPIKE RATE', 18, 24, '#2dd4bf');
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.35)';
    ctx.beginPath();
    ctx.moveTo(24, 128);
    ctx.lineTo(360, 128);
    ctx.stroke();
    ctx.strokeStyle = '#2dd4bf';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 24; x <= 360; x++) {
      const u = (x - 24) / 336;
      const onset = Math.exp(-u * 3.4);
      const y = 128 - onset * 78 - 8;
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    const marker = 24 + ((t * 0.18) % 1) * 336;
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(marker, 128 - Math.exp(-((marker - 24) / 336) * 3.4) * 78 - 8, 3.5, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'onset burst', 28, 48, '#99f6e4');
    drawLabel(ctx, 'adapted baseline', 250, 118, '#93adc9');
  }

  function drawStep4(ctx, t, w, h) {
    const fade = 0.18 + 0.82 * (0.5 + 0.5 * Math.cos(t * 0.7));
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(28, 28, 150, 108);
    ctx.strokeStyle = '#64748b';
    ctx.strokeRect(28, 28, 150, 108);
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(103, 82, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(167, 139, 250, ${fade})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(148, 58, 16, 0, Math.PI * 2);
    ctx.stroke();
    drawLabel(ctx, 'TROXLER PATCH', 196, 40, '#a78bfa');
    drawLabel(ctx, `contrast ${(fade * 100).toFixed(0)}%`, 196, 62, '#e9d5ff');
    drawLabel(ctx, 'stare at the white dot', 196, 88, '#93adc9');
    drawLabel(ctx, 'the ring melts away', 196, 108, '#93adc9');
    drawLabel(ctx, fade < 0.4 ? 'FADED' : 'VISIBLE', 196, 132, fade < 0.4 ? '#fb7185' : '#34d399');
  }

  function drawStep5(ctx, t, w, h) {
    drawLabel(ctx, 'GAZE TRACE (ARCMIN)', 18, 24, '#fb7185');
    ctx.strokeStyle = 'rgba(251, 113, 133, 0.28)';
    ctx.beginPath();
    ctx.moveTo(24, 80);
    ctx.lineTo(360, 80);
    ctx.stroke();
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 24; x <= 360; x++) {
      const u = (x - 24) / 16;
      const jerk = Math.floor((t * 1.4 + u * 0.08) % 4);
      const local = (t * 1.4 + u * 0.08) % 1;
      let y = 80 + Math.sin(u * 0.7 + t) * 7;
      if (local > 0.82) y += (local - 0.82) * 90 * (jerk % 2 === 0 ? -1 : 1);
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawLabel(ctx, 'drift', 28, 140, '#93adc9');
    drawLabel(ctx, 'microsaccade jerk', 220, 140, '#fb7185');
    drawLabel(ctx, '~20 ms  ·  < 1°', 220, 48, '#fecdd3');
  }

  function drawStep6(ctx, t, w, h) {
    drawLabel(ctx, 'FOVEAL CONE LATTICE', 18, 24, '#34d399');
    const shift = ((t * 28) % 18) - 4;
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 12; col++) {
        const x = 36 + col * 18 + (row % 2) * 9 + shift;
        const y = 48 + row * 16;
        const onEdge = col === 5 || col === 6;
        ctx.fillStyle = onEdge ? '#6ee7b7' : 'rgba(52, 211, 153, 0.28)';
        ctx.beginPath();
        ctx.arc(x, y, onEdge ? 5.2 : 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(36 + 5 * 18 + shift, 40);
    ctx.lineTo(36 + 5 * 18 + shift, 148);
    ctx.stroke();
    drawLabel(ctx, 'edge lands on fresh cones', 196, 148, '#a7f3d0');
  }

  function drawStep7(ctx, t, w, h) {
    drawLabel(ctx, 'VISUAL SENSITIVITY', 18, 24, '#60a5fa');
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 24; x <= 360; x++) {
      const u = (x - 24) / 336;
      const phase = (u + t * 0.22) % 1;
      const dip = phase > 0.42 && phase < 0.62 ? 1 - Math.sin(((phase - 0.42) / 0.2) * Math.PI) * 0.72 : 1;
      const y = 128 - dip * 78;
      if (x === 24) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(96, 165, 250, 0.16)';
    ctx.fillRect(168, 36, 64, 96);
    drawLabel(ctx, 'suppression window', 150, 148, '#93c5fd');
    drawLabel(ctx, 'smear gated out', 24, 48, '#bfdbfe');
  }

  function drawStep8(ctx, t, w, h) {
    drawLabel(ctx, 'TRANS-SACCADIC STITCH', 18, 24, '#fde68a');
    for (let i = 0; i < 3; i++) {
      const ox = 40 + i * 28 + Math.sin(t * 3 + i) * 4;
      ctx.strokeStyle = `rgba(253, 230, 138, ${0.28 + i * 0.18})`;
      ctx.strokeRect(ox, 48 + i * 6, 70, 70);
    }
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(210, 52, 86, 78);
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(253, 91, 8, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'jittered samples', 36, 140, '#93adc9');
    drawLabel(ctx, 'one still scene', 214, 148, '#fde68a');
  }

  function draw(ctx, stepId, t, w, h) {
    drawGrid(ctx, w, h);
    switch (stepId) {
      case 1: drawStep1(ctx, t, w, h); break;
      case 2: drawStep2(ctx, t, w, h); break;
      case 3: drawStep3(ctx, t, w, h); break;
      case 4: drawStep4(ctx, t, w, h); break;
      case 5: drawStep5(ctx, t, w, h); break;
      case 6: drawStep6(ctx, t, w, h); break;
      case 7: drawStep7(ctx, t, w, h); break;
      case 8: drawStep8(ctx, t, w, h); break;
      default: break;
    }
  }

  return { draw };
})();
