/* ============================================================================
   WIND INSTRUMENTS — ACCURATE, 100% CONNECTED 3D BRASS INSTRUMENT BUILDERS
   1.0 Three.js unit = 1.00 meter.
   Uses the shared high-detail human model (window.REALITY_HUMAN) and exact
   2-link fingertip-contact IK so every tube connects flush with brazed
   ferrules and every finger rests on its true physical valve/slide/bell target!
   ============================================================================ */

window.WIND_BUILDERS = (() => {
  // ---------------------------------------------------------------------------
  // SHARED BRASS MATERIALS & PRECISION GEOMETRY HELPERS
  // ---------------------------------------------------------------------------
  function createBrassMaterials(THREE, brassHex = 0xebb954, silverHex = 0xdde7f5) {
    const brass = new THREE.MeshStandardMaterial({
      color: brassHex,
      metalness: 0.88,
      roughness: 0.21,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide
    });
    const brassInner = new THREE.MeshStandardMaterial({
      color: 0xd99b26,
      metalness: 0.82,
      roughness: 0.28,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide
    });
    const silver = new THREE.MeshStandardMaterial({
      color: silverHex,
      metalness: 0.92,
      roughness: 0.15,
      transparent: true,
      opacity: 0.98,
      side: THREE.DoubleSide
    });
    const mouthpieceMat = new THREE.MeshStandardMaterial({
      color: 0xe6effa,
      metalness: 0.90,
      roughness: 0.14,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide
    });
    const pearl = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.15,
      roughness: 0.18,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.14
    });
    const edgeWire = new THREE.LineBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.16
    });
    return { brass, brassInner, silver, mouthpieceMat, pearl, edgeWire };
  }

  // Smooth flared hyperbolic-Bessel bell LatheGeometry (starts at z=0, opens along -Z)
  function createFlaredBellGeo(THREE, length, rStart, rEnd, power = 3.2, radialSegs = 40, lenSegs = 28) {
    const pts = [];
    for (let i = 0; i <= lenSegs; i++) {
      const u = i / lenSegs;
      const flare = Math.pow(u, power) + 0.18 * Math.pow(u, 1.35);
      const r = rStart + (rEnd - rStart) * (flare / 1.18);
      pts.push(new THREE.Vector2(r, u * length));
    }
    // Authentic rolled wire bead at bell rim
    pts.push(new THREE.Vector2(rEnd + 0.0024, length));
    pts.push(new THREE.Vector2(rEnd + 0.0024, length - 0.0038));
    const geo = new THREE.LatheGeometry(pts, radialSegs);
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  // Hollow anatomically-profiled brass mouthpiece (shows true cup cavity, throat & backbore!)
  function createHollowMouthpieceGeo(THREE, profile = 'cup', rimRadius = 0.009, length = 0.078) {
    const rimOuter = rimRadius + 0.0034;
    const throatR = profile === 'deep-bowl' ? 0.0046 : profile === 'funnel' ? 0.0034 : 0.0030;
    const cupDepth = profile === 'deep-bowl' ? 0.028 : profile === 'funnel' ? 0.026 : 0.019;
    const wall = 0.0018;

    // Trace OUTSIDE wall from rim -> shank tip -> INSIDE backbore -> throat -> cup interior -> rim!
    const pts = [];
    pts.push(new THREE.Vector2(rimRadius, 0.0));
    pts.push(new THREE.Vector2(rimOuter, 0.0012));
    pts.push(new THREE.Vector2(rimOuter, 0.0052));
    pts.push(new THREE.Vector2(rimRadius + 0.002, cupDepth * 0.65));
    pts.push(new THREE.Vector2(throatR + 0.0028, cupDepth + 0.004));
    pts.push(new THREE.Vector2(throatR + 0.0022, length));
    // Inner bore returning back to rim
    pts.push(new THREE.Vector2(throatR + 0.0012, length));
    pts.push(new THREE.Vector2(throatR, cupDepth));
    if (profile === 'funnel') {
      pts.push(new THREE.Vector2(rimRadius * 0.68, cupDepth * 0.45));
    } else if (profile === 'cup') {
      pts.push(new THREE.Vector2(rimRadius * 0.88, cupDepth * 0.72));
    } else {
      pts.push(new THREE.Vector2(rimRadius * 0.84, cupDepth * 0.58));
    }
    pts.push(new THREE.Vector2(rimRadius, 0.0012));

    const geo = new THREE.LatheGeometry(pts, 28);
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  // Brazed brass/silver ferrule sleeve connecting any two tubing segments cleanly
  function addFerrule(THREE, parent, pos, axisDir, radius, len, mat) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 14), mat);
    mesh.position.copy(pos);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), axisDir.clone().normalize());
    parent.add(mesh);
    return mesh;
  }

  // Structural brace pillar connecting two 3D points cleanly
  function addBrace(THREE, parent, pA, pB, radius, mat) {
    const dir = new THREE.Vector3().subVectors(pB, pA);
    const len = dir.length();
    if (len < 1e-4) return null;
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 8), mat);
    mesh.position.copy(pA).add(pB).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    parent.add(mesh);
    return mesh;
  }

  // Variable-radius smoothly tapered tube along any CatmullRomCurve3
  function buildTaperedTube(THREE, curve, segs, radSegs, radiusFn) {
    const frames = curve.computeFrenetFrames(segs, false);
    const positions = [];
    const indices = [];

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const center = curve.getPointAt(u);
      const N = frames.normals[i];
      const B = frames.binormals[i];
      const r = radiusFn(u);

      for (let j = 0; j <= radSegs; j++) {
        const theta = (j / radSegs) * Math.PI * 2;
        const sin = Math.sin(theta);
        const cos = -Math.cos(theta);
        positions.push(
          center.x + r * (cos * N.x + sin * B.x),
          center.y + r * (cos * N.y + sin * B.y),
          center.z + r * (cos * N.z + sin * B.z)
        );
      }
    }

    const row = radSegs + 1;
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < radSegs; j++) {
        const a = i * row + j;
        const b = (i + 1) * row + j;
        const c = (i + 1) * row + (j + 1);
        const d = i * row + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Internal 3D standing-wave pressure nodes (sized cleanly inside true 12-14 mm brass bore)
  function createStandingWaveVisual(THREE, segCount = 52) {
    const group = new THREE.Group();
    const beads = [];
    const ringGeo = new THREE.SphereGeometry(0.0044, 10, 8);

    for (let i = 0; i < segCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      group.add(mesh);
      beads.push({ mesh, mat, u: i / (segCount - 1) });
    }

    const colPos = new THREE.Color(0xfde047);
    const colNeg = new THREE.Color(0x38bdf8);
    const colNode = new THREE.Color(0x334155);

    function updateWave(curve, partial, simTime, isXRay, radiusBoost = 1.0) {
      if (!curve) return;
      const k = (Math.max(2, partial || 4) - 0.5) * Math.PI;
      const phaseT = Math.cos(simTime * (7.5 + (partial || 4) * 1.1));

      beads.forEach((b) => {
        const pt = curve.getPointAt(b.u);
        b.mesh.position.copy(pt);
        const pressure = Math.cos(k * b.u) * phaseT;
        const absP = Math.abs(pressure);
        const scale = (0.36 + absP * 0.96) * radiusBoost * (isXRay ? 1.12 : 0.74);
        b.mesh.scale.setScalar(scale);

        if (absP < 0.16) {
          b.mat.color.copy(colNode);
          b.mat.opacity = isXRay ? 0.22 : 0.08;
        } else {
          b.mat.color.copy(pressure > 0 ? colPos : colNeg);
          b.mat.opacity = (isXRay ? 0.88 : 0.34) * (0.35 + absP * 0.65);
        }
      });
    }

    return { group, updateWave };
  }

  // Wrapper around shared human model for Wind Instruments
  function buildMusician(THREE) {
    return window.REALITY_HUMAN.buildHuman(THREE, {
      mode: 'wind',
      showEarsDetail: true,
      showOpticDetail: false,
      showAirParticles: true
    });
  }

  // ===========================================================================
  // 1. DOUBLE FRENCH HORN (GEYER-WRAP F / B♭) — 100% CONNECTED CIRCUIT
  //    Every tube connects flush into a brazed ferrule or rotor port!
  //    Left hand fingertips land directly on Spatulas 1-2-3, Thumb on B♭ trigger,
  //    Pinky inside Pinky Hook; Right hand flat-blade seated inside 31 cm bell!
  // ===========================================================================
  function buildFrenchHorn(THREE, inst, ANATOMY) {
    const root = new THREE.Group();
    const mats = createBrassMaterials(THREE, inst.brassColor, inst.silverTrimColor);
    const MOUTH = new THREE.Vector3(...ANATOMY.mouth);

    // 1. Hollow Conical Funnel Mouthpiece right against lips!
    const mpGroup = new THREE.Group();
    mpGroup.position.copy(MOUTH);
    mpGroup.rotation.set(-0.22, 0.14, 0);
    root.add(mpGroup);
    const mpMesh = new THREE.Mesh(createHollowMouthpieceGeo(THREE, 'funnel', 0.0088, 0.068), mats.mouthpieceMat);
    mpGroup.add(mpMesh);

    // 2. Main Double-Horn Hoop Frame positioned ergonomically in front of chest
    const hoopGroup = new THREE.Group();
    hoopGroup.position.set(0.015, 0.585, -0.265);
    hoopGroup.rotation.set(0.14, -0.46, -0.10);
    root.add(hoopGroup);

    root.updateMatrixWorld(true);
    const worldToHoop = new THREE.Matrix4().copy(hoopGroup.matrixWorld).invert();
    const mpEndWorld = new THREE.Vector3(0, 0, -0.064).applyMatrix4(mpGroup.matrixWorld);
    const mpEndLocal = mpEndWorld.clone().applyMatrix4(worldToHoop);
    const mpDirLocal = new THREE.Vector3(0, 0, -1)
      .transformDirection(mpGroup.matrixWorld)
      .transformDirection(worldToHoop)
      .normalize();

    // Receiver sleeve where mouthpiece shank plugs cleanly into leadpipe!
    addFerrule(THREE, hoopGroup, mpEndLocal, mpDirLocal, 0.0066, 0.022, mats.silver);

    // 4 In-Line Geyer Rotary Valve Casings positioned cleanly on upper-left interior of hoop
    const valveCenters = [
      new THREE.Vector3(-0.068,  0.048, 0.012), // V1 (Index)
      new THREE.Vector3(-0.056,  0.016, 0.012), // V2 (Middle)
      new THREE.Vector3(-0.044, -0.016, 0.012), // V3 (Ring)
      new THREE.Vector3(-0.032, -0.048, 0.012)  // V4 (Thumb B♭ Change Rotor!)
    ];
    const rValve = 0.0135;

    // A. LEADPIPE -> MAIN TUNING SLIDE -> DIRECTLY INTO VALVE 1 INTAKE PORT (100% connected!)
    const leadpipePts = [
      mpEndLocal,
      mpEndLocal.clone().addScaledVector(mpDirLocal, 0.035),
      new THREE.Vector3(-0.095,  0.148, 0.016),
      new THREE.Vector3(-0.156,  0.062, 0.008),
      new THREE.Vector3(-0.154, -0.052, 0.004),
      new THREE.Vector3(-0.088, -0.136, 0.008), // Bottom-left sweep
      new THREE.Vector3( 0.012, -0.132, 0.014), // Main tuning slide bow
      new THREE.Vector3( 0.045, -0.096, 0.014),
      new THREE.Vector3(-0.012, -0.058, 0.014),
      new THREE.Vector3(-0.095,  0.012, 0.014), // Rising cleanly into V1 left port!
      valveCenters[0].clone().add(new THREE.Vector3(-0.006, 0.002, 0.002))
    ];
    const leadCurve = new THREE.CatmullRomCurve3(leadpipePts);
    const leadGeo = buildTaperedTube(THREE, leadCurve, 72, 12, (u) => 0.0046 + u * 0.0022);
    hoopGroup.add(new THREE.Mesh(leadGeo, mats.brass));
    // Silver main tuning slide ferrules on the lower bow
    addFerrule(THREE, hoopGroup, leadCurve.getPointAt(0.56), leadCurve.getTangentAt(0.56), 0.0074, 0.014, mats.silver);
    addFerrule(THREE, hoopGroup, leadCurve.getPointAt(0.74), leadCurve.getTangentAt(0.74), 0.0074, 0.014, mats.silver);

    // B. 4 IN-LINE GEYER ROTOR CASINGS + KNUCKLE TUBES + STACKED F & B♭ VALVE LOOPS!
    const rotors = [];
    const spatulas = [];
    const linkageRods = [];
    const valveLoopMats = [];

    valveCenters.forEach((vc, idx) => {
      const isThumb = idx === 3;
      const casing = new THREE.Mesh(
        new THREE.CylinderGeometry(rValve, rValve, 0.030, 18),
        isThumb ? mats.silver : mats.brass
      );
      casing.rotation.x = Math.PI * 0.5;
      casing.position.copy(vc);
      hoopGroup.add(casing);

      // End caps
      const capF = new THREE.Mesh(new THREE.CylinderGeometry(rValve * 0.92, rValve * 0.92, 0.004, 16), mats.silver);
      capF.rotation.x = Math.PI * 0.5;
      capF.position.set(vc.x, vc.y, vc.z + 0.016);
      hoopGroup.add(capF);

      // Rotating rotor crank arm on front face
      const rPivot = new THREE.Group();
      rPivot.position.set(vc.x, vc.y, vc.z + 0.018);
      const crank = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.0045, 0.0038), mats.silver);
      crank.position.x = -0.005;
      rPivot.add(crank);
      hoopGroup.add(rPivot);
      rotors.push(rPivot);

      // Knuckle tubes explicitly bridging consecutive rotor casings (V1->V2->V3->V4!)
      if (idx < 3) {
        const nextVc = valveCenters[idx + 1];
        addBrace(THREE, hoopGroup, vc.clone().setZ(vc.z + 0.006), nextVc.clone().setZ(nextVc.z + 0.006), 0.0058, mats.brass);
        addBrace(THREE, hoopGroup, vc.clone().setZ(vc.z - 0.006), nextVc.clone().setZ(nextVc.z - 0.006), 0.0054, mats.silver);
      }

      // Stacked F-side + B♭-side Valve Slide Loops soldered FLUSH into V1, V2, V3 casings!
      if (!isThumb) {
        const lMat = mats.brass.clone();
        const fLen = idx === 0 ? 0.096 : idx === 1 ? 0.056 : 0.114;
        const bbLen = fLen * 0.72;

        // Upper (F-side) loop exiting & returning flush into right ports of rotor casing!
        const pOutF = new THREE.Vector3(vc.x + rValve * 0.75, vc.y + 0.007, vc.z + 0.006);
        const pInF = new THREE.Vector3(vc.x + rValve * 0.75, vc.y - 0.007, vc.z + 0.006);
        const fCurve = new THREE.CatmullRomCurve3([
          pOutF,
          new THREE.Vector3(vc.x + fLen, vc.y + 0.014, vc.z + 0.006),
          new THREE.Vector3(vc.x + fLen + 0.010, vc.y, vc.z + 0.006),
          new THREE.Vector3(vc.x + fLen, vc.y - 0.014, vc.z + 0.006),
          pInF
        ]);
        hoopGroup.add(new THREE.Mesh(new THREE.TubeGeometry(fCurve, 22, 0.0056, 8, false), lMat));
        addFerrule(THREE, hoopGroup, pOutF.clone().add(new THREE.Vector3(0.018, 0.002, 0)), new THREE.Vector3(1, 0, 0), 0.0066, 0.012, mats.silver);
        addFerrule(THREE, hoopGroup, pInF.clone().add(new THREE.Vector3(0.018, -0.002, 0)), new THREE.Vector3(1, 0, 0), 0.0066, 0.012, mats.silver);

        // Lower (B♭-side) stacked loop behind F-loop, also flush into rotor casing!
        const pOutB = new THREE.Vector3(vc.x + rValve * 0.75, vc.y + 0.006, vc.z - 0.007);
        const pInB = new THREE.Vector3(vc.x + rValve * 0.75, vc.y - 0.006, vc.z - 0.007);
        const bbCurve = new THREE.CatmullRomCurve3([
          pOutB,
          new THREE.Vector3(vc.x + bbLen, vc.y + 0.011, vc.z - 0.009),
          new THREE.Vector3(vc.x + bbLen + 0.008, vc.y, vc.z - 0.009),
          new THREE.Vector3(vc.x + bbLen, vc.y - 0.011, vc.z - 0.009),
          pInB
        ]);
        hoopGroup.add(new THREE.Mesh(new THREE.TubeGeometry(bbCurve, 18, 0.0052, 8, false), mats.silver));
        valveLoopMats.push(lMat);
      }
    });

    // C. MAIN F-SIDE PERIMETER CIRCUIT (Exits V4 -> loops seamlessly around entire outer right & top hoop -> re-enters V4!)
    const fBranchPts = [
      valveCenters[3].clone().add(new THREE.Vector3(0.006, -0.004, 0.004)),
      new THREE.Vector3( 0.095, -0.105,  0.004),
      new THREE.Vector3( 0.156,  0.005,  0.000),
      new THREE.Vector3( 0.112,  0.120, -0.004),
      new THREE.Vector3( 0.004,  0.155, -0.008),
      new THREE.Vector3(-0.098,  0.118, -0.008),
      new THREE.Vector3(-0.118,  0.032, -0.008),
      new THREE.Vector3(-0.088, -0.048, -0.006),
      valveCenters[3].clone().add(new THREE.Vector3(-0.006, -0.002, -0.006))
    ];
    const fBranchCurve = new THREE.CatmullRomCurve3(fBranchPts);
    const fBranchMat = mats.brass.clone();
    hoopGroup.add(new THREE.Mesh(new THREE.TubeGeometry(fBranchCurve, 64, 0.0064, 10, false), fBranchMat));
    // Structural struts bracing perimeter hoop to valve rail (authentic horn look!)
    addBrace(THREE, hoopGroup, valveCenters[0], new THREE.Vector3(-0.098, 0.118, -0.008), 0.0022, mats.silver);
    addBrace(THREE, hoopGroup, valveCenters[3], new THREE.Vector3(-0.088, -0.136, 0.008), 0.0022, mats.silver);
    addBrace(THREE, hoopGroup, new THREE.Vector3(0.112, 0.120, -0.004), new THREE.Vector3(0.04, 0.06, 0.012), 0.0022, mats.silver);

    // D. EXPANDING CONICAL BELL BRANCH -> 31.0 CM FLARED BELL (Exits directly from V4 rear exit!)
    const bellBranchPts = [
      valveCenters[3].clone().add(new THREE.Vector3(0.0, -0.006, -0.008)),
      new THREE.Vector3(-0.045, -0.138, -0.014),
      new THREE.Vector3( 0.068, -0.152, -0.006),
      new THREE.Vector3( 0.168, -0.154,  0.024),
      new THREE.Vector3( 0.242, -0.164,  0.072) // Bell throat!
    ];
    const bellBranchCurve = new THREE.CatmullRomCurve3(bellBranchPts);
    const bellBranchGeo = buildTaperedTube(THREE, bellBranchCurve, 44, 14, (u) => 0.0074 + Math.pow(u, 1.45) * 0.0175);
    hoopGroup.add(new THREE.Mesh(bellBranchGeo, mats.brass));
    hoopGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(bellBranchGeo, 28), mats.edgeWire));

    const bellThroatLocal = bellBranchPts[bellBranchPts.length - 1];
    const bellTangentLocal = bellBranchCurve.getTangentAt(1.0).normalize();
    const bellGroup = new THREE.Group();
    bellGroup.position.copy(bellThroatLocal);
    bellGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), bellTangentLocal);
    hoopGroup.add(bellGroup);

    const bellLen = 0.21;
    const bellGeo = createFlaredBellGeo(THREE, bellLen, 0.0248, 0.155, 3.0, 40, 28);
    bellGroup.add(new THREE.Mesh(bellGeo, mats.brass));
    bellGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(bellGeo, 26), mats.edgeWire));

    // E. SILVER LEVER HINGE BAR, 3 SPATULA PADDLES, MINIBAL LINKAGES, THUMB TRIGGER & PINKY HOOK!
    const rackTop = new THREE.Vector3(-0.112,  0.062, 0.024);
    const rackBot = new THREE.Vector3(-0.088, -0.032, 0.024);
    addBrace(THREE, hoopGroup, rackTop, rackBot, 0.0026, mats.silver);
    addBrace(THREE, hoopGroup, rackTop, valveCenters[0].clone().setZ(0.024), 0.0022, mats.silver);
    addBrace(THREE, hoopGroup, rackBot, valveCenters[2].clone().setZ(0.024), 0.0022, mats.silver);

    const spatPadLocals = [];
    for (let i = 0; i < 3; i++) {
      const vc = valveCenters[i];
      const pivotPos = new THREE.Vector3(vc.x - 0.038, vc.y + 0.002, 0.024);
      const spPivot = new THREE.Group();
      spPivot.position.copy(pivotPos);

      // Curved finger spatula extending smoothly left-forward to fingertip contact point!
      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.011, 0.0038), mats.silver);
      paddle.position.set(-0.014, 0, 0.002);
      spPivot.add(paddle);
      hoopGroup.add(spPivot);
      spatulas.push(spPivot);

      // Visible linkage rod bridging spatula pivot directly to rotor crank!
      const linkRod = addBrace(THREE, hoopGroup, pivotPos, vc.clone().setZ(0.028), 0.0016, mats.silver);
      linkageRods.push(linkRod);
      spatPadLocals.push(new THREE.Vector3(-0.020, 0, 0.004)); // Local fingertip contact on paddle!
    }

    // Thumb B♭ Change Trigger Lever (above V1, linked cleanly down to V4!)
    const thumbPivot = new THREE.Group();
    thumbPivot.position.set(-0.084, 0.072, 0.028);
    const thumbPad = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.010, 0.004), mats.silver);
    thumbPad.position.set(-0.010, 0.006, 0.008);
    thumbPivot.add(thumbPad);
    hoopGroup.add(thumbPivot);
    addBrace(THREE, hoopGroup, thumbPivot.position, valveCenters[3].clone().setZ(0.028), 0.0016, mats.silver);

    // Authentic Left-Hand Pinky Hook soldered right onto leadpipe below Spatula 3!
    const pinkyHookPos = new THREE.Vector3(-0.118, -0.048, 0.024);
    const pinkyHook = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0024, 8, 16, Math.PI * 1.45), mats.silver);
    pinkyHook.position.copy(pinkyHookPos);
    pinkyHook.rotation.z = -0.5;
    hoopGroup.add(pinkyHook);
    addBrace(THREE, hoopGroup, pinkyHookPos, new THREE.Vector3(-0.154, -0.052, 0.006), 0.0022, mats.silver);

    // Compute exact world Bell Origin, Bell Normal & Continuous Standing Wave Path!
    root.updateMatrixWorld(true);
    const bellOrigin = new THREE.Vector3(0, 0, -bellLen).applyMatrix4(bellGroup.matrixWorld);
    const bellNormal = new THREE.Vector3(0, 0, -1).transformDirection(bellGroup.matrixWorld).normalize();

    const fullAcousticPts = [
      ...leadCurve.getPoints(20),
      ...fBranchCurve.getPoints(18),
      ...bellBranchCurve.getPoints(14)
    ].map((p) => p.clone().applyMatrix4(hoopGroup.matrixWorld));
    fullAcousticPts.push(bellOrigin.clone());
    const worldBoreCurve = new THREE.CatmullRomCurve3(fullAcousticPts);

    const standingWave = createStandingWaveVisual(THREE, 54);
    root.add(standingWave.group);

    // Exact World Hand & Fingertip Contact Anchors!
    const lhWristWorld = new THREE.Vector3(-0.195, -0.015, 0.052).applyMatrix4(hoopGroup.matrixWorld);
    const lhPalmFwd = new THREE.Vector3(1.0, 0.12, -0.35).transformDirection(hoopGroup.matrixWorld).normalize();
    const lhPalmUp = new THREE.Vector3(-0.18, 0.25, 0.95).transformDirection(hoopGroup.matrixWorld).normalize();
    const lhPinkyWorld = pinkyHookPos.clone().applyMatrix4(hoopGroup.matrixWorld);

    // Right Hand: Flat "karate-chop" cupped blade resting lightly on lower-outer wall INSIDE 31 cm bell!
    const rhWristWorld = new THREE.Vector3(0.055, -0.055, -bellLen * 0.96).applyMatrix4(bellGroup.matrixWorld);
    const rhPalmFwd = new THREE.Vector3(-0.12, 0.28, 0.95).transformDirection(bellGroup.matrixWorld).normalize();
    const rhPalmUp = new THREE.Vector3(0.85, -0.45, 0.22).transformDirection(bellGroup.matrixWorld).normalize();

    const lhBendHint = new THREE.Vector3(-0.85, -0.60, 0.25);
    const rhBendHint = new THREE.Vector3(0.72, -0.70, 0.25);

    const smoothValves = [0, 0, 0];
    let smoothThumb = 0;
    const fTargets = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), lhPinkyWorld];
    const thTarget = new THREE.Vector3();

    function update(note, simTime, dt, musician, isXRay) {
      const targetV = note.valves || [0, 0, 0];
      const lerpAmt = Math.min(1, dt * 14 + 0.08);
      for (let i = 0; i < 3; i++) {
        smoothValves[i] += (targetV[i] - smoothValves[i]) * lerpAmt;
        rotors[i].rotation.z = smoothValves[i] * (Math.PI * 0.5);
        spatulas[i].rotation.y = smoothValves[i] * 0.34;
        valveLoopMats[i].emissive.setHex(smoothValves[i] > 0.35 ? 0xfbbf24 : 0x000000);
        valveLoopMats[i].emissiveIntensity = smoothValves[i] * 0.45;
      }
      smoothThumb += ((note.thumbBb ? 1 : 0) - smoothThumb) * lerpAmt;
      rotors[3].rotation.z = smoothThumb * (Math.PI * 0.5);
      thumbPivot.rotation.y = smoothThumb * 0.36;
      fBranchMat.emissive.setHex(smoothThumb < 0.5 ? 0xfbbf24 : 0x000000);
      fBranchMat.emissiveIntensity = (1 - smoothThumb) * 0.14;

      standingWave.updateWave(worldBoreCurve, note.partial || 6, simTime, isXRay, 1.0);

      if (musician) {
        hoopGroup.updateMatrixWorld(true);
        for (let i = 0; i < 3; i++) {
          fTargets[i].copy(spatPadLocals[i]).applyMatrix4(spatulas[i].matrixWorld);
        }
        thTarget.set(-0.010, 0.006, 0.010).applyMatrix4(thumbPivot.matrixWorld);

        musician.leftArm.setPose({
          wristPos: lhWristWorld,
          palmForward: lhPalmFwd,
          palmUp: lhPalmUp,
          bendHint: lhBendHint,
          fingerTargets: fTargets,
          thumbTarget: thTarget
        });

        // Right hand: flat tightly aligned blade gently cupped inside bell throat!
        musician.rightArm.setPose({
          wristPos: rhWristWorld,
          palmForward: rhPalmFwd,
          palmUp: rhPalmUp,
          bendHint: rhBendHint,
          fingerCurls: [0.18, 0.18, 0.20, 0.22],
          thumbCurl: 0.12
        });
      }
    }

    return {
      root,
      brassMaterials: [mats.brass, mats.brassInner, mats.silver, mats.mouthpieceMat, fBranchMat, ...valveLoopMats],
      mouthpieceMat: mats.mouthpieceMat,
      edgeWire: mats.edgeWire,
      bellOrigin,
      bellNormal,
      bellRadius: 0.155,
      update
    };
  }

  // ===========================================================================
  // 2. B♭ TRUMPET — 100% CONNECTED TOPOLOGY (EXACT VALVE ORDER 1-2-3 & 3->2->1 FLOW!)
  //    Mouthpiece -> Leadpipe (right side) -> Main Tuning Slide -> enters 3rd Valve ->
  //    knuckles through 2nd -> exits 1st Valve -> Bell Crook (left of pistons!) ->
  //    12.3 cm Bell! Every finger touches its exact pearl button, saddle, or ring!
  // ===========================================================================
  function buildTrumpet(THREE, inst, ANATOMY) {
    const root = new THREE.Group();
    const mats = createBrassMaterials(THREE, inst.brassColor, inst.silverTrimColor);

    const instGroup = new THREE.Group();
    instGroup.position.set(...ANATOMY.mouth);
    instGroup.rotation.x = -0.14;
    root.add(instGroup);

    const boreR = 0.0060; // ~12 mm outer tube Ø

    // 1. Hollow Hemispherical-Cup Mouthpiece -> Receiver Collar
    instGroup.add(new THREE.Mesh(createHollowMouthpieceGeo(THREE, 'cup', 0.0085, 0.082), mats.mouthpieceMat));
    addFerrule(THREE, instGroup, new THREE.Vector3(0, 0, -0.078), new THREE.Vector3(0, 0, -1), 0.0076, 0.026, mats.silver);

    // 2. Valve Block Casings in TRUE Physical Order:
    //    V1 = closest to player (-0.216), V2 = middle (-0.240), V3 = closest to bell (-0.264)!
    const valveZs = [-0.216, -0.240, -0.264];
    const rCasing = 0.0108;
    const pistons = [];

    valveZs.forEach((vz, idx) => {
      const casing = new THREE.Mesh(new THREE.CylinderGeometry(rCasing, rCasing, 0.094, 18), mats.brass);
      casing.position.set(0, -0.014, vz);
      instGroup.add(casing);

      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(rCasing + 0.0007, rCasing + 0.0007, 0.007, 16), mats.silver);
      topCap.position.set(0, 0.034, vz);
      const botCap = new THREE.Mesh(new THREE.CylinderGeometry(rCasing + 0.0007, rCasing + 0.0007, 0.007, 16), mats.silver);
      botCap.position.set(0, -0.062, vz);
      instGroup.add(topCap, botCap);

      // Animated Piston Stem + Pearl Button
      const pGroup = new THREE.Group();
      pGroup.position.set(0, 0.038, vz);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0024, 0.0024, 0.030, 10), mats.silver);
      stem.position.y = 0.015;
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.0082, 0.0082, 0.0052, 16), mats.pearl);
      btn.position.y = 0.031;
      pGroup.add(stem, btn);
      instGroup.add(pGroup);
      pistons.push(pGroup);

      // Brazed inter-valve knuckle tubes visibly connecting V3 -> V2 -> V1!
      if (idx < 2) {
        const nextZ = valveZs[idx + 1];
        addBrace(THREE, instGroup, new THREE.Vector3(0, -0.018, vz), new THREE.Vector3(0, -0.018, nextZ), 0.0056, mats.brass);
        addBrace(THREE, instGroup, new THREE.Vector3(0, -0.038, vz), new THREE.Vector3(0, -0.038, nextZ), 0.0056, mats.brass);
      }
    });

    // 3. Leadpipe (sweeps past RIGHT side +X of valves) -> Main Tuning Slide U-Bow -> Enters 3rd Valve Front!
    const leadCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.000,  0.000, -0.078),
      new THREE.Vector3(0.014, -0.002, -0.150),
      new THREE.Vector3(0.016, -0.004, -0.275),
      new THREE.Vector3(0.015, -0.004, -0.378), // Upper tuning slide leg
      new THREE.Vector3(0.012, -0.023, -0.405), // Main Tuning Slide U-bow
      new THREE.Vector3(0.005, -0.044, -0.378), // Lower tuning slide leg
      new THREE.Vector3(0.000, -0.044, -0.264)  // Enters FLUSH into Front of 3rd Valve Casing!
    ]);
    instGroup.add(new THREE.Mesh(new THREE.TubeGeometry(leadCurve, 56, boreR, 12, false), mats.brass));
    // Silver main tuning slide ferrules + water key!
    addFerrule(THREE, instGroup, new THREE.Vector3(0.015, -0.004, -0.320), new THREE.Vector3(0, 0, -1), 0.0070, 0.016, mats.silver);
    addFerrule(THREE, instGroup, new THREE.Vector3(0.003, -0.044, -0.320), new THREE.Vector3(0, 0, -1), 0.0070, 0.016, mats.silver);
    const waterKey = new THREE.Mesh(new THREE.BoxGeometry(0.0038, 0.006, 0.028), mats.silver);
    waterKey.position.set(0.009, -0.053, -0.382);
    instGroup.add(waterKey);

    // 4. Three Valve Slide Loops — EVERY leg soldered FLUSH into its exact Valve Casing!
    const v1Mat = mats.brass.clone();
    // 1st Valve Slide: exits LEFT wall of V1 (-0.216) extending BACKWARD toward player with Left-Thumb U-Saddle!
    const v1Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3( 0.000,  0.004, -0.216),
      new THREE.Vector3(-0.021,  0.004, -0.205),
      new THREE.Vector3(-0.021,  0.004, -0.140),
      new THREE.Vector3(-0.021, -0.010, -0.128),
      new THREE.Vector3(-0.021, -0.024, -0.140),
      new THREE.Vector3(-0.021, -0.024, -0.205),
      new THREE.Vector3( 0.000, -0.024, -0.216)
    ]);
    instGroup.add(new THREE.Mesh(new THREE.TubeGeometry(v1Curve, 28, 0.0052, 8, false), v1Mat));
    addFerrule(THREE, instGroup, new THREE.Vector3(-0.021,  0.004, -0.175), new THREE.Vector3(0, 0, 1), 0.0062, 0.012, mats.silver);
    addFerrule(THREE, instGroup, new THREE.Vector3(-0.021, -0.024, -0.175), new THREE.Vector3(0, 0, 1), 0.0062, 0.012, mats.silver);
    // 1st-Valve Left-Thumb U-Saddle
    const thumbSaddlePos = new THREE.Vector3(-0.021, 0.016, -0.155);
    const thumbSaddle = new THREE.Mesh(new THREE.TorusGeometry(0.0085, 0.0020, 8, 16, Math.PI), mats.silver);
    thumbSaddle.position.copy(thumbSaddlePos);
    instGroup.add(thumbSaddle);

    // 2nd Valve Slide: short compact U-crook sticking cleanly out RIGHT wall of V2 (-0.240)!
    const v2Mat = mats.brass.clone();
    const v2Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.000, -0.012, -0.240),
      new THREE.Vector3(0.044, -0.012, -0.240),
      new THREE.Vector3(0.048, -0.024, -0.240),
      new THREE.Vector3(0.044, -0.036, -0.240),
      new THREE.Vector3(0.000, -0.036, -0.240)
    ]);
    instGroup.add(new THREE.Mesh(new THREE.TubeGeometry(v2Curve, 20, 0.0052, 8, false), v2Mat));

    // 3rd Valve Slide: fixed inner receivers out LEFT wall of V3 (-0.264) + telescoping outer slide with Finger Ring!
    const v3Mat = mats.brass.clone();
    // Fixed inner receiver legs soldered flush into V3 casing (so outer slide NEVER detaches when kicked +2.2 cm!)
    const v3InTop = new THREE.CatmullRomCurve3([
      new THREE.Vector3( 0.000, -0.012, -0.264),
      new THREE.Vector3(-0.021, -0.012, -0.276),
      new THREE.Vector3(-0.021, -0.012, -0.355)
    ]);
    const v3InBot = new THREE.CatmullRomCurve3([
      new THREE.Vector3( 0.000, -0.040, -0.264),
      new THREE.Vector3(-0.021, -0.040, -0.276),
      new THREE.Vector3(-0.021, -0.040, -0.355)
    ]);
    instGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(v3InTop, 12, 0.0048, 8, false), mats.silver),
      new THREE.Mesh(new THREE.TubeGeometry(v3InBot, 12, 0.0048, 8, false), mats.silver)
    );

    const v3Group = new THREE.Group();
    instGroup.add(v3Group);
    const v3OuterCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.021, -0.012, -0.295),
      new THREE.Vector3(-0.021, -0.012, -0.386),
      new THREE.Vector3(-0.021, -0.026, -0.398),
      new THREE.Vector3(-0.021, -0.040, -0.386),
      new THREE.Vector3(-0.021, -0.040, -0.295)
    ]);
    v3Group.add(new THREE.Mesh(new THREE.TubeGeometry(v3OuterCurve, 26, 0.0058, 10, false), v3Mat));
    // 3rd-Valve Ring for Left Ring Finger
    const ring3LocalPos = new THREE.Vector3(-0.022, -0.056, -0.342);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.0105, 0.0022, 8, 18), mats.silver);
    ring3.rotation.y = Math.PI * 0.5;
    ring3.position.copy(ring3LocalPos);
    v3Group.add(ring3);

    const valveLoopMats = [v1Mat, v2Mat, v3Mat];

    // 5. Bell Crook & Bell Branch: exits REAR of 1st Valve (-0.216), loops UP & passes cleanly
    //    along the LEFT side (-0.018) of the 3 piston stems, then centers into the 12.3 cm Bell!
    const bellLeadCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3( 0.000, -0.028, -0.216), // Exits FLUSH out of Rear of Valve 1!
      new THREE.Vector3(-0.014, -0.028, -0.118),
      new THREE.Vector3(-0.018,  0.005, -0.095), // Rear bell crook bow
      new THREE.Vector3(-0.018,  0.036, -0.125),
      new THREE.Vector3(-0.018,  0.038, -0.245), // Clears piston stems & buttons cleanly on left!
      new THREE.Vector3(-0.006,  0.040, -0.305),
      new THREE.Vector3( 0.000,  0.040, -0.312)
    ]);
    const bellLeadGeo = buildTaperedTube(THREE, bellLeadCurve, 48, 12, (u) => boreR + u * 0.0040);
    instGroup.add(new THREE.Mesh(bellLeadGeo, mats.brass));

    // 12.3 cm Hyperbolic Bell Flare (flush on end of bellLeadCurve at (0, 0.040, -0.312)!)
    const bellFlareLen = 0.182;
    const bellGeo = createFlaredBellGeo(THREE, bellFlareLen, 0.010, 0.0615, 3.3, 38, 24);
    const bellMesh = new THREE.Mesh(bellGeo, mats.brass);
    bellMesh.position.set(0.0, 0.040, -0.312);
    instGroup.add(bellMesh);
    instGroup.add(
      new THREE.LineSegments(new THREE.EdgesGeometry(bellGeo, 24), mats.edgeWire).translateY(0.040).translateZ(-0.312)
    );

    // Structural Braces & Right-Hand Pinky Hook (soldered cleanly onto leadpipe!)
    addBrace(THREE, instGroup, new THREE.Vector3(0.014, -0.002, -0.152), new THREE.Vector3(-0.018, 0.036, -0.152), 0.0022, mats.silver);
    addBrace(THREE, instGroup, new THREE.Vector3(0.015, -0.004, -0.335), new THREE.Vector3(0.0, 0.040, -0.335), 0.0022, mats.silver);
    addBrace(THREE, instGroup, new THREE.Vector3(0.005, -0.044, -0.355), new THREE.Vector3(0.015, -0.004, -0.355), 0.0022, mats.silver);

    const pinkyRingLocal = new THREE.Vector3(0.015, 0.014, -0.184);
    const pinkyRing = new THREE.Mesh(new THREE.TorusGeometry(0.0095, 0.0022, 8, 18, Math.PI * 1.55), mats.silver);
    pinkyRing.position.copy(pinkyRingLocal);
    instGroup.add(pinkyRing);

    // Exact World Bell Origin, Bell Normal & Continuous Standing Wave Path (Mouthpiece -> Lead -> Tuning -> V3 -> V2 -> V1 -> Bell!)
    root.updateMatrixWorld(true);
    const bellOrigin = new THREE.Vector3(0, 0.040, -0.312 - bellFlareLen).applyMatrix4(instGroup.matrixWorld);
    const bellNormal = new THREE.Vector3(0, 0, -1).transformDirection(instGroup.matrixWorld).normalize();

    const fullPts = [
      ...leadCurve.getPoints(20),
      new THREE.Vector3(0, -0.034, -0.240),
      ...bellLeadCurve.getPoints(18),
      new THREE.Vector3(0, 0.040, -0.312 - bellFlareLen)
    ].map((p) => p.clone().applyMatrix4(instGroup.matrixWorld));
    const worldBoreCurve = new THREE.CatmullRomCurve3(fullPts);

    const standingWave = createStandingWaveVisual(THREE, 48);
    root.add(standingWave.group);

    // Exact World Hand Anchors + Per-Finger Exact Contact Targets!
    // Right hand: arched neatly over 3 pearl buttons; thumb braced under leadpipe between V1 & V2!
    const rhWristWorld = new THREE.Vector3(0.095, 0.088, -0.228).applyMatrix4(instGroup.matrixWorld);
    const rhPalmFwd = new THREE.Vector3(-0.92, -0.38, -0.08).transformDirection(instGroup.matrixWorld).normalize();
    const rhPalmUp = new THREE.Vector3(0.32, 0.94, 0.04).transformDirection(instGroup.matrixWorld).normalize();
    const rhThumbTarget = new THREE.Vector3(0.014, -0.016, -0.228).applyMatrix4(instGroup.matrixWorld);
    const rhPinkyTarget = new THREE.Vector3(0.015, 0.022, -0.184).applyMatrix4(instGroup.matrixWorld);

    // Left hand: cradles valve block from below-left; thumb in 1st saddle; index/middle on V3 casing; ring finger IN 3rd slide ring!
    const lhWristWorld = new THREE.Vector3(-0.088, -0.068, -0.220).applyMatrix4(instGroup.matrixWorld);
    const lhPalmFwd = new THREE.Vector3(0.75, 0.36, -0.54).transformDirection(instGroup.matrixWorld).normalize();
    const lhPalmUp = new THREE.Vector3(-0.62, -0.38, -0.68).transformDirection(instGroup.matrixWorld).normalize();
    const lhThumbTarget = thumbSaddlePos.clone().applyMatrix4(instGroup.matrixWorld);
    const lhIdxTarget = new THREE.Vector3(0.008, -0.008, -0.272).applyMatrix4(instGroup.matrixWorld);
    const lhMidTarget = new THREE.Vector3(0.008, -0.032, -0.272).applyMatrix4(instGroup.matrixWorld);
    const lhPinkyTarget = new THREE.Vector3(-0.004, -0.056, -0.264).applyMatrix4(instGroup.matrixWorld);

    const rhBendHint = new THREE.Vector3(0.85, -0.65, 0.20);
    const lhBendHint = new THREE.Vector3(-0.85, -0.65, 0.25);

    const smoothValves = [0, 0, 0];
    let smoothKick = 0;
    const rhTargets = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), rhPinkyTarget];
    const lhRingTarget = new THREE.Vector3();

    function update(note, simTime, dt, musician, isXRay) {
      const targetV = note.valves || [0, 0, 0];
      const lerpAmt = Math.min(1, dt * 16 + 0.09);

      for (let i = 0; i < 3; i++) {
        smoothValves[i] += (targetV[i] - smoothValves[i]) * lerpAmt;
        pistons[i].position.y = 0.038 - smoothValves[i] * 0.015;
        valveLoopMats[i].emissive.setHex(smoothValves[i] > 0.35 ? 0x38bdf8 : 0x000000);
        valveLoopMats[i].emissiveIntensity = smoothValves[i] * 0.55;
      }

      const targetKickM = (note.slideKickCm || 0) * 0.01;
      smoothKick += (targetKickM - smoothKick) * lerpAmt;
      v3Group.position.z = -smoothKick;

      standingWave.updateWave(worldBoreCurve, note.partial || 4, simTime, isXRay, 0.90);

      if (musician) {
        instGroup.updateMatrixWorld(true);
        // Index -> V1 pearl cap, Middle -> V2 pearl cap, Ring -> V3 pearl cap (moving live with pistons!)
        for (let i = 0; i < 3; i++) {
          rhTargets[i].set(0, 0.034, 0).applyMatrix4(pistons[i].matrixWorld);
        }
        musician.rightArm.setPose({
          wristPos: rhWristWorld,
          palmForward: rhPalmFwd,
          palmUp: rhPalmUp,
          bendHint: rhBendHint,
          fingerTargets: rhTargets,
          thumbTarget: rhThumbTarget
        });

        // Left ring finger tracks live inside 3rd-valve slide ring as it kicks out +2.2 cm!
        lhRingTarget.copy(ring3LocalPos).applyMatrix4(v3Group.matrixWorld);
        musician.leftArm.setPose({
          wristPos: lhWristWorld,
          palmForward: lhPalmFwd,
          palmUp: lhPalmUp,
          bendHint: lhBendHint,
          fingerTargets: [lhIdxTarget, lhMidTarget, lhRingTarget, lhPinkyTarget],
          thumbTarget: lhThumbTarget
        });
      }
    }

    return {
      root,
      brassMaterials: [mats.brass, mats.brassInner, mats.silver, mats.mouthpieceMat, ...valveLoopMats],
      mouthpieceMat: mats.mouthpieceMat,
      edgeWire: mats.edgeWire,
      bellOrigin,
      bellNormal,
      bellRadius: 0.0615,
      update
    };
  }

  // ===========================================================================
  // 3. B♭ TENOR TROMBONE — 100% CONNECTED TOPOLOGY & AUTHENTIC L-GRIP / SLIDE PINCH
  // ===========================================================================
  function buildTrombone(THREE, inst, ANATOMY) {
    const root = new THREE.Group();
    const mats = createBrassMaterials(THREE, inst.brassColor, inst.silverTrimColor);

    const instGroup = new THREE.Group();
    instGroup.position.set(...ANATOMY.mouth);
    instGroup.rotation.x = -0.06;
    root.add(instGroup);

    const boreR = 0.0074; // 13.89 mm large symphonic bore
    const slideGap = 0.074;

    // 1. Hollow Deep-Bowl Mouthpiece (Ø 25.5 mm) -> Receiver Ferrule Collar
    instGroup.add(new THREE.Mesh(createHollowMouthpieceGeo(THREE, 'deep-bowl', 0.0130, 0.082), mats.mouthpieceMat));
    addFerrule(THREE, instGroup, new THREE.Vector3(0, 0, -0.082), new THREE.Vector3(0, 0, -1), 0.0092, 0.024, mats.silver);

    // 2. Fixed Chrome Inner Slide Tubes (Upper & Lower)
    const innerLen = 0.67;
    [0, -slideGap].forEach((sy) => {
      const iGeo = new THREE.CylinderGeometry(boreR * 0.86, boreR * 0.86, innerLen, 14);
      iGeo.rotateX(Math.PI * 0.5);
      const iMesh = new THREE.Mesh(iGeo, mats.silver);
      iMesh.position.set(0, sy, -0.082 - innerLen * 0.5);
      instGroup.add(iMesh);
    });

    // Threaded Brass Tenon Lock-Nut Collar joining Lower Inner Slide cleanly to Bell Neckpipe!
    addFerrule(THREE, instGroup, new THREE.Vector3(0, -slideGap, -0.094), new THREE.Vector3(0, 0, -1), 0.0112, 0.022, mats.brass);
    // Fixed Inner Slide Cross-Brace (Left-Hand L-Grip support bar!)
    const innerBraceZ = -0.106;
    addBrace(THREE, instGroup, new THREE.Vector3(0, 0, innerBraceZ), new THREE.Vector3(0, -slideGap, innerBraceZ), 0.0044, mats.silver);

    // 3. Sliding Outer Brass Twin-Tube Handslide (telescopes smoothly 0..56.8 cm!)
    const outerSlideGroup = new THREE.Group();
    instGroup.add(outerSlideGroup);

    const outerStartZ = -0.128;
    const outerEndZ = -0.790;
    const outerLen = outerStartZ - outerEndZ;

    [0, -slideGap].forEach((sy) => {
      const oGeo = new THREE.CylinderGeometry(boreR * 1.06, boreR * 1.06, outerLen, 14);
      oGeo.rotateX(Math.PI * 0.5);
      const oMesh = new THREE.Mesh(oGeo, mats.brass);
      oMesh.position.set(0, sy, outerStartZ - outerLen * 0.5);
      outerSlideGroup.add(oMesh);
      addFerrule(THREE, outerSlideGroup, new THREE.Vector3(0, sy, outerStartZ - 0.032), new THREE.Vector3(0, 0, -1), boreR * 1.18, 0.064, mats.silver);
    });

    // 180° Outer Slide Crook Bow + Rubber Bumper + Water Key
    const crookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, outerEndZ),
      new THREE.Vector3(0, -0.014, outerEndZ - 0.034),
      new THREE.Vector3(0, -slideGap * 0.5, outerEndZ - 0.044),
      new THREE.Vector3(0, -slideGap + 0.014, outerEndZ - 0.034),
      new THREE.Vector3(0, -slideGap, outerEndZ)
    ]);
    outerSlideGroup.add(new THREE.Mesh(new THREE.TubeGeometry(crookCurve, 22, boreR * 1.12, 12, false), mats.brass));

    const bumper = new THREE.Mesh(
      new THREE.SphereGeometry(0.0085, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    bumper.position.set(0, -slideGap * 0.5, outerEndZ - 0.048);
    outerSlideGroup.add(bumper);

    const spitValve = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.008, 0.032), mats.silver);
    spitValve.position.set(0, -slideGap - 0.012, outerEndZ - 0.016);
    outerSlideGroup.add(spitValve);

    // Outer Slide Handle Cross-Brace (Right-Hand Fingertip Pinch Bar!)
    const outerBraceZ = outerStartZ - 0.022;
    addBrace(THREE, outerSlideGroup, new THREE.Vector3(0, 0, outerBraceZ), new THREE.Vector3(0, -slideGap, outerBraceZ), 0.0046, mats.silver);

    // 4. Bell Section (Exits flush from Lock-Nut -> Gooseneck over Left Shoulder -> Main Tuning Slide + Counterweight -> 21.6 cm Bell!)
    const bellSecCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3( 0.000, -slideGap, -0.094), // Exits FLUSH from Tenon Lock-Nut!
      new THREE.Vector3(-0.072, -0.064, -0.060),
      new THREE.Vector3(-0.114, -0.052,  0.025),
      new THREE.Vector3(-0.114, -0.046,  0.315),
      new THREE.Vector3(-0.114,  0.012,  0.365),    // Rear Main Tuning Slide U-Bow
      new THREE.Vector3(-0.114,  0.064,  0.315),
      new THREE.Vector3(-0.114,  0.064, -0.020),
      new THREE.Vector3(-0.114,  0.064, -0.175)     // Flush into Bell Flare!
    ]);
    const bellSecGeo = buildTaperedTube(THREE, bellSecCurve, 68, 14, (u) => {
      return boreR * 1.05 + Math.pow(Math.max(0, u - 0.35), 1.6) * 0.022;
    });
    instGroup.add(new THREE.Mesh(bellSecGeo, mats.brass));
    // Tuning slide ferrules + rear counterweight disc
    addFerrule(THREE, instGroup, new THREE.Vector3(-0.114, -0.046, 0.235), new THREE.Vector3(0, 0, 1), 0.0092, 0.018, mats.silver);
    addFerrule(THREE, instGroup, new THREE.Vector3(-0.114,  0.064, 0.235), new THREE.Vector3(0, 0, 1), 0.0108, 0.018, mats.silver);
    addBrace(THREE, instGroup, new THREE.Vector3(-0.114, -0.046, 0.255), new THREE.Vector3(-0.114, 0.064, 0.255), 0.0042, mats.silver);
    const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 18), mats.silver);
    counterweight.rotation.z = Math.PI * 0.5;
    counterweight.position.set(-0.114, 0.008, 0.255);
    instGroup.add(counterweight);

    // Bell-to-Slide Support Brace (Thumb brace of Left-Hand L-Grip!)
    addBrace(THREE, instGroup, new THREE.Vector3(-0.114, 0.064, -0.094), new THREE.Vector3(-0.004, -slideGap, -0.094), 0.0044, mats.silver);

    // 21.6 cm Flaring Bell
    const bellFlareLen = 0.245;
    const bellGeo = createFlaredBellGeo(THREE, bellFlareLen, 0.0185, 0.108, 3.1, 40, 26);
    const bellMesh = new THREE.Mesh(bellGeo, mats.brass);
    bellMesh.position.set(-0.114, 0.064, -0.175);
    instGroup.add(bellMesh);
    instGroup.add(
      new THREE.LineSegments(new THREE.EdgesGeometry(bellGeo, 24), mats.edgeWire)
        .translateX(-0.114)
        .translateY(0.064)
        .translateZ(-0.175)
    );

    root.updateMatrixWorld(true);
    const bellOrigin = new THREE.Vector3(-0.114, 0.064, -0.175 - bellFlareLen).applyMatrix4(instGroup.matrixWorld);
    const bellNormal = new THREE.Vector3(0, 0, -1).transformDirection(instGroup.matrixWorld).normalize();

    const standingWave = createStandingWaveVisual(THREE, 58);
    root.add(standingWave.group);

    // Exact Left-Hand "L-Grip" Targets (Thumb on bell brace, Index on mouthpiece receiver, Middle/Ring/Pinky on inner cross-brace!)
    const lhWristWorld = new THREE.Vector3(-0.088, -0.092, -0.095).applyMatrix4(instGroup.matrixWorld);
    const lhPalmFwd = new THREE.Vector3(0.84, 0.54, -0.06).transformDirection(instGroup.matrixWorld).normalize();
    const lhPalmUp = new THREE.Vector3(-0.52, 0.78, 0.34).transformDirection(instGroup.matrixWorld).normalize();
    const lhTargets = [
      new THREE.Vector3(0.000,  0.010, -0.092).applyMatrix4(instGroup.matrixWorld), // Index on receiver!
      new THREE.Vector3(0.004, -0.024, innerBraceZ).applyMatrix4(instGroup.matrixWorld), // Middle on brace!
      new THREE.Vector3(0.004, -0.046, innerBraceZ).applyMatrix4(instGroup.matrixWorld), // Ring on brace!
      new THREE.Vector3(0.004, -0.066, innerBraceZ).applyMatrix4(instGroup.matrixWorld)  // Pinky on brace!
    ];
    const lhThumbTarget = new THREE.Vector3(-0.056, -0.006, -0.094).applyMatrix4(instGroup.matrixWorld);

    const lhBendHint = new THREE.Vector3(-0.85, -0.65, 0.30);
    const rhBendHint = new THREE.Vector3(0.82, -0.62, 0.22);

    const rhWristWorld = new THREE.Vector3();
    const rhPalmFwd = new THREE.Vector3(-0.78, 0.16, -0.60).transformDirection(instGroup.matrixWorld).normalize();
    const rhPalmUp = new THREE.Vector3(0.60, 0.22, -0.76).transformDirection(instGroup.matrixWorld).normalize();
    const rhIdxTgt = new THREE.Vector3();
    const rhMidTgt = new THREE.Vector3();
    const rhThumbTgt = new THREE.Vector3();
    let smoothExt = 0;

    function buildDynamicBoreCurve(extM) {
      const tipZ = outerEndZ - extM;
      const pts = [
        new THREE.Vector3(0, 0, -0.02),
        new THREE.Vector3(0, 0, tipZ * 0.55),
        new THREE.Vector3(0, 0, tipZ),
        new THREE.Vector3(0, -slideGap * 0.5, tipZ - 0.04),
        new THREE.Vector3(0, -slideGap, tipZ),
        new THREE.Vector3(0, -slideGap, -0.094),
        new THREE.Vector3(-0.114, -0.050, 0.04),
        new THREE.Vector3(-0.114, -0.046, 0.32),
        new THREE.Vector3(-0.114, 0.012, 0.365),
        new THREE.Vector3(-0.114, 0.064, 0.31),
        new THREE.Vector3(-0.114, 0.064, -0.08),
        new THREE.Vector3(-0.114, 0.064, -0.175 - bellFlareLen)
      ];
      return new THREE.CatmullRomCurve3(pts.map((p) => p.applyMatrix4(instGroup.matrixWorld)));
    }

    function update(note, simTime, dt, musician, isXRay) {
      const targetExt = note.slideExtM || 0;
      const lerpAmt = Math.min(1, dt * 8.5 + 0.06);
      smoothExt += (targetExt - smoothExt) * lerpAmt;

      outerSlideGroup.position.z = -smoothExt;

      const liveCurve = buildDynamicBoreCurve(smoothExt);
      standingWave.updateWave(liveCurve, note.partial || 3, simTime, isXRay, 1.0);

      if (musician) {
        instGroup.updateMatrixWorld(true);
        // Left hand stays solidly anchored in authentic L-Grip!
        musician.leftArm.setPose({
          wristPos: lhWristWorld,
          palmForward: lhPalmFwd,
          palmUp: lhPalmUp,
          bendHint: lhBendHint,
          fingerTargets: lhTargets,
          thumbTarget: lhThumbTarget
        });

        // Right hand fingertips pinch directly around the moving Outer Slide Cross-Brace!
        const bz = outerBraceZ - smoothExt;
        rhWristWorld.set(0.082, -slideGap * 0.5 - 0.022, bz + 0.062).applyMatrix4(instGroup.matrixWorld);
        rhIdxTgt.set(-0.002, -0.020, bz - 0.004).applyMatrix4(instGroup.matrixWorld);
        rhMidTgt.set(-0.002, -0.046, bz - 0.004).applyMatrix4(instGroup.matrixWorld);
        rhThumbTgt.set(0.006, -0.032, bz + 0.008).applyMatrix4(instGroup.matrixWorld);

        musician.rightArm.setPose({
          wristPos: rhWristWorld,
          palmForward: rhPalmFwd,
          palmUp: rhPalmUp,
          bendHint: rhBendHint,
          fingerTargets: [rhIdxTgt, rhMidTgt, null, null],
          fingerCurls: [0.5, 0.5, 0.72, 0.78],
          thumbTarget: rhThumbTgt
        });
      }
    }

    return {
      root,
      brassMaterials: [mats.brass, mats.brassInner, mats.silver, mats.mouthpieceMat],
      mouthpieceMat: mats.mouthpieceMat,
      edgeWire: mats.edgeWire,
      bellOrigin,
      bellNormal,
      bellRadius: 0.108,
      update
    };
  }

  const BUILDER_MAP = {
    'french-horn': buildFrenchHorn,
    trumpet: buildTrumpet,
    trombone: buildTrombone
  };

  function buildInstrument(THREE, inst, ANATOMY) {
    const fn = BUILDER_MAP[inst.id] || buildFrenchHorn;
    return fn(THREE, inst, ANATOMY);
  }

  return {
    buildMusician,
    buildInstrument
  };
})();
