/**
 * Akshara Extras & Explore Module
 * Shapes, Colors, Animals, Memory Match, Emotional Intelligence
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, checkAchievements, Confetti } from '../core/rewards.js';
import { EXTRAS_CONTENT } from '../../data/content.js';
import { STICKERS } from '../../data/content-additions.js';

export function renderExtras(router, params = {}) {
  const screen = document.getElementById('screen-extras');

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="window.akshara.router.navigate('home')" aria-label="Go back home">←</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">🌈</span>
          <div>
            <div class="section-title">Explore!</div>
            <div class="section-subtitle">Colors, Shapes, Animals & more!</div>
          </div>
        </div>
      </div>

      <div id="extras-menu">
        <div class="grid gap-4 animate-fade-in-up" style="grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));">

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-accent-pink);" onclick="openExtrasGame('colors')" aria-label="Colors game">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">🎨</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Colors</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Learn all colors!</div>
          </button>

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-accent-blue);" onclick="openExtrasGame('shapes')" aria-label="Shapes game">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">⭕🔺</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Shapes</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Circles, squares...</div>
          </button>

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-accent-green);" onclick="openExtrasGame('animals')" aria-label="Animals game">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">🦁</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Animals</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Fun animal facts!</div>
          </button>

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-accent-yellow);" onclick="openExtrasGame('memory')" aria-label="Memory match game">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">🧠</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Memory Match</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Find the pairs!</div>
          </button>

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-primary);" onclick="openExtrasGame('emotions')" aria-label="Emotions game">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">😊😢</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Feelings</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">How do you feel?</div>
          </button>

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-accent-purple);" onclick="openExtrasGame('stickers')" aria-label="My sticker book">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">🎨</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Sticker Book</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Collect them all!</div>
          </button>

          <button class="card press-effect hover-lift text-center" style="cursor:pointer; border: 2px solid var(--color-accent-blue);" onclick="window.akshara.router.navigate('drawing')" aria-label="Colouring book">
            <div style="font-size: 3rem; margin-bottom: var(--space-2);">🖌️</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Colour & Paint</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">100+ pictures!</div>
          </button>

        </div>
      </div>

      <div id="extras-game-area" class="hidden"></div>
    </div>
  `;

  window.openExtrasGame = (type) => {
    SFX.tap();
    document.getElementById('extras-menu').classList.add('hidden');
    const area = document.getElementById('extras-game-area');
    area.classList.remove('hidden');
    area.innerHTML = '';
    renderExtrasBackButton(area);

    if (type === 'colors') renderColorsGame(area);
    else if (type === 'shapes') renderShapesGame(area);
    else if (type === 'animals') renderAnimalsGame(area);
    else if (type === 'memory') renderMemoryGame(area);
    else if (type === 'emotions') renderEmotionsGame(area);
    else if (type === 'stickers') renderStickerBook(area);
  };
}

function renderExtrasBackButton(area) {
  const btn = document.createElement('div');
  btn.style.marginBottom = 'var(--space-4)';
  btn.innerHTML = `<button class="btn btn-ghost btn-sm" onclick="backToExtrasMenu()" aria-label="Back to explore menu">← Back</button>`;
  area.appendChild(btn);
}

window.backToExtrasMenu = function() {
  SFX.tap();
  document.getElementById('extras-menu').classList.remove('hidden');
  const area = document.getElementById('extras-game-area');
  area.classList.add('hidden');
  area.innerHTML = '';
};

// ============================================================
// COLORS GAME
// ============================================================
function renderColorsGame(area) {
  let currentIdx = 0;
  const colors = EXTRAS_CONTENT.colors;

  const gameEl = document.createElement('div');
  gameEl.id = 'colors-game';
  gameEl.className = 'animate-fade-in';

  const render = () => {
    const c = colors[currentIdx];
    gameEl.innerHTML = `
      <div style="text-align: center;">
        <h2 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: var(--space-4);">🎨 Learn Colors!</h2>

        <div style="background: ${c.hex}; border-radius: var(--radius-3xl); padding: var(--space-8); margin-bottom: var(--space-4); cursor: pointer; box-shadow: 0 8px 30px ${c.hex}66;"
          onclick="window.SFX_speak && window.SFX_speak('${c.name}')"
          role="button" aria-label="This color is ${c.name}, tap to hear">
          <div style="font-size: 5rem;">${c.emoji}</div>
          <div style="font-size: var(--text-4xl); font-weight: 900; color: white; text-shadow: 0 2px 8px rgba(0,0,0,0.4); margin-top: var(--space-3);">${c.name}</div>
          <div style="font-size: var(--text-sm); color: rgba(255,255,255,0.85); margin-top: var(--space-2);">🔊 Tap to hear!</div>
        </div>

        <div style="background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4); margin-bottom: var(--space-4); text-align: left;">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🌍 Found in nature:</div>
          ${c.examples.map(ex => `<span style="display:inline-block;background:${c.hex}22;border:1px solid ${c.hex}66;border-radius:999px;padding:4px 12px;font-weight:600;font-size:var(--text-sm);margin:2px;">${ex}</span>`).join('')}
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-3);">
          <button class="btn btn-outline" onclick="changeColor(-1)" ${currentIdx === 0 ? 'disabled' : ''}>← Prev</button>
          <span style="color: var(--theme-text-muted); font-weight: 600;">${currentIdx + 1} / ${colors.length}</span>
          <button class="btn btn-primary" onclick="changeColor(1)" ${currentIdx === colors.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>

        <div style="display: flex; gap: var(--space-2); justify-content: center; margin-top: var(--space-4); flex-wrap: wrap;">
          ${colors.map((col, i) => `
            <button style="width:36px;height:36px;border-radius:50%;background:${col.hex};border:3px solid ${i === currentIdx ? 'var(--theme-text-primary)' : 'transparent'};cursor:pointer;transition:transform 0.2s;" onclick="jumpToColor(${i})" aria-label="${col.name}"></button>
          `).join('')}
        </div>
      </div>
    `;

    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      setTimeout(() => Speech.speak(`${c.name}! ${c.name} looks like ${c.examples[0]}.`), 400);
    }
  };

  window.changeColor = (dir) => {
    const newIdx = currentIdx + dir;
    if (newIdx < 0 || newIdx >= colors.length) return;
    currentIdx = newIdx;
    SFX.tap();
    if (newIdx === colors.length - 1) {
      awardStars(2);
      showToast('🎨 You learned all the colors! Amazing!', 'success', 3000);
      const progress = LS.getProgress();
      LS.updateProgress({ completedColors: true });
      checkAchievements();
    }
    render();
  };

  window.jumpToColor = (idx) => {
    currentIdx = idx;
    SFX.pop();
    render();
  };

  area.appendChild(gameEl);
  render();
}

// ============================================================
// SHAPES GAME
// ============================================================
function renderShapesGame(area) {
  const shapes = EXTRAS_CONTENT.shapes;
  let state = { current: 0, mode: 'learn' }; // 'learn' or 'quiz'

  const gameEl = document.createElement('div');
  gameEl.id = 'shapes-game';
  gameEl.className = 'animate-fade-in';

  const render = () => {
    const s = shapes[state.current];
    gameEl.innerHTML = `
      <div style="text-align: center;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-4);">
          <h2 style="font-size: var(--text-2xl); font-weight: 900;">⭕ Learn Shapes!</h2>
          <button class="btn btn-outline btn-sm" onclick="startShapesQuiz()">Take Quiz! 🎯</button>
        </div>

        <div style="background: ${s.color}22; border: 4px solid ${s.color}; border-radius: var(--radius-3xl); padding: var(--space-8); margin-bottom: var(--space-4); cursor: pointer;" onclick="window.SFX_speak && window.SFX_speak('${s.name}')" role="button" aria-label="${s.name}">
          <div style="font-size: 6rem;">${s.emoji}</div>
          <div style="font-size: var(--text-4xl); font-weight: 900; color: ${s.color}; margin-top: var(--space-3);">${s.name}</div>
          <div style="font-size: var(--text-lg); color: var(--theme-text-secondary); margin-top: var(--space-2);">${s.description}</div>
        </div>

        <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4);">
          <button class="btn btn-outline" onclick="changeShape(-1)" ${state.current === 0 ? 'disabled' : ''}>← Prev</button>
          <span style="color: var(--theme-text-muted); font-weight: 600;">${state.current + 1} / ${shapes.length}</span>
          <button class="btn btn-primary" onclick="changeShape(1)" ${state.current === shapes.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>

        <div style="display: flex; gap: var(--space-2); justify-content: center; flex-wrap: wrap;">
          ${shapes.map((sh, i) => `
            <button style="font-size: 1.8rem; width: 48px; height: 48px; border-radius: var(--radius-xl); border: 2px solid ${i === state.current ? sh.color : 'var(--theme-border)'}; background: ${i === state.current ? sh.color + '22' : 'var(--theme-surface)'}; cursor: pointer;" onclick="jumpToShape(${i})" aria-label="${sh.name}">
              ${sh.emoji}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      setTimeout(() => Speech.speak(`${s.name}. ${s.description}`), 400);
    }
  };

  window.changeShape = (dir) => {
    const newIdx = state.current + dir;
    if (newIdx < 0 || newIdx >= shapes.length) return;
    state.current = newIdx;
    SFX.tap();
    render();
  };

  window.jumpToShape = (idx) => {
    state.current = idx;
    SFX.pop();
    render();
  };

  window.startShapesQuiz = () => {
    const problems = shuffleArray([...shapes]).slice(0, 6);
    let qIdx = 0, correct = 0;

    const renderQ = () => {
      if (qIdx >= problems.length) {
        const pct = Math.round((correct / problems.length) * 100);
        awardStars(pct >= 80 ? 3 : pct >= 50 ? 2 : 1);
        if (pct >= 50) Confetti.launch(40);
        gameEl.innerHTML = `
          <div style="text-align: center; padding: var(--space-8);">
            <div style="font-size: 4rem;">${pct >= 80 ? '🏆' : '⭐'}</div>
            <h3 style="font-size: var(--text-2xl); font-weight: 900; margin: var(--space-4) 0;">${pct >= 80 ? 'Shape Expert!' : 'Nice Try!'}</h3>
            <p>${correct} / ${problems.length} correct</p>
            <div style="margin-top: var(--space-6); display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" onclick="openExtrasGame('shapes')">Play Again</button>
              <button class="btn btn-outline" onclick="backToExtrasMenu()">Back</button>
            </div>
          </div>
        `;
        return;
      }

      const shape = problems[qIdx];
      const opts = shuffleArray([shape, ...shuffleArray(shapes.filter(s => s.name !== shape.name)).slice(0, 3)]);

      gameEl.innerHTML = `
        <div style="text-align: center;" class="animate-fade-in-scale">
          <div style="font-size: var(--text-xl); font-weight: 800; margin-bottom: var(--space-4);">What shape is this?</div>
          <div style="font-size: 6rem; margin-bottom: var(--space-6);">${shape.emoji}</div>
          <div class="game-options" style="grid-template-columns: repeat(2, 1fr); max-width: 400px; margin: 0 auto;">
            ${opts.map(o => `
              <button class="game-option" onclick="handleShapeAnswer('${o.name}', '${shape.name}')" aria-label="${o.name}">
                ${o.emoji} ${o.name}
              </button>
            `).join('')}
          </div>
          <div style="margin-top: var(--space-4); color: var(--theme-text-muted);">Question ${qIdx + 1} / ${problems.length}</div>
        </div>
      `;
    };

    window.handleShapeAnswer = (selected, correct_name) => {
      const isCorrect = selected === correct_name;
      if (isCorrect) { SFX.correct(); correct++; showToast('🌟 Correct!', 'success', 1200); }
      else { SFX.wrong(); showToast(`It's a ${correct_name}!`, '', 1500); }
      qIdx++;
      const delay = isCorrect ? 1200 : 1800;
      setTimeout(renderQ, delay);
    };

    renderQ();
  };

  area.appendChild(gameEl);
  render();
}

// ============================================================
// ANIMALS GAME
// ============================================================
function renderAnimalsGame(area) {
  const animals = EXTRAS_CONTENT.animals;
  let current = 0;

  const gameEl = document.createElement('div');
  gameEl.id = 'animals-game';
  gameEl.className = 'animate-fade-in';

  const render = () => {
    const a = animals[current];
    gameEl.innerHTML = `
      <div style="text-align: center;">
        <h2 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: var(--space-4);">🦁 Animal World!</h2>
        <div style="background: var(--gradient-extras); border-radius: var(--radius-3xl); padding: var(--space-8); margin-bottom: var(--space-4); cursor: pointer;" onclick="makeAnimalSound('${a.sound}')" role="button" aria-label="${a.name}. Tap to hear its sound">
          <div style="font-size: 7rem; animation: float 3s ease-in-out infinite;">${a.emoji}</div>
          <div style="font-size: var(--text-4xl); font-weight: 900; color: white; margin-top: var(--space-3);">${a.name}</div>
          <div style="font-size: var(--text-2xl); color: rgba(255,255,255,0.9); margin-top: var(--space-1);">"${a.sound}"</div>
          <div style="font-size: var(--text-sm); color: rgba(255,255,255,0.7);">🔊 Tap to hear!</div>
        </div>
        <div style="background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4); margin-bottom: var(--space-4); text-align: left;">
          <div style="display: flex; gap: var(--space-3); margin-bottom: var(--space-2);">
            <span style="background: var(--color-accent-green); color: white; padding: 2px 10px; border-radius: 999px; font-size: var(--text-xs); font-weight: 700;">🏡 ${a.habitat}</span>
          </div>
          <div style="font-size: var(--text-lg); font-weight: 700; color: var(--color-accent-green); margin-bottom: var(--space-1);">🌟 Fun Fact!</div>
          <div style="font-size: var(--text-base); color: var(--theme-text-secondary);">${a.fact}</div>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-3);">
          <button class="btn btn-outline" onclick="changeAnimal(-1)" ${current === 0 ? 'disabled' : ''}>← Prev</button>
          <span style="color: var(--theme-text-muted); font-weight: 600;">${current + 1} / ${animals.length}</span>
          <button class="btn btn-primary" onclick="changeAnimal(1)" ${current === animals.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
      </div>
    `;

    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      setTimeout(() => Speech.speak(`${a.name}! The ${a.name} says ${a.sound}. Fun fact: ${a.fact}`), 400);
    }
  };

  window.changeAnimal = (dir) => {
    const newIdx = current + dir;
    if (newIdx < 0 || newIdx >= animals.length) return;
    current = newIdx;
    SFX.tap();
    render();
  };

  window.makeAnimalSound = (sound) => {
    SFX.pop();
    Speech.speak(sound, { pitch: 1.3, rate: 0.7 });
  };

  area.appendChild(gameEl);
  render();
}

// ============================================================
// MEMORY MATCH GAME
// ============================================================
function renderMemoryGame(area) {
  const deck = shuffleArray([...EXTRAS_CONTENT.memoryPairs[Math.floor(Math.random() * EXTRAS_CONTENT.memoryPairs.length)]]);
  let state = {
    flipped: [],
    matched: [],
    moves: 0,
    startTime: Date.now(),
    locked: false
  };

  const gameEl = document.createElement('div');
  gameEl.id = 'memory-game';
  gameEl.className = 'animate-fade-in';

  const render = () => {
    const cols = window.innerWidth < 500 ? 4 : 4;
    gameEl.innerHTML = `
      <div style="text-align: center;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-4);">
          <h2 style="font-size: var(--text-2xl); font-weight: 900;">🧠 Memory Match!</h2>
          <div>
            <span style="font-weight: 700; color: var(--color-primary);">${state.matched.length / 2} / ${deck.length / 2}</span>
            <span style="color: var(--theme-text-muted); font-size: var(--text-sm);"> pairs</span>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(${cols}, 1fr); gap: var(--space-2); max-width: 400px; margin: 0 auto;">
          ${deck.map((emoji, i) => `
            <button
              class="memory-card press-effect"
              data-idx="${i}"
              aria-label="${state.matched.includes(i) ? emoji : 'face down card'}"
              style="aspect-ratio: 1; font-size: 1.8rem; border-radius: var(--radius-xl); border: 3px solid ${state.matched.includes(i) ? 'var(--color-success)' : state.flipped.includes(i) ? 'var(--color-primary)' : 'var(--theme-border)'}; background: ${state.matched.includes(i) ? 'rgba(6,214,160,0.15)' : state.flipped.includes(i) ? 'rgba(255,107,53,0.1)' : 'var(--theme-surface)'}; cursor: ${state.matched.includes(i) ? 'default' : 'pointer'}; transition: all 0.2s; min-height: 70px; display: flex; align-items: center; justify-content: center;"
              onclick="${!state.matched.includes(i) && !state.locked ? `flipCard(${i})` : ''}">
              ${state.matched.includes(i) || state.flipped.includes(i) ? emoji : '?'}
            </button>
          `).join('')}
        </div>
        <div style="margin-top: var(--space-4); color: var(--theme-text-muted);">
          Moves: <strong>${state.moves}</strong>
        </div>
      </div>
    `;
  };

  window.flipCard = (idx) => {
    if (state.locked || state.flipped.length >= 2 || state.flipped.includes(idx) || state.matched.includes(idx)) return;

    SFX.pop();
    state.flipped.push(idx);

    if (state.flipped.length === 2) {
      state.moves++;
      state.locked = true;
      const [a, b] = state.flipped;

      if (deck[a] === deck[b]) {
        // Match!
        SFX.correct();
        state.matched.push(a, b);
        state.flipped = [];
        state.locked = false;

        if (state.matched.length === deck.length) {
          // Game complete!
          const timeSecs = Math.round((Date.now() - state.startTime) / 1000);
          setTimeout(() => {
            awardStars(3);
            Confetti.launch(80);
            const progress = LS.getProgress();
            LS.updateProgress({ memoryGames: (progress.memoryGames || 0) + 1 });
            checkAchievements();
            IDB.logSession('extras', Date.now() - state.startTime, 100, { type: 'memory' });
            gameEl.innerHTML = `
              <div style="text-align: center; padding: var(--space-8);" class="animate-pop-in">
                <div style="font-size: 5rem; animation: tada 0.8s ease;">🧠🏆</div>
                <h3 style="font-size: var(--text-3xl); font-weight: 900; margin: var(--space-4) 0;">Amazing Memory!</h3>
                <p style="font-size: var(--text-xl); color: var(--theme-text-secondary);">
                  You found all ${deck.length / 2} pairs in ${state.moves} moves and ${timeSecs} seconds!
                </p>
                <div style="display: flex; gap: var(--space-3); justify-content: center; margin-top: var(--space-6); flex-wrap: wrap;">
                  <button class="btn btn-primary btn-lg" onclick="openExtrasGame('memory')">Play Again! 🔄</button>
                  <button class="btn btn-outline btn-lg" onclick="backToExtrasMenu()">Explore More</button>
                </div>
              </div>
            `;
            Speech.speak(`Amazing! You found all the pairs! You have a fantastic memory!`);
          }, 500);
        }
        render();
      } else {
        // No match
        render();
        setTimeout(() => {
          SFX.wrong();
          state.flipped = [];
          state.locked = false;
          render();
        }, 1200);
      }
    } else {
      render();
    }
  };

  area.appendChild(gameEl);
  render();
}

// ============================================================
// EMOTIONAL INTELLIGENCE
// ============================================================
function renderEmotionsGame(area) {
  const emotions = EXTRAS_CONTENT.emotionalIntelligence;
  let current = 0;

  const gameEl = document.createElement('div');
  gameEl.id = 'emotions-game';
  gameEl.className = 'animate-fade-in';

  const render = () => {
    const e = emotions[current];
    gameEl.innerHTML = `
      <div style="text-align: center;">
        <h2 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: var(--space-4);">💝 Feelings & Emotions</h2>
        <div style="background: ${e.color}22; border: 4px solid ${e.color}; border-radius: var(--radius-3xl); padding: var(--space-8); margin-bottom: var(--space-4);">
          <div style="font-size: 7rem; animation: heartbeat 1.5s ease infinite;">${e.emoji}</div>
          <div style="font-size: var(--text-4xl); font-weight: 900; color: ${e.color}; margin-top: var(--space-3);">${e.emotion}</div>
        </div>
        <div style="background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4); margin-bottom: var(--space-4); text-align: left;">
          <div style="font-weight: 700; color: var(--color-primary); margin-bottom: var(--space-2);">🌟 When you might feel this:</div>
          <div style="font-size: var(--text-lg); color: var(--theme-text-secondary); margin-bottom: var(--space-3);">${e.scenario}</div>
          <div style="font-weight: 700; color: var(--color-secondary); margin-bottom: var(--space-2);">💡 What happens:</div>
          <div style="font-size: var(--text-base); color: var(--theme-text-secondary);">${e.response}</div>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4);">
          <button class="btn btn-outline" onclick="changeEmotion(-1)" ${current === 0 ? 'disabled' : ''}>← Prev</button>
          <span style="color: var(--theme-text-muted); font-weight: 600;">${current + 1} / ${emotions.length}</span>
          <button class="btn btn-primary" onclick="changeEmotion(1)" ${current === emotions.length - 1 ? 'disabled' : ''}>Next →</button>
        </div>
        <div style="display: flex; gap: var(--space-2); justify-content: center; flex-wrap: wrap;">
          ${emotions.map((em, i) => `
            <button style="font-size: 2rem; width: 52px; height: 52px; border-radius: 50%; border: 3px solid ${i === current ? em.color : 'var(--theme-border)'}; background: ${i === current ? em.color + '22' : 'var(--theme-surface)'}; cursor: pointer;" onclick="jumpToEmotion(${i})" aria-label="${em.emotion}">
              ${em.emoji}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const settings = LS.getSettings();
    if (settings.narrationEnabled) {
      setTimeout(() => Speech.speak(`${e.emotion}. ${e.scenario} ${e.response}`), 400);
    }
  };

  window.changeEmotion = (dir) => {
    const newIdx = current + dir;
    if (newIdx < 0 || newIdx >= emotions.length) return;
    current = newIdx;
    SFX.tap();
    render();
  };

  window.jumpToEmotion = (idx) => {
    current = idx;
    SFX.pop();
    render();
  };

  area.appendChild(gameEl);
  render();
}

// ============================================================
// STICKER BOOK
// ============================================================
function renderStickerBook(area) {
  const progress = LS.getProgress();
  const earned = progress.stickersEarned || [];
  const categories = [...new Set(STICKERS.map(s => s.category))];

  const gameEl = document.createElement('div');
  gameEl.className = 'animate-fade-in';
  gameEl.innerHTML = `
    <div>
      <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-5);">
        <button class="btn btn-ghost btn-sm" onclick="backToExtrasMenu()">← Back</button>
        <h2 style="font-size:var(--text-2xl);font-weight:900;">🎨 My Sticker Book</h2>
        <span style="margin-left:auto;background:var(--color-accent-purple);color:white;padding:4px 12px;border-radius:999px;font-weight:800;font-size:var(--text-sm);">${earned.length} / ${STICKERS.length}</span>
      </div>

      ${categories.map(cat => {
        const catStickers = STICKERS.filter(s => s.category === cat);
        return `
          <div style="margin-bottom:var(--space-5);">
            <div style="font-weight:800;font-size:var(--text-lg);text-transform:capitalize;margin-bottom:var(--space-3);color:var(--color-accent-purple);">
              ${cat} (${catStickers.filter(s => earned.includes(s.id)).length}/${catStickers.length})
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:var(--space-3);">
              ${catStickers.map(sticker => {
                const isEarned = earned.includes(sticker.id);
                return `
                  <div title="${isEarned ? sticker.name : 'Keep playing to unlock!'}" style="aspect-ratio:1;border-radius:var(--radius-xl);border:2px solid ${isEarned ? 'var(--color-accent-purple)' : 'var(--theme-border)'};background:${isEarned ? 'rgba(199,125,255,0.1)' : 'var(--theme-surface)'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:default;${isEarned ? '' : 'filter:grayscale(1) opacity(0.4);'}">
                    <span style="font-size:2rem;">${sticker.emoji}</span>
                    <span style="font-size:0.6rem;font-weight:700;text-align:center;color:var(--theme-text-muted);line-height:1.2;padding:0 4px;">${isEarned ? sticker.name : '?'}</span>
                  </div>`;
              }).join('')}
            </div>
          </div>`;
      }).join('')}

      ${earned.length === 0 ? `
        <div style="text-align:center;padding:var(--space-8);color:var(--theme-text-muted);">
          <div style="font-size:4rem;margin-bottom:var(--space-3);">🎯</div>
          <div style="font-weight:700;">Play games to earn your first sticker!</div>
        </div>` : ''}
    </div>
  `;

  area.appendChild(gameEl);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
