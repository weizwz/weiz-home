# weiz-home

[中文](README.md) | [English](README.en.md)

简洁优雅、具备工程蓝图（Editorial Blueprint）美感的个人主页展示项目 `home page`。

![](public/preview/image.png)

## 界面风格与交互特性

融合 **Tailwind CSS 官网** 的工程蓝图网格与 **知了工具箱** 的极简开发者工作台美学：

- **蓝图斜线轨道与氛围焦点**：`xl` 以上宽屏在 `max-w-7xl` 主内容区两侧保留 `w-10` `.blueprint-hatch` 竖向斜线轨道；Hero 采用 `.hero-spotlight` 无缝聚光层、`.blueprint-dots-masked` 渐隐点阵底纹与十字准星（`+`）装饰，右侧配有固定深色交互式代码终端卡片（`profile.ts` / `stack.json` / `links.sh`）。
- **动静交替的内容区块**：
  - `01 / Featured Projects`（推荐项目）：顶部 `01~07` Tab 切换轨配合 `5s` 线性进度条与自动焦点舞台轮播（支持悬停暂停、手动暂停与键盘方向键切换）。
  - `02 / Cover Generator`（ThisCover）：3 列错向垂直滚动封面瀑布流，支持上下边缘渐隐（`.mask-fade-y`）、悬停暂停浮现「查看大图」按钮，点击以 `450ms` 平滑过渡弹出高清预览弹窗。
  - `03 / Knowledge & Notes`（唯知笔记）：内置可交互的响应式视口标尺（`Desktop 1280px` / `md 768px` / `sm 375px`）。
  - `04 / Articles & Notes`（技术文章）：3 列工程索引网格，支持分类筛选与数量徽章、展开/收起控制。
  - `05 / About & Contact`（关于我）：非对称 Bento 布局，搭配高对比度暗色指标卡片（`// developer.metrics`）。
- **原生双主题支持**：支持 `System / Light / Dark` 三态切换（首屏内联脚本消除闪烁），Tailwind CSS v4 `@custom-variant dark` 与 Ant Design v6 `ConfigProvider` 算法同步联动。
- **Compositor 级克制动效**：基于 `--ease-out`（`cubic-bezier(0.23, 1, 0.32, 1)`）仅驱动 `transform` 与 `opacity`，并完整提供 `prefers-reduced-motion` 降级。

## 技术栈

- React 19 + React Router 8 + Vite 8 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Ant Design v6 (`ConfigProvider` 动态明暗主题 + `@ant-design/icons`)
- `@iconify/react`（文章卡片图标）

## 本地开发与构建

```bash
# 安装依赖
pnpm i

# 本地开发
pnpm run dev

# 类型检查
pnpm run typecheck

# 生产构建
pnpm run build
```

_本地开发推荐使用 `pnpm run dev`。_

## 部署

支持部署到 Cloudflare Pages 或 Vercel：

```bash
# 登录 Cloudflare
npx wrangler login

# 部署
pnpm run deploy
```

## 其他说明

- 带壳截图工具：https://mockuphone.com/
- Iconify 图标 API：https://iconify.design/docs/icon-components/react/
- 文章卡片图标：使用 `@iconify/react` 构建，详见 `app/utils/Icon.ts` 与 `app/components/common/Icon.tsx`
- 文章订阅接口：`https://note.weizwz.com/feed.xml`，解析逻辑见 `app/routes/home.tsx` 的 `parseRSS` 方法
- 设计规范与工作流：见 [.agent/workflows/weiz-style.md](.agent/workflows/weiz-style.md)、[.agents/rules/ui-design-system.md](.agents/rules/ui-design-system.md) 与 [.agents/skills/weiz-ui-design/SKILL.md](.agents/skills/weiz-ui-design/SKILL.md)
