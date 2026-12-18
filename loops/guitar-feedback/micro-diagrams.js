/* ============================================================================
   GUITAR FEEDBACK — 8 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   Sidebar canvas drawings for string, pickup, cable, amp, speaker, air,
   coupling, and loop-gain regimes.
   ============================================================================ */

window.GUITAR_FEEDBACK_DIAGRAMS = (() => {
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

  function label(ctx, text, x, y, color = '#bae6fd', align = 'left', size = 10) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `600 ${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawString(ctx, t, w, h, state) {
    const amp = 10 + state.amplitude * 28;
    const y0 = h * 0.52;
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 28; x <= w - 28; x += 3) {
      const u = (x - 28) / (w - 56);
      const y = y0 + Math.sin(u * Math.PI) * Math.sin(t * 10.5) * amp;
      if (x === 28) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(18, y0 - 16, 10, 32);
    ctx.fillRect(w - 28, y0 - 16, 10, 32);
    label(ctx, 'NUT', 18, y0 + 32, '#64748b');
    label(ctx, 'BRIDGE', w - 28, y0 + 32, '#64748b', 'right');
    label(ctx, `${state.note}  ${state.freqHz.toFixed(0)} Hz`, w * 0.5, 22, '#e0f2fe', 'center', 11);
    label(ctx, `amp ${ (state.amplitude * 100).toFixed(0) }%`, w * 0.5, h - 12, '#7dd3fc', 'center');
  }

  function drawPickup(ctx, t, w, h, state) {
    const cx = w * 0.5;
    const cy = h * 0.58;
    const vib = Math.sin(t * 10.5) * (8 + state.amplitude * 16);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(36, 38 + vib);
    ctx.lineTo(w - 36, 38 + vib);
    ctx.stroke();
    label(ctx, 'STEEL STRING', 36, 24, '#cbd5e1');

    ctx.fillStyle = '#334155';
    ctx.fillRect(cx - 54, cy - 8, 108, 46);
    ctx.strokeStyle = '#2dd4bf';
    ctx.strokeRect(cx - 54, cy - 8, 108, 46);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(cx - 40 + i * 16, cy + 4, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy + 10, 18 + k * 10, 10 + k * 5, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
    const flux = Math.cos(t * 10.5) * state.amplitude;
    label(ctx, `dΦ/dt  ${flux >= 0 ? '+' : ''}${flux.toFixed(2)}`, cx, h - 12, '#5eead4', 'center');
    label(ctx, 'COIL + MAGNET', cx, cy + 54, '#94a3b8', 'center');
  }

  function drawCable(ctx, t, w, h, state) {
    const y = h * 0.5;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(w - 24, y);
    ctx.stroke();
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(w - 24, y);
    ctx.stroke();
    const n = 7;
    for (let i = 0; i < n; i++) {
      const p = ((t * 0.55 + i / n) % 1);
      const x = 24 + p * (w - 48);
      ctx.fillStyle = '#ddd6fe';
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    label(ctx, 'SHIELD / GROUND', 24, y - 22, '#94a3b8');
    label(ctx, 'SIGNAL CORE', 24, y + 32, '#c4b5fd');
    label(ctx, `${(state.pickupMv).toFixed(1)} mV AC`, w - 24, 22, '#ddd6fe', 'right');
  }

  function drawAmp(ctx, t, w, h, state) {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(28, 36, w - 56, h - 64);
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(28, 36, w - 56, h - 64);
    const waveY = h * 0.52;
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 44; x < w - 44; x += 2) {
      const u = (x - 44) / (w - 88);
      const clip = Math.tanh(Math.sin(u * Math.PI * 4 + t * 8) * (0.6 + state.ampGain * 0.18));
      const y = waveY - clip * 22;
      if (x === 44) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    label(ctx, `GAIN ${state.ampGain.toFixed(1)}`, 40, 28, '#fbbf24');
    label(ctx, `LOOP G  ${state.loopGain.toFixed(2)}`, w - 40, 28, '#fde68a', 'right');
    label(ctx, state.regime.toUpperCase(), w * 0.5, h - 14, '#fef3c7', 'center');
  }

  function drawSpeaker(ctx, t, w, h, state) {
    const cx = w * 0.42;
    const cy = h * 0.52;
    const push = Math.sin(t * 10.5) * (4 + state.amplitude * 10);
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + push, cy, 18, 40, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#9a3412';
    ctx.fillRect(cx - 62, cy - 10, 16, 20);
    for (let i = 0; i < 3; i++) {
      const r = 54 + i * 14 + ((t * 40) % 14);
      ctx.strokeStyle = `rgba(251, 146, 60, ${0.55 - i * 0.14})`;
      ctx.beginPath();
      ctx.arc(cx + 10, cy, r, -0.7, 0.7);
      ctx.stroke();
    }
    label(ctx, 'VOICE COIL', 18, 22, '#fdba74');
    label(ctx, 'CONE PISTON', cx, h - 12, '#fed7aa', 'center');
  }

  function drawAir(ctx, t, w, h, state) {
    const y = h * 0.52;
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * ((w - 60) / 8);
      const p = Math.sin(t * 7 - i * 0.7) * (6 + state.amplitude * 10);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(192, 132, 252, 0.85)' : 'rgba(125, 211, 252, 0.7)';
      ctx.beginPath();
      ctx.arc(x + p, y, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(w - 24, y);
    ctx.stroke();
    label(ctx, 'COMPRESSION', 24, 24, '#e9d5ff');
    label(ctx, 'RAREFACTION', w - 24, 24, '#7dd3fc', 'right');
    label(ctx, `${state.distanceM.toFixed(2)} m gap · 343 m/s`, w * 0.5, h - 12, '#c4b5fd', 'center');
  }

  function drawCoupling(ctx, t, w, h, state) {
    const bodyX = w * 0.62;
    ctx.fillStyle = 'rgba(244, 114, 182, 0.16)';
    ctx.strokeStyle = '#f472b6';
    ctx.beginPath();
    ctx.ellipse(bodyX, h * 0.55, 52, 38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const shake = Math.sin(t * 10.5) * (3 + state.amplitude * 8);
    ctx.strokeStyle = '#fda4af';
    ctx.beginPath();
    ctx.moveTo(bodyX - 40, h * 0.42 + shake);
    ctx.lineTo(bodyX + 40, h * 0.42 + shake);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const x = 28 + ((t * 50 + i * 28) % (bodyX - 70));
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.7)';
      ctx.beginPath();
      ctx.arc(x, h * 0.55, 10 + i * 3, -0.8, 0.8);
      ctx.stroke();
    }
    label(ctx, state.facing ? 'FACING CAB  ·  STRONG COUPLE' : 'TURNED AWAY  ·  WEAK COUPLE', 18, 22, '#fbcfe8');
    label(ctx, `coupling ${state.coupling.toFixed(2)}`, w - 18, h - 12, '#fda4af', 'right');
  }

  function drawLoopGain(ctx, t, w, h, state) {
    const G = state.loopGain;
    const x0 = 36;
    const x1 = w - 36;
    const y = h * 0.58;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    const gClamped = Math.max(0, Math.min(1.6, G));
    const gx = x0 + (gClamped / 1.6) * (x1 - x0);
    ctx.strokeStyle = G < 0.92 ? '#38bdf8' : G < 1.08 ? '#34d399' : '#fb7185';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(gx, y);
    ctx.stroke();
    const unityX = x0 + (1 / 1.6) * (x1 - x0);
    ctx.strokeStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(unityX, y - 16);
    ctx.lineTo(unityX, y + 16);
    ctx.stroke();
    label(ctx, 'G = 1', unityX, y - 22, '#f8fafc', 'center');
    label(ctx, `G = ${G.toFixed(2)}  ·  ${state.regime.toUpperCase()}`, w * 0.5, 24, '#a7f3d0', 'center', 12);
    const pulse = 0.5 + 0.5 * Math.sin(t * (state.regime === 'howl' ? 14 : 6));
    ctx.fillStyle = `rgba(52, 211, 153, ${0.25 + pulse * 0.45})`;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.32, 8 + state.amplitude * 10, 0, Math.PI * 2);
    ctx.fill();
    label(ctx, 'DECAY', x0, h - 12, '#7dd3fc');
    label(ctx, 'HOWL', x1, h - 12, '#fb7185', 'right');
  }

  function draw(ctx, stepId, t, w, h, state) {
    drawGrid(ctx, w, h);
    const s = state || {
      amplitude: 0.4,
      freqHz: 110,
      note: 'A₂',
      pickupMv: 80,
      ampGain: 5,
      loopGain: 0.8,
      regime: 'decay',
      distanceM: 1.1,
      coupling: 0.7,
      facing: true
    };
    switch (stepId) {
      case 1: drawString(ctx, t, w, h, s); break;
      case 2: drawPickup(ctx, t, w, h, s); break;
      case 3: drawCable(ctx, t, w, h, s); break;
      case 4: drawAmp(ctx, t, w, h, s); break;
      case 5: drawSpeaker(ctx, t, w, h, s); break;
      case 6: drawAir(ctx, t, w, h, s); break;
      case 7: drawCoupling(ctx, t, w, h, s); break;
      case 8: drawLoopGain(ctx, t, w, h, s); break;
      default: drawString(ctx, t, w, h, s);
    }
  }

  return { draw };
})();
