/* ==========================================================================
   Lingua Studio v6 PWA — Mobile & GitHub Pages Interactive Language Studio
   1. Tactics for Listening: Page-by-Page Interactive Classroom (Photos + MP3)
      + Weekly 4-Unit Mastery Exam + Pencil Worksheet Checker
   2. Basic Grammar in Use (113 Units): Interactive Teaching (A/B/C) + Exercises
   3. Spaced Practice Studio (SM-2): Separate Tactics (Dictation + Word-in-Sentence)
      & Grammar (Fix + Build) Decks
   4. News in Levels, Songs (MP3 + Synced LRC), Movies & AnkiDroid Export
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


  // ====== Official Basic Grammar in Use (113 Units — A1 to A2) ======
  const BASIC_GRAMMAR_SYLLABUS = [
    "am/is/are", "am/is/are (questions)", "I am doing (present continuous)", "are you doing? (present continuous questions)",
    "I do/work/like (simple present)", "I don't... (simple present negative)", "Do you...? (simple present questions)",
    "I am doing and I do (present continuous vs simple present)", "I have... and I've got...",
    "was/were", "worked/got/went (simple past)", "I didn't... Did you...? (simple past negative & questions)",
    "I was doing (past continuous)", "I was doing and I did (past continuous vs simple past)",
    "I used to...", "Have you ever...? (present perfect 1)", "How long have you...? (present perfect 2)",
    "for / since / ago", "I have done and I did (present perfect vs simple past 1)", "just / already / yet (present perfect vs simple past 2)",
    "is done / was done (passive 1)", "is being done / has been done (passive 2)", "be/have/do in present and past tenses",
    "Regular and irregular verbs", "What are you doing tomorrow?", "I'm going to...", "will (1)", "will (2)",
    "might", "can and could", "must", "should", "I have to...", "Would you like...? I'd like...",
    "Do this! Don't do that! Let's do this!", "there is / there are", "there was/were, there has/have been, there will be",
    "It...", "I am, I don't, etc.", "You have? Have you? You are? Are you?", "too/either, so am I / neither do I",
    "isn't, haven't, don't, etc. (negatives)", "is it...? have you...? do they...? (questions 1)",
    "Who saw you? Who did you see? (questions 2)", "Who is she talking to? What is it like? (questions 3)",
    "What...? Which...? How...? (questions 4)", "How long does it take...?", "Do you know where...? I don't know what...",
    "She said that... He told me that...", "work/working, go/going, do/doing", "to... (I want to do) and -ing (I enjoy doing)",
    "I want you to... I told you to...", "I went to the store to...", "go to... go on... go for... go -ing",
    "get", "do and make", "have", "I/me, he/him, they/them, etc.", "my/his/their, etc.", "Whose is this? It's mine/yours/hers",
    "I/me/my/mine", "myself/yourself/themselves, etc.", "-'s (Kate's camera / my brother's car)", "a/an...",
    "train(s), bus(es) (singular and plural)", "a bottle / some water (countable/uncountable 1)",
    "a cake / some cake / some cakes (countable/uncountable 2)", "a/an and the", "the...",
    "go to work / go home / go to the movies", "I like music / I hate exams", "the... (names of places)",
    "this/that/these/those", "one/ones", "some and any", "not + any / no / none", "not + anybody / anyone / anything / nobody / no one / nothing",
    "somebody / anything / nowhere, etc.", "every and all", "all / most / some / any / no / none", "both / either / neither",
    "a lot / much / many", "(a) little / (a) few", "old/nice/interesting (adjectives)", "quickly/badly/suddenly (adverbs)",
    "old/older, expensive/more expensive", "older than... more expensive than...", "not as... as", "the oldest / the most expensive",
    "enough", "too", "He speaks English very well (word order 1)", "always/usually/often (word order 2)",
    "still / yet / already", "Give me that book! Give it to me!", "and / but / or / so / because", "When...",
    "If we go... If you see...", "If I had... If we went...", "a person who... a thing that/which... (relative clauses 1)",
    "the people we met / the hotel you stayed at (relative clauses 2)", "at 8:00 / on Monday / in April",
    "from... to / until / since / for", "before / after / during / while", "in / at / on (places 1)",
    "in / at / on (places 2)", "to / in / at (places 3)", "on / under / behind (prepositions)", "up / over / through (prepositions)",
    "on / at / by / with / about", "afraid of... / good at... (adjective + preposition)", "go in / fall off / run away (phrasal verbs 1)",
    "put on your shoes / put your shoes on (phrasal verbs 2)"
  ];


  // ====== Persistent State (localStorage, seamless migration from v5..v1) ======
  const STORAGE_KEY = "lingua_studio_pwa_state_v7";
  const LEGACY_KEYS = [
    "lingua_studio_pwa_state_v6",
    "lingua_studio_pwa_state_v5",
    "lingua_studio_pwa_state_v4",
    "lingua_studio_pwa_state_v3",
    "lingua_studio_pwa_state_v2",
    "lingua_studio_pwa_state_v1"
  ];

  const DEFAULT_STATE = {
    settings: {
      level: "A2",
      weeklyGoal: 4,
      ankiIncludeTags: true,
      geminiKeys: ""
    },
    stats: {
      streak: 0,
      lastStudyDate: "",
      todayPracticeDate: "",
      todayPracticeCount: 0,
      tacticsWeekKey: "",
      tacticsWeekUnits: []
    },
    tactics: {
      volume: "basic",
      activeUnit: 1,
      completed: {},
      completedOrder: [],
      examScores: {},
      exams: {},
      vocabDb: JSON.parse(JSON.stringify(DEFAULT_VOCAB_DB)),
      classes: {},
      trackTranscripts: {},
      unitBackVocab: {},
      worksheetResults: {},
      chats: {},
      tracksMeta: {},
      photosMeta: {}
    },
    grammar: {
      activeUnit: 1,
      completed: {},
      classes: {},
      chats: {},
      photosMeta: {}
    },
    practice: [],
    news: {
      category: "all",
      userArticles: [],
      translations: {},
      quizzes: {}
    },
    songs: { library: [], activeSongId: "", analyses: {}, lineTranslations: {} },
    anki: []
  };

  let state = loadState();

  // Runtime variables
  let deferredInstallPrompt = null;
  let activeTrackId = "";
  let activeTrackBlob = null;
  let tacticsPhotoDataCache = new Map();
  let grammarPhotoDataCache = new Map();
  let worksheetTempDataUrl = "";
  let backVocabTempDataUrls = [];
  let tacticsTranscriptLoading = false;
  let zoomRotationDeg = 0;
  let loopPointA = null;
  let loopPointB = null;
  let tacticsBuildingClass = false;
  let tacticsGradingStep = false;
  let grammarBuildingClass = false;
  let grammarGradingStep = false;

  // Exam modal runtime
  let currentExamKey = "";
  let currentExamMode = "unit";
  let currentExamData = null;
  let currentExamSelections = {};
  let currentExamSubmitted = false;

  // Spaced Practice Studio runtime
  let activePracticeDeck = "tactics";
  let activePracticeSubFilter = "all";
  let practiceFreeReview = false;
  let practicePinnedId = "";
  let practiceRevealedId = "";
  let practiceEvalResult = null;
  let practiceCheckingAI = false;

  // News / Songs / Movies / Anki runtime
  let allNewsArticles = [];
  let activeNewsArticle = null;
  let activeNewsLevel = "2";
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

  function currentWeekKey() {
    const d = new Date();
    const jan1 = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil((((d - jan1) / 86400000) + jan1.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${week}`;
  }

  function diffDaysISO(startISO, endISO) {
    return Math.round((new Date(endISO + "T12:00:00") - new Date(startISO + "T12:00:00")) / 86400000);
  }

  function addCalendarDays(isoStr, days) {
    const d = new Date(isoStr + "T12:00:00");
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function formatPersianShortDate(isoStr) {
    try {
      const dt = new Date(isoStr + "T12:00:00");
      return new Intl.DateTimeFormat("fa-IR", { month: "short", day: "numeric" }).format(dt);
    } catch (_) {
      return isoStr;
    }
  }

  function naturalSort(a, b) {
    return String(a || "").localeCompare(String(b || ""), undefined, { numeric: true, sensitivity: "base" });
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
    const parts = String(ts || "").trim().replace(",", ".").split(":").map(Number);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return 0;
  }

  function renderMd(text) {
    let s = escapeHtml(text || "");
    s = s.replace(/```(?:\w+)?\n?([\s\S]*?)```/g, (_, c) => `<pre style="direction:ltr;text-align:left;background:#080c14;padding:8px;border-radius:8px;overflow:auto;"><code>${c.trim()}</code></pre>`);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return s.replace(/\n/g, "<br>");
  }

  function renderSmartChatText(text, source, tag) {
    const lines = String(text || "").split(/\r?\n/);
    return lines.map(rawLine => {
      const line = rawLine.trim();
      if (!line) return "<br>";
      const enLetters = (line.match(/[A-Za-z]/g) || []).length;
      const faLetters = (line.match(/[\u0600-\u06FF]/g) || []).length;
      if (enLetters >= 6 && enLetters > faLetters * 1.5) {
        const clean = line.replace(/^[*•\-]+\s*/, "");
        return `<div class="chat-en-line">${buildTappableHtml(clean, source, tag)}</div>`;
      }
      return `<div>${renderMd(line)}</div>`;
    }).join("");
  }

  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  function mergeDefaultVocabDb(existing) {
    const out = JSON.parse(JSON.stringify(DEFAULT_VOCAB_DB));
    if (existing && typeof existing === "object") {
      for (const vol of ["basic", "developing", "expanding"]) {
        if (existing[vol] && typeof existing[vol] === "object") {
          for (const [u, arr] of Object.entries(existing[vol])) {
            if (Array.isArray(arr) && arr.length) out[vol][u] = arr;
          }
        }
      }
    }
    return out;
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
        grammar: Object.assign({}, DEFAULT_STATE.grammar, p.grammar || {}),
        practice: Array.isArray(p.practice) ? p.practice : [],
        news: Object.assign({}, DEFAULT_STATE.news, p.news || {}),
        songs: Object.assign({}, DEFAULT_STATE.songs, p.songs || {}),
        anki: Array.isArray(p.anki) ? p.anki : []
      };
      merged.tactics.vocabDb = mergeDefaultVocabDb(merged.tactics.vocabDb);
      if (!merged.tactics.classes) merged.tactics.classes = {};
      if (!merged.tactics.trackTranscripts) merged.tactics.trackTranscripts = {};
      if (!merged.tactics.unitBackVocab) merged.tactics.unitBackVocab = {};
      if (!merged.tactics.worksheetResults) merged.tactics.worksheetResults = {};
      if (!Array.isArray(merged.tactics.completedOrder)) merged.tactics.completedOrder = [];
      if (!merged.tactics.photosMeta) merged.tactics.photosMeta = {};
      if (!merged.tactics.tracksMeta) merged.tactics.tracksMeta = {};
      if (!merged.tactics.chats) merged.tactics.chats = {};
      if (!merged.tactics.exams) merged.tactics.exams = {};
      if (!merged.tactics.examScores) merged.tactics.examScores = {};
      if (!merged.grammar.completed) merged.grammar.completed = {};
      if (!merged.grammar.classes) merged.grammar.classes = {};
      if (!merged.grammar.chats) merged.grammar.chats = {};
      if (!merged.grammar.photosMeta) merged.grammar.photosMeta = {};
      if (!Array.isArray(merged.stats.tacticsWeekUnits)) merged.stats.tacticsWeekUnits = [];
      if (!merged.news.translations) merged.news.translations = {};
      if (!merged.news.quizzes) merged.news.quizzes = {};
      if (!merged.songs.lineTranslations) merged.songs.lineTranslations = {};
      if (!Array.isArray(merged.songs.library)) merged.songs.library = [];
      if (!Array.isArray(merged.news.userArticles)) merged.news.userArticles = [];
      return merged;
    } catch (_) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast("حافظه مرورگر پر شده — از تنظیمات بکاپ بگیر یا عکس‌های یونیت‌های خیلی قدیمی را پاک کن");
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

  function getDuePracticeItems(deck = "all", subFilter = "all", includeFuture = false) {
    const today = todayISO();
    return (state.practice || []).filter(item => {
      if (item.archived) return false;
      if (deck !== "all" && item.deck !== deck) return false;
      if (subFilter !== "all" && item.kind !== subFilter) return false;
      if (!includeFuture && (item.dueDate || today) > today) return false;
      return true;
    }).sort((a, b) => {
      const da = a.dueDate || "2000-01-01";
      const db = b.dueDate || "2000-01-01";
      if (da !== db) return da < db ? -1 : 1;
      return (a.reps || 0) - (b.reps || 0);
    });
  }

  function updateTopBadges() {
    const today = todayISO();
    document.getElementById("streakPill").textContent = `🔥 ${state.stats.streak || 0} روز`;
    const dueTac = getDuePracticeItems("tactics", "all", false).length;
    const dueGra = getDuePracticeItems("grammar", "all", false).length;
    const totalDue = dueTac + dueGra;
    const navDue = document.getElementById("navDueCount");
    if (navDue) navDue.textContent = totalDue;
    const dt = document.getElementById("dueTacticsCount");
    if (dt) dt.textContent = dueTac;
    const dg = document.getElementById("dueGrammarCount");
    if (dg) dg.textContent = dueGra;
    const ab = document.getElementById("ankiTotalBadge");
    if (ab) ab.textContent = `${state.anki.length} کارت`;
    const todayDone = state.stats.todayPracticeDate === today ? (state.stats.todayPracticeCount || 0) : 0;
    const doneB = document.getElementById("practiceTodayDoneBadge");
    if (doneB) doneB.textContent = `✅ امروز: ${todayDone} حل‌شده`;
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

  function addPracticeItem(item) {
    const today = todayISO();
    const keyStr = `${item.deck}|${item.kind}|${(item.sentenceEn || item.faultyEn || item.promptFa || "").trim().toLowerCase()}`;
    const exists = (state.practice || []).some(p =>
      `${p.deck}|${p.kind}|${(p.sentenceEn || p.faultyEn || p.promptFa || "").trim().toLowerCase()}` === keyStr
    );
    if (exists) return false;
    state.practice.push({
      id: "pr_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
      deck: item.deck === "grammar" ? "grammar" : "tactics",
      kind: item.kind || "vocab_sentence",
      unitKey: item.unitKey || "",
      unitLabel: item.unitLabel || "",
      promptFa: String(item.promptFa || "").trim(),
      sentenceEn: String(item.sentenceEn || "").trim(),
      targetWord: String(item.targetWord || "").trim(),
      faultyEn: String(item.faultyEn || "").trim(),
      referenceEn: String(item.referenceEn || "").trim(),
      referenceFa: String(item.referenceFa || "").trim(),
      tipFa: String(item.tipFa || "").trim(),
      dueDate: today,
      intervalDays: 0,
      reps: 0,
      ease: 2.3,
      archived: false,
      createdAt: today
    });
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

  function compressImageFile(file, maxDim = 1200) {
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
        resolve(c.toDataURL("image/jpeg", 0.74));
      };
      img.onerror = e => { URL.revokeObjectURL(url); reject(e); };
      img.src = url;
    });
  }

  // Fullscreen Image Lightbox
  const imageZoomModal = document.getElementById("imageZoomModal");
  const zoomLightboxImg = document.getElementById("zoomLightboxImg");
  function applyZoomRotation() {
    zoomLightboxImg.style.transform = zoomRotationDeg ? `rotate(${zoomRotationDeg}deg)` : "";
    zoomLightboxImg.style.margin = (zoomRotationDeg % 180 !== 0) ? "60px auto" : "0";
  }
  function openImageZoom(src) {
    if (!src) return;
    zoomRotationDeg = 0;
    applyZoomRotation();
    zoomLightboxImg.src = src;
    imageZoomModal.classList.add("open");
  }
  document.getElementById("rotateZoomImgBtn").onclick = e => {
    e.stopPropagation();
    zoomRotationDeg = (zoomRotationDeg + 90) % 360;
    applyZoomRotation();
  };
  document.getElementById("closeImageZoomBtn").onclick = () => imageZoomModal.classList.remove("open");
  imageZoomModal.onclick = e => { if (e.target === imageZoomModal) imageZoomModal.classList.remove("open"); };

  // ====== Free Instant Dictionary & Sentence Translation ======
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
    const sentences = String(fullText || "").split(/(?<=[.!?])\s+/);
    const low = word.toLowerCase();
    for (const s of sentences) {
      if (s.toLowerCase().includes(low)) return s.trim().slice(0, 260);
    }
    return String(fullText || "").trim().slice(0, 220);
  }

  function buildTappableHtml(text, source, tag, difficultSet = null) {
    const parts = String(text || "").split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g);
    return parts.map(part => {
      if (/^[A-Za-z]+(?:['’-][A-Za-z]+)*$/.test(part)) {
        const low = part.toLowerCase();
        const saved = isSavedInAnki(part) ? " saved" : "";
        const diff = difficultSet && difficultSet.has(low) ? " difficult" : "";
        return `<span class="word-tok${saved}${diff}" data-w="${escapeHtml(part)}" data-src="${escapeHtml(source)}" data-tag="${escapeHtml(tag)}">${escapeHtml(part)}</span>`;
      }
      return escapeHtml(part);
    }).join("");
  }

  const wordSheetBackdrop = document.getElementById("wordSheetBackdrop");
  const sheetWord = document.getElementById("sheetWord");
  const sheetMeaning = document.getElementById("sheetMeaning");
  const sheetAlts = document.getElementById("sheetAlts");
  const sheetContext = document.getElementById("sheetContext");
  const sheetContextFa = document.getElementById("sheetContextFa");
  const sheetEditWord = document.getElementById("sheetEditWord");
  const sheetEditMeaning = document.getElementById("sheetEditMeaning");
  const sheetEditExampleFa = document.getElementById("sheetEditExampleFa");

  async function openWordSheet(word, contextSentence, source, tag) {
    sheetCurrentWord = word;
    sheetCurrentContext = contextSentence || "";
    sheetCurrentSource = source || "news";
    sheetCurrentTag = tag || "Lingua::General";

    sheetWord.textContent = word;
    sheetMeaning.textContent = "در حال ترجمه...";
    sheetAlts.textContent = "";
    sheetContext.textContent = sheetCurrentContext;
    sheetContext.style.display = sheetCurrentContext ? "block" : "none";
    sheetContextFa.style.display = sheetCurrentContext ? "block" : "none";
    sheetContextFa.textContent = sheetCurrentContext ? "در حال ترجمه جمله مثال..." : "";
    sheetEditWord.value = word;
    sheetEditMeaning.value = "";
    sheetEditExampleFa.value = "";
    wordSheetBackdrop.classList.add("open");

    try {
      const [wRes, sFa] = await Promise.all([
        lookupWord(word),
        sheetCurrentContext ? lookupSentence(sheetCurrentContext).catch(() => "") : Promise.resolve("")
      ]);
      if (sheetCurrentWord !== word) return;
      sheetMeaning.textContent = wRes.main || "معنایی پیدا نشد";
      sheetAlts.textContent = wRes.alts.length ? wRes.alts.slice(0, 2).join("  |  ") : "";
      sheetEditMeaning.value = wRes.main || "";
      if (sFa) {
        sheetContextFa.textContent = `ترجمه جمله: ${sFa}`;
        sheetEditExampleFa.value = sFa;
      } else {
        sheetContextFa.style.display = "none";
      }
    } catch (_) {
      sheetMeaning.textContent = "خطا در ترجمه — اتصال اینترنت را چک کن";
    }
  }

  function closeWordSheet() { wordSheetBackdrop.classList.remove("open"); }
  document.getElementById("closeWordSheetBtn").onclick = closeWordSheet;
  wordSheetBackdrop.onclick = e => { if (e.target === wordSheetBackdrop) closeWordSheet(); };
  document.getElementById("sheetSpeakBtn").onclick = () => speakEnglish((sheetEditWord.value || sheetCurrentWord).trim(), 0.88);

  document.getElementById("sheetSaveAnkiBtn").onclick = () => {
    const targetPhrase = (sheetEditWord.value || sheetCurrentWord || "").trim();
    const meaning = (sheetEditMeaning.value || sheetMeaning.textContent || "").trim();
    if (!targetPhrase || !meaning || meaning.startsWith("در حال") || meaning.startsWith("خطا")) {
      showToast("اول معنی فارسی را وارد کن");
      return;
    }
    addCardToAnki({
      front: targetPhrase,
      back: meaning,
      example: sheetCurrentContext,
      exampleFa: sheetEditExampleFa.value.trim(),
      source: sheetCurrentSource,
      tag: sheetCurrentTag
    });
    showToast(`✅ «${sheetCurrentWord}» در Anki ذخیره شد!`);
    closeWordSheet();
  };

  document.getElementById("sheetSavePracticeBtn").onclick = () => {
    const targetPhrase = (sheetEditWord.value || sheetCurrentWord || "").trim();
    const meaning = (sheetEditMeaning.value || sheetMeaning.textContent || "").trim();
    const sentFa = sheetEditExampleFa.value.trim() || meaning;
    const sentEn = sheetCurrentContext || `Use "${targetPhrase}" in a sentence.`;
    if (!targetPhrase || !meaning || meaning.startsWith("در حال")) {
      showToast("صبر کن ترجمه لود شود");
      return;
    }
    const uKey = sheetCurrentSource === "tactics" ? getUnitKey() : sheetCurrentSource;
    const added = addPracticeItem({
      deck: "tactics",
      kind: "vocab_sentence",
      unitKey: uKey,
      unitLabel: sheetCurrentTag,
      promptFa: `این جمله را (با تمرکز روی «${targetPhrase}») به فارسی روان ترجمه کن:`,
      sentenceEn: sentEn,
      targetWord: targetPhrase,
      referenceFa: sentFa,
      tipFa: `معنی «${targetPhrase}»: ${meaning}`
    });
    saveState();
    updateTopBadges();
    renderTacticsHeader();
    showToast(added ? `🎯 «${targetPhrase}» به تمرین‌های زمان‌دار Tactics اضافه شد!` : "این تمرین قبلاً اضافه شده است");
    closeWordSheet();
  };

  document.addEventListener("click", e => {
    const tok = e.target.closest(".word-tok");
    if (!tok) return;
    e.stopPropagation();
    const w = tok.dataset.w;
    const src = tok.dataset.src || "news";
    const tag = tok.dataset.tag || "Lingua::General";
    const container = tok.closest(".tr-line-en, .step-item-line, .grammar-ex-en, .chat-en-line, .lyric-en, .en-p, .script-text, .movie-live-sub, .en-reader-body, .ai-output-box, .chat-msg");
    const fullTxt = container ? container.textContent : "";
    const ctx = extractSentenceAroundWord(fullTxt, w);
    openWordSheet(w, ctx, src, tag);
  });

  // ====== Multi-Key + Multimodal Free Gemini Engine (v7.2: Fast Failover + Universal thinkingBudget + Smart Timeouts) ======
  const GEMINI_DEFAULT_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-flash-latest",
    "gemini-flash-lite-latest"
  ];
  const discoveredModelsCache = new Map();
  let lastWorkingGeminiRoute = null; // { key, epName, model }

  function getGeminiKeyList() {
    return String(state.settings.geminiKeys || "")
      .split(/[\r\n,;]+/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function sleepMs(ms) {
    return new Promise(r => setTimeout(r, ms));
  }

  async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 20000) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      return await fetch(url, Object.assign({}, options, { signal: ctrl.signal }));
    } finally {
      clearTimeout(tid);
    }
  }

  function parseGoogleErrorMessage(status, rawText) {
    let msg = "", gStatus = "";
    try {
      const obj = JSON.parse(rawText);
      msg = obj?.error?.message || "";
      gStatus = obj?.error?.status || "";
    } catch (_) { msg = (rawText || "").slice(0, 220); }
    const low = (msg + " " + gStatus).toLowerCase();
    if (low.includes("location is not supported")) return { code: "GEO_BLOCKED", fa: "تحریم IP — VPN را روشن کن" };
    if (low.includes("api_key_invalid") || low.includes("api key not valid")) return { code: "INVALID_KEY", fa: "کلید معتبر نیست" };
    if (status === 429 || low.includes("quota") || low.includes("resource_exhausted")) return { code: "QUOTA", fa: "سهمیه رایگان مدل موقتاً پر شده (429)" };
    if (status === 503 || low.includes("overloaded") || low.includes("unavailable")) return { code: "OVERLOADED", fa: "سرور شلوغ است (503)" };
    if (status === 404 || low.includes("not found")) return { code: "NOT_FOUND", fa: "مدل در دسترس نیست (404)" };
    if (status === 401 || status === 403) return { code: "FORBIDDEN", fa: `عدم دسترسی کلید (${status})` };
    return { code: "HTTP_" + status, fa: `خطای ${status}: ${msg || "نامشخص"}` };
  }

  async function discoverModelsForAiStudio(key) {
    if (discoveredModelsCache.has(key)) return discoveredModelsCache.get(key);
    try {
      const res = await fetchJsonWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`,
        {},
        7000
      );
      if (!res.ok) return GEMINI_DEFAULT_MODELS;
      const data = await res.json();
      const rawModels = (data.models || [])
        .filter(m => (m.supportedGenerationMethods || []).includes("generateContent"))
        .map(m => String(m.name || "").replace(/^models\//, ""))
        .filter(n => /^gemini-/i.test(n) && !/embedding|imagen|veo|tts|audio|image|robotics|computer-use|aqa|bison|learnlm|pro|thinking/i.test(n));
      if (!rawModels.length) return GEMINI_DEFAULT_MODELS;
      const score = name => {
        let s = 0;
        if (/flash/i.test(name)) s += 100;
        if (/^gemini-2\.5-flash$/i.test(name)) s += 90;
        if (/^gemini-2\.5-flash-lite$/i.test(name)) s += 82;
        if (/^gemini-flash-latest$/i.test(name)) s += 55;
        if (/^gemini-flash-lite-latest$/i.test(name)) s += 50;
        if (/3[\.\d]*-flash/i.test(name)) s += 45;
        if (/exp|preview|001/i.test(name)) s -= 40;
        if (/1\.0|1\.5|2\.0/i.test(name)) s -= 50;
        return s;
      };
      rawModels.sort((a, b) => score(b) - score(a));
      const top = rawModels.slice(0, 4);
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
    maxOutputTokens = 8192,
    thinkingBudget = 0,
    preferAccurate = false,
    onStatus = null,
    collectDiagnostics = false
  }) {
    const keys = getGeminiKeyList();
    if (!keys.length) throw new Error("کلید API وارد نشده است (از تنظیمات ⚙️ وارد کن)");

    const payloadContents = contents || [{ role: "user", parts: parts || [{ text: prompt }] }];
    let hasAudio = false, hasImage = false;
    for (const c of payloadContents) {
      for (const p of (c.parts || [])) {
        const mt = p?.inlineData?.mimeType || "";
        if (mt.startsWith("audio/")) hasAudio = true;
        else if (mt.startsWith("image/")) hasImage = true;
      }
    }
    const reqTimeoutMs = hasAudio ? 45000 : (hasImage ? 25000 : 18000);
    const attempts = [];
    let firstOverloadedRoute = null;

    const buildUrlFor = (epName, key, model) =>
      epName === "Vertex AI"
        ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${model}:generateContent?key=${encodeURIComponent(key)}`
        : `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`;

    async function trySingleRoute({ key, ki, epName, model }) {
      const keyTag = `کلید ${ki + 1} (${epName})`;
      if (onStatus) onStatus(`در حال ارتباط با ${model} — ${keyTag}...`);

      const supportsThinkCfg = /2\.5-flash|flash-latest|3[\.\d]*-flash/i.test(model);
      const makeBody = useThinkCfg => {
        const bodyObj = { contents: payloadContents, generationConfig: { temperature } };
        if (maxOutputTokens) bodyObj.generationConfig.maxOutputTokens = maxOutputTokens;
        if (useThinkCfg && supportsThinkCfg) {
          bodyObj.generationConfig.thinkingConfig = { thinkingBudget: Number(thinkingBudget) || 0 };
        }
        if (useGoogleSearch) {
          bodyObj.tools = [{ google_search: {} }];
        } else if (jsonMode) {
          bodyObj.generationConfig.responseMimeType = "application/json";
        }
        if (systemInstruction) bodyObj.systemInstruction = { parts: [{ text: systemInstruction }] };
        return bodyObj;
      };

      for (const useThinkCfg of (supportsThinkCfg ? [true, false] : [false])) {
        try {
          const res = await fetchJsonWithTimeout(
            buildUrlFor(epName, key, model),
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(makeBody(useThinkCfg))
            },
            reqTimeoutMs
          );
          if (!res.ok) {
            const errTxt = await res.text().catch(() => "");
            if (useThinkCfg && res.status === 400 && /thinking/i.test(errTxt)) {
              continue;
            }
            const parsed = parseGoogleErrorMessage(res.status, errTxt);
            if (parsed.code === "OVERLOADED" && !firstOverloadedRoute) {
              firstOverloadedRoute = { key, ki, epName, model };
            }
            attempts.push({ keyTag, model, ...parsed });
            return { ok: false, abortEp: ["INVALID_KEY", "GEO_BLOCKED", "FORBIDDEN"].includes(parsed.code) };
          }
          const data = await res.json();
          const cParts = data?.candidates?.[0]?.content?.parts || [];
          const nonThought = cParts.filter(p => !p.thought && typeof p.text === "string").map(p => p.text).join("\n").trim();
          const txt = nonThought || (cParts.find(p => typeof p.text === "string")?.text || "").trim();
          if (!txt) {
            attempts.push({ keyTag, model, code: "EMPTY", fa: "پاسخ خالی" });
            return { ok: false, abortEp: false };
          }
          if (!preferAccurate || !/lite/i.test(model)) {
            lastWorkingGeminiRoute = { key, epName, model };
          }
          return { ok: true, result: { text: txt, model, keyTag } };
        } catch (e) {
          const isTimeout = e && e.name === "AbortError";
          attempts.push({
            keyTag,
            model,
            code: isTimeout ? "TIMEOUT" : "NETWORK",
            fa: isTimeout ? `پاسخ مدل بیش از ${Math.round(reqTimeoutMs / 1000)} ثانیه طول کشید` : "خطای شبکه (VPN/اینترنت را چک کن)"
          });
          return { ok: false, abortEp: !isTimeout };
        }
      }
      return { ok: false, abortEp: false };
    }

    // Fast path: try sticky last working route FIRST
    const triedSet = new Set();
    if (
      !collectDiagnostics &&
      lastWorkingGeminiRoute &&
      keys.includes(lastWorkingGeminiRoute.key) &&
      (!preferAccurate || !/lite/i.test(lastWorkingGeminiRoute.model))
    ) {
      const ki = keys.indexOf(lastWorkingGeminiRoute.key);
      const rKey = `${ki}|${lastWorkingGeminiRoute.epName}|${lastWorkingGeminiRoute.model}`;
      triedSet.add(rKey);
      const fastTry = await trySingleRoute({
        key: lastWorkingGeminiRoute.key,
        ki,
        epName: lastWorkingGeminiRoute.epName,
        model: lastWorkingGeminiRoute.model
      });
      if (fastTry.ok) return fastTry.result;
    }

    for (let ki = 0; ki < keys.length; ki++) {
      const key = keys[ki];
      const isAqKey = /^AQ\./.test(key);
      const endpoints = [{
        name: "AI Studio",
        getModels: () => discoverModelsForAiStudio(key)
      }];
      if (isAqKey) {
        endpoints.push({
          name: "Vertex AI",
          getModels: async () => ["gemini-2.5-flash", "gemini-2.5-flash-lite"]
        });
      }

      for (const ep of endpoints) {
        const models = await ep.getModels();
        for (const model of models) {
          const rKey = `${ki}|${ep.name}|${model}`;
          if (triedSet.has(rKey)) continue;
          triedSet.add(rKey);
          const r = await trySingleRoute({ key, ki, epName: ep.name, model });
          if (r.ok) return r.result;
          if (r.abortEp) break;
        }
      }
    }

    // One quick final retry if any model was transiently 503 OVERLOADED
    if (!collectDiagnostics && firstOverloadedRoute) {
      if (onStatus) onStatus(`تلاش مجدد با ${firstOverloadedRoute.model}...`);
      await sleepMs(1200);
      const retryRes = await trySingleRoute(firstOverloadedRoute);
      if (retryRes.ok) return retryRes.result;
    }

    const priority = ["GEO_BLOCKED", "QUOTA", "TIMEOUT", "OVERLOADED", "FORBIDDEN", "INVALID_KEY", "NETWORK", "NOT_FOUND"];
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
    const firstObj = c.indexOf("{");
    const firstArr = c.indexOf("[");
    let start = -1, end = -1;
    if (firstArr !== -1 && (firstObj === -1 || firstArr < firstObj)) {
      start = firstArr;
      end = c.lastIndexOf("]");
    } else if (firstObj !== -1) {
      start = firstObj;
      end = c.lastIndexOf("}");
    }
    if (start !== -1 && end > start) return c.slice(start, end + 1);
    return c;
  }

  function parseJsonFlexible(rawText) {
    const cleaned = cleanJsonText(rawText);
    try {
      return JSON.parse(cleaned);
    } catch (_) {
      const objects = [];
      let depth = 0, start = -1, inStr = false, esc = false;
      const arrIdx = cleaned.indexOf("[");
      const scanFrom = arrIdx >= 0 ? arrIdx : 0;
      for (let i = scanFrom; i < cleaned.length; i++) {
        const ch = cleaned[i];
        if (inStr) {
          if (esc) { esc = false; continue; }
          if (ch === "\\") { esc = true; continue; }
          if (ch === '"') inStr = false;
          continue;
        }
        if (ch === '"') { inStr = true; continue; }
        if (ch === "{") { if (depth === 0) start = i; depth++; }
        else if (ch === "}") {
          depth--;
          if (depth === 0 && start >= 0) {
            try {
              const obj = JSON.parse(cleaned.slice(start, i + 1));
              if (obj && typeof obj === "object" && !Array.isArray(obj)) objects.push(obj);
            } catch (__) {}
            start = -1;
          }
        }
      }
      if (objects.length) return { items: objects, steps: objects, tasks: objects };
      throw new Error("پاسخ هوش مصنوعی ساختار JSON معتبر نداشت — دوباره تلاش کن");
    }
  }

  function dataUrlToInlinePart(dataUrl) {
    if (!dataUrl || !dataUrl.includes(",")) return null;
    const mime = (dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/) || [])[1] || "image/jpeg";
    return { inlineData: { mimeType: mime, data: dataUrl.split(",")[1] } };
  }

  // ====== Bottom Navigation & Media Sub-Switcher ======
  function switchMainView(target) {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === target));
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === target));
    document.getElementById("mainViews").scrollTop = 0;
    if (target === "viewGrammar") renderGrammarView();
    if (target === "viewPractice") renderPracticeView();
    if (target === "viewNews") renderNewsHome();
    if (target === "viewMedia") renderSongLibrary();
  }

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.onclick = () => switchMainView(btn.dataset.view);
  });

  document.querySelectorAll("#mediaSubSwitcher .deck-tab").forEach(btn => {
    btn.onclick = () => {
      const m = btn.dataset.media;
      document.querySelectorAll("#mediaSubSwitcher .deck-tab").forEach(b => b.classList.toggle("active", b === btn));
      document.getElementById("mediaPaneSongs").style.display = m === "songs" ? "flex" : "none";
      document.getElementById("mediaPaneMovies").style.display = m === "movies" ? "flex" : "none";
    };
  });


  // =========================================================================
  // MODULE 1: TACTICS FOR LISTENING — INTERACTIVE STEP-BY-STEP CLASSROOM
  // =========================================================================
  const tacticsVolumeSelect = document.getElementById("tacticsVolumeSelect");
  const unitsGrid = document.getElementById("unitsGrid");
  const tacticsAudio = document.getElementById("tacticsAudio");
  const audioSeekSlider = document.getElementById("audioSeekSlider");
  const audioPlayBtn = document.getElementById("audioPlayBtn");
  const audioLoopBtn = document.getElementById("audioLoopBtn");
  const audioLoopStatus = document.getElementById("audioLoopStatus");
  const audioPlayerBox = document.getElementById("audioPlayerBox");
  const tacticsStepTrackSelect = document.getElementById("tacticsStepTrackSelect");

  function getUnitKey(vol = state.tactics.volume, u = state.tactics.activeUnit) {
    return `${vol}_${u}`;
  }

  function getUnitVocabWords(vol = state.tactics.volume, u = state.tactics.activeUnit) {
    return (state.tactics.vocabDb?.[vol]?.[String(u)]) || [];
  }

  function countTacticsPracticeForUnit(uKey) {
    return (state.practice || []).filter(p => p.deck === "tactics" && p.unitKey === uKey && !p.archived).length;
  }

  function markTacticsUnitDone(uKey, isDone = true) {
    if (isDone) {
      state.tactics.completed[uKey] = true;
      if (!state.tactics.completedOrder.includes(uKey)) state.tactics.completedOrder.push(uKey);
      const wk = currentWeekKey();
      if (state.stats.tacticsWeekKey !== wk) {
        state.stats.tacticsWeekKey = wk;
        state.stats.tacticsWeekUnits = [];
      }
      if (!state.stats.tacticsWeekUnits.includes(uKey)) state.stats.tacticsWeekUnits.push(uKey);
      bumpStreak();
    } else {
      delete state.tactics.completed[uKey];
      state.tactics.completedOrder = state.tactics.completedOrder.filter(x => x !== uKey);
      state.stats.tacticsWeekUnits = (state.stats.tacticsWeekUnits || []).filter(x => x !== uKey);
    }
    saveState();
    renderTacticsHeader();
  }

  function renderTacticsHeader() {
    const vol = state.tactics.volume || "basic";
    tacticsVolumeSelect.value = vol;
    const list = TACTICS_SYLLABUS[vol] || TACTICS_SYLLABUS.basic;
    const uNum = Math.max(1, Math.min(24, Number(state.tactics.activeUnit) || 1));
    const uKey = getUnitKey(vol, uNum);

    let doneCnt = 0;
    for (let i = 1; i <= 24; i++) {
      if (state.tactics.completed[`${vol}_${i}`]) doneCnt++;
    }
    const pct = Math.round((doneCnt / 24) * 100);
    document.getElementById("tacticsProgressLabel").textContent = `${doneCnt} از 24 یونیت تکمیل‌شده`;
    document.getElementById("tacticsProgressPct").textContent = `${pct}%`;
    document.getElementById("tacticsProgressFill").style.width = `${pct}%`;

    const wk = currentWeekKey();
    const weekUnits = state.stats.tacticsWeekKey === wk ? (state.stats.tacticsWeekUnits || []) : [];
    const goal = Number(state.settings.weeklyGoal || 4);
    document.getElementById("tacticsWeekPill").textContent = `این هفته: ${weekUnits.length}/${goal}`;
    document.getElementById("tacticsWeeklySummary").textContent =
      weekUnits.length >= goal
        ? `🎉 هدف ${goal} یونیت این هفته کامل شد! وقت آزمون جامع هفته است.`
        : `هدف هفتگی: ${goal} یونیت (آزاد بدون قفل) + آزمون جامع آخر هفته`;

    document.getElementById("activeUnitBadge").textContent = `${vol.toUpperCase()} • Unit ${uNum}`;
    document.getElementById("activeUnitTitle").textContent = list[uNum - 1] || `Unit ${uNum}`;
    const isDone = Boolean(state.tactics.completed[uKey]);
    document.getElementById("activeUnitStatusPill").style.display = isDone ? "inline-flex" : "none";
    document.getElementById("toggleUnitDoneBtn").textContent = isDone ? "✅ تکمیل‌شده" : "✓ اتمام یونیت";
    document.getElementById("activeUnitPracticeCountPill").textContent = `🎯 ${countTacticsPracticeForUnit(uKey)} تمرین`;

    unitsGrid.innerHTML = "";
    for (let i = 1; i <= 24; i++) {
      const k = `${vol}_${i}`;
      const done = Boolean(state.tactics.completed[k]);
      const tile = document.createElement("div");
      tile.className = "unit-tile" + (i === uNum ? " active" : "") + (done ? " done" : "");
      tile.innerHTML = `<div class="u-num">${done ? "✅" : "▶"} U${i}</div><div class="u-name">${escapeHtml(list[i - 1] || "")}</div>`;
      tile.onclick = () => {
        selectTacticsUnit(i);
        unitsGrid.style.display = "none";
      };
      unitsGrid.appendChild(tile);
    }
  }

  document.getElementById("toggleUnitDoneBtn").onclick = () => {
    const k = getUnitKey();
    markTacticsUnitDone(k, !state.tactics.completed[k]);
    showToast(state.tactics.completed[k] ? "✅ این یونیت تکمیل شد!" : "تیک تکمیل برداشته شد");
  };

  async function selectTacticsUnit(unitNum) {
    state.tactics.activeUnit = unitNum;
    saveState();
    resetAudioLoop();
    tacticsAudio.pause();
    tacticsAudio.removeAttribute("src");
    activeTrackId = "";
    activeTrackBlob = null;
    worksheetTempDataUrl = "";
    document.getElementById("worksheetPreviewWrap").style.display = "none";

    renderTacticsHeader();
    await loadTacticsUnitMedia();
    backVocabTempDataUrls = [];
    document.getElementById("backVocabThumbs").innerHTML = "";
    document.getElementById("extractBackVocabBtn").style.display = "none";
    renderTacticsClassStage();
    renderBackVocabSavedResult();
    renderWorksheetSavedResult();
    renderUnitChat();
  }

  async function loadTacticsUnitMedia() {
    const key = getUnitKey();
    const photos = state.tactics.photosMeta[key] || [];
    const tracks = (state.tactics.tracksMeta[key] || []).slice().sort((a, b) => naturalSort(a.name, b.name));
    state.tactics.tracksMeta[key] = tracks;

    document.getElementById("unitPhotosCnt").textContent = photos.length;
    document.getElementById("unitAudiosCnt").textContent = tracks.length;
    document.getElementById("clearUnitMediaBtn").style.display = (photos.length || tracks.length) ? "inline-flex" : "none";

    const thumbsEl = document.getElementById("unitPhotoThumbs");
    thumbsEl.innerHTML = "";
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      let dUrl = tacticsPhotoDataCache.get(p.id);
      if (!dUrl) {
        dUrl = await idbGet(`photo_${p.id}`);
        if (dUrl) tacticsPhotoDataCache.set(p.id, dUrl);
      }
      if (!dUrl) continue;
      const box = document.createElement("div");
      box.className = "photo-thumb-item";
      box.innerHTML = `<img src="${dUrl}" alt="صفحه ${i + 1}" /><span class="photo-thumb-lbl">صفحه ${i + 1}</span><button class="photo-thumb-del" title="حذف عکس">✕</button>`;
      box.onclick = e => { if (!e.target.closest(".photo-thumb-del")) openImageZoom(dUrl); };
      box.querySelector(".photo-thumb-del").onclick = async e => {
        e.stopPropagation();
        await idbDelete(`photo_${p.id}`);
        tacticsPhotoDataCache.delete(p.id);
        state.tactics.photosMeta[key] = (state.tactics.photosMeta[key] || []).filter(x => x.id !== p.id);
        saveState();
        await loadTacticsUnitMedia();
        renderTacticsClassStage();
      };
      thumbsEl.appendChild(box);
    }

    const strip = document.getElementById("unitTracksStrip");
    strip.innerHTML = "";
    tacticsStepTrackSelect.innerHTML = "";

    if (!tracks.length) {
      audioPlayerBox.style.display = "none";
      return;
    }

    audioPlayerBox.style.display = "flex";
    tracks.forEach((tr, idx) => {
      const chip = document.createElement("div");
      chip.className = "track-chip" + (tr.id === activeTrackId ? " active" : "");
      chip.innerHTML = `<span>🎵 ${escapeHtml(tr.name.replace(/\.[^.]+$/, "").slice(0, 22))}</span><span class="tr-del" title="حذف">✕</span>`;
      chip.onclick = e => {
        if (e.target.classList.contains("tr-del")) { deleteUnitTrack(tr.id); return; }
        playUnitTrack(tr, true);
      };
      strip.appendChild(chip);

      const opt = document.createElement("option");
      opt.value = tr.id;
      opt.textContent = `${idx + 1}. ${tr.name.replace(/\.[^.]+$/, "").slice(0, 22)}`;
      if (tr.id === activeTrackId) opt.selected = true;
      tacticsStepTrackSelect.appendChild(opt);
    });

    if (!activeTrackId || !tracks.some(t => t.id === activeTrackId)) {
      await playUnitTrack(tracks[0], false);
    }
  }

  tacticsStepTrackSelect.onchange = () => {
    const tracks = state.tactics.tracksMeta[getUnitKey()] || [];
    const tr = tracks.find(t => t.id === tacticsStepTrackSelect.value);
    if (tr) playUnitTrack(tr, false);
  };

  async function playUnitTrack(tr, autoPlay = true) {
    const blob = await idbGet(`audio_${tr.id}`);
    if (!blob) { showToast("فایل صوتی یافت نشد — دوباره اضافه کن"); return; }
    activeTrackId = tr.id;
    activeTrackBlob = blob;
    resetAudioLoop();
    tacticsAudio.src = URL.createObjectURL(blob);
    tacticsAudio.playbackRate = Number(document.getElementById("audioSpeedSelect").value) || 1;
    document.getElementById("audioNowLabel").textContent = `🎵 ${tr.name}`;
    tacticsStepTrackSelect.value = tr.id;
    document.querySelectorAll("#unitTracksStrip .track-chip").forEach((c, idx) => {
      const list = state.tactics.tracksMeta[getUnitKey()] || [];
      c.classList.toggle("active", list[idx]?.id === tr.id);
    });
    if (autoPlay) tacticsAudio.play().catch(() => {});
    const wrap = document.getElementById("tacTranscriptWrap");
    const cls = state.tactics.classes[getUnitKey()];
    if (wrap && cls?.transcriptOpen) {
      const vol = state.tactics.volume;
      const uNum = state.tactics.activeUnit;
      const hasTr = Boolean(state.tactics.trackTranscripts?.[tr.id]);
      wrap.innerHTML = hasTr ? renderTrackTranscriptHtml(tr.id, `Tactics_${vol.toUpperCase()}_U${uNum}`) : "";
      if (hasTr) renderTacticsClassStage();
    }
  }

  async function deleteUnitTrack(trackId) {
    const key = getUnitKey();
    state.tactics.tracksMeta[key] = (state.tactics.tracksMeta[key] || []).filter(t => t.id !== trackId);
    saveState();
    await idbDelete(`audio_${trackId}`);
    if (activeTrackId === trackId) {
      tacticsAudio.pause();
      tacticsAudio.removeAttribute("src");
      activeTrackId = "";
      activeTrackBlob = null;
    }
    loadTacticsUnitMedia();
  }

  function resetAudioLoop() {
    loopPointA = null;
    loopPointB = null;
    audioLoopBtn.classList.remove("loop-active");
    audioLoopBtn.textContent = "🔁 A-B";
    audioLoopStatus.style.display = "none";
  }

  audioPlayBtn.onclick = () => {
    if (!tacticsAudio.src) { showToast("اول فایل MP3 این یونیت را اضافه کن"); return; }
    if (tacticsAudio.paused) tacticsAudio.play().catch(() => {});
    else tacticsAudio.pause();
  };
  tacticsAudio.onplay = () => { audioPlayBtn.textContent = "⏸"; };
  tacticsAudio.onpause = () => { audioPlayBtn.textContent = "▶"; };
  tacticsAudio.ontimeupdate = () => {
    const cur = tacticsAudio.currentTime || 0;
    const dur = tacticsAudio.duration || 0;
    if (loopPointA !== null && loopPointB !== null && cur >= loopPointB) tacticsAudio.currentTime = loopPointA;
    if (dur) {
      audioSeekSlider.value = (cur / dur) * 100;
      document.getElementById("audioCurTime").textContent = formatTime(cur);
      document.getElementById("audioDurTime").textContent = formatTime(dur);
    }
  };
  audioSeekSlider.oninput = () => {
    if (tacticsAudio.duration) tacticsAudio.currentTime = (Number(audioSeekSlider.value) / 100) * tacticsAudio.duration;
  };
  document.getElementById("audioBack5Btn").onclick = () => { tacticsAudio.currentTime = Math.max(0, (tacticsAudio.currentTime || 0) - 5); };
  document.getElementById("audioFwd5Btn").onclick = () => { tacticsAudio.currentTime = Math.min(tacticsAudio.duration || 0, (tacticsAudio.currentTime || 0) + 5); };
  document.getElementById("audioSpeedSelect").onchange = e => { tacticsAudio.playbackRate = Number(e.target.value) || 1; };
  audioLoopBtn.onclick = () => {
    if (!tacticsAudio.src) return;
    if (loopPointA === null) {
      loopPointA = tacticsAudio.currentTime || 0;
      audioLoopBtn.textContent = "🔁 تنظیم B";
      audioLoopStatus.style.display = "block";
      audioLoopStatus.textContent = `نقطه شروع A روی ${formatTime(loopPointA)} ثبت شد — پایان جمله دوباره بزن`;
    } else if (loopPointB === null) {
      const cur = tacticsAudio.currentTime || 0;
      if (cur <= loopPointA + 0.4) { showToast("بگذار کمی جلوتر برود بعد نقطه B را بزن"); return; }
      loopPointB = cur;
      audioLoopBtn.classList.add("loop-active");
      audioLoopBtn.textContent = "🔁 قطع تکرار";
      audioLoopStatus.textContent = `🔁 تکرار خودکار از ${formatTime(loopPointA)} تا ${formatTime(loopPointB)}`;
      tacticsAudio.currentTime = loopPointA;
      tacticsAudio.play().catch(() => {});
    } else {
      resetAudioLoop();
    }
  };

  document.getElementById("addBookPhotoBtn").onclick = () => document.getElementById("unitPhotoInput").click();
  document.getElementById("unitPhotoInput").onchange = async e => {
    const files = Array.from(e.target.files || []).sort((a, b) => naturalSort(a.name, b.name));
    e.target.value = "";
    if (!files.length) return;
    const key = getUnitKey();
    if (!state.tactics.photosMeta[key]) state.tactics.photosMeta[key] = [];
    showToast("در حال فشرده‌سازی و ذخیره عکس‌ها...");
    for (const f of files) {
      try {
        const dataUrl = await compressImageFile(f, 1200);
        const id = "ph_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        await idbPut(`photo_${id}`, dataUrl);
        tacticsPhotoDataCache.set(id, dataUrl);
        state.tactics.photosMeta[key].push({ id, name: f.name });
      } catch (_) {}
    }
    saveState();
    await loadTacticsUnitMedia();
    renderTacticsClassStage();
    showToast(`📷 ${files.length} صفحه ذخیره شد — حالا «ساخت کلاس درس تعاملی» را بزن!`);
  };

  document.getElementById("addAudioFilesBtn").onclick = () => document.getElementById("unitAudioInput").click();
  document.getElementById("unitAudioInput").onchange = async e => {
    const files = Array.from(e.target.files || []).sort((a, b) => naturalSort(a.name, b.name));
    e.target.value = "";
    if (!files.length) return;
    const key = getUnitKey();
    if (!state.tactics.tracksMeta[key]) state.tactics.tracksMeta[key] = [];
    for (const f of files) {
      const id = "tr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      await idbPut(`audio_${id}`, f);
      state.tactics.tracksMeta[key].push({ id, name: f.name, type: f.type || "audio/mpeg", size: f.size });
    }
    state.tactics.tracksMeta[key].sort((a, b) => naturalSort(a.name, b.name));
    saveState();
    await loadTacticsUnitMedia();
    showToast(`🎵 ${files.length} فایل صوتی روی گوشی ذخیره شد!`);
  };

  document.getElementById("clearUnitMediaBtn").onclick = async () => {
    if (!confirm("عکس‌ها و فایل‌های صوتی این یونیت پاک شوند؟")) return;
    const key = getUnitKey();
    for (const p of (state.tactics.photosMeta[key] || [])) {
      await idbDelete(`photo_${p.id}`);
      tacticsPhotoDataCache.delete(p.id);
    }
    for (const t of (state.tactics.tracksMeta[key] || [])) {
      await idbDelete(`audio_${t.id}`);
    }
    state.tactics.photosMeta[key] = [];
    state.tactics.tracksMeta[key] = [];
    saveState();
    await loadTacticsUnitMedia();
    renderTacticsClassStage();
  };

  async function buildTacticsInteractiveClass() {
    if (tacticsBuildingClass) return;
    const key = getUnitKey();
    const photos = state.tactics.photosMeta[key] || [];
    const tracks = state.tactics.tracksMeta[key] || [];
    if (!photos.length) { showToast("اول عکس صفحات این یونیت (مثلاً ۴ صفحه) را انتخاب کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }

    const stage = document.getElementById("tacticsClassStage");
    tacticsBuildingClass = true;
    const btn = document.getElementById("buildTacticsClassBtn");
    btn.disabled = true;
    stage.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner" style="margin:6px auto;"></div><div id="tacBuildSt" class="muted-xs" style="color:#c4b5fd;">در حال خواندن تمام صفحات و جدا کردن تک‌تک Taskها و Listeningها همراه با تدریس کامل...</div></div>`;

    try {
      const parts = [];
      for (let i = 0; i < photos.length; i++) {
        let dUrl = tacticsPhotoDataCache.get(photos[i].id) || await idbGet(`photo_${photos[i].id}`);
        if (dUrl) {
          tacticsPhotoDataCache.set(photos[i].id, dUrl);
          parts.push({ text: `[Page ${i + 1} (pageIndex=${i})]` });
          const inline = dataUrlToInlinePart(dUrl);
          if (inline) parts.push(inline);
        }
      }

      const trackListStr = tracks.length
        ? tracks.map((t, i) => `trackIndex=${i}: "${t.name}"`).join("\n")
        : "(No MP3 tracks uploaded yet)";

      const vol = state.tactics.volume;
      const uNum = state.tactics.activeUnit;
      const uTitle = TACTICS_SYLLABUS[vol]?.[uNum - 1] || `Unit ${uNum}`;

      parts.push({
        text: `You are a thorough, friendly Persian English teacher creating a step-by-step interactive classroom for "Tactics for Listening (${vol.toUpperCase()} - Unit ${uNum}: ${uTitle})" from the uploaded book pages (NOTE: some photos may be rotated 90 degrees — read them carefully in their natural upright orientation!).

Uploaded MP3 Audio Tracks for this unit:
${trackListStr}

CRITICAL NON-NEGOTIABLE RULES — DO NOT VIOLATE THESE:
1. **EVERY SINGLE TASK MUST BE ITS OWN SEPARATE STEP! NEVER MERGE Task 1 AND Task 2 INTO ONE STEP!**
   For example, across a standard 4-page Tactics unit you MUST output separate steps like:
   - Step 1: "Getting Ready — Task 1" (needsAudio: false)
   - Step 2: "Getting Ready — Task 2" (needsAudio: false)
   - Step 3: "Listening 1" (needsAudio: true, CDx-xx)
   - Step 4: "Listening 2 — Task 1" (needsAudio: true, CDx-xx)
   - Step 5: "Listening 2 — Task 2" (needsAudio: true, SAME CDx-xx trackIndex!)
   - Step 6: "Listening 3 — Task 1" (needsAudio: true, CDx-xx)
   - Step 7: "Listening 3 — Task 2" (needsAudio: true, SAME CDx-xx trackIndex!)
   - Step 8: "Pronunciation — Task 1 (Pronunciation Help)" (needsAudio: true, CDx-xx)
   - Step 9: "Pronunciation — Task 2" (needsAudio: true, CDx-xx)
   - Step 10: "Dictation — Task 1" (needsAudio: true, CDx-xx)
   (Only skip pair-speaking "Conversation / Over to You" or Vocabulary Worksheet. Include EVERY Task 1 and EVERY Task 2 on all 4 pages!)

2. **TEACH EVERY SINGLE TASK THOROUGHLY BEFORE THE STUDENT ANSWERS ("teachFa")!**
   - For Getting Ready Task 1 & Task 2: thoroughly explain the core concept (e.g., how dates/ordinal numbers/prepositions/expressions work in American English), translate key words, and walk through the solved example (#1).
   - For EVERY Listening Task 1 and Task 2: explain the key vocabulary in the options/statements BEFORE listening, and tell the student what to listen for.
   - For Pronunciation: teach the ENTIRE "Pronunciation Help" box on the page with examples!
   - For Dictation: explain the context and any spelling/number tips.

3. **MATCH AUDIO TRACKS ACCURATELY ("suggestedTrackIndex")**:
   - Read the exact CD track icon printed next to each Listening/Pronunciation/Dictation (e.g. "CD1-24", "CD1-25", "CD1-26", "CD1-27", "CD1-28", "CD1-29") and match it to the best 0-based index from the uploaded MP3 list. When Task 1 and Task 2 use the same audio track (e.g., "Listen again"), give BOTH steps the same "suggestedTrackIndex".

4. **LIST ALL NUMBERED ITEMS OF THAT SPECIFIC TASK ONLY ("items")**:
   - Do NOT mix Task 2 items into Task 1! Each step's "items" array must contain ONLY that single task's numbered questions/options.

Also extract "unitKeyVocab": 8-12 key words/phrases seen across these pages with example sentences & Persian translations.

Return ONLY valid JSON:
{
  "steps": [
    {
      "title": "Getting Ready — Task 1",
      "pageIndex": 0,
      "needsAudio": false,
      "audioTrackHint": "",
      "suggestedTrackIndex": -1,
      "teachFa": "تدریس کامل فارسی این بخش همراه با مثال و نکات کلیدی...",
      "instructionsFa": "دستورالعمل واضح برای تایپ جواب‌های همین یک Task (مثلاً: 2. e, 3. a, ...)",
      "items": ["1. 3/2/10 -> c (مثال)", "2. 6/11/99 -> ?", "3. 11/1/03 -> ?"],
      "modelGuide": "فقط برای بخش‌های بدون صوت (needsAudio=false) کلید جواب بنویس؛ برای بخش‌های صوتی حتماً رشته خالی بگذار!"
    }
  ],
  "unitKeyVocab": [
    { "word": "dental appointment", "sentenceEn": "I have a dental appointment on August 3rd.", "translationFa": "من سوم آگوست وقت دندانپزشکی دارم." }
  ]
}`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.2,
        maxOutputTokens: 16384,
        onStatus: s => { const el = document.getElementById("tacBuildSt"); if (el) el.textContent = s; }
      });

      const parsed = parseJsonFlexible(text);
      const steps = Array.isArray(parsed.steps) ? parsed.steps : (Array.isArray(parsed.items) ? parsed.items : []);
      if (!steps.length) throw new Error("مراحل کلاس درس استخراج نشد — دوباره تلاش کن");

      state.tactics.classes[key] = {
        steps,
        unitKeyVocab: Array.isArray(parsed.unitKeyVocab) ? parsed.unitKeyVocab : [],
        stepIdx: 0,
        passedSteps: {},
        answers: {},
        feedbacks: {}
      };
      saveState();
      bumpStreak();
      renderTacticsClassStage();
      showToast(`✅ کلاس درس با ${steps.length} مرحله جداگانه (تمام Taskها و Listeningها) آماده شد!`);
    } catch (err) {
      stage.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ خطا در ساخت کلاس: ${escapeHtml(err.message)}</div>`;
      showToast(`❌ ${err.message}`);
    } finally {
      tacticsBuildingClass = false;
      btn.disabled = false;
    }
  }
  document.getElementById("buildTacticsClassBtn").onclick = buildTacticsInteractiveClass;

  function renderTrackTranscriptHtml(trackId, uTag) {
    const trData = trackId ? state.tactics.trackTranscripts?.[trackId] : null;
    if (!trData) return "";
    const segs = Array.isArray(trData.segments) ? trData.segments : [];
    const exprs = Array.isArray(trData.expressions) ? trData.expressions : [];

    let html = `<div class="transcript-panel" id="tacTranscriptPanel">`;
    html += `<div class="row-between wrap gap-6">
      <span style="font-size:12px; font-weight:800; color:#67e8f9;">📜 متن کامل دوزبانه این صوت</span>
      <span class="muted-xs">💡 روی هر کلمه انگلیسی بزن ← افزودن به تمرین زمان‌دار</span>
    </div>`;

    segs.forEach((seg, si) => {
      if (seg.title) html += `<div class="tr-seg-title">${escapeHtml(seg.title)}</div>`;
      (seg.lines || []).forEach((ln, li) => {
        const enTxt = String(ln.en || "").trim();
        const faTxt = String(ln.fa || "").trim();
        if (!enTxt) return;
        html += `<div class="tr-line-card">
          <div class="tr-line-en-row">
            <div class="tr-line-en">${ln.speaker ? `<span class="tr-speaker">${escapeHtml(ln.speaker)}:</span>` : ""}${buildTappableHtml(enTxt, "tactics", uTag)}</div>
            <div class="tr-line-actions">
              <button class="mini-btn tr-speak-btn" data-en="${escapeHtml(enTxt)}" title="تلفظ خط">🔊</button>
              <button class="mini-btn tr-dict-btn" data-en="${escapeHtml(enTxt)}" data-fa="${escapeHtml(faTxt)}" title="افزودن این جمله به دیکته زمان‌دار">🎙 +دیکته</button>
            </div>
          </div>
          ${faTxt ? `<div class="tr-line-fa">${escapeHtml(faTxt)}</div>` : ""}
        </div>`;
      });
    });

    if (exprs.length) {
      html += `<div class="tr-expr-strip">
        <div class="muted-xs" style="color:#ddd6fe; font-weight:700;">✨ اصطلاحات و عبارات کلیدی همین صوت (یک لمس ← تمرین زمان‌دار):</div>`;
      exprs.forEach((ex, ei) => {
        html += `<div class="tr-expr-row">
          <div class="tr-expr-info">
            <div class="tr-expr-en">${escapeHtml(ex.phrase || "")}</div>
            <div class="tr-expr-fa">${escapeHtml(ex.meaningFa || "")}</div>
            ${ex.sentenceEn ? `<div class="muted-xs" style="direction:ltr; text-align:left; font-size:11px;">${escapeHtml(ex.sentenceEn)}</div>` : ""}
          </div>
          <button class="btn sm purple tr-add-expr-btn" data-ei="${ei}">🎯 +تمرین</button>
        </div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;
    return html;
  }

  async function fetchTrackBilingualTranscript(forceRefresh = false) {
    if (tacticsTranscriptLoading) return;
    if (!activeTrackId || !activeTrackBlob) {
      showToast("اول یک فایل صوتی MP3 برای این بخش انتخاب کن");
      return;
    }
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    if (!forceRefresh && state.tactics.trackTranscripts?.[activeTrackId]) {
      renderTacticsClassStage();
      return;
    }

    const wrap = document.getElementById("tacTranscriptWrap");
    tacticsTranscriptLoading = true;
    if (wrap) {
      wrap.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner" style="margin:6px auto;"></div><div id="trLoadSt" class="muted-xs" style="color:#67e8f9;">در حال گوش دادن به کل فایل صوتی و ساخت متن کامل دوزبانه + استخراج اصطلاحات...</div></div>`;
    }

    try {
      const b64 = await blobToBase64(activeTrackBlob);
      const vol = state.tactics.volume;
      const uNum = state.tactics.activeUnit;
      const uTitle = TACTICS_SYLLABUS[vol]?.[uNum - 1] || "";

      const parts = [
        { inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: b64 } },
        {
          text: `Listen carefully to the ENTIRE attached audio track from "Tactics for Listening (${vol.toUpperCase()} Unit ${uNum}: ${uTitle})".

1. Transcribe EVERY single spoken conversation / item accurately line by line, with a natural, fluent Persian translation for each line.
2. Extract 5 to 8 useful multi-word expressions, idioms, phrasal verbs, or key vocabulary heard in this audio track (each with meaningFa, the exact sentenceEn where it appears, and translationFa).

Return ONLY valid JSON:
{
  "segments": [
    {
      "title": "Conversation 1",
      "lines": [
        { "speaker": "A", "en": "Is your birthday this month or next month, Luke?", "fa": "لوک، تولدت این ماهه یا ماه بعد؟" }
      ]
    }
  ],
  "expressions": [
    {
      "phrase": "have a barbecue",
      "meaningFa": "مهمونی باربیکیو / کباب‌پزون گرفتن",
      "sentenceEn": "I'm planning to have a barbecue.",
      "translationFa": "قصد دارم یه مهمونی باربیکیو بگیرم."
    }
  ]
}`
        }
      ];

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.1,
        maxOutputTokens: 16384,
        thinkingBudget: 256,
        preferAccurate: true,
        onStatus: s => { const el = document.getElementById("trLoadSt"); if (el) el.textContent = s; }
      });

      const parsed = parseJsonFlexible(text);
      if (!parsed.segments?.length) throw new Error("متن صوت استخراج نشد — دوباره تلاش کن");
      state.tactics.trackTranscripts[activeTrackId] = parsed;
      saveState();
      showToast("✅ متن دوزبانه کامل آماده شد — روی هر کلمه بزن تا به تمرین زمان‌دار برود!");
    } catch (err) {
      if (wrap) wrap.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ خطا در استخراج متن صوت: ${escapeHtml(err.message)}</div>`;
      showToast(`❌ ${err.message}`);
    } finally {
      tacticsTranscriptLoading = false;
      renderTacticsClassStage();
    }
  }

  function renderTacticsClassStage() {
    const stage = document.getElementById("tacticsClassStage");
    const key = getUnitKey();
    const vol = state.tactics.volume;
    const uNum = state.tactics.activeUnit;
    const uTag = `Tactics_${vol.toUpperCase()}_U${uNum}`;
    const cls = state.tactics.classes[key];
    const photos = state.tactics.photosMeta[key] || [];
    const tracks = state.tactics.tracksMeta[key] || [];

    if (!cls || !cls.steps?.length) {
      stage.innerHTML = `
        <div class="muted-xs" style="text-align:center; padding:8px; line-height:1.8;">
          عکس ۴ صفحه این یونیت + فایل‌های صوتی MP3 را بالا انتخاب کن و دکمه <b>«🚀 ساخت کلاس درس تعاملی»</b> را بزن تا استاد تمام Taskها و Listeningها را دونه به دونه تدریس و تصحیح کند.
        </div>`;
      return;
    }

    const idx = Math.max(0, Math.min(cls.steps.length - 1, Number(cls.stepIdx) || 0));
    cls.stepIdx = idx;
    const step = cls.steps[idx];
    const isPassed = Boolean(cls.passedSteps?.[idx]);
    const savedAns = cls.answers?.[idx] || "";
    const fb = cls.feedbacks?.[idx] || null;

    if (step.needsAudio && tracks.length) {
      const sug = Number(step.suggestedTrackIndex);
      if (sug >= 0 && sug < tracks.length && tracks[sug].id !== activeTrackId) {
        playUnitTrack(tracks[sug], false);
      }
      audioPlayerBox.style.display = "flex";
    }

    const pIdx = Math.max(0, Math.min(photos.length - 1, Number(step.pageIndex) || 0));
    const pageMeta = photos[pIdx];
    const pageDataUrl = pageMeta ? tacticsPhotoDataCache.get(pageMeta.id) : "";

    const stepperHtml = cls.steps.map((st, i) => {
      const done = Boolean(cls.passedSteps?.[i]);
      return `<button class="step-pill ${i === idx ? "active" : ""} ${done ? "done" : ""}" data-sidx="${i}">
        ${done ? "✅" : (st.needsAudio ? "🎧" : "📖")} ${i + 1}. ${escapeHtml((st.title || "").slice(0, 20))}
      </button>`;
    }).join("");

    const itemsHtml = Array.isArray(step.items) && step.items.length
      ? `<div class="step-items-box">
          <div class="muted-xs" style="color:#93c5fd; font-weight:700;">موارد این بخش (لمس هر کلمه انگلیسی ← معنی و تمرین):</div>
          ${step.items.map(it => `<div class="step-item-line">${buildTappableHtml(it, "tactics", uTag)}</div>`).join("")}
        </div>`
      : "";

    const hasTranscript = Boolean(activeTrackId && state.tactics.trackTranscripts?.[activeTrackId]);
    const transcriptControlsHtml = (step.needsAudio || tracks.length)
      ? `<div class="stack-list" style="gap:6px;">
          <div class="row gap-6 wrap">
            <button class="btn sm cyan" id="tacShowTranscriptBtn" style="flex:1; justify-content:center;">
              ${hasTranscript ? "📜 نمایش / مخفی متن دوزبانه این صوت" : "📜 استخراج متن کامل دوزبانه این صوت (لمس کلمه ← تمرین)"}
            </button>
            ${hasTranscript ? `<button class="mini-btn" id="tacRegenTranscriptBtn" title="استخراج مجدد متن">🔄</button>` : ""}
          </div>
          <div id="tacTranscriptWrap" style="display:${cls.transcriptOpen && hasTranscript ? "block" : "none"};">
            ${hasTranscript ? renderTrackTranscriptHtml(activeTrackId, uTag) : ""}
          </div>
        </div>`
      : "";

    stage.innerHTML = `
      <div class="class-stepper" id="tacStepper">${stepperHtml}</div>
      <div class="class-step-card">
        <div class="row-between wrap gap-6">
          <strong style="font-size:14.5px; color:#f8fafc;">مرحله ${idx + 1} از ${cls.steps.length}: ${escapeHtml(step.title)}</strong>
          ${step.needsAudio ? `<span class="tag-pill">🎧 لیسنینگ ${escapeHtml(step.audioTrackHint || "")}</span>` : `<span class="tag-pill purple-tag">📖 Task تمرینی</span>`}
        </div>

        ${pageDataUrl ? `
          <div class="step-page-viewer" id="tacStepPageViewer">
            <img src="${pageDataUrl}" alt="صفحه ${pIdx + 1}" />
            <span class="step-zoom-badge">🔍 لمس برای بزرگ‌نمایی و چرخش صفحه ${pIdx + 1}</span>
          </div>` : ""}

        ${step.teachFa ? `
          <div class="teacher-teach-box">
            <h4>👨‍🏫 تدریس کامل و نکات این بخش:</h4>
            <div>${renderMd(step.teachFa)}</div>
          </div>` : ""}

        ${step.needsAudio ? `
          <div class="muted-xs" style="background:rgba(6,182,212,0.1); border:1px solid rgba(6,182,212,0.35); padding:8px 10px; border-radius:9px; color:#a5f3fc;">
            🎧 <b>فایل صوتی این بخش (${escapeHtml(step.audioTrackHint || "پلیر پایین")})</b> را گوش بده و فقط جواب‌های <b>همین بخش</b> را تایپ کن. هر وقت خواستی متن کامل دوزبانه را ببین و روی کلماتش بزن تا وارد تمرین‌های زمان‌دارت شوند!
          </div>` : ""}

        ${itemsHtml}

        <div class="setting-col" style="gap:5px;">
          <label class="muted-xs" style="color:#fde68a; font-weight:700;">✍️ ${escapeHtml(step.instructionsFa || "جواب‌های همین بخش را با شماره تایپ کن:")}</label>
          <textarea id="tacStepAnswerInput" class="class-answer-input" placeholder="مثال:&#10;1. ...&#10;2. ...&#10;3. ...">${escapeHtml(savedAns)}</textarea>
        </div>

        <div class="row-between wrap gap-8">
          <button class="btn green" id="tacCheckStepBtn" style="flex:1; justify-content:center;">${tacticsGradingStep ? "⏳ استاد در حال بررسی..." : "✅ بررسی جواب با استاد"}</button>
          ${idx < cls.steps.length - 1
            ? `<button class="btn ${isPassed ? "primary" : ""}" id="tacNextStepBtn">${isPassed ? "⏭ بخش بعدی ←" : "رد شدن به بعدی"}</button>`
            : `<button class="btn purple" id="tacFinishUnitBtn">🎉 اتمام یونیت و ساخت تمرین‌ها</button>`}
        </div>

        ${fb ? `
          <div class="step-feedback-box ${fb.passed ? "pass" : "retry"}">
            <div style="font-weight:800; margin-bottom:4px;">${fb.passed ? "✅ آفرین! این بخش تأیید شد" : "🟠 چند مورد نیاز به اصلاح دارد"} ${fb.scoreText ? `(${escapeHtml(fb.scoreText)})` : ""}</div>
            <div>${renderMd(fb.feedbackFa || "")}</div>
            ${fb.listeningTipFa ? `<div style="margin-top:6px; padding-top:6px; border-top:1px dashed rgba(255,255,255,0.2); font-size:12.5px;">👂 <b>نکته شنیداری:</b> ${renderMd(fb.listeningTipFa)}</div>` : ""}
          </div>` : ""}

        ${transcriptControlsHtml}
      </div>`;

    stage.querySelectorAll("#tacStepper .step-pill").forEach(btn => {
      btn.onclick = () => { cls.stepIdx = Number(btn.dataset.sidx); saveState(); renderTacticsClassStage(); };
    });
    const viewer = document.getElementById("tacStepPageViewer");
    if (viewer && pageDataUrl) viewer.onclick = () => openImageZoom(pageDataUrl);

    const ansEl = document.getElementById("tacStepAnswerInput");
    ansEl.oninput = () => { if (!cls.answers) cls.answers = {}; cls.answers[idx] = ansEl.value; };
    document.getElementById("tacCheckStepBtn").onclick = () => evaluateTacticsStep(idx, ansEl.value);

    const nextBtn = document.getElementById("tacNextStepBtn");
    if (nextBtn) nextBtn.onclick = () => { cls.stepIdx = Math.min(cls.steps.length - 1, idx + 1); saveState(); renderTacticsClassStage(); };

    const finBtn = document.getElementById("tacFinishUnitBtn");
    if (finBtn) finBtn.onclick = () => { markTacticsUnitDone(key, true); generateTacticsSpacedPractice(); };

    // Wire Transcript button & inside buttons
    const trBtn = document.getElementById("tacShowTranscriptBtn");
    if (trBtn) {
      trBtn.onclick = () => {
        const wrap = document.getElementById("tacTranscriptWrap");
        if (activeTrackId && state.tactics.trackTranscripts?.[activeTrackId]) {
          cls.transcriptOpen = !cls.transcriptOpen;
          if (wrap) wrap.style.display = cls.transcriptOpen ? "block" : "none";
          saveState();
        } else {
          cls.transcriptOpen = true;
          if (wrap) wrap.style.display = "block";
          fetchTrackBilingualTranscript(false);
        }
      };
    }
    const regenTr = document.getElementById("tacRegenTranscriptBtn");
    if (regenTr) {
      regenTr.onclick = () => {
        cls.transcriptOpen = true;
        const wrap = document.getElementById("tacTranscriptWrap");
        if (wrap) wrap.style.display = "block";
        fetchTrackBilingualTranscript(true);
      };
    }

    stage.querySelectorAll(".tr-speak-btn").forEach(b => {
      b.onclick = () => speakEnglish(b.dataset.en || "", 0.9);
    });
    stage.querySelectorAll(".tr-dict-btn").forEach(b => {
      b.onclick = () => {
        const en = b.dataset.en || "";
        const fa = b.dataset.fa || "";
        const added = addPracticeItem({
          deck: "tactics",
          kind: "dictation",
          unitKey: key,
          unitLabel: uTag,
          promptFa: "به صوت گوش بده و دقیقاً جمله‌ای که می‌شنوی را به انگلیسی تایپ کن:",
          sentenceEn: en,
          referenceEn: en,
          referenceFa: fa,
          tipFa: "استخراج‌شده از متن صوت کتاب"
        });
        saveState();
        updateTopBadges();
        renderTacticsHeader();
        showToast(added ? "🎙 این جمله به صف دیکته زمان‌دار اضافه شد!" : "این جمله قبلاً اضافه شده است");
      };
    });
    stage.querySelectorAll(".tr-add-expr-btn").forEach(b => {
      b.onclick = () => {
        const trData = state.tactics.trackTranscripts?.[activeTrackId];
        const ex = trData?.expressions?.[Number(b.dataset.ei)];
        if (!ex) return;
        const added = addPracticeItem({
          deck: "tactics",
          kind: "vocab_sentence",
          unitKey: key,
          unitLabel: uTag,
          promptFa: `این جمله را (با تمرکز روی اصطلاح «${ex.phrase}») به فارسی روان ترجمه کن:`,
          sentenceEn: ex.sentenceEn || ex.phrase,
          targetWord: ex.phrase,
          referenceFa: ex.translationFa || ex.meaningFa,
          tipFa: `معنی «${ex.phrase}»: ${ex.meaningFa}`
        });
        saveState();
        updateTopBadges();
        renderTacticsHeader();
        showToast(added ? `🎯 اصطلاح «${ex.phrase}» به تمرین زمان‌دار اضافه شد!` : "قبلاً اضافه شده است");
      };
    });
  }

  async function evaluateTacticsStep(stepIdx, rawAnswer) {
    if (tacticsGradingStep) return;
    const answer = String(rawAnswer || "").trim();
    if (!answer) { showToast("اول جواب‌های این بخش را تایپ کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }

    const key = getUnitKey();
    const cls = state.tactics.classes[key];
    const step = cls.steps[stepIdx];
    if (!cls.answers) cls.answers = {};
    cls.answers[stepIdx] = answer;
    saveState();

    const photos = state.tactics.photosMeta[key] || [];
    const pIdx = Math.max(0, Math.min(photos.length - 1, Number(step.pageIndex) || 0));
    const pageMeta = photos[pIdx];
    const pageDataUrl = pageMeta ? (tacticsPhotoDataCache.get(pageMeta.id) || await idbGet(`photo_${pageMeta.id}`)) : "";

    // Ensure the right audio blob is loaded from IndexedDB before grading a Listening step!
    let audioBlobForGrade = activeTrackBlob;
    if (step.needsAudio && !audioBlobForGrade) {
      const tracks = state.tactics.tracksMeta[key] || [];
      const selectedId = tacticsStepTrackSelect.value || tracks[Number(step.suggestedTrackIndex)]?.id || tracks[0]?.id;
      if (selectedId) {
        audioBlobForGrade = await idbGet(`audio_${selectedId}`);
        if (audioBlobForGrade) {
          activeTrackId = selectedId;
          activeTrackBlob = audioBlobForGrade;
        }
      }
    }

    tacticsGradingStep = true;
    const btn = document.getElementById("tacCheckStepBtn");
    if (btn) { btn.disabled = true; btn.textContent = step.needsAudio ? "🎧 استاد در حال شنیدن دقیق صوت..." : "⏳ در حال بررسی..."; }

    try {
      const parts = [];
      if (pageDataUrl) {
        const imgP = dataUrlToInlinePart(pageDataUrl);
        if (imgP) parts.push(imgP);
      }

      const hasAudio = Boolean(step.needsAudio && audioBlobForGrade && audioBlobForGrade.size < 16 * 1024 * 1024);
      if (hasAudio) {
        const b64 = await blobToBase64(audioBlobForGrade);
        parts.push({ inlineData: { mimeType: audioBlobForGrade.type || "audio/mpeg", data: b64 } });
      }

      const cachedTr = activeTrackId ? state.tactics.trackTranscripts?.[activeTrackId] : null;
      const cachedTrNote = (hasAudio && cachedTr?.segments?.length)
        ? "\nCached transcript (verify against audio):\n" + cachedTr.segments.map(s => (s.lines || []).map(l => l.en).join(" ")).join("\n").slice(0, 3000)
        : "";

      // CRITICAL: NEVER pass guessed modelGuide on audio steps so Gemini ALWAYS trusts the real MP3!
      const refLine = !step.needsAudio && step.modelGuide
        ? `Reference Guide (verify against page image): ${step.modelGuide}`
        : `CRITICAL: Determine the TRUE answers ONLY by carefully listening to the attached MP3 audio and inspecting the book page image!`;

      parts.push({
        text: `You are a highly accurate, fair, encouraging Persian English teacher grading a student's answers for "Tactics for Listening".
Current Section: "${step.title}"
Section Items: ${JSON.stringify(step.items || [])}
${refLine}${cachedTrNote}

Student's Typed Answers:
"""
${answer}
"""

STRICT ACCURACY & GRADING RULES (FOLLOW EVERY SINGLE ONE!):
1. **LISTEN & VERIFY FIRST ("verifiedAnswers")**:
   - ${hasAudio ? "Listen carefully to the ENTIRE attached MP3 audio from 0:00 to the end! Pay extreme attention to exact numbers/ordinals (e.g., 2nd vs 7th vs 11th, 3rd vs 11th vs 30th, 13th vs 30th, 14th vs 40th, 6th vs 5th), dates, times, True/False facts, and multiple-choice details." : "Inspect the attached book page image carefully (note: the photo may be rotated 90 degrees)."}
   - First fill "verifiedAnswers" with the exact TRUE answer for each numbered item in THIS section ONLY.
2. **PRE-SOLVED BOOK EXAMPLES (VERY IMPORTANT!)**:
   - Look closely at the book image: in Tactics for Listening, Item #1 is very often ALREADY circled, checked, or filled in as a printed example!
   - If Item #1 is already solved/circled as an example in the book AND the student skipped #1 (starting from #2), **DO NOT mark #1 as ❌ or missing!** Simply label #1 as "ℹ️ (مثال حل‌شده در کتاب)" and calculate the score strictly out of the remaining unsolved items!
   - If the student DID type #1 as well, grade it normally.
3. **FAIRNESS & MATH CONSISTENCY**:
   - Grade ONLY items belonging to "${step.title}" — never ask for another Task.
   - Accept reasonable formatting variations (e.g. "2nd" / "second" / "2", "August 3" / "8/3" / "Aug 3rd", "yes"/"y", "T"/"true", minor spelling/spacing differences).
   - Double-check that your "scoreText" (e.g., "3 از 3 درست") matches the EXACT count of ✅ vs ❌ in "feedbackFa"! Never say "3 از 3 درست" while showing a ❌!
   - Set "passed": true if >= 75% of graded items are correct.
4. Include 1-2 short sentences in "listeningTipFa" pointing out real pronunciation/connected-speech cues heard in the audio (or "" if non-audio).
5. Include 1-2 useful spoken sentences from this audio/task in "extractedSentences".

Return ONLY valid JSON:
{
  "verifiedAnswers": [
    { "num": "1", "isBookExample": true, "heardOrSeen": "6th (circled as example)", "correctAnswer": "6th" },
    { "num": "2", "isBookExample": false, "heardOrSeen": "what speaker actually said", "correctAnswer": "exact answer" }
  ],
  "passed": true,
  "scoreText": "3 از 3 درست",
  "feedbackFa": "گزارش دقیق شماره‌به‌شماره به فارسی با ✅ و ❌",
  "listeningTipFa": "...",
  "extractedSentences": [
    { "sentenceEn": "...", "translationFa": "..." }
  ]
}`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.1,
        maxOutputTokens: 2048,
        thinkingBudget: 0,
        preferAccurate: false,
        onStatus: s => { if (btn) btn.textContent = s; }
      });

      const res = parseJsonFlexible(text);
      if (!cls.feedbacks) cls.feedbacks = {};
      if (!cls.passedSteps) cls.passedSteps = {};
      cls.feedbacks[stepIdx] = {
        passed: Boolean(res.passed),
        scoreText: String(res.scoreText || ""),
        feedbackFa: String(res.feedbackFa || ""),
        listeningTipFa: String(res.listeningTipFa || "")
      };
      if (res.passed) cls.passedSteps[stepIdx] = true;

      if (Array.isArray(res.extractedSentences) && res.extractedSentences.length) {
        if (!Array.isArray(cls.dictationPool)) cls.dictationPool = [];
        for (const s of res.extractedSentences) if (s.sentenceEn) cls.dictationPool.push(s);
      }

      saveState();
      bumpStreak();
      showToast(res.passed ? "✅ عالی! این بخش تأیید شد — برو بخش بعدی!" : "🟠 چند نکته نیاز به اصلاح دارد — توضیحات استاد را ببین");
    } catch (err) {
      showToast(`❌ خطا در بررسی: ${err.message}`);
    } finally {
      tacticsGradingStep = false;
      renderTacticsClassStage();
    }
  }

  async function generateTacticsSpacedPractice() {
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    const key = getUnitKey();
    const vol = state.tactics.volume;
    const uNum = state.tactics.activeUnit;
    const uTitle = TACTICS_SYLLABUS[vol]?.[uNum - 1] || `Unit ${uNum}`;
    const uLabel = `Tactics ${vol.toUpperCase()} U${uNum}: ${uTitle}`;
    const cls = state.tactics.classes[key] || {};
    const bookVocab = getUnitVocabWords(vol, uNum);

    const btn = document.getElementById("genTacticsPracticeBtn");
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ در حال ساخت دیکته و تمرین جمله...";

    try {
      const parts = [];
      const photos = (state.tactics.photosMeta[key] || []).slice(0, 2);
      for (const p of photos) {
        const dUrl = tacticsPhotoDataCache.get(p.id) || await idbGet(`photo_${p.id}`);
        const inline = dataUrlToInlinePart(dUrl);
        if (inline) parts.push(inline);
      }
      if (activeTrackBlob && activeTrackBlob.size < 14 * 1024 * 1024) {
        const b64 = await blobToBase64(activeTrackBlob);
        parts.push({ inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: b64 } });
      }

      parts.push({
        text: `Create an interactive Spaced Practice deck for "Tactics for Listening (${uLabel})" (Student level: ${state.settings.level || "A2"}).

Unit Key Vocab: ${JSON.stringify((cls.unitKeyVocab || []).map(x => x.word).concat(bookVocab).slice(0, 20))}
Extra Sentences from Class: ${JSON.stringify(cls.dictationPool || [])}

Generate TWO types of interactive exercises:
1) "dictations" (5 items): Realistic, natural spoken American English sentences (6-13 words each) from this unit's topic/dialogues (with contractions like I'm, it's, don't, there's) for Audio Dictation practice.
2) "vocabSentences" (7 items): Important words/phrases from this unit embedded INSIDE a natural English sentence (NEVER bare isolated words!). The student will see the sentence with "targetWord" highlighted and translate it into natural Persian.

Return ONLY valid JSON:
{
  "dictations": [
    { "sentenceEn": "The magazines are next to the TV.", "referenceFa": "مجله‌ها کنار تلویزیون هستند.", "tipFa": "نکته تلفظی/شنیداری کوتاه فارسی" }
  ],
  "vocabSentences": [
    { "targetWord": "bookcase", "sentenceEn": "There is a green plant on top of the bookcase.", "referenceFa": "یک گلدان سبز بالای قفسه کتاب هست.", "tipFa": "معنی bookcase: قفسه کتاب / کتابخانه" }
  ]
}`
      });

      const { text } = await callGeminiSmart({ parts, jsonMode: true, temperature: 0.25, maxOutputTokens: 12000 });
      const parsed = parseJsonFlexible(text);

      let added = 0;
      for (const d of (parsed.dictations || [])) {
        if (!d.sentenceEn) continue;
        if (addPracticeItem({
          deck: "tactics",
          kind: "dictation",
          unitKey: key,
          unitLabel: uLabel,
          promptFa: "به صوت گوش بده و دقیقاً جمله‌ای که می‌شنوی را به انگلیسی تایپ کن:",
          sentenceEn: d.sentenceEn,
          referenceEn: d.sentenceEn,
          referenceFa: d.referenceFa || "",
          tipFa: d.tipFa || ""
        })) added++;
      }

      for (const v of (parsed.vocabSentences || [])) {
        if (!v.sentenceEn) continue;
        if (addPracticeItem({
          deck: "tactics",
          kind: "vocab_sentence",
          unitKey: key,
          unitLabel: uLabel,
          promptFa: `این جمله را (با تمرکز روی «${v.targetWord || "لغت هایلایت‌شده"}») به فارسی روان ترجمه کن:`,
          sentenceEn: v.sentenceEn,
          targetWord: v.targetWord || "",
          referenceFa: v.referenceFa || "",
          tipFa: v.tipFa || ""
        })) added++;
      }

      markTacticsUnitDone(key, true);
      saveState();
      updateTopBadges();
      renderTacticsHeader();
      showToast(`✅ ${added} تمرین تعاملی (دیکته صوتی + ترجمه جمله) به دسته Tactics اضافه شد!`);
    } catch (err) {
      showToast(`❌ خطا در ساخت تمرین‌ها: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.textContent = orig;
    }
  }
  document.getElementById("genTacticsPracticeBtn").onclick = generateTacticsSpacedPractice;

  // ====== Back-of-Book Unit Vocabulary Photo -> Spaced Practice Deck ======
  document.getElementById("uploadBackVocabBtn").onclick = () => document.getElementById("backVocabPhotoInput").click();
  document.getElementById("backVocabPhotoInput").onchange = async e => {
    const files = Array.from(e.target.files || []).sort((a, b) => naturalSort(a.name, b.name));
    e.target.value = "";
    if (!files.length) return;
    backVocabTempDataUrls = [];
    const strip = document.getElementById("backVocabThumbs");
    strip.innerHTML = "";
    for (let i = 0; i < files.length; i++) {
      try {
        const dUrl = await compressImageFile(files[i], 1400);
        backVocabTempDataUrls.push(dUrl);
        const div = document.createElement("div");
        div.className = "photo-thumb-item";
        div.innerHTML = `<img src="${dUrl}" alt="لغات ${i + 1}" /><span class="photo-thumb-lbl">عکس ${i + 1}</span>`;
        div.onclick = () => openImageZoom(dUrl);
        strip.appendChild(div);
      } catch (_) {}
    }
    document.getElementById("extractBackVocabBtn").style.display = backVocabTempDataUrls.length ? "inline-flex" : "none";
    showToast(`📷 ${backVocabTempDataUrls.length} عکس آماده است — حالا دکمه استخراج کلمات را بزن!`);
  };

  function renderBackVocabSavedResult() {
    const box = document.getElementById("backVocabResultBox");
    const list = state.tactics.unitBackVocab?.[getUnitKey()] || [];
    if (!list.length) { box.innerHTML = ""; return; }
    const uTag = `Tactics_${state.tactics.volume.toUpperCase()}_U${state.tactics.activeUnit}`;
    box.innerHTML = `
      <div class="row-between wrap gap-6" style="margin-bottom:6px;">
        <span style="font-size:12.5px; font-weight:700; color:#6ee7b7;">✅ ${list.length} لغت/اصطلاح از پشت کتاب استخراج و وارد تمرین‌های زمان‌دار شدند:</span>
        <button class="mini-btn" id="reAddBackVocabBtn">➕ افزودن مجدد همه به تمرین</button>
      </div>
      <div class="stack-list" style="gap:6px;">
        ${list.map((v, i) => `
          <div class="bv-item">
            <div class="bv-head">
              <span class="bv-word">${escapeHtml(v.word || "")}</span>
              <div class="row gap-6">
                <button class="mini-btn bv-speak-btn" data-w="${escapeHtml(v.word || "")}">🔊 کلمه</button>
                <button class="mini-btn bv-speak-sent-btn" data-s="${escapeHtml(v.sentenceEn || "")}">🔊 جمله</button>
              </div>
            </div>
            <div style="font-size:12.5px; color:#93c5fd;">${escapeHtml(v.meaningFa || "")}</div>
            <div class="bv-sent">${buildTappableHtml(v.sentenceEn || "", "tactics", uTag)}</div>
            <div class="bv-fa">${escapeHtml(v.referenceFa || "")}</div>
          </div>`).join("")}
      </div>`;
    box.querySelectorAll(".bv-speak-btn").forEach(b => { b.onclick = () => speakEnglish(b.dataset.w, 0.85); });
    box.querySelectorAll(".bv-speak-sent-btn").forEach(b => { b.onclick = () => speakEnglish(b.dataset.s, 0.9); });
    const reBtn = document.getElementById("reAddBackVocabBtn");
    if (reBtn) {
      reBtn.onclick = () => {
        const key = getUnitKey();
        const uLabel = `Tactics ${state.tactics.volume.toUpperCase()} U${state.tactics.activeUnit} (پشت کتاب)`;
        let n = 0;
        for (const v of list) {
          if (addPracticeItem({
            deck: "tactics",
            kind: "vocab_sentence",
            unitKey: key,
            unitLabel: uLabel,
            promptFa: `این جمله را (با تمرکز روی «${v.word}») به فارسی روان ترجمه کن:`,
            sentenceEn: v.sentenceEn,
            targetWord: v.word,
            referenceFa: v.referenceFa,
            tipFa: `معنی «${v.word}»: ${v.meaningFa}`
          })) n++;
        }
        saveState();
        updateTopBadges();
        renderTacticsHeader();
        showToast(n ? `🎯 ${n} تمرین اضافه شد!` : "همه این کلمات قبلاً در صف تمرین هستند");
      };
    }
  }

  document.getElementById("extractBackVocabBtn").onclick = async () => {
    if (!backVocabTempDataUrls.length) { showToast("اول عکس لیست کلمات پشت کتاب را انتخاب کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    const key = getUnitKey();
    const vol = state.tactics.volume;
    const uNum = state.tactics.activeUnit;
    const uTitle = TACTICS_SYLLABUS[vol]?.[uNum - 1] || `Unit ${uNum}`;
    const uLabel = `Tactics ${vol.toUpperCase()} U${uNum} (پشت کتاب)`;

    const btn = document.getElementById("extractBackVocabBtn");
    const box = document.getElementById("backVocabResultBox");
    btn.disabled = true;
    box.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner" style="margin:6px auto;"></div><div id="bvLoadSt" class="muted-xs" style="color:#ddd6fe;">در حال خواندن تک‌تک کلمات Unit ${uNum} از عکس پشت کتاب و ساخت جملات تمرینی...</div></div>`;

    try {
      const parts = backVocabTempDataUrls.map(d => dataUrlToInlinePart(d)).filter(Boolean);
      parts.push({
        text: `Look at the attached photo(s) of the Vocabulary List / Index from the back of "Tactics for Listening (${vol.toUpperCase()})".
NOTE: The photo may contain multiple units — extract EVERY SINGLE word and expression listed specifically under **Unit ${uNum} (${uTitle})**! (If the photo shows only a single list without unit numbers, extract EVERY word/phrase visible in the photo.)

DO NOT SKIP ANY WORD OR PHRASE FROM UNIT ${uNum}!
For EACH word/phrase, generate:
- "word": exact English word or phrase from the list
- "meaningFa": concise, accurate Persian meaning
- "sentenceEn": a natural, practical everyday English sentence (7-14 words, level ${state.settings.level || "A2"}) that clearly uses that exact word/phrase
- "referenceFa": natural, fluent Persian translation of "sentenceEn"

Return ONLY valid JSON:
{
  "words": [
    {
      "word": "birthday",
      "meaningFa": "تولد",
      "sentenceEn": "My sister's birthday is on June eleventh.",
      "referenceFa": "تولد خواهرم یازدهم ژوئن است."
    }
  ]
}`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.2,
        maxOutputTokens: 16384,
        onStatus: s => { const el = document.getElementById("bvLoadSt"); if (el) el.textContent = s; }
      });

      const parsed = parseJsonFlexible(text);
      const words = Array.isArray(parsed.words) ? parsed.words : (Array.isArray(parsed.items) ? parsed.items : []);
      if (!words.length) throw new Error("کلمه‌ای برای این یونیت در عکس پیدا نشد — مطمئن شو شماره یونیت درست انتخاب شده");

      state.tactics.unitBackVocab[key] = words;
      let added = 0;
      for (const v of words) {
        if (!v.word || !v.sentenceEn) continue;
        if (addPracticeItem({
          deck: "tactics",
          kind: "vocab_sentence",
          unitKey: key,
          unitLabel: uLabel,
          promptFa: `این جمله را (با تمرکز روی «${v.word}») به فارسی روان ترجمه کن:`,
          sentenceEn: v.sentenceEn,
          targetWord: v.word,
          referenceFa: v.referenceFa || v.meaningFa || "",
          tipFa: `معنی «${v.word}»: ${v.meaningFa || ""}`
        })) added++;
      }

      saveState();
      bumpStreak();
      updateTopBadges();
      renderTacticsHeader();
      renderBackVocabSavedResult();
      showToast(`✅ ${words.length} لغت پشت کتاب استخراج و ${added} تمرین زمان‌دار ساخته شد!`);
    } catch (err) {
      box.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ خطا: ${escapeHtml(err.message)}</div>`;
      showToast(`❌ ${err.message}`);
    } finally {
      btn.disabled = false;
    }
  };

  // Pencil-Solved Vocabulary Worksheet Checker
  document.getElementById("uploadWorksheetBtn").onclick = () => document.getElementById("worksheetPhotoInput").click();
  document.getElementById("worksheetPhotoInput").onchange = async e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    worksheetTempDataUrl = await compressImageFile(f, 1300);
    const img = document.getElementById("worksheetPreviewImg");
    img.src = worksheetTempDataUrl;
    img.onclick = () => openImageZoom(worksheetTempDataUrl);
    document.getElementById("worksheetPreviewWrap").style.display = "block";
    showToast("📷 عکس Worksheet آماده بررسی است — دکمه بررسی را بزن");
  };

  function renderWorksheetSavedResult() {
    const box = document.getElementById("worksheetResultBox");
    const saved = state.tactics.worksheetResults?.[getUnitKey()];
    if (!saved) { box.innerHTML = ""; return; }
    const corrHtml = (saved.corrections || []).map(c =>
      `<div class="ai-section-card" style="border-color:${c.isCorrect ? "rgba(16,185,129,0.45)" : "rgba(239,68,68,0.45)"};">
        <div style="font-weight:700; color:${c.isCorrect ? "#6ee7b7" : "#fca5a5"};">${c.isCorrect ? "✅" : "❌"} ${escapeHtml(c.item || "")}</div>
        <div class="muted-xs">نوشته تو: <code style="direction:ltr;">${escapeHtml(c.studentAnswer || "-")}</code> • جواب درست: <code style="direction:ltr;color:#6ee7b7;">${escapeHtml(c.correctAnswer || "")}</code></div>
        ${c.explanationFa ? `<div style="font-size:12.5px; margin-top:3px;">${escapeHtml(c.explanationFa)}</div>` : ""}
      </div>`
    ).join("");
    box.innerHTML = `<div class="ai-section-card"><h4>✏️ نتیجه تصحیح Worksheet</h4><p style="font-size:13px;">${renderMd(saved.summaryFa || "")}</p></div>${corrHtml}`;
  }

  document.getElementById("checkWorksheetBtn").onclick = async () => {
    if (!worksheetTempDataUrl) { showToast("اول عکس Worksheet حل‌شده را انتخاب کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    const box = document.getElementById("worksheetResultBox");
    box.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner" style="margin:6px auto;"></div><div class="muted-xs">در حال خواندن جواب‌های مدادی و تصحیح...</div></div>`;
    try {
      const parts = [
        dataUrlToInlinePart(worksheetTempDataUrl),
        {
          text: `Check the student's handwritten pencil answers on this Tactics for Listening Vocabulary Worksheet.
For Part 1 (word search), confirm if it looks completed; for Part 2 (fill-in-the-blanks / multiple choice), check EVERY numbered item carefully!
Return ONLY valid JSON:
{
  "summaryFa": "ارزیابی کلی به فارسی",
  "corrections": [
    { "item": "Part 2 - #1", "studentAnswer": "...", "correctAnswer": "...", "isCorrect": true, "explanationFa": "..." }
  ]
}`
        }
      ];
      const { text } = await callGeminiSmart({ parts, jsonMode: true, temperature: 0.15 });
      const parsed = parseJsonFlexible(text);
      state.tactics.worksheetResults[getUnitKey()] = parsed;
      saveState();
      renderWorksheetSavedResult();
      showToast("✅ Worksheet تصحیح شد!");
    } catch (err) {
      box.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">خطا: ${escapeHtml(err.message)}</div>`;
    }
  };

  // Tactics Unit Exam & Weekly 4-Unit Mastery Exam
  const unitExamModal = document.getElementById("unitExamModal");
  const unitExamBody = document.getElementById("unitExamBody");

  function openExamModal(mode = "unit") {
    currentExamMode = mode;
    const vol = state.tactics.volume;
    const uNum = state.tactics.activeUnit;
    if (mode === "weekly") {
      const recent = (state.tactics.completedOrder || []).slice(-4);
      const uKeys = recent.length ? recent : [getUnitKey()];
      currentExamKey = `weekly_${uKeys.join("_")}`;
      document.getElementById("examModalTitle").textContent = `🏆 آزمون جامع هفته (${uKeys.length} یونیت اخیر)`;
      document.getElementById("examModalSub").textContent = "ترکیب لغت در جمله، درک شنیداری و گرامر از ۴ یونیت اخیر";
    } else {
      currentExamKey = getUnitKey();
      const uTitle = TACTICS_SYLLABUS[vol]?.[uNum - 1] || `Unit ${uNum}`;
      document.getElementById("examModalTitle").textContent = `📝 آزمون Unit ${uNum}: ${uTitle}`;
      document.getElementById("examModalSub").textContent = "۸ سوال ترکیبی (لغت در جمله، درک مکالمه، تله شنیداری)";
    }
    unitExamModal.classList.add("open");
    currentExamData = state.tactics.exams[currentExamKey] || null;
    currentExamSelections = {};
    currentExamSubmitted = false;
    if (currentExamData?.questions?.length) renderUnitExamUI();
    else generateTacticsExam(false);
  }

  document.getElementById("openUnitExamBtn").onclick = () => openExamModal("unit");
  document.getElementById("openWeeklyExamBtn").onclick = () => openExamModal("weekly");
  document.getElementById("closeUnitExamBtn").onclick = () => unitExamModal.classList.remove("open");
  unitExamModal.onclick = e => { if (e.target === unitExamModal) unitExamModal.classList.remove("open"); };
  document.getElementById("regenUnitExamBtn").onclick = () => generateTacticsExam(true);

  async function generateTacticsExam(forceNew = false) {
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); unitExamModal.classList.remove("open"); openSettingsModal(); return; }
    if (!forceNew && state.tactics.exams[currentExamKey]?.questions?.length) {
      currentExamData = state.tactics.exams[currentExamKey];
      renderUnitExamUI();
      return;
    }

    unitExamBody.innerHTML = `<div class="ai-section-card" style="text-align:center; padding:24px;"><div class="spinner" style="margin:8px auto;"></div><div id="examLoadSt" class="muted-xs" style="color:#c4b5fd;">در حال طراحی آزمون...</div></div>`;
    try {
      const vol = state.tactics.volume;
      let scopeDesc = "";
      let vocabPool = [];
      if (currentExamMode === "weekly") {
        const recent = (state.tactics.completedOrder || []).slice(-4);
        const list = recent.length ? recent : [getUnitKey()];
        scopeDesc = list.map(k => {
          const [v, n] = k.split("_");
          vocabPool.push(...getUnitVocabWords(v, Number(n)));
          const c = state.tactics.classes[k];
          if (c?.unitKeyVocab) vocabPool.push(...c.unitKeyVocab.map(x => x.word));
          return `${v.toUpperCase()} Unit ${n}: ${TACTICS_SYLLABUS[v]?.[Number(n) - 1] || ""}`;
        }).join(" | ");
      } else {
        const n = state.tactics.activeUnit;
        scopeDesc = `${vol.toUpperCase()} Unit ${n}: ${TACTICS_SYLLABUS[vol]?.[n - 1] || ""}`;
        vocabPool.push(...getUnitVocabWords(vol, n));
        const c = state.tactics.classes[getUnitKey()];
        if (c?.unitKeyVocab) vocabPool.push(...c.unitKeyVocab.map(x => x.word));
      }

      const qCount = currentExamMode === "weekly" ? 10 : 8;
      const prompt = `Create a ${qCount}-question English mastery exam (student level: ${state.settings.level || "A2"}) for Tactics for Listening: ${scopeDesc}.
Vocabulary pool: ${JSON.stringify([...new Set(vocabPool)].slice(0, 35))}

Mix: vocabulary in natural sentence context, short listening comprehension (include "listenText" for TTS playback), and practical responses.
Return ONLY valid JSON:
{
  "questions": [
    {
      "category": "لغت در جمله",
      "listenText": "",
      "question": "صورت سوال",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanationFa": "توضیح کوتاه فارسی"
    }
  ]
}`;

      const { text } = await callGeminiSmart({
        prompt,
        jsonMode: true,
        temperature: 0.3,
        onStatus: s => { const el = document.getElementById("examLoadSt"); if (el) el.textContent = s; }
      });
      const parsed = parseJsonFlexible(text);
      if (!parsed.questions?.length) throw new Error("آزمون ساخته نشد");
      currentExamData = parsed;
      currentExamSelections = {};
      currentExamSubmitted = false;
      state.tactics.exams[currentExamKey] = parsed;
      saveState();
      renderUnitExamUI();
    } catch (err) {
      unitExamBody.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">خطا: ${escapeHtml(err.message)}</div>`;
    }
  }

  function renderUnitExamUI() {
    const qs = currentExamData?.questions || [];
    let html = "";
    if (currentExamSubmitted) {
      let ok = 0;
      qs.forEach((q, i) => { if (currentExamSelections[i] === q.correctIndex) ok++; });
      const pct = Math.round((ok / qs.length) * 100);
      html += `<div class="exam-banner ${pct >= 75 ? "pass" : "fail"}"><div style="font-size:15px; font-weight:800;">${pct >= 75 ? "🎉 عالی! آزمون را با موفقیت زدی" : "🟠 نیاز به مرور بیشتر"} — نمره: ${ok} از ${qs.length} (${pct}%)</div></div>`;
    }

    qs.forEach((q, qi) => {
      const picked = currentExamSelections[qi];
      html += `<div class="quiz-q-card">
        <div class="row-between wrap gap-6">
          <span class="tag-pill">${escapeHtml(q.category || "سوال")}</span>
          ${q.listenText ? `<button class="mini-btn exam-speak-btn" data-qi="${qi}">🔊 پخش صوت سوال</button>` : ""}
        </div>
        <div class="quiz-q-txt">${qi + 1}. ${renderMd(q.question)}</div>
        ${(q.options || []).map((opt, oi) => {
          let cls = "quiz-opt";
          if (!currentExamSubmitted && picked === oi) cls += " selected";
          if (currentExamSubmitted) {
            if (oi === q.correctIndex) cls += " correct";
            else if (picked === oi) cls += " wrong";
          }
          return `<div class="${cls}" data-qi="${qi}" data-oi="${oi}"><b>${oi + 1})</b> <span>${escapeHtml(opt)}</span></div>`;
        }).join("")}
        ${currentExamSubmitted && q.explanationFa ? `<div class="quiz-exp">💡 ${renderMd(q.explanationFa)}</div>` : ""}
      </div>`;
    });

    if (!currentExamSubmitted) html += `<button class="btn primary full" id="submitUnitExamBtn" style="padding:11px; margin-top:6px;">✅ ثبت و تصحیح آزمون</button>`;
    unitExamBody.innerHTML = html;

    unitExamBody.querySelectorAll(".exam-speak-btn").forEach(btn => {
      btn.onclick = () => speakEnglish(qs[Number(btn.dataset.qi)]?.listenText || "", 0.88);
    });
    if (!currentExamSubmitted) {
      unitExamBody.querySelectorAll(".quiz-opt").forEach(el => {
        el.onclick = () => { currentExamSelections[Number(el.dataset.qi)] = Number(el.dataset.oi); renderUnitExamUI(); };
      });
      document.getElementById("submitUnitExamBtn").onclick = () => {
        if (Object.keys(currentExamSelections).length < qs.length) { showToast(`به همه ${qs.length} سوال پاسخ بده`); return; }
        currentExamSubmitted = true;
        let ok = 0;
        qs.forEach((q, i) => { if (currentExamSelections[i] === q.correctIndex) ok++; });
        state.tactics.examScores[currentExamKey] = Math.round((ok / qs.length) * 100);
        if (currentExamMode === "unit") markTacticsUnitDone(currentExamKey, true);
        saveState();
        renderUnitExamUI();
        unitExamBody.scrollTop = 0;
      };
    }
  }

  document.getElementById("toggleUnitsGridBtn").onclick = () => { unitsGrid.style.display = unitsGrid.style.display === "none" ? "grid" : "none"; };
  tacticsVolumeSelect.onchange = () => { state.tactics.volume = tacticsVolumeSelect.value; state.tactics.activeUnit = 1; selectTacticsUnit(1); };
  document.getElementById("openUnitTutorToggleBtn").onclick = () => {
    const p = document.getElementById("unitTutorPanel");
    p.style.display = p.style.display === "none" ? "flex" : "none";
  };

  function renderUnitChat() {
    const feed = document.getElementById("unitChatFeed");
    const hist = state.tactics.chats[getUnitKey()] || [];
    if (!hist.length) {
      feed.innerHTML = `<div class="chat-msg assistant">سلام! استاد خصوصی این یونیت Tactics هستم. هر جمله‌ای توی صوت نامفهوم بود یا سوالی از صفحه کتاب داشتی همین‌جا بپرس.</div>`;
      return;
    }
    const uTag = `Tactics_${state.tactics.volume.toUpperCase()}_U${state.tactics.activeUnit}`;
    feed.innerHTML = hist.map(m => `<div class="chat-msg ${m.role}">${renderSmartChatText(m.text, "tactics", uTag)}</div>`).join("");
    feed.scrollTop = feed.scrollHeight;
  }

  async function sendUnitChat(customPrompt = null) {
    const input = document.getElementById("unitChatInput");
    const msg = (customPrompt !== null ? customPrompt : input.value).trim();
    if (!msg) return;
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    if (customPrompt === null) input.value = "";
    const key = getUnitKey();
    if (!state.tactics.chats[key]) state.tactics.chats[key] = [];
    state.tactics.chats[key].push({ role: "user", text: msg });
    renderUnitChat();

    const feed = document.getElementById("unitChatFeed");
    const loader = document.createElement("div");
    loader.className = "chat-msg assistant";
    loader.textContent = "استاد در حال پاسخ‌گویی...";
    feed.appendChild(loader);
    feed.scrollTop = feed.scrollHeight;

    try {
      const parts = [];
      const cachedTr = activeTrackId ? state.tactics.trackTranscripts?.[activeTrackId] : null;
      const wantsTranscriptOnly = /متن کامل|دوزبانه/.test(msg);

      // Instant 0-second reply if user asks for bilingual transcript and we already extracted it!
      if (cachedTr && wantsTranscriptOnly && Array.isArray(cachedTr.segments) && cachedTr.segments.length) {
        const formatted = cachedTr.segments.map(seg => {
          const head = seg.title ? `**${seg.title}**\n` : "";
          const body = (seg.lines || []).map(l => `${l.speaker ? l.speaker + ": " : ""}${l.en}\n(${l.fa})`).join("\n");
          return head + body;
        }).join("\n\n");
        state.tactics.chats[key].push({ role: "assistant", text: formatted });
        saveState();
        renderUnitChat();
        return;
      }

      const needsRawAudio = !cachedTr || /تله|اتصال|تلفظ|لهجه|تند|شنید/.test(msg);
      if (needsRawAudio && activeTrackBlob && activeTrackBlob.size < 14 * 1024 * 1024) {
        loader.textContent = "⏳ در حال ارسال فایل صوتی به استاد...";
        const b64 = await blobToBase64(activeTrackBlob);
        parts.push({ inlineData: { mimeType: activeTrackBlob.type || "audio/mpeg", data: b64 } });
      }
      const vol = state.tactics.volume;
      const uNum = state.tactics.activeUnit;
      const uTitle = TACTICS_SYLLABUS[vol]?.[uNum - 1] || "";
      const trContext = cachedTr
        ? "\nCached audio transcript:\n" + (cachedTr.segments || []).map(s => (s.lines || []).map(l => `${l.speaker || ""}: ${l.en}`).join("\n")).join("\n").slice(0, 5000)
        : "";
      parts.push({
        text: `You are an encouraging Persian English Listening Coach for Tactics for Listening (${vol.toUpperCase()} Unit ${uNum}: ${uTitle}, level: ${state.settings.level || "A2"}).${trContext}
Student question: "${msg}"
Reply concisely in warm Persian, keeping English words/transcript snippets in English.`
      });
      const { text } = await callGeminiSmart({
        parts,
        temperature: 0.35,
        maxOutputTokens: 4096,
        onStatus: s => { loader.textContent = s; }
      });
      state.tactics.chats[key].push({ role: "assistant", text });
      if (state.tactics.chats[key].length > 24) state.tactics.chats[key] = state.tactics.chats[key].slice(-24);
      saveState();
      renderUnitChat();
    } catch (err) {
      loader.textContent = `⚠️ خطا: ${err.message}`;
    }
  }
  document.getElementById("unitChatSendBtn").onclick = () => sendUnitChat();
  document.querySelectorAll(".unit-chip").forEach(b => { b.onclick = () => sendUnitChat(b.dataset.prompt); });
  document.getElementById("clearUnitChatBtn").onclick = () => { state.tactics.chats[getUnitKey()] = []; saveState(); renderUnitChat(); };


  // =========================================================================
  // MODULE 2: BASIC GRAMMAR IN USE (113 UNITS) — INTERACTIVE CLASSROOM
  // =========================================================================
  const grammarUnitSelect = document.getElementById("grammarUnitSelect");
  const grammarUnitsGrid = document.getElementById("grammarUnitsGrid");

  function getGrammarKey(u = state.grammar.activeUnit) {
    return String(Math.max(1, Math.min(113, Number(u) || 1)));
  }

  function countGrammarPracticeForUnit(uKey) {
    return (state.practice || []).filter(p => p.deck === "grammar" && p.unitKey === `grammar_${uKey}` && !p.archived).length;
  }

  function initGrammarSelectorOnce() {
    if (grammarUnitSelect.options.length === 113) return;
    grammarUnitSelect.innerHTML = BASIC_GRAMMAR_SYLLABUS.map((t, i) =>
      `<option value="${i + 1}">Unit ${i + 1}: ${escapeHtml(t)}</option>`
    ).join("");
  }

  function renderGrammarHeader() {
    initGrammarSelectorOnce();
    const uNum = Math.max(1, Math.min(113, Number(state.grammar.activeUnit) || 1));
    const uKey = String(uNum);
    grammarUnitSelect.value = uKey;

    const doneCnt = Object.keys(state.grammar.completed || {}).filter(k => state.grammar.completed[k]).length;
    const pct = Math.round((doneCnt / 113) * 100);
    document.getElementById("grammarProgressLabel").textContent = `${doneCnt} از 113 یونیت تکمیل‌شده`;
    document.getElementById("grammarProgressPct").textContent = `${pct}%`;
    document.getElementById("grammarProgressFill").style.width = `${pct}%`;

    document.getElementById("activeGrammarBadge").textContent = `Unit ${uNum} / 113`;
    document.getElementById("activeGrammarTitle").textContent = BASIC_GRAMMAR_SYLLABUS[uNum - 1] || `Unit ${uNum}`;
    const isDone = Boolean(state.grammar.completed[uKey]);
    document.getElementById("activeGrammarDonePill").style.display = isDone ? "inline-flex" : "none";
    document.getElementById("toggleGrammarDoneBtn").textContent = isDone ? "✅ تکمیل‌شده" : "✓ اتمام یونیت";
    document.getElementById("activeGrammarPracticePill").textContent = `🎯 ${countGrammarPracticeForUnit(uKey)} تمرین`;

    if (grammarUnitsGrid.style.display !== "none") renderGrammarUnitsGrid();
  }

  function renderGrammarUnitsGrid() {
    const cur = Number(state.grammar.activeUnit) || 1;
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= 113; i++) {
      const done = Boolean(state.grammar.completed[String(i)]);
      const tile = document.createElement("div");
      tile.className = "g-unit-tile" + (i === cur ? " active" : "") + (done ? " done" : "");
      tile.innerHTML = `<div class="g-unit-num">${done ? "✅" : ""} U${i}</div><div class="g-unit-name">${escapeHtml(BASIC_GRAMMAR_SYLLABUS[i - 1] || "")}</div>`;
      tile.onclick = () => { selectGrammarUnit(i); grammarUnitsGrid.style.display = "none"; };
      frag.appendChild(tile);
    }
    grammarUnitsGrid.innerHTML = "";
    grammarUnitsGrid.appendChild(frag);
  }

  async function selectGrammarUnit(uNum) {
    state.grammar.activeUnit = Math.max(1, Math.min(113, Number(uNum) || 1));
    saveState();
    renderGrammarHeader();
    await loadGrammarPhotos();
    renderGrammarClassStage();
    renderGrammarChat();
  }

  async function renderGrammarView() {
    renderGrammarHeader();
    await loadGrammarPhotos();
    renderGrammarClassStage();
    renderGrammarChat();
  }

  grammarUnitSelect.onchange = () => selectGrammarUnit(Number(grammarUnitSelect.value));
  document.getElementById("prevGrammarUnitBtn").onclick = () => selectGrammarUnit((Number(state.grammar.activeUnit) || 1) - 1);
  document.getElementById("nextGrammarUnitBtn").onclick = () => selectGrammarUnit((Number(state.grammar.activeUnit) || 1) + 1);
  document.getElementById("toggleGrammarGridBtn").onclick = () => {
    const show = grammarUnitsGrid.style.display === "none";
    grammarUnitsGrid.style.display = show ? "grid" : "none";
    if (show) renderGrammarUnitsGrid();
  };
  document.getElementById("toggleGrammarDoneBtn").onclick = () => {
    const k = getGrammarKey();
    if (state.grammar.completed[k]) delete state.grammar.completed[k];
    else { state.grammar.completed[k] = true; bumpStreak(); }
    saveState();
    renderGrammarHeader();
  };

  async function loadGrammarPhotos() {
    const k = getGrammarKey();
    const photos = state.grammar.photosMeta[k] || [];
    document.getElementById("grammarPhotosCnt").textContent = photos.length;
    document.getElementById("clearGrammarPhotosBtn").style.display = photos.length ? "inline-flex" : "none";

    const thumbsEl = document.getElementById("grammarPhotoThumbs");
    thumbsEl.innerHTML = "";
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      let dUrl = grammarPhotoDataCache.get(p.id);
      if (!dUrl) {
        dUrl = await idbGet(`gphoto_${p.id}`);
        if (dUrl) grammarPhotoDataCache.set(p.id, dUrl);
      }
      if (!dUrl) continue;
      const box = document.createElement("div");
      box.className = "photo-thumb-item";
      box.innerHTML = `<img src="${dUrl}" alt="صفحه ${i + 1}" /><span class="photo-thumb-lbl">${i === 0 ? "صفحه درس" : (i === 1 ? "Exercises" : `صفحه ${i + 1}`)}</span><button class="photo-thumb-del" title="حذف">✕</button>`;
      box.onclick = e => { if (!e.target.closest(".photo-thumb-del")) openImageZoom(dUrl); };
      box.querySelector(".photo-thumb-del").onclick = async e => {
        e.stopPropagation();
        await idbDelete(`gphoto_${p.id}`);
        grammarPhotoDataCache.delete(p.id);
        state.grammar.photosMeta[k] = (state.grammar.photosMeta[k] || []).filter(x => x.id !== p.id);
        saveState();
        await loadGrammarPhotos();
        renderGrammarClassStage();
      };
      thumbsEl.appendChild(box);
    }
  }

  document.getElementById("addGrammarPhotosBtn").onclick = () => document.getElementById("grammarPhotoInput").click();
  document.getElementById("grammarPhotoInput").onchange = async e => {
    const files = Array.from(e.target.files || []).sort((a, b) => naturalSort(a.name, b.name));
    e.target.value = "";
    if (!files.length) return;
    const k = getGrammarKey();
    if (!state.grammar.photosMeta[k]) state.grammar.photosMeta[k] = [];
    showToast("در حال ذخیره اسکرین‌شات‌های درس گرامر...");
    for (const f of files) {
      try {
        const dUrl = await compressImageFile(f, 1300);
        const id = "gph_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
        await idbPut(`gphoto_${id}`, dUrl);
        grammarPhotoDataCache.set(id, dUrl);
        state.grammar.photosMeta[k].push({ id, name: f.name });
      } catch (_) {}
    }
    saveState();
    await loadGrammarPhotos();
    renderGrammarClassStage();
    showToast(`📷 ${files.length} عکس ذخیره شد — حالا دکمه تدریس و ساخت تمرین را بزن!`);
  };

  document.getElementById("clearGrammarPhotosBtn").onclick = async () => {
    const k = getGrammarKey();
    for (const p of (state.grammar.photosMeta[k] || [])) {
      await idbDelete(`gphoto_${p.id}`);
      grammarPhotoDataCache.delete(p.id);
    }
    state.grammar.photosMeta[k] = [];
    saveState();
    await loadGrammarPhotos();
    renderGrammarClassStage();
  };

  async function buildGrammarInteractiveClass() {
    if (grammarBuildingClass) return;
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    const k = getGrammarKey();
    const uNum = Number(k);
    const uTitle = BASIC_GRAMMAR_SYLLABUS[uNum - 1] || `Unit ${uNum}`;
    const photos = state.grammar.photosMeta[k] || [];

    const stage = document.getElementById("grammarClassStage");
    grammarBuildingClass = true;
    const btn = document.getElementById("buildGrammarClassBtn");
    btn.disabled = true;
    stage.innerHTML = `<div class="ai-section-card" style="text-align:center;"><div class="spinner" style="margin:6px auto;"></div><div id="graBuildSt" class="muted-xs" style="color:#ddd6fe;">در حال خواندن کامل کل صفحه درس یونیت ${uNum} (تمام بخش‌ها، جدول‌ها و نکات) + تمام Exercises...</div></div>`;

    try {
      const parts = [];
      for (let i = 0; i < photos.length; i++) {
        const dUrl = grammarPhotoDataCache.get(photos[i].id) || await idbGet(`gphoto_${photos[i].id}`);
        if (dUrl) {
          grammarPhotoDataCache.set(photos[i].id, dUrl);
          parts.push({ text: `[Grammar Unit Page ${i + 1} (pageIndex=${i})]` });
          const inline = dataUrlToInlinePart(dUrl);
          if (inline) parts.push(inline);
        }
      }

      parts.push({
        text: `You are an expert, thorough Persian English grammar teacher teaching "Basic Grammar in Use — Unit ${uNum}: ${uTitle}".
${photos.length ? "Carefully read BOTH the ENTIRE left-hand lesson explanation page (ALL sections A, B, C, D..., EVERY table, EVERY speech bubble, EVERY 'We say...' / 'Compare' / 'Note' box, and ALL example sentences) AND EVERY exercise on the right-hand Exercises page (" + uNum + ".1, " + uNum + ".2, ...)." : "No screenshot attached, so teach Unit " + uNum + " (" + uTitle + ") completely like Murphy's full lesson page and create 5 thorough interactive exercises."}

CRITICAL REQUIREMENTS:
1. **TEACH 100% OF THE ENTIRE LESSON PAGE ("lessonSections") — DO NOT SUMMARIZE OR SKIP ANYTHING!**
   - Cover EVERY lettered section on the lesson page (Section A, Section B, Section C, Section D, etc.).
   - If a section has a grammar table (Affirmative / Negative / Short forms / Questions / Spelling / Word Order), include it inside "tables" with exact headers & rows!
   - Include ALL key example sentences and dialogue speech bubbles from that section in "examples" with natural Persian translations.
   - Include EVERY special note or rule printed on the page (like "We say it's hot/warm/cold...", "that's = that is / there's = there is / here's = here is", exceptions, etc.) in "specialNotesFa".
   - Add a clear "persianTrapFa" for each section explaining the mistake Persian speakers typically make.

2. **EXTRACT EVERY SINGLE EXERCISE AS ITS OWN SEPARATE STEP ("exercises")!**
   - Extract ${uNum}.1, ${uNum}.2, ${uNum}.3, ${uNum}.4, ${uNum}.5, ${uNum}.6 (every exercise printed on the page) in order. NEVER skip or merge two exercises!

Return ONLY valid JSON:
{
  "lessonOverviewFa": "یک خلاصه ۲ خطی از هدف کل این یونیت به فارسی",
  "lessonSections": [
    {
      "heading": "بخش A — معرفی و کاربرد اصلی",
      "explainFa": "توضیح کامل، روان و جامع تمام نکات این بخش به فارسی...",
      "tables": [
        {
          "title": "جدول Affirmative & Negative (شکل کامل و کوتاه)",
          "headers": ["Subject", "Affirmative (Short)", "Negative (Short)"],
          "rows": [
            ["I", "am (I'm)", "am not (I'm not)"],
            ["he / she / it", "is (he's)", "is not (he's not / he isn't)"]
          ]
        }
      ],
      "examples": [
        { "en": "I'm tired, but I'm not hungry.", "fa": "خسته‌ام، ولی گرسنه نیستم." }
      ],
      "specialNotesFa": [
        "برای آب‌وهوا، دما و تاریکی همیشه از It is استفاده می‌کنیم (مثلاً It's sunny today)."
      ],
      "persianTrapFa": "اشتباه رایج فارسی‌زبان‌ها..."
    }
  ],
  "exercises": [
    {
      "code": "${uNum}.1",
      "title": "${uNum}.1 Write the short form...",
      "pageIndex": 1,
      "needsImage": false,
      "instructionsFa": "جواب ۲ تا ۶ را با شماره تایپ کن...",
      "items": ["1. she is -> she's (مثال)", "2. they are -> ..."],
      "answerKey": "2. they're, ..."
    }
  ]
}`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.2,
        maxOutputTokens: 16384,
        onStatus: s => { const el = document.getElementById("graBuildSt"); if (el) el.textContent = s; }
      });

      const parsed = parseJsonFlexible(text);
      const lessonSections = Array.isArray(parsed.lessonSections) ? parsed.lessonSections : [];
      const exercises = Array.isArray(parsed.exercises) ? parsed.exercises : [];
      if (!lessonSections.length && !exercises.length) throw new Error("محتوای درس استخراج نشد — دوباره تلاش کن");

      state.grammar.classes[k] = {
        lessonOverviewFa: String(parsed.lessonOverviewFa || ""),
        lessonSections,
        exercises,
        stepIdx: 0,
        passedSteps: {},
        answers: {},
        feedbacks: {},
        mistakes: []
      };
      saveState();
      bumpStreak();
      renderGrammarClassStage();
      showToast(`✅ تدریس کامل کل صفحه (${lessonSections.length} بخش) + ${exercises.length} تمرین آماده شد!`);
    } catch (err) {
      stage.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ خطا: ${escapeHtml(err.message)}</div>`;
      showToast(`❌ ${err.message}`);
    } finally {
      grammarBuildingClass = false;
      btn.disabled = false;
    }
  }
  document.getElementById("buildGrammarClassBtn").onclick = buildGrammarInteractiveClass;

  function renderGrammarClassStage() {
    const stage = document.getElementById("grammarClassStage");
    const k = getGrammarKey();
    const cls = state.grammar.classes[k];
    const photos = state.grammar.photosMeta[k] || [];

    if (!cls || (!cls.lessonSections?.length && !cls.exercises?.length)) {
      stage.innerHTML = `<div class="muted-xs" style="text-align:center; padding:8px; line-height:1.8;">اسکرین‌شات ۲ صفحه این یونیت (درس + Exercises) را بالا انتخاب کن و دکمه <b>«🚀 تدریس کامل درس + ساخت تمرین‌های تعاملی»</b> را بزن (یا حتی بدون عکس هم می‌توانی مستقیماً تدریس را بسازی).</div>`;
      return;
    }

    const totalSteps = 1 + (cls.exercises?.length || 0);
    const idx = Math.max(0, Math.min(totalSteps - 1, Number(cls.stepIdx) || 0));
    cls.stepIdx = idx;

    let stepperHtml = `<button class="step-pill ${idx === 0 ? "active" : ""} ${cls.passedSteps?.[0] ? "done" : ""}" data-gidx="0">📖 تدریس درس</button>`;
    (cls.exercises || []).forEach((ex, ei) => {
      const sIdx = ei + 1;
      const done = Boolean(cls.passedSteps?.[sIdx]);
      stepperHtml += `<button class="step-pill ${idx === sIdx ? "active" : ""} ${done ? "done" : ""}" data-gidx="${sIdx}">${done ? "✅" : "✍️"} ${escapeHtml(ex.code || `تمرین ${sIdx}`)}</button>`;
    });

    if (idx === 0) {
      const p0Url = photos[0] ? grammarPhotoDataCache.get(photos[0].id) : "";
      const gTag = `Grammar_U${k}`;
      const secsHtml = (cls.lessonSections || []).map(sec => {
        const tablesHtml = (Array.isArray(sec.tables) ? sec.tables : []).map(tb => `
          <div style="margin-top:4px;">
            ${tb.title ? `<div class="muted-xs" style="color:#c4b5fd; font-weight:700; margin-bottom:4px;">📊 ${escapeHtml(tb.title)}</div>` : ""}
            <div class="grammar-table-wrap">
              <table class="grammar-table">
                ${Array.isArray(tb.headers) && tb.headers.length ? `<thead><tr>${tb.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>` : ""}
                <tbody>
                  ${(Array.isArray(tb.rows) ? tb.rows : []).map(row => `<tr>${(Array.isArray(row) ? row : [row]).map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>`).join("");

        const notesHtml = (Array.isArray(sec.specialNotesFa) && sec.specialNotesFa.length)
          ? `<div class="grammar-note-box">📌 <b>نکات و کادرهای صفحه:</b><br>${sec.specialNotesFa.map(n => `• ${renderMd(n)}`).join("<br>")}</div>`
          : "";

        return `
        <div class="grammar-sec-card">
          <div class="grammar-sec-head">${escapeHtml(sec.heading || "")}</div>
          <div style="font-size:13px; line-height:1.9; color:#e2e8f0;">${renderMd(sec.explainFa || "")}</div>
          ${tablesHtml}
          ${Array.isArray(sec.examples) && sec.examples.length ? `
            <div class="grammar-ex-list">
              ${sec.examples.map(ex => `
                <div class="grammar-ex-item">
                  <div class="row-between gap-6">
                    <span class="grammar-ex-en">${buildTappableHtml(ex.en || "", "tactics", gTag)}</span>
                    <button class="mini-btn gra-speak-ex" data-en="${escapeHtml(ex.en || "")}">🔊</button>
                  </div>
                  <span class="grammar-ex-fa">${escapeHtml(ex.fa || "")}</span>
                </div>`).join("")}
            </div>` : ""}
          ${notesHtml}
          ${sec.persianTrapFa ? `<div style="font-size:12px; color:#fde68a; background:rgba(245,158,11,0.1); padding:6px 9px; border-radius:7px; margin-top:4px;">⚠️ <b>تله رایج فارسی‌زبان‌ها:</b> ${renderMd(sec.persianTrapFa)}</div>` : ""}
        </div>`;
      }).join("");

      stage.innerHTML = `
        <div class="class-stepper" id="graStepper">${stepperHtml}</div>
        <div class="class-step-card">
          ${p0Url ? `<div class="step-page-viewer" id="graLessonImgViewer"><img src="${p0Url}" alt="صفحه درس" /><span class="step-zoom-badge">🔍 لمس برای بزرگ‌نمایی و چرخش صفحه درس</span></div>` : ""}
          ${cls.lessonOverviewFa ? `<div class="teacher-teach-box"><h4>📘 هدف کل این یونیت:</h4><div>${renderMd(cls.lessonOverviewFa)}</div></div>` : ""}
          ${secsHtml}
          ${cls.exercises?.length ? `<button class="btn primary full" id="graStartExBtn" style="padding:11px;">✍️ کل صفحه درس را یاد گرفتم! شروع تمرین اول (${escapeHtml(cls.exercises[0].code || "1.1")}) ←</button>` : ""}
        </div>`;

      const v0 = document.getElementById("graLessonImgViewer");
      if (v0 && p0Url) v0.onclick = () => openImageZoom(p0Url);
      stage.querySelectorAll(".gra-speak-ex").forEach(b => { b.onclick = () => speakEnglish(b.dataset.en, 0.9); });
      const stBtn = document.getElementById("graStartExBtn");
      if (stBtn) stBtn.onclick = () => { cls.passedSteps[0] = true; cls.stepIdx = 1; saveState(); renderGrammarClassStage(); };
    } else {
      const exIdx = idx - 1;
      const ex = cls.exercises[exIdx];
      const isPassed = Boolean(cls.passedSteps?.[idx]);
      const savedAns = cls.answers?.[idx] || "";
      const fb = cls.feedbacks?.[idx] || null;
      const pIdx = Math.max(0, Math.min(photos.length - 1, Number(ex.pageIndex ?? (photos.length > 1 ? 1 : 0))));
      const exImgUrl = photos[pIdx] ? grammarPhotoDataCache.get(photos[pIdx].id) : "";

      stage.innerHTML = `
        <div class="class-stepper" id="graStepper">${stepperHtml}</div>
        <div class="class-step-card">
          <div class="row-between wrap gap-6">
            <strong style="font-size:14px; color:#f8fafc; direction:ltr; text-align:left;">${escapeHtml(ex.title || ex.code)}</strong>
            ${ex.needsImage ? `<span class="tag-pill">🖼️ تمرین تصویری</span>` : `<span class="tag-pill purple-tag">✍️ تمرین تایپی</span>`}
          </div>

          ${exImgUrl ? `
            <div class="step-page-viewer" id="graExImgViewer">
              <img src="${exImgUrl}" alt="صفحه تمرین" />
              <span class="step-zoom-badge">🔍 لمس برای بزرگ‌نمایی صفحه Exercises</span>
            </div>` : ""}

          ${Array.isArray(ex.items) && ex.items.length ? `<div class="step-items-box">${ex.items.map(it => `<div class="step-item-line">${escapeHtml(it)}</div>`).join("")}</div>` : ""}

          <div class="setting-col" style="gap:5px;">
            <label class="muted-xs" style="color:#fde68a; font-weight:700;">✍️ ${escapeHtml(ex.instructionsFa || "جواب هر شماره را به انگلیسی تایپ کن:")}</label>
            <textarea id="graExAnswerInput" class="class-answer-input" placeholder="مثال:&#10;2. they're&#10;3. it isn't&#10;4. that's">${escapeHtml(savedAns)}</textarea>
          </div>

          <div class="row-between wrap gap-8">
            <button class="btn green" id="graCheckExBtn" style="flex:1; justify-content:center;">${grammarGradingStep ? "⏳ در حال تصحیح..." : "✅ بررسی با استاد"}</button>
            ${idx < totalSteps - 1
              ? `<button class="btn ${isPassed ? "primary" : ""}" id="graNextExBtn">${isPassed ? "⏭ تمرین بعدی ←" : "رد شدن به بعدی"}</button>`
              : `<button class="btn purple" id="graFinishUnitBtn">🎉 اتمام یونیت و ساخت تمرین‌های مرور</button>`}
          </div>

          ${fb ? `
            <div class="step-feedback-box ${fb.passed ? "pass" : "retry"}">
              <div style="font-weight:800; margin-bottom:4px;">${fb.passed ? "✅ عالی! این تمرین تأیید شد" : "🟠 چند مورد غلط داشت — توضیحش را ببین"} ${fb.scoreText ? `(${escapeHtml(fb.scoreText)})` : ""}</div>
              <div>${renderMd(fb.feedbackFa || "")}</div>
            </div>` : ""}
        </div>`;

      const vEx = document.getElementById("graExImgViewer");
      if (vEx && exImgUrl) vEx.onclick = () => openImageZoom(exImgUrl);
      const ansEl = document.getElementById("graExAnswerInput");
      ansEl.oninput = () => { if (!cls.answers) cls.answers = {}; cls.answers[idx] = ansEl.value; };
      document.getElementById("graCheckExBtn").onclick = () => evaluateGrammarExercise(idx, ansEl.value);
      const nextB = document.getElementById("graNextExBtn");
      if (nextB) nextB.onclick = () => { cls.stepIdx = idx + 1; saveState(); renderGrammarClassStage(); };
      const finB = document.getElementById("graFinishUnitBtn");
      if (finB) finB.onclick = () => { state.grammar.completed[k] = true; saveState(); renderGrammarHeader(); generateGrammarSpacedPractice(); };
    }

    stage.querySelectorAll("#graStepper .step-pill").forEach(btn => {
      btn.onclick = () => { cls.stepIdx = Number(btn.dataset.gidx); saveState(); renderGrammarClassStage(); };
    });
  }

  async function evaluateGrammarExercise(stepIdx, rawAnswer) {
    if (grammarGradingStep) return;
    const answer = String(rawAnswer || "").trim();
    if (!answer) { showToast("اول جواب‌هایت را تایپ کن"); return; }
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }

    const k = getGrammarKey();
    const cls = state.grammar.classes[k];
    const ex = cls.exercises[stepIdx - 1];
    if (!cls.answers) cls.answers = {};
    cls.answers[stepIdx] = answer;
    saveState();

    const shouldAttachImg = Boolean(ex.needsImage || !(Array.isArray(ex.items) && ex.items.length));
    const photos = state.grammar.photosMeta[k] || [];
    const pIdx = Math.max(0, Math.min(photos.length - 1, Number(ex.pageIndex ?? (photos.length > 1 ? 1 : 0))));
    const exImgUrl = (shouldAttachImg && photos[pIdx])
      ? (grammarPhotoDataCache.get(photos[pIdx].id) || await idbGet(`gphoto_${photos[pIdx].id}`))
      : "";

    grammarGradingStep = true;
    const btn = document.getElementById("graCheckExBtn");
    if (btn) { btn.disabled = true; btn.textContent = "⏳ استاد در حال تصحیح..."; }

    try {
      const parts = [];
      if (exImgUrl) {
        const imgP = dataUrlToInlinePart(exImgUrl);
        if (imgP) parts.push(imgP);
      }
      parts.push({
        text: `You are a friendly Persian English grammar teacher checking a student's typed answers for "Basic Grammar in Use — Unit ${k}: ${BASIC_GRAMMAR_SYLLABUS[Number(k) - 1] || ""}".
Exercise: "${ex.title || ex.code}"
Items: ${JSON.stringify(ex.items || [])}
Reference Key: ${ex.answerKey || "(use the attached screenshot)"}

Student's Answers:
"""
${answer}
"""

RULES:
1. Accept ALL grammatically valid equivalents (e.g., "he's not" AND "he isn't", valid personal true sentences for open-ended exercises). Also NEVER mark Item #1 as ❌ if it is already printed as a solved example in the book and the student started from #2!
2. For picture exercises, inspect the attached screenshot to verify each numbered picture!
3. Give crisp item-by-item feedback in warm Persian (✅ / ❌ + reason). Set "passed": true if >= 75% correct.
4. List real grammar mistakes in "mistakeNotes".

Return ONLY valid JSON:
{ "passed": true, "scoreText": "5 از 5 درست", "feedbackFa": "...", "mistakeNotes": [] }`
      });

      const { text } = await callGeminiSmart({
        parts,
        jsonMode: true,
        temperature: 0.1,
        maxOutputTokens: 3072,
        thinkingBudget: 256,
        preferAccurate: true,
        onStatus: s => { if (btn) btn.textContent = s; }
      });
      const res = parseJsonFlexible(text);
      if (!cls.answers) cls.answers = {};
      if (!cls.feedbacks) cls.feedbacks = {};
      if (!cls.passedSteps) cls.passedSteps = {};
      if (!Array.isArray(cls.mistakes)) cls.mistakes = [];

      cls.answers[stepIdx] = answer;
      cls.feedbacks[stepIdx] = {
        passed: Boolean(res.passed),
        scoreText: String(res.scoreText || ""),
        feedbackFa: String(res.feedbackFa || "")
      };
      if (res.passed) cls.passedSteps[stepIdx] = true;
      if (Array.isArray(res.mistakeNotes)) cls.mistakes.push(...res.mistakeNotes);

      saveState();
      bumpStreak();
      showToast(res.passed ? "✅ آفرین! تمرین گرامر تأیید شد" : "🟠 چند غلط ریز داشت — توضیحات استاد را ببین");
    } catch (err) {
      showToast(`❌ خطا در تصحیح: ${err.message}`);
    } finally {
      grammarGradingStep = false;
      renderGrammarClassStage();
    }
  }

  async function generateGrammarSpacedPractice() {
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    const k = getGrammarKey();
    const uNum = Number(k);
    const uTitle = BASIC_GRAMMAR_SYLLABUS[uNum - 1] || `Unit ${uNum}`;
    const uLabel = `Grammar U${uNum}: ${uTitle}`;
    const cls = state.grammar.classes[k] || {};

    const btn = document.getElementById("genGrammarPracticeBtn");
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ در حال ساخت تمرین‌های مرور گرامر...";

    try {
      const prompt = `Create 6 active spaced-repetition grammar drills for "Basic Grammar in Use — Unit ${uNum}: ${uTitle}" (Student level: ${state.settings.level || "A2"}).
Student's past mistakes in this unit: ${JSON.stringify(cls.mistakes || [])}

Generate TWO categories:
1) "fixes" (3 items): A realistic English sentence with ONE subtle grammar error from Unit ${uNum} for the student to fix.
2) "builds" (3 items): A clear Persian prompt asking the student to write the correct English sentence using Unit ${uNum}'s grammar rule.

Return ONLY valid JSON:
{
  "fixes": [
    { "faultyEn": "My sister and I am at home.", "referenceEn": "My sister and I are at home.", "tipFa": "برای فاعل جمع از are استفاده می‌کنیم." }
  ],
  "builds": [
    { "promptFa": "این جمله را با گرامر این درس به انگلیسی بنویس: «هوا امروز آفتابیه ولی گرم نیست.»", "referenceEn": "It's sunny today, but it isn't warm.", "tipFa": "برای آب‌وهوا همیشه از فاعل It استفاده می‌کنیم." }
  ]
}`;

      const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.25, maxOutputTokens: 8192 });
      const parsed = parseJsonFlexible(text);

      let added = 0;
      for (const fx of (parsed.fixes || [])) {
        if (!fx.faultyEn || !fx.referenceEn) continue;
        if (addPracticeItem({
          deck: "grammar",
          kind: "grammar_fix",
          unitKey: `grammar_${k}`,
          unitLabel: uLabel,
          promptFa: "غلط گرامری این جمله را پیدا کن و شکل درستش را به انگلیسی بنویس:",
          faultyEn: fx.faultyEn,
          referenceEn: fx.referenceEn,
          tipFa: fx.tipFa || ""
        })) added++;
      }

      for (const bd of (parsed.builds || [])) {
        if (!bd.promptFa || !bd.referenceEn) continue;
        if (addPracticeItem({
          deck: "grammar",
          kind: "grammar_build",
          unitKey: `grammar_${k}`,
          unitLabel: uLabel,
          promptFa: bd.promptFa,
          referenceEn: bd.referenceEn,
          tipFa: bd.tipFa || ""
        })) added++;
      }

      state.grammar.completed[k] = true;
      bumpStreak();
      saveState();
      updateTopBadges();
      renderGrammarHeader();
      showToast(`✅ ${added} تمرین فعال به دسته «📘 تمرین‌های گرامر» اضافه شد!`);
    } catch (err) {
      showToast(`❌ خطا: ${err.message}`);
    } finally {
      btn.disabled = false;
      btn.textContent = orig;
    }
  }
  document.getElementById("genGrammarPracticeBtn").onclick = generateGrammarSpacedPractice;

  document.getElementById("openGrammarTutorToggleBtn").onclick = () => {
    const p = document.getElementById("grammarTutorPanel");
    p.style.display = p.style.display === "none" ? "flex" : "none";
  };

  function renderGrammarChat() {
    const feed = document.getElementById("grammarChatFeed");
    const hist = state.grammar.chats[getGrammarKey()] || [];
    if (!hist.length) {
      feed.innerHTML = `<div class="chat-msg assistant">سلام! هر جای قوانین این یونیت گرامر برات مبهم بود یا مثال بیشتری خواستی همین‌جا بپرس تا خیلی ساده توضیح بدم.</div>`;
      return;
    }
    const gTag = `Grammar_U${getGrammarKey()}`;
    feed.innerHTML = hist.map(m => `<div class="chat-msg ${m.role}">${renderSmartChatText(m.text, "tactics", gTag)}</div>`).join("");
    feed.scrollTop = feed.scrollHeight;
  }

  async function sendGrammarChat(customPrompt = null) {
    const input = document.getElementById("grammarChatInput");
    const msg = (customPrompt !== null ? customPrompt : input.value).trim();
    if (!msg) return;
    if (!getGeminiKeyList().length) { showToast("کلید API را در تنظیمات ⚙️ وارد کن"); openSettingsModal(); return; }
    if (customPrompt === null) input.value = "";
    const k = getGrammarKey();
    if (!state.grammar.chats[k]) state.grammar.chats[k] = [];
    state.grammar.chats[k].push({ role: "user", text: msg });
    renderGrammarChat();

    const feed = document.getElementById("grammarChatFeed");
    const loader = document.createElement("div");
    loader.className = "chat-msg assistant";
    loader.textContent = "استاد گرامر در حال نوشتن...";
    feed.appendChild(loader);
    feed.scrollTop = feed.scrollHeight;

    try {
      const uTitle = BASIC_GRAMMAR_SYLLABUS[Number(k) - 1] || "";
      const prompt = `You are a friendly Persian English grammar tutor teaching Basic Grammar in Use — Unit ${k}: ${uTitle}.
Student asks: "${msg}"
Reply concisely in warm Persian with crystal-clear English examples.`;
      const { text } = await callGeminiSmart({ prompt, temperature: 0.35, maxOutputTokens: 4096, onStatus: s => { loader.textContent = s; } });
      state.grammar.chats[k].push({ role: "assistant", text });
      if (state.grammar.chats[k].length > 24) state.grammar.chats[k] = state.grammar.chats[k].slice(-24);
      saveState();
      renderGrammarChat();
    } catch (err) {
      loader.textContent = `⚠️ خطا: ${err.message}`;
    }
  }
  document.getElementById("grammarChatSendBtn").onclick = () => sendGrammarChat();
  document.querySelectorAll(".grammar-chip").forEach(b => { b.onclick = () => sendGrammarChat(b.dataset.prompt); });
  document.getElementById("clearGrammarChatBtn").onclick = () => { state.grammar.chats[getGrammarKey()] = []; saveState(); renderGrammarChat(); };


  // =========================================================================
  // MODULE 3: INTERACTIVE SPACED PRACTICE STUDIO (SM-2 — TACTICS vs GRAMMAR)
  // =========================================================================
  function previewSrsDays(item, rate) {
    const reps = Number(item.reps || 0);
    const iv = Number(item.intervalDays || 0);
    const ease = Number(item.ease || 2.3);
    if (rate === "again") return 1;
    if (rate === "hard") return reps === 0 ? 2 : Math.max(2, Math.round(iv * 1.2));
    if (rate === "good") return reps === 0 ? 4 : (reps === 1 ? 7 : Math.max(4, Math.round(iv * ease)));
    if (rate === "easy") return reps === 0 ? 10 : Math.max(10, Math.round(iv * ease * 1.5));
    return 1;
  }

  function applyPracticeSrs(item, rate) {
    const today = todayISO();
    if (rate === "archive") {
      item.archived = true;
      saveState();
      updateTopBadges();
      return;
    }
    const nextDays = previewSrsDays(item, rate);
    const ease = Number(item.ease || 2.3);
    if (rate === "again") { item.reps = 0; item.ease = Math.max(1.3, Math.round((ease - 0.2) * 100) / 100); }
    else if (rate === "hard") { item.reps = (item.reps || 0) + 1; item.ease = Math.max(1.3, Math.round((ease - 0.15) * 100) / 100); }
    else if (rate === "good") { item.reps = (item.reps || 0) + 1; }
    else if (rate === "easy") { item.reps = (item.reps || 0) + 1; item.ease = Math.min(3.0, Math.round((ease + 0.15) * 100) / 100); }
    item.intervalDays = nextDays;
    item.dueDate = addCalendarDays(today, nextDays);

    if (state.stats.todayPracticeDate !== today) {
      state.stats.todayPracticeDate = today;
      state.stats.todayPracticeCount = 0;
    }
    state.stats.todayPracticeCount = (state.stats.todayPracticeCount || 0) + 1;
    bumpStreak();
    saveState();
    updateTopBadges();
  }

  function highlightWordInSentence(sentence, targetWord) {
    const safe = escapeHtml(sentence || "");
    const tw = String(targetWord || "").trim();
    if (!tw) return safe;
    const escRe = tw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escRe})`, "ig"), `<mark class="target-hl">$1</mark>`);
  }

  function buildDictationDiffHtml(expected, typed) {
    const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9'\s]/g, "").trim().split(/\s+/).filter(Boolean);
    const expRaw = String(expected || "").trim().split(/\s+/).filter(Boolean);
    const typedSet = norm(typed);
    let matches = 0, ti = 0;
    const html = expRaw.map(origWord => {
      const clean = origWord.toLowerCase().replace(/[^a-z0-9']/g, "");
      if (!clean) return `<span>${escapeHtml(origWord)}</span>`;
      const lookIdx = typedSet.indexOf(clean, Math.max(0, ti - 1));
      if (lookIdx !== -1 && lookIdx <= ti + 3) {
        matches++;
        ti = lookIdx + 1;
        return `<span class="diff-ok">${escapeHtml(origWord)}</span>`;
      }
      return `<span class="diff-miss">${escapeHtml(origWord)}</span>`;
    }).join(" ");
    const pct = expRaw.length ? Math.round((matches / expRaw.length) * 100) : 0;
    return { html, pct };
  }

  function getPracticeKindBadge(kind) {
    if (kind === "dictation") return { cls: "dictation", label: "🎙 دیکته صوتی" };
    if (kind === "vocab_sentence") return { cls: "vocab_sentence", label: "💬 ترجمه لغت در جمله" };
    if (kind === "grammar_fix") return { cls: "grammar_fix", label: "🔧 اصلاح غلط گرامری" };
    return { cls: "grammar_build", label: "✍️ ساخت جمله گرامری" };
  }

  document.querySelectorAll("#practiceDeckSwitcher .deck-tab").forEach(btn => {
    btn.onclick = () => {
      activePracticeDeck = btn.dataset.deck;
      activePracticeSubFilter = "all";
      practicePinnedId = "";
      practiceRevealedId = "";
      practiceEvalResult = null;
      renderPracticeView();
    };
  });

  document.getElementById("practiceFreeReviewChk").onchange = e => {
    practiceFreeReview = e.target.checked;
    practicePinnedId = "";
    renderPracticeCardStage();
  };

  function renderPracticeView() {
    updateTopBadges();
    document.querySelectorAll("#practiceDeckSwitcher .deck-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.deck === activePracticeDeck);
    });
    const isBank = activePracticeDeck === "bank";
    document.getElementById("practiceQueueWrap").style.display = isBank ? "none" : "flex";
    document.getElementById("practiceBankWrap").style.display = isBank ? "flex" : "none";

    if (isBank) {
      renderPracticeBankList();
      renderAnkiList();
      return;
    }

    const subFiltersEl = document.getElementById("practiceSubFilters");
    const opts = activePracticeDeck === "tactics"
      ? [{ k: "all", l: "همه" }, { k: "dictation", l: "🎙 دیکته صوتی" }, { k: "vocab_sentence", l: "💬 ترجمه جمله" }]
      : [{ k: "all", l: "همه" }, { k: "grammar_fix", l: "🔧 اصلاح غلط" }, { k: "grammar_build", l: "✍️ ساخت جمله" }];
    subFiltersEl.innerHTML = opts.map(o => `<button class="pill-tab ${activePracticeSubFilter === o.k ? "active" : ""}" data-sf="${o.k}">${o.l}</button>`).join("");
    subFiltersEl.querySelectorAll(".pill-tab").forEach(b => {
      b.onclick = () => {
        activePracticeSubFilter = b.dataset.sf;
        practicePinnedId = "";
        practiceRevealedId = "";
        practiceEvalResult = null;
        renderPracticeView();
      };
    });

    document.getElementById("practiceFreeReviewChk").checked = practiceFreeReview;
    renderPracticeCardStage();
  }

  function renderPracticeCardStage() {
    const stage = document.getElementById("practiceCardStage");
    let queue = getDuePracticeItems(activePracticeDeck, activePracticeSubFilter, practiceFreeReview);
    let item = null;
    if (practicePinnedId) {
      item = (state.practice || []).find(p => p.id === practicePinnedId) || null;
      if (item && !queue.some(q => q.id === item.id)) queue = [item, ...queue];
    }
    if (!item) item = queue[0] || null;

    if (!item) {
      const totalInDeck = (state.practice || []).filter(p => p.deck === activePracticeDeck && !p.archived).length;
      const deckName = activePracticeDeck === "tactics" ? "🎧 Tactics" : "📘 گرامر";
      stage.innerHTML = `
        <div class="sp-card" style="text-align:center; padding:26px 16px; align-items:center;">
          <div style="font-size:34px;">${totalInDeck ? "🎉" : (activePracticeDeck === "tactics" ? "🎧" : "📘")}</div>
          <h3 style="font-size:15.5px;">${totalInDeck ? `آفرین! تمام تمرین‌های سررسیدشده دسته ${deckName} انجام شدند` : `هنوز تمرینی در دسته ${deckName} ساخته نشده`}</h3>
          <p class="muted-sm" style="line-height:1.85;">
            ${totalInDeck
              ? "اگر باز هم حوصله مرور اضافه داری، تیک «مرور آزاد» بالا را بزن."
              : (activePracticeDeck === "tactics"
                ? "برو به تب Tactics، یک یونیت را بخوان و دکمه «⚡ ساخت تمرین‌های زمان‌بندی‌شده» را بزن تا دیکته صوتی و تمرین ترجمه جمله اینجا بیاید."
                : "برو به تب گرامر، یک یونیت Basic Grammar in Use را بخوان و دکمه «⚡ ساخت تمرین‌های زمان‌بندی‌شده» را بزن تا تمرین‌های اصلاح و ساخت جمله اینجا بیاید.")}
          </p>
          ${totalInDeck
            ? `<button class="btn primary" id="spEnableFreeBtn">🔄 مرور آزاد تمرین‌های آینده</button>`
            : `<button class="btn purple" id="spGoBookBtn">${activePracticeDeck === "tactics" ? "🎧 رفتن به کلاس Tactics" : "📘 رفتن به کلاس گرامر"}</button>`}
        </div>`;
      const fb = document.getElementById("spEnableFreeBtn");
      if (fb) fb.onclick = () => { practiceFreeReview = true; renderPracticeView(); };
      const gb = document.getElementById("spGoBookBtn");
      if (gb) gb.onclick = () => switchMainView(activePracticeDeck === "tactics" ? "viewTactics" : "viewGrammar");
      return;
    }

    const kb = getPracticeKindBadge(item.kind);
    const isRevealed = practiceRevealedId === item.id;
    const ev = practiceEvalResult && practiceEvalResult.id === item.id ? practiceEvalResult : null;
    const isPersianInput = item.kind === "vocab_sentence";

    const dAgain = previewSrsDays(item, "again");
    const dHard = previewSrsDays(item, "hard");
    const dGood = previewSrsDays(item, "good");
    const dEasy = previewSrsDays(item, "easy");

    let promptBodyHtml = "";
    if (item.kind === "dictation") {
      promptBodyHtml = `
        <div class="sp-prompt-fa">🎙 <b>دیکته صوتی:</b> به صوت گوش بده و دقیقاً جمله‌ای که می‌شنوی را به انگلیسی تایپ کن.</div>
        <div class="dictation-play-panel">
          <button class="btn primary" id="spPlayNormalBtn" style="padding:10px 18px; font-size:14px;">🔊 پخش صوت</button>
          <button class="btn cyan" id="spPlaySlowBtn" style="padding:10px 14px;">🐢 آهسته (0.75x)</button>
        </div>`;
    } else if (item.kind === "vocab_sentence") {
      promptBodyHtml = `
        <div class="sp-prompt-fa">${escapeHtml(item.promptFa || "این جمله را به فارسی روان ترجمه کن:")}</div>
        <div class="sp-sentence-box">
          ${highlightWordInSentence(item.sentenceEn, item.targetWord)}
          <div style="margin-top:8px; display:flex; gap:6px; flex-wrap:wrap;">
            <button class="mini-btn" id="spSpeakSentBtn">🔊 تلفظ جمله</button>
            ${item.targetWord ? `<button class="mini-btn" id="spSpeakTargetBtn">🔊 تلفظ «${escapeHtml(item.targetWord)}»</button>` : ""}
          </div>
        </div>`;
    } else if (item.kind === "grammar_fix") {
      promptBodyHtml = `
        <div class="sp-prompt-fa">🔧 <b>غلط گرامری این جمله را اصلاح کن:</b></div>
        <div class="sp-sentence-box" style="border-color:rgba(245,158,11,0.45); color:#fde68a;">${escapeHtml(item.faultyEn)}</div>`;
    } else {
      promptBodyHtml = `<div class="sp-prompt-fa">✍️ ${renderMd(item.promptFa)}</div>`;
    }

    stage.innerHTML = `
      <div class="sp-card">
        <div class="row-between wrap gap-6">
          <div class="sp-badges">
            <span class="sp-badge ${kb.cls}">${kb.label}</span>
            ${item.unitLabel ? `<span class="tag-pill">${escapeHtml(item.unitLabel.slice(0, 28))}</span>` : ""}
          </div>
          <span class="muted-xs" style="color:#93c5fd; font-weight:700;">${queue.length} در صف</span>
        </div>

        ${promptBodyHtml}

        <textarea id="spAnswerInput" class="class-answer-input ${isPersianInput ? "rtl-mode" : ""}" placeholder="${
          item.kind === "dictation" ? "جمله‌ای که شنیدی اینجا به انگلیسی تایپ کن..." :
          (item.kind === "vocab_sentence" ? "ترجمه فارسی روان جمله را اینجا بنویس..." : "جمله انگلیسی درست را اینجا تایپ کن...")
        }"></textarea>

        <div class="row-between wrap gap-8">
          <button class="btn primary" id="spCheckBtn" style="flex:1; justify-content:center;">${practiceCheckingAI ? "⏳ در حال بررسی..." : "✅ بررسی جواب"}</button>
          <button class="btn amber" id="spRevealBtn">👁 نمایش جواب</button>
          <button class="mini-btn" id="spSkipBtn" title="تمرین بعدی">⏭</button>
        </div>

        ${ev ? `
          <div class="step-feedback-box ${ev.verdict === "pass" ? "pass" : "retry"}">
            <div style="font-weight:800; margin-bottom:5px;">
              ${ev.verdict === "pass" ? "✅ عالی! کاملاً درست است" : (ev.verdict === "partial" ? "🟡 تقریباً درست — یک نکته ریز دارد" : "❌ نیاز به تمرین بیشتر")}
            </div>
            ${ev.diffHtml ? `<div class="diff-box" style="margin-bottom:6px;">${ev.diffHtml}</div>` : ""}
            ${ev.feedbackFa ? `<div>${renderMd(ev.feedbackFa)}</div>` : ""}
            ${ev.tipFa ? `<div style="margin-top:5px; font-size:12.5px; opacity:0.92;">💡 ${renderMd(ev.tipFa)}</div>` : ""}
          </div>` : ""}

        ${isRevealed ? `
          <div class="sp-ref-box">
            <div style="font-weight:700; color:#93c5fd; font-size:12px;">📌 پاسخ مرجع:</div>
            ${item.referenceEn ? `<div style="direction:ltr; text-align:left; font-size:15px; color:#6ee7b7; font-weight:700;">${escapeHtml(item.referenceEn)} <button class="mini-btn" id="spSpeakRefEnBtn">🔊</button></div>` : ""}
            ${item.referenceFa ? `<div style="color:#fde68a;">${escapeHtml(item.referenceFa)}</div>` : ""}
            ${item.tipFa ? `<div class="muted-xs" style="border-top:1px dashed rgba(255,255,255,0.12); padding-top:5px;">💡 ${renderMd(item.tipFa)}</div>` : ""}
          </div>

          <div class="srs-grid-mobile">
            <button class="srs-m-btn again" data-r="again"><strong>🔴 دوباره</strong><small>${dAgain} روز بعد</small></button>
            <button class="srs-m-btn hard" data-r="hard"><strong>🟠 سخت بود</strong><small>${dHard} روز بعد</small></button>
            <button class="srs-m-btn good" data-r="good"><strong>🟢 خوب</strong><small>${dGood} روز بعد</small></button>
            <button class="srs-m-btn easy" data-r="easy"><strong>🔵 خیلی آسون</strong><small>${dEasy} روز بعد</small></button>
            <button class="srs-m-btn archive-full" data-r="archive"><strong>📦 بایگانی (خیلی بدیهی بود، دیگر نیاید)</strong></button>
          </div>` : ""}
      </div>`;

    const ansInput = document.getElementById("spAnswerInput");
    if (ev?.userAnswer) ansInput.value = ev.userAnswer;

    const pn = document.getElementById("spPlayNormalBtn");
    if (pn) pn.onclick = () => speakEnglish(item.sentenceEn || item.referenceEn, 0.92);
    const ps = document.getElementById("spPlaySlowBtn");
    if (ps) ps.onclick = () => speakEnglish(item.sentenceEn || item.referenceEn, 0.72);
    const ss = document.getElementById("spSpeakSentBtn");
    if (ss) ss.onclick = () => speakEnglish(item.sentenceEn, 0.92);
    const st = document.getElementById("spSpeakTargetBtn");
    if (st) st.onclick = () => speakEnglish(item.targetWord, 0.85);
    const sr = document.getElementById("spSpeakRefEnBtn");
    if (sr) sr.onclick = () => speakEnglish(item.referenceEn, 0.9);

    document.getElementById("spRevealBtn").onclick = () => { practiceRevealedId = item.id; renderPracticeCardStage(); };
    document.getElementById("spCheckBtn").onclick = () => evaluateSpacedPracticeAnswer(item, ansInput.value);
    document.getElementById("spSkipBtn").onclick = () => {
      if (queue.length <= 1) { showToast("تمرین دیگری در صف نیست"); return; }
      const ci = queue.findIndex(x => x.id === item.id);
      practicePinnedId = queue[(ci + 1) % queue.length].id;
      practiceRevealedId = "";
      practiceEvalResult = null;
      renderPracticeCardStage();
    };

    stage.querySelectorAll(".srs-m-btn").forEach(btn => {
      btn.onclick = () => {
        const r = btn.dataset.r;
        applyPracticeSrs(item, r);
        practicePinnedId = "";
        practiceRevealedId = "";
        practiceEvalResult = null;
        renderPracticeCardStage();
        showToast(r === "archive" ? "📦 بایگانی شد" : `✅ مرور بعدی: ${item.intervalDays} روز دیگر`);
      };
    });
  }

  async function evaluateSpacedPracticeAnswer(item, rawAns) {
    const answer = String(rawAns || "").trim();
    if (!answer) { showToast("اول جوابت را در کادر تایپ کن (یا نمایش جواب را بزن)"); return; }

    if (item.kind === "dictation") {
      const { html, pct } = buildDictationDiffHtml(item.sentenceEn || item.referenceEn, answer);
      const verdict = pct >= 92 ? "pass" : (pct >= 70 ? "partial" : "fail");
      practiceEvalResult = {
        id: item.id,
        userAnswer: answer,
        verdict,
        diffHtml: html,
        feedbackFa: pct === 100 ? "دقیقاً کلمه‌به‌کلمه درست شنیدی و تایپ کردی!" : `دقت شنیداری تو: ${pct}% — کلمات قرمزرنگ جا افتاده‌اند یا متفاوت تایپ شده‌اند.`,
        tipFa: item.tipFa || ""
      };
      practiceRevealedId = item.id;
      renderPracticeCardStage();
      return;
    }

    if (!getGeminiKeyList().length) {
      showToast("کلید API وارد نشده — جواب مرجع نمایش داده شد");
      practiceRevealedId = item.id;
      renderPracticeCardStage();
      return;
    }
    if (practiceCheckingAI) return;

    practiceCheckingAI = true;
    const btn = document.getElementById("spCheckBtn");
    if (btn) { btn.disabled = true; btn.textContent = "⏳ در حال بررسی..."; }

    try {
      const prompt = item.kind === "vocab_sentence"
        ? `Evaluate a Persian student's natural Persian translation of an English sentence.
English Sentence: "${item.sentenceEn}"
Target Word: "${item.targetWord || ""}"
Reference Persian: "${item.referenceFa}"
Student's Persian Translation: "${answer}"

Accept ANY natural, accurate Persian wording that conveys the true meaning (especially of the target word).
Return ONLY valid JSON:
{ "verdict": "pass"|"partial"|"fail", "feedbackFa": "1-2 short encouraging Persian sentences", "tipFa": "" }`
        : `Evaluate an English learner's grammar answer (${item.unitLabel || "Basic Grammar in Use"}).
Prompt: "${item.promptFa}"
${item.faultyEn ? `Faulty Sentence to Fix: "${item.faultyEn}"` : ""}
Reference Answer: "${item.referenceEn}"
Student's Answer: "${answer}"

Accept ALL grammatically valid equivalents (e.g. contractions like "he's not" / "he isn't" / "he is not", minor capitalization/punctuation differences).
Return ONLY valid JSON:
{ "verdict": "pass"|"partial"|"fail", "feedbackFa": "1-2 crisp Persian sentences", "tipFa": "" }`;

      const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.15, maxOutputTokens: 2048 });
      const res = parseJsonFlexible(text);
      practiceEvalResult = {
        id: item.id,
        userAnswer: answer,
        verdict: ["pass", "partial", "fail"].includes(res.verdict) ? res.verdict : "partial",
        feedbackFa: String(res.feedbackFa || ""),
        tipFa: String(res.tipFa || "")
      };
      practiceRevealedId = item.id;
    } catch (err) {
      showToast(`خطا در بررسی AI: ${err.message}`);
      practiceRevealedId = item.id;
    } finally {
      practiceCheckingAI = false;
      renderPracticeCardStage();
    }
  }

  function renderPracticeBankList() {
    const el = document.getElementById("practiceBankList");
    const q = (document.getElementById("practiceBankSearch").value || "").trim().toLowerCase();
    const df = document.getElementById("practiceBankDeckFilter").value;
    const today = todayISO();

    const items = (state.practice || []).filter(p => {
      if (df !== "all" && p.deck !== df) return false;
      if (q) {
        const hay = `${p.sentenceEn} ${p.faultyEn} ${p.referenceEn} ${p.referenceFa} ${p.promptFa} ${p.targetWord} ${p.unitLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!items.length) { el.innerHTML = `<div class="muted-xs" style="text-align:center; padding:16px;">تمرینی پیدا نشد.</div>`; return; }

    el.innerHTML = "";
    items.forEach(p => {
      const kb = getPracticeKindBadge(p.kind);
      const isDue = !p.archived && (p.dueDate || today) <= today;
      const row = document.createElement("div");
      row.className = "bank-mini-item" + (p.archived ? " archived" : "");
      const preview = p.sentenceEn || p.faultyEn || p.promptFa || p.referenceEn;
      row.innerHTML = `
        <div style="flex:1; min-width:0;">
          <div class="row gap-6 wrap" style="margin-bottom:3px;">
            <span class="sp-badge ${kb.cls}">${kb.label}</span>
            <span class="muted-xs" style="color:${p.archived ? "#94a3b8" : (isDue ? "#fca5a5" : "#6ee7b7")};">
              ${p.archived ? "📦 بایگانی" : (isDue ? "🔴 امروز" : `🟢 ${formatPersianShortDate(p.dueDate)}`)}
            </span>
          </div>
          <div style="font-size:12.5px; color:#f8fafc; direction:ltr; text-align:left; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(preview)}</div>
        </div>
        <div class="row gap-6">
          <button class="mini-btn" data-a="go">▶</button>
          <button class="mini-btn" data-a="arch">${p.archived ? "↩" : "📦"}</button>
          <button class="mini-btn danger" data-a="del">🗑</button>
        </div>`;

      row.querySelector('[data-a="go"]').onclick = () => {
        if (p.archived) p.archived = false;
        activePracticeDeck = p.deck;
        activePracticeSubFilter = "all";
        practicePinnedId = p.id;
        practiceRevealedId = "";
        practiceEvalResult = null;
        saveState();
        renderPracticeView();
      };
      row.querySelector('[data-a="arch"]').onclick = () => { p.archived = !p.archived; saveState(); updateTopBadges(); renderPracticeBankList(); };
      row.querySelector('[data-a="del"]').onclick = () => { state.practice = state.practice.filter(x => x.id !== p.id); saveState(); updateTopBadges(); renderPracticeBankList(); };
      el.appendChild(row);
    });
  }
  document.getElementById("practiceBankSearch").oninput = renderPracticeBankList;
  document.getElementById("practiceBankDeckFilter").onchange = renderPracticeBankList;

  document.getElementById("openAddManualPracticeBtn").onclick = () => {
    openManualModal("➕ افزودن تمرین تعاملی دستی", [
      { id: "mpDeck", label: "دسته تمرین (tactics یا grammar):", placeholder: "tactics یا grammar", value: "tactics", ltr: true },
      { id: "mpKind", label: "نوع (dictation / vocab_sentence / grammar_fix / grammar_build):", placeholder: "vocab_sentence", value: "vocab_sentence", ltr: true },
      { id: "mpEn", label: "جمله انگلیسی (یا جمله غلط برای grammar_fix):", placeholder: "The keys are on top of the bookcase.", ltr: true },
      { id: "mpRef", label: "جواب مرجع (ترجمه فارسی یا جمله انگلیسی درست):", placeholder: "کلیدها بالای قفسه کتاب هستند." }
    ], () => {
      const deck = document.getElementById("mpDeck").value.trim().toLowerCase() === "grammar" ? "grammar" : "tactics";
      const kRaw = document.getElementById("mpKind").value.trim().toLowerCase();
      const kind = ["dictation", "vocab_sentence", "grammar_fix", "grammar_build"].includes(kRaw)
        ? kRaw : (deck === "grammar" ? "grammar_fix" : "vocab_sentence");
      const en = document.getElementById("mpEn").value.trim();
      const ref = document.getElementById("mpRef").value.trim();
      if (!en) { showToast("جمله را وارد کن"); return; }
      addPracticeItem({
        deck,
        kind,
        unitLabel: "دستی",
        promptFa: kind === "grammar_build" ? en : "این تمرین را حل کن:",
        sentenceEn: (kind === "dictation" || kind === "vocab_sentence") ? en : "",
        faultyEn: kind === "grammar_fix" ? en : "",
        referenceEn: (kind === "dictation" || kind === "grammar_fix" || kind === "grammar_build") ? (ref || en) : "",
        referenceFa: kind === "vocab_sentence" ? ref : ""
      });
      saveState();
      updateTopBadges();
      renderPracticeBankList();
      closeManualModal();
      showToast("✅ تمرین دستی ذخیره شد!");
    });
  };

  // =========================================================================
  // MODULE 2: NEWS IN LEVELS (MANUAL LINK / TEXT + ANTI-BOT BYPASS + 3 LEVELS)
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

  let newsTranslationDisplayMode = "unified";

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return (tmp.textContent || tmp.innerText || "").replace(/\s+/g, " ").trim();
  }

  function isBotChallengeText(text) {
    const low = String(text || "").toLowerCase();
    return (
      low.includes("quick security check") ||
      low.includes("unusual automated traffic") ||
      low.includes("confirm you are human") ||
      low.includes("verify you are human") ||
      low.includes("just a moment...") ||
      low.includes("checking your browser") ||
      low.includes("attention required! | cloudflare") ||
      low.includes("enable javascript and cookies to continue") ||
      low.includes("cf-browser-verification") ||
      low.includes("ray id:") ||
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

  async function fetchTextWithTimeout(url, timeoutMs = 10000) {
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

  async function fetchViaCorsProxies(targetUrl) {
    const strategies = [
      async () => {
        const raw = await fetchTextWithTimeout(`https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`, 9000);
        const obj = JSON.parse(raw);
        if (!obj.contents || isBotChallengeText(obj.contents)) throw new Error("Blocked");
        return obj.contents;
      },
      async () => {
        const txt = await fetchTextWithTimeout(`https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(targetUrl)}`, 9000);
        if (txt.length < 150 || isBotChallengeText(txt)) throw new Error("Blocked");
        return txt;
      }
    ];
    for (const run of strategies) {
      try { return await run(); } catch (_) {}
    }
    throw new Error("Proxy blocked");
  }

  function titleFromSlug(slug) {
    const clean = String(slug || "").replace(/-level-[123]$/i, "").replace(/-/g, " ").trim();
    return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "News Article";
  }

  function parseNilPostHtml(htmlStr) {
    if (isBotChallengeText(htmlStr)) return { paragraphs: [], difficultWords: [] };
    const doc = new DOMParser().parseFromString(htmlStr || "", "text/html");
    const root = doc.querySelector("#nContent, .news-content, .entry-content, article") || doc.body;
    const paragraphs = [];
    const difficultWords = [];
    let inDiff = false;

    for (const p of Array.from(root.querySelectorAll("p"))) {
      const txt = (p.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt || isBotChallengeText(txt)) continue;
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
      if (!inDiff && txt.length > 20) paragraphs.push(txt);
    }

    if (!difficultWords.length) {
      const bolds = Array.from(root.querySelectorAll("strong, b"))
        .map(el => (el.textContent || "").trim())
        .filter(w => /^[A-Za-z][A-Za-z\s'-]{1,24}$/.test(w) && !/^difficult words/i.test(w));
      Array.from(new Set(bolds)).slice(0, 8).forEach(w => difficultWords.push({ word: w, def: "" }));
    }

    return { paragraphs, difficultWords };
  }

  function parseJinaArticleMarkdown(mdText) {
    if (isBotChallengeText(mdText)) return { title: "", date: "", image: "", paragraphs: [], difficultWords: [] };
    const lines = String(mdText || "").split(/\r?\n/);
    const paragraphs = [];
    const difficultWords = [];
    let inBody = false, inDiff = false;
    let detectedTitle = "", detectedDate = "", detectedImg = "";

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("Title:")) {
        const t = line.replace(/^Title:\s*/, "").replace(/\s*[-–—]\s*level\s*[123].*$/i, "").replace(/\s*[-|].*News in Levels.*$/i, "").trim();
        if (!isBotChallengeText(t)) detectedTitle = t;
        continue;
      }
      if (line.startsWith("Markdown Content:")) { inBody = true; continue; }
      if (!inBody) continue;
      if (isBotChallengeText(line)) return { title: "", date: "", image: "", paragraphs: [], difficultWords: [] };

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
        for (const x of line.matchAll(/\*\*([A-Za-z][A-Za-z\s'-]{1,22})\*\*/g)) {
          if (!difficultWords.some(d => d.word.toLowerCase() === x[1].toLowerCase())) {
            difficultWords.push({ word: x[1].trim(), def: "" });
          }
        }
      }
    }
    return { title: detectedTitle, date: detectedDate, image: detectedImg, paragraphs, difficultWords: difficultWords.slice(0, 10) };
  }

  function getCombinedNewsArticles() {
    const userList = (state.news.userArticles || []).filter(a => !isBotChallengeText(a.title));
    return [...userList, ...BUILTIN_NIL_ARTICLES];
  }

  function renderNewsHome() {
    newsReaderCard.style.display = "none";
    newsListWrap.style.display = "flex";
    allNewsArticles = getCombinedNewsArticles();
    const userCnt = (state.news.userArticles || []).length;
    newsSyncMeta.textContent = userCnt
      ? `${userCnt} خبر اضافه شده توسط تو + ${BUILTIN_NIL_ARTICLES.length} خبر تمرینی`
      : `دکمه «🔗 افزودن خبر» را بزن و لینک خبر از newsinlevels.com یا متن انگلیسی خبر را وارد کن`;
    renderNewsList();
  }

  function renderNewsList() {
    newsListWrap.innerHTML = "";
    allNewsArticles.forEach(art => {
      const sampleLvl = art.levels?.["1"] || art.levels?.["2"] || art.levels?.["3"];
      const snip = art.snippet || (sampleLvl?.paragraphs?.[0] || "").slice(0, 155);
      const isUserAdded = Boolean(art.isUser);
      const card = document.createElement("div");
      card.className = "news-item-card";
      card.innerHTML = `
        ${art.image ? `<img class="news-card-img" src="${escapeHtml(art.image)}" loading="lazy" alt="" onerror="this.style.display='none'" />` : ""}
        <div class="news-card-body">
          <div class="news-item-meta">
            <span style="direction:ltr;">🕒 ${escapeHtml(art.date || todayISO())}</span>
            <div class="row gap-6">
              <span>${isUserAdded ? "⭐ خبر من" : "آرشیو تمرینی"}</span>
              ${isUserAdded ? `<button class="news-del-btn" data-del="${escapeHtml(art.id)}" title="حذف خبر">🗑</button>` : ""}
            </div>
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

      const delBtn = card.querySelector(".news-del-btn");
      if (delBtn) {
        delBtn.onclick = e => {
          e.stopPropagation();
          state.news.userArticles = (state.news.userArticles || []).filter(x => x.id !== art.id);
          saveState();
          renderNewsHome();
          showToast("خبر حذف شد");
        };
      }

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
    if (!activeNewsArticle.levels) activeNewsArticle.levels = {};
    // Purge any corrupted bot-check cached level if somehow present
    if (activeNewsArticle.levels[lvl]?.paragraphs?.some(p => isBotChallengeText(p))) {
      delete activeNewsArticle.levels[lvl];
    }
    if (activeNewsArticle.levels[lvl]?.paragraphs?.length) return;

    newsReaderBody.innerHTML = `<div style="text-align:center; padding:18px;"><div class="spinner"></div><div id="nilLoadSt" class="muted-sm">در حال دریافت متن کامل Level ${lvl}...</div></div>`;

    const targetUrl = activeNewsArticle.baseSlug
      ? `https://www.newsinlevels.com/products/${activeNewsArticle.baseSlug}-level-${lvl}/`
      : (activeNewsArticle.sourceUrl || "");

    // 1. Try direct clean fetch (only accept if NOT blocked by Quick security check!)
    if (targetUrl) {
      try {
        const md = await fetchTextWithTimeout(`https://r.jina.ai/${targetUrl}`, 9000);
        const parsed = parseJinaArticleMarkdown(md);
        if (parsed.paragraphs.length >= 2 && !parsed.paragraphs.some(isBotChallengeText)) {
          if (parsed.title) { activeNewsArticle.title = parsed.title; newsReaderTitle.textContent = parsed.title; }
          if (parsed.image && !activeNewsArticle.image) {
            activeNewsArticle.image = parsed.image;
            newsReaderHeroImg.src = parsed.image;
            newsReaderHeroImg.style.display = "block";
          }
          activeNewsArticle.levels[lvl] = { paragraphs: parsed.paragraphs, difficultWords: parsed.difficultWords };
          activeNewsArticle.snippet = parsed.paragraphs[0].slice(0, 160);
          saveState();
          return;
        }
      } catch (_) {}

      try {
        const htmlStr = await fetchViaCorsProxies(targetUrl);
        const parsed = parseNilPostHtml(htmlStr);
        if (parsed.paragraphs.length >= 2 && !parsed.paragraphs.some(isBotChallengeText)) {
          activeNewsArticle.levels[lvl] = parsed;
          activeNewsArticle.snippet = parsed.paragraphs[0].slice(0, 160);
          saveState();
          return;
        }
      } catch (_) {}
    }

    // 2. If another level of the SAME article is already loaded (e.g. user pasted text or already fetched Level 1), adapt with Gemini!
    const anyExisting = activeNewsArticle.levels["2"] || activeNewsArticle.levels["1"] || activeNewsArticle.levels["3"];
    if (anyExisting?.paragraphs?.length && getGeminiKeyList().length) {
      try {
        const st = document.getElementById("nilLoadSt");
        if (st) st.textContent = `✨ در حال تبدیل خبر به سطح Level ${lvl}...`;
        const lvlDesc = lvl === "1" ? "Level 1 (very simple A1/A2 English, short clear sentences)"
          : lvl === "2" ? "Level 2 (intermediate B1 English)"
          : "Level 3 (advanced B2/C1 journalistic English)";
        const { text } = await callGeminiSmart({
          prompt: `Rewrite this short news article into ${lvlDesc} in the exact style of News in Levels with 5 Difficult Words. Return ONLY valid JSON:
{ "paragraphs": ["p1", "p2", "p3"], "difficultWords": [{ "word": "word", "def": "simple English definition" }] }
Source:\n${anyExisting.paragraphs.join("\n\n")}`,
          jsonMode: true,
          temperature: 0.25
        });
        activeNewsArticle.levels[lvl] = parseJsonFlexible(text);
        saveState();
        return;
      } catch (_) {}
    }

    // 3. Anti-Bot Bypass via Gemini Live Google Search Grounding (fetches the real news story for that URL/slug in ALL 3 levels at once!)
    if (getGeminiKeyList().length && (targetUrl || activeNewsArticle.title)) {
      try {
        const st = document.getElementById("nilLoadSt");
        if (st) st.textContent = "🛡️ سایت سپر ضدربات دارد — در حال دریافت متن واقعی خبر از طریق جست‌وجوی Gemini...";
        const topicHint = activeNewsArticle.baseSlug ? titleFromSlug(activeNewsArticle.baseSlug) : activeNewsArticle.title;
        const prompt = `A student pasted this News in Levels article URL: "${targetUrl || topicHint}" (topic: "${topicHint}").
Use Google Search to look up the exact News in Levels article (or the exact real news event it covers).
Then write ALL 3 levels (Level 1 = simple A2 English, Level 2 = intermediate B1 English, Level 3 = advanced B2/C1 English) in the exact News in Levels format (3 to 4 clear paragraphs per level, plus 4-6 Difficult Words per level).
Return ONLY valid JSON (no extra prose):
{
  "title": "Clean English headline",
  "date": "${todayISO()}",
  "levels": {
    "1": { "paragraphs": ["...", "...", "..."], "difficultWords": [{ "word": "...", "def": "simple English definition" }] },
    "2": { "paragraphs": ["...", "...", "..."], "difficultWords": [{ "word": "...", "def": "simple English definition" }] },
    "3": { "paragraphs": ["...", "...", "..."], "difficultWords": [{ "word": "...", "def": "simple English definition" }] }
  }
}`;
        const { text } = await callGeminiSmart({ prompt, useGoogleSearch: true, temperature: 0.25 });
        const parsed = parseJsonFlexible(text);
        if (parsed.levels && (parsed.levels["1"] || parsed.levels["2"] || parsed.levels["3"])) {
          if (parsed.title && !isBotChallengeText(parsed.title)) {
            activeNewsArticle.title = parsed.title;
            newsReaderTitle.textContent = parsed.title;
          }
          if (parsed.date) {
            activeNewsArticle.date = parsed.date;
            newsReaderMeta.textContent = parsed.date;
          }
          activeNewsArticle.levels = Object.assign(activeNewsArticle.levels, parsed.levels);
          const firstP = activeNewsArticle.levels[lvl]?.paragraphs?.[0] || activeNewsArticle.levels["1"]?.paragraphs?.[0] || "";
          if (firstP) activeNewsArticle.snippet = firstP.slice(0, 160);
          saveState();
          return;
        }
      } catch (err) {
        newsReaderBody.innerHTML = `<div class="muted-sm" style="text-align:center; color:#fca5a5; line-height:1.8;">
          سایت News in Levels صفحه ضدربات (Security Check) نشان داد و خطای Gemini رخ داد: ${escapeHtml(err.message)}<br>
          می‌توانی متن خبر را از سایت کپی کنی و در دکمه «🔗 افزودن خبر» داخل کادر <b>متن خبر</b> پیست کنی!
        </div>`;
        return;
      }
    }

    newsReaderBody.innerHTML = `<div class="muted-sm" style="text-align:center; color:#fca5a5; line-height:1.8;">
      سایت News in Levels سپر ضدربات نشان داد. برای خواندن خودکار از لینک، کلید رایگان Gemini API را در تنظیمات (⚙️) وارد کن یا متن خبر را مستقیم در «🔗 افزودن خبر» پیست کن.
    </div>`;
  }

  function renderNewsBodyAndTranslation() {
    if (!activeNewsArticle) return;
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;

    const diffSet = new Set((lvlData.difficultWords || []).map(d => String(d.word || "").toLowerCase()));
    const tag = `Lingua::NewsInLevels::L${activeNewsLevel}`;
    const tKey = `${activeNewsArticle.id}_L${activeNewsLevel}`;
    const savedTrans = state.news.translations[tKey];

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
    renderNewsHome();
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

  document.getElementById("translateNewsFullBtn").onclick = async () => {
    if (!activeNewsArticle) return;
    const tKey = `${activeNewsArticle.id}_L${activeNewsLevel}`;
    const lvlData = activeNewsArticle.levels?.[activeNewsLevel];
    if (!lvlData?.paragraphs?.length) return;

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
1. DO NOT paraphrase, summarize, merge two sentences, or add extra ideas not in the English sentence.
2. Preserve the EXACT number of paragraphs and the EXACT number of sentences inside each paragraph.
3. Keep Persian natural so sentences read smoothly together as one cohesive paragraph while matching each English sentence 1-to-1.
4. Return ONLY valid JSON:
{ "titleFa": "ترجمه دقیق عنوان", "paragraphs": [["ترجمه جمله ۱ پاراگراف ۱", "ترجمه جمله ۲ پاراگراف ۱"]] }

Title: "${activeNewsArticle.title}"
Structured English Paragraphs:
${JSON.stringify(structuredParas, null, 2)}`;

        const { text } = await callGeminiSmart({ prompt, jsonMode: true, temperature: 0.15 });
        const parsed = parseJsonFlexible(text);
        if (Array.isArray(parsed.paragraphs) && parsed.paragraphs.length === structuredParas.length) {
          resultObj = { titleFa: parsed.titleFa || "", paragraphs: parsed.paragraphs };
        }
      }

      if (!resultObj) {
        const titleFa = await lookupSentence(activeNewsArticle.title).catch(() => "");
        const faParas = [];
        for (const sents of structuredParas) {
          const faSents = [];
          for (const s of sents) faSents.push(await lookupSentence(s).catch(() => ""));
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
{ "questions": [{ "question": "Clear English question", "options": ["Opt A", "Opt B", "Opt C"], "correctIndex": 0, "explanationFa": "توضیح کوتاه فارسی" }] }
Article:\n${activeNewsArticle.title}\n${lvlData.paragraphs.join("\n")}`,
        jsonMode: true,
        temperature: 0.25
      });
      const parsed = parseJsonFlexible(text);
      state.news.quizzes[`${activeNewsArticle.id}_L${activeNewsLevel}`] = parsed;
      saveState();
      bumpStreak();
      renderNewsQuiz(parsed);
    } catch (err) {
      newsAiLessonBox.innerHTML = `<div class="ai-section-card" style="color:#fca5a5;">❌ ${escapeHtml(err.message)}</div>`;
    }
  };

  document.getElementById("openDirectNilUrlBtn").onclick = () => {
    openManualModal("🔗 افزودن خبر (لینک News in Levels یا متن خبر)", [
      { id: "mNilUrl", label: "لینک خبر از newsinlevels.com (یا هر سایت خبری):", placeholder: "https://www.newsinlevels.com/products/...-level-1/" },
      { id: "mNilPasteText", label: "یا متن انگلیسی خبر را مستقیم اینجا پیست کن (سریع‌تر و ۱۰۰٪ دقیق):", type: "textarea", placeholder: "(اختیاری) اگر متن را پیست کنی، بلافاصله باز می‌شود و با زدن Level 1/2/3 سطحش هم تغییر می‌کند..." }
    ], vals => {
      const url = (vals.mNilUrl || "").trim();
      const pasted = (vals.mNilPasteText || "").trim();
      if (!url && !pasted) { showToast("لینک خبر یا متن انگلیسی را وارد کن"); return false; }

      if (!state.news.userArticles) state.news.userArticles = [];

      if (pasted) {
        const paras = pasted.split(/\n{2,}/).map(p => p.replace(/\s+/g, " ").trim()).filter(Boolean);
        const mSlug = url.match(/\/products\/([a-z0-9-]+?)(?:-level-([123]))?\/?(?:\?.*)?$/i);
        const lvl = mSlug?.[2] || "1";
        const title = mSlug ? titleFromSlug(mSlug[1]) : (paras[0] || "Custom News").slice(0, 75);
        const customArt = {
          id: "u_nil_" + Date.now(),
          isUser: true,
          baseSlug: mSlug ? mSlug[1].toLowerCase() : "",
          sourceUrl: url,
          title,
          date: todayISO(),
          image: "",
          snippet: (paras[0] || "").slice(0, 155),
          levels: { [lvl]: { paragraphs: paras, difficultWords: [] } }
        };
        state.news.userArticles.unshift(customArt);
        saveState();
        openNewsArticle(customArt, lvl);
        return true;
      }

      // URL only
      const m = url.match(/\/products\/([a-z0-9-]+?)(?:-level-([123]))?\/?(?:\?.*)?$/i);
      const slug = m ? m[1].toLowerCase() : "";
      const lvl = m?.[2] || "1";
      let fallbackTitle = slug ? titleFromSlug(slug) : "";
      if (!fallbackTitle) {
        try {
          const uObj = new URL(url);
          const segs = uObj.pathname.split("/").filter(Boolean);
          fallbackTitle = titleFromSlug(segs[segs.length - 1] || uObj.hostname);
        } catch (_) {
          fallbackTitle = "News Article";
        }
      }
      const customArt = {
        id: "u_nil_" + Date.now(),
        isUser: true,
        baseSlug: slug,
        sourceUrl: url,
        title: fallbackTitle,
        date: todayISO(),
        image: "",
        snippet: "",
        levels: {}
      };
      state.news.userArticles.unshift(customArt);
      saveState();
      openNewsArticle(customArt, lvl);
      return true;
    });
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
            const parsed = parseJsonFlexible(text);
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
      const parsed = parseJsonFlexible(text);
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
      const items = parseJsonFlexible(text).items || [];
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
    const body = document.getElementById("manualModalBody");
    body.innerHTML = fields.map(f => {
      const dir = f.ltr ? 'style="direction:ltr;"' : "";
      if (f.textarea) {
        return `<div class="setting-col"><label>${escapeHtml(f.label)}</label><textarea id="${f.id}" rows="5" ${dir} placeholder="${escapeHtml(f.placeholder || "")}">${escapeHtml(f.value || "")}</textarea></div>`;
      }
      return `<div class="setting-col"><label>${escapeHtml(f.label)}</label><input type="text" id="${f.id}" ${dir} placeholder="${escapeHtml(f.placeholder || "")}" value="${escapeHtml(f.value || "")}" /></div>`;
    }).join("");
    manualOnConfirm = onConfirm;
    manualModal.classList.add("open");
  }
  function closeManualModal() { manualModal.classList.remove("open"); }
  document.getElementById("manualModalConfirmBtn").onclick = () => manualOnConfirm && manualOnConfirm();
  document.getElementById("closeManualModalBtn").onclick = closeManualModal;
  manualModal.onclick = e => { if (e.target === manualModal) closeManualModal(); };

  // ====== Settings, API Diagnostic Test & JSON Backup/Restore ======
  const settingsModal = document.getElementById("settingsModal");

  function openSettingsModal() {
    document.getElementById("optLevel").value = state.settings.level || "A2";
    document.getElementById("optWeeklyGoal").value = state.settings.weeklyGoal || 4;
    document.getElementById("optGeminiKeys").value = state.settings.geminiKeys || "";
    settingsModal.classList.add("open");
  }
  document.getElementById("openSettingsBtn").onclick = openSettingsModal;
  document.getElementById("closeSettingsBtn").onclick = () => settingsModal.classList.remove("open");
  settingsModal.onclick = e => { if (e.target === settingsModal) settingsModal.classList.remove("open"); };

  document.getElementById("saveSettingsBtn").onclick = () => {
    state.settings.level = document.getElementById("optLevel").value;
    state.settings.weeklyGoal = Math.max(1, Math.min(7, Number(document.getElementById("optWeeklyGoal").value) || 4));
    state.settings.geminiKeys = document.getElementById("optGeminiKeys").value.trim();
    discoveredModelsCache.clear();
    lastWorkingGeminiRoute = null;
    saveState();
    renderTacticsHeader();
    settingsModal.classList.remove("open");
    showToast("✅ تنظیمات ذخیره شد!");
  };

  document.getElementById("testApiBtn").onclick = async () => {
    state.settings.geminiKeys = document.getElementById("optGeminiKeys").value.trim();
    discoveredModelsCache.clear();
    lastWorkingGeminiRoute = null;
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
        maxOutputTokens: 64,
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
    a.download = `lingua_studio_v7_backup_${todayISO()}.json`;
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
    renderGrammarHeader();
    renderNewsHome();
    renderSongLibrary();
    if (state.songs.activeSongId) selectSongFromLibrary(state.songs.activeSongId, false);
    renderAnkiList();
  }

  bootUI();
})();
