/* ============================================================================
   REALITY LOOPS — SHARED VIEWPORT ZOOM GUARD & LABEL SCALE HELPER
   1. Prevents macOS trackpad pinch-zoom (wheel+ctrlKey & Safari gesture*) from
      zooming the browser's visual viewport, hiding fixed HUD controls, or
      blowing up floating HTML labels.
   2. Routes trackpad pinch gestures smoothly into Three.js 3D camera dolly.
   3. Keeps fixed HUD controls anchored inside window.visualViewport even if
      the browser/OS viewport scale ever changes.
   4. Provides constant-screen-size 3D orb scaling and zoom-safe badge scaling
      so labels never grow or cover fine 3D details when zooming in.
   ============================================================================ */

window.REALITY_VIEWPORT = (() => {
  let activeCamera = null;
  let activeControls = null;
  let activeCanvas = null;
  let lastGestureScale = 1.0;
  let initialized = false;

  // Enforce overscroll & touch-action rules so browser never hijacks pinch
  function injectGuardStyles() {
    if (document.getElementById('reality-viewport-guard-css')) return;
    const style = document.createElement('style');
    style.id = 'reality-viewport-guard-css';
    style.textContent = `
      html, body {
        overscroll-behavior: none;
      }
      #canvas-container, #canvas-container canvas {
        touch-action: none;
      }
      #markers-layer {
        touch-action: none;
      }
      .node-badge, .marker-badge, .planet-label, .moon-label {
        will-change: transform;
      }
    `;
    document.head.appendChild(style);
  }

  // Smoothly dolly Three.js camera toward/away from OrbitControls target
  function dollyCamera(scaleFactor) {
    if (!activeCamera || !activeControls) return;
    const target = activeControls.target;
    const offset = activeCamera.position.clone().sub(target);
    const curDist = offset.length();
    if (curDist < 1e-5) return;

    const minD = typeof activeControls.minDistance === 'number' ? activeControls.minDistance : 0.2;
    const maxD = typeof activeControls.maxDistance === 'number' ? activeControls.maxDistance : 500;
    const nextDist = Math.max(minD, Math.min(maxD, curDist * scaleFactor));
    offset.setLength(nextDist);
    activeCamera.position.copy(target).add(offset);
    activeControls.update();
  }

  function isInsideScrollablePanel(el) {
    if (!el || !el.closest) return false;
    return Boolean(el.closest('.sidebar-body, .info-body, .roster-list'));
  }

  // Keep fixed HUD controls visible even if browser/OS visualViewport ever zooms
  function syncVisualViewportGuard() {
    const vv = window.visualViewport;
    if (!vv) return;
    const scale = vv.scale || 1;
    const root = document.documentElement;
    root.style.setProperty('--vv-scale', String(scale));
    root.style.setProperty('--vv-inv-scale', String(1 / scale));

    // If visualViewport is at normal 1.0 scale, clear any emergency offsets
    const hudNodes = document.querySelectorAll(
      '.hud-top, .controls-dock, .hud-bottom, .hud-bottom-left, .hint-pill, .sidebar, .info-panel, .moon-drawer'
    );
    if (Math.abs(scale - 1) < 0.015 && Math.abs(vv.offsetLeft) < 1 && Math.abs(vv.offsetTop) < 1) {
      hudNodes.forEach((el) => {
        if (el.dataset.vvGuarded) {
          el.style.removeProperty('translate');
          el.style.removeProperty('zoom');
          delete el.dataset.vvGuarded;
        }
      });
      return;
    }

    // Emergency fallback if OS/browser visual viewport was zoomed externally:
    // keep HUD shifted into the live visual viewport so controls NEVER vanish!
    hudNodes.forEach((el) => {
      el.dataset.vvGuarded = '1';
      el.style.translate = `${Math.round(vv.offsetLeft)}px ${Math.round(vv.offsetTop)}px`;
    });
  }

  function attachGlobalListeners() {
    if (initialized) return;
    initialized = true;
    injectGuardStyles();

    // 1. Capture-phase wheel guard: blocks Chrome/Firefox/Edge trackpad pinch-zoom (ctrlKey === true)
    window.addEventListener(
      'wheel',
      (e) => {
        // Trackpad pinch on macOS/Windows sends wheel with ctrlKey=true
        if (e.ctrlKey) {
          e.preventDefault();
          // If cursor isn't directly on the WebGL canvas (e.g. hovering a badge or HUD),
          // still route the pinch smoothly to the 3D camera!
          if (!activeCanvas || e.target !== activeCanvas) {
            if (!isInsideScrollablePanel(e.target)) {
              const factor = Math.pow(1.008, Math.max(-80, Math.min(80, e.deltaY)));
              dollyCamera(factor);
            }
          }
          return;
        }

        // Also route regular scroll-wheel over floating badges into 3D camera zoom
        // so scrolling while cursor touches a label never dead-ends or scrolls body
        if (e.target && e.target.closest && e.target.closest('.node-badge, .marker-badge, .planet-label, .moon-label')) {
          e.preventDefault();
          const normDelta = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
          const factor = Math.pow(1.0016, Math.max(-240, Math.min(240, normDelta)));
          dollyCamera(factor);
        }
      },
      { passive: false, capture: true }
    );

    // 2. Safari macOS/iOS trackpad pinch gestures (gesturestart/change/end)
    window.addEventListener(
      'gesturestart',
      (e) => {
        e.preventDefault();
        lastGestureScale = typeof e.scale === 'number' && e.scale > 0 ? e.scale : 1.0;
      },
      { passive: false, capture: true }
    );

    window.addEventListener(
      'gesturechange',
      (e) => {
        e.preventDefault();
        const cur = typeof e.scale === 'number' && e.scale > 0 ? e.scale : 1.0;
        if (lastGestureScale > 0) {
          const ratio = lastGestureScale / cur; // pinching out (scale > 1) zooms IN (smaller dist)
          if (Number.isFinite(ratio) && ratio > 0.5 && ratio < 2.0) {
            dollyCamera(ratio);
          }
        }
        lastGestureScale = cur;
      },
      { passive: false, capture: true }
    );

    window.addEventListener(
      'gestureend',
      (e) => {
        e.preventDefault();
        lastGestureScale = 1.0;
      },
      { passive: false, capture: true }
    );

    // 3. Prevent multi-touch page zoom on touchscreens outside canvas
    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.touches && e.touches.length >= 2 && (!activeCanvas || e.target !== activeCanvas)) {
          e.preventDefault();
        }
      },
      { passive: false, capture: true }
    );

    // 4. Visual viewport listener (keeps HUD visible even under external browser zoom)
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncVisualViewportGuard);
      window.visualViewport.addEventListener('scroll', syncVisualViewportGuard);
      syncVisualViewportGuard();
    }
  }

  /**
   * Bind the active Three.js camera, OrbitControls, and canvas element.
   */
  function attach(camera, controls, canvasEl) {
    activeCamera = camera;
    activeControls = controls;
    activeCanvas = canvasEl;
    attachGlobalListeners();
  }

  /**
   * Returns a clean CSS scale factor for floating 2D HTML badges so that:
   * - Text NEVER grows larger when zooming in (neither 3D dolly nor browser visualViewport zoom).
   * - When zoomed in very close to inspect fine anatomy, non-active badges shrink subtly
   *   so they stay out of the way of the 3D details.
   */
  function getBadgeMetrics(cameraDist, refDist, isActive) {
    const vvScale = (window.visualViewport && window.visualViewport.scale) || 1;
    const invVV = 1 / Math.max(0.5, vvScale);
    const ratio = cameraDist / Math.max(0.05, refDist);

    // Never enlarge beyond 1.0x when zooming in; gently compact when very close!
    let zoomFactor = 1.0;
    if (ratio < 0.72) {
      zoomFactor = isActive
        ? Math.max(0.84, 0.84 + (ratio / 0.72) * 0.16)
        : Math.max(0.68, 0.68 + (ratio / 0.72) * 0.32);
    }

    // Smoothly dim distant/crowding non-active badges when zoomed right into fine detail
    let opacity = 1.0;
    if (!isActive && ratio < 0.45) {
      opacity = Math.max(0.28, (ratio / 0.45) * 0.85);
    }

    return {
      scale: zoomFactor * invVV,
      opacity
    };
  }

  /**
   * Returns world-space scale for 3D indicator orbs & rings so they keep a
   * sleek, consistent screen-space size and shrink cleanly as you zoom in
   * instead of bloating over anatomical/mechanical details!
   */
  function getOrbWorldScale(cameraDist, refDist, minScale = 0.24, maxScale = 1.15) {
    const ratio = cameraDist / Math.max(0.05, refDist);
    return Math.max(minScale, Math.min(maxScale, ratio));
  }

  return {
    attach,
    getBadgeMetrics,
    getOrbWorldScale
  };
})();
