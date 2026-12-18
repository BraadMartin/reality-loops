/* ============================================================================
   YOUR EYES NEVER HOLD STILL — 8-STAGE FIXATIONAL VISION LOOP DATA
   Microsaccades refresh a fading retinal image so the brain can stitch a
   stable scene. Anchors are in a stylized diorama (eye radius ≈ 1.18).
   ============================================================================ */

window.EYES_HOLD_STILL_DATA = (() => {
  const STEPS = [
    {
      id: 1,
      shortLabel: 'Fixation',
      phaseGroup: 'Oculomotor Hold',
      title: 'Fixation Lock on a Target',
      layer: 'Extraocular Muscle Tone',
      scale: 'Globe ~24 mm · 6 muscles',
      rate: 'Hold lasts ~200–400 ms',
      flux: 'Gaze error < 0.5° of arc',
      diagTitle: 'SIX MUSCLES BALANCE A 24 mm GLOBE',
      diagScale: 'SCALE: RECTI + OBLIQUES',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [1.05, 0.42, 0.18],
      camPos: [2.55, 1.15, 2.85],
      camTarget: [0.35, 0.12, 0.05],
      nextIds: [2],
      summary:
        'You think you are staring. The six extraocular muscles are actually holding a tense compromise: medial and lateral recti, superior and inferior recti, and the two obliques keep the globe pointed at one small patch of the world. Fixation is an active motor loop, not a parked camera.',
      details: [
        '<strong>Agonist–antagonist balance:</strong> Horizontal recti pull against each other with a few grams of force. The brainstem’s omnipause neurons keep burst cells quiet so the eye does not saccade away.',
        '<strong>Foveal landing:</strong> The target is steered onto the fovea, a ~1.5 mm pit of densely packed cones. Everything you call “looking at” is this millimetre of retina.',
        '<strong>The hold is leaky:</strong> Even during “still” gaze the eye drifts a few arcminutes and trembles at ~40–90 Hz. Those tiny motions are already part of the refresh loop.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Photons',
      phaseGroup: 'Optical Capture',
      title: 'Photons Focus onto the Retina',
      layer: 'Cornea, Lens & Photoreceptors',
      scale: '10⁻⁷ m optics · 10⁻⁶ m cones',
      rate: '~10¹⁴ photons/s into the pupil',
      flux: '~6 million cones · ~120 million rods',
      diagTitle: 'INVERTED IMAGE ON THE FOVEAL MOSAIC',
      diagScale: 'SCALE: CORNEA → LENS → FOVEA',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [0.0, 0.02, -1.22],
      camPos: [1.15, 0.55, -2.55],
      camTarget: [0.0, 0.0, -0.55],
      nextIds: [3],
      summary:
        'Light from the target crosses the cornea and crystalline lens and paints an inverted image on the retina. In the fovea, each cone is a photon counter. A still world only stays visible while those counters keep reporting change.',
      details: [
        '<strong>Two-stage focus:</strong> The cornea supplies most of the ~60 dioptres of power; the lens fine-tunes accommodation. The retinal image is inverted and reversed — the brain never “sees” that inversion as such.',
        '<strong>Phototransduction:</strong> A photon isomerizes 11-cis-retinal to all-trans-retinal in ~200 fs, launching a G-protein cascade that closes cGMP-gated channels and hyperpolarizes the receptor.',
        '<strong>Why stillness is a problem:</strong> Photoreceptors and retinal ganglion cells are change detectors. An unchanging photon pattern is exactly the stimulus they stop reporting.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Adaptation',
      phaseGroup: 'Neural Fade',
      title: 'Retinal Neurons Adapt to Stillness',
      layer: 'Receptor & Ganglion Adaptation',
      scale: '10⁻⁵ m receptive fields',
      rate: 'Response decays over 100–1000 ms',
      flux: 'ON/OFF cells fall toward baseline',
      diagTitle: 'GANGLION SPIKE RATE DROPS ON A STILL EDGE',
      diagScale: 'SCALE: RECEPTIVE FIELD 10⁻⁴ m',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [0.22, 0.18, 1.02],
      camPos: [1.55, 0.72, 2.15],
      camTarget: [0.08, 0.08, 0.72],
      nextIds: [4],
      summary:
        'Once the same photons keep landing on the same receptors, the retina turns the volume down. Photoreceptors adapt their gain; bipolar and ganglion cells stop firing at the onset rate. The neural image of a perfectly still scene begins to wash out.',
      details: [
        '<strong>Light adaptation is local:</strong> Each patch of retina adjusts to its own mean luminance. A contour that never moves stops producing the spatial contrast those cells are wired to announce.',
        '<strong>Ganglion cells prefer change:</strong> ON and OFF parasol and midget cells fire bursts to transients. Sustained firing remains, but it is weaker and easier for later stages to ignore.',
        '<strong>This is not fatigue of “attention”:</strong> The fade is already underway in the retina, before cortex builds a conscious picture. Microsaccades exist in part to undo this decay.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Fade',
      phaseGroup: 'Perceptual Loss',
      title: 'The Still Image Fades (Troxler)',
      layer: 'Stabilized Retinal Image',
      scale: 'Fovea 1.5 mm · periphery wider',
      rate: 'Fade in ~1–5 s if gaze is frozen',
      flux: 'Contrast collapses toward gray',
      diagTitle: 'TROXLER FADE: A FIXED TARGET VANISHES',
      diagScale: 'SCALE: PERIPHERAL CONTOUR',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [-0.28, -0.12, 1.08],
      camPos: [-1.45, 0.48, 2.25],
      camTarget: [-0.12, -0.04, 0.78],
      nextIds: [5],
      summary:
        'If the retinal image is truly still — by strict fixation, a stabilized contact-lens display, or the “Stabilize Retina” control in this loop — contours fade. Troxler’s effect is the everyday version: a faint peripheral spot disappears while you stare at a center mark. Vision needs motion on the retina.',
      details: [
        '<strong>Troxler fading (1804):</strong> Stare at a central mark and a low-contrast peripheral patch melts into the background within seconds. Blinking or glancing brings it back.',
        '<strong>Stabilized-image experiments:</strong> Ditchburn, Riggs, and Yarbus cancelled eye motion optically. The scene fragmented and vanished. Restoring even tiny jitter restored sight.',
        '<strong>The loop’s crisis:</strong> Fixation is necessary to inspect detail, but perfect fixation blinds you. The oculomotor system solves the paradox with microsaccades.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Microsaccade',
      phaseGroup: 'Fixational Jerk',
      title: 'A Microsaccade Jiggles the Eye',
      layer: 'Ballistic Oculomotor Burst',
      scale: '0.05–1° · ~6–30 arcmin typical',
      rate: '1–2 microsaccades per second',
      flux: 'Duration ~20–30 ms · peak ~50–100°/s',
      diagTitle: 'TINY BALLISTIC STEP ON THE FIXATION MAP',
      diagScale: 'SCALE: ARCMINUTES OF GAZE',
      color: '#fb7185',
      hex: 0xfb7185,
      anchor: [-1.02, 0.38, 0.12],
      camPos: [-2.45, 1.05, 2.65],
      camTarget: [-0.28, 0.1, 0.02],
      nextIds: [6],
      summary:
        'One to two times a second, the brainstem fires a miniature saccade. The globe jerks by a fraction of a degree — too small to notice, large enough to slide every receptor onto a new photon sample. Drift and tremor fill the gaps; the microsaccade is the sharp refresh.',
      details: [
        '<strong>Same machinery as large saccades:</strong> Superior colliculus and burst neurons in the paramedian pontine reticular formation drive a tiny conjugate jerk. Omnipause cells release for ~20 ms.',
        '<strong>Amplitude is small on purpose:</strong> Typical microsaccades are well under 1°. They re-center gaze after drift without yanking the fovea off the target.',
        '<strong>You do not see the jerk:</strong> Peak speed is high, duration is short, and saccadic suppression (stage 7) hides the smear. The world appears to hold still because the motion is edited out.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Refresh',
      phaseGroup: 'Fresh Sample',
      title: 'Fresh Photons Hit New Receptors',
      layer: 'Retinal Resampling',
      scale: 'Cone spacing ~2–3 µm in fovea',
      rate: 'Onset burst within ~30–50 ms',
      flux: 'Contrast restored across the mosaic',
      diagTitle: 'RECEPTORS STEP ONTO A NEW PHOTON EDGE',
      diagScale: 'SCALE: FOVEAL CONE LATTICE',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [0.38, 0.22, 0.92],
      camPos: [1.65, 0.85, 1.95],
      camTarget: [0.18, 0.1, 0.68],
      nextIds: [7],
      summary:
        'The microsaccade slides the retinal image by a handful of cone widths. Receptors that had adapted to a flat field suddenly sit on a new luminance. Ganglion cells fire a fresh onset burst. The fading picture is rewritten in neural spikes.',
      details: [
        '<strong>A few cones of slip is enough:</strong> Foveal cones are only ~2–3 µm apart. A 10-arcminute microsaccade moves the image across many receptors — a full resample, not a nudge.',
        '<strong>Onset transients return:</strong> Edges that had gone quiet produce new spatial contrast. That is why a faded Troxler patch pops back the instant you glance.',
        '<strong>Drift helps between jerks:</strong> Slow fixational drift keeps some temporal change alive, but microsaccades are the high-gain reset that restores fine detail.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Suppress',
      phaseGroup: 'Motion Edit',
      title: 'The Brain Erases the Motion Smear',
      layer: 'Saccadic Suppression',
      scale: 'LGN → V1 → parietal cortex',
      rate: 'Suppression window ~50–100 ms',
      flux: 'Corollary discharge cancels smear',
      diagTitle: 'SACCADIC SUPPRESSION GATES THE SMEAR',
      diagScale: 'SCALE: 50–100 ms BLANK',
      color: '#60a5fa',
      hex: 0x60a5fa,
      anchor: [0.08, -0.22, 1.78],
      camPos: [1.85, 0.55, 3.15],
      camTarget: [0.05, 0.05, 1.55],
      nextIds: [8],
      summary:
        'During the jerk, the retinal image streaks. If you saw that streak, the world would jump several times a second. Saccadic suppression, timed by a copy of the motor command, turns visual sensitivity down so the smear never reaches awareness.',
      details: [
        '<strong>Corollary discharge:</strong> As the brainstem fires the microsaccade, a copy of that command (efference copy) is sent to visual areas. Cortex expects the slip and discounts it.',
        '<strong>Magnocellular pathways dip:</strong> Motion-sensitive channels are briefly less responsive around saccade onset. The high-speed blur is gated, not painted into the scene.',
        '<strong>Omission is the point:</strong> You experience a continuous world because the visual system throws away the very frames that prove the eye moved.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Stitch',
      phaseGroup: 'Stable Percept',
      title: 'The Brain Stitches a Stable Scene',
      layer: 'Visual Cortex Integration',
      scale: 'V1 columns · 10⁻³–10⁻² m maps',
      rate: 'Percept updated several times/s',
      flux: 'World stays still; retina never does',
      diagTitle: 'SNAPSHOTS ALIGNED INTO ONE STILL WORLD',
      diagScale: 'SCALE: CORTICAL FEATURE MAP',
      color: '#fde68a',
      hex: 0xfde68a,
      anchor: [0.0, 0.62, 2.72],
      camPos: [2.15, 1.55, 4.35],
      camTarget: [0.0, 0.38, 2.35],
      nextIds: [1],
      summary:
        'Cortex takes the fresh retinal sample, subtracts the eye-movement vector, and stitches it into the scene already in memory. You see a stable object. The retina saw a jittering, fading mosaic. Then fixation resumes, adaptation begins again, and the loop repeats.',
      details: [
        '<strong>Spatial updating:</strong> Parietal and occipital maps combine retinal coordinates with eye-position signals so an object keeps its place in the world even though its image jumped on the retina.',
        '<strong>Trans-saccadic memory:</strong> Features from the previous fixation are fused with the new sample. The stitch hides both the fade and the jerk.',
        '<strong>The loop never ends:</strong> A still scene is a construction. Hold the eye truly still and the construction starves. Microsaccades feed it, several times a second, for as long as you look.'
      ]
    }
  ];

  const PATHWAYS = [
    { from: 1, to: 2, isMain: true },
    { from: 2, to: 3, isMain: true },
    { from: 3, to: 4, isMain: true },
    { from: 4, to: 5, isMain: true },
    { from: 5, to: 6, isMain: true },
    { from: 6, to: 7, isMain: true },
    { from: 7, to: 8, isMain: true },
    { from: 8, to: 1, isMain: true }
  ];

  return { STEPS, PATHWAYS };
})();
