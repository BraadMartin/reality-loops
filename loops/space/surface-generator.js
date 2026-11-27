/* Procedural 3D Spherical Surface & PBR Texture Engine for Reality Loops
   Evaluates all noise, craters, continents, and bands in 3D Cartesian sphere coordinates
   (sx, sy, sz) so equirectangular maps have ZERO longitude seam and ZERO polar pinching. */
(function (global) {
  'use strict';

  const TAU = Math.PI * 2;
  const HALF_PI = Math.PI * 0.5;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Fast deterministic 3D lattice value noise
  function hash3(ix, iy, iz, seed) {
    let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647) + Math.imul(seed, 1597334677);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }

  function noise3(x, y, z, seed) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fy = y - iy;
    const fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const uz = fz * fz * (3 - 2 * fz);

    const n000 = hash3(ix, iy, iz, seed);
    const n100 = hash3(ix + 1, iy, iz, seed);
    const n010 = hash3(ix, iy + 1, iz, seed);
    const n110 = hash3(ix + 1, iy + 1, iz, seed);
    const n001 = hash3(ix, iy, iz + 1, seed);
    const n101 = hash3(ix + 1, iy, iz + 1, seed);
    const n011 = hash3(ix, iy + 1, iz + 1, seed);
    const n111 = hash3(ix + 1, iy + 1, iz + 1, seed);

    const nx00 = n000 + (n100 - n000) * ux;
    const nx10 = n010 + (n110 - n010) * ux;
    const nx01 = n001 + (n101 - n001) * ux;
    const nx11 = n011 + (n111 - n011) * ux;
    const nxy0 = nx00 + (nx10 - nx00) * uy;
    const nxy1 = nx01 + (nx11 - nx01) * uy;
    return nxy0 + (nxy1 - nxy0) * uz;
  }

  function fbm3(x, y, z, seed, octaves = 5, lacunarity = 2.04, gain = 0.5) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1.0;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      sum += amp * noise3(x * freq, y * freq, z * freq, seed + i * 97);
      norm += amp;
      amp *= gain;
      freq *= lacunarity;
    }
    return sum / norm;
  }

  function ridged3(x, y, z, seed, octaves = 4) {
    let sum = 0;
    let amp = 0.5;
    let freq = 1.0;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      const n = noise3(x * freq, y * freq, z * freq, seed + i * 131);
      const r = 1.0 - Math.abs(n * 2.0 - 1.0);
      sum += amp * r * r;
      norm += amp;
      amp *= 0.5;
      freq *= 2.1;
    }
    return sum / norm;
  }

  // Spherical unit-vector craters
  function buildCraterList(rng, count, minAng, maxAng, rayChance = 0.08, darkFloorChance = 0.0) {
    const craters = [];
    for (let i = 0; i < count; i++) {
      const z = rng() * 2 - 1;
      const phi = rng() * TAU;
      const rHoriz = Math.sqrt(Math.max(0, 1 - z * z));
      const x = rHoriz * Math.cos(phi);
      const y = z;
      const pz = rHoriz * Math.sin(phi);
      const t = Math.pow(rng(), 2.2);
      const angRadius = minAng + t * (maxAng - minAng);
      craters.push({
        x, y, z: pz,
        r: angRadius,
        invR: 1 / angRadius,
        depth: 0.45 + rng() * 0.55,
        hasRays: rng() < rayChance,
        darkFloor: rng() < darkFloorChance,
        raySeed: rng() * 100
      });
    }
    return craters;
  }

  function evalCraters(sx, sy, sz, craters) {
    let h = 0;
    let rayBoost = 0;
    let darkTint = 0;
    for (let i = 0; i < craters.length; i++) {
      const c = craters[i];
      const dot = sx * c.x + sy * c.y + sz * c.z;
      const maxInfluence = c.hasRays ? c.r * 3.2 : c.r * 1.4;
      if (dot < Math.cos(Math.min(Math.PI, maxInfluence))) continue;
      const ang = Math.acos(clamp(dot, -1, 1));
      const d = ang * c.invR;
      if (d < 1.38) {
        if (d < 0.85) {
          const u = d / 0.85;
          h -= c.depth * (1 - u * u) * 0.55;
          if (c.r > 0.16 && d < 0.22) {
            h += c.depth * (1 - d / 0.22) * 0.22; // central peak
          }
          if (c.darkFloor && d < 0.72) {
            darkTint = Math.max(darkTint, (1 - d / 0.72) * 0.85);
          }
        }
        // Raised rim
        const rim = Math.exp(-Math.pow((d - 0.96) / 0.14, 2));
        h += rim * c.depth * 0.28;
      }
      if (c.hasRays && d >= 0.92 && d < 3.1) {
        const az = Math.atan2(sy - c.y, sx - c.x + (sz - c.z) * 0.7);
        const streak = 0.5 + 0.5 * Math.sin(az * 13 + c.raySeed) * Math.cos(az * 7 - c.raySeed * 0.5);
        const falloff = Math.max(0, 1 - (d - 0.92) / 2.18);
        rayBoost = Math.max(rayBoost, streak * falloff * 0.65);
      }
    }
    return { h, rayBoost, darkTint };
  }

  function makeCanvas(w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    return canvas;
  }

  function mixRgb(c1, c2, t) {
    const k = clamp(t, 0, 1);
    return [
      c1[0] + (c2[0] - c1[0]) * k,
      c1[1] + (c2[1] - c1[1]) * k,
      c1[2] + (c2[2] - c1[2]) * k
    ];
  }

  // Spherical-corrected Sobel tangent-space normal map from height buffer [-1..1]
  function heightToNormalCanvas(heightBuf, w, h, strength) {
    const canvas = makeCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    const out = img.data;

    for (let y = 0; y < h; y++) {
      const v = (y + 0.5) / h;
      const lat = (0.5 - v) * Math.PI;
      const cosLat = Math.max(0.22, Math.cos(lat));
      const yUp = Math.max(0, y - 1);
      const yDn = Math.min(h - 1, y + 1);

      for (let x = 0; x < w; x++) {
        const xL = (x - 1 + w) % w;
        const xR = (x + 1) % w;

        const tl = heightBuf[yUp * w + xL];
        const tc = heightBuf[yUp * w + x];
        const tr = heightBuf[yUp * w + xR];
        const ml = heightBuf[y * w + xL];
        const mr = heightBuf[y * w + xR];
        const bl = heightBuf[yDn * w + xL];
        const bc = heightBuf[yDn * w + x];
        const br = heightBuf[yDn * w + xR];

        const dX = ((tr + 2 * mr + br) - (tl + 2 * ml + bl)) * (strength / cosLat);
        const dY = ((bl + 2 * bc + br) - (tl + 2 * tc + tr)) * strength;

        let nx = -dX;
        let ny = -dY;
        let nz = 1.0;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len; ny /= len; nz /= len;

        const idx = (y * w + x) * 4;
        out[idx] = clamp(Math.round((nx * 0.5 + 0.5) * 255), 0, 255);
        out[idx + 1] = clamp(Math.round((ny * 0.5 + 0.5) * 255), 0, 255);
        out[idx + 2] = clamp(Math.round((nz * 0.5 + 0.5) * 255), 0, 255);
        out[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  // Earth continental Gaussians (latDeg, lonDeg, rxDeg, ryDeg, weight)
  const EARTH_CONTINENT_LOBES = [
    // North America
    [48, -104, 24, 16, 1.05], [38, -96, 18, 12, 0.95], [58, -118, 20, 11, 0.92],
    [62, -148, 12, 7, 0.82], [23, -102, 8, 9, 0.78], [52, -72, 12, 10, 0.85],
    // Greenland
    [72, -42, 15, 9, 0.95],
    // South America
    [-5, -60, 16, 14, 1.05], [-18, -56, 12, 14, 0.95], [-36, -66, 7, 13, 0.86],
    // Africa
    [22, 14, 22, 13, 1.05], [6, 22, 16, 12, 1.0], [-14, 24, 12, 14, 0.95], [-26, 24, 8, 9, 0.82],
    // Europe
    [49, 14, 16, 9, 0.92], [62, 18, 11, 9, 0.82], [41, -4, 6, 5, 0.76],
    // Eurasia / Asia
    [56, 68, 34, 14, 1.08], [62, 114, 30, 12, 1.0], [36, 94, 26, 14, 1.08],
    [26, 78, 10, 11, 0.88], [24, 46, 11, 9, 0.88], [16, 102, 8, 9, 0.82],
    [36, 138, 5, 6, 0.72], [58, 156, 10, 8, 0.78],
    // Maritime SE Asia
    [0, 114, 10, 6, 0.72], [-6, 140, 8, 5, 0.72],
    // Australia & Antarctica
    [-25, 134, 15, 11, 0.98], [-82, 0, 180, 13, 1.15], [-77, 80, 45, 10, 0.95]
  ].map(([lat, lon, rx, ry, w]) => ({
    latRad: (lat * Math.PI) / 180,
    lonRad: (lon * Math.PI) / 180,
    rxRad: (rx * Math.PI) / 180,
    ryRad: (ry * Math.PI) / 180,
    w
  }));

  function evalEarthContinent(lat, lon, sx, sy, sz) {
    let field = 0;
    for (let i = 0; i < EARTH_CONTINENT_LOBES.length; i++) {
      const l = EARTH_CONTINENT_LOBES[i];
      let dLon = lon - l.lonRad;
      if (dLon > Math.PI) dLon -= TAU;
      if (dLon < -Math.PI) dLon += TAU;
      const dLat = lat - l.latRad;
      const d2 = (dLon / l.rxRad) ** 2 + (dLat / l.ryRad) ** 2;
      if (d2 < 3.2) {
        field = Math.max(field, l.w * Math.exp(-d2 * 0.9));
      }
    }
    const coastWarp = fbm3(sx * 3.1, sy * 3.1, sz * 3.1, 101, 5) - 0.5;
    const fineCoast = fbm3(sx * 9.5, sy * 9.5, sz * 9.5, 202, 4) - 0.5;
    return field + coastWarp * 0.44 + fineCoast * 0.16;
  }

  // LRU Canvas Cache so switching bodies stays fast and memory-bounded
  const cacheMap = new Map();
  const MAX_CACHE = 10;

  function cacheGet(key) {
    if (!cacheMap.has(key)) return null;
    const val = cacheMap.get(key);
    cacheMap.delete(key);
    cacheMap.set(key, val);
    return val;
  }

  function cacheSet(key, val) {
    if (cacheMap.has(key)) cacheMap.delete(key);
    cacheMap.set(key, val);
    if (cacheMap.size > MAX_CACHE) {
      const oldestKey = cacheMap.keys().next().value;
      cacheMap.delete(oldestKey);
    }
  }

  function generateRingTexture(planetId, w = 1024) {
    const key = `ring:${planetId}:${w}`;
    const hit = cacheGet(key);
    if (hit) return hit;

    const h = 16;
    const canvas = makeCanvas(w, h);
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    const data = img.data;
    const rng = mulberry32(hashString('ring-' + planetId));

    // Precompute deterministic radial ringlets
    const ringlets = new Float32Array(w);
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      ringlets[x] = 0.85 + 0.15 * Math.sin(u * 290) * Math.cos(u * 137 + rng() * 0.25);
    }

    for (let x = 0; x < w; x++) {
      const u = x / (w - 1); // 0 inner -> 1 outer
      let r = 200, g = 185, b = 155, a = 0;

      if (planetId === 'saturn') {
        // D, C, B, Cassini Division, A, Encke Gap, F ring
        if (u < 0.08) {
          a = 0.06 * smoothstep(0.0, 0.06, u);
          r = 145; g = 135; b = 120;
        } else if (u < 0.23) {
          // C ring (crepe)
          a = 0.22 + 0.09 * Math.sin(u * 220);
          r = 165; g = 152; b = 136;
        } else if (u < 0.58) {
          // B ring (bright dense)
          const sub = 0.78 + 0.22 * Math.sin(u * 340) * Math.cos(u * 95);
          a = 0.72 + 0.25 * sub;
          r = 228; g = 211; b = 178;
        } else if (u < 0.635) {
          // Cassini Division
          a = 0.03;
          r = 90; g = 85; b = 80;
        } else if (u < 0.91) {
          // A ring with Encke Gap around u ~ 0.84
          const encke = Math.abs(u - 0.845) < 0.011 ? 0.06 : 1.0;
          const keeler = Math.abs(u - 0.895) < 0.004 ? 0.12 : 1.0;
          a = (0.56 + 0.16 * Math.sin(u * 260)) * encke * keeler;
          r = 212; g = 198; b = 170;
        } else if (u > 0.945 && u < 0.975) {
          // F ring narrow bright strand
          const f = Math.exp(-Math.pow((u - 0.96) / 0.008, 2));
          a = 0.65 * f;
          r = 235; g = 225; b = 202;
        }
        const wave = ringlets[x];
        r = clamp(Math.round(r * wave), 0, 255);
        g = clamp(Math.round(g * wave), 0, 255);
        b = clamp(Math.round(b * wave), 0, 255);
      } else if (planetId === 'uranus') {
        const bands = [0.12, 0.24, 0.36, 0.52, 0.64, 0.78, 0.92];
        let bandVal = 0;
        for (let i = 0; i < bands.length; i++) {
          const width = i === bands.length - 1 ? 0.022 : 0.01;
          bandVal = Math.max(bandVal, Math.exp(-Math.pow((u - bands[i]) / width, 2)));
        }
        r = 128; g = 165; b = 178;
        a = bandVal * 0.72 + 0.03 * smoothstep(0.05, 0.2, u) * (1 - smoothstep(0.9, 1.0, u));
      } else if (planetId === 'neptune') {
        const galle = Math.exp(-Math.pow((u - 0.10) / 0.04, 2)) * 0.25;
        const leverrier = Math.exp(-Math.pow((u - 0.42) / 0.018, 2)) * 0.55;
        const adams = Math.exp(-Math.pow((u - 0.85) / 0.018, 2)) * 0.75;
        r = 140; g = 175; b = 235;
        a = galle + leverrier + adams;
      } else {
        // Jupiter faint dusty gossamer/main ring
        const main = Math.exp(-Math.pow((u - 0.52) / 0.14, 2)) * 0.65;
        const halo = Math.exp(-Math.pow((u - 0.25) / 0.22, 2)) * 0.3;
        r = 195; g = 168; b = 135;
        a = main + halo;
      }

      const alphaByte = clamp(Math.round(clamp(a, 0, 1) * 255), 0, 255);
      for (let y = 0; y < h; y++) {
        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = alphaByte;
      }
    }

    ctx.putImageData(img, 0, 0);
    cacheSet(key, canvas);
    return canvas;
  }

  function generatePlanetTextures(planetId, opts) {
    const w = (opts && opts.width) || 1024;
    const h = (opts && opts.height) || 512;
    const key = `planet:${planetId}:${w}x${h}`;
    const cached = cacheGet(key);
    if (cached) return cached;

    const seed = hashString('planet-' + planetId);
    const rng = mulberry32(seed);
    const albedoCanvas = makeCanvas(w, h);
    const albedoCtx = albedoCanvas.getContext('2d');
    const albedoImg = albedoCtx.createImageData(w, h);
    const aData = albedoImg.data;

    let cloudCanvas = null, cloudCtx = null, cloudImg = null, cData = null;
    let roughCanvas = null, roughCtx = null, roughImg = null, rData = null;
    let nightCanvas = null, nightCtx = null, nightImg = null, nData = null;

    const hasClouds = ['venus', 'earth', 'mars', 'neptune'].includes(planetId);
    const hasRoughness = ['earth', 'mercury', 'mars'].includes(planetId);
    const hasNight = planetId === 'earth';

    if (hasClouds) {
      cloudCanvas = makeCanvas(w, h);
      cloudCtx = cloudCanvas.getContext('2d');
      cloudImg = cloudCtx.createImageData(w, h);
      cData = cloudImg.data;
    }
    if (hasRoughness) {
      roughCanvas = makeCanvas(w, h);
      roughCtx = roughCanvas.getContext('2d');
      roughImg = roughCtx.createImageData(w, h);
      rData = roughImg.data;
    }
    if (hasNight) {
      nightCanvas = makeCanvas(w, h);
      nightCtx = nightCanvas.getContext('2d');
      nightImg = nightCtx.createImageData(w, h);
      nData = nightImg.data;
    }

    const heightBuf = new Float32Array(w * h);
    const craters = planetId === 'mercury'
      ? buildCraterList(rng, 140, 0.025, 0.19, 0.14, 0.0)
      : planetId === 'mars'
        ? buildCraterList(rng, 70, 0.02, 0.13, 0.02, 0.0)
        : null;

    for (let y = 0; y < h; y++) {
      const v = (y + 0.5) / h;
      const lat = (0.5 - v) * Math.PI; // +pi/2 N -> -pi/2 S
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const absLat = Math.abs(lat) / HALF_PI;

      for (let x = 0; x < w; x++) {
        const u = (x + 0.5) / w;
        const lon = (u - 0.5) * TAU; // -pi .. +pi
        const sx = cosLat * Math.cos(lon);
        const sy = sinLat;
        const sz = cosLat * Math.sin(lon);

        const idx4 = (y * w + x) * 4;
        const idx1 = y * w + x;
        let rgb = [150, 150, 150];
        let elev = 0;

        if (planetId === 'mercury') {
          const base = fbm3(sx * 3.8, sy * 3.8, sz * 3.8, seed + 11, 5);
          const detail = fbm3(sx * 14, sy * 14, sz * 14, seed + 29, 4);
          const cr = evalCraters(sx, sy, sz, craters);
          // Caloris basin around lat +30, lon -170
          const calorisDist = Math.hypot(lat - 0.52, lon + 2.6);
          const caloris = smoothstep(0.42, 0.08, calorisDist) * 0.25;
          elev = base * 0.4 + detail * 0.2 + cr.h * 0.85 - caloris;
          const dark = [86, 82, 78];
          const mid = [138, 132, 126];
          const bright = [205, 198, 188];
          rgb = mixRgb(dark, mid, clamp(base * 1.15 + detail * 0.35 - caloris, 0, 1));
          if (cr.rayBoost > 0.02) rgb = mixRgb(rgb, bright, cr.rayBoost);
          if (rData) {
            rData[idx4] = rData[idx4 + 1] = rData[idx4 + 2] = 235;
            rData[idx4 + 3] = 255;
          }
        } else if (planetId === 'venus') {
          // Basalt surface beneath clouds
          const highland = fbm3(sx * 2.8, sy * 2.8, sz * 2.8, seed + 5, 5);
          const lava = ridged3(sx * 7.5, sy * 7.5, sz * 7.5, seed + 17, 4);
          elev = highland * 0.6 + lava * 0.25;
          rgb = mixRgb([122, 76, 36], [198, 146, 82], clamp(highland * 1.1, 0, 1));
          // Super-rotating creamy sulfuric acid V-chevron cloud layer
          const chevronLon = lon + Math.abs(lat) * 1.35 + (fbm3(sx * 2.5, sy * 2.5, sz * 2.5, seed + 88, 4) - 0.5) * 1.1;
          const cx = cosLat * Math.cos(chevronLon);
          const cz = cosLat * Math.sin(chevronLon);
          const streak = fbm3(cx * 2.4, sy * 5.8, cz * 2.4, seed + 91, 5);
          const band = 0.5 + 0.5 * Math.sin(lat * 9.0 + streak * 3.4);
          const cloudCol = mixRgb([214, 174, 102], [248, 228, 175], clamp(streak * 0.75 + band * 0.35, 0, 1));
          cData[idx4] = Math.round(cloudCol[0]);
          cData[idx4 + 1] = Math.round(cloudCol[1]);
          cData[idx4 + 2] = Math.round(cloudCol[2]);
          cData[idx4 + 3] = 242;
        } else if (planetId === 'earth') {
          const landVal = evalEarthContinent(lat, lon, sx, sy, sz);
          const mtn = ridged3(sx * 7.2, sy * 7.2, sz * 7.2, seed + 44, 4);
          const moisture = fbm3(sx * 4.1 + 3.2, sy * 4.1, sz * 4.1, seed + 77, 4);
          const polarIce = smoothstep(0.76, 0.90, absLat + (moisture - 0.5) * 0.1);
          const isLand = landVal > 0.48;

          if (polarIce > 0.65) {
            rgb = mixRgb([218, 232, 245], [244, 249, 255], polarIce);
            elev = 0.25;
            rData[idx4] = rData[idx4 + 1] = rData[idx4 + 2] = 175;
          } else if (!isLand) {
            const shelf = smoothstep(0.32, 0.48, landVal);
            rgb = mixRgb([8, 29, 72], [22, 112, 168], shelf);
            elev = -0.15;
            rData[idx4] = rData[idx4 + 1] = rData[idx4 + 2] = 48; // specular ocean
          } else {
            const alt = clamp((landVal - 0.48) * 2.2 + mtn * 0.42, 0, 1);
            elev = 0.1 + alt * 0.95;
            const aridity = clamp(1 - Math.abs(absLat - 0.28) * 3.1, 0, 1) * (1 - moisture * 0.7);
            const lush = mixRgb([34, 96, 46], [76, 134, 62], moisture);
            const desert = mixRgb([196, 168, 112], [218, 186, 132], moisture);
            rgb = mixRgb(lush, desert, smoothstep(0.25, 0.65, aridity));
            if (alt > 0.62) {
              rgb = mixRgb(rgb, [138, 128, 118], smoothstep(0.62, 0.85, alt));
            }
            if (alt > 0.86) {
              rgb = mixRgb(rgb, [242, 246, 252], smoothstep(0.86, 0.98, alt));
            }
            rData[idx4] = rData[idx4 + 1] = rData[idx4 + 2] = 228;
          }
          rData[idx4 + 3] = 255;

          // Cloud layer: swirling synoptic weather bands & cyclones
          const swirl = fbm3(sx * 3.4, sy * 3.4, sz * 3.4, seed + 303, 5);
          const cx = cosLat * Math.cos(lon + swirl * 1.4);
          const cz = cosLat * Math.sin(lon + swirl * 1.4);
          const clouds = fbm3(cx * 4.8, sy * 6.5, cz * 4.8, seed + 309, 5);
          const cloudAlpha = smoothstep(0.49, 0.75, clouds);
          cData[idx4] = 248;
          cData[idx4 + 1] = 252;
          cData[idx4 + 2] = 255;
          cData[idx4 + 3] = Math.round(cloudAlpha * 230);

          // Night city lights on habitable coastal & temperate land
          let city = 0;
          if (isLand && polarIce < 0.25 && absLat < 0.72) {
            const coastBonus = smoothstep(0.68, 0.49, landVal);
            const cluster = fbm3(sx * 18, sy * 18, sz * 18, seed + 511, 4);
            const spark = noise3(sx * 46, sy * 46, sz * 46, seed + 523);
            city = smoothstep(0.62, 0.82, cluster + coastBonus * 0.18) * smoothstep(0.55, 0.88, spark);
          }
          nData[idx4] = Math.round(city * 255);
          nData[idx4 + 1] = Math.round(city * 204);
          nData[idx4 + 2] = Math.round(city * 118);
          nData[idx4 + 3] = 255;
        } else if (planetId === 'mars') {
          const macro = fbm3(sx * 2.9, sy * 2.9, sz * 2.9, seed + 13, 5);
          const fine = fbm3(sx * 12, sy * 12, sz * 12, seed + 31, 4);
          const cr = evalCraters(sx, sy, sz, craters);
          // Valles Marineris equatorial canyon (lat ~ -12 deg, lon ~ -60 deg)
          const vmMask = Math.exp(-Math.pow((lat + 0.20) / 0.065, 2)) * smoothstep(0.7, 0.0, Math.abs(lon + 1.05));
          // Olympus Mons & Tharsis volcanoes
          const olympus = Math.exp(-Math.pow(Math.hypot(lat - 0.32, lon + 2.3) / 0.13, 2));
          // Hellas dark basin in south
          const hellas = Math.exp(-Math.pow(Math.hypot(lat + 0.72, lon - 1.2) / 0.28, 2));

          elev = macro * 0.55 + fine * 0.2 + cr.h * 0.55 - vmMask * 0.75 + olympus * 0.85 - hellas * 0.45;
          const rust = [196, 98, 56];
          const ochre = [222, 146, 96];
          const basalt = [104, 62, 48];
          rgb = mixRgb(basalt, rust, smoothstep(0.28, 0.62, macro));
          rgb = mixRgb(rgb, ochre, smoothstep(0.58, 0.82, macro + fine * 0.2));
          if (vmMask > 0.1) rgb = mixRgb(rgb, [88, 42, 32], vmMask * 0.7);
          const cap = smoothstep(0.86, 0.94, absLat + (fine - 0.5) * 0.08);
          if (cap > 0.02) rgb = mixRgb(rgb, [242, 236, 232], cap);

          if (rData) {
            rData[idx4] = rData[idx4 + 1] = rData[idx4 + 2] = 232;
            rData[idx4 + 3] = 255;
          }
          // Tenuous icy cirrus clouds
          const wisp = fbm3(sx * 4.5, sy * 7.5, sz * 4.5, seed + 99, 4);
          cData[idx4] = 248; cData[idx4 + 1] = 235; cData[idx4 + 2] = 225;
          cData[idx4 + 3] = Math.round(smoothstep(0.62, 0.85, wisp) * 95);
        } else if (planetId === 'jupiter') {
          // Multi-band zonal jets + domain-warped Kelvin-Helmholtz eddies + Great Red Spot
          const warp = (fbm3(sx * 4.2, sy * 7.5, sz * 4.2, seed + 19, 4) - 0.5) * 0.14;
          const turb = fbm3(sx * 9.0, sy * 16.0, sz * 9.0, seed + 41, 4);
          const yBand = lat + warp;

          // Zones & belts profile
          const jet = Math.sin(yBand * 13.5) * 0.55 + Math.cos(yBand * 25.0 + turb * 1.4) * 0.3 + Math.sin(yBand * 42.0) * 0.15;
          const polarDark = smoothstep(0.62, 0.92, absLat);

          const cream = [234, 222, 198];
          const ochre = [206, 158, 108];
          const sienna = [164, 96, 58];
          const blueGrey = [96, 114, 134];

          rgb = mixRgb(ochre, cream, smoothstep(-0.35, 0.55, jet));
          rgb = mixRgb(rgb, sienna, smoothstep(-0.85, -0.35, jet) * 0.85);
          // Bluish equatorial festoons near lat ~ +8 deg
          const festoon = Math.exp(-Math.pow((lat - 0.13) / 0.08, 2)) * smoothstep(0.55, 0.82, turb);
          rgb = mixRgb(rgb, [118, 144, 174], festoon * 0.65);

          // Great Red Spot at ~22 deg S, lon ~ 0.35 rad
          let dLonGrs = lon - 0.35;
          if (dLonGrs > Math.PI) dLonGrs -= TAU;
          if (dLonGrs < -Math.PI) dLonGrs += TAU;
          const grsDist = Math.hypot(dLonGrs / 0.24, (lat + 0.38) / 0.125);
          if (grsDist < 1.65) {
            const swirlAng = Math.atan2((lat + 0.38) / 0.125, dLonGrs / 0.24) + (1.65 - grsDist) * 2.4;
            const grsSwirl = 0.5 + 0.5 * Math.sin(swirlAng * 3 + turb * 4);
            const collar = smoothstep(1.55, 1.05, grsDist) * (1 - smoothstep(1.05, 0.82, grsDist));
            const core = smoothstep(1.02, 0.15, grsDist);
            rgb = mixRgb(rgb, [242, 236, 224], collar * 0.75);
            rgb = mixRgb(rgb, mixRgb([192, 74, 46], [224, 114, 72], grsSwirl), core);
          }

          // Juno deep blue-slate polar cyclones
          if (polarDark > 0.01) {
            const cyc = ridged3(sx * 11, sy * 11, sz * 11, seed + 73, 3);
            rgb = mixRgb(rgb, mixRgb(blueGrey, [132, 148, 168], cyc), polarDark * 0.82);
          }
          elev = jet * 0.18 + turb * 0.08;
        } else if (planetId === 'saturn') {
          const turb = fbm3(sx * 7.5, sy * 14.0, sz * 7.5, seed + 23, 4);
          const jet = Math.sin(lat * 16.0 + (turb - 0.5) * 0.45) * 0.65 + Math.cos(lat * 31.0) * 0.35;
          const cream = [238, 224, 184];
          const gold = [212, 186, 134];
          const butter = [184, 154, 106];

          rgb = mixRgb(gold, cream, smoothstep(-0.2, 0.65, jet));
          rgb = mixRgb(rgb, butter, smoothstep(-0.85, -0.2, jet) * 0.7);

          // Genuine 6-sided North Polar Hexagon (~78°N -> lat > 1.25 rad)
          if (lat > 1.18) {
            const hexWave = 0.045 * Math.cos(6.0 * lon + 0.4);
            const rHex = HALF_PI - lat + hexWave;
            const hexBorder = Math.exp(-Math.pow((rHex - 0.22) / 0.032, 2));
            const hexInner = smoothstep(0.24, 0.08, rHex);
            rgb = mixRgb(rgb, [118, 138, 142], hexInner * 0.72);
            rgb = mixRgb(rgb, [76, 98, 112], hexBorder * 0.8);
          } else if (lat < -1.25) {
            rgb = mixRgb(rgb, [146, 152, 142], smoothstep(-1.25, -1.5, lat) * 0.6);
          }
          elev = jet * 0.08;
        } else if (planetId === 'uranus') {
          const haze = fbm3(sx * 4.5, sy * 9.0, sz * 4.5, seed + 37, 3);
          const band = Math.sin(lat * 10.0 + haze * 0.4) * 0.5 + 0.5;
          const polarHood = smoothstep(0.58, 0.94, absLat);
          rgb = mixRgb([122, 210, 224], [164, 232, 238], band * 0.7);
          rgb = mixRgb(rgb, [202, 242, 246], polarHood * 0.48);
          elev = band * 0.04;
        } else if (planetId === 'neptune') {
          const turb = fbm3(sx * 6.5, sy * 12.0, sz * 6.5, seed + 53, 4);
          const band = Math.sin(lat * 12.0 + turb * 0.8) * 0.5 + 0.5;
          rgb = mixRgb([34, 78, 188], [62, 128, 228], band * 0.8);

          // Great Dark Spot at ~20°S
          let dLonGds = lon + 0.6;
          if (dLonGds > Math.PI) dLonGds -= TAU;
          if (dLonGds < -Math.PI) dLonGds += TAU;
          const gdsDist = Math.hypot(dLonGds / 0.22, (lat + 0.35) / 0.12);
          if (gdsDist < 1.25) {
            rgb = mixRgb(rgb, [18, 40, 116], smoothstep(1.2, 0.35, gdsDist) * 0.85);
          }

          // Bright white methane-ice cirrus streaks on separate cloud layer
          const streak = fbm3(sx * 3.0, sy * 22.0, sz * 3.0, seed + 149, 4);
          const cirrus = smoothstep(0.67, 0.84, streak) * (1 - smoothstep(0.75, 0.95, absLat));
          cData[idx4] = 238; cData[idx4 + 1] = 248; cData[idx4 + 2] = 255;
          cData[idx4 + 3] = Math.round(cirrus * 225);
          elev = band * 0.06;
        }

        aData[idx4] = clamp(Math.round(rgb[0]), 0, 255);
        aData[idx4 + 1] = clamp(Math.round(rgb[1]), 0, 255);
        aData[idx4 + 2] = clamp(Math.round(rgb[2]), 0, 255);
        aData[idx4 + 3] = 255;
        heightBuf[idx1] = elev;
      }
    }

    albedoCtx.putImageData(albedoImg, 0, 0);
    if (cloudCtx) cloudCtx.putImageData(cloudImg, 0, 0);
    if (roughCtx) roughCtx.putImageData(roughImg, 0, 0);
    if (nightCtx) nightCtx.putImageData(nightImg, 0, 0);

    const normalStrength = ['mercury', 'mars', 'earth'].includes(planetId) ? 2.4 : 0.6;
    const normalCanvas = heightToNormalCanvas(heightBuf, w, h, normalStrength);

    const res = {
      albedoCanvas,
      normalCanvas,
      roughnessCanvas: roughCanvas,
      cloudCanvas,
      nightCanvas
    };
    cacheSet(key, res);
    return res;
  }

  // Moon texture generator supporting all hero moons + spectral irregular families
  function generateMoonTextures(moonData, opts) {
    const w = (opts && opts.width) || 1024;
    const h = (opts && opts.height) || 512;
    const key = `moon:${moonData.id}:${w}x${h}`;
    const cached = cacheGet(key);
    if (cached) return cached;

    const st = moonData.surfaceType || 'grey_silicate_irregular';
    const seed = hashString('moon-' + moonData.id);
    const rng = mulberry32(seed);

    const albedoCanvas = makeCanvas(w, h);
    const albedoCtx = albedoCanvas.getContext('2d');
    const albedoImg = albedoCtx.createImageData(w, h);
    const aData = albedoImg.data;

    let emissiveCanvas = null, emissiveCtx = null, emissiveImg = null, eData = null;
    if (moonData.emissiveHotspots) {
      emissiveCanvas = makeCanvas(w, h);
      emissiveCtx = emissiveCanvas.getContext('2d');
      emissiveImg = emissiveCtx.createImageData(w, h);
      eData = emissiveImg.data;
    }

    let irCanvas = null, irCtx = null, irImg = null, irData = null;
    if (st === 'titan') {
      irCanvas = makeCanvas(w, h);
      irCtx = irCanvas.getContext('2d');
      irImg = irCtx.createImageData(w, h);
      irData = irImg.data;
    }

    const heightBuf = new Float32Array(w * h);

    // Crater configuration tuned per geological profile
    let craterCount = 85;
    let maxCrAng = 0.16;
    let rayChance = 0.08;
    let darkFloorChance = 0.0;

    if (st === 'europa' || st === 'titan') {
      craterCount = 10;
    } else if (st === 'enceladus') {
      craterCount = 34; maxCrAng = 0.09;
    } else if (st === 'io') {
      craterCount = 28; maxCrAng = 0.11;
    } else if (st === 'callisto' || st === 'rhea' || st === 'mimas' || st === 'umbriel') {
      craterCount = 140; maxCrAng = 0.18; rayChance = st === 'rhea' ? 0.12 : 0.04;
    } else if (st === 'oberon') {
      craterCount = 120; darkFloorChance = 0.25;
    } else if (st === 'hyperion') {
      craterCount = 160; maxCrAng = 0.22;
    }

    const craters = buildCraterList(rng, craterCount, 0.024, maxCrAng, rayChance, darkFloorChance);

    // Great-circle tectonic lineae for Europa
    const lineae = st === 'europa' ? Array.from({ length: 24 }, () => {
      const th = rng() * TAU;
      const ph = Math.acos(rng() * 2 - 1);
      return {
        nx: Math.sin(ph) * Math.cos(th),
        ny: Math.cos(ph),
        nz: Math.sin(ph) * Math.sin(th),
        w: 0.014 + rng() * 0.022
      };
    }) : null;

    // Io volcanic calderas
    const calderas = st === 'io' ? Array.from({ length: 26 }, () => {
      const z = rng() * 2 - 1;
      const phi = rng() * TAU;
      const rh = Math.sqrt(1 - z * z);
      return {
        x: rh * Math.cos(phi),
        y: z,
        z: rh * Math.sin(phi),
        r: 0.04 + rng() * 0.075,
        halo: 0.12 + rng() * 0.14
      };
    }) : null;

    // Lunar near-side maria basins (centered around lon = 0 so they face Earth in tidal lock)
    const mariaLobes = st === 'luna' ? [
      [0.55, -0.28, 0.36],  // Imbrium
      [0.45, 0.30, 0.26],   // Serenitatis
      [0.15, 0.52, 0.27],   // Tranquillitatis
      [0.25, -0.75, 0.45],  // Oceanus Procellarum
      [0.30, 0.98, 0.18],   // Crisium
      [-0.25, 0.22, 0.24]   // Nectaris / Nubium
    ] : null;

    for (let y = 0; y < h; y++) {
      const v = (y + 0.5) / h;
      const lat = (0.5 - v) * Math.PI;
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const absLat = Math.abs(lat) / HALF_PI;

      for (let x = 0; x < w; x++) {
        const u = (x + 0.5) / w;
        const lon = (u - 0.5) * TAU;
        const sx = cosLat * Math.cos(lon);
        const sy = sinLat;
        const sz = cosLat * Math.sin(lon);

        const idx4 = (y * w + x) * 4;
        const idx1 = y * w + x;
        const n1 = fbm3(sx * 3.5, sy * 3.5, sz * 3.5, seed + 11, 5);
        const n2 = fbm3(sx * 11.0, sy * 11.0, sz * 11.0, seed + 29, 4);
        const micro = fbm3(sx * 34.0, sy * 34.0, sz * 34.0, seed + 173, 3) - 0.5;
        const ridge = ridged3(sx * 6.5, sy * 6.5, sz * 6.5, seed + 47, 4);
        const cr = evalCraters(sx, sy, sz, craters);

        let rgb = [150, 150, 150];
        let elev = n1 * 0.35 + n2 * 0.2 + micro * 0.12 + cr.h * 0.82;

        if (st === 'luna') {
          let maria = 0;
          for (let i = 0; i < mariaLobes.length; i++) {
            const [mlat, mlon, mr] = mariaLobes[i];
            const d = Math.hypot(lat - mlat, lon - mlon) + (n1 - 0.5) * 0.22;
            maria = Math.max(maria, smoothstep(mr, mr * 0.35, d));
          }
          const highland = mixRgb([145, 143, 138], [198, 195, 188], n2);
          const mareCol = mixRgb([68, 72, 80], [92, 95, 102], n1);
          rgb = mixRgb(highland, mareCol, maria);
          elev = (1 - maria * 0.7) * (n1 * 0.35 + n2 * 0.2) + cr.h * 0.9;
          if (cr.rayBoost > 0.02) rgb = mixRgb(rgb, [235, 236, 238], cr.rayBoost * 0.85);
        } else if (st === 'phobos' || st === 'deimos') {
          const base = mixRgb([86, 79, 72], [136, 126, 115], n1 * 0.7 + n2 * 0.3);
          rgb = base;
          if (st === 'phobos') {
            // Stickney crater around lat -0.1, lon -0.6 & parallel grooves
            const stick = Math.hypot(lat + 0.08, lon + 0.65);
            const stickBowl = smoothstep(0.45, 0.12, stick);
            const grooves = Math.sin((lat * 28 + lon * 16 + n1 * 2.2)) * 0.5 + 0.5;
            elev -= stickBowl * 0.75 + grooves * 0.12;
            rgb = mixRgb(rgb, [152, 142, 130], smoothstep(0.52, 0.36, stick) * 0.35);
          } else {
            elev *= 0.45; // dusty subdued relief
          }
        } else if (st === 'io') {
          rgb = mixRgb([238, 212, 84], [218, 134, 48], smoothstep(0.35, 0.75, n1));
          rgb = mixRgb(rgb, [248, 245, 224], smoothstep(0.68, 0.88, n2) * 0.7);
          let lavaGlow = 0;
          for (let i = 0; i < calderas.length; i++) {
            const cal = calderas[i];
            const ang = Math.acos(clamp(sx * cal.x + sy * cal.y + sz * cal.z, -1, 1));
            if (ang < cal.halo) {
              const ring = smoothstep(cal.halo, cal.r * 1.1, ang);
              rgb = mixRgb(rgb, [186, 64, 34], ring * 0.65);
            }
            if (ang < cal.r) {
              rgb = mixRgb(rgb, [34, 24, 20], 0.88);
              elev -= 0.4;
              if (ang < cal.r * 0.55 && i % 2 === 0) {
                lavaGlow = Math.max(lavaGlow, (1 - ang / (cal.r * 0.55)));
              }
            }
          }
          if (eData) {
            eData[idx4] = Math.round(lavaGlow * 255);
            eData[idx4 + 1] = Math.round(lavaGlow * 105);
            eData[idx4 + 2] = Math.round(lavaGlow * 18);
            eData[idx4 + 3] = 255;
          }
        } else if (st === 'europa') {
          rgb = mixRgb([214, 208, 194], [240, 238, 232], n1 * 0.7 + n2 * 0.3);
          let crack = 0;
          for (let i = 0; i < lineae.length; i++) {
            const L = lineae[i];
            const dist = Math.abs(sx * L.nx + sy * L.ny + sz * L.nz + (n1 - 0.5) * 0.06);
            if (dist < L.w) {
              crack = Math.max(crack, 1 - dist / L.w);
            }
          }
          const chaos = smoothstep(0.62, 0.82, n1 * 0.6 + ridge * 0.4);
          rgb = mixRgb(rgb, [168, 122, 86], clamp(crack * 0.85 + chaos * 0.45, 0, 1));
          elev = crack * -0.25 + ridge * 0.15;
        } else if (st === 'ganymede') {
          const darkRegio = smoothstep(0.42, 0.64, n1);
          const grooves = 0.5 + 0.5 * Math.sin((sx * 24 + sy * 18 - sz * 20) + n2 * 4);
          const darkTerrain = mixRgb([108, 98, 86], [134, 124, 110], n2);
          const groovedIce = mixRgb([166, 162, 154], [218, 218, 214], grooves * 0.75);
          rgb = mixRgb(groovedIce, darkTerrain, darkRegio);
          if (cr.rayBoost > 0.02) rgb = mixRgb(rgb, [242, 244, 248], cr.rayBoost);
        } else if (st === 'callisto') {
          rgb = mixRgb([76, 68, 60], [122, 110, 96], n1 * 0.6 + n2 * 0.4);
          // Valhalla multi-ring impact around lat +15, lon -56
          const valDist = Math.hypot(lat - 0.25, lon + 0.95);
          if (valDist < 0.75) {
            const rings = Math.pow(0.5 + 0.5 * Math.cos(valDist * 48), 4);
            rgb = mixRgb(rgb, [188, 182, 172], rings * (1 - valDist / 0.75) * 0.55);
          }
          if (cr.h > 0.05 || cr.rayBoost > 0.02) {
            rgb = mixRgb(rgb, [232, 234, 236], clamp(cr.h * 1.4 + cr.rayBoost, 0, 0.9));
          }
        } else if (st === 'amalthea') {
          rgb = mixRgb([138, 52, 34], [192, 84, 52], n1 * 0.65 + n2 * 0.35);
          if (cr.h > 0.08) rgb = mixRgb(rgb, [182, 198, 165], cr.h * 1.1); // greenish-bright crater rims
        } else if (st === 'mimas') {
          rgb = mixRgb([184, 186, 188], [226, 228, 230], n2);
          // Herschel Crater on leading side (lat 0, lon -100 deg -> -1.75 rad)
          const dH = Math.hypot(lat, lon + 1.65);
          if (dH < 0.46) {
            const uH = dH / 0.46;
            elev -= 0.95 * (1 - uH * uH);
            if (dH < 0.1) elev += (1 - dH / 0.1) * 0.42;
            rgb = mixRgb(rgb, [202, 206, 212], 0.4);
          }
        } else if (st === 'enceladus') {
          rgb = mixRgb([232, 240, 248], [250, 253, 255], n2 * 0.6 + 0.4);
          elev = n2 * 0.12 + cr.h * 0.35;
          // Four parallel Tiger Stripes near South Pole (lat < -1.05 rad)
          if (lat < -0.95) {
            const stripeWave = Math.pow(Math.max(0, Math.sin((sx * 16 + sz * 16) + n1 * 2.5)), 6);
            const southMask = smoothstep(-0.95, -1.25, lat);
            rgb = mixRgb(rgb, [112, 184, 236], stripeWave * southMask * 0.92);
            elev -= stripeWave * southMask * 0.35;
          }
        } else if (st === 'tethys' || st === 'dione' || st === 'rhea') {
          rgb = mixRgb([196, 198, 200], [238, 240, 242], n1 * 0.5 + n2 * 0.5);
          // Bright wispy tectonic chasmata fractures
          const chasm = Math.pow(ridge, 3.0);
          rgb = mixRgb(rgb, [248, 250, 254], chasm * 0.65);
          elev += chasm * 0.25;
          if (cr.rayBoost > 0.02) rgb = mixRgb(rgb, [252, 253, 255], cr.rayBoost);
        } else if (st === 'titan') {
          // Visible golden-orange photochemical haze
          const band = 0.5 + 0.5 * Math.sin(lat * 4.5);
          const polarHood = smoothstep(0.68, 0.94, absLat);
          rgb = mixRgb([214, 152, 62], [232, 178, 86], n1 * 0.45 + band * 0.35);
          if (lat > 1.1) rgb = mixRgb(rgb, [142, 114, 78], polarHood * 0.65);
          elev = 0.03;

          // Infrared Kraken/Ligeia Mare surface canvas
          if (irData) {
            const lakeNoise = fbm3(sx * 4.2, sy * 4.2, sz * 4.2, seed + 88, 5);
            const northSeas = smoothstep(0.85, 1.32, lat) * smoothstep(0.45, 0.66, lakeNoise);
            const dune = smoothstep(0.42, 0.62, n2) * (1 - absLat);
            let irCol = mixRgb([156, 118, 76], [204, 166, 114], lakeNoise);
            irCol = mixRgb(irCol, [96, 72, 48], dune * 0.45);
            irCol = mixRgb(irCol, [24, 34, 48], northSeas); // liquid methane seas
            irData[idx4] = Math.round(irCol[0]);
            irData[idx4 + 1] = Math.round(irCol[1]);
            irData[idx4 + 2] = Math.round(irCol[2]);
            irData[idx4 + 3] = 255;
          }
        } else if (st === 'hyperion') {
          rgb = mixRgb([138, 122, 102], [186, 168, 144], n2);
          // Deep dark sponge-pit floors
          const pit = clamp(-cr.h, 0, 1);
          rgb = mixRgb(rgb, [54, 46, 38], pit * 0.9);
          elev = cr.h * 1.45 - 0.15;
        } else if (st === 'iapetus') {
          // Leading hemisphere (lon ~ -pi/2) dark Cassini Regio, trailing (lon ~ +pi/2) snow-white
          const hemi = Math.sin(lon) * cosLat + (n1 - 0.5) * 0.35;
          const brightSide = smoothstep(-0.18, 0.24, hemi);
          const darkRegio = mixRgb([46, 38, 34], [74, 62, 54], n2);
          const snow = mixRgb([214, 218, 224], [244, 246, 250], n2);
          rgb = mixRgb(darkRegio, snow, brightSide);
          // Equatorial mountain ridge
          const eqRidge = Math.exp(-Math.pow(lat / 0.045, 2)) * 0.65;
          elev += eqRidge;
        } else if (st === 'phoebe' || st === 'proteus') {
          rgb = mixRgb([58, 56, 54], [96, 94, 92], n1 * 0.6 + n2 * 0.4);
          if (cr.h > 0.08) rgb = mixRgb(rgb, [164, 168, 174], cr.h * 1.1);
        } else if (st === 'miranda') {
          const chevron = Math.sin(lat * 18 + Math.abs(lon) * 10 + n1 * 3) * 0.5 + 0.5;
          const corona = smoothstep(0.45, 0.7, n1);
          rgb = mixRgb([124, 122, 120], [184, 182, 178], corona * chevron + n2 * 0.3);
          elev += corona * chevron * 0.55;
        } else if (st === 'ariel' || st === 'titania') {
          const canyon = Math.pow(ridge, 3.2);
          const baseCol = st === 'ariel' ? [182, 184, 182] : [148, 138, 130];
          const hiCol = st === 'ariel' ? [228, 232, 234] : [188, 176, 166];
          rgb = mixRgb(baseCol, hiCol, n1 * 0.6 + n2 * 0.4);
          rgb = mixRgb(rgb, [98, 92, 86], canyon * 0.45);
          elev -= canyon * 0.45;
        } else if (st === 'umbriel') {
          rgb = mixRgb([76, 76, 80], [116, 116, 120], n1 * 0.6 + n2 * 0.4);
          // Bright Wunda crater ring
          const wDist = Math.hypot(lat + 0.12, lon - 0.5);
          if (wDist < 0.16 && wDist > 0.06) {
            const ring = Math.exp(-Math.pow((wDist - 0.11) / 0.025, 2));
            rgb = mixRgb(rgb, [238, 242, 248], ring * 0.92);
          }
        } else if (st === 'oberon') {
          rgb = mixRgb([128, 116, 110], [176, 162, 154], n1 * 0.6 + n2 * 0.4);
          if (cr.darkTint > 0.05) rgb = mixRgb(rgb, [54, 48, 46], cr.darkTint);
        } else if (st === 'triton') {
          // Pinkish-cream cantaloupe terrain + nitrogen polar cap + dark geyser streaks
          const cantaloupe = 0.5 + 0.5 * Math.sin(sx * 36 + n1 * 6) * Math.cos(sz * 36 - n2 * 5);
          const southCap = smoothstep(-0.22, -0.58, lat + (n1 - 0.5) * 0.18);
          rgb = mixRgb([196, 166, 152], [228, 206, 192], cantaloupe * 0.6 + n2 * 0.4);
          rgb = mixRgb(rgb, [240, 224, 218], southCap * 0.85);
          // Dark wind-blown geyser streaks in southern hemisphere
          if (lat < -0.15) {
            const streak = smoothstep(0.72, 0.88, fbm3(sx * 14, sy * 6, sz * 14, seed + 61, 3));
            rgb = mixRgb(rgb, [84, 72, 68], streak * southCap * 0.7);
          }
        } else if (st === 'dark_reddish_irregular') {
          rgb = mixRgb([84, 48, 38], [138, 86, 66], clamp(n1 * 0.55 + n2 * 0.35 + micro * 0.35, 0, 1));
          if (cr.h > 0.06) rgb = mixRgb(rgb, [168, 122, 102], cr.h * 0.9);
          if (cr.h < -0.1) rgb = mixRgb(rgb, [54, 30, 24], -cr.h * 0.8);
        } else if (st === 'dark_carbonaceous_irregular') {
          rgb = mixRgb([52, 50, 48], [96, 92, 88], clamp(n1 * 0.55 + n2 * 0.35 + micro * 0.38, 0, 1));
          if (cr.h > 0.06) rgb = mixRgb(rgb, [134, 132, 128], cr.h * 0.95);
          if (cr.h < -0.1) rgb = mixRgb(rgb, [34, 32, 30], -cr.h * 0.85);
        } else if (st === 'icy_regular_small' || st === 'bright_icy_trojan') {
          rgb = mixRgb([190, 198, 208], [242, 246, 252], clamp(n1 * 0.5 + n2 * 0.4 + micro * 0.28, 0, 1));
        } else {
          // grey_silicate_irregular & nereid
          rgb = mixRgb([114, 118, 122], [178, 182, 186], clamp(n1 * 0.55 + n2 * 0.35 + micro * 0.35, 0, 1));
          if (cr.h > 0.06) rgb = mixRgb(rgb, [212, 214, 218], cr.h * 0.85);
        }

        aData[idx4] = clamp(Math.round(rgb[0]), 0, 255);
        aData[idx4 + 1] = clamp(Math.round(rgb[1]), 0, 255);
        aData[idx4 + 2] = clamp(Math.round(rgb[2]), 0, 255);
        aData[idx4 + 3] = 255;
        heightBuf[idx1] = elev;
      }
    }

    albedoCtx.putImageData(albedoImg, 0, 0);
    if (emissiveCtx) emissiveCtx.putImageData(emissiveImg, 0, 0);
    if (irCtx) irCtx.putImageData(irImg, 0, 0);

    const normStrength = st === 'titan' ? 0.35 : st === 'europa' ? 1.5 : 2.8;
    const normalCanvas = heightToNormalCanvas(heightBuf, w, h, normStrength);

    const res = {
      albedoCanvas,
      normalCanvas,
      emissiveCanvas,
      irCanvas
    };
    cacheSet(key, res);
    return res;
  }

  function disposeTextureSet(texList) {
    if (!Array.isArray(texList)) return;
    texList.forEach((t) => {
      if (t && typeof t.dispose === 'function') t.dispose();
    });
  }

  global.SPACE_SURFACES = {
    generatePlanetTextures,
    generateMoonTextures,
    generateRingTexture,
    disposeTextureSet,
    hashString,
    mulberry32,
    fbm3
  };
})(window);
