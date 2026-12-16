/* Direction 03 — portfolio narrative review desk */
const REPOS = [
  {
    "rank": 1,
    "name": "promptfoo/promptfoo",
    "url": "https://github.com/promptfoo/promptfoo",
    "sha": "deffcca",
    "date": "2026-12-16",
    "stars": 28506,
    "score": 94,
    "fit": 39,
    "collab": 27,
    "track": 18,
    "maint": 10,
    "mech": "LLM Eval / Rubric 回归：把大厂评审红线写成可重复测试用例",
    "borrow": "把六段叙事与红线清单固化为 promptfoo assertions，每次诊断输出自动打分",
    "where": "本地 CLI/CI；远程或本地模型；结果存 eval 报告；人工校准裁判",
    "status": "实测受限",
    "cmd": "npx promptfoo@latest eval -c portfolio-rubric.yaml  # 通过：同一样本跑出稳定分数差 <1 且失败断言可定位到叙事段"
  },
  {
    "rank": 2,
    "name": "langchain-ai/langgraph",
    "url": "https://github.com/langchain-ai/langgraph",
    "sha": "7e673f6",
    "date": "2026-12-16",
    "stars": 46399,
    "score": 92,
    "fit": 37,
    "collab": 28,
    "track": 18,
    "maint": 9,
    "mech": "带 checkpoint 的多智能体图：叙事拆解→红队→裁判→报告",
    "borrow": "用 StateGraph 固化正常/超时/人工退回三条边，失败可从 checkpoint 恢复",
    "where": "本地 Python；远程 LLM；状态在 checkpointer；人审节点可 interrupt",
    "status": "实测受限",
    "cmd": "pip install langgraph langchain-openai && python critique_graph.py  # 通过：脱敏 PDF+JD 跑通并输出含红线列表的 JSON"
  },
  {
    "rank": 3,
    "name": "langgenius/dify",
    "url": "https://github.com/langgenius/dify",
    "sha": "0c286b8",
    "date": "2026-12-16",
    "stars": 163163,
    "score": 90,
    "fit": 35,
    "collab": 28,
    "track": 17,
    "maint": 10,
    "mech": "可视化工作流+人工审核节点：收作品集→拆叙事→打清单→出诊断草稿",
    "borrow": "把 1v1 诊断前半段自动化，人工只做高阶校准与边界确认",
    "where": "自托管 Docker；远程/本地模型；节点状态持久化；人工审核节点",
    "status": "实测受限",
    "cmd": "cd dify/docker && cp .env.example .env && docker compose up -d  # 通过：工作室跑通「作品集诊断」工作流并看到人工审核卡点"
  },
  {
    "rank": 4,
    "name": "crewAIInc/crewAI",
    "url": "https://github.com/crewAIInc/crewAI",
    "sha": "5b7c413",
    "date": "2026-12-16",
    "stars": 61953,
    "score": 88,
    "fit": 36,
    "collab": 26,
    "track": 16,
    "maint": 10,
    "mech": "多角色 Crew：叙事官 / 红队评审 / Rubric 裁判分工",
    "borrow": "角色提示与任务边界写死，避免单模型既当辩手又当裁判",
    "where": "本地 Python；远程模型；记忆可选；产物为 Markdown 报告",
    "status": "源码或文档可见",
    "cmd": "pip install crewai && python portfolio_crew.py  # 通过：三角色产出互不矛盾的红线与改稿建议"
  },
  {
    "rank": 5,
    "name": "Unstructured-IO/unstructured",
    "url": "https://github.com/Unstructured-IO/unstructured",
    "sha": "3e9fb76",
    "date": "2026-12-15",
    "stars": 15975,
    "score": 86,
    "fit": 34,
    "collab": 27,
    "track": 15,
    "maint": 10,
    "mech": "PDF/幻灯片结构化解析，抽出标题、区块与阅读顺序",
    "borrow": "作品集 PDF→按页元素，为六段叙事对齐提供一手输入",
    "where": "本地库；无模型也可分区；输出 JSON 元素；可接远程 LLM 摘要",
    "status": "源码或文档可见",
    "cmd": "pip install unstructured && python -c 'from unstructured.partition.auto import partition; print(partition)'  # 通过：库可 import 且能解析样例 PDF"
  },
  {
    "rank": 6,
    "name": "delip/autorubric",
    "url": "https://github.com/delip/autorubric",
    "sha": "ed0da56",
    "date": "2026-12-16",
    "stars": 78,
    "score": 85,
    "fit": 38,
    "collab": 24,
    "track": 14,
    "maint": 9,
    "mech": "Rubric-based LLM/VLM 评判库，把主观评审变成可迭代量表",
    "borrow": "把叙事断层/状态缺失/红线写成加权维度，校准后复用",
    "where": "本地 Python；远程 Judge 模型；量表 YAML；分数可回归",
    "status": "源码或文档可见",
    "cmd": "pip install autorubric && python score_portfolio.py --rubric design_faang.yaml  # 通过：同一样本两次打分方差可接受"
  },
  {
    "rank": 7,
    "name": "microsoft/autogen",
    "url": "https://github.com/microsoft/autogen",
    "sha": "8390985",
    "date": "2026-11-12",
    "stars": 62003,
    "score": 84,
    "fit": 33,
    "collab": 27,
    "track": 15,
    "maint": 9,
    "mech": "多智能体对话与对抗：让评审 Agent 互相追问",
    "borrow": "对抗思辨：红队 Agent 专攻面试官会怎么拆穿",
    "where": "本地/云；多模型；对话轨迹可存；可设终止条件",
    "status": "源码或文档可见",
    "cmd": "pip install autogen-agentchat && python redteam_review.py  # 通过：产生至少 5 条可验证反证问题"
  },
  {
    "rank": 8,
    "name": "browser-use/browser-use",
    "url": "https://github.com/browser-use/browser-use",
    "sha": "b9e1469",
    "date": "2026-12-12",
    "stars": 123684,
    "score": 83,
    "fit": 32,
    "collab": 28,
    "track": 14,
    "maint": 9,
    "mech": "浏览器 Agent：打开作品集网页，抽取信息架构与状态页",
    "borrow": "输入是链接时，先爬结构再做叙事对齐，而不是只看截图",
    "where": "本地浏览器；远程视觉/文本模型；DOM/截图交接",
    "status": "源码或文档可见",
    "cmd": "pip install browser-use && python open_portfolio.py --url https://example.com  # 通过：输出导航树与案例页列表"
  },
  {
    "rank": 9,
    "name": "langfuse/langfuse",
    "url": "https://github.com/langfuse/langfuse",
    "sha": "129cdbe",
    "date": "2026-12-16",
    "stars": 38708,
    "score": 82,
    "fit": 30,
    "collab": 26,
    "track": 18,
    "maint": 8,
    "mech": "LLM 可观测：轨迹、评分、数据集回归",
    "borrow": "每次 1v1 诊断留痕，方便对比人工校准前后的裁判漂移",
    "where": "自托管/云；SDK 埋点；分数与轨迹入库",
    "status": "源码或文档可见",
    "cmd": "docker compose -f docker-compose.yml up -d  # 通过：一次诊断 run 在 UI 可见完整 span"
  },
  {
    "rank": 10,
    "name": "cuellarfr/design-skills",
    "url": "https://github.com/cuellarfr/design-skills",
    "sha": "7e25e66",
    "date": "2026-09-30",
    "stars": 155,
    "score": 81,
    "fit": 36,
    "collab": 22,
    "track": 13,
    "maint": 10,
    "mech": "Claude Code 的 UX/研究/评审 skills 包",
    "borrow": "把 critique / accessibility / journey 技能迁到诊断提示词库",
    "where": "IDE Agent skills；远程 Claude；本地仓库技能文件",
    "status": "源码或文档可见",
    "cmd": "git clone https://github.com/cuellarfr/design-skills && ls  # 通过：能读到 critique 相关 skill 定义"
  },
  {
    "rank": 11,
    "name": "stanfordnlp/dspy",
    "url": "https://github.com/stanfordnlp/dspy",
    "sha": "f1b0fb5",
    "date": "2026-12-15",
    "stars": 39549,
    "score": 80,
    "fit": 31,
    "collab": 25,
    "track": 15,
    "maint": 9,
    "mech": "提示与管线自动优化：用样例集改进诊断提示",
    "borrow": "用脱敏样本集优化六段拆解与红线检测模块",
    "where": "本地 Python；远程 LM；训练/验证集；编译后的程序",
    "status": "源码或文档可见",
    "cmd": "pip install dspy && python optimize_critique.py  # 通过：验证集准确率高于未优化基线"
  },
  {
    "rank": 12,
    "name": "n8n-io/n8n",
    "url": "https://github.com/n8n-io/n8n",
    "sha": "646dca8",
    "date": "2026-12-16",
    "stars": 214351,
    "score": 79,
    "fit": 28,
    "collab": 27,
    "track": 15,
    "maint": 9,
    "mech": "自动化编排：收表单→存盘→调模型→回传诊断草稿",
    "borrow": "把售前咨询到诊断交付的流转自动化，人工只审终稿",
    "where": "自托管；Webhook/表单；凭证隔离；执行历史可回放",
    "status": "源码或文档可见",
    "cmd": "npx n8n  # 通过：Webhook 收到脱敏 Brief 后产出诊断草稿文件"
  },
  {
    "rank": 13,
    "name": "paper-instruments/rubric",
    "url": "https://github.com/paper-instruments/rubric",
    "sha": "eb0755a",
    "date": "2026-02-03",
    "stars": 87,
    "score": 78,
    "fit": 35,
    "collab": 22,
    "track": 13,
    "maint": 8,
    "mech": "加权 Rubric 评估库",
    "borrow": "校招/社招/转 HMI 三套权重不同的评分表",
    "where": "本地库；远程 Judge；YAML 权重；分数输出",
    "status": "源码或文档可见",
    "cmd": "git clone https://github.com/paper-instruments/rubric && ls  # 通过：按 README 理解加权评分 API"
  },
  {
    "rank": 14,
    "name": "Superfuture/design-review",
    "url": "https://github.com/Superfuture/design-review",
    "sha": "d4d2609",
    "date": "2026-08-20",
    "stars": 44,
    "score": 77,
    "fit": 34,
    "collab": 21,
    "track": 12,
    "maint": 10,
    "mech": "终端里的资深设计评审 skill",
    "borrow": "把资深评审口吻沉淀为可复用 skill，减少 AI 味套话",
    "where": "Claude Code skill；本地；远程模型",
    "status": "源码或文档可见",
    "cmd": "git clone https://github.com/Superfuture/design-review && cat README.md  # 通过：能按文档触发一次 critique"
  },
  {
    "rank": 15,
    "name": "deepset-ai/haystack",
    "url": "https://github.com/deepset-ai/haystack",
    "sha": "88f1592",
    "date": "2026-12-16",
    "stars": 27252,
    "score": 76,
    "fit": 29,
    "collab": 25,
    "track": 14,
    "maint": 8,
    "mech": "文档问答管线：对作品集正文做定位与引用",
    "borrow": "诊断报告每条红线必须引用原页/原句，防幻觉",
    "where": "本地管线；远程/本地嵌入与生成；文档存储",
    "status": "源码或文档可见",
    "cmd": "pip install haystack-ai && python -c 'import haystack; print(haystack.__version__)'  # 通过：库可 import"
  },
  {
    "rank": 16,
    "name": "microsoft/LLM-Rubric",
    "url": "https://github.com/microsoft/LLM-Rubric",
    "sha": "030ab16",
    "date": "2026-09-17",
    "stars": 47,
    "score": 75,
    "fit": 33,
    "collab": 22,
    "track": 12,
    "maint": 8,
    "mech": "多维 Rubric 论文配套实现",
    "borrow": "参考多维评分与校准方法设计大厂评审表",
    "where": "研究代码；远程模型；数据集；评分脚本",
    "status": "源码或文档可见",
    "cmd": "git clone https://github.com/microsoft/LLM-Rubric && ls  # 通过：按 README 找到评分入口"
  },
  {
    "rank": 17,
    "name": "pydantic/pydantic-ai",
    "url": "https://github.com/pydantic/pydantic-ai",
    "sha": "46b7a55",
    "date": "2026-12-16",
    "stars": 21731,
    "score": 74,
    "fit": 28,
    "collab": 24,
    "track": 13,
    "maint": 9,
    "mech": "类型化 Agent 输出：诊断报告 schema 强制结构化",
    "borrow": "强制输出叙事断层、红线、建议档位，避免散文式幻觉",
    "where": "本地 Python；远程模型；Pydantic 模型校验",
    "status": "源码或文档可见",
    "cmd": "pip install pydantic-ai && python -c 'import pydantic_ai; print(pydantic_ai.__version__)'  # 通过：库可 import"
  },
  {
    "rank": 18,
    "name": "All-Hands-AI/OpenHands",
    "url": "https://github.com/All-Hands-AI/OpenHands",
    "sha": "fe69a36",
    "date": "2026-12-16",
    "stars": 95685,
    "score": 73,
    "fit": 27,
    "collab": 26,
    "track": 14,
    "maint": 6,
    "mech": "端到端工程 Agent：可起草诊断站点/报告模板",
    "borrow": "用同一脱敏样本让 Agent 生成报告骨架，人审后交付",
    "where": "Docker/沙箱；多模型；工作区文件；轨迹回放",
    "status": "源码或文档可见",
    "cmd": "git clone https://github.com/All-Hands-AI/OpenHands && make build  # 通过：能生成含六段结构的报告草稿文件"
  }
];

const SCENARIOS = {
  campus: {
    label: "校招应届",
    weights: { narrative: 1.2, states: 1.0, evidence: 0.9, craft: 0.8, transfer: 1.1 },
    redlines: ["缺少可验证结果/指标", "项目角色不清（我做了什么）", "只有视觉截图没有决策推演"],
  },
  social: {
    label: "社招跳槽",
    weights: { narrative: 1.1, states: 1.1, evidence: 1.2, craft: 0.9, transfer: 1.0 },
    redlines: ["业务影响不可证明", "跨部门协作与约束缺失", "方案对比/取舍没有写"],
  },
  hmi: {
    label: "游戏转 HMI",
    weights: { narrative: 1.0, states: 1.3, evidence: 1.0, craft: 1.0, transfer: 1.2 },
    redlines: ["开场强调「我从游戏转过来」而非问题", "缺少座舱约束（安全/分心/硬件）", "状态机/异常流未展示"],
  },
};

const CHECKS = [
  { id: "bg", dim: "narrative", text: "项目背景：对象、场景、约束写清" },
  { id: "prob", dim: "narrative", text: "问题定义：用户/业务痛点可被证伪" },
  { id: "reason", dim: "narrative", text: "推演过程：备选方案与取舍可见" },
  { id: "sol", dim: "craft", text: "方案页：关键交互与信息层级清楚" },
  { id: "states", dim: "states", text: "状态完整：空/加载/错误/极端/边界" },
  { id: "flow", dim: "states", text: "流程：主路径 + 至少一条异常回流" },
  { id: "proof", dim: "evidence", text: "验证：数据/访谈/可用性/上线反馈任一项" },
  { id: "retro", dim: "narrative", text: "复盘：失败点与下一次会改什么" },
  { id: "role", dim: "transfer", text: "个人贡献边界：我 / 协作方拆开" },
  { id: "jd", dim: "transfer", text: "对目标 JD：关键词与案例映射显式" },
  { id: "motion", dim: "craft", text: "动效/反馈：意图说明，不只是好看" },
  { id: "a11y", dim: "craft", text: "可读性：字号对比、扫读层级、标注" },
];

function $(sel){ return document.querySelector(sel); }
function $all(sel){ return [...document.querySelectorAll(sel)]; }

function renderRepos(){
  const tb = $("#repo-body");
  if(!tb) return;
  tb.innerHTML = REPOS.map(r => `
    <tr>
      <td>${r.rank}</td>
      <td><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a><div style="color:var(--mute);font-size:12px;margin-top:4px">@${r.sha} · ${r.date}</div></td>
      <td class="score">${r.score}</td>
      <td>${r.fit}/${r.collab}/${r.track}/${r.maint}</td>
      <td><span class="badge">${r.status}</span><div style="margin-top:6px;color:var(--mute);font-size:12px">${r.mech}</div></td>
      <td style="font-size:12px;color:var(--mute)">${r.borrow}</td>
    </tr>`).join("");

  const grid = $("#repo-diagrams");
  if(grid){
    grid.innerHTML = REPOS.map(r => `
      <div class="card">
        <h3>#${r.rank} ${r.name.split("/")[1]}</h3>
        <div class="diagram"><object data="diagrams/repo-${String(r.rank).padStart(2,"0")}.svg" type="image/svg+xml" title="${r.name}"></object></div>
        <p style="margin-top:8px"><code style="white-space:pre-wrap">${r.cmd}</code></p>
      </div>`).join("");
  }
}

function currentScenario(){
  const id = document.querySelector('input[name="scene"]:checked')?.value || "campus";
  return { id, ...SCENARIOS[id] };
}

function scoreNow(){
  const scene = currentScenario();
  const checked = new Set($all('.checks input:checked').map(i => i.value));
  let raw = 0, max = 0;
  const gaps = [];
  for(const c of CHECKS){
    const w = scene.weights[c.dim] || 1;
    max += 10 * w;
    if(checked.has(c.id)) raw += 10 * w;
    else gaps.push(c.text);
  }
  const pct = Math.round((raw / max) * 100);
  const missingCritical = scene.redlines.filter((_, idx) => {
    // map rough: if related checks missing
    if(idx === 0) return !checked.has("proof");
    if(idx === 1) return !checked.has("role") && !checked.has("reason");
    if(idx === 2) return !checked.has("states") || !checked.has("prob");
    return false;
  });

  let tier = "低价框架清单档（建议自助）";
  let tierNote = "先补六段叙事与状态页，再考虑付费诊断。";
  if(pct >= 78 && missingCritical.length <= 1){
    tier = "中价诊断报告档";
    tierNote = "适合出结构化诊断报告：红线 + 改稿优先级 + 面试追问单。";
  }
  if(pct >= 88 && missingCritical.length === 0 && checked.has("jd")){
    tier = "高价 1v1 结构诊断档";
    tierNote = "材料已够开会：聚焦对抗追问、JD 对齐与讲述演练。";
  }
  if(pct < 55){
    tier = "尚未达到可诊断门槛";
    tierNote = "缺页过多，1v1 会变成代做；先用框架清单自补。";
  }

  const meter = $("#score-meter");
  if(meter) meter.style.width = pct + "%";
  $("#score-num").textContent = pct + " / 100";
  $("#tier-out").textContent = tier;
  $("#tier-note").textContent = tierNote;
  $("#scene-out").textContent = scene.label;

  const gapUl = $("#gaps-out");
  gapUl.innerHTML = (gaps.slice(0, 6).map(g => `<li>${g}</li>`).join("") || "<li>未发现明显叙事缺页（基于勾选）</li>");
  const redUl = $("#red-out");
  const alerts = [...new Set([...missingCritical, ...(!checked.has("states") ? ["状态机/异常流展示不足"] : []), ...(!checked.has("retro") ? ["缺少复盘页，面试难讲迭代"] : [])])];
  redUl.innerHTML = alerts.map(a => `<li>${a}</li>`).join("") || "<li>当前勾选下未触发场景红线</li>";
}

function bindScorer(){
  const box = $("#check-list");
  if(!box) return;
  box.innerHTML = CHECKS.map(c => `
    <label><input type="checkbox" value="${c.id}"> <span>${c.text}<br><small style="color:var(--mute)">维度：${c.dim}</small></span></label>`).join("");
  box.addEventListener("change", scoreNow);
  $all('input[name="scene"]').forEach(r => r.addEventListener("change", scoreNow));
  // sensible demo defaults
  ["bg","prob","sol","flow"].forEach(id => {
    const el = box.querySelector(`input[value="${id}"]`);
    if(el) el.checked = true;
  });
  scoreNow();
}

function bindTabs(){
  const tabs = $all(".tab[data-branch]");
  const panels = {
    normal: $("#branch-normal"),
    timeout: $("#branch-timeout"),
    reject: $("#branch-reject"),
  };
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    const key = t.dataset.branch;
    Object.entries(panels).forEach(([k, el]) => { if(el) el.hidden = k !== key; });
  }));
}

document.addEventListener("DOMContentLoaded", () => {
  renderRepos();
  bindScorer();
  bindTabs();
});
