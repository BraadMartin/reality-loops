/* ============================================================================
   LIGHT IS A LOOP — 8-STAGE ELECTROMAGNETIC SELF-SUSTAINING WAVE DATA
   Changing E creates changing B, changing B creates changing E, traveling at c.
   ============================================================================ */

window.LIGHT_LOOP_DATA = (() => {
  const C_MPS = 299792458;
  const STEPS = [
    {
      id: 1,
      shortLabel: 'Charge Source',
      phaseGroup: 'Launch',
      title: 'Oscillating Charge Seeds the Loop',
      layer: 'Accelerating Charge',
      scale: '10⁻¹⁰ – 10⁻³ m (atom to antenna)',
      rate: 'Source frequency sets the color',
      flux: 'Any accelerated charge can radiate',
      diagTitle: 'DIPOLE CHARGE OSCILLATION',
      diagScale: 'SCALE: ANTENNA / ATOMIC DIPOLE',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [-4.15, 0.72, 0.0],
      camPos: [-2.35, 1.85, 4.55],
      camTarget: [-4.05, 0.15, 0.0],
      nextIds: [2],
      summary:
        'Light does not need a lamp forever. It starts when electric charge accelerates—electrons sloshing in an antenna, or jumping between atomic orbitals. A static charge has a frozen electric field. A uniformly moving charge has steady E and B. Only a changing motion writes a changing field into space, and that change is what can leave the source.',
      details: [
        '<strong>Acceleration, not mere motion:</strong> Maxwell’s equations radiate when the source current changes. The kinks in the electric field lines race outward at c, carrying the news that the charge turned around.',
        '<strong>Frequency is chosen at birth:</strong> A 500 THz atomic transition or a 100 MHz radio dipole both launch the same kind of loop. The source sets how many times per second the fields reverse; vacuum then carries that rhythm unchanged.',
        '<strong>The source can stop:</strong> Once the changing fields exist in empty space, they no longer need the antenna. The loop that follows is self-feeding.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Changing E',
      phaseGroup: 'Electric Half',
      title: 'A Changing Electric Field Appears',
      layer: 'Electric Field Dynamics',
      scale: 'Field fills space; λ from nm to km',
      rate: '∂E/∂t is the driver',
      flux: '|E| typically V/m to kV/m in beams',
      diagTitle: 'ELECTRIC FIELD RISING AND FALLING',
      diagScale: 'SCALE: ONE WAVELENGTH SLICE',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [-2.55, 1.18, 0.0],
      camPos: [-1.15, 2.05, 4.35],
      camTarget: [-2.45, 0.35, 0.0],
      nextIds: [3],
      summary:
        'The electric field E is not a static arrow painted on space. In a light wave it grows, peaks, collapses, and reverses. That time derivative ∂E/∂t is the first half of the loop: empty space treats a changing E exactly as if a current were flowing, even though no charge is present.',
      details: [
        '<strong>Displacement current:</strong> Maxwell added ε₀ ∂E/∂t to Ampère’s law. Between capacitor plates—and in vacuum ahead of a light wave—this term is the “current” that keeps magnetism alive.',
        '<strong>E is transverse:</strong> In free space the electric field of a plane wave is perpendicular to the direction of travel. It does not push the wave forward; it is the wave’s vertical heartbeat.',
        '<strong>Amplitude is brightness, not color:</strong> A stronger E means more energy per second. Color waits for frequency, which is how fast E reverses.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Induced B',
      phaseGroup: 'Magnetic Birth',
      title: 'Changing E Curls a Magnetic Field',
      layer: 'Maxwell–Ampère Coupling',
      scale: 'B = E/c in SI units for a plane wave',
      rate: 'B appears wherever E is changing',
      flux: 'Earth field ~50 µT; sunlight B is tiny',
      diagTitle: 'CURL OF B AROUND RISING E',
      diagScale: 'SCALE: LOCAL FIELD CELL',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [-1.15, 0.22, 1.12],
      camPos: [0.15, 1.65, 4.55],
      camTarget: [-1.05, 0.15, 0.35],
      nextIds: [4],
      summary:
        'A changing electric field creates a magnetic field. Curl B wraps around the rising E the way magnetism wraps around a wire, except here the “wire” is empty space. The new B is born perpendicular to E and perpendicular to the direction the disturbance will travel.',
      details: [
        '<strong>Right-hand geometry:</strong> If E points up and is increasing, B points sideways. E × B points forward. That cross product is the Poynting vector—the direction energy actually flows.',
        '<strong>No magnetic monopoles required:</strong> Light’s B is a closed curl, not a spray from a north pole. ∇ · B = 0 still holds in the wave.',
        '<strong>B is weaker in tesla, equal in energy:</strong> For a plane wave |B| = |E|/c, yet the electric and magnetic energy densities match. The loop shares the energy evenly.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Changing B',
      phaseGroup: 'Magnetic Half',
      title: 'The Magnetic Field Itself Is Changing',
      layer: 'Magnetic Field Dynamics',
      scale: 'Same wavelength and frequency as E',
      rate: '∂B/∂t peaks as B crosses zero',
      flux: 'B and E stay locked in phase',
      diagTitle: 'MAGNETIC FIELD REVERSING IN TIME',
      diagScale: 'SCALE: ONE WAVELENGTH SLICE',
      color: '#818cf8',
      hex: 0x818cf8,
      anchor: [0.15, 0.18, -1.15],
      camPos: [1.35, 1.55, 4.25],
      camTarget: [0.2, 0.12, -0.25],
      nextIds: [5],
      summary:
        'The magnetic field that E just created is not a still snapshot. As the wave advances, B at any fixed point grows, peaks, and reverses at the same frequency as E. That ∂B/∂t is the second half of the loop: Faraday’s law will now write a new electric field.',
      details: [
        '<strong>In-phase partners:</strong> In vacuum, E and B of a plane wave crest together and reverse together. They are not 90° out of phase the way voltage and current can be in a circuit.',
        '<strong>Changing B is the Faraday driver:</strong> A magnet sitting still does not induce. A magnetic field whose strength or direction is changing does. Light is that change, repeated every cycle.',
        '<strong>Same clock as the source:</strong> The reversal rate of B is the frequency launched in Stage 1. Nothing in empty space slows that clock.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Induced E',
      phaseGroup: 'Electric Rebirth',
      title: 'Changing B Creates a New Electric Field',
      layer: 'Faraday Induction',
      scale: '∇ × E = −∂B/∂t',
      rate: 'New E appears one quarter-geometry later',
      flux: 'The loop has now closed once',
      diagTitle: 'CURL OF E AROUND CHANGING B',
      diagScale: 'SCALE: LOCAL FIELD CELL',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [1.35, 1.18, 0.0],
      camPos: [2.55, 2.05, 4.35],
      camTarget: [1.4, 0.35, 0.0],
      nextIds: [6],
      summary:
        'A changing magnetic field creates a changing electric field. Faraday’s curl wraps a new E around ∂B/∂t. That newborn E is not a leftover from the antenna—it is generated in place, in vacuum, by magnetism that is itself in motion. The first field has paid for the second, and the second is about to pay for the first again.',
      details: [
        '<strong>The minus sign is Lenz, not a delay:</strong> The induced E opposes the change in flux, which is what keeps the wave self-consistent instead of exploding.',
        '<strong>This E is transverse too:</strong> The regenerated electric field still points across the beam, ready to drive the next magnetic curl.',
        '<strong>Induction without a coil:</strong> Transformers need copper loops. Light uses the same Faraday law with no hardware at all—space itself is the winding.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Speed c',
      phaseGroup: 'Propagation',
      title: 'The Loop Sustains Itself at Speed c',
      layer: 'Vacuum Wave Equation',
      scale: 'c = 299,792,458 m/s exactly',
      rate: 'c = 1 / √(μ₀ ε₀)',
      flux: 'Sun to Earth in ~8.3 minutes',
      diagTitle: 'LOCKED E–B WAVE ADVANCING AT c',
      diagScale: 'SCALE: SEVERAL WAVELENGTHS',
      color: '#f472b6',
      hex: 0xf472b6,
      anchor: [2.55, 0.55, 0.85],
      camPos: [3.35, 2.15, 5.15],
      camTarget: [2.35, 0.25, 0.15],
      nextIds: [7],
      summary:
        'Once E and B keep recreating each other, the pattern has to move. Maxwell’s equations combine into a wave equation whose speed is fixed by two vacuum constants: c = 1/√(μ₀ε₀). The loop does not coast on a medium. The mutual induction is the motion. Every meter of vacuum is another turn of the same crank.',
      details: [
        '<strong>Why that speed and no other:</strong> ε₀ sets how strongly E stores energy; μ₀ sets how strongly B does. Their product fixes how fast a disturbance can hand energy from one field to the other.',
        '<strong>c is invariant:</strong> Every inertial observer measures the same c for this loop. That experimental fact is the seed of special relativity.',
        '<strong>The wave is the fields:</strong> There is no extra “photon stuff” riding on top in the classical picture. The traveling E–B pattern is the light. Quantum theory later counts that pattern in packets, but the loop remains.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Color = f',
      phaseGroup: 'Spectrum',
      title: 'Color Is Only Frequency',
      layer: 'Visible Electromagnetic Band',
      scale: '≈ 400–700 nm · 430–750 THz',
      rate: 'f stays fixed; λ = c / f',
      flux: 'Eye peaks near 555 nm (green)',
      diagTitle: 'FREQUENCY SLIDER ACROSS THE SPECTRUM',
      diagScale: 'SCALE: VISIBLE BAND',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [3.55, 1.05, -0.55],
      camPos: [4.55, 1.95, 4.15],
      camTarget: [3.45, 0.35, -0.1],
      nextIds: [8],
      summary:
        'Red, green, and violet are the same loop running at different tempos. Frequency is how many times per second E and B reverse. Wavelength is how far the pattern travels in one cycle, λ = c/f. Change the frequency and the beam’s color changes; the mechanism—the mutual induction—does not.',
      details: [
        '<strong>The slider is the whole rainbow:</strong> Raise frequency and the spatial wave bunches up; the rendered beam shifts toward violet. Lower it and the wave stretches toward red. Radio and X-rays are the same loop outside this window.',
        '<strong>Color is not a substance in the beam:</strong> A 650 nm wave is not “made of red.” Eyes and cameras assign color when that frequency is absorbed.',
        '<strong>Energy per photon tracks frequency:</strong> E = hf. Bluer light carries more energy per cycle-count, which is why ultraviolet burns and infrared mostly warms.'
      ]
    },
    {
      id: 8,
      shortLabel: 'No Medium',
      phaseGroup: 'Vacuum',
      title: 'No Medium — Then the Loop Continues',
      layer: 'Vacuum Electrodynamics',
      scale: 'Interplanetary vacuum to lab vacuum',
      rate: 'Fields need no ether to oscillate',
      flux: 'Starlight crosses empty space for years',
      diagTitle: 'VACUUM WAVE WITH NO CARRIER FLUID',
      diagScale: 'SCALE: SOURCE → EMPTY GAP → ABSORBER',
      color: '#e2e8f0',
      hex: 0xe2e8f0,
      anchor: [4.55, 0.62, 0.0],
      camPos: [5.85, 1.85, 4.05],
      camTarget: [4.45, 0.25, 0.0],
      nextIds: [1],
      summary:
        'Sound needs air. Water waves need water. Light’s loop needs neither. The 19th-century ether was a guess that something had to wave; Michelson–Morley and Einstein retired it. E and B are properties of space, so they can oscillate where there is nothing to jiggle. When the beam is absorbed, the loop ends in a charge. Until then, each changing field keeps writing the next.',
      details: [
        '<strong>Vacuum is not “nothing happening”:</strong> Vacuum still has ε₀ and μ₀. Those constants are enough for the wave equation. Empty space is the stage, not a missing ingredient.',
        '<strong>Absorption closes one story and starts another:</strong> An electron in a detector or a retina takes the energy. The field loop in that stretch of space dies; a new loop can be launched if that charge later accelerates.',
        '<strong>The causal circle:</strong> Changing E → changing B → changing E → … at speed c. That is why light is a loop: it is a disturbance that continuously recreates the conditions for its own next instant.'
      ]
    }
  ];

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // Map a 0–1 slider onto the visible band (violet 400 nm → red 700 nm is reversed:
  // slider left = lower frequency/red, right = higher frequency/violet).
  function spectrumFromSlider(t) {
    const u = clamp(t, 0, 1);
    const wavelengthNm = 700 - u * 300;
    const frequencyHz = C_MPS / (wavelengthNm * 1e-9);
    return {
      t: u,
      wavelengthNm,
      frequencyHz,
      frequencyTHz: frequencyHz / 1e12,
      color: wavelengthToCss(wavelengthNm),
      hex: wavelengthToHex(wavelengthNm),
      name: colorName(wavelengthNm)
    };
  }

  function wavelengthToRgb(nm) {
    let r = 0;
    let g = 0;
    let b = 0;
    if (nm >= 380 && nm < 440) {
      r = -(nm - 440) / (440 - 380);
      b = 1;
    } else if (nm < 490) {
      g = (nm - 440) / (490 - 440);
      b = 1;
    } else if (nm < 510) {
      g = 1;
      b = -(nm - 510) / (510 - 490);
    } else if (nm < 580) {
      r = (nm - 510) / (580 - 510);
      g = 1;
    } else if (nm < 645) {
      r = 1;
      g = -(nm - 645) / (645 - 580);
    } else if (nm <= 780) {
      r = 1;
    }
    let factor = 1;
    if (nm >= 380 && nm < 420) factor = 0.3 + (0.7 * (nm - 380)) / (420 - 380);
    else if (nm > 700 && nm <= 780) factor = 0.3 + (0.7 * (780 - nm)) / (780 - 700);
    const gamma = (c) => Math.round(255 * Math.pow(clamp(c * factor, 0, 1), 0.8));
    return { r: gamma(r), g: gamma(g), b: gamma(b) };
  }

  function wavelengthToCss(nm) {
    const { r, g, b } = wavelengthToRgb(nm);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function wavelengthToHex(nm) {
    const { r, g, b } = wavelengthToRgb(nm);
    return (r << 16) + (g << 8) + b;
  }

  function colorName(nm) {
    if (nm < 450) return 'Violet';
    if (nm < 485) return 'Blue';
    if (nm < 500) return 'Cyan';
    if (nm < 565) return 'Green';
    if (nm < 590) return 'Yellow';
    if (nm < 625) return 'Orange';
    return 'Red';
  }

  return {
    C_MPS,
    STEPS,
    spectrumFromSlider,
    wavelengthToCss,
    wavelengthToHex,
    wavelengthToRgb
  };
})();
