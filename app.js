/* Direction 03 — 评审批注台 · interactions
   Data: repos-data.js (source: samples/repos.json, verified 2026-12-17)
   Zero dependencies · respects prefers-reduced-motion */

(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmtStars = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n));

  /* ─────────────────────────────────────────────
     GitHub workbench
     ───────────────────────────────────────────── */
  const REPOS = Array.isArray(window.PORTFOLIO_REPOS) ? window.PORTFOLIO_REPOS : [];
  const CAT_LABEL = { eval: "评测 Eval", agents: "智能体 Agents", parse: "解析 Parse", ops: "追踪 / 编排", design: "设计评审" };
  const CAT_SHORT = { eval: "评测 Eval", agents: "智能体", parse: "解析", ops: "追踪 / 编排", design: "设计评审" };
  const FILTERS = [
    { id: "all", label: "全部 18" },
    { id: "eval", label: "评测 Eval" },
    { id: "agents", label: "智能体" },
    { id: "parse", label: "解析" },
    { id: "ops", label: "追踪 / 编排" },
    { id: "design", label: "设计评审" }
  ];

  function statusClass(r) {
    if (r.archived) return "is-archived";
    return "";
  }

  function renderPodium() {
    const pod = $("#podium");
    if (!pod) return;
    pod.innerHTML = REPOS.slice(0, 3).map((r) => {
      const [owner, name] = r.name.split("/");
      return `
      <article class="pod ${r.rank === 1 ? "pod-1" : ""}">
        <div class="pod-top"><span class="pod-rank">TOP ${r.rank}</span><span class="pod-cat">${CAT_SHORT[r.cat] || ""}</span></div>
        <div class="pod-title"><h3>${esc(name)}</h3><span class="pod-owner">${esc(owner)}/${esc(name)}</span></div>
        <div class="pod-score"><b>${r.score}</b><div class="barline"><i style="--w:${r.score}%"></i></div></div>
        <p class="pod-mech">${esc(r.mech)}</p>
        <p class="pod-borrow"><span>可借用</span>${esc(r.borrow)}</p>
        <div class="pod-foot">
          <span class="pill ${statusClass(r)}">${esc(r.status)}</span>
          <span>@${esc(r.sha)}</span>
          <span>★ ${fmtStars(r.stars)}</span>
          <a href="${esc(r.url)}" target="_blank" rel="noopener">GitHub <svg class="ic"><use href="#i-arrow-ur"/></svg></a>
        </div>
      </article>`;
    }).join("");
  }

  function renderFilters() {
    const box = $("#repoFilters");
    if (!box) return;
    box.innerHTML = FILTERS.map((f, i) => `<button class="chip" type="button" data-cat="${f.id}" aria-pressed="${i === 0 ? "true" : "false"}">${f.label}</button>`).join("");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      const cat = btn.dataset.cat;
      $$(".chip", box).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderList(cat);
      const pod = $("#podium");
      if (pod) pod.hidden = cat !== "all";
    });
  }

  function renderList(filter) {
    const list = $("#repoList");
    if (!list) return;
    const items = filter && filter !== "all" ? REPOS.filter((r) => r.cat === filter) : REPOS;
    list.innerHTML = items.map((r) => `
      <li class="repo ${r.rank <= 3 ? "is-top" : ""}">
        <details>
          <summary>
            <span class="repo-rank">${String(r.rank).padStart(2, "0")}</span>
            <span class="repo-main">
              <a class="repo-name" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a>
              <span class="repo-sub">@${esc(r.sha)} · ${esc(r.date)} · ★ ${fmtStars(r.stars)} · fit ${r.fit}/${r.collab}/${r.track}/${r.maint}</span>
            </span>
            <span class="repo-score"><span class="barline"><i style="--w:${r.score}%"></i></span><b>${r.score}</b></span>
            <span class="repo-status"><span class="pill ${statusClass(r)}">${esc(r.status)}</span></span>
            <span class="repo-chev"><svg class="ic"><use href="#i-chev"/></svg></span>
          </summary>
          <div class="repo-detail">
            <div><h4>机制</h4><p>${esc(r.mech)}</p></div>
            <div><h4>可借用</h4><p>${esc(r.borrow)}</p></div>
            <div><h4>运行位置</h4><p>${esc(r.where)}</p></div>
            <div><h4>核验</h4><p>${esc(r.status)} · ${CAT_SHORT[r.cat] || ""} · @${esc(r.sha)} · ${esc(r.date)} · ★ ${r.stars.toLocaleString("en-US")}</p></div>
            ${r.note ? `<p class="repo-note">${esc(r.note)}</p>` : ""}
            <div class="repo-cmd"><h4>试跑指令（通过标准写在注释里）</h4><code>${esc(r.cmd)}</code></div>
          </div>
        </details>
      </li>`).join("");
    const count = $("#repoCount");
    if (count) count.textContent = `${items.length} 个工作台`;
  }

  /* ─────────────────────────────────────────────
     Branch flows
     ───────────────────────────────────────────── */
  const BRANCHES = {
    normal: {
      letter: "A",
      title: "正常执行 · Normal",
      desc: "六段齐全、红线可引用、档位与分数一致，一次通过。",
      badge: "完整交付",
      badgeClass: "",
      rule: "通过条件：六段齐全、红线列表可引用原文、建议档位与分数一致。",
      nodes: [
        ["Intake", "收件 · 作品集 + JD", "st-ok"],
        ["Parse", "PDF / URL 解析", "st-ok"],
        ["CritiqueAgents", "叙事 / 红队 / 反证", "st-ok"],
        ["RubricJudge", "加权评分", "st-ok"],
        ["HumanGate", "人工校准 · 通过", "st-human"],
        ["Report", "诊断报告 v1", "st-final"]
      ]
    },
    timeout: {
      letter: "B",
      title: "模型超时 · Model Timeout",
      desc: "CritiqueAgents 超时后重试，降级本地模型，产出 partial 再由人工补全。",
      badge: "禁止伪装满分",
      badgeClass: "is-warn",
      rule: "禁止把 partial 伪造成满分解：必须保留 partial 产物、缺失段与复现步骤，并在报告里标明哪些段未完成。",
      nodes: [
        ["Intake", "收件 · 作品集 + JD", "st-ok"],
        ["Parse", "PDF / URL 解析", "st-ok"],
        ["CritiqueAgents", "超时 · Timeout", "st-warn"],
        ["Retry", "重试", "st-warn"],
        ["FallbackLocalModel", "降级本地模型", "st-warn"],
        ["PartialRubric", "只出一部分量表", "st-warn"],
        ["HumanGate", "人工补全缺失段", "st-human"],
        ["Report", "报告 v1 · 标注 partial", "st-final"]
      ]
    },
    reject: {
      letter: "C",
      title: "人工退回 · Human Reject",
      desc: "HumanGate 退回并标注缺口，只重跑失败段，复评后输出 v2。",
      badge: "只重跑失败段",
      badgeClass: "is-accent",
      rule: "人守目标函数：只标注缺口与反证问题，不手写整份报告；重跑仅限失败段，已通过段的结果与引用保持不动。",
      nodes: [
        ["Intake", "收件 · 作品集 + JD", "st-ok"],
        ["Parse", "PDF / URL 解析", "st-ok"],
        ["CritiqueAgents", "叙事 / 红队 / 反证", "st-ok"],
        ["RubricJudge", "加权评分", "st-ok"],
        ["HumanGate", "退回 · 标注缺口", "st-human"],
        ["AnnotateGaps", "缺口与反证问题", "st-warn"],
        ["Re-run", "CritiqueAgents · 仅失败段", "st-warn"],
        ["RubricJudge", "复评", "st-ok"],
        ["Report", "诊断报告 v2", "st-final"]
      ]
    }
  };

  function renderBranch(key, focusTab) {
    const b = BRANCHES[key];
    if (!b) return;
    const tabs = $$(".branch-tab");
    tabs.forEach((t) => {
      const on = t.dataset.branch === key;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    const panel = $("#branchPanel");
    $("#brLetter").textContent = b.letter;
    $("#brTitle").textContent = b.title;
    $("#brDesc").textContent = b.desc;
    const badge = $("#brBadge");
    badge.textContent = b.badge;
    badge.className = "branch-badge " + (b.badgeClass || "");
    $("#brRule").textContent = b.rule;
    const active = $(".branch-tab.is-active");
    if (panel && active) panel.setAttribute("aria-labelledby", active.id);
    const track = $("#flowTrack");
    track.innerHTML = b.nodes.map((n, i) => `
      <div class="fnode ${n[2]}" style="--i:${i}">
        <span class="fnode-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="fnode-dot" aria-hidden="true"></span>
        <span class="fnode-name" title="${esc(n[0])}">${esc(n[0])}</span>
        <span class="fnode-zh">${esc(n[1])}</span>
      </div>`).join("");
  }

  function initBranches() {
    const tabs = $$(".branch-tab");
    if (!tabs.length) return;
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => renderBranch(tab.dataset.branch, false));
      tab.addEventListener("keydown", (e) => {
        const i = tabs.indexOf(tab);
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          renderBranch(next.dataset.branch, true);
        }
      });
    });
    renderBranch("normal", false);
  }

  /* ─────────────────────────────────────────────
     Scorer
     ───────────────────────────────────────────── */
  const DIMS = [
    { id: "narrative", zh: "叙事", en: "Narrative" },
    { id: "states", zh: "状态", en: "States" },
    { id: "evidence", zh: "证据", en: "Evidence" },
    { id: "craft", zh: "表达", en: "Craft" },
    { id: "transfer", zh: "迁移", en: "Transfer" }
  ];

  const SCENARIOS = {
    campus: {
      label: "校招应届",
      weights: { narrative: 1.2, states: 1.0, evidence: 0.9, craft: 0.8, transfer: 1.1 },
      redlines: [
        { text: "缺少可验证结果 / 指标", need: "proof" },
        { text: "项目角色不清（我做了什么）", need: "role" },
        { text: "只有视觉截图，没有决策推演", need: "reason" }
      ]
    },
    social: {
      label: "社招跳槽",
      weights: { narrative: 1.1, states: 1.1, evidence: 1.2, craft: 0.9, transfer: 1.0 },
      redlines: [
        { text: "业务影响不可证明", need: "proof" },
        { text: "跨部门协作与约束缺失", need: "role" },
        { text: "方案对比 / 取舍没有写", need: "reason" }
      ]
    },
    hmi: {
      label: "游戏转 HMI",
      weights: { narrative: 1.0, states: 1.3, evidence: 1.0, craft: 1.0, transfer: 1.2 },
      redlines: [
        { text: "开场强调「我从游戏转过来」而非问题", need: "prob" },
        { text: "缺少座舱约束（安全 / 分心 / 硬件）", need: "states" },
        { text: "状态机 / 异常流未展示", need: "flow" }
      ]
    }
  };

  const CHECKS = [
    { id: "bg", dim: "narrative", text: "项目背景：对象、场景、约束写清" },
    { id: "prob", dim: "narrative", text: "问题定义：用户 / 业务痛点可被证伪" },
    { id: "reason", dim: "narrative", text: "推演过程：备选方案与取舍可见" },
    { id: "retro", dim: "narrative", text: "复盘：失败点与下一次会改什么" },
    { id: "states", dim: "states", text: "状态完整：空 / 加载 / 错误 / 极端 / 边界" },
    { id: "flow", dim: "states", text: "流程：主路径 + 至少一条异常回流" },
    { id: "proof", dim: "evidence", text: "验证：数据 / 访谈 / 可用性 / 上线反馈任一项" },
    { id: "sol", dim: "craft", text: "方案页：关键交互与信息层级清楚" },
    { id: "motion", dim: "craft", text: "动效 / 反馈：意图说明，不只是好看" },
    { id: "a11y", dim: "craft", text: "可读性：字号对比、扫读层级、标注" },
    { id: "role", dim: "transfer", text: "个人贡献边界：我 / 协作方拆开" },
    { id: "jd", dim: "transfer", text: "对目标 JD：关键词与案例映射显式" }
  ];

  const DEFAULTS = ["bg", "prob", "reason", "sol", "flow", "proof", "role"];
  const TIER_STEPS = ["未达门槛", "框架清单", "诊断报告", "1v1 诊断"];

  let currentPct = 0;

  function currentScene() {
    const el = $('input[name="scene"]:checked');
    return el ? el.value : "campus";
  }

  function computeScore() {
    const sceneId = currentScene();
    const sc = SCENARIOS[sceneId];
    const checked = new Set($$(".chk input:checked").map((i) => i.value));
    const dims = DIMS.map((d) => ({ ...d, w: sc.weights[d.id] || 1, got: 0, total: 0 }));
    const map = Object.fromEntries(dims.map((d) => [d.id, d]));
    let raw = 0, max = 0;
    const gaps = [];
    CHECKS.forEach((c) => {
      const d = map[c.dim];
      const w = sc.weights[c.dim] || 1;
      d.total += 10 * w;
      max += 10 * w;
      if (checked.has(c.id)) {
        raw += 10 * w;
        d.got += 10 * w;
      } else {
        gaps.push(c.text);
      }
    });
    const pct = Math.max(0, Math.min(100, Math.round((raw / max) * 100)));
    const redlines = sc.redlines.filter((r) => !checked.has(r.need)).map((r) => r.text);
    const alerts = [...redlines];
    if (!checked.has("states") && !alerts.some((a) => a.includes("状态"))) alerts.push("状态机 / 异常流展示不足");
    if (!checked.has("retro") && !alerts.some((a) => a.includes("复盘"))) alerts.push("缺少复盘页，面试难讲迭代");

    let level = 1;
    let tier = "低价框架清单档";
    let note = "先补六段叙事与状态页，再考虑付费诊断。";
    if (pct < 55) {
      level = 0;
      tier = "尚未达到可诊断门槛";
      note = "缺页过多，1v1 会变成代做；先用框架清单自补。";
    } else if (pct >= 88 && redlines.length === 0 && checked.has("jd")) {
      level = 3;
      tier = "高价 1v1 结构诊断档";
      note = "材料已够开会：聚焦对抗追问、JD 对齐与讲述演练。";
    } else if (pct >= 78 && redlines.length <= 1) {
      level = 2;
      tier = "中价诊断报告档";
      note = "适合出结构化诊断报告：红线 + 改稿优先级 + 面试追问单。";
    }
    return { sceneId, sc, pct, level, tier, note, gaps, alerts, redlines, dims, checked };
  }

  function animateNum(el, to) {
    const from = typeof el._v === "number" ? el._v : 0;
    el._v = to;
    if (reduceMotion() || from === to) {
      el.textContent = to;
      return;
    }
    const start = performance.now();
    const dur = 360;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function updateScorer() {
    const r = computeScore();
    currentPct = r.pct;

    // weights on checklist headers
    $$(".dim-weight").forEach((el) => {
      const w = r.sc.weights[el.dataset.w] || 1;
      el.textContent = "权重 ×" + String(w).replace(/\.0$/, "");
    });

    // ring + score
    const ring = $("#scoreRing");
    if (ring) {
      ring.style.setProperty("--v", r.pct);
      ring.setAttribute("aria-label", `综合分 ${r.pct} 分，满分 100`);
    }
    const num = $("#scoreNum");
    if (num) animateNum(num, r.pct);

    $("#sceneOut").textContent = r.sc.label;
    $("#tierOut").textContent = r.tier;
    $("#tierNote").textContent = r.note;

    const ladder = $("#tierLadder");
    if (ladder) {
      ladder.innerHTML = TIER_STEPS.map((t, i) => `<li class="${i === r.level ? "is-on" : ""}"${i === r.level ? ' aria-current="step"' : ""}>${t}</li>`).join("");
    }

    const dimBars = $("#dimBars");
    if (dimBars) {
      dimBars.innerHTML = r.dims.map((d) => {
        const v = d.total ? Math.round((d.got / d.total) * 100) : 0;
        return `<div class="dbar"><span class="dbar-label">${d.zh} ×${String(d.w).replace(/\.0$/, "")}</span><span class="dbar-track"><i style="--w:${v}%"></i></span><span class="dbar-val">${v}%</span></div>`;
      }).join("");
    }

    const gapUl = $("#gapsOut");
    if (gapUl) {
      const gc = $("#gapCount");
      if (gc) gc.textContent = String(r.gaps.length);
      const shown = r.gaps.slice(0, 6);
      gapUl.innerHTML = shown.length
        ? shown.map((g) => `<li>${esc(g)}</li>`).join("") + (r.gaps.length > 6 ? `<li>+ ${r.gaps.length - 6} 项未勾选</li>` : "")
        : `<li class="ok">未发现明显叙事缺页（基于当前勾选）</li>`;
    }
    const redUl = $("#redOut");
    if (redUl) {
      const rc = $("#redCount");
      if (rc) rc.textContent = String(r.alerts.length);
      redUl.innerHTML = r.alerts.length
        ? r.alerts.map((a) => `<li>${esc(a)}</li>`).join("")
        : `<li class="ok">当前勾选下未触发场景红线</li>`;
    }
  }

  function renderChecks() {
    const box = $("#checkList");
    if (!box) return;
    box.innerHTML = DIMS.map((d) => {
      const items = CHECKS.filter((c) => c.dim === d.id);
      return `
        <div class="dim-group">
          <div class="dim-head">
            <span class="dim-name"><b>${d.zh}</b>${d.en}</span>
            <span class="dim-weight" data-w="${d.id}">权重 ×1</span>
          </div>
          ${items.map((c) => `
            <label class="chk">
              <input type="checkbox" value="${c.id}" ${DEFAULTS.includes(c.id) ? "checked" : ""}/>
              <span class="chk-box" aria-hidden="true"><svg class="ic"><use href="#i-check"/></svg></span>
              <span class="chk-text">${c.text}</span>
            </label>`).join("")}
        </div>`;
    }).join("");
    box.addEventListener("change", updateScorer);
    $$('input[name="scene"]').forEach((r) => r.addEventListener("change", updateScorer));
    const reset = $("#resetBtn");
    if (reset) {
      reset.addEventListener("click", () => {
        $$(".chk input", box).forEach((i) => { i.checked = DEFAULTS.includes(i.value); });
        const campus = $('input[name="scene"][value="campus"]');
        if (campus) campus.checked = true;
        updateScorer();
      });
    }
  }

  /* ─────────────────────────────────────────────
     Risks
     ───────────────────────────────────────────── */
  const RISK_GROUPS = [
    {
      title: "验证与方向",
      icon: "i-globe",
      items: [
        { n: 8, t: "确认偏误", s: "只收集「作品集服务好卖」。", a: "每周记一条不利证据（成交弱）。" },
        { n: 9, t: "并行分散", s: "03 与多个副业同时深挖。", a: "单并发，01→02→03。" },
        { n: 10, t: "外部验证依赖", s: "等“感觉准备好”。", a: "以上架 / 咨询数为准。" },
        { n: 13, t: "FOMO", s: "新 AI 评审工具出现就迁移。", a: "非主线不切换。" },
        { n: 16, t: "准备伪装", s: "不断加报告章节。", a: "3 样例 + 清单 = 可验证。" },
        { n: 18, t: "AI 高估", s: "报告无引用。", a: "强制页码 / 原句；标 AI 辅助。" },
        { n: 19, t: "目标漂移", s: "03 验证变成建站审美竞赛。", a: "唯一目标 = 问法数据。" }
      ]
    },
    {
      title: "交付与能力",
      icon: "i-layers",
      items: [
        { n: 4, t: "薪酬锚定过高", s: "诊断定价只对标顶格。", a: "清单低价验证意愿，1v1 另开。" },
        { n: 5, t: "沉没成本绑游戏", s: "诊断话术先讲游戏身份。", a: "问题导向开场。" },
        { n: 6, t: "全有全无转型", s: "非 OEM 案例拒绝纳入样例库。", a: "接受中间态案例。" },
        { n: 7, t: "工具跳跃", s: "同时研究 Kanzi / Unity / 新 Agent 框架。", a: "诊断栈冻结为 Parse + LangGraph / Promptfoo。" },
        { n: 12, t: "低估量产流程", s: "诊断忽略约束页。", a: "清单强制「约束 / 协作」勾选。" },
        { n: 15, t: "叙事固化", s: "标题仍是「游戏转 HMI 尝试」。", a: "改成问题导向。" }
      ]
    },
    {
      title: "主线与心态",
      icon: "i-target",
      items: [
        { n: 1, t: "信息过载瘫痪", s: "每天刷岗不改案例。", a: "本方向只在验证窗研究竞品问法，日常回改 HMI 案例。" },
        { n: 2, t: "完美主义作品集", s: "清单改到第 N 版仍不上架。", a: "周五前必须有可发草稿。" },
        { n: 3, t: "城市过度优化", s: "分析成都重庆优劣替代投递。", a: "与主线一样先投再看回复率。" },
        { n: 11, t: "年龄焦虑", s: "用年龄否定验证。", a: "90 天单位看咨询与样例。" },
        { n: 14, t: "短长错位", s: "只做能立刻出图的页。", a: "每天保留不可见进度（校准一条红线）。" },
        { n: 17, t: "比较错位", s: "对标车企资深。", a: "对标同样转行者路径。" },
        { n: 20, t: "负面自我对话", s: "「还没准备好卖诊断」。", a: "先发清单最小动作。" }
      ]
    }
  ];

  function renderRisks() {
    const box = $("#riskCols");
    if (!box) return;
    box.innerHTML = RISK_GROUPS.map((g) => `
      <section class="risk-col" aria-label="${g.title}">
        <header class="risk-col-head">
          <h3><svg class="ic"><use href="#${g.icon}"/></svg>${g.title}</h3>
          <span class="count">${g.items.length} 项</span>
        </header>
        ${g.items.map((it) => `
          <article class="risk">
            <span class="risk-num">${String(it.n).padStart(2, "0")}</span>
            <div>
              <h4>${esc(it.t)}</h4>
              <p class="risk-signal"><span>信号</span>${esc(it.s)}</p>
              <p class="risk-action"><span>动作</span>${esc(it.a)}</p>
            </div>
          </article>`).join("")}
      </section>`).join("");
  }

  /* ─────────────────────────────────────────────
     Reveal · counters · nav · tilt
     ───────────────────────────────────────────── */
  function initReveal() {
    const els = $$("[data-reveal]");
    if (!els.length) return;
    if (reduceMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
    // Safety net for throttled/hidden tabs: reveal anything already in the first viewport.
    setTimeout(() => {
      els.forEach((el) => {
        if (el.classList.contains("is-in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98 && r.bottom > 0) el.classList.add("is-in");
      });
    }, 700);
  }

  function initCounters() {
    const els = $$("[data-count]");
    if (!els.length) return;
    const started = new WeakSet();
    const animate = (el) => {
      if (started.has(el)) return;
      started.add(el);
      const target = parseInt(el.dataset.count, 10) || 0;
      if (reduceMotion()) { el.textContent = target; return; }
      const start = performance.now();
      const dur = 900;
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * e);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { els.forEach(animate); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { animate(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
    setTimeout(() => {
      els.forEach((el) => {
        if (started.has(el)) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) animate(el);
      });
    }, 700);
  }

  function initScrollUI() {
    const bar = $("#progressBar");
    let ticking = false;
    const update = () => {
      ticking = false;
      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
        bar.style.transform = `scaleX(${p})`;
      }
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    const links = $$(".nav-links a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.remove("is-current"));
          const a = map.get(en.target.id);
          if (a) a.classList.add("is-current");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    $$("main section[id]").forEach((s) => spy.observe(s));
  }

  function initTilt() {
    const stage = $("#hvStage");
    const card = $("#heroReport");
    if (!stage || !card) return;
    if (reduceMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0, rx = 0, ry = 0;
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rx = (-py * 4).toFixed(2);
      ry = (px * 5).toFixed(2);
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          card.style.setProperty("--rx", rx + "deg");
          card.style.setProperty("--ry", ry + "deg");
        });
      }
    });
    stage.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  }

  /* ─────────────────────────────────────────────
     Boot
     ───────────────────────────────────────────── */
  function boot() {
    renderPodium();
    renderFilters();
    renderList("all");
    const list = $("#repoList");
    if (list) {
      list.addEventListener("click", (e) => {
        const a = e.target.closest("a.repo-name");
        if (a) e.stopPropagation();
      });
    }
    initBranches();
    renderChecks();
    updateScorer();
    renderRisks();
    initReveal();
    initCounters();
    initScrollUI();
    initTilt();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
