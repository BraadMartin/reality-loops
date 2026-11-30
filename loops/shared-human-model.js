/* ============================================================================
   REALITY LOOPS — SHARED HIGH-DETAIL ANATOMICAL HUMAN MODEL (TRUE TO SCALE)
   1.0 Three.js unit = 1.00 meter (origin at seated pelvis, facing -Z).
   Used by both Wind Instruments and Typing on a Keyboard for consistent,
   biomechanically accurate anatomy:
     - Sculpted cranium, brow, cheekbones, nose, ear pinnae & detailed brain
     - Articulated mandible (TMJ hinge) + maxilla + sculpted upper/lower teeth
     - Hard palate, raised soft palate (velum), nasal cavity & larynx/vocal folds
     - Multi-segment deformable tongue (dorsal voicing arch + articulating tip)
     - Sculpted upper & lower orbicularis oris lips + buccinator cheek anchors
     - Contoured anatomical neck (trapezius slope, SCM muscles, C1–C7 spine)
     - Rigid-body hinged ribcage (true pump-handle & bucket-handle rotation,
       zero bone stretching!), clavicles, segmented spine, lungs & diaphragm
     - Tapered anatomical arms + 2-segment fingertip-contact IK hands!
   ============================================================================ */

window.REALITY_HUMAN = (() => {
  const LANDMARKS = {
    pelvisY: 0.0,
    diaphragm: [0.0, 0.305, 0.012],
    lungsCenter: [0.0, 0.46, 0.004],
    leftLung: [-0.076, 0.46, 0.004],
    rightLung: [0.076, 0.46, 0.004],
    larynx: [0.0, 0.728, -0.022],
    oralCavity: [0.0, 0.818, -0.055],
    mouth: [0.0, 0.812, -0.098],
    tmjY: 0.862,
    tmjZ: -0.008,
    headCenter: [0.0, 0.892, 0.0],
    leftEye: [-0.031, 0.900, -0.076],
    rightEye: [0.031, 0.900, -0.076],
    leftEar: [-0.086, 0.885, 0.012],
    rightEar: [0.086, 0.885, 0.012],
    leftCochlea: [-0.052, 0.880, 0.012],
    rightCochlea: [0.052, 0.880, 0.012],
    leftShoulder: [-0.195, 0.635, 0.018],
    rightShoulder: [0.195, 0.635, 0.018],
    upperArmLen: 0.315,
    forearmLen: 0.275
  };

  function createOutlinedMesh(
    THREE,
    geometry,
    fillColor = 0x0b1d3a,
    lineColor = 0x38bdf8,
    fillOpacity = 0.14,
    lineOpacity = 0.36,
    thresholdAngle = 16
  ) {
    const group = new THREE.Group();
    const fillMat = new THREE.MeshPhysicalMaterial({
      color: fillColor,
      transparent: true,
      opacity: fillOpacity,
      roughness: 0.35,
      metalness: 0.06,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geometry, fillMat);
    group.add(mesh);

    const edgesGeo = new THREE.EdgesGeometry(geometry, thresholdAngle);
    const lineMat = new THREE.LineBasicMaterial({
      color: lineColor,
      transparent: true,
      opacity: lineOpacity
    });
    const lines = new THREE.LineSegments(edgesGeo, lineMat);
    group.add(lines);

    group.userData = { fillMat, lineMat, mesh, lines };
    return group;
  }

  // Analytical 2-bone IK solver (shoulder -> elbow -> wrist)
  function solveTwoBoneIK(THREE, shoulder, wrist, len1, len2, bendHint) {
    const toWrist = new THREE.Vector3().subVectors(wrist, shoulder);
    const maxReach = (len1 + len2) * 0.992;
    const minReach = Math.abs(len1 - len2) + 0.02;
    const dist = Math.max(minReach, Math.min(maxReach, toWrist.length()));
    const dir = toWrist.clone().normalize();

    const cosA = Math.max(-1, Math.min(1, (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist)));
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

    const bendDir = bendHint.clone().addScaledVector(dir, -bendHint.dot(dir));
    if (bendDir.lengthSq() < 1e-5) bendDir.set(0, -1, 0);
    bendDir.normalize();

    return shoulder
      .clone()
      .addScaledVector(dir, len1 * cosA)
      .addScaledVector(bendDir, len1 * sinA);
  }

  // Build contoured anatomical neck + trapezius slope + upper torso lofted surface
  // (Replaces crude cylindrical neck with real human cervicomental curve & shoulder slope!)
  function createContouredNeckTorsoGeo(THREE) {
    // Slices from pelvis (y=0.0) up through waist, chest, trapezius, hourglass neck to skull base (y=0.80)
    const slices = [
      { y: 0.000, rx: 0.148, rz: 0.098, zOff:  0.008 },
      { y: 0.140, rx: 0.132, rz: 0.088, zOff:  0.008 },
      { y: 0.280, rx: 0.145, rz: 0.096, zOff:  0.006 },
      { y: 0.440, rx: 0.168, rz: 0.106, zOff:  0.006 },
      { y: 0.560, rx: 0.188, rz: 0.104, zOff:  0.008 },
      { y: 0.625, rx: 0.194, rz: 0.088, zOff:  0.012 }, // Shoulder line
      { y: 0.658, rx: 0.125, rz: 0.072, zOff:  0.010 }, // Trapezius slope / clavicle base
      { y: 0.688, rx: 0.068, rz: 0.059, zOff:  0.006 }, // Lower neck flare
      { y: 0.728, rx: 0.049, rz: 0.053, zOff:  0.004 }, // Mid-neck slender waist (real concave curve!)
      { y: 0.768, rx: 0.051, rz: 0.055, zOff:  0.008 }, // Upper neck under jaw/occiput
      { y: 0.798, rx: 0.054, rz: 0.056, zOff:  0.015 }  // Skull base / sub-occipital join
    ];

    const radSegs = 28;
    const positions = [];
    const indices = [];

    for (let i = 0; i < slices.length; i++) {
      const s = slices[i];
      for (let j = 0; j <= radSegs; j++) {
        const theta = (j / radSegs) * Math.PI * 2;
        const c = Math.cos(theta); // X
        const sn = Math.sin(theta); // Z (-1 = front, +1 = back)

        // Subtle suprasternal notch indent at anterior neck base & thoracic spine groove posteriorly
        let rMod = 1.0;
        if (s.y > 0.64 && s.y < 0.71 && sn < -0.75) {
          rMod -= 0.06 * (-sn - 0.75) * 4;
        }
        if (s.y < 0.62 && sn > 0.75) {
          rMod -= 0.04 * (sn - 0.75) * 4;
        }
        // Anterior Adam's apple / larynx subtle projection on mid-neck
        if (s.y > 0.71 && s.y < 0.75 && sn < -0.82) {
          rMod += 0.06 * (-sn - 0.82) * 5;
        }

        const x = c * s.rx * rMod;
        const z = s.zOff + sn * s.rz * rMod;
        positions.push(x, s.y, z);
      }
    }

    const row = radSegs + 1;
    for (let i = 0; i < slices.length - 1; i++) {
      for (let j = 0; j < radSegs; j++) {
        const a = i * row + j;
        const b = (i + 1) * row + j;
        const c = (i + 1) * row + (j + 1);
        const d = i * row + (j + 1);
        indices.push(a, d, b, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Tapered anatomical limb loft (for sculpted deltoid-biceps upper arm & tapered forearm)
  function createTaperedLimbGeo(THREE, profilePairs, radSegs = 14) {
    // profilePairs: [{ t: 0..1, rx, rz }] along +Y from 0 to 1
    const positions = [];
    const indices = [];
    for (let i = 0; i < profilePairs.length; i++) {
      const p = profilePairs[i];
      for (let j = 0; j <= radSegs; j++) {
        const ang = (j / radSegs) * Math.PI * 2;
        positions.push(Math.cos(ang) * p.rx, p.t, Math.sin(ang) * p.rz);
      }
    }
    const row = radSegs + 1;
    for (let i = 0; i < profilePairs.length - 1; i++) {
      for (let j = 0; j < radSegs; j++) {
        const a = i * row + j;
        const b = (i + 1) * row + j;
        const c = (i + 1) * row + (j + 1);
        const d = i * row + (j + 1);
        indices.push(a, d, b, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  // Create sculpted dental arch (8 curved anatomical teeth along a U-shaped parabola)
  function createDentalArch(THREE, isUpper, toothMat) {
    const grp = new THREE.Group();
    const count = 8;
    const archW = isUpper ? 0.025 : 0.0225;
    const archD = isUpper ? 0.028 : 0.025;
    const toothH = isUpper ? 0.0095 : 0.0080;

    for (let i = 0; i < count; i++) {
      // Angle from -68 deg to +68 deg along front dental arch
      const u = (i / (count - 1)) * 2 - 1;
      const ang = u * 1.18;
      const tx = Math.sin(ang) * archW;
      const tz = -Math.cos(ang) * archD;
      const isCentral = Math.abs(u) < 0.25;
      const tw = isCentral ? 0.0068 : 0.0056;

      const tGeo = new THREE.BoxGeometry(tw, toothH, 0.0038);
      const tooth = new THREE.Mesh(tGeo, toothMat);
      tooth.position.set(tx, isUpper ? -toothH * 0.5 : toothH * 0.5, tz);
      tooth.rotation.y = -ang;
      grp.add(tooth);
    }

    // Alveolar gum ridge arc behind teeth
    const gumPts = [];
    for (let k = 0; k <= 12; k++) {
      const ang = ((k / 12) * 2 - 1) * 1.25;
      gumPts.push(new THREE.Vector3(Math.sin(ang) * (archW * 0.96), 0, -Math.cos(ang) * (archD * 0.96)));
    }
    const gumGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(gumPts), 16, 0.0032, 6, false);
    const gumMat = new THREE.MeshPhysicalMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.45,
      roughness: 0.5
    });
    grp.add(new THREE.Mesh(gumGeo, gumMat));
    return grp;
  }

  // Create sculpted anatomical lip cushion (curved Cupid's bow upper lip or full lower lip + inner vibrating fold)
  function createAnatomicalLip(THREE, isUpper) {
    const grp = new THREE.Group();

    // Outer orbicularis oris muscular arch
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i <= 14; i++) {
      const u = (i / 14) * 2 - 1; // -1..+1 left-to-right across mouth
      const x = u * 0.0255;
      const zCurve = -0.011 * (1 - u * u); // protrudes forward at center, curves back to corners!
      const bow = isUpper
        ? 0.0032 * (1 - u * u) - 0.0014 * Math.exp(-Math.pow(u / 0.18, 2)) // Cupid's bow dip!
        : -0.0038 * (1 - u * u);
      outerPts.push(new THREE.Vector3(x, bow, zCurve));
      // Inner vibrating vermilion lip cushion protruding slightly forward into mouthpiece cup!
      const innerY = isUpper ? bow - 0.0035 * (1 - u * u) : bow + 0.0035 * (1 - u * u);
      innerPts.push(new THREE.Vector3(x * 0.78, innerY, zCurve - 0.0032 * (1 - u * u)));
    }

    const outerMat = new THREE.MeshPhysicalMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.62,
      roughness: 0.4
    });
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.88,
      roughness: 0.3
    });

    const outerMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(outerPts), 18, isUpper ? 0.0046 : 0.0052, 8, false),
      outerMat
    );
    const innerFold = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(innerPts), 16, 0.0030, 8, false),
      innerMat
    );

    grp.add(outerMesh, innerFold);
    grp.userData = { outerMat, innerMat, innerFold };
    return grp;
  }

  // ===========================================================================
  // MAIN SHARED ANATOMICAL HUMAN BUILDER
  // options:
  //   mode: 'wind' | 'typing'
  //   showBreathing: boolean (default true for wind, gentle idle for typing)
  //   showEarsDetail: boolean (detailed cochleas for wind, subtle for typing)
  //   showOpticDetail: boolean (prominent glowing eyes + optic nerves for typing)
  //   showAirParticles: boolean (trachea->mouth air particles for wind)
  // ===========================================================================
  function buildHuman(THREE, options = {}) {
    const mode = options.mode || 'wind';
    const isWind = mode === 'wind';
    const showOpticDetail = options.showOpticDetail ?? !isWind;
    const showEarsDetail = options.showEarsDetail ?? isWind;
    const showAirParticles = options.showAirParticles ?? isWind;

    const root = new THREE.Group();
    const shellMaterials = [];

    function trackShell(outlined) {
      if (outlined && outlined.userData) shellMaterials.push(outlined.userData);
      return outlined;
    }

    // -------------------------------------------------------------------------
    // A. SCULPTED HEAD, CRANIUM, ARTICULATED MANDIBLE, TEETH, PALATE, TONGUE & LIPS
    // -------------------------------------------------------------------------
    const headPivot = new THREE.Group();
    headPivot.position.set(...LANDMARKS.headCenter);
    root.add(headPivot);

    // Sculpted Cranium & Mid-Face Shell (upper jaw & facial contours cleanly sculpted!)
    const headGeo = new THREE.SphereGeometry(0.088, 34, 28);
    const hPos = headGeo.attributes.position;
    for (let i = 0; i < hPos.count; i++) {
      let x = hPos.getX(i);
      let y = hPos.getY(i);
      let z = hPos.getZ(i);

      // Realistic adult cranial vault + tapered lower face
      x *= 0.89;
      y *= 1.24;
      z *= z > 0 ? 1.15 : 1.03;

      // Subtle temporal hollowing at sides above ears
      if (y > 0.01 && y < 0.075 && Math.abs(x) > 0.062) {
        x *= 0.96;
      }

      // Narrow jawline cleanly toward mandible & chin (y < -0.015 in head coords)
      if (y < -0.012) {
        const j = 1.0 + (y + 0.012) * 2.85;
        x *= Math.max(0.42, j);
        z *= Math.max(0.58, j);
      }

      // Sculpted facial features on -Z front
      if (z < -0.020) {
        const ax = Math.abs(x);
        // Eye sockets recessed
        if (y > -0.008 && y < 0.030 && ax > 0.014 && ax < 0.052) z += 0.013;
        // Brow ridge
        if (y >= 0.026 && y < 0.044 && ax < 0.058) z -= 0.008;
        // Zygomatic cheekbones
        if (y > -0.032 && y < 0.002 && ax > 0.036 && ax < 0.068) z -= 0.007;
        // Nose bridge & tip
        if (y > -0.044 && y < 0.022 && ax < 0.016) {
          const prof = Math.cos(((y + 0.012) / 0.034) * (Math.PI * 0.5));
          z -= 0.024 * Math.max(0, prof) * (1 - ax / 0.016);
        }
        // Recessed oral opening around lips so our sculpted upper/lower lips & teeth shine clearly!
        if (y > -0.094 && y < -0.064 && ax < 0.028) {
          z += 0.006 * (1 - ax / 0.028);
        }
        // Sculpted chin prominence
        if (y <= -0.095 && y > -0.116 && ax < 0.026) {
          z -= 0.012 * (1 - ax / 0.026);
        }
      }
      hPos.setXYZ(i, x, y, z);
    }
    headGeo.computeVertexNormals();
    const headShell = trackShell(createOutlinedMesh(THREE, headGeo, 0x091933, 0x60a5fa, 0.11, 0.30, 10));
    headPivot.add(headShell);

    // Skeletal Maxilla (Upper Jawbone Shelf) + Upper Dental Arch (Teeth!)
    const boneMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.12,
      transparent: true,
      opacity: isWind ? 0.52 : 0.25,
      roughness: 0.45
    });
    const toothMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: isWind ? 0.86 : 0.38,
      roughness: 0.25
    });

    const upperArch = createDentalArch(THREE, true, toothMat);
    // Positioned directly behind upper lip in head-local coords (headCenter y=0.892, mouth y=0.812 -> local y=-0.080)
    upperArch.position.set(0, -0.069, -0.056);
    headPivot.add(upperArch);

    // Hard Palate Roof + Raised Soft Palate (Velum sealing Nasal Cavity!)
    const palateCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.064, -0.080), // Alveolar ridge behind upper incisors
      new THREE.Vector3(0, -0.053, -0.058), // Hard palate dome
      new THREE.Vector3(0, -0.056, -0.032), // Soft palate (velum) transition
      new THREE.Vector3(0, -0.066, -0.012)  // Velum sealed back against pharyngeal wall!
    ]);
    const palateMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      emissive: 0x3b82f6,
      emissiveIntensity: 0.22,
      transparent: true,
      opacity: isWind ? 0.55 : 0.20,
      side: THREE.DoubleSide
    });
    const palateGeo = new THREE.TubeGeometry(palateCurve, 18, 0.0085, 8, false);
    palateGeo.scale(2.1, 0.45, 1.0);
    headPivot.add(new THREE.Mesh(palateGeo, palateMat));

    // Translucent Nasal Cavity above Hard Palate (shows why raised velum seals off nose!)
    if (isWind) {
      const nasalGeo = new THREE.SphereGeometry(0.022, 12, 10);
      nasalGeo.scale(0.85, 0.72, 1.65);
      const nasalMesh = new THREE.Mesh(
        nasalGeo,
        new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.12, wireframe: true })
      );
      nasalMesh.position.set(0, -0.035, -0.056);
      headPivot.add(nasalMesh);
    }

    // ARTICULATED MANDIBLE (Lower Jawbone) pivoted accurately at TMJ condyles!
    const mandiblePivot = new THREE.Group();
    mandiblePivot.position.set(0, LANDMARKS.tmjY - LANDMARKS.headCenter[1], LANDMARKS.tmjZ); // (0, -0.030, -0.008)
    headPivot.add(mandiblePivot);

    // True U-shaped anatomical mandible: Left Condyle -> Left Angle -> Chin -> Right Angle -> Right Condyle
    const mandiblePts = [
      new THREE.Vector3(-0.060,  0.000,  0.000), // Left TMJ condyle
      new THREE.Vector3(-0.058, -0.048, -0.008), // Left ramus -> gonial angle
      new THREE.Vector3(-0.042, -0.072, -0.046), // Left mandibular body
      new THREE.Vector3(-0.016, -0.082, -0.078), // Left chin border
      new THREE.Vector3( 0.000, -0.084, -0.084), // Mentum (chin tip)
      new THREE.Vector3( 0.016, -0.082, -0.078), // Right chin border
      new THREE.Vector3( 0.042, -0.072, -0.046), // Right mandibular body
      new THREE.Vector3( 0.058, -0.048, -0.008), // Right gonial angle
      new THREE.Vector3( 0.060,  0.000,  0.000)  // Right TMJ condyle
    ];
    const mandibleMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(mandiblePts), 34, 0.0062, 8, false),
      boneMat
    );
    mandiblePivot.add(mandibleMesh);

    // Lower Dental Arch (mounted directly onto articulated mandible!)
    const lowerArch = createDentalArch(THREE, false, toothMat);
    lowerArch.position.set(0, -0.062, -0.047);
    mandiblePivot.add(lowerArch);

    // SCULPTED UPPER & LOWER LIPS (Orbicularis Oris + Vibrating Inner Folds + Buccinator Cheeks!)
    const upperLip = createAnatomicalLip(THREE, true);
    upperLip.position.set(0, -0.076, -0.085); // Directly behind mouth plane z=-0.098
    headPivot.add(upperLip);

    const lowerLip = createAnatomicalLip(THREE, false);
    // Mounted onto mandiblePivot so it naturally follows jaw opening while sealing against mouthpiece rim!
    lowerLip.position.set(0, -0.055, -0.077);
    mandiblePivot.add(lowerLip);

    // Buccinator & Modiolus Corner Anchor Bands (visible isometric tension anchoring lips!)
    const buccinatorMats = [];
    [-1, 1].forEach((side) => {
      const bCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.025, -0.080, -0.082), // Modiolus corner
        new THREE.Vector3(side * 0.050, -0.074, -0.056), // Cheek muscle band
        new THREE.Vector3(side * 0.056, -0.066, -0.026)  // Pterygomandibular anchor
      ]);
      const bMat = new THREE.MeshBasicMaterial({
        color: 0xfb7185,
        transparent: true,
        opacity: isWind ? 0.45 : 0.16
      });
      headPivot.add(new THREE.Mesh(new THREE.TubeGeometry(bCurve, 12, 0.0036, 6, false), bMat));
      buccinatorMats.push(bMat);
    });

    // MULTI-SEGMENT ARTICULATED MUSCULAR TONGUE (Root + Voicing Dorsum + Articulating Tip!)
    const tongueSegs = 12;
    const tongueRadSegs = 10;
    const tonguePts = [];
    for (let i = 0; i <= tongueSegs; i++) tonguePts.push(new THREE.Vector3());
    const tongueMat = new THREE.MeshPhysicalMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: isWind ? 0.48 : 0.18,
      transparent: true,
      opacity: isWind ? 0.78 : 0.25,
      roughness: 0.35
    });
    // Build a smooth parametric tongue mesh whose spine vertices update dynamically!
    const tongueGeo = new THREE.CylinderGeometry(0.011, 0.014, 0.065, tongueRadSegs, tongueSegs, false);
    const tongueBasePos = new Float32Array(tongueGeo.attributes.position.array);
    const tongueMesh = new THREE.Mesh(tongueGeo, tongueMat);
    headPivot.add(tongueMesh);

    function deformTongue(arch, tipFlick) {
      // Spine runs from u=0 (hyoid root at y=-0.118, z=-0.022) -> dorsal arch -> u=1 (tip behind upper teeth!)
      const pos = tongueGeo.attributes.position;
      const p0 = new THREE.Vector3(0, -0.115, -0.020);
      const p1 = new THREE.Vector3(0, -0.088 + arch * 0.019, -0.036); // Posterior dorsum ("aw" low -> "ee" high!)
      const p2 = new THREE.Vector3(0, -0.079 + arch * 0.016, -0.058); // Mid-blade
      const p3 = new THREE.Vector3(0, -0.081 + tipFlick * 0.015, -0.077 - tipFlick * 0.004); // Articulating tip!

      for (let i = 0; i < pos.count; i++) {
        const bx = tongueBasePos[i * 3];
        const by = tongueBasePos[i * 3 + 1]; // -0.0325 .. +0.0325
        const bz = tongueBasePos[i * 3 + 2];
        const u = Math.max(0, Math.min(1, (by + 0.0325) / 0.065));
        const inv = 1 - u;

        // Cubic Bezier center point along tongue midline
        const cx = 0;
        const cy = inv * inv * inv * p0.y + 3 * inv * inv * u * p1.y + 3 * inv * u * u * p2.y + u * u * u * p3.y;
        const cz = inv * inv * inv * p0.z + 3 * inv * inv * u * p1.z + 3 * inv * u * u * p2.z + u * u * u * p3.z;

        // Anatomical width & thickness profile (broad body, sleek tapering tip)
        const widthScale = 1.45 * Math.sin(Math.pow(u, 0.72) * Math.PI * 0.88 + 0.25);
        const thickScale = 0.62 * (1 - u * 0.52);

        pos.setXYZ(i, cx + bx * widthScale, cy + bz * thickScale, cz + bz * 0.25);
      }
      pos.needsUpdate = true;
      tongueGeo.computeVertexNormals();
    }
    deformTongue(0.5, 0.0);

    // EYES + IRISES + OPTIC NERVES (Rich golden-cyan for Typing on a Keyboard, sleek anatomical for Wind!)
    const eyeNodes = [];
    [-0.031, 0.031].forEach((ex) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(ex, 0.008, -0.074);
      headPivot.add(eyeGroup);

      const globe = createOutlinedMesh(
        THREE,
        new THREE.SphereGeometry(0.0115, 16, 14),
        showOpticDetail ? 0x0c4a6e : 0x091e38,
        showOpticDetail ? 0xfbbf24 : 0x38bdf8,
        showOpticDetail ? 0.36 : 0.24,
        showOpticDetail ? 0.82 : 0.45,
        14
      );
      eyeGroup.add(globe);

      const iris = new THREE.Mesh(
        new THREE.RingGeometry(0.0022, 0.0058, 18),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
      );
      iris.position.set(0, 0, -0.0118);
      eyeGroup.add(iris);
      eyeNodes.push(eyeGroup);

      if (showOpticDetail) {
        const opticCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(ex, 0.008, -0.062),
          new THREE.Vector3(ex * 0.42, 0.006, -0.012),
          new THREE.Vector3(ex * 0.62, 0.024, 0.058)
        ]);
        headPivot.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(opticCurve, 18, 0.0020, 6, false),
            new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.85 })
          )
        );
      }
    });

    // CEREBRAL HEMISPHERES, AUDITORY CORTEX (A1), MOTOR CORTEX (M1), CEREBELLUM & BRAINSTEM
    [-1, 1].forEach((side) => {
      const hemiGeo = new THREE.SphereGeometry(0.058, 20, 16);
      hemiGeo.scale(0.68, 0.86, 1.18);
      const bPos = hemiGeo.attributes.position;
      for (let i = 0; i < bPos.count; i++) {
        const vx = bPos.getX(i);
        const vy = bPos.getY(i);
        const vz = bPos.getZ(i);
        const g = 1.0 + 0.048 * Math.sin(vx * 110) * Math.cos(vy * 110) * Math.sin(vz * 110);
        bPos.setXYZ(i, vx * g, vy * g, vz * g);
      }
      hemiGeo.computeVertexNormals();
      const hemi = createOutlinedMesh(
        THREE,
        hemiGeo,
        0x4c1d95,
        showOpticDetail ? 0xf472b6 : 0xc084fc,
        0.26,
        0.60,
        12
      );
      hemi.position.set(side * 0.030, 0.038, 0.012);
      headPivot.add(hemi);
    });

    const auditoryNodes = [];
    if (showEarsDetail) {
      [-1, 1].forEach((side) => {
        const a1 = new THREE.Mesh(
          new THREE.SphereGeometry(0.015, 14, 12),
          new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.78 })
        );
        a1.scale.set(0.65, 0.85, 1.4);
        a1.position.set(side * 0.055, 0.015, 0.010);
        headPivot.add(a1);
        auditoryNodes.push(a1);
      });
    }

    const m1Mat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.72 });
    const m1Arc = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.005, 8, 20, Math.PI * 0.85), m1Mat);
    m1Arc.position.set(0, 0.042, 0.004);
    m1Arc.rotation.z = Math.PI * 0.075;
    headPivot.add(m1Arc);

    const cblGeo = new THREE.SphereGeometry(0.032, 14, 10);
    cblGeo.scale(1.25, 0.72, 0.88);
    const cerebellum = createOutlinedMesh(THREE, cblGeo, 0x581c87, 0xa78bfa, 0.30, 0.66, 12);
    cerebellum.position.set(0, -0.042, 0.058);
    headPivot.add(cerebellum);

    const bsCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.012, 0.018),
      new THREE.Vector3(0, -0.045, 0.028),
      new THREE.Vector3(0, -0.115, 0.028)
    ]);
    headPivot.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(bsCurve, 14, 0.0085, 8, false),
        new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.72 })
      )
    );

    // BILATERAL EARS: Sculpted Pinna -> Auditory Canal -> Eardrum -> Ossicles -> Spiral Cochlea -> CN VIII
    const eardrums = [];
    [-1, 1].forEach((side) => {
      const earGeo = new THREE.TorusGeometry(0.021, 0.0052, 8, 18, Math.PI * 1.45);
      earGeo.rotateY(Math.PI * 0.5);
      const pinna = createOutlinedMesh(THREE, earGeo, 0x0b1f3f, 0x60a5fa, 0.22, 0.58, 12);
      pinna.position.set(side * 0.083, -0.008, 0.012);
      headPivot.add(pinna);

      if (showEarsDetail) {
        const canalCurve = new THREE.LineCurve3(
          new THREE.Vector3(side * 0.082, -0.009, 0.012),
          new THREE.Vector3(side * 0.063, -0.011, 0.012)
        );
        headPivot.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(canalCurve, 6, 0.0036, 8, false),
            new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.45 })
          )
        );

        const drumGeo = new THREE.CircleGeometry(0.005, 16);
        drumGeo.rotateY(Math.PI * 0.5);
        const drum = new THREE.Mesh(
          drumGeo,
          new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.85, side: THREE.DoubleSide })
        );
        drum.position.set(side * 0.062, -0.011, 0.012);
        headPivot.add(drum);
        eardrums.push({ mesh: drum, baseX: side * 0.062, side });

        const ossCurve = new THREE.LineCurve3(
          new THREE.Vector3(side * 0.061, -0.011, 0.012),
          new THREE.Vector3(side * 0.054, -0.010, 0.012)
        );
        headPivot.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(ossCurve, 4, 0.0015, 6, false),
            new THREE.MeshBasicMaterial({ color: 0xfef08a })
          )
        );

        const spiralPts = [];
        for (let s = 0; s <= 32; s++) {
          const u = s / 32;
          const theta = u * Math.PI * 2 * 2.5;
          const rad = 0.0074 * (1 - u * 0.72);
          spiralPts.push(
            new THREE.Vector3(
              side * (0.052 - u * 0.006),
              -0.010 + Math.cos(theta) * rad,
              0.012 + Math.sin(theta) * rad
            )
          );
        }
        headPivot.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spiralPts), 36, 0.0017, 6, false),
            new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.92 })
          )
        );

        const cn8Curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.047, -0.010, 0.013),
          new THREE.Vector3(side * 0.022, -0.028, 0.024),
          new THREE.Vector3(side * 0.032, 0.002, 0.016),
          new THREE.Vector3(side * 0.052, 0.015, 0.010)
        ]);
        headPivot.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(cn8Curve, 18, 0.0021, 6, false),
            new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.86 })
          )
        );

        // Facial nerve (CN VII) -> lips/buccinator
        const cn7Curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.012, -0.045, 0.024),
          new THREE.Vector3(side * 0.048, -0.058, -0.020),
          new THREE.Vector3(side * 0.022, -0.078, -0.084)
        ]);
        headPivot.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(cn7Curve, 16, 0.0015, 5, false),
            new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.72 })
          )
        );
      }
    });

    // -------------------------------------------------------------------------
    // B. CONTOURED NECK & TORSO, SCM MUSCLES, CLAVICLES, LARYNX & TRACHEA
    // -------------------------------------------------------------------------
    const bodyShell = trackShell(
      createOutlinedMesh(THREE, createContouredNeckTorsoGeo(THREE), 0x08152b, 0x38bdf8, 0.10, 0.25, 18)
    );
    root.add(bodyShell);

    // Paired Sternocleidomastoid (SCM) Neck Muscle Bands (Mastoid behind ear -> Sternum/Clavicle!)
    [-1, 1].forEach((side) => {
      const scmCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.064, 0.835, 0.024),
        new THREE.Vector3(side * 0.046, 0.745, -0.016),
        new THREE.Vector3(side * 0.018, 0.652, -0.066)
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(scmCurve, 16, 0.0068, 7, false),
          new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.22 })
        )
      );
    });

    // Paired Rigid S-Curved Clavicles (Collarbones!)
    const skelBoneMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.48,
      roughness: 0.45
    });
    [-1, 1].forEach((side) => {
      const clavCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.018, 0.642, -0.072),
        new THREE.Vector3(side * 0.075, 0.652, -0.064),
        new THREE.Vector3(side * 0.140, 0.654, -0.026),
        new THREE.Vector3(side * 0.188, 0.648, 0.008)
      ]);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(clavCurve, 16, 0.0052, 7, false), skelBoneMat));
    });

    // Hyoid Bone, Shield-Shaped Larynx (Thyroid Cartilage) + Open V-Shaped Vocal Folds + Ringed Trachea
    if (isWind) {
      // Hyoid U-bone above larynx
      const hyoid = new THREE.Mesh(
        new THREE.TorusGeometry(0.015, 0.0022, 6, 14, Math.PI * 1.15),
        skelBoneMat
      );
      hyoid.rotation.x = Math.PI * 0.5;
      hyoid.rotation.z = Math.PI * 0.92;
      hyoid.position.set(0, 0.752, -0.024);
      root.add(hyoid);

      // Larynx thyroid cartilage shield
      const larynxMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.013, 0.026, 12, 1, true),
        new THREE.MeshPhysicalMaterial({
          color: 0x2dd4bf,
          emissive: 0x0d9488,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.44,
          side: THREE.DoubleSide
        })
      );
      larynxMesh.position.set(0, 0.728, -0.024);
      root.add(larynxMesh);

      // Visible Open V-Shaped Vocal Folds (Glottis held open for unobstructed breath!)
      [-1, 1].forEach((side) => {
        const vfCurve = new THREE.LineCurve3(
          new THREE.Vector3(0, 0.728, -0.036),
          new THREE.Vector3(side * 0.007, 0.728, -0.015)
        );
        root.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(vfCurve, 4, 0.0018, 5, false),
            new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.85 })
          )
        );
      });

      // Pharynx & Ringed Trachea descending cleanly down to carina bifurcation
      const tracheaCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.805, -0.024),
        new THREE.Vector3(0, 0.728, -0.024),
        new THREE.Vector3(0, 0.625, -0.014),
        new THREE.Vector3(0, 0.535, -0.004)
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(tracheaCurve, 18, 0.0105, 10, false),
          new THREE.MeshPhysicalMaterial({
            color: 0x38bdf8,
            emissive: 0x0ea5e9,
            emissiveIntensity: 0.3,
            transparent: true,
            opacity: 0.36
          })
        )
      );
      for (let r = 0; r < 8; r++) {
        const p = tracheaCurve.getPointAt(0.28 + r * 0.088);
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.0118, 0.0014, 6, 16, Math.PI * 1.5),
          new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.65 })
        );
        ring.rotation.x = Math.PI * 0.5;
        ring.rotation.z = Math.PI * 0.75;
        ring.position.copy(p);
        root.add(ring);
      }
    }

    // -------------------------------------------------------------------------
    // C. SEGMENTED SPINE + RIGID-BODY HINGED RIBCAGE (ZERO BONE STRETCHING!)
    //    Each rib pivots rigidly at its posterior costovertebral joint!
    // -------------------------------------------------------------------------
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.825, 0.028), // C1
      new THREE.Vector3(0, 0.725, 0.026), // C5 cervical lordosis
      new THREE.Vector3(0, 0.600, 0.054), // T3 thoracic kyphosis
      new THREE.Vector3(0, 0.420, 0.078), // T8
      new THREE.Vector3(0, 0.240, 0.062), // L1 lumbar lordosis
      new THREE.Vector3(0, 0.060, 0.066)  // L5
    ]);
    // Glowing spinal cord inside spinal canal
    root.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(spineCurve, 28, 0.0055, 8, false),
        new THREE.MeshBasicMaterial({
          color: showOpticDetail ? 0xfb7185 : 0x34d399,
          transparent: true,
          opacity: 0.90
        })
      )
    );
    // 18 Distinct Rigid Vertebrae (Cervical + Thoracic + Lumbar)
    for (let v = 0; v < 18; v++) {
      const u = v / 17;
      const vp = spineCurve.getPointAt(u);
      const vRad = 0.011 + u * 0.006;
      const vert = new THREE.Mesh(
        new THREE.CylinderGeometry(vRad, vRad * 1.05, 0.020, 10),
        skelBoneMat
      );
      vert.position.set(vp.x, vp.y, vp.z - 0.008);
      root.add(vert);
    }

    // Rigid-Body Hinged Ribs (8 pairs hinged at thoracic vertebrae — pump-handle & bucket-handle rotation!)
    const hingedRibs = [];
    for (let r = 0; r < 8; r++) {
      const uSpine = 0.28 + (r / 7) * 0.42; // T2 through T9
      const attachPt = spineCurve.getPointAt(uSpine);
      const rx = 0.106 + Math.sin((r / 7) * Math.PI * 0.86) * 0.052;
      const rz = 0.078 + Math.sin((r / 7) * Math.PI * 0.86) * 0.032;
      const isFalseRib = r >= 6;

      [-1, 1].forEach((side) => {
        // Pivot mounted RIGHT at the posterior vertebral joint!
        const ribPivot = new THREE.Group();
        ribPivot.position.set(side * 0.014, attachPt.y, attachPt.z - 0.005);
        root.add(ribPivot);

        // Build rigid curved rib geometry relative to its spinal hinge!
        const pts = [];
        const maxAng = isFalseRib ? Math.PI * 0.78 : Math.PI * 0.96;
        for (let k = 0; k <= 14; k++) {
          const frac = k / 14;
          const ang = frac * maxAng;
          // Curves backward slightly around costovertebral neck, sweeps wide laterally, drops downward & forward to sternum!
          const lx = side * Math.sin(ang) * rx;
          const lz = -(1 - Math.cos(ang)) * rz;
          const ly = -frac * 0.048 - Math.sin(frac * Math.PI) * 0.012;
          pts.push(new THREE.Vector3(lx, ly, lz));
        }
        const ribMesh = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.0034, 6, false),
          skelBoneMat
        );
        ribPivot.add(ribMesh);
        hingedRibs.push({ pivot: ribPivot, side, index: r });
      });
    }

    // Rigid Anatomical Sternum (glides smoothly up & forward with pump-handle rib lift — NEVER scales!)
    const sternumGroup = new THREE.Group();
    const sternumBasePos = new THREE.Vector3(0, 0.515, -0.088);
    sternumGroup.position.copy(sternumBasePos);
    root.add(sternumGroup);

    const manubrium = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.038, 0.009), skelBoneMat);
    manubrium.position.set(0, 0.095, 0.005);
    manubrium.rotation.x = 0.14;
    const sternBody = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.125, 0.008), skelBoneMat);
    sternBody.position.set(0, 0.010, -0.002);
    sternBody.rotation.x = 0.05;
    sternumGroup.add(manubrium, sternBody);

    // -------------------------------------------------------------------------
    // D. LUNGS, BRONCHIAL TREE, DIAPHRAGM & ABDOMINAL SUPPORT BANDS
    // -------------------------------------------------------------------------
    const lungsGroup = new THREE.Group();
    root.add(lungsGroup);
    const lungMats = [];

    if (isWind) {
      [-1, 1].forEach((side) => {
        const lobeGeo = new THREE.SphereGeometry(0.080, 20, 16);
        lobeGeo.scale(0.82, 1.60, 0.86);
        const lPos = lobeGeo.attributes.position;
        for (let i = 0; i < lPos.count; i++) {
          let lx = lPos.getX(i);
          let ly = lPos.getY(i);
          let lz = lPos.getZ(i);
          if (ly > 0) {
            const topTap = 1 - (ly / 0.13) * 0.44;
            lx *= topTap;
            lz *= topTap;
          } else {
            ly = Math.max(-0.115, ly * 0.90);
          }
          // Subtle cardiac notch on left lung (-X)
          if (side < 0 && lx > 0.015 && ly < -0.01 && lz < 0) {
            lx -= 0.014;
          }
          lPos.setXYZ(i, lx, ly, lz);
        }
        lobeGeo.computeVertexNormals();

        const lungMat = new THREE.MeshPhysicalMaterial({
          color: 0x0ea5e9,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.34,
          transparent: true,
          opacity: 0.28,
          roughness: 0.35,
          depthWrite: false
        });
        const lungMesh = new THREE.Mesh(lobeGeo, lungMat);
        lungMesh.position.set(side * 0.075, 0.46, 0.002);
        lungsGroup.add(lungMesh);
        lungMats.push(lungMat);

        // Glowing internal bronchial tree
        const mainBronchus = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.535, -0.004),
          new THREE.Vector3(side * 0.046, 0.505, 0.001),
          new THREE.Vector3(side * 0.080, 0.455, 0.004),
          new THREE.Vector3(side * 0.092, 0.385, 0.004)
        ]);
        const bMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.78 });
        lungsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(mainBronchus, 14, 0.0052, 6, false), bMat));
        [
          [[side * 0.046, 0.505, 0.001], [side * 0.074, 0.545, -0.012]],
          [[side * 0.066, 0.482, 0.003], [side * 0.108, 0.485, 0.016]],
          [[side * 0.080, 0.455, 0.004], [side * 0.056, 0.405, -0.022]],
          [[side * 0.086, 0.415, 0.004], [side * 0.112, 0.375, 0.020]]
        ].forEach(([a, b]) => {
          lungsGroup.add(
            new THREE.Mesh(
              new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(...a), new THREE.Vector3(...b)), 5, 0.0026, 5, false),
              bMat
            )
          );
        });
      });

      // Phrenic Nerves (C3-C5 -> Diaphragm!)
      [-1, 1].forEach((side) => {
        const phr = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.014, 0.70, 0.028),
          new THREE.Vector3(side * 0.042, 0.55, 0.008),
          new THREE.Vector3(side * 0.055, 0.34, 0.006)
        ]);
        root.add(
          new THREE.Mesh(
            new THREE.TubeGeometry(phr, 16, 0.0020, 5, false),
            new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
          )
        );
      });
    }

    // Dome-shaped Thoracic Diaphragm + Abdominal Support Bands
    const diaphGeo = new THREE.SphereGeometry(0.142, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.46);
    diaphGeo.scale(1.02, 0.46, 0.62);
    const diaphragm = new THREE.Mesh(
      diaphGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0xfb7185,
        emissive: 0xf43f5e,
        emissiveIntensity: 0.40,
        transparent: true,
        opacity: isWind ? 0.56 : 0.22,
        roughness: 0.4,
        side: THREE.DoubleSide
      })
    );
    diaphragm.position.set(0, 0.278, 0.004);
    root.add(diaphragm);

    const absBands = [];
    if (isWind) {
      for (let b = 0; b < 3; b++) {
        const bandGeo = new THREE.TorusGeometry(0.122 - b * 0.004, 0.0038, 6, 22, Math.PI * 0.85);
        bandGeo.rotateX(Math.PI * 0.5);
        bandGeo.rotateY(Math.PI * 0.575);
        bandGeo.scale(1.05, 1.0, 0.66);
        const bandMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.32 });
        const band = new THREE.Mesh(bandGeo, bandMat);
        band.position.set(0, 0.23 - b * 0.052, 0.0);
        root.add(band);
        absBands.push(bandMat);
      }
    }

    // -------------------------------------------------------------------------
    // E. TAPERED ANATOMICAL ARMS + 2-SEGMENT FINGERTIP-CONTACT IK HANDS!
    // -------------------------------------------------------------------------
    const upperProfile = [
      { t: 0.00, rx: 0.044, rz: 0.044 }, // Deltoid shoulder cap
      { t: 0.22, rx: 0.042, rz: 0.044 }, // Biceps/triceps belly
      { t: 0.65, rx: 0.036, rz: 0.037 },
      { t: 1.00, rx: 0.030, rz: 0.031 }  // Elbow taper
    ];
    const foreProfile = [
      { t: 0.00, rx: 0.031, rz: 0.031 }, // Elbow
      { t: 0.25, rx: 0.034, rz: 0.032 }, // Brachioradialis belly
      { t: 0.72, rx: 0.024, rz: 0.022 },
      { t: 1.00, rx: 0.021, rz: 0.017 }  // Oval anatomical wrist
    ];

    function createArticulatedArm(side) {
      const armGroup = new THREE.Group();
      root.add(armGroup);

      const upperArm = trackShell(
        createOutlinedMesh(THREE, createTaperedLimbGeo(THREE, upperProfile, 12), 0x091933, 0x38bdf8, 0.13, 0.34, 20)
      );
      const forearm = trackShell(
        createOutlinedMesh(THREE, createTaperedLimbGeo(THREE, foreProfile, 12), 0x091933, 0x38bdf8, 0.13, 0.34, 20)
      );
      armGroup.add(upperArm, forearm);

      // Shoulder & elbow subtle caps
      const jointMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 });
      const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.043, 10, 8), jointMat);
      const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.030, 10, 8), jointMat);
      armGroup.add(shoulderBall, elbowBall);

      // Internal brachial plexus motor nerve
      const nervePositions = new Float32Array(12);
      const nerveGeo = new THREE.BufferGeometry();
      nerveGeo.setAttribute('position', new THREE.BufferAttribute(nervePositions, 3));
      const nerveLine = new THREE.Line(
        nerveGeo,
        new THREE.LineBasicMaterial({
          color: showOpticDetail ? 0xfb7185 : 0x34d399,
          transparent: true,
          opacity: 0.90
        })
      );
      armGroup.add(nerveLine);

      // Sculpted Anatomical Hand (Palm + 4 articulated 2-link fingers + articulated 2-link thumb!)
      // Local Hand Frame: wrist at (0,0,0), fingers extend along -Z, palm faces -Y, back of hand faces +Y!
      const handGroup = new THREE.Group();
      armGroup.add(handGroup);

      const palmGeo = new THREE.BoxGeometry(0.074, 0.018, 0.078);
      const palm = createOutlinedMesh(THREE, palmGeo, 0x0c2444, 0x34d399, 0.32, 0.72, 14);
      palm.position.set(0, 0, -0.039);
      handGroup.add(palm);

      // 4 Fingers (Index, Middle, Ring, Pinky) — each with proximal + distal phalanx!
      // Index is closest to thumb side: for Left Hand (side=-1), thumb is on +X (medial), pinky on -X (lateral)!
      // For Right Hand (side=+1), thumb is on -X (medial), pinky on +X (lateral)!
      const fingerSpecs = [
        { name: 'index',  x: -side * 0.027, len1: 0.042, len2: 0.036 },
        { name: 'middle', x: -side * 0.009, len1: 0.046, len2: 0.039 },
        { name: 'ring',   x:  side * 0.009, len1: 0.043, len2: 0.036 },
        { name: 'pinky',  x:  side * 0.027, len1: 0.034, len2: 0.029 }
      ];
      const fingers = [];

      fingerSpecs.forEach((fs) => {
        const mcpPivot = new THREE.Group();
        mcpPivot.position.set(fs.x, 0, -0.078);
        handGroup.add(mcpPivot);

        const seg1Geo = new THREE.CylinderGeometry(0.0064, 0.0074, fs.len1, 8);
        seg1Geo.rotateX(Math.PI * 0.5);
        const seg1 = createOutlinedMesh(THREE, seg1Geo, 0x0e2a4d, 0x34d399, 0.38, 0.80, 18);
        seg1.position.set(0, 0, -fs.len1 * 0.5);
        mcpPivot.add(seg1);

        const pipPivot = new THREE.Group();
        pipPivot.position.set(0, 0, -fs.len1);
        mcpPivot.add(pipPivot);

        const seg2Geo = new THREE.CylinderGeometry(0.0052, 0.0064, fs.len2, 8);
        seg2Geo.rotateX(Math.PI * 0.5);
        const seg2 = createOutlinedMesh(THREE, seg2Geo, 0x0e2a4d, 0x38bdf8, 0.44, 0.86, 18);
        seg2.position.set(0, 0, -fs.len2 * 0.5);
        pipPivot.add(seg2);

        fingers.push({ mcp: mcpPivot, pip: pipPivot, len1: fs.len1, len2: fs.len2 });
      });

      // Articulated 2-Link Thumb on medial (-side * X) edge of palm
      const thumbMcp = new THREE.Group();
      thumbMcp.position.set(-side * 0.036, -0.004, -0.028);
      handGroup.add(thumbMcp);

      const th1Len = 0.032;
      const th2Len = 0.028;
      const th1Geo = new THREE.CylinderGeometry(0.0074, 0.0086, th1Len, 8);
      th1Geo.rotateX(Math.PI * 0.5);
      const th1 = createOutlinedMesh(THREE, th1Geo, 0x0e2a4d, 0x38bdf8, 0.40, 0.82, 18);
      th1.position.set(0, 0, -th1Len * 0.5);
      thumbMcp.add(th1);

      const thumbIp = new THREE.Group();
      thumbIp.position.set(0, 0, -th1Len);
      thumbMcp.add(thumbIp);

      const th2Geo = new THREE.CylinderGeometry(0.0062, 0.0072, th2Len, 8);
      th2Geo.rotateX(Math.PI * 0.5);
      const th2 = createOutlinedMesh(THREE, th2Geo, 0x0e2a4d, 0x38bdf8, 0.44, 0.88, 18);
      th2.position.set(0, 0, -th2Len * 0.5);
      thumbIp.add(th2);

      const thumbObj = { mcp: thumbMcp, pip: thumbIp, len1: th1Len, len2: th2Len };

      const upAxis = new THREE.Vector3(0, 1, 0);
      const dirVec = new THREE.Vector3();
      const shoulderPos = new THREE.Vector3(
        side < 0 ? LANDMARKS.leftShoulder[0] : LANDMARKS.rightShoulder[0],
        LANDMARKS.leftShoulder[1],
        LANDMARKS.leftShoulder[2]
      );

      // Exact 2-link finger IK inside hand local space: lands fingertip RIGHT ON localTarget!
      const invHandMat = new THREE.Matrix4();
      const localTgt = new THREE.Vector3();
      function aimFingerToWorldPoint(fObj, worldPt, curlSign = -1) {
        localTgt.copy(worldPt).applyMatrix4(invHandMat).sub(fObj.mcp.position);
        // Yaw horizontally toward target (-Z is forward!)
        const yaw = Math.atan2(-localTgt.x, Math.max(0.004, -localTgt.z));
        fObj.mcp.rotation.y = Math.max(-0.55, Math.min(0.55, yaw));

        // Planar distance in finger's vertical plane
        const horiz = Math.hypot(localTgt.x, Math.max(0.001, -localTgt.z));
        const vert = localTgt.y;
        const d = Math.max(0.015, Math.min((fObj.len1 + fObj.len2) * 0.99, Math.hypot(horiz, vert)));

        const basePitch = Math.atan2(vert, horiz); // +Y up, -Z forward => positive X rotation tilts -Z UP? Wait:
        // Three.js right-hand rule around +X: rotating (0, 0, -1) by +theta gives (0, +sin(theta), -cos(theta))!
        // So +rotation.x tilts finger UP (+Y), and -rotation.x curls finger DOWN (-Y toward palm)!
        const cosA = Math.max(-1, Math.min(1, (fObj.len1 * fObj.len1 + d * d - fObj.len2 * fObj.len2) / (2 * fObj.len1 * d)));
        const angA = Math.acos(cosA);
        const cosB = Math.max(-1, Math.min(1, (fObj.len1 * fObj.len1 + fObj.len2 * fObj.len2 - d * d) / (2 * fObj.len1 * fObj.len2)));
        const angB = Math.PI - Math.acos(cosB);

        // Arch knuckle gently UP (+angA) and bend distal joint DOWN (-angB) for natural arched playing curve!
        fObj.mcp.rotation.x = basePitch - curlSign * angA;
        fObj.pip.rotation.x = curlSign * angB;
      }

      /**
       * Position arm & hand with optional exact 3D fingertip world targets!
       * opts: {
       *   wristPos: Vector3,
       *   palmForward: Vector3 (world dir fingers point toward),
       *   palmUp: Vector3 (world dir back-of-hand faces),
       *   bendHint: Vector3 (world elbow bend direction),
       *   fingerCurls: [i, m, r, p] fallback curls (radians),
       *   thumbCurl: number,
       *   fingerTargets: [Vector3|null, Vector3|null, Vector3|null, Vector3|null],
       *   thumbTarget: Vector3|null
       * }
       */
      const mBasis = new THREE.Matrix4();
      const xAxis = new THREE.Vector3();
      const yAxis = new THREE.Vector3();
      const zAxis = new THREE.Vector3();

      function setPose(opts) {
        const {
          wristPos,
          palmForward,
          palmUp,
          bendHint,
          fingerCurls = [0.4, 0.4, 0.4, 0.4],
          thumbCurl = 0.3,
          fingerTargets = null,
          thumbTarget = null
        } = opts;

        const elbowPos = solveTwoBoneIK(
          THREE,
          shoulderPos,
          wristPos,
          LANDMARKS.upperArmLen,
          LANDMARKS.forearmLen,
          bendHint
        );

        shoulderBall.position.copy(shoulderPos);
        elbowBall.position.copy(elbowPos);

        // Upper arm shoulder -> elbow
        dirVec.subVectors(elbowPos, shoulderPos);
        upperArm.position.copy(shoulderPos);
        upperArm.scale.set(1, dirVec.length(), 1);
        upperArm.quaternion.setFromUnitVectors(upAxis, dirVec.normalize());

        // Forearm elbow -> wrist
        dirVec.subVectors(wristPos, elbowPos);
        forearm.position.copy(elbowPos);
        forearm.scale.set(1, dirVec.length(), 1);
        forearm.quaternion.setFromUnitVectors(upAxis, dirVec.normalize());

        // Build clean orthonormal hand basis (local -Z = palmForward, local +Y = palmUp)
        zAxis.copy(palmForward).normalize().negate(); // local +Z
        xAxis.crossVectors(palmUp, zAxis);
        if (xAxis.lengthSq() < 1e-5) xAxis.set(1, 0, 0);
        xAxis.normalize();
        yAxis.crossVectors(zAxis, xAxis).normalize();
        mBasis.makeBasis(xAxis, yAxis, zAxis);

        handGroup.position.copy(wristPos);
        handGroup.quaternion.setFromRotationMatrix(mBasis);
        handGroup.updateMatrixWorld(true);
        invHandMat.copy(handGroup.matrixWorld).invert();

        // Pose each finger either via EXACT 3D world fingertip contact IK or smooth curl!
        fingers.forEach((f, idx) => {
          const tgt = fingerTargets && fingerTargets[idx];
          if (tgt) {
            aimFingerToWorldPoint(f, tgt, -1);
          } else {
            const c = fingerCurls[idx] ?? 0.35;
            f.mcp.rotation.set(-c * 0.6, 0, 0);
            f.pip.rotation.set(-c * 0.9, 0, 0);
          }
        });

        if (thumbTarget) {
          aimFingerToWorldPoint(thumbObj, thumbTarget, -1);
        } else {
          thumbObj.mcp.rotation.set(-thumbCurl * 0.5, side * 0.48, 0);
          thumbObj.pip.rotation.set(-thumbCurl * 0.7, 0, 0);
        }

        // Update brachial plexus motor nerve path
        nervePositions[0] = 0;
        nervePositions[1] = 0.65;
        nervePositions[2] = 0.044;
        nervePositions[3] = shoulderPos.x;
        nervePositions[4] = shoulderPos.y;
        nervePositions[5] = shoulderPos.z;
        nervePositions[6] = elbowPos.x;
        nervePositions[7] = elbowPos.y;
        nervePositions[8] = elbowPos.z;
        nervePositions[9] = wristPos.x;
        nervePositions[10] = wristPos.y;
        nervePositions[11] = wristPos.z;
        nerveGeo.attributes.position.needsUpdate = true;
      }

      return { armGroup, handGroup, setPose, shoulderPos };
    }

    const leftArm = createArticulatedArm(-1);
    const rightArm = createArticulatedArm(1);

    // -------------------------------------------------------------------------
    // F. INTERNAL BREATH AIRFLOW PARTICLES (Lungs -> Trachea -> Oral Cavity -> Lips)
    // -------------------------------------------------------------------------
    let airGeo = null;
    let airPos = null;
    const airCount = 56;
    const airMeta = [];
    if (showAirParticles) {
      airPos = new Float32Array(airCount * 3);
      for (let i = 0; i < airCount; i++) {
        airMeta.push({
          prog: i / airCount,
          side: i % 2 === 0 ? -1 : 1,
          jitter: (Math.random() - 0.5) * 0.014,
          spd: 0.55 + Math.random() * 0.35
        });
      }
      airGeo = new THREE.BufferGeometry();
      airGeo.setAttribute('position', new THREE.BufferAttribute(airPos, 3));
      root.add(
        new THREE.Points(
          airGeo,
          new THREE.PointsMaterial({
            color: 0x7dd3fc,
            size: 0.010,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        )
      );
    }

    // -------------------------------------------------------------------------
    // G. BIOMECHANICALLY ACCURATE ANIMATION UPDATE
    // -------------------------------------------------------------------------
    function updateAnatomy(note, simTime, dt, headTiltX = 0.08) {
      headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, headTiltX, 0.1);

      const n = note || {
        pressureKPa: 2.5,
        flowLps: 0.22,
        tongueArch: 0.5,
        lipApertureMm: 1.1,
        articulationPulse: 0
      };

      // Breath cycle: 20% inhale, 80% controlled pressurized exhale
      const breathCycle = (simTime * (isWind ? 0.28 : 0.18)) % 1;
      const isInhale = breathCycle < 0.22;
      const lungFill = isInhale ? breathCycle / 0.22 : 1 - (breathCycle - 0.22) / 0.78;
      const ribAmp = isWind ? 1.0 : 0.35;

      // 1. RIGID-BODY HINGED RIB ROTATION (Pump-Handle & Bucket-Handle — ZERO bone scaling!)
      hingedRibs.forEach(({ pivot, side, index }) => {
        const lowerBoost = 0.72 + (index / 7) * 0.55;
        pivot.rotation.x = -lungFill * 0.082 * ribAmp * lowerBoost; // Anterior lift (pump handle)
        pivot.rotation.z = side * lungFill * 0.068 * ribAmp * lowerBoost; // Lateral wing lift (bucket handle)
      });

      // Sternum rides smoothly forward & upward on the anterior rib tips (rigid translation only!)
      sternumGroup.position.set(
        sternumBasePos.x,
        sternumBasePos.y + lungFill * 0.011 * ribAmp,
        sternumBasePos.z - lungFill * 0.012 * ribAmp
      );

      // 2. Soft elastic lung tissue expands inside the lifted ribcage
      if (isWind) {
        lungsGroup.scale.set(
          0.95 + lungFill * 0.095,
          0.95 + lungFill * 0.085,
          0.95 + lungFill * 0.095
        );
        const pGlow = Math.min(1, (n.pressureKPa || 3.5) / 10);
        lungMats.forEach((lm) => {
          lm.emissiveIntensity = isInhale ? 0.22 : 0.36 + pGlow * 0.52;
        });
        absBands.forEach((bm, idx) => {
          bm.opacity = isInhale ? 0.14 : 0.28 + pGlow * 0.46 + Math.sin(simTime * 3 + idx) * 0.06;
        });
      }

      // 3. Diaphragm dome descends/flattens on inhale, pushes smoothly upward on exhale
      diaphragm.position.y = 0.292 - lungFill * 0.024 * ribAmp;
      diaphragm.scale.y = 1.0 - lungFill * 0.24 * ribAmp;

      // 4. Deep Oral, Jaw, Tongue & Lip-to-Mouthpiece Biomechanics
      if (isWind) {
        const arch = n.tongueArch ?? 0.5;
        // Jaw opens slightly wider for low/wide voicing ("aw" trombone) and closes slightly for high ("ee" trumpet)
        const jawOpenRad = 0.03 + (1 - arch) * 0.095 + (isInhale ? 0.04 : 0);
        mandiblePivot.rotation.x = THREE.MathUtils.lerp(mandiblePivot.rotation.x, jawOpenRad, 0.12);

        // Periodic crisp tongue-tip articulation flick behind upper incisors
        const flick = n.articulationPulse ?? Math.max(0, 1 - ((simTime * 0.9) % 1) * 6.5);
        deformTongue(arch, isInhale ? 0 : flick);

        // Aeroelastic Bernoulli lip oscillation inside the mouthpiece cup!
        const buzzFreq = 26 + Math.min(28, (n.freqHz || 250) / 18);
        const buzz = isInhale ? 0 : 0.5 + 0.5 * Math.sin(simTime * buzzFreq);
        const apMm = n.lipApertureMm || 1.1;
        const gapM = (apMm * 0.0012) * (0.35 + buzz * 1.1);

        // Upper & lower inner vibrating lip margins separate & snap shut cleanly against mouthpiece rim!
        upperLip.userData.innerFold.position.y = gapM * 0.55;
        upperLip.userData.innerFold.position.z = -buzz * 0.0022;
        lowerLip.userData.innerFold.position.y = -gapM * 0.55;
        lowerLip.userData.innerFold.position.z = -buzz * 0.0018;

        const pGlow = Math.min(1, (n.pressureKPa || 3.5) / 10);
        upperLip.userData.innerMat.emissiveIntensity = isInhale ? 0.12 : 0.35 + pGlow * 0.65;
        lowerLip.userData.innerMat.emissiveIntensity = isInhale ? 0.12 : 0.35 + pGlow * 0.65;
        buccinatorMats.forEach((bm) => {
          bm.opacity = isInhale ? 0.22 : 0.38 + pGlow * 0.38;
        });
      }

      // 5. Eardrum vibration & cortical pulse
      eardrums.forEach((ed) => {
        ed.mesh.position.x = ed.baseX + ed.side * Math.sin(simTime * 28) * 0.0012;
      });
      const cPulse = 0.65 + 0.35 * Math.sin(simTime * 4.5);
      auditoryNodes.forEach((a1) => a1.scale.setScalar(0.95 + cPulse * 0.12));
      m1Mat.opacity = 0.55 + 0.38 * Math.sin(simTime * 4.5 + 1.4);

      // 6. Airflow particles rising through trachea -> glottis -> oral palate channel -> lip aperture!
      if (showAirParticles && airGeo && dt > 0) {
        const flowSpd = 0.72 + (n.flowLps || 0.25) * 1.35;
        const arch = n.tongueArch ?? 0.5;
        for (let i = 0; i < airCount; i++) {
          const m = airMeta[i];
          m.prog = (m.prog + dt * m.spd * flowSpd * (isInhale ? -0.8 : 1.0) + 1.0) % 1.0;
          const p = m.prog;
          let x, y, z;
          if (p < 0.30) {
            const u = p / 0.30;
            x = m.side * 0.075 * (1 - u) + m.jitter * (1 - u);
            y = 0.36 + u * 0.175;
            z = 0.002 * (1 - u);
          } else if (p < 0.70) {
            const u = (p - 0.30) / 0.40;
            x = m.jitter * 0.32;
            y = 0.535 + u * 0.275;
            z = -0.004 - u * 0.022;
          } else {
            // Sweeps cleanly OVER the arched tongue and UNDER the hard palate right to the lip slit!
            const u = (p - 0.70) / 0.30;
            x = m.jitter * 0.18 * (1 - u);
            const palateClearY = 0.818 + Math.sin(u * Math.PI) * (0.014 - arch * 0.004);
            y = palateClearY * (1 - u) + LANDMARKS.mouth[1] * u;
            z = -0.026 - u * 0.074;
          }
          airPos[i * 3] = x;
          airPos[i * 3 + 1] = y;
          airPos[i * 3 + 2] = z;
        }
        airGeo.attributes.position.needsUpdate = true;
      }
    }

    function setXRay(isXRay) {
      shellMaterials.forEach(({ fillMat, lineMat }) => {
        fillMat.opacity = isXRay ? 0.035 : 0.11;
        lineMat.opacity = isXRay ? 0.14 : 0.28;
      });
    }

    return {
      root,
      headPivot,
      mandiblePivot,
      leftArm,
      rightArm,
      updateAnatomy,
      setXRay,
      LANDMARKS
    };
  }

  return {
    LANDMARKS,
    createOutlinedMesh,
    buildHuman
  };
})();
