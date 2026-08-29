/**
 * Akshara Geography Module
 * Continents, Countries, Flag Quiz for kids ages 3-7
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, showCelebration, Confetti } from '../core/rewards.js';

// Try to load external content; fall back to inline
let GEOGRAPHY_CONTENT;
try {
  const mod = await import('../../data/content-additions.js');
  GEOGRAPHY_CONTENT = mod.GEOGRAPHY_CONTENT;
} catch (e) { GEOGRAPHY_CONTENT = null; }

// ============================================================
// INLINE FALLBACK DATA
// ============================================================
const CONTINENTS = GEOGRAPHY_CONTENT?.continents || [
  { name: 'Africa', emoji: '🌍', color: '#FFD166', fact: 'Africa is the second largest continent!', animals: ['🦁', '🐘', '🦒', '🦓'], countries: 54 },
  { name: 'Asia', emoji: '🌏', color: '#4D96FF', fact: 'Asia is the biggest continent on Earth!', animals: ['🐯', '🐼', '🐘', '🦅'], countries: 49 },
  { name: 'Europe', emoji: '🌍', color: '#C77DFF', fact: 'Europe has beautiful castles and mountains!', animals: ['🦁', '🐻', '🦊', '🦅'], countries: 44 },
  { name: 'North America', emoji: '🌎', color: '#6BCB77', fact: 'North America has amazing national parks!', animals: ['🦅', '🐻', '🦌', '🐺'], countries: 23 },
  { name: 'South America', emoji: '🌎', color: '#FF6B9D', fact: 'South America has the Amazon rainforest!', animals: ['🦜', '🐆', '🦙', '🐊'], countries: 12 },
  { name: 'Australia', emoji: '🌏', color: '#FF6B35', fact: 'Australia has amazing unique animals!', animals: ['🦘', '🐨', '🦙', '🐊'], countries: 1 },
  { name: 'Antarctica', emoji: '❄️', color: '#94a3b8', fact: 'Antarctica is the coldest place on Earth!', animals: ['🐧', '🦭', '🐋'], countries: 0 },
];

const COUNTRIES = GEOGRAPHY_CONTENT?.countries || [
  { name: 'United States', flag: '🇺🇸', capital: 'Washington D.C.', food: '🍔', animal: '🦅' },
  { name: 'United Kingdom', flag: '🇬🇧', capital: 'London', food: '🫖', animal: '🦁' },
  { name: 'France', flag: '🇫🇷', capital: 'Paris', food: '🥐', animal: '🐓' },
  { name: 'Germany', flag: '🇩🇪', capital: 'Berlin', food: '🌭', animal: '🦅' },
  { name: 'Japan', flag: '🇯🇵', capital: 'Tokyo', food: '🍣', animal: '🦊' },
  { name: 'China', flag: '🇨🇳', capital: 'Beijing', food: '🥟', animal: '🐼' },
  { name: 'India', flag: '🇮🇳', capital: 'New Delhi', food: '🍛', animal: '🐯' },
  { name: 'Brazil', flag: '🇧🇷', capital: 'Brasília', food: '🥩', animal: '🦜' },
  { name: 'Australia', flag: '🇦🇺', capital: 'Canberra', food: '🦘', animal: '🦘' },
  { name: 'Canada', flag: '🇨🇦', capital: 'Ottawa', food: '🍁', animal: '🦌' },
  { name: 'Mexico', flag: '🇲🇽', capital: 'Mexico City', food: '🌮', animal: '🦅' },
  { name: 'South Africa', flag: '🇿🇦', capital: 'Cape Town', food: '🥩', animal: '🦁' },
  { name: 'Egypt', flag: '🇪🇬', capital: 'Cairo', food: '🫓', animal: '🐪' },
  { name: 'Russia', flag: '🇷🇺', capital: 'Moscow', food: '🥚', animal: '🐻' },
  { name: 'Spain', flag: '🇪🇸', capital: 'Madrid', food: '🥘', animal: '🐂' },
  { name: 'Italy', flag: '🇮🇹', capital: 'Rome', food: '🍕', animal: '🐺' },
];

let geoState = {};

export function renderGeography(router, params = {}) {
  const screen = document.getElementById('screen-geography');
  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" id="geo-back-btn" aria-label="Go back">←</button>
        <div class="section-header" style="margin-bottom:0; flex:1;">
          <span class="section-emoji">🌍</span>
          <div>
            <div class="section-title">World Explorer</div>
            <div class="section-subtitle" id="geo-subtitle">Discover our world!</div>
          </div>
        </div>
      </div>

      <!-- Menu -->
      <div id="geo-menu" class="animate-fade-in-up">
        <div class="grid gap-4" style="grid-template-columns: repeat(auto-fill, minmax(150px,1fr));">
          <button class="card press-effect hover-lift text-center" id="geo-menu-continents" style="cursor:pointer; border:2px solid #FFD166;">
            <div style="font-size:3rem; margin-bottom:var(--space-2);">🗺️</div>
            <div style="font-weight:900; font-size:var(--text-lg);">Continents</div>
            <div style="font-size:var(--text-sm); color:var(--theme-text-muted);">Learn the 7 continents!</div>
          </button>
          <button class="card press-effect hover-lift text-center" id="geo-menu-countries" style="cursor:pointer; border:2px solid #4D96FF;">
            <div style="font-size:3rem; margin-bottom:var(--space-2);">🌐</div>
            <div style="font-weight:900; font-size:var(--text-lg);">Countries</div>
            <div style="font-size:var(--text-sm); color:var(--theme-text-muted);">Explore the world!</div>
          </button>
          <button class="card press-effect hover-lift text-center" id="geo-menu-flags" style="cursor:pointer; border:2px solid #6BCB77;">
            <div style="font-size:3rem; margin-bottom:var(--space-2);">🚩</div>
            <div style="font-weight:900; font-size:var(--text-lg);">Flag Quiz</div>
            <div style="font-size:var(--text-sm); color:var(--theme-text-muted);">Guess the flag!</div>
          </button>
        </div>
      </div>

      <!-- Continents Section -->
      <div id="geo-continents" style="display:none;">
        <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-4);">
          <button class="btn btn-ghost btn-sm" id="geo-cont-back">← Menu</button>
          <span style="font-size:var(--text-xl); font-weight:900;">Continents of the World!</span>
        </div>
        <div id="geo-cont-cards" class="grid gap-4" style="grid-template-columns: repeat(auto-fill, minmax(200px,1fr));"></div>
      </div>

      <!-- Countries Section -->
      <div id="geo-countries" style="display:none;">
        <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-4);">
          <button class="btn btn-ghost btn-sm" id="geo-country-back">← Menu</button>
          <span style="font-size:var(--text-xl); font-weight:900;">Countries of the World!</span>
        </div>
        <div id="geo-country-nav" style="display:flex; align-items:center; justify-content:center; gap:var(--space-3); margin-bottom:var(--space-4);">
          <button class="btn btn-outline press-effect" id="geo-country-prev">← Prev</button>
          <span id="geo-country-progress" style="font-size:var(--text-base); color:var(--theme-text-muted);"></span>
          <button class="btn btn-outline press-effect" id="geo-country-next">Next →</button>
        </div>
        <div id="geo-country-card" style="max-width:380px; margin:0 auto;"></div>
      </div>

      <!-- Flag Quiz Section -->
      <div id="geo-flags" style="display:none; text-align:center;">
        <div style="display:flex; align-items:center; justify-content:center; gap:var(--space-3); margin-bottom:var(--space-4);">
          <button class="btn btn-ghost btn-sm" id="geo-flags-back">← Menu</button>
          <span style="font-size:var(--text-xl); font-weight:900;">Flag Quiz!</span>
        </div>
        <div style="margin-bottom:var(--space-3);">
          <span id="geo-flag-progress" style="font-size:var(--text-base); color:var(--theme-text-muted);"></span>
          <span style="margin-left:var(--space-4);">⭐ <span id="geo-flag-score">0</span></span>
        </div>
        <div id="geo-flag-question" style="font-size:var(--text-xl); font-weight:900; margin-bottom:var(--space-4);">Which country has this flag?</div>
        <div id="geo-flag-display" style="font-size:6rem; margin-bottom:var(--space-4); line-height:1;"></div>
        <div id="geo-flag-feedback" style="min-height:44px; font-size:var(--text-xl); font-weight:900; margin-bottom:var(--space-3);"></div>
        <div id="geo-flag-options" style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3); max-width:400px; margin:0 auto;"></div>
      </div>
    </div>
  `;

  document.getElementById('geo-back-btn').addEventListener('click', () => {
    const sections = ['geo-continents', 'geo-countries', 'geo-flags'];
    const anyVisible = sections.some(id => document.getElementById(id).style.display !== 'none');
    if (anyVisible) showGeoMenu();
    else router.navigate('home');
  });

  document.getElementById('geo-menu-continents').addEventListener('click', showContinents);
  document.getElementById('geo-menu-countries').addEventListener('click', showCountries);
  document.getElementById('geo-menu-flags').addEventListener('click', startFlagQuiz);
  document.getElementById('geo-cont-back').addEventListener('click', showGeoMenu);
  document.getElementById('geo-country-back').addEventListener('click', showGeoMenu);
  document.getElementById('geo-flags-back').addEventListener('click', showGeoMenu);

  function showGeoMenu() {
    document.getElementById('geo-menu').style.display = '';
    document.getElementById('geo-continents').style.display = 'none';
    document.getElementById('geo-countries').style.display = 'none';
    document.getElementById('geo-flags').style.display = 'none';
    document.getElementById('geo-subtitle').textContent = 'Discover our world!';
  }

  // ---- CONTINENTS ----
  function showContinents() {
    document.getElementById('geo-menu').style.display = 'none';
    document.getElementById('geo-continents').style.display = '';
    document.getElementById('geo-subtitle').textContent = 'Continents!';

    const cardsEl = document.getElementById('geo-cont-cards');
    cardsEl.innerHTML = '';
    CONTINENTS.forEach(cont => {
      const card = document.createElement('div');
      card.className = 'card press-effect hover-lift animate-fade-in-scale';
      card.style.cssText = `cursor:pointer; border:2px solid ${cont.color}; text-align:center;`;
      card.innerHTML = `
        <div style="font-size:3rem; margin-bottom:var(--space-2);">${cont.emoji}</div>
        <div style="font-weight:900; font-size:var(--text-xl); margin-bottom:var(--space-1);">${cont.name}</div>
        <div style="font-size:var(--text-sm); color:var(--theme-text-muted); margin-bottom:var(--space-2);">${cont.countries > 0 ? cont.countries + ' countries' : 'No countries'}</div>
        <div style="font-size:var(--text-sm); margin-bottom:var(--space-2);">${cont.animals.join(' ')}</div>
        <div style="font-size:var(--text-xs); color:var(--theme-text-muted); font-style:italic;">${cont.fact}</div>
      `;
      card.addEventListener('click', () => {
        SFX.tap();
        Speech.speak(`${cont.name}! ${cont.fact} Animals include ${cont.animals.join(', ')}.`);
      });
      cardsEl.appendChild(card);
    });
  }

  // ---- COUNTRIES ----
  function showCountries() {
    geoState.countryIndex = 0;
    document.getElementById('geo-menu').style.display = 'none';
    document.getElementById('geo-countries').style.display = '';
    document.getElementById('geo-subtitle').textContent = 'Countries!';

    document.getElementById('geo-country-prev').addEventListener('click', () => {
      geoState.countryIndex = (geoState.countryIndex - 1 + COUNTRIES.length) % COUNTRIES.length;
      renderCountryCard();
    });
    document.getElementById('geo-country-next').addEventListener('click', () => {
      geoState.countryIndex = (geoState.countryIndex + 1) % COUNTRIES.length;
      renderCountryCard();
    });

    renderCountryCard();
  }

  function renderCountryCard() {
    const c = COUNTRIES[geoState.countryIndex];
    document.getElementById('geo-country-progress').textContent = `${geoState.countryIndex + 1} / ${COUNTRIES.length}`;
    const card = document.getElementById('geo-country-card');
    card.innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align:center; border:3px solid #4D96FF;">
        <div style="font-size:6rem; margin-bottom:var(--space-3); line-height:1;">${c.flag}</div>
        <div style="font-size:var(--text-3xl); font-weight:900; margin-bottom:var(--space-2);">${c.name}</div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3); text-align:left; margin-top:var(--space-3);">
          <div class="card" style="padding:var(--space-3); background:#f0f9ff;">
            <div style="font-size:var(--text-xs); color:var(--theme-text-muted); font-weight:700; margin-bottom:4px;">CAPITAL</div>
            <div style="font-size:var(--text-base); font-weight:900;">🏙️ ${c.capital}</div>
          </div>
          <div class="card" style="padding:var(--space-3); background:#fff0f6;">
            <div style="font-size:var(--text-xs); color:var(--theme-text-muted); font-weight:700; margin-bottom:4px;">FOOD</div>
            <div style="font-size:var(--text-2xl); font-weight:900;">${c.food}</div>
          </div>
          <div class="card" style="padding:var(--space-3); background:#f0fdf4; grid-column:1/-1;">
            <div style="font-size:var(--text-xs); color:var(--theme-text-muted); font-weight:700; margin-bottom:4px;">ANIMAL</div>
            <div style="font-size:var(--text-2xl); font-weight:900;">${c.animal}</div>
          </div>
        </div>
        <button class="btn btn-primary press-effect" style="margin-top:var(--space-4); width:100%;" id="geo-country-speak">🔊 Tell me about it!</button>
      </div>
    `;
    document.getElementById('geo-country-speak').addEventListener('click', () => {
      SFX.tap();
      Speech.speak(`${c.name}! The capital city is ${c.capital}. Their animal is ${c.animal}.`);
    });
    Speech.speak(`${c.name}! Capital: ${c.capital}.`);
  }

  // ---- FLAG QUIZ ----
  function startFlagQuiz() {
    const shuffled = [...COUNTRIES].sort(() => Math.random() - 0.5).slice(0, 10);
    geoState = {
      ...geoState,
      flagQuestions: shuffled,
      flagIndex: 0,
      flagScore: 0,
      flagAnswered: false,
    };

    document.getElementById('geo-menu').style.display = 'none';
    document.getElementById('geo-flags').style.display = '';
    document.getElementById('geo-subtitle').textContent = 'Flag Quiz!';

    renderFlagQuestion();
  }

  function renderFlagQuestion() {
    const { flagQuestions, flagIndex, flagScore } = geoState;
    if (flagIndex >= flagQuestions.length) {
      finishFlagQuiz();
      return;
    }

    geoState.flagAnswered = false;
    const q = flagQuestions[flagIndex];
    document.getElementById('geo-flag-progress').textContent = `Question ${flagIndex + 1} / ${flagQuestions.length}`;
    document.getElementById('geo-flag-score').textContent = flagScore;
    document.getElementById('geo-flag-display').textContent = q.flag;
    document.getElementById('geo-flag-feedback').textContent = '';

    // 3 distractors + correct
    const others = COUNTRIES.filter(c => c.name !== q.name).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...others, q].sort(() => Math.random() - 0.5);

    const optEl = document.getElementById('geo-flag-options');
    optEl.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'game-option press-effect';
      btn.style.cssText = 'font-size:var(--text-base); font-weight:700; padding:var(--space-3); border-radius:var(--radius-xl); border:2px solid var(--theme-border); background:var(--theme-surface); cursor:pointer;';
      btn.textContent = opt.name;
      btn.addEventListener('click', () => answerFlag(opt.name === q.name, btn, q));
      optEl.appendChild(btn);
    });

    Speech.speak(`Which country has this flag?`);
  }

  function answerFlag(correct, btn, q) {
    if (geoState.flagAnswered) return;
    geoState.flagAnswered = true;

    if (correct) {
      SFX.correct();
      btn.style.background = '#6BCB77';
      btn.style.borderColor = '#6BCB77';
      btn.style.color = 'white';
      document.getElementById('geo-flag-feedback').innerHTML = `<span style="color:#6BCB77;">✅ Yes! ${q.flag} is ${q.name}!</span>`;
      geoState.flagScore++;
      awardStars(1);
      Speech.speak(`That's right! That flag belongs to ${q.name}!`);
    } else {
      SFX.wrong();
      btn.style.background = '#FF6B9D';
      btn.style.borderColor = '#FF6B9D';
      btn.style.color = 'white';
      document.getElementById('geo-flag-feedback').innerHTML = `<span style="color:#FF6B35;">That flag is ${q.name}! Keep going!</span>`;
      Speech.speak(`That flag belongs to ${q.name}. Keep trying!`);
    }

    const progress = LS.getProgress();
    LS.updateProgress({ geographyGames: (progress.geographyGames || 0) + 1 });

    setTimeout(() => {
      geoState.flagIndex++;
      renderFlagQuestion();
    }, 1800);
  }

  function finishFlagQuiz() {
    const { flagScore, flagQuestions } = geoState;
    SFX.celebration();
    Confetti.launch(70);
    document.getElementById('geo-flags').innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align:center; max-width:380px; margin:40px auto; padding:var(--space-8);">
        <div style="font-size:5rem; margin-bottom:var(--space-3);">🎉</div>
        <div style="font-size:var(--text-3xl); font-weight:900; margin-bottom:var(--space-2);">World Explorer!</div>
        <div style="font-size:var(--text-xl); color:var(--theme-text-muted); margin-bottom:var(--space-4);">
          You got <strong style="color:var(--color-primary);">${flagScore}</strong> out of <strong>${flagQuestions.length}</strong>!
        </div>
        <div style="font-size:var(--text-2xl); margin-bottom:var(--space-6);">${flagScore >= 8 ? '🌟🌟🌟' : flagScore >= 5 ? '⭐⭐' : '⭐'}</div>
        <div style="display:flex; gap:var(--space-3); justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary press-effect" id="geo-quiz-again">Play Again!</button>
          <button class="btn btn-outline press-effect" id="geo-quiz-home">🏠 Home</button>
        </div>
      </div>
    `;
    document.getElementById('geo-quiz-again').addEventListener('click', () => startFlagQuiz());
    document.getElementById('geo-quiz-home').addEventListener('click', () => router.navigate('home'));
    Speech.speak(`Wonderful! You got ${flagScore} out of ${flagQuestions.length}! You are a world explorer!`);
  }
}
