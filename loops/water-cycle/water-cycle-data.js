/* ============================================================================
   WATER CYCLE — HYDROLOGICAL TERRAIN MATH & 12-STAGE BASE-REALITY DATA
   Shared deterministic geometry + deep physical explanations for every stage
   ============================================================================ */

window.WATER_CYCLE_DATA = (() => {
  // Block dimensions: X in [-4.2, 4.2], Z in [-2.4, 2.4]
  const BOUNDS = {
    minX: -4.2,
    maxX: 4.2,
    minZ: -2.4,
    maxZ: 2.4,
    bedrockBottom: -1.68,
    seaLevel: 0.0,
    coastX: 1.18
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Winding mountain-to-estuary river centerline Z(x) for x in [-2.6, 1.35]
  function getRiverZ(x) {
    return (
      -0.38 * Math.cos((x + 2.2) * 0.85) +
      0.24 * Math.sin((x + 0.8) * 1.45) -
      0.08
    );
  }

  // River half-width widens from mountain creek -> alpine lake -> floodplain -> estuary
  function getRiverHalfWidth(x) {
    if (x < -2.45) return 0.06;
    const base = 0.09 + 0.24 * smoothstep(-2.3, 1.15, x);
    // Alpine lake widening around x = -0.85
    const lake = 0.34 * Math.exp(-Math.pow((x + 0.85) / 0.42, 2));
    // Wetland / estuary flare near coast
    const estuary = 0.32 * smoothstep(0.55, 1.25, x);
    return base + lake + estuary;
  }

  // Deterministic terrain & seabed elevation Y(x, z)
  function getTerrainY(x, z) {
    // Macro continental slope from high alpine peaks (left) to coast (x ~ 1.18) to deep sea (right)
    const coastFactor = smoothstep(0.65, 1.25, x);
    let landBase = 0;

    if (x < 1.35) {
      // Exponential mountain rise westward
      const west = clamp((1.18 - x) / 5.38, 0, 1);
      landBase = 0.04 + Math.pow(west, 1.65) * 1.95;

      // Primary alpine peak ridge on far left
      const peak1 = 0.92 * Math.exp(-(Math.pow((x + 3.65) / 0.78, 2) + Math.pow((z + 0.65) / 1.35, 2)));
      const peak2 = 0.76 * Math.exp(-(Math.pow((x + 3.45) / 0.85, 2) + Math.pow((z - 1.15) / 1.15, 2)));
      const peak3 = 0.48 * Math.exp(-(Math.pow((x + 2.55) / 0.95, 2) + Math.pow((z + 1.35) / 1.25, 2)));
      const foothill = 0.26 * Math.exp(-(Math.pow((x + 1.35) / 1.05, 2) + Math.pow((z - 1.35) / 1.15, 2)));

      // Multi-frequency rocky crag undulations
      const crags =
        (0.11 * Math.sin(x * 2.7 + z * 1.9) +
          0.065 * Math.cos(x * 5.1 - z * 3.8) +
          0.035 * Math.sin(x * 8.4 + z * 6.2)) *
        smoothstep(0.75, -2.5, x);

      landBase += peak1 + peak2 + peak3 + foothill + crags;
    }

    // Ocean bathymetry (continental shelf -> slope -> abyssal floor)
    const seaDepth =
      -0.06 -
      0.42 * smoothstep(1.12, 2.25, x) -
      0.52 * smoothstep(2.15, 3.95, x) +
      0.04 * Math.sin(x * 2.4 + z * 1.7);

    let y = landBase * (1 - coastFactor) + seaDepth * coastFactor;

    // Carve glacial valley & river channel + alpine lake basin
    if (x > -3.15 && x < 1.55) {
      const rz = getRiverZ(x);
      const rw = getRiverHalfWidth(x);
      const dz = Math.abs(z - rz);
      const carve = Math.exp(-Math.pow(dz / (rw * 1.22), 2));
      const valleyDepth =
        0.38 * smoothstep(-3.1, -2.1, x) * (1 - smoothstep(0.8, 1.55, x)) +
        0.16 * Math.exp(-Math.pow((x + 0.85) / 0.48, 2));
      y -= carve * valleyDepth;
    }

    // Keep wetland shelf gently near sea level around x in [0.45, 1.12]
    const wetlandMask =
      Math.exp(-Math.pow((x - 0.78) / 0.45, 2)) *
      Math.exp(-Math.pow((z - getRiverZ(0.78)) / 0.82, 2));
    y = y * (1 - wetlandMask * 0.48) + 0.03 * (wetlandMask * 0.48);

    return y;
  }

  // Water surface height along the river/lake channel
  function getRiverSurfaceY(x) {
    const rz = getRiverZ(x);
    const bed = getTerrainY(x, rz);
    return Math.max(BOUNDS.seaLevel + 0.015, bed + 0.085);
  }

  // Subsurface Water Table elevation Y(x, z): sits below land surface, meets sea level at coast
  function getWaterTableY(x, z) {
    const surf = getTerrainY(x, z);
    if (x >= BOUNDS.coastX) {
      return Math.min(BOUNDS.seaLevel, surf - 0.04);
    }
    const distInland = clamp(BOUNDS.coastX - x, 0, 5.4);
    // Smooth hydraulic head sloping down to sea level
    const head = 0.02 + Math.pow(distInland / 5.4, 1.25) * 0.62 - 0.04 * Math.cos(z * 0.9);
    // Keep safely underneath terrain except near river/spring where water table daylights
    return Math.min(head, surf - 0.16);
  }

  // Bottom of permeable sandstone aquifer (top of impermeable confining shale bed)
  function getAquiferBottomY(x, z) {
    const slope = -0.78 - 0.46 * smoothstep(-3.8, 3.6, x) + 0.05 * Math.sin(x * 1.3 + z * 0.8);
    const seaBed = getTerrainY(x, z);
    return Math.min(slope, seaBed - 0.22);
  }

  // Top of impermeable deep granite basement
  function getConfiningBottomY(x, z) {
    return Math.max(BOUNDS.bedrockBottom + 0.18, getAquiferBottomY(x, z) - 0.26);
  }

  // =========================================================================
  // ALL 12 STAGES OF THE COMPLETE WATER CYCLE — BASE-REALITY PHYSICS
  // =========================================================================
  const STEPS = [
    {
      id: 1,
      shortLabel: 'Rain Impact',
      phaseGroup: 'Precipitation',
      title: 'Precipitation & Raindrop Descent',
      layer: 'Fluid & Molecular Interface',
      scale: '10⁻³ m (0.5–5 mm Drops)',
      rate: '~4–9 m/s Terminal Velocity',
      flux: '~505,000 km³/yr Global Fall',
      diagTitle: 'OBLATE DROPLET AERODYNAMICS & H-BOND SKIN',
      diagScale: 'SCALE: 2 mm DROP / 10⁻¹⁰ m H-BONDS',
      color: '#38bdf8',
      hex: 0x38bdf8,
      anchor: [-1.18, 2.15, 0.28],
      camPos: [-0.25, 2.55, 4.15],
      camTarget: [-1.32, 1.98, 0.15],
      nextIds: [2, 3, 4, 7],
      summary:
        'Liquid drops and ice crystals plummet from cloud bases under Earth’s gravity. Contrary to cartoon teardrops, real raindrops are reshaped by competing quantum-origin surface tension and supersonic-scale cascades of air-molecule impacts until hydrodynamic instability shatters any drop wider than ~5 mm.',
      details: [
        '<strong>Surface Tension Skin:</strong> Interior H₂O molecules form transient hydrogen bonds in all directions, while surface molecules lack outer neighbors—pulling inward with 72.8 mN/m of free-energy tension that forces small (<1 mm) drops into tight spheres.',
        '<strong>Hamburger-Bun Deformation:</strong> Falling through N₂ and O₂ gas builds high stagnation pressure underneath the drop, flattening its base into an oblate spheroid. Above ~5–6 mm, upward air jets punch through the bottom (Rayleigh–Taylor instability), tearing the drop into smaller daughter drops.',
        '<strong>Natural Acidification in Flight:</strong> As drops sweep through air, atmospheric CO₂ diffuses across the gas-liquid interface and reacts with water (H₂O + CO₂ ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻), giving pristine rain a natural pH of ~5.6 before it ever touches rock or soil.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Canopy Splash',
      phaseGroup: 'Land Surface',
      title: 'Canopy Interception & Throughfall',
      layer: 'Surface Energy & Wetting',
      scale: '10⁻⁶ – 10⁻¹ m (Cuticle to Crown)',
      rate: '10–40% Rainfall Intercepted',
      flux: '~20,000 km³/yr Canopy Evap',
      diagTitle: 'HYDROPHOBIC CUTICLE CONTACT ANGLE & SPLASH',
      diagScale: 'SCALE: 10⁻⁶ m WAX CRYSTAL / H₂O DIPOLES',
      color: '#4ade80',
      hex: 0x4ade80,
      anchor: [-2.42, 1.44, 0.52],
      camPos: [-1.25, 2.15, 3.65],
      camTarget: [-2.35, 1.28, 0.45],
      nextIds: [4, 7, 9],
      summary:
        'Before rain ever strikes forest soil, billions of leaves, needles, and bark ridges intercept its kinetic punch. Water splits into three fates: direct re-evaporation from wet leaf films, gentle stemflow trickling down trunks, and larger coalesced gravity drips (throughfall) that spare soil from erosion.',
      details: [
        '<strong>Polar vs. Non-Polar Wetting:</strong> Plant leaves are coated in non-polar epicuticular wax alkanes. Because polar H₂O molecules attract each other via hydrogen bonds far more strongly than they attract non-polar wax via weak London dispersion forces, drops bead up at high contact angles.',
        '<strong>Kinetic Energy Dissipation:</strong> A 3 mm raindrop hits at ~8 m/s. Flexible petioles and leaf blades convert downward momentum into capillary surface ripples, elastic bending, and tiny splash micro-droplets—preventing bare soil aggregate pulverization.',
        '<strong>Rapid Canopy Recycling:</strong> Thin water films spread over vast leaf surface area (Leaf Area Index 4–10) sit directly inside turbulent wind shear, letting intercepted moisture evaporate rapidly back into the sky without ever reaching the ground.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Snow & Ice',
      phaseGroup: 'Cryosphere',
      title: 'Snowpack, Glaciers & Cryosphere Storage',
      layer: 'Crystalline Quantum Lattice',
      scale: '10⁻¹⁰ – 10⁴ m (Ice Ih to Glacier)',
      rate: 'Seasons to 10⁵ yr Residence',
      flux: '68.7% of Earth’s Freshwater',
      diagTitle: 'HEXAGONAL ICE Ih LATTICE & SUBLIMATION',
      diagScale: 'SCALE: 2.76 Å O–O LATTICE BOND',
      color: '#bae6fd',
      hex: 0xbae6fd,
      anchor: [-3.42, 2.26, -0.22],
      camPos: [-2.05, 3.15, 3.65],
      camTarget: [-3.32, 1.92, -0.25],
      nextIds: [7, 4, 10],
      summary:
        'At high elevations and latitudes, water locks into crystalline snowpacks and slowly creeping valley glaciers—acting as planetary water towers that meter out dry-season river flow. Some frozen molecules never melt at all, leaping straight from solid crystal to invisible vapor via sublimation.',
      details: [
        '<strong>Open Hexagonal Ice Ih Lattice:</strong> Below 0°C, oxygen’s sp³ electron geometry locks each H₂O molecule into four tetrahedral hydrogen bonds (109.5° crystal symmetry). The rigid hexagonal rings trap empty molecular voids, making ice ~9% less dense than liquid water.',
        '<strong>Basal Creep & Pressure Regelation:</strong> Under tens to hundreds of meters of glacial overburden, stress drives crystal dislocations along basal planes while pressure lowers the melting point at bedrock bumps—creating a thin lubricating melt film that lets solid ice flow downhill.',
        '<strong>Direct Sublimation:</strong> High-altitude dry winds and energetic solar photons can supply the full 2,838 kJ/kg (latent heat of fusion + vaporization) to knock vibrating lattice molecules directly into gas without passing through the liquid state.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Soil Pores',
      phaseGroup: 'Subsurface',
      title: 'Infiltration & Vadose Soil Capillarity',
      layer: 'Interfacial Electrochemistry',
      scale: '10⁻⁷ – 10⁻² m (Soil Micropores)',
      rate: '1–100 mm/hr Infiltration',
      flux: '~0.05% Fresh, Critical Bio-Hub',
      diagTitle: 'YOUNG–LAPLACE CAPILLARY MENISCI IN PORES',
      diagScale: 'SCALE: 10⁻⁵ m QUARTZ & CLAY PORES',
      color: '#f59e0b',
      hex: 0xf59e0b,
      anchor: [-2.12, 0.42, 2.26],
      camPos: [-2.18, 0.72, 4.95],
      camTarget: [-2.05, 0.34, 1.85],
      nextIds: [5, 6, 7],
      summary:
        'Water reaching the ground enters root tunnels and microscopic voids between sand, silt, and clay particles in the unsaturated (vadose) zone. Here, molecular adhesion battles gravity—holding a thin film of life-sustaining soil moisture while chemically dissolving rock into nutrients.',
      details: [
        '<strong>Electrostatic Adhesion & Matric Suction:</strong> Negatively charged oxygen atoms on silica (SiO₂) and clay surfaces strongly attract the positive hydrogen poles of H₂O. Inside micrometer pores, curved concave menisci create a Young–Laplace pressure deficit (ΔP = 2γ/r) that wicks water laterally and even upward.',
        '<strong>Infiltration Capacity & Richards Flow:</strong> Gravity pulls water downward through coarse macropores while capillary tension pulls it into tight dry micropores. When rainfall arrives faster than pores can conduct it, excess water ponds and escapes as surface runoff.',
        '<strong>Atomic Chemical Weathering:</strong> Hydrogen ions (H⁺) from dissolved carbonic acid exchange with cations in feldspar and carbonate mineral lattices, steadily dissolving solid rock into Ca²⁺, Mg²⁺, K⁺, and bicarbonate ions carried downstream.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Xylem Pump',
      phaseGroup: 'Biosphere',
      title: 'Root Uptake & Plant Transpiration',
      layer: 'Molecular Biophysics',
      scale: '10⁻⁹ – 10² m (Aquaporin to Redwood)',
      rate: '~1–45 m/hr Xylem Sap Ascent',
      flux: '~65,000 km³/yr Transpiration',
      diagTitle: 'COHESION–TENSION NEGATIVE PRESSURE COLUMN',
      diagScale: 'SCALE: 10⁻⁹ m AQUAPORIN / 10⁻⁵ m XYLEM',
      color: '#10b981',
      hex: 0x10b981,
      anchor: [-1.02, 1.06, 1.56],
      camPos: [0.18, 1.38, 4.15],
      camTarget: [-1.02, 0.78, 1.48],
      nextIds: [10, 9],
      summary:
        'Plants act as silent solar-powered geysers—pulling soil water up to 100+ meters high with zero moving parts and exhaling ~98% of it through leaf stomata into the sky. Across continents, biological transpiration recycles roughly half of all rain that falls over land.',
      details: [
        '<strong>Single-File Aquaporin Gates:</strong> In root cell membranes, hourglass-shaped aquaporin proteins use precisely positioned dipole fields to flip and shuttle single H₂O molecules one by one at ~10⁹/sec while sterically and electrostatically blocking protons (H⁺) and salts.',
        '<strong>Cohesion–Tension Under Negative Pressure:</strong> As vapor diffuses out of microscopic leaf stomata, nanometer menisci in mesophyll cell walls generate extreme negative pressure (−1 to −10 MPa). Unbroken hydrogen-bonded chains inside dead xylem conduits transmit this tension continuously down to the roots without snapping.',
        '<strong>Photolysis of Water:</strong> Inside leaf chloroplasts, Photosystem II harnesses solar photons to split ~1% of absorbed H₂O molecules (2H₂O → O₂ + 4H⁺ + 4e⁻), liberating the atmospheric oxygen we breathe and fixing hydrogen into living biomass.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Groundwater',
      phaseGroup: 'Subsurface',
      title: 'Deep Percolation, Aquifers & Springs',
      layer: 'Porous-Media Hydrogeology',
      scale: '10⁻⁴ – 10⁵ m (Pore Throats to Basins)',
      rate: 'mm/day to m/day (Darcy Creep)',
      flux: '30.1% of Earth’s Freshwater',
      diagTitle: 'LAMINAR DARCY FLOW THROUGH SATURATED ROCK',
      diagScale: 'SCALE: 10⁻³ m SANDSTONE GRAINS',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      anchor: [-0.35, -0.68, 2.34],
      camPos: [0.68, 0.22, 5.55],
      camTarget: [-0.32, -0.55, 1.42],
      nextIds: [7, 8],
      summary:
        'Water escaping past plant roots sinks under gravity until every rock pore is 100% full at the water table. Stored inside vast underground aquifers above impermeable shale and bedrock, groundwater creeps slowly for decades to millennia before feeding drought-resilient river springs and seeping directly into the ocean floor.',
      details: [
        '<strong>Creeping Stokes & Darcy Flow:</strong> Deep inside narrow sandstone throats, viscous drag against stationary mineral walls overwhelms fluid inertia (Reynolds number Re ≪ 1). Macroscopic velocity strictly follows Darcy’s Law (q = −K∇h), driven by hydraulic head gradients from high terrain to sea level.',
        '<strong>Artesian Springs & Baseflow:</strong> Where valleys slice below the water table—or where pressurized water confined beneath impermeable clay finds a fault—groundwater daylights as crystal-clear springs, sustaining rivers long after rain stops.',
        '<strong>Submarine Groundwater Discharge:</strong> Not all land water reaches the ocean via rivers: immense hidden volumes percolate beneath coastal beaches and discharge directly upward through the seabed into the continental shelf.'
      ]
    },
    {
      id: 7,
      shortLabel: 'Rivers & Lakes',
      phaseGroup: 'Surface Hydrology',
      title: 'Surface Runoff, Rivers, Lakes & Wetlands',
      layer: 'Turbulent Continuum Mechanics',
      scale: '10⁻¹ – 10⁶ m (Rills to Basins)',
      rate: '0.2–4 m/s Channel Flow',
      flux: '~45,500 km³/yr River Discharge',
      diagTitle: 'TURBULENT EDDY CASCADE & BEDLOAD SALTATION',
      diagScale: 'SCALE: 10⁻² – 10¹ m RIVER CHANNEL',
      color: '#0ea5e9',
      hex: 0x0ea5e9,
      anchor: [0.52, 0.36, -0.25],
      camPos: [1.15, 2.25, 3.65],
      camTarget: [0.22, 0.24, -0.22],
      nextIds: [8, 9, 4],
      summary:
        'When rain outpaces infiltration—or snowmelt and springs converge—water runs downhill across rills, mountain gorges, lakes, wetlands, and braided estuaries. Along the way, gravity-driven turbulence sculpts entire mountain ranges and carries dissolved minerals and organic carbon to the sea.',
      details: [
        '<strong>Kolmogorov Turbulence Cascade:</strong> Gravitational potential energy (mgh) converts into high-Reynolds-number Navier–Stokes flow. Large river vortices tear into smaller and smaller swirling eddies down to the millimeter Kolmogorov scale, where molecular viscosity finally converts motion into gentle warmth.',
        '<strong>Erosion & Helical Meandering:</strong> Bed shear stress (τ = ρgRS) lifts sand and pebbles into bouncing saltation. Around curves, centrifugal pressure gradients create corkscrew secondary currents that undercut outer banks and build inner sandbars.',
        '<strong>Lakes, Wetlands & Estuaries:</strong> Lakes and marshes dramatically increase residence time, letting suspended clays settle and microbial biofilms cycle nitrogen before freshwater overrides denser saltwater in a stratified estuarine wedge.'
      ]
    },
    {
      id: 8,
      shortLabel: 'Ocean Sink',
      phaseGroup: 'Marine Reservoir',
      title: 'Ocean Reservoir, Salinity & Thermohaline Mixing',
      layer: 'Ionic Solution & Geophysical Fluids',
      scale: '10⁻¹⁰ – 10⁷ m (Ion Shells to Gyres)',
      rate: '~3,200 yr Mean Residence',
      flux: '96.5% of All Water on Earth',
      diagTitle: 'POLAR HYDRATION SHELLS & SEA-SPRAY AEROSOLS',
      diagScale: 'SCALE: 10⁻⁹ m Na⁺/Cl⁻ HYDRATION',
      color: '#6366f1',
      hex: 0x6366f1,
      anchor: [2.62, -0.42, 2.12],
      camPos: [3.25, 0.22, 5.55],
      camTarget: [2.52, -0.38, 1.45],
      nextIds: [9],
      summary:
        'The global ocean holds 1.335 billion km³ of water—absorbing continental river discharge, submarine springs, and over three-quarters of Earth’s rainfall. Driven by wind stress and temperature-salinity density differences, vast currents mix heat across hemispheres while breaking waves seed the sky with future cloud nuclei.',
      details: [
        '<strong>Electrostatic Hydration Cages:</strong> Every dissolved Na⁺ and Cl⁻ ion from millennia of rock weathering is tightly wrapped by oriented polar H₂O molecules (oxygen lone pairs facing Na⁺; hydrogen poles facing Cl⁻). These strong ion-dipole bonds slightly suppress vapor pressure by ~2% compared to pure water.',
        '<strong>Thermohaline Density Engine:</strong> Cooling polar seas and rejecting brine during sea-ice formation create ultra-dense water parcels that sink kilometers down, driving the global conveyor belt that balances planetary climate.',
        '<strong>Bubble-Bursting Sea-Salt Factory:</strong> Breaking wave whitecaps trap air bubbles that burst at the surface, firing microscopic film and jet droplets skyward. As those droplets dry in marine air, they leave crystalline NaCl aerosols essential for nucleating future rainclouds.'
      ]
    },
    {
      id: 9,
      shortLabel: 'Evaporation',
      phaseGroup: 'Phase Transition',
      title: 'Solar Irradiance & Molecular Evaporation',
      layer: 'Quantum Statistical Mechanics',
      scale: '10⁻¹⁰ m (H-Bond Escape Barrier)',
      rate: '~434,000 km³/yr Ocean Evap',
      flux: '~86% of Atmospheric Moisture',
      diagTitle: 'MAXWELL–BOLTZMANN TAIL ESCAPE & LATENT HEAT',
      diagScale: 'SCALE: ~0.45 eV PER H₂O ESCAPE',
      color: '#fbbf24',
      hex: 0xfbbf24,
      anchor: [2.95, 0.78, 0.12],
      camPos: [3.85, 1.55, 3.95],
      camTarget: [2.75, 0.55, 0.05],
      nextIds: [10],
      summary:
        'Thermonuclear fusion in the Sun’s core sends photons racing 150 million km to warm Earth’s oceans, lakes, and wet land. At the surface, evaporation acts like a microscopic Maxwell’s demon—allowing only the fastest, most energetic water molecules to snap free of their hydrogen bonds and enter the sky.',
      details: [
        '<strong>Photon Absorption & Molecular Vibration:</strong> Solar visible and near-infrared photons penetrate the sunlit ocean layer, transferring electromagnetic energy into O–H stretching, H–O–H bending, and chaotic liquid molecular collisions.',
        '<strong>Maxwell–Boltzmann High-Energy Tail:</strong> Even well below 100°C boiling, thermal collisions randomly concentrate kinetic energy onto individual surface molecules. Once a molecule exceeds the ~44 kJ/mol (~0.45 eV) hydrogen-bond escape threshold, it snaps free into solitary gas flight.',
        '<strong>Invisible Battery of Latent Heat:</strong> Because the hottest molecules leave, the remaining ocean cools—while every gram of escaped water vapor stores 2,260 joules of latent heat inside its broken bond potential, powering hurricanes and thunderstorms days later.'
      ]
    },
    {
      id: 10,
      shortLabel: 'Updraft & Wind',
      phaseGroup: 'Atmosphere',
      title: 'Buoyant Ascent, Advection & Adiabatic Cooling',
      layer: 'Atmospheric Thermodynamics',
      scale: '10⁻⁸ – 10⁶ m (Mean Free Path to Jets)',
      rate: '−9.8°C/km Dry Adiabatic Cooling',
      flux: '9–10 Days Mean Vapor Lifetime',
      diagTitle: 'HUMID BUOYANCY (18u vs 28u) & P·dV EXPANSION',
      diagScale: 'SCALE: CLAUSIUS–CLAPEYRON SATURATION',
      color: '#a78bfa',
      hex: 0xa78bfa,
      anchor: [2.35, 2.24, -0.25],
      camPos: [3.45, 2.75, 4.15],
      camTarget: [2.05, 2.15, -0.22],
      nextIds: [11],
      summary:
        'Surprisingly, humid air is lighter than dry air. Warm moisture-laden plumes rise buoyantly while atmospheric rivers and onshore winds sweep trillions of tons of invisible vapor inland and force it up mountain slopes—cooling the gas via expansion until it hits saturation.',
      details: [
        '<strong>Molecular-Weight Buoyancy:</strong> By Avogadro’s Law, equal volumes of gas at the same T and P hold equal molecule counts. Replacing heavy N₂ (28 g/mol) and O₂ (32 g/mol) with light H₂O (18 g/mol) lowers air density, launching buoyant convective thermals.',
        '<strong>Expansion Work (Adiabatic Cooling):</strong> As a humid air parcel ascends into lower ambient pressure, it expands outward against surrounding air. Doing mechanical P·dV work drains internal molecular kinetic energy directly—cooling the parcel ~9.8°C per kilometer of lift without losing heat to space.',
        '<strong>Clausius–Clapeyron Cliff:</strong> Air’s equilibrium vapor capacity drops exponentially (~7% per °C of cooling). As rising vapor cools to its dew point at the Lifting Condensation Level (LCL), relative humidity crosses 100%.'
      ]
    },
    {
      id: 11,
      shortLabel: 'Cloud Condense',
      phaseGroup: 'Cloud Microphysics',
      title: 'Aerosol Nucleation & Cloud Formation',
      layer: 'Heterogeneous Nucleation & Optics',
      scale: '10⁻⁷ – 10⁻⁵ m (CCN to 15 µm Droplets)',
      rate: '+2,260 kJ/kg Latent Heat Release',
      flux: '~67% Global Cloud Cover',
      diagTitle: 'KÖHLER AEROSOL NUCLEATION & LATENT HEAT',
      diagScale: 'SCALE: 0.1 µm SALT CCN → 15 µm DROPLET',
      color: '#e2e8f0',
      hex: 0xe2e8f0,
      anchor: [0.68, 3.16, -0.18],
      camPos: [1.65, 3.55, 3.95],
      camTarget: [0.55, 3.08, -0.18],
      nextIds: [12, 10],
      summary:
        'Even at 100% humidity, pure water vapor refuses to condense in midair due to extreme microscopic surface curvature. Earth’s clouds only exist because trillions of floating sea-salt crystals, desert dust grains, and pollen specks act as molecular anchors where vapor snaps back into liquid—unleashing stored solar heat.',
      details: [
        '<strong>Beating the Kelvin Curvature Barrier:</strong> A newly formed nanometer droplet has such extreme surface curvature that surface molecules evaporate effortlessly—requiring ~400% humidity for pure nucleation. Hygroscopic Cloud Condensation Nuclei (CCN) dissolve solutes that lower vapor pressure (Köhler theory), triggering condensation at just ~100.2% RH.',
        '<strong>Latent Heat Turbocharger:</strong> Every vapor dipole snapping back into liquid hydrogen bonds dumps its stored 2,260 kJ/kg of latent heat into surrounding air molecules—warming the cloud core, cutting the cooling rate in half (~5°C/km), and supercharging towering vertical cloud growth.',
        '<strong>Why Clouds Gleam White:</strong> Once droplets grow to ~10–20 µm (much larger than 0.4–0.7 µm visible light wavelengths), Mie electromagnetic scattering deflects red, green, and blue photons equally in all directions—turning invisible vapor into dazzling white cloud decks.'
      ]
    },
    {
      id: 12,
      shortLabel: 'Rain Trigger',
      phaseGroup: 'Cloud Microphysics',
      title: 'Droplet Coalescence, Ice Growth & Rain Trigger',
      layer: 'Multiphase Phase Kinetics',
      scale: '10⁻⁵ – 10⁻³ m (10⁶× Volume Leap)',
      rate: '15–30 min Storm Trigger',
      flux: 'Closes the Loop → Stage 01',
      diagTitle: 'BERGERON–FINDEISEN ICE & COALESCENCE ENGINE',
      diagScale: 'SCALE: T < 0°C ICE VAPOR GRADIENT',
      color: '#c084fc',
      hex: 0xc084fc,
      anchor: [-1.32, 3.56, -0.18],
      camPos: [-0.28, 3.95, 4.15],
      camTarget: [-1.38, 3.42, -0.18],
      nextIds: [1],
      summary:
        'A typical cloud droplet is a million times too small in volume to survive the fall to Earth—it simply floats on gentle updrafts. Before rain can fall, two dramatic quantum and hydrodynamic growth engines rapidly fuse millions of microscopic droplets into heavy raindrops and snowflakes—restarting Step 1.',
      details: [
        '<strong>Wegener–Bergeron–Findeisen Ice Engine:</strong> Between 0°C and −40°C, cloud droplets stay supercooled liquid until Ice-Nucleating Particles (mineral dust or biogenic proteins) trigger crystallization. Because H₂O bonds tighter in ice than liquid, equilibrium vapor pressure is lower over ice—causing supercooled droplets to evaporate while vapor rushes onto rapidly growing dendritic snowflakes.',
        '<strong>Collision–Coalescence Cascade:</strong> Slightly larger droplets fall faster than tiny neighbors, sweeping them out of their aerodynamic wake. Short-range van der Waals forces rupture the intervening air film on contact, doubling mass repeatedly until gravity defeats the updraft.',
        '<strong>Melting Line & Electrostatic Separation:</strong> As heavy graupel and snowflakes plunge across the 0°C isotherm, ice crystals melt into liquid raindrops (or stay snow over frigid peaks). Collisions between rising ice crystals and falling graupel even strip electrons, charging storm clouds for lightning—as rain pours back down into Step 1.'
      ]
    }
  ];

  // =========================================================================
  // INTERLOCKING 3D CAUSAL PATHWAYS (MAIN HYDROLOGICAL LOOP + SUB-LOOPS)
  // =========================================================================
  const PATHWAYS = [
    // Main Precipitation -> Forest Canopy (1 -> 2)
    {
      from: 1,
      to: 2,
      isMain: true,
      color: 0x38bdf8,
      speed: 0.34,
      pulses: 3,
      points: [
        [-1.35, 2.55, 0.25],
        [-1.92, 2.02, 0.42],
        [-2.38, 1.48, 0.52]
      ]
    },
    // Snowfall onto Alpine Glacier (12 -> 3)
    {
      from: 12,
      to: 3,
      isMain: true,
      color: 0xbae6fd,
      speed: 0.24,
      pulses: 3,
      points: [
        [-1.78, 3.35, -0.18],
        [-2.75, 2.95, -0.22],
        [-3.42, 2.34, -0.22]
      ]
    },
    // Canopy Throughfall -> Vadose Soil Infiltration (2 -> 4)
    {
      from: 2,
      to: 4,
      isMain: true,
      color: 0x4ade80,
      speed: 0.28,
      pulses: 3,
      points: [
        [-2.42, 1.38, 0.56],
        [-2.28, 0.92, 1.48],
        [-2.12, 0.46, 2.22]
      ]
    },
    // Canopy Direct Re-Evaporation Sub-loop (2 -> 10)
    {
      from: 2,
      to: 10,
      isMain: false,
      color: 0x86efac,
      speed: 0.2,
      pulses: 2,
      points: [
        [-2.35, 1.56, 0.45],
        [-1.35, 2.28, -0.65],
        [0.45, 2.68, -0.95],
        [1.95, 2.42, -0.55]
      ]
    },
    // Glacial Melt -> Mountain Stream & River (3 -> 7)
    {
      from: 3,
      to: 7,
      isMain: true,
      color: 0x7dd3fc,
      speed: 0.25,
      pulses: 3,
      points: [
        [-3.25, 2.15, -0.22],
        [-2.25, 1.25, -0.35],
        [-1.05, 0.48, -0.32],
        [0.18, 0.32, -0.28]
      ]
    },
    // Glacial Sublimation Sub-loop (3 -> 12)
    {
      from: 3,
      to: 12,
      isMain: false,
      color: 0xe0f2fe,
      speed: 0.18,
      pulses: 2,
      points: [
        [-3.52, 2.42, -0.25],
        [-3.25, 3.35, -0.45],
        [-1.65, 3.65, -0.25]
      ]
    },
    // Soil Moisture -> Root Uptake & Xylem Transpiration (4 -> 5)
    {
      from: 4,
      to: 5,
      isMain: true,
      color: 0xf59e0b,
      speed: 0.26,
      pulses: 3,
      points: [
        [-2.05, 0.42, 2.18],
        [-1.55, 0.36, 1.92],
        [-1.08, 0.52, 1.62],
        [-1.02, 1.02, 1.56]
      ]
    },
    // Plant Transpiration -> Atmospheric Vapor Updraft (5 -> 11)
    {
      from: 5,
      to: 11,
      isMain: true,
      color: 0x10b981,
      speed: 0.24,
      pulses: 3,
      points: [
        [-1.02, 1.18, 1.52],
        [-0.55, 2.02, 1.02],
        [0.14, 2.78, 0.32],
        [0.62, 3.12, -0.15]
      ]
    },
    // Vadose Soil -> Deep Aquifer Percolation (4 -> 6)
    {
      from: 4,
      to: 6,
      isMain: true,
      color: 0xfbbf24,
      speed: 0.2,
      pulses: 3,
      points: [
        [-2.08, 0.35, 2.26],
        [-1.65, -0.25, 2.32],
        [-0.98, -0.62, 2.34],
        [-0.38, -0.68, 2.34]
      ]
    },
    // Groundwater Artesian Spring -> River Baseflow (6 -> 7)
    {
      from: 6,
      to: 7,
      isMain: false,
      color: 0x2dd4bf,
      speed: 0.22,
      pulses: 2,
      points: [
        [-0.35, -0.64, 2.25],
        [-0.22, -0.22, 1.15],
        [0.12, 0.26, -0.18]
      ]
    },
    // Submarine Groundwater Discharge -> Ocean Basin (6 -> 8)
    {
      from: 6,
      to: 8,
      isMain: true,
      color: 0x2dd4bf,
      speed: 0.19,
      pulses: 3,
      points: [
        [-0.25, -0.72, 2.32],
        [0.85, -0.82, 2.28],
        [1.82, -0.72, 2.22],
        [2.56, -0.45, 2.12]
      ]
    },
    // Surface River, Lake & Estuary -> Ocean Sink (7 -> 8)
    {
      from: 7,
      to: 8,
      isMain: true,
      color: 0x0ea5e9,
      speed: 0.3,
      pulses: 3,
      points: [
        [0.25, 0.32, -0.26],
        [0.92, 0.08, -0.02],
        [1.72, -0.08, 0.92],
        [2.58, -0.38, 2.04]
      ]
    },
    // Ocean Mixing & Surface Warming -> Solar Evaporation (8 -> 9)
    {
      from: 8,
      to: 9,
      isMain: true,
      color: 0x6366f1,
      speed: 0.26,
      pulses: 3,
      points: [
        [2.68, -0.35, 2.02],
        [3.15, -0.05, 1.15],
        [2.98, 0.72, 0.16]
      ]
    },
    // Solar Evaporation -> Buoyant Ascent & Advection (9 -> 10)
    {
      from: 9,
      to: 10,
      isMain: true,
      color: 0xfbbf24,
      speed: 0.3,
      pulses: 3,
      points: [
        [2.95, 0.85, 0.08],
        [2.88, 1.58, -0.14],
        [2.38, 2.22, -0.24]
      ]
    },
    // Adiabatic Cooling & Onshore Wind -> Cloud Condensation (10 -> 11)
    {
      from: 10,
      to: 11,
      isMain: true,
      color: 0xa78bfa,
      speed: 0.3,
      pulses: 3,
      points: [
        [2.32, 2.28, -0.24],
        [1.62, 2.86, -0.22],
        [0.74, 3.16, -0.18]
      ]
    },
    // Cloud Growth & Orographic Lift -> Coalescence & Rain Trigger (11 -> 12)
    {
      from: 11,
      to: 12,
      isMain: true,
      color: 0xe2e8f0,
      speed: 0.28,
      pulses: 3,
      points: [
        [0.62, 3.18, -0.18],
        [-0.32, 3.55, -0.18],
        [-1.28, 3.56, -0.18]
      ]
    },
    // Rain Trigger -> Precipitation Descent (12 -> 1) — CLOSING THE MACRO LOOP
    {
      from: 12,
      to: 1,
      isMain: true,
      color: 0xc084fc,
      speed: 0.36,
      pulses: 3,
      points: [
        [-1.32, 3.50, -0.14],
        [-1.24, 2.88, 0.08],
        [-1.18, 2.20, 0.26]
      ]
    },
    // Direct Rain -> Overland Surface Runoff (1 -> 7)
    {
      from: 1,
      to: 7,
      isMain: false,
      color: 0x38bdf8,
      speed: 0.32,
      pulses: 2,
      points: [
        [-1.14, 2.08, 0.24],
        [-0.58, 1.15, -0.02],
        [0.18, 0.42, -0.26]
      ]
    }
  ];

  return {
    BOUNDS,
    clamp,
    smoothstep,
    getRiverZ,
    getRiverHalfWidth,
    getTerrainY,
    getRiverSurfaceY,
    getWaterTableY,
    getAquiferBottomY,
    getConfiningBottomY,
    STEPS,
    PATHWAYS
  };
})();
