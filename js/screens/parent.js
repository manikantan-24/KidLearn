/**
 * Akshara Parent Dashboard
 * PIN-protected analytics, settings, progress reports, screen time control
 */

import { LS, IDB } from '../core/storage.js';
import { SFX } from '../core/audio.js';
import { ThemeEngine } from '../core/theme.js';
import { ACHIEVEMENTS } from '../../data/content.js';

const PARENT_PIN_DEFAULT = '1234';

export function renderParent(router, params = {}) {
  const screen = document.getElementById('screen-parent');
  const settings = LS.getSettings();

  // Check if PIN is set and user hasn't authenticated this session
  if (!window.akshara.parentAuthenticated) {
    renderPINEntry(screen, router);
    return;
  }

  renderDashboard(screen, router, settings);
}

// ============================================================
// PIN ENTRY
// ============================================================
function renderPINEntry(screen, router) {
  let enteredPin = '';

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); max-width: 420px; margin: 0 auto;">
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-8);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="window.akshara.router.navigate('home')" aria-label="Go back home">←</button>
        <div class="section-header" style="margin-bottom: 0;">
          <span class="section-emoji">🔒</span>
          <div class="section-title">Parent Zone</div>
        </div>
      </div>

      <div class="card text-center animate-fade-in-scale" style="padding: var(--space-8);">
        <div style="font-size: 4rem; margin-bottom: var(--space-4);">👨‍👩‍👧</div>
        <h2 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: var(--space-2);">Parent Access</h2>
        <p style="color: var(--theme-text-muted); margin-bottom: var(--space-6);">Enter your 4-digit PIN</p>

        <!-- PIN Display -->
        <div style="display: flex; justify-content: center; gap: var(--space-3); margin-bottom: var(--space-6);" aria-live="polite" aria-label="PIN entry progress">
          ${[0,1,2,3].map(i => `
            <div style="width: 56px; height: 56px; border-radius: var(--radius-xl); border: 3px solid var(--theme-border); background: var(--theme-surface); display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 900; transition: all 0.2s;" id="pin-dot-${i}">
              ${' '}
            </div>
          `).join('')}
        </div>

        <!-- Numpad -->
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); max-width: 280px; margin: 0 auto;">
          ${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map((k, i) => `
            <button
              class="press-effect"
              style="height: 64px; border-radius: var(--radius-xl); border: 2px solid var(--theme-border); background: var(--theme-surface); font-size: var(--text-2xl); font-weight: 900; cursor: ${k === '' ? 'default' : 'pointer'}; ${k === '' ? 'opacity: 0;' : ''} transition: all var(--transition-bounce);"
              onclick="${k !== '' ? `pressPin('${k}')` : ''}"
              ${k === '' ? 'disabled' : ''}
              aria-label="${k === '⌫' ? 'Delete' : k}">
              ${k}
            </button>
          `).join('')}
        </div>

        <p id="pin-error" style="color: var(--color-error); font-weight: 700; margin-top: var(--space-4); min-height: 24px;"></p>
        <p style="color: var(--theme-text-muted); font-size: var(--text-sm); margin-top: var(--space-3);">
          Default PIN: 1234 (change in settings)
        </p>
      </div>
    </div>
  `;

  window.pressPin = (key) => {
    SFX.tap();
    if (key === '⌫') {
      enteredPin = enteredPin.slice(0, -1);
    } else if (enteredPin.length < 4) {
      enteredPin += key;
    }

    // Update display
    [0,1,2,3].forEach(i => {
      const dot = document.getElementById(`pin-dot-${i}`);
      if (dot) {
        dot.textContent = enteredPin[i] ? '●' : ' ';
        dot.style.borderColor = enteredPin[i] ? 'var(--color-primary)' : 'var(--theme-border)';
        dot.style.background = enteredPin[i] ? 'rgba(255,107,53,0.1)' : 'var(--theme-surface)';
        if (enteredPin[i]) dot.classList.add('animate-pop-in');
      }
    });

    // Check PIN when 4 digits entered
    if (enteredPin.length === 4) {
      const settings = LS.getSettings();
      const correctPin = settings.parentPin || PARENT_PIN_DEFAULT;

      setTimeout(() => {
        if (enteredPin === correctPin) {
          SFX.celebration();
          window.akshara.parentAuthenticated = true;
          renderDashboard(screen, router, settings);
        } else {
          SFX.wrong();
          const errEl = document.getElementById('pin-error');
          if (errEl) errEl.textContent = '❌ Wrong PIN. Try again!';
          // Shake the dots
          [0,1,2,3].forEach(i => {
            const dot = document.getElementById(`pin-dot-${i}`);
            if (dot) {
              dot.style.borderColor = 'var(--color-error)';
              dot.classList.add('animate-shake');
            }
          });
          setTimeout(() => {
            enteredPin = '';
            [0,1,2,3].forEach(i => {
              const dot = document.getElementById(`pin-dot-${i}`);
              if (dot) {
                dot.textContent = ' ';
                dot.style.borderColor = 'var(--theme-border)';
                dot.style.background = 'var(--theme-surface)';
                dot.classList.remove('animate-shake');
              }
            });
          }, 1500);
        }
      }, 200);
    }
  };
}

// ============================================================
// MAIN DASHBOARD
// ============================================================
async function renderDashboard(screen, router, settings) {
  const progress = LS.getProgress();
  const profile = LS.getProfile();
  const analytics = await IDB.getAnalyticsSummary();
  const allAchievements = ACHIEVEMENTS;
  const earned = progress.achievements || [];

  screen.innerHTML = `
    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20);">

      <!-- Header -->
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-6);" class="animate-fade-in-down">
        <button class="btn btn-ghost btn-icon" onclick="lockParentDashboard()" aria-label="Lock and go back home">🔒</button>
        <div class="section-header" style="margin-bottom: 0; flex: 1;">
          <span class="section-emoji">📊</span>
          <div>
            <div class="section-title">Parent Dashboard</div>
            <div class="section-subtitle">${profile.name || 'Your child'}'s learning progress</div>
          </div>
        </div>
      </div>

      <!-- Stats Overview -->
      <div class="grid grid-cols-2 gap-4 animate-fade-in-up" style="grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); margin-bottom: var(--space-6);">
        <div class="stat-card">
          <div class="stat-value">${progress.stars || 0}</div>
          <div class="stat-label">⭐ Stars Earned</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${analytics.totalTimeMins || 0}</div>
          <div class="stat-label">⏱ Minutes Learning</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${analytics.storiesCompleted || 0}</div>
          <div class="stat-label">📚 Stories Read</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${analytics.mathAccuracy || 0}%</div>
          <div class="stat-label">🔢 Math Accuracy</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${(progress.lettersLearned || []).length}</div>
          <div class="stat-label">🔤 Letters Learned</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${progress.streak || 0}</div>
          <div class="stat-label">🔥 Day Streak</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${analytics.wordsLearned || 0}</div>
          <div class="stat-label">📖 Words Learned</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${earned.length}</div>
          <div class="stat-label">🏅 Badges Earned</div>
        </div>
      </div>

      <!-- Module Activity Breakdown -->
      <div class="card animate-fade-in-up" style="margin-bottom: var(--space-6);">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-4);">📈 Learning Activity</h3>
        ${renderActivityBars(analytics.moduleBreakdown || {}, analytics.totalSessions)}
      </div>

      <!-- Learning Progress By Subject -->
      <div class="card animate-fade-in-up" style="margin-bottom: var(--space-6);">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-4);">🎯 Progress by Subject</h3>
        ${renderSubjectProgress(progress, analytics)}
      </div>

      <!-- Achievements -->
      <div class="card animate-fade-in-up" style="margin-bottom: var(--space-6);">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-4);">🏅 Achievements (${earned.length}/${allAchievements.length})</h3>
        <div style="display: flex; flex-direction: column; gap: var(--space-3);">
          ${allAchievements.slice(0, 8).map(a => `
            <div class="achievement-card ${earned.includes(a.id) ? 'unlocked' : 'locked'}">
              <div class="achievement-icon">${a.emoji}</div>
              <div style="flex: 1;">
                <div style="font-weight: 800; font-size: var(--text-base);">${a.name}</div>
                <div style="font-size: var(--text-sm); color: var(--theme-text-muted);">${a.desc}</div>
              </div>
              ${earned.includes(a.id) ? '<span style="color: var(--color-success); font-size: 1.5rem;">✓</span>' : '<span style="color: var(--theme-text-muted); font-size: 1.2rem;">🔒</span>'}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Settings Panel -->
      <div class="card animate-fade-in-up" style="margin-bottom: var(--space-6);">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-4);">⚙️ Settings</h3>

        <!-- Theme -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🎨 Theme</div>
          <div style="display: flex; gap: var(--space-2);">
            ${['light', 'dark', 'auto'].map(t => `
              <button class="btn ${settings.theme === t ? 'btn-primary' : 'btn-outline'}" onclick="setTheme('${t}')" aria-pressed="${settings.theme === t}">
                ${t === 'light' ? '☀️ Light' : t === 'dark' ? '🌙 Dark' : '⚡ Auto'}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Sound -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🔊 Sound Effects</div>
          <label style="display: flex; align-items: center; gap: var(--space-3); cursor: pointer;">
            <input type="checkbox" id="sound-toggle" ${settings.soundEnabled ? 'checked' : ''} style="width: 24px; height: 24px; cursor: pointer;" aria-label="Sound effects toggle">
            <span>${settings.soundEnabled ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>

        <!-- Narration -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🗣️ Story Narration</div>
          <label style="display: flex; align-items: center; gap: var(--space-3); cursor: pointer;">
            <input type="checkbox" id="narration-toggle" ${(settings.narrationEnabled ?? true) ? 'checked' : ''} style="width: 24px; height: 24px; cursor: pointer;" aria-label="Narration toggle">
            <span>${(settings.narrationEnabled ?? true) ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>

        <!-- Speech Rate -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🐢 Narration Speed: <span id="rate-display">${Math.round((settings.speechRate || 0.85) * 100)}%</span></div>
          <input type="range" id="speech-rate" min="50" max="120" value="${Math.round((settings.speechRate || 0.85) * 100)}"
            style="width: 100%; cursor: pointer;" aria-label="Narration speed">
        </div>

        <!-- Dyslexia Mode -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">📖 Dyslexia-Friendly Font</div>
          <label style="display: flex; align-items: center; gap: var(--space-3); cursor: pointer;">
            <input type="checkbox" id="dyslexia-toggle" ${settings.dyslexiaMode ? 'checked' : ''} style="width: 24px; height: 24px; cursor: pointer;" aria-label="Dyslexia mode toggle">
            <span>${settings.dyslexiaMode ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>

        <!-- Colorblind Safe -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🎨 Colorblind-Safe Mode</div>
          <label style="display: flex; align-items: center; gap: var(--space-3); cursor: pointer;">
            <input type="checkbox" id="colorblind-toggle" ${settings.colorblindSafe ? 'checked' : ''} style="width: 24px; height: 24px; cursor: pointer;" aria-label="Colorblind safe mode toggle">
            <span>${settings.colorblindSafe ? 'Enabled' : 'Disabled'}</span>
          </label>
        </div>

        <!-- Text Size -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🔤 Text Size</div>
          <div style="display: flex; gap: var(--space-2);">
            ${[['normal','Normal'],['large','Large'],['xlarge','X-Large']].map(([val, label]) => `
              <button class="btn ${settings.textSize === val || (!settings.textSize && val === 'normal') ? 'btn-primary' : 'btn-outline'} btn-sm" onclick="setTextSize('${val}')" aria-pressed="${settings.textSize === val}">
                ${label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Change PIN -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🔑 Change PIN</div>
          <div style="display: flex; gap: var(--space-3); align-items: center; flex-wrap: wrap;">
            <input type="password" id="new-pin" class="input" placeholder="New 4-digit PIN" maxlength="4" pattern="[0-9]{4}" style="width: 160px;" aria-label="New PIN">
            <button class="btn btn-outline" onclick="savePin()">Save PIN</button>
          </div>
        </div>

        <!-- SFX Volume -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🎵 Sound Effects Volume: <span id="sfx-vol-display">${Math.round((settings.sfxVolume ?? 0.5) * 100)}%</span></div>
          <input type="range" id="sfx-volume" min="0" max="100" value="${Math.round((settings.sfxVolume ?? 0.5) * 100)}"
            style="width: 100%; cursor: pointer;" aria-label="Sound effects volume">
        </div>

        <!-- Screen Time Limit -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">⏰ Daily Screen Time Limit: <span id="time-display">${settings.screenTimeLimit || 60} min</span></div>
          <input type="range" id="screen-time" min="15" max="120" step="15" value="${settings.screenTimeLimit || 60}"
            style="width: 100%; cursor: pointer;" aria-label="Screen time limit">
        </div>

        <!-- Push Notifications -->
        <div style="margin-bottom: var(--space-5);">
          <div style="font-weight: 700; margin-bottom: var(--space-2);">🔔 Daily Reminder Notifications</div>
          <label style="display: flex; align-items: center; gap: var(--space-3); cursor: pointer;">
            <input type="checkbox" id="push-toggle" ${settings.pushNotifications ? 'checked' : ''} style="width: 24px; height: 24px; cursor: pointer;" aria-label="Push notifications toggle">
            <span>${settings.pushNotifications ? 'Enabled' : 'Disabled'}</span>
          </label>
          <p style="font-size: var(--text-sm); color: var(--theme-text-muted); margin-top: var(--space-2);">Sends a daily reminder to keep the learning streak going!</p>
        </div>

      </div>

      <!-- Print Progress Certificate -->
      <div class="card animate-fade-in-up" style="margin-bottom: var(--space-6);">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-3);">🎓 Progress Certificate</h3>
        <p style="color: var(--theme-text-muted); margin-bottom: var(--space-4);">Print a personalised certificate celebrating ${profile.name || 'your child'}'s learning achievements!</p>
        <button class="btn btn-primary" onclick="printCertificate()">
          🖨️ Print Certificate
        </button>
      </div>

      <!-- Reset Data -->
      <div class="card animate-fade-in-up" style="margin-bottom: var(--space-6); border-color: var(--color-error);">
        <h3 style="font-size: var(--text-xl); font-weight: 900; margin-bottom: var(--space-3); color: var(--color-error);">⚠️ Data Management</h3>
        <p style="color: var(--theme-text-muted); margin-bottom: var(--space-4);">All data is stored locally on this device only. No data is sent to external servers.</p>
        <button class="btn btn-outline" style="border-color: var(--color-error); color: var(--color-error);" onclick="confirmReset()">
          Reset Progress Data
        </button>
      </div>

    </div>
  `;

  // Wire up settings
  document.getElementById('sound-toggle')?.addEventListener('change', (e) => {
    LS.updateSettings({ soundEnabled: e.target.checked });
    const { SFX: sfxModule } = window.akshara;
    if (sfxModule) sfxModule.setEnabled(e.target.checked);
  });

  document.getElementById('narration-toggle')?.addEventListener('change', (e) => {
    LS.updateSettings({ narrationEnabled: e.target.checked });
  });

  document.getElementById('speech-rate')?.addEventListener('input', (e) => {
    const rate = parseInt(e.target.value) / 100;
    LS.updateSettings({ speechRate: rate });
    document.getElementById('rate-display').textContent = `${e.target.value}%`;
  });

  document.getElementById('dyslexia-toggle')?.addEventListener('change', (e) => {
    LS.updateSettings({ dyslexiaMode: e.target.checked });
    document.body.classList.toggle('dyslexia-mode', e.target.checked);
  });

  document.getElementById('colorblind-toggle')?.addEventListener('change', (e) => {
    LS.updateSettings({ colorblindSafe: e.target.checked });
    document.body.classList.toggle('colorblind-safe', e.target.checked);
  });

  document.getElementById('screen-time')?.addEventListener('input', (e) => {
    LS.updateSettings({ screenTimeLimit: parseInt(e.target.value) });
    document.getElementById('time-display').textContent = `${e.target.value} min`;
  });

  document.getElementById('sfx-volume')?.addEventListener('input', (e) => {
    const vol = parseInt(e.target.value) / 100;
    LS.updateSettings({ sfxVolume: vol });
    document.getElementById('sfx-vol-display').textContent = `${e.target.value}%`;
    const { SFX: sfxModule } = window.akshara;
    if (sfxModule) sfxModule.setVolume(vol);
  });

  document.getElementById('push-toggle')?.addEventListener('change', async (e) => {
    if (e.target.checked) {
      if ('Notification' in window) {
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
          LS.updateSettings({ pushNotifications: true });
          SFX.correct();
        } else {
          e.target.checked = false;
          alert('Notifications were blocked. Please allow them in your browser settings.');
        }
      } else {
        e.target.checked = false;
        alert('This browser does not support notifications.');
      }
    } else {
      LS.updateSettings({ pushNotifications: false });
    }
  });

  window.setTheme = (theme) => {
    ThemeEngine.apply(theme);
    renderDashboard(screen, router, LS.getSettings());
  };

  window.setTextSize = (size) => {
    LS.updateSettings({ textSize: size });
    document.body.classList.remove('text-large', 'text-xlarge');
    if (size === 'large') document.body.classList.add('text-large');
    else if (size === 'xlarge') document.body.classList.add('text-xlarge');
    renderDashboard(screen, router, LS.getSettings());
  };

  window.savePin = () => {
    const input = document.getElementById('new-pin');
    const pin = input?.value.trim();
    if (!pin || !/^\d{4}$/.test(pin)) {
      alert('PIN must be exactly 4 digits.');
      return;
    }
    LS.updateSettings({ parentPin: pin });
    input.value = '';
    SFX.correct();
    alert('PIN saved successfully!');
  };

  window.lockParentDashboard = () => {
    window.akshara.parentAuthenticated = false;
    router.navigate('home');
  };

  window.confirmReset = () => {
    const confirmed = confirm('Are you sure you want to reset all progress? This cannot be undone.');
    if (confirmed) {
      LS.updateProgress({
        stars: 0, mathGames: 0, letterGames: 0, storiesRead: 0,
        streak: 0, lettersLearned: [], achievements: [],
        completedStories: [], storyStars: {}
      });
      SFX.tap();
      alert('Progress data has been reset.');
      renderDashboard(screen, router, LS.getSettings());
    }
  };
}

window.printCertificate = function() {
  const profile = LS.getProfile();
  const progress = LS.getProgress();
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const win = window.open('', '_blank', 'width=800,height=600');
  win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Akshara Certificate — ${profile.name}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;900&display=swap">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Nunito', Arial, sans-serif; background: #FFF8F0; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    .cert { width: 700px; border: 12px solid #FF6B35; border-radius: 24px; padding: 48px; text-align: center; background: white; box-shadow: 0 8px 40px rgba(255,107,53,0.15); position: relative; }
    .cert::before { content: ''; position: absolute; inset: 8px; border: 3px dashed #FFD166; border-radius: 16px; pointer-events: none; }
    h1 { font-size: 2.8rem; font-weight: 900; color: #FF6B35; margin-bottom: 8px; }
    .sub { font-size: 1.1rem; color: #7A5200; margin-bottom: 32px; font-weight: 700; }
    .name { font-size: 3.5rem; font-weight: 900; color: #3D2B00; margin: 16px 0; }
    .emoji-row { font-size: 3rem; margin: 16px 0; letter-spacing: 8px; }
    .stats { display: flex; justify-content: center; gap: 24px; flex-wrap: wrap; margin: 24px 0; }
    .stat { background: #FFF0E0; border: 2px solid #FFD166; border-radius: 16px; padding: 12px 20px; }
    .stat-value { font-size: 2rem; font-weight: 900; color: #FF6B35; }
    .stat-label { font-size: 0.85rem; color: #7A5200; font-weight: 700; }
    .date { font-size: 1rem; color: #7A5200; margin-top: 24px; font-weight: 700; }
    .footer { font-size: 1.5rem; font-weight: 900; color: #FF6B35; margin-top: 16px; }
    @media print { body { background: white; } .cert { box-shadow: none; } }
  </style>
</head>
<body>
  <div class="cert">
    <div class="emoji-row">🚂 🌟 🏆</div>
    <h1>Certificate of Achievement</h1>
    <div class="sub">Akshara Learning Adventure</div>
    <div style="font-size:1rem;color:#7A5200;">This certifies that</div>
    <div class="name">${profile.name || 'Explorer'} ${profile.avatar || '🌟'}</div>
    <div style="font-size:1rem;color:#7A5200;margin-bottom:8px;">has shown outstanding effort and curiosity in</div>
    <div style="font-size:1.3rem;font-weight:900;color:#FF6B35;margin-bottom:16px;">Numbers, Letters, Stories & Exploring!</div>
    <div class="stats">
      <div class="stat"><div class="stat-value">⭐ ${progress.stars || 0}</div><div class="stat-label">Stars Earned</div></div>
      <div class="stat"><div class="stat-value">📚 ${progress.storiesRead || 0}</div><div class="stat-label">Stories Read</div></div>
      <div class="stat"><div class="stat-value">🔢 ${progress.mathGames || 0}</div><div class="stat-label">Math Games</div></div>
      <div class="stat"><div class="stat-value">🔥 ${progress.streak || 0}</div><div class="stat-label">Day Streak</div></div>
    </div>
    <div class="date">Awarded on ${today}</div>
    <div class="footer">Keep Learning, Keep Growing! 🚀</div>
  </div>
  <script>window.onload = () => setTimeout(() => window.print(), 500);</script>
</body>
</html>`);
  win.document.close();
};

function renderActivityBars(breakdown, total) {
  if (!total || Object.keys(breakdown).length === 0) {
    return '<p style="color: var(--theme-text-muted); text-align: center; padding: var(--space-4);">No activity yet. Start playing!</p>';
  }

  const modules = [
    { key: 'math', label: '🔢 Math', color: '#4D96FF' },
    { key: 'letters', label: '🔤 Letters', color: '#C77DFF' },
    { key: 'stories', label: '📚 Stories', color: '#FF6B9D' },
    { key: 'extras', label: '🌈 Explore', color: '#6BCB77' }
  ];

  return modules.map(m => {
    const count = breakdown[m.key] || 0;
    const pct = total ? Math.round((count / total) * 100) : 0;
    return `
      <div style="margin-bottom: var(--space-3);">
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-1);">
          <span style="font-weight: 600;">${m.label}</span>
          <span style="color: var(--theme-text-muted); font-size: var(--text-sm);">${count} sessions (${pct}%)</span>
        </div>
        <div class="progress-bar-wrapper">
          <div class="progress-bar" style="width: ${pct}%; background: ${m.color};"></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderSubjectProgress(progress, analytics) {
  const items = [
    { label: 'Math Games Completed', value: progress.mathGames || 0, icon: '🔢', color: '#4D96FF', max: 20 },
    { label: 'Letter Games Completed', value: progress.letterGames || 0, icon: '🔤', color: '#C77DFF', max: 20 },
    { label: 'Stories Read', value: progress.storiesRead || 0, icon: '📚', color: '#FF6B9D', max: 5 },
    { label: 'Letters Learned', value: (progress.lettersLearned || []).length, icon: '🅰️', color: '#FFD166', max: 26 },
    { label: 'Math Accuracy', value: analytics.mathAccuracy || 0, icon: '✓', color: '#6BCB77', max: 100, isPercent: true }
  ];

  return items.map(item => {
    const pct = Math.min(100, Math.round((item.value / item.max) * 100));
    return `
      <div style="margin-bottom: var(--space-4);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-2);">
          <div style="display: flex; align-items: center; gap: var(--space-2);">
            <span>${item.icon}</span>
            <span style="font-weight: 600;">${item.label}</span>
          </div>
          <span style="font-weight: 800; color: ${item.color};">${item.value}${item.isPercent ? '%' : ''}</span>
        </div>
        <div class="progress-bar-wrapper progress-bar-lg">
          <div class="progress-bar" style="width: ${pct}%; background: ${item.color};"></div>
        </div>
      </div>
    `;
  }).join('');
}
