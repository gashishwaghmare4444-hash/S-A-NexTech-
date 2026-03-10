/* ============================================================
   NEXO TOOLS — script.js
   All tool logic, routing, and data
   ============================================================ */

"use strict";

/* ── PAGE ROUTER ─────────────────────────────────────────── */
const ALL_PAGES = ["home", "eli10", "spark", "now", "namegen", "about"];

function showPage(id) {
  ALL_PAGES.forEach((p) => {
    const el = document.getElementById("page-" + p);
    if (el) el.classList.toggle("active", p === id);
  });

  // Update nav active state
  document.querySelectorAll(".nav-link").forEach((a) => {
    const target = a.dataset.page;
    a.classList.toggle("active", target === id || (target === "home" && id === "home"));
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  // Close mobile menu
  document.querySelector(".nav-links").classList.remove("open");
}

/* ── NAV WIRING ──────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  // Nav logo
  document.querySelector(".nav-logo").addEventListener("click", (e) => {
    e.preventDefault();
    showPage("home");
  });

  // All nav-links and data-page buttons
  document.body.addEventListener("click", (e) => {
    const el = e.target.closest("[data-page]");
    if (!el) return;

    const page = el.dataset.page;
    const scroll = el.dataset.scroll;

    showPage(page);

    if (scroll) {
      setTimeout(() => {
        const target = document.getElementById(scroll);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      }, 60);
    }
  });

  // Hamburger menu
  const hamburger = document.getElementById("hamburger");
  hamburger.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.toggle("open");
  });

  // Init chips
  initEli10Chips();
});

/* ════════════════════════════════════════════════════════════
   TOOL 1 — EXPLAIN LIKE I'M 10
   ════════════════════════════════════════════════════════════ */

const ELI10_DB = {
  "artificial intelligence":
    "Artificial Intelligence is when computers learn to do tasks that normally require human thinking — like recognising faces, translating languages, or playing chess. Instead of following rigid rules, an AI learns from thousands of examples until it gets really good at spotting patterns on its own.",

  "machine learning":
    "Machine learning is teaching a computer by showing it lots of examples instead of writing exact instructions. Show it a million cat photos and it figures out what makes a cat a cat — all by itself. The more examples it sees, the smarter it gets.",

  "black hole":
    "A black hole is a spot in space where gravity is so incredibly strong that nothing can escape it — not even light. It forms when a massive star collapses in on itself. We can't see it directly, but we know it's there because nearby stars orbit around something invisible.",

  "blockchain":
    "A blockchain is like a notebook shared by millions of people at once. Every time someone writes something in it, everyone gets an instant copy. Nobody can secretly erase or change a line, because all the other copies still have the original. That's why it's so secure.",

  "cryptocurrency":
    "Cryptocurrency is digital money that lives on the internet and is managed by a network of computers instead of a bank. Nobody owns the network — it's shared by everyone. Bitcoin is the most famous example. You can send it to anyone in the world without going through a bank.",

  "inflation":
    "Inflation means prices slowly go up over time. Imagine a mango costs ₹10 today. Next year it might cost ₹12. Your money didn't change, but it can buy less than before. When inflation is high, things get more expensive faster than wages grow.",

  "gravity":
    "Gravity is the invisible force that pulls everything toward everything else. The bigger something is, the stronger its pull. Earth is so massive it pulls you to the ground — that's why you don't float away. The Moon's gravity pulls on Earth's oceans, which creates tides.",

  "dna":
    "DNA is like a super-detailed instruction manual packed inside every single cell in your body. It tells your body how to build and run itself — what colour your eyes should be, how tall to grow, how your immune system works. It's written in a twisted ladder shape called a double helix.",

  "internet":
    "The internet is a giant web of roads connecting computers around the world. When you send a message, it gets chopped into tiny pieces called packets, each one races through the fastest available route, and they all get reassembled at the other end — usually in less than a second.",

  "climate change":
    "Earth is wrapped in a layer of gases that acts like a blanket, keeping the planet warm. When we burn coal, oil and gas, we pump extra gas into that blanket, making it thicker. The planet heats up, causing extreme weather, melting ice caps and rising sea levels.",

  "photosynthesis":
    "Photosynthesis is how plants make their own food using sunlight. They take in carbon dioxide from the air and water from the soil, and use sunlight to turn those ingredients into sugar — their energy source. The leftover product they release is oxygen. That's what you breathe.",

  "quantum physics":
    "Quantum physics describes how the tiniest particles in the universe — electrons, photons — behave in very strange ways. Unlike everyday objects, these tiny things can exist in two states at once until you observe them. It's the science of the weird, ultra-small building blocks of everything.",

  "democracy":
    "Democracy is a system of government where citizens choose their leaders by voting. Instead of one person having all the power, decisions are made by elected representatives who are supposed to work for the people. If a leader does a bad job, citizens can vote them out.",

  "atom":
    "An atom is an incredibly tiny particle — the basic building block of everything around you. Your table, your body, the air — all made of atoms. Each atom has a nucleus in the middle (made of protons and neutrons) with electrons zooming around it. They're so small that millions fit on a pinhead.",

  "evolution":
    "Evolution is the process by which living things slowly change over many generations. Animals that are better suited to their environment survive longer and have more babies. Over millions of years, tiny changes add up to create entirely new species. It's how all life on Earth got to be the way it is.",

  "stock market":
    "A stock market is a place where people buy and sell tiny pieces of ownership in companies. If a company does well, its piece (share) becomes more valuable. If it struggles, the price drops. People invest hoping the companies they pick will grow and make their investment worth more.",
};

const ELI10_FALLBACK = [
  "Here's the simple version: everything is made of smaller pieces, and those pieces follow consistent rules. Once you understand the core rules — even in simple terms — the complicated jargon is just a fancy label for something you already understand in a different form.",
  "Think of it like a recipe. You have ingredients (the basic parts), steps (the process), and a result (the outcome). This concept works the same way — basic ingredients combine following certain rules to produce a consistent result. Strip away the technical language and it's quite intuitive.",
  "Imagine explaining it using only toys on the floor. You'd have pieces that connect in specific ways, and the result depends on how you arrange them. This concept works exactly like that — simple building blocks, arranged in clever ways, producing something powerful.",
  "The core idea is cause and effect. Something happens, which causes something else, which ripples outward in a predictable way. Scientists studied this so carefully they invented precise vocabulary to describe each tiny step. Remove those words and you're left with a surprisingly simple chain of events.",
];

const ELI10_CHIPS = [
  "Artificial Intelligence", "Black Hole", "Blockchain",
  "DNA", "Gravity", "Internet", "Inflation",
  "Climate Change", "Photosynthesis", "Democracy",
];

function initEli10Chips() {
  const container = document.getElementById("eli10-chips");
  const wrapper   = document.querySelector(".topic-chips");
  if (!container || !wrapper) return;

  wrapper.classList.add("show");

  ELI10_CHIPS.forEach((topic) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = topic;
    chip.addEventListener("click", () => {
      document.getElementById("eli10-input").value = topic;
      explainIt();
    });
    container.appendChild(chip);
  });
}

function explainIt() {
  const input = document.getElementById("eli10-input").value.trim();
  if (!input) return;

  const key      = input.toLowerCase();
  const dotsEl   = document.getElementById("eli10-loading");
  const resultEl = document.getElementById("eli10-result");
  const textEl   = document.getElementById("eli10-text");

  resultEl.classList.remove("visible");
  dotsEl.classList.add("show");

  setTimeout(() => {
    dotsEl.classList.remove("show");

    // Find matching explanation
    let explanation = null;
    for (const [k, v] of Object.entries(ELI10_DB)) {
      if (key.includes(k) || k.includes(key)) {
        explanation = v;
        break;
      }
    }

    // Use fallback if no match
    if (!explanation) {
      const idx = Math.floor(Math.random() * ELI10_FALLBACK.length);
      explanation = ELI10_FALLBACK[idx];
    }

    textEl.textContent = explanation;
    resultEl.classList.add("visible");
  }, 820);
}

// Enter key support
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("eli10-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") explainIt();
  });
  document.getElementById("eli10-btn")?.addEventListener("click", explainIt);
});


/* ════════════════════════════════════════════════════════════
   TOOL 2 — IDEA SPARK
   ════════════════════════════════════════════════════════════ */

const IDEA_BANK = {
  startup: [
    "An app that turns grocery receipts into personalised weekly meal plans automatically.",
    "A platform connecting retired professionals with students seeking mentorship in their field.",
    "Smart plant pots that send push notifications when your plant needs water or sunlight.",
    "A subscription box delivering locally-sourced ingredients from within 50 km of your home.",
    "A browser extension that summarises any research paper into 5 clear bullet points.",
    "A freelancer marketplace where people trade skills instead of money — no cash involved.",
    "An AI that writes personalised bedtime stories using your child's name and interests.",
    "Remote co-working rooms with spatially-aware audio — voice gets louder as you 'walk' closer.",
    "A tool that automatically converts meeting notes into Notion pages with tagged action items.",
    "A neighbourhood marketplace for renting unused tools, ladders, and equipment for the day.",
    "An app that gamifies learning a new language through 2-minute daily micro-stories.",
    "A platform helping small restaurants manage takeaway orders and loyalty without fees.",
    "An AI writing coach that identifies your weak sentences and suggests specific improvements.",
    "A daily digest app that summarises the 3 most important stories in your industry each morning.",
    "A peer-to-peer tutoring platform where university students teach each other for course credits.",
  ],
  youtube: [
    "I lived strictly by a 1920s daily routine for one full week — here's what changed.",
    "Testing AI tools to plan an entire real wedding from scratch. Would you trust it?",
    "I only used open-source software for 30 days. This is what actually happened.",
    "Recreating iconic meals from famous movies — and making them genuinely edible.",
    "I asked 10 strangers their dream job, then helped each of them take one real step toward it.",
    "Visiting the world's most statistically average city to understand what 'normal' really looks like.",
    "The ₹0 challenge: building a real business with zero starting budget — every step documented.",
    "Teaching my 70-year-old parent to code from complete scratch in exactly one week.",
    "Designing a product, manufacturing it, and selling it on the internet — all within 7 days.",
    "Living on a houseboat in a major city for one month — real costs and real problems.",
    "What actually happens when you let AI make every decision in your life for one week?",
    "Visiting libraries in 5 different countries to discover how reading culture varies globally.",
    "I quit social media for 90 days. Here's the honest before-and-after.",
    "Testing every productivity system ever invented — and ranking them by real-world usefulness.",
    "Road-tripping through a country using only recommendations from locals, never Google Maps.",
  ],
  robotics: [
    "A robot arm that sorts household recycling by material type using a computer vision camera.",
    "A smart desk lamp that tracks your face and adjusts its angle for optimal lighting automatically.",
    "A self-balancing two-wheeled robot that also serves as a portable Bluetooth speaker.",
    "A plant-watering robot that follows a daily patrol route around your apartment on a schedule.",
    "A voice-controlled drawing robot that sketches whatever scene you describe out loud.",
    "A miniature Mars rover replica you can drive via controller, with a real-time live camera feed.",
    "A robotic arm that plays tic-tac-toe against you, using computer vision to read the board.",
    "A vacuum-suction crawler robot designed to clean indoor windows autonomously.",
    "A bookshelf-scanning robot that photographs each spine and flags books that are out of order.",
    "A wearable exo-glove prototype that amplifies grip strength to assist elderly users.",
    "A gesture-controlled drone that mirrors your hand movements in three-dimensional space.",
    "An autonomous indoor robot that maps your apartment and generates a 2D floor plan.",
    "A robot that automatically sorts and organises desk items into labelled zones at end of day.",
    "A solar-powered outdoor sensor robot that monitors garden soil moisture and pH levels.",
    "A small wheeled robot that delivers objects between rooms when summoned by a voice command.",
  ],
  film: [
    "A person discovers their entire life was being secretly filmed — and finds the edit room.",
    "Two strangers are trapped in a stalled elevator. One is about to commit a serious crime.",
    "A grandmother teaches her granddaughter to cook a recipe from a country that no longer exists.",
    "An astronaut returns home after two years away — but something in the timing feels slightly off.",
    "A girl befriends the city's last remaining VHS tape before it's thrown away forever.",
    "Two neighbours communicate only through notes slipped under a shared door for three years, then finally meet.",
    "A musician loses her hearing and must completely reimagine how to perform her final concert.",
    "A museum cleaner notices one painting has been subtly different each Monday morning for months.",
    "A lonely child asks a virtual assistant what it dreams about at night. It answers honestly.",
    "Time rewinds by exactly 10 seconds every time the main character says the words 'I'm sorry.'",
    "The world's last lighthouse keeper continues sending radio signals to ships that never arrive.",
    "A robot therapist attends its very first therapy session — as the patient, not the therapist.",
    "A cartographer is hired to map a small island — and realises the island is slowly erasing itself.",
    "Two people write letters to each other for 40 years before realising they live on the same street.",
    "A girl who can hear colours is suddenly cured — and the world becomes unbearably quiet.",
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("spark-btn")?.addEventListener("click", generateIdea);
});

function generateIdea() {
  const category = document.getElementById("spark-category").value;
  const pool     = IDEA_BANK[category];
  const idea     = pool[Math.floor(Math.random() * pool.length)];

  const resultEl = document.getElementById("spark-result");
  const textEl   = document.getElementById("spark-text");

  resultEl.classList.remove("visible");
  textEl.textContent = idea;
  // Trigger reflow for re-animation
  void resultEl.offsetWidth;
  resultEl.classList.add("visible");
}


/* ════════════════════════════════════════════════════════════
   TOOL 3 — WHAT SHOULD I DO NOW
   ════════════════════════════════════════════════════════════ */

const ACTIVITIES = [
  "Go for a 10-minute walk outside — leave your phone at home.",
  "Write down one brand-new idea you haven't written before.",
  "Learn one new word and use it in a sentence today.",
  "Clean your desk completely. Your environment shapes your thinking.",
  "Watch a robotics or engineering video for 15 minutes.",
  "Do 20 push-ups right now. Just 20.",
  "Write the opening line of a story with no intention of finishing it.",
  "Close all browser tabs. Open only what you actually need right now.",
  "Drink a full glass of water slowly — no scrolling allowed.",
  "Set a 25-minute timer and work on the one task you've been avoiding.",
  "Send a voice note to a friend you haven't spoken to in a while.",
  "Sketch or doodle something — anything — for 5 minutes without judging yourself.",
  "Pick one item on your to-do list and break it into 5 tiny concrete steps.",
  "Look out a window for 2 full minutes and do absolutely nothing else.",
  "Reorganise one small area of your space: a drawer, desktop folder, or your bag.",
  "Read one article on a topic you know absolutely nothing about.",
  "Write an honest answer to: what would you do if you genuinely weren't afraid?",
  "Listen to one complete album from start to finish — no skipping.",
  "Cook or prepare a snack you've never made before.",
  "Take 10 slow, deliberate breaths. That is the entire task.",
  "Write down 3 things you're genuinely grateful for right now.",
  "Call someone instead of texting them.",
  "Find one thing in your home you no longer need — donate or discard it.",
  "Bookmark one beginner resource for a skill you've always wanted to learn.",
  "Write out tomorrow's top 3 priorities before the day ends.",
  "Do a 5-minute body stretch — focus on your neck, shoulders, and back.",
  "Write a short honest review of the last book, film, or podcast you experienced.",
  "Memorise one interesting fact you can share in your next conversation.",
  "Stand up, walk to another room, and come back with fresh eyes on your work.",
  "Turn off all notifications for the next 30 minutes and do deep work.",
];

let lastActivityIndex = -1;

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("now-btn")?.addEventListener("click", whatNow);
});

function whatNow() {
  // Avoid repeating the last suggestion
  let idx;
  do {
    idx = Math.floor(Math.random() * ACTIVITIES.length);
  } while (idx === lastActivityIndex);
  lastActivityIndex = idx;

  const resultEl = document.getElementById("now-result");
  const textEl   = document.getElementById("now-text");

  resultEl.classList.remove("visible");
  textEl.textContent = ACTIVITIES[idx];
  void resultEl.offsetWidth;
  resultEl.classList.add("visible");
}


/* ════════════════════════════════════════════════════════════
   TOOL 4 — STARTUP NAME GENERATOR
   ════════════════════════════════════════════════════════════ */

const NAME_WORDS = {
  prefixes:  ["Nova", "Spark", "Quantum", "Hyper", "Nexus", "Apex", "Flux", "Vex",
              "Lux", "Arc", "Syn", "Krypt", "Volt", "Orb", "Zen", "Neo", "Sola"],
  suffixes:  ["Labs", "AI", "Tech", "Works", "Systems", "HQ", "Core", "Spark",
              "Wave", "Hub", "Mind", "Link", "Base", "X", "Nova", "Shift"],
  // Curated standalone names for extra quality
  curated:   ["Nexora", "Quantify", "RoboSpark", "HyperNova", "Synthix",
              "Vextron", "Lumify", "Orcaia", "Fluxora", "Zenvex",
              "Ampliq", "Orbify", "Neurix", "Clarix", "Datova",
              "Veloxia", "Coreify", "Klarity", "Trivora", "Solaxis"],
};

const NAME_TAGLINES = [
  "Fast-moving. Built for scale.",
  "The future of intelligent automation.",
  "Where data meets clarity.",
  "Powering the next generation.",
  "Small team. Big ideas.",
  "Built different. Built to last.",
  "Turning complexity into simplicity.",
  "The new standard in its category.",
  "Zero compromise. All signal.",
  "Ship fast. Think clearly.",
  "Infrastructure for tomorrow.",
  "One platform. Unlimited possibilities.",
];

const nameHistory = [];

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("namegen-btn")?.addEventListener("click", generateName);
});

function generateName() {
  let name;

  // 40% chance of a curated standalone name for premium feel
  if (Math.random() < 0.40) {
    const unused = NAME_WORDS.curated.filter((n) => !nameHistory.includes(n));
    const pool   = unused.length > 0 ? unused : NAME_WORDS.curated;
    name = pool[Math.floor(Math.random() * pool.length)];
  } else {
    // Combine prefix + suffix
    const prefix = NAME_WORDS.prefixes[Math.floor(Math.random() * NAME_WORDS.prefixes.length)];
    const suffix = NAME_WORDS.suffixes[Math.floor(Math.random() * NAME_WORDS.suffixes.length)];
    name = prefix + suffix;

    // Avoid consecutive duplicates
    if (nameHistory.length > 0 && nameHistory[nameHistory.length - 1] === name) {
      const newSuffix = NAME_WORDS.suffixes[Math.floor(Math.random() * NAME_WORDS.suffixes.length)];
      name = prefix + newSuffix;
    }
  }

  const tagline = NAME_TAGLINES[Math.floor(Math.random() * NAME_TAGLINES.length)];

  // Update history (keep last 6)
  nameHistory.push(name);
  if (nameHistory.length > 6) nameHistory.shift();

  // Display result
  const resultEl  = document.getElementById("namegen-result");
  const textEl    = document.getElementById("namegen-text");
  const taglineEl = document.getElementById("namegen-tagline");

  resultEl.classList.remove("visible");
  textEl.textContent    = name;
  taglineEl.textContent = tagline;
  void resultEl.offsetWidth;
  resultEl.classList.add("visible");

  // Update history chips
  updateNameHistory();
}

function updateNameHistory() {
  const container = document.getElementById("history-chips");
  const wrapper   = document.getElementById("name-history");
  if (!container || !wrapper) return;

  if (nameHistory.length > 0) wrapper.classList.add("show");

  container.innerHTML = "";
  // Show history in reverse (most recent first)
  [...nameHistory].reverse().forEach((n) => {
    const chip = document.createElement("span");
    chip.className   = "chip chip-history";
    chip.textContent = n;
    container.appendChild(chip);
  });
}
