# 隔离组件与设计系统采集进度

## 升级后的交付协议（优先于下方原始范围）
- [x] 已迁移有效实现至 `systems/<systemId>/components/`；旧目录仅保留兼容 index。
- [x] 12 个系统/风格目录均有 registry.ts、tokens.css、CATALOG_AUDIT.md 与 components。
- [x] 共享 StagedComponentEntry 类型与 systems/index.ts 聚合入口。
- [x] 官网目录审计：Ant Design/X/Pro 96、Material3 36、TDesign React Web 71、Carbon Core 42、Polaris Web Components 50、Apple HIG 64、Geist 75 个已观察主题/组件链接。
- [x] Linear / Stripe / Notion / Neo-Brutalism 已明确公开目录证据边界，不编造官网全量。
- [x] form / date-picker 在 AntD、M3、TDesign 使用相同标准键与各自独立实现。
- [x] M3 Actions/Choices/Chips/Toolbars 14 个具名组件：ActionControls.tsx + CSS。
- [x] M3 Content/Navigation 11 个具名组件：ContentAndNavigation.tsx + CSS。
- [x] M3 Dialog/Snackbar/Progress/Loading/Sheets/Time 7 个具名组件：FeedbackAndTime.tsx + CSS。
- [x] M3 新增上述组已通过全项目类型检查；完整 1:1 验证尚未完成。
- [x] AntD 通用基础 8 个演示模块：General.tsx + CSS，含 Button/Typography/Badge/Tag/Space/FloatButton/BorderBeam。
- [x] AntD 导航布局 7 个演示模块：Navigation.tsx + CSS，含键盘 Tabs、Pagination、Steps、可拖分栏。
- [x] AntD 输入 8 个演示模块：Inputs.tsx + CSS，含 Select、Cascader、TreeSelect、Transfer 等。
- [x] AntD 反馈/数据/AI/补充组件已注册；Upload、Color/Time、可扫描 QR、2000 行真实窗口化虚拟列表。
- [x] TDesign GeneralNavigation、Inputs、Feedback、DataDisplay、ImageAndGuide、TimePicker、QRCode 已实现，独立结构不复用 AntD DOM。
- [x] Carbon Inputs、NavigationAndContent、Feedback 已实现，含 UI shell、Tile、Structured list、Toggletip、AI label。
- [x] Polaris 语义字段/动作/反馈/日期/颜色/媒体模块已实现；旧 ResourceTable 单独标明版本边界。
- [x] Polaris 高频标准槽位已细化至 26 项：button、form、date-picker、select、table、modal、drawer、tabs-segmented、pagination、choice-controls、alert、empty-result、tag-chip 等均有独立 Demo/registry entry；当前版 Web Components 与旧 React ResourceTable 的版本边界仍保留。
- [x] Geist DeveloperPrimitives、ContentAndOverlays、Specialized、TimeVideo 已实现。
- [x] Apple HIG 常见 macOS 控件/菜单/Alert/Sheet 已实现；平台专属系统体验未冒充 Web 实现。
- [x] Apple HIG 高频 Web 可还原控件已扩充至 25 项，新增独立 time-picker、select、tabs-segmented、toolbar（exclusive）、breadcrumb、mention-tags、slider-rate、notification；Widget、Live Activity、Watch 等纯平台特性继续标明不适用。
- [x] QR 编码经 macOS Vision 真实解码验证为 https://a.co；支持 Version1-L、17 UTF-8 字节。
- [x] 独立 Vite 生产构建已通过；CSS 转义告警已修复，仍有全量验收台 JS 大包提示，未接入主站。
- [ ] AntD 全目录组件实现与逐状态 1:1 验证。
- [ ] TDesign 全目录组件实现与逐状态 1:1 验证。
- [ ] Material3 全目录逐状态 1:1 验证。
- [ ] Carbon 全目录组件实现与逐状态 1:1 验证。
- [ ] Polaris 当前版全目录组件实现与逐状态 1:1 验证。
- [ ] Apple HIG 主题平台适用性审计与组件实现。
- [ ] Geist 全目录组件实现与逐状态 1:1 验证。
- [ ] BeautifulUI 全部增强行为与逐状态 1:1 验证。

下方原始阶段清单记录已落盘子模块，不表示升级后全目录完成。

## 验收口径
- 仅写入 `web/src/staging/` 与 `UI设计规范/styles/_staging/`，不接入主路由，不改主控文件。
- 复刻精度按实际可观测证据记录；未经截图差分、实测的尺寸和 token 不宣称像素级一致。
- 所有组件默认导出并经 index.ts 命名导出；每组件配独立 CSS；所有交互为本地演示，不调用真实支付/上传/AI 服务。
- 每目录完成后运行 TypeScript 检查；风格包另做跨目录 TypeScript 检查。

## 阶段一 beautifului
以下 21 项源码与 CSS 均已存在并通过类型检查；因原始要求为“全部增强交互 + 像素级 1:1”，仍保留未验收勾选，不以单纯落盘代替完成。
已额外修复：Search 键盘导航、Streaming 操作按钮、TaskRows 手动重试、Prompt Canvas 波形、DiffTable 实际应用/撤销、Flowchart Else If、FineTune 实时预览、AgentScreen 路径光标/暂停、Portal 主题隔离。
- [ ] 01_LoadingState.tsx
- [ ] 02_Thinking.tsx
- [ ] 03_StreamingText.tsx
- [ ] 04_ApprovalCard.tsx
- [ ] 05_ToolChips.tsx
- [ ] 06_TaskRows.tsx
- [ ] 07_Chat.tsx
- [ ] 08_PromptBar.tsx
- [ ] 09_RecommendationCard.tsx
- [ ] 10_ContextCards.tsx
- [ ] 11_DiffTable.tsx
- [ ] 12_RecordsTable.tsx
- [ ] 13_FilterTable.tsx
- [ ] 14_SidebarNav.tsx
- [ ] 15_Search.tsx
- [ ] 16_Flowchart.tsx
- [ ] 17_InsightCards.tsx
- [ ] 18_CodeBlock.tsx
- [ ] 19_FineTuneCard.tsx
- [ ] 20_SelectionActions.tsx
- [ ] 21_AgentScreen.tsx
- [ ] beautifului/index.ts 与目录类型检查

## 阶段二 ant-design-x
- [x] EditableProTable.tsx — 同目录 CSS；树行展开、行编辑校验、固定首尾列、密度和列设置。
- [x] AttachmentsBar.tsx — 同目录 CSS；实际本地文件选择、图片缩略图、拖拽、进度环、移除和失败重试。
- [x] SenderAdvanced.tsx — 同目录 CSS；技能槽、字数限制、键盘指令补全、可结束的语音演示态。
- [x] TourGuide.tsx — 同目录 CSS；测量目标区域的聚光灯、键盘焦点圈定、前后步进与跳过。
- [x] MentionAutoComplete.tsx — 同目录 CSS；@/#、异步联想、键盘选择、空态与失败重试。
- [x] AnchorWatermarkFloat.tsx — 同目录 CSS；IntersectionObserver 目录追踪、可定制水印、悬浮快捷操作。
- [x] ant-design-x/index.ts 与目录类型检查 — `tsc --noEmit` 退出码 0。

## 阶段二 tdesign-arco
- [x] ConditionBuilder.tsx — 递归 AND/OR、增删规则/组、空条件校验、实时表达式。
- [x] TreeTransfer.tsx — 组织树联级勾选、半选、双向移动、两侧检索与移除。
- [x] ColorPickerPanel.tsx — HSV 二维指针、键盘、色相/透明度、HEX/RGB/HSL 编辑转换。
- [x] ScheduleCalendar.tsx — 月/周、跨日条、日期导航、新建/编辑/删除与日期校验。
- [x] NotificationCenter.tsx — 分类、未读筛选、阅读、全部已读、归档撤销与告警重试。
- [x] tdesign-arco/index.ts 与目录类型检查 — `tsc --noEmit` 退出码 0；各组件同名 CSS。

## 阶段二 enterprise-majors
- [x] CarbonDataTableBatch.tsx — 零圆角、48px 行高、顶部纯蓝覆盖批量栏、展开详情与底线输入。
- [x] PolarisResourceTable.tsx — Annotated 双栏、多视图、Popover 筛选、批量发布、脏状态与底部保存栏。
- [x] Material3NavigationAndSheet.tsx — Tonal Rail、Filled 浮标输入、Segmented、扩展 FAB、可拖动关闭 Sheet。
- [x] AppleHigSourceListInspector.tsx — 磨砂 Source List、Inset 设置、开关、右键菜单与偏好状态。
- [x] enterprise-majors/index.ts 与目录类型检查 — `tsc --noEmit` 退出码 0；各组件同名 CSS。

## 阶段三风格包（每项含 tokens-raw.json / anatomy-spec.md / NativeShowcase.tsx / NativeShowcase.css）
- [x] vercel-geist — 四件套已齐，主实现 systems/vercel-geist/components/NativeShowcase；精确官网 token 全量核验未完成。
- [x] linear-dark — 四件套已齐，暗色 Issue 列表与 C/L/S 键盘菜单；公开全目录不可编造。
- [x] stripe-fintech — 四件套已齐，收入面板和 grouped Checkout 校验；仅测试信息，不发起支付。
- [x] notion-blocks — 四件套已齐，块插入/改型/拖动与 Table/Board/List 真实结构切换。
- [x] neo-brutalism — 四件套已齐，2px 黑边、硬阴影、按压位移与真实任务表单。

## 分段任务 2 / 3（2026-12-04）
- [x] Linear / Notion / Stripe / Neo-Brutalism 各保留原 Showcase，新增 12 个独立标准组件，四套均为 13 项注册入口。
- [x] 共同标准键：`button`、`form`、`input-number`、`select`、`date-picker`、`table`、`filter`、`tabs-segmented`、`modal`、`sidebar-nav`、`toast-message`、`ai-command-search`。
- [x] Linear：`systems/linear/components/LinearComponents.tsx` + `.css`；微紫暗夜、紧凑 Issue 单行与按行 C/L/S 上下文、自然语言日期与月导航、团队树、快速创建与底部状态/优先级药丸。
- [x] Notion：`systems/notion/components/StandardComponents.tsx` + `.css`；Property rows 原地编辑、Table/Board/List 独立 DOM、+ New、行内日期与提醒/End date、侧滑/居中 Peek。
- [x] Stripe：`systems/stripe/components/StripeComponents.tsx` + `.css`；贴合分组 Checkout、字段错误/Luhn/税号格式、动态上一周期、派生 KPI 与退款/对账状态、实际交易筛选；仅本地测试。
- [x] Neo-Brutalism：`systems/neo-brutalism/components/BrutalComponents.tsx` + `.css`；2px 黑边、4px 硬投影、按压位移、自绘跨年月历、真实筛选/删除恢复/命令执行。
- [x] 四套 `registry.ts`、`catalog.json`、`CATALOG_AUDIT.md` 已同步；每套 12 个不同 Component 函数、标准键无缺失或重复、anatomyDiff 为 2–3 条字面数组。
- [x] 48 个核心入口静态挂载通过；关键局部状态回归覆盖自然语言日期、行标签、数据库视图、新建、筛选、Checkout 校验、前周期边界、派生 KPI、2 月/跨年与删除恢复。
- [x] 主站 pages/data/components/site.css 共 39 个受保护文件的内容摘要与本轮记录一致；4 套原 NativeShowcase.tsx/.css 共 8 文件摘要一致；无新增 npm 依赖。
- [x] 全项目 `tsc --noEmit` 与 `check-staging.tsconfig.json` 检查通过。上述是本段核心演示验收，不代表官网全目录或像素级 1:1 验收完成。
- [x] 本段完成后停止，不自动进入分段任务 3。

## 分段任务 3 / 3（2026-12-04）
- [x] systems/index.ts 聚合导出完整 12 套，合计 313 项注册，无重复键/非法字段；缺失公共槽位见 coverage-summary.json.matrix。
- [x] 统一 Geist kbd-action → ai-command-search、Polaris tooltip → tooltip-popover、M3 m3-toolbars → toolbar；旧键迁移表位于 _scripts/component-key-aliases.json。
- [x] 100 份 CSS / 12 份 tokens / 39 组 keyframes / 4,819 个选择器审计通过。所有组件规则带所属 data-stg-system 容器边界，from/to 显式；Neo 历史 stg-neo 前缀作为兼容保留。
- [x] BeautifulUI 21 对编号组件及 14 本地资产完整；313 个全系统 SSR 挂载与 6 项 BeautifulUI 确定性局部状态回归通过。SSR/状态测试不等同完整浏览器 E2E 或像素差分。
- [x] 根目录 70 份过程脚本/截图/结果与旧 preview-build 已移动到 _scripts，未删源码；结果读写路径已同步，历史覆盖型生成器禁止批量重跑。
- [x] 全项目 tsc、跨风格包 tsc、npm run build 与 staging 独立构建均通过；两份构建仅有大 chunk 警告。
- [x] coverage-summary.json 升级为 schemaVersion 2 对象，含 systems / matrix / commonKeys / keyAliases；DELIVERY_FILES.json 与各目录最终注册快照已刷新。
- [x] FINAL_HANDOFF_REPORT.md 已生成，包含12套数量、27个公共键覆盖矩阵、导入/容器/懒加载契约、5套风格包路径、归档和已知边界。
- [x] 主站源码与依赖配置41文件摘要一致；构建输出dist按用户要求重新生成；未接入主站或修改正式风格目录。

## 总核查
- [x] 全目录文件、CSS 隔离与资源清理检查（静态审计；不代替完整浏览器泄漏测试）
- [x] 交互冒烟：全部313项SSR挂载 + BeautifulUI 6项局部状态回归；历史浏览器结果保留，未声称本轮重跑所有状态
- [x] 最终 npx tsc --noEmit、跨风格包 tsc、npm run build
- [x] 总交接报告
- [ ] 官网全目录逐状态/逐像素 1:1 最终验收（未完成，保留真实性边界）

## 查证记录
- Beautiful UI 官网静态抓取仅暴露 Search 卡片；继续用浏览器核实渲染后的结构。其他品牌以官网公开规范为来源，不冒称获取其私有实现。
