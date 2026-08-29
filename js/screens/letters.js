/**
 * Akshara Letters & Literacy Module
 * Alphabet, Phonics, Sight Words, Word-Picture Match, Missing Letters,
 * CVC, Rhyming, Compound Words, Vocabulary, Antonyms, Synonyms,
 * Spelling, Sentence Completion, Grammar
 *
 * Supports age-to-level mapping (Option A) and manual level override (Option C).
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, checkAchievements, Confetti } from '../core/rewards.js';
import { LETTERS_CONTENT } from '../../data/content.js';
import { PHONICS_CONTENT, RHYMES_CONTENT } from '../../data/content-additions.js';
import { LETTERS_BY_LEVEL } from '../../data/content-levels.js';
import { getDefaultLevel, renderLevelPicker } from '../core/levels.js';

// ============================================================
// GAME MENU DEFINITION — order, min level, styling
// ============================================================
const GAME_CARDS = [
  { type: 'alphabet',   emoji: '🔤', label: 'Alphabet',       sub: 'Learn A-Z!',           minLevel: 1, color: 'var(--color-accent-purple)' },
  { type: 'phonics',    emoji: '🔊', label: 'Phonics',         sub: 'Letter sounds!',       minLevel: 1, color: 'var(--color-accent-pink)'   },
  { type: 'wordpicture',emoji: '🖼️', label: 'Word Match',      sub: 'Match word & picture!',minLevel: 1, color: 'var(--color-accent-green)'  },
  { type: 'missing',    emoji: '❓', label: 'Missing Letter',  sub: 'Fill the blank!',      minLevel: 1, color: 'var(--color-accent-yellow)' },
  { type: 'sightwords', emoji: '👁️', label: 'Sight Words',     sub: 'Read fast words!',     minLevel: 1, color: 'var(--color-primary)'       },
  { type: 'cvc',        emoji: '🔡', label: 'CVC Words',       sub: 'Short vowel words!',   minLevel: 1, color: 'var(--color-accent-orange)' },
  { type: 'blending',   emoji: '🔗', label: 'Blending',        sub: 'Join sounds!',         minLevel: 1, color: 'var(--color-accent-blue)'   },
  { type: 'rhyming',    emoji: '🎶', label: 'Rhyming',         sub: 'Find the rhyme!',      minLevel: 2, color: 'var(--color-accent-pink)'   },
  { type: 'compound',   emoji: '🔀', label: 'Compound Words',  sub: 'Combine two words!',   minLevel: 2, color: 'var(--color-accent-purple)' },
  { type: 'vocabulary', emoji: '📖', label: 'Vocabulary',      sub: 'Word meanings!',       minLevel: 3, color: 'var(--color-accent-green)'  },
  { type: 'antonyms',   emoji: '↔️', label: 'Antonyms',        sub: 'Opposites!',           minLevel: 3, color: 'var(--color-accent-red)'    },
  { type: 'synonyms',   emoji: '🔁', label: 'Synonyms',        sub: 'Same meaning!',        minLevel: 3, color: 'var(--color-accent-yellow)' },
  { type: 'spelling',   emoji: '🔤', label: 'Spelling',        sub: 'Spell it right!',      minLevel: 3, color: 'var(--color-accent-blue)'   },
  { type: 'sentence',   emoji: '📝', label: 'Sentences',       sub: 'Complete the sentence!',minLevel: 3, color: 'var(--color-primary)'      },
  { type: 'grammar',    emoji: '📚', label: 'Grammar',         sub: 'Parts of speech!',     minLevel: 4, color: 'var(--color-accent-purple)' },
  { type: 'rhymes',     emoji: '🎵', label: 'Nursery Rhymes',  sub: 'Read & sing along!',   minLevel: 1, color: 'var(--color-accent-green)'  },
];

// ============================================================
// MAIN RENDER
// ============================================================
export function renderLetters(router, params = {}) {
  const screen = document.getElementById('screen-letters');

  // Resolve active level
  const profile = LS.getProfiles().find(p => p.id === LS.getActiveProfileId());
  const age = profile?.age || 5;
  const savedLevel = LS.getProgress().lettersLevel;
  const activeLevel = savedLevel || getDefaultLevel(age);

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="window.akshara.router.navigate('home')" aria-label="Go back home">←</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">🔤</span>
          <div>
            <div class="section-title">Letters & Words</div>
            <div class="section-subtitle">ABC, Phonics & more!</div>
          </div>
        </div>
      </div>

      <div id="letters-menu">
        <!-- Level Picker -->
        <div class="animate-fade-in-up" style="margin-bottom: var(--space-4);">
          ${renderLevelPicker(activeLevel, [1, 4], 'changeLettersLevel(%L)')}
        </div>

        <!-- Game Cards -->
        <div class="grid gap-4 animate-fade-in-up" style="grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));">
          ${GAME_CARDS.map(card => renderGameCard(card, activeLevel)).join('')}
        </div>

        <!-- Alphabet Progress Bar -->
        <div class="card animate-fade-in-up" style="margin-top: var(--space-6);">
          <div style="font-weight: 800; font-size: var(--text-lg); margin-bottom: var(--space-3);">📊 Your Alphabet Progress</div>
          ${renderAlphabetProgress()}
        </div>
      </div>

      <div id="letters-game-area" class="hidden"></div>
    </div>
  `;

  window.startLettersGame = (type) => {
    SFX.tap();
    document.getElementById('letters-menu').classList.add('hidden');
    const area = document.getElementById('letters-game-area');
    area.classList.remove('hidden');
    initLettersGame(type, router, area);
  };

  window.changeLettersLevel = (lvl) => {
    LS.updateProgress({ lettersLevel: lvl });
    renderLetters(router, params);
  };
}

// ============================================================
// GAME CARD RENDER — with level-gating
// ============================================================
function renderGameCard(card, activeLevel) {
  const locked = activeLevel < card.minLevel;
  if (locked) {
    return `
      <div class="card text-center" style="opacity:0.55; cursor:not-allowed; border: 2px solid var(--theme-border); position:relative;" aria-disabled="true">
        <div style="font-size: 3rem; margin-bottom: var(--space-2);">${card.emoji}</div>
        <div style="font-weight: 900; font-size: var(--text-lg);">${card.label}</div>
        <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">${card.sub}</div>
        <div style="position:absolute;top:8px;right:8px;font-size:var(--text-xs);font-weight:800;color:var(--theme-text-muted);">🔒 L${card.minLevel}+</div>
      </div>`;
  }
  return `
    <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid ${card.color};"
      onclick="startLettersGame('${card.type}')" aria-label="${card.label}">
      <div style="font-size: 3rem; margin-bottom: var(--space-2);">${card.emoji}</div>
      <div style="font-weight: 900; font-size: var(--text-lg);">${card.label}</div>
      <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">${card.sub}</div>
    </button>`;
}

// ============================================================
// ALPHABET PROGRESS
// ============================================================
function renderAlphabetProgress() {
  const progress = LS.getProgress();
  const learned = progress.lettersLearned || [];
  const letters = LETTERS_CONTENT.alphabet;

  return `
    <div class="alphabet-grid" role="list" aria-label="Alphabet progress">
      ${letters.map(({ letter }) => `
        <button class="alphabet-letter-btn ${learned.includes(letter) ? 'learned' : ''}"
          onclick="window.startLettersGame('alphabet')"
          aria-label="${letter} ${learned.includes(letter) ? '(learned)' : '(not yet learned)'}">
          ${letter}
        </button>
      `).join('')}
    </div>
    <div style="margin-top: var(--space-3); font-size: var(--text-sm); color: var(--theme-text-muted);">
      ${learned.length} / 26 letters learned
    </div>
    <div class="progress-bar-wrapper" style="margin-top: var(--space-2);">
      <div class="progress-bar" style="width: ${(learned.length / 26) * 100}%;"></div>
    </div>
  `;
}

// ============================================================
// LEVEL STATE & QUESTION POOL
// ============================================================
let lettersState = {};

/**
 * Returns the question array for a type at a given level.
 * Falls back to legacy LETTERS_CONTENT when level data is absent.
 */
function getLettersPool(type, level) {
  const lbl = LETTERS_BY_LEVEL[level];

  if (type === 'sightwords') {
    // LETTERS_BY_LEVEL sightwords are arrays of strings — map to {word} objects
    const words = lbl?.sightwords;
    if (words && words.length) return words.map(w => ({ word: w }));
    // Legacy fallback
    const all = [...LETTERS_CONTENT.sightWords.level1, ...LETTERS_CONTENT.sightWords.level2];
    return all.map(w => ({ word: w }));
  }

  if (type === 'phonics') {
    return lbl?.phonics?.length ? lbl.phonics : [...LETTERS_CONTENT.alphabet];
  }

  if (type === 'wordpicture') {
    return lbl?.wordpicture?.length ? lbl.wordpicture : [...LETTERS_CONTENT.wordPictures];
  }

  if (type === 'missing') {
    return lbl?.missing?.length ? lbl.missing : [...LETTERS_CONTENT.missingLetters];
  }

  if (type === 'cvc') {
    return lbl?.cvc?.length ? lbl.cvc : [];
  }

  // Level-2 types
  if (type === 'blending') {
    // blending lives in level 2; fall back to PHONICS_CONTENT
    const l2 = LETTERS_BY_LEVEL[2]?.blending;
    return l2?.length ? l2 : [...PHONICS_CONTENT.blends];
  }

  if (type === 'rhyming') {
    return lbl?.rhyming?.length ? lbl.rhyming : (LETTERS_BY_LEVEL[2]?.rhyming || []);
  }

  if (type === 'compound') {
    return lbl?.compound?.length ? lbl.compound : (LETTERS_BY_LEVEL[2]?.compound || []);
  }

  // Level-3+ types — merge levels if needed
  if (type === 'vocabulary') {
    const items = [];
    for (let lvl = 3; lvl <= level; lvl++) {
      const arr = LETTERS_BY_LEVEL[lvl]?.vocabulary;
      if (arr) items.push(...arr);
    }
    return items;
  }

  if (type === 'antonyms') {
    const items = [];
    for (let lvl = 3; lvl <= level; lvl++) {
      const arr = LETTERS_BY_LEVEL[lvl]?.antonyms;
      if (arr) items.push(...arr);
    }
    return items;
  }

  if (type === 'synonyms') {
    const items = [];
    for (let lvl = 3; lvl <= level; lvl++) {
      const arr = LETTERS_BY_LEVEL[lvl]?.synonyms;
      if (arr) items.push(...arr);
    }
    return items;
  }

  if (type === 'spelling') {
    const items = [];
    for (let lvl = 3; lvl <= level; lvl++) {
      const arr = LETTERS_BY_LEVEL[lvl]?.spelling;
      if (arr) items.push(...arr);
    }
    return items;
  }

  if (type === 'sentence') {
    const items = [];
    for (let lvl = 3; lvl <= level; lvl++) {
      const arr = LETTERS_BY_LEVEL[lvl]?.sentence;
      if (arr) items.push(...arr);
    }
    return items;
  }

  // Level-4 type
  if (type === 'grammar') {
    return LETTERS_BY_LEVEL[4]?.grammar || [];
  }

  return [];
}

// ============================================================
// GAME INITIALISATION
// ============================================================
function initLettersGame(type, router, area) {
  // Resolve active level at game-start time
  const profile = LS.getProfiles().find(p => p.id === LS.getActiveProfileId());
  const age = profile?.age || 5;
  const savedLevel = LS.getProgress().lettersLevel;
  const level = savedLevel || getDefaultLevel(age);

  lettersState = { type, router, current: 0, correct: 0, startTime: Date.now(), level };

  if (type === 'alphabet') {
    renderAlphabetExplorer(area);
    return;
  }

  if (type === 'blending') {
    renderBlendingGame(area);
    return;
  }

  if (type === 'rhymes') {
    renderRhymesMode(area);
    return;
  }

  // All question-based games
  if (type === 'phonics') {
    const pool = getLettersPool('phonics', level);
    lettersState.problems = shuffleArray(pool).slice(0, 10);
    lettersState.total = lettersState.problems.length;
    renderLettersHeader(area);
    nextLettersQuestion(area);
    return;
  }

  if (type === 'wordpicture') {
    const pool = getLettersPool('wordpicture', level);
    lettersState.problems = shuffleArray(pool).slice(0, 10);
    lettersState.total = lettersState.problems.length;
    renderLettersHeader(area);
    nextLettersQuestion(area);
    return;
  }

  if (type === 'missing') {
    const pool = getLettersPool('missing', level);
    lettersState.problems = shuffleArray(pool).slice(0, 10);
    lettersState.total = lettersState.problems.length;
    renderLettersHeader(area);
    nextLettersQuestion(area);
    return;
  }

  if (type === 'sightwords') {
    const pool = getLettersPool('sightwords', level);
    lettersState.problems = shuffleArray(pool).slice(0, 10);
    lettersState.total = lettersState.problems.length;
    renderLettersHeader(area);
    nextLettersQuestion(area);
    return;
  }

  // New types
  const NEW_TYPES = ['cvc', 'rhyming', 'compound', 'vocabulary', 'antonyms', 'synonyms', 'spelling', 'sentence', 'grammar'];
  if (NEW_TYPES.includes(type)) {
    const pool = getLettersPool(type, level);
    lettersState.problems = shuffleArray(pool).slice(0, 10);
    lettersState.total = lettersState.problems.length;
    // Store full pool for distractor generation (compound)
    lettersState.fullPool = pool;
    renderLettersHeader(area);
    nextLettersQuestion(area);
  }
}

// ============================================================
// ALPHABET EXPLORER (preserved exactly)
// ============================================================
function renderAlphabetExplorer(area) {
  area.innerHTML = `
    <div style="text-align: center;" class="animate-fade-in">
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);">
        <button class="btn btn-ghost btn-sm" onclick="backToLettersMenu()" aria-label="Back to letters menu">← Back</button>
        <h2 style="font-size: var(--text-2xl); font-weight: 900;">Alphabet Explorer! 🔤</h2>
      </div>

      <div id="alphabet-display" style="background: var(--gradient-letters); border-radius: var(--radius-3xl); padding: var(--space-8); margin-bottom: var(--space-6); cursor: pointer; position: relative; overflow: hidden;"
        onclick="speakCurrentLetter()"
        role="button" aria-label="Tap to hear the letter sound">
        <div style="font-size: min(25vw, 180px); font-weight: 900; color: white; line-height: 1; text-shadow: 0 4px 20px rgba(0,0,0,0.3);" id="alpha-letter">A</div>
        <div style="font-size: var(--text-2xl); color: rgba(255,255,255,0.9); font-weight: 700; margin-top: var(--space-2);" id="alpha-word">Apple</div>
        <div style="font-size: 4rem; margin-top: var(--space-2);" id="alpha-emoji">🍎</div>
        <div style="position: absolute; bottom: var(--space-3); right: var(--space-4); font-size: var(--text-sm); color: rgba(255,255,255,0.7);">🔊 Tap to hear!</div>
      </div>

      <div style="font-size: var(--text-lg); color: var(--theme-text-secondary); font-weight: 600; margin-bottom: var(--space-4);" id="alpha-phonics">
        /æ/ like in Apple
      </div>

      <!-- Uppercase / Lowercase display -->
      <div style="display: flex; gap: var(--space-4); justify-content: center; margin-bottom: var(--space-6);">
        <div style="text-align: center; background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-xl); padding: var(--space-4) var(--space-6);">
          <div style="font-size: var(--text-xs); color: var(--theme-text-muted); font-weight: 700; text-transform: uppercase; margin-bottom: var(--space-1);">UPPERCASE</div>
          <div style="font-size: var(--text-5xl); font-weight: 900; color: var(--color-primary);" id="alpha-upper">A</div>
        </div>
        <div style="text-align: center; background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-xl); padding: var(--space-4) var(--space-6);">
          <div style="font-size: var(--text-xs); color: var(--theme-text-muted); font-weight: 700; text-transform: uppercase; margin-bottom: var(--space-1);">lowercase</div>
          <div style="font-size: var(--text-5xl); font-weight: 900; color: var(--color-accent-purple);" id="alpha-lower">a</div>
        </div>
      </div>

      <!-- Navigation -->
      <div style="display: flex; align-items: center; gap: var(--space-4); justify-content: center; margin-bottom: var(--space-6);">
        <button class="btn btn-outline btn-lg" id="alpha-prev" onclick="changeAlphaLetter(-1)" aria-label="Previous letter">← Prev</button>
        <span style="font-weight: 700; color: var(--theme-text-muted);" id="alpha-position">1 / 26</span>
        <button class="btn btn-primary btn-lg" id="alpha-next" onclick="changeAlphaLetter(1)" aria-label="Next letter">Next →</button>
      </div>

      <!-- Mini alphabet strip -->
      <div class="alphabet-grid" id="alpha-strip">
        ${LETTERS_CONTENT.alphabet.map((l, i) => `
          <button class="alphabet-letter-btn ${i === 0 ? 'learned' : ''}"
            onclick="jumpToLetter(${i})"
            id="alpha-btn-${i}"
            aria-label="${l.letter}">
            ${l.letter}
          </button>
        `).join('')}
      </div>
    </div>
  `;

  lettersState.alphaIndex = 0;
  updateAlphaDisplay(0);

  window.changeAlphaLetter = (dir) => {
    const newIdx = (lettersState.alphaIndex + dir + 26) % 26;
    SFX.pageFlip();
    jumpToLetter(newIdx);
  };

  window.jumpToLetter = (idx) => {
    lettersState.alphaIndex = idx;
    updateAlphaDisplay(idx);
    // Mark as learned
    const progress = LS.getProgress();
    const letter = LETTERS_CONTENT.alphabet[idx].letter;
    if (!progress.lettersLearned?.includes(letter)) {
      progress.lettersLearned = [...(progress.lettersLearned || []), letter];
      LS.setProgress(progress);
      document.getElementById(`alpha-btn-${idx}`)?.classList.add('learned');
      if (progress.lettersLearned.length === 26) {
        awardStars(10);
        checkAchievements();
      }
    }
  };

  window.speakCurrentLetter = () => {
    const l = LETTERS_CONTENT.alphabet[lettersState.alphaIndex];
    SFX.pop();
    Speech.speakLetter(l.letter);
    setTimeout(() => Speech.speak(`${l.letter} is for ${l.word}. ${l.phonics}`), 800);
  };
}

function updateAlphaDisplay(idx) {
  const l = LETTERS_CONTENT.alphabet[idx];
  const anim = 'animate-pop-in';

  const letterEl = document.getElementById('alpha-letter');
  const wordEl = document.getElementById('alpha-word');
  const emojiEl = document.getElementById('alpha-emoji');
  const phonicsEl = document.getElementById('alpha-phonics');
  const upperEl = document.getElementById('alpha-upper');
  const lowerEl = document.getElementById('alpha-lower');
  const posEl = document.getElementById('alpha-position');

  if (!letterEl) return;

  [letterEl, wordEl, emojiEl].forEach(el => {
    el.classList.remove(anim);
    void el.offsetWidth; // Force reflow
    el.classList.add(anim);
  });

  letterEl.textContent = l.letter;
  wordEl.textContent = l.word;
  emojiEl.textContent = l.emoji;
  phonicsEl.textContent = l.phonics;
  upperEl.textContent = l.letter.toUpperCase();
  lowerEl.textContent = l.letter.toLowerCase();
  posEl.textContent = `${idx + 1} / 26`;

  // Update strip highlight
  document.querySelectorAll('.alphabet-letter-btn').forEach((btn, i) => {
    btn.style.outline = i === idx ? '3px solid var(--color-primary)' : '';
    btn.style.outlineOffset = '2px';
  });

  // Auto-speak
  const settings = LS.getSettings();
  if (settings.narrationEnabled) {
    Speech.speak(`${l.letter}. ${l.word}`, { rate: 0.75 });
  }
}

// ============================================================
// GAME HEADER & QUESTION LOOP
// ============================================================
function renderLettersHeader(area) {
  const header = document.createElement('div');
  header.id = 'letters-header';
  header.style.marginBottom = 'var(--space-6)';
  header.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-3);">
      <button class="btn btn-ghost btn-sm" onclick="backToLettersMenu()" aria-label="Back">← Back</button>
      <div style="display: flex; gap: var(--space-4);">
        <div style="text-align: center;">
          <div style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600;">Question</div>
          <div id="letters-counter" style="font-size: var(--text-xl); font-weight: 900; color: var(--color-primary);">1 / ${lettersState.total || 10}</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600;">Score</div>
          <div id="letters-score" style="font-size: var(--text-xl); font-weight: 900; color: var(--color-success);">0 ✓</div>
        </div>
      </div>
    </div>
    <div class="progress-bar-wrapper" style="margin-top: var(--space-3);">
      <div class="progress-bar" id="letters-progress-bar" style="width: 0%;"></div>
    </div>
  `;
  area.appendChild(header);
}

function nextLettersQuestion(area) {
  const existing = document.getElementById('letters-question');
  if (existing) existing.remove();

  if (lettersState.current >= (lettersState.total || 10)) {
    endLettersGame(area);
    return;
  }

  const problem = lettersState.problems[lettersState.current];
  const qEl = document.createElement('div');
  qEl.id = 'letters-question';
  qEl.className = 'animate-fade-in-scale';

  // Update progress UI
  const counter = document.getElementById('letters-counter');
  if (counter) counter.textContent = `${lettersState.current + 1} / ${lettersState.total || 10}`;
  const bar = document.getElementById('letters-progress-bar');
  if (bar) bar.style.width = `${(lettersState.current / (lettersState.total || 10)) * 100}%`;

  const type = lettersState.type;
  if (type === 'phonics')      renderPhonicsQuestion(qEl, problem);
  else if (type === 'wordpicture') renderWordPictureQuestion(qEl, problem);
  else if (type === 'missing')     renderMissingLetterQuestion(qEl, problem);
  else if (type === 'sightwords')  renderSightWordQuestion(qEl, problem);
  else if (type === 'cvc')         renderCVCQuestion(qEl, problem);
  else if (type === 'rhyming')     renderRhymingQuestion(qEl, problem);
  else if (type === 'compound')    renderCompoundQuestion(qEl, problem);
  else if (type === 'vocabulary')  renderVocabularyQuestion(qEl, problem);
  else if (type === 'antonyms')    renderAntonymQuestion(qEl, problem);
  else if (type === 'synonyms')    renderSynonymQuestion(qEl, problem);
  else if (type === 'spelling')    renderSpellingQuestion(qEl, problem);
  else if (type === 'sentence')    renderSentenceQuestion(qEl, problem);
  else if (type === 'grammar')     renderGrammarQuestion(qEl, problem);

  area.appendChild(qEl);
  const settings = LS.getSettings();
  if (settings.narrationEnabled) setTimeout(() => speakLetterQuestion(problem), 400);
}

// ============================================================
// EXISTING RENDER FUNCTIONS (preserved exactly)
// ============================================================
function renderPhonicsQuestion(el, problem) {
  const { letter, word, emoji, phonics } = problem;
  const options = shuffleArray([...LETTERS_CONTENT.alphabet].filter(l => l.letter !== letter).slice(0, 3).map(l => l.letter).concat([letter]));

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which letter makes this sound?
      </div>
      <div style="background: var(--gradient-letters); border-radius: var(--radius-3xl); padding: var(--space-8); display: inline-block; cursor: pointer;" onclick="window.SFX_speak('${phonics}')" role="button" aria-label="Hear the sound">
        <div style="font-size: 5rem;">${emoji}</div>
        <div style="font-size: var(--text-2xl); color: white; font-weight: 800; margin-top: var(--space-2);">${word}</div>
        <div style="font-size: var(--text-sm); color: rgba(255,255,255,0.8);">🔊 Tap to hear</div>
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(4, 1fr);">
      ${options.map(o => `
        <button class="game-option" style="font-size: var(--text-3xl); font-weight: 900;" onclick="handleLetterAnswer('${o}', '${letter}')" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderWordPictureQuestion(el, problem) {
  const { word, emoji, options } = problem;
  const scrambledOptions = shuffleArray([...options]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which picture matches <span style="color: var(--color-primary); font-size: var(--text-4xl);">${word}</span>?
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${scrambledOptions.map(o => `
        <button class="game-option" style="font-size: 3.5rem; min-height: 100px;" onclick="handleLetterAnswer('${o}', '${emoji}')" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderMissingLetterQuestion(el, problem) {
  const { word, display, letter } = problem;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const wrongLetters = shuffleArray([...alphabet].filter(l => l !== letter)).slice(0, 3);
  const options = shuffleArray([letter, ...wrongLetters]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Fill in the missing letter!
      </div>
      <div style="font-size: clamp(3rem, 15vw, 6rem); font-weight: 900; letter-spacing: 0.2em; color: var(--theme-text-primary); background: var(--theme-surface); border: 3px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-6); display: inline-block;">
        ${display.split('').map(c => c === '_'
          ? `<span style="color: var(--color-accent-yellow); border-bottom: 4px solid var(--color-accent-yellow);">_</span>`
          : c
        ).join('')}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(4, 1fr);">
      ${options.map(o => `
        <button class="game-option" style="font-size: var(--text-3xl); font-weight: 900;" onclick="handleLetterAnswer('${o}', '${letter}')" aria-label="Letter ${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderSightWordQuestion(el, problem) {
  const { word } = problem;
  const allWords = [...LETTERS_CONTENT.sightWords.level1, ...LETTERS_CONTENT.sightWords.level2];
  const wrongWords = shuffleArray(allWords.filter(w => w !== word)).slice(0, 3);
  const options = shuffleArray([word, ...wrongWords]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Read this word!
      </div>
      <div style="font-size: clamp(3.5rem, 18vw, 8rem); font-weight: 900; color: var(--color-primary); background: var(--theme-surface); border: 3px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-8); display: inline-block; cursor: pointer; min-width: 200px;" onclick="window.SFX_speak('${word}')" role="button" aria-label="Tap to hear the word ${word}">
        ${word}
        <div style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600; margin-top: var(--space-2);">🔊 Tap to hear</div>
      </div>
    </div>
    <div style="font-size: var(--text-xl); text-align: center; margin-bottom: var(--space-4); color: var(--theme-text-secondary);">
      Which card shows this word?
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${options.map(o => `
        <button class="game-option" style="font-size: var(--text-2xl); font-weight: 900;" onclick="handleLetterAnswer('${o}', '${word}')" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

// ============================================================
// NEW RENDER FUNCTIONS
// ============================================================

function renderCVCQuestion(el, problem) {
  const { word, emoji, missing, answer, choices } = problem;
  const opts = shuffleArray([...choices]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which letter fills the blank?
      </div>
      <div style="font-size: 5rem; margin-bottom: var(--space-3);">${emoji}</div>
      <div style="font-size: clamp(2.5rem, 12vw, 5rem); font-weight: 900; letter-spacing: 0.15em; color: var(--theme-text-primary); background: var(--theme-surface); border: 3px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4) var(--space-6); display: inline-block; margin-bottom: var(--space-2);">
        ${missing.split('').map(c => c === '_'
          ? `<span style="color: var(--color-accent-yellow); border-bottom: 4px solid var(--color-accent-yellow); min-width: 1ch; display: inline-block;">_</span>`
          : c
        ).join('')}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(4, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-3xl); font-weight: 900;" onclick="handleLetterAnswer('${o}', '${answer}')" aria-label="Letter ${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderRhymingQuestion(el, problem) {
  const { word, emoji, answer, choices } = problem;
  const opts = shuffleArray([...choices]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which word rhymes with <span style="color: var(--color-primary);">${word}</span>?
      </div>
      <div style="font-size: 5rem; margin-bottom: var(--space-2);">${emoji}</div>
      <div style="font-size: clamp(2.5rem, 12vw, 5rem); font-weight: 900; color: var(--color-primary); margin-bottom: var(--space-2);">${word}</div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-2xl); font-weight: 900;" onclick="handleLetterAnswer('${o}', '${answer}')" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderCompoundQuestion(el, problem) {
  const { word1, word2, combined, emoji } = problem;
  // Generate distractors from other compound words in the pool
  const pool = lettersState.fullPool || [];
  const distractors = shuffleArray(
    pool.filter(p => p.combined !== combined).map(p => p.combined)
  ).slice(0, 3);
  const opts = shuffleArray([combined, ...distractors]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        What word do they make together?
      </div>
      <div style="display: flex; align-items: center; justify-content: center; gap: var(--space-4); flex-wrap: wrap; margin-bottom: var(--space-4);">
        <div style="font-size: clamp(1.8rem, 8vw, 3rem); font-weight: 900; background: var(--color-primary); color: white; border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-5);">${word1}</div>
        <div style="font-size: 2rem; font-weight: 900; color: var(--theme-text-muted);">+</div>
        <div style="font-size: clamp(1.8rem, 8vw, 3rem); font-weight: 900; background: var(--color-secondary); color: white; border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-5);">${word2}</div>
        <div style="font-size: 2rem; font-weight: 900; color: var(--theme-text-muted);">=</div>
        <div style="font-size: clamp(1.8rem, 8vw, 3rem); font-weight: 900; background: var(--theme-surface); border: 3px dashed var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-5);">?</div>
      </div>
      <div style="font-size: 4rem;">${emoji}</div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-xl); font-weight: 900;" onclick="handleLetterAnswer('${o}', '${combined}')" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderVocabularyQuestion(el, problem) {
  const { word, definition, choices, answer, emoji } = problem;
  const opts = shuffleArray([...choices]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-3);">
        What does this word mean?
      </div>
      ${emoji ? `<div style="font-size: 4rem; margin-bottom: var(--space-2);">${emoji}</div>` : ''}
      <div style="font-size: clamp(2rem, 10vw, 4rem); font-weight: 900; color: var(--color-primary); margin-bottom: var(--space-3);">${word}</div>
      <div style="font-size: var(--text-lg); color: var(--theme-text-secondary); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-xl); padding: var(--space-3) var(--space-5); display: inline-block; max-width: 500px;">
        ${definition}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-base); font-weight: 700;"
          data-c="${String(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" data-a="${String(answer).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
          onclick="handleLetterAnswer(this.dataset.c,this.dataset.a)" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderAntonymQuestion(el, problem) {
  const { word, answer, choices } = problem;
  const opts = shuffleArray([...choices]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        What is the <span style="color: var(--color-accent-red);">OPPOSITE</span> of...
      </div>
      <div style="font-size: clamp(2.5rem, 12vw, 5rem); font-weight: 900; color: var(--color-primary); background: var(--theme-surface); border: 3px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4) var(--space-8); display: inline-block;">
        ${word}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-xl); font-weight: 900;"
          data-c="${String(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" data-a="${String(answer).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
          onclick="handleLetterAnswer(this.dataset.c,this.dataset.a)" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderSynonymQuestion(el, problem) {
  const { word, answer, choices } = problem;
  const opts = shuffleArray([...choices]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which word means the <span style="color: var(--color-accent-green);">SAME</span> as...
      </div>
      <div style="font-size: clamp(2.5rem, 12vw, 5rem); font-weight: 900; color: var(--color-primary); background: var(--theme-surface); border: 3px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4) var(--space-8); display: inline-block;">
        ${word}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-xl); font-weight: 900;"
          data-c="${String(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" data-a="${String(answer).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
          onclick="handleLetterAnswer(this.dataset.c,this.dataset.a)" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderSpellingQuestion(el, problem) {
  const { q, answer, choices } = problem;
  const opts = shuffleArray([...choices]);

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which spelling is correct?
      </div>
      <div style="font-size: var(--text-xl); color: var(--theme-text-secondary); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-xl); padding: var(--space-3) var(--space-6); display: inline-block; margin-bottom: var(--space-2);">
        ${q}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-xl); font-weight: 900; font-family: monospace;"
          data-c="${String(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" data-a="${String(answer).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
          onclick="handleLetterAnswer(this.dataset.c,this.dataset.a)" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderSentenceQuestion(el, problem) {
  const { sentence, missing, choices } = problem;
  const opts = shuffleArray([...choices]);
  // Show sentence with blank
  const displayed = sentence.replace(missing, '<span style="color:var(--color-accent-yellow);border-bottom:3px solid var(--color-accent-yellow);padding:0 4px;font-weight:900;">___</span>');

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Which word completes the sentence?
      </div>
      <div style="font-size: clamp(1.2rem, 5vw, 1.8rem); font-weight: 700; color: var(--theme-text-primary); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-5) var(--space-6); line-height: 1.6; max-width: 500px; margin: 0 auto;">
        ${displayed}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-xl); font-weight: 900;"
          data-c="${String(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" data-a="${String(missing).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
          onclick="handleLetterAnswer(this.dataset.c,this.dataset.a)" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

function renderGrammarQuestion(el, problem) {
  const { q, answer, choices, grammarType } = problem;
  const opts = shuffleArray([...choices]);

  const badgeColors = {
    NOUN:      '#4D96FF',
    VERB:      '#6BCB77',
    ADJECTIVE: '#FF8C00',
    ADVERB:    '#C77DFF',
  };
  const badgeColor = badgeColors[grammarType?.toUpperCase()] || 'var(--color-primary)';

  el.innerHTML = `
    <div style="text-align: center; margin-bottom: var(--space-6);">
      ${grammarType ? `
        <div style="margin-bottom: var(--space-3);">
          <span style="background:${badgeColor}22;color:${badgeColor};border:2px solid ${badgeColor};border-radius:999px;padding:4px 16px;font-size:var(--text-sm);font-weight:900;text-transform:uppercase;letter-spacing:0.08em;">${grammarType}</span>
        </div>` : ''}
      <div style="font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-4);">
        Choose the correct answer
      </div>
      <div style="font-size: clamp(1.1rem, 4.5vw, 1.6rem); font-weight: 700; color: var(--theme-text-primary); background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-5) var(--space-6); line-height: 1.6; max-width: 520px; margin: 0 auto;">
        ${q}
      </div>
    </div>
    <div class="game-options" style="grid-template-columns: repeat(2, 1fr);">
      ${opts.map(o => `
        <button class="game-option" style="font-size: var(--text-lg); font-weight: 800;"
          data-c="${String(o).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" data-a="${String(answer).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
          onclick="handleLetterAnswer(this.dataset.c,this.dataset.a)" aria-label="${o}">
          ${o}
        </button>
      `).join('')}
    </div>
  `;
}

// ============================================================
// ANSWER HANDLER (preserved exactly)
// ============================================================
window.handleLetterAnswer = function(selected, correct) {
  const isCorrect = selected === correct;
  const buttons = document.querySelectorAll('#screen-letters .game-option');

  buttons.forEach(btn => { btn.classList.add('disabled'); btn.onclick = null; });

  if (isCorrect) {
    SFX.correct();
    lettersState.correct++;
    buttons.forEach(btn => {
      if (btn.textContent.trim() === correct || btn.getAttribute('aria-label') === correct) {
        btn.classList.add('correct');
      }
    });
    showToast('🌟 Correct! Well done!', 'success', 1500);
  } else {
    SFX.wrong();
    buttons.forEach(btn => {
      const v = btn.textContent.trim();
      const l = btn.getAttribute('aria-label');
      if (v === correct || l === correct) btn.classList.add('correct');
      else if (v === selected || l === selected) btn.classList.add('wrong');
    });
    showToast(`The answer is "${correct}"`, '', 2000);
  }

  const score = document.getElementById('letters-score');
  if (score) score.textContent = `${lettersState.correct} ✓`;

  lettersState.current++;
  setTimeout(() => nextLettersQuestion(document.getElementById('letters-game-area')), isCorrect ? 1200 : 2000);
};

// ============================================================
// NAVIGATION HELPERS (preserved exactly)
// ============================================================
window.backToLettersMenu = function() {
  SFX.tap();
  document.getElementById('letters-menu').classList.remove('hidden');
  const area = document.getElementById('letters-game-area');
  area.classList.add('hidden');
  area.innerHTML = '';
};

window.SFX_speak = function(text) {
  SFX.pop();
  Speech.speak(text, { rate: 0.7 });
};

// ============================================================
// END GAME (preserved exactly)
// ============================================================
function endLettersGame(area) {
  const { correct, total, type } = lettersState;
  const t = total || 10;
  const pct = Math.round((correct / t) * 100);
  const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;

  const progress = LS.getProgress();
  LS.updateProgress({ letterGames: (progress.letterGames || 0) + 1 });
  awardStars(stars);
  checkAchievements();
  IDB.logSession('letters', Date.now() - lettersState.startTime, pct, { type });

  const existing = document.getElementById('letters-question');
  if (existing) existing.remove();

  const endEl = document.createElement('div');
  endEl.id = 'letters-question';
  endEl.className = 'animate-fade-in-scale';
  endEl.innerHTML = `
    <div style="text-align: center; padding: var(--space-8);">
      <div style="font-size: 5rem; margin-bottom: var(--space-4); animation: tada 0.8s ease, float 3s ease-in-out 0.8s infinite;">
        ${pct >= 90 ? '🏆' : pct >= 60 ? '⭐' : '💪'}
      </div>
      <h2 style="font-size: var(--text-4xl); font-weight: 900; margin-bottom: var(--space-2);">
        ${pct >= 90 ? 'BRILLIANT!' : pct >= 60 ? 'Well Done!' : 'Keep Trying!'}
      </h2>
      <p style="font-size: var(--text-xl); color: var(--theme-text-secondary); margin-bottom: var(--space-6);">
        You got <strong>${correct}</strong> out of <strong>${t}</strong> correct!
      </p>
      <div style="display: flex; justify-content: center; gap: var(--space-2); margin-bottom: var(--space-6);">
        ${Array.from({ length: 3 }, (_, i) => `<span style="font-size: 2.5rem; animation: starPop 0.5s ${i * 0.2}s cubic-bezier(0.34, 1.56, 0.64, 1) backwards; display: inline-block; filter: ${i < stars ? 'none' : 'grayscale(1) opacity(0.3)'};">⭐</span>`).join('')}
      </div>
      <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-primary btn-lg" onclick="startLettersGame('${type}')">Play Again! 🔄</button>
        <button class="btn btn-outline btn-lg" onclick="backToLettersMenu()">More Games 🎮</button>
      </div>
    </div>
  `;

  area.appendChild(endEl);
  if (pct >= 60) Confetti.launch(pct >= 90 ? 80 : 40);
  Speech.speak(pct >= 90 ? 'Brilliant! You are a reading star!'
    : pct >= 60 ? 'Great job! You are learning so well!'
    : 'Good try! Keep practicing!');
}

// ============================================================
// NARRATION (extended with new types)
// ============================================================
function speakLetterQuestion(problem) {
  const type = lettersState.type;
  if (type === 'phonics') {
    Speech.speak(`What letter makes the sound in ${problem.word}?`);
  } else if (type === 'wordpicture') {
    Speech.speakWord(problem.word);
  } else if (type === 'missing') {
    Speech.speak(`Fill in the missing letter. The word is ${problem.word}`);
  } else if (type === 'sightwords') {
    Speech.speakWord(problem.word);
  } else if (type === 'cvc') {
    Speech.speak(`Which letter fills the blank? The word is ${problem.word}`);
  } else if (type === 'rhyming') {
    Speech.speak(`Which word rhymes with ${problem.word}?`);
  } else if (type === 'compound') {
    Speech.speak(`${problem.word1} and ${problem.word2}. What word do they make?`);
  } else if (type === 'vocabulary') {
    Speech.speak(`What does the word ${problem.word} mean?`);
  } else if (type === 'antonyms') {
    Speech.speak(`What is the opposite of ${problem.word}?`);
  } else if (type === 'synonyms') {
    Speech.speak(`Which word means the same as ${problem.word}?`);
  } else if (type === 'spelling') {
    Speech.speak(problem.q);
  } else if (type === 'sentence') {
    Speech.speak(`Which word completes the sentence? ${problem.sentence}`);
  } else if (type === 'grammar') {
    Speech.speak(problem.q);
  }
}

// ============================================================
// UTILITIES
// ============================================================
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============================================================
// PHONICS BLENDING GAME (preserved exactly)
// ============================================================
function renderBlendingGame(area) {
  const blends = shuffleArray([...PHONICS_CONTENT.blends]);
  let idx = 0, correct = 0, revealed = false;

  const render = () => {
    if (idx >= blends.length) {
      const pct = Math.round((correct / blends.length) * 100);
      const stars = pct >= 90 ? 3 : pct >= 60 ? 2 : 1;
      awardStars(stars);
      const p = LS.getProgress();
      LS.updateProgress({ phonicsGames: (p.phonicsGames || 0) + blends.length, letterGames: (p.letterGames || 0) + 1 });
      checkAchievements();
      if (pct >= 60) Confetti.launch(50);
      area.innerHTML = `
        <div style="text-align:center; padding: var(--space-8);" class="animate-pop-in">
          <div style="font-size:4rem;">${pct >= 80 ? '🏆' : '⭐'}</div>
          <h3 style="font-size:var(--text-2xl);font-weight:900;margin:var(--space-4) 0;">Brilliant Blender!</h3>
          <p>${correct} / ${blends.length} words correct!</p>
          <div style="display:flex;gap:var(--space-3);justify-content:center;margin-top:var(--space-6);flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="window.startLettersGame('blending')">Play Again 🔄</button>
            <button class="btn btn-outline" onclick="backToLettersMenu()">Back</button>
          </div>
        </div>`;
      return;
    }

    const blend = blends[idx];
    revealed = false;
    area.innerHTML = `
      <div style="text-align:center;" class="animate-fade-in-scale">
        <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-5);">
          <button class="btn btn-ghost btn-sm" onclick="backToLettersMenu()">← Back</button>
          <span style="color:var(--theme-text-muted);font-size:var(--text-sm);">${idx + 1} / ${blends.length}</span>
        </div>
        <div style="font-size:var(--text-xl);font-weight:800;margin-bottom:var(--space-6);">Join the sounds to make a word!</div>
        <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-4);margin-bottom:var(--space-6);">
          <div style="font-size:clamp(3rem,14vw,6rem);font-weight:900;background:var(--color-primary);color:white;border-radius:var(--radius-2xl);padding:var(--space-4) var(--space-6);min-width:80px;text-align:center;">${blend.start}</div>
          <div style="font-size:3rem;font-weight:900;color:var(--theme-text-muted);">+</div>
          <div style="font-size:clamp(3rem,14vw,6rem);font-weight:900;background:var(--color-secondary);color:white;border-radius:var(--radius-2xl);padding:var(--space-4) var(--space-6);min-width:80px;text-align:center;">${blend.end}</div>
          <div style="font-size:3rem;font-weight:900;color:var(--theme-text-muted);">=</div>
          <div id="blend-result" style="font-size:clamp(3rem,14vw,6rem);font-weight:900;background:var(--theme-surface);border:4px dashed var(--theme-border);border-radius:var(--radius-2xl);padding:var(--space-4) var(--space-6);min-width:80px;text-align:center;">?</div>
        </div>
        <div style="font-size:4rem;margin-bottom:var(--space-4);">${blend.emoji}</div>
        <div style="display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary btn-lg" id="blend-reveal-btn" onclick="revealBlend()">🔊 Blend It!</button>
          <button class="btn btn-outline btn-lg" id="blend-next-btn" style="display:none;" onclick="nextBlend()">Next →</button>
        </div>
      </div>`;

    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      setTimeout(() => Speech.speak(`${blend.start}... ${blend.end}... What word do they make?`), 400);
    }
  };

  window.revealBlend = () => {
    if (revealed) return;
    revealed = true;
    const blend = blends[idx];
    SFX.correct();
    correct++;
    const result = document.getElementById('blend-result');
    if (result) {
      result.textContent = blend.word;
      result.style.background = 'rgba(106,203,119,0.15)';
      result.style.borderColor = 'var(--color-success)';
      result.style.borderStyle = 'solid';
    }
    document.getElementById('blend-reveal-btn').style.display = 'none';
    document.getElementById('blend-next-btn').style.display = 'inline-flex';
    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      Speech.speak(`${blend.start} and ${blend.end} make... ${blend.word}! ${blend.word}!`);
    }
  };

  window.nextBlend = () => { idx++; SFX.tap(); render(); };

  area.innerHTML = '';
  render();
}

// ============================================================
// NURSERY RHYMES MODE (preserved exactly)
// ============================================================
function renderRhymesMode(area) {
  const rhymes = RHYMES_CONTENT;
  let rhymeIdx = 0;

  const render = () => {
    const rhyme = rhymes[rhymeIdx];
    area.innerHTML = `
      <div class="animate-fade-in" style="max-width: 600px; margin: 0 auto;">
        <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-5);">
          <button class="btn btn-ghost btn-sm" onclick="backToLettersMenu()">← Back</button>
          <h2 style="font-size:var(--text-xl);font-weight:900;flex:1;">${rhyme.emoji} ${rhyme.title}</h2>
          <span style="color:var(--theme-text-muted);font-size:var(--text-sm);">${rhymeIdx + 1}/${rhymes.length}</span>
        </div>

        <div class="card" style="margin-bottom:var(--space-5);">
          <div style="display:flex;flex-direction:column;gap:var(--space-4);">
            ${rhyme.lines.map((line, li) => `
              <div class="rhyme-line animate-fade-in-up" style="animation-delay:${li * 0.1}s; font-size:clamp(1.1rem,4vw,1.5rem); line-height:1.6; color:var(--theme-text-primary);">
                ${line.highlight
                  ? line.text.split(' ').map(w =>
                      line.highlight.some(h => w.toLowerCase().includes(h.toLowerCase()))
                        ? `<span style="background:var(--color-accent-yellow)33;border-bottom:3px solid var(--color-accent-yellow);border-radius:4px;padding:0 2px;">${w}</span>`
                        : w
                    ).join(' ')
                  : line.text
                }
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap;margin-bottom:var(--space-4);">
          <button class="btn btn-primary" onclick="readRhymeAloud(${rhymeIdx})">🔊 Read Aloud</button>
          ${rhymeIdx > 0 ? `<button class="btn btn-outline" onclick="goToRhyme(${rhymeIdx - 1})">← Prev</button>` : ''}
          ${rhymeIdx < rhymes.length - 1
            ? `<button class="btn btn-primary" onclick="goToRhyme(${rhymeIdx + 1})">Next →</button>`
            : `<button class="btn btn-primary" onclick="finishRhymes()">Finish! 🎉</button>`}
        </div>

        <div style="display:flex;gap:var(--space-2);justify-content:center;flex-wrap:wrap;">
          ${rhymes.map((r, i) => `<button style="font-size:1.5rem;padding:var(--space-1);border-radius:50%;border:2px solid ${i === rhymeIdx ? 'var(--color-primary)' : 'var(--theme-border)'};background:var(--theme-surface);cursor:pointer;" onclick="goToRhyme(${i})" aria-label="${r.title}">${r.emoji}</button>`).join('')}
        </div>
      </div>`;

    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      setTimeout(() => Speech.speak(rhyme.title), 300);
    }
  };

  window.goToRhyme = (i) => { rhymeIdx = i; SFX.pageFlip(); render(); };

  window.readRhymeAloud = (i) => {
    const rhyme = rhymes[i];
    const fullText = rhyme.lines.map(l => l.text).join('. ');
    SFX.tap();
    Speech.speak(fullText, { rate: 0.8 });
  };

  window.finishRhymes = () => {
    const p = LS.getProgress();
    LS.updateProgress({ rhymesRead: Math.max(p.rhymesRead || 0, rhymes.length), letterGames: (p.letterGames || 0) + 1 });
    awardStars(3);
    checkAchievements();
    Confetti.launch(60);
    showToast('🎵 You read all the rhymes! Amazing!', 'success', 3000);
    setTimeout(() => backToLettersMenu(), 2000);
  };

  render();
}
