/* ============================================================================
   GUITAR FEEDBACK — 8-STAGE BASE-REALITY LOOP DATA
   String → pickup → amp → speaker → air → string, plus loop-gain physics
   helpers used by the 3D scene and sidebar telemetry.
   ============================================================================ */

window.GUITAR_FEEDBACK_DATA = (() => {
  const OVERVIEW_CAM = {
    pos: [1.55, 1.18, 2.35],
    target: [0.08, 0.48, 0.02]
  };

  const LAYOUT = {
    guitarX: -0.52,
    guitarY: 0.0,
    guitarZ: 0.0,
    ampX: 0.62,
    ampY: 0.0,
    ampZ: 0.0,
    stringFreqHz: 110.0,
    stringNote: 'A₂',
    scaleLengthM: 0.648
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Acoustic coupling falls with distance and collapses if the guitar faces away.
  function couplingFromDistance(distanceM, facing) {
    const d = Math.max(0.28, distanceM);
    const geom = Math.pow(0.72 / d, 1.35);
    const face = facing ? 1.0 : 0.18;
    return clamp(geom * face, 0.04, 1.35);
  }

  // Loop gain G: product of amp gain, acoustic coupling, and pickup sensitivity.
  // G < 1 decays, G ≈ 1 sustains, G > 1 grows until amp/speaker saturation.
  function loopGain(ampGain, distanceM, facing) {
    const gAmp = 0.22 + ampGain * 0.118;
    const gCouple = couplingFromDistance(distanceM, facing);
    return gAmp * gCouple * 1.55;
  }

  function regimeFromGain(G) {
    if (G < 0.92) return 'decay';
    if (G < 1.08) return 'sustain';
    return 'howl';
  }

  const STEPS = [
    {
      id: 1,
      shortLabel: 'String',
      phaseGroup: 'Mechanical Oscillator',
      title: 'Pluck & Standing-Wave String Vibration',
      layer: 'Tensioned Continuum Mechanics',
      scale: '10⁻⁴ – 10⁻¹ m (string to body)',
      rate: 'A₂ ≈ 110 Hz · T ≈ 70–90 N',
      flux: 'µm–mm transverse amplitude',
      diagTitle: 'STANDING WAVE ON A TENSIONED STEEL STRING',
      diagScale: 'SCALE: 0.65 m SCALE LENGTH / 110 Hz',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [-0.52, 0.62, 0.05],
      camPos: [-0.18, 0.78, 0.92],
      camTarget: [-0.52, 0.58, 0.02],
      nextIds: [2],
      summary:
        'A guitar note begins as a standing wave. The pick displaces a steel string sideways; tension pulls it back. The string overshoots, reverses, and oscillates at a frequency set by length, tension, and mass per unit length. On an electric guitar that motion is tiny—often well under a millimetre—but it is the seed the rest of the loop will copy.',
      details: [
        '<strong>Wave speed on a string:</strong> Transverse waves travel at v = √(T/μ). Frequency of the fundamental is f = v / (2L). Shorten L with a fret, raise T with a tuner, or choose a heavier μ, and the pitch changes immediately.',
        '<strong>Standing-wave nodes:</strong> The nut (or fret) and the bridge are nearly fixed. Between them the string forms a half-wavelength of the fundamental, plus weaker harmonics at integer multiples that give the note its timbre.',
        '<strong>Energy budget:</strong> The pluck stores elastic energy. Internal friction, air drag, and energy leaking into the body slowly drain it—unless something outside the string puts energy back in. That “something” is the rest of this loop.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Pickup',
      phaseGroup: 'Electromagnetic Transduction',
      title: 'Magnetic Pickup: Motion Becomes Current',
      layer: 'Faraday Induction & Ferromagnetism',
      scale: '10⁻⁶ – 10⁻² m (string gap to coil)',
      rate: 'Millivolts AC at string frequency',
      flux: '~5,000–8,000 turns of copper',
      diagTitle: 'CHANGING FLUX IN A MAGNETIC PICKUP COIL',
      diagScale: 'SCALE: 10⁻³ m POLE PIECE / 10⁻⁶ m WIRE',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [-0.52, 0.40, 0.055],
      camPos: [-0.22, 0.52, 0.72],
      camTarget: [-0.52, 0.40, 0.03],
      nextIds: [3],
      summary:
        'Under the strings sits a permanent magnet wrapped in thousands of turns of fine copper. A steel string is ferromagnetic: as it vibrates, it changes the magnetic flux through the coil. Faraday’s law says a changing flux induces a voltage. The pickup does not “hear” sound—it copies the string’s motion as a tiny alternating current.',
      details: [
        '<strong>Faraday’s law:</strong> Induced EMF = −N dΦ/dt. Faster string motion (higher frequency or larger amplitude) changes flux faster, so the pickup voltage grows. A still string produces no signal.',
        '<strong>Why steel matters:</strong> Nylon and gut barely disturb the field. Magnetic pickups need a ferromagnetic string; that is why classical guitars use piezo or microphone pickups instead.',
        '<strong>Single-coil vs humbucker:</strong> A single coil is bright and sensitive to electromagnetic hum. A humbucker pairs two coils with opposite polarity so external hum cancels while the string signal adds—useful on a loud stage where the loop is already hungry for gain.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Cable',
      phaseGroup: 'Signal Path',
      title: 'Instrument Cable Carries the Copy',
      layer: 'Conducted Electromagnetic Signal',
      scale: '10⁻³ – 10⁰ m (jack to amp input)',
      rate: 'Near-light-speed conduction',
      flux: 'Unbalanced TS, high-impedance',
      diagTitle: 'SHIELDED CABLE: SIGNAL CORE & GROUND RETURN',
      diagScale: 'SCALE: 10⁻³ m CONDUCTOR / 10⁶ m/s DRIFT',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [0.04, 0.07, 0.16],
      camPos: [0.18, 0.42, 1.15],
      camTarget: [0.04, 0.12, 0.08],
      nextIds: [4],
      summary:
        'The pickup’s millivolt signal leaves the guitar through a shielded cable. Inside, a centre conductor carries the AC copy of the string; a braided shield is the return path and a Faraday cage against radio hum. The electrons drift slowly, but the electromagnetic wave of the signal races down the cable at a large fraction of light speed—fast enough that the amp sees the string almost instantly.',
      details: [
        '<strong>High impedance:</strong> Passive pickups present a high source impedance. Cable capacitance rolls off treble; longer cables sound darker. That is a filter sitting inside the loop before the amp ever adds gain.',
        '<strong>Shielding:</strong> Without the braid, the cable would act as an antenna. Hum at 50/60 Hz and radio stations would enter the same path as the note and be amplified with it.',
        '<strong>The copy is now electricity:</strong> From this point until the speaker, the note exists as a voltage waveform. The original string could stop and the cable would still hold the last instant of the signal—until the next stage spends it as power.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Amp Gain',
      phaseGroup: 'Electronic Amplification',
      title: 'Amplifier Boosts Millivolts into Watts',
      layer: 'Active Gain & Power Electronics',
      scale: '10⁻⁸ – 10⁻¹ m (transistor/tube to chassis)',
      rate: 'Voltage gain ×10²–×10⁴',
      flux: 'Watts into a 4–16 Ω speaker',
      diagTitle: 'PREAMP VOLTAGE GAIN & POWER-AMP CURRENT',
      diagScale: 'SCALE: mV IN → VOLTS / AMPS OUT',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [0.62, 0.54, 0.20],
      camPos: [0.95, 0.72, 1.05],
      camTarget: [0.62, 0.50, 0.08],
      nextIds: [5],
      summary:
        'The amplifier is the loop’s energy pump. A preamp multiplies the tiny pickup voltage; tone circuits sculpt bass, mid, and treble; a power amp then supplies the current a speaker needs. The gain knob is the musician’s loop-gain control: turn it up and each round trip of the note comes back stronger. Tubes and transistors both clip when driven hard, which caps the howl and adds harmonics.',
      details: [
        '<strong>Gain is not volume alone:</strong> Preamp gain sets how hard later stages are driven. Master volume sets how much of that already-shaped signal reaches the speaker. Feedback depends on the product of both, plus the room.',
        '<strong>Power, not just voltage:</strong> A speaker cone is a mechanical load. The power amp must swing amperes through a few ohms. Those watts become the acoustic pressure that will later shake the string.',
        '<strong>Saturation is the safety valve:</strong> If loop gain exceeds 1, amplitude grows until the amp or speaker cannot go louder. The note “howls” at that ceiling—often jumping to a harmonic the guitar body and amp favour.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Speaker',
      phaseGroup: 'Electromechanical Radiation',
      title: 'Voice Coil & Cone Push the Air',
      layer: 'Lorentz Force & Cone Mechanics',
      scale: '10⁻³ – 10⁻¹ m (gap to 12″ cone)',
      rate: 'Cone travel mm-scale at 110 Hz',
      flux: 'Acoustic watts into the room',
      diagTitle: 'VOICE COIL IN THE MAGNETIC GAP',
      diagScale: 'SCALE: 10⁻³ m GAP / 0.3 m CONE',
      color: '#fb923c',
      hex: 0xfb923c,
      anchor: [0.62, 0.28, 0.30],
      camPos: [0.28, 0.46, 1.15],
      camTarget: [0.62, 0.28, 0.16],
      nextIds: [6],
      summary:
        'Inside the speaker, a coil of wire sits in a strong magnetic gap. Amplifier current through that coil feels a Lorentz force F = I L × B, shoving the cone forward and back at the frequency of the note. The cone is a piston: it compresses air on one stroke and rarefies it on the return. Electricity has become moving air.',
      details: [
        '<strong>Motor, not a whistle:</strong> The speaker is a linear motor. Reverse the current and the force reverses. The cone’s mass, the surround’s spring, and the enclosure’s air load decide how faithfully it follows the amp.',
        '<strong>Guitar speakers colour the loop:</strong> A typical 12-inch guitar speaker is voiced with a midrange peak and a limited top end. Those resonances become preferred howl frequencies—the note that “wants” to play itself.',
        '<strong>Cabinet as a second body:</strong> The wooden cab vibrates too. Stand a guitar on the amp and mechanical coupling joins acoustic coupling; the loop can close through wood as well as through air.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Sound Waves',
      phaseGroup: 'Acoustic Propagation',
      title: 'Pressure Waves Cross the Air Gap',
      layer: 'Compressible Fluid Acoustics',
      scale: '10⁻¹ – 10⁰ m (speaker to guitar)',
      rate: '~343 m/s in room air',
      flux: 'Inverse-square spreading',
      diagTitle: 'LONGITUDINAL PRESSURE WAVES IN AIR',
      diagScale: 'SCALE: λ ≈ 3.1 m AT 110 Hz',
      color: '#c084fc',
      hex: 0xc084fc,
      anchor: [0.04, 0.42, 0.18],
      camPos: [0.22, 0.78, 1.55],
      camTarget: [0.04, 0.42, 0.05],
      nextIds: [7],
      summary:
        'The cone launches longitudinal pressure waves: molecules bunch and spread, but each molecule only jiggles in place. At 110 Hz the wavelength in air is about 3.1 metres—longer than the gap between amp and guitar—so the instrument sits in the near field of a loud cab. Distance still matters: intensity falls roughly with the square of distance, which is why stepping back can drop a howl into a sustain, then into silence.',
      details: [
        '<strong>Sound is a pressure copy of the cone:</strong> Peaks of compression leave the speaker at the same rate the string originally vibrated—unless the amp clipped and added harmonics. The air carries the loop’s latest edition of the note.',
        '<strong>Phase depends on path length:</strong> Travel time is distance / 343 m/s. At some distances the returning wave pushes the string in time with its motion (positive feedback). At others it fights the motion (negative feedback) and the note dies faster.',
        '<strong>Room reflections join in:</strong> Walls, floor, and ceiling send delayed copies. A howl that dies in one spot on stage can bloom two steps to the left because a reflection changed the phase and the local loudness.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Coupling',
      phaseGroup: 'Acoustic Re-injection',
      title: 'Sound Waves Shake the String Harder',
      layer: 'Forced Oscillation & Body Resonance',
      scale: '10⁻⁴ – 10⁻¹ m (air to string)',
      rate: 'Drive at the note’s own frequency',
      flux: 'Body + string absorb acoustic power',
      diagTitle: 'ACOUSTIC DRIVE OF STRING & GUITAR BODY',
      diagScale: 'SCALE: Pa PRESSURE → µm STRING MOTION',
      color: '#f472b6',
      hex: 0xf472b6,
      anchor: [-0.52, 0.38, 0.08],
      camPos: [-0.08, 0.62, 1.05],
      camTarget: [-0.50, 0.40, 0.04],
      nextIds: [8],
      summary:
        'The returning pressure wave strikes the guitar. The body flexes; the bridge and neck move; the string is driven at the same frequency it is already singing. If that drive arrives in phase, each cycle adds a little amplitude. Hollow and semi-hollow bodies couple more strongly than solid bodies, which is why a jazz box howls at volumes a solid-body guitar would ignore.',
      details: [
        '<strong>Forced oscillation:</strong> A string is a resonator. Drive it at its natural frequency and even a small periodic force builds a large motion—the same physics as pushing a child on a swing in time.',
        '<strong>The body is an antenna:</strong> Air pressure acts on the top, back, and neck. Those surfaces move the bridge, and the bridge moves the string. Feedback is rarely “air directly on a naked string”; it is air → wood → string.',
        '<strong>Facing the cab:</strong> Turn the guitar toward the speaker and coupling rises. Turn away, mute the strings, or step off-axis, and the loop starves. Players hunt for the stance where the note holds without exploding.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Sustain / Howl',
      phaseGroup: 'Closed-Loop Gain',
      title: 'Loop Gain Decides Sustain or Howl',
      layer: 'Feedback Control & Saturation',
      scale: 'System-level (whole rig + room)',
      rate: 'G < 1 decay · G = 1 sustain · G > 1 howl',
      flux: 'Energy returned vs energy lost',
      diagTitle: 'LOOP GAIN: DECAY, ENDLESS SUSTAIN, OR HOWL',
      diagScale: 'SCALE: G = PICKUP × AMP × SPEAKER × AIR',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [0.06, 0.92, 0.04],
      camPos: [1.35, 1.22, 2.15],
      camTarget: [0.06, 0.52, 0.02],
      nextIds: [1],
      summary:
        'Close the circle: the shaken string induces a new pickup voltage, the amp boosts it, the speaker shouts it back. Multiply every stage’s gain and you get the loop gain G. Below 1, each trip loses energy and the pluck dies as usual. At 1, losses are exactly repaid—the note sustains with no further pluck. Above 1, amplitude grows until something saturates and the guitar howls. The note is playing itself.',
      details: [
        '<strong>Barkhausen criterion, guitar edition:</strong> Sustained oscillation wants |G| = 1 and a round-trip phase of 0° (or 360°). Guitar rigs wander around that point as the player moves, frets a new note, or rides the volume knob.',
        '<strong>Controlled feedback is a technique:</strong> Hold the guitar near the cab, choose a note whose wavelength and body resonance cooperate, and the tone blooms into a singing sustain. Too much gain, and the same loop becomes a shriek.',
        '<strong>The loop has no first cause once it starts:</strong> After the pluck, string, pickup, amp, and speaker chase one another. Electricity copies motion; motion copies electricity. As long as G stays near 1, the note does not need the player’s hand.'
      ]
    }
  ];

  const PATHWAYS = [
    { from: 1, to: 2, color: 0x38bdf8 },
    { from: 2, to: 3, color: 0x2dd4bf },
    { from: 3, to: 4, color: 0xa78bfa },
    { from: 4, to: 5, color: 0xfbbf24 },
    { from: 5, to: 6, color: 0xfb923c },
    { from: 6, to: 7, color: 0xc084fc },
    { from: 7, to: 8, color: 0xf472b6 },
    { from: 8, to: 1, color: 0x34d399 }
  ];

  return {
    OVERVIEW_CAM,
    LAYOUT,
    STEPS,
    PATHWAYS,
    clamp,
    smoothstep,
    couplingFromDistance,
    loopGain,
    regimeFromGain
  };
})();
