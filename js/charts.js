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

  function makeHitRow(y, height, insight, ariaLabel, isSelected) {
    const g = svgEl("g", {
      class: isSelected ? "viz-hit-row is-selected" : "viz-hit-row",
      tabindex: 0,
      role: "button",
      "data-insight": insight,
      "aria-label": ariaLabel
    });
    g.appendChild(svgEl("rect", { x: 6, y: y, width: 488, height: height, rx: 7, class: "viz-hit-area" }));
    return g;
  }

  /* =========================================================
     Tab 1A: 180 题盲标集错误率对比 (500x268, 0-0.10 零基线 + 离群显式批注)
     ========================================================= */
  function buildSmallLmErrorChart() {
    const svg = makeRoot(500, 268, "180 题人工盲标集六种方法错误率对比：自然改写无门控压至 0.0023，离群基线 P(True) 为 0.4724");
    const x0 = 132;
    const axisW = 292;
    const maxVal = 0.10;

    [0, 0.02, 0.04, 0.06, 0.08, 0.10].forEach(function (v) {
      const x = x0 + (v / maxVal) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 38, x2: x, y2: 222, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 240, "text-anchor": "middle", class: "viz-axis" }, v === 0 ? "0" : v.toFixed(2)));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 38, x2: x0, y2: 222, class: "viz-axis-line" }));

    // Outlier disclosure box (top-right, keeps 0-0.10 scale honest and legible)
    svg.appendChild(svgEl("rect", { x: 246, y: 6, width: 246, height: 24, rx: 6, class: "viz-callout-box" }));
    svg.appendChild(svgEl("text", { x: 369, y: 22, "text-anchor": "middle", class: "viz-callout-text" }, "离群基线 P(True) = 0.4724（4.7× 主轴）"));

    const rows = [
      {
        label: "4B 无门控基线",
        val: 0.0862,
        text: "0.0862",
        barCls: "viz-bar-muted",
        valCls: "viz-value",
        insight: "微调后无门控基线：Qwen3-4B LoRA（r=16, α=32）在 180 题人工盲标集上的原始错误率为 0.0862。"
      },
      {
        label: "最弱字段置信度",
        val: 0.0448,
        text: "0.0448",
        barCls: "viz-bar-muted",
        valCls: "viz-value",
        insight: "最弱字段门控：取整段输出最低 token 置信度，错误率降至 0.0448（-48.0%），易被非关键修饰词噪声误拦。"
      },
      {
        label: "整段均值置信度",
        val: 0.0324,
        text: "0.0324",
        barCls: "viz-bar-muted",
        valCls: "viz-value",
        insight: "整段均值门控：按输出序列平均置信度放行，错误率降至 0.0324（-62.4%），非关键字段稀释了关键槽位风险。"
      },
      {
        label: "8 采样语义熵",
        val: 0.0214,
        text: "0.0214",
        barCls: "viz-bar-amber",
        valCls: "viz-value-amber",
        insight: "8 采样语义熵：需 8 次前向采样聚簇，盲测错误率 0.0214，计算开销约为单次前向的 8 倍。"
      },
      {
        label: "决定性字段门控",
        val: 0.0066,
        text: "0.0066",
        barCls: "viz-bar-accent",
        valCls: "viz-value-accent",
        insight: "决定性字段置信度门控：单次前向仅计分状态与硬约束字段、60 题校准集定阈值，盲测错误率压至 0.0066（43 改善、0 恶化）。"
      },
      {
        label: "自然改写无门控",
        val: 0.0023,
        text: "0.0023（归零）",
        barCls: "viz-bar-teal",
        valCls: "viz-value-teal",
        selected: true,
        insight: "自然改写去模板反弹后无门控错误率压至 0.0023（误执行归零），240 题通用集零样本从 0.0553 降至 0.0119；离群基线 P(True) = 0.4724 已在右上角单独披露。"
      }
    ];

    rows.forEach(function (r, idx) {
      const y = 40 + idx * 30;
      const w = Math.max(4, (r.val / maxVal) * axisW);
      const g = makeHitRow(y, 26, r.insight, r.label + " 错误率 " + r.text + "，点击查看实验条件", Boolean(r.selected));
      g.appendChild(svgEl("text", { x: x0 - 10, y: y + 17, "text-anchor": "end", class: "viz-label" }, r.label));
      g.appendChild(svgEl("rect", { x: x0, y: y + 4, width: w, height: 18, rx: 4, class: r.barCls }));
      g.appendChild(svgEl("text", { x: x0 + w + 8, y: y + 17, class: r.valCls }, r.text));
      svg.appendChild(g);
    });

    svg.appendChild(svgEl("text", { x: 10, y: 260, class: "viz-caption" }, "n = 180 人工盲标集 · 零起点标尺 · 越低越好 · 60 题校准定阈值"));
    return svg;
  }

  /* =========================================================
     Tab 1B: Filtered GRPO 训练耗时压降 (500x268, 0-2500 s)
     ========================================================= */
  function buildGrpoRuntimeChart() {
    const svg = makeRoot(500, 268, "83 条高方差样本 100 步 GRPO 训练耗时对比：全量 2238 秒降至 Filtered GRPO 1127 至 1143 秒");
    const x0 = 132;
    const axisW = 290;
    const maxVal = 2500;

    [0, 500, 1000, 1500, 2000, 2500].forEach(function (v) {
      const x = x0 + (v / maxVal) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 30, x2: x, y2: 182, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 202, "text-anchor": "middle", class: "viz-axis" }, v === 0 ? "0" : v + "s"));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 30, x2: x0, y2: 182, class: "viz-axis-line" }));

    // Row 1: Full baseline 2238s
    const fullW = (2238 / maxVal) * axisW;
    const g1 = makeHitRow(38, 42, "全量 100 步 GRPO 基线：无方差过滤，83 条样本耗时 2,238 秒，大量零方差批次浪费 RL 算力。", "全量 GRPO 耗时 2238 秒", false);
    g1.appendChild(svgEl("text", { x: x0 - 10, y: 63, "text-anchor": "end", class: "viz-label" }, "全量基线"));
    g1.appendChild(svgEl("rect", { x: x0, y: 47, width: fullW, height: 24, rx: 5, class: "viz-bar-muted" }));
    g1.appendChild(svgEl("text", { x: x0 + fullW + 7, y: 63, class: "viz-value" }, "2,238s"));
    svg.appendChild(g1);

    // Row 2: Filtered GRPO 1127-1143s
    const loW = (1127 / maxVal) * axisW;
    const hiW = (1143 / maxVal) * axisW;
    const g2 = makeHitRow(92, 42, "方差门控先用 8 次采样 10% 混合方差拦下低方差 1.7B 与 Llama-8B，聚焦 4B 高方差分层，100 步过滤 GRPO 从 2,238 秒减半至 1,127–1,143 秒并保相近精度。", "Filtered GRPO 耗时 1127 至 1143 秒，减半", true);
    g2.appendChild(svgEl("text", { x: x0 - 10, y: 117, "text-anchor": "end", class: "viz-label" }, "Filtered GRPO"));
    g2.appendChild(svgEl("rect", { x: x0, y: 101, width: loW, height: 24, rx: 5, class: "viz-bar-teal" }));
    g2.appendChild(svgEl("rect", { x: x0 + loW, y: 101, width: Math.max(4, hiW - loW), height: 24, rx: 2, class: "viz-range-band" }));
    g2.appendChild(svgEl("text", { x: x0 + hiW + 8, y: 117, class: "viz-value-teal" }, "1,127–1,143s（-49%）"));
    svg.appendChild(g2);

    // Row 3: Variance gate screening summary bar
    const g3 = makeHitRow(146, 36, "预训练方差门控：对 Qwen3-1.7B / 4B 与 Llama-3.1-8B 采样 8 次计算 10% 混合决策方差，自动拦截低方差模型避免无效强化学习。", "方差门控预筛策略", false);
    g3.appendChild(svgEl("text", { x: x0 - 10, y: 168, "text-anchor": "end", class: "viz-label" }, "方差门控预筛"));
    g3.appendChild(svgEl("rect", { x: x0, y: 152, width: 140, height: 22, rx: 4, class: "viz-bar-accent" }));
    g3.appendChild(svgEl("text", { x: x0 + 70, y: 167, "text-anchor": "middle", class: "viz-inbar" }, "聚焦 4B 高方差"));
    g3.appendChild(svgEl("rect", { x: x0 + 148, y: 152, width: 142, height: 22, rx: 4, class: "viz-bar-muted" }));
    g3.appendChild(svgEl("text", { x: x0 + 219, y: 167, "text-anchor": "middle", class: "viz-inbar" }, "拦截 1.7B / 8B"));
    svg.appendChild(g3);

    // Bottom zero-shot generalization note
    svg.appendChild(svgEl("rect", { x: 10, y: 214, width: 480, height: 30, rx: 6, class: "viz-callout-box" }));
    svg.appendChild(svgEl("text", { x: 250, y: 233, "text-anchor": "middle", class: "viz-callout-text" }, "240 题零样本：0.0553 → 0.0119（对齐 8-shot DS-V4-Pro）"));
    svg.appendChild(svgEl("text", { x: 10, y: 260, class: "viz-caption" }, "n = 83 高方差样本 · 100 步 RL · 69 源码模块 / 211 pytest / SHA-256 防泄漏"));
    return svg;
  }

  /* =========================================================
     Tab 2A: McRAPTOR 双阶段延迟压降 (500x268, 独立双零起点子刻度)
     ========================================================= */
  function buildRoutingLatencyChart() {
    const svg = makeRoot(500, 268, "C++ McRAPTOR 双阶段延迟压降：初搜冷启动 11.1 至 13.6 秒降至常驻 0.31 至 0.52 秒，契约前沿复用 281 毫秒降至 1.7 毫秒");
    const x0 = 128;
    const axisW = 282;

    // Panel A: 0-15 s (Cold start vs Resident memory)
    svg.appendChild(svgEl("text", { x: 10, y: 20, class: "viz-subhead" }, "A. 初搜中位耗时（独立零起点 0–15 s）"));
    [0, 5, 10, 15].forEach(function (v) {
      const x = x0 + (v / 15) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 28, x2: x, y2: 106, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 120, "text-anchor": "middle", class: "viz-axis" }, v + "s"));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 28, x2: x0, y2: 106, class: "viz-axis-line" }));

    const aColdLo = (11.1 / 15) * axisW;
    const aColdHi = (13.6 / 15) * axisW;
    const gA1 = makeHitRow(30, 34, "冷启动初搜：每次加载三城 GTFS 路网图数据并构建结构，中位耗时达 11.1–13.6 秒。", "冷启动初搜 11.1 至 13.6 秒", false);
    gA1.appendChild(svgEl("text", { x: x0 - 10, y: 51, "text-anchor": "end", class: "viz-label" }, "冷启动初搜"));
    gA1.appendChild(svgEl("rect", { x: x0, y: 37, width: aColdLo, height: 20, rx: 4, class: "viz-bar-muted" }));
    gA1.appendChild(svgEl("rect", { x: x0 + aColdLo, y: 37, width: aColdHi - aColdLo, height: 20, rx: 2, class: "viz-range-band" }));
    gA1.appendChild(svgEl("text", { x: x0 + aColdHi + 7, y: 51, class: "viz-value" }, "11.1–13.6s"));
    svg.appendChild(gA1);

    const aResHi = (0.52 / 15) * axisW;
    const gA2 = makeHitRow(68, 34, "常驻内存 C++ KIT ULTRA McRAPTOR：初搜压至 0.31–0.52 秒（-96%）；子图完成界剪枝将扩展标签压至 12.8%、耗时压至 12.5%，72 组 Martins 复核全一致。", "常驻内存 0.31 至 0.52 秒", false);
    gA2.appendChild(svgEl("text", { x: x0 - 10, y: 89, "text-anchor": "end", class: "viz-label" }, "常驻内存"));
    gA2.appendChild(svgEl("rect", { x: x0, y: 75, width: Math.max(8, aResHi), height: 20, rx: 4, class: "viz-bar-accent" }));
    gA2.appendChild(svgEl("text", { x: x0 + Math.max(8, aResHi) + 8, y: 89, class: "viz-value-accent" }, "0.31–0.52s（-96%）"));
    svg.appendChild(gA2);

    // Panel B: 0-300 ms (Re-search vs Frontier Reuse)
    svg.appendChild(svgEl("text", { x: 10, y: 146, class: "viz-subhead" }, "B. 增量修改延迟（独立零起点 0–300 ms）"));
    [0, 100, 200, 300].forEach(function (v) {
      const x = x0 + (v / 300) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 154, x2: x, y2: 232, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 246, "text-anchor": "middle", class: "viz-axis" }, v + "ms"));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 154, x2: x0, y2: 232, class: "viz-axis-line" }));

    const bBaseW = (281 / 300) * axisW;
    const gB1 = makeHitRow(156, 34, "标准受约束重搜：每次约束变动触发完整 McRAPTOR 重算，中位延迟约 281 ms。", "标准重搜 281 毫秒", false);
    gB1.appendChild(svgEl("text", { x: x0 - 10, y: 177, "text-anchor": "end", class: "viz-label" }, "标准重搜"));
    gB1.appendChild(svgEl("rect", { x: x0, y: 163, width: bBaseW, height: 20, rx: 4, class: "viz-bar-muted" }));
    gB1.appendChild(svgEl("text", { x: x0 + bBaseW + 7, y: 177, class: "viz-value" }, "281 ms"));
    svg.appendChild(gB1);

    const bReuseW = Math.max(4, (1.7 / 300) * axisW);
    const gB2 = makeHitRow(194, 34, "路径谓词充分条件在路由前决定复用或双层图受约束重搜，864 次单步与 1,296 步三步链零偏差，搜索降 30.4%、中位延迟 281 ms → 1.7 ms（-99.4%）。", "契约前沿复用 1.7 毫秒", true);
    gB2.appendChild(svgEl("text", { x: x0 - 10, y: 215, "text-anchor": "end", class: "viz-label" }, "前沿复用"));
    gB2.appendChild(svgEl("rect", { x: x0, y: 201, width: bReuseW, height: 20, rx: 2, class: "viz-bar-teal" }));
    gB2.appendChild(svgEl("text", { x: x0 + bReuseW + 8, y: 215, class: "viz-value-teal" }, "1.7 ms（-99.4%，搜索降 30.4%）"));
    svg.appendChild(gB2);

    svg.appendChild(svgEl("text", { x: 10, y: 262, class: "viz-caption" }, "864 单步 + 1,296 三步链零偏差 · 独立子刻度杜绝量纲误导"));
    return svg;
  }

  /* =========================================================
     Tab 2B: 三城并发压测与硬约束安全门禁 (500x268)
     ========================================================= */
  function buildConcurrencySafetyChart() {
    const svg = makeRoot(500, 268, "三城 12 并发 38880 请求压测与硬约束安全门禁：吞吐 1.31 至 1.53 倍、P95 降 8% 至 19%、5345 对零违规、故障注入 23.5% 越界检出");
    const x0 = 132;
    const axisW = 248;

    // Top Panel: Throughput multiplier 0 - 1.8x (only homogeneous metrics share an axis)
    svg.appendChild(svgEl("text", { x: 10, y: 20, class: "viz-subhead" }, "A. 12 并发吞吐倍率（基准 1.00×，3 进程 38,880 请求）"));
    [0, 0.5, 1.0, 1.5].forEach(function (v) {
      const x = x0 + (v / 1.8) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 28, x2: x, y2: 102, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 116, "text-anchor": "middle", class: "viz-axis" }, v.toFixed(1) + "×"));
    });
    const base1X = x0 + (1.0 / 1.8) * axisW;
    svg.appendChild(svgEl("line", { x1: base1X, y1: 28, x2: base1X, y2: 102, class: "viz-threshold-line" }));
    svg.appendChild(svgEl("line", { x1: x0, y1: 28, x2: x0, y2: 102, class: "viz-axis-line" }));

    const g0 = makeHitRow(30, 32, "标准受约束重搜吞吐基准：归一化记为 1.00×，作为三城 12 并发压测对照组。", "吞吐基准 1.00 倍", false);
    g0.appendChild(svgEl("text", { x: x0 - 10, y: 50, "text-anchor": "end", class: "viz-label" }, "无复用基线"));
    g0.appendChild(svgEl("rect", { x: x0, y: 37, width: (1.0 / 1.8) * axisW, height: 18, rx: 4, class: "viz-bar-muted" }));
    g0.appendChild(svgEl("text", { x: x0 + (1.0 / 1.8) * axisW + 7, y: 50, class: "viz-value" }, "1.00×"));
    svg.appendChild(g0);

    const tLo = (1.31 / 1.8) * axisW;
    const tHi = (1.53 / 1.8) * axisW;
    const g1 = makeHitRow(66, 32, "3 进程 12 并发 38,880 请求压测零偏差，三城吞吐提升 1.31–1.53×，P95 延迟同步下降 8%–19%。", "吞吐提升 1.31 至 1.53 倍", true);
    g1.appendChild(svgEl("text", { x: x0 - 10, y: 86, "text-anchor": "end", class: "viz-label" }, "前沿复用吞吐"));
    g1.appendChild(svgEl("rect", { x: x0, y: 73, width: tLo, height: 18, rx: 4, class: "viz-bar-teal" }));
    g1.appendChild(svgEl("rect", { x: x0 + tLo, y: 73, width: tHi - tLo, height: 18, rx: 2, class: "viz-range-band" }));
    g1.appendChild(svgEl("text", { x: x0 + tHi + 7, y: 86, class: "viz-value-teal" }, "1.31–1.53×"));
    svg.appendChild(g1);

    // Honest separate callout for P95 latency reduction (different unit from throughput multiplier)
    svg.appendChild(svgEl("rect", { x: 10, y: 124, width: 480, height: 22, rx: 5, class: "viz-callout-box" }));
    svg.appendChild(svgEl("text", { x: 250, y: 139, "text-anchor": "middle", class: "viz-callout-text" }, "P95 尾延迟同步下降 8%–19%（降至基线 81%–92%，38,880 请求零偏差）"));

    // Bottom Panel: Hard-constraint violation rate 0 - 30%
    svg.appendChild(svgEl("text", { x: 10, y: 164, class: "viz-subhead" }, "B. 硬约束越界率（0–30% 零起点 · 规则兜底 vs 故障注入）"));
    [0, 10, 20, 30].forEach(function (v) {
      const x = x0 + (v / 30) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 170, x2: x, y2: 234, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 247, "text-anchor": "middle", class: "viz-axis" }, v + "%"));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 170, x2: x0, y2: 234, class: "viz-axis-line" }));

    const g3 = makeHitRow(172, 28, "规则管硬约束门禁：在 5,345 对受检解与 336 题确认集上保持 0% 违规（0 越界），240 条通话跨度核验让 8 款模型误执行全降。", "硬约束零违规", false);
    g3.appendChild(svgEl("text", { x: x0 - 10, y: 190, "text-anchor": "end", class: "viz-label" }, "硬约束门禁"));
    g3.appendChild(svgEl("rect", { x: x0, y: 177, width: 4, height: 18, rx: 2, class: "viz-bar-teal" }));
    g3.appendChild(svgEl("text", { x: x0 + 10, y: 190, class: "viz-value-teal" }, "0%（5,345 对 / 336 题零违规）"));
    svg.appendChild(g3);

    const faultW = (23.5 / 30) * axisW;
    const g4 = makeHitRow(204, 28, "极性反转故障注入测试：模拟语义极性翻转错误，检出 23.5%（62 / 264）受检样本发生越界异常返回，验证门禁敏感度。", "故障注入越界检出 23.5%", false);
    g4.appendChild(svgEl("text", { x: x0 - 10, y: 222, "text-anchor": "end", class: "viz-label" }, "极性反转注入"));
    g4.appendChild(svgEl("rect", { x: x0, y: 209, width: faultW, height: 18, rx: 4, class: "viz-bar-danger" }));
    g4.appendChild(svgEl("text", { x: x0 + faultW + 7, y: 222, class: "viz-value-danger" }, "23.5%（62/264）"));
    svg.appendChild(g4);

    svg.appendChild(svgEl("text", { x: 10, y: 262, class: "viz-caption" }, "三城 20,797 站 · 139 万+ 连接 · 2,976 组可行前沿 · 8 款主流模型"));
    return svg;
  }

  /* =========================================================
     Tab 3A: 晶晨示波器程控耗时对比 (500x220, 0-20 min)
     ========================================================= */
  function buildOscilloscopeChart() {
    const svg = makeRoot(500, 220, "示波器单块面板测试耗时对比：人工约 20 分钟，程控自动化约 3 分钟，缩短约 85%");
    const x0 = 112;
    const axisW = 300;

    [0, 5, 10, 15, 20].forEach(function (val) {
      const x = x0 + (val / 20) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 28, x2: x, y2: 162, class: "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 182, "text-anchor": "middle", class: "viz-axis" }, val + " 分"));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 28, x2: x0, y2: 162, class: "viz-axis-line" }));

    const manualGroup = makeHitRow(38, 48, "人工调机基准：DisplayHDR-CTS 面板测试需逐项手动校准 Profile、触发与时基，单块面板约 20 分钟。", "人工调机约 20 分钟", false);
    manualGroup.appendChild(svgEl("text", { x: x0 - 10, y: 67, "text-anchor": "end", class: "viz-label" }, "人工调机"));
    manualGroup.appendChild(svgEl("rect", { x: x0, y: 47, width: axisW, height: 30, rx: 5, class: "viz-bar-muted" }));
    manualGroup.appendChild(svgEl("text", { x: x0 + axisW + 8, y: 67, class: "viz-value" }, "20 分钟"));
    svg.appendChild(manualGroup);

    const autoW = (3 / 20) * axisW;
    const autoGroup = makeHitRow(102, 48, "VISA/SCPI 程控改造：C++/Python 一键校准并多次采集对齐取平均降噪，耗时压至约 3 分钟（-85%），重复偏差 < 8%。", "程控自动化约 3 分钟，缩短 85%，偏差小于 8%", true);
    autoGroup.appendChild(svgEl("text", { x: x0 - 10, y: 131, "text-anchor": "end", class: "viz-label" }, "程控自动化"));
    autoGroup.appendChild(svgEl("rect", { x: x0, y: 111, width: autoW, height: 30, rx: 5, class: "viz-bar-teal" }));
    autoGroup.appendChild(svgEl("text", { x: x0 + autoW + 9, y: 131, class: "viz-value-teal" }, "3 分钟（-85%，偏差 < 8%）"));
    svg.appendChild(autoGroup);

    svg.appendChild(svgEl("text", { x: 10, y: 208, class: "viz-caption" }, "坐标起点 0 分钟 · 晶晨 DisplayHDR-CTS 落地记录 · 缺陷闭环 27 个"));
    return svg;
  }

  /* =========================================================
     Tab 3B: 《墨韵天机》性能与包体红线门禁 (500x220, 0-100% 归一化)
     ========================================================= */
  function buildMoyiBudgetChart() {
    const svg = makeRoot(500, 220, "墨韵天机性能与包体门禁占比：600 帧满载 218.1 / 300 毫秒，主包 1.7 / 3.8 MiB，总包 14.6 / 28 MiB");
    const x0 = 112;
    const axisW = 266;

    [0, 25, 50, 75, 100].forEach(function (pct) {
      const x = x0 + (pct / 100) * axisW;
      svg.appendChild(svgEl("line", { x1: x, y1: 28, x2: x, y2: 168, class: pct === 100 ? "viz-threshold-line" : "viz-axis-grid" }));
      svg.appendChild(svgEl("text", { x: x, y: 186, "text-anchor": "middle", class: "viz-axis" }, pct + "%"));
    });
    svg.appendChild(svgEl("line", { x1: x0, y1: 28, x2: x0, y2: 168, class: "viz-axis-line" }));
    svg.appendChild(svgEl("text", { x: x0 + axisW, y: 18, "text-anchor": "middle", class: "viz-value-danger" }, "100% 红线"));

    const rows = [
      {
        label: "600 帧满载",
        pct: 72.7,
        text: "218.1 / 300 ms",
        barCls: "viz-bar-amber",
        valCls: "viz-value-amber",
        selected: true,
        insight: "65 敌 + 7 满级武器连续 600 帧仅 218.1 ms（红线 300 ms，占 72.7%）；内置 420 粒子池 / 65 敌傀池 / 38 FPS 自动降级。"
      },
      {
        label: "微信主包",
        pct: 44.7,
        text: "1.7 / 3.8 MiB",
        barCls: "viz-bar-teal",
        valCls: "viz-value-teal",
        insight: "微信开发版 v5.0.0（51,607 行代码）：实测主包 1.7 MB，远低于无头构建门禁红线 3.8 MiB（余量 55.3%）。"
      },
      {
        label: "微信总包",
        pct: 52.1,
        text: "14.6 / 28 MiB",
        barCls: "viz-bar-accent",
        valCls: "viz-value-accent",
        insight: "7 个业务分包按需并发去重加载配内存告警回收，总包实测 14.6 MB（红线 28 MiB，余量 47.9%）。"
      }
    ];

    rows.forEach(function (r, idx) {
      const y = 34 + idx * 44;
      const w = (r.pct / 100) * axisW;
      const g = makeHitRow(y, 38, r.insight, r.label + " " + r.text + "，占红线 " + r.pct + "%", Boolean(r.selected));
      g.appendChild(svgEl("text", { x: x0 - 10, y: y + 24, "text-anchor": "end", class: "viz-label" }, r.label));
      g.appendChild(svgEl("rect", { x: x0, y: y + 7, width: axisW, height: 22, rx: 4, class: "viz-track" }));
      g.appendChild(svgEl("rect", { x: x0, y: y + 7, width: w, height: 22, rx: 4, class: r.barCls }));
      g.appendChild(svgEl("text", { x: x0 + axisW + 8, y: y + 23, class: r.valCls }, r.text));
      svg.appendChild(g);
    });

    svg.appendChild(svgEl("text", { x: 10, y: 208, class: "viz-caption" }, "归一化至红线 100% · 零起点 · 越低余量越充足 · 267 项自动化单测"));
    return svg;
  }

  /* =========================================================
     Project Architecture Diagrams (420x200 2x2 readable grid, theme-reactive)
     ========================================================= */
  function drawArchNodes(svg, nodes, paths, footer, width, height) {
    const w = width || 420;
    const h = height || 200;
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: w, height: h, rx: 10, class: "arch-bg" }));
    paths.forEach(function (d) {
      svg.appendChild(svgEl("path", { d: d, class: "arch-arrow" }));
    });
    nodes.forEach(function (n) {
      svg.appendChild(svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, class: n.cls }));
      const ty = n.h <= 46 ? n.y + 18 : n.y + 25;
      const sy = n.h <= 46 ? n.y + 34 : n.y + 44;
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: ty, "text-anchor": "middle", class: "arch-title" }, n.title));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: sy, "text-anchor": "middle", class: "arch-sub" }, n.sub));
    });
    if (footer) {
      svg.appendChild(svgEl("text", { x: w / 2, y: h - 14, "text-anchor": "middle", class: "viz-caption" }, footer));
    }
  }

  function buildSmallLmArchSvg() {
    const svg = makeRoot(420, 200, "小模型后训练与置信度放行系统架构图");
    drawArchNodes(
      svg,
      [
        { x: 18, y: 20, w: 174, h: 60, title: "1. 四通道后果引擎", sub: "LoRA 微调 1.7B / 4B / 8B", cls: "arch-node" },
        { x: 228, y: 20, w: 174, h: 60, title: "2. 250 自然改写", sub: "零重合替换模板反弹", cls: "arch-node-accent" },
        { x: 228, y: 102, w: 174, h: 60, title: "3. 决定性字段门控", sub: "单前向 · 60 题校准", cls: "arch-node-amber" },
        { x: 18, y: 102, w: 174, h: 60, title: "4. Filtered GRPO", sub: "方差门控 · 耗时减半 -49%", cls: "arch-node-teal" }
      ],
      [
        "M192 50 L228 50",
        "M315 80 L315 102",
        "M228 132 L192 132"
      ],
      "180 题盲测 0.0862 → 0.0023 · 211 pytest · SHA-256",
      420,
      200
    );
    return svg;
  }

  function buildTransitCppArchSvg() {
    const svg = makeRoot(420, 200, "基于类型化执行契约的 LLM 公交推荐与 C++ McRAPTOR 架构图");
    drawArchNodes(
      svg,
      [
        { x: 18, y: 20, w: 174, h: 60, title: "1. 跨度绑定契约", sub: "240 通话 · 8 款模型横评", cls: "arch-node" },
        { x: 228, y: 20, w: 174, h: 60, title: "2. 5 种权限策略", sub: "谓词充分条件判定", cls: "arch-node-accent" },
        { x: 228, y: 102, w: 174, h: 60, title: "3. 复用 / C++ 路由", sub: "1.7 ms 复用 · 剪枝 12.5%", cls: "arch-node-amber" },
        { x: 18, y: 102, w: 174, h: 60, title: "4. 三城并发压测", sub: "38,880 零偏差 · 1.31–1.53×", cls: "arch-node-teal" }
      ],
      [
        "M192 50 L228 50",
        "M315 80 L315 102",
        "M228 132 L192 132"
      ],
      "20,797 站 · 139 万+ 连接 · 5,345 对硬约束零违规",
      420,
      200
    );
    return svg;
  }

  function buildMoyiArchSvg() {
    const svg = makeRoot(420, 200, "墨韵天机双引擎与离线多模态资产管线架构图");
    drawArchNodes(
      svg,
      [
        { x: 18, y: 20, w: 174, h: 60, title: "1. 32 纯逻辑核", sub: "事件溯源 · 20Hz 定步长", cls: "arch-node-accent" },
        { x: 228, y: 20, w: 174, h: 60, title: "2. 双模式玩法求解", sub: "30 主线 · 万机潮汐 2.0", cls: "arch-node" },
        { x: 228, y: 102, w: 174, h: 60, title: "3. 离线多模态管线", sub: "Lyria / Seedream / Kokoro", cls: "arch-node-amber" },
        { x: 18, y: 102, w: 174, h: 60, title: "4. 7 分包构建门禁", sub: "主包 1.7 / 总包 14.6 MB", cls: "arch-node-teal" }
      ],
      [
        "M192 50 L228 50",
        "M315 80 L315 102",
        "M228 132 L192 132"
      ],
      "600 帧 218.1 ms · 3,911 次差分 · 267 项单测",
      420,
      200
    );
    return svg;
  }

  function buildSpringBootArchSvg() {
    const svg = makeRoot(480, 194, "Spring Boot 旅游推荐系统三级鉴权与三策略推荐架构图");
    drawArchNodes(
      svg,
      [
        { x: 18, y: 66, w: 94, h: 58, title: "三级角色", sub: "游客 / 用户 / 管理", cls: "arch-node" },
        { x: 136, y: 66, w: 102, h: 58, title: "鉴权与隔离", sub: "Spring Boot 拦截", cls: "arch-node-accent" },
        { x: 262, y: 20, w: 100, h: 42, title: "协同过滤", sub: "行为沉淀输入", cls: "arch-node" },
        { x: 262, y: 74, w: 100, h: 42, title: "内容匹配", sub: "冷启动补充", cls: "arch-node" },
        { x: 262, y: 128, w: 100, h: 42, title: "热门榜单", sub: "多维动态融合", cls: "arch-node" },
        { x: 384, y: 66, w: 78, h: 58, title: "CTR +35%", sub: "MySQL 持久化", cls: "arch-node-teal" }
      ],
      [
        "M112 95 L136 95",
        "M238 95 L262 41",
        "M238 95 L262 95",
        "M238 95 L262 149",
        "M362 41 L384 95",
        "M362 95 L384 95",
        "M362 149 L384 95"
      ],
      ""
    );
    return svg;
  }

  function buildAmlogicFlowSvg() {
    const svg = makeRoot(480, 156, "VISA/SCPI 示波器程控自动化与波形对齐平均降噪流程图");
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 480, height: 156, rx: 10, class: "arch-bg" }));
    const nodes = [
      { x: 16, y: 38, w: 100, h: 64, title: "程控连接", sub: "VISA / SCPI", cls: "arch-node" },
      { x: 132, y: 38, w: 102, h: 64, title: "校准配置", sub: "Profile/触发/时基", cls: "arch-node-accent" },
      { x: 250, y: 38, w: 104, h: 64, title: "对齐降噪", sub: "多次采集取平均", cls: "arch-node-teal" },
      { x: 370, y: 38, w: 94, h: 64, title: "自动判定", sub: "GtG/过冲/CSF", cls: "arch-node-amber" }
    ];
    ["M116 70 L132 70", "M234 70 L250 70", "M354 70 L370 70"].forEach(function (d) {
      svg.appendChild(svgEl("path", { d: d, class: "arch-arrow" }));
    });
    nodes.forEach(function (n) {
      svg.appendChild(svgEl("rect", { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, class: n.cls }));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 27, "text-anchor": "middle", class: "arch-title" }, n.title));
      svg.appendChild(svgEl("text", { x: n.x + n.w / 2, y: n.y + 46, "text-anchor": "middle", class: "arch-sub" }, n.sub));
    });
    svg.appendChild(svgEl("text", { x: 240, y: 134, "text-anchor": "middle", class: "viz-caption" }, "单块面板 20 分钟 → 3 分钟（重复偏差 < 8%）· 显示缺陷闭环 27 个"));
    return svg;
  }

  /* 游戏深度时长对比条（泰拉瑞亚 900+h vs 饥荒 800+h，0 起点） */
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

  /* 统一描边风格 UI 图标工厂 */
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
      ],
      arrowUp: [
        ["path", { d: "M12 19V5M5 12l7-7 7 7" }]
      ]
    };
    const spec = paths[name] || paths.external;
    spec.forEach(function (pair) {
      svg.appendChild(svgEl(pair[0], pair[1]));
    });
    return svg;
  }

  window.PORTFOLIO_CHARTS = {
    buildSmallLmErrorChart: buildSmallLmErrorChart,
    buildGrpoRuntimeChart: buildGrpoRuntimeChart,
    buildRoutingLatencyChart: buildRoutingLatencyChart,
    buildConcurrencySafetyChart: buildConcurrencySafetyChart,
    buildOscilloscopeChart: buildOscilloscopeChart,
    buildMoyiBudgetChart: buildMoyiBudgetChart,
    buildSmallLmArchSvg: buildSmallLmArchSvg,
    buildTransitCppArchSvg: buildTransitCppArchSvg,
    buildMoyiArchSvg: buildMoyiArchSvg,
    buildSpringBootArchSvg: buildSpringBootArchSvg,
    buildAmlogicFlowSvg: buildAmlogicFlowSvg,
    buildGamingBarsSvg: buildGamingBarsSvg,
    buildIcon: buildIcon,
    byType: function (type) {
      switch (type) {
        case "small-lm-err":
          return buildSmallLmErrorChart();
        case "grpo-runtime":
          return buildGrpoRuntimeChart();
        case "routing-latency":
          return buildRoutingLatencyChart();
        case "concurrency-safety":
          return buildConcurrencySafetyChart();
        case "oscilloscope":
          return buildOscilloscopeChart();
        case "moyi-budget":
          return buildMoyiBudgetChart();
        case "small-lm-arch":
          return buildSmallLmArchSvg();
        case "transit-cpp-arch":
          return buildTransitCppArchSvg();
        case "moyi-arch":
          return buildMoyiArchSvg();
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
