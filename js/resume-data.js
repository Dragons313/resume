window.RESUME_DATA = {
  profile: {
    name: "于滔",
    tagline: "28 届计算机科学与技术硕士在读",
    summary: "习惯先把问题测清楚再做工程改造：在大模型评测、软硬件程控自动化、后端性能调优与自走棋双端原型中，用可复现的数据与验证工具把系统稳住。",
    meta: [
      { label: "学历", value: "桂林理工大学 硕士在读（2025 至 2028）" },
      { label: "籍贯", value: "长沙" },
      { label: "到岗", value: "可实习 6 个月，每周 5 天，一周内到岗" }
    ],
    email: "neutronship@qq.com",
    giteeUrl: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
    giteeLabel: "gitee.com/wanyi-ship/turn-based-strategy-mini-games",
    githubUrl: "https://github.com/Dragons313/resume",
    githubLabel: "github.com/Dragons313/resume",
    heroMetrics: [
      { value: "75,240", unit: "局面", label: "双端战斗日志逐事件零偏差" },
      { value: "2,992", unit: "项", label: "LLM 路径规划自动化与快照测试" },
      { value: "20→3", unit: "分钟", label: "示波器程控单块面板耗时" },
      { value: "389", unit: "题", label: "LeetCode 189 + AcWing 200" }
    ]
  },

  intentOrder: ["ai", "backend", "qa", "game"],

  intents: {
    ai: {
      key: "ai",
      label: "AI 应用开发",
      tone: "accent",
      targetTitle: "AI 应用开发实习生",
      matchSummary: "做大模型应用先建双层评测再改方案：面对口语化出行偏好直接生成执行率仅 15% 至 36% 的问题，改为规则优先解析、硬约束校验与快照回归兜底，并用 PyTorch 复现过 Transformer。",
      highlights: [
        { value: "90 / 336", unit: "条", label: "双层标注评测集横向对比三模型" },
        { value: "15%–36%", unit: "", label: "直接生成执行层准确率定位痛点" },
        { value: "2,992", unit: "项", label: "自动化回归与快照漂移检查" },
        { value: "6,446", unit: "站点", label: "421,960 条连接路网 36 组实验" }
      ],
      skillFocus: "Python、PyTorch、Qwen / GLM / DeepSeek 对比评测、规则兜底与约束校验、大规模路网性能实验。",
      recommendedIds: [
        { id: "proj-llm-transit", caseId: "llm-transit", label: "LLM + 响应式公交个性化路径规划系统", tag: "核心项目" },
        { id: "proj-chancan", caseId: "chancan", label: "《铲铲残局》求解器与跨端原型", tag: "确定性验证" },
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体（amlogic）软件开发实习", tag: "工程落地" }
      ]
    },
    backend: {
      key: "backend",
      label: "后端与 C++",
      tone: "teal",
      targetTitle: "后端开发 / C++ 实习生",
      matchSummary: "以 C/C++ 和 Python 为主力，熟悉 Java、Spring Boot、MySQL 联合索引调优、三级角色权限隔离与 Android/Linux 框架到驱动层排查，重视代码可验证性与差分校验。",
      highlights: [
        { value: "27", unit: "个", label: "Android/Linux 框驱层缺陷闭环" },
        { value: "分钟→秒", unit: "级", label: "MySQL 联合索引优化核心报表" },
        { value: "+35%", unit: "", label: "Spring Boot 多策略推荐点击率提升" },
        { value: "389", unit: "题", label: "CCPC 省银 / 蓝桥杯省一 / 数模省一" }
      ],
      skillFocus: "C/C++、Python、Java / Spring Boot、MySQL 联合索引与 ETL、VISA/SCPI 协议通信、Linux 排障。",
      recommendedIds: [
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 DisplayHDR-CTS 程控开发", tag: "C++ / 底层" },
        { id: "proj-springboot", caseId: "springboot-travel", label: "基于 Spring Boot 的旅游推荐系统", tag: "后端架构" },
        { id: "exp-isoftstone", caseId: "isoftstone", label: "软通动力数仓 ETL 与索引调优", tag: "SQL 调优" }
      ]
    },
    qa: {
      key: "qa",
      label: "测试开发",
      tone: "amber",
      targetTitle: "测试开发实习生",
      matchSummary: "习惯通过写工具和脚本消灭重复测试：打通示波器 VISA/SCPI 程控自动化链路，并在大模型、自动驾驶点云地图与双端状态机中落地差分测试、快照回归和质检标准闭环。",
      highlights: [
        { value: "8%", unit: "以内", label: "示波器自动化重复测试偏差" },
        { value: "75,240", unit: "局面", label: "Python/JS 双端差分零偏差校验" },
        { value: "223", unit: "张", label: "无人车点云地图质检交付闭环" },
        { value: "27", unit: "项", label: "海外 TV 显示模块根因回归闭环" }
      ],
      skillFocus: "VISA/SCPI 程控测试链路、差分测试、快照回归、硬约束校验器、缺陷定位与质量标准制定。",
      recommendedIds: [
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 显示自动化测试工具", tag: "测开核心" },
        { id: "exp-neolix", caseId: "neolix", label: "新石器慧通 点云地图质检与标准制定", tag: "质量闭环" },
        { id: "proj-chancan", caseId: "chancan", label: "《铲铲残局》双端一致性与 27 项回归", tag: "差分测试" }
      ]
    },
    game: {
      key: "game",
      label: "游戏策划与原型",
      tone: "accent",
      targetTitle: "游戏策划 / 客户端原型实习生",
      matchSummary: "兼具多年多品类深度玩家视角与独立双端原型能力：参与腾讯游戏客户端与光子高校共创训练营（游戏策划方向），独立完成自走棋残局玩法、数值求解器核验与三轮远程试玩迭代。",
      highlights: [
        { value: "9,240", unit: "种", label: "单题部署约 1 秒穷举核验难度" },
        { value: "895", unit: "KB", label: "微信横屏体验版 0.9.1 三轮迭代" },
        { value: "900+", unit: "小时", label: "泰拉瑞亚全 Boss / 建筑 / 电路 / 灾厄" },
        { value: "800+", unit: "小时", label: "饥荒单人 / 联机长期档全季节通关" }
      ],
      skillFocus: "玩法规则拆解、策划案与数值附录撰写、Python 求解器验证、JS/Canvas 与微信小游戏快速原型。",
      recommendedIds: [
        { id: "proj-chancan", caseId: "chancan", label: "《铲铲残局》策划与双端 DEMO", tag: "代表作品" },
        { id: "gaming", caseId: "", label: "深度游戏履历与偏好拆解", tag: "玩家视角" },
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 C++/Python 工具与调试", tag: "工程基础" }
      ]
    }
  },

  projects: [
    {
      id: "chancan",
      domId: "proj-chancan",
      featured: true,
      title: "《铲铲残局》自走棋求解器与双端原型",
      subtitle: "光子高校共创训练营 独立完成",
      period: "2026.10 至 2026.11",
      tags: ["Python", "JavaScript", "Canvas", "微信小游戏", "玩法设计"],
      coverImage: "assets/chancan-board.jpg",
      coverAlt: "《铲铲残局》5×6 战术布阵棋盘实机界面截图",
      screenshots: [
        { src: "assets/chancan-board.jpg", caption: "对局布阵界面：5×6 战术棋盘、敌情预告、原地射程与单位档案" },
        { src: "assets/chancan-battle.jpg", caption: "自动战斗回放：事件步进日志、倍速回放与实时生命/护盾结算" }
      ],
      link: {
        url: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
        label: "Gitee 开源仓库"
      },
      summary: "将自走棋“布阵、自动战斗”改造成连续三关残局，用 Python 求解器穷举核验难度与解法数，并通过 75,240 个局面差分校验确保 Python 与 JS/微信双端战斗日志零偏差。",
      keyMetrics: [
        { value: "9,240", label: "单题约 1 秒枚举" },
        { value: "75,240", label: "双端零偏差局面" },
        { value: "895 KB", label: "体验版 0.9.1 包体" }
      ],
      chartType: "chancan-pipeline",
      details: [
        "玩法设计：连续三关残局（5×6 棋盘、确定性自动战斗、六回合内清场），单关约 2 至 3 分钟可分次完成；每关前从支援池二选一且跨关保留、每关限用一项，形成取舍与重玩价值。",
        "系统与数值：独立撰写主策划案、数值与关卡附录和程序设计文档；设计同题挑战与“朋友出题”承担社交裂变，用英雄介绍和战术理解为正作导流，不做数值养成。",
        "验证与原型：用 Python 编写确定性求解器（单题最多 9,240 种部署约 1 秒枚举完毕）定量控制难度；编写双端差分测试脚本在 75,240 个局面上逐事件比对 Python 与 JS 战斗日志，结果完全一致。",
        "回归与迭代：建立网页端 9 组与微信端 18 项回归检查（覆盖两种画布尺寸）；体验版 0.9.1 上线后按远程试玩反馈完成三轮修改（首局分步引导、主界面减字、加入原地射程与音效、胜利目标常驻屏幕）。"
      ]
    },
    {
      id: "llm-transit",
      domId: "proj-llm-transit",
      featured: false,
      title: "LLM + 响应式公交个性化路径规划系统",
      subtitle: "硕士研究课题 核心开发",
      period: "2025.09 至今",
      tags: ["Python", "PyTorch", "Qwen / GLM / DeepSeek", "GTFS", "TOPSIS"],
      chartType: "llm-eval",
      coverType: "transit-arch",
      summary: "把口语化出行偏好转成路网权重并生成可执行公交方案。拆分语义识别与执行正确性双层评测后，将不稳定的直接生成改造为规则优先解析与硬约束校验兜底。",
      keyMetrics: [
        { value: "15%–36%", label: "三模型直接执行率" },
        { value: "2,992", label: "自动化与快照测试" },
        { value: "6,446", label: "完整公交路网站点" }
      ],
      details: [
        "需求映射：将乘客口语化出行偏好（如“不想爬坡”“少换乘”）转成路网权重，结合 GTFS 真实公交数据与 TOPSIS 多目标排序生成可执行路径方案。",
        "双层评测定位问题：早期直接让模型输出结果时，常见语义看似理解但真实路网走不通的问题。构建 90 条与 336 条两套标注用例横向对比 Qwen、GLM、DeepSeek，测出执行层准确率仅 15% 至 36%。",
        "约束兜底改造：据此改为规则优先解析配合硬约束校验器兜底，避免不合法推荐流入最终路径。",
        "回归与规模实验：搭建 2,992 项自动化测试（含 144 个子测试）和快照漂移检查；在 6,446 个站点、421,960 条连接的完整公交路网上运行 36 组配置实验，完整留存超时与失败样本用于定位推理和检索瓶颈。"
      ]
    },
    {
      id: "springboot-travel",
      domId: "proj-springboot",
      featured: false,
      title: "基于 Spring Boot 的旅游推荐系统",
      subtitle: "独立完成后端架构与推荐策略",
      period: "2024.03 至 2024.07",
      tags: ["Java", "Spring Boot", "MySQL", "RBAC", "协同过滤"],
      chartType: "springboot-arch",
      coverType: "springboot-arch",
      summary: "独立完成三级角色权限体系与服务端数据隔离，结合协同过滤、内容匹配与热门榜单三种策略缓解冷启动问题，推荐点击率提升 35%。",
      keyMetrics: [
        { value: "3 级", label: "角色鉴权与数据隔离" },
        { value: "3 策略", label: "冷启动动态融合榜单" },
        { value: "+35%", label: "推荐点击率提升" }
      ],
      details: [
        "权限与安全：设计游客、普通用户和管理员三级角色体系，在服务端统一完成接口鉴权与数据隔离，杜绝越权访问。",
        "业务与行为沉淀：开发景点收藏分组、批量管理和热度统计等核心模块，将用户浏览与收藏行为沉淀为推荐输入。",
        "推荐策略：针对新用户与新景点的冷启动问题，结合协同过滤、内容匹配与热门榜单三种策略实现多维度动态榜单，推荐点击率提升 35%。"
      ]
    }
  ],

  timeline: [
    {
      id: "exp-amlogic",
      type: "internship",
      period: "2026.06 至 2026.09",
      org: "晶晨半导体（amlogic）",
      role: "软件开发 / 测试开发实习生（SW / FAE SW）",
      caseId: "amlogic-cts",
      tags: ["C++", "Python", "Shell", "VISA/SCPI", "Android/Linux"],
      summary: "独立开发 DisplayHDR-CTS 面板响应时间自动化测试程序，程控示波器完成一键采集与降噪判定；沿框架层到驱动层排查修复 27 个海外 TV 显示缺陷。",
      highlights: ["单块面板测试耗时 20 分钟 → 3 分钟", "重复测试偏差控制在 8% 以内", "闭环 27 个显示缺陷"]
    },
    {
      id: "edu-master",
      type: "education",
      period: "2025 至 2028",
      org: "桂林理工大学",
      role: "计算机科学与技术 硕士在读",
      tags: ["LLM 出行规划", "CCPC 省银", "蓝桥杯省一", "PyTorch"],
      summary: "研究方向为 LLM 出行需求解析与公交推荐；用 PyTorch 复现 Transformer 结构，参加腾讯游戏客户端训练营与光子高校共创训练营（游戏策划方向）。",
      highlights: ["CCPC 广西省赛银牌", "蓝桥杯省一等奖", "LeetCode 189 + AcWing 200"]
    },
    {
      id: "exp-neolix",
      type: "internship",
      period: "2025.06 至 2025.08",
      org: "新石器慧通（北京）科技有限公司",
      role: "自动驾驶部门 点云工程师",
      caseId: "neolix",
      tags: ["点云质检", "规范制定", "缺陷闭环"],
      summary: "负责无人车点云地图在隧道、桥梁、旷野等高风险场景的建图与质检排查，制定点云地图交付质检标准与问题分类规范，累计完成 223 张点云地图交付闭环。",
      highlights: ["制定交付质检标准与分类表", "累计交付 223 张点云地图"]
    },
    {
      id: "exp-isoftstone",
      type: "internship",
      period: "2023.07 至 2023.09",
      org: "软通动力信息技术（集团）股份有限公司",
      role: "数据分析实习生",
      caseId: "isoftstone",
      tags: ["SQL", "MySQL 联合索引", "ETL", "ECharts"],
      summary: "参与旅游行业多源业务数据数仓清洗与一致性核对，通过补建联合索引与重写慢查询条件，将关键报表耗时从分钟级压至秒级，并独立开发 ECharts 动态数据大屏。",
      highlights: ["核心报表耗时 分钟级 → 秒级", "独立开发 ECharts 动态大屏"]
    },
    {
      id: "edu-bachelor",
      type: "education",
      period: "2020 至 2024",
      org: "西安建筑科技大学",
      role: "计算机科学与技术 本科",
      tags: ["GPA 3.7/5.0", "排名 15/135", "数模省一", "计算机科协主席"],
      summary: "连续两年校级三等奖学金，数学建模省级一等奖；担任院级计算机科协主席（2020.09 至 2023.05）组织算法竞赛培训与文档编写，以及记者团部员（2020.09 至 2022.06）。",
      highlights: ["GPA 3.7/5.0，专业排名 15/135", "主修数据结构/OS/网络/数据库/计组"]
    }
  ],

  cases: {
    "amlogic-cts": {
      id: "amlogic-cts",
      title: "晶晨半导体（amlogic）：DisplayHDR-CTS 程控自动化与显示排障",
      subtitle: "软件开发 / 测试开发实习生（SW）",
      period: "2026.06 至 2026.09",
      tags: ["C++", "Python", "Shell", "VISA/SCPI", "Android/Linux 显示框架"],
      chartType: "amlogic-flow",
      keyMetrics: [
        { value: "20→3 分钟", label: "单块面板测试耗时" },
        { value: "< 8%", label: "重复测试偏差" },
        { value: "27 个", label: "显示缺陷闭环" }
      ],
      details: [
        "自动化链路：针对人工调示波器、逐次读波形耗时且一致性差的问题，用 C++ 和 Python 基于 VISA/SCPI 协议程控示波器，将设备连接、Profile 与电压校准、垂直档位、触发和时基配置做成一键流程。",
        "信号处理与判定：设计多次采集、波形对齐再取平均的降噪算法，自动计算 GtG 响应时间、尾部稳定性、过冲和 CSF 指标并输出达标判定，耗时从约 20 分钟压缩至约 3 分钟，重复偏差控制在 8% 以内。",
        "底层根因定位：参与海外 TV 项目 LCD、Pixel、HDR 显示模块功能测试与调试，沿 Android/Linux 显示框架层追查到驱动层定位根因并回归确认，累计闭环 27 个显示缺陷。",
        "效能工具与 OSD：完成显示器 OSD 菜单功能测试，并用 Python 和 Shell 编写日志自动筛选归类与代码提交统计脚本，减少重复性人工统计。"
      ]
    },
    neolix: {
      id: "neolix",
      title: "新石器慧通（北京）科技有限公司：无人车点云地图质检与标准制定",
      subtitle: "自动驾驶部门 点云工程师",
      period: "2025.06 至 2025.08",
      tags: ["点云建图", "数据质检", "分类规范", "缺陷闭环"],
      keyMetrics: [
        { value: "223 张", label: "点云地图质检交付" },
        { value: "3 类高风险", label: "隧道 / 桥梁 / 旷野" },
        { value: "统一规范", label: "判错与验收尺度" }
      ],
      details: [
        "高风险场景排查：重点核查隧道、桥梁、旷野等容易发生定位异常的路段，逐一排查点云分层、重影、缺失等缺陷并判断问题归属建图环节还是定位环节。",
        "质检标准建设：针对早期交付验收口径不统一、同类问题反复返工的痛点，梳理制定点云地图交付质检标准与问题分类规范，统一团队判错与验收尺度。",
        "全链路闭环：全程跟进缺陷从提单反馈、研发修复到重新复检的闭环过程，累计完成 223 张点云地图质检交付。"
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
        "数仓 ETL 清洗：围绕旅游行业收入、客流量和景区信息等多源业务表编写 SQL 脚本，完成数据抽取、清洗、格式规整与一致性核对。",
        "索引与查询调优：针对核心报表查询慢的痛点逐条分析执行逻辑，通过补建合适的联合索引和调整查询条件，将关键报表耗时从分钟级压至秒级。",
        "业务可视化：基于 ECharts 独立开发旅游行业动态数据大屏，将零散业务表转化为收入趋势、热门景区分布与高性价比产品视图支撑决策。"
      ]
    }
  },

  skills: [
    {
      group: "编程语言与算法",
      level: "核心主力",
      detail: "常用 C/C++ 与 Python，熟悉 Java、JavaScript、SQL 与 Shell；LeetCode 189 题、AcWing 200 题，CCPC 广西省赛银牌、蓝桥杯省一、数学建模省一。",
      evidence: [{ label: "晶晨 C++ 程控", caseId: "amlogic-cts" }, { label: "《铲铲残局》求解器", caseId: "chancan" }]
    },
    {
      group: "大模型与评测工程",
      level: "研究方向",
      detail: "熟悉 LLM 需求解析、提示词调优、多模型对比评测（Qwen / GLM / DeepSeek）与规则/硬约束兜底，用 PyTorch 复现过 Transformer 结构。",
      evidence: [{ label: "LLM 公交路径规划", caseId: "llm-transit" }]
    },
    {
      group: "后端与数据库",
      level: "项目实战",
      detail: "熟悉 Spring Boot、RBAC 三级权限与服务端数据隔离、MySQL 联合索引慢查询调优、ETL 数据清洗与 ECharts 动态大屏。",
      evidence: [{ label: "Spring Boot 推荐", caseId: "springboot-travel" }, { label: "软通动力调优", caseId: "isoftstone" }]
    },
    {
      group: "系统底层与测试开发",
      level: "工程闭环",
      detail: "熟悉 Linux 命令、Git 与 Docker 基础；具备 VISA/SCPI 示波器程控、Android/Linux 显示框架到驱动层排障、差分测试、快照回归与点云质检规范经验。",
      evidence: [{ label: "DisplayHDR-CTS", caseId: "amlogic-cts" }, { label: "新石器质检", caseId: "neolix" }]
    },
    {
      group: "游戏玩法与原型验证",
      level: "独立作品",
      detail: "能系统分析游戏机制、关卡动线与敌人 AI，撰写主策划案、数值与关卡附录；具备 Python 求解器、JS/Canvas 与微信小游戏独立原型及三轮试玩迭代经验。",
      evidence: [{ label: "《铲铲残局》", caseId: "chancan" }]
    }
  ],

  gaming: {
    durationBars: [
      { game: "泰拉瑞亚", hours: 900, display: "900+ 小时", note: "全 Boss 通关，建筑与电路玩法均深入体验，灾厄模组深度通关" },
      { game: "饥荒", hours: 800, display: "800+ 小时", note: "单人与联机均可，长期档建家，全季节 Boss 通关" }
    ],
    badges: [
      { game: "王者荣耀", stat: "6 年经验", detail: "巅峰赛最高 1800+，多赛季王者" },
      { game: "荒野乱斗", stat: "总杯数 2w+", detail: "中期入坑，多个绿牌英雄" },
      { game: "光·遇", stat: "开服玩家", detail: "翅膀全收集，全图毕业，常驻雨林" },
      { game: "球球大作战", stat: "多年经验", detail: "生存模式常进前 10，合作配合默契" },
      { game: "植物大战僵尸融合版", stat: "深度体验", detail: "全植物解锁，自制关卡选手" }
    ],
    others: "元气骑士、金铲铲之战、原神、奥日、部落冲突、洛克王国、梦幻西游、愤怒的小鸟、贪吃蛇大作战、第五人格、保卫萝卜、月圆之夜、神庙逃亡、开心消消乐、奇迹暖暖等。",
    preference: "偏好 MOBA、FPS、沙盒生存与轻竞技类型，热衷策略性高、操作与思维并重的玩法；善于从玩家视角拆解关卡结构、敌人 AI、地图动线与资源分布，对竞技平衡性与内容可重玩性较为敏感。"
  }
};
