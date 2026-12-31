(function () {
  "use strict";

  const STORAGE_KEY = "lab_animal_quiz_progress_v1";
  const SYNC_CONFIG_KEY = "lab_animal_quiz_sync_config_v1";
  const GIST_FILENAME = "lab-animal-quiz-progress.json";
  const TYPE_LABELS = {
    tf: "判断题",
    single: "单选题",
    multi: "多选题",
  };

  // Load questions from global QUESTION_BANK
  const ALL_QUESTIONS = (window.QUESTION_BANK || []).map((q, idx) => ({
    ...q,
    id: q.id || `${q.type}_${q.num}_${idx}`,
  }));

  const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  const ALL_TOPICS = Array.from(
    new Set(ALL_QUESTIONS.map((q) => q.topic).filter(Boolean))
  );

  // Similar question finder (lazy-cached bigram index)
  const SIMILAR_CACHE = new Map();
  function normalizeStem(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[\s\p{P}\p{S}_（）()【】\[\]《》“”‘’""''。，、；：？！,.!?;:\-—~·]+/gu, "");
  }
  const QUESTION_NORM_INDEX = ALL_QUESTIONS.map((q) => {
    const norm = normalizeStem(q.question);
    const bigrams = new Set();
    for (let i = 0; i < norm.length - 1; i++) {
      bigrams.add(norm.slice(i, i + 2));
    }
    return { q, norm, bigrams };
  });

  function findSimilarQuestions(targetQ, maxCount = 3) {
    if (!targetQ) return [];
    if (SIMILAR_CACHE.has(targetQ.id)) return SIMILAR_CACHE.get(targetQ.id);
    const targetNorm = normalizeStem(targetQ.question);
    if (targetNorm.length < 4) {
      SIMILAR_CACHE.set(targetQ.id, []);
      return [];
    }
    const targetBigrams = new Set();
    for (let i = 0; i < targetNorm.length - 1; i++) {
      targetBigrams.add(targetNorm.slice(i, i + 2));
    }

    const scored = [];
    for (const item of QUESTION_NORM_INDEX) {
      if (item.q.id === targetQ.id) continue;
      if (item.bigrams.size === 0) continue;
      let inter = 0;
      targetBigrams.forEach((bg) => {
        if (item.bigrams.has(bg)) inter++;
      });
      if (inter < 3) continue;
      const union = targetBigrams.size + item.bigrams.size - inter;
      let sim = union > 0 ? inter / union : 0;
      if (item.q.type === targetQ.type) sim += 0.04;
      if (item.q.topic && item.q.topic === targetQ.topic) sim += 0.04;
      if (sim >= 0.48) {
        scored.push({ q: item.q, sim });
      }
    }
    scored.sort((a, b) => b.sim - a.sim);
    const result = scored.slice(0, maxCount).map((s) => s.q);
    SIMILAR_CACHE.set(targetQ.id, result);
    return result;
  }

  // Default persisted state
  function createDefaultState() {
    return {
      records: {}, // id -> { selected, isCorrect, wrongCount, updatedAt }
      wrongBook: [], // array of question ids
      wrongStreaks: {}, // id -> consecutive correct count in wrongBook
      stars: [], // array of question ids
      notes: {}, // id -> string
      lastCat: "all",
      lastTopic: "all",
      lastMode: "practice",
      positions: {}, // cat -> index
      settings: {
        theme: "light",
        fontSize: "md", // sm | md | lg
        autoNext: false,
        autoRemoveWrong: true,
        wrongRemoveStreak: 2, // 0 = off, 1/2/3 = consecutive correct times to remove
        onlyUnanswered: false,
      },
      examHistory: [],
      updatedAt: 0,
    };
  }

  function migrateSettings(rawSettings) {
    const def = createDefaultState().settings;
    const s = { ...def, ...(rawSettings || {}) };
    if (rawSettings && rawSettings.wrongRemoveStreak === undefined) {
      s.wrongRemoveStreak = rawSettings.autoRemoveWrong === false ? 0 : 2;
    }
    s.wrongRemoveStreak = Math.max(0, Math.min(3, Number(s.wrongRemoveStreak) || 0));
    if (!["sm", "md", "lg"].includes(s.fontSize)) s.fontSize = "md";
    return s;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        ...parsed,
        wrongStreaks: parsed.wrongStreaks && typeof parsed.wrongStreaks === "object" ? parsed.wrongStreaks : {},
        settings: migrateSettings(parsed.settings),
      };
    } catch (e) {
      console.warn("Failed to load state:", e);
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState(opts = {}) {
    const { triggerSync = true, forcePush = false, preserveUpdatedAt = false } = opts;
    if (!preserveUpdatedAt) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("Failed to save state:", e);
    }
    if (triggerSync && isSyncConfigured()) {
      scheduleAutoSync(forcePush);
    }
  }

  // ================= Cloud Sync Engine =================
  function loadSyncConfig() {
    try {
      const raw = localStorage.getItem(SYNC_CONFIG_KEY);
      if (!raw) return { provider: "", token: "", gistId: "", cfCode: "", lastSyncedAt: 0 };
      return { provider: "", token: "", gistId: "", cfCode: "", lastSyncedAt: 0, ...JSON.parse(raw) };
    } catch {
      return { provider: "", token: "", gistId: "", cfCode: "", lastSyncedAt: 0 };
    }
  }

  let syncConfig = loadSyncConfig();
  let syncStatus = "idle"; // idle | syncing | synced | error
  let syncErrorMsg = "";
  let syncDebounceTimer = null;
  let syncInFlight = false;
  let pendingForcePush = false;

  function saveSyncConfig() {
    try {
      localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(syncConfig));
    } catch (e) {
      console.error("Failed to save sync config:", e);
    }
  }

  function isSyncConfigured() {
    if (syncConfig.provider === "gist") return Boolean(syncConfig.token && syncConfig.gistId);
    if (syncConfig.provider === "cf") return Boolean(syncConfig.cfCode);
    return false;
  }

  function updateSyncIndicator() {
    const dot = $("syncDot");
    const label = $("syncBtnLabel");
    if (!dot || !label) return;
    dot.className = "sync-dot";
    if (!isSyncConfigured()) {
      label.textContent = "云同步";
      return;
    }
    if (syncStatus === "syncing") {
      dot.classList.add("is-syncing");
      label.textContent = "同步中";
    } else if (syncStatus === "error") {
      dot.classList.add("is-error");
      label.textContent = "同步异常";
    } else {
      dot.classList.add("is-synced");
      label.textContent = "已同步";
    }
  }

  function refreshSyncModalUI() {
    const configured = isSyncConfigured();
    const statusText = $("syncStatusText");
    const lastTime = $("syncLastTime");
    const connectedBox = $("syncConnectedActions");
    if (!statusText) return;

    if (configured) {
      const providerName = syncConfig.provider === "gist" ? "GitHub 私有云" : `Cloudflare 口令 (${syncConfig.cfCode})`;
      if (syncStatus === "syncing") {
        statusText.textContent = `正在同步（${providerName}）...`;
      } else if (syncStatus === "error") {
        statusText.textContent = `同步失败：${syncErrorMsg || "请检查网络或配置"}`;
      } else {
        statusText.textContent = `已连接 · ${providerName}`;
      }
      lastTime.textContent = syncConfig.lastSyncedAt
        ? `上次同步：${new Date(syncConfig.lastSyncedAt).toLocaleString()}`
        : "已开启自动同步，答题后将自动上传至云端。";
      connectedBox.classList.remove("hidden");
    } else {
      statusText.textContent = "未开启（仅保存在本机浏览器）";
      lastTime.textContent = "开启后，电脑与手机端答题、错题本、收藏、笔记将自动实时同步。";
      connectedBox.classList.add("hidden");
    }

    $("inputGistToken").value = syncConfig.token || "";
    $("inputGistId").value = syncConfig.gistId || "";
    $("inputCfCode").value = syncConfig.cfCode || "";
    setSyncProviderTab(syncConfig.provider || "gist");
  }

  function setSyncProviderTab(provider) {
    document.querySelectorAll("#syncProviderTabs .sync-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.provider === provider);
    });
    $("syncPanelGist").classList.toggle("hidden", provider !== "gist");
    $("syncPanelCf").classList.toggle("hidden", provider !== "cf");
  }

  function normalizeState(obj) {
    const def = createDefaultState();
    if (!obj || typeof obj !== "object") return def;
    return {
      ...def,
      ...obj,
      records: obj.records && typeof obj.records === "object" ? obj.records : {},
      wrongBook: Array.isArray(obj.wrongBook) ? obj.wrongBook : [],
      wrongStreaks: obj.wrongStreaks && typeof obj.wrongStreaks === "object" ? obj.wrongStreaks : {},
      stars: Array.isArray(obj.stars) ? obj.stars : [],
      notes: obj.notes && typeof obj.notes === "object" ? obj.notes : {},
      positions: obj.positions && typeof obj.positions === "object" ? obj.positions : {},
      examHistory: Array.isArray(obj.examHistory) ? obj.examHistory : [],
      settings: migrateSettings(obj.settings),
      updatedAt: Number(obj.updatedAt) || 0,
    };
  }

  function mergeUniqueIds(primaryArr, secondaryArr) {
    const seen = new Set();
    const out = [];
    for (const id of [...(primaryArr || []), ...(secondaryArr || [])]) {
      if (id && !seen.has(id)) {
        seen.add(id);
        out.push(id);
      }
    }
    return out;
  }

  function mergeStates(localRaw, remoteRaw) {
    const local = normalizeState(localRaw);
    const remote = normalizeState(remoteRaw);
    const remoteNewer = remote.updatedAt > local.updatedAt;

    // Merge records per question by latest updatedAt
    const mergedRecords = { ...local.records };
    for (const [id, rRec] of Object.entries(remote.records)) {
      const lRec = mergedRecords[id];
      if (!lRec) {
        mergedRecords[id] = rRec;
      } else {
        const latest = (rRec.updatedAt || 0) >= (lRec.updatedAt || 0) ? rRec : lRec;
        mergedRecords[id] = {
          ...latest,
          wrongCount: Math.max(lRec.wrongCount || 0, rRec.wrongCount || 0),
        };
      }
    }

    // Merge notes (prefer non-empty, or newer state if both non-empty)
    const mergedNotes = { ...local.notes };
    for (const [id, rNote] of Object.entries(remote.notes)) {
      const lNote = mergedNotes[id];
      if (!lNote || (rNote && remoteNewer)) {
        if (rNote) mergedNotes[id] = rNote;
      }
    }

    // Merge wrongStreaks (keep max streak per question)
    const mergedStreaks = { ...local.wrongStreaks };
    for (const [id, val] of Object.entries(remote.wrongStreaks)) {
      mergedStreaks[id] = Math.max(Number(mergedStreaks[id]) || 0, Number(val) || 0);
    }

    // Merge stars & wrongBook via deduplicated union (never lose items added on another device)
    const mergedStars = remoteNewer
      ? mergeUniqueIds(remote.stars, local.stars)
      : mergeUniqueIds(local.stars, remote.stars);
    const mergedWrongBook = remoteNewer
      ? mergeUniqueIds(remote.wrongBook, local.wrongBook)
      : mergeUniqueIds(local.wrongBook, remote.wrongBook);

    // Merge examHistory deduplicated by date
    const histMap = new Map();
    [...local.examHistory, ...remote.examHistory].forEach((h) => {
      if (h && h.date) histMap.set(h.date, h);
    });
    const mergedHistory = Array.from(histMap.values())
      .sort((a, b) => b.date - a.date)
      .slice(0, 20);

    const primary = remoteNewer ? remote : local;
    return {
      ...primary,
      records: mergedRecords,
      wrongBook: mergedWrongBook,
      wrongStreaks: mergedStreaks,
      stars: mergedStars,
      notes: mergedNotes,
      examHistory: mergedHistory,
      updatedAt: Math.max(local.updatedAt, remote.updatedAt, Date.now()),
    };
  }

  async function githubApi(path, token, options = {}) {
    const res = await fetch(`https://api.github.com${path}`, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
    });
    if (!res.ok) {
      let detail = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson && errJson.message) detail = errJson.message;
      } catch {}
      if (res.status === 403 && /rate limit/i.test(detail)) {
        throw new Error("GitHub 临时请求次数已达上限，本地进度已安全保存，请约 1 小时后再点「立即同步」");
      }
      throw new Error(`GitHub 接口错误：${detail}`);
    }
    return res.json();
  }

  async function findOrCreateGist(token, existingId) {
    if (existingId) {
      try {
        const g = await githubApi(`/gists/${existingId}`, token);
        if (g && g.id) return g.id;
      } catch {}
    }
    const list = await githubApi("/gists?per_page=100", token);
    const found = list.find((g) => g.files && g.files[GIST_FILENAME]);
    if (found) return found.id;

    const created = await githubApi("/gists", token, {
      method: "POST",
      body: JSON.stringify({
        description: "实验动物学刷题网站 - 云端同步进度（请勿公开）",
        public: false,
        files: {
          [GIST_FILENAME]: {
            content: JSON.stringify(state, null, 2),
          },
        },
      }),
    });
    return created.id;
  }

  async function pullFromCloud() {
    if (syncConfig.provider === "gist") {
      const g = await githubApi(`/gists/${syncConfig.gistId}`, syncConfig.token);
      const file = g.files && g.files[GIST_FILENAME];
      if (!file) return null;
      let text = file.content;
      if (file.truncated && file.raw_url) {
        const r = await fetch(file.raw_url);
        text = await r.text();
      }
      if (!text || !text.trim()) return null;
      return JSON.parse(text);
    }
    if (syncConfig.provider === "cf") {
      const res = await fetch(`/api/sync?code=${encodeURIComponent(syncConfig.cfCode)}`, {
        method: "GET",
        cache: "no-store",
      });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`云端服务不可用 (HTTP ${res.status})，请确认已部署在 Cloudflare Pages 并绑定 QUIZ_KV`);
      const json = await res.json();
      return json && json.data ? json.data : null;
    }
    return null;
  }

  async function pushToCloud(data) {
    if (syncConfig.provider === "gist") {
      await githubApi(`/gists/${syncConfig.gistId}`, syncConfig.token, {
        method: "PATCH",
        body: JSON.stringify({
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(data),
            },
          },
        }),
      });
      return;
    }
    if (syncConfig.provider === "cf") {
      const res = await fetch(`/api/sync?code=${encodeURIComponent(syncConfig.cfCode)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data }),
      });
      if (!res.ok) throw new Error(`上传失败 (HTTP ${res.status})，请确认 Cloudflare KV 绑定正常`);
    }
  }

  function applyLoadedStateToUI(jumpToSaved = false) {
    applyTheme();
    applyFontSize();
    if (jumpToSaved) {
      currentCat = state.lastCat || "all";
      currentTopic = state.lastTopic || "all";
      currentMode = state.lastMode || "practice";
      document.querySelectorAll("#modeSwitch .seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === currentMode);
      });
      if (!mockExam && !quickSession) {
        switchCategory(currentCat, false, { persist: false });
      } else {
        updateCategoryBadges();
      }
      return;
    }

    // Background merge: never interrupt user's current question or reshuffle random mode
    updateCategoryBadges();
    updateProgressBar();
    if (!mockExam && !quickSession && currentList.length > 0) {
      renderCurrentQuestion({ persist: false });
    }
  }

  async function runSync(mode = "smart", silent = true) {
    // mode: "smart" | "pull" | "push"
    if (!isSyncConfigured()) return false;
    if (syncInFlight) {
      if (mode === "push") pendingForcePush = true;
      return false;
    }
    syncInFlight = true;
    syncStatus = "syncing";
    syncErrorMsg = "";
    updateSyncIndicator();
    refreshSyncModalUI();

    try {
      if (mode === "push") {
        await pushToCloud(state);
      } else if (mode === "pull") {
        const remote = await pullFromCloud();
        if (remote) {
          state = normalizeState(remote);
          saveState({ triggerSync: false, preserveUpdatedAt: true });
          applyLoadedStateToUI(true);
        }
      } else {
        const remote = await pullFromCloud();
        if (!remote) {
          await pushToCloud(state);
        } else {
          const remoteNorm = normalizeState(remote);
          const localCount = Object.keys(state.records).length;
          const remoteCount = Object.keys(remoteNorm.records).length;

          if (localCount === 0 && remoteCount > 0) {
            state = remoteNorm;
            saveState({ triggerSync: false, preserveUpdatedAt: true });
            applyLoadedStateToUI(true);
          } else if (remoteNorm.updatedAt !== state.updatedAt || remoteCount !== localCount) {
            state = mergeStates(state, remoteNorm);
            saveState({ triggerSync: false, preserveUpdatedAt: true });
            await pushToCloud(state);
            applyLoadedStateToUI(false);
          }
        }
      }

      syncConfig.lastSyncedAt = Date.now();
      saveSyncConfig();
      syncStatus = "synced";
      updateSyncIndicator();
      refreshSyncModalUI();
      if (!silent) showToast("☁️ 云端同步完成！");
      return true;
    } catch (err) {
      console.error("Cloud sync error:", err);
      syncStatus = "error";
      syncErrorMsg = err.message || "网络异常";
      updateSyncIndicator();
      refreshSyncModalUI();
      if (!silent) showToast(`同步失败：${syncErrorMsg}`);
      return false;
    } finally {
      syncInFlight = false;
      if (pendingForcePush) {
        pendingForcePush = false;
        scheduleAutoSync(true);
      }
    }
  }

  function scheduleAutoSync(forcePush = false) {
    clearTimeout(syncDebounceTimer);
    if (forcePush) pendingForcePush = true;
    syncDebounceTimer = setTimeout(() => {
      const mode = pendingForcePush ? "push" : "smart";
      pendingForcePush = false;
      runSync(mode, true);
    }, 3000);
  }

  function encodeSyncPayload(obj) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
  }

  function decodeSyncPayload(str) {
    return JSON.parse(decodeURIComponent(escape(atob(str))));
  }

  function tryImportSyncFromHash() {
    if (!location.hash || !location.hash.startsWith("#sync=")) return false;
    try {
      const raw = decodeURIComponent(location.hash.slice(6));
      const payload = decodeSyncPayload(raw);
      if (payload.provider === "gist" && payload.token && payload.gistId) {
        syncConfig = {
          provider: "gist",
          token: payload.token,
          gistId: payload.gistId,
          cfCode: "",
          lastSyncedAt: 0,
        };
      } else if (payload.provider === "cf" && payload.cfCode) {
        syncConfig = {
          provider: "cf",
          token: "",
          gistId: "",
          cfCode: payload.cfCode,
          lastSyncedAt: 0,
        };
      } else {
        return false;
      }
      saveSyncConfig();
      history.replaceState(null, "", location.pathname + location.search);
      showToast("🔗 已自动绑定云端同步，正在拉取进度...");
      return true;
    } catch (e) {
      console.warn("Invalid sync link hash:", e);
      return false;
    }
  }

  const REDO_STORAGE_KEY = "lab_animal_quiz_redo_ids_v1";
  function loadRedoIds() {
    try {
      const raw = localStorage.getItem(REDO_STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }
  let redoIds = loadRedoIds();
  function saveRedoIds() {
    try {
      if (redoIds.size === 0) localStorage.removeItem(REDO_STORAGE_KEY);
      else localStorage.setItem(REDO_STORAGE_KEY, JSON.stringify(Array.from(redoIds)));
    } catch {}
  }

  // Runtime UI state
  let currentCat = state.lastCat || "all";
  let currentTopic = state.lastTopic || "all";
  let currentMode = state.lastMode || "practice"; // practice | recite | random
  let currentList = [];
  let currentIndex = 0;
  let multiDraft = new Set();
  let peekedIds = new Set();
  let autoNextTimer = null;

  // Mock Exam & Quick Sprint state
  let mockExam = null; // { questions: [], answers: {}, startTime, durationSec, timerId, finished }
  let quickSession = null; // { questions: [], answers: {}, config: { tfCnt, scCnt, mcCnt, preferUnanswered, mixTypes } }

  function getActiveList() {
    if (mockExam) return mockExam.questions;
    if (quickSession) return quickSession.questions;
    return currentList;
  }

  function getDisplayedRecord(qId) {
    if (mockExam) return mockExam.answers[qId];
    if (quickSession) return quickSession.answers[qId];
    return redoIds.has(qId) ? null : state.records[qId];
  }

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  // Theme & Font Size
  function applyTheme() {
    const isDark = state.settings.theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    $("btnTheme").textContent = isDark ? "☀️" : "🌙";
  }

  function applyFontSize() {
    const size = state.settings.fontSize || "md";
    document.documentElement.setAttribute("data-fontsize", size);
    document.querySelectorAll("#fontSizeSwitch .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fsize === size);
    });
  }

  // Shuffle helper (Fisher-Yates)
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Build question list for active category & topic
  function getQuestionsByCategory(cat, ignoreTopic = false) {
    let list;
    switch (cat) {
      case "tf":
        list = ALL_QUESTIONS.filter((q) => q.type === "tf");
        break;
      case "single":
        list = ALL_QUESTIONS.filter((q) => q.type === "single");
        break;
      case "multi":
        list = ALL_QUESTIONS.filter((q) => q.type === "multi");
        break;
      case "wrong":
        list = state.wrongBook.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
        break;
      case "star":
        list = state.stars.map((id) => QUESTION_MAP.get(id)).filter(Boolean);
        break;
      case "unanswered":
        list = ALL_QUESTIONS.filter((q) => !state.records[q.id]);
        break;
      default:
        list = ALL_QUESTIONS.slice();
        break;
    }
    if (state.settings.onlyUnanswered && cat !== "wrong" && cat !== "unanswered") {
      list = list.filter((q) => !state.records[q.id]);
    }
    if (!ignoreTopic && currentTopic && currentTopic !== "all") {
      list = list.filter((q) => q.topic === currentTopic);
    }
    return list;
  }

  function updateTopicFilterOptions() {
    const sel = $("topicFilter");
    if (!sel) return;
    const baseList = getQuestionsByCategory(currentCat, true);
    const countMap = {};
    baseList.forEach((q) => {
      if (q.topic) countMap[q.topic] = (countMap[q.topic] || 0) + 1;
    });
    const prevVal = currentTopic || "all";
    sel.innerHTML = `<option value="all">📚 全部专题 (${baseList.length})</option>`;
    ALL_TOPICS.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = `${t} (${countMap[t] || 0})`;
      sel.appendChild(opt);
    });
    sel.value = ALL_TOPICS.includes(prevVal) ? prevVal : "all";
  }

  function updateOnlyUnansweredUI() {
    const btn = $("btnOnlyUnanswered");
    if (!btn) return;
    const active = Boolean(state.settings.onlyUnanswered);
    btn.classList.toggle("active", active);
    btn.textContent = active ? "☑ 只看未做" : "☐ 只看未做";
  }

  function updateCategoryBadges() {
    const onlyUn = Boolean(state.settings.onlyUnanswered);
    const allList = onlyUn ? ALL_QUESTIONS.filter((q) => !state.records[q.id]) : ALL_QUESTIONS;
    const tfCount = allList.filter((q) => q.type === "tf").length;
    const scCount = allList.filter((q) => q.type === "single").length;
    const mcCount = allList.filter((q) => q.type === "multi").length;
    const starCount = onlyUn
      ? state.stars.filter((id) => QUESTION_MAP.has(id) && !state.records[id]).length
      : state.stars.length;

    const totalTf = ALL_QUESTIONS.filter((q) => q.type === "tf").length;
    const totalSc = ALL_QUESTIONS.filter((q) => q.type === "single").length;
    const totalMc = ALL_QUESTIONS.filter((q) => q.type === "multi").length;
    const answeredCount = Object.keys(state.records).length;
    const unansweredCount = Math.max(0, ALL_QUESTIONS.length - answeredCount);

    $("cnt-all").textContent = allList.length;
    $("cnt-tf").textContent = tfCount;
    $("cnt-single").textContent = scCount;
    $("cnt-multi").textContent = mcCount;
    $("cnt-wrong").textContent = state.wrongBook.length;
    $("cnt-star").textContent = starCount;
    $("cnt-unanswered").textContent = unansweredCount;

    $("bankSummary").textContent = onlyUn
      ? `只看未做：剩余 ${unansweredCount} 题（判断 ${tfCount} · 单选 ${scCount} · 多选 ${mcCount}）`
      : `共 ${ALL_QUESTIONS.length} 题（判断 ${totalTf} · 单选 ${totalSc} · 多选 ${totalMc}）`;
  }

  function getPosKey(cat) {
    const topicPart = currentTopic && currentTopic !== "all" ? `_${currentTopic}` : "";
    const unPart = state.settings.onlyUnanswered && cat !== "wrong" && cat !== "unanswered" ? "_unanswered" : "";
    return `${cat}${topicPart}${unPart}`;
  }

  function resolveInitialIndex(list, cat, resetPos) {
    if (!list.length) return 0;
    if (resetPos || currentMode === "random" || state.settings.onlyUnanswered) {
      return 0;
    }
    const posKey = getPosKey(cat);
    const savedPos = state.positions[posKey] || 0;
    if (savedPos >= list.length - 1) {
      const firstUnanswered = list.findIndex((q) => !state.records[q.id]);
      return firstUnanswered >= 0 ? firstUnanswered : 0;
    }
    return Math.max(0, savedPos);
  }

  function switchCategory(cat, resetPos = false, opts = {}) {
    const { persist = true } = opts;
    if (mockExam && !mockExam.finished) {
      if (!confirm("当前正在模拟考试中，切换分类将退出本次模拟考，确定继续吗？")) return;
      exitMockExam(false);
    }
    if (quickSession) {
      if (!confirm("当前正在随机快刷中，切换分类将退出本轮快刷，确定继续吗？")) return;
      exitQuickSession(false, false);
    }
    const catChanged = state.lastCat !== cat;
    currentCat = cat;
    state.lastCat = cat;
    let list = getQuestionsByCategory(cat);
    if (currentMode === "random") {
      list = shuffle(list);
    }
    currentList = list;
    currentIndex = resolveInitialIndex(currentList, cat, resetPos);
    multiDraft.clear();
    if (persist && (catChanged || resetPos)) {
      saveState();
    }

    // Update active tab UI
    document.querySelectorAll("#categoryTabs .tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === cat);
    });
    updateOnlyUnansweredUI();
    updateTopicFilterOptions();

    renderCurrentQuestion({ persist });
  }

  function switchMode(mode) {
    if (mockExam && !mockExam.finished) {
      showToast("模拟考试期间无法切换模式");
      return;
    }
    if (quickSession) {
      showToast("随机快刷期间无需切换模式");
      return;
    }
    currentMode = mode;
    state.lastMode = mode;
    saveState();

    document.querySelectorAll("#modeSwitch .seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });

    if (mode === "random") {
      currentList = shuffle(getQuestionsByCategory(currentCat));
      currentIndex = 0;
    } else {
      currentList = getQuestionsByCategory(currentCat);
      currentIndex = resolveInitialIndex(currentList, currentCat, false);
    }
    multiDraft.clear();
    renderCurrentQuestion();
  }

  function updateProgressBar() {
    if (mockExam) {
      const total = mockExam.questions.length;
      const done = Object.keys(mockExam.answers).length;
      $("progressText").textContent = `模拟考 第 ${currentIndex + 1} / ${total} 题（已答 ${done}）`;
      $("accuracyText").textContent = mockExam.finished
        ? `得分：${mockExam.score} / ${total}`
        : `未交卷`;
      $("progressFill").style.width = `${total ? (done / total) * 100 : 0}%`;
      $("mockProgressInfo").textContent = `已答 ${done} / ${total}`;
      return;
    }

    if (quickSession) {
      const total = quickSession.questions.length;
      const ansArr = Object.values(quickSession.answers);
      const done = ansArr.length;
      const correct = ansArr.filter((a) => a.isCorrect).length;
      const acc = done ? Math.round((correct / done) * 100) + "%" : "--";
      $("progressText").textContent = `⚡ 随机快刷 第 ${currentIndex + 1} / ${total} 题 · 已答 ${done}`;
      $("accuracyText").textContent = `本轮正确率 ${acc}`;
      $("progressFill").style.width = `${total ? (done / total) * 100 : 0}%`;
      $("quickProgressInfo").textContent = `已答 ${done} / ${total} · 答对 ${correct}`;
      return;
    }

    const total = currentList.length;
    if (total === 0) {
      $("progressText").textContent = "进度 0 / 0";
      $("accuracyText").textContent = "正确率 --";
      $("progressFill").style.width = "0%";
      return;
    }

    let answeredInCat = 0;
    let correctInCat = 0;
    for (const q of currentList) {
      const rec = getDisplayedRecord(q.id);
      if (rec) {
        answeredInCat++;
        if (rec.isCorrect) correctInCat++;
      }
    }

    const pct = Math.round((answeredInCat / total) * 100);
    const acc = answeredInCat ? Math.round((correctInCat / answeredInCat) * 100) + "%" : "--";
    $("progressText").textContent = `当前第 ${currentIndex + 1} / ${total} 题 · 已做 ${answeredInCat} 题 (${pct}%)`;
    $("accuracyText").textContent = `正确率 ${acc}`;
    $("progressFill").style.width = `${pct}%`;
  }

  function renderCurrentQuestion(opts = {}) {
    const { persist = true } = opts;
    clearTimeout(autoNextTimer);
    updateCategoryBadges();
    updateProgressBar();

    const list = getActiveList();
    if (!list.length) {
      $("questionCard").classList.add("hidden");
      $("emptyState").classList.remove("hidden");
      if (currentCat === "wrong") {
        $("emptyTitle").textContent = "错题本空空如也 🎉";
        $("emptyDesc").textContent = "太棒了！目前没有待复习的错题。";
      } else if (currentCat === "star") {
        $("emptyTitle").textContent = "还没有收藏的题目";
        $("emptyDesc").textContent = "刷题时点击右上角「☆ 收藏」，可把重点题加入这里。";
      } else if (currentCat === "unanswered" || state.settings.onlyUnanswered) {
        $("emptyTitle").textContent = "当前分类未做题目已全部刷完！🏆";
        $("emptyDesc").textContent = state.settings.onlyUnanswered
          ? "可以切换其他题型继续刷未做题，或关闭「只看未做」复习已做题目。"
          : "可以去错题本巩固，或来一场模拟考试检验成果！";
      } else {
        $("emptyTitle").textContent = "暂无题目";
        $("emptyDesc").textContent = "请检查题库文件是否加载成功。";
      }
      return;
    }

    $("emptyState").classList.add("hidden");
    $("questionCard").classList.remove("hidden");

    const q = list[currentIndex];
    const posKey = getPosKey(currentCat);
    if (persist && !mockExam && !quickSession && currentMode !== "random" && !state.settings.onlyUnanswered && state.positions[posKey] !== currentIndex) {
      state.positions[posKey] = currentIndex;
      saveState();
    }

    // Header tags
    const typeTag = $("qTypeTag");
    typeTag.textContent = TYPE_LABELS[q.type] || q.type;
    typeTag.className = `q-type-tag type-${q.type}`;

    const topicTag = $("qTopicTag");
    if (q.topic) {
      topicTag.textContent = q.topic;
      topicTag.classList.remove("hidden");
    } else {
      topicTag.classList.add("hidden");
    }

    const streakTag = $("qStreakTag");
    const targetStreak = state.settings.wrongRemoveStreak || 0;
    if (!mockExam && state.wrongBook.includes(q.id) && targetStreak > 1) {
      const curStreak = state.wrongStreaks[q.id] || 0;
      streakTag.textContent = `连对 ${curStreak}/${targetStreak}`;
      streakTag.classList.remove("hidden");
    } else {
      streakTag.classList.add("hidden");
    }

    $("qNum").textContent = `第 ${currentIndex + 1} / ${list.length} 题`;
    $("qOrigNum").textContent = `原题号 #${q.num}`;

    // Star & Wrong remove buttons
    const isStarred = state.stars.includes(q.id);
    const starBtn = $("btnStar");
    starBtn.textContent = isStarred ? "★ 已收藏" : "☆ 收藏";
    starBtn.classList.toggle("starred", isStarred);

    const removeWrongBtn = $("btnRemoveWrong");
    removeWrongBtn.classList.toggle("hidden", !(!mockExam && state.wrongBook.includes(q.id)));

    // Stem
    $("qStem").textContent = q.question;

    // Determine if answered / revealed
    const record = getDisplayedRecord(q.id);
    const isRecite = !mockExam && !quickSession && currentMode === "recite";
    const isPeeked = !mockExam && peekedIds.has(q.id);
    const showResult = mockExam ? mockExam.finished : (Boolean(record) || isRecite || isPeeked);

    // Render options
    const optList = $("optionsList");
    optList.innerHTML = "";
    optList.className = q.type === "tf" ? "options-list tf-grid" : "options-list";

    const optionEntries =
      q.type === "tf"
        ? [
            ["√", "正确 (√)"],
            ["×", "错误 (×)"],
          ]
        : Object.entries(q.options || {});

    const correctSet = new Set(q.type === "multi" ? q.answer.split("") : [q.answer]);
    const selectedSet = new Set(
      record
        ? (q.type === "multi" ? record.selected.split("") : [record.selected])
        : Array.from(multiDraft)
    );

    optionEntries.forEach(([key, text]) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.dataset.key = key;

      if (q.type === "tf") {
        btn.innerHTML = `<span>${text}</span>`;
      } else {
        btn.innerHTML = `<span class="opt-key">${key}</span><span>${escapeHtml(text)}</span>`;
      }

      if (showResult) {
        btn.disabled = true;
        const isCorrectKey = correctSet.has(key);
        const isSelectedKey = selectedSet.has(key);
        if (isCorrectKey && isSelectedKey) {
          btn.classList.add("correct");
        } else if (isCorrectKey && !isSelectedKey) {
          btn.classList.add(record ? "missed" : "correct");
        } else if (!isCorrectKey && isSelectedKey) {
          btn.classList.add("wrong");
        }
      } else {
        if (selectedSet.has(key)) {
          btn.classList.add("selected");
        }
        btn.addEventListener("click", () => handleOptionClick(q, key));
      }

      optList.appendChild(btn);
    });

    // Multi submit row
    const multiRow = $("multiSubmitRow");
    const needMultiSubmit = q.type === "multi" && !showResult;
    multiRow.classList.toggle("hidden", !needMultiSubmit);
    if (needMultiSubmit) {
      $("btnConfirmMulti").disabled = multiDraft.size === 0;
    }

    // Feedback & Explanation
    const fbBox = $("feedbackBox");
    if (showResult) {
      fbBox.classList.remove("hidden");
      const statusEl = $("feedbackStatus");
      if (isRecite && !record) {
        statusEl.textContent = "📖 背题模式";
        statusEl.className = "feedback-status is-recite";
      } else if (isPeeked && !record) {
        statusEl.textContent = "👁 已查看解析";
        statusEl.className = "feedback-status is-recite";
      } else if (record) {
        if (record.isCorrect) {
          statusEl.textContent = "✅ 回答正确";
          statusEl.className = "feedback-status is-correct";
        } else {
          statusEl.textContent = `❌ 回答错误（你的选择：${record.selected || "未作答"}）`;
          statusEl.className = "feedback-status is-wrong";
        }
      } else {
        statusEl.textContent = "⚪ 未作答";
        statusEl.className = "feedback-status is-wrong";
      }
      $("feedbackAnswer").textContent = `正确答案：${q.answer}`;
      $("explanationText").textContent = q.explanation || "暂无解析";

      // Similar confusable questions
      const similarBox = $("similarBlock");
      const similarListEl = $("similarList");
      const similarItems = mockExam ? [] : findSimilarQuestions(q, 3);
      if (similarItems.length > 0) {
        similarBox.classList.remove("hidden");
        $("similarCount").textContent = similarItems.length;
        similarListEl.classList.add("hidden");
        $("similarArrow").textContent = "▾";
        similarListEl.innerHTML = similarItems
          .map(
            (sq) => `
          <div class="similar-item">
            <div class="similar-item-head">
              <span>${TYPE_LABELS[sq.type]} #${sq.num}${sq.topic ? ` · ${escapeHtml(sq.topic)}` : ""}</span>
            </div>
            <div class="similar-item-stem">${escapeHtml(sq.question)}</div>
            <div class="similar-item-ans">✅ 答案：${escapeHtml(formatCorrectAnswerText(sq))}</div>
            <div class="similar-item-exp">💡 ${escapeHtml(sq.explanation || "暂无解析")}</div>
          </div>`
          )
          .join("");
      } else {
        similarBox.classList.add("hidden");
        similarListEl.innerHTML = "";
      }

      // User note
      $("userNoteInput").value = state.notes[q.id] || "";
      $("noteSavedTip").textContent = "";
    } else {
      fbBox.classList.add("hidden");
    }

    // Footer buttons (desktop & mobile bottom bar)
    const isFirst = currentIndex === 0;
    const isLast = currentIndex >= list.length - 1;
    $("btnPrev").disabled = isFirst;
    $("btnNext").disabled = isLast;
    if ($("btnMobilePrev")) $("btnMobilePrev").disabled = isFirst;
    if ($("btnMobileNext")) $("btnMobileNext").disabled = isLast;
    $("btnPeek").classList.toggle("hidden", showResult || Boolean(mockExam));
    $("btnRedo").classList.toggle("hidden", !record || Boolean(mockExam));
  }

  function handleOptionClick(q, key) {
    if (mockExam && !mockExam.finished) {
      if (q.type === "multi") {
        if (multiDraft.has(key)) multiDraft.delete(key);
        else multiDraft.add(key);
        renderCurrentQuestion();
      } else {
        submitAnswer(q, key);
      }
      return;
    }

    if (q.type === "multi") {
      if (multiDraft.has(key)) multiDraft.delete(key);
      else multiDraft.add(key);
      renderCurrentQuestion();
    } else {
      submitAnswer(q, key);
    }
  }

  function submitAnswer(q, selected) {
    const normalized =
      q.type === "multi"
        ? selected.split("").sort().join("")
        : selected;
    const isCorrect = normalized === q.answer;

    if (mockExam && !mockExam.finished) {
      mockExam.answers[q.id] = { selected: normalized, isCorrect };
      multiDraft.clear();
      updateProgressBar();
      // Auto advance in mock exam
      if (currentIndex < mockExam.questions.length - 1) {
        currentIndex++;
        renderCurrentQuestion();
      } else {
        renderCurrentQuestion();
        showToast("已是最后一题，可以点击「交卷评分」啦");
      }
      return;
    }

    const prev = state.records[q.id];
    const wrongCount = (prev ? prev.wrongCount || 0 : 0) + (isCorrect ? 0 : 1);
    if (redoIds.delete(q.id)) {
      saveRedoIds();
    }
    state.records[q.id] = {
      selected: normalized,
      isCorrect,
      wrongCount,
      updatedAt: Date.now(),
    };

    if (quickSession) {
      quickSession.answers[q.id] = { selected: normalized, isCorrect };
    }

    if (!isCorrect) {
      state.wrongStreaks[q.id] = 0;
      if (!state.wrongBook.includes(q.id)) {
        state.wrongBook.unshift(q.id);
      }
    } else if (state.wrongBook.includes(q.id)) {
      const targetStreak = state.settings.wrongRemoveStreak || 0;
      if (targetStreak > 0 && (!quickSession && currentCat === "wrong" || targetStreak === 1 && currentCat === "wrong" || quickSession)) {
        const nextStreak = (state.wrongStreaks[q.id] || 0) + 1;
        if (nextStreak >= targetStreak) {
          state.wrongBook = state.wrongBook.filter((id) => id !== q.id);
          delete state.wrongStreaks[q.id];
          showToast(targetStreak > 1 ? `已连续答对 ${targetStreak} 次，自动移出错题本 ✓` : "答对已自动移出错题本 ✓");
        } else {
          state.wrongStreaks[q.id] = nextStreak;
          showToast(`答对啦！错题本连对 ${nextStreak}/${targetStreak}，再对 ${targetStreak - nextStreak} 次自动移出`);
        }
      }
    }

    multiDraft.clear();
    saveState();
    renderCurrentQuestion();

    const activeList = getActiveList();
    if (quickSession && Object.keys(quickSession.answers).length === quickSession.questions.length) {
      showToast("🎉 本轮快刷全部完成！可点击「结算本轮」查看成绩");
    } else if (isCorrect && state.settings.autoNext && currentIndex < activeList.length - 1) {
      autoNextTimer = setTimeout(() => {
        goNext();
      }, 600);
    }
  }

  function goPrev() {
    if (currentIndex > 0) {
      currentIndex--;
      multiDraft.clear();
      renderCurrentQuestion();
    }
  }

  function goNext() {
    const list = getActiveList();
    if (currentIndex < list.length - 1) {
      currentIndex++;
      multiDraft.clear();
      renderCurrentQuestion();
    }
  }

  // Answer Sheet Modal
  function redoCurrentSheet(fromModal = false) {
    const list = getActiveList();
    if (!list.length) {
      showToast("当前答题卡暂无题目");
      return;
    }
    if (mockExam && !mockExam.finished) {
      showToast("模拟考试进行中，交卷后再重刷或先退出考试");
      return;
    }
    if (mockExam && mockExam.finished) {
      if (!confirm(`确定重新作答这套模拟试卷（共 ${list.length} 题）吗？`)) return;
      clearInterval(mockExam.timerId);
      mockExam.answers = {};
      mockExam.finished = false;
      mockExam.score = 0;
      mockExam.startTime = Date.now();
      $("btnSubmitMock").classList.remove("hidden");
      const tick = () => {
        if (!mockExam || mockExam.finished) return;
        const elapsed = Math.floor((Date.now() - mockExam.startTime) / 1000);
        const remain = Math.max(0, mockExam.durationSec - elapsed);
        const m = String(Math.floor(remain / 60)).padStart(2, "0");
        const s = String(remain % 60).padStart(2, "0");
        $("examTimer").textContent = `⏱ ${m}:${s}`;
        if (remain <= 0) submitMockExam(true);
      };
      tick();
      mockExam.timerId = setInterval(tick, 1000);
      currentIndex = 0;
      multiDraft.clear();
      if (fromModal) closeModal("sheetModal");
      renderCurrentQuestion();
      showToast(`↻ 已重置本套模拟卷（共 ${list.length} 题），从第 1 题开始！`);
      return;
    }

    if (quickSession) {
      if (!confirm(`确定重刷本轮随机快刷（共 ${list.length} 题）吗？`)) return;
      quickSession.answers = {};
      list.forEach((q) => peekedIds.delete(q.id));
      currentIndex = 0;
      multiDraft.clear();
      if (fromModal) closeModal("sheetModal");
      renderCurrentQuestion();
      showToast(`↻ 已重刷本轮快刷（共 ${list.length} 题），从第 1 题开始！`);
      return;
    }

    if (!confirm(`确定一键重刷当前答题卡的 ${list.length} 道题吗？\n（仅清空本轮作答状态以便重新作答，会保留历史错题次数、收藏与连对进度）`)) {
      return;
    }
    list.forEach((q) => {
      redoIds.add(q.id);
      peekedIds.delete(q.id);
    });
    saveRedoIds();
    currentIndex = 0;
    multiDraft.clear();
    if (currentMode === "recite") {
      currentMode = "practice";
      state.lastMode = "practice";
      document.querySelectorAll("#modeSwitch .seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.mode === "practice");
      });
      saveState();
    }
    if (fromModal) closeModal("sheetModal");
    renderCurrentQuestion();
    showToast(`↻ 已开启当前答题卡重刷（共 ${list.length} 题），从第 1 题开始！`);
  }

  function openSheetModal() {
    const list = getActiveList();
    $("sheetSub").textContent = `共 ${list.length} 题`;
    const resetSheetBtn = $("btnResetSheet");
    if (resetSheetBtn) {
      resetSheetBtn.classList.toggle("hidden", list.length === 0 || Boolean(mockExam && !mockExam.finished));
    }
    const grid = $("sheetGrid");
    grid.innerHTML = "";

    const frag = document.createDocumentFragment();
    list.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "sheet-item";
      btn.textContent = idx + 1;
      if (idx === currentIndex) {
        btn.classList.add("is-current");
      } else if (mockExam) {
        const ans = mockExam.answers[q.id];
        if (ans) {
          if (mockExam.finished) {
            btn.classList.add(ans.isCorrect ? "is-correct" : "is-wrong");
          } else {
            btn.classList.add("is-answered");
          }
        }
      } else {
        const rec = getDisplayedRecord(q.id);
        if (rec) {
          btn.classList.add(rec.isCorrect ? "is-correct" : "is-wrong");
        }
      }
      btn.addEventListener("click", () => {
        currentIndex = idx;
        multiDraft.clear();
        closeModal("sheetModal");
        renderCurrentQuestion();
      });
      frag.appendChild(btn);
    });
    grid.appendChild(frag);
    openModal("sheetModal");

    // Scroll active item into view
    const activeEl = grid.querySelector(".is-current");
    if (activeEl) activeEl.scrollIntoView({ block: "center" });
  }

  // Search Modal
  function renderSearchResults(query) {
    const kw = query.trim().toLowerCase();
    const box = $("searchResults");
    if (!kw) {
      $("searchCount").textContent = "输入关键词开始搜索";
      box.innerHTML = "";
      return;
    }

    const matches = ALL_QUESTIONS.filter((q) => {
      const inStem = q.question.toLowerCase().includes(kw);
      const inExp = (q.explanation || "").toLowerCase().includes(kw);
      const inOpts = q.options
        ? Object.values(q.options).some((v) => v.toLowerCase().includes(kw))
        : false;
      return inStem || inExp || inOpts;
    });

    $("searchCount").textContent = `找到 ${matches.length} 道相关题目${matches.length > 80 ? "（显示前 80 条）" : ""}`;
    box.innerHTML = "";

    const frag = document.createDocumentFragment();
    matches.slice(0, 80).forEach((q) => {
      const div = document.createElement("div");
      div.className = "search-result-item";
      div.innerHTML = `
        <div class="search-result-meta">${TYPE_LABELS[q.type]} #${q.num} · 答案：${escapeHtml(q.answer)}</div>
        <div class="search-result-stem">${highlightText(q.question, kw)}</div>
      `;
      div.addEventListener("click", () => {
        closeModal("searchModal");
        if (mockExam && !mockExam.finished) {
          showToast("模拟考期间无法跳转题库");
          return;
        }
        if (mockExam) exitMockExam(false);
        if (quickSession) exitQuickSession(false, false);
        state.settings.onlyUnanswered = false;
        updateOnlyUnansweredUI();
        currentTopic = "all";
        state.lastTopic = "all";
        currentCat = "all";
        currentMode = currentMode === "random" ? "practice" : currentMode;
        currentList = ALL_QUESTIONS.slice();
        currentIndex = currentList.findIndex((item) => item.id === q.id);
        document.querySelectorAll("#categoryTabs .tab-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.cat === "all")
        );
        document.querySelectorAll("#modeSwitch .seg-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.mode === currentMode)
        );
        updateTopicFilterOptions();
        renderCurrentQuestion();
      });
      frag.appendChild(div);
    });
    box.appendChild(frag);
  }

  // Stats Modal
  function openStatsModal() {
    const total = ALL_QUESTIONS.length;
    const recs = Object.values(state.records);
    const done = recs.length;
    const correct = recs.filter((r) => r.isCorrect).length;
    const acc = done ? Math.round((correct / done) * 100) + "%" : "--";

    const byType = (t) => {
      const qs = ALL_QUESTIONS.filter((q) => q.type === t);
      const d = qs.filter((q) => state.records[q.id]).length;
      const c = qs.filter((q) => state.records[q.id]?.isCorrect).length;
      return { total: qs.length, done: d, acc: d ? Math.round((c / d) * 100) + "%" : "--" };
    };
    const tf = byType("tf");
    const sc = byType("single");
    const mc = byType("multi");

    $("statsGrid").innerHTML = `
      <div class="stat-card">
        <div class="stat-label">总刷题进度</div>
        <div class="stat-value">${done} / ${total}</div>
        <div class="stat-sub">完成度 ${total ? Math.round((done / total) * 100) : 0}%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">综合正确率</div>
        <div class="stat-value">${acc}</div>
        <div class="stat-sub">错题本 ${state.wrongBook.length} 题 · 收藏 ${state.stars.length} 题</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">判断题</div>
        <div class="stat-value">${tf.done} / ${tf.total}</div>
        <div class="stat-sub">正确率 ${tf.acc}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">单选题 / 多选题</div>
        <div class="stat-value">${sc.done} / ${mc.done}</div>
        <div class="stat-sub">单选 ${sc.acc} · 多选 ${mc.acc}</div>
      </div>
    `;

    // Topic mastery & weak points
    const topicRows = ALL_TOPICS.map((t) => {
      const qs = ALL_QUESTIONS.filter((q) => q.topic === t);
      const d = qs.filter((q) => state.records[q.id]).length;
      const c = qs.filter((q) => state.records[q.id]?.isCorrect).length;
      const accNum = d ? Math.round((c / d) * 100) : null;
      return { topic: t, total: qs.length, done: d, correct: c, accNum };
    });
    // Sort weakest first (answered with lowest accuracy first, then unanswered)
    topicRows.sort((a, b) => {
      if (a.accNum === null && b.accNum === null) return b.total - a.total;
      if (a.accNum === null) return 1;
      if (b.accNum === null) return -1;
      return a.accNum - b.accNum;
    });

    const topicListEl = $("topicStatsList");
    topicListEl.innerHTML = "";
    const tFrag = document.createDocumentFragment();
    topicRows.forEach((r) => {
      const pct = r.total ? Math.round((r.done / r.total) * 100) : 0;
      const accCls = r.accNum === null ? "" : (r.accNum < 70 ? "is-weak" : (r.accNum < 85 ? "is-mid" : "is-good"));
      const row = document.createElement("div");
      row.className = "topic-stat-row";
      row.innerHTML = `
        <div class="topic-stat-top">
          <span class="topic-stat-name">${escapeHtml(r.topic)}</span>
          <div class="topic-stat-meta">
            <span>已做 ${r.done}/${r.total}</span>
            <span class="topic-stat-acc ${accCls}">正确率 ${r.accNum === null ? "--" : r.accNum + "%"}</span>
            <button class="btn btn-secondary btn-sm js-drill-topic" style="padding:3px 8px;font-size:11.5px;">专刷</button>
          </div>
        </div>
        <div class="topic-bar-track"><div class="topic-bar-fill" style="width:${pct}%"></div></div>
      `;
      row.querySelector(".js-drill-topic").addEventListener("click", () => {
        closeModal("statsModal");
        if (mockExam) exitMockExam(false);
        if (quickSession) exitQuickSession(false, false);
        currentTopic = r.topic;
        state.lastTopic = r.topic;
        switchCategory("all", true);
        showToast(`已切换至专题：${r.topic}`);
      });
      tFrag.appendChild(row);
    });
    topicListEl.appendChild(tFrag);

    applyFontSize();
    $("optAutoNext").checked = Boolean(state.settings.autoNext);
    $("optWrongRemoveStreak").value = String(state.settings.wrongRemoveStreak ?? 2);
    openModal("statsModal");
  }

  // Mock Exam
  function openMockConfigModal() {
    if (mockExam && !mockExam.finished) {
      showToast("模拟考试正在进行中");
      return;
    }
    if (quickSession) exitQuickSession(false, false);
    $("mockModalTitle").textContent = "⏱️ 模拟考试设置";
    const historyHtml = state.examHistory.length
      ? `<div class="settings-section"><h4>最近模拟考记录</h4>${state.examHistory
          .slice(0, 5)
          .map(
            (h) =>
              `<div class="mock-form-row"><span>${new Date(h.date).toLocaleString()}</span><strong>${h.score} / ${h.total} 分（${h.pct}%）</strong></div>`
          )
          .join("")}</div>`
      : "";

    $("mockModalBody").innerHTML = `
      <p class="muted-text">系统将从题库中随机抽取题目组成试卷，交卷后自动评分并可逐题查看解析，错题会自动加入错题本。</p>
      <div class="mock-form-row"><span>判断题数量</span><input type="number" id="mockTfCnt" value="40" min="0" max="200" /></div>
      <div class="mock-form-row"><span>单选题数量</span><input type="number" id="mockScCnt" value="40" min="0" max="200" /></div>
      <div class="mock-form-row"><span>多选题数量</span><input type="number" id="mockMcCnt" value="20" min="0" max="200" /></div>
      <div class="mock-form-row"><span>考试时长（分钟）</span><input type="number" id="mockMins" value="60" min="5" max="180" /></div>
      <div style="margin-top:16px; display:flex; justify-content:flex-end; gap:8px;">
        <button class="btn btn-secondary" data-close="mockModal">取消</button>
        <button class="btn btn-primary" id="btnStartMock">开始模拟考</button>
      </div>
      ${historyHtml}
    `;
    $("btnStartMock").addEventListener("click", startMockExam);
    openModal("mockModal");
  }

  function startMockExam() {
    const tfCnt = Math.max(0, parseInt($("mockTfCnt").value, 10) || 0);
    const scCnt = Math.max(0, parseInt($("mockScCnt").value, 10) || 0);
    const mcCnt = Math.max(0, parseInt($("mockMcCnt").value, 10) || 0);
    const mins = Math.max(5, parseInt($("mockMins").value, 10) || 60);

    const qs = [
      ...shuffle(ALL_QUESTIONS.filter((q) => q.type === "tf")).slice(0, tfCnt),
      ...shuffle(ALL_QUESTIONS.filter((q) => q.type === "single")).slice(0, scCnt),
      ...shuffle(ALL_QUESTIONS.filter((q) => q.type === "multi")).slice(0, mcCnt),
    ];

    if (!qs.length) {
      showToast("请至少选择 1 道题");
      return;
    }

    closeModal("mockModal");
    mockExam = {
      questions: qs,
      answers: {},
      startTime: Date.now(),
      durationSec: mins * 60,
      finished: false,
      score: 0,
      timerId: null,
    };

    $("mockBanner").classList.remove("hidden");
    $("examTimer").classList.remove("hidden");
    $("btnSubmitMock").classList.remove("hidden");
    currentIndex = 0;
    multiDraft.clear();

    const tick = () => {
      if (!mockExam || mockExam.finished) return;
      const elapsed = Math.floor((Date.now() - mockExam.startTime) / 1000);
      const remain = Math.max(0, mockExam.durationSec - elapsed);
      const m = String(Math.floor(remain / 60)).padStart(2, "0");
      const s = String(remain % 60).padStart(2, "0");
      $("examTimer").textContent = `⏱ ${m}:${s}`;
      if (remain <= 0) {
        submitMockExam(true);
      }
    };
    tick();
    mockExam.timerId = setInterval(tick, 1000);
    renderCurrentQuestion();
    showToast(`模拟考开始，共 ${qs.length} 题！`);
  }

  function submitMockExam(force = false) {
    if (!mockExam || mockExam.finished) return;
    const total = mockExam.questions.length;
    const answered = Object.keys(mockExam.answers).length;
    if (!force && answered < total) {
      if (!confirm(`还有 ${total - answered} 题未作答，确定现在交卷吗？`)) return;
    }

    clearInterval(mockExam.timerId);
    mockExam.finished = true;

    let correct = 0;
    const nowTs = Date.now();
    mockExam.questions.forEach((q) => {
      const ans = mockExam.answers[q.id];
      if (ans) {
        const prev = state.records[q.id];
        const wrongCount = (prev ? prev.wrongCount || 0 : 0) + (ans.isCorrect ? 0 : 1);
        state.records[q.id] = {
          selected: ans.selected,
          isCorrect: ans.isCorrect,
          wrongCount,
          updatedAt: nowTs,
        };
      }
      if (ans && ans.isCorrect) {
        correct++;
      } else {
        state.wrongStreaks[q.id] = 0;
        if (!state.wrongBook.includes(q.id)) {
          state.wrongBook.unshift(q.id);
        }
      }
    });

    mockExam.score = correct;
    const pct = Math.round((correct / total) * 100);
    state.examHistory.unshift({ date: Date.now(), score: correct, total, pct });
    if (state.examHistory.length > 20) state.examHistory.pop();
    saveState();

    $("btnSubmitMock").classList.add("hidden");
    $("examTimer").textContent = `✅ 已交卷 (${pct}%)`;
    renderCurrentQuestion();

    $("mockModalTitle").textContent = "🎉 模拟考试成绩报告";
    $("mockModalBody").innerHTML = `
      <div class="mock-score-hero">
        <div class="mock-score-num">${pct} 分</div>
        <div>答对 ${correct} / ${total} 题（未答 ${total - answered} 题）</div>
      </div>
      <p class="muted-text">本次做错或未答的题目已自动加入「错题本」。点击下方按钮可留在试卷中逐题查看解析。</p>
      <div style="margin-top:16px; display:flex; justify-content:flex-end; gap:8px;">
        <button class="btn btn-secondary" id="btnMockExitAfter">退出模拟考</button>
        <button class="btn btn-primary" data-close="mockModal">查看逐题解析</button>
      </div>
    `;
    $("btnMockExitAfter").addEventListener("click", () => {
      closeModal("mockModal");
      exitMockExam(false);
    });
    openModal("mockModal");
  }

  function exitMockExam(askConfirm = true) {
    if (askConfirm && mockExam && !mockExam.finished) {
      if (!confirm("确定要退出当前模拟考试吗？当前答卷不会被保存。")) return;
    }
    if (mockExam) {
      clearInterval(mockExam.timerId);
      mockExam = null;
    }
    $("mockBanner").classList.add("hidden");
    $("examTimer").classList.add("hidden");
    switchCategory(currentCat, false);
  }

  // ================= Random Quick Sprint Mode =================
  function pickQuestionsForQuick(type, count, preferUnanswered) {
    if (count <= 0) return [];
    const pool = ALL_QUESTIONS.filter((q) => q.type === type);
    if (!preferUnanswered) {
      return shuffle(pool).slice(0, count);
    }
    const un = shuffle(pool.filter((q) => !state.records[q.id]));
    if (un.length >= count) return un.slice(0, count);
    const done = shuffle(pool.filter((q) => state.records[q.id]));
    return [...un, ...done.slice(0, count - un.length)];
  }

  function openQuickConfigModal() {
    if (mockExam && !mockExam.finished) {
      showToast("请先交卷或退出当前模拟考");
      return;
    }
    if (mockExam) exitMockExam(false);

    const lastCfg = (quickSession && quickSession.config) || {
      tfCnt: 20,
      scCnt: 20,
      mcCnt: 10,
      preferUnanswered: true,
      mixTypes: true,
    };

    $("mockModalTitle").textContent = "⚡ 随机快刷设置";
    $("mockModalBody").innerHTML = `
      <p class="muted-text">像模拟考一样自由抽题组卷，但<strong>每写完一题立刻出答案和解析</strong>，同时自动计入刷题进度和错题本！</p>
      <div class="quick-presets">
        <button class="btn btn-secondary btn-sm" type="button" data-qpreset="8,8,4">20 题小刷</button>
        <button class="btn btn-secondary btn-sm" type="button" data-qpreset="20,20,10">50 题标准</button>
        <button class="btn btn-secondary btn-sm" type="button" data-qpreset="40,40,20">100 题冲刺</button>
      </div>
      <div class="mock-form-row"><span>判断题数量</span><input type="number" id="quickTfCnt" value="${lastCfg.tfCnt}" min="0" max="200" /></div>
      <div class="mock-form-row"><span>单选题数量</span><input type="number" id="quickScCnt" value="${lastCfg.scCnt}" min="0" max="200" /></div>
      <div class="mock-form-row"><span>多选题数量</span><input type="number" id="quickMcCnt" value="${lastCfg.mcCnt}" min="0" max="200" /></div>
      <label class="toggle-row" style="margin-top:8px;">
        <span>优先抽取未做过的题</span>
        <input type="checkbox" id="quickPreferUnanswered" ${lastCfg.preferUnanswered ? "checked" : ""} />
      </label>
      <label class="toggle-row">
        <span>打乱题型顺序（完全随机）</span>
        <input type="checkbox" id="quickMixTypes" ${lastCfg.mixTypes ? "checked" : ""} />
      </label>
      <div style="margin-top:16px; display:flex; justify-content:flex-end; gap:8px;">
        <button class="btn btn-secondary" data-close="mockModal">取消</button>
        <button class="btn btn-primary" id="btnStartQuick">开始随机快刷</button>
      </div>
    `;

    $("mockModalBody").querySelectorAll("[data-qpreset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [tf, sc, mc] = btn.dataset.qpreset.split(",");
        $("quickTfCnt").value = tf;
        $("quickScCnt").value = sc;
        $("quickMcCnt").value = mc;
      });
    });

    $("btnStartQuick").addEventListener("click", () => {
      const cfg = {
        tfCnt: Math.max(0, parseInt($("quickTfCnt").value, 10) || 0),
        scCnt: Math.max(0, parseInt($("quickScCnt").value, 10) || 0),
        mcCnt: Math.max(0, parseInt($("quickMcCnt").value, 10) || 0),
        preferUnanswered: $("quickPreferUnanswered").checked,
        mixTypes: $("quickMixTypes").checked,
      };
      startQuickSession(cfg);
    });
    openModal("mockModal");
  }

  function startQuickSession(cfg) {
    let qs = [
      ...pickQuestionsForQuick("tf", cfg.tfCnt, cfg.preferUnanswered),
      ...pickQuestionsForQuick("single", cfg.scCnt, cfg.preferUnanswered),
      ...pickQuestionsForQuick("multi", cfg.mcCnt, cfg.preferUnanswered),
    ];
    if (!qs.length) {
      showToast("请至少选择 1 道题");
      return;
    }
    if (cfg.mixTypes) {
      qs = shuffle(qs);
    }

    closeModal("mockModal");
    quickSession = {
      questions: qs,
      answers: {},
      config: cfg,
    };
    $("quickBanner").classList.remove("hidden");
    currentIndex = 0;
    multiDraft.clear();
    peekedIds.clear();
    renderCurrentQuestion();
    showToast(`⚡ 随机快刷开始，共 ${qs.length} 题（写一题出一答案）！`);
  }

  function finishQuickSession() {
    if (!quickSession) return;
    const total = quickSession.questions.length;
    const ansEntries = Object.values(quickSession.answers);
    const done = ansEntries.length;
    const correct = ansEntries.filter((a) => a.isCorrect).length;
    const wrong = done - correct;
    const pct = done ? Math.round((correct / done) * 100) : 0;
    const cfg = quickSession.config;

    $("mockModalTitle").textContent = "⚡ 随机快刷本轮总结";
    $("mockModalBody").innerHTML = `
      <div class="mock-score-hero">
        <div class="mock-score-num">${pct}%</div>
        <div>已答 ${done} / ${total} 题 · 答对 ${correct} 题 · 答错 ${wrong} 题</div>
      </div>
      <p class="muted-text">本轮作答记录已自动保存，做错的题目已收入「错题本」。</p>
      <div style="margin-top:16px; display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-secondary" data-close="mockModal">继续看本轮</button>
        <button class="btn btn-secondary" id="btnQuickExitAfter">退出快刷</button>
        <button class="btn btn-primary" id="btnQuickAgain">⚡ 再刷一组</button>
      </div>
    `;
    $("btnQuickExitAfter").addEventListener("click", () => {
      closeModal("mockModal");
      exitQuickSession(false, true);
    });
    $("btnQuickAgain").addEventListener("click", () => {
      startQuickSession(cfg);
    });
    openModal("mockModal");
  }

  function exitQuickSession(askConfirm = true, reloadCat = true) {
    if (askConfirm && quickSession) {
      const done = Object.keys(quickSession.answers).length;
      if (done > 0 && done < quickSession.questions.length) {
        if (!confirm("确定要退出本轮随机快刷吗？（已答题目进度已自动保存）")) return;
      }
    }
    quickSession = null;
    $("quickBanner").classList.add("hidden");
    if (reloadCat) {
      switchCategory(currentCat, false);
    }
  }

  // Modal helpers
  function formatCorrectAnswerText(q) {
    if (q.type === "tf") return q.answer === "√" ? "正确 (√)" : "错误 (×)";
    const parts = q.answer.split("").map((k) => `${k}. ${(q.options && q.options[k]) || ""}`);
    return `${q.answer}（${parts.join("；")}）`;
  }

  function getFrequentMistakes() {
    const idSet = new Set(state.wrongBook);
    for (const [id, rec] of Object.entries(state.records)) {
      if (rec && ((rec.wrongCount || 0) > 0 || !rec.isCorrect)) {
        idSet.add(id);
      }
    }
    const items = [];
    idSet.forEach((id) => {
      const q = QUESTION_MAP.get(id);
      if (!q) return;
      const rec = state.records[id] || {};
      const wrongCount = Math.max(rec.wrongCount || 0, state.wrongBook.includes(id) ? 1 : 0);
      items.push({ q, wrongCount, updatedAt: rec.updatedAt || 0 });
    });
    items.sort((a, b) => b.wrongCount - a.wrongCount || b.updatedAt - a.updatedAt);
    return items;
  }

  function renderFrequentMistakes() {
    const items = getFrequentMistakes();
    $("cnt-freq-wrong").textContent = items.length;
    const listEl = $("mistakesList");
    const summaryEl = $("mistakesSummaryText");

    if (!items.length) {
      summaryEl.textContent = "目前还没有做错的题目，继续刷题后这里会自动为你归纳高频易错点！";
      listEl.innerHTML = `<div class="empty-state" style="padding:28px 12px;"><div class="empty-icon">🌟</div><p>暂无错题记录，刷题中答错的题目会自动按出错次数汇总到这里。</p></div>`;
      return;
    }

    const tfC = items.filter((i) => i.q.type === "tf").length;
    const scC = items.filter((i) => i.q.type === "single").length;
    const mcC = items.filter((i) => i.q.type === "multi").length;
    const multiWrong = items.filter((i) => i.wrongCount >= 2).length;
    summaryEl.textContent = `共 ${items.length} 道错题（判断 ${tfC} · 单选 ${scC} · 多选 ${mcC}${multiWrong ? ` · 反复错 ${multiWrong} 题` : ""}），按出错次数从高到低排列：`;

    listEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    items.slice(0, 80).forEach((item) => {
      const { q, wrongCount } = item;
      const card = document.createElement("div");
      card.className = "mistake-card";
      const note = state.notes[q.id];
      card.innerHTML = `
        <div class="mistake-card-head">
          <div class="mistake-meta">
            <span class="q-type-tag type-${q.type}">${TYPE_LABELS[q.type]}</span>
            <span class="q-orig-num">#${q.num}</span>
            <span class="wrong-count-pill">错 ${wrongCount} 次</span>
          </div>
          <button class="btn btn-ghost btn-sm js-jump-mistake">去重刷 →</button>
        </div>
        <div class="mistake-stem">${escapeHtml(q.question)}</div>
        <div class="mistake-ans">✅ 正确答案：${escapeHtml(formatCorrectAnswerText(q))}</div>
        <div class="mistake-exp">💡 ${escapeHtml(q.explanation || "暂无解析")}</div>
        ${note ? `<div class="mistake-note">📌 我的笔记：${escapeHtml(note)}</div>` : ""}
      `;
      card.querySelector(".js-jump-mistake").addEventListener("click", () => {
        closeModal("notesModal");
        if (mockExam && !mockExam.finished) {
          showToast("模拟考期间无法跳转题库");
          return;
        }
        if (mockExam) exitMockExam(false);
        if (quickSession) exitQuickSession(false, false);
        state.settings.onlyUnanswered = false;
        updateOnlyUnansweredUI();
        currentTopic = "all";
        state.lastTopic = "all";
        currentCat = "all";
        currentMode = currentMode === "random" ? "practice" : currentMode;
        currentList = ALL_QUESTIONS.slice();
        currentIndex = currentList.findIndex((x) => x.id === q.id);
        document.querySelectorAll("#categoryTabs .tab-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.cat === "all")
        );
        document.querySelectorAll("#modeSwitch .seg-btn").forEach((b) =>
          b.classList.toggle("active", b.dataset.mode === currentMode)
        );
        updateTopicFilterOptions();
        renderCurrentQuestion({ persist: false });
      });
      frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  function switchNotesTab(tab) {
    document.querySelectorAll("#notesTabs .sync-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.ntab === tab);
    });
    $("notesPanelMnemonics").classList.toggle("hidden", tab !== "mnemonics");
    $("notesPanelMistakes").classList.toggle("hidden", tab !== "mistakes");
    if (tab === "mistakes") {
      renderFrequentMistakes();
    }
  }

  function openNotesModal() {
    renderFrequentMistakes();
    openModal("notesModal");
  }

  function openModal(id) {
    $(id).classList.remove("hidden");
  }
  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightText(text, kw) {
    const safe = escapeHtml(text);
    const escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escapedKw})`, "gi"), "<mark>$1</mark>");
  }

  // Event Bindings
  function bindEvents() {
    // Category tabs
    $("categoryTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (btn) switchCategory(btn.dataset.cat);
    });

    // Mode switch
    $("modeSwitch").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (btn) switchMode(btn.dataset.mode);
    });

    // Topic filter
    $("topicFilter").addEventListener("change", (e) => {
      if (mockExam && !mockExam.finished) {
        showToast("模拟考试期间无法切换专题");
        e.target.value = currentTopic;
        return;
      }
      currentTopic = e.target.value || "all";
      state.lastTopic = currentTopic;
      saveState();
      switchCategory(currentCat, true);
      if (currentTopic !== "all") showToast(`已筛选专题：${currentTopic}`);
    });

    // Only unanswered filter toggle
    $("btnOnlyUnanswered").addEventListener("click", () => {
      if (mockExam && !mockExam.finished) {
        showToast("模拟考试期间无法切换筛选");
        return;
      }
      state.settings.onlyUnanswered = !state.settings.onlyUnanswered;
      saveState();
      updateOnlyUnansweredUI();
      if (currentCat === "unanswered" && !state.settings.onlyUnanswered) {
        switchCategory("all", false);
      } else {
        switchCategory(currentCat, true);
      }
      showToast(state.settings.onlyUnanswered ? "已开启：只看当前题型的未做题目" : "已关闭：显示当前题型的全部题目");
    });

    // Navigation (desktop + mobile bottom bar)
    $("btnPrev").addEventListener("click", goPrev);
    $("btnNext").addEventListener("click", goNext);
    $("btnMobilePrev").addEventListener("click", goPrev);
    $("btnMobileNext").addEventListener("click", goNext);
    $("btnMobileSheet").addEventListener("click", openSheetModal);
    $("btnBackAll").addEventListener("click", () => {
      state.settings.onlyUnanswered = false;
      currentTopic = "all";
      state.lastTopic = "all";
      updateOnlyUnansweredUI();
      switchCategory("all");
    });

    // Similar questions collapsible toggle
    $("btnToggleSimilar").addEventListener("click", () => {
      const listEl = $("similarList");
      const isHidden = listEl.classList.toggle("hidden");
      $("similarArrow").textContent = isHidden ? "▾" : "▴";
    });

    // Mobile swipe gestures on question card (left = next, right = prev)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;
    let touchIgnore = false;
    $("questionCard").addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) {
          touchIgnore = true;
          return;
        }
        const tag = (e.target && e.target.tagName) || "";
        touchIgnore = tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT";
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
      },
      { passive: true }
    );
    $("questionCard").addEventListener(
      "touchend",
      (e) => {
        if (touchIgnore || !e.changedTouches || e.changedTouches.length !== 1) return;
        const dt = Date.now() - touchStartTime;
        if (dt > 600) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          if (dx < 0) goNext();
          else goPrev();
        }
      },
      { passive: true }
    );

    // Multi-choice confirm
    $("btnConfirmMulti").addEventListener("click", () => {
      const list = getActiveList();
      const q = list[currentIndex];
      if (!q || multiDraft.size === 0) return;
      submitAnswer(q, Array.from(multiDraft).sort().join(""));
    });

    // Peek & Redo
    $("btnPeek").addEventListener("click", () => {
      const q = getActiveList()[currentIndex];
      if (!q) return;
      peekedIds.add(q.id);
      renderCurrentQuestion();
    });

    $("btnRedo").addEventListener("click", () => {
      const q = getActiveList()[currentIndex];
      if (!q) return;
      if (quickSession) {
        delete quickSession.answers[q.id];
      } else {
        redoIds.add(q.id);
        saveRedoIds();
      }
      peekedIds.delete(q.id);
      multiDraft.clear();
      renderCurrentQuestion();
    });

    // Star & Remove wrong
    $("btnStar").addEventListener("click", () => {
      const list = getActiveList();
      const q = list[currentIndex];
      if (!q) return;
      const idx = state.stars.indexOf(q.id);
      if (idx >= 0) {
        state.stars.splice(idx, 1);
        showToast("已取消收藏");
      } else {
        state.stars.unshift(q.id);
        showToast("已加入收藏夹 ★");
      }
      saveState();
      renderCurrentQuestion();
    });

    $("btnRemoveWrong").addEventListener("click", () => {
      const q = getActiveList()[currentIndex];
      if (!q) return;
      state.wrongBook = state.wrongBook.filter((id) => id !== q.id);
      delete state.wrongStreaks[q.id];
      saveState();
      showToast("已从错题本移除");
      if (!quickSession && currentCat === "wrong") {
        currentList = getQuestionsByCategory("wrong");
        currentIndex = Math.min(currentIndex, Math.max(0, currentList.length - 1));
      }
      renderCurrentQuestion();
    });

    // User note auto-save
    let noteTimer = null;
    $("userNoteInput").addEventListener("input", (e) => {
      const list = getActiveList();
      const q = list[currentIndex];
      if (!q) return;
      const val = e.target.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        if (val.trim()) state.notes[q.id] = val;
        else delete state.notes[q.id];
        saveState();
        $("noteSavedTip").textContent = "已自动保存 ✓";
      }, 300);
    });

    // Topbar & Modals
    $("btnSync").addEventListener("click", () => {
      refreshSyncModalUI();
      openModal("syncModal");
    });
    $("syncProviderTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".sync-tab");
      if (btn) setSyncProviderTab(btn.dataset.provider);
    });

    $("btnConnectGist").addEventListener("click", async () => {
      const token = $("inputGistToken").value.trim();
      const manualId = $("inputGistId").value.trim();
      if (!token) {
        showToast("请先粘贴 GitHub Token");
        return;
      }
      const btn = $("btnConnectGist");
      btn.disabled = true;
      btn.textContent = "正在连接...";
      try {
        const gistId = await findOrCreateGist(token, manualId);
        syncConfig = {
          provider: "gist",
          token,
          gistId,
          cfCode: "",
          lastSyncedAt: 0,
        };
        saveSyncConfig();
        $("inputGistId").value = gistId;
        await runSync("smart", false);
      } catch (err) {
        showToast(err.message || "连接失败，请检查 Token 权限");
      } finally {
        btn.disabled = false;
        btn.textContent = "连接并开启自动同步";
      }
    });

    $("btnConnectCf").addEventListener("click", async () => {
      const code = $("inputCfCode").value.trim();
      if (code.length < 6) {
        showToast("口令请至少输入 6 位字符");
        return;
      }
      syncConfig = {
        provider: "cf",
        token: "",
        gistId: "",
        cfCode: code,
        lastSyncedAt: 0,
      };
      saveSyncConfig();
      await runSync("smart", false);
    });

    $("btnSyncNow").addEventListener("click", () => runSync("smart", false));
    $("btnPullCloud").addEventListener("click", () => {
      if (!confirm("确定用云端进度覆盖当前设备的本地进度吗？")) return;
      runSync("pull", false);
    });
    $("btnPushCloud").addEventListener("click", () => {
      if (!confirm("确定用当前设备的本地进度覆盖云端记录吗？")) return;
      runSync("push", false);
    });
    $("btnCopySyncLink").addEventListener("click", async () => {
      if (location.protocol === "file:") {
        showToast("本地双击打开无法生成手机链接，请先部署到在线网址后复制");
        return;
      }
      const payload =
        syncConfig.provider === "gist"
          ? { provider: "gist", token: syncConfig.token, gistId: syncConfig.gistId }
          : { provider: "cf", cfCode: syncConfig.cfCode };
      const url = `${location.origin}${location.pathname}#sync=${encodeURIComponent(encodeSyncPayload(payload))}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast("已复制！发到微信“文件传输助手”点开即可同步");
      } catch {
        prompt("请手动复制下方同步链接（勿发给陌生人）：", url);
      }
    });
    $("btnDisconnectSync").addEventListener("click", () => {
      if (!confirm("确定退出云端同步吗？本地已保存的刷题进度不会丢失。")) return;
      syncConfig = { provider: "", token: "", gistId: "", cfCode: "", lastSyncedAt: 0 };
      saveSyncConfig();
      syncStatus = "idle";
      updateSyncIndicator();
      refreshSyncModalUI();
      showToast("已关闭云端同步");
    });

    $("btnSheet").addEventListener("click", openSheetModal);
    if ($("btnRedoSheet")) $("btnRedoSheet").addEventListener("click", () => redoCurrentSheet(false));
    if ($("btnResetSheet")) $("btnResetSheet").addEventListener("click", () => redoCurrentSheet(true));
    $("btnStats").addEventListener("click", openStatsModal);
    $("btnQuick").addEventListener("click", openQuickConfigModal);
    $("btnMock").addEventListener("click", openMockConfigModal);
    $("btnNotes").addEventListener("click", openNotesModal);
    $("notesTabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".sync-tab");
      if (btn) switchNotesTab(btn.dataset.ntab);
    });
    $("notesSearchInput").addEventListener("input", (e) => {
      const kw = e.target.value.trim().toLowerCase();
      document.querySelectorAll("#mnemonicsList .cheat-card").forEach((card) => {
        const match = !kw || card.textContent.toLowerCase().includes(kw);
        card.classList.toggle("hidden", !match);
      });
    });
    $("btnSprintMistakes").addEventListener("click", () => {
      const items = getFrequentMistakes();
      if (!items.length) {
        showToast("目前还没有错题记录，先去刷题吧！");
        return;
      }
      if (mockExam && !mockExam.finished) {
        showToast("请先结束当前模拟考");
        return;
      }
      if (mockExam) exitMockExam(false);
      const picked = items.slice(0, 30).map((it) => it.q);
      closeModal("notesModal");
      quickSession = {
        questions: picked,
        answers: {},
        config: { tfCnt: 20, scCnt: 20, mcCnt: 10, preferUnanswered: true, mixTypes: true },
      };
      $("quickBanner").classList.remove("hidden");
      currentIndex = 0;
      multiDraft.clear();
      peekedIds.clear();
      renderCurrentQuestion();
      showToast(`⚡ 已开启高频错题专刷（共 ${picked.length} 题）！`);
    });
    $("btnCopyMistakes").addEventListener("click", async () => {
      const items = getFrequentMistakes();
      if (!items.length) {
        showToast("目前还没有错题可复制");
        return;
      }
      const lines = items.slice(0, 50).map((it, i) => {
        const ansDetail = formatCorrectAnswerText(it.q);
        const noteStr = state.notes[it.q.id] ? `\n   笔记：${state.notes[it.q.id]}` : "";
        return `${i + 1}. [${TYPE_LABELS[it.q.type]} #${it.q.num} · 错${it.wrongCount}次] ${it.q.question}\n   答案：${ansDetail}\n   解析：${it.q.explanation || "无"}${noteStr}`;
      });
      const text = `【实验动物学高频错题速记（前 ${Math.min(50, items.length)} 题）】\n\n` + lines.join("\n\n");
      try {
        await navigator.clipboard.writeText(text);
        showToast("已复制高频错题速记文本，可直接粘贴到备忘录！");
      } catch {
        prompt("请手动复制下方速记文本：", text.slice(0, 2000));
      }
    });
    $("btnSearch").addEventListener("click", () => {
      openModal("searchModal");
      setTimeout(() => $("searchInput").focus(), 50);
    });
    $("searchInput").addEventListener("input", (e) => renderSearchResults(e.target.value));

    $("btnTheme").addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    $("btnSubmitMock").addEventListener("click", () => submitMockExam(false));
    $("btnExitMock").addEventListener("click", () => exitMockExam(true));
    $("btnFinishQuick").addEventListener("click", finishQuickSession);
    $("btnExitQuick").addEventListener("click", () => exitQuickSession(true, true));

    // Close modals via close btn or backdrop
    document.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-close]");
      if (closeBtn) closeModal(closeBtn.dataset.close);
      if (e.target.classList.contains("modal-backdrop")) {
        e.target.classList.add("hidden");
      }
    });

    // Settings toggles
    $("fontSizeSwitch").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn || !btn.dataset.fsize) return;
      state.settings.fontSize = btn.dataset.fsize;
      saveState();
      applyFontSize();
    });
    $("optAutoNext").addEventListener("change", (e) => {
      state.settings.autoNext = e.target.checked;
      saveState();
    });
    $("optWrongRemoveStreak").addEventListener("change", (e) => {
      const val = Math.max(0, Math.min(3, parseInt(e.target.value, 10) || 0));
      state.settings.wrongRemoveStreak = val;
      state.settings.autoRemoveWrong = val > 0;
      saveState();
      renderCurrentQuestion({ persist: false });
    });

    // Export / Import JSON
    $("btnExport").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `实验动物学刷题进度_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("进度已导出为 JSON 文件");
    });

    $("inputImport").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!imported || typeof imported !== "object" || !imported.records) {
            throw new Error("无效的进度文件");
          }
          state = normalizeState(imported);
          saveState();
          applyTheme();
          applyFontSize();
          closeModal("statsModal");
          currentTopic = state.lastTopic || "all";
          switchCategory(state.lastCat || "all");
          showToast("进度导入成功！");
        } catch (err) {
          alert("导入失败：文件格式不正确。");
        }
      };
      reader.readAsText(file, "UTF-8");
      e.target.value = "";
    });

    // Reset buttons
    $("btnResetCurrent").addEventListener("click", () => {
      if (!confirm("确定清空当前分类下所有题目的作答记录吗？")) return;
      const qs = getQuestionsByCategory(currentCat);
      qs.forEach((q) => {
        delete state.records[q.id];
        redoIds.delete(q.id);
      });
      saveRedoIds();
      state.positions[currentCat] = 0;
      saveState({ forcePush: true });
      closeModal("statsModal");
      switchCategory(currentCat, true);
      showToast("已重置当前分类作答记录");
    });

    $("btnResetAll").addEventListener("click", () => {
      if (!confirm("确定清空全部刷题进度、错题本、收藏夹和笔记吗？此操作不可恢复！")) return;
      state = createDefaultState();
      redoIds.clear();
      saveRedoIds();
      saveState({ forcePush: true });
      applyTheme();
      closeModal("statsModal");
      switchCategory("all", true);
      showToast("已清空全部进度");
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openModal("searchModal");
        setTimeout(() => $("searchInput").focus(), 50);
        return;
      }
      // Ignore if any modal open
      if (document.querySelector(".modal-backdrop:not(.hidden)")) {
        if (e.key === "Escape") {
          document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
        }
        return;
      }

      const list = getActiveList();
      const q = list[currentIndex];
      if (!q) return;

      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key.toLowerCase() === "s") {
        $("btnStar").click();
      } else if (e.key === "Enter") {
        if (q.type === "multi" && !$("multiSubmitRow").classList.contains("hidden") && multiDraft.size > 0) {
          $("btnConfirmMulti").click();
        } else {
          goNext();
        }
      } else {
        const record = getDisplayedRecord(q.id);
        if (record || (!mockExam && !quickSession && currentMode === "recite")) return;
        const k = e.key.toUpperCase();
        if (q.type === "tf") {
          if (k === "1" || k === "T" || k === "Y") handleOptionClick(q, "√");
          if (k === "2" || k === "F" || k === "N") handleOptionClick(q, "×");
        } else {
          const mapNum = { "1": "A", "2": "B", "3": "C", "4": "D", "5": "E" };
          const optKey = mapNum[k] || k;
          if (q.options && q.options[optKey]) {
            handleOptionClick(q, optKey);
          }
        }
      }
    });
  }

  // Auto sync when tab regains focus (with 15s cooldown to avoid excessive requests)
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && isSyncConfigured()) {
      const elapsed = Date.now() - (syncConfig.lastSyncedAt || 0);
      if (elapsed > 15000) {
        runSync("smart", true);
      }
    }
  });

  // Init
  const importedFromLink = tryImportSyncFromHash();
  applyTheme();
  applyFontSize();
  bindEvents();
  updateSyncIndicator();
  document.querySelectorAll("#modeSwitch .seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === currentMode);
  });
  switchCategory(currentCat, false, { persist: false });
  if (isSyncConfigured()) {
    runSync("smart", !importedFromLink);
  }
})();
