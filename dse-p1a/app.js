/* ==========================================================================
   SHSS HKDSE 物理卷一甲部歷屆詳解 — 核心互動引擎
   支援：按年份解卷、#YYYY/qN 深層連結、5 欄題號跳轉、自測隱藏答案與即時評分、
         錯題與收藏本、按五大課題溫習、全站搜尋、KaTeX 公式渲染、本校模擬懶載入
   ========================================================================== */
(() => {
  "use strict";

  const STORAGE_KEY = "shss_dse_p1a_state_v1";

  const TOPIC_META = {
    heat:      { zh: "I. 熱和氣體",       short: "熱和氣體",       eqTopic: "heat",      barCls: "t-heat",      desc: "溫度、熱容量、潛熱、熱傳遞與氣體分子動力論" },
    mechanics: { zh: "II. 力和運動",      short: "力和運動",       eqTopic: "mechanics", barCls: "t-mechanics", desc: "運動學圖像、牛頓定律、力矩、能量動量、拋體、圓周與引力" },
    waves:     { zh: "III. 波動",         short: "波動",           eqTopic: "waves",     barCls: "t-waves",     desc: "波的性質、反射折射、透鏡成像、干涉、衍射光柵與聲學" },
    em:        { zh: "IV. 電和磁",        short: "電和磁",         eqTopic: "em",        barCls: "t-em",        desc: "靜電電場、電路電功率、磁場磁力、電磁感應、交流電與變壓器" },
    atomic:    { zh: "V. 放射現象和核能", short: "放射現象和核能", eqTopic: "atomic",    barCls: "t-atomic",    desc: "α/β/γ 輻射、衰變規律與半衰期、核裂變聚變與質能關係" }
  };

  const DIFF_META = {
    1: { label: "★☆☆ 基礎", cls: "tag-diff-1" },
    2: { label: "★★☆ 標準", cls: "tag-diff-2" },
    3: { label: "★★★ 進階", cls: "tag-diff-3" }
  };

  // ---------- 載入已註冊年份資料（由新至舊） ----------
  const RAW_DATA = window.DSE_P1A_DATA || {};
  const YEARS = Object.keys(RAW_DATA)
    .map(y => parseInt(y, 10))
    .filter(y => !Number.isNaN(y) && RAW_DATA[String(y)] && Array.isArray(RAW_DATA[String(y)].questions))
    .sort((a, b) => b - a)
    .map(String);

  function getPaper(year) {
    return RAW_DATA[String(year)] || null;
  }

  function getAllEntries() {
    const out = [];
    YEARS.forEach(yr => {
      const p = getPaper(yr);
      if (!p) return;
      p.questions.forEach(q => out.push({ year: yr, q }));
    });
    return out;
  }

  // ---------- 使用者狀態（localStorage 記憶） ----------
  function loadSavedState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        hideAnswers: Boolean(parsed.hideAnswers),
        attempts: parsed.attempts && typeof parsed.attempts === "object" ? parsed.attempts : {},
        bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {}
      };
    } catch {
      return { theme: "light", hideAnswers: false, attempts: {}, bookmarks: {} };
    }
  }

  const saved = loadSavedState();

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch { /* ignore private browsing quota errors */ }
  }

  const appState = {
    view: "home",           // home | year | topic | bookmarks | sims
    activeYear: YEARS[0] || "2026",
    activeTopic: "heat",
    activeQ: 1,
    revealedInSession: new Set(), // 單題臨時展開（自測模式下按「直接睇詳解」）
    filters: {
      topic: "all",
      diff: "all",
      extOnly: false,
      hasSim: false,
      markedOnly: false
    },
    confirmResetYear: false
  };

  let scrollObserver = null;
  let toastTimer = null;

  // ---------- 輔助函式 ----------
  function qKey(year, num) {
    return `${year}-${num}`;
  }

  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  function showToast(msg) {
    const wrap = document.getElementById("toastWrap");
    if (!wrap) return;
    if (toastTimer) clearTimeout(toastTimer);
    wrap.innerHTML = `<div class="toast-msg">${escHtml(msg)}</div>`;
    toastTimer = setTimeout(() => { wrap.innerHTML = ""; }, 2300);
  }

  function renderMath(container, onDone) {
    if (!container) return;
    const run = () => {
      if (typeof window.renderMathInElement === "function") {
        try {
          window.renderMathInElement(container, {
            delimiters: [
              { left: "\\[", right: "\\]", display: true },
              { left: "$$",  right: "$$",  display: true },
              { left: "\\(", right: "\\)", display: false }
            ],
            throwOnError: false,
            strict: false
          });
        } catch (err) {
          console.warn("KaTeX auto-render warning:", err);
        }
      }
      if (typeof onDone === "function") onDone();
    };
    if (typeof window.renderMathInElement === "function") {
      run();
    } else {
      window.addEventListener("load", run, { once: true });
    }
  }

  function renderFormulaExpr(expr) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(expr, { throwOnError: false, strict: false });
      } catch { /* fallback */ }
    }
    return `\\(${escHtml(expr)}\\)`;
  }

  function isMarkedOrWrong(year, num) {
    const k = qKey(year, num);
    const att = saved.attempts[k];
    return Boolean(saved.bookmarks[k] || (att && !att.correct));
  }

  function getMarkedCount() {
    const set = new Set();
    Object.keys(saved.bookmarks).forEach(k => { if (saved.bookmarks[k]) set.add(k); });
    Object.keys(saved.attempts).forEach(k => { if (saved.attempts[k] && !saved.attempts[k].correct) set.add(k); });
    return set.size;
  }

  function getYearStats(year) {
    const paper = getPaper(year);
    if (!paper) return { total: 0, answered: 0, correct: 0 };
    let answered = 0, correct = 0;
    paper.questions.forEach(q => {
      const a = saved.attempts[qKey(year, q.num)];
      if (a) {
        answered++;
        if (a.correct) correct++;
      }
    });
    return { total: paper.questions.length, answered, correct };
  }

  function getGlobalStats() {
    const all = getAllEntries();
    let answered = 0, correct = 0;
    all.forEach(({ year, q }) => {
      const a = saved.attempts[qKey(year, q.num)];
      if (a) {
        answered++;
        if (a.correct) correct++;
      }
    });
    return { total: all.length, answered, correct, marked: getMarkedCount() };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", saved.theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = saved.theme === "dark" ? "☀️" : "🌙";
  }

  function applySelfTestUI() {
    const btn = document.getElementById("btnSelfTestToggle");
    const lbl = document.getElementById("selfTestLabel");
    if (!btn || !lbl) return;
    btn.setAttribute("aria-pressed", saved.hideAnswers ? "true" : "false");
    lbl.innerHTML = saved.hideAnswers
      ? `<span class="brand-full">自測遮答案：開</span><span class="brand-short">自測：開</span>`
      : `<span class="brand-full">自測遮答案：關</span><span class="brand-short">自測：關</span>`;
  }

  function syncBookmarkBadge() {
    const el = document.getElementById("tabBookmarkCount");
    if (el) el.textContent = String(getMarkedCount());
  }

  function syncActiveNavTabs() {
    document.querySelectorAll(".nav-tab[data-nav]").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.nav === appState.view);
    });
    const filterBox = document.getElementById("sidebarFilterBox");
    if (filterBox) filterBox.style.display = appState.view === "year" ? "" : "none";
  }

  function renderSidebarYears() {
    const list = document.getElementById("sidebarYearList");
    if (!list) return;
    list.innerHTML = YEARS.map(yr => {
      const st = getYearStats(yr);
      const isAct = appState.view === "year" && appState.activeYear === yr;
      const meta = st.answered > 0 ? `${st.correct}/${st.answered}對` : `${st.total}題`;
      return `
        <button type="button" class="year-nav-btn ${isAct ? "is-active" : ""}" data-open-year="${yr}">
          <span>${yr} 年 卷一甲部</span>
          <span class="year-nav-meta">${meta}</span>
        </button>
      `;
    }).join("");

    list.querySelectorAll("[data-open-year]").forEach(btn => {
      btn.addEventListener("click", () => {
        closeMobileDrawer();
        navigateTo(`#${btn.dataset.openYear}`);
      });
    });
  }

  function updateResetFilterBtn() {
    const f = appState.filters;
    const active = f.topic !== "all" || f.diff !== "all" || f.extOnly || f.hasSim || f.markedOnly;
    const btn = document.getElementById("btnResetFilters");
    if (btn) btn.hidden = !active;
  }

  function filterQuestions(year, questions) {
    const f = appState.filters;
    return questions.filter(q => {
      if (f.topic !== "all" && q.topic !== f.topic) return false;
      if (f.diff !== "all" && String(q.difficulty) !== String(f.diff)) return false;
      if (f.extOnly && !q.extended) return false;
      if (f.hasSim && !q.sim) return false;
      if (f.markedOnly && !isMarkedOrWrong(year, q.num)) return false;
      return true;
    });
  }

  // ---------- 路由控制 ----------
  function parseHash() {
    const raw = (location.hash || "").replace(/^#/, "").trim();
    if (!raw || raw === "home") return { view: "home" };
    if (raw === "bookmarks") return { view: "bookmarks" };
    if (raw === "sims") return { view: "sims" };
    if (raw === "topic" || raw.startsWith("topic/")) {
      const t = raw.split("/")[1] || "heat";
      return { view: "topic", topic: TOPIC_META[t] ? t : "heat" };
    }
    // 支援 #2026/q28, #2026, 或簡寫 #q28（預設跳往最新年份）
    const mYearQ = raw.match(/^(\d{4})(?:\/q(\d+))?$/i);
    if (mYearQ && getPaper(mYearQ[1])) {
      return { view: "year", year: mYearQ[1], qNum: mYearQ[2] ? parseInt(mYearQ[2], 10) : null };
    }
    const mShortQ = raw.match(/^q(\d+)$/i);
    if (mShortQ && YEARS.length > 0) {
      return { view: "year", year: YEARS[0], qNum: parseInt(mShortQ[1], 10) };
    }
    return { view: "home" };
  }

  function navigateTo(hash) {
    if (location.hash === hash) {
      renderCurrentRoute();
    } else {
      location.hash = hash;
    }
  }

  function scrollToQuestion(num, instant = false) {
    const el = document.getElementById(`q${num}`);
    if (!el) return;
    document.querySelectorAll(".q-card.is-target").forEach(c => c.classList.remove("is-target"));
    el.classList.add("is-target");
    const hdr = document.getElementById("siteHeader");
    const offset = (hdr ? hdr.getBoundingClientRect().height : 104) + 16;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({ top, behavior: instant ? "instant" : "smooth" });
    setActiveTocNum(num);
  }

  function setActiveTocNum(num) {
    appState.activeQ = num;
    document.querySelectorAll(".toc-cell").forEach(c => {
      c.classList.toggle("is-active", Number(c.dataset.tocQ) === num);
    });
    const fabPill = document.getElementById("mobileTocCurrent");
    if (fabPill) fabPill.textContent = `Q${num}`;
  }

  // ---------- 渲染各個主畫面 ----------
  function renderCurrentRoute() {
    const route = parseHash();
    appState.view = route.view;
    appState.confirmResetYear = false;
    if (route.year) appState.activeYear = route.year;
    if (route.topic) appState.activeTopic = route.topic;

    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }

    syncActiveNavTabs();
    renderSidebarYears();
    syncBookmarkBadge();
    updateResetFilterBtn();

    const main = document.getElementById("mainContent");
    const fab = document.getElementById("btnMobileToc");

    if (route.view === "home") {
      if (fab) fab.hidden = true;
      renderHomeView(main);
      renderGenericToc("home");
    } else if (route.view === "year") {
      if (fab) fab.hidden = window.innerWidth > 1180;
      renderYearView(main, appState.activeYear, route.qNum);
    } else if (route.view === "topic") {
      if (fab) fab.hidden = true;
      renderTopicView(main, appState.activeTopic);
      renderGenericToc("topic");
    } else if (route.view === "bookmarks") {
      if (fab) fab.hidden = true;
      renderBookmarksView(main);
      renderGenericToc("bookmarks");
    } else if (route.view === "sims") {
      if (fab) fab.hidden = true;
      renderSimsHubView(main);
      renderGenericToc("sims");
    }

    renderMath(main, () => {
      if (route.view === "year" && route.qNum) {
        requestAnimationFrame(() => scrollToQuestion(route.qNum, true));
      }
    });

    if (route.view === "year" && route.qNum) {
      requestAnimationFrame(() => scrollToQuestion(route.qNum, true));
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  // ===== 1. 主頁總覽 =====
  function renderHomeView(container) {
    const g = getGlobalStats();
    const accPct = g.answered > 0 ? Math.round((g.correct / g.answered) * 100) : 0;

    const yearCardsHtml = YEARS.map(yr => {
      const p = getPaper(yr);
      const st = getYearStats(yr);
      const counts = { heat: 0, mechanics: 0, waves: 0, em: 0, atomic: 0 };
      let simCount = 0, svgCount = 0;
      p.questions.forEach(q => {
        if (counts[q.topic] !== undefined) counts[q.topic]++;
        if (q.sim) simCount++;
        if (q.svg) svgCount++;
      });
      const barSegs = Object.keys(TOPIC_META).map(t => {
        const pct = (counts[t] / Math.max(1, p.questions.length)) * 100;
        return `<span class="${TOPIC_META[t].barCls}" style="width:${pct.toFixed(1)}%" title="${TOPIC_META[t].short}：${counts[t]} 題"></span>`;
      }).join("");

      return `
        <div class="year-card">
          <div class="year-card-head">
            <span class="year-card-num">${yr} HKDSE</span>
            ${p.officialKeyVerified
              ? `<span class="badge-verified">✓ 核對官方答案</span>`
              : `<span class="badge-teacher">✓ 教師數值複核</span>`}
          </div>
          <div style="font-size:0.82rem;color:var(--muted)">
            卷一甲部 ${p.questions.length} 題 · ${svgCount} 幅分析圖 · ${simCount} 個互動模擬
          </div>
          <div class="topic-mini-bar" aria-label="五大課題分佈">${barSegs}</div>
          <div style="font-size:0.75rem;color:var(--muted);display:flex;justify-content:space-between;">
            <span>自測進度：${st.answered} / ${st.total}</span>
            <span>${st.answered > 0 ? `正確率 ${Math.round((st.correct / st.answered) * 100)}%` : "尚未開始自測"}</span>
          </div>
          <div style="display:flex;gap:8px;margin-top:4px;">
            <button type="button" class="btn-primary" style="flex:1" data-jump-hash="#${yr}">閱讀詳解 →</button>
            <button type="button" class="btn-subtle" data-start-test="${yr}">🙈 自測</button>
          </div>
        </div>
      `;
    }).join("");

    const allEntries = getAllEntries();
    const topicCardsHtml = Object.entries(TOPIC_META).map(([key, meta]) => {
      const cnt = allEntries.filter(e => e.q.topic === key).length;
      return `
        <div class="topic-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:0.95rem;">${meta.zh}</strong>
            <span class="tag tag-sub">${cnt} 題</span>
          </div>
          <p style="margin:0;font-size:0.8rem;color:var(--muted);flex:1;">${meta.desc}</p>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:4px;">
            <button type="button" class="btn-subtle" data-jump-hash="#topic/${key}">瀏覽跨年題解 →</button>
            <a href="../phy_equation.html?topic=${meta.eqTopic}" class="btn-subtle">📐 操練公式 ↗</a>
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <section class="hero-card">
        <h1 class="hero-title">HKDSE 物理卷一甲部（Paper 1A）歷屆詳解</h1>
        <p class="hero-desc">
          專為司徒浩中學（SHSS）中四至中六同學設計：收錄 <strong>2024 – 2026 共 ${g.total} 題</strong> 卷一甲部分步推導、A–D 選項陷阱剖析、原創物理分析圖、考評局公式表編號對照，並直接聯動本校互動物理模擬與公式操練。
        </p>

        <div class="quick-jump-box">
          <select id="qjYear" aria-label="選擇年份">
            ${YEARS.map(y => `<option value="${y}">${y} 年 HKDSE 卷一甲部</option>`).join("")}
          </select>
          <select id="qjQuestion" aria-label="選擇題號">
            <option value="">整份試卷（含快速答案表）</option>
            ${Array.from({ length: 33 }, (_, i) => `<option value="q${i + 1}">第 ${i + 1} 題（Q${i + 1}）</option>`).join("")}
          </select>
          <button id="btnQuickJump" type="button" class="btn-primary">立即前往 →</button>
          <button id="btnHomeSelfTest" type="button" class="btn-subtle">${saved.hideAnswers ? "👁️ 切回詳解模式" : "🙈 開啟遮答案自測"}</button>
        </div>

        <div class="hero-stats">
          <span class="stat-chip">📚 已收錄題目 <strong>${g.total}</strong> 題</span>
          <span class="stat-chip">✍️ 已自測作答 <strong>${g.answered}</strong> / ${g.total}</span>
          <span class="stat-chip">🎯 自測正確率 <strong>${g.answered > 0 ? accPct + "%" : "—"}</strong></span>
          <span class="stat-chip">⭐ 錯題／收藏 <strong>${g.marked}</strong> 題</span>
        </div>
      </section>

      <div class="admonition">
        <div class="admonition-title">ℹ️ 版權聲明與使用指引</div>
        <p>為尊重香港考試及評核局（HKEAA）知識產權，本網站<strong>不登載歷屆試卷原文題幹、原版插圖及官方答對百分率</strong>。所有物理標題、分步推導、選項誤區分析及分析圖均為教學原創內容，請同學配合手頭上的官方試卷一併溫習；所有計算均嚴格採用考評局常數（如 \\(g = 9.81\\text{ m s}^{-2}\\)、\\(1\\text{ u} = 931\\text{ MeV}\\)）。</p>
      </div>

      <h2 class="section-title">📅 按年份瀏覽卷一甲部</h2>
      <div class="card-grid">${yearCardsHtml}</div>

      <h2 class="section-title">🧭 按五大必修課題溫習（2024 – 2026）</h2>
      <div class="card-grid">${topicCardsHtml}</div>
    `;

    document.getElementById("btnQuickJump").addEventListener("click", () => {
      const y = document.getElementById("qjYear").value;
      const q = document.getElementById("qjQuestion").value;
      navigateTo(q ? `#${y}/${q}` : `#${y}`);
    });
    document.getElementById("btnHomeSelfTest").addEventListener("click", toggleSelfTestMode);
    container.querySelectorAll("[data-jump-hash]").forEach(b => {
      b.addEventListener("click", () => navigateTo(b.dataset.jumpHash));
    });
    container.querySelectorAll("[data-start-test]").forEach(b => {
      b.addEventListener("click", () => {
        saved.hideAnswers = true;
        persistState();
        applySelfTestUI();
        navigateTo(`#${b.dataset.startTest}`);
        showToast("已開啟自測遮答案模式！點選 A–D 即時核對。");
      });
    });
  }

  // ===== 2. 按年份解卷畫面 =====
  function renderYearView(container, year, targetQNum) {
    const paper = getPaper(year);
    if (!paper) {
      container.innerHTML = `<div class="empty-card">找不到 ${escHtml(year)} 年試卷資料。</div>`;
      return;
    }

    // 若深層連結指定某題但目前篩選會將該題藏起來，先自動清除篩選
    if (targetQNum) {
      const visibleSet = new Set(filterQuestions(year, paper.questions).map(q => q.num));
      if (!visibleSet.has(targetQNum)) {
        resetFiltersState();
      }
    }

    const filtered = filterQuestions(year, paper.questions);
    const visibleNums = new Set(filtered.map(q => q.num));
    const st = getYearStats(year);

    const keyCellsHtml = paper.questions.map(q => {
      const att = saved.attempts[qKey(year, q.num)];
      let stateCls = "";
      let displayAns = q.ans;
      if (att) {
        stateCls = att.correct ? "state-correct" : "state-wrong";
        displayAns = att.correct ? `✓ ${q.ans}` : `✗ ${att.choice}`;
      } else if (saved.hideAnswers) {
        displayAns = "—";
      }
      const dimStyle = visibleNums.has(q.num) ? "" : ' style="opacity:0.35"';
      return `
        <button type="button" class="mc-key-cell ${stateCls}" data-jump-q="${q.num}"${dimStyle} title="跳往第 ${q.num} 題：${escHtml(q.title)}">
          <span class="mc-key-q">Q${q.num}</span>
          <span class="mc-key-a">${displayAns}</span>
        </button>
      `;
    }).join("");

    const cardsHtml = filtered.length > 0
      ? filtered.map(q => buildQuestionCardHtml(year, q)).join("")
      : `<div class="empty-card">
           <p style="font-weight:800;font-size:1rem;margin:0 0 8px;">目前篩選條件下沒有相符題目</p>
           <button type="button" class="btn-primary" id="btnEmptyReset">顯示全部 ${paper.questions.length} 題</button>
         </div>`;

    container.innerHTML = `
      <section class="paper-header">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
          <h1>${escHtml(paper.paperTitle)}</h1>
          ${paper.officialKeyVerified
            ? `<span class="badge-verified">✓ 已核對考評局官方答案</span>`
            : `<span class="badge-teacher">✓ 教師物理推導與數值複核</span>`}
        </div>
        <p class="paper-sub">${escHtml(paper.summaryNote || "")}</p>
        <div class="paper-toolbar">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:0.8rem;font-weight:700;color:var(--text-2);">
            <span>顯示 ${filtered.length} / ${paper.questions.length} 題</span>
            <span>·</span>
            <span>自測紀錄：${st.answered}/${st.total}（答對 ${st.correct}）</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center;">
            <button type="button" class="btn-subtle" id="btnYearSelfTest">${saved.hideAnswers ? "👁️ 顯示全部答案" : "🙈 隱藏答案自測"}</button>
            ${st.answered > 0 ? (
              appState.confirmResetYear
                ? `<button type="button" class="btn-primary" style="background:var(--danger)" id="btnConfirmResetYear">確定清除 ${year} 自測紀錄</button>
                   <button type="button" class="btn-subtle" id="btnCancelResetYear">取消</button>`
                : `<button type="button" class="btn-subtle" id="btnAskResetYear">↺ 清除本卷自測</button>`
            ) : ""}
          </div>
        </div>
      </section>

      <div class="admonition">
        <div class="admonition-title">ℹ️ 版權聲明（請配合官方試卷使用）</div>
        <p>本頁不登載考評局原題文字及原圖，僅提供原創物理主題標題、分步詳解、選項陷阱分析、原創示意圖及本校互動模擬實驗。</p>
      </div>

      <section class="mc-key-wrap" id="mc-answer-table" aria-label="快速答案表">
        <div class="mc-key-head">
          <strong>⚡ 快速答案表 — 點擊題號跳轉</strong>
          <span class="mc-key-sub">${saved.hideAnswers ? "自測模式已開啟：未作答題目暫時隱藏答案" : "點擊下方任何題格即可跳至對應分步詳解"}</span>
        </div>
        <div class="mc-key-grid">${keyCellsHtml}</div>
      </section>

      <div id="questionListWrap">${cardsHtml}</div>
    `;

    // 綁定本頁事件
    container.querySelectorAll("[data-jump-q]").forEach(btn => {
      btn.addEventListener("click", () => scrollToQuestion(Number(btn.dataset.jumpQ)));
    });
    const yrSelfBtn = document.getElementById("btnYearSelfTest");
    if (yrSelfBtn) yrSelfBtn.addEventListener("click", toggleSelfTestMode);

    const askReset = document.getElementById("btnAskResetYear");
    if (askReset) askReset.addEventListener("click", () => { appState.confirmResetYear = true; renderYearView(container, year, null); renderMath(container); });
    const cancelReset = document.getElementById("btnCancelResetYear");
    if (cancelReset) cancelReset.addEventListener("click", () => { appState.confirmResetYear = false; renderYearView(container, year, null); renderMath(container); });
    const confirmReset = document.getElementById("btnConfirmResetYear");
    if (confirmReset) {
      confirmReset.addEventListener("click", () => {
        paper.questions.forEach(q => {
          delete saved.attempts[qKey(year, q.num)];
          appState.revealedInSession.delete(qKey(year, q.num));
        });
        appState.confirmResetYear = false;
        persistState();
        syncBookmarkBadge();
        renderSidebarYears();
        renderYearView(container, year, null);
        renderMath(container);
        showToast(`已清除 ${year} 年卷一甲部自測紀錄。`);
      });
    }

    const emptyReset = document.getElementById("btnEmptyReset");
    if (emptyReset) emptyReset.addEventListener("click", () => { resetFiltersState(); renderCurrentRoute(); });

    bindQuestionCardEvents(container, year);
    renderYearToc(year, paper.questions, visibleNums);
    setupScrollSpy();
  }

  function buildQuestionCardHtml(year, q) {
    const key = qKey(year, q.num);
    const tMeta = TOPIC_META[q.topic] || TOPIC_META.mechanics;
    const dMeta = DIFF_META[q.difficulty] || DIFF_META[2];
    const att = saved.attempts[key];
    const isSaved = Boolean(saved.bookmarks[key]);
    const showSol = !saved.hideAnswers || Boolean(att) || appState.revealedInSession.has(key);

    const formulasHtml = Array.isArray(q.formulas) && q.formulas.length > 0
      ? `
        <div class="formula-strip">
          <span class="formula-strip-label">公式對照</span>
          ${q.formulas.map(f => `
            <a href="../phy_equation.html?topic=${tMeta.eqTopic}" class="formula-pill" title="前往課題公式操練：${escHtml(tMeta.short)}">
              <span class="formula-code ${f.must ? "is-must" : ""}">${escHtml(f.code)}</span>
              <span>${renderFormulaExpr(f.expr)}</span>
            </a>
          `).join("")}
        </div>
      `
      : "";

    const selfTestHtml = saved.hideAnswers
      ? `
        <div class="selftest-bar">
          <div class="selftest-prompt">
            <span>✍️ 自測作答：請配合試卷選出本題答案</span>
            ${!showSol ? `<button type="button" class="btn-subtle" data-reveal-q="${q.num}">直接顯示詳解</button>` : ""}
          </div>
          <div class="selftest-choices">
            ${["A", "B", "C", "D"].map(opt => {
              let cls = "";
              if (att) {
                if (opt === q.ans) cls = "is-correct";
                else if (opt === att.choice && !att.correct) cls = "is-wrong";
              }
              return `<button type="button" class="choice-btn ${cls}" data-choose-q="${q.num}" data-choice="${opt}">${opt}</button>`;
            }).join("")}
            <span class="selftest-feedback">
              ${att
                ? (att.correct
                    ? `<span style="color:var(--success)">✓ 答對！正確選項為 ${q.ans}</span>`
                    : `<span style="color:var(--danger)">✗ 你選了 ${att.choice}，正確選項為 ${q.ans}（已自動加入錯題本）</span>`)
                : ""}
            </span>
          </div>
        </div>
      `
      : "";

    const svgHtml = q.svg && q.svg.code
      ? `
        <figure class="phy-fig">
          ${q.svg.code}
          <figcaption>${escHtml(q.svg.caption || "原創物理分析圖")}</figcaption>
        </figure>
      `
      : "";

    const optsHtml = ["A", "B", "C", "D"].map(letter => {
      const isRight = letter === q.ans;
      const txt = (q.options && q.options[letter]) || "";
      return `
        <li class="opt-item ${isRight ? "is-right" : ""}">
          <span class="opt-badge ${isRight ? "is-right" : "is-wrong"}">${letter} ${isRight ? "✓" : "✗"}</span>
          <span>${txt}</span>
        </li>
      `;
    }).join("");

    const simHtml = q.sim && q.sim.path
      ? `
        <div class="sim-card" data-sim-path="${escHtml(q.sim.path)}">
          <div class="sim-bar">
            <div class="sim-info">
              <strong>🧪 聯動本校互動模擬：${escHtml(q.sim.title)}</strong>
              <small>${escHtml(q.sim.hint || "拖動參數即時觀察物理現象與圖像變化")}</small>
            </div>
            <div class="sim-btns">
              <button type="button" class="btn-primary btn-toggle-sim">展開互動實驗</button>
              <a href="${escHtml(q.sim.path)}" target="_blank" rel="noopener" class="btn-subtle">全螢幕開啟 ↗</a>
            </div>
          </div>
          <div class="sim-frame-wrap" hidden></div>
        </div>
      `
      : "";

    return `
      <article class="q-card" id="q${q.num}" data-q-num="${q.num}">
        <div class="q-head">
          <h2 class="q-title">
            <span class="q-num-tag">${q.extended ? "*" : ""}Q${q.num}</span>
            <span>${escHtml(q.title)}</span>
            <button type="button" class="q-anchor-btn" data-copy-link="#${year}/q${q.num}" title="複製此題連結">¶</button>
          </h2>
          <button type="button" class="bookmark-btn ${isSaved ? "is-saved" : ""}" data-bookmark-q="${q.num}">
            ${isSaved ? "★ 已收藏" : "☆ 收藏"}
          </button>
        </div>

        <div class="q-meta">
          <button type="button" class="tag tag-topic" data-open-topic="${q.topic}">${tMeta.short}</button>
          ${q.subtopic ? `<span class="tag tag-sub">${escHtml(q.subtopic)}</span>` : ""}
          ${q.extended ? `<span class="tag tag-ext">★ 延展</span>` : ""}
          <span class="tag ${dMeta.cls}">${dMeta.label}</span>
        </div>

        ${formulasHtml}
        ${selfTestHtml}

        <div class="sol-box" ${showSol ? "" : "hidden"}>
          <div class="sol-head">
            <span class="sol-head-title">✔ 答案與分步詳解</span>
            <span class="ans-pill">正確選項：${q.ans}</span>
          </div>
          <div class="sol-body">
            <div class="sol-steps">
              ${(q.steps || []).map(st => `<p>${st}</p>`).join("")}
            </div>
            ${svgHtml}
            <div class="opt-analysis">
              <div class="opt-analysis-title">選項陷阱分析（A – D）</div>
              <ul class="opt-list">${optsHtml}</ul>
            </div>
            ${q.tip ? `<div class="tip-box"><strong>💡 老師提點：</strong>${q.tip}</div>` : ""}
            <div class="q-foot-actions">
              <a href="../phy_equation.html?topic=${tMeta.eqTopic}" class="btn-subtle">📐 操練「${tMeta.short}」公式 →</a>
              <a href="../physics_diagram_maker.html" class="btn-subtle">✏️ 開啟 DSE 物理繪圖器 →</a>
            </div>
          </div>
        </div>

        ${simHtml}
      </article>
    `;
  }

  function bindQuestionCardEvents(container, year) {
    // 複製題目連結
    container.querySelectorAll("[data-copy-link]").forEach(btn => {
      btn.addEventListener("click", () => {
        const hash = btn.dataset.copyLink;
        history.replaceState(null, "", hash);
        const fullUrl = location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullUrl).then(() => showToast("已複製本題連結！")).catch(() => showToast(`已定位至 ${hash}`));
        } else {
          showToast(`已定位至 ${hash}`);
        }
      });
    });

    // 收藏切換
    container.querySelectorAll("[data-bookmark-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.bookmarkQ);
        const key = qKey(year, num);
        if (saved.bookmarks[key]) {
          delete saved.bookmarks[key];
          btn.classList.remove("is-saved");
          btn.textContent = "☆ 收藏";
          showToast(`已取消收藏 ${year} Q${num}`);
        } else {
          saved.bookmarks[key] = true;
          btn.classList.add("is-saved");
          btn.textContent = "★ 已收藏";
          showToast(`已收藏 ${year} Q${num} 至錯題與收藏本`);
        }
        persistState();
        syncBookmarkBadge();
        refreshYearKeyAndToc(year);
      });
    });

    // 課題標籤跳轉
    container.querySelectorAll("[data-open-topic]").forEach(btn => {
      btn.addEventListener("click", () => navigateTo(`#topic/${btn.dataset.openTopic}`));
    });

    // 自測作答按鈕
    container.querySelectorAll("[data-choose-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.chooseQ);
        const choice = btn.dataset.choice;
        const paper = getPaper(year);
        const q = paper.questions.find(item => item.num === num);
        if (!q) return;
        const correct = choice === q.ans;
        saved.attempts[qKey(year, num)] = { choice, correct };
        persistState();
        syncBookmarkBadge();
        renderSidebarYears();

        // 只局部重繪這張題卡，避免跳動
        const oldCard = document.getElementById(`q${num}`);
        if (oldCard) {
          const temp = document.createElement("div");
          temp.innerHTML = buildQuestionCardHtml(year, q).trim();
          const newCard = temp.firstElementChild;
          oldCard.replaceWith(newCard);
          bindQuestionCardEvents(newCard, year);
          renderMath(newCard);
        }
        refreshYearKeyAndToc(year);
        showToast(correct ? `✓ Q${num} 答對！` : `✗ Q${num} 正確選項為 ${q.ans}，已收入錯題本`);
      });
    });

    // 單題臨時展開詳解
    container.querySelectorAll("[data-reveal-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const num = Number(btn.dataset.revealQ);
        appState.revealedInSession.add(qKey(year, num));
        const card = document.getElementById(`q${num}`);
        if (card) {
          const sol = card.querySelector(".sol-box");
          if (sol) sol.hidden = false;
          btn.remove();
        }
      });
    });

    // 懶載入內嵌本校互動模擬 iframe
    container.querySelectorAll(".btn-toggle-sim").forEach(btn => {
      btn.addEventListener("click", () => {
        const simCard = btn.closest(".sim-card");
        const frameWrap = simCard.querySelector(".sim-frame-wrap");
        const path = simCard.dataset.simPath;
        if (frameWrap.hidden) {
          frameWrap.hidden = false;
          if (!frameWrap.querySelector("iframe")) {
            const ifr = document.createElement("iframe");
            ifr.src = path;
            ifr.loading = "lazy";
            ifr.title = simCard.querySelector("strong")?.textContent || "互動物理模擬";
            frameWrap.appendChild(ifr);
          }
          btn.textContent = "收合互動實驗";
        } else {
          frameWrap.hidden = true;
          frameWrap.innerHTML = "";
          btn.textContent = "展開互動實驗";
        }
      });
    });
  }

  function refreshYearKeyAndToc(year) {
    const paper = getPaper(year);
    if (!paper) return;
    const visibleNums = new Set(filterQuestions(year, paper.questions).map(q => q.num));

    // 更新快速答案表狀態
    paper.questions.forEach(q => {
      const cell = document.querySelector(`.mc-key-cell[data-jump-q="${q.num}"]`);
      if (!cell) return;
      const att = saved.attempts[qKey(year, q.num)];
      cell.classList.remove("state-correct", "state-wrong");
      const ansEl = cell.querySelector(".mc-key-a");
      if (att) {
        cell.classList.add(att.correct ? "state-correct" : "state-wrong");
        if (ansEl) ansEl.textContent = att.correct ? `✓ ${q.ans}` : `✗ ${att.choice}`;
      } else {
        if (ansEl) ansEl.textContent = saved.hideAnswers ? "—" : q.ans;
      }
    });

    renderYearToc(year, paper.questions, visibleNums);
  }

  function buildTocGridHtml(year, questions, visibleNums) {
    const st = getYearStats(year);
    const pct = st.total > 0 ? Math.round((st.answered / st.total) * 100) : 0;
    const cells = questions.map(q => {
      const key = qKey(year, q.num);
      const att = saved.attempts[key];
      const cls = [
        "toc-cell",
        appState.activeQ === q.num ? "is-active" : "",
        !visibleNums.has(q.num) ? "is-dimmed" : "",
        att ? (att.correct ? "is-correct" : "is-wrong") : "",
        saved.bookmarks[key] ? "is-bookmarked" : ""
      ].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" data-toc-q="${q.num}" title="Q${q.num}：${escHtml(q.title)}">${q.num}</button>`;
    }).join("");

    return `
      <button type="button" class="toc-ans-btn" data-toc-ans="1">⚡ 快速答案表</button>
      <div class="toc-num-grid">${cells}</div>
      <div class="toc-score-box">
        <div class="toc-score-row">
          <span>${year} 自測進度</span>
          <span>${st.answered}/${st.total}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div style="margin-top:6px;color:var(--muted);font-size:0.72rem;">
          ${st.answered > 0 ? `答對 ${st.correct} 題 · 正確率 ${Math.round((st.correct / st.answered) * 100)}%` : "開啟上方「自測遮答案」可計分"}
        </div>
      </div>
      <div class="toc-legend">
        <span><i class="legend-dot" style="background:var(--success)"></i>答對</span>
        <span><i class="legend-dot" style="background:var(--danger)"></i>答錯</span>
        <span><i class="legend-dot" style="background:#f59e0b"></i>已收藏</span>
      </div>
    `;
  }

  function renderYearToc(year, questions, visibleNums) {
    const html = buildTocGridHtml(year, questions, visibleNums);
    const desktopToc = document.getElementById("tocBody");
    const mobileToc = document.getElementById("mobileTocBody");
    if (desktopToc) desktopToc.innerHTML = html;
    if (mobileToc) mobileToc.innerHTML = html;

    [desktopToc, mobileToc].forEach(root => {
      if (!root) return;
      const ansBtn = root.querySelector("[data-toc-ans]");
      if (ansBtn) {
        ansBtn.addEventListener("click", () => {
          closeMobileToc();
          const tbl = document.getElementById("mc-answer-table");
          if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
      root.querySelectorAll("[data-toc-q]").forEach(btn => {
        btn.addEventListener("click", () => {
          closeMobileToc();
          scrollToQuestion(Number(btn.dataset.tocQ));
        });
      });
    });
  }

  function renderGenericToc(mode) {
    const desktopToc = document.getElementById("tocBody");
    if (!desktopToc) return;
    if (mode === "topic") {
      desktopToc.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${Object.entries(TOPIC_META).map(([k, m]) => `
            <button type="button" class="year-nav-btn ${appState.activeTopic === k ? "is-active" : ""}" data-side-topic="${k}">
              <span>${m.zh}</span>
            </button>
          `).join("")}
        </div>
      `;
      desktopToc.querySelectorAll("[data-side-topic]").forEach(b => {
        b.addEventListener("click", () => navigateTo(`#topic/${b.dataset.sideTopic}`));
      });
      return;
    }
    const g = getGlobalStats();
    desktopToc.innerHTML = `
      <div style="font-size:0.8rem;color:var(--text-2);display:flex;flex-direction:column;gap:8px;">
        <div>已收錄 <strong>${YEARS.length}</strong> 個年份共 <strong>${g.total}</strong> 題卷一甲部。</div>
        <div>使用鍵盤 <kbd style="padding:1px 5px;border:1px solid var(--border-strong);border-radius:4px;font-family:monospace;">/</kbd> 或 <kbd style="padding:1px 5px;border:1px solid var(--border-strong);border-radius:4px;font-family:monospace;">Ctrl+K</kbd> 可隨時全站搜尋題目或公式。</div>
        <button type="button" class="btn-primary" id="tocGoLatest">前往 ${YEARS[0] || "2026"} 詳解 →</button>
      </div>
    `;
    const btn = document.getElementById("tocGoLatest");
    if (btn) btn.addEventListener("click", () => navigateTo(`#${YEARS[0] || "2026"}`));
  }

  function setupScrollSpy() {
    const cards = document.querySelectorAll("#questionListWrap .q-card");
    if (!cards.length || typeof IntersectionObserver === "undefined") return;
    scrollObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        setActiveTocNum(Number(visible[0].target.dataset.qNum));
      }
    }, { rootMargin: "-115px 0px -65% 0px", threshold: 0.01 });
    cards.forEach(c => scrollObserver.observe(c));
  }

  // ===== 3. 按課題溫習畫面 =====
  function renderTopicView(container, topicKey) {
    const tMeta = TOPIC_META[topicKey] || TOPIC_META.heat;
    const all = getAllEntries();

    const tabsHtml = Object.entries(TOPIC_META).map(([k, m]) => {
      const cnt = all.filter(e => e.q.topic === k).length;
      return `<button type="button" class="topic-tab-btn ${k === topicKey ? "is-active" : ""}" data-sw-topic="${k}">${m.zh} (${cnt})</button>`;
    }).join("");

    const tablesHtml = YEARS.map(yr => {
      const paper = getPaper(yr);
      const list = paper.questions.filter(q => q.topic === topicKey);
      if (!list.length) return "";
      const rows = list.map(q => {
        const dMeta = DIFF_META[q.difficulty] || DIFF_META[2];
        const fTxt = (q.formulas || []).slice(0, 2).map(f => f.code).join(" · ") || "概念";
        const att = saved.attempts[qKey(yr, q.num)];
        const ansShow = saved.hideAnswers && !att ? "—" : q.ans;
        return `
          <tr>
            <td style="white-space:nowrap;">
              <a href="#${yr}/q${q.num}" style="font-family:'JetBrains Mono',monospace;font-weight:800;">${q.extended ? "*" : ""}Q${q.num}</a>
            </td>
            <td style="font-weight:700;">
              <a href="#${yr}/q${q.num}" style="color:var(--text);">${escHtml(q.title)}</a>
              ${q.sim ? `<span class="tag tag-sub" style="margin-left:5px;">🧪 模擬</span>` : ""}
            </td>
            <td style="color:var(--muted);font-size:0.8rem;">${escHtml(q.subtopic || "")}</td>
            <td><span class="tag ${dMeta.cls}">${dMeta.label}</span></td>
            <td style="font-size:0.78rem;color:var(--muted);">${escHtml(fTxt)}</td>
            <td style="font-family:'JetBrains Mono',monospace;font-weight:800;color:var(--primary);">${ansShow}</td>
          </tr>
        `;
      }).join("");

      return `
        <h2 class="section-title">📅 ${yr} 年（${list.length} 題）</h2>
        <div class="table-wrap">
          <table class="dse-table">
            <thead>
              <tr><th>題號</th><th>物理主題（點擊直達詳解）</th><th>子課題</th><th>難度</th><th>公式對照</th><th>答案</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <section class="paper-header">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <h1>🧭 按課題溫習：${tMeta.zh}</h1>
          <a href="../phy_equation.html?topic=${tMeta.eqTopic}" class="btn-primary">📐 操練「${tMeta.short}」公式 ↗</a>
        </div>
        <p class="paper-sub" style="margin-top:6px;">${tMeta.desc}（跨年份整理 2024 – 2026 卷一甲部試題）</p>
      </section>
      <div class="topic-tabs">${tabsHtml}</div>
      ${tablesHtml}
    `;

    container.querySelectorAll("[data-sw-topic]").forEach(btn => {
      btn.addEventListener("click", () => navigateTo(`#topic/${btn.dataset.swTopic}`));
    });
  }

  // ===== 4. 錯題與收藏本 =====
  function renderBookmarksView(container) {
    const entries = getAllEntries().filter(({ year, q }) => isMarkedOrWrong(year, q.num));

    if (entries.length === 0) {
      container.innerHTML = `
        <section class="paper-header">
          <h1>⭐ 錯題與收藏本</h1>
          <p class="paper-sub">系統會自動記錄你在自測模式中答錯的題目，以及你手動按「☆ 收藏」標記的重點題目。</p>
        </section>
        <div class="empty-card">
          <p style="font-size:1.05rem;font-weight:800;color:var(--text);margin:0 0 8px;">目前尚未有錯題或收藏題目</p>
          <p style="margin:0 0 16px;">試試開啟頂部的「🙈 自測遮答案」做一份卷，或在閱讀詳解時按「☆ 收藏」建立個人溫習清單！</p>
          <button type="button" class="btn-primary" id="btnGoStartTest">前往 ${YEARS[0] || "2026"} 卷一甲部開始自測 →</button>
        </div>
      `;
      const btn = document.getElementById("btnGoStartTest");
      if (btn) {
        btn.addEventListener("click", () => {
          saved.hideAnswers = true;
          persistState();
          applySelfTestUI();
          navigateTo(`#${YEARS[0] || "2026"}`);
        });
      }
      return;
    }

    // 弱項課題統計
    const byTopic = {};
    entries.forEach(({ q }) => { byTopic[q.topic] = (byTopic[q.topic] || 0) + 1; });
    const weakChips = Object.entries(byTopic)
      .sort((a, b) => b[1] - a[1])
      .map(([t, c]) => `<a href="../phy_equation.html?topic=${TOPIC_META[t].eqTopic}" class="stat-chip">${TOPIC_META[t].short} <strong>${c} 題</strong> · 去練公式 ↗</a>`)
      .join("");

    const rows = entries.map(({ year, q }) => {
      const key = qKey(year, q.num);
      const att = saved.attempts[key];
      const isBm = Boolean(saved.bookmarks[key]);
      const badges = [];
      if (att && !att.correct) badges.push(`<span class="tag tag-diff-3">自測答錯（選 ${att.choice}）</span>`);
      if (isBm) badges.push(`<span class="tag tag-ext">★ 手動收藏</span>`);
      return `
        <tr>
          <td style="white-space:nowrap;font-family:'JetBrains Mono',monospace;font-weight:800;">
            <a href="#${year}/q${q.num}">${year} Q${q.num}</a>
          </td>
          <td style="font-weight:700;"><a href="#${year}/q${q.num}" style="color:var(--text);">${escHtml(q.title)}</a></td>
          <td><span class="tag tag-topic" data-open-topic="${q.topic}">${TOPIC_META[q.topic].short}</span></td>
          <td><div style="display:flex;flex-wrap:wrap;gap:4px;">${badges.join("")}</div></td>
          <td style="white-space:nowrap;">
            <a href="#${year}/q${q.num}" class="btn-subtle">看詳解 →</a>
          </td>
        </tr>
      `;
    }).join("");

    container.innerHTML = `
      <section class="paper-header">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <h1>⭐ 錯題與收藏本（共 ${entries.length} 題）</h1>
          <a href="../formula_mixed.html" class="btn-primary">⚡ 前往公式綜合亂鬥補底 ↗</a>
        </div>
        <p class="paper-sub" style="margin-top:6px;">集中重溫薄弱課題，點擊任何題號即可直達原題分步詳解。</p>
        <div class="hero-stats">${weakChips}</div>
      </section>
      <div class="table-wrap">
        <table class="dse-table">
          <thead>
            <tr><th>年份 / 題號</th><th>物理主題</th><th>課題</th><th>標記狀態</th><th>操作</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    container.querySelectorAll("[data-open-topic]").forEach(btn => {
      btn.addEventListener("click", () => navigateTo(`#topic/${btn.dataset.openTopic}`));
    });
  }

  // ===== 5. 本校互動模擬庫聯動頁 =====
  function renderSimsHubView(container) {
    const map = new Map();
    getAllEntries().forEach(({ year, q }) => {
      if (!q.sim || !q.sim.path) return;
      if (!map.has(q.sim.path)) {
        map.set(q.sim.path, { path: q.sim.path, title: q.sim.title, hint: q.sim.hint, topic: q.topic, refs: [] });
      }
      map.get(q.sim.path).refs.push({ year, num: q.num, title: q.title });
    });

    const cards = Array.from(map.values()).map(item => `
      <div class="sim-hub-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="tag tag-topic" data-open-topic="${item.topic}">${(TOPIC_META[item.topic] || TOPIC_META.mechanics).short}</span>
          <span class="tag tag-sub">對應 ${item.refs.length} 條真題</span>
        </div>
        <strong style="font-size:0.96rem;">🧪 ${escHtml(item.title)}</strong>
        <p style="margin:0;font-size:0.8rem;color:var(--muted);flex:1;">${escHtml(item.hint || "")}</p>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${item.refs.map(r => `<a href="#${r.year}/q${r.num}" class="formula-pill" title="${escHtml(r.title)}">${r.year} Q${r.num}</a>`).join("")}
        </div>
        <a href="${escHtml(item.path)}" target="_blank" rel="noopener" class="btn-primary" style="margin-top:4px;">開啟互動實驗 ↗</a>
      </div>
    `).join("");

    container.innerHTML = `
      <section class="paper-header">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <h1>🧪 本校互動物理模擬庫（真題對照）</h1>
          <a href="../index.html" class="btn-subtle">瀏覽全部 45+ 實驗 ↗</a>
        </div>
        <p class="paper-sub" style="margin-top:6px;">把 2024 – 2026 HKDSE 卷一甲部試題直接對照到司徒浩中學（SHSS）互動物理實驗，動手改變參數即時理解抽象概念。</p>
      </section>
      <div class="card-grid">${cards}</div>
    `;

    container.querySelectorAll("[data-open-topic]").forEach(btn => {
      btn.addEventListener("click", () => navigateTo(`#topic/${btn.dataset.openTopic}`));
    });
  }

  // ---------- 全站即時搜尋 ----------
  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const searchMetaBar = document.getElementById("searchMetaBar");

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = "";
    renderSearchResults("");
    requestAnimationFrame(() => searchInput.focus());
  }

  function closeSearch() {
    searchModal.hidden = true;
  }

  function stripLatex(s) {
    return String(s || "").replace(/\\(frac|text|Delta|times|approx|cdot|sin|cos|tan|sqrt|left|right|mathrm|mathbf)/g, " ").replace(/[\\{}()\[\]]/g, " ").replace(/\s+/g, " ").trim();
  }

  function highlightTerm(text, query) {
    const safe = escHtml(text);
    if (!query) return safe;
    const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedQ})`, "gi"), "<mark>$1</mark>");
  }

  function renderSearchResults(rawQuery) {
    const q = rawQuery.trim();
    const all = getAllEntries();

    if (!q) {
      searchMetaBar.textContent = `輸入關鍵字即時搜尋 ${all.length} 條 2024–2026 卷一甲部題解`;
      searchResults.innerHTML = [
        "變壓器", "折射", "透鏡", "向心力", "半衰期", "駐波", "電功率", "2026 q28"
      ].map(sug => `
        <button type="button" class="search-item" data-sug="${sug}">
          <span class="search-item-title">🔍 熱門搜尋：${sug}</span>
        </button>
      `).join("");
      searchResults.querySelectorAll("[data-sug]").forEach(b => {
        b.addEventListener("click", () => {
          searchInput.value = b.dataset.sug;
          renderSearchResults(b.dataset.sug);
          searchInput.focus();
        });
      });
      return;
    }

    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    const matches = [];

    all.forEach(({ year, q: item }) => {
      const tMeta = TOPIC_META[item.topic] || TOPIC_META.mechanics;
      const formulaStr = (item.formulas || []).map(f => `${f.code} ${f.expr}`).join(" ");
      const stepsPlain = (item.steps || []).map(stripLatex).join(" ");
      const optPlain = item.options ? Object.values(item.options).map(stripLatex).join(" ") : "";
      const haystack = `${year} q${item.num} 第${item.num}題 ${item.title} ${tMeta.zh} ${item.subtopic || ""} ${formulaStr} ${stepsPlain} ${optPlain} ${item.tip || ""} ${item.sim ? item.sim.title : ""}`.toLowerCase();

      if (tokens.every(tok => haystack.includes(tok))) {
        let score = 0;
        const lowTitle = `${year} q${item.num} ${item.title} ${item.subtopic || ""}`.toLowerCase();
        tokens.forEach(tok => { if (lowTitle.includes(tok)) score += 5; });
        matches.push({ year, item, score, snippet: stepsPlain.slice(0, 110) });
      }
    });

    matches.sort((a, b) => b.score - a.score || Number(b.year) - Number(a.year) || a.item.num - b.item.num);
    searchMetaBar.textContent = `找到 ${matches.length} 條相關試題`;

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="empty-card" style="padding:24px;">找不到與「${escHtml(q)}」相符的題目，請嘗試其他物理關鍵字或公式代號。</div>`;
      return;
    }

    searchResults.innerHTML = matches.slice(0, 30).map(({ year, item, snippet }) => `
      <button type="button" class="search-item" data-go-res="#${year}/q${item.num}">
        <div class="search-item-head">
          <span class="search-item-title">${year} ${item.extended ? "*" : ""}Q${item.num} — ${highlightTerm(item.title, tokens[0])}</span>
          <span class="tag tag-sub">${(TOPIC_META[item.topic] || TOPIC_META.mechanics).short}</span>
        </div>
        <div class="search-item-snip">${highlightTerm(snippet, tokens[0])}…</div>
      </button>
    `).join("");

    searchResults.querySelectorAll("[data-go-res]").forEach(btn => {
      btn.addEventListener("click", () => {
        closeSearch();
        navigateTo(btn.dataset.goRes);
      });
    });
  }

  // ---------- 通用互動切換 ----------
  function toggleSelfTestMode() {
    const keepQ = appState.view === "year" ? appState.activeQ : null;
    saved.hideAnswers = !saved.hideAnswers;
    appState.revealedInSession.clear();
    persistState();
    applySelfTestUI();
    window.scrollTo({ top: 0, behavior: "instant" });
    renderCurrentRoute();
    if (keepQ) {
      requestAnimationFrame(() => scrollToQuestion(keepQ, true));
    }
    showToast(saved.hideAnswers ? "已開啟自測模式：未作答題目答案已隱藏！" : "已切回詳解模式：顯示所有答案與步驟。");
  }

  function resetFiltersState() {
    appState.filters = { topic: "all", diff: "all", extOnly: false, hasSim: false, markedOnly: false };
    document.getElementById("filterTopic").value = "all";
    document.getElementById("filterDiff").value = "all";
    document.getElementById("filterExtOnly").checked = false;
    document.getElementById("filterHasSim").checked = false;
    document.getElementById("filterMarkedOnly").checked = false;
    updateResetFilterBtn();
  }

  function openMobileDrawer() {
    document.getElementById("leftSidebar").classList.add("is-open");
    document.getElementById("drawerBackdrop").hidden = false;
  }

  function closeMobileDrawer() {
    document.getElementById("leftSidebar").classList.remove("is-open");
    document.getElementById("drawerBackdrop").hidden = true;
  }

  function openMobileToc() {
    document.getElementById("mobileTocModal").hidden = false;
  }

  function closeMobileToc() {
    document.getElementById("mobileTocModal").hidden = true;
  }

  // ---------- 全域事件綁定 ----------
  document.getElementById("btnThemeToggle").addEventListener("click", () => {
    saved.theme = saved.theme === "dark" ? "light" : "dark";
    persistState();
    applyTheme();
  });

  document.getElementById("btnSelfTestToggle").addEventListener("click", toggleSelfTestMode);
  document.getElementById("btnOpenSearch").addEventListener("click", openSearch);
  document.getElementById("btnCloseSearch").addEventListener("click", closeSearch);
  searchModal.addEventListener("click", e => { if (e.target === searchModal) closeSearch(); });
  searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));

  document.getElementById("btnMobileMenu").addEventListener("click", openMobileDrawer);
  document.getElementById("btnCloseDrawer").addEventListener("click", closeMobileDrawer);
  document.getElementById("drawerBackdrop").addEventListener("click", closeMobileDrawer);

  document.getElementById("btnMobileToc").addEventListener("click", openMobileToc);
  document.getElementById("btnCloseMobileToc").addEventListener("click", closeMobileToc);
  document.getElementById("mobileTocModal").addEventListener("click", e => {
    if (e.target === document.getElementById("mobileTocModal")) closeMobileToc();
  });

  document.querySelectorAll(".nav-tab[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.nav;
      if (target === "home") navigateTo("#home");
      else if (target === "year") navigateTo(`#${appState.activeYear}`);
      else if (target === "topic") navigateTo(`#topic/${appState.activeTopic}`);
      else if (target === "bookmarks") navigateTo("#bookmarks");
      else if (target === "sims") navigateTo("#sims");
    });
  });

  // 側邊欄篩選事件
  ["filterTopic", "filterDiff", "filterExtOnly", "filterHasSim", "filterMarkedOnly"].forEach(id => {
    document.getElementById(id).addEventListener("change", () => {
      appState.filters.topic = document.getElementById("filterTopic").value;
      appState.filters.diff = document.getElementById("filterDiff").value;
      appState.filters.extOnly = document.getElementById("filterExtOnly").checked;
      appState.filters.hasSim = document.getElementById("filterHasSim").checked;
      appState.filters.markedOnly = document.getElementById("filterMarkedOnly").checked;
      updateResetFilterBtn();
      if (appState.view === "year") renderCurrentRoute();
    });
  });

  document.getElementById("btnResetFilters").addEventListener("click", () => {
    resetFiltersState();
    if (appState.view === "year") renderCurrentRoute();
  });

  // 鍵盤快捷鍵
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      closeMobileToc();
      closeMobileDrawer();
    }
  });

  window.addEventListener("hashchange", renderCurrentRoute);
  window.addEventListener("resize", () => {
    const fab = document.getElementById("btnMobileToc");
    if (fab && appState.view === "year") {
      fab.hidden = window.innerWidth > 1180;
    }
  });

  // ---------- 啟動初始化 ----------
  applyTheme();
  applySelfTestUI();
  renderCurrentRoute();
})();
