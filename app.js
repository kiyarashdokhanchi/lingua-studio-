/* ==========================================================================
   Lingua Studio v2 PWA — Android & Desktop Language Trainer
   1. Tactics for Listening (Complete Vocab Index DB + PDF/Photo Import +
      Page Photo Correction + Mandatory 10-Q Multi-Skill Mastery Exam)
   2. Podcast Studio (VOA Learning English, Easy Stories in English, BBC 6 Min)
   3. Songs (LRCLIB) & Movies (.srt Pre-Watch)
   4. Unified AnkiDroid Deck (Meaning + Example + Persian Example + #tags column:3)
   ========================================================================== */

(() => {
  "use strict";

  // ====== Tactics 3-Volume Syllabus (Basic matches 3rd Edition Index) ======
  const TACTICS_SYLLABUS = {
    basic: [
      "Introductions and Names", "Describing People", "Clothes", "Routines", "Dates", "Jobs",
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

  // ====== Built-in Complete Vocabulary Index (Basic 3rd Edition, Page 110+) ======
  const DEFAULT_VOCAB_DB = {
    basic: {
      "1": [
        "accounting", "assignment", "department", "forgotten", "gym", "register",
        "reservation", "semester", "university", "unusual", "weekend", "yep",
        "checking in", "e-mail address", "get together", "give (someone) a call",
        "How do you spell that?", "It's nice to meet you.", "Let me see.",
        "phone number", "pretty good", "wait a minute"
      ],
      "2": [
        "actress", "age", "almost", "blond", "boyfriend", "cousins", "curly", "cute",
        "dark (hair)", "glasses", "height", "kid (child)", "long", "lost", "pretty (adv.)",
        "short", "shoulder-length", "straight", "tall", "teens", "thirties", "twenties",
        "about average", "dark brown", "drive (someone) crazy", "light brown (hair)",
        "looks about", "rock band", "wear (one's) hair", "You can't miss (someone)"
      ],
      "3": [
        "blouse", "body-builder", "boots", "comfortable", "dress", "earrings", "fit (v.)",
        "glasses", "hat", "jacket", "jeans", "loose", "muscles", "necklace", "pants",
        "reddish-blond", "ring", "sandals", "scarf", "shirt", "short", "shorts", "skirt",
        "sneakers", "suit", "tie", "tight", "too", "T-shirt", "windbreaker",
        "casually dressed", "long (dress)", "shoulder bag", "try on (clothes)"
      ],
      "4": [
        "cereal", "chat (v.)", "newspaper", "subway", "text (v.)",
        "a morning person", "a night person", "a quarter to (four)", "Do you have the time?",
        "fall asleep", "five past ten", "get up", "hang out", "it depends", "New Year",
        "night person", "night shift", "stay up late", "ten after ten", "twenty to two",
        "video games", "What's the time?"
      ],
      "5": [
        "airport", "appointment", "arrive", "barbecue", "book", "confirm", "exams",
        "fifth", "fifteenth", "first", "fourth", "fourteenth", "leave", "second",
        "sixth", "sixteenth", "study", "tenth", "third", "thirteenth", "thirty-first", "vacation",
        "a month ago", "Are you free?", "book (a flight)", "dental appointment", "family party",
        "How long are you staying?", "in two months", "It's not 'til next month.",
        "leave from", "Let me know.", "next month", "this month",
        "When did you get here?", "Will you be here long?"
      ],
      "6": [
        "acting", "architect", "bookstore", "boss", "businessperson", "chef", "distance",
        "doctor", "graduated", "kids", "lawyer", "nurse", "nursing", "outside", "perfect",
        "police officer", "quit", "receptionist", "salesperson", "sell", "server", "still",
        "tips", "tiring", "travel", "uniform", "waiter", "well-paid",
        "be on (one's) feet", "be sick of (something)", "construction worker", "find a job",
        "flight attendant", "just started", "long hours", "make all the difference",
        "my first week", "not anymore", "on the job", "taxi driver",
        "What are you doing now?", "the money (salary)", "the pay's good"
      ],
      "7": [
        "actor", "athlete", "band", "celebrities", "drama", "event", "final", "gossip",
        "incredible", "jazz", "mall", "movie", "popular", "rap", "restaurant", "rock",
        "romance", "season", "selection", "singer", "sneak", "store", "website",
        "Awesome!", "beautiful voice", "Good luck!", "post a video", "professional career",
        "radio station", "score a goal", "stay in touch", "take a break", "talk show",
        "TV show", "video game", "What's your favorite TV show?", "You're kidding!"
      ],
      "8": [
        "bike (v.)", "chess", "energetic", "favorite", "fries", "jog (v.)", "pool",
        "run", "ski", "skiing", "swim", "windsurfing", "work out",
        "(be) in great shape", "can't stand", "during the week", "go to a gym",
        "keep in shape", "Let's see.", "not really", "play baseball", "play basketball",
        "play golf", "play soccer", "play tennis", "play volleyball", "ride a bike",
        "soccer fan", "sports club"
      ],
      "9": [
        "battery", "bed", "bedside", "behind", "belong", "belt", "beside", "between",
        "bookcase", "bookshelf", "bottom", "case", "computer", "corner", "cushions",
        "dictionary", "doorknob", "drawer", "empty", "hang", "hook", "plant", "remind",
        "sofa", "table", "window", "across from", "against the wall", "coffee table",
        "dinner table", "end table", "in the middle", "magazine rack"
      ]
    },
    developing: {},
    expanding: {}
  };

  // ====== Official Podcast Channels Catalog (VOA + Easy Stories + BBC 6 Min) ======
  const PODCAST_CHANNELS = {
    voa_stories: {
      id: "voa_stories",
      provider: "voa",
      name: "VOA — American Stories",
      badge: "🇺🇸 VOA Stories",
      accent: "امریکن (آرام و واضح)",
      desc: "داستان‌های کوتاه کلاسیک و مدرن آمریکایی با خوانش شمرده و دایره لغت پایه (حدود ۱۵۰۰ واژه)",
      siteUrl: "https://learningenglish.voanews.com/z/1581",
      rssUrl: "https://learningenglish.voanews.com/podcast/?zoneId=1581",
      itunesTerm: "American Stories VOA Learning English",
      icon: "📚"
    },
    voa_tech: {
      id: "voa_tech",
      provider: "voa",
      name: "VOA — Science & Technology",
      badge: "🇺🇸 VOA Tech",
      accent: "امریکن (آرام و واضح)",
      desc: "اخبار و گزارش‌های روز علم، هوش مصنوعی و تکنولوژی به زبان ساده و شمرده",
      siteUrl: "https://learningenglish.voanews.com/z/1579",
      rssUrl: "https://learningenglish.voanews.com/podcast/?zoneId=1579",
      itunesTerm: "Science and Technology VOA Learning English",
      icon: "💻"
    },
    voa_words: {
      id: "voa_words",
      provider: "voa",
      name: "VOA — Words and Their Stories",
      badge: "🇺🇸 VOA Idioms",
      accent: "امریکن (آرام و واضح)",
      desc: "آموزش اصطلاحات، عبارات رایج و ضرب‌المثل‌های روزمره انگلیسی آمریکایی",
      siteUrl: "https://learningenglish.voanews.com/z/987",
      rssUrl: "https://learningenglish.voanews.com/podcast/?zoneId=987",
      itunesTerm: "Words and Their Stories VOA Learning English",
      icon: "💬"
    },
    voa_news: {
      id: "voa_news",
      provider: "voa",
      name: "VOA — As It Is",
      badge: "🇺🇸 VOA News",
      accent: "امریکن (آرام و واضح)",
      desc: "گزارش‌های کوتاه و روزانه از موضوعات جهان با سرعت یک‌سوم آهسته‌تر از عادی",
      siteUrl: "https://learningenglish.voanews.com/z/3521",
      rssUrl: "https://learningenglish.voanews.com/podcast/?zoneId=3521",
      itunesTerm: "As It Is VOA Learning English",
      icon: "🌍"
    },
    easystories: {
      id: "easystories",
      provider: "easystories",
      name: "Easy Stories in English",
      badge: "📖 Easy Stories",
      accent: "بریتیش واضح",
      desc: "داستان‌های جذاب و سطح‌بندی‌شده (Beginner تا Advanced) با متن کامل رایگان روی سایت",
      siteUrl: "https://easystoriesinenglish.com/",
      rssUrl: "https://easystoriesinenglish.com/feed/podcast/",
      itunesTerm: "Easy Stories in English Ariel Goodbody",
      icon: "📖"
    },
    bbc_6min: {
      id: "bbc_6min",
      provider: "bbc",
      name: "BBC — 6 Minute English",
      badge: "🇬🇧 BBC 6 Min",
      accent: "بریتیش طبیعی",
      desc: "مکالمه واقعی ۶ دقیقه‌ای دو مجری روی موضوعات روز دنیا + آموزش ۶ اصطلاح کاربردی در هر قسمت",
      siteUrl: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      rssUrl: "https://podcasts.files.bbci.co.uk/p02pc9tn.rss",
      itunesTerm: "6 Minute English BBC",
      icon: "🇬🇧"
    }
  };

  // ====== Persistent State (localStorage) ======
  const STORAGE_KEY = "lingua_studio_pwa_state_v6";
  const LEGACY_KEYS = ["lingua_studio_pwa_state_v5", "lingua_studio_pwa_state_v4", "lingua_studio_pwa_state_v3", "lingua_studio_pwa_state_v2", "lingua_studio_pwa_state_v1"];

  const DEFAULT_STATE = {
    settings: {
      level: "A2",
      tacticsExamLock: true,
      tacticsDailyLock: false,
      ankiIncludeTags: true,
      geminiKeys: ""
    },
    stats: { streak: 0, lastStudyDate: "" },
    tactics: {
      volume: "basic",
      activeUnit: 1,
      startDate: todayISO(),
      extraUnlockedDays: 0,
      completed: {},     // "basic_1": true
      examScores: {},    // "basic_1": 90
      exams: {},         // "basic_1": { questions: [...] }
      vocabDb: JSON.parse(JSON.stringify(DEFAULT_VOCAB_DB)),
      lessons: {},       // "basic_1": { overview, vocab: [{phrase, meaningFa, example, exampleFa}], listeningTraps, transcriptOrGuide }
      photoCorrections: {}, // photoId: { summaryFa, corrections, pageFlashcards }
      chats: {},
      tracksMeta: {},    // "basic_1": [{ id, name, type, size }]
      photosMeta: {}     // "basic_1": [{ id, name }]
    },
    podcasts: {
      provider: "voa",
      voaChannel: "voa_stories",
      easyLevel: "all",
      feedCache: {},     // channelId -> { fetchedAt, feedUrl, episodes: [...] }
      customEpisodes: [],// manually added episodes
      transcripts: {},   // epId -> "clean English transcript text"
      translations: {},  // epId -> [{ en, fa }]
      vocabs: {},        // epId -> [{ phrase, meaningFa, example, exampleFa }]
      quizzes: {},       // epId -> { questions: [...] }
      listened: {},      // epId -> true
      positions: {}      // epId -> seconds
    },
    songs: { library: [], activeSongId: "", analyses: {}, lineTranslations: {} },
    anki: []             // [{ id, front, back, example, exampleFa, source, tag, savedAt }]
  };

  let state = loadState();

  // Runtime vars
  let deferredInstallPrompt = null;
  let activeTrackId = "";
  let activeTrackBlob = null;
  let activePhotoId = "";
  let activePhotoDataUrl = "";
  let loopPointA = null;
  let loopPointB = null;

  // Exam modal runtime
  let currentExamData = null;
  let currentExamSelections = {};
  let currentExamSubmitted = false;

  // Podcast Studio runtime
  let activePodEpisode = null;
  let podBilingualVisible = false;
  let podLastSavedPos = 0;
  let podLoadingFeed = false;

  // Songs & Movies runtime
  let currentSong = null;
  let currentSongLineIdx = -1;
  let movieCues = [];
  let movieFileName = "";
  let currentMovieCueIdx = -1;
  let ankiFilterSrc = "all";

  // Bottom Sheet Word Lookup runtime
  let sheetCurrentWord = "";
  let sheetCurrentContext = "";
  let sheetCurrentSource = "podcast";
  let sheetCurrentTag = "Lingua::General";
  const wordCache = new Map();
  const sentenceCache = new Map();

  // ====== IndexedDB for Persistent MP3 & Photos ======
  const IDB_NAME = "LinguaStudioMediaDB_v2";
  const IDB_STORE = "media";
  let idbPromise = null;

  function openMediaDB() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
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

  // ====== Core Utilities ======
  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function diffDaysISO(startISO, endISO) {
    return Math.round((new Date(endISO + "T12:00:00") - new Date(startISO + "T12:00:00")) / 86400000);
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
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  }

  function timeStrToSec(ts) {
    const parts = String(ts || "").trim().replace(",", ".").split(":").map(Number);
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
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2700);
  }

  function mergeDefaultVocabDb(existing) {
    const db = existing ? JSON.parse(JSON.stringify(existing)) : {};
    for (const vol of ["basic", "developing", "expanding"]) {
      if (!db[vol]) db[vol] = {};
      const defaults = DEFAULT_VOCAB_DB[vol] || {};
      for (const [u, list] of Object.entries(defaults)) {
        if (!Array.isArray(db[vol][u]) || !db[vol][u].length) {
          db[vol][u] = list.slice();
        }
      }
    }
    return db;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || LEGACY_KEYS.map(k => localStorage.getItem(k)).find(Boolean);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const p = JSON.parse(raw);
      const merged = {
        settings: Object.assign({}, DEFAULT_STATE.settings, p.settings || {}),
        stats: Object.assign({}, DEFAULT_STATE.stats, p.stats || {}),
        tactics: Object.assign({}, DEFAULT_STATE.tactics, p.tactics || {}),
        podcasts: Object.assign({}, DEFAULT_STATE.podcasts, p.podcasts || {}),
        songs: Object.assign({}, DEFAULT_STATE.songs, p.songs || {}),
        anki: Array.isArray(p.anki) ? p.anki : []
      };
      merged.tactics.vocabDb = mergeDefaultVocabDb(merged.tactics.vocabDb);
      if (!merged.tactics.examScores) merged.tactics.examScores = {};
      if (!merged.tactics.exams) merged.tactics.exams = {};
      if (!merged.tactics.photoCorrections) merged.tactics.photoCorrections = {};
      if (!merged.tactics.photosMeta) merged.tactics.photosMeta = {};
      if (!merged.podcasts.feedCache) merged.podcasts.feedCache = {};
      if (!Array.isArray(merged.podcasts.customEpisodes)) merged.podcasts.customEpisodes = [];
      if (!merged.podcasts.transcripts) merged.podcasts.transcripts = {};
      if (!merged.podcasts.translations) merged.podcasts.translations = {};
      if (!merged.podcasts.vocabs) merged.podcasts.vocabs = {};
      if (!merged.podcasts.quizzes) merged.podcasts.quizzes = {};
      if (!merged.podcasts.listened) merged.podcasts.listened = {};
      if (!merged.podcasts.positions) merged.podcasts.positions = {};
      if (!merged.songs.lineTranslations) merged.songs.lineTranslations = {};
      if (!Array.isArray(merged.songs.library)) merged.songs.library = [];
      return merged;
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast("حافظه مرورگر پر شده — از بخش تنظیمات بکاپ بگیر");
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

  function addCardToAnki({ front, back, example = "", exampleFa = "", source = "tactics", tag = "Lingua::General" }) {
    const f = String(front || "").trim();
    const b = String(back || "").trim();
    if (!f || !b) return false;
    const idx = state.anki.findIndex(c => c.front.trim().toLowerCase() === f.toLowerCase());
    const card = {
      id: idx >= 0 ? state.anki[idx].id : "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      front: f,
      back: b,
      example: String(example || "").trim(),
      exampleFa: String(exampleFa || "").trim(),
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

  function speakEnglish(text, rate = 0.92, onEnd = null) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    if (onEnd) u.onend = onEnd;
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

  function compressImageFile(file, maxDim = 1400) {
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
        resolve(c.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = e => { URL.revokeObjectURL(url); reject(e); };
      img.src = url;
    });
  }

  // ====== Free Instant Dictionary & Sentence Translation (0 Gemini Quota!) ======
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

  async function lookupSentence(text) {
    if (!text) return "";
    if (sentenceCache.has(text)) return sentenceCache.get(text);
    try {
      const r = await translateGoogleFree(text, false);
      if (r.main) { sentenceCache.set(text, r.main); return r.main; }
    } catch (_) {}
    const fb = await translateMyMemory(text);
    sentenceCache.set(text, fb.main);
    return fb.main;
  }

  function extractSentenceAroundWord(fullText, word) {
    const clean = String(fullText || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    const sentences = clean.split(/(?<=[.!?])\s+/);
    const low = word.toLowerCase();
    const match = sentences.find(s => s.toLowerCase().includes(low));
    return (match || clean).slice(0, 220).trim();
  }

  function buildTappableHtml(text, source, tag, difficultSet = null) {
    const parts = String(text || "").split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g);
    return parts.map(part => {
      if (!part) return "";
      if (/^[A-Za-z]+(?:['’-][A-Za-z]+)*$/.test(part)) {
        const savedCls = isSavedInAnki(part) ? " saved" : "";
        const diffCls = difficultSet && difficultSet.has(part.toLowerCase()) ? " diff-word" : "";
        return `<span class="w-tok${savedCls}${diffCls}" data-w="${escapeHtml(part)}" data-src="${escapeHtml(source)}" data-tag="${escapeHtml(tag)}">${escapeHtml(part)}</span>`;
      }
      return escapeHtml(part);
    }).join("");
  }

  // Bottom Sheet: Word Meaning + English Example + Auto Persian Translation of Example -> Anki
  const wordSheetBackdrop = document.getElementById("wordSheetBackdrop");
  const sheetWordEl = document.getElementById("sheetWord");
  const sheetMeaningEl = document.getElementById("sheetMeaning");
  const sheetAltsEl = document.getElementById("sheetAlts");
  const sheetContextEl = document.getElementById("sheetContext");
  const sheetContextFaEl = document.getElementById("sheetContextFa");
  const sheetEditMeaning = document.getElementById("sheetEditMeaning");
  const sheetEditExampleFa = document.getElementById("sheetEditExampleFa");
  const sheetSaveAnkiBtn = document.getElementById("sheetSaveAnkiBtn");

  async function openWordSheet(word, contextSentence, source, tag) {
    sheetCurrentWord = word;
    sheetCurrentContext = extractSentenceAroundWord(contextSentence, word);
    sheetCurrentSource = source || "podcast";
    sheetCurrentTag = tag || "Lingua::General";

    sheetWordEl.textContent = word;
    sheetMeaningEl.textContent = "در حال ترجمه کلمه...";
    sheetAltsEl.textContent = "";
    sheetContextEl.textContent = sheetCurrentContext;
    sheetContextEl.style.display = sheetCurrentContext ? "block" : "none";
    sheetContextFaEl.style.display = sheetCurrentContext ? "block" : "none";
    sheetContextFaEl.textContent = sheetCurrentContext ? "در حال ترجمه فارسی مثال..." : "";
    sheetEditMeaning.value = "";
    sheetEditExampleFa.value = "";
    sheetSaveAnkiBtn.textContent = isSavedInAnki(word) ? "✅ ذخیره شده (به‌روزرسانی)" : "➕ ذخیره در AnkiDroid (با مثال و ترجمه فارسی)";
    wordSheetBackdrop.classList.add("open");

    // Translate word AND example sentence concurrently!
    const wPromise = lookupWord(word).catch(() => ({ main: "", alts: [] }));
    const sPromise = sheetCurrentContext ? lookupSentence(sheetCurrentContext).catch(() => "") : Promise.resolve("");

    const [wRes, sFa] = await Promise.all([wPromise, sPromise]);
    if (sheetCurrentWord !== word) return;

    sheetMeaningEl.textContent = wRes.main || "معنایی پیدا نشد";
    sheetAltsEl.textContent = wRes.alts.length ? wRes.alts.slice(0, 2).join(" | ") : "";
    sheetEditMeaning.value = wRes.main || "";

    if (sheetCurrentContext) {
      sheetContextFaEl.textContent = sFa || "ترجمه مثال در دسترس نیست (دستی وارد کن)";
      sheetEditExampleFa.value = sFa || "";
    }
  }

  function closeWordSheet() { wordSheetBackdrop.classList.remove("open"); }
  document.getElementById("closeWordSheetBtn").onclick = closeWordSheet;
  wordSheetBackdrop.onclick = e => { if (e.target === wordSheetBackdrop) closeWordSheet(); };
  document.getElementById("sheetSpeakBtn").onclick = () => speakEnglish(sheetCurrentWord);

  sheetSaveAnkiBtn.onclick = () => {
    const meaning = (sheetEditMeaning.value || sheetMeaningEl.textContent || "").trim();
    const exampleFa = (sheetEditExampleFa.value || "").trim();
    if (!sheetCurrentWord || !meaning || meaning.startsWith("در حال")) {
      showToast("اول معنی فارسی کلمه را وارد کن");
      return;
    }
    addCardToAnki({
      front: sheetCurrentWord,
      back: meaning,
      example: sheetCurrentContext,
      exampleFa,
      source: sheetCurrentSource,
      tag: sheetCurrentTag
    });
    showToast(`✅ «${sheetCurrentWord}» با مثال و ترجمه فارسی به Anki اضافه شد!`);
    closeWordSheet();
  };

  document.addEventListener("click", e => {
    const tok = e.target.closest(".w-tok");
    if (!tok) return;
    e.stopPropagation();
    const w = tok.dataset.w;
    const src = tok.dataset.src || "podcast";
    const tag = tok.dataset.tag || "Lingua::General";
    const container = tok.closest(".bi-sent-en, .lyric-en-txt, p, .script-line, .movie-live-sub");
    const ctx = container ? container.textContent.replace(/^\d{1,2}:\d{2}\s*/, "").trim() : "";
    openWordSheet(w, ctx, src, tag);
  });

  // ====== Multi-Key + Multimodal Free Gemini Engine ======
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
    if (low.includes("location is not supported")) return { code: "GEO_BLOCKED", fa: "تحریم IP — VPN را روی اروپا/آمریکا روشن کن" };
    if (low.includes("api_key_invalid") || low.includes("api key not valid")) return { code: "INVALID_KEY", fa: `کلید روی این سرور معتبر نیست: ${msg}` };
    if (status === 429 || low.includes("resource_exhausted") || low.includes("quota")) return { code: "QUOTA", fa: "سهمیه رایگان موقتاً پر شده (429)" };
    if (status === 503 || low.includes("overloaded") || low.includes("unavailable")) return { code: "OVERLOADED", fa: "سرور مدل شلوغ است (503)" };
    if (status === 404 || low.includes("not found")) return { code: "NOT_FOUND", fa: "این مدل در دسترس نیست (404)" };
    if (status === 401 || status === 403 || low.includes("permission_denied")) return { code: "FORBIDDEN", fa: `عدم دسترسی کلید (${status}): ${msg}` };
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
    useGoogleSearch = false,
    temperature = 0.25,
    onStatus = null,
    collectDiagnostics = false
  }) {
    const keys = getGeminiKeyList();
    if (!keys.length) throw new Error("کلید API وارد نشده است (از تنظیمات ⚙️ وارد کن)");

    const payloadContents = contents || [{ role: "user", parts: parts || [{ text: prompt }] }];
    const attempts = [];

    for (let ki = 0; ki < keys.length; ki++) {
      const key = keys[ki];
      const isAqKey = /^AQ\./.test(key);
      const endpoints = [{
        name: "AI Studio",
        buildUrl: m => `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`,
        getModels: () => discoverModelsForAiStudio(key)
      }];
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

          const bodyObj = { contents: payloadContents, generationConfig: { temperature } };
          if (useGoogleSearch) {
            bodyObj.tools = [{ google_search: {} }];
          } else if (jsonMode) {
            bodyObj.generationConfig.responseMimeType = "application/json";
          }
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
            if (!txt) { attempts.push({ keyTag, model, code: "EMPTY", fa: "پاسخ خالی" }); continue; }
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
    const fenced = c.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (fenced) c = fenced[1].trim();
    const firstBrace = c.indexOf("{");
    const lastBrace = c.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      c = c.slice(firstBrace, lastBrace + 1);
    }
    return c;
  }

  // ====== Bottom Navigation ======
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.view;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === target));
      document.getElementById("mainViews").scrollTop = 0;
      if (target === "viewPodcasts") renderPodcastsHome();
      if (target === "viewAnki") renderAnkiList();
    };
  });

  // =========================================================================
  // MODULE 1: TACTICS FOR LISTENING (Full Vocab DB + Page Correction + Exam Lock)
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
  const bookPhotosBox = document.getElementById("bookPhotosBox");
  const unitPhotosStrip = document.getElementById("unitPhotosStrip");
  const bookPhotoImg = document.getElementById("bookPhotoImg");
  const photoCorrectionOutput = document.getElementById("photoCorrectionOutput");
  const unitLessonOutput = document.getElementById("unitLessonOutput");
  const unitTutorPanel = document.getElementById("unitTutorPanel");
  const unitChatFeed = document.getElementById("unitChatFeed");
  const unitChatInput = document.getElementById("unitChatInput");

  function getUnitKey(vol = state.tactics.volume, u = state.tactics.activeUnit) {
    return `${vol}_${u}`;
  }

  function getUnitVocabWords(vol = state.tactics.volume, u = state.tactics.activeUnit) {
    return (state.tactics.vocabDb?.[vol]?.[String(u)] || []).slice();
  }

  function getUnitLockState(vol, unitNum) {
    if (unitNum <= 1) return { locked: false };
    if (state.tactics.completed[`${vol}_${unitNum}`]) return { locked: false };

    // 1. Exam Lock: Unit N-1 MUST be passed first!
    if (state.settings.tacticsExamLock !== false) {
      const prevPassed = Boolean(state.tactics.completed[`${vol}_${unitNum - 1}`]);
      if (!prevPassed) {
        return {
          locked: true,
          reason: "exam",
          message: `🔒 یونیت ${unitNum} قفل است! اول باید آزمون پایان یونیت ${unitNum - 1} را با نمره حداقل ۷۵٪ پاس کنی.`
        };
      }
    }

    // 2. Optional Daily Lock
    if (state.settings.tacticsDailyLock) {
      const daysPassed = Math.max(0, diffDaysISO(state.tactics.startDate || todayISO(), todayISO()));
      const maxDay = 1 + daysPassed + (Number(state.tactics.extraUnlockedDays) || 0);
      if (unitNum > maxDay) {
        return {
          locked: true,
          reason: "daily",
          message: `🔒 سهمیه روزانه است. فردا باز می‌شود یا «باز کردن قفل روزانه» را بزن.`
        };
      }
    }
    return { locked: false };
  }

  function renderTacticsHeader() {
    const vol = state.tactics.volume || "basic";
    tacticsVolumeSelect.value = vol;
    let doneCount = 0;
    for (let i = 1; i <= 24; i++) {
      if (state.tactics.completed[`${vol}_${i}`]) doneCount++;
    }
    const pct = Math.round((doneCount / 24) * 100);
    document.getElementById("tacticsProgressLabel").textContent = `${doneCount} از 24 یونیت پاس‌شده`;
    document.getElementById("tacticsProgressPct").textContent = `${pct}%`;
    document.getElementById("tacticsProgressFill").style.width = `${pct}%`;

    document.getElementById("unlockNextDayBtn").style.display = state.settings.tacticsDailyLock ? "inline-flex" : "none";

    const u = state.tactics.activeUnit || 1;
    const titles = TACTICS_SYLLABUS[vol] || TACTICS_SYLLABUS.basic;
    const vocabWords = getUnitVocabWords(vol, u);
    const score = state.tactics.examScores[getUnitKey()];

    document.getElementById("activeUnitBadge").textContent = `${vol.toUpperCase()} • Unit ${u}`;
    document.getElementById("activeUnitTitle").textContent = titles[u - 1] || `Unit ${u}`;
    document.getElementById("activeUnitVocabCountPill").textContent = vocabWords.length
      ? `📚 ${vocabWords.length} لغت در بانک`
      : `⚠️ بانک کلمات این یونیت خالی است`;

    const scorePill = document.getElementById("activeUnitScorePill");
    if (score !== undefined && score !== null) {
      scorePill.style.display = "inline-block";
      scorePill.className = "pill " + (score >= 75 ? "green" : "streak");
      scorePill.textContent = `آزمون: ${score}%`;
    } else {
      scorePill.style.display = "none";
    }

    unitsGrid.innerHTML = "";
    for (let i = 1; i <= 24; i++) {
      const done = Boolean(state.tactics.completed[`${vol}_${i}`]);
      const lock = getUnitLockState(vol, i);
      const sc = state.tactics.examScores[`${vol}_${i}`];
      const wCnt = getUnitVocabWords(vol, i).length;
      const tile = document.createElement("div");
      tile.className = "unit-tile" + (i === u ? " active" : "") + (done ? " done" : "") + (lock.locked ? " locked" : "");
      tile.innerHTML = `
        <div class="u-num"><span>یونیت ${i}</span><span>${done ? "✅" : (lock.locked ? "🔒" : "🎧")}</span></div>
        <div class="u-name">${escapeHtml(titles[i - 1] || "")}</div>
        <div class="u-sub">${sc !== undefined ? `آزمون ${sc}%` : (wCnt ? `${wCnt} لغت` : "بدون بانک")}</div>
      `;
      tile.onclick = () => {
        if (lock.locked) {
          showToast(lock.message);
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
    activePhotoId = "";
    activePhotoDataUrl = "";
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

    // 1. Audio Tracks
    const tracks = state.tactics.tracksMeta[key] || [];
    unitTracksStrip.innerHTML = "";
    tracks.forEach((tr, idx) => {
      const chip = document.createElement("div");
      chip.className = "track-chip" + (tr.id === activeTrackId ? " active" : "");
      chip.innerHTML = `<span>🎵 ${escapeHtml(tr.name.slice(0, 24))}</span><span class="track-del" title="حذف">✕</span>`;
      chip.onclick = e => {
        if (e.target.classList.contains("track-del")) { e.stopPropagation(); deleteUnitTrack(tr.id); return; }
        playUnitTrack(tr);
      };
      unitTracksStrip.appendChild(chip);
      if (idx === 0 && !activeTrackId) playUnitTrack(tr, false);
    });

    // 2. Book Page Photos (supports multiple pages per unit)
    const photos = state.tactics.photosMeta[key] || [];
    unitPhotosStrip.innerHTML = "";
    if (!photos.length) {
      bookPhotosBox.style.display = "none";
      photoCorrectionOutput.innerHTML = "";
      return;
    }

    bookPhotosBox.style.display = "flex";
    photos.forEach((ph, idx) => {
      const chip = document.createElement("div");
      chip.className = "track-chip" + (ph.id === activePhotoId ? " active" : "");
      chip.innerHTML = `<span>📷 صفحه ${idx + 1}</span>`;
      chip.onclick = () => selectUnitPhoto(ph.id);
      unitPhotosStrip.appendChild(chip);
    });

    const targetId = photos.some(p => p.id === activePhotoId) ? activePhotoId : photos[photos.length - 1].id;
    await selectUnitPhoto(targetId);
  }

  async function selectUnitPhoto(photoId) {
    activePhotoId = photoId;
    const dataUrl = await idbGet(`photo_${photoId}`).catch(() => "");
    activePhotoDataUrl = dataUrl || "";
    bookPhotoImg.src = activePhotoDataUrl;
    const photos = state.tactics.photosMeta[getUnitKey()] || [];
    unitPhotosStrip.querySelectorAll(".track-chip").forEach((c, idx) => {
      c.classList.toggle("active", photos[idx]?.id === photoId);
    });
    renderPhotoCorrectionResult(state.tactics.photoCorrections[photoId]);
  }

  async function playUnitTrack(tr, autoPlay = true) {
    try {
      const blob = await idbGet(`track_${tr.id}`);
      if (!blob) { showToast("فایل صوتی پیدا نشد — دوباره اضافه کن"); return; }
      activeTrackId = tr.id;
      activeTrackBlob = blob;
      resetAudioLoop();
      tacticsAudio.src = URL.createObjectURL(blob);
      tacticsAudio.playbackRate = Number(audioSpeedSelect.value) || 1;
      audioNowLabel.textContent = `🎵 ${tr.name}`;
      if (autoPlay) tacticsAudio.play().catch(() => {});
      const list = state.tactics.tracksMeta[getUnitKey()] || [];
      unitTracksStrip.querySelectorAll(".track-chip").forEach((c, idx) => {
        c.classList.toggle("active", list[idx]?.id === tr.id);
      });
    } catch (_) {
      showToast("خطا در پخش صوت");
    }
  }

  async function deleteUnitTrack(trackId) {
    const key = getUnitKey();
    state.tactics.tracksMeta[key] = (state.tactics.tracksMeta[key] || []).filter(t => t.id !== trackId);
    saveState();
    await idbDelete(`track_${trackId}`).catch(() => {});
    if (activeTrackId === trackId) { activeTrackId = ""; activeTrackBlob = null; tacticsAudio.pause(); tacticsAudio.removeAttribute("src"); }
    await loadUnitMedia();
  }

  // Audio Controls + A-B Loop
  function resetAudioLoop() {
    loopPointA = null; loopPointB = null;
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
    if (dur) { audioDurTime.textContent = formatTime(dur); audioSeekSlider.value = (cur / dur) * 100; }
    if (loopPointA !== null && loopPointB !== null && cur >= loopPointB) tacticsAudio.currentTime = loopPointA;
  };
  audioSeekSlider.oninput = () => { if (tacticsAudio.duration) tacticsAudio.currentTime = (Number(audioSeekSlider.value) / 100) * tacticsAudio.duration; };
  audioLoopBtn.onclick = () => {
    if (!tacticsAudio.src) { showToast("اول فایل صوتی باز کن"); return; }
    if (loopPointA === null) {
      loopPointA = tacticsAudio.currentTime || 0;
      audioLoopBtn.classList.add("active");
      audioLoopBtn.textContent = "🔁 تنظیم B";
      audioLoopStatus.style.display = "block";
      audioLoopStatus.textContent = `نقطه A ثبت شد (${formatTime(loopPointA)}) — انتهای جمله دوباره بزن`;
    } else if (loopPointB === null) {
      const cur = tacticsAudio.currentTime || 0;
      if (cur <= loopPointA + 0.5) { showToast("نقطه B باید بعد از A باشد"); return; }
      loopPointB = cur;
      audioLoopBtn.textContent = "🔁 خاموش";
      audioLoopStatus.textContent = `🔁 تکرار خودکار ${formatTime(loopPointA)} تا ${formatTime(loopPointB)} فعال است`;
      tacticsAudio.currentTime = loopPointA;
      tacticsAudio.play().catch(() => {});
    } else {
      resetAudioLoop();
      showToast("تکرار A-B خاموش شد");
    }
  };

  // Add Audio & Book Page Photos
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
    showToast(`🎵 ${files.length} فایل صوتی ذخیره شد`);
    await loadUnitMedia();
    const list = state.tactics.tracksMeta[key];
    if (list.length) playUnitTrack(list[list.length - 1], false);
  };

  document.getElementById("addBookPhotoBtn").onclick = () => document.getElementById("unitPhotoInput").click();
  document.getElementById("unitPhotoInput").onchange = async e => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const key = getUnitKey();
    if (!state.tactics.photosMeta[key]) state.tactics.photosMeta[key] = [];
    let lastId = "";
    for (const f of files) {
      const dataUrl = await compressImageFile(f, 1400);
      const id = "ph_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      await idbPut(`photo_${id}`, dataUrl);
      state.tactics.photosMeta[key].push({ id, name: f.name });
      lastId = id;
    }
    activePhotoId = lastId;
    saveState();
    showToast(`📷 ${files.length} عکس صفحه کتاب اضافه شد — حالا دکمه تصحیح را بزن!`);
    await loadUnitMedia();
  };

  document.getElementById("removeActivePhotoBtn").onclick = async () => {
    if (!activePhotoId) return;
    const key = getUnitKey();
    state.tactics.photosMeta[key] = (state.tactics.photosMeta[key] || []).filter(p => p.id !== activePhotoId);
    delete state.tactics.photoCorrections[activePhotoId];
    await idbDelete(`photo_${activePhotoId}`).catch(() => {});
    activePhotoId = "";
    activePhotoDataUrl = "";
    saveState();
    await loadUnitMedia();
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
  document.getElementById("unlockNextDayBtn").onclick = () => {
    state.tactics.extraUnlockedDays = (Number(state.tactics.extraUnlockedDays) || 0) + 1;
    saveState();
    renderTacticsHeader();
    showToast("🔓 قفل روزانه یک روز جلوتر باز شد");
  };

  // ====== Book Page Photo Correction + Page Flashcards ======
  function renderPhotoCorrectionResult(data) {
    photoCorrectionOutput.innerHTML = "";
    if (!data) return;
    const unitTag = `Lingua::Tactics::${state.tactics.volume}_U${String(state.tactics.activeUnit).padStart(2, "0")}_Page`;
    let html = "";

    if (data.summaryFa) {
      html += `<div class="ai-section-card"><h4>📋 نتیجه بررسی و تصحیح این صفحه</h4><div>${renderMd(data.summaryFa)}</div></div>`;
    }

    if (data.corrections?.length) {
      html += `<div class="ai-section-card"><h4>✏️ تصحیح تک‌تک تمرین‌ها</h4>
        ${data.corrections.map(c => `
          <div class="correction-item ${c.status === "ok" ? "ok" : "fix"}">
            <div><b>${c.status === "ok" ? "✅" : "❌"} ${escapeHtml(c.item || "")}</b></div>
            ${c.studentAnswer ? `<div class="muted-xs">پاسخ تو: ${escapeHtml(c.studentAnswer)}</div>` : ""}
            ${c.status !== "ok" && c.correctAnswer ? `<div style="color:#6ee7b7;">پاسخ درست: <b>${escapeHtml(c.correctAnswer)}</b></div>` : ""}
            ${c.explanationFa ? `<div>${renderMd(c.explanationFa)}</div>` : ""}
          </div>`).join("")}
      </div>`;
    }

    if (data.pageFlashcards?.length) {
      html += `<div class="ai-section-card">
        <div class="row-between wrap gap-6">
          <h4>🃏 فلش‌کارت‌های استخراج‌شده از همین صفحه (${data.pageFlashcards.length} کارت)</h4>
          <button class="mini-btn green" id="saveAllPageCardsBtn">➕ ذخیره همه در Anki</button>
        </div>
        ${data.pageFlashcards.map((fc, i) => `
          <div class="extract-item">
            <div class="extract-head">
              <span class="extract-en">${escapeHtml(fc.phrase)}</span>
              <div class="row gap-6">
                <button class="mini-btn" data-speak="${escapeHtml(fc.phrase)}">🔊</button>
                <button class="mini-btn green page-save-fc" data-i="${i}">➕ Anki</button>
              </div>
            </div>
            <div class="extract-fa">${escapeHtml(fc.meaningFa)}</div>
            ${fc.example ? `<div class="extract-ex">${escapeHtml(fc.example)}</div>` : ""}
            ${fc.exampleFa ? `<div class="extract-ex-fa">${escapeHtml(fc.exampleFa)}</div>` : ""}
          </div>`).join("")}
      </div>`;
    }

    photoCorrectionOutput.innerHTML = html;
    photoCorrectionOutput.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
    photoCorrectionOutput.querySelectorAll(".page-save-fc").forEach(b => {
      b.onclick = () => {
        const fc = data.pageFlashcards[Number(b.dataset.i)];
        addCardToAnki({ front: fc.phrase, back: fc.meaningFa, example: fc.example, exampleFa: fc.exampleFa, source: "tactics", tag: unitTag });
        b.textContent = "✅ ذخیره شد";
      };
    });
    const allBtn = document.getElementById("saveAllPageCardsBtn");
    if (allBtn) {
      allBtn.onclick = () => {
        data.pageFlashcards.forEach(fc => addCardToAnki({ front: fc.phrase, back: fc.meaningFa, example: fc.example, exampleFa: fc.exampleFa, source: "tactics", tag: unitTag }));
        showToast(`✅ ${data.pageFlashcards.length} فلش‌کارت صفحه با مثال و ترجمه فارسی به Anki اضافه شد!`);
      };
    }
  }

  document.getElementById("correctPhotoBtn").onclick = async () => {
    if (!activePhotoDataUrl || !activePhotoDataUrl.includes(",")) { showToast("اول عکس صفحه کتاب را انتخاب کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید Gemini API را در تنظیمات وارد کن"); openSettingsModal(); return; }

    photoCorrectionOutput.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div id="photoCorrSt">استاد در حال خواندن جواب‌هایت روی عکس صفحه کتاب...</div></div>`;
    try {
      const parts = [{ inlineData: { mimeType: "image/jpeg", data: activePhotoDataUrl.split(",")[1] } }];
      let audioNote = "No MP3 audio attached; check answers using textbook content and standard Tactics for Listening answer keys.";
      if (activeTrackBlob && activeTrackBlob.size <= 14 * 1024 * 1024) {
        const stEl = document.getElementById("photoCorrSt");
        if (stEl) stEl.textContent = "🎧 در حال تطبیق جواب‌های روی عکس با فایل صوتی یونیت...";
        const b64 = await blobToBase64(activeTrackBlob);
        parts.push({ inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: b64 } });
        audioNote = "The actual MP3 listening track for this unit is ALSO attached! Listen to the audio carefully to grade every single written/circled/checked answer on the textbook photo accurately!";
      }

      const vol = state.tactics.volume;
      const u = state.tactics.activeUnit;
      const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;

      parts.push({
        text: `You are a sharp, encouraging Persian English teacher grading a student's physical workbook page photo from Oxford Tactics for Listening (${vol.toUpperCase()}, Unit ${u}: "${title}").
${audioNote}

Tasks:
1. Carefully inspect all handwritten, circled, checked, or filled-in answers on the page photo.
2. Grade each visible exercise item ("ok" or "fix") with the exact correct answer and a brief Persian explanation. (If the page has no written answers yet, explain how to do each exercise and provide key tips.)
3. Extract 8 to 12 useful English words, phrases, or expressions appearing on THIS specific page into ready-to-import Anki flashcards. For EVERY flashcard, include:
   - "phrase": English word/expression
   - "meaningFa": accurate Persian meaning
   - "example": natural English sentence from this textbook page/context
   - "exampleFa": fluent Persian translation of that exact example sentence!

Return ONLY valid JSON:
{
  "summaryFa": "ارزیابی کلی ۲-۳ جمله‌ای فارسی از عملکرد دانشجو روی این صفحه",
  "corrections": [
    { "item": "مثلاً Listening 1 - شماره ۲", "status": "ok", "studentAnswer": "پاسخ نوشته‌شده", "correctAnswer": "پاسخ درست", "explanationFa": "توضیح کوتاه فارسی" }
  ],
  "pageFlashcards": [
    { "phrase": "English word/phrase", "meaningFa": "معنی فارسی", "example": "English book example sentence.", "exampleFa": "ترجمه روان فارسی همان جمله مثال." }
  ]
}`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.2,
        onStatus: s => { const el = document.getElementById("photoCorrSt"); if (el) el.textContent = s; }
      });

      const parsed = JSON.parse(cleanJsonText(text));
      state.tactics.photoCorrections[activePhotoId] = parsed;
      saveState();
      bumpStreak();
      renderPhotoCorrectionResult(parsed);
      showToast("✅ تصحیح صفحه و استخراج فلش‌کارت‌ها انجام شد!");
    } catch (err) {
      photoCorrectionOutput.innerHTML = `<div class="ai-section-card" style="border-color:var(--red); color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // ====== Full Unit Vocabulary Teaching (ALL Words from Book Vocab DB + Example + ExampleFa) ======
  function renderUnitLesson() {
    const lesson = state.tactics.lessons[getUnitKey()];
    unitLessonOutput.innerHTML = "";
    if (!lesson) return;

    const unitTag = `Lingua::Tactics::${state.tactics.volume}_U${String(state.tactics.activeUnit).padStart(2, "0")}`;
    let html = "";

    if (lesson.overview) {
      html += `<div class="ai-section-card"><h4>🎯 راهنمای یونیت</h4><div>${renderMd(lesson.overview)}</div></div>`;
    }

    if (lesson.vocab?.length) {
      const vCards = lesson.vocab.map((v, i) => `
        <div class="extract-item">
          <div class="extract-head">
            <span class="extract-en">${escapeHtml(v.phrase)}</span>
            <div class="row gap-6">
              <button class="mini-btn" data-speak="${escapeHtml(v.phrase)}">🔊</button>
              <button class="mini-btn green unit-save-vocab" data-i="${i}">${isSavedInAnki(v.phrase) ? "✅ ذخیره شده" : "➕ Anki"}</button>
            </div>
          </div>
          <div class="extract-fa">${escapeHtml(v.meaningFa)}</div>
          ${v.example ? `<div class="extract-ex">${escapeHtml(v.example)}</div>` : ""}
          ${v.exampleFa ? `<div class="extract-ex-fa">${escapeHtml(v.exampleFa)}</div>` : ""}
        </div>`).join("");
      html += `
        <div class="ai-section-card">
          <div class="row-between wrap gap-6">
            <h4>📚 تمام لغات و عبارات این یونیت (${lesson.vocab.length} مورد)</h4>
            <button class="mini-btn green" id="saveAllUnitVocabBtn">➕ ذخیره همه (${lesson.vocab.length}) در Anki</button>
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
            <summary>📜 متن صوت / مکالمه نمونه این یونیت (بعد از گوش دادن باز کن)</summary>
            <div style="margin-top:8px; font-size:13px; line-height:1.8; color:#cbd5e1;">${renderMd(lesson.transcriptOrGuide)}</div>
          </details>
        </div>`;
    }

    unitLessonOutput.innerHTML = html;

    unitLessonOutput.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
    unitLessonOutput.querySelectorAll(".unit-save-vocab").forEach(b => {
      b.onclick = () => {
        const v = lesson.vocab[Number(b.dataset.i)];
        addCardToAnki({ front: v.phrase, back: v.meaningFa, example: v.example, exampleFa: v.exampleFa, source: "tactics", tag: unitTag });
        b.textContent = "✅ ذخیره شد";
      };
    });
    const saveAllBtn = document.getElementById("saveAllUnitVocabBtn");
    if (saveAllBtn) {
      saveAllBtn.onclick = () => {
        lesson.vocab.forEach(v => addCardToAnki({ front: v.phrase, back: v.meaningFa, example: v.example, exampleFa: v.exampleFa, source: "tactics", tag: unitTag }));
        showToast(`✅ همه ${lesson.vocab.length} کارت با مثال و ترجمه فارسی به Anki اضافه شد!`);
        renderUnitLesson();
      };
    }
  }

  document.getElementById("genUnitLessonBtn").onclick = async () => {
    if (!getGeminiKeyList().length) { showToast("اول کلید رایگان Gemini API را در تنظیمات وارد کن"); openSettingsModal(); return; }

    const vol = state.tactics.volume;
    const u = state.tactics.activeUnit;
    const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;
    const wordList = getUnitVocabWords(vol, u);

    unitLessonOutput.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div id="unitLessonSt">در حال آماده‌سازی تدریس کامل یونیت...</div></div>`;

    try {
      const allVocabItems = [];
      let overview = "";
      let listeningTraps = [];
      let transcriptOrGuide = "";

      if (wordList.length > 0) {
        // Chunk words in batches of 18 so ALL words (even 42 words in Unit 6!) are taught without JSON truncation!
        const BATCH_SIZE = 18;
        const totalBatches = Math.ceil(wordList.length / BATCH_SIZE);

        for (let b = 0; b < totalBatches; b++) {
          const slice = wordList.slice(b * BATCH_SIZE, (b + 1) * BATCH_SIZE);
          const stEl = document.getElementById("unitLessonSt");
          if (stEl) stEl.textContent = `📚 در حال ساخت معنی، مثال کتاب و ترجمه فارسی — بخش ${b + 1} از ${totalBatches} (${slice.length} لغت)...`;

          const isFirst = b === 0;
          const prompt = `You are a Persian English teacher teaching Oxford Tactics for Listening (${vol.toUpperCase()}, Unit ${u}: "${title}") to a ${state.settings.level} student.
MANDATORY: Teach EVERY SINGLE ONE of these ${slice.length} vocabulary items from the book's official Vocabulary Index — DO NOT skip or merge ANY item!

Word List (${slice.length} items):
${JSON.stringify(slice)}

For EVERY item provide:
- "phrase": exact item from list
- "meaningFa": crisp, accurate Persian meaning in this unit's context
- "example": realistic short English sentence matching Oxford Tactics for Listening dialogues
- "exampleFa": natural, fluent Persian translation of that exact English example sentence

Return ONLY valid JSON:
{
  ${isFirst ? `"overview": "توضیح کوتاه و صمیمی فارسی درباره موضوع این یونیت (۲-۳ جمله)",` : ""}
  "vocab": [
    { "phrase": "...", "meaningFa": "...", "example": "...", "exampleFa": "..." }
  ]${isFirst ? `,
  "listeningTraps": ["۳ تا ۴ نکته کوتاه درباره تلفظ تند و اتصال کلمات (Connected Speech) در این یونیت"],
  "transcriptOrGuide": "یک مکالمه نمونه کوتاه و کاربردی مرتبط با همین یونیت به انگلیسی همراه با ترجمه فارسی"` : ""}
}`;

          const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.2 });
          const parsed = JSON.parse(cleanJsonText(text));
          if (isFirst) {
            overview = parsed.overview || "";
            listeningTraps = parsed.listeningTraps || [];
            transcriptOrGuide = parsed.transcriptOrGuide || "";
          }
          if (Array.isArray(parsed.vocab)) allVocabItems.push(...parsed.vocab);
        }
      } else {
        // Fallback when unit isn't in Vocab DB yet: still generate 15 comprehensive items + remind user to import index
        const prompt = `You are a Persian English teacher teaching Oxford Tactics for Listening (${vol.toUpperCase()}, Unit ${u}: "${title}") to a ${state.settings.level} student.
Provide 15 essential words & expressions for this exact unit (each with Persian meaning, book-style English example, AND fluent Persian translation of the example).
Return ONLY valid JSON:
{
  "overview": "توضیح کوتاه فارسی درباره این یونیت (و یادآوری اینکه می‌توانی عکس صفحه Vocabulary Index این یونیت را در بانک کلمات وارد کنی تا ۱۰۰٪ دقیق شود)",
  "vocab": [{ "phrase": "...", "meaningFa": "...", "example": "...", "exampleFa": "..." }],
  "listeningTraps": ["نکته شنیداری ۱", "نکته شنیداری ۲", "نکته شنیداری ۳"],
  "transcriptOrGuide": "نمونه مکالمه دوزبانه این یونیت"
}`;
        const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.25 });
        const parsed = JSON.parse(cleanJsonText(text));
        overview = parsed.overview || "";
        listeningTraps = parsed.listeningTraps || [];
        transcriptOrGuide = parsed.transcriptOrGuide || "";
        allVocabItems.push(...(parsed.vocab || []));
      }

      state.tactics.lessons[getUnitKey()] = { overview, vocab: allVocabItems, listeningTraps, transcriptOrGuide };
      saveState();
      bumpStreak();
      renderUnitLesson();
      showToast(`✅ تدریس کامل ${allVocabItems.length} لغت این یونیت آماده شد!`);
    } catch (err) {
      unitLessonOutput.innerHTML = `<div class="ai-section-card" style="border-color:var(--red); color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // ====== Book Vocabulary Index Database Manager Modal (Photo / PDF / Manual) ======
  const vocabDbModal = document.getElementById("vocabDbModal");
  const vocabDbUnitLabel = document.getElementById("vocabDbUnitLabel");
  const vocabDbUnitCount = document.getElementById("vocabDbUnitCount");
  const vocabDbUnitTextarea = document.getElementById("vocabDbUnitTextarea");
  const vocabImportStatus = document.getElementById("vocabImportStatus");

  function openVocabDbModal() {
    const vol = state.tactics.volume;
    const u = state.tactics.activeUnit;
    const list = getUnitVocabWords(vol, u);
    vocabDbUnitLabel.textContent = `کلمات ثبت‌شده برای ${vol.toUpperCase()} — یونیت ${u}:`;
    vocabDbUnitCount.textContent = `${list.length} کلمه/عبارت`;
    vocabDbUnitTextarea.value = list.join("\n");
    vocabImportStatus.style.display = "none";
    vocabDbModal.classList.add("open");
  }

  document.getElementById("openVocabDbBtn").onclick = openVocabDbModal;
  document.getElementById("closeVocabDbBtn").onclick = () => vocabDbModal.classList.remove("open");
  vocabDbModal.onclick = e => { if (e.target === vocabDbModal) vocabDbModal.classList.remove("open"); };

  document.getElementById("saveVocabDbUnitBtn").onclick = () => {
    const vol = state.tactics.volume;
    const u = String(state.tactics.activeUnit);
    const words = vocabDbUnitTextarea.value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    if (!state.tactics.vocabDb[vol]) state.tactics.vocabDb[vol] = {};
    state.tactics.vocabDb[vol][u] = words;
    saveState();
    renderTacticsHeader();
    vocabDbModal.classList.remove("open");
    showToast(`✅ ${words.length} لغت برای یونیت ${u} ذخیره شد!`);
  };

  document.getElementById("restoreDefaultVocabBtn").onclick = () => {
    state.tactics.vocabDb = mergeDefaultVocabDb(state.tactics.vocabDb);
    saveState();
    openVocabDbModal();
    renderTacticsHeader();
    showToast("✅ بانک پیش‌فرض Basic (یونیت‌های ۱ تا ۹) بازیابی شد");
  };

  async function importVocabIndexFromMedia(fileList, isPdf = false) {
    if (!getGeminiKeyList().length) { showToast("اول کلید Gemini API را در تنظیمات وارد کن"); return; }
    const files = Array.from(fileList || []);
    if (!files.length) return;

    vocabImportStatus.style.display = "flex";
    vocabImportStatus.innerHTML = `<div style="text-align:center;"><div class="spinner"></div><div id="viSt">در حال خواندن ${isPdf ? "فایل PDF کتاب" : `${files.length} عکس صفحه Vocabulary Index`}...</div></div>`;

    try {
      const parts = [];
      if (isPdf) {
        const f = files[0];
        if (f.size > 18 * 1024 * 1024) throw new Error("حجم PDF بیشتر از ۱۸ مگابایت است — لطفاً از صفحات Vocabulary Index آخر کتاب عکس بگیر و با دکمه عکس آپلود کن.");
        const b64 = await blobToBase64(f);
        parts.push({ inlineData: { mimeType: "application/pdf", data: b64 } });
      } else {
        for (const f of files.slice(0, 6)) {
          const dataUrl = await compressImageFile(f, 1600);
          parts.push({ inlineData: { mimeType: "image/jpeg", data: dataUrl.split(",")[1] } });
        }
      }

      parts.push({
        text: `Read the "VOCABULARY INDEX" pages from this Oxford Tactics for Listening textbook (${isPdf ? "PDF" : "photos"}).
Extract EVERY SINGLE unit number (1 to 24) and EVERY SINGLE English word and phrase listed under each unit. Do NOT skip any word!
Return ONLY valid JSON:
{
  "units": {
    "1": ["word1", "phrase 2", ...],
    "2": ["..."]
  }
}`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.1,
        onStatus: s => { const el = document.getElementById("viSt"); if (el) el.textContent = s; }
      });

      const parsed = JSON.parse(cleanJsonText(text));
      const unitsObj = parsed.units || {};
      const vol = state.tactics.volume;
      if (!state.tactics.vocabDb[vol]) state.tactics.vocabDb[vol] = {};

      let unitCount = 0, wordCount = 0;
      for (const [uNum, words] of Object.entries(unitsObj)) {
        const cleanU = String(parseInt(uNum, 10));
        if (!cleanU || cleanU === "NaN" || !Array.isArray(words) || !words.length) continue;
        const merged = Array.from(new Set([...(state.tactics.vocabDb[vol][cleanU] || []), ...words.map(w => String(w).trim()).filter(Boolean)]));
        state.tactics.vocabDb[vol][cleanU] = merged;
        unitCount++;
        wordCount += words.length;
      }

      if (!unitCount) throw new Error("هیچ یونیتی در این فایل شناسایی نشد — مطمئن شو عکس صفحه Vocabulary Index واضح است.");
      saveState();
      renderTacticsHeader();
      const curList = getUnitVocabWords(vol, state.tactics.activeUnit);
      vocabDbUnitTextarea.value = curList.join("\n");
      vocabDbUnitCount.textContent = `${curList.length} کلمه/عبارت`;
      vocabImportStatus.innerHTML = `<div style="color:#6ee7b7; font-weight:700;">✅ عالی! ${wordCount} کلمه و عبارت برای ${unitCount} یونیت استخراج و به پایگاه داده کتاب اضافه شد!</div>`;
      showToast(`✅ ${wordCount} لغت در ${unitCount} یونیت ذخیره شد!`);
    } catch (err) {
      vocabImportStatus.innerHTML = `<div style="color:#fca5a5;">❌ خطا: ${escapeHtml(err.message)}</div>`;
    }
  }

  document.getElementById("importVocabPhotosBtn").onclick = () => document.getElementById("vocabIndexPhotosInput").click();
  document.getElementById("vocabIndexPhotosInput").onchange = e => { importVocabIndexFromMedia(e.target.files, false); e.target.value = ""; };
  document.getElementById("importVocabPdfBtn").onclick = () => document.getElementById("vocabIndexPdfInput").click();
  document.getElementById("vocabIndexPdfInput").onchange = e => { importVocabIndexFromMedia(e.target.files, true); e.target.value = ""; };

  // ====== Mandatory Strong 10-Question Multi-Skill Unit Mastery Exam ======
  const unitExamModal = document.getElementById("unitExamModal");
  const unitExamBody = document.getElementById("unitExamBody");

  function openUnitExamModal() {
    const vol = state.tactics.volume;
    const u = state.tactics.activeUnit;
    const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;
    document.getElementById("examModalTitle").textContent = `📝 آزمون پایان یونیت ${u}: ${title}`;
    unitExamModal.classList.add("open");

    const cached = state.tactics.exams[getUnitKey()];
    if (cached?.questions?.length) {
      currentExamData = cached;
      currentExamSelections = {};
      currentExamSubmitted = false;
      renderUnitExamUI();
    } else {
      renderUnitExamStartState();
    }
  }

  function closeUnitExamModal() {
    window.speechSynthesis?.cancel();
    unitExamModal.classList.remove("open");
  }

  document.getElementById("openUnitExamBtn").onclick = openUnitExamModal;
  document.getElementById("closeUnitExamBtn").onclick = closeUnitExamModal;
  unitExamModal.onclick = e => { if (e.target === unitExamModal) closeUnitExamModal(); };
  document.getElementById("regenUnitExamBtn").onclick = () => generateUnitMasteryExam(true);

  function renderUnitExamStartState() {
    const wCnt = getUnitVocabWords().length;
    unitExamBody.innerHTML = `
      <div class="ai-section-card" style="text-align:center; padding:22px 16px; gap:12px;">
        <h4>🎯 آزمون جامع و قفل‌بازکن پایان یونیت (۱۰ سوال)</h4>
        <p class="muted-sm">
          این آزمون برای سنجش واقعی تسلط تو روی این یونیت طراحی می‌شود و شامل ۴ بخش است:<br>
          <b>🎧 ۳ سوال لیسنینگ صوتی</b> (صوت انگلیسی پخش می‌شود و باید گزینه درست را انتخاب کنی)<br>
          <b>📚 ۳ سوال واژگان کتاب</b> (${wCnt ? `مستقیماً از ${wCnt} لغت بانک این یونیت` : "از کلمات اصلی این یونیت"})<br>
          <b>🧩 ۲ سوال گرامر و ساختار</b> • <b>💬 ۲ سوال درک مکالمه</b>
        </p>
        <p class="muted-xs" style="color:#fcd34d;">⚠️ برای باز شدن یونیت بعدی باید حداقل <b>۷۵٪ (۸ از ۱۰)</b> بگیری. غلط‌هایت هم خودکار به فلش‌کارت Anki تبدیل می‌شوند!</p>
        <button class="btn amber full" id="startGenExamBtn" style="padding:11px;">📝 ساخت و شروع آزمون ۱۰ سوالی</button>
      </div>`;
    document.getElementById("startGenExamBtn").onclick = () => generateUnitMasteryExam(false);
  }

  async function generateUnitMasteryExam(forceNew = false) {
    if (!getGeminiKeyList().length) {
      showToast("اول کلید Gemini API را در تنظیمات وارد کن");
      closeUnitExamModal();
      openSettingsModal();
      return;
    }

    const key = getUnitKey();
    if (!forceNew && state.tactics.exams[key]?.questions?.length) {
      currentExamData = state.tactics.exams[key];
      currentExamSelections = {};
      currentExamSubmitted = false;
      renderUnitExamUI();
      return;
    }

    unitExamBody.innerHTML = `<div class="ai-section-card" style="text-align:center; padding:26px;"><div class="spinner"></div><div id="examGenSt">در حال طراحی ۱۰ سوال لیسنینگ، واژگان، گرامر و مکالمه...</div></div>`;

    try {
      const vol = state.tactics.volume;
      const u = state.tactics.activeUnit;
      const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;
      const words = getUnitVocabWords(vol, u);
      const wordBlock = words.length ? `Official Unit Vocabulary Index (MUST test words from this list!): ${JSON.stringify(words)}` : "";

      const prompt = `Create a strong, well-crafted 10-question Mastery Exam for Oxford Tactics for Listening (${vol.toUpperCase()}, Unit ${u}: "${title}", student level ${state.settings.level}).
${wordBlock}

EXACT QUESTION BREAKDOWN (10 questions total):
- Questions 1-3 (type: "listening"): Provide a natural spoken English sentence or short 2-line mini-dialogue in "audioScript" (which the app will play as audio — do NOT reveal it in the question text!). In "question", ask a clear listening comprehension question (or "کدام گزینه با جمله‌ای که شنیدی مطابقت دارد؟"). Options must be realistic and test careful listening (numbers, details, synonyms, traps).
- Questions 4-6 (type: "vocab"): Test real usage of words/phrases from this unit's Vocabulary Index (sentence fill-in-the-blank or natural meaning in dialogue).
- Questions 7-8 (type: "grammar"): Test grammar/structure relevant to this unit (verb tenses, prepositions, question forms, word order).
- Questions 9-10 (type: "dialogue"): Short everyday dialogue with a missing natural response or comprehension question.

For EVERY question include a targeted "flashcard" object (for auto-saving mistakes to Anki!) with { "phrase", "meaningFa", "example", "exampleFa" }.

Return ONLY valid JSON:
{
  "questions": [
    {
      "type": "listening",
      "audioScript": "Natural English spoken text (ONLY for listening type, empty string otherwise)",
      "question": "متن سوال (فارسی یا انگلیسی واضح)",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanationFa": "توضیح کوتاه فارسی علت درست بودن پاسخ",
      "flashcard": {
        "phrase": "Key English word/structure tested",
        "meaningFa": "معنی یا نکته فارسی",
        "example": "Short natural English example sentence",
        "exampleFa": "ترجمه روان فارسی همان جمله مثال"
      }
    }
  ]
}`;

      const { text } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.3,
        onStatus: s => { const el = document.getElementById("examGenSt"); if (el) el.textContent = s; }
      });

      const parsed = JSON.parse(cleanJsonText(text));
      if (!parsed.questions?.length) throw new Error("سوالی تولید نشد");
      currentExamData = parsed;
      currentExamSelections = {};
      currentExamSubmitted = false;
      state.tactics.exams[key] = parsed;
      saveState();
      renderUnitExamUI();
    } catch (err) {
      unitExamBody.innerHTML = `<div class="ai-section-card" style="text-align:center; color:#fca5a5;"><h4>خطا در ساخت آزمون</h4><p>${escapeHtml(err.message)}</p><button class="btn amber" id="retryExamBtn">🔄 تلاش مجدد</button></div>`;
      document.getElementById("retryExamBtn").onclick = () => generateUnitMasteryExam(true);
    }
  }

  function renderUnitExamUI() {
    if (!currentExamData?.questions?.length) { renderUnitExamStartState(); return; }
    const qs = currentExamData.questions;
    const typeLabels = {
      listening: "🎧 لیسنینگ (شنیداری)",
      vocab: "📚 واژگان یونیت",
      grammar: "🧩 گرامر و ساختار",
      dialogue: "💬 درک مکالمه"
    };

    let html = "";

    if (currentExamSubmitted) {
      let correct = 0;
      const missed = [];
      qs.forEach((q, i) => {
        if (currentExamSelections[i] === q.correctIndex) correct++;
        else missed.push(q);
      });
      const pct = Math.round((correct / qs.length) * 100);
      const passed = pct >= 75;
      const nextU = Math.min(24, state.tactics.activeUnit + 1);

      html += `
        <div class="exam-result-card ${passed ? "pass" : "fail"}">
          <h4 style="font-size:15.5px;">${passed ? "🎉 آفرین! آزمون را پاس کردی و یونیت بعدی باز شد!" : "⛔ نمره زیر ۷۵٪ شد — یونیت بعدی هنوز قفل است!"}</h4>
          <div style="font-size:13.5px;">نمره تو: <b>${correct} از ${qs.length} (${pct}%)</b> ${missed.length ? `• ${missed.length} غلط (نکات غلط‌ها خودکار وارد Anki شدند!)` : "• عالی بدون غلط!"}</div>
          <div class="row gap-8 wrap">
            ${passed && state.tactics.activeUnit < 24 ? `<button class="btn green" id="examGoNextUnitBtn">🔓 رفتن به یونیت ${nextU}</button>` : ""}
            <button class="btn amber" id="examRetakeBtn">🔄 آزمون جدید (تلاش مجدد)</button>
          </div>
        </div>`;
    }

    qs.forEach((q, qi) => {
      const picked = currentExamSelections[qi];
      const t = q.type || "vocab";
      html += `<div class="exam-q-card">
        <span class="exam-q-badge ${escapeHtml(t)}">${qi + 1}. ${typeLabels[t] || t}</span>
        ${t === "listening" && q.audioScript ? `
          <div class="exam-listen-bar">
            <button class="btn sm cyan exam-play-tts" data-qi="${qi}" data-rate="0.95">🔊 پخش صوت سوال</button>
            <button class="btn sm exam-play-tts" data-qi="${qi}" data-rate="0.72">🐢 پخش آهسته</button>
            <span class="muted-xs">${currentExamSubmitted ? "متن صوت پایین نمایش داده شد" : "اول گوش بده و گزینه درست را انتخاب کن"}</span>
          </div>
          ${currentExamSubmitted ? `<div class="extract-ex">📜 <b>متن صوت:</b> ${escapeHtml(q.audioScript)}</div>` : ""}
        ` : ""}
        <div style="font-size:13.5px; font-weight:600; line-height:1.7;">${renderMd(q.question)}</div>
        <div class="stack-list" style="gap:6px;">
          ${(q.options || []).map((opt, oi) => {
            let cls = "exam-opt";
            if (!currentExamSubmitted && picked === oi) cls += " selected";
            if (currentExamSubmitted) {
              if (oi === q.correctIndex) cls += " correct";
              else if (picked === oi && oi !== q.correctIndex) cls += " wrong";
            }
            return `<div class="${cls}" data-qi="${qi}" data-oi="${oi}">
              <span style="font-weight:700;">${["A", "B", "C", "D"][oi] || oi + 1})</span>
              <span style="flex:1; direction:ltr; text-align:left;">${escapeHtml(opt)}</span>
            </div>`;
          }).join("")}
        </div>
        ${currentExamSubmitted && q.explanationFa ? `<div class="exam-exp">💡 ${renderMd(q.explanationFa)}</div>` : ""}
      </div>`;
    });

    if (!currentExamSubmitted) {
      html += `<button class="btn primary full" id="submitUnitExamBtn" style="padding:12px; font-size:14px;">✅ ثبت و تصحیح آزمون پایان یونیت</button>`;
    }

    unitExamBody.innerHTML = html;

    unitExamBody.querySelectorAll(".exam-play-tts").forEach(btn => {
      btn.onclick = () => {
        const q = qs[Number(btn.dataset.qi)];
        if (q?.audioScript) speakEnglish(q.audioScript, Number(btn.dataset.rate) || 0.95);
      };
    });

    if (!currentExamSubmitted) {
      unitExamBody.querySelectorAll(".exam-opt").forEach(el => {
        el.onclick = () => {
          currentExamSelections[Number(el.dataset.qi)] = Number(el.dataset.oi);
          renderUnitExamUI();
        };
      });
      document.getElementById("submitUnitExamBtn").onclick = () => {
        if (Object.keys(currentExamSelections).length < qs.length) {
          showToast(`لطفاً به همه ${qs.length} سوال پاسخ بده (${Object.keys(currentExamSelections).length}/${qs.length})`);
          return;
        }
        currentExamSubmitted = true;
        let correct = 0;
        const unitTag = `Lingua::Tactics::${state.tactics.volume}_U${String(state.tactics.activeUnit).padStart(2, "0")}_Exam`;
        let addedMistakes = 0;

        qs.forEach((q, i) => {
          if (currentExamSelections[i] === q.correctIndex) {
            correct++;
          } else if (q.flashcard?.phrase && q.flashcard?.meaningFa) {
            addCardToAnki({
              front: q.flashcard.phrase,
              back: q.flashcard.meaningFa,
              example: q.flashcard.example || q.audioScript || "",
              exampleFa: q.flashcard.exampleFa || "",
              source: "tactics",
              tag: unitTag
            });
            addedMistakes++;
          }
        });

        const pct = Math.round((correct / qs.length) * 100);
        const key = getUnitKey();
        state.tactics.examScores[key] = Math.max(state.tactics.examScores[key] || 0, pct);
        if (pct >= 75) {
          state.tactics.completed[key] = true;
          bumpStreak();
        }
        saveState();
        renderTacticsHeader();
        renderUnitExamUI();
        unitExamBody.scrollTop = 0;
        if (addedMistakes > 0) showToast(`🃏 ${addedMistakes} نکته از غلط‌های آزمون خودکار به Anki اضافه شد!`);
      };
    } else {
      const nextBtn = document.getElementById("examGoNextUnitBtn");
      if (nextBtn) nextBtn.onclick = () => {
        closeUnitExamModal();
        selectTacticsUnit(Math.min(24, state.tactics.activeUnit + 1));
      };
      const retBtn = document.getElementById("examRetakeBtn");
      if (retBtn) retBtn.onclick = () => generateUnitMasteryExam(true);
    }
  }

  // Tactics Tutor Chat
  document.getElementById("openUnitTutorToggleBtn").onclick = () => {
    unitTutorPanel.style.display = unitTutorPanel.style.display === "none" ? "flex" : "none";
    if (unitTutorPanel.style.display === "flex") renderUnitChat();
  };

  function renderUnitChat() {
    const hist = state.tactics.chats[getUnitKey()] || [];
    unitChatFeed.innerHTML = "";
    if (!hist.length) {
      unitChatFeed.innerHTML = `<div class="chat-msg assistant">سلام! هر سوالی از فایل صوتی، کلمات یا تمرین‌های این یونیت داری همین‌جا بپرس تا ساده توضیح بدهم.</div>`;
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
    if (!getGeminiKeyList().length) { showToast("اول کلید API را در تنظیمات وارد کن"); openSettingsModal(); return; }
    if (customPrompt === null) unitChatInput.value = "";
    const key = getUnitKey();
    if (!state.tactics.chats[key]) state.tactics.chats[key] = [];
    state.tactics.chats[key].push({ role: "user", text });
    renderUnitChat();

    const loadDiv = document.createElement("div");
    loadDiv.className = "chat-msg assistant";
    loadDiv.textContent = "⏳ استاد در حال پاسخ...";
    unitChatFeed.appendChild(loadDiv);
    unitChatFeed.scrollTop = unitChatFeed.scrollHeight;

    try {
      const vol = state.tactics.volume;
      const u = state.tactics.activeUnit;
      const title = (TACTICS_SYLLABUS[vol] || [])[u - 1] || `Unit ${u}`;
      const sys = `You are a warm Persian English teacher coaching a ${state.settings.level} student studying Oxford Tactics for Listening (${vol}, Unit ${u}: ${title}). Focus strictly on Listening & Reading comprehension (no speaking tasks). Explain clearly in Persian.`;
      const history = state.tactics.chats[key].slice(-8);
      const apiContents = [];
      for (let i = 0; i < history.length; i++) {
        const m = history[i];
        const parts = [];
        if (i === history.length - 1 && m.role === "user") {
          if (activeTrackBlob && activeTrackBlob.size <= 12 * 1024 * 1024) {
            parts.push({ inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: await blobToBase64(activeTrackBlob) } });
          }
          if (activePhotoDataUrl && activePhotoDataUrl.includes(",")) {
            parts.push({ inlineData: { mimeType: "image/jpeg", data: activePhotoDataUrl.split(",")[1] } });
          }
        }
        parts.push({ text: m.text });
        apiContents.push({ role: m.role === "user" ? "user" : "model", parts });
      }
      const { text: reply, model } = await callGeminiSmart({ contents: apiContents, systemInstruction: sys, temperature: 0.35 });
      state.tactics.chats[key].push({ role: "assistant", text: reply, model });
      saveState();
      renderUnitChat();
    } catch (err) {
      loadDiv.textContent = `❌ ${err.message}`;
    }
  }

  document.getElementById("unitChatSendBtn").onclick = () => sendUnitChat();
  document.getElementById("clearUnitChatBtn").onclick = () => { state.tactics.chats[getUnitKey()] = []; saveState(); renderUnitChat(); };
  document.querySelectorAll(".unit-chip").forEach(btn => { btn.onclick = () => sendUnitChat(btn.dataset.prompt); });

  // =========================================================================
  // MODULE 2: PODCAST STUDIO (VOA LEARNING ENGLISH + EASY STORIES + BBC 6 MIN)
  // 5-Layer Resilient RSS Fetcher + Real MP3 Player + Auto Transcript + Anki
  // =========================================================================
  const podSourceDesc = document.getElementById("podSourceDesc");
  const podVoaSubTabs = document.getElementById("podVoaSubTabs");
  const podEasyLevelTabs = document.getElementById("podEasyLevelTabs");
  const podFeedMeta = document.getElementById("podFeedMeta");
  const podOpenSiteBtn = document.getElementById("podOpenSiteBtn");
  const podEpisodeList = document.getElementById("podEpisodeList");
  const podStudioCard = document.getElementById("podStudioCard");

  const podStudioThumb = document.getElementById("podStudioThumb");
  const podStudioBadge = document.getElementById("podStudioBadge");
  const podStudioTitle = document.getElementById("podStudioTitle");
  const podStudioDate = document.getElementById("podStudioDate");
  const podEpExtLink = document.getElementById("podEpExtLink");
  const podToggleListenedBtn = document.getElementById("podToggleListenedBtn");

  const podAudio = document.getElementById("podAudio");
  const podAudioStatus = document.getElementById("podAudioStatus");
  const podCurTime = document.getElementById("podCurTime");
  const podDurTime = document.getElementById("podDurTime");
  const podSeekSlider = document.getElementById("podSeekSlider");
  const podPlayBtn = document.getElementById("podPlayBtn");
  const podSpeedSelect = document.getElementById("podSpeedSelect");
  const podDirectMp3Link = document.getElementById("podDirectMp3Link");

  const podFetchTranscriptBtn = document.getElementById("podFetchTranscriptBtn");
  const podPasteTranscriptBtn = document.getElementById("podPasteTranscriptBtn");
  const podTranscriptHint = document.getElementById("podTranscriptHint");
  const podTranscriptBody = document.getElementById("podTranscriptBody");
  const podTranslateBtn = document.getElementById("podTranslateBtn");
  const podExtractVocabBtn = document.getElementById("podExtractVocabBtn");
  const podQuizBtn = document.getElementById("podQuizBtn");
  const podVocabOutputBox = document.getElementById("podVocabOutputBox");
  const podQuizOutputBox = document.getElementById("podQuizOutputBox");

  function stripHtmlClean(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = String(html || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n\n")
      .replace(/<\/li>/gi, "\n");
    return (tmp.textContent || tmp.innerText || "")
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function isBotChallengeText(text) {
    const low = String(text || "").toLowerCase();
    return (
      low.includes("quick security check") ||
      low.includes("confirm you are human") ||
      low.includes("verify you are human") ||
      low.includes("just a moment...") ||
      low.includes("checking your browser") ||
      low.includes("attention required! | cloudflare") ||
      low.includes("cf-browser-verification") ||
      low.includes("access denied")
    );
  }

  function splitIntoSentences(text) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    const safe = clean
      .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|Inc|Ltd|U\.S|U\.K|E\.U|a\.m|p\.m)\./gi, m => m.replace(/\./g, "§§"))
      .replace(/(\d)\.(\d)/g, "$1§§$2");
    const rawParts = safe.split(/(?<=[.!?]["'”’)\]]*)\s+(?=[A-Z0-9"“‘(\[])/);
    return rawParts.map(s => s.replace(/§§/g, ".").trim()).filter(Boolean);
  }

  async function fetchTextWithTimeout(url, timeoutMs = 11000) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.text();
    } finally {
      clearTimeout(tid);
    }
  }

  function getActivePodcastChannel() {
    const prov = state.podcasts.provider || "voa";
    if (prov === "easystories") return PODCAST_CHANNELS.easystories;
    if (prov === "bbc") return PODCAST_CHANNELS.bbc_6min;
    const chKey = state.podcasts.voaChannel || "voa_stories";
    return PODCAST_CHANNELS[chKey] || PODCAST_CHANNELS.voa_stories;
  }

  function detectEasyStoryLevel(title, desc = "") {
    const combined = `${title} ${desc}`.toLowerCase();
    if (/pre-?intermediate/i.test(combined)) return { id: "pre", label: "Pre-Intermediate" };
    if (/\bbeginner\b/i.test(combined)) return { id: "beginner", label: "Beginner" };
    if (/\badvanced\b/i.test(combined)) return { id: "adv", label: "Advanced" };
    if (/\bintermediate\b/i.test(combined)) return { id: "inter", label: "Intermediate" };
    return { id: "", label: "" };
  }

  function makeEpisodeId(channelId, rawIdOrLink, title) {
    const seed = String(rawIdOrLink || title || "").trim();
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = ((hash << 5) - hash) + seed.charCodeAt(i);
      hash |= 0;
    }
    return `pod_${channelId}_${Math.abs(hash).toString(36)}`;
  }

  function formatPodDateShort(dateStr) {
    if (!dateStr) return "";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return String(dateStr).slice(0, 16);
      return d.toISOString().slice(0, 10);
    } catch (_) {
      return String(dateStr).slice(0, 16);
    }
  }

  function parseDurationLabel(rawDur) {
    const s = String(rawDur || "").trim();
    if (!s) return "";
    if (/^\d+$/.test(s)) {
      const sec = Number(s);
      return sec > 0 ? formatTime(sec) : "";
    }
    return s.replace(/^00:/, "");
  }

  function parseRssXmlToEpisodes(xmlText, channel) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "text/xml");
    if (doc.querySelector("parsererror")) throw new Error("Invalid XML");

    const chImg = doc.querySelector("channel > image > url")?.textContent?.trim()
      || doc.getElementsByTagName("itunes:image")[0]?.getAttribute("href")
      || "";

    const items = Array.from(doc.querySelectorAll("item")).slice(0, 24);
    const episodes = [];
    for (const item of items) {
      const title = (item.querySelector("title")?.textContent || "").trim();
      if (!title) continue;
      const link = (item.querySelector("link")?.textContent || "").trim();
      const guid = (item.querySelector("guid")?.textContent || link || title).trim();
      const pubDate = formatPodDateShort(item.querySelector("pubDate")?.textContent || "");

      let audioUrl = "";
      const enc = item.querySelector("enclosure");
      if (enc && enc.getAttribute("url")) audioUrl = enc.getAttribute("url").trim();
      if (!audioUrl) {
        const media = item.getElementsByTagName("media:content")[0];
        if (media && media.getAttribute("url")) audioUrl = media.getAttribute("url").trim();
      }

      const rawDesc = item.getElementsByTagName("content:encoded")[0]?.textContent
        || item.querySelector("description")?.textContent
        || "";
      const cleanDesc = stripHtmlClean(rawDesc);

      const durEl = item.getElementsByTagName("itunes:duration")[0];
      const duration = parseDurationLabel(durEl?.textContent || "");

      const itImg = item.getElementsByTagName("itunes:image")[0]?.getAttribute("href")
        || item.getElementsByTagName("media:thumbnail")[0]?.getAttribute("url")
        || chImg;

      const lvl = channel.provider === "easystories" ? detectEasyStoryLevel(title, cleanDesc.slice(0, 140)) : { id: "", label: "" };

      episodes.push({
        id: makeEpisodeId(channel.id, guid, title),
        channelId: channel.id,
        provider: channel.provider,
        badge: channel.badge,
        title,
        link: link || channel.siteUrl,
        audioUrl,
        pubDate,
        duration,
        image: itImg || "",
        description: cleanDesc,
        levelId: lvl.id,
        levelLabel: lvl.label
      });
    }
    if (!episodes.length) throw new Error("No episodes in XML");
    return episodes;
  }

  function parseRss2JsonToEpisodes(jsonObj, channel) {
    if (!jsonObj || jsonObj.status !== "ok" || !Array.isArray(jsonObj.items) || !jsonObj.items.length) {
      throw new Error("rss2json empty");
    }
    const chImg = jsonObj.feed?.image || "";
    return jsonObj.items.slice(0, 24).map(it => {
      const title = String(it.title || "").trim();
      const link = String(it.link || channel.siteUrl).trim();
      const guid = String(it.guid || link || title).trim();
      const audioUrl = String(it.enclosure?.link || "").trim();
      const duration = parseDurationLabel(it.enclosure?.duration || "");
      const cleanDesc = stripHtmlClean(it.content || it.description || "");
      const lvl = channel.provider === "easystories" ? detectEasyStoryLevel(title, cleanDesc.slice(0, 140)) : { id: "", label: "" };
      return {
        id: makeEpisodeId(channel.id, guid, title),
        channelId: channel.id,
        provider: channel.provider,
        badge: channel.badge,
        title,
        link,
        audioUrl,
        pubDate: formatPodDateShort(it.pubDate || ""),
        duration,
        image: it.thumbnail || chImg || "",
        description: cleanDesc,
        levelId: lvl.id,
        levelLabel: lvl.label
      };
    }).filter(e => e.title);
  }

  async function discoverFreshRssViaItunes(term) {
    const url = `https://itunes.apple.com/search?media=podcast&entity=podcast&limit=5&term=${encodeURIComponent(term)}`;
    const txt = await fetchTextWithTimeout(url, 8000);
    const data = JSON.parse(txt);
    const hit = (data.results || []).find(r => r.feedUrl);
    return hit ? hit.feedUrl : "";
  }

  async function fetchRssFeedMultiLayer(feedUrl, channel) {
    const strategies = [
      // Layer 1: rss2json (fastest CORS-friendly structured podcast JSON)
      async () => {
        const raw = await fetchTextWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`, 9500);
        return parseRss2JsonToEpisodes(JSON.parse(raw), channel);
      },
      // Layer 2: Direct fetch (works if podcast CDN enables CORS)
      async () => {
        const xml = await fetchTextWithTimeout(feedUrl, 7500);
        if (!xml.includes("<item")) throw new Error("Not RSS");
        return parseRssXmlToEpisodes(xml, channel);
      },
      // Layer 3: AllOrigins raw XML proxy
      async () => {
        const xml = await fetchTextWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(feedUrl)}`, 10500);
        if (!xml.includes("<item")) throw new Error("Not RSS");
        return parseRssXmlToEpisodes(xml, channel);
      },
      // Layer 4: CodeTabs raw XML proxy
      async () => {
        const xml = await fetchTextWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(feedUrl)}`, 10500);
        if (!xml.includes("<item")) throw new Error("Not RSS");
        return parseRssXmlToEpisodes(xml, channel);
      }
    ];

    for (const run of strategies) {
      try {
        const eps = await run();
        if (eps && eps.length) return { episodes: eps, feedUrl };
      } catch (_) {}
    }

    // Layer 5: Auto-discover fresh official RSS URL via Apple iTunes directory & retry!
    if (channel.itunesTerm) {
      try {
        const freshUrl = await discoverFreshRssViaItunes(channel.itunesTerm);
        if (freshUrl && freshUrl !== feedUrl) {
          for (const run of [
            async () => {
              const raw = await fetchTextWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(freshUrl)}`, 9500);
              return parseRss2JsonToEpisodes(JSON.parse(raw), channel);
            },
            async () => {
              const xml = await fetchTextWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(freshUrl)}`, 10500);
              return parseRssXmlToEpisodes(xml, channel);
            }
          ]) {
            try {
              const eps = await run();
              if (eps && eps.length) return { episodes: eps, feedUrl: freshUrl };
            } catch (_) {}
          }
        }
      } catch (_) {}
    }

    throw new Error("دریافت فید RSS ناموفق بود — اینترنت/VPN را چک کن و دوباره «🔄 آپدیت» بزن.");
  }

  async function renderPodcastsHome(forceRefresh = false) {
    const prov = state.podcasts.provider || "voa";
    const channel = getActivePodcastChannel();

    // Update provider & sub-tabs UI
    document.querySelectorAll("#podProviderTabs .seg-btn").forEach(b => b.classList.toggle("active", b.dataset.prov === prov));
    podVoaSubTabs.style.display = prov === "voa" ? "flex" : "none";
    podEasyLevelTabs.style.display = prov === "easystories" ? "flex" : "none";

    document.querySelectorAll("#podVoaSubTabs .pill-tab").forEach(b => b.classList.toggle("active", b.dataset.ch === (state.podcasts.voaChannel || "voa_stories")));
    document.querySelectorAll("#podEasyLevelTabs .pill-tab").forEach(b => b.classList.toggle("active", b.dataset.elvl === (state.podcasts.easyLevel || "all")));

    podSourceDesc.textContent = `${channel.desc} • لهجه: ${channel.accent}`;
    podOpenSiteBtn.href = channel.siteUrl;

    if (activePodEpisode) {
      podEpisodeList.style.display = "none";
      podStudioCard.style.display = "flex";
      return;
    }

    podStudioCard.style.display = "none";
    podEpisodeList.style.display = "flex";

    const cached = state.podcasts.feedCache[channel.id];
    const cacheAgeHours = cached?.fetchedAt ? (Date.now() - cached.fetchedAt) / 3600000 : 999;

    if (!forceRefresh && cached?.episodes?.length) {
      renderPodcastEpisodeList(cached.episodes, channel);
      podFeedMeta.textContent = `${cached.episodes.length} قسمت آماده (آخرین همگام‌سازی: ${new Date(cached.fetchedAt).toLocaleDateString("fa-IR")})`;
      // Quietly refresh in background if cache older than 12 hours
      if (cacheAgeHours > 12 && !podLoadingFeed) {
        refreshChannelFeed(channel, true);
      }
      return;
    }

    await refreshChannelFeed(channel, false);
  }

  async function refreshChannelFeed(channel, silent = false) {
    if (podLoadingFeed) return;
    podLoadingFeed = true;
    const prevCache = state.podcasts.feedCache[channel.id];
    const startUrl = prevCache?.feedUrl || channel.rssUrl;

    if (!silent) {
      podFeedMeta.textContent = `⏳ در حال دریافت جدیدترین قسمت‌های ${channel.name}...`;
      podEpisodeList.innerHTML = `<div class="card" style="text-align:center; padding:26px;"><div class="spinner"></div><div class="muted-xs" style="margin-top:8px;">در حال اتصال به فید رسمی ${escapeHtml(channel.name)}...</div></div>`;
    }

    try {
      const { episodes, feedUrl } = await fetchRssFeedMultiLayer(startUrl, channel);
      state.podcasts.feedCache[channel.id] = {
        fetchedAt: Date.now(),
        feedUrl,
        episodes
      };
      saveState();
      if (getActivePodcastChannel().id === channel.id && !activePodEpisode) {
        renderPodcastEpisodeList(episodes, channel);
        podFeedMeta.textContent = `✅ ${episodes.length} قسمت جدید از ${channel.name} بارگذاری شد`;
      }
      if (!silent) showToast(`🎙️ ${episodes.length} قسمت از ${channel.name} آپدیت شد!`);
    } catch (err) {
      if (!silent) {
        if (prevCache?.episodes?.length) {
          renderPodcastEpisodeList(prevCache.episodes, channel);
          podFeedMeta.textContent = `⚠️ نمایش نسخه کش‌شده (${prevCache.episodes.length} قسمت)`;
          showToast(err.message);
        } else {
          podFeedMeta.textContent = "❌ خطا در دریافت فید";
          podEpisodeList.innerHTML = `
            <div class="card" style="text-align:center; padding:22px;">
              <div style="color:#fca5a5; font-weight:700; margin-bottom:6px;">❌ خطا در دریافت لیست قسمت‌های ${escapeHtml(channel.name)}</div>
              <p class="muted-sm">${escapeHtml(err.message)}</p>
              <div class="row gap-8 wrap" style="justify-content:center; margin-top:8px;">
                <button class="btn primary sm" id="podRetryFeedBtn">🔄 تلاش مجدد</button>
                <a class="btn sm" href="${escapeHtml(channel.siteUrl)}" target="_blank" rel="noopener noreferrer">🌐 باز کردن سایت اصلی</a>
              </div>
            </div>`;
          const rb = document.getElementById("podRetryFeedBtn");
          if (rb) rb.onclick = () => refreshChannelFeed(channel, false);
        }
      }
    } finally {
      podLoadingFeed = false;
    }
  }

  function renderPodcastEpisodeList(feedEpisodes, channel) {
    podEpisodeList.innerHTML = "";

    // Merge user's custom episodes at top if viewing the matching channel or any custom
    const customForView = (state.podcasts.customEpisodes || []).filter(e => !e.channelId || e.channelId === channel.id);
    let combined = [...customForView, ...(feedEpisodes || [])];

    // Apply Easy Stories level filter
    if (channel.provider === "easystories" && state.podcasts.easyLevel && state.podcasts.easyLevel !== "all") {
      combined = combined.filter(e => e.isCustom || e.levelId === state.podcasts.easyLevel);
    }

    if (!combined.length) {
      podEpisodeList.innerHTML = `<div class="card muted-sm" style="text-align:center;">قسمتی با این فیلتر سطح پیدا نشد — «همه سطوح» را انتخاب کن.</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    for (const ep of combined) {
      const listened = Boolean(state.podcasts.listened[ep.id]);
      const hasSavedTr = Boolean(state.podcasts.transcripts[ep.id]);

      const card = document.createElement("div");
      card.className = "pod-ep-card" + (listened ? " listened" : "");
      card.innerHTML = `
        ${ep.image
          ? `<img class="pod-ep-thumb" src="${escapeHtml(ep.image)}" loading="lazy" alt="" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="pod-ep-thumb-fallback" style="display:none;">${channel.icon}</div>`
          : `<div class="pod-ep-thumb-fallback">${channel.icon}</div>`}
        <div class="pod-ep-info">
          <div class="pod-ep-meta">
            <span style="direction:ltr;">${ep.pubDate ? "📅 " + escapeHtml(ep.pubDate) : ""}${ep.duration ? " • ⏱ " + escapeHtml(ep.duration) : ""}</span>
            <div class="row gap-6">
              ${ep.levelLabel ? `<span class="pod-lvl-chip ${escapeHtml(ep.levelId)}">${escapeHtml(ep.levelLabel)}</span>` : ""}
              ${hasSavedTr ? `<span class="pod-lvl-chip beginner">📄 متن ذخیره</span>` : ""}
              ${listened ? `<span class="pod-lvl-chip beginner">✅ شنیدم</span>` : ""}
              ${ep.isCustom ? `<button class="mini-btn danger pod-del-custom" data-id="${escapeHtml(ep.id)}" style="padding:1px 6px;">🗑</button>` : ""}
            </div>
          </div>
          <div class="pod-ep-title">${escapeHtml(ep.title)}</div>
          ${ep.description ? `<div class="pod-ep-desc">${escapeHtml(ep.description.slice(0, 140))}</div>` : ""}
        </div>`;

      const delBtn = card.querySelector(".pod-del-custom");
      if (delBtn) {
        delBtn.onclick = e => {
          e.stopPropagation();
          state.podcasts.customEpisodes = state.podcasts.customEpisodes.filter(x => x.id !== ep.id);
          saveState();
          renderPodcastEpisodeList(feedEpisodes, channel);
        };
      }

      card.onclick = () => openPodcastEpisode(ep);
      frag.appendChild(card);
    }
    podEpisodeList.appendChild(frag);
  }

  function getActivePodTranscriptText() {
    if (!activePodEpisode) return "";
    return (state.podcasts.transcripts[activePodEpisode.id] || activePodEpisode.description || "").trim();
  }

  function renderPodTranscriptArea() {
    if (!activePodEpisode) return;
    const epId = activePodEpisode.id;
    const savedTr = state.podcasts.transcripts[epId] || "";
    const text = savedTr || activePodEpisode.description || "";
    const tag = `Lingua::Podcast::${activePodEpisode.provider || "English"}`;

    if (!text) {
      podTranscriptHint.textContent = "متن کامل این قسمت هنوز بارگذاری نشده — دکمه «📄 دریافت خودکار متن کامل» یا «📋 پیست دستی» را بزن.";
      podTranscriptBody.innerHTML = `<div class="muted-sm" style="text-align:center;">متنی برای نمایش وجود ندارد.</div>`;
      return;
    }

    podTranscriptHint.textContent = savedTr
      ? "✅ متن کامل (Transcript) ذخیره شده — روی هر کلمه انگلیسی بزن تا معنی + مثال فارسی‌اش باز شود و به Anki برود."
      : "ℹ️ فعلاً خلاصه/توضیحات قسمت نمایش داده شده — برای متن کامل مکالمه دکمه «📄 دریافت خودکار متن کامل» را بزن.";

    if (podBilingualVisible && Array.isArray(state.podcasts.translations[epId]) && state.podcasts.translations[epId].length) {
      const pairs = state.podcasts.translations[epId];
      podTranscriptBody.innerHTML = pairs.map(p => `
        <div class="bi-sent-block">
          <div class="bi-sent-en">${buildTappableHtml(p.en, "podcast", tag)}</div>
          <div class="bi-sent-fa">${escapeHtml(p.fa)}</div>
        </div>`).join("");
      podTranslateBtn.textContent = "👁 مخفی کردن ترجمه فارسی";
      return;
    }

    podTranslateBtn.textContent = "🌐 ترجمه خط‌به‌خط";
    const paras = text.split(/\n{2,}|\n/).map(p => p.trim()).filter(Boolean);
    podTranscriptBody.innerHTML = paras
      .map(p => `<p>${buildTappableHtml(p, "podcast", tag)}</p>`)
      .join("");
  }

  function updatePodListenedBtn() {
    if (!activePodEpisode) return;
    const done = Boolean(state.podcasts.listened[activePodEpisode.id]);
    podToggleListenedBtn.textContent = done ? "✅ شنیدم" : "☐ شنیدم";
    podToggleListenedBtn.classList.toggle("green", done);
  }

  function openPodcastEpisode(ep) {
    activePodEpisode = ep;
    podBilingualVisible = false;
    podLastSavedPos = 0;

    podEpisodeList.style.display = "none";
    podStudioCard.style.display = "flex";
    document.getElementById("mainViews").scrollTop = 0;

    podStudioBadge.textContent = ep.badge || "🎙️ Podcast";
    podStudioTitle.textContent = ep.title;
    podStudioDate.textContent = `${ep.pubDate || ""}${ep.duration ? " • " + ep.duration : ""}${ep.levelLabel ? " • " + ep.levelLabel : ""}`;
    podEpExtLink.href = ep.link || "#";
    podEpExtLink.style.display = ep.link ? "inline-flex" : "none";

    if (ep.image) {
      podStudioThumb.src = ep.image;
      podStudioThumb.style.display = "block";
    } else {
      podStudioThumb.style.display = "none";
    }

    updatePodListenedBtn();

    // Load Real MP3 Audio
    podAudio.pause();
    podPlayBtn.textContent = "▶";
    podCurTime.textContent = "00:00";
    podDurTime.textContent = ep.duration || "00:00";
    podSeekSlider.value = 0;

    if (ep.audioUrl) {
      podAudio.src = ep.audioUrl;
      podAudio.playbackRate = Number(podSpeedSelect.value) || 1;
      podAudioStatus.textContent = "🎧 صوت اصلی آماده است — Play را بزن";
      podDirectMp3Link.href = ep.audioUrl;
      podDirectMp3Link.style.display = "inline-flex";
      const savedPos = Number(state.podcasts.positions[ep.id] || 0);
      podAudio.onloadedmetadata = () => {
        if (podAudio.duration && isFinite(podAudio.duration)) {
          podDurTime.textContent = formatTime(podAudio.duration);
          if (savedPos > 5 && savedPos < podAudio.duration - 8) {
            podAudio.currentTime = savedPos;
          }
        }
      };
    } else {
      podAudio.removeAttribute("src");
      podAudioStatus.textContent = "این قسمت فایل MP3 ندارد (می‌توانی متن آن را بخوانی)";
      podDirectMp3Link.style.display = "none";
    }

    renderPodTranscriptArea();
    renderPodSavedVocabBox();
    renderPodSavedQuizBox();
  }

  // Podcast Audio Controls
  podPlayBtn.onclick = () => {
    if (!podAudio.src) { showToast("فایل صوتی برای این قسمت موجود نیست"); return; }
    if (podAudio.paused) {
      podAudio.play().catch(() => showToast("خطا در پخش صوت — دکمه ⬇ MP3 یا VPN را امتحان کن"));
    } else {
      podAudio.pause();
    }
  };
  podAudio.onplay = () => { podPlayBtn.textContent = "⏸"; podAudioStatus.textContent = "🔊 در حال پخش صوت اصلی..."; };
  podAudio.onpause = () => { podPlayBtn.textContent = "▶"; podAudioStatus.textContent = "⏸ متوقف شد"; };
  podAudio.onerror = () => { podPlayBtn.textContent = "▶"; podAudioStatus.textContent = "⚠️ صوت مستقیم باز نشد — VPN را چک کن یا «⬇ MP3» را بزن"; };
  podAudio.ontimeupdate = () => {
    if (!podAudio.duration || !isFinite(podAudio.duration)) return;
    const cur = podAudio.currentTime || 0;
    podSeekSlider.value = (cur / podAudio.duration) * 100;
    podCurTime.textContent = formatTime(cur);
    podDurTime.textContent = formatTime(podAudio.duration);
    if (activePodEpisode && Math.abs(cur - podLastSavedPos) >= 8) {
      state.podcasts.positions[activePodEpisode.id] = Math.floor(cur);
      podLastSavedPos = cur;
      saveState();
    }
  };
  podAudio.onended = () => {
    if (activePodEpisode && !state.podcasts.listened[activePodEpisode.id]) {
      state.podcasts.listened[activePodEpisode.id] = true;
      bumpStreak();
      saveState();
      updatePodListenedBtn();
      showToast("🎉 آفرین! این قسمت کامل شنیده شد");
    }
  };
  podSeekSlider.oninput = () => {
    if (podAudio.duration && isFinite(podAudio.duration)) {
      podAudio.currentTime = (Number(podSeekSlider.value) / 100) * podAudio.duration;
    }
  };
  document.getElementById("podBack10Btn").onclick = () => { podAudio.currentTime = Math.max(0, (podAudio.currentTime || 0) - 10); };
  document.getElementById("podFwd10Btn").onclick = () => { podAudio.currentTime = Math.min(podAudio.duration || 0, (podAudio.currentTime || 0) + 10); };
  podSpeedSelect.onchange = () => { podAudio.playbackRate = Number(podSpeedSelect.value) || 1; };

  podToggleListenedBtn.onclick = () => {
    if (!activePodEpisode) return;
    const id = activePodEpisode.id;
    state.podcasts.listened[id] = !state.podcasts.listened[id];
    if (state.podcasts.listened[id]) bumpStreak();
    saveState();
    updatePodListenedBtn();
    showToast(state.podcasts.listened[id] ? "✅ به عنوان شنیده‌شده ثبت شد!" : "از شنیده‌شده‌ها برداشته شد");
  };

  document.getElementById("backToPodListBtn").onclick = () => {
    podAudio.pause();
    activePodEpisode = null;
    renderPodcastsHome(false);
  };

  // Auto-Fetch Full Transcript from Episode Official Webpage (VOA / Easy Stories / BBC)
  function extractTranscriptFromHtml(htmlStr, provider) {
    if (!htmlStr || isBotChallengeText(htmlStr)) return "";
    const doc = new DOMParser().parseFromString(htmlStr, "text/html");
    // Remove noise elements
    doc.querySelectorAll("script, style, nav, header, footer, aside, form, iframe, .comments, .related, .share").forEach(n => n.remove());

    let selectors = ["article p", "main p"];
    if (provider === "voa") selectors = [".wsw p", ".article-content p", "article p"];
    else if (provider === "easystories") selectors = [".entry-content p", ".post-content p", "article p"];
    else if (provider === "bbc") selectors = [".widget-richtext p", ".text-wrapper p", '[data-component="text-block"] p', "article p"];

    let paras = [];
    for (const sel of selectors) {
      const nodes = Array.from(doc.querySelectorAll(sel));
      if (nodes.length >= 3) {
        paras = nodes.map(p => (p.textContent || "").replace(/\s+/g, " ").trim());
        break;
      }
    }

    const junkRe = /^(share this|print|email|download|subscribe|follow us|copyright|all rights reserved|see comments|related|next story|previous story|leave a comment|cookie|privacy policy)/i;
    const clean = paras.filter(t => t.length >= 18 && !junkRe.test(t) && !isBotChallengeText(t));
    return clean.join("\n\n").trim();
  }

  function extractTranscriptFromJinaMarkdown(mdText) {
    if (!mdText || isBotChallengeText(mdText)) return "";
    let s = String(mdText);
    const marker = s.indexOf("Markdown Content:");
    if (marker !== -1) s = s.slice(marker + "Markdown Content:".length);
    const lines = s.split("\n").map(l => l.trim()).filter(Boolean);
    const cleanParas = [];
    for (let ln of lines) {
      if (ln.startsWith("![") || ln.startsWith("[![") || ln.startsWith("===") || ln.startsWith("---")) continue;
      if (/^#+\s*/.test(ln)) {
        const heading = ln.replace(/^#+\s*/, "").trim();
        if (heading.length > 3 && heading.length < 90 && !/^(menu|search|share|more|related|comments|follow)/i.test(heading)) {
          cleanParas.push(heading);
        }
        continue;
      }
      // Strip markdown links [text](url) -> text
      ln = ln.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").trim();
      if (ln.length < 22) continue;
      if (/^(cookie|privacy|copyright|sign in|subscribe|download|bbc|voa learning english|share|advertisement)/i.test(ln)) continue;
      cleanParas.push(ln);
    }
    return cleanParas.slice(0, 120).join("\n\n").trim();
  }

  podFetchTranscriptBtn.onclick = async () => {
    if (!activePodEpisode) return;
    if (!activePodEpisode.link || activePodEpisode.link === "#") {
      showToast("این قسمت لینک صفحه متن ندارد — از دکمه پیست دستی استفاده کن");
      return;
    }

    const ep = activePodEpisode;
    const btn = podFetchTranscriptBtn;
    btn.disabled = true;
    btn.textContent = "⏳ در حال استخراج متن کامل (Transcript)...";

    try {
      let extracted = "";
      // Try HTML CORS proxies first
      for (const proxyUrl of [
        `https://api.allorigins.win/raw?url=${encodeURIComponent(ep.link)}`,
        `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(ep.link)}`
      ]) {
        try {
          const htmlTxt = await fetchTextWithTimeout(proxyUrl, 11000);
          const candidate = extractTranscriptFromHtml(htmlTxt, ep.provider);
          if (candidate.length >= 220) { extracted = candidate; break; }
        } catch (_) {}
      }

      // Fallback to r.jina.ai clean reader if HTML proxy returned short/blocked text
      if (extracted.length < 220) {
        try {
          const jinaTxt = await fetchTextWithTimeout(`https://r.jina.ai/${ep.link}`, 12000);
          const candidate = extractTranscriptFromJinaMarkdown(jinaTxt);
          if (candidate.length >= 220) extracted = candidate;
        } catch (_) {}
      }

      if (!extracted) {
        throw new Error("متن این صفحه خودکار استخراج نشد — روی «🌐 صفحه متن» بزن و متنش را در «📋 پیست دستی» بگذار.");
      }

      state.podcasts.transcripts[ep.id] = extracted;
      delete state.podcasts.translations[ep.id]; // invalidate old short-desc translation
      podBilingualVisible = false;
      saveState();
      renderPodTranscriptArea();
      showToast("✅ متن کامل (Transcript) استخراج و ذخیره شد!");
    } catch (err) {
      showToast(err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = "📄 دریافت خودکار متن کامل (Transcript)";
    }
  };

  podPasteTranscriptBtn.onclick = () => {
    if (!activePodEpisode) return;
    const ep = activePodEpisode;
    openManualModal("📋 پیست یا ویرایش متن (Transcript) قسمت", [
      { id: "mPodTrText", type: "textarea", label: "متن انگلیسی کامل قسمت (هر پاراگراف در یک خط):", placeholder: "متن انگلیسی را اینجا پیست کن..." }
    ], vals => {
      const txt = (vals.mPodTrText || "").trim();
      if (!txt) { showToast("متنی وارد نشد"); return false; }
      state.podcasts.transcripts[ep.id] = txt;
      delete state.podcasts.translations[ep.id];
      podBilingualVisible = false;
      saveState();
      renderPodTranscriptArea();
      showToast("✅ متن کامل ذخیره شد!");
      return true;
    });
    const ta = document.getElementById("mPodTrText");
    if (ta) ta.value = state.podcasts.transcripts[ep.id] || ep.description || "";
  };

  // Line-by-Line Free Persian Translation (0 Gemini Quota!)
  podTranslateBtn.onclick = async () => {
    if (!activePodEpisode) return;
    const epId = activePodEpisode.id;
    const text = getActivePodTranscriptText();
    if (!text) { showToast("ابتدا متن قسمت را دریافت یا پیست کن"); return; }

    if (podBilingualVisible) {
      podBilingualVisible = false;
      renderPodTranscriptArea();
      return;
    }

    if (Array.isArray(state.podcasts.translations[epId]) && state.podcasts.translations[epId].length) {
      podBilingualVisible = true;
      renderPodTranscriptArea();
      return;
    }

    const sentences = splitIntoSentences(text).slice(0, 65);
    if (!sentences.length) return;

    const btn = podTranslateBtn;
    btn.disabled = true;
    btn.textContent = `⏳ ترجمه ۰ از ${sentences.length} جمله...`;

    try {
      const pairs = [];
      for (let i = 0; i < sentences.length; i += 4) {
        const batch = sentences.slice(i, i + 4);
        const translated = await Promise.all(batch.map(s => lookupSentence(s).catch(() => "")));
        batch.forEach((en, idx) => pairs.push({ en, fa: translated[idx] || "—" }));
        btn.textContent = `⏳ ترجمه ${Math.min(i + 4, sentences.length)} از ${sentences.length} جمله...`;
      }
      state.podcasts.translations[epId] = pairs;
      podBilingualVisible = true;
      saveState();
      renderPodTranscriptArea();
      showToast("✅ ترجمه خط‌به‌خط آماده و ذخیره شد!");
    } catch (err) {
      showToast("خطا در ترجمه — اینترنت/VPN را چک کن");
    } finally {
      btn.disabled = false;
      if (!podBilingualVisible) btn.textContent = "🌐 ترجمه خط‌به‌خط";
    }
  };

  // AI Key Vocabulary & Idioms Extractor -> 1-Tap Save All to AnkiDroid
  function renderPodSavedVocabBox() {
    podVocabOutputBox.innerHTML = "";
    if (!activePodEpisode) return;
    const list = state.podcasts.vocabs[activePodEpisode.id];
    if (!Array.isArray(list) || !list.length) return;

    const tag = `Lingua::Podcast::${activePodEpisode.provider || "English"}`;
    let html = `
      <div class="ai-section-card">
        <div class="row-between wrap gap-6" style="margin-bottom:8px;">
          <h4 style="margin:0;">✨ لغات و اصطلاحات کلیدی این قسمت (${list.length} مورد)</h4>
          <button class="btn sm green" id="podAddAllVocabBtn">➕ افزودن همه به Anki</button>
        </div>
        <div class="stack-list">`;

    list.forEach((v, i) => {
      html += `
        <div class="extract-item">
          <div class="extract-head">
            <span class="extract-en">${escapeHtml(v.phrase)}</span>
            <div class="row gap-6">
              <button class="mini-btn pod-v-spk" data-i="${i}">🔊</button>
              <button class="mini-btn green pod-v-add" data-i="${i}">➕ Anki</button>
            </div>
          </div>
          <div class="extract-fa">${escapeHtml(v.meaningFa)}</div>
          ${v.example ? `<div class="extract-ex">${escapeHtml(v.example)}</div>` : ""}
          ${v.exampleFa ? `<div class="extract-ex-fa">${escapeHtml(v.exampleFa)}</div>` : ""}
        </div>`;
    });
    html += `</div></div>`;
    podVocabOutputBox.innerHTML = html;

    podVocabOutputBox.querySelectorAll(".pod-v-spk").forEach(b => {
      b.onclick = () => speakEnglish(list[Number(b.dataset.i)].phrase);
    });
    podVocabOutputBox.querySelectorAll(".pod-v-add").forEach(b => {
      b.onclick = () => {
        const v = list[Number(b.dataset.i)];
        addCardToAnki({ front: v.phrase, back: v.meaningFa, example: v.example, exampleFa: v.exampleFa, source: "podcast", tag });
        showToast(`✅ «${v.phrase}» به Anki اضافه شد!`);
      };
    });
    document.getElementById("podAddAllVocabBtn").onclick = () => {
      let added = 0;
      list.forEach(v => {
        if (addCardToAnki({ front: v.phrase, back: v.meaningFa, example: v.example, exampleFa: v.exampleFa, source: "podcast", tag })) added++;
      });
      showToast(`✅ ${added} لغت و اصطلاح با مثال فارسی به AnkiDroid اضافه شد!`);
    };
  }

  podExtractVocabBtn.onclick = async () => {
    if (!activePodEpisode) return;
    const text = getActivePodTranscriptText();
    if (!text) { showToast("ابتدا متن قسمت را دریافت یا پیست کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید رایگان Gemini API را در تنظیمات وارد کن"); openSettingsModal(); return; }

    const ep = activePodEpisode;
    podVocabOutputBox.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div class="muted-xs" id="podVocSt">در حال استخراج لغات و اصطلاحات کاربردی...</div></div>`;

    try {
      const prompt = `You are an expert English teacher for a Persian learner (level: ${state.settings.level || "A2"}).
Extract 8 to 12 of the most useful, natural words, phrasal verbs, or idioms from this podcast episode ("${ep.title}").
For EACH item provide:
- "phrase": English word or idiom
- "meaningFa": concise, accurate Persian meaning
- "example": short natural English sentence from or inspired by the episode
- "exampleFa": natural Persian translation of that example sentence

Return ONLY valid JSON:
{ "vocab": [ { "phrase": "...", "meaningFa": "...", "example": "...", "exampleFa": "..." } ] }

Episode Text:
${text.slice(0, 12000)}`;

      const { text: raw } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.25,
        onStatus: s => { const el = document.getElementById("podVocSt"); if (el) el.textContent = s; }
      });
      const parsed = JSON.parse(cleanJsonText(raw));
      if (!Array.isArray(parsed.vocab) || !parsed.vocab.length) throw new Error("لغتی استخراج نشد");
      state.podcasts.vocabs[ep.id] = parsed.vocab;
      saveState();
      renderPodSavedVocabBox();
      showToast(`✨ ${parsed.vocab.length} لغت و اصطلاح استخراج شد!`);
    } catch (err) {
      podVocabOutputBox.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // AI Podcast Comprehension & Vocab Quiz
  function renderPodSavedQuizBox() {
    podQuizOutputBox.innerHTML = "";
    if (!activePodEpisode) return;
    const qData = state.podcasts.quizzes[activePodEpisode.id];
    if (!qData?.questions?.length) return;

    let html = `<div class="ai-section-card"><h4>🎯 آزمون درک مطلب و لغت این قسمت</h4>`;
    qData.questions.forEach((q, qi) => {
      html += `<div class="quiz-q-box" data-pqi="${qi}">
        <div class="quiz-q-txt">${qi + 1}. ${escapeHtml(q.q)}</div>
        <div class="stack-list">
          ${(q.options || []).map((opt, oi) => `<button class="quiz-opt-btn" data-pqi="${qi}" data-poi="${oi}">${escapeHtml(opt)}</button>`).join("")}
        </div>
        <div class="muted-xs pod-q-exp" style="display:none; color:#fde68a; margin-top:6px;">💡 ${escapeHtml(q.expFa || "")}</div>
      </div>`;
    });
    html += `</div>`;
    podQuizOutputBox.innerHTML = html;

    podQuizOutputBox.querySelectorAll(".quiz-opt-btn").forEach(btn => {
      btn.onclick = () => {
        const qi = Number(btn.dataset.pqi);
        const oi = Number(btn.dataset.poi);
        const q = qData.questions[qi];
        const box = btn.closest(".quiz-q-box");
        box.querySelectorAll(".quiz-opt-btn").forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.answerIdx) b.classList.add("correct");
          else if (idx === oi) b.classList.add("wrong");
        });
        const exp = box.querySelector(".pod-q-exp");
        if (exp) exp.style.display = "block";
        bumpStreak();
      };
    });
  }

  podQuizBtn.onclick = async () => {
    if (!activePodEpisode) return;
    const text = getActivePodTranscriptText();
    if (!text) { showToast("ابتدا متن قسمت را دریافت یا پیست کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید رایگان Gemini API را در تنظیمات وارد کن"); openSettingsModal(); return; }

    const ep = activePodEpisode;
    podQuizOutputBox.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div><div class="muted-xs" id="podQuizSt">در حال طراحی آزمون درک مطلب...</div></div>`;

    try {
      const prompt = `Create a 5-question multiple-choice listening/reading comprehension & vocabulary quiz based strictly on this English podcast episode ("${ep.title}").
Questions and options must be in clear English (level ${state.settings.level || "A2"}), and "expFa" must be a crisp 1-sentence Persian explanation.
Return ONLY valid JSON:
{
  "questions": [
    { "q": "Question?", "options": ["A", "B", "C", "D"], "answerIdx": 0, "expFa": "توضیح کوتاه فارسی" }
  ]
}

Episode Text:
${text.slice(0, 12000)}`;

      const { text: raw } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.25,
        onStatus: s => { const el = document.getElementById("podQuizSt"); if (el) el.textContent = s; }
      });
      const parsed = JSON.parse(cleanJsonText(raw));
      if (!Array.isArray(parsed.questions) || !parsed.questions.length) throw new Error("سوالی ساخته نشد");
      state.podcasts.quizzes[ep.id] = parsed;
      saveState();
      renderPodSavedQuizBox();
      showToast("🎯 آزمون درک مطلب آماده شد!");
    } catch (err) {
      podQuizOutputBox.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // Manual Custom Episode / Text Adder
  document.getElementById("podAddCustomBtn").onclick = () => {
    const ch = getActivePodcastChannel();
    openManualModal("➕ افزودن پادکست یا متن انگلیسی دلخواه", [
      { id: "mPodTitle", label: "عنوان قسمت یا داستان:", placeholder: "مثلاً: A Day in New York" },
      { id: "mPodMp3", label: "لینک فایل MP3 (اختیاری):", placeholder: "https://.../episode.mp3" },
      { id: "mPodText", type: "textarea", label: "متن انگلیسی (Transcript):", placeholder: "متن انگلیسی را اینجا پیست کن..." }
    ], vals => {
      const title = (vals.mPodTitle || "").trim();
      const text = (vals.mPodText || "").trim();
      const mp3 = (vals.mPodMp3 || "").trim();
      if (!title || (!text && !mp3)) { showToast("حداقل عنوان و متن یا لینک صوت را وارد کن"); return false; }
      const id = "pod_custom_" + Date.now();
      const ep = {
        id,
        channelId: ch.id,
        provider: ch.provider,
        badge: "📝 دلخواه",
        title,
        link: "",
        audioUrl: mp3,
        pubDate: todayISO(),
        duration: "",
        image: "",
        description: text.slice(0, 200),
        isCustom: true
      };
      state.podcasts.customEpisodes.unshift(ep);
      if (text) state.podcasts.transcripts[id] = text;
      saveState();
      openPodcastEpisode(ep);
      showToast("✅ اضافه شد!");
      return true;
    });
  };

  // Wire Provider, Sub-channel, Level & Refresh Tabs
  document.querySelectorAll("#podProviderTabs .seg-btn").forEach(btn => {
    btn.onclick = () => {
      state.podcasts.provider = btn.dataset.prov;
      activePodEpisode = null;
      podAudio.pause();
      saveState();
      renderPodcastsHome(false);
    };
  });

  document.querySelectorAll("#podVoaSubTabs .pill-tab").forEach(btn => {
    btn.onclick = () => {
      state.podcasts.voaChannel = btn.dataset.ch;
      activePodEpisode = null;
      podAudio.pause();
      saveState();
      renderPodcastsHome(false);
    };
  });

  document.querySelectorAll("#podEasyLevelTabs .pill-tab").forEach(btn => {
    btn.onclick = () => {
      state.podcasts.easyLevel = btn.dataset.elvl;
      saveState();
      renderPodcastsHome(false);
    };
  });

  document.getElementById("podRefreshBtn").onclick = () => {
    activePodEpisode = null;
    podAudio.pause();
    renderPodcastsHome(true);
  };

  // =========================================================================
  // MODULE 3: SONGS (FULL LOCAL MP3 UPLOAD + ID3 READER + AUTO SYNCED LYRICS + AUTO FA)
  // =========================================================================
  const songFileInput = document.getElementById("songFileInput");
  const songLibraryList = document.getElementById("songLibraryList");
  const songStudioCard = document.getElementById("songStudioCard");
  const songTitleDisplay = document.getElementById("songTitleDisplay");
  const songArtistDisplay = document.getElementById("songArtistDisplay");
  const songSyncBadge = document.getElementById("songSyncBadge");
  const songAudioWrap = document.getElementById("songAudioWrap");
  const songAudio = document.getElementById("songAudio");
  const songSeekSlider = document.getElementById("songSeekSlider");
  const songCurTime = document.getElementById("songCurTime");
  const songDurTime = document.getElementById("songDurTime");
  const songPlayBtn = document.getElementById("songPlayBtn");
  const songSpeedSelect = document.getElementById("songSpeedSelect");
  const songSyncOffsetBar = document.getElementById("songSyncOffsetBar");
  const songOffsetVal = document.getElementById("songOffsetVal");
  const songLyricsStatus = document.getElementById("songLyricsStatus");
  const songLyricsContainer = document.getElementById("songLyricsContainer");
  const songAiAnalysisBox = document.getElementById("songAiAnalysisBox");
  const translateSongLinesBtn = document.getElementById("translateSongLinesBtn");
  const toggleSongFaBtn = document.getElementById("toggleSongFaBtn");

  let songFaVisible = true;
  let songTranslating = false;
  let activeSongObjectUrl = "";

  // --- Pure-JS ID3v2 / ID3v1 MP3 Metadata Reader (Title & Artist) ---
  function decodeId3FrameText(bytes) {
    if (!bytes || !bytes.length) return "";
    const enc = bytes[0];
    const payload = bytes.slice(1);
    try {
      if (enc === 3) return new TextDecoder("utf-8").decode(payload).replace(/\0+$/g, "").trim();
      if (enc === 1 || enc === 2) {
        const isLE = payload.length >= 2 && payload[0] === 0xFF && payload[1] === 0xFE;
        const start = (payload.length >= 2 && ((payload[0] === 0xFF && payload[1] === 0xFE) || (payload[0] === 0xFE && payload[1] === 0xFF))) ? 2 : 0;
        return new TextDecoder(isLE ? "utf-16le" : "utf-16be").decode(payload.slice(start)).replace(/\0+$/g, "").trim();
      }
      return new TextDecoder("latin1").decode(payload).replace(/\0+$/g, "").trim();
    } catch (_) {
      return "";
    }
  }

  async function readMp3Id3Tags(file) {
    const out = { title: "", artist: "" };
    try {
      // 1. Try ID3v2 header in first 256 KB
      const headBuf = await file.slice(0, Math.min(file.size, 262144)).arrayBuffer();
      const u8 = new Uint8Array(headBuf);
      if (u8.length > 10 && u8[0] === 0x49 && u8[1] === 0x44 && u8[2] === 0x33) {
        const ver = u8[3]; // 3 or 4
        const tagSize = ((u8[6] & 0x7F) << 21) | ((u8[7] & 0x7F) << 14) | ((u8[8] & 0x7F) << 7) | (u8[9] & 0x7F);
        let pos = 10;
        const limit = Math.min(u8.length - 10, 10 + tagSize);
        // Skip extended header if present
        if (u8[5] & 0x40) {
          const extSize = (u8[10] << 24) | (u8[11] << 16) | (u8[12] << 8) | u8[13];
          pos += Math.max(0, extSize);
        }
        while (pos + 10 < limit) {
          const fid = String.fromCharCode(u8[pos], u8[pos + 1], u8[pos + 2], u8[pos + 3]);
          if (!/^[A-Z0-9]{4}$/.test(fid)) break;
          const fSize = ver === 4
            ? ((u8[pos + 4] & 0x7F) << 21) | ((u8[pos + 5] & 0x7F) << 14) | ((u8[pos + 6] & 0x7F) << 7) | (u8[pos + 7] & 0x7F)
            : ((u8[pos + 4] << 24) | (u8[pos + 5] << 16) | (u8[pos + 6] << 8) | u8[pos + 7]) >>> 0;
          if (fSize <= 0 || pos + 10 + fSize > u8.length) break;
          if (fid === "TIT2" && !out.title) out.title = decodeId3FrameText(u8.slice(pos + 10, pos + 10 + fSize));
          if (fid === "TPE1" && !out.artist) out.artist = decodeId3FrameText(u8.slice(pos + 10, pos + 10 + fSize));
          pos += 10 + fSize;
          if (out.title && out.artist) break;
        }
      }

      // 2. Fallback to ID3v1 (last 128 bytes)
      if ((!out.title || !out.artist) && file.size > 128) {
        const tailBuf = await file.slice(file.size - 128).arrayBuffer();
        const t8 = new Uint8Array(tailBuf);
        if (t8[0] === 0x54 && t8[1] === 0x41 && t8[2] === 0x47) { // "TAG"
          const dec = new TextDecoder("latin1");
          if (!out.title) out.title = dec.decode(t8.slice(3, 33)).replace(/\0/g, "").trim();
          if (!out.artist) out.artist = dec.decode(t8.slice(33, 63)).replace(/\0/g, "").trim();
        }
      }
    } catch (_) {}

    // Clean junk website tags inside ID3 fields (very common in downloaded MP3s!)
    const stripJunk = s => String(s || "")
      .replace(/\b(?:https?:\/\/|www\.)\S+/gi, "")
      .replace(/\[[^\]]*(?:music|fa|320|128|download|ir|com|net|org)[^\]]*\]/gi, "")
      .replace(/\([^)]*(?:music|fa|320|128|download|ir|com|official|audio|video|lyrics)[^)]*\)/gi, "")
      .replace(/\s+/g, " ")
      .trim();
    out.title = stripJunk(out.title);
    out.artist = stripJunk(out.artist);
    return out;
  }

  function parseSongFilename(fileName) {
    let base = String(fileName || "").replace(/\.[^.]+$/, "");
    base = base
      .replace(/\[[^\]]*\]/g, " ")
      .replace(/\([^)]*(?:official|audio|video|lyrics|hq|hd|320|128|kbps|remix|music|download|ir)[^)]*\)/gi, " ")
      .replace(/\b(?:320kbps|128kbps|320|128|musicfa|nex1music|upmusics|rozmusic|svmusic|musicdel|ahangify|telegram|channel)\b/gi, " ")
      .replace(/^\s*\d{1,3}\s*[-._)]\s*/, "")
      .replace(/_/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (base.includes(" - ")) {
      const parts = base.split(" - ").map(s => s.trim()).filter(Boolean);
      return { artist: parts[0] || "", title: parts.slice(1).join(" - ") || base };
    }
    if (base.includes("-")) {
      const parts = base.split("-").map(s => s.trim()).filter(Boolean);
      if (parts.length === 2 && parts[0].length >= 2 && parts[1].length >= 2) {
        return { artist: parts[0], title: parts[1] };
      }
    }
    return { artist: "", title: base || "My Song" };
  }

  function getSongKey(song = currentSong) {
    if (!song) return "";
    return song.id || `${(song.title || "").toLowerCase()}__${(song.artist || "").toLowerCase()}`;
  }

  function getSongLinesArray(song = currentSong) {
    if (!song) return [];
    if (song.syncedLines?.length) return song.syncedLines.map(l => ({ time: l.time, text: l.text }));
    return String(song.plainLyrics || "").split(/\r?\n/).filter(l => l.trim()).map(t => ({ time: null, text: t.trim() }));
  }

  function parseLrc(lrcText) {
    const lines = [];
    for (const raw of String(lrcText || "").split(/\r?\n/)) {
      const tsMatches = Array.from(raw.matchAll(/\[(\d{1,2}:\d{2}(?:\.\d{1,3})?)\]/g));
      if (!tsMatches.length) continue;
      const txt = raw.replace(/\[[^\]]+\]/g, "").trim();
      if (!txt) continue;
      for (const m of tsMatches) {
        lines.push({ time: timeStrToSec(m[1]), text: txt });
      }
    }
    lines.sort((a, b) => a.time - b.time);
    return lines;
  }

  function normSongStr(s) {
    return String(s || "").toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  async function fetchSyncedLyricsForSong(title, artist, durationSec = 0) {
    const cleanTitle = String(title || "").replace(/\s*\([^)]*(?:remaster|version|edit|feat|ft|live|remix)[^)]*\)/gi, "").trim();
    const cleanArtist = String(artist || "").split(/[,&]|feat\.|ft\./i)[0].trim();

    // 1. Exact LRCLIB /api/get (returns best duration-matched Synced LRC!)
    if (cleanTitle && cleanArtist) {
      try {
        const qs = new URLSearchParams({ track_name: cleanTitle, artist_name: cleanArtist });
        if (durationSec > 20) qs.set("duration", String(Math.round(durationSec)));
        const r = await fetch(`https://lrclib.net/api/get?${qs.toString()}`);
        if (r.ok) {
          const d = await r.json();
          if (d && (d.syncedLyrics || d.plainLyrics)) {
            return {
              title: d.trackName || title,
              artist: d.artistName || artist,
              plainLyrics: d.plainLyrics || "",
              syncedLines: d.syncedLyrics ? parseLrc(d.syncedLyrics) : []
            };
          }
        }
      } catch (_) {}
    }

    // 2. LRCLIB /api/search (preferring syncedLyrics + closest duration!)
    const queries = [];
    if (cleanArtist && cleanTitle) queries.push(`${cleanArtist} ${cleanTitle}`);
    if (cleanTitle) queries.push(cleanTitle);

    for (const q of queries) {
      try {
        const r = await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(q)}`);
        if (!r.ok) continue;
        const arr = await r.json();
        const candidates = (Array.isArray(arr) ? arr : []).filter(t => t.syncedLyrics || t.plainLyrics);
        if (!candidates.length) continue;

        const nt = normSongStr(cleanTitle);
        const na = normSongStr(cleanArtist);
        candidates.sort((a, b) => {
          const scoreOf = x => {
            let s = 0;
            if (x.syncedLyrics) s += 120; // Strongly prefer timestamp-synced LRC!
            if (nt && normSongStr(x.trackName).includes(nt)) s += 50;
            if (na && normSongStr(x.artistName).includes(na)) s += 40;
            if (durationSec > 20 && x.duration) {
              const diff = Math.abs(x.duration - durationSec);
              if (diff <= 3) s += 60;
              else if (diff <= 10) s += 30;
              else s -= Math.min(30, diff / 2);
            }
            return s;
          };
          return scoreOf(b) - scoreOf(a);
        });
        const best = candidates[0];
        return {
          title: best.trackName || title,
          artist: best.artistName || artist,
          plainLyrics: best.plainLyrics || "",
          syncedLines: best.syncedLyrics ? parseLrc(best.syncedLyrics) : []
        };
      } catch (_) {}
    }

    // 3. Fallback: lyrics.ovh (plain lyrics)
    if (cleanTitle && cleanArtist) {
      try {
        const r = await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(cleanArtist)}/${encodeURIComponent(cleanTitle)}`);
        if (r.ok) {
          const d = await r.json();
          if (d.lyrics && d.lyrics.trim().length > 30) {
            return { title, artist, plainLyrics: d.lyrics.trim(), syncedLines: [] };
          }
        }
      } catch (_) {}
    }

    return { title, artist, plainLyrics: "", syncedLines: [] };
  }

  function renderSongLibrary() {
    const lib = state.songs.library || [];
    songLibraryList.innerHTML = "";
    if (!lib.length) {
      songLibraryList.innerHTML = `<div class="muted-xs" style="text-align:center; padding:6px;">هنوز آهنگی اضافه نکرده‌ای — دکمه آبی «🎵 افزودن آهنگ از گوشی» را بزن.</div>`;
      return;
    }

    lib.forEach(s => {
      const card = document.createElement("div");
      card.className = "song-lib-card" + (currentSong?.id === s.id ? " active" : "");
      const hasSynced = Boolean(s.syncedLines?.length);
      const hasPlain = Boolean(s.plainLyrics);
      const badge = hasSynced ? "⏱ هماهنگ" : (hasPlain ? "📄 متن" : "🎵 صوت");
      card.innerHTML = `
        <span style="font-size:18px; flex-shrink:0;">${currentSong?.id === s.id ? "🔊" : "🎵"}</span>
        <div class="song-lib-meta">
          <div class="song-lib-title">${escapeHtml(s.title)}</div>
          <div class="song-lib-sub">${escapeHtml(s.artist || s.fileName || "")}${s.durationSec ? " • " + formatTime(s.durationSec) : ""}</div>
        </div>
        <span class="tag-pill">${badge}</span>
        <button class="news-del-btn" data-del="${escapeHtml(s.id)}" title="حذف آهنگ">🗑</button>
      `;

      card.querySelector(".news-del-btn").onclick = async e => {
        e.stopPropagation();
        state.songs.library = (state.songs.library || []).filter(x => x.id !== s.id);
        delete state.songs.lineTranslations[s.id];
        delete state.songs.analyses[s.id];
        await idbDelete(`song_audio_${s.id}`).catch(() => {});
        if (currentSong?.id === s.id) {
          songAudio.pause();
          songAudio.removeAttribute("src");
          currentSong = null;
          state.songs.activeSongId = "";
          songStudioCard.style.display = "none";
        }
        saveState();
        renderSongLibrary();
        showToast("آهنگ حذف شد");
      };

      card.onclick = () => selectSongFromLibrary(s.id, false);
      songLibraryList.appendChild(card);
    });
  }

  async function selectSongFromLibrary(songId, autoFetchAndTranslate = false) {
    const song = (state.songs.library || []).find(x => x.id === songId);
    if (!song) return;

    currentSong = song;
    state.songs.activeSongId = song.id;
    currentSongLineIdx = -1;
    songFaVisible = true;
    saveState();

    renderSongLibrary();
    songStudioCard.style.display = "flex";
    songTitleDisplay.textContent = song.title;
    songArtistDisplay.textContent = song.artist || song.fileName || "";
    songAiAnalysisBox.innerHTML = "";
    songOffsetVal.textContent = `${(song.syncOffset || 0) >= 0 ? "+" : ""}${Number(song.syncOffset || 0).toFixed(1)}s`;

    // Load full MP3 Blob from IndexedDB!
    songAudio.pause();
    if (activeSongObjectUrl) { URL.revokeObjectURL(activeSongObjectUrl); activeSongObjectUrl = ""; }

    if (song.hasAudioBlob) {
      const blob = await idbGet(`song_audio_${song.id}`).catch(() => null);
      if (blob) {
        activeSongObjectUrl = URL.createObjectURL(blob);
        songAudio.src = activeSongObjectUrl;
        songAudio.playbackRate = Number(songSpeedSelect.value) || 1;
        songAudioWrap.style.display = "flex";
        songPlayBtn.textContent = "▶";
        songCurTime.textContent = "00:00";
        songDurTime.textContent = song.durationSec ? formatTime(song.durationSec) : "00:00";
        songSeekSlider.value = 0;

        songAudio.onloadedmetadata = () => {
          if (songAudio.duration && isFinite(songAudio.duration)) {
            song.durationSec = Math.round(songAudio.duration);
            songDurTime.textContent = formatTime(song.durationSec);
            saveState();
            renderSongLibrary();
          }
        };
      } else {
        songAudioWrap.style.display = "none";
      }
    } else {
      songAudioWrap.style.display = "none";
    }

    // Auto-fetch synced lyrics if missing!
    let lines = getSongLinesArray(song);
    if (autoFetchAndTranslate && !lines.length) {
      songLyricsStatus.style.display = "block";
      songLyricsStatus.textContent = `🔍 در حال جست‌وجوی خودکار لیریک هماهنگ برای «${song.title}»...`;
      songLyricsContainer.innerHTML = `<div style="text-align:center; padding:18px;"><div class="spinner"></div></div>`;
      const found = await fetchSyncedLyricsForSong(song.title, song.artist, song.durationSec || 0);
      if (found.syncedLines.length || found.plainLyrics) {
        song.title = found.title || song.title;
        song.artist = found.artist || song.artist;
        song.syncedLines = found.syncedLines;
        song.plainLyrics = found.plainLyrics;
        songTitleDisplay.textContent = song.title;
        songArtistDisplay.textContent = song.artist || "";
        saveState();
        renderSongLibrary();
        showToast(found.syncedLines.length ? "⏱ لیریک زمان‌دار هماهنگ با آهنگ پیدا شد!" : "📄 متن آهنگ پیدا شد!");
      } else {
        showToast("متن آهنگ خودکار پیدا نشد — روی «✏️ اصلاح نام» بزن");
      }
      songLyricsStatus.style.display = "none";
      lines = getSongLinesArray(song);
    }

    renderSongLyrics();

    const tag = `Lingua::Songs::${song.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
    const cachedAnalysis = state.songs.analyses[getSongKey(song)];
    if (cachedAnalysis) renderSongAnalysis(cachedAnalysis, tag);

    // Auto-translate line-by-line into Persian right under every English line!
    const sKey = getSongKey(song);
    const hasFa = Array.isArray(state.songs.lineTranslations?.[sKey]) && state.songs.lineTranslations[sKey].some(Boolean);
    if (autoFetchAndTranslate && lines.length && !hasFa) {
      translateAllSongLines(false);
    }
  }

  function renderSongLyrics() {
    if (!currentSong) return;
    const lines = getSongLinesArray(currentSong);
    const sKey = getSongKey(currentSong);
    const faLines = state.songs.lineTranslations?.[sKey] || [];
    const hasFa = Array.isArray(faLines) && faLines.some(Boolean);
    const isSynced = Boolean(currentSong.syncedLines?.length);
    const tag = `Lingua::Songs::${currentSong.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;

    songSyncBadge.style.display = isSynced ? "inline-block" : "none";
    songSyncOffsetBar.style.display = (isSynced && currentSong.hasAudioBlob) ? "flex" : "none";
    toggleSongFaBtn.style.display = hasFa ? "inline-flex" : "none";
    toggleSongFaBtn.textContent = songFaVisible ? "👁 مخفی ترجمه" : "👁 نمایش ترجمه";
    songLyricsContainer.classList.toggle("lyrics-hide-fa", !songFaVisible);
    songLyricsContainer.innerHTML = "";

    if (!lines.length) {
      songLyricsContainer.innerHTML = `<div class="muted-sm" style="text-align:center; padding:16px; line-height:1.8;">
        متن این آهنگ هنوز پیدا نشده.<br>
        روی <b>«✏️ اصلاح نام / جست‌وجوی مجدد لیریک»</b> بزن و اسم انگلیسی آهنگ (مثلاً <code>Die With A Smile</code>) را وارد کن تا لیریک هماهنگ و ترجمه‌اش بیاید!
      </div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    lines.forEach((ln, idx) => {
      const div = document.createElement("div");
      div.className = "lyric-line" + (ln.time !== null ? " synced" : "") + (idx === currentSongLineIdx ? " current" : "");
      div.dataset.idx = idx;
      const fa = faLines[idx] || "";
      div.innerHTML = `
        <div class="lyric-en-row">
          ${ln.time !== null ? `<span class="lyric-ts">${formatTime(ln.time)}</span>` : ""}
          <span class="lyric-en-txt">${buildTappableHtml(ln.text, "songs", tag)}</span>
        </div>
        ${fa ? `<div class="lyric-fa-txt">${escapeHtml(fa)}</div>` : ""}
      `;
      div.onclick = e => {
        if (e.target.closest(".w-tok")) return;
        if (ln.time !== null && songAudio.src) {
          const offset = Number(currentSong.syncOffset || 0);
          songAudio.currentTime = Math.max(0, ln.time - offset);
          songAudio.play().catch(() => {});
        }
      };
      frag.appendChild(div);
    });
    songLyricsContainer.appendChild(frag);
  }

  // Upload Full MP3 File(s) -> Save in IndexedDB -> Read ID3 -> Auto-Fetch Synced LRC -> Auto-Translate!
  document.getElementById("songUploadBtn").onclick = () => songFileInput.click();
  songFileInput.onchange = async e => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;

    if (!state.songs.library) state.songs.library = [];
    let lastId = "";

    for (const f of files) {
      const id = "song_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      await idbPut(`song_audio_${id}`, f);

      const id3 = await readMp3Id3Tags(f);
      const parsedName = parseSongFilename(f.name);
      const title = id3.title || parsedName.title;
      const artist = id3.artist || parsedName.artist;

      const rec = {
        id,
        title,
        artist,
        fileName: f.name,
        hasAudioBlob: true,
        durationSec: 0,
        plainLyrics: "",
        syncedLines: [],
        syncOffset: 0,
        addedAt: new Date().toISOString()
      };
      state.songs.library.unshift(rec);
      lastId = id;
    }

    saveState();
    renderSongLibrary();
    showToast(`🎵 ${files.length} آهنگ روی گوشی ذخیره شد — در حال پیدا کردن لیریک هماهنگ...`);
    if (lastId) selectSongFromLibrary(lastId, true);
  };

  // Custom Song Audio Player Controls + Real-Time Karaoke Sync!
  songPlayBtn.onclick = () => {
    if (!songAudio.src) return;
    if (songAudio.paused) songAudio.play().catch(() => {});
    else songAudio.pause();
  };
  songAudio.onplay = () => { songPlayBtn.textContent = "⏸"; };
  songAudio.onpause = () => { songPlayBtn.textContent = "▶"; };
  document.getElementById("songBack5Btn").onclick = () => { songAudio.currentTime = Math.max(0, songAudio.currentTime - 5); };
  document.getElementById("songFwd5Btn").onclick = () => { songAudio.currentTime = Math.min(songAudio.duration || 0, songAudio.currentTime + 5); };
  songSpeedSelect.onchange = () => { songAudio.playbackRate = Number(songSpeedSelect.value) || 1; };
  songSeekSlider.oninput = () => {
    if (songAudio.duration) songAudio.currentTime = (Number(songSeekSlider.value) / 100) * songAudio.duration;
  };

  function adjustSongOffset(delta, reset = false) {
    if (!currentSong) return;
    currentSong.syncOffset = reset ? 0 : Math.round(((currentSong.syncOffset || 0) + delta) * 10) / 10;
    songOffsetVal.textContent = `${currentSong.syncOffset >= 0 ? "+" : ""}${currentSong.syncOffset.toFixed(1)}s`;
    saveState();
  }
  document.getElementById("songOffsetMinusBtn").onclick = () => adjustSongOffset(-0.5);
  document.getElementById("songOffsetPlusBtn").onclick = () => adjustSongOffset(0.5);
  document.getElementById("songOffsetResetBtn").onclick = () => adjustSongOffset(0, true);

  songAudio.ontimeupdate = () => {
    const cur = songAudio.currentTime || 0;
    const dur = songAudio.duration || 0;
    songCurTime.textContent = formatTime(cur);
    if (dur) {
      songDurTime.textContent = formatTime(dur);
      songSeekSlider.value = (cur / dur) * 100;
    }

    if (!currentSong?.syncedLines?.length) return;
    const adjT = cur + Number(currentSong.syncOffset || 0);
    let found = -1;
    for (let i = 0; i < currentSong.syncedLines.length; i++) {
      if (adjT >= currentSong.syncedLines[i].time) found = i;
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

  // Fix Title / Re-Fetch Synced Lyrics Modal (useful if MP3 filename was generic like Track01.mp3)
  document.getElementById("songFixLyricsBtn").onclick = () => {
    if (!currentSong) return;
    openManualModal("✏️ اصلاح نام آهنگ و جست‌وجوی لیریک هماهنگ", [
      { id: "mFixTitle", label: "نام دقیق آهنگ (انگلیسی):", placeholder: "مثلاً: Die With A Smile" },
      { id: "mFixArtist", label: "نام خواننده (اختیاری):", placeholder: "مثلاً: Lady Gaga" }
    ], vals => {
      const nt = (vals.mFixTitle || "").trim();
      const na = (vals.mFixArtist || "").trim();
      if (!nt) { showToast("نام آهنگ را وارد کن"); return false; }
      currentSong.title = nt;
      currentSong.artist = na;
      currentSong.syncedLines = [];
      currentSong.plainLyrics = "";
      delete state.songs.lineTranslations[getSongKey(currentSong)];
      saveState();
      selectSongFromLibrary(currentSong.id, true);
      return true;
    });
    setTimeout(() => {
      const tEl = document.getElementById("mFixTitle");
      const aEl = document.getElementById("mFixArtist");
      if (tEl) tEl.value = currentSong.title || "";
      if (aEl) aEl.value = currentSong.artist || "";
    }, 20);
  };

  document.getElementById("songManualPasteBtn").onclick = () => {
    openManualModal("📋 وارد کردن دستی متن آهنگ", [
      { id: "mSongTitle", label: "نام آهنگ:", placeholder: "مثلاً: Another Love" },
      { id: "mSongArtist", label: "خواننده (اختیاری):", placeholder: "مثلاً: Tom Odell" },
      { id: "mSongLyrics", label: "متن انگلیسی آهنگ (ساده یا فرمت زمان‌دار LRC):", type: "textarea", placeholder: "متن آهنگ را اینجا پیست کن..." }
    ], vals => {
      if (!vals.mSongLyrics.trim()) { showToast("متن خالی است"); return false; }
      const raw = vals.mSongLyrics.trim();
      const parsedLrc = parseLrc(raw);
      const id = "song_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      const rec = {
        id,
        title: vals.mSongTitle.trim() || "My Song",
        artist: vals.mSongArtist.trim() || "",
        fileName: "متن دستی",
        hasAudioBlob: false,
        durationSec: 0,
        plainLyrics: parsedLrc.length ? "" : raw,
        syncedLines: parsedLrc,
        syncOffset: 0,
        addedAt: new Date().toISOString()
      };
      if (!state.songs.library) state.songs.library = [];
      state.songs.library.unshift(rec);
      saveState();
      selectSongFromLibrary(id, true);
      return true;
    });
  };

  async function translateAllSongLines(force = true) {
    if (!currentSong || songTranslating) return;
    const lines = getSongLinesArray(currentSong);
    if (!lines.length) { showToast("اول متن انگلیسی آهنگ پیدا یا وارد شود"); return; }

    const sKey = getSongKey(currentSong);
    if (!force && state.songs.lineTranslations?.[sKey]?.some(Boolean)) {
      renderSongLyrics();
      return;
    }

    songTranslating = true;
    translateSongLinesBtn.disabled = true;
    translateSongLinesBtn.textContent = "⏳ در حال ترجمه...";
    songLyricsStatus.style.display = "block";
    songLyricsStatus.textContent = "⏳ در حال ترجمه خط‌به‌خط فارسی زیر هر سطر آهنگ...";

    try {
      const enTexts = lines.map(l => l.text);
      const faOut = new Array(enTexts.length).fill("");
      let usedGemini = false;

      if (getGeminiKeyList().length) {
        try {
          const BATCH = 35;
          for (let start = 0; start < enTexts.length; start += BATCH) {
            const slice = enTexts.slice(start, start + BATCH);
            songLyricsStatus.textContent = `⏳ ترجمه خط ${start + 1} تا ${Math.min(start + BATCH, enTexts.length)} از ${enTexts.length}...`;
            const prompt = `Translate EVERY SINGLE lyric line from "${currentSong.title}" by ${currentSong.artist} into natural, expressive Persian (understanding slang like I'ma, wanna, gonna, ain't).
STRICT RULE: Return JSON {"translations": [...]} with EXACTLY ${slice.length} Persian strings matching the input lines 1-to-1 in exact order!
Input (${slice.length} lines):
${JSON.stringify(slice)}`;
            const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.25 });
            const parsed = JSON.parse(cleanJsonText(text));
            const arr = Array.isArray(parsed.translations) ? parsed.translations : [];
            for (let j = 0; j < slice.length; j++) faOut[start + j] = arr[j] || "";
          }
          usedGemini = faOut.some(Boolean);
        } catch (_) {}
      }

      if (!usedGemini) {
        const BATCH = 12;
        for (let start = 0; start < enTexts.length; start += BATCH) {
          const slice = enTexts.slice(start, start + BATCH);
          songLyricsStatus.textContent = `⏳ ترجمه رایگان خط ${start + 1} تا ${Math.min(start + BATCH, enTexts.length)} از ${enTexts.length}...`;
          const res = await translateGoogleFree(slice.join("\n"), false);
          const splitFa = String(res.main || "").split(/\r?\n/);
          for (let j = 0; j < slice.length; j++) faOut[start + j] = (splitFa[j] || "").trim();
        }
      }

      if (!state.songs.lineTranslations) state.songs.lineTranslations = {};
      state.songs.lineTranslations[sKey] = faOut;
      saveState();
      songFaVisible = true;
      renderSongLyrics();
      bumpStreak();
      showToast(`✅ ترجمه فارسی زیر هر ${lines.length} خط آهنگ آماده شد!`);
    } catch (err) {
      showToast(`❌ خطا در ترجمه آهنگ: ${err.message}`);
    } finally {
      songTranslating = false;
      translateSongLinesBtn.disabled = false;
      translateSongLinesBtn.textContent = "🌐 ترجمه خط‌به‌خط";
      songLyricsStatus.style.display = "none";
    }
  }

  translateSongLinesBtn.onclick = () => translateAllSongLines(true);
  toggleSongFaBtn.onclick = () => {
    songFaVisible = !songFaVisible;
    songLyricsContainer.classList.toggle("lyrics-hide-fa", !songFaVisible);
    toggleSongFaBtn.textContent = songFaVisible ? "👁 مخفی ترجمه" : "👁 نمایش ترجمه";
  };

  function renderSongAnalysis(data, tag) {
    songAiAnalysisBox.innerHTML = "";
    if (!data) return;
    let html = "";
    if (data.themeFa) html += `<div class="ai-section-card"><h4>🎼 موضوع آهنگ</h4><div>${renderMd(data.themeFa)}</div></div>`;
    if (data.expressions?.length) {
      html += `<div class="ai-section-card">
        <div class="row-between"><h4>🔥 اسلنگ‌ها و اصطلاحات آهنگ</h4><button class="mini-btn green" id="saveAllSongExpBtn">➕ همه در Anki</button></div>
        ${data.expressions.map((ex, i) => `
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
            ${ex.lineFa ? `<div class="extract-ex-fa">${escapeHtml(ex.lineFa)}</div>` : ""}
          </div>`).join("")}
      </div>`;
    }
    songAiAnalysisBox.innerHTML = html;
    songAiAnalysisBox.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
    songAiAnalysisBox.querySelectorAll(".song-save-exp").forEach(b => {
      b.onclick = () => {
        const ex = data.expressions[Number(b.dataset.i)];
        addCardToAnki({ front: ex.phrase, back: ex.meaningFa, example: ex.line || "", exampleFa: ex.lineFa || "", source: "songs", tag });
        b.textContent = "✅ ذخیره شد";
      };
    });
    const allB = document.getElementById("saveAllSongExpBtn");
    if (allB) allB.onclick = () => {
      data.expressions.forEach(ex => addCardToAnki({ front: ex.phrase, back: ex.meaningFa, example: ex.line || "", exampleFa: ex.lineFa || "", source: "songs", tag }));
      showToast(`✅ ${data.expressions.length} اصطلاح آهنگ با ترجمه مثال به Anki اضافه شد!`);
    };
  }

  document.getElementById("aiAnalyzeSongBtn").onclick = async () => {
    if (!currentSong) return;
    if (!getGeminiKeyList().length) { showToast("اول کلید API را در تنظیمات وارد کن"); openSettingsModal(); return; }
    const rawLyrics = getSongLinesArray(currentSong).map(l => l.text).join("\n");
    if (!rawLyrics.trim()) { showToast("ابتدا متن آهنگ بارگذاری شود"); return; }
    songAiAnalysisBox.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div>در حال تحلیل اصطلاحات آهنگ...</div>`;
    try {
      const { text } = await callGeminiSmart({
        prompt: `Analyze these song lyrics ("${currentSong.title}") for a ${state.settings.level} Persian learner. Extract 8-12 useful idioms/slang/expressions. Return ONLY valid JSON:
{
  "themeFa": "خلاصه کوتاه فارسی",
  "expressions": [{ "phrase": "...", "meaningFa": "معنی فارسی محاوره‌ای", "line": "Exact lyric line", "lineFa": "ترجمه روان فارسی همان خط آهنگ" }]
}
Lyrics:\n${rawLyrics.slice(0, 12000)}`,
        jsonMode: true,
        temperature: 0.3
      });
      const parsed = JSON.parse(cleanJsonText(text));
      const tag = `Lingua::Songs::${currentSong.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
      state.songs.analyses[getSongKey(currentSong)] = parsed;
      saveState();
      bumpStreak();
      renderSongAnalysis(parsed, tag);
    } catch (err) {
      songAiAnalysisBox.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // =========================================================================
  // MODULE 4: MOVIES & TV SERIES (Pre-Watch + Dialogue Persian Translation)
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
    const blocks = String(raw || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split(/\n{2,}/);
    const out = [];
    const timeRe = /(\d{1,2}:\d{2}:\d{2}[,.]\d{3}|\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{1,2}:\d{2}:\d{2}[,.]\d{3}|\d{2}:\d{2}[,.]\d{3})/;
    for (const blk of blocks) {
      const lines = blk.trim().split("\n");
      let tIdx = -1, m = null;
      for (let i = 0; i < Math.min(3, lines.length); i++) { m = lines[i].match(timeRe); if (m) { tIdx = i; break; } }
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
      div.onclick = e => { if (!e.target.closest(".w-tok") && movieVideo.src) { movieVideo.currentTime = c.start; movieVideo.play().catch(() => {}); } };
      frag.appendChild(div);
    }
    movieScriptList.appendChild(frag);
  }

  document.getElementById("moviePickSrtBtn").onclick = () => document.getElementById("movieSrtInput").click();
  document.getElementById("movieSrtInput").onchange = e => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      movieFileName = f.name.replace(/\.[^.]+$/, "");
      movieCues = parseSrt(reader.result);
      currentMovieCueIdx = -1;
      moviePrepCard.style.display = "flex";
      movieSubTitle.textContent = movieFileName;
      movieSubStats.textContent = `${movieCues.length} خط دیالوگ`;
      moviePrepOutput.innerHTML = "";
      renderMovieScript();
      showToast(`📄 زیرنویس با ${movieCues.length} خط آماده شد!`);
    };
    reader.readAsText(f, "utf-8");
  };
  document.getElementById("moviePickVideoBtn").onclick = () => document.getElementById("movieVideoInput").click();
  document.getElementById("movieVideoInput").onchange = e => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    movieVideo.src = URL.createObjectURL(f);
    movieVideoCard.style.display = "flex";
  };
  movieVideo.ontimeupdate = () => {
    if (!movieCues.length) return;
    const t = movieVideo.currentTime || 0;
    let found = -1;
    for (let i = 0; i < movieCues.length; i++) { if (t >= movieCues[i].start && t <= movieCues[i].end) { found = i; break; } }
    if (found !== currentMovieCueIdx) {
      currentMovieCueIdx = found;
      const tag = `Lingua::Movies::${movieFileName.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
      movieLiveSub.innerHTML = found >= 0 ? buildTappableHtml(movieCues[found].text, "movies", tag) : "";
    }
  };
  movieScriptSearch.oninput = () => renderMovieScript(movieScriptSearch.value);

  document.getElementById("genMoviePrepBtn").onclick = async () => {
    if (!movieCues.length) { showToast("اول زیرنویس (.srt) را انتخاب کن"); return; }
    if (!getGeminiKeyList().length) { showToast("اول کلید API را در تنظیمات وارد کن"); openSettingsModal(); return; }
    moviePrepOutput.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div>در حال استخراج ۱۵ اصطلاح طلایی با ترجمه دیالوگ...</div>`;
    try {
      let compact = "";
      const step = Math.max(1, Math.floor(movieCues.length / 450));
      for (let i = 0; i < movieCues.length; i += step) {
        compact += `[${formatTime(movieCues[i].start)}] ${movieCues[i].text}\n`;
        if (compact.length > 36000) break;
      }
      const { text } = await callGeminiSmart({
        prompt: `Extract 12-15 high-value everyday idioms, phrasal verbs, and tricky expressions from these subtitles ("${movieFileName}") for a ${state.settings.level} Persian learner BEFORE watching.
Return ONLY valid JSON:
{
  "items": [
    { "phrase": "...", "meaningFa": "معنی فارسی در بافت فیلم", "movieLine": "Exact dialogue line", "movieLineFa": "ترجمه روان فارسی همان دیالوگ", "time": "MM:SS" }
  ]
}
Subtitles:\n${compact}`,
        jsonMode: true,
        temperature: 0.25
      });
      const items = JSON.parse(cleanJsonText(text)).items || [];
      const tag = `Lingua::Movies::${movieFileName.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
      moviePrepOutput.innerHTML = `<div class="ai-section-card">
        <div class="row-between wrap gap-6"><h4>🎬 ${items.length} اصطلاح طلایی قبل از تماشا</h4><button class="mini-btn green" id="saveAllMovieItemsBtn">➕ همه در Anki</button></div>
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
            ${it.movieLineFa ? `<div class="extract-ex-fa">${escapeHtml(it.movieLineFa)}</div>` : ""}
          </div>`).join("")}
      </div>`;
      moviePrepOutput.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
      moviePrepOutput.querySelectorAll(".movie-save-it").forEach(b => {
        b.onclick = () => {
          const it = items[Number(b.dataset.i)];
          addCardToAnki({ front: it.phrase, back: it.meaningFa, example: it.movieLine, exampleFa: it.movieLineFa, source: "movies", tag });
          b.textContent = "✅ ذخیره شد";
        };
      });
      document.getElementById("saveAllMovieItemsBtn").onclick = () => {
        items.forEach(it => addCardToAnki({ front: it.phrase, back: it.meaningFa, example: it.movieLine, exampleFa: it.movieLineFa, source: "movies", tag }));
        showToast(`✅ ${items.length} اصطلاح فیلم با ترجمه دیالوگ به Anki اضافه شد!`);
      };
      bumpStreak();
    } catch (err) {
      moviePrepOutput.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  // =========================================================================
  // MODULE 5: UNIFIED ANKIDROID DECK (Example + ExampleFa + Fixed Tag Header)
  // =========================================================================
  const ankiCardsList = document.getElementById("ankiCardsList");
  const ankiSearchInput = document.getElementById("ankiSearchInput");
  const optAnkiIncludeTags = document.getElementById("optAnkiIncludeTags");

  function getFilteredAnkiCards() {
    const q = ankiSearchInput.value.trim().toLowerCase();
    return state.anki.filter(c => {
      if (ankiFilterSrc !== "all") { if (ankiFilterSrc === "podcast") { if (c.source !== "podcast" && c.source !== "news") return false; } else if (c.source !== ankiFilterSrc) return false; }
      if (q && !(c.front.toLowerCase().includes(q) || c.back.toLowerCase().includes(q) || (c.tag || "").toLowerCase().includes(q))) return false;
      return true;
    });
  }

  function renderAnkiList() {
    updateTopBadges();
    optAnkiIncludeTags.checked = state.settings.ankiIncludeTags !== false;
    const list = getFilteredAnkiCards();
    ankiCardsList.innerHTML = "";
    if (!list.length) {
      ankiCardsList.innerHTML = `<div class="card muted-sm" style="text-align:center;">هنوز کارتی در این بخش ذخیره نشده.</div>`;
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
        ${c.exampleFa ? `<div class="extract-ex-fa">${escapeHtml(c.exampleFa)}</div>` : ""}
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

  optAnkiIncludeTags.onchange = () => {
    state.settings.ankiIncludeTags = optAnkiIncludeTags.checked;
    saveState();
  };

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

    const includeTags = optAnkiIncludeTags.checked;
    // Official Anki / AnkiDroid CSV metadata headers!
    // #tags column:3 GUARANTEES column 3 is imported strictly as Anki Tags (NEVER printed on the back of the card!).
    const headerLines = [
      "#separator:comma",
      "#html:true"
    ];
    if (includeTags) headerLines.push("#tags column:3");

    const rows = list.map(c => {
      const frontHtml = `<div dir="ltr" style="font-size:1.2em;font-weight:bold;">${escapeHtml(c.front)}</div>`;
      const exBlock = c.example
        ? `<hr style="border:0;border-top:1px solid rgba(150,150,150,0.35);margin:10px 0;"><div dir="ltr" style="text-align:left;font-size:0.95em;opacity:0.92;"><i>${escapeHtml(c.example)}</i></div>${c.exampleFa ? `<div dir="rtl" style="text-align:right;font-size:0.9em;opacity:0.82;margin-top:5px;">${escapeHtml(c.exampleFa)}</div>` : ""}`
        : "";
      const backHtml = `<div dir="rtl" style="line-height:1.8;"><div style="font-size:1.15em;font-weight:bold;">${escapeHtml(c.back)}</div>${exBlock}</div>`;

      if (includeTags) {
        const cleanTag = String(c.tag || "Lingua::General").replace(/\s+/g, "_");
        return [csvEsc(frontHtml), csvEsc(backHtml), csvEsc(cleanTag)].join(",");
      }
      return [csvEsc(frontHtml), csvEsc(backHtml)].join(",");
    });

    const csvContent = "\uFEFF" + [...headerLines, ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lingua_ankidroid_${ankiFilterSrc}_${todayISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`⬇ ${list.length} کارت با فرمت استاندارد AnkiDroid (بدون چاپ تگ روی کارت!) دانلود شد!`);
  };

  document.getElementById("addCustomCardBtn").onclick = () => {
    openManualModal("➕ افزودن کارت جدید به AnkiDroid", [
      { id: "mCardFront", label: "لغت یا عبارت انگلیسی:", placeholder: "مثلاً: straight hair" },
      { id: "mCardBack", label: "معنی فارسی:", placeholder: "مثلاً: موی صاف" },
      { id: "mCardEx", label: "جمله مثال انگلیسی:", placeholder: "He has short, straight hair." },
      { id: "mCardExFa", label: "ترجمه فارسی مثال:", placeholder: "او موهای کوتاه و صافی دارد." }
    ], vals => {
      if (!vals.mCardFront.trim() || !vals.mCardBack.trim()) { showToast("روی کارت و معنی فارسی را پر کن"); return false; }
      addCardToAnki({ front: vals.mCardFront, back: vals.mCardBack, example: vals.mCardEx, exampleFa: vals.mCardExFa, source: "tactics", tag: "Lingua::Custom" });
      showToast("✅ کارت اضافه شد!");
      return true;
    });
  };

  document.getElementById("clearAnkiFilteredBtn").onclick = () => {
    if (!state.anki.length) return;
    if (confirm("همه کارت‌های ذخیره‌شده پاک شوند؟")) {
      state.anki = [];
      saveState();
      renderAnkiList();
    }
  };

  // ====== Reusable Manual Modal ======
  const manualModal = document.getElementById("manualModal");
  let manualOnConfirm = null;

  function openManualModal(title, fields, onConfirm) {
    document.getElementById("manualModalTitle").textContent = title;
    document.getElementById("manualModalBody").innerHTML = fields.map(f => `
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
    document.getElementById("optTacticsExamLock").checked = state.settings.tacticsExamLock !== false;
    document.getElementById("optTacticsDailyLock").checked = Boolean(state.settings.tacticsDailyLock);
    document.getElementById("optGeminiKeys").value = state.settings.geminiKeys || "";
    settingsModal.classList.add("open");
  }
  document.getElementById("openSettingsBtn").onclick = openSettingsModal;
  document.getElementById("closeSettingsBtn").onclick = () => settingsModal.classList.remove("open");
  settingsModal.onclick = e => { if (e.target === settingsModal) settingsModal.classList.remove("open"); };

  document.getElementById("saveSettingsBtn").onclick = () => {
    state.settings.level = document.getElementById("optLevel").value;
    state.settings.tacticsExamLock = document.getElementById("optTacticsExamLock").checked;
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
    a.download = `lingua_studio_v6_backup_${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("⬇ فایل پشتیبان دانلود شد");
  };

  document.getElementById("restoreJsonBtn").onclick = () => document.getElementById("restoreJsonInput").click();
  document.getElementById("restoreJsonInput").onchange = e => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
        state.tactics.vocabDb = mergeDefaultVocabDb(state.tactics.vocabDb);
        saveState();
        bootUI();
        settingsModal.classList.remove("open");
        showToast("✅ پشتیبان بازیابی شد!");
      } catch (_) {
        showToast("فایل پشتیبان نامعتبر است");
      }
    };
    reader.readAsText(f, "utf-8");
  };

  // ====== PWA Install Prompt & Service Worker ======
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
    renderPodcastsHome(false);
    renderSongLibrary();
    if (state.songs.activeSongId) selectSongFromLibrary(state.songs.activeSongId, false);
    renderAnkiList();
  }

  bootUI();
})();
