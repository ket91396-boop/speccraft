export interface RescuePrompt {
  id: string
  symptom: string
  title: string
  prompt: string
  tags: string[]
}

/** Copy-ready repair prompts for common prototype quality failures. */
export const RESCUE_PROMPTS: RescuePrompt[] = [
  {
    id: 'remove-ai-flavor',
    symptom: '页面语气冗余，装饰字符干扰信息层级',
    title: '一键去除 AI 味',
    tags: ['内容', '真实感', '视觉'],
    prompt: '请扫描当前页面及其子组件，删除“原型演示、演示数据、模拟数据、示例数据、仅供参考、Lorem ipsum、测试数据1、张三李四”等占位文案，删去解释性废话与无信息装饰 Emoji。改用符合业务上下文的标题、状态、日期、金额和用户称谓；保持数据前后一致，并检查空态、错误态和加载态文案。',
  },
  {
    id: 'page-subtraction',
    symptom: '页面层级过多，操作按钮脱离作用对象',
    title: '做页面减法并归位操作',
    tags: ['页面架构', '操作归位'],
    prompt: '请审查当前页面的信息架构：能用标签页、弹窗或右侧抽屉解决的流程不要新增独立页面；合并重复标题，移除无意义留白；将查询放入筛选区、新建放入列表工具栏、导出放入结果卡片，保证每个操作紧邻其作用对象。只做必要改动并保持现有功能。',
  },
  {
    id: 'compact-table-actions',
    symptom: '表格行操作过多，主次层级不清',
    title: '全站整改表格操作列',
    tags: ['表格', '操作列'],
    prompt: '请扫描当前页面及同类表格：每行只保留 1 个主操作（主色）+ 1 个次操作外露，其余动作统一收进“···”菜单；“查看/详情”优先进入右侧详情抽屉。危险动作放在菜单底部并二次确认，保持键盘访问、焦点态、禁用态与业务功能不变。',
  },
  {
    id: 'dark-mode-white-blocks',
    symptom: '深色主题中出现刺眼白色面板或输入框',
    title: '排查深色模式白块',
    tags: ['深色模式', '主题'],
    prompt: '请在浅色与深色主题下逐层检查页面：找出白色背景、白色边框、硬编码阴影和固定文字色造成的白块或对比失衡，统一改用 --bg、--surface、--surface-2、--panel、--ink、--line 等语义变量。保留层级与可读性，补齐 hover、focus、disabled 和弹窗/抽屉状态。',
  },
  {
    id: 'progressive-form',
    symptom: '条件与动作字段平铺，低频配置打断主流程',
    title: '重排如果则表单并渐进展开',
    tags: ['表单', '渐进展开'],
    prompt: '请将当前表单按“如果（触发条件）/ 则（执行动作）”重排。前置开关未启用时不要渲染无效字段；高级配置、外部集成与低频选项默认折叠，展开后保留摘要；同层只保留一个主操作，并保持校验、键盘和保存逻辑不变。',
  },
  {
    id: 'metric-empty-state',
    symptom: '指标口径与空状态不一致',
    title: '修正数据口径与空状态',
    tags: ['数据口径', '空状态'],
    prompt: '请从同一份底层数据统一计算指标、图表总数、筛选结果和列表计数，补齐统计范围与时间窗口说明。无样本时显示“—”或“暂无样本”，不要补 0；空态应说明原因并给出下一步操作。保持加载、错误、无权限和成功状态文案一致。',
  },
  {
    id: 'remove-placeholder-copy',
    symptom: '页面出现占位文案或不真实的数据口径',
    title: '替换占位文案与数据',
    tags: ['内容', '真实感'],
    prompt: '请扫描当前页面及其子组件，删除“原型演示、演示数据、模拟数据、示例数据、仅供参考、Lorem ipsum、测试数据1、张三李四”等占位文案。改用符合业务上下文的真实感标题、状态、日期、金额和用户称谓；不要添加说明性质的占位提示。保持数据前后一致，并检查空态、错误态和加载态文案。',
  },
  {
    id: 'replace-native-select',
    symptom: '下拉框仍使用原生 select，样式与项目不一致',
    title: '统一接管选择器',
    tags: ['表单', '交互'],
    prompt: '请将当前页面未接管的原生 select 替换为项目统一的 CustomSelect/选择器组件。保留原有选项、默认值、受控状态和表单校验，补齐搜索（如选项较多）、清空、键盘上下选择、Enter 确认、Esc 关闭、禁用和无障碍 aria 属性。确保弹层不被容器裁切。',
  },
  {
    id: 'finish-keyframes',
    symptom: '@keyframes 只有 from，没有稳定终态',
    title: '补齐动画终态',
    tags: ['CSS', '动效'],
    prompt: '请检查当前 CSS/样式中的全部 @keyframes。凡是只有 from 而没有 to 或 100% 的动画，补齐明确且可预测的终态；确认 animation-fill-mode、循环次数、降级和 prefers-reduced-motion 行为。动效应服务于状态反馈，不要新增无意义的跳动或闪烁。',
  },
  {
    id: 'fix-drawer-state',
    symptom: '抽屉用 top 类名表示打开状态，状态语义混乱',
    title: '规范抽屉开合状态',
    tags: ['抽屉', '状态'],
    prompt: '请重构当前抽屉的状态表达：禁止使用 .top 等位置类名表示打开/关闭，改用 is-open/is-visible、data-state="open|closed" 或等价语义状态。统一处理遮罩、ESC 关闭、点击外部、焦点管理、滚动锁定和动画终态；top/right 等类名仅用于布局位置。',
  },
  {
    id: 'tokenize-colors',
    symptom: 'CSS 中硬编码颜色过多，主题难以维护',
    title: '提取颜色设计令牌',
    tags: ['CSS', '主题'],
    prompt: '请扫描当前页面的 CSS/TSX 样式，把大面积重复或语义明确的硬编码色值提取为 CSS 变量。至少建立 surface、text、muted、border、primary、success、warning、danger 等语义令牌，并在组件中使用 var(--token)。保留现有视觉效果，同时补齐暗色或高对比主题的可覆盖入口。',
  },
  {
    id: 'reduce-emoji',
    symptom: '页面装饰性 Emoji 泛滥，视觉噪声较大',
    title: '克制装饰性 Emoji',
    tags: ['视觉', '图标'],
    prompt: '请扫描当前页面的装饰性 Emoji。删除不承担信息的 Emoji，将有语义的状态、导航和操作替换为项目图标组件，并为纯图标按钮补充 aria-label 与 title。保留必要的业务内容字符，确保信息层级、对齐、颜色和可访问性不受影响。',
  },
  {
    id: 'b2b-acceptance',
    symptom: 'B 端页面缺少完整状态与验收细节',
    title: '补齐 B 端交付验收',
    tags: ['B端', '验收'],
    prompt: '请按 B 端产品标准验收当前页面：补齐加载、空态、错误、无权限、成功反馈和禁用态；主操作唯一且靠近作用对象；表格列与筛选条件命名清晰；重要数字使用等宽数字；长文案截断带 title；所有异步按钮防重复提交；键盘 Tab 焦点可见，弹窗/抽屉支持 Esc 关闭。保持现有功能与数据，不添加无关装饰。',
  },
]

export interface B2BMicrocopyStandard {
  category: string
  standard: string
  examples: string[]
}

/** Compact microcopy reference for enterprise/B2B interfaces. */
export const B2B_MICROCOPY_STANDARDS: B2BMicrocopyStandard[] = [
  { category: '按钮', standard: '动词开头，明确对象与结果；同层只保留一个主操作。', examples: ['新建规则', '保存并发布', '导出 CSV'] },
  { category: '成功反馈', standard: '说明动作已完成，必要时给出下一步。', examples: ['已保存', '已发布，可在版本记录中查看', '导出任务已创建'] },
  { category: '错误反馈', standard: '说清发生了什么、影响和可执行的修复动作。', examples: ['保存失败，请检查必填项后重试', '连接超时，请稍后重试'] },
  { category: '空态', standard: '解释暂无结果并提供直接行动，不使用“空空如也”等俏皮话。', examples: ['暂无规则，点击“新建规则”开始配置', '没有匹配结果，请调整筛选条件'] },
  { category: '无权限', standard: '说明缺少的权限与申请路径，不展示不可执行的操作。', examples: ['暂无查看权限，请联系空间管理员申请', '当前角色不能发布版本'] },
  { category: '危险确认', standard: '按“影响范围 + 不可逆后果 + 明确动词”组织确认文案，确认按钮使用确定动词。', examples: ['将删除当前项目下 12 条规则，删除后不可恢复。确认删除规则？', '将停用 3 个生产环境策略，停用后不会再触发通知。确认停用？'] },
  { category: '状态', standard: '使用短词和一致词性，避免同义词混用。', examples: ['运行中', '已暂停', '待审核', '已归档'] },
  { category: '表单', standard: '标签描述输入内容，校验信息给出修改方向。', examples: ['规则名称', '请输入 1–50 个字符', '请选择生效范围'] },
  { category: '时间', standard: '统一格式并尽量提供时区或相对时间语境。', examples: ['2026-12-06 14:30', '刚刚更新', '最近 7 天'] },
]

export default RESCUE_PROMPTS
