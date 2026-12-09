# linear-dark · 原生结构采集

## 来源和精度
- https://linear.app/docs/issues
- 本包为可交互结构研究；不是官方 React 组件库导出，也未声称像素级全量完成。

## 与通用后台的结构差异
- 低饱和深色多阶表面不是黑底大卡片；单行 Issue 高度 42px。
- 状态环、优先级图形和 C/L/S 键盘弹层属于操作结构。

## 演示与整合
- 主实现：web/src/staging/systems/linear/components/NativeShowcase.tsx。
- 四件套目录保留转导出，避免同一实现出现两份版本。
- CSS 前缀 stg-linear-；主题变量 --stg-linear-*。
- 所有状态在会话内，不连接真实上传、部署、AI 或支付服务。
