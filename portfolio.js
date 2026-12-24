/* ═══════════════════════════════════════════════════════════════════════
   ARYAN PATEL — iOS 26 FLUID GLASS & RUBBER PHYSICS ENGINE
   Coupled 2D Squash-and-Stretch Springs · Liquid Droplet Pill Thumbs ·
   Velocity-Handoff Sheets & Modals · Dynamic Island Toast ·
   1:1 Swipe Flick 3D Coverflow · Zero Background Clutter · Zero Cursor Sheen
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ─── MINIMALIST SVG ICONS ───
  function icon(name, size = 16) {
    const paths = {
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      arrowUpRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
      award: '<circle cx="12" cy="8" r="5.5"/><path d="M8.5 13L7 21l5-3 5 3-1.5-8"/>',
      play: '<polygon points="6 4 20 12 6 20 6 4"/>',
      rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2"/><path d="m12 15-3-3a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/>',
      cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
      gradCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
      globe: '<circle cx="12" cy="12" r="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><path d="M12 2.5a14 14 0 0 1 3.5 9.5 14 14 0 0 1-3.5 9.5 14 14 0 0 1-3.5-9.5 14 14 0 0 1 3.5-9.5z"/>',
      sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>',
      activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
      zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
      zoom: '<circle cx="11" cy="11" r="7.5"/><line x1="20" y1="20" x2="16.4" y2="16.4"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>'
    };
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrowRight}</svg>`;
  }

  function haptic(ms = 6) {
    if (!prefersReduced && navigator.vibrate) {
      try { navigator.vibrate(ms); } catch {}
    }
  }

  // ─── DYNAMIC ISLAND TOAST (SPRING POP + SWIPE-DOWN DISMISS) ───
  const toastEl = $("#toast");
  let toastTimer = null;
  let toastOpen = false;
  let toastY = 0;

  function setToastVisual(y, sc) {
    if (!toastEl) return;
    toastEl.style.transform = `translate3d(-50%, ${y.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
  }

  function hideToast(velY = 0) {
    if (!toastEl || !toastOpen) return;
    toastOpen = false;
    clearTimeout(toastTimer);
    toastEl.classList.remove("show");
    if (prefersReduced) { setToastVisual(28, 0.9); return; }
    springAnimate(toastEl, {
      from: toastY,
      to: 44,
      velocity: velY,
      response: 0.28,
      damping: 0.85,
      onUpdate: (y) => {
        toastY = y;
        setToastVisual(y, Math.max(0.86, 1 - Math.abs(y) * 0.0025));
      }
    });
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastOpen = true;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    haptic(8);
    if (prefersReduced) {
      toastY = 0;
      setToastVisual(0, 1);
    } else {
      springAnimate(toastEl, {
        from: 34,
        to: 0,
        velocity: -120,
        response: 0.36,
        damping: 0.62,
        onUpdate: (y) => {
          toastY = y;
          const sc = 1 + Math.max(-0.1, Math.min(0.06, -y * 0.0032));
          setToastVisual(y, sc);
        },
        onDone: () => { toastY = 0; setToastVisual(0, 1); }
      });
    }
    toastTimer = setTimeout(() => hideToast(0), 2300);
  }

  if (toastEl) {
    let tDrag = false, tId = null, tStartY = 0, tHist = [];
    toastEl.addEventListener("pointerdown", (e) => {
      if (!toastOpen) return;
      tDrag = true; tId = e.pointerId; tStartY = e.clientY - toastY;
      tHist = [{ y: e.clientY, t: performance.now() }];
      clearTimeout(toastTimer);
      const prev = activeSprings.get(toastEl);
      if (prev) cancelAnimationFrame(prev);
      toastEl.classList.add("is-springing");
      try { toastEl.setPointerCapture(tId); } catch {}
    });
    toastEl.addEventListener("pointermove", (e) => {
      if (!tDrag || e.pointerId !== tId) return;
      const raw = e.clientY - tStartY;
      toastY = raw < 0 ? -rubberband(-raw, 36, 0.38) : raw;
      setToastVisual(toastY, Math.max(0.88, 1 - Math.abs(toastY) * 0.0022));
      tHist.push({ y: e.clientY, t: performance.now() });
      while (tHist.length > 5) tHist.shift();
    });
    function endToastDrag(e) {
      if (!tDrag || (e.pointerId !== undefined && e.pointerId !== tId)) return;
      tDrag = false;
      toastEl.classList.remove("is-springing");
      let vel = 0;
      if (tHist.length >= 2) {
        const a = tHist[0], b = tHist[tHist.length - 1];
        const dt = (b.t - a.t) / 1000;
        if (dt > 0.008) vel = (b.y - a.y) / dt;
      }
      if (toastY > 24 || vel > 280) hideToast(vel);
      else {
        springAnimate(toastEl, {
          from: toastY, to: 0, velocity: vel, response: 0.34, damping: 0.62,
          onUpdate: (y) => { toastY = y; setToastVisual(y, 1); }
        });
        toastTimer = setTimeout(() => hideToast(0), 1800);
      }
    }
    toastEl.addEventListener("pointerup", endToastDrag);
    toastEl.addEventListener("pointercancel", endToastDrag);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const val = btn.getAttribute("data-copy");
    if (val && navigator.clipboard) {
      navigator.clipboard.writeText(val).then(() => showToast(`Copied ${val}`));
    }
  });

  // ─── TRUE DAMPED HARMONIC SPRING ENGINE (iOS FLUID INTERFACES) ───
  // Velocity-aware spring solver for rubber cards, liquid thumbs, sheets & Coverflow
  const activeSprings = new WeakMap();
  const rubberState = new WeakMap();

  function springAnimate(el, { from = 0, to = 1, velocity = 0, response = 0.36, damping = 0.72, onUpdate, onDone }) {
    const prev = activeSprings.get(el);
    if (prev) cancelAnimationFrame(prev);
    if (!el || prefersReduced) {
      onUpdate(to);
      onDone?.();
      return;
    }
    el.classList.add("is-springing");
    const omega = (2 * Math.PI) / response;
    const k = omega * omega;
    const c = 2 * damping * omega;
    let x = from;
    let v = typeof velocity === "number" && Number.isFinite(velocity) ? velocity : 0;
    let last = performance.now();

    function frame(now) {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      v += (k * (to - x) - c * v) * dt;
      x += v * dt;
      onUpdate(x);
      if (Math.abs(to - x) < 0.0015 && Math.abs(v) < 0.005) {
        onUpdate(to);
        activeSprings.delete(el);
        el.classList.remove("is-springing");
        onDone?.();
        return;
      }
      activeSprings.set(el, requestAnimationFrame(frame));
    }
    activeSprings.set(el, requestAnimationFrame(frame));
  }

  function rubberband(offset, dim, c = 0.55) {
    return (offset * dim * c) / (dim + c * Math.abs(offset));
  }

  function popElement(el, startScale = 1.07, response = 0.3, damping = 0.54) {
    if (!el || prefersReduced) return;
    springAnimate(el, {
      from: startScale,
      to: 1,
      velocity: 0,
      response,
      damping,
      onUpdate: (s) => { el.style.transform = `scale(${s.toFixed(4)})`; },
      onDone: () => { el.style.transform = ""; }
    });
  }

  function pulseArrow(btn, dir) {
    if (!btn || prefersReduced) return;
    springAnimate(btn, {
      from: 1,
      to: 0,
      velocity: -2.4,
      response: 0.32,
      damping: 0.56,
      onUpdate: (t) => {
        const tx = dir * 6 * t;
        const sx = 1 - 0.08 * t;
        const sy = 1 + 0.06 * t;
        btn.style.transform = `translate3d(${tx.toFixed(2)}px, -50%, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      },
      onDone: () => { btn.style.transform = ""; }
    });
  }

  // ─── COUPLED 2D RUBBER SQUASH-STRETCH + ELASTIC DRAG/RELEASE ENGINE ───
  function getRubberState(el) {
    let st = rubberState.get(el);
    if (!st) {
      st = { tx: 0, ty: 0, sx: 1, sy: 1, rot: 0, vx: 0, vy: 0, vsx: 0, vsy: 0, vrot: 0, raf: null };
      rubberState.set(el, st);
    }
    return st;
  }

  function applyRubberTransform(el, st) {
    el.style.transform = `translate3d(${st.tx.toFixed(2)}px, ${st.ty.toFixed(2)}px, 0) rotate(${st.rot.toFixed(2)}deg) scale(${st.sx.toFixed(4)}, ${st.sy.toFixed(4)})`;
  }

  function settleRubber(el, isCard, kickVx = 0, kickVy = 0, isDrop = false) {
    if (!el || prefersReduced) {
      if (el) { el.style.transform = ""; el.classList.remove("is-springing"); }
      return;
    }
    const st = getRubberState(el);
    if (st.raf) cancelAnimationFrame(st.raf);
    el.classList.add("is-springing");

    // Continuous velocity handoff + asymmetric volume-preserving jello rebound
    st.vx = kickVx;
    st.vy = kickVy;
    st.vsx = isDrop ? -0.9 : (isCard ? 1.85 : 3.4);
    st.vsy = isDrop ? -0.9 : (isCard ? 1.25 : 2.55);
    st.vrot = Math.max(-18, Math.min(18, kickVx * 0.04));

    const omegaPos = (2 * Math.PI) / (isCard ? 0.44 : 0.34);
    const omegaS = (2 * Math.PI) / (isCard ? 0.40 : 0.32);
    const omegaSy = (2 * Math.PI) / (isCard ? 0.46 : 0.37); // Slight lag for real jello wobble
    const kPos = omegaPos * omegaPos, cPos = 2 * 0.50 * omegaPos;
    const kSx = omegaS * omegaS, cSx = 2 * (isCard ? 0.46 : 0.44) * omegaS;
    const kSy = omegaSy * omegaSy, cSy = 2 * (isCard ? 0.50 : 0.48) * omegaSy;

    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      st.vx += (kPos * (0 - st.tx) - cPos * st.vx) * dt;
      st.vy += (kPos * (0 - st.ty) - cPos * st.vy) * dt;
      st.vrot += (kPos * (0 - st.rot) - cPos * st.vrot) * dt;
      st.vsx += (kSx * (1 - st.sx) - cSx * st.vsx) * dt;
      st.vsy += (kSy * (1 - st.sy) - cSy * st.vsy) * dt;

      st.tx += st.vx * dt;
      st.ty += st.vy * dt;
      st.rot += st.vrot * dt;
      st.sx += st.vsx * dt;
      st.sy += st.vsy * dt;

      applyRubberTransform(el, st);

      const settled =
        Math.abs(st.tx) < 0.08 && Math.abs(st.ty) < 0.08 && Math.abs(st.rot) < 0.04 &&
        Math.abs(1 - st.sx) < 0.002 && Math.abs(1 - st.sy) < 0.002 &&
        Math.abs(st.vx) < 1 && Math.abs(st.vy) < 1 &&
        Math.abs(st.vsx) < 0.015 && Math.abs(st.vsy) < 0.015;

      if (settled) {
        st.tx = 0; st.ty = 0; st.rot = 0; st.sx = 1; st.sy = 1;
        st.vx = 0; st.vy = 0; st.vrot = 0; st.vsx = 0; st.vsy = 0;
        st.raf = null;
        el.style.transform = "";
        el.classList.remove("is-springing");
        return;
      }
      st.raf = requestAnimationFrame(tick);
    }
    st.raf = requestAnimationFrame(tick);
  }

  const CARD_RUBBER_SEL = ".hero-main-card, .widget-profile, .kpi-widget, .signal-strip, .edu-card, .podium-card, .ribbon-card, .exp-card, .story-stat-block, .system-card, .repo-card";
  const WATER_HOST_SEL = ".btn, .pill-btn, .flow-step, .signal-item, .nav-wordmark, .dock-tab, .work-tile, .ring-card, .hero-main-card, .widget-profile, .kpi-widget, .system-card, .podium-card, .ribbon-card, .exp-card, .edu-card, .story-stat-block";

  function spawnWaterRipple(el, clientX, clientY) {
    if (!el || prefersReduced || !el.matches(WATER_HOST_SEL)) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    el.classList.add("water-host");
    const old = el.querySelector(".water-ripple");
    if (old) old.remove();
    const rip = document.createElement("span");
    rip.className = "water-ripple";
    const size = Math.min(260, Math.max(rect.width, rect.height) * 0.85);
    rip.style.width = `${size.toFixed(0)}px`;
    rip.style.height = `${size.toFixed(0)}px`;
    rip.style.left = `${(clientX - rect.left).toFixed(1)}px`;
    rip.style.top = `${(clientY - rect.top).toFixed(1)}px`;
    el.appendChild(rip);
    rip.addEventListener("animationend", () => rip.remove(), { once: true });
  }

  let pressedEl = null;
  let pressedIsCard = false;
  let pressStartX = 0;
  let pressStartY = 0;
  let pressDragDist = 0;
  let pressHist = [];
  let suppressClickEl = null;

  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".rubber");
    if (!target || target.closest("#cf-stage") || target.closest("#kpi-grid")) return;
    const isCard = target.matches(CARD_RUBBER_SEL);
    // Avoid double-squishing a parent card when pressing an inner interactive control
    if (isCard) {
      const inner = e.target.closest("a, button, input, iframe, .segmented");
      if (inner && inner !== target && target.contains(inner)) return;
    }
    spawnWaterRipple(target, e.clientX, e.clientY);

    pressedEl = target;
    pressedIsCard = isCard;
    pressStartX = e.clientX;
    pressStartY = e.clientY;
    pressDragDist = 0;
    pressHist = [{ x: e.clientX, y: e.clientY, t: performance.now() }];

    const st = getRubberState(target);
    if (st.raf) { cancelAnimationFrame(st.raf); st.raf = null; }
    if (!prefersReduced) {
      target.classList.add("is-springing");
      // Immediate volume-preserving press cushion on pointer-down (zero latency)
      st.sx = isCard ? 0.974 : 1.055;
      st.sy = isCard ? 0.952 : 0.895;
      st.tx = 0; st.ty = 0; st.rot = 0;
      applyRubberTransform(target, st);
    }
  }, { passive: true });

  document.addEventListener("pointermove", (e) => {
    if (!pressedEl || !pressedIsCard || prefersReduced || e.pointerType === "touch") return;
    const dx = e.clientX - pressStartX;
    const dy = e.clientY - pressStartY;
    pressDragDist = Math.hypot(dx, dy);
    const st = getRubberState(pressedEl);
    st.tx = Math.sign(dx) * rubberband(Math.abs(dx), 42, 0.52);
    st.ty = Math.sign(dy) * rubberband(Math.abs(dy), 30, 0.52);
    // Directional rubber stretch along the pull axis + delicate tilt
    st.sx = 0.986 + Math.min(0.06, Math.abs(st.tx) * 0.0028) - Math.min(0.03, Math.abs(st.ty) * 0.0016);
    st.sy = 0.968 + Math.min(0.06, Math.abs(st.ty) * 0.0028) - Math.min(0.03, Math.abs(st.tx) * 0.0016);
    st.rot = Math.max(-3.6, Math.min(3.6, st.tx * 0.14));
    applyRubberTransform(pressedEl, st);

    const now = performance.now();
    pressHist.push({ x: e.clientX, y: e.clientY, t: now });
    while (pressHist.length > 6 || (pressHist.length > 2 && now - pressHist[0].t > 120)) pressHist.shift();
  }, { passive: true });

  function finishPress(isCancel = false) {
    if (!pressedEl) return;
    const el = pressedEl;
    const card = pressedIsCard;
    let vx = 0, vy = 0;
    if (!isCancel && pressHist.length >= 2) {
      const a = pressHist[0], b = pressHist[pressHist.length - 1];
      const dt = (b.t - a.t) / 1000;
      if (dt > 0.008) {
        vx = Math.max(-680, Math.min(680, ((b.x - a.x) / dt) * 0.48));
        vy = Math.max(-680, Math.min(680, ((b.y - a.y) / dt) * 0.48));
      }
    }
    if (!isCancel && pressDragDist > 16 && (el.tagName === "A" || el.tagName === "BUTTON")) {
      suppressClickEl = el;
      setTimeout(() => { if (suppressClickEl === el) suppressClickEl = null; }, 120);
    }
    pressedEl = null;
    pressDragDist = 0;
    pressHist = [];
    settleRubber(el, card, vx, vy);
  }
  document.addEventListener("pointerup", () => finishPress(false), { passive: true });
  document.addEventListener("pointercancel", () => finishPress(true), { passive: true });
  document.addEventListener("click", (e) => {
    if (suppressClickEl && (e.target === suppressClickEl || suppressClickEl.contains(e.target))) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickEl = null;
    }
  }, true);

  // ─── #3 · iOS HOME-SCREEN REORDERABLE KPI TILES (FLIP + SPRING PHYSICS) ───
  const kpiGrid = $("#kpi-grid");
  const KPI_STORAGE_KEY = "aryan-kpi-order";

  // Release entrance animation fill so JS inline transforms have full control on hero cards
  $$(".hero-in").forEach((el) => {
    el.addEventListener("animationend", () => {
      el.style.opacity = "1";
      el.classList.remove("hero-in");
    }, { once: true });
  });

  if (kpiGrid) {
    // Restore persisted tile order cleanly
    try {
      const saved = JSON.parse(localStorage.getItem(KPI_STORAGE_KEY) || "null");
      if (Array.isArray(saved)) {
        saved.forEach((id) => {
          const tile = kpiGrid.querySelector(`[data-kpi-id="${id}"]`);
          if (tile) kpiGrid.appendChild(tile);
        });
      }
    } catch {}

    let activeTile = null;
    let pId = null;
    let pType = "mouse";
    let startX = 0, startY = 0;
    let curX = 0, curY = 0;
    let grabOffX = 0, grabOffY = 0;
    let slotRel = [];
    let activeSlotIdx = 0;
    let lastTx = 0, lastTy = 0;
    let reordering = false;
    let holdTimer = null;
    let hist = [];
    let suppressNextClick = null;

    function getTiles() { return $$(".kpi-widget", kpiGrid); }

    function enterReorder(tile, cx, cy) {
      if (reordering || !tile) return;
      reordering = true;
      haptic(10);
      const tiles = getTiles();
      const gRect = kpiGrid.getBoundingClientRect();
      // Snapshot clean untransformed slot coordinates relative to kpiGrid
      tiles.forEach((t) => {
        t.style.opacity = "1";
        t.classList.remove("hero-in");
        const prev = activeSprings.get(t);
        if (prev) cancelAnimationFrame(prev);
        const st = getRubberState(t);
        if (st.raf) { cancelAnimationFrame(st.raf); st.raf = null; }
        t.style.transform = "";
      });
      slotRel = tiles.map((t) => {
        const r = t.getBoundingClientRect();
        return { x: r.left - gRect.left, y: r.top - gRect.top, w: r.width, h: r.height };
      });
      activeSlotIdx = tiles.indexOf(tile);
      const own = slotRel[activeSlotIdx];
      grabOffX = cx - (gRect.left + own.x);
      grabOffY = cy - (gRect.top + own.y);
      startX = cx; startY = cy; curX = cx; curY = cy;
      kpiGrid.classList.add("is-reordering");
      tile.classList.add("is-dragging");
      try { tile.setPointerCapture(pId); } catch {}
      updateDraggedPos();
    }

    function updateDraggedPos() {
      if (!activeTile || !slotRel[activeSlotIdx]) return;
      const gRect = kpiGrid.getBoundingClientRect();
      const slot = slotRel[activeSlotIdx];
      lastTx = (curX - grabOffX) - (gRect.left + slot.x);
      lastTy = (curY - grabOffY) - (gRect.top + slot.y);
      const rot = Math.max(-4.5, Math.min(4.5, lastTx * 0.04));
      activeTile.style.transform = `translate3d(${lastTx.toFixed(1)}px, ${lastTy.toFixed(1)}px, 0) scale(1.06) rotate(${rot.toFixed(2)}deg)`;
    }

    function flipSwapTo(targetIdx) {
      const tiles = getTiles();
      const curIdx = tiles.indexOf(activeTile);
      if (curIdx === -1 || targetIdx === curIdx || targetIdx < 0 || targetIdx >= tiles.length) return;

      // Record BEFORE visual positions relative to grid (siblings only)
      const gRect = kpiGrid.getBoundingClientRect();
      const firstPos = new Map(tiles.map((t) => {
        const r = t.getBoundingClientRect();
        return [t, { x: r.left - gRect.left, y: r.top - gRect.top }];
      }));

      // Reorder DOM node
      const refNode = tiles[targetIdx];
      if (targetIdx > curIdx) kpiGrid.insertBefore(activeTile, refNode.nextSibling);
      else kpiGrid.insertBefore(activeTile, refNode);
      activeSlotIdx = targetIdx;

      // FLIP spring animate every shifted sibling into its new slot
      getTiles().forEach((t, idx) => {
        if (t === activeTile) return;
        const first = firstPos.get(t);
        const target = slotRel[idx];
        const dx = first.x - target.x;
        const dy = first.y - target.y;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        springAnimate(t, {
          from: 1, to: 0, velocity: 0, response: 0.34, damping: 0.72,
          onUpdate: (p) => {
            t.style.transform = `translate3d(${(dx * p).toFixed(1)}px, ${(dy * p).toFixed(1)}px, 0)`;
          },
          onDone: () => { t.style.transform = ""; }
        });
      });
      // Immediately keep dragged tile glued 1:1 to pointer after DOM slot shift
      updateDraggedPos();
      haptic(6);
    }

    kpiGrid.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      const tile = e.target.closest(".kpi-widget");
      if (!tile) return;
      activeTile = tile;
      pId = e.pointerId;
      pType = e.pointerType || "mouse";
      startX = e.clientX; startY = e.clientY;
      curX = e.clientX; curY = e.clientY;
      lastTx = 0; lastTy = 0;
      reordering = false;
      hist = [{ x: e.clientX, y: e.clientY, t: performance.now() }];

      if (!prefersReduced) {
        tile.style.opacity = "1";
        tile.classList.remove("hero-in");
        const st = getRubberState(tile);
        if (st.raf) { cancelAnimationFrame(st.raf); st.raf = null; }
        tile.classList.add("is-springing");
        st.sx = 0.968; st.sy = 0.946; st.tx = 0; st.ty = 0; st.rot = 0;
        applyRubberTransform(tile, st);
      }

      clearTimeout(holdTimer);
      if (pType === "touch") {
        // iOS Home Screen press-and-hold (220ms) so normal vertical page scroll stays untouched
        holdTimer = setTimeout(() => {
          if (activeTile === tile && !reordering) enterReorder(tile, curX, curY);
        }, 220);
      }
    }, { passive: true });

    kpiGrid.addEventListener("touchmove", (e) => {
      if (reordering) e.preventDefault();
    }, { passive: false });

    window.addEventListener("pointermove", (e) => {
      if (!activeTile || e.pointerId !== pId) return;
      curX = e.clientX; curY = e.clientY;
      const dx = curX - startX;
      const dy = curY - startY;

      if (!reordering) {
        if (Math.hypot(dx, dy) > 8) {
          clearTimeout(holdTimer);
          if (pType === "touch") {
            const rel = activeTile;
            activeTile = null;
            settleRubber(rel, true, 0, 0);
            return;
          }
          enterReorder(activeTile, startX, startY);
        } else {
          return;
        }
      }

      updateDraggedPos();

      // Hit-test pointer against the 4 fixed untransformed slot centers
      const gRect = kpiGrid.getBoundingClientRect();
      const relPx = curX - gRect.left;
      const relPy = curY - gRect.top;
      let bestIdx = activeSlotIdx;
      let bestDist = Infinity;
      slotRel.forEach((s, idx) => {
        const d = Math.hypot(relPx - (s.x + s.w / 2), relPy - (s.y + s.h / 2));
        if (d < bestDist) { bestDist = d; bestIdx = idx; }
      });
      if (bestIdx !== activeSlotIdx) flipSwapTo(bestIdx);

      const now = performance.now();
      hist.push({ x: curX, y: curY, t: now });
      while (hist.length > 5 || (hist.length > 2 && now - hist[0].t > 120)) hist.shift();
    }, { passive: true });

    function endTilePointer(e) {
      if (!activeTile || (e.pointerId !== undefined && e.pointerId !== pId)) return;
      clearTimeout(holdTimer);
      const tile = activeTile;
      const wasReordering = reordering;
      activeTile = null;
      reordering = false;
      kpiGrid.classList.remove("is-reordering");
      tile.classList.remove("is-dragging");

      if (!wasReordering) {
        settleRubber(tile, true, 0, 0);
        return;
      }

      suppressNextClick = tile;
      setTimeout(() => { if (suppressNextClick === tile) suppressNextClick = null; }, 160);

      try {
        localStorage.setItem(KPI_STORAGE_KEY, JSON.stringify(getTiles().map((t) => t.getAttribute("data-kpi-id"))));
      } catch {}

      let vx = 0, vy = 0;
      if (hist.length >= 2) {
        const a = hist[0], b = hist[hist.length - 1];
        const dt = (b.t - a.t) / 1000;
        if (dt > 0.008) { vx = ((b.x - a.x) / dt) * 0.35; vy = ((b.y - a.y) / dt) * 0.35; }
      }
      const st = getRubberState(tile);
      st.tx = lastTx; st.ty = lastTy; st.sx = 1.06; st.sy = 1.06;
      st.rot = Math.max(-4.5, Math.min(4.5, lastTx * 0.04));
      lastTx = 0; lastTy = 0;
      settleRubber(tile, true, vx, vy, true);
      hist = [];
    }

    window.addEventListener("pointerup", endTilePointer, { passive: true });
    window.addEventListener("pointercancel", endTilePointer, { passive: true });
    kpiGrid.addEventListener("click", (e) => {
      if (suppressNextClick && (e.target === suppressNextClick || suppressNextClick.contains(e.target))) {
        e.preventDefault();
        e.stopPropagation();
        suppressNextClick = null;
      }
    }, true);
    // Keep desktop HTML5 drag ghost from hijacking pointer drag on <a> tile
    kpiGrid.addEventListener("dragstart", (e) => e.preventDefault());
  }

  // ─── LIGHTWEIGHT SCROLL-SPY + PROGRESS HAIRLINE + HEADER COMPRESSION ───
  const siteHeader = $("#site-header");
  const navProgress = $("#nav-progress");
  const desktopNav = $("#desktop-nav");
  const mobileDock = $("#mobile-dock");
  const navLinks = $$(".nav-link", desktopNav || document);
  const dockTabs = $$(".dock-tab", mobileDock || document);
  const sections = $$("main section[id]");
  let lastNavId = "";
  let lastDockId = "";
  let lastScrollY = 0;
  let scrollResetTimer = null;
  let scrollTick = false;

  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

      if (navProgress) {
        navProgress.style.transform = `scaleX(${Math.max(0, Math.min(1, y / maxScroll)).toFixed(4)})`;
      }

      if (siteHeader && !prefersReduced) {
        const speed = Math.abs(y - lastScrollY);
        if (speed > 26 && y > 40) {
          siteHeader.style.transform = "scale(0.986)";
          clearTimeout(scrollResetTimer);
          scrollResetTimer = setTimeout(() => { siteHeader.style.transform = ""; }, 160);
        }
      }
      lastScrollY = y;

      let cur = "";
      for (const s of sections) {
        if (y >= s.offsetTop - 165) cur = s.id;
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 80) cur = "contact";
      if (!cur) cur = "story";

      if (cur !== lastNavId) {
        lastNavId = cur;
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${cur}`));
        const activeNav = desktopNav?.querySelector(".nav-link.active");
        if (desktopNav && activeNav) positionThumb(desktopNav, ".nav-thumb", activeNav, false);
      }

      const dockMap = y < 220 ? "top" : cur === "work" ? "work" : cur === "vault" ? "vault" : cur === "contact" ? "contact" : "top";
      if (dockMap !== lastDockId) {
        lastDockId = dockMap;
        dockTabs.forEach((t) => t.classList.toggle("active", t.getAttribute("data-dock") === dockMap));
        const activeDock = mobileDock?.querySelector(".dock-tab.active");
        if (mobileDock && activeDock) positionThumb(mobileDock, ".dock-thumb", activeDock, false);
      }

      updateCareerStack();
      scrollTick = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // ─── MOBILE STICKY UNDERFLOW / OVERFLOW STACK (02 · SYSTEMS, 04 · CAPABILITIES, 05 · HONORS) ───
  function getOrderedStackCards(container) {
    if (!container) return [];
    const cards = Array.from(container.children).filter((el) =>
      el.matches(".system-card, .ring-card, .podium-card, .ribbon-card, .exp-card, .edu-card")
    );
    if (container.id === "podium-grid") {
      return cards.sort((a, b) => {
        const oa = a.classList.contains("podium-center") ? -1 : 0;
        const ob = b.classList.contains("podium-center") ? -1 : 0;
        return oa - ob;
      });
    }
    return cards;
  }

  function updateCareerStack() {
    const mobile = window.innerWidth <= 768 && !prefersReduced;
    const containers = $$("#systems .systems-grid, #skills .cap-rings, #honors .podium-grid, #honors .honors-ribbon, #honors .spine-grid, #honors .edu-grid");
    for (const box of containers) {
      const cards = getOrderedStackCards(box);
      if (!mobile || box.closest("[hidden]")) {
        for (const c of cards) {
          if (c.dataset.stacked) {
            c.style.transform = "";
            c.style.opacity = "";
            delete c.dataset.stacked;
          }
        }
        continue;
      }
      const boxRect = box.getBoundingClientRect();
      if (boxRect.bottom < -120 || boxRect.top > window.innerHeight + 120) continue;

      const baseTop = 88;
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (card.classList.contains("is-springing")) continue;
        const next = cards[i + 1];
        if (!next) {
          card.style.transform = "";
          card.style.opacity = "";
          continue;
        }
        const stickyTop = baseTop + i * 14;
        const nextStickyTop = baseTop + (i + 1) * 14;
        const curRect = card.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const travel = Math.max(80, curRect.height * 0.72);
        const progress = Math.max(0, Math.min(1, 1 - (nextRect.top - nextStickyTop) / travel));

        if (curRect.top <= stickyTop + 4 && progress > 0.01) {
          const sc = 1 - progress * 0.07;
          const op = 1 - progress * 0.22;
          card.style.transform = `scale(${sc.toFixed(4)})`;
          card.style.opacity = op.toFixed(3);
          card.dataset.stacked = "1";
        } else if (card.dataset.stacked) {
          card.style.transform = "";
          card.style.opacity = "";
          delete card.dataset.stacked;
        }
      }
    }
  }
  window.addEventListener("resize", () => requestAnimationFrame(updateCareerStack), { passive: true });

  // ─── iOS 26 LIQUID DROPLET SLIDING THUMB (VELOCITY STRETCH + SCRUB) ───
  const thumbStates = new WeakMap();

  function positionThumb(container, thumbSel, activeEl, instant = false) {
    const thumb = container?.querySelector(thumbSel);
    if (!thumb || !activeEl) return;
    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    if (!aRect.width || !cRect.width) return;

    const padOffset = container.id === "mobile-dock" ? 5 : 4;
    const targetX = aRect.left - cRect.left - padOffset;
    const targetW = aRect.width;

    let st = thumbStates.get(thumb);
    if (!st) {
      st = { x: targetX, w: targetW, vx: 0, vw: 0, raf: null, init: false };
      thumbStates.set(thumb, st);
    }

    if (instant || !st.init || prefersReduced) {
      if (st.raf) { cancelAnimationFrame(st.raf); st.raf = null; }
      st.x = targetX; st.w = targetW; st.vx = 0; st.vw = 0; st.init = true;
      thumb.style.width = `${targetW.toFixed(1)}px`;
      thumb.style.transform = `translate3d(${targetX.toFixed(1)}px, 0, 0)`;
      thumb.style.opacity = "1";
      return;
    }

    if (st.raf) cancelAnimationFrame(st.raf);
    thumb.style.opacity = "1";
    const isDock = container.id === "mobile-dock";
    const omega = (2 * Math.PI) / (isDock ? 0.36 : 0.34);
    const k = omega * omega;
    const c = 2 * (isDock ? 0.66 : 0.72) * omega;
    let last = performance.now();

    function frame(now) {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      st.vx += (k * (targetX - st.x) - c * st.vx) * dt;
      st.vw += (k * (targetW - st.w) - c * st.vw) * dt;
      st.x += st.vx * dt;
      st.w += st.vw * dt;

      // Liquid droplet elongation proportional to travel speed
      const stretch = Math.min(0.2, Math.abs(st.vx) * 0.00024);
      const sx = 1 + stretch;
      const sy = 1 - stretch * 0.42;
      thumb.style.width = `${Math.max(24, st.w).toFixed(1)}px`;
      thumb.style.transform = `translate3d(${st.x.toFixed(1)}px, 0, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

      if (Math.abs(targetX - st.x) < 0.25 && Math.abs(targetW - st.w) < 0.25 && Math.abs(st.vx) < 2 && Math.abs(st.vw) < 2) {
        st.x = targetX; st.w = targetW; st.vx = 0; st.vw = 0; st.raf = null;
        thumb.style.width = `${targetW.toFixed(1)}px`;
        thumb.style.transform = `translate3d(${targetX.toFixed(1)}px, 0, 0)`;
        return;
      }
      st.raf = requestAnimationFrame(frame);
    }
    st.raf = requestAnimationFrame(frame);
  }

  // Interactive 1:1 scrubbing on iOS 26 segmented controls & bottom mobile dock
  function enableThumbScrub(container, thumbSel, itemSel, onCommit) {
    if (!container) return;
    let scrubbing = false, captured = false, pId = null, startX = 0, lastHit = null;
    container.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      scrubbing = true; captured = false; pId = e.pointerId; startX = e.clientX;
      lastHit = e.target.closest(itemSel);
    });
    container.addEventListener("pointermove", (e) => {
      if (!scrubbing || e.pointerId !== pId) return;
      if (Math.abs(e.clientX - startX) < 8) return;
      if (!captured) {
        captured = true;
        try { container.setPointerCapture(pId); } catch {}
      }
      const thumb = container.querySelector(thumbSel);
      const items = $$(itemSel, container);
      if (!thumb || !items.length) return;
      const cRect = container.getBoundingClientRect();
      const pad = container.id === "mobile-dock" ? 5 : 4;
      const hit = items.find((it) => {
        const r = it.getBoundingClientRect();
        return e.clientX >= r.left && e.clientX <= r.right;
      }) || (e.clientX < cRect.left ? items[0] : items[items.length - 1]);
      if (hit && hit !== lastHit) {
        lastHit = hit;
        haptic(5);
      }
      const st = thumbStates.get(thumb);
      if (st?.raf) { cancelAnimationFrame(st.raf); st.raf = null; }
      const rawW = hit.getBoundingClientRect().width;
      const maxX = cRect.width - pad * 2 - rawW;
      const rawX = e.clientX - cRect.left - pad - rawW / 2;
      const clamped = rawX < 0 ? -rubberband(-rawX, 24, 0.35) : rawX > maxX ? maxX + rubberband(rawX - maxX, 24, 0.35) : rawX;
      if (st) { st.x = clamped; st.w = rawW; st.init = true; }
      thumb.style.opacity = "1";
      thumb.style.width = `${rawW.toFixed(1)}px`;
      thumb.style.transform = `translate3d(${clamped.toFixed(1)}px, 0, 0) scale(1.04, 1.07)`;
    });
    function endScrub(e) {
      if (!scrubbing || (e.pointerId !== undefined && e.pointerId !== pId)) return;
      scrubbing = false;
      const dragged = captured;
      captured = false;
      if (dragged && lastHit) {
        onCommit(lastHit);
      } else {
        const act = container.querySelector(`${itemSel}.active`);
        if (act) positionThumb(container, thumbSel, act, false);
      }
      lastHit = null;
    }
    container.addEventListener("pointerup", endScrub);
    container.addEventListener("pointercancel", endScrub);
  }

  function syncAllThumbs() {
    $$(".segmented").forEach((seg) => {
      const act = seg.querySelector(".seg-btn.active");
      if (act) positionThumb(seg, ".seg-thumb", act, true);
    });
    const navAct = desktopNav?.querySelector(".nav-link.active");
    if (desktopNav && navAct) positionThumb(desktopNav, ".nav-thumb", navAct, true);
    const dockAct = mobileDock?.querySelector(".dock-tab.active");
    if (mobileDock && dockAct) positionThumb(mobileDock, ".dock-thumb", dockAct, true);
  }
  window.addEventListener("resize", () => requestAnimationFrame(syncAllThumbs));

  enableThumbScrub(mobileDock, ".dock-thumb", ".dock-tab", (el) => {
    dockTabs.forEach((t) => t.classList.toggle("active", t === el));
    positionThumb(mobileDock, ".dock-thumb", el, false);
    el.click();
  });
  mobileDock?.addEventListener("click", (e) => {
    const t = e.target.closest(".dock-tab");
    if (!t) return;
    haptic(6);
    dockTabs.forEach((x) => x.classList.toggle("active", x === t));
    positionThumb(mobileDock, ".dock-thumb", t, false);
    const svg = t.querySelector("svg");
    if (svg) popElement(svg, 1.18, 0.28, 0.5);
  });

  // ─── ROLLING / COUNTING NUMBER ENGINE ───
  function animateCounter(el, duration = 950) {
    const target = Number(el.getAttribute("data-count"));
    if (Number.isNaN(target)) return;
    const pre = el.getAttribute("data-prefix") || "";
    const suf = el.getAttribute("data-suffix") || "";
    const decimals = Number(el.getAttribute("data-decimals") || 0);
    const fmt = (n) => {
      if (decimals > 0) return n.toFixed(decimals);
      return Math.round(n).toLocaleString("en-IN");
    };

    if (prefersReduced) {
      el.textContent = `${pre}${fmt(target)}${suf}`;
      return;
    }

    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      // Smooth exponential ease-out for crisp Apple odometer feel
      const eased = 1 - Math.pow(1 - p, 4);
      const val = target * eased;
      el.textContent = `${pre}${fmt(val)}${suf}`;
      if (p < 1) requestAnimationFrame(tick);
      else {
        el.textContent = `${pre}${fmt(target)}${suf}`;
        if (!el.closest(".ring-svg-wrap")) popElement(el, 1.07, 0.28, 0.56);
      }
    }
    requestAnimationFrame(tick);
  }

  function observeCounters(root = document) {
    const els = $$("[data-count]", root);
    if (!els.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => animateCounter(el, 0));
      return;
    }
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        cio.unobserve(el);
        animateCounter(el, el.closest(".hero") ? 1100 : 880);
      });
    }, { threshold: 0.25 });
    els.forEach((el) => {
      // Trigger immediately for visible hero numbers
      if (el.closest(".hero")) animateCounter(el, 1100);
      else cio.observe(el);
    });
  }

  // ─── LIVE IST CLOCK & ROLE CYCLER ───
  const istEl = $("#ist-clock");
  function updateClock() {
    if (!istEl) return;
    try {
      const t = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date());
      istEl.textContent = `IST ${t}`;
    } catch {
      istEl.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  const yearEl = $("#year-now");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const rolePill = $("#hero-role-pill");
  const roles = ["AI Automation Engineer", "Full-Stack Developer", "Cybersecurity & Cloud", "Client Web & SEO"];
  if (rolePill && !prefersReduced) {
    let rIdx = 0;
    setInterval(() => {
      rIdx = (rIdx + 1) % roles.length;
      rolePill.style.opacity = "0";
      rolePill.style.transform = "translateY(-8px) scale(0.95)";
      setTimeout(() => {
        rolePill.textContent = roles[rIdx];
        rolePill.style.transform = "translateY(8px) scale(0.95)";
        requestAnimationFrame(() => {
          rolePill.style.opacity = "1";
          rolePill.style.transform = "translateY(0) scale(1)";
        });
      }, 170);
    }, 3000);
  }

  // ─── #5 · INTERACTIVE DYNAMIC ISLAND PILL ───
  const island = $("#dynamic-island");
  const islandToggle = $("#island-toggle");
  const islandDrawer = $("#island-drawer");

  function setIsland(open) {
    if (!island || !islandToggle || !islandDrawer) return;
    const isOpen = island.classList.contains("is-open");
    if (open === isOpen) return;
    island.classList.toggle("is-open", open);
    islandToggle.setAttribute("aria-expanded", String(open));
    islandDrawer.hidden = !open;
    haptic(6);
    if (!prefersReduced) {
      popElement(island, open ? 0.96 : 1.03, 0.3, 0.62);
    }
  }

  islandToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    setIsland(!island?.classList.contains("is-open"));
  });

  document.addEventListener("click", (e) => {
    if (island?.classList.contains("is-open") && !island.contains(e.target)) setIsland(false);
  });

  // ─── #4 · MINI SWIPEABLE PROJECT FAN INSIDE HERO ───
  const heroFan = $("#hero-fan");
  const fanPrev = $("#fan-prev");
  const fanNext = $("#fan-next");
  const fanCounter = $("#hero-fan-counter");

  if (heroFan && Array.isArray(DATA.featuredProjects) && DATA.featuredProjects.length) {
    const preferredIds = ["empire799", "forbtech", "community-os"];
    const fanItems = preferredIds
      .map((id) => DATA.featuredProjects.find((p) => p.id === id))
      .filter(Boolean);
    const deck = fanItems.length >= 3 ? fanItems : DATA.featuredProjects.slice(0, 3);
    const len = deck.length;
    let fanPos = 0;
    let fanTarget = 0;
    let fanVel = 0;
    let fanRaf = null;

    heroFan.innerHTML = deck
      .map((p, i) => `
      <div class="fan-card" data-fan-idx="${i}" data-proj-id="${p.id}" role="button" tabindex="0" aria-label="${p.title}">
        <img class="fan-thumb" src="${p.image}" alt="${p.title}" loading="eager" draggable="false" />
        <div class="fan-info">
          <span class="fan-cat">${p.categoryLabel}</span>
          <span class="fan-title">${p.title.split("—")[0].trim()}</span>
          <span class="fan-domain">${p.domain || p.year}</span>
        </div>
        ${p.liveUrl ? `<a class="btn btn-glass btn-sm fan-open-btn rubber" href="${p.liveUrl}" target="_blank" rel="noopener">Live</a>` : `<span class="chip" style="font-size:0.66rem;">Case</span>`}
      </div>`)
      .join("");

    const fanCards = $$(".fan-card", heroFan);

    function wrapFanDelta(i, pos) {
      let d = i - pos;
      const half = len / 2;
      while (d > half) d -= len;
      while (d < -half) d += len;
      return d;
    }

    function paintFan() {
      const idx = ((Math.round(fanTarget) % len) + len) % len;
      if (fanCounter) fanCounter.textContent = `${idx + 1} / ${len}`;
      fanCards.forEach((el, i) => {
        const d = wrapFanDelta(i, fanPos);
        const ad = Math.abs(d);
        const tx = d * 24;
        const ty = Math.min(ad, 1.5) * 4;
        const rot = d * 3.8;
        const sc = 1 - Math.min(ad, 2) * 0.055;
        const op = Math.max(0.42, 1 - ad * 0.28);
        el.style.zIndex = String(Math.round(20 - ad * 6));
        el.style.opacity = op.toFixed(3);
        el.style.pointerEvents = ad < 0.6 ? "auto" : "none";
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      });
    }

    function stopFanSpring() {
      if (fanRaf) { cancelAnimationFrame(fanRaf); fanRaf = null; }
    }

    function springFanTo(target, initialVel = 0, bouncy = false) {
      stopFanSpring();
      fanTarget = target;
      const response = bouncy ? 0.32 : 0.36;
      const damping = bouncy ? 0.72 : 0.92;
      const omega = (2 * Math.PI) / response;
      const k = omega * omega;
      const c = 2 * damping * omega;
      fanVel = initialVel;
      let last = performance.now();

      function tick(now) {
        const dt = Math.min(0.032, (now - last) / 1000);
        last = now;
        const diff = fanTarget - fanPos;
        fanVel += (k * diff - c * fanVel) * dt;
        fanPos += fanVel * dt;
        paintFan();
        if (Math.abs(diff) < 0.002 && Math.abs(fanVel) < 0.006) {
          fanPos = ((fanTarget % len) + len) % len;
          fanTarget = fanPos;
          fanVel = 0;
          paintFan();
          fanRaf = null;
          return;
        }
        fanRaf = requestAnimationFrame(tick);
      }
      fanRaf = requestAnimationFrame(tick);
    }

    let fDrag = false, fId = null, fAxis = null, fStartX = 0, fStartY = 0, fStartPos = 0, fMoved = false, fHist = [];
    heroFan.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a.fan-open-btn")) return;
      stopFanSpring();
      fDrag = true; fMoved = false; fAxis = null; fId = e.pointerId;
      fStartX = e.clientX; fStartY = e.clientY; fStartPos = fanPos;
      fHist = [{ x: e.clientX, t: performance.now() }];
      heroFan.classList.add("dragging");
      try { heroFan.setPointerCapture(fId); } catch {}
    });

    heroFan.addEventListener("pointermove", (e) => {
      if (!fDrag || e.pointerId !== fId) return;
      const dx = e.clientX - fStartX;
      const dy = e.clientY - fStartY;
      if (!fAxis) {
        if (Math.hypot(dx, dy) < 8) return;
        fAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        if (fAxis === "y") { fDrag = false; heroFan.classList.remove("dragging"); return; }
      }
      fMoved = true;
      const w = Math.max(200, heroFan.clientWidth * 0.72);
      fanPos = fStartPos - dx / w;
      paintFan();
      const now = performance.now();
      fHist.push({ x: e.clientX, t: now });
      while (fHist.length > 5 || (fHist.length > 2 && now - fHist[0].t > 120)) fHist.shift();
    });

    function endFanDrag(e) {
      if (!fDrag || (e.pointerId !== undefined && e.pointerId !== fId)) return;
      fDrag = false;
      heroFan.classList.remove("dragging");
      if (!fMoved) {
        const curIdx = ((Math.round(fanTarget) % len) + len) % len;
        if (deck[curIdx]) openProjectModal(deck[curIdx].id);
        return;
      }
      let velSlides = 0;
      if (fHist.length >= 2) {
        const a = fHist[0], b = fHist[fHist.length - 1];
        const dt = (b.t - a.t) / 1000;
        const w = Math.max(200, heroFan.clientWidth * 0.72);
        if (dt > 0.008) velSlides = -((b.x - a.x) / w) / dt;
      }
      const decel = 0.992;
      const projected = fanPos + ((velSlides / 1000) * decel / (1 - decel)) * 1.1;
      let snap = Math.round(projected);
      const base = Math.round(fStartPos);
      if (snap === base && Math.abs(velSlides) > 0.9) snap = base + Math.sign(velSlides);
      haptic(5);
      springFanTo(snap, velSlides, Math.abs(velSlides) > 0.55);
    }

    heroFan.addEventListener("pointerup", endFanDrag);
    heroFan.addEventListener("pointercancel", endFanDrag);
    fanPrev?.addEventListener("click", () => { haptic(5); springFanTo(Math.round(fanTarget) - 1, 0, true); });
    fanNext?.addEventListener("click", () => { haptic(5); springFanTo(Math.round(fanTarget) + 1, 0, true); });
    paintFan();
  }

  // ─── MOBILE iOS 26 SHEET DRAWER (VELOCITY-AWARE SPRING OPEN/CLOSE) ───
  const openSheetBtn = $("#open-sheet-btn");
  const sheetBackdrop = $("#sheet-backdrop");
  const mobileSheet = $("#mobile-sheet");
  let sheetOpener = null;
  let sheetY = 0;

  function setSheet(open, initialVel = 0) {
    if (!mobileSheet || !sheetBackdrop) return;
    openSheetBtn?.setAttribute("aria-expanded", String(open));
    const h = Math.max(260, mobileSheet.offsetHeight || 320);
    if (open) {
      sheetOpener = document.activeElement;
      mobileSheet.removeAttribute("inert");
      mobileSheet.setAttribute("aria-hidden", "false");
      sheetBackdrop.setAttribute("aria-hidden", "false");
      mobileSheet.classList.add("open");
      sheetBackdrop.classList.add("open");
      document.body.style.overflow = "hidden";
      if (!prefersReduced) {
        springAnimate(mobileSheet, {
          from: h + 30, to: 0, velocity: initialVel, response: 0.36, damping: 0.72,
          onUpdate: (y) => {
            sheetY = y;
            mobileSheet.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            sheetBackdrop.style.opacity = String(Math.max(0, Math.min(1, 1 - y / h)));
          },
          onDone: () => {
            sheetY = 0;
            mobileSheet.style.transform = "";
            sheetBackdrop.style.opacity = "";
          }
        });
      }
    } else {
      if (mobileSheet.contains(document.activeElement)) document.activeElement.blur();
      sheetBackdrop.classList.remove("open");
      mobileSheet.setAttribute("aria-hidden", "true");
      sheetBackdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (!prefersReduced && mobileSheet.classList.contains("open")) {
        springAnimate(mobileSheet, {
          from: sheetY, to: h + 40, velocity: initialVel, response: 0.30, damping: 0.9,
          onUpdate: (y) => {
            sheetY = y;
            mobileSheet.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            sheetBackdrop.style.opacity = String(Math.max(0, Math.min(1, 1 - y / h)));
          },
          onDone: () => {
            mobileSheet.classList.remove("open");
            mobileSheet.setAttribute("inert", "");
            mobileSheet.style.transform = "";
            sheetBackdrop.style.opacity = "";
            sheetY = 0;
          }
        });
      } else {
        mobileSheet.classList.remove("open");
        mobileSheet.setAttribute("inert", "");
        mobileSheet.style.transform = "";
        sheetBackdrop.style.opacity = "";
        sheetY = 0;
      }
      if (sheetOpener && typeof sheetOpener.focus === "function" && sheetOpener.offsetParent !== null) {
        sheetOpener.focus();
      }
    }
  }
  openSheetBtn?.addEventListener("click", () => { haptic(6); setSheet(true); });
  sheetBackdrop?.addEventListener("click", () => setSheet(false));
  mobileSheet?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setSheet(false)));

  // Real iOS Swipe-Down-To-Dismiss + Rubber Over-Pull Physics on Mobile Glass Sheet
  if (mobileSheet && sheetBackdrop) {
    let sDrag = false, sId = null, sStartY = 0, sDy = 0, sHist = [];
    mobileSheet.addEventListener("pointerdown", (e) => {
      if (!mobileSheet.classList.contains("open") || e.target.closest("a, button")) return;
      const prev = activeSprings.get(mobileSheet);
      if (prev) cancelAnimationFrame(prev);
      sDrag = true; sId = e.pointerId; sStartY = e.clientY - sheetY; sDy = sheetY;
      sHist = [{ y: e.clientY, t: performance.now() }];
      mobileSheet.classList.add("is-dragging");
      try { mobileSheet.setPointerCapture(sId); } catch {}
    });
    mobileSheet.addEventListener("pointermove", (e) => {
      if (!sDrag || e.pointerId !== sId) return;
      const raw = e.clientY - sStartY;
      sDy = raw < 0 ? -rubberband(-raw, 96, 0.36) : raw;
      sheetY = sDy;
      // Gentle upward rubber stretch if pulled past open ceiling
      const sy = sDy < 0 ? 1 + Math.min(0.036, -sDy / 950) : 1;
      mobileSheet.style.transform = `translate3d(0, ${sDy.toFixed(1)}px, 0) scaleY(${sy.toFixed(4)})`;
      const progress = Math.max(0, Math.min(1, 1 - sDy / 300));
      sheetBackdrop.style.opacity = String(progress);
      const now = performance.now();
      sHist.push({ y: e.clientY, t: now });
      while (sHist.length > 5) sHist.shift();
    });
    function endSheetDrag(e) {
      if (!sDrag || (e.pointerId !== undefined && e.pointerId !== sId)) return;
      sDrag = false;
      mobileSheet.classList.remove("is-dragging");
      let vel = 0;
      if (sHist.length >= 2) {
        const a = sHist[0], b = sHist[sHist.length - 1];
        const dt = (b.t - a.t) / 1000;
        if (dt > 0.008) vel = (b.y - a.y) / dt;
      }
      if (sDy > 90 || vel > 460) {
        haptic(6);
        setSheet(false, vel);
      } else {
        springAnimate(mobileSheet, {
          from: sDy, to: 0, velocity: vel, response: 0.34, damping: 0.64,
          onUpdate: (y) => {
            sheetY = y;
            mobileSheet.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            sheetBackdrop.style.opacity = String(Math.max(0, Math.min(1, 1 - y / 300)));
          },
          onDone: () => {
            sheetY = 0;
            mobileSheet.style.transform = "";
            sheetBackdrop.style.opacity = "";
          }
        });
      }
    }
    mobileSheet.addEventListener("pointerup", endSheetDrag);
    mobileSheet.addEventListener("pointercancel", endSheetDrag);
  }

  // ─── UNIFIED 43-CREDENTIAL DATASET ───
  const allCredentials = [
    ...DATA.certificates.map((c) => ({ ...c, kind: "cert" })),
    ...DATA.additionalCredentials.map((d, i) => ({
      id: `doc-${i}`,
      title: d.title,
      issuer: d.issuer,
      date: d.date,
      category: d.category,
      credentialId: d.credentialId || "Verified Official Record",
      preview: d.preview,
      pdf: d.pdf,
      kind: "doc"
    }))
  ];

  function findCred(query) {
    if (!query) return null;
    const q = query.toLowerCase();
    return allCredentials.find((c) => c.id.toLowerCase() === q || c.title.toLowerCase().includes(q)) || null;
  }

  // ─── 01 · BUILDER STORY (SINGLE GLASS STAGE + COUNTING METRICS) ───
  const storySeg = $("#story-seg");
  const storyShell = $("#story-shell");
  const storyLabels = ["2019–22", "2023–25", "2025–26", "Now"];
  const storyTones = ["chip-accent", "chip-mint", "chip-indigo", "chip-amber"];
  const storyCounts = [
    { num: 1, pre: "Rank ", suf: "" },
    { num: 59, pre: "", suf: "+ Repos" },
    { num: 100, pre: "", suf: "K+ Views" },
    { num: 178, pre: "", suf: " hrs" }
  ];
  const storyProofs = [
    { label: "Diploma Cert", match: "GTU Diploma" },
    { label: "View Projects", href: "#work" },
    { label: "Wispa SSIP Letter", match: "Wispa AI — SVBIT SSIP" },
    { label: "178h Letter", match: "Ascendant Globalcredit" }
  ];
  let storyIdx = 0;

  if (storySeg && storyShell && Array.isArray(DATA.storyChapters)) {
    storySeg.insertAdjacentHTML(
      "beforeend",
      DATA.storyChapters.map((c, i) => `<button class="seg-btn ${i === 0 ? "active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-story="${i}">${storyLabels[i] || c.num}</button>`).join("")
    );

    function renderStory(idx, animate = false) {
      const len = DATA.storyChapters.length;
      storyIdx = ((idx % len) + len) % len;
      const ch = DATA.storyChapters[storyIdx];
      const proof = storyProofs[storyIdx] || storyProofs[0];
      const tone = storyTones[storyIdx] || "chip-accent";
      const cnt = storyCounts[storyIdx];

      $$(".seg-btn", storySeg).forEach((b, bi) => {
        const act = bi === storyIdx;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", String(act));
        if (act) positionThumb(storySeg, ".seg-thumb", b);
      });

      const fill = () => {
        const actionBtn = proof.match
          ? `<button class="btn btn-glass btn-sm rubber" type="button" data-cert-match="${proof.match}"><span>${proof.label}</span>${icon("arrowUpRight", 13)}</button>`
          : `<a class="btn btn-glass btn-sm rubber" href="${proof.href}"><span>${proof.label}</span>${icon("arrowRight", 13)}</a>`;

        storyShell.innerHTML = `
          <div class="story-body" id="story-body">
            <div class="story-stat-block rubber">
              <span class="chip ${tone}" style="align-self:flex-start;">Chapter ${ch.num}</span>
              <div class="story-big-metric" id="story-metric-num" style="margin-top:0.3rem;" data-count="${cnt.num}" data-prefix="${cnt.pre}" data-suffix="${cnt.suf}">${ch.metric}</div>
              <div class="story-metric-label">${ch.metricLabel}</div>
            </div>
            <div class="story-content">
              <h3 class="story-headline">${ch.title}</h3>
              <p class="story-text">${ch.summary}</p>
              <div class="story-pills-row">
                ${ch.highlights.map((h) => `<span class="chip">${h}</span>`).join("")}
              </div>
            </div>
          </div>
          <div class="story-nav-row">
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-glass btn-sm rubber" type="button" data-story-step="-1">Prev</button>
              <button class="btn btn-glass btn-sm rubber" type="button" data-story-step="1">Next</button>
            </div>
            ${actionBtn}
          </div>
        `;
        const metricEl = $("#story-metric-num", storyShell);
        if (metricEl && animate) animateCounter(metricEl, 700);
      };

      const body = $("#story-body", storyShell);
      if (animate && body && !prefersReduced) {
        body.classList.add("swapping");
        setTimeout(fill, 150);
      } else {
        fill();
      }
    }

    renderStory(0, false);
    storySeg.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-story]");
      if (btn) { haptic(6); renderStory(Number(btn.getAttribute("data-story")), true); }
    });
    enableThumbScrub(storySeg, ".seg-thumb", ".seg-btn", (el) => el.click());
    storyShell.addEventListener("click", (e) => {
      const stepBtn = e.target.closest("[data-story-step]");
      if (stepBtn) { haptic(5); renderStory(storyIdx + Number(stepBtn.getAttribute("data-story-step")), true); }
    });
  }

  // ─── 02 · SYSTEMS & AI AUTOMATIONS (2×2 GLASS BENTO — NO TERMINALS) ───
  const systemsGrid = $("#systems-grid");
  const sysMeta = {
    "lead-gen": { icon: "sparkles", bg: "var(--indigo-soft)", color: "var(--indigo)", sub: "Claude · GLM · Webhooks" },
    "algo-trading": { icon: "activity", bg: "var(--mint-soft)", color: "var(--mint)", sub: "Python · Signal Rules" },
    "linkedin-auto": { icon: "zap", bg: "var(--accent-soft)", color: "var(--accent)", sub: "Antigravity · Outreach" },
    "client-seo": { icon: "globe", bg: "var(--amber-soft)", color: "var(--amber)", sub: "Web Builds · SEO Ops" }
  };

  if (systemsGrid && Array.isArray(DATA.automations)) {
    systemsGrid.innerHTML = DATA.automations
      .map((a) => {
        const m = sysMeta[a.id] || { icon: "layers", bg: "var(--accent-soft)", color: "var(--accent)", sub: a.tag };
        return `
        <article class="glass system-card rubber" data-sys="${a.id}">
          <div class="system-title-group">
            <span class="system-icon-box" style="background:${m.bg};color:${m.color};">${icon(m.icon, 18)}</span>
            <div>
              <h3 class="system-title">${a.tabLabel}</h3>
              <div class="system-sub">${m.sub}</div>
            </div>
          </div>
          <p class="system-desc">${a.summary}</p>
          <div class="system-flow">
            ${a.nodes.map((n, ni) => `<button class="flow-step rubber ${ni === 0 ? "active" : ""}" type="button" data-sys-step="${ni}" data-desc="${n.desc.replace(/"/g, "&quot;")}"><span class="flow-num">${n.step}</span><span class="flow-label">${n.title}</span></button>`).join("")}
          </div>
          <div class="flow-detail">${a.nodes[0]?.desc || ""}</div>
        </article>`;
      })
      .join("");

    systemsGrid.addEventListener("click", (e) => {
      const step = e.target.closest("[data-sys-step]");
      if (!step) return;
      const card = step.closest(".system-card");
      if (!card) return;
      haptic(5);
      $$(".flow-step", card).forEach((b) => b.classList.remove("active"));
      step.classList.add("active");
      const detail = $(".flow-detail", card);
      if (detail) {
        detail.textContent = step.getAttribute("data-desc") || "";
        popElement(detail, 1.03, 0.28, 0.6);
      }
    });
  }

  // ─── 03 · REDESIGNED PRODUCTS & LIVE BUILDS (SPOTLIGHT STAGE + DOCK) ───
  function canEmbedUrl(url) {
    if (!url) return false;
    try {
      const host = new URL(url).hostname.toLowerCase();
      if (["near-kart-iota.vercel.app", "forb-tech-solutions.vercel.app", "github.com"].includes(host)) return false;
      return host.endsWith(".github.io") || host.endsWith(".vercel.app") || host === "empire799.com";
    } catch {
      return false;
    }
  }

  const workSeg = $("#work-seg");
  const featuredPane = $("#work-featured-pane");
  const githubPane = $("#work-github-pane");

  workSeg?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-work]");
    if (!btn) return;
    haptic(6);
    const mode = btn.getAttribute("data-work");
    $$(".seg-btn", workSeg).forEach((b) => {
      const act = b === btn;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    positionThumb(workSeg, ".seg-thumb", btn);
    featuredPane.hidden = mode !== "featured";
    githubPane.hidden = mode !== "github";
    if (mode === "github") githubPane.classList.add("in");
  });
  enableThumbScrub(workSeg, ".seg-thumb", ".seg-btn", (el) => el.click());

  const workDock = $("#work-dock");
  const projectFilters = $("#project-filters");
  let projFilter = "all";
  let activeProjId = null;
  let liveOnId = null;

  function getFilteredProjects() {
    if (projFilter === "all") return DATA.featuredProjects;
    return DATA.featuredProjects.filter((p) => p.category === projFilter);
  }

  function renderWorkDock(animate = false) {
    if (!workDock) return;
    const list = getFilteredProjects();
    if (!list.length) return;
    if (activeProjId && !list.some((p) => p.id === activeProjId)) activeProjId = null;
    const activeProj = activeProjId ? list.find((item) => item.id === activeProjId) : null;

    let expandedHtml = "";
    if (activeProj) {
      const p = activeProj;
      const safe = canEmbedUrl(p.liveUrl);
      const isLive = safe && liveOnId === p.id;
      expandedHtml = `
        <div class="work-expanded-capsule" id="work-expanded-capsule">
          <div class="spotlight-browser">
            <div class="browser-bar">
              <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
                <span class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="browser-url">${p.domain || "project"}</span>
              </div>
              ${safe ? `<button class="live-toggle rubber ${isLive ? "is-on" : ""}" type="button" data-stage-live="${p.id}">${isLive ? "Live On" : "Live View"}</button>` : `<span class="chip" style="font-size:0.64rem;padding:0.16rem 0.5rem;">${p.year}</span>`}
            </div>
            <div class="spotlight-viewport">
              ${
                isLive
                  ? `<div class="project-iframe-wrap"><iframe src="${p.liveUrl}" title="${p.title}" loading="eager" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe></div>`
                  : `<img class="project-thumb" src="${p.image}" alt="${p.title}" loading="eager" />`
              }
            </div>
          </div>

          <div class="spotlight-info">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:0.45rem;">
                <div style="display:flex;align-items:center;gap:0.42rem;flex-wrap:wrap;">
                  <span class="chip chip-accent">${p.categoryLabel}</span>
                  <span class="chip">${p.year}</span>
                </div>
                <button class="icon-pill-btn rubber" type="button" data-close-proj="1" aria-label="Collapse project">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </div>
              <h3 class="spotlight-title">${p.title}</h3>
              <p class="spotlight-summary" style="margin-top:0.55rem;">${p.summary}</p>
              ${p.outcome ? `<div class="spotlight-outcome" style="margin-top:0.75rem;">${p.outcome}</div>` : ""}
              <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:0.75rem;">
                ${p.stack.map((t) => `<span class="chip" style="font-size:0.7rem;">${t}</span>`).join("")}
              </div>
            </div>

            <div class="spotlight-actions">
              ${p.liveUrl ? `<a class="btn btn-primary btn-sm rubber" href="${p.liveUrl}" target="_blank" rel="noopener"><span>Open Live</span>${icon("arrowUpRight", 13)}</a>` : ""}
              <button class="btn btn-glass btn-sm rubber" type="button" data-project-id="${p.id}">Case Study</button>
              ${p.repoUrl ? `<a class="btn btn-glass btn-sm rubber" href="${p.repoUrl}" target="_blank" rel="noopener">${icon("code", 14)}<span>Code</span></a>` : ""}
            </div>
          </div>
        </div>
      `;
    }

    const tilesHtml = list
      .map(
        (item) => `
      <button class="work-tile rubber ${item.id === activeProjId ? "active" : ""}" type="button" role="listitem" aria-expanded="${item.id === activeProjId}" data-pick-proj="${item.id}">
        <img class="work-tile-img" src="${item.image}" alt="${item.title}" loading="lazy" />
        <span class="work-tile-name">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${item.title.split("—")[0].trim()}</span>
          ${item.liveUrl ? `<span class="status-dot" style="width:6px;height:6px;" title="Live"></span>` : ""}
        </span>
        <span class="work-tile-cat">${item.categoryLabel}</span>
      </button>`
      )
      .join("");

    workDock.innerHTML = expandedHtml + tilesHtml;
    const cap = $("#work-expanded-capsule", workDock);
    if (animate && cap && !prefersReduced) {
      popElement(cap, 0.94, 0.36, 0.66);
    }
  }

  renderWorkDock(false);

  projectFilters?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    haptic(5);
    $$(".pill-btn", projectFilters).forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    projFilter = b.getAttribute("data-filter");
    liveOnId = null;
    renderWorkDock(true);
  });

  workDock?.addEventListener("click", (e) => {
    if (e.target.closest("[data-close-proj]")) {
      haptic(5);
      activeProjId = null;
      liveOnId = null;
      renderWorkDock(false);
      return;
    }
    const tog = e.target.closest("[data-stage-live]");
    if (tog) {
      haptic(5);
      const pid = tog.getAttribute("data-stage-live");
      liveOnId = liveOnId === pid ? null : pid;
      renderWorkDock(false);
      return;
    }
    const tile = e.target.closest("[data-pick-proj]");
    if (!tile) return;
    haptic(6);
    const pid = tile.getAttribute("data-pick-proj");
    activeProjId = activeProjId === pid ? null : pid;
    liveOnId = null;
    renderWorkDock(true);
    if (activeProjId) {
      requestAnimationFrame(() => {
        $("#work-expanded-capsule", workDock)?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "nearest" });
      });
    }
  });

  // GitHub Explorer
  const reposGrid = $("#repos-grid");
  const repoSearch = $("#repo-search");
  const repoLangs = $("#repo-langs");
  const ghStatus = $("#gh-status");
  const langBar = $("#lang-bar");
  const langLegend = $("#lang-legend");
  const moreBtn = $("#repos-more-btn");
  const langColors = { TypeScript: "#0071e3", JavaScript: "#d97706", HTML: "#0fa37c", CSS: "#5e5ce6", PHP: "#e11d48" };
  let allRepos = DATA.githubFallbackRepos.slice();
  let repoLang = "all";
  let repoQuery = "";
  let repoExp = false;

  function renderLangStats(repos) {
    if (!langBar || !langLegend) return;
    const counts = {};
    let total = 0;
    repos.forEach((r) => { if (r.language) { counts[r.language] = (counts[r.language] || 0) + 1; total++; } });
    if (!total) return;
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    langBar.innerHTML = top.map(([l, c]) => `<div style="width:${((c / total) * 100).toFixed(1)}%;background:${langColors[l] || "#94a3b8"};"></div>`).join("");
    langLegend.innerHTML = top.map(([l, c]) => `<span><i class="lang-dot" style="background:${langColors[l] || "#94a3b8"};"></i>${l} ${Math.round((c / total) * 100)}%</span>`).join("");
  }

  function renderRepos() {
    if (!reposGrid) return;
    const q = repoQuery.trim().toLowerCase();
    const list = allRepos.filter((r) => {
      const lm = repoLang === "all" || (r.language || "").toLowerCase() === repoLang.toLowerCase();
      const qm = !q || r.name.toLowerCase().includes(q) || (r.description || "").toLowerCase().includes(q);
      return lm && qm;
    });
    const shown = list.slice(0, repoExp ? 18 : 6);
    if (moreBtn) { moreBtn.hidden = list.length <= 6; moreBtn.textContent = repoExp ? "Show Less" : `Show More (${list.length})`; }
    reposGrid.innerHTML = shown.length
      ? shown.map((r) => {
          const home = r.homepage && r.homepage.trim();
          const safe = canEmbedUrl(home);
          return `
          <div class="repo-card rubber">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.4rem;">
                <span class="repo-name">${r.name}</span>
                ${r.language ? `<span class="chip" style="font-size:0.65rem;padding:0.15rem 0.5rem;">${r.language}</span>` : ""}
              </div>
              <p class="repo-desc" style="margin-top:0.35rem;">${r.description || "Repository by Aryan Patel."}</p>
            </div>
            <div class="repo-foot">
              <a href="${r.html_url}" target="_blank" rel="noopener">GitHub</a>
              ${home ? `<a href="${home}" target="_blank" rel="noopener">Live</a>` : ""}
              ${safe ? `<button class="live-toggle rubber" type="button" data-embed-url="${home}" data-embed-title="${r.name}" style="margin-left:auto;">Preview</button>` : ""}
            </div>
          </div>`;
        }).join("")
      : `<div style="grid-column:1/-1;color:var(--ink-tertiary);font-size:0.86rem;">No repositories matched "${repoQuery}".</div>`;
  }

  repoSearch?.addEventListener("input", (e) => { repoQuery = e.target.value; renderRepos(); });
  repoLangs?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (!b) return;
    $$(".pill-btn", repoLangs).forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    repoLang = b.getAttribute("data-lang");
    renderRepos();
  });
  moreBtn?.addEventListener("click", () => { repoExp = !repoExp; renderRepos(); });
  renderLangStats(allRepos);
  renderRepos();

  (async function syncGH() {
    try {
      const [uRes, rRes] = await Promise.all([
        fetch("https://api.github.com/users/codewitharyan-01"),
        fetch("https://api.github.com/users/codewitharyan-01/repos?per_page=100&sort=updated")
      ]);
      if (!uRes.ok || !rRes.ok) throw new Error("rate limit");
      const u = await uRes.json();
      const rs = await rRes.json();
      if (Array.isArray(rs) && rs.length) {
        allRepos = rs;
        const liveCnt = rs.filter((r) => r.homepage && r.homepage.trim()).length;
        if (ghStatus) ghStatus.textContent = `${u.public_repos || rs.length} repos · ${liveCnt} live`;
        renderLangStats(allRepos);
        renderRepos();
      }
    } catch {
      if (ghStatus) ghStatus.textContent = "59 public repos (snapshot)";
    }
  })();

  // ─── 04 · REDESIGNED CAPABILITIES (ANIMATED SVG RINGS + 4-TRAIN INDIAN METRO) ───
  const capRings = $("#cap-rings");
  const capMarqueeStage = $("#cap-marquee-stage");
  const capTrain1a = $("#cap-train-1a");
  const capTrain1b = $("#cap-train-1b");
  const capTrain2a = $("#cap-train-2a");
  const capTrain2b = $("#cap-train-2b");
  const skillPopover = $("#skill-popover");
  const ringMeta = [
    { id: 0, label: "Full-Stack & Web", pct: 92, color: "#0fa37c" },
    { id: 1, label: "AI & Automation", pct: 94, color: "#5e5ce6" },
    { id: 2, label: "Python · Sec · Cloud", pct: 88, color: "#d97706" },
    { id: 3, label: "Ops & Delivery", pct: 90, color: "#0071e3" }
  ];
  const shortSkill = (s) => ({
    "Python (Learning & Automation)": "Python",
    "Cybersecurity Ops (IAM / SecOps)": "IAM / SecOps",
    "Cyber Hygiene (MeitY ISEA)": "Cyber Hygiene",
    "Cloud Computing Basics": "Cloud",
    "Linux / Network Basics": "Linux & Networks",
    "Git & GitHub (59+ Repos)": "Git & GitHub",
    "Remote IT Support (178h)": "IT Support",
    "Project Management (CPM)": "Project Mgmt",
    "YouTube Tech Education (1K+ Subs)": "YouTube 1K+",
    "Client Requirement & SEO Audits": "SEO Audits",
    "JavaScript (ES6+)": "JavaScript",
    "ChatGPT / Gemini": "Gemini / GPT"
  }[s] || s);

  let activeCapGroup = "all";
  let selectedSkillRaw = "";
  const circ = 2 * Math.PI * 24;

  function renderCapMarquees() {
    if (!capTrain1a || !capTrain1b || !capTrain2a || !capTrain2b || !Array.isArray(DATA.skillsMatrix)) return;
    const allItems = [];
    DATA.skillsMatrix.forEach((g, gi) => {
      const col = ringMeta[gi]?.color || "#0071e3";
      g.items.forEach((s) => allItems.push({ raw: s, label: shortSkill(s), color: col, gi }));
    });
    const row1 = allItems.filter((_, i) => i % 2 === 0);
    const row2 = allItems.filter((_, i) => i % 2 === 1);
    const mid1 = Math.ceil(row1.length / 2);
    const mid2 = Math.ceil(row2.length / 2);

    const coachHtml = (it, idx, stripe2) => {
      const dim = activeCapGroup !== "all" && activeCapGroup !== it.gi ? "is-dim" : "";
      const sel = selectedSkillRaw === it.raw ? "selected" : "";
      const num = String(idx + 1).padStart(2, "0");
      return `<button class="metro-coach skill-pill rubber ${dim} ${sel}" style="--car-color:${it.color};--stripe-2:${stripe2};" type="button" data-cap-gi="${it.gi}" data-skill="${it.raw.replace(/"/g, "&quot;")}"><span class="coach-top"><span style="display:inline-flex;align-items:center;gap:0.34rem;"><span class="skill-dot" style="background:${it.color};"></span><span>${it.label}</span></span><span class="coach-num">${num}</span></span><span class="coach-windows" aria-hidden="true"><i></i><span class="coach-doors"></span><i></i><i></i></span></button>`;
    };
    const buildTrain = (items, code, sub, stripe2, rev, offset) => {
      const engine = `<div class="metro-engine ${rev ? "metro-engine-rev" : ""}" aria-hidden="true"><span class="engine-cab-mask"><span class="engine-headlight"></span><span class="engine-visor"></span></span><span class="engine-led"><span class="engine-code">${code}</span><span class="engine-sub">${sub}</span></span></div>`;
      const cars = items.map((it, idx) => coachHtml(it, idx + offset, stripe2)).join('<span class="metro-coupler" aria-hidden="true"></span>');
      return rev
        ? `${cars}<span class="metro-coupler" aria-hidden="true"></span>${engine}`
        : `${engine}<span class="metro-coupler" aria-hidden="true"></span>${cars}`;
    };

    capTrain1a.innerHTML = buildTrain(row1.slice(0, mid1), "M1", "BLUE", "#ff6b00", false, 0);
    capTrain1b.innerHTML = buildTrain(row1.slice(mid1), "M3", "EXP", "#ff6b00", false, mid1);
    capTrain2a.innerHTML = buildTrain(row2.slice(0, mid2), "M2", "AQUA", "#f59e0b", true, 0);
    capTrain2b.innerHTML = buildTrain(row2.slice(mid2), "M4", "RPD", "#f59e0b", true, mid2);
  }

  // ─── 4-TRAIN AUTONOMOUS SIGNALLING & HEADWAY PHYSICS (2 PER TRACK, NEVER SAME SPEED) ───
  const SAFE_GAP = 220;
  const metroState = {
    speedMode: "cruise",
    visible: false,
    raf: null,
    last: 0,
    trains: [
      { id: "1a", el: capTrain1a, dir: -1, pos: 40, w: 0, v: 0, targetV: 58, ramp: 1.4, phase: "starting", timer: 2.0 },
      { id: "1b", el: capTrain1b, dir: -1, pos: 9999, w: 0, v: 0, targetV: 84, ramp: 1.7, phase: "cruising", timer: 3.4 },
      { id: "2a", el: capTrain2a, dir: 1, pos: -9999, w: 0, v: 0, targetV: 72, ramp: 1.6, phase: "cruising", timer: 2.9 },
      { id: "2b", el: capTrain2b, dir: 1, pos: -9999, w: 0, v: 0, targetV: 46, ramp: 1.2, phase: "starting", timer: 2.2 }
    ]
  };

  function measureTrains() {
    for (const tr of metroState.trains) {
      if (tr.el) tr.w = tr.el.scrollWidth || 720;
    }
  }

  function paintMetroTracks() {
    for (const tr of metroState.trains) {
      if (tr.el) tr.el.style.transform = `translate3d(${tr.pos.toFixed(2)}px, 0, 0)`;
    }
  }

  function initMetroPositions() {
    measureTrains();
    const railW1 = capTrain1a?.parentElement?.clientWidth || 720;
    const railW2 = capTrain2a?.parentElement?.clientWidth || 720;
    const [t1a, t1b, t2a, t2b] = metroState.trains;

    t1a.pos = 36;
    t1b.pos = Math.max(railW1 + 120, t1a.pos + t1a.w + SAFE_GAP);

    t2a.pos = Math.min(railW2 - 36, railW2 * 0.88) - t2a.w;
    t2b.pos = Math.min(-t2b.w - 120, t2a.pos - t2b.w - SAFE_GAP);

    paintMetroTracks();
  }

  function advanceTrainState(tr, allTrains, dt) {
    tr.timer -= dt;
    if (tr.timer <= 0) {
      if (tr.phase === "stopped") {
        tr.phase = "starting";
        tr.targetV = 28 + Math.random() * 14;
        tr.ramp = 1.05;
        tr.timer = 1.5 + Math.random() * 0.8;
      } else if (tr.phase === "starting") {
        const high = Math.random() < 0.48;
        tr.phase = high ? "sprint" : "cruising";
        tr.targetV = high ? 124 + Math.random() * 44 : 54 + Math.random() * 34;
        tr.ramp = high ? 1.85 : 1.5;
        tr.timer = 2.6 + Math.random() * 2.2;
      } else if (tr.phase === "sprint") {
        if (Math.random() < 0.55) {
          tr.phase = "braking";
          tr.targetV = 0;
          tr.ramp = 2.6;
          tr.timer = 1.6 + Math.random() * 0.7;
        } else {
          tr.phase = "cruising";
          tr.targetV = 50 + Math.random() * 28;
          tr.ramp = 1.6;
          tr.timer = 2.2 + Math.random() * 1.8;
        }
      } else if (tr.phase === "braking") {
        const anyStopped = allTrains.some((o) => o !== tr && (o.phase === "stopped" || o.phase === "braking"));
        if (anyStopped) {
          tr.phase = "starting";
          tr.targetV = 36 + Math.random() * 12;
          tr.ramp = 1.1;
          tr.timer = 1.5;
        } else {
          tr.phase = "stopped";
          tr.targetV = 0;
          tr.ramp = 3.5;
          tr.timer = 1.2 + Math.random() * 1.1;
        }
      } else {
        if (Math.random() < 0.55) {
          tr.phase = "sprint";
          tr.targetV = 128 + Math.random() * 42;
          tr.ramp = 1.9;
          tr.timer = 2.4 + Math.random() * 1.8;
        } else {
          tr.phase = "braking";
          tr.targetV = 0;
          tr.ramp = 2.4;
          tr.timer = 1.5 + Math.random() * 0.6;
        }
      }

      if (tr.targetV > 0) {
        for (const o of allTrains) {
          if (o !== tr && o.targetV > 0 && Math.abs(tr.targetV - o.targetV) < 16) {
            tr.targetV += 22;
          }
        }
      }
    }
  }

  function stepTrackPair(a, b, railW, dir, mult, dt) {
    const aLeads = dir < 0 ? a.pos < b.pos : (a.pos + a.w) > (b.pos + b.w);
    const leader = aLeads ? a : b;
    const follower = aLeads ? b : a;

    const gap = dir < 0
      ? follower.pos - (leader.pos + leader.w)
      : leader.pos - (follower.pos + follower.w);

    let fTarget = follower.targetV * mult;
    let fRamp = follower.ramp;
    if (gap < SAFE_GAP) {
      const ratio = Math.max(0, (gap - 90) / (SAFE_GAP - 90));
      fTarget = Math.min(fTarget, leader.v * ratio);
      fRamp = 3.8;
    }

    leader.v += (leader.targetV * mult - leader.v) * Math.min(1, dt * leader.ramp);
    follower.v += (fTarget - follower.v) * Math.min(1, dt * fRamp);

    leader.pos += dir * leader.v * dt;
    follower.pos += dir * follower.v * dt;

    if (dir < 0 && leader.pos + leader.w < -60) {
      leader.pos = Math.max(railW + 100, follower.pos + follower.w + SAFE_GAP + 60);
    } else if (dir > 0 && leader.pos > railW + 60) {
      leader.pos = Math.min(-leader.w - 100, follower.pos - leader.w - SAFE_GAP - 60);
    }
  }

  function stepMetro(now) {
    if (!metroState.visible || prefersReduced) {
      metroState.raf = null;
      return;
    }
    const dt = Math.min(0.04, Math.max(0.001, (now - metroState.last) / 1000));
    metroState.last = now;

    if (metroState.trains[0].w === 0) initMetroPositions();

    const railW1 = capTrain1a?.parentElement?.clientWidth || 720;
    const railW2 = capTrain2a?.parentElement?.clientWidth || 720;
    const [t1a, t1b, t2a, t2b] = metroState.trains;

    if (metroState.speedMode === "pause") {
      for (const tr of metroState.trains) {
        tr.v += (0 - tr.v) * Math.min(1, dt * 4.2);
        tr.pos += tr.dir * tr.v * dt;
      }
    } else {
      for (const tr of metroState.trains) advanceTrainState(tr, metroState.trains, dt);
      const mult = metroState.speedMode === "express" ? 1.55 : 1;
      stepTrackPair(t1a, t1b, railW1, -1, mult, dt);
      stepTrackPair(t2a, t2b, railW2, 1, mult, dt);
    }

    paintMetroTracks();
    metroState.raf = requestAnimationFrame(stepMetro);
  }

  function startMetroLoop() {
    if (prefersReduced || metroState.raf || !metroState.visible) return;
    metroState.last = performance.now();
    metroState.raf = requestAnimationFrame(stepMetro);
  }

  if (capMarqueeStage && "IntersectionObserver" in window) {
    const mio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        metroState.visible = en.isIntersecting;
        if (metroState.visible) startMetroLoop();
      });
    }, { threshold: 0.05 });
    mio.observe(capMarqueeStage);
  } else {
    metroState.visible = true;
  }

  const metroSpeedSeg = $("#metro-speed-seg");
  metroSpeedSeg?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-speed]");
    if (!btn || !capMarqueeStage) return;
    haptic(6);
    metroState.speedMode = btn.getAttribute("data-speed") || "cruise";
    $$(".seg-btn", metroSpeedSeg).forEach((b) => {
      const act = b === btn;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    positionThumb(metroSpeedSeg, ".seg-thumb", btn);
  });
  enableThumbScrub(metroSpeedSeg, ".seg-thumb", ".seg-btn", (el) => el.click());

  if (capRings && Array.isArray(DATA.skillsMatrix)) {
    capRings.innerHTML = ringMeta
      .map((m) => {
        const count = DATA.skillsMatrix[m.id]?.items?.length || 0;
        return `
        <button class="glass ring-card rubber" type="button" data-cap-group="${m.id}">
          <span class="ring-svg-wrap">
            <svg viewBox="0 0 58 58" aria-hidden="true">
              <circle class="ring-track" cx="29" cy="29" r="24"></circle>
              <circle class="ring-fill" cx="29" cy="29" r="24" stroke="${m.color}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${circ.toFixed(1)}" data-target-offset="${(circ * (1 - m.pct / 100)).toFixed(1)}"></circle>
            </svg>
            <span class="ring-pct" data-count="${m.pct}" data-suffix="%">0%</span>
          </span>
          <span style="min-width:0;">
            <span class="ring-title" style="display:block;">${m.label}</span>
            <span class="ring-count" style="display:block;">${count} skills</span>
          </span>
        </button>`;
      })
      .join("");

    renderCapMarquees();
    requestAnimationFrame(initMetroPositions);

    // Animate SVG progress rings smoothly once visible
    if ("IntersectionObserver" in window && !prefersReduced) {
      const ringIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          ringIO.unobserve(en.target);
          $$(".ring-fill", capRings).forEach((circle) => {
            circle.style.strokeDashoffset = circle.getAttribute("data-target-offset");
          });
        });
      }, { threshold: 0.25 });
      ringIO.observe(capRings);
    } else {
      $$(".ring-fill", capRings).forEach((circle) => {
        circle.style.strokeDashoffset = circle.getAttribute("data-target-offset");
      });
    }

    capRings.addEventListener("click", (e) => {
      const card = e.target.closest("[data-cap-group]");
      if (!card) return;
      haptic(5);
      const gi = Number(card.getAttribute("data-cap-group"));
      activeCapGroup = activeCapGroup === gi ? "all" : gi;
      $$(".ring-card", capRings).forEach((c) => c.classList.toggle("active", Number(c.getAttribute("data-cap-group")) === activeCapGroup));
      $$(".skill-pill", capMarqueeStage || document).forEach((p) => {
        const pgi = Number(p.getAttribute("data-cap-gi"));
        p.classList.toggle("is-dim", activeCapGroup !== "all" && pgi !== activeCapGroup);
      });
    });

    capMarqueeStage?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill]");
      if (!btn) return;
      const raw = btn.getAttribute("data-skill");
      const wasSel = selectedSkillRaw === raw;
      selectedSkillRaw = wasSel ? "" : raw;
      $$(".skill-pill", capMarqueeStage).forEach((p) => p.classList.toggle("selected", p.getAttribute("data-skill") === selectedSkillRaw));
      if (wasSel && skillPopover) { skillPopover.hidden = true; return; }
      haptic(5);
      if (skillPopover) {
        const label = btn.textContent.trim() || raw;
        const note = (DATA.skillEvidence && DATA.skillEvidence[raw]) || "Applied across client projects, internships, and coursework.";
        skillPopover.innerHTML = `<strong>${label}</strong><span>${note}</span>`;
        skillPopover.hidden = false;
        popElement(skillPopover, 0.96, 0.3, 0.6);
      }
    });
  }

  // ─── 05 · REDESIGNED RECOGNITION & CAREER (FLOATING PODIUM + SPINE) ───
  const careerSeg = $("#career-seg");
  const careerPanes = { awards: $("#pane-awards"), exp: $("#pane-exp"), edu: $("#pane-edu") };

  careerSeg?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-career]");
    if (!btn) return;
    haptic(6);
    const key = btn.getAttribute("data-career");
    $$(".seg-btn", careerSeg).forEach((b) => {
      const act = b === btn;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    positionThumb(careerSeg, ".seg-thumb", btn);
    Object.entries(careerPanes).forEach(([k, el]) => {
      if (!el) return;
      el.hidden = k !== key;
      if (k === key) {
        $$(".reveal", el).forEach((r) => r.classList.add("in"));
        if (k === "edu") {
          $$("[data-count]", el).forEach((c) => animateCounter(c, 850));
          requestAnimationFrame(() => $("#edu-bar")?.classList.add("filled"));
        }
      }
    });
  });
  enableThumbScrub(careerSeg, ".seg-thumb", ".seg-btn", (el) => el.click());

  const podiumGrid = $("#podium-grid");
  const honorsRibbon = $("#honors-ribbon");
  if (podiumGrid && honorsRibbon && Array.isArray(DATA.leadershipAndAwards)) {
    const awards = DATA.leadershipAndAwards;
    // Podium order: Left = 1st Place Technovations, Center = ₹30K TOI Runner-Up (Elevated), Right = YouTube @Gsa-3
    const podiumEntries = [
      { idx: 1, label: "Gold · 1st Place", metric: "#1", iconName: "award", color: "var(--amber)", bg: "var(--amber-soft)", center: false },
      { idx: 0, label: "National 2nd Runner-Up", metric: "₹30,000", count: { n: 30000, pre: "₹", suf: "" }, iconName: "trophy", color: "#b45309", bg: "var(--amber-soft)", center: true },
      { idx: 2, label: "Creator · @Gsa-3", metric: "100K+", count: { n: 100, pre: "", suf: "K+ Views" }, iconName: "play", color: "#ff0033", bg: "var(--rose-soft)", center: false }
    ];

    podiumGrid.innerHTML = podiumEntries
      .map((pe) => {
        const a = awards[pe.idx];
        if (!a) return "";
        const linked = a.certId || null;
        const btnHtml = linked
          ? `<button class="btn btn-glass btn-sm rubber" type="button" data-cert-id="${linked}">Certificate</button>`
          : a.externalUrl
          ? `<a class="btn btn-glass btn-sm rubber" href="${a.externalUrl}" target="_blank" rel="noopener"><span>Open @Gsa-3</span>${icon("arrowUpRight", 13)}</a>`
          : "";
        const metricHtml = pe.count
          ? `<div class="podium-metric" data-count="${pe.count.n}" data-prefix="${pe.count.pre}" data-suffix="${pe.count.suf}">${pe.metric}</div>`
          : `<div class="podium-metric" style="color:var(--ink);">${pe.metric}</div>`;
        return `
        <article class="glass glass-strong podium-card rubber ${pe.center ? "podium-center" : ""}">
          <div>
            <div class="honor-top">
              <span class="podium-rank" style="color:${pe.color};">${pe.label}</span>
              <span class="honor-icon" style="background:${pe.bg};color:${pe.color};">${icon(pe.iconName, 16)}</span>
            </div>
            <div style="margin-top:0.55rem;">${metricHtml}</div>
            <h3 class="podium-title" style="margin-top:0.3rem;">${a.title.split("—")[0].trim()}</h3>
            <div class="honor-org">${a.org}</div>
            <p class="honor-desc">${a.desc}</p>
          </div>
          <div class="honor-foot">
            <span style="font-size:0.72rem;font-weight:700;color:var(--ink-tertiary);">${a.date}</span>
            ${btnHtml}
          </div>
        </article>`;
      })
      .join("");

    const ribbonIcons = [
      { idx: 3, ic: "rocket", bg: "var(--indigo-soft)", col: "var(--indigo)", match: "Wispa AI — SVBIT SSIP" },
      { idx: 4, ic: "cloud", bg: "var(--accent-soft)", col: "var(--accent)", cert: "genai-exchange" },
      { idx: 5, ic: "award", bg: "var(--mint-soft)", col: "var(--mint)", cert: "technolympics-2nd" },
      { idx: 6, ic: "gradCap", bg: "var(--amber-soft)", col: "var(--amber)", match: "GTU Diploma" },
      { idx: 7, ic: "globe", bg: "var(--accent-soft)", col: "var(--accent)", cert: "gsa-2026" }
    ];

    honorsRibbon.innerHTML = ribbonIcons
      .map((ri) => {
        const a = awards[ri.idx];
        if (!a) return "";
        const linked = ri.cert || findCred(ri.match)?.id;
        return `
        <article class="glass ribbon-card rubber">
          <div>
            <div class="honor-top">
              <span class="chip" style="font-size:0.64rem;padding:0.18rem 0.52rem;">${a.highlight}</span>
              <span class="honor-icon" style="width:28px;height:28px;background:${ri.bg};color:${ri.col};">${icon(ri.ic, 14)}</span>
            </div>
            <h3 class="honor-title">${a.title.split("—")[0].trim()}</h3>
            <div class="honor-org" style="font-size:0.71rem;">${a.org.split("·")[0].trim()}</div>
          </div>
          <div class="honor-foot" style="padding-top:0.45rem;">
            <span style="font-size:0.68rem;font-weight:700;color:var(--ink-tertiary);">${a.date}</span>
            ${linked ? `<button class="btn btn-glass btn-sm rubber" style="min-height:28px;padding:0 0.65rem;font-size:0.7rem;" type="button" data-cert-id="${linked}">View</button>` : ""}
          </div>
        </article>`;
      })
      .join("");
  }

  // Floating Glass Spine Internships
  const expGrid = $("#exp-grid");
  const expMatches = ["Ascendant Globalcredit", "YuvaIntern", "PING Digital Broadcast", "Talrop RISA Xchange", "Webito Infotech", "iClerisy Technologies"];
  if (expGrid && Array.isArray(DATA.experiences)) {
    expGrid.insertAdjacentHTML(
      "beforeend",
      DATA.experiences
        .map((e, i) => {
          const match = findCred(expMatches[i]);
          return `
          <article class="glass exp-card rubber">
            <div>
              <div class="honor-top">
                <span class="chip chip-accent">${e.badge}</span>
                <span style="font-size:0.7rem;font-weight:700;color:var(--ink-tertiary);white-space:nowrap;">${e.period.replace(/\s*\([^)]*\)/, "")}</span>
              </div>
              <h3 class="honor-title">${e.role}</h3>
              <div class="honor-org">${e.org}</div>
              <p class="honor-desc">${e.highlights[0] || ""}</p>
            </div>
            <div class="honor-foot">
              <span style="font-size:0.71rem;font-weight:600;color:var(--ink-tertiary);">${e.tags.slice(0, 2).join(" · ")}</span>
              ${match ? `<button class="btn btn-glass btn-sm rubber" type="button" data-cert-id="${match.id}">Letter</button>` : ""}
            </div>
          </article>`;
        })
        .join("")
    );
  }

  // ─── 06 · 3D CERTIFICATE COVERFLOW (ONLY — 1:1 SWIPE + SPRING FLICK) ───
  const cfStage = $("#cf-stage");
  const cfPrevBtn = $("#cf-prev");
  const cfNextBtn = $("#cf-next");
  const cfDots = $("#cf-dots");
  const cfCounter = $("#cf-counter");
  const cfMetaBar = $("#cf-meta-bar");
  const certFilters = $("#cert-filters");
  const certSearch = $("#cert-search");
  const filterDefs = [
    { k: "all", label: "All" },
    { k: "leadership", label: "Awards" },
    { k: "internship", label: "Letters" },
    { k: "cyber-cloud", label: "Security & Cloud" },
    { k: "ai-data", label: "AI & Data" },
    { k: "web-mobile", label: "Web & Mobile" }
  ];

  let certCat = "all";
  let certQuery = "";
  let cfItems = allCredentials.slice();
  let cfPos = 0;
  let cfVel = 0;
  let cfTarget = 0;
  let cfSpringRaf = null;
  let cfSlides = [];

  if (certFilters) {
    certFilters.innerHTML = filterDefs
      .map((f) => {
        const cnt = f.k === "all" ? allCredentials.length : allCredentials.filter((c) => c.category === f.k).length;
        return `<button class="pill-btn rubber ${f.k === "all" ? "active" : ""}" type="button" data-cat="${f.k}">${f.label} (${cnt})</button>`;
      })
      .join("");
  }

  let lastCfHapticIdx = -1;

  function wrapDelta(i, pos, len) {
    let d = i - pos;
    if (len >= 5) {
      const half = len / 2;
      while (d > half) d -= len;
      while (d < -half) d += len;
    }
    return d;
  }

  function paintCoverflow() {
    const len = cfItems.length;
    if (!len) return;
    const vw = cfStage?.clientWidth || 600;
    const spread = Math.min(vw * 0.44, 290);
    const mobile = vw < 540;
    const tilt = Math.max(-5.5, Math.min(5.5, -cfVel * 0.85));
    const stretch = Math.min(0.055, Math.abs(cfVel) * 0.012);
    cfSlides.forEach((el, i) => {
      const d = wrapDelta(i, cfPos, len);
      const ad = Math.abs(d);
      if (ad > 2.65) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.style.transform = `translate3d(${Math.sign(d) * spread * 1.9}px, 0, -240px) scale(0.62)`;
        return;
      }
      const tx = d * (mobile ? spread * 0.92 : spread);
      const tz = -Math.min(ad, 2.5) * 95;
      const ry = Math.max(-34, Math.min(34, -d * 22));
      const rz = ad < 0.8 ? tilt * (1 - ad) * 0.65 : 0;
      const sc = 1 - Math.min(ad, 2.5) * 0.17;
      const sx = sc * (1 + stretch);
      const sy = sc * (1 - stretch * 0.45);
      const op = ad < 0.05 ? 1 : Math.max(0.18, 1 - ad * 0.34);
      el.style.zIndex = String(Math.round(30 - ad * 10));
      el.style.opacity = op.toFixed(3);
      el.style.pointerEvents = ad < 1.9 ? "auto" : "none";
      el.style.transform = `translate3d(${tx.toFixed(1)}px, 0, ${tz.toFixed(1)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(2)}deg)`;
    });
  }

  function updateCfMeta() {
    const len = cfItems.length;
    if (!len) {
      if (cfMetaBar) cfMetaBar.innerHTML = `<div style="color:var(--ink-tertiary);font-size:0.86rem;">No matching credentials.</div>`;
      if (cfDots) cfDots.innerHTML = "";
      if (cfCounter) cfCounter.textContent = "0 / 0";
      return;
    }
    const idx = ((Math.round(cfTarget) % len) + len) % len;
    const item = cfItems[idx];
    if (cfCounter) cfCounter.textContent = `${idx + 1} / ${len}`;
    if (cfDots) {
      const dotCount = Math.min(len, 7);
      const activeDot = len <= 7 ? idx : Math.round((idx / Math.max(1, len - 1)) * 6);
      cfDots.innerHTML = Array.from({ length: dotCount }, (_, di) => `<span class="cf-dot ${di === activeDot ? "active" : ""}"></span>`).join("");
    }
    if (cfMetaBar) {
      cfMetaBar.innerHTML = `
        <div class="cf-info">
          <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
            <span class="chip chip-accent">${item.issuer}</span>
            <span style="font-size:0.73rem;font-weight:700;color:var(--ink-tertiary);">${item.date}</span>
          </div>
          <div class="cf-title">${item.title}</div>
        </div>
        <div style="display:flex;gap:0.42rem;align-items:center;flex-shrink:0;">
          <button class="btn btn-glass btn-sm rubber" type="button" id="cf-zoom-btn">${icon("zoom", 14)}<span>Zoom</span></button>
          <a class="btn btn-primary btn-sm rubber" href="${encodeURI(item.pdf)}" target="_blank" rel="noopener"><span>Open</span>${icon("arrowUpRight", 13)}</a>
        </div>
      `;
    }
  }

  function stopSpring() { if (cfSpringRaf) { cancelAnimationFrame(cfSpringRaf); cfSpringRaf = null; } }

  function animateSpringTo(target, initialVel = 0, bouncy = false) {
    stopSpring();
    const len = cfItems.length;
    if (!len) return;
    cfTarget = len >= 5 ? target : Math.max(0, Math.min(len - 1, target));
    updateCfMeta();
    if (prefersReduced) { cfPos = ((cfTarget % len) + len) % len; cfVel = 0; paintCoverflow(); return; }
    const response = bouncy ? 0.34 : 0.38;
    const dampingRatio = bouncy ? 0.78 : 1.0;
    const omega = (2 * Math.PI) / response;
    const k = omega * omega;
    const c = 2 * dampingRatio * omega;
    cfVel = initialVel;
    let lastT = performance.now();
    function tick(now) {
      const dt = Math.min(0.032, (now - lastT) / 1000);
      lastT = now;
      const diff = cfTarget - cfPos;
      cfVel += (k * diff - c * cfVel) * dt;
      cfPos += cfVel * dt;
      paintCoverflow();
      if (Math.abs(diff) < 0.002 && Math.abs(cfVel) < 0.006) {
        cfPos = ((cfTarget % len) + len) % len;
        cfTarget = cfPos;
        cfVel = 0;
        paintCoverflow();
        cfSpringRaf = null;
        return;
      }
      cfSpringRaf = requestAnimationFrame(tick);
    }
    cfSpringRaf = requestAnimationFrame(tick);
  }

  function buildCoverflow() {
    stopSpring();
    const q = certQuery.trim().toLowerCase();
    cfItems = allCredentials.filter((c) => {
      const cm = certCat === "all" || c.category === certCat;
      const qm = !q || c.title.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q);
      return cm && qm;
    });
    if (!cfStage) return;
    $$(".cf-slide", cfStage).forEach((el) => el.remove());
    cfSlides = cfItems.map((item, i) => {
      const div = document.createElement("div");
      div.className = "cf-slide";
      div.setAttribute("data-slide-idx", String(i));
      div.setAttribute("role", "button");
      div.setAttribute("tabindex", "0");
      div.setAttribute("aria-label", item.title);
      div.innerHTML = `<img src="${item.preview}" alt="${item.title}" loading="eager" decoding="async" draggable="false" />`;
      cfStage.appendChild(div);
      return div;
    });
    cfPos = 0; cfTarget = 0; cfVel = 0;
    paintCoverflow();
    updateCfMeta();
  }

  if (cfStage) {
    let dragging = false, pointerId = null, axisLocked = null, startX = 0, startY = 0, startPos = 0, moved = false, pressedSlide = null, history = [];
    cfStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".cf-nav-arrow") || !cfItems.length) return;
      stopSpring();
      cfVel = 0;
      dragging = true; moved = false; axisLocked = null; pointerId = e.pointerId;
      startX = e.clientX; startY = e.clientY; startPos = cfPos;
      pressedSlide = e.target.closest?.(".cf-slide") || null;
      history = [{ x: e.clientX, t: performance.now() }];
      cfStage.classList.add("dragging");
      try { cfStage.setPointerCapture(pointerId); } catch {}
    });
    cfStage.addEventListener("pointermove", (e) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!axisLocked) {
        if (Math.hypot(dx, dy) < 8) return;
        axisLocked = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        if (axisLocked === "y") { dragging = false; cfStage.classList.remove("dragging"); return; }
      }
      moved = true;
      const slideW = Math.min((cfStage.clientWidth || 360) * 0.65, 290);
      let nextPos = startPos - dx / slideW;
      const len = cfItems.length;
      if (len < 5) {
        if (nextPos < 0) nextPos = -rubberband(-nextPos, 1.2);
        else if (nextPos > len - 1) nextPos = (len - 1) + rubberband(nextPos - (len - 1), 1.2);
      }
      cfPos = nextPos;
      const liveIdx = ((Math.round(cfPos) % len) + len) % len;
      if (liveIdx !== lastCfHapticIdx) { lastCfHapticIdx = liveIdx; haptic(4); }
      const now = performance.now();
      history.push({ x: e.clientX, t: now });
      while (history.length > 6 || (history.length > 2 && now - history[0].t > 120)) history.shift();
      if (history.length >= 2) {
        const a = history[0], b = history[history.length - 1];
        const dt = (b.t - a.t) / 1000;
        if (dt > 0.008) cfVel = Math.max(-6, Math.min(6, -((b.x - a.x) / slideW) / dt));
      }
      paintCoverflow();
    });
    function endDrag(e) {
      if (!dragging || (e.pointerId !== undefined && e.pointerId !== pointerId)) return;
      dragging = false;
      cfStage.classList.remove("dragging");
      const len = cfItems.length;
      if (!len) return;
      if (!moved) {
        const slideEl = pressedSlide || document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".cf-slide");
        pressedSlide = null;
        if (slideEl) {
          const clicked = Number(slideEl.getAttribute("data-slide-idx"));
          const curIdx = ((Math.round(cfTarget) % len) + len) % len;
          if (clicked === curIdx) openCertModal(cfItems[curIdx].id, cfItems);
          else animateSpringTo(cfPos + wrapDelta(clicked, cfPos, len), 0, false);
        } else animateSpringTo(Math.round(cfPos), 0, false);
        return;
      }
      pressedSlide = null;
      let velSlides = 0;
      if (history.length >= 2) {
        const a = history[0], b = history[history.length - 1];
        const dt = (b.t - a.t) / 1000;
        const slideW = Math.min((cfStage.clientWidth || 360) * 0.65, 290);
        if (dt > 0.008) velSlides = -((b.x - a.x) / slideW) / dt;
      }
      // Apple exponential momentum projection (decelerationRate = 0.992)
      const decel = 0.992;
      const projected = cfPos + ((velSlides / 1000) * decel / (1 - decel)) * 1.4;
      let snap = Math.round(projected);
      const base = Math.round(startPos);
      if (snap === base && Math.abs(velSlides) > 1.05) snap = base + Math.sign(velSlides);
      animateSpringTo(snap, velSlides, Math.abs(velSlides) > 0.65);
    }
    cfStage.addEventListener("pointerup", endDrag);
    cfStage.addEventListener("pointercancel", endDrag);
    cfStage.setAttribute("tabindex", "0");
    cfStage.addEventListener("keydown", (e) => {
      if (!cfItems.length) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); haptic(5); animateSpringTo(Math.round(cfTarget) - 1, 0, true); }
      else if (e.key === "ArrowRight") { e.preventDefault(); haptic(5); animateSpringTo(Math.round(cfTarget) + 1, 0, true); }
    });
    let wheelTimer = null;
    cfStage.addEventListener("wheel", (e) => {
      if (!cfItems.length || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      stopSpring();
      const slideW = Math.min((cfStage.clientWidth || 360) * 0.65, 290);
      cfPos += e.deltaX / (slideW * 1.15);
      cfVel = Math.max(-4, Math.min(4, e.deltaX / 90));
      paintCoverflow();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => { animateSpringTo(Math.round(cfPos), cfVel * 0.35, true); }, 95);
    }, { passive: false });
  }

  cfPrevBtn?.addEventListener("click", () => { if (!cfItems.length) return; haptic(5); pulseArrow(cfPrevBtn, -1); animateSpringTo(Math.round(cfTarget) - 1, 0, true); });
  cfNextBtn?.addEventListener("click", () => { if (!cfItems.length) return; haptic(5); pulseArrow(cfNextBtn, 1); animateSpringTo(Math.round(cfTarget) + 1, 0, true); });
  cfMetaBar?.addEventListener("click", (e) => {
    if (!e.target.closest("#cf-zoom-btn") || !cfItems.length) return;
    const idx = ((Math.round(cfTarget) % cfItems.length) + cfItems.length) % cfItems.length;
    openCertModal(cfItems[idx].id, cfItems);
  });
  certFilters?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    $$(".pill-btn", certFilters).forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    certCat = b.getAttribute("data-cat");
    buildCoverflow();
  });
  certSearch?.addEventListener("input", (e) => { certQuery = e.target.value; buildCoverflow(); });
  window.addEventListener("resize", () => requestAnimationFrame(paintCoverflow));
  buildCoverflow();

  // ─── MODAL (SPRING POP + 1:1 SWIPE-DOWN DISMISS) ───
  const modalBg = $("#detail-modal");
  const modalDialog = $("#modal-dialog");
  const modalHead = $("#modal-head");
  const modalEye = $("#modal-eyebrow");
  const modalTitle = $("#modal-title");
  const modalBody = $("#modal-body");
  const modalClose = $("#modal-close");
  const modalPrev = $("#modal-prev");
  const modalNext = $("#modal-next");
  let modalOpener = null, modalNav = null, modalY = 0;

  function openModal(eye, title, html, nav = null) {
    if (!modalBg) return;
    if (!modalBg.classList.contains("open")) modalOpener = document.activeElement;
    modalNav = nav;
    modalY = 0;
    if (modalPrev && modalNext) { modalPrev.hidden = !nav; modalNext.hidden = !nav; }
    modalEye.textContent = eye;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBg.removeAttribute("inert");
    modalBg.setAttribute("aria-hidden", "false");
    modalBg.classList.add("open");
    modalBg.style.opacity = "";
    if (modalDialog && !prefersReduced) {
      springAnimate(modalDialog, {
        from: 0, to: 1, velocity: 0, response: 0.36, damping: 0.72,
        onUpdate: (t) => {
          const sc = 0.92 + 0.08 * t;
          const ty = 22 * (1 - t);
          modalDialog.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
          modalDialog.style.opacity = String(Math.max(0, Math.min(1, t * 1.4)));
        },
        onDone: () => {
          modalDialog.style.transform = "";
          modalDialog.style.opacity = "";
        }
      });
    }
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal(velY = 0) {
    if (!modalBg) return;
    if (modalBg.contains(document.activeElement)) document.activeElement.blur();
    modalNav = null;
    if (modalDialog && !prefersReduced && modalBg.classList.contains("open")) {
      springAnimate(modalDialog, {
        from: modalY, to: 260, velocity: velY, response: 0.28, damping: 0.92,
        onUpdate: (y) => {
          modalY = y;
          const p = Math.max(0, Math.min(1, 1 - y / 260));
          modalDialog.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${(0.92 + 0.08 * p).toFixed(4)})`;
          modalDialog.style.opacity = String(p);
          modalBg.style.opacity = String(p);
        },
        onDone: () => {
          modalBg.classList.remove("open");
          modalBg.setAttribute("aria-hidden", "true");
          modalBg.setAttribute("inert", "");
          modalBg.style.opacity = "";
          modalDialog.style.transform = "";
          modalDialog.style.opacity = "";
          modalY = 0;
        }
      });
    } else {
      modalBg.classList.remove("open");
      modalBg.setAttribute("aria-hidden", "true");
      modalBg.setAttribute("inert", "");
      modalBg.style.opacity = "";
      if (modalDialog) { modalDialog.style.transform = ""; modalDialog.style.opacity = ""; }
      modalY = 0;
    }
    document.body.style.overflow = "";
    if (modalOpener && typeof modalOpener.focus === "function" && modalOpener.offsetParent !== null) modalOpener.focus();
  }

  if (modalHead && modalDialog && modalBg) {
    let mDrag = false, mId = null, mStartY = 0, mHist = [];
    modalHead.addEventListener("pointerdown", (e) => {
      if (!modalBg.classList.contains("open") || e.target.closest("button")) return;
      const prev = activeSprings.get(modalDialog);
      if (prev) cancelAnimationFrame(prev);
      mDrag = true; mId = e.pointerId; mStartY = e.clientY - modalY;
      mHist = [{ y: e.clientY, t: performance.now() }];
      modalDialog.classList.add("is-dragging");
      try { modalHead.setPointerCapture(mId); } catch {}
    });
    modalHead.addEventListener("pointermove", (e) => {
      if (!mDrag || e.pointerId !== mId) return;
      const raw = e.clientY - mStartY;
      modalY = raw < 0 ? -rubberband(-raw, 60, 0.35) : raw;
      const p = Math.max(0.25, Math.min(1, 1 - modalY / 420));
      modalDialog.style.transform = `translate3d(0, ${modalY.toFixed(1)}px, 0) scale(${(0.95 + 0.05 * p).toFixed(4)})`;
      modalBg.style.opacity = String(p);
      mHist.push({ y: e.clientY, t: performance.now() });
      while (mHist.length > 5) mHist.shift();
    });
    function endModalDrag(e) {
      if (!mDrag || (e.pointerId !== undefined && e.pointerId !== mId)) return;
      mDrag = false;
      modalDialog.classList.remove("is-dragging");
      let vel = 0;
      if (mHist.length >= 2) {
        const a = mHist[0], b = mHist[mHist.length - 1];
        const dt = (b.t - a.t) / 1000;
        if (dt > 0.008) vel = (b.y - a.y) / dt;
      }
      if (modalY > 105 || vel > 480) { haptic(6); closeModal(vel); }
      else {
        springAnimate(modalDialog, {
          from: modalY, to: 0, velocity: vel, response: 0.34, damping: 0.66,
          onUpdate: (y) => {
            modalY = y;
            modalDialog.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
            modalBg.style.opacity = String(Math.max(0.4, Math.min(1, 1 - y / 420)));
          },
          onDone: () => { modalY = 0; modalDialog.style.transform = ""; modalBg.style.opacity = ""; }
        });
      }
    }
    modalHead.addEventListener("pointerup", endModalDrag);
    modalHead.addEventListener("pointercancel", endModalDrag);
  }

  function openProjectModal(id) {
    const idx = DATA.featuredProjects.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const p = DATA.featuredProjects[idx];
    openModal(
      `${p.categoryLabel} · ${p.year}`,
      p.title,
      `<div class="modal-case-grid">
        <div>
          <img src="${p.image}" alt="${p.title}" style="width:100%;border-radius:16px;border:1px solid var(--glass-hairline);max-height:240px;object-fit:cover;object-position:top;margin-bottom:0.85rem;" />
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-bottom:0.9rem;">${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
            ${p.liveUrl ? `<a class="btn btn-primary btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener"><span>Open Site</span>${icon("arrowUpRight", 13)}</a>` : ""}
            ${p.repoUrl ? `<a class="btn btn-glass btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener"><span>Code</span>${icon("arrowUpRight", 13)}</a>` : ""}
          </div>
        </div>
        <div style="display:grid;gap:0.75rem;">
          <p style="font-size:0.89rem;color:var(--ink-secondary);line-height:1.5;">${p.summary}</p>
          <div style="padding:0.85rem;border-radius:14px;background:rgba(15,23,42,0.04);">
            <div style="font-size:0.69rem;font-weight:800;color:var(--amber);text-transform:uppercase;margin-bottom:0.2rem;">Problem</div>
            <p style="font-size:0.84rem;color:var(--ink-secondary);">${p.problem}</p>
          </div>
          <div style="padding:0.85rem;border-radius:14px;background:rgba(15,23,42,0.04);">
            <div style="font-size:0.69rem;font-weight:800;color:var(--accent);text-transform:uppercase;margin-bottom:0.2rem;">Architecture</div>
            <p style="font-size:0.84rem;color:var(--ink-secondary);">${p.architecture}</p>
          </div>
        </div>
      </div>`,
      { type: "project", idx }
    );
  }

  function openCertModal(id, list = allCredentials) {
    const idx = list.findIndex((c) => c.id === id);
    if (idx === -1) return;
    const c = list[idx];
    openModal(
      `${c.issuer} · ${c.date} (${idx + 1}/${list.length})`,
      c.title,
      `<img src="${c.preview}" alt="${c.title}" style="width:100%;max-height:62vh;object-fit:contain;border-radius:14px;background:#f8fafc;border:1px solid var(--glass-hairline);margin-bottom:0.9rem;" />
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.7rem;">
        <span style="font-size:0.76rem;font-weight:600;color:var(--ink-tertiary);">${c.credentialId}</span>
        <a class="btn btn-primary btn-sm" href="${encodeURI(c.pdf)}" target="_blank" rel="noopener"><span>Open File</span>${icon("arrowUpRight", 13)}</a>
      </div>`,
      { type: "cert", idx, list }
    );
  }

  function stepModal(delta) {
    if (!modalNav) return;
    if (modalNav.type === "project") {
      const len = DATA.featuredProjects.length;
      openProjectModal(DATA.featuredProjects[(modalNav.idx + delta + len) % len].id);
    } else if (modalNav.type === "cert") {
      const l = modalNav.list;
      openCertModal(l[(modalNav.idx + delta + l.length) % l.length].id, l);
    }
  }

  modalClose?.addEventListener("click", () => closeModal(0));
  modalPrev?.addEventListener("click", () => stepModal(-1));
  modalNext?.addEventListener("click", () => stepModal(1));
  modalBg?.addEventListener("click", (e) => { if (e.target === modalBg) closeModal(0); });

  document.addEventListener("click", (e) => {
    const pBtn = e.target.closest("[data-project-id]");
    if (pBtn) return openProjectModal(pBtn.getAttribute("data-project-id"));
    const cBtn = e.target.closest("[data-cert-id]");
    if (cBtn) return openCertModal(cBtn.getAttribute("data-cert-id"), allCredentials);
    const mBtn = e.target.closest("[data-cert-match]");
    if (mBtn) { const f = findCred(mBtn.getAttribute("data-cert-match")); if (f) openCertModal(f.id, allCredentials); return; }
    const em = e.target.closest("[data-embed-url]");
    if (em) {
      const url = em.getAttribute("data-embed-url");
      const title = em.getAttribute("data-embed-title") || "Live Preview";
      openModal(
        `Live Site · ${new URL(url).hostname}`,
        title,
        `<div class="modal-iframe-wrap"><iframe src="${url}" title="${title}" loading="eager" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe></div>
         <div style="display:flex;justify-content:flex-end;"><a class="btn btn-primary btn-sm" href="${url}" target="_blank" rel="noopener"><span>Open Full Tab</span>${icon("arrowUpRight", 13)}</a></div>`
      );
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (island?.classList.contains("is-open")) setIsland(false);
      if (modalBg?.classList.contains("open")) closeModal(0);
      if (mobileSheet?.classList.contains("open")) setSheet(false);
      return;
    }
    if (modalBg?.classList.contains("open") && modalNav) {
      if (e.key === "ArrowLeft") { e.preventDefault(); stepModal(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepModal(1); }
    }
  });

  // ─── SCROLL REVEALS ───
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const rio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -20px 0px" });
    reveals.forEach((el) => rio.observe(el));
    window.addEventListener("hashchange", () => {
      const t = location.hash ? $(location.hash) : null;
      if (t) $$(".reveal", t).forEach((el) => el.classList.add("in"));
    });
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // ─── FLOATING SCIENCE, TECH, CODE, VECTOR ART & PORTFOLIO UNIVERSE (60FPS) ───
  const bgCanvas = $("#bg-constellation");
  if (bgCanvas && !prefersReduced) {
    const ctx = bgCanvas.getContext("2d", { alpha: true });
    if (ctx) {
      let cw = 0, ch = 0, dpr = 1;
      const nodes = [];
      const floaters = [];
      const colors = ["rgba(0, 113, 227, ", "rgba(94, 92, 230, ", "rgba(15, 163, 124, ", "rgba(217, 119, 6, "];
      const artKinds = ["atom", "dna", "chip", "cloud", "shield", "hex", "git", "term", "wave", "rocket", "gear", "brackets"];
      const codeAndScience = [
        "async def", "SHA-256", "AI.agent()", "TypeScript", "React.tsx", "Node.js",
        "Python 3.12", "git push", "TLS 1.3", "IAM.auth()", "0x7F", "O(log n)",
        "await llm()", "HTTP/3", "Docker", "REST API", "E = mc²", "F = ma",
        "∇ × B", "λ = h/p", "ΔS ≥ 0", "π ≈ 3.14", "e^(iπ)+1=0", "∑ i²",
        "H₂O", "60 Hz", "Aryan Patel", "ForbTech", "SVBIT", "Cloud",
        "SecOps", "Cyber", "SEO", "Algo", "@Gsa-3", "< />", "{ }", "01101"
      ];
      const pointer = { x: -9999, y: -9999, active: false };
      let scrollImpulse = 0;
      let lastSy = window.scrollY || 0;
      let bgRaf = null;

      function makeFloater(i) {
        const isArt = i % 3 !== 0;
        const depth = 0.45 + Math.random() * 0.8;
        return {
          isArt,
          kind: artKinds[i % artKinds.length],
          text: codeAndScience[i % codeAndScience.length],
          x: Math.random() * cw,
          y: Math.random() * ch,
          vx: (Math.random() - 0.5) * 0.36 * depth,
          vy: (Math.random() - 0.5) * 0.32 * depth - 0.06,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.006,
          size: (isArt ? 10 + Math.random() * 9 : 10 + Math.random() * 3) * depth,
          alpha: 0.14 + depth * 0.12,
          ci: i % colors.length,
          depth
        };
      }

      function drawVectorArt(kind, s) {
        ctx.beginPath();
        if (kind === "atom") {
          ctx.arc(0, 0, s * 0.18, 0, Math.PI * 2);
          ctx.fill();
          for (let a = 0; a < 3; a++) {
            ctx.save();
            ctx.rotate((a * Math.PI) / 3);
            ctx.beginPath();
            ctx.ellipse(0, 0, s * 0.85, s * 0.32, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        } else if (kind === "dna") {
          for (let k = -2; k <= 2; k++) {
            const yy = k * s * 0.32;
            const xx = Math.sin(k * 0.9) * s * 0.42;
            ctx.moveTo(-xx, yy);
            ctx.lineTo(xx, yy);
          }
          ctx.stroke();
        } else if (kind === "chip") {
          const r = s * 0.48;
          ctx.rect(-r, -r, r * 2, r * 2);
          for (let p = -1; p <= 1; p++) {
            const off = p * r * 0.55;
            ctx.moveTo(off, -r); ctx.lineTo(off, -r * 1.45);
            ctx.moveTo(off, r); ctx.lineTo(off, r * 1.45);
            ctx.moveTo(-r, off); ctx.lineTo(-r * 1.45, off);
            ctx.moveTo(r, off); ctx.lineTo(r * 1.45, off);
          }
          ctx.stroke();
        } else if (kind === "cloud") {
          ctx.arc(-s * 0.25, s * 0.1, s * 0.34, Math.PI * 0.5, Math.PI * 1.5);
          ctx.arc(s * 0.05, -s * 0.15, s * 0.4, Math.PI, Math.PI * 2);
          ctx.arc(s * 0.38, s * 0.1, s * 0.3, -Math.PI * 0.5, Math.PI * 0.5);
          ctx.closePath();
          ctx.stroke();
        } else if (kind === "shield") {
          ctx.moveTo(0, -s * 0.78);
          ctx.lineTo(s * 0.62, -s * 0.45);
          ctx.lineTo(s * 0.52, s * 0.25);
          ctx.lineTo(0, s * 0.82);
          ctx.lineTo(-s * 0.52, s * 0.25);
          ctx.lineTo(-s * 0.62, -s * 0.45);
          ctx.closePath();
          ctx.stroke();
        } else if (kind === "hex") {
          for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3;
            const px = Math.cos(a) * s * 0.72, py = Math.sin(a) * s * 0.72;
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.stroke();
        } else if (kind === "git") {
          ctx.moveTo(-s * 0.3, -s * 0.6); ctx.lineTo(-s * 0.3, s * 0.6);
          ctx.moveTo(-s * 0.3, 0); ctx.quadraticCurveTo(s * 0.3, 0, s * 0.35, -s * 0.45);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(-s * 0.3, -s * 0.6, s * 0.14, 0, Math.PI * 2);
          ctx.arc(-s * 0.3, s * 0.6, s * 0.14, 0, Math.PI * 2);
          ctx.arc(s * 0.35, -s * 0.45, s * 0.14, 0, Math.PI * 2);
          ctx.fill();
        } else if (kind === "term") {
          ctx.moveTo(-s * 0.55, -s * 0.35); ctx.lineTo(-s * 0.15, 0); ctx.lineTo(-s * 0.55, s * 0.35);
          ctx.moveTo(0, s * 0.35); ctx.lineTo(s * 0.55, s * 0.35);
          ctx.stroke();
        } else if (kind === "wave") {
          for (let w = -8; w <= 8; w++) {
            const wx = (w / 8) * s * 0.9;
            const wy = Math.sin((w / 8) * Math.PI * 1.5) * s * 0.4;
            if (w === -8) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
          }
          ctx.stroke();
        } else if (kind === "rocket") {
          ctx.moveTo(0, -s * 0.8);
          ctx.quadraticCurveTo(s * 0.45, -s * 0.2, s * 0.25, s * 0.5);
          ctx.lineTo(-s * 0.25, s * 0.5);
          ctx.quadraticCurveTo(-s * 0.45, -s * 0.2, 0, -s * 0.8);
          ctx.stroke();
        } else if (kind === "gear") {
          ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
          for (let g = 0; g < 6; g++) {
            const a = (g * Math.PI) / 3;
            ctx.moveTo(Math.cos(a) * s * 0.42, Math.sin(a) * s * 0.42);
            ctx.lineTo(Math.cos(a) * s * 0.72, Math.sin(a) * s * 0.72);
          }
          ctx.stroke();
        } else {
          ctx.moveTo(-s * 0.25, -s * 0.5); ctx.lineTo(-s * 0.6, 0); ctx.lineTo(-s * 0.25, s * 0.5);
          ctx.moveTo(s * 0.25, -s * 0.5); ctx.lineTo(s * 0.6, 0); ctx.lineTo(s * 0.25, s * 0.5);
          ctx.stroke();
        }
      }

      function resizeCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        cw = window.innerWidth;
        ch = window.innerHeight;
        bgCanvas.width = Math.floor(cw * dpr);
        bgCanvas.height = Math.floor(ch * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const nodeCount = cw < 680 ? 16 : 26;
        while (nodes.length < nodeCount) {
          nodes.push({
            x: Math.random() * cw,
            y: Math.random() * ch,
            vx: (Math.random() - 0.5) * 0.34,
            vy: (Math.random() - 0.5) * 0.34,
            r: 1.8 + Math.random() * 1.6,
            ci: nodes.length % colors.length
          });
        }
        if (nodes.length > nodeCount) nodes.length = nodeCount;

        const floaterCount = cw < 680 ? 58 : 115;
        while (floaters.length < floaterCount) floaters.push(makeFloater(floaters.length));
        if (floaters.length > floaterCount) floaters.length = floaterCount;
      }

      window.addEventListener("resize", resizeCanvas, { passive: true });
      window.addEventListener("pointermove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });
      window.addEventListener("pointerleave", () => { pointer.active = false; }, { passive: true });
      window.addEventListener("pointerdown", (e) => {
        const px = e.clientX, py = e.clientY;
        for (const n of nodes) {
          const dx = n.x - px, dy = n.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 170) {
            const push = ((170 - dist) / 170) * 1.65;
            n.vx += (dx / dist) * push;
            n.vy += (dy / dist) * push;
          }
        }
        for (const fl of floaters) {
          const dx = fl.x - px, dy = fl.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 150) {
            const push = ((150 - dist) / 150) * 1.1;
            fl.vx += (dx / dist) * push;
            fl.vy += (dy / dist) * push;
          }
        }
      }, { passive: true });
      window.addEventListener("scroll", () => {
        const sy = window.scrollY || 0;
        scrollImpulse = Math.max(-1.8, Math.min(1.8, (lastSy - sy) * 0.035));
        lastSy = sy;
      }, { passive: true });

      function tickConstellation() {
        if (document.hidden) { bgRaf = null; return; }
        ctx.clearRect(0, 0, cw, ch);

        const maxDist = cw < 680 ? 110 : 135;
        scrollImpulse *= 0.9;

        // 1. Update & draw 115+ floating science/tech/code vector arts & texts
        ctx.lineWidth = 1.25;
        ctx.textBaseline = "middle";
        for (const fl of floaters) {
          if (pointer.active) {
            const dx = fl.x - pointer.x, dy = fl.y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d > 8 && d < 120) {
              const rep = ((120 - d) / 120) * 0.025;
              fl.vx += (dx / d) * rep;
              fl.vy += (dy / d) * rep;
            }
          }
          fl.vx *= 0.992;
          fl.vy *= 0.992;
          if (Math.hypot(fl.vx, fl.vy) < 0.16) {
            fl.vx += (Math.random() - 0.5) * 0.02;
            fl.vy += (Math.random() - 0.5) * 0.02;
          }
          fl.x += fl.vx;
          fl.y += fl.vy + scrollImpulse * fl.depth;
          fl.rot += fl.vrot;

          if (fl.x < -30) fl.x = cw + 30;
          else if (fl.x > cw + 30) fl.x = -30;
          if (fl.y < -30) fl.y = ch + 30;
          else if (fl.y > ch + 30) fl.y = -30;

          const colStr = `${colors[fl.ci]}${fl.alpha.toFixed(2)})`;
          ctx.strokeStyle = colStr;
          ctx.fillStyle = colStr;
          ctx.save();
          ctx.translate(fl.x, fl.y);
          if (fl.isArt) {
            ctx.rotate(fl.rot);
            drawVectorArt(fl.kind, fl.size);
          } else {
            ctx.rotate(Math.sin(fl.rot) * 0.18);
            ctx.font = `700 ${Math.round(fl.size)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
            ctx.fillText(fl.text, 0, 0);
          }
          ctx.restore();
        }

        // 2. Magnetic constellation nodes & threads
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          if (pointer.active) {
            const dx = pointer.x - n.x, dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 14 && d < 165) {
              const pull = ((165 - d) / 165) * 0.022;
              n.vx += (dx / d) * pull;
              n.vy += (dy / d) * pull;
            }
          }
          n.vx *= 0.988;
          n.vy *= 0.988;
          if (Math.hypot(n.vx, n.vy) < 0.14) {
            n.vx += (Math.random() - 0.5) * 0.02;
            n.vy += (Math.random() - 0.5) * 0.02;
          }
          n.x += n.vx;
          n.y += n.vy + scrollImpulse;
          if (n.x < -10) n.x = cw + 10;
          else if (n.x > cw + 10) n.x = -10;
          if (n.y < -10) n.y = ch + 10;
          else if (n.y > ch + 10) n.y = -10;
        }

        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < maxDist) {
              const alpha = (1 - dist / maxDist) * 0.2;
              ctx.strokeStyle = `${colors[a.ci]}${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        for (const n of nodes) {
          ctx.fillStyle = `${colors[n.ci]}0.34)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }

        bgRaf = requestAnimationFrame(tickConstellation);
      }

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden && !bgRaf) bgRaf = requestAnimationFrame(tickConstellation);
      });

      resizeCanvas();
      bgRaf = requestAnimationFrame(tickConstellation);
    }
  }

  // ─── #6 · DEVICE-TILT / GYROSCOPE 3D CRYSTAL GLASS REFRACTION ───
  if (!prefersReduced) {
    const refractCards = $$(".hero-main-card, .podium-center");
    const glints = refractCards.map((card) => {
      const g = document.createElement("span");
      g.className = "crystal-glint";
      g.setAttribute("aria-hidden", "true");
      card.prepend(g);
      return { card, g };
    });

    if (glints.length) {
      let targetTx = 0, targetTy = 0, curTx = 0, curTy = 0, tiltRaf = null;

      function runTiltFrame() {
        curTx += (targetTx - curTx) * 0.1;
        curTy += (targetTy - curTy) * 0.1;

        for (const { card, g } of glints) {
          const shiftX = curTx * 46;
          const shiftY = curTy * 28;
          const rotDeg = curTx * 8;
          g.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotate(${rotDeg.toFixed(2)}deg)`;
          if (!card.classList.contains("is-springing") && !card.classList.contains("hero-in")) {
            const rx = (-curTy * 2.1).toFixed(2);
            const ry = (curTx * 2.4).toFixed(2);
            card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
          }
        }

        if (Math.abs(targetTx - curTx) > 0.002 || Math.abs(targetTy - curTy) > 0.002) {
          tiltRaf = requestAnimationFrame(runTiltFrame);
        } else {
          tiltRaf = null;
        }
      }

      function scheduleTilt(nx, ny) {
        targetTx = Math.max(-1, Math.min(1, nx));
        targetTy = Math.max(-1, Math.min(1, ny));
        if (!tiltRaf) tiltRaf = requestAnimationFrame(runTiltFrame);
      }

      window.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
        scheduleTilt(nx, ny);
      }, { passive: true });

      if (window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission !== "function") {
        window.addEventListener("deviceorientation", (e) => {
          if (e.gamma === null || e.beta === null) return;
          scheduleTilt(e.gamma / 32, (e.beta - 40) / 35);
        }, { passive: true });
      }
    }
  }

  // Kick off counters, scroll progress & sliding thumbs
  observeCounters(document);
  onScroll();
  requestAnimationFrame(syncAllThumbs);
  window.addEventListener("load", () => { syncAllThumbs(); onScroll(); });
})();
