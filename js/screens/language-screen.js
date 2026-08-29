/**
 * Akshara — Shared Indian Language Screen Template
 * Used by Kannada, Tamil, and Hindi screens
 * Tabs: Alphabet · Numbers · Words · Phrases · Quiz
 */

import { SFX, Speech } from '../core/audio.js';
import { LS } from '../core/storage.js';
import { renderLevelPicker } from '../core/levels.js';

// ============================================================
// MAIN RENDER (called by each language's thin wrapper)
// ============================================================
export function renderLanguageScreen(router, params, content, screenId) {
  const screen = document.getElementById(`screen-${screenId}`);
  if (!screen) return;

  const { meta, vowels, consonants, numbers, vocab, phrases, quiz } = content;

  const profile   = LS.getProfile() || { age: 6 };
  const progress  = LS.getProgress() || {};
  // Regional language learning always starts from scratch regardless of age,
  // so expose all 4 levels and default to L1.
  const ageRange  = [1, 4];
  const level     = parseInt(progress[`${screenId}Level`]) || 1;
  const activeTab = params?.tab || 'alphabet';
  const activeCat = params?.cat || (vocab[0]?.id || '');

  injectLangStyles();

  try {
    screen.innerHTML = `
      <div class="screen-inner">
        <div class="lang-header">
          <div class="lang-icon-circle" style="background:linear-gradient(135deg,${meta.color1},${meta.color2});">
            <span style="font-size:2rem;font-weight:900;color:white;">${meta.icon}</span>
          </div>
          <div>
            <div class="section-title">${meta.name}</div>
            <div class="section-subtitle">${meta.nativeName} &nbsp;·&nbsp; <em>${meta.greeting}</em> = "${meta.greetingMeaning}"</div>
          </div>
        </div>

        ${renderLevelPicker(level, ageRange, `window.changeLangLevel_${screenId}(%L)`)}

        <div class="lang-tab-bar">
          ${['alphabet','numbers','words','phrases','quiz'].map(t => `
            <button class="lang-tab ${activeTab===t?'lang-tab-active':''}"
              onclick="window.langTab_${screenId}('${t}')">
              ${{alphabet:'🔤 Alphabet',numbers:'🔢 Numbers',words:'📚 Words',phrases:'💬 Phrases',quiz:'🧠 Quiz'}[t]}
            </button>`).join('')}
        </div>

        <div id="lp-alphabet-${screenId}" style="display:${activeTab==='alphabet'?'':'none'}">
          ${renderAlphabetPanel(vowels, consonants, meta, screenId)}
        </div>
        <div id="lp-numbers-${screenId}" style="display:${activeTab==='numbers'?'':'none'}">
          ${renderNumbersPanel(numbers, meta, screenId)}
        </div>
        <div id="lp-words-${screenId}" style="display:${activeTab==='words'?'':'none'}">
          ${renderWordsPanel(vocab, activeCat, meta, screenId)}
        </div>
        <div id="lp-phrases-${screenId}" style="display:${activeTab==='phrases'?'':'none'}">
          ${renderPhrasesPanel(phrases, meta, screenId)}
        </div>
        <div id="lp-quiz-${screenId}" style="display:${activeTab==='quiz'?'':'none'}">
          <div id="lqa-${screenId}"></div>
        </div>
      </div>`;

    wireGlobals(router, params, content, screenId, level, ageRange);
    if (activeTab === 'quiz') startLangQuiz(screenId, quiz, level, ageRange, meta);

  } catch (err) {
    console.error(`[${meta.name}] render error:`, err);
    screen.innerHTML = `<div class="screen-inner"><div style="padding:2rem;color:red;font-weight:700;">${meta.name} failed to load: ${err.message}</div></div>`;
  }
}

// ============================================================
// ALPHABET PANEL
// ============================================================
function renderAlphabetPanel(vowels, consonants, meta, screenId) {
  return `
    <div class="lang-section-label" style="--lc1:${meta.color1};--lc2:${meta.color2};">
      🌟 Vowels &nbsp;<span style="opacity:.7;font-size:.85em;">${meta.vowelGroupName}</span>
    </div>
    <div class="lang-letter-grid">
      ${vowels.map(v => `
        <div class="lang-letter-card" onclick="window.speakLetter_${screenId}('${escapeSingle(v.letter)}','${escapeSingle(v.roman)}','${escapeSingle(v.wordMeaning)}','${escapeSingle(v.word)}')">
          <div class="lang-big-letter" style="color:${meta.color1};">${v.letter}</div>
          <div class="lang-roman">${v.roman}</div>
          <div class="lang-example">${v.word} <span class="lang-meaning">${v.wordMeaning}</span></div>
        </div>`).join('')}
    </div>

    <div class="lang-section-label" style="--lc1:${meta.color1};--lc2:${meta.color2};margin-top:var(--space-6);">
      📖 Consonants &nbsp;<span style="opacity:.7;font-size:.85em;">${meta.consonantGroupName}</span>
    </div>
    <div class="lang-letter-grid">
      ${consonants.map(c => `
        <div class="lang-letter-card" onclick="window.speakLetter_${screenId}('${escapeSingle(c.letter)}','${escapeSingle(c.roman)}','${escapeSingle(c.wordMeaning)}','${escapeSingle(c.word)}')">
          <div class="lang-big-letter" style="color:${meta.color2};">${c.letter}</div>
          <div class="lang-roman">${c.roman}</div>
          <div class="lang-example">${c.word} <span class="lang-meaning">${c.wordMeaning}</span></div>
        </div>`).join('')}
    </div>`;
}

// ============================================================
// NUMBERS PANEL
// ============================================================
function renderNumbersPanel(numbers, meta, screenId) {
  return `
    <div class="lang-section-label" style="--lc1:${meta.color1};--lc2:${meta.color2};">
      🔢 Numbers 1 – 20 &nbsp;<span style="opacity:.7;font-size:.85em;">${meta.numbersGroupName}</span>
    </div>
    <div class="lang-num-grid">
      ${numbers.map(n => `
        <div class="lang-num-card" onclick="window.speakNum_${screenId}('${n.n}','${escapeSingle(n.word)}','${escapeSingle(n.roman)}')">
          <div class="lang-num-digit" style="color:${meta.color1};">${n.n}</div>
          <div class="lang-num-native">${n.word}</div>
          <div class="lang-num-roman">${n.roman}</div>
        </div>`).join('')}
    </div>`;
}

// ============================================================
// WORDS PANEL
// ============================================================
function renderWordsPanel(vocab, activeCat, meta, screenId) {
  const cat = vocab.find(v => v.id === activeCat) || vocab[0];
  return `
    <div class="lang-cat-row">
      ${vocab.map(v => `
        <button class="lang-cat-pill ${v.id===activeCat?'active':''}"
          style="${v.id===activeCat?`background:linear-gradient(135deg,${meta.color1},${meta.color2});color:white;border-color:${meta.color1};`:''}"
          onclick="window.switchLangCat_${screenId}('${v.id}')">
          ${v.emoji} ${v.name}
        </button>`).join('')}
    </div>
    <div class="lang-words-grid" id="lang-words-grid-${screenId}">
      ${renderWordCards(cat, meta, screenId)}
    </div>`;
}

function renderWordCards(cat, meta, screenId) {
  if (!cat) return '';
  return cat.words.map(w => `
    <div class="lang-word-card" onclick="window.speakWord_${screenId}('${escapeSingle(w.native)}','${escapeSingle(w.roman)}','${escapeSingle(w.english)}')">
      <div class="lang-word-emoji">${w.emoji}</div>
      <div class="lang-word-native" style="color:${meta.color1};">${w.native}</div>
      <div class="lang-word-roman">${w.roman}</div>
      <div class="lang-word-english">${w.english}</div>
    </div>`).join('');
}

// ============================================================
// PHRASES PANEL
// ============================================================
function renderPhrasesPanel(phrases, meta, screenId) {
  return `
    <div class="lang-section-label" style="--lc1:${meta.color1};--lc2:${meta.color2};">
      💬 Useful Phrases
    </div>
    <div class="lang-phrase-list">
      ${phrases.map(p => `
        <div class="lang-phrase-card" onclick="window.speakPhrase_${screenId}('${escapeSingle(p.native)}','${escapeSingle(p.roman)}','${escapeSingle(p.english)}')">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
            <div>
              <div class="lang-phrase-native" style="color:${meta.color1};">${p.native}</div>
              <div class="lang-phrase-roman">${p.roman}</div>
            </div>
            <div class="lang-phrase-english">${p.english}</div>
          </div>
          <div class="lang-phrase-tap">🔊 Tap to hear</div>
        </div>`).join('')}
    </div>`;
}

// ============================================================
// QUIZ ENGINE
// ============================================================
let _qState = {};

function startLangQuiz(screenId, quiz, level, ageRange, meta) {
  const pool = quiz.filter(q => q.level >= ageRange[0] && q.level <= level);
  _qState[screenId] = {
    pool: shuffle([...pool]),
    idx: 0,
    score: 0,
    total: Math.min(12, pool.length),
    level,
    ageRange,
    meta
  };
  renderLangQuestion(screenId, quiz);
}

function renderLangQuestion(screenId, quiz) {
  const area = document.getElementById(`lqa-${screenId}`);
  if (!area) return;
  const s = _qState[screenId];
  if (!s || s.idx >= s.total) { renderLangResult(area, screenId, quiz); return; }

  const q = s.pool[s.idx];
  const choices = shuffle([...q.choices]);

  area.innerHTML = `
    <div class="quiz-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-3);">
        <span style="font-size:0.75rem;font-weight:800;color:var(--theme-text-muted);text-transform:uppercase;">
          Q${s.idx+1}/${s.total}
        </span>
        <span style="font-size:0.8rem;font-weight:900;color:var(--color-primary);">⭐ ${s.score}</span>
      </div>
      <div style="background:var(--theme-bg-secondary);border-radius:var(--radius-lg);padding:var(--space-4);margin-bottom:var(--space-3);">
        <div style="font-size:1rem;font-weight:800;color:var(--theme-text-primary);line-height:1.45;">${q.q}</div>
      </div>
      <div class="quiz-choices">
        ${choices.map((c,i) => `
          <button class="choice-btn" id="lqc${screenId}${i}"
            data-c="${String(c).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
            data-a="${String(q.a).replace(/&/g,'&amp;').replace(/"/g,'&quot;')}"
            onclick="window.langAnswer_${screenId}(this.dataset.c,this.dataset.a)">${c}</button>`).join('')}
      </div>
    </div>`;

  const qMeta = s.meta;
  setTimeout(() => {
    if (qMeta?.langCode && hasNativeScript(q.q)) {
      Speech.speakNative(q.q, qMeta.langCode);
    } else {
      Speech.speak(q.q);
    }
  }, 400);
}

function renderLangResult(area, screenId, quiz) {
  const s = _qState[screenId];
  const pct   = s.total ? Math.round((s.score / s.total) * 100) : 0;
  const stars  = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
  const medal  = pct >= 80 ? '🏆' : pct >= 50 ? '🥈' : '🌟';
  const msg    = pct >= 80 ? "Brilliant — you're a language star!" : pct >= 50 ? "Great effort — keep practising!" : "Good try! Review the alphabet and words, then try again!";

  const prog = LS.getProgress();
  LS.saveProgress({ ...prog, stars: (prog.stars||0)+s.score, [`${screenId}Games`]: (prog[`${screenId}Games`]||0)+1 });
  document.querySelectorAll('[data-star-count]').forEach(el => el.textContent = LS.getProgress().stars||0);
  SFX.celebration();
  Speech.speak(`Quiz complete! You got ${s.score} out of ${s.total}! ${msg}`);

  area.innerHTML = `
    <div class="quiz-card" style="text-align:center;">
      <div style="font-size:4rem;margin-bottom:var(--space-3);">${medal}</div>
      <div style="font-size:1.6rem;font-weight:900;color:var(--theme-text-primary);margin-bottom:var(--space-2);">${s.score} / ${s.total}</div>
      <div style="font-size:1.5rem;margin-bottom:var(--space-2);">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
      <div style="color:var(--theme-text-secondary);font-weight:700;margin-bottom:var(--space-5);">${msg}</div>
      <div style="display:flex;gap:var(--space-3);justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-primary"   onclick="window.langTab_${screenId}('quiz')">🔄 Play Again</button>
        <button class="btn btn-secondary" onclick="window.langTab_${screenId}('alphabet')">🔤 Study Alphabet</button>
      </div>
    </div>`;
}

// ============================================================
// GLOBAL WIRING (per language instance)
// ============================================================
function wireGlobals(router, params, content, screenId, level, ageRange) {
  const { meta, vowels, consonants, numbers, vocab, phrases, quiz } = content;
  let activeCat = params?.cat || (vocab[0]?.id || '');
  const panels = ['alphabet','numbers','words','phrases','quiz'];

  window[`langTab_${screenId}`] = (tab) => {
    panels.forEach(p => {
      const el = document.getElementById(`lp-${p}-${screenId}`);
      if (el) el.style.display = p === tab ? '' : 'none';
    });
    document.querySelectorAll(`#lp-alphabet-${screenId}, #lp-numbers-${screenId}, #lp-words-${screenId}, #lp-phrases-${screenId}, #lp-quiz-${screenId}`);
    // update tab active state
    document.querySelectorAll('.lang-tab').forEach(btn => {
      btn.classList.remove('lang-tab-active');
    });
    // re-select just the clicked one in THIS screen's tab bar
    document.querySelectorAll('.lang-tab-bar .lang-tab').forEach(btn => {
      if (btn.getAttribute('onclick')?.includes(`'${tab}'`)) btn.classList.add('lang-tab-active');
    });
    SFX.tap();
    if (tab === 'quiz') startLangQuiz(screenId, quiz, level, ageRange, meta);
  };

  window[`changeLangLevel_${screenId}`] = (lvl) => {
    const prog = LS.getProgress();
    LS.saveProgress({ ...prog, [`${screenId}Level`]: lvl });
    renderLanguageScreen(router, { ...params }, content, screenId);
  };

  window[`switchLangCat_${screenId}`] = (catId) => {
    SFX.tap();
    activeCat = catId;
    const grid = document.getElementById(`lang-words-grid-${screenId}`);
    if (grid) {
      const cat = vocab.find(v => v.id === catId);
      grid.innerHTML = renderWordCards(cat, meta, screenId);
    }
    document.querySelectorAll('.lang-cat-pill').forEach(btn => {
      const isActive = btn.getAttribute('onclick')?.includes(`'${catId}'`);
      btn.classList.toggle('active', isActive);
      btn.style.background = isActive ? `linear-gradient(135deg,${meta.color1},${meta.color2})` : '';
      btn.style.color       = isActive ? 'white' : '';
      btn.style.borderColor = isActive ? meta.color1 : '';
    });
  };

  window[`speakLetter_${screenId}`] = (letter, roman, meaning, word) => {
    SFX.tap();
    if (meta.langCode) {
      Speech.speak(roman)
        .then(() => Speech.speakNative(letter, meta.langCode))
        .then(() => Speech.speak('For example,'))
        .then(() => Speech.speakNative(word, meta.langCode))
        .then(() => Speech.speak(`which means ${meaning}`));
    } else {
      Speech.speak(`${roman}. ${letter}. For example: ${word}, which means ${meaning}.`);
    }
  };

  window[`speakNum_${screenId}`] = (n, native, roman) => {
    SFX.tap();
    if (meta.langCode) {
      Speech.speak(`${n}. ${roman}.`)
        .then(() => Speech.speakNative(native, meta.langCode));
    } else {
      Speech.speak(`${n}. ${roman}. ${native}.`);
    }
  };

  window[`speakWord_${screenId}`] = (native, roman, english) => {
    SFX.pop();
    if (meta.langCode) {
      Speech.speak(`${english}. In ${meta.name}: ${roman}.`)
        .then(() => Speech.speakNative(native, meta.langCode));
    } else {
      Speech.speak(`${english}. In ${meta.name}: ${roman}. ${native}.`);
    }
  };

  window[`speakPhrase_${screenId}`] = (native, roman, english) => {
    SFX.pop();
    if (meta.langCode) {
      Speech.speak(`${english}. In ${meta.name}: ${roman}.`)
        .then(() => Speech.speakNative(native, meta.langCode));
    } else {
      Speech.speak(`${english}. In ${meta.name}: ${roman}. ${native}.`);
    }
  };

  window[`langAnswer_${screenId}`] = (chosen, correct) => {
    const isRight = chosen === correct;
    document.querySelectorAll(`#screen-${screenId} .choice-btn`).forEach(btn => {
      btn.disabled = true;
      if (btn.textContent.trim() === correct) btn.classList.add('correct');
      else if (btn.textContent.trim() === chosen && !isRight) btn.classList.add('wrong');
    });
    if (isRight) {
      SFX.correct();
      _qState[screenId].score++;
      Speech.speak("That's right! Well done!");
    } else {
      SFX.wrong();
      if (meta.langCode && hasNativeScript(correct)) {
        Speech.speak('The answer is')
          .then(() => Speech.speakNative(correct, meta.langCode));
      } else {
        Speech.speak(`The answer is ${correct}.`);
      }
    }
    setTimeout(() => {
      _qState[screenId].idx++;
      renderLangQuestion(screenId, quiz);
    }, 1800);
  };
}

// ============================================================
// STYLES (injected once)
// ============================================================
function injectLangStyles() {
  if (document.getElementById('lang-screen-style')) return;
  const s = document.createElement('style');
  s.id = 'lang-screen-style';
  s.textContent = `
    .lang-header{display:flex;align-items:center;gap:var(--space-4);margin-bottom:var(--space-4);}
    .lang-icon-circle{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:var(--shadow-md);}
    .lang-tab-bar{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:var(--space-2);margin-bottom:var(--space-5);}
    .lang-tab-bar::-webkit-scrollbar{display:none;}
    .lang-tab{padding:8px 16px;border-radius:999px;border:2px solid var(--theme-border);background:var(--theme-surface);
      color:var(--theme-text-primary);font-family:inherit;font-size:0.82rem;font-weight:800;cursor:pointer;
      white-space:nowrap;flex-shrink:0;transition:all .18s;}
    .lang-tab-active{border-color:var(--color-primary);background:var(--color-primary);color:#fff;}
    .lang-section-label{font-size:0.9rem;font-weight:900;color:var(--theme-text-primary);margin-bottom:var(--space-3);
      padding:8px 14px;border-radius:var(--radius-lg);background:linear-gradient(135deg,var(--lc1,#FF6B35),var(--lc2,#FF8C42));
      color:white;display:inline-block;}
    .lang-letter-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:var(--space-3);margin-bottom:var(--space-4);}
    .lang-letter-card{background:var(--theme-surface);border-radius:var(--radius-lg);padding:12px 8px;text-align:center;
      cursor:pointer;border:2px solid var(--theme-border);transition:transform .18s,box-shadow .18s;box-shadow:var(--shadow-sm);}
    .lang-letter-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);}
    .lang-big-letter{font-size:2.2rem;font-weight:900;line-height:1.1;margin-bottom:2px;}
    .lang-roman{font-size:0.75rem;font-weight:800;color:var(--theme-text-muted);margin-bottom:4px;}
    .lang-example{font-size:0.68rem;color:var(--theme-text-secondary);line-height:1.3;}
    .lang-meaning{font-style:italic;color:var(--theme-text-muted);}
    .lang-num-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:var(--space-3);}
    .lang-num-card{background:var(--theme-surface);border-radius:var(--radius-lg);padding:14px 8px;text-align:center;
      cursor:pointer;border:2px solid var(--theme-border);transition:transform .18s;box-shadow:var(--shadow-sm);}
    .lang-num-card:hover{transform:translateY(-3px);}
    .lang-num-digit{font-size:1.8rem;font-weight:900;line-height:1;}
    .lang-num-native{font-size:1rem;font-weight:900;margin:4px 0 2px;}
    .lang-num-roman{font-size:0.68rem;color:var(--theme-text-muted);font-weight:700;}
    .lang-cat-row{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:var(--space-2);margin-bottom:var(--space-4);}
    .lang-cat-row::-webkit-scrollbar{display:none;}
    .lang-cat-pill{padding:7px 14px;border-radius:999px;border:2px solid var(--theme-border);background:var(--theme-surface);
      color:var(--theme-text-primary);font-family:inherit;font-size:0.8rem;font-weight:800;cursor:pointer;
      white-space:nowrap;flex-shrink:0;transition:all .18s;}
    .lang-words-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:var(--space-3);}
    .lang-word-card{background:var(--theme-surface);border-radius:var(--radius-xl);padding:14px 10px;text-align:center;
      cursor:pointer;border:2px solid var(--theme-border);transition:transform .18s;box-shadow:var(--shadow-sm);}
    .lang-word-card:hover{transform:translateY(-3px);box-shadow:var(--shadow-md);}
    .lang-word-emoji{font-size:2rem;margin-bottom:6px;}
    .lang-word-native{font-size:1.1rem;font-weight:900;margin-bottom:2px;}
    .lang-word-roman{font-size:0.68rem;color:var(--theme-text-muted);font-weight:700;margin-bottom:3px;}
    .lang-word-english{font-size:0.75rem;color:var(--theme-text-secondary);font-weight:700;}
    .lang-phrase-list{display:flex;flex-direction:column;gap:var(--space-3);}
    .lang-phrase-card{background:var(--theme-surface);border-radius:var(--radius-xl);padding:var(--space-4);
      cursor:pointer;border:2px solid var(--theme-border);transition:transform .18s,box-shadow .18s;box-shadow:var(--shadow-sm);}
    .lang-phrase-card:hover{transform:translateY(-2px);box-shadow:var(--shadow-md);}
    .lang-phrase-native{font-size:1.3rem;font-weight:900;margin-bottom:3px;}
    .lang-phrase-roman{font-size:0.8rem;color:var(--theme-text-muted);font-weight:700;}
    .lang-phrase-english{font-size:0.85rem;font-weight:800;color:var(--color-primary);white-space:nowrap;}
    .lang-phrase-tap{font-size:0.7rem;color:var(--theme-text-muted);margin-top:6px;}
    .quiz-card{background:var(--theme-surface);border-radius:var(--radius-xl);padding:var(--space-6);box-shadow:var(--shadow-md);}
    .quiz-choices{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);margin-top:var(--space-4);}
    .choice-btn{padding:14px;border-radius:var(--radius-lg);border:2px solid var(--theme-border);
      background:var(--theme-bg-secondary);color:var(--theme-text-primary);font-family:inherit;
      font-size:0.9rem;font-weight:700;cursor:pointer;transition:all .18s;text-align:left;}
    .choice-btn:hover{border-color:var(--color-primary);background:rgba(255,107,53,.08);}
    .choice-btn.correct{border-color:#22C55E;background:#dcfce7;color:#166534;}
    .choice-btn.wrong{border-color:#EF4444;background:#fee2e2;color:#991b1b;}
    @media(max-width:480px){.quiz-choices{grid-template-columns:1fr;}.lang-letter-grid{grid-template-columns:repeat(auto-fill,minmax(80px,1fr));}}
  `;
  document.head.appendChild(s);
}

// ============================================================
// UTILS
// ============================================================
function hasNativeScript(str) {
  // U+0900–U+0DFF covers Devanagari (Hindi), Tamil, Kannada, Telugu, Malayalam
  return /[\u0900-\u0DFF]/.test(str);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function escapeSingle(str) {
  return String(str).replace(/'/g, "\\'");
}
