(() => {
  const STORAGE_KEY = "medstats_quiz_state_v1";
  const SYNC_CFG_KEY = "medstats_sync_cfg_v1";

  // 苏州大学考试范围章节 ID（第 2 版教材对应章节号，含四班重点 Meta 分析第 23 章及真题冲刺专题 99）
  const EXAM_SCOPE_IDS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18, 19, 23, 99]);
  // 老师考前划重点明确限定的必考大题章节（期末模拟题：全考纲保留选择题+全部可能考的简答题防改卷，仅 6 大必考计算章保留 SAS 计算大题）
  const MUST_SHORT_CHAPTERS = new Set([6, 7, 19]);               // 老师点名 2 大必考简答方向：样本含量(Ch6/7) + 生存分析(Ch19)
  const MUST_CALC_CHAPTERS = new Set([9, 10, 12, 17, 18, 19]);   // 6 大必考 SAS 计算分析章节：P179-182/P202-204/P249-254/P359-380/P392-393/P429-434

  // 智能归类题型（提前定义供 buildBank 过滤使用）
  function classifyType(q) {
    if (q.type === "judge") return "judge";
    if (q.type === "mcq") return "mcq";
    const cat = (q.category || "").toLowerCase();
    if (cat.includes("计算") || cat.includes("读图") || cat.includes("原图") || (Array.isArray(q.sasImages) && q.sasImages.length > 0)) return "calc";
    if (cat.includes("简答") || cat.includes("问答")) return "short";
    if (cat.includes("sas") || cat.includes("编程")) return "sas";
    return "concept";
  }

  // 独立构建两个题库（绝不混合；期末模拟题严格按考情精简：仅必考章节保留简答/计算大题，其余章节仅保留选择题）
  function buildBank(rawList, bankKey) {
    const chs = (rawList || []).slice().sort((a, b) => a.id - b.id).map((ch) => {
      let list = (ch.questions || []).slice();
      if (bankKey === "mock") {
        const allowCalc = MUST_CALC_CHAPTERS.has(ch.id);
        list = list.filter((q) => {
          const t = classifyType(q);
          if (t === "mcq" || t === "short") return true; // 全考纲保留选择题 + 所有可能考的简答题（防改卷）
          if (t === "calc") return allowCalc;            // 计算分析题严格限定在 6 大必考 SAS 章节
          return false;
        });
        // 必考简答与课本原例题（SAS原图）置顶，一眼可见
        list.sort((a, b) => {
          const score = (x) => (x.mustExamShort ? 3 : 0) + (Array.isArray(x.sasImages) && x.sasImages.length ? 2 : 0) + (classifyType(x) === "calc" || classifyType(x) === "short" ? 1 : 0);
          return score(b) - score(a);
        });
      }
      return { ...ch, questions: list };
    }).filter((ch) => ch.questions.length > 0);
    const qs = [];
    const map = new Map();
    chs.forEach((ch) => {
      map.set(ch.id, ch);
      ch.questions.forEach((q, idx) => {
        q._bank = bankKey;
        q._chapterId = ch.id;
        q._chapterTitle = ch.title;
        q._chapterIdx = idx + 1;
        qs.push(q);
      });
    });
    return { chapters: chs, questions: qs, map };
  }

  const banks = {
    textbook: buildBank(window.QUIZ_CHAPTERS, "textbook"),
    mock: buildBank(window.MOCK_CHAPTERS, "mock")
  };

  let currentBank = "textbook"; // 'textbook' | 'mock'
  function getActiveBank() { return banks[currentBank] || banks.textbook; }

  // 默认状态
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const recs = parsed.records || {};
        const hist = parsed.history || {};
        // 自动将旧版已有作答记录回填到永久历史统计中，不丢失以往刷题次数
        for (const [qid, r] of Object.entries(recs)) {
          if (!hist[qid] && r && (r.status === "correct" || r.status === "wrong")) {
            hist[qid] = {
              attempts: 1,
              correct: r.status === "correct" ? 1 : 0,
              wrong: r.status === "wrong" ? 1 : 0,
              lastAt: r.updatedAt || 0
            };
          }
        }
        return {
          records: recs,                      // 当前轮作答状态 { [qId]: { status: 'correct'|'wrong', userAnswer, updatedAt } }
          history: hist,                      // 永久累计统计（重刷不清空）{ [qId]: { attempts, correct, wrong, lastAt } }
          deletedRecords: parsed.deletedRecords || {}, // { [qId]: deletedAt } 云同步当前轮重刷标记
          favorites: parsed.favorites || {}, // { [qId]: true }
          mode: parsed.mode || "standard",   // 'easy' | 'standard' | 'challenge'
          theme: parsed.theme || "light",
          fontIdx: typeof parsed.fontIdx === "number" ? parsed.fontIdx : 1,
          autoNext: !!parsed.autoNext,
          updatedAt: parsed.updatedAt || 0
        };
      }
    } catch (_) {}
    return { records: {}, history: {}, deletedRecords: {}, favorites: {}, mode: "standard", theme: "light", fontIdx: 1, autoNext: false, updatedAt: 0 };
  }

  function loadSyncCfg() {
    try {
      return JSON.parse(localStorage.getItem(SYNC_CFG_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  let state = loadState();
  let syncCfg = loadSyncCfg();

  // 当前视图状态
  let currentView = "all"; // 'all' | 'wrong' | 'fav' | 'random' | number(chapterId)
  let typeFilter = "all";  // 'all' | 'mcq' | 'calc' | 'concept' | 'sas'
  let statusFilter = "all";
  let searchQuery = "";
  let filteredList = [];
  let currentIdx = 0;
  let randomSeedList = [];
  let quickQueue = [];
  let quickSession = { streak: 0, ok: 0, bad: 0, autoNext: false };
  let quickAutoTimer = null;
  let activeBlankIndex = 0;
  let syncTimer = null;
  let notesOpen = false;

  // 闭卷限时模考状态（120 分钟）
  const EXAM_DURATION_SEC = 120 * 60;
  let examState = {
    active: false,
    submitted: false,
    showReport: false,
    remainingSec: EXAM_DURATION_SEC,
    elapsedSec: 0,
    timerId: null,
    answers: {},
    rubricChecks: {},
    wrongSynced: false
  };

  function isMockExamPaperView() {
    return currentBank === "mock" && currentView === "random";
  }
  function isClosedExamRunning() {
    return isMockExamPaperView() && examState.active && !examState.submitted;
  }
  function isClosedExamFinished() {
    return isMockExamPaperView() && examState.active && examState.submitted;
  }
  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }
  function stopExamTimer() {
    if (examState.timerId) {
      clearInterval(examState.timerId);
      examState.timerId = null;
    }
  }
  function startExamTimer() {
    stopExamTimer();
    examState.timerId = setInterval(() => {
      if (!isClosedExamRunning()) {
        stopExamTimer();
        return;
      }
      examState.remainingSec = Math.max(0, examState.remainingSec - 1);
      examState.elapsedSec++;
      const el = $("exam-timer-val");
      if (el) {
        el.textContent = `⏱️ 剩余 ${formatClock(examState.remainingSec)}`;
        el.className = "exam-timer" + (examState.remainingSec <= 300 ? " danger" : examState.remainingSec <= 900 ? " warn" : "");
      }
      if (examState.remainingSec <= 0) {
        submitClosedExam(true);
      }
    }, 1000);
  }
  function resetClosedExam(startActive) {
    stopExamTimer();
    examState = {
      active: !!startActive,
      submitted: false,
      showReport: false,
      remainingSec: EXAM_DURATION_SEC,
      elapsedSec: 0,
      timerId: null,
      answers: {},
      rubricChecks: {},
      wrongSynced: false
    };
    if (examState.active) {
      notesOpen = false;
      typeFilter = "all";
      statusFilter = "all";
      searchQuery = "";
      document.querySelectorAll("#type-filters .filter-chip").forEach((c) => c.classList.toggle("active", c.dataset.type === "all"));
      if ($("status-filter")) $("status-filter").value = "all";
      if ($("search-input")) $("search-input").value = "";
      startExamTimer();
    }
  }
  function getExamRubric(q) {
    const keyVals = (q.blanks || []).slice(0, 5).map((b) => b.answer).filter(Boolean);
    const valHint = keyVals.length ? `（参考关键点：${keyVals.join(" / ")}）` : "";
    if (classifyType(q) === "short") {
      return [
        { pts: 3, text: "核心概念、定义或原理表述准确无误" },
        { pts: 4, text: `主要分点/条件/步骤答全且条理清晰 ${valHint}` },
        { pts: 3, text: "结合统计学规范口径或易错避坑点补充完整" }
      ];
    }
    return [
      { pts: 2, text: "方法选择与前提条件检验规范（如正态性 n<50 SW / n≥50 KS、方差齐性均按 α=0.10，或卡方 T 值/适用模型判断正确）" },
      { pts: 2, text: "规范建立检验假设 H₀ / H₁ 与检验水准 α=0.05（或准确写出核心公式/模型框架）" },
      { pts: 3, text: `关键统计量、自由度/临界值或 SAS 输出数值提取与计算正确 ${valHint}` },
      { pts: 3, text: "P 值判断准确并写出规范专业结论（含非参数四/五件套、SNK 竖线、OR/HR 方向与 CI 解读等）" }
    ];
  }
  function calcExamScores() {
    const paper = randomSeedList || [];
    let mcqOk = 0, mcqTotal = 0, shortPts = 0, shortTotalPts = 0, calcPts = 0, calcTotalPts = 0;
    const wrongObj = [];
    const bigItems = [];
    paper.forEach((q, idx) => {
      const ua = examState.answers[q.id];
      if (q.type === "mcq") {
        mcqTotal++;
        if (ua === q.answer) mcqOk++;
        else wrongObj.push({ idx, q, ua });
      } else if (q.type === "judge") {
        mcqTotal++;
        if (ua !== undefined && ua === !!q.answer) mcqOk++;
        else wrongObj.push({ idx, q, ua });
      } else {
        const isShort = classifyType(q) === "short";
        const rubric = getExamRubric(q);
        const checks = examState.rubricChecks[q.id] || {};
        let pts = 0;
        rubric.forEach((r, ri) => { if (checks[ri]) pts += r.pts; });
        if (isShort) {
          shortTotalPts += 10;
          shortPts += pts;
        } else {
          calcTotalPts += 10;
          calcPts += pts;
        }
        bigItems.push({ idx, q, isShort, ua: ua || "", rubric, pts });
      }
    });
    const bigPts = shortPts + calcPts;
    const bigTotalPts = shortTotalPts + calcTotalPts;
    return {
      mcqOk, mcqTotal, shortPts, shortTotalPts, calcPts, calcTotalPts,
      objPts: mcqOk, bigPts, bigTotalPts, totalPts: mcqOk + bigPts,
      wrongObj, bigItems
    };
  }
  function submitClosedExam(isAuto = false) {
    if (!examState.active || examState.submitted) return;
    if (!isAuto) {
      const answered = (randomSeedList || []).filter((q) => {
        const a = examState.answers[q.id];
        return a !== undefined && String(a).trim() !== "";
      }).length;
      const total = (randomSeedList || []).length;
      const msg = answered < total
        ? `当前已作答 ${answered}/${total} 题，还有 ${total - answered} 题未答，确定提前交卷并评分吗？`
        : "确定交卷并进入评分报告吗？";
      if (!confirm(msg)) return;
    } else {
      alert("⏱️ 120 分钟模考时间到，系统已自动交卷评分！");
    }
    stopExamTimer();
    examState.submitted = true;
    examState.showReport = true;
    renderExamBar();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function renderExamBar() {
    const bar = $("exam-bar");
    if (!bar) return;
    if (!isMockExamPaperView()) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    const total = (randomSeedList || []).length;
    const answered = (randomSeedList || []).filter((q) => {
      const a = examState.answers[q.id];
      return a !== undefined && String(a).trim() !== "";
    }).length;

    let rightHtml = "";
    if (!examState.active) {
      rightHtml = `<span class="exam-count-pill">当前为练习模式：做一题立刻出答案与解析</span>`;
    } else if (!examState.submitted) {
      const tCls = "exam-timer" + (examState.remainingSec <= 300 ? " danger" : examState.remainingSec <= 900 ? " warn" : "");
      rightHtml = `
        <span id="exam-timer-val" class="${tCls}">⏱️ 剩余 ${formatClock(examState.remainingSec)}</span>
        <span class="exam-count-pill">已答 ${answered} / ${total}</span>
        <button id="btn-exam-submit" class="exam-submit-btn">📋 交卷评分</button>
        <button id="btn-exam-restart" class="ghost-btn">🔄 重开新卷</button>
      `;
    } else {
      const sc = calcExamScores();
      rightHtml = `
        <span class="exam-count-pill">已交卷 · 用时 ${formatClock(examState.elapsedSec)} · 总分 <strong style="color:var(--primary)">${sc.totalPts}/100</strong></span>
        <button id="btn-exam-toggle-report" class="primary-btn">${examState.showReport ? "🔍 逐题复盘" : "📊 成绩与大题自评报告"}</button>
        <button id="btn-exam-restart" class="ghost-btn">🔄 再来一套</button>
      `;
    }

    bar.innerHTML = `
      <div class="exam-mode-switch" role="group" aria-label="模拟卷模式切换">
        <button id="btn-mode-practice" class="exam-mode-btn ${!examState.active ? "active" : ""}">📝 练习模式（做一题出一解）</button>
        <button id="btn-mode-closed" class="exam-mode-btn ${examState.active ? "active" : ""}">⏱️ 闭卷限时模考（120分钟）</button>
      </div>
      <div class="exam-status-group">${rightHtml}</div>
    `;

    $("btn-mode-practice")?.addEventListener("click", () => {
      if (!examState.active) return;
      if (!examState.submitted && !confirm("切换回练习模式将结束本次闭卷计时，确定切换吗？")) return;
      resetClosedExam(false);
      renderExamBar();
      renderNotesPanel();
      renderCurrentQuestion();
    });
    $("btn-mode-closed")?.addEventListener("click", () => {
      if (examState.active) return;
      if (!randomSeedList.length) randomSeedList = buildMockExamPaper(getActiveBank().questions);
      resetClosedExam(true);
      rebuildFilteredList(true);
    });
    $("btn-exam-submit")?.addEventListener("click", () => submitClosedExam(false));
    $("btn-exam-toggle-report")?.addEventListener("click", () => {
      examState.showReport = !examState.showReport;
      renderExamBar();
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $("btn-exam-restart")?.addEventListener("click", () => {
      if (!examState.submitted && !confirm("确定放弃当前进度，重新抽取一套新的 28 题全真模拟卷吗？")) return;
      randomSeedList = buildMockExamPaper(getActiveBank().questions);
      resetClosedExam(true);
      rebuildFilteredList(true);
    });
  }

  // DOM 快捷引用
  const $ = (id) => document.getElementById(id);

  function recordQuestionAnswer(qid, isCorrect, userAnswer, now = Date.now()) {
    state.records[qid] = {
      status: isCorrect ? "correct" : "wrong",
      userAnswer,
      updatedAt: now
    };
    if (!state.history) state.history = {};
    const h = state.history[qid] || { attempts: 0, correct: 0, wrong: 0, lastAt: 0 };
    h.attempts = (h.attempts || 0) + 1;
    if (isCorrect) h.correct = (h.correct || 0) + 1;
    else h.wrong = (h.wrong || 0) + 1;
    h.lastAt = now;
    state.history[qid] = h;
    if (state.deletedRecords && state.deletedRecords[qid]) delete state.deletedRecords[qid];
  }

  function clearQuestionRecord(qid, now = Date.now()) {
    delete state.records[qid];
    if (!state.deletedRecords) state.deletedRecords = {};
    state.deletedRecords[qid] = now;
  }

  function saveState(triggerCloud = true) {
    state.updatedAt = Date.now();
    if (state.deletedRecords) {
      for (const [qid, delAt] of Object.entries(state.deletedRecords)) {
        const rec = state.records[qid];
        if (rec && (rec.updatedAt || 0) > (delAt || 0)) {
          delete state.deletedRecords[qid];
        }
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateStats();
    renderSidebar();
    if (triggerCloud) scheduleAutoSync();
  }

  function saveSyncCfg() {
    localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(syncCfg));
    updateSyncIndicator();
  }

  // 合并两份跨设备进度（按题目的 updatedAt 取最新）
  // silent = true 表示后台自动同步：绝不重建当前答题卡 filteredList，避免「仅看未做/错题本」每做一题被踢出跳题
  function mergeRemoteState(remote, silent = false) {
    if (!remote || typeof remote !== "object") return false;
    const curQ = filteredList[currentIdx];
    const curId = curQ ? curQ.id : null;
    const prevCurUpdated = curId && state.records[curId] ? (state.records[curId].updatedAt || 0) : 0;
    let curChangedByRemote = false;

    // 合并删除墓碑（取本地与云端较新的删除时间戳），避免重刷/重做后被云端旧记录复活
    const mergedDeleted = { ...(state.deletedRecords || {}) };
    for (const [qid, delAt] of Object.entries(remote.deletedRecords || {})) {
      if ((delAt || 0) > (mergedDeleted[qid] || 0)) mergedDeleted[qid] = delAt;
    }

    const mergedRecords = { ...state.records };
    const rRec = remote.records || {};
    for (const [qid, item] of Object.entries(rRec)) {
      const delAt = mergedDeleted[qid] || 0;
      const itemAt = item.updatedAt || 0;
      if (itemAt <= delAt) continue; // 云端记录早于本地/远端重刷删除时间，忽略！
      const localItem = mergedRecords[qid];
      if (!localItem || itemAt > (localItem.updatedAt || 0)) {
        mergedRecords[qid] = item;
        if (qid === curId && itemAt > prevCurUpdated) {
          curChangedByRemote = true;
        }
      }
    }
    // 同步远端删除墓碑：若本地记录早于远端重刷时间，也同步清除
    for (const [qid, delAt] of Object.entries(mergedDeleted)) {
      const rec = mergedRecords[qid];
      if (rec && (rec.updatedAt || 0) <= (delAt || 0)) {
        delete mergedRecords[qid];
        if (qid === curId) curChangedByRemote = true;
      } else if (rec && (rec.updatedAt || 0) > (delAt || 0)) {
        delete mergedDeleted[qid];
      }
    }

    // 合并永久历史刷题次数与正确/错误次数（单调累加取较大值，永不丢失）
    const mergedHistory = { ...(state.history || {}) };
    for (const [qid, rh] of Object.entries(remote.history || {})) {
      if (!rh || typeof rh !== "object") continue;
      const lh = mergedHistory[qid];
      if (!lh) {
        mergedHistory[qid] = {
          attempts: rh.attempts || 0,
          correct: rh.correct || 0,
          wrong: rh.wrong || 0,
          lastAt: rh.lastAt || 0
        };
      } else {
        const c = Math.max(lh.correct || 0, rh.correct || 0);
        const w = Math.max(lh.wrong || 0, rh.wrong || 0);
        mergedHistory[qid] = {
          attempts: Math.max(lh.attempts || 0, rh.attempts || 0, c + w),
          correct: c,
          wrong: w,
          lastAt: Math.max(lh.lastAt || 0, rh.lastAt || 0)
        };
      }
    }

    const mergedFavs = { ...state.favorites, ...(remote.favorites || {}) };
    state.records = mergedRecords;
    state.history = mergedHistory;
    state.deletedRecords = mergedDeleted;
    state.favorites = mergedFavs;
    if (remote.mode && (remote.updatedAt || 0) > (state.updatedAt || 0)) {
      state.mode = remote.mode;
    }
    state.updatedAt = Math.max(state.updatedAt || 0, remote.updatedAt || Date.now());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    applyDifficultyUI();
    updateStats();
    renderSidebar();
    if (silent) {
      if (curChangedByRemote) renderCurrentQuestion();
    } else {
      rebuildFilteredList(false);
      if (curId) {
        const keepIdx = filteredList.findIndex((q) => q.id === curId);
        if (keepIdx >= 0 && keepIdx !== currentIdx) {
          currentIdx = keepIdx;
          renderCurrentQuestion();
        }
      }
    }
    return true;
  }

  // 文本标准化与智能判分
  function normText(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/[，、；：。！？（）()\[\]“”"'‘’\s]+/g, "")
      .replace(/χ2|chi2|x2|卡方/g, "χ²")
      .replace(/α|alpha/g, "α")
      .replace(/β|beta/g, "β")
      .replace(/μ|mu/g, "μ")
      .replace(/σ|sigma/g, "σ")
      .replace(/ν|nu|df/g, "ν")
      .replace(/−|–|—/g, "-");
  }

  function extractNumber(str) {
    const s = String(str || "").trim().replace(/,/g, "");
    const pct = s.endsWith("%");
    const m = s.match(/^-?\d+(\.\d+)?/);
    if (!m) return null;
    return { val: parseFloat(m[0]), isPct: pct };
  }

  function checkBlankAnswer(userVal, blank) {
    const raw = String(userVal || "").trim();
    if (!raw) return false;
    const candidates = [blank.answer, ...(blank.accept || [])].filter((x) => x !== undefined && x !== null);

    // 1. 精确/标准化文本匹配
    const uNorm = normText(raw);
    for (const c of candidates) {
      if (uNorm === normText(c)) return true;
    }

    // 2. 数值容差匹配（支持百分数与小数互认）
    const uNum = extractNumber(raw);
    if (uNum !== null) {
      for (const c of candidates) {
        const cNum = extractNumber(c);
        if (cNum !== null) {
          const tol = blank.tol !== undefined ? blank.tol : Math.max(0.02, Math.abs(cNum.val) * 0.015);
          if (Math.abs(uNum.val - cNum.val) <= tol) return true;
          // 百分数 vs 小数（如 0.375 vs 37.5%）
          if (uNum.isPct !== cNum.isPct) {
            const v1 = uNum.isPct ? uNum.val / 100 : uNum.val;
            const v2 = cNum.isPct ? cNum.val / 100 : cNum.val;
            if (Math.abs(v1 - v2) <= Math.max(0.005, Math.abs(v2) * 0.015)) return true;
          }
        }
      }
    }

    // 3. 长术语子串高重合容错
    for (const c of candidates) {
      const cNorm = normText(c);
      if (cNorm.length >= 4 && uNorm.length >= 3 && (uNorm.includes(cNorm) || cNorm.includes(uNorm))) {
        return true;
      }
    }
    return false;
  }

  // 统计更新（仅统计当前所选题库，原题与模拟题严格隔离；同时汇总永久累计刷题次数与正确率）
  function updateStats() {
    const qs = getActiveBank().questions;
    let done = 0, ok = 0, wrong = 0, favCount = 0;
    let totalAttempts = 0, totalCorrect = 0;
    for (const q of qs) {
      const r = state.records[q.id];
      if (r) {
        done++;
        if (r.status === "correct") ok++;
        else if (r.status === "wrong") wrong++;
      }
      const h = state.history?.[q.id];
      if (h && h.attempts > 0) {
        totalAttempts += h.attempts;
        totalCorrect += (h.correct || 0);
      }
      if (state.favorites[q.id]) favCount++;
    }
    const statDoneEl = $("stat-done");
    const statAccEl = $("stat-acc");
    if (statDoneEl) {
      statDoneEl.innerHTML = totalAttempts > done
        ? `${done}<span class="stat-sub">累计${totalAttempts}次</span>`
        : String(done);
      statDoneEl.title = `本轮已刷 ${done} 题 · 历史累计作答 ${totalAttempts} 次`;
    }
    if (statAccEl) {
      const roundAcc = done ? Math.round((ok / done) * 100) : 0;
      const histAcc = totalAttempts ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
      statAccEl.innerHTML = totalAttempts > done
        ? `${roundAcc}%<span class="stat-sub">累计${histAcc}%</span>`
        : `${roundAcc}%`;
      statAccEl.title = `本轮正确 ${ok}/${done} · 历史累计正确 ${totalCorrect}/${totalAttempts} 次（${histAcc}%）`;
    }
    $("stat-wrong").textContent = wrong;
    $("badge-wrong").textContent = wrong;
    $("badge-fav").textContent = favCount;
  }

  // 渲染左侧章节列表
  function renderSidebar() {
    const active = getActiveBank();
    document.querySelectorAll(".bank-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.bank === currentBank);
    });
    $("nav-all-btn").textContent = currentBank === "mock" ? "🎯 全部模拟题" : "📚 教材全部原题";
    $("nav-random-btn").textContent = currentBank === "mock" ? "📝 2026真题结构模拟卷（28题）" : "🎲 随机抽题 20 道";
    $("sidebar-chapter-heading").textContent = currentBank === "mock"
      ? `苏州大学考纲章节（${active.chapters.length} 章）`
      : `按章节刷题（${active.chapters.length} 章）`;

    // 根据当前题库显示/隐藏适用题型筛选标签与快捷入口
    const sasImgCount = active.questions.filter((q) => Array.isArray(q.sasImages) && q.sasImages.length > 0).length;
    const mustShortCount = active.questions.filter((q) => classifyType(q) === "short").length;
    if ($("nav-sasimg-btn")) $("nav-sasimg-btn").style.display = currentBank === "mock" && sasImgCount > 0 ? "" : "none";
    if ($("badge-sasimg")) $("badge-sasimg").textContent = sasImgCount;
    if ($("nav-mustshort-btn")) $("nav-mustshort-btn").style.display = currentBank === "mock" && mustShortCount > 0 ? "" : "none";
    if ($("badge-mustshort")) $("badge-mustshort").textContent = mustShortCount;

    const sasChip = $("chip-sasimg");
    if (sasChip) sasChip.textContent = sasImgCount ? `📘 课本原例题 (${sasImgCount})` : "📘 课本原例题（SAS原图）";
    if ($("chip-short")) $("chip-short").textContent = currentBank === "mock" ? `📝 简答题 (${mustShortCount})` : "简答题";
    if ($("chip-calc")) $("chip-calc").textContent = currentBank === "mock" ? "🔵 必考计算(SAS)" : "计算分析（SAS读图）";

    document.querySelectorAll("#type-filters .filter-chip").forEach((chip) => {
      const t = chip.dataset.type;
      if (t === "sasimg") {
        chip.style.display = sasImgCount > 0 ? "" : "none";
      } else if (currentBank === "mock") {
        chip.style.display = ["all", "mcq", "short", "calc"].includes(t) ? "" : "none";
      } else {
        chip.style.display = "";
      }
    });

    document.querySelectorAll(".nav-special").forEach((btn) => {
      btn.classList.toggle("active", String(currentView) === btn.dataset.view);
    });

    const listEl = $("chapter-list");
    listEl.innerHTML = "";
    active.chapters.forEach((ch) => {
      const qs = ch.questions || [];
      let done = 0, ok = 0;
      qs.forEach((q) => {
        const r = state.records[q.id];
        if (r) {
          done++;
          if (r.status === "correct") ok++;
        }
      });
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
      const isExam = EXAM_SCOPE_IDS.has(ch.id);
      let examBadgesHtml = "";
      if (currentBank === "mock") {
        const isShortCh = MUST_SHORT_CHAPTERS.has(ch.id);
        const isCalcCh = MUST_CALC_CHAPTERS.has(ch.id);
        const hasOrigEx = qs.some((q) => Array.isArray(q.sasImages) && q.sasImages.length > 0);
        const hasShortQ = qs.some((q) => classifyType(q) === "short");
        const pills = [];
        if (isShortCh) pills.push(`<span class="exam-pill pill-short">🔴 必考简答</span>`);
        if (isCalcCh) pills.push(`<span class="exam-pill pill-calc">🔵 必考SAS计算</span>`);
        if (hasOrigEx) pills.push(`<span class="exam-pill pill-orig">📘 课本原例题</span>`);
        if (!isShortCh && !isCalcCh) {
          pills.push(`<span class="exam-pill pill-mcq-only">${hasShortQ ? "选择+简答" : "仅选择题"}</span>`);
        }
        examBadgesHtml = `<div class="chapter-exam-pills">${pills.join("")}</div>`;
      }
      const btn = document.createElement("button");
      btn.className = "chapter-item" + (currentView === ch.id ? " active" : "");
      btn.innerHTML = `
        <div class="chapter-item-top">
          <span>${ch.title}</span>
          <span style="display:inline-flex;gap:4px;align-items:center;flex-shrink:0;">
            ${currentBank !== "mock" && isExam ? `<span class="exam-pill">考纲</span>` : ""}
            <span class="badge">${qs.length}题</span>
          </span>
        </div>
        ${examBadgesHtml}
        <div class="chapter-item-meta">
          <span>已做 ${done}/${qs.length}</span>
          <span>正确 ${ok}</span>
        </div>
        <div class="chapter-mini-bar"><div class="chapter-mini-fill" style="width:${pct}%"></div></div>
      `;
      btn.addEventListener("click", () => {
        currentView = ch.id;
        closeMobileSidebar();
        renderSidebar();
        rebuildFilteredList(true);
      });
      listEl.appendChild(btn);
    });
  }

  // 模拟题全真组卷（严格按今年最新考纲：单选 20×1' + 必考简答 2×10'(样本含量+生存分析) + 6大必考章 SAS 计算 6×10' = 28题/100分）
  function buildMockExamPaper(pool) {
    const shuffle = (arr) => arr.slice().sort(() => Math.random() - 0.5);
    const pickMcq = shuffle(pool.filter((q) => classifyType(q) === "mcq")).slice(0, 20);

    // 2 道简答题：1 道必抽老师点名核心简答（样本含量/生存分析），另 1 道从全考纲可能考的简答题池中随机抽取（防改卷）
    const shortPool = pool.filter((q) => classifyType(q) === "short");
    const mustShorts = shuffle(shortPool.filter((q) => q.mustExamShort));
    const firstShort = mustShorts[0] || shuffle(shortPool)[0];
    const otherShorts = shuffle(shortPool.filter((q) => q && firstShort && q.id !== firstShort.id));
    const pickShort = [firstShort, otherShorts[0]].filter(Boolean);

    // 6 道计算分析题：严格从 6 大必考章（9, 10, 12, 17, 18, 19）每章抽 1 道，优先抽带教材 SAS 原图的课本原例题
    const calcPool = pool.filter((q) => classifyType(q) === "calc");
    const pickedCalc = [];
    for (const chId of [9, 10, 12, 17, 18, 19]) {
      const chCalcs = calcPool.filter((q) => q._chapterId === chId);
      const withImg = shuffle(chCalcs.filter((q) => Array.isArray(q.sasImages) && q.sasImages.length > 0));
      const noImg = shuffle(chCalcs.filter((q) => !(Array.isArray(q.sasImages) && q.sasImages.length > 0)));
      const pickOne = withImg[0] || noImg[0];
      if (pickOne) pickedCalc.push(pickOne);
    }
    return [...pickMcq, ...pickShort, ...pickedCalc];
  }

  // 随机快刷：优先抽未做/错题，随机洗牌，做完一题立刻出答案与解析
  function buildQuickQueue(pool) {
    const prio = pool.filter((q) => !state.records[q.id] || state.records[q.id].status === "wrong");
    const rest = pool.filter((q) => state.records[q.id]?.status === "correct");
    const shuffle = (arr) => arr.slice().sort(() => Math.random() - 0.5);
    return [...shuffle(prio), ...shuffle(rest)];
  }

  function renderQuickBar() {
    const bar = $("quick-bar");
    if (!bar) return;
    if (currentView !== "quick") {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    bar.innerHTML = `
      <div class="quick-stats">
        <span class="quick-streak">🔥 连对 ${quickSession.streak}</span>
        <span class="quick-ok">✅ 本轮对 ${quickSession.ok}</span>
        <span class="quick-bad">❌ 本轮错 ${quickSession.bad}</span>
      </div>
      <div class="quick-controls">
        <button id="btn-quick-next" class="ghost-btn">🎲 换一题</button>
      </div>
    `;
    $("btn-quick-next")?.addEventListener("click", () => {
      clearTimeout(quickAutoTimer);
      if (currentIdx < filteredList.length - 1) {
        currentIdx++;
        renderCurrentQuestion();
      } else {
        quickQueue = buildQuickQueue(getActiveBank().questions);
        rebuildFilteredList(true);
      }
    });
  }

  function recordQuickResult(isCorrect, isInstantType) {
    if (currentView === "quick") {
      if (isCorrect) {
        quickSession.ok++;
        quickSession.streak++;
      } else {
        quickSession.bad++;
        quickSession.streak = 0;
      }
      renderQuickBar();
    }
    // 全模式通用的「做对自动下一题」
    if (isCorrect && state.autoNext && isInstantType && currentIdx < filteredList.length - 1) {
      clearTimeout(quickAutoTimer);
      const nextBtn = $("btn-next");
      if (nextBtn) nextBtn.textContent = "⚡ 自动跳题...";
      quickAutoTimer = setTimeout(() => {
        if (nextBtn) nextBtn.textContent = "下一题 →";
        if (currentIdx < filteredList.length - 1) {
          currentIdx++;
          renderCurrentQuestion();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 750);
    }
  }

  // 构建当前题单（仅来自当前选中的题库）
  function rebuildFilteredList(resetIndex = true) {
    clearTimeout(quickAutoTimer);
    const active = getActiveBank();
    const bankLabel = currentBank === "mock" ? "期末模拟题库" : "教材原题库";
    let base = [];
    if (currentView === "all") {
      base = active.questions.slice();
      $("current-title").textContent = currentBank === "mock"
        ? `🎯 期末模拟题库（按今年考情精准精简 · ${active.chapters.length} 章）`
        : `📘 教材原题库（全书 ${active.chapters.length} 章）`;
      $("current-subtitle").textContent = currentBank === "mock"
        ? `共 ${base.length} 题：全考纲保留选择题 + 全部可能考的简答题（防改卷，老师点名必考置顶），6 大必考计算章（Ch9/10/12/17/18/19）保留 SAS 计算大题与课本原例题`
        : `共 ${base.length} 道教材课后练习题，标有「考纲」的章节为期末考试范围`;
    } else if (currentView === "sasimg") {
      base = active.questions.filter((q) => Array.isArray(q.sasImages) && q.sasImages.length > 0);
      $("current-title").textContent = `📘 课本原例题 · 教材真实 SAS 原图专练（${base.length} 题）`;
      $("current-subtitle").textContent = "覆盖 6 大必考计算章（Ch9/10/12/17/18/19）全部核心教材原例题 SAS 截图（含单样本/配对/成组/t'、单因素/随机区组/SNK/Dunnett、四格表/校正/Fisher/配对/R×C/Kappa、多重回归/偏相关/预测区间、Logistic、KM/Log-Rank/Cox），点击原图可全屏放大";
    } else if (currentView === "mustshort") {
      base = active.questions.filter((q) => classifyType(q) === "short")
        .sort((a, b) => (b.mustExamShort ? 1 : 0) - (a.mustExamShort ? 1 : 0));
      $("current-title").textContent = `📝 简答题专练（老师点名必考置顶 + 全考纲防改卷共 ${base.length} 题）`;
      $("current-subtitle").textContent = "前 3 题为老师录音点名的必考简答（Ch6/7 样本含量 + Ch19 生存分析），后续覆盖第 1–19 章及四班红星必考所有可能考到的简答题";
    } else if (currentView === "quick") {
      if (!quickQueue.length) quickQueue = buildQuickQueue(active.questions);
      base = quickQueue.slice();
      $("current-title").textContent = `⚡ ${bankLabel} · 随机快刷模式`;
      $("current-subtitle").textContent = "优先推送未做与错题，写一题立刻出答案与白话解析（支持顶部按题型筛选，如仅快刷选择/判断）";
    } else if (currentView === "wrong") {
      base = active.questions.filter((q) => state.records[q.id]?.status === "wrong");
      $("current-title").textContent = `${bankLabel} · 错题攻坚本`;
      $("current-subtitle").textContent = `当前共有 ${base.length} 道错题，做对后自动移出`;
    } else if (currentView === "fav") {
      base = active.questions.filter((q) => state.favorites[q.id]);
      $("current-title").textContent = `${bankLabel} · 我的收藏夹`;
      $("current-subtitle").textContent = `已收藏 ${base.length} 道重点题`;
    } else if (currentView === "random") {
      if (!randomSeedList.length) {
        randomSeedList = currentBank === "mock"
          ? buildMockExamPaper(active.questions)
          : active.questions.slice().sort(() => Math.random() - 0.5).slice(0, 20);
      }
      base = randomSeedList.slice();
      $("current-title").textContent = currentBank === "mock"
        ? "📝 苏州大学期末全真模拟卷（28题 · 满分100分）"
        : "🎲 教材原题随机抽题（20 道）";
      $("current-subtitle").textContent = currentBank === "mock"
        ? "严格对标最新考纲结构：单选 20×1'（20分）+ 简答 2×10'（20分）+ 计算分析/SAS读图为主 6×10'（60分）（点「乱序」重新组卷）"
        : "模拟综合刷题，点击「乱序」可重新抽题";
    } else {
      const ch = active.map.get(currentView);
      base = ch ? (ch.questions || []).slice() : [];
      $("current-title").textContent = (currentBank === "mock" ? "【模拟】" : "【原题】") + (ch ? ch.title : "章节题库");
      $("current-subtitle").textContent = ch ? (ch.summary || `本章共 ${base.length} 题`) : "";
    }

    // 题型筛选
    if (typeFilter === "sasimg") {
      base = base.filter((q) => Array.isArray(q.sasImages) && q.sasImages.length > 0);
    } else if (typeFilter !== "all") {
      base = base.filter((q) => classifyType(q) === typeFilter);
    }
    // 状态筛选
    if (statusFilter === "unanswered") {
      base = base.filter((q) => !state.records[q.id]);
    } else if (statusFilter === "wrong") {
      base = base.filter((q) => state.records[q.id]?.status === "wrong");
    } else if (statusFilter === "correct") {
      base = base.filter((q) => state.records[q.id]?.status === "correct");
    }
    // 关键词搜索
    const kw = searchQuery.trim().toLowerCase();
    if (kw) {
      base = base.filter((q) => {
        const hay = `${q.stem || ""} ${q.analysis || ""} ${q.category || ""} ${q._chapterTitle || ""}`.toLowerCase();
        return hay.includes(kw);
      });
    }

    filteredList = base;
    if (resetIndex || currentIdx >= filteredList.length) currentIdx = 0;
    if (!isMockExamPaperView() && examState.active) {
      stopExamTimer();
      examState.active = false;
    }
    renderQuickBar();
    renderExamBar();
    renderNotesPanel();
    renderCurrentQuestion();
  }

  // 渲染章节“做题前知识点复习”面板（或全书方法秒选总表）
  function renderNotesMarkdown(md) {
    const lines = String(md || "").split("\n");
    const out = [];
    let i = 0;
    let listBuf = [];
    let quoteBuf = [];

    const flushList = () => {
      if (listBuf.length) {
        out.push(`<ul class="notes-list">${listBuf.map((it) => `<li>${highlightKeyTerms(formatInlineCode(escapeHtml(it)))}</li>`).join("")}</ul>`);
        listBuf = [];
      }
    };
    const flushQuote = () => {
      if (quoteBuf.length) {
        out.push(`<div class="notes-callout">${quoteBuf.map((it) => `<div>${highlightKeyTerms(formatInlineCode(escapeHtml(it)))}</div>`).join("")}</div>`);
        quoteBuf = [];
      }
    };
    const formatInlineCode = (s) => s.replace(/`([^`]+)`/g, `<code style="background:var(--surface-alt);padding:1px 5px;border-radius:4px;font-family:Consolas,monospace;font-size:0.92em;color:var(--primary);">$1</code>`);

    while (i < lines.length) {
      const raw = lines[i];
      const trimmed = raw.trim();
      if (!trimmed || /^---+$/.test(trimmed)) {
        flushList(); flushQuote(); i++; continue;
      }
      if (trimmed.startsWith("```")) {
        flushList(); flushQuote();
        i++;
        const codeLines = [];
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++;
        out.push(`<div class="sas-output-box"><div class="sas-output-header"><span>💻 常用 SAS 过程步模板</span><span>考场速查</span></div><pre class="sas-output-pre">${escapeHtml(codeLines.join("\n"))}</pre></div>`);
        continue;
      }
      if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|?[\s:\-]+\|[\s:\-\|]+$/.test(lines[i + 1].trim())) {
        flushList(); flushQuote();
        const parseRow = (l) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => highlightKeyTerms(formatInlineCode(escapeHtml(c.trim()))));
        const headers = parseRow(lines[i]);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        let tbl = `<div class="table-wrap"><table class="stat-table"><thead><tr>` + headers.map((h) => `<th>${h}</th>`).join("") + "</tr></thead><tbody>";
        tbl += rows.map((r) => "<tr>" + r.map((c) => `<td style="white-space:normal;text-align:left;">${c}</td>`).join("") + "</tr>").join("");
        tbl += "</tbody></table></div>";
        out.push(tbl);
        continue;
      }
      if (trimmed.startsWith("## ")) {
        flushList(); flushQuote();
        out.push(`<div class="notes-h2">${escapeHtml(trimmed.slice(3).trim())}</div>`);
        i++; continue;
      }
      if (trimmed.startsWith("> ")) {
        flushList();
        quoteBuf.push(trimmed.slice(2).trim());
        i++; continue;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        flushQuote();
        listBuf.push(trimmed.slice(2).trim());
        i++; continue;
      }
      flushList(); flushQuote();
      out.push(`<p class="stem-p">${highlightKeyTerms(formatInlineCode(escapeHtml(trimmed)))}</p>`);
      i++;
    }
    flushList(); flushQuote();
    return out.join("");
  }

  function renderNotesPanel() {
    const panel = $("notes-panel");
    const btn = $("btn-toggle-notes");
    if (!panel || !btn) return;
    const isChapter = typeof currentView === "number";
    const notesData = window.STUDY_NOTES || {};
    const chNote = isChapter ? notesData.chapters?.[String(currentView)] : null;
    const guide = isChapter ? (window.CHAPTER_GUIDES || {})[currentView] : null;

    btn.textContent = isChapter
      ? (notesOpen ? "📖 收起本章知识点" : "📖 本章知识点复习")
      : (notesOpen ? "📊 收起方法秒选总表" : "📊 全书方法秒选总表");
    btn.classList.toggle("active", notesOpen);
    btn.disabled = isClosedExamRunning();
    btn.title = isClosedExamRunning() ? "闭卷模考中已锁定知识点，交卷后可查看" : "做题前先复习常考知识点";

    if (!notesOpen || isClosedExamRunning()) {
      panel.classList.add("hidden");
      return;
    }

    let html = "";
    if (isChapter && (chNote || guide)) {
      const title = chNote?.title || `第 ${currentView} 章 核心知识点`;
      const symHtml = guide?.symbols?.length
        ? `<div class="guide-symbols"><div class="guide-symbols-title">🔤 本章字母与大小判读速查</div><ul>${guide.symbols.map((s) => `<li>${highlightKeyTerms(escapeHtml(s))}</li>`).join("")}</ul></div>`
        : "";
      const guideBanner = guide
        ? `<div class="guide-oneliner">🗣️ 一句话说人话：${escapeHtml(guide.oneliner)}</div>
           <div class="guide-mnemonic">⚡ 考场秒杀口诀：${escapeHtml(guide.mnemonic)}</div>
           ${symHtml}`
        : "";
      const bodyHtml = chNote ? renderNotesMarkdown(chNote.content) : "";
      html = `
        <div class="notes-header">
          <h3>📖 ${escapeHtml(title)} · 常考知识点速览</h3>
          <button id="btn-close-notes-top" class="ghost-btn">收起 ✕</button>
        </div>
        ${guideBanner}
        ${bodyHtml}
        <div class="notes-footer">
          <button id="btn-close-notes-btm" class="ok-btn">✅ 复习完了，收起开始刷本章题 ↓</button>
        </div>
      `;
    } else {
      html = `
        <div class="notes-header">
          <h3>📊 考前速查：全书统计方法与 SAS 过程步秒选总表</h3>
          <button id="btn-close-notes-top" class="ghost-btn">收起 ✕</button>
        </div>
        ${renderNotesMarkdown(notesData.master || "暂无总表数据")}
        <div class="notes-footer">
          <button id="btn-close-notes-btm" class="ok-btn">✅ 收起总表，继续刷题 ↓</button>
        </div>
      `;
    }
    panel.innerHTML = html;
    panel.classList.remove("hidden");
    const closeFn = () => { notesOpen = false; renderNotesPanel(); };
    $("btn-close-notes-top")?.addEventListener("click", closeFn);
    $("btn-close-notes-btm")?.addEventListener("click", closeFn);
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 紧凑渲染段落与规范三线表（消除多余空行，自动补齐规范居中表题）
  function inferTableCaption(prevText) {
    const clean = String(prevText || "").trim();
    if (!clean) return "统计资料表";
    // 若紧邻前一行本身就是表题（如“表 3-8 ...”或“A 文件：”）
    const lastLine = clean.split("\n").map((s) => s.trim()).filter(Boolean).pop() || "";
    const explicit = lastLine.match(/^(?:表\s*[\d\-]+[^\n：:。]*|[A-Z]\s*文件[^\n：:。]*)/);
    if (explicit) return explicit[0].replace(/[：:，,。]+$/, "").trim();
    // 否则从上文第一句提炼规范统计表标题
    const sent = lastLine
      .replace(/^(?:比较|测定|测得|某医生|某医院|某研究|研究|为比较|为了|现|已知|今|试|下表|见下表|表\s*[\d\-]+\s*为)\s*/, "")
      .replace(/(?:，|,)?\s*(?:资料如下|结果如下|数据如下|如下|见下表|见表\s*[\d\-]+)[：:。]?$/, "")
      .replace(/[：:。，,]+$/, "")
      .trim();
    if (sent.length >= 4 && sent.length <= 36) return `表  ${sent}统计表`.replace(/表统计表$/, "表");
    return "表  统计资料汇总表";
  }

  function renderRichText(text) {
    const lines = String(text || "").split("\n");
    const blocks = [];
    let textBuf = [];
    let lastParagraphText = "";

    const flushText = () => {
      const joined = textBuf.join("\n").trim();
      textBuf = [];
      if (joined) {
        lastParagraphText = joined;
        blocks.push(`<p class="stem-p">${escapeHtml(joined)}</p>`);
      }
    };

    let i = 0;
    while (i < lines.length) {
      if (lines[i].trim().startsWith("|") && i + 1 < lines.length && /^\|?[\s:\-]+\|[\s:\-\|]+$/.test(lines[i + 1].trim())) {
        // 如果紧邻表格前一行是独立短表题（如“表 3-8 ...”或“A 文件：”），直接提升为居中表题避免重复
        let caption = "";
        while (textBuf.length && !textBuf[textBuf.length - 1].trim()) textBuf.pop();
        if (textBuf.length) {
          const prevLine = textBuf[textBuf.length - 1].trim();
          if (/^(?:\*\*)?(?:表\s*[\d\-]+|[A-Z]\s*文件)/.test(prevLine) && prevLine.length <= 48 && !prevLine.includes("。")) {
            caption = prevLine.replace(/\*\*/g, "").replace(/[：:]+$/, "").trim();
            textBuf.pop();
          }
        }
        flushText();
        if (!caption) caption = inferTableCaption(lastParagraphText);

        const parseRow = (l) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => escapeHtml(c.trim()));
        const headers = parseRow(lines[i]);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        let tbl = `<div class="table-wrap"><div class="table-caption">${escapeHtml(caption)}</div><table class="stat-table"><thead><tr>` + headers.map((h) => `<th>${h}</th>`).join("") + "</tr></thead><tbody>";
        tbl += rows.map((r) => "<tr>" + r.map((c) => `<td>${c}</td>`).join("") + "</tr>").join("");
        tbl += "</tbody></table></div>";
        blocks.push(tbl);
        // 跳过表格后的连续空行
        while (i < lines.length && !lines[i].trim()) i++;
      } else {
        textBuf.push(lines[i]);
        i++;
      }
    }
    flushText();
    return blocks.join("");
  }

  // 将纯文字 sasOutput 自动渲染为高仿真 SAS ODS HTMLBlue 表格 / SAS Log 卡片
  function isNumericSasCell(cell) {
    const s = String(cell || "").trim();
    if (!s) return false;
    return /^[<>≤≥+-]?\d+(\.\d+)?(%|\*{1,3})?$/.test(s) || /^[<>]?\.\d+$/.test(s) || s === ".";
  }

  function renderSasBlockTable(titleLines, bodyLines) {
    const cleanBody = bodyLines.filter((l) => l.trim() !== "" && !/^[-=_+\s]{3,}$/.test(l.trim()));
    const titleHtml = titleLines.length
      ? `<div class="sas-ods-caption">${titleLines.map((t) => `<div>${escapeHtml(t.trim())}</div>`).join("")}</div>`
      : "";

    const hasAsciiBox = bodyLines.some((l) => l.includes("|") || /\+---+/.test(l));
    if (!hasAsciiBox && cleanBody.length >= 2) {
      const splitRows = cleanBody.map((l) => l.trim().split(/\s{2,}/).map((c) => c.trim()).filter(Boolean));
      const colCounts = splitRows.map((r) => r.length);
      const maxCols = Math.max(...colCounts);
      const minCols = Math.min(...colCounts);

      // 情况 1：标准 2 列键值对表（如 McNemar's Test / Simple Kappa / Fixed Scenario Elements）
      if (maxCols === 2 && minCols === 2) {
        const firstNumeric = isNumericSasCell(splitRows[0][1]);
        const headRow = firstNumeric ? null : splitRows[0];
        const dataRows = firstNumeric ? splitRows : splitRows.slice(1);
        if (dataRows.length >= 1) {
          const thead = headRow
            ? `<thead><tr>${headRow.map((h, i) => `<th class="${i > 0 ? "num" : ""}">${escapeHtml(h)}</th>`).join("")}</tr></thead>`
            : "";
          const tbody = `<tbody>${dataRows.map((r) =>
            `<tr><td class="sas-ods-key">${escapeHtml(r[0])}</td><td class="${isNumericSasCell(r[1]) ? "num" : ""}">${escapeHtml(r[1])}</td></tr>`
          ).join("")}</tbody>`;
          return `<div class="sas-ods-block">${titleHtml}<div class="sas-ods-scroll"><table class="sas-ods-table sas-ods-kv">${thead}${tbody}</table></div></div>`;
        }
      }

      // 情况 2：经典 SAS 合并表头（如 Test | --Statistic-- | -----p Value-----，对应 5 列数据）
      if (splitRows[0].length === 3 && splitRows.slice(1).every((r) => r.length === 5) && /statistic/i.test(splitRows[0][1])) {
        const hdr = splitRows[0].map((h) => h.replace(/^-+|-+$/g, "").trim());
        const dataRows = splitRows.slice(1);
        const thead = `<thead><tr><th>${escapeHtml(hdr[0])}</th><th colspan="2" class="num">${escapeHtml(hdr[1])}</th><th colspan="2" class="num">${escapeHtml(hdr[2])}</th></tr></thead>`;
        const tbody = `<tbody>${dataRows.map((r) =>
          `<tr><td class="sas-ods-key">${escapeHtml(r[0])}</td><td class="sas-ods-sub">${escapeHtml(r[1])}</td><td class="num">${escapeHtml(r[2])}</td><td class="sas-ods-sub">${escapeHtml(r[3])}</td><td class="num">${escapeHtml(r[4])}</td></tr>`
        ).join("")}</tbody>`;
        return `<div class="sas-ods-block">${titleHtml}<div class="sas-ods-scroll"><table class="sas-ods-table">${thead}${tbody}</table></div></div>`;
      }

      // 情况 3：标准多列统计表（首行为列标题，后续行与列数匹配或如 ANOVA Corrected Total 末尾空列对齐）
      if (maxCols >= 3 && maxCols <= 10) {
        const hdr = splitRows[0];
        const hdrNumCount = hdr.filter(isNumericSasCell).length;
        const dataRows = splitRows.slice(1);
        const aligned = hdr.length >= 2 && hdrNumCount === 0 && dataRows.every((r) => r.length >= 2 && r.length <= hdr.length && (r.length === hdr.length || r.length >= hdr.length - 3));
        if (aligned) {
          const colIsNum = hdr.map((_, ci) => {
            if (ci === 0) return false;
            const vals = dataRows.map((r) => r[ci]).filter((v) => v !== undefined);
            return vals.length > 0 && vals.filter(isNumericSasCell).length >= Math.ceil(vals.length * 0.5);
          });
          const thead = `<thead><tr>${hdr.map((h, ci) => `<th class="${colIsNum[ci] ? "num" : ""}">${escapeHtml(h)}</th>`).join("")}</tr></thead>`;
          const tbody = `<tbody>${dataRows.map((r) => {
            const cells = [];
            for (let ci = 0; ci < hdr.length; ci++) {
              const val = r[ci] !== undefined ? r[ci] : "";
              const cls = ci === 0 ? "sas-ods-key" : (colIsNum[ci] || isNumericSasCell(val) ? "num" : "");
              cells.push(`<td class="${cls}">${escapeHtml(val)}</td>`);
            }
            return `<tr>${cells.join("")}</tr>`;
          }).join("")}</tbody>`;
          return `<div class="sas-ods-block">${titleHtml}<div class="sas-ods-scroll"><table class="sas-ods-table">${thead}${tbody}</table></div></div>`;
        }
      }
    }

    // 情况 3：复杂交叉表/并排双表/特殊多行表头 → 高仿真白底等宽 SAS ODS 卡片（绝不破坏列对齐）
    return `<div class="sas-ods-block">${titleHtml}<div class="sas-ods-scroll"><pre class="sas-ods-pre">${escapeHtml(bodyLines.join("\n"))}</pre></div></div>`;
  }

  function renderSimSasOutput(rawText) {
    const text = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!text) return "";

    // 检测 SAS Log 窗口输出
    if (/\bERROR\b|\bNOTE:|^\s*RULE:/m.test(text)) {
      const logLines = text.split("\n").map((line) => {
        let cls = "sas-log-line";
        if (/^\s*ERROR/i.test(line)) cls += " sas-log-err";
        else if (/^\s*WARNING/i.test(line)) cls += " sas-log-warn";
        else if (/^\s*(NOTE:|RULE:)/i.test(line)) cls += " sas-log-note";
        return `<div class="${cls}">${escapeHtml(line) || "&nbsp;"}</div>`;
      }).join("");
      return `<div class="sas-ods-block sas-log-block"><div class="sas-ods-caption">SAS Log Window · 日志输出</div><div class="sas-ods-scroll"><div class="sas-log-body">${logLines}</div></div></div>`;
    }

    // 按空行切分为若干子表块，并把纯标题块合并到紧邻的下一个数据块
    const rawBlocks = text.split(/\n\s*\n/).map((b) => b.split("\n").filter((l) => l.trim() !== "")).filter((b) => b.length > 0);
    const merged = [];
    let pendingTitles = [];
    for (const lines of rawBlocks) {
      const isPureTitle = lines.length <= 2 && lines.every((l) => {
        const parts = l.trim().split(/\s{2,}/);
        return parts.length === 1 && !l.includes("|") && !isNumericSasCell(l.trim());
      });
      if (isPureTitle) {
        pendingTitles = pendingTitles.concat(lines);
        continue;
      }
      // 从块顶部剥离居中标题行
      const titleLines = pendingTitles.slice();
      pendingTitles = [];
      let idx = 0;
      while (idx < lines.length - 1) {
        const cur = lines[idx].trim();
        const parts = cur.split(/\s{2,}/);
        const looksGroupTitle = /^Group\s*=|^Tests for |^The [A-Z]+ Procedure|^【.+】/.test(cur);
        const looksTitle = (parts.length === 1 || looksGroupTitle) && !cur.includes("|") && !/^[-=_+]+$/.test(cur) && !isNumericSasCell(cur);
        if (looksTitle && titleLines.length < 3) {
          titleLines.push(cur);
          idx++;
        } else {
          break;
        }
      }
      merged.push({ titleLines, bodyLines: lines.slice(idx) });
    }
    if (pendingTitles.length) {
      merged.push({ titleLines: [], bodyLines: pendingTitles });
    }

    return `<div class="sas-ods-wrap">${merged.map((b) => renderSasBlockTable(b.titleLines, b.bodyLines)).join("")}</div>`;
  }

  let sasImgMini = true; // 默认缩小预览（省空间），支持一键展开大图或折叠收起

  // 统一渲染教材真实 SAS 原图 + 折叠文字备选/补充输出（同时用于正常刷题页与闭卷模考评分页）
  function renderSasBlock(q, compact = false) {
    const imgs = Array.isArray(q.sasImages) ? q.sasImages.filter((im) => im && im.src) : [];
    if (imgs.length) {
      const figsHtml = imgs.map((im) => {
        const cap = im.caption || "教材 SAS 输出原图";
        return `
          <figure class="sas-img-figure">
            <div class="sas-img-wrap">
              <img class="sas-img" src="${escapeHtml(im.src)}" alt="${escapeHtml(cap)}" loading="lazy" data-sas-src="${escapeHtml(im.src)}" data-sas-cap="${escapeHtml(cap)}" />
              <span class="sas-img-zoom-badge">🔍 点图全屏</span>
            </div>
            <figcaption class="sas-img-caption">${escapeHtml(cap)}</figcaption>
          </figure>
        `;
      }).join("");
      const fallbackHtml = q.sasOutput
        ? `<details class="sas-text-fallback" ${q.sasOutputDefaultOpen ? "open" : ""}>
             <summary>${q.sasOutputDefaultOpen ? "📄 补充 SAS 输出表（含附加检验表 / 对照数据）" : "📄 展开文字版 SAS 输出（备选对照）"}</summary>
             <div class="sas-fallback-inner">${renderSimSasOutput(q.sasOutput)}</div>
           </details>`
        : "";
      const multiCls = imgs.length >= 2 ? "is-multi" : "";
      const miniCls = sasImgMini ? "is-mini" : "";
      return `
        <div class="sas-img-box ${compact ? "compact" : ""} ${miniCls}">
          <div class="sas-img-header">
            <span class="sas-img-title">📊 教材 SAS 原图（${imgs.length} 张）</span>
            <div class="sas-img-controls">
              <button type="button" class="sas-ctrl-btn sas-toggle-size-btn">${sasImgMini ? "🔍 展开大图" : "🗜️ 缩小"}</button>
              <button type="button" class="sas-ctrl-btn sas-toggle-fold-btn">▾ 收起</button>
            </div>
          </div>
          <div class="sas-img-body">
            <div class="sas-img-list ${multiCls}">${figsHtml}</div>
            ${fallbackHtml}
          </div>
        </div>
      `;
    }
    if (q.sasOutput) {
      return `
        <div class="sas-ods-shell ${compact ? "compact" : ""}">
          <div class="sas-ods-shell-header">
            <span>📊 The SAS System · Output 结果表</span>
            <span>请结合下方高仿真输出表作答</span>
          </div>
          ${renderSimSasOutput(q.sasOutput)}
        </div>
      `;
    }
    return "";
  }

  // 渲染闭卷模考交卷后的成绩报告与 6 道大题苏州大学采分点自评
  function renderExamReport() {
    const stage = $("question-stage");
    const sc = calcExamScores();
    const wrongChipsHtml = sc.wrongObj.length
      ? sc.wrongObj.map((w) => {
          const typeLbl = w.q.type === "mcq" ? "单选" : "判断";
          const uaStr = w.ua === undefined ? "未答" : (w.q.type === "judge" ? (w.ua ? "对" : "错") : w.ua);
          return `<button class="exam-wrong-chip" data-jump="${w.idx}">#${w.idx + 1} ${typeLbl}（你的答案：${escapeHtml(uaStr)}）</button>`;
        }).join("")
      : `<div style="color:var(--ok);font-weight:700;margin-top:6px;">🎉 太强了！${sc.mcqTotal} 道选择题全部答对！</div>`;

    let shortSeq = 0, calcSeq = 0;
    const bigHtml = sc.bigItems.map((item) => {
      const label = item.isShort ? `简答题 ${++shortSeq}` : `计算/SAS大题 ${++calcSeq}`;
      const checks = examState.rubricChecks[item.q.id] || {};
      const checksHtml = item.rubric.map((r, ri) => `
        <label class="rubric-check-row">
          <input type="checkbox" class="rubric-chk" data-qid="${escapeHtml(item.q.id)}" data-ri="${ri}" ${checks[ri] ? "checked" : ""} />
          <span><strong>[+${r.pts}分]</strong> ${escapeHtml(r.text)}</span>
        </label>
      `).join("");
      return `
        <div class="exam-rubric-item">
          <div class="exam-rubric-head">
            <span>${label}（第 ${item.idx + 1} 题 · ${escapeHtml(item.q._chapterTitle)}）</span>
            <span class="exam-rubric-score" id="rubric-score-${escapeHtml(item.q.id)}">${item.pts} / 10 分</span>
          </div>
          <details style="margin-bottom:8px;">
            <summary style="cursor:pointer;font-weight:700;color:var(--primary);font-size:0.93em;">展开题干 / SAS 表与你的作答草稿</summary>
            <div style="margin-top:8px;">
              ${renderRichText(item.q.stem)}
              ${renderSasBlock(item.q, true)}
              <div style="margin-top:8px;padding:9px 11px;border-radius:8px;background:var(--surface);border:1px dashed var(--border);">
                <div style="font-size:12px;color:var(--text-muted);font-weight:700;margin-bottom:4px;">✍️ 你在闭卷模考中写的内容：</div>
                <div style="white-space:pre-wrap;">${escapeHtml(item.ua || "（未在网页输入，若写在草稿纸上请直接对照下方采分点勾选）")}</div>
              </div>
            </div>
          </details>
          <div class="full-answer-box" style="margin-top:8px;">
            <span class="section-lbl">📝 考场规范解答（对照勾选下方采分点）</span>
            <div>${renderRichText((item.q.fullAnswer || "").trim())}</div>
          </div>
          <div class="rubric-checks">${checksHtml}</div>
        </div>
      `;
    }).join("");

    stage.innerHTML = `
      <section class="exam-report-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 style="font-size:19px;">📊 2026 最新真题结构 · 闭卷模考成绩报告</h2>
            <p class="subtitle">用时 ${formatClock(examState.elapsedSec)}（限时 120:00）｜20 道选择题已自动判分，请在下方勾选 2 道简答 + 6 道计算/SAS 大题采分点</p>
          </div>
          <div class="btn-row" style="margin-top:0;">
            <button id="btn-sync-exam-wrong" class="bad-btn">${examState.wrongSynced ? "✅ 已将本卷错题同步至错题本" : "❌ 一键将本卷错题加入错题本"}</button>
            <button id="btn-export-exam-report" class="ghost-btn">📥 导出成绩报告</button>
            <button id="btn-review-all-exam" class="primary-btn">🔍 逐题复盘</button>
          </div>
        </div>

        <div class="exam-score-hero">
          <div class="exam-score-box total">
            <div class="exam-score-val" id="report-total-pts">${sc.totalPts}</div>
            <div class="exam-score-lbl">总分（满分 100）</div>
          </div>
          <div class="exam-score-box">
            <div class="exam-score-val">${sc.mcqOk} / ${sc.mcqTotal}</div>
            <div class="exam-score-lbl">选择题（20×1'）</div>
          </div>
          <div class="exam-score-box">
            <div class="exam-score-val" id="report-short-pts">${sc.shortPts} / ${sc.shortTotalPts}</div>
            <div class="exam-score-lbl">简答题自评（2×10'）</div>
          </div>
          <div class="exam-score-box">
            <div class="exam-score-val" id="report-calc-pts">${sc.calcPts} / ${sc.calcTotalPts}</div>
            <div class="exam-score-lbl">计算/SAS大题（6×10'）</div>
          </div>
        </div>

        <div style="margin-bottom:18px;">
          <h3 style="font-size:15px;margin-bottom:6px;">❌ 选择题错题/未答速览（共 ${sc.wrongObj.length} 题，点击可直达复盘）</h3>
          <div class="exam-wrong-list">${wrongChipsHtml}</div>
        </div>

        <div>
          <h3 style="font-size:15px;margin-bottom:10px;">📝 2 道简答题（20 分）+ 6 道计算/SAS 读图大题（60 分）采分点自评</h3>
          ${bigHtml}
        </div>
      </section>
    `;

    document.querySelectorAll(".rubric-chk").forEach((chk) => {
      chk.addEventListener("change", () => {
        const qid = chk.dataset.qid;
        const ri = parseInt(chk.dataset.ri, 10);
        examState.rubricChecks[qid] = examState.rubricChecks[qid] || {};
        examState.rubricChecks[qid][ri] = chk.checked;
        examState.wrongSynced = false;
        const nextSc = calcExamScores();
        const found = nextSc.bigItems.find((b) => b.q.id === qid);
        if (found && $(`rubric-score-${qid}`)) $(`rubric-score-${qid}`).textContent = `${found.pts} / 10 分`;
        if ($("report-short-pts")) $("report-short-pts").textContent = `${nextSc.shortPts} / ${nextSc.shortTotalPts}`;
        if ($("report-calc-pts")) $("report-calc-pts").textContent = `${nextSc.calcPts} / ${nextSc.calcTotalPts}`;
        if ($("report-total-pts")) $("report-total-pts").textContent = String(nextSc.totalPts);
        renderExamBar();
      });
    });

    document.querySelectorAll(".exam-wrong-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentIdx = parseInt(btn.dataset.jump, 10);
        examState.showReport = false;
        renderExamBar();
        renderCurrentQuestion();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    $("btn-review-all-exam")?.addEventListener("click", () => {
      examState.showReport = false;
      currentIdx = 0;
      renderExamBar();
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    $("btn-sync-exam-wrong")?.addEventListener("click", () => {
      const now = Date.now();
      const latestSc = calcExamScores();
      let wrongCount = 0;
      (randomSeedList || []).forEach((q) => {
        const ua = examState.answers[q.id];
        if (q.type === "mcq") {
          const ok = ua === q.answer;
          if (!ok) wrongCount++;
          recordQuestionAnswer(q.id, ok, ua || "", now);
        } else if (q.type === "judge") {
          const ok = ua !== undefined && ua === !!q.answer;
          if (!ok) wrongCount++;
          recordQuestionAnswer(q.id, ok, ua, now);
        } else {
          const b = latestSc.bigItems.find((x) => x.q.id === q.id);
          const ok = b && b.pts >= 7;
          if (!ok) wrongCount++;
          recordQuestionAnswer(q.id, ok, ua || "", now);
        }
      });
      examState.wrongSynced = true;
      saveState(true);
      const btn = $("btn-sync-exam-wrong");
      if (btn) btn.textContent = `✅ 已同步（${wrongCount} 道错题已加入错题本）`;
    });

    $("btn-export-exam-report")?.addEventListener("click", () => {
      const latestSc = calcExamScores();
      const lines = [
        "=== 苏州大学医学统计学（2026最新结构）· 闭卷限时模考成绩报告 ===",
        `交卷时间：${new Date().toLocaleString()}`,
        `模考用时：${formatClock(examState.elapsedSec)} / 120:00`,
        `总分：${latestSc.totalPts} / 100 分`,
        `  - 选择题（20×1'）：${latestSc.mcqOk} / ${latestSc.mcqTotal} 分`,
        `  - 简答题（2×10'）：${latestSc.shortPts} / ${latestSc.shortTotalPts} 分`,
        `  - 计算/SAS大题（6×10'）：${latestSc.calcPts} / ${latestSc.calcTotalPts} 分`,
        "",
        "【选择题错题/未答清单】",
        ...(latestSc.wrongObj.length
          ? latestSc.wrongObj.map((w) => `- 第 ${w.idx + 1} 题（${w.q._chapterTitle}）：你的答案=${w.ua ?? "未答"}，标准答案=${w.q.type === "judge" ? (w.q.answer ? "正确" : "错误") : w.q.answer}`)
          : ["- 选择题全对！"]),
        "",
        "【简答与计算/SAS大题自评得分】",
        ...latestSc.bigItems.map((b, i) => `- ${b.isShort ? "简答题" : "计算/SAS大题"}（第 ${b.idx + 1} 题 · ${b.q._chapterTitle}）：${b.pts} / 10 分`)
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `医学统计学闭卷模考成绩报告_${new Date().toISOString().slice(0, 10)}.txt`;
      a.click();
    });
  }

  // 渲染当前题目
  function renderCurrentQuestion() {
    const stage = $("question-stage");
    const total = filteredList.length;
    if (isClosedExamRunning()) {
      const answeredInExam = filteredList.filter((q) => {
        const a = examState.answers[q.id];
        return a !== undefined && String(a).trim() !== "";
      }).length;
      $("progress-fill").style.width = total ? `${Math.round((answeredInExam / total) * 100)}%` : "0%";
      $("progress-text").textContent = `已答 ${answeredInExam} / ${total}`;
    } else {
      const answeredInView = filteredList.filter((q) => state.records[q.id]).length;
      $("progress-fill").style.width = total ? `${Math.round((answeredInView / total) * 100)}%` : "0%";
      $("progress-text").textContent = `已做 ${answeredInView} / ${total}`;
    }
    $("sheet-pos").textContent = total ? `${currentIdx + 1}/${total}` : "0/0";
    $("btn-prev").disabled = currentIdx <= 0 || (isClosedExamFinished() && examState.showReport);
    $("btn-next").disabled = currentIdx >= total - 1 || (isClosedExamFinished() && examState.showReport);

    if (isClosedExamFinished() && examState.showReport) {
      renderExamReport();
      return;
    }

    if (!total) {
      stage.innerHTML = `<div class="q-card empty-state"><h3>🎉 当前筛选条件下没有题目</h3><p style="margin-top:8px;">可以切换其他章节、清除搜索词或调整题型/状态筛选。</p></div>`;
      return;
    }

    const q = filteredList[currentIdx];
    const inClosedRunning = isClosedExamRunning();
    const inClosedReview = isClosedExamFinished();
    let rec = state.records[q.id];
    if (inClosedRunning) {
      rec = null;
    } else if (inClosedReview) {
      const ua = examState.answers[q.id];
      if (q.type === "mcq") rec = { status: ua === q.answer ? "correct" : "wrong", userAnswer: ua || "未答" };
      else if (q.type === "judge") rec = { status: ua !== undefined && ua === !!q.answer ? "correct" : "wrong", userAnswer: ua === undefined ? "未答" : ua };
      else rec = { status: "wrong", userAnswer: ua || "" };
    }
    const isFav = !!state.favorites[q.id];
    const modeName = inClosedRunning
      ? "⏱️ 闭卷限时模考"
      : (state.mode === "easy" ? "🟢 入门引导" : state.mode === "standard" ? "🟡 标准考场" : "🔴 挑战盲写");

    let bodyHtml = "";
    if (q.type === "mcq") {
      bodyHtml = renderMcqBody(q, rec, inClosedRunning);
    } else if (q.type === "judge") {
      bodyHtml = renderJudgeBody(q, rec, inClosedRunning);
    } else {
      bodyHtml = renderClozeBody(q, rec, inClosedRunning, inClosedReview);
    }

    const sasBoxHtml = renderSasBlock(q, false);

    const qHist = state.history?.[q.id];
    const histTagHtml = (!inClosedRunning && qHist && qHist.attempts > 0)
      ? `<span class="tag tag-history ${qHist.wrong > 0 ? "has-wrong" : "all-ok"}" title="重刷不会清空本题历史刷题次数与正确次数">📊 已刷 ${qHist.attempts} 次 · 对 ${qHist.correct} / 错 ${qHist.wrong}</span>`
      : "";

    stage.innerHTML = `
      <article class="q-card">
        <div class="q-head">
          <div class="q-tags">
            <span class="tag ${q._bank === "mock" ? "tag-bank-mock" : ""}">${q._bank === "mock" ? "🎯 模拟题" : "📘 教材原题"}</span>
            <span class="tag">${escapeHtml(q._chapterTitle)}</span>
            ${q.mustExamShort ? `<span class="tag tag-must-short">🔴 老师点名必考简答</span>` : ""}
            ${Array.isArray(q.sasImages) && q.sasImages.length ? `<span class="tag tag-orig-ex">📘 课本原例题 · SAS原图</span>` : ""}
            <span class="tag tag-cat">${escapeHtml(q.category || "练习题")} #${q._chapterIdx}</span>
            ${q.type === "cloze" ? `<span class="tag tag-mode">${modeName}</span>` : ""}
            ${histTagHtml}
          </div>
          <div class="q-head-actions">
            <button id="btn-fav-q" class="fav-btn ${isFav ? "active" : ""}">${isFav ? "★ 已收藏" : "☆ 收藏"}</button>
            ${rec ? `<button id="btn-redo-q" class="ghost-btn">重做本题</button>` : ""}
          </div>
        </div>
        <div class="q-stem">${renderRichText(q.stem)}</div>
        ${sasBoxHtml}
        ${bodyHtml}
      </article>
    `;

    bindQuestionEvents(q, rec);
    updateStickyStemContent(q);
  }

  // 将解析文本智能拆分成“一句话秒懂 / 手把手步骤 / 选项排雷 / 避坑提醒”清晰卡片，告别一大坨文字墙
  function highlightKeyTerms(htmlStr) {
    return htmlStr
      .replace(/(\*\*[^*]+\*\*)/g, (m) => `<strong class="ana-hl">${m.slice(2, -2)}</strong>`)
      .replace(/(【[^】]+】)/g, `<span class="ana-badge">$1</span>`);
  }

  const SYMBOL_GLOSSARY = [
    {
      re: /Shapiro-Wilk|\bW\s*=|Pr\s*<\s*W|W\s*检验/i,
      sym: "W（Shapiro-Wilk）",
      desc: "小样本（n < 50）正态性检验统计量，越接近 1 越像正态分布。"
    },
    {
      re: /Kolmogorov-Smirnov|\bD\s*=|Pr\s*>\s*D|K-S|D\s*检验/i,
      sym: "D（K-S 检验）",
      desc: "大样本（n ≥ 50）正态性检验统计量，越接近 0 越像正态分布。"
    },
    {
      re: /0\.10|正态性|方差齐性|Levene|Folded\s*F/i,
      sym: "P 与 α=0.10（前提检验）",
      desc: "P 是“满足正态/方差齐”时出现当前数据的概率。P > 0.10 → 不拒绝 H₀ → 满足正态/方差齐；P ≤ 0.10 → 不满足（改非参数或 t'）。"
    },
    {
      re: /0\.05|拒绝\s*H|不拒绝\s*H|统计学意义|Pr\s*>=?\s*\||Pr\s*>\s*(?:F|ChiSq|Chi-Square)/i,
      sym: "P 与 α=0.05（正式比较）",
      desc: "P 是“原本没差别（H₀ 成立）”时抽到当前结果的概率。P ≤ 0.05 → 拒绝 H₀ → 差异有统计学意义；P > 0.05 → 差异无统计学意义。"
    },
    {
      re: /Student's\s*t|\bt'?\s*=|Pooled|Satterthwaite/i,
      sym: "t / t' 与 DF（ν）",
      desc: "t = 均数差 ÷ 标准误（绝对值越大差距越明显）；DF/ν 是自由度。方差齐看 Pooled，不齐看 Satterthwaite（t'）。"
    },
    {
      re: /Signed\s*Rank|\bS\s*=\s*\d/i,
      sym: "S（Signed Rank）",
      desc: "配对差值不正态时的备选——Wilcoxon 符号秩统计量，配对正态看 Student's t，不正态看 S。"
    },
    {
      re: /Wilcoxon Two-Sample|Mann-Whitney|Two-Sided Pr\s*>\s*\|Z\|/i,
      sym: "T / Z（Wilcoxon）",
      desc: "两独立样本非参数秩和检验：T 为秩和，Z 为正态近似值，结论看双侧 P（Two-Sided Pr > |Z|）。"
    },
    {
      re: /Folded\s*F|Levene|\bF\s*=|F\s*Value|ANOVA|方差分析/i,
      sym: "F 值（方差之比）",
      desc: "前提检查（Folded F / Levene）：P > 0.10 说明方差齐；正式 ANOVA：F = 组间均方/组内均方，P ≤ 0.05 说明各组均数不全相等。"
    },
    {
      re: /χ²|Chi-Square|卡方|Fisher|理论频数/i,
      sym: "χ²（卡方）与 T",
      desc: "比较实际人数 A 与理论人数 T 的偏离程度，χ² 越大率越可能不同；N < 40 或 T < 1 直接看 Fisher 精确 P 值。"
    },
    {
      re: /McNemar|Kappa|κ\s*=/i,
      sym: "McNemar vs Kappa（κ）",
      desc: "配对四格表专用：McNemar 比两法检出率有无差异（看 b、c）；Kappa 评两法一致性（>0.75 极好，0.4–0.75 中等，<0.4 差）。"
    },
    {
      re: /Standardized|偏回归|b'|\bR²|R-Square|Adj R-Sq|VIF|条件指数/i,
      sym: "b / b' / R² / VIF",
      desc: "b 为原始斜率（有单位）；|b'| 去除单位可直接比贡献大小；R² 为模型解释变异比例；VIF < 10 且条件指数 < 30 无严重共线性。"
    },
    {
      re: /\bOR\b|Odds Ratio|Logistic|Hosmer/i,
      sym: "OR 与 95% CI",
      desc: "OR = exp(β)：>1 危险因素，<1 保护因素；95% CI 包含 1 则无统计学意义。H-L 拟合优度反着看：P > 0.05 才算拟合好。"
    },
    {
      re: /\bHR\b|Hazard Ratio|Log-Rank|Quartile|中位生存/i,
      sym: "HR / Log-Rank / 50%",
      desc: "HR = exp(β)：>1 加速终点事件，<1 保护（95% CI 包 1 无意义）；50% 行为中位生存时间；Log-Rank 比两条生存曲线差异。"
    },
    {
      re: /Ⅰ类错误|Ⅱ类错误|检验效能|1\s*[-−]\s*β/i,
      sym: "α / β / 1−β",
      desc: "α（Ⅰ类错误）= 没差说有差（冤枉好人）；β（Ⅱ类错误）= 有差没检出（放走坏人）；1−β = 检验效能（抓出真差异的能力）。"
    },
    {
      re: /标准误|s_x̄|参考值范围|置信区间|CV\s*=|变异系数/i,
      sym: "s vs s_x̄ / CV",
      desc: "s（标准差）看个体波动（算参考值范围）；s_x̄ = s/√n（标准误）看均数抽样误差（算置信区间）；CV = s/x̄ 用来跨单位比变异。"
    }
  ];

  function buildSymbolGlossaryHtml(q) {
    if (!q) return "";
    const corpus = [
      q.stem || "",
      q.formula || "",
      q.analysis || "",
      q.sasOutput || "",
      q.template || ""
    ].join("\n");
    const hits = [];
    for (const item of SYMBOL_GLOSSARY) {
      if (item.re.test(corpus)) {
        hits.push(item);
        if (hits.length >= 5) break;
      }
    }
    if (!hits.length) return "";
    const rows = hits
      .map((h) => `<li><strong class="sym-key">${escapeHtml(h.sym)}</strong>：${escapeHtml(h.desc)}</li>`)
      .join("");
    return `
      <div class="sym-glossary-box">
        <div class="sym-glossary-title">🔤 字母与大小关系速查（说人话）</div>
        <ul class="sym-glossary-list">${rows}</ul>
      </div>
    `;
  }

  function renderStructuredAnalysis(rawText, chapterId, q = null) {
    const text = String(rawText || "").trim();
    const parts = [];
    if (text) {
      // 如果本身包含换行或【...】标签，直接按行拆块；否则按中文句号/分号智能拆成核心结论 + 排雷/展开
      let chunks = text.split(/\n+/).map((s) => s.trim()).filter(Boolean);
      if (chunks.length === 1 && text.length > 75) {
        // 按句号拆分：第 1 句作为“🎯 一句话秒懂”，其余归入“🔍 拆解与排雷”
        const sents = text.split(/(?<=。)/).map((s) => s.trim()).filter(Boolean);
        if (sents.length >= 2) {
          const core = sents[0];
          const rest = sents.slice(1);
          const trapSents = rest.filter((s) => /易错|注意|坑|切忌|误选|不能|错误|排除|A项|B项|C项|D项|[A-D]\s*[项错对]/.test(s));
          const midSents = rest.filter((s) => !trapSents.includes(s));
          parts.push(`<div class="ana-item ana-item-core"><span class="ana-badge">🎯 一句话秒懂</span>${highlightKeyTerms(escapeHtml(core))}</div>`);
          if (midSents.length) {
            parts.push(`<div class="ana-item"><span class="ana-badge">🔍 原理拆解</span>${highlightKeyTerms(escapeHtml(midSents.join("")))}</div>`);
          }
          if (trapSents.length) {
            parts.push(`<div class="ana-item ana-item-trap"><span class="ana-badge">⚡ 选项排雷 / 避坑</span>${highlightKeyTerms(escapeHtml(trapSents.join("")))}</div>`);
          }
        } else {
          parts.push(`<div class="ana-item ana-item-core">${highlightKeyTerms(escapeHtml(text))}</div>`);
        }
      } else {
        chunks.forEach((ch, idx) => {
          let cls = "ana-item";
          if (idx === 0 || /【一句话|【核心|【结论|【秒懂/.test(ch)) cls += " ana-item-core";
          else if (/【避坑|【排雷|【易错|【注意|【口诀/.test(ch)) cls += " ana-item-trap";
          parts.push(`<div class="${cls}">${highlightKeyTerms(escapeHtml(ch))}</div>`);
        });
      }
    }

    // 附带本章“说人话”保姆级急救速通卡（点开即看）
    const guide = (window.CHAPTER_GUIDES || {})[chapterId];
    let guideHtml = "";
    if (guide) {
      const stepsHtml = (guide.steps || []).map((s) => `<li>${highlightKeyTerms(escapeHtml(s))}</li>`).join("");
      const symHtml = (guide.symbols && guide.symbols.length)
        ? `<div class="guide-symbols"><div class="guide-symbols-title">🔤 本章字母速查</div><ul>${guide.symbols.map((s) => `<li>${highlightKeyTerms(escapeHtml(s))}</li>`).join("")}</ul></div>`
        : "";
      const pitHtml = (guide.pitfalls || []).map((p) => `<div>⚠️ ${highlightKeyTerms(escapeHtml(p))}</div>`).join("");
      guideHtml = `
        <details class="guide-details">
          <summary class="guide-summary"><span>🆘 还是没看懂？点我展开本章「说人话」保姆级速通卡</span><span>点击展开 ▾</span></summary>
          <div class="guide-body">
            <div class="guide-oneliner">🗣️ 说人话：${escapeHtml(guide.oneliner)}</div>
            ${symHtml}
            <ul class="guide-steps">${stepsHtml}</ul>
            <div class="guide-mnemonic">⚡ ${escapeHtml(guide.mnemonic)}</div>
            ${pitHtml ? `<div class="guide-pitfalls">${pitHtml}</div>` : ""}
          </div>
        </details>
      `;
    }
    const symBoxHtml = buildSymbolGlossaryHtml(q);
    return `<div class="ana-blocks">${parts.join("")}</div>${symBoxHtml}${guideHtml}`;
  }

  function renderMcqBody(q, rec, inClosedRunning = false) {
    const opts = q.options || [];
    const examPick = examState.answers[q.id];
    const listHtml = opts.map((opt, idx) => {
      const letter = String.fromCharCode(65 + idx);
      let cls = "opt-btn";
      if (inClosedRunning) {
        if (examPick === letter) cls += " exam-selected";
      } else if (rec) {
        if (letter === q.answer) cls += " correct";
        else if (rec.userAnswer === letter && letter !== q.answer) cls += " wrong";
      }
      return `<button class="${cls}" data-letter="${letter}" ${rec && !inClosedRunning ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
    }).join("");

    let resultHtml = "";
    if (rec && !inClosedRunning) {
      const ok = rec.status === "correct";
      resultHtml = `
        <div class="result-panel">
          <div class="result-banner ${ok ? "ok" : "bad"}">${ok ? "✅ 回答正确！" : `❌ 回答错误，你的选择：${rec.userAnswer}，正确答案：${q.answer}`}</div>
          <div class="analysis-box">
            <span class="section-lbl">💡 解析（为什么这么选）</span>
            ${renderStructuredAnalysis(q.analysis, q._chapterId, q)}
          </div>
        </div>
      `;
    }
    return `<div class="options-list">${listHtml}</div>${resultHtml}`;
  }

  function renderJudgeBody(q, rec, inClosedRunning = false) {
    const items = [
      { val: "true", label: "✓ 正确（对）" },
      { val: "false", label: "✕ 错误（错）" }
    ];
    const correctStr = String(!!q.answer);
    const examPick = examState.answers[q.id];
    const listHtml = items.map((it) => {
      let cls = "opt-btn";
      if (inClosedRunning) {
        if (examPick !== undefined && String(!!examPick) === it.val) cls += " exam-selected";
      } else if (rec) {
        if (it.val === correctStr) cls += " correct";
        else if (String(rec.userAnswer) === it.val && it.val !== correctStr) cls += " wrong";
      }
      return `<button class="${cls}" data-judge="${it.val}" ${rec && !inClosedRunning ? "disabled" : ""}>${it.label}</button>`;
    }).join("");

    let resultHtml = "";
    if (rec && !inClosedRunning) {
      const ok = rec.status === "correct";
      resultHtml = `
        <div class="result-panel">
          <div class="result-banner ${ok ? "ok" : "bad"}">${ok ? "✅ 判断正确！" : `❌ 判断错误，正确答案：${q.answer ? "正确" : "错误"}`}</div>
          <div class="analysis-box">
            <span class="section-lbl">💡 解析（为什么这么判）</span>
            ${renderStructuredAnalysis(q.analysis, q._chapterId, q)}
          </div>
        </div>
      `;
    }
    return `<div class="options-list">${listHtml}</div>${resultHtml}`;
  }

  function renderClozeBody(q, rec, inClosedRunning = false, inClosedReview = false) {
    const blanks = q.blanks || [];
    const mode = state.mode;

    // 闭卷模考作答中：隐藏公式与答案，提供纯净作答区
    if (inClosedRunning) {
      const savedDraft = typeof examState.answers[q.id] === "string" ? examState.answers[q.id] : "";
      return `
        <textarea id="exam-big-input" class="challenge-area" placeholder="【闭卷模考 · 大题作答区（10分）】请像考场一样独立写出：1) 方法选择与正态/方差齐性前提检验(α=0.10)；2) H₀/H₁ 与 α=0.05；3) 统计量、自由度/临界值；4) P 值与专业结论。（也可在纸上作答，交卷后按苏州大学采分点自评）">${escapeHtml(savedDraft)}</textarea>
        <p class="subtitle" style="margin-top:6px;">💡 提示：闭卷模式下已自动隐藏公式与答案，作答内容实时保存，交卷后可对照规范解答勾选采分点评分。</p>
      `;
    }

    // 闭卷模考交卷后的逐题复盘：直接展示草稿 + 完整规范解答 + 解析
    if (inClosedReview) {
      const savedDraft = typeof examState.answers[q.id] === "string" ? examState.answers[q.id] : "";
      return `
        <div class="result-panel" style="margin-top:8px;">
          <div style="padding:9px 11px;border-radius:8px;background:var(--surface);border:1px dashed var(--border);margin-bottom:10px;">
            <div style="font-size:12px;color:var(--text-muted);font-weight:700;margin-bottom:4px;">✍️ 你在闭卷模考中的作答：</div>
            <div style="white-space:pre-wrap;">${escapeHtml(savedDraft || "（未在网页输入）")}</div>
          </div>
          <div class="full-answer-box">
            <span class="section-lbl">📝 完整考场规范解答</span>
            <div>${renderRichText((q.fullAnswer || "").trim())}</div>
          </div>
          <div class="analysis-box">
            <span class="section-lbl">💡 深度解析（为什么这么做）</span>
            ${renderStructuredAnalysis(q.analysis, q._chapterId, q)}
          </div>
        </div>
      `;
    }

    // 挑战盲写模式：隐藏公式与模板，自由作答后自评
    if (mode === "challenge") {
      const savedDraft = rec?.userAnswer && typeof rec.userAnswer === "string" ? rec.userAnswer : "";
      const revealed = !!rec;
      return `
        <textarea id="challenge-input" class="challenge-area" placeholder="【挑战盲写模式】不提供公式与提示，请先在草稿纸或此处写出你的公式、计算步骤与核心结论，再点击下方“查看规范答案并自评”...">${escapeHtml(savedDraft)}</textarea>
        <div class="action-row">
          <button id="btn-challenge-reveal" class="primary-btn">${revealed ? "已展开答案" : "查看规范答案并自评"}</button>
          <button id="btn-show-formula-hint" class="ghost-btn">偷看一眼公式</button>
        </div>
        <div id="challenge-formula-peek" class="formula-box" style="display:none; margin-top:10px;">
          <div class="formula-title">📐 公式与思路提示</div>
          <div class="box-text">${escapeHtml((q.formula || "无额外公式提示").trim())}</div>
        </div>
        <div id="challenge-result" class="result-panel" style="display:${revealed ? "block" : "none"};">
          ${rec ? `<div class="result-banner ${rec.status === "correct" ? "ok" : "bad"}">${rec.status === "correct" ? "✅ 自评：已掌握" : "📌 自评：已加入错题本复习"}</div>` : ""}
          <div class="full-answer-box">
            <span class="section-lbl">📝 考场规范解答</span>
            <div>${renderRichText((q.fullAnswer || "").trim())}</div>
          </div>
          <div class="analysis-box">
            <span class="section-lbl">💡 深度解析（为什么这么做）</span>
            ${renderStructuredAnalysis(q.analysis, q._chapterId, q)}
          </div>
          <div class="self-grade-row">
            <button id="btn-self-ok" class="ok-btn">✅ 我做对了 / 已掌握</button>
            <button id="btn-self-bad" class="bad-btn">❌ 没写全 / 加入错题本</button>
          </div>
        </div>
      `;
    }

    // 入门引导模式 vs 标准考场模式
    const formulaHtml = q.formula
      ? `<div class="formula-box"><div class="formula-title">📐 公式与方法框架</div><div class="box-text">${escapeHtml(q.formula.trim())}</div></div>`
      : "";

    // 入门模式：若空位 >= 4，偶数中间辅助空可预填（保留最关键的一半以上空位），并提供打乱后的词库点选
    const easyPrefillSet = new Set();
    if (mode === "easy" && blanks.length >= 4) {
      for (let i = 0; i < blanks.length - 1; i++) {
        if (i % 2 === 1) easyPrefillSet.add(i);
      }
    }

    let wordBankHtml = "";
    if (mode === "easy" && !rec) {
      const chips = blanks
        .map((b, i) => ({ idx: i, text: b.answer }))
        .filter((x) => !easyPrefillSet.has(x.idx))
        .sort((a, b) => a.text.localeCompare(b.text, "zh-CN"));
      if (chips.length) {
        wordBankHtml = `
          <div class="word-bank">
            <div class="word-bank-title">🟢 入门引导词库（点击下方答案即可依次填入光标所在空位）：</div>
            <div class="word-chips">
              ${chips.map((c) => `<button type="button" class="word-chip" data-val="${escapeHtml(c.text)}">${escapeHtml(c.text)}</button>`).join("")}
            </div>
          </div>
        `;
      }
    }

    const userVals = Array.isArray(rec?.userAnswer) ? rec.userAnswer : [];
    const tpl = escapeHtml((q.template || "").trim()).replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
      const idx = parseInt(numStr, 10);
      const b = blanks[idx];
      if (!b) return "____";
      if (easyPrefillSet.has(idx)) {
        return `<span class="blank-prefill" title="入门模式已预填">${escapeHtml(b.answer)}</span>`;
      }
      const val = userVals[idx] !== undefined ? userVals[idx] : "";
      if (rec) {
        const isOk = checkBlankAnswer(val, b);
        const fix = isOk ? "" : `<span class="blank-fix">✓ ${escapeHtml(b.answer)}</span>`;
        return `<input class="blank-input ${isOk ? "ok" : "bad"}" data-bidx="${idx}" value="${escapeHtml(val)}" disabled />${fix}`;
      }
      const ph = b.hint ? escapeHtml(b.hint) : `空${idx + 1}`;
      return `<input class="blank-input" data-bidx="${idx}" placeholder="${ph}" value="${escapeHtml(val)}" autocomplete="off" />`;
    });

    let resultHtml = "";
    if (rec) {
      const ok = rec.status === "correct";
      resultHtml = `
        <div class="result-panel">
          <div class="result-banner ${ok ? "ok" : "bad"}">${ok ? "✅ 全部填空正确！掌握扎实！" : "❌ 部分空位有误，请对照绿色标准答案与下方规范解答"}</div>
          <div class="full-answer-box">
            <span class="section-lbl">📝 完整考场规范解答</span>
            <div>${renderRichText((q.fullAnswer || "").trim())}</div>
          </div>
          <div class="analysis-box">
            <span class="section-lbl">💡 深度解析（为什么这么做）</span>
            ${renderStructuredAnalysis(q.analysis, q._chapterId, q)}
          </div>
        </div>
      `;
    }

    return `
      ${formulaHtml}
      ${wordBankHtml}
      <div class="cloze-box">${tpl}</div>
      ${!rec ? `<div class="action-row">
        <button id="btn-submit-cloze" class="primary-btn">提交并自动判分</button>
        <button id="btn-peek-answer" class="ghost-btn">直接看答案与解析</button>
      </div>` : ""}
      ${resultHtml}
    `;
  }

  function bindQuestionEvents(q, rec) {
    $("btn-fav-q")?.addEventListener("click", () => {
      if (state.favorites[q.id]) delete state.favorites[q.id];
      else state.favorites[q.id] = true;
      saveState(true);
      renderCurrentQuestion();
    });

    $("btn-redo-q")?.addEventListener("click", () => {
      clearQuestionRecord(q.id);
      saveState(true);
      renderCurrentQuestion();
    });

    // 闭卷模考作答中事件：只记录答案，不揭示对错，可自由修改
    if (isClosedExamRunning()) {
      if (q.type === "mcq") {
        document.querySelectorAll(".opt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            examState.answers[q.id] = btn.dataset.letter;
            renderExamBar();
            renderCurrentQuestion();
          });
        });
      } else if (q.type === "judge") {
        document.querySelectorAll(".opt-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            examState.answers[q.id] = btn.dataset.judge === "true";
            renderExamBar();
            renderCurrentQuestion();
          });
        });
      } else {
        $("exam-big-input")?.addEventListener("input", (e) => {
          examState.answers[q.id] = e.target.value;
          renderExamBar();
        });
      }
      return;
    }
    if (isClosedExamFinished()) return;

    // 单选事件
    if (q.type === "mcq" && !rec) {
      document.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const letter = btn.dataset.letter;
          const isOk = letter === q.answer;
          recordQuestionAnswer(q.id, isOk, letter);
          saveState(true);
          renderCurrentQuestion();
          recordQuickResult(isOk, true);
        });
      });
    }

    // 判断题事件
    if (q.type === "judge" && !rec) {
      document.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.judge === "true";
          const isOk = val === !!q.answer;
          recordQuestionAnswer(q.id, isOk, val);
          saveState(true);
          renderCurrentQuestion();
          recordQuickResult(isOk, true);
        });
      });
    }

    // 填空题事件
    if (q.type === "cloze") {
      if (state.mode === "challenge") {
        $("btn-show-formula-hint")?.addEventListener("click", () => {
          const el = $("challenge-formula-peek");
          el.style.display = el.style.display === "none" ? "block" : "none";
        });
        $("btn-challenge-reveal")?.addEventListener("click", () => {
          $("challenge-result").style.display = "block";
        });
        $("btn-self-ok")?.addEventListener("click", () => {
          recordQuestionAnswer(q.id, true, $("challenge-input")?.value || "");
          saveState(true);
          renderCurrentQuestion();
          recordQuickResult(true, false);
        });
        $("btn-self-bad")?.addEventListener("click", () => {
          recordQuestionAnswer(q.id, false, $("challenge-input")?.value || "");
          saveState(true);
          renderCurrentQuestion();
          recordQuickResult(false, false);
        });
      } else if (!rec) {
        const inputs = Array.from(document.querySelectorAll(".blank-input"));
        activeBlankIndex = 0;
        inputs.forEach((inp, idx) => {
          inp.addEventListener("focus", () => { activeBlankIndex = idx; });
          inp.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (idx < inputs.length - 1) inputs[idx + 1].focus();
              else $("btn-submit-cloze")?.click();
            }
          });
        });

        // 入门引导词库点击填入
        document.querySelectorAll(".word-chip").forEach((chip) => {
          chip.addEventListener("click", () => {
            if (!inputs.length) return;
            const target = inputs[activeBlankIndex] || inputs.find((i) => !i.value.trim()) || inputs[0];
            target.value = chip.dataset.val;
            chip.classList.add("used");
            const nextEmpty = inputs.findIndex((i) => !i.value.trim());
            if (nextEmpty >= 0) {
              activeBlankIndex = nextEmpty;
              inputs[nextEmpty].focus();
            }
          });
        });

        $("btn-submit-cloze")?.addEventListener("click", () => {
          const blanks = q.blanks || [];
          const vals = blanks.map((b, i) => {
            const inp = document.querySelector(`.blank-input[data-bidx="${i}"]`);
            return inp ? inp.value.trim() : b.answer; // 预填空视为正确
          });
          let allOk = true;
          blanks.forEach((b, i) => {
            const inp = document.querySelector(`.blank-input[data-bidx="${i}"]`);
            if (inp && !checkBlankAnswer(vals[i], b)) allOk = false;
          });
          recordQuestionAnswer(q.id, allOk, vals);
          saveState(true);
          renderCurrentQuestion();
          recordQuickResult(allOk, false);
        });

        $("btn-peek-answer")?.addEventListener("click", () => {
          const blanks = q.blanks || [];
          recordQuestionAnswer(q.id, false, blanks.map(() => ""));
          saveState(true);
          renderCurrentQuestion();
        });
      }
    }
  }

  // ==================== 跨设备云端同步引擎 ====================
  function setSyncUI(status, text) {
    const dot = $("sync-dot");
    dot.className = "sync-dot" + (status ? " " + status : "");
    $("sync-label").textContent = text || "云同步";
  }

  function showSyncMsg(msg, isError = false) {
    const el = $("sync-status-msg");
    if (!el) return;
    el.style.color = isError ? "var(--bad)" : "var(--ok)";
    el.textContent = msg;
  }

  function updateSyncIndicator() {
    if (syncCfg.provider === "gist" && syncCfg.gistToken) {
      setSyncUI("online", "Gist已连");
    } else if (syncCfg.provider === "worker" && syncCfg.workerUrl && syncCfg.workerRoom) {
      setSyncUI("online", "云端已连");
    } else {
      setSyncUI("", "云同步");
    }
  }

  function scheduleAutoSync() {
    if (!syncCfg.autoSync) return;
    if (syncCfg.provider !== "gist" && syncCfg.provider !== "worker") return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      if (syncCfg.provider === "gist") syncWithGist("both", true);
      else if (syncCfg.provider === "worker") syncWithWorker("both", true);
    }, 1200);
  }

  async function syncWithGist(direction = "both", silent = false) {
    const token = syncCfg.gistToken;
    if (!token) {
      if (!silent) showSyncMsg("请先填入 GitHub Personal Access Token", true);
      return;
    }
    setSyncUI("syncing", "同步中...");
    const headers = {
      Authorization: `token ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    };
    const FILE_NAME = "medstats_quiz_sync.json";

    try {
      let gistId = syncCfg.gistId;
      // 若未填 Gist ID，先查找已有同步 Gist
      if (!gistId) {
        const listRes = await fetch("https://api.github.com/gists?per_page=30", { headers });
        if (!listRes.ok) throw new Error(`GitHub 认证失败 (${listRes.status})`);
        const gists = await listRes.json();
        const found = gists.find((g) => g.files && g.files[FILE_NAME]);
        if (found) {
          gistId = found.id;
          syncCfg.gistId = gistId;
          saveSyncCfg();
          $("gist-id").value = gistId;
        }
      }

      if (gistId && (direction === "pull" || direction === "both")) {
        const getRes = await fetch(`https://api.github.com/gists/${gistId}`, { headers });
        if (!getRes.ok) throw new Error(`拉取 Gist 失败 (${getRes.status})`);
        const gist = await getRes.json();
        const content = gist.files?.[FILE_NAME]?.content;
        if (content) {
          mergeRemoteState(JSON.parse(content), silent);
        }
      }

      if (direction === "push" || direction === "both") {
        const payload = JSON.stringify(state, null, 2);
        if (!gistId) {
          const createRes = await fetch("https://api.github.com/gists", {
            method: "POST",
            headers,
            body: JSON.stringify({
              description: "实用医学统计学刷题库-跨设备云同步数据",
              public: false,
              files: { [FILE_NAME]: { content: payload } }
            })
          });
          if (!createRes.ok) throw new Error(`创建 Gist 失败 (${createRes.status})`);
          const created = await createRes.json();
          syncCfg.gistId = created.id;
          saveSyncCfg();
          $("gist-id").value = created.id;
        } else {
          const patchRes = await fetch(`https://api.github.com/gists/${gistId}`, {
            method: "PATCH",
            headers,
            body: JSON.stringify({ files: { [FILE_NAME]: { content: payload } } })
          });
          if (!patchRes.ok) throw new Error(`更新 Gist 失败 (${patchRes.status})`);
        }
      }

      setSyncUI("online", "已同步");
      if (!silent) showSyncMsg(`✅ GitHub Gist 同步成功！(${new Date().toLocaleTimeString()})`);
    } catch (err) {
      setSyncUI("error", "同步失败");
      if (!silent) showSyncMsg(`❌ ${err.message}`, true);
    }
  }

  async function syncWithWorker(direction = "both", silent = false) {
    const baseUrl = (syncCfg.workerUrl || "").replace(/\/+$/, "");
    const room = (syncCfg.workerRoom || "").trim();
    if (!baseUrl || !room) {
      if (!silent) showSyncMsg("请填写同步接口 URL 和房间口令", true);
      return;
    }
    setSyncUI("syncing", "同步中...");
    const endpoint = `${baseUrl}/sync/${encodeURIComponent(room)}`;
    try {
      if (direction === "pull" || direction === "both") {
        const r = await fetch(endpoint);
        if (r.ok) {
          const data = await r.json();
          if (data && data.records) mergeRemoteState(data, silent);
        }
      }
      if (direction === "push" || direction === "both") {
        const w = await fetch(endpoint, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state)
        });
        if (!w.ok) throw new Error(`云端写入失败 (${w.status})`);
      }
      setSyncUI("online", "已同步");
      if (!silent) showSyncMsg(`✅ 自定义云同步成功！(${new Date().toLocaleTimeString()})`);
    } catch (err) {
      setSyncUI("error", "同步失败");
      if (!silent) showSyncMsg(`❌ ${err.message}`, true);
    }
  }

  // 极速同步口令（UTF-8 Base64）
  function encodeSyncCode(obj) {
    const compact = { r: {}, f: Object.keys(obj.favorites || {}).filter((k) => obj.favorites[k]), m: obj.mode, t: obj.updatedAt };
    for (const [k, v] of Object.entries(obj.records || {})) {
      compact.r[k] = [v.status === "correct" ? 1 : 0, v.updatedAt || 0];
    }
    const json = JSON.stringify(compact);
    return "MEDSTAT1:" + btoa(unescape(encodeURIComponent(json)));
  }

  function decodeSyncCode(code) {
    const clean = String(code || "").trim();
    if (!clean.startsWith("MEDSTAT1:")) throw new Error("无效的同步口令格式");
    const json = decodeURIComponent(escape(atob(clean.slice(9))));
    const c = JSON.parse(json);
    const records = {};
    for (const [k, arr] of Object.entries(c.r || {})) {
      records[k] = { status: arr[0] === 1 ? "correct" : "wrong", userAnswer: "", updatedAt: arr[1] || Date.now() };
    }
    const favorites = {};
    (c.f || []).forEach((k) => { favorites[k] = true; });
    return { records, favorites, mode: c.m || "standard", updatedAt: c.t || Date.now() };
  }

  // ==================== 全局事件绑定 ====================
  function applyDifficultyUI() {
    document.querySelectorAll(".diff-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === state.mode);
    });
  }

  const FONT_LEVELS = [
    { px: 14, label: "较小" },
    { px: 15.5, label: "标准" },
    { px: 17, label: "中大" },
    { px: 18.5, label: "大号" },
    { px: 20.5, label: "特大" }
  ];

  function applyFontUI() {
    const idx = Math.max(0, Math.min(FONT_LEVELS.length - 1, state.fontIdx ?? 1));
    state.fontIdx = idx;
    const lv = FONT_LEVELS[idx];
    document.documentElement.style.setProperty("--q-font", lv.px + "px");
    if ($("font-size-lbl")) $("font-size-lbl").textContent = lv.label;
    if ($("btn-font-dec")) $("btn-font-dec").disabled = idx <= 0;
    if ($("btn-font-inc")) $("btn-font-inc").disabled = idx >= FONT_LEVELS.length - 1;
  }

  function applyThemeUI() {
    document.body.classList.toggle("dark", state.theme === "dark");
    $("btn-theme").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function closeMobileSidebar() {
    $("sidebar").classList.remove("open");
    $("sidebar-backdrop").classList.remove("open");
  }

  document.querySelectorAll(".diff-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode;
      applyDifficultyUI();
      saveState(false);
      renderCurrentQuestion();
    });
  });

  $("btn-font-dec")?.addEventListener("click", () => {
    if ((state.fontIdx ?? 1) > 0) {
      state.fontIdx--;
      applyFontUI();
      saveState(false);
    }
  });
  $("btn-font-inc")?.addEventListener("click", () => {
    if ((state.fontIdx ?? 1) < FONT_LEVELS.length - 1) {
      state.fontIdx++;
      applyFontUI();
      saveState(false);
    }
  });

  $("btn-theme").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyThemeUI();
    saveState(false);
  });

  $("btn-menu").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
    $("sidebar-backdrop").classList.toggle("open");
  });
  $("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  document.querySelectorAll(".bank-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (currentBank === tab.dataset.bank) return;
      currentBank = tab.dataset.bank;
      currentView = "all";
      typeFilter = "all";
      randomSeedList = [];
      quickQueue = [];
      document.querySelectorAll("#type-filters .filter-chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.type === "all");
      });
      updateStats();
      renderSidebar();
      rebuildFilteredList(true);
    });
  });

  document.querySelectorAll(".nav-special").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentView = btn.dataset.view;
      if (currentView === "random") randomSeedList = [];
      if (currentView === "quick") {
        quickQueue = buildQuickQueue(getActiveBank().questions);
        quickSession = { streak: 0, ok: 0, bad: 0, autoNext: quickSession.autoNext };
      }
      closeMobileSidebar();
      renderSidebar();
      rebuildFilteredList(true);
    });
  });

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      typeFilter = chip.dataset.type;
      rebuildFilteredList(true);
    });
  });

  $("status-filter").addEventListener("change", (e) => {
    statusFilter = e.target.value;
    rebuildFilteredList(true);
  });

  $("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    rebuildFilteredList(true);
  });

  $("btn-toggle-notes")?.addEventListener("click", () => {
    notesOpen = !notesOpen;
    renderNotesPanel();
  });

  $("btn-shuffle").addEventListener("click", () => {
    const active = getActiveBank();
    if (currentView === "random") {
      randomSeedList = currentBank === "mock"
        ? buildMockExamPaper(active.questions)
        : active.questions.slice().sort(() => Math.random() - 0.5).slice(0, 20);
      rebuildFilteredList(true);
    } else {
      filteredList.sort(() => Math.random() - 0.5);
      currentIdx = 0;
      renderCurrentQuestion();
    }
  });

  function rebrushCurrentSheet(onlyWrong = false) {
    if (!filteredList.length) return;
    const inClosed = isClosedExamRunning() || isClosedExamFinished();
    if (inClosed) {
      if (!confirm(`确定清空当前模拟卷（共 ${filteredList.length} 题）的作答记录并从第 1 题重新闭卷作答吗？（保留当前同一套试卷）`)) return;
      resetClosedExam(true);
      currentIdx = 0;
      $("sheet-modal")?.classList.add("hidden");
      renderExamBar();
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (onlyWrong) {
      const wrongIndices = [];
      filteredList.forEach((q, idx) => {
        if (state.records[q.id]?.status === "wrong") wrongIndices.push(idx);
      });
      if (!wrongIndices.length) {
        alert("当前答题卡暂无错题！");
        return;
      }
      if (!confirm(`确定开启新一轮重刷当前答题卡的 ${wrongIndices.length} 道错题吗？\n（仅重置本轮作答以便重做，历史刷题次数与正确次数永久保留！）`)) return;
      const delNow = Date.now();
      wrongIndices.forEach((idx) => { clearQuestionRecord(filteredList[idx].id, delNow); });
      currentIdx = wrongIndices[0];
      $("sheet-modal")?.classList.add("hidden");
      saveState(true);
      renderCurrentQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const msg = currentView === "wrong"
      ? `确定一键重刷当前错题答题卡（共 ${filteredList.length} 题）吗？\n当前错题列表会保留供逐题重刷，且历史刷题次数与正确次数永久保留！`
      : `确定开启新一轮重刷当前答题卡（共 ${filteredList.length} 题）吗？\n（仅重置本轮作答以便重新作答，历史刷题次数与正确次数永久保留！）`;
    if (!confirm(msg)) return;
    const delNow = Date.now();
    filteredList.forEach((q) => { clearQuestionRecord(q.id, delNow); });
    currentIdx = 0;
    $("sheet-modal")?.classList.add("hidden");
    saveState(true);
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $("btn-reset-view").addEventListener("click", () => rebrushCurrentSheet(false));
  $("btn-sheet-rebrush-all")?.addEventListener("click", () => rebrushCurrentSheet(false));
  $("btn-sheet-rebrush-wrong")?.addEventListener("click", () => rebrushCurrentSheet(true));

  $("btn-prev").addEventListener("click", () => {
    clearTimeout(quickAutoTimer);
    $("btn-next").textContent = "下一题 →";
    if (currentIdx > 0) { currentIdx--; renderCurrentQuestion(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  $("btn-next").addEventListener("click", () => {
    clearTimeout(quickAutoTimer);
    $("btn-next").textContent = "下一题 →";
    if (currentIdx < filteredList.length - 1) { currentIdx++; renderCurrentQuestion(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  $("chk-global-autonext")?.addEventListener("change", (e) => {
    state.autoNext = e.target.checked;
    saveState(false);
  });

  // 答题卡弹窗
  $("btn-sheet").addEventListener("click", () => {
    const grid = $("sheet-grid");
    const inClosedRun = isClosedExamRunning();
    const inClosedDone = isClosedExamFinished();
    let okCnt = 0, badCnt = 0, ansCnt = 0;
    grid.innerHTML = filteredList.map((q, i) => {
      let cls = "sheet-cell";
      if (inClosedRun) {
        const a = examState.answers[q.id];
        if (a !== undefined && String(a).trim() !== "") { cls += " answered"; ansCnt++; }
      } else if (inClosedDone) {
        const ua = examState.answers[q.id];
        if (q.type === "mcq") {
          if (ua === q.answer) { cls += " ok"; okCnt++; } else { cls += " bad"; badCnt++; }
        } else if (q.type === "judge") {
          if (ua !== undefined && ua === !!q.answer) { cls += " ok"; okCnt++; } else { cls += " bad"; badCnt++; }
        } else if (ua && String(ua).trim()) { cls += " answered"; ansCnt++; }
      } else {
        const r = state.records[q.id];
        if (r?.status === "correct") { cls += " ok"; okCnt++; }
        else if (r?.status === "wrong") { cls += " bad"; badCnt++; }
      }
      if (i === currentIdx) cls += " cur";
      return `<button class="${cls}" data-i="${i}">${i + 1}</button>`;
    }).join("");

    const sumEl = $("sheet-summary");
    if (sumEl) {
      if (inClosedRun) {
        sumEl.innerHTML = `共 <strong>${filteredList.length}</strong> 题 · 已答 <strong>${ansCnt}</strong> / 未答 <strong>${filteredList.length - ansCnt}</strong>`;
      } else {
        const todoCnt = Math.max(0, filteredList.length - okCnt - badCnt - ansCnt);
        sumEl.innerHTML = `共 <strong>${filteredList.length}</strong> 题 · 正确 <strong>${okCnt}</strong> · 错误 <strong style="color:var(--bad)">${badCnt}</strong> · 未做 <strong>${todoCnt}</strong>`;
      }
    }
    const wrongBtn = $("btn-sheet-rebrush-wrong");
    if (wrongBtn) {
      const showWrongBtn = !inClosedRun && !inClosedDone && badCnt > 0 && badCnt < filteredList.length;
      wrongBtn.style.display = showWrongBtn ? "" : "none";
      wrongBtn.textContent = `❌ 仅重刷本卡错题 (${badCnt})`;
    }

    grid.querySelectorAll(".sheet-cell").forEach((c) => {
      c.addEventListener("click", () => {
        currentIdx = parseInt(c.dataset.i, 10);
        if (isClosedExamFinished() && examState.showReport) {
          examState.showReport = false;
          renderExamBar();
        }
        $("sheet-modal").classList.add("hidden");
        renderCurrentQuestion();
      });
    });
    $("sheet-modal").classList.remove("hidden");
  });

  // 云同步弹窗
  $("btn-sync").addEventListener("click", () => {
    $("gist-token").value = syncCfg.gistToken || "";
    $("gist-id").value = syncCfg.gistId || "";
    $("gist-autosync").checked = syncCfg.autoSync !== false;
    $("worker-url").value = syncCfg.workerUrl || "";
    $("worker-room").value = syncCfg.workerRoom || "";
    $("worker-autosync").checked = syncCfg.autoSync !== false;
    $("sync-status-msg").textContent = "";
    $("sync-modal").classList.remove("hidden");
  });

  document.querySelectorAll(".close-modal").forEach((btn) => {
    btn.addEventListener("click", () => $(btn.dataset.target).classList.add("hidden"));
  });

  document.querySelectorAll(".sync-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".sync-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      ["gist", "worker", "code"].forEach((k) => {
        $(`sync-pane-${k}`).classList.toggle("hidden", tab.dataset.tab !== k);
      });
    });
  });

  $("btn-gist-save").addEventListener("click", () => {
    syncCfg.provider = "gist";
    syncCfg.gistToken = $("gist-token").value.trim();
    syncCfg.gistId = $("gist-id").value.trim();
    syncCfg.autoSync = $("gist-autosync").checked;
    saveSyncCfg();
    syncWithGist("both", false);
  });
  $("btn-gist-copy-link")?.addEventListener("click", async () => {
    const token = $("gist-token").value.trim() || syncCfg.gistToken || "";
    const gistId = $("gist-id").value.trim() || syncCfg.gistId || "";
    if (!token) {
      showSyncMsg("请先填入 GitHub Token 并点击「连接并开启自动同步」", true);
      return;
    }
    if (location.protocol === "file:") {
      showSyncMsg("⚠️ 你当前是本地双击打开（file://），请先上传到 GitHub Pages 或 Cloudflare Pages，打开 https:// 网址后再点此按钮复制给手机！", true);
      return;
    }
    const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ t: token, g: gistId }))));
    const url = `${location.origin}${location.pathname}#msync=${payload}`;
    try {
      await navigator.clipboard.writeText(url);
      showSyncMsg("✅ 手机一键同步链接已复制！发给微信“文件传输助手”，手机点开即可自动绑定同步（勿转发他人）。");
    } catch (_) {
      prompt("请复制下方链接发给手机：", url);
    }
  });
  $("btn-gist-pull").addEventListener("click", () => {
    syncCfg.gistToken = $("gist-token").value.trim();
    syncCfg.gistId = $("gist-id").value.trim();
    saveSyncCfg();
    syncWithGist("pull", false);
  });
  $("btn-gist-push").addEventListener("click", () => {
    syncCfg.gistToken = $("gist-token").value.trim();
    syncCfg.gistId = $("gist-id").value.trim();
    saveSyncCfg();
    syncWithGist("push", false);
  });

  $("btn-worker-save").addEventListener("click", () => {
    syncCfg.provider = "worker";
    syncCfg.workerUrl = $("worker-url").value.trim();
    syncCfg.workerRoom = $("worker-room").value.trim();
    syncCfg.autoSync = $("worker-autosync").checked;
    saveSyncCfg();
    syncWithWorker("both", false);
  });
  $("btn-worker-pull").addEventListener("click", () => {
    syncCfg.workerUrl = $("worker-url").value.trim();
    syncCfg.workerRoom = $("worker-room").value.trim();
    saveSyncCfg();
    syncWithWorker("pull", false);
  });

  $("btn-code-gen").addEventListener("click", async () => {
    const code = encodeSyncCode(state);
    $("sync-code-box").value = code;
    try {
      await navigator.clipboard.writeText(code);
      showSyncMsg("✅ 同步口令已生成并复制到剪贴板！发到手机/其他电脑粘贴即可同步。");
    } catch (_) {
      showSyncMsg("✅ 同步口令已生成，请全选复制上方内容。");
    }
  });

  $("btn-code-apply").addEventListener("click", () => {
    try {
      const decoded = decodeSyncCode($("sync-code-box").value);
      mergeRemoteState(decoded);
      showSyncMsg("✅ 同步口令已合并，刷题进度与错题本已更新！");
    } catch (err) {
      showSyncMsg(`❌ ${err.message}`, true);
    }
  });

  $("btn-export-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `medstats_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showSyncMsg("✅ 已下载 JSON 进度备份文件。");
  });

  // ==================== SAS 原图全屏放大预览 Lightbox ====================
  let lbZoom = 100;
  function updateLightboxZoom() {
    const img = $("sas-lightbox-img");
    const pct = $("sas-lb-zoom-pct");
    if (!img) return;
    if (lbZoom <= 100) {
      img.style.width = "";
      img.style.maxWidth = "96vw";
      img.style.maxHeight = "calc(100vh - 110px)";
      img.classList.remove("zoomed");
    } else {
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";
      img.style.width = `${lbZoom}%`;
      img.classList.add("zoomed");
    }
    if (pct) pct.textContent = `${lbZoom}%`;
  }
  function openSasLightbox(src, caption) {
    const lb = $("sas-lightbox");
    const img = $("sas-lightbox-img");
    const cap = $("sas-lightbox-caption");
    if (!lb || !img) return;
    lbZoom = 100;
    img.src = src;
    img.alt = caption || "教材 SAS 输出原图";
    if (cap) cap.textContent = caption || "教材 SAS 输出原图";
    updateLightboxZoom();
    lb.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeSasLightbox() {
    const lb = $("sas-lightbox");
    if (!lb || lb.classList.contains("hidden")) return;
    lb.classList.add("hidden");
    document.body.style.overflow = "";
  }
  function isSasLightboxOpen() {
    const lb = $("sas-lightbox");
    return !!(lb && !lb.classList.contains("hidden"));
  }

  document.addEventListener("click", (e) => {
    const imgEl = e.target.closest?.(".sas-img");
    if (imgEl && imgEl.dataset.sasSrc) {
      openSasLightbox(imgEl.dataset.sasSrc, imgEl.dataset.sasCap || imgEl.alt || "");
      return;
    }
    const sizeBtn = e.target.closest?.(".sas-toggle-size-btn");
    if (sizeBtn) {
      const box = sizeBtn.closest(".sas-img-box");
      if (!box) return;
      box.classList.remove("is-folded");
      const foldBtn = box.querySelector(".sas-toggle-fold-btn");
      if (foldBtn) foldBtn.textContent = "▾ 收起";
      const nowMini = box.classList.toggle("is-mini");
      sasImgMini = nowMini;
      sizeBtn.textContent = nowMini ? "🔍 展开大图" : "🗜️ 缩小";
      return;
    }
    const foldBtn = e.target.closest?.(".sas-toggle-fold-btn");
    if (foldBtn) {
      const box = foldBtn.closest(".sas-img-box");
      if (!box) return;
      const nowFolded = box.classList.toggle("is-folded");
      foldBtn.textContent = nowFolded ? "▸ 展开" : "▾ 收起";
    }
  });
  $("sas-lb-close")?.addEventListener("click", closeSasLightbox);
  $("sas-lb-zoom-in")?.addEventListener("click", (e) => {
    e.stopPropagation();
    lbZoom = Math.min(260, lbZoom + 30);
    updateLightboxZoom();
  });
  $("sas-lb-zoom-out")?.addEventListener("click", (e) => {
    e.stopPropagation();
    lbZoom = Math.max(100, lbZoom - 30);
    updateLightboxZoom();
  });
  $("sas-lightbox-img")?.addEventListener("click", (e) => {
    e.stopPropagation();
    lbZoom = lbZoom > 100 ? 100 : 165;
    updateLightboxZoom();
  });
  $("sas-lightbox-stage")?.addEventListener("click", (e) => {
    if (e.target === $("sas-lightbox-stage")) closeSasLightbox();
  });

  // 键盘快捷键（不在输入框时）
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isSasLightboxOpen()) {
      e.preventDefault();
      closeSasLightbox();
      return;
    }
    if (isSasLightboxOpen()) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "ArrowLeft") $("btn-prev").click();
    else if (e.key === "ArrowRight") $("btn-next").click();
    else if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      const btns = document.querySelectorAll(".opt-btn:not(:disabled)");
      if (btns[idx]) btns[idx].click();
    }
  });

  // ==================== 悬浮题干预览窗口（看选项/答案时自动出现，可展开/收起） ====================
  let stickyStemDismissed = false;
  let stickyStemExpanded = false;
  let stickyStemCurQ = null;
  let stickyStemRaf = 0;

  function setStickyStemExpanded(expanded) {
    stickyStemExpanded = !!expanded;
    const full = $("sticky-stem-full");
    const btn = $("btn-sticky-toggle");
    if (full) full.classList.toggle("hidden", !stickyStemExpanded);
    if (btn) btn.textContent = stickyStemExpanded ? "▴ 收起" : "▾ 展开";
  }

  function updateStickyStemContent(q) {
    stickyStemCurQ = q || null;
    stickyStemDismissed = false;
    setStickyStemExpanded(false);
    const dock = $("sticky-stem-dock");
    if (!dock) return;
    if (!q || !q.stem) {
      dock.classList.add("hidden");
      return;
    }
    const plain = String(q.stem || "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\s+/g, " ").trim();
    const preview = $("sticky-stem-preview");
    const body = $("sticky-stem-body");
    const sasBtn = $("btn-sticky-sas");
    const thumbs = $("sticky-stem-thumbs");
    if (preview) preview.textContent = plain;
    if (body) body.innerHTML = renderRichText(q.stem);

    const imgs = Array.isArray(q.sasImages) ? q.sasImages.filter((im) => im && im.src) : [];
    if (sasBtn) {
      sasBtn.classList.toggle("hidden", imgs.length === 0);
      sasBtn.textContent = imgs.length > 1 ? `📊 原图(${imgs.length})` : "📊 原图";
    }
    if (thumbs) {
      if (imgs.length) {
        thumbs.classList.remove("hidden");
        thumbs.innerHTML = imgs.map((im, idx) => {
          const cap = im.caption || `教材 SAS 原图 ${idx + 1}`;
          return `<button type="button" class="sticky-thumb-chip" data-sas-src="${escapeHtml(im.src)}" data-sas-cap="${escapeHtml(cap)}">🔍 ${escapeHtml(cap)}</button>`;
        }).join("");
      } else {
        thumbs.classList.add("hidden");
        thumbs.innerHTML = "";
      }
    }
    syncStickyStemDock();
  }

  function syncStickyStemDock() {
    const dock = $("sticky-stem-dock");
    if (!dock) return;
    if (!stickyStemCurQ || stickyStemDismissed || isSasLightboxOpen() || (isClosedExamFinished() && examState.showReport)) {
      dock.classList.add("hidden");
      return;
    }
    const stemEl = document.querySelector("#question-stage .q-stem");
    if (!stemEl) {
      dock.classList.add("hidden");
      return;
    }
    const topbarH = document.querySelector(".topbar")?.offsetHeight || 56;
    const stemRect = stemEl.getBoundingClientRect();
    // 只有当原题干滚出顶部视线后才浮现，滚回顶部自动隐藏不遮挡
    if (stemRect.bottom < topbarH + 24) {
      const mainEl = document.querySelector(".main-area");
      const isMobile = window.innerWidth <= 900;
      if (isMobile || !mainEl) {
        dock.style.top = (topbarH + 4) + "px";
        dock.style.left = "8px";
        dock.style.width = "calc(100vw - 16px)";
      } else {
        const mr = mainEl.getBoundingClientRect();
        dock.style.top = (topbarH + 6) + "px";
        dock.style.left = Math.round(mr.left + 16) + "px";
        dock.style.width = Math.max(320, Math.round(mr.width - 32)) + "px";
      }
      dock.classList.remove("hidden");
    } else {
      dock.classList.add("hidden");
      if (stickyStemExpanded) setStickyStemExpanded(false);
    }
  }

  function scheduleStickyStemSync() {
    if (stickyStemRaf) return;
    stickyStemRaf = requestAnimationFrame(() => {
      stickyStemRaf = 0;
      syncStickyStemDock();
    });
  }
  window.addEventListener("scroll", scheduleStickyStemSync, { passive: true });
  window.addEventListener("resize", scheduleStickyStemSync, { passive: true });

  $("btn-sticky-toggle")?.addEventListener("click", () => setStickyStemExpanded(!stickyStemExpanded));
  $("sticky-stem-preview")?.addEventListener("click", () => setStickyStemExpanded(!stickyStemExpanded));
  $("btn-sticky-close")?.addEventListener("click", () => {
    stickyStemDismissed = true;
    setStickyStemExpanded(false);
    $("sticky-stem-dock")?.classList.add("hidden");
  });
  $("btn-sticky-sas")?.addEventListener("click", () => {
    const imgs = Array.isArray(stickyStemCurQ?.sasImages) ? stickyStemCurQ.sasImages.filter((im) => im && im.src) : [];
    if (imgs.length) openSasLightbox(imgs[0].src, imgs[0].caption || "教材 SAS 输出原图");
  });
  $("sticky-stem-thumbs")?.addEventListener("click", (e) => {
    const chip = e.target.closest?.(".sticky-thumb-chip");
    if (chip && chip.dataset.sasSrc) {
      openSasLightbox(chip.dataset.sasSrc, chip.dataset.sasCap || "教材 SAS 输出原图");
    }
  });

  // 初始化
  applyThemeUI();
  applyFontUI();
  applyDifficultyUI();
  if ($("chk-global-autonext")) $("chk-global-autonext").checked = !!state.autoNext;
  updateStats();
  updateSyncIndicator();
  renderSidebar();
  rebuildFilteredList(true);

  // 支持从「手机一键同步链接」自动绑定 GitHub 云同步（#msync=...）
  (function checkHashSyncBind() {
    const m = String(location.hash || "").match(/#msync=([^&]+)/);
    if (!m) return;
    try {
      const obj = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
      if (obj && obj.t) {
        syncCfg.provider = "gist";
        syncCfg.gistToken = obj.t;
        if (obj.g) syncCfg.gistId = obj.g;
        syncCfg.autoSync = true;
        saveSyncCfg();
        if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
      }
    } catch (_) {}
  })();

  // 启动时若已配置云同步，静默拉取最新进度
  if (syncCfg.autoSync !== false) {
    if (syncCfg.provider === "gist" && syncCfg.gistToken) syncWithGist("both", true);
    else if (syncCfg.provider === "worker" && syncCfg.workerUrl && syncCfg.workerRoom) syncWithWorker("both", true);
  }
})();
