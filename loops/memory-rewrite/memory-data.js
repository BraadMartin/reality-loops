/* ============================================================================
   MEMORY IS A REWRITE, NOT A REPLAY — 7-STAGE RECONSOLIDATION LOOP DATA
   Cue → reactivate → unlock → reconstruct → reconsolidate → new original → next recall
   Distinct from The Predictive Brain: this is stored-trace rewriting, not live perception.
   ============================================================================ */

window.MEMORY_REWRITE_DATA = (() => {
  const STEPS = [
    {
      id: 1,
      shortLabel: 'Cue',
      phaseGroup: 'Retrieval Trigger',
      title: 'A Cue Triggers the Memory',
      layer: 'Sensory & Contextual Retrieval Cue',
      scale: '10⁻² – 10⁰ m (photo, smell, place, word)',
      rate: 'Cue onset to hippocampal match: ~200–400 ms',
      flux: 'Partial pattern is enough; the rest is filled later',
      diagTitle: 'PARTIAL CUE MATCHING A STORED ENGRAM',
      diagScale: 'SCALE: RETRIEVAL CUE → HIPPOCAMPAL INDEX',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [-2.42, 1.18, 0.18],
      camPos: [-3.55, 1.72, 2.55],
      camTarget: [-2.15, 0.95, 0.05],
      badgeNudge: [0, -10],
      nextIds: [2],
      summary:
        'Recall does not start from a blank tape. A cue — a photograph, a kitchen smell, a street corner, a sentence — arrives as a fragment. Cortex and hippocampus treat that fragment as a search key. What comes back is not the original afternoon. It is whatever trace the last rewrite left behind, indexed by this cue.',
      details: [
        '<strong>Pattern completion starts here:</strong> Hippocampal CA3 can recover a whole stored pattern from a partial cue. The cue only has to overlap the index. The missing pieces are reconstructed, not played back from a recording.',
        '<strong>Context is part of the key:</strong> Place, mood, and the people in the room change which trace wins. The same photograph can open a warm story or a tense one depending on the state you are in when you look.',
        '<strong>Not live perception:</strong> The Predictive Brain loop compares a forecast with incoming photons right now. This loop starts after the event is gone. The world is no longer there to correct the story.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Reactivate',
      phaseGroup: 'Engram Replay',
      title: 'The Brain Reactivates the Neural Trace',
      layer: 'Distributed Cortical–Hippocampal Engram',
      scale: '10⁻³ – 10⁻¹ m (CA3/CA1 ↔ cortex)',
      rate: 'Reactivation sweep: tens to hundreds of milliseconds',
      flux: 'Sparse ensemble, not a single “memory cell”',
      diagTitle: 'ENGRAM ENSEMBLE LIGHTING ACROSS HIPPOCAMPUS & CORTEX',
      diagScale: 'SCALE: SPARSE CELL ASSEMBLY',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [0.92, 1.62, 0.22],
      camPos: [1.85, 2.05, 2.15],
      camTarget: [0.85, 1.42, 0.05],
      badgeNudge: [8, -8],
      nextIds: [3, 4],
      summary:
        'The cue rekindles a sparse ensemble: hippocampal index cells plus the cortical patches that held the sights, sounds, and feelings last time. That ensemble is the memory. Once it fires, the synapses that bind it are no longer a sealed archive. Reactivation is what makes the trace editable.',
      details: [
        '<strong>Engrams are assemblies:</strong> A memory is a pattern of strengthened connections across many cells. Recalling it means driving that same assembly back above threshold, including cells that were silent during the original event if later rewrites recruited them.',
        '<strong>Hippocampus as index, cortex as content:</strong> The hippocampus points; visual, auditory, and emotional cortices fill the scene. If those cortical pieces have drifted since the last recall, the reactivated scene drifts with them.',
        '<strong>Reactivation is the danger and the gift:</strong> A dormant trace is relatively stable. A reactivated trace is briefly a working copy. That is the moment therapy, suggestion, and ordinary mood can all get a vote.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Unlock',
      phaseGroup: 'Destabilization',
      title: 'Synapses Chemically Unlock',
      layer: 'NMDA / Calcium Destabilization',
      scale: '10⁻⁸ – 10⁻⁶ m (synaptic cleft & spine)',
      rate: 'Lability window: minutes, not milliseconds',
      flux: 'Scaffold proteins loosen; the trace is writable',
      diagTitle: 'SPINE DESTABILIZATION AFTER REACTIVATION',
      diagScale: 'SCALE: 10⁻⁶ m DENDRITIC SPINE',
      color: '#fb7185',
      hex: 0xfb7185,
      anchor: [-0.28, 0.98, 1.05],
      camPos: [-0.35, 1.42, 2.65],
      camTarget: [0.05, 0.72, 1.05],
      badgeNudge: [-20, -16],
      nextIds: [4],
      summary:
        'Reactivation is not enough by itself. Calcium through NMDA receptors, and enzymes that loosen the synaptic scaffold, make the recently used synapses labile. For a window of minutes the trace can be weakened, strengthened, or rewritten. If nothing new arrives, it can reconsolidate close to its last form. If mood and context arrive, they can stick.',
      details: [
        '<strong>Nader, Schafe & LeDoux (2000):</strong> A reactivated fear memory became vulnerable again. Blocking protein synthesis after retrieval, not after the original training, erased the later expression of that fear. The stored trace had been unlocked by recall.',
        '<strong>Ubiquitin and the scaffold:</strong> Retrieval can tag synaptic proteins for breakdown. AMPA receptors and structural proteins that held the last version in place are briefly free to move. The synapse is chemically unlocked, not metaphorically “opened.”',
        '<strong>The window is real time:</strong> Destabilization is not instant magic. It unfolds over minutes. That is why a conversation, a therapist’s question, or a new detail heard after recall can still enter the memory.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Rewrite',
      phaseGroup: 'Reconstruction',
      title: 'Mood, Context, and Beliefs Fill the Gaps',
      layer: 'Constructive Recall',
      scale: '10⁻² – 10⁻¹ m (PFC, amygdala, association cortex)',
      rate: 'Reconstruction unfolds across seconds of remembering',
      flux: 'Gaps close with current priors, not archived pixels',
      diagTitle: 'CURRENT STATE PAINTING MISSING SCENE DETAILS',
      diagScale: 'SCALE: SCHEMA + AFFECT → RECONSTRUCTED SCENE',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [1.92, 1.38, 0.92],
      camPos: [2.85, 1.85, 2.45],
      camTarget: [2.05, 1.22, 0.35],
      badgeNudge: [10, 4],
      nextIds: [5],
      summary:
        'While the trace is labile, the brain does not wait for missing facts. Current mood, the room you are in, and the story you already believe rush in to close the gaps. A calm recall paints a kinder kitchen. An anxious recall finds a sharper edge. The reconstructed scene feels like seeing the past. It is the present writing on a wet trace.',
      details: [
        '<strong>Bartlett’s constructive memory:</strong> People remember the gist and rebuild the rest from schemas. Repeated retelling does not photocopy the event; it rebuilds a story that fits who you are now.',
        '<strong>Mood-congruent fill-in:</strong> Amygdala and prefrontal state bias which details feel relevant. The same unlocked trace can reconsolidate with a warmer or harsher emotional tag than it had yesterday.',
        '<strong>Misinformation rides this stage:</strong> A leading question after recall can be woven in because the trace is open. Later you may remember the suggested detail with the same confidence as something you saw.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Relock',
      phaseGroup: 'Reconsolidation',
      title: 'Proteins Re-lock the Altered Trace',
      layer: 'Protein-Synthesis-Dependent Restabilization',
      scale: '10⁻⁹ – 10⁻⁶ m (new synaptic proteins)',
      rate: 'Reconsolidation: minutes to hours after retrieval',
      flux: 'New AMPA receptors and scaffold proteins reseal the spine',
      diagTitle: 'PROTEIN SYNTHESIS RESEALING THE SPINE',
      diagScale: 'SCALE: LOCAL TRANSLATION AT THE SYNAPSE',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [0.78, 1.02, 1.42],
      camPos: [1.25, 1.48, 2.72],
      camTarget: [0.32, 0.74, 1.12],
      badgeNudge: [18, -16],
      nextIds: [6],
      summary:
        'The rewrite only lasts if the synapse is rebuilt. Local protein synthesis restabilizes the spine: receptors return, the scaffold tightens, and the altered pattern is locked again. This is reconsolidation. It is why a retrieved memory can survive — and why the version that survives is the edited one, not a hidden original waiting underneath.',
      details: [
        '<strong>Protein synthesis is the lock:</strong> After retrieval, blocking protein synthesis can prevent the memory from restabilizing. The requirement is the molecular signature that the trace was rewritten and then sealed.',
        '<strong>Reconsolidation is not a second first encoding:</strong> It reuses much of the consolidation machinery, but it starts from an already stored, just-reactivated trace. The starting point is last time’s memory, not the original afternoon.',
        '<strong>Once locked, it feels original:</strong> After the window closes, the edited trace is as “solid” as the previous one. Confidence does not track fidelity. It tracks how cleanly the last lock closed.'
      ]
    },
    {
      id: 6,
      shortLabel: 'New Original',
      phaseGroup: 'Storage',
      title: 'The Edited Version Becomes the New Original',
      layer: 'Updated Engram as the Stored Trace',
      scale: '10⁻³ – 10⁻¹ m (rewritten assembly)',
      rate: 'Stable until the next successful reactivation',
      flux: 'No separate archive of the first encoding remains accessible',
      diagTitle: 'REWRITTEN TRACE OVERWRITING THE LAST STORED VERSION',
      diagScale: 'SCALE: ENGRAM BEFORE / AFTER ONE RECALL',
      color: '#c084fc',
      hex: 0xc084fc,
      anchor: [2.48, 1.52, 0.08],
      camPos: [3.55, 1.95, 2.25],
      camTarget: [2.35, 1.28, 0.02],
      badgeNudge: [0, -8],
      nextIds: [7],
      summary:
        'There is no museum copy. After reconsolidation, the edited assembly is the memory. Details that mood added now sit in the same store as details that were actually seen. The faded “original event” on the left of this diorama is a teaching ghost. Inside the brain, that first afternoon is not sitting on a shelf beside the rewrite.',
      details: [
        '<strong>You remember the last remembering:</strong> Each successful recall-and-relock cycle writes over the previous stored version. What you can retrieve tomorrow is last night’s reconstruction, including whatever last night’s mood contributed.',
        '<strong>Gist can survive while details drift:</strong> The kitchen, the cake, the people may stay. The lighting, the dialogue, and the feeling can move. Drift is not always a collapse of the story; it is a slow rewrite of its edges.',
        '<strong>Why this is not The Predictive Brain:</strong> Perception updates a live model against current senses. Memory reconsolidation updates a stored trace against current state, with no original scene left to check.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Next Recall',
      phaseGroup: 'Loop Closure',
      title: 'The Next Recall Starts from the Rewrite',
      layer: 'Iterated Retrieval',
      scale: 'Same cue, later hour, day, or year',
      rate: 'Each successful recall can open the window again',
      flux: 'Drift accumulates across recalls, not across a tape head',
      diagTitle: 'NEXT CUE HITTING THE ALREADY EDITED TRACE',
      diagScale: 'SCALE: RECALL N → TRACE N+1',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [-2.18, 1.42, -0.42],
      camPos: [-3.35, 1.88, 2.15],
      camTarget: [-1.85, 1.15, -0.15],
      badgeNudge: [-8, -6],
      nextIds: [1],
      summary:
        'The next time the photograph appears, the cue does not reach back to the first afternoon. It reactivates the rewritten trace. If that recall succeeds, synapses unlock again, today’s mood fills new gaps, and proteins lock a further edit. The loop is: cue → reactivate → unlock → reconstruct → reconsolidate → new original → next recall. You remember the last time you remembered.',
      details: [
        '<strong>The cue looks the same; the trace does not:</strong> The photograph on the table can be unchanged while the stored scene has already shifted. Stability of the cue is not stability of the memory.',
        '<strong>Not every recall rewrites equally:</strong> A brief, weak reactivation may restabilize close to the last version. A long, emotional, socially shared recall is a stronger edit. The loop still closes; the size of the rewrite varies.',
        '<strong>Loop closed:</strong> Next cue → reactivate the last locked trace → unlock → fill gaps from now → reconsolidate → store the edit → wait for the next cue. Break the unlock or the protein lock and the rewrite cannot stick; leave both intact and memory stays a living document.'
      ]
    }
  ];

  const PATHWAYS = [
    {
      from: 1, to: 2, isMain: true, color: 0xfbbf24, speed: 0.34, pulses: 3,
      points: [[-2.42, 1.18, 0.18], [-1.15, 1.55, 0.28], [0.55, 1.62, 0.18], [0.92, 1.62, 0.22]]
    },
    {
      from: 2, to: 3, isMain: true, color: 0xa78bfa, speed: 0.32, pulses: 3,
      points: [[0.92, 1.62, 0.22], [0.55, 1.22, 0.55], [0.05, 1.08, 0.85], [-0.28, 0.98, 1.05]]
    },
    {
      from: 3, to: 4, isMain: true, color: 0xfb7185, speed: 0.3, pulses: 3,
      points: [[-0.28, 0.98, 1.05], [0.55, 1.08, 1.15], [1.25, 1.22, 1.02], [1.92, 1.38, 0.92]]
    },
    {
      from: 4, to: 5, isMain: true, color: 0x38bdf8, speed: 0.3, pulses: 3,
      points: [[1.92, 1.38, 0.92], [1.45, 1.18, 1.22], [1.05, 1.08, 1.35], [0.78, 1.02, 1.42]]
    },
    {
      from: 5, to: 6, isMain: true, color: 0x34d399, speed: 0.32, pulses: 3,
      points: [[0.78, 1.02, 1.42], [1.25, 1.18, 0.95], [1.85, 1.42, 0.42], [2.48, 1.52, 0.08]]
    },
    {
      from: 6, to: 7, isMain: true, color: 0xc084fc, speed: 0.28, pulses: 3,
      points: [[2.48, 1.52, 0.08], [1.15, 2.15, -0.35], [-0.45, 2.05, -0.55], [-2.18, 1.42, -0.42]]
    },
    {
      from: 7, to: 1, isMain: true, color: 0x2dd4bf, speed: 0.3, pulses: 3,
      points: [[-2.18, 1.42, -0.42], [-2.45, 1.28, -0.08], [-2.42, 1.18, 0.18]]
    },
    {
      from: 2, to: 4, isMain: false, color: 0x7dd3fc, speed: 0.4, pulses: 2,
      points: [[0.92, 1.62, 0.22], [1.35, 1.72, 0.55], [1.92, 1.38, 0.92]]
    },
    {
      from: 4, to: 6, isMain: false, color: 0xfbbf24, speed: 0.36, pulses: 2,
      points: [[1.92, 1.38, 0.92], [2.22, 1.48, 0.48], [2.48, 1.52, 0.08]]
    }
  ];

  const MOODS = {
    calm: {
      id: 'calm',
      label: 'Calm',
      cakeColor: 0xf9a8d4,
      glow: 0xfbbf24,
      fillName: 'warm kitchen, intact cake',
      drift: 0.18,
      addedDetail: 'soft window light'
    },
    anxious: {
      id: 'anxious',
      label: 'Anxious',
      cakeColor: 0xfb7185,
      glow: 0xfb7185,
      fillName: 'sharper edges, smaller cake',
      drift: 0.62,
      addedDetail: 'a tense pause at the table'
    },
    nostalgic: {
      id: 'nostalgic',
      label: 'Nostalgic',
      cakeColor: 0xfde68a,
      glow: 0xf59e0b,
      fillName: 'gold haze, extra balloons',
      drift: 0.74,
      addedDetail: 'balloons that were never there'
    }
  };

  return { STEPS, PATHWAYS, MOODS };
})();
