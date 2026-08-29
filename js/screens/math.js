/**
 * Akshara Math Module
 * Counting, Addition, Subtraction, Patterns, Number Recognition
 * Multiplication, Division, Fractions, Word Problems, Sequences,
 * Comparing, Time, Decimals
 * Adaptive difficulty via age-to-level mapping (Option A)
 * Manual level override via level picker (Option C)
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showCelebration, showToast, checkAchievements, Confetti } from '../core/rewards.js';
import { MATH_CONTENT } from '../../data/content.js';
import { MATH_BY_LEVEL } from '../../data/content-levels.js';
import { getDefaultLevel, renderLevelPicker } from '../core/levels.js';

// Current game state
let gameState = {};

// ---------------------------------------------------------------------------
// Game type metadata — used to build the menu
// ---------------------------------------------------------------------------
const GAME_TYPES = [
  { type: 'counting',      emoji: '🍎',       label: 'Counting',      sub: 'Count objects!',         color: 'var(--color-accent-blue)',   minLevel: 1 },
  { type: 'recognition',   emoji: '🔢',       label: 'Numbers',       sub: 'Match numbers!',         color: 'var(--color-accent-purple)', minLevel: 1 },
  { type: 'addition',      emoji: '➕',       label: 'Addition',      sub: 'Add numbers!',           color: 'var(--color-accent-green)',  minLevel: 1 },
  { type: 'subtraction',   emoji: '➖',       label: 'Subtraction',   sub: 'Take away!',             color: 'var(--color-accent-pink)',   minLevel: 1 },
  { type: 'patterns',      emoji: '🔴🔵🔴',  label: 'Patterns',      sub: 'What comes next?',       color: 'var(--color-accent-yellow)', minLevel: 1 },
  { type: 'numberwords',   emoji: '✍️',       label: 'Number Words',  sub: 'ONE, TWO, THREE...',     color: 'var(--color-primary)',        minLevel: 1 },
  { type: 'comparing',     emoji: '⚖️',       label: 'Comparing',     sub: 'Greater or less?',       color: 'var(--color-accent-blue)',   minLevel: 1 },
  { type: 'multiplication',emoji: '✖️',       label: 'Multiply',      sub: 'Times tables!',          color: 'var(--color-accent-green)',  minLevel: 2 },
  { type: 'sequences',     emoji: '🔢➡️',    label: 'Sequences',     sub: 'What\'s missing?',       color: 'var(--color-accent-purple)', minLevel: 2 },
  { type: 'wordproblems',  emoji: '📖',       label: 'Word Problems', sub: 'Solve the story!',       color: 'var(--color-accent-yellow)', minLevel: 2 },
  { type: 'division',      emoji: '➗',       label: 'Division',      sub: 'Share equally!',         color: 'var(--color-accent-pink)',   minLevel: 3 },
  { type: 'fractions',     emoji: '🍕',       label: 'Fractions',     sub: 'Parts of a whole!',      color: 'var(--color-accent-orange)', minLevel: 3 },
  { type: 'time',          emoji: '🕐',       label: 'Time',          sub: 'Read the clock!',        color: 'var(--color-accent-blue)',   minLevel: 3 },
  { type: 'decimals',      emoji: '🔢.',      label: 'Decimals',      sub: 'Decimal numbers!',       color: 'var(--color-accent-purple)', minLevel: 4 },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function getActiveProfile() {
  return LS.getProfiles().find(p => p.id === LS.getActiveProfileId()) || null;
}

function resolveLevel() {
  // Priority: persisted override → default from age
  const progress = LS.getProgress();
  if (progress.mathLevel) return progress.mathLevel;
  const profile = getActiveProfile();
  const age = profile?.age || 5;
  return getDefaultLevel(age);
}

// ---------------------------------------------------------------------------
// Main render
// ---------------------------------------------------------------------------
export function renderMath(router, params = {}) {
  const screen = document.getElementById('screen-math');

  const profile = getActiveProfile();
  const age = profile?.age || 5;
  const activeLevel = resolveLevel();
  const ageRange = [1, 4];

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="window.akshara.router.navigate('home')" aria-label="Go back home">
          ←
        </button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">🔢</span>
          <div>
            <div class="section-title">Numbers &amp; Math</div>
            <div class="section-subtitle">Pick a game to play!</div>
          </div>
        </div>
      </div>

      <!-- Level Picker -->
      <div id="math-level-picker" class="animate-fade-in-down" style="margin-bottom: var(--space-2);">
        ${renderLevelPicker(activeLevel, ageRange, 'changeMathLevel(%L)')}
      </div>

      <!-- Game Selection Grid -->
      <div id="math-menu">
        <div class="grid gap-4 animate-fade-in-up" style="grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));">
          ${GAME_TYPES.map(g => renderGameCard(g, activeLevel)).join('')}
        </div>
      </div>

      <!-- Game Area (hidden until game starts) -->
      <div id="math-game-area" class="hidden"></div>
    </div>
  `;

  // Expose game starters globally (simple SPA pattern)
  window.startMathGame = (type) => {
    SFX.tap();
    document.getElementById('math-menu').classList.add('hidden');
    document.getElementById('math-level-picker').classList.add('hidden');
    document.getElementById('math-game-area').classList.remove('hidden');
    initGame(type, router);
  };

  window.changeMathLevel = (lvl) => {
    gameState.level = lvl;
    window._mathLevel = lvl;
    // Persist the override
    const progress = LS.getProgress();
    LS.updateProgress({ ...progress, mathLevel: lvl });
    // Re-render menu with new level active
    renderMath(router);
  };

  window._mathLevel = activeLevel;
}

function renderGameCard(g, activeLevel) {
  const locked = activeLevel < g.minLevel;
  const lockLabel = locked ? `🔒 Level ${g.minLevel}+` : '';

  if (locked) {
    return `
      <div class="card text-center" style="cursor:not-allowed; border: 2px solid var(--theme-border); opacity: 0.55; user-select: none;" aria-label="${g.label} — locked until Level ${g.minLevel}">
        <div style="font-size: 3rem; margin-bottom: var(--space-2);">${g.emoji}</div>
        <div style="font-weight: 900; font-size: var(--text-lg);">${g.label}</div>
        <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">${lockLabel}</div>
      </div>`;
  }

  return `
    <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid ${g.color};" onclick="startMathGame('${g.type}')" aria-label="${g.label} game">
      <div style="font-size: 3rem; margin-bottom: var(--space-2);">${g.emoji}</div>
      <div style="font-weight: 900; font-size: var(--text-lg);">${g.label}</div>
      <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">${g.sub}</div>
    </button>`;
}

// ---------------------------------------------------------------------------
// Game init
// ---------------------------------------------------------------------------
function initGame(type, router) {
  const area = document.getElementById('math-game-area');

  const profile = getActiveProfile();
  const age = profile?.age || 5;
  const level = resolveLevel();

  gameState = {
    type,
    router,
    level,
    score: 0,
    total: 10,
    current: 0,
    correct: 0,
    startTime: Date.now(),
    problems: generateProblems(type, level)
  };

  if (gameState.problems.length === 0) {
    area.innerHTML = `
      <div style="text-align:center; padding: var(--space-8);">
        <div style="font-size:3rem; margin-bottom:var(--space-4);">🔒</div>
        <p style="font-size:var(--text-xl); font-weight:700;">No questions available for this level yet.</p>
        <button class="btn btn-primary" style="margin-top:var(--space-4);" onclick="window.akshara.router.navigate('math')">Back to Math</button>
      </div>`;
    return;
  }

  gameState.total = gameState.problems.length;

  renderGameHeader(area);
  nextQuestion();
}

// ---------------------------------------------------------------------------
// Problem generation
// ---------------------------------------------------------------------------
function generateProblems(type, level) {
  const lvlData = MATH_BY_LEVEL[level] || {};

  // Types served purely from content-levels data
  const levelOnlyTypes = ['multiplication', 'division', 'fractions', 'wordproblems', 'time', 'decimals', 'sequences', 'comparing'];

  if (levelOnlyTypes.includes(type)) {
    const pool = lvlData[type] || [];
    return shuffleArray([...pool]).slice(0, 10);
  }

  // Types with dynamic fallback
  if (type === 'counting') {
    const pool = lvlData.counting || [];
    if (pool.length > 0) return shuffleArray([...pool]).slice(0, 10);
    return generateCountingProblems(10);
  }

  if (type === 'recognition') {
    // recognition maps to numberwords in content-levels
    const pool = lvlData.numberwords || [];
    if (pool.length > 0) return shuffleArray([...pool]).slice(0, 10);
    return generateRecognitionProblems(10);
  }

  if (type === 'numberwords') {
    const pool = lvlData.numberwords || [];
    if (pool.length > 0) return shuffleArray([...pool]).slice(0, 10);
    return shuffleArray([...MATH_CONTENT.numberWords]).slice(0, 10);
  }

  if (type === 'addition') {
    const pool = lvlData.addition || [];
    if (pool.length > 0) return shuffleArray([...pool]).slice(0, 10);
    return shuffleArray([...MATH_CONTENT.addition.levels[0].problems, ...MATH_CONTENT.addition.levels[1].problems]).slice(0, 10);
  }

  if (type === 'subtraction') {
    const pool = lvlData.subtraction || [];
    if (pool.length > 0) return shuffleArray([...pool]).slice(0, 10);
    return shuffleArray([...MATH_CONTENT.subtraction.levels[0].problems, ...MATH_CONTENT.subtraction.levels[1].problems]).slice(0, 10);
  }

  if (type === 'patterns') {
    const pool = lvlData.patterns || [];
    if (pool.length > 0) return shuffleArray([...pool]).slice(0, 8);
    return shuffleArray([...MATH_CONTENT.patterns]).slice(0, 8);
  }

  return [];
}

function generateCountingProblems(count) {
  const emojis = MATH_CONTENT.counting.emojis;
  return Array.from({ length: count }, () => {
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const num = Math.floor(Math.random() * 9) + 2; // 2-10
    return { type: 'counting', emoji, answer: num };
  });
}

function generateRecognitionProblems(count) {
  return Array.from({ length: count }, () => {
    const n = MATH_CONTENT.numberWords[Math.floor(Math.random() * 10)];
    return { type: 'recognition', number: n.number, word: n.word };
  });
}

// ---------------------------------------------------------------------------
// Game header
// ---------------------------------------------------------------------------
function renderGameHeader(area) {
  const header = document.createElement('div');
  header.id = 'game-header';
  header.style.marginBottom = 'var(--space-6)';
  header.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); flex-wrap: wrap;">
      <button class="btn btn-ghost btn-sm" id="back-to-menu-btn" aria-label="Back to math menu">
        ← Back
      </button>
      <div style="display: flex; align-items: center; gap: var(--space-4);">
        <div style="text-align: center;">
          <div style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600;">Question</div>
          <div id="question-counter" style="font-size: var(--text-xl); font-weight: 900; color: var(--color-primary);">
            1 / ${gameState.total}
          </div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600;">Score</div>
          <div id="score-display" style="font-size: var(--text-xl); font-weight: 900; color: var(--color-success);">
            0 ✓
          </div>
        </div>
      </div>
    </div>
    <div class="progress-bar-wrapper" style="margin-top: var(--space-3);">
      <div class="progress-bar" id="game-progress-bar" style="width: 0%; transition: width 0.5s ease;"></div>
    </div>
  `;
  area.appendChild(header);

  document.getElementById('back-to-menu-btn').addEventListener('click', () => {
    SFX.tap();
    document.getElementById('math-menu').classList.remove('hidden');
    document.getElementById('math-level-picker').classList.remove('hidden');
    area.classList.add('hidden');
    area.innerHTML = '';
  });
}

// ---------------------------------------------------------------------------
// Next question dispatcher
// ---------------------------------------------------------------------------
function nextQuestion() {
  const area = document.getElementById('math-game-area');
  const existing = document.getElementById('question-area');
  if (existing) existing.remove();

  if (gameState.current >= gameState.problems.length) {
    endGame();
    return;
  }

  const problem = gameState.problems[gameState.current];
  const questionArea = document.createElement('div');
  questionArea.id = 'question-area';
  questionArea.className = 'animate-fade-in-scale';

  // Update header
  const qCounter = document.getElementById('question-counter');
  if (qCounter) qCounter.textContent = `${gameState.current + 1} / ${gameState.total}`;
  const progressBar = document.getElementById('game-progress-bar');
  if (progressBar) progressBar.style.width = `${(gameState.current / gameState.total) * 100}%`;

  const type = gameState.type;

  if (type === 'counting') {
    renderCountingQuestion(questionArea, problem);
  } else if (type === 'recognition') {
    renderRecognitionQuestion(questionArea, problem);
  } else if (type === 'addition' || type === 'subtraction') {
    renderArithmeticQuestion(questionArea, problem, type);
  } else if (type === 'patterns') {
    renderPatternQuestion(questionArea, problem);
  } else if (type === 'numberwords') {
    renderNumberWordsQuestion(questionArea, problem);
  } else if (type === 'comparing') {
    renderComparingQuestion(questionArea, problem);
  } else if (type === 'multiplication') {
    renderMultiplicationQuestion(questionArea, problem);
  } else if (type === 'division') {
    renderDivisionQuestion(questionArea, problem);
  } else if (type === 'fractions') {
    renderFractionQuestion(questionArea, problem);
  } else if (type === 'wordproblems') {
    renderWordProblemQuestion(questionArea, problem);
  } else if (type === 'sequences') {
    renderSequenceQuestion(questionArea, problem);
  } else if (type === 'time') {
    renderTimeQuestion(questionArea, problem);
  } else if (type === 'decimals') {
    renderDecimalQuestion(questionArea, problem);
  }

  area.appendChild(questionArea);

  // Auto-speak question
  const settings = LS.getSettings();
  if (settings.narrationEnabled) {
    setTimeout(() => speakQuestion(problem, type), 400);
  }
}

// ---------------------------------------------------------------------------
// Render functions — original (preserved exactly)
// ---------------------------------------------------------------------------
function renderCountingQuestion(el, problem) {
  const { emoji, answer } = problem;
  const options = generateOptions(answer, 1, 10, 4);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--theme-text-primary); margin-bottom: var(--space-4);">
        How many ${emoji} are there?
      </div>
      <div class="counting-objects-grid" style="max-width: 400px; margin: 0 auto;">
        ${Array.from({ length: answer }, (_, i) => `
          <span class="counting-object" style="animation-delay: ${i * 0.06}s;" role="img" aria-label="${emoji}">${emoji}</span>
        `).join('')}
      </div>
    </div>
    <div class="game-options">${renderOptions(options, answer)}</div>
  `;
}

function renderRecognitionQuestion(el, problem) {
  const { number, word } = problem;
  const options = generateOptions(number, 1, 10, 4);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--theme-text-primary); margin-bottom: var(--space-4);">
        Which number is <span style="color: var(--color-primary);">${word}</span>?
      </div>
      <div class="number-display">${word}</div>
    </div>
    <div class="game-options">${renderOptions(options, number)}</div>
  `;
}

function renderArithmeticQuestion(el, problem, type) {
  const { a, b } = problem;
  const answer = type === 'addition' ? a + b : a - b;
  const symbol = type === 'addition' ? '+' : '−';
  const maxVal = type === 'addition' ? 20 : 10;
  const options = generateOptions(answer, 0, maxVal, 4);
  const emoji = type === 'addition' ? '➕' : '➖';

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-3);">
        ${type === 'addition' ? 'Add these numbers!' : 'Take away!'}
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-4); font-size: clamp(3rem, 12vw, 6rem); font-weight: 900;">
        <span style="color: var(--theme-text-primary);">${a}</span>
        <span style="color: var(--color-primary);">${symbol}</span>
        <span style="color: var(--theme-text-primary);">${b}</span>
        <span style="color: var(--theme-text-muted);">=</span>
        <span style="color: var(--color-accent-yellow);">?</span>
      </div>
      ${a <= 10 && b <= 10 ? `
        <div style="display: flex; justify-content: center; gap: var(--space-3); margin-top: var(--space-4); flex-wrap: wrap;">
          <div style="font-size: 1.4rem;">${emoji} ${Array(a).fill('●').join(' ')}</div>
          ${type === 'subtraction' ? `<div style="font-size: 1.4rem; color: var(--color-error);">${'✕ '.repeat(b)}</div>` : `<div style="font-size: 1.4rem;">${emoji} ${Array(b).fill('●').join(' ')}</div>`}
        </div>
      ` : ''}
    </div>
    <div class="game-options">${renderOptions(options, answer)}</div>
  `;
}

function renderPatternQuestion(el, problem) {
  const { sequence, answer } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--theme-text-primary); margin-bottom: var(--space-4);">
        What comes next?
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-3); flex-wrap: wrap; font-size: 2.5rem; padding: var(--space-6); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); max-width: 500px; margin: 0 auto;">
        ${sequence.map((item, i) => `
          <span style="animation: fadeInScale 0.3s ${i * 0.1}s ease backwards; display: inline-block; ${item === '?' ? 'font-size: 3rem; color: var(--color-accent-yellow);' : ''}" aria-label="${item === '?' ? 'missing piece' : item}">
            ${item}
          </span>
        `).join('')}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(4, 1fr);">
      ${renderPatternOptions(problem)}
    </div>
  `;
}

function renderPatternOptions(problem) {
  const { sequence, answer, type } = problem;
  let options;

  if (type === 'count' || type === 'even') {
    const num = parseInt(answer);
    options = [num - 1, num, num + 1, num + 2].sort(() => Math.random() - 0.5);
    return options.map(o => `
      <button class="game-option" onclick="handleAnswer('${o}', '${answer}')"
        aria-label="Answer ${o}">
        ${o}
      </button>
    `).join('');
  }

  const allItems = [...new Set(sequence.filter(s => s !== '?'))];
  // Add some distractors
  const emojiPool = ['🔴', '🔵', '🟡', '🟢', '🟠', '🟣', '⭐', '🌙', '☀️', '💎'];
  while (allItems.length < 4) {
    const e = emojiPool[Math.floor(Math.random() * emojiPool.length)];
    if (!allItems.includes(e)) allItems.push(e);
  }
  options = shuffleArray(allItems.slice(0, 4));
  if (!options.includes(answer)) {
    options[Math.floor(Math.random() * 4)] = answer;
  }

  return options.map(o => `
    <button class="game-option" onclick="handleAnswer('${o}', '${answer}')"
      aria-label="Answer ${o}" style="font-size: 2rem;">
      ${o}
    </button>
  `).join('');
}

function renderNumberWordsQuestion(el, problem) {
  const { number, word, emoji } = problem;
  const options = shuffleArray(
    MATH_CONTENT.numberWords
      .filter(n => n.number !== number)
      .slice(0, 3)
      .map(n => n.word)
      .concat([word])
  );

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-3);">
        Which word matches this number?
      </div>
      <div class="number-display">${number}</div>
      <div style="font-size: 2rem; margin-top: var(--space-2);">${problem.emoji || ''}</div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${options.map(o => `
        <button class="game-option" onclick="handleAnswer('${o}', '${word}')"
          style="font-size: var(--text-xl); font-weight: 900;"
          aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Render functions — new types
// ---------------------------------------------------------------------------

function renderComparingQuestion(el, problem) {
  const { a, b, answer } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-4);">
        Which sign goes in the middle?
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-6); font-size: clamp(3.5rem, 14vw, 7rem); font-weight: 900;">
        <span style="color: var(--theme-text-primary);">${a}</span>
        <span style="color: var(--color-accent-yellow);">?</span>
        <span style="color: var(--theme-text-primary);">${b}</span>
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(3, 1fr); max-width: 400px; margin: 0 auto;">
      ${['>', '<', '='].map(op => `
        <button class="game-option" onclick="handleAnswer('${op}', '${answer}')"
          aria-label="${op}" style="font-size: 2.5rem; font-weight: 900;">
          ${op}
        </button>
      `).join('')}
    </div>
  `;
}

function renderMultiplicationQuestion(el, problem) {
  const { a, b } = problem;
  const answer = a * b;
  const maxVal = 100;
  const options = generateOptions(answer, 0, maxVal, 4);
  const showGrid = a <= 5 && b <= 5;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-3);">
        Multiply these numbers!
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-4); font-size: clamp(3rem, 12vw, 6rem); font-weight: 900;">
        <span style="color: var(--theme-text-primary);">${a}</span>
        <span style="color: var(--color-primary);">×</span>
        <span style="color: var(--theme-text-primary);">${b}</span>
        <span style="color: var(--theme-text-muted);">=</span>
        <span style="color: var(--color-accent-yellow);">?</span>
      </div>
      ${showGrid ? `
        <div style="display: grid; grid-template-columns: repeat(${b}, auto); gap: 4px; justify-content: center; margin-top: var(--space-4);">
          ${Array.from({ length: a * b }, (_, i) => `
            <span style="font-size: 1.3rem; animation: fadeInScale 0.2s ${i * 0.03}s ease backwards;">●</span>
          `).join('')}
        </div>
        <div style="font-size: var(--text-sm); color: var(--theme-text-muted); margin-top: var(--space-2);">${a} rows × ${b} columns</div>
      ` : ''}
    </div>
    <div class="game-options">${renderOptions(options, answer)}</div>
  `;
}

function renderDivisionQuestion(el, problem) {
  const { a, b } = problem;
  const answer = a / b;
  const maxVal = 20;
  const options = generateOptions(answer, 0, maxVal, 4);
  const showGroups = a <= 20 && b <= 5;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-3);">
        Share equally!
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-4); font-size: clamp(3rem, 12vw, 6rem); font-weight: 900;">
        <span style="color: var(--theme-text-primary);">${a}</span>
        <span style="color: var(--color-primary);">÷</span>
        <span style="color: var(--theme-text-primary);">${b}</span>
        <span style="color: var(--theme-text-muted);">=</span>
        <span style="color: var(--color-accent-yellow);">?</span>
      </div>
      ${showGroups ? `
        <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap; margin-top: var(--space-4);">
          ${Array.from({ length: b }, (_, gi) => `
            <div style="background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-xl); padding: var(--space-2); display: flex; gap: 2px; flex-wrap: wrap; max-width: 80px; justify-content: center;">
              ${Array.from({ length: answer }, () => `<span style="font-size:1.1rem;">●</span>`).join('')}
            </div>
          `).join('')}
        </div>
        <div style="font-size: var(--text-sm); color: var(--theme-text-muted); margin-top: var(--space-2);">${a} split into ${b} groups</div>
      ` : ''}
    </div>
    <div class="game-options">${renderOptions(options, answer)}</div>
  `;
}

function renderFractionQuestion(el, problem) {
  const { q, answer, choices, emoji } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-3);">
        Fractions
      </div>
      ${emoji ? `<div style="font-size: 3rem; margin-bottom: var(--space-3);">${emoji}</div>` : ''}
      <div style="font-size: clamp(2rem, 8vw, 4rem); font-weight: 900; color: var(--theme-text-primary); padding: var(--space-4); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); display: inline-block;">
        ${q}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${(choices || []).map(c => `
        <button class="game-option" onclick="handleAnswer('${c}', '${answer}')"
          style="font-size: var(--text-xl); font-weight: 900;"
          aria-label="${c}">
          ${c}
        </button>
      `).join('')}
    </div>
  `;
}

function renderWordProblemQuestion(el, problem) {
  const { q, answer, choices, emoji } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      ${emoji ? `<div style="font-size: 4rem; margin-bottom: var(--space-3);">${emoji}</div>` : ''}
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-primary); margin-bottom: var(--space-4); line-height: 1.5; padding: var(--space-4); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); max-width: 500px; margin-left: auto; margin-right: auto;">
        ${q}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${(choices || []).map(c => `
        <button class="game-option" onclick="handleAnswer('${c}', '${answer}')"
          style="font-size: var(--text-xl); font-weight: 900;"
          aria-label="${c}">
          ${c}
        </button>
      `).join('')}
    </div>
  `;
}

function renderSequenceQuestion(el, problem) {
  // Re-use pattern renderer logic — sequences have the same structure
  const { sequence, answer } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--theme-text-primary); margin-bottom: var(--space-4);">
        What number is missing?
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-3); flex-wrap: wrap; font-size: 2.5rem; font-weight: 900; padding: var(--space-6); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); max-width: 500px; margin: 0 auto;">
        ${sequence.map((item, i) => `
          <span style="animation: fadeInScale 0.3s ${i * 0.1}s ease backwards; display: inline-block; ${item === '?' ? 'color: var(--color-accent-yellow);' : 'color: var(--theme-text-primary);'}" aria-label="${item === '?' ? 'missing number' : item}">
            ${item}
          </span>
          ${i < sequence.length - 1 ? '<span style="color:var(--theme-text-muted); font-size:1.5rem;">·</span>' : ''}
        `).join('')}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(4, 1fr);">
      ${renderSequenceOptions(problem)}
    </div>
  `;
}

function renderSequenceOptions(problem) {
  const { answer, step } = problem;
  const num = parseInt(answer);
  // Generate plausible nearby options using the step if known
  const delta = step || 1;
  const candidates = [num - delta, num, num + delta, num + 2 * delta].filter(n => n >= 0);
  const unique = [...new Set(candidates)];
  // Pad if needed
  let i = 1;
  while (unique.length < 4) { unique.push(num + 3 * delta * i++); }
  const options = shuffleArray(unique.slice(0, 4));

  return options.map(o => `
    <button class="game-option" onclick="handleAnswer('${o}', '${answer}')"
      aria-label="Answer ${o}" style="font-size: var(--text-2xl); font-weight: 900;">
      ${o}
    </button>
  `).join('');
}

function renderTimeQuestion(el, problem) {
  const { q, answer, choices } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: 3rem; margin-bottom: var(--space-3);">🕐</div>
      <div style="font-size: clamp(1.5rem, 6vw, 3rem); font-weight: 900; color: var(--theme-text-primary); padding: var(--space-4); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); display: inline-block; margin-bottom: var(--space-2);">
        ${q}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${(choices || []).map(c => `
        <button class="game-option" onclick="handleAnswer('${c}', '${answer}')"
          style="font-size: var(--text-xl); font-weight: 900;"
          aria-label="${c}">
          ${c}
        </button>
      `).join('')}
    </div>
  `;
}

function renderDecimalQuestion(el, problem) {
  const { q, answer, choices } = problem;

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-xl); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-3);">
        Decimals
      </div>
      <div style="font-size: clamp(2rem, 8vw, 4rem); font-weight: 900; color: var(--theme-text-primary); padding: var(--space-4); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); display: inline-block; font-family: monospace, monospace;">
        ${q}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${(choices || []).map(c => `
        <button class="game-option" onclick="handleAnswer('${c}', '${answer}')"
          style="font-size: var(--text-xl); font-weight: 900; font-family: monospace, monospace;"
          aria-label="${c}">
          ${c}
        </button>
      `).join('')}
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Shared option helpers (original, preserved exactly)
// ---------------------------------------------------------------------------
function renderOptions(options, answer) {
  return options.map(o => `
    <button class="game-option" onclick="handleAnswer(${o}, ${answer})"
      aria-label="Answer ${o}">
      ${o}
    </button>
  `).join('');
}

// ---------------------------------------------------------------------------
// handleAnswer — global, preserved exactly
// ---------------------------------------------------------------------------
window.handleAnswer = function(selected, correct) {
  const isCorrect = String(selected) === String(correct);
  const buttons = document.querySelectorAll('#screen-math .game-option');

  buttons.forEach(btn => {
    btn.classList.add('disabled');
    btn.onclick = null;
  });

  if (isCorrect) {
    SFX.correct();
    gameState.correct++;

    // Find and highlight correct button
    buttons.forEach(btn => {
      if (btn.textContent.trim() === String(correct) || btn.getAttribute('aria-label') === String(correct)) {
        btn.classList.add('correct');
      }
    });

    // Update score
    const scoreEl = document.getElementById('score-display');
    if (scoreEl) scoreEl.textContent = `${gameState.correct} ✓`;

    showToast(`🌟 Correct! Great job!`, 'success', 1500);

    // Log to IDB
    IDB.logMathResult(gameState.type, JSON.stringify(gameState.problems[gameState.current]), true, Date.now() - gameState.startTime);

  } else {
    SFX.wrong();

    // Show wrong and correct
    buttons.forEach(btn => {
      const btnVal = btn.textContent.trim();
      const label = btn.getAttribute('aria-label');
      if (btnVal === String(correct) || label === String(correct)) {
        btn.classList.add('correct');
      } else if (btnVal === String(selected) || label === String(selected)) {
        btn.classList.add('wrong');
      }
    });

    showToast(`Almost! The answer is ${correct}`, '', 2000);
    IDB.logMathResult(gameState.type, JSON.stringify(gameState.problems[gameState.current]), false, Date.now() - gameState.startTime);
  }

  gameState.current++;
  const delay = isCorrect ? 1200 : 2000;
  setTimeout(() => nextQuestion(), delay);
};

window.handlePatternAnswer = window.handleAnswer;

// ---------------------------------------------------------------------------
// End game — preserved exactly
// ---------------------------------------------------------------------------
function endGame() {
  const area = document.getElementById('math-game-area');
  const { correct, problems } = gameState;
  const total = problems.length;
  const pct = Math.round((correct / total) * 100);
  const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
  const starsEarned = stars;

  // Update progress
  const progress = LS.getProgress();
  LS.updateProgress({ mathGames: (progress.mathGames || 0) + 1 });
  awardStars(starsEarned);
  checkAchievements();

  // Log session to IDB
  IDB.logSession('math', Date.now() - gameState.startTime, pct, { type: gameState.type });

  const existing = document.getElementById('question-area');
  if (existing) existing.remove();

  const endScreen = document.createElement('div');
  endScreen.id = 'question-area';
  endScreen.className = 'animate-fade-in-scale';
  endScreen.innerHTML = `
    <div style="text-align: center; padding: var(--space-8);">
      <div style="font-size: 5rem; margin-bottom: var(--space-4); animation: tada 0.8s ease, float 3s ease-in-out 0.8s infinite;">
        ${pct >= 90 ? '🏆' : pct >= 60 ? '⭐' : '💪'}
      </div>
      <h2 style="font-size: var(--text-4xl); font-weight: 900; color: var(--theme-text-primary); margin-bottom: var(--space-2);">
        ${pct >= 90 ? 'AMAZING!' : pct >= 60 ? 'Great Job!' : 'Good Try!'}
      </h2>
      <p style="font-size: var(--text-xl); color: var(--theme-text-secondary); margin-bottom: var(--space-6);">
        You got <strong>${correct}</strong> out of <strong>${total}</strong> correct! (${pct}%)
      </p>
      <div style="display: flex; justify-content: center; gap: var(--space-2); margin-bottom: var(--space-6);">
        ${Array.from({ length: 3 }, (_, i) => `
          <span style="font-size: 2.5rem; animation: starPop 0.5s ${i * 0.2}s cubic-bezier(0.34, 1.56, 0.64, 1) backwards; display: inline-block; filter: ${i < stars ? 'none' : 'grayscale(1)'} opacity(${i < stars ? 1 : 0.3});">⭐</span>
        `).join('')}
      </div>
      <div style="background: var(--theme-surface-alt); border-radius: var(--radius-2xl); padding: var(--space-4); margin-bottom: var(--space-6); display: inline-flex; align-items: center; gap: var(--space-2);">
        <span style="font-size: 1.5rem;">⭐</span>
        <span style="font-weight: 900; font-size: var(--text-xl);">+${starsEarned} stars earned!</span>
      </div>
      <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-primary btn-lg" onclick="startMathGame('${gameState.type}')">
          Play Again! 🔄
        </button>
        <button class="btn btn-outline btn-lg" onclick="window.akshara.router.navigate('math')">
          More Games 🎮
        </button>
      </div>
    </div>
  `;

  area.appendChild(endScreen);

  if (pct >= 60) {
    Confetti.launch(pct >= 90 ? 100 : 50);
    // Contextual install prompt — shown once, only after a successful game
    window.akshara.offerPWAInstall?.();
  }

  Speech.speak(pct >= 90 ? 'Amazing! You got them all right! You are a math superstar!'
    : pct >= 60 ? `Great job! You got ${correct} correct!`
    : `Good try! Keep practicing, you are getting better!`);
}

// ---------------------------------------------------------------------------
// speakQuestion — extended for new types
// ---------------------------------------------------------------------------
function speakQuestion(problem, type) {
  if (type === 'counting') {
    Speech.speak(`Count the ${problem.emoji}. How many are there?`);
  } else if (type === 'recognition') {
    Speech.speak(`Which number is ${problem.word}?`);
  } else if (type === 'addition') {
    Speech.speak(`What is ${problem.a} plus ${problem.b}?`);
  } else if (type === 'subtraction') {
    Speech.speak(`What is ${problem.a} minus ${problem.b}?`);
  } else if (type === 'patterns') {
    Speech.speak('What comes next in the pattern?');
  } else if (type === 'numberwords') {
    Speech.speak(`Which word matches the number ${problem.number}?`);
  } else if (type === 'comparing') {
    Speech.speak(`Is ${problem.a} greater than, less than, or equal to ${problem.b}?`);
  } else if (type === 'multiplication') {
    Speech.speak(`What is ${problem.a} times ${problem.b}?`);
  } else if (type === 'division') {
    Speech.speak(`What is ${problem.a} divided by ${problem.b}?`);
  } else if (type === 'fractions') {
    Speech.speak(problem.q || 'What is the answer?');
  } else if (type === 'wordproblems') {
    Speech.speak(problem.q || 'Read the problem and pick the answer.');
  } else if (type === 'sequences') {
    Speech.speak('What number is missing in the sequence?');
  } else if (type === 'time') {
    Speech.speak(problem.q || 'What time does the clock show?');
  } else if (type === 'decimals') {
    Speech.speak(problem.q || 'What is the answer?');
  }
}

// ---------------------------------------------------------------------------
// Utility helpers (original, preserved exactly)
// ---------------------------------------------------------------------------
function generateOptions(correct, min, max, count) {
  const options = new Set([correct]);
  let attempts = 0;
  while (options.size < count && attempts < 50) {
    const offset = Math.floor(Math.random() * 6) - 3;
    const val = Math.max(min, Math.min(max, correct + offset));
    if (val !== correct) options.add(val);
    attempts++;
  }
  // Fill remaining
  while (options.size < count) {
    const val = min + Math.floor(Math.random() * (max - min + 1));
    options.add(val);
  }
  return shuffleArray([...options].slice(0, count));
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
