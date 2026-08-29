/**
 * Akshara Story World Module
 * Story library browser + full story reader with narration
 */

import { LS, IDB } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { awardStars, showToast, checkAchievements, Confetti } from '../core/rewards.js';
import { STORIES } from '../../data/content.js';
import { STORIES_EXTRA } from '../../data/content-additions.js';
const ALL_STORIES = [...STORIES, ...STORIES_EXTRA];

// Story reader state
let readerState = {};

// ============================================================
// STORY LIBRARY
// ============================================================
export function renderStories(router, params = {}) {
  const screen = document.getElementById('screen-stories');
  const progress = LS.getProgress();

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="window.akshara.router.navigate('home')" aria-label="Go back home">←</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">📚</span>
          <div>
            <div class="section-title">Story World</div>
            <div class="section-subtitle">${ALL_STORIES.length} magical stories!</div>
          </div>
        </div>
      </div>

      <!-- Stories Grid -->
      <div id="stories-library">
        <div class="grid gap-4 animate-fade-in-up" style="grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));">
          ${ALL_STORIES.map((story, i) => renderStoryCard(story, progress, i)).join('')}
        </div>
      </div>

      <!-- Story Reader (hidden) -->
      <div id="story-reader" class="hidden"></div>
    </div>
  `;
}

function renderStoryCard(story, progress, idx) {
  const completed = progress.completedStories?.includes(story.id);
  const starsEarned = progress.storyStars?.[story.id] || 0;

  return `
    <div class="story-card hover-lift animate-fade-in-scale stagger-${Math.min(idx + 1, 6)}"
      onclick="openStory('${story.id}')"
      role="button"
      tabindex="0"
      aria-label="Read ${story.title}"
      onkeydown="if(event.key==='Enter'||event.key===' ') openStory('${story.id}')">
      <div class="story-card-cover" style="background: linear-gradient(135deg, ${story.color}, ${adjustColor(story.color, 40)});">
        <div style="font-size: 5rem; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3)); animation: float 3s ease-in-out infinite;">${story.emoji}</div>
        ${completed ? `
          <div style="position:absolute;top:12px;right:12px;background:var(--color-success);color:white;border-radius:999px;padding:4px 10px;font-size:0.75rem;font-weight:800;">
            ✓ Done
          </div>
        ` : ''}
        <div style="position:absolute;bottom:12px;left:12px;display:flex;gap:4px;">
          ${Array.from({ length: 3 }, (_, i) => `<span style="font-size:1.1rem;${i < starsEarned ? '' : 'filter:grayscale(1) opacity(0.5);'}">⭐</span>`).join('')}
        </div>
      </div>
      <div class="story-card-info">
        <div class="story-card-title">${story.title}</div>
        <div class="story-card-meta">
          <span>⏱ ${story.duration} min</span>
          <span>•</span>
          <span>${story.tags.slice(0, 2).join(', ')}</span>
        </div>
        <div style="margin-top: var(--space-2); font-size: var(--text-sm); color: var(--theme-text-muted);">
          ${story.pages.length} pages
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// STORY READER
// ============================================================
window.openStory = function(storyId) {
  SFX.pageFlip();
  const story = ALL_STORIES.find(s => s.id === storyId);
  if (!story) return;

  document.getElementById('stories-library').classList.add('hidden');
  const reader = document.getElementById('story-reader');
  reader.classList.remove('hidden');

  readerState = {
    story,
    currentPage: 0,
    startTime: Date.now(),
    narrating: false,
    autoPlay: false,
    autoPlayTimer: null
  };

  renderReaderPage();
};

function renderReaderPage() {
  const { story, currentPage } = readerState;
  const page = story.pages[currentPage];
  const reader = document.getElementById('story-reader');
  const isLast = currentPage === story.pages.length - 1;
  const isFirst = currentPage === 0;
  const progress = (currentPage / story.pages.length) * 100;

  reader.innerHTML = `
    <div class="animate-fade-in" style="max-width: 700px; margin: 0 auto;">

      <!-- Reader Header -->
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-4);">
        <button class="btn btn-ghost btn-sm" onclick="closeStory()" aria-label="Close story">← Stories</button>
        <div style="flex: 1;">
          <div style="font-size: var(--text-sm); font-weight: 700; color: var(--theme-text-muted); margin-bottom: var(--space-1);">
            ${story.emoji} ${story.title}
          </div>
          <div class="progress-bar-wrapper">
            <div class="progress-bar" style="width: ${progress}%;"></div>
          </div>
        </div>
        <span style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600; white-space: nowrap;">
          ${currentPage + 1} / ${story.pages.length}
        </span>
      </div>

      <!-- Story Page Card -->
      <div style="background: var(--theme-card-bg); border: 2px solid var(--theme-card-border); border-radius: var(--radius-3xl); overflow: hidden; margin-bottom: var(--space-4); box-shadow: var(--shadow-float);">

        <!-- Page Illustration Area -->
        <div style="background: linear-gradient(135deg, ${story.color}22, ${story.color}44); padding: var(--space-8); text-align: center; min-height: 180px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden;">
          <div class="clouds-wrapper" aria-hidden="true">
            <span class="cloud" style="font-size: 1.5rem;">☁️</span>
          </div>
          <div style="font-size: min(20vw, 120px); animation: float 3s ease-in-out infinite; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.2)); position: relative; z-index: 1;" aria-hidden="true">
            ${page.emoji || story.emoji}
          </div>
        </div>

        <!-- Story Text -->
        <div style="padding: var(--space-6);">
          <div class="story-text" id="story-text-content" style="font-size: clamp(1.2rem, 4vw, 1.6rem);">
            ${renderHighlightedText(page.text, page.highlight || [])}
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div style="display: flex; align-items: center; gap: var(--space-3); flex-wrap: wrap; justify-content: center; margin-bottom: var(--space-4);">
        <button class="btn btn-outline" id="narrate-btn" onclick="narratePage()" aria-label="Read aloud">
          🔊 Read to Me
        </button>
        <button class="btn ${readerState.autoPlay ? 'btn-primary' : 'btn-outline'}" onclick="toggleAutoPlay()" aria-label="Toggle auto play">
          ${readerState.autoPlay ? '⏸ Pause' : '▶️ Auto Play'}
        </button>
      </div>

      <!-- Navigation -->
      <div style="display: flex; gap: var(--space-3); justify-content: space-between; flex-wrap: wrap;">
        <button class="btn btn-outline btn-lg ${isFirst ? 'invisible' : ''}" onclick="changePage(-1)" aria-label="Previous page">
          ← Back
        </button>

        ${isLast ? `
          <button class="btn btn-primary btn-lg" onclick="finishStory()" aria-label="Finish story and take quiz">
            Finish! 🎉
          </button>
        ` : `
          <button class="btn btn-primary btn-lg" onclick="changePage(1)" aria-label="Next page">
            Next →
          </button>
        `}
      </div>

    </div>
  `;

  // Auto-narrate first page or on auto-play
  const settings = LS.getSettings();
  if (settings.narrationEnabled && (currentPage === 0 || readerState.autoPlay)) {
    setTimeout(() => narratePage(), 600);
  }

  // Word click pronunciation
  document.querySelectorAll('.story-word').forEach(word => {
    word.addEventListener('click', () => {
      SFX.pop();
      Speech.speakWord(word.dataset.word);
    });
  });
}

function renderHighlightedText(text, highlights) {
  const words = text.split(' ');
  return words.map(word => {
    const clean = word.replace(/[.,!?'"]/g, '');
    const isHighlight = highlights.includes(clean);
    return `<span class="story-word ${isHighlight ? 'highlighted' : ''}" data-word="${clean}" role="${isHighlight ? 'button' : 'text'}" ${isHighlight ? 'title="Tap to hear this word" tabindex="0"' : ''}>${word}</span> `;
  }).join('');
}

window.changePage = function(dir) {
  const { story, currentPage } = readerState;
  const newPage = currentPage + dir;
  if (newPage < 0 || newPage >= story.pages.length) return;

  SFX.pageFlip();
  readerState.currentPage = newPage;

  if (readerState.autoPlayTimer) {
    clearTimeout(readerState.autoPlayTimer);
    readerState.autoPlayTimer = null;
  }

  // Save progress to IDB
  IDB.saveStoryProgress(story.id, {
    currentPage: newPage,
    completed: false,
    startedAt: new Date().toISOString()
  });

  renderReaderPage();
};

window.narratePage = function() {
  const { story, currentPage, narrating } = readerState;
  if (narrating) {
    Speech.stop();
    readerState.narrating = false;
    const btn = document.getElementById('narrate-btn');
    if (btn) btn.textContent = '🔊 Read to Me';
    return;
  }

  const btn = document.getElementById('narrate-btn');
  if (btn) btn.textContent = '⏹ Stop';
  readerState.narrating = true;

  const text = story.pages[currentPage].text;
  highlightWordsProgressively(text);

  Speech.speak(text, { rate: 0.8 }).then(() => {
    readerState.narrating = false;
    if (btn) btn.textContent = '🔊 Read to Me';
    // Auto-advance if autoPlay
    if (readerState.autoPlay) {
      readerState.autoPlayTimer = setTimeout(() => {
        if (currentPage < story.pages.length - 1) {
          changePage(1);
        } else {
          finishStory();
        }
      }, 1500);
    }
  });
};

function highlightWordsProgressively(text) {
  const words = text.split(' ');
  const wordEls = document.querySelectorAll('.story-word');
  const avgTimePerWord = (text.length * 80) / words.length; // rough estimate

  wordEls.forEach((el, i) => {
    setTimeout(() => {
      document.querySelectorAll('.story-word.reading').forEach(w => w.classList.remove('reading'));
      el.style.background = 'var(--theme-highlight)';
      el.style.borderRadius = '4px';
      setTimeout(() => { el.style.background = ''; }, avgTimePerWord * 0.9);
    }, i * avgTimePerWord);
  });
}

window.toggleAutoPlay = function() {
  readerState.autoPlay = !readerState.autoPlay;
  if (readerState.autoPlay) {
    narratePage();
  }
  renderReaderPage();
};

window.finishStory = function() {
  const { story, startTime } = readerState;
  Speech.stop();

  // Save completion
  const progress = LS.getProgress();
  progress.storiesRead = (progress.storiesRead || 0) + 1;
  progress.completedStories = [...new Set([...(progress.completedStories || []), story.id])];
  LS.setProgress(progress);

  IDB.saveStoryProgress(story.id, {
    completed: true,
    completedAt: new Date().toISOString(),
    durationMs: Date.now() - startTime
  });
  IDB.logSession('stories', Date.now() - startTime, 100, { storyId: story.id });

  awardStars(3);
  checkAchievements();

  // Show quiz
  renderQuiz();
};

function renderQuiz() {
  const { story } = readerState;
  const reader = document.getElementById('story-reader');
  readerState.quizState = { current: 0, correct: 0 };

  reader.innerHTML = `
    <div class="animate-fade-in-scale" style="max-width: 600px; margin: 0 auto; text-align: center;">
      <div style="font-size: 4rem; margin-bottom: var(--space-4); animation: bounce 0.6s ease infinite;">🤔</div>
      <h2 style="font-size: var(--text-3xl); font-weight: 900; margin-bottom: var(--space-2);">Story Quiz Time!</h2>
      <p style="color: var(--theme-text-muted); margin-bottom: var(--space-6);">Let's see how much you remember!</p>
      <div id="quiz-area"></div>
    </div>
  `;

  renderQuizQuestion();
}

function renderQuizQuestion() {
  const { story, quizState } = readerState;
  const quizArea = document.getElementById('quiz-area');
  if (!quizArea) return;

  if (quizState.current >= story.quiz.length) {
    renderQuizEnd();
    return;
  }

  const q = story.quiz[quizState.current];
  const options = shuffleWithTrackedAnswer(q.options, q.answer);

  quizArea.innerHTML = `
    <div class="animate-fade-in-scale">
      <div style="background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-6); margin-bottom: var(--space-4);">
        <div style="font-size: var(--text-xl); font-weight: 800; margin-bottom: var(--space-4);">
          Q${quizState.current + 1}: ${q.question}
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3);">
          ${options.map((opt, i) => `
            <button class="game-option" onclick="handleQuizAnswer(${i}, ${options[i].originalIdx}, ${q.answer})"
              style="font-size: var(--text-base); min-height: 60px;"
              aria-label="${opt.text}">
              ${opt.text}
            </button>
          `).join('')}
        </div>
      </div>
      <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">
        Question ${quizState.current + 1} of ${story.quiz.length}
      </div>
    </div>
  `;

  const settings = LS.getSettings();
  if (settings.narrationEnabled) {
    setTimeout(() => Speech.speak(q.question), 300);
  }
}

window.handleQuizAnswer = function(idx, originalIdx, correct) {
  const isCorrect = originalIdx === correct;
  const buttons = document.querySelectorAll('#screen-stories .game-option');
  buttons.forEach(btn => { btn.classList.add('disabled'); btn.onclick = null; });

  if (isCorrect) {
    SFX.correct();
    readerState.quizState.correct++;
    buttons[idx].classList.add('correct');
    showToast('🌟 Correct!', 'success', 1500);
  } else {
    SFX.wrong();
    buttons[idx].classList.add('wrong');
    showToast('Almost! Keep reading to remember!', '', 2000);
  }

  readerState.quizState.current++;
  setTimeout(() => renderQuizQuestion(), 1500);
};

function renderQuizEnd() {
  const { story, quizState } = readerState;
  const { correct } = quizState;
  const total = story.quiz.length;
  const pct = Math.round((correct / total) * 100);
  const quizArea = document.getElementById('quiz-area');

  const starsEarned = pct === 100 ? 3 : pct >= 67 ? 2 : 1;
  awardStars(starsEarned);

  // Save quiz stars
  const progress = LS.getProgress();
  progress.storyStars = { ...(progress.storyStars || {}), [story.id]: starsEarned };
  LS.setProgress(progress);

  if (pct >= 67) {
    Confetti.launch(60);
    window.akshara.offerPWAInstall?.();
  }

  quizArea.innerHTML = `
    <div class="animate-pop-in">
      <div style="font-size: 4rem; margin-bottom: var(--space-4); animation: tada 0.8s ease;">${pct === 100 ? '🏆' : pct >= 67 ? '⭐' : '📖'}</div>
      <h3 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: var(--space-2);">
        ${pct === 100 ? 'Perfect Reading!' : pct >= 67 ? 'Great Listener!' : 'Good Effort!'}
      </h3>
      <p style="color: var(--theme-text-secondary); margin-bottom: var(--space-4);">
        You answered ${correct} out of ${total} correctly!
      </p>
      <div style="display: flex; justify-content: center; gap: var(--space-2); margin-bottom: var(--space-6);">
        ${Array.from({length: 3}, (_, i) => `<span style="font-size:2rem;animation:starPop 0.5s ${i*0.2}s backwards;filter:${i < starsEarned ? 'none' : 'grayscale(1) opacity(0.3)'};">⭐</span>`).join('')}
      </div>
      <div style="background: rgba(255, 209, 102, 0.2); border: 2px solid var(--color-accent-yellow); border-radius: var(--radius-2xl); padding: var(--space-4); margin-bottom: var(--space-6);">
        <div style="font-size: var(--text-lg); font-weight: 800; color: #7A5200;">📖 Story Lesson</div>
        <div style="margin-top: var(--space-2); color: var(--theme-text-secondary);">${story.moralLesson}</div>
      </div>
      <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-primary btn-lg" onclick="window.openStory('${story.id}')">Read Again 📖</button>
        <button class="btn btn-outline btn-lg" onclick="closeStory()">More Stories 📚</button>
      </div>
    </div>
  `;

  Speech.speak(pct === 100 ? 'Perfect! You are an amazing reader!'
    : pct >= 67 ? 'Great job! You remembered so much from the story!'
    : 'Good try! Reading again will help you remember more!');
}

window.closeStory = function() {
  Speech.stop();
  SFX.pageFlip();
  document.getElementById('stories-library').classList.remove('hidden');
  const reader = document.getElementById('story-reader');
  reader.classList.add('hidden');
  reader.innerHTML = '';
};

function shuffleWithTrackedAnswer(options, correctIndex) {
  const withIdx = options.map((text, i) => ({ text, originalIdx: i }));
  return withIdx.sort(() => Math.random() - 0.5);
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (num >> 16) + amount);
  const g = Math.min(255, ((num >> 8) & 0x00FF) + amount);
  const b = Math.min(255, (num & 0x0000FF) + amount);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
