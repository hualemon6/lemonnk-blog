# LemonNK Blog · 交接文档

这份文档介绍项目当前的视觉架构与工程结构，供后续接手的 Agent 或开发者快速定位。

## 1. 项目概览

一个用 Astro 生成的个人博客，采用极简黑白明暗对照（Chiaroscuro）与工业级交互装置美学（Dieter Rams / Rauno Freiberg 风格），部署在 GitHub Pages。

| 项 | 值 |
|---|---|
| 线上地址 | https://hualemon6.github.io/lemonnk-blog/ |
| 仓库 | https://github.com/hualemon6/lemonnk-blog |
| 站点署名 | LemonNK（GitHub 用户名 `hualemon6`） |
| 本地预览 | http://127.0.0.1:4321/lemonnk-blog/ |

## 2. 技术栈与排版字体

| 依赖 / 资源 | 说明 | 用途 |
|---|---|---|
| astro (^7.2.0) | 静态站点生成 | 构建期生成全部静态路由 |
| remark-math + rehype-katex + katex | 构建期公式渲染 | 行内与独立行数学公式 |
| Shiki | Astro 内置双主题 | 代码块亮 / 暗双套配色变量 |
| Newsreader (300..600 + Italic) + Noto Serif SC | 光学尺寸人文衬线 | `Hello, world.` 雕塑字形、标题与文学引用 |
| Plus Jakarta Sans + JetBrains Mono | 正文无衬线 + 等宽字体 | 正文阅读、编号、实时时钟、指标胶囊与代码 |

无前端框架、无 UI 库；所有微粒流体画布、弹簧液态玻璃透镜、4 套项目原理仿真与关于页互动装置均为零依赖原生 TypeScript / Canvas 2D。

## 3. 核心视觉与交互架构

1. **全胶囊弹簧液态玻璃导航（`src/components/Header.astro`）**：
   - 胶囊结构：`LemonNK` | `主页` · `项目` · `关于` | `明暗` · `EN` · `GitHub`。
   - `.liquid-lens` 贯穿全部 7 个交互项，内置二阶弹簧动力学（移动时水滴随速度拉伸形变）+ SVG 光学折射滤镜 + 指针焦散高光。
2. **主页：微粒丝绸流体场 + `Hello, world.` 光学键入雕塑（`src/pages/index.astro` + `src/components/LatentField.astro`）**：
   - 880 枚景深光尘在无散度旋度场中留驻丝绸残影（暗色曜石银丝 / 亮色白纸松烟），支持鼠标涡旋与逐字击键声学涟漪共振。
   - 下方直达聚光灯文章索引（悬停高亮，其余行退隐）。
3. **项目页：1px 追光玻璃展柜 + 4 套实时交互仿真（`src/pages/projects.astro` + `src/components/ProjectItem.astro`）**：
   - 顶部滑动胶囊章节条 + 1px 钛金属指针追光折射玻璃展柜（支持点击、前后按钮、滚轮、键盘与滑动切换）。
   - 右侧内置 4 套随鼠标实时交互的 Canvas 原理仿真：
     - `01 OpenVocabDet`：CLIP 语义准星扫描候选框与重排序锁定（`49.64 AP`）。
     - `02 NJU Rule RAG`：语义最近邻 Top-6 文档片段光束检索与脉冲汇聚（`1.76s`）。
     - `03 CIFAR-10 CNN`：随鼠标三维视差倾斜的等轴卷积特征层叠与残差跳跃脉冲（`x + F(x)`）。
     - `04 OnlineQuiz`：三路数字逻辑方波脉冲与本地文档页视差渲染。
4. **关于页：「数字标本盒 · Personal Cabinet」四模块交互式 Bento（`src/pages/about.astro`）**：
   - 移除旧版静态雷达图，重构为四件统一带 1px 追光折射边框的工业级个人互动切片：
     - **模块 01 · 署名与天文钟**：悬停双态表情头像、`LemonNK.`、南京 `UTC+8` 实时秒针时钟、身份坐标胶囊与文章/项目计数直达。
     - **模块 02 · 《新地球》黑胶留声机**：各向异性光泽旋转黑胶盘面、平滑起落机械唱臂、16 轨动态音频波形（点击唱盘可切换播放 / 暂停）及 Apple Music 直达链接。
     - **模块 03 · 枕边回响语录匣**：接入 `src/data/quotes.json` 全部 16 条收藏语录，点击「↻ 换一则」或语录本体触发光学失焦溶解切换。
     - **模块 04 · 磁力思维向量场**：二阶弹簧阻尼磁针阵列（鼠标掠过时磁针顺滑指向指针并点亮朱砂尖端，点击产生径向角动量激波）。
