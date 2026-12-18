/* ============================================================================
   STARDUST RECYCLING — 12-STAGE COSMIC ELEMENT LOOP
   Gas cloud -> collapse -> star -> fusion -> winds/supernova -> enriched ISM
   -> next-generation stars, planets, and people.
   ============================================================================ */

window.STARDUST_DATA = (() => {
  const STEPS = [
    {
      id: 1,
      shortLabel: 'Molecular Cloud',
      phaseGroup: 'Birth Reservoir',
      title: 'Cold Molecular Cloud',
      layer: 'Interstellar Medium',
      scale: '10–100 light-years',
      rate: '10–20 K gas, ~10²–10⁶ particles/cm³',
      flux: 'Mostly H₂ + He; ~1–2% metals by mass',
      diagTitle: 'H₂, DUST GRAINS & SHIELDED MOLECULAR GAS',
      diagScale: 'SCALE: 0.1 μm DUST / 10 K CLOUD',
      color: '#7dd3fc',
      hex: 0x7dd3fc,
      anchor: [-4.35, 0.55, 0.85],
      camPos: [-2.55, 1.85, 5.35],
      camTarget: [-4.15, 0.42, 0.55],
      nextIds: [2],
      summary:
        'The loop begins in a dark molecular cloud: hydrogen locked as H₂, helium, and a sprinkle of heavier atoms left by earlier stars. Dust grains shield the interior from ultraviolet light, letting the gas stay cold enough for gravity to eventually win.',
      details: [
        '<strong>Why molecules survive:</strong> Ultraviolet starlight would rip H₂ apart. Micron-sized silicate and carbon dust absorbs that light, so the cloud interior stays ~10–20 K and chemically molecular.',
        '<strong>Metals already present:</strong> Carbon, oxygen, silicon, and iron are rare by number but crucial. They cool the gas by radiating infrared photons, letting clumps keep collapsing instead of heating up and stalling.',
        '<strong>The reservoir is recycled:</strong> This cloud is not primordial. Its metals were forged in earlier generations of stars and mixed back into the interstellar medium by winds and explosions.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Collapse',
      phaseGroup: 'Gravity Wins',
      title: 'Gravitational Collapse',
      layer: 'Jeans Instability',
      scale: 'Core ~0.1 light-year',
      rate: 'Free-fall ~10⁵ years in dense cores',
      flux: 'Density climbs by many orders of magnitude',
      diagTitle: 'JEANS MASS, INFALL & ANGULAR MOMENTUM',
      diagScale: 'SCALE: DENSE CORE / CONSERVED SPIN',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [-3.15, 1.15, -0.55],
      camPos: [-1.55, 2.15, 3.85],
      camTarget: [-3.05, 0.95, -0.35],
      nextIds: [3],
      summary:
        'When a clump exceeds its Jeans mass, gravity overwhelms thermal pressure. Gas falls inward, density soars, and leftover spin flattens the infalling material into a rotating disk around a heating core.',
      details: [
        '<strong>Jeans criterion:</strong> A region collapses if its mass is large enough, or its temperature low enough, that gravity beats pressure. Cold, dense, metal-cooled gas is the easiest fuel.',
        '<strong>Spin cannot vanish:</strong> Even a slowly rotating cloud carries angular momentum. As the core shrinks, that spin speeds up and material that cannot fall straight in settles into a disk.',
        '<strong>The core heats as it shrinks:</strong> Gravitational potential energy converts to heat. The center becomes a protostar long before nuclear fusion begins.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Protostar',
      phaseGroup: 'Accretion',
      title: 'Protostar, Disk & Jets',
      layer: 'Magnetized Accretion',
      scale: 'Disk tens to hundreds of AU',
      rate: 'Accretion ~10⁻⁶–10⁻⁸ solar masses/year',
      flux: 'Bipolar jets carry away angular momentum',
      diagTitle: 'DISK ACCRETION, MAGNETIC JETS & DUST GROWTH',
      diagScale: 'SCALE: AU DISK / μm–cm DUST',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [-1.55, 1.45, 0.35],
      camPos: [-0.15, 2.25, 3.65],
      camTarget: [-1.45, 1.15, 0.15],
      nextIds: [4, 11],
      summary:
        'A glowing protostar feeds from its disk. Magnetic fields fling some gas out in bipolar jets, while dust in the disk starts sticking into pebbles—the first step toward planets even before the star fully ignites.',
      details: [
        '<strong>Accretion luminosity:</strong> Most of the protostar’s early shine is infalling gas slamming into the star or disk, not fusion. The object can outshine its later main-sequence self.',
        '<strong>Jets solve the spin problem:</strong> Magnetic field lines anchored in the disk launch jets that carry angular momentum away, letting more mass actually reach the star.',
        '<strong>Dust begins the planet path:</strong> Ice-coated grains collide and stick. This disk already holds the metals that will later become rock, oceans, and bone.'
      ]
    },
    {
      id: 4,
      shortLabel: 'H Fusion',
      phaseGroup: 'Main Sequence',
      title: 'Hydrogen Fusion Ignites',
      layer: 'Nuclear Binding Energy',
      scale: 'Core ~15 million K (Sun-like)',
      rate: 'Sun fuses ~600 million tons H per second',
      flux: '4 H → He + neutrinos + gamma rays',
      diagTitle: 'PROTON–PROTON CHAIN & HYDROSTATIC BALANCE',
      diagScale: 'SCALE: 10⁻¹⁵ m NUCLEI / STELLAR CORE',
      color: '#fde047',
      hex: 0xfde047,
      anchor: [0.05, 1.85, -0.15],
      camPos: [1.55, 2.45, 3.55],
      camTarget: [0.05, 1.55, -0.05],
      nextIds: [5, 6],
      summary:
        'When the core reaches fusion temperatures, hydrogen nuclei tunnel together into helium. The released energy holds the star up against gravity for millions to billions of years—the long, quiet forge before heavier elements are made.',
      details: [
        '<strong>Quantum tunneling:</strong> Protons electrically repel. Fusion happens because, at core densities, a tiny fraction tunnel through the Coulomb barrier and bind via the strong force.',
        '<strong>Mass becomes energy:</strong> Four hydrogens weigh more than one helium. The missing mass leaves as gamma rays, kinetic energy, and neutrinos (E = mc²).',
        '<strong>Hydrostatic balance:</strong> Outward radiation and gas pressure match inward gravity. The star is a self-regulating fusion reactor until core hydrogen runs low.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Onion Shells',
      phaseGroup: 'Massive Stars',
      title: 'Onion-Shell Heavy Burning',
      layer: 'Staged Nucleosynthesis',
      scale: 'Massive star ≳ 8 solar masses',
      rate: 'Si burning lasts only days',
      flux: 'He → C/O → Ne → O → Si → Fe',
      diagTitle: 'NESTED BURNING SHELLS AROUND AN IRON CORE',
      diagScale: 'SCALE: STELLAR INTERIOR LAYERS',
      color: '#fb923c',
      hex: 0xfb923c,
      anchor: [1.55, 1.55, -0.85],
      camPos: [2.85, 2.15, 3.15],
      camTarget: [1.45, 1.25, -0.55],
      nextIds: [7],
      summary:
        'Massive stars do not stop at helium. Each exhausted core contracts, heats, and ignites the next fuel, stacking burning shells like an onion until silicon fusion builds an iron-group core that can no longer pay its energy bills.',
      details: [
        '<strong>Alpha ladder:</strong> Helium fusion makes carbon and oxygen. Later stages add alpha particles, climbing through neon, magnesium, silicon, and finally iron-group nuclei.',
        '<strong>Iron is the dead end:</strong> Iron-56 sits near the peak of nuclear binding energy. Fusing iron absorbs energy instead of releasing it, so the core loses its pressure support.',
        '<strong>Timescales collapse:</strong> Hydrogen burning can last millions of years in a massive star; silicon burning lasts days. The star is racing toward collapse.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Stellar Winds',
      phaseGroup: 'Low & Mid Mass',
      title: 'Red Giant, AGB Winds & Dredge-Up',
      layer: 's-Process & Mass Loss',
      scale: 'Giant envelopes ~1 AU across',
      rate: 'AGB winds ~10⁻⁸–10⁻⁴ solar masses/year',
      flux: 'Carbon, nitrogen, s-process nuclei returned',
      diagTitle: 'DREDGE-UP, DUST CONDENSATION & SLOW WINDS',
      diagScale: 'SCALE: GIANT ENVELOPE / DUST GRAINS',
      color: '#f97316',
      hex: 0xf97316,
      anchor: [3.05, 1.05, 0.45],
      camPos: [4.25, 1.95, 3.55],
      camTarget: [2.95, 0.85, 0.25],
      nextIds: [9, 10],
      summary:
        'Sun-like stars swell into red giants and asymptotic-giant-branch stars. Convection dredges newly made carbon and s-process elements to the surface, and slow dusty winds shed that enriched envelope back into space—without a supernova.',
      details: [
        '<strong>Not every star explodes:</strong> Stars below ~8 solar masses end as white dwarfs. Most of their contribution to the galactic metal budget is wind, not detonation.',
        '<strong>s-process:</strong> Neutrons captured slowly let unstable nuclei beta-decay before the next capture, building elements such as strontium, barium, and lead.',
        '<strong>Dust factories:</strong> Cool giant winds condense carbon and silicate dust. Those grains later seed molecular clouds and become the solids of planets.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Core Collapse',
      phaseGroup: 'Catastrophe',
      title: 'Iron Core Collapse',
      layer: 'Electron Capture & Bounce',
      scale: 'Core ~Earth-sized, then ~20 km',
      rate: 'Collapse in a fraction of a second',
      flux: 'Most energy leaves as neutrinos',
      diagTitle: 'IRON CORE, ELECTRON CAPTURE & NEUTRINO BURST',
      diagScale: 'SCALE: 10³ km CORE → 20 km NEUTRON STAR',
      color: '#fb7185',
      hex: 0xfb7185,
      anchor: [4.15, 0.35, -0.35],
      camPos: [5.15, 1.45, 3.25],
      camTarget: [4.05, 0.25, -0.15],
      nextIds: [8],
      summary:
        'Once the iron core can no longer fuse, gravity wins in milliseconds. Electrons are crushed into protons, the core becomes nuclear-density matter, and a vast neutrino burst carries away almost all of the collapse energy.',
      details: [
        '<strong>Chandrasekhar limit:</strong> Electron degeneracy pressure supports the core only up to about 1.4 solar masses. Past that, collapse is inevitable.',
        '<strong>Neutronization:</strong> Electrons combine with protons: e⁻ + p → n + νₑ. The core stiffens only when neutrons themselves resist further compression.',
        '<strong>Bounce is not enough alone:</strong> The inner core rebounds, but the shock stalls. Neutrino heating and instabilities help revive it into a supernova.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Supernova',
      phaseGroup: 'Ejection',
      title: 'Supernova & r-Process Forge',
      layer: 'Explosive Nucleosynthesis',
      scale: 'Shock crosses the star in seconds',
      rate: 'Peak luminosity rivals a galaxy',
      flux: 'Gold, uranium, and fresh iron-group ejecta',
      diagTitle: 'SHOCK WAVE, r-PROCESS & EXPANDING EJECTA',
      diagScale: 'SCALE: STELLAR RADIUS → LIGHT-YEARS',
      color: '#f472b6',
      hex: 0xf472b6,
      anchor: [4.35, -0.85, 0.55],
      camPos: [5.35, 0.55, 3.65],
      camTarget: [4.15, -0.65, 0.35],
      nextIds: [9, 10],
      summary:
        'The revived shock tears the star apart. Explosive burning makes fresh iron, nickel, and silicon, while neutron-rich ejecta run the rapid neutron-capture process that forges gold, platinum, and uranium in seconds.',
      details: [
        '<strong>r-process:</strong> If neutrons arrive faster than nuclei can decay, matter races far from stability and later decays into the heaviest stable elements—including the gold in jewelry and electronics.',
        '<strong>Nickel lights the supernova:</strong> Radioactive ⁵⁶Ni decays to cobalt, then iron, powering the weeks-long glow we see from Earth.',
        '<strong>The remnant expands:</strong> Ejecta slam into surrounding gas, heating it and mixing newly forged metals into the interstellar medium.'
      ]
    },
    {
      id: 9,
      shortLabel: 'Remnant',
      phaseGroup: 'Leftover Core',
      title: 'White Dwarf, Neutron Star, or Black Hole',
      layer: 'Compact Objects',
      scale: 'White dwarf ~Earth; neutron star ~20 km',
      rate: 'Pulsars can spin hundreds of times/second',
      flux: 'Most original mass already returned to space',
      diagTitle: 'DEGENERACY, PULSAR BEAMS & EVENT HORIZONS',
      diagScale: 'SCALE: COMPACT REMNANT vs PARENT STAR',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [2.85, -1.55, 0.95],
      camPos: [3.95, -0.35, 3.85],
      camTarget: [2.75, -1.35, 0.65],
      nextIds: [10],
      summary:
        'The core that remains is a compact fossil: a white dwarf for Sun-like stars, a neutron star or black hole for massive ones. The rest of the star—the enriched gas—has already left to join the next cycle.',
      details: [
        '<strong>White dwarfs:</strong> Electron degeneracy holds a carbon-oxygen core. Over billions of years it cools, locking some metals out of the gas cycle unless a later explosion or merger frees them.',
        '<strong>Neutron stars:</strong> A city-sized ball of nuclear matter can spin as a pulsar, sweeping radio beams and seeding its neighborhood with high-energy particles.',
        '<strong>Black holes:</strong> If the remnant is too massive, collapse continues. Even then, the explosion or winds may already have returned most of the star’s metals to space.'
      ]
    },
    {
      id: 10,
      shortLabel: 'Enriched ISM',
      phaseGroup: 'Mixing',
      title: 'Enriched Interstellar Medium',
      layer: 'Galactic Chemical Evolution',
      scale: 'Bubbles tens to hundreds of light-years',
      rate: 'Mixing over 10⁶–10⁸ years',
      flux: 'Metallicity ratchets up each generation',
      diagTitle: 'SUPERBUBBLES, DUST & METAL MIXING',
      diagScale: 'SCALE: PARSECS OF SHOCKED GAS',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [0.85, -1.85, 0.15],
      camPos: [2.05, -0.55, 4.05],
      camTarget: [0.75, -1.55, 0.05],
      nextIds: [1, 11],
      summary:
        'Winds and supernova shocks sweep, heat, and mix newly made elements into surrounding gas. Over millions of years the metals cool, condense into dust, and join the next molecular cloud—slightly richer than the last generation.',
      details: [
        '<strong>Metallicity is a clock:</strong> Astronomers call every element heavier than helium a “metal.” Each stellar generation raises the metal fraction of the gas that follows.',
        '<strong>Dust is condensed metal:</strong> Silicon, carbon, oxygen, and iron lock into grains. Those grains are both the coolant of future clouds and the building blocks of rocky planets.',
        '<strong>The loop is galactic:</strong> Superbubbles and galactic fountains can loft enriched gas far from its parent stars before it cools and collapses again.'
      ]
    },
    {
      id: 11,
      shortLabel: 'Planets',
      phaseGroup: 'Next Generation',
      title: 'Next-Generation Stars, Disks & Planets',
      layer: 'Planet Formation',
      scale: 'Disks ~100 AU; planets 10³–10⁵ km',
      rate: 'Rocky planets assemble in ~10–100 Myr',
      flux: 'Refractory metals, ices, and organics',
      diagTitle: 'PEBBLE ACCRETION, PLANETESIMALS & WORLDS',
      diagScale: 'SCALE: μm DUST → km BODIES → PLANETS',
      color: '#34d399',
      hex: 0x34d399,
      anchor: [-1.55, -1.55, -0.55],
      camPos: [-0.15, -0.25, 3.85],
      camTarget: [-1.45, -1.25, -0.35],
      nextIds: [12, 4],
      summary:
        'A new star ignites in enriched gas. Around it, dust settles, pebbles drift, and planetesimals collide into planets. Rock, metal cores, oceans, and atmospheres are assembled from atoms that earlier stars made.',
      details: [
        '<strong>Second-generation stars:</strong> The Sun is not a first-generation star. Its spectrum already shows metals, proving it formed from gas polluted by earlier stellar deaths.',
        '<strong>From dust to worlds:</strong> Micron grains grow to pebbles, then kilometer planetesimals, then embryos. Iron sinks to cores; silicates form mantles; ices and organics arrive later.',
        '<strong>The star still leads:</strong> The new star will itself fuse, shed, or explode, continuing the same recycling loop on a longer clock.'
      ]
    },
    {
      id: 12,
      shortLabel: 'People',
      phaseGroup: 'Living Matter',
      title: 'People Made of Stardust',
      layer: 'Biological Chemistry',
      scale: 'Human body ~10²⁸ atoms',
      rate: 'Atoms cycle through life and geology',
      flux: 'O, C, H, N, Ca, P, Fe — almost all stellar',
      diagTitle: 'STELLAR ATOMS IN BLOOD, BONE & BREATH',
      diagScale: 'SCALE: HEMOGLOBIN Fe / BONE Ca / DNA C',
      color: '#f9a8d4',
      hex: 0xf9a8d4,
      anchor: [-3.55, -1.05, 0.65],
      camPos: [-2.15, 0.25, 3.75],
      camTarget: [-3.35, -0.75, 0.45],
      nextIds: [1, 10],
      summary:
        'The oxygen you breathe, the carbon in your cells, the calcium in bone, and the iron in blood were forged in stars. Living bodies borrow those atoms for a while; geology, death, and planetary cycling eventually return them to the wider loop.',
      details: [
        '<strong>Carl Sagan’s line is chemistry:</strong> Hydrogen is mostly Big Bang. Carbon, nitrogen, oxygen, and heavier elements in people were fused or captured in stars and delivered by the enriched cloud that formed the Solar System.',
        '<strong>Iron in blood is supernova iron:</strong> Hemoglobin’s iron traces back to massive-star burning and explosions. Calcium in bone is a product of stellar fusion as well.',
        '<strong>The loop does not end in a body:</strong> Atoms leave through breath, waste, decay, weathering, and volcanism. On cosmic timescales they rejoin dust, rock, oceans, and eventually the interstellar medium.'
      ]
    }
  ];

  const PATHWAYS = [
    { from: 1, to: 2, main: true },
    { from: 2, to: 3, main: true },
    { from: 3, to: 4, main: true },
    { from: 4, to: 5, main: false },
    { from: 4, to: 6, main: true },
    { from: 5, to: 7, main: true },
    { from: 6, to: 9, main: false },
    { from: 6, to: 10, main: true },
    { from: 7, to: 8, main: true },
    { from: 8, to: 9, main: false },
    { from: 8, to: 10, main: true },
    { from: 9, to: 10, main: true },
    { from: 10, to: 1, main: true },
    { from: 10, to: 11, main: true },
    { from: 3, to: 11, main: false },
    { from: 11, to: 12, main: true },
    { from: 11, to: 4, main: false },
    { from: 12, to: 10, main: true },
    { from: 12, to: 1, main: false }
  ];

  return { STEPS, PATHWAYS };
})();
