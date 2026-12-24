/* ═══════════════════════════════════════════════════════════════════════
   PORTFOLIO INTERACTIVE ENGINE — Aryan Patel (Prism Studio Edition)
   3-Spectrum Theme Studio · Floating Dock · Interactive Spotlight Stage ·
   Constellation Canvas · CLI Terminal · SVG Radar · Pipeline Simulator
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
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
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

  // ─── 3-SPECTRUM THEME STUDIO SWITCHER ───
  const themeSwitcher = $("#theme-switcher");
  const validThemes = ["prism", "synth", "gallery"];

  function applyTheme(theme) {
    const next = validThemes.includes(theme) ? theme : "prism";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-studio-theme", next);
    if (themeSwitcher) {
      $$("[data-theme-pick]", themeSwitcher).forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-theme-pick") === next);
      });
    }
  }

  applyTheme(localStorage.getItem("portfolio-studio-theme") || "prism");

  if (themeSwitcher) {
    themeSwitcher.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-theme-pick]");
      if (!btn) return;
      const picked = btn.getAttribute("data-theme-pick");
      applyTheme(picked);
      showToast(`Theme: ${picked.toUpperCase()}`);
    });
  }

  // ─── CURSOR SPOTLIGHT ON CARDS (POINTER-GATED) ───
  if (finePointer) {
    let spotRaf = null;
    let lastEvent = null;
    document.addEventListener("pointermove", (e) => {
      lastEvent = e;
      if (spotRaf) return;
      spotRaf = requestAnimationFrame(() => {
        const card = lastEvent.target?.closest?.(".card");
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
          card.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
        }
        spotRaf = null;
      });
    }, { passive: true });
  }

  // ─── MULTI-COLOR CONSTELLATION CANVAS ───
  const canvas = $("#hero-canvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };
    const paletteRGB = ["6, 182, 212", "168, 85, 247", "244, 63, 94", "16, 185, 129", "245, 158, 11"];

    function resizeCanvas() {
      const hero = canvas.parentElement;
      if (!hero) return;
      width = hero.clientWidth;
      height = hero.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 700 ? 24 : 46;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 1.2,
        rgb: paletteRGB[i % paletteRGB.length]
      }));
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    if (finePointer) {
      canvas.parentElement?.addEventListener("pointermove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      }, { passive: true });
      canvas.parentElement?.addEventListener("pointerleave", () => {
        mouse.x = -9999;
        mouse.y = -9999;
      });
    }

    function drawConstellation() {
      ctx.clearRect(0, 0, width, height);
      const isGallery = document.documentElement.getAttribute("data-theme") === "gallery";
      const alphaScale = isGallery ? 0.45 : 0.72;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.fillStyle = `rgba(${a.rgb}, ${alphaScale})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            ctx.strokeStyle = `rgba(${a.rgb}, ${(1 - dist / 135) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const mdist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (mdist < 170) {
          ctx.strokeStyle = `rgba(${a.rgb}, ${(1 - mdist / 170) * 0.48})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      requestAnimationFrame(drawConstellation);
    }
    requestAnimationFrame(drawConstellation);
  }

  // ─── ROLE TYPE-CYCLE ───
  const roleEl = $("#role-cycle-text");
  if (roleEl && Array.isArray(DATA.heroRoles) && !prefersReduced) {
    let rIdx = 0;
    let cIdx = DATA.heroRoles[0].length;
    let deleting = false;

    setInterval(() => {
      const target = DATA.heroRoles[rIdx];
      if (!deleting) {
        if (cIdx < target.length) {
          cIdx++;
          roleEl.textContent = target.slice(0, cIdx);
        } else {
          deleting = true;
        }
      } else {
        if (cIdx > 0) {
          cIdx--;
          roleEl.textContent = target.slice(0, cIdx);
        } else {
          deleting = false;
          rIdx = (rIdx + 1) % DATA.heroRoles.length;
        }
      }
    }, 90);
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

  // ─── INTERACTIVE TERMINAL ───
  const termBody = $("#terminal-body");
  const termForm = $("#terminal-form");
  const termInput = $("#terminal-input");
  const termQuick = $("#terminal-quick-cmds");

  const termResponses = {
    help: [
      "Commands: whoami · automations · security · awards · projects · theme <prism|synth|gallery> · clear"
    ],
    whoami: [
      "Aryan Patel (8th Sem B.E. CE @ SVBIT Gandhinagar) · Diploma Rank 1 (9.02 CGPA)",
      "Stack: TypeScript, React, PHP, MySQL, Python · AI: Claude, GLM, Antigravity"
    ],
    automations: [
      "Built AI Lead Gen pipelines, Stock Market Algo Signal bots & LinkedIn Agents.",
      "Jump to #automations to run the live color-coded pipeline simulation."
    ],
    security: [
      "Track: Python · Cybersecurity Ops · Cloud Infrastructure",
      "Verified: MeitY ISEA Cyber Hygiene, Email Security (80%), Tata & Forage IAM Sim."
    ],
    awards: [
      "2nd Runner-Up @ Times of India & Talrop Ideathon (INR 30,000 Prize)",
      "1st Place Technovations · SSIP Startup Selection (Wispa AI) · 100K+ YT Views"
    ],
    projects: [
      "59+ public GitHub repos: NearKart, ForbTech, Wispa AI, Community OS, Smart City."
    ]
  };

  function printTerminal(cmd, lines) {
    if (!termBody) return;
    if (cmd) {
      termBody.insertAdjacentHTML("beforeend", `<div class="term-line"><span class="term-cmd">❯ ${cmd}</span></div>`);
    }
    lines.forEach((line) => {
      termBody.insertAdjacentHTML("beforeend", `<div class="term-line term-out">${line}</div>`);
    });
    termBody.scrollTop = termBody.scrollHeight;
  }

  function runTerminalCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      if (termBody) termBody.innerHTML = "";
      printTerminal(null, ["Console cleared. Type 'help' for commands."]);
      return;
    }
    if (cmd.startsWith("theme")) {
      const arg = cmd.split(/\s+/)[1];
      const next = validThemes.includes(arg)
        ? arg
        : validThemes[(validThemes.indexOf(document.documentElement.getAttribute("data-theme")) + 1) % validThemes.length];
      applyTheme(next);
      printTerminal(cmd, [`Switched studio theme -> ${next.toUpperCase()}`]);
      return;
    }
    const resp = termResponses[cmd] || [
      `Unknown command '${cmd}'. Try: whoami, automations, security, awards, projects, theme, clear`
    ];
    printTerminal(cmd, resp);
  }

  if (termBody) {
    printTerminal(null, [
      "<span class='term-accent'>[PRISM_STUDIO]</span> Aryan Patel Engineering Console",
      "8th Sem B.E. CE · 59+ Repos · Type <span class='term-cmd'>help</span> or click a chip below."
    ]);
  }
  if (termForm) {
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!termInput) return;
      runTerminalCmd(termInput.value);
      termInput.value = "";
    });
  }
  if (termQuick) {
    termQuick.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-term]");
      if (btn) runTerminalCmd(btn.getAttribute("data-term"));
    });
  }

  // ─── SCROLL RAIL & FLOATING DOCK ACTIVE LINK ───
  const scrollFill = $("#scroll-rail-fill");
  const dockLinks = $$("#floating-dock .dock-link");
  const sections = $$("main section[id]");
  let scrollTicking = false;

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
      if (scrollFill) scrollFill.style.transform = `scaleX(${ratio})`;

      let activeId = "top";
      for (const sec of sections) {
        if (sec.id && top >= sec.offsetTop - 180) activeId = sec.id;
      }
      if (top < 240) activeId = "top";

      dockLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        link.classList.toggle("active", href === `#${activeId}`);
      });
      scrollTicking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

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

  // ─── AI AUTOMATIONS LAB & LIVE PIPELINE SIMULATOR ───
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

  function renderAutomationLab(activeId = DATA.automations[0].id) {
    if (!labTabsEl || !labStageEl) return;
    clearSimTimer();
    currentAutoId = activeId;

    labTabsEl.innerHTML = DATA.automations
      .map(
        (item) => `
        <button class="lab-tab-btn ${item.id === activeId ? "active" : ""}" type="button" role="tab" aria-selected="${item.id === activeId}" data-auto="${item.id}">
          <div class="lab-tab-tag">${item.tag}</div>
          <div class="lab-tab-title">${item.tabLabel}</div>
        </button>`
      )
      .join("");

    const active = DATA.automations.find((a) => a.id === activeId) || DATA.automations[0];

    labStageEl.innerHTML = `
      <div>
        <div class="lab-stage-topbar">
          <span class="pill">${active.tag}</span>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
            <button class="btn btn-prism btn-sm" type="button" id="run-sim-btn">▶ Run Live Simulation</button>
            <a href="#contact" class="btn btn-ghost btn-sm">Request Similar System →</a>
          </div>
        </div>
        <h3 class="lab-stage-title">${active.title}</h3>
        <p class="lab-stage-desc">${active.summary}</p>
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

      <div class="lab-payload-wrap">
        <div class="lab-payload-head">
          <span>Execution Trace · ${active.sampleLabel}</span>
          <button class="mini-chip" type="button" data-toggle-payload>Hide Trace</button>
        </div>
        <div class="sim-stream-box" id="sim-stream-box" hidden></div>
        <pre class="lab-payload-pre"><code>${active.samplePayload}</code></pre>
      </div>
    `;
  }

  function runPipelineSimulation() {
    clearSimTimer();
    const active = DATA.automations.find((a) => a.id === currentAutoId);
    const nodes = $$("#pipeline-nodes .pipeline-node");
    const streamBox = $("#sim-stream-box");
    const runBtn = $("#run-sim-btn");
    if (!active || !nodes.length || !streamBox) return;

    nodes.forEach((n) => {
      n.classList.remove("is-running", "is-verified");
      const st = n.querySelector(".node-status");
      if (st) st.textContent = "QUEUED";
    });
    streamBox.removeAttribute("hidden");
    streamBox.innerHTML = "";
    if (runBtn) runBtn.textContent = "Running Pipeline...";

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
        if (runBtn) runBtn.textContent = "▶ Re-run Simulation";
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
    simTimer = setInterval(stepTick, 550);
  }

  if (labTabsEl) {
    labTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-auto]");
      if (btn) renderAutomationLab(btn.getAttribute("data-auto"));
    });
    renderAutomationLab();
  }

  if (labStageEl) {
    labStageEl.addEventListener("click", (e) => {
      if (e.target.closest("#run-sim-btn")) {
        runPipelineSimulation();
        return;
      }
      const toggle = e.target.closest("[data-toggle-payload]");
      if (!toggle) return;
      const pre = labStageEl.querySelector(".lab-payload-pre");
      if (!pre) return;
      const hidden = pre.hasAttribute("hidden");
      if (hidden) {
        pre.removeAttribute("hidden");
        toggle.textContent = "Hide Trace";
      } else {
        pre.setAttribute("hidden", "");
        toggle.textContent = "Show Trace";
      }
    });
  }

  // ─── SPOTLIGHT PROJECT STAGE + GALLERY ───
  const spotlightStage = $("#spotlight-stage");
  const projectsGrid = $("#projects-grid");
  const projectFilters = $("#project-filters");
  let activeSpotlightId = DATA.featuredProjects[0].id;

  function renderSpotlight(projectId) {
    if (!spotlightStage) return;
    const p = DATA.featuredProjects.find((x) => x.id === projectId) || DATA.featuredProjects[0];
    activeSpotlightId = p.id;

    spotlightStage.innerHTML = `
      <div class="spotlight-frame">
        <div class="browser-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span class="browser-url">${p.domain}</span>
        </div>
        <img class="spotlight-img" src="${p.image}" alt="${p.title} spotlight preview" />
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span class="pill" style="color:var(--c-cyan);">${p.categoryLabel}</span>
          <span class="mono" style="font-size:0.74rem;color:var(--text-dim);">SPOTLIGHT · ${p.year}</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:clamp(1.3rem,2.3vw,1.75rem);line-height:1.15;">${p.title}</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">${p.summary}</p>
        <div class="project-outcome">${p.outcome}</div>
        <div class="tag-row">${p.stack.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:0.25rem;">
          <button class="btn btn-primary btn-sm" type="button" data-project-id="${p.id}">Deep-Dive Architecture</button>
          ${p.liveUrl ? `<a class="btn btn-accent btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener">Open Live Site ↗</a>` : ""}
          <a class="btn btn-ghost btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener">GitHub Repo ↗</a>
        </div>
      </div>
    `;
  }

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    const items =
      filter === "all"
        ? DATA.featuredProjects
        : DATA.featuredProjects.filter((p) => p.category === filter);

    if (items.length && !items.some((x) => x.id === activeSpotlightId)) {
      renderSpotlight(items[0].id);
    }

    projectsGrid.innerHTML = items
      .map(
        (p) => `
      <article class="card project-card">
        <div class="browser-chrome">
          <div class="chrome-dots"><span></span><span></span><span></span></div>
          <span class="browser-url">${p.domain || p.repoUrl.replace("https://", "")}</span>
        </div>
        <div class="project-thumb-wrap">
          <img class="project-thumb" src="${p.image}" alt="${p.title} preview" loading="lazy" />
          <span class="project-year-badge">${p.year}</span>
        </div>
        <div class="project-body">
          <div class="project-cat">${p.categoryLabel}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          ${p.outcome ? `<div class="project-outcome">${p.outcome}</div>` : ""}
          <div class="tag-row">
            ${p.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <div class="project-footer">
            <button class="btn btn-ghost btn-sm" type="button" data-spotlight-id="${p.id}">Focus Stage</button>
            <div style="display:flex;gap:0.42rem;">
              <button class="btn btn-primary btn-sm" type="button" data-project-id="${p.id}">Details</button>
              ${p.liveUrl ? `<a class="btn btn-accent btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener">Live ↗</a>` : ""}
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
  renderSpotlight(DATA.featuredProjects[0].id);
  renderProjects("all");

  // ─── MODAL SYSTEM ───
  const modalBackdrop = $("#detail-modal");
  const modalEyebrow = $("#modal-eyebrow");
  const modalTitle = $("#modal-title");
  const modalBody = $("#modal-body");
  const modalCloseBtn = $("#modal-close-btn");
  let modalOpener = null;

  function openModal(eyebrow, title, html) {
    if (!modalBackdrop) return;
    modalOpener = document.activeElement;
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
    const p = DATA.featuredProjects.find((item) => item.id === projectId);
    if (!p) return;
    openModal(
      p.categoryLabel + " · " + p.year,
      p.title,
      `
      <div class="modal-case-grid">
        <div>
          <img src="${p.image}" alt="${p.title}" style="width:100%;border-radius:14px;border:1px solid var(--border);margin-bottom:0.9rem;max-height:260px;object-fit:cover;object-position:top;" />
          ${p.outcome ? `<div class="project-outcome" style="margin-bottom:0.9rem;">${p.outcome}</div>` : ""}
          <div class="tag-row" style="margin-bottom:1rem;">
            ${p.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
            ${p.liveUrl ? `<a class="btn btn-accent btn-sm" href="${p.liveUrl}" target="_blank" rel="noopener">Open Live Deployment ↗</a>` : ""}
            <a class="btn btn-primary btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener">Inspect Source ↗</a>
          </div>
        </div>
        <div style="display:grid;gap:0.8rem;">
          <p style="color:var(--text-muted);font-size:0.92rem;">${p.summary}</p>
          <div style="padding:0.95rem;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
            <div class="mono" style="font-size:0.7rem;color:var(--c-amber);margin-bottom:0.25rem;">PROBLEM SOLVED</div>
            <p style="font-size:0.88rem;color:var(--text-muted);">${p.problem}</p>
          </div>
          <div style="padding:0.95rem;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);">
            <div class="mono" style="font-size:0.7rem;color:var(--c-cyan);margin-bottom:0.25rem;">ENGINEERING ARCHITECTURE</div>
            <p style="font-size:0.88rem;color:var(--text-muted);">${p.architecture}</p>
          </div>
        </div>
      </div>
      `
    );
  }

  function openCertModal(certId) {
    const c = DATA.certificates.find((item) => item.id === certId);
    if (!c) return;
    openModal(
      `${c.issuer} · ${c.date}`,
      c.title,
      `
      <img src="${c.preview}" alt="${c.title}" style="width:100%;border-radius:14px;border:1px solid var(--border);margin-bottom:1rem;background:var(--surface-2);" />
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.85rem;">
        <div class="mono" style="font-size:0.78rem;color:var(--text-muted);">Credential Ref: ${c.credentialId}</div>
        <a class="btn btn-prism" href="${encodeURI(c.pdf)}" target="_blank" rel="noopener">Open Official PDF ↗</a>
      </div>
      `
    );
  }

  document.addEventListener("click", (e) => {
    const spotBtn = e.target.closest("[data-spotlight-id]");
    if (spotBtn) {
      renderSpotlight(spotBtn.getAttribute("data-spotlight-id"));
      spotlightStage?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "nearest" });
      return;
    }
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

  // ─── LIVE GITHUB TELEMETRY & EXPLORER ───
  const reposGrid = $("#repos-grid");
  const repoSearch = $("#repo-search");
  const repoLangFilters = $("#repo-lang-filters");
  const githubStatusText = $("#github-status-text");
  const metricReposEl = $("#metric-repos");
  const langBarEl = $("#lang-telemetry-bar");
  const langLegendEl = $("#lang-legend");

  const langColors = {
    TypeScript: "#3b82f6",
    JavaScript: "#f59e0b",
    HTML: "#10b981",
    CSS: "#06b6d4",
    PHP: "#a855f7"
  };

  let allRepos = DATA.githubFallbackRepos.slice();
  let repoLang = "all";
  let repoQuery = "";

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
        const col = langColors[lang] || "#64748b";
        return `<div style="width:${pct}%;background:${col};" title="${lang}: ${pct}%"></div>`;
      })
      .join("");

    langLegendEl.innerHTML = sorted
      .map(([lang, cnt]) => {
        const pct = Math.round((cnt / total) * 100);
        const col = langColors[lang] || "#64748b";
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

    const visible = filtered.slice(0, 9);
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
        if (metricReposEl && userData.public_repos) {
          metricReposEl.textContent = `${userData.public_repos}`;
        }
        if (githubStatusText) {
          const liveCount = reposData.filter((r) => r.homepage && r.homepage.trim()).length;
          githubStatusText.textContent = `Live synced from GitHub API · ${userData.public_repos || reposData.length} public repos · ${liveCount} deployed links.`;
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

  // ─── INTERACTIVE PRISMATIC SVG CAPABILITY RADAR ───
  const radarFiltersEl = $("#radar-track-filters");
  const radarSvgWrap = $("#radar-svg-wrap");
  const radarTagline = $("#radar-tagline");
  const radarAxisList = $("#radar-axis-list");
  const skillsBento = $("#skills-bento");

  function buildRadarSVG(axes) {
    const cx = 160;
    const cy = 150;
    const maxR = 104;
    const n = axes.length;
    const dotColors = ["#06b6d4", "#a855f7", "#f43f5e", "#10b981", "#f59e0b", "#3b82f6"];

    const getPoint = (idx, ratio) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
    };

    const rings = [0.25, 0.5, 0.75, 1].map((r) => {
      const pts = axes.map((_, i) => getPoint(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="${r < 1 ? "3 3" : "none"}" />`;
    });

    const spokes = axes.map((_, i) => {
      const [x, y] = getPoint(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-width="1" />`;
    });

    const dataPts = axes.map((ax, i) => getPoint(i, ax.score / 100));
    const polyStr = dataPts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");

    const dots = dataPts.map(([x, y], i) =>
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.6" fill="${dotColors[i % dotColors.length]}" stroke="var(--surface)" stroke-width="1.8" />`
    );

    const labels = axes.map((ax, i) => {
      const [lx, ly] = getPoint(i, 1.21);
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10.5" font-weight="600">${ax.label}</text>`;
    });

    return `
      <svg viewBox="0 0 320 300" width="100%" role="img" aria-label="Capability Radar Chart">
        <defs>
          <linearGradient id="radarPrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--c-cyan)" stop-opacity="0.38" />
            <stop offset="50%" stop-color="var(--c-violet)" stop-opacity="0.34" />
            <stop offset="100%" stop-color="var(--c-coral)" stop-opacity="0.34" />
          </linearGradient>
          <linearGradient id="radarStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--c-cyan)" />
            <stop offset="50%" stop-color="var(--c-violet)" />
            <stop offset="100%" stop-color="var(--c-coral)" />
          </linearGradient>
        </defs>
        ${rings.join("")}
        ${spokes.join("")}
        <polygon points="${polyStr}" fill="url(#radarPrismGrad)" stroke="url(#radarStrokeGrad)" stroke-width="2.2" />
        ${dots.join("")}
        ${labels.join("")}
      </svg>
    `;
  }

  function renderRadar(trackId = "balanced") {
    const track = DATA.radarTracks.find((t) => t.id === trackId) || DATA.radarTracks[0];
    if (radarFiltersEl) {
      radarFiltersEl.innerHTML = DATA.radarTracks
        .map(
          (t) => `<button class="filter-pill ${t.id === track.id ? "active" : ""}" type="button" data-radar="${t.id}">${t.label}</button>`
        )
        .join("");
    }
    if (radarTagline) radarTagline.textContent = track.tagline;
    if (radarSvgWrap) radarSvgWrap.innerHTML = buildRadarSVG(track.axes);
    if (radarAxisList) {
      radarAxisList.innerHTML = track.axes
        .map(
          (ax) => `
        <div class="radar-axis-item">
          <div class="radar-axis-top">
            <span>${ax.label}</span>
            <span style="color:var(--c-cyan);">${ax.score}%</span>
          </div>
          <div class="radar-axis-proof">${ax.proof}</div>
        </div>`
        )
        .join("");
    }
  }

  if (radarFiltersEl) {
    radarFiltersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-radar]");
      if (btn) renderRadar(btn.getAttribute("data-radar"));
    });
    renderRadar("balanced");
  }

  if (skillsBento) {
    skillsBento.innerHTML = DATA.skillsMatrix
      .map(
        (group) => `
      <div class="card skill-box">
        <div class="skill-box-head">
          <h3 class="skill-box-title">${group.group}</h3>
          <span class="pill">${group.items.length}</span>
        </div>
        <div class="skill-chips">
          ${group.items
            .map(
              (item, i) =>
                `<span class="skill-chip ${group.accent === "amber" && i < 5 ? "highlight" : ""}">${item}</span>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");
  }

  // ─── EXPERIENCE TIMELINE ───
  const expList = $("#experience-list");
  if (expList) {
    expList.innerHTML = DATA.experiences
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
  }

  // ─── AWARDS & RECOGNITION ───
  const awardsGrid = $("#awards-grid");
  if (awardsGrid) {
    awardsGrid.innerHTML = DATA.leadershipAndAwards
      .map(
        (a) => `
      <article class="card award-card">
        <div>
          <span class="award-pill">${a.highlight}</span>
          <h3 class="award-title" style="margin-top:0.75rem;">${a.title}</h3>
          <div class="award-org" style="margin-top:0.25rem;">${a.org} · ${a.date}</div>
          <p class="award-desc" style="margin-top:0.55rem;">${a.desc}</p>
        </div>
        ${
          a.certId && DATA.certificates.some((c) => c.id === a.certId)
            ? `<button class="btn btn-ghost btn-sm" type="button" data-cert-id="${a.certId}">View Certificate</button>`
            : a.docUrl
            ? `<a class="btn btn-ghost btn-sm" href="${encodeURI(a.docUrl)}" target="_blank" rel="noopener">${a.docLabel || "Open Proof ↗"}</a>`
            : `<span class="mono" style="font-size:0.72rem;color:var(--c-coral);">${a.statusText || "Verified Record"}</span>`
        }
      </article>`
      )
      .join("");
  }

  // ─── CERTIFICATE VAULT ───
  const certsGrid = $("#certs-grid");
  const certFilters = $("#cert-filters");
  const certSearch = $("#cert-search");
  let certCat = "all";
  let certQuery = "";

  function renderCerts() {
    if (!certsGrid) return;
    const filtered = DATA.certificates.filter((c) => {
      const catMatch = certCat === "all" || c.category === certCat;
      const q = certQuery.trim().toLowerCase();
      const qMatch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.credentialId.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (!filtered.length) {
      certsGrid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);">No certificates match "${certQuery}".</div>`;
      return;
    }

    certsGrid.innerHTML = filtered
      .map(
        (c) => `
      <article class="card cert-card" data-cert-id="${c.id}" tabindex="0" role="button" aria-label="Preview ${c.title}">
        <div class="cert-preview-wrap">
          <img class="cert-preview-img" src="${c.preview}" alt="${c.title} preview" loading="lazy" />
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

  if (certFilters) {
    certFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      $$(".filter-pill", certFilters).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      certCat = btn.getAttribute("data-cat");
      renderCerts();
    });
  }
  if (certSearch) {
    certSearch.addEventListener("input", (e) => {
      certQuery = e.target.value;
      renderCerts();
    });
  }
  renderCerts();

  const archiveBtn = $("#toggle-archive-btn");
  const archiveList = $("#archive-list");
  if (archiveBtn && archiveList) {
    archiveList.innerHTML = DATA.additionalCredentials
      .map(
        (doc) => `
      <div class="archive-row">
        <div>
          <div class="archive-row-title">${doc.title}</div>
          <div class="archive-row-sub">${doc.issuer} · ${doc.date}</div>
        </div>
        <a class="mini-chip" style="align-self:flex-start;" href="${encodeURI(doc.pdf)}" target="_blank" rel="noopener">Open Document ↗</a>
      </div>`
      )
      .join("");

    archiveBtn.addEventListener("click", () => {
      const isHidden = archiveList.hasAttribute("hidden");
      if (isHidden) {
        archiveList.removeAttribute("hidden");
        archiveBtn.setAttribute("aria-expanded", "true");
        archiveBtn.textContent = "Hide Extended Register";
      } else {
        archiveList.setAttribute("hidden", "");
        archiveBtn.setAttribute("aria-expanded", "false");
        archiveBtn.textContent = `Show All ${DATA.additionalCredentials.length} Letters & Reports`;
      }
    });
  }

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
        showToast("Please add brief details first.");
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
    { label: "Switch Theme: Aurora Prism (Multi-Color)", sub: "Theme", run: () => applyTheme("prism") },
    { label: "Switch Theme: Cyber Synth (Neon)", sub: "Theme", run: () => applyTheme("synth") },
    { label: "Switch Theme: Gallery Editorial (Light)", sub: "Theme", run: () => applyTheme("gallery") },
    { label: "Jump to Proof Mosaic", sub: "Section 01", run: () => location.hash = "#highlights" },
    { label: "Jump to AI Automations & Simulator", sub: "Section 02", run: () => location.hash = "#automations" },
    { label: "Jump to Spotlight Showcase & GitHub", sub: "Section 03", run: () => location.hash = "#work" },
    { label: "Jump to Capability Radar & Skills", sub: "Section 04", run: () => location.hash = "#skills" },
    { label: "Jump to Experience & Education", sub: "Section 05", run: () => location.hash = "#experience" },
    { label: "Jump to Awards & YouTube", sub: "Section 06", run: () => location.hash = "#awards" },
    { label: "Jump to Verified Certificate Vault", sub: "Section 07", run: () => location.hash = "#credentials" },
    { label: "Jump to Contact & Inquiry", sub: "Section 08", run: () => location.hash = "#contact" },
    { label: "Run AI Lead Gen Simulation", sub: "Simulator", run: () => { location.hash = "#automations"; renderAutomationLab("lead-gen"); setTimeout(runPipelineSimulation, 150); } },
    { label: "Open Software Development CV (PDF)", sub: "CV Track", run: () => window.open("assets/cv/Aryan-Patel-Software-Development-CV.pdf", "_blank", "noopener") },
    { label: "Open Cybersecurity CV (PDF)", sub: "CV Track", run: () => window.open("assets/cv/Aryan-Patel-Cybersecurity-CV.pdf", "_blank", "noopener") },
    { label: "Open Cloud Engineering CV (PDF)", sub: "CV Track", run: () => window.open("assets/cv/Aryan-Patel-Cloud-Engineering-CV.pdf", "_blank", "noopener") },
    { label: "Copy Primary Email (aryan04102001@gmail.com)", sub: "Clipboard", run: () => navigator.clipboard?.writeText("aryan04102001@gmail.com").then(() => showToast("Copied email!")) },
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
