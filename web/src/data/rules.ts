export interface RuleModule {
  id: string
  title: string
  category:
    | '交互架构'
    | '核心组件'
    | '通用基础'
    | '表单录入'
    | '导航与布局'
    | '数据展示'
    | '反馈与浮层'
    | '反馈与可视化'
    | '可视化'
    | 'AI 原生'
    | '动效与编码'
    | '交付验收'
    | '可选扩展'
  defaultSelected: boolean
  summary: string
  rules: string[]
  refactorPrompt: string
  createPrompt: string
  verifyChecks: string[]
}

export const RULE_MODULES: RuleModule[] = [
  {
    id: 'arch',
    title: '产品交互架构与页面减法',
    category: '交互架构',
    defaultSelected: true,
    summary: '拒绝“一个功能一个页面”，合并重复标题、把操作归位到上下文栏，严守真实产品口径。',
    rules: [
      '不做“一个功能一个页面”：能用弹窗、抽屉、标签页或下拉解决的功能不新增独立主页面。',
      '一级导航仅放核心模块且数量克制（5–8 项以内）；二级子模块优先通过页内标签页切换。',
      '页面标题只保留一处：顶栏或页头显示模块名后，内容区不再重复放置同级大标题。',
      '操作必须靠近作用对象：查询并入筛选区，新建并入列表工具栏，导出并入结果卡片；禁止保留左侧大片空白、右侧孤立按钮的独立操作行。',
      '删除元素同步清理父容器间距、边框与固定高度，不使用解释性废话填补留白，禁止在界面中滥用装饰性 Emoji。',
      '严禁在页面任何位置出现“原型演示 / 演示数据 / 模拟数据 / 示例数据”声明字样，禁用 Test 1 / Lorem / 张三 假数据；无样本统一显示 —，不得伪造为 0。'
    ],
    refactorPrompt: `请按以下架构与真实感规范重构当前页面：
1. 合并或精简冗余一级页面：短流程改为居中弹窗，详情与较长配置改为右侧悬浮抽屉，二级模块改为页内标签页切换。
2. 删除内容区重复的页面大标题（顶栏已有模块名时直接进筛选或正文），同步清理其父容器多余高度与空白间距。
3. 把孤立在右侧的操作按钮归位到筛选栏、状态栏或对应卡片标题行右侧，不保留左侧空白、右侧仅一两个按钮的独立操作行。
4. 清理所有界面文案中的“演示/模拟/示例”字样、填充留白的解释性废话与装饰性 Emoji，禁用 Test 1 / Lorem / 张三 假数据，无样本统一显示 —。`,
    createPrompt: `为新模块设计页面架构时请严格遵守：
1. 一级导航保持克制（5–8 项以内），二级子功能优先使用页内标签页切换，不额外膨胀导航层级。
2. 顶栏或页头保留模块主标题，内容区直接放筛选区与业务卡片/表格，不重复大标题。
3. 列表“新建 / 导入 / 导出”按钮紧贴对应的工具栏或结果卡片，不单独占据空白整行。
4. 全站按真实线上产品口径呈现：无“演示/模拟/示例”字样、无装饰性 Emoji 堆砌、无敷衍假数据，无样本显示 —。`,
    verifyChecks: [
      '顶栏与内容区没有重复大标题',
      '没有左侧大片留白、右侧仅孤立按钮的空行',
      '所有文案未出现演示/模拟/示例字样、无假数据与多余 Emoji'
    ]
  },
  {
    id: 'form',
    title: '表单重排与渐进展开',
    category: '核心组件',
    defaultSelected: true,
    summary: '按“如果 / 则”业务逻辑分组，条件字段动态出现，默认摘要优先并折叠高级配置。',
    rules: [
      '保留能力不固守字段平铺：当字段表达“如果 / 则 / 例外 / 升级 / 路由”时，明确拆分为“如果（条件）”与“则（动作）”两个分组区块。',
      '条件渲染字段仅在前置开关/选项生效后出现，未启用时不渲染无效或灰置占位输入框。',
      '摘要优先与渐进展开：已有对象抽屉默认展示摘要和关键状态，新建对象默认展开编辑；高级配置、外部集成与长列表默认折叠。',
      '同一抽屉或面板内同类展开选择器最多同时展开一个，打开新的选择器时自动收起其他选择器。',
      '收起后必须保留清晰的已选摘要，不丢失用户已配置状态。',
      '同一层级只能有一个高强调主操作按钮，子面板中的“完成 / 应用 / 收起”使用中性次级样式。'
    ],
    refactorPrompt: `请按“信息层级与表单重排规范”重构当前界面中的表单与配置抽屉：
1. 将平铺的表单字段按业务逻辑重组：条件规则与执行动作拆分为“如果（触发条件）”和“则（执行动作）”两个视觉区块。
2. 把依赖前置开关的字段改为条件渲染：开关未开启时不展示无意义的灰置输入框。
3. 将“高级配置 / 外部集成 / 通知升级”等低频项收入默认折叠的面板，展开与收起后需保留摘要，且同一容器内同类选择器互斥展开。
4. 区分编辑已有配置（默认摘要态）与新建配置（默认展开态）；确保同一层级只有一个高强调主按钮。`,
    createPrompt: `新建配置表单或抽屉时请按以下结构设计：
1. 顶部采用摘要优先布局（编辑态默认折叠细节、新建态默认展开核心项）。
2. 核心配置拆成“如果（条件）”和“则（动作）”两部分，条件联动字段仅在勾选对应开关后动态出现。
3. 高级选项与外部集成统一放到底部折叠区块内，收起后保留摘要。
4. 底部仅保留一个主强调保存按钮，次级操作使用标准中性按钮，校验失败紧贴字段下方显示原因。`,
    verifyChecks: [
      '条件字段在开关关闭时不可见、开启后平滑出现',
      '高级配置默认折叠且收起后保留关键摘要',
      '同类展开器互斥打开，同一层级主按钮唯一'
    ]
  },
  {
    id: 'table',
    title: '表格操作列与行交互契约',
    category: '核心组件',
    defaultSelected: true,
    summary: '禁止“详情/查看”按钮，外露至多 1 主 + 1 次 + ···，主名称与整行触发详情。',
    rules: [
      '操作列禁止出现“详情 / 查看”按钮（含更多菜单内），也不要保留纯详情箭头列；详情通过主名称或整行点击触发，无详情能力的纯展示表不制造虚假入口。',
      '主名称默认使用深色正文加粗（var(--ink)），Hover 切换主题强调色（var(--brand)）并显示手型光标，支持键盘触发；整行 Hover 使用柔和浅底（var(--hover)）。',
      '整行点击必须排除复选框、Switch 开关、输入控件、链接、按钮与操作列区域，避免误触详情。',
      '每行外露至多 1 个主操作 + 1 个高频次操作，其余流转及删除/禁用类危险操作收进末尾 ··· 更多菜单。',
      '三级视觉强制区分：主操作主题强调色、中等字重，次操作使用次级文字色（var(--ink-2)）配中性浅底 Hover，更多按钮为紧凑无边框图标钮（28×28）；危险项置于菜单底部并用细分割线隔开、文字用 var(--error)，点击触发二次确认弹窗。严禁所有操作使用同一颜色。',
      '全站表格统一复用唯一公共操作列组件（如 RowActions），表头与单元格右对齐且单行不换行，超宽表格水平滚动不挤压复选框列。'
    ],
    refactorPrompt: `请扫描当前项目中的所有表格操作列，严格按照统一 RowActions 规范改造：
1. 移除所有操作列与更多菜单里的“详情 / 查看”按钮及纯详情箭头列，改为点击加粗主名称或整行触发详情抽屉（同时排除复选框、Switch、输入框与操作列区域）。
2. 统一提取并复用唯一的公共操作列组件（RowActions）：每行外露最多 1 个主色主操作 + 1 个中性次操作，其余低频操作与危险项收进 ···（28×28）。
3. 危险操作（删除/停用）置于 ··· 菜单底部，上方加细分割线、文字使用 var(--error)，点击走居中二次确认弹窗；状态列已有 Switch 时操作列不重复提供启停按钮。
4. 操作列表头与单元格右对齐且单行不换行，表格超宽时在容器内水平滚动，不挤压或遮挡复选框列。`,
    createPrompt: `开发新列表页面时请遵循表格与操作列契约：
1. 必须复用统一的公共 RowActions 操作列组件，严禁在业务页面手写平行按钮组或放入“详情/查看”按钮。
2. 列表主名称支持键盘 focus 与点击打开详情抽屉；整行点击做好交互控件防误触排除。
3. 外露主操作 ≤ 1 个、高频次操作 ≤ 1 个，溢出项和红色危险操作自动收入 ··· 弹出菜单。`,
    verifyChecks: [
      '全站表格操作列无“详情/查看”字样',
      '每行外露文字操作不超过 2 个且主次颜色区分明确',
      '勾选复选框与切换 Switch 不误触打开详情抽屉'
    ]
  },
  {
    id: 'select',
    title: '全站自绘下拉菜单',
    category: '核心组件',
    defaultSelected: true,
    summary: '全站禁用浏览器原生下拉弹框，统一使用设计体系自绘圆角菜单，层级高于弹窗与抽屉。',
    rules: [
      '所有下拉选择保留原生表单语义与取值契约，但必须由全站统一下拉组件接管弹出自绘菜单，禁止使用浏览器默认下拉弹框。',
      '菜单样式：语义卡片表面（var(--surface)）配圆角与柔和投影，当前项主题色加粗并带对勾，紧贴触发框下方。',
      '空间与滚动：下方空间不足时自动翻转至触发框上方；菜单宽度不小于触发框；高度超过 320px 内部滚动。',
      '键盘无障碍：支持 ↑ / ↓ 移动高亮、Enter / Space 确认、Esc / Tab 收起。',
      '通过顶层 Portal 挂载，确保层级高于抽屉、弹窗与普通气泡，打开下拉时先关闭其他气泡。',
      '仅在窗口尺寸真正变化（width/height 改变）或外部滚动时关闭菜单，禁止在无变化的 resize 事件里误关菜单。'
    ],
    refactorPrompt: `请检查并统一当前项目中的所有下拉框实现：
1. 禁止出现浏览器原生下拉弹框或各页面私自手写的多套下拉 DOM，所有下拉统一接入设计体系的 CustomSelect 自绘菜单组件。
2. 确保弹出菜单通过 Portal 挂载在文档顶层且层级高于抽屉与弹窗，避免在抽屉或弹窗内被 overflow 裁切或遮挡。
3. 检查边界自适应：靠近视口底部时自动向上翻转；高度上限 320px；支持方向键、回车、空格与 Esc 独立关闭。
4. 修复 resize 监听逻辑：仅当视口宽高真实变化时才收起下拉菜单。`,
    createPrompt: `新增下拉筛选或表单选择器时：
1. 直接使用统一封装的自绘 CustomSelect 组件，不要另外编写自定义下拉实现。
2. 下拉选项支持键盘导航、当前项对勾标识、底部自动向上翻转，以及在弹窗内部正常层级展示。`,
    verifyChecks: [
      '弹窗内的下拉菜单在弹窗之上完整显示、不被 overflow 裁剪',
      '位于屏幕底部的下拉能自动向上展开',
      '按 Esc 时先关闭下拉菜单，不会连带关闭外层弹窗'
    ]
  },
  {
    id: 'overlay',
    title: '浮层抽屉、弹窗与 Esc 层级',
    category: '交互架构',
    defaultSelected: true,
    summary: '悬浮留缝抽屉、避免命名冲突、危险操作二次确认、Esc 逐层按序关闭。',
    rules: [
      '右侧悬浮抽屉四周留缝悬浮（不贴死屏幕边缘），支持层叠；最上层状态类名建议使用 is-top（严禁命名为 top，避免与顶部导航栏选择器冲突）。',
      '居中弹窗用于短流程与确认；弹窗内的危险确认使用二次小弹窗，不要叠加大弹窗。',
      'Esc 逐层关闭顺序严格为：下拉菜单 → 气泡 → 弹窗 → 全屏视图 → 最上层抽屉。关下拉时不能连带关闭弹窗或抽屉。',
      '危险操作（删除、覆盖、停用）必须经过二次确认，确认按钮使用实心错误语义色。',
      '异步操作（保存、导出、生成、下发）必须提供加载防连点状态与完成后 Toast 反馈，不可瞬间静默完成。'
    ],
    refactorPrompt: `请规范当前项目的抽屉、弹窗与键盘关闭行为：
1. 将右侧抽屉统一改为四周留缝悬浮形态，抽屉最上层状态类使用 is-top，排查并消除可能与顶栏冲突的选择器。
2. 实现全局 Esc 优先级栈：按下 Esc 一次只关闭最上层浮层（顺序：自绘下拉 → 气泡 → 弹窗 → 全屏视图 → 最上层抽屉）。
3. 核查所有删除/弃用/覆盖操作，补齐居中二次确认弹窗与实心危险确认按钮；为异步动作增加过渡进度态和完成后 Toast 提示。`,
    createPrompt: `构建抽屉与弹窗交互时请遵守：
1. 详情与长表单放右侧悬浮抽屉，短确认放居中弹窗。
2. 所有浮层接入统一 Esc 层级管理，保证按优先级逐层关闭。
3. 涉及删除或不可逆操作必须增加二次确认弹窗，异步提交完成后通过轻提示 Toast 反馈结果。`,
    verifyChecks: [
      '抽屉四周留缝且层叠打开时顶层带稳定激活标识',
      '存在多层浮层时按 Esc 每次只关最上层',
      '危险操作弹出二次确认框且异步操作有 Toast 反馈'
    ]
  },
  {
    id: 'filter',
    title: '筛选自解释与紧凑列表',
    category: '核心组件',
    defaultSelected: true,
    summary: '无中间步骤卡片、无条件时零高度隐藏已选条、单行省略号 + 等宽数字右对齐。',
    rules: [
      '点击列表项可直接完成的筛选立即生效，不增加“确认选择/返回上一步”等冗余中间卡片。',
      '页面内统一使用“筛选”等业务语言，不混用“下钻”“路径”等技术术语。',
      '筛选条件集中在一处展示；无筛选条件时，已选条件条与“清除全部/重置”按钮必须彻底隐藏且不占任何页面高度。',
      '重置单项条件不得清空其他无关筛选；“清除全部”仅在存在至少一项筛选时出现。',
      '紧凑列表默认单行固定行高，超长文本使用 text-overflow: ellipsis 搭配原生 title 显示全称，禁止换行撑高行高。',
      '计数、编号、耗时等数字启用 tabular-nums 并右对齐；状态小圆点必须设固定宽高与 flex: 0 0 auto 防止被 Flex 拉伸。'
    ],
    refactorPrompt: `请按“筛选自解释与紧凑列表”规范优化列表与筛选区域：
1. 合并分散的筛选展示区，去掉多余的中间确认状态卡；当没有任何已选条件时，彻底隐藏已选条件条和“清除全部”按钮，不保留空白占位高度。
2. 统一页面文案为“筛选”，替换“下钻/路径”等实现术语，确保单项取消不影响其他筛选条件。
3. 列表行强制单行固定行高，长文本加省略号与原生 title 提示；所有数值列启用 tabular-nums 右对齐。
4. 给所有状态小圆点与微型图标加上 flex: 0 0 auto 与 min/max 宽高约束，防止被 Flex 挤压成椭圆。`,
    createPrompt: `设计列表筛选与紧凑列表时请遵循：
1. 筛选条选即生效，已选条件条只在有激活条件时出现，清空后零高度隐藏。
2. 列表保持单行固定行高、长文案截断配 title、数字等宽右对齐，状态点严格锁定正圆尺寸不被拉伸。`,
    verifyChecks: [
      '清空所有筛选后已选条与重置按钮完全隐藏不占高度',
      '超长标题单行截断不换行、悬停有原生 title',
      '所有状态点宽高相等、无椭圆变形'
    ]
  },
  {
    id: 'chart',
    title: '图表规范与不越界 Tooltip',
    category: '可视化',
    defaultSelected: true,
    summary: '三段式 Tooltip（主体+时间+数值）且严格夹在图表容器内，无样本显示 — 不补 0。',
    rules: [
      '每张图表必须具备明确标题；跨维度或跨对象汇总图表在卡片标题行右侧提供筛选下拉，选中后同步更新副标题统计范围。',
      '悬浮提示（Tooltip）固定三段内容：① 图表主体（对象/指标名）→ ② 时间或类目 → ③ 带单位数值；汇总类图表需列出分项数量。',
      'Tooltip 必须完整限制在所属图表容器边界内，悬浮最左或最右数据柱时也不得飘出卡片覆盖上方 KPI 或邻近区块。',
      '柱状图横轴最多标约 5 个刻度（头、1/4、中、3/4、尾），悬浮柱子需有亮度高亮。',
      '环形图中心主数字与小字说明必须整体纵向居中紧挨，扇区悬浮显示“名称 + 数量 + 占比”，右侧图例垂直居中对齐。',
      '图表仅使用当前风格的语义色（正常绿、警告橙、错误红、信息蓝、中性灰）；空时间桶与无样本统一显示 —，严禁自动补成 0。'
    ],
    refactorPrompt: `请按全局图表规范排查并修复当前项目中的所有图表：
1. 检查所有柱状图与趋势图的 Tooltip 定位：增加边界钳制逻辑，确保鼠标移到最左侧或最右侧数据柱时，Tooltip 仍完整落在所属图表卡片内部，绝不遮挡上方标题或 KPI 卡。
2. 规范 Tooltip 内容为三段式：第一行图表主体/对象名，第二行时间点，第三行带单位的数值（汇总图列明分项）。
3. 修正柱状图横轴刻度只保留约 5 个关键节点；检查多对象汇总图表标题行右侧是否具备筛选下拉，且选中后同步更新副标题。
4. 检查所有环形图中心文案，确保大数字与小字标签纵向居中紧挨不分离；将所有空时间桶与无样本数值统一渲染为 —，不得补成 0。`,
    createPrompt: `新增图表卡片时请遵守：
1. 卡片标题行左侧展示图表标题与当前范围副标题，右侧放置维度或对象筛选自绘下拉。
2. 柱状图横轴展示约 5 个均匀刻度，悬浮高亮当前柱子，Tooltip 严格夹在图表容器边界内并输出三段式信息。
3. 环形图中心数字与单位紧挨居中，图例与圆环垂直居中对齐；无样本与空时间桶显示 —，不伪造为 0。`,
    verifyChecks: [
      '悬浮图表首/中/尾柱子时 Tooltip 均完整留在图表区域内',
      '切换图表右上角筛选下拉，副标题与数据同步刷新',
      '环形图中心数字与说明紧密居中，空样本显示 — 而非 0'
    ]
  },
  {
    id: 'motion',
    title: '动效终点约束与编码防坑',
    category: '动效与编码',
    defaultSelected: true,
    summary: '过渡 0.12–0.28s，@keyframes 必须写齐 from 与 to，禁止用 rAF 触发入场动画。',
    rules: [
      '交互过渡统一控制在 0.12s – 0.28s 之间，悬停轻反馈、按下微下沉 0.5px，保持克制利落。',
      '所有 CSS @keyframes 入场动画必须显式写清 from 与 to 终点状态（如 animation: xxx .14s both），禁止只写 from 导致无头浏览器截图停在透明态。',
      '禁止依赖 requestAnimationFrame 切换入场动画 class（无头渲染环境下可能不触发），改用 setTimeout 或直接基于状态挂载。',
      '多列等宽网格统一使用 minmax(0, 1fr)，避免内部超长代码块或表格撑破网格。',
      '标签与状态胶囊文字设置 white-space: nowrap; flex: none，防止窄容器把状态徽标挤折行。'
    ],
    refactorPrompt: `请对当前项目的 CSS 动画与布局健壮性做一次全面体检：
1. 检索所有 @keyframes 动画，凡是只写了 from 缺少 to 的，全部补齐终点状态并配合 animation-fill-mode: both，防止截图时停在透明状态。
2. 将用 requestAnimationFrame 触发入场动画的逻辑替换为安全的异步微延迟或状态类名控制。
3. 排查所有多列 Grid 布局，改用 minmax(0, 1fr) 防止子元素撑破容器；为标签、状态胶囊加上 white-space: nowrap 防止折行。`,
    createPrompt: `实现页面动效与响应式网格时请遵守：
1. 过渡时长控制在 120ms–280ms，所有 keyframe 必须同时定义 from 与 to。
2. 多列网格统一使用 minmax(0, 1fr)，胶囊标签强制单行不换行。`,
    verifyChecks: [
      '所有 @keyframes 均显式包含 to 终点状态',
      '窄屏与长文本下多列 Grid 无横向溢出',
      '状态胶囊与按钮文字无折行'
    ]
  },
  {
    id: 'verify',
    title: '交付验收与目视自检',
    category: '交付验收',
    defaultSelected: false,
    summary: '自动化检查行为 + 截图目视检查布局与对齐，零 JS 报错方可交付。',
    rules: [
      '自动化与目视结合：脚本证明“元素存在且行为正常”，截图证明“层级、留白、对齐与尺寸视觉正确”。',
      '控制台零 JS 报错：切换所有导航、标签页、筛选器、弹窗、抽屉与菜单过程中无运行时异常。',
      '视觉巡检重点：无空白独占行、无孤立按钮、无重复大标题、无空容器、无控件溢出、无状态点被拉伸。',
      '删除任何模块或元素后，必须核对对应 DOM 容器和样式留白已一并清理。',
      '交付说明中需明确列明已验证的命令/路径以及未在真实环境手动点测的边界，不编造未检查项。'
    ],
    refactorPrompt: `完成本次 UI 修改后，请先执行完整验收自检再回复我：
1. 确认控制台 JS 报错为 0，所有一级导航、二级标签页、筛选、弹窗、抽屉与表单联动均可正常操作。
2. 逐项排查是否存在：重复大标题、孤立右侧按钮行、清空筛选后占位空行、表格外露超过 2 个操作、下拉被弹窗遮挡、图表 Tooltip 飘出边界、状态点被拉扁、以及“演示/模拟/示例”字样或假数据。
3. 在汇报中明确说明“验证了哪些交互/构建/页面”以及“未验证的边界”，不要笼统宣称全部正常。`,
    createPrompt: `每次功能开发完成后附带验收清单：
1. 构建无 TypeScript 与打包错误，运行时控制台零报错。
2. 逐屏检查无横向滚动溢出、文字折行、假数据文案与浮层遮挡问题，并如实汇报已验证范围。`,
    verifyChecks: [
      '生产构建与类型检查 0 报错',
      '遍历核心页面与交互流程控制台 0 报错',
      '视觉检查无溢出、错位、空容器、遮挡与演示声明字样'
    ]
  },
  {
    id: 'button',
    title: 'Button 按钮矩阵与加载态',
    category: '通用基础',
    defaultSelected: false,
    summary: '主/次/幽灵/激活/危险五级视觉，同区主按钮唯一，异步提交防连点。',
    rules: [
      '同一层级或操作区域最多只允许出现 1 个实底主按钮（.btn.primary），其余并列操作降级为白底次按钮或文字按钮。',
      '危险确认（删除/覆盖/停用）仅在二次确认弹窗内部使用实心红按钮（.btn.danger.solid），列表或工具栏外露仅用红色描边。',
      '触发接口或生成任务的按钮点击后立即进入 disabled + Loading 态，防止重复点击。',
      '随风格呈现自适应形态：Beautiful UI / M3 为 999px 胶囊、Polaris 为 3D 倒角、Carbon 为 0px 直角。'
    ],
    refactorPrompt: `请统一排查并标准化页面中的所有按钮：确保同级主操作唯一，危险按钮区分描边与弹窗内实心确认，异步按钮补齐 Loading 防连点态。`,
    createPrompt: `构建按钮交互区时遵守主按钮唯一、危险动作二次确认及异步加载防重原则。`,
    verifyChecks: ['同级操作栏主按钮不超过 1 个', '异步提交期间按钮禁用防连点']
  },
  {
    id: 'typography',
    title: 'Typography 排版与等宽数字',
    category: '通用基础',
    defaultSelected: false,
    summary: '三级文字层级、全局 tabular-nums 等宽数字对齐与单行省略配 title。',
    rules: [
      '严格区分三级字色：一级正文标题 var(--ink)、二级辅助文案 var(--ink-2)、三级表头/时间戳 var(--ink-3)。',
      '全局数值、计数、耗时、百分比与页码必须开启 font-variant-numeric: tabular-nums，保证纵向或实时刷新时不抖动。',
      '表格与列表单行文本截断使用 text-overflow: ellipsis，并补全原生 title 属性方便悬停看全称。'
    ],
    refactorPrompt: `请排查页面排版：统一三级字色变量，为所有数字与 KPI 指标启用 tabular-nums，并为截断文案补齐原生 title。`,
    createPrompt: `排版遵循三级对比色阶、等宽数字对齐（--mono / tabular-nums）与单行省略规范。`,
    verifyChecks: ['所有统计数字纵向对齐无横向抖动', '超长截断文本悬停显示完整 title']
  },
  {
    id: 'icon-badge',
    title: 'Avatar 头像叠层与 Badge 徽标',
    category: '通用基础',
    defaultSelected: false,
    summary: '协作头像负边距叠层、状态正圆点防拉伸约束与 99+ 数字角标规范。',
    rules: [
      '头像叠层（.av-group）超过 4 人时折叠为 +N 统计圆头像，每个头像带 2px var(--surface) 描边防止粘连。',
      '所有状态小圆点必须设置固定宽高与 flex: 0 0 auto，禁止被 Flex 容器挤压成椭圆。',
      '数字角标（.badge-num）超过 99 时自动显示 99+，0 条未读时隐藏角标不占视觉噪点。'
    ],
    refactorPrompt: `请规范头像组与数字角标：限制头像叠层数量并加 2px 描边隔离，锁定全部状态圆点为正圆，数字超过 99 截断为 99+。`,
    createPrompt: `使用 .av-group 展示协作成员，使用 .badge-num 渲染未读计数并保证状态点严格正圆。`,
    verifyChecks: ['窄容器下状态点保持正圆不扁平', '角标数字 > 99 显示 99+']
  },
  {
    id: 'tag-chip',
    title: 'Tag 状态标签与多色胶囊',
    category: '通用基础',
    defaultSelected: false,
    summary: '四语义浅底深字状态标、8 色粉彩分类胶囊与可清除筛选 Chip。',
    rules: [
      '状态标签强制“浅底 + 同色深字”并设置 white-space: nowrap; flex: none 防止窄列换行。',
      'CRM/数据记录多分类并列展示使用低饱和 8 色粉彩胶囊（.ptag-*），避免单调灰或刺眼高饱和纯色。',
      '可删除筛选 Chip 右侧 × 按钮点击仅清除当前条件，不影响其他已选筛选。'
    ],
    refactorPrompt: `请检查所有 .tag 与 .chip：加上禁止折行保护，多分类场景启用 8 色低饱和粉彩胶囊，状态语义保持浅底深字。`,
    createPrompt: `标签使用 .tag（状态）与 .ptag-*（多分类粉彩），所有胶囊强制单行不折行。`,
    verifyChecks: ['窄容器下状态标签文字不折行', '点击筛选 Chip 关闭钮只移除对应单项']
  },
  {
    id: 'divider-space',
    title: 'Divider 分割线与表面层级',
    category: '通用基础',
    defaultSelected: false,
    summary: '实线/虚线架构分隔、Tonal 明度台阶与 1px 细线环 + 漫反射阴影。',
    rules: [
      '不同设计语言选择对应分隔策略：Beautiful UI 采用 1px dashed 虚线分区、Material 3 靠 Tonal 明度差、Carbon 靠 1px 网格线。',
      '严禁在同一界面混用粗边框与重度大黑阴影；卡片内部分割使用更浅的 var(--line-2)。'
    ],
    refactorPrompt: `请清理界面多余的粗边框与厚重投影，根据当前风格统一为 1px 细线、虚线分区或 Tonal 明度层级。`,
    createPrompt: `遵循 4px 基础间距栅格与风格化分隔线策略构建清晰的表面层次。`,
    verifyChecks: ['无多余粗黑边框与重叠双线']
  },
  {
    id: 'kbd-action',
    title: 'Kbd 快捷键与图标操作按钮',
    category: '通用基础',
    defaultSelected: false,
    summary: '物理键帽质感（⌘K）、28×28 紧凑图标按钮与键盘 focus-visible 焦点环。',
    rules: [
      '快捷键徽标（kbd）采用等宽字体、微立体底边或细描边，提示全局命令面板（⌘K）等效率入口。',
      '工具栏与卡片右上角纯图标按钮统一 28×28 尺寸（.iconbtn），必须提供 aria-label 与原生 title 提示。'
    ],
    refactorPrompt: `请为工具栏纯图标按钮统一 28×28 触控区、补充 aria-label 与 title，并为效率入口加上 kbd 快捷键提示。`,
    createPrompt: `使用 .iconbtn 与 kbd 构建紧凑高效的工具操作栏，保证键盘 Tab 焦点环清晰可见。`,
    verifyChecks: ['所有纯图标按钮均具备 aria-label 与 title', 'Tab 聚焦出现明确焦点环']
  },
  {
    id: 'sidebar-nav',
    title: 'Sidebar 折叠侧栏与分组导航',
    category: '导航与布局',
    defaultSelected: false,
    summary: '220px ↔ 56px 平滑收起图标轨，激活态随风格自适应（悬浮卡/3px蓝条/胶囊）。',
    rules: [
      '侧栏支持一键切换展开（220px）与图标轨收起态（56px），收起态隐藏文字并居中对齐图标。',
      '激活指示随风格自适应：浅色悬浮为白色投影卡片、IBM Carbon 为左侧 3px 实色蓝条、Material 3 为 999px 浅紫胶囊。',
      '一级菜单保持在 5–8 项以内，二级页面收进顶栏下方的标签页。'
    ],
    refactorPrompt: `请为侧栏加上 220px ↔ 56px 折叠能力，检查收起态无文字换行溢出，并让激活项样式与当前风格一致。`,
    createPrompt: `构建可折叠侧栏导航，支持工作区切换器与图标轨模式。`,
    verifyChecks: ['收起侧栏后图标居中且无文字溢出', '激活项视觉随风格准确切换']
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb 面包屑路径',
    category: '导航与布局',
    defaultSelected: false,
    summary: '仅在二级及以下子视图展示，超长路径中间折叠省略，末级加粗不可点击。',
    rules: [
      '顶层一级导航页面不冗余放单个面包屑；仅在进入子级详情或配置页时展示 .crumb。',
      '路径超过 4 级时自动在中间节点展示 … 省略号，最后一级（.cur）加粗且不可点击。'
    ],
    refactorPrompt: `请清理一级页面的多余面包屑，为二级以上页面补齐 .crumb 路径并锁定末级不可点击。`,
    createPrompt: `使用 .crumb 展示清晰的返回路径，支持中间层级折叠与点击返回。`,
    verifyChecks: ['最后一级不可点击且字重更高', '前序层级点击可准确回退']
  },
  {
    id: 'tabs-segmented',
    title: 'Tabs 标签页与 Segmented 分段',
    category: '导航与布局',
    defaultSelected: false,
    summary: '2–6 个二级标签页切换、带计数角标；2–4 项视图模式用 Segmented。',
    rules: [
      '标签页（.tabs / .tabbar）控制在 2–6 项，禁止双层标签页套娃嵌套。',
      '按日/按周/按月、列表/卡片等 2–4 项视图切换优先使用分段控制器（.seg），切换保留已选筛选上下文。'
    ],
    refactorPrompt: `请合并嵌套过深的标签页，将模式切换按钮组统一重构为 .seg 分段控制器。`,
    createPrompt: `二级业务分类用 .tabs/.tabbar，视图切换用 .seg，M3 风格选中项带对勾。`,
    verifyChecks: ['同页无双层嵌套标签页', '切换分段视图不丢失筛选输入']
  },
  {
    id: 'pagination',
    title: 'Pagination 完整分页器',
    category: '导航与布局',
    defaultSelected: false,
    summary: '总数统计、等宽页码、首尾页自动禁用以及联动重置第 1 页的每页条数下拉。',
    rules: [
      '分页器（.pager）必须展示“共 N 条”，页码启用 tabular-nums。',
      '第 1 页禁用上一页、末页禁用下一页；切换每页条数自绘下拉后自动重置回第 1 页并重算总页数。'
    ],
    refactorPrompt: `请规范长列表底部分页器：补齐边界禁用逻辑、总数说明以及切换每页条数自动重置第 1 页。`,
    createPrompt: `在列表底部使用 .pager + CustomSelect 组合实现标准化分页控制。`,
    verifyChecks: ['第 1 页上一页按钮禁用，末页下一页禁用', '修改每页条数后页码重置为 1']
  },
  {
    id: 'steps',
    title: 'Steps 多步流程指示器',
    category: '导航与布局',
    defaultSelected: false,
    summary: '清晰区分已完成（✓）、当前进行中（主题实底光圈）与未开始三态。',
    rules: [
      '已完成步骤显示对勾图标，当前步骤使用主题实底加外光圈（--brand-ring），未开始步骤保持浅灰弱化。',
      '分步表单底部明确提供“上一步 / 下一步”与终步提交按钮。'
    ],
    refactorPrompt: `请统一使用 .stepper 表达多步向导流程，确保三态对比明确且支持上一步回退校验。`,
    createPrompt: `构建向导弹窗或发布流程时使用 .stepper 三态步骤指示器。`,
    verifyChecks: ['已完成、当前、未开始三态清晰区分', '步骤切换按钮边界禁用正常']
  },
  {
    id: 'layout-savebar',
    title: 'Split 主从分屏与 Save Bar',
    category: '导航与布局',
    defaultSelected: false,
    summary: '左侧紧凑索引 + 右侧详情编辑主从分屏，表单发生脏修改时自动浮现 Save Bar。',
    rules: [
      '参考 Shopify Polaris Dirty Save Bar：用户修改配置表单任意字段后自动浮现 .save-bar，提供“放弃”与“保存”两个明确出口。',
      '主从分屏右侧内容随左侧索引切换即时刷新，无需整页跳转。'
    ],
    refactorPrompt: `请为长配置表单接入脏状态监听与 .save-bar 浮层保存栏，点击放弃可准确回滚初始值。`,
    createPrompt: `构建主从配置工作台时使用两栏分屏布局并集成未保存保护 Save Bar。`,
    verifyChecks: ['修改表单触发 Save Bar，放弃后值完全还原且提示条收起']
  },
  {
    id: 'input-number',
    title: 'Input 输入框、校验与数字步进',
    category: '表单录入',
    defaultSelected: false,
    summary: '前后缀槽位、字数统计、紧贴字段下方的错误提示以及防越界 InputNumber 步进器。',
    rules: [
      '校验失败必须在边框标红的同时，紧贴字段下方展示具体可操作的错误原因文案。',
      '数字步进器（InputNumber）显式配置 min/max 边界，到达极限值时禁用对应的 - / + 按钮。',
      '遵循风格原生外观：Carbon 为底线灰底输入，M3 为填充上浮标签，Beautiful UI 为浅灰内嵌输入。'
    ],
    refactorPrompt: `请补全输入框错误提示文案与数字步进器边界禁用状态，消除只变红不给提示的校验体验。`,
    createPrompt: `规范输入框六态视觉与 InputNumber 步进防越界控制。`,
    verifyChecks: ['触发校验失败时字段下方显示明确错误文案', '到达 min/max 后步进按钮自动禁用']
  },
  {
    id: 'choice-controls',
    title: 'Radio / Switch / Slider / Rate',
    category: '表单录入',
    defaultSelected: false,
    summary: '带副标题说明的 .opt 单选卡、多选胶囊、即时 Switch、进度滑块与五星评分。',
    rules: [
      '互斥且需要解释差异的选项优先用 .opt 大单选卡，选中态带主题边框与浅底。',
      'Switch 仅用于无需点击保存即可生效的开关；需提交保存的选项使用 Checkbox 或 Radio。',
      '五星评分（Rate）支持点击打分与文字语义反馈（如“非常满意”）。'
    ],
    refactorPrompt: `请清理误用 Switch 替代 Checkbox 提交的场景，把平铺长单选重构为 .opt 说明卡片。`,
    createPrompt: `根据即时生效 vs 表单提交区分 Switch 与 Checkbox，结合 Slider 与 Rate 丰富配置交互。`,
    verifyChecks: ['单选卡选中态高亮明显', '滑动 Slider 与点击 Rate 实时反馈数值']
  },
  {
    id: 'date-upload',
    title: 'DatePicker 日期段与 Upload 上传',
    category: '表单录入',
    defaultSelected: false,
    summary: '高频快捷时间段 presets 联动起止日期，拖拽上传区带进度条与单条失败重试。',
    rules: [
      '日期区间筛选旁固定提供高频快捷胶囊（如近 15 分钟、近 24 小时、近 7 天），点击同步刷新起止时间。',
      '上传组件（.upload-zone）写明格式与大小限制，文件队列支持实时进度条、成功态与失败单条重试。'
    ],
    refactorPrompt: `请升级时间选择器与文件上传区：补全快捷时间预设与带重试按钮的上传队列卡片。`,
    createPrompt: `日期区间必配快捷预设，上传队列必须具备进度条与单文件失败重试交互。`,
    verifyChecks: ['切换预设时间胶囊可刷新起止日期', '失败文件点击重试后成功进入就绪态']
  },
  {
    id: 'transfer-tags',
    title: 'Transfer 穿梭框、TagInput 与 @提及',
    category: '表单录入',
    defaultSelected: false,
    summary: '左右双栏权限穿梭框、回车去重 TagInput 与输入 @ 弹出的成员/数据源提及浮层。',
    rules: [
      '左右穿梭框（Transfer）清晰展示待选池与已选池计数，支持单条勾选穿梭与一键全量移动。',
      'TagInput 支持 Enter 生成胶囊、自动拦截重复标签、空串过滤及 Backspace 删除末项。',
      '@提及输入检测到 @ 字符时弹出紧贴输入框的候选项列表，点击或回车插入高亮提及。'
    ],
    refactorPrompt: `请把复杂的多选大列表升级为双栏 Transfer 穿梭框，并为多标签/AI 提示词输入补全 TagInput 去重与 @ 提及能力。`,
    createPrompt: `使用双栏穿梭框承接权限/成员分配，使用 .tag-input 与 @ 提及浮层提升输入效率。`,
    verifyChecks: ['左右穿梭移动后两侧总数准确变化', '输入重复标签不新增胶囊，输入 @ 弹出候选列表']
  },
  {
    id: 'accordion',
    title: 'Accordion 手风琴与折叠面板',
    category: '数据展示',
    defaultSelected: false,
    summary: '互斥手风琴 / 自由多开模式切换，收起时头部右侧保留清晰状态摘要。',
    rules: [
      '手风琴（.acc）头部整行可点击并带 90° 旋转指示箭头，存在排他分组时开启互斥模式（展开新项自动收起旧项）。',
      '收起状态必须在 .acc-sub 展示配置摘要（如“已配 3 项”或“未启用”）。'
    ],
    refactorPrompt: `请使用 .acc / .acc-item 重构页面折叠面板，补全收起后的右侧状态摘要与旋转指示箭头。`,
    createPrompt: `使用 .acc 构建可互斥展开的手风琴组件，禁止收起后只留空白标题。`,
    verifyChecks: ['互斥模式下展开第二项自动收起第一项', '收起状态下右侧摘要保持可读']
  },
  {
    id: 'tree',
    title: 'Tree 层级树与搜索过滤',
    category: '数据展示',
    defaultSelected: false,
    summary: '20px 缩进配 1px 虚线引导线、父子级联勾选计数与关键词实时过滤。',
    rules: [
      '树形结构（.tree）每级缩进 20px 并保留 1px 虚线引导（.tree-kids）。',
      '支持关键词搜索实时过滤匹配节点并自动展开父路径；无匹配结果时显示友好空态。'
    ],
    refactorPrompt: `请规范层级树列表：补齐 .tree-kids 虚线引导线、搜索过滤框与已选节点计数器。`,
    createPrompt: `使用 .tree 构建带搜索与复选框计数的层级目录组件。`,
    verifyChecks: ['输入关键词可实时筛选叶子节点并展开父组', '勾选节点实时更新总数标签']
  },
  {
    id: 'descriptions-timeline',
    title: 'Descriptions 描述表与 Timeline 时间轴',
    category: '数据展示',
    defaultSelected: false,
    summary: '两列 KV 网格描述表支持关键编号一键复制，审计事件用语义彩色圆点时间轴。',
    rules: [
      '对象详情首屏信息使用 .desc 网格描述表，固定标签列宽与浅灰底，关键 ID 旁配一键复制图标。',
      '时间轴（.tl）圆点颜色与事件语义绑定（ok/info/warn/error），时间统一等宽字体左对齐。'
    ],
    refactorPrompt: `请将详情页零散的文本键值对改为 .desc 网格描述表并补全复制图标，历史记录改为语义彩色 .tl 时间轴。`,
    createPrompt: `详情摘要用 .desc 描述列表，操作审计轨迹用 .tl 时间轴组件。`,
    verifyChecks: ['关键编号点击复制触发 Toast 成功反馈', '时间轴圆点与时间列对齐整齐']
  },
  {
    id: 'calendar-diff',
    title: 'Calendar 日历排期与 Diff 对比',
    category: '数据展示',
    defaultSelected: false,
    summary: '带事件标记圆点的月历排期网格，以及支持增删着色的配置 Diff 对比视图。',
    rules: [
      '月历组件标明当日、选中日与有排期事件的圆点标记，点击日期即时展示当日待办/发布清单。',
      '配置或代码对比（Diff）严格使用语义绿底（新增）与红底（删减），保留等宽字体与行勾选应用能力。'
    ],
    refactorPrompt: `请为发布排期补全带事件标记的月历网格，为版本变更对比接入绿/红高对比行级 Diff 视图。`,
    createPrompt: `使用 7 列日历网格展示排期，使用语义绿红着色构建配置文件 Diff 对比卡片。`,
    verifyChecks: ['点击带标记日期可查看当日排期事件', 'Diff 新增与删减行颜色区分清晰']
  },
  {
    id: 'tooltip-popover',
    title: 'Tooltip、Popover 与 Popconfirm',
    category: '反馈与可视化',
    defaultSelected: false,
    summary: '四向 Tooltip 纯文案提示、Popover 交互卡片，以及 Popconfirm 就地轻确认防误删。',
    rules: [
      'Tooltip 仅承载简短纯文本说明或快捷键提示（如 ⌘K），禁止在 Tooltip 内放置按钮或表单交互元素。',
      '需要展示富内容、链接或迷你开关时使用 Popover 气泡卡片，点击外部或按 Esc 可关闭。',
      '表格行或卡片内的轻量化删除/重置确认可使用就地 Popconfirm 气泡，保留“取消”与红色“确认”双按钮，避免频繁打断用户弹居中大弹窗。'
    ],
    refactorPrompt: `请理清 Tooltip、Popover 与 Popconfirm 的职责边界：
1. 把塞在 Tooltip 里的按钮或复杂富文本迁入交互式 Popover 气泡卡片。
2. 对列表中频繁操作的轻量确认动作接入就地 Popconfirm 气泡确认，减少整屏居中弹窗的打断感。`,
    createPrompt: `构建悬浮提示与轻确认交互时：
1. Tooltip 保持深底白字、纯文本简短提示并支持上下左右四个方向定位。
2. Popconfirm 紧贴触发按钮弹出，明确告知不可逆后果，确认按钮使用实心红或主题强调色。`,
    verifyChecks: [
      'Tooltip 中不包含可点击链接或表单控件',
      'Popconfirm 弹出后点击取消或确认均可正常关闭并反馈状态',
      'Popover 支持通过 Esc 或点击外部关闭'
    ]
  },
  {
    id: 'alert-toast',
    title: 'Alert 警告、Toast 与 Notification',
    category: '反馈与可视化',
    defaultSelected: false,
    summary: '四语义可关闭 Alert 横幅、底部居中 Toast 以及右上角带操作按钮的 Notification 卡片。',
    rules: [
      '页面内提示条（.alert）区分 info / ok / warn / err 四种语义，关闭后立即清除占位高度。',
      '轻量结果反馈使用底部居中深色 .toast（2.2s 自动消失）；需要带标题与行动按钮的系统通知使用右上角 Notification 卡片。'
    ],
    refactorPrompt: `请理清 Alert（页面内）、Toast（轻量瞬时反馈）与 Notification（系统通知卡）的触发边界并统一样式。`,
    createPrompt: `页内提示用 .alert，异步操作完成用 .toast，复杂系统提醒用 .notif-card。`,
    verifyChecks: ['关闭 Alert 后下方元素平滑上移无空白', 'Notification 卡片可独立关闭或触发动作']
  },
  {
    id: 'progress-skeleton',
    title: 'Progress 进度与 Skeleton 骨架屏',
    category: '反馈与可视化',
    defaultSelected: false,
    summary: '线性与环形百分比进度（超阈值变预警色）、Spin 与贴合结构的 Shimmer 骨架屏。',
    rules: [
      '资源配额与任务进度条超过 80% 切换警告橙、超过 95% 切换错误红，数值启用 tabular-nums。',
      '异步加载区域优先使用与最终布局一致的 .skel 骨架屏占位，避免内容跳变。'
    ],
    refactorPrompt: `请把全屏白屏等待替换为结构化 .skel 骨架屏，为进度条加上超阈值颜色分级。`,
    createPrompt: `结合线性/环形进度条与 .skel 骨架屏打造顺滑的异步加载体验。`,
    verifyChecks: ['进度超过 80% 时颜色自动切换为警告/错误态', '骨架屏与真实卡片高度接近无剧烈跳动']
  },
  {
    id: 'empty-result',
    title: 'Empty 空态与 Result 结果页',
    category: '反馈与可视化',
    defaultSelected: false,
    summary: '空数据必须解释原因并提供 1 个明确下一步按钮；覆盖成功、403 无权限与 404 状态页。',
    rules: [
      '任何空状态（.empty）均不得只放“暂无数据”四字，必须附带图标底座、原因说明及主引导按钮。',
      '异常与结果页明确区分成功（绿色对勾）、403 权限不足（申请权限按钮）与 404（返回首页）。'
    ],
    refactorPrompt: `请检查所有列表与卡片的空状态，补齐说明文案与引导按钮，并完善 403/404/成功结果页。`,
    createPrompt: `使用 .empty 规范构建带明确行动出口的空态与多语义 Result 结果视图。`,
    verifyChecks: ['空态与结果页均至少提供 1 个有效引导按钮']
  },
  {
    id: 'ai-conversations',
    title: 'Conversations 多会话历史管理',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 Ant Design X Conversations：时间分组（今天/近7天）、置顶、检索与新建/删除线程。',
    rules: [
      '会话列表按“置顶 / 今天 / 近 7 天”分组展示，新建对话按钮固定在侧栏顶部触手可及的位置。',
      '支持关键词即时过滤历史会话标题，悬停单条会话才显现置顶与删除操作，避免常规列表布满图标噪点。'
    ],
    refactorPrompt: `请参考 Ant Design X Conversations 规范优化 AI 会话侧栏：加入时间分组、置顶能力与悬停显现的轻量操作图标。`,
    createPrompt: `构建 AI 多会话侧栏时按时间分组，支持搜索、置顶、新建与删除会话。`,
    verifyChecks: ['点击置顶后会话移入置顶分组', '输入搜索关键词即时过滤历史会话']
  },
  {
    id: 'ai-workspace',
    title: 'Inspector 微调卡与划词改写浮条',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #19/#20：Agent 属性微调检查器（可拖动数值）与划词 AI 改写悬浮条。',
    rules: [
      'Agent 修改界面或配置参数时，提供结构化属性检查器（Inspector）展示可微调数值（W / H / Radius / Opacity），数值启用 tabular-nums。',
      '用户在文档或回复中划词选中段落时，就地浮现紧凑的 Selection Actions 条（输入改写要求 / 解释 / 润色），避免跳转独立对话框。'
    ],
    refactorPrompt: `请参考 beautifului.dev #19/#20 补齐 AI 工作台协同交互：属性检查器微调卡与文本划词悬浮改写条。`,
    createPrompt: `为 AI 设计/文档协同场景引入紧凑属性检查器（.inspector-grid）与划词改写浮条（.sel-float-bar）。`,
    verifyChecks: ['调整检查器参数后右侧预览图形实时同步变化', '点击划词浮条快捷动作立即输出改写结果']
  },
  {
    id: 'ai-chat',
    title: 'AI 流式对话与气泡',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 Ant Design X Bubble/Sender 与 TDesign Chat：角色气泡、流式打字中断、引用来源与操作栏。',
    rules: [
      '对话消息严格区分用户气泡（右对齐、主题浅底）与 AI 回复气泡（左对齐、中性表面底），流式输出期间末尾保留克制光标（.typing）。',
      '生成进行中，底部 Sender 发送区按钮必须切换为明确的“停止生成”动作，允许用户随时中断并保留已输出内容。',
      'AI 回复底部提供低噪功能操作条（复制、重新生成、点赞/点踩）以及紧凑的引用来源胶囊（如“3 条引用来源”），不抢占正文阅读视线。',
      '支持在 Sender 中展示上下文附件标签，按 Enter 发送、Shift+Enter 换行。'
    ],
    refactorPrompt: `请参考 Ant Design X (Bubble / Sender) 与 TDesign Chat 规范优化 AI 对话界面：
1. 明确区分用户右对齐气泡与 AI 左对齐气泡，流式输出时展示末尾光标并将发送按钮切换为“停止生成”。
2. 为每条 AI 回复补充引用来源胶囊与复制/重新生成/评价操作条，支持一键复制回复正文。`,
    createPrompt: `构建 AI 对话助手面板时请遵守：
1. 使用 .ai-chat-shell / .ai-msg / .ai-bubble 结构组织多轮对话，支持流式逐字输出与随时停止。
2. 底部输入框（Sender）内置发送/停止状态切换与快捷上下文提示。`,
    verifyChecks: [
      '流式生成过程中点击“停止生成”能立即中止并保留已生成文本',
      '支持发送新问题并触发新的流式回复过程',
      'AI 回复底部的复制按钮点击后触发 Toast 反馈'
    ]
  },
  {
    id: 'ai-thought',
    title: '思维链与工具调用',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 Ant Design X ThoughtChain/Think：可折叠推理步骤、执行耗时与代码文件调用芯片。',
    rules: [
      '默认用单行紧凑折叠条概括推理状态（如“已思考 2.4s · 调用 3 个工具”），点击可展开完整思维链，避免推理长文挤占核心答案空间。',
      '思维链（.ai-thought）每个节点明确标注状态（等待中、执行中脉冲、已完成对勾）与等宽耗时（tabular-nums），支持点击展开单步工具入参/出参。',
      '文件读写或命令执行以紧凑工具芯片（.ai-tool-chip）呈现，含文件图标、文件名及绿/红变更行数（如 +18 -4）。'
    ],
    refactorPrompt: `请参考 Ant Design X ThoughtChain 与 beautifului.dev Tool Chips 规范重构 Agent 推理过程展示：
1. 将冗长的过程日志收拢为可折叠思维链卡片（.ai-thought），头部展示总耗时与工具调用计数。
2. 每个推理步骤支持点击展开工具详情，代码编辑与命令调用使用紧凑 .ai-tool-chip 芯片呈现，增删行数使用语义绿红着色。`,
    createPrompt: `设计 AI Agent 思维链与工具执行面板时：
1. 头部展示汇总状态与折叠切换，步骤列表支持 running / done 状态图标及等宽耗时。
2. 工具和代码变更采用紧凑横排芯片，不把完整代码正文直接堆在聊天流里。`,
    verifyChecks: [
      '思维链头部可平滑折叠与展开推理步骤列表',
      '点击任意推理步骤可展开查看工具调用细节',
      '重放推理流可观察从执行中到已完成的状态迁移'
    ]
  },
  {
    id: 'ai-prompts',
    title: '快捷 Prompt 与引导卡片',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 Ant Design X Welcome/Prompts/Suggestion：空态破冰卡片网格与对话后追问建议条。',
    rules: [
      '空白对话首屏使用 Welcome 引导区明确说明 AI 的能力边界，避免只有一个孤零零的输入框让用户无从下手。',
      '空态快捷 Prompt 卡片（.ai-prompt-card）按核心任务意图分组（最多 3 组），每张卡包含简短标题与一句话意图描述，点击立即填入输入框。',
      'AI 回答结束后的追问建议（Follow-ups / Suggestion）采用极轻量单行条或小胶囊呈现，视觉层级明显弱于正文答案。'
    ],
    refactorPrompt: `请参考 Ant Design X Welcome / Prompts 规范优化 AI 空态引导与追问：
1. 为新会话首屏补齐 Welcome 介绍与按场景分类的快捷 Prompt 卡片网格，点击任意卡片自动填入下方输入框。
2. 在 AI 回复末尾增加 2–3 条紧凑追问建议条，帮助用户连续推进任务而不增加视觉噪音。`,
    createPrompt: `设计 AI 首屏引导与快捷指令时：
1. 空态展示清晰的 Welcome 标题与 3 组结构化 Prompt 卡片（点击即填入或发送）。
2. 对话进行中切换为低干扰的单行追问建议条（↳ 建议提问）。`,
    verifyChecks: [
      '点击任意快捷 Prompt 卡片可准确将指令文本填入输入框并给出提示',
      '可在“空态破冰网格”与“对话后追问建议条”两种模式间流畅切换'
    ]
  },
  {
    id: 'ai-approval',
    title: 'AI 审批与人机确认卡',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 Ant Design X RICH 混合界面与 beautifului.dev：高风险执行前人机确认、单选与变更勾选。',
    rules: [
      '当 Agent 即将执行修改配置、发布变更或批处理等有副作用动作前，必须在对话内嵌或居中浮出人机确认卡（Approval Card），禁止静默执行。',
      '提供高频推荐选项（单选卡片 .opt）外，必须附带“自定义补充说明”输入口，允许用户微调意图。',
      '涉及多条变更时展示清晰 Diff 勾选列表（绿底新增 / 红底移除），主确认按钮文案动态显示已选变更数（如“确认执行 2 项变更”），旁配中性“跳过”出口。'
    ],
    refactorPrompt: `请为 AI Agent 涉及写操作与决策分歧的节点补齐人机确认卡（Approval Card）：
1. 卡片头部明确展示待决策问题与步骤编号（如 1 / 2），选项使用 .opt 卡片组并保留自定义输入补充栏。
2. 展示受影响的变更清单与复选框，底部“确认执行”主按钮实时反映已勾选条数，并始终保留中性“跳过”按钮。`,
    createPrompt: `实现 AI 人机协同确认界面时：
1. 卡片内置问题选项（支持单选与自定义输入）及可勾选的变更预览（新增绿/删减红）。
2. 提交确认后过渡为清晰的已执行摘要态，并记录执行结果 Toast。`,
    verifyChecks: [
      '取消勾选变更清单某一项时，主按钮中的执行计数实时同步变化',
      '点击“确认执行”或“跳过”后卡片切换为对应结果态且支持重置状态'
    ]
  },
  {
    id: 'ai-loading',
    title: 'Loading State 像素点阵与流光计时',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #01：3×3 像素点阵动画（Drive/Dots/Orbit/Surfer）、流光文案与等宽计时器。',
    rules: [
      'Agent 长时间工具调用或模型推理期间，使用 3×3 像素点阵微动画配流光状态文案（.ai-shimmer），替代单调的大号居中转圈。',
      '状态标签旁始终附带等宽实时耗时（font-variant-numeric: tabular-nums），避免秒数跳动造成横向抖动。',
      '组件卸载时必须清理定时器，并提供平滑暂停或模式切换（Drive / Dots / Orbit / Surfer）便于状态辨识。'
    ],
    refactorPrompt: `请参考 beautifului.dev #01 规范重构 AI 加载等待态：采用 3×3 像素点阵动画配流光文本与 tabular-nums 实时计时器，消除大转圈与数值抖动。`,
    createPrompt: `实现 AI 等待加载态组件（Loading State）时使用 .ai-pixel-grid 与 .ai-shimmer，并提供实时等宽计时展示。`,
    verifyChecks: ['支持在 Drive / Dots / Orbit / Surfer 四种点阵动画间切换', '计时数字始终等宽对齐且支持暂停与归零']
  },
  {
    id: 'ai-tasks',
    title: 'Task Rows 实时 Agent 任务行',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #06：运行/失败/完成三态任务行、等宽对象计数及 Capsules/List 双视图切换。',
    rules: [
      '多步骤后台 Agent 执行使用独立任务行展示，每行明确区分“运行中 / 失败可重试 / 已完成”左侧状态标与语义状态胶囊。',
      '对象数量与耗时使用等宽数字右对齐（tabular-nums），点击整行可平滑展开子执行日志，不阻塞其它并发任务状态阅读。',
      '底部或顶栏支持在“Capsules 独立圆角分卡”与“List 细线紧贴列表”两种结构间切换，适配不同信息密度。'
    ],
    refactorPrompt: `请参考 beautifului.dev #06 Task Rows 规范重塑 Agent 任务进度区：补齐三态标、点击展开日志及 Capsules / List 形态切换。`,
    createPrompt: `开发 Agent 任务队列视图时采用 .ai-task-card / .ai-task-list 结构，支持失败任务单行重试与视图密度切换。`,
    verifyChecks: ['失败任务行点击重试后可切换至完成态', 'Capsules 与 List 模式切换明显改变卡片间距与分隔结构']
  },
  {
    id: 'ai-prompt-bar',
    title: 'Prompt Bar 全能指令输入栏',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #08：@ 数据源连接、/ 指令触发、模型选择器、听写波纹与 Rounded/Pill 形态。',
    rules: [
      '复合 Prompt Bar（.ai-prompt-bar）底部工具行左放上下文入口（+ 附件、@ 数据源浮层、/ 指令），右放模型选择器、语音听写与发送主钮。',
      '@ 数据源浮层内支持关键词筛选，并可直接切换集成源的 Connect / Connected 状态，将已绑定源以小胶囊回显在输入区上方。',
      '提供 Rounded（标准多行工作区圆角）与 Pill（单行浮岛大胶囊）双形态，按交互场景灵活切换。'
    ],
    refactorPrompt: `请参考 beautifului.dev #08 Prompt Bar 规范升级 AI 指令输入框：补全 @ 数据源可连接浮层、/ 命令菜单、模型切换及 Rounded / Pill 双形态。`,
    createPrompt: `构建 AI 指令输入容器（.ai-prompt-bar）时集成 @ 数据源连接浮层、模型选择与听写状态切换。`,
    verifyChecks: ['输入 @ 或点击 @ 按钮弹出数据源列表，可实时 Connect/Disconnect 数据源', 'Rounded 与 Pill 形态切换实时改变外框圆角与留白']
  },
  {
    id: 'ai-recommendation',
    title: 'Recommendation Card 置信度建议卡',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #09：内联实体徽章、分段置信度刻度条、可展开备选方案与采纳动作。',
    rules: [
      '当 AI 主动提出决策建议时，卡片标题允许内联单字母实体徽章（如 C 供应商），并明确告知建议缘由。',
      '通过分段式置信度刻度条（.ai-conf-seg）直观传递模型把握度（High / Medium），避免只写枯燥百分比数字。',
      '主动作提供明确的“Accept 采纳”胶囊按钮，次出口提供可原地展开的“Alternatives 备选方案”切换器。'
    ],
    refactorPrompt: `请参考 beautifului.dev #09 Recommendation Card 规范改造 AI 主动建议弹窗：增加实体徽章、分段置信度刻度与原地展开的备选方案切换。`,
    createPrompt: `设计 AI 主动建议卡时使用分段置信度条（.ai-conf-seg）并搭配可展开 Alternatives 面板与主采纳按钮。`,
    verifyChecks: ['点击 Alternatives 可原地展开并替换选中的备选方案', '点击 Accept 后卡片进入已采纳确认态']
  },
  {
    id: 'ai-context-cards',
    title: 'Context Cards RAG 知识切片卡',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #10：顶部切片总数计数与格式筛选，展示字符长度与底部文件来源条。',
    rules: [
      '检索增强生成（RAG）命中的参考切片采用独立 Context Card（.ai-ctx-card）堆叠展示，顶部标明命中的总切片数与格式筛选胶囊。',
      '卡片首行呈现章节标题与等宽字符计数（如 1,250 characters），正文突出关键词匹配片段且支持点击展开完整引用。',
      '每张切片底部固定附着统一高程的文件来源条（.ai-ctx-source），以文件类型徽标与文件名明确可溯源依据。'
    ],
    refactorPrompt: `请参考 beautifului.dev #10 Context Cards 规范展示 AI 引用依据：按独立切片卡片排布，标注等宽字符数并在底部挂载来源文件条。`,
    createPrompt: `构建 RAG 知识库引用面板时采用 .ai-ctx-card 与 .ai-ctx-source 结构，支持按文件格式筛选与片段展开。`,
    verifyChecks: ['切换 PDF/CSV 筛选芯片实时过滤展示对应切片', '每张卡片均包含字符数对齐与底部来源文件名']
  },
  {
    id: 'ai-diff-table',
    title: 'Diff Table 表格式 AI 修改审批',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #11：红底移除行点击切换、绿底新增行复选控制及动态“应用 N 项变更”按钮。',
    rules: [
      '当 Agent 对结构化表格提出批量增删建议时，使用表格式 Diff（Diff Table）直接在原表结构中标红删除候选行、标绿新增建议行。',
      '所有红色移除行支持直接点击整行切换“是否移除”（附带取消删除线），绿色新增行配清晰复选框控制是否纳入。',
      '底部汇总条实时统计已生效的移除与新增数（tabular-nums），主按钮动态显示“Apply N changes”，零选择时自动禁用。'
    ],
    refactorPrompt: `请参考 beautifului.dev #11 Diff Table 规范重构 AI 批量表格改动确认流：支持行内红绿高亮与逐行点击反选，实时汇总变更数。`,
    createPrompt: `实现表格式 AI 变更审校组件：红色移除行支持单击取消、绿色新增行支持复选，底部实时驱动应用变更主按钮计数。`,
    verifyChecks: ['点击任意红/绿变更行实时更新底部统计与主按钮数字', '点击 Apply 后表格收敛为已应用结果且支持撤销重置']
  },
  {
    id: 'ai-command-search',
    title: 'Search 紧凑指令搜索面板',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #15：实时关键词过滤、键盘 ↑/↓ 联动高亮与无结果空态提示。',
    rules: [
      'AI 快捷指令检索面板保持紧凑宽度（≤360px），顶部输入框自带清除出口并支持全局快捷键提示。',
      '列表项支持鼠标悬停与键盘 ↑/↓ 方向键共用同一活跃高亮态，按 Enter 立即触发当前指令动作。',
      '输入无匹配关键词时，必须呈现明确的“未找到相关指令”空态与一键重置搜索框按钮。'
    ],
    refactorPrompt: `请参考 beautifului.dev #15 Search 规范优化 Agent 指令面板：收紧宽度、统一键盘/鼠标选中高亮并补齐无结果空态。`,
    createPrompt: `构建 AI 快捷指令搜索浮层时支持实时高亮、↑/↓/Enter 键盘导航与零匹配清空出口。`,
    verifyChecks: ['输入关键词实时过滤列表并支持方向键上下移动高亮', '输入不匹配字符时正确显示空态与清空按钮']
  },
  {
    id: 'ai-flowchart',
    title: 'Flowchart Agent 条件工作流画布',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #16：点阵背景画布、Trigger 触发节点与内联胶囊可编辑条件块。',
    rules: [
      'Agent 自动化规则与路由逻辑采用点阵网格背景画布（.ai-flow-canvas）承托节点卡片，建立清晰的空间层次。',
      '首个 Trigger 触发器节点与后续 If / Else If 条件节点间采用清晰竖向连接线与节点徽章衔接。',
      '条件句子中的字段、操作符与阈值全部做成可点击切换的内联胶囊标签，点击即切换常用值并实时刷新下方执行表达式预览。'
    ],
    refactorPrompt: `请参考 beautifului.dev #16 Flowchart 规范重绘 Agent 规则编排页：引入点阵背景、Trigger 连线卡片以及句子式内联胶囊条件选择器。`,
    createPrompt: `使用 .ai-flow-canvas 点阵背景设计可视化 Agent 工作流，实现 Trigger 到 If/Else If 内联胶囊条件链。`,
    verifyChecks: ['点击任意内联胶囊条件标签可循环或切换规则字段与值', '支持新增 Else If 分支并实时输出对应逻辑表达式']
  },
  {
    id: 'ai-insight-cards',
    title: 'Insight Cards 翻页洞察与趋势擦洗',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #17：翻页式洞察卡、涨跌对比芯片、支持悬停拖动擦洗的趋势图与追问按钮。',
    rules: [
      '多条 AI 主动诊断洞察采用翻页卡片（如 1 / 3）收敛呈现，避免多个长分析卡片同屏铺开造成过载。',
      '正文中被分析的实体对象用 @ 提及胶囊突出，关键指标变化用红绿语义百分比芯片（tabular-nums）紧随其后。',
      '内置趋势图必须支持指针横向悬停/拖动擦洗（scrub），实时渲染竖向准线与对应时间点的精确数值，底部配一条一键追问动作。'
    ],
    refactorPrompt: `请参考 beautifului.dev #17 Insight Cards 规范升级 AI 数据洞察卡：改为多页切换结构，并加入可擦洗读数的迷你趋势图与追问出口。`,
    createPrompt: `开发翻页式 AI 数据洞察卡时集成涨跌指标芯片、支持指针擦洗的 SVG 趋势图以及底部快捷追问按钮。`,
    verifyChecks: ['点击上一页/下一页箭头流畅切换多组洞察结论与趋势数据', '鼠标在趋势图横向移动时准线与等宽数值实时跟随更新']
  },
  {
    id: 'ai-code-block',
    title: 'Code Block 行号源码与 Diff 切换',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #18：等宽行号代码块、顶部一键复制与 Code / Diff 统一视图切换器。',
    rules: [
      'AI 输出的代码修改建议统一装入带文件名顶栏与一键复制钮的 .ai-code-box 容器，每行严格保持等宽行号对齐。',
      '底部提供低噪“Code / Diff”分段切换器：Code 模式展示完整上下文，Diff 模式直观突出新增绿行（+）与删除红行（-）。',
      '长行支持优雅横向滚动且不挤压左侧行号槽，暗色主题与浅色主题均保证充足字符对比度。'
    ],
    refactorPrompt: `请参考 beautifului.dev #18 Code Block 规范改造 AI 代码块：增加稳定等宽行号槽、一键复制与底部 Code / Diff 原地切换器。`,
    createPrompt: `实现 .ai-code-box 组件时需同时提供规范行号、剪贴板复制按钮以及 Code / Diff 统一差异对比视图。`,
    verifyChecks: ['底部切换至 Diff 视图时清晰标示 +/- 行号与红绿背景', '点击 Copy 按钮成功复制当前源码或补丁']
  },
  {
    id: 'ai-agent-screen',
    title: 'Agent Screen 智能体实时视口',
    category: 'AI 原生',
    defaultSelected: false,
    summary: '参考 beautifului.dev #21：16:10 模拟桌面容器、动态 AI 光标、悬停控制遮罩及 Working/Loading 切换。',
    rules: [
      '自主执行浏览器或桌面任务的 Agent 嵌入 16:10 固定比例视口（.ai-screen-frame），模拟独立工作沙盒窗口避免撑破布局。',
      'Working 状态展示带标签的平滑移动 Agent 光标与当前步微指示；Loading 状态使用轻骨架屏流光占位。',
      '悬停桌面卡片浮现半透明交互遮罩提供“接管屏幕 / 示教录制”出口，底部状态切换胶囊可直观控制视口运行态。'
    ],
    refactorPrompt: `请参考 beautifului.dev #21 Agent Screen 规范为 Browser/Computer-Use Agent 补充实时视口容器：固定 16:10 比例、动态光标与接管遮罩。`,
    createPrompt: `设计 Agent 实时操作桌面视口（.ai-screen-frame）时固定 16:10 比例，支持 Working / Loading 状态切换与悬停接管操作栏。`,
    verifyChecks: ['切换 Working 与 Loading 状态时视口内动态光标与骨架屏正确切换', '点击或悬停控制条可触发接管/示教状态提示']
  }
]
