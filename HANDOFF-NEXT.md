# LemonNK Blog · 交接文档

这份文档只介绍项目当前的样子，供下一个接手的 Agent 或开发者快速定位。另一份 `HANDOFF.md` 是早期写作流程的说明，内容部分过时，以这份为准。

## 1. 项目是什么

一个用 Astro 生成的个人博客，部署在 GitHub Pages。

| 项 | 值 |
|---|---|
| 线上地址 | https://hualemon6.github.io/lemonnk-blog/ |
| 仓库 | https://github.com/hualemon6/lemonnk-blog |
| 站点署名 | LemonNK（GitHub 用户名 `hualemon6`） |
| 本地预览 | http://127.0.0.1:4321/lemonnk-blog/ |
| 最近提交 | `a6743f2 feat: rebuild the site as a dark immersive index` |

## 2. 技术栈

| 依赖 | 版本 | 用途 |
|---|---|---|
| astro | ^7.2.0 | 静态站点生成 |
| @astrojs/markdown-remark | ^7.2.2 | Markdown 处理器 |
| remark-math | ^6.0.0 | 数学公式解析 |
| rehype-katex | ^7.0.1 | 构建期公式渲染 |
| katex | ^0.16.47 | KaTeX 渲染核心 |
| rehype-external-links | ^3.0.0 | 外链统一新窗口 |
| Shiki | Astro 内置 | 代码高亮，输出 light / dark 双份颜色变量 |

没有前端框架、没有 UI 库、没有在线字体；交互是原生 JS。

## 3. 常用命令

```bash
npm run dev       # 本地开发，端口 4321
npm run build     # 构建到 dist/
npm run preview   # 预览构建产物
npx astro dev stop  # 停掉正在运行的 dev 进程
```

## 4. 部署

`.github/workflows/deploy.yml`：push 到 `main` → `npm ci` → `npm run build` → 上传 `dist` → 部署到 Pages。

`astro.config.mjs` 里 `site: 'https://hualemon6.github.io'`、`base: '/lemonnk-blog/'`。这是项目型仓库，页面路径都带 `/lemonnk-blog/` 前缀。

## 5. 目录结构

```
D:\blog\
├── astro.config.mjs            # site / base / Markdown 插件 / Shiki 双主题
├── package.json
├── .github\workflows\deploy.yml
├── public\
│   ├── favicon.svg
│   └── images\
│       ├── hero.png            # 首页首屏的全幅背景图
│       ├── posts\rnn-lstm-gru\ # 文章正文里引用的插图
│       └── profile\            # 头像（当前页面未引用）
├── src\
│   ├── components\
│   │   ├── Header.astro        # 浮动胶囊导航 + 液态玻璃滑块
│   │   ├── PostItem.astro      # 索引行
│   │   ├── PostMeta.astro      # 日期 / 阅读时长 / 标签行
│   │   ├── ProjectItem.astro   # 项目面板
│   │   └── RadarChart.astro    # 关于页的五维雷达图（构建期生成 SVG）
│   ├── config\
│   │   ├── site.ts             # 站名、GitHub、LeetCode 地址
│   │   ├── i18n.ts             # 中英文 UI 文案字典
│   │   ├── projects.ts         # 项目数据
│   │   └── metrics.ts          # 雷达图数据入口
│   ├── content.config.ts       # 文章集合的 loader 与 zod schema
│   ├── content\
│   │   ├── posts\              # 每篇文章一个 .md
│   │   └── post-versions\      # 双版本文章的 AI 版正文
│   ├── data\
│   │   ├── about.json          # 关于页的文字与事实链接
│   │   ├── quotes.json         # 语录数据
│   │   ├── projects.json
│   │   ├── metrics.json
│   │   └── post-editions.json  # 哪些文章启用 ME / AI 双版本
│   ├── layouts\
│   │   ├── Layout.astro        # 全站外壳：head、导航、内容区、页脚
│   │   └── PostLayout.astro    # 文章页外壳：标题、目录、正文、上下篇
│   ├── pages\                  # 文件名即路由
│   ├── styles\
│   │   ├── tokens.css          # 颜色、字体、宽度、间距变量
│   │   ├── global.css          # reset、链接、焦点、颗粒层、reduced-motion
│   │   └── prose.css           # 正文排版、代码块、表格、KaTeX
│   └── utils\
│       ├── path.ts             # 内部链接加 base 前缀
│       ├── reading-time.ts     # 阅读时长估算
│       └── client.ts           # 语言切换、代码块增强
├── studio\                     # 本地写作工具前端
├── tools\studio-server.mjs     # 本地写作工具后端（127.0.0.1:4177）
└── start-studio.cmd            # 启动写作工具
```

`studio/`、`tools/`、`start-studio.cmd`、`dist/`、`.astro/`、`dogfood-output/` 在 `.gitignore` 里。

`.superpowers/` 是设计过程中产生的 mockup 和截图，没有提交。

## 6. 页面与路由

| 路由 | 文件 | 内容 |
|---|---|---|
| `/` | `pages/index.astro` | 全幅首屏 + 完整文章索引 |
| `/archive/` | `pages/archive.astro` | 按年份分组的文章索引 |
| `/quotes/` | `pages/quotes.astro` | 一次一条的语录，滚轮 / 方向键 / 滑动切换 |
| `/projects/` | `pages/projects.astro` | 「体验 / 列表」两种视图，体验视图支持滚轮与方向键切换 |
| `/about/` | `pages/about.astro` | 站名、事实链接、发展指数雷达图、正文 |
| `/tags/` | `pages/tags/index.astro` | 全部标签与文章数 |
| `/tags/:tag/` | `pages/tags/[tag].astro` | 某个标签下的文章 |
| `/posts/:slug/` | `pages/posts/[slug].astro` | 文章页 |

归档、语录、项目三个页面存在，但不在顶部导航里，可以从文章元信息和页脚进入。

## 7. 当前界面构成

### 整体

- 全站只有深色一套配色，变量直接写在 `tokens.css` 的 `:root`，不读 `data-theme`。
- 底色是暖黑 `#12100e`，文字暖白 `#f0e9dc`，强调色珊瑚 `#ff8a5c`。
- `global.css` 里 `body::after` 盖了一层 SVG `feTurbulence` 颗粒，`opacity: .05`。
- 画布最大宽度 1280px，正文阅读宽度 680px，左右留白 48px（窄屏 20px）。
- 标题和正文都用系统无衬线；编号、日期、数字用等宽（`.mono`）。

### 首屏（首页）

- `public/images/hero.png` 铺满整屏，是一张 AI 生成的暖调沙丘夜景。
- `.hero` 用负 margin 抵消容器的 `padding-top`，让图出血到视口边缘。
- 图上有上下两段压暗渐变，文字在左下角。
- 文案只有站名 `LemonNK.` 和一行 `home.intro`。
- 图片有一个 70 秒的缓慢缩放动画，`prefers-reduced-motion` 下关闭。
- 右下角有 `SCROLL ↓` 提示，窄屏隐藏。

### 顶部导航

- `fixed` 浮在顶部居中的胶囊，半透明底 + `backdrop-filter: blur(20px)` + 细边框 + 内高光。
- 内容是站名 / 「索引 · 关于」/ 中英切换 / GitHub 图标。
- 导航里有一块 `.nav-glass` 液态玻璃滑块，跟随指针和当前页移动，缓动 `cubic-bezier(0.22, 1, 0.36, 1)` 420ms。
- 滑块的位置和宽度由 `Header.astro` 底部的 `<script>` 计算；字体加载完成、窗口缩放时会重算。

### 索引行

- `PostItem.astro`：编号 / 标题 / 点线引导 / 日期，一行一篇，不含摘要。
- 悬停时标题变珊瑚色、点线变亮。
- 窄屏下点线隐藏，日期换行。

### 文章页

- 标题用 clamp 放大，宽度限制在 22ch。
- 标题下方是横排的「本文目录」，来自 `render(post)` 返回的 `headings` 里 depth 为 2 的小节。
- 正文收窄到 680px；宽度 ≥1100px 时插图会放到 820px，比文字栏宽。
- 底部是上一篇 / 下一篇。
- 支持 ME / AI 双版本切换，由 `data/post-editions.json` 和 `content/post-versions/` 决定。

## 8. 内容放在哪里

| 要改的东西 | 位置 |
|---|---|
| 新增文章 | `src/content/posts/` 下新建 `.md` |
| 文章 frontmatter | `title`、`pubDate`、`tags`、`draft`、`mode`、`image`（schema 见 `content.config.ts`） |
| 草稿 | `draft: true`，不会出现在构建产物里 |
| 首屏背景 | 替换 `public/images/hero.png` |
| 首屏那句话 | `src/config/i18n.ts` 的 `home.intro` |
| 关于页文字 | `src/data/about.json` 的 `content` |
| 雷达图数值 | `src/config/metrics.ts` / `src/data/metrics.json` |
| 语录 | `src/data/quotes.json` |
| 项目 | `src/config/projects.ts` |
| 界面文案 | `src/config/i18n.ts` 的 `zh` 和 `en` 两份 |

## 9. 几个实现机制

**内部链接**：`astro.config.mjs` 有 `base`，硬编码的 `<a href="/...">` 不会自动加前缀，项目里的做法是走 `src/utils/path.ts` 的 `path()`。

**中英切换**：`i18n.ts` 提供字典，元素上标 `data-i18n="key"`；`client.ts` 的 `applyLang()` 替换 `textContent`。带 `{n}` 的文案用 `data-n` 传值。带 HTML 的文案（比如需要换行或强调色的）用 `data-i18n-html`，走 `innerHTML`。

**数学公式**：`remark-math`（开启了 `singleDollarTextMath`）+ `rehype-katex`（`throwOnError: false`），构建期渲染，无客户端 JS。KaTeX 的 CSS 在 `Layout.astro` 里 import。

**代码块**：Shiki 输出 light / dark 两套颜色变量。`client.ts` 给每个 `pre.astro-code` 包一层 `.code-block`，加语言名和 ◐ 切换按钮；代码块默认深色，可以单独切换，选择存在 `localStorage` 的 `code-theme`。

**当前页高亮**：`Header.astro` 用 `Astro.url.pathname` 去掉 `BASE_URL` 后和导航项比较。

## 10. 当前数据状态

- 公开文章 9 篇，草稿 1 篇（`lemon.md`）。
- 标签 7 个：AI、Agent、Robotics、Deep Learning、Notes、Personal、LeetCode。
- 语录 16 条。
- 项目 4 个。
- 关于页雷达图五个维度的数值目前都是 1，图形缩在中心；数值在 `metrics.ts` / `metrics.json` 里。
- `public/images/profile/` 下的两张头像当前没有被任何页面引用。

## 11. 本地写作工具

`start-studio.cmd` 会启动 `tools/studio-server.mjs`（只监听 127.0.0.1:4177）并打开 `http://127.0.0.1:4177/studio/`。

它提供文章列表、写作区、设置抽屉、防抖自动保存、Astro 真实页面预览，以及 build → commit → push 的发布流程。这部分不参与线上构建。
