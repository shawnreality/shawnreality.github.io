import {
  capabilityPillars,
  domainFilters,
  educationEntries,
  experienceTimeline,
  identity,
  navLinks,
  projects,
  type CapabilityPillar,
  type EducationEntry,
  type ExperienceEntry,
  type Project,
  type ProjectDomain,
} from "./index";
import type { Language } from "@/components/language-provider";

const navLinksZh = [
  { name: "精选作品", href: "#work", id: "work" },
  { name: "全部项目", href: "#archive", id: "archive" },
  { name: "实践履历", href: "#practice", id: "practice" },
  { name: "联系合作", href: "#contact", id: "contact" },
] as const;

const domainFiltersZh: { id: "all" | ProjectDomain; label: string }[] = [
  { id: "all", label: "全部作品" },
  { id: "spatial-xr", label: "空间计算与 XR" },
  { id: "hci-systems", label: "人机交互与系统" },
  { id: "interactive-narrative", label: "交互叙事" },
];

const identityZh = {
  ...identity,
  location: "加拿大 · 温哥华",
  disciplines: [
    "HCI 全栈开发者",
    "全栈设计师",
    "Physical AI 产品经理",
  ],
  aboutNarrative: [
    "我的实践贯穿交互式产品的完整链路：产品定义、交互设计、软件架构与实时工程实现。无论是为 Apple Vision Pro 和 Meta Quest 构建空间交互体验、研发融合计算机视觉与微控制器触觉反馈的硬件系统，还是打造模块化 Unity 与现代 Web 全栈应用，我的核心目标始终如一——让复杂的技术系统对人类而言自然、清晰且直觉可用。",
    "本科毕业于合肥工业大学计算机科学与技术专业（工学学士），硕士就读于温哥华数字媒体中心（Centre for Digital Media，由 UBC、SFU、ECUAD 与 BCIT 联合创办，数字媒体硕士）。我在 VR/AR、机器人交互、Web 与 AI/ML 交叉领域持续探索设计与工程的深度融合。",
  ],
  pillars: [
    {
      index: "01",
      title: "人机交互与人机协同（HCI / HRI）",
      detail: "手势感知、触觉力反馈硬件、空间人因工学与自然流畅的人机控制闭环。",
    },
    {
      index: "02",
      title: "全栈设计与软件工程",
      detail: "从 Figma 交互原型与用户研究，到模块化 C#、TypeScript、Swift 与 Python 系统落地。",
    },
    {
      index: "03",
      title: "Physical AI 与复杂产品系统",
      detail: "连接人类意图、实时仿真、感知管线与智能硬件，将前沿技术转化为可靠产品。",
    },
  ],
};

const projectTranslationsZh: Record<
  string,
  Partial<Omit<Project, "id" | "index" | "image" | "video" | "youtubeId" | "demo" | "github" | "domain" | "featured" | "spreadVariant">>
> = {
  "vr-automotive-training-simulator": {
    title: "VR 电动汽车高压维修仿真系统",
    subtitle: "面向电动汽车高压电池维护的虚拟现实实训平台",
    partner: "温哥华社区学院（VCC）· CDM",
    domainLabel: "空间计算与 XR",
    role: "首席 VR 开发者与系统架构师",
    tagline:
      "将电动汽车高压电池维修手册转化为安全可控的 VR 空间操作流程，解决实训高风险痛点。",
    outcome: "为 VCC 汽车服务系交付基于观察者模式的模块化 VR 架构与 CI 协作工作流",
    problem:
      "真实电动汽车高压电池拆装伴随触电、起火与人身伤害风险，传统线下实训需要极高师资监管成本，难以满足加拿大 2035 年零排放汽车转型带来的技师培养需求。",
    description: `该项目是为温哥华社区学院（Vancouver Community College）汽车服务系打造的虚拟现实（VR）实训工具，聚焦电动汽车（EV）高压电池维护与更换技能训练，呼应加拿大 2035 年零排放汽车转型对专业技师的迫切需求。

系统基于 Unity 开发并部署于 Oculus Quest 平台，为学生提供安全、零风险的沉浸式实训环境，使其能够在无触电与火灾隐患的条件下反复练习复杂高压维修流程，突破传统物理实训场地与导师监管瓶颈。`,
    contributions: `作为首席开发者（Lead Developer），我全面负责 VR 仿真系统的技术架构与开发协作。为保证系统在未来可扩展至更多车型与教学模块，我基于观察者模式（Observer Pattern）与清晰的继承体系对核心代码进行解耦重构，显著提升了稳定性与扩展效率。

同时，我与 UX 设计师紧密配合，将专业维修手册转化为直觉化的空间按键映射与交互引导流程，并建立规范的 Git 分支管理与 CI 自动化集成流程，保障跨职能团队高效交付。`,
    highlights: [
      "采用观察者模式与清晰类继承体系重构核心架构，支持未来多车型与多课程模块化扩展",
      "与 UX 设计师协同将复杂高压维修手册转化为直观的空间交互流程与操作映射",
      "主导团队 Git 分支策略与 CI 持续集成工作流，保障 Oculus Quest 平台稳定交付",
    ],
  },
  "hci-hand-gesture-haptics": {
    title: "基于手势识别与力反馈的 HCI 交互系统",
    subtitle: "实时计算机视觉感知与外骨骼触觉反馈手套",
    partner: "本科毕业论文 · 科研项目",
    domainLabel: "人机交互与系统",
    role: "独立研究者、硬件与计算机视觉工程师",
    tagline:
      "融合 YOLO-v5 实时手势识别与 ESP32 舵机力反馈外骨骼手套的闭环触觉 VR 交互系统。",
    outcome: "YOLO-v5 视觉识别准确率提升 15% · 实现《Half-Life: Alyx》实时手部骨骼重建与力反馈",
    problem:
      "传统 VR 手柄将丰富的手部意图抽象为扳机与按键，不仅割裂了自然抓握直觉，也缺乏抓取虚拟物体时的真实物理阻力反馈。",
    description: `作为计算机科学本科毕业论文课题，本项目探索将实时计算机视觉感知与可穿戴触觉力反馈硬件融合为一体化的虚拟现实人机交互系统。

系统在软件侧基于 Python 与 YOLO-v5 模型实现自定义手势的实时识别与参数调优；在硬件侧基于开源 OpenGlove 方案与 ESP32 微控制器制作并调试了舵机驱动的力反馈外骨骼手套。我成功将其接入 Meta Quest 与 VR 游戏《Half-Life: Alyx》，实现手部骨骼信息的实时重建与对应虚拟物体接触的物理力反馈，并撰写完整学术论文系统阐述技术架构与交互意义。`,
    contributions: `独立完成从算法、硬件到 VR 联调的全栈研发：优化 YOLO-v5 视觉识别模型参数使准确率提升 15%；基于 OpenGlove 与 ESP32 复现并调试舵机腱绳力反馈手套硬件；打通 Meta Quest 与《Half-Life: Alyx》的手部姿态与触觉反馈链路；完成完整毕业论文撰写与实验分析。`,
    highlights: [
      "基于 Python 优化 YOLO-v5 视觉手势识别模型参数，识别准确率提升 15%",
      "基于 OpenGlove 开源方案与 ESP32 微控制器制作舵机驱动外骨骼力反馈手套",
      "打通 Meta Quest 实时手部骨骼重建与《Half-Life: Alyx》沉浸式物理触觉反馈",
    ],
  },
  "enchantia-visionos": {
    title: "Enchantia（visionOS）",
    subtitle: "Apple Vision Pro 原生空间花艺创作模拟器",
    partner: "个人空间计算产品 · visionOS",
    domainLabel: "空间计算与 XR",
    role: "首席前端与空间交互开发者",
    tagline:
      "基于 SwiftUI 与 RealityKit 打造的 visionOS 原生应用，让用户在真实居家空间中自然插花创作。",
    outcome: "建立清晰的 SwiftUI + RealityKit MVVM 架构，实现贴近真实触感的空间手势花艺交互",
    problem:
      "许多早期空间计算应用只是将平面窗口生硬搬入三维空间，忽视了真实室内光影、手部可达范围与自然操作直觉。",
    description: `Enchantia 是一款专为 Apple Vision Pro 打造的原生空间花艺模拟器，使用 Swift、SwiftUI 与 RealityKit 开发。用户可在真实客厅环境中培育花材、选择花器，并以自然空间手势将虚拟花束融入真实桌面与书架。

产品强调空间存在感、克制的玻璃质感界面与宁静愉悦的创作节奏，让虚拟元素自然融入日常生活空间。`,
    contributions: `作为前端与空间交互主程，我主导建立了基于 SwiftUI 与 RealityKit 的 MVVM 架构，确保代码库清晰且易于扩展；并通过 Jira 与 Figma 与设计团队协作打磨空间交互细节，实现模拟真实拿取、旋转与摆放花枝的直观手势体验。`,
    highlights: [
      "基于 SwiftUI 与 RealityKit 建立清晰可扩展的 MVVM 空间应用架构",
      "实现贴近真实插花触感的自然手势交互，适配 Apple Vision Pro 空间人因",
      "使用 Figma 与 Jira 协同设计团队打磨空间视觉质感与居家融合体验",
    ],
  },
  "mr-game-yumebau": {
    title: "Yumebau 混合现实迷你高尔夫",
    subtitle: "房间级透视空间网格重建与程序化关卡玩法",
    partner: "Yumebau Inc. · 校企合作项目",
    domainLabel: "空间计算与 XR",
    role: "Unity 混合现实（MR）开发者",
    tagline:
      "利用 Meta Quest 透视与空间网格扫描，将用户真实家具与房间转化为可游玩的迷你高尔夫球场。",
    outcome: "交付 10+ 物理障碍玩法与工厂模式程序化生成系统，并协助定位核心空间映射缺陷",
    problem:
      "每个真实客厅的户型、家具高度与可行走区域各不相同，传统静态关卡设计无法适配复杂多变的现实空间，需要稳健的空间网格映射与程序化生成机制。",
    description: `本项目是与温哥华 MR 工作室 Yumebau Inc. 合作打造的混合现实迷你高尔夫游戏。借助 Meta Quest 透视（Passthrough）与环境网格重建技术，游戏可将用户的真实桌面、墙面与家具动态转化为可交互的迷你高尔夫球场。`,
    contributions: `作为 Unity MR 开发者，我独立开发并调优了 10 余种具备差异化物理行为的障碍物与玩法机制；基于工厂模式（Factory Pattern）重构模块化障碍物生成系统，支持程序化 Roguelike 关卡生成并显著提升测试效率；同时与 Yumebau 内部引擎工具团队紧密协作，定位修复关键空间映射 Bug 并参与编写技术文档。`,
    highlights: [
      "在 Unity 中开发并打磨 10+ 差异化物理障碍机制与玩家空间交互逻辑",
      "采用工厂模式重构模块化障碍生成系统，支持房间自适应的程序化关卡与敏捷测试",
      "与企业内部引擎工具团队协作排查关键空间映射 Bug 并输出技术文档",
    ],
    gallery: [
      {
        src: "/assets/yumebau-pic.png",
        label: "01 / 实机联调测试",
        caption: "团队与合作方在真实室内环境中进行 Meta Quest 混合现实透视玩法实测。",
      },
      {
        src: "/assets/yumebau-pic-1.png",
        label: "02 / 空间网格与算法",
        caption: "室内占用栅格映射、Voronoi 障碍点分布以及真实房间透视球道生成效果。",
      },
      {
        src: "/assets/yumebau-pic-ux.png",
        label: "03 / UX 与计分卡界面",
        caption: "围绕迷你高尔夫计分卡、字体层级与触控模块展开的空间 UI/UX 设计探索。",
      },
    ],
  },
  "muralview-ar": {
    title: "MuralView AR 城市壁画导览",
    subtitle: "无遮挡增强现实壁画观赏与数字艺术档案",
    partner: "数字媒体中心（CDM）· 移动 AR 应用",
    domainLabel: "空间计算与 XR",
    role: "AR 应用开发者",
    tagline:
      "面向城市街头壁画导览的移动 AR 应用，突破物理遮挡并呈现深层艺术家数字叙事。",
    outcome: "通过原始图像数据优化与调试，将实时 AR 图像识别准确率提升 30%",
    problem:
      "城市公共壁画常被停放车辆、脚手架或岁月剥落遮挡，观众难以完整欣赏原作，也难以了解作品背后的创作故事。",
    description: `MuralView AR 旨在通过增强现实技术重塑城市壁画导览体验。应用基于 Unity 与 Vuforia Engine 开发，运行于 Android 移动端，允许观众在壁画存在物理遮挡的情况下查看完整数字画面，并通过交互图层探索艺术家的创作故事。

同时，项目将易逝的街头壁画数字化归档，为公共艺术保护与跨地域远程展示奠定基础。`,
    contributions: `在敏捷开发框架下使用 Unity 与 Vuforia Engine SDK 快速完成移动端原型迭代；针对户外光照与识别漂移问题处理原始图像数据并持续调优，将实时 AR 图像识别准确率提升 30%。`,
    highlights: [
      "深度处理原始图像目标数据并调试识别管线，实时 AR 识别准确率提升 30%",
      "构建无遮挡 AR 数字还原图层，使观众突破现实障碍完整欣赏并解读壁画",
      "基于 Unity 与 Vuforia Engine SDK 在敏捷周期内完成 Android 原型开发与部署",
    ],
  },
  "scenesynth-mr": {
    title: "SceneSynth MR",
    subtitle: "混合现实中的提示词驱动 AI 音乐创作空间",
    partner: "数字媒体中心（CDM）· 4 周冲刺原型",
    domainLabel: "空间计算与 XR",
    role: "首席开发者",
    tagline:
      "在 Meta Quest 透视中开启空间传送门，通过文本与情绪提示实时生成音乐、MR 视效与专属萌宠。",
    outcome: "4 周内完成端到端 Meta Quest 透视传送门与 AI 音乐生成 MR 原型",
    problem:
      "传统 AI 音乐生成局限于平面输入框，缺乏多感官沉浸氛围与面向年轻群体的社交共创趣味。",
    description: `SceneSynth MR 是一款面向 Meta Quest 的混合现实 AI 音乐创作原型。用户可在真实房间中打开通往虚拟音乐花园的空间传送门，通过输入文本或选择情绪标签生成音乐，并触发绚丽的 MR 视效与随音乐风格变化的可收集虚拟伙伴。

项目仅用 4 周即从概念推进至可运行的 Quest 实机原型，验证了透视混合现实与生成式 AI 音乐结合的体验潜力。`,
    contributions: `作为首席开发者，主导设计核心交互闭环，完成 Meta Quest 透视传送门渲染、提示词音乐生成管线与 MR 视觉特效开发，并对 Quest 独立运行性能进行全面优化。`,
    highlights: [
      "实现连接现实房间与虚拟场景的 Meta Quest 透视传送门与空间交互界面",
      "融合提示词/情绪选择界面、音乐生成逻辑与动态响应式虚拟伙伴系统",
      "4 周内完成从概念设计、URP 渲染优化到 Meta Quest 实机部署的全流程交付",
    ],
    gallery: [
      {
        src: "/assets/SceneSynthMR-pic2.png",
        label: "01 / 透视空间传送门",
        caption: "透过空间门框连接现实房间与虚拟音乐场景，并搭配悬浮提示词交互面板。",
      },
      {
        src: "/assets/SceneSynthMR-pic3.jpg",
        label: "02 / 情绪提示词界面",
        caption: "支持自然语言描述与直观情绪表情选择的空间音乐创作 UI。",
      },
      {
        src: "/assets/SceneSynthMR-pic1.png",
        label: "03 / Unity 系统架构",
        caption: "Unity URP 中的传送门模板着色器配置、空间音频管理与场景层级结构。",
      },
    ],
  },
  cubus: {
    title: "Cubus 空间立体拼图",
    subtitle: "致敬立体主义的 Oculus Quest 手势追踪解谜原型",
    partner: "个人项目 · VR/MR 游戏原型",
    domainLabel: "空间计算与 XR",
    role: "独立设计师与开发者",
    tagline:
      "灵感源自立体主义（Cubism）的极简禅意 VR 拼图，支持裸手追踪直接拼装三维几何体。",
    outcome: "1 周内独立完成 6+ 关卡，支持裸手手势与手柄双模式空间交互",
    problem:
      "许多 VR 解谜游戏依赖繁琐的按键教程，而未能让直观的空间物理操作本身成为学习语言。",
    description: `Cubus 是一款独立开发的 Oculus Quest 空间解谜原型，灵感源自立体主义艺术运动。玩家在宁静克制的虚拟空间与舒缓音乐中，使用双手直接抓取、旋转并组合彩色几何模块，拼合出愈发精妙的三维造型。`,
    contributions: `作为唯一开发者与设计师，独立完成视觉识别、空间 UI、关卡设计与 Unity 开发；部署支持光学手势追踪与手柄双模式的空间交互组件，并在一周内完成 6 个以上关卡的开发与实机部署。`,
    highlights: [
      "部署同时支持 Oculus Quest 裸手追踪与手柄操作的空间 UI 与交互组件",
      "融合立体主义视觉美学，1 周内独立完成 6+ 递进式三维关卡开发与部署",
      "全链路独立负责交互设计、Unity C# 工程实现与 Quest 真机调优",
    ],
    gallery: [
      {
        src: "/assets/cubus-pic2.png",
        label: "01 / 品牌与几何识别",
        caption: "受等轴测投影与立体主义平面启发的极简空间图形标识。",
      },
    ],
  },
  "root-os": {
    title: "Root OS",
    subtitle: "可交互桌面操作系统模拟与轻量系统架构探索",
    partner: "个人项目 · Web 与交互原型",
    domainLabel: "人机交互与系统",
    role: "首席开发者与系统设计师",
    tagline:
      "将轻量级系统架构理念与可游玩像素桌面界面相结合的交互式 OS 模拟原型。",
    outcome: "于 itch.io 发布在线可玩版本，完整实现多窗口文件管理、文档阅读与命令行交互",
    problem:
      "文件系统层级、终端命令与轻量级操作系统架构等抽象概念，通过亲手操作的桌面模拟体验能带来更强的理解与记忆深度。",
    description: `Root OS 探索轻量级操作系统架构与交互式桌面界面模拟的融合。项目一方面关注低资源环境下的模块化系统抽象（内核、文件系统与服务调度理念），另一方面构建了可自由拖拽多窗口、浏览文档与运行终端脚本的像素桌面交互体验。`,
    contributions: `作为主程，主导设计系统核心模块与交互式窗口管理、文件目录、终端解析逻辑，在轻量化性能开销与流畅的 UI/UX 操作体验之间取得平衡。`,
    highlights: [
      "构建支持多窗口并发、文件浏览器、PDF 查看与控制台脚本的桌面模拟环境",
      "融合轻量化模块化系统设计理念与高辨识度的复古像素 UI/UX 交互隐喻",
      "已于 itch.io 公开发布在线可体验版本",
    ],
    gallery: [
      {
        src: "/assets/rootOS-pic.png",
        label: "01 / 桌面环境",
        caption: "自定义 Root OS 像素桌面与文件系统图标、状态栏设计。",
      },
      {
        src: "/assets/rootos-pic2.jpg",
        label: "02 / 多窗口运行态",
        caption: "文件管理器、Python 解码脚本、命令行终端与文档窗口并发交互界面。",
      },
    ],
  },
  ecoguardian: {
    title: "EcoGuardian 生态守护者",
    subtitle: "面向青少年的因果反馈式 3D 环保教育 RPG",
    partner: "数字媒体中心（CDM）· 教育游戏原型",
    domainLabel: "交互叙事",
    role: "首席开发者",
    tagline:
      "使用 Unity 打造的 3D 环保角色扮演原型，让儿童在即时生态因果反馈中建立环保意识。",
    outcome: "构建 3 个分支生态决策场景，架构支持跨平台教育场景拓展",
    problem:
      "传统单向说教式环保课程难以让孩子直观理解日常微小选择与自然生态后果之间的真实联系。",
    description: `EcoGuardian 是一款面向儿童的 3D 角色扮演教育原型，基于 Unity 开发。玩家在三个不同自然与生活场景中面对具体选择（如离开营地时是否熄灭篝火），并即时见证决策对生态环境产生的连锁影响。

系统在架构上预留了向 Web 课堂、移动端、AR/VR 以及科教展馆交互装置拓展的能力。`,
    contributions: `作为首席开发者，主导设计选择分支状态机与核心玩法机制，负责 3D 交互场景、角色动画与风格化环境资产整合，将环保教育内容自然融入无门槛的叙事交互中。`,
    highlights: [
      "实现 3 个因果驱动的环保决策场景，直观呈现个人行为对生态环境的即时影响",
      "搭建模块化 Unity 3D 场景与叙事状态系统，便于跨 Web、移动与展馆多端部署",
      "面向青少年认知习惯打磨清晰、低摩擦的交互式叙事界面",
    ],
    gallery: [
      {
        src: "/assets/EcoGuardians2.png",
        label: "01 / 生态抉择闭环",
        caption: "游戏内露营场景的即时环保选择对话与因果反馈界面。",
      },
      {
        src: "/assets/EcoGuardians.png",
        label: "02 / 场景美术构建",
        caption: "基于 Unity 搭建的风格化低多边形自然荒野场景。",
      },
    ],
  },
  "echoes-of-the-gulf": {
    title: "海湾回响（Echoes of The Gulf）",
    subtitle: "聚焦早期加拿大华人移民历史的分支叙事 RPG",
    partner: "个人项目 · 文化遗产叙事原型",
    domainLabel: "交互叙事",
    role: "叙事系统设计师与开发者",
    tagline:
      "以 20 世纪初温哥华渔人码头为背景的历史 RPG，通过分支对话讲述早期华裔移民的韧性与守望。",
    outcome: "携手历史学者考据史实，通过多轮用户测试打磨分支对话系统与情感节奏",
    problem:
      "早期华裔移民在北美西海岸渔业与社区建设中的真实历史与坚韧群像，在当代互动媒介中仍鲜有深度呈现。",
    description: `《Echoes of The Gulf》是一款以 20 世纪初温哥华渔人码头为舞台的历史叙事 RPG。玩家将通过角色互动与分支对话选择，走近早期华裔移民在制度歧视、文化错位与艰辛生活中展现出的坚韧、文化认同与社区羁绊。`,
    contributions: `主导设计具备玩家后果反馈的分支对话系统与角色交互架构；与历史学者合作考证背景细节以确保真实与尊重；组织多轮用户测试并根据反馈持续优化情感张力与叙事节奏。`,
    highlights: [
      "设计与开发支持多分支后果的对话树及角色交互系统",
      "与历史学者深度协作，保障历史细节准确与文化表达真诚",
      "主导用户测试并基于玩家反馈迭代叙事节奏与情感共鸣",
    ],
  },
};

const experienceTimelineZh: ExperienceEntry[] = [
  {
    id: "vcc-vr-dev",
    period: "2024.09 – 2025.01",
    role: "Unity VR 开发工程师",
    organization: "温哥华社区学院（VCC）",
    location: "加拿大 · 温哥华",
    type: "行业实习",
    summary:
      "主导电动汽车高压维修 VR 仿真系统架构设计，将专业维修手册转化为直观空间交互流程并建立 CI 协作管线。",
    highlights: [
      "设计模块化 VR 实训仿真器核心架构，实现高复用性与多课程扩展能力。",
      "与 UX 设计师深度协作，将技术维修手册转化为直觉化键位映射与空间操作流程。",
      "基于观察者模式（Observer Pattern）重构系统解耦各模块，显著降低潜在缺陷并提升可维护性。",
      "制定 Git 分支管理策略并落地 CI 自动化工作流，提升跨职能团队研发效率。",
    ],
    relatedProjectIds: ["vr-automotive-training-simulator"],
  },
  {
    id: "yumebau-mr-dev",
    period: "2024.05 – 2024.08",
    role: "Unity 混合现实（MR）开发工程师",
    organization: "CDM × Yumebau Inc.",
    location: "加拿大 · 温哥华",
    type: "校企联合研发",
    summary:
      "负责 Meta Quest 房间级透视混合现实游戏开发、程序化障碍生成系统以及空间映射稳定性排查。",
    highlights: [
      "使用 Unity 开发混合现实（MR）游戏，聚焦独立头显性能优化与跨版本平台兼容。",
      "开发并打磨 10+ 物理玩法机制，并基于工厂模式搭建模块化障碍生成系统，支持程序化 Roguelike 关卡与高效测试。",
      "与合作企业内部引擎工具团队协作排查空间映射缺陷，并参与编写工程技术文档。",
    ],
    relatedProjectIds: ["mr-game-yumebau"],
  },
  {
    id: "cdm-ia",
    period: "2023.09 – 2024.04",
    role: "研究生课程助教（Instructional Assistant）",
    organization: "数字媒体中心（Centre for Digital Media）",
    location: "加拿大 · 温哥华",
    type: "教学辅导与工程指导",
    summary:
      "协助教授研究生课程 DMED 540（跨平台媒体开发），指导多学科学生团队完成 Unity C# 原型开发与敏捷交付。",
    highlights: [
      "指导团队使用 Unity C# 实践跨平台敏捷开发与快速原型部署。",
      "协助讲授研究生课程 DMED 540: Multi-Platform Media，为学生产品原型提供技术咨询与疑难排错支持。",
      "指导 15+ 研究生学员，并主持敏捷开发工作流与工程最佳实践专题工作坊。",
    ],
    relatedProjectIds: ["muralview-ar", "scenesynth-mr", "ecoguardian"],
  },
];

const educationEntriesZh: EducationEntry[] = [
  {
    period: "2023.09 – 2025.06",
    degree: "数字媒体硕士（Master of Digital Media）",
    institution: "数字媒体中心（CDM）— UBC · SFU · ECUAD · BCIT 联合培养",
    detail: "融合计算机科学、交互设计与真实产业产品交付的跨学科研究生项目。",
    logo: "/assets/ubc-crest-blue.png",
    logoDark: "/assets/ubc-crest-white.png",
    logoAlt: "不列颠哥伦比亚大学（UBC）校徽",
  },
  {
    period: "2018.09 – 2022.07",
    degree: "计算机科学与技术 工学学士（B.Eng.）",
    institution: "合肥工业大学",
    detail: "系统夯实软件工程架构、算法、计算机视觉与嵌入式人机交互硬件基础。",
    logo: "/assets/hfut-emblem.svg",
    logoAlt: "合肥工业大学（HFUT）校徽",
  },
];

const capabilityPillarsZh: CapabilityPillar[] = [
  {
    id: "spatial-engines",
    index: "01",
    title: "空间计算与实时渲染引擎",
    summary:
      "生产级 VR/MR/AR 应用、透视空间网格重建、手势追踪人因交互以及自定义渲染与着色器管线。",
    tools: ["Unity (URP / HDRP)", "XR Toolkit", "visionOS", "RealityKit", "Three.js", "Shader Graph / HLSL", "Vuforia"],
    projectIds: capabilityPillars[0].projectIds,
  },
  {
    id: "software-architecture",
    index: "02",
    title: "全栈软件与系统架构工程",
    summary:
      "面向空间计算、桌面与现代 Web 平台的低耦合可扩展架构，配合严谨的 Git 与 CI/CD 工程实践。",
    tools: ["C#", "TypeScript", "React / Next.js", "Swift / SwiftUI", "C++", "SQL", "Observer / Factory / MVVM", "Git & CI/CD"],
    projectIds: capabilityPillars[1].projectIds,
  },
  {
    id: "perception-haptics",
    index: "03",
    title: "感知算法、触觉硬件与 Physical AI",
    summary:
      "贯通机器视觉识别、微控制器执行器与闭环人机交互控制，面向具身智能与机器人产品场景。",
    tools: ["Python", "YOLO-v5", "Computer Vision", "ESP32", "触觉力反馈", "手部运动学", "人机 / 机器人交互"],
    projectIds: capabilityPillars[2].projectIds,
  },
  {
    id: "product-design",
    index: "04",
    title: "产品策略、交互设计与团队协作",
    summary:
      "将复杂业务流程与专业手册转化为直观交互模型，通过快速原型、用户测试与敏捷迭代推动产品落地。",
    tools: ["Figma", "交互设计", "用户测试", "快速原型", "Agile / Scrum", "Jira / Notion / Miro"],
    projectIds: capabilityPillars[3].projectIds,
  },
];

export const uiCopy = {
  en: {
    nav: {
      indexBtn: "Index",
      cvBtn: "CV",
      resumePdf: "Resume PDF",
      switchToDark: "Switch to dark surface",
      switchToLight: "Switch to light surface",
      switchLangLabel: "切换到中文",
    },
    hero: {
      portfolioTag: "PERSONAL PORTFOLIO",
      archiveTag: "ARCHIVE 2022–2025",
      greeting: "Hello, I’m",
      iamPrefix: "I am a",
      typedRoles: [
        "HCI Full-Stack Developer",
        "Full-Stack Designer",
        "Physical AI Product Manager",
      ] as readonly string[],
      keywords: [
        { label: "VR / AR / MR", target: "work" },
        { label: "Physical AI", target: "practice" },
        { label: "Human–Robot Interaction", target: "work" },
        { label: "Spatial Computing", target: "work" },
        { label: "Computer Vision & Haptics", target: "work" },
        { label: "Full-Stack Systems", target: "archive" },
      ] as readonly { label: string; target: string }[],
      bio: "Bridging human intent, software architecture, and intelligent machines—translating complex technologies across spatial computing, haptics, and embodied AI into intuitive real-world products.",
      ctaWork: "Explore Selected Work",
      ctaCv: "Curriculum Vitae",
      scrollCue: "Scroll",
      transitionBridge: "SHELL → EDITORIAL ARCHIVE",
      cliPlaceholder: "enter command, or press / ...",
      cliReady: "10 works indexed · type 'help' or select a command",
    },
    canvas: {
      figLabel: "FIG. 00 // COMPUTATIONAL MANIFOLD",
      modelLabel: "3-DOF KINEMATIC FIELD",
      orbiting: "ORBITING",
      dragHint: "DRAG · ORBIT",
      reset: "Reset",
      modeHybrid: "HYBRID",
      modeAscii: "ASCII",
      modeDot: "DOT",
    },
    work: {
      sectionLabel: "Selected Exhibition",
      headingLead: "Five flagship systems across",
      headingItalic: "spatial, tactile & perceptual",
      headingTail: "computing.",
      subheading:
        "Each piece examines how software architecture, hardware perception, and human ergonomics converge into an intuitive real-world interface.",
      playingPreview: "Playing Preview",
      hoverDemo: "Hover for Demo",
      videoShowcase: "Video Showcase",
      artifactLabel: "ARTIFACT",
      roleLabel: "Role",
      outcomeLabel: "Verified Outcome",
      openCaseStudy: "Open Case Study",
      liveDemo: "Live Demo ↗",
    },
    archive: {
      sectionLabel: "Complete Exhibition Ledger",
      headingPrefix: "All",
      headingSuffix: "works & prototypes.",
      colNo: "No.",
      colProject: "Project",
      colDomain: "Domain",
      colYear: "Year",
      colOpen: "Open",
      previewPlate: "PREVIEW PLATE",
      readCaseStudy: "Read Case Study",
    },
    practice: {
      sectionLabel: "Practice, Track Record & Craft",
      headingLead: "Connecting human mental models with",
      headingItalic: "software & embodied machines.",
      headingTail: "",
      subheading:
        "From graduate research in vision-driven haptics to production XR architectures and agile cross-functional leadership.",
      portraitCaptionLeft: "FIG. 01 — SHAWN GAO",
      portraitCaptionRight: "SPATIAL HCI PROTOTYPING",
      academicLabel: "Academic Foundation",
      chronologyKicker: "Industry & Teaching Record",
      chronologyHeading: "Production engineering & mentorship.",
      fullResume: "Full Resume PDF",
      relatedWork: "Related Work:",
      matrixKicker: "Capability Matrix",
      matrixHeading: "Select a discipline to inspect demonstrated works.",
      projectsCountSuffix: "PROJECTS",
      disciplineLabel: "DISCIPLINE",
      coreStackLabel: "Core Stack & Instruments",
      evidencedLabel: "Evidenced In Portfolio",
    },
    caseStudy: {
      back: "Back to Portfolio",
      prev: "Prev",
      next: "Next",
      caseStudyTag: "CASE STUDY",
      role: "Role",
      timeline: "Timeline & Context",
      outcome: "Verified Outcome",
      directReel: "Direct Demo Reel",
      youtubeWalkthrough: "YouTube Walkthrough",
      muted: "Muted",
      soundOn: "Sound On",
      playVideo: "Play Video Showcase",
      problemFraming: "Problem Framing",
      keyTakeaways: "Key Engineering & Design Takeaways",
      hardwareStack: "Hardware & Actuation Stack",
      techMethods: "Technologies & Methods",
      launchDemo: "Launch Live Demo",
      watchYoutube: "Watch on YouTube",
      sourceRepo: "Source Repository",
      overviewHeading: "Overview & System Context",
      contributionsHeading: "Role, Architecture & Contributions",
      artifactsHeading: "Design & Engineering Artifacts",
      clickZoom: "Click image to inspect",
      nextCaseStudy: "Next Case Study",
    },
    contact: {
      sectionLabel: "Initiate Collaboration",
      headingLead: "Let’s build the next",
      headingItalic: "meaningful",
      headingTail: "interface.",
      body: "Open to conversations around HCI engineering, full-stack product design & development, spatial computing, and Physical AI product roles.",
      directEmail: "Direct Email",
      copy: "Copy",
      copied: "Copied",
      resumePdf: "Resume PDF",
      directNote: "Direct Note",
      opensMail: "Opens Mail Client",
      emailLabel: "Your Email",
      emailPlaceholder: "name@company.com",
      topicLabel: "Topic",
      topicPlaceholder: "Role, Project, or Collaboration",
      messageLabel: "Message",
      messagePlaceholder: "Share context about your team, product, or idea...",
      composeBtn: "Compose Email",
      composedBtn: "Draft Opened in Mail Client",
      returnTop: "Return to Top",
    },
    command: {
      placeholder: "Search projects, technologies (Unity, visionOS, YOLO-v5, React)...",
      sectionsHeader: "Sections & Actions",
      downloadResume: "Download Resume",
      copyEmail: "Copy Email",
      emailCopied: "Email Copied",
      darkSurface: "Dark Surface",
      lightSurface: "Light Surface",
      caseStudiesHeader: "Case Studies",
      noMatchPrefix: "No matching projects for",
      footerTitle: "SHAWN.REALITY — QUICK INDEX",
      footerEsc: "ESC TO CLOSE",
    },
  },
  zh: {
    nav: {
      indexBtn: "快速索引",
      cvBtn: "简历",
      resumePdf: "下载简历 PDF",
      switchToDark: "切换至深色模式",
      switchToLight: "切换至浅色模式",
      switchLangLabel: "Switch to English",
    },
    hero: {
      portfolioTag: "个人作品集",
      archiveTag: "作品档案 2022–2025",
      greeting: "你好，我是",
      iamPrefix: "我是一名",
      typedRoles: [
        "HCI 全栈开发者",
        "全栈设计师",
        "Physical AI 产品经理",
      ] as readonly string[],
      keywords: [
        { label: "VR / AR / MR", target: "work" },
        { label: "具身智能 Physical AI", target: "practice" },
        { label: "人机协同交互 HRI", target: "work" },
        { label: "空间计算", target: "work" },
        { label: "计算机视觉与力反馈", target: "work" },
        { label: "全栈系统工程", target: "archive" },
      ] as readonly { label: string; target: string }[],
      bio: "连接人类意图、软件系统架构与智能机器——将空间计算、触觉硬件与具身智能领域的前沿复杂技术，转化为直观、可靠且富有体验张力的真实产品。",
      ctaWork: "浏览精选作品",
      ctaCv: "查看简历 PDF",
      scrollCue: "向下浏览",
      transitionBridge: "交互终端 → 作品展陈",
      cliPlaceholder: "输入命令，或按 / 唤醒终端...",
      cliReady: "已索引 10 项作品 · 输入 help 或选择快捷命令",
    },
    canvas: {
      figLabel: "FIG. 00 // 计算拓扑场",
      modelLabel: "三自由度运动学矩阵",
      orbiting: "操控中",
      dragHint: "拖拽 · 旋转",
      reset: "重置",
      modeHybrid: "混合",
      modeAscii: "ASCII",
      modeDot: "点阵",
    },
    work: {
      sectionLabel: "精选项目展陈",
      headingLead: "五项代表性系统实践，横跨",
      headingItalic: "空间、触觉与感知",
      headingTail: "计算。",
      subheading:
        "每个项目都探索软件工程架构、硬件感知与人因工学如何融汇为直觉自然的交互体验。",
      playingPreview: "正在播放预览",
      hoverDemo: "悬停预览演示",
      videoShowcase: "视频案例展示",
      artifactLabel: "过程稿",
      roleLabel: "担任角色",
      outcomeLabel: "项目成果",
      openCaseStudy: "阅读完整案例",
      liveDemo: "在线体验 ↗",
    },
    archive: {
      sectionLabel: "完整项目索引",
      headingPrefix: "全部",
      headingSuffix: "项作品与原型。",
      colNo: "编号",
      colProject: "项目名称",
      colDomain: "所属领域",
      colYear: "年份",
      colOpen: "查看",
      previewPlate: "快速预览",
      readCaseStudy: "阅读案例研究",
    },
    practice: {
      sectionLabel: "实践理念、履历与能力",
      headingLead: "将人类认知模型与",
      headingItalic: "软件及智能机器",
      headingTail: "相连接。",
      subheading:
        "从视觉驱动触觉反馈科研起步，延伸至生产级 XR 系统架构、全栈产品落地与跨学科敏捷协作。",
      portraitCaptionLeft: "图 01 — SHAWN GAO",
      portraitCaptionRight: "空间人机交互原型测试",
      academicLabel: "教育背景",
      chronologyKicker: "行业经历与教学实践",
      chronologyHeading: "一线工程实践与跨学科指导。",
      fullResume: "完整简历 PDF",
      relatedWork: "关联项目：",
      matrixKicker: "能力矩阵",
      matrixHeading: "选择专业维度，查看对应落地作品。",
      projectsCountSuffix: "项作品",
      disciplineLabel: "核心维度",
      coreStackLabel: "技术栈与核心工具",
      evidencedLabel: "作品集落地佐证",
    },
    caseStudy: {
      back: "返回作品集",
      prev: "上一个",
      next: "下一个",
      caseStudyTag: "案例研究",
      role: "担任角色",
      timeline: "时间与合作背景",
      outcome: "核心成果",
      directReel: "本地实机演示",
      youtubeWalkthrough: "YouTube 完整演示",
      muted: "静音中",
      soundOn: "已开声音",
      playVideo: "播放演示视频",
      problemFraming: "问题定义",
      keyTakeaways: "核心设计与工程亮点",
      hardwareStack: "硬件与执行器栈",
      techMethods: "技术栈与方法",
      launchDemo: "打开在线体验",
      watchYoutube: "前往 YouTube 观看",
      sourceRepo: "查看源码仓库",
      overviewHeading: "项目背景与系统概览",
      contributionsHeading: "角色定位、架构与核心贡献",
      artifactsHeading: "设计与工程过程稿",
      clickZoom: "点击图片放大检视",
      nextCaseStudy: "下一篇案例研究",
    },
    contact: {
      sectionLabel: "发起联系",
      headingLead: "一起打造下一个",
      headingItalic: "有温度、有深度",
      headingTail: "的交互产品。",
      body: "欢迎围绕 HCI 全栈工程、全栈产品设计与研发、空间计算以及 Physical AI 产品经理相关机会与创意合作展开交流。",
      directEmail: "直达邮箱",
      copy: "复制",
      copied: "已复制",
      resumePdf: "简历 PDF",
      directNote: "快速留言",
      opensMail: "将调用本地邮件客户端",
      emailLabel: "您的邮箱",
      emailPlaceholder: "name@company.com",
      topicLabel: "主题",
      topicPlaceholder: "岗位沟通、项目合作或技术交流",
      messageLabel: "留言内容",
      messagePlaceholder: "欢迎介绍您的团队、产品方向或合作想法...",
      composeBtn: "生成邮件草稿",
      composedBtn: "已打开邮件客户端",
      returnTop: "返回顶部",
    },
    command: {
      placeholder: "搜索项目名称或技术栈（Unity、visionOS、YOLO-v5、React）...",
      sectionsHeader: "页面导航与快捷操作",
      downloadResume: "下载简历 PDF",
      copyEmail: "复制邮箱地址",
      emailCopied: "已复制邮箱",
      darkSurface: "切换深色模式",
      lightSurface: "切换浅色模式",
      caseStudiesHeader: "全部案例研究",
      noMatchPrefix: "未找到匹配项目：",
      footerTitle: "SHAWN.REALITY — 快速索引",
      footerEsc: "按 ESC 关闭",
    },
  },
};

export function getLocalizedProjects(lang: Language): Project[] {
  if (lang === "en") return projects;
  return projects.map((project) => {
    const tr = projectTranslationsZh[project.id];
    return tr ? { ...project, ...tr } : project;
  });
}

export function getPortfolioContent(lang: Language) {
  return {
    navLinks: lang === "zh" ? navLinksZh : navLinks,
    domainFilters: lang === "zh" ? domainFiltersZh : domainFilters,
    identity: lang === "zh" ? identityZh : identity,
    projects: getLocalizedProjects(lang),
    experienceTimeline: lang === "zh" ? experienceTimelineZh : experienceTimeline,
    educationEntries: lang === "zh" ? educationEntriesZh : educationEntries,
    capabilityPillars: lang === "zh" ? capabilityPillarsZh : capabilityPillars,
    copy: uiCopy[lang],
  };
}
