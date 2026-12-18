/* ============================================================================
   THE HEARTBEAT THAT STARTS ITSELF — 8-STAGE CARDIAC AUTONOMY DATA
   SA-node leak → fire → atrial wave → AV delay → squeeze → pump → reset → leak
   ============================================================================ */

window.HEARTBEAT_DATA = (() => {
  const STEPS = [
    {
      id: 1,
      shortLabel: 'SA Leak',
      phaseGroup: 'Pacemaker',
      title: 'SA-Node Cells Leak Toward Threshold',
      layer: 'Pacemaker Ion Channels',
      scale: '10⁻⁹ – 10⁻⁵ m (HCN pore → SA node)',
      rate: 'Diastolic ramp ~0.05–0.1 V/s',
      flux: 'No neural trigger required',
      diagTitle: 'FUNNY CURRENT I_f AND THE DIASTOLIC RAMP',
      diagScale: 'SCALE: 10⁻⁹ m HCN CHANNEL / 10⁻⁵ m P CELL',
      color: '#fbbf24',
      hex: 0xfbbf24,
      phaseStart: 0.00,
      phaseEnd: 0.18,
      anchor: [-0.98, 1.02, 0.34],
      camPos: [-1.15, 1.55, 4.15],
      camTarget: [0.35, 0.55, 0.05],
      nextIds: [2],
      summary:
        'Deep in the right atrium, a cluster of sinoatrial (SA) node cells never sits still. After each beat their membranes slowly leak positive charge inward. Voltage climbs from about −60 mV toward −40 mV with no command from the brain. That spontaneous drift is the heartbeat’s starter motor.',
      details: [
        '<strong>Funny Current I_f:</strong> Hyperpolarization-activated cyclic nucleotide-gated (HCN) channels open as the cell finishes the previous beat. They pass a mixed Na⁺/K⁺ inward current nicknamed “funny” because most voltage-gated channels open on depolarization, not hyperpolarization.',
        '<strong>Calcium Clock Assist:</strong> Spontaneous Ca²⁺ sparks from the sarcoplasmic reticulum activate the Na⁺/Ca²⁺ exchanger (NCX), adding more inward current. The membrane clock and the calcium clock reinforce each other.',
        '<strong>Autonomic Nudge, Not Ignition:</strong> Sympathetic norepinephrine speeds the leak; vagal acetylcholine slows it. Cut both nerves and the SA node still reaches threshold. Transplanted hearts beat for the same reason.'
      ]
    },
    {
      id: 2,
      shortLabel: 'SA Fire',
      phaseGroup: 'Pacemaker',
      title: 'Threshold Reached — SA Node Fires',
      layer: 'Action-Potential Electrophysiology',
      scale: '10⁻⁹ m Caᵥ channels → 10⁻² m SA node',
      rate: 'Upstroke ~1–10 V/s (Ca-driven)',
      flux: '~60–100 spontaneous fires / min',
      diagTitle: 'L-TYPE CALCIUM UPSTROKE AT THRESHOLD',
      diagScale: 'SCALE: 10⁻⁹ m Caᵥ1.3 / Caᵥ1.2 PORES',
      color: '#fb7185',
      hex: 0xfb7185,
      phaseStart: 0.18,
      phaseEnd: 0.26,
      anchor: [-0.18, 0.98, 0.48],
      camPos: [0.55, 1.48, 4.05],
      camTarget: [0.55, 0.52, 0.08],
      nextIds: [3],
      summary:
        'When the drifting membrane hits threshold near −40 mV, L-type calcium channels snap open. Ca²⁺ rushes in, the cell fires, and the SA node becomes a brief electrical spark. That spark is the “go” signal for the entire heart.',
      details: [
        '<strong>Calcium, Not Sodium, Lights the Fuse:</strong> Working atrial muscle uses fast Na⁺ channels for a sharp upstroke. SA-node cells rely mainly on L-type Ca²⁺ current, so their action potential rises more slowly and looks rounded.',
        '<strong>Threshold Is a Crowd Vote:</strong> Thousands of coupled SA cells must depolarize together. Gap junctions let the first cells that reach threshold pull neighbors over the line until the node fires as one pacemaker.',
        '<strong>Overdrive Suppression:</strong> The SA node fires faster than the AV node or Purkinje fibers. Its quicker leak keeps latent pacemakers reset, so only one clock leads unless the SA node fails.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Atrial Wave',
      phaseGroup: 'Conduction',
      title: 'Electrical Wave Sweeps the Atria',
      layer: 'Gap-Junction Myocardial Cable',
      scale: '10⁻⁶ m connexons → 10⁻¹ m atria',
      rate: 'Atrial conduction ~0.5–1.0 m/s',
      flux: 'P wave on the ECG (~80–100 ms)',
      diagTitle: 'CONNEXIN-43 GAP JUNCTIONS PASS THE SPARK',
      diagScale: 'SCALE: 10⁻⁸ m CONNEXON / ATRIAL MYOCYTE SHEET',
      color: '#38bdf8',
      hex: 0x38bdf8,
      phaseStart: 0.26,
      phaseEnd: 0.40,
      anchor: [-0.18, 0.48, 0.38],
      camPos: [1.15, 1.22, 4.15],
      camTarget: [0.55, 0.28, 0.04],
      nextIds: [4],
      summary:
        'The SA spark does not stay local. Atrial myocytes are tied by gap junctions into a continuous electrical sheet. Depolarization races across both atria, the atrial muscle contracts, and blood is topped off into the ventricles.',
      details: [
        '<strong>Connexons Are Tiny Tunnels:</strong> Connexin-43 and connexin-40 hexamers dock across neighboring cells, forming pores that pass ions directly. Current leaving one myocyte becomes the stimulus for the next.',
        '<strong>Atrial Kick:</strong> Atrial contraction contributes roughly 15–25% of ventricular filling. Most filling is passive; the kick is the last squeeze before the AV valves close.',
        '<strong>P Wave Signature:</strong> The summed atrial depolarization writes the P wave on the surface ECG. If the wave cannot spread—as in atrial fibrillation—the atria quiver and the P wave dissolves into chaotic fibrillatory waves.'
      ]
    },
    {
      id: 4,
      shortLabel: 'AV Delay',
      phaseGroup: 'Conduction',
      title: 'AV Node Holds the Impulse',
      layer: 'Slow Nodal Conduction',
      scale: '10⁻³ m AV node in the triangle of Koch',
      rate: 'AV delay ~120–200 ms (PR interval)',
      flux: 'Protects ventricles from atrial rates',
      diagTitle: 'SLOW Ca²⁺ CONDUCTION AND THE PR PAUSE',
      diagScale: 'SCALE: AV NODAL CELL CHAIN',
      color: '#a78bfa',
      hex: 0xa78bfa,
      phaseStart: 0.40,
      phaseEnd: 0.54,
      anchor: [-0.06, 0.12, 0.16],
      camPos: [1.35, 0.72, 4.05],
      camTarget: [0.62, 0.02, 0.02],
      nextIds: [5],
      summary:
        'The atrial wave cannot jump straight into the ventricles. Fibrous rings insulate the chambers. The only electrical bridge is the AV node, which deliberately crawls. That 0.12–0.20 s delay lets the atria finish emptying before the ventricles fire.',
      details: [
        '<strong>Slow Inward Calcium Current:</strong> AV-node cells, like SA-node cells, lack a strong fast Na⁺ upstroke. Their Ca²⁺-dependent spikes conduct slowly, stretching transit time through the node.',
        '<strong>Timing Before Power:</strong> Without the delay, ventricles would contract while the AV valves were still open and atrial blood was still arriving. Stroke volume would fall and valves would slam under the wrong pressure.',
        '<strong>Rate Filter:</strong> If the atria fire too fast, the AV node drops some impulses. That filter is why atrial flutter at 300/min often reaches the ventricles at 150/min—every other beat is blocked.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Squeeze',
      phaseGroup: 'Contraction',
      title: 'His–Purkinje Ignition & Ventricular Squeeze',
      layer: 'Excitation–Contraction Coupling',
      scale: '10⁻⁶ m T-tubule → 10⁻¹ m ventricles',
      rate: 'Purkinje speed ~2–4 m/s; systole ~300 ms',
      flux: 'QRS complex; pressure → ~120 mmHg (LV)',
      diagTitle: 'Ca²⁺-INDUCED Ca²⁺ RELEASE AND SARCOMERE SHORTENING',
      diagScale: 'SCALE: 10⁻⁶ m T-TUBULE / 2.2 µm SARCOMERE',
      color: '#f97316',
      hex: 0xf97316,
      phaseStart: 0.54,
      phaseEnd: 0.70,
      anchor: [0.22, -0.55, 0.28],
      camPos: [1.65, 0.15, 4.15],
      camTarget: [0.72, -0.22, 0.02],
      nextIds: [6],
      summary:
        'After the AV delay, the impulse plunges down the bundle of His and Purkinje fibers, then erupts through ventricular muscle from apex toward base. Calcium floods the cytosol, sarcomeres ratchet, and both ventricles squeeze as one.',
      details: [
        '<strong>Fast Delivery Network:</strong> Purkinje fibers are specialized high-speed cables. They depolarize the ventricular walls almost simultaneously so the squeeze is coordinated rather than a slow traveling wring.',
        '<strong>CICR Motor:</strong> A little Ca²⁺ entering through L-type channels triggers ryanodine receptors to dump a much larger store from the sarcoplasmic reticulum. Troponin C binds Ca²⁺, tropomyosin shifts, and myosin heads pull actin.',
        '<strong>Isovolumetric Rise:</strong> All four valves are briefly shut. Pressure rockets with almost no volume change until it exceeds aortic and pulmonary artery pressure and the semilunar valves burst open.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Pump',
      phaseGroup: 'Ejection',
      title: 'Blood Is Pumped Into the Arteries',
      layer: 'Cardiac Hemodynamics',
      scale: '10⁻² m valves → whole-body arteries',
      rate: 'Ejection ~250–300 ms; ~70 mL / beat',
      flux: 'Cardiac output ~5 L/min at rest',
      diagTitle: 'SEMILUNAR VALVES OPEN — STROKE VOLUME EXITS',
      diagScale: 'SCALE: AORTIC ROOT & LEFT-VENTRICULAR OUTFLOW',
      color: '#ef4444',
      hex: 0xef4444,
      phaseStart: 0.70,
      phaseEnd: 0.82,
      anchor: [0.55, 0.22, 0.42],
      camPos: [1.85, 0.85, 4.05],
      camTarget: [0.78, 0.02, 0.04],
      nextIds: [7],
      summary:
        'Once ventricular pressure beats arterial pressure, the aortic and pulmonary valves open. About 70 mL of blood jets out of each ventricle. The left side feeds the body; the right side feeds the lungs. Then the valves close and the beat’s mechanical work is done.',
      details: [
        '<strong>Stroke Volume:</strong> End-diastolic volume minus end-systolic volume is the stroke volume. A typical resting left ventricle ejects ~60–80 mL, leaving a residual so the chamber never wrings completely dry.',
        '<strong>Two Circuits, One Clock:</strong> The right ventricle sends deoxygenated blood through the pulmonary trunk; the left ventricle sends oxygenated blood up the aorta. Both ejections are timed by the same SA-node spark.',
        '<strong>Dicrotic Notch:</strong> When the aortic valve snaps shut, a brief rebound of pressure writes the dicrotic notch on the arterial waveform—the mechanical full stop after ejection.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Reset',
      phaseGroup: 'Recovery',
      title: 'Cells Reset Their Ions',
      layer: 'Repolarization & Pumps',
      scale: '10⁻⁹ m K⁺ channels → whole myocardium',
      rate: 'Repolarization ~150–250 ms (QT span)',
      flux: 'Na⁺/K⁺ ATPase restores gradients',
      diagTitle: 'K⁺ EFFLUX, REFRACTORY LOCK, AND THE Na⁺/K⁺ PUMP',
      diagScale: 'SCALE: 10⁻⁹ m Kᵥ PORE / MEMBRANE PATCH',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      phaseStart: 0.82,
      phaseEnd: 0.92,
      anchor: [0.72, -0.22, 0.22],
      camPos: [1.95, 0.42, 3.95],
      camTarget: [0.78, -0.12, 0.02],
      nextIds: [8],
      summary:
        'Firing is only half the cycle. Potassium channels open, positive charge leaves, and membranes snap back toward rest. ATP-powered pumps then restore the Na⁺ and K⁺ gradients. Until reset finishes, the cells refuse to fire again.',
      details: [
        '<strong>Repolarizing K⁺ Currents:</strong> Transient outward, delayed rectifier, and inward-rectifier K⁺ channels carry positive charge out. Voltage falls, Ca²⁺ channels close, and SERCA pumps cytosolic Ca²⁺ back into storage so the muscle can relax.',
        '<strong>Refractory Safety:</strong> During the plateau and early repolarization, Na⁺ channels are inactivated. A second spark cannot restart the muscle mid-squeeze—the heart is electrically locked until reset is underway.',
        '<strong>T Wave:</strong> Ventricular repolarization writes the T wave. Because recovery runs opposite in sequence to activation, the T wave is usually upright even though the cells are returning, not firing.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Leak Again',
      phaseGroup: 'Pacemaker',
      title: 'The SA Node Leaks Toward Threshold Again',
      layer: 'Closed Autorhythmic Loop',
      scale: 'Whole-heart cycle ~0.8 s at rest',
      rate: 'Resting sinus rhythm ~60–100 bpm',
      flux: '~100,000 self-started beats / day',
      diagTitle: 'DIASTOLE: FUNNY CURRENT REOPENS, CLOCK REARMS',
      diagScale: 'SCALE: SA NODE PACEMAKER POTENTIAL TRACE',
      color: '#f472b6',
      hex: 0xf472b6,
      phaseStart: 0.92,
      phaseEnd: 1.00,
      anchor: [-0.78, 1.28, 0.02],
      camPos: [-0.85, 1.72, 4.15],
      camTarget: [0.42, 0.62, 0.04],
      nextIds: [1],
      summary:
        'Diastole is not silence. As soon as SA-node cells finish resetting, HCN channels reopen, the funny current returns, and voltage begins climbing toward threshold again. The pump has rewound its own clock. No brain, no external spark—only leak, fire, pump, reset, leak.',
      details: [
        '<strong>Diastole Rearms the Fuse:</strong> Maximum diastolic potential near −60 mV is exactly the voltage that reopens HCN channels. Reset is what makes the next leak possible.',
        '<strong>A Day of Unsupervised Beats:</strong> At 70 bpm the loop closes about 100,000 times a day. Each cycle spends ATP on pumps and cross-bridges, then immediately starts the next leak.',
        '<strong>Backup Clocks Stay Quiet:</strong> AV-node and Purkinje cells also leak, but more slowly. So long as the SA node keeps arriving first, the backups never get to fire—the hierarchy is itself a timing loop.'
      ]
    }
  ];

  const PATHWAYS = [
    { from: 1, to: 2, main: true, points: [[-0.98, 1.02, 0.34], [-0.55, 1.05, 0.42], [-0.18, 0.98, 0.48]] },
    { from: 2, to: 3, main: true, points: [[-0.18, 0.98, 0.48], [-0.22, 0.72, 0.42], [-0.18, 0.48, 0.38]] },
    { from: 3, to: 4, main: true, points: [[-0.18, 0.48, 0.38], [-0.12, 0.30, 0.26], [-0.06, 0.12, 0.16]] },
    { from: 4, to: 5, main: true, points: [[-0.06, 0.12, 0.16], [0.04, -0.18, 0.18], [0.22, -0.55, 0.28]] },
    { from: 5, to: 6, main: true, points: [[0.22, -0.55, 0.28], [0.32, -0.12, 0.36], [0.55, 0.22, 0.42]] },
    { from: 6, to: 7, main: true, points: [[0.55, 0.22, 0.42], [0.68, 0.02, 0.30], [0.72, -0.22, 0.22]] },
    { from: 7, to: 8, main: true, points: [[0.72, -0.22, 0.22], [-0.05, 0.55, 0.28], [-0.78, 1.28, 0.02]] },
    { from: 8, to: 1, main: true, points: [[-0.78, 1.28, 0.02], [-0.92, 1.18, 0.16], [-0.98, 1.02, 0.34]] }
  ];

  function phaseToStage(phase) {
    const p = ((phase % 1) + 1) % 1;
    for (let i = 0; i < STEPS.length; i++) {
      const s = STEPS[i];
      if (p >= s.phaseStart && p < s.phaseEnd) return s.id;
    }
    return 1;
  }

  function membraneVoltage(phase) {
    const p = ((phase % 1) + 1) % 1;
    // Stylized SA-node pacemaker potential in mV
    if (p < 0.18) {
      const t = p / 0.18;
      return -60 + t * 20;
    }
    if (p < 0.26) {
      const t = (p - 0.18) / 0.08;
      return -40 + Math.sin(t * Math.PI) * 50;
    }
    if (p < 0.82) {
      return 8 - (p - 0.26) * 6;
    }
    if (p < 0.92) {
      const t = (p - 0.82) / 0.10;
      return 4 - t * 64;
    }
    const t = (p - 0.92) / 0.08;
    return -60 + t * 2;
  }

  function ecgSample(phase) {
    const p = ((phase % 1) + 1) % 1;
    const gauss = (x, mu, sigma, amp) => amp * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
    return (
      gauss(p, 0.32, 0.018, 0.18) +
      gauss(p, 0.545, 0.008, -0.16) +
      gauss(p, 0.575, 0.010, 1.00) +
      gauss(p, 0.605, 0.010, -0.28) +
      gauss(p, 0.78, 0.028, 0.32)
    );
  }

  return {
    STEPS,
    PATHWAYS,
    phaseToStage,
    membraneVoltage,
    ecgSample
  };
})();
