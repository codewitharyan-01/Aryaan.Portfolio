/* ═══════════════════════════════════════════════════════════════════════
   PORTFOLIO KINETIC ENGINE — Aryan Patel (Apple Pro Studio Edition)
   3D Tilt Pass · 3D Certificate Coverflow (43 Real Previews) ·
   View Transitions · Scrollytelling · Timeline Spine · Modal Carousel
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // ─── CRISP SVG ICON REGISTRY ───
  function svgIcon(name, size = 15, cls = "btn-svg") {
    const icons = {
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
      arrowUpRight: '<line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>',
      chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
      chevronRight: '<polyline points="9 18 15 12 9 6"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      zoom: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
      copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M5 19l.8 2.2L8 22l-2.2.8L5 25l-.8-2.2L2 22l2.2-.8L5 19z"/>',
      activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
      globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
      cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
      zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
      trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
      award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
      rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
      cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
      gradCap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'
    };
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.arrowRight}</svg>`;
  }

  // ─── TOAST FEEDBACK ───
  const toastEl = $("#toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  // ─── COPY HANDLERS ───
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    const text = copyBtn.getAttribute("data-copy");
    if (navigator.clipboard && text) {
      navigator.clipboard.writeText(text).then(() => showToast("Copied: " + text));
    }
  });

  // ─── POINTER-GATED SPOTLIGHT SHEEN & 3D HERO PASS TILT ───
  const heroPass = $("#hero-pass");
  if (finePointer && !prefersReduced) {
    let spotRaf = null;
    let lastEvent = null;
    document.addEventListener("pointermove", (e) => {
      lastEvent = e;
      if (spotRaf) return;
      spotRaf = requestAnimationFrame(() => {
        const el = lastEvent.target?.closest?.(".card, .bento-tile");
        if (el) {
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
          el.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
        }
        spotRaf = null;
      });
    }, { passive: true });

    if (heroPass) {
      heroPass.addEventListener("pointermove", (e) => {
        const rect = heroPass.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroPass.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
      }, { passive: true });
      heroPass.addEventListener("pointerleave", () => {
        heroPass.style.transform = "";
      });
    }
  }

  // ─── THEME TOGGLE (OBSIDIAN DEFAULT + STUDIO LIGHT) ───
  const themeBtn = $("#theme-toggle");
  const sunIcon = $("#theme-icon-sun");
  const moonIcon = $("#theme-icon-moon");

  function setThemeDOM(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ap-studio-theme", next);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = next === "dark" ? "block" : "none";
      moonIcon.style.display = next === "light" ? "block" : "none";
    }
  }

  function applyTheme(theme, animate = false) {
    if (animate && !prefersReduced && typeof document.startViewTransition === "function") {
      document.startViewTransition(() => setThemeDOM(theme));
    } else {
      setThemeDOM(theme);
    }
  }

  applyTheme(localStorage.getItem("ap-studio-theme") || "dark", false);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "dark" ? "light" : "dark", true);
    });
  }

  // ─── HERO BENTO FOCUS FILTER ───
  const focusStrip = $("#hero-focus-strip");
  const bentoTiles = $$(".bento-overview .bento-tile");
  if (focusStrip) {
    focusStrip.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-focus]");
      if (!btn) return;
      const focus = btn.getAttribute("data-focus");
      $$(".focus-btn", focusStrip).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      bentoTiles.forEach((tile) => {
        if (focus === "all") {
          tile.classList.remove("is-dimmed", "is-focused");
          return;
        }
        const domains = (tile.getAttribute("data-domains") || "").split(/\s+/);
        const match = domains.includes(focus);
        tile.classList.toggle("is-focused", match);
        tile.classList.toggle("is-dimmed", !match);
      });
    });
  }

  // ─── ANIMATED STAT COUNT-UP ───
  const statEls = $$("[data-count-to]");
  if (!prefersReduced && "IntersectionObserver" in window && statEls.length) {
    const statIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          statIO.unobserve(el);
          const target = Number(el.getAttribute("data-count-to"));
          const prefix = el.getAttribute("data-prefix") || "";
          const suffix = el.getAttribute("data-suffix") || "";
          const start = performance.now();
          const duration = 680;

          function tick(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = Math.round(target * eased);
            el.textContent = `${prefix}${val.toLocaleString("en-IN")}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach((el) => statIO.observe(el));
  }

  // ─── LIVE IST CLOCK ───
  const clockPill = $("#ist-clock-pill");
  function updateClock() {
    if (!clockPill) return;
    try {
      const timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date());
      clockPill.textContent = `Gandhinagar · IST ${timeStr}`;
    } catch {
      clockPill.textContent = "Gandhinagar · IST";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  const yearEl = $("#year-now");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ─── SCROLL ENGINE (PROGRESS RAIL, CHAPTER HUD, TIMELINE SPINE) ───
  const scrollFill = $("#scroll-rail-fill");
  const navLinks = $$(".nav-link");
  const sections = $$("main section[id]");
  const chapterHud = $("#chapter-hud");
  const chapterHudLabel = $("#chapter-hud-label");
  const chapterTopBtn = $("#chapter-top-btn");
  const expSection = $("#experience");
  const timelineFill = $("#timeline-fill");

  const sectionNames = {
    story: "01 · Builder’s Story",
    automations: "02 · Architecture",
    work: "03 · Works & Repos",
    skills: "04 · Technical Skills",
    experience: "05 · Career & Awards",
    credentials: "06 · Certificates (43)",
    contact: "07 · Contact"
  };

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;

      if (scrollFill) scrollFill.style.transform = `scaleX(${ratio})`;

      let activeId = "";
      for (const sec of sections) {
        if (top >= sec.offsetTop - 180) activeId = sec.id;
      }
      for (const link of navLinks) {
        const href = link.getAttribute("href") || "";
        link.classList.toggle("active", activeId && href === `#${activeId}`);
      }

      if (chapterHud && chapterHudLabel) {
        chapterHud.classList.toggle("visible", top > 360);
        chapterHudLabel.textContent = sectionNames[activeId] || "Overview";
      }

      scrollTicking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (chapterTopBtn) {
    chapterTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  // ─── MOBILE DRAWER ───
  const drawer = $("#mobile-drawer");
  const openDrawerBtn = $("#open-drawer-btn");
  const closeDrawerBtn = $("#close-drawer-btn");
  let drawerOpener = null;

  function setDrawer(open) {
    if (!drawer) return;
    if (open) {
      drawerOpener = document.activeElement;
      drawer.removeAttribute("inert");
      drawer.setAttribute("aria-hidden", "false");
      drawer.classList.add("open");
      document.body.style.overflow = "hidden";
      closeDrawerBtn?.focus();
    } else {
      if (drawer.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      drawer.setAttribute("inert", "");
      document.body.style.overflow = "";
      if (drawerOpener && typeof drawerOpener.focus === "function" && drawerOpener.offsetParent !== null) {
        drawerOpener.focus();
      }
    }
  }

  if (openDrawerBtn) openDrawerBtn.addEventListener("click", () => setDrawer(true));
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", () => setDrawer(false));
  if (drawer) {
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  }

  // ─── ROLE-BASED CV SWITCHER ───
  const cvTabsEl = $("#cv-tabs");
  const cvBadgeEl = $("#cv-badge-line");
  const cvSummaryEl = $("#cv-summary-text");
  const cvHighlightsEl = $("#cv-highlights");
  const cvOpenBtn = $("#cv-open-btn");
  const cvDlBtn = $("#cv-dl-btn");

  function renderCVSwitcher(activeId = "software") {
    if (!cvTabsEl) return;
    cvTabsEl.innerHTML = DATA.cvTracks
      .map(
        (cv) => `<button class="cv-tab ${cv.id === activeId ? "active" : ""}" role="tab" aria-selected="${cv.id === activeId}" data-cv="${cv.id}" type="button">${cv.label.split(" ")[0]}</button>`
      )
      .join("");

    const selected = DATA.cvTracks.find((c) => c.id === activeId) || DATA.cvTracks[0];
    if (cvBadgeEl) cvBadgeEl.textContent = selected.badge;
    if (cvSummaryEl) cvSummaryEl.textContent = selected.summary;
    if (cvHighlightsEl && Array.isArray(selected.highlights)) {
      cvHighlightsEl.innerHTML = selected.highlights.map((h) => `<li>${h}</li>`).join("");
    }
    if (cvOpenBtn) cvOpenBtn.href = selected.file;
    if (cvDlBtn) cvDlBtn.href = selected.file;
  }

  if (cvTabsEl) {
    cvTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cv]");
      if (btn) renderCVSwitcher(btn.getAttribute("data-cv"));
    });
    renderCVSwitcher("software");
  }

  // ─── KINETIC STORYTELLING TIMELINE + EDITORIAL DECK ───
  const storyRail = $("#story-rail");
  const storyRailFill = $("#story-rail-fill");
  const storyDeck = $("#story-deck");
  let activeChapterIdx = 0;

  const chapterVisuals = [
    { icon: "gradCap", proofLabel: "Verify GTU Rank 1 Cert", certMatch: "GTU Diploma" },
    { icon: "layers", proofLabel: "Explore Live Projects", href: "#work" },
    { icon: "sparkles", proofLabel: "Inspect Wispa SSIP Letter", certMatch: "Wispa AI — SVBIT SSIP" },
    { icon: "shield", proofLabel: "Inspect 178h Singapore Letter", certMatch: "Ascendant Globalcredit" }
  ];

  function renderStoryDeck(idx = 0, animate = false) {
    if (!DATA.storyChapters || !storyRail || !storyDeck) return;
    const len = DATA.storyChapters.length;
    activeChapterIdx = ((idx % len) + len) % len;
    const ch = DATA.storyChapters[activeChapterIdx];
    const vis = chapterVisuals[activeChapterIdx] || chapterVisuals[0];

    if (storyRailFill) {
      storyRailFill.style.width = `${(activeChapterIdx / Math.max(1, len - 1)) * 100}%`;
    }

    storyRail.innerHTML = DATA.storyChapters
      .map((item, i) => {
        const iconName = (chapterVisuals[i] && chapterVisuals[i].icon) || "sparkles";
        const isActive = i === activeChapterIdx;
        const isPassed = i < activeChapterIdx;
        return `
        <button class="story-node ${isActive ? "active" : ""} ${isPassed ? "is-passed" : ""}" type="button" role="tab" aria-selected="${isActive}" data-story-idx="${i}">
          <span class="story-node-badge">${svgIcon(isPassed ? "check" : iconName, 17, "")}</span>
          <span class="story-node-num">CHAPTER ${item.num}</span>
          <span class="story-node-label">${item.tag.split("·")[1]?.trim() || item.tag}</span>
        </button>`;
      })
      .join("");

    const injectDeck = () => {
      const proofBtn = vis.certMatch
        ? `<button class="btn btn-primary btn-sm" type="button" data-cert-match="${vis.certMatch}"><span>${vis.proofLabel}</span>${svgIcon("arrowUpRight", 14)}</button>`
        : `<a class="btn btn-primary btn-sm" href="${vis.href || "#work"}"><span>${vis.proofLabel}</span>${svgIcon("arrowRight", 14)}</a>`;

      storyDeck.innerHTML = `
        <div class="story-deck-hero">
          <span class="story-deck-watermark" aria-hidden="true">${ch.num}</span>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
              <span class="pill pill-blue">${ch.tag}</span>
              <span class="story-deck-metric">${ch.metric}</span>
              <span class="mono" style="font-size:0.75rem;color:var(--text-dim);">${ch.metricLabel}</span>
            </div>
            <h3 class="story-deck-title" style="margin-top:0.55rem;">${ch.title}</h3>
            <p class="story-deck-summary" style="margin-top:0.35rem;">${ch.summary}</p>
          </div>
          <div class="story-deck-controls">
            <button class="btn btn-ghost btn-sm" type="button" id="story-prev-btn">${svgIcon("chevronLeft", 14)}<span>Prev</span></button>
            <button class="btn btn-ghost btn-sm" type="button" id="story-next-btn"><span>Next</span>${svgIcon("chevronRight", 14)}</button>
            ${proofBtn}
          </div>
        </div>
        <div class="story-inflections">
          ${ch.highlights
            .map(
              (h, hi) => `
            <div class="story-inflection-card">
              <span class="story-inflection-icon">${svgIcon("check", 14, "")}</span>
              <div>
                <div class="mono" style="font-size:0.66rem;color:var(--text-dim);margin-bottom:0.12rem;">STEP 0${hi + 1}</div>
                <div style="font-size:0.83rem;font-weight:500;color:var(--text);line-height:1.4;">${h}</div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      `;
    };

    if (animate && !prefersReduced) {
      storyDeck.classList.add("swapping");
      setTimeout(() => {
        injectDeck();
        storyDeck.classList.remove("swapping");
      }, 120);
    } else {
      injectDeck();
    }
  }

  if (DATA.storyChapters && storyRail && storyDeck) {
    renderStoryDeck(0, false);
    storyRail.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-story-idx]");
      if (btn) renderStoryDeck(Number(btn.getAttribute("data-story-idx")), true);
    });
    storyDeck.addEventListener("click", (e) => {
      if (e.target.closest("#story-prev-btn")) renderStoryDeck(activeChapterIdx - 1, true);
      else if (e.target.closest("#story-next-btn")) renderStoryDeck(activeChapterIdx + 1, true);
    });
  }

  // ─── SYSTEM ARCHITECTURE & AI AUTOMATION BLUEPRINT STUDIO ───
  const labTabsEl = $("#lab-tabs");
  const labStageEl = $("#lab-stage");
  let simTimer = null;
  let currentAutoId = DATA.automations[0].id;

  const archSidebarMeta = {
    "lead-gen": { icon: "sparkles", sub: "Claude · GLM · Webhooks" },
    "algo-trading": { icon: "activity", sub: "Python · Market Rules" },
    "linkedin-auto": { icon: "zap", sub: "Antigravity · Content" },
    "client-seo": { icon: "globe", sub: "Next.js · Core Vitals" }
  };
  const nodeIcons = ["database", "cpu", "shield", "zap"];

  function clearSimTimer() {
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
    }
  }

  function renderAutomationLab(activeId = DATA.automations[0].id, withTransition = false) {
    if (!labTabsEl || !labStageEl) return;
    clearSimTimer();
    currentAutoId = activeId;

    labTabsEl.innerHTML = DATA.automations
      .map((item) => {
        const meta = archSidebarMeta[item.id] || { icon: "cpu", sub: item.tag };
        const isActive = item.id === activeId;
        return `
        <button class="arch-tab ${isActive ? "active" : ""}" type="button" role="tab" aria-selected="${isActive}" data-auto="${item.id}">
          <span class="arch-tab-icon">${svgIcon(meta.icon, 17, "")}</span>
          <span class="arch-tab-meta">
            <span class="arch-tab-title" style="display:block;">${item.tabLabel}</span>
            <span class="arch-tab-sub" style="display:block;">${meta.sub}</span>
          </span>
          <span class="arch-tab-led" aria-hidden="true"></span>
        </button>`;
      })
      .join("");

    const active = DATA.automations.find((a) => a.id === activeId) || DATA.automations[0];

    const inject = () => {
      labStageEl.innerHTML = `
        <div class="arch-canvas-head">
          <div>
            <span class="pill pill-blue">${active.tag}</span>
            <h3 class="arch-title">${active.title}</h3>
            <p class="arch-desc">${active.summary}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
            <button class="btn btn-primary btn-sm" type="button" id="run-sim-btn">${svgIcon("play", 14)}<span>Run Simulation</span></button>
            <a href="#contact" class="btn btn-ghost btn-sm"><span>Request Build</span>${svgIcon("arrowRight", 14)}</a>
          </div>
        </div>

        <div class="arch-specs-row">
          ${active.metrics
            .map(
              (m) => `
            <div class="arch-spec">
              <div class="arch-spec-k">${m.k}</div>
              <div class="arch-spec-v">${m.v}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="arch-flow-grid" id="pipeline-nodes">
          ${active.nodes
            .map(
              (n, i) => `
            <div class="arch-node" data-step-idx="${i}">
              <div class="arch-node-top">
                <span class="arch-node-icon">${svgIcon(nodeIcons[i] || "cpu", 14, "")}</span>
                <span class="arch-node-status">NODE ${n.step} · IDLE</span>
              </div>
              <div class="arch-node-title">${n.title}</div>
              <div class="arch-node-desc">${n.desc}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="arch-console">
          <div class="arch-console-bar">
            <div style="display:flex;align-items:center;gap:0.55rem;">
              <span class="project-chrome-dots" aria-hidden="true"><span></span><span></span><span></span></span>
              <span class="mono" style="font-size:0.72rem;color:var(--text-muted);">${active.sampleLabel}</span>
            </div>
            <button class="mini-chip" type="button" id="copy-arch-payload-btn" data-copy-target="${active.id}">
              ${svgIcon("copy", 12, "")}
              <span>Copy Payload</span>
            </button>
          </div>
          <div class="arch-console-grid">
            <div class="arch-terminal" id="sim-stream-box">
              <div style="color:var(--text-dim);">// Architecture idle — click "Run Simulation" to trace execution telemetry across Nodes 01–04.</div>
              ${(active.simLogs || []).slice(0, 1).map((l) => `<div style="margin-top:0.35rem;opacity:0.75;">READY: ${l}</div>`).join("")}
            </div>
            <pre class="arch-payload" id="lab-payload-pre"><code>${active.samplePayload}</code></pre>
          </div>
        </div>
      `;
    };

    if (withTransition && !prefersReduced) {
      labStageEl.classList.add("is-swapping");
      setTimeout(() => {
        inject();
        labStageEl.classList.remove("is-swapping");
      }, 120);
    } else {
      inject();
    }
  }

  function runPipelineSimulation() {
    clearSimTimer();
    const active = DATA.automations.find((a) => a.id === currentAutoId);
    const nodes = $$("#pipeline-nodes .arch-node");
    const streamBox = $("#sim-stream-box");
    const runBtn = $("#run-sim-btn");
    if (!active || !nodes.length || !streamBox) return;

    nodes.forEach((n, i) => {
      n.classList.remove("is-running", "is-verified");
      const st = n.querySelector(".arch-node-status");
      if (st) st.textContent = `NODE 0${i + 1} · QUEUED`;
    });
    streamBox.innerHTML = "";
    if (runBtn) runBtn.innerHTML = `${svgIcon("play", 14)}<span>Executing...</span>`;

    let idx = 0;
    function stepTick() {
      if (idx > 0) {
        const prev = nodes[idx - 1];
        prev.classList.remove("is-running");
        prev.classList.add("is-verified");
        const pst = prev.querySelector(".arch-node-status");
        if (pst) pst.textContent = `NODE 0${idx} · PASSED`;
      }

      if (idx >= nodes.length) {
        clearSimTimer();
        if (runBtn) runBtn.innerHTML = `${svgIcon("play", 14)}<span>Run Simulation Again</span>`;
        return;
      }

      const cur = nodes[idx];
      cur.classList.add("is-running");
      const cst = cur.querySelector(".arch-node-status");
      if (cst) cst.textContent = `NODE 0${idx + 1} · ACTIVE`;

      if (active.simLogs && active.simLogs[idx]) {
        streamBox.insertAdjacentHTML("beforeend", `<div>${active.simLogs[idx]}</div>`);
      }
      idx++;
    }

    stepTick();
    simTimer = setInterval(stepTick, 460);
  }

  if (labTabsEl) {
    labTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-auto]");
      if (btn) renderAutomationLab(btn.getAttribute("data-auto"), true);
    });
    renderAutomationLab(DATA.automations[0].id, false);
  }

  if (labStageEl) {
    labStageEl.addEventListener("click", (e) => {
      if (e.target.closest("#run-sim-btn")) {
        runPipelineSimulation();
        return;
      }
      const copyBtn = e.target.closest("#copy-arch-payload-btn");
      if (copyBtn) {
        const active = DATA.automations.find((a) => a.id === currentAutoId);
        if (active && navigator.clipboard) {
          navigator.clipboard.writeText(active.samplePayload).then(() => showToast("Copied blueprint payload!"));
        }
      }
    });
  }

  // ─── WORK HUB (SELECTED BUILDS & GITHUB REPOS SWITCHER) ───
  const workViewToggle = $("#work-view-toggle");
  const featuredWorkPane = $("#featured-work-pane");
  const githubWorkPane = $("#github-work-pane");

  if (workViewToggle && featuredWorkPane && githubWorkPane) {
    workViewToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-work-mode]");
      if (!btn) return;
      const mode = btn.getAttribute("data-work-mode");
      $$(".focus-btn", workViewToggle).forEach((b) => {
        const act = b === btn;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", String(act));
      });
      featuredWorkPane.hidden = mode !== "featured";
      githubWorkPane.hidden = mode !== "github";
    });
  }

  // ─── FEATURED PROJECTS (COMPACT 3-COL STUDIO CHROME) ───
  const projectsGrid = $("#projects-grid");
  const projectFilters = $("#project-filters");

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    let items;
    if (filter === "all") {
      items = DATA.featuredProjects.filter((p) => ["nearkart", "empire799", "wispa"].includes(p.id));
    } else if (filter === "show-all") {
      items = DATA.featuredProjects;
    } else {
      items = DATA.featuredProjects.filter((p) => p.category === filter);
    }

    projectsGrid.innerHTML = items
      .map(
        (p) => `
      <article class="card project-card">
        <div class="project-chrome">
          <div style="display:flex;align-items:center;gap:0.55rem;min-width:0;">
            <span class="project-chrome-dots" aria-hidden="true"><span></span><span></span><span></span></span>
            <span class="project-chrome-domain">${p.domain || "production-build"}</span>
          </div>
          <span class="project-live-badge ${p.liveUrl ? "" : "muted"}">
            ${p.liveUrl ? `<span class="live-dot" style="width:6px;height:6px;"></span> LIVE` : "REPO"}
          </span>
        </div>
        <div class="project-thumb-wrap">
          <img class="project-thumb" src="${p.image}" alt="${p.title} preview" loading="lazy" />
          <span class="project-year-badge">${p.year}</span>
        </div>
        <div class="project-body">
          <div class="project-cat">${p.categoryLabel}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="tag-row">
            ${p.stack.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button class="btn btn-ghost btn-sm" type="button" data-project-id="${p.id}"><span>Case Study</span>${svgIcon("arrowRight", 14)}</button>
            <div class="project-footer-links">
              ${p.liveUrl ? `<a class="btn btn-primary btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener"><span>Live</span>${svgIcon("arrowUpRight", 14)}</a>` : ""}
              ${p.repoUrl ? `<a class="btn btn-ghost btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener"><span>Code</span>${svgIcon("arrowUpRight", 14)}</a>` : ""}
            </div>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  if (projectFilters) {
    projectFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$(".filter-pill", projectFilters).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.getAttribute("data-filter"));
    });
  }
  renderProjects("all");

  // ─── UNIFIED 43-CREDENTIAL DATASET ───
  const allCredentials = [
    ...DATA.certificates.map((c) => ({ ...c, kind: "cert" })),
    ...DATA.additionalCredentials.map((d, i) => ({
      id: `doc-${i}`,
      title: d.title,
      issuer: d.issuer,
      date: d.date,
      category: d.category,
      credentialId: "Verified Official Record",
      preview: d.preview,
      pdf: d.pdf,
      kind: "doc"
    }))
  ];

  // ─── MODAL SYSTEM (PROJECTS & ALL 43 CREDENTIALS) ───
  const modalBackdrop = $("#detail-modal");
  const modalEyebrow = $("#modal-eyebrow");
  const modalTitle = $("#modal-title");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close-btn");
  const modalPrevBtn = $("#modal-prev-btn");
  const modalNextBtn = $("#modal-next-btn");
  let modalOpener = null;
  let modalCarousel = null;

  function openModal(eyebrow, title, html, carousel = null) {
    if (!modalBackdrop) return;
    if (!modalBackdrop.classList.contains("open")) {
      modalOpener = document.activeElement;
    }
    modalCarousel = carousel;
    if (modalPrevBtn && modalNextBtn) {
      const showNav = Boolean(carousel);
      modalPrevBtn.hidden = !showNav;
      modalNextBtn.hidden = !showNav;
    }
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.removeAttribute("inert");
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    if (modalBackdrop.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    modalCarousel = null;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    modalBackdrop.setAttribute("inert", "");
    document.body.style.overflow = "";
    if (modalOpener && typeof modalOpener.focus === "function" && modalOpener.offsetParent !== null) {
      modalOpener.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  function openProjectModal(projectId) {
    const idx = DATA.featuredProjects.findIndex((item) => item.id === projectId);
    if (idx === -1) return;
    const p = DATA.featuredProjects[idx];
    openModal(
      `${p.categoryLabel} · ${p.year} (${idx + 1}/${DATA.featuredProjects.length})`,
      p.title,
      `
      <div class="modal-case-grid">
        <div>
          <img src="${p.image}" alt="${p.title}" style="width:100%;border-radius:14px;border:1px solid var(--border);margin-bottom:0.9rem;max-height:260px;object-fit:cover;object-position:top;" />
          ${p.outcome ? `<div class="project-outcome" style="margin-bottom:0.9rem;">✓ ${p.outcome}</div>` : ""}
          <div class="tag-row" style="margin-bottom:1rem;">
            ${p.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
            ${p.liveUrl ? `<a class="btn btn-primary btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener">Open Live Site ↗</a>` : ""}
            ${p.repoUrl ? `<a class="btn btn-ghost btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener">View on GitHub ↗</a>` : ""}
          </div>
        </div>
        <div style="display:grid;gap:0.8rem;">
          <p style="color:var(--text-muted);font-size:0.92rem;">${p.summary}</p>
          <div style="padding:0.95rem;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);">
            <div style="font-size:0.72rem;font-weight:700;color:var(--amber);margin-bottom:0.25rem;text-transform:uppercase;">Problem</div>
            <p style="font-size:0.88rem;color:var(--text-muted);">${p.problem}</p>
          </div>
          <div style="padding:0.95rem;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);">
            <div style="font-size:0.72rem;font-weight:700;color:var(--blue);margin-bottom:0.25rem;text-transform:uppercase;">Architecture</div>
            <p style="font-size:0.88rem;color:var(--text-muted);">${p.architecture}</p>
          </div>
        </div>
      </div>
      `,
      { type: "project", index: idx }
    );
  }

  function openCertModal(credId, list = allCredentials) {
    const idx = list.findIndex((item) => item.id === credId);
    if (idx === -1) return;
    const c = list[idx];
    openModal(
      `${c.issuer} · ${c.date} (${idx + 1}/${list.length})`,
      c.title,
      `
      <img src="${c.preview}" alt="${c.title}" style="width:100%;max-height:62vh;object-fit:contain;border-radius:14px;border:1px solid var(--border);margin-bottom:1rem;background:#0f131c;" />
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
        <div class="mono" style="font-size:0.78rem;color:var(--text-muted);">Ref: ${c.credentialId}</div>
        <a class="btn btn-primary btn-sm" href="${encodeURI(c.pdf)}" target="_blank" rel="noopener">Open Official File ↗</a>
      </div>
      `,
      { type: "cert", index: idx, list }
    );
  }

  function stepModal(delta) {
    if (!modalCarousel) return;
    if (modalCarousel.type === "project") {
      const len = DATA.featuredProjects.length;
      const nextIdx = (modalCarousel.index + delta + len) % len;
      openProjectModal(DATA.featuredProjects[nextIdx].id);
    } else if (modalCarousel.type === "cert") {
      const list = modalCarousel.list || allCredentials;
      const len = list.length;
      const nextIdx = (modalCarousel.index + delta + len) % len;
      openCertModal(list[nextIdx].id, list);
    }
  }

  if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepModal(-1));
  if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepModal(1));

  // Helper to resolve matching certificate/letter inside the 43-item vault
  function findCredentialByQuery(q) {
    if (!q) return null;
    const needle = q.toLowerCase();
    return allCredentials.find((c) => c.id.toLowerCase() === needle || c.title.toLowerCase().includes(needle)) || null;
  }

  document.addEventListener("click", (e) => {
    const projBtn = e.target.closest("[data-project-id]");
    if (projBtn) {
      openProjectModal(projBtn.getAttribute("data-project-id"));
      return;
    }
    const certCard = e.target.closest("[data-cert-id]");
    if (certCard) {
      openCertModal(certCard.getAttribute("data-cert-id"), allCredentials);
      return;
    }
    const matchBtn = e.target.closest("[data-cert-match]");
    if (matchBtn) {
      const found = findCredentialByQuery(matchBtn.getAttribute("data-cert-match"));
      if (found) openCertModal(found.id, allCredentials);
    }
  });

  // ─── GITHUB EXPLORER ───
  const reposGrid = $("#repos-grid");
  const repoSearch = $("#repo-search");
  const repoLangFilters = $("#repo-lang-filters");
  const githubStatusText = $("#github-status-text");
  const langBarEl = $("#lang-telemetry-bar");
  const langLegendEl = $("#lang-legend");
  const reposToggleBtn = $("#repos-toggle-btn");

  const langColors = { TypeScript: "#3b82f6", JavaScript: "#f59e0b", HTML: "#10b981", CSS: "#818cf8", PHP: "#fb7185" };

  let allRepos = DATA.githubFallbackRepos.slice();
  let repoLang = "all";
  let repoQuery = "";
  let repoExpanded = false;

  function renderLanguageTelemetry(repos) {
    if (!langBarEl || !langLegendEl) return;
    const counts = {};
    let total = 0;
    for (const r of repos) {
      if (!r.language) continue;
      counts[r.language] = (counts[r.language] || 0) + 1;
      total++;
    }
    if (!total) return;
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);

    langBarEl.innerHTML = sorted
      .map(([lang, cnt]) => `<div style="width:${((cnt / total) * 100).toFixed(1)}%;background:${langColors[lang] || "#64748b"};" title="${lang}"></div>`)
      .join("");

    langLegendEl.innerHTML = sorted
      .map(([lang, cnt]) => `<span><i class="lang-dot" style="background:${langColors[lang] || "#64748b"};"></i>${lang} ${Math.round((cnt / total) * 100)}% (${cnt})</span>`)
      .join("");
  }

  function renderRepos() {
    if (!reposGrid) return;
    const filtered = allRepos.filter((r) => {
      const langMatch = repoLang === "all" || (r.language || "").toLowerCase() === repoLang.toLowerCase();
      const q = repoQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description || "").toLowerCase().includes(q) ||
        (r.language || "").toLowerCase().includes(q);
      return langMatch && textMatch;
    });

    const limit = repoExpanded ? 15 : 6;
    const visible = filtered.slice(0, limit);
    if (reposToggleBtn) {
      reposToggleBtn.hidden = filtered.length <= 6;
      reposToggleBtn.textContent = repoExpanded ? "Show Fewer Repositories" : `Show More (${filtered.length} Total)`;
    }
    if (!visible.length) {
      reposGrid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);font-size:0.9rem;">No repositories matched "${repoQuery}".</div>`;
      return;
    }

    reposGrid.innerHTML = visible
      .map(
        (r) => `
      <div class="repo-item">
        <div>
          <div class="repo-head">
            <span class="repo-name">${r.name}</span>
            ${r.language ? `<span class="repo-lang">${r.language}</span>` : ""}
          </div>
          <p class="repo-desc" style="margin-top:0.45rem;">${r.description || "Production / experimental repository by Aryan Patel."}</p>
        </div>
        <div class="repo-links">
          <a href="${r.html_url}" target="_blank" rel="noopener">GitHub ↗</a>
          ${r.homepage ? `<a href="${r.homepage}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
        </div>
      </div>`
      )
      .join("");
  }

  if (repoSearch) {
    repoSearch.addEventListener("input", (e) => {
      repoQuery = e.target.value;
      renderRepos();
    });
  }
  if (repoLangFilters) {
    repoLangFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      $$(".filter-pill", repoLangFilters).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      repoLang = btn.getAttribute("data-lang");
      renderRepos();
    });
  }
  if (reposToggleBtn) {
    reposToggleBtn.addEventListener("click", () => {
      repoExpanded = !repoExpanded;
      renderRepos();
    });
  }

  renderLanguageTelemetry(allRepos);
  renderRepos();

  (async function syncGitHub() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch("https://api.github.com/users/codewitharyan-01"),
        fetch("https://api.github.com/users/codewitharyan-01/repos?per_page=100&sort=updated")
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error("API limit");
      const userData = await userRes.json();
      const reposData = await reposRes.json();
      if (Array.isArray(reposData) && reposData.length > 0) {
        allRepos = reposData;
        if (githubStatusText) {
          const liveCount = reposData.filter((r) => r.homepage && r.homepage.trim()).length;
          githubStatusText.textContent = `Synced from GitHub · ${userData.public_repos || reposData.length} public repositories · ${liveCount} live deployments.`;
        }
        renderLanguageTelemetry(allRepos);
        renderRepos();
      }
    } catch {
      if (githubStatusText) {
        githubStatusText.textContent = "Showing verified snapshot of @codewitharyan-01 repositories (59 public repos).";
      }
    }
  })();

  // ─── INTERACTIVE SKILLS INSPECTOR + TELEMETRY BAR ───
  const skillsBento = $("#skills-bento");
  const evidenceName = $("#evidence-skill-name");
  const evidenceText = $("#evidence-skill-text");
  const evidenceTrack = $("#evidence-skill-track");
  const evidenceMeter = $("#evidence-skill-meter");
  const evidencePct = $("#evidence-skill-pct");

  function selectSkillInspector(skillName, groupName, accentKey) {
    if (!skillsBento) return;
    $$(".skill-chip", skillsBento).forEach((c) => {
      c.classList.toggle("active-skill", c.getAttribute("data-skill") === skillName);
    });
    const pctMap = {
      emerald: 92,
      indigo: 94,
      amber: 88,
      neutral: 90
    };
    const pct = pctMap[accentKey] || 90;
    if (evidenceName) evidenceName.textContent = skillName;
    if (evidenceTrack) evidenceTrack.textContent = groupName || "Verified Stack";
    if (evidencePct) evidencePct.textContent = `${pct}% Verified`;
    if (evidenceMeter) evidenceMeter.style.width = `${pct}%`;
    if (evidenceText) {
      evidenceText.textContent =
        (DATA.skillEvidence && DATA.skillEvidence[skillName]) ||
        `Applied across real client deliverables, internships, and coursework in Aryan’s 59+ repository engineering portfolio.`;
    }
  }

  if (skillsBento) {
    const badgeColor = { emerald: "pill-green", indigo: "pill-indigo", amber: "pill-amber", neutral: "pill-blue" };
    skillsBento.innerHTML = DATA.skillsMatrix
      .map(
        (group) => `
      <div class="card skill-box" data-accent="${group.accent || "neutral"}">
        <div class="skill-box-head">
          <h3 class="skill-box-title">${group.group}</h3>
          <span class="pill ${badgeColor[group.accent] || "pill-blue"}">${group.items.length} skills</span>
        </div>
        <div class="skill-chips">
          ${group.items
            .map(
              (item, i) =>
                `<button type="button" class="skill-chip ${group.accent === "amber" && i < 5 ? "highlight" : ""}" data-skill="${item}" data-skill-group="${group.group}" data-skill-accent="${group.accent || "neutral"}"><span class="skill-chip-dot" aria-hidden="true"></span>${item}</button>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");

    skillsBento.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-skill]");
      if (!chip) return;
      selectSkillInspector(
        chip.getAttribute("data-skill"),
        chip.getAttribute("data-skill-group"),
        chip.getAttribute("data-skill-accent")
      );
    });

    selectSkillInspector("Python (Learning & Automation)", "Career Focus: Python · Security · Cloud", "amber");
  }

  // ─── UNIFIED CAREER HUB (INTERNSHIPS · AWARDS · EDUCATION) ───
  const careerTabs = $("#career-tabs");
  const careerPanes = {
    exp: $("#career-pane-exp"),
    awards: $("#career-pane-awards"),
    edu: $("#career-pane-edu")
  };

  function switchCareerTab(tabName) {
    if (!careerTabs) return;
    $$("[data-career-tab]", careerTabs).forEach((b) => {
      const act = b.getAttribute("data-career-tab") === tabName;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    Object.entries(careerPanes).forEach(([k, el]) => {
      if (!el) return;
      el.hidden = k !== tabName;
      if (k === tabName) {
        $$(".reveal", el).forEach((r) => r.classList.add("is-visible"));
      }
    });
  }

  if (careerTabs) {
    careerTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-career-tab]");
      if (btn) switchCareerTab(btn.getAttribute("data-career-tab"));
    });
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href="#awards"]');
    if (link) {
      switchCareerTab("awards");
      setDrawer(false);
    }
    const expLink = e.target.closest('a[href="#experience"]');
    if (expLink) {
      switchCareerTab("exp");
    }
  });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#awards") switchCareerTab("awards");
    else if (location.hash === "#experience") switchCareerTab("exp");
  });

  // ─── COMPACT 3X2 INTERNSHIPS GRID ───
  const expList = $("#experience-list");
  const expMatchQueries = [
    "Ascendant Globalcredit",
    "YuvaIntern",
    "PING Digital Broadcast",
    "Talrop RISA Xchange",
    "Webito Infotech",
    "iClerisy Technologies"
  ];
  if (expList) {
    expList.innerHTML = DATA.experiences
      .map((exp, idx) => {
        const matchedCred = findCredentialByQuery(expMatchQueries[idx]);
        return `
      <article class="card exp-card">
        <div class="exp-top">
          <div class="exp-top-row">
            <span class="pill pill-blue">${exp.badge}</span>
            <span class="exp-period">${exp.period}</span>
          </div>
          <h3 class="exp-role" style="margin-top:0.25rem;">${exp.role}</h3>
          <div class="exp-org">${exp.org}</div>
        </div>
        <p class="exp-summary-line">${exp.highlights[0] || ""}</p>
        <div class="exp-footer">
          <div class="tag-row">
            ${exp.tags.slice(0, 2).map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          ${matchedCred ? `<button class="btn btn-ghost btn-sm" type="button" data-cert-id="${matchedCred.id}"><span>Letter</span>${svgIcon("arrowUpRight", 13)}</button>` : ""}
        </div>
      </article>`;
      })
      .join("");
  }

  // ─── AWARDS BENTO PODIUM (CRISP SVG SEALS) ───
  const awardsGrid = $("#awards-grid");
  if (awardsGrid) {
    const sealIcons = ["trophy", "award", "play", "rocket", "cloud", "award", "gradCap", "globe"];
    awardsGrid.innerHTML = DATA.leadershipAndAwards
      .map((a, idx) => {
        const cardClass = idx === 0 ? "award-featured" : idx === 2 ? "award-media" : "";
        const pillClass = idx === 2 ? "pill-coral" : idx === 0 || idx === 1 ? "pill-amber" : "pill-blue";
        const linkedId = a.certId
          ? a.certId
          : a.docUrl
          ? findCredentialByQuery(idx === 3 ? "Wispa AI — SVBIT SSIP" : "GTU Diploma")?.id
          : null;

        return `
      <article class="card award-card ${cardClass}">
        <div>
          <div class="award-badge-row">
            <span class="pill ${pillClass}">${a.highlight}</span>
            <span class="award-seal" aria-hidden="true">${svgIcon(sealIcons[idx] || "award", 17, "")}</span>
          </div>
          <h3 class="award-title">${a.title}</h3>
          <div class="award-org">${a.org} · ${a.date}</div>
          <p class="award-desc">${a.desc}</p>
        </div>
        <div class="award-footer">
          <span class="mono" style="font-size:0.71rem;color:var(--text-dim);">${a.date}</span>
          ${
            linkedId
              ? `<button class="btn btn-ghost btn-sm" type="button" data-cert-id="${linkedId}"><span>Inspect Certificate</span>${svgIcon("arrowRight", 14)}</button>`
              : `<span class="pill pill-green">${a.statusText || "Verified Creator"}</span>`
          }
        </div>
      </article>`;
      })
      .join("");
  }

  // ─── 3D CERTIFICATE COVERFLOW + ALL 43 GALLERY WALL ───
  const coverflowShell = $("#coverflow-shell");
  const coverflowStage = $("#coverflow-stage");
  const coverflowCaption = $("#coverflow-caption");
  const certsGrid = $("#certs-grid");
  const certFilters = $("#cert-filters");
  const certSearch = $("#cert-search");
  const vaultViewToggle = $("#vault-view-toggle");

  let certCat = "all";
  let certQuery = "";
  let vaultMode = "coverflow"; // 'coverflow' | 'grid'
  let cfIndex = 0;

  const filterMeta = [
    { key: "all", label: "All Credentials" },
    { key: "internship", label: "Internships & Letters" },
    { key: "cyber-cloud", label: "Security & Cloud" },
    { key: "ai-data", label: "AI & Data" },
    { key: "web-mobile", label: "Web & Mobile" },
    { key: "leadership", label: "Awards & Leadership" }
  ];

  if (certFilters) {
    certFilters.innerHTML = filterMeta
      .map((f) => {
        const count = f.key === "all" ? allCredentials.length : allCredentials.filter((c) => c.category === f.key).length;
        return `<button class="filter-pill ${f.key === certCat ? "active" : ""}" data-cat="${f.key}" type="button">${f.label} (${count})</button>`;
      })
      .join("");
  }

  function getFilteredCredentials() {
    const q = certQuery.trim().toLowerCase();
    return allCredentials.filter((c) => {
      const catMatch = certCat === "all" || c.category === certCat;
      const qMatch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId || "").toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }

  function updateCoverflowPositions(items) {
    if (!coverflowStage || !coverflowCaption) return;
    if (!items.length) {
      coverflowStage.innerHTML = `<div style="color:var(--text-muted);">No credentials matched "${certQuery}".</div>`;
      coverflowCaption.innerHTML = "";
      return;
    }

    const len = items.length;
    cfIndex = ((cfIndex % len) + len) % len;
    const cards = $$(".cf-card", coverflowStage);

    cards.forEach((card, i) => {
      let diff = i - cfIndex;
      if (len >= 5) {
        if (diff > len / 2) diff -= len;
        if (diff < -len / 2) diff += len;
      }
      const pos = Math.abs(diff) <= 2 ? String(diff) : "hidden";
      card.setAttribute("data-pos", pos);
    });

    const cur = items[cfIndex];
    coverflowCaption.innerHTML = `
      <div style="min-width:0;flex:1;">
        <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;">
          <span class="pill pill-blue">${cur.issuer}</span>
          <span class="mono" style="font-size:0.74rem;color:var(--text-dim);">${String(cfIndex + 1).padStart(2, "0")} / ${String(len).padStart(2, "0")} · ${cur.date}</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:1.18rem;margin-top:0.45rem;">${cur.title}</h3>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
        <button class="btn btn-ghost btn-sm" type="button" id="cf-prev-btn">${svgIcon("chevronLeft", 14)}<span>Prev</span></button>
        <button class="btn btn-ghost btn-sm" type="button" id="cf-next-btn"><span>Next</span>${svgIcon("chevronRight", 14)}</button>
        <button class="btn btn-ghost btn-sm" type="button" id="cf-zoom-btn">${svgIcon("zoom", 14)}<span>Zoom</span></button>
        <a class="btn btn-primary btn-sm" href="${encodeURI(cur.pdf)}" target="_blank" rel="noopener"><span>Open File</span>${svgIcon("arrowUpRight", 14)}</a>
      </div>
    `;
  }

  function renderVault() {
    const items = getFilteredCredentials();
    if (coverflowShell && certsGrid) {
      coverflowShell.hidden = vaultMode !== "coverflow";
      certsGrid.hidden = vaultMode !== "grid";
    }

    if (vaultMode === "coverflow" && coverflowStage) {
      cfIndex = 0;
      coverflowStage.innerHTML = items
        .map(
          (item, i) => `
        <div class="cf-card" data-cf-idx="${i}" data-pos="hidden" role="button" tabindex="0" aria-label="${item.title}">
          <img src="${item.preview}" alt="${item.title}" loading="eager" decoding="async" />
        </div>`
        )
        .join("");
      updateCoverflowPositions(items);
    } else if (certsGrid) {
      if (!items.length) {
        certsGrid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);">No credentials matched "${certQuery}".</div>`;
        return;
      }
      certsGrid.innerHTML = items
        .map(
          (c) => `
        <article class="card cert-card" data-grid-cred="${c.id}" tabindex="0" role="button" aria-label="Preview ${c.title}">
          <div class="cert-preview-wrap">
            <img class="cert-preview-img" src="${c.preview}" alt="${c.title} preview" loading="eager" decoding="async" />
          </div>
          <div class="cert-body">
            <div class="cert-issuer">${c.issuer}</div>
            <h3 class="cert-title">${c.title}</h3>
            <div class="cert-meta">${c.date} · ${c.credentialId}</div>
          </div>
        </article>`
        )
        .join("");
    }
  }

  if (coverflowStage) {
    coverflowStage.addEventListener("click", (e) => {
      const card = e.target.closest("[data-cf-idx]");
      if (!card) return;
      const items = getFilteredCredentials();
      const clickedIdx = Number(card.getAttribute("data-cf-idx"));
      if (clickedIdx === cfIndex) {
        openCertModal(items[cfIndex].id, items);
      } else {
        cfIndex = clickedIdx;
        updateCoverflowPositions(items);
      }
    });
  }

  if (coverflowCaption) {
    coverflowCaption.addEventListener("click", (e) => {
      const items = getFilteredCredentials();
      if (!items.length) return;
      if (e.target.closest("#cf-prev-btn")) {
        cfIndex--;
        updateCoverflowPositions(items);
      } else if (e.target.closest("#cf-next-btn")) {
        cfIndex++;
        updateCoverflowPositions(items);
      } else if (e.target.closest("#cf-zoom-btn")) {
        openCertModal(items[cfIndex].id, items);
      }
    });
  }

  if (certsGrid) {
    certsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-grid-cred]");
      if (!card) return;
      const items = getFilteredCredentials();
      openCertModal(card.getAttribute("data-grid-cred"), items);
    });
  }

  if (vaultViewToggle) {
    vaultViewToggle.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vault-mode]");
      if (!btn) return;
      $$(".focus-btn", vaultViewToggle).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      vaultMode = btn.getAttribute("data-vault-mode");
      renderVault();
    });
  }

  if (certFilters) {
    certFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      $$(".filter-pill", certFilters).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      certCat = btn.getAttribute("data-cat");
      renderVault();
    });
  }

  if (certSearch) {
    certSearch.addEventListener("input", (e) => {
      certQuery = e.target.value;
      renderVault();
    });
  }

  renderVault();

  // ─── COMMAND PALETTE ───
  const cmdPalette = $("#cmd-palette");
  const cmdInput = $("#cmd-input");
  const cmdResults = $("#cmd-results");
  const openCmdBtn = $("#open-cmd-btn");
  const mobileCmdBtn = $("#mobile-cmd-btn");

  const cmdActions = [
    { label: "Jump to Builder’s Story", sub: "Section 01", run: () => location.hash = "#story" },
    { label: "Jump to Systems & AI Automations", sub: "Section 02", run: () => location.hash = "#automations" },
    { label: "Jump to Selected Projects & GitHub", sub: "Section 03", run: () => location.hash = "#work" },
    { label: "Jump to Technical Skills", sub: "Section 04", run: () => location.hash = "#skills" },
    { label: "Jump to Experience & Internships", sub: "Section 05", run: () => { switchCareerTab("exp"); location.hash = "#experience"; } },
    { label: "Jump to Awards & YouTube", sub: "Section 05", run: () => { switchCareerTab("awards"); location.hash = "#awards"; } },
    { label: "Jump to Education & Rank 1", sub: "Section 05", run: () => { switchCareerTab("edu"); location.hash = "#experience"; } },
    { label: "Jump to 3D Certificate Coverflow (43)", sub: "Section 06", run: () => location.hash = "#credentials" },
    { label: "Jump to Direct Contact", sub: "Section 07", run: () => location.hash = "#contact" },
    { label: "Call Aryan (+91 90236 68571)", sub: "Phone", run: () => window.open("tel:+919023668571") },
    { label: "Open Software Development CV (PDF)", sub: "Resume", run: () => window.open("assets/cv/Aryan-Patel-Software-Development-CV.pdf", "_blank", "noopener") },
    { label: "Open Cybersecurity CV (PDF)", sub: "Resume", run: () => window.open("assets/cv/Aryan-Patel-Cybersecurity-CV.pdf", "_blank", "noopener") },
    { label: "Open Cloud Engineering CV (PDF)", sub: "Resume", run: () => window.open("assets/cv/Aryan-Patel-Cloud-Engineering-CV.pdf", "_blank", "noopener") },
    { label: "Toggle Dark / Light Mode", sub: "Appearance", run: () => themeBtn?.click() },
    { label: "Copy Email (aryan04102001@gmail.com)", sub: "Clipboard", run: () => navigator.clipboard?.writeText("aryan04102001@gmail.com").then(() => showToast("Copied email!")) },
    { label: "Visit GitHub (@codewitharyan-01)", sub: "External", run: () => window.open(DATA.profile.github, "_blank", "noopener") },
    { label: "Visit LinkedIn Profile", sub: "External", run: () => window.open(DATA.profile.linkedin, "_blank", "noopener") }
  ];

  let cmdIndex = 0;
  let filteredCmds = cmdActions.slice();
  let cmdOpener = null;

  function renderCmdList() {
    if (!cmdResults) return;
    cmdResults.innerHTML = filteredCmds
      .map(
        (c, idx) => `
      <button class="cmd-item ${idx === cmdIndex ? "selected" : ""}" type="button" data-cmd-idx="${idx}">
        <span>${c.label}</span>
        <span class="cmd-item-sub">${c.sub}</span>
      </button>`
      )
      .join("");
  }

  function openCmd() {
    if (!cmdPalette) return;
    cmdOpener = document.activeElement;
    setDrawer(false);
    cmdPalette.removeAttribute("inert");
    cmdPalette.classList.add("open");
    cmdPalette.setAttribute("aria-hidden", "false");
    filteredCmds = cmdActions.slice();
    cmdIndex = 0;
    renderCmdList();
    if (cmdInput) {
      cmdInput.value = "";
      cmdInput.focus();
    }
  }

  function closeCmd() {
    if (!cmdPalette) return;
    if (cmdPalette.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    cmdPalette.classList.remove("open");
    cmdPalette.setAttribute("aria-hidden", "true");
    cmdPalette.setAttribute("inert", "");
    if (cmdOpener && typeof cmdOpener.focus === "function" && cmdOpener.offsetParent !== null) {
      cmdOpener.focus();
    }
  }

  if (openCmdBtn) openCmdBtn.addEventListener("click", openCmd);
  if (mobileCmdBtn) mobileCmdBtn.addEventListener("click", openCmd);
  if (cmdPalette) {
    cmdPalette.addEventListener("click", (e) => {
      if (e.target === cmdPalette) closeCmd();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      filteredCmds = cmdActions.filter(
        (c) => c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q)
      );
      cmdIndex = 0;
      renderCmdList();
    });
  }

  if (cmdResults) {
    cmdResults.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmd-idx]");
      if (!btn) return;
      const item = filteredCmds[Number(btn.getAttribute("data-cmd-idx"))];
      if (item) {
        closeCmd();
        item.run();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette?.classList.contains("open")) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === "Escape") {
      if (cmdPalette?.classList.contains("open")) closeCmd();
      if (modalBackdrop?.classList.contains("open")) closeModal();
      if (drawer?.classList.contains("open")) setDrawer(false);
      return;
    }
    if (modalBackdrop?.classList.contains("open") && modalCarousel) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepModal(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepModal(1);
        return;
      }
    }
    if (cmdPalette?.classList.contains("open") && filteredCmds.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdIndex = (cmdIndex + 1) % filteredCmds.length;
        renderCmdList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdIndex = (cmdIndex - 1 + filteredCmds.length) % filteredCmds.length;
        renderCmdList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = filteredCmds[cmdIndex];
        if (item) {
          closeCmd();
          item.run();
        }
      }
    }
  });

  // ─── SCROLL REVEAL ───
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
    window.addEventListener("hashchange", () => {
      const target = location.hash ? $(location.hash) : null;
      if (target) {
        $$(".reveal", target).forEach((el) => el.classList.add("is-visible"));
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
