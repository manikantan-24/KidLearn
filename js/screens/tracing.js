/**
 * Akshara Tracing Module
 * Letter and Number tracing game using HTML Canvas
 * Touch + mouse support, path-following detection
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, showCelebration, Confetti } from '../core/rewards.js';
import { VOWELS as K_VOWELS, CONSONANTS as K_CONS } from '../../data/kannada-content.js';
import { VOWELS as T_VOWELS, CONSONANTS as T_CONS } from '../../data/tamil-content.js';
import { VOWELS as H_VOWELS, CONSONANTS as H_CONS } from '../../data/hindi-content.js';

// ============================================================
// GUIDE PATHS — key points for each letter/number (straight-line approx)
// Canvas coords within 200x200 box, scaled to canvas size
// ============================================================
const LETTER_PATHS = {
  A: [{x:100,y:10},{x:40,y:190},{x:100,y:10},{x:160,y:190},{x:65,y:120},{x:135,y:120}],
  B: [{x:50,y:10},{x:50,y:190},{x:50,y:10},{x:110,y:10},{x:130,y:30},{x:130,y:80},{x:110,y:100},{x:50,y:100},{x:110,y:100},{x:135,y:130},{x:135,y:165},{x:110,y:190},{x:50,y:190}],
  C: [{x:150,y:40},{x:100,y:10},{x:50,y:50},{x:40,y:100},{x:50,y:150},{x:100,y:190},{x:150,y:160}],
  D: [{x:50,y:10},{x:50,y:190},{x:50,y:10},{x:100,y:10},{x:140,y:50},{x:150,y:100},{x:140,y:150},{x:100,y:190},{x:50,y:190}],
  E: [{x:140,y:10},{x:50,y:10},{x:50,y:190},{x:140,y:190},{x:50,y:100},{x:120,y:100}],
  F: [{x:140,y:10},{x:50,y:10},{x:50,y:190},{x:50,y:100},{x:120,y:100}],
  G: [{x:150,y:40},{x:100,y:10},{x:50,y:50},{x:40,y:100},{x:50,y:150},{x:100,y:190},{x:150,y:160},{x:150,y:100},{x:110,y:100}],
  H: [{x:50,y:10},{x:50,y:190},{x:50,y:100},{x:150,y:100},{x:150,y:10},{x:150,y:190}],
  I: [{x:70,y:10},{x:130,y:10},{x:100,y:10},{x:100,y:190},{x:70,y:190},{x:130,y:190}],
  J: [{x:70,y:10},{x:130,y:10},{x:130,y:160},{x:110,y:190},{x:80,y:190},{x:60,y:170},{x:60,y:150}],
  K: [{x:50,y:10},{x:50,y:190},{x:50,y:100},{x:140,y:10},{x:50,y:100},{x:140,y:190}],
  L: [{x:50,y:10},{x:50,y:190},{x:150,y:190}],
  M: [{x:40,y:190},{x:40,y:10},{x:100,y:100},{x:160,y:10},{x:160,y:190}],
  N: [{x:50,y:190},{x:50,y:10},{x:150,y:190},{x:150,y:10}],
  O: [{x:100,y:10},{x:50,y:50},{x:40,y:100},{x:50,y:150},{x:100,y:190},{x:150,y:150},{x:160,y:100},{x:150,y:50},{x:100,y:10}],
  P: [{x:50,y:190},{x:50,y:10},{x:110,y:10},{x:135,y:35},{x:135,y:80},{x:110,y:100},{x:50,y:100}],
  Q: [{x:100,y:10},{x:50,y:50},{x:40,y:100},{x:50,y:150},{x:100,y:190},{x:150,y:150},{x:160,y:100},{x:150,y:50},{x:100,y:10},{x:120,y:160},{x:155,y:195}],
  R: [{x:50,y:190},{x:50,y:10},{x:110,y:10},{x:135,y:35},{x:135,y:80},{x:110,y:100},{x:50,y:100},{x:110,y:100},{x:150,y:190}],
  S: [{x:140,y:30},{x:100,y:10},{x:60,y:30},{x:60,y:80},{x:100,y:100},{x:140,y:120},{x:140,y:170},{x:100,y:190},{x:60,y:170}],
  T: [{x:40,y:10},{x:160,y:10},{x:100,y:10},{x:100,y:190}],
  U: [{x:50,y:10},{x:50,y:160},{x:70,y:185},{x:100,y:190},{x:130,y:185},{x:150,y:160},{x:150,y:10}],
  V: [{x:40,y:10},{x:100,y:190},{x:160,y:10}],
  W: [{x:30,y:10},{x:60,y:190},{x:100,y:100},{x:140,y:190},{x:170,y:10}],
  X: [{x:40,y:10},{x:160,y:190},{x:100,y:100},{x:160,y:10},{x:40,y:190}],
  Y: [{x:40,y:10},{x:100,y:100},{x:160,y:10},{x:100,y:100},{x:100,y:190}],
  Z: [{x:40,y:10},{x:160,y:10},{x:40,y:190},{x:160,y:190}],
};

const NUMBER_PATHS = {
  0: [{x:100,y:10},{x:50,y:50},{x:40,y:100},{x:50,y:150},{x:100,y:190},{x:150,y:150},{x:160,y:100},{x:150,y:50},{x:100,y:10}],
  1: [{x:70,y:40},{x:100,y:10},{x:100,y:190},{x:70,y:190},{x:130,y:190}],
  2: [{x:50,y:50},{x:70,y:20},{x:130,y:20},{x:150,y:50},{x:150,y:80},{x:50,y:170},{x:50,y:190},{x:150,y:190}],
  3: [{x:50,y:20},{x:140,y:20},{x:140,y:90},{x:90,y:100},{x:140,y:110},{x:140,y:175},{x:50,y:190}],
  4: [{x:130,y:190},{x:130,y:10},{x:30,y:130},{x:160,y:130}],
  5: [{x:150,y:10},{x:50,y:10},{x:50,y:100},{x:110,y:90},{x:150,y:120},{x:150,y:165},{x:110,y:190},{x:60,y:180}],
  6: [{x:140,y:30},{x:100,y:10},{x:60,y:40},{x:40,y:100},{x:50,y:155},{x:90,y:190},{x:140,y:175},{x:150,y:130},{x:130,y:100},{x:80,y:95},{x:50,y:115}],
  7: [{x:40,y:10},{x:160,y:10},{x:80,y:190}],
  8: [{x:100,y:100},{x:60,y:70},{x:60,y:30},{x:100,y:10},{x:140,y:30},{x:140,y:70},{x:100,y:100},{x:55,y:130},{x:55,y:170},{x:100,y:190},{x:145,y:170},{x:145,y:130},{x:100,y:100}],
  9: [{x:60,y:170},{x:100,y:190},{x:140,y:165},{x:160,y:120},{x:150,y:70},{x:110,y:40},{x:70,y:40},{x:45,y:70},{x:45,y:110},{x:70,y:135},{x:120,y:140},{x:155,y:130}],
};

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const NUMBERS = '0123456789'.split('');

// Build script alphabet arrays from language content
function _mkAlpha(vowels, cons, lang) {
  return [
    ...vowels.map(v => ({ char: v.letter, roman: v.roman, meaning: v.wordMeaning, lang })),
    ...cons.map(c => ({ char: c.letter, roman: c.roman, meaning: c.wordMeaning, lang })),
  ];
}
const KANNADA_LETTERS = _mkAlpha(K_VOWELS, K_CONS, 'Kannada');
const TAMIL_LETTERS   = _mkAlpha(T_VOWELS, T_CONS, 'Tamil');
const HINDI_LETTERS   = _mkAlpha(H_VOWELS, H_CONS, 'Hindi');

const SCRIPT_MODES = new Set(['kannada', 'tamil', 'hindi']);

let tracingState = {};

export function renderTracing(router, params = {}) {
  const screen = document.getElementById('screen-tracing');
  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <!-- Header -->
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" id="tracing-back-btn" aria-label="Go back">←</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">✏️</span>
          <div>
            <div class="section-title">Tracing</div>
            <div class="section-subtitle" id="tracing-subtitle">Trace letters and numbers!</div>
          </div>
        </div>
      </div>

      <!-- Menu -->
      <div id="tracing-menu" class="animate-fade-in-up">
        <div style="font-size: var(--text-xs); font-weight: 800; color: var(--theme-text-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-3);">English</div>
        <div class="grid gap-4" style="grid-template-columns: 1fr 1fr; max-width: 400px; margin: 0 auto var(--space-6);">
          <button class="card press-effect hover-lift text-center" id="tracing-menu-letters" style="cursor:pointer; border: 2px solid #C77DFF;" aria-label="Trace Letters">
            <div style="font-size: 3.5rem; margin-bottom: var(--space-2);">🔤</div>
            <div style="font-weight: 900; font-size: var(--text-xl);">Letters</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Trace A–Z!</div>
          </button>
          <button class="card press-effect hover-lift text-center" id="tracing-menu-numbers" style="cursor:pointer; border: 2px solid #4D96FF;" aria-label="Trace Numbers">
            <div style="font-size: 3.5rem; margin-bottom: var(--space-2);">🔢</div>
            <div style="font-weight: 900; font-size: var(--text-xl);">Numbers</div>
            <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">Trace 0–9!</div>
          </button>
        </div>

        <div style="font-size: var(--text-xs); font-weight: 800; color: var(--theme-text-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-3);">Indian Languages</div>
        <div class="grid gap-4" style="grid-template-columns: 1fr 1fr 1fr; max-width: 500px; margin: 0 auto;">
          <button class="card press-effect hover-lift text-center" id="tracing-menu-kannada" style="cursor:pointer; border: 2px solid #FF6B9D;" aria-label="Trace Kannada">
            <div style="font-size: 2.8rem; margin-bottom: var(--space-2); font-family: sans-serif;">ಕ</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Kannada</div>
            <div style="font-size: var(--text-xs); color: var(--theme-text-muted);">ಅ to ಹ</div>
          </button>
          <button class="card press-effect hover-lift text-center" id="tracing-menu-tamil" style="cursor:pointer; border: 2px solid #FFD166;" aria-label="Trace Tamil">
            <div style="font-size: 2.8rem; margin-bottom: var(--space-2); font-family: sans-serif;">த</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Tamil</div>
            <div style="font-size: var(--text-xs); color: var(--theme-text-muted);">அ to ன</div>
          </button>
          <button class="card press-effect hover-lift text-center" id="tracing-menu-hindi" style="cursor:pointer; border: 2px solid #6BCB77;" aria-label="Trace Hindi">
            <div style="font-size: 2.8rem; margin-bottom: var(--space-2); font-family: sans-serif;">क</div>
            <div style="font-weight: 900; font-size: var(--text-lg);">Hindi</div>
            <div style="font-size: var(--text-xs); color: var(--theme-text-muted);">अ to ज्ञ</div>
          </button>
        </div>
      </div>

      <!-- Game Area -->
      <div id="tracing-game" style="display:none; text-align: center;">
        <div style="margin-bottom: var(--space-2);">
          <span id="tracing-progress-text" style="font-size: var(--text-lg); font-weight: 700; color: var(--theme-text-muted);"></span>
        </div>

        <!-- Romanisation + meaning shown for script modes -->
        <div id="tracing-roman" style="min-height: 26px; font-size: var(--text-lg); font-weight: 800; color: var(--color-primary); margin-bottom: var(--space-2);"></div>

        <div style="position: relative; display: inline-block;">
          <canvas id="tracing-canvas" width="280" height="280"
            style="border: 3px solid var(--theme-border); border-radius: var(--radius-2xl); background: white; touch-action: none; cursor: crosshair; display: block; margin: 0 auto;">
          </canvas>
        </div>

        <div id="tracing-feedback" style="min-height: 48px; margin-top: var(--space-4); font-size: var(--text-2xl); font-weight: 900;"></div>

        <div style="display: flex; gap: var(--space-3); justify-content: center; margin-top: var(--space-4); flex-wrap: wrap;">
          <button class="btn btn-outline btn-sm press-effect" id="tracing-clear-btn">🗑️ Clear</button>
          <button class="btn btn-primary press-effect" id="tracing-check-btn">✅ Check!</button>
          <button class="btn btn-ghost btn-sm press-effect" id="tracing-skip-btn">Skip →</button>
        </div>
        <div style="margin-top: var(--space-3);">
          <button class="btn btn-ghost btn-sm" id="tracing-menu-btn">← Back to Menu</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('tracing-back-btn').addEventListener('click', () => {
    if (tracingState.mode) showMenu();
    else router.navigate('home');
  });
  document.getElementById('tracing-menu-letters').addEventListener('click', () => startTracing('letters'));
  document.getElementById('tracing-menu-numbers').addEventListener('click', () => startTracing('numbers'));
  document.getElementById('tracing-menu-kannada').addEventListener('click', () => startTracing('kannada'));
  document.getElementById('tracing-menu-tamil').addEventListener('click',   () => startTracing('tamil'));
  document.getElementById('tracing-menu-hindi').addEventListener('click',   () => startTracing('hindi'));
  document.getElementById('tracing-clear-btn').addEventListener('click', clearCanvas);
  document.getElementById('tracing-check-btn').addEventListener('click', checkTracing);
  document.getElementById('tracing-skip-btn').addEventListener('click', nextItem);
  document.getElementById('tracing-menu-btn').addEventListener('click', showMenu);

  // ============================================================
  function showMenu() {
    tracingState = {};
    document.getElementById('tracing-menu').style.display = '';
    document.getElementById('tracing-game').style.display = 'none';
    document.getElementById('tracing-subtitle').textContent = 'Trace letters and numbers!';
  }

  function startTracing(mode) {
    let items;
    if      (mode === 'letters')  items = LETTERS.map(ch => ({ char: ch, roman: ch }));
    else if (mode === 'numbers')  items = NUMBERS.map(ch => ({ char: String(ch), roman: String(ch) }));
    else if (mode === 'kannada')  items = [...KANNADA_LETTERS];
    else if (mode === 'tamil')    items = [...TAMIL_LETTERS];
    else if (mode === 'hindi')    items = [...HINDI_LETTERS];

    tracingState = {
      mode,
      items,
      isScript: SCRIPT_MODES.has(mode),
      index: 0,
      drawnPoints: [],
      isDrawing: false,
    };

    document.getElementById('tracing-menu').style.display = 'none';
    document.getElementById('tracing-game').style.display = '';

    setupCanvas();
    loadItem();
  }

  function loadItem() {
    const { items, index, mode, isScript } = tracingState;
    if (index >= items.length) { finishSession(); return; }

    const item = items[index];
    tracingState.drawnPoints = [];
    tracingState.isDrawing = false;

    document.getElementById('tracing-progress-text').textContent = `${index + 1} / ${items.length}`;
    document.getElementById('tracing-feedback').textContent = '';

    const romanEl = document.getElementById('tracing-roman');
    if (isScript) {
      romanEl.textContent = item.roman + (item.meaning ? '  ·  ' + item.meaning : '');
    } else {
      romanEl.textContent = '';
    }

    drawGuide(item);

    if (isScript) {
      Speech.speak(`Trace the ${mode} letter: ${item.roman}`);
    } else if (mode === 'letters') {
      Speech.speak(`Trace the letter ${item.char}`);
    } else {
      Speech.speak(`Trace the number ${item.char}`);
    }
  }

  function setupCanvas() {
    const canvas = document.getElementById('tracing-canvas');
    const fresh = canvas.cloneNode(true);
    canvas.parentNode.replaceChild(fresh, canvas);

    const c = document.getElementById('tracing-canvas');
    c.addEventListener('mousedown',  e => { e.preventDefault(); startDraw(e, c); });
    c.addEventListener('mousemove',  e => { e.preventDefault(); draw(e, c); });
    c.addEventListener('mouseup',    e => { e.preventDefault(); endDraw(); });
    c.addEventListener('mouseleave', () => endDraw());
    c.addEventListener('touchstart', e => { e.preventDefault(); startDraw(e.touches[0], c); }, { passive: false });
    c.addEventListener('touchmove',  e => { e.preventDefault(); draw(e.touches[0], c); },      { passive: false });
    c.addEventListener('touchend',   e => { e.preventDefault(); endDraw(); },                  { passive: false });
  }

  function getPos(e, canvas) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width  / rect.width),
      y: (e.clientY - rect.top)  * (canvas.height / rect.height),
    };
  }

  function startDraw(e, canvas) {
    tracingState.isDrawing = true;
    const pos = getPos(e, canvas);
    tracingState.drawnPoints.push(pos);
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e, canvas) {
    if (!tracingState.isDrawing) return;
    const pos = getPos(e, canvas);
    tracingState.drawnPoints.push(pos);
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#4D96FF';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function endDraw() {
    tracingState.isDrawing = false;
  }

  function clearCanvas() {
    tracingState.drawnPoints = [];
    const { items, index } = tracingState;
    drawGuide(items[index]);
    document.getElementById('tracing-feedback').textContent = '';
    SFX.tap();
  }

  // ============================================================
  function drawGuide(item) {
    const canvas = document.getElementById('tracing-canvas');
    const ctx    = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const char = item.char;

    ctx.clearRect(0, 0, W, H);

    if (tracingState.isScript) {
      // Ghost character — large, faint fill
      ctx.font = `bold ${Math.floor(W * 0.52)}px "Noto Sans Kannada","Noto Sans Tamil","Noto Sans Devanagari",sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(180,180,255,0.28)';
      ctx.fillText(char, W / 2, H / 2);

      // Outline the ghost so kids can see the shape clearly
      ctx.strokeStyle = 'rgba(100,70,200,0.45)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([]);
      ctx.strokeText(char, W / 2, H / 2);

      // Small "trace over me" hint at bottom
      ctx.font = '11px sans-serif';
      ctx.fillStyle = 'rgba(100,100,130,0.7)';
      ctx.textBaseline = 'bottom';
      ctx.fillText('✏️  trace over the letter', W / 2, H - 6);
      return;
    }

    // English letters / numbers — ghost + dotted guide path
    ctx.fillStyle = 'rgba(200,200,255,0.3)';
    ctx.font = `bold ${Math.floor(W * 0.65)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(char, W / 2, H / 2);

    const pathMap = tracingState.mode === 'letters' ? LETTER_PATHS : NUMBER_PATHS;
    const path = pathMap[char] || pathMap[String(char)];
    if (!path) return;

    const scale = W / 200;
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(120,80,220,0.5)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    path.forEach((pt, i) => {
      const px = pt.x * scale;
      const py = pt.y * scale;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    if (path.length > 0) {
      ctx.fillStyle = '#6BCB77';
      ctx.beginPath();
      ctx.arc(path[0].x * scale, path[0].y * scale, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.font = 'bold 10px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('GO', path[0].x * scale, path[0].y * scale);
    }
  }

  // ============================================================
  function checkTracing() {
    const { items, index, drawnPoints, mode, isScript } = tracingState;
    const item = items[index];
    const char = item.char;
    const canvas = document.getElementById('tracing-canvas');

    if (isScript) {
      if (drawnPoints.length < 15) {
        document.getElementById('tracing-feedback').innerHTML =
          `<span style="color:#FF6B35;">Draw more! Keep going! ✏️</span>`;
        Speech.speak('Keep drawing! Trace the letter!');
        return;
      }
      const xs = drawnPoints.map(p => p.x);
      const ys = drawnPoints.map(p => p.y);
      const spanX = Math.max(...xs) - Math.min(...xs);
      const spanY = Math.max(...ys) - Math.min(...ys);
      if (spanX > canvas.width * 0.25 || spanY > canvas.height * 0.25) {
        onSuccess(item);
      } else {
        SFX.wrong();
        document.getElementById('tracing-feedback').innerHTML =
          `<span style="color:#FF6B35;">Try tracing the whole letter! 🖊️</span>`;
        Speech.speak('Try again! Trace the whole letter!');
      }
      return;
    }

    // English letters/numbers — path-coverage check
    if (drawnPoints.length < 20) {
      document.getElementById('tracing-feedback').innerHTML =
        `<span style="color:#FF6B35;">Draw more! Keep going! ✏️</span>`;
      Speech.speak('Keep drawing! Trace the whole letter!');
      return;
    }

    const pathMap  = mode === 'letters' ? LETTER_PATHS : NUMBER_PATHS;
    const guidePath = pathMap[char] || pathMap[String(char)];
    const scale    = canvas.width / 200;
    const TOLERANCE = 50 * scale;

    const denseGuide = [];
    for (let i = 0; i < guidePath.length - 1; i++) {
      const a = guidePath[i], b = guidePath[i + 1];
      for (let t = 0; t <= 1; t += 0.1) {
        denseGuide.push({
          x: (a.x + (b.x - a.x) * t) * scale,
          y: (a.y + (b.y - a.y) * t) * scale,
        });
      }
    }

    let covered = 0;
    for (const gp of denseGuide) {
      if (drawnPoints.some(dp => {
        const dx = dp.x - gp.x, dy = dp.y - gp.y;
        return Math.sqrt(dx*dx + dy*dy) < TOLERANCE;
      })) covered++;
    }

    if (covered / denseGuide.length >= 0.45) {
      onSuccess(item);
    } else {
      SFX.wrong();
      document.getElementById('tracing-feedback').innerHTML =
        `<span style="color:#FF6B35;">Try again! Follow the dotted path! 🖊️</span>`;
      Speech.speak('Try again! Follow the dotted line!');
    }
  }

  function onSuccess(item) {
    const { mode, isScript } = tracingState;
    SFX.correct();
    Confetti.launch(40);

    let label, spoken;
    if (isScript) {
      label  = `${item.char}  (${item.roman}${item.meaning ? ' · ' + item.meaning : ''})`;
      spoken = `Amazing! You traced the ${mode} letter ${item.roman}! Great job!`;
    } else if (mode === 'letters') {
      label  = `letter ${item.char}`;
      spoken = `Amazing! You traced the letter ${item.char}! Great job!`;
    } else {
      label  = `number ${item.char}`;
      spoken = `Amazing! You traced the number ${item.char}! Great job!`;
    }

    document.getElementById('tracing-feedback').innerHTML =
      `<span style="color:#6BCB77;">🌟 Great job! That's ${label}!</span>`;
    awardStars(1);
    LS.updateProgress({ tracingGames: (LS.getProgress().tracingGames || 0) + 1 });
    Speech.speak(spoken);
    setTimeout(nextItem, 2000);
  }

  function nextItem() {
    tracingState.index++;
    if (tracingState.index >= tracingState.items.length) finishSession();
    else loadItem();
  }

  function finishSession() {
    SFX.celebration();
    Confetti.launch(80);
    const labels = { letters: 'A–Z', numbers: '0–9', kannada: 'Kannada', tamil: 'Tamil', hindi: 'Hindi' };
    const type = labels[tracingState.mode] || tracingState.mode;
    document.getElementById('tracing-game').innerHTML = `
      <div class="card animate-fade-in-scale" style="text-align: center; max-width: 400px; margin: 0 auto; padding: var(--space-8);">
        <div style="font-size: 5rem; margin-bottom: var(--space-4);">🎉</div>
        <div style="font-size: var(--text-3xl); font-weight: 900; margin-bottom: var(--space-2);">Amazing!</div>
        <div style="font-size: var(--text-xl); color: var(--theme-text-muted); margin-bottom: var(--space-6);">You traced all ${type}!</div>
        <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary press-effect" id="tracing-again-btn">Play Again 🔄</button>
          <button class="btn btn-outline press-effect" id="tracing-home-btn">🏠 Home</button>
        </div>
      </div>
    `;
    document.getElementById('tracing-again-btn').addEventListener('click', () => startTracing(tracingState.mode));
    document.getElementById('tracing-home-btn').addEventListener('click',  () => router.navigate('home'));
    Speech.speak(`Wow! You finished tracing all ${type}! You are a superstar!`);
  }
}
