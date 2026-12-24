/* ═══════════════════════════════════════════════════════════════════════
   PORTFOLIO KINETIC ENGINE — Aryan Patel
   View Transitions · Scrollytelling · Timeline Spine Progress ·
   Spotlight Sheen · Stat Count-Up · Skill Evidence · Modal Carousel
   ═══════════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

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

  // ─── POINTER-GATED SPOTLIGHT SHEEN ON CARDS & BENTO TILES ───
  if (finePointer) {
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
  }

  // ─── THEME TOGGLE WITH VIEW TRANSITIONS API ───
  const themeBtn = $("#theme-toggle");
  const sunIcon = $("#theme-icon-sun");
  const moonIcon = $("#theme-icon-moon");

  function setThemeDOM(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ap-theme-mode", next);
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

  applyTheme(localStorage.getItem("ap-theme-mode") || "light", false);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      applyTheme(cur === "light" ? "dark" : "light", true);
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
          const duration = 700;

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
  const headerEl = $("#site-header");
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
    automations: "02 · AI Automations",
    work: "03 · Selected Works",
    skills: "04 · Technical Skills",
    experience: "05 · Experience",
    awards: "06 · Awards",
    credentials: "07 · Credentials",
    contact: "08 · Contact"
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
      if (headerEl) headerEl.classList.toggle("is-scrolled", top > 12);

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

      // Timeline spine scroll fill
      if (expSection && timelineFill) {
        const rect = expSection.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const progress = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / Math.max(1, rect.height - vh * 0.25)));
        timelineFill.style.transform = `scaleY(${progress})`;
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

  // ─── SCROLL STORYTELLING ("THE BUILDER'S ARC") ───
  const storyStageContent = $("#story-stage-content");
  const storyDots = $("#story-progress-dots");
  const storyList = $("#story-chapters-list");
  let activeChapterId = DATA.storyChapters?.[0]?.id || "foundation";

  function updateStoryStage(chapterId) {
    if (!DATA.storyChapters || !storyStageContent || !storyDots || !storyList) return;
    const ch = DATA.storyChapters.find((c) => c.id === chapterId) || DATA.storyChapters[0];
    activeChapterId = ch.id;

    $$(".story-step-card", storyList).forEach((card) => {
      card.classList.toggle("active", card.getAttribute("data-chapter") === ch.id);
    });
    $$(".story-dot-btn", storyDots).forEach((dot) => {
      dot.classList.toggle("active", dot.getAttribute("data-chapter") === ch.id);
    });

    storyStageContent.classList.add("swapping");
    setTimeout(() => {
      storyStageContent.innerHTML = `
        <span class="pill pill-blue">${ch.tag}</span>
        <div class="bento-big-num" style="margin-top:0.9rem;color:var(--blue);">${ch.metric}</div>
        <div style="font-size:0.84rem;font-weight:600;color:var(--text-dim);margin-top:0.2rem;">${ch.metricLabel}</div>
        <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-top:0.9rem;line-height:1.2;">${ch.title}</h3>
        <p style="font-size:0.92rem;color:var(--text-muted);margin-top:0.65rem;line-height:1.6;">${ch.summary}</p>
        <ul class="cv-highlights" style="margin-top:1rem;">
          ${ch.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      `;
      storyStageContent.classList.remove("swapping");
    }, prefersReduced ? 0 : 120);
  }

  if (DATA.storyChapters && storyList && storyDots) {
    storyList.innerHTML = DATA.storyChapters
      .map(
        (ch) => `
      <article class="story-step-card ${ch.id === activeChapterId ? "active" : ""}" data-chapter="${ch.id}" tabindex="0">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
          <span class="story-step-num">CHAPTER ${ch.num}</span>
          <span class="mono" style="font-size:0.72rem;color:var(--text-dim);">${ch.tag}</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:1.08rem;font-weight:700;">${ch.title}</h3>
        <div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.28rem;">${ch.metric} · ${ch.metricLabel}</div>
      </article>`
      )
      .join("");

    storyDots.innerHTML = DATA.storyChapters
      .map(
        (ch) => `<button class="story-dot-btn ${ch.id === activeChapterId ? "active" : ""}" type="button" data-chapter="${ch.id}" aria-label="Chapter ${ch.num}: ${ch.title}"></button>`
      )
      .join("");

    updateStoryStage(activeChapterId);

    storyList.addEventListener("click", (e) => {
      const card = e.target.closest("[data-chapter]");
      if (card) updateStoryStage(card.getAttribute("data-chapter"));
    });
    storyDots.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-chapter]");
      if (dot) updateStoryStage(dot.getAttribute("data-chapter"));
    });

    if ("IntersectionObserver" in window) {
      const storyIO = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("data-chapter");
              if (id && id !== activeChapterId) updateStoryStage(id);
            }
          }
        },
        { threshold: 0.6, rootMargin: "-15% 0px -25% 0px" }
      );
      $$(".story-step-card", storyList).forEach((card) => storyIO.observe(card));
    }
  }

  // ─── AI AUTOMATIONS & CLIENT SYSTEMS ───
  const labTabsEl = $("#lab-tabs");
  const labStageEl = $("#lab-stage");
  let simTimer = null;
  let currentAutoId = DATA.automations[0].id;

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
      .map(
        (item) => `<button class="lab-tab-pill ${item.id === activeId ? "active" : ""}" type="button" role="tab" aria-selected="${item.id === activeId}" data-auto="${item.id}">${item.tabLabel}</button>`
      )
      .join("");

    const active = DATA.automations.find((a) => a.id === activeId) || DATA.automations[0];

    const inject = () => {
      labStageEl.innerHTML = `
        <div class="lab-stage-head">
          <div>
            <span class="pill pill-blue">${active.tag}</span>
            <h3 class="lab-stage-title">${active.title}</h3>
            <p class="lab-stage-desc">${active.summary}</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
            <button class="btn btn-primary btn-sm" type="button" id="run-sim-btn">Run Pipeline Demo</button>
            <a href="#contact" class="btn btn-ghost btn-sm">Discuss Similar Build →</a>
          </div>
        </div>

        <div class="lab-metrics-row">
          ${active.metrics
            .map(
              (m) => `
            <div class="lab-metric">
              <div class="lab-metric-k">${m.k}</div>
              <div class="lab-metric-v">${m.v}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="pipeline-nodes" id="pipeline-nodes">
          ${active.nodes
            .map(
              (n, i) => `
            <div class="pipeline-node" data-step-idx="${i}">
              <div class="node-step-row">
                <span class="node-step">STEP ${n.step}</span>
                <span class="node-status">READY</span>
              </div>
              <div class="node-title">${n.title}</div>
              <div class="node-desc">${n.desc}</div>
            </div>`
            )
            .join("")}
        </div>

        <div class="trace-toggle-wrap">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
            <span class="mono" style="font-size:0.74rem;color:var(--text-dim);">Technical Payload · ${active.sampleLabel}</span>
            <button class="mini-chip" type="button" data-toggle-payload>Show Payload Trace</button>
          </div>
          <div class="sim-stream-box" id="sim-stream-box" hidden></div>
          <pre class="lab-payload-pre" id="lab-payload-pre" hidden><code>${active.samplePayload}</code></pre>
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
    const nodes = $$("#pipeline-nodes .pipeline-node");
    const streamBox = $("#sim-stream-box");
    const pre = $("#lab-payload-pre");
    const toggleBtn = $("[data-toggle-payload]", labStageEl);
    const runBtn = $("#run-sim-btn");
    if (!active || !nodes.length || !streamBox) return;

    nodes.forEach((n) => {
      n.classList.remove("is-running", "is-verified");
      const st = n.querySelector(".node-status");
      if (st) st.textContent = "QUEUED";
    });
    streamBox.removeAttribute("hidden");
    streamBox.innerHTML = "";
    if (pre) pre.removeAttribute("hidden");
    if (toggleBtn) toggleBtn.textContent = "Hide Payload Trace";
    if (runBtn) runBtn.textContent = "Running...";

    let idx = 0;
    function stepTick() {
      if (idx > 0) {
        const prev = nodes[idx - 1];
        prev.classList.remove("is-running");
        prev.classList.add("is-verified");
        const pst = prev.querySelector(".node-status");
        if (pst) pst.textContent = "VERIFIED";
      }

      if (idx >= nodes.length) {
        clearSimTimer();
        if (runBtn) runBtn.textContent = "Run Demo Again";
        return;
      }

      const cur = nodes[idx];
      cur.classList.add("is-running");
      const cst = cur.querySelector(".node-status");
      if (cst) cst.textContent = "RUNNING";

      if (active.simLogs && active.simLogs[idx]) {
        streamBox.insertAdjacentHTML("beforeend", `<div>${active.simLogs[idx]}</div>`);
      }
      idx++;
    }

    stepTick();
    simTimer = setInterval(stepTick, 500);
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
      const toggle = e.target.closest("[data-toggle-payload]");
      if (!toggle) return;
      const pre = $("#lab-payload-pre", labStageEl);
      if (!pre) return;
      const hidden = pre.hasAttribute("hidden");
      if (hidden) {
        pre.removeAttribute("hidden");
        toggle.textContent = "Hide Payload Trace";
      } else {
        pre.setAttribute("hidden", "");
        toggle.textContent = "Show Payload Trace";
      }
    });
  }

  // ─── FEATURED PROJECTS ───
  const projectsGrid = $("#projects-grid");
  const projectFilters = $("#project-filters");

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    const items =
      filter === "all"
        ? DATA.featuredProjects
        : DATA.featuredProjects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = items
      .map(
        (p, idx) => `
      <article class="card project-card ${filter === "all" && idx === 0 ? "featured-wide" : ""}">
        <div class="project-thumb-wrap">
          <img class="project-thumb" src="${p.image}" alt="${p.title} preview" loading="lazy" />
          <span class="project-year-badge">${p.year}</span>
        </div>
        <div class="project-body">
          <div class="project-cat">${p.categoryLabel}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          ${p.outcome ? `<div class="project-outcome">✓ ${p.outcome}</div>` : ""}
          <div class="tag-row">
            ${p.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button class="btn btn-ghost btn-sm" type="button" data-project-id="${p.id}">Case Study</button>
            <div style="display:flex;gap:0.42rem;">
              ${p.liveUrl ? `<a class="btn btn-primary btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener">Live ↗</a>` : ""}
              ${p.repoUrl ? `<a class="btn btn-ghost btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener">Code ↗</a>` : ""}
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

  // ─── MODAL SYSTEM WITH PREV/NEXT KEYBOARD CAROUSEL ───
  const modalBackdrop = $("#detail-modal");
  const modalEyebrow = $("#modal-eyebrow");
  const modalTitle = $("#modal-title");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close-btn");
  const modalPrevBtn = $("#modal-prev-btn");
  const modalNextBtn = $("#modal-next-btn");
  let modalOpener = null;
  let modalCarousel = null; // { type: 'project'|'cert', index: number }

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

  function openCertModal(certId) {
    const idx = DATA.certificates.findIndex((item) => item.id === certId);
    if (idx === -1) return;
    const c = DATA.certificates[idx];
    openModal(
      `${c.issuer} · ${c.date} (${idx + 1}/${DATA.certificates.length})`,
      c.title,
      `
      <img src="${c.preview}" alt="${c.title}" style="width:100%;border-radius:14px;border:1px solid var(--border);margin-bottom:1rem;background:var(--surface-alt);" />
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
        <div class="mono" style="font-size:0.78rem;color:var(--text-muted);">Credential Ref: ${c.credentialId}</div>
        <a class="btn btn-primary btn-sm" href="${encodeURI(c.pdf)}" target="_blank" rel="noopener">Open Official PDF ↗</a>
      </div>
      `,
      { type: "cert", index: idx }
    );
  }

  function stepModal(delta) {
    if (!modalCarousel) return;
    if (modalCarousel.type === "project") {
      const len = DATA.featuredProjects.length;
      const nextIdx = (modalCarousel.index + delta + len) % len;
      openProjectModal(DATA.featuredProjects[nextIdx].id);
    } else if (modalCarousel.type === "cert") {
      const len = DATA.certificates.length;
      const nextIdx = (modalCarousel.index + delta + len) % len;
      openCertModal(DATA.certificates[nextIdx].id);
    }
  }

  if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepModal(-1));
  if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepModal(1));

  document.addEventListener("click", (e) => {
    const projBtn = e.target.closest("[data-project-id]");
    if (projBtn) {
      openProjectModal(projBtn.getAttribute("data-project-id"));
      return;
    }
    const certCard = e.target.closest("[data-cert-id]");
    if (certCard) {
      openCertModal(certCard.getAttribute("data-cert-id"));
    }
  });

  // ─── GITHUB EXPLORER ───
  const reposGrid = $("#repos-grid");
  const repoSearch = $("#repo-search");
  const repoLangFilters = $("#repo-lang-filters");
  const githubStatusText = $("#github-status-text");
  const langBarEl = $("#lang-telemetry-bar");
  const langLegendEl = $("#lang-legend");

  const langColors = {
    TypeScript: "#0071e3",
    JavaScript: "#f9ab00",
    HTML: "#188038",
    CSS: "#5e5ce6",
    PHP: "#d93025"
  };

  let allRepos = DATA.githubFallbackRepos.slice();
  let repoLang = "all";
  let repoQuery = "";
  let repoExpanded = false;
  const reposToggleBtn = $("#repos-toggle-btn");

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
      .map(([lang, cnt]) => {
        const pct = ((cnt / total) * 100).toFixed(1);
        const col = langColors[lang] || "#86868b";
        return `<div style="width:${pct}%;background:${col};" title="${lang}: ${pct}%"></div>`;
      })
      .join("");

    langLegendEl.innerHTML = sorted
      .map(([lang, cnt]) => {
        const pct = Math.round((cnt / total) * 100);
        const col = langColors[lang] || "#86868b";
        return `<span><i class="lang-dot" style="background:${col};"></i>${lang} ${pct}% (${cnt})</span>`;
      })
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

  // ─── INTERACTIVE SKILLS & EVIDENCE INSPECTOR ───
  const skillsBento = $("#skills-bento");
  const evidenceName = $("#evidence-skill-name");
  const evidenceText = $("#evidence-skill-text");

  if (skillsBento) {
    skillsBento.innerHTML = DATA.skillsMatrix
      .map(
        (group) => `
      <div class="card skill-box">
        <div class="skill-box-head">
          <h3 class="skill-box-title">${group.group}</h3>
          <span class="pill">${group.items.length} skills</span>
        </div>
        <div class="skill-chips">
          ${group.items
            .map(
              (item, i) =>
                `<button type="button" class="skill-chip ${group.accent === "amber" && i < 5 ? "highlight" : ""}" data-skill="${item}">${item}</button>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");

    skillsBento.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-skill]");
      if (!chip) return;
      const skill = chip.getAttribute("data-skill");
      $$(".skill-chip", skillsBento).forEach((c) => c.classList.remove("active-skill"));
      chip.classList.add("active-skill");
      if (evidenceName) evidenceName.textContent = skill;
      if (evidenceText) {
        evidenceText.textContent =
          (DATA.skillEvidence && DATA.skillEvidence[skill]) ||
          `Applied in client projects, internships, and coursework across Aryan’s 59+ repository engineering portfolio.`;
      }
    });
  }

  // ─── EXPERIENCE TIMELINE ───
  const expList = $("#experience-list");
  if (expList) {
    const cardsHtml = DATA.experiences
      .map(
        (exp) => `
      <article class="card exp-card">
        <div class="exp-top">
          <div>
            <h3 class="exp-role">${exp.role}</h3>
            <div class="exp-org">${exp.org}</div>
          </div>
          <div class="exp-meta-right">
            <div class="exp-period">${exp.period}</div>
            <span class="pill" style="margin-top:0.35rem;">${exp.badge}</span>
          </div>
        </div>
        <ul class="exp-bullets">
          ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${exp.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
    expList.insertAdjacentHTML("beforeend", cardsHtml);
  }

  // ─── AWARDS & RECOGNITION ───
  const awardsGrid = $("#awards-grid");
  if (awardsGrid) {
    awardsGrid.innerHTML = DATA.leadershipAndAwards
      .map(
        (a) => `
      <article class="card award-card">
        <div>
          <span class="pill pill-amber">${a.highlight}</span>
          <h3 class="award-title" style="margin-top:0.75rem;">${a.title}</h3>
          <div class="award-org" style="margin-top:0.25rem;">${a.org} · ${a.date}</div>
          <p class="award-desc" style="margin-top:0.55rem;">${a.desc}</p>
        </div>
        ${
          a.certId && DATA.certificates.some((c) => c.id === a.certId)
            ? `<button class="btn btn-ghost btn-sm" type="button" data-cert-id="${a.certId}">View Certificate</button>`
            : a.docUrl
            ? `<a class="btn btn-ghost btn-sm" href="${encodeURI(a.docUrl)}" target="_blank" rel="noopener">${a.docLabel || "Open Proof ↗"}</a>`
            : `<span style="font-size:0.75rem;font-weight:600;color:var(--green);">${a.statusText || "Verified"}</span>`
        }
      </article>`
      )
      .join("");
  }

  // ─── UNIFIED SCROLL-STACKING CREDENTIAL VAULT ───
  const vaultSplit = $("#vault-split");
  const vaultPreviewStage = $("#vault-preview-stage");
  const vaultStackList = $("#vault-stack-list");
  const certsGrid = $("#certs-grid");
  const certFilters = $("#cert-filters");
  const certSearch = $("#cert-search");
  const vaultViewToggle = $("#vault-view-toggle");

  let certCat = "all";
  let certQuery = "";
  let vaultMode = "stack"; // 'stack' | 'grid'
  let activeVaultIdx = 0;
  let stackObserver = null;

  function getUnifiedCredentials() {
    const featured = DATA.certificates.map((c) => ({ ...c, kind: "cert" }));
    const letters = DATA.additionalCredentials.map((d, i) => ({
      id: `doc-${i}`,
      title: d.title,
      issuer: d.issuer,
      date: d.date,
      category: "letters",
      subCategory: d.category,
      credentialId: "Official Experience / Record",
      preview: d.pdf.endsWith(".jpg") ? encodeURI(d.pdf) : null,
      pdf: d.pdf,
      kind: "letter"
    }));

    const pool = certCat === "letters" ? letters : certCat === "all" ? featured : featured.filter((c) => c.category === certCat);
    const q = certQuery.trim().toLowerCase();
    if (!q) return pool;
    const searchPool = certCat === "all" ? [...featured, ...letters] : pool;
    return searchPool.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId || "").toLowerCase().includes(q)
    );
  }

  function renderVaultPreview(items, idx) {
    if (!vaultPreviewStage) return;
    if (!items.length) {
      vaultPreviewStage.innerHTML = `<div class="vault-doc-placeholder"><p style="color:var(--text-muted);">No matching credentials found.</p></div>`;
      return;
    }
    const safeIdx = Math.max(0, Math.min(idx, items.length - 1));
    activeVaultIdx = safeIdx;
    const item = items[safeIdx];

    $$(".vault-stack-card", vaultStackList).forEach((el, i) => {
      el.classList.toggle("is-active", i === safeIdx);
    });

    const previewHtml = item.preview
      ? `<img class="vault-stage-img" src="${item.preview}" alt="${item.title} preview" loading="eager" decoding="async" />`
      : `<div class="vault-doc-placeholder">
           <span class="pill pill-blue">Verified PDF Document</span>
           <h4 style="font-family:var(--font-display);font-size:1.12rem;margin-top:0.35rem;">${item.title}</h4>
           <p style="font-size:0.86rem;color:var(--text-muted);">${item.issuer} · ${item.date}</p>
         </div>`;

    vaultPreviewStage.innerHTML = `
      <div class="vault-stage-img-wrap">${previewHtml}</div>
      <div style="margin-top:1rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span style="font-size:0.75rem;font-weight:700;color:var(--blue);">${item.issuer}</span>
          <span class="mono" style="font-size:0.72rem;color:var(--text-dim);">${String(safeIdx + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:1.12rem;margin-top:0.25rem;line-height:1.25;">${item.title}</h3>
        <div class="mono" style="font-size:0.73rem;color:var(--text-muted);margin-top:0.3rem;">${item.date} · ${item.credentialId}</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-top:0.95rem;">
          <div style="display:flex;gap:0.4rem;">
            <button class="btn btn-ghost btn-sm" type="button" id="vault-prev-btn">← Prev</button>
            <button class="btn btn-ghost btn-sm" type="button" id="vault-next-btn">Next →</button>
          </div>
          <a class="btn btn-primary btn-sm" href="${encodeURI(item.pdf)}" target="_blank" rel="noopener">Open Official File ↗</a>
        </div>
      </div>
    `;
  }

  function renderVault() {
    const items = getUnifiedCredentials();
    if (stackObserver) {
      stackObserver.disconnect();
      stackObserver = null;
    }

    if (vaultSplit && certsGrid) {
      vaultSplit.hidden = vaultMode !== "stack";
      certsGrid.hidden = vaultMode !== "grid";
    }

    if (vaultMode === "stack" && vaultStackList) {
      if (!items.length) {
        vaultStackList.innerHTML = `<div class="card" style="padding:1.25rem;color:var(--text-muted);">No credentials match "${certQuery}".</div>`;
        renderVaultPreview([], 0);
        return;
      }

      vaultStackList.innerHTML = items
        .map(
          (item, i) => `
        <article class="vault-stack-card ${i === 0 ? "is-active in-view" : ""}" style="--stack-y:${Math.min(i, 7) * 8}px;" data-vault-idx="${i}" tabindex="0">
          ${
            item.preview
              ? `<img class="vault-thumb-mini" src="${item.preview}" alt="${item.title}" loading="eager" decoding="async" />`
              : `<div class="vault-doc-badge">PDF</div>`
          }
          <div class="vault-card-meta">
            <div class="vault-card-idx">${String(i + 1).padStart(2, "0")} · ${item.date}</div>
            <div class="vault-card-title">${item.title}</div>
            <div class="vault-card-sub">${item.issuer}</div>
          </div>
        </article>`
        )
        .join("");

      renderVaultPreview(items, 0);

      if ("IntersectionObserver" in window) {
        stackObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                const idx = Number(entry.target.getAttribute("data-vault-idx"));
                if (!Number.isNaN(idx) && entry.intersectionRatio >= 0.75) {
                  renderVaultPreview(items, idx);
                }
              }
            });
          },
          { threshold: [0.15, 0.75], rootMargin: "-10% 0px -15% 0px" }
        );
        $$(".vault-stack-card", vaultStackList).forEach((card) => stackObserver.observe(card));
      } else {
        $$(".vault-stack-card", vaultStackList).forEach((card) => card.classList.add("in-view"));
      }
    } else if (certsGrid) {
      if (!items.length) {
        certsGrid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);">No credentials match "${certQuery}".</div>`;
        return;
      }
      certsGrid.innerHTML = items
        .map(
          (c) => `
        <article class="card cert-card" ${c.kind === "cert" ? `data-cert-id="${c.id}"` : ""} tabindex="0">
          ${
            c.preview
              ? `<div class="cert-preview-wrap"><img class="cert-preview-img" src="${c.preview}" alt="${c.title} preview" loading="eager" decoding="async" /></div>`
              : `<div class="cert-preview-wrap" style="display:grid;place-items:center;"><span class="pill pill-blue">PDF Document</span></div>`
          }
          <div class="cert-body">
            <div class="cert-issuer">${c.issuer}</div>
            <h3 class="cert-title">${c.title}</h3>
            <div class="cert-meta">${c.date} · ${c.credentialId}</div>
            ${c.kind === "letter" ? `<a class="mini-chip" style="align-self:flex-start;margin-top:0.4rem;" href="${encodeURI(c.pdf)}" target="_blank" rel="noopener">Open Document ↗</a>` : ""}
          </div>
        </article>`
        )
        .join("");
    }
  }

  if (vaultStackList) {
    vaultStackList.addEventListener("click", (e) => {
      const card = e.target.closest("[data-vault-idx]");
      if (!card) return;
      const items = getUnifiedCredentials();
      renderVaultPreview(items, Number(card.getAttribute("data-vault-idx")));
    });
  }

  if (vaultPreviewStage) {
    vaultPreviewStage.addEventListener("click", (e) => {
      const items = getUnifiedCredentials();
      if (!items.length) return;
      if (e.target.closest("#vault-prev-btn")) {
        renderVaultPreview(items, (activeVaultIdx - 1 + items.length) % items.length);
      } else if (e.target.closest("#vault-next-btn")) {
        renderVaultPreview(items, (activeVaultIdx + 1) % items.length);
      }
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

  // ─── SMART INQUIRY COMPOSER ───
  const inquiryForm = $("#inquiry-form");
  const sendWaBtn = $("#send-wa-btn");

  function buildInquiryMessage() {
    const name = ($("#inq-name")?.value || "").trim() || "Recruiter / Client";
    const company = ($("#inq-company")?.value || "").trim();
    const type = $("#inq-type")?.value || "Opportunity";
    const msg = ($("#inq-msg")?.value || "").trim();
    const header = company ? `${name} (${company})` : name;
    return `Hi Aryan,\n\nInquiry Type: ${type}\nFrom: ${header}\n\n${msg}\n`;
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const subject = encodeURIComponent(`Portfolio Inquiry: ${$("#inq-type")?.value || "Opportunity"}`);
      const body = encodeURIComponent(buildInquiryMessage());
      window.location.href = `mailto:${DATA.profile.emailPrimary}?subject=${subject}&body=${body}`;
      showToast("Opening Email draft...");
    });
  }

  if (sendWaBtn) {
    sendWaBtn.addEventListener("click", () => {
      const msg = ($("#inq-msg")?.value || "").trim();
      if (!msg) {
        showToast("Please enter a short message first.");
        $("#inq-msg")?.focus();
        return;
      }
      const text = encodeURIComponent(buildInquiryMessage());
      window.open(`https://wa.me/919023668571?text=${text}`, "_blank", "noopener");
    });
  }

  // ─── COMMAND PALETTE ───
  const cmdPalette = $("#cmd-palette");
  const cmdInput = $("#cmd-input");
  const cmdResults = $("#cmd-results");
  const openCmdBtn = $("#open-cmd-btn");
  const mobileCmdBtn = $("#mobile-cmd-btn");

  const cmdActions = [
    { label: "Jump to Builder’s Story", sub: "Section 01", run: () => location.hash = "#story" },
    { label: "Jump to AI Automations", sub: "Section 02", run: () => location.hash = "#automations" },
    { label: "Jump to Selected Projects & GitHub", sub: "Section 03", run: () => location.hash = "#work" },
    { label: "Jump to Technical Skills", sub: "Section 04", run: () => location.hash = "#skills" },
    { label: "Jump to Experience & Education", sub: "Section 05", run: () => location.hash = "#experience" },
    { label: "Jump to Awards & YouTube", sub: "Section 06", run: () => location.hash = "#awards" },
    { label: "Jump to Verified Credentials", sub: "Section 07", run: () => location.hash = "#credentials" },
    { label: "Jump to Contact", sub: "Section 08", run: () => location.hash = "#contact" },
    { label: "Open Software Development CV (PDF)", sub: "Resume", run: () => window.open("assets/cv/Aryan-Patel-Software-Development-CV.pdf", "_blank", "noopener") },
    { label: "Open Cybersecurity CV (PDF)", sub: "Resume", run: () => window.open("assets/cv/Aryan-Patel-Cybersecurity-CV.pdf", "_blank", "noopener") },
    { label: "Open Cloud Engineering CV (PDF)", sub: "Resume", run: () => window.open("assets/cv/Aryan-Patel-Cloud-Engineering-CV.pdf", "_blank", "noopener") },
    { label: "Toggle Light / Dark Mode", sub: "Appearance", run: () => themeBtn?.click() },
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
