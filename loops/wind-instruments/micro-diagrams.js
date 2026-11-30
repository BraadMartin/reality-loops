/* ============================================================================
   WIND INSTRUMENTS — 10 BESPOKE INSTRUMENT-AWARE BASE-REALITY MICRO-DIAGRAMS
   High-clarity 2D Canvas animations rendered at retina DPR in the sidebar,
   dynamically reflecting the active instrument & live musical note state.
   ============================================================================ */

window.WIND_DIAGRAMS = (() => {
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

  function drawLabel(ctx, text, x, y, color = '#bae6fd', align = 'left', size = 10) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = `600 ${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function draw(ctx, stepId, t, w, h, inst, noteState) {
    drawGrid(ctx, w, h);
    const note = noteState || (inst && inst.phrase && inst.phrase[0]) || {
      concert: 'F₄',
      freqHz: 349.2,
      partial: 4,
      valves: [0, 0, 0],
      thumbBb: false,
      slidePos: 1,
      slideExtM: 0,
      tubeLengthM: 2.0,
      pressureKPa: 3.5,
      flowLps: 0.25,
      tongueArch: 0.5,
      lipApertureMm: 1.1,
      breathPhase: 0.5,
      tongueRelease: 0
    };

    switch (stepId) {
      case 1:
        drawStep1Lungs(ctx, t, w, h, inst, note);
        break;
      case 2:
        drawStep2VocalTract(ctx, t, w, h, inst, note);
        break;
      case 3:
        drawStep3Embouchure(ctx, t, w, h, inst, note);
        break;
      case 4:
        drawStep4Mechanism(ctx, t, w, h, inst, note);
        break;
      case 5:
        drawStep5StandingWave(ctx, t, w, h, inst, note);
        break;
      case 6:
        drawStep6BellRadiation(ctx, t, w, h, inst, note);
        break;
      case 7:
        drawStep7Cochlea(ctx, t, w, h, inst, note);
        break;
      case 8:
        drawStep8AuditoryNerve(ctx, t, w, h, inst, note);
        break;
      case 9:
        drawStep9CorticalLoop(ctx, t, w, h, inst, note);
        break;
      case 10:
        drawStep10MotorMuscles(ctx, t, w, h, inst, note);
        break;
    }
  }

  // -------------------------------------------------------------------------
  // STEP 1: Boyle's Law — Thoracic cavity, diaphragm dome & N2/O2 molecules
  // -------------------------------------------------------------------------
  function drawStep1Lungs(ctx, t, w, h, inst, note) {
    // Breath cycle: brief inhale, sustained pressurized exhale
    const cycle = (t * 0.28) % 1;
    const isInhale = cycle < 0.22;
    const fillFrac = isInhale ? cycle / 0.22 : 1 - (cycle - 0.22) / 0.78;
    const lungDrop = fillFrac * 18;

    // Trachea at top
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(106, 16);
    ctx.lineTo(106, 44);
    ctx.moveTo(126, 16);
    ctx.lineTo(126, 44);
    ctx.stroke();

    // Left & Right Lung Lobes
    const lungTop = 44;
    const lungBot = 104 + lungDrop;
    const lungW = 54 + fillFrac * 10;

    [-1, 1].forEach((side) => {
      const lx = 116 + side * (16 + lungW * 0.42);
      const grad = ctx.createRadialGradient(lx, (lungTop + lungBot) * 0.5, 4, lx, (lungTop + lungBot) * 0.5, 46);
      grad.addColorStop(0, isInhale ? 'rgba(56, 189, 248, 0.34)' : 'rgba(251, 191, 36, 0.26)');
      grad.addColorStop(1, 'rgba(14, 34, 66, 0.16)');
      ctx.fillStyle = grad;
      ctx.strokeStyle = isInhale ? '#38bdf8' : '#7dd3fc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(lx, (lungTop + lungBot) * 0.5, lungW * 0.48, (lungBot - lungTop) * 0.5, side * -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Diaphragm muscle dome underneath
    const diaphY = lungBot + 10;
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(46, diaphY + 8);
    ctx.quadraticCurveTo(116, diaphY - 12 + fillFrac * 8, 186, diaphY + 8);
    ctx.stroke();

    // Thermal N2 & O2 molecules bouncing inside lungs + rushing up trachea during exhale
    const molCount = 26;
    const pressureNorm = Math.min(1, (note.pressureKPa || 3.5) / 10);
    for (let i = 0; i < molCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const speed = 2.6 + pressureNorm * 3.5;
      const mx = 116 + side * (22 + ((i * 19) % 34)) + Math.sin(t * speed + i * 2.1) * 9;
      const my = lungTop + 12 + ((i * 29) % Math.max(20, lungBot - lungTop - 18)) + Math.cos(t * (speed + 0.8) + i) * 7;
      ctx.fillStyle = i % 5 === 0 ? '#fbbf24' : '#7dd3fc';
      ctx.beginPath();
      ctx.arc(mx, my, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Trachea jet arrows
    for (let j = 0; j < 4; j++) {
      const p = (t * (isInhale ? -1.4 : 2.0) + j * 0.25 + 4) % 1;
      const ay = 44 - p * 30;
      ctx.fillStyle = isInhale ? '#38bdf8' : '#fde047';
      ctx.beginPath();
      ctx.arc(116 + Math.sin(j * 3 + t * 5) * 3, ay, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Right side: Live Pressure (kPa) & Volumetric Flow (L/s) Bar Gauges
    const gx = 216;
    drawLabel(ctx, 'ALVEOLAR ΔP', gx, 34, '#93c5fd', 'left', 9.5);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.fillRect(gx, 40, 146, 14);
    ctx.strokeRect(gx, 40, 146, 14);

    const pFrac = isInhale ? 0.12 : Math.min(1, (note.pressureKPa || 3.5) / 10.5);
    ctx.fillStyle = inst.accent;
    ctx.fillRect(gx + 2, 42, 142 * pFrac, 10);
    drawLabel(ctx, isInhale ? '−0.4 kPa (INHALE)' : `+${(note.pressureKPa || 3.5).toFixed(1)} kPa`, gx + 146, 34, '#f8fafc', 'right', 9.5);

    drawLabel(ctx, 'FLOW RATE', gx, 74, '#93c5fd', 'left', 9.5);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.35)';
    ctx.fillRect(gx, 80, 146, 14);
    ctx.strokeRect(gx, 80, 146, 14);

    const fFrac = isInhale ? 0.85 : Math.min(1, (note.flowLps || 0.25) / 0.85);
    ctx.fillStyle = '#2dd4bf';
    ctx.fillRect(gx + 2, 82, 142 * fFrac, 10);
    drawLabel(ctx, `${(note.flowLps || 0.25).toFixed(2)} L/s`, gx + 146, 74, '#f8fafc', 'right', 9.5);

    // PV = nRT readout
    drawLabel(ctx, `P·V = nRT (${inst.name.toUpperCase()})`, gx, 118, '#cbd5e1', 'left', 9.5);
    drawLabel(ctx, isInhale ? 'DIAPHRAGM DESCENDS (V↑ P↓)' : 'ABS + RECOIL COMPRESS (V↓ P↑)', gx, 134, isInhale ? '#38bdf8' : '#fbbf24', 'left', 9);
    drawLabel(ctx, 'DIAPHRAGM', 116, Math.min(h - 6, diaphY + 21), '#fda4af', 'center', 9);
  }

  // -------------------------------------------------------------------------
  // STEP 2: Sagittal Vocal Tract — Tongue Arch, Velum & Articulation Jet
  // -------------------------------------------------------------------------
  function drawStep2VocalTract(ctx, t, w, h, inst, note) {
    const arch = note.tongueArch || 0.5;
    const attackPulse = Math.max(0, 1 - ((t * 1.1) % 1) * 5); // periodic tongue release

    // Upper palate & velum wall
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(42, 142);
    ctx.lineTo(42, 54);
    ctx.quadraticCurveTo(46, 26, 128, 26); // soft palate / velum sealed high
    ctx.quadraticCurveTo(222, 26, 278, 52); // hard palate to alveolar ridge
    ctx.lineTo(298, 62); // upper teeth / lip
    ctx.stroke();

    // Lower pharyngeal wall & jaw floor
    ctx.beginPath();
    ctx.moveTo(86, 142);
    ctx.lineTo(86, 106);
    ctx.lineTo(298, 92); // lower lip
    ctx.stroke();

    // Sculpted Arched Tongue (moves higher for high notes / Trumpet "ee", lower for Trombone "aw")
    const tonguePeakY = 98 - arch * 44;
    const tipOffset = attackPulse * 14;
    ctx.fillStyle = 'rgba(251, 113, 133, 0.28)';
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(96, 134);
    ctx.quadraticCurveTo(118, tonguePeakY + 8, 178, tonguePeakY);
    ctx.quadraticCurveTo(234, tonguePeakY - 2, 276 - tipOffset * 0.4, 72 - tipOffset * 0.9); // tongue tip
    ctx.quadraticCurveTo(256, 108, 185, 118);
    ctx.lineTo(96, 134);
    ctx.fill();
    ctx.stroke();

    // Mouthpiece receiver at right
    ctx.strokeStyle = inst.accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(304, 58);
    ctx.lineTo(356, 70);
    ctx.moveTo(304, 96);
    ctx.lineTo(356, 84);
    ctx.stroke();

    // Accelerating Laminar Streamlines through the palatal constriction (A1*v1 = A2*v2)
    for (let s = 0; s < 4; s++) {
      const frac = (s + 0.5) / 4;
      ctx.strokeStyle = `rgba(45, 212, 191, ${0.35 + frac * 0.35})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let x = 58; x <= 340; x += 6) {
        let topY = 34;
        let botY = 128;
        if (x < 95) {
          topY = 38 + (95 - x) * 0.2;
          botY = 132;
        } else if (x < 285) {
          const u = (x - 95) / 190;
          topY = 30 + u * 28;
          botY = tonguePeakY - 4 + Math.pow(u - 0.45, 2) * 32;
        } else {
          topY = 66;
          botY = 88;
        }
        const y = topY + (botY - topY) * frac;
        if (x === 58) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Moving air velocity particles (faster through narrow constriction!)
      const prog = ((t * (1.2 + arch * 1.1) + s * 0.25) % 1);
      const px = 58 + prog * 286;
      const u = Math.max(0, Math.min(1, (px - 95) / 190));
      const py = px < 95
        ? 60 + s * 16
        : px < 285
          ? (30 + u * 28) + ((tonguePeakY - 4 + Math.pow(u - 0.45, 2) * 32) - (30 + u * 28)) * frac
          : 72 + s * 3;
      ctx.fillStyle = '#99f6e4';
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    const vowel = arch > 0.65 ? '“EE” (HIGH JET)' : arch > 0.42 ? '“OO” (FOCUSED)' : '“AW/OH” (WIDE)';
    drawLabel(ctx, 'VELUM SEALED', 102, 18, '#93c5fd', 'left', 9.5);
    drawLabel(ctx, `VOICING: ${vowel}`, w - 12, 18, '#2dd4bf', 'right', 9.5);
    drawLabel(ctx, 'TONGUE ARCH (A₁v₁ = A₂v₂)', 176, h - 10, '#fda4af', 'center', 9.5);
    drawLabel(ctx, 'LARYNX', 64, h - 10, '#7dd3fc', 'center', 9);
  }

  // -------------------------------------------------------------------------
  // STEP 3: Embouchure & Bernoulli Lip Oscillation + Exact Mouthpiece Profile
  // -------------------------------------------------------------------------
  function drawStep3Embouchure(ctx, t, w, h, inst, note) {
    const buzzSpeed = 8 + (note.freqHz / 120) * 6;
    const lipOpen = 0.5 + 0.5 * Math.sin(t * buzzSpeed); // 0 = closed, 1 = open
    const maxGap = inst.id === 'trombone' ? 14 : inst.id === 'french-horn' ? 9 : 8;
    const gap = 1.5 + lipOpen * maxGap;
    const cy = h * 0.5;

    // Mouthpiece cross-section adapted to active instrument!
    const mpX = 165;
    const profile = inst.specs.mouthpieceProfile; // 'funnel' | 'cup' | 'deep-bowl'
    const rimHalf = profile === 'deep-bowl' ? 46 : profile === 'funnel' ? 32 : 30;
    const throatHalf = profile === 'deep-bowl' ? 11 : profile === 'funnel' ? 7 : 6;

    // Brass mouthpiece upper & lower walls
    ctx.fillStyle = 'rgba(234, 179, 8, 0.22)';
    ctx.strokeStyle = inst.accent;
    ctx.lineWidth = 2.4;

    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(mpX, cy + dir * (rimHalf + 11));
      ctx.lineTo(mpX, cy + dir * rimHalf);
      if (profile === 'funnel') {
        // French horn deep conical V-funnel
        ctx.lineTo(mpX + 74, cy + dir * throatHalf);
      } else if (profile === 'cup') {
        // Trumpet hemispherical bowl + crisp shoulder
        ctx.quadraticCurveTo(mpX + 46, cy + dir * (rimHalf * 0.92), mpX + 54, cy + dir * throatHalf);
        ctx.lineTo(mpX + 74, cy + dir * throatHalf);
      } else {
        // Trombone deep U/V bowl
        ctx.bezierCurveTo(
          mpX + 26, cy + dir * rimHalf,
          mpX + 56, cy + dir * (rimHalf * 0.62),
          mpX + 74, cy + dir * throatHalf
        );
      }
      ctx.lineTo(w - 18, cy + dir * (throatHalf + 6)); // expanding backbore
      ctx.lineTo(w - 18, cy + dir * (rimHalf + 11));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Vibrating Upper & Lower Lip Tissue (Orbicularis Oris)
    const lipShift = lipOpen * 6;
    ctx.fillStyle = 'rgba(251, 113, 133, 0.42)';
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;

    // Upper lip
    ctx.beginPath();
    ctx.moveTo(42, cy - rimHalf - 8);
    ctx.lineTo(mpX - 4, cy - rimHalf + 2);
    ctx.quadraticCurveTo(mpX + 12 + lipShift, cy - gap - 6, mpX + 8 + lipShift, cy - gap);
    ctx.quadraticCurveTo(mpX - 18, cy - gap - 2, 42, cy - gap - 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lower lip
    ctx.beginPath();
    ctx.moveTo(42, cy + rimHalf + 8);
    ctx.lineTo(mpX - 4, cy + rimHalf - 2);
    ctx.quadraticCurveTo(mpX + 10 + lipShift * 0.7, cy + gap + 6, mpX + 6 + lipShift * 0.7, cy + gap);
    ctx.quadraticCurveTo(mpX - 18, cy + gap + 2, 42, cy + gap + 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Bernoulli low-pressure core inside slit
    if (lipOpen > 0.25) {
      const bGrad = ctx.createRadialGradient(mpX + 6, cy, 2, mpX + 6, cy, 24);
      bGrad.addColorStop(0, 'rgba(56, 189, 248, 0.65)');
      bGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(mpX + 6, cy, 24, 0, Math.PI * 2);
      ctx.fill();
    }

    // Periodic AC acoustic pressure puffs shooting down the throat & backbore!
    for (let p = 0; p < 5; p++) {
      const prog = ((t * 1.85 + p * 0.2) % 1);
      const px = mpX + 14 + prog * (w - mpX - 34);
      const r = 4 + prog * 7;
      ctx.fillStyle = `rgba(251, 191, 36, ${0.85 * (1 - prog * 0.65)})`;
      ctx.beginPath();
      ctx.ellipse(px, cy, 3.5, Math.min(throatHalf + 2, r), 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Incoming steady DC mouth air molecules on left
    for (let i = 0; i < 8; i++) {
      const prog = ((t * 1.4 + i * 0.125) % 1);
      const mx = 16 + prog * 130;
      const my = cy + ((i % 4) - 1.5) * 9 * (1 - prog * 0.6);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(mx, my, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, 'DC MOUTH AIR', 14, 18, '#7dd3fc', 'left', 9.5);
    drawLabel(ctx, `${inst.specs.mouthpieceRimMm} mm ${profile.toUpperCase()}`, w - 12, 18, inst.accent, 'right', 9.5);
    drawLabel(ctx, `BERNOULLI SUCTION · ${Math.round(note.freqHz)} Hz AC PUFFS`, w * 0.5, h - 8, '#fde68a', 'center', 9.5);
  }

  // -------------------------------------------------------------------------
  // STEP 4: Instrument-Specific Mechanical Routing (Rotors / Pistons / Slide)
  // -------------------------------------------------------------------------
  function drawStep4Mechanism(ctx, t, w, h, inst, note) {
    const valves = note.valves || [0, 0, 0];

    if (inst.mechanismType === 'rotary-valves') {
      // FRENCH HORN: 3 Rotary Valves turning 90 deg + Right Hand in Bell
      const centers = [74, 148, 222];
      const labels = ['V1 (+45cm)', 'V2 (+22cm)', 'V3 (+70cm)'];

      // Main straight bore through rotors
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(20, 72);
      ctx.lineTo(272, 72);
      ctx.stroke();

      centers.forEach((cx, i) => {
        const active = valves[i] > 0.5;
        // Bypass loop below rotor
        ctx.strokeStyle = active ? '#fbbf24' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = active ? 5 : 3;
        ctx.beginPath();
        ctx.arc(cx, 108, 18 + i * 2, 0, Math.PI, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - (18 + i * 2), 92);
        ctx.lineTo(cx - (18 + i * 2), 108);
        ctx.moveTo(cx + (18 + i * 2), 92);
        ctx.lineTo(cx + (18 + i * 2), 108);
        ctx.stroke();

        // Rotor casing
        ctx.fillStyle = active ? 'rgba(251, 191, 36, 0.22)' : 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = active ? '#fbbf24' : '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, 72, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Internal curved twin air passages (rotated 90 deg when active!)
        ctx.save();
        ctx.translate(cx, 72);
        ctx.rotate(active ? Math.PI * 0.5 : 0);
        ctx.strokeStyle = active ? '#fef08a' : '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-20, 0);
        ctx.lineTo(20, 0);
        ctx.stroke();
        if (active) {
          ctx.beginPath();
          ctx.arc(-20, 20, 20, -Math.PI * 0.5, 0);
          ctx.stroke();
        }
        ctx.restore();

        drawLabel(ctx, labels[i], cx, 42, active ? '#fde047' : '#94a3b8', 'center', 9);
      });

      // Right-Hand-in-Bell mini graphic on right side
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(286, 62);
      ctx.quadraticCurveTo(324, 56, 356, 36);
      ctx.moveTo(286, 82);
      ctx.quadraticCurveTo(324, 88, 356, 108);
      ctx.stroke();

      // Cupped right hand inside bell
      const handSway = Math.sin(t * 2.2) * 2.5;
      ctx.fillStyle = 'rgba(251, 113, 133, 0.36)';
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(336 + handSway, 74, 14, 21, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawLabel(ctx, note.thumbBb ? 'THUMB B♭ SIDE: 2.75 m' : `F SIDE ACTIVE: ${note.tubeLengthM.toFixed(2)} m`, 14, 18, '#fde047', 'left', 9.5);
      drawLabel(ctx, 'RH IN BELL', 334, 128, '#fda4af', 'center', 9);
      drawLabel(ctx, '90° ROTARY VALVES + ACOUSTIC HAND COUPLING', w * 0.5, h - 8, '#cbd5e1', 'center', 9);
    } else if (inst.mechanismType === 'piston-valves') {
      // TRUMPET: 3 Vertical Ported Périnet Piston Valves + 3rd Slide Kick-Out
      const xs = [88, 168, 248];
      const names = ['1st (+18cm)', '2nd (+9cm)', '3rd (+28cm)'];

      // Leadpipe & exit bore
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(16, 80);
      ctx.lineTo(318, 80);
      ctx.stroke();

      xs.forEach((cx, i) => {
        const down = valves[i] > 0.5 ? 1 : 0;
        const drop = down * 18;

        // Side valve loop
        const kick = i === 2 ? (note.slideKickCm || 0) * 6 : 0;
        ctx.strokeStyle = down ? '#38bdf8' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = down ? 4.5 : 3;
        ctx.beginPath();
        ctx.moveTo(cx + 15, 72);
        ctx.lineTo(cx + 34 + kick, 72);
        ctx.arc(cx + 34 + kick, 84, 12, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.lineTo(cx + 15, 96);
        ctx.stroke();

        // Outer Brass Casing
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = '#f0c75e';
        ctx.lineWidth = 2;
        ctx.fillRect(cx - 15, 42, 30, 82);
        ctx.strokeRect(cx - 15, 42, 30, 82);

        // Moving Nickel Piston + Pearl Button
        ctx.fillStyle = down ? 'rgba(56, 189, 248, 0.34)' : 'rgba(148, 163, 184, 0.22)';
        ctx.strokeStyle = down ? '#38bdf8' : '#cbd5e1';
        ctx.fillRect(cx - 12, 48 + drop, 24, 52);
        ctx.strokeRect(cx - 12, 48 + drop, 24, 52);

        // Finger stem & pearl button
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, 48 + drop);
        ctx.lineTo(cx, 28 + drop);
        ctx.stroke();
        ctx.fillStyle = down ? '#38bdf8' : '#f8fafc';
        ctx.fillRect(cx - 10, 23 + drop, 20, 6);

        // Internal port arrows
        ctx.strokeStyle = down ? '#fde047' : '#38bdf8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        if (!down) {
          ctx.moveTo(cx - 12, 80);
          ctx.lineTo(cx + 12, 80);
        } else {
          ctx.moveTo(cx - 12, 80);
          ctx.lineTo(cx + 12, 72);
          ctx.moveTo(cx + 12, 96);
          ctx.lineTo(cx + 12, 80);
        }
        ctx.stroke();

        drawLabel(ctx, names[i], cx, 138, down ? '#7dd3fc' : '#94a3b8', 'center', 9);
      });

      drawLabel(ctx, `ACTIVE LENGTH: ${note.tubeLengthM.toFixed(2)} m`, 14, 16, '#7dd3fc', 'left', 9.5);
      if (note.slideKickCm > 0.5) {
        drawLabel(ctx, `3RD SLIDE KICK +${note.slideKickCm.toFixed(1)} cm`, w - 12, 16, '#fbbf24', 'right', 9.5);
      } else {
        drawLabel(ctx, 'PÉRINET PISTON PORTS', w - 12, 16, '#f0c75e', 'right', 9.5);
      }
    } else {
      // TROMBONE: 7-Position Logarithmic Telescopic Twin-Tube Slide Ruler
      const posList = inst.specs.slidePositionsM || [0, 0.082, 0.168, 0.26, 0.358, 0.46, 0.568];
      const baseX = 56;
      const innerLen = 128;
      const maxScalePx = 152;
      const extFrac = (note.slideExtM || 0) / 0.568;
      const extPx = extFrac * maxScalePx;

      // 7 Logarithmic Position Markers along top ruler
      posList.forEach((m, idx) => {
        const x = baseX + innerLen + (m / 0.568) * maxScalePx;
        const isCurrent = note.slidePos === idx + 1;
        ctx.strokeStyle = isCurrent ? '#fb7185' : 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = isCurrent ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(x, 30);
        ctx.lineTo(x, 124);
        ctx.stroke();
        drawLabel(ctx, `${idx + 1}`, x, 24, isCurrent ? '#fda4af' : '#64748b', 'center', 9.5);
      });

      // Fixed Chrome Inner Slide Tubes
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(baseX, 62);
      ctx.lineTo(baseX + innerLen + 14, 62);
      ctx.moveTo(baseX, 94);
      ctx.lineTo(baseX + innerLen + 14, 94);
      ctx.stroke();

      // Sliding Outer Brass Twin U-Tube
      const outerStart = baseX + 26 + extPx;
      const outerEnd = baseX + innerLen + extPx;
      ctx.strokeStyle = '#ebb954';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(outerStart, 62);
      ctx.lineTo(outerEnd, 62);
      ctx.arc(outerEnd, 78, 16, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.lineTo(outerStart, 94);
      ctx.stroke();

      // Glowing internal air path length indicator (2 × Δx!)
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.lineDashOffset = -t * 42;
      ctx.beginPath();
      ctx.moveTo(baseX, 62);
      ctx.lineTo(outerEnd, 62);
      ctx.arc(outerEnd, 78, 16, -Math.PI * 0.5, Math.PI * 0.5);
      ctx.lineTo(baseX, 94);
      ctx.stroke();
      ctx.setLineDash([]);

      // Right-hand cross brace highlight
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(outerStart + 8, 55, 7, 46);

      drawLabel(ctx, `POS ${note.slidePos || 1} · Δx=${Math.round((note.slideExtM || 0) * 100)}cm → +${Math.round((note.slideExtM || 0) * 200)}cm AIR`, 14, 14, '#fda4af', 'left', 9.2);
      drawLabel(ctx, `TOTAL L = ${note.tubeLengthM.toFixed(2)} m (2^(1/12) SPACING)`, w * 0.5, h - 8, '#fde68a', 'center', 9.2);
    }
  }

  // -------------------------------------------------------------------------
  // STEP 5: Bore Standing Wave + Air Molecule Nodes + Nonlinear Shock Front
  // -------------------------------------------------------------------------
  function drawStep5StandingWave(ctx, t, w, h, inst, note) {
    const partial = Math.max(2, note.partial || 4);
    const x0 = 28;
    const x1 = w - 34;
    const span = x1 - x0;
    const cy = 62;
    const isConical = inst.boreType === 'conical';

    // Bore walls (conical expanding vs cylindrical + sudden flare)
    ctx.strokeStyle = inst.accent;
    ctx.lineWidth = 2;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const u = i / 40;
        const x = x0 + u * span;
        let halfH;
        if (isConical) {
          halfH = 10 + u * 16 + Math.pow(u, 4.5) * 20;
        } else {
          halfH = 14 + Math.pow(Math.max(0, (u - 0.72) / 0.28), 2.8) * 28;
        }
        if (i === 0) ctx.moveTo(x, cy + dir * halfH);
        else ctx.lineTo(x, cy + dir * halfH);
      }
      ctx.stroke();
    });

    // Longitudinal N2/O2 gas molecules oscillating around equilibrium positions!
    const omega = 5.5 + partial * 0.9;
    const phaseT = Math.cos(t * omega);
    for (let m = 0; m < 44; m++) {
      const u = (m + 0.5) / 44;
      const k = (partial - 0.5) * Math.PI;
      // Displacement is sin(k*u) (zero at closed lip end u=0, max at open bell!)
      const disp = Math.sin(k * u) * phaseT * 6.5;
      const pressure = Math.cos(k * u) * phaseT;
      const px = x0 + u * span + disp;
      const py = cy + ((m % 3) - 1) * 7;
      ctx.fillStyle = pressure > 0.25 ? '#fde047' : pressure < -0.25 ? '#38bdf8' : 'rgba(203, 213, 225, 0.55)';
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Standing Wave Pressure Envelope (solid live curve + dashed mirror envelope)
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 90; i++) {
      const u = i / 90;
      const x = x0 + u * span;
      const k = (partial - 0.5) * Math.PI;
      const damp = isConical ? (1 - u * 0.35) : (1 - Math.pow(u, 3) * 0.25);
      const amp = Math.cos(k * u) * phaseT * 18 * damp;
      if (i === 0) ctx.moveTo(x, cy - amp);
      else ctx.lineTo(x, cy - amp);
    }
    ctx.stroke();

    // Bottom Strip: Nonlinear Shock Steepening Waveform (Sine -> Brassy Sawtooth!)
    const shockBaseY = 132;
    const shockAmt = inst.specs.harmonicBrightness || 0.7;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(28, shockBaseY);
    ctx.lineTo(w - 28, shockBaseY);
    ctx.stroke();

    ctx.strokeStyle = inst.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 28; x <= w - 28; x += 2) {
      const u = (x - 28) / (w - 56);
      const theta = u * Math.PI * 6 - t * 5.2;
      // Nonlinear steepening grows with distance u along bore!
      const steep = u * shockAmt * 0.85;
      const yVal = Math.sin(theta + steep * Math.sin(theta)) * 12;
      if (x === 28) ctx.moveTo(x, shockBaseY - yVal);
      else ctx.lineTo(x, shockBaseY - yVal);
    }
    ctx.stroke();

    drawLabel(ctx, `PARTIAL n=${partial} (${note.concert} · ${Math.round(note.freqHz)} Hz)`, 14, 16, '#fde047', 'left', 9.5);
    drawLabel(ctx, `L=${note.tubeLengthM.toFixed(2)}m`, w - 12, 16, '#93c5fd', 'right', 9.5);
    drawLabel(ctx, 'NONLINEAR SHOCK STEEPENING (SINE → BRASSY SAWTOOTH)', w * 0.5, h - 6, '#e2e8f0', 'center', 8.8);
  }

  // -------------------------------------------------------------------------
  // STEP 6: Bell Cutoff Filter, Polar Radiation Lobe & 3 Paths to Player's Ears
  // -------------------------------------------------------------------------
  function drawStep6BellRadiation(ctx, t, w, h, inst, note) {
    // Left half: Top-down polar radiation pattern & player head/ears
    const hx = 96;
    const hy = 84;

    // Expanding radiation rings from bell mouth
    let bellX, bellY, beamAngle;
    if (inst.id === 'french-horn') {
      bellX = hx + 32;
      bellY = hy + 26;
      beamAngle = Math.PI * 0.28; // Backward-right!
    } else if (inst.id === 'trombone') {
      bellX = hx - 22;
      bellY = hy - 34;
      beamAngle = -Math.PI * 0.5; // Straight forward past left ear!
    } else {
      bellX = hx;
      bellY = hy - 44;
      beamAngle = -Math.PI * 0.5; // Straight forward!
    }

    for (let r = 0; r < 4; r++) {
      const prog = ((t * 0.85 + r * 0.25) % 1);
      const rad = 8 + prog * 68;
      ctx.strokeStyle = `rgba(167, 139, 250, ${0.75 * (1 - prog)})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bellX, bellY, rad, beamAngle - 1.15, beamAngle + 1.15);
      ctx.stroke();

      // Diffracted low-freq circular wave wrapping back to head
      ctx.strokeStyle = `rgba(56, 189, 248, ${0.38 * (1 - prog)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(bellX, bellY, rad * 0.72, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Player head top-down + ears
    ctx.fillStyle = 'rgba(15, 34, 62, 0.9)';
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx, hy, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ears (left & right)
    ctx.fillStyle = '#ec4899';
    ctx.beginPath();
    ctx.arc(hx - 18, hy, 3.8, 0, Math.PI * 2);
    ctx.arc(hx + 18, hy, 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Bell dot
    ctx.fillStyle = inst.accent;
    ctx.beginPath();
    ctx.arc(bellX, bellY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Bone conduction line from mouth -> skull
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(hx, hy - 18);
    ctx.lineTo(hx - 14, hy);
    ctx.moveTo(hx, hy - 18);
    ctx.lineTo(hx + 14, hy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Right half: Bell Cutoff Frequency High-Pass Curve (f_c)
    const gx = 204;
    const gy = 122;
    const gw = 160;
    const gh = 78;

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    // Cutoff curve: low freqs reflect inward, high freqs radiate out
    const fcNorm = Math.min(0.85, (inst.specs.cutoffHz || 700) / 2200);
    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const radEff = 1 / (1 + Math.exp(-(u - fcNorm) * 10));
      const px = gx + u * gw;
      const py = gy - radEff * (gh - 8);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Vertical f_c marker
    const fcx = gx + fcNorm * gw;
    ctx.strokeStyle = inst.accent;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(fcx, gy - gh + 4);
    ctx.lineTo(fcx, gy);
    ctx.stroke();
    ctx.setLineDash([]);

    drawLabel(ctx, 'TOP-DOWN RADIATION', 14, 16, '#c4b5fd', 'left', 9.2);
    drawLabel(ctx, `BELL CUTOFF f_c ≈ ${inst.specs.cutoffHz} Hz`, w - 12, 16, inst.accent, 'right', 9.2);
    drawLabel(ctx, 'REFLECTS', gx + 4, gy - 6, '#38bdf8', 'left', 8.2);
    drawLabel(ctx, 'RADIATES', gx + gw - 4, gy - gh + 12, '#c4b5fd', 'right', 8.2);
    drawLabel(ctx, 'AIR + ROOM BOUNCE + SKULL BONE CONDUCTION', w * 0.5, h - 8, '#cbd5e1', 'center', 8.8);
  }

  // -------------------------------------------------------------------------
  // STEP 7: Uncoiled Cochlea Basilar Membrane Tonotopy + Tip-Link K+ Channel
  // -------------------------------------------------------------------------
  function drawStep7Cochlea(ctx, t, w, h, inst, note) {
    // Top half: Uncoiled 35 mm Basilar Membrane (Base = 20 kHz left -> Apex = 20 Hz right)
    const bx = 24;
    const bw = w - 48;
    const by = 48;

    // Greenwood frequency-to-position map (normalized 0 = base 20kHz, 1 = apex 20Hz)
    const freqToPos = (f) => {
      const clamped = Math.max(40, Math.min(18000, f));
      return 1 - (Math.log10(clamped / 20) / Math.log10(20000 / 20));
    };

    // Tapered membrane boundary (narrow stiff base -> wide flexible apex)
    ctx.fillStyle = 'rgba(236, 72, 153, 0.12)';
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(bx, by - 5);
    ctx.lineTo(bx + bw, by - 17);
    ctx.lineTo(bx + bw, by + 17);
    ctx.lineTo(bx, by + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Traveling wave peaking at the active note's fundamental + 2nd & 3rd overtone places!
    const peakU = freqToPos(note.freqHz || 260);
    const over2U = freqToPos((note.freqHz || 260) * 2);
    const over3U = freqToPos((note.freqHz || 260) * 3);

    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const env1 = Math.exp(-Math.pow((u - peakU) / 0.085, 2));
      const env2 = 0.55 * Math.exp(-Math.pow((u - over2U) / 0.06, 2));
      const env3 = 0.35 * inst.specs.harmonicBrightness * Math.exp(-Math.pow((u - over3U) / 0.05, 2));
      const yOff = (env1 + env2 + env3) * 14 * Math.sin(u * 38 - t * 14);
      const px = bx + u * bw;
      if (i === 0) ctx.moveTo(px, by + yOff);
      else ctx.lineTo(px, by + yOff);
    }
    ctx.stroke();

    // Fundamental marker dot + leader tick to non-overlapping readout below membrane
    const dotX = bx + peakU * bw;
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(dotX, by, 4, 0, Math.PI * 2);
    ctx.fill();

    const lblX = Math.max(bx + 44, Math.min(bx + bw - 44, dotX));
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(dotX, by + 5);
    ctx.lineTo(lblX, by + 20);
    ctx.stroke();

    // Bottom half: Zoomed-in Hair Cell Stereocilia & Tip-Link K+ Ion Channel (0.3 nm!)
    const bend = Math.sin(t * 7.5);
    const open = bend > 0.1;
    const baseY = 140;

    const ciliaHeights = [24, 34, 44];
    const ciliaXs = [152, 178, 206];
    const topPts = [];

    ciliaXs.forEach((cx, idx) => {
      const ch = ciliaHeights[idx];
      const tx = cx + bend * (ch * 0.24);
      const ty = baseY - ch;
      topPts.push({ x: tx, y: ty });

      ctx.strokeStyle = open ? '#f9a8d4' : '#ec4899';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    });

    // Molecular Cadherin Tip-Links bridging adjacent stereocilia
    ctx.strokeStyle = open ? '#fde047' : '#94a3b8';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.moveTo(topPts[i].x + 2, topPts[i].y + 2);
      ctx.lineTo(topPts[i + 1].x - 2, topPts[i + 1].y + 11);
      ctx.stroke();
    }

    // K+ ions rushing in through open TMC1/2 channel!
    if (open) {
      for (let k = 0; k < 5; k++) {
        const prog = ((t * 3.5 + k * 0.2) % 1);
        const ix = topPts[1].x - 8 + prog * 10;
        const iy = topPts[1].y - 14 + prog * 28;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(ix, iy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawLabel(ctx, 'BASE (20 kHz)', bx, 18, '#93c5fd', 'left', 8.8);
    drawLabel(ctx, 'APEX (20 Hz)', bx + bw, 18, '#93c5fd', 'right', 8.8);
    drawLabel(ctx, `f₀=${Math.round(note.freqHz)} Hz (${note.concert})`, lblX, by + 30, '#fde047', 'center', 9);
    drawLabel(ctx, open ? 'TIP-LINK PULLED → K⁺ FLOOD' : 'STEREOCILIA RESTING (0.3 nm)', 234, 118, open ? '#38bdf8' : '#cbd5e1', 'left', 9);
    drawLabel(ctx, 'TMC1/2 ION CHANNEL', 234, 132, '#f472b6', 'left', 8.8);
    drawLabel(ctx, 'INNER HAIR CELL', 24, 126, '#fbcfe8', 'left', 9);
  }

  // -------------------------------------------------------------------------
  // STEP 8: Phase-Locked Auditory Nerve (CN VIII) Spikes & Brainstem Relay
  // -------------------------------------------------------------------------
  function drawStep8AuditoryNerve(ctx, t, w, h, inst, note) {
    const x0 = 24;
    const x1 = w - 24;
    const span = x1 - x0;
    const freqVis = 3.2 + Math.min(4.5, (note.freqHz || 260) / 140);

    // Top row: Live Acoustic Pressure Waveform
    ctx.strokeStyle = inst.accent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = x0; x <= x1; x += 2) {
      const u = (x - x0) / span;
      const y = 44 - Math.sin(u * Math.PI * 2 * freqVis - t * 6.0) * 16;
      if (x === x0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 3 Parallel Auditory Nerve Fibers firing phase-locked spikes ONLY near positive crests!
    const fibers = [84, 108, 132];
    fibers.forEach((fy, fIdx) => {
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x0, fy);
      ctx.lineTo(x1, fy);
      ctx.stroke();

      // Find crests along x
      for (let x = x0 + 6; x < x1 - 6; x += 3) {
        const u = (x - x0) / span;
        const phase = u * Math.PI * 2 * freqVis - t * 6.0;
        const crest = Math.sin(phase);
        const deriv = Math.cos(phase);
        if (crest > 0.94 && Math.abs(deriv) < 0.34) {
          // Deterministic volley firing (each fiber skips some cycles due to refractory period, together locking every crest!)
          const cycleNum = Math.round((phase - Math.PI * 0.5) / (Math.PI * 2));
          if ((Math.abs(cycleNum) + fIdx) % 2 === 0) {
            ctx.strokeStyle = '#f472b6';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(x, fy);
            ctx.lineTo(x, fy - 15);
            ctx.stroke();

            ctx.fillStyle = '#fbcfe8';
            ctx.beginPath();
            ctx.arc(x, fy - 15, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      drawLabel(ctx, `F${fIdx + 1}`, 8, fy + 3, '#f9a8d4', 'left', 8.5);
    });

    drawLabel(ctx, `ACOUSTIC WAVE (${note.concert} · ${Math.round(note.freqHz)} Hz)`, 24, 18, inst.accent, 'left', 9.2);
    drawLabel(ctx, 'PHASE-LOCKED VOLLEY SPIKES (CN VIII)', w - 12, 18, '#f472b6', 'right', 9.2);
    drawLabel(ctx, 'INTER-SPIKE PERIOD Δt = 1/f₀ → ±3 CENT PITCH PRECISION', w * 0.5, h - 6, '#e2e8f0', 'center', 8.8);
  }

  // -------------------------------------------------------------------------
  // STEP 9: Auditory–Motor Cortex, Efference Copy & Cerebellar Pitch Error
  // -------------------------------------------------------------------------
  function drawStep9CorticalLoop(ctx, t, w, h, inst, note) {
    const nodes = [
      { id: 'A1', x: 64, y: 74, col: '#f472b6', sub: 'HEAR' },
      { id: 'CMP', x: 162, y: 40, col: '#fbbf24', sub: 'ERROR' },
      { id: 'CBL', x: 162, y: 112, col: '#a78bfa', sub: 'TIMING' },
      { id: 'PMC', x: 262, y: 46, col: '#38bdf8', sub: 'PLAN' },
      { id: 'M1', x: 326, y: 84, col: '#34d399', sub: 'ACT' }
    ];

    const edges = [
      [0, 1], [1, 3], [3, 4], [4, 2], [2, 1], [0, 2], [3, 0] // [3,0] = Efference Copy!
    ];

    edges.forEach(([aIdx, bIdx], idx) => {
      const a = nodes[aIdx];
      const b = nodes[bIdx];
      const isEff = idx === 6;
      const pulse = 0.35 + 0.55 * Math.max(0, Math.sin(t * 4.2 - idx * 0.8));
      ctx.strokeStyle = isEff
        ? `rgba(251, 191, 36, ${pulse})`
        : `rgba(192, 132, 252, ${pulse})`;
      ctx.lineWidth = isEff ? 2.0 : 1.6;
      if (isEff) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving neural packet
      const p = ((t * 0.72 + idx * 0.18) % 1);
      ctx.fillStyle = isEff ? '#fde047' : '#e9d5ff';
      ctx.beginPath();
      ctx.arc(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });

    nodes.forEach((n, i) => {
      const glow = 0.5 + 0.5 * Math.sin(t * 4.5 + i);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
      ctx.strokeStyle = n.col;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 14 + glow * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawLabel(ctx, n.id, n.x, n.y + 3, '#f8fafc', 'center', 9.5);
      drawLabel(ctx, n.sub, n.x, n.y + 24, n.col, 'center', 8);
    });

    // Live pitch error convergence meter (e.g. +8c -> 0c locked!)
    const errPhase = (t * 0.65) % 1;
    const cents = Math.sin(errPhase * Math.PI * 2) * 10 * Math.exp(-errPhase * 2.5);
    drawLabel(ctx, 'EFFERENCE COPY ↔ AUDIO FEEDBACK', 14, 15, '#fde047', 'left', 9);
    drawLabel(ctx, `Δ PITCH: ${cents >= 0 ? '+' : ''}${cents.toFixed(1)}¢`, w - 12, 15, Math.abs(cents) < 2 ? '#34d399' : '#fbbf24', 'right', 9.2);
  }

  // -------------------------------------------------------------------------
  // STEP 10: 4 Parallel Descending Nerve Highways -> ATP Myosin-Actin Motors
  // -------------------------------------------------------------------------
  function drawStep10MotorMuscles(ctx, t, w, h, inst, note) {
    const channels = [
      { label: 'CN VII · LIPS', y: 28, col: '#fbbf24', speed: 1.55 },
      { label: 'CN XII · TONGUE', y: 54, col: '#2dd4bf', speed: 1.45 },
      { label: 'C3–C5 · DIAPHRAGM', y: 80, col: '#38bdf8', speed: 1.25 },
      {
        label: inst.mechanismType === 'telescopic-slide' ? 'C5–T1 · SLIDE ARM' : 'C5–T1 · HANDS',
        y: 106,
        col: '#34d399',
        speed: 1.1
      }
    ];

    channels.forEach((ch, idx) => {
      drawLabel(ctx, ch.label, 12, ch.y + 3, ch.col, 'left', 8.5);
      // Axon line
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(126, ch.y);
      ctx.lineTo(276, ch.y);
      ctx.stroke();

      // Myelin sheaths along axon
      for (let s = 0; s < 4; s++) {
        const sx = 136 + s * 34;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
        ctx.lineWidth = 1;
        ctx.fillRect(sx, ch.y - 5, 24, 10);
        ctx.strokeRect(sx, ch.y - 5, 24, 10);
      }

      // Saltatory Na+ action potential leaping across Nodes of Ranvier
      const nodeIdx = Math.floor((t * 3.8 * ch.speed + idx * 0.7) % 5);
      const nx = 131 + nodeIdx * 34;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = ch.col;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(nx, ch.y, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Mini contracting sarcomere actuator at right end!
      const pull = Math.sin(t * 4.5 + idx * 0.9) * 6;
      ctx.strokeStyle = ch.col;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(290 + pull * 0.4, ch.y - 5);
      ctx.lineTo(358 - pull * 0.4, ch.y - 5);
      ctx.moveTo(296, ch.y + 5);
      ctx.lineTo(352, ch.y + 5);
      ctx.stroke();
      // Myosin cross-bridge head
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(324, ch.y + 5);
      ctx.lineTo(324 + pull * 0.8, ch.y - 4);
      ctx.stroke();
    });

    drawLabel(ctx, 'SALTATORY CONDUCTION (100 m/s)', 200, 14, '#cbd5e1', 'center', 8.5);
    drawLabel(ctx, 'ATP MYOSIN', 325, 14, '#fde047', 'center', 8.5);
    drawLabel(ctx, '4 SYNCHRONIZED MOTOR PATHWAYS → LAUNCH NEXT NOTE (STAGE 1)', w * 0.5, h - 8, '#6ee7b7', 'center', 8.6);
  }

  return { draw };
})();
