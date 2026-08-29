/**
 * Akshara App Entry Point
 * Bootstraps the SPA, registers service worker, wires all modules
 */

import { Router } from './core/router.js';
import { ThemeEngine } from './core/theme.js';
import { LS } from './core/storage.js';
import { initAudio, SFX, Speech } from './core/audio.js';
import { renderHome } from './screens/home.js';
import { renderMath } from './screens/math.js';
import { renderLetters } from './screens/letters.js';
import { renderStories } from './screens/stories.js';
import { renderExtras } from './screens/extras.js';
import { renderParent } from './screens/parent.js';
import { renderRewards } from './screens/rewards.js';
import { renderTracing } from './screens/tracing.js';
import { renderClock } from './screens/clock.js';
import { renderCoding } from './screens/coding.js';
import { renderGeography } from './screens/geography.js';
import { renderSeasons } from './screens/seasons.js';
import { renderTwoPlayer } from './screens/twoplayer.js';
import { renderDrawing } from './screens/drawing.js';
import { renderPlanets } from './screens/planets.js';
import { renderScience } from './screens/science.js';
import { renderKannada } from './screens/kannada.js';
import { renderTamil }   from './screens/tamil.js';
import { renderHindi }   from './screens/hindi.js';
import { updateStreak } from './core/rewards.js';

// ============================================================
// GLOBAL APP STATE
// ============================================================
window.akshara = {
  router: null,
  SFX,
  Speech,
  parentAuthenticated: false,
  offerPWAInstall,
  toggleAudio() {
    const enabled = !SFX.enabled;
    SFX.setEnabled(enabled);
    _applyAudioToggleUI(enabled);
    const chk = document.getElementById('sound-toggle');
    if (chk) chk.checked = enabled;
  }
};

// ============================================================
// SCREEN MANAGER
// ============================================================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
  });
  const target = document.getElementById(`screen-${screenId}`);
  if (target) {
    target.classList.add('active');
    target.classList.add('screen-enter');
    setTimeout(() => target.classList.remove('screen-enter'), 400);
  }

  document.querySelectorAll('.bottom-nav-item, .nav-tab').forEach(item => {
    item.classList.toggle('active', item.dataset.screen === screenId);
  });

  if (target) target.scrollTop = 0;
}

// ============================================================
// ROUTER SETUP
// ============================================================
function initRouter() {
  const router = new Router({
    home: () => { showScreen('home'); renderHome(router); },
    math: (p) => { showScreen('math'); renderMath(router, p); },
    letters: (p) => { showScreen('letters'); renderLetters(router, p); },
    stories: (p) => { showScreen('stories'); renderStories(router, p); },
    extras: (p) => { showScreen('extras'); renderExtras(router, p); },
    rewards: () => { showScreen('rewards'); renderRewards(router); },
    parent: (p) => { showScreen('parent'); renderParent(router, p); },
    tracing: (p) => { showScreen('tracing'); renderTracing(router, p); },
    clock: (p) => { showScreen('clock'); renderClock(router, p); },
    coding: (p) => { showScreen('coding'); renderCoding(router, p); },
    geography: (p) => { showScreen('geography'); renderGeography(router, p); },
    seasons: (p) => { showScreen('seasons'); renderSeasons(router, p); },
    twoplayer: (p) => { showScreen('twoplayer'); renderTwoPlayer(router, p); },
    drawing:  (p) => { showScreen('drawing');  renderDrawing(router, p); },
    planets:  (p) => { showScreen('planets');  renderPlanets(router, p); },
    science:  (p) => { showScreen('science');  renderScience(router, p); },
    kannada:  (p) => { showScreen('kannada');  renderKannada(router, p); },
    tamil:    (p) => { showScreen('tamil');    renderTamil(router, p); },
    hindi:    (p) => { showScreen('hindi');    renderHindi(router, p); }
  });

  window.akshara.router = router;
  return router;
}

// ============================================================
// ONBOARDING (first launch)
// ============================================================
function checkOnboarding() {
  // Migrate legacy single-profile data first
  LS.migrateLegacyProfile();

  const profiles = LS.getProfiles();
  if (profiles.length === 0) {
    showOnboarding();
  } else if (!LS.getActiveProfileId()) {
    LS.setActiveProfileId(profiles[0].id);
  }
}

function showOnboarding() {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.id = 'onboarding-modal';
  modal.style.zIndex = 'var(--z-top)';

  const avatars = ['🚂', '🚗', '🦁', '🐻', '🐸', '🦋', '🐬', '🦜', '🌟', '🚀', '🦊', '🐧'];
  let selectedAvatar = '🚂';
  let selectedAge = 5;

  const ageEmoji = { 5:'🌱', 6:'⭐', 7:'🔥', 8:'💡', 9:'🎯', 10:'🏆' };

  modal.innerHTML = `
    <div class="modal-content" style="text-align: center; max-width: 440px;">
      <div style="font-size: 4rem; margin-bottom: var(--space-4);">🎉</div>
      <h2 style="font-size: var(--text-3xl); font-weight: 900; margin-bottom: var(--space-2);">Welcome to Akshara!</h2>
      <p style="color: var(--theme-text-muted); margin-bottom: var(--space-6);">Let's set up your learning adventure!</p>

      <div style="margin-bottom: var(--space-4);">
        <label for="onboard-name" style="font-weight: 700; display: block; margin-bottom: var(--space-2);">
          What's your name? 👋
        </label>
        <input id="onboard-name" class="input" type="text" placeholder="Type your name..." maxlength="20" autocomplete="given-name" autofocus>
      </div>

      <div style="margin-bottom: var(--space-5);">
        <div style="font-weight: 700; margin-bottom: var(--space-3);">How old are you? 🎂</div>
        <div style="display: flex; gap: var(--space-2); justify-content: center; flex-wrap: wrap;" id="age-picker">
          ${[5,6,7,8,9,10].map(age => `
            <button data-age="${age}" style="
              font-size: 1.1rem; font-weight: 900; padding: 8px 16px;
              border-radius: 999px; border: 3px solid ${age === 5 ? 'var(--color-primary)' : 'var(--theme-border)'};
              background: ${age === 5 ? 'rgba(255,107,53,0.12)' : 'var(--theme-surface)'};
              cursor: pointer; transition: all 0.18s; font-family: inherit;">
              ${ageEmoji[age]} ${age}
            </button>
          `).join('')}
        </div>
        <div id="age-label" style="font-size:0.8rem;color:var(--theme-text-muted);margin-top:6px;">
          Age 5 · Starter Level 🌱
        </div>
      </div>

      <div style="margin-bottom: var(--space-6);">
        <div style="font-weight: 700; margin-bottom: var(--space-3);">Pick your avatar!</div>
        <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--space-2);">
          ${avatars.map((a, i) => `
            <button data-avatar="${a}" style="font-size: 1.8rem; width: 100%; aspect-ratio: 1; border-radius: var(--radius-xl); border: 3px solid ${i === 0 ? 'var(--color-primary)' : 'var(--theme-border)'}; background: ${i === 0 ? 'rgba(255,107,53,0.1)' : 'var(--theme-surface)'}; cursor: pointer; transition: all var(--transition-bounce);" aria-label="${a}">
              ${a}
            </button>
          `).join('')}
        </div>
      </div>

      <button class="btn btn-primary btn-xl w-full" id="start-btn" disabled>
        Let's Go! 🚀
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  const nameInput = document.getElementById('onboard-name');
  const startBtn = document.getElementById('start-btn');

  const ageLevelDesc = { 5:'Starter Level 🌱', 6:'Explorer Level ⭐', 7:'Achiever Level 🔥', 8:'Achiever Level 🔥', 9:'Champion Level 🏆', 10:'Champion Level 🏆' };

  nameInput?.addEventListener('input', (e) => {
    startBtn.disabled = !e.target.value.trim();
  });

  modal.querySelectorAll('[data-age]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedAge = parseInt(btn.dataset.age);
      SFX.pop();
      modal.querySelectorAll('[data-age]').forEach(b => {
        const active = parseInt(b.dataset.age) === selectedAge;
        b.style.borderColor = active ? 'var(--color-primary)' : 'var(--theme-border)';
        b.style.background = active ? 'rgba(255,107,53,0.12)' : 'var(--theme-surface)';
      });
      const lbl = document.getElementById('age-label');
      if (lbl) lbl.textContent = `Age ${selectedAge} · ${ageLevelDesc[selectedAge]}`;
    });
  });

  modal.querySelectorAll('[data-avatar]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedAvatar = btn.dataset.avatar;
      SFX.pop();
      modal.querySelectorAll('[data-avatar]').forEach(b => {
        b.style.borderColor = b.dataset.avatar === selectedAvatar ? 'var(--color-primary)' : 'var(--theme-border)';
        b.style.background = b.dataset.avatar === selectedAvatar ? 'rgba(255,107,53,0.1)' : 'var(--theme-surface)';
      });
    });
  });

  startBtn?.addEventListener('click', () => {
    const name = nameInput?.value.trim();
    if (!name) return;

    const id = LS.createProfile(name, selectedAvatar, selectedAge);
    LS.setActiveProfileId(id);
    SFX.celebration();
    modal.remove();

    const settings = LS.getSettings();
    if (settings.narrationEnabled ?? true) {
      setTimeout(() => Speech.speak(`Welcome, ${name}! Let's start your learning adventure!`), 500);
    }

    renderHome(window.akshara.router);
  });
}

// ============================================================
// OFFLINE INDICATOR
// ============================================================
function initOfflineIndicator() {
  const show = () => {
    if (document.getElementById('offline-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'offline-banner';
    banner.style.cssText = `
      position: fixed; bottom: 72px; left: 50%; transform: translateX(-50%);
      background: #333; color: white; padding: 10px 20px; border-radius: 999px;
      font-family: inherit; font-size: 0.9rem; font-weight: 700;
      z-index: 9000; box-shadow: 0 4px 16px rgba(0,0,0,0.3);
      animation: fadeIn 0.3s ease;
    `;
    banner.textContent = '📵 You\'re offline — everything still works! 🚂';
    document.body.appendChild(banner);
  };

  const hide = () => {
    const banner = document.getElementById('offline-banner');
    if (banner) {
      banner.style.animation = 'fadeIn 0.3s ease reverse forwards';
      setTimeout(() => banner.remove(), 300);
    }
  };

  window.addEventListener('offline', show);
  window.addEventListener('online', () => {
    hide();
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.textContent = '✅ Back online!';
    document.getElementById('toast-container')?.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  });

  if (!navigator.onLine) show();
}

// ============================================================
// THEME TOGGLE SETUP
// ============================================================
function initThemeToggle() {
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.tap();
      ThemeEngine.apply(btn.dataset.theme);
    });
  });

  document.querySelectorAll('[data-toggle-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.tap();
      ThemeEngine.toggle();
    });
  });
}

// ============================================================
// KEYBOARD NAVIGATION
// ============================================================
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.querySelector('.modal-overlay:not(.hidden)');
      if (modal) modal.remove();
    }
  });
}

// ============================================================
// SCREEN TIME MONITOR
// ============================================================
function initScreenTimeMonitor() {
  const sessionStart = Date.now();
  let limitWarned = false;

  const timerId = setInterval(() => {
    if (limitWarned) { clearInterval(timerId); return; }

    const settings = LS.getSettings();
    if (!settings.screenTimeLimit) return;

    const elapsedMins = (Date.now() - sessionStart) / 60000;

    if (!limitWarned && elapsedMins >= settings.screenTimeLimit - 5 && elapsedMins < settings.screenTimeLimit) {
      const toast = document.createElement('div');
      toast.className = 'toast warning';
      toast.textContent = '⏰ 5 minutes left for today! Finish your current game!';
      document.getElementById('toast-container')?.appendChild(toast);
      setTimeout(() => toast.remove(), 6000);
    }

    if (elapsedMins >= settings.screenTimeLimit) {
      limitWarned = true;
      clearInterval(timerId);
      const toast = document.createElement('div');
      toast.className = 'toast warning';
      toast.style.padding = 'var(--space-5) var(--space-6)';
      toast.innerHTML = `⏰ Great learning today! You've been going for ${settings.screenTimeLimit} minutes. Time for a break! 🌟`;
      document.getElementById('toast-container')?.appendChild(toast);
      setTimeout(() => toast.remove(), 10000);
      if (LS.getSettings().bedtimeMode) ThemeEngine.apply('dark');
    }
  }, 60000);
}

// ============================================================
// ACCESSIBILITY INIT
// ============================================================
function initAccessibility() {
  const settings = LS.getSettings();
  if (settings.dyslexiaMode) document.body.classList.add('dyslexia-mode');
  if (settings.colorblindSafe) document.body.classList.add('colorblind-safe');
  if (settings.reducedMotion) document.body.classList.add('reduced-motion');
  if (settings.textSize === 'large') document.body.classList.add('text-large');
  else if (settings.textSize === 'xlarge') document.body.classList.add('text-xlarge');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('reduced-motion');
  }
}

// ============================================================
// SERVICE WORKER
// ============================================================
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('Akshara SW registered:', reg.scope))
        .catch(err => console.log('SW registration failed:', err));
    });
  }
}

// ============================================================
// APP BOOT
// ============================================================
async function boot() {
  try {
    // If narration was accidentally disabled by the old mute-button bug, restore it
    const _s = LS.getSettings();
    if (_s.narrationEnabled === false && _s._narrationFixApplied !== true) {
      LS.updateSettings({ narrationEnabled: true, _narrationFixApplied: true });
    }

    initAudio();
    ThemeEngine.init();
    initAccessibility();

    const router = initRouter();
    router.init();

    initThemeToggle();
    initKeyboard();
    initScreenTimeMonitor();
    initOfflineIndicator();

    checkOnboarding();
    updateStreak();
    initBedtimeMode();
    initAudioToggle();

    console.log('🚂 Akshara loaded and ready!');
  } catch (err) {
    console.error('Akshara boot error:', err);
  }
}

// ============================================================
// AUDIO TOGGLE INIT
// ============================================================
function _applyAudioToggleUI(enabled) {
  const btn = document.getElementById('audio-toggle-btn');
  if (!btn) return;
  const emoji = btn.querySelector('.audio-toggle-emoji');
  const label = btn.querySelector('.audio-toggle-label-text');
  if (emoji) emoji.textContent = enabled ? '🔊' : '🔇';
  if (label) label.textContent = enabled ? 'Sound' : 'Muted';
  btn.setAttribute('aria-pressed', String(enabled));
  btn.classList.toggle('muted', !enabled);
}

function initAudioToggle() {
  const settings = LS.getSettings();
  const soundEnabled = settings.soundEnabled ?? true;
  SFX.enabled = soundEnabled;
  _applyAudioToggleUI(soundEnabled);
}

// ============================================================
// BEDTIME MODE
// ============================================================
function initBedtimeMode() {
  const check = () => {
    const settings = LS.getSettings();
    if (!settings.bedtimeMode) return;
    const hour = new Date().getHours();
    if (hour >= (settings.bedtimeHour || 20)) ThemeEngine.apply('dark');
  };
  check();
  setInterval(check, 5 * 60 * 1000);
}

// ============================================================
// PWA INSTALL PROMPT
// ============================================================
export function offerPWAInstall() {
  const prompt = window.__pwaInstallPrompt;
  if (!prompt) return;
  if (LS.get('pwa_install_offered')) return;
  LS.set('pwa_install_offered', true);

  const toast = document.createElement('div');
  toast.className = 'toast info';
  toast.style.cursor = 'pointer';
  toast.innerHTML = '📱 <strong>Install Akshara</strong> for offline use — always available!';
  toast.addEventListener('click', () => {
    prompt.prompt();
    prompt.userChoice.then(() => { window.__pwaInstallPrompt = null; toast.remove(); });
  });
  document.getElementById('toast-container')?.appendChild(toast);
  setTimeout(() => toast?.remove(), 12000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

registerServiceWorker();
