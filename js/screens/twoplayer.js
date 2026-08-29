/**
 * Akshara Two-Player Mode
 * Turn-based quiz on one device — Player 1 vs Player 2
 * Colorful, exciting, celebrating both players!
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, showCelebration, Confetti } from '../core/rewards.js';

// ============================================================
// QUESTION BANK — 20 questions covering math, letters, shapes, colors
// ============================================================
const QUESTION_BANK = [
  // Math
  { q: 'What is 2 + 3?', options: ['4', '5', '6', '7'], answer: '5', category: 'Math ➕' },
  { q: 'What is 4 + 2?', options: ['5', '6', '7', '8'], answer: '6', category: 'Math ➕' },
  { q: 'What is 7 - 3?', options: ['3', '4', '5', '6'], answer: '4', category: 'Math ➖' },
  { q: 'How many fingers on one hand?', options: ['4', '5', '6', '10'], answer: '5', category: 'Math 🔢' },
  { q: 'What is 3 + 3?', options: ['5', '6', '7', '8'], answer: '6', category: 'Math ➕' },
  { q: 'What is 10 - 4?', options: ['4', '5', '6', '7'], answer: '6', category: 'Math ➖' },
  { q: 'How many sides does a square have?', options: ['3', '4', '5', '6'], answer: '4', category: 'Shapes 🔷' },

  // Letters
  { q: 'What letter comes after C?', options: ['A', 'B', 'D', 'E'], answer: 'D', category: 'Letters 🔤' },
  { q: 'What letter starts the word "Apple"?', options: ['A', 'B', 'P', 'E'], answer: 'A', category: 'Letters 🔤' },
  { q: 'What letter starts the word "Dog"?', options: ['B', 'C', 'D', 'G'], answer: 'D', category: 'Letters 🔤' },
  { q: 'What letter comes after M?', options: ['K', 'L', 'N', 'O'], answer: 'N', category: 'Letters 🔤' },
  { q: 'What letter starts the word "Sun"?', options: ['S', 'U', 'N', 'T'], answer: 'S', category: 'Letters 🔤' },

  // Shapes
  { q: 'How many sides does a triangle have?', options: ['2', '3', '4', '5'], answer: '3', category: 'Shapes 🔺' },
  { q: 'Which shape is round like the sun?', options: ['Square', 'Triangle', 'Circle', 'Rectangle'], answer: 'Circle', category: 'Shapes ⭕' },
  { q: 'How many corners does a rectangle have?', options: ['2', '3', '4', '5'], answer: '4', category: 'Shapes 🟩' },

  // Colors
  { q: 'What color do you get mixing red and yellow?', options: ['Green', 'Orange', 'Purple', 'Blue'], answer: 'Orange', category: 'Colors 🎨' },
  { q: 'What color is the sky on a sunny day?', options: ['Red', 'Green', 'Blue', 'Yellow'], answer: 'Blue', category: 'Colors 🎨' },
  { q: 'What color is grass?', options: ['Blue', 'Green', 'Red', 'Orange'], answer: 'Green', category: 'Colors 🌿' },
  { q: 'What color is a banana?', options: ['Red', 'Blue', 'Yellow', 'Purple'], answer: 'Yellow', category: 'Colors 🍌' },
  { q: 'What color is a tomato?', options: ['Blue', 'Red', 'Green', 'Orange'], answer: 'Red', category: 'Colors 🍅' },
];

const P1_COLOR = '#4D96FF';
const P2_COLOR = '#FF6B9D';

let twoPlayerState = {};

export function renderTwoPlayer(router, params = {}) {
  const screen = document.getElementById('screen-twoplayer');
  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display:flex; align-items:center; gap:var(--space-3); margin-bottom:var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" id="tp-back-btn" aria-label="Go back">←</button>
        <div class="section-header" style="margin-bottom:0; flex:1;">
          <span class="section-emoji">🎮</span>
          <div>
            <div class="section-title">2 Player Quiz!</div>
            <div class="section-subtitle">Play with a friend!</div>
          </div>
        </div>
      </div>

      <!-- Setup Screen -->
      <div id="tp-setup" class="animate-fade-in-up">
        <div class="card" style="max-width:420px; margin:0 auto; border:3px solid #C77DFF;">
          <div style="text-align:center; font-size:var(--text-2xl); font-weight:900; margin-bottom:var(--space-6);">Who's playing? 🎉</div>

          <div style="margin-bottom:var(--space-5);">
            <label style="display:block; font-weight:900; font-size:var(--text-lg); color:${P1_COLOR}; margin-bottom:var(--space-2);">
              🔵 Player 1 Name:
            </label>
            <input type="text" id="tp-p1-name" maxlength="16" placeholder="Enter name..."
              style="width:100%; padding:var(--space-3) var(--space-4); font-size:var(--text-lg); font-weight:700;
                border:3px solid ${P1_COLOR}; border-radius:var(--radius-xl); outline:none;
                background:white; color:#1e293b; box-sizing:border-box;" />
          </div>

          <div style="margin-bottom:var(--space-6);">
            <label style="display:block; font-weight:900; font-size:var(--text-lg); color:${P2_COLOR}; margin-bottom:var(--space-2);">
              🩷 Player 2 Name:
            </label>
            <input type="text" id="tp-p2-name" maxlength="16" placeholder="Enter name..."
              style="width:100%; padding:var(--space-3) var(--space-4); font-size:var(--text-lg); font-weight:700;
                border:3px solid ${P2_COLOR}; border-radius:var(--radius-xl); outline:none;
                background:white; color:#1e293b; box-sizing:border-box;" />
          </div>

          <button class="btn btn-primary press-effect" id="tp-start-btn" style="width:100%; font-size:var(--text-xl); padding:var(--space-4);">
            🎮 Start Game!
          </button>
        </div>
      </div>

      <!-- Game Screen -->
      <div id="tp-game" style="display:none;">
        <!-- Scoreboard -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3); margin-bottom:var(--space-4);">
          <div id="tp-p1-score-card" style="padding:var(--space-3); border-radius:var(--radius-xl); border:3px solid ${P1_COLOR}; background:${P1_COLOR}15; text-align:center;">
            <div id="tp-p1-label" style="font-size:var(--text-base); font-weight:900; color:${P1_COLOR};"></div>
            <div style="font-size:var(--text-3xl); font-weight:900; color:${P1_COLOR};">⭐ <span id="tp-p1-score">0</span></div>
          </div>
          <div id="tp-p2-score-card" style="padding:var(--space-3); border-radius:var(--radius-xl); border:3px solid ${P2_COLOR}; background:${P2_COLOR}15; text-align:center;">
            <div id="tp-p2-label" style="font-size:var(--text-base); font-weight:900; color:${P2_COLOR};"></div>
            <div style="font-size:var(--text-3xl); font-weight:900; color:${P2_COLOR};">⭐ <span id="tp-p2-score">0</span></div>
          </div>
        </div>

        <!-- Turn banner -->
        <div id="tp-turn-banner" class="animate-pop-in" style="text-align:center; padding:var(--space-4); border-radius:var(--radius-2xl); margin-bottom:var(--space-4); font-size:var(--text-2xl); font-weight:900;"></div>

        <!-- Question Card -->
        <div id="tp-question-card" class="card animate-fade-in-scale" style="text-align:center; border:3px solid var(--theme-border);">
          <div id="tp-category" style="font-size:var(--text-sm); font-weight:700; color:var(--theme-text-muted); margin-bottom:var(--space-2);"></div>
          <div id="tp-progress" style="font-size:var(--text-sm); color:var(--theme-text-muted); margin-bottom:var(--space-3);"></div>
          <div id="tp-question" style="font-size:var(--text-2xl); font-weight:900; margin-bottom:var(--space-5);"></div>
          <div id="tp-options" style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-3);"></div>
          <div id="tp-feedback" style="min-height:50px; font-size:var(--text-xl); font-weight:900; margin-top:var(--space-4);"></div>
        </div>

        <!-- Pass screen (shown between turns) -->
        <div id="tp-pass-screen" style="display:none; text-align:center; margin-top:var(--space-4);">
          <div id="tp-pass-message" style="font-size:var(--text-2xl); font-weight:900; margin-bottom:var(--space-5);"></div>
          <button class="btn btn-primary press-effect" id="tp-pass-btn" style="font-size:var(--text-xl); padding:var(--space-4) var(--space-8);">
            Pass the device! →
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('tp-back-btn').addEventListener('click', () => {
    if (twoPlayerState.started) {
      if (confirm('End the game and go home?')) router.navigate('home');
    } else {
      router.navigate('home');
    }
  });

  document.getElementById('tp-start-btn').addEventListener('click', startGame);
  document.getElementById('tp-pass-btn')?.addEventListener('click', proceedAfterPass);

  function startGame() {
    const p1Name = document.getElementById('tp-p1-name').value.trim() || 'Player 1';
    const p2Name = document.getElementById('tp-p2-name').value.trim() || 'Player 2';

    // Pick 10 random questions from bank
    const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5).slice(0, 10);

    twoPlayerState = {
      started: true,
      p1Name, p2Name,
      questions: shuffled,
      currentQ: 0,         // 0-9
      p1Score: 0,
      p2Score: 0,
      currentPlayer: 1,    // 1 or 2
      answered: false,
      showingPass: false,
    };

    document.getElementById('tp-setup').style.display = 'none';
    document.getElementById('tp-game').style.display = '';
    document.getElementById('tp-p1-label').textContent = `🔵 ${p1Name}`;
    document.getElementById('tp-p2-label').textContent = `🩷 ${p2Name}`;

    SFX.celebration();
    renderQuestion();
  }

  function renderQuestion() {
    const { questions, currentQ, currentPlayer, p1Name, p2Name } = twoPlayerState;
    if (currentQ >= questions.length) {
      showWinner();
      return;
    }

    twoPlayerState.answered = false;
    twoPlayerState.showingPass = false;

    const q = questions[currentQ];
    const playerName = currentPlayer === 1 ? p1Name : p2Name;
    const playerColor = currentPlayer === 1 ? P1_COLOR : P2_COLOR;
    const playerEmoji = currentPlayer === 1 ? '🔵' : '🩷';

    // Turn banner
    const banner = document.getElementById('tp-turn-banner');
    banner.style.background = playerColor + '22';
    banner.style.border = `3px solid ${playerColor}`;
    banner.style.color = playerColor;
    banner.textContent = `${playerEmoji} ${playerName}'s Turn!`;

    // Highlight active score card
    document.getElementById('tp-p1-score-card').style.opacity = currentPlayer === 1 ? '1' : '0.5';
    document.getElementById('tp-p2-score-card').style.opacity = currentPlayer === 2 ? '1' : '0.5';

    document.getElementById('tp-category').textContent = q.category;
    document.getElementById('tp-progress').textContent = `Question ${currentQ + 1} / ${questions.length}`;
    document.getElementById('tp-question').textContent = q.q;
    document.getElementById('tp-feedback').textContent = '';

    document.getElementById('tp-pass-screen').style.display = 'none';
    document.getElementById('tp-question-card').style.display = '';

    // Render options
    const optEl = document.getElementById('tp-options');
    optEl.innerHTML = '';
    const shuffledOpts = [...q.options].sort(() => Math.random() - 0.5);
    shuffledOpts.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'game-option press-effect';
      btn.style.cssText = `
        font-size: var(--text-xl); font-weight: 700;
        padding: var(--space-4); border-radius: var(--radius-xl);
        border: 2px solid ${playerColor}44;
        background: var(--theme-surface);
        cursor: pointer; transition: all 0.15s;
      `;
      btn.textContent = opt;
      btn.addEventListener('click', () => answerQuestion(opt === q.answer, btn, q));
      optEl.appendChild(btn);
    });

    Speech.speak(`${playerName}'s turn! ${q.q}`);
  }

  function answerQuestion(correct, btn, q) {
    if (twoPlayerState.answered) return;
    twoPlayerState.answered = true;

    const { currentPlayer, p1Name, p2Name } = twoPlayerState;
    const playerName = currentPlayer === 1 ? p1Name : p2Name;
    const playerColor = currentPlayer === 1 ? P1_COLOR : P2_COLOR;

    if (correct) {
      SFX.correct();
      btn.style.background = '#6BCB77';
      btn.style.borderColor = '#6BCB77';
      btn.style.color = 'white';
      if (currentPlayer === 1) {
        twoPlayerState.p1Score++;
        document.getElementById('tp-p1-score').textContent = twoPlayerState.p1Score;
      } else {
        twoPlayerState.p2Score++;
        document.getElementById('tp-p2-score').textContent = twoPlayerState.p2Score;
      }
      document.getElementById('tp-feedback').innerHTML = `<span style="color:#6BCB77;">✅ ${playerName} got it right! 🌟</span>`;
      awardStars(1);
      Speech.speak(`${playerName} got it right! Fantastic!`);
    } else {
      SFX.wrong();
      btn.style.background = '#FF6B35';
      btn.style.borderColor = '#FF6B35';
      btn.style.color = 'white';
      // Show correct answer
      document.querySelectorAll('#tp-options .game-option').forEach(b => {
        if (b.textContent === q.answer) {
          b.style.background = '#6BCB77';
          b.style.borderColor = '#6BCB77';
          b.style.color = 'white';
        }
      });
      document.getElementById('tp-feedback').innerHTML = `<span style="color:#FF6B35;">The answer was: <strong>${q.answer}</strong>. Keep going ${playerName}!</span>`;
      Speech.speak(`The answer was ${q.answer}. Keep trying ${playerName}!`);
    }

    // Show pass after brief pause
    setTimeout(() => {
      showPassScreen();
    }, 1500);
  }

  function showPassScreen() {
    twoPlayerState.showingPass = true;
    const { currentPlayer, p1Name, p2Name, currentQ, questions } = twoPlayerState;
    const nextQ = currentQ + 1;

    if (nextQ >= questions.length) {
      // Last question — just go straight to winner
      setTimeout(() => showWinner(), 500);
      return;
    }

    // Determine next player
    const nextPlayer = currentPlayer === 1 ? 2 : 1;
    const nextPlayerName = nextPlayer === 1 ? p1Name : p2Name;
    const nextEmoji = nextPlayer === 1 ? '🔵' : '🩷';
    const nextColor = nextPlayer === 1 ? P1_COLOR : P2_COLOR;

    document.getElementById('tp-pass-screen').style.display = '';
    const passMsg = document.getElementById('tp-pass-message');
    passMsg.style.color = nextColor;
    passMsg.textContent = `${nextEmoji} Pass to ${nextPlayerName}!`;

    const passBtn = document.getElementById('tp-pass-btn');
    passBtn.style.background = nextColor;
    passBtn.style.borderColor = nextColor;
    passBtn.textContent = `Pass to ${nextPlayerName} →`;

    SFX.pop();
  }

  function proceedAfterPass() {
    const { currentPlayer, currentQ } = twoPlayerState;
    twoPlayerState.currentQ = currentQ + 1;
    twoPlayerState.currentPlayer = currentPlayer === 1 ? 2 : 1;
    SFX.tap();
    renderQuestion();
  }

  // Re-attach pass button click each render since we use display toggle
  screen.addEventListener('click', e => {
    if (e.target.id === 'tp-pass-btn' && twoPlayerState.showingPass) {
      proceedAfterPass();
    }
  });

  function showWinner() {
    const { p1Name, p2Name, p1Score, p2Score } = twoPlayerState;
    SFX.celebration();
    Confetti.launch(100);
    awardStars(3);

    let winnerMsg, winnerEmoji, winnerColor;
    if (p1Score > p2Score) {
      winnerMsg = `${p1Name} wins! 🎉`;
      winnerEmoji = '🔵';
      winnerColor = P1_COLOR;
    } else if (p2Score > p1Score) {
      winnerMsg = `${p2Name} wins! 🎉`;
      winnerEmoji = '🩷';
      winnerColor = P2_COLOR;
    } else {
      winnerMsg = `It\'s a tie! You\'re both amazing!`;
      winnerEmoji = '🤝';
      winnerColor = '#C77DFF';
    }

    document.getElementById('tp-game').innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align:center; max-width:420px; margin:0 auto; padding:var(--space-8); border:4px solid ${winnerColor};">
        <div style="font-size:5rem; margin-bottom:var(--space-3);">🏆</div>
        <div style="font-size:var(--text-3xl); font-weight:900; color:${winnerColor}; margin-bottom:var(--space-5);">${winnerMsg}</div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:var(--space-4); margin-bottom:var(--space-6);">
          <div style="padding:var(--space-4); border-radius:var(--radius-xl); background:${P1_COLOR}15; border:3px solid ${P1_COLOR};">
            <div style="font-size:var(--text-lg); font-weight:900; color:${P1_COLOR}; margin-bottom:var(--space-2);">🔵 ${p1Name}</div>
            <div style="font-size:var(--text-4xl); font-weight:900; color:${P1_COLOR};">${p1Score}</div>
            <div style="font-size:var(--text-sm); color:var(--theme-text-muted);">points</div>
            <div style="margin-top:var(--space-2);">${'⭐'.repeat(p1Score)}</div>
          </div>
          <div style="padding:var(--space-4); border-radius:var(--radius-xl); background:${P2_COLOR}15; border:3px solid ${P2_COLOR};">
            <div style="font-size:var(--text-lg); font-weight:900; color:${P2_COLOR}; margin-bottom:var(--space-2);">🩷 ${p2Name}</div>
            <div style="font-size:var(--text-4xl); font-weight:900; color:${P2_COLOR};">${p2Score}</div>
            <div style="font-size:var(--text-sm); color:var(--theme-text-muted);">points</div>
            <div style="margin-top:var(--space-2);">${'⭐'.repeat(p2Score)}</div>
          </div>
        </div>

        <div style="font-size:var(--text-lg); font-weight:700; color:var(--theme-text-muted); margin-bottom:var(--space-6);">
          You are both AMAZING players! Keep learning! 🌟
        </div>

        <div style="display:flex; gap:var(--space-3); justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary press-effect" id="tp-play-again" style="font-size:var(--text-lg);">Play Again! 🎮</button>
          <button class="btn btn-outline press-effect" id="tp-go-home" style="font-size:var(--text-lg);">🏠 Home</button>
        </div>
      </div>
    `;

    document.getElementById('tp-play-again').addEventListener('click', () => renderTwoPlayer(router, params));
    document.getElementById('tp-go-home').addEventListener('click', () => router.navigate('home'));

    Speech.speak(`Game over! ${winnerMsg} ${p1Name} got ${p1Score} points and ${p2Name} got ${p2Score} points! You are both superstars!`);
  }
}
