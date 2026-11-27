/* Astronomical Database for Reality Loops: Sun, 8 Planets, and all 164 IAU-Named Moons */
(function (global) {
  'use strict';

  const SUN = {
    id: 'sun',
    name: 'Sun',
    radiusKm: 696340,
    galacticSpeedKms: 230,
    galacticSpeedKmh: 828000,
    cmbSpeedKms: 600,
    galacticYearMyr: 230,
    eclipticToGalacticTiltDeg: 60.2,
    rotationPeriodDays: 25.05,
    accent: '#fbbf24',
    hex: 0xfbbf24
  };

  const PLANET_ORDER = [
    'mercury', 'venus', 'earth', 'mars',
    'jupiter', 'saturn', 'uranus', 'neptune'
  ];

  // Spin convention:
  //   tiltGroup.rotation.z = -degToRad(visualTiltDeg)
  //   spinGroup.rotation.y += spinDir * (2π / rotationPeriodHours) * simHours
  //   When spinDir = +1, rotating around local +Y spins counter-clockwise viewed from north pole (prograde).
  //   When spinDir = -1, retrograde rotation (Venus).
  //   Uranus has visualTiltDeg = 97.77 with spinDir = +1, so its north pole points below the ecliptic and it rolls sideways.
  const PLANETS = [
    {
      id: 'mercury',
      name: 'Mercury',
      order: 1,
      type: 'Terrestrial Planet',
      radiusKm: 2439.7,
      flattening: 0.0009,
      distanceAU: 0.387,
      orbitalPeriodDays: 87.969,
      orbitalSpeedKms: 47.36,
      orbitalInclinationDeg: 7.0,
      orbitalEccentricity: 0.2056,
      axialTiltDeg: 0.034,
      visualTiltDeg: 0.034,
      spinDir: 1,
      rotationPeriodHours: 1407.6,
      solarDayHours: 4222.6,
      defaultSimHoursPerSec: 264.6,
      gravityMs2: 3.7,
      meanTempK: 440,
      atmosphereComp: 'Trace exosphere (O₂, Na, H₂, He)',
      atmosphere: null,
      rings: null,
      cloudDriftFactor: 1.0,
      accent: '#94a3b8',
      hex: 0x94a3b8,
      surfaceEffectsDesc: 'Mercury rotates extraordinarily slowly—58.65 Earth days per sidereal spin—locked in a 3:2 spin-orbit resonance. Sunlight crawls across ancient silicate craters, the 1,550 km Caloris Basin, and kilometers-high cooling lobate scarps.',
      summary: 'The smallest and innermost planet races around the Sun in just 88 days while rotating slowly in a 3:2 tidal resonance. Without a thick atmosphere, its razor-sharp day-night terminator plunges temperatures from 430 °C to −180 °C.',
      facts: [
        '<strong>3:2 Spin-Orbit Resonance:</strong> Mercury spins three times on its axis for every two orbits around the Sun, making one solar day last two full Mercurian years (176 Earth days).',
        '<strong>Colossal Iron Core:</strong> Its metallic core spans ~85% of the planet’s radius; as it cooled and shrank, the crust buckled into cliff-like lobate scarps.',
        '<strong>Zero Natural Satellites:</strong> Intense solar gravity and tides prevent stable long-term moon orbits around Mercury.'
      ]
    },
    {
      id: 'venus',
      name: 'Venus',
      order: 2,
      type: 'Terrestrial Planet',
      radiusKm: 6051.8,
      flattening: 0.0,
      distanceAU: 0.723,
      orbitalPeriodDays: 224.701,
      orbitalSpeedKms: 35.02,
      orbitalInclinationDeg: 3.39,
      orbitalEccentricity: 0.0067,
      axialTiltDeg: 177.36,
      visualTiltDeg: 2.64,
      spinDir: -1,
      rotationPeriodHours: 5832.5,
      cloudRotationHours: 96.0,
      cloudSpinDir: -1,
      solarDayHours: 2802.0,
      defaultSimHoursPerSec: 18.05,
      gravityMs2: 8.87,
      meanTempK: 737,
      atmosphereComp: '96.5% CO₂, 3.5% N₂, H₂SO₄ clouds',
      atmosphere: { color: 0xfde68a, rimColor: 0xfbbf24, intensity: 0.85, scale: 1.045 },
      rings: null,
      accent: '#f59e0b',
      hex: 0xf59e0b,
      surfaceEffectsDesc: 'While Venus’s rocky crust turns backward once every 243 Earth days, its upper sulfuric-acid cloud deck whips westward around the planet in just 4 days—a fierce atmospheric super-rotation sculpted into Y-shaped chevrons.',
      summary: 'Earth’s sister in size is wrapped in a crushing 92-bar carbon dioxide greenhouse and opaque sulfuric-acid clouds. Venus spins backwards (retrograde) slower than it orbits the Sun, yet its upper atmosphere races 60× faster than the ground.',
      facts: [
        '<strong>Retrograde Spin:</strong> Unlike almost every other planet, Venus turns clockwise when viewed from above Earth’s north pole, so the Sun rises in the west and sets in the east.',
        '<strong>4-Day Super-Rotation:</strong> Hurricane-force 360 km/h upper-level winds circle Venus in ~96 hours, creating the iconic dark UV V-chevron waves.',
        '<strong>Zero Natural Satellites:</strong> Like Mercury, Venus orbits too close to the Sun with too slow a spin to retain a moon.'
      ]
    },
    {
      id: 'earth',
      name: 'Earth',
      order: 3,
      type: 'Terrestrial Ocean World',
      radiusKm: 6371.0,
      flattening: 0.00335,
      distanceAU: 1.000,
      orbitalPeriodDays: 365.256,
      orbitalSpeedKms: 29.78,
      orbitalInclinationDeg: 0.0,
      orbitalEccentricity: 0.0167,
      axialTiltDeg: 23.44,
      visualTiltDeg: 23.44,
      spinDir: 1,
      rotationPeriodHours: 23.9345,
      solarDayHours: 24.0,
      defaultSimHoursPerSec: 4.5,
      gravityMs2: 9.807,
      meanTempK: 288,
      atmosphereComp: '78% N₂, 21% O₂, 1% Ar + H₂O',
      atmosphere: { color: 0x38bdf8, rimColor: 0x60a5fa, intensity: 1.0, scale: 1.032 },
      rings: null,
      cloudDriftFactor: 1.07,
      accent: '#38bdf8',
      hex: 0x38bdf8,
      surfaceEffectsDesc: 'Spinning once every 23h 56m around a 23.44° tilted axis, Earth sweeps continents and specular oceans across a golden sunset terminator into nightside city lights while Coriolis forces curl cloud cyclones eastward.',
      summary: 'Our ocean-covered world rotates at 1,674 km/h at the equator while its unusually large Moon stabilizes its 23.44° axial tilt—driving seasons, ocean tides, atmospheric jet streams, and Rayleigh-scattered blue skies.',
      facts: [
        '<strong>Tidal Braking & Moon Stabilization:</strong> Earth’s rotation has gradually slowed over billions of years due to lunar tidal friction while pushing the Moon outward 3.8 cm/year.',
        '<strong>Specular Ocean Glint & City Lights:</strong> Liquid water reflects sunlight crisply along the subsolar angle, while human civilization illuminates the night hemisphere.',
        '<strong>Single Giant Satellite:</strong> Earth’s Moon is 27% of Earth’s radius—by far the largest moon-to-planet ratio among all eight planets.'
      ]
    },
    {
      id: 'mars',
      name: 'Mars',
      order: 4,
      type: 'Terrestrial Desert Planet',
      radiusKm: 3389.5,
      flattening: 0.00589,
      distanceAU: 1.524,
      orbitalPeriodDays: 686.98,
      orbitalSpeedKms: 24.07,
      orbitalInclinationDeg: 1.85,
      orbitalEccentricity: 0.0934,
      axialTiltDeg: 25.19,
      visualTiltDeg: 25.19,
      spinDir: 1,
      rotationPeriodHours: 24.6229,
      solarDayHours: 24.6597,
      defaultSimHoursPerSec: 4.63,
      gravityMs2: 3.721,
      meanTempK: 210,
      atmosphereComp: '95.3% CO₂, 2.6% N₂, 1.9% Ar',
      atmosphere: { color: 0xfb923c, rimColor: 0xfda4af, intensity: 0.45, scale: 1.024 },
      rings: null,
      cloudDriftFactor: 1.12,
      accent: '#ef4444',
      hex: 0xef4444,
      surfaceEffectsDesc: 'With a 24h 37m rotation nearly identical to Earth’s, Mars sweeps Olympus Mons, the 4,000 km Valles Marineris canyon, dark basaltic plains, and spiral polar ice caps beneath thin tenuous water-ice cirrus clouds.',
      summary: 'A cold iron-oxide desert with Earth-like seasons and day length. Its two captured-asteroid-like moons orbit so differently that inner Phobos rises in the west and sets in the east—lapping Mars’s own rotation over three times every Martian day.',
      facts: [
        '<strong>Phobos Outruns Mars’s Spin:</strong> Orbiting in just 7h 39m while Mars takes 24h 37m to turn, Phobos overtakes Mars from west to east.',
        '<strong>Extreme Topography:</strong> Mars hosts both the solar system’s tallest volcano (Olympus Mons, 21.9 km) and deepest canyon system (Valles Marineris).',
        '<strong>Thin Dusty Limb:</strong> Suspended iron-oxide dust scatters warm butterscotch light along the sunlit limb and cool blue twilights at sunset.'
      ]
    },
    {
      id: 'jupiter',
      name: 'Jupiter',
      order: 5,
      type: 'Gas Giant',
      radiusKm: 69911,
      flattening: 0.06487,
      distanceAU: 5.204,
      orbitalPeriodDays: 4332.59,
      orbitalSpeedKms: 13.07,
      orbitalInclinationDeg: 1.31,
      orbitalEccentricity: 0.0489,
      axialTiltDeg: 3.13,
      visualTiltDeg: 3.13,
      spinDir: 1,
      rotationPeriodHours: 9.9250,
      defaultSimHoursPerSec: 1.866,
      gravityMs2: 24.79,
      meanTempK: 165,
      atmosphereComp: '89.8% H₂, 10.2% He, NH₃ clouds',
      atmosphere: { color: 0xfed7aa, rimColor: 0x93c5fd, intensity: 0.35, scale: 1.02 },
      rings: { innerR: 1.40, outerR: 2.12, opacity: 0.16 },
      cloudDriftFactor: 1.03,
      accent: '#fb923c',
      hex: 0xfb923c,
      surfaceEffectsDesc: 'Jupiter whips around its nearly upright axis in under 10 hours! Extreme Coriolis shear stretches ammonia clouds into alternating creamy zones and dark belts, visibly flattening its poles by 6.5% while spinning the Great Red Spot.',
      summary: 'The largest planet and fastest rotator in our solar system completes a full turn in just 9h 55m. Centrifugal force bulges its equator by over 4,600 km while driving alternating jet streams, the Earth-sized Great Red Spot, and 95 known moons.',
      facts: [
        '<strong>Fastest Planetary Spin:</strong> Equatorial cloud tops race at 45,300 km/h, giving Jupiter an unmistakable oblate spheroid profile (flattening 0.0649).',
        '<strong>Great Red Spot:</strong> An anticyclonic high-pressure storm larger than Earth that has raged at ~22°S for over three centuries.',
        '<strong>Laplace Resonance:</strong> Inner moons Io, Europa, and Ganymede are locked in a 4:2:1 orbital cadence that tidally heats Io’s volcanoes and Europa’s subsurface ocean.'
      ]
    },
    {
      id: 'saturn',
      name: 'Saturn',
      order: 6,
      type: 'Ringed Gas Giant',
      radiusKm: 58232,
      flattening: 0.09796,
      distanceAU: 9.582,
      orbitalPeriodDays: 10759.22,
      orbitalSpeedKms: 9.68,
      orbitalInclinationDeg: 2.49,
      orbitalEccentricity: 0.0565,
      axialTiltDeg: 26.73,
      visualTiltDeg: 26.73,
      spinDir: 1,
      rotationPeriodHours: 10.656,
      defaultSimHoursPerSec: 2.003,
      gravityMs2: 10.44,
      meanTempK: 134,
      atmosphereComp: '96.3% H₂, 3.25% He, NH₃/PH₃ haze',
      atmosphere: { color: 0xfef08a, rimColor: 0xfde047, intensity: 0.32, scale: 1.022 },
      rings: { innerR: 1.24, outerR: 2.33, opacity: 0.96 },
      cloudDriftFactor: 1.035,
      accent: '#eab308',
      hex: 0xeab308,
      surfaceEffectsDesc: 'Turning every 10h 39m, Saturn’s low density produces a dramatic 9.8% polar flattening. A permanent six-sided jet stream wave—the North Polar Hexagon—rotates at the pole while the rings cast crisp shadows across golden cloud bands.',
      summary: 'Adorned by an expansive system of crystalline water-ice rings spanning 282,000 km across yet averaging only 10 meters thick, Saturn is the most oblate planet in the solar system and hosts the largest collection of moons.',
      facts: [
        '<strong>Most Oblate Planet:</strong> Saturn’s equatorial diameter exceeds its polar diameter by nearly 10% (~11,400 km difference).',
        '<strong>North Polar Hexagon:</strong> A 30,000 km wide standing Rossby wave at 78°N encircles a fierce polar vortex.',
        '<strong>Mutual Ring Shadows:</strong> Saturn casts a dark elliptical shadow across the back of its rings, while the rings cast razor-sharp striped shadows onto Saturn’s rotating cloud tops.'
      ]
    },
    {
      id: 'uranus',
      name: 'Uranus',
      order: 7,
      type: 'Ice Giant',
      radiusKm: 25362,
      flattening: 0.0229,
      distanceAU: 19.191,
      orbitalPeriodDays: 30688.5,
      orbitalSpeedKms: 6.80,
      orbitalInclinationDeg: 0.77,
      orbitalEccentricity: 0.0472,
      axialTiltDeg: 97.77,
      visualTiltDeg: 97.77,
      spinDir: 1,
      rotationPeriodHours: 17.24,
      defaultSimHoursPerSec: 3.241,
      gravityMs2: 8.69,
      meanTempK: 76,
      atmosphereComp: '82.5% H₂, 15.2% He, 2.3% CH₄',
      atmosphere: { color: 0x67e8f9, rimColor: 0xa5f3fc, intensity: 0.55, scale: 1.028 },
      rings: { innerR: 1.56, outerR: 2.02, opacity: 0.65 },
      cloudDriftFactor: 1.05,
      accent: '#22d3ee',
      hex: 0x22d3ee,
      surfaceEffectsDesc: 'Tipped 97.77° onto its side, Uranus rolls horizontally around its orbit rather than spinning upright. Methane absorbs red light to paint its hazy atmosphere pale cyan while its vertical dark rings and major moons wheel like a bullseye.',
      summary: 'Knocked sideways likely by a protoplanetary impact early in solar system history, Uranus spins on its side every 17h 14m. Its 13 dark narrow rings and 28 moons orbit in the planet’s vertical equatorial plane.',
      facts: [
        '<strong>97.77° Sideways Axial Tilt:</strong> Each pole endures 42 continuous Earth years of sunlight followed by 42 years of winter darkness.',
        '<strong>Bullseye Moon System:</strong> Uranus’s regular moons—Miranda, Ariel, Umbriel, Titania, and Oberon—orbit vertically alongside its 13 dark rings.',
        '<strong>Coldest Planetary Atmosphere:</strong> Despite receiving more sunlight than Neptune, Uranus radiates almost no excess internal heat, dropping to 49 K (−224 °C).'
      ]
    },
    {
      id: 'neptune',
      name: 'Neptune',
      order: 8,
      type: 'Ice Giant',
      radiusKm: 24622,
      flattening: 0.0171,
      distanceAU: 30.07,
      orbitalPeriodDays: 60195.0,
      orbitalSpeedKms: 5.43,
      orbitalInclinationDeg: 1.77,
      orbitalEccentricity: 0.0086,
      axialTiltDeg: 28.32,
      visualTiltDeg: 28.32,
      spinDir: 1,
      rotationPeriodHours: 16.11,
      defaultSimHoursPerSec: 3.028,
      gravityMs2: 11.15,
      meanTempK: 72,
      atmosphereComp: '80% H₂, 19% He, 1.5% CH₄',
      atmosphere: { color: 0x3b82f6, rimColor: 0x60a5fa, intensity: 0.68, scale: 1.03 },
      rings: { innerR: 1.69, outerR: 2.54, opacity: 0.24 },
      cloudDriftFactor: 1.16,
      accent: '#6366f1',
      hex: 0x6366f1,
      surfaceEffectsDesc: 'Powered by strong internal heat, Neptune spins every 16h 07m while supersonic 2,100 km/h winds whip bright white methane-ice cirrus streaks rapidly ahead of its deep cobalt atmosphere and dark storm ovals.',
      summary: 'The outermost major planet is whipped by the fastest sustained winds in the solar system. Its largest moon, Triton, orbits backwards (retrograde) in an inclined plane—evidence that Triton is a captured Kuiper Belt world.',
      facts: [
        '<strong>Supersonic Winds:</strong> Equatorial methane cirrus clouds race westward/eastward at up to 2,100 km/h, faster than the speed of sound in Neptune’s air.',
        '<strong>Captured Retrograde Triton:</strong> Triton circles Neptune opposite to the planet’s spin and is slowly spiraling inward toward eventual tidal disruption.',
        '<strong>Clumpy Ring Arcs:</strong> Faint dusty rings include bright arcs (Liberté, Égalité, Fraternité, Courage) herded by the inner moon Galatea.'
      ]
    }
  ];

  // Helper to build a moon record cleanly
  function m(planetId, name, radiusKm, semiMajorAxisKm, orbitalPeriodDays, inclinationDeg, eccentricity, discoveryYear, group, surfaceType, opts) {
    const o = opts || {};
    const id = (o.id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    const isRetrograde = orbitalPeriodDays < 0;
    let rotation = o.rotation;
    if (!rotation) {
      if (o.sync !== false && (Math.abs(orbitalPeriodDays) < 80 || o.forceSync)) {
        rotation = {
          type: 'synchronous',
          periodHours: Math.abs(orbitalPeriodDays) * 24,
          direction: isRetrograde ? -1 : 1,
          axialTiltDeg: o.axialTiltDeg != null ? o.axialTiltDeg : 0.0,
          librationDeg: o.librationDeg || 0,
          label: `Synchronous (tidally locked, ${Math.abs(orbitalPeriodDays).toFixed(2)} d)`
        };
      } else {
        rotation = {
          type: 'unmeasured',
          periodHours: null,
          direction: isRetrograde ? -1 : 1,
          axialTiltDeg: 15,
          librationDeg: 0,
          label: 'Unmeasured (estimated slow irregular tumble)'
        };
      }
    }

    const albedo = o.albedo != null ? o.albedo : (
      surfaceType === 'icy_regular_small' || surfaceType === 'bright_icy_trojan' ? 0.55 :
      surfaceType === 'dark_reddish_irregular' ? 0.05 :
      surfaceType === 'dark_carbonaceous_irregular' ? 0.04 : 0.12
    );

    const shape = o.shape || (radiusKm < 190 ? [1.18, 0.92, 0.84] : 'sphere');
    const summary = o.summary || (
      `${name} is a ${isRetrograde ? 'retrograde ' : 'prograde '}moon of ${capitalize(planetId)} discovered in ${discoveryYear} within the ${group} dynamical family. ` +
      (radiusKm < 30
        ? `At roughly ${(radiusKm * 2).toFixed(1)} km across, it is too small for gravity to pull it into a sphere and is modeled photometrically as an irregular ${group.toLowerCase()} body.`
        : `Measuring ~${(radiusKm * 2).toFixed(0)} km across, it orbits at ${semiMajorAxisKm.toLocaleString()} km from ${capitalize(planetId)}.`)
    );

    const features = o.features || [
      `<strong>Dynamical Family:</strong> Member of the ${group}, orbiting ${isRetrograde ? 'opposite to (retrograde)' : 'in the same direction as (prograde)'} ${capitalize(planetId)}’s spin.`,
      `<strong>Orbital Profile:</strong> Semi-major axis ${semiMajorAxisKm.toLocaleString()} km, inclination ${inclinationDeg.toFixed(1)}°, eccentricity ${eccentricity.toFixed(3)}.`,
      `<strong>Surface Classification:</strong> ${describeSurfaceType(surfaceType)} (geometric albedo ~${albedo.toFixed(2)}).`
    ];

    return {
      id,
      name,
      planetId,
      radiusKm,
      semiMajorAxisKm,
      orbitalPeriodDays,
      inclinationDeg,
      eccentricity,
      albedo,
      discoveryYear,
      group,
      surfaceType,
      shape,
      landmark: o.landmark || null,
      atmosphere: o.atmosphere || null,
      emissiveHotspots: !!o.emissiveHotspots,
      plumes: !!o.plumes,
      showcaseOrbit: !!o.showcaseOrbit,
      isMajor: !!(o.isMajor || o.showcaseOrbit),
      rotation,
      summary,
      features
    };
  }

  function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function describeSurfaceType(st) {
    const map = {
      luna: 'Anorthositic highlands & dark basaltic maria',
      phobos: 'Carbonaceous chondrite regolith & tidal stress grooves',
      deimos: 'Smooth dust-blanketed carbonaceous regolith',
      io: 'Active silicate crust coated in molten sulfur & SO₂ frost',
      europa: 'Smooth water-ice shell fractured by reddish salt lineae',
      ganymede: 'Dual ancient dark silicate regions & younger grooved ice',
      callisto: 'Ancient heavily cratered dark rock-ice crust',
      amalthea: 'Deep red sulfur-stained porous ice-rock aggregate',
      mimas: 'Water-ice crust dominated by the giant Herschel impact basin',
      enceladus: 'Fresh snow-white reflective water ice & active south-polar plumes',
      tethys: 'Nearly pure water-ice with Odysseus basin & Ithaca Chasma',
      dione: 'Dense water-ice crust scarred by bright tectonic ice cliffs',
      rhea: 'Bright cratered water-ice with wispy tectonic fractures',
      titan: 'Dense nitrogen-methane atmosphere & hydrocarbon lakes beneath orange haze',
      hyperion: 'Low-density porous sponge-like water-ice rubble pile',
      iapetus: 'Extreme dark carbonaceous leading hemisphere vs. bright icy trailing side',
      phoebe: 'Dark captured Kuiper Belt silicate-ice world',
      miranda: 'Patchwork chevron coronae & giant tectonic scarps',
      ariel: 'Bright water-ice crust cut by deep graben canyons',
      umbriel: 'Dark carbon-rich icy surface with bright Wunda crater ring',
      titania: 'Fault-scarred rock-ice crust with Messina Chasmata',
      oberon: 'Ancient cratered ice-rock with dark carbonaceous crater floors',
      proteus: 'Polyhedral charcoal-dark icy body with Pharos crater',
      triton: 'Cryovolcanic nitrogen/water-ice cantaloupe terrain & active geysers',
      nereid: 'Grey water-ice & dark silicate irregular world',
      dark_reddish_irregular: 'Captured red-sloped primitive rock & organic tholins',
      dark_carbonaceous_irregular: 'Low-albedo carbonaceous chondrite & silicate rubble',
      grey_silicate_irregular: 'Cratered neutral-grey silicate and water-ice body',
      icy_regular_small: 'Ring-sculpted porous water-ice moonlet',
      bright_icy_trojan: 'Smooth bright icy co-orbital moonlet'
    };
    return map[st] || 'Cratered silicate and water-ice surface';
  }

  // =========================================================================
  // ALL 164 OFFICIALLY IAU-NAMED PLANETARY MOONS
  // Counts: Earth (1), Mars (2), Jupiter (57), Saturn (63), Uranus (27), Neptune (14)
  // =========================================================================
  const MOONS = [
    // --- EARTH (1) ---
    m('earth', 'Moon', 1737.4, 384400, 27.3217, 5.145, 0.0549, 'Prehistoric', 'Regular Synchronous', 'luna', {
      id: 'moon',
      shape: 'sphere',
      albedo: 0.136,
      showcaseOrbit: true,
      isMajor: true,
      rotation: {
        type: 'synchronous',
        periodHours: 655.72,
        direction: 1,
        axialTiltDeg: 6.68,
        librationDeg: 6.2,
        label: 'Synchronous (27.32 d + 6.7° tilt & libration)'
      },
      summary: 'Earth’s sole natural satellite is unusually huge—over a quarter of Earth’s diameter. Tidally locked in a 27.32-day synchronous spin, it always turns its dark basaltic Maria ("seas") toward Earth while nodding gently via optical libration.',
      features: [
        '<strong>Volcanic Lunar Maria:</strong> Dark solidified basalt lava plains (Imbrium, Serenitatis, Tranquillitatis) fill ancient impact basins on the Earth-facing near side.',
        '<strong>Bright Ray Craters:</strong> Young impacts like Tycho and Copernicus splash bright pulverized anorthosite rays thousands of kilometers across the crust.',
        '<strong>Synchronous Libration:</strong> Due to orbital eccentricity and a 6.68° obliquity, the Moon rocks subtly in longitude and latitude, revealing 59% of its surface over time.'
      ]
    }),

    // --- MARS (2) ---
    m('mars', 'Phobos', 11.27, 9376, 0.3189, 1.093, 0.0151, 1877, 'Inner Martian', 'phobos', {
      shape: [1.19, 1.0, 0.83],
      landmark: 'stickney',
      albedo: 0.071,
      showcaseOrbit: true,
      isMajor: true,
      rotation: {
        type: 'synchronous',
        periodHours: 7.65,
        direction: 1,
        axialTiltDeg: 0.0,
        librationDeg: 1.1,
        label: 'Synchronous (7.65 h — laps Mars’s spin)'
      },
      summary: 'Mars’s larger inner moon skims just 6,000 km above the Martian cloud tops, orbiting in 7 hours 39 minutes—faster than Mars itself rotates. Tidally locked, it is scarred by the 9 km Stickney Crater and parallel tidal stress grooves.',
      features: [
        '<strong>Stickney Crater:</strong> A massive impact scar nearly half the width of Phobos itself, nearly shattering the small rubble-pile moon.',
        '<strong>Parallel Regolith Grooves:</strong> Long linear striations radiating from Stickney and carved by rolling boulders or tidal stretching.',
        '<strong>Doomed Orbit:</strong> Tidal drag pulls Phobos closer to Mars by ~1.8 meters every century; in 30–50 million years it will break into a planetary ring.'
      ]
    }),
    m('mars', 'Deimos', 6.2, 23463, 1.2624, 0.93, 0.00033, 1877, 'Outer Martian', 'deimos', {
      shape: [1.22, 0.98, 0.85],
      albedo: 0.068,
      showcaseOrbit: true,
      isMajor: true,
      rotation: {
        type: 'synchronous',
        periodHours: 30.30,
        direction: 1,
        axialTiltDeg: 0.9,
        label: 'Synchronous (30.3 h)'
      },
      summary: 'The smaller outer moon of Mars orbits in 30.3 hours, appearing smooth and subdued because fine regolith dust has settled over its low-gravity craters.',
      features: [
        '<strong>Dust-Blanketed Surface:</strong> Weak surface gravity (0.003 m/s²) retains thick blankets of fine ejected dust that fill craters like Swift and Voltaire.',
        '<strong>Almost Circular Orbit:</strong> Its eccentricity of just 0.00033 makes Deimos’s orbit one of the most circular in the solar system.'
      ]
    }),

    // --- JUPITER (57) ---
    m('jupiter', 'Adrastea', 8.2, 129000, 0.2983, 0.03, 0.0015, 1979, 'Amalthea Group', 'dark_reddish_irregular', { shape: [1.22, 0.98, 0.84], showcaseOrbit: true }),
    m('jupiter', 'Aitne', 1.5, 23229000, -730.18, 165.1, 0.264, 2001, 'Carme Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Amalthea', 83.5, 181366, 0.4982, 0.374, 0.0032, 1892, 'Amalthea Group', 'amalthea', {
      shape: [1.50, 0.88, 0.77],
      albedo: 0.09,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 11.96, direction: 1, axialTiltDeg: 0.4, label: 'Synchronous (11.96 h)' },
      summary: 'The reddest object in the solar system—likely stained by sulfur blasted off nearby Io—Amalthea is a potato-shaped porous rubble pile orbiting inside Jupiter’s faint Gossamer Ring.',
      features: [
        '<strong>Io Sulfur Staining:</strong> Deep brick-red surface dusted by volcanic sulfur ions from Io, punctuated by bright green-white streaks on crater rims like Pan and Gaea.',
        '<strong>Porous Rubble Pile:</strong> Density of just 0.86 g/cm³ means Amalthea is mostly ice and hollow fractures rather than solid rock.'
      ]
    }),
    m('jupiter', 'Ananke', 14.0, 21276000, -629.77, 148.9, 0.244, 1951, 'Ananke Group', 'dark_carbonaceous_irregular', { shape: [1.14, 0.96, 0.88], rotation: { type: 'measured', periodHours: 8.31, direction: -1, axialTiltDeg: 20, label: 'Retrograde spin (~8.3 h)' } }),
    m('jupiter', 'Aoede', 2.0, 23980000, -761.50, 158.3, 0.432, 2003, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Arche', 1.5, 23355000, -731.95, 165.0, 0.259, 2002, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Autonoe', 2.0, 24046000, -760.95, 152.4, 0.317, 2001, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Callirrhoe', 4.5, 24103000, -758.77, 147.2, 0.283, 1999, 'Pasiphae Group', 'dark_reddish_irregular'),
    m('jupiter', 'Callisto', 2410.3, 1882709, 16.689, 0.192, 0.0074, 1610, 'Galilean', 'callisto', {
      shape: 'sphere',
      albedo: 0.22,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 400.54, direction: 1, axialTiltDeg: 0.2, label: 'Synchronous (16.69 d)' },
      summary: 'The outermost Galilean moon—nearly the size of Mercury—preserves the oldest, most heavily cratered surface in the solar system, studded with dazzling white ice rims and the vast 3,800 km Valhalla multi-ring impact basin.',
      features: [
        '<strong>Valhalla Multi-Ring Basin:</strong> Concentric shockwave rings spanning 3,800 km formed when a giant impactor struck Callisto’s ancient ice-rock crust.',
        '<strong>Bright Ice-Rimmed Craters:</strong> Impacts excavate clean subsurface water ice that stands out brightly against Callisto’s dark carbon-dust mantle.',
        '<strong>No Tidal Resonance:</strong> Unlike Io, Europa, and Ganymede, Callisto never joined the Laplace resonance and remained largely undifferentiated.'
      ]
    }),
    m('jupiter', 'Carme', 23.0, 23404000, -734.17, 164.9, 0.253, 1938, 'Carme Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 10.4, direction: -1, axialTiltDeg: 18, label: 'Retrograde spin (~10.4 h)' } }),
    m('jupiter', 'Carpo', 1.5, 17058000, 456.30, 51.4, 0.430, 2003, 'Carpo Group', 'grey_silicate_irregular'),
    m('jupiter', 'Chaldene', 1.9, 23100000, -723.71, 165.2, 0.251, 2000, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Cyllene', 1.0, 23809000, -751.96, 150.1, 0.412, 2003, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Dia', 2.0, 12570000, 287.93, 28.2, 0.248, 2000, 'Himalia Group', 'grey_silicate_irregular'),
    m('jupiter', 'Eirene', 2.0, 23732000, -743.88, 162.7, 0.307, 2003, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Elara', 40.0, 11741000, 259.64, 26.6, 0.217, 1905, 'Himalia Group', 'grey_silicate_irregular', {
      shape: [1.16, 0.98, 0.88],
      rotation: { type: 'measured', periodHours: 12.0, direction: 1, axialTiltDeg: 14, label: 'Non-synchronous prograde (12.0 h)' }
    }),
    m('jupiter', 'Erinome', 1.6, 23196000, -728.46, 164.9, 0.266, 2000, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Ersa', 1.5, 11483000, 252.00, 30.6, 0.094, 2018, 'Himalia Group', 'grey_silicate_irregular'),
    m('jupiter', 'Euanthe', 1.5, 20797000, -620.49, 148.9, 0.232, 2001, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Eukelade', 2.0, 23328000, -730.47, 165.5, 0.272, 2003, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Eupheme', 1.0, 21200000, -627.80, 148.0, 0.241, 2003, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Euporie', 1.0, 19304000, -550.74, 145.8, 0.143, 2001, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Europa', 1560.8, 671034, 3.5512, 0.470, 0.0094, 1610, 'Galilean', 'europa', {
      shape: 'sphere',
      albedo: 0.67,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 85.23, direction: 1, axialTiltDeg: 0.1, label: 'Synchronous (3.55 d)' },
      summary: 'Slightly smaller than Earth’s Moon, Europa hides a global salty liquid ocean beneath a gleaming, crack-laced water-ice shell—making it one of the top candidates for extraterrestrial life in our solar system.',
      features: [
        '<strong>Reddish Tectonic Lineae:</strong> Double ridges and fractures crisscross the young ice crust where tidal flexing cracks the shell and stains it with hydrated salts.',
        '<strong>Chaos Terrain:</strong> Regions like Conamara Chaos show fractured icebergs that broke apart, drifted in slush, and refroze.',
        '<strong>Subsurface Global Ocean:</strong> Up to 100 km deep beneath a 15–25 km ice crust, warmed continuously by Jovian tidal flexing.'
      ]
    }),
    m('jupiter', 'Eurydome', 1.5, 22865000, -717.33, 150.3, 0.276, 2001, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Ganymede', 2634.1, 1070412, 7.1546, 0.20, 0.0013, 1610, 'Galilean', 'ganymede', {
      shape: 'sphere',
      albedo: 0.43,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 171.71, direction: 1, axialTiltDeg: 0.2, label: 'Synchronous (7.15 d)' },
      summary: 'The largest moon in the entire solar system—bigger than Mercury and Pluto—Ganymede is the only moon known to generate its own intrinsic magnetic field. Its face splits between dark ancient Galileo Regio and bright grooved icy sulci.',
      features: [
        '<strong>Two-Tone Geology:</strong> Ancient dark silicate-rich terrains (Galileo Regio) contrast starkly with younger, tectonically grooved bright icy bands.',
        '<strong>Intrinsic Magnetosphere:</strong> Driven by convection inside a molten iron-sulfide core, generating auroral ovals at Ganymede’s poles.',
        '<strong>Layered Interior:</strong> Houses a vast subterranean saltwater ocean sandwiched between high-pressure ice layers.'
      ]
    }),
    m('jupiter', 'Harpalyke', 2.2, 20858000, -623.31, 148.6, 0.226, 2000, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Hegemone', 1.5, 23947000, -739.60, 155.2, 0.328, 2003, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Helike', 2.0, 21263000, -634.77, 154.8, 0.156, 2003, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Hermippe', 2.0, 21131000, -633.90, 150.7, 0.210, 2001, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Herse', 1.0, 22992000, -714.51, 164.9, 0.237, 2003, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Himalia', 85.0, 11461000, 250.56, 27.5, 0.162, 1904, 'Himalia Group', 'grey_silicate_irregular', {
      shape: [1.18, 0.98, 0.88],
      albedo: 0.04,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'measured', periodHours: 7.78, direction: 1, axialTiltDeg: 18, label: 'Non-synchronous fast spin (7.78 h)' },
      summary: 'Jupiter’s largest irregular moon orbits far outside the Galilean system in an inclined, eccentric 251-day path, spinning rapidly on its own axis every 7 hours 47 minutes.',
      features: [
        '<strong>Non-Synchronous Spin:</strong> Unlike inner moons, Himalia is far too distant for Jovian tides to lock its rotation; it completes a turn in 7h 47m.',
        '<strong>Collisional Family Parent:</strong> Likely the largest surviving fragment of a C-type asteroid shattered during capture.'
      ]
    }),
    m('jupiter', 'Io', 1821.6, 421700, 1.7691, 0.050, 0.0041, 1610, 'Galilean', 'io', {
      shape: 'sphere',
      albedo: 0.63,
      showcaseOrbit: true,
      isMajor: true,
      emissiveHotspots: true,
      rotation: { type: 'synchronous', periodHours: 42.46, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (1.77 d)' },
      summary: 'The most volcanically active world in the solar system. Caught in a gravitational tug-of-war between Jupiter, Europa, and Ganymede, Io’s solid rock crust rises and falls up to 100 meters every 42 hours—melting its interior into hundreds of glowing calderas.',
      features: [
        '<strong>400+ Active Volcanoes:</strong> Calderas like Loki Patera, Pele, and Tvashtar erupt silicate lava hotter than 1,600 K—glowing bright orange on Io’s night hemisphere.',
        '<strong>Sulfur & SO₂ Frost Palette:</strong> Volcanic plumes blanket the landscape in vivid yellow, orange, red, and white sulfur compounds.',
        '<strong>Plasma Torus Generator:</strong> Io loses ~1 ton of ionized sulfur and oxygen per second into Jupiter’s magnetosphere.'
      ]
    }),
    m('jupiter', 'Iocaste', 2.6, 21060000, -631.60, 149.4, 0.216, 2000, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Isonoe', 1.9, 23155000, -726.23, 165.2, 0.247, 2000, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Kale', 1.0, 23217000, -729.47, 165.0, 0.260, 2001, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Kallichore', 1.0, 24043000, -764.73, 165.5, 0.264, 2003, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Kalyke', 2.6, 23566000, -742.06, 165.2, 0.245, 2000, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Kore', 1.0, 24543000, -779.17, 145.0, 0.325, 2003, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Leda', 10.0, 11165000, 240.92, 27.5, 0.164, 1974, 'Himalia Group', 'grey_silicate_irregular', { rotation: { type: 'measured', periodHours: 12.84, direction: 1, axialTiltDeg: 15, label: 'Non-synchronous spin (12.8 h)' } }),
    m('jupiter', 'Lysithea', 18.0, 11717000, 259.20, 28.3, 0.112, 1938, 'Himalia Group', 'grey_silicate_irregular', { rotation: { type: 'measured', periodHours: 12.78, direction: 1, axialTiltDeg: 12, label: 'Non-synchronous spin (12.8 h)' } }),
    m('jupiter', 'Megaclite', 2.7, 23493000, -752.86, 152.8, 0.421, 2000, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Metis', 21.5, 128000, 0.2948, 0.06, 0.0002, 1979, 'Amalthea Group', 'dark_reddish_irregular', { shape: [1.38, 0.96, 0.78], showcaseOrbit: true }),
    m('jupiter', 'Mneme', 1.0, 21069000, -620.04, 148.6, 0.227, 2003, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Orthosie', 1.0, 20720000, -622.56, 145.9, 0.281, 2001, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Pandia', 1.5, 11495000, 251.77, 28.2, 0.180, 2017, 'Himalia Group', 'grey_silicate_irregular'),
    m('jupiter', 'Pasiphae', 30.0, 23624000, -743.63, 151.4, 0.409, 1908, 'Pasiphae Group', 'dark_carbonaceous_irregular', { rotation: { type: 'measured', periodHours: 11.4, direction: -1, axialTiltDeg: 22, label: 'Retrograde spin (~11.4 h)' } }),
    m('jupiter', 'Pasithee', 1.0, 23004000, -719.44, 165.1, 0.267, 2001, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Philophrosyne', 1.0, 22820000, -701.30, 146.0, 0.194, 2003, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Praxidike', 3.4, 20907000, -625.38, 149.0, 0.230, 2000, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Sinope', 19.0, 23939000, -758.90, 158.1, 0.250, 1914, 'Pasiphae Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 13.16, direction: -1, axialTiltDeg: 18, label: 'Retrograde spin (13.2 h)' } }),
    m('jupiter', 'Sponde', 1.0, 23487000, -748.34, 151.0, 0.312, 2001, 'Pasiphae Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Taygete', 2.5, 23280000, -732.41, 165.2, 0.252, 2000, 'Carme Group', 'dark_reddish_irregular'),
    m('jupiter', 'Thebe', 49.3, 221889, 0.6745, 1.076, 0.0175, 1979, 'Amalthea Group', 'amalthea', {
      shape: [1.18, 1.02, 0.86],
      albedo: 0.047,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 16.19, direction: 1, axialTiltDeg: 1.0, label: 'Synchronous (16.19 h)' },
      summary: 'The largest and outermost of Jupiter’s inner satellites orbits inside the Thebe Gossamer Ring and bears the deep 40 km Zethus Crater.',
      features: [
        '<strong>Zethus Crater:</strong> A 40 km impact basin dominating Thebe’s leading face, with dark reddish terrain brightened around its rim.',
        '<strong>Gossamer Ring Source:</strong> Micrometeoroid impacts knock dust off Thebe to replenish Jupiter’s outer gossamer ring.'
      ]
    }),
    m('jupiter', 'Thelxinoe', 1.0, 21162000, -628.09, 151.4, 0.221, 2003, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Themisto', 4.0, 7284000, 130.02, 43.1, 0.242, 1975, 'Themisto Group', 'grey_silicate_irregular'),
    m('jupiter', 'Thyone', 2.0, 20939000, -627.21, 148.5, 0.229, 2001, 'Ananke Group', 'dark_carbonaceous_irregular'),
    m('jupiter', 'Valetudo', 0.5, 18928000, 532.0, 34.0, 0.222, 2016, 'Valetudo Group', 'grey_silicate_irregular', {
      summary: 'Jupiter’s smallest named moon (~1 km wide) is a lone prograde "oddball" threading directly through swarms of outer retrograde moons—giving it a high chance of eventual head-on collision.'
    }),

    // --- SATURN (63) ---
    m('saturn', 'Aegaeon', 0.33, 167500, 0.8081, 0.001, 0.0002, 2008, 'Ring Moonlet', 'icy_regular_small', { shape: [1.45, 0.9, 0.72] }),
    m('saturn', 'Aegir', 3.0, 20751000, -1117.5, 166.7, 0.252, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Albiorix', 16.0, 16182000, 783.45, 34.0, 0.469, 2000, 'Gallic Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 13.33, direction: 1, axialTiltDeg: 18, label: 'Prograde spin (13.33 h)' } }),
    m('saturn', 'Alvaldi', 2.5, 22412000, -1232.2, 177.4, 0.238, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Angrboda', 1.5, 20636000, -1107.1, 177.7, 0.216, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Anthe', 0.9, 197700, 1.0365, 0.1, 0.0011, 2007, 'Alkyonides', 'icy_regular_small'),
    m('saturn', 'Atlas', 15.1, 137670, 0.6019, 0.003, 0.0012, 1980, 'Ring Shepherd', 'icy_regular_small', {
      shape: [1.34, 1.18, 0.60],
      landmark: 'equatorial_skirt',
      albedo: 0.4,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 14.45, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (14.45 h)' },
      summary: 'Orbits just outside the outer edge of Saturn’s A Ring, sporting a pronounced flying-saucer equatorial ridge built from accumulated fine ring ice.',
      features: [
        '<strong>Flying-Saucer Skirt:</strong> Soft porous ice collected from the A Ring builds a smooth flared ridge wrapping completely around Atlas’s equator.'
      ]
    }),
    m('saturn', 'Bebhionn', 3.0, 17119000, 834.8, 35.0, 0.469, 2004, 'Gallic Group', 'dark_reddish_irregular'),
    m('saturn', 'Beli', 2.0, 20396000, -1084.1, 158.9, 0.087, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Bergelmir', 3.0, 19336000, -1005.7, 158.5, 0.142, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Bestla', 3.5, 20192000, -1088.7, 145.2, 0.514, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Calypso', 10.7, 294619, 1.8878, 1.56, 0.0005, 1980, 'Tethys Trojan', 'bright_icy_trojan', { shape: [1.4, 1.0, 0.68], albedo: 1.0 }),
    m('saturn', 'Daphnis', 3.8, 136505, 0.5941, 0.004, 0.00003, 2005, 'Ring Wavemaker', 'icy_regular_small', {
      shape: [1.22, 1.05, 0.72],
      landmark: 'equatorial_skirt',
      albedo: 0.5,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 14.26, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (14.26 h)' },
      summary: 'A tiny 8 km moonlet carving the 42 km wide Keeler Gap inside Saturn’s A Ring. Its gravity pulls graceful vertical and horizontal edge waves in the surrounding ice particles.',
      features: [
        '<strong>Keeler Gap Wavemaker:</strong> As ring particles pass Daphnis, gravity whips them into billowing spiral waves rising hundreds of meters above the ring plane.'
      ]
    }),
    m('saturn', 'Dione', 561.4, 377396, 2.7369, 0.019, 0.0022, 1684, 'Major Regular', 'dione', {
      shape: 'sphere',
      albedo: 0.998,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 65.69, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (2.74 d)' },
      summary: 'A dense, heavily cratered icy world whose trailing hemisphere is sliced by bright, hundreds-of-meters-tall tectonic ice cliffs known as chasmata.',
      features: [
        '<strong>Tectonic Ice Cliffs (Chasmata):</strong> Bright braided fractures (Eurotas, Palatine, Padua Chasmata) expose fresh gleaming water ice along fractured fault walls.',
        '<strong>Co-Orbital Trojans:</strong> Shares its orbital path with two tiny moons, Helene (leading L4) and Polydeuces (trailing L5).'
      ]
    }),
    m('saturn', 'Eggther', 2.5, 19844000, -1043.0, 165.0, 0.157, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Enceladus', 252.1, 237948, 1.3702, 0.019, 0.0047, 1789, 'Major Regular', 'enceladus', {
      shape: 'sphere',
      albedo: 1.375,
      plumes: true,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 32.89, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (1.37 d)' },
      summary: 'The brightest, most reflective body in the solar system is coated in fresh snow falling from towering geysers erupting out of four warm blue tectonic "Tiger Stripes" at its south pole—fed by a warm global subsurface ocean.',
      features: [
        '<strong>South Polar Tiger Stripes:</strong> Four parallel fractures (Alexandria, Cairo, Baghdad, Damascus Sulci) vent supersonic plumes of water vapor, salt, and organics into space.',
        '<strong>Saturn’s E Ring Builder:</strong> Escaping ice crystals form Saturn’s vast, wispy outer E Ring.',
        '<strong>Hydrothermal Ocean:</strong> Cassini detected molecular hydrogen and silica nanoparticles—strong signs of warm rock-water vents on its seafloor.'
      ]
    }),
    m('saturn', 'Epimetheus', 58.1, 151410, 0.6943, 0.351, 0.0098, 1966, 'Co-Orbital', 'icy_regular_small', {
      shape: [1.14, 1.0, 0.90],
      albedo: 0.73,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 16.66, direction: 1, axialTiltDeg: 0.3, label: 'Synchronous (16.66 h)' },
      summary: 'Performs an extraordinary gravitational horseshoe-orbit dance with Janus every four years—the two moons swap inner and outer orbital lanes without ever colliding.'
    }),
    m('saturn', 'Erriapus', 5.0, 17343000, 871.2, 34.6, 0.474, 2000, 'Gallic Group', 'dark_reddish_irregular'),
    m('saturn', 'Farbauti', 2.5, 20377000, -1085.5, 156.4, 0.206, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Fenrir', 2.0, 22454000, -1260.3, 164.9, 0.136, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Fornjot', 3.0, 25146000, -1494.2, 170.4, 0.206, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Geirrod', 2.0, 23006000, -1295.8, 154.3, 0.381, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Gerd', 1.5, 20947000, -1142.9, 174.4, 0.457, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Greip', 3.0, 18206000, -921.2, 179.8, 0.326, 2006, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Gridr', 2.0, 19418000, -1004.7, 163.9, 0.187, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Gunnlod', 2.0, 21142000, -1157.9, 160.4, 0.251, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Hati', 3.0, 19846000, -1038.6, 165.8, 0.372, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Helene', 17.6, 377396, 2.7369, 0.199, 0.0022, 1980, 'Dione Trojan', 'bright_icy_trojan', { shape: [1.28, 1.02, 0.78], albedo: 1.67 }),
    m('saturn', 'Hyperion', 135.0, 1481009, 21.2766, 0.43, 0.123, 1848, 'Major Irregular', 'hyperion', {
      shape: [1.42, 0.98, 0.78],
      landmark: 'sponge',
      albedo: 0.30,
      showcaseOrbit: true,
      isMajor: true,
      rotation: {
        type: 'chaotic',
        periodHours: null,
        direction: 1,
        axialTiltDeg: 0,
        label: 'Chaotic tumbling (unpredictable axis & rate)'
      },
      summary: 'A bizarre, low-density sponge-like icy world whose 4:3 orbital resonance with giant Titan and elongated potato shape drive true gravitational chaos—Hyperion tumbles unpredictably with no fixed rotation period or spin axis.',
      features: [
        '<strong>Chaotic Rotation:</strong> Hyperion is the largest known body in the solar system in chaotic tumbling—its orientation cannot be predicted more than a few weeks ahead.',
        '<strong>Porous Honeycombed Crust:</strong> Over 40% empty interior void space means impacts compress the porous ice rather than blasting ejecta away, leaving deep sharp-edged sponge cups.'
      ]
    }),
    m('saturn', 'Hyrrokkin', 4.0, 18437000, -931.8, 151.4, 0.333, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Iapetus', 734.5, 3560820, 79.3215, 15.47, 0.0286, 1671, 'Major Regular', 'iapetus', {
      shape: 'sphere',
      landmark: 'iapetus_ridge',
      albedo: 0.34,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 1903.72, direction: 1, axialTiltDeg: 15.47, label: 'Synchronous (79.32 d)' },
      summary: 'Saturn’s "yin-yang" moon exhibits the starkest brightness contrast in the solar system: its leading hemisphere (Cassini Regio) is soot-dark while its trailing side gleams like fresh snow—bisected by a mysterious 20 km high equatorial mountain ridge.',
      features: [
        '<strong>Two-Tone Dichotomy:</strong> Reddish-black dust from Phoebe coats Iapetus’s leading face, warming it slightly so bright water ice sublimates and migrates to the frigid snow-white trailing hemisphere.',
        '<strong>20 km Equatorial Ridge:</strong> A colossal wall of mountains wraps over three-quarters of the equator, giving Iapetus the silhouette of a giant walnut.'
      ]
    }),
    m('saturn', 'Ijiraq', 6.0, 11124000, 451.4, 46.4, 0.316, 2000, 'Inuit Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 13.03, direction: 1, axialTiltDeg: 20, label: 'Prograde spin (13.03 h)' } }),
    m('saturn', 'Janus', 89.5, 151460, 0.6946, 0.165, 0.0068, 1966, 'Co-Orbital', 'icy_regular_small', {
      shape: [1.14, 1.02, 0.85],
      albedo: 0.71,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 16.67, direction: 1, axialTiltDeg: 0.2, label: 'Synchronous (16.67 h)' },
      summary: 'Shares its orbital track with slightly smaller Epimetheus, swapping radial positions every four years in a stable co-orbital gravitational pas de deux.'
    }),
    m('saturn', 'Jarnsaxa', 3.0, 18811000, -964.7, 163.3, 0.216, 2006, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Kari', 3.5, 22118000, -1233.6, 156.3, 0.478, 2006, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Kiviuq', 8.0, 11110000, 449.2, 45.7, 0.334, 2000, 'Inuit Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 21.8, direction: 1, axialTiltDeg: 18, label: 'Prograde spin (21.8 h)' } }),
    m('saturn', 'Loge', 3.0, 23065000, -1312.0, 167.9, 0.187, 2006, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Methone', 1.45, 194440, 1.0096, 0.007, 0.0001, 2004, 'Alkyonides', 'icy_regular_small', { shape: [1.34, 0.89, 0.86], albedo: 0.7, summary: 'A remarkably smooth egg-shaped moonlet dusted by E-ring particles, appearing almost completely craterless.' }),
    m('saturn', 'Mimas', 198.2, 185539, 0.9424, 1.574, 0.0196, 1789, 'Major Regular', 'mimas', {
      shape: [1.04, 0.99, 0.97],
      landmark: 'herschel',
      albedo: 0.962,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 22.62, direction: 1, axialTiltDeg: 1.5, label: 'Synchronous (22.62 h)' },
      summary: 'The smallest known round astronomical body shaped by self-gravity—famous for the colossal 130 km Herschel Crater spanning one-third of its diameter and clearing Saturn’s Cassini Division via a 2:1 resonance.',
      features: [
        '<strong>Herschel Crater:</strong> A 130 km wide impact crater with a 6 km central peak that nearly shattered Mimas apart.',
        '<strong>Cassini Division Sculptor:</strong> Its 2:1 orbital resonance sweeps the dramatic 4,800 km dark gap between Saturn’s A and B Rings.',
        '<strong>Hidden Young Ocean:</strong> Recent Cassini libration measurements point to a newly formed subsurface ocean 20–30 km beneath the ice.'
      ]
    }),
    m('saturn', 'Mundilfari', 3.5, 18685000, -952.6, 167.3, 0.210, 2000, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Narvi', 3.5, 19007000, -1003.9, 145.8, 0.431, 2003, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Paaliaq', 11.0, 15200000, 686.9, 45.1, 0.364, 2000, 'Inuit Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 18.79, direction: 1, axialTiltDeg: 20, label: 'Prograde spin (18.79 h)' } }),
    m('saturn', 'Pallene', 2.2, 212280, 1.1537, 0.181, 0.0040, 2004, 'Alkyonides', 'icy_regular_small', { shape: [1.28, 0.94, 0.85] }),
    m('saturn', 'Pan', 14.1, 133584, 0.5750, 0.001, 0.00001, 1990, 'Ring Shepherd', 'icy_regular_small', {
      shape: [1.26, 1.16, 0.58],
      landmark: 'equatorial_skirt',
      albedo: 0.5,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 13.80, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (13.80 h)' },
      summary: 'A walnut/ravioli-shaped shepherd moonlet orbiting inside the Encke Gap of Saturn’s A Ring, wearing a broad crisp equatorial skirt of accreted ring frost.',
      features: [
        '<strong>Encke Gap Shepherd:</strong> Pan keeps the 325 km Encke Gap clear of ice particles while raising spiral density wakes along both edges.'
      ]
    }),
    m('saturn', 'Pandora', 40.7, 141720, 0.6285, 0.050, 0.0042, 1980, 'F-Ring Shepherd', 'icy_regular_small', {
      shape: [1.28, 0.96, 0.78],
      albedo: 0.6,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 15.08, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (15.08 h)' },
      summary: 'Orbits just outside Saturn’s braided F Ring, gravitationally perturbing the narrow ribbon alongside inner shepherd Prometheus.'
    }),
    m('saturn', 'Phoebe', 106.5, 12952000, -550.48, 174.8, 0.164, 1898, 'Norse Group', 'phoebe', {
      shape: [1.06, 1.0, 0.94],
      albedo: 0.081,
      showcaseOrbit: true,
      isMajor: true,
      rotation: {
        type: 'measured',
        periodHours: 9.27,
        direction: 1,
        axialTiltDeg: 28.0,
        label: 'Non-synchronous prograde spin (9.27 h)'
      },
      summary: 'Saturn’s largest irregular moon is a captured Kuiper Belt object orbiting far out in a retrograde path while spinning rapidly on its own axis every 9 hours 16 minutes—feeding the giant invisible Phoebe Ring that darkens Iapetus.',
      features: [
        '<strong>Non-Synchronous Fast Spin:</strong> Despite orbiting retrograde every 550 days, Phoebe rotates prograde every 9.27 hours.',
        '<strong>Captured KBO Chemistry:</strong> Contains primordial water ice, CO₂, phyllosilicates, and organics typical of outer Kuiper Belt worlds.',
        '<strong>Phoebe Ring Source:</strong> Dust blasted from Phoebe forms the largest planetary ring in the solar system, drifting inward onto Iapetus.'
      ]
    }),
    m('saturn', 'Polydeuces', 1.3, 377396, 2.7369, 0.177, 0.0192, 2004, 'Dione Trojan', 'bright_icy_trojan', { shape: [1.22, 0.95, 0.85] }),
    m('saturn', 'Prometheus', 43.1, 139380, 0.6130, 0.008, 0.0022, 1980, 'F-Ring Shepherd', 'icy_regular_small', {
      shape: [1.60, 0.92, 0.72],
      albedo: 0.6,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 14.71, direction: 1, axialTiltDeg: 0.0, label: 'Synchronous (14.71 h)' },
      summary: 'An elongated shepherd moon orbiting along the inner edge of Saturn’s F Ring, periodically plunging toward the ring to draw out glowing streamer channels.'
    }),
    m('saturn', 'Rhea', 763.8, 527108, 4.5182, 0.345, 0.0013, 1672, 'Major Regular', 'rhea', {
      shape: 'sphere',
      albedo: 0.949,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 108.44, direction: 1, axialTiltDeg: 0.3, label: 'Synchronous (4.52 d)' },
      summary: 'Saturn’s second-largest moon is a frigid icy sphere (~75% water ice, ~25% rock) scored by bright tectonic fractures and bright ray craters like Inktomi.',
      features: [
        '<strong>Inktomi Ray Crater:</strong> A youthful impact crater splashing bright crystalline water-ice rays across Rhea’s trailing hemisphere.',
        '<strong>Tenuous Oxygen Exosphere:</strong> Radiation splitting surface ice generates an ultra-thin oxygen and carbon dioxide exosphere.'
      ]
    }),
    m('saturn', 'Siarnaq', 20.0, 17531000, 895.6, 45.6, 0.295, 2000, 'Inuit Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 10.19, direction: 1, axialTiltDeg: 22, label: 'Prograde spin (10.19 h)' } }),
    m('saturn', 'Skathi', 4.0, 15541000, -728.2, 152.6, 0.270, 2000, 'Norse Group', 'dark_carbonaceous_irregular', { rotation: { type: 'measured', periodHours: 11.1, direction: -1, axialTiltDeg: 18, label: 'Retrograde spin (~11.1 h)' } }),
    m('saturn', 'Skoll', 3.0, 17665000, -878.3, 161.2, 0.464, 2006, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Skrymir', 2.0, 21448000, -1185.2, 177.8, 0.437, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Surtur', 3.0, 22704000, -1297.7, 177.5, 0.451, 2006, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Suttungr', 3.5, 19459000, -1016.7, 175.8, 0.114, 2000, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Tarqeq', 3.5, 18009000, 887.5, 46.1, 0.160, 2007, 'Inuit Group', 'dark_reddish_irregular'),
    m('saturn', 'Tarvos', 7.5, 17983000, 926.2, 33.8, 0.531, 2000, 'Gallic Group', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 10.69, direction: 1, axialTiltDeg: 16, label: 'Prograde spin (10.69 h)' } }),
    m('saturn', 'Telesto', 12.4, 294619, 1.8878, 1.19, 0.0002, 1980, 'Tethys Trojan', 'bright_icy_trojan', { shape: [1.32, 0.96, 0.78], albedo: 1.0 }),
    m('saturn', 'Tethys', 531.1, 294619, 1.8878, 1.12, 0.0001, 1684, 'Major Regular', 'tethys', {
      shape: 'sphere',
      albedo: 1.229,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 45.31, direction: 1, axialTiltDeg: 1.1, label: 'Synchronous (1.89 d)' },
      summary: 'A low-density sphere of nearly pure water ice marked by two colossal features: the 450 km Odysseus impact basin and the 2,000 km long Ithaca Chasma canyon.',
      features: [
        '<strong>Odysseus Basin:</strong> A giant flat-floored crater spanning two-fifths of Tethys’s diameter.',
        '<strong>Ithaca Chasma:</strong> A canyon up to 100 km wide and 3–5 km deep stretching three-quarters of the way around the moon.'
      ]
    }),
    m('saturn', 'Thiazzi', 2.0, 23579000, -1357.6, 159.1, 0.511, 2004, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Thrymr', 3.5, 20474000, -1094.3, 175.0, 0.470, 2000, 'Norse Group', 'dark_carbonaceous_irregular'),
    m('saturn', 'Titan', 2574.7, 1221870, 15.945, 0.3485, 0.0288, 1655, 'Major Regular', 'titan', {
      shape: 'sphere',
      albedo: 0.22,
      showcaseOrbit: true,
      isMajor: true,
      atmosphere: { color: 0xf59e0b, blueLimb: 0x38bdf8, opacity: 0.92 },
      rotation: { type: 'synchronous', periodHours: 382.69, direction: 1, axialTiltDeg: 0.3, label: 'Synchronous (15.95 d)' },
      summary: 'Larger than Mercury and the only moon with a dense atmosphere (1.45 bar nitrogen-methane) and standing surface liquids. Beneath its golden organic smog lie liquid methane-ethane seas—Kraken Mare, Ligeia Mare, and Punga Mare.',
      features: [
        '<strong>Golden Smog & Blue Upper Haze:</strong> Photochemical tholin aerosols wrap Titan in dense orange haze crowned by a detached electric-blue high-altitude limb.',
        '<strong>Hydrocarbon Seas:</strong> Toggle Infrared view to peer through the haze onto dark liquid methane lakes clustered near Titan’s north pole.',
        '<strong>Methane Weather Cycle:</strong> Liquid methane rains from clouds, carves icy river valleys, and pools into lakes just as water does on Earth.'
      ]
    }),
    m('saturn', 'Ymir', 9.0, 23040000, -1315.4, 173.1, 0.335, 2000, 'Norse Group', 'dark_carbonaceous_irregular', { rotation: { type: 'measured', periodHours: 11.92, direction: -1, axialTiltDeg: 18, label: 'Retrograde spin (11.92 h)' } }),

    // --- URANUS (27) ---
    m('uranus', 'Ariel', 578.9, 191020, 2.5204, 0.26, 0.0012, 1851, 'Major Uranian', 'ariel', {
      shape: 'sphere',
      albedo: 0.39,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 60.49, direction: 1, axialTiltDeg: 97.77, label: 'Synchronous (2.52 d · 97.8° tilt)' },
      summary: 'The brightest and geologically youngest of Uranus’s five large moons, criss-crossed by deep fault-bounded rift valleys (chasmata) flooded by smooth cryo-volcanic flows.',
      features: [
        '<strong>Kachina Chasmata:</strong> Rift canyons hundreds of kilometers long with smooth floored valleys indicating past tidal heating.',
        '<strong>Sideways Orbital Plane:</strong> Orbits in Uranus’s 97.77° tilted equatorial plane.'
      ]
    }),
    m('uranus', 'Belinda', 40.3, 75255, 0.6235, 0.03, 0.0001, 1986, 'Portia Group', 'dark_carbonaceous_irregular', { shape: [1.34, 0.9, 0.82] }),
    m('uranus', 'Bianca', 25.7, 59165, 0.4346, 0.19, 0.0009, 1986, 'Portia Group', 'dark_carbonaceous_irregular', { shape: [1.24, 0.95, 0.86] }),
    m('uranus', 'Caliban', 36.4, 7231000, -579.7, 140.9, 0.159, 1997, 'Outer Irregular', 'dark_reddish_irregular', { rotation: { type: 'measured', periodHours: 9.95, direction: -1, axialTiltDeg: 25, label: 'Retrograde spin (9.95 h)' } }),
    m('uranus', 'Cordelia', 20.1, 49770, 0.3350, 0.08, 0.0003, 1986, 'Epsilon Ring Shepherd', 'dark_carbonaceous_irregular'),
    m('uranus', 'Cressida', 39.8, 61780, 0.4636, 0.01, 0.0004, 1986, 'Portia Group', 'dark_carbonaceous_irregular', { shape: [1.18, 0.96, 0.88] }),
    m('uranus', 'Cupid', 9.0, 74392, 0.618, 0.1, 0.0013, 2003, 'Portia Group', 'dark_carbonaceous_irregular'),
    m('uranus', 'Desdemona', 32.0, 62680, 0.4737, 0.11, 0.0001, 1986, 'Portia Group', 'dark_carbonaceous_irregular'),
    m('uranus', 'Ferdinand', 10.0, 20901000, -2805.5, 169.8, 0.368, 2001, 'Outer Irregular', 'dark_carbonaceous_irregular'),
    m('uranus', 'Francisco', 11.0, 4276000, -266.6, 145.2, 0.146, 2001, 'Outer Irregular', 'dark_carbonaceous_irregular'),
    m('uranus', 'Juliet', 46.8, 64350, 0.4931, 0.07, 0.0007, 1986, 'Portia Group', 'dark_carbonaceous_irregular', { shape: [1.38, 0.88, 0.82] }),
    m('uranus', 'Mab', 12.0, 97736, 0.923, 0.13, 0.0025, 2003, 'Mu Ring Source', 'grey_silicate_irregular'),
    m('uranus', 'Margaret', 10.0, 14345000, 1687.0, 56.6, 0.661, 2003, 'Outer Irregular', 'grey_silicate_irregular', { summary: 'Uranus’s only known prograde irregular moon follows a wildly eccentric (e = 0.66) 4.6-year orbit.' }),
    m('uranus', 'Miranda', 235.8, 129390, 1.4135, 4.232, 0.0013, 1948, 'Major Uranian', 'miranda', {
      shape: 'sphere',
      albedo: 0.32,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 33.92, direction: 1, axialTiltDeg: 97.77, label: 'Synchronous (1.41 d · 97.8° tilt)' },
      summary: 'A geological patchwork unlike any other world—displaying giant chevron-grooved coronae and Verona Rupes, the tallest known cliff in the solar system (~20 km sheer drop).',
      features: [
        '<strong>Verona Rupes:</strong> A 20 km tall ice cliff—in Miranda’s weak gravity, a dropped stone would take over 12 minutes to hit the base.',
        '<strong>Racetrack Coronae:</strong> Three huge ovoid ridge-and-trough provinces (Inverness, Arden, Elsinore) formed by icy diapirism or massive breakup and reassembly.'
      ]
    }),
    m('uranus', 'Oberon', 761.4, 583520, 13.463, 0.058, 0.0014, 1787, 'Major Uranian', 'oberon', {
      shape: 'sphere',
      albedo: 0.23,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 323.12, direction: 1, axialTiltDeg: 97.77, label: 'Synchronous (13.46 d · 97.8° tilt)' },
      summary: 'The outermost and second-largest moon of Uranus displays an ancient, heavily cratered reddish-grey surface where giant impacts like Hamlet expose dark carbonaceous floors.',
      features: [
        '<strong>Dark-Floored Craters:</strong> Large basins (Hamlet, Othello, Macbeth) contain pitch-dark carbonaceous deposits resembling volcanic flooding.',
        '<strong>Limb Mountain Peak:</strong> Voyager 2 photographed an 11 km peak towering from Oberon’s limb.'
      ]
    }),
    m('uranus', 'Ophelia', 21.4, 53790, 0.3764, 0.10, 0.0099, 1986, 'Epsilon Ring Shepherd', 'dark_carbonaceous_irregular'),
    m('uranus', 'Perdita', 15.0, 76417, 0.638, 0.47, 0.0012, 1986, 'Portia Group', 'dark_carbonaceous_irregular'),
    m('uranus', 'Portia', 67.6, 66097, 0.5132, 0.06, 0.0001, 1986, 'Portia Group', 'dark_carbonaceous_irregular', { shape: [1.18, 0.96, 0.88] }),
    m('uranus', 'Prospero', 25.0, 16256000, -1978.3, 152.0, 0.445, 1999, 'Outer Irregular', 'dark_carbonaceous_irregular', { rotation: { type: 'measured', periodHours: 7.14, direction: -1, axialTiltDeg: 22, label: 'Retrograde spin (7.14 h)' } }),
    m('uranus', 'Puck', 81.0, 86004, 0.7618, 0.32, 0.0001, 1985, 'Inner Uranian', 'grey_silicate_irregular', {
      shape: [1.04, 1.0, 0.96],
      albedo: 0.11,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 18.28, direction: 1, axialTiltDeg: 97.77, label: 'Synchronous (18.28 h · 97.8° tilt)' },
      summary: 'The largest of Uranus’s inner dark moons orbits between the main rings and Miranda, marked by three prominent named craters (Bogle, Butz, Lob).'
    }),
    m('uranus', 'Rosalind', 36.0, 69927, 0.5585, 0.28, 0.0001, 1986, 'Portia Group', 'dark_carbonaceous_irregular'),
    m('uranus', 'Setebos', 24.0, 17418000, -2225.2, 158.2, 0.591, 1999, 'Outer Irregular', 'dark_carbonaceous_irregular', { rotation: { type: 'measured', periodHours: 4.26, direction: -1, axialTiltDeg: 24, label: 'Rapid retrograde spin (4.26 h)' } }),
    m('uranus', 'Stephano', 16.0, 8004000, -677.4, 144.1, 0.229, 1999, 'Outer Irregular', 'dark_reddish_irregular'),
    m('uranus', 'Sycorax', 78.5, 12179000, -1288.3, 159.4, 0.522, 1997, 'Outer Irregular', 'dark_reddish_irregular', {
      shape: [1.14, 0.98, 0.90],
      albedo: 0.049,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'measured', periodHours: 6.92, direction: -1, axialTiltDeg: 28, label: 'Non-synchronous retrograde (6.92 h)' },
      summary: 'Uranus’s largest irregular moon orbits in an inclined, eccentric retrograde path over 3.5 Earth years long while rotating rapidly every 6 hours 55 minutes.'
    }),
    m('uranus', 'Titania', 788.4, 435910, 8.7062, 0.34, 0.0011, 1787, 'Major Uranian', 'titania', {
      shape: 'sphere',
      albedo: 0.27,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 208.95, direction: 1, axialTiltDeg: 97.77, label: 'Synchronous (8.71 d · 97.8° tilt)' },
      summary: 'The largest moon of Uranus combines a densely cratered rock-ice crust with the 1,500 km Messina Chasmata fault system—evidence of internal expansion as an ancient ocean froze.',
      features: [
        '<strong>Messina Chasmata:</strong> A 1,500 km canyon system formed when Titania’s crust stretched and cracked during interior freezing.',
        '<strong>Gertrude Basin:</strong> A 326 km wide impact crater dominating its observed southern hemisphere.'
      ]
    }),
    m('uranus', 'Trinculo', 9.0, 8504000, -749.2, 167.1, 0.220, 2001, 'Outer Irregular', 'dark_carbonaceous_irregular'),
    m('uranus', 'Umbriel', 584.7, 266000, 4.1442, 0.128, 0.0039, 1851, 'Major Uranian', 'umbriel', {
      shape: 'sphere',
      albedo: 0.21,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 99.46, direction: 1, axialTiltDeg: 97.77, label: 'Synchronous (4.14 d · 97.8° tilt)' },
      summary: 'The darkest of Uranus’s major moons shows an ancient soot-dark cratered surface interrupted by the startlingly bright 131 km Wunda Crater "fluorescent ring."',
      features: [
        '<strong>Wunda Bright Ring:</strong> A mysterious ring of bright frost or CO₂ ice lining the floor of Wunda Crater near Umbriel’s equator.',
        '<strong>Ancient Surface:</strong> Almost zero signs of tectonic resurfacing since the late heavy bombardment.'
      ]
    }),

    // --- NEPTUNE (14) ---
    m('neptune', 'Despina', 78.0, 52526, 0.3347, 0.068, 0.0002, 1989, 'Inner Neptunian', 'dark_carbonaceous_irregular', { shape: [1.18, 0.96, 0.88], showcaseOrbit: true }),
    m('neptune', 'Galatea', 87.4, 61953, 0.4287, 0.052, 0.0001, 1989, 'Adams Ring Shepherd', 'dark_carbonaceous_irregular', { shape: [1.16, 0.98, 0.88], showcaseOrbit: true }),
    m('neptune', 'Halimede', 31.0, 15728000, -1879.7, 134.1, 0.571, 2002, 'Outer Irregular', 'grey_silicate_irregular'),
    m('neptune', 'Hippocamp', 17.4, 105283, 0.9362, 0.064, 0.0005, 2013, 'Inner Neptunian', 'dark_carbonaceous_irregular', {
      shape: [1.12, 0.98, 0.90],
      showcaseOrbit: true,
      summary: 'Neptune’s smallest inner moon orbits unusually close to giant Proteus—and was likely chipped off Proteus itself during the impact that carved Pharos Crater.'
    }),
    m('neptune', 'Laomedeia', 21.0, 23571000, 3167.9, 34.7, 0.424, 2002, 'Outer Irregular', 'grey_silicate_irregular'),
    m('neptune', 'Larissa', 97.0, 73548, 0.5547, 0.205, 0.0014, 1981, 'Inner Neptunian', 'dark_carbonaceous_irregular', { shape: [1.14, 0.98, 0.88], showcaseOrbit: true }),
    m('neptune', 'Naiad', 30.2, 48224, 0.2944, 4.74, 0.0047, 1989, 'Inner Neptunian', 'dark_carbonaceous_irregular', { shape: [1.34, 0.96, 0.78], showcaseOrbit: true }),
    m('neptune', 'Nereid', 178.5, 5513818, 360.14, 7.09, 0.7507, 1949, 'Outer Irregular', 'nereid', {
      shape: [1.12, 0.98, 0.90],
      albedo: 0.155,
      showcaseOrbit: true,
      isMajor: true,
      rotation: {
        type: 'measured',
        periodHours: 11.59,
        direction: 1,
        axialTiltDeg: 25,
        label: 'Non-synchronous prograde (11.59 h)'
      },
      summary: 'Neptune’s third-largest moon has one of the most eccentric orbits of any known moon (e = 0.75), swinging from 1.4 million km to 9.6 million km away while spinning rapidly every 11.59 hours.',
      features: [
        '<strong>Wildly Eccentric Orbit:</strong> Likely perturbed outward when Neptune violently captured retrograde Triton.',
        '<strong>Non-Synchronous Spin:</strong> Rotates every 11 hours 35 minutes rather than locking to its 360-day orbit.'
      ]
    }),
    m('neptune', 'Neso', 30.0, 48387000, -9374.0, 132.6, 0.495, 2002, 'Outer Irregular', 'grey_silicate_irregular', { summary: 'Orbits farther from its parent planet than any other known moon—taking nearly 26 Earth years per retrograde revolution at 48 million km out.' }),
    m('neptune', 'Proteus', 210.0, 117647, 1.1223, 0.524, 0.0005, 1989, 'Inner Neptunian', 'proteus', {
      shape: [1.08, 1.0, 0.92],
      landmark: 'pharos',
      albedo: 0.096,
      showcaseOrbit: true,
      isMajor: true,
      rotation: { type: 'synchronous', periodHours: 26.94, direction: 1, axialTiltDeg: 0.5, label: 'Synchronous (26.94 h)' },
      summary: 'The largest irregularly shaped moon in the solar system—boxy, soot-dark, and scarred by the 255 km Pharos Crater—sitting right at the threshold where gravity nearly pulls it round.',
      features: [
        '<strong>Pharos Crater:</strong> A 255 km impact basin more than half Proteus’s width that likely blasted the debris that formed inner moon Hippocamp.',
        '<strong>Polyhedral Facets:</strong> Flat facets and sharp ridges reveal an icy body too cold and rigid to relax into a smooth sphere.'
      ]
    }),
    m('neptune', 'Psamathe', 20.0, 46695000, -9115.9, 137.4, 0.450, 2003, 'Outer Irregular', 'grey_silicate_irregular'),
    m('neptune', 'Sao', 22.0, 22422000, 2914.1, 48.5, 0.293, 2002, 'Outer Irregular', 'grey_silicate_irregular'),
    m('neptune', 'Thalassa', 40.7, 50075, 0.3115, 0.21, 0.0002, 1989, 'Inner Neptunian', 'dark_carbonaceous_irregular', { shape: [1.32, 0.98, 0.78], showcaseOrbit: true }),
    m('neptune', 'Triton', 1353.4, 354759, -5.8769, 156.834, 0.000016, 1846, 'Captured Retrograde', 'triton', {
      shape: 'sphere',
      albedo: 0.76,
      showcaseOrbit: true,
      isMajor: true,
      atmosphere: { color: 0xbae6fd, blueLimb: 0x7dd3fc, opacity: 0.45 },
      rotation: {
        type: 'synchronous',
        periodHours: 141.04,
        direction: -1,
        axialTiltDeg: 156.83,
        label: 'Synchronous retrograde (5.88 d · 156.8° tilt)'
      },
      summary: 'The only large moon in the solar system that orbits backwards (retrograde). Almost certainly a captured Kuiper Belt dwarf planet like Pluto, Triton erupts 8 km tall dark nitrogen geysers across a bizarre "cantaloupe" ice crust.',
      features: [
        '<strong>Retrograde Tilted Orbit:</strong> Orbits opposite Neptune’s rotation at 156.8° inclination—clear proof of violent gravitational capture.',
        '<strong>Nitrogen Cryo-Geysers:</strong> Subsurface solar heating vaporizes nitrogen ice, shooting dark carbon plumes 8 km up into thin winds that streak across the south polar cap.',
        '<strong>Cantaloupe Terrain:</strong> Dimpled volcanic ice plains pitted by convection cells and bordered by smooth cryo-volcanic calderas.'
      ]
    })
  ];

  // Build quick lookup maps
  const PLANET_MAP = Object.create(null);
  PLANETS.forEach((p) => { PLANET_MAP[p.id] = p; });

  const MOON_MAP = Object.create(null);
  MOONS.forEach((moon) => { MOON_MAP[moon.id] = moon; });

  function getPlanet(id) {
    return PLANET_MAP[id] || PLANETS[2]; // default Earth
  }

  function getMoon(id) {
    return MOON_MAP[id] || MOON_MAP['moon'];
  }

  function getMoonsForPlanet(planetId) {
    return MOONS
      .filter((moon) => moon.planetId === planetId)
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  function getShowcaseMoonsForPlanet(planetId) {
    return MOONS
      .filter((moon) => moon.planetId === planetId && moon.showcaseOrbit)
      .sort((a, b) => Math.abs(a.semiMajorAxisKm) - Math.abs(b.semiMajorAxisKm));
  }

  function formatPeriod(hours) {
    if (hours == null || !isFinite(hours)) return 'Chaotic / Unmeasured';
    if (hours < 48) return `${hours.toFixed(2)} hours`;
    const days = hours / 24;
    if (days < 400) return `${days.toFixed(2)} days`;
    return `${(days / 365.25).toFixed(2)} years`;
  }

  global.SPACE_DATA = {
    SUN,
    PLANET_ORDER,
    PLANETS,
    MOONS,
    getPlanet,
    getMoon,
    getMoonsForPlanet,
    getShowcaseMoonsForPlanet,
    formatPeriod
  };
})(window);
