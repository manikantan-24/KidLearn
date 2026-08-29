/**
 * Akshara Rewards & Trophy Room Screen
 */

import { LS } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { ACHIEVEMENTS } from '../../data/content.js';

export function renderRewards(router) {
  const screen = document.getElementById('screen-rewards');
  const progress = LS.getProgress();
  const earned = progress.achievements || [];
  const stars = progress.stars || 0;

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">

      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="window.akshara.router.navigate('home')" aria-label="Go back home">←</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">🏆</span>
          <div>
            <div class="section-title">My Rewards</div>
            <div class="section-subtitle">Your amazing achievements!</div>
          </div>
        </div>
      </div>

      <!-- Star Trophy -->
      <div class="trophy-card animate-fade-in-scale" style="margin-bottom: var(--space-6); text-align: center;">
        <div style="font-size: 5rem; margin-bottom: var(--space-3); animation: float 3s ease-in-out infinite; display: block;">⭐</div>
        <div style="font-size: var(--text-6xl); font-weight: 900; color: #7A5200;">${stars}</div>
        <div style="font-size: var(--text-xl); font-weight: 700; color: #9A6A00;">Total Stars Earned!</div>
        <div style="margin-top: var(--space-4); font-size: var(--text-sm); color: rgba(0,0,0,0.5);">
          ${stars < 10 ? 'Keep playing to earn more stars!' : stars < 50 ? 'You are a star collector!' : 'You are a STAR MASTER! 🌟'}
        </div>
      </div>

      <!-- Stats Row -->
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); margin-bottom: var(--space-6);">
        <div style="text-align: center; background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4);">
          <div style="font-size: 2rem;">🔥</div>
          <div style="font-size: var(--text-2xl); font-weight: 900; color: var(--color-primary);">${progress.streak || 0}</div>
          <div style="font-size: var(--text-xs); font-weight: 700; color: var(--theme-text-muted);">Day Streak</div>
        </div>
        <div style="text-align: center; background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4);">
          <div style="font-size: 2rem;">📚</div>
          <div style="font-size: var(--text-2xl); font-weight: 900; color: var(--color-primary);">${progress.storiesRead || 0}</div>
          <div style="font-size: var(--text-xs); font-weight: 700; color: var(--theme-text-muted);">Stories Read</div>
        </div>
        <div style="text-align: center; background: var(--theme-surface); border: 2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-4);">
          <div style="font-size: 2rem;">🏅</div>
          <div style="font-size: var(--text-2xl); font-weight: 900; color: var(--color-primary);">${earned.length}</div>
          <div style="font-size: var(--text-xs); font-weight: 700; color: var(--theme-text-muted);">Badges</div>
        </div>
      </div>

      <!-- Achievement Badges -->
      <div class="card animate-fade-in-up">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-4);">
          🏅 Achievement Badges (${earned.length} / ${ACHIEVEMENTS.length})
        </h3>

        <div class="progress-bar-wrapper" style="margin-bottom: var(--space-6);">
          <div class="progress-bar" style="width: ${(earned.length / ACHIEVEMENTS.length) * 100}%;"></div>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-3);" role="list">
          ${ACHIEVEMENTS.map(a => {
            const isEarned = earned.includes(a.id);
            return `
              <div class="achievement-card ${isEarned ? 'unlocked' : 'locked'}" role="listitem" aria-label="${a.name}: ${a.desc}. ${isEarned ? 'Earned' : 'Not yet earned'}">
                <div class="achievement-icon" style="${isEarned ? '' : 'filter: grayscale(1);'}">${a.emoji}</div>
                <div style="flex: 1;">
                  <div style="font-weight: 800;">${a.name}</div>
                  <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">${a.desc}</div>
                </div>
                <div style="font-size: 1.5rem;">${isEarned ? '✅' : '🔒'}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

    </div>
  `;

  // Speak welcome
  const settings = LS.getSettings();
  if (settings.narrationEnabled) {
    const name = LS.getProfile().name || 'there';
    setTimeout(() => Speech.speak(`Great job, ${name}! You have earned ${stars} stars and ${earned.length} badges!`), 500);
  }
}
