/**
 * Akshara — Science Screen
 * 5 topics: Human Body, Animals & Habitats, Plants & Nature,
 *            States of Matter, Forces & Energy
 * Each topic: Explore (fact cards) + levelled Quiz (L1–L4)
 */

import { SFX, Speech } from '../core/audio.js';
import { LS } from '../core/storage.js';
import { getDefaultLevel, filterByLevel, renderLevelPicker } from '../core/levels.js';
import { SCIENCE_TOPICS, SCIENCE_FACTS, SCIENCE_QUIZ } from '../../data/science-content.js';

// ============================================================
// MAIN RENDER
// ============================================================
export function renderScience(router, params = {}) {
  const screen = document.getElementById('screen-science');
  if (!screen) return;

  const profile  = LS.getProfile() || { age: 6 };
  const progress = LS.getProgress() || {};
  const age      = parseInt(profile.age) || 6;
  const ageRange = [1, 4];
  const level    = parseInt(progress.scienceLevel) || getDefaultLevel(age);
  const topic    = params?.topic || progress.scienceTopic || SCIENCE_TOPICS[0].id;

  injectStyles();

  try {
    const topicPills = SCIENCE_TOPICS.map(t =>
      `<button class="science-topic-pill ${t.id === topic ? 'active' : ''}"
        style="--tc1:${t.color1};--tc2:${t.color2};"
        onclick="window.selectScienceTopic('${t.id}')">
        <span style="font-size:1.4rem;">${t.emoji}</span>
        <span>${t.name}</span>
      </button>`
    ).join('');

    const factsHtml = renderFactsPanel(topic);

    screen.innerHTML = `
      <div class="screen-inner">
        <div class="section-header" style="margin-bottom:var(--space-4);">
          <span class="section-emoji" style="font-size:2.5rem;">🔬</span>
          <div>
            <div class="section-title">Science</div>
            <div class="section-subtitle">Explore the world around you!</div>
          </div>
        </div>

        ${renderLevelPicker(level, ageRange, 'window.changeScienceLevel(%L)')}

        <div class="science-topic-row" id="topic-row">${topicPills}</div>

        <div style="display:flex;gap:8px;margin-bottom:var(--space-5);" id="science-tabs">
          <button id="sci-tab-explore" class="tab-pill tab-pill-active" onclick="window.sciTab('explore')">🔭 Explore</button>
          <button id="sci-tab-quiz"    class="tab-pill"                  onclick="window.sciTab('quiz')">🧠 Quiz</button>
        </div>

        <div id="sci-panel-explore">${factsHtml}</div>

        <div id="sci-panel-quiz" style="display:none;">
          <div id="sci-quiz-area"></div>
        </div>
      </div>`;

    wireGlobals(router, params, level, ageRange, topic);
  } catch (err) {
    console.error('[Science] render error:', err);
    screen.innerHTML = `<div class="screen-inner"><div style="padding:2rem;color:red;font-weight:700;">Science failed to load: ${err.message}</div></div>`;
  }
}

// ============================================================
// FACT CARDS
// ============================================================
function renderFactsPanel(topicId) {
  const cats = SCIENCE_FACTS[topicId] || [];
  const meta = SCIENCE_TOPICS.find(t => t.id === topicId);
  return `
    <div class="sci-facts-grid">
      ${cats.map(cat => `
        <div class="sci-fact-card" onclick="window.toggleFactCard(this)">
          <div class="sci-fact-header"
            style="background:linear-gradient(135deg,${meta.color1},${meta.color2});">
            <span style="font-size:2rem;">${cat.emoji}</span>
            <div>
              <div style="font-size:1rem;font-weight:900;color:white;">${cat.category}</div>
              <div style="font-size:0.72rem;color:rgba(255,255,255,.8);font-weight:700;">Tap to reveal facts</div>
            </div>
          </div>
          <div class="sci-fact-body sci-fact-hidden">
            ${cat.facts.map(f => `<div class="sci-fact-item">${f}</div>`).join('')}
          </div>
        </div>`).join('')}
    </div>`;
}

window.toggleFactCard = (card) => {
  SFX.pop?.();
  const body = card.querySelector('.sci-fact-body');
  if (!body) return;
  const opening = body.classList.contains('sci-fact-hidden');
  body.classList.toggle('sci-fact-hidden');
  if (opening) {
    const header = card.querySelector('.sci-fact-header div div:first-child');
    const firstFact = body.querySelector('.sci-fact-item');
    if (header && firstFact) {
      Speech.speak(`${header.textContent.trim()}. ${firstFact.textContent.trim()}`);
    }
  }
};

// ============================================================
// QUIZ ENGINE
// ============================================================
let _pool = [], _idx = 0, _score = 0, _total = 10, _level = 1, _ageRange = [1,1], _topicId = '';

function startQuiz(topicId, level, ageRange) {
  _topicId  = topicId;
  _level    = level;
  _ageRange = ageRange;
  const pool = SCIENCE_QUIZ.filter(q => q.topic === topicId && q.level >= ageRange[0] && q.level <= level);
  _pool  = shuffle(pool);
  _total = Math.min(12, _pool.length);
  _idx   = 0;
  _score = 0;
  renderQuestion();
}

function renderQuestion() {
  const area = document.getElementById('sci-quiz-area');
  if (!area) return;
  if (_idx >= _total) { renderResult(area); return; }

  const q = _pool[_idx];
  const choices = shuffle([...q.choices]);
  const meta = SCIENCE_TOPICS.find(t => t.id === _topicId);

  area.innerHTML = `
    <div class="quiz-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-3);">
        <span style="font-size:0.75rem;font-weight:800;color:var(--theme-text-muted);text-transform:uppercase;">
          ${meta?.emoji || '🔬'} ${meta?.name || 'Science'} · Q${_idx + 1}/${_total}
        </span>
        <span style="font-size:0.8rem;font-weight:900;color:var(--color-primary);">⭐ ${_score}</span>
      </div>
      <div style="background:var(--theme-bg-secondary);border-radius:var(--radius-lg);padding:var(--space-4);margin-bottom:var(--space-3);">
        <div style="font-size:1rem;font-weight:800;color:var(--theme-text-primary);line-height:1.45;">${q.q}</div>
      </div>
      <div class="quiz-choices">
        ${choices.map((c, i) => `
          <button class="choice-btn" id="sc${i}"
            data-c="${String(c).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
            data-a="${String(q.a).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
            onclick="window.sciAnswer(this.dataset.c,this.dataset.a)">${c}</button>`).join('')}
      </div>
    </div>`;

  setTimeout(() => Speech.speak(q.q), 400);
}

window.sciAnswer = (chosen, correct) => {
  const isRight = chosen === correct;
  document.querySelectorAll('#screen-science .choice-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.textContent.trim() === correct) btn.classList.add('correct');
    else if (btn.textContent.trim() === chosen && !isRight) btn.classList.add('wrong');
  });
  if (isRight) { SFX.correct(); _score++; Speech.speak("That's right! Well done!"); }
  else         { SFX.wrong(); Speech.speak(`The answer is ${correct}.`); }
  setTimeout(() => { _idx++; renderQuestion(); }, 1800);
};

function renderResult(area) {
  const pct   = _total ? Math.round((_score / _total) * 100) : 0;
  const stars  = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
  const medal  = pct >= 80 ? '🏆' : pct >= 50 ? '🥈' : '🌟';
  const msg    = pct >= 80 ? "You're a science superstar!" : pct >= 50 ? "Great effort — keep exploring!" : "Good try! Review the facts and have another go!";

  const prog = LS.getProgress();
  LS.saveProgress({ ...prog, stars: (prog.stars || 0) + _score, scienceGames: (prog.scienceGames || 0) + 1 });
  document.querySelectorAll('[data-star-count]').forEach(el => { el.textContent = LS.getProgress().stars || 0; });
  SFX.celebration?.();
  Speech.speak(`Quiz complete! You got ${_score} out of ${_total}! ${msg}`);

  area.innerHTML = `
    <div class="quiz-card" style="text-align:center;">
      <div style="font-size:4rem;margin-bottom:var(--space-3);">${medal}</div>
      <div style="font-size:1.6rem;font-weight:900;color:var(--theme-text-primary);margin-bottom:var(--space-2);">${_score} / ${_total}</div>
      <div style="font-size:1.5rem;margin-bottom:var(--space-2);">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <div style="color:var(--theme-text-secondary);font-weight:700;margin-bottom:var(--space-5);">${msg}</div>
      <div style="display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary"   onclick="window.sciTab('quiz')">🔄 Play Again</button>
        <button class="btn btn-secondary" onclick="window.sciTab('explore')">🔭 Explore Facts</button>
      </div>
    </div>`;
}

// ============================================================
// GLOBAL WIRING
// ============================================================
function wireGlobals(router, params, level, ageRange, topic) {
  window.changeScienceLevel = (lvl) => {
    const prog = LS.getProgress();
    LS.saveProgress({ ...prog, scienceLevel: lvl });
    renderScience(router, { ...params, topic: window._sciActiveTopic || topic });
  };

  window._sciActiveTopic = topic;

  window.selectScienceTopic = (id) => {
    SFX.tap?.();
    window._sciActiveTopic = id;
    // update pill active state
    document.querySelectorAll('.science-topic-pill').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('onclick').includes(`'${id}'`));
    });
    // re-render explore panel
    document.getElementById('sci-panel-explore').innerHTML = renderFactsPanel(id);
    // switch back to explore tab
    window.sciTab('explore');
  };

  window.sciTab = (tab) => {
    const isQuiz = tab === 'quiz';
    document.getElementById('sci-panel-explore').style.display = isQuiz ? 'none' : '';
    document.getElementById('sci-panel-quiz').style.display    = isQuiz ? '' : 'none';
    document.getElementById('sci-tab-explore').className = isQuiz ? 'tab-pill' : 'tab-pill tab-pill-active';
    document.getElementById('sci-tab-quiz').className    = isQuiz ? 'tab-pill tab-pill-active' : 'tab-pill';
    if (isQuiz) {
      const prog = LS.getProgress();
      const lvl  = parseInt(prog.scienceLevel) || level;
      startQuiz(window._sciActiveTopic, lvl, ageRange);
    }
  };
}

// ============================================================
// STYLES (injected once)
// ============================================================
function injectStyles() {
  if (document.getElementById('science-style')) return;
  const s = document.createElement('style');
  s.id = 'science-style';
  s.textContent = `
    .science-topic-row{display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;
      scrollbar-width:none;padding-bottom:var(--space-2);margin-bottom:var(--space-4);}
    .science-topic-row::-webkit-scrollbar{display:none;}
    .science-topic-pill{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;
      border-radius:999px;border:2px solid var(--theme-border);background:var(--theme-surface);
      color:var(--theme-text-primary);font-family:inherit;font-size:0.82rem;font-weight:800;
      cursor:pointer;white-space:nowrap;flex-shrink:0;transition:all .18s;}
    .science-topic-pill.active{border-color:var(--tc1);background:linear-gradient(135deg,var(--tc1),var(--tc2));color:white;}
    .sci-facts-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:var(--space-4);}
    .sci-fact-card{border-radius:var(--radius-xl);overflow:hidden;box-shadow:var(--shadow-md);cursor:pointer;transition:transform .2s;}
    .sci-fact-card:hover{transform:translateY(-3px);}
    .sci-fact-header{padding:16px 18px;display:flex;align-items:center;gap:12px;}
    .sci-fact-body{background:var(--theme-surface);padding:12px 18px 16px;}
    .sci-fact-hidden{display:none;}
    .sci-fact-item{font-size:0.82rem;color:var(--theme-text-secondary);padding:5px 0;
      border-bottom:1px solid var(--theme-border);}
    .sci-fact-item:last-child{border-bottom:none;}
    .tab-pill{padding:8px 20px;border-radius:999px;border:2px solid var(--theme-border);
      background:var(--theme-surface);color:var(--theme-text-primary);
      font-family:inherit;font-size:0.9rem;font-weight:800;cursor:pointer;transition:all .18s;}
    .tab-pill-active{border-color:var(--color-primary);background:var(--color-primary);color:#fff;}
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

// ============================================================
// UTIL
// ============================================================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
