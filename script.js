(() => {
  "use strict";

  // Helper to build a 5-point star polygon string
  function starPoints(cx, cy, outerR, innerR) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function svgWrap(inner) {
    return `<svg viewBox="0 0 900 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  }

  const hStripes = (colors) => {
    const h = 600 / colors.length;
    return colors
      .map((c, i) => `<rect x="0" y="${i * h}" width="900" height="${h + 0.5}" fill="${c}"/>`)
      .join("");
  };

  const vStripes = (colors) => {
    const w = 900 / colors.length;
    return colors
      .map((c, i) => `<rect x="${i * w}" y="0" width="${w + 0.5}" height="600" fill="${c}"/>`)
      .join("");
  };

  const nordicCross = (bg, outerCross, innerCross) => `
    <rect width="900" height="600" fill="${bg}"/>
    ${
      outerCross
        ? `<rect x="240" y="0" width="140" height="600" fill="${outerCross}"/>
           <rect x="0" y="230" width="900" height="140" fill="${outerCross}"/>`
        : ""
    }
    <rect x="265" y="0" width="90" height="600" fill="${innerCross}"/>
    <rect x="0" y="255" width="900" height="90" fill="${innerCross}"/>
  `;

  // 40 countries across Europe, Asia, Americas, Africa & Oceania
  const COUNTRIES = [
    // Europe
    {
      name: "France",
      capital: "Paris",
      region: "Europe",
      svg: svgWrap(vStripes(["#002395", "#FFFFFF", "#ED2939"]))
    },
    {
      name: "Germany",
      capital: "Berlin",
      region: "Europe",
      svg: svgWrap(hStripes(["#000000", "#DD0000", "#FFCE00"]))
    },
    {
      name: "Italy",
      capital: "Rome",
      region: "Europe",
      svg: svgWrap(vStripes(["#009246", "#FFFFFF", "#CE2B37"]))
    },
    {
      name: "Ireland",
      capital: "Dublin",
      region: "Europe",
      svg: svgWrap(vStripes(["#169B62", "#FFFFFF", "#FF883E"]))
    },
    {
      name: "Belgium",
      capital: "Brussels",
      region: "Europe",
      svg: svgWrap(vStripes(["#000000", "#FAE042", "#ED2939"]))
    },
    {
      name: "Netherlands",
      capital: "Amsterdam",
      region: "Europe",
      svg: svgWrap(hStripes(["#AE1C28", "#FFFFFF", "#21468B"]))
    },
    {
      name: "Poland",
      capital: "Warsaw",
      region: "Europe",
      svg: svgWrap(hStripes(["#FFFFFF", "#DC143C"]))
    },
    {
      name: "Ukraine",
      capital: "Kyiv",
      region: "Europe",
      svg: svgWrap(hStripes(["#0057B7", "#FFD700"]))
    },
    {
      name: "Austria",
      capital: "Vienna",
      region: "Europe",
      svg: svgWrap(hStripes(["#ED2939", "#FFFFFF", "#ED2939"]))
    },
    {
      name: "Hungary",
      capital: "Budapest",
      region: "Europe",
      svg: svgWrap(hStripes(["#CD2A3E", "#FFFFFF", "#436F4D"]))
    },
    {
      name: "Sweden",
      capital: "Stockholm",
      region: "Europe",
      svg: svgWrap(nordicCross("#006AA7", null, "#FECC00"))
    },
    {
      name: "Norway",
      capital: "Oslo",
      region: "Europe",
      svg: svgWrap(nordicCross("#BA0C2F", "#FFFFFF", "#00205B"))
    },
    {
      name: "Finland",
      capital: "Helsinki",
      region: "Europe",
      svg: svgWrap(nordicCross("#FFFFFF", null, "#003580"))
    },
    {
      name: "Denmark",
      capital: "Copenhagen",
      region: "Europe",
      svg: svgWrap(nordicCross("#C60C30", null, "#FFFFFF"))
    },
    {
      name: "Iceland",
      capital: "Reykjavík",
      region: "Europe",
      svg: svgWrap(nordicCross("#02529C", "#FFFFFF", "#DC1E35"))
    },
    {
      name: "Switzerland",
      capital: "Bern",
      region: "Europe",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#D52B1E"/>
        <rect x="390" y="120" width="120" height="360" fill="#FFFFFF"/>
        <rect x="270" y="240" width="360" height="120" fill="#FFFFFF"/>
      `)
    },
    {
      name: "Greece",
      capital: "Athens",
      region: "Europe",
      svg: svgWrap(`
        ${hStripes([
          "#0D5EAF",
          "#FFFFFF",
          "#0D5EAF",
          "#FFFFFF",
          "#0D5EAF",
          "#FFFFFF",
          "#0D5EAF",
          "#FFFFFF",
          "#0D5EAF"
        ])}
        <rect x="0" y="0" width="333" height="333.3" fill="#0D5EAF"/>
        <rect x="133" y="0" width="67" height="333.3" fill="#FFFFFF"/>
        <rect x="0" y="133.3" width="333" height="66.7" fill="#FFFFFF"/>
      `)
    },
    {
      name: "United Kingdom",
      capital: "London",
      region: "Europe",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#012169"/>
        <line x1="0" y1="0" x2="900" y2="600" stroke="#FFFFFF" stroke-width="110"/>
        <line x1="900" y1="0" x2="0" y2="600" stroke="#FFFFFF" stroke-width="110"/>
        <line x1="0" y1="0" x2="900" y2="600" stroke="#C8102E" stroke-width="50"/>
        <line x1="900" y1="0" x2="0" y2="600" stroke="#C8102E" stroke-width="50"/>
        <rect x="375" y="0" width="150" height="600" fill="#FFFFFF"/>
        <rect x="0" y="225" width="900" height="150" fill="#FFFFFF"/>
        <rect x="405" y="0" width="90" height="600" fill="#C8102E"/>
        <rect x="0" y="255" width="900" height="90" fill="#C8102E"/>
      `)
    },
    {
      name: "Czechia",
      capital: "Prague",
      region: "Europe",
      svg: svgWrap(`
        ${hStripes(["#FFFFFF", "#D7141A"])}
        <polygon points="0,0 450,300 0,600" fill="#11457E"/>
      `)
    },

    // Asia
    {
      name: "Japan",
      capital: "Tokyo",
      region: "Asia",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#FFFFFF"/>
        <circle cx="450" cy="300" r="180" fill="#BC002D"/>
      `)
    },
    {
      name: "Bangladesh",
      capital: "Dhaka",
      region: "Asia",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#006A4E"/>
        <circle cx="405" cy="300" r="180" fill="#F42A41"/>
      `)
    },
    {
      name: "Vietnam",
      capital: "Hanoi",
      region: "Asia",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#DA251D"/>
        <polygon points="${starPoints(450, 300, 175, 67)}" fill="#FFFF00"/>
      `)
    },
    {
      name: "China",
      capital: "Beijing",
      region: "Asia",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#DE2910"/>
        <polygon points="${starPoints(165, 160, 82, 31)}" fill="#FFDE00"/>
        <polygon points="${starPoints(295, 78, 26, 10)}" fill="#FFDE00"/>
        <polygon points="${starPoints(345, 130, 26, 10)}" fill="#FFDE00"/>
        <polygon points="${starPoints(345, 200, 26, 10)}" fill="#FFDE00"/>
        <polygon points="${starPoints(295, 252, 26, 10)}" fill="#FFDE00"/>
      `)
    },
    {
      name: "Indonesia",
      capital: "Jakarta",
      region: "Asia",
      svg: svgWrap(hStripes(["#FF0000", "#FFFFFF"]))
    },
    {
      name: "Thailand",
      capital: "Bangkok",
      region: "Asia",
      svg: svgWrap(`
        <rect x="0" y="0" width="900" height="100" fill="#A51931"/>
        <rect x="0" y="100" width="900" height="100" fill="#F4F5F8"/>
        <rect x="0" y="200" width="900" height="200" fill="#2D2A4A"/>
        <rect x="0" y="400" width="900" height="100" fill="#F4F5F8"/>
        <rect x="0" y="500" width="900" height="100" fill="#A51931"/>
      `)
    },
    {
      name: "India",
      capital: "New Delhi",
      region: "Asia",
      svg: svgWrap(`
        ${hStripes(["#FF9933", "#FFFFFF", "#138808"])}
        <circle cx="450" cy="300" r="78" fill="none" stroke="#000080" stroke-width="10"/>
        <circle cx="450" cy="300" r="14" fill="#000080"/>
        ${Array.from({ length: 12 })
          .map((_, i) => {
            const a = (i * Math.PI) / 6;
            const x1 = 450 + 74 * Math.cos(a);
            const y1 = 300 + 74 * Math.sin(a);
            const x2 = 450 - 74 * Math.cos(a);
            const y2 = 300 - 74 * Math.sin(a);
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#000080" stroke-width="4"/>`;
          })
          .join("")}
      `)
    },
    {
      name: "South Korea",
      capital: "Seoul",
      region: "Asia",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#FFFFFF"/>
        <path d="M 450,150 A 150,150 0 0,1 450,450 A 75,75 0 0,1 450,300 A 75,75 0 0,0 450,150 Z" fill="#CD2E3A"/>
        <path d="M 450,450 A 150,150 0 0,1 450,150 A 75,75 0 0,1 450,300 A 75,75 0 0,0 450,450 Z" fill="#0047A0"/>
        <g stroke="#000000" stroke-width="18">
          <line x1="170" y1="120" x2="250" y2="200"/>
          <line x1="145" y1="145" x2="225" y2="225"/>
          <line x1="120" y1="170" x2="200" y2="250"/>
          <line x1="650" y1="400" x2="730" y2="480"/>
          <line x1="675" y1="375" x2="755" y2="455"/>
          <line x1="700" y1="350" x2="780" y2="430"/>
        </g>
      `)
    },
    {
      name: "Turkey",
      capital: "Ankara",
      region: "Asia",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#E30A17"/>
        <circle cx="375" cy="300" r="150" fill="#FFFFFF"/>
        <circle cx="412" cy="300" r="120" fill="#E30A17"/>
        <polygon points="${starPoints(545, 300, 68, 26)}" fill="#FFFFFF"/>
      `)
    },
    {
      name: "United Arab Emirates",
      capital: "Abu Dhabi",
      region: "Asia",
      svg: svgWrap(`
        ${hStripes(["#00732F", "#FFFFFF", "#000000"])}
        <rect x="0" y="0" width="225" height="600" fill="#FF0000"/>
      `)
    },

    // Americas
    {
      name: "United States",
      capital: "Washington, D.C.",
      region: "Americas",
      svg: svgWrap(`
        ${hStripes([
          "#B22234",
          "#FFFFFF",
          "#B22234",
          "#FFFFFF",
          "#B22234",
          "#FFFFFF",
          "#B22234",
          "#FFFFFF",
          "#B22234",
          "#FFFFFF",
          "#B22234",
          "#FFFFFF",
          "#B22234"
        ])}
        <rect x="0" y="0" width="380" height="323" fill="#3C3B6E"/>
        ${[0, 1, 2, 3, 4]
          .map((row) =>
            [0, 1, 2, 3, 4, 5]
              .map(
                (col) =>
                  `<polygon points="${starPoints(36 + col * 61, 35 + row * 63, 16, 6)}" fill="#FFFFFF"/>`
              )
              .join("")
          )
          .join("")}
      `)
    },
    {
      name: "Canada",
      capital: "Ottawa",
      region: "Americas",
      svg: svgWrap(`
        <rect x="0" y="0" width="225" height="600" fill="#FF0000"/>
        <rect x="225" y="0" width="450" height="600" fill="#FFFFFF"/>
        <rect x="675" y="0" width="225" height="600" fill="#FF0000"/>
        <path d="M450,120 L482,215 L540,195 L515,275 L585,260 L565,305 L615,325 L540,380 L555,415 L465,405 L465,485 L435,485 L435,405 L345,415 L360,380 L285,325 L335,305 L315,260 L385,275 L360,195 L418,215 Z" fill="#FF0000"/>
      `)
    },
    {
      name: "Brazil",
      capital: "Brasília",
      region: "Americas",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#009C3B"/>
        <polygon points="450,75 810,300 450,525 90,300" fill="#FFDF00"/>
        <circle cx="450" cy="300" r="135" fill="#002776"/>
        <path d="M 320,275 Q 450,230 580,325" fill="none" stroke="#FFFFFF" stroke-width="24"/>
      `)
    },
    {
      name: "Argentina",
      capital: "Buenos Aires",
      region: "Americas",
      svg: svgWrap(`
        ${hStripes(["#74ACDF", "#FFFFFF", "#74ACDF"])}
        <circle cx="450" cy="300" r="64" fill="#F6B40E" stroke="#85340A" stroke-width="4"/>
      `)
    },
    {
      name: "Colombia",
      capital: "Bogotá",
      region: "Americas",
      svg: svgWrap(`
        <rect x="0" y="0" width="900" height="300" fill="#FCD116"/>
        <rect x="0" y="300" width="900" height="150" fill="#003893"/>
        <rect x="0" y="450" width="900" height="150" fill="#CE1126"/>
      `)
    },
    {
      name: "Peru",
      capital: "Lima",
      region: "Americas",
      svg: svgWrap(vStripes(["#D91023", "#FFFFFF", "#D91023"]))
    },
    {
      name: "Chile",
      capital: "Santiago",
      region: "Americas",
      svg: svgWrap(`
        <rect x="0" y="0" width="900" height="300" fill="#FFFFFF"/>
        <rect x="0" y="300" width="900" height="300" fill="#D52B1E"/>
        <rect x="0" y="0" width="300" height="300" fill="#0039A6"/>
        <polygon points="${starPoints(150, 150, 75, 29)}" fill="#FFFFFF"/>
      `)
    },
    {
      name: "Jamaica",
      capital: "Kingston",
      region: "Americas",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#009B3A"/>
        <polygon points="0,0 450,300 0,600" fill="#000000"/>
        <polygon points="900,0 450,300 900,600" fill="#000000"/>
        <line x1="0" y1="0" x2="900" y2="600" stroke="#FED100" stroke-width="85"/>
        <line x1="900" y1="0" x2="0" y2="600" stroke="#FED100" stroke-width="85"/>
      `)
    },
    {
      name: "Cuba",
      capital: "Havana",
      region: "Americas",
      svg: svgWrap(`
        ${hStripes(["#002A8F", "#FFFFFF", "#002A8F", "#FFFFFF", "#002A8F"])}
        <polygon points="0,0 480,300 0,600" fill="#CB1515"/>
        <polygon points="${starPoints(165, 300, 82, 31)}" fill="#FFFFFF"/>
      `)
    },

    // Africa & Oceania
    {
      name: "Nigeria",
      capital: "Abuja",
      region: "Africa & Oceania",
      svg: svgWrap(vStripes(["#008751", "#FFFFFF", "#008751"]))
    },
    {
      name: "Morocco",
      capital: "Rabat",
      region: "Africa & Oceania",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#C1272D"/>
        <polygon points="450,180 488,295 608,295 510,365 548,480 450,410 352,480 390,365 292,295 412,295" fill="none" stroke="#006233" stroke-width="22"/>
      `)
    },
    {
      name: "South Africa",
      capital: "Pretoria",
      region: "Africa & Oceania",
      svg: svgWrap(`
        <rect x="0" y="0" width="900" height="300" fill="#E03C31"/>
        <rect x="0" y="300" width="900" height="300" fill="#001489"/>
        <path d="M 0,60 L 360,300 L 0,540" fill="#000000" stroke="#FFB81C" stroke-width="40"/>
        <path d="M 0,0 L 420,250 L 900,250 L 900,350 L 420,350 L 0,600" fill="none" stroke="#FFFFFF" stroke-width="140"/>
        <path d="M 0,0 L 420,250 L 900,250 L 900,350 L 420,350 L 0,600" fill="none" stroke="#007749" stroke-width="95"/>
        <polygon points="0,85 320,300 0,515" fill="#000000"/>
      `)
    },
    {
      name: "Egypt",
      capital: "Cairo",
      region: "Africa & Oceania",
      svg: svgWrap(`
        ${hStripes(["#CE1126", "#FFFFFF", "#000000"])}
        <polygon points="450,235 485,310 470,360 430,360 415,310" fill="#C09300"/>
      `)
    },
    {
      name: "Australia",
      capital: "Canberra",
      region: "Africa & Oceania",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#012169"/>
        <g transform="scale(0.5)">
          <rect width="900" height="600" fill="#012169"/>
          <line x1="0" y1="0" x2="900" y2="600" stroke="#FFFFFF" stroke-width="110"/>
          <line x1="900" y1="0" x2="0" y2="600" stroke="#FFFFFF" stroke-width="110"/>
          <line x1="0" y1="0" x2="900" y2="600" stroke="#C8102E" stroke-width="50"/>
          <line x1="900" y1="0" x2="0" y2="600" stroke="#C8102E" stroke-width="50"/>
          <rect x="375" y="0" width="150" height="600" fill="#FFFFFF"/>
          <rect x="0" y="225" width="900" height="150" fill="#FFFFFF"/>
          <rect x="405" y="0" width="90" height="600" fill="#C8102E"/>
          <rect x="0" y="255" width="900" height="90" fill="#C8102E"/>
        </g>
        <polygon points="${starPoints(225, 450, 70, 28)}" fill="#FFFFFF"/>
        <polygon points="${starPoints(675, 130, 34, 14)}" fill="#FFFFFF"/>
        <polygon points="${starPoints(580, 250, 34, 14)}" fill="#FFFFFF"/>
        <polygon points="${starPoints(760, 220, 34, 14)}" fill="#FFFFFF"/>
        <polygon points="${starPoints(675, 450, 34, 14)}" fill="#FFFFFF"/>
      `)
    },
    {
      name: "New Zealand",
      capital: "Wellington",
      region: "Africa & Oceania",
      svg: svgWrap(`
        <rect width="900" height="600" fill="#012169"/>
        <g transform="scale(0.5)">
          <rect width="900" height="600" fill="#012169"/>
          <line x1="0" y1="0" x2="900" y2="600" stroke="#FFFFFF" stroke-width="110"/>
          <line x1="900" y1="0" x2="0" y2="600" stroke="#FFFFFF" stroke-width="110"/>
          <line x1="0" y1="0" x2="900" y2="600" stroke="#C8102E" stroke-width="50"/>
          <line x1="900" y1="0" x2="0" y2="600" stroke="#C8102E" stroke-width="50"/>
          <rect x="375" y="0" width="150" height="600" fill="#FFFFFF"/>
          <rect x="0" y="225" width="900" height="150" fill="#FFFFFF"/>
          <rect x="405" y="0" width="90" height="600" fill="#C8102E"/>
          <rect x="0" y="255" width="900" height="90" fill="#C8102E"/>
        </g>
        <polygon points="${starPoints(675, 125, 36, 15)}" fill="#CC142B" stroke="#FFFFFF" stroke-width="6"/>
        <polygon points="${starPoints(585, 245, 32, 13)}" fill="#CC142B" stroke="#FFFFFF" stroke-width="6"/>
        <polygon points="${starPoints(755, 215, 30, 12)}" fill="#CC142B" stroke="#FFFFFF" stroke-width="6"/>
        <polygon points="${starPoints(675, 445, 40, 16)}" fill="#CC142B" stroke="#FFFFFF" stroke-width="6"/>
      `)
    }
  ];

  const MODE_LABELS = {
    classic: "Classic",
    timed: "Time Attack",
    endless: "Survival"
  };

  const CLASSIC_LENGTH = 10;
  const TIMED_SECONDS = 60;
  const ENDLESS_LIVES = 3;
  const STORAGE_KEY = "atlas_flag_best_scores_v1";
  const THEME_KEY = "atlas_flag_theme_v1";

  const state = {
    mode: "classic",
    region: "all",
    screen: "start",
    pool: [],
    deck: [],
    currentIndex: 0,
    currentCountry: null,
    options: [],
    answered: false,
    hintUsed: false,
    score: 0,
    streak: 0,
    bestStreak: 0,
    lives: ENDLESS_LIVES,
    timeLeft: TIMED_SECONDS,
    timerId: null,
    history: []
  };

  // DOM references
  const el = {
    scoreValue: document.getElementById("scoreValue"),
    streakValue: document.getElementById("streakValue"),
    statusLabel: document.getElementById("statusLabel"),
    statusValue: document.getElementById("statusValue"),

    startScreen: document.getElementById("startScreen"),
    gameScreen: document.getElementById("gameScreen"),
    resultsScreen: document.getElementById("resultsScreen"),

    modeSelector: document.getElementById("modeSelector"),
    regionSelector: document.getElementById("regionSelector"),
    bestScoreDisplay: document.getElementById("bestScoreDisplay"),
    startBtn: document.getElementById("startBtn"),

    progressBar: document.getElementById("progressBar"),
    activeModeTag: document.getElementById("activeModeTag"),
    quitBtn: document.getElementById("quitBtn"),
    flagContainer: document.getElementById("flagContainer"),
    hintBtn: document.getElementById("hintBtn"),
    hintText: document.getElementById("hintText"),
    optionsGrid: document.getElementById("optionsGrid"),
    feedbackBar: document.getElementById("feedbackBar"),
    feedbackTitle: document.getElementById("feedbackTitle"),
    feedbackDetail: document.getElementById("feedbackDetail"),
    nextBtn: document.getElementById("nextBtn"),

    resultsKicker: document.getElementById("resultsKicker"),
    finalScore: document.getElementById("finalScore"),
    resultsSummary: document.getElementById("resultsSummary"),
    statAccuracy: document.getElementById("statAccuracy"),
    statStreak: document.getElementById("statStreak"),
    statBest: document.getElementById("statBest"),
    reviewList: document.getElementById("reviewList"),
    changeModeBtn: document.getElementById("changeModeBtn"),
    playAgainBtn: document.getElementById("playAgainBtn"),
    themeToggle: document.getElementById("themeToggle")
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function loadBestScores() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveBestScore(mode, score) {
    const scores = loadBestScores();
    const prev = scores[mode] || 0;
    if (score > prev) {
      scores[mode] = score;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
    return Math.max(prev, score);
  }

  function updateStartBestBadge() {
    const scores = loadBestScores();
    const best = scores[state.mode] || 0;
    el.bestScoreDisplay.innerHTML = `Best (${MODE_LABELS[state.mode]}): <strong>${best}</strong>`;
  }

  function showScreen(name) {
    state.screen = name;
    el.startScreen.classList.toggle("hidden", name !== "start");
    el.gameScreen.classList.toggle("hidden", name !== "game");
    el.resultsScreen.classList.toggle("hidden", name !== "results");
  }

  function updateHud() {
    el.scoreValue.textContent = state.score;
    el.streakValue.textContent = state.streak;
    el.statusValue.classList.remove("timer-low");

    if (state.mode === "classic") {
      el.statusLabel.textContent = "Flag";
      const current = Math.min(state.currentIndex + 1, CLASSIC_LENGTH);
      el.statusValue.textContent = `${current} / ${CLASSIC_LENGTH}`;
      const pct = ((state.currentIndex + (state.answered ? 1 : 0)) / CLASSIC_LENGTH) * 100;
      el.progressBar.style.width = `${pct}%`;
    } else if (state.mode === "timed") {
      el.statusLabel.textContent = "Time";
      el.statusValue.textContent = `${state.timeLeft}s`;
      if (state.timeLeft <= 10) {
        el.statusValue.classList.add("timer-low");
      }
      el.progressBar.style.width = `${(state.timeLeft / TIMED_SECONDS) * 100}%`;
    } else {
      el.statusLabel.textContent = "Lives";
      el.statusValue.textContent = "♥".repeat(state.lives) + "♡".repeat(ENDLESS_LIVES - state.lives);
      el.progressBar.style.width = `${(state.lives / ENDLESS_LIVES) * 100}%`;
    }
  }

  function buildPool() {
    const filtered =
      state.region === "all"
        ? COUNTRIES
        : COUNTRIES.filter((c) => c.region === state.region);
    return filtered;
  }

  function startTimer() {
    stopTimer();
    state.timerId = window.setInterval(() => {
      state.timeLeft -= 1;
      updateHud();
      if (state.timeLeft <= 0) {
        stopTimer();
        finishGame("Time's Up");
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startGame() {
    stopTimer();
    state.pool = buildPool();
    state.deck = shuffle(state.pool);
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.lives = ENDLESS_LIVES;
    state.timeLeft = TIMED_SECONDS;
    state.history = [];

    const regionLabel = state.region === "all" ? "All Regions" : state.region;
    el.activeModeTag.textContent = `${MODE_LABELS[state.mode]} · ${regionLabel}`;

    showScreen("game");
    loadQuestion();

    if (state.mode === "timed") {
      startTimer();
    }
  }

  function pickDistractors(target) {
    // Prefer distractors from the same pool; fall back to global COUNTRIES if pool is small
    const samePool = state.pool.filter((c) => c.name !== target.name);
    let distractors = shuffle(samePool).slice(0, 3);
    if (distractors.length < 3) {
      const extra = shuffle(
        COUNTRIES.filter((c) => c.name !== target.name && !distractors.includes(c))
      ).slice(0, 3 - distractors.length);
      distractors = distractors.concat(extra);
    }
    return distractors;
  }

  function loadQuestion() {
    if (state.mode === "classic" && state.currentIndex >= CLASSIC_LENGTH) {
      finishGame("Round Complete");
      return;
    }

    if (state.currentIndex >= state.deck.length) {
      state.deck = shuffle(state.pool);
      state.currentIndex = 0;
    }

    state.answered = false;
    state.hintUsed = false;
    state.currentCountry = state.deck[state.currentIndex];
    state.options = shuffle([state.currentCountry, ...pickDistractors(state.currentCountry)]);

    el.flagContainer.innerHTML = state.currentCountry.svg;
    el.hintBtn.disabled = false;
    el.hintBtn.classList.remove("hidden");
    el.hintText.classList.add("hidden");
    el.hintText.textContent = "";

    el.feedbackBar.classList.remove("is-correct", "is-wrong");
    el.feedbackTitle.textContent = "";
    el.feedbackDetail.textContent = "";
    el.nextBtn.classList.add("hidden");

    el.optionsGrid.innerHTML = "";
    state.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.name = opt.name;
      btn.innerHTML = `<span class="option-key">${idx + 1}</span><span>${opt.name}</span>`;
      btn.addEventListener("click", () => handleAnswer(opt.name));
      el.optionsGrid.appendChild(btn);
    });

    updateHud();
  }

  function revealHint() {
    if (state.answered || state.hintUsed) return;
    state.hintUsed = true;
    el.hintBtn.classList.add("hidden");
    el.hintText.textContent = `${state.currentCountry.region} · ${state.currentCountry.capital}`;
    el.hintText.classList.remove("hidden");
  }

  function handleAnswer(selectedName) {
    if (state.answered) return;
    state.answered = true;

    const correctName = state.currentCountry.name;
    const isCorrect = selectedName === correctName;

    if (isCorrect) {
      const points = state.hintUsed ? 5 : 10;
      const streakBonus = state.streak >= 2 ? 2 : 0;
      state.score += points + streakBonus;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
    } else {
      state.streak = 0;
      if (state.mode === "endless") {
        state.lives -= 1;
      }
    }

    state.history.push({
      country: state.currentCountry,
      correct: isCorrect,
      chosen: selectedName
    });

    // Style options
    const buttons = el.optionsGrid.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      const name = btn.dataset.name;
      if (name === correctName) {
        btn.classList.add("correct");
      } else if (name === selectedName && !isCorrect) {
        btn.classList.add("wrong");
      } else {
        btn.classList.add("dimmed");
      }
    });

    el.feedbackBar.classList.add(isCorrect ? "is-correct" : "is-wrong");
    el.feedbackTitle.textContent = isCorrect ? "Correct" : `It's ${correctName}`;
    el.feedbackDetail.textContent = `${state.currentCountry.capital} · ${state.currentCountry.region}`;

    const isLastClassic = state.mode === "classic" && state.currentIndex + 1 >= CLASSIC_LENGTH;
    const isOutOfLives = state.mode === "endless" && state.lives <= 0;
    el.nextBtn.classList.remove("hidden");
    el.nextBtn.innerHTML =
      isLastClassic || isOutOfLives ? `Results <kbd>↵</kbd>` : `Next <kbd>↵</kbd>`;

    updateHud();
  }

  function nextQuestion() {
    if (!state.answered) return;
    if (state.mode === "endless" && state.lives <= 0) {
      finishGame("Out of Lives");
      return;
    }
    state.currentIndex += 1;
    if (state.mode === "classic" && state.currentIndex >= CLASSIC_LENGTH) {
      finishGame("Round Complete");
      return;
    }
    loadQuestion();
  }

  function finishGame(kickerText) {
    stopTimer();
    el.progressBar.style.width = "0%";
    const total = state.history.length;
    const correctCount = state.history.filter((h) => h.correct).length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const best = saveBestScore(state.mode, state.score);

    el.resultsKicker.textContent = kickerText;
    el.finalScore.textContent = state.score;
    el.resultsSummary.textContent = `You identified ${correctCount} out of ${total} flags correctly.`;
    el.statAccuracy.textContent = `${accuracy}%`;
    el.statStreak.textContent = state.bestStreak;
    el.statBest.textContent = best;

    el.reviewList.innerHTML = "";
    if (state.history.length === 0) {
      el.reviewList.innerHTML = `<li class="review-item"><span class="muted">No flags answered in this round.</span></li>`;
    } else {
      state.history.forEach((item) => {
        const li = document.createElement("li");
        li.className = "review-item";
        li.innerHTML = `
          <div class="review-country">
            <span class="review-mini-flag">${item.country.svg}</span>
            <span>${item.country.name}</span>
          </div>
          <span class="review-badge ${item.correct ? "ok" : "miss"}">
            ${item.correct ? "Correct" : `Picked: ${item.chosen}`}
          </span>
        `;
        el.reviewList.appendChild(li);
      });
    }

    showScreen("results");
    updateStartBestBadge();
  }

  // Event listeners
  el.modeSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg-btn");
    if (!btn) return;
    state.mode = btn.dataset.mode;
    el.modeSelector.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
    updateStartBestBadge();
  });

  el.regionSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    state.region = btn.dataset.region;
    el.regionSelector.querySelectorAll(".pill-btn").forEach((b) => b.classList.toggle("active", b === btn));
  });

  el.startBtn.addEventListener("click", startGame);
  el.hintBtn.addEventListener("click", revealHint);
  el.nextBtn.addEventListener("click", nextQuestion);
  el.quitBtn.addEventListener("click", () => finishGame("Round Ended"));
  el.playAgainBtn.addEventListener("click", startGame);
  el.changeModeBtn.addEventListener("click", () => {
    stopTimer();
    showScreen("start");
    updateStartBestBadge();
  });

  document.addEventListener("keydown", (e) => {
    if (state.screen !== "game") return;

    if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (state.options[idx]) {
        handleAnswer(state.options[idx].name);
      }
    } else if (!state.answered && (e.key === "h" || e.key === "H")) {
      revealHint();
    } else if (state.answered && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      nextQuestion();
    }
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    el.themeToggle.setAttribute("aria-pressed", String(isDark));
    el.themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      // Ignore storage errors
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  el.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors
    }
  });

  initTheme();
  updateStartBestBadge();
})();
