window.RESUME_DATA = {
  profile: {
    name: "于滔",
    status: "28 届硕士 · 可实习 6 个月 · 一周内到岗",
    tagline: "28 届计算机科学与技术硕士在读",
    summary: "以 C++ 与 Python 为主力，习惯先把问题测清楚再做工程改造：在小模型后训练与置信度放行、类型化执行契约与 C++ McRAPTOR 路由优化、DisplayHDR 示波器程控及 Cocos 确定性双引擎验证中，用可复现实验与差分回归稳住系统。",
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
        label: "github.com/Dragons313/resume",
        url: "https://github.com/Dragons313/resume"
      }
    ]
  },

  heroKpis: [
    {
      value: "0.0862→0.0023",
      unit: "错误率",
      label: "180 题盲测小模型后训练与改写",
      targetId: "proj-small-lm",
      vizTab: "small-lm"
    },
    {
      value: "281→1.7",
      unit: "ms",
      label: "契约驱动 C++ 路由前沿复用延迟",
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
      value: "218.1",
      unit: "ms",
      label: "《墨韵天机》600 帧满载（红线 300ms）",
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
      matchSummary: "聚焦端侧小模型后训练、置信度放行与 LLM 执行契约：围绕离线确定性四通道后果引擎做 LoRA 微调、决定性字段门控与 250 条自然改写，将 4B 模型盲测错误率从 0.0862 压至 0.0023（误执行归零），并以方差门控把 Filtered GRPO 耗时减半。",
      highlights: [
        { value: "0.0862→0.0023", unit: "", label: "180 题盲测错误率压降（误执行归零）" },
        { value: "2,238→1,127", unit: "s", label: "Filtered GRPO 100 步训练耗时减半" },
        { value: "8", unit: "款模型", label: "240 通话跨度核验压降全系误执行" },
        { value: "211", unit: "项", label: "pytest 与 SHA-256 防泄漏门禁" }
      ],
      skillFocus: "Python、PyTorch、TRL / PEFT、LoRA / GRPO、置信度门控、执行契约校验、Qwen / DeepSeek / GLM / Kimi / Doubao 评测。",
      recommendedIds: [
        { id: "proj-small-lm", caseId: "small-lm-gating", label: "面向约束解析的小模型后训练与置信度放行系统", tag: "核心 AI" },
        { id: "proj-transit-cpp", caseId: "transit-cpp", label: "类型化执行契约 LLM 公交推荐与 C++ 路由", tag: "研究课题" },
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体（amlogic）软件与测试开发实习", tag: "工程落地" }
      ]
    },
    backend: {
      key: "backend",
      label: "后端与 C++",
      tone: "teal",
      targetTitle: "后端开发 / C++ 实习生",
      matchSummary: "以 C/C++ 和 Python 为主力，落地常驻内存 C++ KIT ULTRA McRAPTOR 路由优化与契约驱动前沿复用，三城 12 并发 38,880 请求零偏差压测吞吐提升 1.31–1.53 倍；同时具备 Java / Spring Boot、RBAC 三级隔离与 MySQL 联合索引调优实战。",
      highlights: [
        { value: "281→1.7", unit: "ms", label: "契约驱动前沿复用中位延迟" },
        { value: "38,880", unit: "请求", label: "三城 12 并发压测零偏差（+1.31–1.53×）" },
        { value: "0.31–0.52", unit: "s", label: "McRAPTOR 常驻内存初搜中位耗时" },
        { value: "+35%", unit: "", label: "Spring Boot 三策略推荐点击率提升" }
      ],
      skillFocus: "C/C++、Python、Java / Spring Boot、常驻路由与可采纳剪枝、并发压测、MySQL 联合索引与 ETL、Android/Linux 排障。",
      recommendedIds: [
        { id: "proj-transit-cpp", caseId: "transit-cpp", label: "C++ McRAPTOR 常驻路由与并发压测系统", tag: "C++ 核心" },
        { id: "proj-springboot", caseId: "springboot-travel", label: "基于 Spring Boot 的旅游推荐系统", tag: "Java 后端" },
        { id: "exp-isoftstone", caseId: "isoftstone", label: "软通动力数仓 ETL 与联合索引调优", tag: "SQL 调优" }
      ]
    },
    qa: {
      key: "qa",
      label: "测试开发",
      tone: "amber",
      targetTitle: "测试开发实习生",
      matchSummary: "习惯用自动化工具与确定性差分兜住质量底线：打通示波器 VISA/SCPI 程控链路（20→3 分钟，偏差 < 8%），在后训练、C++ 路由、Cocos 小游戏与自动驾驶点云中沉淀 478 项单测、3,911 次差分与故障注入检出体系。",
      highlights: [
        { value: "20→3", unit: "分钟", label: "DisplayHDR 示波器程控（偏差 < 8%）" },
        { value: "478", unit: "项", label: "211 pytest + 267 小游戏自动化单测" },
        { value: "3,911", unit: "次", label: "5 种阵盘事件溯源差分测试零偏差" },
        { value: "223 / 27", unit: "张/缺陷", label: "点云地图交付与海外 TV 框驱层闭环" }
      ],
      skillFocus: "边界值 / 场景法、差分测试、故障注入、pytest、Playwright、Ruff & Mypy、VISA/SCPI、Android/Linux 显示排障。",
      recommendedIds: [
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 DisplayHDR-CTS 程控与显示排障", tag: "测开核心" },
        { id: "exp-neolix", caseId: "neolix", label: "新石器慧通 点云地图质检与标准制定", tag: "质量闭环" },
        { id: "proj-small-lm", caseId: "small-lm-gating", label: "211 pytest 与 SHA-256 防泄漏守卫", tag: "评测门禁" }
      ]
    },
    game: {
      key: "game",
      label: "游戏策划与原型",
      tone: "accent",
      targetTitle: "游戏策划 / 客户端原型实习生",
      matchSummary: "独立策划与开发 Cocos Creator 3.8.8 双引擎小游戏《墨韵天机》v5.0.0（51,607 行代码），实现 32 个零引擎纯逻辑核、事件溯源重算、离线多模态资产管线与弱端 600 帧性能门禁（218.1 ms / 300 ms），并撰写 13 篇完整策划/数值/程序文档。",
      highlights: [
        { value: "218.1", unit: "ms", label: "65 敌满载 600 帧耗时（红线 300ms）" },
        { value: "1.7 / 14.6", unit: "MB", label: "主包 / 总包（红线 3.8 / 28 MiB）" },
        { value: "3,911", unit: "次", label: "5 阵盘事件溯源差分零偏差" },
        { value: "267", unit: "项", label: "自动化单测（原生 209 + Cocos 58）" }
      ],
      skillFocus: "Cocos Creator 3.8.8、TypeScript、确定性逻辑核、对象池优化、排列枚举求解器、离线多模态管线、微信分包门禁。",
      recommendedIds: [
        { id: "proj-moyi", caseId: "moyi-game", label: "《墨韵天机》残局与幸存者双引擎小游戏", tag: "代表作品" },
        { id: "gaming", caseId: "", label: "展开底部游戏履历与机制拆解", tag: "玩家视角" },
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 C++/Python 工具与调试", tag: "工程基础" }
      ]
    }
  },

  /* 3 numbered flagship projects */
  projects: [
    {
      index: "01",
      id: "small-lm-gating",
      domId: "proj-small-lm",
      title: "面向约束解析的小模型后训练与置信度放行系统",
      subtitle: "核心开发 · 离线四通道后果引擎与后训练框架",
      period: "2026.11 至 2026.12",
      tags: ["Python", "PyTorch", "TRL / PEFT", "LoRA / GRPO", "pytest"],
      coverType: "small-lm-arch",
      chartType: "small-lm-err",
      previewCaption: "四通道后果引擎与门控链路（点击放大查看实验图）",
      link: {
        url: "https://gitee.com/wanyi-ship/consequence-aware-parser",
        label: "Gitee 开源仓库"
      },
      keyMetrics: [
        { value: "0.0862→0.0023", label: "180 题盲测错误率" },
        { value: "2,238→1,127s", label: "GRPO 训练耗时减半" },
        { value: "211 项", label: "pytest 与防泄漏守卫" }
      ],
      details: [
        "决定性字段置信度门控：基于离线确定性四通道后果引擎，使用 TRL + PEFT 对 Qwen3-1.7B/4B 与 Llama-3.1-8B 做 LoRA（r=16, α=32）微调；单次前向仅对状态与硬约束字段计分、60 题校准集定阈值，180 题人工盲标集将 4B 错误率从 0.0862 降至 0.0066（43 改善、0 恶化），优于整段均值（0.0324）、最弱字段（0.0448）、P(True)（0.4724）与 8 采样语义熵（0.0214），并量化数据消去误执行后停用门控的适用边界。",
        "补丁反弹诊断与自然改写：定位程序化模板补丁致缺值误执行反弹，用 DeepSeek-V4-Pro 与 Qwen3.8-Max 生成 250 条零重合自然改写替换模板，无门控 4B 错误率压至 0.0023（误执行归零），240 题通用集零样本从 0.0553 降至 0.0119，对齐 8 示例 DeepSeek-V4-Pro 且优于 Qwen3.8-Max（0.0500）。",
        "方差门控与 Filtered GRPO：预训练 8 次采样 10% 混合决策方差门控筛出可学模型（拦下低方差 1.7B 与 Llama-8B，聚焦 4B 高方差分层），83 条高方差样本 100 步过滤 GRPO 耗时从 2,238 秒减半至 1,127–1,143 秒并保相近精度；全仓分层 69 源码模块、18 测试文件 211 项 pytest、Ruff/Mypy 零告警及 SHA-256 冻结标签防泄漏守卫。"
      ]
    },
    {
      index: "02",
      id: "transit-cpp",
      domId: "proj-transit-cpp",
      title: "基于类型化执行契约的 LLM 公交路径推荐与 C++ 高性能路由系统",
      subtitle: "核心开发 · 硕士研究课题",
      period: "2025.09 至 2026.12",
      tags: ["C++", "Python", "McRAPTOR", "执行契约", "GTFS / TOPSIS"],
      coverType: "transit-cpp-arch",
      chartType: "routing-latency",
      previewCaption: "执行契约与 McRAPTOR 前沿复用架构（点击放大）",
      link: {
        url: "https://gitee.com/wanyi-ship/consequence-aware-parser",
        label: "Gitee 开源仓库"
      },
      keyMetrics: [
        { value: "281→1.7 ms", label: "契约前沿复用延迟" },
        { value: "38,880 次", label: "12 并发压测零偏差" },
        { value: "5,345 对", label: "受检解硬约束零违规" }
      ],
      details: [
        "执行契约与 8 模型评测：设计绑定原文跨度的类型化执行契约与 5 种字段权限策略（硬约束过滤合规集合、软偏好固定尺度 TOPSIS 排序、歧义条款原子挂起）；在波特兰、西雅图、赫尔辛基三城完整路网（20,797 站、139 万条以上连接、2,976 组可行前沿）与 240 条真实乘客通话上横评 DeepSeek、Qwen、GLM、Kimi、Doubao 共 8 款模型；跨度核验使 8 款模型误执行全降，规则管硬约束在 5,345 对受检解与 336 题确认集零违规；故障注入测出极性反转致 23.5%（62/264）受检样本越界返回异常。",
        "C++ 常驻路由与剪枝优化：底层适配常驻内存 C++ KIT ULTRA McRAPTOR，初搜中位耗时从冷启动 11.1–13.6 秒压至 0.31–0.52 秒；子图搜索加可采纳完成界剪枝将扩展标签压至 12.8%、耗时压至 12.5%，独立 Martins 算法分层复核 72 组跨城用例全一致。",
        "契约驱动前沿复用与并发压测：基于路径谓词充分条件在路由前决定复用前沿或双层图受约束重搜，864 次单步修改与 1,296 步三步链零偏差，搜索降 30.4%、中位延迟从 281 毫秒降至 1.7 毫秒；3 进程 12 并发 38,880 次请求压测零偏差，吞吐升 1.31–1.53 倍、P95 延迟降 8%–19%。"
      ]
    },
    {
      index: "03",
      id: "moyi-game",
      domId: "proj-moyi",
      title: "《墨韵天机》残局与幸存者双引擎小游戏（Cocos 3.8.8）",
      subtitle: "独立策划与开发 · 微信开发版 v5.0.0（纯单机无内购）",
      period: "2026.10 至 2026.12",
      tags: ["TypeScript", "Cocos 3.8.8", "确定性核", "多模态资产管线", "Playwright"],
      coverType: "moyi-arch",
      chartType: "moyi-budget",
      previewCaption: "双引擎确定性核与离线多模态资产管线（点击放大）",
      link: {
        url: "https://gitee.com/wanyi-ship/moyuntianji",
        label: "Gitee 开源仓库"
      },
      keyMetrics: [
        { value: "218.1 ms", label: "600 帧满载（红线 300）" },
        { value: "3,911 次", label: "5 阵盘差分零偏差" },
        { value: "1.7 / 14.6 MB", label: "主包 / 总包体积" }
      ],
      details: [
        "双模式玩法与数值求解：在 8×7 六边形棋盘（28 部署格）搭建 3 幕序章、5 章 30 关主线残局、11 套每日天弈、7 层肉鸽机关秘境、演武场与好友设擂（M2. 题目码深链），含 28 棋偶/24 主动技/11 首领绝技/44 灵器/实时天机印；「万机潮汐 2.0」幸存者割草含 6 主将冲刺无敌帧、7 组超武进化、首领必掉黄金宝箱自动合成与 25 连杀 Fever 狂潮（+45% 攻速/+25% 移速/+35% 暴击）；排列枚举与网格搜索自动调优关卡，客户端约 8 ms/帧分片提示求解，并独立撰写 13 篇策划/数值/关卡/程序文档。",
        "确定性核、事件溯源与弱端性能门禁：剥离 32 个零引擎依赖纯逻辑核与纯 TS 状态库，20Hz 固定步长与整数哈希随机驱动 60fps 插值回放；战中施放天机印采用不可变初始态与事件溯源重算续播，5 种阵盘 3,911 次差分测试零偏差；420 粒子池 / 65 敌傀池 / 160 追踪槽 / 视口裁剪 / 38 FPS 自动降级，满载 65 敌与 7 满级武器连续 600 帧仅 218.1 ms（红线 300 ms）。",
        "离线多模态资产工业化管线：全脚本化集成 Gemini Lyria 原创国风配乐（1.8 秒等功率交叉淡化无缝循环）、Nano Banana 与 Seedream 5.0 Pro 去黑转透明特效及九宫格切图、本地 Kokoro-82M 与 Sherpa-ONNX 合成 28 角色 99 条中文配音，校验霞鹜文楷子集字库 cmap 100% 汉字覆盖。",
        "跨架构互通与无头构建门禁：原生 Canvas v4.0 与 Cocos v5.0.0（51,607 行代码）存档通过 SHA-256 同步管线双向无损互通；7 个业务分包按需并发去重加载配内存告警回收，无头构建主包 3.8 MiB / 总包 28 MiB 红线门禁（实测 1.7 MB / 14.6 MB），沉淀 267 项自动化单测（原生 209 + Cocos 58）、1,536 行 6 视口 Playwright E2E、TS 严格校验、ES2015 扫描及微信剪贴板/胶囊安全区/陀螺仪防抖（600ms 驻留 + 1,200ms 冷却）适配。"
      ]
    }
  ],

  /* Compact engineering bar below flagship projects */
  compactProject: {
    id: "springboot-travel",
    domId: "proj-springboot",
    title: "基于 Spring Boot 的旅游推荐系统设计与实现",
    subtitle: "独立开发（后端架构与推荐策略）",
    period: "2024.03 至 2024.07",
    summary: "Java / Spring Boot / MySQL 构建三级角色鉴权与服务端数据隔离，融合协同过滤、内容匹配与热门动态榜单解决冷启动，推荐点击率提升 35%。",
    tags: ["Java", "Spring Boot", "MySQL", "RBAC", "协同过滤"],
    chartType: "springboot-arch",
    keyMetrics: [
      { value: "3 级", label: "角色鉴权隔离" },
      { value: "3 策略", label: "冷启动动态融合" },
      { value: "+35%", label: "推荐点击率提升" }
    ],
    details: [
      "权限与安全：设计游客、普通用户和管理员三级角色体系，在服务端统一完成接口鉴权与数据隔离，避免越权访问。",
      "业务与数据沉淀：开发景点收藏分组、批量管理和热度统计等模块，把用户浏览与收藏行为沉淀为推荐输入。",
      "推荐策略：针对新用户和新景点的冷启动问题，结合协同过滤、内容匹配与热门榜单三种策略实现多维度动态榜单，推荐点击率提升 35%。"
    ]
  },

  internships: [
    {
      id: "exp-amlogic",
      org: "晶晨半导体（amlogic）",
      role: "软件开发 / 测试开发实习生（SW / FAE SW）",
      period: "2026.06 至 2026.09",
      caseId: "amlogic-cts",
      tags: ["C++", "Python", "Shell", "VISA/SCPI", "Android/Linux"],
      metrics: ["耗时 20 → 3 分钟", "重复偏差 < 8%", "闭环 27 个显示缺陷"],
      details: [
        "自动化框架：独立开发 DisplayHDR-CTS 面板响应时间自动化测试程序，通过 VISA/SCPI 协议用 C++ 和 Python 程控示波器，将设备连接、Profile 与电压校准、垂直档位、触发和时基配置做成一键流程。",
        "波形降噪与判定：设计多次采集、波形对齐再取平均的降噪算法，自动计算 GtG 响应时间、尾部稳定性、过冲和 CSF 指标并输出达标判定，单块面板测试耗时从约 20 分钟压缩至约 3 分钟，重复测试偏差控制在 8% 以内。",
        "底层排障与闭环：参与海外 TV 项目 LCD、Pixel、HDR 显示模块功能测试与调试，沿 Android/Linux 框架层追查到驱动层定位根因并回归确认，累计闭环 27 个显示缺陷。",
        "OSD 与效能工具：完成显示器 OSD 菜单功能测试，并独立编写 Python/Shell 日志自动分析与代码提交统计脚本，自动筛选并归类异常日志，减少重复性人工工作。"
      ]
    },
    {
      id: "exp-neolix",
      org: "新石器慧通（北京）科技有限公司",
      role: "自动驾驶部门 点云工程师",
      period: "2025.06 至 2025.08",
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
      label: "小模型后训练与门控",
      cards: [
        {
          chartType: "small-lm-err",
          title: "180 题盲标集错误率对比",
          sub: "Qwen3-4B 微调基线 vs 置信度门控与自然改写（越低越好）",
          defaultInsight: "自然改写去模板反弹后无门控错误率压至 0.0023（误执行归零），240 题通用集零样本从 0.0553 降至 0.0119；离群基线 P(True) = 0.4724 已在右上角单独披露。"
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
      label: "软硬件与游戏门禁",
      cards: [
        {
          chartType: "oscilloscope",
          title: "示波器程控自动化提效",
          sub: "晶晨半导体 DisplayHDR-CTS：人工调机 vs 程控采集",
          defaultInsight: "VISA/SCPI 程控改造：C++/Python 一键校准并多次采集对齐取平均降噪，耗时压至约 3 分钟（-85%），重复偏差 < 8%。"
        },
        {
          chartType: "moyi-budget",
          title: "《墨韵天机》性能与包体红线门禁",
          sub: "实测占比 vs 100% 门禁红线（越低余量越充足）",
          defaultInsight: "65 敌 + 7 满级武器连续 600 帧仅 218.1 ms（红线 300 ms，占 72.7%）；微信开发版 v5.0.0 主包 1.7 / 3.8 MiB，总包 14.6 / 28 MiB。"
        }
      ]
    }
  ],

  vizStrip: [
    { value: "38,880", unit: "请求", label: "三城 12 并发路由压测零偏差", tone: "accent", caseId: "transit-cpp" },
    { value: "3,911", unit: "次", label: "《墨韵天机》5 阵盘事件溯源差分零偏差", tone: "teal", caseId: "moyi-game" },
    { value: "478", unit: "项", label: "全仓自动化单测（211 pytest + 267 小游戏）", tone: "amber", caseId: "small-lm-gating" },
    { value: "223 / 27", unit: "张/缺陷", label: "无人车点云交付与海外 TV 框驱层闭环", tone: "muted", caseId: "amlogic-cts" }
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
    }
  ],

  cases: {
    "amlogic-cts": {
      id: "amlogic-cts",
      title: "晶晨半导体（amlogic）：DisplayHDR-CTS 程控自动化与显示排障",
      subtitle: "软件开发 / 测试开发实习生（SW / FAE SW）",
      period: "2026.06 至 2026.09",
      tags: ["C++", "Python", "Shell", "VISA/SCPI", "Android/Linux 显示框架"],
      chartType: "amlogic-flow",
      keyMetrics: [
        { value: "20→3 分钟", label: "单块面板测试耗时" },
        { value: "< 8%", label: "重复测试偏差" },
        { value: "27 个", label: "显示缺陷闭环" }
      ],
      details: [
        "自动化链路：用 C++ 和 Python 基于 VISA/SCPI 协议程控示波器，将设备连接、Profile 与电压校准、垂直档位、触发和时基配置做成一键流程。",
        "信号处理与判定：设计多次采集、波形对齐再取平均的降噪算法，自动计算 GtG、尾部稳定性、过冲和 CSF 指标并输出判定，耗时由约 20 分钟降至约 3 分钟，重复偏差在 8% 以内。",
        "底层根因定位：沿 Android/Linux 显示框架层追查到驱动层定位根因并回归确认，累计闭环 27 个海外 TV 显示缺陷；配套 Python/Shell 日志分析与提交统计脚本，自动筛选并归类异常日志。"
      ]
    },
    neolix: {
      id: "neolix",
      title: "新石器慧通（北京）科技有限公司：点云地图质检与标准制定",
      subtitle: "自动驾驶部门 点云工程师",
      period: "2025.06 至 2025.08",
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
      group: "大模型后训练与评测",
      level: "核心方向",
      detail: "熟悉 LoRA 微调、Filtered GRPO、方差门控与决定性字段置信度门控，掌握 TRL / PEFT / PyTorch、自然改写数据工程、执行契约校验与跨模型盲标评测（DeepSeek / Qwen / GLM / Kimi / Doubao）。",
      evidence: [
        { label: "小模型后训练与门控", caseId: "small-lm-gating" },
        { label: "执行契约 8 模型评测", caseId: "transit-cpp" }
      ]
    },
    {
      group: "开发语言与算法",
      level: "核心主力",
      detail: "常用 C/C++ 与 Python，熟悉 TypeScript、Java、SQL 与 Shell；LeetCode 189 题、AcWing 200 题（389 题），获 CCPC 广西省赛银牌、蓝桥杯省一、数学建模省一。",
      evidence: [
        { label: "C++ McRAPTOR 优化", caseId: "transit-cpp" },
        { label: "晶晨 C++ 程控", caseId: "amlogic-cts" }
      ]
    },
    {
      group: "后端与高性能路由",
      level: "项目实战",
      detail: "具备 C++ 常驻服务优化、可采纳完成界剪枝、前沿复用与多进程 12 并发压测经验；熟悉 Spring Boot、RBAC 三级隔离、MySQL 联合索引慢查询调优、ETL 与 ECharts。",
      evidence: [
        { label: "三城并发压测", caseId: "transit-cpp" },
        { label: "Spring Boot 推荐", caseId: "springboot-travel" },
        { label: "软通动力调优", caseId: "isoftstone" }
      ]
    },
    {
      group: "测试开发与质量门禁",
      level: "工程闭环",
      detail: "掌握等价类 / 边界值 / 场景法、差分测试与故障注入，熟练 pytest、Playwright E2E、Ruff & Mypy 与 SHA-256 防泄漏守卫；具备 VISA/SCPI 示波器程控、DisplayHDR 指标判定、Android/Linux 显示框驱排障与点云质检规范制定经验。",
      evidence: [
        { label: "DisplayHDR-CTS", caseId: "amlogic-cts" },
        { label: "新石器点云质检", caseId: "neolix" },
        { label: "211 pytest 门禁", caseId: "small-lm-gating" }
      ]
    },
    {
      group: "游戏研发与多模态管线",
      level: "拓展方向",
      detail: "精通 Cocos Creator 3.8.8 与 TypeScript 工程化，具备 32 零引擎确定性逻辑核、事件溯源重算、对象池与弱端 600 帧性能门禁、排列枚举求解器、离线多模态资产管线（Lyria / Seedream / Kokoro-82M / Sherpa-ONNX）及微信分包构建门禁经验。",
      evidence: [{ label: "《墨韵天机》v5.0.0", caseId: "moyi-game" }]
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
