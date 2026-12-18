/* ============================================================================
   THE PREDICTIVE BRAIN — 8-STAGE PERCEPTUAL INFERENCE DATA
   Generative model → prediction → senses → error → precision → update → action
   ============================================================================ */

window.PREDICTIVE_BRAIN_DATA = (() => {
  const STEPS = [
    {
      id: 1,
      shortLabel: 'Model',
      phaseGroup: 'Generative Prior',
      title: 'Hierarchical Generative Model',
      layer: 'Cortical Beliefs & Synaptic Priors',
      scale: '10⁻² – 10⁻¹ m (PFC → IT → V1)',
      rate: 'Priors persist across seconds to years',
      flux: '~86 billion neurons maintaining hypotheses',
      diagTitle: 'HIERARCHICAL BELIEF GRAPH & HIDDEN CAUSES',
      diagScale: 'SCALE: CORTICAL AREAS / LATENT CAUSES',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [1.55, 2.42, 0.0],
      camPos: [2.85, 2.55, 2.35],
      camTarget: [1.45, 1.55, 0.0],
      badgeNudge: [0, -8],
      nextIds: [2, 7],
      summary:
        'Perception begins before any photon arrives. Cortex stores a generative model: a nested set of hypotheses about hidden causes in the world—objects, lighting, surfaces, and the body itself. Higher areas hold slower, more abstract beliefs; lower areas hold faster sensory details. What you later “see” is this model, corrected only where the senses disagree.',
      details: [
        '<strong>Hidden Causes, Not Pixels:</strong> The model does not store a camera image. It stores latent causes—an apple’s shape, albedo, pose, and the lamp’s direction—that could have generated the retinal pattern. Perception is inference over those causes.',
        '<strong>Empirical Priors:</strong> Synaptic weights encode regularities learned over a lifetime: apples are usually red, light comes from above, faces have two eyes. These priors are the brain’s compressed statistics of the world.',
        '<strong>Hierarchy of Timescales:</strong> Prefrontal and temporal areas hold slowly changing context; V1 holds millisecond edge predictions. Each level predicts the level below, so the model is a cascade of constrained guesses rather than a single picture.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Predict',
      phaseGroup: 'Top-Down Flow',
      title: 'Top-Down Sensory Prediction',
      layer: 'Cortico-Cortical Feedback',
      scale: '10⁻⁶ – 10⁻² m (Deep Pyramidal Axons)',
      rate: '~10–40 ms per hierarchical hop',
      flux: 'Feedback axons rival feedforward density',
      diagTitle: 'DESCENDING PREDICTION WAVE & EXPECTED IMAGE',
      diagScale: 'SCALE: 10⁻³ m CORTICAL COLUMN',
      color: '#c084fc',
      hex: 0xc084fc,
      anchor: [0.72, 1.92, 0.62],
      camPos: [1.55, 2.15, 2.85],
      camTarget: [0.85, 1.55, 0.2],
      badgeNudge: [-18, -6],
      nextIds: [3, 5],
      summary:
        'The model does not wait to be filled in. Higher cortex sends a prediction downward: the spike pattern the lower areas should be receiving if the current hypothesis is true. By the time light reaches V1, a predicted V1 pattern is already waiting. Perception is the comparison of that forecast with incoming evidence.',
      details: [
        '<strong>Feedback Is Anatomically Massive:</strong> In primate visual cortex, descending connections are at least as numerous as ascending ones. Predictive coding treats those descending axons as carriers of expected activity, not as optional modulation.',
        '<strong>Predicted Sensory Sheet:</strong> The forecast can be pictured as a ghost image—expected edges, color, and shading. In the diorama the violet apple is that forecast, sitting on the table a moment before (and even without) confirming photons.',
        '<strong>Explaining Away:</strong> If the model already predicts the lamp’s highlight, that highlight need not be re-reported upward. Only the unexplained remainder should travel as news.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Senses',
      phaseGroup: 'Transduction',
      title: 'Sensory Transduction at the Retina',
      layer: 'Quantum Photochemistry',
      scale: '10⁻¹⁰ – 10⁻⁵ m (Retinal → Photoreceptor)',
      rate: '~200 ms phototransduction cascade',
      flux: '~10⁸ rods + ~6×10⁶ cones per eye',
      diagTitle: '11-CIS RETINAL PHOTOISOMERIZATION',
      diagScale: 'SCALE: 10⁻¹⁰ m CHROMOPHORE',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [0.42, 1.32, 0.08],
      camPos: [-0.15, 1.55, 2.45],
      camTarget: [0.35, 1.25, 0.0],
      badgeNudge: [0, 14],
      nextIds: [4],
      summary:
        'The world never enters the brain as objects. Photons reflected from the apple isomerize 11-cis retinal inside rhodopsin, flipping a G-protein cascade that changes photoreceptor voltage. The optic nerve then carries spike trains—not pictures—toward the thalamus and cortex.',
      details: [
        '<strong>Photon to Shape Change:</strong> A single absorbed photon can isomerize retinal from 11-cis to all-trans in femtoseconds. That mechanical twist is the first physical difference between “apple present” and “apple absent.”',
        '<strong>Not a Pixel Pipe:</strong> Retinal ganglion cells already compute contrast, motion, and color opponency. The ascending signal is a compressed, interpreted code, which is why later cortex can compare it with a structured prediction.',
        '<strong>The Senses Are Sparse:</strong> Only a tiny fraction of photons leaving the apple enter the pupil. The brain’s model fills the rest—the blind spot, the periphery, the occluded half—so ordinary seeing is already partly inferred.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Evidence',
      phaseGroup: 'Bottom-Up Flow',
      title: 'Ascending Sensory Evidence',
      layer: 'Thalamocortical Drive',
      scale: '10⁻³ – 10⁻² m (LGN → V1 → IT)',
      rate: '~50–100 ms retina-to-IT transit',
      flux: '~1.2 million optic-nerve fibers per eye',
      diagTitle: 'ASCENDING FEATURE MAPS THROUGH THE HIERARCHY',
      diagScale: 'SCALE: V1 ORIENTATION COLUMNS',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [2.05, 0.78, -0.18],
      camPos: [3.15, 1.35, 2.15],
      camTarget: [1.75, 1.05, -0.02],
      badgeNudge: [0, 8],
      nextIds: [5],
      summary:
        'Spike packets climb the visual hierarchy: retina to LGN, LGN to V1, then through extra-striate areas toward object cortex. Each stage extracts more invariant features. In predictive coding, much of this traffic is the residual the lower level could not explain—evidence the current model still owes an answer for.',
      details: [
        '<strong>LGN as a Gate:</strong> The lateral geniculate nucleus is not a passive relay. Cortical feedback and brainstem state change how strongly retinal evidence is forwarded, already mixing sense with expectation.',
        '<strong>Feature, Then Object:</strong> V1 reports oriented edges; later areas report curvature, color constancy, and finally “apple.” The ascending stream is a ladder of increasingly abstract evidence.',
        '<strong>Timing of Seeing:</strong> Conscious visual recognition typically emerges around 150–300 ms after stimulus onset—long enough for several rounds of prediction and residual to circulate.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Error',
      phaseGroup: 'Mismatch',
      title: 'Prediction Error Computation',
      layer: 'Superficial Pyramidal Residual',
      scale: '10⁻⁶ m (Cortical Microcircuit)',
      rate: 'Residuals computed every few tens of ms',
      flux: 'Error units fire when sense ≠ prediction',
      diagTitle: 'SENSE MINUS PREDICTION = RESIDUAL MAP',
      diagScale: 'SCALE: FEATURE-SPACE RESIDUAL',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [1.05, 0.88, 0.72],
      camPos: [1.85, 1.35, 2.95],
      camTarget: [1.15, 1.15, 0.25],
      badgeNudge: [-12, 16],
      nextIds: [6, 7],
      summary:
        'At each hierarchical level, predicted activity is subtracted from incoming evidence. The leftover is prediction error—the only part of the sensory stream that is news. A red apple that was expected produces a small residual. An orange suddenly on the table lights the error units and forces the loop to revise.',
      details: [
        '<strong>Residual, Not Raw Sense:</strong> Rao and Ballard’s predictive-coding model places error units in superficial layers and prediction units in deep layers. Ascending axons preferentially carry unexplained residual.',
        '<strong>Signed Mismatch:</strong> Error can mean “more red than expected” or “an edge where none was forecast.” The pattern of residuals is a precise instruction for how the model is wrong.',
        '<strong>Surprise as Learning Fuel:</strong> Large, precise errors drive faster belief revision. Small errors are ignored or absorbed as noise. Without error, the model would freeze and perception would become pure hallucination.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Precision',
      phaseGroup: 'Attention',
      title: 'Precision Weighting & Attention',
      layer: 'Gain Control & Neuromodulation',
      scale: '10⁻⁶ – 10⁻² m (Synaptic Gain)',
      rate: 'Attention shifts in ~100–300 ms',
      flux: 'ACh, NE, DA scale error gain',
      diagTitle: 'PRECISION GAIN: TRUST SENSE VS TRUST PRIOR',
      diagScale: 'SCALE: ERROR GAIN CURVES',
      color: '#fb7185',
      hex: 0xfb7185,
      anchor: [1.82, 2.05, -0.48],
      camPos: [2.55, 2.35, 1.95],
      camTarget: [1.55, 1.6, -0.1],
      badgeNudge: [0, -10],
      nextIds: [7, 5],
      summary:
        'Not every error is equally trustworthy. Precision is the estimated reliability of a residual. Attention raises precision on task-relevant channels so those errors pull the model harder. Dim light, noise, or strong priors lower sensory precision, and perception leans on prediction—the controlled-hallucination regime.',
      details: [
        '<strong>Attention Is Precision:</strong> In predictive processing, attending to a location is not a spotlight that “lets more pixels in.” It is an increase in the gain of prediction errors from that location.',
        '<strong>When Priors Win:</strong> If sensory precision is low—fog, noise, expectation of a face in the clouds—the posterior stays close to the prior. You perceive what the model forecasts, lightly edited by weak evidence.',
        '<strong>When Senses Win:</strong> High precision, as in a sudden orange where a red apple was expected, lets the residual dominate. The model must move. Precision is the dial between hallucination and surprise.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Update',
      phaseGroup: 'Belief Revision',
      title: 'Bayesian Model Update',
      layer: 'Perceptual Inference & Plasticity',
      scale: '10⁻⁹ – 10⁻² m (Synapses → Areas)',
      rate: '~100–300 ms inference; hours for learning',
      flux: 'Posterior ∝ prior × likelihood',
      diagTitle: 'PRIOR × LIKELIHOOD → POSTERIOR BELIEF',
      diagScale: 'SCALE: BELIEF DISTRIBUTIONS',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [2.18, 1.48, 0.52],
      camPos: [3.05, 1.95, 2.25],
      camTarget: [1.7, 1.4, 0.12],
      badgeNudge: [0, 4],
      nextIds: [8, 1],
      summary:
        'Precision-weighted errors flow back into the generative model and revise its beliefs. Fast updates change what you currently perceive; slower synaptic changes store the new regularity. After a surprising orange, the hypothesis “red apple” loses posterior mass and “orange fruit” takes its place—until the next glance tests that new belief.',
      details: [
        '<strong>Bayes in Neural Form:</strong> Combining a prior with a likelihood is what the microcircuit approximates when prediction units and error units settle into a new equilibrium. The posterior is the updated percept.',
        '<strong>Two Clocks of Learning:</strong> Inference can flip a percept in a few hundred milliseconds. Lasting model change—learning that this bowl holds oranges, not apples—depends on synaptic plasticity over minutes to days.',
        '<strong>Explaining the Residual Away:</strong> A good update is one that makes future prediction error smaller. The loop is a control system whose setpoint is “the world as I can currently explain it.”'
      ]
    },
    {
      id: 8,
      shortLabel: 'Act',
      phaseGroup: 'Active Inference',
      title: 'New Prediction & Active Inference',
      layer: 'Oculomotor & Motor Control',
      scale: '10⁻³ – 10⁻¹ m (Saccade & Reach)',
      rate: 'Saccades every ~200–300 ms',
      flux: 'Loop closes: predict → sample → revise',
      diagTitle: 'NEXT FORECAST, SACCADE VECTOR & LOOP CLOSE',
      diagScale: 'SCALE: 10⁻² m EYE / GAZE TARGET',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [-0.95, 2.05, 0.28],
      camPos: [0.35, 2.15, 3.35],
      camTarget: [-0.4, 1.45, 0.1],
      badgeNudge: [0, -12],
      nextIds: [1, 2, 3],
      summary:
        'The updated model immediately issues the next prediction, and the loop closes. Active inference adds action: the eyes saccade, the head turns, a hand reaches—changing the sensory sample so that it better matches, or better tests, the current hypothesis. You do not passively receive a world. You continuously forecast it, check it, and look again.',
      details: [
        '<strong>Perception as Controlled Hallucination:</strong> The stable scene you experience is the model’s best current explanation. Sensory residuals keep that explanation honest. Hallucination is the same machinery with the residual turned down.',
        '<strong>Action Fulfills Predictions:</strong> If the model predicts a clear view of the apple, a saccade can make that prediction true by centering the fovea. Motor control is prediction error minimized by changing the world or the sensors.',
        '<strong>The Loop Never Stops:</strong> New prediction, new photons, new residual, new update. Waking perception is this cycle running continuously across every sense, not a snapshot that the brain later interprets.'
      ]
    }
  ];

  const PATHWAYS = [
    {
      from: 1,
      to: 2,
      isMain: true,
      color: 0xc084fc,
      speed: 0.38,
      pulses: 3,
      points: [
        [1.55, 2.42, 0.0],
        [1.15, 2.15, 0.32],
        [0.72, 1.92, 0.62]
      ]
    },
    {
      from: 2,
      to: 3,
      isMain: true,
      color: 0xa78bfa,
      speed: 0.34,
      pulses: 3,
      points: [
        [0.72, 1.92, 0.62],
        [0.55, 1.62, 0.35],
        [0.42, 1.32, 0.08]
      ]
    },
    {
      from: 3,
      to: 4,
      isMain: true,
      color: 0x38bdf8,
      speed: 0.42,
      pulses: 4,
      points: [
        [0.42, 1.32, 0.08],
        [1.25, 1.02, -0.12],
        [2.05, 0.78, -0.18]
      ]
    },
    {
      from: 4,
      to: 5,
      isMain: true,
      color: 0x2dd4bf,
      speed: 0.4,
      pulses: 3,
      points: [
        [2.05, 0.78, -0.18],
        [1.55, 0.72, 0.28],
        [1.05, 0.88, 0.72]
      ]
    },
    {
      from: 5,
      to: 6,
      isMain: true,
      color: 0xfbbf24,
      speed: 0.36,
      pulses: 3,
      points: [
        [1.05, 0.88, 0.72],
        [1.45, 1.5, 0.05],
        [1.82, 2.05, -0.48]
      ]
    },
    {
      from: 6,
      to: 7,
      isMain: true,
      color: 0xfb7185,
      speed: 0.34,
      pulses: 3,
      points: [
        [1.82, 2.05, -0.48],
        [2.05, 1.78, 0.05],
        [2.18, 1.48, 0.52]
      ]
    },
    {
      from: 7,
      to: 8,
      isMain: true,
      color: 0x34d399,
      speed: 0.32,
      pulses: 3,
      points: [
        [2.18, 1.48, 0.52],
        [0.75, 1.95, 0.5],
        [-0.95, 2.05, 0.28]
      ]
    },
    {
      from: 8,
      to: 1,
      isMain: true,
      color: 0x38bdf8,
      speed: 0.3,
      pulses: 3,
      points: [
        [-0.95, 2.05, 0.28],
        [0.35, 2.55, 0.15],
        [1.55, 2.42, 0.0]
      ]
    },
    {
      from: 3,
      to: 5,
      isMain: false,
      color: 0x7dd3fc,
      speed: 0.46,
      pulses: 2,
      points: [
        [-2.35, 0.82, 0.04],
        [-0.85, 1.05, 0.12],
        [0.42, 1.32, 0.08]
      ]
    },
    {
      from: 2,
      to: 5,
      isMain: false,
      color: 0xc084fc,
      speed: 0.33,
      pulses: 2,
      points: [
        [0.72, 1.92, 0.62],
        [-0.55, 1.35, 0.45],
        [-2.15, 0.92, 0.12]
      ]
    },
    {
      from: 8,
      to: 3,
      isMain: false,
      color: 0x34d399,
      speed: 0.28,
      pulses: 2,
      points: [
        [-0.95, 2.05, 0.28],
        [-0.15, 1.68, 0.18],
        [0.42, 1.32, 0.08]
      ]
    }
  ];

  const SCENE_MODES = {
    match: {
      id: 'match',
      label: 'Match',
      worldKind: 'apple',
      worldColor: 0xef4444,
      worldName: 'red apple',
      priorName: 'red apple',
      occluded: false,
      noise: 0.08,
      surprise: 0.12
    },
    surprise: {
      id: 'surprise',
      label: 'Surprise',
      worldKind: 'orange',
      worldColor: 0xfb923c,
      worldName: 'orange',
      priorName: 'red apple',
      occluded: false,
      noise: 0.1,
      surprise: 0.86
    },
    occlusion: {
      id: 'occlusion',
      label: 'Occlusion',
      worldKind: 'apple',
      worldColor: 0xef4444,
      worldName: 'half-hidden apple',
      priorName: 'red apple',
      occluded: true,
      noise: 0.12,
      surprise: 0.28
    },
    noise: {
      id: 'noise',
      label: 'Noise',
      worldKind: 'apple',
      worldColor: 0xef4444,
      worldName: 'noisy apple',
      priorName: 'red apple',
      occluded: false,
      noise: 0.78,
      surprise: 0.34
    }
  };

  return { STEPS, PATHWAYS, SCENE_MODES };
})();
