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
    heroShowcaseBtn: document.getElementById("hero-showcase-btn"),
    heroShowcaseHint: document.getElementById("hero-showcase-hint"),
    copyEmailHero: document.getElementById("btn-copy-email-hero"),
    copyEmailFooter: document.getElementById("btn-copy-email-footer"),
    projectGrid: document.getElementById("project-grid"),
    vizGrid: document.getElementById("viz-grid"),
    timelineList: document.getElementById("timeline-list"),
    timelineFilters: Array.from(document.querySelectorAll("[data-timeline-filter]")),
    skillsGrid: document.getElementById("skills-grid"),
    gamingPanel: document.getElementById("gaming-panel"),
    gamingBadges: document.getElementById("gaming-badges"),
    gamingDetailsBody: document.getElementById("gaming-details-body"),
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
      // Ignore URL parsing issues on restricted origins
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

  /* Theme management (default light, persisted dark option) */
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
      // Ignore storage quota / privacy mode errors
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

  /* Native <progress> scroll indicator */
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

  /* Scroll + temporary highlight pulse */
  function jumpAndHighlight(domId) {
    const target = document.getElementById(domId);
    if (!target) return;
    target.hidden = false;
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
  function openLightbox(src, caption, trigger) {
    if (!els.lightboxRoot || !els.lightboxImg) return;
    els.lightboxImg.src = src;
    els.lightboxImg.alt = caption || "实机截图预览";
    if (els.lightboxCaption) els.lightboxCaption.textContent = caption || "";
    els.lightboxRoot.hidden = false;
    document.body.classList.add("modal-open");
    if (trigger) els.lightboxRoot.dataset.returnTo = "true";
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

  /* Intent Match Modal (triggered by 4 Hero chips or footer links) */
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
      const val = createEl("div", "modal-metric-val", h.value + (h.unit ? " " + h.unit : ""));
      box.appendChild(val);
      box.appendChild(createEl("div", "modal-metric-label", h.label));
      metricsGrid.appendChild(box);
    });
    nodes.push(metricsGrid);

    const skillNote = createEl("p", "modal-summary", "重点技术栈：" + intent.skillFocus);
    nodes.push(skillNote);

    const recHeading = createEl("p", "intent-heading", "推荐优先查看（点击关闭弹窗并定位高亮）");
    nodes.push(recHeading);

    const recWrap = createEl("div", "modal-recs");
    intent.recommendedIds.forEach(function (rec) {
      const btn = createEl("button", "modal-rec-btn");
      btn.type = "button";
      btn.appendChild(createEl("span", "", rec.label));
      btn.appendChild(createEl("span", "modal-rec-tag", rec.tag));
      btn.addEventListener("click", function () {
        closeModal();
        if (rec.id === "gaming") {
          jumpAndHighlight("gaming");
        } else {
          jumpAndHighlight(rec.id);
        }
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
      const caseBtn = createEl("button", "btn", "直接查看首选案例");
      caseBtn.type = "button";
      caseBtn.appendChild(charts.buildIcon("arrowRight"));
      caseBtn.addEventListener("click", function () {
        openCaseModal(firstCaseId, triggerEl);
      });
      actions.push(caseBtn);
    }

    openModal(
      "岗位匹配速览：" + intent.targetTitle,
      "正文保持通用全量展示，此弹窗帮助你快速聚焦该方向的匹配证据",
      nodes,
      actions,
      triggerEl
    );
  }

  /* Case Study Modal (Projects & Internships) */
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

    // Dual-screenshot interactive switcher for 《铲铲残局》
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
        captionEl.textContent = s.caption + "（点击图片可放大查看）";
        Array.from(tabs.children).forEach(function (t, ti) {
          t.setAttribute("aria-pressed", ti === idx ? "true" : "false");
        });
      }

      item.screenshots.forEach(function (s, idx) {
        const label = idx === 0 ? "5×6 布阵实机图" : "自动战斗回放图";
        const tb = createEl("button", "filter-pill", label);
        tb.type = "button";
        tb.addEventListener("click", function () {
          setShot(idx);
        });
        tabs.appendChild(tb);
      });

      shotBtn.addEventListener("click", function () {
        const cur = item.screenshots[activeIdx];
        openLightbox(cur.src, cur.caption, shotBtn);
      });

      setShot(0);
      gallery.appendChild(tabs);
      gallery.appendChild(shotBtn);
      gallery.appendChild(captionEl);
      nodes.push(gallery);
    }

    // Embedded SVG diagram / quantitative chart
    if (item.chartType) {
      const vizSvg = charts.byType(item.chartType);
      if (vizSvg) {
        const vizWrap = createEl("div", "modal-viz");
        vizWrap.appendChild(vizSvg);
        nodes.push(vizWrap);
      }
    }

    // Detailed bullet list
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

  /* Render Project Gallery */
  function renderProjects() {
    if (!els.projectGrid) return;
    const frag = document.createDocumentFragment();
    data.projects.forEach(function (proj) {
      const card = createEl("article", proj.featured ? "project-card project-card--featured" : "project-card");
      card.id = proj.domId;

      const media = createEl("div", "project-media");
      if (proj.coverImage) {
        const img = createEl("img", "project-media-img");
        img.src = proj.coverImage;
        img.alt = proj.coverAlt || proj.title;
        img.loading = "lazy";
        media.appendChild(img);
      } else if (proj.coverType) {
        const svg = charts.byType(proj.coverType);
        if (svg) media.appendChild(svg);
      }
      card.appendChild(media);

      const body = createEl("div", "project-body");
      const meta = createEl("div", "project-meta");
      meta.appendChild(createEl("span", "", proj.subtitle));
      meta.appendChild(createEl("span", "project-period", proj.period));
      body.appendChild(meta);

      body.appendChild(createEl("h3", "project-title", proj.title));
      body.appendChild(createEl("p", "project-summary", proj.summary));

      if (Array.isArray(proj.keyMetrics)) {
        const stats = createEl("div", "project-stats");
        proj.keyMetrics.forEach(function (m) {
          const s = createEl("div");
          s.appendChild(createEl("span", "project-stat-val", m.value));
          s.appendChild(createEl("span", "project-stat-label", m.label));
          stats.appendChild(s);
        });
        body.appendChild(stats);
      }

      const tags = createEl("div", "tag-row");
      proj.tags.forEach(function (t) {
        tags.appendChild(createEl("span", "tag", t));
      });
      body.appendChild(tags);

      const footer = createEl("div", "project-footer");
      const detailBtn = createEl("button", "btn btn--primary btn--small", "查看深度案例");
      detailBtn.type = "button";
      detailBtn.appendChild(charts.buildIcon("arrowRight"));
      detailBtn.addEventListener("click", function () {
        openCaseModal(proj.id, detailBtn);
      });
      footer.appendChild(detailBtn);

      if (proj.link && isSafeHttpUrl(proj.link.url)) {
        const repoLink = createEl("a", "btn btn--small", proj.link.label);
        repoLink.href = proj.link.url;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.appendChild(charts.buildIcon("external"));
        footer.appendChild(repoLink);
      }

      body.appendChild(footer);
      card.appendChild(body);
      frag.appendChild(card);
    });
    els.projectGrid.replaceChildren(frag);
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
        sub: "分栏展示不同量级实测指标，避免对数或轴压扁",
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

  /* Render Interactive Timeline */
  function renderTimeline() {
    if (!els.timelineList) return;
    const frag = document.createDocumentFragment();
    data.timeline.forEach(function (item) {
      const row = createEl("article", "timeline-item");
      row.id = item.id;
      row.setAttribute("data-type", item.type);

      const head = createEl("div", "timeline-head");
      head.appendChild(createEl("h3", "timeline-org", item.org));
      head.appendChild(createEl("span", "timeline-period", item.period));
      row.appendChild(head);

      row.appendChild(createEl("p", "timeline-role", item.role));
      row.appendChild(createEl("p", "timeline-summary", item.summary));

      if (Array.isArray(item.highlights) && item.highlights.length) {
        const bullets = createEl("div", "timeline-bullets");
        item.highlights.forEach(function (h) {
          bullets.appendChild(createEl("span", "", h));
        });
        row.appendChild(bullets);
      }

      const footer = createEl("div", "timeline-footer");
      const tags = createEl("div", "tag-row");
      item.tags.forEach(function (t) {
        tags.appendChild(createEl("span", "tag", t));
      });
      footer.appendChild(tags);

      if (item.caseId) {
        const detailBtn = createEl("button", "btn btn--small", "查看复盘与流程图");
        detailBtn.type = "button";
        detailBtn.appendChild(charts.buildIcon("arrowRight"));
        detailBtn.addEventListener("click", function () {
          openCaseModal(item.caseId, detailBtn);
        });
        footer.appendChild(detailBtn);
      }

      row.appendChild(footer);
      frag.appendChild(row);
    });
    els.timelineList.replaceChildren(frag);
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

  /* Render Gaming Section */
  function renderGaming() {
    if (els.gamingPanel) {
      els.gamingPanel.replaceChildren(
        createEl("h3", "viz-card-title", "主力单品时长对比（0 起点）"),
        charts.buildGamingBarsSvg()
      );
    }
    if (els.gamingBadges) {
      const frag = document.createDocumentFragment();
      data.gaming.badges.forEach(function (b) {
        const card = createEl("div", "gaming-badge");
        card.appendChild(createEl("div", "gaming-badge-name", b.game));
        card.appendChild(createEl("div", "gaming-badge-stat", b.stat));
        card.appendChild(createEl("div", "gaming-badge-detail", b.detail));
        frag.appendChild(card);
      });
      els.gamingBadges.replaceChildren(frag);
    }
    if (els.gamingDetailsBody) {
      els.gamingDetailsBody.replaceChildren(
        createEl("p", "", "其他涉猎：" + data.gaming.others),
        createEl("p", "", "偏好与拆解视角：" + data.gaming.preference)
      );
    }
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

  /* Bind static controls & keyboard events */
  function bindEvents() {
    if (els.modalClose) {
      els.modalClose.replaceChildren(charts.buildIcon("close"));
      els.modalClose.addEventListener("click", closeModal);
    }
    if (els.modalBackdrop) els.modalBackdrop.addEventListener("click", closeModal);
    if (els.lightboxClose) els.lightboxClose.addEventListener("click", closeLightbox);
    if (els.lightboxBackdrop) els.lightboxBackdrop.addEventListener("click", closeLightbox);

    if (els.heroShowcaseHint) {
      els.heroShowcaseHint.prepend(charts.buildIcon("zoom"));
    }
    if (els.heroShowcaseBtn) {
      els.heroShowcaseBtn.addEventListener("click", function () {
        openLightbox(
          "assets/chancan-board.jpg",
          "《铲铲残局》5×6 战术布阵棋盘实机界面（敌情预告、原地射程与单位档案）",
          els.heroShowcaseBtn
        );
      });
    }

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

    els.timelineFilters.forEach(function (pill) {
      pill.addEventListener("click", function () {
        const filter = pill.getAttribute("data-timeline-filter");
        els.timelineFilters.forEach(function (p) {
          p.setAttribute("aria-pressed", p === pill ? "true" : "false");
        });
        if (!els.timelineList) return;
        Array.from(els.timelineList.children).forEach(function (item) {
          const itemType = item.getAttribute("data-type");
          item.hidden = !(filter === "all" || filter === itemType);
        });
      });
    });

    if (currentIntentParam && els.intentBanner && els.intentBannerText) {
      const intent = data.intents[currentIntentParam];
      els.intentBannerText.textContent = "你正在通过「" + intent.label + "」专属链接访问（正文展示完整通用经历）。";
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

  // Bootstrap
  initTheme();
  renderProjects();
  renderVizDashboard();
  renderTimeline();
  renderSkills();
  renderGaming();
  renderFooterIntents();
  bindEvents();
  initScrollProgress();
})();
