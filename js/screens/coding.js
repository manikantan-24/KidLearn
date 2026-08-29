/**
 * Akshara Coding Module
 * "Code the Train" — sequence puzzle game
 * Drag/drop move sequence, animated train execution
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, showCelebration, Confetti } from '../core/rewards.js';

// ============================================================
// PUZZLE DEFINITIONS
// Grid is row x col; start/goal are [row, col] arrays.
// ============================================================
const PUZZLES = [
  // Puzzle 1 — trivial, 3 steps
  { id: 1, grid: 4, start: [0,0], goal: [0,3], obstacles: [], optimal: 3, hint: 'Go right three times!' },
  // Puzzle 2 — turn needed
  { id: 2, grid: 4, start: [0,0], goal: [2,0], obstacles: [], optimal: 2, hint: 'Go down twice!' },
  // Puzzle 3 — L-shape
  { id: 3, grid: 4, start: [3,0], goal: [0,3], obstacles: [], optimal: 6, hint: 'Go up, then right!' },
  // Puzzle 4 — obstacle
  { id: 4, grid: 4, start: [0,0], goal: [0,3], obstacles: [[0,1],[0,2]], optimal: 5, hint: 'Go around the trees!' },
  // Puzzle 5 — bigger
  { id: 5, grid: 5, start: [0,0], goal: [4,4], obstacles: [[1,1],[2,2],[3,3]], optimal: 8, hint: 'Avoid the trees!' },
  // Puzzle 6
  { id: 6, grid: 4, start: [3,0], goal: [0,3], obstacles: [[1,2],[2,1]], optimal: 6, hint: 'Watch out for obstacles!' },
  // Puzzle 7
  { id: 7, grid: 5, start: [2,0], goal: [2,4], obstacles: [[0,2],[1,2],[3,2],[4,2]], optimal: 4, hint: 'Stay in the middle!' },
  // Puzzle 8
  { id: 8, grid: 5, start: [0,0], goal: [4,4], obstacles: [[0,2],[1,1],[2,4],[3,0]], optimal: 8, hint: 'Find your way!' },
  // Puzzle 9
  { id: 9, grid: 5, start: [4,0], goal: [0,4], obstacles: [[2,1],[2,2],[2,3],[1,2],[3,2]], optimal: 8, hint: 'Go around the wall!' },
  // Puzzle 10 — hardest
  { id: 10, grid: 5, start: [0,0], goal: [4,4], obstacles: [[0,3],[1,1],[1,3],[2,1],[3,1],[3,3],[4,1]], optimal: 8, hint: 'Careful planning needed!' },
];

const MOVE_DIRS = {
  up:    { dr: -1, dc: 0, emoji: '⬆️', label: 'Up', color: '#4D96FF' },
  down:  { dr:  1, dc: 0, emoji: '⬇️', label: 'Down', color: '#FF6B9D' },
  left:  { dr:  0, dc: -1, emoji: '⬅️', label: 'Left', color: '#FFD166' },
  right: { dr:  0, dc:  1, emoji: '➡️', label: 'Right', color: '#6BCB77' },
};

let codingState = {};

export function renderCoding(router, params = {}) {
  const screen = document.getElementById('screen-coding');
  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-4);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" id="coding-back-btn" aria-label="Go back">←</button>
        <div class="section-header" style="margin-bottom:0; flex:1;">
          <span class="section-emoji">🚂</span>
          <div>
            <div class="section-title">Code the Train!</div>
            <div class="section-subtitle" id="coding-subtitle">Guide the train home!</div>
          </div>
        </div>
        <div style="font-size:var(--text-sm); font-weight:700; color:var(--theme-text-muted);">
          Puzzle <span id="coding-puzzle-num">1</span>/10
        </div>
      </div>

      <!-- Hint -->
      <div id="coding-hint" style="text-align:center; font-size:var(--text-base); color:var(--theme-text-muted); margin-bottom:var(--space-3); min-height:24px;"></div>

      <!-- Grid -->
      <div id="coding-grid-wrap" style="display:flex; justify-content:center; margin-bottom:var(--space-4);">
        <div id="coding-grid" style="display:grid; gap:3px; border:3px solid var(--theme-border); border-radius:var(--radius-xl); padding:8px; background:var(--theme-surface);"></div>
      </div>

      <!-- Sequence display -->
      <div style="margin-bottom:var(--space-3);">
        <div style="font-size:var(--text-base); font-weight:700; margin-bottom:var(--space-2);">My Instructions:</div>
        <div id="coding-sequence" style="display:flex; flex-wrap:wrap; gap:var(--space-2); min-height:44px; padding:var(--space-2); border:2px dashed var(--theme-border); border-radius:var(--radius-xl); background:var(--theme-surface);">
          <span id="coding-seq-empty" style="color:var(--theme-text-muted); font-size:var(--text-sm); align-self:center; padding:var(--space-1);">Add moves below...</span>
        </div>
      </div>

      <!-- Direction buttons -->
      <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:var(--space-2); margin-bottom:var(--space-4); max-width:340px; margin-left:auto; margin-right:auto;">
        <button class="btn btn-outline press-effect" id="coding-btn-up" style="font-size:1.5rem; padding:var(--space-3);">⬆️</button>
        <button class="btn btn-outline press-effect" id="coding-btn-down" style="font-size:1.5rem; padding:var(--space-3);">⬇️</button>
        <button class="btn btn-outline press-effect" id="coding-btn-left" style="font-size:1.5rem; padding:var(--space-3);">⬅️</button>
        <button class="btn btn-outline press-effect" id="coding-btn-right" style="font-size:1.5rem; padding:var(--space-3);">➡️</button>
      </div>

      <!-- Action buttons -->
      <div style="display:flex; gap:var(--space-3); justify-content:center; flex-wrap:wrap;">
        <button class="btn btn-outline btn-sm press-effect" id="coding-clear-btn">🗑️ Clear</button>
        <button class="btn btn-primary press-effect" id="coding-run-btn" style="font-size:var(--text-lg);">▶️ RUN!</button>
        <button class="btn btn-ghost btn-sm press-effect" id="coding-skip-btn">Skip →</button>
      </div>

      <!-- Feedback -->
      <div id="coding-feedback" style="text-align:center; font-size:var(--text-2xl); font-weight:900; margin-top:var(--space-4); min-height:48px;"></div>
    </div>
  `;

  document.getElementById('coding-back-btn').addEventListener('click', () => router.navigate('home'));
  document.getElementById('coding-btn-up').addEventListener('click', () => addMove('up'));
  document.getElementById('coding-btn-down').addEventListener('click', () => addMove('down'));
  document.getElementById('coding-btn-left').addEventListener('click', () => addMove('left'));
  document.getElementById('coding-btn-right').addEventListener('click', () => addMove('right'));
  document.getElementById('coding-clear-btn').addEventListener('click', clearSequence);
  document.getElementById('coding-run-btn').addEventListener('click', runSequence);
  document.getElementById('coding-skip-btn').addEventListener('click', nextPuzzle);

  initPuzzle(0);

  function initPuzzle(idx) {
    const puzzle = PUZZLES[Math.min(idx, PUZZLES.length - 1)];
    codingState = {
      puzzleIdx: idx,
      puzzle,
      sequence: [],
      running: false,
      trainPos: [...puzzle.start],
    };

    document.getElementById('coding-puzzle-num').textContent = idx + 1;
    document.getElementById('coding-hint').textContent = `💡 ${puzzle.hint}`;
    document.getElementById('coding-feedback').textContent = '';
    renderGrid();
    renderSequence();
  }

  function renderGrid() {
    const { puzzle, trainPos } = codingState;
    const G = puzzle.grid;
    const CELL = Math.min(56, Math.floor((window.innerWidth - 80) / G));
    const grid = document.getElementById('coding-grid');
    grid.style.gridTemplateColumns = `repeat(${G}, ${CELL}px)`;
    grid.innerHTML = '';

    for (let r = 0; r < G; r++) {
      for (let c = 0; c < G; c++) {
        const cell = document.createElement('div');
        cell.style.cssText = `width:${CELL}px; height:${CELL}px; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:${CELL * 0.5}px; position:relative;`;
        cell.id = `cell-${r}-${c}`;

        const isObstacle = puzzle.obstacles.some(([or, oc]) => or === r && oc === c);
        const isGoal = puzzle.goal[0] === r && puzzle.goal[1] === c;
        const isTrain = trainPos[0] === r && trainPos[1] === c;

        if (isObstacle) {
          cell.style.background = '#e2e8f0';
          cell.textContent = '🌲';
        } else if (isTrain && isGoal) {
          cell.style.background = '#bbf7d0';
          cell.textContent = '🎉';
        } else if (isTrain) {
          cell.style.background = '#dbeafe';
          cell.textContent = '🚂';
        } else if (isGoal) {
          cell.style.background = '#fef9c3';
          cell.textContent = '🏠';
        } else {
          cell.style.background = r % 2 === c % 2 ? '#f8fafc' : '#f1f5f9';
        }

        grid.appendChild(cell);
      }
    }
  }

  function renderSequence() {
    const seqEl = document.getElementById('coding-sequence');
    const empty = document.getElementById('coding-seq-empty');

    // Remove existing chips (keep empty span)
    seqEl.querySelectorAll('.seq-chip').forEach(el => el.remove());

    if (codingState.sequence.length === 0) {
      if (empty) empty.style.display = '';
    } else {
      if (empty) empty.style.display = 'none';
      codingState.sequence.forEach((move, i) => {
        const dir = MOVE_DIRS[move];
        const chip = document.createElement('button');
        chip.className = 'seq-chip press-effect';
        chip.style.cssText = `background:${dir.color}22; border:2px solid ${dir.color}; border-radius:var(--radius-xl); padding:4px 10px; font-size:1.2rem; cursor:pointer; display:inline-flex; align-items:center; gap:4px;`;
        chip.innerHTML = `${dir.emoji} <span style="font-size:0.7rem; font-weight:700; color:${dir.color};">${i + 1}</span>`;
        chip.title = `Remove ${dir.label}`;
        chip.addEventListener('click', () => removeMove(i));
        seqEl.appendChild(chip);
      });
    }
  }

  function addMove(dir) {
    if (codingState.running) return;
    if (codingState.sequence.length >= 20) {
      showToast('Max 20 moves!', 'info');
      return;
    }
    SFX.tap();
    codingState.sequence.push(dir);
    renderSequence();
  }

  function removeMove(idx) {
    if (codingState.running) return;
    SFX.pop();
    codingState.sequence.splice(idx, 1);
    renderSequence();
  }

  function clearSequence() {
    if (codingState.running) return;
    SFX.tap();
    codingState.sequence = [];
    codingState.trainPos = [...codingState.puzzle.start];
    renderGrid();
    renderSequence();
    document.getElementById('coding-feedback').textContent = '';
  }

  async function runSequence() {
    if (codingState.running) return;
    if (codingState.sequence.length === 0) {
      showToast('Add some moves first!', 'info');
      return;
    }

    codingState.running = true;
    codingState.trainPos = [...codingState.puzzle.start];
    document.getElementById('coding-feedback').textContent = '';

    const { puzzle, sequence } = codingState;
    const G = puzzle.grid;

    SFX.tap();
    Speech.speak('Running your program!');

    for (let i = 0; i < sequence.length; i++) {
      await delay(400);
      const move = sequence[i];
      const dir = MOVE_DIRS[move];
      const newR = codingState.trainPos[0] + dir.dr;
      const newC = codingState.trainPos[1] + dir.dc;

      // Highlight current instruction
      document.querySelectorAll('.seq-chip').forEach((chip, ci) => {
        chip.style.transform = ci === i ? 'scale(1.2)' : 'scale(1)';
        chip.style.boxShadow = ci === i ? '0 0 0 3px #4D96FF' : '';
      });

      // Check bounds
      if (newR < 0 || newR >= G || newC < 0 || newC >= G) {
        SFX.wrong();
        document.getElementById('coding-feedback').innerHTML = `<span style="color:#FF6B35;">🚧 Oops! The train went off the track! Try again!</span>`;
        Speech.speak('Oh no! The train went off the track! Try a different path!');
        codingState.running = false;
        codingState.trainPos = [...puzzle.start];
        document.querySelectorAll('.seq-chip').forEach(chip => { chip.style.transform = ''; chip.style.boxShadow = ''; });
        renderGrid();
        return;
      }

      // Check obstacle
      const isObs = puzzle.obstacles.some(([or, oc]) => or === newR && oc === newC);
      if (isObs) {
        SFX.wrong();
        document.getElementById('coding-feedback').innerHTML = `<span style="color:#FF6B35;">🌲 Oops! The train hit a tree! Try going around!</span>`;
        Speech.speak('Oops! The train hit a tree! Try to go around!');
        codingState.running = false;
        codingState.trainPos = [...puzzle.start];
        document.querySelectorAll('.seq-chip').forEach(chip => { chip.style.transform = ''; chip.style.boxShadow = ''; });
        renderGrid();
        return;
      }

      codingState.trainPos = [newR, newC];
      renderGrid();

      // Check if reached goal
      if (newR === puzzle.goal[0] && newC === puzzle.goal[1]) {
        await delay(300);
        codingState.running = false;
        document.querySelectorAll('.seq-chip').forEach(chip => { chip.style.transform = ''; chip.style.boxShadow = ''; });
        onSuccess();
        return;
      }
    }

    // Ran out of moves
    codingState.running = false;
    document.querySelectorAll('.seq-chip').forEach(chip => { chip.style.transform = ''; chip.style.boxShadow = ''; });
    SFX.wrong();
    document.getElementById('coding-feedback').innerHTML = `<span style="color:#FF6B35;">🏠 Not there yet! Add more moves!</span>`;
    Speech.speak('Almost! Add more moves to reach the house!');
  }

  function onSuccess() {
    SFX.celebration();
    Confetti.launch(60);
    renderGrid();

    const { puzzle, sequence } = codingState;
    const moves = sequence.length;
    let stars = 1;
    if (moves <= puzzle.optimal) stars = 3;
    else if (moves <= puzzle.optimal + 2) stars = 2;

    awardStars(stars);
    const progress = LS.getProgress();
    LS.updateProgress({ codingGames: (progress.codingGames || 0) + 1 });

    const starsStr = '⭐'.repeat(stars);
    document.getElementById('coding-feedback').innerHTML = `<span style="color:#6BCB77;">🎉 The train made it home! ${starsStr}</span>`;
    Speech.speak(`Amazing! The train reached home! You used ${moves} moves and earned ${stars} stars!`);

    setTimeout(() => {
      const nextIdx = codingState.puzzleIdx + 1;
      if (nextIdx >= PUZZLES.length) {
        showFinish();
      } else {
        nextPuzzle();
      }
    }, 2500);
  }

  function nextPuzzle() {
    const nextIdx = codingState.puzzleIdx + 1;
    if (nextIdx >= PUZZLES.length) {
      showFinish();
    } else {
      initPuzzle(nextIdx);
    }
  }

  function showFinish() {
    screen.querySelector('.container').innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align:center; max-width:380px; margin:60px auto; padding:var(--space-8);">
        <div style="font-size:5rem; margin-bottom:var(--space-4);">🏆</div>
        <div style="font-size:var(--text-3xl); font-weight:900; margin-bottom:var(--space-2);">You're a Coder!</div>
        <div style="font-size:var(--text-xl); color:var(--theme-text-muted); margin-bottom:var(--space-6);">All 10 puzzles complete!</div>
        <div style="display:flex; gap:var(--space-3); justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary press-effect" id="coding-restart">Play Again 🔄</button>
          <button class="btn btn-outline press-effect" id="coding-home">🏠 Home</button>
        </div>
      </div>
    `;
    SFX.celebration();
    Confetti.launch(100);
    document.getElementById('coding-restart').addEventListener('click', () => renderCoding(router, params));
    document.getElementById('coding-home').addEventListener('click', () => router.navigate('home'));
    Speech.speak('You finished all the coding puzzles! You are a super coder!');
  }

  function delay(ms) {
    return new Promise(r => setTimeout(r, ms));
  }
}
