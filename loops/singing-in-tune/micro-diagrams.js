/* ============================================================================
   SINGING IN TUNE — 10 BASE-REALITY MICRO-DIAGRAMS
   Sidebar canvas animations keyed to the live sung note and hearing mode.
   ============================================================================ */

window.SINGING_DIAGRAMS = (() => {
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

  function draw(ctx, stepId, t, w, h, noteState, loopState) {
    drawGrid(ctx, w, h);
    const note = noteState || { concert: 'A3', freqHz: 220, vowel: 'ah', pressureKPa: 0.9 };
    const loop = loopState || {
      targetHz: note.freqHz,
      producedHz: note.freqHz,
      heardHz: note.freqHz,
      errorCents: 0,
      hearingMode: 'live',
      correctionMs: 150
    };

    switch (stepId) {
      case 1: drawStep1Target(ctx, t, w, h, note, loop); break;
      case 2: drawStep2Breath(ctx, t, w, h, note, loop); break;
      case 3: drawStep3Folds(ctx, t, w, h, note, loop); break;
      case 4: drawStep4Tract(ctx, t, w, h, note, loop); break;
      case 5: drawStep5Air(ctx, t, w, h, note, loop); break;
      case 6: drawStep6Bone(ctx, t, w, h, note, loop); break;
      case 7: drawStep7Cochlea(ctx, t, w, h, note, loop); break;
      case 8: drawStep8Compare(ctx, t, w, h, note, loop); break;
      case 9: drawStep9Retune(ctx, t, w, h, note, loop); break;
      case 10: drawStep10Loop(ctx, t, w, h, note, loop); break;
    }
  }

  function drawStep1Target(ctx, t, w, h, note, loop) {
    const cx = w * 0.28;
    const cy = h * 0.52;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 52, 38, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
    ctx.fill();

    const pulse = 0.55 + 0.45 * Math.sin(t * 3.2);
    ctx.fillStyle = `rgba(56, 189, 248, ${0.35 + pulse * 0.4})`;
    ctx.beginPath();
    ctx.arc(cx - 8, cy - 6, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(167, 139, 250, 0.8)';
    ctx.beginPath();
    ctx.arc(cx + 14, cy + 8, 5.5, 0, Math.PI * 2);
    ctx.fill();

    drawLabel(ctx, 'MOTOR / PREMOTOR', 18, 18, '#7dd3fc');
    drawLabel(ctx, `TARGET ${note.concert}`, w * 0.52, 36, '#f8fbff', 'left', 13);
    drawLabel(ctx, `${loop.targetHz.toFixed(1)} Hz auditory goal`, w * 0.52, 54, '#93adc9');
    drawLabel(ctx, 'inverse model → larynx guess', w * 0.52, 78, '#2dd4bf');
    drawLabel(ctx, 'feedforward starts the note', w * 0.52, 96, '#93adc9');
    drawLabel(ctx, 'feedback keeps it honest', w * 0.52, 114, '#fbbf24');
  }

  function drawStep2Breath(ctx, t, w, h, note) {
    const cycle = (t * 0.28) % 1;
    const isInhale = cycle < 0.22;
    const fill = isInhale ? cycle / 0.22 : 1 - (cycle - 0.22) / 0.78;
    const drop = fill * 16;

    [-1, 1].forEach((side) => {
      const lx = w * 0.28 + side * 28;
      ctx.fillStyle = isInhale ? 'rgba(45, 212, 191, 0.22)' : 'rgba(251, 191, 36, 0.20)';
      ctx.strokeStyle = isInhale ? '#2dd4bf' : '#fbbf24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(lx, 78 + drop * 0.3, 26 + fill * 6, 34 + drop * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(w * 0.28, 28);
    ctx.lineTo(w * 0.28, 48);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.8)';
    ctx.beginPath();
    ctx.ellipse(w * 0.28, 118, 40, 8 - fill * 3, 0, 0, Math.PI * 2);
    ctx.stroke();

    drawLabel(ctx, isInhale ? 'INHALE' : 'SUPPORTED EXHALE', 16, 18, '#7dd3fc');
    drawLabel(ctx, `Psub ${note.pressureKPa.toFixed(2)} kPa`, w * 0.56, 48, '#f8fbff', 'left', 12);
    drawLabel(ctx, `flow ${(note.flowLps || 0.18).toFixed(2)} L/s`, w * 0.56, 68, '#93adc9');
    drawLabel(ctx, 'pressure jump can shove F0', w * 0.56, 96, '#fbbf24');
    drawLabel(ctx, 'loop hears that drift', w * 0.56, 114, '#2dd4bf');
  }

  function drawStep3Folds(ctx, t, w, h, note, loop) {
    const f0 = loop.producedHz || note.freqHz;
    const open = 0.5 + 0.5 * Math.sin(t * Math.min(28, f0 / 12));
    const gap = 4 + open * 16;
    const midY = h * 0.52;

    ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(48, midY - 28);
    ctx.quadraticCurveTo(90, midY - gap, 132, midY - 28);
    ctx.lineTo(132, midY - 10);
    ctx.quadraticCurveTo(90, midY - gap + 8, 48, midY - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(48, midY + 28);
    ctx.quadraticCurveTo(90, midY + gap, 132, midY + 28);
    ctx.lineTo(132, midY + 10);
    ctx.quadraticCurveTo(90, midY + gap - 8, 48, midY + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawLabel(ctx, 'GLOTTAL CYCLE', 16, 18, '#fde68a');
    drawLabel(ctx, `F0 ${f0.toFixed(1)} Hz`, w * 0.48, 42, '#f8fbff', 'left', 13);
    drawLabel(ctx, `target ${loop.targetHz.toFixed(1)} Hz`, w * 0.48, 62, '#93adc9');
    drawLabel(ctx, open > 0.55 ? 'folds blown open' : 'Bernoulli snap shut', w * 0.48, 88, '#2dd4bf');
    drawLabel(ctx, 'CT stretch ↑ pitch · TA bulk ↓ pitch', w * 0.48, 112, '#fbbf24', 'left', 9);
  }

  function drawStep4Tract(ctx, t, w, h, note) {
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 118);
    ctx.quadraticCurveTo(70, 40, 150, 36);
    ctx.quadraticCurveTo(210, 40, 250, 70);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(48, 128);
    ctx.quadraticCurveTo(90, 88, 160, 92);
    ctx.quadraticCurveTo(220, 96, 258, 86);
    ctx.stroke();

    for (let i = 0; i < 5; i++) {
      const p = ((t * 0.7) + i / 5) % 1;
      const x = 50 + p * 200;
      const y = 78 + Math.sin(p * Math.PI * 2 + t * 4) * 10;
      ctx.fillStyle = `rgba(251, 146, 60, ${0.3 + 0.6 * Math.sin(p * Math.PI)})`;
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, `VOWEL /${note.vowel || 'ah'}/`, 16, 18, '#fdba74');
    drawLabel(ctx, 'formants filter the buzz', 16, 148, '#93adc9');
    drawLabel(ctx, 'then the loop splits:', w * 0.58, 40, '#f8fbff');
    drawLabel(ctx, '→ air path to the ears', w * 0.58, 62, '#a78bfa');
    drawLabel(ctx, '→ bone path through skull', w * 0.58, 82, '#f472b6');
  }

  function drawStep5Air(ctx, t, w, h, note, loop) {
    const active = loop.hearingMode !== 'bone';
    ctx.globalAlpha = active ? 1 : 0.28;
    ctx.strokeStyle = '#c4b5fd';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(70, 86, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(250, 78, 18, 26, 0.2, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const p = ((t * 0.55) + i / 4) % 1;
      ctx.beginPath();
      ctx.arc(70, 86, 18 + p * 70, -0.6, 0.7);
      ctx.strokeStyle = `rgba(167, 139, 250, ${0.7 - p * 0.5})`;
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    drawLabel(ctx, 'AIR CONDUCTION', 16, 18, '#c4b5fd');
    drawLabel(ctx, active ? 'path OPEN' : 'path muted in Bone-only', 16, 148, active ? '#2dd4bf' : '#fb7185');
    drawLabel(ctx, '~1 ms mouth → eardrum', w * 0.42, 48, '#f8fbff');
    drawLabel(ctx, 'carries vowel formants', w * 0.42, 68, '#93adc9');
    drawLabel(ctx, 'this is what a mic records', w * 0.42, 92, '#fbbf24');
  }

  function drawStep6Bone(ctx, t, w, h, note, loop) {
    const active = loop.hearingMode !== 'air' && loop.hearingMode !== 'recording';
    ctx.globalAlpha = active ? 1 : 0.28;
    ctx.strokeStyle = '#f9a8d4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(w * 0.32, 78, 46, 52, 0, 0, Math.PI * 2);
    ctx.stroke();

    const shake = Math.sin(t * 18) * 2.2;
    ctx.strokeStyle = '#f472b6';
    ctx.beginPath();
    ctx.moveTo(w * 0.32, 118);
    ctx.quadraticCurveTo(w * 0.32 + shake, 90, w * 0.32 + 28, 70);
    ctx.stroke();

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(w * 0.32 + 30, 68, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    drawLabel(ctx, 'BONE CONDUCTION', 16, 18, '#f9a8d4');
    drawLabel(ctx, active ? 'skull path LIVE' : 'missing from recordings', 16, 148, active ? '#2dd4bf' : '#fb7185');
    drawLabel(ctx, 'larynx → mandible → cochlea', w * 0.52, 48, '#f8fbff', 'left', 10);
    drawLabel(ctx, 'rich in lows below ~1 kHz', w * 0.52, 70, '#93adc9');
    drawLabel(ctx, 'why live voice feels fuller', w * 0.52, 92, '#fbbf24');
  }

  function drawStep7Cochlea(ctx, t, w, h, note, loop) {
    ctx.strokeStyle = '#f472b6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 80; i++) {
      const a = i * 0.18;
      const r = 8 + i * 0.38;
      const x = 78 + Math.cos(a) * r;
      const y = 82 + Math.sin(a) * r * 0.72;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const f0 = loop.heardHz || note.freqHz;
    const place = Math.max(0.18, Math.min(0.86, 1 - Math.log2(f0 / 80) / 8));
    const px = 78 + place * 70;
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(px, 82, 5 + Math.sin(t * 8) * 1.2, 0, Math.PI * 2);
    ctx.fill();

    drawLabel(ctx, 'COCHLEAR MERGE', 16, 18, '#f9a8d4');
    drawLabel(ctx, `heard F0 ${f0.toFixed(1)} Hz`, w * 0.50, 46, '#f8fbff', 'left', 12);
    drawLabel(ctx, `mode: ${loop.hearingMode}`, w * 0.50, 66, '#93adc9');
    drawLabel(ctx, 'air + bone → one nerve stream', w * 0.50, 90, '#2dd4bf', 'left', 10);
    drawLabel(ctx, 'place + timing encode pitch', w * 0.50, 110, '#fbbf24', 'left', 10);
  }

  function drawStep8Compare(ctx, t, w, h, note, loop) {
    const err = loop.errorCents || 0;
    const mid = w * 0.50;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.beginPath();
    ctx.moveTo(36, 88);
    ctx.lineTo(w - 36, 88);
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(mid - 3, 70, 6, 36);
    const needle = mid + Math.max(-90, Math.min(90, err * 1.6));
    ctx.fillStyle = Math.abs(err) > 12 ? '#fb7185' : '#34d399';
    ctx.beginPath();
    ctx.moveTo(needle, 58);
    ctx.lineTo(needle - 7, 42);
    ctx.lineTo(needle + 7, 42);
    ctx.closePath();
    ctx.fill();

    drawLabel(ctx, 'PITCH COMPARATOR', 16, 18, '#a5b4fc');
    drawLabel(ctx, `target ${loop.targetHz.toFixed(1)} Hz`, 36, 128, '#38bdf8');
    drawLabel(ctx, `heard ${loop.heardHz.toFixed(1)} Hz`, w - 36, 128, '#f8fbff', 'right');
    drawLabel(ctx, `${err >= 0 ? '+' : ''}${err.toFixed(0)} cents`, mid, 36, Math.abs(err) > 12 ? '#fb7185' : '#34d399', 'center', 13);
  }

  function drawStep9Retune(ctx, t, w, h, note, loop) {
    const phase = ((t * 1000) % 600) / 600;
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
    ctx.strokeRect(28, 48, w - 56, 18);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.55)';
    ctx.fillRect(28, 48, (w - 56) * Math.min(1, phase / 0.25), 18);

    const mark150 = 28 + (w - 56) * (150 / 600);
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(mark150, 42);
    ctx.lineTo(mark150, 74);
    ctx.stroke();

    drawLabel(ctx, '0 ms error heard', 28, 36, '#93adc9', 'left', 9);
    drawLabel(ctx, '150 ms retune', mark150, 88, '#fbbf24', 'center', 10);
    drawLabel(ctx, '600 ms', w - 28, 36, '#93adc9', 'right', 9);

    drawLabel(ctx, 'LARYNX RETUNE', 16, 18, '#6ee7b7');
    drawLabel(ctx, `error ${loop.errorCents.toFixed(0)} cents`, 28, 112, '#f8fbff');
    drawLabel(ctx, loop.correcting ? 'CT / TA correcting now' : 'holding fold tension', 28, 132, loop.correcting ? '#34d399' : '#93adc9');
    drawLabel(ctx, 'early reflex 100–150 ms', w * 0.55, 112, '#2dd4bf', 'left', 10);
  }

  function drawStep10Loop(ctx, t, w, h, note, loop) {
    const cx = w * 0.30;
    const cy = h * 0.54;
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 58, 36, 0, 0, Math.PI * 2);
    ctx.stroke();

    const a = t * 1.4;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 58, cy + Math.sin(a) * 36, 5, 0, Math.PI * 2);
    ctx.fill();

    drawLabel(ctx, 'CLOSED LOOP', 16, 18, '#fde68a');
    drawLabel(ctx, `${note.concert}  “${note.lyric || 'sing'}”`, w * 0.52, 48, '#f8fbff', 'left', 13);
    drawLabel(ctx, 'hear → compare → retune', w * 0.52, 72, '#2dd4bf');
    drawLabel(ctx, 'then the next target', w * 0.52, 92, '#93adc9');
    drawLabel(ctx, `hearing: ${loop.hearingMode}`, w * 0.52, 116, '#a78bfa');
  }

  return { draw };
})();
