# weiz-home

简洁优雅、具备工程蓝图（Editorial Blueprint）美感的个人主页展示 `home page`。

![](https://p.weizwz.com/weizwz_home_fa1de45a5b1594a1.webp)

## 界面风格

融合 **Tailwind CSS 官网** 的工程蓝图网格与 **知了工具箱** 的极简开发者工作台美学：

- **蓝图斜线轨道与氛围焦点**：`xl` 以上宽屏在 `max-w-7xl` 主内容区两侧保留 `w-10` `.blueprint-hatch` 竖向斜线轨道；Hero 采用 `.hero-spotlight` 无缝聚光层与 `.blueprint-dots-masked` 渐隐点阵底纹
- **Compositor 级克制动效**：基于 `--ease-out` 的首屏错峰入场（`.animate-hero-enter`）与关键词微流光，并支持 `prefers-reduced-motion` 降级
- **双层嵌套画框**：外层微边框内衬 + 内层圆角卡片/浏览器预览框，去除厚重阴影与模糊色块
- **原生双主题支持**：支持 `System / Light / Dark` 三态切换（无闪烁首屏初始化），Tailwind CSS v4 `@custom-variant dark` 与 Ant Design `ConfigProvider` 算法同步联动
- **等宽技术锚点**：使用等宽字体呈现路径标识（`/ home`）、区块编号（`01 / Featured Projects`）与技术栈标签

## 技术栈

- React 19 + React Router 8 + Vite 8 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Ant Design v6 (`ConfigProvider` 动态明暗主题 + `@ant-design/icons`)
- `@iconify/react`（文章卡片图标）

## 执行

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

## 部署

部署到 Cloudflare Pages 或 Vercel：

```bash
# 登录 Cloudflare
npx wrangler login

# 部署
pnpm run deploy
```

_本地开发推荐使用 `pnpm run dev`。_

## 其他说明

- 带壳截图工具：https://mockuphone.com/
- Iconify 图标 API：https://iconify.design/docs/icon-components/react/
- 文章卡片图标：使用 `@iconify/react` 构建，详见 `app/utils/Icon.ts` 与 `app/components/common/Icon.tsx`
- 文章订阅接口：`https://note.weizwz.com/feed.xml`，解析逻辑见 `app/routes/home.tsx` 的 `parseRSS` 方法
- 设计规范与工作流：见 `.agents/rules/ui-design-system.md` 与 `.agents/skills/weiz-ui-design/SKILL.md`
