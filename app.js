/* ==========================================================================
   Lingua Studio v2 PWA — Android & Desktop Language Trainer
   1. Tactics for Listening (Complete Vocab Index DB + PDF/Photo Import +
      Page Photo Correction + Mandatory 10-Q Multi-Skill Mastery Exam)
   2. News in Levels (3 Levels + Categories + Fluent Translation + Quiz)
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

  // ====== Built-in News in Levels 3-Level Starter Library (All Categories) ======
  const BUILTIN_NIL_ARTICLES = [
    {
      id: "nil_salmon",
      title: "Eating salmon hurts the planet",
      category: "nature",
      date: "Dec 17, 2026",
      image: "",
      levels: {
        "1": {
          paragraphs: [
            "Many people in Europe eat salmon. Most salmon comes from fish farms today. There are not many wild salmon now.",
            "Norway sells a lot of salmon to Europe. Fish farms help save wild fish. However, fish farms also make new problems.",
            "Farmers keep salmon in big cages in the sea. Waste goes into the water. The water gets dirty. Fish live very close together, so they get sick easily.",
            "Farmers use chemicals to help the sick fish. Some animal groups say this is bad for the fish and bad for nature. Special labels help people buy better fish."
          ],
          difficultWords: [
            { word: "wild", def: "living in nature, not on a farm" },
            { word: "cages", def: "boxes made of wire or net to keep animals in" },
            { word: "waste", def: "unwanted dirty material" },
            { word: "chemicals", def: "substances used in science or farming" },
            { word: "labels", def: "small pieces of paper giving information about a product" }
          ]
        },
        "2": {
          paragraphs: [
            "Salmon is a very common fish in Europe, but there are fewer wild salmon today. Because of this, most salmon comes from fish farms in other countries.",
            "Norway sells the largest amount to the EU. Fish farming helps stop catching too many fish, but it also creates new problems.",
            "Many farms keep salmon in open sea cages. Waste and chemicals go into the water and harm the environment. Fish often live very close together, so diseases spread fast. It hurts the fish, and farmers must use chemicals to solve the problems.",
            "Animal groups say this causes pain and stress for salmon. Some farms follow better rules and use special labels. These labels help people choose better fish, but experts say they do not always stop problems at every farm."
          ],
          difficultWords: [
            { word: "common", def: "happening often or found in many places" },
            { word: "amount", def: "how much of something there is" },
            { word: "environment", def: "the natural world around us" },
            { word: "diseases", def: "illnesses affecting people, animals, or plants" },
            { word: "labels", def: "tags on products showing quality or origin" }
          ]
        },
        "3": {
          paragraphs: [
            "Although salmon remains one of the most popular seafood choices across Europe, wild populations have declined sharply, leaving consumers heavily reliant on industrial aquaculture.",
            "Norway supplies the majority of farmed salmon to the European Union. While aquaculture reduces direct pressure on wild fish stocks, environmentalists warn that intensive farming introduces serious ecological costs.",
            "Most facilities raise thousands of fish inside crowded open-net sea pens, allowing untreated waste, excess feed, and chemical treatments to leak directly into surrounding coastal ecosystems. High stocking density also accelerates the spread of parasites and infectious diseases.",
            "Welfare organizations argue that these conditions cause chronic stress and suffering. Certification labels aim to guide shoppers toward more responsible producers, yet researchers caution that independent monitoring still varies widely from farm to farm."
          ],
          difficultWords: [
            { word: "aquaculture", def: "the commercial farming of fish and marine organisms" },
            { word: "ecological", def: "relating to living organisms and their environment" },
            { word: "parasites", def: "organisms that live on or in another organism and harm it" },
            { word: "chronic", def: "continuing for a long time" },
            { word: "certification", def: "official proof that a product meets specific standards" }
          ]
        }
      }
    },
    {
      id: "nil_taiwan_recycling",
      title: "Taiwan is good at recycling",
      category: "news",
      date: "Dec 16, 2026",
      image: "",
      levels: {
        "1": {
          paragraphs: [
            "Taiwan is a small island with many people. Years ago, the island had a big trash problem. Streets had a lot of garbage.",
            "Today, Taiwan is one of the best places in the world for recycling. Yellow trash trucks drive through cities and play music.",
            "When people hear the music, they bring their trash outside. They put plastic, paper, glass, and food into different bags. People must pay for special trash bags, so they try to make less trash."
          ],
          difficultWords: [
            { word: "island", def: "land with water all around it" },
            { word: "garbage", def: "things you throw away; trash" },
            { word: "recycling", def: "using old materials again to make new things" }
          ]
        },
        "2": {
          paragraphs: [
            "Thirty years ago, Taiwan struggled with huge mountains of waste because the island has limited space and a large population.",
            "Today, Taiwan recycles more than half of its household waste. Instead of leaving bins on the street, residents wait for bright yellow trucks that play classical music every evening.",
            "Neighbors come outside together and sort paper, plastic, metal, and kitchen scraps directly into separate vehicles. Because families pay per bag for non-recyclable trash, almost everyone tries to reduce waste."
          ],
          difficultWords: [
            { word: "struggled", def: "tried very hard to deal with a difficult problem" },
            { word: "residents", def: "people who live in a particular place" },
            { word: "scraps", def: "small leftover pieces of food" },
            { word: "reduce", def: "make smaller or less in amount" }
          ]
        },
        "3": {
          paragraphs: [
            "Once nicknamed 'Garbage Island' due to overflowing landfills, Taiwan has transformed itself into a global benchmark for municipal waste management.",
            "Rather than relying on curbside dumpsters, cities deploy musical garbage trucks on strict evening schedules, turning waste disposal into a surprisingly social neighborhood ritual.",
            "Residents separate compost, plastics, metals, and paper on the spot, while a pay-as-you-throw fee structure for residual trash gives households a direct financial incentive to minimize waste."
          ],
          difficultWords: [
            { word: "landfills", def: "large areas where waste is buried under the ground" },
            { word: "benchmark", def: "a standard against which other things are measured" },
            { word: "incentive", def: "something that encourages a person to take action" },
            { word: "residual", def: "remaining after the main part has been removed" }
          ]
        }
      }
    },
    {
      id: "nil_ancient_library",
      title: "Scientists read ancient burned scrolls",
      category: "history",
      date: "Dec 14, 2026",
      image: "",
      levels: {
        "1": {
          paragraphs: [
            "Almost two thousand years ago, a volcano destroyed a Roman town in Italy. Hot ash covered a library full of paper scrolls.",
            "The scrolls burned and became hard like black coal. If people tried to open them, the scrolls broke into tiny pieces.",
            "Now, young scientists use special X-ray machines and artificial intelligence to look inside the closed scrolls. They read hidden Greek words for the first time in history."
          ],
          difficultWords: [
            { word: "volcano", def: "a mountain that sends out hot rock and ash" },
            { word: "scrolls", def: "long rolls of paper used for writing in ancient times" },
            { word: "coal", def: "a hard black substance produced by burning" },
            { word: "hidden", def: "not easy to see or find" }
          ]
        },
        "2": {
          paragraphs: [
            "When Mount Vesuvius erupted in 79 AD, intense heat buried an ancient villa in Herculaneum and turned hundreds of papyrus scrolls into fragile carbonized lumps.",
            "For centuries, scholars could not unroll the scrolls without destroying them. Recently, researchers scanned the scrolls using powerful 3D X-rays and trained AI models to detect faint traces of ancient ink.",
            "The decoded passages discuss Greek philosophy, music, and happiness. Historians believe hundreds of lost classical books could soon be recovered without ever touching the fragile papyrus."
          ],
          difficultWords: [
            { word: "erupted", def: "exploded and threw out lava and ash" },
            { word: "fragile", def: "easily broken or damaged" },
            { word: "scholars", def: "experts who study a particular subject deeply" },
            { word: "decoded", def: "converted hidden or difficult text into readable language" }
          ]
        },
        "3": {
          paragraphs: [
            "Buried during the catastrophic 79 AD eruption of Mount Vesuvius, the Herculaneum papyri survived only as brittle, carbonized cylinders that crumbled whenever archaeologists attempted to unroll them.",
            "By combining high-resolution particle-accelerator tomography with machine-learning algorithms trained to spot microscopic ink-induced texture shifts, an international team has virtually unwrapped several scrolls.",
            "The newly legible columns reveal philosophical essays on pleasure and perception, raising hopes that an entire lost library of antiquity may finally be salvaged digitally."
          ],
          difficultWords: [
            { word: "catastrophic", def: "causing sudden, extreme damage or disaster" },
            { word: "brittle", def: "hard but easily cracked or shattered" },
            { word: "legible", def: "clear enough to be read" },
            { word: "salvaged", def: "rescued from loss or destruction" }
          ]
        }
      }
    },
    {
      id: "nil_sleep_brain",
      title: "Why short naps boost memory",
      category: "interesting",
      date: "Dec 12, 2026",
      image: "",
      levels: {
        "1": {
          paragraphs: [
            "Many students feel tired in the afternoon. A short sleep during the day is called a nap. Scientists studied how naps help the brain.",
            "They found that a twenty-minute nap helps people remember new words and facts. After a short nap, people also make fewer mistakes.",
            "However, sleeping for more than one hour in the afternoon can make you feel heavy and slow. Experts say early afternoon is the best time for a quick rest."
          ],
          difficultWords: [
            { word: "nap", def: "a short sleep during the day" },
            { word: "boost", def: "help something increase or improve" },
            { word: "mistakes", def: "things done wrongly" }
          ]
        },
        "2": {
          paragraphs: [
            "A growing number of brain studies show that taking a brief twenty-minute nap in the early afternoon can dramatically improve focus and memory retention.",
            "During light sleep, the brain clears temporary clutter and strengthens fresh connections from morning study sessions. Participants who napped scored higher on memory tests than those who drank extra coffee.",
            "Sleep researchers warn that naps longer than forty minutes push the brain into deep sleep, causing grogginess upon waking and making it harder to fall asleep at night."
          ],
          difficultWords: [
            { word: "retention", def: "the ability to keep information in memory" },
            { word: "clutter", def: "unnecessary mess or extra information" },
            { word: "grogginess", def: "a weak, sleepy feeling after waking up" }
          ]
        },
        "3": {
          paragraphs: [
            "Cognitive neuroscientists increasingly agree that a strategic twenty-minute 'power nap' outperforms caffeine when it comes to consolidating newly acquired skills and vocabulary.",
            "Electroencephalogram scans reveal bursts of neural activity called sleep spindles during stage-two light sleep, which help transfer fragile short-term memories into more durable cortical storage.",
            "To avoid sleep inertia—the disoriented sluggishness triggered by waking from slow-wave deep sleep—specialists recommend setting an alarm for twenty to twenty-five minutes before 3 p.m."
          ],
          difficultWords: [
            { word: "consolidating", def: "making memories or knowledge stronger and more permanent" },
            { word: "durable", def: "able to last a long time" },
            { word: "inertia", def: "a lack of energy or slowness to get moving" }
          ]
        }
      }
    },
    {
      id: "nil_marathon_shoes",
      title: "Smart shoes break running records",
      category: "sport",
      date: "Dec 10, 2026",
      image: "",
      levels: {
        "1": {
          paragraphs: [
            "Running records are falling very fast around the world. Athletes train very hard, but their shoes are also changing.",
            "New running shoes use light foam and a thin carbon plate inside. When a runner hits the ground, the shoe pushes energy back like a spring.",
            "Some fans say the shoes make races exciting. Other people ask if it is fair to compare new runners with athletes from twenty years ago."
          ],
          difficultWords: [
            { word: "athletes", def: "people who train and compete in sports" },
            { word: "foam", def: "a light soft material full of tiny air bubbles" },
            { word: "spring", def: "a bent piece of metal or material that bounces back" }
          ]
        },
        "2": {
          paragraphs: [
            "Over the past few years, marathon runners have broken dozens of national and world records. Sports engineers credit a major breakthrough in footwear design called 'super shoes'.",
            "These shoes combine ultra-light resilient foam with a curved carbon-fiber plate that reduces muscle fatigue and returns energy on every stride. Studies estimate they improve running efficiency by roughly four percent.",
            "Track officials now enforce strict rules on sole thickness so that technology assists athletes without turning distance running into an unfair equipment race."
          ],
          difficultWords: [
            { word: "breakthrough", def: "an important sudden discovery or improvement" },
            { word: "fatigue", def: "extreme physical tiredness" },
            { word: "stride", def: "a single long step while running" },
            { word: "enforce", def: "make sure rules are followed" }
          ]
        },
        "3": {
          paragraphs: [
            "A wave of unprecedented times across elite distance running has sparked intense debate over where human athleticism ends and materials engineering begins.",
            "Modern carbon-plated racing shoes pair high-rebound polyether foam with a rigid lever mechanism that minimizes energy loss at the ankle joint and delays neuromuscular breakdown over forty-two kilometers.",
            "In response, World Athletics capped midsole stack height at forty millimeters and banned prototype models unavailable to the general public, seeking to preserve competitive integrity."
          ],
          difficultWords: [
            { word: "unprecedented", def: "never having happened or existed before" },
            { word: "rebound", def: "bouncing back quickly after impact" },
            { word: "integrity", def: "fairness and honesty in competition" }
          ]
        }
      }
    },
    {
      id: "nil_cat_stationmaster",
      title: "A cat saves a small train station",
      category: "funny",
      date: "Dec 08, 2026",
      image: "",
      levels: {
        "1": {
          paragraphs: [
            "A small train station in Japan was almost empty. Very few people used the trains, and the railway company was losing money.",
            "A friendly calico cat named Tama lived near the station. The company gave her a small hat and made her the official stationmaster.",
            "Soon, thousands of tourists came from all over the world just to see Tama. The cat saved the train line and brought millions of dollars to the small town."
          ],
          difficultWords: [
            { word: "empty", def: "having nobody or nothing inside" },
            { word: "tourists", def: "people who travel to visit places for fun" },
            { word: "official", def: "formally approved by an organization" }
          ]
        },
        "2": {
          paragraphs: [
            "Facing bankruptcy on a rural railway line in Wakayama, Japan, local transit managers tried an unusual rescue plan: they appointed a stray cat named Tama as honorary stationmaster.",
            "Dressed in a tiny custom-made cap, Tama greeted passengers calmly from her ticket booth. Photos of the cat quickly went viral, attracting tens of thousands of visitors to the quiet countryside.",
            "Economists later estimated that Tama's fame boosted local tourism revenue by over ten million dollars, keeping the railway alive and inspiring a line of successor stationmaster cats."
          ],
          difficultWords: [
            { word: "bankruptcy", def: "a state of not having enough money to pay debts" },
            { word: "stray", def: "a homeless animal living on the streets" },
            { word: "revenue", def: "money earned by a business or region" },
            { word: "successor", def: "someone who takes a job after the previous one" }
          ]
        },
        "3": {
          paragraphs: [
            "When declining rural ridership pushed Wakayama's Kishigawa railway to the brink of closure, executives opted for a whimsical marketing gamble by naming a resident calico cat, Tama, as stationmaster.",
            "Equipped with a miniature peaked cap and compensated solely in cat food, Tama became an international media sensation, transforming a struggling commuter stop into a thriving pilgrimage site.",
            "Analysts credited the feline official with generating more than a billion yen in regional economic impact—proving that unconventional branding can sometimes rescue even endangered public infrastructure."
          ],
          difficultWords: [
            { word: "whimsical", def: "playfully unusual or amusing" },
            { word: "compensated", def: "paid for work or services" },
            { word: "pilgrimage", def: "a special journey made to a famous or beloved place" }
          ]
        }
      }
    }
  ];

  // ====== Persistent State (localStorage) ======
  const STORAGE_KEY = "lingua_studio_pwa_state_v4";
  const LEGACY_KEYS = ["lingua_studio_pwa_state_v3", "lingua_studio_pwa_state_v2", "lingua_studio_pwa_state_v1"];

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
    news: {
      category: "all",
      cachedLive: null,  // { date, items }
      translations: {},  // `${id}_${lvl}`: "Persian text"
      quizzes: {}        // `${id}_${lvl}`: { questions: [...] }
    },
    songs: { lastSong: null, analyses: {}, lineTranslations: {} },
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

  // News in Levels runtime
  let allNewsArticles = [];
  let activeNewsArticle = null;
  let activeNewsLevel = "2";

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
  let sheetCurrentSource = "news";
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
        news: Object.assign({}, DEFAULT_STATE.news, p.news || {}),
        songs: Object.assign({}, DEFAULT_STATE.songs, p.songs || {}),
        anki: Array.isArray(p.anki) ? p.anki : []
      };
      merged.tactics.vocabDb = mergeDefaultVocabDb(merged.tactics.vocabDb);
      if (!merged.tactics.examScores) merged.tactics.examScores = {};
      if (!merged.tactics.exams) merged.tactics.exams = {};
      if (!merged.tactics.photoCorrections) merged.tactics.photoCorrections = {};
      if (!merged.tactics.photosMeta) merged.tactics.photosMeta = {};
      if (!merged.news.translations) merged.news.translations = {};
      if (!merged.news.quizzes) merged.news.quizzes = {};
      if (!merged.songs.lineTranslations) merged.songs.lineTranslations = {};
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
    sheetCurrentSource = source || "news";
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
    const src = tok.dataset.src || "news";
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
      if (target === "viewNews" && !allNewsArticles.length) loadNewsInLevels(false);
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
  // MODULE 2: NEWS IN LEVELS (CHRONOLOGICAL LIVE FEED + FAITHFUL LINE-BY-LINE)
  // =========================================================================
  const newsListWrap = document.getElementById("newsListWrap");
  const newsSyncMeta = document.getElementById("newsSyncMeta");
  const newsReaderCard = document.getElementById("newsReaderCard");
  const newsReaderHeroImg = document.getElementById("newsReaderHeroImg");
  const newsReaderTitle = document.getElementById("newsReaderTitle");
  const newsReaderMeta = document.getElementById("newsReaderMeta");
  const newsReaderBody = document.getElementById("newsReaderBody");
  const newsFullFaBox = document.getElementById("newsFullFaBox");
  const newsDifficultWordsWrap = document.getElementById("newsDifficultWordsWrap");
  const newsDifficultWordsList = document.getElementById("newsDifficultWordsList");
  const newsAiLessonBox = document.getElementById("newsAiLessonBox");
  const newsAudioSpeed = document.getElementById("newsAudioSpeed");
  const newsAudioStatus = document.getElementById("newsAudioStatus");
  const readNewsAloudBtn = document.getElementById("readNewsAloudBtn");

  let newsTranslationDisplayMode = "unified"; // "unified" (faithful sentence-by-sentence in cohesive paragraphs) | "bilingual" (inline under each sentence)

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  function splitIntoSentences(text) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];
    // Protect common abbreviations (Mr., Mrs., Dr., U.S., p.m., a.m., etc.)
    const safe = clean
      .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|Inc|Ltd|U\.S|U\.K|E\.U|a\.m|p\.m)\./gi, m => m.replace(/\./g, "§§"))
      .replace(/(\d)\.(\d)/g, "$1§§$2");
    const rawParts = safe.split(/(?<=[.!?]["'”’)\]]*)\s+(?=[A-Z0-9"“‘(\[])/);
    return rawParts
      .map(s => s.replace(/§§/g, ".").trim())
      .filter(Boolean);
  }

  async function fetchTextWithTimeout(url, timeoutMs = 11000, headers = {}) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store", headers });
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.text();
    } finally {
      clearTimeout(tid);
    }
  }

  async function fetchViaCorsProxies(targetUrl, onTry = null) {
    const sep = targetUrl.includes("?") ? "&" : "?";
    const bustUrl = `${targetUrl}${sep}_ts=${Date.now()}`;
    const strategies = [
      {
        name: "AllOrigins JSON",
        run: async () => {
          const raw = await fetchTextWithTimeout(`https://api.allorigins.win/get?url=${encodeURIComponent(bustUrl)}`, 10000);
          const obj = JSON.parse(raw);
          if (!obj.contents || obj.contents.length < 120) throw new Error("Empty contents");
          return obj.contents;
        }
      },
      {
        name: "CodeTabs Proxy",
        run: async () => {
          const txt = await fetchTextWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`, 10000);
          if (txt.length < 120) throw new Error("Short response");
          return txt;
        }
      },
      {
        name: "CorsProxy.io",
        run: async () => {
          const txt = await fetchTextWithTimeout(`https://corsproxy.io/?url=${encodeURIComponent(targetUrl)}`, 10000);
          if (txt.length < 120) throw new Error("Short response");
          return txt;
        }
      },
      {
        name: "AllOrigins Raw",
        run: async () => {
          const txt = await fetchTextWithTimeout(`https://api.allorigins.win/raw?url=${encodeURIComponent(bustUrl)}`, 10000);
          if (txt.length < 120) throw new Error("Short response");
          return txt;
        }
      }
    ];

    for (const st of strategies) {
      try {
        if (onTry) onTry(st.name);
        return await st.run();
      } catch (_) {}
    }
    throw new Error("All CORS proxies failed");
  }

  function titleFromSlug(slug) {
    const clean = String(slug || "").replace(/-level-[123]$/i, "").replace(/-/g, " ").trim();
    return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "News Article";
  }

  function parseNilPostHtml(htmlStr) {
    const doc = new DOMParser().parseFromString(htmlStr || "", "text/html");
    const root = doc.querySelector("#nContent, .news-content, .entry-content, article") || doc.body;
    const paragraphs = [];
    const difficultWords = [];
    let inDiff = false;

    for (const p of Array.from(root.querySelectorAll("p"))) {
      const txt = (p.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt) continue;
      if (/^difficult words\s*:?/i.test(txt)) {
        inDiff = true;
        const after = txt.replace(/^difficult words\s*:?/i, "").trim();
        if (after) {
          after.split(/,\s*(?=[a-zA-Z]+\s*\()/).forEach(chunk => {
            const m = chunk.match(/^([^(]+)\(([^)]+)\)/);
            if (m) difficultWords.push({ word: m[1].trim(), def: m[2].trim() });
          });
        }
        continue;
      }
      if (/watch the video|you can watch|subscribe|test your english|original video|level \d\s*$/i.test(txt) && txt.length < 110) continue;
      if (/^\d{2}-\d{2}-\d{4}\s+\d{2}:\d{2}/.test(txt) && txt.length < 30) continue;
      if (!inDiff && txt.length > 18) paragraphs.push(txt);
    }

    if (!difficultWords.length) {
      const bolds = Array.from(root.querySelectorAll("strong, b"))
        .map(el => (el.textContent || "").trim())
        .filter(w => /^[A-Za-z][A-Za-z\s'-]{1,24}$/.test(w) && !/^difficult words/i.test(w));
      Array.from(new Set(bolds)).slice(0, 8).forEach(w => difficultWords.push({ word: w, def: "" }));
    }

    return { paragraphs: paragraphs.length ? paragraphs : [stripHtml(htmlStr)], difficultWords };
  }

  function parseJinaArticleMarkdown(mdText) {
    const text = String(mdText || "");
    const lines = text.split(/\r?\n/);
    const paragraphs = [];
    const difficultWords = [];
    let inBody = false;
    let inDiff = false;
    let detectedTitle = "";
    let detectedDate = "";
    let detectedImg = "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("Title:")) {
        detectedTitle = line.replace(/^Title:\s*/, "").replace(/\s*[-–—]\s*level\s*[123].*$/i, "").replace(/\s*[-|].*News in Levels.*$/i, "").trim();
        continue;
      }
      if (line.startsWith("URL Source:") || line.startsWith("Published Time:") || line.startsWith("Markdown Content:")) {
        if (line.startsWith("Markdown Content:")) inBody = true;
        continue;
      }
      if (!inBody) continue;

      if (!detectedImg) {
        const im = line.match(/!\[[^\]]*\]\((https?:\/\/[^)\s]+newsinlevels\.com\/wp-content\/uploads\/[^)\s]+)\)/i);
        if (im) detectedImg = im[1];
      }
      if (!detectedDate) {
        const dm = line.match(/\b(\d{2}-\d{2}-\d{4}(?:\s+\d{2}:\d{2})?)\b/);
        if (dm) { detectedDate = dm[1]; continue; }
      }

      if (/^#+\s*difficult words/i.test(line) || /^\*{0,2}difficult words\s*:?\*{0,2}/i.test(line)) {
        inDiff = true;
        const after = line.replace(/^#*\s*\*{0,2}difficult words\s*:?\*{0,2}/i, "").trim();
        if (after) {
          after.split(/,\s*(?=[a-zA-Z]+\s*\()/).forEach(ch => {
            const m = ch.match(/^[*_]*([^(]+?)[*_]*\s*\(([^)]+)\)/);
            if (m) difficultWords.push({ word: m[1].trim(), def: m[2].trim() });
          });
        }
        continue;
      }

      if (inDiff) {
        if (/^(#|you can|watch|more news|level [123]|\[)/i.test(line)) { inDiff = false; continue; }
        const m = line.match(/^[-*•]?\s*[*_]*([^(]+?)[*_]*\s*\(([^)]+)\)/);
        if (m) difficultWords.push({ word: m[1].trim(), def: m[2].trim() });
        continue;
      }

      // Skip navigation, ads, links-only lines, images, footer
      if (/^(#|!\[|\[!\[|\*\s*\[|-\s*\[|Level\s+[123]$|Search|Menu|Home|News in Levels|Share|Subscribe|More news|Related)/i.test(line)) continue;
      if (/^\[[^\]]+\]\(https?:\/\/[^)]+\)$/.test(line)) continue;

      const cleaned = line
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/\s+/g, " ")
        .trim();

      if (cleaned.length > 35 && !/cookie|privacy policy|copyright|all rights reserved|test your english|watch the video/i.test(cleaned)) {
        paragraphs.push(cleaned);
        // Capture bolded words from original markdown line as difficult words fallback
        const bm = line.matchAll(/\*\*([A-Za-z][A-Za-z\s'-]{1,22})\*\*/g);
        for (const x of bm) {
          if (!difficultWords.some(d => d.word.toLowerCase() === x[1].toLowerCase())) {
            difficultWords.push({ word: x[1].trim(), def: "" });
          }
        }
      }
    }

    return {
      title: detectedTitle,
      date: detectedDate,
      image: detectedImg,
      paragraphs,
      difficultWords: difficultWords.slice(0, 10)
    };
  }

  function parseJinaHomepageMarkdown(mdText) {
    const text = String(mdText || "");
    const articlesMap = new Map();

    // Find every newsinlevels.com/products/<slug>-level-<1|2|3>/ occurrence in order
    const re = /https?:\/\/(?:www\.)?newsinlevels\.com\/products\/([a-z0-9-]+?)-level-([123])\/?/gi;
    let m;
    while ((m = re.exec(text)) !== null) {
      const slug = m[1].toLowerCase();
      const lvl = m[2];
      if (!slug || slug.length < 3 || /test|grammar|book|app|video-lessons/.test(slug)) continue;

      if (!articlesMap.has(slug)) {
        // Look at surrounding text window before this link for image, title, date, snippet
        const winStart = Math.max(0, m.index - 700);
        const winEnd = Math.min(text.length, m.index + 320);
        const before = text.slice(winStart, m.index);
        const around = text.slice(winStart, winEnd);

        const imgMatches = Array.from(before.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+wp-content\/uploads\/[^)\s]+)\)/gi));
        const img = imgMatches.length ? imgMatches[imgMatches.length - 1][1] : "";

        const dateMatches = Array.from(around.matchAll(/\b(\d{2}-\d{2}-\d{4}(?:\s+\d{2}:\d{2})?)\b/g));
        const dateStr = dateMatches.length ? dateMatches[dateMatches.length - 1][1] : todayISO();

        // Try extracting markdown heading or bold title near link
        const hMatches = Array.from(before.matchAll(/###?\s+\[?([^\]\n]+?)\]?(?:\([^)]*\))?\s*$/gm));
        let title = hMatches.length ? hMatches[hMatches.length - 1][1].replace(/\*\*/g, "").trim() : "";
        if (!title || /^level\s*[123]$/i.test(title) || title.length < 5) title = titleFromSlug(slug);
        title = title.replace(/\s*[-–—]\s*level\s*[123]\s*$/i, "").trim();

        // Extract clean snippet line
        const linesBefore = before.split(/\n+/).map(l => l.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/!\[[^\]]*\]\([^)]+\)/g, "").replace(/[#*`]/g, "").trim());
        const snippet = linesBefore.reverse().find(l => l.length > 45 && !/^https?:\/\//.test(l) && !/^\d{2}-\d{2}-\d{4}/.test(l) && !/level 1.*level 2/i.test(l)) || "";

        articlesMap.set(slug, {
          id: "nil_" + slug.replace(/[^a-z0-9]+/gi, "_").slice(0, 36),
          baseSlug: slug,
          title,
          date: dateStr,
          image: img,
          snippet: snippet.slice(0, 175),
          levels: {}
        });
      }
    }
    return Array.from(articlesMap.values()).slice(0, 24);
  }

  function parseNilHomepageHtml(htmlStr) {
    const doc = new DOMParser().parseFromString(htmlStr || "", "text/html");
    const map = new Map();

    // News in Levels homepage uses .news-block or links to /products/...-level-1/
    const blocks = Array.from(doc.querySelectorAll(".news-block, article, .recent-news .news-block"));
    for (const blk of blocks) {
      const linkEl = blk.querySelector('a[href*="/products/"]');
      if (!linkEl) continue;
      const href = linkEl.getAttribute("href") || "";
      const m = href.match(/\/products\/([a-z0-9-]+?)-level-([123])\/?/i);
      if (!m) continue;
      const slug = m[1].toLowerCase();
      if (map.has(slug)) continue;

      const titleEl = blk.querySelector("h3, h2, .title a, .title");
      const rawTitle = (titleEl?.textContent || "").replace(/\s+/g, " ").trim().replace(/\s*[-–—]\s*level\s*[123]\s*$/i, "");
      const imgEl = blk.querySelector("img");
      const img = imgEl?.getAttribute("data-src") || imgEl?.getAttribute("src") || "";
      const pEl = blk.querySelector(".news-excerpt p, .news-excerpt, p");
      const rawTxt = (pEl?.textContent || "").replace(/\s+/g, " ").trim();
      const dm = (blk.textContent || "").match(/\b(\d{2}-\d{2}-\d{4}(?:\s+\d{2}:\d{2})?)\b/);

      map.set(slug, {
        id: "nil_" + slug.replace(/[^a-z0-9]+/gi, "_").slice(0, 36),
        baseSlug: slug,
        title: rawTitle || titleFromSlug(slug),
        date: dm ? dm[1] : todayISO(),
        image: img.startsWith("http") ? img : "",
        snippet: rawTxt.replace(/^\d{2}-\d{2}-\d{4}\s*\d{2}:\d{2}\s*/, "").slice(0, 175),
        levels: {}
      });
    }

    // Fallback scan of all /products/...-level- links if .news-block structure changed
    if (!map.size) {
      for (const a of Array.from(doc.querySelectorAll('a[href*="/products/"]'))) {
        const href = a.getAttribute("href") || "";
        const m = href.match(/\/products\/([a-z0-9-]+?)-level-([123])\/?/i);
        if (!m) continue;
        const slug = m[1].toLowerCase();
        if (map.has(slug)) continue;
        const txt = (a.textContent || "").trim();
        const title = (txt.length > 10 && !/^level\s*[123]$/i.test(txt))
          ? txt.replace(/\s*[-–—]\s*level\s*[123]\s*$/i, "")
          : titleFromSlug(slug);
        map.set(slug, {
          id: "nil_" + slug.replace(/[^a-z0-9]+/gi, "_").slice(0, 36),
          baseSlug: slug,
          title,
          date: todayISO(),
          image: "",
          snippet: "",
          levels: {}
        });
      }
    }
    return Array.from(map.values()).slice(0, 24);
  }

  function groupRssOrWpItems(items) {
    const grouped = new Map();
    for (const it of items) {
      const rawTitle = stripHtml(it.title || "");
      const link = String(it.link || it.guid || "");
      const slugMatch = link.match(/\/products\/([a-z0-9-]+?)-level-([123])\/?/i);
      const lvlMatch = slugMatch ? slugMatch[2] : (rawTitle.match(/[-–—]\s*level\s*([123])\s*$/i)?.[1] || "2");
      const baseSlug = slugMatch
        ? slugMatch[1].toLowerCase()
        : rawTitle.replace(/\s*[-–—]\s*level\s*[123]\s*$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (!baseSlug) continue;

      const cleanTitle = rawTitle.replace(/\s*[-–—]\s*level\s*[123]\s*$/i, "").trim() || titleFromSlug(baseSlug);
      const parsedBody = parseNilPostHtml(it.content || it.description || "");
      const snip = (parsedBody.paragraphs?.[0] || stripHtml(it.description || "")).slice(0, 175);

      if (!grouped.has(baseSlug)) {
        grouped.set(baseSlug, {
          id: "nil_" + baseSlug.replace(/[^a-z0-9]+/gi, "_").slice(0, 36),
          baseSlug,
          title: cleanTitle,
          date: (it.pubDate || it.date || "").slice(0, 16) || todayISO(),
          image: it.thumbnail || it.image || "",
          snippet: snip,
          levels: {}
        });
      }
      const entry = grouped.get(baseSlug);
      if (!entry.image && (it.thumbnail || it.image)) entry.image = it.thumbnail || it.image;
      if (!entry.snippet && snip) entry.snippet = snip;
      if (parsedBody.paragraphs.join(" ").length > 140) {
        entry.levels[lvlMatch] = parsedBody;
      }
    }
    return Array.from(grouped.values()).slice(0, 24);
  }

  async function fetchLiveNewsInLevels(onProgress = null) {
    const errors = [];

    // 1. Jina Reader on newsinlevels.com homepage (CORS *, bypasses Cloudflare, exact site order!)
    try {
      if (onProgress) onProgress("مسیر ۱ از ۴: اتصال مستقیم به صفحه اول News in Levels...");
      const md = await fetchTextWithTimeout(`https://r.jina.ai/https://www.newsinlevels.com/?_cb=${Date.now()}`, 12000);
      const parsed = parseJinaHomepageMarkdown(md);
      if (parsed.length >= 3) return { items: parsed, source: "سایت زنده News in Levels" };
    } catch (e) { errors.push("Jina: " + e.message); }

    // 2. Official RSS Feed via rss2json (fast server-side XML -> JSON, CORS *)
    try {
      if (onProgress) onProgress("مسیر ۲ از ۴: خواندن فید رسمی RSS سایت...");
      const raw = await fetchTextWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent("https://www.newsinlevels.com/feed/")}`, 10000);
      const d = JSON.parse(raw);
      if (d.status === "ok" && Array.isArray(d.items) && d.items.length) {
        const grouped = groupRssOrWpItems(d.items);
        if (grouped.length >= 2) return { items: grouped, source: "فید رسمی RSS سایت" };
      }
    } catch (e) { errors.push("RSS2JSON: " + e.message); }

    // 3. Homepage HTML via CORS proxy chain
    try {
      if (onProgress) onProgress("مسیر ۳ از ۴: دریافت HTML صفحه اصلی...");
      const htmlStr = await fetchViaCorsProxies("https://www.newsinlevels.com/");
      const parsed = parseNilHomepageHtml(htmlStr);
      if (parsed.length >= 2) return { items: parsed, source: "صفحه اصلی سایت" };
    } catch (e) { errors.push("HTML: " + e.message); }

    // 4. RSS XML via CORS proxy chain
    try {
      if (onProgress) onProgress("مسیر ۴ از ۴: دریافت XML فید سایت...");
      const xmlStr = await fetchViaCorsProxies("https://www.newsinlevels.com/feed/");
      const doc = new DOMParser().parseFromString(xmlStr, "text/xml");
      const rawItems = Array.from(doc.querySelectorAll("item")).map(el => ({
        title: el.querySelector("title")?.textContent || "",
        link: el.querySelector("link")?.textContent || "",
        pubDate: el.querySelector("pubDate")?.textContent || "",
        description: el.querySelector("description")?.textContent || "",
        content: el.getElementsByTagNameNS("*", "encoded")?.[0]?.textContent || ""
      }));
      const grouped = groupRssOrWpItems(rawItems);
      if (grouped.length >= 2) return { items: grouped, source: "فید XML سایت" };
    } catch (e) { errors.push("XML: " + e.message); }

    // 5. Gemini Live Web Search Grounding (works even when Cloudflare/VPN blocks all CORS proxies!)
    if (getGeminiKeyList().length) {
      try {
        if (onProgress) onProgress("مسیر ۵ از ۵: دریافت خبرهای جدید امروز از طریق جست‌وجوی زنده Gemini...");
        const prompt = `Search newsinlevels.com (and major today's world news) for the 6 MOST RECENT short English news stories from the past 7 days (around ${todayISO()}).
Write EACH of the 6 news stories in the exact authentic style of "News in Levels" with ALL 3 levels (Level 1 = simple A2 sentences, Level 2 = B1 intermediate, Level 3 = B2/C1 advanced), 3 short paragraphs per level, plus 4-5 Difficult Words per level.
Return ONLY valid JSON (no extra commentary):
{
  "articles": [
    {
      "title": "Short clear headline",
      "date": "${todayISO()}",
      "levels": {
        "1": { "paragraphs": ["...", "...", "..."], "difficultWords": [{ "word": "word", "def": "simple English definition" }] },
        "2": { "paragraphs": ["...", "...", "..."], "difficultWords": [{ "word": "word", "def": "simple English definition" }] },
        "3": { "paragraphs": ["...", "...", "..."], "difficultWords": [{ "word": "word", "def": "simple English definition" }] }
      }
    }
  ]
}`;
        const { text } = await callGeminiSmart({ prompt, useGoogleSearch: true, temperature: 0.25 });
        const parsed = JSON.parse(cleanJsonText(text));
        if (Array.isArray(parsed.articles) && parsed.articles.length >= 2) {
          const items = parsed.articles.map((a, idx) => ({
            id: "gem_nil_" + Date.now() + "_" + idx,
            baseSlug: "",
            title: a.title || `News ${idx + 1}`,
            date: a.date || todayISO(),
            image: "",
            snippet: (a.levels?.["1"]?.paragraphs?.[0] || a.levels?.["2"]?.paragraphs?.[0] || "").slice(0, 170),
            levels: a.levels || {}
          }));
          return { items, source: "جست‌وجوی زنده Gemini" };
        }
      } catch (e) { errors.push("GeminiSearch: " + e.message); }
    }

    throw new Error(errors.join(" | "));
  }

  async function loadNewsInLevels(forceRefresh = false) {
    newsReaderCard.style.display = "none";
    newsListWrap.style.display = "flex";
    const refreshBtn = document.getElementById("refreshNewsBtn");

    if (!forceRefresh && state.news.cachedLive?.items?.length && state.news.cachedLive.date === todayISO()) {
      allNewsArticles = state.news.cachedLive.items;
      newsSyncMeta.textContent = `✅ آخرین آپدیت: امروز (${state.news.cachedLive.time || ""}) • ${allNewsArticles.length} خبر زنده`;
      renderNewsList();
      return;
    }

    if (forceRefresh) {
      state.news.cachedLive = null;
      saveState();
    }

    refreshBtn.disabled = true;
    refreshBtn.textContent = "⏳ در حال آپدیت...";
    newsListWrap.innerHTML = `<div class="card" style="text-align:center; padding:22px;"><div class="spinner"></div><div id="newsFetchProg" class="muted-sm">در حال دریافت آخرین خبرهای امروز از newsinlevels.com...</div></div>`;

    try {
      const { items, source } = await fetchLiveNewsInLevels(msg => {
        const el = document.getElementById("newsFetchProg");
        if (el) el.textContent = msg;
      });
      const nowTime = new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
      state.news.cachedLive = { date: todayISO(), time: nowTime, source, items };
      saveState();
      allNewsArticles = items;
      newsSyncMeta.textContent = `✅ آپدیت شد (${nowTime}) از ${source} • ${items.length} خبر`;
      showToast(`✅ ${items.length} خبر تازه از News in Levels دریافت شد!`);
    } catch (_) {
      allNewsArticles = BUILTIN_NIL_ARTICLES.slice();
      newsSyncMeta.textContent = `⚠️ اتصال زنده برقرار نشد (VPN را چک کن) — ${allNewsArticles.length} خبر تمرینی آفلاین`;
      showToast("اتصال زنده به newsinlevels.com برقرار نشد — VPN را بررسی کن و دوباره آپدیت بزن");
    } finally {
      refreshBtn.disabled = false;
      refreshBtn.textContent = "🔄 آپدیت خبرها";
      renderNewsList();
    }
  }

  function renderNewsList() {
    newsListWrap.innerHTML = "";
    if (!allNewsArticles.length) {
      newsListWrap.innerHTML = `<div class="card muted-sm" style="text-align:center;">خبری بارگذاری نشده — دکمه «🔄 آپدیت خبرها» را بزن.</div>`;
      return;
    }

    allNewsArticles.forEach(art => {
      const sampleLvl = art.levels?.["1"] || art.levels?.["2"] || art.levels?.["3"];
      const snip = art.snippet || (sampleLvl?.paragraphs?.[0] || "").slice(0, 155);
      const card = document.createElement("div");
      card.className = "news-item-card";
      card.innerHTML = `
        ${art.image ? `<img class="news-card-img" src="${escapeHtml(art.image)}" loading="lazy" alt="" onerror="this.style.display='none'" />` : ""}
        <div class="news-card-body">
          <div class="news-item-meta">
            <span style="direction:ltr;">🕒 ${escapeHtml(art.date || todayISO())}</span>
            <span>News in Levels</span>
          </div>
          <div class="news-item-title">${escapeHtml(art.title)}</div>
          ${snip ? `<div class="news-item-snip">${escapeHtml(snip)}</div>` : ""}
          <div class="news-card-levels">
            <button class="card-lvl-btn l1" data-lvl="1">📶 Level 1</button>
            <button class="card-lvl-btn l2" data-lvl="2">📶 Level 2</button>
            <button class="card-lvl-btn l3" data-lvl="3">📶 Level 3</button>
          </div>
        </div>
      `;

      card.querySelectorAll(".card-lvl-btn").forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          openNewsArticle(art, btn.dataset.lvl);
        };
      });
      card.onclick = () => {
        const defLvl = state.settings.level === "A2" ? "1" : (state.settings.level === "B2" ? "3" : "2");
        openNewsArticle(art, defLvl);
      };
      newsListWrap.appendChild(card);
    });
  }

  function openNewsArticle(art, preferredLvl = "1") {
    activeNewsArticle = art;
    activeNewsLevel = String(preferredLvl || "1");
    newsTranslationDisplayMode = "unified";

    newsListWrap.style.display = "none";
    newsReaderCard.style.display = "flex";
    newsReaderTitle.textContent = art.title;
    newsReaderMeta.textContent = art.date || todayISO();
    if (art.image) {
      newsReaderHeroImg.src = art.image;
      newsReaderHeroImg.style.display = "block";
    } else {
      newsReaderHeroImg.style.display = "none";
    }
    renderActiveNewsLevel();
    document.getElementById("mainViews").scrollTop = 0;
  }

  async function ensureNewsLevelLoaded(lvl) {
    if (!activeNewsArticle) return;
    if (activeNewsArticle.levels?.[lvl]?.paragraphs?.length) return;
    if (!activeNewsArticle.levels) activeNewsArticle.levels = {};

    newsReaderBody.innerHTML = `<div style="text-align:center; padding:18px;"><div class="spinner"></div><div class="muted-sm">در حال دریافت متن کامل Level ${lvl} از سایت...</div></div>`;

    if (activeNewsArticle.baseSlug) {
      const targetPage = `https://www.newsinlevels.com/products/${activeNewsArticle.baseSlug}-level-${lvl}/`;

      // 1. Jina Reader on exact article URL (super clean & fast!)
      try {
        const md = await fetchTextWithTimeout(`https://r.jina.ai/${targetPage}`, 12000);
        const parsed = parseJinaArticleMarkdown(md);
        if (parsed.paragraphs.length >= 1) {
          if (parsed.title && activeNewsArticle.title === titleFromSlug(activeNewsArticle.baseSlug)) {
            activeNewsArticle.title = parsed.title;
            newsReaderTitle.textContent = parsed.title;
          }
          if (parsed.image && !activeNewsArticle.image) {
            activeNewsArticle.image = parsed.image;
            newsReaderHeroImg.src = parsed.image;
            newsReaderHeroImg.style.display = "block";
          }
          activeNewsArticle.levels[lvl] = { paragraphs: parsed.paragraphs, difficultWords: parsed.difficultWords };
          saveState();
          return;
        }
      } catch (_) {}

      // 2. HTML via CORS proxy chain
      try {
        const htmlStr = await fetchViaCorsProxies(targetPage);
        const parsed = parseNilPostHtml(htmlStr);
        if (parsed.paragraphs.length >= 1 && parsed.paragraphs.join(" ").length > 80) {
          activeNewsArticle.levels[lvl] = parsed;
          saveState();
          return;
        }
      } catch (_) {}
    }

    // 3. Fallback: adapt another loaded level of the same article with Gemini
    const anyExisting = activeNewsArticle.levels["2"] || activeNewsArticle.levels["1"] || activeNewsArticle.levels["3"];
    if (anyExisting?.paragraphs?.length && getGeminiKeyList().length) {
      try {
        const lvlDesc = lvl === "1" ? "Level 1 (very simple A1/A2 English, short sentences)"
          : lvl === "2" ? "Level 2 (intermediate B1 English)"
          : "Level 3 (advanced B2/C1 journalistic English)";
        const { text } = await callGeminiSmart({
          prompt: `Rewrite this short news article into ${lvlDesc} in the style of News in Levels with 4-6 Difficult Words. Return ONLY valid JSON:
{ "paragraphs": ["p1", "p2", "p3"], "difficultWords": [{ "word": "word", "def": "short English definition" }] }
Source:\n${anyExisting.paragraphs.join("\n\n")}`,
          jsonMode: true,
          temperature: 0.25
        });
        activeNewsArticle.levels[lvl] = JSON.parse(cleanJsonText(text));
        saveState();
        return;
      } catch (_) {}
    }

    newsReaderBody.innerHTML = `<div class="muted-sm" style="text-align:center; color:#fca5a5;">متن Level ${lvl} این خبر دریافت نشد — VPN را چک کن و دوباره امتحان کن.</div>`;
  }

  function renderNewsBodyAndTranslation() {
    if (!activeNewsArticle) return;
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;

    const diffSet = new Set((lvlData.difficultWords || []).map(d => String(d.word || "").toLowerCase()));
    const tag = `Lingua::NewsInLevels::L${activeNewsLevel}`;
    const tKey = `${activeNewsArticle.id}_L${activeNewsLevel}`;
    const savedTrans = state.news.translations[tKey];

    // If bilingual inline mode is active AND we have sentence-by-sentence translation
    if (newsTranslationDisplayMode === "bilingual" && savedTrans?.paragraphs?.length) {
      let biHtml = "";
      lvlData.paragraphs.forEach((para, pi) => {
        const enSents = splitIntoSentences(para);
        const faSents = savedTrans.paragraphs[pi] || [];
        biHtml += `<div class="bilingual-para">`;
        enSents.forEach((es, si) => {
          const fs = faSents[si] || "";
          biHtml += `
            <div class="bi-sent-block">
              <div class="bi-sent-en">${buildTappableHtml(es, "news", tag, diffSet)}</div>
              ${fs ? `<div class="bi-sent-fa">${escapeHtml(fs)}</div>` : ""}
            </div>`;
        });
        biHtml += `</div>`;
      });
      newsReaderBody.innerHTML = biHtml;
    } else {
      newsReaderBody.innerHTML = lvlData.paragraphs
        .map(p => `<p>${buildTappableHtml(p, "news", tag, diffSet)}</p>`)
        .join("");
    }

    // Render translation box header + mode switcher + faithful unified text
    if (savedTrans) {
      newsFullFaBox.style.display = "block";
      const unifiedHtml = savedTrans.paragraphs
        ? savedTrans.paragraphs.map(faSents => `<p class="fa-trans-para">${escapeHtml((Array.isArray(faSents) ? faSents : [faSents]).join(" "))}</p>`).join("")
        : `<div>${renderMd(savedTrans.rawText || savedTrans)}</div>`;

      const modeToggleLabel = newsTranslationDisplayMode === "bilingual"
        ? "📄 حالت متن یکپارچه فارسی"
        : "🔀 بردن ترجمه زیر هر جمله انگلیسی";

      newsFullFaBox.innerHTML = `
        <div class="fa-trans-header">
          <span style="font-weight:700; color:#fcd34d;">🌐 ترجمه دقیق خط‌به‌خط (Level ${activeNewsLevel})</span>
          <div class="row gap-6">
            ${savedTrans.paragraphs ? `<button class="mini-btn amber" id="toggleNewsBiModeBtn">${modeToggleLabel}</button>` : ""}
            <button class="mini-btn" id="hideNewsTransBtn">✕</button>
          </div>
        </div>
        ${savedTrans.titleFa ? `<div style="font-weight:700; color:#fde68a; margin-bottom:8px;">${escapeHtml(savedTrans.titleFa)}</div>` : ""}
        ${newsTranslationDisplayMode === "bilingual"
          ? `<div class="muted-xs" style="color:#a7f3d0;">✅ ترجمه فارسی هر جمله دقیقاً زیر جمله انگلیسی در کادر بالا نمایش داده شده است.</div>`
          : unifiedHtml}
      `;

      const tgl = document.getElementById("toggleNewsBiModeBtn");
      if (tgl) tgl.onclick = () => {
        newsTranslationDisplayMode = newsTranslationDisplayMode === "bilingual" ? "unified" : "bilingual";
        renderNewsBodyAndTranslation();
      };
      const hb = document.getElementById("hideNewsTransBtn");
      if (hb) hb.onclick = () => {
        newsTranslationDisplayMode = "unified";
        newsFullFaBox.style.display = "none";
        newsReaderBody.innerHTML = lvlData.paragraphs.map(p => `<p>${buildTappableHtml(p, "news", tag, diffSet)}</p>`).join("");
      };
    } else {
      newsFullFaBox.style.display = "none";
      newsFullFaBox.innerHTML = "";
    }
  }

  async function renderActiveNewsLevel() {
    if (!activeNewsArticle) return;
    window.speechSynthesis?.cancel();
    readNewsAloudBtn.textContent = "▶";
    newsAudioStatus.textContent = `پخش صوتی خبر — Level ${activeNewsLevel}`;

    document.querySelectorAll("#newsLevelSwitcher .lvl-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lvl === activeNewsLevel);
    });

    await ensureNewsLevelLoaded(activeNewsLevel);
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;

    renderNewsBodyAndTranslation();

    const tag = `Lingua::NewsInLevels::L${activeNewsLevel}`;
    const dWords = lvlData.difficultWords || [];
    if (dWords.length) {
      newsDifficultWordsWrap.style.display = "block";
      newsDifficultWordsList.innerHTML = dWords.map((d, i) => `
        <div class="extract-item">
          <div class="extract-head">
            <span class="extract-en">${escapeHtml(d.word)}</span>
            <div class="row gap-6">
              <button class="mini-btn" data-speak="${escapeHtml(d.word)}">🔊</button>
              <button class="mini-btn green nil-diff-anki" data-i="${i}">➕ معنی و Anki</button>
            </div>
          </div>
          ${d.def ? `<div class="muted-xs" style="direction:ltr; text-align:left;">${escapeHtml(d.def)}</div>` : ""}
        </div>`).join("");

      newsDifficultWordsList.querySelectorAll("[data-speak]").forEach(b => { b.onclick = () => speakEnglish(b.dataset.speak); });
      newsDifficultWordsList.querySelectorAll(".nil-diff-anki").forEach(b => {
        b.onclick = () => {
          const dw = dWords[Number(b.dataset.i)];
          const ctx = extractSentenceAroundWord((lvlData.paragraphs || []).join(" "), dw.word);
          openWordSheet(dw.word, ctx, "news", tag);
        };
      });
    } else {
      newsDifficultWordsWrap.style.display = "none";
    }

    const tKey = `${activeNewsArticle.id}_L${activeNewsLevel}`;
    renderNewsQuiz(state.news.quizzes[tKey]);
  }

  document.querySelectorAll("#newsLevelSwitcher .lvl-btn").forEach(b => {
    b.onclick = () => {
      activeNewsLevel = b.dataset.lvl;
      renderActiveNewsLevel();
    };
  });

  document.getElementById("backToNewsListBtn").onclick = () => {
    window.speechSynthesis?.cancel();
    newsReaderCard.style.display = "none";
    newsListWrap.style.display = "flex";
  };

  readNewsAloudBtn.onclick = () => {
    if (!activeNewsArticle) return;
    if (window.speechSynthesis?.speaking) {
      window.speechSynthesis.cancel();
      readNewsAloudBtn.textContent = "▶";
      newsAudioStatus.textContent = "پخش متوقف شد";
      return;
    }
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;
    const text = `${activeNewsArticle.title}. ${lvlData.paragraphs.join(" ")}`;
    readNewsAloudBtn.textContent = "⏸";
    newsAudioStatus.textContent = `🔊 در حال خواندن Level ${activeNewsLevel}...`;
    speakEnglish(text, Number(newsAudioSpeed.value) || 1, () => {
      readNewsAloudBtn.textContent = "▶";
      newsAudioStatus.textContent = `پایان پخش Level ${activeNewsLevel}`;
    });
  };

  // Exact Sentence-by-Sentence Faithful Translation (NOT loose paraphrasing!)
  document.getElementById("translateNewsFullBtn").onclick = async () => {
    if (!activeNewsArticle) return;
    const tKey = `${activeNewsArticle.id}_L${activeNewsLevel}`;
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;

    // If already translated and visible, toggle visibility
    if (state.news.translations[tKey]?.paragraphs && newsFullFaBox.style.display === "block") {
      newsFullFaBox.style.display = "none";
      newsTranslationDisplayMode = "unified";
      renderNewsBodyAndTranslation();
      return;
    }

    newsFullFaBox.style.display = "block";
    newsFullFaBox.innerHTML = `<div style="text-align:center;"><div class="spinner"></div>در حال ترجمه دقیق و خط‌به‌خط همه جملات خبر...</div>`;

    const structuredParas = lvlData.paragraphs.map(p => splitIntoSentences(p));

    try {
      let resultObj = null;
      if (getGeminiKeyList().length) {
        const prompt = `Translate this English news article into Persian STRICTLY SENTENCE-BY-SENTENCE (ترجمه دقیق جمله به جمله، وفادار به متن اصلی و در عین حال روان).

STRICT RULES:
1. DO NOT paraphrase, summarize, merge two sentences into one, or add extra editorial words that are not in the English sentence!
2. Translate EVERY single English sentence in the exact same order, preserving the EXACT number of paragraphs and the EXACT number of sentences inside each paragraph.
3. Keep each Persian sentence natural and readable so the sentences flow smoothly together as a unified paragraph, while still matching each English sentence 1-to-1.
4. Return ONLY valid JSON:
{
  "titleFa": "ترجمه دقیق عنوان",
  "paragraphs": [
    ["ترجمه دقیق جمله اول پاراگراف ۱", "ترجمه دقیق جمله دوم پاراگراف ۱"]
  ]
}

Title: "${activeNewsArticle.title}"
Structured English Paragraphs (array of sentence arrays):
${JSON.stringify(structuredParas, null, 2)}`;

        const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.15 });
        const parsed = JSON.parse(cleanJsonText(text));
        if (Array.isArray(parsed.paragraphs) && parsed.paragraphs.length === structuredParas.length) {
          resultObj = { titleFa: parsed.titleFa || "", paragraphs: parsed.paragraphs };
        }
      }

      // Free sentence-by-sentence fallback (if no Gemini key or shape mismatch)
      if (!resultObj) {
        const titleFa = await lookupSentence(activeNewsArticle.title).catch(() => "");
        const faParas = [];
        for (const sents of structuredParas) {
          const faSents = [];
          for (const s of sents) {
            faSents.push(await lookupSentence(s).catch(() => ""));
          }
          faParas.push(faSents);
        }
        resultObj = { titleFa, paragraphs: faParas };
      }

      state.news.translations[tKey] = resultObj;
      saveState();
      bumpStreak();
      renderNewsBodyAndTranslation();
      showToast("✅ ترجمه دقیق خط‌به‌خط خبر آماده شد!");
    } catch (err) {
      newsFullFaBox.innerHTML = `<div style="color:#fca5a5;">❌ خطا در ترجمه: ${escapeHtml(err.message)}</div>`;
    }
  };

  function renderNewsQuiz(qData) {
    newsAiLessonBox.innerHTML = "";
    if (!qData?.questions?.length) return;
    newsAiLessonBox.innerHTML = `
      <div class="ai-section-card">
        <h4>🎯 آزمون درک مطلب این خبر (Level ${activeNewsLevel})</h4>
        ${qData.questions.map((q, qi) => `
          <div class="mini-q-card" data-ans="${q.correctIndex}">
            <div style="font-weight:700; font-size:13px;">${qi + 1}. ${escapeHtml(q.question)}</div>
            ${(q.options || []).map((o, oi) => `<div class="mini-q-opt" data-oi="${oi}">${escapeHtml(o)}</div>`).join("")}
            <div class="muted-xs nil-q-exp" style="display:none; color:#fde68a; margin-top:4px;">💡 ${escapeHtml(q.explanationFa || "")}</div>
          </div>`).join("")}
      </div>`;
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
        const exp = card.querySelector(".nil-q-exp");
        if (exp) exp.style.display = "block";
      };
    });
  }

  document.getElementById("aiQuizNewsBtn").onclick = async () => {
    if (!activeNewsArticle) return;
    if (!getGeminiKeyList().length) { showToast("اول کلید Gemini API را در تنظیمات وارد کن"); openSettingsModal(); return; }
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;

    newsAiLessonBox.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner"></div>در حال طراحی ۴ سوال درک مطلب...</div>`;
    try {
      const { text } = await callGeminiSmart({
        prompt: `Create 4 clear reading comprehension multiple-choice questions for this News in Levels (Level ${activeNewsLevel}) article. Return ONLY valid JSON:
{
  "questions": [
    { "question": "Clear English question", "options": ["Opt A", "Opt B", "Opt C"], "correctIndex": 0, "explanationFa": "توضیح کوتاه فارسی" }
  ]
}
Article:\n${activeNewsArticle.title}\n${lvlData.paragraphs.join("\n")}`,
        jsonMode: true,
        temperature: 0.25
      });
      const parsed = JSON.parse(cleanJsonText(text));
      state.news.quizzes[`${activeNewsArticle.id}_L${activeNewsLevel}`] = parsed;
      saveState();
      bumpStreak();
      renderNewsQuiz(parsed);
    } catch (err) {
      newsAiLessonBox.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  document.getElementById("refreshNewsBtn").onclick = () => loadNewsInLevels(true);

  document.getElementById("openDirectNilUrlBtn").onclick = () => {
    openManualModal("🔗 باز کردن لینک خبر (یا پیست متن خبر)", [
      { id: "mNilUrl", label: "لینک خبر از newsinlevels.com (اختیاری):", placeholder: "https://www.newsinlevels.com/products/...-level-1/" },
      { id: "mNilPasteText", label: "یا اگر خواستی متن انگلیسی هر خبری را اینجا پیست کن:", type: "textarea", placeholder: "(اختیاری) اگر لینک بالا را خالی بگذاری، همین متن را به عنوان خبر باز می‌کند..." }
    ], vals => {
      const url = (vals.mNilUrl || "").trim();
      const pasted = (vals.mNilPasteText || "").trim();
      if (!url && !pasted) { showToast("لینک خبر یا متن انگلیسی را وارد کن"); return false; }

      if (url) {
        const m = url.match(/\/products\/([a-z0-9-]+?)(?:-level-([123]))?\/?(?:\?.*)?$/i);
        if (!m) { showToast("فرمت لینک باید شبیه newsinlevels.com/products/... باشد"); return false; }
        const slug = m[1].toLowerCase();
        const lvl = m[2] || "1";
        const customArt = {
          id: "nil_" + slug.replace(/[^a-z0-9]+/gi, "_").slice(0, 36),
          baseSlug: slug,
          title: titleFromSlug(slug),
          date: todayISO(),
          image: "",
          snippet: "",
          levels: {}
        };
        allNewsArticles.unshift(customArt);
        openNewsArticle(customArt, lvl);
        return true;
      }

      const paras = pasted.split(/\n{2,}/).map(p => p.replace(/\s+/g, " ").trim()).filter(Boolean);
      const firstLine = (paras[0] || "Custom News").slice(0, 75);
      const customArt = {
        id: "nil_custom_" + Date.now(),
        baseSlug: "",
        title: firstLine,
        date: todayISO(),
        image: "",
        snippet: (paras[0] || "").slice(0, 150),
        levels: {
          "1": { paragraphs: paras, difficultWords: [] }
        }
      };
      allNewsArticles.unshift(customArt);
      openNewsArticle(customArt, "1");
      return true;
    });
  };

  // =========================================================================
  // MODULE 3: SONGS & BILINGUAL LYRICS (ONLINE ITUNES AUDIO + LRCLIB + AUTO FA)
  // =========================================================================
  const songSearchInput = document.getElementById("songSearchInput");
  const songResultsList = document.getElementById("songResultsList");
  const songStudioCard = document.getElementById("songStudioCard");
  const songCoverImg = document.getElementById("songCoverImg");
  const songTitleDisplay = document.getElementById("songTitleDisplay");
  const songArtistDisplay = document.getElementById("songArtistDisplay");
  const songAudioWrap = document.getElementById("songAudioWrap");
  const songAudio = document.getElementById("songAudio");
  const songAudioHint = document.getElementById("songAudioHint");
  const songYoutubeLink = document.getElementById("songYoutubeLink");
  const songLyricsStatus = document.getElementById("songLyricsStatus");
  const songLyricsContainer = document.getElementById("songLyricsContainer");
  const songAiAnalysisBox = document.getElementById("songAiAnalysisBox");
  const translateSongLinesBtn = document.getElementById("translateSongLinesBtn");
  const toggleSongFaBtn = document.getElementById("toggleSongFaBtn");

  let songFaVisible = true;
  let songTranslating = false;

  function getSongKey(song = currentSong) {
    if (!song) return "";
    return `${(song.title || "").toLowerCase()}__${(song.artist || "").toLowerCase()}`;
  }

  function getSongLinesArray(song = currentSong) {
    if (!song) return [];
    if (song.syncedLines?.length) return song.syncedLines.map(l => ({ time: l.time, text: l.text }));
    return String(song.plainLyrics || "").split(/\r?\n/).filter(l => l.trim()).map(t => ({ time: null, text: t.trim() }));
  }

  function parseLrc(lrcText) {
    const lines = [];
    for (const raw of String(lrcText || "").split(/\r?\n/)) {
      const m = raw.match(/^\[(\d{1,2}:\d{2}(?:\.\d{1,3})?)\]\s*(.*)$/);
      if (m && m[2].trim()) lines.push({ time: timeStrToSec(m[1]), text: m[2].trim() });
    }
    return lines;
  }

  function normSongStr(s) {
    return String(s || "").toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  async function searchItunesSongs(q) {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=10`);
    if (!res.ok) throw new Error("iTunes HTTP " + res.status);
    const data = await res.json();
    return (data.results || []).map(r => ({
      title: r.trackName || "",
      artist: r.artistName || "",
      album: r.collectionName || "",
      cover: (r.artworkUrl100 || "").replace("100x100", "200x200"),
      previewUrl: r.previewUrl || "",
      durationSec: r.trackTimeMillis ? Math.round(r.trackTimeMillis / 1000) : 0,
      plainLyrics: "",
      syncedLines: []
    })).filter(x => x.title);
  }

  async function searchLrclibSongs(q) {
    const res = await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(q)}`);
    if (!res.ok) throw new Error("LRCLIB HTTP " + res.status);
    const data = await res.json();
    return (Array.isArray(data) ? data : [])
      .filter(t => t.syncedLyrics || t.plainLyrics)
      .slice(0, 10)
      .map(t => ({
        title: t.trackName || t.name || "",
        artist: t.artistName || "",
        album: t.albumName || "",
        cover: "",
        previewUrl: "",
        durationSec: Math.round(t.duration || 0),
        plainLyrics: t.plainLyrics || "",
        syncedLines: t.syncedLyrics ? parseLrc(t.syncedLyrics) : []
      }));
  }

  async function fetchLyricsForTrack(title, artist) {
    const cleanTitle = title.replace(/\s*\([^)]*(?:remaster|version|edit|feat|ft|live|remix)[^)]*\)/gi, "").trim();
    const cleanArtist = artist.split(/[,&]|feat\.|ft\./i)[0].trim();

    // 1. Exact LRCLIB search by artist + track
    try {
      const list = await searchLrclibSongs(`${cleanArtist} ${cleanTitle}`);
      if (list.length) {
        const nt = normSongStr(cleanTitle);
        const na = normSongStr(cleanArtist);
        const best = list.find(x => normSongStr(x.title).includes(nt) && normSongStr(x.artist).includes(na))
          || list.find(x => normSongStr(x.title).includes(nt))
          || list[0];
        if (best && (best.syncedLines.length || best.plainLyrics)) {
          return { plainLyrics: best.plainLyrics, syncedLines: best.syncedLines };
        }
      }
    } catch (_) {}

    // 2. Fallback: free lyrics.ovh API (CORS *)
    try {
      const r = await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(cleanArtist)}/${encodeURIComponent(cleanTitle)}`);
      if (r.ok) {
        const d = await r.json();
        if (d.lyrics && d.lyrics.trim().length > 30) {
          return { plainLyrics: d.lyrics.trim(), syncedLines: [] };
        }
      }
    } catch (_) {}

    return { plainLyrics: "", syncedLines: [] };
  }

  async function searchSongsCombined() {
    const q = songSearchInput.value.trim();
    if (!q) { showToast("اسم آهنگ یا خواننده را وارد کن"); return; }

    songResultsList.innerHTML = `<div class="muted-sm" style="text-align:center; padding:12px;"><div class="spinner"></div>در حال جست‌وجوی آهنگ و لیریک...</div>`;

    const [itRes, lrcRes] = await Promise.allSettled([searchItunesSongs(q), searchLrclibSongs(q)]);
    const itunesList = itRes.status === "fulfilled" ? itRes.value : [];
    const lrcList = lrcRes.status === "fulfilled" ? lrcRes.value : [];

    // Merge results: iTunes gives audio preview + cover art; LRCLIB attaches synced/plain lyrics
    const merged = [];
    const seenKeys = new Set();

    for (const it of itunesList) {
      const nt = normSongStr(it.title);
      const na = normSongStr(it.artist);
      const key = `${nt}__${na}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      const matchLrc = lrcList.find(l => normSongStr(l.title) === nt && normSongStr(l.artist).includes(na.split(" ")[0]))
        || lrcList.find(l => normSongStr(l.title).includes(nt) && normSongStr(l.artist).includes(na.split(" ")[0]));
      if (matchLrc) {
        it.plainLyrics = matchLrc.plainLyrics;
        it.syncedLines = matchLrc.syncedLines;
      }
      merged.push(it);
    }

    // Add any remaining LRCLIB tracks not in iTunes results
    for (const l of lrcList) {
      const key = `${normSongStr(l.title)}__${normSongStr(l.artist)}`;
      if (seenKeys.has(key)) continue;
      seenKeys.add(key);
      merged.push(l);
    }

    if (!merged.length) {
      songResultsList.innerHTML = `<div class="muted-sm" style="text-align:center;">آهنگی پیدا نشد — املای اسم آهنگ را چک کن یا از «📋 پیست دستی متن» استفاده کن.</div>`;
      return;
    }

    songResultsList.innerHTML = "";
    merged.slice(0, 10).forEach(tr => {
      const card = document.createElement("div");
      card.className = "news-item-card";
      const durTxt = tr.durationSec ? ` • ${formatTime(tr.durationSec)}` : "";
      card.innerHTML = `
        <div class="song-result-row">
          ${tr.cover
            ? `<img class="song-thumb" src="${escapeHtml(tr.cover)}" loading="lazy" alt="" />`
            : `<div class="song-thumb" style="display:flex;align-items:center;justify-content:center;font-size:20px;">🎵</div>`}
          <div class="song-result-info">
            <div class="song-result-title">${escapeHtml(tr.title)}</div>
            <div class="song-result-artist">${escapeHtml(tr.artist)}${durTxt}</div>
          </div>
          <span class="song-play-chip">${tr.previewUrl ? "▶ پخش + متن" : "📄 متن"}</span>
        </div>`;
      card.onclick = () => {
        songResultsList.innerHTML = "";
        openSongInStudio(tr, true);
      };
      songResultsList.appendChild(card);
    });
  }

  async function openSongInStudio(song, autoTranslate = true) {
    currentSong = Object.assign({ title: "Song", artist: "", cover: "", previewUrl: "", plainLyrics: "", syncedLines: [] }, song);
    currentSongLineIdx = -1;
    songFaVisible = true;
    state.songs.lastSong = currentSong;
    saveState();

    songStudioCard.style.display = "flex";
    songTitleDisplay.textContent = currentSong.title;
    songArtistDisplay.textContent = currentSong.artist || "";
    songAiAnalysisBox.innerHTML = "";

    if (currentSong.cover) {
      songCoverImg.src = currentSong.cover;
      songCoverImg.style.display = "block";
    } else {
      songCoverImg.style.display = "none";
    }

    // Online Audio Bar + Full Song YouTube Link
    const ytQuery = encodeURIComponent(`${currentSong.artist} ${currentSong.title} official audio lyrics`);
    songYoutubeLink.href = `https://www.youtube.com/results?search_query=${ytQuery}`;
    songAudioWrap.style.display = "flex";

    if (currentSong.previewUrl) {
      songAudio.style.display = "block";
      songAudio.src = currentSong.previewUrl;
      songAudioHint.textContent = "🎧 پخش آنلاین نمونه صوتی (برای نسخه کامل دکمه یوتیوب را بزن)";
    } else {
      // Try fetching previewUrl in background from iTunes!
      songAudio.style.display = "none";
      songAudio.removeAttribute("src");
      songAudioHint.textContent = "⏳ در حال پیدا کردن فایل پخش آنلاین...";
      searchItunesSongs(`${currentSong.artist} ${currentSong.title}`).then(list => {
        const hit = list.find(x => x.previewUrl);
        if (hit && currentSong && getSongKey(currentSong) === getSongKey(song)) {
          currentSong.previewUrl = hit.previewUrl;
          if (!currentSong.cover && hit.cover) {
            currentSong.cover = hit.cover;
            songCoverImg.src = hit.cover;
            songCoverImg.style.display = "block";
          }
          songAudio.style.display = "block";
          songAudio.src = hit.previewUrl;
          songAudioHint.textContent = "🎧 پخش آنلاین نمونه صوتی آماده است";
          state.songs.lastSong = currentSong;
          saveState();
        } else {
          songAudioHint.textContent = "برای شنیدن آهنگ روی «▶ پخش کامل در یوتیوب» بزن";
        }
      }).catch(() => {
        songAudioHint.textContent = "برای شنیدن آهنگ روی «▶ پخش کامل در یوتیوب» بزن";
      });
    }

    // Ensure English lyrics are loaded
    let lines = getSongLinesArray(currentSong);
    if (!lines.length) {
      songLyricsContainer.innerHTML = `<div style="text-align:center; padding:18px;"><div class="spinner"></div><div class="muted-sm">در حال دریافت متن انگلیسی آهنگ...</div></div>`;
      const fetched = await fetchLyricsForTrack(currentSong.title, currentSong.artist);
      currentSong.plainLyrics = fetched.plainLyrics;
      currentSong.syncedLines = fetched.syncedLines;
      state.songs.lastSong = currentSong;
      saveState();
      lines = getSongLinesArray(currentSong);
    }

    renderSongLyrics();

    const tag = `Lingua::Songs::${currentSong.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;
    const cachedAnalysis = state.songs.analyses[getSongKey(currentSong)];
    if (cachedAnalysis) renderSongAnalysis(cachedAnalysis, tag);

    // Automatically translate every single line into Persian if not cached yet!
    const sKey = getSongKey(currentSong);
    const hasCachedFa = Array.isArray(state.songs.lineTranslations?.[sKey]) && state.songs.lineTranslations[sKey].some(Boolean);
    if (autoTranslate && lines.length && !hasCachedFa) {
      translateAllSongLines(false);
    }
  }

  function renderSongLyrics() {
    if (!currentSong) return;
    const lines = getSongLinesArray(currentSong);
    const sKey = getSongKey(currentSong);
    const faLines = state.songs.lineTranslations?.[sKey] || [];
    const hasFa = Array.isArray(faLines) && faLines.some(Boolean);
    const tag = `Lingua::Songs::${currentSong.title.replace(/[^A-Za-z0-9]+/g, "_").slice(0, 22)}`;

    toggleSongFaBtn.style.display = hasFa ? "inline-flex" : "none";
    toggleSongFaBtn.textContent = songFaVisible ? "👁 مخفی ترجمه" : "👁 نمایش ترجمه";
    songLyricsContainer.classList.toggle("lyrics-hide-fa", !songFaVisible);
    songLyricsContainer.innerHTML = "";

    if (!lines.length) {
      songLyricsContainer.innerHTML = `<div class="muted-sm" style="text-align:center; padding:16px;">متن انگلیسی این آهنگ در سرور رایگان پیدا نشد — می‌توانی با دکمه «📋 پیست دستی متن» متنش را پیست کنی تا ترجمه خط‌به‌خط شود.</div>`;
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
      frag.appendChild(div);
    });
    songLyricsContainer.appendChild(frag);
  }

  async function translateAllSongLines(force = true) {
    if (!currentSong || songTranslating) return;
    const lines = getSongLinesArray(currentSong);
    if (!lines.length) { showToast("متن آهنگی برای ترجمه وجود ندارد"); return; }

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

      // Free Google Translate fallback if Gemini wasn't configured or failed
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

  document.getElementById("songSearchBtn").onclick = searchSongsCombined;
  songSearchInput.addEventListener("keydown", e => { if (e.key === "Enter") searchSongsCombined(); });

  document.getElementById("songManualPasteBtn").onclick = () => {
    openManualModal("📋 وارد کردن دستی متن آهنگ", [
      { id: "mSongTitle", label: "نام آهنگ:", placeholder: "مثلاً: Another Love" },
      { id: "mSongArtist", label: "خواننده (اختیاری):", placeholder: "مثلاً: Tom Odell" },
      { id: "mSongLyrics", label: "متن انگلیسی آهنگ:", type: "textarea", placeholder: "متن آهنگ را اینجا پیست کن..." }
    ], vals => {
      if (!vals.mSongLyrics.trim()) { showToast("متن خالی است"); return false; }
      openSongInStudio({
        title: vals.mSongTitle.trim() || "My Song",
        artist: vals.mSongArtist.trim() || "",
        plainLyrics: vals.mSongLyrics.trim(),
        syncedLines: []
      }, true);
      return true;
    });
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
    if (!rawLyrics.trim()) return;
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
      if (ankiFilterSrc !== "all" && c.source !== ankiFilterSrc) return false;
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
    a.download = `lingua_studio_v4_backup_${todayISO()}.json`;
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
    if (state.songs.lastSong) openSongInStudio(state.songs.lastSong, false);
    renderAnkiList();
  }

  bootUI();
})();
