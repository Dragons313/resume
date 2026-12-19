(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs, text) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, String(attrs[key]));
      });
    }
    if (typeof text === "string") {
      el.textContent = text;
    }
    return el;
  }

  function makeRoot(width, height, label, className) {
    return svgEl("svg", {
      viewBox: "0 0 " + width + " " + height,
      role: "img",
      "aria-label": label,
      class: className ? "svg-viz " + className : "svg-viz",
      preserveAspectRatio: "xMidYMid meet"
    });
  }

  /* 1. 晶晨示波器程控耗时对比图（宽幅 500×186，0 起点，支持悬停/点击解读） */
  function buildOscilloscopeChart() {
    const svg = makeRoot(500, 186, "示波器单块面板测试耗时对比：人工约 20 分钟，程控自动化约 3 分钟，缩短约 85%");
    // Axis gridlines from 0 to 20 min
    [0, 5, 10, 15, 20].forEach(function (val) {
      const x = 108 + (val / 20) * 304;
      svg.appendChild(svgEl("line", { x1: x, y1: 22, x2: x, y2: 140, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 162, "text-anchor": "middle", class: "viz-axis" }, val + " 分"));
    });
    // Baseline x=0
    svg.appendChild(svgEl("line", { x1: 108, y1: 22, x2: 108, y2: 140, class: "viz-axis-line" }));

    // Row 1: Manual (20 min)
    const manualGroup = svgEl("g", {
      class: "viz-hit-row",
      tabindex: 0,
      role: "button",
      "data-insight": "人工调机基准：DisplayHDR-CTS 面板测试需逐项手动校准 Profile、触发与时基，单块面板约 20 分钟。",
      "aria-label": "人工调机约 20 分钟，点击查看说明"
    });
    manualGroup.appendChild(svgEl("rect", { x: 8, y: 28, width: 484, height: 48, rx: 8, class: "viz-hit-area" }));
    manualGroup.appendChild(svgEl("text", { x: 96, y: 57, "text-anchor": "end", class: "viz-label" }, "人工调机"));
    manualGroup.appendChild(svgEl("rect", { x: 108, y: 36, width: 304, height: 32, rx: 6, class: "viz-bar-muted" }));
    manualGroup.appendChild(svgEl("text", { x: 422, y: 57, class: "viz-value" }, "20 分钟"));
    svg.appendChild(manualGroup);

    // Row 2: Automated (3 min)
    const autoGroup = svgEl("g", {
      class: "viz-hit-row is-selected",
      tabindex: 0,
      role: "button",
      "data-insight": "VISA/SCPI 程控改造：C++/Python 一键校准并多次采集对齐取平均降噪，耗时压至约 3 分钟（-85%），重复偏差 < 8%。",
      "aria-label": "程控自动化约 3 分钟，缩短 85%，偏差小于 8%，点击查看说明"
    });
    autoGroup.appendChild(svgEl("rect", { x: 8, y: 84, width: 484, height: 48, rx: 8, class: "viz-hit-area" }));
    autoGroup.appendChild(svgEl("text", { x: 96, y: 113, "text-anchor": "end", class: "viz-label" }, "程控自动化"));
    autoGroup.appendChild(svgEl("rect", { x: 108, y: 92, width: 45.6, height: 32, rx: 6, class: "viz-bar-teal" }));
    autoGroup.appendChild(svgEl("text", { x: 165, y: 113, class: "viz-value-teal" }, "3 分钟（-85%，偏差 < 8%）"));
    svg.appendChild(autoGroup);

    svg.appendChild(svgEl("text", { x: 108, y: 180, class: "viz-caption" }, "坐标起点 0 分钟 · 依据 DisplayHDR-CTS 实际落地记录"));
    return svg;
  }

  /* 2. LLM 三模型直接生成执行层准确率范围图（宽幅 500×186，0-100% 标尺，支持悬停/点击解读） */
  function buildLlmEvalChart() {
    const svg = makeRoot(500, 186, "LLM 直接生成路线在双层评测中的执行层准确率仅 15% 至 36%，随后改为规则优先与硬约束兜底");
    // 0-100% gridlines
    [0, 25, 50, 75, 100].forEach(function (pct) {
      const x = 98 + (pct / 100) * 356;
      svg.appendChild(svgEl("line", { x1: x, y1: 22, x2: x, y2: 140, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 162, "text-anchor": "middle", class: "viz-axis" }, pct + "%"));
    });
    svg.appendChild(svgEl("line", { x1: 98, y1: 22, x2: 98, y2: 140, class: "viz-axis-line" }));

    // Row 1: Direct LLM execution range 15% - 36%
    const x15 = 98 + 0.15 * 356;
    const x36 = 98 + 0.36 * 356;
    const directGroup = svgEl("g", {
      class: "viz-hit-row is-selected",
      tabindex: 0,
      role: "button",
      "data-insight": "双层评测暴露瓶颈：在 90 / 336 条标注用例上横向评测 Qwen、GLM、DeepSeek，语义看似理解但真实路网执行层准确率仅 15%–36%。",
      "aria-label": "直接生成执行层准确率 15% 至 36%，点击查看说明"
    });
    directGroup.appendChild(svgEl("rect", { x: 8, y: 28, width: 484, height: 48, rx: 8, class: "viz-hit-area" }));
    directGroup.appendChild(svgEl("text", { x: 86, y: 57, "text-anchor": "end", class: "viz-label" }, "直接生成"));
    directGroup.appendChild(svgEl("rect", { x: 98, y: 40, width: 356, height: 24, rx: 6, class: "viz-track" }));
    directGroup.appendChild(svgEl("rect", { x: x15, y: 36, width: x36 - x15, height: 32, rx: 6, class: "viz-bar-amber" }));
    directGroup.appendChild(svgEl("text", { x: x36 + 12, y: 57, class: "viz-value-amber" }, "执行层 15%–36%（3 模型实测）"));
    svg.appendChild(directGroup);

    // Row 2: Hard-constraint fallback pipeline bar
    const fixGroup = svgEl("g", {
      class: "viz-hit-row",
      tabindex: 0,
      role: "button",
      "data-insight": "工程兜底改造：改为规则优先解析结构化约束 + 硬约束校验器拦截不合法路线，配合 2,992 项回归与快照漂移检查稳住输出。",
      "aria-label": "改造方案为规则优先解析加硬约束校验兜底，点击查看说明"
    });
    fixGroup.appendChild(svgEl("rect", { x: 8, y: 84, width: 484, height: 48, rx: 8, class: "viz-hit-area" }));
    fixGroup.appendChild(svgEl("text", { x: 86, y: 113, "text-anchor": "end", class: "viz-label" }, "改造方案"));
    fixGroup.appendChild(svgEl("rect", { x: 98, y: 92, width: 172, height: 32, rx: 6, class: "viz-bar-accent" }));
    fixGroup.appendChild(svgEl("text", { x: 184, y: 113, "text-anchor": "middle", class: "viz-inbar" }, "规则优先解析"));
    fixGroup.appendChild(svgEl("rect", { x: 282, y: 92, width: 172, height: 32, rx: 6, class: "viz-bar-teal" }));
    fixGroup.appendChild(svgEl("text", { x: 368, y: 113, "text-anchor": "middle", class: "viz-inbar" }, "硬约束校验兜底"));
    svg.appendChild(fixGroup);

    svg.appendChild(svgEl("text", { x: 98, y: 180, class: "viz-caption" }, "标注集：90 条 / 336 条用例 · 横向评测 Qwen / GLM / DeepSeek"));
    return svg;
  }

  /* 3. 游戏深度时长对比条（泰拉瑞亚 900+h vs 饥荒 800+h，0 起点） */
  function buildGamingBarsSvg() {
    const svg = makeRoot(520, 122, "核心单品游玩时长对比：泰拉瑞亚 900+ 小时，饥荒 800+ 小时");
    [0, 250, 500, 750, 1000].forEach(function (h) {
      const x = 92 + (h / 1000) * 336;
      svg.appendChild(svgEl("line", { x1: x, y1: 14, x2: x, y2: 92, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 112, "text-anchor": "middle", class: "viz-axis" }, h + " h"));
    });
    svg.appendChild(svgEl("line", { x1: 92, y1: 14, x2: 92, y2: 92, class: "viz-axis-line" }));

    svg.appendChild(svgEl("text", { x: 82, y: 38, "text-anchor": "end", class: "viz-label" }, "泰拉瑞亚"));
    svg.appendChild(svgEl("rect", { x: 92, y: 20, width: 302, height: 24, rx: 6, class: "viz-bar-accent" }));
    svg.appendChild(svgEl("text", { x: 404, y: 37, class: "viz-value" }, "900+ 小时"));

    svg.appendChild(svgEl("text", { x: 82, y: 76, "text-anchor": "end", class: "viz-label" }, "饥荒"));
    svg.appendChild(svgEl("rect", { x: 92, y: 58, width: 269, height: 24, rx: 6, class: "viz-bar-teal" }));
    svg.appendChild(svgEl("text", { x: 371, y: 75, class: "viz-value" }, "800+ 小时"));
    return svg;
  }

  /* 5. LLM 公交路径规划架构流程图（封面 & 弹窗共用） */
  function buildTransitArchSvg() {
    const svg = makeRoot(480, 190, "LLM 加响应式公交个性化路径规划系统架构图");
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 190, rx: 10, class: "arch-bg" }));

    const nodes = [
      { x: 20, y: 66, w: 94, h: 58, title: "口语偏好", sub: "不想爬坡/少换乘", cls: "arch-node" },
      { x: 138, y: 28, w: 106, h: 52, title: "规则优先解析", sub: "结构化约束", cls: "arch-node-accent" },
      { x: 138, y: 106, w: 106, h: 52, title: "LLM 语义辅助", sub: "Qwen / GLM / DS", cls: "arch-node" },
      { x: 268, y: 66, w: 98, h: 58, title: "硬约束校验", sub: "90/336 双层评测", cls: "arch-node-amber" },
      { x: 386, y: 66, w: 78, h: 58, title: "GTFS 路网", sub: "6,446 站点", cls: "arch-node-teal" }
    ];

    // Connectors
    const paths = [
      "M114 95 L138 54",
      "M114 95 L138 132",
      "M244 54 L268 95",
      "M244 132 L268 95",
      "M366 95 L386 95"
    ];
    paths.forEach(function (d) {
      svg.appendChild(svgEl("path", { d: d, class: "arch-arrow" }));
    });

    nodes.forEach(function (n) {
      svg.appendChild(svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, class: n.cls }));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 24, "text-anchor": "middle", class: "arch-title" }, n.title));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 42, "text-anchor": "middle", class: "arch-sub" }, n.sub));
    });

    svg.appendChild(svgEl("text", { x: 240, y: 176, "text-anchor": "middle", class: "viz-caption" }, "TOPSIS 多目标排序 · 2,992 项回归 · 421,960 条连接 36 组实验"));
    return svg;
  }

  /* 6. Spring Boot 旅游推荐系统架构图（封面 & 弹窗共用） */
  function buildSpringBootArchSvg() {
    const svg = makeRoot(480, 190, "Spring Boot 旅游推荐系统三级鉴权与三策略推荐架构图");
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 190, rx: 10, class: "arch-bg" }));

    const nodes = [
      { x: 20, y: 66, w: 94, h: 58, title: "三级角色", sub: "游客 / 用户 / 管理", cls: "arch-node" },
      { x: 138, y: 66, w: 102, h: 58, title: "鉴权与隔离", sub: "Spring Boot 拦截", cls: "arch-node-accent" },
      { x: 266, y: 24, w: 98, h: 40, title: "协同过滤", sub: "行为沉淀输入", cls: "arch-node" },
      { x: 266, y: 75, w: 98, h: 40, title: "内容匹配", sub: "冷启动补充", cls: "arch-node" },
      { x: 266, y: 126, w: 98, h: 40, title: "热门榜单", sub: "多维动态融合", cls: "arch-node" },
      { x: 386, y: 66, w: 76, h: 58, title: "CTR +35%", sub: "MySQL 持久化", cls: "arch-node-teal" }
    ];

    ["M114 95 L138 95", "M240 95 L266 44", "M240 95 L266 95", "M240 95 L266 146", "M364 44 L386 95", "M364 95 L386 95", "M364 146 L386 95"].forEach(function (d) {
      svg.appendChild(svgEl("path", { d: d, class: "arch-arrow" }));
    });

    nodes.forEach(function (n) {
      svg.appendChild(svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, class: n.cls }));
      const ty = n.h <= 44 ? n.y + 17 : n.y + 24;
      const sy = n.h <= 44 ? n.y + 32 : n.y + 42;
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: ty, "text-anchor": "middle", class: "arch-title" }, n.title));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: sy, "text-anchor": "middle", class: "arch-sub" }, n.sub));
    });

    return svg;
  }

  /* 7. 《铲铲残局》双端一致性验证流程 */
  function buildChancanPipelineSvg() {
    const svg = makeRoot(480, 148, "铲铲残局 Python 求解器与 JS/微信双端逐事件差分校验流程");
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 148, rx: 10, class: "arch-bg" }));
    const nodes = [
      { x: 18, y: 38, w: 120, h: 62, title: "Python 求解器", sub: "9,240 部署约 1 秒", cls: "arch-node-accent" },
      { x: 178, y: 38, w: 124, h: 62, title: "双端差分校验", sub: "75,240 局面零偏差", cls: "arch-node-teal" },
      { x: 342, y: 38, w: 120, h: 62, title: "双端回放原型", sub: "网页 9 组 / 微信 18 项", cls: "arch-node-amber" }
    ];
    ["M138 69 L178 69", "M302 69 L342 69"].forEach(function (d) {
      svg.appendChild(svgEl("path", { d: d, class: "arch-arrow" }));
    });
    nodes.forEach(function (n) {
      svg.appendChild(svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, class: n.cls }));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 26, "text-anchor": "middle", class: "arch-title" }, n.title));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 46, "text-anchor": "middle", class: "arch-sub" }, n.sub));
    });
    svg.appendChild(svgEl("text", { x: 240, y: 128, "text-anchor": "middle", class: "viz-caption" }, "体验版 0.9.1（约 895 KB）· 远程试玩反馈三轮迭代"));
    return svg;
  }

  /* 8. 晶晨 VISA/SCPI 示波器程控自动化链路 */
  function buildAmlogicFlowSvg() {
    const svg = makeRoot(480, 148, "VISA/SCPI 示波器程控自动化与波形对齐平均降噪流程图");
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 148, rx: 10, class: "arch-bg" }));
    const nodes = [
      { x: 16, y: 36, w: 100, h: 64, title: "程控连接", sub: "VISA / SCPI", cls: "arch-node" },
      { x: 132, y: 36, w: 102, h: 64, title: "校准配置", sub: "Profile/触发/时基", cls: "arch-node-accent" },
      { x: 250, y: 36, w: 104, h: 64, title: "对齐降噪", sub: "多次采集取平均", cls: "arch-node-teal" },
      { x: 370, y: 36, w: 94, h: 64, title: "自动判定", sub: "GtG/过冲/CSF", cls: "arch-node-amber" }
    ];
    ["M116 68 L132 68", "M234 68 L250 68", "M354 68 L370 68"].forEach(function (d) {
      svg.appendChild(svgEl("path", { d: d, class: "arch-arrow" }));
    });
    nodes.forEach(function (n) {
      svg.appendChild(svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, class: n.cls }));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 27, "text-anchor": "middle", class: "arch-title" }, n.title));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 46, "text-anchor": "middle", class: "arch-sub" }, n.sub));
    });
    svg.appendChild(svgEl("text", { x: 240, y: 128, "text-anchor": "middle", class: "viz-caption" }, "单块面板 20 分钟 → 3 分钟（重复偏差 < 8%）· 显示缺陷闭环 27 个"));
    return svg;
  }

  /* 9. 统一描边风格 UI 图标工厂（禁止 emoji 替代图标） */
  function buildIcon(name) {
    const svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      class: "ui-icon",
      "aria-hidden": "true"
    });
    const paths = {
      sun: [
        ["circle", { cx: 12, cy: 12, r: 4 }],
        ["path", { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" }]
      ],
      moon: [
        ["path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" }]
      ],
      close: [
        ["path", { d: "M18 6L6 18M6 6l12 12" }]
      ],
      copy: [
        ["rect", { x: 9, y: 9, width: 11, height: 11, rx: 2 }],
        ["path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }]
      ],
      external: [
        ["path", { d: "M14 3h7v7M10 14L21 3M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" }]
      ],
      print: [
        ["path", { d: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }],
        ["rect", { x: 6, y: 14, width: 12, height: 7, rx: 1 }]
      ]
    };
    const spec = paths[name] || paths.external;
    spec.forEach(function (pair) {
      svg.appendChild(svgEl(pair[0], pair[1]));
    });
    return svg;
  }

  window.PORTFOLIO_CHARTS = {
    buildOscilloscopeChart: buildOscilloscopeChart,
    buildLlmEvalChart: buildLlmEvalChart,
    buildGamingBarsSvg: buildGamingBarsSvg,
    buildTransitArchSvg: buildTransitArchSvg,
    buildSpringBootArchSvg: buildSpringBootArchSvg,
    buildChancanPipelineSvg: buildChancanPipelineSvg,
    buildAmlogicFlowSvg: buildAmlogicFlowSvg,
    buildIcon: buildIcon,
    byType: function (type) {
      switch (type) {
        case "chancan-pipeline":
          return buildChancanPipelineSvg();
        case "llm-eval":
          return buildLlmEvalChart();
        case "transit-arch":
          return buildTransitArchSvg();
        case "springboot-arch":
          return buildSpringBootArchSvg();
        case "amlogic-flow":
          return buildAmlogicFlowSvg();
        default:
          return null;
      }
    }
  };
})();
