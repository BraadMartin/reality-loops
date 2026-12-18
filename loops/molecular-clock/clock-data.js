/* ============================================================================
   MOLECULAR CLOCK — 10-STAGE CIRCADIAN TTFL DATA
   CLOCK/BMAL1 ↔ PER/CRY transcription-translation feedback, plus morning
   light → retina → SCN entrainment. Shared by the 3D scene and sidebar.
   ============================================================================ */

window.MOLECULAR_CLOCK_DATA = (() => {
  const STEPS = [
    {
      id: 1,
      shortLabel: 'CLOCK/BMAL1',
      phaseGroup: 'Activation',
      title: 'CLOCK/BMAL1 Heterodimer Binds E-Boxes',
      layer: 'Nuclear Transcription Factor',
      scale: '10⁻⁸ m (bHLH–PAS dimer on DNA)',
      rate: 'Peak occupancy near subjective dawn',
      flux: 'Drives Per1/2/3 and Cry1/2',
      diagTitle: 'CLOCK:BMAL1 ON THE CACGTG E-BOX',
      diagScale: 'SCALE: ~10 nm NUCLEOSOME / E-BOX',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [0.05, 0.95, 0.42],
      camPos: [1.55, 0.95, 2.35],
      camTarget: [0.08, 0.32, 0.05],
      nextIds: [2],
      summary:
        'Inside the nucleus, CLOCK and BMAL1 lock together through their PAS domains and grip a short DNA word called an E-box (CACGTG). That heterodimer is the positive arm of the clock: when it sits on Per and Cry promoters, the ~24-hour gene loop starts a new day of transcription.',
      details: [
        '<strong>bHLH Grip:</strong> CLOCK and BMAL1 each carry a basic helix-loop-helix domain. The basic residues read the E-box bases while the helices clamp the major groove, so the dimer is both a reader and a clamp.',
        '<strong>PAS Dimer Latch:</strong> Two PAS folds on each protein form the CLOCK–BMAL1 interface. Without that latch the proteins stay monomeric and cannot recruit coactivators to chromatin.',
        '<strong>Chromatin Opening:</strong> CLOCK has histone acetyltransferase activity and recruits p300/CBP. Acetylated histones loosen nucleosomes around Per/Cry promoters so RNA polymerase II can load.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Per/Cry On',
      phaseGroup: 'Transcription',
      title: 'Per and Cry Genes Switch On',
      layer: 'RNA Polymerase II Elongation',
      scale: '10⁻⁸ – 10⁻⁶ m (gene to pre-mRNA)',
      rate: 'Per mRNA rises across the day',
      flux: 'Four core clock transcripts',
      diagTitle: 'RNA POL II READING PER/CRY GENES',
      diagScale: 'SCALE: 10⁻⁸ m TRANSCRIPTION BUBBLE',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [0.95, 0.22, -0.55],
      camPos: [1.95, 0.65, 1.85],
      camTarget: [0.28, 0.15, -0.12],
      nextIds: [3],
      summary:
        'With CLOCK/BMAL1 parked on the E-boxes, RNA polymerase II walks the Per and Cry genes and writes pre-mRNA. Transcript levels climb through the day: the cell is stockpiling the instructions for its own delayed off-switch.',
      details: [
        '<strong>E-box Bursting:</strong> Clock genes fire in transcriptional bursts. Each burst deposits a handful of Per or Cry pre-mRNAs, so the rising mRNA curve is the sum of many short nuclear pulses.',
        '<strong>Splicing in Place:</strong> As polymerase advances, the spliceosome cuts introns from Per and Cry pre-mRNA. Only the mature message will later leave the nucleus.',
        '<strong>Why Delay Matters:</strong> Transcription is fast compared with the rest of the loop. The hours-long delay that makes a ~24 h period is built later, while proteins are made, modified, and moved.'
      ]
    },
    {
      id: 3,
      shortLabel: 'mRNA Export',
      phaseGroup: 'Export',
      title: 'Clock mRNA Leaves Through Nuclear Pores',
      layer: 'Nuclear Pore Transport',
      scale: '10⁻⁷ m (pore ~120 nm diameter)',
      rate: 'Minutes from splice to cytoplasm',
      flux: 'Per/Cry mRNA to ribosomes',
      diagTitle: 'mRNP THREADING A NUCLEAR PORE',
      diagScale: 'SCALE: 120 nm NUCLEAR PORE COMPLEX',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [1.48, 0.22, 0.22],
      camPos: [2.55, 0.55, 2.05],
      camTarget: [0.85, 0.08, 0.08],
      nextIds: [4],
      summary:
        'Mature Per and Cry messenger RNAs are packed with export proteins and threaded through nuclear pore complexes. Once in the cytoplasm they meet ribosomes — the loop has left the genome and entered the protein economy of the cell.',
      details: [
        '<strong>Pore Selectivity:</strong> The nuclear pore is a hydrogel of FG-repeat proteins. Clock mRNPs carry export receptors that melt through that mesh; naked RNA does not freely diffuse out.',
        '<strong>Cap and Tail Checks:</strong> A 5′ cap and poly-A tail mark a finished transcript. Quality-control proteins refuse to export messages that failed splicing or 3′-end processing.',
        '<strong>Cytoplasmic Address:</strong> After export, some Per/Cry mRNAs stay near the nuclear envelope while others travel along microtubules, spreading the coming protein wave through the cell body.'
      ]
    },
    {
      id: 4,
      shortLabel: 'PER/CRY Up',
      phaseGroup: 'Translation',
      title: 'PER and CRY Proteins Build Up',
      layer: 'Ribosomal Translation',
      scale: '10⁻⁸ m (80S ribosome)',
      rate: 'Protein peaks hours after mRNA',
      flux: 'Negative-arm proteins accumulate',
      diagTitle: 'RIBOSOME READING PER/CRY mRNA',
      diagScale: 'SCALE: 25 nm RIBOSOME',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [1.62, -0.55, 0.72],
      camPos: [2.75, 0.15, 2.55],
      camTarget: [1.2, -0.22, 0.32],
      nextIds: [5],
      summary:
        'Cytoplasmic ribosomes read Per and Cry mRNA and stitch PER and CRY proteins. The proteins lag the mRNA by several hours — that lag is the first delay that stretches a gene switch into a near-24-hour oscillator.',
      details: [
        '<strong>Codon Stepping:</strong> The ribosome advances three nucleotides at a time, matching tRNAs to each codon and welding amino acids into a growing PER or CRY chain.',
        '<strong>Folding as They Emerge:</strong> PER is a large, partly disordered protein; CRY is a compact photolyase-like fold that can still bind FAD. Chaperones keep the new chains from aggregating in the crowded cytoplasm.',
        '<strong>Stoichiometry:</strong> The clock needs enough PER and CRY to later smother CLOCK/BMAL1. Too little protein and the loop never shuts off; too much and the period stretches.'
      ]
    },
    {
      id: 5,
      shortLabel: 'CK1 Tag',
      phaseGroup: 'Post-Translation',
      title: 'CK1δ/ε Phosphorylate PER',
      layer: 'Kinase Signaling',
      scale: '10⁻⁹ m (phosphate groups on PER)',
      rate: 'Progressive multi-site tagging',
      flux: 'Sets cytoplasmic dwell time',
      diagTitle: 'CASEIN KINASE TAGGING PER',
      diagScale: 'SCALE: 10⁻⁹ m PHOSPHO-SITES',
      color: '#fb7185',
      hex: 0xfb7185,
      anchor: [1.15, -1.05, -0.55],
      camPos: [2.45, -0.15, 1.65],
      camTarget: [0.95, -0.55, -0.15],
      nextIds: [6],
      summary:
        'Casein kinases CK1δ and CK1ε stick phosphate groups onto PER, one site after another. Phosphorylation controls how long PER lingers in the cytoplasm, whether it can enter the nucleus, and how quickly it will later be destroyed — a molecular rheostat for period length.',
      details: [
        '<strong>Familial Advanced Sleep:</strong> A human PER2 phosphosite mutation (S662G) weakens CK1 binding. PER2 is cleared differently, the clock runs short, and sleep shifts hours earlier — proof that these phosphates keep civil time.',
        '<strong>CRY Partnership:</strong> CRY proteins bind PER and help escort the complex. CRY also sits in a pocket that can be targeted by FBXL3 later, linking the two negative-arm proteins into one repressor.',
        '<strong>Tempo, Not Just On/Off:</strong> The kinases do not merely mark PER for death. Early phosphates can stabilize PER; later phosphates recruit the SCF–β-TrCP ubiquitin ligase. The order of tags is a timer.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Repression',
      phaseGroup: 'Negative Arm',
      title: 'PER/CRY Shut Off CLOCK/BMAL1',
      layer: 'Nuclear Repressor Complex',
      scale: '10⁻⁸ m (PER–CRY on CLOCK/BMAL1)',
      rate: 'Evening peak of nuclear PER/CRY',
      flux: 'Transcription falls toward night',
      diagTitle: 'PER/CRY DISPLACING CLOCK/BMAL1',
      diagScale: 'SCALE: 10⁻⁸ m REPRESSOR COMPLEX',
      color: '#c084fc',
      hex: 0xc084fc,
      anchor: [-0.72, 0.58, 0.72],
      camPos: [0.85, 1.05, 2.35],
      camTarget: [-0.15, 0.22, 0.15],
      nextIds: [7],
      summary:
        'PER/CRY complexes re-enter the nucleus, bind CLOCK/BMAL1, and pry the activator off DNA or freeze it in a silent state. Per and Cry transcription collapses. The genes that built the repressors are now switched off by those same repressors — the heart of the negative feedback loop.',
      details: [
        '<strong>Nuclear Return:</strong> Importins carry PER/CRY through the same pores the mRNA used hours earlier. Nuclear PER/CRY levels peak in the evening, opposite the morning peak of CLOCK/BMAL1 occupancy.',
        '<strong>Two Silence Modes:</strong> CRY can bind CLOCK/BMAL1 and block transactivation while the dimer stays on DNA. PER helps recruit kinases and chromatin remodelers that finish the shutdown.',
        '<strong>Closed Loop:</strong> Because the repressors are products of the genes they silence, transcription cannot stay high. The only way the genes can fire again is if PER and CRY disappear.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Decay',
      phaseGroup: 'Turnover',
      title: 'PER/CRY Proteins Are Degraded',
      layer: 'Ubiquitin–Proteasome',
      scale: '10⁻⁸ m (26S proteasome)',
      rate: 'Half-lives of a few hours',
      flux: 'Clears the night-time repressor pool',
      diagTitle: 'FBXL3 / β-TrCP TAGGING FOR THE PROTEASOME',
      diagScale: 'SCALE: 15 nm 26S PROTEASOME',
      color: '#f472b6',
      hex: 0xf472b6,
      anchor: [-1.25, -0.72, 0.85],
      camPos: [0.35, 0.15, 2.65],
      camTarget: [-0.75, -0.35, 0.35],
      nextIds: [8],
      summary:
        'Ubiquitin ligases mark spent clock proteins: FBXL3 for CRY, β-TrCP for phosphorylated PER. The 26S proteasome unfolds and chews the tagged proteins into peptides. As the repressor pool drains, CLOCK/BMAL1 is free to start the next cycle.',
      details: [
        '<strong>Two Ligases, Two Proteins:</strong> FBXL3 docks on CRY’s FAD pocket and sends CRY to the proteasome. β-TrCP recognizes a phosphodegron on PER that CK1 helped write. Blocking either ligase lengthens the day.',
        '<strong>Proteasome Mechanics:</strong> A 19S cap recognizes the polyubiquitin chain, strips it, and feeds the unfolded chain into the 20S barrel, where threonine proteases cut it into short peptides.',
        '<strong>Night Clearance:</strong> Most PER/CRY decay happens late at night. By the next morning the nucleus is relatively empty of repressor, which is why CLOCK/BMAL1 can rebind E-boxes at dawn.'
      ]
    },
    {
      id: 8,
      shortLabel: '~24 h Restart',
      phaseGroup: 'Period',
      title: 'Genes Switch Back On After ~24 Hours',
      layer: 'Emergent Oscillator',
      scale: 'Whole-cell gene circuit',
      rate: 'Human free-run ~24.2 hours',
      flux: 'One molecular day per cell',
      diagTitle: 'DELAYED NEGATIVE FEEDBACK OSCILLATION',
      diagScale: 'SCALE: 24 h mRNA / PROTEIN WAVES',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [0.15, 2.15, 0.15],
      camPos: [0.35, 2.95, 4.25],
      camTarget: [0.0, 0.95, 0.0],
      nextIds: [9, 1],
      summary:
        'Once PER and CRY are gone, CLOCK/BMAL1 binds the E-boxes again and a new transcriptional day begins. Transcription, export, translation, phosphorylation, repression, and decay together take about 24 hours. Every nucleated cell carries this loop; the SCN keeps the body’s cells in chorus.',
      details: [
        '<strong>Why ~24, Not 6:</strong> A simple on/off switch would chatter in hours. The stacked delays — slow protein accumulation, phosphorylation timers, nuclear shuttling, and timed decay — stretch the period to match Earth’s rotation.',
        '<strong>Free-Running Time:</strong> In constant darkness a human clock typically runs a little long, about 24.2 hours. Without a daily reset, sleep and hormones would drift later each day.',
        '<strong>Peripheral Copies:</strong> Liver, lung, and fibroblast cells run the same TTFL. They can keep time for days in a dish, but they take their phase from the SCN’s daily signal.'
      ]
    },
    {
      id: 9,
      shortLabel: 'Retina Light',
      phaseGroup: 'Entrainment',
      title: 'Morning Light Strikes the Retina',
      layer: 'Melanopsin Phototransduction',
      scale: '10⁻⁵ m (ipRGC dendrites)',
      rate: 'Photons → spike train in seconds',
      flux: 'Blue-sky ~480 nm most potent',
      diagTitle: 'MELANOPSIN ipRGC CATCHING DAWN PHOTONS',
      diagScale: 'SCALE: 10⁻⁵ m RETINAL GANGLION CELL',
      color: '#fde047',
      hex: 0xfde047,
      anchor: [-3.55, 1.42, 0.55],
      camPos: [-2.15, 1.85, 3.15],
      camTarget: [-3.45, 1.28, 0.25],
      nextIds: [10],
      summary:
        'Each morning, photons enter the eye and isomerize melanopsin in intrinsically photosensitive retinal ganglion cells. These ipRGCs do not build the picture you see; they measure irradiance and fire down the optic nerve whenever day has begun.',
      details: [
        '<strong>Melanopsin (OPN4):</strong> The pigment peaks near 480 nm — the blue of open sky. Photon absorption flips 11-cis retinal to all-trans, opening TRPC channels and depolarizing the ipRGC.',
        '<strong>Rods and Cones Assist:</strong> Classical photoreceptors feed extra dawn information onto ipRGCs, so the light detector still works across a wide range of brightness.',
        '<strong>Not the Image Path:</strong> ipRGCs project mainly to the hypothalamus, not the visual cortex. You can entrain the clock even when image-forming vision is gone, as long as these cells remain.'
      ]
    },
    {
      id: 10,
      shortLabel: 'SCN Reset',
      phaseGroup: 'Master Clock',
      title: 'SCN Resets the Molecular Clock',
      layer: 'Hypothalamic Circuit',
      scale: '10⁻³ m (SCN ~20,000 neurons)',
      rate: 'Phase shift over minutes to hours',
      flux: 'Master time to every tissue',
      diagTitle: 'RETINOHYPOTHALAMIC GLUTAMATE ONTO SCN',
      diagScale: 'SCALE: 10⁻³ m SUPRACHIASMATIC NUCLEUS',
      color: '#fb923c',
      hex: 0xfb923c,
      anchor: [-2.15, 0.55, 0.15],
      camPos: [-0.85, 1.15, 3.05],
      camTarget: [-2.05, 0.48, 0.05],
      nextIds: [1],
      summary:
        'ipRGC axons form the retinohypothalamic tract and dump glutamate and PACAP onto the suprachiasmatic nucleus. SCN neurons fire, CREB is phosphorylated, and Per1/Per2 jump. That induced pulse resets the TTFL so the molecular day locks to the solar day — then CLOCK/BMAL1 start the loop again.',
      details: [
        '<strong>Retinohypothalamic Tract:</strong> A dedicated optic branch leaves the chiasm and ends in the ventral SCN. Glutamate opens NMDA receptors; calcium and kinase cascades phosphorylate CREB.',
        '<strong>Per Induction Is the Reset:</strong> Light-driven Per1/Per2 transcription is a phase shove, not a new clock. Morning light advances the loop; evening light delays it. The same TTFL then continues from the new phase.',
        '<strong>One Clock to Rule the Tissues:</strong> Coupled SCN neurons keep a robust ~24 h beat and broadcast it by nerves and hormones (including melatonin timing). Peripheral CLOCK/BMAL1–PER/CRY loops take that cue and keep local tissue time.'
      ]
    }
  ];

  const PATHWAYS = [
    { from: 1, to: 2, color: 0xfbbf24, main: true, points: [[0.05, 0.95, 0.42], [0.55, 0.55, -0.05], [0.95, 0.22, -0.55]] },
    { from: 2, to: 3, color: 0x38bdf8, main: true, points: [[0.95, 0.22, -0.55], [1.22, 0.18, -0.12], [1.48, 0.22, 0.22]] },
    { from: 3, to: 4, color: 0x2dd4bf, main: true, points: [[1.48, 0.22, 0.22], [1.62, -0.12, 0.48], [1.62, -0.55, 0.72]] },
    { from: 4, to: 5, color: 0xa78bfa, main: true, points: [[1.62, -0.55, 0.72], [1.55, -0.85, 0.05], [1.15, -1.05, -0.55]] },
    { from: 5, to: 6, color: 0xfb7185, main: true, points: [[1.15, -1.05, -0.55], [0.35, -0.35, -0.85], [-0.35, 0.15, 0.15], [-0.72, 0.58, 0.72]] },
    { from: 6, to: 7, color: 0xc084fc, main: true, points: [[-0.72, 0.58, 0.72], [-1.05, -0.05, 0.85], [-1.25, -0.72, 0.85]] },
    { from: 7, to: 8, color: 0xf472b6, main: true, points: [[-1.25, -0.72, 0.85], [-0.55, 0.75, 0.95], [0.15, 2.15, 0.15]] },
    { from: 8, to: 1, color: 0x34d399, main: true, points: [[0.15, 2.15, 0.15], [0.1, 1.45, 0.28], [0.05, 0.95, 0.42]] },
    { from: 8, to: 9, color: 0xfde047, main: false, points: [[0.15, 2.15, 0.15], [-1.55, 2.05, 0.55], [-3.55, 1.42, 0.55]] },
    { from: 9, to: 10, color: 0xfde047, main: true, points: [[-3.55, 1.42, 0.55], [-2.95, 1.05, 0.35], [-2.15, 0.55, 0.15]] },
    { from: 10, to: 1, color: 0xfb923c, main: true, points: [[-2.15, 0.55, 0.15], [-1.15, 0.55, 0.2], [-0.35, 0.72, 0.32], [0.05, 0.95, 0.42]] }
  ];

  // Circadian waveforms. tHours in [0, 24). Light pulse boosts Per transcription near dawn.
  function waveforms(tHours, lightBoost) {
    const a = ((tHours % 24) + 24) % 24;
    const rad = (h) => ((a - h) / 24) * Math.PI * 2;
    const clockBmal = 0.52 + 0.42 * Math.cos(rad(6.2));
    const perMrna = Math.max(0.06, 0.48 + 0.42 * Math.sin(rad(8.4)) + lightBoost * 0.35);
    const perProtein = Math.max(0.05, 0.46 + 0.44 * Math.sin(rad(14.2)));
    const cryProtein = Math.max(0.05, 0.44 + 0.4 * Math.sin(rad(15.0)));
    const repression = Math.max(0.04, 0.5 + 0.46 * Math.sin(rad(16.5)));
    return { clockBmal, perMrna, perProtein, cryProtein, repression, hours: a };
  }

  function phaseName(hours) {
    if (hours < 5) return 'Late night · repressors clearing';
    if (hours < 8) return 'Dawn · CLOCK/BMAL1 peak';
    if (hours < 12) return 'Morning · Per/Cry transcription';
    if (hours < 16) return 'Afternoon · PER/CRY rising';
    if (hours < 20) return 'Evening · nuclear repression';
    return 'Night · protein decay';
  }

  return { STEPS, PATHWAYS, waveforms, phaseName };
})();
