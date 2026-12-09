# stripe-fintech · 原生结构采集

## 来源和精度
- https://docs.stripe.com/elements/appearance-api
- 本包为可交互结构研究；不是官方 React 组件库导出，也未声称像素级全量完成。

## 与通用后台的结构差异
- 收入面板与 Checkout 分组字段分栏；细腻多层阴影建立信任层级。
- condensed 卡号组、失焦/提交校验与卡片联动预览；只允许测试数据演示。

## 演示与整合
- 主实现：web/src/staging/systems/stripe/components/NativeShowcase.tsx。
- 四件套目录保留转导出，避免同一实现出现两份版本。
- CSS 前缀 stg-stripe-；主题变量 --stg-stripe-*。
- 所有状态在会话内，不连接真实上传、部署、AI 或支付服务。
