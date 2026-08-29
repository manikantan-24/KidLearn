/**
 * Akshara Clock Module
 * Clock reading game — Learn mode + Quiz mode
 * Canvas-drawn analog clock face
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, showCelebration, Confetti } from '../core/rewards.js';

// Try to load external content; fall back to inline
let CLOCK_CONTENT;
try {
  const mod = await import('../../data/content-additions.js');
  CLOCK_CONTENT = mod.CLOCK_CONTENT;
} catch (e) { CLOCK_CONTENT = null; }

// Inline fallback content
const CLOCK_TIMES = CLOCK_CONTENT?.times || [
  { hours: 1, minutes: 0, label: '1 o\'clock', type: 'oclock' },
  { hours: 2, minutes: 0, label: '2 o\'clock', type: 'oclock' },
  { hours: 3, minutes: 0, label: '3 o\'clock', type: 'oclock' },
  { hours: 4, minutes: 0, label: '4 o\'clock', type: 'oclock' },
  { hours: 5, minutes: 0, label: '5 o\'clock', type: 'oclock' },
  { hours: 6, minutes: 0, label: '6 o\'clock', type: 'oclock' },
  { hours: 7, minutes: 0, label: '7 o\'clock', type: 'oclock' },
  { hours: 8, minutes: 0, label: '8 o\'clock', type: 'oclock' },
  { hours: 9, minutes: 0, label: '9 o\'clock', type: 'oclock' },
  { hours: 10, minutes: 0, label: '10 o\'clock', type: 'oclock' },
  { hours: 11, minutes: 0, label: '11 o\'clock', type: 'oclock' },
  { hours: 12, minutes: 0, label: '12 o\'clock', type: 'oclock' },
  { hours: 1, minutes: 30, label: 'half past 1', type: 'halfpast' },
  { hours: 2, minutes: 30, label: 'half past 2', type: 'halfpast' },
  { hours: 3, minutes: 30, label: 'half past 3', type: 'halfpast' },
  { hours: 4, minutes: 30, label: 'half past 4', type: 'halfpast' },
  { hours: 5, minutes: 30, label: 'half past 5', type: 'halfpast' },
  { hours: 6, minutes: 30, label: 'half past 6', type: 'halfpast' },
  { hours: 7, minutes: 30, label: 'half past 7', type: 'halfpast' },
  { hours: 8, minutes: 30, label: 'half past 8', type: 'halfpast' },
  { hours: 9, minutes: 30, label: 'half past 9', type: 'halfpast' },
  { hours: 10, minutes: 30, label: 'half past 10', type: 'halfpast' },
];

let clockState = {};

// ============================================================
// CLOCK DRAWING
// ============================================================
function drawClock(canvas, hours, minutes) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const r = W * 0.42;

  ctx.clearRect(0, 0, W, H);

  // Clock face
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#fff8f0';
  ctx.fill();
  ctx.strokeStyle = '#4D96FF';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Hour ticks & numbers
  for (let i = 1; i <= 12; i++) {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
    const tickOuter = r * 0.92;
    const tickInner = r * 0.8;

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * tickOuter, cy + Math.sin(angle) * tickOuter);
    ctx.lineTo(cx + Math.cos(angle) * tickInner, cy + Math.sin(angle) * tickInner);
    ctx.stroke();

    // Numbers
    ctx.fillStyle = '#1e293b';
    ctx.font = `bold ${r * 0.22}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const numR = r * 0.68;
    ctx.fillText(i, cx + Math.cos(angle) * numR, cy + Math.sin(angle) * numR);
  }

  // Minute ticks
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue;
    const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r * 0.92, cy + Math.sin(angle) * r * 0.92);
    ctx.lineTo(cx + Math.cos(angle) * r * 0.86, cy + Math.sin(angle) * r * 0.86);
    ctx.stroke();
  }

  // Hour hand
  const hourAngle = ((hours % 12 + minutes / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(hourAngle) * r * 0.55, cy + Math.sin(hourAngle) * r * 0.55);
  ctx.stroke();

  // Minute hand
  const minuteAngle = (minutes / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#4D96FF';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(minuteAngle) * r * 0.78, cy + Math.sin(minuteAngle) * r * 0.78);
  ctx.stroke();

  // Center dot
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
}

// ============================================================
// RENDER
// ============================================================
export function renderClock(router, params = {}) {
  const screen = document.getElementById('screen-clock');
  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" id="clock-back-btn" aria-label="Go back">←</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">🕐</span>
          <div>
            <div class="section-title">Telling Time</div>
            <div class="section-subtitle" id="clock-subtitle">Learn to read a clock!</div>
          </div>
        </div>
      </div>

      <!-- Menu -->
      <div id="clock-menu" class="animate-fade-in-up">
        <div class="grid gap-4" style="grid-template-columns: 1fr 1fr; max-width: 400px; margin: 0 auto;">
          <button class="card press-effect hover-lift text-center" id="clock-menu-learn" style="cursor:pointer; border: 2px solid #4D96FF;" aria-label="Learn Clock">
            <div style="font-size: 3.5rem; margin-bottom: var(--space-2);">📖</div>
            <div style="font-weight: 900; font-size: var(--text-xl);">Learn</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">See each time!</div>
          </button>
          <button class="card press-effect hover-lift text-center" id="clock-menu-quiz" style="cursor:pointer; border: 2px solid #6BCB77;" aria-label="Quiz Clock">
            <div style="font-size: 3.5rem; margin-bottom: var(--space-2);">🎯</div>
            <div style="font-weight: 900; font-size: var(--text-xl);">Quiz</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Guess the time!</div>
          </button>
        </div>
      </div>

      <!-- Learn Mode -->
      <div id="clock-learn" style="display:none; text-align: center;">
        <div style="margin-bottom: var(--space-3); font-size: var(--text-lg); color: var(--theme-text-muted);" id="clock-learn-progress"></div>
        <canvas id="clock-learn-canvas" width="260" height="260"
          style="border-radius: var(--radius-2xl); display: block; margin: 0 auto; box-shadow: 0 4px 24px rgba(77,150,255,0.15);">
        </canvas>
        <div id="clock-learn-label" style="font-size: var(--text-3xl); font-weight: 900; margin-top: var(--space-4); color: var(--color-primary);"></div>
        <div style="display: flex; gap: var(--space-3); justify-content: center; margin-top: var(--space-5); flex-wrap: wrap;">
          <button class="btn btn-outline press-effect" id="clock-learn-prev">← Prev</button>
          <button class="btn btn-primary press-effect" id="clock-learn-speak">🔊 Say It!</button>
          <button class="btn btn-outline press-effect" id="clock-learn-next">Next →</button>
        </div>
        <button class="btn btn-ghost btn-sm" style="margin-top: var(--space-3);" id="clock-learn-back">← Menu</button>
      </div>

      <!-- Quiz Mode -->
      <div id="clock-quiz" style="display:none; text-align: center;">
        <div style="margin-bottom: var(--space-3);">
          <span id="clock-quiz-progress" style="font-size: var(--text-lg); font-weight: 700; color: var(--theme-text-muted);"></span>
          <span style="margin-left: var(--space-4); font-size: var(--text-lg);">⭐ <span id="clock-quiz-score">0</span></span>
        </div>
        <div style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-4);" id="clock-quiz-question">What time is this? 🕐</div>
        <canvas id="clock-quiz-canvas" width="220" height="220"
          style="border-radius: var(--radius-2xl); display: block; margin: 0 auto; box-shadow: 0 4px 24px rgba(77,150,255,0.15);">
        </canvas>
        <div id="clock-quiz-feedback" style="min-height: 44px; font-size: var(--text-2xl); font-weight: 900; margin-top: var(--space-4);"></div>
        <div class="game-options" id="clock-quiz-options" style="margin-top: var(--space-4); max-width: 440px; margin-left: auto; margin-right: auto;"></div>
        <button class="btn btn-ghost btn-sm" style="margin-top: var(--space-4);" id="clock-quiz-back">← Menu</button>
      </div>
    </div>
  `;

  document.getElementById('clock-back-btn').addEventListener('click', () => {
    const learnVisible = document.getElementById('clock-learn').style.display !== 'none';
    const quizVisible = document.getElementById('clock-quiz').style.display !== 'none';
    if (learnVisible || quizVisible) {
      showClockMenu();
    } else {
      router.navigate('home');
    }
  });

  document.getElementById('clock-menu-learn').addEventListener('click', startLearnMode);
  document.getElementById('clock-menu-quiz').addEventListener('click', startQuizMode);
  document.getElementById('clock-learn-back').addEventListener('click', showClockMenu);
  document.getElementById('clock-quiz-back').addEventListener('click', showClockMenu);

  function showClockMenu() {
    document.getElementById('clock-menu').style.display = '';
    document.getElementById('clock-learn').style.display = 'none';
    document.getElementById('clock-quiz').style.display = 'none';
    document.getElementById('clock-subtitle').textContent = 'Learn to read a clock!';
  }

  // ---- LEARN MODE ----
  function startLearnMode() {
    clockState = { mode: 'learn', index: 0 };
    document.getElementById('clock-menu').style.display = 'none';
    document.getElementById('clock-learn').style.display = '';
    document.getElementById('clock-quiz').style.display = 'none';
    document.getElementById('clock-subtitle').textContent = 'Learn mode';

    document.getElementById('clock-learn-prev').addEventListener('click', () => {
      clockState.index = (clockState.index - 1 + CLOCK_TIMES.length) % CLOCK_TIMES.length;
      renderLearnItem();
    });
    document.getElementById('clock-learn-next').addEventListener('click', () => {
      clockState.index = (clockState.index + 1) % CLOCK_TIMES.length;
      renderLearnItem();
    });
    document.getElementById('clock-learn-speak').addEventListener('click', () => {
      const t = CLOCK_TIMES[clockState.index];
      Speech.speak(`The time is ${t.label}`);
      SFX.tap();
    });

    renderLearnItem();
  }

  function renderLearnItem() {
    const t = CLOCK_TIMES[clockState.index];
    const canvas = document.getElementById('clock-learn-canvas');
    drawClock(canvas, t.hours, t.minutes);
    document.getElementById('clock-learn-label').textContent = `🕐 ${t.label}`;
    document.getElementById('clock-learn-progress').textContent = `${clockState.index + 1} / ${CLOCK_TIMES.length}`;
    Speech.speak(`The time is ${t.label}`);
  }

  // ---- QUIZ MODE ----
  function startQuizMode() {
    const shuffled = [...CLOCK_TIMES].sort(() => Math.random() - 0.5).slice(0, 10);
    clockState = {
      mode: 'quiz',
      questions: shuffled,
      index: 0,
      score: 0,
      answered: false,
    };

    document.getElementById('clock-menu').style.display = 'none';
    document.getElementById('clock-learn').style.display = 'none';
    document.getElementById('clock-quiz').style.display = '';
    document.getElementById('clock-subtitle').textContent = 'Quiz mode';

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const { questions, index, score } = clockState;
    if (index >= questions.length) {
      finishQuiz();
      return;
    }

    clockState.answered = false;
    const q = questions[index];
    document.getElementById('clock-quiz-progress').textContent = `Question ${index + 1} / ${questions.length}`;
    document.getElementById('clock-quiz-score').textContent = score;
    document.getElementById('clock-quiz-feedback').textContent = '';

    const canvas = document.getElementById('clock-quiz-canvas');
    drawClock(canvas, q.hours, q.minutes);

    // Generate 3 distractors of same type
    const sameType = CLOCK_TIMES.filter(t => t.type === q.type && t.label !== q.label);
    const distractors = sameType.sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...distractors, q].sort(() => Math.random() - 0.5);

    const optionsEl = document.getElementById('clock-quiz-options');
    optionsEl.innerHTML = '';
    optionsEl.style.display = 'grid';
    optionsEl.style.gridTemplateColumns = '1fr 1fr';
    optionsEl.style.gap = 'var(--space-3)';

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'game-option press-effect';
      btn.style.cssText = 'font-size: var(--text-lg); font-weight: 700; padding: var(--space-3); border-radius: var(--radius-xl); border: 2px solid var(--theme-border); background: var(--theme-surface); cursor: pointer;';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => answerQuiz(opt.label === q.label, btn, q));
      optionsEl.appendChild(btn);
    });

    Speech.speak(`What time does this clock show?`);
  }

  function answerQuiz(correct, btn, q) {
    if (clockState.answered) return;
    clockState.answered = true;

    if (correct) {
      SFX.correct();
      btn.style.background = '#6BCB77';
      btn.style.borderColor = '#6BCB77';
      btn.style.color = 'white';
      document.getElementById('clock-quiz-feedback').innerHTML = `<span style="color:#6BCB77;">✅ Yes! It's ${q.label}!</span>`;
      clockState.score++;
      awardStars(1);
      Speech.speak(`That's right! The time is ${q.label}!`);
    } else {
      SFX.wrong();
      btn.style.background = '#FF6B9D';
      btn.style.borderColor = '#FF6B9D';
      btn.style.color = 'white';
      document.getElementById('clock-quiz-feedback').innerHTML = `<span style="color:#FF6B35;">The time is ${q.label}. Try the next one!</span>`;
      Speech.speak(`The time is ${q.label}. Keep trying!`);
    }

    setTimeout(() => {
      clockState.index++;
      renderQuizQuestion();
    }, 1800);
  }

  function finishQuiz() {
    const { score, questions } = clockState;
    SFX.celebration();
    Confetti.launch(70);

    const progress = LS.getProgress();
    LS.updateProgress({ clockGames: (progress.clockGames || 0) + 1 });

    document.getElementById('clock-quiz').innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align:center; max-width: 380px; margin: 0 auto; padding: var(--space-8);">
        <div style="font-size: 5rem; margin-bottom: var(--space-3);">🎉</div>
        <div style="font-size: var(--text-3xl); font-weight: 900; margin-bottom: var(--space-2);">Finished!</div>
        <div style="font-size: var(--text-xl); color: var(--theme-text-muted); margin-bottom: var(--space-4);">
          You got <strong style="color:var(--color-primary);">${score}</strong> out of <strong>${questions.length}</strong>!
        </div>
        <div style="font-size: var(--text-2xl); margin-bottom: var(--space-6);">${score >= 8 ? '🌟🌟🌟' : score >= 5 ? '⭐⭐' : '⭐'}</div>
        <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary press-effect" id="clock-quiz-again">Play Again!</button>
          <button class="btn btn-outline press-effect" id="clock-quiz-home">🏠 Home</button>
        </div>
      </div>
    `;
    document.getElementById('clock-quiz-again').addEventListener('click', () => startQuizMode());
    document.getElementById('clock-quiz-home').addEventListener('click', () => router.navigate('home'));
    Speech.speak(`Great job! You got ${score} out of ${questions.length}!`);
  }
}
