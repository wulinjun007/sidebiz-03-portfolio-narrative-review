# 5 轮去 AI 味迭代记录（方向 03）

检索参考（2026-12-16 America/Los_Angeles）：真人设计评审批注场景 + GitHub 前端克制规范。视觉：米白纸面 / 炭黑 / 赤陶批注，区别于方向 01、02。

## R1
- 发现：初稿易滑向白底三列 + 紫蓝光晕
- 改动：`--bg #F3EBE0`、`--accent #B85C38`、衬线标题
- 验证：CSS 无 purple/violet/neon 关键词

## R2
- 发现：套话风险（赋能/闭环/一站式）
- 改动：证据口径、动作句、已知/未知分列
- 验证：`rg` 扫描 index/report 无「赋能」「打造闭环」

## R3
- 发现：纯静态说明书
- 改动：校招/社招/转 HMI 打分器，勾选驱动断层与档位
- 验证：本地勾选变更 `#tier-out`

## R4
- 发现：缺结构化图示
- 改动：18 库 SVG + branch-flows 三分支
- 验证：`diagrams/*.svg` 可被 object 加载

## R5
- 发现：现场质感不足
- 改动：三张场景图（评审桌/量表墙/1v1 平铺）+ 批注圈样式
- 验证：assets/*-web.jpg 存在；Chrome headless 截图

## 无头检查
- 本地 `python3 -m http.server` + Chrome headless
- 线上：`https://wulinjun007.github.io/sidebiz-03-portfolio-narrative-review/` 期望 GET=200

## 无头浏览器核验（2026-12-16 America/Los_Angeles）
- 本地 python3 -m http.server 8767 + Chrome headless：screenshots/r5-home.png、r5-scorer.png
- Top3：promptfoo CLI 可装（0.128.0）；langgraph 未安装；docker 不可用；模型 Key 缺失 → 实测受限
- 文案扫描：无「赋能/打造闭环」推销套话；CSS 无紫霓虹

## 线上核验（2026-12-16 America/Los_Angeles）
- https://wulinjun007.github.io/sidebiz-03-portfolio-narrative-review/ → HTTP 200
- index.html / styles.css / app.js / diagrams/repo-01.svg / report.md / branch-flows.svg → HTTP 200
- 仓库：https://github.com/wulinjun007/sidebiz-03-portfolio-narrative-review （main + gh-pages）
- 未创建自定义 Actions workflow；使用 gh-pages 分支静态部署

## R6 · 2026-12-17｜Apple Keynote 重构（v2）
- 发现：线上 3 张 AI 场景图（assets/*-web.jpg）全部 404（base64 仅存在未引用的 assets-data-*.js）；Hero 网格被图片固有宽度撑坏；AI 生成图含乱码文字；页面信息密度高、扫读弱。
- 改动：重写 `index.html` / `styles.css` / `app.js`；深色 Bento 幻灯片 + 米白评审纸报告卡 + 赤陶批注色；系统字体栈（零外部字体请求）；真实中文数据可视化（66 分评审卡、评分环、三分支节点图、吞吐杠杆条、设计系统色板/动效曲线）；删除 600KB 无用 base64 与 18 张旧 SVG；补充「全球坐标」4 个公开参考（ADPList / IxDF / UX Design Institute / NN/g）。
- 动效：160ms hover / 320ms 进入 / 560ms 展开，`cubic-bezier(.22,1,.36,1)`，仅 transform / opacity；IntersectionObserver 揭示；`prefers-reduced-motion` 下全部关闭；支持键盘方向键切换分支。
- 数据复核（2026-12-17）：18 库逐库 `gh api` 核验；11 个仓库有新 commit，stars 刷新；microsoft/autogen 已归档 → 维护分 9→2、总分 84→77、排名 #7→#14；`samples/repos.json`、`repos-data.js`、`samples/verified-repos.json`、`report.md` 同步。
- 验证：本地 1280×720 与 390×844 逐段截图检查；无横向溢出（scrollWidth ≤ innerWidth）；无外部资源请求；打分器切换场景权重与勾选算分/档位/重置通过；工作台筛选（全部 18 / 设计评审 2）与详情展开通过；键盘 ArrowLeft/Right 切换三分支通过。
