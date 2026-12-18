/* ============================================================================
   GPS: RELATIVITY IN YOUR POCKET — 6-STAGE POSITIONING LOOP DATA
   Satellite clocks, light-speed timing, and ground-station relativity corrections
   ============================================================================ */

window.GPS_RELATIVITY_DATA = (() => {
  const C_M_S = 299792458;
  const EARTH_RADIUS_KM = 6371;
  const GPS_ALTITUDE_KM = 20180;
  const GPS_ORBIT_RADIUS_KM = EARTH_RADIUS_KM + GPS_ALTITUDE_KM;
  const GPS_SPEED_KM_S = 3.874;
  const GPS_PERIOD_HOURS = 11.967;
  const SR_US_PER_DAY = -7.2;
  const GR_US_PER_DAY = 45.7;
  const NET_US_PER_DAY = 38.5;
  const FACTORY_MHZ = 10.22999999543;
  const NOMINAL_MHZ = 10.23;
  const RANGE_ERROR_KM_PER_DAY = (NET_US_PER_DAY * 1e-6) * (C_M_S / 1000);

  const STEPS = [
    {
      id: 1,
      shortLabel: 'Atomic Clock',
      phaseGroup: 'Orbit Timebase',
      title: 'Satellite Atomic Clock',
      layer: 'Quantum Hyperfine Timebase',
      scale: '10⁻¹⁰ m (Cs / Rb atoms)',
      rate: '10.23 MHz GPS timebase',
      flux: '~38.5 μs/day net relativity gain',
      diagTitle: 'CESIUM / RUBIDIUM HYPERFINE CLOCK TICK',
      diagScale: 'SCALE: 9.19 GHz Cs · GPS 10.23 MHz DIVIDER',
      color: '#38bdf8',
      hex: 0x38bdf8,
      nextIds: [2],
      summary:
        'Each GPS satellite carries redundant cesium and rubidium atomic clocks. They do not tick “Earth seconds.” In medium Earth orbit the clocks run fast relative to identical clocks on the ground, so the constellation is a relativity experiment that your phone uses every second.',
      details: [
        '<strong>Hyperfine tick:</strong> A cesium clock counts the 9,192,631,770 Hz transition between two hyperfine levels of ¹³³Cs. Rubidium clocks on GPS use a similar atomic resonance, then divide down to the 10.23 MHz GPS timebase.',
        '<strong>Factory offset:</strong> Before launch, the satellite oscillator is set to 10.22999999543 MHz instead of 10.23 MHz. Once the craft is in orbit, relativity speeds the clock up until Earth observers see the nominal rate.',
        '<strong>Redundancy:</strong> A Block IIF / GPS III satellite typically flies multiple clocks. Ground control selects the healthiest timebase and models the rest, because a 1 nanosecond clock error is already ~30 cm of range error.'
      ]
    },
    {
      id: 2,
      shortLabel: 'Light-Speed Signal',
      phaseGroup: 'Radio Propagation',
      title: 'Timestamped Radio Signal at Light Speed',
      layer: 'Electromagnetic Wave at c',
      scale: 'L1 = 1575.42 MHz · ~20,000 km path',
      rate: 'c = 299,792,458 m/s',
      flux: '~67–86 ms one-way flight time',
      diagTitle: 'PRN CODE RIDING AN L-BAND CARRIER AT c',
      diagScale: 'SCALE: 19 cm WAVELENGTH · 67 ms FLIGHT',
      color: '#2dd4bf',
      hex: 0x2dd4bf,
      nextIds: [3],
      summary:
        'The satellite stamps a navigation message onto a spread-spectrum radio signal and transmits it toward Earth. The wave travels at light speed, so the arrival delay is a direct ruler: distance = c × travel time. That only works if the timestamp is honest.',
      details: [
        '<strong>PRN ranging code:</strong> Each satellite broadcasts a unique pseudorandom noise (PRN) sequence. Your receiver generates the same sequence and slides it in time until the bits lock — that slide is the measured delay.',
        '<strong>Light-speed ruler:</strong> Radio waves are electromagnetic loops of changing E and B fields. In vacuum they advance at c, so 1 microsecond of delay is 299.8 meters of range, and 1 nanosecond is 30 centimeters.',
        '<strong>Atmosphere tax:</strong> The ionosphere and troposphere slow and bend the wave. Dual-frequency receivers and models peel most of that delay off so the remaining time is geometric path length.'
      ]
    },
    {
      id: 3,
      shortLabel: 'Phone Fix',
      phaseGroup: 'Receiver Solve',
      title: 'Phone Times the Delays and Solves Position',
      layer: 'Trilateration + Clock Bias',
      scale: 'Pocket receiver · 4+ satellites',
      rate: '1 ns ≈ 30 cm range',
      flux: 'x, y, z, and receiver clock bias',
      diagTitle: 'FOUR LIGHT-SPHERES INTERSECT AT THE PHONE',
      diagScale: 'SCALE: PSEUDORANGE SPHERES · 4 UNKNOWNS',
      color: '#a78bfa',
      hex: 0xa78bfa,
      nextIds: [4],
      summary:
        'Your phone is a cheap clock listening to expensive ones. It measures how late each satellite’s code arrives, converts those delays into ranges, and solves for four unknowns at once: three position coordinates and the phone’s own clock offset.',
      details: [
        '<strong>Four satellites, four unknowns:</strong> Three ranges would place you on Earth if every clock were perfect. The phone clock is not perfect, so a fourth satellite is required to solve the common time bias along with latitude, longitude, and altitude.',
        '<strong>Pseudorange:</strong> The raw measurement is (receive time − transmit time) × c. That includes the phone clock error, satellite clock error, and atmosphere. Navigation messages supply satellite position and clock corrections so the solver can peel those terms away.',
        '<strong>Geometry matters:</strong> Satellites spread across the sky give a tight intersection. Clustered satellites stretch the error ellipsoid — the same clocks, worse geometry, worse fix.'
      ]
    },
    {
      id: 4,
      shortLabel: 'Ground Compare',
      phaseGroup: 'Control Segment',
      title: 'Ground Stations Compare Satellite Clocks to Earth Clocks',
      layer: 'Control-Segment Metrology',
      scale: 'Global monitor network',
      rate: 'Continuous clock & orbit fits',
      flux: 'Earth time vs. orbit time',
      diagTitle: 'MONITOR STATION COMPARES TWO TIMEBASES',
      diagScale: 'SCALE: GROUND MASER vs SATELLITE CLOCK',
      color: '#fbbf24',
      hex: 0xfbbf24,
      nextIds: [5],
      summary:
        'GPS is not only satellites and phones. Ground antennas track every craft, compare its clock to Earth time standards, and fit the orbit. That comparison is how the system sees relativity drift instead of letting it hide inside the navigation message.',
      details: [
        '<strong>Monitor stations:</strong> A worldwide network receives the same L-band signals your phone hears, but with surveyed antennas and hydrogen-maser clocks. Residuals reveal clock error and orbit error separately.',
        '<strong>Earth time:</strong> GPS Time is steered to stay close to UTC, without leap seconds. Ground clocks realize that paper timescale; satellite clocks are measured against it on every pass.',
        '<strong>What “compare” means:</strong> If a satellite clock is 10 nanoseconds off, the station sees a 3 meter range bias. Relativity would add tens of microseconds per day if nobody watched — kilometers of range error, not meters.'
      ]
    },
    {
      id: 5,
      shortLabel: 'Relativity Drift',
      phaseGroup: 'Spacetime Rates',
      title: 'Relativity Drift: ~38 μs/day Fast',
      layer: 'Special + General Relativity',
      scale: 'Orbit 3.87 km/s · weaker gravity',
      rate: 'SR −7.2 μs/day · GR +45.7 μs/day',
      flux: 'Net +38.5 μs/day · ~11.5 km/day range',
      diagTitle: 'VELOCITY SLOWS THE CLOCK; ALTITUDE SPEEDS IT',
      diagScale: 'SCALE: −7.2 + 45.7 = +38.5 μs/DAY',
      color: '#fb7185',
      hex: 0xfb7185,
      nextIds: [6],
      summary:
        'Time really runs at different speeds in orbit. Special relativity slows a moving clock by about 7.2 microseconds per day. General relativity speeds a clock in weaker gravity by about 45.7 microseconds per day. The satellite wins: it runs ~38 microseconds per day fast.',
      details: [
        '<strong>Special relativity:</strong> GPS satellites move at ~3.87 km/s. A moving clock ticks slower by the Lorentz factor. Over one day that is about −7.2 microseconds versus a clock at rest on Earth.',
        '<strong>General relativity:</strong> Gravity is weaker 20,180 km up, so the orbiting clock is higher in Earth’s gravitational well and ticks faster. That gain is about +45.7 microseconds per day.',
        '<strong>Uncorrected cost:</strong> 38.5 μs × c ≈ 11.5 km of range error per day. A phone that trusted uncorrected satellite time would walk off the map within minutes. Relativity is not a textbook footnote here — it is a positioning requirement.'
      ]
    },
    {
      id: 6,
      shortLabel: 'Uplink Fix',
      phaseGroup: 'Closed Loop',
      title: 'Uplink Corrections Close the Clock Loop',
      layer: 'Navigation Upload',
      scale: 'S-band / crosslink updates',
      rate: 'Clock polynomial + relativity terms',
      flux: 'Corrected timebase → next timestamp',
      diagTitle: 'GROUND UPLINK REWRITES THE SATELLITE CLOCK MODEL',
      diagScale: 'SCALE: af0 / af1 / af2 + ECCENTRICITY TERM',
      color: '#34d399',
      hex: 0x34d399,
      nextIds: [1],
      summary:
        'Ground control uplinks clock polynomials, orbit ephemerides, and relativity terms. The satellite applies them, stamps the next navigation message with corrected time, and the positioning loop starts again. Your pocket fix exists because that loop never stops.',
      details: [
        '<strong>Broadcast clock model:</strong> Each satellite sends af0, af1, and af2 — bias, drift, and drift-rate — plus a relativistic eccentricity correction. The phone applies those numbers before it trusts a timestamp.',
        '<strong>Two layers of correction:</strong> The factory frequency offset handles the average 38 μs/day. Live uploads handle the remaining clock wander, orbit error, and the small extra relativity term from orbital eccentricity.',
        '<strong>Loop closed:</strong> Corrected satellite clock → timestamped radio signal → phone fix → ground comparison → relativity residual → uplink → satellite clock. Break any arrow and the map in your pocket drifts.'
      ]
    }
  ];

  return {
    C_M_S,
    EARTH_RADIUS_KM,
    GPS_ALTITUDE_KM,
    GPS_ORBIT_RADIUS_KM,
    GPS_SPEED_KM_S,
    GPS_PERIOD_HOURS,
    SR_US_PER_DAY,
    GR_US_PER_DAY,
    NET_US_PER_DAY,
    FACTORY_MHZ,
    NOMINAL_MHZ,
    RANGE_ERROR_KM_PER_DAY,
    STEPS
  };
})();
