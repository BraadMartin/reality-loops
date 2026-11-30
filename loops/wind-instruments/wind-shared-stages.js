/* ============================================================================
   WIND INSTRUMENTS — SHARED 10-STAGE BASE-REALITY LOOP TOPOLOGY
   Defines the universal physical, biological, acoustic & neural stages shared
   across wind instruments, plus a clean merge helper so each instrument in
   instrument-registry.js overrides only its distinct mechanics & acoustics.
   ============================================================================ */

window.WIND_SHARED_STAGES = (() => {
  // Shared anatomical coordinate landmarks (TRUE TO SCALE: 1.0 unit = 1.0 meter)
  // Musician centered at X = 0, seated/upper-body pelvis at Y = 0, facing -Z.
  // Player's RIGHT side = +X, Player's LEFT side = -X.
  const ANATOMY = {
    pelvisY: 0.0,
    diaphragm: [0.0, 0.30, 0.015],
    lungsCenter: [0.0, 0.455, 0.005],
    leftLung: [-0.078, 0.46, 0.005],
    rightLung: [0.078, 0.46, 0.005],
    tracheaTop: [0.0, 0.72, -0.025],
    oralCavity: [0.0, 0.816, -0.056],
    mouth: [0.0, 0.812, -0.098], // Exact lip aperture & mouthpiece contact point
    headCenter: [0.0, 0.892, 0.0],
    leftEar: [-0.086, 0.885, 0.012],
    rightEar: [0.086, 0.885, 0.012],
    leftCochlea: [-0.054, 0.880, 0.012],
    rightCochlea: [0.054, 0.880, 0.012],
    brainstem: [0.0, 0.852, 0.028],
    auditoryCortexL: [-0.056, 0.905, 0.008],
    auditoryCortexR: [0.056, 0.905, 0.008],
    motorCortex: [0.0, 0.958, 0.002],
    cerebellum: [0.0, 0.848, 0.068],
    leftShoulder: [-0.195, 0.635, 0.018],
    rightShoulder: [0.195, 0.635, 0.018],
    upperArmLen: 0.315,
    forearmLen: 0.275
  };

  // =========================================================================
  // ALL 10 UNIVERSAL STAGES OF THE WIND INSTRUMENT REALITY LOOP
  // Shared body/ear/brain stages are inherited automatically by every
  // instrument; instrument-specific overrides merge cleanly on top.
  // =========================================================================
  const BASE_STAGES = [
    {
      id: 1,
      shortLabel: 'Lungs & Breath',
      phaseGroup: 'Respiratory Engine',
      sharedScope: 'Shared Anatomy · Instrument-Specific Pressure & Flow',
      title: 'Diaphragm Drive & Alveolar Air Compression',
      layer: 'Gas Thermodynamics & Muscle Biophysics',
      scale: '10⁻¹⁰ – 10⁻¹ m (N₂/O₂ to Lungs)',
      rate: '1–15 kPa · 0.08–1.2 L/s',
      flux: '~10²² Molecules / Breath',
      diagTitle: 'BOYLE’S LAW ALVEOLAR PRESSURIZATION (PV = nRT)',
      diagScale: 'SCALE: 200 µm ALVEOLI / 10⁻¹⁰ m AIR GAS',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [0.02, 0.42, 0.04],
      camPos: [0.85, 0.56, 0.72],
      camTarget: [0.0, 0.43, 0.0],
      nextIds: [2],
      summary:
        'Every musical phrase begins as controlled thermodynamics. Contracting your dome-shaped diaphragm and external intercostals expands the thoracic cavity, dropping lung pressure below atmospheric (101.3 kPa) so room air rushes in. To play a note, your abdominal wall and internal intercostals squeeze against natural lung recoil—pressurizing ~300 million microscopic alveoli to drive a dense, steady stream of N₂, O₂, CO₂, and H₂O molecules up the trachea.',
      details: [
        '<strong>Boyle’s Law & Molecular Collisions:</strong> Air pressure is literally trillions of nitrogen (78%) and oxygen (21%) molecules colliding against alveolar walls at ~500 m/s thermal RMS speed. Shrinking lung volume forces more impacts per square meter per second, elevating pressure ΔP above ambient room air.',
        '<strong>Pulmonary Surfactant & Elastic Recoil:</strong> Microscopic alveoli (~200 µm) are lined with water whose surface tension would collapse them without phospholipid surfactant molecules lowering surface energy. Stretched elastin protein fibers store mechanical spring energy during inhalation and smoothly push air out as you exhale.',
        '<strong>Antagonistic Support Control:</strong> Skilled players never merely “relax” air out—they balance inward abdominal pressure (rectus abdominis, obliques, transversus) against gentle outward inspiratory hold, stabilizing blowing pressure within a few tens of pascals.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Vocal Tract',
      phaseGroup: 'Airflow Shaping',
      sharedScope: 'Shared Vocal Tract · Instrument-Specific Voicing & Tonguing',
      title: 'Larynx, Vocal Tract Resonance & Tongue Articulation',
      layer: 'Fluid Continuity & Duct Acoustics',
      scale: '10⁻³ – 10⁻¹ m (Glottis to Oral Cavity)',
      rate: '5–35 m/s Jet Acceleration',
      flux: '1–5 ms Tongue Release',
      diagTitle: 'ORAL CAVITY VOICING & TONGUE-TIP ARTICULATION',
      diagScale: 'SCALE: 10⁻² m VOCAL TRACT STREAMLINES',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [0.0, 0.785, -0.045],
      camPos: [0.56, 0.84, -0.26],
      camTarget: [0.0, 0.80, -0.05],
      nextIds: [3],
      summary:
        'Compressed warm air (~37°C, ~95% humidity) ascends through an open larynx—vocal folds held apart to avoid friction—into the pharynx and mouth. Sealed off from the nasal passages by the raised soft palate (velum), the tongue acts as both a fluid nozzle and a tunable secondary acoustic chamber, shaping airflow velocity and releasing crisp millisecond note attacks.',
      details: [
        '<strong>Continuity Equation & Jet Focusing:</strong> By mass conservation (A₁v₁ = A₂v₂), raising the arched back of the tongue narrows the palatal channel, accelerating bulk air velocity toward the lips while sculpting laminar streamlines.',
        '<strong>Coupled Vocal-Tract Impedance:</strong> The oral cavity behaves as an upstream acoustic resonator whose natural impedance peak (tuned by vowel shape “aw” → “oo” → “ee”) couples across the lip reed to reinforce high partials and stabilize pitch slotting.',
        '<strong>Millisecond Boundary-Layer Release:</strong> To articulate a note (“tu” / “du”), the tongue tip momentarily seals against the upper alveolar ridge behind the teeth, damming pressurized air; snapping it back releases a razor-sharp pressure wavefront to start lip oscillation cleanly.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Embouchure',
      phaseGroup: 'Acoustic Generator',
      sharedScope: 'Shared Aeroelastic Physics · Distinct Mouthpiece & Aperture',
      title: 'Embouchure Tension & Bernoulli Lip-Reed Oscillation',
      layer: 'Aeroelastic Fluid–Structure Coupling',
      scale: '10⁻⁴ – 10⁻² m (Lip Slit & Mouthpiece)',
      rate: '60–1,050 Hz Oscillation',
      flux: 'DC Airflow → AC Pressure Pulses',
      diagTitle: 'BERNOULLI LIP-REED SELF-OSCILLATION & CUP COUPLING',
      diagScale: 'SCALE: 0.5–3 mm APERTURE / MOUTHPIECE CUP',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [0.0, 0.812, -0.105],
      camPos: [0.46, 0.85, -0.34],
      camTarget: [0.0, 0.81, -0.11],
      nextIds: [4, 5],
      summary:
        'Steady airflow from the lungs makes no musical tone on its own—it must be chopped into rhythmic pressure pulses. Ringed by the orbicularis oris and anchored by buccinator and zygomaticus muscles against the brass rim, your lips act as a living pressure-controlled valve that converts silent DC breath into a periodic acoustic pulse train entering the mouthpiece cup.',
      details: [
        '<strong>Bernoulli Drop & Tissue Elasticity:</strong> Mouth pressure pushes the tense lip margins slightly outward and apart. As air jets through the narrow slit, kinetic energy surges while static pressure drops (P + ½ρv² = const). That suction—combined with lip muscle stiffness and returning horn pressure—snaps the lips shut, repeating hundreds of times per second.',
        '<strong>Phase-Locked Acoustic Feedback:</strong> Unlike a purely mechanical buzzer, the lips are strongly coupled to standing pressure waves bouncing back from the instrument bore, locking lip vibration precisely onto one of the horn’s resonant modes.',
        '<strong>Mouthpiece Helmholtz “Popping” Resonance:</strong> The hollow cup volume and narrow throat form a tiny Helmholtz cavity (typically 450–850 Hz) that acts as an acoustic transformer—boosting mid/high spectral transfer efficiency into the leadpipe.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Hands & Valves',
      phaseGroup: 'Mechanical Geometry',
      sharedScope: 'Instrument-Specific Mechanism · Shared Tactile Biomechanics',
      title: 'Bilateral Hand Control & Acoustic Length Geometry',
      layer: 'Macroscopic Mechanics & Tactile Fields',
      scale: '10⁻⁹ – 10⁰ m (Contact Force to Tubing)',
      rate: '15–60 ms Pitch Transition',
      flux: 'ΔL = L·(2^(n/12) − 1)',
      diagTitle: 'REAL-TIME TUBE LENGTH ROUTING MECHANISM',
      diagScale: 'SCALE: 10⁻³ – 10⁻¹ m BRASS MECHANICS',
      color: '#f97316',
      hex: 0xf97316,
      anchor: [0.0, 0.72, -0.32],
      camPos: [0.68, 0.84, -0.68],
      camTarget: [0.0, 0.74, -0.30],
      nextIds: [5],
      summary:
        'A single fixed brass tube can only play notes along one natural harmonic series. To play every chromatic pitch—and adjust microtonal tuning—both hands work in continuous coordination: one hand physically alters the air column’s geometric path length while the other supports balance, kicks tuning slides, or shapes the bell opening.',
      details: [
        '<strong>Geometric Length-to-Pitch Law:</strong> Because resonant wavelengths scale linearly with acoustic path length (fₙ ≈ n·c / 2L), lowering pitch by one semitone requires lengthening the vibrating air column by exactly 5.946% (2^(1/12) − 1).',
        '<strong>Electromagnetic Contact & Tribology:</strong> Fingertip keratin never atomically touches brass or nickel-silver—Coulomb electron-cloud repulsion transmits force into mechanical levers, springs, or slides gliding on micrometer-thin valve/slide oil films.',
        '<strong>Proprioceptive Precision:</strong> Muscle spindles and tendon Golgi organs report exact joint angles and fingertip pressure back to the somatosensory cortex, letting players land sub-millimeter slide positions or instantaneous valve combinations without looking.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Bore Acoustics',
      phaseGroup: 'Instrument Physics',
      sharedScope: 'Shared Wave Equations · Distinct Bore Profile & Nonlinearity',
      title: 'Bore Standing Waves & Nonlinear Brass Shock Steepening',
      layer: 'Compressible Acoustics & Boundary Layers',
      scale: '10⁻⁴ – 10⁰ m (Wall Layer to Bore Length)',
      rate: 'c ≈ 347 m/s (Warm Humid Air)',
      flux: 'Standing Harmonics + Shock Fronts',
      diagTitle: 'STANDING PRESSURE WAVE & NONLINEAR SHOCK STEEPENING',
      diagScale: 'SCALE: 10⁻² m BORE / λ = 0.5–4.0 m',
      color: '#eab308',
      hex: 0xeab308,
      anchor: [0.0, 0.72, -0.45],
      camPos: [0.85, 0.82, -0.75],
      camTarget: [0.0, 0.74, -0.40],
      nextIds: [6, 3],
      summary:
        'Inside the brass tubing, individual air molecules oscillate back and forth only micrometers—yet the pressure wave itself rockets down the bore at ~347 m/s (elevated by warm ~30°C humid exhaled breath). Reflecting off the bell flare back toward the lips, forward and backward waves interfere into glowing standing-wave pressure antinodes that lock the instrument’s pitch and forge its brassy harmonic brilliance.',
      details: [
        '<strong>Standing-Wave Constructive Interference:</strong> At discrete resonant frequencies, outgoing compressions and bell-reflected rarefactions superpose into stationary nodes and antinodes. The high-pressure peak right at the mouthpiece feeds back to synchronize the player’s lips.',
        '<strong>Nonlinear Acoustic Shock Steepening (Why Brass Sounds “Brassy”):</strong> At loud dynamics, internal bore pressures reach 160–175 dB SPL! Because compression crests are adiabatically warmer than rarefaction troughs, crests travel slightly faster (c ∝ √T). Over meters of tubing, smooth sine waves steepen into crisp sawtooth shock fronts bursting with shimmering high harmonics.',
        '<strong>Viscothermal Boundary Layer (~0.1 mm):</strong> Within a hair-thin layer against the brass wall, molecular shear viscosity and thermal conduction into the metal damp the highest vibrations slightly—warming the brass microscopically while smoothing harsh edge frequencies.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Bell & Sound Waves',
      phaseGroup: 'Acoustic Radiation',
      sharedScope: 'Shared Wave Propagation · Distinct Bell Direction & Cutoff',
      title: 'Bell Impedance Matching, Radiation & Path to the Ears',
      layer: '3D Acoustic Radiation & Diffraction',
      scale: '10⁻⁹ – 10¹ m (Air Displacement to Room)',
      rate: '343 m/s (20°C Room Air)',
      flux: '1–5% Radiated Energy · 3 Ear Paths',
      diagTitle: 'BELL HIGH-PASS CUTOFF, POLAR LOBE & 3 EAR PATHWAYS',
      diagScale: 'SCALE: 0.1–3 m RADIATION FIELD',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [0.0, 0.76, -0.62],
      camPos: [1.05, 0.96, -0.82],
      camTarget: [0.0, 0.80, -0.35],
      nextIds: [7],
      summary:
        'Surprisingly, over 95% of acoustic energy inside a brass instrument reflects right back at the bell—that reflection is what sustains the standing wave! The flaring hyperbolic bell acts as a frequency-dependent impedance transformer, radiating the remaining energy as expanding 3D compression waves that reach your ears via direct air diffraction, early room reflections, and direct skull bone conduction.',
      details: [
        '<strong>Bell Cutoff Frequency (f_c) Filter:</strong> Low frequencies (long wavelengths) see the bell rim as a sudden cliff and reflect inward to stabilize pitch; high frequencies above the bell’s geometric cutoff glide smoothly out into room air, focusing into a directional acoustic beam.',
        '<strong>Nanometer Longitudinal Ripples:</strong> A 90 dB musical tone traveling through room air at 343 m/s represents a tiny ±0.6 Pa pressure ripple (0.0006% of atmospheric pressure) displacing N₂ and O₂ molecules by mere nanometers as waves ripple outward.',
        '<strong>Three Simultaneous Paths to Your Cochlea:</strong> Players hear themselves through (1) near-field air waves diffracting around the head to both ears, (2) reflected wavefronts bouncing off floor, music stand, and concert hall walls, and (3) bone conduction—mechanical vibrations traveling from the mouthpiece through upper teeth and skull bones directly into the inner ear.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Ear & Cochlea',
      phaseGroup: 'Auditory Transduction',
      sharedScope: 'Shared Human Auditory Biomechanics (Universal)',
      title: 'Eardrum, Ossicles & Cochlear Hair-Cell Mechanotransduction',
      layer: 'Biomechanics & Nanoscale Ion Gating',
      scale: '3 × 10⁻¹⁰ – 3.5 × 10⁻² m (Tip-Link to Cochlea)',
      rate: '~22× Impedance Pressure Boost',
      flux: '0.3 nm Threshold Deflection',
      diagTitle: 'TONOTOPIC BASILAR WAVE & 0.3 nm STEREOCILIA K⁺ GATING',
      diagScale: 'SCALE: 35 mm COCHLEA / 10⁻⁹ m TIP-LINK',
      color: '#ec4899',
      hex: 0xec4899,
      anchor: [0.095, 0.888, 0.012],
      camPos: [0.50, 0.94, 0.24],
      camTarget: [0.06, 0.885, 0.012],
      nextIds: [8],
      summary:
        'Sound waves sculpted by your outer ear (pinna) resonate down the 2.5 cm ear canal to vibrate the paper-thin eardrum. Three tiny middle-ear bones—malleus, incus, and stapes—act as a precision lever and hydraulic piston to drive fluid waves inside your spiral cochlea, where atomic-scale hair deflections pop open ion channels to convert air vibrations into electricity.',
      details: [
        '<strong>22× Middle-Ear Impedance Transformer:</strong> Because cochlear fluid is ~3,500× denser than air, bare sound would bounce 99.9% off water. Focusing the larger eardrum area (55 mm²) onto the tiny stapes footplate (3.2 mm²) plus a 1.3× lever ratio boosts pressure ~22×, transferring acoustic energy cleanly into perilymph fluid.',
        '<strong>Living Biological Fourier Transform:</strong> Inside the 2.5-turn coiled cochlea, the 35 mm basilar membrane transitions from stiff and narrow at the base (resonating at 20 kHz) to wide and floppy at the apex (20 Hz). Every harmonic partial of your note peaks at its own exact spatial address along the spiral.',
        '<strong>Atomic-Scale Tip-Link Ion Gating:</strong> Fluid shear bends microscopic stereocilia bundles on ~3,500 inner hair cells by as little as 0.3 nanometers—the width of a single atom! Molecular protein filaments (cadherin-23 / protocadherin-15) yank open TMC1/2 channels, flooding K⁺ ions from the +80 mV endolymph into the cell in under 10 microseconds.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Auditory Nerve',
      phaseGroup: 'Neural Encoding',
      sharedScope: 'Shared Auditory Brainstem Pathway (Universal)',
      title: 'Ribbon Synapses, Phase-Locking & Brainstem Pitch Decoding',
      layer: 'Synaptic Bioelectricity & Microsecond Timing',
      scale: '10⁻⁸ – 10⁻¹ m (Synapse to Brainstem)',
      rate: '10 µs Interaural Resolution',
      flux: '~30,000 Spiral Ganglion Axons',
      diagTitle: 'PHASE-LOCKED SPIKE TRAINS & HARMONIC PERIODICITY',
      diagScale: 'SCALE: 10⁻⁴ s SPIKE TIMING / CN VIII',
      color: '#f472b6',
      hex: 0xf472b6,
      anchor: [0.042, 0.865, 0.025],
      camPos: [0.46, 0.90, 0.34],
      camTarget: [0.02, 0.875, 0.02],
      nextIds: [9],
      summary:
        'Depolarized hair cells open voltage-gated Ca²⁺ channels at ultra-fast ribbon synapses, releasing glutamate packets synchronized to the exact crests of your instrument’s sound wave. Action potentials race along ~30,000 vestibulocochlear nerve (CN VIII) fibers through brainstem nuclei that extract pitch to single-cent precision, measure brightness, and pinpoint spatial reflections.',
      details: [
        '<strong>Dual Pitch Coding (Place + Phase-Locking):</strong> Below ~4 kHz, auditory nerve fibers fire spikes preferentially at the positive pressure crest of each acoustic cycle. Combining <em>where</em> fibers fire on the cochlea (tonotopic place) with <em>when</em> they fire (inter-spike interval) yields extraordinary pitch acuity—detecting errors under 3–5 cents (~0.25% frequency).',
        '<strong>Harmonic Template & Missing Fundamental:</strong> In the cochlear nucleus and inferior colliculus, neural coincidence networks correlate simultaneous overtone spacings (2f, 3f, 4f…) to compute a unified pitch percept—even when low brass fundamentals are weak in the radiated spectrum.',
        '<strong>Bilateral Acoustic Scene Analysis:</strong> Comparing microsecond arrival differences (ITD) and ear-to-ear level differences (ILD) in the superior olivary complex separates your instrument’s direct sound from room reverberation and ensemble neighbors.'
      ]
    },
    {
      id: 9,
      shortLabel: 'Brain & Feedback',
      phaseGroup: 'Sensorimotor Control',
      sharedScope: 'Shared Auditory–Motor Cortex · Instrument-Specific Internal Model',
      title: 'Auditory–Motor Cortex, Efference Copy & Next-Note Planning',
      layer: 'Recurrent Cortical–Cerebellar Computation',
      scale: '86 Billion Neurons · 10¹⁴ Synapses',
      rate: '~50–120 ms Closed-Loop Correction',
      flux: 'Forward Prediction ↔ Auditory Error',
      diagTitle: 'EFFERENCE COPY COMPARATOR & CEREBELLAR CORRECTION',
      diagScale: 'SCALE: CORTICAL–CEREBELLAR FEEDBACK LOOP',
      color: '#c084fc',
      hex: 0xc084fc,
      anchor: [0.0, 0.962, 0.015],
      camPos: [-0.54, 1.06, 0.42],
      camTarget: [0.0, 0.91, 0.01],
      nextIds: [10],
      summary:
        'Signals arrive at Heschl’s gyrus (Primary Auditory Cortex, A1) and stream into auditory-motor networks linking superior temporal, premotor, basal ganglia, and cerebellar circuits. Your brain constantly compares what it <em>hears</em> against an internal prediction (efference copy) of the intended pitch, timbre, and rhythm—computing micro-corrections and launching the synchronized motor blueprint for the next note.',
      details: [
        '<strong>Predictive Forward Models (Audiation):</strong> Before a single muscle moves for the next note, premotor cortex and cerebellum simulate the exact acoustic target and send an <em>efference copy</em> to auditory cortex. Hearing a 7-cent sharp attack instantly generates a prediction-error signal.',
        '<strong>Cerebellar Millisecond Calibration:</strong> Holding ~69 billion densely packed neurons, the cerebellum continuously recalibrates fine motor gain—adjusting lip stiffness, breath pressure, tongue height, and valve/slide trajectory within ~50–120 ms of auditory feedback.',
        '<strong>Somatotopic Motor Orchestration (M1):</strong> Primary motor cortex maps vast cortical real estate specifically to the lips, tongue, larynx, and fingers (the motor homunculus), packaging parallel time-aligned commands so breath, embouchure, and hands shift simultaneously on the next beat.'
      ]
    },
    {
      id: 10,
      shortLabel: 'Nerves & Muscles',
      phaseGroup: 'Motor Actuation',
      sharedScope: 'Shared Saltatory & Myosin Physics · Instrument-Specific Motor Map',
      title: 'Descending Motor Tracts & ATP Myosin–Actin Actuation',
      layer: 'Cellular Bioelectricity & Molecular Motors',
      scale: '10⁻⁸ – 10⁰ m (Sarcomere to Arm/Torso)',
      rate: '50–120 m/s Saltatory Nerve Conduction',
      flux: '4 Synchronized Neuromuscular Pipelines',
      diagTitle: 'PARALLEL CRANIAL/SPINAL NERVES & ATP MYOSIN STROKE',
      diagScale: 'SCALE: 10⁻⁵ m AXON / 10⁻⁸ m SARCOMERE',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [0.18, 0.65, 0.04],
      camPos: [0.82, 0.78, 0.56],
      camTarget: [0.08, 0.60, 0.0],
      nextIds: [1, 2, 3, 4],
      summary:
        'Motor commands exit the brain down four distinct myelinated nerve highways simultaneously—cranial nerves to lips and tongue, phrenic and thoracic nerves to diaphragm and abs, and brachial plexus nerves down both arms to the hands. At every muscle fiber, electrical spikes trigger Ca²⁺ release and ATP-fueled myosin motors that physically ratchet actin filaments nanometers forward, closing the Reality Loop into the next note.',
      details: [
        '<strong>Delay-Compensated Parallel Nerves:</strong> Because the facial nerve (CN VII, ~15 cm to lips) and hypoglossal nerve (CN XII to tongue) are far shorter than spinal pathways down to the fingers (~90 cm) and diaphragm (~50 cm), the brain staggers firing by milliseconds so every muscle arrives in tight musical synchrony.',
        '<strong>Saltatory Ion Conduction:</strong> Voltage-gated Na⁺ channels fire +30 mV spikes leaping between myelin-insulated Nodes of Ranvier at up to 120 m/s, crossing 20 nm neuromuscular junctions via acetylcholine vesicles.',
        '<strong>ATP-Powered Myosin Power Strokes:</strong> Inside sarcomeres, Ca²⁺ binds troponin to uncover actin sites. Billions of myosin protein heads hydrolyze ATP (ATP → ADP + Pᵢ) to pivot ~10 nm per stroke—contracting diaphragm/abs (Stage 1), arching the tongue (Stage 2), micro-tuning embouchure tension (Stage 3), and actuating valves or slide (Stage 4) to begin the next note!'
      ]
    }
  ];

  /**
   * Merge shared universal stage definitions with an instrument's unique
   * overrides (instrumentNote, metrics, extra/custom details, 3D anchor/camera).
   */
  function resolveStagesForInstrument(instrument) {
    const overrides = (instrument && instrument.stageOverrides) || {};
    return BASE_STAGES.map((base) => {
      const ov = overrides[base.id] || {};
      return {
        ...base,
        ...ov,
        // Always keep base details and optionally prepend/append instrument-specific bullet(s)
        details: ov.details
          ? ov.details
          : ov.extraDetails
            ? [...ov.extraDetails, ...base.details]
            : base.details,
        instrumentNote: ov.instrumentNote || '',
        instrumentMetricLabel: ov.instrumentMetricLabel || 'Instrument Spec',
        instrumentMetricVal: ov.instrumentMetricVal || instrument.quickSpec
      };
    });
  }

  return {
    ANATOMY,
    BASE_STAGES,
    resolveStagesForInstrument
  };
})();
