/* ============================================================================
   WIND INSTRUMENTS — TRUE-TO-SCALE 3D MUSICIAN & BRASS INSTRUMENT BUILDERS
   1.0 Three.js unit = 1.00 meter.
   Shared anatomical human musician (brain, bilateral cochleas, vocal tract,
   ribcage, lungs, diaphragm, 4 motor nerve tracts, analytical 2-bone IK arms)
   + distinct procedural builders for French Horn, Trumpet, and Tenor Trombone.
   ============================================================================ */

window.WIND_BUILDERS = (() => {
  // ---------------------------------------------------------------------------
  // SHARED MATERIAL & GEOMETRY HELPERS
  // ---------------------------------------------------------------------------
  function createOutlinedMesh(
    THREE,
    geometry,
    fillColor = 0x0b1d3a,
    lineColor = 0x38bdf8,
    fillOpacity = 0.16,
    lineOpacity = 0.45,
    thresholdAngle = 16
  ) {
    const group = new THREE.Group();
    const fillMat = new THREE.MeshPhysicalMaterial({
      color: fillColor,
      transparent: true,
      opacity: fillOpacity,
      roughness: 0.35,
      metalness: 0.08,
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

  function createBrassMaterials(THREE, brassHex = 0xebb954, silverHex = 0xdde7f5) {
    const brass = new THREE.MeshStandardMaterial({
      color: brassHex,
      metalness: 0.88,
      roughness: 0.22,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide
    });
    const brassInner = new THREE.MeshStandardMaterial({
      color: 0xd99b26,
      metalness: 0.82,
      roughness: 0.3,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide
    });
    const silver = new THREE.MeshStandardMaterial({
      color: silverHex,
      metalness: 0.92,
      roughness: 0.16,
      transparent: true,
      opacity: 0.98,
      side: THREE.DoubleSide
    });
    const pearl = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      metalness: 0.15,
      roughness: 0.2,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.12
    });
    const edgeWire = new THREE.LineBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.18
    });
    return { brass, brassInner, silver, pearl, edgeWire };
  }

  // Create a smooth flared brass bell LatheGeometry (open along -Z when rotated)
  function createFlaredBellGeo(THREE, length, rStart, rEnd, power = 3.2, radialSegs = 36, lenSegs = 28) {
    const pts = [];
    for (let i = 0; i <= lenSegs; i++) {
      const u = i / lenSegs;
      // Exponential-Bessel style flare profile
      const flare = Math.pow(u, power) + 0.18 * Math.pow(u, 1.35);
      const norm = flare / 1.18;
      const r = rStart + (rEnd - rStart) * norm;
      pts.push(new THREE.Vector2(r, u * length));
    }
    // Slight rolled bell rim bead at exit
    pts.push(new THREE.Vector2(rEnd + 0.0025, length));
    pts.push(new THREE.Vector2(rEnd + 0.0025, length - 0.004));
    const geo = new THREE.LatheGeometry(pts, radialSegs);
    // Rotate so bell starts at y=0 and opens along -Z
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  // Create a realistic brass mouthpiece LatheGeometry along -Z (rim at z=0)
  function createMouthpieceGeo(THREE, profile = 'cup', rimRadius = 0.009, length = 0.075) {
    const pts = [];
    const rimOuter = rimRadius + 0.0036;
    const throatR = profile === 'deep-bowl' ? 0.0052 : profile === 'funnel' ? 0.0042 : 0.0038;
    const cupDepth = profile === 'deep-bowl' ? 0.028 : profile === 'funnel' ? 0.025 : 0.020;

    // Rim face & outer cup silhouette
    pts.push(new THREE.Vector2(rimRadius * 0.85, 0.0));
    pts.push(new THREE.Vector2(rimOuter, 0.001));
    pts.push(new THREE.Vector2(rimOuter, 0.0055));
    pts.push(new THREE.Vector2(rimRadius + 0.0018, cupDepth * 0.65));
    pts.push(new THREE.Vector2(throatR + 0.0024, cupDepth));
    pts.push(new THREE.Vector2(throatR + 0.0016, cupDepth + 0.012));
    pts.push(new THREE.Vector2(throatR + 0.0022, length));

    const geo = new THREE.LatheGeometry(pts, 24);
    geo.rotateX(-Math.PI * 0.5);
    return geo;
  }

  // Analytical 2-bone IK solver: returns elbow position given shoulder, wrist, lengths & bend hint
  function solveTwoBoneIK(THREE, shoulder, wrist, len1, len2, bendHint) {
    const toWrist = new THREE.Vector3().subVectors(wrist, shoulder);
    const maxReach = (len1 + len2) * 0.992;
    const minReach = Math.abs(len1 - len2) + 0.02;
    const dist = Math.max(minReach, Math.min(maxReach, toWrist.length()));
    const dir = toWrist.clone().normalize();

    // Law of cosines for shoulder angle
    const cosA = Math.max(-1, Math.min(1, (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist)));
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));

    // Orthogonal bend axis from bendHint projected perpendicular to dir
    const bendDir = bendHint.clone().addScaledVector(dir, -bendHint.dot(dir));
    if (bendDir.lengthSq() < 1e-5) bendDir.set(0, -1, 0);
    bendDir.normalize();

    return shoulder
      .clone()
      .addScaledVector(dir, len1 * cosA)
      .addScaledVector(bendDir, len1 * sinA);
  }

  // ===========================================================================
  // 1. SHARED ANATOMICAL 3D MUSICIAN (TRUE TO SCALE: 1.0 = 1.0 METER)
  // ===========================================================================
  function buildMusician(THREE, ANATOMY) {
    const root = new THREE.Group();
    const shellMaterials = []; // Translucent outer skin/torso meshes for cutaway control

    function trackShell(outlined) {
      if (outlined && outlined.userData) {
        shellMaterials.push(outlined.userData);
      }
      return outlined;
    }

    // -------------------------------------------------------------------------
    // A. HEAD, SCULPTED FACE, ORAL CAVITY, TONGUE, BRAIN & BILATERAL COCHLEAS
    // -------------------------------------------------------------------------
    const headPivot = new THREE.Group();
    headPivot.position.set(...ANATOMY.headCenter);
    root.add(headPivot);

    // Sculpted adult cranium + jaw + facial relief (height ~23 cm, width ~15.8 cm, depth ~19.6 cm)
    const headGeo = new THREE.SphereGeometry(0.088, 30, 24);
    const hPos = headGeo.attributes.position;
    for (let i = 0; i < hPos.count; i++) {
      let x = hPos.getX(i);
      let y = hPos.getY(i);
      let z = hPos.getZ(i);

      // True human skull proportions
      x *= 0.90;
      y *= 1.28;
      z *= z > 0 ? 1.15 : 1.04;

      // Taper jaw & chin downward
      if (y < -0.01) {
        const jaw = 1.0 + y * 2.6;
        x *= Math.max(0.46, jaw);
        z *= Math.max(0.62, jaw);
      }

      // Facial features on -Z front
      if (z < -0.025) {
        const ax = Math.abs(x);
        // Eye sockets
        if (y > -0.005 && y < 0.032 && ax > 0.015 && ax < 0.052) z += 0.012;
        // Brow ridge
        if (y >= 0.028 && y < 0.044 && ax < 0.058) z -= 0.008;
        // Nose bridge & tip
        if (y > -0.045 && y < 0.022 && ax < 0.016) {
          const prof = Math.cos(((y + 0.012) / 0.034) * (Math.PI * 0.5));
          z -= 0.022 * Math.max(0, prof) * (1 - ax / 0.016);
        }
        // Embouchure lips protrusion right around mouth (y ~ -0.080 in head local coords!)
        if (y > -0.095 && y <= -0.062 && ax < 0.028) {
          z -= 0.014 * (1 - ax / 0.028);
        }
        // Chin
        if (y <= -0.095 && y > -0.118 && ax < 0.030) {
          z -= 0.011 * (1 - ax / 0.030);
        }
      }
      hPos.setXYZ(i, x, y, z);
    }
    headGeo.computeVertexNormals();
    const headShell = trackShell(createOutlinedMesh(THREE, headGeo, 0x091933, 0x60a5fa, 0.13, 0.36, 9));
    headPivot.add(headShell);

    // Orbicularis Oris (vibrating lip ring right at mouth!)
    const lipRingGeo = new THREE.TorusGeometry(0.014, 0.0045, 10, 20);
    const lipMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.86,
      roughness: 0.35
    });
    const lipRing = new THREE.Mesh(lipRingGeo, lipMat);
    lipRing.position.set(0, -0.080, -0.092);
    headPivot.add(lipRing);

    // Internal Oral Cavity & Animated Arched Tongue
    const tongueGeo = new THREE.SphereGeometry(0.024, 16, 12);
    tongueGeo.scale(0.85, 0.48, 1.45);
    const tongueMat = new THREE.MeshPhysicalMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.72,
      roughness: 0.4
    });
    const tongueMesh = new THREE.Mesh(tongueGeo, tongueMat);
    tongueMesh.position.set(0, -0.078, -0.052);
    headPivot.add(tongueMesh);

    // Subtle Eyes (adds immediate human legibility)
    [-0.031, 0.031].forEach((ex) => {
      const eyeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.011, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5 })
      );
      eyeMesh.position.set(ex, 0.008, -0.074);
      headPivot.add(eyeMesh);
    });

    // Cerebral Hemispheres with subtle cortical gyri folds
    const brainMatList = [];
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
      const hemi = createOutlinedMesh(THREE, hemiGeo, 0x4c1d95, 0xc084fc, 0.25, 0.58, 12);
      hemi.position.set(side * 0.030, 0.038, 0.012);
      headPivot.add(hemi);
      brainMatList.push(hemi.userData.fillMat);
    });

    // Highlighted Bilateral Auditory Cortex (A1 / Superior Temporal Gyrus)
    const auditoryNodes = [];
    [-1, 1].forEach((side) => {
      const a1Mat = new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.78 });
      const a1 = new THREE.Mesh(new THREE.SphereGeometry(0.016, 14, 12), a1Mat);
      a1.scale.set(0.65, 0.85, 1.4);
      a1.position.set(side * 0.055, 0.015, 0.010);
      headPivot.add(a1);
      auditoryNodes.push(a1);
    });

    // Highlighted Primary Motor Cortex (M1 strip across top crown)
    const m1Mat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.72 });
    const m1Arc = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.0055, 8, 20, Math.PI * 0.85), m1Mat);
    m1Arc.position.set(0, 0.042, 0.004);
    m1Arc.rotation.z = Math.PI * 0.075;
    headPivot.add(m1Arc);

    // Cerebellum (back-bottom of cranium)
    const cblGeo = new THREE.SphereGeometry(0.032, 14, 10);
    cblGeo.scale(1.25, 0.72, 0.88);
    const cerebellum = createOutlinedMesh(THREE, cblGeo, 0x581c87, 0xa78bfa, 0.32, 0.68, 12);
    cerebellum.position.set(0, -0.042, 0.058);
    headPivot.add(cerebellum);

    // Brainstem
    const bsCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.012, 0.018),
      new THREE.Vector3(0, -0.045, 0.028),
      new THREE.Vector3(0, -0.115, 0.025)
    ]);
    headPivot.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(bsCurve, 14, 0.009, 8, false),
        new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.72 })
      )
    );

    // Bilateral Detailed Auditory System: Pinna -> Canal -> Eardrum -> Ossicles -> Spiral Cochlea -> CN VIII
    const eardrums = [];
    const cochleas = [];
    [-1, 1].forEach((side) => {
      // Sculpted Outer Pinna
      const earGeo = new THREE.TorusGeometry(0.022, 0.0055, 8, 18, Math.PI * 1.45);
      earGeo.rotateY(Math.PI * 0.5);
      const pinna = createOutlinedMesh(THREE, earGeo, 0x0b1f3f, 0x60a5fa, 0.22, 0.62, 12);
      pinna.position.set(side * 0.084, -0.008, 0.012);
      headPivot.add(pinna);

      // Auditory Canal (2.5 cm inward)
      const canalCurve = new THREE.LineCurve3(
        new THREE.Vector3(side * 0.083, -0.009, 0.012),
        new THREE.Vector3(side * 0.063, -0.011, 0.012)
      );
      headPivot.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(canalCurve, 6, 0.0038, 8, false),
          new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.45 })
        )
      );

      // Vibrating Tympanic Membrane (Eardrum)
      const drumGeo = new THREE.CircleGeometry(0.0052, 16);
      drumGeo.rotateY(Math.PI * 0.5);
      const drumMat = new THREE.MeshBasicMaterial({
        color: 0xf472b6,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      });
      const drum = new THREE.Mesh(drumGeo, drumMat);
      drum.position.set(side * 0.062, -0.011, 0.012);
      headPivot.add(drum);
      eardrums.push({ mesh: drum, baseX: side * 0.062, side });

      // Ossicular Chain (Malleus - Incus - Stapes bridge)
      const ossCurve = new THREE.LineCurve3(
        new THREE.Vector3(side * 0.061, -0.011, 0.012),
        new THREE.Vector3(side * 0.054, -0.010, 0.012)
      );
      headPivot.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(ossCurve, 4, 0.0016, 6, false),
          new THREE.MeshBasicMaterial({ color: 0xfef08a })
        )
      );

      // 2.5-Turn Spiral Cochlea!
      const spiralPts = [];
      const turns = 2.5;
      for (let s = 0; s <= 32; s++) {
        const u = s / 32;
        const theta = u * Math.PI * 2 * turns;
        const rad = 0.0075 * (1 - u * 0.72);
        spiralPts.push(
          new THREE.Vector3(
            side * (0.052 - u * 0.006),
            -0.010 + Math.cos(theta) * rad,
            0.012 + Math.sin(theta) * rad
          )
        );
      }
      const cochleaCurve = new THREE.CatmullRomCurve3(spiralPts);
      const cochleaMat = new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.92 });
      const cochlea = new THREE.Mesh(new THREE.TubeGeometry(cochleaCurve, 36, 0.0018, 6, false), cochleaMat);
      headPivot.add(cochlea);
      cochleas.push(cochlea);

      // Vestibulocochlear Nerve (CN VIII) -> Brainstem -> A1
      const cn8Curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.047, -0.010, 0.013),
        new THREE.Vector3(side * 0.022, -0.028, 0.024),
        new THREE.Vector3(side * 0.032, 0.002, 0.016),
        new THREE.Vector3(side * 0.052, 0.015, 0.010)
      ]);
      headPivot.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(cn8Curve, 18, 0.0022, 6, false),
          new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.86 })
        )
      );
    });

    // Cranial Nerves (CN VII Facial -> Lips, CN XII Hypoglossal -> Tongue)
    [-1, 1].forEach((side) => {
      const cn7Curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.012, -0.045, 0.024),
        new THREE.Vector3(side * 0.048, -0.058, -0.020),
        new THREE.Vector3(side * 0.016, -0.080, -0.088)
      ]);
      headPivot.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(cn7Curve, 16, 0.0016, 5, false),
          new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.72 })
        )
      );
    });

    // -------------------------------------------------------------------------
    // B. NECK, TORSO, RIBCAGE, LUNGS, BRONCHIAL TREE & DIAPHRAGM
    // -------------------------------------------------------------------------
    const neckGeo = new THREE.CylinderGeometry(0.052, 0.062, 0.14, 18, 3, true);
    const neck = trackShell(createOutlinedMesh(THREE, neckGeo, 0x091933, 0x38bdf8, 0.13, 0.34, 16));
    neck.position.set(0, 0.72, 0.0);
    root.add(neck);

    // Translucent Torso Bust (shoulders at y=0.64, waist/pelvis down to y=0.0)
    const torsoPts = [
      new THREE.Vector2(0.148, 0.0),
      new THREE.Vector2(0.132, 0.16),
      new THREE.Vector2(0.158, 0.38),
      new THREE.Vector2(0.188, 0.56),
      new THREE.Vector2(0.195, 0.635),
      new THREE.Vector2(0.072, 0.675)
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 24);
    torsoGeo.scale(1.06, 1.0, 0.64);
    const torso = trackShell(createOutlinedMesh(THREE, torsoGeo, 0x08152b, 0x38bdf8, 0.10, 0.28, 16));
    root.add(torso);

    // Larynx & Ringed Trachea (connecting oral pharynx straight down to lungs!)
    const tracheaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.80, -0.036),
      new THREE.Vector3(0, 0.72, -0.022),
      new THREE.Vector3(0, 0.61, -0.008),
      new THREE.Vector3(0, 0.535, 0.0)
    ]);
    root.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(tracheaCurve, 18, 0.011, 10, false),
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          emissive: 0x0ea5e9,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.42,
          roughness: 0.3
        })
      )
    );
    // Cartilaginous Tracheal Rings
    for (let r = 0; r < 8; r++) {
      const p = tracheaCurve.getPointAt(0.2 + r * 0.095);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.0125, 0.0014, 6, 16),
        new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.65 })
      );
      ring.rotation.x = Math.PI * 0.5;
      ring.position.copy(p);
      root.add(ring);
    }

    // Articulated Translucent Ribcage (7 pairs of curved ribs + sternum!)
    const ribcageGroup = new THREE.Group();
    root.add(ribcageGroup);
    const ribMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.34 });

    for (let r = 0; r < 7; r++) {
      const ry = 0.575 - r * 0.038;
      const rx = 0.118 + Math.sin((r / 6) * Math.PI * 0.85) * 0.044;
      const rz = 0.074 + Math.sin((r / 6) * Math.PI * 0.85) * 0.028;
      [-1, 1].forEach((side) => {
        const pts = [];
        for (let k = 0; k <= 12; k++) {
          const ang = (k / 12) * Math.PI * 0.92;
          pts.push(
            new THREE.Vector3(
              side * Math.sin(ang) * rx,
              ry - Math.sin(ang * 0.5) * 0.016,
              Math.cos(ang) * rz + 0.01
            )
          );
        }
        const ribGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.0032, 6, false);
        ribcageGroup.add(new THREE.Mesh(ribGeo, ribMat));
      });
    }
    // Sternum
    const sternum = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.16, 0.008),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.32 })
    );
    sternum.position.set(0, 0.495, -0.088);
    ribcageGroup.add(sternum);

    // Translucent Left & Right Lungs + Glowing Internal Bronchial Trees!
    const lungsGroup = new THREE.Group();
    root.add(lungsGroup);
    const lungMats = [];
    const lungMeshes = [];

    [-1, 1].forEach((side) => {
      const lobeGeo = new THREE.SphereGeometry(0.082, 20, 16);
      lobeGeo.scale(0.84, 1.62, 0.88);
      // Flatten base against diaphragm & taper apex
      const lPos = lobeGeo.attributes.position;
      for (let i = 0; i < lPos.count; i++) {
        let lx = lPos.getX(i);
        let ly = lPos.getY(i);
        let lz = lPos.getZ(i);
        if (ly > 0) {
          const topTap = 1 - (ly / 0.133) * 0.42;
          lx *= topTap;
          lz *= topTap;
        } else {
          // Concave diaphragmatic base
          ly = Math.max(-0.118, ly * 0.92);
        }
        lPos.setXYZ(i, lx, ly, lz);
      }
      lobeGeo.computeVertexNormals();

      const lungMat = new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.30,
        roughness: 0.35,
        depthWrite: false
      });
      const lungMesh = new THREE.Mesh(lobeGeo, lungMat);
      lungMesh.position.set(side * 0.078, 0.46, 0.004);
      lungsGroup.add(lungMesh);
      lungMats.push(lungMat);
      lungMeshes.push(lungMesh);

      // Glowing Bronchial Tree inside each lung
      const mainBronchus = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.535, 0.0),
        new THREE.Vector3(side * 0.048, 0.505, 0.003),
        new THREE.Vector3(side * 0.082, 0.455, 0.006),
        new THREE.Vector3(side * 0.095, 0.385, 0.005)
      ]);
      const bronchusMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.78 });
      lungsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(mainBronchus, 14, 0.0055, 6, false), bronchusMat));

      // Secondary bronchiole twigs
      const twigs = [
        [[side * 0.048, 0.505, 0.003], [side * 0.075, 0.545, -0.012]],
        [[side * 0.068, 0.482, 0.005], [side * 0.112, 0.485, 0.018]],
        [[side * 0.082, 0.455, 0.006], [side * 0.056, 0.405, -0.025]],
        [[side * 0.088, 0.415, 0.006], [side * 0.115, 0.375, 0.022]]
      ];
      twigs.forEach(([a, b]) => {
        const c = new THREE.LineCurve3(new THREE.Vector3(...a), new THREE.Vector3(...b));
        lungsGroup.add(new THREE.Mesh(new THREE.TubeGeometry(c, 5, 0.0028, 5, false), bronchusMat));
      });
    });

    // Dome-Shaped Thoracic Diaphragm (animates downward on inhale, pushes up on exhale!)
    const diaphGeo = new THREE.SphereGeometry(0.145, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.46);
    diaphGeo.scale(1.02, 0.46, 0.62);
    const diaphMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.42,
      transparent: true,
      opacity: 0.56,
      roughness: 0.4,
      side: THREE.DoubleSide
    });
    const diaphragm = new THREE.Mesh(diaphGeo, diaphMat);
    diaphragm.position.set(0, 0.275, 0.006);
    root.add(diaphragm);

    // Abdominal support muscle bands (pulse subtly under exhalation pressure)
    const absBands = [];
    for (let b = 0; b < 3; b++) {
      const bandGeo = new THREE.TorusGeometry(0.125 - b * 0.004, 0.004, 6, 22, Math.PI * 0.85);
      bandGeo.rotateX(Math.PI * 0.5);
      bandGeo.rotateY(Math.PI * 0.575);
      bandGeo.scale(1.05, 1.0, 0.66);
      const bandMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.32 });
      const band = new THREE.Mesh(bandGeo, bandMat);
      band.position.set(0, 0.23 - b * 0.052, 0.0);
      root.add(band);
      absBands.push(bandMat);
    }

    // Spinal Cord + Phrenic Nerve (C3-C5 -> Diaphragm)
    const spineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.82, 0.025),
      new THREE.Vector3(0, 0.66, 0.045),
      new THREE.Vector3(0, 0.42, 0.072),
      new THREE.Vector3(0, 0.08, 0.064)
    ]);
    root.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(spineCurve, 24, 0.0065, 8, false),
        new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.88 })
      )
    );

    [-1, 1].forEach((side) => {
      const phrenicCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.012, 0.70, 0.032),
        new THREE.Vector3(side * 0.042, 0.55, 0.012),
        new THREE.Vector3(side * 0.055, 0.34, 0.008)
      ]);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(phrenicCurve, 16, 0.0022, 5, false),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
        )
      );
    });

    // -------------------------------------------------------------------------
    // C. DYNAMIC ARTICULATED BILATERAL ARMS & HANDS (2-BONE ANALYTICAL IK!)
    // -------------------------------------------------------------------------
    function createArticulatedArm(side) {
      const armGroup = new THREE.Group();
      root.add(armGroup);

      // Unit-length cylinder along +Y, oriented cleanly from joint A -> B each frame
      const upperGeo = new THREE.CylinderGeometry(0.034, 0.042, 1.0, 12, 1, false);
      upperGeo.translate(0, 0.5, 0);
      const upperArm = trackShell(createOutlinedMesh(THREE, upperGeo, 0x091933, 0x38bdf8, 0.14, 0.38, 18));
      armGroup.add(upperArm);

      const foreGeo = new THREE.CylinderGeometry(0.025, 0.033, 1.0, 12, 1, false);
      foreGeo.translate(0, 0.5, 0);
      const forearm = trackShell(createOutlinedMesh(THREE, foreGeo, 0x091933, 0x38bdf8, 0.14, 0.38, 18));
      armGroup.add(forearm);

      // Shoulder & elbow joint spheres
      const jointMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32 });
      const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), jointMat);
      const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), jointMat);
      armGroup.add(shoulderBall, elbowBall);

      // Internal brachial plexus motor nerve (line updated dynamically every pose!)
      const nervePositions = new Float32Array(12); // 4 points: spine -> shoulder -> elbow -> wrist
      const nerveGeo = new THREE.BufferGeometry();
      nerveGeo.setAttribute('position', new THREE.BufferAttribute(nervePositions, 3));
      const nerveLine = new THREE.Line(
        nerveGeo,
        new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.92 })
      );
      armGroup.add(nerveLine);

      // Articulated Hand (Palm + 4 fingers + thumb)
      const handGroup = new THREE.Group();
      armGroup.add(handGroup);

      const palmGeo = new THREE.BoxGeometry(0.072, 0.020, 0.078);
      const palm = createOutlinedMesh(THREE, palmGeo, 0x0c2444, 0x34d399, 0.34, 0.78, 12);
      palm.position.set(0, 0, -0.038);
      handGroup.add(palm);

      const fingers = [];
      const fSpecs = [
        { x: -side * 0.024, len: 0.068 }, // Index
        { x: -side * 0.008, len: 0.074 }, // Middle
        { x:  side * 0.008, len: 0.070 }, // Ring
        { x:  side * 0.024, len: 0.056 }  // Pinky
      ];
      fSpecs.forEach((fs) => {
        const pivot = new THREE.Group();
        pivot.position.set(fs.x, 0, -0.076);
        const fGeo = new THREE.CylinderGeometry(0.0062, 0.0074, fs.len, 8);
        fGeo.rotateX(Math.PI * 0.5);
        const fMesh = createOutlinedMesh(THREE, fGeo, 0x0e2a4d, 0x34d399, 0.42, 0.85, 16);
        fMesh.position.set(0, 0, -fs.len * 0.5);
        pivot.add(fMesh);
        handGroup.add(pivot);
        fingers.push(pivot);
      });

      // Thumb
      const thumbPivot = new THREE.Group();
      thumbPivot.position.set(-side * 0.038, -0.004, -0.032);
      thumbPivot.rotation.y = side * 0.55;
      const thGeo = new THREE.CylinderGeometry(0.007, 0.0082, 0.054, 8);
      thGeo.rotateX(Math.PI * 0.5);
      const thMesh = createOutlinedMesh(THREE, thGeo, 0x0e2a4d, 0x38bdf8, 0.42, 0.85, 16);
      thMesh.position.set(0, 0, -0.027);
      thumbPivot.add(thMesh);
      handGroup.add(thumbPivot);

      const upAxis = new THREE.Vector3(0, 1, 0);
      const dirVec = new THREE.Vector3();
      const shoulderPos = new THREE.Vector3(
        side < 0 ? ANATOMY.leftShoulder[0] : ANATOMY.rightShoulder[0],
        ANATOMY.leftShoulder[1],
        ANATOMY.leftShoulder[2]
      );

      function setPose(wristPos, lookTarget, bendHint, fingerCurls = [0.35, 0.35, 0.35, 0.35], thumbCurl = 0.25) {
        const elbowPos = solveTwoBoneIK(
          THREE,
          shoulderPos,
          wristPos,
          ANATOMY.upperArmLen,
          ANATOMY.forearmLen,
          bendHint
        );

        shoulderBall.position.copy(shoulderPos);
        elbowBall.position.copy(elbowPos);

        // Upper arm cylinder shoulder -> elbow
        dirVec.subVectors(elbowPos, shoulderPos);
        const uLen = dirVec.length();
        upperArm.position.copy(shoulderPos);
        upperArm.scale.set(1, uLen, 1);
        upperArm.quaternion.setFromUnitVectors(upAxis, dirVec.normalize());

        // Forearm cylinder elbow -> wrist
        dirVec.subVectors(wristPos, elbowPos);
        const fLen = dirVec.length();
        forearm.position.copy(elbowPos);
        forearm.scale.set(1, fLen, 1);
        forearm.quaternion.setFromUnitVectors(upAxis, dirVec.normalize());

        // Hand positioned at wrist looking toward target
        handGroup.position.copy(wristPos);
        if (lookTarget) {
          handGroup.lookAt(lookTarget);
          // Hand points along local -Z, and lookAt points +Z toward target -> flip 180 deg around Y!
          handGroup.rotateY(Math.PI);
        }

        fingers.forEach((f, idx) => {
          f.rotation.x = -(fingerCurls[idx] ?? 0.35);
        });
        thumbPivot.rotation.x = -thumbCurl;

        // Update internal motor nerve path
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

      return { armGroup, setPose, shoulderPos };
    }

    const leftArm = createArticulatedArm(-1);
    const rightArm = createArticulatedArm(1);

    // -------------------------------------------------------------------------
    // D. INTERNAL AIRFLOW PARTICLES (Lungs -> Trachea -> Oral Cavity -> Lips!)
    // -------------------------------------------------------------------------
    const airCount = 54;
    const airPos = new Float32Array(airCount * 3);
    const airMeta = [];
    for (let i = 0; i < airCount; i++) {
      airMeta.push({
        prog: i / airCount,
        side: i % 2 === 0 ? -1 : 1,
        jitter: (Math.random() - 0.5) * 0.016,
        spd: 0.55 + Math.random() * 0.35
      });
    }
    const airGeo = new THREE.BufferGeometry();
    airGeo.setAttribute('position', new THREE.BufferAttribute(airPos, 3));
    const airMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.012,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const airPoints = new THREE.Points(airGeo, airMat);
    root.add(airPoints);

    // Update anatomy animation every frame (breathing, tongue, lip buzz, neural glow)
    function updateAnatomy(note, simTime, dt, headTiltX = 0.08) {
      headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, headTiltX, 0.08);

      // Breath cycle synced with note flow rate
      const breathCycle = (simTime * 0.28) % 1;
      const isInhale = breathCycle < 0.20;
      const lungFill = isInhale ? breathCycle / 0.20 : 1 - (breathCycle - 0.20) / 0.80;

      // Ribcage & Lungs expansion/compression
      const ribScale = 0.96 + lungFill * 0.085;
      ribcageGroup.scale.set(ribScale, 0.98 + lungFill * 0.03, ribScale);
      lungsGroup.scale.set(0.94 + lungFill * 0.11, 0.94 + lungFill * 0.09, 0.94 + lungFill * 0.10);

      const pressureGlow = Math.min(1, (note.pressureKPa || 3.5) / 10);
      lungMats.forEach((lm) => {
        lm.emissiveIntensity = isInhale ? 0.24 : 0.36 + pressureGlow * 0.52;
        lm.color.setHex(isInhale ? 0x38bdf8 : 0x0ea5e9);
      });

      // Diaphragm descends during inhalation, rises smoothly during exhalation
      diaphragm.position.y = 0.292 - lungFill * 0.026;
      diaphragm.scale.y = 1.0 - lungFill * 0.22;

      // Abdominal support bands glow under high blowing pressure
      absBands.forEach((bm, idx) => {
        bm.opacity = isInhale ? 0.16 : 0.28 + pressureGlow * 0.45 + Math.sin(simTime * 3 + idx) * 0.06;
      });

      // Tongue height tracks vowel voicing (tongueArch)
      const arch = note.tongueArch || 0.5;
      tongueMesh.position.y = -0.082 + arch * 0.011;
      tongueMesh.position.z = -0.052 - Math.max(0, Math.sin(simTime * 3.8)) * 0.004;

      // Lip micro-buzzing oscillation
      const buzz = Math.sin(simTime * 38) * 0.06;
      const apScale = Math.max(0.68, Math.min(1.25, (note.lipApertureMm || 1.1) / 1.2));
      lipRing.scale.set(apScale + buzz, apScale - buzz, 1.0);
      lipMat.emissiveIntensity = isInhale ? 0.15 : 0.48 + pressureGlow * 0.55;

      // Eardrums & auditory/motor cortex subtle pulse
      eardrums.forEach((ed) => {
        ed.mesh.position.x = ed.baseX + ed.side * Math.sin(simTime * 28) * 0.0012;
      });
      const corticalPulse = 0.65 + 0.35 * Math.sin(simTime * 4.5);
      auditoryNodes.forEach((a1) => {
        a1.scale.setScalar(0.95 + corticalPulse * 0.12);
      });
      m1Mat.opacity = 0.55 + 0.38 * Math.sin(simTime * 4.5 + 1.4);

      // Animate air stream particles rising from lungs -> trachea -> mouth -> lips
      if (dt > 0) {
        const flowSpd = 0.7 + (note.flowLps || 0.25) * 1.4;
        for (let i = 0; i < airCount; i++) {
          const m = airMeta[i];
          m.prog = (m.prog + dt * m.spd * flowSpd * (isInhale ? -0.8 : 1.0) + 1.0) % 1.0;
          const p = m.prog;
          let x, y, z;
          if (p < 0.32) {
            // Inside lung converging to carina
            const u = p / 0.32;
            x = m.side * 0.078 * (1 - u) + m.jitter * (1 - u);
            y = 0.36 + u * 0.175;
            z = 0.004 * (1 - u);
          } else if (p < 0.74) {
            // Rising up trachea
            const u = (p - 0.32) / 0.42;
            x = m.jitter * 0.35;
            y = 0.535 + u * 0.265;
            z = -0.002 - u * 0.036;
          } else {
            // Focusing through oral cavity to lips!
            const u = (p - 0.74) / 0.26;
            x = m.jitter * 0.22 * (1 - u);
            y = 0.80 + u * 0.012;
            z = -0.038 - u * 0.062;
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
        fillMat.opacity = isXRay ? 0.04 : 0.12;
        lineMat.opacity = isXRay ? 0.18 : 0.34;
      });
    }

    return {
      root,
      headPivot,
      leftArm,
      rightArm,
      updateAnatomy,
      setXRay
    };
  }

  // ===========================================================================
  // INTERNAL 3D STANDING WAVE VISUALIZER (SHARED ENGINE FOR ALL INSTRUMENTS!)
  // Renders glowing oscillating pressure antinodes & velocity nodes right inside
  // the active instrument's 3D tubing centerline!
  // ===========================================================================
  function createStandingWaveVisual(THREE, segCount = 46) {
    const group = new THREE.Group();
    const beads = [];
    // Sized cleanly inside true 12-14 mm brass bore!
    const ringGeo = new THREE.SphereGeometry(0.0046, 10, 8);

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

    const colPos = new THREE.Color(0xfde047); // Compression antinode (gold)
    const colNeg = new THREE.Color(0x38bdf8); // Rarefaction antinode (cyan)
    const colNode = new THREE.Color(0x334155); // Quiet pressure node

    function updateWave(curve, partial, simTime, isXRay, radiusBoost = 1.0) {
      if (!curve) return;
      const k = (Math.max(2, partial || 4) - 0.5) * Math.PI;
      const phaseT = Math.cos(simTime * (7.5 + (partial || 4) * 1.1));

      beads.forEach((b) => {
        const pt = curve.getPointAt(b.u);
        b.mesh.position.copy(pt);
        const pressure = Math.cos(k * b.u) * phaseT;
        const absP = Math.abs(pressure);
        const scale = (0.38 + absP * 1.02) * radiusBoost * (isXRay ? 1.15 : 0.78);
        b.mesh.scale.setScalar(scale);

        if (absP < 0.16) {
          b.mat.color.copy(colNode);
          b.mat.opacity = isXRay ? 0.24 : 0.10;
        } else {
          b.mat.color.copy(pressure > 0 ? colPos : colNeg);
          b.mat.opacity = (isXRay ? 0.88 : 0.36) * (0.35 + absP * 0.65);
        }
      });
    }

    return { group, updateWave };
  }

  // ===========================================================================
  // 2. INSTRUMENT A: DOUBLE FRENCH HORN (F / B♭) — TRUE TO SCALE (METERS)
  // ===========================================================================
  function buildFrenchHorn(THREE, inst, ANATOMY) {
    const root = new THREE.Group();
    const mats = createBrassMaterials(THREE, inst.brassColor, inst.silverTrimColor);
    const MOUTH = new THREE.Vector3(...ANATOMY.mouth);

    // 1. Deep Funnel Mouthpiece directly at lips, tilted slightly down-left into leadpipe
    const mpGroup = new THREE.Group();
    mpGroup.position.copy(MOUTH);
    mpGroup.rotation.set(-0.24, 0.14, 0);
    root.add(mpGroup);
    const mpMesh = new THREE.Mesh(createMouthpieceGeo(THREE, 'funnel', 0.0092, 0.068), mats.silver);
    mpGroup.add(mpMesh);

    // 2. Main Coiled Double-Horn Hoop Group positioned naturally in front of chest
    //    Tilted so left hand operates 3+1 rotors at (-X) and wide 31 cm bell points back-right (+X, +Z)!
    const hoopGroup = new THREE.Group();
    hoopGroup.position.set(0.015, 0.585, -0.265);
    hoopGroup.rotation.set(0.14, -0.46, -0.10);
    root.add(hoopGroup);

    // Helper: Convert world point -> hoopGroup local coordinates
    root.updateMatrixWorld(true);
    const worldToHoop = new THREE.Matrix4().copy(hoopGroup.matrixWorld).invert();
    const mpEndWorld = new THREE.Vector3(0, 0, -0.064).applyMatrix4(mpGroup.matrixWorld);
    const mpEndLocal = mpEndWorld.clone().applyMatrix4(worldToHoop);

    // Outer circular main hoop (~32 cm outer diameter, radius 0.155 m)
    const R = 0.155;
    // Leadpipe smoothly sweeping from mouthpiece end into top-left of hoop -> down to bottom -> up right -> flaring tail!
    const mainBorePts = [
      mpEndLocal,
      new THREE.Vector3(-0.075, 0.168, 0.018),
      new THREE.Vector3(-0.152, 0.075, 0.006),
      new THREE.Vector3(-0.155, -0.032, 0.0),
      new THREE.Vector3(-0.095, -0.132, 0.0),
      new THREE.Vector3(0.025, -0.156, 0.0),
      new THREE.Vector3(0.132, -0.095, 0.0),
      new THREE.Vector3(0.158, 0.018, 0.0),
      new THREE.Vector3(0.112, 0.125, -0.008),
      new THREE.Vector3(0.0, 0.156, -0.014),
      new THREE.Vector3(-0.108, 0.112, -0.018),
      new THREE.Vector3(-0.142, -0.015, -0.016),
      new THREE.Vector3(-0.068, -0.132, -0.012),
      new THREE.Vector3(0.068, -0.150, -0.002),
      new THREE.Vector3(0.168, -0.152, 0.028),
      new THREE.Vector3(0.242, -0.162, 0.072) // Bell throat entry angling down-back-right!
    ];
    const mainCurve = new THREE.CatmullRomCurve3(mainBorePts);

    // Build smoothly tapered conical tube along mainCurve (from 4.5 mm leadpipe -> 24 mm bell throat!)
    const segs = 128;
    const radSegs = 14;
    const taperedGeo = buildTaperedTube(THREE, mainCurve, segs, radSegs, (u) => {
      return 0.0048 + Math.pow(u, 1.45) * 0.0205;
    });
    const mainTubeMesh = new THREE.Mesh(taperedGeo, mats.brass);
    hoopGroup.add(mainTubeMesh);
    hoopGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(taperedGeo, 28), mats.edgeWire));

    // Inner Double-Horn Coiled Tuning & Valve Loops (gives authentic lush double-horn complexity!)
    const innerLoops = [
      // Main F tuning slide bow
      [
        new THREE.Vector3(-0.115, 0.04, 0.016),
        new THREE.Vector3(-0.04, 0.112, 0.022),
        new THREE.Vector3(0.068, 0.105, 0.018),
        new THREE.Vector3(0.118, 0.015, 0.014),
        new THREE.Vector3(0.088, -0.085, 0.014),
        new THREE.Vector3(-0.025, -0.108, 0.016),
        new THREE.Vector3(-0.098, -0.045, 0.018)
      ],
      // Secondary B♭ side coil
      [
        new THREE.Vector3(-0.055, 0.062, -0.022),
        new THREE.Vector3(0.045, 0.072, -0.026),
        new THREE.Vector3(0.086, -0.008, -0.024),
        new THREE.Vector3(0.032, -0.076, -0.022),
        new THREE.Vector3(-0.052, -0.055, -0.020)
      ]
    ];
    innerLoops.forEach((pts, idx) => {
      const c = new THREE.CatmullRomCurve3(pts, false);
      const geo = new THREE.TubeGeometry(c, 42, idx === 0 ? 0.0068 : 0.0060, 10, false);
      hoopGroup.add(new THREE.Mesh(geo, idx === 0 ? mats.brass : mats.silver));
    });

    // 3+1 Rotary Valve Cluster (3 main valves + thumb B♭ rotor!) on player's LEFT (-X) side of hoop
    const valveCluster = new THREE.Group();
    valveCluster.position.set(-0.065, 0.022, 0.016);
    hoopGroup.add(valveCluster);

    const rotors = [];
    const spatulas = [];
    const valveLoopMats = [];

    for (let v = 0; v < 3; v++) {
      const vy = 0.046 - v * 0.036;
      const vx = -0.012 + v * 0.010;

      // Cylindrical brass rotary valve housing
      const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.026, 16), mats.brass);
      casing.rotation.x = Math.PI * 0.5;
      casing.position.set(vx, vy, 0);
      valveCluster.add(casing);

      // Rotating Rotor Cap + Linkage Arm (visually spins 90 deg when depressed!)
      const rotorPivot = new THREE.Group();
      rotorPivot.position.set(vx, vy, 0.015);
      const rotorBar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.0045, 0.004), mats.silver);
      rotorPivot.add(rotorBar);
      valveCluster.add(rotorPivot);
      rotors.push(rotorPivot);

      // Finger Spatula Paddle sticking out toward left hand (-X, +Z)
      const spatPivot = new THREE.Group();
      spatPivot.position.set(vx - 0.028, vy, 0.018);
      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.010, 0.0035), mats.silver);
      paddle.position.set(-0.010, 0, 0);
      spatPivot.add(paddle);
      valveCluster.add(spatPivot);
      spatulas.push(spatPivot);

      // Individual Valve Slide Loop (glows subtly when routed active!)
      const loopLen = v === 0 ? 0.088 : v === 1 ? 0.052 : 0.112;
      const lCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(vx + 0.012, vy + 0.006, -0.004),
        new THREE.Vector3(vx + 0.012 + loopLen, vy + 0.012, -0.010),
        new THREE.Vector3(vx + 0.012 + loopLen, vy - 0.012, -0.010),
        new THREE.Vector3(vx + 0.012, vy - 0.006, -0.004)
      ]);
      const lMat = mats.brass.clone();
      const lMesh = new THREE.Mesh(new THREE.TubeGeometry(lCurve, 20, 0.0056, 8, false), lMat);
      valveCluster.add(lMesh);
      valveLoopMats.push(lMat);
    }

    // Thumb B♭ Change Rotor (4th rotor slightly above/behind V1)
    const thumbRotor = new THREE.Group();
    thumbRotor.position.set(-0.022, 0.082, 0.014);
    const thumbCasing = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.024, 16), mats.silver);
    thumbCasing.rotation.x = Math.PI * 0.5;
    thumbRotor.add(thumbCasing);
    const thumbLever = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.008, 0.004), mats.silver);
    thumbLever.position.set(-0.022, 0.006, 0.014);
    thumbRotor.add(thumbLever);
    valveCluster.add(thumbRotor);

    // Wide 31.0 cm Flaring Bell (radius = 0.155 m!) pointing backward-right & slightly down!
    const bellThroatLocal = mainBorePts[mainBorePts.length - 1];
    const bellTangentLocal = mainCurve.getTangentAt(1.0).normalize();
    const bellGroup = new THREE.Group();
    bellGroup.position.copy(bellThroatLocal);
    // Align local -Z of flared bell along bellTangentLocal
    bellGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), bellTangentLocal);
    hoopGroup.add(bellGroup);

    const bellLen = 0.21;
    const bellGeo = createFlaredBellGeo(THREE, bellLen, 0.0245, 0.155, 3.0, 40, 28);
    const bellMesh = new THREE.Mesh(bellGeo, mats.brass);
    bellGroup.add(bellMesh);
    bellGroup.add(new THREE.LineSegments(new THREE.EdgesGeometry(bellGeo, 26), mats.edgeWire));

    // Compute exact world bell mouth position & outward normal
    root.updateMatrixWorld(true);
    const bellOrigin = new THREE.Vector3(0, 0, -bellLen).applyMatrix4(bellGroup.matrixWorld);
    const bellNormal = new THREE.Vector3(0, 0, -1)
      .transformDirection(bellGroup.matrixWorld)
      .normalize();

    // World-space bore centerline curve for live internal 3D standing wave
    const worldBorePts = mainCurve.getPoints(36).map((p) => p.clone().applyMatrix4(hoopGroup.matrixWorld));
    worldBorePts.push(bellOrigin.clone());
    const worldBoreCurve = new THREE.CatmullRomCurve3(worldBorePts);

    const standingWave = createStandingWaveVisual(THREE, 52);
    root.add(standingWave.group);

    // Compute world IK anchors for Left Hand (at rotary spatulas) & Right Hand (cupped INSIDE bell!)
    const lhWristWorld = new THREE.Vector3(-0.118, 0.016, 0.055).applyMatrix4(hoopGroup.matrixWorld);
    const lhLookWorld = new THREE.Vector3(-0.045, 0.016, 0.012).applyMatrix4(hoopGroup.matrixWorld);
    const rhWristWorld = new THREE.Vector3(0.018, -0.055, -bellLen * 0.72).applyMatrix4(bellGroup.matrixWorld);
    const rhLookWorld = new THREE.Vector3(0.0, 0.01, -bellLen * 0.25).applyMatrix4(bellGroup.matrixWorld);

    const lhBendHint = new THREE.Vector3(-0.85, -0.55, 0.25);
    const rhBendHint = new THREE.Vector3(0.75, -0.65, 0.35);

    const smoothValves = [0, 0, 0];
    let smoothThumb = 0;

    function update(note, simTime, dt, musician, isXRay) {
      const targetV = note.valves || [0, 0, 0];
      const lerpAmt = Math.min(1, dt * 14 + 0.08);
      for (let i = 0; i < 3; i++) {
        smoothValves[i] += (targetV[i] - smoothValves[i]) * lerpAmt;
        rotors[i].rotation.z = smoothValves[i] * (Math.PI * 0.5);
        spatulas[i].rotation.z = -smoothValves[i] * 0.38;
        valveLoopMats[i].emissive.setHex(smoothValves[i] > 0.35 ? 0xfbbf24 : 0x000000);
        valveLoopMats[i].emissiveIntensity = smoothValves[i] * 0.45;
      }
      smoothThumb += ((note.thumbBb ? 1 : 0) - smoothThumb) * lerpAmt;
      thumbLever.rotation.z = -smoothThumb * 0.42;

      // Update standing wave along the coiled conical horn bore
      standingWave.updateWave(worldBoreCurve, note.partial || 6, simTime, isXRay, 1.0);

      // Update bilateral IK arms & fingers
      if (musician) {
        const lhCurls = [
          0.32 + smoothValves[0] * 0.42,
          0.32 + smoothValves[1] * 0.42,
          0.32 + smoothValves[2] * 0.42,
          0.45
        ];
        musician.leftArm.setPose(lhWristWorld, lhLookWorld, lhBendHint, lhCurls, 0.25 + smoothThumb * 0.45);
        // Right hand gently cupped inside the 31 cm bell!
        musician.rightArm.setPose(rhWristWorld, rhLookWorld, rhBendHint, [0.55, 0.58, 0.62, 0.65], 0.35);
      }
    }

    return {
      root,
      brassMaterials: [mats.brass, mats.brassInner, mats.silver, ...valveLoopMats],
      edgeWire: mats.edgeWire,
      bellOrigin,
      bellNormal,
      bellRadius: 0.155,
      update
    };
  }

  // Helper: Build a custom variable-radius tapered tube along any CatmullRomCurve3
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

  // ===========================================================================
  // 3. INSTRUMENT B: B♭ TRUMPET — TRUE TO SCALE (48 cm, 12.3 cm BELL)
  // ===========================================================================
  function buildTrumpet(THREE, inst, ANATOMY) {
    const root = new THREE.Group();
    const mats = createBrassMaterials(THREE, inst.brassColor, inst.silverTrimColor);

    // Pivot right at player's lips, angled naturally downward by -8 deg
    const instGroup = new THREE.Group();
    instGroup.position.set(...ANATOMY.mouth);
    instGroup.rotation.x = -0.14;
    root.add(instGroup);

    const boreR = 0.0062; // ~12.4 mm outer tube Ø

    // 1. Hemispherical-Cup Mouthpiece (0 to -0.084 m)
    instGroup.add(new THREE.Mesh(createMouthpieceGeo(THREE, 'cup', 0.0086, 0.084), mats.silver));

    // 2. Leadpipe -> Front Main Tuning Slide U-Bow -> Lower Return into Valve Block
    const leadCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.009, 0.0, -0.080),
      new THREE.Vector3(0.009, 0.0, -0.365),
      new THREE.Vector3(0.009, -0.022, -0.392),
      new THREE.Vector3(0.009, -0.048, -0.365),
      new THREE.Vector3(0.009, -0.048, -0.220)
    ]);
    const leadGeo = new THREE.TubeGeometry(leadCurve, 44, boreR, 12, false);
    instGroup.add(new THREE.Mesh(leadGeo, mats.brass));

    // Water Key (Spit Valve) on Main Tuning Slide bow!
    const waterKey = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.006, 0.028), mats.silver);
    waterKey.position.set(0.009, -0.056, -0.372);
    instGroup.add(waterKey);

    // 3. Bell Return Bow & Forward Flaring Bell (sits above leadpipe at y = +0.044 m!)
    const bellLeadCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.009, -0.032, -0.275),
      new THREE.Vector3(-0.009, -0.032, -0.118),
      new THREE.Vector3(-0.006, 0.006, -0.092),
      new THREE.Vector3(0.0, 0.044, -0.125),
      new THREE.Vector3(0.0, 0.044, -0.295)
    ]);
    const bellLeadGeo = buildTaperedTube(THREE, bellLeadCurve, 42, 12, (u) => boreR + u * 0.0038);
    instGroup.add(new THREE.Mesh(bellLeadGeo, mats.brass));

    // 12.3 cm Flaring Hyperbolic Bell (z = -0.295 to -0.485 m)
    const bellFlareLen = 0.19;
    const bellGeo = createFlaredBellGeo(THREE, bellFlareLen, 0.010, 0.0615, 3.3, 36, 24);
    const bellMesh = new THREE.Mesh(bellGeo, mats.brass);
    bellMesh.position.set(0.0, 0.044, -0.295);
    instGroup.add(bellMesh);
    instGroup.add(
      new THREE.LineSegments(new THREE.EdgesGeometry(bellGeo, 24), mats.edgeWire).translateY(0.044).translateZ(-0.295)
    );

    // 4. Three Vertical Périnet Piston Valve Casings (z = -0.268, -0.244, -0.220)
    const valveZs = [-0.268, -0.244, -0.220]; // 1st (front), 2nd (middle), 3rd (closest to player)
    const pistons = [];
    const valveLoopMats = [];

    valveZs.forEach((vz, idx) => {
      // Brass valve casing cylinder
      const casing = new THREE.Mesh(new THREE.CylinderGeometry(0.0108, 0.0108, 0.096, 16), mats.brass);
      casing.position.set(0, -0.010, vz);
      instGroup.add(casing);

      // Silver top & bottom valve caps
      const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.0114, 0.0114, 0.007, 16), mats.silver);
      topCap.position.set(0, 0.039, vz);
      const botCap = new THREE.Mesh(new THREE.CylinderGeometry(0.0114, 0.0114, 0.007, 16), mats.silver);
      botCap.position.set(0, -0.059, vz);
      instGroup.add(topCap, botCap);

      // Animated Piston Stem + Pearl Finger Button
      const pGroup = new THREE.Group();
      pGroup.position.set(0, 0.042, vz);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.0024, 0.0024, 0.030, 10), mats.silver);
      stem.position.y = 0.015;
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.0082, 0.0082, 0.0055, 14), mats.pearl);
      btn.position.y = 0.031;
      pGroup.add(stem, btn);
      instGroup.add(pGroup);
      pistons.push(pGroup);
    });

    // Valve Loops: 1st (+18 cm, left-upper with thumb saddle), 2nd (+9 cm, right-side crook), 3rd (+28 cm, left-lower sliding!)
    const v1Mat = mats.brass.clone();
    const v1Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.011, 0.012, -0.268),
      new THREE.Vector3(-0.018, 0.012, -0.192),
      new THREE.Vector3(-0.018, -0.010, -0.180),
      new THREE.Vector3(-0.018, -0.022, -0.192),
      new THREE.Vector3(-0.011, -0.022, -0.268)
    ]);
    instGroup.add(new THREE.Mesh(new THREE.TubeGeometry(v1Curve, 22, 0.0052, 8, false), v1Mat));
    // 1st slide thumb U-saddle
    const thumbSaddle = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.002, 8, 14, Math.PI), mats.silver);
    thumbSaddle.position.set(-0.020, 0.024, -0.205);
    instGroup.add(thumbSaddle);

    const v2Mat = mats.brass.clone();
    const v2Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.011, 0.006, -0.244),
      new THREE.Vector3(0.042, 0.006, -0.244),
      new THREE.Vector3(0.042, -0.018, -0.244),
      new THREE.Vector3(0.011, -0.018, -0.244)
    ]);
    instGroup.add(new THREE.Mesh(new THREE.TubeGeometry(v2Curve, 16, 0.0052, 8, false), v2Mat));

    // 3rd Valve Slide Group (slides forward along -Z on 1+3 kick-out!)
    const v3Group = new THREE.Group();
    instGroup.add(v3Group);
    const v3Mat = mats.brass.clone();
    const v3Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.011, -0.016, -0.220),
      new THREE.Vector3(-0.020, -0.016, -0.348),
      new THREE.Vector3(-0.020, -0.036, -0.358),
      new THREE.Vector3(-0.020, -0.046, -0.348),
      new THREE.Vector3(-0.011, -0.046, -0.220)
    ]);
    v3Group.add(new THREE.Mesh(new THREE.TubeGeometry(v3Curve, 26, 0.0054, 8, false), v3Mat));
    // 3rd-slide left ring-finger ring!
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.0022, 8, 16), mats.silver);
    ring3.rotation.y = Math.PI * 0.5;
    ring3.position.set(-0.022, -0.059, -0.315);
    v3Group.add(ring3);

    valveLoopMats.push(v1Mat, v2Mat, v3Mat);

    // Structural Braces + Right-Hand Pinky Hook
    [
      [0.0, 0.022, -0.335, 0.044],
      [0.0, 0.022, -0.155, 0.044]
    ].forEach(([bx, by, bz, bh]) => {
      const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, bh, 8), mats.silver);
      brace.position.set(bx, by, bz);
      instGroup.add(brace);
    });
    const pinkyHook = new THREE.Mesh(new THREE.TorusGeometry(0.010, 0.002, 8, 16, Math.PI * 1.4), mats.silver);
    pinkyHook.position.set(0.009, 0.014, -0.185);
    instGroup.add(pinkyHook);

    // Exact World Bell Origin & Normal
    root.updateMatrixWorld(true);
    const bellOrigin = new THREE.Vector3(0, 0.044, -0.485).applyMatrix4(instGroup.matrixWorld);
    const bellNormal = new THREE.Vector3(0, 0, -1).transformDirection(instGroup.matrixWorld).normalize();

    // World Bore Centerline for internal 3D Standing Wave
    const boreLocalPts = [
      new THREE.Vector3(0.0, 0.0, -0.02),
      new THREE.Vector3(0.009, 0.0, -0.20),
      new THREE.Vector3(0.009, 0.0, -0.37),
      new THREE.Vector3(0.009, -0.048, -0.37),
      new THREE.Vector3(0.0, -0.036, -0.24),
      new THREE.Vector3(-0.009, -0.032, -0.11),
      new THREE.Vector3(0.0, 0.044, -0.13),
      new THREE.Vector3(0.0, 0.044, -0.32),
      new THREE.Vector3(0.0, 0.044, -0.485)
    ];
    const worldBoreCurve = new THREE.CatmullRomCurve3(
      boreLocalPts.map((p) => p.clone().applyMatrix4(instGroup.matrixWorld))
    );

    const standingWave = createStandingWaveVisual(THREE, 46);
    root.add(standingWave.group);

    // IK Hand Targets (RH atop the 3 pistons; LH supporting casing & 3rd slide ring!)
    const rhWristWorld = new THREE.Vector3(0.088, 0.068, -0.242).applyMatrix4(instGroup.matrixWorld);
    const rhLookWorld = new THREE.Vector3(-0.010, 0.056, -0.244).applyMatrix4(instGroup.matrixWorld);
    const lhWristWorld = new THREE.Vector3(-0.082, -0.045, -0.228).applyMatrix4(instGroup.matrixWorld);
    const lhLookWorld = new THREE.Vector3(-0.008, -0.018, -0.258).applyMatrix4(instGroup.matrixWorld);

    const rhBendHint = new THREE.Vector3(0.85, -0.65, 0.20);
    const lhBendHint = new THREE.Vector3(-0.85, -0.65, 0.25);

    const smoothValves = [0, 0, 0];
    let smoothKick = 0;

    function update(note, simTime, dt, musician, isXRay) {
      const targetV = note.valves || [0, 0, 0];
      const lerpAmt = Math.min(1, dt * 16 + 0.09);

      for (let i = 0; i < 3; i++) {
        smoothValves[i] += (targetV[i] - smoothValves[i]) * lerpAmt;
        pistons[i].position.y = 0.042 - smoothValves[i] * 0.015;
        valveLoopMats[i].emissive.setHex(smoothValves[i] > 0.35 ? 0x38bdf8 : 0x000000);
        valveLoopMats[i].emissiveIntensity = smoothValves[i] * 0.55;
      }

      // Left-hand 3rd slide kick-out animation (e.g., +2.2 cm on concert C4 / 1+3!)
      const targetKickM = (note.slideKickCm || 0) * 0.01;
      smoothKick += (targetKickM - smoothKick) * lerpAmt;
      v3Group.position.z = -smoothKick;

      standingWave.updateWave(worldBoreCurve, note.partial || 4, simTime, isXRay, 0.92);

      if (musician) {
        const rhCurls = [
          0.42 + smoothValves[0] * 0.38,
          0.42 + smoothValves[1] * 0.38,
          0.42 + smoothValves[2] * 0.38,
          0.35
        ];
        musician.rightArm.setPose(rhWristWorld, rhLookWorld, rhBendHint, rhCurls, 0.30);
        // Left ring finger kicks slightly outward with 3rd slide!
        musician.leftArm.setPose(
          lhWristWorld,
          lhLookWorld,
          lhBendHint,
          [0.62, 0.62, Math.max(0.15, 0.55 - smoothKick * 15), 0.60],
          0.42
        );
      }
    }

    return {
      root,
      brassMaterials: [mats.brass, mats.brassInner, mats.silver, ...valveLoopMats],
      edgeWire: mats.edgeWire,
      bellOrigin,
      bellNormal,
      bellRadius: 0.0615,
      update
    };
  }

  // ===========================================================================
  // 4. INSTRUMENT C: B♭ TENOR TROMBONE — TRUE TO SCALE (1.20–1.75 m!)
  // ===========================================================================
  function buildTrombone(THREE, inst, ANATOMY) {
    const root = new THREE.Group();
    const mats = createBrassMaterials(THREE, inst.brassColor, inst.silverTrimColor);

    const instGroup = new THREE.Group();
    instGroup.position.set(...ANATOMY.mouth);
    instGroup.rotation.x = -0.06;
    root.add(instGroup);

    const boreR = 0.0074; // 13.89 mm large orchestral bore!

    // 1. Wide Deep-Bowl Trombone Mouthpiece (Ø 25.5 mm rim!)
    instGroup.add(new THREE.Mesh(createMouthpieceGeo(THREE, 'deep-bowl', 0.0132, 0.082), mats.silver));

    // 2. Fixed Chrome Inner Telescopic Slide Tubes (upper y=0, lower y=-0.074, z=-0.082 to -0.74 m)
    const slideGap = 0.074;
    const innerLen = 0.66;
    [0, -slideGap].forEach((sy) => {
      const innerGeo = new THREE.CylinderGeometry(boreR * 0.86, boreR * 0.86, innerLen, 12);
      innerGeo.rotateX(Math.PI * 0.5);
      const innerMesh = new THREE.Mesh(innerGeo, mats.silver);
      innerMesh.position.set(0, sy, -0.082 - innerLen * 0.5);
      instGroup.add(innerMesh);
    });

    // Fixed inner slide cross-brace (where left hand grips & supports horn!)
    const innerBrace = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, slideGap + 0.01, 10), mats.silver);
    innerBrace.position.set(0, -slideGap * 0.5, -0.106);
    instGroup.add(innerBrace);

    // 3. Sliding Outer Brass Handslide Group (translates smoothly along -Z by 0..0.568 m!)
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

      // Nickel-silver oversleeves near grip
      const sleeveGeo = new THREE.CylinderGeometry(boreR * 1.15, boreR * 1.15, 0.068, 12);
      sleeveGeo.rotateX(Math.PI * 0.5);
      const sleeve = new THREE.Mesh(sleeveGeo, mats.silver);
      sleeve.position.set(0, sy, outerStartZ - 0.036);
      outerSlideGroup.add(sleeve);
    });

    // Outer U-shaped slide crook bow + rubber bumper + water key!
    const crookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, outerEndZ),
      new THREE.Vector3(0, -0.014, outerEndZ - 0.034),
      new THREE.Vector3(0, -slideGap * 0.5, outerEndZ - 0.044),
      new THREE.Vector3(0, -slideGap + 0.014, outerEndZ - 0.034),
      new THREE.Vector3(0, -slideGap, outerEndZ)
    ]);
    outerSlideGroup.add(new THREE.Mesh(new THREE.TubeGeometry(crookCurve, 20, boreR * 1.12, 12, false), mats.brass));

    const bumper = new THREE.Mesh(
      new THREE.SphereGeometry(0.0085, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    bumper.position.set(0, -slideGap * 0.5, outerEndZ - 0.048);
    outerSlideGroup.add(bumper);

    const spitValve = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.008, 0.032), mats.silver);
    spitValve.position.set(0, -slideGap - 0.012, outerEndZ - 0.016);
    outerSlideGroup.add(spitValve);

    // Outer cross-brace gripped by Right Hand!
    const outerBrace = new THREE.Mesh(new THREE.CylinderGeometry(0.0046, 0.0046, slideGap + 0.01, 10), mats.silver);
    outerBrace.position.set(0, -slideGap * 0.5, outerStartZ - 0.022);
    outerSlideGroup.add(outerBrace);

    // 4. Bell Section: loops backward OVER LEFT SHOULDER (-X, +Z), turns around Main Tuning Slide + Counterweight,
    //    sweeps forward beside the player's LEFT EAR into the 21.6 cm flaring bell!
    const bellSecCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -slideGap, -0.095),
      new THREE.Vector3(-0.072, -0.064, -0.060),
      new THREE.Vector3(-0.114, -0.052, 0.025),
      new THREE.Vector3(-0.114, -0.046, 0.315),
      new THREE.Vector3(-0.114, 0.012, 0.365), // Main tuning slide rear U-bow behind left shoulder
      new THREE.Vector3(-0.114, 0.064, 0.315),
      new THREE.Vector3(-0.114, 0.064, -0.02),
      new THREE.Vector3(-0.114, 0.064, -0.175)
    ]);
    const bellSecGeo = buildTaperedTube(THREE, bellSecCurve, 64, 14, (u) => {
      return boreR * 1.05 + Math.pow(Math.max(0, u - 0.35), 1.6) * 0.022;
    });
    instGroup.add(new THREE.Mesh(bellSecGeo, mats.brass));

    // Bell Brace & Rear Brass Counterweight Disc
    const rearBrace = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.11, 10), mats.silver);
    rearBrace.position.set(-0.114, 0.008, 0.255);
    instGroup.add(rearBrace);

    const counterweight = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.014, 18), mats.silver);
    counterweight.rotation.z = Math.PI * 0.5;
    counterweight.position.set(-0.114, 0.008, 0.255);
    instGroup.add(counterweight);

    // Diagonal brace connecting bell section to fixed inner slide near left hand
    const handBraceCurve = new THREE.LineCurve3(
      new THREE.Vector3(-0.114, 0.064, -0.095),
      new THREE.Vector3(-0.028, -0.055, -0.095)
    );
    instGroup.add(new THREE.Mesh(new THREE.TubeGeometry(handBraceCurve, 6, 0.0042, 8, false), mats.silver));

    // 21.6 cm Flaring Tenor Trombone Bell (radius = 0.108 m!) opening forward beside left ear!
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

    // Exact World Bell Origin & Normal
    root.updateMatrixWorld(true);
    const bellOrigin = new THREE.Vector3(-0.114, 0.064, -0.175 - bellFlareLen).applyMatrix4(instGroup.matrixWorld);
    const bellNormal = new THREE.Vector3(0, 0, -1).transformDirection(instGroup.matrixWorld).normalize();

    const standingWave = createStandingWaveVisual(THREE, 58);
    root.add(standingWave.group);

    // Left hand stays anchored at slide-to-bell cross-brace; Right hand glides dynamically with slide!
    const lhWristWorld = new THREE.Vector3(-0.075, -0.078, -0.112).applyMatrix4(instGroup.matrixWorld);
    const lhLookWorld = new THREE.Vector3(-0.010, -0.032, -0.102).applyMatrix4(instGroup.matrixWorld);
    const lhBendHint = new THREE.Vector3(-0.85, -0.65, 0.30);
    const rhBendHint = new THREE.Vector3(0.85, -0.58, 0.22);

    const tempRhWrist = new THREE.Vector3();
    const tempRhLook = new THREE.Vector3();
    let smoothExt = 0;

    function buildDynamicBoreCurve(extM) {
      const tipZ = outerEndZ - extM;
      const pts = [
        new THREE.Vector3(0, 0, -0.02),
        new THREE.Vector3(0, 0, tipZ * 0.55),
        new THREE.Vector3(0, 0, tipZ),
        new THREE.Vector3(0, -slideGap * 0.5, tipZ - 0.04),
        new THREE.Vector3(0, -slideGap, tipZ),
        new THREE.Vector3(0, -slideGap, -0.10),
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

      // Slide telescopes smoothly forward!
      outerSlideGroup.position.z = -smoothExt;

      // Recompute live internal standing wave curve along the dynamically lengthening trombone bore!
      const liveCurve = buildDynamicBoreCurve(smoothExt);
      standingWave.updateWave(liveCurve, note.partial || 3, simTime, isXRay, 1.05);

      if (musician) {
        // Left hand steadily bears the horn's balance at the neckpipe cross-brace
        musician.leftArm.setPose(lhWristWorld, lhLookWorld, lhBendHint, [0.55, 0.62, 0.65, 0.65], 0.45);

        // Right hand smoothly glides forward & back gripping the moving outer slide cross-brace!
        // Clamp reach slightly so shoulder-to-wrist stays anatomically natural through 6th/7th pos
        const braceZ = outerStartZ - 0.022 - smoothExt;
        tempRhWrist.set(0.062, -slideGap * 0.5 - 0.018, braceZ + 0.032).applyMatrix4(instGroup.matrixWorld);
        tempRhLook.set(-0.010, -slideGap * 0.5, braceZ).applyMatrix4(instGroup.matrixWorld);
        musician.rightArm.setPose(tempRhWrist, tempRhLook, rhBendHint, [0.68, 0.66, 0.45, 0.38], 0.52);
      }
    }

    return {
      root,
      brassMaterials: [mats.brass, mats.brassInner, mats.silver],
      edgeWire: mats.edgeWire,
      bellOrigin,
      bellNormal,
      bellRadius: 0.108,
      update
    };
  }

  // Factory dispatcher: Adding future wind instruments (Flute, Clarinet, Saxophone, Oboe...)
  // only requires registering their builder ID here!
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
