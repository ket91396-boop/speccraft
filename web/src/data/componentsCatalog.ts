export type ComponentId =
  // 1. 通用基础 (01-09)
  | 'button'
  | 'float-button'
  | 'typography'
  | 'link'
  | 'icon-badge'
  | 'tag-chip'
  | 'divider-space'
  | 'kbd-action'
  | 'border-beam'
  // 2. 导航与布局 (10-19)
  | 'sidebar-nav'
  | 'toolbar'
  | 'bottom-bar'
  | 'breadcrumb'
  | 'dropdown-menu'
  | 'tabs-segmented'
  | 'pagination'
  | 'steps'
  | 'anchor'
  | 'layout-savebar'
  // 3. 表单录入 (20-37)
  | 'form'
  | 'input'
  | 'input-number'
  | 'search-bar'
  | 'select'
  | 'cascader'
  | 'tree-select'
  | 'choice-controls'
  | 'slider-rate'
  | 'date-picker'
  | 'time-picker'
  | 'color-picker'
  | 'upload'
  | 'transfer'
  | 'mention-tags'
  | 'condition-builder'
  | 'address-phone'
  | 'checkout-form'
  // 4. 数据展示 (38-58)
  | 'table'
  | 'filter'
  | 'card-list'
  | 'accordion'
  | 'tree'
  | 'descriptions'
  | 'timeline'
  | 'calendar'
  | 'statistic'
  | 'qrcode'
  | 'carousel'
  | 'image-preview'
  | 'video'
  | 'comment'
  | 'masonry'
  | 'virtual-list'
  | 'relative-time-card'
  | 'developer-media'
  | 'block-editor'
  | 'workspace-showcase'
  | 'config-provider'
  // 5. 反馈与可视化 (59-72)
  | 'modal'
  | 'drawer'
  | 'bottom-sheet'
  | 'alert'
  | 'toast-message'
  | 'notification'
  | 'tooltip-popover'
  | 'popconfirm'
  | 'progress'
  | 'skeleton-spin'
  | 'empty-result'
  | 'tour'
  | 'watermark'
  | 'chart'
  // 6. AI 原生 (73-95)
  | 'ai-chat'
  | 'ai-conversations'
  | 'ai-thought'
  | 'ai-tool-calls'
  | 'ai-prompts'
  | 'ai-prompt-bar'
  | 'ai-attachments'
  | 'ai-file-folder'
  | 'ai-actions'
  | 'ai-approval'
  | 'ai-loading'
  | 'ai-tasks'
  | 'ai-recommendation'
  | 'ai-context-cards'
  | 'ai-diff-table'
  | 'ai-command-search'
  | 'ai-flowchart'
  | 'ai-insight-cards'
  | 'ai-code-block'
  | 'ai-fine-tune'
  | 'ai-selection-actions'
  | 'ai-agent-screen'
  | 'ai-label'

export type ComponentCategory =
  | '通用基础'
  | '导航与布局'
  | '表单录入'
  | '数据展示'
  | '反馈与可视化'
  | 'AI 原生'

export interface ComponentCatalogItem {
  id: ComponentId
  code: string
  title: string
  subtitle: string
  category: ComponentCategory
  ruleId: string
  highlights: string[]
  legacySpecId?: string
  specRules?: string[]
  dontText?: string
  verifyChecks?: string[]
}

export const COMPONENTS_CATALOG: ComponentCatalogItem[] = [
  // ========== 1. 通用基础 (01-09) ==========
  {
    id: 'button',
    code: '01',
    title: 'Button 按钮矩阵与加载态',
    subtitle: '主/次/幽灵/激活/危险五级视觉、同区主钮唯一、异步防连点 Loading 与按压反馈。',
    category: '通用基础',
    ruleId: 'button',
    highlights: ['主按钮唯一', '异步防连点', '风格原生形态'],
    dontText: '同一个弹窗底部同时出现三个主题色实心主按钮，危险删除直接点击静默执行不提示。'
  },
  {
    id: 'float-button',
    code: '02',
    title: 'FloatButton / FAB 悬浮动作按钮',
    subtitle: '右下角脱离文档流的悬浮动作按钮（含 AntD FloatButton 与 Material 3 Extended FAB / FAB Menu）。',
    category: '通用基础',
    ruleId: 'float-button',
    highlights: ['悬浮菜单展开', '回到顶部', 'Extended FAB'],
    specRules: [
      '悬浮主操作按钮固定在视口或业务容器右下角，全页至多出现一组 FAB。',
      '支持展开子动作菜单（FAB Menu），展开后按 Esc 或点击外部区域可收起。',
      'Extended FAB 在图标旁展示短动词文案，列表大幅下滚时可平滑收缩为圆形图标按钮。'
    ],
    dontText: '同一屏出现多个互相重叠的悬浮按钮，或悬浮按钮遮挡列表底部主保存操作栏。',
    verifyChecks: ['悬浮组支持展开与收起子动作', '回到顶部按钮与当前容器滚动联动', '不遮挡底部关键表单提交按钮']
  },
  {
    id: 'typography',
    code: '03',
    title: 'Typography 排版与等宽数字',
    subtitle: '三级字色（--ink / --ink-2 / --ink-3）、全局 tabular-nums 等宽对齐、可编辑与代码字体规范。',
    category: '通用基础',
    ruleId: 'typography',
    highlights: ['三级字色', 'tabular-nums', '单行省略'],
    dontText: '所有正文和辅助时间都用纯黑；数字列不开启 tabular-nums 导致刷新时小数点左右跳动。'
  },
  {
    id: 'link',
    code: '04',
    title: 'Link 语义链接与外链指示',
    subtitle: '参考 IBM Carbon Link：标准内联跳转、弱化链接、外链新窗图标指示与禁用态规范。',
    category: '通用基础',
    ruleId: 'link',
    highlights: ['外链图标', 'Visited 对比', '键盘聚焦环'],
    specRules: [
      '链接必须具备清晰可识别的下划线或品牌色对比，不能与普通正文无法区分。',
      '外链跳转在尾部附带 ↗ 外链小图标并声明 target="_blank" rel="noreferrer"。',
      '禁用态链接置灰并移除点击跳转响应，保留键盘可访问语义说明。'
    ],
    dontText: '用裸文本充当点击链接且没有任何悬停反馈，或将破坏性删除动作伪装成普通蓝色文字链接。',
    verifyChecks: ['外链均带外部图标标识', '键盘 Tab 聚焦时出现清晰 focus-visible 环', '禁用链接不触发导航']
  },
  {
    id: 'icon-badge',
    code: '05',
    title: 'Avatar 头像叠层与 Badge 徽标',
    subtitle: '团队协作头像负边距叠层、状态正圆点防拉伸约束与 99+ 溢出数字角标。',
    category: '通用基础',
    ruleId: 'icon-badge',
    highlights: ['头像叠层', '99+ 角标', '防挤压圆点'],
    dontText: '状态圆点放在 flex 容器里被挤压成竖向椭圆；未读角标显示 1482 把按钮遮住一半。'
  },
  {
    id: 'tag-chip',
    code: '06',
    title: 'Tag 状态标签与多色胶囊',
    subtitle: '四语义浅底深字状态标、8 色粉彩分类胶囊、可选中 CheckableTag 与可清除筛选 Chip。',
    category: '通用基础',
    ruleId: 'tag-chip',
    highlights: ['8 色粉彩胶囊', '状态脉动点', '可清除 Chip'],
    dontText: '窄表格里标签文字折成两行；多分类标签全用灰色导致一眼扫视无法分辨类别。'
  },
  {
    id: 'divider-space',
    code: '07',
    title: 'Divider 分割线与表面层级',
    subtitle: '实线/虚线架构分隔、带标题分割线、Tonal 明度台阶与风格专属卡片表面层级。',
    category: '通用基础',
    ruleId: 'divider-space',
    highlights: ['虚线分隔', '台阶表面', '无边框留白'],
    dontText: '每层嵌套都加 2px 实线边框和大黑投影，界面充满密密麻麻的方框格子。'
  },
  {
    id: 'kbd-action',
    code: '08',
    title: 'Kbd 快捷键与图标操作按钮',
    subtitle: '命令面板 ⌘K 物理键帽质感、28×28 紧凑图标按钮与无障碍 focus-visible 焦点环。',
    category: '通用基础',
    ruleId: 'kbd-action',
    highlights: ['物理键帽', '28×28 图标钮', '键盘焦点'],
    dontText: '纯图标按钮没有任何 aria-label 与 title 提示，快捷键文案只用普通灰色括号。'
  },
  {
    id: 'border-beam',
    code: '09',
    title: 'BorderBeam 边框流光与高光卡片',
    subtitle: '参考 AntD BorderBeam：仅沿边界层流动的轻量高光效果，用于 AI 推荐或升级卡焦点引导。',
    category: '通用基础',
    ruleId: 'border-beam',
    highlights: ['边界层流光', '内层稳态文本', '可暂停降噪'],
    specRules: [
      '流光动画严格限制在卡片边框层，内部内容遮罩保持绝对稳定不晃动。',
      '同一页面最多 1 张关键卡片启用流光效果，且尊重 prefers-reduced-motion 减弱动画偏好。',
      '流光装饰不得拦截或阻止卡片内按钮、链接的正常点击交互。'
    ],
    dontText: '整屏所有卡片同时闪烁炫彩跑马灯，导致阅读失焦与性能掉帧。',
    verifyChecks: ['支持暂停动画切换', '内部文本背景稳定可读', '按钮交互完全正常']
  },

  // ========== 2. 导航与布局 (10-19) ==========
  {
    id: 'sidebar-nav',
    code: '10',
    title: 'Sidebar 折叠侧栏与分组导航',
    subtitle: '220px ↔ 56px 平滑收起图标轨（含 Material 3 Navigation Rail）、工作区切换器与风格激活态。',
    category: '导航与布局',
    ruleId: 'sidebar-nav',
    highlights: ['56px 图标轨', 'Navigation Rail', '工作区切换'],
    dontText: '一级侧栏堆砌 15 个菜单项且不提供折叠图标轨，窄屏直接挤压主表格。'
  },
  {
    id: 'toolbar',
    code: '11',
    title: 'Toolbar 窗口工具栏与 App Bar',
    subtitle: '参考 Apple HIG Window Toolbar 与 Material 3 App Bars：顶部集成返回、标题、搜索与主操作栏。',
    category: '导航与布局',
    ruleId: 'toolbar',
    highlights: ['macOS 窗口栏', 'M3 App Bar', '工具分组'],
    specRules: [
      '窗口工具栏将标题与高频全局动作整合在同一水平条（高 48–56px），内容区不再重复放页面大标题。',
      '动作按钮按“导航/筛选（左）— 标题/搜索（中）— 主操作（右）”三段分布，超出容量自动收入溢出菜单。',
      '支持滚动时轻微加深底部边界或毛玻璃背景，明确划分工具区与滚动文档区。'
    ],
    dontText: '顶栏放标题后下面又放一模一样的大标题和孤立右侧按钮行，浪费整屏黄金高度。',
    verifyChecks: ['工具栏三段式对齐无换行错位', '窄屏下自动折叠次要工具按钮', '主操作按钮全局唯一高强调']
  },
  {
    id: 'bottom-bar',
    code: '12',
    title: 'BottomBar 底部导航栏',
    subtitle: '参考 Material 3 Navigation Bar：移动端/窄屏 3–5 项核心一级目的地切换，带激活胶囊与角标。',
    category: '导航与布局',
    ruleId: 'bottom-bar',
    highlights: ['3-5 项核心入口', '胶囊激活指示', '未读角标'],
    specRules: [
      '底部导航栏严格限制在 3–5 个核心入口，每个入口均包含图标与简短 2–4 字标签。',
      '激活项使用胶囊容器高亮图标与加粗标签，未读消息使用红点或数字徽标附着在图标右上角。',
      '桌面宽屏下应切换为左侧导航栏或 Navigation Rail，不要在 1440px 宽屏横铺底部条。'
    ],
    dontText: '在底部导航栏硬塞 7 个以上入口导致文字换行或截断，或省略文字只放难以理解的抽象图标。',
    verifyChecks: ['切换目的地即时更新高亮胶囊与状态', '徽标不因容器挤压变形', '桌面端与移动端响应职责清晰']
  },
  {
    id: 'breadcrumb',
    code: '13',
    title: 'Breadcrumb 面包屑路径',
    subtitle: '仅在二级以下详情/配置页展示，超长路径中间省略折叠，末级加粗不可点击。',
    category: '导航与布局',
    ruleId: 'breadcrumb',
    highlights: ['超长省略', '末级锁定', '返回直达'],
    dontText: '在一级首页顶部也放单行孤立面包屑；最后一级文字做成蓝色链接导致点击无效。'
  },
  {
    id: 'dropdown-menu',
    code: '14',
    title: 'Dropdown 下拉动作菜单',
    subtitle: '锚定弹出菜单承载分组动作、快捷键提示与底部危险操作，支持方向键 ↑/↓ 导航与 Esc 关闭。',
    category: '导航与布局',
    ruleId: 'dropdown-menu',
    highlights: ['键盘焦点导航', '分组分割线', '危险项底部红字'],
    specRules: [
      '菜单项支持图标、快捷键提示与禁用态；危险操作（删除/停用）置于菜单底部并用分割线隔开。',
      '打开后支持键盘 ↑/↓ 移动焦点高亮、Enter 执行动作、Escape 关闭并把焦点交还触发器。',
      '触发器靠近视口边缘时自动翻转方向，确保菜单完整可见不被裁切。'
    ],
    dontText: '把普通单选表单项和带破坏性操作的高级菜单混在一起，或打开后只能鼠标点击不支持 Esc 关闭。',
    verifyChecks: ['键盘 ↑/↓/Enter/Esc 全程可控', '危险动作置于底部分割线下方', '点击外部区域自动收起']
  },
  {
    id: 'tabs-segmented',
    code: '15',
    title: 'Tabs 标签页与 Segmented 分段',
    subtitle: '2–6 个二级标签页切换、带计数角标与 2px 底部指示线；2–4 项视图切换用 Segmented。',
    category: '导航与布局',
    ruleId: 'tabs-segmented',
    highlights: ['拒绝多层嵌套', '计数徽标', 'Segmented'],
    dontText: 'Tabs 里面再套两层 Tabs，或者同时放 8 个标签导致折行碰撞。'
  },
  {
    id: 'pagination',
    code: '16',
    title: 'Pagination 完整分页器',
    subtitle: '总条数统计、页码高亮、首尾页自动禁用以及联动重置第 1 页的每页条数自绘下拉。',
    category: '导航与布局',
    ruleId: 'pagination',
    highlights: ['边界禁用', '条数重算', '等宽页码'],
    dontText: '第 1 页还能点击上一页导致页码变 0；修改每页条数后停留在第 15 页超出新总页数。'
  },
  {
    id: 'steps',
    code: '17',
    title: 'Steps 多步流程指示器',
    subtitle: '明确区分已完成（✓）、当前进行中（主题实底光圈）与未开始三态，支持步进校验。',
    category: '导航与布局',
    ruleId: 'steps',
    highlights: ['三态清晰', '光圈聚焦', '步骤校验'],
    dontText: '已完成、进行中与未开始步骤长得几乎一样，无法一眼看出流程当前走到哪一步。'
  },
  {
    id: 'anchor',
    code: '18',
    title: 'Anchor 章节锚点导航',
    subtitle: '参考 AntD / TDesign Anchor：长文档或长配置页右侧目录，随容器滚动实时追踪当前激活章节。',
    category: '导航与布局',
    ruleId: 'anchor',
    highlights: ['滚动联动追踪', '点击平滑定位', '不挡正文'],
    specRules: [
      '右侧锚点条依据实际滚动容器内可见章节位置自动高亮对应条目，并支持点击平滑定位。',
      '子级目录通过缩进与左指示线表现层级，最多展示两级结构以免目录过长。',
      '窄屏空间不足时自动隐藏或收起至顶部跳转下拉，不挤压正文阅读区。'
    ],
    dontText: '锚点高亮只认静态点击而不会随页面滚动更新，或固定定位遮挡底部提交按钮。',
    verifyChecks: ['滚动容器时高亮项同步切换', '点击锚点项准确滚动到对应章节', '不占用正文有效阅读宽度']
  },
  {
    id: 'layout-savebar',
    code: '19',
    title: 'Split 主从分屏与 Save Bar',
    subtitle: '主从双栏拖拽分屏（Splitter）与修改表单自动浮现的未保存提示条（Save Bar）。',
    category: '导航与布局',
    ruleId: 'layout-savebar',
    highlights: ['脏数据检测', 'Save Bar', 'Splitter 拖拽'],
    dontText: '修改长表单内容后没有任何未保存提醒，点击切换左侧项直接静默丢弃修改。'
  },

  // ========== 3. 表单录入 (20-37) ==========
  {
    id: 'form',
    code: '20',
    title: 'Form 风格原生表单与渐进展开',
    subtitle: '按风格切换原生形态（Polaris 两栏注释/M3 浮动标签/Carbon 底线），支持如果/则分组与互斥折叠。',
    category: '表单录入',
    ruleId: 'form',
    highlights: ['风格原生形态', '如果/则分组', '互斥折叠'],
    dontText: '所有字段按数据库顺序平铺成一长列；未开启升级时仍渲染灰置输入框；高级配置与 Webhook 直接暴露占用首屏，子面板里又放第二个主按钮。'
  },
  {
    id: 'input',
    code: '21',
    title: 'Input 输入框家族与语义字段',
    subtitle: '单行文本、前后缀组合输入、密码显隐、字数统计 Textarea 与实时错误原因提示。',
    category: '表单录入',
    ruleId: 'input',
    legacySpecId: 'input-number',
    highlights: ['前后缀槽位', '密码/清除钮', '实时校验'],
    specRules: [
      '输入校验失败时必须紧贴字段下方展示具体错误原因（如“不能包含空格”），不能只框红边不说话。',
      '密码框配备右侧眼睛切换按钮；支持一键清除与受控字符上限统计（如 24/100）。',
      '前后缀协议/单位装饰与主输入域统一高度与聚焦边框，不发生内部错位。'
    ],
    dontText: '使用无标签的纯 placeholder 代替 field label，导致输入后忘记当前填写的是什么字段。',
    verifyChecks: ['清空按钮与密码显隐正常切换', '字数统计随输入实时更新', '非法输入立即给出明确错误原因']
  },
  {
    id: 'input-number',
    code: '22',
    title: 'InputNumber 数字步进与单位输入',
    subtitle: '等宽数值输入、上下/左右加减步进按钮、步长精度与最小/最大边界禁用保护。',
    category: '表单录入',
    ruleId: 'input-number',
    highlights: ['步进防越界', '等宽数字', '精度控制'],
    dontText: '输入错误时只把框变红不说明原因；数字步进器没有上下限保护导致出现负数副本。'
  },
  {
    id: 'search-bar',
    code: '23',
    title: 'SearchBar 全局与列表检索框',
    subtitle: '参考 IBM Carbon / M3 Search：带放大镜前缀、快捷词建议下拉、历史标签与一键重置。',
    category: '表单录入',
    ruleId: 'search-bar',
    highlights: ['即时建议', '历史词条', '一键清空'],
    specRules: [
      '搜索框有输入内容时在右侧显示“×”清除按钮，点击后清空内容并保持输入焦点。',
      '聚焦时可展开最近搜索词或热门维度建议（点击即填充并执行过滤）。',
      '表格上方搜索框宽度建议控制在 220–280px，实时防抖过滤不强制要求点两次按钮。'
    ],
    dontText: '搜索框清空按钮与加载图标重叠，或必须按回车后弹出全屏跳转页面。',
    verifyChecks: ['支持输入即时过滤与回车触发', '点击清空后列表即时恢复全量', '无匹配结果时提供重置入口']
  },
  {
    id: 'select',
    code: '24',
    title: 'Select 自绘下拉与多选搜索',
    subtitle: '禁用原生 select！使用自绘 Portal 下拉菜单（z-index: 75），支持单选、多选标签与关键词搜索。',
    category: '表单录入',
    ruleId: 'select',
    highlights: ['禁用原生框', '多选标签', '层级穿透'],
    dontText: '直接依赖操作系统原生弹窗样式导致深浅与圆角割裂；或把菜单渲染在 overflow: hidden 的弹窗内部造成裁切；按 Esc 时把外层弹窗一并关掉。'
  },
  {
    id: 'cascader',
    code: '25',
    title: 'Cascader 多级级联选择',
    subtitle: '省市区/业务域多级面板横向展开，支持仅选叶节点或路径搜索直选，选中回显完整路径。',
    category: '表单录入',
    ruleId: 'cascader',
    legacySpecId: 'select',
    highlights: ['多级联动展开', '路径搜索', '一键清空'],
    specRules: [
      '各级选项面板横向并排展开，悬停或点击父级高亮路径并展开下一级。',
      '展示完整拼接路径（如 华东大区 / 上海节点 / 核心交易域），同时支持输入关键词搜索完整路径。',
      '点击清空钮彻底清除级联状态，不残留旧一级路径。'
    ],
    dontText: '把三级分类硬拆成三个彼此不同步的独立下拉框，切换一级后二三级仍保留脏值。',
    verifyChecks: ['切换父级同步更新下级列表', '叶节点选择后正确回显完整路径', '支持清空重选']
  },
  {
    id: 'tree-select',
    code: '26',
    title: 'TreeSelect 组织与目录树选择',
    subtitle: '参考 AntD / TDesign TreeSelect：下拉面板内嵌可展开组织架构树，支持父子联动与已选计数。',
    category: '表单录入',
    ruleId: 'tree-select',
    legacySpecId: 'select',
    highlights: ['下拉内嵌树', '父子半选态', '已选标签'],
    specRules: [
      '在下拉弹层内保留部门/服务树的缩进层级与独立展开/收起三角钮。',
      '点击节点展开箭头仅切换子节点可见性，不误触选中整棵子树。',
      '多选状态下在输入框内展示选中节点胶囊，超出宽度折叠为 +N 汇总标签。'
    ],
    dontText: '把数百个层级节点拍平放进普通下拉框，失去归属部门上下文。',
    verifyChecks: ['展开箭头与勾选行为互不冲突', '父子联动半选状态正确', '支持关键词高亮过滤树节点']
  },
  {
    id: 'choice-controls',
    code: '27',
    title: 'Radio / Checkbox / Switch 选择控件',
    subtitle: '带副标题的 .opt 单选说明卡、全选/半选复选组与即时生效型 Switch 开关。',
    category: '表单录入',
    ruleId: 'choice-controls',
    highlights: ['单选说明卡', '半选三态', '即时 Switch'],
    dontText: '把需要点击保存才生效的表单选项误做成 Switch；多个复杂方案全用干瘪小圆点单选。'
  },
  {
    id: 'slider-rate',
    code: '28',
    title: 'Slider 滑块与 Rate 星级评分',
    subtitle: '连续/分档数值滑块配实时气泡读数，以及支持半星悬停预览与再次点击清除的 Rate 评分。',
    category: '表单录入',
    ruleId: 'slider-rate',
    legacySpecId: 'choice-controls',
    highlights: ['分档刻度', '悬停预览', '再点可清零'],
    specRules: [
      'Slider 在拖动或输入联动时实时显示当前值及单位，支持设定合理 min/max/step 约束。',
      'Rate 评分支持悬停预览，但不提前篡改已确认分值；点击当前高亮分值支持重置归零。'
    ],
    dontText: '需要精确输入 1–1000 整数配额时强行使用极短 Slider 导致拖拽难以精准停靠。',
    verifyChecks: ['滑块与数字输入框双向联动', '评分悬停预览与点击确认分离']
  },
  {
    id: 'date-picker',
    code: '29',
    title: 'DatePicker 日期与范围选择',
    subtitle: '高频快捷预设（今天/近 7 天/近 30 天）联动双月/单月日历网格，悬停预览跨度选区。',
    category: '表单录入',
    ruleId: 'date-picker',
    legacySpecId: 'date-upload',
    highlights: ['快捷时间段', '跨度悬停预览', '起止校验'],
    dontText: '日期区间只提供空白输入框让用户手动敲 YYYY-MM-DD，缺少今天/近 7 天/近 30 天快捷预设，开始与结束日期也不做倒置校验。'
  },
  {
    id: 'time-picker',
    code: '30',
    title: 'TimePicker 时分秒选择',
    subtitle: '参考 AntD / TDesign / Apple HIG TimePicker：时/分/秒三列联动滚动选择，带“此刻”与“确定”流。',
    category: '表单录入',
    ruleId: 'time-picker',
    legacySpecId: 'date-upload',
    highlights: ['三列时分秒', '此刻快捷填', '起止校验'],
    specRules: [
      '采用时、分、秒独立滚动/点选列，等宽数字对齐，选定后明确展示 HH:mm:ss 格式。',
      '提供“此刻”快捷填充按钮与底部明确“确定”确认触发，防止误滑提交。',
      '时间范围模式校验结束时间不早于开始时间。'
    ],
    dontText: '让用户手敲带冒号的纯文本时间而没有任何格式校验或快捷填充。',
    verifyChecks: ['点击此刻填入当前时分秒', '支持范围起止先后校验', '选择结果以等宽字体回显']
  },
  {
    id: 'color-picker',
    code: '31',
    title: 'ColorPicker 取色器',
    subtitle: '参考 AntD / TDesign / Polaris ColorPicker：触发色块、HSV 色盘/色相滑块、HEX 输入与品牌预设块。',
    category: '表单录入',
    ruleId: 'color-picker',
    highlights: ['HEX/RGB 同步', '品牌色预设', '透明通道'],
    specRules: [
      '触发器展示当前颜色预览方块与等宽 HEX 色值，点击打开自绘取色面板。',
      '面板内提供色相滑块、常用品牌预设色块及合法 HEX 输入校验。',
      '更改颜色实时更新目标预览，支持一键恢复默认品牌色。'
    ],
    dontText: '直接依赖系统原生 <input type="color"> 弹窗，在不同操作系统与浏览器下体验完全失控。',
    verifyChecks: ['点击预设色块立即更新 HEX 值', '输入非法 HEX 提示错误且不破坏预览', '支持一键复制当前色值']
  },
  {
    id: 'upload',
    code: '32',
    title: 'Upload 拖拽上传与重试队列',
    subtitle: '支持点击/拖拽上传热区、文件格式/大小限制提示、单条进度条与失败就地重试。',
    category: '表单录入',
    ruleId: 'upload',
    legacySpecId: 'date-upload',
    highlights: ['拖拽热区', '单条进度条', '失败重试'],
    dontText: '文件上传失败后直接消失不保留重试入口，也不提示最大体积与格式限制，大文件进度毫无百分比反馈。'
  },
  {
    id: 'transfer',
    code: '33',
    title: 'Transfer 左右双栏穿梭框',
    subtitle: '候选列表与已选列表双向迁移、各栏独立搜索过滤、勾选汇总与一键移动。',
    category: '表单录入',
    ruleId: 'transfer',
    legacySpecId: 'transfer-tags',
    highlights: ['双栏搜索', '数量统计', '双向迁移'],
    dontText: '把数十项角色或服务权限平铺成一屏扁平复选框，既不支持两侧独立搜索过滤，也不显示已选数量。'
  },
  {
    id: 'mention-tags',
    code: '34',
    title: 'Mention @提及与 TagInput 标签输入',
    subtitle: '输入 `@` / `#` 在光标位置唤起候选面板，以及支持回车去重、退格删除的 TagInput。',
    category: '表单录入',
    ruleId: 'mention-tags',
    legacySpecId: 'transfer-tags',
    highlights: ['@ 光标补全', '回车去重', '退格删除'],
    dontText: 'TagInput 允许回车写入全空白或重复标签且超宽换行挤压控件；@提及输入后没有浮层候选列表，必须手打完整工号。'
  },
  {
    id: 'condition-builder',
    code: '35',
    title: 'ConditionBuilder 嵌套条件构建器',
    subtitle: '参考 TDesign 嵌套条件构建器：支持 AND / OR 逻辑分组、字段-运算符-值三元组联动增删。',
    category: '表单录入',
    ruleId: 'condition-builder',
    highlights: ['AND / OR 分组', '三元组联动', '实时规则预览'],
    specRules: [
      '每条条件由“字段 + 运算符 + 对比值”组成，切换字段类型自动更新合法运算符（如数值提供 >/<，枚举提供 属于）。',
      '支持在组内新增条件或嵌套 AND/OR 子组，左边框线直观连接同组逻辑。',
      '底部实时生成可读的自然语言或表达式摘要，便于评审与核对。'
    ],
    dontText: '让运营人员在普通文本框里手写复杂的 SQL WHERE 语句而不提供任何可视化拼接。',
    verifyChecks: ['支持 AND/OR 一键切换', '新增与删除条件行实时更新表达式摘要', '切换字段联动调整可用运算符']
  },
  {
    id: 'address-phone',
    code: '36',
    title: 'Address / Phone 国际区号与地址录入',
    subtitle: '参考 Vercel Geist Address & Phone：国家区号选择器、自动号码分组格式化与结构化地址补全。',
    category: '表单录入',
    ruleId: 'address-phone',
    highlights: ['国际区号选择', '自动分段格式', '结构化地址'],
    specRules: [
      '电话输入区将国际区号（+86 / +1 / +81）下拉与号码输入合并在统一焦点容器内。',
      '输入数字时按对应国家习惯自动分段格式化，同时底层保存纯数字校验值。',
      '地址组提供国家/省市/邮编结构化补全，减少手输错漏。'
    ],
    dontText: '把区号和手机号拆成毫无提示的两个孤立输入框，或限制只能输入 11 位纯中国大陆号段。',
    verifyChecks: ['切换国家区号同步更新示例格式', '号码输入自动保留等宽对齐', '校验异常给出清晰修正提示']
  },
  {
    id: 'checkout-form',
    code: '37',
    title: 'Checkout 支付与拼合字段表单',
    subtitle: '参考 Stripe Checkout：多字段无缝拼合边框组（卡号/有效期/CVC）、卡种识别与实时 Luhn 格式校验。',
    category: '表单录入',
    ruleId: 'checkout-form',
    highlights: ['拼合输入边框', '实时格式校验', '资金安全提示'],
    specRules: [
      '关联紧密的卡号、有效期 MM/YY 与安全码 CVC 采用拼合边框分组，减少视觉碎片感。',
      '聚焦子字段时高亮外层或当前边框但不改变整体行高；错误提示统一收口在组下方。',
      '金额与手续费汇总严格使用等宽数字右对齐，主提交按钮显示明确扣款金额。'
    ],
    dontText: '校验报错时把错误文案插在拼合框中间，导致相邻两个半宽输入框上下错位。',
    verifyChecks: ['卡号每 4 位自动空格分隔', '有效期与 CVC 长度实时校验', '提交按钮明确展示待支付金额']
  },

  // ========== 4. 数据展示 (38-58) ==========
  {
    id: 'table',
    code: '38',
    title: 'Table 风格原生表格与操作列',
    subtitle: '随风格切换真实形态（Records Table / Carbon 批量蓝条 / Polaris 视图表 / TableRowActions 规范操作列）。',
    category: '数据展示',
    ruleId: 'table',
    highlights: ['Records Table', 'Batch Action Bar', 'TableRowActions'],
    dontText: '操作列塞满 5 个同色按钮，还放了多余的「详情」按钮并把「删除」直接外露，窄屏时挤压左侧复选框。'
  },
  {
    id: 'filter',
    code: '39',
    title: 'Filter 筛选栏与紧凑列表',
    subtitle: '清空筛选后已选条零高度隐藏，列表单行省略号配 title、数字等宽右对齐与防拉伸圆点。',
    category: '数据展示',
    ruleId: 'filter',
    highlights: ['零占位隐藏', '单行省略', '等宽右对齐'],
    dontText: '顶栏已有模块名时内容区仍重复堆大标题或留下左侧空洞行；清空筛选条件后已选条容器仍保留空白占位框；长标题折成 3 行把状态圆点拉成扁椭圆。'
  },
  {
    id: 'card-list',
    code: '40',
    title: 'Card / List 业务卡片与结构化列表',
    subtitle: '参考 AntD / Material 3 / Polaris Card & List：网格卡片与横向列表视图切换，支持封面、元信息与操作槽。',
    category: '数据展示',
    ruleId: 'card-list',
    highlights: ['网格 / 列表切换', 'Tonal 行卡', '操作槽统一'],
    specRules: [
      '同组卡片保持等高对齐，底部操作区贴底齐平，不因描述行数差异上下参差。',
      '列表项控制最多 3 层信息：标题 + 状态标签（一行）、辅助说明（弱灰）、右侧指标或操作。',
      '支持在卡片网格与紧凑列表两种密度视图间一键切换。'
    ],
    dontText: '在单张小卡片内塞入超过 6 个标签和 4 个实心按钮，导致视觉喧宾夺主。',
    verifyChecks: ['视图切换即时改变排版密度', '超长标题自动省略不撑破卡片', '卡片点击与内部按钮互不误触']
  },
  {
    id: 'accordion',
    code: '41',
    title: 'Accordion 手风琴与折叠面板',
    subtitle: '互斥手风琴 / 自由多开切换，收起时头部右侧保留清晰状态摘要与已配计数。',
    category: '数据展示',
    ruleId: 'accordion',
    highlights: ['互斥模式', '摘要前置', '平滑箭头'],
    dontText: '折叠后头部右侧没有状态摘要，用户必须点开每一个面板才能知道有没有配置。'
  },
  {
    id: 'tree',
    code: '42',
    title: 'Tree 层级树与搜索过滤',
    subtitle: '20px 缩进配 1px 虚线引导线、父子级联勾选统计与关键词实时高亮过滤。',
    category: '数据展示',
    ruleId: 'tree',
    highlights: ['虚线引导', '父子联动', '搜索过滤'],
    dontText: '树形缩进缺少虚线引导导致父子关系错乱，搜索不到节点时直接空白。'
  },
  {
    id: 'descriptions',
    code: '43',
    title: 'Descriptions 详情描述列表',
    subtitle: '详情两列/三列 KV 网格，支持关键 ID 一键复制、边框表格切换与指定字段行内编辑。',
    category: '数据展示',
    ruleId: 'descriptions',
    legacySpecId: 'descriptions-timeline',
    highlights: ['KV 一键复制', '边框/简洁切换', '行内编辑'],
    dontText: '详情关键字段靠零散 span 堆砌，长值不换行撑破布局，TraceId 无法点击一键复制。'
  },
  {
    id: 'timeline',
    code: '44',
    title: 'Timeline 审计与事件时间轴',
    subtitle: '左等宽时间戳 + 语义状态圆点 + 垂直连接线，支持正序/倒序切换与高亮异常节点。',
    category: '数据展示',
    ruleId: 'timeline',
    legacySpecId: 'descriptions-timeline',
    highlights: ['语义圆点', '等宽时间列', '正倒序切换'],
    dontText: '审计事件时间轴圆点不区分成功/告警/失败颜色语义，节点时间缺失等宽对齐导致高低错位。'
  },
  {
    id: 'calendar',
    code: '45',
    title: 'Calendar 日历排期网格',
    subtitle: '带事件圆点与日程摘要的月历网格，支持月份翻页、选中日期新增排期事件。',
    category: '数据展示',
    ruleId: 'calendar',
    legacySpecId: 'calendar-diff',
    highlights: ['事件圆点', '月历导航', '新增日程'],
    dontText: '月历单元格看不出哪天有排期事件；多日事件缺少颜色区分与今天高亮标记。'
  },
  {
    id: 'statistic',
    code: '46',
    title: 'Statistic 关键指标卡 (KPI)',
    subtitle: '参考 AntD Statistic 与 B端概览卡：大号等宽数字 + 单位弱灰 + 涨跌趋势胶囊与迷你面积图。',
    category: '数据展示',
    ruleId: 'statistic',
    highlights: ['等宽大数字', '涨跌趋势', '单位弱化'],
    specRules: [
      'KPI 数值必须使用 28–32px 加粗等宽字体（tabular-nums），单位缩小弱化紧随其后。',
      '同比/环比变化使用语义浅底胶囊展示方向箭头与百分比，避免大红大绿填满整张卡。',
      '指标卡可点击跳转对应明细视图时，悬停显示轻边框高亮提示可交互。'
    ],
    dontText: '同一行 4 张 KPI 卡片数字字号不一，或把所有装饰元素都涂成高亮饱和色块。',
    verifyChecks: ['数值开启 tabular-nums 对齐', '同比变化胶囊语义准确', '支持点击卡片触发下钻过滤']
  },
  {
    id: 'qrcode',
    code: '47',
    title: 'QRCode 实时生成二维码',
    subtitle: '内置真实 Reed-Solomon QR Model 2 编码器，支持自定义文本、过期遮罩刷新与状态切换。',
    category: '数据展示',
    ruleId: 'qrcode',
    highlights: ['真实可扫矩阵', '过期刷新态', 'SVG 清晰渲染'],
    specRules: [
      '二维码必须保留四周 4-module 静区白边（quiet zone），深色主题下同样保持白底高对比可扫。',
      '提供有效、加载中、已过期（带半透刷新遮罩）、已扫描四个完整生命周期状态。',
      '严禁使用假像素拼图冒充二维码，应使用合规编码算法实时生成矩阵。'
    ],
    dontText: '在深色模式下直接把黑色码点渲染在深灰底上导致摄像头完全无法识别。',
    verifyChecks: ['输入内容改变实时重新编码矩阵', '已过期状态可点击一键刷新恢复', '深色模式下依然保留白色静区衬底']
  },
  {
    id: 'carousel',
    code: '48',
    title: 'Carousel 轮播与画廊滑块',
    subtitle: '参考 AntD / TDesign / Material 3 Carousel：平滑轨道切换、左右箭头、底部分页指示点与自动播放开关。',
    category: '数据展示',
    ruleId: 'carousel',
    highlights: ['指示点同步', '键盘切换', '自动播放控制'],
    specRules: [
      '轮播容器提供清晰的当前帧指示点与左右切换按钮，支持鼠标悬停时暂停自动轮播。',
      '支持左右方向键切换且在边界循环，避免把必须立即阅读的重要告警隐藏在自动翻页里。'
    ],
    dontText: '自动切换速度过快（<2s）且没有任何暂停按钮或手动指示器。',
    verifyChecks: ['支持点击指示点与左右箭头跳转', '自动播放开关可即时启停', '过渡动画平滑不抖动']
  },
  {
    id: 'image-preview',
    code: '49',
    title: 'Image 图片预览与缩放器',
    subtitle: '参考 AntD / TDesign ImageViewer：缩略图画廊点击进入大图遮罩预览，支持放大/缩小/旋转与破图兜底。',
    category: '数据展示',
    ruleId: 'image-preview',
    highlights: ['缩放旋转工具条', '破图重试兜底', 'Esc 退出预览'],
    specRules: [
      '缩略图固定比例裁切（object-fit: cover），加载失败时显示友好的重试占位而不是系统碎裂图标。',
      '点击打开全屏半透预览层，底部悬浮操作栏提供放大、缩小、左右旋转与上下张切换。',
      '预览层注册进全局 Esc 栈，按 Esc 或点击遮罩关闭预览。'
    ],
    dontText: '点击小图直接跳转到新浏览器标签页打开裸图片 URL。',
    verifyChecks: ['预览工具条缩放与旋转即时生效', '支持模拟加载失败态与点击重试', '支持 Esc 退出']
  },
  {
    id: 'video',
    code: '50',
    title: 'Video 媒体播放器控件',
    subtitle: '参考 Vercel Geist Video：内嵌自适应视频容器、播放/暂停、时间轴拖动、倍速与静音控制。',
    category: '数据展示',
    ruleId: 'video',
    highlights: ['倍速与字幕', '等宽进度计时', '键盘空格控制'],
    specRules: [
      '视频容器保持 16:9 稳定宽高比不发生布局跳动，控制条采用深色半透渐变衬底保障可读性。',
      '当前进度与总时长采用 tabular-nums 等宽字体，支持 0.75x / 1x / 1.5x / 2x 倍速切换与字幕开关。'
    ],
    dontText: '在浅色画面上放纯白色透明播放按钮且无底衬，导致完全看不见控件。',
    verifyChecks: ['播放/暂停状态与进度条同步推进', '倍速与静音切换即时反馈', '时间展示等宽不跳动']
  },
  {
    id: 'comment',
    code: '51',
    title: 'Comment 嵌套评论与协同讨论',
    subtitle: '参考 TDesign Comment：头像、作者角色标签、相对时间、点赞计数、楼中楼回复与快速发表框。',
    category: '数据展示',
    ruleId: 'comment',
    highlights: ['楼中楼回复', '点赞计数', '实时发表'],
    specRules: [
      '评论主体突出作者名、角色标签与正文，时间戳弱灰右置或紧随作者名之后。',
      '子回复采用左侧竖线缩进分层，最多视觉缩进 2 层避免深层嵌套挤压正文宽度。',
      '点击“回复”就地展开紧凑输入框，提交后立即插入对应楼层下方。'
    ],
    dontText: '每条子回复无限向右缩进导致第 5 层正文每行只剩两个字。',
    verifyChecks: ['点赞计数可切换加减', '点击回复可就地输入并插入新回复', '主评论区支持实时提交发表']
  },
  {
    id: 'masonry',
    code: '52',
    title: 'Masonry 瀑布流网格',
    subtitle: '参考 AntD Masonry：不等高内容卡片多列自然流式排列，支持列数动态调整与追加卡片。',
    category: '数据展示',
    ruleId: 'masonry',
    highlights: ['不等高多列流', '列数自适应', '动态追加'],
    specRules: [
      '仅在图片画廊、灵感卡片或长短不一的素材卡片墙中使用瀑布流；标准数据列表仍用整齐网格或表格。',
      '支持按容器宽度自动收起列数（4 → 3 → 2 → 1），保持 12–16px 统一列间距。'
    ],
    dontText: '把需要横向对齐对比价格与指标的商品/订单列表做成高低错落的瀑布流。',
    verifyChecks: ['支持 2/3/4 列即时切换', '卡片高度差异自然排布无大块空洞', '支持新增卡片动态插入']
  },
  {
    id: 'virtual-list',
    code: '53',
    title: 'VirtualList 虚拟滚动长列表',
    subtitle: '参考 AntD Listy：2,000+ 条记录仅挂载可见视口与缓冲行，实时展示挂载节点数与快速定位。',
    category: '数据展示',
    ruleId: 'virtual-list',
    highlights: ['2000 条秒级流畅', '仅挂载可视行', '实时统计'],
    specRules: [
      '当列表记录超过 500 条时必须采用虚拟滚动，固定行高定位，只挂载可视区 + 上下 overscan 行。',
      '顶部提供关键词筛选与“跳至第 N 行”定位能力，筛选后同步重算总高度与滚动偏移。'
    ],
    dontText: '一次性把 5,000 条带复杂按钮的 DOM 节点全量渲染进弹窗，导致页面卡死。',
    verifyChecks: ['实际挂载 DOM 行数远小于总记录数（约 10-20 行）', '滚动与搜索过滤响应流畅', '支持点击选中行高亮']
  },
  {
    id: 'relative-time-card',
    code: '54',
    title: 'RelativeTimeCard 多时区相对时间卡',
    subtitle: '参考 Vercel Geist RelativeTimeCard：行内显示“2 小时前”，悬停或点击展开 UTC/本地/多节点精确时间对照卡。',
    category: '数据展示',
    ruleId: 'relative-time-card',
    highlights: ['多时区对照', '等宽 ISO 时间', '悬停即看'],
    specRules: [
      '列表正文中展示易读的相对时间（如“14 分钟前”），但必须允许用户查看精确到秒的绝对时间。',
      '对照卡片内同时列出 UTC、北京时间（Asia/Shanghai）、美东（America/New_York）等关键时区，全部等宽对齐。'
    ],
    dontText: '全站只写模糊的“几天前”而没有任何途径查到真实精确时间戳，导致故障排查无法对齐时间线。',
    verifyChecks: ['点击或悬停展开多时区对照面板', '支持切换不同基准时间点', '时间数字等宽对齐']
  },
  {
    id: 'developer-media',
    code: '55',
    title: 'DeveloperMedia 开发者窗口与容器',
    subtitle: '参考 Vercel Geist Browser/Book/MiddleTruncate：仿真浏览器框、日志滚动窗、与超长路径中间省略展示。',
    category: '数据展示',
    ruleId: 'developer-media',
    highlights: ['仿真浏览器框', '路径中间省略', '终端滚动窗'],
    specRules: [
      '超长文件名或哈希 ID 优先采用“中间省略”（如 `prod-gateway-…8f3a.yaml`），保留开头前缀和末尾后缀关键标识。',
      '浏览器演示框提供三色窗口点与清晰地址栏，内嵌内容区保持独立滚动边界。'
    ],
    dontText: '长路径全部末尾省略导致十几个 `production-east-cluster-...` 文件在列表里长得一模一样。',
    verifyChecks: ['拖动容器宽度时文件名保持首尾可见中间省略', '仿真窗口地址栏与内容区比例协调']
  },
  {
    id: 'block-editor',
    code: '56',
    title: 'BlockEditor 块级文档与多视图数据库',
    subtitle: '参考 Notion Blocks：支持 `/` 插入块（标题/待办/Callout）、Property 属性行及 Table/Board/List 视图切换。',
    category: '数据展示',
    ruleId: 'block-editor',
    highlights: ['斜杠 / 插入块', 'Property 属性行', 'Table/Board/List'],
    specRules: [
      '文档区弱化边框阴影，鼠标悬停块级段落显示极轻背景与快捷插入菜单（`/` 命令）。',
      '支持在同一个数据源上无缝切换 Table 表格、Board 看板、List 清单三种视图。'
    ],
    dontText: '每段块内容都套一个厚边框带阴影的卡片，丧失文档流阅读流畅感。',
    verifyChecks: ['支持点击 + 或 / 追加待办、高亮块等块级元素', '待办勾选即时更新完成状态', 'Table/Board/List 三视图切换共用同一数据']
  },
  {
    id: 'workspace-showcase',
    code: '57',
    title: 'WorkspaceShowcase 风格化完整工作区',
    subtitle: '汇总展示当前风格（侧栏 + 顶栏 + KPI + 列表/看板 + 快捷键）的端到端高保真微型样板间。',
    category: '数据展示',
    ruleId: 'workspace-showcase',
    highlights: ['端到端样板间', '侧栏+主面板', '交互闭环'],
    specRules: [
      '完整呈现当前风格的外壳层次：侧栏样式、顶栏高度、卡片圆角阴影与列表/动作组合规则。',
      '点击侧栏导航与过滤标签可真实切换视图状态，作为新项目启动的参考样板。'
    ],
    dontText: '样板间内导航和按钮只是静态图片，无法真实点选切换视图。',
    verifyChecks: ['导航切换、筛选与新建动作均可真实交互', '完全遵循当前风格壳层与圆角阴影特征']
  },
  {
    id: 'config-provider',
    code: '58',
    title: 'ConfigProvider / XProvider 局部上下文配置',
    subtitle: '参考 AntD ConfigProvider & XProvider：实时切换局部预览区的尺寸密度、禁用态、语言与主题变量。',
    category: '数据展示',
    ruleId: 'config-provider',
    highlights: ['紧凑/标准/宽松', '局部语言/RTL', '一键禁用态'],
    specRules: [
      '全局上下文变更仅作用于被包裹的子容器，不得污染宿主网站全局排版与主题。',
      '支持独立开关紧凑密度（Compact）、全表单禁用（Disabled）与中英/RTL 方向预览。'
    ],
    dontText: '切换局部预览密度时直接修改 document.body 样式，导致整个外框工具栏变形。',
    verifyChecks: ['密度/禁用/语言切换仅影响右侧受控预览区', '所有内部控件同步响应上下文状态']
  },

  // ========== 5. 反馈与可视化 (59-72) ==========
  {
    id: 'modal',
    code: '59',
    title: 'Modal 居中弹窗与二次确认',
    subtitle: '短流程表单弹窗、危险操作红实心二次确认弹窗，支持遮罩模糊与逐层 Esc 关闭。',
    category: '反馈与可视化',
    ruleId: 'modal',
    legacySpecId: 'overlay',
    highlights: ['二次确认', '焦点圈定', '逐层 Esc'],
    dontText: '弹窗按一次 Esc 把内部下拉菜单连带外层弹窗一起关闭，背景滚动穿透且关闭后未归还触发焦点。'
  },
  {
    id: 'drawer',
    code: '60',
    title: 'Drawer 右侧悬浮详情抽屉',
    subtitle: '10px 留缝圆角抽屉、头部前/后翻页、固定底栏操作与多层抽屉 .is-top 栈管理。',
    category: '反馈与可视化',
    ruleId: 'drawer',
    legacySpecId: 'overlay',
    highlights: ['10px 留缝', '.is-top 层叠', '逐层 Esc'],
    dontText: '抽屉贴满屏幕右侧死角显沉重；第二层抽屉直接用 .top 命名与顶栏冲突被压扁，多层打开后按 Esc 全部同时关掉。'
  },
  {
    id: 'bottom-sheet',
    code: '61',
    title: 'BottomSheet 底部上滑面板',
    subtitle: '参考 Material 3 Bottom Sheets：顶部拖拽指示条、半屏/全屏两档高度与平滑上滑入场。',
    category: '反馈与可视化',
    ruleId: 'bottom-sheet',
    highlights: ['拖拽手柄条', '半屏/全屏切换', 'Esc 关闭'],
    specRules: [
      '顶部居中放置 32×4px 拖拽指示手柄条，明示支持展开至全屏或下滑收起。',
      '模态 BottomSheet 带半透遮罩，非模态则允许操作背景内容同时保留底部面板。'
    ],
    dontText: '桌面端宽屏列表详情强行使用占满底部的超宽 BottomSheet，应改用右侧 Drawer 抽屉。',
    verifyChecks: ['支持半高与展开高两档切换', '点击遮罩或关闭按钮收起', '入场与退场平滑无闪烁']
  },
  {
    id: 'alert',
    code: '62',
    title: 'Alert 语义警告横幅',
    subtitle: '四语义（成功/信息/警告/错误）行内横幅，支持可关闭、带修复行动按钮与图标对齐。',
    category: '反馈与可视化',
    ruleId: 'alert',
    legacySpecId: 'alert-toast',
    highlights: ['四语义浅底', '行动按钮', '可关闭'],
    dontText: '需要用户阅读并点按钮处理的异常提示只放 2 秒 Toast 一闪而过；关闭横幅后下方留白高度未清零。'
  },
  {
    id: 'toast-message',
    code: '63',
    title: 'Toast / Message 全局轻提示',
    subtitle: '不打断操作流的状态轻提示（成功/警告/报错/撤销操作），自动计时消失并支持多条排队。',
    category: '反馈与可视化',
    ruleId: 'toast-message',
    legacySpecId: 'alert-toast',
    highlights: ['队列堆叠', '自动关闭计时', '含撤销操作'],
    dontText: '连续触发 10 条异步操作提示时在顶部堆满屏幕，没有最大并发数量上限与自动合并。'
  },
  {
    id: 'notification',
    code: '64',
    title: 'Notification 右上角富通知卡片',
    subtitle: '带标题、多行详细说明、时间戳与底部业务操作按钮的右上角堆叠通知卡片。',
    category: '反馈与可视化',
    ruleId: 'notification',
    legacySpecId: 'alert-toast',
    highlights: ['富内容卡片', '行动按钮', '单条关闭'],
    dontText: '右上角富通知卡片没有快捷动作出口，标题与详情文字挤成一团且缺少语义左边框或图标区分。'
  },
  {
    id: 'tooltip-popover',
    code: '65',
    title: 'Tooltip 提示与 Popover 气泡卡片',
    subtitle: '四向纯文案黑底 Tooltip（仅悬停），以及点击触发可交互的富内容 Popover 卡片。',
    category: '反馈与可视化',
    ruleId: 'tooltip-popover',
    highlights: ['四向纯文案', '点击交互卡', '不越界定位'],
    dontText: '在 Tooltip 里塞交互按钮导致鼠标刚移上去提示就消失；表格删一条草稿也弹出全屏居中大弹窗打断操作流。'
  },
  {
    id: 'popconfirm',
    code: '66',
    title: 'Popconfirm 就地气泡确认',
    subtitle: '参考 AntD Popconfirm：锚定在删除/停用按钮旁的小型确认气泡，不打断全局上下文。',
    category: '反馈与可视化',
    ruleId: 'popconfirm',
    legacySpecId: 'tooltip-popover',
    highlights: ['就地轻量确认', '异步防连点', '高危警示图标'],
    specRules: [
      '适用于列表行删除、单条撤回等轻量危险操作，就地弹出不必遮蔽整个屏幕。',
      '气泡内包含警示图标、清晰后果提问（如“确认停用该 Webhook？”）与取消/确认两按钮。',
      '确认按钮异步执行期间禁用防连点，成功后关闭气泡并给出 Toast 反馈。'
    ],
    dontText: '删除整批几十条核心生产配置时只用一个容易误点的极小 Popconfirm，应改用居中 Modal 二次确认。',
    verifyChecks: ['点击确认执行动作并更新列表状态', '点击取消或外部区域关闭气泡', '按钮样式遵循主次与危险规范']
  },
  {
    id: 'progress',
    code: '67',
    title: 'Progress 线性与环形进度条',
    subtitle: '线性条与 SVG 环形进度指示，支持运行/暂停/超阈值预警变色/失败重试状态机。',
    category: '反馈与可视化',
    ruleId: 'progress',
    legacySpecId: 'progress-skeleton',
    highlights: ['线性/环形', '阈值变色', '状态机可控'],
    dontText: '配额进度达到 95% 仍显示安全绿色不预警，百分比数字未开启 tabular-nums 导致跳动。'
  },
  {
    id: 'skeleton-spin',
    code: '68',
    title: 'Skeleton 骨架屏与 Spin 加载遮罩',
    subtitle: '贴合目标布局轮廓的 Shimmer 骨架占位与局部加载 Spin 遮罩，禁止互相混用。',
    category: '反馈与可视化',
    ruleId: 'skeleton-spin',
    legacySpecId: 'progress-skeleton',
    highlights: ['Shimmer 骨架', '局部 Spin', '加载完成平滑替换'],
    dontText: '异步加载时页面整块空白 2 秒后再瞬间撑开跳动，或只放单个静态文字导致布局高度闪烁。'
  },
  {
    id: 'empty-result',
    code: '69',
    title: 'Empty 空态与 Result 结果页',
    subtitle: '空数据必须解释原因并提供 1 个明确下一步按钮；覆盖成功、403 权限不足与 404 异常结果态。',
    category: '反馈与可视化',
    ruleId: 'empty-result',
    highlights: ['引导行动钮', '原因解释', '403/404 结果'],
    dontText: '空表格和无权限页面全写冷冰冰的「暂无数据」，既不说明原因也不提供任何可点击引导按钮。'
  },
  {
    id: 'tour',
    code: '70',
    title: 'Tour 新手漫游引导',
    subtitle: '参考 AntD / TDesign Tour：分步高亮目标组件轮廓，展示步骤说明卡片与上一步/下一步/跳过控制。',
    category: '反馈与可视化',
    ruleId: 'tour',
    highlights: ['聚光灯高亮', '分步进度', '跳过与复位'],
    specRules: [
      '漫游引导每次只高亮一个界面区域，气泡卡片明确展示总步数（如 2 / 4）。',
      '第一步隐藏“上一步”，最后一步主按钮文案改为“完成体验”，并始终提供“跳过”逃生出口。',
      '支持 Esc 键退出引导并恢复操作区正常交互。'
    ],
    dontText: '强制用户必须点完 10 步引导才能关闭弹窗，不给跳过入口。',
    verifyChecks: ['每一步高亮框准确对应目标示例元素', '支持前后切换与跳过关闭', '完成后支持重新触发体验']
  },
  {
    id: 'watermark',
    code: '71',
    title: 'Watermark 防泄密水印与 Affix 固钉',
    subtitle: '参考 AntD / TDesign Watermark：SVG 重复斜向水印叠层（pointer-events: none 不挡操作），支持文案/角度实时调节。',
    category: '反馈与可视化',
    ruleId: 'watermark',
    highlights: ['不拦截点击选择', '文字角度可调', '容器内隔离'],
    specRules: [
      '水印层必须设置 pointer-events: none 与 user-select: none，绝不阻挡下层文字复制与按钮点击。',
      '透明度控制在低干扰区间（如 0.08–0.15），深色与浅色主题下均不可糊掉正文。'
    ],
    dontText: '水印透明度过高盖住表格数字，或覆盖层挡住按钮点击事件。',
    verifyChecks: ['水印下方的按钮和文本选中完全正常', '支持实时修改水印文案、倾斜角与透明度']
  },
  {
    id: 'chart',
    code: '72',
    title: 'Charts 图表与不越界 Tooltip',
    subtitle: '三段式深色 Tooltip 严格夹在图表容器内，横轴 5 刻度，环形图中心数字紧挨居中。',
    category: '反馈与可视化',
    ruleId: 'chart',
    highlights: ['边界钳制', '对象联动', '中心居中'],
    dontText: '鼠标移到边缘柱子时悬浮提示框飘出卡片挡住上方按钮；Tooltip 只写孤立数字缺少维度归属；环形图中心数字贴顶、小字沉底不居中。'
  },

  // ========== 6. AI 原生 (73-95) ==========
  {
    id: 'ai-chat',
    code: '73',
    title: 'Bubble 流式对话与角色气泡',
    subtitle: '角色气泡分层对齐、逐字流式生成与随时中止、引用溯源与点赞/复制操作条。',
    category: 'AI 原生',
    ruleId: 'ai-chat',
    highlights: ['流式打字', '随时停止', '引用来源'],
    dontText: '用户和 AI 消息全部左对齐同色导致阅读混淆；模型输出跑偏时底部没有流式停止或可折叠追溯入口。'
  },
  {
    id: 'ai-conversations',
    code: '74',
    title: 'Conversations 多会话历史管理',
    subtitle: '按今天/近 7 天时间分组的会话列表，支持置顶会话、关键词检索与新建/删除线程。',
    category: 'AI 原生',
    ruleId: 'ai-conversations',
    highlights: ['时间分组', '置顶会话', '搜索过滤'],
    dontText: '几十条历史对话无分组平铺，每行挂满置顶/编辑/删除彩色图标造成视觉噪点，折叠侧栏时图标对齐错乱。'
  },
  {
    id: 'ai-thought',
    code: '75',
    title: 'ThoughtChain 思维链推理过程',
    subtitle: '可折叠多步推理节点、等宽耗时对齐与运行/暂停/失败重试执行链控制。',
    category: 'AI 原生',
    ruleId: 'ai-thought',
    highlights: ['可折叠推理', '耗时对齐', '失败重试'],
    dontText: '把几百行原始 JSON 工具日志与报错堆栈直接展开在正文气泡上方，用户划三屏才能看到最终答案。'
  },
  {
    id: 'ai-tool-calls',
    code: '76',
    title: 'ToolChips 智能体工具调用芯片',
    subtitle: '参考 Beautiful UI ToolChips：紧凑行内芯片展示工具调用状态（执行中/成功/变更行数），点击可展开入参出参。',
    category: 'AI 原生',
    ruleId: 'ai-tool-calls',
    legacySpecId: 'ai-thought',
    highlights: ['工具芯片', '变更行数', '入参出参折叠'],
    specRules: [
      '工具调用以紧凑行内胶囊呈现在思考流中，避免每次调用占用整张大卡片。',
      '文件编辑类工具标注 +增 / -删 行数统计，点击展开详细请求参数与执行返回。'
    ],
    dontText: '把工具原始 JSON 返回直接整段打印在对话正文里刷屏。',
    verifyChecks: ['支持点击芯片展开/收起调用详情', '状态区分执行中、成功、失败三态']
  },
  {
    id: 'ai-prompts',
    code: '77',
    title: 'Welcome 引导与 Prompts 建议卡',
    subtitle: '空态破冰欢迎区、意图分类提示卡网格与对话结束后的低噪追问建议条。',
    category: 'AI 原生',
    ruleId: 'ai-prompts',
    highlights: ['空态破冰', '意图分类', '追问建议'],
    dontText: '刚打开 AI 助手只有干瘪的空白输入框导致不知能干什么；或者每条回复下面堆砌五六张花哨大图卡片抢走正文视线。'
  },
  {
    id: 'ai-prompt-bar',
    code: '78',
    title: 'Prompt Bar 全能指令输入栏',
    subtitle: '@ 数据源连接浮层、/ 快捷指令、模型切换、语音听写及 Rounded / Pill 双形态。',
    category: 'AI 原生',
    ruleId: 'ai-prompt-bar',
    highlights: ['@ 数据源浮层', '模型切换', 'Rounded / Pill'],
    dontText: '输入框只有一个干瘪的 input 和发送按钮；用户要切换数据源集成或模型必须离开页面跳去系统设置。'
  },
  {
    id: 'ai-attachments',
    code: '79',
    title: 'Attachments 对话附件横轨',
    subtitle: '参考 AntD X Attachments：输入栏上方可横向滚动的附件条，区分图像缩略图与文档图标，支持进度与移除。',
    category: 'AI 原生',
    ruleId: 'ai-attachments',
    highlights: ['附件横轨', '图片/文档区分', '单条移除'],
    specRules: [
      '对话附件横向单行排布并支持左右滚动，不把输入区垂直撑破。',
      '图片附件展示方形预览缩略图，代码/PDF 展示类型角标与大小，每项右上角提供单独移除按钮。'
    ],
    dontText: '上传 6 个文件后竖向堆叠占满半个屏幕，遮住上方对话历史。',
    verifyChecks: ['支持添加模拟文件并展示上传进度', '点击关闭钮可独立移除单条附件']
  },
  {
    id: 'ai-file-folder',
    code: '80',
    title: 'FileCard / Folder 智能体文件目录卡',
    subtitle: '参考 AntD X FileCard/Folder：Agent 生成的产物文件夹汇总与可折叠文件清单，点击即预览内容。',
    category: 'AI 原生',
    ruleId: 'ai-file-folder',
    highlights: ['产物文件夹', '类型图标', '一键预览'],
    specRules: [
      '文件夹头部汇聚文件总数与总大小，点击可折叠或展开子文件列表。',
      '点击单个文件卡片可在右侧或下方预览片段与执行下载。'
    ],
    dontText: 'Agent 输出 8 个源码/报告文件时只丢出一串无格式纯文本路径。',
    verifyChecks: ['文件夹支持展开收起', '点击文件条目高亮选中并切换预览内容']
  },
  {
    id: 'ai-actions',
    code: '81',
    title: 'Actions 回复尾部操作条',
    subtitle: '参考 AntD X Actions：AI 回复下方的复制、重新生成、赞/踩、朗读与溢出更多菜单反馈。',
    category: 'AI 原生',
    ruleId: 'ai-actions',
    highlights: ['赞踩互斥', '重新生成', '反馈状态'],
    specRules: [
      '动作按钮默认低饱和弱灰，悬停加深；点赞与点踩互斥，选中后高亮并可收集反馈原因。',
      '点击复制即时变更图标为“✓ 已复制”2 秒，点击重新生成触发回复刷新反馈。'
    ],
    dontText: '在每条 AI 回复下方铺满一排高饱和彩色实心按钮，抢夺正文注意力。',
    verifyChecks: ['赞踩状态互斥高亮', '复制按钮给出清晰完成提示', '溢出更多菜单可正常展开']
  },
  {
    id: 'ai-approval',
    code: '82',
    title: 'Approval Card 人机协同审批卡',
    subtitle: '写操作与高风险动作执行前的人机介入确认卡，支持方案单选、条款勾选与拒绝/补充说明。',
    category: 'AI 原生',
    ruleId: 'ai-approval',
    highlights: ['人机介入', '风险提示', '决策回传'],
    dontText: 'Agent 直接修改线上配置并只回一句「已改好」，用户既看不到改了哪几个字段，也没有机会微调或跳过。'
  },
  {
    id: 'ai-loading',
    code: '83',
    title: 'Loading State 像素点阵与流光计时',
    subtitle: '3×3 像素矩阵动画（Drive/Dots/Orbit/Surfer）、流光状态文案与等宽实时耗时。',
    category: 'AI 原生',
    ruleId: 'ai-loading',
    highlights: ['4 种点阵模式', 'Shimmer 文案', 'tabular-nums 计时'],
    dontText: '等待 20 秒以上只放一个死板的大转圈和静态「加载中…」，用户分不清是否卡死，计时数字未开启 tabular-nums 导致每秒横向抖动。'
  },
  {
    id: 'ai-tasks',
    code: '84',
    title: 'Task Rows 实时 Agent 任务行',
    subtitle: '运行/失败/完成三态任务行、等宽对象计数，支持 Capsules 悬浮卡与 List 列表切换。',
    category: 'AI 原生',
    ruleId: 'ai-tasks',
    highlights: ['三态任务流', 'Capsules / List', '日志可展开'],
    dontText: '多个后台并发任务只打印一段纯文本日志或单一阻塞进度条；单条任务失败后只能整页重来。'
  },
  {
    id: 'ai-recommendation',
    code: '85',
    title: 'Recommendation Card 置信度建议卡',
    subtitle: '内联实体徽章、分段置信度刻度条、可展开备选方案（Alternatives）与采纳动作。',
    category: 'AI 原生',
    ruleId: 'ai-recommendation',
    highlights: ['置信度刻度', '备选方案', '一键采纳'],
    dontText: 'Agent 直接弹出生硬模态框逼用户点确认，既没有标注建议把握度（置信度），也找不到备选方案。'
  },
  {
    id: 'ai-context-cards',
    code: '86',
    title: 'Context Cards RAG 知识切片卡',
    subtitle: '顶部切片总数与格式筛选，展示等宽字符长度、命中片段与底部来源文件条。',
    category: 'AI 原生',
    ruleId: 'ai-context-cards',
    highlights: ['RAG 切片', '字符数对齐', '来源追溯'],
    dontText: 'RAG 引用只塞在回答结尾的 [1][2] 上标数字里，既不展示检索命中的原文片段与字符跨度，也看不到来源文件类型。'
  },
  {
    id: 'ai-diff-table',
    code: '87',
    title: 'Diff Table 表格式 AI 修改审批',
    subtitle: '红底删减行点击切换、绿底新增行复选控制、实时变更计数与“应用 N 项变更”主钮。',
    category: 'AI 原生',
    ruleId: 'ai-diff-table',
    highlights: ['点击切换采纳', '增删行高对比', '动态计数应用'],
    dontText: 'AI 提议批量删减或新增几十条数据记录时直接覆盖原表，或只用一段文字列表让用户对照，没有表内红绿高对比逐行审批。'
  },
  {
    id: 'ai-command-search',
    code: '88',
    title: 'Search 紧凑指令搜索面板',
    subtitle: '支持实时过滤、键盘 ↑/↓ 联动高亮与无结果空态的紧凑 Agent 指令检索器。',
    category: 'AI 原生',
    ruleId: 'ai-command-search',
    highlights: ['实时过滤', '键盘导航', '零匹配空态'],
    dontText: 'Agent 指令搜索面板做得像超宽全页列表，既不支持 ↑/↓ 方向键切换高亮，输入无匹配词时也只剩一片尴尬空白。'
  },
  {
    id: 'ai-flowchart',
    code: '89',
    title: 'Flowchart Agent 条件工作流画布',
    subtitle: '点阵背景画布呈现 Trigger 触发节点与可点击内联胶囊的 If / Else If 条件链。',
    category: 'AI 原生',
    ruleId: 'ai-flowchart',
    highlights: ['点阵画布', 'Trigger 连线', '内联胶囊条件'],
    dontText: 'Agent 条件路由只能让用户手写复杂的 YAML/JSON 表达式，节点间缺少空间连接引导与直观的点阵画布边界。'
  },
  {
    id: 'ai-insight-cards',
    code: '90',
    title: 'Insight Cards 翻页洞察与趋势擦洗',
    subtitle: '翻页式洞察卡、涨跌指标芯片、支持悬停/拖动擦洗读数的趋势图与追问按钮。',
    category: 'AI 原生',
    ruleId: 'ai-insight-cards',
    highlights: ['翻页洞察', '趋势图擦洗', '涨跌对比芯片'],
    dontText: '把十几张大号分析图表全部铺在用户首页，数据涨跌缺少明确红绿对比芯片，鼠标移上去也无法精确擦洗读数。'
  },
  {
    id: 'ai-code-block',
    code: '91',
    title: 'Code Block 行号源码与 Diff 切换',
    subtitle: '带行号槽与一键复制的等宽代码块，底部支持 Code 与统一 Diff 视图平滑切换。',
    category: 'AI 原生',
    ruleId: 'ai-code-block',
    highlights: ['等宽行号', 'Code / Diff 切换', '一键复制'],
    dontText: 'AI 生成代码块没有固定行号槽和复制出口；展示代码修改时把新旧两份完整文件上下贴在一起，无法快速看清改了哪几行。'
  },
  {
    id: 'ai-fine-tune',
    code: '92',
    title: 'FineTuneCard 属性微调检查器',
    subtitle: 'Agent 侧属性微调检查器：Row/Col/Grid 布局切换、支持步进拖动数值输入框与复位控制。',
    category: 'AI 原生',
    ruleId: 'ai-fine-tune',
    legacySpecId: 'ai-workspace',
    highlights: ['属性检查器', '数值拖动微调', '实时预览联动'],
    dontText: '参数微调让用户手写裸 JSON 配置对象，缺少范围限制与预设档位；改完只能手工重置。'
  },
  {
    id: 'ai-selection-actions',
    code: '93',
    title: 'SelectionActions 划词改写浮条',
    subtitle: '划选正文即在选区上方浮现 AI 操作条（解释 / 润色 / 精简 / 翻译），一键原位替换生成结果。',
    category: 'AI 原生',
    ruleId: 'ai-selection-actions',
    legacySpecId: 'ai-workspace',
    highlights: ['划词悬浮条', '原位替换', '撤销还原'],
    specRules: [
      '仅在用户确实选中或点击示例文本段落后浮现，不遮挡正在编辑的文本行。',
      '提供 Explain / Improve / Shorten 等高频动作，执行替换后保留“撤销”回到原文入口。'
    ],
    dontText: '浮条位置写死在页面左上角，导致用户选中右下角文字时还要跨屏去点操作按钮。',
    verifyChecks: ['选中不同片段触发浮条与对应改写', '支持一键替换与撤销还原']
  },
  {
    id: 'ai-agent-screen',
    code: '94',
    title: 'Agent Screen 智能体实时视口',
    subtitle: '16:10 模拟桌面工作区，包含动态光标、悬停接管遮罩及 Working / Loading 状态切换。',
    category: 'AI 原生',
    ruleId: 'ai-agent-screen',
    highlights: ['16:10 视口', '光标示教', 'Working / Loading'],
    dontText: 'Browser/Computer-Use 类 Agent 在后台默默运行几分钟没有任何可视化视口；或强行把桌面流塞进不定高卡片撑破页面排版。'
  },
  {
    id: 'ai-label',
    code: '95',
    title: 'AI Label 生成内容可解释性标识',
    subtitle: '参考 IBM Carbon AI Label：明确标记 AI 生成字段/建议的角标，点击弹出模型、置信度与数据依据说明。',
    category: 'AI 原生',
    ruleId: 'ai-label',
    highlights: ['AI 透明标识', '模型与来源浮层', '接管切换'],
    specRules: [
      '所有由大模型自动填充或生成的结论字段旁应带轻量 AI 标识，避免用户误以为是人工审核定稿。',
      '点击 AI Label 弹出解释性面板，展示模型版本、输入上下文依据与“人工接管编辑”开关。'
    ],
    dontText: '让 AI 自动改写核心业务字段却不留任何来源标记，出问题后无法追溯。',
    verifyChecks: ['点击 AI Label 弹出可解释浮层', '支持一键接管为人工编辑态']
  }
]

/**
 * 兼容旧 47 项拆分 ID 与 12 系统合并前的原始 key
 */
export const LEGACY_COMPONENT_ID_ALIASES: Record<string, ComponentId> = {
  // 旧 47 项中被精细拆分的规范 ID
  overlay: 'modal',
  'date-upload': 'date-picker',
  'transfer-tags': 'transfer',
  'descriptions-timeline': 'descriptions',
  'calendar-diff': 'calendar',
  'alert-toast': 'alert',
  'progress-skeleton': 'progress',
  'ai-workspace': 'ai-fine-tune',

  // 12 个 staging 系统中被归一化合并的 raw componentKey
  'extended-fab': 'float-button',
  'fab-menu': 'float-button',
  'navigation-rail': 'sidebar-nav',
  'app-bars': 'toolbar',
  'apple-window-toolbar': 'toolbar',
  'antd-input': 'input',
  'tdesign-input-family': 'input',
  'semantic-fields': 'input',
  'checkout-workspace': 'checkout-form',
  'resource-table': 'table',
  card: 'card-list',
  'm3-lists': 'card-list',
  'qrcode-statistic': 'qrcode',
  'issue-workspace': 'workspace-showcase',
  'deployment-workspace': 'workspace-showcase',
  'action-workspace': 'workspace-showcase',
  'apple-system-experiences': 'workspace-showcase',
  'x-provider': 'config-provider',
  popover: 'tooltip-popover',
  skeleton: 'skeleton-spin',
  spinner: 'skeleton-spin',
  'layout-inspector': 'ai-fine-tune',
  'selection-actions': 'ai-selection-actions',

  // 旧 alias 文件里的迁移键
  tooltip: 'tooltip-popover',
  'm3-toolbars': 'toolbar'
}

export function resolveCanonicalComponentId(raw: string): ComponentId | undefined {
  if (!raw) return undefined
  if (COMPONENTS_CATALOG.some((c) => c.id === raw)) {
    return raw as ComponentId
  }
  return LEGACY_COMPONENT_ID_ALIASES[raw]
}

export function getComponentCatalogById(id: string): ComponentCatalogItem {
  const resolved = resolveCanonicalComponentId(id)
  return COMPONENTS_CATALOG.find((c) => c.id === resolved) ?? COMPONENTS_CATALOG[0]
}
