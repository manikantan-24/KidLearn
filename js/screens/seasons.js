/**
 * Akshara Seasons & Weather Module
 * Learn about seasons and weather, dress-up game
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, showCelebration, Confetti } from '../core/rewards.js';

// Try to load external content; fall back to inline
let SEASONS_CONTENT;
try {
  const mod = await import('../../data/content-additions.js');
  SEASONS_CONTENT = mod.SEASONS_CONTENT;
} catch (e) { SEASONS_CONTENT = null; }

// ============================================================
// INLINE FALLBACK DATA
// ============================================================
const SEASONS = SEASONS_CONTENT?.seasons || [
  {
    name: 'Spring',
    emoji: '🌸',
    color: '#FF6B9D',
    months: 'March, April, May',
    activities: ['Plant flowers 🌻', 'Watch butterflies 🦋', 'Fly kites 🪁'],
    clothes: ['Light jacket 🧥', 'Rain boots 🥾', 'Umbrella ☂️'],
    animals: ['🐣', '🦋', '🐝', '🐦'],
    fact: 'In spring, flowers bloom and baby animals are born!',
  },
  {
    name: 'Summer',
    emoji: '☀️',
    color: '#FFD166',
    months: 'June, July, August',
    activities: ['Go swimming 🏊', 'Eat ice cream 🍦', 'Play outside 🏃'],
    clothes: ['T-shirt 👕', 'Shorts 🩳', 'Sunglasses 😎', 'Sunscreen 🧴'],
    animals: ['🦗', '🦋', '🐠', '🦀'],
    fact: 'Summer is the hottest season with the longest days!',
  },
  {
    name: 'Autumn',
    emoji: '🍂',
    color: '#FF6B35',
    months: 'September, October, November',
    activities: ['Jump in leaves 🍁', 'Pick apples 🍎', 'Wear costumes 🎃'],
    clothes: ['Cozy sweater 🧶', 'Scarf 🧣', 'Warm boots 👢'],
    animals: ['🦔', '🐿️', '🦃', '🦆'],
    fact: 'In autumn, leaves turn red, orange, and yellow!',
  },
  {
    name: 'Winter',
    emoji: '❄️',
    color: '#4D96FF',
    months: 'December, January, February',
    activities: ['Build a snowman ⛄', 'Ice skating ⛸️', 'Drink hot cocoa ☕'],
    clothes: ['Heavy coat 🧥', 'Gloves 🧤', 'Hat 🎩', 'Boots 👢'],
    animals: ['🦭', '🐧', '🦊', '❄️'],
    fact: 'Winter is the coldest season — some animals hibernate!',
  },
];

const WEATHER = SEASONS_CONTENT?.weather || [
  {
    type: 'Sunny',
    emoji: '☀️',
    color: '#FFD166',
    description: 'Bright and warm! Great for playing outside!',
    correct: '👕',
    options: ['👕', '🧥', '☂️', '🧤'],
    correctLabel: 'T-shirt',
    labels: ['T-shirt', 'Heavy coat', 'Umbrella', 'Gloves'],
    hint: 'It\'s warm and bright today!',
  },
  {
    type: 'Rainy',
    emoji: '🌧️',
    color: '#4D96FF',
    description: 'Wet and splashy! Don\'t forget your raincoat!',
    correct: '☂️',
    options: ['👕', '🧤', '☂️', '🕶️'],
    correctLabel: 'Umbrella',
    labels: ['T-shirt', 'Gloves', 'Umbrella', 'Sunglasses'],
    hint: 'It\'s wet outside today!',
  },
  {
    type: 'Snowy',
    emoji: '❄️',
    color: '#94a3b8',
    description: 'Cold and icy! Wear lots of warm clothes!',
    correct: '🧥',
    options: ['👕', '🧥', '🕶️', '🩳'],
    correctLabel: 'Heavy coat',
    labels: ['T-shirt', 'Heavy coat', 'Sunglasses', 'Shorts'],
    hint: 'It\'s very cold and snowy!',
  },
  {
    type: 'Windy',
    emoji: '💨',
    color: '#6BCB77',
    description: 'Breezy and cool! Hold your hat!',
    correct: '🧣',
    options: ['🩳', '🧣', '🕶️', '👙'],
    correctLabel: 'Scarf',
    labels: ['Shorts', 'Scarf', 'Sunglasses', 'Swimsuit'],
    hint: 'It\'s windy and a bit chilly!',
  },
  {
    type: 'Cloudy',
    emoji: '☁️',
    color: '#94a3b8',
    description: 'Gray and cool! A light jacket is perfect!',
    correct: '🧥',
    options: ['👕', '🧥', '🕶️', '🩴'],
    correctLabel: 'Light jacket',
    labels: ['T-shirt', 'Light jacket', 'Sunglasses', 'Flip flops'],
    hint: 'It\'s cool and a bit gray today!',
  },
  {
    type: 'Stormy',
    emoji: '⛈️',
    color: '#475569',
    description: 'Thunder and lightning! Stay inside and cozy!',
    correct: '🏠',
    options: ['🏠', '🩳', '🕶️', '🩴'],
    correctLabel: 'Stay inside',
    labels: ['Stay inside', 'Shorts', 'Sunglasses', 'Sandals'],
    hint: 'There\'s a big storm! What should you do?',
  },
];

let seasonsState = {};

export function renderSeasons(router, params = {}) {
  const screen = document.getElementById('screen-seasons');
  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" id="seasons-back-btn" aria-label="Go back">←</button>
        <div class="section-header" style="margin-bottom:0; flex:1;">
          <span class="section-emoji">🌦️</span>
          <div>
            <div class="section-title">Seasons & Weather</div>
            <div class="section-subtitle" id="seasons-subtitle">Explore the year!</div>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div style="display:flex; gap:var(--space-2); margin-bottom:var(--space-5);">
        <button class="btn press-effect" id="tab-seasons" style="flex:1; font-weight:900;">🍂 Seasons</button>
        <button class="btn btn-outline press-effect" id="tab-weather" style="flex:1; font-weight:900;">🌦️ Weather</button>
      </div>

      <!-- SEASONS PANEL -->
      <div id="panel-seasons" class="animate-fade-in-up">
        <!-- Season nav -->
        <div style="display:flex; align-items:center; justify-content:center; gap:var(--space-3); margin-bottom:var(--space-4);">
          <button class="btn btn-outline press-effect" id="season-prev">← Prev</button>
          <span id="season-progress" style="font-size:var(--text-base); color:var(--theme-text-muted);"></span>
          <button class="btn btn-outline press-effect" id="season-next">Next →</button>
        </div>
        <div id="season-card-wrap" style="max-width:420px; margin:0 auto;"></div>
      </div>

      <!-- WEATHER PANEL -->
      <div id="panel-weather" style="display:none;">
        <!-- Weather sub-tabs -->
        <div style="display:flex; gap:var(--space-2); margin-bottom:var(--space-4);">
          <button class="btn press-effect" id="wtab-learn" style="flex:1; font-size:var(--text-sm); font-weight:900;">📖 Learn</button>
          <button class="btn btn-outline press-effect" id="wtab-dressup" style="flex:1; font-size:var(--text-sm); font-weight:900;">👗 Dress Up</button>
        </div>

        <!-- Weather Learn -->
        <div id="weather-learn-panel">
          <div style="display:flex; gap:var(--space-2); flex-wrap:wrap; justify-content:center; margin-bottom:var(--space-4);" id="weather-type-btns"></div>
          <div id="weather-learn-card" style="max-width:380px; margin:0 auto;"></div>
        </div>

        <!-- Weather Dress-up Quiz -->
        <div id="weather-dressup-panel" style="display:none; text-align:center;">
          <div style="margin-bottom:var(--space-3);">
            <span id="dressup-progress" style="font-size:var(--text-base); color:var(--theme-text-muted);"></span>
            <span style="margin-left:var(--space-4);">⭐ <span id="dressup-score">0</span></span>
          </div>
          <div id="dressup-weather-display" style="font-size:6rem; margin-bottom:var(--space-2); line-height:1.1;"></div>
          <div id="dressup-weather-name" style="font-size:var(--text-2xl); font-weight:900; margin-bottom:var(--space-2);"></div>
          <div id="dressup-hint" style="font-size:var(--text-base); color:var(--theme-text-muted); margin-bottom:var(--space-4);">What should you wear?</div>
          <div id="dressup-feedback" style="min-height:44px; font-size:var(--text-xl); font-weight:900; margin-bottom:var(--space-3);"></div>
          <div id="dressup-options" style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3); max-width:360px; margin:0 auto;"></div>
        </div>
      </div>
    </div>
  `;

  // ---- Back button ----
  document.getElementById('seasons-back-btn').addEventListener('click', () => router.navigate('home'));

  // ---- Tab switching ----
  document.getElementById('tab-seasons').addEventListener('click', () => switchTab('seasons'));
  document.getElementById('tab-weather').addEventListener('click', () => switchTab('weather'));

  function switchTab(tab) {
    const isSeason = tab === 'seasons';
    document.getElementById('panel-seasons').style.display = isSeason ? '' : 'none';
    document.getElementById('panel-weather').style.display = isSeason ? 'none' : '';
    document.getElementById('tab-seasons').className = isSeason ? 'btn press-effect' : 'btn btn-outline press-effect';
    document.getElementById('tab-seasons').style.flex = '1';
    document.getElementById('tab-seasons').style.fontWeight = '900';
    document.getElementById('tab-weather').className = isSeason ? 'btn btn-outline press-effect' : 'btn press-effect';
    document.getElementById('tab-weather').style.flex = '1';
    document.getElementById('tab-weather').style.fontWeight = '900';
  }

  // ---- SEASONS ----
  seasonsState.seasonIndex = 0;

  document.getElementById('season-prev').addEventListener('click', () => {
    seasonsState.seasonIndex = (seasonsState.seasonIndex - 1 + SEASONS.length) % SEASONS.length;
    renderSeasonCard();
  });
  document.getElementById('season-next').addEventListener('click', () => {
    seasonsState.seasonIndex = (seasonsState.seasonIndex + 1) % SEASONS.length;
    renderSeasonCard();
  });

  renderSeasonCard();

  function renderSeasonCard() {
    const s = SEASONS[seasonsState.seasonIndex];
    document.getElementById('season-progress').textContent = `${seasonsState.seasonIndex + 1} / ${SEASONS.length}`;

    const wrap = document.getElementById('season-card-wrap');
    wrap.innerHTML = `
      <div class="card animate-fade-in-scale" style="border:3px solid ${s.color}; text-align:center;">
        <div style="font-size:5rem; margin-bottom:var(--space-3);">${s.emoji}</div>
        <div style="font-size:var(--text-3xl); font-weight:900; color:${s.color}; margin-bottom:var(--space-2);">${s.name}</div>
        <div style="font-size:var(--text-base); color:var(--theme-text-muted); margin-bottom:var(--space-4);">📅 ${s.months}</div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3); text-align:left; margin-bottom:var(--space-4);">
          <div class="card" style="padding:var(--space-3); background:${s.color}15;">
            <div style="font-size:var(--text-xs); font-weight:900; color:${s.color}; margin-bottom:var(--space-2);">ACTIVITIES</div>
            ${s.activities.map(a => `<div style="font-size:var(--text-sm); margin-bottom:4px;">${a}</div>`).join('')}
          </div>
          <div class="card" style="padding:var(--space-3); background:${s.color}15;">
            <div style="font-size:var(--text-xs); font-weight:900; color:${s.color}; margin-bottom:var(--space-2);">CLOTHES</div>
            ${s.clothes.map(c => `<div style="font-size:var(--text-sm); margin-bottom:4px;">${c}</div>`).join('')}
          </div>
        </div>

        <div style="font-size:2rem; margin-bottom:var(--space-3);">${s.animals.join(' ')}</div>
        <div style="font-size:var(--text-sm); color:var(--theme-text-muted); font-style:italic; margin-bottom:var(--space-4);">✨ ${s.fact}</div>

        <button class="btn btn-primary press-effect" id="season-speak-btn" style="width:100%;">🔊 Tell me about ${s.name}!</button>
      </div>
    `;

    document.getElementById('season-speak-btn').addEventListener('click', () => {
      SFX.tap();
      Speech.speak(`${s.name}! ${s.fact} In ${s.name} you can ${s.activities[0].replace(/[^\w\s]/g, '')}.`);
    });

    Speech.speak(`${s.name}! ${s.fact}`);
  }

  // ---- WEATHER TABS ----
  document.getElementById('wtab-learn').addEventListener('click', () => switchWeatherTab('learn'));
  document.getElementById('wtab-dressup').addEventListener('click', () => switchWeatherTab('dressup'));

  function switchWeatherTab(tab) {
    const isLearn = tab === 'learn';
    document.getElementById('weather-learn-panel').style.display = isLearn ? '' : 'none';
    document.getElementById('weather-dressup-panel').style.display = isLearn ? 'none' : '';
    document.getElementById('wtab-learn').className = isLearn ? 'btn press-effect' : 'btn btn-outline press-effect';
    document.getElementById('wtab-learn').style.flex = '1';
    document.getElementById('wtab-learn').style.fontSize = 'var(--text-sm)';
    document.getElementById('wtab-learn').style.fontWeight = '900';
    document.getElementById('wtab-dressup').className = isLearn ? 'btn btn-outline press-effect' : 'btn press-effect';
    document.getElementById('wtab-dressup').style.flex = '1';
    document.getElementById('wtab-dressup').style.fontSize = 'var(--text-sm)';
    document.getElementById('wtab-dressup').style.fontWeight = '900';

    if (tab === 'dressup') startDressUp();
  }

  // ---- WEATHER LEARN ----
  const typeBtns = document.getElementById('weather-type-btns');
  WEATHER.forEach((w, i) => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-outline press-effect';
    btn.style.cssText = `font-size:var(--text-xl); padding:var(--space-2) var(--space-3); border-color:${w.color};`;
    btn.textContent = w.emoji;
    btn.title = w.type;
    btn.addEventListener('click', () => renderWeatherLearnCard(i));
    typeBtns.appendChild(btn);
  });

  renderWeatherLearnCard(0);

  function renderWeatherLearnCard(idx) {
    const w = WEATHER[idx];
    document.getElementById('weather-learn-card').innerHTML = `
      <div class="card animate-fade-in-scale" style="border:3px solid ${w.color}; text-align:center;">
        <div style="font-size:6rem; margin-bottom:var(--space-2); line-height:1.1;">${w.emoji}</div>
        <div style="font-size:var(--text-3xl); font-weight:900; color:${w.color}; margin-bottom:var(--space-2);">${w.type}</div>
        <div style="font-size:var(--text-base); color:var(--theme-text-muted); margin-bottom:var(--space-4);">${w.description}</div>
        <div style="font-size:var(--text-base); font-weight:700; margin-bottom:var(--space-2);">What to wear: ${w.correct} ${w.correctLabel}</div>
        <button class="btn btn-primary press-effect" style="width:100%; margin-top:var(--space-3);" id="weather-speak-btn">🔊 Tell me about ${w.type}!</button>
      </div>
    `;
    document.getElementById('weather-speak-btn').addEventListener('click', () => {
      SFX.tap();
      Speech.speak(`${w.type} weather! ${w.description} Wear ${w.correctLabel}!`);
    });
    Speech.speak(`${w.type}! ${w.description}`);
  }

  // ---- DRESS-UP QUIZ ----
  function startDressUp() {
    const shuffled = [...WEATHER].sort(() => Math.random() - 0.5);
    seasonsState.dressupQuestions = shuffled;
    seasonsState.dressupIndex = 0;
    seasonsState.dressupScore = 0;
    seasonsState.dressupAnswered = false;
    renderDressupQuestion();
  }

  function renderDressupQuestion() {
    const { dressupQuestions, dressupIndex, dressupScore } = seasonsState;

    if (dressupIndex >= dressupQuestions.length) {
      finishDressUp();
      return;
    }

    seasonsState.dressupAnswered = false;
    const q = dressupQuestions[dressupIndex];

    document.getElementById('dressup-progress').textContent = `${dressupIndex + 1} / ${dressupQuestions.length}`;
    document.getElementById('dressup-score').textContent = dressupScore;
    document.getElementById('dressup-weather-display').textContent = q.emoji;
    document.getElementById('dressup-weather-name').textContent = q.type;
    document.getElementById('dressup-hint').textContent = q.hint;
    document.getElementById('dressup-feedback').textContent = '';

    const optEl = document.getElementById('dressup-options');
    optEl.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'game-option press-effect';
      btn.style.cssText = 'font-size:2.5rem; padding:var(--space-4); border-radius:var(--radius-xl); border:2px solid var(--theme-border); background:var(--theme-surface); cursor:pointer; text-align:center;';
      btn.innerHTML = `${opt}<div style="font-size:var(--text-xs); font-weight:700; margin-top:4px; color:var(--theme-text-muted);">${q.labels[i]}</div>`;
      btn.addEventListener('click', () => answerDressup(opt === q.correct, btn, q));
      optEl.appendChild(btn);
    });

    Speech.speak(`${q.hint} What should you wear?`);
  }

  function answerDressup(correct, btn, q) {
    if (seasonsState.dressupAnswered) return;
    seasonsState.dressupAnswered = true;

    if (correct) {
      SFX.correct();
      btn.style.background = '#6BCB77';
      btn.style.borderColor = '#6BCB77';
      document.getElementById('dressup-feedback').innerHTML = `<span style="color:#6BCB77;">✅ That's right! ${q.correct} is perfect!</span>`;
      seasonsState.dressupScore++;
      awardStars(1);
      const progress = LS.getProgress();
      LS.updateProgress({ seasonsGames: (progress.seasonsGames || 0) + 1 });
      Speech.speak(`That's right! ${q.correctLabel} is the best choice!`);
    } else {
      SFX.wrong();
      btn.style.background = '#FF6B9D';
      btn.style.borderColor = '#FF6B9D';
      document.getElementById('dressup-feedback').innerHTML = `<span style="color:#FF6B35;">Wear ${q.correct} ${q.correctLabel} for ${q.type} weather!</span>`;
      Speech.speak(`The best choice is ${q.correctLabel}! Keep going!`);
    }

    setTimeout(() => {
      seasonsState.dressupIndex++;
      renderDressupQuestion();
    }, 1800);
  }

  function finishDressUp() {
    const { dressupScore, dressupQuestions } = seasonsState;
    SFX.celebration();
    Confetti.launch(70);
    document.getElementById('weather-dressup-panel').innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align:center; max-width:360px; margin:0 auto; padding:var(--space-8);">
        <div style="font-size:5rem; margin-bottom:var(--space-3);">🎉</div>
        <div style="font-size:var(--text-3xl); font-weight:900; margin-bottom:var(--space-2);">Well Dressed!</div>
        <div style="font-size:var(--text-xl); color:var(--theme-text-muted); margin-bottom:var(--space-4);">
          You got <strong style="color:var(--color-primary);">${dressupScore}</strong> out of <strong>${dressupQuestions.length}</strong>!
        </div>
        <div style="font-size:var(--text-2xl); margin-bottom:var(--space-6);">${dressupScore >= 5 ? '🌟🌟🌟' : dressupScore >= 3 ? '⭐⭐' : '⭐'}</div>
        <div style="display:flex; gap:var(--space-3); justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary press-effect" id="dressup-again">Play Again!</button>
          <button class="btn btn-outline press-effect" id="dressup-home">🏠 Home</button>
        </div>
      </div>
    `;
    document.getElementById('dressup-again').addEventListener('click', () => startDressUp());
    document.getElementById('dressup-home').addEventListener('click', () => router.navigate('home'));
    Speech.speak(`Great job! You got ${dressupScore} out of ${dressupQuestions.length}! You know what to wear!`);
  }
}
