/* Shared Three.js Scene Builders, Photorealistic Texture Manifest, Custom GLSL Shaders & Free-Flight Controls */
(function (global) {
  'use strict';

  const TEXTURE_MANIFEST = {
    planets: {
      mercury: { albedo: 'space/textures/mercury.jpg', normal: 'space/textures/mercury_normal.jpg' },
      venus: { albedo: 'space/textures/venus_surface.jpg', clouds: 'space/textures/venus_atmosphere.jpg' },
      earth: {
        albedo: 'space/textures/earth_day.jpg',
        normal: 'space/textures/earth_normal.jpg',
        specular: 'space/textures/earth_specular.jpg',
        clouds: 'space/textures/earth_clouds.jpg',
        night: 'space/textures/earth_night.jpg'
      },
      mars: { albedo: 'space/textures/mars.jpg', normal: 'space/textures/mars_normal.jpg' },
      jupiter: { albedo: 'space/textures/jupiter.jpg' },
      saturn: { albedo: 'space/textures/saturn.jpg', ring: 'space/textures/saturn_ring_alpha.png' },
      uranus: { albedo: 'space/textures/uranus.jpg' },
      neptune: { albedo: 'space/textures/neptune.jpg' }
    },
    moons: {
      moon: { albedo: 'space/textures/moon.jpg', normal: 'space/textures/moon_normal.jpg' },
      phobos: { albedo: 'space/textures/phobos.jpg' },
      deimos: { albedo: 'space/textures/deimos.jpg' },
      io: { albedo: 'space/textures/io.jpg' },
      europa: { albedo: 'space/textures/europa.jpg' },
      ganymede: { albedo: 'space/textures/ganymede.jpg' },
      callisto: { albedo: 'space/textures/callisto.jpg' },
      amalthea: { albedo: 'space/textures/amalthea.jpg', tint: 0xd97352 },
      thebe: { albedo: 'space/textures/thebe.jpg', tint: 0xd8886e },
      metis: { albedo: 'space/textures/metis.jpg' },
      mimas: { albedo: 'space/textures/mimas.jpg' },
      enceladus: { albedo: 'space/textures/enceladus.jpg' },
      tethys: { albedo: 'space/textures/tethys.jpg', normal: 'space/textures/tethys_normal.jpg' },
      dione: { albedo: 'space/textures/dione.jpg', normal: 'space/textures/dione_normal.jpg' },
      rhea: { albedo: 'space/textures/rhea.jpg' },
      titan: { ir: 'space/textures/titan_surface.jpg' },
      hyperion: { albedo: 'space/textures/hyperion.jpg' },
      iapetus: { albedo: 'space/textures/iapetus.jpg' },
      phoebe: { albedo: 'space/textures/phoebe.jpg' },
      janus: { albedo: 'space/textures/janus.jpg' },
      epimetheus: { albedo: 'space/textures/epimetheus.jpg' },
      prometheus: { albedo: 'space/textures/prometheus.jpg' },
      miranda: { albedo: 'space/textures/miranda.jpg' },
      ariel: { albedo: 'space/textures/ariel.jpg' },
      umbriel: { albedo: 'space/textures/umbriel.jpg' },
      titania: { albedo: 'space/textures/titania.jpg' },
      oberon: { albedo: 'space/textures/oberon.jpg' },
      puck: { albedo: 'space/textures/puck.jpg' },
      proteus: { albedo: 'space/textures/proteus.jpg' },
      triton: { albedo: 'space/textures/triton.jpg' },
      larissa: { albedo: 'space/textures/larissa.jpg' }
    }
  };

  function makeCanvasTexture(THREE, canvas, isSRGB) {
    if (!canvas) return null;
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  function loadRealTexture(THREE, url, isSRGB, onLoad, onFail) {
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.anisotropy = 8;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        if (onLoad) onLoad(tex);
      },
      undefined,
      () => { if (onFail) onFail(); }
    );
  }

  // Synthesize crisp high-pass micro-relief tangent-space normal map from photographic albedo
  function buildHighPassNormalTexture(THREE, image, strength = 2.0) {
    const w = 1024;
    const h = 512;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, 0, 0, w, h);
    const src = ctx.getImageData(0, 0, w, h).data;

    const lum = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      lum[i] = (src[i * 4] * 0.299 + src[i * 4 + 1] * 0.587 + src[i * 4 + 2] * 0.114) / 255.0;
    }

    const tmp = new Float32Array(w * h);
    const blur = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      const row = y * w;
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let k = -3; k <= 3; k++) s += lum[row + ((x + k + w) % w)];
        tmp[row + x] = s / 7.0;
      }
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let k = -3; k <= 3; k++) {
          const yy = Math.max(0, Math.min(h - 1, y + k));
          s += tmp[yy * w + x];
        }
        blur[y * w + x] = s / 7.0;
      }
    }

    const detail = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      detail[i] = Math.max(-1, Math.min(1, (lum[i] - blur[i]) * 2.6));
    }

    const normalCanvas = document.createElement('canvas');
    normalCanvas.width = w;
    normalCanvas.height = h;
    const nCtx = normalCanvas.getContext('2d');
    const outImg = nCtx.createImageData(w, h);
    const out = outImg.data;

    for (let y = 0; y < h; y++) {
      const v = (y + 0.5) / h;
      const cosLat = Math.max(0.25, Math.cos((0.5 - v) * Math.PI));
      const yUp = Math.max(0, y - 1);
      const yDn = Math.min(h - 1, y + 1);
      for (let x = 0; x < w; x++) {
        const xL = (x - 1 + w) % w;
        const xR = (x + 1) % w;
        const dX = (detail[y * w + xR] - detail[y * w + xL]) * (strength / cosLat);
        const dY = (detail[yDn * w + x] - detail[yUp * w + x]) * strength;
        let nx = -dX, ny = -dY, nz = 1.0;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len; ny /= len; nz /= len;
        const idx = (y * w + x) * 4;
        out[idx] = Math.round((nx * 0.5 + 0.5) * 255);
        out[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
        out[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
        out[idx + 3] = 255;
      }
    }
    nCtx.putImageData(outImg, 0, 0);
    return makeCanvasTexture(THREE, normalCanvas, false);
  }

  function createStarfield(THREE, opts) {
    const o = opts || {};
    const count = o.count || 5500;
    const radius = o.radius || 380;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const rng = global.SPACE_SURFACES.mulberry32(o.seed || 4242);

    const spectralPalette = [
      [0.68, 0.80, 1.0],
      [0.90, 0.94, 1.0],
      [1.0, 0.97, 0.88],
      [1.0, 0.86, 0.68],
      [1.0, 0.72, 0.56]
    ];

    for (let i = 0; i < count; i++) {
      let x, y, z;
      if (rng() < 0.36) {
        const az = rng() * Math.PI * 2;
        const lat = (rng() + rng() - 1) * 0.19;
        const r = radius * (0.85 + rng() * 0.25);
        x = r * Math.cos(lat) * Math.cos(az);
        y = r * Math.sin(lat);
        z = r * Math.cos(lat) * Math.sin(az);
        const ty = y * Math.cos(0.66) - z * Math.sin(0.66);
        const tz = y * Math.sin(0.66) + z * Math.cos(0.66);
        y = ty; z = tz;
      } else {
        const u = rng() * 2 - 1;
        const phi = rng() * Math.PI * 2;
        const rh = Math.sqrt(1 - u * u);
        const r = radius * (0.78 + rng() * 0.35);
        x = r * rh * Math.cos(phi);
        y = r * u;
        z = r * rh * Math.sin(phi);
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      const c = spectralPalette[Math.floor(rng() * spectralPalette.length)];
      const bright = 0.45 + Math.pow(rng(), 1.8) * 0.55;
      colors[i * 3] = c[0] * bright;
      colors[i * 3 + 1] = c[1] * bright;
      colors[i * 3 + 2] = c[2] * bright;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: o.size || 1.15,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
        depthWrite: false
      })
    );
  }

  function createStreamingSpace(THREE, opts) {
    const o = opts || {};
    const starCount = o.starCount || 3600;
    const streakCount = o.streakCount || 220;
    const halfBoxXY = o.halfBoxXY || 260;
    const zMin = -260;
    const zMax = 260;
    const zSpan = zMax - zMin;
    const rng = global.SPACE_SURFACES.mulberry32(9001);

    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const starSpeed = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const angle = rng() * Math.PI * 2;
      const dist = 36 + Math.pow(rng(), 0.72) * (halfBoxXY - 36);
      starPos[i * 3] = Math.cos(angle) * dist;
      starPos[i * 3 + 1] = Math.sin(angle) * dist;
      starPos[i * 3 + 2] = zMin + rng() * zSpan;
      const tint = rng();
      const b = 0.45 + rng() * 0.55;
      starCol[i * 3] = (tint < 0.3 ? 0.72 : 1.0) * b;
      starCol[i * 3 + 1] = (tint < 0.3 ? 0.86 : 0.95) * b;
      starCol[i * 3 + 2] = (tint > 0.7 ? 0.75 : 1.0) * b;
      starSpeed[i] = 0.45 + rng() * 0.85;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starPoints = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ size: 1.05, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false })
    );

    const streakPos = new Float32Array(streakCount * 6);
    const streakMeta = [];
    for (let i = 0; i < streakCount; i++) {
      const ang = rng() * Math.PI * 2;
      const rad = 18 + rng() * 145;
      const x = Math.cos(ang) * rad;
      const y = Math.sin(ang) * rad;
      const z = zMin + rng() * zSpan;
      const len = 3.5 + rng() * 8.5;
      streakMeta.push({ x, y, z, len, speed: 1.15 + rng() * 0.9 });
      streakPos[i * 6] = x;
      streakPos[i * 6 + 1] = y;
      streakPos[i * 6 + 2] = z;
      streakPos[i * 6 + 3] = x;
      streakPos[i * 6 + 4] = y;
      streakPos[i * 6 + 5] = z - len;
    }

    const streakGeo = new THREE.BufferGeometry();
    streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
    const streakLines = new THREE.LineSegments(
      streakGeo,
      new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.24, depthWrite: false })
    );

    const group = new THREE.Group();
    group.add(starPoints);
    group.add(streakLines);

    function update(dt, travelSpeed) {
      const sArr = starGeo.attributes.position.array;
      for (let i = 0; i < starCount; i++) {
        let z = sArr[i * 3 + 2] - dt * travelSpeed * starSpeed[i];
        if (z < zMin) z += zSpan;
        sArr[i * 3 + 2] = z;
      }
      starGeo.attributes.position.needsUpdate = true;

      const lArr = streakGeo.attributes.position.array;
      for (let i = 0; i < streakCount; i++) {
        const m = streakMeta[i];
        m.z -= dt * travelSpeed * m.speed;
        if (m.z < zMin) m.z += zSpan;
        const tail = m.len * (0.45 + Math.min(1.8, travelSpeed * 0.04));
        lArr[i * 6 + 2] = m.z;
        lArr[i * 6 + 5] = m.z - tail;
      }
      streakGeo.attributes.position.needsUpdate = true;
    }

    return { group, update };
  }

  function createSun(THREE, radius) {
    const group = new THREE.Group();
    const sunMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vObjPos;
        varying vec3 vViewDir;
        void main() {
          vObjPos = normalize(position);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vObjPos;
        varying vec3 vViewDir;
        float hash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float noise(vec3 x) {
          vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
        }
        float fbm(vec3 p) {
          float s = 0.0; float a = 0.5;
          for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.05 + vec3(0.17, -0.23, 0.31); a *= 0.5; }
          return s;
        }
        void main() {
          vec3 p = vObjPos * 5.2 + vec3(uTime * 0.14, -uTime * 0.08, uTime * 0.11);
          float heat = clamp(fbm(p) * 0.72 + fbm(vObjPos * 9.5 - vec3(uTime * 0.22)) * 0.42, 0.0, 1.0);
          vec3 col = mix(vec3(0.82, 0.24, 0.03), vec3(1.0, 0.58, 0.12), smoothstep(0.22, 0.58, heat));
          col = mix(col, vec3(1.0, 0.92, 0.62), smoothstep(0.58, 0.92, heat));
          float rim = 1.0 - max(0.0, dot(normalize(vNormal), normalize(vViewDir)));
          col = mix(col, vec3(1.0, 0.42, 0.08), pow(rim, 2.2) * 0.55);
          gl_FragColor = vec4(col * 1.25, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 36), sunMat);
    group.add(core);

    const haloCanvas = document.createElement('canvas');
    haloCanvas.width = 256; haloCanvas.height = 256;
    const hCtx = haloCanvas.getContext('2d');
    const grad = hCtx.createRadialGradient(128, 128, 18, 128, 128, 128);
    grad.addColorStop(0.0, 'rgba(255, 245, 200, 0.92)');
    grad.addColorStop(0.24, 'rgba(255, 190, 75, 0.55)');
    grad.addColorStop(0.55, 'rgba(251, 130, 32, 0.18)');
    grad.addColorStop(1.0, 'rgba(251, 110, 20, 0.0)');
    hCtx.fillStyle = grad; hCtx.fillRect(0, 0, 256, 256);
    const haloTex = new THREE.CanvasTexture(haloCanvas);
    haloTex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sprite.scale.setScalar(radius * 4.4);
    group.add(sprite);

    return {
      group,
      update(elapsed) { sunMat.uniforms.uTime.value = elapsed; core.rotation.y = elapsed * 0.04; },
      dispose() { core.geometry.dispose(); sunMat.dispose(); haloTex.dispose(); sprite.material.dispose(); }
    };
  }

  function createAtmosphereMesh(THREE, radius, flattening, atmoSpec, sunDir) {
    const geo = new THREE.SphereGeometry(radius * atmoSpec.scale, 96, 64);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uSunDir: { value: sunDir.clone().normalize() },
        uColor: { value: new THREE.Color(atmoSpec.color) },
        uRimColor: { value: new THREE.Color(atmoSpec.rimColor || atmoSpec.color) },
        uIntensity: { value: atmoSpec.intensity || 0.7 },
        uFullLit: { value: 0.0 }
      },
      vertexShader: `
        varying vec3 vWorldNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uSunDir;
        uniform vec3 uColor;
        uniform vec3 uRimColor;
        uniform float uIntensity;
        uniform float uFullLit;
        varying vec3 vWorldNormal;
        varying vec3 vViewDir;
        void main() {
          vec3 n = normalize(vWorldNormal);
          vec3 v = normalize(vViewDir);
          float fresnel = pow(clamp(1.0 + dot(n, v), 0.0, 1.0), 2.9);
          float ndl = dot(n, normalize(uSunDir));
          float dayWeight = mix(smoothstep(-0.32, 0.48, ndl), 1.0, uFullLit);
          vec3 col = mix(uColor, uRimColor, fresnel * 0.65);
          float alpha = fresnel * dayWeight * uIntensity * 0.85;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.scale.set(1, 1 - (flattening || 0), 1);
    return { mesh, mat };
  }

  function createPlanetaryRing(THREE, radius, ringSpec, planetId, flattening, sunDir, texturesToDispose) {
    const inner = radius * ringSpec.innerR;
    const outer = radius * ringSpec.outerR;
    const geo = new THREE.RingGeometry(inner, outer, 192, 4);

    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.hypot(x, y);
      const u = Math.max(0, Math.min(1, (r - inner) / (outer - inner)));
      const ang = (Math.atan2(y, x) + Math.PI) / (Math.PI * 2);
      uv.setXY(i, u, ang);
    }
    uv.needsUpdate = true;

    const ringCanvas = global.SPACE_SURFACES.generateRingTexture(planetId, 1024);
    const ringTex = makeCanvasTexture(THREE, ringCanvas, true);
    ringTex.wrapS = THREE.ClampToEdgeWrapping;
    ringTex.wrapT = THREE.RepeatWrapping;
    if (texturesToDispose) texturesToDispose.push(ringTex);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uRingTex: { value: ringTex },
        uSunDir: { value: sunDir.clone().normalize() },
        uPlanetRadius: { value: radius },
        uOpacity: { value: ringSpec.opacity || 0.9 },
        uFullLit: { value: 0.0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vPlanetCenter;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vPlanetCenter = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uRingTex;
        uniform vec3 uSunDir;
        uniform float uPlanetRadius;
        uniform float uOpacity;
        uniform float uFullLit;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vPlanetCenter;

        void main() {
          vec4 texel = texture2D(uRingTex, vUv);
          float alpha = texel.a * uOpacity;
          if (alpha < 0.008) discard;

          vec3 p = vWorldPos - vPlanetCenter;
          vec3 l = normalize(uSunDir);
          float b = dot(p, l);
          float c = dot(p, p) - uPlanetRadius * uPlanetRadius;
          float disc = b * b - c;
          float shadow = 1.0;
          if (disc > 0.0 && b < 0.0) {
            float pen = smoothstep(0.0, uPlanetRadius * uPlanetRadius * 0.08, disc);
            shadow = mix(1.0, 0.08, pen);
          }
          shadow = mix(shadow, 1.0, uFullLit);

          vec3 v = normalize(cameraPosition - vWorldPos);
          float backScatter = pow(max(0.0, dot(-v, l)), 3.0) * 0.25;
          vec3 col = texel.rgb * (shadow + backScatter);

          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI * 0.5;
    return { mesh, mat, tex: ringTex };
  }

  function createEarthMaterial(THREE, texSet, sunDir) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uAlbedo: { value: texSet.albedo },
        uNormal: { value: texSet.normal },
        uSpecular: { value: texSet.specular },
        uNight: { value: texSet.night },
        uSunDir: { value: sunDir.clone().normalize() },
        uFullLit: { value: 0.0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uAlbedo;
        uniform sampler2D uNormal;
        uniform sampler2D uSpecular;
        uniform sampler2D uNight;
        uniform vec3 uSunDir;
        uniform float uFullLit;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 albedo = texture2D(uAlbedo, vUv).rgb;
          float oceanMask = texture2D(uSpecular, vUv).r;
          vec3 nightLights = texture2D(uNight, vUv).rgb;
          vec3 nMap = texture2D(uNormal, vUv).xyz * 2.0 - 1.0;

          vec3 N = normalize(vWorldNormal);
          vec3 up = abs(N.y) < 0.999 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 T = normalize(cross(up, N));
          vec3 B = cross(N, T);
          float bumpScale = mix(0.65, 0.14, oceanMask);
          vec3 perturbedN = normalize(N + T * nMap.x * bumpScale + B * nMap.y * bumpScale);

          vec3 L = normalize(uSunDir);
          vec3 V = normalize(cameraPosition - vWorldPos);

          float ndl = dot(perturbedN, L);
          float rawNdl = dot(N, L);
          float diffuse = mix(max(0.0, ndl), 0.72 + 0.28 * max(0.0, ndl), uFullLit);

          float viewRim = pow(1.0 - max(0.0, dot(N, V)), 3.2);
          vec3 rayleighRim = vec3(0.24, 0.56, 1.0) * viewRim * smoothstep(-0.15, 0.45, rawNdl) * 0.45;

          float sunset = exp(-pow((rawNdl + 0.02) / 0.11, 2.0)) * (1.0 - uFullLit);
          vec3 terminatorTint = vec3(1.0, 0.45, 0.16) * sunset * 0.18;

          vec3 H = normalize(L + V);
          float spec = pow(max(0.0, dot(perturbedN, H)), 58.0) * oceanMask * max(0.0, rawNdl) * 0.72;

          float nightMask = smoothstep(0.10, -0.22, rawNdl) * (1.0 - uFullLit);

          vec3 ambient = albedo * mix(0.045, 0.44, uFullLit);
          vec3 col = ambient + albedo * diffuse * 1.18 + rayleighRim + terminatorTint + vec3(0.96, 0.98, 1.0) * spec + nightLights * nightMask * 1.45;

          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    });
  }

  function createEarthCloudMaterial(THREE, cloudTex, sunDir) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uClouds: { value: cloudTex },
        uSunDir: { value: sunDir.clone().normalize() },
        uFullLit: { value: 0.0 }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldNormal;
        void main() {
          vUv = uv;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uClouds;
        uniform vec3 uSunDir;
        uniform float uFullLit;
        varying vec2 vUv;
        varying vec3 vWorldNormal;

        void main() {
          float density = texture2D(uClouds, vUv).r;
          float alpha = smoothstep(0.06, 0.85, density) * 0.88;
          if (alpha < 0.01) discard;

          vec3 N = normalize(vWorldNormal);
          float ndl = dot(N, normalize(uSunDir));
          float day = mix(smoothstep(-0.18, 0.25, ndl), 1.0, uFullLit);
          float sunset = exp(-pow((ndl + 0.02) / 0.12, 2.0)) * (1.0 - uFullLit);

          vec3 cloudCol = mix(vec3(0.04, 0.06, 0.10), vec3(1.0, 0.99, 0.98), day);
          cloudCol = mix(cloudCol, vec3(1.0, 0.68, 0.44), sunset * 0.35);
          float finalAlpha = alpha * mix(0.22, 1.0, day);

          gl_FragColor = vec4(cloudCol, finalAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
      transparent: true,
      depthWrite: false
    });
  }

  function createSaturnMaterial(THREE, texSet, ringTex, radius, ringSpec, sunDir) {
    return new THREE.ShaderMaterial({
      uniforms: {
        uAlbedo: { value: texSet.albedo },
        uRingTex: { value: ringTex },
        uSunDir: { value: sunDir.clone().normalize() },
        uInnerR: { value: radius * ringSpec.innerR },
        uOuterR: { value: radius * ringSpec.outerR },
        uFullLit: { value: 0.0 },
        uInvTiltMatrix: { value: new THREE.Matrix4() }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uAlbedo;
        uniform sampler2D uRingTex;
        uniform vec3 uSunDir;
        uniform float uInnerR;
        uniform float uOuterR;
        uniform float uFullLit;
        uniform mat4 uInvTiltMatrix;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        varying vec3 vWorldNormal;

        void main() {
          vec3 albedo = texture2D(uAlbedo, vUv).rgb;
          vec3 N = normalize(vWorldNormal);
          vec3 L = normalize(uSunDir);
          float ndl = dot(N, L);
          float diffuse = mix(max(0.0, ndl), 0.72 + 0.28 * max(0.0, ndl), uFullLit);

          vec3 localP = (uInvTiltMatrix * vec4(vWorldPos, 1.0)).xyz;
          vec3 localL = normalize(mat3(uInvTiltMatrix) * L);
          float ringShadow = 1.0;
          if (abs(localL.y) > 0.001) {
            float tHit = -localP.y / localL.y;
            if (tHit > 0.0) {
              vec3 hit = localP + localL * tHit;
              float r = length(hit.xz);
              if (r >= uInnerR && r <= uOuterR) {
                float u = (r - uInnerR) / (uOuterR - uInnerR);
                float ringAlpha = texture2D(uRingTex, vec2(u, 0.5)).a;
                ringShadow = 1.0 - ringAlpha * 0.75;
              }
            }
          }
          ringShadow = mix(ringShadow, 1.0, uFullLit);

          vec3 ambient = albedo * mix(0.06, 0.45, uFullLit);
          vec3 col = ambient + albedo * diffuse * ringShadow * 1.1;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    });
  }

  function createPlanetAssembly(THREE, planetData, opts) {
    const o = opts || {};
    const radius = o.radius || 3.0;
    const isHero = o.isHero !== false;
    const texRes = o.texRes || (isHero ? { width: 1024, height: 512 } : { width: 512, height: 256 });
    const sunDir = (o.sunDir || new THREE.Vector3(1.0, 0.22, 0.65)).clone().normalize();
    const texturesToDispose = [];
    const manifest = TEXTURE_MANIFEST.planets[planetData.id] || {};

    const texCanvases = global.SPACE_SURFACES.generatePlanetTextures(planetData.id, texRes);
    const texSet = {
      albedo: makeCanvasTexture(THREE, texCanvases.albedoCanvas, true),
      normal: makeCanvasTexture(THREE, texCanvases.normalCanvas, false),
      specular: makeCanvasTexture(THREE, texCanvases.roughnessCanvas, false),
      clouds: makeCanvasTexture(THREE, texCanvases.cloudCanvas, true),
      night: makeCanvasTexture(THREE, texCanvases.nightCanvas, true)
    };
    Object.values(texSet).forEach((t) => { if (t) texturesToDispose.push(t); });

    const root = new THREE.Group();
    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = -THREE.MathUtils.degToRad(planetData.visualTiltDeg || 0);
    root.add(tiltGroup);

    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);

    const segs = o.segments || (isHero ? 128 : 48);
    const rSegs = o.ringsSeg || (isHero ? 96 : 36);
    const geo = new THREE.SphereGeometry(radius, segs, rSegs);

    let surfaceMat;
    let ringObj = null;
    let cloudMesh = null;
    let cloudMat = null;
    let radarMode = false;

    if (planetData.rings) {
      ringObj = createPlanetaryRing(THREE, radius, planetData.rings, planetData.id, planetData.flattening, sunDir, texturesToDispose);
      tiltGroup.add(ringObj.mesh);
      if (manifest.ring) {
        loadRealTexture(THREE, manifest.ring, true, (realRingTex) => {
          texturesToDispose.push(realRingTex);
          realRingTex.wrapS = THREE.ClampToEdgeWrapping;
          realRingTex.wrapT = THREE.RepeatWrapping;
          ringObj.mat.uniforms.uRingTex.value = realRingTex;
          if (surfaceMat && surfaceMat.uniforms && surfaceMat.uniforms.uRingTex) {
            surfaceMat.uniforms.uRingTex.value = realRingTex;
          }
        });
      }
    }

    if (planetData.id === 'earth') {
      surfaceMat = createEarthMaterial(THREE, texSet, sunDir);
      if (manifest.albedo) {
        loadRealTexture(THREE, manifest.albedo, true, (t) => {
          texturesToDispose.push(t);
          surfaceMat.uniforms.uAlbedo.value = t;
        });
      }
      if (manifest.normal) {
        loadRealTexture(THREE, manifest.normal, false, (t) => {
          texturesToDispose.push(t);
          surfaceMat.uniforms.uNormal.value = t;
        });
      }
      if (manifest.specular) {
        loadRealTexture(THREE, manifest.specular, false, (t) => {
          texturesToDispose.push(t);
          surfaceMat.uniforms.uSpecular.value = t;
        });
      }
      if (manifest.night) {
        loadRealTexture(THREE, manifest.night, true, (t) => {
          texturesToDispose.push(t);
          surfaceMat.uniforms.uNight.value = t;
        });
      }
    } else if (planetData.id === 'saturn' && ringObj) {
      surfaceMat = createSaturnMaterial(THREE, texSet, ringObj.tex, radius, planetData.rings, sunDir);
      if (manifest.albedo) {
        loadRealTexture(THREE, manifest.albedo, true, (t) => {
          texturesToDispose.push(t);
          surfaceMat.uniforms.uAlbedo.value = t;
        });
      }
    } else {
      surfaceMat = new THREE.MeshStandardMaterial({
        map: texSet.albedo,
        normalMap: texSet.normal,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: planetData.id === 'mercury' || planetData.id === 'mars' ? 0.9 : 0.72,
        metalness: 0.04
      });
      if (manifest.albedo) {
        loadRealTexture(THREE, manifest.albedo, true, (t) => {
          texturesToDispose.push(t);
          surfaceMat.map = t;
          surfaceMat.needsUpdate = true;
        });
      }
      if (manifest.normal) {
        loadRealTexture(THREE, manifest.normal, false, (t) => {
          texturesToDispose.push(t);
          surfaceMat.normalMap = t;
          surfaceMat.normalScale.set(1.1, 1.1);
          surfaceMat.needsUpdate = true;
        });
      }
    }

    const bodyMesh = new THREE.Mesh(geo, surfaceMat);
    bodyMesh.scale.set(1, 1 - (planetData.flattening || 0), 1);
    spinGroup.add(bodyMesh);

    if (texSet.clouds) {
      const cGeo = new THREE.SphereGeometry(radius * 1.012, segs, rSegs);
      if (planetData.id === 'earth') {
        cloudMat = createEarthCloudMaterial(THREE, texSet.clouds, sunDir);
        if (manifest.clouds) {
          loadRealTexture(THREE, manifest.clouds, true, (t) => {
            texturesToDispose.push(t);
            cloudMat.uniforms.uClouds.value = t;
          });
        }
      } else {
        cloudMat = new THREE.MeshStandardMaterial({
          map: texSet.clouds,
          transparent: planetData.id !== 'venus',
          opacity: planetData.id === 'venus' ? 1.0 : 0.9,
          roughness: 0.88,
          metalness: 0.0,
          depthWrite: planetData.id === 'venus'
        });
        if (manifest.clouds) {
          loadRealTexture(THREE, manifest.clouds, true, (t) => {
            texturesToDispose.push(t);
            cloudMat.map = t;
            cloudMat.needsUpdate = true;
          });
        }
      }
      cloudMesh = new THREE.Mesh(cGeo, cloudMat);
      cloudMesh.scale.set(1, 1 - (planetData.flattening || 0), 1);
      tiltGroup.add(cloudMesh);
    }

    let atmoObj = null;
    if (planetData.atmosphere) {
      atmoObj = createAtmosphereMesh(THREE, radius, planetData.flattening, planetData.atmosphere, sunDir);
      tiltGroup.add(atmoObj.mesh);
    }

    const axisGroup = new THREE.Group();
    const axisGeo = new THREE.CylinderGeometry(radius * 0.012, radius * 0.012, radius * 2.85, 8);
    const axisMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 });
    axisGroup.add(new THREE.Mesh(axisGeo, axisMat));
    const northTip = new THREE.Mesh(
      new THREE.ConeGeometry(radius * 0.045, radius * 0.14, 12),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    northTip.position.y = radius * 1.44;
    axisGroup.add(northTip);
    const eqRingGeo = new THREE.RingGeometry(radius * 1.18, radius * 1.195, 72);
    const eqRingMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3, side: THREE.DoubleSide });
    const eqRing = new THREE.Mesh(eqRingGeo, eqRingMat);
    eqRing.rotation.x = Math.PI * 0.5;
    axisGroup.add(eqRing);
    axisGroup.visible = !!o.showAxis;
    tiltGroup.add(axisGroup);

    const invTilt = new THREE.Matrix4();

    return {
      root,
      tiltGroup,
      spinGroup,
      bodyMesh,
      axisGroup,
      setShowAxis(show) { axisGroup.visible = !!show; },
      setRadarMode(enableRadar) {
        radarMode = !!enableRadar;
        if (planetData.id === 'venus') {
          if (cloudMesh) cloudMesh.visible = !radarMode;
          if (atmoObj) atmoObj.mesh.visible = !radarMode;
        }
      },
      setLightingMode(fullLit, newSunDir) {
        if (newSunDir) sunDir.copy(newSunDir).normalize();
        const fl = fullLit ? 1.0 : 0.0;
        if (surfaceMat.uniforms) {
          if (surfaceMat.uniforms.uFullLit) surfaceMat.uniforms.uFullLit.value = fl;
          if (surfaceMat.uniforms.uSunDir) surfaceMat.uniforms.uSunDir.value.copy(sunDir);
        }
        if (cloudMat && cloudMat.uniforms) {
          if (cloudMat.uniforms.uFullLit) cloudMat.uniforms.uFullLit.value = fl;
          if (cloudMat.uniforms.uSunDir) cloudMat.uniforms.uSunDir.value.copy(sunDir);
        }
        if (atmoObj) { atmoObj.mat.uniforms.uFullLit.value = fl; atmoObj.mat.uniforms.uSunDir.value.copy(sunDir); }
        if (ringObj) { ringObj.mat.uniforms.uFullLit.value = fl; ringObj.mat.uniforms.uSunDir.value.copy(sunDir); }
      },
      update(simHoursDelta) {
        const rotHrs = planetData.rotationPeriodHours || 24;
        const omega = (Math.PI * 2 / rotHrs) * (planetData.spinDir || 1);
        spinGroup.rotation.y += omega * simHoursDelta;

        if (cloudMesh) {
          if (planetData.cloudRotationHours) {
            const cOmega = (Math.PI * 2 / planetData.cloudRotationHours) * (planetData.cloudSpinDir || 1);
            cloudMesh.rotation.y += cOmega * simHoursDelta;
          } else {
            const drift = planetData.cloudDriftFactor || 1.05;
            cloudMesh.rotation.y += omega * drift * simHoursDelta;
          }
        }

        if (planetData.id === 'saturn' && surfaceMat.uniforms && surfaceMat.uniforms.uInvTiltMatrix) {
          tiltGroup.updateMatrixWorld(true);
          invTilt.copy(tiltGroup.matrixWorld).invert();
          surfaceMat.uniforms.uInvTiltMatrix.value.copy(invTilt);
        }
      },
      dispose() {
        geo.dispose();
        surfaceMat.dispose();
        if (cloudMesh) { cloudMesh.geometry.dispose(); cloudMat.dispose(); }
        if (atmoObj) { atmoObj.mesh.geometry.dispose(); atmoObj.mat.dispose(); }
        if (ringObj) { ringObj.mesh.geometry.dispose(); ringObj.mat.dispose(); }
        axisGeo.dispose(); axisMat.dispose();
        northTip.geometry.dispose(); northTip.material.dispose();
        eqRingGeo.dispose(); eqRingMat.dispose();
        global.SPACE_SURFACES.disposeTextureSet(texturesToDispose);
      }
    };
  }

  function createMoonAssembly(THREE, moonData, opts) {
    const o = opts || {};
    const radius = o.radius || 2.0;
    const isHero = !!o.isHero;
    const segs = isHero ? 128 : 28;
    const rings = isHero ? 96 : 20;
    const texRes = o.texRes || (isHero ? { width: 1536, height: 768 } : { width: 256, height: 128 });
    const sunDir = (o.sunDir || new THREE.Vector3(1.0, 0.24, 0.65)).clone().normalize();
    const texturesToDispose = [];
    const manifest = TEXTURE_MANIFEST.moons[moonData.id] || {};
    const hasRealAlbedo = !!manifest.albedo;

    const texCanvases = global.SPACE_SURFACES.generateMoonTextures(moonData, texRes);
    const albedoTex = makeCanvasTexture(THREE, texCanvases.albedoCanvas, true);
    const normalTex = makeCanvasTexture(THREE, texCanvases.normalCanvas, false);
    const emissiveTex = makeCanvasTexture(THREE, texCanvases.emissiveCanvas, true);
    const irTex = makeCanvasTexture(THREE, texCanvases.irCanvas, true);
    [albedoTex, normalTex, emissiveTex, irTex].forEach((t) => { if (t) texturesToDispose.push(t); });

    const root = new THREE.Group();
    const tiltGroup = new THREE.Group();
    const tiltDeg = moonData.rotation ? (moonData.rotation.axialTiltDeg || 0) : 0;
    tiltGroup.rotation.z = -THREE.MathUtils.degToRad(tiltDeg);
    root.add(tiltGroup);

    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);

    const geo = new THREE.SphereGeometry(radius, segs, rings);
    const shape = moonData.shape;
    const isTriaxial = Array.isArray(shape);
    const seed = global.SPACE_SURFACES.hashString('geom-' + moonData.id);
    const posAttr = geo.attributes.position;

    for (let i = 0; i < posAttr.count; i++) {
      let x = posAttr.getX(i);
      let y = posAttr.getY(i);
      let z = posAttr.getZ(i);
      const len = Math.hypot(x, y, z) || 1;
      const sx = x / len, sy = y / len, sz = z / len;
      let rMult = 1.0;

      if (isTriaxial) {
        const [ax, ay, az] = shape;
        x *= ax;
        y *= az;
        z *= ay;
        const n = global.SPACE_SURFACES.fbm3(sx * 2.4, sy * 2.4, sz * 2.4, seed, 4) - 0.5;
        rMult += n * (moonData.radiusKm < 45 ? 0.22 : 0.08);
      }

      if (moonData.landmark === 'iapetus_ridge') {
        rMult += Math.exp(-Math.pow(sy / 0.05, 2)) * 0.03;
      } else if (moonData.landmark === 'equatorial_skirt') {
        const skirt = Math.exp(-Math.pow(sy / 0.16, 2));
        x *= 1.0 + skirt * 0.28;
        z *= 1.0 + skirt * 0.28;
      } else if (moonData.landmark === 'sponge') {
        const pit = global.SPACE_SURFACES.fbm3(sx * 5.5, sy * 5.5, sz * 5.5, seed + 77, 4);
        rMult -= Math.max(0, 0.55 - pit) * 0.18;
      } else if (!hasRealAlbedo) {
        if (moonData.landmark === 'herschel') {
          const dH = Math.hypot(Math.asin(sy), Math.atan2(sz, sx) + 1.65);
          if (dH < 0.48) rMult -= 0.14 * (1 - (dH / 0.48) ** 2);
        } else if (moonData.landmark === 'stickney') {
          const dS = Math.hypot(Math.asin(sy) + 0.08, Math.atan2(sz, sx) + 0.65);
          if (dS < 0.45) rMult -= 0.18 * (1 - (dS / 0.45) ** 2);
        } else if (moonData.landmark === 'pharos') {
          const dP = Math.hypot(Math.asin(sy) - 0.1, Math.atan2(sz, sx) - 0.8);
          if (dP < 0.52) rMult -= 0.14 * (1 - (dP / 0.52) ** 2);
        }
      }

      posAttr.setXYZ(i, x * rMult, y * rMult, z * rMult);
    }
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      map: albedoTex,
      color: manifest.tint ? new THREE.Color(manifest.tint) : new THREE.Color(0xffffff),
      normalMap: normalTex,
      normalScale: new THREE.Vector2(isHero ? 1.0 : 0.65, isHero ? 1.0 : 0.65),
      roughness: moonData.surfaceType === 'europa' || moonData.surfaceType === 'enceladus' ? 0.42 : 0.88,
      metalness: 0.03,
      emissiveMap: emissiveTex || undefined,
      emissive: emissiveTex ? new THREE.Color(0xff7b29) : new THREE.Color(0x000000),
      emissiveIntensity: emissiveTex ? 1.45 : 0.0
    });

    let activeAlbedoTex = albedoTex;
    let activeIrTex = irTex;

    if (manifest.albedo) {
      loadRealTexture(THREE, manifest.albedo, true, (realTex) => {
        texturesToDispose.push(realTex);
        activeAlbedoTex = realTex;
        mat.map = realTex;
        if (!manifest.normal && isHero && realTex.image) {
          const hpNorm = buildHighPassNormalTexture(THREE, realTex.image, 2.3);
          texturesToDispose.push(hpNorm);
          mat.normalMap = hpNorm;
          mat.normalScale.set(0.85, 0.85);
        }
        mat.needsUpdate = true;
      });
    }
    if (manifest.normal && isHero) {
      loadRealTexture(THREE, manifest.normal, false, (realNorm) => {
        texturesToDispose.push(realNorm);
        mat.normalMap = realNorm;
        mat.normalScale.set(1.05, 1.05);
        mat.needsUpdate = true;
      });
    }
    if (manifest.ir) {
      loadRealTexture(THREE, manifest.ir, true, (realIr) => {
        texturesToDispose.push(realIr);
        activeIrTex = realIr;
      });
    }

    const mesh = new THREE.Mesh(geo, mat);
    spinGroup.add(mesh);

    let atmoObj = null;
    let blueRimObj = null;
    if (moonData.atmosphere && isHero) {
      atmoObj = createAtmosphereMesh(THREE, radius, 0, {
        color: moonData.atmosphere.color,
        rimColor: moonData.atmosphere.color,
        intensity: moonData.atmosphere.opacity || 0.8,
        scale: 1.036
      }, sunDir);
      tiltGroup.add(atmoObj.mesh);

      if (moonData.atmosphere.blueLimb) {
        blueRimObj = createAtmosphereMesh(THREE, radius, 0, {
          color: moonData.atmosphere.blueLimb,
          rimColor: moonData.atmosphere.blueLimb,
          intensity: 0.45,
          scale: 1.062
        }, sunDir);
        tiltGroup.add(blueRimObj.mesh);
      }
    }

    let plumeObj = null;
    if (moonData.plumes && isHero) {
      const pCount = 420;
      const pPos = new Float32Array(pCount * 3);
      const pVel = [];
      const rng = global.SPACE_SURFACES.mulberry32(8080);
      for (let i = 0; i < pCount; i++) {
        const ang = rng() * Math.PI * 2;
        const spread = rng() * 0.34;
        pVel.push({ vx: Math.cos(ang) * spread * 0.42, vy: -(0.6 + rng() * 0.75), vz: Math.sin(ang) * spread * 0.42, phase: rng() });
        pPos[i * 3] = 0; pPos[i * 3 + 1] = -radius; pPos[i * 3 + 2] = 0;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xdbeafe, size: radius * 0.045, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false
      });
      const pPoints = new THREE.Points(pGeo, pMat);
      spinGroup.add(pPoints);
      plumeObj = { pGeo, pMat, pPoints, pVel, pCount };
    }

    let axisGroup = null;
    if (isHero) {
      axisGroup = new THREE.Group();
      const axisGeo = new THREE.CylinderGeometry(radius * 0.011, radius * 0.011, radius * 2.75, 8);
      const axisMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 });
      axisGroup.add(new THREE.Mesh(axisGeo, axisMat));
      const tip = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.04, radius * 0.13, 12), new THREE.MeshBasicMaterial({ color: 0x7dd3fc }));
      tip.position.y = radius * 1.4;
      axisGroup.add(tip);
      const eq = new THREE.Mesh(
        new THREE.RingGeometry(radius * 1.24, radius * 1.255, 64),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      eq.rotation.x = Math.PI * 0.5;
      axisGroup.add(eq);
      axisGroup.visible = !!o.showAxis;
      tiltGroup.add(axisGroup);
    }

    const chaoticState = { t: 0 };

    return {
      root,
      tiltGroup,
      spinGroup,
      mesh,
      setShowAxis(show) {
        if (axisGroup) axisGroup.visible = !!show;
      },
      setInfraredMode(isIR) {
        if (!activeIrTex) return;
        mat.map = isIR ? activeIrTex : activeAlbedoTex;
        mat.color.setHex(isIR ? 0xf2dfc2 : (manifest.tint || 0xffffff));
        mat.needsUpdate = true;
        if (atmoObj) atmoObj.mesh.visible = !isIR;
        if (blueRimObj) blueRimObj.mesh.visible = !isIR;
      },
      setLightingMode(fullLit, newSunDir) {
        if (newSunDir) sunDir.copy(newSunDir).normalize();
        const fl = fullLit ? 1.0 : 0.0;
        if (atmoObj) { atmoObj.mat.uniforms.uFullLit.value = fl; atmoObj.mat.uniforms.uSunDir.value.copy(sunDir); }
        if (blueRimObj) { blueRimObj.mat.uniforms.uFullLit.value = fl; blueRimObj.mat.uniforms.uSunDir.value.copy(sunDir); }
      },
      update(dt, simHoursDelta, elapsed, speedMult = 0.2) {
        const rot = moonData.rotation || { type: 'synchronous', periodHours: 24, direction: 1 };
        const activeSpeed = simHoursDelta === 0 ? 0 : Math.min(1.0, Math.max(0.0, speedMult));
        if (rot.type === 'chaotic') {
          if (activeSpeed > 0) {
            chaoticState.t += dt * activeSpeed;
            const rate = activeSpeed * 0.72;
            spinGroup.rotation.x += dt * rate * (0.45 + 0.30 * Math.sin(chaoticState.t * 1.13));
            spinGroup.rotation.y += dt * rate * (0.62 + 0.36 * Math.cos(chaoticState.t * 0.79));
            spinGroup.rotation.z += dt * rate * (0.34 + 0.24 * Math.sin(chaoticState.t * 1.61 + 1.2));
          }
        } else if (rot.type === 'unmeasured') {
          if (activeSpeed > 0) {
            const slowOmega = 0.45 * activeSpeed * (rot.direction || 1);
            spinGroup.rotation.y += dt * slowOmega;
            spinGroup.rotation.x = Math.sin(elapsed * 0.25 * activeSpeed) * 0.10;
          }
        } else {
          const period = Math.max(1, rot.periodHours || 24);
          const omega = (Math.PI * 2 / period) * (rot.direction || 1);
          spinGroup.rotation.y += omega * simHoursDelta;
          if (rot.librationDeg) {
            const libRad = THREE.MathUtils.degToRad(rot.librationDeg);
            spinGroup.rotation.x = Math.sin(spinGroup.rotation.y) * libRad * 0.45;
          }
        }

        if (plumeObj) {
          const arr = plumeObj.pGeo.attributes.position.array;
          for (let i = 0; i < plumeObj.pCount; i++) {
            const v = plumeObj.pVel[i];
            v.phase = (v.phase + dt * 0.28) % 1.0;
            const d = v.phase * radius * 0.95;
            arr[i * 3] = v.vx * d;
            arr[i * 3 + 1] = -radius * 0.96 + v.vy * d;
            arr[i * 3 + 2] = v.vz * d;
          }
          plumeObj.pGeo.attributes.position.needsUpdate = true;
        }
      },
      dispose() {
        geo.dispose();
        mat.dispose();
        if (atmoObj) { atmoObj.mesh.geometry.dispose(); atmoObj.mat.dispose(); }
        if (blueRimObj) { blueRimObj.mesh.geometry.dispose(); blueRimObj.mat.dispose(); }
        if (plumeObj) { plumeObj.pGeo.dispose(); plumeObj.pMat.dispose(); }
        global.SPACE_SURFACES.disposeTextureSet(texturesToDispose);
      }
    };
  }

  function attachFreeFlight(THREE, camera, controls, getSpeedScale) {
    const keys = Object.create(null);
    const forward = new THREE.Vector3();
    const right = new THREE.Vector3();
    const move = new THREE.Vector3();

    function onKeyDown(e) {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      keys[e.code] = true;
    }
    function onKeyUp(e) { keys[e.code] = false; }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    function update(dt) {
      const f = (keys['KeyW'] ? 1 : 0) - (keys['KeyS'] ? 1 : 0);
      const r = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0);
      const u = (keys['KeyE'] ? 1 : 0) - (keys['KeyQ'] ? 1 : 0);
      if (f === 0 && r === 0 && u === 0) return false;

      const dist = camera.position.distanceTo(controls.target);
      const baseSpeed = Math.max(1.8, dist * 0.85) * (getSpeedScale ? getSpeedScale() : 1);
      const boost = keys['ShiftLeft'] || keys['ShiftRight'] ? 2.6 : 1.0;
      const step = baseSpeed * boost * dt;

      camera.getWorldDirection(forward);
      right.crossVectors(forward, camera.up).normalize();

      move.set(0, 0, 0);
      move.addScaledVector(forward, f * step);
      move.addScaledVector(right, r * step);
      move.addScaledVector(camera.up, u * step);

      camera.position.add(move);
      controls.target.add(move);
      return true;
    }

    return {
      update,
      dispose() {
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      }
    };
  }

  global.SPACE_SCENE = {
    TEXTURE_MANIFEST,
    createStarfield,
    createStreamingSpace,
    createSun,
    createPlanetAssembly,
    createMoonAssembly,
    attachFreeFlight,
    makeCanvasTexture,
    loadRealTexture
  };
})(window);
