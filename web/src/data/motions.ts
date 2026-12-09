import { getAccentPreset, getStyleById } from './styles'

export type MotionCategory =
  | '入场与布局'
  | '卡片与光效'
  | '按钮与触感'
  | '文字与数字'
  | '加载与 AI 态'
  | '背景与大屏'

export const MOTION_CATEGORIES: MotionCategory[] = [
  '入场与布局',
  '卡片与光效',
  '按钮与触感',
  '文字与数字',
  '加载与 AI 态',
  '背景与大屏'
]

export interface MotionItem {
  id: string
  code: string
  title: string
  englishTitle: string
  category: MotionCategory
  badge: string
  duration: string
  easing: string
  inspiration: string
  summary: string
  scenario: string
  cssSnippet: string
  prompt: string
  verifyChecks: string[]
}

export const MOTION_ITEMS: MotionItem[] = [
  /* ================= 1. 入场与布局（01–04） ================= */
  {
    id: 'floating-drawer',
    code: '01',
    title: '右侧悬浮抽屉滑入',
    englishTitle: 'Floating Drawer Slide',
    category: '入场与布局',
    badge: '浮层过渡',
    duration: '0.28s',
    easing: 'cubic-bezier(.22,.9,.28,1)',
    inspiration: 'SpecCraft · 全局浮层规范',
    summary: '四周留缝 10px、20px 圆角悬浮卡片，使用平滑减速曲线从右侧滑入，兼具空间呼吸感与速度感。',
    scenario: '详情查看、表单配置、日志上下文与层叠二级面板。',
    cssSnippet: `.drawer {
  position: fixed;
  top: 10px; right: 10px; bottom: 10px;
  width: min(580px, calc(100vw - 20px));
  border-radius: 20px;
  background: var(--surface);
  border: 1px solid var(--line);
  transform: translateX(calc(100% + 28px));
  transition: transform .28s cubic-bezier(.22,.9,.28,1);
  visibility: hidden;
}
.drawer.on { visibility: visible; }
.drawer.show { transform: none; }`,
    prompt: `请按“右侧悬浮抽屉动效”实现详情与配置面板：
- 抽屉距顶部、右侧、底部各保留 10px 缝隙，背景使用 var(--surface)，边框 var(--line)，配 --shadow-lg。
- 使用 transform: translateX(calc(100% + 28px)) 到 none 的过渡，时长 0.28s、缓动曲线 cubic-bezier(.22,.9,.28,1)。
- 注意：不要使用 requestAnimationFrame 触发 .show，请用 setTimeout 16ms 或直接状态挂载，并确保最上层抽屉 class 命名为 .is-top。`,
    verifyChecks: [
      '抽屉四周留缝 10px 且入场后完整停在终点位置',
      '最上层状态类名使用 .is-top，Esc 逐层关闭不连带误关'
    ]
  },
  {
    id: 'stagger-list',
    code: '02',
    title: '列表交错渐显入场',
    englishTitle: 'Staggered List Reveal',
    category: '入场与布局',
    badge: '节奏编排',
    duration: '0.24s + 45ms/项',
    easing: 'cubic-bezier(.16,1,.3,1)',
    inspiration: 'Magic UI · Animated List',
    summary: '新列表或筛选结果更新时，行项以 45ms 步进延迟从微下方轻柔上浮渐显，建立清晰的视觉阅读顺序。',
    scenario: '通知中心、日志流更新、任务队列展开与搜索结果刷新。',
    cssSnippet: `@keyframes staggerIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}
.stagger-item {
  animation: staggerIn .24s cubic-bezier(.16,1,.3,1) both;
  animation-delay: calc(var(--idx, 0) * 45ms);
}`,
    prompt: `请为列表项添加“交错渐显入场”动画：
- 使用 @keyframes staggerIn，必须同时写明 from（opacity:0; translateY(8px)）与 to（opacity:1; transform:none）终点状态，并加上 animation-fill-mode: both。
- 每行通过内联 CSS 变量 --idx 叠加 45ms 步进延迟（上限控制在第 8 项以内，避免长列表等待过久）。`,
    verifyChecks: [
      'keyframe 同时具备 from 与 to，无头截屏不滞留透明起点',
      '交错总时长控制在 450ms 内，不拖慢高频操作'
    ]
  },
  {
    id: 'morphing-card',
    code: '03',
    title: '共享元素卡片原地展开',
    englishTitle: 'Morphing Card Expand',
    category: '入场与布局',
    badge: '空间连续性',
    duration: '0.26s',
    easing: 'cubic-bezier(.22,1,.36,1)',
    inspiration: 'Motion Primitives · Morphing Dialog',
    summary: '卡片点击后在同一容器语境下平滑展开详情内容并浮现操作栏，保留用户对页面位置的心理锚点。',
    scenario: '看板卡片速览、规则摘要展开编辑、快速回复面板。',
    cssSnippet: `.morph-shell {
  border: 1px solid var(--line);
  background: var(--surface);
  border-radius: 14px;
  transition: box-shadow .26s cubic-bezier(.22,1,.36,1), border-color .22s ease;
}
.morph-shell.expanded {
  border-color: var(--brand-line);
  box-shadow: var(--shadow-lg);
}`,
    prompt: `请实现“共享元素卡片原地展开”交互：
- 收起态仅显示摘要行与核心状态胶囊；点击卡片后在同一位置平滑展开完整细节与底部操作栏，并高亮边框为 var(--brand-line)。
- 展开内容入场写齐 from/to 动画，并提供明确的“收起”次级按钮，收起后保持原摘要状态不丢失。`,
    verifyChecks: [
      '收起态信息简洁，展开后平滑出现操作区且不产生页面横向跳动',
      '支持一键收起并保留原始表单/选中状态'
    ]
  },
  {
    id: 'smooth-accordion',
    code: '04',
    title: 'Grid 0fr→1fr 丝滑折叠',
    englishTitle: 'Smooth Grid Accordion',
    category: '入场与布局',
    badge: '自适应高度',
    duration: '0.24s',
    easing: 'cubic-bezier(.25,.8,.25,1)',
    inspiration: 'Rauno Craft · Zero-JS Height',
    summary: '利用 CSS Grid 的 grid-template-rows: 0fr → 1fr 过渡实现任意动态高度内容的零抖动丝滑展开。',
    scenario: '表单高级配置折叠区、FAQ 问答、思维链步骤详情收放。',
    cssSnippet: `.acc-panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .24s cubic-bezier(.25,.8,.25,1);
}
.acc-panel.open { grid-template-rows: 1fr; }
.acc-inner { overflow: hidden; min-height: 0; }`,
    prompt: `请使用纯 CSS Grid 实现未知高度的丝滑手风琴折叠：
- 外层容器使用 display: grid; grid-template-rows: 0fr; 展开态切换为 1fr，过渡时长 0.24s。
- 内部包裹层设置 overflow: hidden; min-height: 0;，禁止用写死 max-height: 999px 的卡顿做法。`,
    verifyChecks: [
      '展开与收起动画线性跟手，无尾部等待延迟',
      '内容高度变化后无需硬编码像素值即可完整显示'
    ]
  },

  /* ================= 2. 卡片与光效（05–08） ================= */
  {
    id: 'border-beam',
    code: '05',
    title: '流光描边卡片',
    englishTitle: 'Border Beam Card',
    category: '卡片与光效',
    badge: '主题流光',
    duration: '4.5s linear infinite',
    easing: 'linear',
    inspiration: 'Magic UI · Border Beam',
    summary: '一束沿卡片圆角边缘平滑巡航的高亮光弧，只占 1.5px 描边宽度，温和提示正在运行中的重要任务或 AI 能力区。',
    scenario: 'AI 重点推荐卡片、实时运行中任务容器、核心能力入口。',
    cssSnippet: `@keyframes beamSpin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
.beam-card { position: relative; border-radius: 14px; padding: 1.5px; overflow: hidden; }
.beam-runner {
  position: absolute; left: 50%; top: 50%; width: 200%; height: 200%;
  background: conic-gradient(from 0deg, transparent 74%, var(--brand) 90%, var(--brand-2, var(--brand)) 100%);
  animation: beamSpin 4.5s linear infinite;
}`,
    prompt: `请实现“流光描边卡片（Border Beam）”：
- 外层容器 padding 1.5px + overflow: hidden；底层旋转层用 conic-gradient（从 transparent 到 var(--brand) 与 var(--brand-2)），@keyframes 写齐 0deg -> 360deg；内层主体盖住中心并用 background: var(--surface) 与 border-radius 对齐。
- 保持卡片内文字与按钮清晰对比度，支持随时暂停/切换流光状态。`,
    verifyChecks: [
      '流光严格贴合圆角边缘游走，不遮挡内部文字与控件',
      '在深色与浅色风格下均使用 var(--brand) 自动变色'
    ]
  },
  {
    id: 'spotlight-card',
    code: '06',
    title: '鼠标跟随聚光灯卡片',
    englishTitle: 'Pointer Spotlight Card',
    category: '卡片与光效',
    badge: '指针感知',
    duration: '实时跟随 / 0.2s 淡出',
    easing: 'ease-out',
    inspiration: 'Aceternity UI · Spotlight',
    summary: '鼠标在卡片表面移动时，底层柔和径向光斑随指针坐标实时移动，赋予平面卡片细腻的触控质感。',
    scenario: '特性介绍 Bento 网格、风格/模板画廊卡片、仪表盘快捷入口。',
    cssSnippet: `.spot-card {
  position: relative; overflow: hidden;
  background: var(--surface); border: 1px solid var(--line);
}
.spot-glow {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), var(--brand-ring), transparent 72%);
  transition: opacity .2s ease;
}`,
    prompt: `请实现“鼠标跟随聚光灯卡片”：
- 监听 onMouseMove 更新容器内的 --mx 与 --my CSS 变量，通过径向渐变 radial-gradient(240px circle at var(--mx) var(--my), var(--brand-ring), transparent 72%) 渲染光斑。
- 光斑层必须设置 pointer-events: none，且悬停离开时平滑降为 opacity: 0。`,
    verifyChecks: [
      '鼠标移动光斑丝滑跟手，无点击拦截问题',
      '光斑颜色引用 var(--brand-ring)，不喧宾夺主'
    ]
  },
  {
    id: 'tilted-3d-card',
    code: '07',
    title: '3D 透视跟手倾斜卡片',
    englishTitle: 'Tilted 3D Perspective Card',
    category: '卡片与光效',
    badge: '空间纵深',
    duration: '0.18s ease-out',
    easing: 'cubic-bezier(.22,1,.36,1)',
    inspiration: 'React Bits · Tilted Card',
    summary: '根据指针偏离卡片中心的矢量计算克制的 ±6° 3D 旋转与微浮起，移出后柔和回正。',
    scenario: '会员权益卡、实体设备映射卡、精品模板封面展示。',
    cssSnippet: `.tilt-wrap { perspective: 900px; }
.tilt-body {
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .18s cubic-bezier(.22,1,.36,1);
  transform-style: preserve-3d;
}`,
    prompt: `请实现克制的“3D 透视跟手倾斜卡片”：
- 父容器设置 perspective: 900px，卡片内计算鼠标相对中心的偏移比例，最大旋转角度限制在 ±6deg 以内，避免 B 端界面晃眼。
- 鼠标离开时将 --rx / --ry 归零并平滑过渡回正。`,
    verifyChecks: [
      '旋转角度克制（≤6°），文字在倾斜时仍清晰无锯齿',
      '移出卡片后立即平滑归位'
    ]
  },
  {
    id: 'ai-box-stream',
    code: '08',
    title: 'AI 智能光晕卡片（.ai-box）',
    englishTitle: 'AI Gradient Surface Box',
    category: '卡片与光效',
    badge: 'AI 识别态',
    duration: '1.0s pulse 光标',
    easing: 'ease-in-out',
    inspiration: 'SpecCraft · 原型实测组件',
    summary: '使用主题语义变量渐变底与细描边打造柔和智能识别区，搭配呼吸光标呈现正在推理/摘要生成的 AI 结论。',
    scenario: 'AI 诊断建议、智能摘要生成、自动巡检结论输出。',
    cssSnippet: `.ai-box {
  border: 1px solid var(--ai-line, var(--brand-line));
  background: linear-gradient(135deg, var(--ai-a, var(--brand-bg)), var(--ai-b, var(--surface)));
  border-radius: 14px;
  padding: 16px 18px;
}
.typing::after { content: "▍"; animation: pulse 1s infinite; color: var(--brand); }`,
    prompt: `请使用 .ai-box 风格打造 AI 洞察模块：
- 容器采用 linear-gradient(135deg, var(--ai-a), var(--ai-b)) 与 1px var(--ai-line) 描边、14px 圆角（全部用语义变量，确保深色模式同样通透）。
- 标题行配 var(--brand) sparkle 图标；生成过程中展示脉动光标，完成后平滑收起光标并给出明确操作按钮。`,
    verifyChecks: [
      '背景与描边完全由 --ai-a / --ai-b / --ai-line 控制，深浅色均可读',
      '重放输出完成后自动隐藏光标并恢复可执行按钮'
    ]
  },

  /* ================= 3. 按钮与触感（09–12） ================= */
  {
    id: 'magnetic-button',
    code: '09',
    title: '磁吸微反馈按钮',
    englishTitle: 'Magnetic Micro-Button',
    category: '按钮与触感',
    badge: '物理吸附',
    duration: '0.22s',
    easing: 'cubic-bezier(.22,1,.36,1)',
    inspiration: 'Motion Primitives · Magnetic',
    summary: '指针靠近或悬停按钮时，按钮本体产生最多 5px 的轻柔磁吸位移，松开后弹性回中，大幅提升高频点击愉悦感。',
    scenario: '悬浮操作钮、核心 CTA、工具栏快速触发按钮。',
    cssSnippet: `.mag-btn {
  transform: translate3d(var(--tx, 0px), var(--ty, 0px), 0);
  transition: transform .22s cubic-bezier(.22,1,.36,1), box-shadow .18s ease;
}`,
    prompt: `请实现“磁吸微反馈按钮”：
- 悬停时根据指针距按钮中心偏移量计算 --tx / --ty（最大位移严格限制在 ±5px 内），离开后归零。
- 保留原按钮的键盘 focus-visible 轮廓与按下微沉效果。`,
    verifyChecks: [
      '位移幅度克制（≤5px），不影响相邻控件布局',
      '鼠标离开即刻归零复位'
    ]
  },
  {
    id: 'shimmer-cta',
    code: '10',
    title: '流光扫光主操作按钮',
    englishTitle: 'Shimmer Sweep CTA',
    category: '按钮与触感',
    badge: '高光反馈',
    duration: '2.6s',
    easing: 'ease-in-out',
    inspiration: 'Magic UI · Shimmer Button',
    summary: '在标准主按钮表面周期性掠过一道半透明斜向高光带，突出全屏唯一主行动点而无需增加饱和度噪点。',
    scenario: '开局合成、立即发布、AI 一键生成等全屏唯一主操作。',
    cssSnippet: `@keyframes btnShimmer {
  from { transform: translateX(-140%) skewX(-20deg); }
  to { transform: translateX(240%) skewX(-20deg); }
}
.btn-shimmer { position: relative; overflow: hidden; }
.btn-shimmer::after {
  content: ""; position: absolute; inset: 0 auto 0 0; width: 42%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.32), transparent);
  animation: btnShimmer 2.6s ease-in-out infinite;
}`,
    prompt: `请为主操作按钮增加“流光扫光”微动效：
- 在 .btn.primary 上追加 overflow: hidden，伪元素绘制 42% 宽度的半透明白色倾斜高光带，@keyframes 明确从 translateX(-140%) 到 translateX(240%)。
- 严格遵循每屏至多一个主强调按钮原则，次级按钮禁止使用扫光。`,
    verifyChecks: [
      '高光不遮挡按钮文字，斜切动画平滑不卡顿',
      '与主按钮原有渐变底、按下位移兼容'
    ]
  },
  {
    id: 'spring-controls',
    code: '11',
    title: '弹性开关、滑动分段与滑块',
    englishTitle: 'Spring Switch & Segmented Pill',
    category: '按钮与触感',
    badge: '触感控件',
    duration: '0.20s',
    easing: 'cubic-bezier(.3,1.3,.5,1)',
    inspiration: 'SpecCraft · 原型触感规范',
    summary: 'Switch 圆钮带轻微过冲弹性曲线，分段控件激活指示滑块平滑横移，滑动条实时渲染主题色轨道进度。',
    scenario: '规则启停、时间维度切换、阈值与采样率调节。',
    cssSnippet: `.switch::after {
  transition: left .18s cubic-bezier(.3,1.3,.5,1);
}
.seg-slider-bg {
  transition: transform .22s cubic-bezier(.22,1,.36,1), width .22s cubic-bezier(.22,1,.36,1);
}
.slider {
  background: linear-gradient(to right, var(--brand) var(--p), var(--line) var(--p));
}`,
    prompt: `请按高触感微交互规范实现控制元件组：
- Switch 开关（36×21px）圆钮使用 cubic-bezier(.3,1.3,.5,1) 轻微过冲弹性过渡。
- 分段控件（.seg）激活白卡背景滑块采用 0.22s 平滑位移；滑动条通过 --p 变量动态填充左侧主题色轨道。`,
    verifyChecks: [
      '开关切换具备轻量弹性反馈，分段切换白色卡片丝滑跟随',
      '滑块轨道颜色使用 var(--brand) 与 var(--line)'
    ]
  },
  {
    id: 'button-progress-toast',
    code: '12',
    title: '微压按钮与异步进度 Toast 闭环',
    englishTitle: 'Async Button to Toast Loop',
    category: '按钮与触感',
    badge: '反馈闭环',
    duration: '0.14s 微压 / 0.25s Toast',
    easing: 'cubic-bezier(.22,.9,.28,1)',
    inspiration: 'SpecCraft · 异步交互规范',
    summary: '主按钮按下产生 0.5px 物理微沉；异步操作先展示进度条与“正在执行…”禁用态，完成后弹出深色 Toast 确认。',
    scenario: '表单保存、配置下发、批量导入、报告生成。',
    cssSnippet: `.btn:active { transform: translateY(.5px); }
@keyframes tin {
  from { opacity: 0; transform: translateY(10px) scale(.97); }
  to { opacity: 1; transform: none; }
}
.prog i { transition: width .2s ease; background: linear-gradient(90deg, var(--brand-2, var(--brand)), var(--brand)); }`,
    prompt: `请为异步操作建立完整的“过程 + 结果”交互闭环：
- 触发后立即禁用按钮并展示“正在下发…”，同步推进 .prog 进度条。
- 完成后恢复按钮并弹出底部居中 .toast（@keyframes tin 必须写齐 from 与 to 终点状态）。`,
    verifyChecks: [
      '异步执行中防止重复点击，进度推进清晰可见',
      '完成后 Toast 正常弹出并支持自动消隐'
    ]
  },

  /* ================= 4. 文字与数字（13–16） ================= */
  {
    id: 'number-ticker',
    code: '13',
    title: '等宽数字平滑滚动计数',
    englishTitle: 'Tabular Number Ticker',
    category: '文字与数字',
    badge: '数据张力',
    duration: '0.65s',
    easing: 'cubic-bezier(.16,1,.3,1)',
    inspiration: 'Magic UI · Number Ticker',
    summary: 'KPI 数值变更时通过缓动插值快速滚动至目标值，严格开启 tabular-nums 保证每位数字等宽对齐、左右零抖动。',
    scenario: '监控大盘指标切换、筛选后汇总数刷新、收益与流量统计卡。',
    cssSnippet: `.ticker-val {
  font: 700 32px/1.15 var(--mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.025em;
  color: var(--ink);
}`,
    prompt: `请实现“等宽数字平滑滚动计数器（Number Ticker）”：
- 目标值变化时使用缓动函数（easeOutCubic，约 600ms）插值过渡到新数值（支持整数与保留 1 位小数）。
- 强制启用 font-variant-numeric: tabular-nums 与等宽字体 var(--mono)，防止数字滚动过程中发生左右横向抖动。`,
    verifyChecks: [
      '数值滚动时前后位数对齐，容器宽度零抖动',
      '支持随时切换不同目标值并平滑衔接'
    ]
  },
  {
    id: 'text-shimmer',
    code: '14',
    title: '思考态流光文字',
    englishTitle: 'Text Shimmer Sweep',
    category: '文字与数字',
    badge: 'AI 思考态',
    duration: '1.8s linear infinite',
    easing: 'linear',
    inspiration: 'Motion Primitives · Text Shimmer',
    summary: '一束高对比亮光从弱灰文字中平稳扫过，用最轻量的视觉语言表达“正在推理 / 检索日志 / 分析上下文”。',
    scenario: 'AI 思考标题、工具检索状态、长耗时任务等待提示。',
    cssSnippet: `@keyframes textShimmer {
  from { background-position: 200% center; }
  to { background-position: -200% center; }
}
.text-shimmer {
  background: linear-gradient(90deg, var(--ink-3) 35%, var(--ink) 50%, var(--ink-3) 65%);
  background-size: 250% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: textShimmer 1.8s linear infinite;
}`,
    prompt: `请实现“思考态流光文字（Text Shimmer）”：
- 使用 background-clip: text 搭配 linear-gradient(90deg, var(--ink-3) 35%, var(--ink) 50%, var(--ink-3) 65%)，@keyframes 从 200% 到 -200% 匀速循环。
- 完成后切回静态 var(--ink-2) 文本，不可一直保持高对比动画干扰阅读。`,
    verifyChecks: [
      '浅色与深色风格下均使用 --ink / --ink-3 保证扫光波峰清晰可见',
      '支持切换“思考中 / 已完成”状态'
    ]
  },
  {
    id: 'text-scramble',
    code: '15',
    title: '字符解码揭示动效',
    englishTitle: 'Text Scramble Decode',
    category: '文字与数字',
    badge: '极客字符',
    duration: '0.48s',
    easing: 'stepped decode',
    inspiration: 'Motion Primitives · Text Scramble',
    summary: '文本更新或悬停触发时，字符依次从随机符号收敛定格为真实文案，适合安全状态切换、密钥生成与版本标题展示。',
    scenario: '密钥生成、安全状态切换、模块标题交互彩蛋。',
    cssSnippet: `.scramble-line {
  font-family: var(--mono);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.01em;
}`,
    prompt: `请实现克制的“字符解码揭示动效（Text Scramble）”：
- 切换文案或点击触发时，从左向右逐步锁定真实字符，尚未锁定的位置短时随机显示等宽符号集，总耗时控制在 480ms 内。
- 结束时必须清理定时器，保证最终文本 100% 准确且可复制选中。`,
    verifyChecks: [
      '解码时长短促利落（≤500ms），不遮挡或延迟关键信息阅读',
      '定时器在卸载或重复触发时正确清理'
    ]
  },
  {
    id: 'typewriter-stream',
    code: '16',
    title: 'AI 流式逐字输出与中断',
    englishTitle: 'Streaming Typewriter & Stop',
    category: '文字与数字',
    badge: '流式生成',
    duration: '32ms / chunk',
    easing: 'linear chunk',
    inspiration: 'BeautifulUI · Streaming Text',
    summary: '模拟分片流式文本吐出并跟随青绿/主题色呼吸光标，支持生成中随时点击“停止输出”保留已生成内容。',
    scenario: 'AI 问答气泡、自动周报生成、根因诊断报告流式输出。',
    cssSnippet: `@keyframes cursorBlink {
  from { opacity: 1; }
  to { opacity: .2; }
}
.stream-caret {
  display: inline-block; width: 6px; height: 14px; vertical-align: -2px; margin-left: 3px;
  border-radius: 2px; background: var(--brand); animation: cursorBlink .75s alternate infinite;
}`,
    prompt: `请实现支持随时中断的“AI 流式逐字输出”：
- 以 2~4 字分片递增渲染回答正文，尾部跟随 var(--brand) 呼吸光标。
- 输出过程中显示“停止生成”次按钮，点击后立刻冻结已输出文本并隐藏光标；输出完成后自动展示“重放”与“复制”操作。`,
    verifyChecks: [
      '点击“停止生成”立即停止定时器并完整保留当前已吐出文字',
      '光标颜色跟随 var(--brand)，输出完毕自动消失'
    ]
  },

  /* ================= 5. 加载与 AI 态（17–20） ================= */
  {
    id: 'ai-thought-pulse',
    code: '17',
    title: 'AI 推理波纹与步骤展开',
    englishTitle: 'AI Thought Trace Steps',
    category: '加载与 AI 态',
    badge: '思维链',
    duration: '0.24s 展开 / 1.4s 脉冲',
    easing: 'cubic-bezier(.22,1,.36,1)',
    inspiration: 'BeautifulUI · Thinking Trace',
    summary: '展示 AI 思考链的进行中脉冲节点、已完成对勾与耗时标注，支持一键折叠细节只留总结标题。',
    scenario: 'Agent 工具调用过程、多步排障追踪、自动化任务流水线。',
    cssSnippet: `.thought-dot {
  width: 8px; height: 8px; border-radius: 50%; flex: none;
  background: var(--brand);
  box-shadow: 0 0 0 4px var(--brand-ring);
}`,
    prompt: `请实现“AI 推理步骤轨迹（Thought Trace）”：
- 头部显示汇总状态（如“已完成 3 步研判 · 用时 1.8s”）与折叠箭头，支持默认收起或展开。
- 每个步骤节点配 8px 正圆状态点（进行中带 --brand-ring 呼吸光圈，已完成显示 --ok 对勾）与右对齐等宽耗时。`,
    verifyChecks: [
      '步骤节点圆点严格固定宽高不拉伸，支持展开/收起切换',
      '步骤状态（进行中/完成）对比鲜明'
    ]
  },
  {
    id: 'multi-loaders',
    code: '18',
    title: '多形态极简加载器',
    englishTitle: 'Multi-Variant Minimal Loaders',
    category: '加载与 AI 态',
    badge: '4 态切换',
    duration: '1.1s–1.4s',
    easing: 'ease-in-out',
    inspiration: 'LDRS & BeautifulUI · Loading State',
    summary: '内置点阵矩阵（Grid）、三点跃动（Dots）、轨道环（Orbit）与音律波纹（Bars）四种克制加载器，一键切换适配不同尺寸场景。',
    scenario: '按钮内嵌加载、表格局部刷新、AI 响应前置等待、空画布启动。',
    cssSnippet: `@keyframes dotBounce {
  from { transform: translateY(0); opacity: .4; }
  to { transform: translateY(-5px); opacity: 1; }
}
@keyframes orbitSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`,
    prompt: `请实现一套轻量级“多形态加载器（点阵 / 三点 / 轨道 / 波形）”：
- 全部使用纯 CSS/SVG 实现，主色统一引用 var(--brand)，无需引入 Lottie 或外部图标包。
- 所有 @keyframes 写齐 from 与 to，搭配等宽计时器（tabular-nums）呈现等待过程。`,
    verifyChecks: [
      '4 种加载形态切换流畅，均使用 var(--brand) 随全站风格变色',
      '尺寸小巧克制，可直接嵌入按钮或卡片空态'
    ]
  },
  {
    id: 'skeleton-shimmer',
    code: '19',
    title: 'Skeleton 骨架屏柔光切换',
    englishTitle: 'Skeleton Shimmer Loading',
    category: '加载与 AI 态',
    badge: '加载占位',
    duration: '1.5s',
    easing: 'ease-in-out',
    inspiration: 'SpecCraft · 无闪烁骨架屏',
    summary: '与真实卡片严格对齐的骨架占位条，使用极柔和的横向扫光过渡，数据就绪后平滑切换为真实内容不跳版。',
    scenario: '列表首屏加载、抽屉异步详情拉取、统计图表数据刷新。',
    cssSnippet: `@keyframes skelSweep {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
.skel-bar {
  background: linear-gradient(90deg, var(--fill) 25%, var(--hover) 50%, var(--fill) 75%);
  background-size: 220% 100%;
  animation: skelSweep 1.5s ease-in-out infinite;
}`,
    prompt: `请为异步面板配备“对齐结构骨架屏”：
- 骨架占位条高度、间距与真实卡片保持 1:1 对齐，切换真实态时界面总高度不产生突兀跳变。
- 扫光使用 var(--fill) 与 var(--hover) 渐变，保证浅色与深色模式都温和不刺眼。`,
    verifyChecks: [
      '加载态与真实态容器高度一致，切换不引起页面布局抖动',
      '支持在面板内一键切换“加载中 / 已就绪”对照'
    ]
  },
  {
    id: 'pulse-tabular-kpi',
    code: '20',
    title: '状态呼吸灯与告警波纹环',
    englishTitle: 'Status Pulse & Alert Ring',
    category: '加载与 AI 态',
    badge: '状态监测',
    duration: '1.6s',
    easing: 'ease-out',
    inspiration: 'SpecCraft · 实时心跳规范',
    summary: '在线状态使用克制圆点呼吸，严重告警配备外扩波纹环提示优先级，状态圆点严格锁定正圆尺寸防止被 Flex 压扁。',
    scenario: '系统在线心跳、紧急故障条、服务节点健康探针。',
    cssSnippet: `@keyframes beaconRing {
  from { transform: scale(1); opacity: .65; }
  to { transform: scale(2.4); opacity: 0; }
}
.beacon-dot { width: 8px; height: 8px; flex: 0 0 8px; border-radius: 50%; position: relative; }
.beacon-dot::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: currentColor; animation: beaconRing 1.6s ease-out infinite; }`,
    prompt: `请实现“状态呼吸灯与告警波纹环”：
- 圆点必须设置固定宽高与 flex: 0 0 auto 防止被 Flex 挤压成椭圆。
- 正常状态用 --ok，告警扩散环用 --error，波纹伪元素写齐 scale(1)->scale(2.4) 与 opacity .65->0。`,
    verifyChecks: [
      '在任意窄容器内状态圆点保持正圆，不被压扁',
      '波纹扩散平滑，不遮挡右侧文字内容'
    ]
  },

  /* ================= 6. 背景与大屏（21–24） ================= */
  {
    id: 'dark-bigscreen',
    code: '21',
    title: '独立深色数字大屏模式',
    englishTitle: 'Fullscreen Dark Command Screen',
    category: '背景与大屏',
    badge: '大屏模式',
    duration: '全屏沉浸 + Esc 退出',
    easing: 'cubic-bezier(.22,1,.36,1)',
    inspiration: 'SpecCraft · 数字大屏例外规范',
    summary: '深海暗底叠加双径向光晕、玻璃边框面板与渐变标题字，支持全屏进入与按 Esc 键返回，主界面仍保持当前主题不变。',
    scenario: '值班室监控大屏、领导汇报演示、实时态势总览。',
    cssSnippet: `.bigscreen {
  background: radial-gradient(1200px 700px at 20% 0%, var(--bs-glow-1) 0%, transparent 60%),
              radial-gradient(900px 600px at 90% 100%, var(--bs-glow-2) 0%, transparent 55%),
              var(--bs-bg);
}
.bigscreen h1 {
  background: linear-gradient(90deg, var(--bs-title-1), var(--bs-title-2));
  -webkit-background-clip: text; color: transparent;
}`,
    prompt: `请实现独立“数字大屏”全屏模式：
- 使用主题专属变量 --bs-bg、--bs-glow-1、--bs-glow-2、--bs-line 渲染深色玻璃态大屏。
- 右上角提供“退出大屏”按钮并接入 Esc 栈支持一键退出，主界面不混用大屏深色块。`,
    verifyChecks: [
      '点击可进入全屏数字大屏，实时时钟秒级跳动',
      '按下 Esc 键或退出按钮能干净返回原页面'
    ]
  },
  {
    id: 'aurora-bg',
    code: '22',
    title: '极光流动渐变氛围背景',
    englishTitle: 'Aurora Ambient Backdrop',
    category: '背景与大屏',
    badge: '氛围画布',
    duration: '8s alternate infinite',
    easing: 'ease-in-out',
    inspiration: 'Aceternity & React Bits · Aurora',
    summary: '两组低饱和度柔和光斑在容器底层缓慢交错漂移，为 Hero 首屏、AI 工作台顶栏或登录引导区注入轻量呼吸感。',
    scenario: '产品首页 Hero 底景、AI 生成等待画布、空状态引导背景。',
    cssSnippet: `@keyframes auroraFloat {
  from { transform: translate(-8%, -6%) scale(1); }
  to { transform: translate(10%, 8%) scale(1.14); }
}
.aurora-orb {
  filter: blur(28px); opacity: .55;
  animation: auroraFloat 8s ease-in-out alternate infinite;
}`,
    prompt: `请实现克制的“极光流动渐变背景（Aurora）”：
- 在容器底层放置两个模糊径向光斑（使用 var(--brand) 与 var(--brand-2) 的低透明度），通过缓慢的 translate + scale 交替漂移。
- 严格控制透明度（≤0.35）与 pointer-events: none，保证前景文字始终拥有极高对比度。`,
    verifyChecks: [
      '前景标题与按钮在极光漂移过程中对比度依然清晰',
      '动画柔和不抢眼，不触发页面滚动条抖动'
    ]
  },
  {
    id: 'edge-fade-marquee',
    code: '23',
    title: '双侧渐隐无限跑马灯',
    englishTitle: 'Edge-Fade Infinite Marquee',
    category: '背景与大屏',
    badge: '画廊走马灯',
    duration: '16s linear infinite',
    easing: 'linear',
    inspiration: 'MotionSites & Magic UI · Marquee',
    summary: '左右边缘通过 CSS mask-image 自然渐隐融于背景，内部胶囊或特性卡片无缝循环横移，鼠标悬停时即刻暂停便于阅读。',
    scenario: '官网能力标签墙、支持集成的系统矩阵、模板亮点轮播。',
    cssSnippet: `@keyframes marqueeScroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.marquee-mask {
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}
.marquee-track:hover { animation-play-state: paused; }`,
    prompt: `请实现“双侧渐隐无限跑马灯（Edge-Fade Marquee）”：
- 外层容器使用 mask-image 在左右两侧 12% 区域自然透明渐隐，适配任意深浅背景色无需硬编码遮罩色。
- 内部渲染两份相同列表并从 translateX(0) 到 translateX(-50%) 无缝衔接；添加 :hover { animation-play-state: paused } 方便用户悬停查看。`,
    verifyChecks: [
      '首尾拼接处无跳帧或空白断层',
      '鼠标悬停立即暂停滚动，移开恢复'
    ]
  },
  {
    id: 'animated-beam',
    code: '24',
    title: '系统架构节点流光连线',
    englishTitle: 'Animated Architecture Beam',
    category: '背景与大屏',
    badge: '数据流向',
    duration: '2.2s linear infinite',
    easing: 'linear',
    inspiration: 'Magic UI · Animated Beam',
    summary: '用 SVG stroke-dashoffset 在输入源、处理引擎与输出端之间描绘连续流动的脉冲信号光束，直观表达数据与事件流向。',
    scenario: '日志采集链路图、AI Agent 管道编排、Webhook 投递拓扑。',
    cssSnippet: `@keyframes beamDash {
  from { stroke-dashoffset: 64; }
  to { stroke-dashoffset: 0; }
}
.beam-flow {
  stroke: var(--brand); stroke-width: 2; stroke-dasharray: 10 22;
  animation: beamDash 1.6s linear infinite;
}`,
    prompt: `请实现“系统架构节点流光连线（Animated Beam）”：
- 使用两层 SVG 曲线叠加：底层为 var(--line) 静态导轨线，上层为 var(--brand) 虚线通过 stroke-dashoffset 动画沿路径稳定流动。
- 支持一键切换正向/暂停流向，节点卡片使用 var(--surface) 与 1px var(--line) 保持整体轻盈一致。`,
    verifyChecks: [
      '流动光束精确沿贝塞尔曲线轨迹行进，端点对齐卡片中心',
      '深浅主题与线框风格下线条清晰可读'
    ]
  }
]

export function getMotionById(id?: string | null): MotionItem | undefined {
  if (!id) return undefined
  return MOTION_ITEMS.find((item) => item.id === id)
}

export function buildMotionPrompt(
  item: MotionItem,
  styleId: string,
  accentId?: string
): string {
  const style = getStyleById(styleId)
  const accent = getAccentPreset(style, accentId)

  return `请为当前界面实现动效「${item.code} ${item.title}（${item.englishTitle}）」：

## 一、实现要求与参数
${item.prompt}

- **推荐时长与曲线**：\`${item.duration}\` · \`${item.easing}\`
- **适用场景**：${item.scenario}

## 二、当前视觉风格对齐（${style.name} · ${accent.name}）
- 主色变量统一使用 \`var(--brand)\`（${accent.brand}）、表面 \`var(--surface)\`、边框 \`var(--line)\`、文字 \`var(--ink)\` / \`var(--ink-2)\`，禁止写死单一色值。
- 严格遵守动画防坑规则：所有 \`@keyframes\` 必须同时写出 \`from\` 与 \`to\` 终点状态并配合 \`both\`；不要依赖 \`requestAnimationFrame\` 触发入场类名；尊重 \`prefers-reduced-motion: reduce\`。

## 三、核心 CSS 参考
\`\`\`css
${item.cssSnippet}
\`\`\`

## 四、改完自检项
${item.verifyChecks.map((c) => `- [ ] ${c}`).join('\n')}`
}
