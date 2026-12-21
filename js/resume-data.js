window.RESUME_DATA = {
  profile: {
    name: "于滔",
    tagline: "28 届计算机科学与技术硕士在读",
    summary: "以 C++ 和 Python 为主力，习惯先把问题测清楚再做工程改造：在大模型评测、示波器程控自动化、后端性能调优与双端状态机验证中，用可复现的数据、自动化回归与差分校验稳住系统。",
    email: "neutronship@qq.com",
    giteeUrl: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
    giteeLabel: "gitee.com/wanyi-ship/turn-based-strategy-mini-games",
    githubUrl: "https://github.com/Dragons313/resume",
    githubLabel: "github.com/Dragons313/resume"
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
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体（amlogic）软件开发实习", tag: "工程落地" },
        { id: "proj-chancan", caseId: "chancan", label: "《铲铲残局》求解器与跨端原型", tag: "确定性验证" }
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
      skillFocus: "软件测试流程（等价类 / 边界值 / 场景法）、VISA/SCPI 程控自动化、显示性能（GtG / 过冲 / 尾部稳定性）与功能测试（LCD / Pixel / HDR）、差分测试、快照回归与点云质检规范。",
      recommendedIds: [
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 显示自动化测试工具", tag: "测开核心" },
        { id: "exp-neolix", caseId: "neolix", label: "新石器慧通 点云地图质检与标准制定", tag: "质量闭环" },
        { id: "proj-llm-transit", caseId: "llm-transit", label: "LLM 双层评测与 2,992 项回归测试", tag: "评测体系" }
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
        { id: "gaming", caseId: "", label: "展开底部游戏履历与机制拆解", tag: "玩家视角" },
        { id: "exp-amlogic", caseId: "amlogic-cts", label: "晶晨半导体 C++/Python 工具与调试", tag: "工程基础" }
      ]
    }
  },

  /* Technical priority order: LLM research -> Spring Boot backend -> Auto-chess solver & cross-platform prototype */
  projects: [
    {
      id: "llm-transit",
      domId: "proj-llm-transit",
      title: "LLM + 响应式公交个性化路径规划系统",
      subtitle: "硕士研究课题 核心开发",
      period: "2025.09 至今",
      tags: ["Python", "PyTorch", "Qwen / GLM / DeepSeek", "GTFS", "TOPSIS"],
      chartType: "llm-eval",
      coverType: "transit-arch",
      previewCaption: "系统链路图（点击按钮查看双层评测数据）",
      keyMetrics: [
        { value: "15%–36%", label: "直接生成执行率" },
        { value: "2,992", label: "自动化回归测试" },
        { value: "6,446", label: "公交路网站点" }
      ],
      details: [
        "需求映射：将乘客口语化出行偏好（如“不想爬坡”“少换乘”）转成路网权重，结合 GTFS 真实公交数据与 TOPSIS 多目标排序生成可执行路径方案。",
        "双层评测定位问题：针对模型语义看似理解但真实路网走不通的痛点，构建 90 条与 336 条两套标注用例横向对比 Qwen、GLM、DeepSeek，测出执行层准确率仅 15% 至 36%。",
        "约束兜底改造：据此改为规则优先解析配合硬约束校验器兜底，防止不合法推荐流入最终路径结果。",
        "回归与规模实验：搭建 2,992 项自动化测试（含 144 个子测试）和快照漂移检查；在 6,446 个站点、421,960 条连接的完整公交路网上运行 36 组配置实验，留存超时与失败样本用于定位推理和检索瓶颈。"
      ]
    },
    {
      id: "springboot-travel",
      domId: "proj-springboot",
      title: "基于 Spring Boot 的旅游推荐系统设计与实现",
      subtitle: "独立开发（后端架构与推荐策略）",
      period: "2024.03 至 2024.07",
      tags: ["Java", "Spring Boot", "MySQL", "RBAC", "协同过滤"],
      chartType: "springboot-arch",
      coverType: "springboot-arch",
      previewCaption: "鉴权与三策略推荐架构图",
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
    {
      id: "chancan",
      domId: "proj-chancan",
      title: "《铲铲残局》自走棋求解器与双端原型系统",
      subtitle: "光子高校共创训练营 独立完成",
      period: "2026.10 至 2026.11",
      tags: ["Python", "JavaScript", "Canvas", "微信小游戏", "差分测试"],
      coverImage: "assets/chancan-board.jpg",
      coverAlt: "《铲铲残局》5×6 战术布阵棋盘实机缩略图",
      previewCaption: "双端原型实机图（弹窗内可切换战斗回放）",
      screenshots: [
        { src: "assets/chancan-board.jpg", caption: "对局布阵界面：5×6 战术棋盘、敌情预告、原地射程与单位档案" },
        { src: "assets/chancan-battle.jpg", caption: "自动战斗回放：事件步进日志、倍速回放与实时生命/护盾结算" }
      ],
      link: {
        url: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
        label: "Gitee 开源仓库"
      },
      keyMetrics: [
        { value: "9,240", label: "单题约 1 秒枚举" },
        { value: "75,240", label: "双端零偏差局面" },
        { value: "895 KB", label: "体验版 0.9.1 包体" }
      ],
      chartType: "chancan-pipeline",
      details: [
        "确定性求解器：用 Python 编写残局状态求解器，约 1 秒内枚举单题全部 9,240 种布阵，用于定量核对关卡难度与可行解法数量。",
        "双端一致性验证：针对 Python 求解器与 JS/微信端两份战斗规则实现，编写差分测试脚本在 75,240 个局面上逐事件比对战斗日志，确认结果零偏差。",
        "工程交付与回归：建立网页端 9 组与微信端 18 项回归检查（覆盖两种画布尺寸）；体验版 0.9.1（约 895KB）上传后依据试玩反馈完成三轮迭代（首局分步引导、主界面减字、原地射程与音效、胜利目标常驻屏幕）。",
        "玩法与文档：将自走棋改造为连续三关残局（单关约 2–3 分钟可分次完成，跨关保留支援、每关限用一项）；设计同题挑战与“朋友出题”社交裂变，不做数值养成，独立完成主策划案、数值与关卡附录及程序设计文档。"
      ]
    }
  ],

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

  education: [
    {
      school: "桂林理工大学",
      degree: "计算机科学与技术 硕士在读",
      period: "2025 至 2028",
      details: [
        "研究方向：LLM 出行需求解析与公交推荐，涉及规则解析、约束校验、多目标排序与模型评测。",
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
      detail: "统筹院级计算机科协日常事务，负责算法竞赛与编程马拉松赛前培训，带队编写技术文档与竞赛指南。"
    },
    {
      org: "记者团",
      role: "部员",
      period: "2020.09 至 2022.06",
      detail: "负责 PS、PR、海报制作与学校邮件管理等新媒体相关工作。"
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
      detail: "熟悉 Linux 常用命令、日志排查与 Git / Docker 基础；掌握软件测试流程（等价类、边界值、场景法），具备 VISA/SCPI 示波器程控、显示性能（GtG / 过冲 / 尾部稳定性）与 Android/Linux 框架到驱动层排障、差分测试、快照回归与点云质检经验。",
      evidence: [{ label: "DisplayHDR-CTS", caseId: "amlogic-cts" }, { label: "新石器质检", caseId: "neolix" }]
    },
    {
      group: "游戏玩法与原型验证",
      level: "拓展方向",
      detail: "能系统分析游戏机制、关卡动线与敌人 AI，撰写策划案与数值附录；具备 Python 求解器、JS/Canvas 与微信小游戏独立原型及三轮试玩迭代经验。",
      evidence: [{ label: "《铲铲残局》", caseId: "chancan" }]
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
    others: "元气骑士、金铲铲之战、原神、奥日、部落冲突、洛克王国、梦幻西游、愤怒的小鸟、贪吃蛇大作战、第五人格、保卫萝卜、月圆之夜、神庙逃亡、开心消消乐、奇迹暖暖等。",
    preference: "偏好 MOBA、FPS、沙盒生存与轻竞技类型，热衷策略性高、操作与思维并重的玩法；善于从玩家视角拆解关卡结构、敌人 AI、地图动线与资源分布，对竞技平衡性与内容可重玩性较为敏感。"
  }
};
