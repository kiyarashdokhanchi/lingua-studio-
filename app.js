/* ==========================================================================
   CineRadar PWA v1 — IMDb-Style HQ Movie, Series, Anime & Box Office Tracker
   APIs: TMDB (free), OMDb (optional free IMDb/RT), Jikan/MAL (free, no key),
         Google Free Translate (Persian synopsis), Film2Movie (myf2ms.top)
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "cineradar_pwa_state_v1";
  const DEFAULT_STATE = {
    settings: {
      tmdbKey: "",
      omdbKey: "",
      downloadSite: "https://www.myf2ms.top/",
      animeDownloadSite: "https://animegate.net/",
      autoTranslatePlot: true
    },
    watchlist: [],          // [{ key, mediaType, id, title, poster, rating, imdbId, year, hqDate, hqReady, watched, addedAt }]
    imdbCache: {},          // imdbId -> { imdbRating, imdbVotes, rottenTomatoes, metascore, runtime, boxOffice }
    plotFaCache: {},        // key -> "Persian overview"
    releaseDateCache: {}    // movieId -> { digitalDate, theatricalDate, checkedAt }
  };

  let state = loadState();

  // Runtime state
  let deferredInstallPrompt = null;
  let activeView = "viewHq";
  let hqMediaType = "movie";
  let hqGenre = "";
  let hqMinRating = 6.5;

  let calMode = "movies";
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth(); // 0..11
  let calSelectedDay = "";              // "YYYY-MM-DD" or ""
  let calMonthItems = [];               // cached items for current calYear/calMonth
  let animeCalDay = getTodayEnglishWeekday();

  let boxOfficeMode = "now";
  let searchScope = "tmdb";
  let wlFilter = "pending";

  const memCache = new Map();

  // ====== Core Utilities ======
  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function shiftDaysISO(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function diffDaysISO(startISO, endISO) {
    if (!startISO || !endISO) return 0;
    return Math.round((new Date(endISO + "T12:00:00") - new Date(startISO + "T12:00:00")) / 86400000);
  }

  function getTodayEnglishWeekday() {
    return ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][new Date().getDay()];
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMoney(num) {
    const n = Number(num) || 0;
    if (n <= 0) return "نامشخص";
    if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
    if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
    if (n >= 1e3) return `$${Math.round(n / 1e3)}K`;
    return `$${n}`;
  }

  function formatPersianDate(isoStr) {
    if (!isoStr || isoStr.length < 10) return isoStr || "نامشخص";
    try {
      const d = new Date(isoStr.slice(0, 10) + "T12:00:00");
      return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "short", day: "numeric" }).format(d);
    } catch (_) {
      return isoStr;
    }
  }

  function formatMonthLabel(year, monthIdx) {
    const enMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    try {
      const mid = new Date(year, monthIdx, 15);
      const faPart = new Intl.DateTimeFormat("fa-IR", { month: "long", year: "numeric" }).format(mid);
      return `${enMonths[monthIdx]} ${year} • ${faPart}`;
    } catch (_) {
      return `${enMonths[monthIdx]} ${year}`;
    }
  }

  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2700);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const p = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_STATE.settings, p.settings || {}),
        watchlist: Array.isArray(p.watchlist) ? p.watchlist : [],
        imdbCache: p.imdbCache || {},
        plotFaCache: p.plotFaCache || {},
        releaseDateCache: p.releaseDateCache || {}
      };
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Trim caches if localStorage ever nears quota
      state.plotFaCache = {};
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (__) {}
    }
  }

  function getDownloadSiteBase(mediaType = "movie") {
    const fallback = mediaType === "anime" ? "https://animegate.net/" : "https://www.myf2ms.top/";
    const raw = mediaType === "anime"
      ? (state.settings.animeDownloadSite || fallback)
      : (state.settings.downloadSite || fallback);
    let u = String(raw).trim() || fallback;
    if (!/^https?:\/\//i.test(u)) u = "https://" + u;
    return u.replace(/\/+$/, "");
  }

  function buildDownloadLinks(title, year = "", mediaType = "movie") {
    const base = getDownloadSiteBase(mediaType);
    const cleanTitle = String(title || "").replace(/[:–—]/g, " ").replace(/\s+/g, " ").trim();
    let host = mediaType === "anime" ? "animegate.net" : "myf2ms.top";
    try { host = new URL(base).hostname.replace(/^www\./, ""); } catch (_) {}
    return {
      host,
      baseUrl: base + "/",
      directUrl: `${base}/?s=${encodeURIComponent(cleanTitle)}`,
      googleSiteUrl: `https://www.google.com/search?q=${encodeURIComponent(`site:${host} ${cleanTitle} ${mediaType === "anime" ? "" : year}`.trim())}`
    };
  }

  function stripHtmlTags(str) {
    return String(str || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&quot;/g, '"')
      .replace(/&#039;|&apos;/g, "'")
      .replace(/&amp;/g, "&")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function tmdbPoster(path, size = "w342") {
    return path ? `https://image.tmdb.org/t/p/${size}${path}` : "";
  }

  // ====== Free Persian Plot Translator (Google Free GTX — Zero Quota) ======
  async function translateToPersianFree(enText) {
    const clean = String(enText || "").trim();
    if (!clean) return "";
    // Already Persian?
    if (/[\u0600-\u06FF]{8,}/.test(clean)) return clean;
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fa&dt=t&q=${encodeURIComponent(clean.slice(0, 1800))}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      return (data[0] || []).map(p => p[0]).filter(Boolean).join("").trim();
    } catch (_) {
      return "";
    }
  }

  // ====== TMDB Smart Client (Auto-detects v3 API Key vs v4 Read Access Token) ======
  function hasTmdbKey() {
    return Boolean(String(state.settings.tmdbKey || "").trim());
  }

  async function tmdbFetch(endpoint, params = {}) {
    const rawKey = String(state.settings.tmdbKey || "").trim();
    if (!rawKey) throw new Error("NO_TMDB_KEY");

    const isBearer = rawKey.length > 48 || /^eyJ/.test(rawKey);
    const qs = new URLSearchParams(params);
    const headers = { Accept: "application/json" };
    if (isBearer) {
      headers.Authorization = `Bearer ${rawKey}`;
    } else {
      qs.set("api_key", rawKey);
    }

    const url = `https://api.themoviedb.org/3${endpoint}?${qs.toString()}`;
    const res = await fetch(url, { headers });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => "");
      if (res.status === 401) throw new Error("کلید TMDB نامعتبر است (401) — دوباره از themoviedb.org چک کن");
      throw new Error(`TMDB HTTP ${res.status}: ${errTxt.slice(0, 90)}`);
    }
    return await res.json();
  }

  // Extract earliest Digital (type 4) or Blu-ray/Physical (type 5) release date from TMDB release_dates
  function extractReleaseDatesInfo(releaseDatesObj, fallbackTheatrical = "") {
    const results = releaseDatesObj?.results || [];
    const usEntry = results.find(r => r.iso_3166_1 === "US");
    const ordered = usEntry ? [usEntry, ...results.filter(r => r !== usEntry)] : results;

    let digitalDate = "";
    let blurayDate = "";
    let theatricalDate = fallbackTheatrical || "";

    for (const country of ordered) {
      for (const rd of (country.release_dates || [])) {
        const dStr = String(rd.release_date || "").slice(0, 10);
        if (!dStr) continue;
        if (rd.type === 4) {
          if (!digitalDate || dStr < digitalDate) digitalDate = dStr;
        } else if (rd.type === 5) {
          if (!blurayDate || dStr < blurayDate) blurayDate = dStr;
        } else if ((rd.type === 3 || rd.type === 2) && !theatricalDate) {
          theatricalDate = dStr;
        }
      }
      // Prefer US dates if found
      if (country === usEntry && (digitalDate || blurayDate)) break;
    }

    let hqDate = "";
    if (digitalDate && blurayDate) hqDate = digitalDate <= blurayDate ? digitalDate : blurayDate;
    else hqDate = digitalDate || blurayDate;

    return { digitalDate, blurayDate, hqDate, theatricalDate };
  }

  async function getMovieHqDateCached(movieId, fallbackTheatrical = "") {
    const cached = state.releaseDateCache[String(movieId)];
    const today = todayISO();
    if (cached && cached.checkedAt === today) return cached;
    try {
      const rd = await tmdbFetch(`/movie/${movieId}/release_dates`);
      const info = extractReleaseDatesInfo(rd, fallbackTheatrical);
      info.checkedAt = today;
      state.releaseDateCache[String(movieId)] = info;
      return info;
    } catch (_) {
      return { digitalDate: "", blurayDate: "", hqDate: "", theatricalDate: fallbackTheatrical };
    }
  }

  // ====== OMDb IMDb & Rotten Tomatoes Rating Client ======
  async function fetchImdbInfo(imdbId) {
    if (!imdbId) return null;
    if (state.imdbCache[imdbId]) return state.imdbCache[imdbId];
    const omdbKey = String(state.settings.omdbKey || "").trim();
    if (!omdbKey) return null;

    try {
      const res = await fetch(`https://www.omdbapi.com/?i=${encodeURIComponent(imdbId)}&apikey=${encodeURIComponent(omdbKey)}`);
      if (!res.ok) return null;
      const d = await res.json();
      if (d.Response === "False") return null;
      const rtObj = (d.Ratings || []).find(r => /rotten tomatoes/i.test(r.Source));
      const info = {
        imdbRating: d.imdbRating && d.imdbRating !== "N/A" ? d.imdbRating : "",
        imdbVotes: d.imdbVotes && d.imdbVotes !== "N/A" ? d.imdbVotes : "",
        rottenTomatoes: rtObj ? rtObj.Value : "",
        metascore: d.Metascore && d.Metascore !== "N/A" ? d.Metascore : "",
        boxOffice: d.BoxOffice && d.BoxOffice !== "N/A" ? d.BoxOffice : "",
        rated: d.Rated && d.Rated !== "N/A" ? d.Rated : "",
        runtime: d.Runtime && d.Runtime !== "N/A" ? d.Runtime : ""
      };
      state.imdbCache[imdbId] = info;
      saveState();
      return info;
    } catch (_) {
      return null;
    }
  }

  // ====== 2-Layer Unbreakable Anime Engine (AniList GraphQL -> TMDB Anime Fallback) ======
  async function anilistQuery(query, variables = {}) {
    const cacheKey = "anilist_" + JSON.stringify({ query: query.slice(0, 80), variables });
    if (memCache.has(cacheKey)) return memCache.get(cacheKey);
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 10000);
    try {
      const res = await fetch("https://graphql.anilist.co", {
        method: "POST",
        signal: ctrl.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ query, variables })
      });
      if (!res.ok) throw new Error(`AniList HTTP ${res.status}`);
      const json = await res.json();
      if (json.errors?.length) throw new Error(json.errors[0].message || "AniList GraphQL Error");
      memCache.set(cacheKey, json.data);
      return json.data;
    } finally {
      clearTimeout(tid);
    }
  }

  function mapAnilistMedia(m) {
    const title = m.title?.english || m.title?.romaji || m.title?.native || "Anime";
    const romaji = m.title?.romaji || "";
    const score10 = m.averageScore ? Number((m.averageScore / 10).toFixed(1)) : 0;
    let epLabel = m.episodes ? `${m.episodes} قسمت` : "در حال پخش";
    if (m.nextAiringEpisode?.episode) {
      const days = Math.max(0, Math.round((m.nextAiringEpisode.timeUntilAiring || 0) / 86400));
      epLabel = days > 0 ? `قسمت ${m.nextAiringEpisode.episode} (${days} روز دیگر)` : `قسمت ${m.nextAiringEpisode.episode} (امروز)`;
    }
    return {
      mediaType: "anime",
      animeSource: "anilist",
      id: "al_" + m.id,
      anilistId: m.id,
      title,
      romaji,
      poster: m.coverImage?.extraLarge || m.coverImage?.large || "",
      backdrop: m.bannerImage || m.coverImage?.extraLarge || "",
      rating: score10,
      year: m.seasonYear ? String(m.seasonYear) : (m.startDate?.year ? String(m.startDate.year) : ""),
      dateLabel: epLabel,
      episodes: m.episodes || 0,
      status: m.status || "",
      genres: m.genres || [],
      overview: stripHtmlTags(m.description || ""),
      trailerKey: m.trailer?.site === "youtube" ? (m.trailer.id || "") : "",
      nextAiring: m.nextAiringEpisode || null,
      hqBadge: "ANIME",
      hqReady: true
    };
  }

  async function fetchSeasonalAnimeSmart(minRating = 0) {
    // Layer 1: Official AniList GraphQL API (CORS *, no key needed!)
    try {
      const q = `query ($page: Int, $perPage: Int) {
        Page(page: $page, perPage: $perPage) {
          media(type: ANIME, status: RELEASING, isAdult: false, sort: POPULARITY_DESC) {
            id
            title { english romaji native }
            coverImage { extraLarge large }
            bannerImage
            averageScore
            episodes
            seasonYear
            status
            genres
            description(asHtml: false)
            trailer { id site }
            nextAiringEpisode { episode timeUntilAiring airingAt }
          }
        }
      }`;
      const data = await anilistQuery(q, { page: 1, perPage: 30 });
      const list = (data?.Page?.media || [])
        .map(mapAnilistMedia)
        .filter(a => !minRating || (a.rating || 0) >= minRating);
      if (list.length) return { items: list, sourceLabel: "AniList • دانلود از AnimeGate" };
    } catch (_) {}

    // Layer 2: Seamless TMDB Japanese Anime fallback (uses user's already-working TMDB key!)
    if (hasTmdbKey()) {
      const params = {
        with_genres: "16",
        with_original_language: "ja",
        sort_by: "popularity.desc",
        "air_date.gte": shiftDaysISO(-60),
        "air_date.lte": shiftDaysISO(14),
        language: "en-US",
        page: "1"
      };
      if (minRating > 0) params["vote_average.gte"] = String(minRating);
      const d = await tmdbFetch("/discover/tv", params);
      const items = (d.results || []).slice(0, 24).map(t => ({
        mediaType: "anime",
        animeSource: "tmdb",
        id: "tmdb_" + t.id,
        tmdbId: t.id,
        title: t.name || t.original_name,
        romaji: t.original_name || "",
        poster: tmdbPoster(t.poster_path),
        backdrop: tmdbPoster(t.backdrop_path, "w780"),
        rating: t.vote_average || 0,
        year: (t.first_air_date || "").slice(0, 4),
        dateLabel: t.first_air_date ? `پخش ${t.first_air_date.slice(0, 4)}` : "در حال پخش",
        overview: t.overview || "",
        hqBadge: "ANIME",
        hqReady: true
      }));
      return { items, sourceLabel: "TMDB Anime • دانلود از AnimeGate" };
    }

    throw new Error("اتصال به سرور انیمه برقرار نشد — VPN را بررسی کن یا کلید TMDB را وارد کن");
  }

  async function fetchAnimeWeeklyScheduleSmart(dayName) {
    const dayMap = { sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6 };
    const targetDow = dayMap[dayName] ?? 6;
    const now = new Date();
    const diff = (targetDow - now.getDay() + 7) % 7;
    const targetDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    const startSec = Math.floor(new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate(), 0, 0, 0).getTime() / 1000);
    const endSec = startSec + 86399;

    // Layer 1: AniList Exact Airing Schedule for that day
    try {
      const q = `query ($start: Int, $end: Int) {
        Page(page: 1, perPage: 35) {
          airingSchedules(airingAt_greater: $start, airingAt_lesser: $end, sort: TIME) {
            episode
            airingAt
            media {
              id
              isAdult
              title { english romaji native }
              coverImage { extraLarge large }
              bannerImage
              averageScore
              episodes
              seasonYear
              status
              genres
              description(asHtml: false)
              trailer { id site }
            }
          }
        }
      }`;
      const data = await anilistQuery(q, { start: startSec, end: endSec });
      const seen = new Set();
      const items = [];
      for (const sch of (data?.Page?.airingSchedules || [])) {
        const m = sch.media;
        if (!m || m.isAdult || seen.has(m.id)) continue;
        seen.add(m.id);
        const mapped = mapAnilistMedia(m);
        const airTimeStr = sch.airingAt
          ? new Date(sch.airingAt * 1000).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })
          : "";
        mapped.scheduleEpisode = sch.episode || 0;
        mapped.scheduleTime = airTimeStr;
        items.push(mapped);
      }
      items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      if (items.length) return items;
    } catch (_) {}

    // Layer 2: TMDB Japanese Anime fallback
    if (hasTmdbKey()) {
      const res = await fetchSeasonalAnimeSmart(0);
      return res.items;
    }
    throw new Error("دریافت جدول پخش انیمه‌ها ناموفق بود — VPN را چک کن");
  }

  async function searchAnimeSmart(queryText) {
    // Layer 1: AniList Search
    try {
      const q = `query ($search: String) {
        Page(page: 1, perPage: 20) {
          media(search: $search, type: ANIME, isAdult: false, sort: POPULARITY_DESC) {
            id
            title { english romaji native }
            coverImage { extraLarge large }
            bannerImage
            averageScore
            episodes
            seasonYear
            status
            genres
            description(asHtml: false)
            trailer { id site }
            nextAiringEpisode { episode timeUntilAiring airingAt }
          }
        }
      }`;
      const data = await anilistQuery(q, { search: queryText });
      const list = (data?.Page?.media || []).map(mapAnilistMedia);
      if (list.length) return list;
    } catch (_) {}

    // Layer 2: TMDB Search filtered to Animation
    if (hasTmdbKey()) {
      const data = await tmdbFetch("/search/tv", { query: queryText, language: "en-US", page: "1" });
      return (data.results || [])
        .filter(r => (r.genre_ids || []).includes(16) || r.original_language === "ja")
        .slice(0, 20)
        .map(t => ({
          mediaType: "anime",
          animeSource: "tmdb",
          id: "tmdb_" + t.id,
          tmdbId: t.id,
          title: t.name || t.original_name,
          romaji: t.original_name || "",
          poster: tmdbPoster(t.poster_path),
          backdrop: tmdbPoster(t.backdrop_path, "w780"),
          rating: t.vote_average || 0,
          year: (t.first_air_date || "").slice(0, 4),
          dateLabel: (t.first_air_date || "").slice(0, 4),
          overview: t.overview || "",
          hqBadge: "ANIME",
          hqReady: true
        }));
    }
    throw new Error("جست‌وجوی انیمه ناموفق بود — VPN را بررسی کن");
  }

  async function fetchAnimeDetailSmart(id, seedItem = null) {
    const strId = String(id || "");
    if (seedItem && seedItem.overview && seedItem.genres?.length) return seedItem;

    // TMDB-sourced anime
    if (strId.startsWith("tmdb_") || seedItem?.animeSource === "tmdb") {
      const tid = seedItem?.tmdbId || strId.replace(/^tmdb_/, "");
      const [enData, faData] = await Promise.all([
        tmdbFetch(`/tv/${tid}`, { append_to_response: "external_ids,videos", language: "en-US" }),
        tmdbFetch(`/tv/${tid}`, { language: "fa-IR" }).catch(() => ({}))
      ]);
      const tr = (enData.videos?.results || []).find(v => v.site === "YouTube" && v.type === "Trailer");
      return {
        mediaType: "anime",
        animeSource: "tmdb",
        id: "tmdb_" + enData.id,
        tmdbId: enData.id,
        title: enData.name || enData.original_name,
        romaji: enData.original_name || "",
        poster: tmdbPoster(enData.poster_path, "w342"),
        backdrop: tmdbPoster(enData.backdrop_path, "w780"),
        rating: enData.vote_average || 0,
        year: (enData.first_air_date || "").slice(0, 4),
        episodes: enData.number_of_episodes || 0,
        status: enData.status || "",
        genres: (enData.genres || []).map(g => g.name),
        overview: enData.overview || "",
        faOverview: (faData.overview && /[\u0600-\u06FF]{10,}/.test(faData.overview)) ? faData.overview : "",
        imdbId: enData.external_ids?.imdb_id || "",
        trailerKey: tr ? tr.key : ""
      };
    }

    // AniList-sourced anime
    const alId = Number(seedItem?.anilistId || strId.replace(/^al_/, ""));
    if (alId > 0) {
      const q = `query ($id: Int) {
        Media(id: $id, type: ANIME) {
          id
          title { english romaji native }
          coverImage { extraLarge large }
          bannerImage
          averageScore
          episodes
          seasonYear
          status
          genres
          description(asHtml: false)
          trailer { id site }
          nextAiringEpisode { episode timeUntilAiring airingAt }
        }
      }`;
      const data = await anilistQuery(q, { id: alId });
      if (data?.Media) return mapAnilistMedia(data.Media);
    }
    return seedItem || { title: "Anime", rating: 0, genres: [], overview: "" };
  }

  // ====== Watchlist Helpers ======
  function makeItemKey(mediaType, id) { return `${mediaType}_${id}`; }

  function isInWatchlist(mediaType, id) {
    const k = makeItemKey(mediaType, id);
    return state.watchlist.some(x => x.key === k);
  }

  function toggleWatchlistItem(item) {
    const key = makeItemKey(item.mediaType, item.id);
    const idx = state.watchlist.findIndex(x => x.key === key);
    if (idx >= 0) {
      state.watchlist.splice(idx, 1);
      saveState();
      updateWatchlistBadge();
      showToast(`از لیست انتظار حذف شد`);
      return false;
    }
    state.watchlist.unshift({
      key,
      mediaType: item.mediaType,
      id: item.id,
      title: item.title,
      poster: item.poster || "",
      rating: item.rating || 0,
      imdbId: item.imdbId || "",
      year: item.year || "",
      hqDate: item.hqDate || "",
      hqReady: Boolean(item.hqReady),
      watched: false,
      addedAt: todayISO()
    });
    saveState();
    updateWatchlistBadge();
    showToast(`⭐ «${item.title}» به لیست انتظار اضافه شد!`);
    return true;
  }

  function updateWatchlistBadge() {
    const pending = state.watchlist.filter(x => !x.watched).length;
    document.getElementById("navWlCount").textContent = pending;
    renderWatchlistReadyBanner();
  }

  function renderWatchlistReadyBanner() {
    const banner = document.getElementById("watchlistReadyBanner");
    const today = todayISO();
    const readyItems = state.watchlist.filter(x => !x.watched && (x.hqReady || (x.hqDate && x.hqDate <= today)));
    if (!readyItems.length) {
      banner.style.display = "none";
      return;
    }
    banner.style.display = "flex";
    banner.innerHTML = `
      <div class="row-between wrap gap-6">
        <strong style="color:#86efac; font-size:13px;">🔔 ${readyItems.length} عنوان از لیست انتظارت کیفیت خوبش آماده دانلود است!</strong>
      </div>
      <div class="chip-scroll">
        ${readyItems.slice(0, 6).map(x => `<button class="mini-btn gold ready-jump-btn" data-type="${x.mediaType}" data-id="${x.id}">⬇ ${escapeHtml(x.title)}</button>`).join("")}
      </div>`;
    banner.querySelectorAll(".ready-jump-btn").forEach(b => {
      b.onclick = () => openDetailModal(b.dataset.type, b.dataset.id);
    });
  }

  // ====== Shared Poster Card Renderer ======
  function renderPosterCard(item) {
    const saved = isInWatchlist(item.mediaType, item.id);
    const imdbCached = item.imdbId ? state.imdbCache[item.imdbId] : null;
    const scoreVal = imdbCached?.imdbRating || (item.rating ? Number(item.rating).toFixed(1) : "—");
    const scoreTag = item.mediaType === "anime"
      ? `<span class="anilist-mini-tag">ANIME</span>`
      : (imdbCached?.imdbRating ? `<span class="imdb-mini-tag">IMDb</span>` : `<span class="tmdb-mini-tag">TMDB</span>`);

    let ribbon = "";
    if (item.mediaType === "anime") ribbon = `<span class="hq-ribbon anime">ANIME</span>`;
    else if (item.hqBadge === "WEB-DL") ribbon = `<span class="hq-ribbon">WEB-DL / HD</span>`;
    else if (item.hqBadge === "TV") ribbon = `<span class="hq-ribbon">SERIES</span>`;

    const card = document.createElement("div");
    card.className = "poster-card";
    card.innerHTML = `
      <div class="poster-wrap">
        ${item.poster ? `<img src="${escapeHtml(item.poster)}" loading="lazy" alt="" />` : `<div class="poster-placeholder">🎬</div>`}
        ${ribbon}
        <button class="wl-fab ${saved ? "saved" : ""}" title="افزودن به لیست انتظار">${saved ? "★" : "☆"}</button>
      </div>
      <div class="card-body">
        <div class="rating-row">
          <span class="imdb-score"><span class="star">★</span>${escapeHtml(scoreVal)}</span>
          ${scoreTag}
        </div>
        <div class="card-title-en">${escapeHtml(item.title)}</div>
        <div class="card-date">${escapeHtml(item.dateLabel || item.year || "")}</div>
      </div>
    `;

    card.querySelector(".wl-fab").onclick = e => {
      e.stopPropagation();
      const nowSaved = toggleWatchlistItem(item);
      const btn = e.currentTarget;
      btn.classList.toggle("saved", nowSaved);
      btn.textContent = nowSaved ? "★" : "☆";
    };
    card.onclick = () => openDetailModal(item.mediaType, item.id, item);
    return card;
  }

  // =========================================================================
  // VIEW 1: HQ RELEASES (WEB-DL / BLU-RAY MOVIES, ON-AIR TV, SEASONAL ANIME)
  // =========================================================================
  const hqGrid = document.getElementById("hqGrid");
  const hqSubtitle = document.getElementById("hqSubtitle");
  const hqGenreChips = document.getElementById("hqGenreChips");
  const hqMinRatingSelect = document.getElementById("hqMinRatingSelect");

  async function loadHqFeed(force = false) {
    hqGenreChips.style.display = hqMediaType === "anime" ? "none" : "flex";
    const animeBar = document.getElementById("hqAnimeBar");
    if (animeBar) {
      animeBar.style.display = hqMediaType === "anime" ? "flex" : "none";
      const agLink = document.getElementById("hqOpenAnimeGateBtn");
      if (agLink) agLink.href = getDownloadSiteBase("anime") + "/";
    }
    const cacheKey = `hq_${hqMediaType}_${hqGenre}_${hqMinRating}`;

    if (hqMediaType !== "anime" && !hasTmdbKey()) {
      hqGrid.innerHTML = `
        <div class="card" style="grid-column:1/-1; text-align:center; padding:24px;">
          <h3 style="color:var(--gold); margin-bottom:6px;">🎬 کلید رایگان TMDB لازم است</h3>
          <p class="muted-sm">برای دیدن فیلم‌های تازه‌منتشرشده با کیفیت خوب (WEB-DL/Blu-ray) و سریال‌ها، کلید رایگان TMDB را در تنظیمات وارد کن.<br>ضمناً تب <b>«🇯🇵 انیمه‌های فصل»</b> همین الان بدون نیاز به هیچ کلیدی کار می‌کند!</p>
          <div class="row gap-8 wrap" style="justify-content:center; margin-top:8px;">
            <button class="btn gold" id="hqGoSetBtn">⚙️ تنظیمات API</button>
            <button class="btn" id="hqTryAnimeBtn">🇯🇵 دیدن انیمه‌های فصل</button>
          </div>
        </div>`;
      document.getElementById("hqGoSetBtn").onclick = openSettingsModal;
      document.getElementById("hqTryAnimeBtn").onclick = () => switchHqType("anime");
      return;
    }

    if (!force && memCache.has(cacheKey)) {
      renderHqItems(memCache.get(cacheKey));
      return;
    }

    hqGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:30px;"><div class="spinner"></div><div class="muted-xs">در حال دریافت تازه‌ترین عناوین باکیفیت...</div></div>`;

    try {
      let items = [];
      if (hqMediaType === "movie") {
        hqSubtitle.textContent = "فیلم‌هایی که نسخه WEB-DL / Blu-ray آن‌ها در ۴۵ روز اخیر منتشر شده";
        const fromDate = shiftDaysISO(-45);
        const toDate = todayISO();
        const params = {
          region: "US",
          with_release_type: "4|5",
          "release_date.gte": fromDate,
          "release_date.lte": toDate,
          sort_by: "popularity.desc",
          "vote_count.gte": "15",
          language: "en-US",
          page: "1"
        };
        if (hqGenre) params.with_genres = hqGenre;
        if (hqMinRating > 0) params["vote_average.gte"] = String(hqMinRating);

        const [p1, p2] = await Promise.all([
          tmdbFetch("/discover/movie", params),
          tmdbFetch("/discover/movie", Object.assign({}, params, { page: "2" })).catch(() => ({ results: [] }))
        ]);
        const raw = [...(p1.results || []), ...(p2.results || [])];
        const seen = new Set();
        items = raw.filter(m => !seen.has(m.id) && seen.add(m.id)).slice(0, 30).map(m => ({
          mediaType: "movie",
          id: m.id,
          title: m.title || m.original_title,
          poster: tmdbPoster(m.poster_path),
          rating: m.vote_average || 0,
          year: (m.release_date || "").slice(0, 4),
          dateLabel: m.release_date ? formatPersianDate(m.release_date) : "",
          hqBadge: "WEB-DL",
          hqReady: true
        }));
      } else if (hqMediaType === "tv") {
        hqSubtitle.textContent = "سریال‌های محبوب در حال پخش و تازه‌منتشرشده";
        const params = {
          sort_by: "popularity.desc",
          "air_date.gte": shiftDaysISO(-30),
          "air_date.lte": shiftDaysISO(7),
          "vote_count.gte": "10",
          language: "en-US",
          page: "1"
        };
        if (hqGenre) params.with_genres = hqGenre;
        if (hqMinRating > 0) params["vote_average.gte"] = String(hqMinRating);

        const data = await tmdbFetch("/discover/tv", params);
        items = (data.results || []).slice(0, 24).map(t => ({
          mediaType: "tv",
          id: t.id,
          title: t.name || t.original_name,
          poster: tmdbPoster(t.poster_path),
          rating: t.vote_average || 0,
          year: (t.first_air_date || "").slice(0, 4),
          dateLabel: t.first_air_date ? `شروع: ${t.first_air_date.slice(0, 4)}` : "در حال پخش",
          hqBadge: "TV",
          hqReady: true
        }));
      } else {
        hqSubtitle.textContent = "انیمه‌های در حال پخش فصل جاری — دانلود مستقیم از AnimeGate";
        const res = await fetchSeasonalAnimeSmart(hqMinRating);
        items = res.items;
        hqSubtitle.textContent = `انیمه‌های فصل جاری (${res.sourceLabel})`;
      }

      memCache.set(cacheKey, items);
      renderHqItems(items);
    } catch (err) {
      hqGrid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; color:#fca5a5;">❌ خطا در دریافت لیست: ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderHqItems(items) {
    hqGrid.innerHTML = "";
    if (!items.length) {
      hqGrid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center;" class="muted-sm">موردی با این فیلتر پیدا نشد — حداقل امتیاز یا ژانر را تغییر بده.</div>`;
      return;
    }
    const frag = document.createDocumentFragment();
    items.forEach(it => frag.appendChild(renderPosterCard(it)));
    hqGrid.appendChild(frag);
  }

  function switchHqType(type) {
    hqMediaType = type;
    document.querySelectorAll("#hqMediaTabs .seg-btn").forEach(b => b.classList.toggle("active", b.dataset.type === type));
    loadHqFeed(false);
  }

  document.querySelectorAll("#hqMediaTabs .seg-btn").forEach(b => { b.onclick = () => switchHqType(b.dataset.type); });
  document.querySelectorAll("#hqGenreChips .chip").forEach(c => {
    c.onclick = () => {
      hqGenre = c.dataset.genre;
      document.querySelectorAll("#hqGenreChips .chip").forEach(x => x.classList.toggle("active", x === c));
      loadHqFeed(false);
    };
  });
  hqMinRatingSelect.onchange = () => { hqMinRating = Number(hqMinRatingSelect.value) || 0; loadHqFeed(false); };

  // =========================================================================
  // VIEW 2: MONTHLY HQ RELEASE CALENDAR + WEEKLY ANIME SCHEDULE
  // =========================================================================
  const calMovieControls = document.getElementById("calMovieControls");
  const calAnimeControls = document.getElementById("calAnimeControls");
  const calMonthLabel = document.getElementById("calMonthLabel");
  const calDaysGrid = document.getElementById("calDaysGrid");
  const calFilterInfo = document.getElementById("calFilterInfo");
  const calShowAllMonthBtn = document.getElementById("calShowAllMonthBtn");
  const calResultsList = document.getElementById("calResultsList");

  async function loadCalendarView(force = false) {
    calMovieControls.style.display = calMode === "movies" ? "flex" : "none";
    calAnimeControls.style.display = calMode === "anime" ? "block" : "none";

    if (calMode === "anime") {
      await loadAnimeSchedule(animeCalDay, force);
      return;
    }

    calMonthLabel.textContent = formatMonthLabel(calYear, calMonth);
    if (!hasTmdbKey()) {
      calDaysGrid.innerHTML = "";
      calResultsList.innerHTML = `<div class="card" style="text-align:center;"><p class="muted-sm">برای مشاهده تقویم ماهانه انتشار کیفیت خوب فیلم‌ها، کلید رایگان TMDB را در تنظیمات وارد کن.</p><button class="btn sm gold" style="margin:8px auto 0;" id="calGoSetBtn">⚙️ تنظیمات</button></div>`;
      document.getElementById("calGoSetBtn").onclick = openSettingsModal;
      return;
    }

    const ymKey = `${calYear}-${String(calMonth + 1).padStart(2, "0")}`;
    const cacheKey = `cal_movies_${ymKey}`;
    if (!force && memCache.has(cacheKey)) {
      calMonthItems = memCache.get(cacheKey);
      renderMovieCalendarGridAndList();
      return;
    }

    calDaysGrid.innerHTML = "";
    calResultsList.innerHTML = `<div class="card" style="text-align:center; padding:22px;"><div class="spinner"></div><div class="muted-xs">در حال استخراج تاریخ دقیق نسخه WEB-DL / Blu-ray فیلم‌های این ماه...</div></div>`;

    try {
      const lastDay = new Date(calYear, calMonth + 1, 0).getDate();
      const gte = `${ymKey}-01`;
      const lte = `${ymKey}-${String(lastDay).padStart(2, "0")}`;

      const params = {
        region: "US",
        with_release_type: "4|5",
        "release_date.gte": gte,
        "release_date.lte": lte,
        sort_by: "popularity.desc",
        language: "en-US",
        page: "1"
      };
      const [p1, p2] = await Promise.all([
        tmdbFetch("/discover/movie", params),
        tmdbFetch("/discover/movie", Object.assign({}, params, { page: "2" })).catch(() => ({ results: [] }))
      ]);
      const seen = new Set();
      const candidates = [...(p1.results || []), ...(p2.results || [])]
        .filter(m => !seen.has(m.id) && seen.add(m.id))
        .slice(0, 26);

      // Fetch exact Digital / Blu-ray date for each candidate in small parallel batches
      const enriched = [];
      for (let i = 0; i < candidates.length; i += 6) {
        const chunk = candidates.slice(i, i + 6);
        const infos = await Promise.all(chunk.map(m => getMovieHqDateCached(m.id, m.release_date)));
        chunk.forEach((m, idx) => {
          const info = infos[idx];
          // Use exact Digital/Blu-ray date if it falls inside this month; otherwise fall back to release_date if inside month
          let displayDate = "";
          if (info.hqDate && info.hqDate >= gte && info.hqDate <= lte) displayDate = info.hqDate;
          else if (m.release_date && m.release_date >= gte && m.release_date <= lte) displayDate = m.release_date;
          else if (info.hqDate) displayDate = info.hqDate;
          else displayDate = m.release_date || gte;

          enriched.push({
            mediaType: "movie",
            id: m.id,
            title: m.title || m.original_title,
            poster: tmdbPoster(m.poster_path, "w185"),
            rating: m.vote_average || 0,
            year: (m.release_date || "").slice(0, 4),
            hqDate: displayDate,
            hqReady: displayDate <= todayISO(),
            inSelectedMonth: displayDate >= gte && displayDate <= lte
          });
        });
      }
      saveState();

      // Keep items belonging to this month, sorted chronologically
      const finalItems = enriched
        .filter(x => x.inSelectedMonth)
        .sort((a, b) => a.hqDate.localeCompare(b.hqDate));

      calMonthItems = finalItems;
      memCache.set(cacheKey, finalItems);
      renderMovieCalendarGridAndList();
    } catch (err) {
      calResultsList.innerHTML = `<div class="card" style="text-align:center; color:#fca5a5;">❌ خطا: ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderMovieCalendarGridAndList() {
    const ymPrefix = `${calYear}-${String(calMonth + 1).padStart(2, "0")}`;
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    // Saturday = 0 .. Friday = 6 (Iranian calendar week layout!)
    const firstDowSat = (new Date(calYear, calMonth, 1).getDay() + 1) % 7;
    const today = todayISO();

    const countByDate = new Map();
    for (const it of calMonthItems) {
      countByDate.set(it.hqDate, (countByDate.get(it.hqDate) || 0) + 1);
    }

    calDaysGrid.innerHTML = "";
    for (let b = 0; b < firstDowSat; b++) {
      const empty = document.createElement("div");
      empty.className = "cal-day-cell empty";
      calDaysGrid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${ymPrefix}-${String(d).padStart(2, "0")}`;
      const cnt = countByDate.get(iso) || 0;
      const cell = document.createElement("div");
      cell.className = "cal-day-cell"
        + (cnt ? " has-items" : "")
        + (iso === today ? " today" : "")
        + (iso === calSelectedDay ? " selected" : "");
      cell.innerHTML = `<span>${d}</span>${cnt ? `<span class="cal-dot-count">${cnt}</span>` : ""}`;
      cell.onclick = () => {
        calSelectedDay = calSelectedDay === iso ? "" : iso;
        renderMovieCalendarGridAndList();
      };
      calDaysGrid.appendChild(cell);
    }

    const filtered = calSelectedDay ? calMonthItems.filter(x => x.hqDate === calSelectedDay) : calMonthItems;
    calFilterInfo.textContent = calSelectedDay
      ? `فیلم‌های باکیفیت روز ${calSelectedDay} (${formatPersianDate(calSelectedDay)}) — ${filtered.length} عنوان`
      : `مجموع ${filtered.length} فیلم با کیفیت خوب در این ماه`;
    calShowAllMonthBtn.style.display = calSelectedDay ? "inline-flex" : "none";

    calResultsList.innerHTML = "";
    if (!filtered.length) {
      calResultsList.innerHTML = `<div class="card muted-sm" style="text-align:center;">برای این تاریخ فیلمی ثبت نشده — روی روزهای طلایی تقویم بزن یا «نمایش کل ماه» را بزن.</div>`;
      return;
    }

    filtered.forEach(item => {
      const daysLeft = diffDaysISO(today, item.hqDate);
      const pill = item.hqReady
        ? `<span class="status-pill ready">✅ کیفیت خوب آماده</span>`
        : `<span class="status-pill soon">⏳ ${daysLeft} روز تا کیفیت خوب</span>`;
      const card = document.createElement("div");
      card.className = "list-media-card";
      card.innerHTML = `
        ${item.poster ? `<img class="list-poster" src="${escapeHtml(item.poster)}" loading="lazy" alt="" />` : `<div class="list-poster" style="display:flex;align-items:center;justify-content:center;">🎬</div>`}
        <div class="list-info">
          <div class="row-between wrap gap-6">
            <span class="imdb-score"><span class="star">★</span>${item.rating ? item.rating.toFixed(1) : "—"}</span>
            <span class="muted-xs" style="direction:ltr;">📅 ${escapeHtml(item.hqDate)} (${formatPersianDate(item.hqDate)})</span>
          </div>
          <div class="list-title">${escapeHtml(item.title)}</div>
          <div class="row-between wrap gap-6" style="margin-top:auto;">
            ${pill}
            <button class="mini-btn ${isInWatchlist("movie", item.id) ? "gold" : ""} cal-wl-btn">${isInWatchlist("movie", item.id) ? "★ در لیست" : "☆ پیگیری"}</button>
          </div>
        </div>`;
      card.querySelector(".cal-wl-btn").onclick = e => {
        e.stopPropagation();
        const saved = toggleWatchlistItem(item);
        e.currentTarget.classList.toggle("gold", saved);
        e.currentTarget.textContent = saved ? "★ در لیست" : "☆ پیگیری";
      };
      card.onclick = () => openDetailModal("movie", item.id, item);
      calResultsList.appendChild(card);
    });
  }

  async function loadAnimeSchedule(day, force = false) {
    animeCalDay = day;
    document.querySelectorAll("#animeDayChips .chip").forEach(c => c.classList.toggle("active", c.dataset.day === day));
    const cacheKey = `anime_sched_${day}`;
    if (force) memCache.delete(cacheKey);

    calResultsList.innerHTML = `<div class="card" style="text-align:center; padding:22px;"><div class="spinner"></div><div class="muted-xs">در حال دریافت جدول پخش انیمه‌ها...</div></div>`;
    try {
      const list = memCache.has(cacheKey) ? memCache.get(cacheKey) : await fetchAnimeWeeklyScheduleSmart(day);
      memCache.set(cacheKey, list);
      calResultsList.innerHTML = "";
      if (!list.length) {
        calResultsList.innerHTML = `<div class="card muted-sm" style="text-align:center;">انیمه‌ای برای این روز ثبت نشده.</div>`;
        return;
      }
      list.forEach(item => {
        const dl = buildDownloadLinks(item.title, item.year, "anime");
        const epTxt = item.scheduleEpisode ? `قسمت ${item.scheduleEpisode}` : (item.episodes ? `${item.episodes} قسمت` : "در حال پخش");
        const timeTxt = item.scheduleTime ? `🕒 ${item.scheduleTime}` : "پخش هفتگی";
        const card = document.createElement("div");
        card.className = "list-media-card";
        card.innerHTML = `
          ${item.poster ? `<img class="list-poster" src="${escapeHtml(item.poster)}" loading="lazy" alt="" />` : `<div class="list-poster" style="display:flex;align-items:center;justify-content:center;">🇯🇵</div>`}
          <div class="list-info">
            <div class="row-between wrap gap-6">
              <span class="imdb-score"><span class="star">★</span>${item.rating ? Number(item.rating).toFixed(1) : "—"} <span class="anilist-mini-tag">ANIME</span></span>
              <span class="muted-xs">${escapeHtml(timeTxt)}</span>
            </div>
            <div class="list-title">${escapeHtml(item.title)}</div>
            <div class="muted-xs">${escapeHtml((item.genres || []).slice(0, 3).join(" • "))}${epTxt ? ` • ${epTxt}` : ""}</div>
            <div class="row gap-6 wrap" style="margin-top:auto;">
              <a class="mini-btn gold cal-ag-dl" href="${escapeHtml(dl.directUrl)}" target="_blank" rel="noopener noreferrer">⬇ ${escapeHtml(dl.host)}</a>
              <button class="mini-btn ${isInWatchlist("anime", item.id) ? "gold" : ""} cal-wl-btn">${isInWatchlist("anime", item.id) ? "★ در لیست" : "☆ پیگیری"}</button>
            </div>
          </div>`;
        card.querySelector(".cal-ag-dl").onclick = e => e.stopPropagation();
        card.querySelector(".cal-wl-btn").onclick = e => {
          e.stopPropagation();
          const saved = toggleWatchlistItem(item);
          e.currentTarget.classList.toggle("gold", saved);
          e.currentTarget.textContent = saved ? "★ در لیست" : "☆ پیگیری";
        };
        card.onclick = () => openDetailModal("anime", item.id, item);
        calResultsList.appendChild(card);
      });
    } catch (err) {
      calResultsList.innerHTML = `<div class="card" style="text-align:center; color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  }

  document.querySelectorAll("#calModeTabs .seg-btn").forEach(b => {
    b.onclick = () => {
      calMode = b.dataset.cal;
      document.querySelectorAll("#calModeTabs .seg-btn").forEach(x => x.classList.toggle("active", x === b));
      loadCalendarView(false);
    };
  });
  document.getElementById("calPrevMonthBtn").onclick = () => {
    calSelectedDay = "";
    calMonth--;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    loadCalendarView(false);
  };
  document.getElementById("calNextMonthBtn").onclick = () => {
    calSelectedDay = "";
    calMonth++;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    loadCalendarView(false);
  };
  calShowAllMonthBtn.onclick = () => { calSelectedDay = ""; renderMovieCalendarGridAndList(); };
  document.querySelectorAll("#animeDayChips .chip").forEach(c => { c.onclick = () => loadAnimeSchedule(c.dataset.day, false); });

  // =========================================================================
  // VIEW 3: BOX OFFICE LEADERBOARD (REVENUE, BUDGET, IMDb & HQ STATUS)
  // =========================================================================
  const boxOfficeList = document.getElementById("boxOfficeList");

  async function loadBoxOffice(force = false) {
    if (!hasTmdbKey()) {
      boxOfficeList.innerHTML = `<div class="card" style="text-align:center;"><p class="muted-sm">برای مشاهده جدول گیشه و فروش باکس آفیس فیلم‌ها، کلید رایگان TMDB را در تنظیمات وارد کن.</p><button class="btn sm gold" style="margin:8px auto 0;" id="boGoSetBtn">⚙️ تنظیمات</button></div>`;
      document.getElementById("boGoSetBtn").onclick = openSettingsModal;
      return;
    }

    const cacheKey = `boxoffice_${boxOfficeMode}`;
    if (!force && memCache.has(cacheKey)) {
      renderBoxOfficeList(memCache.get(cacheKey));
      return;
    }

    boxOfficeList.innerHTML = `<div class="card" style="text-align:center; padding:24px;"><div class="spinner"></div><div class="muted-xs">در حال دریافت آمار فروش گیشه، بودجه و وضعیت نسخه دیجیتال...</div></div>`;

    try {
      let rawList = [];
      if (boxOfficeMode === "now") {
        const data = await tmdbFetch("/movie/now_playing", { region: "US", language: "en-US", page: "1" });
        rawList = (data.results || []).slice(0, 15);
      } else {
        const yr = new Date().getFullYear();
        const data = await tmdbFetch("/discover/movie", {
          primary_release_year: String(yr),
          sort_by: "revenue.desc",
          language: "en-US",
          page: "1"
        });
        rawList = (data.results || []).slice(0, 15);
      }

      // Fetch full details (budget, revenue, imdb_id, release_dates) in batches of 5
      const detailed = [];
      for (let i = 0; i < rawList.length; i += 5) {
        const chunk = rawList.slice(i, i + 5);
        const resArr = await Promise.all(
          chunk.map(m => tmdbFetch(`/movie/${m.id}`, { append_to_response: "release_dates,external_ids", language: "en-US" }).catch(() => null))
        );
        for (const d of resArr) {
          if (!d) continue;
          const rdInfo = extractReleaseDatesInfo(d.release_dates, d.release_date);
          const imdbId = d.external_ids?.imdb_id || d.imdb_id || "";
          const imdbData = imdbId ? await fetchImdbInfo(imdbId) : null;
          detailed.push({
            mediaType: "movie",
            id: d.id,
            title: d.title || d.original_title,
            poster: tmdbPoster(d.poster_path, "w185"),
            rating: d.vote_average || 0,
            imdbId,
            imdbRating: imdbData?.imdbRating || "",
            revenue: d.revenue || 0,
            budget: d.budget || 0,
            year: (d.release_date || "").slice(0, 4),
            hqDate: rdInfo.hqDate,
            hqReady: Boolean(rdInfo.hqDate && rdInfo.hqDate <= todayISO())
          });
        }
      }

      detailed.sort((a, b) => (b.revenue || 0) - (a.revenue || 0));
      memCache.set(cacheKey, detailed);
      renderBoxOfficeList(detailed);
    } catch (err) {
      boxOfficeList.innerHTML = `<div class="card" style="text-align:center; color:#fca5a5;">❌ خطا در دریافت باکس آفیس: ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderBoxOfficeList(items) {
    boxOfficeList.innerHTML = "";
    const today = todayISO();
    items.forEach((m, idx) => {
      const rank = idx + 1;
      const scoreHtml = m.imdbRating
        ? `<span class="imdb-score"><span class="star">★</span>${escapeHtml(m.imdbRating)} <span class="imdb-mini-tag">IMDb</span></span>`
        : `<span class="imdb-score"><span class="star">★</span>${m.rating ? m.rating.toFixed(1) : "—"} <span class="tmdb-mini-tag">TMDB</span></span>`;

      let hqPill = `<span class="status-pill cinema">🎬 فعلاً فقط در سینما</span>`;
      if (m.hqReady) hqPill = `<span class="status-pill ready">✅ کیفیت خوب اومده</span>`;
      else if (m.hqDate) hqPill = `<span class="status-pill soon">⏳ کیفیت خوب: ${m.hqDate} (${diffDaysISO(today, m.hqDate)} روز)</span>`;

      const card = document.createElement("div");
      card.className = "list-media-card";
      card.innerHTML = `
        <span class="bo-rank ${rank > 3 ? "silver" : ""}">#${rank}</span>
        ${m.poster ? `<img class="list-poster" src="${escapeHtml(m.poster)}" loading="lazy" alt="" />` : ""}
        <div class="list-info">
          <div class="row-between wrap gap-6">
            ${scoreHtml}
            <span class="muted-xs">${escapeHtml(m.year)}</span>
          </div>
          <div class="list-title">${escapeHtml(m.title)}</div>
          <div class="bo-stats-grid">
            <div class="bo-stat-box">
              <span class="bo-stat-lbl">فروش کل گیشه</span>
              <span class="bo-stat-val green">${formatMoney(m.revenue)}</span>
            </div>
            <div class="bo-stat-box">
              <span class="bo-stat-lbl">بودجه ساخت</span>
              <span class="bo-stat-val">${formatMoney(m.budget)}</span>
            </div>
          </div>
          <div style="margin-top:3px;">${hqPill}</div>
        </div>`;
      card.onclick = () => openDetailModal("movie", m.id, m);
      boxOfficeList.appendChild(card);
    });
  }

  document.querySelectorAll("#boxOfficeModeTabs .seg-btn").forEach(b => {
    b.onclick = () => {
      boxOfficeMode = b.dataset.bo;
      document.querySelectorAll("#boxOfficeModeTabs .seg-btn").forEach(x => x.classList.toggle("active", x === b));
      loadBoxOffice(false);
    };
  });

  // =========================================================================
  // VIEW 4: UNIFIED SEARCH (MOVIES, TV SERIES & ANIME)
  // =========================================================================
  const searchQueryInput = document.getElementById("searchQueryInput");
  const searchResultsGrid = document.getElementById("searchResultsGrid");

  async function runUnifiedSearch() {
    const q = searchQueryInput.value.trim();
    if (!q) { showToast("نام فیلم، سریال یا انیمه را بنویس"); return; }

    if (searchScope === "tmdb" && !hasTmdbKey()) {
      showToast("برای جست‌وجوی فیلم و سریال، اول کلید رایگان TMDB را وارد کن");
      openSettingsModal();
      return;
    }

    searchResultsGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:26px;"><div class="spinner"></div></div>`;

    try {
      let items = [];
      if (searchScope === "tmdb") {
        const data = await tmdbFetch("/search/multi", { query: q, language: "en-US", page: "1" });
        items = (data.results || [])
          .filter(r => r.media_type === "movie" || r.media_type === "tv")
          .slice(0, 24)
          .map(r => ({
            mediaType: r.media_type,
            id: r.id,
            title: r.media_type === "movie" ? (r.title || r.original_title) : (r.name || r.original_name),
            poster: tmdbPoster(r.poster_path),
            rating: r.vote_average || 0,
            year: (r.release_date || r.first_air_date || "").slice(0, 4),
            dateLabel: (r.release_date || r.first_air_date || "").slice(0, 4),
            hqBadge: r.media_type === "tv" ? "TV" : ""
          }));
      } else {
        items = await searchAnimeSmart(q);
      }

      searchResultsGrid.innerHTML = "";
      if (!items.length) {
        searchResultsGrid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center;">نتیجه‌ای پیدا نشد.</div>`;
        return;
      }
      const frag = document.createDocumentFragment();
      items.forEach(it => frag.appendChild(renderPosterCard(it)));
      searchResultsGrid.appendChild(frag);
    } catch (err) {
      searchResultsGrid.innerHTML = `<div class="card" style="grid-column:1/-1; text-align:center; color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  }

  document.getElementById("searchRunBtn").onclick = runUnifiedSearch;
  searchQueryInput.addEventListener("keydown", e => { if (e.key === "Enter") runUnifiedSearch(); });
  document.querySelectorAll("#searchScopeTabs .seg-btn").forEach(b => {
    b.onclick = () => {
      searchScope = b.dataset.scope;
      document.querySelectorAll("#searchScopeTabs .seg-btn").forEach(x => x.classList.toggle("active", x === b));
      if (searchQueryInput.value.trim()) runUnifiedSearch();
    };
  });

  // =========================================================================
  // VIEW 5: WATCHLIST & AUTO HQ RELEASE CHECKER
  // =========================================================================
  const watchlistContainer = document.getElementById("watchlistContainer");

  function renderWatchlistView() {
    updateWatchlistBadge();
    const list = state.watchlist.filter(x => wlFilter === "watched" ? x.watched : !x.watched);
    watchlistContainer.innerHTML = "";
    if (!list.length) {
      watchlistContainer.innerHTML = `<div class="card muted-sm" style="text-align:center;">${wlFilter === "watched" ? "هنوز عنوانی را به‌عنوان دیده‌شده ثبت نکرده‌ای." : "لیست انتظارت خالی است! روی آیکون ☆ هر فیلم، سریال یا انیمه بزن تا اینجا پیگیری شود."}</div>`;
      return;
    }

    const today = todayISO();
    list.forEach(item => {
      const dl = buildDownloadLinks(item.title, item.year, item.mediaType);
      const isReady = item.hqReady || (item.hqDate && item.hqDate <= today) || item.mediaType !== "movie";
      let statusHtml = `<span class="status-pill cinema">🎬 هنوز کیفیت خوب تایید نشده</span>`;
      if (item.mediaType === "anime") statusHtml = `<span class="status-pill ready">🇯🇵 انیمه</span>`;
      else if (item.mediaType === "tv") statusHtml = `<span class="status-pill ready">📺 سریال</span>`;
      else if (isReady) statusHtml = `<span class="status-pill ready">✅ کیفیت خوب آماده دانلود!</span>`;
      else if (item.hqDate) statusHtml = `<span class="status-pill soon">⏳ ${diffDaysISO(today, item.hqDate)} روز تا کیفیت خوب (${item.hqDate})</span>`;

      const card = document.createElement("div");
      card.className = "list-media-card";
      card.innerHTML = `
        ${item.poster ? `<img class="list-poster" src="${escapeHtml(item.poster)}" loading="lazy" alt="" />` : `<div class="list-poster" style="display:flex;align-items:center;justify-content:center;">🎬</div>`}
        <div class="list-info">
          <div class="row-between wrap gap-6">
            <span class="imdb-score"><span class="star">★</span>${item.rating ? Number(item.rating).toFixed(1) : "—"}</span>
            <span class="muted-xs">${escapeHtml(item.year || "")}</span>
          </div>
          <div class="list-title">${escapeHtml(item.title)}</div>
          <div>${statusHtml}</div>
          <div class="row gap-6 wrap" style="margin-top:4px;">
            <a class="mini-btn gold wl-dl-link" href="${escapeHtml(dl.directUrl)}" target="_blank" rel="noopener noreferrer">⬇ دانلود (${escapeHtml(dl.host)})</a>
            <button class="mini-btn wl-watched-btn">${item.watched ? "↩ برگرد به انتظار" : "✅ دیدم"}</button>
            <button class="mini-btn wl-del-btn" style="color:#fca5a5;">🗑</button>
          </div>
        </div>`;

      card.querySelector(".wl-dl-link").onclick = e => e.stopPropagation();
      card.querySelector(".wl-watched-btn").onclick = e => {
        e.stopPropagation();
        item.watched = !item.watched;
        saveState();
        renderWatchlistView();
      };
      card.querySelector(".wl-del-btn").onclick = e => {
        e.stopPropagation();
        state.watchlist = state.watchlist.filter(x => x.key !== item.key);
        saveState();
        renderWatchlistView();
      };
      card.onclick = () => openDetailModal(item.mediaType, item.id, item);
      watchlistContainer.appendChild(card);
    });
  }

  async function recheckWatchlistHqStatus(silent = false) {
    if (!hasTmdbKey()) {
      if (!silent) showToast("کلید TMDB تنظیم نشده است");
      return;
    }
    const pendingMovies = state.watchlist.filter(x => !x.watched && x.mediaType === "movie");
    if (!pendingMovies.length) {
      if (!silent) showToast("فیلمی در لیست انتظار نیست");
      return;
    }
    if (!silent) showToast(`🔍 در حال بررسی وضعیت کیفیت خوب ${pendingMovies.length} فیلم...`);
    const today = todayISO();
    let newlyReady = 0;

    for (const m of pendingMovies) {
      const info = await getMovieHqDateCached(m.id);
      if (info.hqDate) {
        const wasReady = m.hqReady;
        m.hqDate = info.hqDate;
        m.hqReady = info.hqDate <= today;
        if (m.hqReady && !wasReady) newlyReady++;
      }
    }
    saveState();
    updateWatchlistBadge();
    if (activeView === "viewWatchlist") renderWatchlistView();
    if (!silent) {
      showToast(newlyReady > 0 ? `🎉 ${newlyReady} فیلم جدید از لیستت کیفیت خوبش اومده!` : "✅ وضعیت همه فیلم‌های لیست انتظار به‌روزرسانی شد");
    }
  }

  document.getElementById("recheckWatchlistBtn").onclick = () => recheckWatchlistHqStatus(false);
  document.querySelectorAll("#wlFilterTabs .seg-btn").forEach(b => {
    b.onclick = () => {
      wlFilter = b.dataset.wl;
      document.querySelectorAll("#wlFilterTabs .seg-btn").forEach(x => x.classList.toggle("active", x === b));
      renderWatchlistView();
    };
  });

  // =========================================================================
  // RICH DETAIL MODAL (IMDb Rating + Persian Plot + HQ Date + Box Office + myf2ms.top)
  // =========================================================================
  const detailModal = document.getElementById("detailModal");
  const detailModalBody = document.getElementById("detailModalBody");

  function closeDetailModal() { detailModal.classList.remove("open"); }
  document.getElementById("closeDetailModalBtn").onclick = closeDetailModal;
  detailModal.onclick = e => { if (e.target === detailModal) closeDetailModal(); };

  async function openDetailModal(mediaType, id, seedItem = null) {
    detailModal.classList.add("open");
    detailModalBody.innerHTML = `<div style="padding:40px; text-align:center;"><div class="spinner"></div><div class="muted-xs">در حال دریافت نمره IMDb، خلاصه داستان و تاریخ کیفیت خوب...</div></div>`;

    try {
      let title = "", year = "", poster = "", backdrop = "", genres = [], runtimeTxt = "";
      let tmdbScore = 0, imdbId = "", imdbData = null, malScore = 0, malRank = 0;
      let enOverview = "", faOverview = "";
      let hqDate = "", theatricalDate = "", hqReady = false;
      let budget = 0, revenue = 0, seasonsTxt = "", trailerKey = "";

      const itemKey = makeItemKey(mediaType, id);

      if (mediaType === "movie") {
        const [enData, faData] = await Promise.all([
          tmdbFetch(`/movie/${id}`, { append_to_response: "release_dates,external_ids,videos", language: "en-US" }),
          tmdbFetch(`/movie/${id}`, { language: "fa-IR" }).catch(() => ({}))
        ]);
        title = enData.title || enData.original_title;
        year = (enData.release_date || "").slice(0, 4);
        poster = tmdbPoster(enData.poster_path, "w342");
        backdrop = tmdbPoster(enData.backdrop_path, "w780");
        genres = (enData.genres || []).map(g => g.name);
        runtimeTxt = enData.runtime ? `${enData.runtime} دقیقه` : "";
        tmdbScore = enData.vote_average || 0;
        imdbId = enData.external_ids?.imdb_id || enData.imdb_id || "";
        enOverview = enData.overview || "";
        faOverview = (faData.overview && /[\u0600-\u06FF]{10,}/.test(faData.overview)) ? faData.overview : "";
        budget = enData.budget || 0;
        revenue = enData.revenue || 0;

        const rdInfo = extractReleaseDatesInfo(enData.release_dates, enData.release_date);
        hqDate = rdInfo.hqDate;
        theatricalDate = rdInfo.theatricalDate;
        hqReady = Boolean(hqDate && hqDate <= todayISO());

        const tr = (enData.videos?.results || []).find(v => v.site === "YouTube" && v.type === "Trailer");
        trailerKey = tr ? tr.key : "";

        if (imdbId) imdbData = await fetchImdbInfo(imdbId);
      } else if (mediaType === "tv") {
        const [enData, faData] = await Promise.all([
          tmdbFetch(`/tv/${id}`, { append_to_response: "external_ids,videos", language: "en-US" }),
          tmdbFetch(`/tv/${id}`, { language: "fa-IR" }).catch(() => ({}))
        ]);
        title = enData.name || enData.original_name;
        year = (enData.first_air_date || "").slice(0, 4);
        poster = tmdbPoster(enData.poster_path, "w342");
        backdrop = tmdbPoster(enData.backdrop_path, "w780");
        genres = (enData.genres || []).map(g => g.name);
        seasonsTxt = `${enData.number_of_seasons || 1} فصل • ${enData.number_of_episodes || "?"} قسمت`;
        tmdbScore = enData.vote_average || 0;
        imdbId = enData.external_ids?.imdb_id || "";
        enOverview = enData.overview || "";
        faOverview = (faData.overview && /[\u0600-\u06FF]{10,}/.test(faData.overview)) ? faData.overview : "";
        hqReady = true;

        const tr = (enData.videos?.results || []).find(v => v.site === "YouTube" && v.type === "Trailer");
        trailerKey = tr ? tr.key : "";

        if (imdbId) imdbData = await fetchImdbInfo(imdbId);
      } else {
        // Anime via AniList / TMDB Fallback -> Downloads via AnimeGate
        const raw = await fetchAnimeDetailSmart(id, seedItem);
        title = raw.title || "Anime";
        year = raw.year || "";
        poster = raw.poster || "";
        backdrop = raw.backdrop || poster;
        genres = raw.genres || [];
        malScore = raw.rating || 0;
        imdbId = raw.imdbId || "";
        if (imdbId) imdbData = await fetchImdbInfo(imdbId);
        const nextEpTxt = raw.nextAiring?.episode ? ` • قسمت بعدی: ${raw.nextAiring.episode}` : "";
        seasonsTxt = `${raw.episodes ? raw.episodes + " قسمت" : "در حال پخش"}${nextEpTxt}`;
        enOverview = raw.overview || "";
        faOverview = raw.faOverview || "";
        hqReady = true;
        trailerKey = raw.trailerKey || "";
      }

      // Persian plot summary (TMDB fa-IR or cached/auto free Google Translate)
      if (!faOverview && state.plotFaCache[itemKey]) {
        faOverview = state.plotFaCache[itemKey];
      } else if (!faOverview && enOverview && state.settings.autoTranslatePlot !== false) {
        const translated = await translateToPersianFree(enOverview);
        if (translated) {
          faOverview = translated;
          state.plotFaCache[itemKey] = translated;
          saveState();
        }
      }

      const dl = buildDownloadLinks(title, year, mediaType);
      const saved = isInWatchlist(mediaType, id);
      const today = todayISO();

      // Build HQ Status Box
      let hqStatusHtml = "";
      if (mediaType === "movie") {
        if (hqReady) {
          hqStatusHtml = `<span class="status-pill ready">✅ کیفیت خوب (WEB-DL / Blu-ray) منتشر شده • ${hqDate} (${formatPersianDate(hqDate)})</span>`;
        } else if (hqDate) {
          const left = diffDaysISO(today, hqDate);
          hqStatusHtml = `<span class="status-pill soon">⏳ ${left} روز مانده تا انتشار کیفیت خوب • ${hqDate} (${formatPersianDate(hqDate)})</span>`;
        } else {
          hqStatusHtml = `<span class="status-pill cinema">🎬 تاریخ نسخه دیجیتال هنوز اعلام نشده (اکران سینما: ${theatricalDate || "نامشخص"})</span>`;
        }
      } else if (mediaType === "tv") {
        hqStatusHtml = `<span class="status-pill ready">📺 سریال — ${escapeHtml(seasonsTxt)}</span>`;
      } else {
        hqStatusHtml = `<span class="status-pill ready">🇯🇵 انیمه — ${escapeHtml(seasonsTxt)}</span>`;
      }

      // Build Ratings Strip (IMDb + RT + Metascore + TMDB/MAL)
      let ratingsHtml = "";
      if (mediaType === "anime") {
        ratingsHtml = `
          <div class="rating-box imdb">
            <span class="rb-src">${imdbData?.imdbRating ? "IMDb" : "Anime Score"}</span>
            <span class="rb-val">★ ${imdbData?.imdbRating ? escapeHtml(imdbData.imdbRating) : (malScore ? Number(malScore).toFixed(1) : "—")}<span style="font-size:11px;color:#9ca3af;">/10</span></span>
            <span class="rb-sub">AnimeGate</span>
          </div>`;
      } else {
        if (imdbData?.imdbRating) {
          ratingsHtml += `
            <div class="rating-box imdb">
              <span class="rb-src">IMDb</span>
              <span class="rb-val">★ ${escapeHtml(imdbData.imdbRating)}<span style="font-size:11px;color:#9ca3af;">/10</span></span>
              <span class="rb-sub">${escapeHtml(imdbData.imdbVotes)} votes</span>
            </div>`;
        } else {
          ratingsHtml += `
            <div class="rating-box imdb">
              <span class="rb-src">TMDB / IMDb</span>
              <span class="rb-val">★ ${tmdbScore ? tmdbScore.toFixed(1) : "—"}<span style="font-size:11px;color:#9ca3af;">/10</span></span>
              <span class="rb-sub">${imdbId ? "کلید OMDb = نمره دقیق IMDb" : "TMDB Score"}</span>
            </div>`;
        }
        if (imdbData?.rottenTomatoes) {
          ratingsHtml += `
            <div class="rating-box">
              <span class="rb-src">Rotten Tomatoes</span>
              <span class="rb-val">🍅 ${escapeHtml(imdbData.rottenTomatoes)}</span>
              <span class="rb-sub">Critics</span>
            </div>`;
        }
        if (imdbData?.metascore) {
          ratingsHtml += `
            <div class="rating-box">
              <span class="rb-src">Metascore</span>
              <span class="rb-val" style="color:#4ade80;">${escapeHtml(imdbData.metascore)}</span>
              <span class="rb-sub">Metacritic</span>
            </div>`;
        }
      }

      // Box Office section for Movies
      const boxOfficeHtml = (mediaType === "movie" && (revenue > 0 || budget > 0)) ? `
        <div class="bo-stats-grid">
          <div class="bo-stat-box">
            <span class="bo-stat-lbl">💰 فروش کل گیشه (Box Office)</span>
            <span class="bo-stat-val green">${formatMoney(revenue)}</span>
          </div>
          <div class="bo-stat-box">
            <span class="bo-stat-lbl">🎬 بودجه ساخت (Budget)</span>
            <span class="bo-stat-val">${formatMoney(budget)}</span>
          </div>
        </div>` : "";

      detailModalBody.innerHTML = `
        <div class="detail-hero">
          ${backdrop ? `<img class="detail-backdrop-img" src="${escapeHtml(backdrop)}" alt="" />` : `<div style="height:105px;background:#141414;"></div>`}
          <div class="detail-hero-overlay">
            ${poster ? `<img class="detail-poster-lg" src="${escapeHtml(poster)}" alt="" />` : ""}
            <div style="flex:1; min-width:0; direction:ltr; text-align:left; padding-bottom:4px;">
              <h2 style="font-size:18px; font-weight:900; line-height:1.3; color:#fff;">${escapeHtml(title)}</h2>
              <div class="muted-xs" style="margin-top:4px;">
                ${escapeHtml(year)} ${runtimeTxt ? "• " + escapeHtml(runtimeTxt) : ""} ${imdbData?.rated ? "• " + escapeHtml(imdbData.rated) : ""}
              </div>
              <div class="muted-xs" style="color:var(--gold); margin-top:3px;">${escapeHtml(genres.slice(0, 4).join(" • "))}</div>
            </div>
          </div>
        </div>

        <div class="detail-content">
          <div>${hqStatusHtml}</div>

          <div class="ratings-strip">
            ${ratingsHtml}
            ${imdbId ? `<a class="rating-box" href="https://www.imdb.com/title/${escapeHtml(imdbId)}/" target="_blank" rel="noopener noreferrer" style="text-decoration:none; justify-content:center; align-items:center;"><span class="imdb-mini-tag" style="font-size:11px; padding:3px 7px;">IMDb ↗</span><span class="rb-sub" style="margin-top:4px;">صفحه رسمی</span></a>` : ""}
          </div>

          ${boxOfficeHtml}

          <!-- Prominent Film2Movie (myf2ms.top) Download Box -->
          <div class="download-cta-box">
            <a class="btn gold full" href="${escapeHtml(dl.directUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:14px; padding:11px;">
              ⬇ جست‌وجو و دانلود در ${escapeHtml(dl.host)}
            </a>
            <div class="row gap-6 wrap">
              <a class="btn sm" style="flex:1;" href="${escapeHtml(dl.googleSiteUrl)}" target="_blank" rel="noopener noreferrer">🔍 سرچ گوگل در سایت</a>
              <button class="btn sm" id="detailCopyTitleBtn">📋 کپی نام</button>
              <button class="btn sm ${saved ? "gold-outline" : ""}" id="detailToggleWlBtn">${saved ? "★ در لیست انتظار" : "☆ افزودن به لیست"}</button>
              ${trailerKey ? `<a class="btn sm" href="https://www.youtube.com/watch?v=${escapeHtml(trailerKey)}" target="_blank" rel="noopener noreferrer">▶ تریلر</a>` : ""}
            </div>
          </div>

          <!-- Plot Summary -->
          <div>
            <div class="row-between" style="margin-bottom:6px;">
              <strong style="font-size:14px; color:var(--gold);">📖 خلاصه داستان</strong>
              ${enOverview && faOverview ? `<button class="mini-btn" id="togglePlotLangBtn">English</button>` : ""}
            </div>
            <div class="plot-box" id="detailPlotBox">
              ${escapeHtml(faOverview || enOverview || "خلاصه داستانی ثبت نشده است.")}
            </div>
          </div>
        </div>
      `;

      // Wire Detail Modal buttons
      document.getElementById("detailCopyTitleBtn").onclick = async () => {
        try { await navigator.clipboard.writeText(title); showToast(`نام «${title}» کپی شد!`); }
        catch (_) { showToast(title); }
      };

      const wlBtn = document.getElementById("detailToggleWlBtn");
      wlBtn.onclick = () => {
        const nowSaved = toggleWatchlistItem({
          mediaType, id, title, poster,
          rating: imdbData?.imdbRating ? Number(imdbData.imdbRating) : (tmdbScore || malScore),
          imdbId, year, hqDate, hqReady
        });
        wlBtn.classList.toggle("gold-outline", nowSaved);
        wlBtn.textContent = nowSaved ? "★ در لیست انتظار" : "☆ افزودن به لیست";
      };

      const langToggle = document.getElementById("togglePlotLangBtn");
      if (langToggle) {
        let showingFa = true;
        langToggle.onclick = () => {
          showingFa = !showingFa;
          const pBox = document.getElementById("detailPlotBox");
          pBox.style.direction = showingFa ? "rtl" : "ltr";
          pBox.style.textAlign = showingFa ? "right" : "left";
          pBox.textContent = showingFa ? faOverview : enOverview;
          langToggle.textContent = showingFa ? "English" : "فارسی";
        };
      }
    } catch (err) {
      detailModalBody.innerHTML = `<div style="padding:24px; text-align:center; color:#fca5a5;">❌ خطا در دریافت جزئیات: ${escapeHtml(err.message)}</div>`;
    }
  }

  // ====== Navigation & Top Controls ======
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.onclick = () => {
      const target = btn.dataset.view;
      activeView = target;
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === target));
      document.getElementById("mainViews").scrollTop = 0;
      if (target === "viewHq") loadHqFeed(false);
      else if (target === "viewCalendar") loadCalendarView(false);
      else if (target === "viewBoxOffice") loadBoxOffice(false);
      else if (target === "viewWatchlist") renderWatchlistView();
    };
  });

  document.getElementById("refreshActiveBtn").onclick = () => {
    if (activeView === "viewHq") loadHqFeed(true);
    else if (activeView === "viewCalendar") loadCalendarView(true);
    else if (activeView === "viewBoxOffice") loadBoxOffice(true);
    else if (activeView === "viewWatchlist") recheckWatchlistHqStatus(false);
    else if (activeView === "viewSearch" && searchQueryInput.value.trim()) runUnifiedSearch();
    showToast("🔄 در حال به‌روزرسانی...");
  };

  // ====== Settings Modal & API Test ======
  const settingsModal = document.getElementById("settingsModal");

  function updateSetupBanner() {
    document.getElementById("tmdbSetupBanner").style.display = hasTmdbKey() ? "none" : "block";
  }

  function openSettingsModal() {
    document.getElementById("optDownloadSite").value = state.settings.downloadSite || "https://www.myf2ms.top/";
    document.getElementById("optAnimeSite").value = state.settings.animeDownloadSite || "https://animegate.net/";
    document.getElementById("optTmdbKey").value = state.settings.tmdbKey || "";
    document.getElementById("optOmdbKey").value = state.settings.omdbKey || "";
    document.getElementById("optAutoTranslatePlot").checked = state.settings.autoTranslatePlot !== false;
    document.getElementById("apiTestBox").style.display = "none";
    settingsModal.classList.add("open");
  }

  document.getElementById("openSettingsBtn").onclick = openSettingsModal;
  document.getElementById("bannerOpenSettingsBtn").onclick = openSettingsModal;
  document.getElementById("closeSettingsBtn").onclick = () => settingsModal.classList.remove("open");
  settingsModal.onclick = e => { if (e.target === settingsModal) settingsModal.classList.remove("open"); };

  document.getElementById("saveSettingsBtn").onclick = () => {
    state.settings.downloadSite = document.getElementById("optDownloadSite").value.trim() || "https://www.myf2ms.top/";
    state.settings.animeDownloadSite = document.getElementById("optAnimeSite").value.trim() || "https://animegate.net/";
    state.settings.tmdbKey = document.getElementById("optTmdbKey").value.trim();
    state.settings.omdbKey = document.getElementById("optOmdbKey").value.trim();
    state.settings.autoTranslatePlot = document.getElementById("optAutoTranslatePlot").checked;
    memCache.clear();
    saveState();
    updateSetupBanner();
    settingsModal.classList.remove("open");
    showToast("✅ تنظیمات ذخیره شد!");
    if (activeView === "viewHq") loadHqFeed(true);
    else if (activeView === "viewCalendar") loadCalendarView(true);
    else if (activeView === "viewBoxOffice") loadBoxOffice(true);
  };

  document.getElementById("testApisBtn").onclick = async () => {
    state.settings.tmdbKey = document.getElementById("optTmdbKey").value.trim();
    state.settings.omdbKey = document.getElementById("optOmdbKey").value.trim();
    const box = document.getElementById("apiTestBox");
    box.style.display = "block";
    box.innerHTML = `<span style="color:var(--gold);">⏳ در حال تست TMDB و OMDb...</span>`;
    const lines = [];

    // 1. Test TMDB
    if (state.settings.tmdbKey) {
      try {
        await tmdbFetch("/configuration");
        lines.push(`<div style="color:#86efac;">✅ <b>TMDB:</b> متصل شد!</div>`);
      } catch (e) {
        lines.push(`<div style="color:#fca5a5;">❌ <b>TMDB:</b> ${escapeHtml(e.message)}</div>`);
      }
    } else {
      lines.push(`<div style="color:var(--gold);">⚠️ <b>TMDB:</b> کلید وارد نشده است.</div>`);
    }

    // 2. Test OMDb (IMDb)
    if (state.settings.omdbKey) {
      try {
        const r = await fetch(`https://www.omdbapi.com/?i=tt15398776&apikey=${encodeURIComponent(state.settings.omdbKey)}`);
        const d = await r.json();
        if (d.Response === "True") {
          lines.push(`<div style="color:#86efac;">✅ <b>OMDb (IMDb):</b> متصل شد! (تست Oppenheimer: IMDb ${escapeHtml(d.imdbRating)})</div>`);
        } else {
          lines.push(`<div style="color:#fca5a5;">❌ <b>OMDb:</b> ${escapeHtml(d.Error || "کلید نامعتبر")}</div>`);
        }
      } catch (e) {
        lines.push(`<div style="color:#fca5a5;">❌ <b>OMDb:</b> خطای شبکه</div>`);
      }
    } else {
      lines.push(`<div class="muted-xs">ℹ️ <b>OMDb:</b> خالی (اختیاری — برای نمره دقیق IMDb و Rotten Tomatoes).</div>`);
    }

    box.innerHTML = lines.join("");
  };

  // Backup / Restore
  document.getElementById("exportBackupBtn").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cineradar_backup_${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("⬇ فایل بکاپ دانلود شد");
  };
  document.getElementById("importBackupBtn").onclick = () => document.getElementById("importBackupInput").click();
  document.getElementById("importBackupInput").onchange = e => {
    const f = e.target.files?.[0]; e.target.value = "";
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
        saveState();
        boot();
        settingsModal.classList.remove("open");
        showToast("✅ بکاپ بازیابی شد!");
      } catch (_) {
        showToast("فایل بکاپ نامعتبر است");
      }
    };
    reader.readAsText(f, "utf-8");
  };

  // ====== PWA Install Prompt & SW ======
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
  function boot() {
    updateSetupBanner();
    updateWatchlistBadge();
    loadHqFeed(false);
    if (hasTmdbKey() && state.watchlist.some(x => !x.watched && x.mediaType === "movie")) {
      setTimeout(() => recheckWatchlistHqStatus(true), 1200);
    }
  }

  boot();
})();
