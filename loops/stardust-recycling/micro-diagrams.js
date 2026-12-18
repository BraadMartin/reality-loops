/* ============================================================================
   STARDUST RECYCLING — 12 BESPOKE ANIMATED MICRO-DIAGRAMS
   ============================================================================ */

window.STARDUST_DIAGRAMS = (() => {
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

  function label(ctx, text, x, y, color) {
    ctx.fillStyle = color || '#93adc9';
    ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(text, x, y);
  }

  function atom(ctx, x, y, r, color, text) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (text) {
      ctx.fillStyle = '#041018';
      ctx.font = `bold ${Math.max(8, r)}px ui-monospace, Menlo, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y + 0.5);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }
  }

  function draw(ctx, stepId, t, w, h) {
    drawGrid(ctx, w, h);
    const cx = w * 0.5;
    const cy = h * 0.52;

    if (stepId === 1) {
      for (let i = 0; i < 28; i++) {
        const a = i * 0.9 + t * 0.25;
        const r = 18 + (i % 7) * 9;
        const x = cx + Math.cos(a) * r * 1.6;
        const y = cy + Math.sin(a * 1.3) * r * 0.55;
        ctx.fillStyle = i % 5 === 0 ? 'rgba(251,191,36,0.7)' : 'rgba(125,211,252,0.55)';
        ctx.beginPath();
        ctx.arc(x, y, i % 5 === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      atom(ctx, cx - 28, cy, 8, '#7dd3fc', 'H');
      atom(ctx, cx - 12, cy, 8, '#7dd3fc', 'H');
      ctx.strokeStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(cx - 20, cy);
      ctx.lineTo(cx - 20, cy);
      ctx.stroke();
      atom(ctx, cx + 36, cy + 10, 7, '#fbbf24', 'C');
      label(ctx, 'H₂ + dust-shielded metals', 12, 16, '#7dd3fc');
      return;
    }

    if (stepId === 2) {
      ctx.strokeStyle = 'rgba(56,189,248,0.45)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 92, 38, 0, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 16; i++) {
        const p = ((t * 0.18 + i / 16) % 1);
        const x = cx + Math.cos(i) * (90 * (1 - p));
        const y = cy + Math.sin(i * 1.7) * (36 * (1 - p));
        atom(ctx, x, y, 2.2, '#38bdf8');
      }
      atom(ctx, cx, cy, 10 + Math.sin(t * 3) * 1.2, '#fbbf24');
      label(ctx, 'infall  →  dense spinning core', 12, 16, '#38bdf8');
      return;
    }

    if (stepId === 3) {
      ctx.strokeStyle = 'rgba(251,191,36,0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 8, 78, 18, -0.2, 0, Math.PI * 2);
      ctx.stroke();
      atom(ctx, cx, cy, 12, '#fde047');
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 12);
      ctx.lineTo(cx, cy - 48 - Math.sin(t * 4) * 4);
      ctx.moveTo(cx, cy + 12);
      ctx.lineTo(cx, cy + 50);
      ctx.stroke();
      label(ctx, 'disk accretion + bipolar jets', 12, 16, '#fbbf24');
      return;
    }

    if (stepId === 4) {
      const xs = [cx - 70, cx - 40, cx - 10, cx + 20];
      xs.forEach((x, i) => atom(ctx, x, cy - 8, 8, '#7dd3fc', 'H'));
      ctx.fillStyle = '#fde047';
      ctx.font = '16px sans-serif';
      ctx.fillText('→', cx + 38, cy - 2);
      atom(ctx, cx + 72, cy - 8, 12, '#fbbf24', 'He');
      const glow = 0.35 + 0.25 * Math.sin(t * 5);
      ctx.fillStyle = `rgba(253,224,71,${glow})`;
      ctx.beginPath();
      ctx.arc(cx + 72, cy - 8, 22, 0, Math.PI * 2);
      ctx.fill();
      label(ctx, '4 H  →  He + energy (E = mc²)', 12, 16, '#fde047');
      label(ctx, 'core ~15 MK   quantum tunneling', 12, h - 12, '#93adc9');
      return;
    }

    if (stepId === 5) {
      const shells = [
        [46, '#fb7185', 'Fe'],
        [36, '#fb923c', 'Si'],
        [27, '#fbbf24', 'O'],
        [18, '#fde047', 'C'],
        [10, '#7dd3fc', 'He']
      ];
      shells.forEach(([r, color]) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r + Math.sin(t * 2) * 0.6, 0, Math.PI * 2);
        ctx.stroke();
      });
      atom(ctx, cx, cy, 7, '#fecdd3', 'Fe');
      label(ctx, 'H / He / C / O / Si / Fe onion', 12, 16, '#fb923c');
      return;
    }

    if (stepId === 6) {
      atom(ctx, cx - 20, cy, 22, '#f97316');
      for (let i = 0; i < 18; i++) {
        const p = (t * 0.25 + i / 18) % 1;
        const x = cx - 20 + 24 + p * 90;
        const y = cy + Math.sin(i + t) * 16 * p;
        ctx.fillStyle = i % 3 === 0 ? '#fbbf24' : '#fdba74';
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      label(ctx, 'AGB wind sheds C, N, s-process dust', 12, 16, '#f97316');
      return;
    }

    if (stepId === 7) {
      const r = 28 - ((t * 18) % 18);
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(8, r), 0, Math.PI * 2);
      ctx.stroke();
      atom(ctx, cx, cy, 7, '#fecdd3', 'n');
      for (let i = 0; i < 8; i++) {
        const a = t * 3 + i * 0.8;
        ctx.fillStyle = '#a78bfa';
        ctx.fillRect(cx + Math.cos(a) * 40, cy + Math.sin(a) * 22, 2, 2);
      }
      label(ctx, 'e⁻ + p → n + ν    collapse < 1 s', 12, 16, '#fb7185');
      return;
    }

    if (stepId === 8) {
      const shock = 12 + ((t * 28) % 50);
      ctx.strokeStyle = 'rgba(244,114,182,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, shock, 0, Math.PI * 2);
      ctx.stroke();
      atom(ctx, cx, cy, 8, '#fde047');
      atom(ctx, cx + 58, cy - 18, 7, '#fbbf24', 'Au');
      atom(ctx, cx - 62, cy + 16, 7, '#fb7185', 'Fe');
      label(ctx, 'shock + r-process: Au, U, Fe', 12, 16, '#f472b6');
      return;
    }

    if (stepId === 9) {
      atom(ctx, cx, cy, 9, '#e0e7ff');
      ctx.strokeStyle = '#a78bfa';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(t * 6) * 50, cy + Math.sin(t * 6) * 28);
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx - Math.cos(t * 6) * 50, cy - Math.sin(t * 6) * 28);
      ctx.stroke();
      label(ctx, 'pulsar beams from a neutron star', 12, 16, '#a78bfa');
      return;
    }

    if (stepId === 10) {
      for (let i = 0; i < 22; i++) {
        const x = 30 + ((i * 37 + t * 18) % (w - 50));
        const y = 36 + (i * 19) % (h - 50);
        const colors = ['#2dd4bf', '#fbbf24', '#fb7185', '#7dd3fc'];
        ctx.fillStyle = colors[i % 4];
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      label(ctx, 'metals mix, cool, and condense to dust', 12, 16, '#2dd4bf');
      return;
    }

    if (stepId === 11) {
      atom(ctx, cx - 40, cy, 14, '#fde047');
      ctx.strokeStyle = 'rgba(52,211,153,0.7)';
      ctx.beginPath();
      ctx.ellipse(cx + 10, cy, 70, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
      const px = cx + 10 + Math.cos(t) * 70;
      const py = cy + Math.sin(t) * 18;
      atom(ctx, px, py, 6, '#34d399');
      atom(ctx, cx + 48, cy - 6, 4, '#38bdf8');
      label(ctx, 'new star + disk → planets', 12, 16, '#34d399');
      return;
    }

    // Step 12
    atom(ctx, cx - 70, cy, 10, '#f9a8d4', 'C');
    atom(ctx, cx - 30, cy, 10, '#38bdf8', 'O');
    atom(ctx, cx + 10, cy, 10, '#fbbf24', 'Ca');
    atom(ctx, cx + 50, cy, 10, '#fb7185', 'Fe');
    label(ctx, 'C in cells   O in breath   Ca in bone   Fe in blood', 12, 16, '#f9a8d4');
    label(ctx, 'borrowed stellar atoms, later returned', 12, h - 12, '#93adc9');
  }

  return { draw };
})();
