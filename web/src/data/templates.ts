import { buildEffectiveTokensCss, getAccentPreset, getStyleById } from './styles'

export type TemplateId =
  | 'list-detail-workbench'
  | 'ops-monitoring-dashboard'
  | 'ai-copilot-workspace'
  | 'rule-config-form'
  | 'settings-rbac-center'
  | 'workflow-approval-kanban'

export interface TemplateSpecItem {
  id: TemplateId
  code: string
  title: string
  englishTitle: string
  category: '列表与工作台' | '运营数据看板' | 'AI 原生工作台' | '策略与规则表单' | '系统与权限' | '流程审批'
  summary: string
  scenario: string
  highlights: string[]
  modules: string[]
  layoutSpec: string[]
  interactionSpec: string[]
  guardrails: string[]
  verifyChecks: string[]
}

export const PAGE_TEMPLATES: TemplateSpecItem[] = [
  {
    id: 'list-detail-workbench',
    code: '01',
    title: '经典列表与详情工作台',
    englishTitle: 'List & Detail Workbench',
    category: '列表与工作台',
    summary:
      '高频 B 端核心作业骨架：统一筛选条（无筛选自动隐藏重置与条件条）、规范 TableRowActions 操作列、点击主名称/整行滑出右侧悬浮抽屉、多选批量操作条。',
    scenario: '工单管理、告警策略中心、订单台账、客户 CRM、资产清单与任务调度页',
    highlights: ['无筛选隐藏重置条', 'TableRowActions 规范操作列', '右侧悬浮抽屉详情', '选中态批量操作条'],
    modules: ['统一筛选栏', '批量选中状态条', '紧凑数据表格', '右侧悬浮详情抽屉', '危险操作二次确认'],
    layoutSpec: [
      '顶部仅保留一处模块标识与视图/新建动作，工具栏紧贴表格上方，绝不制造重复大标题或左侧大空白孤立按钮行。',
      '筛选区统一整合关键词搜索、状态与归属系统自绘下拉（CustomSelect）；仅在存在有效筛选条件时展示已选筛选胶囊与“清除全部”，无筛选时完全隐藏且不占高度。',
      '表格表头固定单行不换行，数字与时间列启用 `tabular-nums` 且右对齐，复选框列保持独立固定宽度（42px），超宽时在容器内横向滚动。',
      '详情抽屉采用右侧悬浮形态（四周留缝、不贴边、最高层 class 命名为 `is-top`），内含标题区、摘要属性、变更记录与可选底部操作栏。'
    ],
    interactionSpec: [
      '严格执行 TableRowActions 规范：操作列严禁出现“详情 / 查看”按钮（含更多菜单）；主名称深色加粗，Hover 切换 var(--brand-d) 与 pointer，整行点击排除复选框、Switch、按钮与操作列。',
      '每行最多外露 1 个状态相关主操作（待确认→确认、处理中→恢复、已恢复→复查）+ 1 个高频次操作（复制），转派与删除收纳进 `···` 溢出菜单；删除置于底部分割线下方、标红并走二次确认弹窗。',
      '勾选任意行后，在筛选栏下方出现选中态批量操作条（显示已选数量与批量确认/停用/取消选择），未勾选时不占位。',
      '键盘 Esc 按优先级逐层关闭：自绘下拉 / 溢出菜单 → 二次确认弹窗 → 右侧详情抽屉。'
    ],
    guardrails: [
      '操作列与更多菜单绝对不出现“详情”“查看”按钮。',
      '无筛选条件时，已选条件条与“清除全部”必须隐藏且不留空行。',
      '界面与文案中不出现“演示数据”“模拟数据”字样，列表条数、选中数与筛选结果口径一致。',
      '所有颜色、圆角与阴影均通过语义 CSS 变量（`--brand` / `--surface` / `--panel` / `--line` / `--ink`）驱动，实时响应 15 套风格与深色模式。'
    ],
    verifyChecks: [
      '无筛选状态下页面不显示已选条件条与重置按钮；选择系统/状态后出现单项 `×` 与“清除全部”，单项取消不清空其他条件',
      '表格操作列无“详情/查看”按钮，外露操作 ≤2，主次操作视觉有清晰区分，`···` 菜单底部危险项标红且触发二次确认',
      '点击主名称或行空白区可滑出右侧悬浮详情抽屉；点击复选框与启停 Switch 不误触抽屉',
      '勾选多行后批量操作条正常出现并可执行批量状态变更'
    ]
  },
  {
    id: 'ops-monitoring-dashboard',
    code: '02',
    title: '运营与监控数据看板',
    englishTitle: 'Operations & Metrics Dashboard',
    category: '运营数据看板',
    summary:
      '全口径可追溯的数据概览页：4 列等宽 KPI 卡片（含迷你折线与等宽数字）、带对象筛选与边界钳制 Tooltip 的柱状趋势图、中心紧挨居中的环形分布图与紧凑最近动态列表。',
    scenario: '系统稳定性监控、业务大盘、运营转化看板、网关 SLA 巡检与资源容量总览',
    highlights: ['4 列 KPI + 迷你折线', '对象筛选 + 不越界 Tooltip', '中心紧挨居中环形图', '单行紧凑最近动态'],
    modules: ['全局时间与对象筛选', '4 列 KPI 指标卡', '24 小时趋势柱状图', '集群健康环形分布图', '最近事件紧凑列表'],
    layoutSpec: [
      '4 列 KPI 卡片使用 `grid-template-columns: repeat(4, minmax(0, 1fr))`（窄屏自动折为 2 列），避免长数字撑破网格；每张卡片含语义图标块、口径说明、主指标数值（`tabular-nums`）与迷你折线 `.spark`。',
      '主体分析区采用 7:5 或 1.55fr : 1fr 双栏卡片：左侧为带标题、动态口径副标题与右侧自绘对象筛选下拉的柱状趋势图；右侧为节点健康环形分布图。',
      '环形图中心数字与小字说明必须整体居中紧挨着（数字在上、说明在下，绝不上下分离），与右侧垂直居中的图例（色点 + 名称 + 右对齐等宽计数）成对呈现。',
      '底部放置“最近关键事件”紧凑单行列表，每行固定单行不折行，超长摘要省略并带原生 `title`，状态点严格设置 `flex: 0 0 7px` 防止被拉伸。'
    ],
    interactionSpec: [
      '柱状图切换对象筛选（全部系统 / 核心交易系统 / 支付网关 / 订单中心）后，图表副标题、4 张 KPI 指标、柱高与环形图分布及最近动态同步联动更新，保持前后数据口径 100% 自洽。',
      '柱状图悬浮 Tooltip 固定展示三部分：① 图表主体（对象名 · 指标名）② 时间桶 ③ 数值（带单位）及多系统拆解；坐标严格钳制在图表容器 `.bc` 内，悬浮首/中/尾柱均不飘出卡片。',
      '横轴固定只标 5 个刻度（头、1/4、中、3/4、尾），最高峰值柱以 `--error` 高亮，悬浮柱体提供明显亮度反馈。',
      '环形图每个扇区与右侧图例均支持悬浮联动高亮，并显示“分类 + 数量 + 精确占比%”。'
    ],
    guardrails: [
      '所有图表必须有明确标题与统计口径（统计范围 + 时间窗口），禁止无标题裸图。',
      '指标数值与图表总计、环形图扇区总和严格由同一份底层明细计算得出，不写死互相矛盾的假涨幅。',
      '无样本时间桶显示“— / 暂无样本”，不伪造为 0；状态圆点与小图标禁止被 Flex 拉伸变形。'
    ],
    verifyChecks: [
      '切换对象筛选下拉后，KPI 数值、柱状图副标题与柱高、环形图总数与占比同步变化且口径一致',
      '柱状图悬浮首、中、尾三根柱子时，Tooltip 完整留在图表容器内部，不遮挡上方 KPI 卡片',
      '环形图中心数字与说明紧挨居中，悬浮扇区或图例可展示精准占比',
      '最近动态列表每行单行截断无折行，时间与数值右对齐且状态圆点为正圆'
    ]
  },
  {
    id: 'ai-copilot-workspace',
    code: '03',
    title: 'AI 智能助手工作台',
    englishTitle: 'AI Copilot Workspace',
    category: 'AI 原生工作台',
    summary:
      '面向真实业务排障与分析的三栏 AI 协作台：左侧历史会话栏、中央流式对话流（含思考过程折叠、工具调用状态、流式输出与消息操作条、底部 Prompt 输入框）及右侧上下文证据卡片。',
    scenario: '智能运维排障 Copilot、企业知识问答助手、数据分析 Agent 与工单辅助研判台',
    highlights: ['左侧历史会话切换', '思考链折叠 + 工具调用态', '流式输出与随时中断', '右侧实时上下文证据卡'],
    modules: ['会话历史侧栏', 'ThoughtChain 思考过程', '工具调用状态胶囊', '流式消息与操作条', '上下文证据检视栏'],
    layoutSpec: [
      '采用经典三栏协作布局：左栏（236px）为新建会话按钮与历史会话紧凑列表；中栏为主对话流与吸底 Sender 输入框；右栏（288px）为当前会话关联的上下文证据与指标卡片。',
      '在窄屏或平板视口下，左右辅助栏可优雅收起或切换为顶部紧凑切换标签，保证中央对话区始终具备舒适阅读宽度与输入体验。',
      '思考过程（ThoughtChain）默认支持展开/折叠，清晰展示耗时、步骤状态点与工具调用（如检索日志、比对变更记录、查询慢 SQL）结果摘要。',
      '底部 Prompt 输入区整合快捷建议指令胶囊、模型/模式选择、发送与流式生成中的“停止生成”按钮。'
    ],
    interactionSpec: [
      '点击左侧不同历史会话时，中央对话记录、思考步骤、工具调用轨迹与右侧上下文证据卡同步切换；点击“新建会话”即刻进入空白引导态（含推荐追问 Prompt）。',
      '输入自定义问题或点击推荐追问发送后，先展示思考链与工具调用状态推进，再启动流式逐字输出；生成过程中可随时点击“停止生成”保留已输出片段。',
      '每条 AI 回复下方提供轻量操作条：一键复制回答、重新生成、点赞/点踩反馈（互斥切换状态）以及一键定位到右侧对应证据卡片（高亮闪烁提示）。',
      '点击右侧证据卡片上的引用条目，可展开查看完整日志片段或配置 Diff，做到结论可溯源。'
    ],
    guardrails: [
      '流式输出动效克制平滑，使用 CSS 明确终点关键帧，不闪烁跳动；停止生成后立即清理定时器，无内存泄漏。',
      'AI 气泡、思考链卡片与右侧证据区全面采用语义变量（`--surface` / `--surface-2` / `--brand-bg` / `--line`），在深色专业与 Linear 暗夜风格下不出现刺眼白块。',
      '回复与引用证据全部采用真实中文排障与业务分析语境，绝不出现“模拟回复/演示数据”字样。'
    ],
    verifyChecks: [
      '切换左侧历史会话与新建会话时，对话流与右侧证据卡片同步切换',
      '思考过程支持折叠/展开，工具调用状态清晰可读',
      '发送新问题触发流式输出，支持中途点击“停止生成”并保留已输出内容',
      '点击 AI 回复中的引用标记可高亮右侧对应证据卡，点赞/复制交互正常'
    ]
  },
  {
    id: 'rule-config-form',
    code: '04',
    title: '规则配置与渐进展开表单页',
    englishTitle: 'Rule & Progressive Form Page',
    category: '策略与规则表单',
    summary:
      '严格践行信息层级与表单重排规范的配置页：顶部实时摘要态、“如果（触发条件）/ 则（执行动作）”双区逻辑分组、条件联动渲染字段、默认折叠高级配置区与唯一底部主操作栏。',
    scenario: '告警通知策略、自动化路由规则、审批流条件配置、风控策略编排与 Webhook 集成页',
    highlights: ['顶部实时摘要态', '如果 / 则 双区逻辑分组', '条件开关联动渲染', '默认折叠高级区 + 唯一主操作'],
    modules: ['策略摘要与模式切换', '如果 · 触发条件区', '则 · 执行动作与升级联动', '默认折叠的高级与集成区', '唯一底部主操作栏'],
    layoutSpec: [
      '顶部配备自然语言摘要卡片，实时汇总当前规则的“如果…则…”语义、生效范围与未保存变更状态；支持在“编辑已有策略（默认摘要态）”与“新建策略（默认展开编辑）”之间切换。',
      '主体编辑区严格按业务逻辑拆分为左右双栏（窄屏上下堆叠）：左区为「如果 · 触发条件」（监控指标、统计窗口、阈值与比较符、生效系统范围），右区为「则 · 执行动作」（通知通道、接收组、自动升级策略开关）。',
      '条件联动字段（如开启“超时未响应自动升级”后才出现的等待时长与升级接收人；或通道选择 Webhook 时才出现的签密 Header）仅在前置条件生效后渲染，未开启时不渲染无效灰置输入框。',
      '高级配置（抑制去重窗口、静默时段、外部工单系统集成）默认折叠；同一层级同类折叠面板互斥展开（打开 B 自动收起 A），收起后保留摘要不丢已选值。'
    ],
    interactionSpec: [
      '严格遵守主操作唯一原则：整页仅在底部主操作栏提供 1 个高强调主按钮（保存策略），子面板内的“收起 / 应用范围”均采用中性次级样式。',
      '修改任意字段后，顶部自然语言摘要实时更新，底部主操作栏自动显示未保存变更提示并激活“还原修改”与“保存策略”；保存执行带过程反馈（“正在校验并下发…”→ Toast 确认）。',
      '提供即时表单校验（例如规则名称为空、阈值为非正数或 Webhook 地址格式不合法时，在对应字段下方给出清晰红色校验说明并阻止提交）。',
      '所有下拉框统一使用全站自绘 CustomSelect，绝不使用浏览器原生下拉。'
    ],
    guardrails: [
      '严禁将条件字段与动作字段平铺成一条长表单，必须清晰拆分为“如果”与“则”双区。',
      '未开启的前置条件不得渲染占位灰置输入框；高级配置与外部集成默认折叠。',
      '同一页面只存在一个高强调主按钮，不出现多个竞争型主按钮。'
    ],
    verifyChecks: [
      '切换“已有配置”默认收起为顶部摘要态，切换“新建配置”默认展开全部必填项',
      '开启/关闭“超时未响应自动升级”时，等待时长与升级负责人字段按条件真实渲染或卸载',
      '互斥展开“生效系统范围”与“高级与集成配置”时，打开其一自动收起另一项且不丢失已选值',
      '空名称或非法阈值点击“保存策略”出现内联错误提示；合法保存给出过程状态与 Toast 反馈'
    ]
  },
  {
    id: 'settings-rbac-center',
    code: '05',
    title: '系统设置与权限角色中心',
    englishTitle: 'Settings & RBAC Center',
    category: '系统与权限',
    summary:
      '左侧分组导航 + 角色权限矩阵勾选 + 脏状态浮动保存条（未修改时彻底隐藏不占位）+ API 密钥创建与撤销二次确认弹窗。',
    scenario: '租户工作区设置、RBAC 角色权限分配、API Token 管理与安全合规开关页',
    highlights: ['左侧分组切换', '权限矩阵勾选', '脏状态 SaveBar', '撤销二次确认'],
    modules: ['左侧分组导航栏', '基础与安全设置区', '角色权限勾选矩阵', 'API 密钥管理表格', '条件出现脏状态保存条'],
    layoutSpec: [
      '采用左 200px 分组导航 + 右主配置区布局；窄屏自动折叠为顶部横向胶囊标签条，保证小屏表单可读。',
      '脏状态保存条（SaveBar）仅在用户修改过任意字段或权限复选框后出现，未修改或保存还原后彻底卸载不占位。',
      'API 密钥表沿用 TableRowActions 紧凑操作规范：外露“复制”与“撤销”，其中撤销标红并走居中二次确认弹窗。'
    ],
    interactionSpec: [
      '切换左侧分组即时切换配置内容并保留未保存脏状态；点击“放弃修改”可一键回滚至上次保存快照。',
      '点击“保存全部设置”展示过程反馈（“正在保存…”）并在完成后收起保存条并弹出 Toast。',
      '新建 API 密钥后立即插入列表首行并给出反馈提示；撤销密钥须在二次确认框点击“确认撤销”。'
    ],
    guardrails: [
      '未发生配置修改时，严禁保留常驻空白或灰置的保存栏占位。',
      '高危撤销操作不得跳过二次确认。'
    ],
    verifyChecks: [
      '勾选或取消任意角色权限后脏状态保存条立即出现；保存或放弃修改后保存条彻底隐藏',
      '点击撤销密钥弹出居中二次确认框，确认后立即移除对应密钥',
      '窄屏视口下左侧导航自动折为横向切换条，无横向滚动溢出'
    ]
  },
  {
    id: 'workflow-approval-kanban',
    code: '06',
    title: '流程审批与任务看板',
    englishTitle: 'Workflow Approval Kanban',
    category: '流程审批',
    summary:
      '支持“看板视图 | 列表视图”无缝切换、4 列状态流转、统一筛选栏（无筛选隐藏重置），点击任务卡滑出右侧审批抽屉实时推进流转。',
    scenario: '发布变更审批、工单流转调度、风控复核看板与研发迭代任务台',
    highlights: ['看板 / 列表双视图', '4 列状态流转', '审批步进抽屉', '实时流转更新'],
    modules: ['统一筛选与视图切换栏', '四阶段状态看板', '可切换规范列表视图', '右侧审批详情抽屉'],
    layoutSpec: [
      '顶部工具栏整合搜索、优先级自绘下拉、条件出现“清除全部”及右侧看板/列表分段控件，不单独浪费一行空操作栏。',
      '看板视图采用 repeat(4, minmax(0, 1fr)) 等宽列，窄屏自动折为单列纵向堆叠；列表视图严格遵守主名称/整行点开详情。',
      '右侧审批抽屉顶部内置 3 步状态进度条，底部固定“驳回申请”与“流转/审批通过”唯一主操作按钮。'
    ],
    interactionSpec: [
      '在“看板视图”点击任意工单卡或在“列表视图”点击主名称，均滑出右侧悬浮抽屉；点击通过或驳回即时更新工单所在阶段列并弹 Toast。',
      '在列表视图内可直接执行单步“转复核 / 通过”主操作；切换视图保持当前筛选条件与工单状态完全同步。'
    ],
    guardrails: [
      '看板列数与列统计角标必须实时与当前筛选结果保持口径一致。',
      '列表视图严禁在操作列放置“详情/查看”按钮。'
    ],
    verifyChecks: [
      '看板与列表双视图切换后筛选结果与工单阶段完全一致',
      '打开工单抽屉点击“流转/审批通过”，工单立即移动至下一列且计数同步更新',
      '清除全部筛选按钮仅在有筛选条件时显示，清空后不占位'
    ]
  }
]

export function getTemplateById(id?: string): TemplateSpecItem {
  return PAGE_TEMPLATES.find((item) => item.id === id) ?? PAGE_TEMPLATES[0]
}

export function buildTemplateStarterPrompt(options: {
  template: TemplateSpecItem
  styleId: string
  accentId: string
  includeTokensCss?: boolean
  extraGlobalRules?: string[]
  techStack?: 'html' | 'react-tailwind' | 'react-antd' | 'vue'
}): string {
  const style = getStyleById(options.styleId)
  const accent = getAccentPreset(style, options.accentId)
  const { template } = options

  const effectiveTokensCss = buildEffectiveTokensCss(style, options.accentId)
  const tokensSection =
    options.includeTokensCss !== false
      ? `\n### 核心视觉变量（tokens.css，已合并当前主题色，严禁硬编码色值）\n\`\`\`css\n${effectiveTokensCss.trim()}\n\`\`\`\n`
      : ''
  const globalRules = (options.extraGlobalRules ?? []).map((r) => r.trim()).filter(Boolean)
  const globalRulesSection = globalRules.length > 0
    ? `\n## Always-On 全局设计铁律（最高优先级）\n${globalRules.map((r, i) => `${i + 1}. ${r}`).join('\n')}\n`
    : ''
  const techStackSection = options.techStack
    ? `\n## 目标技术栈落地约束（${options.techStack}）\n- ${options.techStack === 'html' ? '使用语义化 HTML、原生 CSS 与少量无依赖 JavaScript；避免引入框架运行时。' : options.techStack === 'react-tailwind' ? '使用 React 函数组件与 Tailwind CSS utility classes；状态通过 hooks 管理，避免内联重复样式。' : options.techStack === 'react-antd' ? '使用 React 函数组件与 Ant Design 组件；优先复用 antd tokens/组件，必要时用 CSS Modules 做局部覆盖。' : '使用 Vue 3 Composition API 与单文件组件；状态通过 ref/reactive 管理，模板保持语义清晰.'}\n`
    : ''

  return `你现在担任资深 B 端 UI 设计师与前端架构师，请基于 SpecCraft 整页样板「${template.code} ${template.title}」构建高保真页面原型。

## 一、选定视觉风格与主题色
- **风格体系**：${style.name}（${style.badge} · ${style.isDark ? '深色模式' : '浅色模式'}）
- **当前主题色**：${accent.name}（主色 \`--brand: ${accent.brand}\`，深态 \`--brand-d: ${accent.brandD}\`，浅底 \`--brand-bg: ${accent.brandBg}\`）
- **字体与圆角**：无衬线 ${style.fonts.sans} / 等宽 ${style.fonts.mono}（数字列强制开启 \`tabular-nums\`）；圆角 ${style.spacingSpec.borderRadius}；阴影策略：${style.spacingSpec.shadowStrategy}

### 风格初始化要求
${style.initPrompt}

### 视觉红线（严禁触碰）
${style.forbidden.map((rule) => `- ${rule}`).join('\n')}
${tokensSection}${globalRulesSection}${techStackSection}
## 二、页面骨架与布局规格（${template.title}）
- **适用场景**：${template.scenario}
- **核心模块**：${template.modules.join(' → ')}

### 布局约束
${template.layoutSpec.map((line, i) => `${i + 1}. ${line}`).join('\n')}

## 三、交互行为规范
${template.interactionSpec.map((line, i) => `${i + 1}. ${line}`).join('\n')}

## 四、全局设计红线（00-全局规则）
${template.guardrails.map((line) => `- ${line}`).join('\n')}
- 页面标题只保留一处，严禁在顶栏、标签页与内容区重复出现同层级大标题。
- 所有下拉框统一采用自绘菜单（禁止原生浏览器下拉样式），键盘支持 ↑↓ / Enter / Esc。
- 界面文案与数据按真实产品口径自然呈现，禁止出现“演示数据”“模拟数据”“示例数据”等声明字样。

## 五、交付前自检清单
${template.verifyChecks.map((check) => `- [ ] ${check}`).join('\n')}`
}
