# neo-brutalism · 原生结构采集

## 来源和精度
- https://www.neobrutalism.dev/
- 本包为可交互结构研究；不是官方 React 组件库导出，也未声称像素级全量完成。

## 与通用后台的结构差异
- 2px 纯黑边、硬偏移实心投影、明快撞色区域组成强层级。
- 按压位移抵消阴影；任务表和行动表单使用不同块材质。

## 演示与整合
- 主实现：web/src/staging/systems/neo-brutalism/components/NativeShowcase.tsx。
- 四件套目录保留转导出，避免同一实现出现两份版本。
- CSS 前缀 stg-neo-；主题变量 --stg-neo-*。
- 所有状态在会话内，不连接真实上传、部署、AI 或支付服务。
