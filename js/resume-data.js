window.RESUME_DATA = {
  profile: {
    name: "于滔",
    status: "28 届硕士 · 可实习 6 个月 · 一周内到岗",
    tagline: "28 届计算机科学与技术硕士在读",
    summary: "以 C++ 与 Python 为主力，熟悉 TypeScript 与 Java；做过后端接口、公交路由引擎、大模型需求解析和 Cocos 小游戏，习惯先把问题测清楚再动手优化——从性能剖析、确定性回归到弱端分包，交付可验证的结果。",
    email: "neutronship@qq.com",
    repos: [
      {
        label: "gitee.com/wanyi-ship/consequence-aware-parser",
        url: "https://gitee.com/wanyi-ship/consequence-aware-parser"
      },
      {
        label: "gitee.com/wanyi-ship/moyuntianji",
        url: "https://gitee.com/wanyi-ship/moyuntianji"
      },
      {
        label: "gitee.com/wanyi-ship/ai-voice-drawing-tool",
        url: "https://gitee.com/wanyi-ship/ai-voice-drawing-tool"
      }
    ]
  },

  heroKpis: [
    {
      value: "8.6%→0.7%",
      unit: "错误率",
      label: "180 题盲测 · 公交需求约束解析",
      targetId: "proj-transit-cpp",
      vizTab: "small-lm"
    },
    {
      value: "281→1.7",
      unit: "ms",
      label: "高频改条件查询中位延迟",
      targetId: "proj-transit-cpp",
      vizTab: "routing-cpp"
    },
    {
      value: "20→3",
      unit: "分钟",
      label: "DisplayHDR 示波器程控（偏差 < 8%）",
      targetId: "exp-amlogic",
      vizTab: "hw-game"
    },
    {
      value: "2",
      unit: "套玩法",
      label: "《墨韵天机》自走棋 + 幸存者割草",
      targetId: "proj-moyi",
      vizTab: "hw-game"
    }
  ],

  intentOrder: ["ai", "backend", "qa", "game"],

  intents: {
    ai: {
      key: "ai",
      label: "AI 应用开发",
      tone: "accent",
      targetTitle: "AI 应用开发实习生",
      matchSummary: "熟悉大模型约束解析与小模型后训练：用 Python + PyTorch 对 Qwen、Llama 等开源小模型做 LoRA 微调与置信度校验，把中文出行需求转成可执行的结构化约束，再经确定性逻辑复核与门控，非法执行归零，180 题盲测错误率从 8.6% 降至 0.7%。",
      highlights: [
        { value: "8.6%→0.7%", unit: "", label: "180 题盲测错误率（误执行归零）" },
        { value: "250", unit: "条", label: "零重合自然改写样本去模板反弹" },
        { value: "8", unit: "款模型", label: "240 条真实乘客通话横评" },
        { value: "211", unit: "项", label: "pytest 自动化用例" }
      ],
      skillFocus: "Python、PyTorch、LoRA 微调、Qwen / Llama 开源小模型、置信度门控、执行契约校验、pytest。",
      recommendedIds: [
        { id: "proj-transit-cpp", caseId: "transit-cpp", label: "公交多目标路由与大模型约束解析", tag: "研究课题" },
        { id: "proj-voice-drawing", caseId: "voice-drawing", label: "AI 语音绘图工具（组长）", tag: "语音交互" },
        { id: "proj-moyi", caseId: "moyi-game", label: "《墨韵天机》确定性逻辑与自动评测", tag: "规则与引擎" }
      ]
    },
    backend: {
      key: "backend",
      label: "后端与 C++",
      tone: "teal",
      targetTitle: "后端开发 / C++ 实习生",
      matchSummary: "以 C/C++、Python 为主力，熟悉 Java / Spring Boot 与 MySQL：硕士课题中把公交路径查询从十几秒降到 0.5 秒以内，高频改条件查询中位延迟从 281 ms 降到 1.7 ms；也独立完成过 Spring Boot 旅游推荐系统与 MySQL 联合索引慢查询调优。",
      highlights: [
        { value: "十几秒→0.5s", unit: "", label: "公交路径查询响应" },
        { value: "281→1.7", unit: "ms", label: "高频改条件查询中位延迟" },
        { value: "+35%", unit: "", label: "Spring Boot 推荐点击率提升" },
        { value: "分钟→秒级", unit: "", label: "SQL 联合索引调优后的报表耗时" }
      ],
      skillFocus: "C++、Python、Java / Spring Boot、MySQL、Linux / Shell / Git / Docker、McRAPTOR 路由优化、缓存与并发压测。",
      recommendedIds: [
        { id: "proj-transit-cpp", caseId: "transit-cpp", label: "C++ 公交路由引擎与大模型约束解析", tag: "C++ 核心" },
        { id: "proj-springboot", caseId: "springboot-travel", label: "基于 Spring Boot 的旅游推荐系统", tag: "Java 后端" },
        { id: "exp-isoftstone", caseId: "isoftstone", label: "软通动力 ETL 与联合索引调优", tag: "SQL 调优" }
      ]
    },
    qa: {
      key: "qa",
      label: "测试开发",
      tone: "amber",
      targetTitle: "测试开发实习生",
      matchSummary: "习惯用自动化工具与确定性差分兜住质量底线：用 C++ / Python + VISA / SCPI 程控示波器，把单板测试从 20 分钟压到 3 分钟（重复偏差 < 8%）；在路由系统、Cocos 小游戏与自动驾驶点云中沉淀自动化单测、差分验证、故障注入与交付质检经验。",
      highlights: [
        { value: "20→3", unit: "分钟", label: "DisplayHDR 示波器程控（偏差 < 8%）" },
        { value: "478", unit: "项", label: "自动化单测（211 pytest + 267 游戏）" },
        { value: "3,911", unit: "次", label: "《墨韵天机》事件溯源差分零偏差" },
        { value: "223 / 27", unit: "张 / 缺陷", label: "点云地图交付与海外 TV 显示缺陷闭环" }
      ],
      skillFocus: "pytest、Playwright、Ruff / Mypy、差分测试、故障注入、VISA / SCPI 示波器程控、Android / Linux 显示排障、点云数据质检。",
      recommendedIds: [
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 DisplayHDR 自动化测试与显示排障", tag: "测开核心" },
        { id: "exp-neolix", caseId: "neolix", label: "新石器慧通 点云地图质检与标准制定", tag: "质量闭环" },
        { id: "proj-moyi", caseId: "moyi-game", label: "《墨韵天机》267 项单测与 6 视口回归", tag: "测试工程" }
      ]
    },
    game: {
      key: "game",
      label: "游戏客户端 / 策划",
      tone: "accent",
      targetTitle: "游戏客户端 / 游戏策划实习生",
      matchSummary: "熟悉 Cocos Creator 与 TypeScript：独立把原生 Canvas 小游戏完整重构为 Cocos 项目，独立负责战斗、UI、存档、分包与微信小游戏发布（约 5 万行）；能独立完成玩法策划、数值求解与全流程测试——一套是走格布阵的残局自走棋，一套是自动弹幕的无尽割草。",
      highlights: [
        { value: "2", unit: "套玩法", label: "8×7 棋盘残局自走棋 + 无尽割草" },
        { value: "5", unit: "万行", label: "TypeScript 独立开发" },
        { value: "1.7 / 14.6", unit: "MB", label: "主包 / 总包体积" },
        { value: "267", unit: "项", label: "自动化单测 + 6 视口端到端回归" }
      ],
      skillFocus: "Cocos Creator、TypeScript、微信小游戏、对象池、视口裁剪、分包加载、确定性回放、Playwright、数值求解。",
      recommendedIds: [
        { id: "proj-moyi", caseId: "moyi-game", label: "《墨韵天机》残局自走棋与幸存者割草小游戏", tag: "代表作品" },
        { id: "gaming", caseId: "", label: "展开底部游戏履历与机制拆解", tag: "玩家视角" },
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 C++ / Python 工具与调试", tag: "工程基础" }
      ]
    }
  },

  /* 3 numbered flagship projects */
  projects: [
    {
      index: "01",
      id: "transit-cpp",
      domId: "proj-transit-cpp",
      title: "高性能公交多目标路由与大模型约束解析系统",
      subtitle: "核心开发 · 硕士研究课题（C++ 路由引擎 + 小模型微调）",
      period: "2025.09 至 2026.12",
      tags: ["C++", "Python", "PyTorch", "McRAPTOR", "GTFS / LoRA"],
      coverType: "transit-cpp-arch",
      chartType: "routing-latency",
      previewCaption: "执行契约与 C++ 路由引擎架构（点击放大查看实验图）",
      link: {
        url: "https://gitee.com/wanyi-ship/consequence-aware-parser",
        label: "Gitee 开源仓库"
      },
      keyMetrics: [
        { value: "十几秒→0.5s", label: "公交路径查询响应" },
        { value: "281→1.7 ms", label: "高频改条件查询中位延迟" },
        { value: "8.6%→0.7%", label: "180 题盲测错误率" }
      ],
      details: [
        "C++ 高性能路由引擎：基于 GTFS 公交时刻表数据（三城 2 万余站点、139 万条班次连接）适配常驻内存的多目标路由算法 McRAPTOR，通过子图剪枝与前沿缓存，把公交路径查询响应从十几秒降到 0.5 秒以内；在高频微调条件的查询场景中，把中位延迟从 281 ms 降到 1.7 ms（3 进程 12 并发下吞吐提升 1.31–1.53 倍）。",
        "大模型需求解析与置信度校验：用 Python + PyTorch 对 Qwen、Llama 等开源小模型做 LoRA 微调，把中文出行需求（少换乘、少步行、最晚几点到）转成可执行的结构化约束；解析结果再经确定性逻辑复核与置信度门控，非法执行归零，180 题盲测错误率从 8.6% 降至 0.7%。",
        "评测与工程质量：在三城路网与 240 条真实乘客通话上横评 8 款主流大模型，硬约束在 5,345 对受检解与 336 题确认集上零违规；设计 211 项 pytest 自动化用例、Ruff / Mypy 静态检查与数据完整性校验，并用方差门控把 83 条高方差样本 100 步 GRPO 训练耗时从 2,238 秒减半到 1,127–1,143 秒。"
      ]
    },
    {
      index: "02",
      id: "moyi-game",
      domId: "proj-moyi",
      title: "《墨韵天机》自走棋与幸存者割草小游戏（Cocos）",
      subtitle: "独立策划与开发 · 单机微信小游戏（无内购）",
      period: "2026.10 至 2026.12",
      tags: ["Cocos Creator", "TypeScript", "微信小游戏", "对象池优化", "Playwright"],
      coverType: "moyi-arch",
      chartType: "moyi-budget",
      previewCaption: "双玩法与确定性战斗架构（点击放大）",
      link: {
        url: "https://gitee.com/wanyi-ship/moyuntianji",
        label: "Gitee 开源仓库"
      },
      keyMetrics: [
        { value: "2 套玩法", label: "残局自走棋 + 无尽割草" },
        { value: "1.7 / 14.6 MB", label: "主包 / 总包体积" },
        { value: "267 项", label: "自动化单测 + 6 视口回归" }
      ],
      details: [
        "玩法设计：国风墨家机关题材的单机微信小游戏。核心是残局自走棋——在 8×7 棋盘上选将、布阵、搭配灵器，布阵完成后进入自动回合战斗，逐关推进剧情与每日挑战，解锁 28 名棋偶、44 件灵器；另内置类《吸血鬼幸存者》的无尽割草玩法，角色自动释放弹幕，武器持续进化，抵御一波波来袭敌人。",
        "独立开发与引擎迁移：使用 Cocos Creator + TypeScript 把游戏从原生 Canvas 完整重构迁移到 Cocos 引擎，独立负责战斗、UI、存档、分包与微信小游戏发布，代码量约 5 万行；实现自走棋「布阵、自动战斗、技能与装备」与割草「弹幕、超武进化、波次敌人与首领」两套玩法。",
        "逻辑与渲染分离：支持战斗过程确定性回放、Canvas 与 Cocos 双向存档互通及题目码分享；抽离 32 个零引擎依赖的纯逻辑核，20Hz 固定步长 + 60fps 插值回放，战中实时施放技能改为不可变初始态 + 事件溯源重算，5 种阵盘 3,911 次差分测试零偏差。",
        "弱端优化与自动化质量：对象池、视口裁剪、低帧率自动降级、分包按需加载，满载 65 敌 + 7 满级武器连续 600 帧仅 218.1 ms；主包 1.7 MB、总包 14.6 MB；配套 267 项自动化单测、6 视口端到端回归与自动化构建流水线（TypeScript 严格校验、ES2015 兼容扫描、字库覆盖校验、包体红线门禁）。"
      ]
    },
    {
      index: "03",
      id: "springboot-travel",
      domId: "proj-springboot",
      title: "基于 Spring Boot 的旅游推荐系统设计与实现",
      subtitle: "独立开发 · 后端架构与推荐策略",
      period: "2024.03 至 2024.07",
      tags: ["Java", "Spring Boot", "MySQL", "RBAC", "协同过滤"],
      coverType: "springboot-arch",
      chartType: "springboot-arch",
      previewCaption: "三级角色鉴权与三策略推荐架构（点击放大）",
      link: null,
      keyMetrics: [
        { value: "3 级", label: "角色鉴权隔离" },
        { value: "3 策略", label: "推荐冷启动融合" },
        { value: "+35%", label: "推荐点击率提升" }
      ],
      details: [
        "权限隔离与数据建模：设计游客、普通用户与管理员三级角色体系，在服务端统一实现接口鉴权与用户级数据隔离；梳理景点、收藏分组、行为日志与统计表结构，开发分组收藏、批量管理与热度聚合接口，沉淀行为特征。",
        "多策略推荐缓解冷启动：融合协同过滤、内容匹配与多维度热门动态榜单三种推荐策略，改善新用户和低曝光景点的分发效果，经上线对比验证使整体推荐点击率提升 35%。"
      ]
    }
  ],

  /* Compact engineering bar below flagship projects */
  compactProject: {
    id: "voice-drawing",
    domId: "proj-voice-drawing",
    title: "AI 语音绘图工具",
    subtitle: "组长（2 人小团队）",
    period: "",
    summary: "面向没有鼠标、键盘的使用场景，让用户仅靠语音完成绘图创作；重点处理指令理解与容错、复杂指令拆解执行，以及语音到绘图操作的响应延迟。",
    tags: ["语音交互", "指令解析", "绘图", "团队协作"],
    keyMetrics: [],
    details: [
      "项目背景：用户不使用鼠标或键盘，仅通过语音指令完成绘图创作，覆盖语音识别、指令理解与绘图操作执行的完整链路。",
      "核心挑战：在指令理解的准确性与容错性、语音到绘图操作的响应延迟，以及复杂指令的拆解与执行之间做设计与权衡。",
      "团队角色：2 人小组组长，负责方案设计与协作推进。"
    ],
    link: {
      url: "https://gitee.com/wanyi-ship/ai-voice-drawing-tool.git",
      label: "Gitee 开源仓库"
    }
  },

  internships: [
    {
      id: "exp-amlogic",
      org: "晶晨半导体（amlogic）",
      role: "软件开发实习生（SW）",
      period: "2026.06 至 2026.09",
      caseId: "amlogic-cts",
      tags: ["C++", "Python", "Shell", "VISA / SCPI", "Android / Linux"],
      metrics: ["耗时 20 → 3 分钟", "重复偏差 < 8%", "闭环 27 个显示缺陷"],
      details: [
        "自动化测试工具：独立开发 DisplayHDR 自动化测试程序，用 C++ 和 Python 基于 VISA / SCPI 协议程控示波器，把设备连接、Profile 与电压校准、垂直档位、触发和时基配置做成一键流程。",
        "波形降噪与判定：设计多次采集、波形对齐再取平均的降噪算法，自动计算 GtG 响应时间、尾部稳定性、过冲与 CSF 指标并输出达标判定；单块面板测试耗时从约 20 分钟压缩至约 3 分钟，重复测试偏差控制在 8% 以内。",
        "底层排障与闭环：参与海外 TV 项目 LCD、Pixel、HDR 显示模块的功能测试与调试，沿 Android / Linux 显示框架层追查到驱动层定位根因并回归确认，累计闭环 27 个显示缺陷。",
        "OSD 与效能工具：完成显示器 OSD 菜单功能测试，并独立编写 Python / Shell 日志自动分析与代码提交统计脚本，自动筛选并归类异常日志，减少重复人工工作。"
      ]
    },
    {
      id: "exp-neolix",
      org: "新石器慧通（北京）科技有限公司",
      role: "自动驾驶部门 点云工程师",
      period: "2025.05 至 2025.08",
      caseId: "neolix",
      tags: ["点云建图", "数据质检", "规范制定", "缺陷闭环"],
      metrics: ["累计交付 223 张", "3 类高风险场景", "统一验收口径"],
      details: [
        "高风险场景质检：负责无人车部署前的点云地图建图、质检与异常排查，重点核查隧道、桥梁、旷野等定位高风险场景的点云分层、重影、缺失等缺陷并判断归属建图或定位环节。",
        "质检规范制定：针对早期交付验收尺度不统一、同类问题反复返工的情况，梳理制定点云地图交付质检标准与问题分类规范，统一团队判错口径。",
        "缺陷全流程闭环：全程跟进每个缺陷从提单反馈、研发修复到重新复检的闭环过程，累计完成 223 张点云地图质检交付。"
      ]
    },
    {
      id: "exp-isoftstone",
      org: "软通动力信息技术（集团）股份有限公司",
      role: "数据分析实习生",
      period: "2023.07 至 2023.09",
      caseId: "isoftstone",
      tags: ["SQL", "MySQL 联合索引", "ETL", "ECharts"],
      metrics: ["报表 分钟 → 秒级", "多源数仓 ETL", "动态数据大屏"],
      details: [
        "多源数仓 ETL：参与旅游行业多源业务数据的数仓建设，围绕收入、客流量和景区信息编写 SQL 脚本完成抽取、清洗、格式规整与一致性核对。",
        "慢查询索引调优：针对核心数据报表查询缓慢问题逐条排查慢查询 SQL 执行逻辑，通过补建合适的联合索引和调整查询条件，将关键报表生成耗时从分钟级压至秒级。",
        "动态决策大屏：基于 ECharts 独立开发旅游行业动态数据大屏，将零散业务表转为收入趋势、热门景区分布与高性价比产品视图支撑决策。"
      ]
    }
  ],

  vizTabs: [
    {
      id: "small-lm",
      label: "大模型解析与后训练",
      cards: [
        {
          chartType: "small-lm-err",
          title: "180 题盲标集错误率对比",
          sub: "Qwen3-4B LoRA 微调基线 vs 逐级门控与自然改写（越低越好）",
          defaultInsight: "微调基线错误率 0.0862，决定性字段置信度门控压至 0.0066（≈0.7%），自然改写后无门控压至 0.0023（误执行归零）；离群基线 P(True) = 0.4724 已单独披露。"
        },
        {
          chartType: "grpo-runtime",
          title: "Filtered GRPO 训练耗时压降",
          sub: "83 条高方差样本 · 100 步 RL 训练（方差门控预筛）",
          defaultInsight: "方差门控先用 8 次采样 10% 混合方差拦下低方差 1.7B 与 Llama-8B，聚焦 4B 高方差分层，100 步过滤 GRPO 从 2,238 秒减半至 1,127–1,143 秒并保相近精度。"
        }
      ]
    },
    {
      id: "routing-cpp",
      label: "C++ 路由与并发压测",
      cards: [
        {
          chartType: "routing-latency",
          title: "McRAPTOR 双阶段延迟压降",
          sub: "独立双零起点刻度：初搜常驻内存 + 契约驱动前沿复用",
          defaultInsight: "路径谓词充分条件在路由前决定复用或双层图受约束重搜，864 次单步与 1,296 步三步链零偏差，搜索降 30.4%、中位延迟 281 ms → 1.7 ms（-99.4%）。"
        },
        {
          chartType: "concurrency-safety",
          title: "三城并发压测与硬约束门禁",
          sub: "波特兰 / 西雅图 / 赫尔辛基（20,797 站 · 139 万+ 连接）",
          defaultInsight: "3 进程 12 并发 38,880 请求压测零偏差，吞吐升 1.31–1.53×、P95 延迟降 8%–19%；硬约束 5,345 对受检解与 336 题确认集 0 违规，故障注入检出率 23.5%（62/264）。"
        }
      ]
    },
    {
      id: "hw-game",
      label: "测试工具与游戏优化",
      cards: [
        {
          chartType: "oscilloscope",
          title: "示波器程控自动化提效",
          sub: "晶晨半导体 DisplayHDR：人工调机 vs 程控采集",
          defaultInsight: "VISA / SCPI 程控改造：C++ / Python 一键校准并多次采集对齐取平均降噪，耗时压至约 3 分钟（-85%），重复偏差 < 8%。"
        },
        {
          chartType: "moyi-budget",
          title: "《墨韵天机》性能与包体红线门禁",
          sub: "实测占比 vs 100% 门禁红线（越低余量越充足）",
          defaultInsight: "满载 65 敌 + 7 满级武器连续 600 帧 218.1 ms（红线 300 ms，占 72.7%）；主包 1.7 / 3.8 MiB，总包 14.6 / 28 MiB。"
        }
      ]
    }
  ],

  vizStrip: [
    { value: "38,880", unit: "请求", label: "三城 12 并发路由压测零偏差", tone: "accent", caseId: "transit-cpp" },
    { value: "3,911", unit: "次", label: "《墨韵天机》事件溯源差分测试零偏差", tone: "teal", caseId: "moyi-game" },
    { value: "478", unit: "项", label: "全仓自动化单测（211 pytest + 267 游戏）", tone: "amber", caseId: "moyi-game" },
    { value: "223 / 27", unit: "张 / 缺陷", label: "无人车点云交付与海外 TV 显示缺陷闭环", tone: "muted", caseId: "amlogic-cts" }
  ],

  education: [
    {
      school: "桂林理工大学",
      degree: "计算机科学与技术 硕士在读",
      period: "2025 至 2028",
      details: [
        "研究方向：LLM 辅助静态 GTFS 多方式公交路径推荐，涉及执行契约校验、C++ 路由优化、小模型后训练与置信度门控。",
        "竞赛与实践：CCPC 广西省赛银牌、蓝桥杯省一等奖；PyTorch 复现 Transformer 结构；腾讯游戏客户端训练营、光子高校共创训练营（游戏策划方向）。"
      ]
    },
    {
      school: "西安建筑科技大学",
      degree: "计算机科学与技术 本科",
      period: "2020 至 2024",
      details: [
        "学业成绩：GPA 3.7/5.0，专业排名 15/135，连续两年校级三等奖学金，数学建模省级一等奖。",
        "主修课程：数据结构、操作系统、计算机网络、数据库原理、软件工程、计算机组成原理。"
      ]
    }
  ],

  campus: [
    {
      org: "学生会院级（计算机科协）",
      role: "主席",
      period: "2020.09 至 2023.05",
      detail: "统筹院级计算机科协日常事务，负责算法竞赛与编程马拉松赛前培训，带队编写技术文档、刷题题解与竞赛指南，协助学院持续推进大一新生编程入门指导与日常技术交流分享实践活动。"
    },
    {
      org: "记者团",
      role: "部长",
      period: "",
      detail: "负责 PS、PR、海报制作、学校邮件管理、学院公告维护等新媒体相关工作。"
    }
  ],

  cases: {
    "amlogic-cts": {
      id: "amlogic-cts",
      title: "晶晨半导体（amlogic）：DisplayHDR 自动化测试与显示排障",
      subtitle: "软件开发实习生（SW）",
      period: "2026.06 至 2026.09",
      tags: ["C++", "Python", "Shell", "VISA / SCPI", "Android / Linux 显示框架"],
      chartType: "amlogic-flow",
      keyMetrics: [
        { value: "20→3 分钟", label: "单块面板测试耗时" },
        { value: "< 8%", label: "重复测试偏差" },
        { value: "27 个", label: "显示缺陷闭环" }
      ],
      details: [
        "自动化链路：用 C++ 和 Python 基于 VISA / SCPI 协议程控示波器，把设备连接、Profile 与电压校准、垂直档位、触发和时基配置做成一键流程。",
        "信号处理与判定：设计多次采集、波形对齐再取平均的降噪算法，自动计算 GtG、尾部稳定性、过冲和 CSF 指标并输出判定，耗时由约 20 分钟降至约 3 分钟，重复偏差在 8% 以内。",
        "底层根因定位：沿 Android / Linux 显示框架层追查到驱动层定位根因并回归确认，累计闭环 27 个海外 TV 显示缺陷；配套 Python / Shell 日志分析与提交统计脚本，自动筛选并归类异常日志。"
      ]
    },
    neolix: {
      id: "neolix",
      title: "新石器慧通（北京）科技有限公司：点云地图质检与标准制定",
      subtitle: "自动驾驶部门 点云工程师",
      period: "2025.05 至 2025.08",
      tags: ["点云建图", "数据质检", "分类规范", "缺陷闭环"],
      keyMetrics: [
        { value: "223 张", label: "点云地图质检交付" },
        { value: "3 类高风险", label: "隧道 / 桥梁 / 旷野" },
        { value: "统一规范", label: "判错与验收尺度" }
      ],
      details: [
        "高风险路段核查：重点核查隧道、桥梁、旷野等高风险路段的点云分层、重影、缺失等缺陷并判断归属建图或定位环节。",
        "质检规范统一：梳理制定点云地图交付质检标准与问题分类规范，统一团队判错与验收尺度，减少返工。",
        "全流程交付闭环：全程跟进缺陷从提单反馈、研发修复到复检闭环，累计完成 223 张点云地图质检交付。"
      ]
    },
    isoftstone: {
      id: "isoftstone",
      title: "软通动力：旅游多源数仓清洗与 MySQL 慢查询调优",
      subtitle: "数据分析实习生",
      period: "2023.07 至 2023.09",
      tags: ["SQL", "MySQL 联合索引", "ETL", "ECharts"],
      keyMetrics: [
        { value: "分钟→秒级", label: "关键报表生成耗时" },
        { value: "多源 ETL", label: "收入 / 客流 / 景区" },
        { value: "动态大屏", label: "ECharts 决策视图" }
      ],
      details: [
        "多源数仓 ETL：围绕旅游行业收入、客流量和景区信息等多源业务表编写 SQL 脚本，完成数据抽取、清洗、格式规整与一致性核对。",
        "联合索引调优：通过补建联合索引和调整查询条件，将关键报表耗时从分钟级压至秒级。",
        "动态决策大屏：基于 ECharts 独立开发旅游行业动态数据大屏，支撑收入趋势与热门景区分析决策。"
      ]
    }
  },

  skills: [
    {
      group: "开发语言与算法基础",
      level: "核心主力",
      detail: "以 C++ 与 Python 为主力，熟悉 TypeScript、Java 与 SQL；能独立完成算法原型、后端服务（Spring Boot）与评测工具。LeetCode 189 题、AcWing 200 题；获 CCPC 广西省赛银牌、蓝桥杯省一、数学建模省一。",
      evidence: [
        { label: "C++ 公交路由引擎", caseId: "transit-cpp" },
        { label: "Cocos / TypeScript 小游戏", caseId: "moyi-game" },
        { label: "Spring Boot 后端", caseId: "springboot-travel" }
      ]
    },
    {
      group: "大模型与后训练",
      level: "研究课题",
      detail: "熟悉 LLM 约束解析、LoRA 微调、GRPO 后训练与置信度门控；掌握 PyTorch、TRL / PEFT，做过 Qwen / Llama 等开源小模型的横评、自适应改写与评测，并用 PyTorch 复现 Transformer。",
      evidence: [
        { label: "公交需求约束解析与门控", caseId: "transit-cpp" },
        { label: "180 题盲测与训练评测", caseId: "transit-cpp" }
      ]
    },
    {
      group: "系统与性能优化",
      level: "工程技能",
      detail: "熟悉 Linux / Shell / Git / Docker；做过 C++ 常驻服务性能优化与并发压测、确定性仿真内核与对象池优化；具备 SQL 联合索引调优、Android / Linux 跨层显示排障与示波器 VISA / SCPI 程控经验。",
      evidence: [
        { label: "C++ 路由与并发压测", caseId: "transit-cpp" },
        { label: "游戏对象池与弱端优化", caseId: "moyi-game" },
        { label: "DisplayHDR 示波器程控", caseId: "amlogic-cts" }
      ]
    },
    {
      group: "后端与数据库",
      level: "项目实战",
      detail: "熟悉 Spring Boot 接口开发、RBAC 三级角色鉴权与服务端数据隔离；掌握 MySQL 联合索引慢查询调优、多源数据 ETL 与 ECharts 数据大屏。",
      evidence: [
        { label: "Spring Boot 旅游推荐系统", caseId: "springboot-travel" },
        { label: "软通动力 ETL 与索引调优", caseId: "isoftstone" }
      ]
    },
    {
      group: "测试与质量工程",
      level: "工程闭环",
      detail: "掌握等价类 / 边界值 / 场景法、差分测试与故障注入；熟练 pytest、Playwright 端到端回归、Ruff / Mypy 静态检查与自动化构建门禁；具备 DisplayHDR 指标判定与点云质检规范制定经验。",
      evidence: [
        { label: "211 项 pytest 与静态门禁", caseId: "transit-cpp" },
        { label: "267 项单测与 6 视口回归", caseId: "moyi-game" },
        { label: "晶晨自动化测试", caseId: "amlogic-cts" },
        { label: "新石器点云质检", caseId: "neolix" }
      ]
    },
    {
      group: "游戏研发与玩法设计",
      level: "代表作品",
      detail: "熟悉 Cocos Creator 与 TypeScript 工程化；独立完成残局自走棋与幸存者割草两套玩法、逻辑与渲染分离、对象池与弱端优化、微信小游戏分包发布；具备数值求解、离线资源管线与端到端自动化测试经验。",
      evidence: [
        { label: "《墨韵天机》双玩法小游戏", caseId: "moyi-game" }
      ]
    }
  ],

  gaming: {
    durationBars: [
      { game: "泰拉瑞亚", hours: 900, display: "900+ 小时" },
      { game: "饥荒", hours: 800, display: "800+ 小时" }
    ],
    badges: [
      { game: "王者荣耀", stat: "6 年经验", detail: "巅峰赛最高 1800+，多赛季王者" },
      { game: "荒野乱斗", stat: "总杯数 2w+", detail: "中期入坑，多个绿牌英雄" },
      { game: "光·遇", stat: "开服玩家", detail: "翅膀全收集，全图毕业，常驻雨林" },
      { game: "球球大作战", stat: "多年经验", detail: "生存模式常进前 10，合作配合默契" },
      { game: "植物大战僵尸融合版", stat: "深度体验", detail: "全植物解锁，自制关卡选手" }
    ],
    others: "明日方舟、元气骑士、金铲铲之战、原神、奥日、部落冲突、洛克王国、梦幻西游、愤怒的小鸟、贪吃蛇大作战、第五人格、保卫萝卜、月圆之夜、神庙逃亡、开心消消乐、奇迹暖暖等。",
    preference: "偏好 MOBA、FPS、沙盒生存与轻竞技类型，热衷策略性高、操作与思维并重的玩法；善于从玩家视角拆解关卡结构、敌人 AI、地图动线与资源分布，对竞技平衡性与内容可重玩性较为敏感。"
  }
};
