(function () {
  "use strict";

  const data = window.RESUME_DATA;
  const charts = window.PORTFOLIO_CHARTS;
  if (!data || !charts) return;

  const THEME_STORAGE_KEY = "yutao-resume-theme";
  let lastTriggerEl = null;
  let toastTimer = null;
  let currentIntentParam = resolveIntentFromUrl();
  let activeVizTabId = Array.isArray(data.vizTabs) && data.vizTabs.length ? data.vizTabs[0].id : "";

  const els = {
    themeBtn: document.getElementById("btn-theme"),
    printBtn: document.getElementById("btn-print"),
    progress: document.getElementById("scroll-progress"),
    backToTop: document.getElementById("btn-back-to-top"),
    intentBanner: document.getElementById("intent-banner"),
    intentBannerText: document.getElementById("intent-banner-text"),
    intentBannerOpen: document.getElementById("intent-banner-open"),
    intentBannerClose: document.getElementById("intent-banner-close"),
    navLinks: Array.from(document.querySelectorAll('.nav-links a[href^="#"]')),
    intentChips: Array.from(document.querySelectorAll("[data-intent]")),
    copyEmailHero: document.getElementById("btn-copy-email-hero"),
    copyEmailFooter: document.getElementById("btn-copy-email-footer"),
    heroKpiGrid: document.getElementById("hero-kpi-grid"),
    projectList: document.getElementById("project-list"),
    projectCompactWrap: document.getElementById("project-compact-wrap"),
    internshipList: document.getElementById("internship-list"),
    vizTabs: document.getElementById("viz-tabs"),
    vizGrid: document.getElementById("viz-grid"),
    vizStrip: document.getElementById("viz-strip"),
    skillsGrid: document.getElementById("skills-grid"),
    educationGrid: document.getElementById("education-grid"),
    campusGrid: document.getElementById("campus-grid"),
    gamingContent: document.getElementById("gaming-content"),
    footerIntentList: document.getElementById("footer-intent-list"),
    modalRoot: document.getElementById("modal-root"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalDialog: document.getElementById("modal-dialog"),
    modalTitle: document.getElementById("modal-title"),
    modalSub: document.getElementById("modal-sub"),
    modalClose: document.getElementById("modal-close"),
    modalBody: document.getElementById("modal-body"),
    modalActions: document.getElementById("modal-actions"),
    toast: document.getElementById("toast")
  };

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  /* Safe lead-in bullet renderer: highlights short Chinese prefix before "：" via DOM nodes */
  function createBulletLi(text) {
    const li = document.createElement("li");
    if (typeof text !== "string") return li;
    const colonIdx = text.indexOf("：");
    if (colonIdx > 0 && colonIdx <= 18 && text.slice(0, colonIdx).trim().length > 0) {
      li.appendChild(createEl("strong", "bullet-lead", text.slice(0, colonIdx + 1)));
      li.appendChild(document.createTextNode(text.slice(colonIdx + 1)));
    } else {
      li.textContent = text;
    }
    return li;
  }

  function isSafeHttpUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url);
  }

  function resolveIntentFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("intent") || params.get("role");
      if (raw && data.intents && Object.prototype.hasOwnProperty.call(data.intents, raw)) {
        return raw;
      }
    } catch (_err) {
      // Ignore URL parsing issues
    }
    return "";
  }

  function buildIntentUrl(intentKey) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("role");
      url.searchParams.set("intent", intentKey);
      url.hash = "";
      return url.toString();
    } catch (_err) {
      return "?intent=" + encodeURIComponent(intentKey);
    }
  }

  function showToast(message) {
    if (!els.toast) return;
    if (toastTimer) window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    toastTimer = window.setTimeout(function () {
      els.toast.classList.remove("is-visible");
      toastTimer = null;
    }, 2400);
  }

  async function copyText(text) {
    if (!text) return false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fallback to hidden textarea copy
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.className = "copy-buffer";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_err) {
      ok = false;
    } finally {
      document.body.removeChild(ta);
    }
    return ok;
  }

  function prefersReducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* Theme management */
  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    if (els.themeBtn) {
      els.themeBtn.setAttribute("aria-pressed", resolved === "dark" ? "true" : "false");
      els.themeBtn.setAttribute("aria-label", resolved === "dark" ? "切换浅色模式" : "切换深色模式");
      els.themeBtn.replaceChildren(charts.buildIcon(resolved === "dark" ? "sun" : "moon"));
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, resolved);
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function initTheme() {
    let saved = "light";
    try {
      const v = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (v === "dark" || v === "light") saved = v;
    } catch (_err) {
      saved = "light";
    }
    applyTheme(saved);
  }

  /* Scroll progress bar & Back-to-Top button */
  function initScrollChrome() {
    let ticking = false;
    function update() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (els.progress) {
        const pct = maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))) : 0;
        els.progress.value = pct;
      }
      if (els.backToTop) {
        els.backToTop.classList.toggle("is-visible", window.scrollY > 420);
      }
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    if (els.backToTop) {
      els.backToTop.replaceChildren(charts.buildIcon("arrowUp"));
      els.backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
    }
  }

  /* Scrollspy for sticky header navigation (underline indicator) */
  function initScrollSpy() {
    if (!els.navLinks || !els.navLinks.length) return;
    const sections = els.navLinks
      .map(function (link) {
        const href = link.getAttribute("href");
        const id = href && href.charAt(0) === "#" ? href.slice(1) : "";
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);
    if (!sections.length) return;

    function setActive(activeId) {
      els.navLinks.forEach(function (link) {
        const matched = link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("is-current", matched);
        if (matched) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function updateByPosition() {
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 24) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      if (window.scrollY < 160) {
        setActive("");
        return;
      }
      const probeY = 140;
      let current = sections[0].id;
      sections.forEach(function (sec) {
        if (sec.getBoundingClientRect().top <= probeY) {
          current = sec.id;
        }
      });
      setActive(current);
    }

    if (typeof window.IntersectionObserver === "function") {
      const observer = new window.IntersectionObserver(
        function () { updateByPosition(); },
        { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.25, 0.6] }
      );
      sections.forEach(function (sec) { observer.observe(sec); });
    }

    let spying = false;
    window.addEventListener("scroll", function () {
      if (!spying) {
        spying = true;
        window.requestAnimationFrame(function () {
          updateByPosition();
          spying = false;
        });
      }
    }, { passive: true });
    window.addEventListener("hashchange", updateByPosition);
    updateByPosition();
  }

  /* Focus trap helper for modal (supports HTML & SVG focusables) */
  function trapFocus(container, event) {
    if (!container) return;
    const selector = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = Array.from(container.querySelectorAll(selector)).filter(function (el) {
      return !el.hidden && el.getClientRects().length > 0 && window.getComputedStyle(el).visibility !== "hidden";
    });
    if (!focusables.length) {
      event.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (!container.contains(active)) {
      event.preventDefault();
      first.focus();
      return;
    }
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* Jump and pulse highlight (auto-opens collapsed gaming drawer when targeted) */
  function jumpAndHighlight(domId) {
    const target = document.getElementById(domId);
    if (!target) return;
    if (target.tagName === "DETAILS") {
      target.open = true;
    }
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "center" });
    target.classList.remove("is-highlighted");
    window.requestAnimationFrame(function () {
      target.classList.add("is-highlighted");
    });
    window.setTimeout(function () {
      target.classList.remove("is-highlighted");
    }, 1900);
  }

  /* Modal core */
  function openModal(title, subtitle, bodyNodes, actionNodes, triggerEl) {
    if (!els.modalRoot) return;
    lastTriggerEl = triggerEl || document.activeElement;
    if (els.modalTitle) els.modalTitle.textContent = title;
    if (els.modalSub) els.modalSub.textContent = subtitle || "";
    if (els.modalBody) els.modalBody.replaceChildren.apply(els.modalBody, bodyNodes);
    if (els.modalActions) els.modalActions.replaceChildren.apply(els.modalActions, actionNodes);
    els.modalRoot.hidden = false;
    if (els.modalDialog) els.modalDialog.scrollTop = 0;
    document.body.classList.add("modal-open");
    if (els.modalClose) els.modalClose.focus();
  }

  function closeModal() {
    if (!els.modalRoot || els.modalRoot.hidden) return;
    els.modalRoot.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function findCaseById(caseId) {
    const project = data.projects.find(function (p) { return p.id === caseId; });
    if (project) return project;
    if (data.compactProject && data.compactProject.id === caseId) return data.compactProject;
    if (data.cases && data.cases[caseId]) return data.cases[caseId];
    return null;
  }

  /* Intent Match Modal */
  function openIntentModal(intentKey, triggerEl) {
    const intent = data.intents[intentKey];
    if (!intent) return;
    currentIntentParam = intentKey;

    els.intentChips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-intent") === intentKey);
    });

    const nodes = [];
    nodes.push(createEl("p", "modal-summary", intent.matchSummary));

    const metricsGrid = createEl("div", "modal-metrics");
    intent.highlights.forEach(function (h) {
      const box = createEl("div", "modal-metric-box");
      box.appendChild(createEl("div", "modal-metric-val", h.value + (h.unit ? " " + h.unit : "")));
      box.appendChild(createEl("div", "modal-metric-label", h.label));
      metricsGrid.appendChild(box);
    });
    nodes.push(metricsGrid);

    nodes.push(createEl("p", "modal-summary", "重点技术栈：" + intent.skillFocus));
    nodes.push(createEl("p", "intent-heading", "推荐优先定位（点击关闭弹窗并高亮对应段落）"));

    const recWrap = createEl("div", "modal-recs");
    intent.recommendedIds.forEach(function (rec) {
      const btn = createEl("button", "modal-rec-btn");
      btn.type = "button";
      btn.appendChild(createEl("span", "", rec.label));
      btn.appendChild(createEl("span", "modal-rec-tag", rec.tag));
      btn.addEventListener("click", function () {
        closeModal();
        jumpAndHighlight(rec.id);
      });
      recWrap.appendChild(btn);
    });
    nodes.push(recWrap);

    const actions = [];
    const copyBtn = createEl("button", "btn btn--primary", "复制该方向直达链接");
    copyBtn.type = "button";
    copyBtn.prepend(charts.buildIcon("copy"));
    copyBtn.addEventListener("click", async function () {
      try {
        const ok = await copyText(buildIntentUrl(intentKey));
        showToast(ok ? "已复制 " + intent.label + " 直达链接" : "复制失败，请从地址栏手动复制");
      } catch (_err) {
        showToast("复制失败，请从地址栏手动复制");
      }
    });
    actions.push(copyBtn);

    if (intent.recommendedIds[0] && intent.recommendedIds[0].caseId) {
      const firstCaseId = intent.recommendedIds[0].caseId;
      const caseBtn = createEl("button", "btn", "查看首选图表与复盘");
      caseBtn.type = "button";
      caseBtn.addEventListener("click", function () {
        openCaseModal(firstCaseId, triggerEl);
      });
      actions.push(caseBtn);
    }

    openModal(
      "岗位匹配速览：" + intent.targetTitle,
      "正文完整呈现全部经历，此弹窗帮助你快速聚焦该方向的匹配证据",
      nodes,
      actions,
      triggerEl
    );
  }

  /* Case Study Modal (architecture diagram & interactive experiment chart) */
  function openCaseModal(caseId, triggerEl) {
    const item = findCaseById(caseId);
    if (!item) return;

    const nodes = [];
    if (Array.isArray(item.keyMetrics) && item.keyMetrics.length) {
      const metricsGrid = createEl("div", "modal-metrics");
      item.keyMetrics.forEach(function (m) {
        const box = createEl("div", "modal-metric-box");
        box.appendChild(createEl("div", "modal-metric-val", m.value));
        box.appendChild(createEl("div", "modal-metric-label", m.label));
        metricsGrid.appendChild(box);
      });
      nodes.push(metricsGrid);
    }

    if (item.chartType) {
      const vizSvg = charts.byType(item.chartType);
      if (vizSvg) {
        const vizWrap = createEl("div", "modal-viz");
        vizWrap.appendChild(vizSvg);
        attachChartInsights(vizSvg, vizWrap);
        nodes.push(vizWrap);
      }
    }

    if (item.coverType && item.coverType !== item.chartType) {
      const archSvg = charts.byType(item.coverType);
      if (archSvg) {
        const archWrap = createEl("div", "modal-viz");
        archWrap.appendChild(archSvg);
        nodes.push(archWrap);
      }
    }

    if (Array.isArray(item.details) && item.details.length) {
      const ul = createEl("ul", "modal-list");
      item.details.forEach(function (d) {
        ul.appendChild(createBulletLi(d));
      });
      nodes.push(ul);
    }

    if (Array.isArray(item.tags) && item.tags.length) {
      const tagRow = createEl("div", "tag-row");
      item.tags.forEach(function (t) {
        tagRow.appendChild(createEl("span", "tag", t));
      });
      nodes.push(tagRow);
    }

    const actions = [];
    if (item.link && isSafeHttpUrl(item.link.url)) {
      const a = createEl("a", "btn btn--primary", item.link.label);
      a.href = item.link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.appendChild(charts.buildIcon("external"));
      actions.push(a);
    }
    const closeBtn = createEl("button", "btn", "返回简历正文");
    closeBtn.type = "button";
    closeBtn.addEventListener("click", closeModal);
    actions.push(closeBtn);

    openModal(
      item.title,
      (item.subtitle ? item.subtitle + " | " : "") + item.period,
      nodes,
      actions,
      triggerEl
    );
  }

  /* Render clickable Hero KPI ledger tiles */
  function renderHeroKpis() {
    if (!els.heroKpiGrid || !Array.isArray(data.heroKpis)) return;
    const frag = document.createDocumentFragment();
    data.heroKpis.forEach(function (kpi) {
      const btn = createEl("button", "hero-kpi-item");
      btn.type = "button";
      btn.setAttribute("aria-label", kpi.value + " " + kpi.unit + "，" + kpi.label + "，点击跳转定位");

      const valEl = createEl("div", "metric-val", kpi.value);
      valEl.appendChild(createEl("span", "metric-unit", kpi.unit));
      btn.appendChild(valEl);
      btn.appendChild(createEl("div", "metric-label", kpi.label));

      btn.addEventListener("click", function () {
        if (kpi.vizTab) {
          switchVizTab(kpi.vizTab, false);
        }
        jumpAndHighlight(kpi.targetId);
      });
      frag.appendChild(btn);
    });
    els.heroKpiGrid.replaceChildren(frag);
  }

  /* Render 3 numbered editorial flagship projects + compact Spring Boot engineering row */
  function renderProjects() {
    if (!els.projectList) return;
    const frag = document.createDocumentFragment();
    data.projects.forEach(function (proj) {
      const card = createEl("article", "project-item");
      card.id = proj.domId;

      const main = createEl("div", "project-main");
      const head = createEl("div", "entry-head");
      const titleGroup = createEl("div", "entry-title-group");
      if (proj.index) {
        titleGroup.appendChild(createEl("span", "project-index", proj.index));
      }
      titleGroup.appendChild(createEl("h3", "entry-title", proj.title));
      head.appendChild(titleGroup);
      head.appendChild(createEl("span", "entry-period", proj.period));
      main.appendChild(head);

      main.appendChild(createEl("p", "entry-role", proj.subtitle));

      const ul = createEl("ul", "entry-bullets");
      proj.details.forEach(function (line) {
        ul.appendChild(createBulletLi(line));
      });
      main.appendChild(ul);

      const tagRow = createEl("div", "tag-row");
      proj.tags.forEach(function (t) {
        tagRow.appendChild(createEl("span", "tag", t));
      });
      main.appendChild(tagRow);

      const actions = createEl("div", "entry-actions");
      const detailBtn = createEl("button", "btn btn--soft btn--small", "查看实验图表与架构");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", function () {
        openCaseModal(proj.id, detailBtn);
      });
      actions.appendChild(detailBtn);

      if (proj.link && isSafeHttpUrl(proj.link.url)) {
        const repoLink = createEl("a", "btn btn--small", proj.link.label);
        repoLink.href = proj.link.url;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.appendChild(charts.buildIcon("external"));
        actions.appendChild(repoLink);
      }
      main.appendChild(actions);
      card.appendChild(main);

      // Right theme-reactive architecture preview & 3-KPI strip
      const aside = createEl("div", "project-aside");
      const previewBtn = createEl("button", "project-preview-btn");
      previewBtn.type = "button";
      previewBtn.setAttribute("aria-label", "放大查看 " + proj.title + " 架构图与实验数据");
      if (proj.coverType) {
        const svg = charts.byType(proj.coverType);
        if (svg) previewBtn.appendChild(svg);
      }
      previewBtn.addEventListener("click", function () {
        openCaseModal(proj.id, previewBtn);
      });
      aside.appendChild(previewBtn);

      if (proj.previewCaption) {
        aside.appendChild(createEl("p", "project-preview-caption", proj.previewCaption));
      }

      if (Array.isArray(proj.keyMetrics)) {
        const kpiRow = createEl("div", "project-kpi-mini");
        proj.keyMetrics.forEach(function (m) {
          const box = createEl("div", "mini-kpi");
          box.appendChild(createEl("span", "mini-kpi-val", m.value));
          box.appendChild(createEl("span", "mini-kpi-label", m.label));
          kpiRow.appendChild(box);
        });
        aside.appendChild(kpiRow);
      }

      card.appendChild(aside);
      frag.appendChild(card);
    });
    els.projectList.replaceChildren(frag);

    // Compact Spring Boot engineering bar
    if (els.projectCompactWrap && data.compactProject) {
      const cp = data.compactProject;
      const bar = createEl("article", "project-compact");
      bar.id = cp.domId;

      const cpMain = createEl("div", "project-compact-main");
      const cpHead = createEl("div", "entry-head");
      cpHead.appendChild(createEl("h3", "project-compact-title", cp.title));
      cpHead.appendChild(createEl("span", "entry-period", cp.period));
      cpMain.appendChild(cpHead);
      cpMain.appendChild(createEl("p", "project-compact-summary", cp.summary));
      bar.appendChild(cpMain);

      const cpMeta = createEl("div", "project-compact-meta");
      const tags = createEl("div", "tag-row");
      cp.tags.slice(0, 3).forEach(function (t) {
        tags.appendChild(createEl("span", "tag", t));
      });
      cpMeta.appendChild(tags);

      const cpBtn = createEl("button", "btn btn--soft btn--small", "查看架构与复盘");
      cpBtn.type = "button";
      cpBtn.addEventListener("click", function () {
        openCaseModal(cp.id, cpBtn);
      });
      cpMeta.appendChild(cpBtn);
      bar.appendChild(cpMeta);

      els.projectCompactWrap.replaceChildren(bar);
    }
  }

  /* Render Internships directly with FULL bullets on homepage */
  function renderInternships() {
    if (!els.internshipList) return;
    const frag = document.createDocumentFragment();
    data.internships.forEach(function (item) {
      const card = createEl("article", "internship-card");
      card.id = item.id;

      const head = createEl("div", "entry-head");
      head.appendChild(createEl("h3", "entry-title", item.org));
      head.appendChild(createEl("span", "entry-period", item.period));
      card.appendChild(head);

      card.appendChild(createEl("p", "entry-role", item.role));

      if (Array.isArray(item.metrics) && item.metrics.length) {
        const mRow = createEl("div", "internship-metrics");
        item.metrics.forEach(function (m) {
          mRow.appendChild(createEl("span", "metric-pill", m));
        });
        card.appendChild(mRow);
      }

      const ul = createEl("ul", "entry-bullets");
      item.details.forEach(function (d) {
        ul.appendChild(createBulletLi(d));
      });
      card.appendChild(ul);

      const footer = createEl("div", "internship-footer");
      const tags = createEl("div", "tag-row");
      item.tags.forEach(function (t) {
        tags.appendChild(createEl("span", "tag", t));
      });
      footer.appendChild(tags);

      if (item.caseId) {
        const btn = createEl("button", "btn btn--small", "查看复盘与流程图");
        btn.type = "button";
        btn.addEventListener("click", function () {
          openCaseModal(item.caseId, btn);
        });
        footer.appendChild(btn);
      }

      card.appendChild(footer);
      frag.appendChild(card);
    });
    els.internshipList.replaceChildren(frag);
  }

  /* Shared interactive SVG chart insight binder */
  function attachChartInsights(svg, container, defaultInsight) {
    if (!svg || !container) return;
    const hitRows = Array.from(svg.querySelectorAll(".viz-hit-row"));
    if (!hitRows.length) return;
    const selectedRow = hitRows.find(function (r) { return r.classList.contains("is-selected"); }) || hitRows[0];
    const initialText = defaultInsight || selectedRow.getAttribute("data-insight") || "";
    const insightEl = createEl("p", "viz-insight", initialText);
    insightEl.setAttribute("aria-live", "polite");

    function selectRow(row) {
      hitRows.forEach(function (r) {
        r.classList.toggle("is-selected", r === row);
      });
      const text = row.getAttribute("data-insight");
      if (text) insightEl.textContent = text;
    }

    hitRows.forEach(function (row) {
      row.addEventListener("mouseenter", function () { selectRow(row); });
      row.addEventListener("focus", function () { selectRow(row); });
      row.addEventListener("click", function () { selectRow(row); });
      row.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectRow(row);
        }
      });
    });

    container.appendChild(insightEl);
  }

  /* 3-Tab Quantitative Lab rendering & keyboard support */
  function renderVizCardsForTab(tabId) {
    if (!els.vizGrid || !Array.isArray(data.vizTabs)) return;
    const tab = data.vizTabs.find(function (t) { return t.id === tabId; }) || data.vizTabs[0];
    if (!tab) return;
    els.vizGrid.setAttribute("aria-labelledby", "viz-tab-" + tab.id);

    const frag = document.createDocumentFragment();
    tab.cards.forEach(function (c) {
      const box = createEl("article", "viz-card");
      box.appendChild(createEl("h3", "viz-card-title", c.title));
      box.appendChild(createEl("p", "viz-card-sub", c.sub));
      const svg = charts.byType(c.chartType);
      if (svg) {
        box.appendChild(svg);
        attachChartInsights(svg, box, c.defaultInsight);
      } else {
        box.appendChild(createEl("p", "viz-insight", c.defaultInsight || ""));
      }
      frag.appendChild(box);
    });
    els.vizGrid.replaceChildren(frag);
  }

  function switchVizTab(tabId, focusButton) {
    if (!els.vizTabs || !Array.isArray(data.vizTabs)) return;
    if (!data.vizTabs.some(function (t) { return t.id === tabId; })) return;
    activeVizTabId = tabId;
    const tabBtns = Array.from(els.vizTabs.querySelectorAll('[role="tab"]'));
    tabBtns.forEach(function (btn) {
      const selected = btn.getAttribute("data-tab") === tabId;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && focusButton) btn.focus();
    });
    renderVizCardsForTab(tabId);
  }

  function renderVizDashboard() {
    if (!els.vizTabs || !els.vizGrid || !Array.isArray(data.vizTabs)) return;
    const tabFrag = document.createDocumentFragment();
    data.vizTabs.forEach(function (tab, idx) {
      const selected = tab.id === activeVizTabId;
      const btn = createEl("button", "viz-tab", tab.label);
      btn.type = "button";
      btn.id = "viz-tab-" + tab.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-tab", tab.id);
      btn.setAttribute("aria-controls", "viz-grid");
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      btn.addEventListener("click", function () {
        switchVizTab(tab.id, false);
      });
      btn.addEventListener("keydown", function (event) {
        let nextIdx = -1;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % data.vizTabs.length;
        else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + data.vizTabs.length) % data.vizTabs.length;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = data.vizTabs.length - 1;
        if (nextIdx >= 0) {
          event.preventDefault();
          switchVizTab(data.vizTabs[nextIdx].id, true);
        }
      });
      tabFrag.appendChild(btn);
    });
    els.vizTabs.replaceChildren(tabFrag);
    renderVizCardsForTab(activeVizTabId);
  }

  function renderVizStrip() {
    if (!els.vizStrip || !Array.isArray(data.vizStrip)) return;
    const frag = document.createDocumentFragment();
    data.vizStrip.forEach(function (it) {
      const btn = createEl("button", "viz-strip-item");
      btn.type = "button";
      btn.setAttribute("data-tone", it.tone);
      btn.setAttribute("aria-label", it.value + " " + it.unit + "，" + it.label + "，点击查看详情");

      const valEl = createEl("span", "viz-strip-val", it.value + " ");
      valEl.appendChild(createEl("span", "viz-strip-unit", it.unit));
      btn.appendChild(valEl);
      btn.appendChild(createEl("span", "viz-strip-label", it.label));
      btn.addEventListener("click", function () {
        openCaseModal(it.caseId, btn);
      });
      frag.appendChild(btn);
    });
    els.vizStrip.replaceChildren(frag);
  }

  /* Render Skills Matrix */
  function renderSkills() {
    if (!els.skillsGrid) return;
    const frag = document.createDocumentFragment();
    data.skills.forEach(function (skill) {
      const card = createEl("article", "skill-card");
      const head = createEl("div", "skill-head");
      head.appendChild(createEl("h3", "skill-title", skill.group));
      head.appendChild(createEl("span", "skill-level", skill.level));
      card.appendChild(head);

      card.appendChild(createEl("p", "skill-detail", skill.detail));

      if (Array.isArray(skill.evidence) && skill.evidence.length) {
        const ev = createEl("div", "skill-evidence");
        skill.evidence.forEach(function (e) {
          const btn = createEl("button", "btn btn--small", e.label);
          btn.type = "button";
          btn.addEventListener("click", function () {
            openCaseModal(e.caseId, btn);
          });
          ev.appendChild(btn);
        });
        card.appendChild(ev);
      }
      frag.appendChild(card);
    });
    els.skillsGrid.replaceChildren(frag);
  }

  /* Render Education */
  function renderEducation() {
    if (!els.educationGrid) return;
    const frag = document.createDocumentFragment();
    data.education.forEach(function (edu) {
      const card = createEl("article", "education-card");
      const head = createEl("div", "entry-head");
      head.appendChild(createEl("h3", "entry-title", edu.school));
      head.appendChild(createEl("span", "entry-period", edu.period));
      card.appendChild(head);

      card.appendChild(createEl("p", "education-degree", edu.degree));
      const ul = createEl("ul", "entry-bullets");
      edu.details.forEach(function (d) {
        ul.appendChild(createBulletLi(d));
      });
      card.appendChild(ul);
      frag.appendChild(card);
    });
    els.educationGrid.replaceChildren(frag);
  }

  /* Render Campus (single wide card) */
  function renderCampus() {
    if (!els.campusGrid || !Array.isArray(data.campus)) return;
    const frag = document.createDocumentFragment();
    data.campus.forEach(function (item) {
      const card = createEl("article", "campus-card");
      const head = createEl("div", "entry-head");
      head.appendChild(createEl("h3", "campus-title", item.org));
      head.appendChild(createEl("span", "entry-period", item.period));
      card.appendChild(head);
      card.appendChild(createEl("p", "campus-role", item.role));
      card.appendChild(createEl("p", "campus-detail", item.detail));
      frag.appendChild(card);
    });
    els.campusGrid.replaceChildren(frag);
  }

  /* Render Gaming inside collapsed <details> drawer */
  function renderGaming() {
    if (!els.gamingContent) return;
    const barsWrap = createEl("div", "gaming-bars-wrap");
    barsWrap.appendChild(charts.buildGamingBarsSvg());

    const badgesGrid = createEl("div", "gaming-badges");
    data.gaming.badges.forEach(function (b) {
      const card = createEl("div", "gaming-badge");
      card.appendChild(createEl("div", "gaming-badge-name", b.game));
      card.appendChild(createEl("div", "gaming-badge-stat", b.stat));
      card.appendChild(createEl("div", "gaming-badge-detail", b.detail));
      badgesGrid.appendChild(card);
    });

    const othersP = createEl("p", "gaming-note", "其他涉猎：" + data.gaming.others);
    const prefP = createEl("p", "gaming-note", "偏好与拆解视角：" + data.gaming.preference);

    els.gamingContent.replaceChildren(barsWrap, badgesGrid, othersP, prefP);
  }

  /* Render Footer Quick Intent List */
  function renderFooterIntents() {
    if (!els.footerIntentList) return;
    const frag = document.createDocumentFragment();
    data.intentOrder.forEach(function (key) {
      const intent = data.intents[key];
      const btn = createEl("button", "share-btn");
      btn.type = "button";
      btn.appendChild(createEl("span", "", intent.label));
      btn.appendChild(createEl("span", "share-param", "?intent=" + key));
      btn.addEventListener("click", function () {
        openIntentModal(key, btn);
      });
      frag.appendChild(btn);
    });
    els.footerIntentList.replaceChildren(frag);
  }

  /* Bind controls */
  function bindEvents() {
    if (els.modalClose) {
      els.modalClose.replaceChildren(charts.buildIcon("close"));
      els.modalClose.addEventListener("click", closeModal);
    }
    if (els.modalBackdrop) els.modalBackdrop.addEventListener("click", closeModal);

    if (els.themeBtn) {
      els.themeBtn.addEventListener("click", function () {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next);
        showToast(next === "dark" ? "已切换至深色工程模式" : "已切换至暖纸护眼模式");
      });
    }

    if (els.printBtn) {
      els.printBtn.prepend(charts.buildIcon("print"));
      els.printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    [els.copyEmailHero, els.copyEmailFooter].forEach(function (btn) {
      if (!btn) return;
      btn.prepend(charts.buildIcon("copy"));
      btn.addEventListener("click", async function () {
        const email = data.profile && data.profile.email ? data.profile.email : "";
        const ok = await copyText(email);
        showToast(ok ? "已复制邮箱 " + email : "请手动复制邮箱");
      });
    });

    els.intentChips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        const key = chip.getAttribute("data-intent");
        if (key && data.intents[key]) {
          openIntentModal(key, chip);
        }
      });
    });

    if (currentIntentParam && els.intentBanner && els.intentBannerText) {
      const intent = data.intents[currentIntentParam];
      els.intentBannerText.textContent = "你正在通过「" + intent.label + "」专属链接访问（正文完整展示全部工程与实习经历）。";
      els.intentBanner.hidden = false;
      els.intentChips.forEach(function (chip) {
        chip.classList.toggle("is-active", chip.getAttribute("data-intent") === currentIntentParam);
      });
      if (els.intentBannerOpen) {
        els.intentBannerOpen.addEventListener("click", function () {
          openIntentModal(currentIntentParam, els.intentBannerOpen);
        });
      }
      if (els.intentBannerClose) {
        els.intentBannerClose.addEventListener("click", function () {
          els.intentBanner.hidden = true;
        });
      }
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && els.modalRoot && !els.modalRoot.hidden) {
        closeModal();
        return;
      }
      if (event.key === "Tab" && els.modalRoot && !els.modalRoot.hidden) {
        trapFocus(els.modalDialog, event);
      }
    });
  }

  initTheme();
  renderHeroKpis();
  renderProjects();
  renderInternships();
  renderVizDashboard();
  renderVizStrip();
  renderSkills();
  renderEducation();
  renderCampus();
  renderGaming();
  renderFooterIntents();
  bindEvents();
  initScrollChrome();
  initScrollSpy();
})();
