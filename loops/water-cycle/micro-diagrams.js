/* ============================================================================
   WATER CYCLE — 12 BESPOKE ANIMATED BASE-REALITY MICRO-DIAGRAMS
   High-clarity 2D Canvas visualizations from quantum dipoles to cloud physics
   ============================================================================ */

window.WATER_CYCLE_DIAGRAMS = (() => {
  // Helper: Draw a polar H2O molecule (O delta-, two H delta+ at 104.5 deg)
  function drawH2O(ctx, x, y, r = 5.5, angle = 0, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;

    // Two hydrogen atoms at +-52.25 deg
    const halfAngle = (104.5 * Math.PI) / 360;
    const dist = r * 1.48;
    const hr = r * 0.54;

    const h1x = Math.cos(-halfAngle) * dist;
    const h1y = Math.sin(-halfAngle) * dist;
    const h2x = Math.cos(halfAngle) * dist;
    const h2y = Math.sin(halfAngle) * dist;

    // Covalent bonds
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.lineWidth = Math.max(1.2, r * 0.28);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(h1x, h1y);
    ctx.moveTo(0, 0);
    ctx.lineTo(h2x, h2y);
    ctx.stroke();

    // Oxygen atom (slightly electronegative sky/red-tinted core)
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Hydrogens (bright white/cyan)
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(h1x, h1y, hr, 0, Math.PI * 2);
    ctx.arc(h2x, h2y, hr, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Helper: Draw subtle engineering grid background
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

  // Main render router
  function draw(ctx, stepId, t, w, h) {
    drawGrid(ctx, w, h);

    switch (stepId) {
      case 1:
        drawStep1Raindrop(ctx, t, w, h);
        break;
      case 2:
        drawStep2Canopy(ctx, t, w, h);
        break;
      case 3:
        drawStep3IceLattice(ctx, t, w, h);
        break;
      case 4:
        drawStep4SoilCapillarity(ctx, t, w, h);
        break;
      case 5:
        drawStep5XylemPump(ctx, t, w, h);
        break;
      case 6:
        drawStep6DarcyAquifer(ctx, t, w, h);
        break;
      case 7:
        drawStep7RiverTurbulence(ctx, t, w, h);
        break;
      case 8:
        drawStep8OceanHydration(ctx, t, w, h);
        break;
      case 9:
        drawStep9Evaporation(ctx, t, w, h);
        break;
      case 10:
        drawStep10AdiabaticAscent(ctx, t, w, h);
        break;
      case 11:
        drawStep11CloudNucleation(ctx, t, w, h);
        break;
      case 12:
        drawStep12BergeronCoalescence(ctx, t, w, h);
        break;
    }
  }

  // -------------------------------------------------------------------------
  // STEP 1: Oblate raindrop deformation + upward N2/O2 air drag + H-bond skin
  // -------------------------------------------------------------------------
  function drawStep1Raindrop(ctx, t, w, h) {
    const cx = w * 0.5;
    const cy = h * 0.48;
    const wobble = Math.sin(t * 5.2) * 3.5;

    // Upward N2 / O2 air molecules deflecting around flattened base
    for (let i = 0; i < 16; i++) {
      const lane = ((i / 15) - 0.5) * 210;
      const prog = ((t * 1.15 + i * 0.17) % 1);
      const y = h - prog * h;
      let x = cx + lane;
      const dy = y - cy;
      if (Math.abs(lane) < 62 && dy > -36 && dy < 48) {
        const push = Math.sign(lane || 1) * (1 - Math.abs(lane) / 62) * 34 * Math.exp(-Math.pow(dy / 34, 2));
        x += push;
      }
      ctx.fillStyle = i % 4 === 0 ? 'rgba(148, 163, 184, 0.55)' : 'rgba(125, 211, 252, 0.35)';
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stagnation pressure arrows pushing upward on underside
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.72)';
    ctx.lineWidth = 1.6;
    [-26, 0, 26].forEach((dx) => {
      const yStart = cy + 44;
      const yEnd = cy + 25 + Math.sin(t * 6 + dx) * 2;
      ctx.beginPath();
      ctx.moveTo(cx + dx, yStart);
      ctx.lineTo(cx + dx, yEnd);
      ctx.lineTo(cx + dx - 4, yEnd + 5);
      ctx.moveTo(cx + dx, yEnd);
      ctx.lineTo(cx + dx + 4, yEnd + 5);
      ctx.stroke();
    });

    // Hamburger-bun oblate raindrop silhouette
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 46 - wobble * 0.4, cy + 4);
    ctx.bezierCurveTo(cx - 46, cy - 30, cx + 46, cy - 30, cx + 46 + wobble * 0.4, cy + 4);
    ctx.bezierCurveTo(cx + 46, cy + 24, cx + 18, cy + 16 + wobble * 0.5, cx, cy + 18 + wobble * 0.6);
    ctx.bezierCurveTo(cx - 18, cy + 16 + wobble * 0.5, cx - 46, cy + 24, cx - 46 - wobble * 0.4, cy + 4);
    ctx.closePath();

    const grad = ctx.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, 52);
    grad.addColorStop(0, 'rgba(186, 230, 253, 0.65)');
    grad.addColorStop(0.6, 'rgba(56, 189, 248, 0.38)');
    grad.addColorStop(1, 'rgba(14, 165, 233, 0.22)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();

    // Surface tension ring of H2O molecules inside drop
    const ringCount = 6;
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2 + t * 0.35;
      const mx = cx + Math.cos(a) * 26;
      const my = cy - 2 + Math.sin(a) * 12;
      drawH2O(ctx, mx, my, 3.6, a + Math.PI * 0.5, 0.9);
    }

    // Gravity downward arrow
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, 12);
    ctx.lineTo(cx, 27);
    ctx.lineTo(cx - 4, 22);
    ctx.moveTo(cx, 27);
    ctx.lineTo(cx + 4, 22);
    ctx.stroke();

    drawLabel(ctx, 'GRAVITY (mg)', cx + 8, 22, '#7dd3fc');
    drawLabel(ctx, 'H-BOND SKIN (72.8 mN/m)', 12, 18, '#bae6fd');
    drawLabel(ctx, 'AIR STAGNATION DRAG (N₂/O₂) -> OBLATE BASE', 12, h - 9, '#fcd34d');
  }

  // -------------------------------------------------------------------------
  // STEP 2: Hydrophobic waxy leaf cuticle contact angle & splash / evaporation
  // -------------------------------------------------------------------------
  function drawStep2Canopy(ctx, t, w, h) {
    // Tilted waxy leaf surface
    const leafY1 = h * 0.66;
    const leafY2 = h * 0.84;

    ctx.fillStyle = 'rgba(22, 101, 52, 0.55)';
    ctx.beginPath();
    ctx.moveTo(20, leafY1);
    ctx.lineTo(w - 20, leafY2);
    ctx.lineTo(w - 20, leafY2 + 16);
    ctx.lineTo(20, leafY1 + 16);
    ctx.closePath();
    ctx.fill();

    // Epicuticular wax nanobumps along leaf surface
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 22; x < w - 22; x += 6) {
      const frac = (x - 20) / (w - 40);
      const ly = leafY1 + frac * (leafY2 - leafY1);
      ctx.moveTo(x, ly);
      ctx.lineTo(x + 3, ly - 3.5);
      ctx.lineTo(x + 6, ly);
    }
    ctx.stroke();

    // Animated incoming raindrop -> beaded drop -> rolling coalescence & splash mist
    const cycle = (t * 0.72) % 1;
    const hitX = w * 0.34;
    const hitY = leafY1 + ((hitX - 20) / (w - 40)) * (leafY2 - leafY1) - 12;

    if (cycle < 0.25) {
      const p = cycle / 0.25;
      const dy = 18 + p * (hitY - 18);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.beginPath();
      ctx.ellipse(hitX, dy, 9, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const p = (cycle - 0.25) / 0.75;
      // Beaded high-contact-angle drop rolling down leaf
      const rx = hitX + p * 155;
      const frac = (rx - 20) / (w - 40);
      const ry = leafY1 + frac * (leafY2 - leafY1) - 13;

      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rx, ry, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawH2O(ctx, rx, ry, 3.8, t * 2, 0.95);

      // Contact angle arc indicator near initial impact
      if (p < 0.45) {
        for (let i = 0; i < 6; i++) {
          const ang = -Math.PI * 0.18 - (i / 5) * Math.PI * 0.64;
          const dist = 16 + p * 95;
          const sx = hitX + Math.cos(ang) * dist;
          const sy = hitY + Math.sin(ang) * dist * 0.8;
          ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0, 1 - p * 2.2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Rising canopy evaporation wisps
    for (let i = 0; i < 5; i++) {
      const ep = (t * 0.5 + i * 0.21) % 1;
      const ex = 95 + i * 52 + Math.sin(t * 3 + i) * 6;
      const ey = leafY1 - 12 - ep * 62;
      drawH2O(ctx, ex, ey, 2.7, t + i, (1 - ep) * 0.72);
    }

    drawLabel(ctx, 'DIRECT CANOPY EVAPORATION', 180, 22, '#86efac');
    drawLabel(ctx, 'θ > 110° HYDROPHOBIC WAX CUTICLE -> THROUGHFALL DRIP', 12, h - 8, '#bbf7d0');
  }

  // -------------------------------------------------------------------------
  // STEP 3: Open Hexagonal Ice Ih crystal lattice & photon sublimation
  // -------------------------------------------------------------------------
  function drawStep3IceLattice(ctx, t, w, h) {
    const centers = [
      { x: 105, y: 84 },
      { x: 185, y: 84 },
      { x: 265, y: 84 },
      { x: 145, y: 120 },
      { x: 225, y: 120 }
    ];
    const r = 24;

    // Draw hexagonal tetrahedral H-bond rings (Ice Ih)
    centers.forEach((c, cIdx) => {
      const pts = [];
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        const vibX = Math.sin(t * 8 + k * 1.7 + cIdx) * 1.1;
        const vibY = Math.cos(t * 7.5 + k * 2.1 + cIdx) * 1.1;
        pts.push({ x: c.x + Math.cos(a) * r + vibX, y: c.y + Math.sin(a) * r + vibY });
      }
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.52)';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      pts.forEach((p, k) => {
        // Leave top-middle node animated for sublimation jump
        if (cIdx === 1 && k === 4) return;
        drawH2O(ctx, p.x, p.y, 3.3, k * 1.05, 0.92);
      });
    });

    // Solar photon striking lattice & sublimating surface H2O directly into gas
    const subPhase = (t * 0.55) % 1;
    const baseNodeX = 185;
    const baseNodeY = 60;

    if (subPhase < 0.35) {
      const p = subPhase / 0.35;
      const px = 70 + p * (baseNodeX - 70);
      const py = 12 + p * (baseNodeY - 12);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let s = -18; s <= 0; s += 2) {
        const qx = px + s * 0.85;
        const qy = py + s * 0.38 + Math.sin(s * 0.7 - t * 18) * 3.5;
        if (s === -18) ctx.moveTo(qx, qy);
        else ctx.lineTo(qx, qy);
      }
      ctx.stroke();
      drawH2O(ctx, baseNodeX, baseNodeY, 3.6, 0.4, 1);
    } else {
      const p = (subPhase - 0.35) / 0.65;
      const fx = baseNodeX + p * 78;
      const fy = baseNodeY - p * 46;
      drawH2O(ctx, fx, fy, 4.0, t * 5, 1 - p * 0.35);
      // Sublimation trail
      ctx.strokeStyle = `rgba(253, 224, 71, ${0.7 * (1 - p)})`;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(baseNodeX, baseNodeY);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    drawLabel(ctx, 'SOLAR PHOTON -> DIRECT SUBLIMATION (2838 kJ/kg)', 12, 17, '#fde68a');
    drawLabel(ctx, 'OPEN HEXAGONAL ICE Ih VOIDS (9% LESS DENSE)', 12, h - 8, '#bae6fd');
  }

  // -------------------------------------------------------------------------
  // STEP 4: Unsaturated soil mineral grains, adhesion films & Young-Laplace menisci
  // -------------------------------------------------------------------------
  function drawStep4SoilCapillarity(ctx, t, w, h) {
    const grains = [
      { x: 68, y: 74, rx: 32, ry: 26 },
      { x: 168, y: 66, rx: 34, ry: 27 },
      { x: 276, y: 76, rx: 36, ry: 28 },
      { x: 118, y: 124, rx: 35, ry: 22 },
      { x: 228, y: 126, rx: 34, ry: 23 }
    ];

    // Curved concave capillary water bridges (menisci) between grains
    const bridges = [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 3],
      [1, 4],
      [2, 4],
      [3, 4]
    ];
    const pulse = 0.8 + 0.2 * Math.sin(t * 2.5);

    bridges.forEach(([aIdx, bIdx]) => {
      const a = grains[aIdx];
      const b = grains[bIdx];
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.42 * pulse})`;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // Silica / clay mineral grains with negatively charged surface halo
    grains.forEach((g) => {
      // Electrostatic H2O hydration adhesion ring
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.rx + 3, g.ry + 3, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Grain interior
      const gGrad = ctx.createRadialGradient(g.x - 8, g.y - 8, 4, g.x, g.y, g.rx);
      gGrad.addColorStop(0, '#92400e');
      gGrad.addColorStop(1, '#451a03');
      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.rx, g.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      drawLabel(ctx, 'SiO₂⁻', g.x, g.y + 4, '#fde68a', 'center');
    });

    // Percolating H2O molecules wicking down/sideways through pores
    for (let i = 0; i < 8; i++) {
      const p = (t * 0.42 + i * 0.13) % 1;
      const laneX = i % 2 === 0 ? 118 + Math.sin(p * Math.PI * 2) * 18 : 222 + Math.cos(p * Math.PI * 2) * 16;
      const ly = 22 + p * (h - 36);
      drawH2O(ctx, laneX, ly, 3.2, p * 4 + i, 0.95);
    }

    drawLabel(ctx, 'CAPILLARY MENISCUS SUCTION: ΔP = 2γ / r', 12, 17, '#7dd3fc');
    drawLabel(ctx, 'AIR PORE', 330, 56, '#94a3b8', 'center');
    drawLabel(ctx, 'POLAR ADHESION TO NEGATIVE CLAY/SILICA GRAINS', 12, h - 7, '#fcd34d');
  }

  // -------------------------------------------------------------------------
  // STEP 5: Xylem cohesion-tension negative pressure chain + stomata vapor
  // -------------------------------------------------------------------------
  function drawStep5XylemPump(ctx, t, w, h) {
    // Vertical xylem conduit walls on left-center + leaf stomata release on right
    const tubeX1 = 135;
    const tubeX2 = 195;

    // Root aquaporin membrane bar near bottom
    ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
    ctx.fillRect(tubeX1 - 24, h - 34, 108, 12);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(tubeX1 - 24, h - 34, 108, 12);

    // Xylem lignified walls
    ctx.fillStyle = 'rgba(14, 116, 144, 0.22)';
    ctx.fillRect(tubeX1, 28, tubeX2 - tubeX1, h - 62);
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tubeX1, 28);
    ctx.lineTo(tubeX1, h - 34);
    ctx.moveTo(tubeX2, 28);
    ctx.lineTo(tubeX2, h - 34);
    ctx.stroke();

    // Unbroken hydrogen-bonded chain of H2O molecules rising under negative tension
    const chainCount = 6;
    const offset = (t * 28) % 18;
    const midX = (tubeX1 + tubeX2) * 0.5;
    let prevY = null;
    for (let i = 0; i < chainCount; i++) {
      const y = h - 36 - i * 18 - offset;
      if (y < 30) continue;
      if (prevY !== null) {
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.72)';
        ctx.setLineDash([2, 2]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(midX, prevY);
        ctx.lineTo(midX, y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      drawH2O(ctx, midX + Math.sin(i + t * 2) * 3, y, 4.0, -Math.PI * 0.5, 0.95);
      prevY = y;
    }

    // Stomata guard cells at top releasing vapor out to right
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(tubeX1 - 8, 28, 14, 7, 0.2, 0, Math.PI * 2);
    ctx.ellipse(tubeX2 + 8, 28, 14, 7, -0.2, 0, Math.PI * 2);
    ctx.stroke();

    // Vapor molecules escaping stomatal pore
    for (let i = 0; i < 6; i++) {
      const p = (t * 0.65 + i * 0.17) % 1;
      const vx = midX + 20 + p * 145;
      const vy = 32 - Math.sin(p * Math.PI) * 14 + (i % 3 - 1) * 14 * p;
      drawH2O(ctx, vx, vy, 3.0, t * 3 + i, 1 - p * 0.75);
    }

    // Upward negative-pressure tension arrow
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(96, h - 42);
    ctx.lineTo(96, 38);
    ctx.lineTo(91, 45);
    ctx.moveTo(96, 38);
    ctx.lineTo(101, 45);
    ctx.stroke();

    drawLabel(ctx, 'TENSION', 18, 68, '#6ee7b7');
    drawLabel(ctx, '-2 MPa', 22, 82, '#a7f3d0');
    drawLabel(ctx, 'STOMATAL VAPOR ->', 225, 22, '#86efac');
    drawLabel(ctx, 'AQUAPORIN ROOT FILTER', 216, h - 24, '#6ee7b7');
    drawLabel(ctx, 'UNBROKEN H-BOND PULL (ZERO MECHANICAL PUMP)', 12, h - 6, '#bae6fd');
  }

  // -------------------------------------------------------------------------
  // STEP 6: Saturated sandstone aquifer laminar Darcy streamlines & hydraulic head
  // -------------------------------------------------------------------------
  function drawStep6DarcyAquifer(ctx, t, w, h) {
    // Sloping hydraulic head gradient line at top
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.65)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(16, 26);
    ctx.lineTo(w - 16, 52);
    ctx.stroke();
    ctx.setLineDash([]);

    // Saturated water background tint below hydraulic head
    ctx.fillStyle = 'rgba(13, 148, 136, 0.2)';
    ctx.beginPath();
    ctx.moveTo(16, 26);
    ctx.lineTo(w - 16, 52);
    ctx.lineTo(w - 16, h - 20);
    ctx.lineTo(16, h - 20);
    ctx.closePath();
    ctx.fill();

    // Sandstone rock grains
    const rocks = [
      { x: 64, y: 66, r: 16 },
      { x: 132, y: 58, r: 15 },
      { x: 204, y: 74, r: 18 },
      { x: 282, y: 68, r: 15 },
      { x: 340, y: 84, r: 14 },
      { x: 96, y: 108, r: 17 },
      { x: 174, y: 112, r: 15 },
      { x: 248, y: 110, r: 17 },
      { x: 316, y: 116, r: 14 }
    ];

    // Laminar creeping Stokes / Darcy streamlines winding smoothly between grains
    const streamY = [46, 86, 126];
    streamY.forEach((baseY, sIdx) => {
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 14; x <= w - 14; x += 6) {
        const wave =
          Math.sin(x * 0.045 + sIdx * 2.1) * 9 +
          ((x - 14) / (w - 28)) * 12;
        const y = Math.min(h - 24, Math.max(34, baseY + wave));
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Slowly creeping Darcy flow tracer dots
      for (let k = 0; k < 4; k++) {
        const px = 14 + (((t * 34 + k * 90 + sIdx * 30) % (w - 28)));
        const wave =
          Math.sin(px * 0.045 + sIdx * 2.1) * 9 +
          ((px - 14) / (w - 28)) * 12;
        const py = Math.min(h - 24, Math.max(34, baseY + wave));
        ctx.fillStyle = '#5eead4';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    rocks.forEach((rk) => {
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, rk.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Impermeable shale floor
    ctx.fillStyle = 'rgba(51, 65, 85, 0.75)';
    ctx.fillRect(0, h - 20, w, 20);

    drawLabel(ctx, 'HYDRAULIC HEAD GRADIENT (Δh) -> DARCY q = −K∇h', 12, 16, '#5eead4');
    drawLabel(ctx, 'IMPERMEABLE CONFINING SHALE BED', 12, h - 6, '#cbd5e1');
  }

  // -------------------------------------------------------------------------
  // STEP 7: Turbulent river Kolmogorov eddy cascade & bedload saltation
  // -------------------------------------------------------------------------
  function drawStep7RiverTurbulence(ctx, t, w, h) {
    // Water column
    const waterGrad = ctx.createLinearGradient(0, 26, 0, h - 26);
    waterGrad.addColorStop(0, 'rgba(14, 165, 233, 0.36)');
    waterGrad.addColorStop(1, 'rgba(3, 105, 161, 0.55)');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(0, 28, w, h - 54);

    // Animated rippling free surface
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = 28 + Math.sin(x * 0.055 - t * 4.5) * 3;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Logarithmic shear velocity profile on left
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.6;
    [42, 62, 82, 102].forEach((y, idx) => {
      const len = 54 - idx * 12;
      ctx.beginPath();
      ctx.moveTo(14, y);
      ctx.lineTo(14 + len, y);
      ctx.lineTo(14 + len - 5, y - 3);
      ctx.moveTo(14 + len, y);
      ctx.lineTo(14 + len - 5, y + 3);
      ctx.stroke();
    });

    // Rotating Kolmogorov cascade eddies (large -> medium -> small)
    const eddies = [
      { x: 145, y: 66, r: 22, spd: 2.2 },
      { x: 222, y: 74, r: 15, spd: -3.4 },
      { x: 280, y: 62, r: 10, spd: 5.0 },
      { x: 325, y: 78, r: 7, spd: -6.8 }
    ];
    eddies.forEach((ed) => {
      ctx.save();
      ctx.translate(ed.x, ed.y);
      ctx.rotate(t * ed.spd);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, ed.r, 0.2, Math.PI * 1.72);
      ctx.stroke();
      ctx.restore();
    });

    // Riverbed + hopping saltating sand/pebble grains
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, h - 26, w, 26);

    for (let i = 0; i < 7; i++) {
      const prog = (t * 0.78 + i * 0.145) % 1;
      const gx = 78 + prog * (w - 94);
      const hop = Math.abs(Math.sin(prog * Math.PI * 5)) * 18;
      const gy = h - 29 - hop;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(gx, gy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, 'TURBULENT EDDY CASCADE (mgh -> SHEAR & HEAT)', 12, 16, '#7dd3fc');
    drawLabel(ctx, 'BEDLOAD SALTATION (τ = ρgRS)', 12, h - 8, '#fde68a');
  }

  // -------------------------------------------------------------------------
  // STEP 8: Ocean Na+ / Cl- hydration shells & bursting sea-salt bubbles
  // -------------------------------------------------------------------------
  function drawStep8OceanHydration(ctx, t, w, h) {
    // Ocean wave line
    const surfY = 52;
    ctx.fillStyle = 'rgba(30, 58, 138, 0.42)';
    ctx.fillRect(0, surfY, w, h - surfY);

    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = surfY + Math.sin(x * 0.05 - t * 3.2) * 3.5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Na+ Cation with oriented H2O hydration cage (Oxygen facing inward)
    const naX = 112;
    const naY = 100;
    ctx.fillStyle = '#a78bfa';
    ctx.beginPath();
    ctx.arc(naX, naY, 11, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'Na⁺', naX, naY + 4, '#0f172a', 'center');

    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + t * 0.45;
      const hx = naX + Math.cos(a) * 26;
      const hy = naY + Math.sin(a) * 26;
      // Oxygen inward -> hydrogens pointing outward along angle a
      drawH2O(ctx, hx, hy, 3.6, a, 0.95);
    }

    // Cl- Anion with oriented H2O hydration cage (Hydrogens facing inward)
    const clX = 248;
    const clY = 100;
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(clX, clY, 12.5, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, 'Cl⁻', clX, clY + 4, '#0f172a', 'center');

    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - t * 0.4;
      const hx = clX + Math.cos(a) * 28;
      const hy = clY + Math.sin(a) * 28;
      // Hydrogens facing inward -> angle a + PI
      drawH2O(ctx, hx, hy, 3.6, a + Math.PI, 0.95);
    }

    // Bursting wave bubble ejecting sea-salt CCN aerosol crystal upward
    const bPhase = (t * 0.85) % 1;
    const bx = 326;
    if (bPhase < 0.35) {
      const p = bPhase / 0.35;
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(bx, surfY + 26 * (1 - p), 5 + p * 3, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const p = (bPhase - 0.35) / 0.65;
      const sy = surfY - p * 38;
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(bx - 3, sy - 3, 6, 6);
      ctx.fillStyle = 'rgba(186, 230, 253, 0.7)';
      ctx.beginPath();
      ctx.arc(bx - 12 * p, sy + 6, 2, 0, Math.PI * 2);
      ctx.arc(bx + 12 * p, sy + 4, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, 'WAVE BUBBLE -> NaCl AEROSOL', 198, 17, '#e2e8f0');
    drawLabel(ctx, 'ORIENTED H₂O DIPOLE HYDRATION SHELLS', 12, h - 7, '#a5b4fc');
  }

  // -------------------------------------------------------------------------
  // STEP 9: Solar photons breaking liquid H-bonds -> Maxwell-Boltzmann tail escape
  // -------------------------------------------------------------------------
  function drawStep9Evaporation(ctx, t, w, h) {
    const surfY = 86;

    // Liquid water ocean body
    ctx.fillStyle = 'rgba(14, 116, 144, 0.38)';
    ctx.fillRect(0, surfY, w, h - surfY);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, surfY);
    ctx.lineTo(w, surfY);
    ctx.stroke();

    // Incoming golden solar photon wave-packets from upper-left (well clear of top label)
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.9 + i * 0.33) % 1;
      const px = 28 + i * 52 + p * 60;
      const py = 36 + p * (surfY - 36);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let s = -14; s <= 0; s += 2) {
        const qx = px + s * 0.7;
        const qy = py + s * 0.7 + Math.sin(s * 0.8 - t * 18) * 3.0;
        if (s === -14) ctx.moveTo(qx, qy);
        else ctx.lineTo(qx, qy);
      }
      ctx.stroke();
    }

    // Liquid H-bonded cluster vibrating beneath surface
    const liqNodes = [
      { x: 56, y: 112 },
      { x: 108, y: 106 },
      { x: 162, y: 116 },
      { x: 214, y: 108 }
    ];
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.5)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    for (let i = 0; i < liqNodes.length - 1; i++) {
      ctx.moveTo(liqNodes[i].x, liqNodes[i].y);
      ctx.lineTo(liqNodes[i + 1].x, liqNodes[i + 1].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    liqNodes.forEach((n, i) => {
      drawH2O(ctx, n.x + Math.sin(t * 7 + i) * 2.5, n.y + Math.cos(t * 6 + i) * 2, 3.8, t + i, 0.9);
    });

    // High-energy tail H2O molecules snapping free into gas phase (staying below top caption)
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.65 + i * 0.34) % 1;
      const ex = 110 + i * 55 + Math.sin(p * 4 + i) * 10;
      const ey = surfY - 6 - p * 54;
      if (p < 0.25) {
        ctx.strokeStyle = `rgba(251, 191, 36, ${1 - p * 4})`;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(ex, surfY + 8);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      drawH2O(ctx, ex, ey, 3.9, t * 4 + i, 1 - p * 0.25);
    }

    // Mini Maxwell-Boltzmann energy tail inset on right
    const bx = 262;
    const by = 128;
    const bw = 104;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    // Bell-skewed Maxwell-Boltzmann curve with highlighted golden escape tail
    ctx.beginPath();
    for (let u = 0; u <= 1; u += 0.04) {
      const pdf = Math.pow(u, 1.6) * Math.exp(-u * u * 5.2) * 145;
      const cx = bx + u * bw;
      const cy = by - pdf;
      if (u === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Escape threshold line (>0.45 eV)
    const threshX = bx + bw * 0.66;
    ctx.strokeStyle = '#fbbf24';
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(threshX, by);
    ctx.lineTo(threshX, by - 36);
    ctx.stroke();
    ctx.setLineDash([]);

    drawLabel(ctx, 'SOLAR hν -> SNAP H-BONDS (+2260 kJ/kg)', 12, 16, '#fde68a');
    drawLabel(ctx, 'TAIL >0.45eV', bx + 26, by - 39, '#fbbf24');
    drawLabel(ctx, 'REMAINING OCEAN COOLS (EVAPORATIVE COOLING)', 12, h - 7, '#7dd3fc');
  }

  // -------------------------------------------------------------------------
  // STEP 10: Rising air parcel expansion (P dV adiabatic cooling) + 18u vs 28u
  // -------------------------------------------------------------------------
  function drawStep10AdiabaticAscent(ctx, t, w, h) {
    // Rising expanding air parcel on left
    const p = (t * 0.35) % 1;
    const parcelY = h - 34 - p * (h - 76);
    const parcelR = 22 + p * 22;
    const parcelX = 112;

    // Color shifts from warm amber-violet -> cool crisp cyan as T drops (-9.8 C/km)
    const coolR = Math.round(251 * (1 - p) + 56 * p);
    const coolG = Math.round(146 * (1 - p) + 189 * p);
    const coolB = Math.round(60 * (1 - p) + 248 * p);

    ctx.fillStyle = `rgba(${coolR}, ${coolG}, ${coolB}, 0.2)`;
    ctx.strokeStyle = `rgb(${coolR}, ${coolG}, ${coolB})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(parcelX, parcelY, parcelR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    // Outward P dV expansion work arrows
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.68)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(parcelX + Math.cos(a) * (parcelR - 3), parcelY + Math.sin(a) * (parcelR - 3));
      ctx.lineTo(parcelX + Math.cos(a) * (parcelR + 8), parcelY + Math.sin(a) * (parcelR + 8));
      ctx.stroke();
    }

    // Light H2O (18u) vs Heavy N2 (28u) inside parcel
    drawH2O(ctx, parcelX - 8, parcelY - 5, 3.4, t * 2, 0.95);
    drawH2O(ctx, parcelX + 10, parcelY + 4, 3.4, -t * 2, 0.95);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.arc(parcelX + 4, parcelY - 10, 4.2, 0, Math.PI * 2);
    ctx.arc(parcelX - 10, parcelY + 9, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Clausius-Clapeyron Saturation Curve on right side
    const gx = 216;
    const gy = h - 28;
    const gw = 146;
    const gh = 86;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    // Exponential e_s(T) curve
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let u = 0; u <= 1; u += 0.04) {
      const x = gx + u * gw;
      const y = gy - Math.exp(u * 2.5 - 2.5) * gh;
      if (u === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Moving cooling parcel state point hitting saturation curve (LCL = 100% RH)
    const dotX = gx + (1 - p * 0.62) * gw;
    const dotY = gy - 0.38 * gh;
    ctx.fillStyle = p > 0.85 ? '#ffffff' : '#38bdf8';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    drawLabel(ctx, 'LCL 100% RH', gx + 4, gy - gh + 10, '#c4b5fd');
    drawLabel(ctx, 'T DROPS (-9.8°C/km)', gx + 20, gy + 13, '#cbd5e1');
    drawLabel(ctx, 'H₂O (18u) < N₂ (28u) BUOYANT LIFT + P·dV COOLING', 12, 16, '#c4b5fd');
  }

  // -------------------------------------------------------------------------
  // STEP 11: Sea-salt/dust CCN core nucleating cloud droplet + latent heat + Mie light
  // -------------------------------------------------------------------------
  function drawStep11CloudNucleation(ctx, t, w, h) {
    const cx = w * 0.46;
    const cy = h * 0.54;
    const growth = (t * 0.42) % 1;
    const dropR = 14 + growth * 26;

    // Outward warm latent-heat ripples released as H-bonds re-form
    for (let k = 0; k < 3; k++) {
      const rp = (t * 0.7 + k * 0.33) % 1;
      ctx.strokeStyle = `rgba(251, 146, 60, ${(1 - rp) * 0.6})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, dropR + rp * 44, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Growing water droplet shell
    const dGrad = ctx.createRadialGradient(cx - 6, cy - 6, 4, cx, cy, dropR);
    dGrad.addColorStop(0, 'rgba(226, 232, 240, 0.52)');
    dGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.36)');
    dGrad.addColorStop(1, 'rgba(186, 230, 253, 0.65)');
    ctx.fillStyle = dGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, dropR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Central hygroscopic sea-salt / dust CCN crystal
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(cx - 5.5, cy - 5.5, 11, 11);
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - 5.5, cy - 5.5, 11, 11);

    // Vapor H2O molecules streaming inward onto the droplet
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      const vp = 1 - ((t * 0.8 + i * 0.14) % 1);
      const dist = dropR + 6 + vp * 48;
      drawH2O(ctx, cx + Math.cos(a) * dist, cy + Math.sin(a) * dist, 3.2, a + Math.PI, 0.9);
    }

    // Mie scattering of white sunlight on right
    const sunX = w - 68;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(w - 14, 24);
    ctx.lineTo(cx + dropR + 6, cy - 8);
    ctx.stroke();

    ['#fb7185', '#4ade80', '#38bdf8'].forEach((col, i) => {
      const ang = -0.5 + i * 0.55;
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx + dropR + 6, cy - 8);
      ctx.lineTo(sunX + Math.cos(ang) * 44, cy - 8 + Math.sin(ang) * 34);
      ctx.stroke();
    });

    drawLabel(ctx, 'SALT / DUST CCN -> KÖHLER ACTIVATION', 12, 16, '#f8fafc');
    drawLabel(ctx, 'MIE WHITE', w - 76, 46, '#ffffff');
    drawLabel(ctx, 'LATENT HEAT RELEASED (+2260 kJ/kg) FUELS UPDRAFT', 12, h - 7, '#fdba74');
  }

  // -------------------------------------------------------------------------
  // STEP 12: Split Bergeron-Findeisen (T<0°C) & Collision-Coalescence (T>0°C)
  // -------------------------------------------------------------------------
  function drawStep12BergeronCoalescence(ctx, t, w, h) {
    const midX = w * 0.52;

    // Vertical divider between Cold Ice Process (left) and Warm Coalescence (right)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(midX, 20);
    ctx.lineTo(midX, h - 18);
    ctx.stroke();
    ctx.setLineDash([]);

    // LEFT HALF: Wegener-Bergeron-Findeisen (T < 0°C)
    const iceX = midX * 0.5;
    const iceY = h * 0.55;
    const crystalScale = 14 + ((t * 0.45) % 1) * 13;

    // 6-pointed dendritic snowflake growing in center
    ctx.save();
    ctx.translate(iceX, iceY);
    ctx.rotate(t * 0.25);
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const ex = Math.cos(a) * crystalScale;
      const ey = Math.sin(a) * crystalScale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ex, ey);
      // Small dendrite arms
      const bx = Math.cos(a) * crystalScale * 0.58;
      const by = Math.sin(a) * crystalScale * 0.58;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a + 0.6) * crystalScale * 0.34, by + Math.sin(a + 0.6) * crystalScale * 0.34);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(a - 0.6) * crystalScale * 0.34, by + Math.sin(a - 0.6) * crystalScale * 0.34);
      ctx.stroke();
    }
    ctx.restore();

    // Shrinking supercooled liquid droplets feeding vapor straight onto the ice crystal
    const superPts = [
      { x: iceX - 58, y: iceY - 26 },
      { x: iceX + 58, y: iceY - 24 },
      { x: iceX - 52, y: iceY + 30 },
      { x: iceX + 54, y: iceY + 28 }
    ];
    const shrink = 1 - ((t * 0.45) % 1) * 0.55;
    superPts.forEach((sp, i) => {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.65)';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 7 * shrink, 0, Math.PI * 2);
      ctx.fill();

      // Vapor molecule migrating from supercooled liquid -> ice crystal
      const vp = (t * 0.85 + i * 0.25) % 1;
      const vx = sp.x + (iceX - sp.x) * vp;
      const vy = sp.y + (iceY - sp.y) * vp;
      ctx.fillStyle = '#c084fc';
      ctx.beginPath();
      ctx.arc(vx, vy, 2.3, 0, Math.PI * 2);
      ctx.fill();
    });

    // RIGHT HALF: Warm Collision-Coalescence collector drop plunging downward
    const colX = midX + (w - midX) * 0.5;
    const dropProg = (t * 0.62) % 1;
    const colY = 34 + dropProg * (h - 62);
    const colR = 7 + dropProg * 11;

    // Tiny cloud droplets waiting in path
    const cloudlets = [
      { dx: -16, y: 54 },
      { dx: 12, y: 70 },
      { dx: -6, y: 88 },
      { dx: 15, y: 104 },
      { dx: -12, y: 118 }
    ];
    cloudlets.forEach((cl) => {
      if (colY < cl.y + 4) {
        ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
        ctx.beginPath();
        ctx.arc(colX + cl.dx, cl.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Collector drop growing as it sweeps cloudlets
    ctx.fillStyle = 'rgba(192, 132, 252, 0.55)';
    ctx.strokeStyle = '#e9d5ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(colX, colY, colR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawLabel(ctx, 'BERGERON ICE (<0°C)', 12, 16, '#bae6fd');
    drawLabel(ctx, 'COALESCENCE (>0°C)', midX + 10, 16, '#e9d5ff');
    drawLabel(ctx, '10⁶× VOLUME LEAP -> GRAVITY DEFEATS UPDRAFT -> RAIN', 12, h - 6, '#d8b4fe');
  }

  return { draw };
})();
