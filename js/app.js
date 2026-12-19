(function () {
  "use strict";

  const data = window.RESUME_DATA;
  const charts = window.PORTFOLIO_CHARTS;
  if (!data || !charts) return;

  const THEME_STORAGE_KEY = "yutao-resume-theme";
  let lastTriggerEl = null;
  let toastTimer = null;
  let currentIntentParam = resolveIntentFromUrl();

  const els = {
    themeBtn: document.getElementById("btn-theme"),
    printBtn: document.getElementById("btn-print"),
    progress: document.getElementById("scroll-progress"),
    intentBanner: document.getElementById("intent-banner"),
    intentBannerText: document.getElementById("intent-banner-text"),
    intentBannerOpen: document.getElementById("intent-banner-open"),
    intentBannerClose: document.getElementById("intent-banner-close"),
    intentChips: Array.from(document.querySelectorAll("[data-intent]")),
    copyEmailHero: document.getElementById("btn-copy-email-hero"),
    copyEmailFooter: document.getElementById("btn-copy-email-footer"),
    projectList: document.getElementById("project-list"),
    internshipList: document.getElementById("internship-list"),
    vizGrid: document.getElementById("viz-grid"),
    skillsGrid: document.getElementById("skills-grid"),
    educationGrid: document.getElementById("education-grid"),
    gamingDetails: document.getElementById("gaming"),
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
    lightboxRoot: document.getElementById("lightbox-root"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close"),
    toast: document.getElementById("toast")
  };

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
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
    const url = new URL(window.location.href);
    url.searchParams.delete("role");
    url.searchParams.set("intent", intentKey);
    url.hash = "";
    return url.toString();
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

  /* Scroll progress bar */
  function initScrollProgress() {
    if (!els.progress) return;
    let ticking = false;
    function update() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))) : 0;
      els.progress.value = pct;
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

  /* Lightbox */
  function openLightbox(src, caption) {
    if (!els.lightboxRoot || !els.lightboxImg) return;
    els.lightboxImg.src = src;
    els.lightboxImg.alt = caption || "实机截图预览";
    if (els.lightboxCaption) els.lightboxCaption.textContent = caption || "";
    els.lightboxRoot.hidden = false;
    document.body.classList.add("modal-open");
    if (els.lightboxClose) els.lightboxClose.focus();
  }

  function closeLightbox() {
    if (!els.lightboxRoot || els.lightboxRoot.hidden) return;
    els.lightboxRoot.hidden = true;
    if (!els.modalRoot || els.modalRoot.hidden) {
      document.body.classList.remove("modal-open");
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }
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
    if (!els.lightboxRoot || els.lightboxRoot.hidden) {
      document.body.classList.remove("modal-open");
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function findCaseById(caseId) {
    const project = data.projects.find(function (p) { return p.id === caseId; });
    if (project) return project;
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
      const ok = await copyText(buildIntentUrl(intentKey));
      showToast(ok ? "已复制 " + intent.label + " 直达链接" : "复制失败，请从地址栏手动复制");
    });
    actions.push(copyBtn);

    if (intent.recommendedIds[0] && intent.recommendedIds[0].caseId) {
      const firstCaseId = intent.recommendedIds[0].caseId;
      const caseBtn = createEl("button", "btn", "查看首选图表与复盘");
      caseBtn.type = "button";
      caseBtn.appendChild(charts.buildIcon("arrowRight"));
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

  /* Case Study Modal (architecture diagram, evaluation chart, or dual screenshots) */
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

    if (Array.isArray(item.screenshots) && item.screenshots.length) {
      const gallery = createEl("div", "modal-gallery");
      const tabs = createEl("div", "modal-gallery-tabs");
      const shotBtn = createEl("button", "modal-shot-btn");
      shotBtn.type = "button";
      const shotImg = createEl("img", "modal-shot-img");
      shotBtn.appendChild(shotImg);
      const captionEl = createEl("p", "modal-shot-caption");

      let activeIdx = 0;
      function setShot(idx) {
        activeIdx = idx;
        const s = item.screenshots[idx];
        shotImg.src = s.src;
        shotImg.alt = s.caption;
        captionEl.textContent = s.caption + "（点击图片可放大预览）";
        Array.from(tabs.children).forEach(function (t, ti) {
          t.setAttribute("aria-pressed", ti === idx ? "true" : "false");
        });
      }

      item.screenshots.forEach(function (_s, idx) {
        const tb = createEl("button", "filter-pill", idx === 0 ? "5×6 布阵实机图" : "自动战斗回放图");
        tb.type = "button";
        tb.addEventListener("click", function () {
          setShot(idx);
        });
        tabs.appendChild(tb);
      });

      shotBtn.addEventListener("click", function () {
        const cur = item.screenshots[activeIdx];
        openLightbox(cur.src, cur.caption);
      });

      setShot(0);
      gallery.appendChild(tabs);
      gallery.appendChild(shotBtn);
      gallery.appendChild(captionEl);
      nodes.push(gallery);
    }

    if (item.chartType) {
      const vizSvg = charts.byType(item.chartType);
      if (vizSvg) {
        const vizWrap = createEl("div", "modal-viz");
        vizWrap.appendChild(vizSvg);
        nodes.push(vizWrap);
      }
    }

    if (Array.isArray(item.details) && item.details.length) {
      const ul = createEl("ul", "modal-list");
      item.details.forEach(function (d) {
        ul.appendChild(createEl("li", "", d));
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

  /* Render Projects directly with FULL technical bullet points on homepage */
  function renderProjects() {
    if (!els.projectList) return;
    const frag = document.createDocumentFragment();
    data.projects.forEach(function (proj) {
      const card = createEl("article", "project-item");
      card.id = proj.domId;

      const main = createEl("div", "project-main");
      const head = createEl("div", "entry-head");
      head.appendChild(createEl("h3", "entry-title", proj.title));
      head.appendChild(createEl("span", "entry-period", proj.period));
      main.appendChild(head);

      main.appendChild(createEl("p", "entry-role", proj.subtitle));

      const ul = createEl("ul", "entry-bullets");
      proj.details.forEach(function (line) {
        ul.appendChild(createEl("li", "", line));
      });
      main.appendChild(ul);

      const tagRow = createEl("div", "tag-row");
      proj.tags.forEach(function (t) {
        tagRow.appendChild(createEl("span", "tag", t));
      });
      main.appendChild(tagRow);

      const actions = createEl("div", "entry-actions");
      const detailLabel = proj.screenshots ? "查看双实机图与流程" : "查看架构与量化图";
      const detailBtn = createEl("button", "btn btn--primary btn--small", detailLabel);
      detailBtn.type = "button";
      detailBtn.appendChild(charts.buildIcon("arrowRight"));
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

      // Right compact visual aside
      const aside = createEl("div", "project-aside");
      const previewBtn = createEl(
        "button",
        proj.coverImage ? "project-preview-btn project-preview-btn--img" : "project-preview-btn"
      );
      previewBtn.type = "button";
      previewBtn.setAttribute("aria-label", "放大查看 " + proj.title + " 图表或实机图");
      if (proj.coverImage) {
        const img = createEl("img", "project-thumb");
        img.src = proj.coverImage;
        img.alt = proj.coverAlt || proj.title;
        img.loading = "lazy";
        previewBtn.appendChild(img);
        previewBtn.addEventListener("click", function () {
          openCaseModal(proj.id, previewBtn);
        });
      } else if (proj.coverType) {
        const svg = charts.byType(proj.coverType);
        if (svg) previewBtn.appendChild(svg);
        previewBtn.addEventListener("click", function () {
          openCaseModal(proj.id, previewBtn);
        });
      }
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
        ul.appendChild(createEl("li", "", d));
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
        btn.appendChild(charts.buildIcon("arrowRight"));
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

  /* Render Quantitative Visualization Dashboard */
  function renderVizDashboard() {
    if (!els.vizGrid) return;
    const cards = [
      {
        title: "示波器程控自动化提效",
        sub: "晶晨半导体 DisplayHDR-CTS：人工调机 vs 程控采集",
        svg: charts.buildOscilloscopeChart()
      },
      {
        title: "LLM 双层评测定位执行瓶颈",
        sub: "90 / 336 条用例实测执行层准确率 → 约束兜底",
        svg: charts.buildLlmEvalChart()
      },
      {
        title: "工程验证与缺陷闭环规模",
        sub: "分栏展示不同量级实测指标，避免轴压扁",
        svg: charts.buildVerificationScaleChart()
      }
    ];
    const frag = document.createDocumentFragment();
    cards.forEach(function (c) {
      const box = createEl("article", "viz-card");
      box.appendChild(createEl("h3", "viz-card-title", c.title));
      box.appendChild(createEl("p", "viz-card-sub", c.sub));
      box.appendChild(c.svg);
      frag.appendChild(box);
    });
    els.vizGrid.replaceChildren(frag);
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
        ul.appendChild(createEl("li", "", d));
      });
      card.appendChild(ul);
      frag.appendChild(card);
    });
    els.educationGrid.replaceChildren(frag);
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
    if (els.lightboxClose) els.lightboxClose.addEventListener("click", closeLightbox);
    if (els.lightboxBackdrop) els.lightboxBackdrop.addEventListener("click", closeLightbox);

    if (els.themeBtn) {
      els.themeBtn.addEventListener("click", function () {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        applyTheme(next);
        showToast(next === "dark" ? "已切换至深色工程模式" : "已切换至明亮工作室模式");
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
      chip.prepend(charts.buildIcon("arrowRight"));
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
      if (event.key === "Escape") {
        if (els.lightboxRoot && !els.lightboxRoot.hidden) {
          closeLightbox();
        } else if (els.modalRoot && !els.modalRoot.hidden) {
          closeModal();
        }
      }
    });
  }

  initTheme();
  renderProjects();
  renderInternships();
  renderVizDashboard();
  renderSkills();
  renderEducation();
  renderGaming();
  renderFooterIntents();
  bindEvents();
  initScrollProgress();
})();
