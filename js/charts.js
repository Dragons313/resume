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

  /* 1. 晶晨示波器程控耗时对比图（0 起点水平柱状图，色盲安全配色） */
  function buildOscilloscopeChart() {
    const svg = makeRoot(420, 176, "示波器单块面板测试耗时对比：人工约 20 分钟，程控自动化约 3 分钟，缩短约 85%");
    // Axis gridlines from 0 to 20 min
    [0, 5, 10, 15, 20].forEach(function (val) {
      const x = 96 + (val / 20) * 260;
      svg.appendChild(svgEl("line", { x1: x, y1: 24, x2: x, y2: 132, class: "viz-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 152, "text-anchor": "middle", class: "viz-axis" }, val + " 分"));
    });
    // Baseline x=0
    svg.appendChild(svgEl("line", { x1: 96, y1: 24, x2: 96, y2: 132, class: "viz-axis-line" }));

    // Row 1: Manual (20 min)
    svg.appendChild(svgEl("text", { x: 86, y: 54, "text-anchor": "end", class: "viz-label" }, "人工调机"));
    svg.appendChild(svgEl("rect", { x: 96, y: 36, width: 260, height: 28, rx: 6, class: "viz-bar-muted" }));
    svg.appendChild(svgEl("text", { x: 364, y: 55, class: "viz-value" }, "20 分钟"));

    // Row 2: Automated (3 min)
    svg.appendChild(svgEl("text", { x: 86, y: 106, "text-anchor": "end", class: "viz-label" }, "程控自动化"));
    svg.appendChild(svgEl("rect", { x: 96, y: 88, width: 39, height: 28, rx: 6, class: "viz-bar-teal" }));
    svg.appendChild(svgEl("text", { x: 145, y: 107, class: "viz-value-teal" }, "3 分钟（-85%，偏差 < 8%）"));

    svg.appendChild(svgEl("text", { x: 96, y: 170, class: "viz-caption" }, "坐标起点 0 分钟，依据 DisplayHDR-CTS 实际落地记录"));
    return svg;
  }

  /* 2. LLM 三模型直接生成执行层准确率范围图（0-100% 标尺，诚实区间标注） */
  function buildLlmEvalChart() {
    const svg = makeRoot(420, 184, "LLM 直接生成路线在双层评测中的执行层准确率仅 15% 至 36%，随后改为规则优先与硬约束兜底");
    // 0-100% gridlines
    [0, 25, 50, 75, 100].forEach(function (pct) {
      const x = 96 + (pct / 100) * 288;
      svg.appendChild(svgEl("line", { x1: x, y1: 24, x2: x, y2: 136, class: "viz-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 155, "text-anchor": "middle", class: "viz-axis" }, pct + "%"));
    });
    svg.appendChild(svgEl("line", { x1: 96, y1: 24, x2: 96, y2: 136, class: "viz-axis-line" }));

    // Row 1: 90/336 cases coverage note -> Direct LLM execution range 15% - 36%
    svg.appendChild(svgEl("text", { x: 86, y: 54, "text-anchor": "end", class: "viz-label" }, "直接生成"));
    // Full 100% faint track with honest amber range span (15%-36%)
    svg.appendChild(svgEl("rect", { x: 96, y: 38, width: 288, height: 22, rx: 6, class: "viz-track" }));
    const x15 = 96 + 0.15 * 288;
    const x36 = 96 + 0.36 * 288;
    svg.appendChild(svgEl("rect", { x: x15, y: 36, width: x36 - x15, height: 26, rx: 6, class: "viz-bar-amber" }));
    svg.appendChild(svgEl("text", { x: x36 + 10, y: 54, class: "viz-value-amber" }, "执行层 15%–36%（3 模型实测）"));

    // Row 2: Hard-constraint fallback pipeline bar
    svg.appendChild(svgEl("text", { x: 86, y: 108, "text-anchor": "end", class: "viz-label" }, "改造方案"));
    svg.appendChild(svgEl("rect", { x: 96, y: 90, width: 138, height: 28, rx: 6, class: "viz-bar-accent" }));
    svg.appendChild(svgEl("text", { x: 165, y: 109, "text-anchor": "middle", class: "viz-inbar" }, "规则优先解析"));
    svg.appendChild(svgEl("rect", { x: 242, y: 90, width: 142, height: 28, rx: 6, class: "viz-bar-teal" }));
    svg.appendChild(svgEl("text", { x: 313, y: 109, "text-anchor": "middle", class: "viz-inbar" }, "硬约束校验兜底"));

    svg.appendChild(svgEl("text", { x: 96, y: 173, class: "viz-caption" }, "标注集：90 条 / 336 条用例，横向评测 Qwen、GLM、DeepSeek"));
    return svg;
  }

  /* 3. 工程验证与质检规模分栏图（避免 75,240 与 27 量级悬殊在同一线性轴压扁小值） */
  function buildVerificationScaleChart() {
    const svg = makeRoot(420, 184, "工程验证与缺陷闭环规模：75,240 双端差分局面、2,992 自动化测试、223 张点云地图、27 个显示缺陷");
    const items = [
      { y: 18, num: "75,240", unit: "局面", label: "《铲铲残局》双端逐事件差分（零偏差）", cls: "viz-chip-accent", barW: 196 },
      { y: 60, num: "2,992", unit: "项", label: "LLM 路径规划自动化测试（含 144 子测试）", cls: "viz-chip-teal", barW: 146 },
      { y: 102, num: "223", unit: "张", label: "自动驾驶点云地图交付质检闭环", cls: "viz-chip-amber", barW: 98 },
      { y: 144, num: "27", unit: "个", label: "海外 TV 显示模块框驱层缺陷闭环", cls: "viz-chip-muted", barW: 54 }
    ];
    items.forEach(function (it) {
      svg.appendChild(svgEl("rect", { x: 10, y: it.y, width: 400, height: 32, rx: 8, class: "viz-row-card" }));
      svg.appendChild(svgEl("rect", { x: 18, y: it.y + 8, width: 6, height: 16, rx: 3, class: it.cls }));
      svg.appendChild(svgEl("text", { x: 34, y: it.y + 21, class: "viz-row-num" }, it.num + " " + it.unit));
      svg.appendChild(svgEl("text", { x: 142, y: it.y + 21, class: "viz-row-label" }, it.label));
    });
    return svg;
  }

  /* 4. 游戏深度时长对比条（泰拉瑞亚 900+h vs 饥荒 800+h，0 起点） */
  function buildGamingBarsSvg() {
    const svg = makeRoot(520, 122, "核心单品游玩时长对比：泰拉瑞亚 900+ 小时，饥荒 800+ 小时");
    [0, 250, 500, 750, 1000].forEach(function (h) {
      const x = 92 + (h / 1000) * 336;
      svg.appendChild(svgEl("line", { x1: x, y1: 14, x2: x, y2: 92, class: "viz-grid" }));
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
      zoom: [
        ["circle", { cx: 11, cy: 11, r: 7 }],
        ["path", { d: "M21 21l-4.35-4.35M11 8v6M8 11h6" }]
      ],
      copy: [
        ["rect", { x: 9, y: 9, width: 11, height: 11, rx: 2 }],
        ["path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }]
      ],
      external: [
        ["path", { d: "M14 3h7v7M10 14L21 3M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" }]
      ],
      arrowRight: [
        ["path", { d: "M5 12h14M13 6l6 6-6 6" }]
      ],
      print: [
        ["path", { d: "M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }],
        ["rect", { x: 6, y: 14, width: 12, height: 7, rx: 1 }]
      ]
    };
    const spec = paths[name] || paths.arrowRight;
    spec.forEach(function (pair) {
      svg.appendChild(svgEl(pair[0], pair[1]));
    });
    return svg;
  }

  window.PORTFOLIO_CHARTS = {
    buildOscilloscopeChart: buildOscilloscopeChart,
    buildLlmEvalChart: buildLlmEvalChart,
    buildVerificationScaleChart: buildVerificationScaleChart,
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
