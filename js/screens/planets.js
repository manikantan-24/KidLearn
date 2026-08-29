/**
 * Akshara — Planets Screen
 * Solar system explorer + levelled quiz (L1–L4)
 */

import { SFX, Speech } from '../core/audio.js';
import { LS } from '../core/storage.js';
import { getDefaultLevel, filterByLevel, renderLevelPicker, LEVEL_META } from '../core/levels.js';

// ============================================================
// PLANET DATA
// ============================================================
const PLANETS = [
  {
    id: 'sun', name: 'The Sun', emoji: '☀️', type: 'star',
    order: 0, color1: '#FFD166', color2: '#FF6B35',
    diameter: '1,391,000 km', distance: 'Centre of Solar System',
    moons: 0, rings: false, dayLength: 'N/A', yearLength: 'N/A',
    nickname: 'Our Star',
    facts: [
      '🔥 The Sun is a giant ball of hot glowing gas called plasma',
      '⚡ It takes 8 minutes for sunlight to travel to Earth',
      '🌌 The Sun contains 99.8% of all the mass in our Solar System',
      '💛 Its surface is about 5,500°C — the core reaches 15 million°C!',
      '🌍 Around 1.3 million Earths could fit inside the Sun',
    ],
  },
  {
    id: 'mercury', name: 'Mercury', emoji: '⚫', type: 'planet',
    order: 1, color1: '#9CA3AF', color2: '#4B5563',
    diameter: '4,879 km', distance: '57.9 million km from Sun',
    moons: 0, rings: false, dayLength: '59 Earth days', yearLength: '88 Earth days',
    nickname: 'The Speedy Planet',
    facts: [
      '🏃 Mercury travels around the Sun faster than any other planet',
      '🌡️ Temperatures swing wildly — from -180°C at night to 430°C in daytime',
      '🌑 Mercury has no moons and no rings',
      '🌫️ It has almost no atmosphere — so no wind or weather',
      '🔭 Mercury looks a lot like our Moon, covered in craters',
    ],
  },
  {
    id: 'venus', name: 'Venus', emoji: '🟡', type: 'planet',
    order: 2, color1: '#F59E0B', color2: '#B45309',
    diameter: '12,104 km', distance: '108.2 million km from Sun',
    moons: 0, rings: false, dayLength: '243 Earth days', yearLength: '225 Earth days',
    nickname: 'The Hottest Planet',
    facts: [
      '🔥 Venus is the hottest planet — even hotter than Mercury!',
      '🔄 Venus spins backwards — the Sun rises in the west there',
      '⏰ A day on Venus is longer than its whole year!',
      '✨ Venus is the brightest planet — you can see it without a telescope',
      '☁️ Thick toxic clouds trap heat, making it 465°C on the surface',
    ],
  },
  {
    id: 'earth', name: 'Earth', emoji: '🌍', type: 'planet',
    order: 3, color1: '#22C55E', color2: '#1D4ED8',
    diameter: '12,742 km', distance: '149.6 million km from Sun',
    moons: 1, rings: false, dayLength: '24 hours', yearLength: '365.25 days',
    nickname: 'Our Home',
    facts: [
      '🌊 About 71% of Earth\'s surface is covered by water',
      '🛡️ Earth has a magnetic field that protects us from solar wind',
      '🌙 Our Moon stabilises Earth\'s tilt, giving us stable seasons',
      '🦕 Earth is the only planet known to have life on it',
      '💨 Earth\'s atmosphere is mostly nitrogen (78%) and oxygen (21%)',
    ],
  },
  {
    id: 'mars', name: 'Mars', emoji: '🔴', type: 'planet',
    order: 4, color1: '#EF4444', color2: '#B91C1C',
    diameter: '6,779 km', distance: '227.9 million km from Sun',
    moons: 2, rings: false, dayLength: '24 hours 37 mins', yearLength: '687 Earth days',
    nickname: 'The Red Planet',
    facts: [
      '🔴 Mars is red because its soil is full of iron oxide — rust!',
      '🌋 Olympus Mons on Mars is the largest volcano in the Solar System',
      '🤖 Several robotic rovers have explored Mars\'s surface',
      '🌙 Mars has two small moons: Phobos and Deimos',
      '🏜️ Mars has the longest canyon in the Solar System — Valles Marineris',
    ],
  },
  {
    id: 'jupiter', name: 'Jupiter', emoji: '🟠', type: 'planet',
    order: 5, color1: '#F97316', color2: '#7C3AED',
    diameter: '139,820 km', distance: '778.5 million km from Sun',
    moons: 95, rings: true, dayLength: '10 hours', yearLength: '12 Earth years',
    nickname: 'The Giant Planet',
    facts: [
      '🏆 Jupiter is the largest planet — 1,300 Earths could fit inside!',
      '🌀 The Great Red Spot is a storm bigger than Earth that has raged for 350+ years',
      '🌙 Jupiter has 95 known moons — including the four large Galilean moons',
      '🛡️ Jupiter acts like a shield, pulling in comets and asteroids',
      '⚡ Jupiter has the strongest magnetic field of any planet',
    ],
  },
  {
    id: 'saturn', name: 'Saturn', emoji: '🪐', type: 'planet',
    order: 6, color1: '#EAB308', color2: '#A16207',
    diameter: '116,460 km', distance: '1,432 million km from Sun',
    moons: 146, rings: true, dayLength: '10 hours 42 mins', yearLength: '29 Earth years',
    nickname: 'The Ringed Planet',
    facts: [
      '💍 Saturn\'s stunning rings are made of billions of ice chunks and rocks',
      '🫧 Saturn is so light it could float on water!',
      '🌙 Saturn has 146 known moons — the most of any planet',
      '🪐 Its largest moon, Titan, has lakes of liquid methane',
      '🔭 Galileo first spotted Saturn\'s rings in 1610',
    ],
  },
  {
    id: 'uranus', name: 'Uranus', emoji: '🔵', type: 'planet',
    order: 7, color1: '#06B6D4', color2: '#0891B2',
    diameter: '50,724 km', distance: '2,867 million km from Sun',
    moons: 27, rings: true, dayLength: '17 hours 14 mins', yearLength: '84 Earth years',
    nickname: 'The Sideways Planet',
    facts: [
      '🔄 Uranus spins on its side — its axis is tilted 98°!',
      '❄️ Uranus is the coldest planet with temperatures as low as -224°C',
      '💙 Its blue-green colour comes from methane gas in its atmosphere',
      '🌙 Uranus has 27 known moons, all named after Shakespeare characters',
      '💍 Uranus has 13 faint rings that are hard to see',
    ],
  },
  {
    id: 'neptune', name: 'Neptune', emoji: '💙', type: 'planet',
    order: 8, color1: '#3B82F6', color2: '#1D4ED8',
    diameter: '49,244 km', distance: '4,515 million km from Sun',
    moons: 16, rings: true, dayLength: '16 hours', yearLength: '165 Earth years',
    nickname: 'The Windy Planet',
    facts: [
      '💨 Neptune has the strongest winds in the Solar System — up to 2,100 km/h!',
      '🔭 Neptune was discovered by maths before it was seen through a telescope',
      '💙 Methane gives Neptune its deep blue colour',
      '🌙 Its largest moon Triton orbits backwards and is slowly spiralling inward',
      '🥶 Neptune is the farthest planet and extremely cold — about -214°C',
    ],
  },
];

// ============================================================
// QUIZ DATA  (level 1–4)
// ============================================================
const QUIZ = [
  // ── Level 1 ─────────────────────────────────────────────
  { level:1, q:'Which planet do we live on?',                  a:'Earth',    choices:['Mars','Earth','Venus','Jupiter'] },
  { level:1, q:'What colour is Mars?',                          a:'Red',      choices:['Blue','Green','Red','Yellow'] },
  { level:1, q:'Which planet is the biggest?',                  a:'Jupiter',  choices:['Saturn','Jupiter','Earth','Neptune'] },
  { level:1, q:'Which planet has beautiful rings around it?',   a:'Saturn',   choices:['Earth','Mars','Saturn','Mercury'] },
  { level:1, q:'How many planets are in our Solar System?',     a:'8',        choices:['6','7','8','9'] },
  { level:1, q:'What do we call the hot star in the middle of our Solar System?', a:'The Sun', choices:['The Moon','A Star','The Sun','Mars'] },
  { level:1, q:'Which planet is covered in red dust?',          a:'Mars',     choices:['Venus','Mars','Jupiter','Saturn'] },
  { level:1, q:'What does Earth look like from space?',         a:'Blue and green', choices:['Red and orange','Blue and green','Yellow and white','Purple and silver'] },
  { level:1, q:'Which planet looks like it has a big orange spot?', a:'Jupiter', choices:['Saturn','Mars','Jupiter','Venus'] },
  { level:1, q:'Which planet is closest to the Sun?',           a:'Mercury',  choices:['Venus','Earth','Mars','Mercury'] },
  { level:1, q:'What shape is the path a planet travels around the Sun?', a:'Oval (ellipse)', choices:['Square','Triangle','Straight line','Oval (ellipse)'] },
  { level:1, q:'Which planet has a Moon that we can see at night?', a:'Earth', choices:['Mars','Venus','Earth','Mercury'] },
  { level:1, q:'What is the name of Earth\'s moon?',            a:'The Moon', choices:['Titan','Phobos','The Moon','Europa'] },
  { level:1, q:'Which planet is the SMALLEST?',                 a:'Mercury',  choices:['Mars','Mercury','Venus','Pluto'] },
  { level:1, q:'Which is hotter — closer or farther from the Sun?', a:'Closer', choices:['Farther','Same temperature','Closer','Depends on the day'] },

  // ── Level 2 ─────────────────────────────────────────────
  { level:2, q:'How many moons does Earth have?',               a:'1',        choices:['0','1','2','4'] },
  { level:2, q:'What are Saturn\'s rings made of?',             a:'Ice and rock', choices:['Gas and fire','Ice and rock','Sand and dust','Water and clouds'] },
  { level:2, q:'Which planet is called the Red Planet?',        a:'Mars',     choices:['Jupiter','Saturn','Mars','Venus'] },
  { level:2, q:'Which planet is second from the Sun?',          a:'Venus',    choices:['Mercury','Earth','Venus','Mars'] },
  { level:2, q:'What is the big storm on Jupiter called?',      a:'The Great Red Spot', choices:['The Big Swirl','Hurricane Rex','The Great Red Spot','The Mega Storm'] },
  { level:2, q:'How many moons does Mercury have?',             a:'0',        choices:['1','2','0','3'] },
  { level:2, q:'Which planet has the most moons?',              a:'Saturn',   choices:['Jupiter','Neptune','Saturn','Uranus'] },
  { level:2, q:'Which planet is between Earth and Jupiter?',    a:'Mars',     choices:['Venus','Saturn','Mars','Uranus'] },
  { level:2, q:'Which planet takes the longest to orbit the Sun?', a:'Neptune', choices:['Saturn','Uranus','Jupiter','Neptune'] },
  { level:2, q:'What do we call the path a planet travels around the Sun?', a:'Orbit', choices:['Route','Path','Orbit','Circuit'] },
  { level:2, q:'Which planet has the shortest day (spins fastest)?', a:'Jupiter', choices:['Earth','Mars','Venus','Jupiter'] },
  { level:2, q:'Which planet is 4th from the Sun?',             a:'Mars',     choices:['Venus','Earth','Mars','Jupiter'] },
  { level:2, q:'How long does it take Earth to orbit the Sun?', a:'365 days', choices:['100 days','365 days','24 hours','30 days'] },
  { level:2, q:'Which planet is famous for being very hot — even hotter than Mercury?', a:'Venus', choices:['Mars','Jupiter','Venus','Saturn'] },
  { level:2, q:'How many planets are between Mars and Neptune?', a:'3 (Jupiter, Saturn, Uranus)', choices:['1','2','3 (Jupiter, Saturn, Uranus)','4'] },

  // ── Level 3 ─────────────────────────────────────────────
  { level:3, q:'Which planet spins on its side (tilted 98°)?',  a:'Uranus',   choices:['Neptune','Saturn','Uranus','Venus'] },
  { level:3, q:'What gas makes Uranus and Neptune appear blue?', a:'Methane', choices:['Oxygen','Helium','Methane','Nitrogen'] },
  { level:3, q:'What is the name of the largest volcano in the Solar System?', a:'Olympus Mons', choices:['Mauna Kea','Olympus Mons','Vesuvius','Tharsis'] },
  { level:3, q:'Which planet is the least dense — so light it could float on water?', a:'Saturn', choices:['Uranus','Neptune','Jupiter','Saturn'] },
  { level:3, q:'What are the four large moons of Jupiter called (as a group)?', a:'Galilean moons', choices:['Trojan moons','Galilean moons','Titan moons','Inner moons'] },
  { level:3, q:'Is Pluto a planet?',                            a:'No — it\'s a dwarf planet', choices:['Yes — the 9th planet','No — it\'s a dwarf planet','Yes — the 10th planet','No — it\'s a moon of Neptune'] },
  { level:3, q:'Which planet has the strongest winds in the Solar System?', a:'Neptune', choices:['Jupiter','Saturn','Uranus','Neptune'] },
  { level:3, q:'How long does one year on Neptune last?',       a:'165 Earth years', choices:['84 Earth years','29 Earth years','12 Earth years','165 Earth years'] },
  { level:3, q:'What protects Earth from harmful solar wind?',  a:'Earth\'s magnetic field', choices:['The ozone layer','The Moon','Earth\'s magnetic field','Thick clouds'] },
  { level:3, q:'What percentage of Earth\'s surface is water?', a:'71%',      choices:['50%','60%','71%','90%'] },
  { level:3, q:'Which planet has a moon called Titan with lakes of methane?', a:'Saturn', choices:['Jupiter','Neptune','Saturn','Uranus'] },
  { level:3, q:'What is the Great Red Spot on Jupiter?',        a:'A giant storm',  choices:['A giant volcano','A giant crater','A giant storm','A giant ocean'] },
  { level:3, q:'How many moons does Mars have?',                a:'2',        choices:['0','1','2','4'] },
  { level:3, q:'Which planet was the first to be discovered using maths before being seen?', a:'Neptune', choices:['Uranus','Saturn','Neptune','Pluto'] },
  { level:3, q:'What is the name of the longest canyon in the Solar System (on Mars)?', a:'Valles Marineris', choices:['Grand Canyon','Hellas Basin','Valles Marineris','Tharsis Rise'] },

  // ── Level 4 ─────────────────────────────────────────────
  { level:4, q:'What is the name of Mars\'s largest moon?',     a:'Phobos',   choices:['Deimos','Titan','Phobos','Europa'] },
  { level:4, q:'How many Earth days does Mercury take to orbit the Sun?', a:'88', choices:['29','88','365','225'] },
  { level:4, q:'What unit equals the average distance from Earth to the Sun?', a:'1 Astronomical Unit (AU)', choices:['1 Light Year','1 Parsec','1 Astronomical Unit (AU)','1 Kilometre'] },
  { level:4, q:'Which two planets have no moons at all?',        a:'Mercury and Venus', choices:['Mercury and Mars','Venus and Mars','Mercury and Venus','Earth and Mercury'] },
  { level:4, q:'Neptune\'s largest moon orbits backwards — what is its name?', a:'Triton', choices:['Nereid','Proteus','Triton','Galatea'] },
  { level:4, q:'On Venus, a day is longer than a year. Why?',   a:'Venus rotates much more slowly than it orbits the Sun', choices:['Venus orbits the Sun very quickly','Venus rotates much more slowly than it orbits the Sun','Venus is far from the Sun','Venus has no atmosphere'] },
  { level:4, q:'What is the approximate temperature at Jupiter\'s Great Red Spot core?', a:'Higher than the surface — about 1,300°C', choices:['Same as the surface','Cooler than the surface','Higher than the surface — about 1,300°C','Below freezing'] },
  { level:4, q:'What makes Saturn the least dense planet?',     a:'It is made mainly of hydrogen and helium gas', choices:['It has many rings','Its moons pull it apart','It is made mainly of hydrogen and helium gas','It orbits far from the Sun'] },
  { level:4, q:'How was Neptune\'s position predicted before telescopes could see it?', a:'Mathematicians noticed irregularities in Uranus\'s orbit', choices:['Ancient star charts showed it','A probe found it by accident','Mathematicians noticed irregularities in Uranus\'s orbit','Radio signals were detected from it'] },
  { level:4, q:'What is the Roche limit?',                      a:'The distance inside which tidal forces break apart a moon (forming rings)', choices:['The safe distance from a black hole','The orbital speed of Saturn','The distance inside which tidal forces break apart a moon (forming rings)','The radius of Jupiter\'s magnetosphere'] },
  { level:4, q:'What is the temperature of the Sun\'s core?',   a:'About 15 million °C', choices:['About 5,500°C','About 1 million °C','About 15 million °C','About 50,000°C'] },
  { level:4, q:'What process powers the Sun?',                  a:'Nuclear fusion', choices:['Nuclear fission','Chemical combustion','Nuclear fusion','Gravitational pressure alone'] },
  { level:4, q:'Which of Jupiter\'s moons has active volcanoes?', a:'Io',     choices:['Europa','Ganymede','Callisto','Io'] },
  { level:4, q:'What percentage of the Solar System\'s mass does the Sun contain?', a:'99.8%', choices:['90%','95%','99.8%','80%'] },
  { level:4, q:'What is the Kuiper Belt?',                      a:'A ring of icy objects beyond Neptune\'s orbit', choices:['The asteroid belt between Mars and Jupiter','A layer of the Sun\'s atmosphere','A ring of icy objects beyond Neptune\'s orbit','Saturn\'s outermost ring'] },
];

// ============================================================
// MAIN RENDER
// ============================================================
export function renderPlanets(router, params = {}) {
  const screen = document.getElementById('screen-planets');
  if (!screen) return;

  const profile   = LS.getProfile() || { age: 6 };
  const progress  = LS.getProgress() || {};
  const age       = parseInt(profile.age) || 6;
  const ageRange  = [1, 4];
  const level     = parseInt(progress.planetsLevel) || getDefaultLevel(age);

  screen.innerHTML = `
    <div class="screen-inner">
      <div class="section-header" style="margin-bottom:var(--space-4);">
        <span class="section-emoji" style="font-size:2.5rem;">🪐</span>
        <div>
          <div class="section-title">Solar System</div>
          <div class="section-subtitle">Explore the planets!</div>
        </div>
      </div>

      ${renderLevelPicker(level, ageRange, 'window.changePlanetsLevel(%L)')}

      <!-- Tab Switcher -->
      <div style="display:flex;gap:8px;margin-bottom:var(--space-5);">
        <button id="tab-explore" class="tab-pill tab-pill-active" onclick="window.planetTab('explore')">🔭 Explore</button>
        <button id="tab-quiz"    class="tab-pill"                  onclick="window.planetTab('quiz')">🧠 Quiz</button>
      </div>

      <!-- Explore Panel -->
      <div id="panel-explore">
        <div class="planets-grid">
          ${PLANETS.map(p => renderPlanetCard(p)).join('')}
        </div>
      </div>

      <!-- Quiz Panel (hidden initially) -->
      <div id="panel-quiz" style="display:none;">
        <div id="quiz-area"></div>
      </div>
    </div>
  `;

  // inject shared tab-pill CSS once
  if (!document.getElementById('planets-style')) {
    const s = document.createElement('style');
    s.id = 'planets-style';
    s.textContent = `
      .tab-pill{padding:8px 20px;border-radius:999px;border:2px solid var(--theme-border);
        background:var(--theme-surface);color:var(--theme-text-primary);
        font-family:inherit;font-size:0.9rem;font-weight:800;cursor:pointer;transition:all .18s;}
      .tab-pill-active{border-color:var(--color-primary);background:var(--color-primary);color:#fff;}
      .planets-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:var(--space-4);}
      .planet-card{border-radius:var(--radius-xl);overflow:hidden;box-shadow:var(--shadow-md);
        cursor:pointer;transition:transform .2s;}
      .planet-card:hover{transform:translateY(-4px);}
      .planet-card-header{padding:20px 20px 12px;display:flex;align-items:center;gap:14px;}
      .planet-emoji{font-size:2.8rem;line-height:1;}
      .planet-card-body{padding:0 20px 16px;background:var(--theme-surface);}
      .planet-fact{font-size:0.82rem;color:var(--theme-text-secondary);padding:5px 0;
        border-bottom:1px solid var(--theme-border);}
      .planet-fact:last-child{border-bottom:none;}
      .planet-stat{display:inline-flex;align-items:center;gap:4px;font-size:0.75rem;
        background:var(--theme-bg-secondary);border-radius:999px;padding:3px 10px;
        font-weight:700;color:var(--theme-text-muted);margin:3px 3px 0 0;}
      .quiz-card{background:var(--theme-surface);border-radius:var(--radius-xl);
        padding:var(--space-6);box-shadow:var(--shadow-md);}
      .quiz-choices{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);margin-top:var(--space-4);}
      .choice-btn{padding:14px;border-radius:var(--radius-lg);border:2px solid var(--theme-border);
        background:var(--theme-bg-secondary);color:var(--theme-text-primary);font-family:inherit;
        font-size:0.9rem;font-weight:700;cursor:pointer;transition:all .18s;text-align:left;}
      .choice-btn:hover{border-color:var(--color-primary);background:rgba(255,107,53,.08);}
      .choice-btn.correct{border-color:#22C55E;background:#dcfce7;color:#166534;}
      .choice-btn.wrong{border-color:#EF4444;background:#fee2e2;color:#991b1b;}
      @media(max-width:480px){.quiz-choices{grid-template-columns:1fr;}}
    `;
    document.head.appendChild(s);
  }

  // wire global helpers
  window.changePlanetsLevel = (lvl) => {
    const prog = LS.getProgress();
    LS.saveProgress({ ...prog, planetsLevel: lvl });
    renderPlanets(router, params);
  };

  window.planetTab = (tab) => {
    const isQuiz = tab === 'quiz';
    document.getElementById('panel-explore').style.display = isQuiz ? 'none' : '';
    document.getElementById('panel-quiz').style.display    = isQuiz ? '' : 'none';
    document.getElementById('tab-explore').className = isQuiz ? 'tab-pill' : 'tab-pill tab-pill-active';
    document.getElementById('tab-quiz').className    = isQuiz ? 'tab-pill tab-pill-active' : 'tab-pill';
    if (isQuiz) startQuiz(level, ageRange);
  };
}

// ============================================================
// PLANET CARD (explorer view)
// ============================================================
function renderPlanetCard(p) {
  const isSpecial = p.type === 'star';
  const statsHtml = [
    p.type !== 'star' ? `<span class="planet-stat">🌙 ${p.moons} moon${p.moons !== 1 ? 's' : ''}</span>` : '',
    p.rings           ? `<span class="planet-stat">💍 Has rings</span>` : '',
    `<span class="planet-stat">📏 ${p.diameter}</span>`,
    p.type !== 'star' ? `<span class="planet-stat">☀️ ${p.order}${ordinal(p.order)} from Sun</span>` : '',
    p.type !== 'star' ? `<span class="planet-stat">📅 Year: ${p.yearLength}</span>` : '',
  ].filter(Boolean).join('');

  return `
    <div class="planet-card" onclick="window.togglePlanetFacts('${p.id}')">
      <div class="planet-card-header" style="background:linear-gradient(135deg,${p.color1},${p.color2});">
        <span class="planet-emoji">${p.emoji}</span>
        <div>
          <div style="font-size:1.2rem;font-weight:900;color:white;">${p.name}</div>
          <div style="font-size:0.78rem;color:rgba(255,255,255,.85);font-weight:700;">${p.nickname}</div>
          <div style="margin-top:5px;">${statsHtml}</div>
        </div>
      </div>
      <div class="planet-card-body" id="facts-${p.id}" style="display:none;">
        ${p.facts.map(f => `<div class="planet-fact">${f}</div>`).join('')}
      </div>
    </div>`;
}

function ordinal(n) {
  if (n === 0) return '';
  return n + (['th','st','nd','rd'][(n > 3 && n < 21) || n % 10 > 3 ? 0 : n % 10] || 'th');
}

// toggle facts panel on tap
window.togglePlanetFacts = (id) => {
  SFX.pop();
  const el = document.getElementById(`facts-${id}`);
  if (!el) return;
  const opening = el.style.display === 'none';
  el.style.display = opening ? '' : 'none';
  if (opening) {
    const planet = PLANETS.find(p => p.id === id);
    if (planet) Speech.speak(`${planet.name}. ${planet.nickname}. ${planet.facts[0].replace(/[^\w\s',!.°]/g, '')}`);
  }
};

// ============================================================
// QUIZ ENGINE
// ============================================================
let _quizPool = [], _quizIdx = 0, _quizScore = 0, _quizTotal = 10;

function startQuiz(level, ageRange) {
  const minL = ageRange[0], maxL = level;
  _quizPool  = shuffle(filterByLevel(QUIZ, minL, maxL));
  _quizTotal = Math.min(10, _quizPool.length);
  _quizIdx   = 0;
  _quizScore = 0;
  showQuestion();
}

function showQuestion() {
  const area = document.getElementById('quiz-area');
  if (!area) return;

  if (_quizIdx >= _quizTotal) { showQuizResult(area); return; }

  const q = _quizPool[_quizIdx];
  const shuffledChoices = shuffle([...q.choices]);

  area.innerHTML = `
    <div class="quiz-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-3);">
        <span style="font-size:0.8rem;font-weight:800;color:var(--theme-text-muted);text-transform:uppercase;">
          Question ${_quizIdx + 1} / ${_quizTotal}
        </span>
        <span style="font-size:0.8rem;font-weight:800;color:var(--color-primary);">
          ⭐ ${_quizScore} pts
        </span>
      </div>
      <div style="background:var(--theme-bg-secondary);border-radius:var(--radius-lg);padding:var(--space-4);margin-bottom:var(--space-2);">
        <div style="font-size:1.05rem;font-weight:800;color:var(--theme-text-primary);line-height:1.4;">${q.q}</div>
      </div>
      <div class="quiz-choices">
        ${shuffledChoices.map((c, i) => `
          <button class="choice-btn" id="choice-${i}"
            data-c="${String(c).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
            data-a="${String(q.a).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
            onclick="window.pickAnswer(this.dataset.c,this.dataset.a)">
            ${c}
          </button>`).join('')}
      </div>
    </div>`;

  setTimeout(() => Speech.speak(q.q), 400);
}

window.pickAnswer = (chosen, correct) => {
  const isRight = chosen === correct;
  // highlight all buttons
  document.querySelectorAll('#screen-planets .choice-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.trim() === correct) btn.classList.add('correct');
    else if (btn.textContent.trim() === chosen && !isRight) btn.classList.add('wrong');
  });

  if (isRight) { SFX.correct(); _quizScore++; Speech.speak("That's right! Great job!"); }
  else         { SFX.wrong(); Speech.speak(`The answer is ${correct}.`); }

  setTimeout(() => { _quizIdx++; showQuestion(); }, 1800);
};

function showQuizResult(area) {
  const pct   = Math.round((_quizScore / _quizTotal) * 100);
  const stars  = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
  const medal  = pct >= 80 ? '🏆' : pct >= 50 ? '🥈' : '🌟';
  const msg    = pct >= 80 ? 'Brilliant — you\'re a space explorer!' : pct >= 50 ? 'Great job — keep practising!' : 'Good effort — review the planet cards and try again!';

  // award stars
  const prog = LS.getProgress();
  LS.saveProgress({ ...prog, stars: (prog.stars || 0) + _quizScore, planetsGames: (prog.planetsGames || 0) + 1 });
  document.querySelectorAll('[data-star-count]').forEach(el => { el.textContent = LS.getProgress().stars || 0; });

  area.innerHTML = `
    <div class="quiz-card" style="text-align:center;">
      <div style="font-size:4rem;margin-bottom:var(--space-3);">${medal}</div>
      <div style="font-size:1.6rem;font-weight:900;color:var(--theme-text-primary);margin-bottom:var(--space-2);">
        ${_quizScore} / ${_quizTotal}
      </div>
      <div style="font-size:1.5rem;margin-bottom:var(--space-2);">
        ${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}
      </div>
      <div style="color:var(--theme-text-secondary);font-weight:700;margin-bottom:var(--space-5);">${msg}</div>
      <div style="display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary" onclick="window.planetTab('quiz')">🔄 Play Again</button>
        <button class="btn btn-secondary" onclick="window.planetTab('explore')">🔭 Back to Explorer</button>
      </div>
    </div>`;

  SFX.celebration();
  Speech.speak(`Quiz complete! You got ${_quizScore} out of ${_quizTotal}! ${msg}`);
}

// ============================================================
// UTILS
// ============================================================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
