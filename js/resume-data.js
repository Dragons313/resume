window.RESUME_DATA = {
  profile: {
    name: "于滔",
    meta: ["28 届计算机硕士在读", "籍贯长沙", "可实习 6 个月，每周 5 天，一周内到岗"],
    email: "neutronship@qq.com",
    repoUrl: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
    repoLabel: "gitee.com/wanyi-ship/turn-based-strategy-mini-games"
  },

  education: [
    {
      school: "桂林理工大学",
      degree: "计算机科学与技术 硕士",
      period: "2025 至 2028",
      points: [
        "研究方向：LLM 出行需求解析与公交推荐，涉及规则解析、约束校验、多目标排序与模型评测。",
        "竞赛与实践：CCPC 广西省赛银牌、蓝桥杯省一；PyTorch 复现 Transformer；腾讯游戏客户端训练营、光子高校共创训练营（游戏策划方向）。"
      ]
    },
    {
      school: "西安建筑科技大学",
      degree: "计算机科学与技术 本科",
      period: "2020 至 2024",
      points: [
        "学业成绩：GPA 3.7/5.0，专业排名 15/135，连续两年校级三等奖学金，数学建模省级一等奖。",
        "主修课程：数据结构、操作系统、计算机网络、数据库原理、软件工程、计算机组成原理。"
      ]
    }
  ],

  campusCommon: [
    {
      title: "学生会院级（计算机科协）",
      role: "主席",
      period: "2020.09 至 2023.05",
      description: "统筹院级计算机科协日常事务，负责算法竞赛与编程马拉松赛前培训，带队编写技术文档与竞赛指南。"
    }
  ],

  campusGameExtra: [
    {
      title: "记者团",
      role: "部员",
      period: "2020.09 至 2022.06",
      description: "负责 PS、PR、海报制作、学校邮件管理等新媒体相关工作。"
    }
  ],

  roleOrder: ["ai", "backend", "qa", "game"],

  roles: {
    ai: {
      key: "ai",
      label: "AI 应用开发",
      shortLabel: "AI 应用开发",
      pageTitle: "于滔｜AI 应用开发实习简历",
      targetTitle: "求职意向：AI 应用开发实习生",
      summary: "做大模型应用习惯先把问题测清楚再改方案：拆分语义识别与执行正确性双层指标，用规则优先解析、硬约束校验与自动化回归稳住模型输出。",
      highlights: [
        { value: "2,992", label: "LLM 路径规划自动化测试与快照检查" },
        { value: "75,240", label: "自走棋双端差分逐事件零偏差局面" },
        { value: "20→3", unit: "分钟", label: "示波器程控单块面板测试耗时" },
        { value: "389", unit: "题", label: "LeetCode 189 与 AcWing 200 积累" }
      ],
      sectionsOrder: ["projects", "internships"],
      projectsNote: "覆盖大模型出行路径规划评测改造与确定性自走棋双端求解验证。",
      internshipsNote: "软硬件自动化工具研发、Android/Linux 显示层排障与点云地图质检闭环。",
      projects: [
        {
          title: "LLM + 响应式公交个性化路径规划系统",
          role: "核心开发",
          period: "2025.09 至今",
          stack: "Python、PyTorch、Qwen / GLM / DeepSeek、GTFS、TOPSIS",
          points: [
            "将乘客口语化出行偏好（如“不想爬坡”“少换乘”）转成路网权重，结合 GTFS 数据和 TOPSIS 排序生成可执行公交方案。",
            "把评测拆为语义识别和执行正确性两层，构建 90 条和 336 条两套标注用例横向对比三个模型，测出执行层准确率仅 15% 至 36%，据此改为规则优先解析配合硬约束校验兜底。",
            "搭建 2,992 项自动化测试（含 144 个子测试）和快照漂移检查，并在 6,446 个站点、421,960 条连接的完整公交路网上运行 36 组配置实验，留存超时与失败样本用于定位推理和检索瓶颈。"
          ]
        },
        {
          title: "《铲铲残局》自走棋求解器与跨端原型系统",
          role: "光子高校共创训练营 独立完成",
          period: "2026.10 至 2026.11",
          stack: "Python、JavaScript、Canvas、微信小游戏",
          link: {
            url: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
            label: "Gitee 开源仓库"
          },
          points: [
            "用 Python 编写确定性状态求解器，可在约 1 秒内枚举单题全部 9,240 种布阵，定量核对关卡难度与可行解法数量。",
            "编写双端差分测试脚本，在 75,240 个局面上逐事件核对 Python 求解器与 JS/微信端战斗日志，确保逻辑零偏差。",
            "建立网页端 9 组与微信端 18 项回归检查（覆盖两种画布尺寸），体验版 0.9.1（约 895KB）上传后按试玩反馈迭代三轮。"
          ]
        }
      ],
      internships: [
        {
          title: "晶晨半导体（amlogic）",
          role: "软件开发实习生（SW）",
          period: "2026.06 至 2026.09",
          stack: "C++、Python、Shell、VISA/SCPI、Android/Linux 显示框架",
          points: [
            "独立开发 DisplayHDR-CTS 面板响应时间自动化测试程序，通过 VISA/SCPI 协议程控示波器，将设备连接、Profile 与电压校准、垂直档位、触发和时基配置做成一键流程。",
            "设计多次采集、波形对齐再取平均的降噪算法，自动计算 GtG、尾部稳定性、过冲和 CSF 指标并判定达标；单块面板测试耗时从约 20 分钟压至约 3 分钟，重复测试偏差控制在 8% 以内。",
            "参与海外 TV 项目 LCD、Pixel、HDR 显示模块功能测试与调试，沿 Android/Linux 框架层追查到驱动层定位根因并累计闭环 27 个显示缺陷；另编写日志分析与代码提交统计脚本并完成 OSD 测试。"
          ]
        },
        {
          title: "新石器慧通（北京）科技有限公司",
          role: "自动驾驶部门 点云工程师",
          period: "2025.05 至 2025.08",
          stack: "点云地图质检、问题分类规范、缺陷闭环",
          points: [
            "负责无人车点云地图的数据质检与异常排查，重点核查隧道、桥梁、旷野等高风险场景的点云分层、重影、缺失等缺陷并判断建图或定位环节归因。",
            "针对早期验收尺度不统一与返工问题，梳理制定点云地图交付质检标准与问题分类规范，统一团队判错口径。",
            "全程跟进缺陷从提单反馈、研发修复到复检闭环，累计完成 223 张点云地图质检交付。"
          ]
        }
      ],
      skills: [
        { group: "大模型应用", detail: "熟悉 LLM 需求解析、提示词调优、多模型对比评测与约束兜底，用 PyTorch 复现过 Transformer。" },
        { group: "开发语言", detail: "常用 Python 和 C/C++，熟悉 Java、JavaScript、SQL，能独立编写算法原型、评测脚本与工具。" },
        { group: "评测与测试", detail: "擅长为输出不稳定的系统构建双层评测集、快照回归、差分测试和大规模路网实验，排查性能瓶颈。" },
        { group: "环境与算法", detail: "熟悉 Linux 命令、Shell、Git 与 Docker 基础，LeetCode 189 题、AcWing 200 题，竞赛基础扎实。" }
      ],
      advantage: "做大模型应用时习惯先把问题测清楚再改方案，遇到模型输出不稳定会先拆评测集量化各环节错误率，再结合规则解析、硬约束校验和自动化回归稳住结果。平时写代码偏工程落地，具备 C++ 与 Python 独立开发工具、求解器和多层代码排查根因的经验，拿过 CCPC 广西省赛银牌、蓝桥杯省一与数学建模省一。"
    },

    backend: {
      key: "backend",
      label: "后端与 C++",
      shortLabel: "后端与 C++",
      pageTitle: "于滔｜后端开发 / C++ 实习简历",
      targetTitle: "求职意向：后端开发 / C++ 实习生",
      summary: "以 C/C++ 与 Python 为主力，熟悉 Java、Spring Boot、MySQL 联合索引调优与 Linux 底层排障，重视代码可验证性与自动化回归。",
      highlights: [
        { value: "27", unit: "个", label: "Android/Linux 框架到驱动层缺陷闭环" },
        { value: "分钟→秒", unit: "级", label: "MySQL 联合索引优化核心报表耗时" },
        { value: "+35%", label: "Spring Boot 多策略推荐点击率提升" },
        { value: "75,240", label: "Python/JS 双端战斗日志差分验证" }
      ],
      sectionsOrder: ["internships", "projects"],
      internshipsNote: "覆盖 C++/Python 协议程控工具开发、显示底层调试与数仓 SQL 性能优化。",
      projectsNote: "覆盖路网检索约束引擎、Spring Boot 后端推荐系统与双端一致性引擎。",
      internships: [
        {
          title: "晶晨半导体（amlogic）",
          role: "软件开发实习生（SW）",
          period: "2026.06 至 2026.09",
          stack: "C++、Python、Shell、VISA/SCPI、Android/Linux 显示框架",
          points: [
            "独立负责 DisplayHDR-CTS 显示面板响应时间自动化测试系统开发，基于 VISA/SCPI 协议与示波器通信，整合成一键执行流程并实现波形对齐降噪算法。",
            "自动计算 GtG、尾部稳定性、过冲和 CSF 指标并输出判定结果，单块面板测试耗时从约 20 分钟降至约 3 分钟，重复偏差控制在 8% 以内。",
            "负责海外 TV 项目 LCD、Pixel、HDR 模块调试与修复，沿 Android/Linux 框架层到驱动层定位根因并累计闭环 27 个显示缺陷；编写 Python/Shell 日志分析与代码提交统计工具并完成 OSD 菜单测试。"
          ]
        },
        {
          title: "软通动力信息技术（集团）股份有限公司",
          role: "数据分析实习生",
          period: "2023.07 至 2023.09",
          stack: "SQL、MySQL 联合索引、ETL 清洗、ECharts",
          points: [
            "参与旅游行业多源业务数据的数仓建设，围绕收入、客流量和景区信息编写 SQL 脚本完成抽取、清洗、格式规整与一致性核对。",
            "针对核心数据报表查询缓慢问题，逐条排查慢查询 SQL 执行逻辑，通过补建联合索引和调整查询条件，把关键报表生成耗时从分钟级压至秒级。",
            "基于 ECharts 独立开发旅游行业动态数据大屏，将业务表转化为收入趋势、热门景区分布与高性价比产品视图支撑决策。"
          ]
        }
      ],
      projects: [
        {
          title: "LLM + 响应式公交个性化路径规划系统",
          role: "核心开发",
          period: "2025.09 至今",
          stack: "Python、Qwen / GLM / DeepSeek、PyTorch、GTFS、TOPSIS",
          points: [
            "把自然语言出行偏好转成可执行公交路径方案；拆分语义识别与执行正确性双层指标，用 90 条和 336 条用例测出直接生成执行层准确率仅 15% 至 36%，改为规则优先解析配合硬约束校验兜底。",
            "搭建 2,992 项自动化测试（含 144 个子测试）与快照漂移检查，保障重构后行为稳定。",
            "在 6,446 个站点、421,960 条连接的完整 GTFS 路网上运行 36 组配置实验，保留超时与失败样本定位性能瓶颈。"
          ]
        },
        {
          title: "基于 Spring Boot 的旅游推荐系统设计与实现",
          role: "独立开发",
          period: "2024.03 至 2024.07",
          stack: "Java、Spring Boot、MySQL",
          points: [
            "独立完成后端架构与核心业务开发，设计游客、普通用户和管理员三级角色体系，在服务端完成接口鉴权与数据隔离，避免越权访问。",
            "开发景点收藏分组、批量管理和热度统计等模块，把浏览与收藏行为沉淀为推荐输入。",
            "针对新用户和新景点冷启动问题，结合协同过滤、内容匹配和热门榜单三种策略实现多维度动态榜单，推荐点击率提升 35%。"
          ]
        },
        {
          title: "《铲铲残局》自走棋双端引擎与求解器",
          role: "光子高校共创训练营 独立完成",
          period: "2026.10 至 2026.11",
          stack: "Python、JavaScript、Canvas、微信小游戏",
          link: {
            url: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
            label: "Gitee 开源仓库"
          },
          points: [
            "独立编写 Python 求解器与 JavaScript/Canvas 网页和微信小游戏双端战斗引擎，约 1 秒内枚举单题全部 9,240 种布阵。",
            "编写双端差分测试，在 75,240 个局面上逐事件比对 Python 和 JS 战斗日志确认零偏差；配套网页 9 组与微信 18 项回归检查，体验版 0.9.1（约 895KB）迭代三轮。"
          ]
        }
      ],
      skills: [
        { group: "编程语言", detail: "常用 C/C++ 和 Python，熟悉 Java、SQL、Shell 与 JavaScript，LeetCode 189 题、AcWing 200 题。" },
        { group: "后端数据", detail: "熟悉 Spring Boot、MySQL 数据库设计与联合索引调优，有权限鉴权、数据隔离与 ETL 清洗经验。" },
        { group: "系统底层", detail: "熟悉 Linux 常用命令与日志排查，了解 Android/Linux 显示框架到驱动层调试，常用 Git 与 Docker。" },
        { group: "质量工程", detail: "有自动化测试（2,992 项单测）、双端差分测试（75,240 局面）和 VISA/SCPI 协议通信开发经验。" }
      ],
      advantage: "以 C++ 和 Python 为主力，熟悉 Java 和 SQL，拿过 CCPC 广西省赛银牌、蓝桥杯省一与数学建模省一，刷题 389 道。开发习惯上重视代码可验证性，做复杂项目会主动补自动化测试、双端差分校验和失败样本留存，方便定位问题与持续重构。"
    },

    qa: {
      key: "qa",
      label: "测试开发",
      shortLabel: "测试开发",
      pageTitle: "于滔｜测试开发实习简历",
      targetTitle: "求职意向：测试开发实习生",
      summary: "习惯用工具和脚本替代重复测试：打通从示波器程控采集到指标判定的自动化链路，也实践过双端差分测试、快照漂移回归、硬约束校验与 LLM 输出评测。",
      highlights: [
        { value: "8%", unit: "以内", label: "DisplayHDR-CTS 程控重复测试偏差" },
        { value: "2,992", unit: "项", label: "含 144 子测试自动化回归与快照检查" },
        { value: "223", unit: "张", label: "自动驾驶点云地图交付质检闭环" },
        { value: "27", unit: "项", label: "海外 TV 显示模块根因排查与回归闭环" }
      ],
      sectionsOrder: ["internships", "projects"],
      internshipsNote: "围绕发现问题、定位根因与回归闭环展开的软硬件测试开发与数据质检实践。",
      projectsNote: "面向大模型与双端状态机系统设计的分层评测、硬约束拦截与差分验证体系。",
      internships: [
        {
          title: "晶晨半导体（amlogic）",
          role: "软件测试开发实习生",
          period: "2026.06 至 2026.09",
          stack: "C++、Python、Shell、VISA/SCPI、Android/Linux 显示框架",
          points: [
            "独立开发 DisplayHDR-CTS 面板响应时间自动化测试工具，将连接、Profile 与电压校准、垂直档位、触发和时基配置串成一键流程，并通过多次采集波形对齐平均降噪自动判定达标。",
            "工具落地后，单块面板测试耗时从约 20 分钟缩短至约 3 分钟，重复偏差控制在 8% 以内。",
            "负责海外 TV 项目 LCD、Pixel、HDR 模块功能测试与回归验证及显示器 OSD 菜单测试；沿 Android/Linux 框架层追查到驱动层定位根因并累计闭环 27 个显示缺陷，另写 Python/Shell 日志自动筛选归类与代码提交统计脚本。"
          ]
        },
        {
          title: "新石器慧通（北京）科技有限公司",
          role: "自动驾驶部门 点云工程师",
          period: "2025.05 至 2025.08",
          stack: "数据质检标准、问题分类表、缺陷闭环",
          points: [
            "负责无人车部署前点云地图质检与问题排查，重点核查隧道、桥梁、旷野等高风险场景下的分层、重影、缺失等缺陷并判断建图或定位归因。",
            "针对早期验收口径不一致与同类问题反复返工，梳理制定点云地图交付质检标准与问题分类表，统一判错和验收尺度。",
            "全程跟踪每个问题从提单反馈、研发修复到重新复检的闭环过程，累计完成 223 张点云地图质检交付。"
          ]
        }
      ],
      projects: [
        {
          title: "LLM + 响应式公交个性化路径规划系统",
          role: "核心开发",
          period: "2025.09 至今",
          stack: "Python、PyTorch、GTFS、TOPSIS、Qwen / GLM / DeepSeek",
          points: [
            "将评测拆成语义识别与执行正确性两层，构建 90 条和 336 条两套标注用例横向对比三个模型，测出执行层准确率仅 15% 至 36%，据此改为规则优先解析配合硬约束校验兜底。",
            "搭建 2,992 项自动化测试（含 144 个子测试）和快照漂移检查，用硬约束校验器拦截不合法推荐。",
            "在 6,446 个站点、421,960 条连接的完整路网上运行 36 组配置实验，完整留存超时与失败记录排查性能瓶颈。"
          ]
        },
        {
          title: "《铲铲残局》自走棋双端原型与一致性验证",
          role: "光子高校共创训练营 独立完成",
          period: "2026.10 至 2026.11",
          stack: "Python、JavaScript、Canvas、微信小游戏",
          link: {
            url: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
            label: "Gitee 开源仓库"
          },
          points: [
            "针对 Python 求解器与 JS 客户端两份战斗规则实现，设计双端差分测试，在 75,240 个局面上逐事件比对两端战斗日志确认完全一致。",
            "使用求解器在约 1 秒内穷举单题全部 9,240 种布阵，定量控制关卡难度与解法数量。",
            "发版前建立网页端 9 组回归与微信端 18 项检查（覆盖两种画布尺寸），体验版 0.9.1（约 895KB）上线后依据试玩反馈完成三轮迭代。"
          ]
        }
      ],
      skills: [
        { group: "测试设计", detail: "熟悉软件测试流程与等价类、边界值、场景法，做过差分测试、快照回归与约束校验。" },
        { group: "测试开发", detail: "常用 Python、C/C++、Shell 编写测试工具与脚本，用 VISA/SCPI 程控示波器搭自动化链路。" },
        { group: "专项测试", detail: "有显示性能（GtG 响应时间、过冲、尾部稳定性）、显示功能（LCD/Pixel/HDR）及 LLM 评测经验。" },
        { group: "环境基础", detail: "熟悉 Linux 命令与日志分析，了解 Android/Linux 显示框架，常用 Git、SQL 与 Docker 基础。" }
      ],
      advantage: "习惯通过写工具和脚本解决测试中的重复工作。两段实习都围绕发现问题、定位根因与回归闭环展开，做课题时完整保留失败和超时样本，习惯用可复现的数据下结论，可针对算法与模型类系统独立设计验证方案。"
    },

    game: {
      key: "game",
      label: "游戏策划与原型",
      shortLabel: "游戏策划与原型",
      pageTitle: "于滔｜游戏策划与原型简历",
      targetTitle: "求职意向：游戏策划 / 客户端原型实习生",
      summary: "深度体验多品类游戏，参与腾讯游戏客户端训练营与光子高校共创训练营（游戏策划方向），能独立完成玩法拆解、求解器数值核验、双端原型与试玩迭代。",
      highlights: [
        { value: "9,240", unit: "种", label: "单题部署约 1 秒穷举核验难度与解法" },
        { value: "75,240", label: "网页与微信双端战斗事件零偏差核对" },
        { value: "900+", unit: "小时", label: "泰拉瑞亚全 Boss、建筑电路与灾厄体验" },
        { value: "800+", unit: "小时", label: "饥荒单人/联机长期档全季节通关" }
      ],
      sectionsOrder: ["projects", "gaming", "internships"],
      projectsNote: "从玩法规则、系统数值、确定性验证到三轮远程试玩迭代的完整独立课题。",
      gamingNote: "偏爱策略性高、操作与思维并重的游戏，善于拆解关卡结构、敌人 AI、地图动线与资源分布。",
      internshipsNote: "工程研发与数据质检实践，具备 C++/Python 原型、调试与效能工具开发能力。",
      projects: [
        {
          title: "《铲铲残局》策划与双端 DEMO",
          role: "光子高校共创训练营 独立完成",
          period: "2026.10 至 2026.11",
          stack: "玩法设计、数值与关卡附录、Python 求解器、JS/Canvas 与微信小游戏",
          link: {
            url: "https://gitee.com/wanyi-ship/turn-based-strategy-mini-games",
            label: "Gitee 开源仓库"
          },
          points: [
            "玩法设计：将自走棋“布阵、自动战斗”改造成连续三关残局（5×6 棋盘、确定性自动战斗、六回合内清场），单关约 2 至 3 分钟可分次完成；每关前从支援池二选一且跨关保留、每关限用一项，形成取舍与重玩价值。",
            "系统与数值：独立撰写主策划案、数值与关卡附录和程序设计文档；设计同题挑战与“朋友出题”承担社交裂变，用英雄介绍和战术理解为正作导流，不做数值养成。",
            "验证与原型：用 Python 编写关卡求解器（单题最多 9,240 种部署约 1 秒枚举完毕）控制难度与解法数量；用 JS/Canvas 开发网页版和微信横屏 DEMO（体验版 0.9.1，约 895KB），在 75,240 个局面上核对两端战斗事件一致。",
            "试玩迭代：根据玩家远程试玩反馈完成三轮修改，包括首局分步引导、主界面减字、加入原地射程与音效以及胜利目标常驻屏幕。"
          ]
        }
      ],
      gamingProfile: {
        rows: [
          { game: "泰拉瑞亚", metric: "900+ 小时", detail: "全 Boss 通关，建筑与电路玩法均深入体验，灾厄模组深度通关。" },
          { game: "饥荒", metric: "800+ 小时", detail: "单人与联机均可，长期档建家，全季节 Boss 通关。" },
          { game: "王者荣耀", metric: "6 年经验", detail: "巅峰赛最高 1800+，多赛季王者。" },
          { game: "荒野乱斗", metric: "总杯数 2w+", detail: "中期入坑，拥有多个绿牌英雄。" },
          { game: "光·遇", metric: "开服玩家", detail: "翅膀全收集，全图毕业，常驻雨林。" },
          { game: "球球大作战", metric: "多年经验", detail: "生存模式常进前 10，合作模式配合默契。" },
          { game: "植物大战僵尸融合版", metric: "深度体验", detail: "全植物解锁，自制关卡选手。" }
        ],
        others: "元气骑士、金铲铲之战、原神、奥日、部落冲突、洛克王国、梦幻西游、愤怒的小鸟、贪吃蛇大作战、第五人格、保卫萝卜、月圆之夜、神庙逃亡、开心消消乐、奇迹暖暖等。",
        preference: "偏好 MOBA、FPS、沙盒生存与轻竞技类型，热衷策略性高、操作与思维并重的玩法；善于从玩家视角拆解关卡结构、敌人 AI、地图动线与资源分布，对竞技平衡性与内容可重玩性较为敏感。"
      },
      internships: [
        {
          title: "晶晨半导体（深圳）股份有限公司",
          role: "FAE SW 实习生",
          period: "2026.06 至 2026.09",
          stack: "C++、Python、Shell、VISA/SCPI、Android/Linux 显示层",
          points: [
            "主导基于 C++/Python 的 DisplayHDR-CTS 面板响应时间自动测试工具开发，程控示波器并实现波形对齐平均算法，自动计算 GtG、尾部稳定性、过冲与 CSF 指标。",
            "负责海外 TV 项目 LCD、Pixel、HDR 等功能模块测试、修改与 Debug，涉及 Android/Linux 显示框架层与驱动层代码。",
            "完成显示器 OSD 菜单功能测试，独立编写 Log 自动分析与代码提交统计工具，减少团队重复性人工统计工作。"
          ]
        },
        {
          title: "新石器慧通（北京）科技有限公司",
          role: "点云工程师",
          period: "2025.06 至 2025.08",
          stack: "点云建图、质检部署、问题排查",
          points: [
            "负责无人车部署过程中点云地图的建图、质检与部署工作，分析调试隧道、桥梁、旷野等场景的建图分层、重影与缺失问题。",
            "结合研发需求优化建图质量与交付效率，承接定位团队开发过程中的问题分析与反馈。"
          ]
        }
      ],
      skills: [
        { group: "玩法与系统", detail: "能系统分析游戏机制、成长曲线、内容节奏与玩家心理，撰写策划案、数值与关卡附录及程序设计文档。" },
        { group: "原型与验证", detail: "具备独立原型实现能力（Python、JS/Canvas、微信小游戏、C++/Java），能用求解器定量验证难度与解法数。" },
        { group: "工程与工具", detail: "熟悉 Linux、Shell、Git 与自动化脚本开发，LeetCode 189 题、AcWing 200 题，CCPC 省银、蓝桥杯省一。" },
        { group: "玩家视角", detail: "长期覆盖沙盒生存、MOBA、自走棋与轻竞技品类，重视试玩反馈驱动的减字、引导与可读性迭代。" }
      ],
      advantage: "深入体验多类游戏，能系统分析游戏机制、成长曲线、内容节奏与玩家心理；具备独立撰写游戏分析与设计文档的能力，同时掌握基础原型实现与算法求解工具，能够把玩法想法迅速做成可验证的 DEMO 并依反馈迭代。"
    }
  }
};
