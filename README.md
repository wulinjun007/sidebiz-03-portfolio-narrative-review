# sidebiz-03-portfolio-narrative-review

方向 03：设计 / 交互岗「作品集叙事框架 + 大厂评审自检清单 + 1v1 结构诊断」公开核验站。

## 当前版本（v2 · 2026-12-17 迭代）

- **视觉**：Apple Keynote 风格深色 Bento 幻灯片 × 米白评审纸报告卡 × 赤陶批注色；系统字体（SF Pro / 苹方），零外部字体 / 脚本请求。
- **内容**：11 个章节——需求重写、AI 年薪分层、统一样题 + 全球坐标、18 个 GitHub 工作台、三分支流程、自检打分器、第一性原理 7 问、100× 杠杆、20 项风险、20+5 思维模型、设计系统与 6 轮去 AI 味、验证框架。
- **交互**：三分支切换（支持方向键）、场景加权自检打分器（实时算分 + 档位阶梯 + 红线预警 + 重置）、工作台类别筛选 + 展开详情。
- **可访问性**：系统字体、键盘可达、`:focus-visible`、`prefers-reduced-motion`、44px 触控目标、无外部依赖。

## 文件

- `index.html` / `styles.css` / `app.js`：站点本体（无构建步骤，可直接静态托管）
- `repos-data.js`：由 `samples/repos.json` 生成的前端数据（GitHub 逐库核验日 2026-12-17）
- `samples/`：18 库排名数据、核验快照与脱敏统一样题
- `report.md`：长文报告
- `iterations/ROUND_LOG.md`：去 AI 味迭代记录（R1–R6）

## 本地预览

```bash
python3 -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

## 部署

- 仓库：`wulinjun007/sidebiz-03-portfolio-narrative-review`
- GitHub Pages 源：`gh-pages` 分支根目录（与 `main` 同树，`.nojekyll` 静态直出），无自定义 Actions
- 线上：https://wulinjun007.github.io/sidebiz-03-portfolio-narrative-review/

不代写作品集，不承诺面试结果。证据口径见站点与报告。
