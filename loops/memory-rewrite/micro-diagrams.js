/* ============================================================================
   MEMORY IS A REWRITE — 7 ANIMATED BASE-REALITY MICRO-DIAGRAMS
   ============================================================================ */

window.MEMORY_REWRITE_DIAGRAMS = (() => {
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
    return window.MEMORY_REWRITE_STATE || {
      mood: 'calm',
      recallCount: 1,
      drift: 0.18,
      fillName: 'warm kitchen, intact cake',
      addedDetail: 'soft window light',
      unlocked: false
    };
  }

  function drawCake(ctx, x, y, color, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.fillRect(-16, -4, 32, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-16, -8, 32, 5);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-2, -18, 3, 10);
    ctx.beginPath();
    ctx.arc(0, -20, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCue(ctx, t) {
    drawGrid(ctx, 384, 158);
    const s = liveState();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(28, 36, 78, 62);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
    ctx.fillRect(28, 36, 78, 62);
    drawCake(ctx, 67, 68, '#f9a8d4', 0.85);
    drawLabel(ctx, 'cue photo', 67, 114, '#fde68a', 'center');

    const pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 3.2));
    ctx.strokeStyle = `rgba(56, 189, 248, ${pulse})`;
    ctx.beginPath();
    ctx.moveTo(112, 66);
    ctx.lineTo(168, 66);
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(168 + Math.sin(t * 4) * 4, 66, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#a78bfa';
    ctx.strokeRect(196, 40, 150, 70);
    drawLabel(ctx, 'hippocampal index', 271, 34, '#c4b5fd', 'center');
    for (let i = 0; i < 8; i++) {
      const on = (Math.sin(t * 2.4 + i) + 1) * 0.5 > 0.45;
      ctx.fillStyle = on ? '#a78bfa' : 'rgba(167, 139, 250, 0.25)';
      ctx.beginPath();
      ctx.arc(214 + (i % 4) * 32, 62 + Math.floor(i / 4) * 28, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabel(ctx, `mood now: ${s.mood}`, 192, 146, '#93adc9', 'center');
  }

  function drawReactivate(ctx, t) {
    drawGrid(ctx, 384, 158);
    const nodes = [
      { x: 70, y: 48, l: 'CA3' },
      { x: 150, y: 40, l: 'CA1' },
      { x: 230, y: 52, l: 'visual' },
      { x: 310, y: 46, l: 'amygdala' },
      { x: 110, y: 108, l: 'PFC' },
      { x: 210, y: 112, l: 'place' },
      { x: 300, y: 108, l: 'sound' }
    ];
    ctx.lineWidth = 1.3;
    [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [4, 5]].forEach(([a, b], i) => {
      const pulse = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(t * 3 + i));
      ctx.strokeStyle = `rgba(167, 139, 250, ${pulse})`;
      ctx.beginPath();
      ctx.moveTo(nodes[a].x, nodes[a].y);
      ctx.lineTo(nodes[b].x, nodes[b].y);
      ctx.stroke();
    });
    nodes.forEach((n, i) => {
      const glow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.4 + i));
      ctx.fillStyle = `rgba(196, 181, 253, ${glow})`;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, n.l, n.x, n.y + 20, '#ddd6fe', 'center');
    });
    drawLabel(ctx, 'sparse engram reactivated', 192, 150, '#c4b5fd', 'center');
  }

  function drawUnlock(ctx, t) {
    drawGrid(ctx, 384, 158);
    const open = 10 + 8 * (0.5 + 0.5 * Math.sin(t * 2.2));
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.ellipse(120, 78, 28, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.ellipse(250, 78, 34, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(148, 78);
    ctx.lineTo(216, 78);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const x = 160 + i * 10;
      const y = 78 + Math.sin(t * 5 + i) * open * 0.35;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabel(ctx, 'pre', 120, 112, '#fecdd3', 'center');
    drawLabel(ctx, 'labile spine', 250, 116, '#7dd3fc', 'center');
    drawLabel(ctx, 'NMDA Ca²⁺  ·  scaffold loosening', 192, 146, '#fda4af', 'center');
  }

  function drawRewrite(ctx, t) {
    drawGrid(ctx, 384, 158);
    const s = liveState();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.strokeRect(24, 32, 120, 88);
    drawCake(ctx, 84, 78, '#94a3b8', 0.9);
    drawLabel(ctx, 'last stored', 84, 136, '#94a3b8', 'center');

    const moodColor = s.mood === 'anxious' ? '#fb7185' : s.mood === 'nostalgic' ? '#fde68a' : '#f9a8d4';
    ctx.strokeStyle = moodColor;
    ctx.strokeRect(240, 32, 120, 88);
    drawCake(ctx, 300, 78, moodColor, s.mood === 'anxious' ? 0.72 : 0.95);
    if (s.mood === 'nostalgic') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(268, 52, 6, 0, Math.PI * 2);
      ctx.arc(332, 50, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabel(ctx, 'reconstructed', 300, 136, moodColor, 'center');

    const x = 160 + ((t * 40) % 64);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(x, 76, 5, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, s.addedDetail, 192, 22, '#7dd3fc', 'center');
  }

  function drawRelock(ctx, t) {
    drawGrid(ctx, 384, 158);
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.ellipse(192, 78, 46, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 10; i++) {
      const a = t * 1.4 + i * 0.63;
      const r = 18 + (i % 3) * 8;
      ctx.fillStyle = i % 2 ? '#6ee7b7' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(192 + Math.cos(a) * r, 78 + Math.sin(a) * r * 0.55, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    const lock = 0.5 + 0.5 * Math.sin(t * 1.6);
    ctx.strokeStyle = `rgba(251, 191, 36, ${0.4 + lock * 0.6})`;
    ctx.lineWidth = 2;
    ctx.strokeRect(168, 58, 48, 40);
    drawLabel(ctx, 'new proteins reseal the spine', 192, 136, '#6ee7b7', 'center');
    drawLabel(ctx, 'reconsolidation lock', 192, 24, '#fde68a', 'center');
  }

  function drawNewOriginal(ctx, t) {
    drawGrid(ctx, 384, 158);
    const s = liveState();
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = '#64748b';
    ctx.strokeRect(36, 40, 110, 78);
    drawCake(ctx, 91, 82, '#64748b', 0.85);
    ctx.globalAlpha = 1;
    drawLabel(ctx, 'first afternoon', 91, 136, '#64748b', 'center');

    const moodColor = s.mood === 'anxious' ? '#fb7185' : s.mood === 'nostalgic' ? '#fde68a' : '#c4b5fd';
    ctx.strokeStyle = moodColor;
    ctx.lineWidth = 2;
    ctx.strokeRect(230, 36, 118, 84);
    drawCake(ctx, 289, 80, moodColor, s.mood === 'anxious' ? 0.7 : 0.95);
    drawLabel(ctx, 'stored now', 289, 136, moodColor, 'center');

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 16px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('→', 192, 84);
    drawLabel(ctx, `recall #${s.recallCount}  ·  drift ${s.drift.toFixed(2)}`, 192, 22, '#e9d5ff', 'center');
  }

  function drawNextRecall(ctx, t) {
    drawGrid(ctx, 384, 158);
    const s = liveState();
    const n = Math.max(1, s.recallCount);
    for (let i = 0; i < 5; i++) {
      const x = 48 + i * 68;
      const fade = 1 - i * 0.12;
      ctx.strokeStyle = `rgba(45, 212, 191, ${fade})`;
      ctx.strokeRect(x, 48, 52, 44);
      ctx.fillStyle = `rgba(45, 212, 191, ${0.15 + 0.1 * Math.sin(t * 2 + i)})`;
      ctx.fillRect(x, 48, 52, 44);
      drawLabel(ctx, `n+${i}`, x + 26, 108, '#99f6e4', 'center');
      if (i < 4) {
        ctx.fillStyle = '#2dd4bf';
        ctx.fillText('→', x + 58, 74);
      }
    }
    drawLabel(ctx, `same cue  ·  trace already at recall ${n}`, 192, 24, '#5eead4', 'center');
    drawLabel(ctx, 'you remember the last remembering', 192, 146, '#99f6e4', 'center');
  }

  const DRAWERS = {
    1: drawCue,
    2: drawReactivate,
    3: drawUnlock,
    4: drawRewrite,
    5: drawRelock,
    6: drawNewOriginal,
    7: drawNextRecall
  };

  function draw(ctx, stepId, simTime, w, h) {
    const fn = DRAWERS[stepId] || drawCue;
    fn(ctx, simTime, w, h);
  }

  return { draw };
})();
