# 方向 03 长文报告｜作品集叙事框架 + 大厂评审自检 + 1v1 结构诊断

> 研究：2026-12-16 · 迭代：2026-12-17 America/Los_Angeles  
> 站点：`https://wulinjun007.github.io/sidebiz-03-portfolio-narrative-review/`  
> 仓库：`https://github.com/wulinjun007/sidebiz-03-portfolio-narrative-review`  
> 证据纪律：不编造成交；小红书「累计已售」≠月销；闲鱼全店销量不可外推本垂直。

---

## 0. 方向与证据口径

- **场景**：设计 / 交互 / 游戏 UI 校招、社招、转行；作品集无回复或面试讲不清推演。
- **痛点**：缺的不是 Figma 模板，而是叙事混乱、状态不专业、不知评审看什么；公开模板易撞车。
- **已知证据（直接证据中）**：小红书榜单「设计求职资料与 UI/交互/作品集服务」仅 3 商品、累计已售合计 **493**：设计读心术 99 元 / 263；199 元 / 189；399 元 / 41。
- **邻近不可外推**：闲鱼通用简历模板店全店高销量 ≠ 设计岗叙事/诊断需求。
- **待验**：买家为「叙事框架/评审清单」还是「模板文件」付钱；¥29–79 成交样本；售后代改稿比例。

---

## 1. 第一件事：专家标准四点 + 重写需求

### 1.1 顶尖专家会做、用户没要求的事
1. 先定义**评审目标函数**与可复现 Rubric，而不是先美化页面。  
2. **双盲 / 对抗评审**：第二模型专门拆穿第一模型。  
3. 每条红线必须**引用原页/原句**。  
4. 按校招 / 社招 / 转 HMI **切换权重**。  
5. 把「不代写、不承诺过面、反馈轮次」写进交付边界。  
6. 建立脱敏评测集，持续测裁判漂移。

### 1.2 一手素材
脱敏原 PDF/网页、JD 原文、面试追问、拒信、版本 diff、评审官公开标准——不是美化后的成功案例 PPT。

### 1.3 方法与工具
六段叙事对齐、加权 Rubric、红队反证、LLM-as-judge+人工校准、A/B 对照。工具见第 3 章入选库。

### 1.4 客观依据
可复现分数、引用链、校准日志、咨询问法分布、GitHub commit 核验。

### 1.5 重写后的需求
7 天内，以脱敏作品集 + JD 为唯一输入，交付六段对齐图、场景加权红线表、反证追问单、1v1 诊断草稿（含引用）。禁止代写与录用承诺。成功线：咨询中「怎么讲项目」占比高于「只要模板」；止损线：模板导向过高或代改稿失控则降级/停止。

---

## 2. 第二件事：年薪层级 × 方向 03

| 层级 | AI 角色 | 立刻用法 | 护城河 |
|---|---|---|---|
| 30–80w | 效率放大器 | AI 填六段与清单，人审状态/约束 | 垂直案例手感 |
| 100–300w | 自动化实验台 | Agent 批量消融不同 Rubric | 私有评测集 |
| 500w–千万 | 假设+红队 | 设计新评审维度并攻击之 | 新标尺被引用 |
| 上亿 | 路线沙盘 | 清单/1v1/内训资源配置推演 | 下注权与信任 |

---

## 3. 第三件事：统一样题与 18 库研究

### 3.1 样题
**输入**：脱敏设计作品集 PDF/网页 + 目标 JD  
**动作**：本地客户端协同远程大模型 + 本地模型 + 多智能体  
**交付**：六段叙事拆解、大厂红线、反证追问、1v1 诊断草稿  
**通过**：红线可引用原文；分数可复现；人工退回只重跑失败段

### 3.2 检索
- 检索：2026-12-16 · 复核：2026-12-17 America/Los_Angeles  
- 查询：portfolio review AI、design critique、LLM-as-judge、multi agent document review、rubric evaluation、resume ATS（邻近）等  
- 评分：业务适配 40% + 本地远程协同 30% + 追踪恢复 20% + 维护许可 10%（Stars 同分参考）  
- 核验：`getRepository` + `listCommits`；入选 **18**（合格不足 20 则宁缺毋滥）  
- 2026-12-17 复核：11 个仓库有新 commit，stars 已刷新；**microsoft/autogen 已归档**，维护分 9→2，总分 84→77，排名 #7→#14（同分按业务适配排序）。

### 3.3 排名摘要

| # | 仓库 | score | sha | 状态 |
|---|---|---|---|---|
| 1 | promptfoo/promptfoo | 94 | 6260a04 | Top3 试跑：实测受限 |
| 2 | langchain-ai/langgraph | 92 | 4748a0f | Top3 试跑：实测受限 |
| 3 | langgenius/dify | 90 | 6e1b551 | Top3 试跑：实测受限 |
| 4 | crewAIInc/crewAI | 88 | bb07bbc | 源码或文档可见 |
| 5 | Unstructured-IO/unstructured | 86 | 3e9fb76 | 源码或文档可见 |
| 6 | delip/autorubric | 85 | ed0da56 | 源码或文档可见 |
| 7 | browser-use/browser-use | 83 | 68dd14f | 源码或文档可见 |
| 8 | langfuse/langfuse | 82 | a04b52d | 源码或文档可见 |
| 9 | cuellarfr/design-skills | 81 | 7e25e66 | 源码或文档可见 |
| 10 | stanfordnlp/dspy | 80 | f1b0fb5 | 源码或文档可见 |
| 11 | n8n-io/n8n | 79 | 1a2866d | 源码或文档可见 |
| 12 | paper-instruments/rubric | 78 | eb0755a | 源码或文档可见 |
| 13 | Superfuture/design-review | 77 | d4d2609 | 源码或文档可见 |
| 14 | microsoft/autogen | 77 | 8390985 | 已归档 · 维护分 9→2（#7→#14） |
| 15 | deepset-ai/haystack | 76 | 902e6f0 | 源码或文档可见 |
| 16 | microsoft/LLM-Rubric | 75 | 030ab16 | 源码或文档可见 |
| 17 | pydantic/pydantic-ai | 74 | 9a4dfcb | 源码或文档可见 |
| 18 | All-Hands-AI/OpenHands | 73 | c4c494a | 源码或文档可见 |

完整机制/借用/where/cmd 见站点表与 `samples/repos.json`。

### 3.4 Top 3 试跑结论（诚实）
本环境缺少完整 Docker 编排权限与部分模型 API Key，**未宣称实测通过**。已核验仓库存在性与近期 commit。复现：

```bash
# 1) promptfoo
npx promptfoo@latest eval -c portfolio-rubric.yaml
# 通过：同一样本分数差 <1，失败断言定位到叙事段

# 2) langgraph
pip install langgraph langchain-openai && python critique_graph.py
# 通过：输出含红线列表 JSON

# 3) dify
cd dify/docker && cp .env.example .env && docker compose up -d
# 通过：工作室出现人工审核卡点
```

**最值得移植**：红线 → Promptfoo/Autorubric 可回归断言 + LangGraph checkpoint（超时/人工退回）。

---

## 4. 第四件事：7 问结论
见站点 `#first-principles`。行动：7 天上架清单草稿 + 1 份脱敏样例；只看问法分布；不挤占 HMI 主线每日配额。

---

## 5. 第五件事：视觉与部署
- 风格（v2 · 2026-12-17）：Apple Keynote 深色 Bento × 米白评审纸报告卡 × 赤陶批注色（≠01 海军珊瑚，≠02 暖石工业绿）；系统字体（SF Pro / 苹方）零外链  
- 视觉：真实中文评审报告卡、评分环、三分支节点图、吞吐杠杆图替换旧 AI 场景图（旧线上 3 张图曾 404）；删除 600KB 无用 base64 与 18 张旧 SVG  
- 交互：场景加权自检打分器（实时算分 + 档位阶梯 + 红线）、三分支 Tab（支持方向键）、工作台类别筛选与详情折叠、滚动揭示与 `prefers-reduced-motion`  
- 部署：`gh-pages` 分支根目录，无自定义 Actions；站点含 11 个章节与全球参考坐标（ADPList / IxDF / UX Design Institute / NN/g）

---

## 6. 第六件事：100×（不改代码）
瓶颈在人工读集+写报告。杠杆：Parse + 自动初评 + 失败段人工 + 评测回归。纯 1v1 难到 100×；需自助清单转化 + 抽检。验证：10 份脱敏样本时长与红线召回对照。**本轮未改代码。**

---

## 7–8. 风险 20 + 思维模型 20
见站点对应章节；补充模型：信号检测、校准、双盲、JTBD、范围蠕变控制。

---

## 9. 六轮去 AI 味
见 `iterations/ROUND_LOG.md`（R1–R5 历史 + R6 Apple Keynote 重构）。

---

## 10. 验证框架
统一在站点末页 `#verify`：技术 200、内容 commit 一致、业务问法/转化/代改稿率；失败保持「实测受限」。
