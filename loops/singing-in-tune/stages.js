/* ============================================================================
   SINGING IN TUNE — 10-STAGE AUDITORY-MOTOR PITCH LOOP
   Core loop: brain picks a target pitch -> breath drives vocal folds ->
   sound reaches the ears through air AND bone conduction -> auditory cortex
   compares heard pitch to the target -> larynx muscles retune in ~150 ms.
   ============================================================================ */

window.SINGING_STAGES = (() => {
  const LANDMARKS = {
    pelvisY: 0.0,
    diaphragm: [0.0, 0.305, 0.012],
    lungsCenter: [0.0, 0.46, 0.004],
    larynx: [0.0, 0.728, -0.022],
    mouth: [0.0, 0.812, -0.098],
    headCenter: [0.0, 0.892, 0.0],
    leftEar: [-0.086, 0.885, 0.012],
    rightEar: [0.086, 0.885, 0.012],
    leftCochlea: [-0.052, 0.880, 0.012],
    rightCochlea: [0.052, 0.880, 0.012],
    auditoryCortexL: [-0.056, 0.905, 0.008],
    auditoryCortexR: [0.056, 0.905, 0.008],
    motorCortex: [0.0, 0.958, 0.002],
    cerebellum: [0.0, 0.848, 0.068]
  };

  const OVERVIEW_CAM = {
    pos: [1.18, 0.92, -1.42],
    target: [0.0, 0.62, -0.04]
  };

  const STAGES = [
    {
      id: 1,
      shortLabel: 'Target Pitch',
      phaseGroup: 'Auditory-Motor Plan',
      sharedScope: 'Feedforward Intention · Inverse Model',
      title: 'Motor Cortex Picks a Target Pitch',
      layer: 'Cortical Intention & Internal Models',
      scale: '10⁻⁵ – 10⁻¹ m (Cortical columns to larynx map)',
      rate: 'Plan formed tens of ms before phonation',
      flux: 'Target F0 stored as an auditory goal',
      diagTitle: 'AUDITORY TARGET VS. FEEDFORWARD LARYNX COMMAND',
      diagScale: 'SCALE: 10⁻² m SENSORIMOTOR CORTEX',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [0.0, 0.958, 0.002],
      labelOffset: [0.0, 0.18, -0.04],
      camPos: [0.42, 1.08, -0.28],
      camTarget: [0.0, 0.94, 0.0],
      nextIds: [2],
      summary:
        'A sung note begins as an auditory goal, not a muscle twitch. Premotor and motor cortex hold the intended pitch, while an inverse model converts that heard target into a first-guess set of larynx tensions and breath pressure. That feedforward command is why trained singers can start a note close to pitch even before they have heard themselves.',
      details: [
        '<strong>Auditory Goal, Not a Frequency Number:</strong> The plan is stored as the sound you expect to hear. Supplementary motor area and inferior frontal cortex sequence the phrase; laryngeal motor cortex maps that goal onto cricothyroid and thyroarytenoid drive.',
        '<strong>DIVA-Style Inverse Model:</strong> Speech-motor models treat singing as the same loop with tighter pitch tolerances. The inverse map is learned: years of hearing your own voice teach which muscle pattern produces which F0.',
        '<strong>Why Feedback Still Matters:</strong> Feedforward gets you close. Drift in breath pressure, fatigue, and room acoustics still push F0 off target, so the ~150 ms auditory correction loop stays active for the whole note.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Breath Drive',
      phaseGroup: 'Respiratory Engine',
      sharedScope: 'Subglottal Pressure · Appoggio',
      title: 'Diaphragm & Ribs Pressurize the Lungs',
      layer: 'Gas Thermodynamics & Muscle Biophysics',
      scale: '10⁻¹⁰ – 10⁻¹ m (Air molecules to thorax)',
      rate: '0.4–2.5 kPa subglottal pressure',
      flux: '~10²² Molecules / Phrase',
      diagTitle: 'SUBGLOTTAL PRESSURE DRIVING THE GLOTTIS',
      diagScale: 'SCALE: 10⁻¹ m THORAX / 10⁻¹⁰ m AIR GAS',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [0.02, 0.42, 0.04],
      labelOffset: [0.22, 0.02, 0.04],
      camPos: [0.82, 0.54, 0.70],
      camTarget: [0.0, 0.43, 0.0],
      nextIds: [3],
      summary:
        'Pitch is set mainly by vocal-fold tension, but the folds cannot oscillate without a pressure head. The diaphragm and rib cage compress alveolar air so a steady stream rises through the trachea. Singers balance abdominal support against inspiratory hold so pressure stays smooth; a sudden pressure jump can shove F0 sharp even if the larynx command did not change.',
      details: [
        '<strong>Boyle’s Law in the Alveoli:</strong> Shrinking lung volume raises the collision rate of N₂ and O₂ molecules against alveolar walls. Typical singing subglottal pressure is a few hundred to a couple of thousand pascals above atmosphere.',
        '<strong>Pressure Couples Into Pitch:</strong> Higher subglottal pressure slightly raises F0 because the folds are blown farther apart and recoil faster. The auditory loop hears that drift and retunes laryngeal tension to cancel it.',
        '<strong>Phrase Breath Cycle:</strong> A short inhale (~20% of the cycle) fills the lungs; the long pressurized exhale is the singing stroke. Air particles in the 3D view ride that path from lungs to glottis to lips.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Vocal Folds',
      phaseGroup: 'Acoustic Generator',
      sharedScope: 'Myoelastic–Aerodynamic Oscillation',
      title: 'Vocal Folds Chop Breath Into Pitch Pulses',
      layer: 'Aeroelastic Fluid–Structure Coupling',
      scale: '10⁻⁴ – 10⁻² m (Glottal slit & fold tissue)',
      rate: '80–1,100 Hz sung F0',
      flux: 'DC airflow → AC glottal pulses',
      diagTitle: 'MYOELASTIC–AERODYNAMIC VOCAL-FOLD CYCLE',
      diagScale: 'SCALE: 0.1–3 mm GLOTTAL APERTURE',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [0.0, 0.728, -0.028],
      labelOffset: [-0.20, -0.02, -0.04],
      camPos: [0.28, 0.76, -0.22],
      camTarget: [0.0, 0.73, -0.03],
      nextIds: [4],
      summary:
        'Steady lung pressure is silent until the vocal folds turn it into a pulse train. The folds are living tissue: they are blown apart, then Bernoulli suction and elastic recoil snap them shut. How many times that cycle repeats each second is the fundamental frequency you hear as pitch. Cricothyroid stretch raises F0; thyroarytenoid bulk and slack lower it.',
      details: [
        '<strong>Myoelastic–Aerodynamic Theory:</strong> Subglottal pressure opens the glottis. Fast flow through the slit drops static pressure (Bernoulli). Tissue elasticity plus that suction close the folds, launching a pressure pulse up the vocal tract.',
        '<strong>Tension, Length, Mass:</strong> F0 ≈ (1 / 2L) √(σ / ρ) for a simple string picture. Real folds are layered muscle and mucosa, but the same rule holds: tighter and thinner → higher pitch.',
        '<strong>The Correction Target:</strong> Stage 9’s ~150 ms retune acts here. Small CT/TA adjustments change fold tension within a fraction of a vibrato cycle, pulling F0 back toward the auditory target.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Vocal Tract',
      phaseGroup: 'Resonance & Radiation',
      sharedScope: 'Formants · Mouth Radiation',
      title: 'Pharynx and Mouth Shape Vowels, Then Radiate Sound',
      layer: 'Duct Acoustics & Free-Field Radiation',
      scale: '10⁻² – 10⁰ m (Tract length to first wavefront)',
      rate: 'c ≈ 350 m/s in warm humid air',
      flux: 'Harmonic stack + vowel formants',
      diagTitle: 'VOCAL-TRACT FORMANTS & MOUTH RADIATION',
      diagScale: 'SCALE: 17 cm TRACT / λ = 0.3–4 m',
      color: '#f97316',
      hex: 0xf97316,
      anchor: [0.0, 0.812, -0.098],
      labelOffset: [0.0, -0.10, -0.20],
      camPos: [0.46, 0.86, -0.36],
      camTarget: [0.0, 0.81, -0.08],
      nextIds: [5, 6],
      summary:
        'Glottal pulses are a buzzy harmonic stack. The pharynx, tongue, and lips form a ~17 cm resonator whose formants pick out the vowel. Sound then leaves the mouth as expanding pressure waves. From this branch the loop splits: some energy travels through room air to the ears, and some vibrates the skull straight into the cochlea.',
      details: [
        '<strong>Source–Filter Split:</strong> F0 is the source (vocal folds). Formants F1–F3 are the filter (tract shape). Changing vowel does not by itself retune pitch, but tract impedance can tug slightly on fold vibration.',
        '<strong>Mouth as a Radiator:</strong> The open mouth is a small piston. Low frequencies diffract around the head; higher partials beam more forward. Air-conducted self-hearing is therefore quieter and spectrally different from a microphone 30 cm away.',
        '<strong>Two Hearing Paths Begin Here:</strong> Air conduction leaves the lips. Bone conduction starts because the same pulses shake the larynx, mandible, and cranial bone. Both paths reconverge at the cochlea.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Air Path',
      phaseGroup: 'Air-Conducted Hearing',
      sharedScope: 'External Ear · Tympanic Chain',
      title: 'Air-Conducted Voice Travels Mouth → Room → Eardrum',
      layer: 'Airborne Acoustics & Middle-Ear Matching',
      scale: '10⁻³ – 10⁰ m (Pinna to oval window)',
      rate: '~0.5–1.5 ms mouth-to-ear delay',
      flux: 'Pressure wave → ossicle lever gain',
      diagTitle: 'AIR-CONDUCTION PATH: MOUTH, PINNA, EARDRUM',
      diagScale: 'SCALE: 10⁻² m OUTER & MIDDLE EAR',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [0.12, 0.86, -0.16],
      labelOffset: [0.22, 0.10, -0.06],
      camPos: [0.52, 0.92, -0.18],
      camTarget: [0.08, 0.88, -0.02],
      nextIds: [7],
      summary:
        'The voice you hear “out in the room” is air conduction. Pressure waves leave the mouth, diffract around the cheeks, and are collected by the pinna. The eardrum and ossicles match air impedance to cochlear fluid. This path carries the vowel’s higher formants clearly, and it is the only path a recording can capture.',
      details: [
        '<strong>Delay Is Tiny, Spectrum Is Not:</strong> Sound covers the ~20–30 cm from mouth to ear in about a millisecond. The important difference is filtering: the head shadow and pinna reshape the spectrum before it hits the drum.',
        '<strong>Middle-Ear Transformer:</strong> The tympanic membrane and ossicular lever trade a large, low-force air motion for a smaller, higher-force push on the oval window, recovering most of the impedance mismatch with cochlear fluid.',
        '<strong>Recordings Drop the Other Path:</strong> A microphone hears almost only this air path (plus room). Playback therefore lacks the bone-conducted low-frequency body you always hear while singing — the main reason a recorded voice sounds “wrong.”'
      ]
    },
    {
      id: 6,
      shortLabel: 'Bone Path',
      phaseGroup: 'Bone-Conducted Hearing',
      sharedScope: 'Skull Vibration · Cochlear Drive',
      title: 'Bone Conduction Sends the Voice Through the Skull',
      layer: 'Structural Vibration & Inertial Cochlear Drive',
      scale: '10⁻⁶ – 10⁻¹ m (Tissue displacement to cranium)',
      rate: 'Near-zero extra delay vs. air path',
      flux: 'Low-frequency energy, especially < ~1 kHz',
      diagTitle: 'BONE-CONDUCTION PATH: LARYNX → SKULL → COCHLEA',
      diagScale: 'SCALE: 10⁻¹ m CRANIUM / µm BONE MOTION',
      color: '#f472b6',
      hex: 0xf472b6,
      anchor: [0.0, 0.90, 0.06],
      labelOffset: [-0.22, 0.12, 0.06],
      camPos: [0.38, 0.98, 0.42],
      camTarget: [0.0, 0.89, 0.02],
      nextIds: [7],
      summary:
        'While you sing, vocal-fold pulses also vibrate the larynx, jaw, and skull. That mechanical wave reaches the cochlea without ever becoming room sound. Bone conduction is rich in low frequencies, arrives with essentially no extra delay, and is a large part of why your live voice feels fuller and lower than a recording of the same note.',
      details: [
        '<strong>Three Bone Mechanisms:</strong> Inertial lag of the ossicles, compression of the cochlear bone, and sound radiated into the ear canal all contribute. For self-voice, the larynx-to-skull route is especially strong.',
        '<strong>Low-Frequency Dominance:</strong> Bone-conducted self-voice carries usable F0 energy and relatively less high-frequency vowel detail than air conduction. Below roughly 0.7–1.5 kHz it can dominate what you hear of yourself.',
        '<strong>Occlusion Makes It Obvious:</strong> Plugging your ears blocks air conduction and boosts bone-conducted lows (the occlusion effect). Your voice suddenly sounds boomy — evidence that the skull path was always in the mix.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Cochlea',
      phaseGroup: 'Inner-Ear Transduction',
      sharedScope: 'Basilar Membrane · Hair Cells',
      title: 'Both Paths Become Spikes in the Cochlea',
      layer: 'Fluid Waves & Mechanotransduction',
      scale: '10⁻⁹ – 10⁻² m (Stereocilia to unrolled cochlea)',
      rate: 'Tonotopic map ~20 Hz–20 kHz',
      flux: 'Air + bone → one auditory nerve stream',
      diagTitle: 'COCHLEAR MERGE: AIR + BONE ON THE BASILAR MEMBRANE',
      diagScale: 'SCALE: 35 mm COCHLEA / 10⁻⁹ m TIP LINKS',
      color: '#ec4899',
      hex: 0xec4899,
      anchor: [0.054, 0.880, 0.012],
      labelOffset: [0.20, -0.08, 0.08],
      camPos: [0.22, 0.90, 0.10],
      camTarget: [0.05, 0.88, 0.01],
      nextIds: [8],
      summary:
        'Air-conducted and bone-conducted energy both end as a traveling wave on the basilar membrane. High frequencies peak near the base; the sung F0 peaks farther toward the apex. Inner hair cells open tip-link channels and fire auditory-nerve spikes. After this merge, cortex receives one mixed self-voice, not two separate copies.',
      details: [
        '<strong>Tonotopy Is the Pitch Ruler:</strong> Place of maximum membrane motion, plus phase-locked spike timing at lower F0, gives the brain a precise read of sung pitch — typically to a few cents in trained listeners.',
        '<strong>Hair-Cell Gating:</strong> Stereocilia shear opens MET channels in microseconds. Potassium and calcium rush in, the cell depolarizes, and ribbon synapses dump glutamate onto spiral-ganglion fibers.',
        '<strong>Why the Mix Matters:</strong> If bone conduction is masked or missing, the cochlear F0 peak is weaker and the spectrum is thinner. The comparator in Stage 8 then works from a different self-voice than the one you learned in the shower.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Compare',
      phaseGroup: 'Auditory Error Detection',
      sharedScope: 'Auditory Cortex · Prediction Error',
      title: 'Auditory Cortex Compares Heard Pitch to the Target',
      layer: 'Cortical Auditory Scene Analysis',
      scale: '10⁻⁵ – 10⁻² m (A1 columns to planum temporale)',
      rate: 'Error detected within tens of ms',
      flux: 'Heard F0 − target F0 → signed cents error',
      diagTitle: 'PITCH COMPARATOR: TARGET VS. HEARD SELF-VOICE',
      diagScale: 'SCALE: 10⁻² m AUDITORY CORTEX',
      color: '#818cf8',
      hex: 0x818cf8,
      anchor: [0.056, 0.905, 0.008],
      labelOffset: [-0.18, 0.02, 0.10],
      camPos: [0.36, 0.96, 0.16],
      camTarget: [0.04, 0.91, 0.01],
      nextIds: [9],
      summary:
        'Primary and belt auditory cortex, with help from the superior temporal gyrus, estimate the pitch that actually arrived. That estimate is compared with the Stage 1 target and with the predicted self-voice. A mismatch of even a few tens of cents is enough to trigger the pitch-shift reflex: an automatic laryngeal correction that starts about 100–150 ms after the error appears.',
      details: [
        '<strong>Prediction Error, Not Just Loudness:</strong> Cortex expects the sound of your own voice. When feedback is artificially pitch-shifted in the lab, singers and speakers push F0 the opposite way — evidence of a signed error signal, not a startle.',
        '<strong>Cents, Not Hertz:</strong> Musical pitch error is logarithmic. A 50-cent miss is a quarter-semitone whether you are singing A3 or A4. The HUD reports error in cents for that reason.',
        '<strong>Masking Breaks the Loop:</strong> Loud noise or delayed headphones smear the heard pitch. Intonation then drifts because Stage 8 no longer has a clean error to send forward.'
      ]
    },
    {
      id: 9,
      shortLabel: '150 ms Retune',
      phaseGroup: 'Laryngeal Correction',
      sharedScope: 'Pitch-Shift Reflex · CT / TA Drive',
      title: 'Larynx Muscles Retune Pitch in About 150 ms',
      layer: 'Cranial Motor Control & Muscle Mechanics',
      scale: '10⁻⁴ – 10⁻² m (Motor axons to fold tension)',
      rate: '~100–150 ms early pitch-shift response',
      flux: '25–50 cent automatic correction typical',
      diagTitle: '150 ms AUDITORY-MOTOR RETUNE TIMELINE',
      diagScale: 'SCALE: 150 ms LOOP / mm FOLD TENSION',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [0.0, 0.848, 0.068],
      labelOffset: [0.18, -0.16, 0.10],
      camPos: [0.40, 0.90, 0.28],
      camTarget: [0.0, 0.84, 0.02],
      nextIds: [10, 3],
      summary:
        'The error signal reaches laryngeal motor circuits and the cerebellum. Cricothyroid and thyroarytenoid muscles change fold tension, and F0 moves back toward the target. The early pitch-shift response begins about 100–150 ms after the heard error — fast enough to catch a drifting note, slow enough that you usually do not notice the correction. A later voluntary component can follow after ~250–600 ms.',
      details: [
        '<strong>Classic Pitch-Shift Numbers:</strong> Lab studies of altered auditory feedback find an early compensatory response of roughly 25–50 cents starting near 100–150 ms, then a later response whose size can be voluntary. This visualization uses 150 ms as the named loop delay.',
        '<strong>CT vs. TA:</strong> Cricothyroid lengthens and thins the folds to raise F0. Thyroarytenoid shortens and thickens them to lower F0. Subglottal pressure is trimmed at the same time so loudness does not jump.',
        '<strong>The Loop Closes on the Folds:</strong> After retune, Stage 3 is producing a new F0. Air and bone paths carry that corrected pitch back to the ears, and the comparator checks again.'
      ]
    },
    {
      id: 10,
      shortLabel: 'Sing On',
      phaseGroup: 'Closed-Loop Phrase',
      sharedScope: 'Continuous Monitoring · Next Target',
      title: 'The Phrase Continues on the Corrected Pitch',
      layer: 'Ongoing Auditory-Motor Control',
      scale: 'Phrase time: 10⁻¹ – 10¹ s',
      rate: 'Loop re-enters every ~150 ms',
      flux: 'Corrected F0 → next syllable / next note',
      diagTitle: 'CLOSED SINGING LOOP: HEAR, COMPARE, RETUNE, CONTINUE',
      diagScale: 'SCALE: PHRASE TIME / 150 ms TICKS',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [0.0, 0.78, -0.12],
      labelOffset: [-0.16, -0.14, -0.12],
      camPos: [0.95, 0.88, -0.85],
      camTarget: [0.0, 0.70, -0.04],
      nextIds: [1],
      summary:
        'Singing in tune is not a one-shot launch. Every ~150 ms the brain can hear, compare, and nudge the larynx while breath continues. When the next syllable or pitch arrives, Stage 1 writes a new target and the same dual-path hearing loop starts again. Recordings sound unfamiliar because they play back only the air path of this loop, never the bone-conducted voice you used to stay on pitch.',
      details: [
        '<strong>Vibrato Rides on Top:</strong> Trained vibrato is a 5–7 Hz F0 modulation around the target. The slower 150 ms correction loop still recenters that oscillation if the mean pitch drifts.',
        '<strong>Two Paths, One Instrument:</strong> Unlike brass playing, the resonator is your own tract and the monitor is your own skull plus the room. The instrument and the listener are the same body.',
        '<strong>Back to the Target:</strong> Stage 10 returns to Stage 1. A new intended pitch, or the same held note, becomes the next auditory goal, and breath drives the folds again.'
      ]
    }
  ];

  const PATHWAYS = {
    '1-2': [[0.0, 0.958, 0.002], [0.02, 0.78, 0.02], [0.02, 0.55, 0.03], [0.02, 0.42, 0.04]],
    '2-3': [[0.02, 0.42, 0.04], [0.01, 0.56, 0.0], [0.0, 0.66, -0.02], [0.0, 0.728, -0.028]],
    '3-4': [[0.0, 0.728, -0.028], [0.0, 0.77, -0.05], [0.0, 0.80, -0.08], [0.0, 0.812, -0.098]],
    '4-5': [[0.0, 0.812, -0.098], [0.08, 0.83, -0.16], [0.14, 0.85, -0.08], [0.12, 0.86, -0.16]],
    '4-6': [[0.0, 0.812, -0.098], [0.0, 0.84, -0.02], [0.0, 0.88, 0.04], [0.0, 0.90, 0.06]],
    '5-7': [[0.12, 0.86, -0.16], [0.10, 0.88, -0.04], [0.07, 0.88, 0.01], [0.054, 0.880, 0.012]],
    '6-7': [[0.0, 0.90, 0.06], [0.03, 0.89, 0.04], [0.05, 0.88, 0.02], [0.054, 0.880, 0.012]],
    '7-8': [[0.054, 0.880, 0.012], [0.056, 0.89, 0.01], [0.056, 0.90, 0.01], [0.056, 0.905, 0.008]],
    '8-9': [[0.056, 0.905, 0.008], [0.03, 0.90, 0.04], [0.01, 0.87, 0.06], [0.0, 0.848, 0.068]],
    '9-10': [[0.0, 0.848, 0.068], [0.0, 0.82, 0.0], [0.0, 0.80, -0.08], [0.0, 0.78, -0.12]],
    '9-3': [[0.0, 0.848, 0.068], [-0.03, 0.80, 0.02], [-0.02, 0.75, -0.01], [0.0, 0.728, -0.028]],
    '10-1': [[0.0, 0.78, -0.12], [0.04, 0.88, -0.06], [0.02, 0.94, -0.02], [0.0, 0.958, 0.002]]
  };

  const PHRASE = [
    { concert: 'A3', freqHz: 220.00, vowel: 'ah', tongueArch: 0.28, pressureKPa: 0.9, flowLps: 0.18, duration: 1.55, lyric: 'sing' },
    { concert: 'C4', freqHz: 261.63, vowel: 'ah', tongueArch: 0.30, pressureKPa: 1.0, flowLps: 0.19, duration: 1.45, lyric: 'in' },
    { concert: 'E4', freqHz: 329.63, vowel: 'ee', tongueArch: 0.72, pressureKPa: 1.15, flowLps: 0.20, duration: 1.50, lyric: 'tune' },
    { concert: 'D4', freqHz: 293.66, vowel: 'oh', tongueArch: 0.48, pressureKPa: 1.05, flowLps: 0.18, duration: 1.40, lyric: 'now' },
    { concert: 'C4', freqHz: 261.63, vowel: 'ah', tongueArch: 0.32, pressureKPa: 0.95, flowLps: 0.17, duration: 1.60, lyric: 'hear' }
  ];

  return { LANDMARKS, OVERVIEW_CAM, STAGES, PATHWAYS, PHRASE };
})();
