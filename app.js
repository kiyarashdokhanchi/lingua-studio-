/* ==========================================================================
   Lingua Studio PWA — Android & Desktop Language Trainer
   Modules: Tactics for Listening (3 Vols), Daily News, Songs (LRCLIB),
            Movies (.srt Pre-Watch), Unified AnkiDroid CSV Deck
   100% Free APIs & Local Storage (localStorage + IndexedDB)
   ========================================================================== */

(() => {
  "use strict";

  // ====== Tactics for Listening 3-Volume Syllabus (24 Units Each) ======
  const TACTICS_SYLLABUS = {
    basic: [
      "Names and Titles", "Describing People", "Clothes", "Time", "Dates", "Jobs",
      "Favorites", "Sports and Exercise", "Locations", "The Family", "Entertainment", "Prices",
      "Restaurants", "Small Talk", "Vacations", "Apartment Living", "Movies", "The Weather",
      "Shopping", "Describing Things", "Directions", "People We Know", "Places", "Health"
    ],
    developing: [
      "The Weekend", "City Transportation", "Neighbors", "Celebrations", "Restaurants", "Gifts",
      "Air Travel", "Mishaps", "Jobs", "Keeping Fit", "Invitations", "Small Talk",
      "Hobbies and Pastimes", "Shopping Problems", "Hotel Services", "Movies", "Fears", "Phone Messages",
      "Touring a City", "Airports", "Hotels", "Traffic", "Roommates", "Travel"
    ],
    expanding: [
      "Small Talk", "Plans", "Successful Businesses", "Apologies and Excuses", "Character Traits", "Travel",
      "Housing", "Can You Believe It?", "Friendship", "Television", "Cities", "Urban Life",
      "Special Days", "Fashion", "Preferences", "Phone Messages", "Past Events", "Vacations",
      "The News", "Opinions", "Famous People", "Food and Nutrition", "Predicaments", "Global Issues"
    ]
  };

  // Built-in offline starter news articles (instant fallback if offline / proxy blocked)
  const OFFLINE_STARTER_NEWS = [
    {
      id: "starter_1",
      category: "voa",
      source: "VOA Learning English (Offline Starter)",
      date: "Today",
      title: "How Listening to Short Daily Stories Builds Real English Fluency",
      paragraphs: [
        "Language researchers have found that listening to English for just twenty minutes every day helps learners recognize natural speech patterns much faster than memorizing long grammar charts.",
        "When native speakers talk at normal speed, they often link words together and drop certain sounds. For example, 'going to' frequently sounds like 'gonna', and 'want to' turns into 'wanna'.",
        "Experts recommend listening to a short audio track twice before checking the transcript. On the first pass, focus only on the main idea. On the second pass, replay tricky sentences and save useful phrases instead of isolated single words."
      ]
    },
    {
      id: "starter_2",
      category: "tech",
      source: "Tech Daily (Offline Starter)",
      date: "Today",
      title: "Why Companies Are Looking for Junior Data Analysts Who Understand Business Problems",
      paragraphs: [
        "Across banking, retail, and healthcare, organizations collect millions of records every hour, yet many teams still struggle to turn raw numbers into clear decisions.",
        "Hiring managers say that knowing SQL queries and dashboard tools is only half the job. Candidates who stand out are able to clean messy tables, spot missing values, and explain their findings in plain language.",
        "Building two or three end-to-end portfolio projects that answer realistic business questions often carries more weight in interviews than listing ten online certificates."
      ]
    },
    {
      id: "starter_3",
      category: "science",
      source: "Science Brief (Offline Starter)",
      date: "Today",
      title: "Spaced Repetition: The Memory Trick That Cuts Study Time in Half",
      paragraphs: [
        "Most students forget nearly seventy percent of new vocabulary within forty-eight hours if they only read their notes once. Psychologists call this sharp drop the forgetting curve.",
        "Spaced repetition software fights this drop by showing each flashcard right before your brain is about to forget it. Each time you successfully recall a phrase, the interval before the next review grows longer.",
        "Combining short audio clips or real movie sentences with spaced repetition makes recall even stronger because your brain links the meaning to a memorable context."
      ]
    }
  ];

  // ====== Persistent State (localStorage) ======
  const STORAGE_KEY = "lingua_studio_pwa_state_v1";
  const DEFAULT_STATE = {
    settings: {
      level: "A2",
      tacticsDailyLock: true,
      geminiKeys: ""
    },
    stats: {
      streak: 0,
      lastStudyDate: ""
    },
    tactics: {
      volume: "basic",
      activeUnit: 1,
      startDate: todayISO(),
      extraUnlocked: 0,
      completed: {},   // "basic_1": true
      lessons: {},     // "basic_1": { vocab, traps, guide, transcript }
      chats: {},       // "basic_1": [{ role, text, model }]
      tracksMeta: {}   // "basic_1": [{ id, name, type, size }]
    },
    news: {
      category: "voa",
      cachedByCat: {},
      lessons: {}      // articleId: { summaryFa, expressions, grammarNotes, quiz }
    },
    songs: {
      lastSong: null,
      analyses: {}
    },
    anki: []           // [{ id, front, back, example, source, tag, savedAt }]
  };

  let state = loadState();

  // Runtime state
  let deferredInstallPrompt = null;
  let activeTrackId = "";
  let activeTrackBlob = null;
  let activeBookPhotoDataUrl = "";
  let loopPointA = null;
  let loopPointB = null;
  let activeNewsArticle = null;
  let currentSong = null;        // { title, artist, plainLyrics, syncedLines: [{time, text}] }
  let currentSongLineIdx = -1;
  let movieCues = [];            // [{ start, end, text }]
  let movieFileName = "";
  let currentMovieCueIdx = -1;
  let ankiFilterSrc = "all";

  // Word bottom sheet runtime
  let sheetCurrentWord = "";
  let sheetCurrentContext = "";
  let sheetCurrentSource = "news";
  let sheetCurrentTag = "Lingua::General";
  const wordCache = new Map();
  const sentenceCache = new Map();

  // ====== IndexedDB for Persistent MP3 Audio & Book Photos on Android ======
  const IDB_NAME = "LinguaStudioMediaDB";
  const IDB_STORE = "media";
  let idbPromise = null;

  function openMediaDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return idbPromise;
  }

  async function idbPut(key, val) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGet(key) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDelete(key) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // ====== Utilities ======
  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function diffDaysISO(startISO, endISO) {
    const a = new Date(startISO + "T12:00:00");
    const b = new Date(endISO + "T12:00:00");
    return Math.round((b - a) / 86400000);
  }

  function addCalendarDays(isoStr, days) {
    const d = new Date(isoStr + "T12:00:00");
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function timeStrToSec(ts) {
    const cleaned = String(ts || "").trim().replace(",", ".");
    const parts = cleaned.split(":").map(Number);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return 0;
  }

  function renderMd(text) {
    let s = escapeHtml(text || "");
    s = s.replace(/`([^`]+)`/g, `<code style="direction:ltr;unicode-bidi:isolate;background:rgba(0,0,0,0.35);padding:1px 5px;border-radius:4px;color:#6ee7b7;font-family:Consolas,monospace;font-size:12px;">$1</code>`);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    return s.replace(/\n/g, "<br>");
  }

  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_STATE.settings, parsed.settings || {}),
        stats: Object.assign({}, DEFAULT_STATE.stats, parsed.stats || {}),
        tactics: Object.assign({}, DEFAULT_STATE.tactics, parsed.tactics || {}),
        news: Object.assign({}, DEFAULT_STATE.news, parsed.news || {}),
        songs: Object.assign({}, DEFAULT_STATE.songs, parsed.songs || {}),
        anki: Array.isArray(parsed.anki) ? parsed.anki : []
      };
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast("حافظه مرورگر پر شده — از Anki خروجی بگیر");
    }
  }

  function bumpStreak() {
    const today = todayISO();
    if (state.stats.lastStudyDate === today) return;
    const yesterday = addCalendarDays(today, -1);
    state.stats.streak = state.stats.lastStudyDate === yesterday ? (state.stats.streak || 0) + 1 : 1;
    state.stats.lastStudyDate = today;
    saveState();
    updateTopBadges();
  }

  function updateTopBadges() {
    document.getElementById("streakPill").textContent = `🔥 ${state.stats.streak || 0} روز`;
    document.getElementById("navAnkiCount").textContent = state.anki.length;
    document.getElementById("ankiTotalBadge").textContent = `${state.anki.length} کارت`;
  }

  function isSavedInAnki(term) {
    const low = String(term || "").trim().toLowerCase();
    return state.anki.some(c => c.front.trim().toLowerCase() === low);
  }

  function addCardToAnki({ front, back, example = "", source = "tactics", tag = "Lingua::General" }) {
    const f = String(front || "").trim();
    const b = String(back || "").trim();
    if (!f || !b) return false;
    const idx = state.anki.findIndex(c => c.front.trim().toLowerCase() === f.toLowerCase());
    const card = {
      id: idx >= 0 ? state.anki[idx].id : "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      front: f,
      back: b,
      example: String(example || "").trim(),
      source,
      tag: String(tag || "Lingua::General").replace(/\s+/g, "_"),
      savedAt: new Date().toISOString()
    };
    if (idx >= 0) state.anki[idx] = card;
    else state.anki.unshift(card);
    saveState();
    updateTopBadges();
    renderAnkiList();
    return true;
  }

  function speakEnglish(text) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const res = String(r.result || "");
        resolve(res.includes(",") ? res.split(",")[1] : res);
      };
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  }

  function compressImageFile(file, maxDim = 1280) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = e => { URL.revokeObjectURL(url); reject(e); };
      img.src = url;
    });
  }

  // ====== Free Instant Dictionary (Google Free + MyMemory Fallback — 0 Gemini Quota!) ======
  async function translateGoogleFree(text, isWord) {
    const dt = isWord ? "&dt=t&dt=bd" : "&dt=t";
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa${dt}&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const main = (data[0] || []).map(p => p[0]).filter(Boolean).join("").trim();
    const alts = [];
    if (isWord && Array.isArray(data[1])) {
      for (const grp of data[1]) {
        const pos = grp[0] || "";
        const terms = (grp[1] || []).slice(0, 4).join("، ");
        if (terms) alts.push(pos ? `${pos}: ${terms}` : terms);
      }
    }
    return { main, alts };
  }

  async function translateMyMemory(text) {
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|fa`);
    const data = await res.json();
    return { main: (data?.responseData?.translatedText || "").trim(), alts: [] };
  }

  async function lookupWord(word) {
    const k = word.toLowerCase();
    if (wordCache.has(k)) return wordCache.get(k);
    try {
      const r = await translateGoogleFree(word, true);
      if (r.main) { wordCache.set(k, r); return r; }
    } catch (_) {}
    const fb = await translateMyMemory(word);
    wordCache.set(k, fb);
    return fb;
  }

  async function lookupParagraph(text) {
    if (sentenceCache.has(text)) return sentenceCache.get(text);
    try {
      const r = await translateGoogleFree(text, false);
      if (r.main) { sentenceCache.set(text, r.main); return r.main; }
    } catch (_) {}
    const fb = await translateMyMemory(text);
    sentenceCache.set(text, fb.main);
    return fb.main;
  }

  // Tokenize English text into tappable spans
  function buildTappableHtml(text, source, tag) {
    const parts = String(text || "").split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g);
    return parts.map(part => {
      if (!part) return "";
      if (/^[A-Za-z]+(?:['’-][A-Za-z]+)*$/.test(part)) {
        const savedCls = isSavedInAnki(part) ? " saved" : "";
        return `<span class="w-tok${savedCls}" data-w="${escapeHtml(part)}" data-src="${escapeHtml(source)}" data-tag="${escapeHtml(tag)}">${escapeHtml(part)}</span>`;
      }
      return escapeHtml(part);
    }).join("");
  }

  // Bottom Sheet Word Lookup
  const wordSheetBackdrop = document.getElementById("wordSheetBackdrop");
  const sheetWordEl = document.getElementById("sheetWord");
  const sheetMeaningEl = document.getElementById("sheetMeaning");
  const sheetAltsEl = document.getElementById("sheetAlts");
  const sheetContextEl = document.getElementById("sheetContext");
  const sheetEditMeaning = document.getElementById("sheetEditMeaning");
  const sheetSaveAnkiBtn = document.getElementById("sheetSaveAnkiBtn");

  async function openWordSheet(word, contextSentence, source, tag) {
    sheetCurrentWord = word;
    sheetCurrentContext = contextSentence || "";
    sheetCurrentSource = source || "news";
    sheetCurrentTag = tag || "Lingua::General";

    sheetWordEl.textContent = word;
    sheetMeaningEl.textContent = "در حال ترجمه...";
    sheetAltsEl.textContent = "";
    sheetContextEl.textContent = sheetCurrentContext;
    sheetContextEl.style.display = sheetCurrentContext ? "block" : "none";
    sheetEditMeaning.value = "";
    sheetSaveAnkiBtn.textContent = isSavedInAnki(word) ? "✅ ذخیره شده (به‌روزرسانی)" : "➕ ذخیره در AnkiDroid";
    wordSheetBackdrop.classList.add("open");

    try {
      const res = await lookupWord(word);
      if (sheetCurrentWord !== word) return;
      sheetMeaningEl.textContent = res.main || "معنایی پیدا نشد";
      sheetAltsEl.textContent = res.alts.length ? res.alts.slice(0, 2).join(" | ") : "";
      sheetEditMeaning.value = res.main || "";
    } catch (_) {
      sheetMeaningEl.textContent = "خطا در اتصال به مترجم";
    }
  }

  function closeWordSheet() {
    wordSheetBackdrop.classList.remove("open");
  }

  document.getElementById("closeWordSheetBtn").onclick = closeWordSheet;
  wordSheetBackdrop.onclick = e => { if (e.target === wordSheetBackdrop) closeWordSheet(); };
  document.getElementById("sheetSpeakBtn").onclick = () => speakEnglish(sheetCurrentWord);
  sheetSaveAnkiBtn.onclick = () => {
    const meaning = (sheetEditMeaning.value || sheetMeaningEl.textContent || "").trim();
    if (!sheetCurrentWord || !meaning || meaning.startsWith("در حال") || meaning.startsWith("خطا")) {
      showToast("اول معنی فارسی را وارد کن");
      return;
    }
    addCardToAnki({
      front: sheetCurrentWord,
      back: meaning,
      example: sheetCurrentContext,
      source: sheetCurrentSource,
      tag: sheetCurrentTag
    });
    showToast(`✅ «${sheetCurrentWord}» به AnkiDroid اضافه شد!`);
    closeWordSheet();
  };

  // Global tap delegation for any .w-tok English word across News, Songs, Movies
  document.addEventListener("click", e => {
    const tok = e.target.closest(".w-tok");
    if (!tok) return;
    e.stopPropagation();
    const w = tok.dataset.w;
    const src = tok.dataset.src || "news";
    const tag = tok.dataset.tag || "Lingua::General";
    const container = tok.closest("p, .lyric-line, .script-line, .movie-live-sub");
    const ctx = container ? container.textContent.replace(/^\d{1,2}:\d{2}\s*/, "").trim() : "";
    openWordSheet(w, ctx, src, tag);
  });

  // ====== Multi-Key + Multimodal Free Gemini Engine (AI Studio + Vertex Fallback + Auto-Discovery) ======
  const GEMINI_DEFAULT_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-flash-latest",
    "gemini-flash-lite-latest"
  ];
  const discoveredModelsCache = new Map();

  function getGeminiKeyList() {
    return String(state.settings.geminiKeys || "")
      .split(/[\r\n,;]+/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function parseGoogleErrorMessage(status, rawText) {
    let msg = "", gStatus = "";
    try {
      const obj = JSON.parse(rawText);
      msg = obj?.error?.message || "";
      gStatus = obj?.error?.status || "";
    } catch (_) {
      msg = (rawText || "").slice(0, 220);
    }
    const low = (msg + " " + gStatus).toLowerCase();
    if (low.includes("location is not supported")) {
      return { code: "GEO_BLOCKED", fa: "تحریم IP — VPN را روی اروپا/آمریکا روشن کن" };
    }
    if (low.includes("api_key_invalid") || low.includes("api key not valid")) {
      return { code: "INVALID_KEY", fa: `کلید روی این سرور معتبر نیست: ${msg}` };
    }
    if (status === 429 || low.includes("resource_exhausted") || low.includes("quota")) {
      return { code: "QUOTA", fa: "سهمیه رایگان این کلید/مدل موقتاً پر شده (429)" };
    }
    if (status === 503 || low.includes("overloaded") || low.includes("unavailable")) {
      return { code: "OVERLOADED", fa: "سرور مدل شلوغ است (503)" };
    }
    if (status === 404 || low.includes("not found")) {
      return { code: "NOT_FOUND", fa: "این مدل در دسترس نیست (404)" };
    }
    if (status === 401 || status === 403 || low.includes("permission_denied")) {
      return { code: "FORBIDDEN", fa: `عدم دسترسی کلید (${status}): ${msg}` };
    }
    return { code: "HTTP_" + status, fa: `خطای ${status}: ${msg || "نامشخص"}` };
  }

  async function discoverModelsForAiStudio(key) {
    if (discoveredModelsCache.has(key)) return discoveredModelsCache.get(key);
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
      if (!res.ok) return GEMINI_DEFAULT_MODELS;
      const data = await res.json();
      const rawModels = (data.models || [])
        .filter(m => (m.supportedGenerationMethods || []).includes("generateContent"))
        .map(m => String(m.name || "").replace(/^models\//, ""))
        .filter(n =>
          /^gemini-/i.test(n) &&
          !/embedding|imagen|veo|tts|audio|image|robotics|computer-use|aqa|bison|learnlm/i.test(n)
        );
      if (!rawModels.length) return GEMINI_DEFAULT_MODELS;
      const score = name => {
        let s = 0;
        if (/flash/i.test(name)) s += 100;
        if (/2\.5-flash$/i.test(name)) s += 60;
        if (/2\.5-flash-lite$/i.test(name)) s += 55;
        if (/3[\.\d]*-flash/i.test(name)) s += 50;
        if (/flash-latest$/i.test(name)) s += 45;
        if (/pro/i.test(name)) s += 20;
        if (/exp|preview|001/i.test(name)) s -= 15;
        if (/1\.0|1\.5|2\.0/i.test(name)) s -= 40;
        return s;
      };
      rawModels.sort((a, b) => score(b) - score(a));
      const top = rawModels.slice(0, 6);
      discoveredModelsCache.set(key, top);
      return top;
    } catch (_) {
      return GEMINI_DEFAULT_MODELS;
    }
  }

  async function callGeminiSmart({
    prompt = "",
    parts = null,
    contents = null,
    systemInstruction = "",
    jsonMode = false,
    temperature = 0.3,
    onStatus = null,
    collectDiagnostics = false
  }) {
    const keys = getGeminiKeyList();
    if (!keys.length) throw new Error("NO_API_KEY");

    const payloadContents = contents || [{ role: "user", parts: parts || [{ text: prompt }] }];
    const attempts = [];

    for (let ki = 0; ki < keys.length; ki++) {
      const key = keys[ki];
      const isAqKey = /^AQ\./.test(key);
      const endpoints = [
        {
          name: "AI Studio",
          buildUrl: m => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`,
          getModels: () => discoverModelsForAiStudio(key)
        }
      ];
      if (isAqKey) {
        endpoints.push({
          name: "Vertex AI",
          buildUrl: m => `https://aiplatform.googleapis.com/v1/publishers/google/models/${m}:generateContent?key=${encodeURIComponent(key)}`,
          getModels: async () => ["gemini-2.5-flash", "gemini-2.5-flash-lite"]
        });
      }

      for (const ep of endpoints) {
        const models = await ep.getModels();
        let epAborted = false;
        for (const model of models) {
          if (epAborted) break;
          const keyTag = `کلید ${ki + 1} (${ep.name})`;
          if (onStatus) onStatus(`در حال ارتباط با ${model} — ${keyTag}...`);

          const bodyObj = {
            contents: payloadContents,
            generationConfig: { temperature }
          };
          if (jsonMode) bodyObj.generationConfig.responseMimeType = "application/json";
          if (systemInstruction) bodyObj.systemInstruction = { parts: [{ text: systemInstruction }] };

          try {
            const res = await fetch(ep.buildUrl(model), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(bodyObj)
            });
            if (!res.ok) {
              const errTxt = await res.text().catch(() => "");
              const parsed = parseGoogleErrorMessage(res.status, errTxt);
              attempts.push({ keyTag, model, ...parsed });
              if (["INVALID_KEY", "GEO_BLOCKED", "FORBIDDEN"].includes(parsed.code)) epAborted = true;
              continue;
            }
            const data = await res.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (!txt) {
              attempts.push({ keyTag, model, code: "EMPTY", fa: "پاسخ خالی" });
              continue;
            }
            return { text: txt, model, keyTag };
          } catch (_) {
            attempts.push({ keyTag, model, code: "NETWORK", fa: "خطای شبکه (VPN/اینترنت را چک کن)" });
            epAborted = true;
          }
        }
      }
    }

    const priority = ["GEO_BLOCKED", "QUOTA", "OVERLOADED", "FORBIDDEN", "INVALID_KEY", "NETWORK", "NOT_FOUND"];
    let best = attempts[0] || { fa: "خطا در ارتباط با Gemini" };
    for (const p of priority) {
      const f = attempts.find(a => a.code === p);
      if (f) { best = f; break; }
    }
    const err = new Error(`${best.model ? best.model + " ← " : ""}${best.fa}`);
    if (collectDiagnostics) err.diagnosticLines = attempts.map(a => `• ${a.keyTag} | ${a.model}: ${a.fa}`);
    throw err;
  }

  function cleanJsonText(txt) {
    let c = String(txt || "").trim();
    if (c.startsWith("```")) c = c.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    return c;
  }

  // ====== Bottom Navigation Switching ======
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.view;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === target));
      document.getElementById("mainViews").scrollTop = 0;
      if (target === "viewNews" && !document.getElementById("newsListWrap").children.length) {
        loadDailyNews(state.news.category || "voa", false);
      }
      if (target === "viewAnki") renderAnkiList();
    };
  });

  // =========================================================================
  // MODULE 1: TACTICS FOR LISTENING (24 Units x 3 Volumes + Audio + AI Tutor)
  // =========================================================================
  const tacticsVolumeSelect = document.getElementById("tacticsVolumeSelect");
  const unitsGrid = document.getElementById("unitsGrid");
  const tacticsAudio = document.getElementById("tacticsAudio");
  const audioSeekSlider = document.getElementById("audioSeekSlider");
  const audioCurTime = document.getElementById("audioCurTime");
  const audioDurTime = document.getElementById("audioDurTime");
  const audioPlayBtn = document.getElementById("audioPlayBtn");
  const audioSpeedSelect = document.getElementById("audioSpeedSelect");
  const audioLoopBtn = document.getElementById("audioLoopBtn");
  const audioLoopStatus = document.getElementById("audioLoopStatus");
  const audioNowLabel = document.getElementById("audioNowLabel");
  const unitTracksStrip = document.getElementById("unitTracksStrip");
  const bookPhotoPreview = document.getElementById("bookPhotoPreview");
  const bookPhotoImg = document.getElementById("bookPhotoImg");
  const unitLessonOutput = document.getElementById("unitLessonOutput");
  const unitTutorPanel = document.getElementById("unitTutorPanel");
  const unitChatFeed = document.getElementById("unitChatFeed");
  const unitChatInput = document.getElementById("unitChatInput");

  function getUnitKey(vol = state.tactics.volume, u = state.tactics.activeUnit) {
    return `${vol}_${u}`;
  }

  function getMaxUnlockedUnitNumber() {
    if (!state.settings.tacticsDailyLock) return 24;
    const daysPassed = Math.max(0, diffDaysISO(state.tactics.startDate || todayISO(), todayISO()));
    // Also unlock up to (highest completed + 1)
    let highestDone = 0;
    const vol = state.tactics.volume;
    for (let i = 1; i <= 24; i++) {
      if (state.tactics.completed[`${vol}_${i}`]) highestDone = i;
    }
    const byDays = 1 + daysPassed + (Number(state.tactics.extraUnlocked) || 0);
    return Math.min(24, Math.max(byDays, highestDone + 1));
  }

  function renderTacticsHeader() {
    const vol = state.tactics.volume || "basic";
    tacticsVolumeSelect.value = vol;
    let doneCount = 0;
    for (let i = 1; i <= 24; i++) {
      if (state.tactics.completed[`${vol}_${i}`]) doneCount++;
    }
    const pct = Math.round((doneCount / 24) * 100);
    document.getElementById("tacticsProgressLabel").textContent = `${doneCount} از 24 یونیت تکمیل‌شده`;
    document.getElementById("tacticsProgressPct").textContent = `${pct}%`;
    document.getElementById("tacticsProgressFill").style.width = `${pct}%`;

    const maxUnlocked = getMaxUnlockedUnitNumber();
    document.getElementById("unlockNextUnitBtn").style.display =
      (state.settings.tacticsDailyLock && maxUnlocked < 24) ? "inline-flex" : "none";

    const u = state.tactics.activeUnit || 1;
    const isDone = Boolean(state.tactics.completed[getUnitKey()]);
    const markBtn = document.getElementById("markUnitDoneBtn");
    markBtn.textContent = isDone ? "✅ تکمیل‌شده (تغییر وضعیت)" : "✅ تکمیل یونیت فعلی";

    const titles = TACTICS_SYLLABUS[vol] || TACTICS_SYLLABUS.basic;
    document.getElementById("activeUnitBadge").textContent = `${vol.toUpperCase()} • Unit ${u}`;
    document.getElementById("activeUnitTitle").textContent = titles[u - 1] || `Unit ${u}`;

    // Render 24-unit grid
    unitsGrid.innerHTML = "";
    for (let i = 1; i <= 24; i++) {
      const done = Boolean(state.tactics.completed[`${vol}_${i}`]);
      const locked = state.settings.tacticsDailyLock && i > maxUnlocked && !done;
      const tile = document.createElement("div");
      tile.className = "unit-tile" + (i === u ? " active" : "") + (done ? " done" : "") + (locked ? " locked" : "");
      tile.innerHTML = `
        <div class="u-num"><span>یونیت ${i}</span><span>${done ? "✅" : (locked ? "🔒" : "🎧")}</span></div>
        <div class="u-name">${escapeHtml(titles[i - 1] || "")}</div>
      `;
      tile.onclick = () => {
        if (locked) {
          showToast(`یونیت ${i} قفل روزانه است — اول یونیت‌های قبل را بخوان یا «باز کردن یونیت بعدی» را بزن.`);
          return;
        }
        selectTacticsUnit(i);
        unitsGrid.style.display = "none";
      };
      unitsGrid.appendChild(tile);
    }
  }

  async function selectTacticsUnit(unitNum) {
    state.tactics.activeUnit = unitNum;
    saveState();
    resetAudioLoop();
    tacticsAudio.pause();
    tacticsAudio.removeAttribute("src");
    tacticsAudio.load();
    activeTrackId = "";
    activeTrackBlob = null;
    audioNowLabel.textContent = "فایل صوتی این یونیت را اضافه کن (روی گوشی ذخیره می‌ماند)";
    audioCurTime.textContent = "00:00";
    audioDurTime.textContent = "00:00";
    audioSeekSlider.value = 0;

    renderTacticsHeader();
    await loadUnitMedia();
    renderUnitLesson();
    renderUnitChat();
  }

  async function loadUnitMedia() {
    const key = getUnitKey();
    // 1. Load saved tracks list
    const tracks = state.tactics.tracksMeta[key] || [];
    unitTracksStrip.innerHTML = "";
    tracks.forEach((tr, idx) => {
      const chip = document.createElement("div");
      chip.className = "track-chip" + (tr.id === activeTrackId ? " active" : "");
      chip.innerHTML = `<span>🎵 ${escapeHtml(tr.name.slice(0, 26))}</span><span class="track-del" title="حذف">✕</span>`;
      chip.onclick = e => {
        if (e.target.classList.contains("track-del")) {
          e.stopPropagation();
          deleteUnitTrack(tr.id);
          return;
        }
        playUnitTrack(tr);
      };
      unitTracksStrip.appendChild(chip);
      if (idx === 0 && !activeTrackId) playUnitTrack(tr, false);
    });

    // 2. Load saved book page photo
    try {
      const photoData = await idbGet(`photo_${key}`);
      if (photoData) {
        activeBookPhotoDataUrl = photoData;
        bookPhotoImg.src = photoData;
        bookPhotoPreview.style.display = "flex";
      } else {
        activeBookPhotoDataUrl = "";
        bookPhotoPreview.style.display = "none";
      }
    } catch (_) {
      activeBookPhotoDataUrl = "";
      bookPhotoPreview.style.display = "none";
    }
  }

  async function playUnitTrack(tr, autoPlay = true) {
    try {
      const blob = await idbGet(`track_${tr.id}`);
      if (!blob) { showToast("فایل صوتی در حافظه پیدا نشد — دوباره اضافه‌اش کن"); return; }
      activeTrackId = tr.id;
      activeTrackBlob = blob;
      resetAudioLoop();
      const url = URL.createObjectURL(blob);
      tacticsAudio.src = url;
      tacticsAudio.playbackRate = Number(audioSpeedSelect.value) || 1;
      audioNowLabel.textContent = `🎵 ${tr.name}`;
      if (autoPlay) tacticsAudio.play().catch(() => {});
      // Update active chip highlight
      unitTracksStrip.querySelectorAll(".track-chip").forEach((c, idx) => {
        const list = state.tactics.tracksMeta[getUnitKey()] || [];
        c.classList.toggle("active", list[idx]?.id === tr.id);
      });
    } catch (_) {
      showToast("خطا در پخش فایل صوتی");
    }
  }

  async function deleteUnitTrack(trackId) {
    const key = getUnitKey();
    state.tactics.tracksMeta[key] = (state.tactics.tracksMeta[key] || []).filter(t => t.id !== trackId);
    saveState();
    await idbDelete(`track_${trackId}`).catch(() => {});
    if (activeTrackId === trackId) {
      activeTrackId = "";
      activeTrackBlob = null;
      tacticsAudio.pause();
      tacticsAudio.removeAttribute("src");
    }
    await loadUnitMedia();
  }

  // Audio player controls + A-B loop
  function resetAudioLoop() {
    loopPointA = null;
    loopPointB = null;
    audioLoopBtn.classList.remove("active");
    audioLoopBtn.textContent = "🔁 A-B";
    audioLoopStatus.style.display = "none";
  }

  audioPlayBtn.onclick = () => {
    if (!tacticsAudio.src) { document.getElementById("unitAudioInput").click(); return; }
    if (tacticsAudio.paused) tacticsAudio.play().catch(() => {});
    else tacticsAudio.pause();
  };
  tacticsAudio.onplay = () => { audioPlayBtn.textContent = "⏸"; };
  tacticsAudio.onpause = () => { audioPlayBtn.textContent = "▶"; };
  document.getElementById("audioBack5Btn").onclick = () => { tacticsAudio.currentTime = Math.max(0, tacticsAudio.currentTime - 5); };
  document.getElementById("audioFwd5Btn").onclick = () => { tacticsAudio.currentTime = Math.min(tacticsAudio.duration || 0, tacticsAudio.currentTime + 5); };
  audioSpeedSelect.onchange = () => { tacticsAudio.playbackRate = Number(audioSpeedSelect.value) || 1; };

  tacticsAudio.ontimeupdate = () => {
    const cur = tacticsAudio.currentTime || 0;
    const dur = tacticsAudio.duration || 0;
    audioCurTime.textContent = formatTime(cur);
    if (dur) {
      audioDurTime.textContent = formatTime(dur);
      audioSeekSlider.value = (cur / dur) * 100;
    }
    if (loopPointA !== null && loopPointB !== null && cur >= loopPointB) {
      tacticsAudio.currentTime = loopPointA;
    }
  };
  audioSeekSlider.oninput = () => {
    if (tacticsAudio.duration) {
      tacticsAudio.currentTime = (Number(audioSeekSlider.value) / 100) * tacticsAudio.duration;
    }
  };

  audioLoopBtn.onclick = () => {
    if (!tacticsAudio.src) { showToast("اول یک فایل صوتی باز کن"); return; }
    if (loopPointA === null) {
      loopPointA = tacticsAudio.currentTime || 0;
      audioLoopBtn.classList.add("active");
      audioLoopBtn.textContent = "🔁 تنظیم B";
      audioLoopStatus.style.display = "block";
      audioLoopStatus.textContent = `نقطه شروع A ثبت شد (${formatTime(loopPointA)}) — در انتهای جمله دوباره بزن تا تکرار شود`;
    } else if (loopPointB === null) {
      const cur = tacticsAudio.currentTime || 0;
      if (cur <= loopPointA + 0.5) { showToast("نقطه B باید بعد از A باشد"); return; }
      loopPointB = cur;
      audioLoopBtn.textContent = "🔁 خاموش";
      audioLoopStatus.textContent = `🔁 تکرار خودکار بازه ${formatTime(loopPointA)} تا ${formatTime(loopPointB)} فعال است`;
      tacticsAudio.currentTime = loopPointA;
      tacticsAudio.play().catch(() => {});
    } else {
      resetAudioLoop();
      showToast("تکرار A-B خاموش شد");
    }
  };

  // Upload MP3 & Book Page Photo
  document.getElementById("addAudioFilesBtn").onclick = () => document.getElementById("unitAudioInput").click();
  document.getElementById("unitAudioInput").onchange = async e => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const key = getUnitKey();
    if (!state.tactics.tracksMeta[key]) state.tactics.tracksMeta[key] = [];
    for (const f of files) {
      const id = "tr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      await idbPut(`track_${id}`, f);
      state.tactics.tracksMeta[key].push({ id, name: f.name, type: f.type || "audio/mpeg", size: f.size });
    }
    saveState();
    showToast(`🎵 ${files.length} فایل صوتی برای این یونیت ذخیره شد`);
    await loadUnitMedia();
    const list = state.tactics.tracksMeta[key];
    if (list.length) playUnitTrack(list[list.length - 1], false);
  };

  document.getElementById("addBookPhotoBtn").onclick = () => document.getElementById("unitPhotoInput").click();
  document.getElementById("unitPhotoInput").onchange = async e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      const dataUrl = await compressImageFile(f, 1280);
      await idbPut(`photo_${getUnitKey()}`, dataUrl);
      activeBookPhotoDataUrl = dataUrl;
      bookPhotoImg.src = dataUrl;
      bookPhotoPreview.style.display = "flex";
      showToast("📷 عکس صفحه کتاب ذخیره شد (استاد حالا تمرین‌های صفحه را می‌بیند!)");
    } catch (_) {
      showToast("خطا در خواندن عکس");
    }
  };

  document.getElementById("removeBookPhotoBtn").onclick = async () => {
    await idbDelete(`photo_${getUnitKey()}`).catch(() => {});
    activeBookPhotoDataUrl = "";
    bookPhotoPreview.style.display = "none";
  };

  tacticsVolumeSelect.onchange = () => {
    state.tactics.volume = tacticsVolumeSelect.value;
    state.tactics.activeUnit = 1;
    saveState();
    selectTacticsUnit(1);
  };

  document.getElementById("toggleUnitsGridBtn").onclick = () => {
    unitsGrid.style.display = unitsGrid.style.display === "none" ? "grid" : "none";
  };

  document.getElementById("unlockNextUnitBtn").onclick = () => {
    state.tactics.extraUnlocked = (Number(state.tactics.extraUnlocked) || 0) + 1;
    saveState();
    renderTacticsHeader();
    showToast("🔓 یونیت بعدی باز شد!");
  };

  document.getElementById("markUnitDoneBtn").onclick = () => {
    const key = getUnitKey();
    const nowDone = !state.tactics.completed[key];
    state.tactics.completed[key] = nowDone;
    saveState();
    if (nowDone) {
      bumpStreak();
      showToast("🎉 آفرین! این یونیت تکمیل شد و یونیت بعدی باز شد!");
    } else {
      showToast("وضعیت یونیت به تکمیل‌نشده تغییر کرد");
    }
    renderTacticsHeader();
  };

  // Generate AI Unit Lesson (Multimodal: listens to MP3 & reads book photo!)
  function renderUnitLesson() {
    const lesson = state.tactics.lessons[getUnitKey()];
    unitLessonOutput.innerHTML = "";
    if (!lesson) return;

    const unitTag = `Lingua::Tactics::${state.tactics.volume}_U${String(state.tactics.activeUnit).padStart(2, "0")}`;
    let html = "";

    if (lesson.overview) {
      html += `<div class="ai-section-card"><h4>🎯 راهنمای شروع این یونیت</h4><div>${renderMd(lesson.overview)}</div></div>`;
    }

    if (lesson.vocab?.length) {
      const vCards = lesson.vocab.map((v, i) => `
        <div class="extract-item">
          <div class="extract-head">
            <span class="extract-en">${escapeHtml(v.phrase)}</span>
            <div class="row gap-6">
              <button class="mini-btn" data-speak="${escapeHtml(v.phrase)}">🔊</button>
              <button class="mini-btn green unit-save-vocab" data-i="${i}">➕ Anki</button>
            </div>
          </div>
          <div class="extract-fa">${escapeHtml(v.meaningFa)}</div>
          ${v.example ? `<div class="extract-ex">${escapeHtml(v.example)}</div>` : ""}
        </div>`).join("");
      html += `
        <div class="ai-section-card">
          <div class="row-between">
            <h4>📚 لغات و عبارات کلیدی قبل از شنیدن</h4>
            <button class="mini-btn green" id="saveAllUnitVocabBtn">➕ ذخیره همه در Anki</button>
          </div>
          ${vCards}
        </div>`;
    }

    if (lesson.listeningTraps?.length) {
      html += `
        <div class="ai-section-card">
          <h4>👂 تله‌های شنیداری و اتصال کلمات (Connected Speech)</h4>
          <ul style="padding-right:18px; display:flex; flex-direction:column; gap:6px;">
            ${lesson.listeningTraps.map(t => `<li>${renderMd(t)}</li>`).join("")}
          </ul>
        </div>`;
    }

    if (lesson.transcriptOrGuide) {
      html += `
        <div class="spoiler-box">
          <details>
            <summary>📜 متن صوت / راهنمای حل تمرین‌ها (بعد از گوش دادن باز کن)</summary>
            <div style="margin-top:8px; font-size:13px; line-height:1.8; color:#cbd5e1;">${renderMd(lesson.transcriptOrGuide)}</div>
          </details>
        </div>`;
    }

    unitLessonOutput.innerHTML = html;

    unitLessonOutput.querySelectorAll("[data-speak]").forEach(b => {
      b.onclick = () => speakEnglish(b.dataset.speak);
    });
    unitLessonOutput.querySelectorAll(".unit-save-vocab").forEach(b => {
      b.onclick = () => {
        const v = lesson.vocab[Number(b.dataset.i)];
        addCardToAnki({ front: v.phrase, back: v.meaningFa, example: v.example || "", source: "tactics", tag: unitTag });
        b.textContent = "✅ ذخیره شد";
        showToast(`«${v.phrase}» به Anki اضافه شد`);
      };
    });
    const saveAllBtn = document.getElementById("saveAllUnitVocabBtn");
    if (saveAllBtn) {
      saveAllBtn.onclick = () => {
        lesson.vocab.forEach(v => addCardToAnki({ front: v.phrase, back: v.meaningFa, example: v.example || "", source: "tactics", tag: unitTag }));
        showToast(`✅ ${lesson.vocab.length} عبارت به AnkiDroid اضافه شد!`);
      };
    }
  }

  document.getElementById("genUnitLessonBtn").onclick = async () => {
    if (!getGeminiKeyList().length) {
      showToast("اول کلید رایگان Gemini API را در تنظیمات (⚙️) وارد کن");
      openSettingsModal();
      return;
    }

    const vol = state.tactics.volume;
    const u = state.tactics.activeUnit;
    const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;
    const level = state.settings.level || "A2";

    unitLessonOutput.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div id="unitLessonSt">در حال آماده‌سازی درس این یونیت...</div></div>`;

    try {
      const parts = [];
      let mediaNote = "No audio or page image was uploaded yet; teach based on the standard Oxford Tactics for Listening syllabus for this unit.";

      if (activeTrackBlob && activeTrackBlob.size <= 14 * 1024 * 1024) {
        const stEl = document.getElementById("unitLessonSt");
        if (stEl) stEl.textContent = "🎧 در حال گوش دادن به فایل صوتی یونیت...";
        const b64 = await blobToBase64(activeTrackBlob);
        parts.push({ inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: b64 } });
        mediaNote = "An actual MP3 listening track from this unit is attached! Listen carefully to it and ground all vocabulary, connected-speech traps, and bilingual transcript directly on the audio.";
      }

      if (activeBookPhotoDataUrl && activeBookPhotoDataUrl.includes(",")) {
        parts.push({ inlineData: { mimeType: "image/jpeg", data: activeBookPhotoDataUrl.split(",")[1] } });
        mediaNote += " A photo of the physical textbook page is also attached; read its exercises and include clear guidance.";
      }

      const prompt = `You are a supportive Persian English teacher focusing ONLY on Listening and Reading comprehension (NO speaking exercises).
Student Level: ${level}.
Textbook: Oxford Tactics for Listening (${vol.toUpperCase()}), Unit ${u}: "${title}".
Context: ${mediaNote}

Return ONLY valid JSON in crisp, warm Persian (keeping English phrases/examples in English):
{
  "overview": "توضیح کوتاه و صمیمی درباره هدف این یونیت و اینکه قبل از گوش دادن روی چه چیزی تمرکز کند (۳ جمله)",
  "vocab": [
    { "phrase": "English word or expression", "meaningFa": "معنی فارسی دقیق و محاوره‌ای", "example": "Short natural English example sentence" }
  ],
  "listeningTraps": [
    "نکته درباره اتصال کلمات، حذف صداها یا تله‌های شنیداری (مثلاً \`want to\` -> \`wanna\`)"
  ],
  "transcriptOrGuide": "اگر فایل صوتی پیوست بود: متن انگلیسی صوت + ترجمه روان فارسی؛ وگرنه نمونه مکالمه رایج این یونیت و راهنمای حل تمرین‌های کتاب"
}
Provide 7 to 10 high-value items in "vocab" and 3 to 5 items in "listeningTraps".`;

      parts.push({ text: prompt });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.25,
        onStatus: s => { const el = document.getElementById("unitLessonSt"); if (el) el.textContent = s; }
      });

      const parsed = JSON.parse(cleanJsonText(text));
      state.tactics.lessons[getUnitKey()] = parsed;
      saveState();
      bumpStreak();
      renderUnitLesson();
      showToast("✅ درس این یونیت آماده شد!");
    } catch (err) {
      unitLessonOutput.innerHTML = `<div class="ai-section-card" style="border-color:var(--red); color:#fca5a5;">❌ خطا: ${escapeHtml(err.message)}</div>`;
    }
  };

  // Interactive Tactics Unit Tutor Chat
  document.getElementById("openUnitTutorToggleBtn").onclick = () => {
    unitTutorPanel.style.display = unitTutorPanel.style.display === "none" ? "flex" : "none";
    if (unitTutorPanel.style.display === "flex") renderUnitChat();
  };

  function renderUnitChat() {
    const hist = state.tactics.chats[getUnitKey()] || [];
    unitChatFeed.innerHTML = "";
    if (!hist.length) {
      unitChatFeed.innerHTML = `<div class="chat-msg assistant">سلام! کتاب فیزیکی‌ات را باز کن، به صوت گوش بده و جواب‌هایت را اینجا بنویس تا عین استاد خصوصی تصحیح کنم و هر جا نشنیدی برایت بشکافم.</div>`;
      return;
    }
    for (const m of hist) {
      const div = document.createElement("div");
      div.className = `chat-msg ${m.role === "user" ? "user" : "assistant"}`;
      div.innerHTML = renderMd(m.text);
      unitChatFeed.appendChild(div);
    }
    unitChatFeed.scrollTop = unitChatFeed.scrollHeight;
  }

  async function sendUnitChat(customPrompt = null) {
    const text = (customPrompt !== null ? customPrompt : unitChatInput.value).trim();
    if (!text) return;
    if (!getGeminiKeyList().length) {
      showToast("اول کلید API را در تنظیمات وارد کن");
      openSettingsModal();
      return;
    }
    if (customPrompt === null) unitChatInput.value = "";
    const key = getUnitKey();
    if (!state.tactics.chats[key]) state.tactics.chats[key] = [];
    state.tactics.chats[key].push({ role: "user", text });
    renderUnitChat();

    const loadDiv = document.createElement("div");
    loadDiv.className = "chat-msg assistant";
    loadDiv.textContent = "⏳ استاد در حال بررسی...";
    unitChatFeed.appendChild(loadDiv);
    unitChatFeed.scrollTop = unitChatFeed.scrollHeight;

    try {
      const vol = state.tactics.volume;
      const u = state.tactics.activeUnit;
      const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;
      const sys = `You are a warm, practical Persian English teacher coaching a student (level ${state.settings.level}) studying Oxford Tactics for Listening (${vol}, Unit ${u}: ${title}). Focus strictly on Listening & Reading comprehension—do NOT assign speaking practice. Check answers clearly, explain why distractors are wrong, and break down fast spoken phrases simply in Persian.`;

      // Attach audio/photo on the user's message if available & compact
      const history = state.tactics.chats[key].slice(-8);
      const apiContents = [];
      for (let i = 0; i < history.length; i++) {
        const m = history[i];
        const parts = [];
        if (i === history.length - 1 && m.role === "user") {
          if (activeTrackBlob && activeTrackBlob.size <= 12 * 1024 * 1024) {
            const b64 = await blobToBase64(activeTrackBlob);
            parts.push({ inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: b64 } });
          }
          if (activeBookPhotoDataUrl && activeBookPhotoDataUrl.includes(",")) {
            parts.push({ inlineData: { mimeType: "image/jpeg", data: activeBookPhotoDataUrl.split(",")[1] } });
          }
        }
        parts.push({ text: m.text });
        apiContents.push({ role: m.role === "user" ? "user" : "model", parts });
      }

      const { text: reply, model } = await callGeminiSmart({
        contents: apiContents,
        systemInstruction: sys,
        temperature: 0.35
      });

      state.tactics.chats[key].push({ role: "assistant", text: reply, model });
      saveState();
      renderUnitChat();
    } catch (err) {
      loadDiv.textContent = `❌ خطا: ${err.message}`;
    }
  }

  document.getElementById("unitChatSendBtn").onclick = () => sendUnitChat();
  document.getElementById("clearUnitChatBtn").onclick = () => {
    state.tactics.chats[getUnitKey()] = [];
    saveState();
    renderUnitChat();
  };
  document.querySelectorAll(".unit-chip").forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.prompt.endsWith(": ")) {
        unitChatInput.value = btn.dataset.prompt;
        unitChatInput.focus();
      } else {
        sendUnitChat(btn.dataset.prompt);
      }
    };
  });

  // =========================================================================
  // MODULE 2: DAILY ENGLISH NEWS READER (2-3 Articles/Day + AI Lesson)
  // =========================================================================
  const NEWS_FEEDS = {
    voa: [
      "https://learningenglish.voanews.com/api/z$qimve$qm",
      "https://feeds.bbci.co.uk/news/education/rss.xml"
    ],
    bbc: ["https://feeds.bbci.co.uk/news/world/rss.xml"],
    tech: ["https://feeds.bbci.co.uk/news/technology/rss.xml", "https://techcrunch.com/feed/"],
    science: ["https://feeds.bbci.co.uk/news/science_and_environment/rss.xml"]
  };

  const newsListWrap = document.getElementById("newsListWrap");
  const newsReaderCard = document.getElementById("newsReaderCard");
  const newsReaderTitle = document.getElementById("newsReaderTitle");
  const newsReaderMeta = document.getElementById("newsReaderMeta");
  const newsReaderBody = document.getElementById("newsReaderBody");
  const newsFullFaBox = document.getElementById("newsFullFaBox");
  const newsAiLessonBox = document.getElementById("newsAiLessonBox");

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  async function fetchRssViaFreeProxy(rssUrl) {
    // Try rss2json first (fast & clean JSON)
    try {
      const r = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`);
      if (r.ok) {
        const d = await r.json();
        if (d.status === "ok" && Array.isArray(d.items) && d.items.length) {
          return d.items.slice(0, 6).map((it, idx) => {
            const rawBody = stripHtml(it.content || it.description || "");
            const paras = rawBody.split(/(?<=[.!?])\s+(?=[A-Z])/).reduce((acc, sent) => {
              if (!acc.length || acc[acc.length - 1].length > 260) acc.push(sent);
              else acc[acc.length - 1] += " " + sent;
              return acc;
            }, []);
            return {
              id: "rss_" + btoa(unescape(encodeURIComponent((it.link || it.title || String(idx)).slice(0, 40)))).replace(/[^a-zA-Z0-9]/g, ""),
              source: d.feed?.title || "English News",
              date: (it.pubDate || "").slice(0, 10) || todayISO(),
              title: stripHtml(it.title || "Untitled"),
              link: it.link || "",
              paragraphs: paras.length ? paras : [rawBody || it.title]
            };
          });
        }
      }
    } catch (_) {}

    // Fallback: AllOrigins raw XML
    const r2 = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(rssUrl)}`);
    if (!r2.ok) throw new Error("Proxy HTTP " + r2.status);
    const xmlStr = await r2.text();
    const doc = new DOMParser().parseFromString(xmlStr, "text/xml");
    const items = Array.from(doc.querySelectorAll("item")).slice(0, 6);
    if (!items.length) throw new Error("Empty RSS");
    return items.map((el, idx) => {
      const title = stripHtml(el.querySelector("title")?.textContent || "");
      const desc = stripHtml(el.querySelector("description")?.textContent || "");
      const link = el.querySelector("link")?.textContent || "";
      const pubDate = (el.querySelector("pubDate")?.textContent || "").slice(0, 16);
      return {
        id: "xml_" + idx + "_" + title.slice(0, 14).replace(/[^a-zA-Z0-9]/g, ""),
        source: "Live News Feed",
        date: pubDate || todayISO(),
        title,
        link,
        paragraphs: [desc || title]
      };
    });
  }

  async function loadDailyNews(cat = "voa", forceRefresh = false) {
    state.news.category = cat;
    saveState();
    newsReaderCard.style.display = "none";
    newsListWrap.style.display = "flex";

    const cached = state.news.cachedByCat[cat];
    if (!forceRefresh && cached?.date === todayISO() && cached.items?.length) {
      renderNewsList(cached.items);
      return;
    }

    newsListWrap.innerHTML = `<div class="card" style="text-align:center;"><div class="spinner"></div><div class="muted-sm">در حال دریافت اخبار تازه امروز...</div></div>`;

    const urls = NEWS_FEEDS[cat] || NEWS_FEEDS.voa;
    let items = null;
    for (const u of urls) {
      try {
        items = await fetchRssViaFreeProxy(u);
        if (items && items.length) break;
      } catch (_) {}
    }

    if (items && items.length) {
      state.news.cachedByCat[cat] = { date: todayISO(), items };
      saveState();
      renderNewsList(items);
    } else {
      // Offline / Proxy fallback with starter articles + hint
      const starters = OFFLINE_STARTER_NEWS.filter(a => a.category === cat);
      renderNewsList(starters.length ? starters : OFFLINE_STARTER_NEWS);
      showToast("اتصال به فید زنده برقرار نشد — اخبار تمرینی آفلاین نمایش داده شد");
    }
  }

  function renderNewsList(items) {
    newsListWrap.innerHTML = "";
    items.slice(0, 6).forEach((art, idx) => {
      const card = document.createElement("div");
      card.className = "news-item-card";
      const snip = (art.paragraphs?.[0] || "").slice(0, 150) + "...";
      card.innerHTML = `
        <div class="news-item-meta">
          <span>${escapeHtml(art.source)} • ${escapeHtml(art.date)}</span>
          <span>خبر ${idx + 1}</span>
        </div>
        <div class="news-item-title">${escapeHtml(art.title)}</div>
        <div class="news-item-snip">${escapeHtml(snip)}</div>
      `;
      card.onclick = () => openNewsArticle(art);
      newsListWrap.appendChild(card);
    });
  }

  function openNewsArticle(art) {
    activeNewsArticle = art;
    newsListWrap.style.display = "none";
    newsReaderCard.style.display = "flex";
    newsFullFaBox.style.display = "none";
    newsFullFaBox.innerHTML = "";

    newsReaderTitle.textContent = art.title;
    newsReaderMeta.textContent = `${art.source} • ${art.date}`;
    newsReaderBody.innerHTML = (art.paragraphs || [])
      .map(p => `<p>${buildTappableHtml(p, "news", "Lingua::News")}</p>`)
      .join("");

    renderNewsAiLesson(state.news.lessons[art.id]);
    document.getElementById("mainViews").scrollTop = 0;
  }

  document.getElementById("backToNewsListBtn").onclick = () => {
    window.speechSynthesis?.cancel();
    newsReaderCard.style.display = "none";
    newsListWrap.style.display = "flex";
  };

  document.getElementById("readNewsAloudBtn").onclick = () => {
    if (!activeNewsArticle) return;
    if (window.speechSynthesis?.speaking) {
      window.speechSynthesis.cancel();
      showToast("خواندن صوتی متوقف شد");
      return;
    }
    const full = `${activeNewsArticle.title}. ${(activeNewsArticle.paragraphs || []).join(" ")}`;
    speakEnglish(full);
    showToast("🔊 در حال خواندن صوتی خبر (برای توقف دوباره بزن)");
  };

  document.getElementById("translateNewsFullBtn").onclick = async () => {
    if (!activeNewsArticle) return;
    if (newsFullFaBox.style.display === "block") {
      newsFullFaBox.style.display = "none";
      return;
    }
    newsFullFaBox.style.display = "block";
    newsFullFaBox.textContent = "در حال ترجمه روان فارسی...";
    try {
      const full = `${activeNewsArticle.title}\n\n${(activeNewsArticle.paragraphs || []).join("\n\n")}`;
      const fa = await lookupParagraph(full);
      newsFullFaBox.innerHTML = renderMd(fa);
    } catch (_) {
      newsFullFaBox.textContent = "خطا در ترجمه — اینترنت را چک کن.";
    }
  };

  function renderNewsAiLesson(lesson) {
    newsAiLessonBox.innerHTML = "";
    if (!lesson) return;

    let html = "";
    if (lesson.summaryFa) {
      html += `<div class="ai-section-card"><h4>📌 خلاصه و توضیح ساده خبر</h4><div>${renderMd(lesson.summaryFa)}</div></div>`;
    }
    if (lesson.expressions?.length) {
      const rows = lesson.expressions.map((ex, i) => `
        <div class="extract-item">
          <div class="extract-head">
            <span class="extract-en">${escapeHtml(ex.phrase)}</span>
            <div class="row gap-6">
              <button class="mini-btn" data-speak="${escapeHtml(ex.phrase)}">🔊</button>
              <button class="mini-btn green news-save-exp" data-i="${i}">➕ Anki</button>
            </div>
          </div>
          <div class="extract-fa">${escapeHtml(ex.meaningFa)}</div>
          ${ex.example ? `<div class="extract-ex">${escapeHtml(ex.example)}</div>` : ""}
        </div>`).join("");
      html += `
        <div class="ai-section-card">
          <div class="row-between">
            <h4>✨ لغات و اصطلاحات طلایی این خبر</h4>
            <button class="mini-btn green" id="saveAllNewsExpBtn">➕ همه در Anki</button>
          </div>
          ${rows}
        </div>`;
    }
    if (lesson.quiz?.length) {
      const qHtml = lesson.quiz.map((q, qi) => `
        <div class="mini-q-card" data-qi="${qi}" data-ans="${q.correctIndex}">
          <div style="font-weight:700; font-size:13px;">${qi + 1}. ${escapeHtml(q.question)}</div>
          ${(q.options || []).map((o, oi) => `<div class="mini-q-opt" data-oi="${oi}">${escapeHtml(o)}</div>`).join("")}
        </div>`).join("");
      html += `<div class="ai-section-card"><h4>🎯 تست کوتاه درک مطلب (۳ سوال)</h4>${qHtml}</div>`;
    }
    newsAiLessonBox.innerHTML = html;

    newsAiLessonBox.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
    newsAiLessonBox.querySelectorAll(".news-save-exp").forEach(b => {
      b.onclick = () => {
        const ex = lesson.expressions[Number(b.dataset.i)];
        addCardToAnki({ front: ex.phrase, back: ex.meaningFa, example: ex.example || "", source: "news", tag: "Lingua::News" });
        b.textContent = "✅ ذخیره شد";
      };
    });
    const allBtn = document.getElementById("saveAllNewsExpBtn");
    if (allBtn) {
      allBtn.onclick = () => {
        lesson.expressions.forEach(ex => addCardToAnki({ front: ex.phrase, back: ex.meaningFa, example: ex.example || "", source: "news", tag: "Lingua::News" }));
        showToast(`✅ ${lesson.expressions.length} اصطلاح خبری به Anki اضافه شد!`);
      };
    }
    newsAiLessonBox.querySelectorAll(".mini-q-opt").forEach(opt => {
      opt.onclick = () => {
        const card = opt.closest(".mini-q-card");
        const correctIdx = Number(card.dataset.ans);
        const picked = Number(opt.dataset.oi);
        card.querySelectorAll(".mini-q-opt").forEach((el, idx) => {
          el.classList.remove("correct", "wrong");
          if (idx === correctIdx) el.classList.add("correct");
          else if (idx === picked) el.classList.add("wrong");
        });
      };
    });
  }

  document.getElementById("aiTeachNewsBtn").onclick = async () => {
    if (!activeNewsArticle) return;
    if (!getGeminiKeyList().length) {
      showToast("اول کلید رایگان Gemini API را در تنظیمات وارد کن");
      openSettingsModal();
      return;
    }
    newsAiLessonBox.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div id="newsAiSt">استاد در حال آماده‌سازی درس این خبر...</div></div>`;
    try {
      const bodyTxt = `${activeNewsArticle.title}\n\n${(activeNewsArticle.paragraphs || []).join("\n")}`;
      const prompt = `You are a Persian English teacher teaching a ${state.settings.level} learner via a daily news article (focus on Reading & Vocabulary).
Analyze this news item and return ONLY valid JSON in Persian (keeping English phrases in English):
{
  "summaryFa": "توضیح ساده و جذاب خبر به فارسی + نکته گرامری جالب متن (۳-۴ جمله)",
  "expressions": [
    { "phrase": "English collocation/word/phrasal verb", "meaningFa": "معنی فارسی دقیق در بافت همین خبر", "example": "Short example sentence" }
  ],
  "quiz": [
    { "question": "سوال درک مطلب از خبر (فارسی یا انگلیسی ساده)", "options": ["گزینه ۱", "گزینه ۲", "گزینه ۳"], "correctIndex": 0 }
  ]
}
Include 6-8 expressions and exactly 3 reading comprehension quiz questions.
News Text:
${bodyTxt}`;

      const { text } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.25,
        onStatus: s => { const el = document.getElementById("newsAiSt"); if (el) el.textContent = s; }
      });
      const parsed = JSON.parse(cleanJsonText(text));
      state.news.lessons[activeNewsArticle.id] = parsed;
      saveState();
      bumpStreak();
      renderNewsAiLesson(parsed);
      showToast("✅ درس خبر آماده شد!");
    } catch (err) {
      newsAiLessonBox.innerHTML = `<div class="ai-section-card" style="border-color:var(--red); color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  document.querySelectorAll("#newsCategoryTabs .pill-tab").forEach(b => {
    b.onclick = () => {
      document.querySelectorAll("#newsCategoryTabs .pill-tab").forEach(x => x.classList.toggle("active", x === b));
      loadDailyNews(b.dataset.cat, false);
    };
  });
  document.getElementById("refreshNewsBtn").onclick = () => loadDailyNews(state.news.category || "voa", true);

  // =========================================================================
  // MODULE 3: SONGS & LYRICS TRAINER (Free LRCLIB API + Local MP3 Sync)
  // =========================================================================
  const songSearchInput = document.getElementById("songSearchInput");
  const songResultsList = document.getElementById("songResultsList");
  const songStudioCard = document.getElementById("songStudioCard");
  const songTitleDisplay = document.getElementById("songTitleDisplay");
  const songArtistDisplay = document.getElementById("songArtistDisplay");
  const songAudioWrap = document.getElementById("songAudioWrap");
  const songAudio = document.getElementById("songAudio");
  const songLyricsContainer = document.getElementById("songLyricsContainer");
  const songAiAnalysisBox = document.getElementById("songAiAnalysisBox");

  function parseLrc(lrcText) {
    const lines = [];
    for (const raw of String(lrcText || "").split(/\r?\n/)) {
      const m = raw.match(/^\[(\d{1,2}:\d{2}(?:\.\d{1,3})?)\]\s*(.*)$/);
      if (m) {
        const t = timeStrToSec(m[1]);
        const txt = m[2].trim();
        if (txt) lines.push({ time: t, text: txt });
      }
    }
    return lines;
  }

  async function searchSongsLrclib() {
    const q = songSearchInput.value.trim();
    if (!q) { showToast("اسم آهنگ یا خواننده را وارد کن"); return; }
    songResultsList.innerHTML = `<div class="muted-sm" style="text-align:center;"><div class="spinner"></div>در حال جست‌وجو در LRCLIB...</div>`;
    try {
      const res = await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const tracks = (Array.isArray(data) ? data : []).filter(t => t.syncedLyrics || t.plainLyrics).slice(0, 8);
      if (!tracks.length) {
        songResultsList.innerHTML = `<div class="muted-sm">آهنگی پیدا نشد — می‌توانی با دکمه «پیست دستی متن آهنگ» لیریکش را وارد کنی.</div>`;
        return;
      }
      songResultsList.innerHTML = "";
      tracks.forEach(tr => {
        const card = document.createElement("div");
        card.className = "news-item-card";
        card.style.padding = "10px 12px";
        card.innerHTML = `
          <div class="row-between">
            <div style="direction:ltr; text-align:left;">
              <div style="font-weight:700; font-size:14px; color:#f8fafc;">${escapeHtml(tr.trackName || tr.name)}</div>
              <div class="muted-xs">${escapeHtml(tr.artistName || "")} ${tr.albumName ? "• " + escapeHtml(tr.albumName) : ""}</div>
            </div>
            <span class="tag-pill">${tr.syncedLyrics ? "⏱ Synced" : "📄 Lyrics"}</span>
          </div>`;
        card.onclick = () => {
          loadSongIntoStudio({
            title: tr.trackName || tr.name || "Song",
            artist: tr.artistName || "",
            plainLyrics: tr.plainLyrics || "",
            syncedLines: tr.syncedLyrics ? parseLrc(tr.syncedLyrics) : []
          });
          songResultsList.innerHTML = "";
        };
        songResultsList.appendChild(card);
      });
    } catch (err) {
      songResultsList.innerHTML = `<div class="muted-sm" style="color:#fca5a5;">خطا در اتصال به LRCLIB (${escapeHtml(err.message)}). از دکمه «پیست دستی متن آهنگ» استفاده کن.</div>`;
    }
  }

  function loadSongIntoStudio(song) {
    currentSong = song;
    currentSongLineIdx = -1;
    state.songs.lastSong = song;
    saveState();

    songStudioCard.style.display = "flex";
    songTitleDisplay.textContent = song.title;
    songArtistDisplay.textContent = song.artist || "";
    songAiAnalysisBox.innerHTML = "";
    songLyricsContainer.innerHTML = "";

    const tag = `Lingua::Songs::${song.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
    if (song.syncedLines && song.syncedLines.length) {
      song.syncedLines.forEach((ln, idx) => {
        const div = document.createElement("div");
        div.className = "lyric-line synced";
        div.dataset.idx = idx;
        div.innerHTML = `<span class="lyric-ts">${formatTime(ln.time)}</span>${buildTappableHtml(ln.text, "songs", tag)}`;
        div.onclick = e => {
          if (e.target.closest(".w-tok")) return;
          if (songAudio.src) {
            songAudio.currentTime = ln.time;
            songAudio.play().catch(() => {});
          }
        };
        songLyricsContainer.appendChild(div);
      });
    } else {
      const rawLines = String(song.plainLyrics || "").split(/\r?\n/).filter(l => l.trim());
      rawLines.forEach(line => {
        const div = document.createElement("div");
        div.className = "lyric-line";
        div.innerHTML = buildTappableHtml(line, "songs", tag);
        songLyricsContainer.appendChild(div);
      });
    }

    const cachedKey = `${song.title}__${song.artist}`;
    if (state.songs.analyses[cachedKey]) {
      renderSongAnalysis(state.songs.analyses[cachedKey], tag);
    }
  }

  songAudio.ontimeupdate = () => {
    if (!currentSong?.syncedLines?.length) return;
    const t = songAudio.currentTime || 0;
    let found = -1;
    for (let i = 0; i < currentSong.syncedLines.length; i++) {
      if (t >= currentSong.syncedLines[i].time) found = i;
      else break;
    }
    if (found !== currentSongLineIdx) {
      currentSongLineIdx = found;
      songLyricsContainer.querySelectorAll(".lyric-line.current").forEach(el => el.classList.remove("current"));
      if (found >= 0) {
        const el = songLyricsContainer.querySelector(`.lyric-line[data-idx="${found}"]`);
        if (el) {
          el.classList.add("current");
          el.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }
    }
  };

  document.getElementById("songSearchBtn").onclick = searchSongsLrclib;
  songSearchInput.addEventListener("keydown", e => { if (e.key === "Enter") searchSongsLrclib(); });

  document.getElementById("songPickMp3Btn").onclick = () => document.getElementById("songMp3Input").click();
  document.getElementById("songMp3Input").onchange = e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    songAudio.src = URL.createObjectURL(f);
    songAudioWrap.style.display = "flex";
    songStudioCard.style.display = "flex";
    if (!currentSong) {
      songTitleDisplay.textContent = f.name.replace(/\.[^.]+$/, "");
      songArtistDisplay.textContent = "فایل صوتی محلی — برای گرفتن لیریک، اسم آهنگ را بالا جست‌وجو کن";
    }
    showToast("🎧 فایل آهنگ بارگذاری شد!");
  };

  document.getElementById("songManualPasteBtn").onclick = () => {
    openManualModal("📋 وارد کردن دستی متن آهنگ", [
      { id: "mSongTitle", label: "نام آهنگ:", placeholder: "مثلاً: Lose Yourself" },
      { id: "mSongLyrics", label: "متن انگلیسی آهنگ (Lyrics):", type: "textarea", placeholder: "متن آهنگ را اینجا پیست کن..." }
    ], vals => {
      if (!vals.mSongLyrics.trim()) { showToast("متن آهنگ خالی است"); return false; }
      loadSongIntoStudio({
        title: vals.mSongTitle.trim() || "My Song",
        artist: "Custom Lyrics",
        plainLyrics: vals.mSongLyrics.trim(),
        syncedLines: []
      });
      return true;
    });
  };

  function renderSongAnalysis(data, tag) {
    songAiAnalysisBox.innerHTML = "";
    if (!data) return;
    let html = "";
    if (data.themeFa) {
      html += `<div class="ai-section-card"><h4>🎼 موضوع و حس‌وحال آهنگ</h4><div>${renderMd(data.themeFa)}</div></div>`;
    }
    if (data.expressions?.length) {
      const items = data.expressions.map((ex, i) => `
        <div class="extract-item">
          <div class="extract-head">
            <span class="extract-en">${escapeHtml(ex.phrase)}</span>
            <div class="row gap-6">
              <button class="mini-btn" data-speak="${escapeHtml(ex.phrase)}">🔊</button>
              <button class="mini-btn green song-save-exp" data-i="${i}">➕ Anki</button>
            </div>
          </div>
          <div class="extract-fa">${escapeHtml(ex.meaningFa)}</div>
          ${ex.line ? `<div class="extract-ex">${escapeHtml(ex.line)}</div>` : ""}
        </div>`).join("");
      html += `
        <div class="ai-section-card">
          <div class="row-between">
            <h4>🔥 اسلنگ‌ها، اصطلاحات و عبارات کاربردی آهنگ</h4>
            <button class="mini-btn green" id="saveAllSongExpBtn">➕ همه در Anki</button>
          </div>
          ${items}
        </div>`;
    }
    songAiAnalysisBox.innerHTML = html;
    songAiAnalysisBox.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
    songAiAnalysisBox.querySelectorAll(".song-save-exp").forEach(b => {
      b.onclick = () => {
        const ex = data.expressions[Number(b.dataset.i)];
        addCardToAnki({ front: ex.phrase, back: ex.meaningFa, example: ex.line || "", source: "songs", tag });
        b.textContent = "✅ ذخیره شد";
      };
    });
    const allB = document.getElementById("saveAllSongExpBtn");
    if (allB) {
      allB.onclick = () => {
        data.expressions.forEach(ex => addCardToAnki({ front: ex.phrase, back: ex.meaningFa, example: ex.line || "", source: "songs", tag }));
        showToast(`✅ ${data.expressions.length} اصطلاح آهنگ به Anki اضافه شد!`);
      };
    }
  }

  document.getElementById("aiAnalyzeSongBtn").onclick = async () => {
    if (!currentSong) return;
    if (!getGeminiKeyList().length) {
      showToast("اول کلید رایگان Gemini API را در تنظیمات وارد کن");
      openSettingsModal();
      return;
    }
    const rawLyrics = currentSong.syncedLines?.length
      ? currentSong.syncedLines.map(l => l.text).join("\n")
      : currentSong.plainLyrics;
    if (!rawLyrics?.trim()) { showToast("متن آهنگ موجود نیست"); return; }

    songAiAnalysisBox.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div id="songAiSt">در حال استخراج اسلنگ‌ها و اصطلاحات آهنگ...</div></div>`;
    try {
      const prompt = `You are a Persian English teacher helping a ${state.settings.level} student learn natural spoken English, idioms, slang, and connected speech from song lyrics ("${currentSong.title}" by ${currentSong.artist}).
Return ONLY valid JSON in Persian:
{
  "themeFa": "خلاصه ۲-۳ جمله‌ای فارسی درباره معنی و داستان آهنگ",
  "expressions": [
    { "phrase": "Useful idiom / slang / phrasal verb", "meaningFa": "معنی فارسی واقعی و محاوره‌ای + توضیح کاربرد روزمره", "line": "Exact lyric line containing it" }
  ]
}
Extract 8 to 12 of the MOST useful everyday idioms, slang, contractions, or expressions.
Lyrics:
${rawLyrics.slice(0, 12000)}`;

      const { text } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.3,
        onStatus: s => { const el = document.getElementById("songAiSt"); if (el) el.textContent = s; }
      });
      const parsed = JSON.parse(cleanJsonText(text));
      const tag = `Lingua::Songs::${currentSong.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
      state.songs.analyses[`${currentSong.title}__${currentSong.artist}`] = parsed;
      saveState();
      bumpStreak();
      renderSongAnalysis(parsed, tag);
      showToast("✅ تحلیل آهنگ آماده شد!");
    } catch (err) {
      songAiAnalysisBox.innerHTML = `<div class="ai-section-card" style="border-color:var(--red); color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // =========================================================================
  // MODULE 4: MOVIES & TV SERIES (.srt Pre-Watch Prep + Interactive Player)
  // =========================================================================
  const movieVideo = document.getElementById("movieVideo");
  const movieVideoCard = document.getElementById("movieVideoCard");
  const movieLiveSub = document.getElementById("movieLiveSub");
  const moviePrepCard = document.getElementById("moviePrepCard");
  const movieSubTitle = document.getElementById("movieSubTitle");
  const movieSubStats = document.getElementById("movieSubStats");
  const moviePrepOutput = document.getElementById("moviePrepOutput");
  const movieScriptSearch = document.getElementById("movieScriptSearch");
  const movieScriptList = document.getElementById("movieScriptList");

  function parseSrt(raw) {
    const text = String(raw || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    const blocks = text.split(/\n{2,}/);
    const out = [];
    const timeRe = /(\d{1,2}:\d{2}:\d{2}[,.]\d{3}|\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{1,2}:\d{2}:\d{2}[,.]\d{3}|\d{2}:\d{2}[,.]\d{3})/;
    for (const blk of blocks) {
      const lines = blk.trim().split("\n");
      let tIdx = -1, m = null;
      for (let i = 0; i < Math.min(3, lines.length); i++) {
        m = lines[i].match(timeRe);
        if (m) { tIdx = i; break; }
      }
      if (!m) continue;
      const body = lines.slice(tIdx + 1).join(" ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      if (body) out.push({ start: timeStrToSec(m[1]), end: timeStrToSec(m[2]), text: body });
    }
    return out;
  }

  function renderMovieScript(filter = "") {
    movieScriptList.innerHTML = "";
    const q = filter.trim().toLowerCase();
    const tag = `Lingua::Movies::${movieFileName.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
    const slice = movieCues.filter(c => !q || c.text.toLowerCase().includes(q)).slice(0, 250);
    const frag = document.createDocumentFragment();
    for (const c of slice) {
      const div = document.createElement("div");
      div.className = "script-line";
      div.innerHTML = `<span class="lyric-ts">${formatTime(c.start)}</span>${buildTappableHtml(c.text, "movies", tag)}`;
      div.onclick = e => {
        if (e.target.closest(".w-tok")) return;
        if (movieVideo.src) { movieVideo.currentTime = c.start; movieVideo.play().catch(() => {}); }
      };
      frag.appendChild(div);
    }
    movieScriptList.appendChild(frag);
  }

  document.getElementById("moviePickSrtBtn").onclick = () => document.getElementById("movieSrtInput").click();
  document.getElementById("movieSrtInput").onchange = e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      movieFileName = f.name.replace(/\.[^.]+$/, "");
      movieCues = parseSrt(reader.result);
      currentMovieCueIdx = -1;
      moviePrepCard.style.display = "flex";
      movieSubTitle.textContent = movieFileName;
      movieSubStats.textContent = `${movieCues.length} خط دیالوگ استخراج شد`;
      moviePrepOutput.innerHTML = "";
      renderMovieScript();
      showToast(`📄 زیرنویس با ${movieCues.length} خط آماده شد!`);
    };
    reader.readAsText(f, "utf-8");
  };

  document.getElementById("moviePickVideoBtn").onclick = () => document.getElementById("movieVideoInput").click();
  document.getElementById("movieVideoInput").onchange = e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    movieVideo.src = URL.createObjectURL(f);
    movieVideoCard.style.display = "flex";
    showToast("🎥 ویدیو آماده پخش با زیرنویس لمسی است");
  };

  movieVideo.ontimeupdate = () => {
    if (!movieCues.length) return;
    const t = movieVideo.currentTime || 0;
    let found = -1;
    for (let i = 0; i < movieCues.length; i++) {
      if (t >= movieCues[i].start && t <= movieCues[i].end) { found = i; break; }
    }
    if (found !== currentMovieCueIdx) {
      currentMovieCueIdx = found;
      if (found >= 0) {
        const tag = `Lingua::Movies::${movieFileName.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
        movieLiveSub.innerHTML = buildTappableHtml(movieCues[found].text, "movies", tag);
      } else {
        movieLiveSub.textContent = "";
      }
    }
  };

  movieScriptSearch.oninput = () => renderMovieScript(movieScriptSearch.value);

  document.getElementById("genMoviePrepBtn").onclick = async () => {
    if (!movieCues.length) { showToast("اول فایل زیرنویس (.srt) را انتخاب کن"); return; }
    if (!getGeminiKeyList().length) {
      showToast("اول کلید رایگان Gemini API را در تنظیمات وارد کن");
      openSettingsModal();
      return;
    }

    moviePrepOutput.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div id="moviePrepSt">در حال اسکن دیالوگ‌های قسمت و استخراج اصطلاحات طلایی...</div></div>`;
    try {
      // Sample evenly across the whole episode so long movies fit comfortably
      let compact = "";
      const step = Math.max(1, Math.floor(movieCues.length / 450));
      for (let i = 0; i < movieCues.length; i += step) {
        compact += `[${formatTime(movieCues[i].start)}] ${movieCues[i].text}\n`;
        if (compact.length > 36000) break;
      }

      const prompt = `You are a Persian English coach preparing a ${state.settings.level} student BEFORE they watch a movie/TV episode ("${movieFileName}").
Analyze these English subtitles and extract 12 to 15 of the MOST valuable everyday idioms, phrasal verbs, slang, and tricky expressions they will hear in this episode.
Return ONLY valid JSON in fluent Persian:
{
  "items": [
    {
      "phrase": "Idiomatic expression / phrasal verb / tough word",
      "meaningFa": "معنی فارسی دقیق در بافت فیلم",
      "movieLine": "Exact dialogue line from the subtitles",
      "time": "MM:SS"
    }
  ]
}
Subtitles:
${compact}`;

      const { text } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.25,
        onStatus: s => { const el = document.getElementById("moviePrepSt"); if (el) el.textContent = s; }
      });

      const parsed = JSON.parse(cleanJsonText(text));
      const items = parsed.items || [];
      const tag = `Lingua::Movies::${movieFileName.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;

      moviePrepOutput.innerHTML = `
        <div class="ai-section-card">
          <div class="row-between wrap gap-6">
            <h4>🎬 ${items.length} اصطلاح و عبارت طلایی قبل از تماشا</h4>
            <button class="mini-btn green" id="saveAllMovieItemsBtn">➕ ذخیره همه در Anki</button>
          </div>
          ${items.map((it, i) => `
            <div class="extract-item">
              <div class="extract-head">
                <span class="extract-en">${escapeHtml(it.phrase)}</span>
                <div class="row gap-6">
                  <span class="muted-xs" style="direction:ltr;">${escapeHtml(it.time || "")}</span>
                  <button class="mini-btn" data-speak="${escapeHtml(it.phrase)}">🔊</button>
                  <button class="mini-btn green movie-save-it" data-i="${i}">➕ Anki</button>
                </div>
              </div>
              <div class="extract-fa">${escapeHtml(it.meaningFa)}</div>
              ${it.movieLine ? `<div class="extract-ex">${escapeHtml(it.movieLine)}</div>` : ""}
            </div>`).join("")}
        </div>`;

      moviePrepOutput.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
      moviePrepOutput.querySelectorAll(".movie-save-it").forEach(b => {
        b.onclick = () => {
          const it = items[Number(b.dataset.i)];
          addCardToAnki({ front: it.phrase, back: it.meaningFa, example: it.movieLine || "", source: "movies", tag });
          b.textContent = "✅ ذخیره شد";
        };
      });
      document.getElementById("saveAllMovieItemsBtn").onclick = () => {
        items.forEach(it => addCardToAnki({ front: it.phrase, back: it.meaningFa, example: it.movieLine || "", source: "movies", tag }));
        showToast(`✅ ${items.length} اصطلاح فیلم به Anki اضافه شد!`);
      };
      bumpStreak();
      showToast("✅ بسته آماده‌سازی قبل از تماشا آماده شد!");
    } catch (err) {
      moviePrepOutput.innerHTML = `<div class="ai-section-card" style="border-color:var(--red); color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // =========================================================================
  // MODULE 5: UNIFIED ANKIDROID DECK & CSV EXPORT
  // =========================================================================
  const ankiCardsList = document.getElementById("ankiCardsList");
  const ankiSearchInput = document.getElementById("ankiSearchInput");

  function getFilteredAnkiCards() {
    const q = ankiSearchInput.value.trim().toLowerCase();
    return state.anki.filter(c => {
      if (ankiFilterSrc !== "all" && c.source !== ankiFilterSrc) return false;
      if (q && !(c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q) || (c.tag || "").toLowerCase().includes(q))) return false;
      return true;
    });
  }

  function renderAnkiList() {
    updateTopBadges();
    const list = getFilteredAnkiCards();
    ankiCardsList.innerHTML = "";
    if (!list.length) {
      ankiCardsList.innerHTML = `<div class="card muted-sm" style="text-align:center;">هنوز کارتی در این بخش ذخیره نشده. روی هر کلمه انگلیسی در اخبار، آهنگ، فیلم یا درس‌های Tactics بزن و ذخیره کن!</div>`;
      return;
    }
    const frag = document.createDocumentFragment();
    list.forEach(c => {
      const card = document.createElement("div");
      card.className = "extract-item";
      card.style.background = "var(--panel)";
      card.innerHTML = `
        <div class="extract-head">
          <span class="extract-en">${escapeHtml(c.front)}</span>
          <div class="row gap-6">
            <button class="mini-btn" data-speak="${escapeHtml(c.front)}">🔊</button>
            <button class="mini-btn danger" data-del="${escapeHtml(c.id)}">🗑</button>
          </div>
        </div>
        <div class="extract-fa">${escapeHtml(c.back)}</div>
        ${c.example ? `<div class="extract-ex">${escapeHtml(c.example)}</div>` : ""}
        <div class="muted-xs" style="direction:ltr; text-align:left;">#${escapeHtml(c.tag || "")}</div>
      `;
      card.querySelector("[data-speak]").onclick = () => speakEnglish(c.front);
      card.querySelector("[data-del]").onclick = () => {
        state.anki = state.anki.filter(x => x.id !== c.id);
        saveState();
        renderAnkiList();
      };
      frag.appendChild(card);
    });
    ankiCardsList.appendChild(frag);
  }

  document.querySelectorAll("#ankiFilterTabs .pill-tab").forEach(b => {
    b.onclick = () => {
      ankiFilterSrc = b.dataset.src;
      document.querySelectorAll("#ankiFilterTabs .pill-tab").forEach(x => x.classList.toggle("active", x === b));
      renderAnkiList();
    };
  });
  ankiSearchInput.oninput = renderAnkiList;

  function csvEsc(v) { return `"${String(v ?? "").replace(/"/g, '""')}"`; }

  document.getElementById("exportAllAnkiCsvBtn").onclick = () => {
    const list = getFilteredAnkiCards();
    if (!list.length) { showToast("کارتی برای خروجی گرفتن نیست!"); return; }
    const rows = list.map(c => {
      const frontHtml = `<div dir="ltr" style="font-size:1.15em;font-weight:bold;">${escapeHtml(c.front)}</div>`;
      const backHtml = `<div dir="rtl" style="line-height:1.7;">${escapeHtml(c.back)}${c.example ? `<br><br><div dir="ltr" style="color:#666;font-size:0.85em;text-align:left;"><i>${escapeHtml(c.example)}</i></div>` : ""}</div>`;
      return [csvEsc(frontHtml), csvEsc(backHtml), csvEsc(c.tag || "Lingua::General")].join(",");
    });
    const blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lingua_ankidroid_${ankiFilterSrc}_${todayISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`⬇ ${list.length} کارت آماده ایمپورت در AnkiDroid دانلود شد!`);
  };

  document.getElementById("addCustomCardBtn").onclick = () => {
    openManualModal("➕ افزودن کارت جدید به AnkiDroid", [
      { id: "mCardFront", label: "لغت یا عبارت انگلیسی:", placeholder: "مثلاً: figure out" },
      { id: "mCardBack", label: "معنی فارسی:", placeholder: "مثلاً: سردرآوردن، حل کردن" },
      { id: "mCardEx", label: "جمله مثال (اختیاری):", placeholder: "I need to figure out this query." }
    ], vals => {
      if (!vals.mCardFront.trim() || !vals.mCardBack.trim()) { showToast("روی کارت و معنی فارسی را پر کن"); return false; }
      addCardToAnki({ front: vals.mCardFront, back: vals.mCardBack, example: vals.mCardEx, source: "tactics", tag: "Lingua::Custom" });
      showToast("✅ کارت اضافه شد!");
      return true;
    });
  };

  document.getElementById("clearAnkiFilteredBtn").onclick = () => {
    if (!state.anki.length) return;
    if (confirm("همه کارت‌های ذخیره‌شده پاک شوند؟ (قبلش مطمئن شو CSV گرفته‌ای)")) {
      state.anki = [];
      saveState();
      renderAnkiList();
    }
  };

  // ====== Reusable Manual Prompt Modal ======
  const manualModal = document.getElementById("manualModal");
  let manualOnConfirm = null;

  function openManualModal(title, fields, onConfirm) {
    document.getElementById("manualModalTitle").textContent = title;
    const body = document.getElementById("manualModalBody");
    body.innerHTML = fields.map(f => `
      <div class="setting-col">
        <label>${escapeHtml(f.label)}</label>
        ${f.type === "textarea"
          ? `<textarea id="${f.id}" rows="6" placeholder="${escapeHtml(f.placeholder || "")}" style="direction:ltr;"></textarea>`
          : `<input type="text" id="${f.id}" placeholder="${escapeHtml(f.placeholder || "")}" />`}
      </div>`).join("");
    manualOnConfirm = () => {
      const vals = {};
      fields.forEach(f => { vals[f.id] = document.getElementById(f.id)?.value || ""; });
      if (onConfirm(vals) !== false) manualModal.classList.remove("open");
    };
    manualModal.classList.add("open");
  }
  document.getElementById("manualModalConfirmBtn").onclick = () => manualOnConfirm && manualOnConfirm();
  document.getElementById("closeManualModalBtn").onclick = () => manualModal.classList.remove("open");
  manualModal.onclick = e => { if (e.target === manualModal) manualModal.classList.remove("open"); };

  // ====== Settings, API Diagnostic Test & JSON Backup/Restore ======
  const settingsModal = document.getElementById("settingsModal");

  function openSettingsModal() {
    document.getElementById("optLevel").value = state.settings.level || "A2";
    document.getElementById("optTacticsDailyLock").checked = state.settings.tacticsDailyLock !== false;
    document.getElementById("optGeminiKeys").value = state.settings.geminiKeys || "";
    settingsModal.classList.add("open");
  }
  document.getElementById("openSettingsBtn").onclick = openSettingsModal;
  document.getElementById("closeSettingsBtn").onclick = () => settingsModal.classList.remove("open");
  settingsModal.onclick = e => { if (e.target === settingsModal) settingsModal.classList.remove("open"); };

  document.getElementById("saveSettingsBtn").onclick = () => {
    state.settings.level = document.getElementById("optLevel").value;
    state.settings.tacticsDailyLock = document.getElementById("optTacticsDailyLock").checked;
    state.settings.geminiKeys = document.getElementById("optGeminiKeys").value.trim();
    discoveredModelsCache.clear();
    saveState();
    renderTacticsHeader();
    settingsModal.classList.remove("open");
    showToast("✅ تنظیمات ذخیره شد!");
  };

  document.getElementById("testApiBtn").onclick = async () => {
    state.settings.geminiKeys = document.getElementById("optGeminiKeys").value.trim();
    discoveredModelsCache.clear();
    const box = document.getElementById("apiTestReportBox");
    const btn = document.getElementById("testApiBtn");
    box.style.display = "block";
    box.style.borderColor = "#3b82f6";
    box.innerHTML = `<span style="color:#93c5fd;">در حال بررسی کلیدها...</span>`;
    btn.disabled = true;
    try {
      const { model, keyTag } = await callGeminiSmart({
        prompt: "Reply OK only.",
        temperature: 0,
        collectDiagnostics: true,
        onStatus: s => { box.innerHTML = `<span style="color:#93c5fd;">${escapeHtml(s)}</span>`; }
      });
      box.style.borderColor = "#10b981";
      box.innerHTML = `<div style="color:#6ee7b7;font-weight:700;">✅ اتصال موفق!</div><div>مدل فعال: <code>${escapeHtml(model)}</code> (${escapeHtml(keyTag)})</div>`;
      showToast(`✅ اتصال موفق با ${model}!`);
    } catch (err) {
      box.style.borderColor = "#ef4444";
      const lines = (err.diagnosticLines || [err.message]).slice(0, 6).map(l => `<div>${escapeHtml(l)}</div>`).join("");
      box.innerHTML = `<div style="color:#fca5a5;font-weight:700;">❌ خطا:</div>${lines}`;
    } finally {
      btn.disabled = false;
    }
  };

  document.getElementById("backupJsonBtn").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lingua_studio_backup_${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("⬇ فایل پشتیبان دانلود شد");
  };

  document.getElementById("restoreJsonBtn").onclick = () => document.getElementById("restoreJsonInput").click();
  document.getElementById("restoreJsonInput").onchange = e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
        saveState();
        bootUI();
        settingsModal.classList.remove("open");
        showToast("✅ پشتیبان با موفقیت بازیابی شد!");
      } catch (_) {
        showToast("فایل پشتیبان نامعتبر است");
      }
    };
    reader.readAsText(f, "utf-8");
  };

  // ====== PWA Install Prompt & Service Worker Registration ======
  const installPwaBtn = document.getElementById("installPwaBtn");
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installPwaBtn.style.display = "inline-flex";
  });
  installPwaBtn.onclick = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installPwaBtn.style.display = "none";
  };

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // ====== Boot ======
  function bootUI() {
    updateTopBadges();
    selectTacticsUnit(state.tactics.activeUnit || 1);
    if (state.songs.lastSong) loadSongIntoStudio(state.songs.lastSong);
    renderAnkiList();
  }

  bootUI();
})();
