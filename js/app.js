(function () {
  "use strict";

  const data = window.RESUME_DATA;
  if (!data || !data.roles) return;

  const DEFAULT_ROLE = "ai";
  const validRoles = new Set(data.roleOrder || Object.keys(data.roles));

  const els = {
    roleTitle: document.getElementById("hero-role-title"),
    heroSummary: document.getElementById("hero-summary"),
    metricRail: document.getElementById("metric-rail"),
    roleContent: document.getElementById("role-content"),
    skillsBody: document.getElementById("skills-body"),
    advantageText: document.getElementById("advantage-text"),
    campusList: document.getElementById("campus-list"),
    liveStatus: document.getElementById("live-status"),
    tabs: Array.from(document.querySelectorAll("[data-role-tab]")),
    copyLinkBtn: document.getElementById("btn-copy-link"),
    printBtn: document.getElementById("btn-print"),
    copyEmailBtn: document.getElementById("btn-copy-email"),
    shareLinks: Array.from(document.querySelectorAll("[data-share-role]"))
  };

  let currentRoleKey = resolveRoleFromUrl();
  const feedbackTimers = new WeakMap();

  function resolveRoleFromUrl() {
    try {
      const param = new URLSearchParams(window.location.search).get("role");
      if (param && validRoles.has(param)) return param;
    } catch (_err) {
      // Fallback to default role if URL parsing is unavailable
    }
    return DEFAULT_ROLE;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function announce(message) {
    if (!els.liveStatus) return;
    els.liveStatus.textContent = "";
    window.requestAnimationFrame(function () {
      els.liveStatus.textContent = message;
    });
  }

  function showCopiedFeedback(button, tempLabel, restoreLabel) {
    if (!button) return;
    const prevTimer = feedbackTimers.get(button);
    if (prevTimer) window.clearTimeout(prevTimer);

    button.textContent = tempLabel;
    button.classList.add("btn--copied");
    announce(tempLabel);

    const timer = window.setTimeout(function () {
      button.textContent = restoreLabel;
      button.classList.remove("btn--copied");
      feedbackTimers.delete(button);
    }, 2000);
    feedbackTimers.set(button, timer);
  }

  async function copyText(text) {
    if (!text) return false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fallback to hidden textarea copy when clipboard API is rejected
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

  function bindCopyButton(button, getText, successLabel, failLabel) {
    if (!button) return;
    const defaultLabel = button.textContent.trim();
    button.addEventListener("click", async function () {
      try {
        const ok = await copyText(getText());
        showCopiedFeedback(button, ok ? successLabel : failLabel, defaultLabel);
      } catch (_err) {
        showCopiedFeedback(button, failLabel, defaultLabel);
      }
    });
  }

  function isSafeHttpUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url);
  }

  function buildShareUrl(roleKey) {
    const url = new URL(window.location.href);
    url.searchParams.set("role", roleKey);
    url.hash = "";
    return url.toString();
  }

  function renderEntrySection(id, title, note, items, paperAlt) {
    const section = createEl("section", paperAlt ? "section section--paper-2" : "section");
    section.id = id;
    section.setAttribute("aria-labelledby", id + "-heading");

    const container = createEl("div", "container");
    const header = createEl("div", "section-header");
    const heading = createEl("h2", "section-title", title);
    heading.id = id + "-heading";
    header.appendChild(heading);
    header.appendChild(createEl("p", "section-note", note));
    container.appendChild(header);

    const list = createEl("div", "entry-list");
    items.forEach(function (item) {
      const row = createEl("article", "entry-row");

      const meta = createEl("div", "entry-meta");
      meta.appendChild(createEl("span", "entry-period", item.period));
      meta.appendChild(createEl("span", "entry-role", item.role));
      row.appendChild(meta);

      const body = createEl("div", "entry-body");
      const head = createEl("div", "entry-head");
      head.appendChild(createEl("h3", "entry-title", item.title));
      if (item.link && isSafeHttpUrl(item.link.url)) {
        const a = createEl("a", "entry-link", item.link.label);
        a.href = item.link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        head.appendChild(a);
      }
      body.appendChild(head);

      if (item.stack) {
        body.appendChild(createEl("p", "entry-stack", item.stack));
      }

      if (Array.isArray(item.points) && item.points.length) {
        const ul = createEl("ul", "entry-points");
        item.points.forEach(function (pt) {
          ul.appendChild(createEl("li", "", pt));
        });
        body.appendChild(ul);
      }

      row.appendChild(body);
      list.appendChild(row);
    });

    container.appendChild(list);
    section.appendChild(container);
    return section;
  }

  function renderGamingSection(gamingProfile, note, paperAlt) {
    const section = createEl("section", paperAlt ? "section section--paper-2" : "section");
    section.id = "gaming";
    section.setAttribute("aria-labelledby", "gaming-heading");

    const container = createEl("div", "container");
    const header = createEl("div", "section-header");
    const heading = createEl("h2", "section-title", "游戏履历");
    heading.id = "gaming-heading";
    header.appendChild(heading);
    header.appendChild(createEl("p", "section-note", note));
    container.appendChild(header);

    const table = createEl("table", "ledger-table ledger-table--gaming");
    const tbody = document.createElement("tbody");
    gamingProfile.rows.forEach(function (row) {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = row.game;
      const tdMetric = createEl("td", "game-metric", row.metric);
      const tdDetail = createEl("td", "", row.detail);
      tr.appendChild(th);
      tr.appendChild(tdMetric);
      tr.appendChild(tdDetail);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    container.appendChild(table);

    const othersBlock = createEl("div", "gaming-extra");
    othersBlock.appendChild(createEl("div", "gaming-extra-label", "其他涉猎"));
    othersBlock.appendChild(createEl("p", "gaming-extra-text", gamingProfile.others));
    container.appendChild(othersBlock);

    const prefBlock = createEl("div", "gaming-extra");
    prefBlock.appendChild(createEl("div", "gaming-extra-label", "偏好与拆解"));
    prefBlock.appendChild(createEl("p", "gaming-extra-text", gamingProfile.preference));
    container.appendChild(prefBlock);

    section.appendChild(container);
    return section;
  }

  function renderCampus(roleKey) {
    if (!els.campusList) return;
    els.campusList.replaceChildren();
    const items = roleKey === "game"
      ? data.campusCommon.concat(data.campusGameExtra)
      : data.campusCommon;

    items.forEach(function (item) {
      const row = createEl("article", "entry-row");
      const meta = createEl("div", "entry-meta");
      meta.appendChild(createEl("span", "entry-period", item.period));
      meta.appendChild(createEl("span", "entry-role", item.role));
      row.appendChild(meta);

      const body = createEl("div", "entry-body");
      const head = createEl("div", "entry-head");
      head.appendChild(createEl("h3", "entry-title", item.title));
      body.appendChild(head);
      body.appendChild(createEl("p", "entry-paragraph", item.description));
      row.appendChild(body);
      els.campusList.appendChild(row);
    });
  }

  function renderRole(roleKey, options) {
    const role = data.roles[roleKey] || data.roles[DEFAULT_ROLE];
    currentRoleKey = role.key;

    document.title = role.pageTitle;
    if (els.roleTitle) els.roleTitle.textContent = role.targetTitle;
    if (els.heroSummary) els.heroSummary.textContent = role.summary;

    // Update metric rail
    if (els.metricRail) {
      els.metricRail.replaceChildren();
      role.highlights.forEach(function (h) {
        const item = createEl("div", "metric-item");
        const val = createEl("div", "metric-value", h.value);
        if (h.unit) {
          val.appendChild(createEl("span", "metric-unit", h.unit));
        }
        item.appendChild(val);
        item.appendChild(createEl("div", "metric-label", h.label));
        els.metricRail.appendChild(item);
      });
    }

    // Update tab states
    els.tabs.forEach(function (tab) {
      const active = tab.getAttribute("data-role-tab") === role.key;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });

    // Update main dynamic sections
    if (els.roleContent) {
      els.roleContent.setAttribute("aria-labelledby", "tab-" + role.key);
      els.roleContent.replaceChildren();
      role.sectionsOrder.forEach(function (sectionKey, idx) {
        const paperAlt = idx % 2 === 1;
        if (sectionKey === "projects") {
          els.roleContent.appendChild(
            renderEntrySection("projects", "核心项目", role.projectsNote, role.projects, paperAlt)
          );
        } else if (sectionKey === "internships") {
          els.roleContent.appendChild(
            renderEntrySection("internships", "实习经历", role.internshipsNote, role.internships, paperAlt)
          );
        } else if (sectionKey === "gaming" && role.gamingProfile) {
          els.roleContent.appendChild(
            renderGamingSection(role.gamingProfile, role.gamingNote, paperAlt)
          );
        }
      });
    }

    // Update experience nav link target to match first dynamic section
    const navExpLink = document.getElementById("nav-experience-link");
    if (navExpLink && role.sectionsOrder.length) {
      navExpLink.href = "#" + role.sectionsOrder[0];
    }

    // Update skills table
    if (els.skillsBody) {
      els.skillsBody.replaceChildren();
      role.skills.forEach(function (s) {
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        th.scope = "row";
        th.textContent = s.group;
        const td = createEl("td", "", s.detail);
        tr.appendChild(th);
        tr.appendChild(td);
        els.skillsBody.appendChild(tr);
      });
    }

    // Update personal advantage
    if (els.advantageText) {
      els.advantageText.textContent = role.advantage;
    }

    // Update campus section
    renderCampus(role.key);

    // Sync URL without reloading
    const historyMode = (options && options.historyMode) || "none";
    if (historyMode === "push" || historyMode === "replace") {
      try {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("role", role.key);
        if (historyMode === "push") {
          window.history.pushState({ role: role.key }, "", nextUrl.toString());
        } else {
          window.history.replaceState({ role: role.key }, "", nextUrl.toString());
        }
      } catch (_err) {
        // Ignore history restrictions on file:// origins
      }
    }

    if (options && options.announceSwitch) {
      announce("已切换至" + role.label + "方向");
    }
  }

  // Bind tab clicks and arrow-key navigation
  els.tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      const targetRole = tab.getAttribute("data-role-tab");
      if (targetRole && validRoles.has(targetRole) && targetRole !== currentRoleKey) {
        renderRole(targetRole, { historyMode: "push", announceSwitch: true });
      }
    });

    tab.addEventListener("keydown", function (event) {
      const key = event.key;
      let nextIndex = -1;
      if (key === "ArrowRight" || key === "ArrowDown") {
        nextIndex = (index + 1) % els.tabs.length;
      } else if (key === "ArrowLeft" || key === "ArrowUp") {
        nextIndex = (index - 1 + els.tabs.length) % els.tabs.length;
      } else if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = els.tabs.length - 1;
      }
      if (nextIndex >= 0) {
        event.preventDefault();
        const nextTab = els.tabs[nextIndex];
        nextTab.focus();
        const nextRole = nextTab.getAttribute("data-role-tab");
        if (nextRole && validRoles.has(nextRole) && nextRole !== currentRoleKey) {
          renderRole(nextRole, { historyMode: "replace", announceSwitch: true });
        }
      }
    });
  });

  // Bind footer quick-switch links
  els.shareLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const roleKey = link.getAttribute("data-share-role");
      if (roleKey && validRoles.has(roleKey)) {
        event.preventDefault();
        if (roleKey !== currentRoleKey) {
          renderRole(roleKey, { historyMode: "push", announceSwitch: true });
        }
        const reduceMotion = Boolean(
          window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        );
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
  });

  // Copy actions
  bindCopyButton(
    els.copyLinkBtn,
    function () {
      return buildShareUrl(currentRoleKey);
    },
    "已复制当前链接",
    "请从地址栏复制"
  );

  bindCopyButton(
    els.copyEmailBtn,
    function () {
      return data.profile && data.profile.email ? data.profile.email : "";
    },
    "已复制邮箱",
    "请手动复制邮箱"
  );

  // Print / export A4 PDF
  if (els.printBtn) {
    els.printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Sync back/forward history if present
  window.addEventListener("popstate", function () {
    const nextRole = resolveRoleFromUrl();
    if (nextRole !== currentRoleKey) {
      renderRole(nextRole, { historyMode: "none", announceSwitch: false });
    }
  });

  // Initial render (respecting ?role= query parameter)
  renderRole(currentRoleKey, { historyMode: "none", announceSwitch: false });
})();
