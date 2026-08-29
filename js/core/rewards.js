/**
 * Akshara Reward & Gamification Engine
 * Stars, badges, achievements, confetti, streaks
 */

import { LS } from './storage.js';
import { SFX } from './audio.js';
import { ACHIEVEMENTS } from '../../data/content.js';
import { ACHIEVEMENTS_EXTRA, STICKERS } from '../../data/content-additions.js';
const ALL_ACHIEVEMENTS = [...ACHIEVEMENTS, ...ACHIEVEMENTS_EXTRA];

// ============================================================
// CONFETTI SYSTEM
// ============================================================
export const Confetti = {
  colors: ['#FF6B35', '#FFD166', '#4ECDC4', '#C77DFF', '#FF6B9D', '#6BCB77', '#4D96FF'],

  launch(count = 60) {
    const container = document.getElementById('confetti-container');
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const color = this.colors[Math.floor(Math.random() * this.colors.length)];
      const left = Math.random() * 100;
      // Max duration: fallDelay (0.8s) + fallDuration (up to 3.5s) = 4.3s max
      const fallDuration = 1.5 + Math.random() * 2;
      const fallDelay = Math.random() * 0.8;
      const totalMs = (fallDelay + fallDuration) * 1000 + 100;
      const size = 8 + Math.random() * 8;
      const rotate = Math.random() * 360;

      piece.style.cssText = `
        left: ${left}%;
        background: ${color};
        width: ${size}px;
        height: ${size}px;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation: confetti-fall ${fallDuration}s ${fallDelay}s ease-in forwards;
        transform: rotate(${rotate}deg);
      `;
      container.appendChild(piece);
      // Remove each piece only after its own animation completes
      setTimeout(() => piece.remove(), totalMs);
    }
  },

  mini(el, count = 12) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const container = document.getElementById('confetti-container');
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const color = this.colors[Math.floor(Math.random() * this.colors.length)];
      const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * 100;
      piece.style.cssText = `
        left: ${x}px;
        top: ${rect.top}px;
        background: ${color};
        width: 8px; height: 8px;
        border-radius: 50%;
        position: fixed;
        animation: confetti-fall 1.2s ${Math.random() * 0.3}s ease-in forwards;
      `;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 1500);
    }
  }
};

// ============================================================
// STAR AWARD
// ============================================================
export function awardStars(count, sourceEl = null) {
  const total = LS.addStars(count);

  // Update all star counters in UI
  document.querySelectorAll('[data-star-count]').forEach(el => {
    el.textContent = total;
    el.classList.add('animate-bounce-once');
    setTimeout(() => el.classList.remove('animate-bounce-once'), 700);
  });

  // Sound
  SFX.star();

  // Mini confetti from source element
  if (sourceEl) Confetti.mini(sourceEl);

  // Check achievements
  checkAchievements({ stars: total });

  return total;
}

// ============================================================
// ACHIEVEMENT CHECKER
// ============================================================
export function checkAchievements(stats = null) {
  const progress = LS.getProgress();
  const s = stats || progress;
  const unlocked = [];

  ALL_ACHIEVEMENTS.forEach(achievement => {
    if (progress.achievements?.includes(achievement.id)) return;

    let earned = false;
    const cond = achievement.condition;
    const n = () => parseInt(cond.split('>=')[1]);

    if (cond.startsWith('stars >= '))            earned = (s.stars || 0) >= n();
    else if (cond.startsWith('storiesRead >= '))  earned = (progress.storiesRead || 0) >= n();
    else if (cond.startsWith('mathGames >= '))    earned = (progress.mathGames || 0) >= n();
    else if (cond.startsWith('letterGames >= '))  earned = (progress.letterGames || 0) >= n();
    else if (cond.startsWith('lettersLearned >= ')) earned = (progress.lettersLearned?.length || 0) >= n();
    else if (cond.startsWith('streak >= '))       earned = (progress.streak || 0) >= n();
    else if (cond.startsWith('completedStory_'))  earned = progress.completedStories?.includes(cond.replace('completedStory_', ''));
    else if (cond === 'completedColors')           earned = !!progress.completedColors;
    else if (cond.startsWith('memoryGames >= '))  earned = (progress.memoryGames || 0) >= n();
    else if (cond.startsWith('tracingGames >= ')) earned = (progress.tracingGames || 0) >= n();
    else if (cond.startsWith('clockGames >= '))   earned = (progress.clockGames || 0) >= n();
    else if (cond.startsWith('codingGames >= '))  earned = (progress.codingGames || 0) >= n();
    else if (cond.startsWith('geographyGames >= ')) earned = (progress.geographyGames || 0) >= n();
    else if (cond.startsWith('seasonsGames >= ')) earned = (progress.seasonsGames || 0) >= n();
    else if (cond.startsWith('twoPlayerGames >= ')) earned = (progress.twoPlayerGames || 0) >= n();
    else if (cond.startsWith('rhymesRead >= '))   earned = (progress.rhymesRead || 0) >= n();
    else if (cond.startsWith('phonicsGames >= ')) earned = (progress.phonicsGames || 0) >= n();

    if (earned) {
      unlocked.push(achievement);
      progress.achievements = [...(progress.achievements || []), achievement.id];
    }
  });

  // Check stickers
  checkStickers(progress);

  if (unlocked.length > 0) {
    LS.setProgress(progress);
    unlocked.forEach((a, i) => {
      setTimeout(() => showAchievementToast(a), i * 1500);
    });
  }

  return unlocked;
}

// ============================================================
// STICKER CHECKER
// ============================================================
function checkStickers(progress) {
  STICKERS.forEach(sticker => {
    if (progress.stickersEarned?.includes(sticker.id)) return;

    let earned = false;
    const cond = sticker.condition;
    const n = () => parseInt(cond.split('>=')[1]);

    if (cond.startsWith('stars >= '))             earned = (progress.stars || 0) >= n();
    else if (cond.startsWith('mathGames >= '))     earned = (progress.mathGames || 0) >= n();
    else if (cond.startsWith('letterGames >= '))   earned = (progress.letterGames || 0) >= n();
    else if (cond.startsWith('storiesRead >= '))   earned = (progress.storiesRead || 0) >= n();
    else if (cond.startsWith('memoryGames >= '))   earned = (progress.memoryGames || 0) >= n();
    else if (cond.startsWith('tracingGames >= '))  earned = (progress.tracingGames || 0) >= n();
    else if (cond.startsWith('clockGames >= '))    earned = (progress.clockGames || 0) >= n();
    else if (cond.startsWith('codingGames >= '))   earned = (progress.codingGames || 0) >= n();
    else if (cond.startsWith('streak >= '))        earned = (progress.streak || 0) >= n();

    if (earned) {
      if (LS.addSticker(sticker.id)) {
        setTimeout(() => {
          const toast = document.createElement('div');
          toast.className = 'toast celebration';
          toast.innerHTML = `<span style="font-size:1.5rem;">${sticker.emoji}</span> <div><strong>New Sticker!</strong><br><span style="font-size:0.8rem;">${sticker.name}</span></div>`;
          document.getElementById('toast-container')?.appendChild(toast);
          setTimeout(() => {
            toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
            setTimeout(() => toast.remove(), 300);
          }, 3000);
        }, 500);
      }
    }
  });
}

// ============================================================
// ACHIEVEMENT TOAST
// ============================================================
function showAchievementToast(achievement) {
  SFX.levelUp();

  const toast = document.createElement('div');
  toast.className = 'toast celebration';
  toast.innerHTML = `
    <span style="font-size: 1.5rem;">${achievement.emoji}</span>
    <div>
      <div style="font-weight: 800;">${achievement.name}</div>
      <div style="font-size: 0.8rem; opacity: 0.9;">${achievement.desc}</div>
    </div>
  `;

  const container = document.getElementById('toast-container');
  if (!container) return;

  container.appendChild(toast);
  Confetti.launch(30, 2000);

  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ============================================================
// CELEBRATION MODAL
// ============================================================
export function showCelebration({ title, message, emoji, stars, onClose } = {}) {
  SFX.celebration();
  Confetti.launch(80);

  const existing = document.getElementById('celebration-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'celebration-modal';
  modal.className = 'modal-overlay celebration-modal';
  modal.innerHTML = `
    <div class="modal-content" style="text-align:center; background: var(--gradient-rewards); max-width: 380px;">
      <div style="font-size: 5rem; line-height: 1; margin-bottom: 1rem; animation: tada 0.8s ease, float 3s ease-in-out 0.8s infinite;">
        ${emoji || '🎉'}
      </div>
      <h2 style="font-size: 2rem; font-weight: 900; color: #5A3A00; margin-bottom: 0.5rem;">
        ${title || 'Amazing!'}
      </h2>
      <p style="font-size: 1.1rem; color: #7A5200; margin-bottom: 1.5rem;">
        ${message || 'You did it!'}
      </p>
      ${stars ? `
        <div style="display: flex; justify-content: center; gap: 0.5rem; margin-bottom: 1.5rem;">
          ${Array.from({ length: 3 }, (_, i) => `
            <span class="star ${i < stars ? 'animate-star-pop' : 'empty'}" style="font-size: 2.5rem; animation-delay: ${i * 0.15}s;">⭐</span>
          `).join('')}
        </div>
      ` : ''}
      <button class="btn btn-primary btn-lg" id="celebration-continue-btn">
        Keep Going! 🚀
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  // Use a scoped event listener — no global window properties
  const dismiss = () => { modal.remove(); onClose?.(); };
  modal.querySelector('#celebration-continue-btn').addEventListener('click', dismiss);
  modal.addEventListener('click', (e) => { if (e.target === modal) dismiss(); });
}

// ============================================================
// TOAST HELPER
// ============================================================
export function showToast(message, type = '', duration = 3000) {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  const container = document.getElementById('toast-container');
  if (!container) return;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================================================
// STREAK MANAGEMENT
// ============================================================
export function updateStreak() {
  const progress = LS.getProgress();
  const today = new Date().toDateString();
  const lastPlayed = progress.lastPlayed;

  if (lastPlayed === today) return progress.streak;

  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const newStreak = lastPlayed === yesterday ? (progress.streak || 0) + 1 : 1;

  LS.updateProgress({ streak: newStreak, lastPlayed: today });
  checkAchievements({ streak: newStreak });

  if (newStreak >= 3) {
    showToast(`🔥 ${newStreak} day streak! Keep it up!`, 'celebration', 4000);
  }

  return newStreak;
}
