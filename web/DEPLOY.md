# SpecCraft 5 分钟公网发布指南

这份手册面向产品经理与非后端同学：不需要买服务器，也不需要写后端代码。按下面 **3 个步骤**操作，5 分钟内就能把 SpecCraft 发布到公网，并自动开通**全网实时在线人数**与**全网累计访问人次**统计。

> **说明**：如果暂时不想接统计数据库，可以**直接跳过第 1 步**，进入第 2 步发布网站。未配置环境变量时，网站会自动回退为本地模式，不影响任何页面功能。

---

## 第 1 步：开通免费 Supabase（开启全网在线 & 累计访问统计）

1. 打开 [https://supabase.com](https://supabase.com) 注册/登录，点击 **New project** 创建一个免费项目（Region 选离团队最近的区域，例如 `Singapore` 或 `Tokyo`）。
2. 等待 1~2 分钟项目初始化完成后，点击左侧菜单 **SQL Editor** → **New query**。
3. 打开本仓库中的 [supabase/presence.sql](supabase/presence.sql)，**完整复制里面的 SQL** 粘贴到编辑器，点击右下角 **Run** 执行。
   - 看到下方输出 `site_key = speccraft-web, total_visits = 0` 即表示建表与安全权限初始化成功（已自动开启 RLS，匿名用户只能只读与 +1 递增，无法删改数据）。
4. 获取两项环境变量：点击左侧 **Project Settings**（齿轮图标）→ **API**：
   - 复制 **Project URL** → 对应变量 `VITE_SUPABASE_URL`
   - 复制 **Project API keys** 下的 **anon / public** → 对应变量 `VITE_SUPABASE_ANON_KEY`

> **安全提醒**：只复制 `anon / public` 公钥，**绝对不要**把 `service_role` 私钥填到前端环境变量里。

---

## 第 2 步：把仓库推送到 GitHub（如已在 GitHub 可跳过）

确保仓库里保留 `web/` 和 `UI设计规范/` 两个目录（构建时会读取 `UI设计规范/styles/` 下的样式令牌并打包进静态产物，**不会**把其他无关文件暴露到公网）。

> 建议不要把本地 `.env.local` 提交到 Git 仓库，密钥统一在下方云平台后台填写。

---

## 第 3 步：一键托管发布（二选一，均免费）

### 方案 A：Cloudflare Pages（推荐，国内访问稳定、不限流量）

1. 登录 [https://dash.cloudflare.com](https://dash.cloudflare.com) → 左侧 **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，绑定你的仓库。
2. 在 **Build settings** 中填写：
   - **Root directory（根目录）**：留空（保持仓库根目录，这样构建时才能读到 `UI设计规范/`）
   - **Build command（构建命令）**：
     ```bash
     cd web && npm ci && npm run build
     ```
   - **Build output directory（输出目录）**：
     ```text
     web/dist
     ```
3. 展开 **Environment variables（环境变量）**，添加第 1 步复制的两项（可选）：
   - `VITE_SUPABASE_URL` = 你的 Project URL
   - `VITE_SUPABASE_ANON_KEY` = 你的 anon public key
   - （可选）`NODE_VERSION` = `20`
4. 点击 **Save and Deploy**，等待约 1 分钟即可获得 `https://xxx.pages.dev` 公网地址（后续可在 **Custom domains** 绑定自定义域名）。

> 仓库已内置 `web/public/_redirects` 与 `web/public/_headers`，构建后会自动复制到 `web/dist/`，确保 Hash/SPA 路由与静态资源长期缓存自动生效。

---

### 方案 B：Vercel（零配置、全球 CDN）

1. 登录 [https://vercel.com](https://vercel.com) → **Add New…** → **Project** → 导入你的 Git 仓库。
2. 在 **Configure Project** 中配置：
   - **Root Directory**：点击 Edit，选择 **`web`**（Vercel 默认开启 `Include files outside the root directory`，可正常读取上级 `UI设计规范/` 中的样式源文件；如果关闭了该选项请在 Project Settings → General 中确认已开启）
   - **Framework Preset**：`Vite`（会自动识别 `web/vercel.json`）
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`
3. 展开 **Environment Variables**，填入第 1 步复制的两项（可选）：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. 点击 **Deploy**，约 1 分钟即可获得 `https://xxx.vercel.app` 公网链接。

---

## 本地联调检查（可选）

如果想在本地验证 Supabase 统计是否通畅：

```bash
cd web
cp .env.example .env.local
# 编辑 .env.local 填入 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY
npm run dev
```

打开两个不同浏览器（或无痕窗口）访问本地地址：
- **在线人数**会实时变为 `2`，关闭其中一个窗口后自动回落为 `1`；
- **累计访问**每开启一个新会话递增 `1`，同一窗口内刷新页面**不会重复刷数**。

---

## 常见问题

- **Q：统计数字还是显示 1，没有同步？**
  - 检查云平台环境变量名称是否拼写完全一致（必须以 `VITE_` 开头），修改环境变量后需要点击一次 **Redeploy（重新部署）** 才会注入静态包。
  - 检查 Supabase 控制台 **Database → Tables** 是否已有 `site_stats` 表。
- **Q：Supabase 免费版会不会超出配额？**
  - 免费版支持 500MB 数据库 + 200 并发 Realtime 连接 + 200 万次 Realtime 消息/月，足够中小团队与公开展示站长期免费使用。
  - 即使 Supabase 服务暂时不可用或未配置密钥，前端也会自动静默降级为本地统计，**绝不会白屏或报错**。
