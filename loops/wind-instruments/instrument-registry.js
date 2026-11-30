/* ============================================================================
   WIND INSTRUMENTS — EXTENSIBLE INSTRUMENT REGISTRY
   To add a new wind instrument in the future (e.g. Flute, Clarinet, Saxophone,
   Oboe, Bassoon, Tuba), append a new entry to INSTRUMENTS with its physical
   specs, posture/IK targets, phrase notes, and per-stage overrides, and add a
   matching 3D builder in instrument-builders.js.
   ============================================================================ */

window.WIND_INSTRUMENTS = (() => {
  const INSTRUMENTS = [
    // =========================================================================
    // 1. FRENCH HORN (Double Horn in F / B♭)
    // =========================================================================
    {
      id: 'french-horn',
      name: 'French Horn',
      fullName: 'Double French Horn (F / B♭)',
      family: 'brass',
      excitationType: 'lip-reed',
      boreType: 'conical',
      mechanismType: 'rotary-valves',
      pitchKey: 'F / B♭',
      accent: '#fbbf24',
      hex: 0xfbbf24,
      brassColor: 0xe6b84c,
      silverTrimColor: 0xdbe7f5,
      shortSubtitle: '3.70 m Conical Bore · Rotary Valves · Right Hand in 31 cm Bell',
      quickSpec: '3.70 m Conical · Ø 31 cm Bell',
      // Exact true-to-scale physical parameters (in meters / Pa / Hz)
      specs: {
        baseLengthM: 3.70,
        altSideLengthM: 2.75,
        bellDiameterM: 0.310,
        boreDiameterMm: 11.9,
        mouthpieceRimMm: 17.2,
        mouthpieceProfile: 'funnel', // deep conical funnel
        cutoffHz: 700,
        pressureRangeKPa: [1.5, 11.0],
        flowRangeLps: [0.08, 0.35],
        harmonicBrightness: 0.55,
        bellDirection: [0.68, -0.32, 0.66], // Backward-right & slightly downward!
        headTiltX: 0.14
      },
      overviewCam: {
        pos: [1.42, 0.96, -1.32],
        target: [0.05, 0.64, -0.08]
      },
      // Signature 5-note concert motif exercising natural harmonics, valves 1 & 2, and B♭ thumb rotor
      phrase: [
        {
          concert: 'F₃',
          written: 'C₄',
          freqHz: 174.61,
          partial: 4,
          valves: [0, 0, 0],
          thumbBb: false,
          slidePos: 0,
          tubeLengthM: 3.70,
          pressureKPa: 2.4,
          flowLps: 0.22,
          tongueArch: 0.38,
          lipApertureMm: 1.55,
          controlLabel: 'Open F Side (4th Partial)',
          duration: 1.55
        },
        {
          concert: 'B♭₃',
          written: 'F₄',
          freqHz: 233.08,
          partial: 6,
          valves: [1, 0, 0],
          thumbBb: false,
          slidePos: 0,
          tubeLengthM: 4.15,
          pressureKPa: 3.2,
          flowLps: 0.19,
          tongueArch: 0.48,
          lipApertureMm: 1.25,
          controlLabel: 'LH Valve 1 · F Side (+45 cm)',
          duration: 1.35
        },
        {
          concert: 'C₄',
          written: 'G₄',
          freqHz: 261.63,
          partial: 6,
          valves: [0, 0, 0],
          thumbBb: false,
          slidePos: 0,
          tubeLengthM: 3.70,
          pressureKPa: 3.8,
          flowLps: 0.18,
          tongueArch: 0.54,
          lipApertureMm: 1.15,
          controlLabel: 'Open F Side (6th Partial)',
          duration: 1.35
        },
        {
          concert: 'E₄',
          written: 'B₄',
          freqHz: 329.63,
          partial: 8,
          valves: [0, 1, 0],
          thumbBb: false,
          slidePos: 0,
          tubeLengthM: 3.92,
          pressureKPa: 4.9,
          flowLps: 0.15,
          tongueArch: 0.65,
          lipApertureMm: 0.95,
          controlLabel: 'LH Valve 2 · F Side (+22 cm)',
          duration: 1.35
        },
        {
          concert: 'F₄',
          written: 'C₅',
          freqHz: 349.23,
          partial: 6,
          valves: [0, 0, 0],
          thumbBb: true,
          slidePos: 0,
          tubeLengthM: 2.75,
          pressureKPa: 5.4,
          flowLps: 0.14,
          tongueArch: 0.72,
          lipApertureMm: 0.88,
          controlLabel: 'Thumb B♭ Rotor Engaged (2.75 m)',
          duration: 1.9
        }
      ],
      // Stage-specific overrides & distinct biological/acoustic details
      stageOverrides: {
        1: {
          rate: '1.5–11 kPa · 0.08–0.35 L/s',
          instrumentMetricLabel: 'Horn Breath Profile',
          instrumentMetricVal: 'High Backpressure · Focused Flow',
          instrumentNote:
            'Because the French horn’s narrow leadpipe (4.5 mm throat) and 3.70 m coiled bore present high acoustic resistance, players maintain compact, deeply pressurized air columns—exhaling a slower volumetric flow than trombone so long lyrical phrases can last 12–18 seconds on one breath.'
        },
        2: {
          instrumentMetricLabel: 'Horn Oral Voicing',
          instrumentMetricVal: 'Warm “Oh/Oo” Arch · Soft Legato',
          instrumentNote:
            'Horn players typically maintain a tall, open “oh/oo” oral cavity to preserve the horn’s velvety dark formants, rising gently toward “oo/ee” above written G₅ while using cushioned “du/tu” tongue releases to avoid harsh percussive transients.'
        },
        3: {
          instrumentMetricLabel: 'Horn Mouthpiece & Rim',
          instrumentMetricVal: 'Ø 17.2 mm Deep Conical Funnel',
          instrumentNote:
            'Unlike the bowl-shaped cups of trumpet and trombone, the French horn uses a narrow-rimmed, deep funnel-shaped mouthpiece with a gentle shoulder into the leadpipe—filtering out edgy upper partials and requiring ultra-delicate orbicularis oris precision (typically ⅔ upper lip, ⅓ lower lip) to navigate tightly packed high harmonics.'
        },
        4: {
          shortLabel: 'Rotors & Bell Hand',
          title: 'Left-Hand Rotary Valves & Right-Hand Bell Coupling',
          rate: '90° Brass Rotors + Hand Damping',
          instrumentMetricLabel: 'Horn Hand Roles',
          instrumentMetricVal: 'LH 3+1 Rotors · RH Inside Bell',
          anchor: [-0.07, 0.65, -0.27],
          camPos: [-0.66, 0.78, -0.68],
          camTarget: [0.02, 0.62, -0.22],
          summary:
            'The French horn splits pitch and timbre control symmetrically across both hands in a way unique among brass instruments. Your left fingers depress spatula levers that twist precision rotary valve cylinders 90° to route air through secondary tubing—or flip the entire horn onto the shorter 2.75 m B♭ side—while your cupped right hand sits physically inside the 31 cm bell to tune pitch and sculpt warmth.',
          instrumentNote:
            'Engaging the left-thumb B♭ rotor shortens the horn from 3.70 m (F) to 2.75 m (B♭), spreading crowded upper partials further apart for security. Meanwhile, closing the right hand further inside the bell lowers pitch smoothly—or fully sealing the throat (“stopped horn”) shifts resonances up a half-step with a fierce metallic bite!',
          extraDetails: [
            '<strong>Precision 90° Rotary Cylinders:</strong> Depressing a left-hand paddle rotates a solid ported brass rotor via mechanical linkage arms, diverting the air column seamlessly into valve loops (1st = +45 cm, 2nd = +22 cm, 3rd = +70 cm on the F side) with minimal sharp corners.',
            '<strong>Acoustic Hand-in-Bell Coupling:</strong> The cupped right hand reduces the effective bell mouth area and lowers its radiation cutoff frequency—taming harsh upper harmonics, nudging intonation flat or sharp by ±25 cents on the fly, and providing direct tactile support.'
          ]
        },
        5: {
          shortLabel: 'Conical Bore Waves',
          title: '3.70 m Conical Standing Waves & Dense Overtones',
          rate: 'Partials 4–16 · Warm Conical Taper',
          instrumentMetricLabel: 'Horn Bore Profile',
          instrumentMetricVal: '3.70 m Expanding Conical Hoop',
          anchor: [0.02, 0.56, -0.25],
          camPos: [0.68, 0.68, -0.76],
          camTarget: [0.02, 0.58, -0.23],
          instrumentNote:
            'Coiled in a circular ~33 cm hoop, the French horn is predominantly conical—expanding continuously from a ~4.5 mm leadpipe throat through 11.9 mm valve tubing into a vast flaring bell tail. Because a continuously expanding wave loses peak pressure amplitude along the cone, nonlinear shock steepening stays gentler than in trumpet or trombone—yielding the horn’s legendary noble, glowing tone unless pushed to fortissimo “cuivré”!',
          extraDetails: [
            '<strong>High-Harmonic Tightrope:</strong> Playing an octave above its 3.70 m fundamental means routine horn melodies live in the 6th–12th partials, where adjacent open harmonics sit just a whole step (or less!) apart—making horn the most notoriously treacherous brass instrument for “cracking” notes.'
          ]
        },
        6: {
          shortLabel: 'Backward Bell Field',
          title: 'Backward-Facing 31 cm Bell, Hand Filtering & Room Bounce',
          rate: 'f_c ≈ 700 Hz · Indirect Back-Right Beam',
          instrumentMetricLabel: 'Horn Bell Radiation',
          instrumentMetricVal: 'Ø 31 cm · Points Back-Right',
          anchor: [0.27, 0.49, -0.11],
          camPos: [0.95, 0.72, 0.42],
          camTarget: [0.14, 0.64, -0.08],
          instrumentNote:
            'Unique among modern orchestral wind instruments, the French horn’s massive 31 cm bell points backward and downward to the player’s right—and is partially shielded by the cupped right hand! High harmonics beam rearward off the stage wall and floor before diffusing back to the player’s ears, blending indirect room acoustics with warm near-field diffraction and mouthpiece bone conduction.'
        },
        7: {
          instrumentMetricLabel: 'Horn Cochlear Map',
          instrumentMetricVal: 'Rich Mid-Spiral (200–2,400 Hz)',
          instrumentNote:
            'Because the conical bore and right bell hand attenuate ultra-high shrill overtones above ~3 kHz, horn sound concentrates energy across the middle turn of the cochlear basilar membrane (150–2,200 Hz), giving listeners its warm, singing spectral centroid.'
        },
        9: {
          instrumentMetricLabel: 'Horn Neural Load',
          instrumentMetricVal: 'Intense Pre-Attack Audiation',
          instrumentNote:
            'Because adjacent partials on a 3.70 m F horn sit only ~6–12% apart in frequency on the exact same valve fingering, horn players rely heavily on premotor auditory imagery (“hearing the pitch in your head first”) to pre-tension the orbicularis oris before releasing the tongue.'
        },
        10: {
          instrumentMetricLabel: 'Horn Motor Synergy',
          instrumentMetricVal: 'Micro-Lip Tension + LH Rotors + RH Bell',
          instrumentNote:
            'Motor tracts coordinate three simultaneous delicate tasks: microscopic isometric tension adjustments in the lips (CN VII), crisp left-hand finger flexion on the 3+1 rotary paddles, and subtle right-wrist/palm micro-rotations inside the bell for real-time intonation trim.'
        }
      },
      // Causal pathway control curves customized for the French Horn's geometry
      pathwayPoints: {
        '1-2': [[0.0, 0.44, 0.01], [0.0, 0.62, -0.015], [0.0, 0.785, -0.045]],
        '2-3': [[0.0, 0.785, -0.045], [0.0, 0.805, -0.075], [0.0, 0.812, -0.105]],
        '3-4': [[0.0, 0.812, -0.105], [-0.03, 0.74, -0.21], [-0.07, 0.65, -0.27]],
        '4-5': [[-0.07, 0.65, -0.27], [-0.06, 0.52, -0.29], [0.02, 0.56, -0.25]],
        '5-6': [[0.02, 0.56, -0.25], [0.16, 0.50, -0.20], [0.27, 0.49, -0.11]],
        // Radiated sound reflects backward-right & curls up into right ear!
        '6-7': [[0.27, 0.49, -0.11], [0.46, 0.46, 0.16], [0.32, 0.78, 0.18], [0.095, 0.888, 0.012]],
        '7-8': [[0.095, 0.888, 0.012], [0.064, 0.880, 0.016], [0.042, 0.865, 0.025]],
        '8-9': [[0.042, 0.865, 0.025], [0.048, 0.918, 0.018], [0.0, 0.962, 0.015]],
        '9-10': [[0.0, 0.962, 0.015], [0.02, 0.82, 0.045], [0.12, 0.71, 0.045], [0.18, 0.65, 0.04]],
        '10-1': [[0.18, 0.65, 0.04], [0.12, 0.52, 0.045], [0.02, 0.42, 0.04]]
      }
    },

    // =========================================================================
    // 2. TRUMPET (B♭ Trumpet)
    // =========================================================================
    {
      id: 'trumpet',
      name: 'Trumpet',
      fullName: 'B♭ Piston Trumpet',
      family: 'brass',
      excitationType: 'lip-reed',
      boreType: 'cylindrical-flare',
      mechanismType: 'piston-valves',
      pitchKey: 'B♭',
      accent: '#38bdf8',
      hex: 0x38bdf8,
      brassColor: 0xf0c75e,
      silverTrimColor: 0xe2ecfa,
      shortSubtitle: '1.48 m Cylindrical Bore · 3 Périnet Pistons · 12.3 cm Forward Bell',
      quickSpec: '1.48 m Cyl+Flare · Ø 12.3 cm Bell',
      specs: {
        baseLengthM: 1.48,
        bellDiameterM: 0.123,
        boreDiameterMm: 11.65,
        mouthpieceRimMm: 16.5,
        mouthpieceProfile: 'cup', // hemispherical bowl cup
        cutoffHz: 1400,
        pressureRangeKPa: [2.0, 18.0],
        flowRangeLps: [0.10, 0.45],
        harmonicBrightness: 0.92,
        bellDirection: [0.0, -0.14, -0.99], // Straight forward!
        headTiltX: 0.08
      },
      overviewCam: {
        pos: [1.35, 0.98, -1.25],
        target: [0.0, 0.68, -0.16]
      },
      // Signature 5-note concert motif including 1+3 (written D4) with left-hand 3rd slide kick-out!
      phrase: [
        {
          concert: 'F₄',
          written: 'G₄',
          freqHz: 349.23,
          partial: 3,
          valves: [0, 0, 0],
          slideKickCm: 0.0,
          tubeLengthM: 1.48,
          pressureKPa: 3.6,
          flowLps: 0.24,
          tongueArch: 0.52,
          lipApertureMm: 1.15,
          controlLabel: 'Open Pistons (3rd Partial)',
          duration: 1.4
        },
        {
          concert: 'C₄',
          written: 'D₄',
          freqHz: 261.63,
          partial: 3,
          valves: [1, 0, 1],
          slideKickCm: 2.2,
          tubeLengthM: 1.97,
          pressureKPa: 2.8,
          flowLps: 0.28,
          tongueArch: 0.40,
          lipApertureMm: 1.38,
          controlLabel: 'RH Pistons 1+3 · LH 3rd Slide Kick (+2.2 cm)',
          duration: 1.5
        },
        {
          concert: 'G₄',
          written: 'A₄',
          freqHz: 392.0,
          partial: 4,
          valves: [1, 1, 0],
          slideKickCm: 0.6,
          tubeLengthM: 1.76,
          pressureKPa: 4.8,
          flowLps: 0.21,
          tongueArch: 0.62,
          lipApertureMm: 0.98,
          controlLabel: 'RH Pistons 1+2 (+28 cm)',
          duration: 1.35
        },
        {
          concert: 'B♭₄',
          written: 'C₅',
          freqHz: 466.16,
          partial: 4,
          valves: [0, 0, 0],
          slideKickCm: 0.0,
          tubeLengthM: 1.48,
          pressureKPa: 6.2,
          flowLps: 0.19,
          tongueArch: 0.72,
          lipApertureMm: 0.82,
          controlLabel: 'Open Pistons (4th Partial)',
          duration: 1.35
        },
        {
          concert: 'D₅',
          written: 'E₅',
          freqHz: 587.33,
          partial: 5,
          valves: [0, 0, 0],
          slideKickCm: 0.0,
          tubeLengthM: 1.48,
          pressureKPa: 8.8,
          flowLps: 0.17,
          tongueArch: 0.84,
          lipApertureMm: 0.66,
          controlLabel: 'Open Pistons · High-Pressure 5th Partial',
          duration: 1.85
        }
      ],
      stageOverrides: {
        1: {
          rate: '2–18 kPa · 0.10–0.45 L/s',
          instrumentMetricLabel: 'Trumpet Breath Profile',
          instrumentMetricVal: 'Peak Static Pressure (up to 18 kPa)',
          instrumentNote:
            'Trumpet demands the highest static blowing pressures of all common wind instruments—climbing past 10–18 kPa (~0.18 atm above ambient!) in the upper register while keeping volumetric airflow compact and laser-steady through tight abdominal compression.'
        },
        2: {
          instrumentMetricLabel: 'Trumpet Oral Voicing',
          instrumentMetricVal: 'High “Ee” Tongue Arch · Fast Jet',
          instrumentNote:
            'To lock bright high partials cleanly, trumpeters raise the posterior tongue into a high “ee/ih” arch—accelerating the air jet toward the tiny lip aperture and tuning the vocal tract’s acoustic impedance above 700–1,000 Hz, while using rapid single, double (“tu-ku”), or triple tonguing.'
        },
        3: {
          instrumentMetricLabel: 'Trumpet Mouthpiece',
          instrumentMetricVal: 'Ø 16.5 mm Hemispherical Bowl Cup',
          instrumentNote:
            'The trumpet’s shallow-to-medium hemispherical cup terminates in a crisp shoulder and narrow 3.66 mm throat. That compact cavity boosts high-frequency Helmholtz resonance (~750–850 Hz), while firm orbicularis oris and facial corner musculature vibrate a tiny central lip aperture up to 1,000+ Hz.'
        },
        4: {
          shortLabel: 'Pistons & Slide Rings',
          title: 'Right-Hand Périnet Piston Valves & Left-Hand Intonation Slides',
          rate: '15–30 ms Vertical Piston Travel',
          instrumentMetricLabel: 'Trumpet Hand Roles',
          instrumentMetricVal: 'RH 3 Pistons · LH 1st/3rd Slides',
          anchor: [0.02, 0.77, -0.34],
          camPos: [0.58, 0.90, -0.68],
          camTarget: [0.0, 0.76, -0.34],
          summary:
            'Right-hand index, middle, and ring fingers snap three spring-loaded Périnet piston valves vertically down (~17 mm travel) to align precision internal windway ports with extra brass loops. Simultaneously, your left hand bears the horn’s weight and uses the thumb saddle and ring finger to kick out the 1st and 3rd valve slides on naturally sharp valve combinations.',
          instrumentNote:
            'Because valve tubing lengths are fixed ratios, pressing Valves 1+3 (concert C₄ / written D₄) adds 18 + 28 = 46 cm, which is ~2.2 cm too short for a true perfect fourth (+13 cents sharp!). Watch the left ring finger kick out the 3rd valve slide on C₄ to restore pure acoustic tuning!',
          extraDetails: [
            '<strong>Périnet Ported Piston Cylinders:</strong> Each nickel-plated piston glides with ~0.015 mm clearance inside its brass casing on a microscopic oil film; depressing it aligns angled internal ducts with the 1st (+18 cm, −2 st), 2nd (+9 cm, −1 st), or 3rd (+28 cm, −3 st) slide loop.',
            '<strong>Left-Hand Intonation Trim:</strong> Because equal-tempered length additions are multiplicative rather than purely additive, combinations 1+3 and 1+2+3 always run sharp—solved in real time by sliding the 3rd-valve ring outward with the left ring finger.'
          ]
        },
        5: {
          shortLabel: 'Cylindrical Shock Waves',
          title: '1.48 m Cylindrical Bore & Nonlinear Brassy Shock Fronts',
          rate: 'Partials 2–8 · Strong Shock Steepening',
          instrumentMetricLabel: 'Trumpet Bore Profile',
          instrumentMetricVal: '70% Cylindrical (11.65 mm) + Bell Flare',
          anchor: [0.0, 0.79, -0.46],
          camPos: [0.72, 0.88, -0.78],
          camTarget: [0.0, 0.78, -0.40],
          instrumentNote:
            'Nearly 70% of a trumpet’s 1.48 m tubing is straight-walled cylindrical brass (11.65 mm diameter). Unlike a conical horn where wave pressure dilutes as it expands, cylindrical walls maintain extreme wave amplitude along the entire runway—accelerating warm compression peaks into steep acoustic shock fronts that pack the trumpet’s iconic blazing upper harmonics!'
        },
        6: {
          shortLabel: 'Forward Bell Beam',
          title: '12.3 cm Forward Bell Cutoff & Directional Acoustic Beam',
          rate: 'f_c ≈ 1,400 Hz · High-Freq Laser Beam',
          instrumentMetricLabel: 'Trumpet Bell Radiation',
          instrumentMetricVal: 'Ø 12.3 cm · Straight Forward',
          anchor: [0.0, 0.75, -0.58],
          camPos: [0.88, 0.94, -0.96],
          camTarget: [0.0, 0.78, -0.34],
          instrumentNote:
            'The trumpet’s compact 12.3 cm bell has a high geometric cutoff (~1,400 Hz). Above 1.4 kHz, brilliant overtones beam like a searchlight straight forward—meaning the audience directly in front hears far more fiery sizzle than the player behind the bell, who hears diffracted low-mid fundamentals, room bounce, and strong mouthpiece bone conduction.'
        },
        7: {
          instrumentMetricLabel: 'Trumpet Cochlear Map',
          instrumentMetricVal: 'Bright Basal + Mid Spiral (250–8,000 Hz)',
          instrumentNote:
            'Shock-steepened trumpet overtones extend powerfully to 6–10 kHz, lighting up hair cells near the stiff basal turn of the cochlea alongside the mid-spiral fundamental—creating the sharp perceived brilliance and instantaneous attack presence.'
        },
        9: {
          instrumentMetricLabel: 'Trumpet Neural Load',
          instrumentMetricVal: 'High-Pressure Control + Slide Intonation',
          instrumentNote:
            'The auditory-motor loop integrates rapid finger-pattern motor sequencing in the right hand with reflexive left-hand 1st/3rd slide throw corrections whenever the auditory cortex anticipates or detects sharp 1+3 / 1+2+3 combinations.'
        },
        10: {
          instrumentMetricLabel: 'Trumpet Motor Synergy',
          instrumentMetricVal: 'Fast RH Finger Flexors + High-Tension Lips',
          instrumentNote:
            'Fast-twitch lumbricals and flexor digitorum muscles snap the right-hand pistons crisply downward (never “half-valving” between notes), while intense isometric orbicularis oris and abdominal contractions resist up to 18 kPa of intra-oral pressure.'
        }
      },
      pathwayPoints: {
        '1-2': [[0.0, 0.44, 0.01], [0.0, 0.62, -0.015], [0.0, 0.785, -0.045]],
        '2-3': [[0.0, 0.785, -0.045], [0.0, 0.805, -0.075], [0.0, 0.812, -0.105]],
        '3-4': [[0.0, 0.812, -0.105], [0.01, 0.79, -0.22], [0.02, 0.77, -0.34]],
        '4-5': [[0.02, 0.77, -0.34], [0.01, 0.73, -0.44], [0.0, 0.79, -0.46]],
        '5-6': [[0.0, 0.79, -0.46], [0.0, 0.77, -0.52], [0.0, 0.75, -0.58]],
        // Forward bell beam diffracts back & curves around right side into player's ear
        '6-7': [[0.0, 0.75, -0.58], [0.22, 0.84, -0.56], [0.24, 0.92, -0.24], [0.095, 0.888, 0.012]],
        '7-8': [[0.095, 0.888, 0.012], [0.064, 0.880, 0.016], [0.042, 0.865, 0.025]],
        '8-9': [[0.042, 0.865, 0.025], [0.048, 0.918, 0.018], [0.0, 0.962, 0.015]],
        '9-10': [[0.0, 0.962, 0.015], [0.02, 0.82, 0.045], [0.12, 0.71, 0.045], [0.18, 0.65, 0.04]],
        '10-1': [[0.18, 0.65, 0.04], [0.12, 0.52, 0.045], [0.02, 0.42, 0.04]]
      }
    },

    // =========================================================================
    // 3. TENOR TROMBONE (B♭ Tenor Trombone)
    // =========================================================================
    {
      id: 'trombone',
      name: 'Trombone',
      fullName: 'B♭ Tenor Trombone',
      family: 'brass',
      excitationType: 'lip-reed',
      boreType: 'cylindrical-slide',
      mechanismType: 'telescopic-slide',
      pitchKey: 'B♭ (Concert)',
      accent: '#fb7185',
      hex: 0xfb7185,
      brassColor: 0xebb954,
      silverTrimColor: 0xdbe6f4,
      shortSubtitle: '2.74–3.88 m Telescopic Slide · 7 Continuous Positions · 21.6 cm Bell',
      quickSpec: '2.74–3.88 m Slide · Ø 21.6 cm Bell',
      specs: {
        baseLengthM: 2.74,
        maxLengthM: 3.88,
        bellDiameterM: 0.216,
        boreDiameterMm: 13.89,
        mouthpieceRimMm: 25.5,
        mouthpieceProfile: 'deep-bowl', // large deep trombone bowl
        cutoffHz: 650,
        pressureRangeKPa: [1.0, 8.5],
        flowRangeLps: [0.20, 1.20],
        harmonicBrightness: 0.80,
        bellDirection: [0.0, -0.08, -0.996], // Forward past left ear!
        headTiltX: 0.04,
        // Exact logarithmic 7-position slide extensions (meters from 1st pos)
        slidePositionsM: [0.0, 0.082, 0.168, 0.260, 0.358, 0.460, 0.568]
      },
      overviewCam: {
        pos: [1.58, 1.02, -1.52],
        target: [-0.04, 0.68, -0.32]
      },
      // Signature 5-note concert motif exercising continuous slide positions 1 -> 6 -> 4 -> 1 -> 1 (octave partial)
      phrase: [
        {
          concert: 'B♭₂',
          written: 'B♭₂',
          freqHz: 116.54,
          partial: 2,
          valves: [0, 0, 0],
          slidePos: 1,
          slideExtM: 0.0,
          tubeLengthM: 2.74,
          pressureKPa: 1.8,
          flowLps: 0.68,
          tongueArch: 0.26,
          lipApertureMm: 2.35,
          controlLabel: '1st Position (Closed · 2.74 m)',
          duration: 1.5
        },
        {
          concert: 'C₃',
          written: 'C₃',
          freqHz: 130.81,
          partial: 3,
          valves: [0, 0, 0],
          slidePos: 6,
          slideExtM: 0.460,
          tubeLengthM: 3.66,
          pressureKPa: 2.2,
          flowLps: 0.58,
          tongueArch: 0.34,
          lipApertureMm: 2.10,
          controlLabel: '6th Position (+46 cm Slide → 3.66 m)',
          duration: 1.5
        },
        {
          concert: 'D₃',
          written: 'D₃',
          freqHz: 146.83,
          partial: 3,
          valves: [0, 0, 0],
          slidePos: 4,
          slideExtM: 0.260,
          tubeLengthM: 3.26,
          pressureKPa: 2.6,
          flowLps: 0.52,
          tongueArch: 0.42,
          lipApertureMm: 1.88,
          controlLabel: '4th Position (+26 cm Slide → 3.26 m)',
          duration: 1.4
        },
        {
          concert: 'F₃',
          written: 'F₃',
          freqHz: 174.61,
          partial: 3,
          valves: [0, 0, 0],
          slidePos: 1,
          slideExtM: 0.0,
          tubeLengthM: 2.74,
          pressureKPa: 3.1,
          flowLps: 0.45,
          tongueArch: 0.52,
          lipApertureMm: 1.62,
          controlLabel: '1st Position (3rd Partial · 2.74 m)',
          duration: 1.35
        },
        {
          concert: 'B♭₃',
          written: 'B♭₃',
          freqHz: 233.08,
          partial: 4,
          valves: [0, 0, 0],
          slidePos: 1,
          slideExtM: 0.0,
          tubeLengthM: 2.74,
          pressureKPa: 4.4,
          flowLps: 0.36,
          tongueArch: 0.64,
          lipApertureMm: 1.28,
          controlLabel: '1st Position (4th Partial · 2.74 m)',
          duration: 1.85
        }
      ],
      stageOverrides: {
        1: {
          rate: '1–8.5 kPa · 0.20–1.20 L/s',
          instrumentMetricLabel: 'Trombone Breath Profile',
          instrumentMetricVal: 'High Volume Flow (up to 1.2 L/s)',
          instrumentNote:
            'With a wide 13.89 mm bore and large 25.5 mm mouthpiece opening, the tenor trombone draws the highest volumetric airflow of the three—up to 1.2 liters per second in low fortissimo passages! Players inhale deep 4–5 liter vital-capacity breaths quickly through open corners and feed generous warm columns of air.'
        },
        2: {
          instrumentMetricLabel: 'Trombone Oral Voicing',
          instrumentMetricVal: 'Cavernous “Aw/Oh” · Legato Tongue',
          instrumentNote:
            'Trombonists drop the jaw and floor of the mouth into a spacious “aw/oh” chamber to maximize low-frequency resonance. Because moving the slide between positions would produce a glissando if the breath stayed unbroken, players master a soft “da/la” legato tongue synchronized precisely to the instant the slide arrives!'
        },
        3: {
          instrumentMetricLabel: 'Trombone Mouthpiece',
          instrumentMetricVal: 'Ø 25.5 mm Deep U/V Bowl Cup',
          instrumentNote:
            'The trombone mouthpiece rim is ~50% wider in diameter (more than double the vibrating lip area!) than trumpet or horn, enclosing a generous mass of lip tissue capable of sweeping wide acoustic displacements at low frequencies down to 58 Hz pedal B♭₁.'
        },
        4: {
          shortLabel: 'Telescopic Slide',
          title: 'Right-Arm Continuous Telescopic Slide & Left-Hand Counterbalance',
          rate: '7 Geometric Positions (0–56.8 cm)',
          instrumentMetricLabel: 'Trombone Hand Roles',
          instrumentMetricVal: 'RH Continuous Slide · LH Support',
          anchor: [0.02, 0.72, -0.58],
          camPos: [0.95, 0.92, -1.06],
          camTarget: [0.0, 0.74, -0.50],
          summary:
            'Unlike valved brass instruments limited to discrete tubing steps, the trombone is a fretless acoustic ruler. Your right arm glides a featherweight twin-tube outer brass slide smoothly over chrome-plated inner stockings across 7 logarithmically spaced semitone positions—while your left hand bears the instrument’s full weight and rotational torque at the bell-to-slide cross-brace.',
          instrumentNote:
            'Because each semitone multiplies total tube length by 2^(1/12) ≈ 1.0595, slide positions grow progressively farther apart: 1st→2nd is 8.2 cm, while 6th→7th stretches 10.8 cm! And because the slide is a double U-tube, pushing your hand forward 46 cm (6th position) adds 92 cm of acoustic tubing—enabling beatless pure Just Intonation on every chord!',
          extraDetails: [
            '<strong>Logarithmic Twin-Tube Extension:</strong> Extending the U-shaped outer slide by Δx lengthens both outbound and return cylindrical legs, adding 2·Δx to the acoustic column (from 2.74 m in 1st position smoothly up to 3.88 m in 7th position).',
            '<strong>Hydrodynamic Film Lubrication:</strong> Precision-honed nickel-silver outer tubes float over chrome-plated inner stockings on a micrometer film of water-mist & silicone emulsion, keeping sliding friction near zero during lightning-fast arm shifts.'
          ]
        },
        5: {
          shortLabel: 'Long Bore Shock Waves',
          title: '2.74–3.88 m Cylindrical Slide Bore & Explosive Cuivré Shock Fronts',
          rate: 'Longest Shock Runway · Pedal B♭₁',
          instrumentMetricLabel: 'Trombone Bore Profile',
          instrumentMetricVal: 'Long Cylindrical Slide (13.89 mm) + Bell',
          anchor: [-0.04, 0.77, -0.35],
          camPos: [0.92, 0.90, -0.92],
          camTarget: [-0.03, 0.77, -0.32],
          instrumentNote:
            'Two-thirds of a tenor trombone is a long, wide cylindrical runway—the ideal shock-wave accelerator in acoustics! At soft dynamics the tone glows like a human baritone voice; at fortissimo, intense pressure waves racing down 3+ meters of straight tubing steepen dramatically into crisp acoustic shock fronts—unleashing the unmistakable seismic brass roar (“cuivré”).'
        },
        6: {
          shortLabel: 'Left-Side Bell Field',
          title: '21.6 cm Bell Beside Left Ear & Asymmetric Near-Field Radiation',
          rate: 'f_c ≈ 650 Hz · Strong Left-Ear Near Field',
          instrumentMetricLabel: 'Trombone Bell Radiation',
          instrumentMetricVal: 'Ø 21.6 cm · Projects Past Left Ear',
          anchor: [-0.115, 0.85, -0.44],
          camPos: [-0.88, 1.02, -0.96],
          camTarget: [-0.08, 0.84, -0.26],
          instrumentNote:
            'Because the trombone’s bell wraps backward over the left shoulder and opens just ~35 cm ahead of the player’s left ear, acoustic intensity creates a distinct left-right binaural asymmetry—powerfully coupling near-field air waves into the left pinna while beaming crisp upper harmonics straight forward.'
        },
        7: {
          anchor: [-0.095, 0.888, 0.012],
          camPos: [-0.50, 0.94, 0.24],
          camTarget: [-0.06, 0.885, 0.012],
          instrumentMetricLabel: 'Trombone Cochlear Map',
          instrumentMetricVal: 'Apical Fundamentals (58–300 Hz) + Wide Overtones',
          instrumentNote:
            'Low trombone fundamentals (58–250 Hz) travel all the way to the wide, flexible apex of the coiled cochlea (~25–30 mm in), while rich shock-generated harmonics up to 5 kHz simultaneously excite the mid and basal turns—creating an immense multi-octave cochlear footprint.'
        },
        8: {
          anchor: [-0.042, 0.865, 0.025],
          camPos: [-0.46, 0.90, 0.34],
          camTarget: [-0.02, 0.875, 0.02]
        },
        9: {
          instrumentMetricLabel: 'Trombone Neural Load',
          instrumentMetricVal: 'Continuous Fretless Auditory–Arm Loop',
          instrumentNote:
            'Like a cellist or violinist, a trombonist’s brain runs an ultra-tight continuous auditory-proprioceptive feedback loop: hearing even a 4-cent pitch drift triggers instantaneous millimeter wrist/elbow corrections via cerebellar forward models—locking pure Just-Intonation thirds and fifths in real time.'
        },
        10: {
          instrumentMetricLabel: 'Trombone Motor Synergy',
          instrumentMetricVal: 'Multi-Joint Right Arm Kinematics + Deep Breath',
          instrumentNote:
            'Corticospinal motor commands orchestrate coordinated right shoulder flexion, elbow extension, and relaxed wrist flicks spanning 57 cm of slide travel—timed to the millisecond with soft “da” tongue strokes (CN XII) and voluminous thoracic exhalation.'
        }
      },
      pathwayPoints: {
        '1-2': [[0.0, 0.44, 0.01], [0.0, 0.62, -0.015], [0.0, 0.785, -0.045]],
        '2-3': [[0.0, 0.785, -0.045], [0.0, 0.805, -0.075], [0.0, 0.812, -0.105]],
        '3-4': [[0.0, 0.812, -0.105], [0.015, 0.76, -0.34], [0.02, 0.72, -0.58]],
        '4-5': [[0.02, 0.72, -0.58], [-0.02, 0.76, -0.45], [-0.08, 0.80, -0.12], [-0.115, 0.84, -0.26]],
        '5-6': [[-0.115, 0.84, -0.26], [-0.115, 0.85, -0.35], [-0.115, 0.85, -0.44]],
        // Bell sits right beside LEFT ear -> tight wrap into left ear & across to right ear!
        '6-7': [[-0.115, 0.85, -0.44], [-0.24, 0.90, -0.28], [-0.19, 0.92, -0.04], [-0.086, 0.885, 0.012]],
        '7-8': [[-0.086, 0.885, 0.012], [-0.056, 0.880, 0.016], [-0.036, 0.865, 0.025]],
        '8-9': [[-0.036, 0.865, 0.025], [-0.042, 0.918, 0.018], [0.0, 0.962, 0.015]],
        '9-10': [[0.0, 0.962, 0.015], [0.02, 0.82, 0.045], [0.12, 0.71, 0.045], [0.18, 0.65, 0.04]],
        '10-1': [[0.18, 0.65, 0.04], [0.12, 0.52, 0.045], [0.02, 0.42, 0.04]]
      }
    }
  ];

  function getInstrument(id) {
    return INSTRUMENTS.find((inst) => inst.id === id) || INSTRUMENTS[0];
  }

  return {
    INSTRUMENTS,
    getInstrument
  };
})();
