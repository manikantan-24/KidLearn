/**
 * Akshara Home Screen
 * Main hub with profile selector, learning pet, modules grid, daily challenge
 */

import { LS } from '../core/storage.js';
import { SFX, Speech } from '../core/audio.js';
import { updateStreak } from '../core/rewards.js';
import { DAILY_CHALLENGES } from '../../data/content.js';

// Pet level thresholds
const PET_LEVELS = [
  { min: 0,   emoji: '🥚',  name: 'Egg',      label: 'Hatch me!' },
  { min: 5,   emoji: '🐣',  name: 'Hatchling', label: 'Just hatched!' },
  { min: 15,  emoji: '🐥',  name: 'Chick',     label: 'Growing fast!' },
  { min: 30,  emoji: '🐤',  name: 'Fluffy',    label: 'Almost there!' },
  { min: 50,  emoji: '🦆',  name: 'Duckling',  label: 'Getting bigger!' },
  { min: 75,  emoji: '🦉',  name: 'Wise Owl',  label: 'So wise!' },
  { min: 100, emoji: '🦅',  name: 'Eagle',     label: 'Soaring high!' },
  { min: 150, emoji: '🐉',  name: 'Dragon',    label: 'Legendary!' }
];

function getPetLevel(stars) {
  let level = PET_LEVELS[0];
  for (const l of PET_LEVELS) {
    if (stars >= l.min) level = l;
  }
  return level;
}

export function renderHome(router) {
  updateStreak();
  const profile = LS.getProfile();
  const progress = LS.getProgress();
  const settings = LS.getSettings();
  const challenge = DAILY_CHALLENGES[new Date().getDay()];
  const pet = getPetLevel(progress.stars || 0);
  const profiles = LS.getProfiles();

  const screen = document.getElementById('screen-home');
  screen.innerHTML = `
    <div class="clouds-wrapper" aria-hidden="true">
      <span class="cloud">☁️</span>
      <span class="cloud">☁️</span>
      <span class="cloud">⛅</span>
    </div>

    <div class="container" style="padding-top: var(--space-6); padding-bottom: var(--space-20); position: relative; z-index: 1;">

      <!-- Profile Row -->
      <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-5);" class="animate-fade-in-up">
        <button class="avatar avatar-xl press-effect" id="home-avatar" title="Tap to change avatar" aria-label="Your avatar, tap to change" style="cursor:pointer;">
          ${profile.avatar || '🚂'}
        </button>
        <div style="flex:1; min-width:0;">
          <div style="font-size: var(--text-sm); color: var(--theme-text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">
            ${getGreeting()}
          </div>
          <div style="font-size: var(--text-3xl); font-weight: 900; color: var(--theme-text-primary); line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${profile.name || 'Explorer'}! 👋
          </div>
          <div style="display: flex; align-items: center; gap: var(--space-2); margin-top: var(--space-1); flex-wrap: wrap;">
            <span style="background: var(--color-accent-yellow); color: #7A5200; padding: 2px 10px; border-radius: 999px; font-weight: 800; font-size: var(--text-sm);">
              ⭐ <span data-star-count>${progress.stars || 0}</span>
            </span>
            ${progress.streak >= 2 ? `<span style="background: rgba(255,107,53,0.15); color: var(--color-primary); padding: 2px 10px; border-radius: 999px; font-weight: 800; font-size: var(--text-sm);">🔥 ${progress.streak} days</span>` : ''}
          </div>
        </div>
        ${profiles.length > 1 ? `
          <button class="btn btn-ghost btn-sm" id="switch-profile-btn" aria-label="Switch profile" title="Switch child">
            👤 Switch
          </button>
        ` : `
          <button class="btn btn-ghost btn-sm" id="add-profile-btn" aria-label="Add child profile" title="Add another child">
            ➕ Add Child
          </button>
        `}
      </div>

      <!-- Learning Pet -->
      <div class="card animate-fade-in-up stagger-1" style="background: linear-gradient(135deg, var(--color-accent-purple)22, var(--color-accent-blue)22); border: 2px solid var(--color-accent-purple)44; margin-bottom: var(--space-5); cursor: pointer;" id="pet-card" role="button" aria-label="Your learning pet: ${pet.name}">
        <div style="display: flex; align-items: center; gap: var(--space-4);">
          <div style="font-size: 3.5rem; animation: float 3s ease-in-out infinite; flex-shrink:0;" aria-hidden="true">
            ${pet.emoji}
          </div>
          <div style="flex:1; min-width:0;">
            <div style="font-size: var(--text-xs); color: var(--color-accent-purple); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;">Your Learning Pet</div>
            <div style="font-size: var(--text-xl); font-weight: 900; color: var(--theme-text-primary);">${pet.name} <span style="font-size: var(--text-base); font-weight: 600; color: var(--theme-text-muted);">— ${pet.label}</span></div>
            <div style="margin-top: var(--space-2);">
              ${renderPetProgress(progress.stars || 0)}
            </div>
          </div>
        </div>
      </div>

      <!-- Daily Challenge Card -->
      <div class="card animate-fade-in-up stagger-1" style="background: var(--gradient-hero); margin-bottom: var(--space-5); cursor: pointer; border: none;" id="daily-challenge-card" role="button" aria-label="Daily challenge: ${challenge.title}">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3);">
          <div>
            <div style="font-size: var(--text-xs); color: rgba(255,255,255,0.85); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: var(--space-1);">⚡ Daily Challenge</div>
            <div style="font-size: var(--text-2xl); font-weight: 900; color: white; margin-bottom: var(--space-1);">${challenge.title}</div>
            <div style="font-size: var(--text-sm); color: rgba(255,255,255,0.9);">${challenge.desc}</div>
          </div>
          <div style="text-align: center; flex-shrink: 0;">
            <div style="font-size: var(--text-3xl); font-weight: 900; color: var(--color-accent-yellow);">+${challenge.stars}⭐</div>
            <div style="font-size: var(--text-xs); color: rgba(255,255,255,0.8); font-weight: 600;">reward</div>
          </div>
        </div>
      </div>

      <!-- Learning Modules Grid -->
      <div style="margin-bottom: var(--space-5);">
        <div class="section-header animate-fade-in-up stagger-2">
          <span class="section-emoji">🎯</span>
          <div>
            <div class="section-title">Let's Learn!</div>
            <div class="section-subtitle">Pick your adventure</div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4" style="grid-template-columns: repeat(2, 1fr);" role="navigation" aria-label="Learning modules">

          <button class="card-module card-math animate-fade-in-scale stagger-1 press-effect"
            onclick="window.akshara.router.navigate('math')" aria-label="Numbers and Math">
            <span class="card-module-emoji">🔢</span>
            <span class="card-module-title">Numbers & Math</span>
            <span class="card-module-subtitle">Count, Add, Subtract</span>
            ${renderProgressBadge(progress.mathGames || 0, 'games')}
          </button>

          <button class="card-module card-letters animate-fade-in-scale stagger-2 press-effect"
            onclick="window.akshara.router.navigate('letters')" aria-label="Letters and Literacy">
            <span class="card-module-emoji">🔤</span>
            <span class="card-module-title">Letters & Words</span>
            <span class="card-module-subtitle">ABC, Phonics, Rhymes</span>
            ${renderProgressBadge(progress.letterGames || 0, 'games')}
          </button>

          <button class="card-module card-stories animate-fade-in-scale stagger-3 press-effect"
            onclick="window.akshara.router.navigate('stories')" aria-label="Story World">
            <span class="card-module-emoji">📚</span>
            <span class="card-module-title">Story World</span>
            <span class="card-module-subtitle">Read & Listen</span>
            ${renderProgressBadge(progress.storiesRead || 0, 'stories')}
          </button>

          <button class="card-module card-extras animate-fade-in-scale stagger-4 press-effect"
            onclick="window.akshara.router.navigate('extras')" aria-label="Explore">
            <span class="card-module-emoji">🌈</span>
            <span class="card-module-title">Explore!</span>
            <span class="card-module-subtitle">Colors, Shapes, Animals</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #4ECDC4, #2EB5AC); border:none;"
            onclick="window.akshara.router.navigate('tracing')" aria-label="Tracing">
            <span class="card-module-emoji">✏️</span>
            <span class="card-module-title" style="color:white;">Tracing</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Letters & Numbers</span>
            ${renderProgressBadge(progress.tracingGames || 0, 'games')}
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #C77DFF, #9B59B6); border:none;"
            onclick="window.akshara.router.navigate('clock')" aria-label="Clock">
            <span class="card-module-emoji">🕐</span>
            <span class="card-module-title" style="color:white;">Tell the Time</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Learn to read clocks</span>
            ${renderProgressBadge(progress.clockGames || 0, 'games')}
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #FF6B9D, #C44B7A); border:none;"
            onclick="window.akshara.router.navigate('coding')" aria-label="Coding">
            <span class="card-module-emoji">🤖</span>
            <span class="card-module-title" style="color:white;">Code It!</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Train puzzles</span>
            ${renderProgressBadge(progress.codingGames || 0, 'games')}
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #6BCB77, #4A9E55); border:none;"
            onclick="window.akshara.router.navigate('geography')" aria-label="Geography">
            <span class="card-module-emoji">🌍</span>
            <span class="card-module-title" style="color:white;">World Explorer</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Countries & Flags</span>
            ${renderProgressBadge(progress.geographyGames || 0, 'games')}
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #FFD166, #F0B429); border:none;"
            onclick="window.akshara.router.navigate('seasons')" aria-label="Seasons">
            <span class="card-module-emoji">🍂</span>
            <span class="card-module-title" style="color:#5A3A00;">Seasons & Weather</span>
            <span class="card-module-subtitle" style="color:#7A5200;">Rain, sun & snow</span>
            ${renderProgressBadge(progress.seasonsGames || 0, 'games')}
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #4D96FF, #2563EB); border:none;"
            onclick="window.akshara.router.navigate('twoplayer')" aria-label="Two Player">
            <span class="card-module-emoji">👫</span>
            <span class="card-module-title" style="color:white;">2 Players!</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Play with a friend</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #F59E0B, #EC4899); border:none;"
            onclick="window.akshara.router.navigate('drawing')" aria-label="Drawing">
            <span class="card-module-emoji">🎨</span>
            <span class="card-module-title" style="color:white;">Drawing!</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Colour & paint</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #1E1B4B, #3730A3); border:none;"
            onclick="window.akshara.router.navigate('planets')" aria-label="Planets">
            <span class="card-module-emoji">🪐</span>
            <span class="card-module-title" style="color:white;">Planets!</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Solar System Explorer</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #065F46, #8B5CF6); border:none;"
            onclick="window.akshara.router.navigate('science')" aria-label="Science">
            <span class="card-module-emoji">🔬</span>
            <span class="card-module-title" style="color:white;">Science!</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">Body, Animals, Forces & more</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #FF6B35, #E84B1A); border:none;"
            onclick="window.akshara.router.navigate('kannada')" aria-label="Kannada">
            <span class="card-module-emoji" style="font-size:2.2rem;font-weight:900;">ಕ</span>
            <span class="card-module-title" style="color:white;">Kannada</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">ಕನ್ನಡ ಭಾಷೆ · Learn from scratch</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #D32F2F, #880E4F); border:none;"
            onclick="window.akshara.router.navigate('tamil')" aria-label="Tamil">
            <span class="card-module-emoji" style="font-size:2.2rem;font-weight:900;">த</span>
            <span class="card-module-title" style="color:white;">Tamil</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">தமிழ் மொழி · Learn from scratch</span>
          </button>

          <button class="card-module animate-fade-in-scale press-effect"
            style="background: linear-gradient(135deg, #388E3C, #1A237E); border:none;"
            onclick="window.akshara.router.navigate('hindi')" aria-label="Hindi">
            <span class="card-module-emoji" style="font-size:2.2rem;font-weight:900;">ह</span>
            <span class="card-module-title" style="color:white;">Hindi</span>
            <span class="card-module-subtitle" style="color:rgba(255,255,255,0.85);">हिन्दी भाषा · Learn from scratch</span>
          </button>

        </div>
      </div>

      <!-- Rewards Quick View -->
      <div class="animate-fade-in-up stagger-3">
        <div class="section-header">
          <span class="section-emoji" style="animation-delay: 0.5s;">🏆</span>
          <div><div class="section-title">My Rewards</div></div>
          <button class="btn btn-ghost btn-sm" onclick="window.akshara.router.navigate('rewards')" style="margin-left: auto;" aria-label="View all rewards">
            See all →
          </button>
        </div>
        <div style="display: flex; gap: var(--space-3); overflow-x: auto; padding-bottom: var(--space-2); -webkit-overflow-scrolling: touch;" role="list" aria-label="Recent achievements">
          ${renderRewardPills(progress)}
        </div>
      </div>

    </div>
  `;

  // Daily challenge
  document.getElementById('daily-challenge-card')?.addEventListener('click', () => {
    SFX.tap();
    router.navigate(challenge.module);
  });

  // Pet card — show pet info modal
  document.getElementById('pet-card')?.addEventListener('click', () => {
    SFX.pop();
    showPetModal(progress.stars || 0);
  });

  // Avatar
  document.getElementById('home-avatar')?.addEventListener('click', () => {
    SFX.pop();
    showAvatarPicker(profile);
  });

  // Profile switch / add
  document.getElementById('switch-profile-btn')?.addEventListener('click', () => {
    SFX.tap();
    showProfileSwitcher(router);
  });
  document.getElementById('add-profile-btn')?.addEventListener('click', () => {
    SFX.tap();
    showAddProfile(router);
  });

  // Welcome speech
  const today = new Date().toDateString();
  const welcomeKey = `last_welcome_${LS.getActiveProfileId() || 'default'}`;
  if (settings.narrationEnabled && LS.get(welcomeKey) !== today) {
    LS.set(welcomeKey, today);
    setTimeout(() => Speech.speak(`Welcome back, ${profile.name || 'there'}! Let's have fun learning today!`), 800);
  }
}

// ============================================================
// PET PROGRESS BAR
// ============================================================
function renderPetProgress(stars) {
  const levels = PET_LEVELS;
  let currentIdx = 0;
  for (let i = 0; i < levels.length; i++) {
    if (stars >= levels[i].min) currentIdx = i;
  }
  const next = levels[currentIdx + 1];
  if (!next) {
    return `<div style="font-size: var(--text-xs); color: var(--color-accent-purple); font-weight: 700;">MAX LEVEL! 🏆</div>`;
  }
  const pct = Math.min(100, Math.round(((stars - levels[currentIdx].min) / (next.min - levels[currentIdx].min)) * 100));
  return `
    <div style="display:flex; align-items:center; gap: var(--space-2);">
      <div style="flex:1; height:8px; background:var(--theme-border); border-radius:999px; overflow:hidden;">
        <div style="height:100%; width:${pct}%; background: var(--color-accent-purple); border-radius:999px; transition: width 0.5s ease;"></div>
      </div>
      <span style="font-size: var(--text-xs); color: var(--theme-text-muted); font-weight: 700; white-space:nowrap;">${stars}/${next.min}⭐</span>
    </div>
  `;
}

function showPetModal(stars) {
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  const pet = getPetLevel(stars);
  const allLevels = PET_LEVELS;

  modal.innerHTML = `
    <div class="modal-content" style="text-align:center; max-width:360px;">
      <div style="font-size:5rem; animation: float 3s ease-in-out infinite; margin-bottom: var(--space-3);">${pet.emoji}</div>
      <h3 style="font-size: var(--text-2xl); font-weight:900; margin-bottom: var(--space-1);">Your Pet: ${pet.name}</h3>
      <p style="color:var(--theme-text-muted); margin-bottom: var(--space-5);">Earn stars to help your pet grow!</p>
      <div style="display:flex; flex-direction:column; gap: var(--space-2); margin-bottom: var(--space-5);">
        ${allLevels.map(l => `
          <div style="display:flex; align-items:center; gap: var(--space-3); padding: var(--space-2) var(--space-3); border-radius: var(--radius-xl); background: ${stars >= l.min ? 'rgba(199,125,255,0.12)' : 'var(--theme-surface)'}; border: 2px solid ${stars >= l.min ? 'var(--color-accent-purple)' : 'var(--theme-border)'};">
            <span style="font-size:1.8rem;">${l.emoji}</span>
            <div style="flex:1; text-align:left;">
              <div style="font-weight:800;">${l.name}</div>
              <div style="font-size: var(--text-xs); color: var(--theme-text-muted);">${l.min} stars needed</div>
            </div>
            ${stars >= l.min ? '<span style="color:var(--color-success); font-size:1.2rem;">✓</span>' : '<span style="color:var(--theme-text-muted);">🔒</span>'}
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary w-full" onclick="this.closest('.modal-overlay').remove()">Awesome! 🚀</button>
    </div>
  `;

  document.body.appendChild(modal);
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

// ============================================================
// PROFILE MANAGEMENT
// ============================================================
function showProfileSwitcher(router) {
  const profiles = LS.getProfiles();
  const activeId = LS.getActiveProfileId();

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content" style="max-width:380px;">
      <h3 style="font-size: var(--text-xl); font-weight:900; margin-bottom: var(--space-4); text-align:center;">👤 Choose Player</h3>
      <div style="display:flex; flex-direction:column; gap: var(--space-3); margin-bottom: var(--space-4);">
        ${profiles.map(p => `
          <button class="press-effect" data-pid="${p.id}" style="display:flex; align-items:center; gap: var(--space-3); padding: var(--space-3) var(--space-4); border-radius: var(--radius-xl); border: 3px solid ${p.id === activeId ? 'var(--color-primary)' : 'var(--theme-border)'}; background: ${p.id === activeId ? 'rgba(255,107,53,0.08)' : 'var(--theme-surface)'}; cursor:pointer; width:100%;">
            <span style="font-size:2rem;">${p.avatar}</span>
            <div style="flex:1; text-align:left;">
              <div style="font-weight:800;">${p.name}</div>
              <div style="font-size: var(--text-xs); color:var(--theme-text-muted);">⭐ ${(LS.get('progress_' + p.id, { stars: 0 })).stars || 0} stars</div>
            </div>
            ${p.id === activeId ? '<span style="color:var(--color-primary); font-weight:900;">Active</span>' : ''}
          </button>
        `).join('')}
      </div>
      <div style="display:flex; gap: var(--space-3);">
        <button class="btn btn-outline w-full" id="add-child-modal-btn">➕ Add Child</button>
        <button class="btn btn-ghost w-full" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.querySelectorAll('[data-pid]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.pid;
      if (pid === activeId) { modal.remove(); return; }
      SFX.celebration();
      LS.setActiveProfileId(pid);
      modal.remove();
      renderHome(router);
    });
  });

  modal.querySelector('#add-child-modal-btn')?.addEventListener('click', () => {
    modal.remove();
    showAddProfile(router);
  });

  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

function showAddProfile(router) {
  const avatars = ['🚂', '🚗', '🦁', '🐻', '🐸', '🦋', '🐬', '🦜', '🌟', '🚀', '🦊', '🐧'];
  let selectedAvatar = '🚂';

  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content" style="text-align:center; max-width:380px;">
      <h3 style="font-size: var(--text-xl); font-weight:900; margin-bottom: var(--space-4);">➕ Add New Child</h3>
      <div style="margin-bottom: var(--space-4);">
        <label style="font-weight:700; display:block; margin-bottom: var(--space-2);">What's their name?</label>
        <input id="new-child-name" class="input" type="text" placeholder="Name..." maxlength="20" autocomplete="given-name">
      </div>
      <div style="margin-bottom: var(--space-5);">
        <div style="font-weight:700; margin-bottom: var(--space-2);">Pick an avatar!</div>
        <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: var(--space-2);">
          ${avatars.map((a, i) => `
            <button data-avatar="${a}" style="font-size:1.8rem; width:100%; aspect-ratio:1; border-radius: var(--radius-xl); border: 3px solid ${i === 0 ? 'var(--color-primary)' : 'var(--theme-border)'}; background: var(--theme-surface); cursor:pointer;">${a}</button>
          `).join('')}
        </div>
      </div>
      <div style="display:flex; gap: var(--space-3);">
        <button class="btn btn-primary w-full" id="save-child-btn" disabled>Add! 🎉</button>
        <button class="btn btn-ghost" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const nameInput = modal.querySelector('#new-child-name');
  const saveBtn = modal.querySelector('#save-child-btn');
  nameInput?.addEventListener('input', e => { saveBtn.disabled = !e.target.value.trim(); });

  modal.querySelectorAll('[data-avatar]').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.pop();
      selectedAvatar = btn.dataset.avatar;
      modal.querySelectorAll('[data-avatar]').forEach(b => {
        b.style.borderColor = b.dataset.avatar === selectedAvatar ? 'var(--color-primary)' : 'var(--theme-border)';
      });
    });
  });

  saveBtn?.addEventListener('click', () => {
    const name = nameInput?.value.trim();
    if (!name) return;
    const id = LS.createProfile(name, selectedAvatar, 5);
    LS.setActiveProfileId(id);
    SFX.celebration();
    modal.remove();
    renderHome(router);
  });

  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

// ============================================================
// HELPERS
// ============================================================
function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

function renderProgressBadge(count, unit) {
  if (count === 0) return '';
  return `<span style="position:absolute;top:12px;right:12px;background:rgba(255,255,255,0.25);color:white;font-size:0.7rem;font-weight:800;padding:2px 8px;border-radius:999px;">${count} ${unit}</span>`;
}

function renderRewardPills(progress) {
  const stars = progress.stars || 0;
  const achievements = progress.achievements || [];
  const stickers = progress.stickersEarned || [];

  const items = [
    `<div role="listitem" style="flex-shrink:0; background:var(--theme-surface); border:2px solid var(--color-accent-yellow); border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-4); display:flex;align-items:center;gap:var(--space-2); cursor:pointer;" onclick="window.akshara.router.navigate('rewards')" aria-label="${stars} stars">
      <span style="font-size:1.5rem;">⭐</span>
      <div>
        <div style="font-weight:900;font-size:var(--text-xl);color:var(--color-primary);">${stars}</div>
        <div style="font-size:var(--text-xs);color:var(--theme-text-muted);font-weight:600;">Stars</div>
      </div>
    </div>`
  ];

  if (achievements.length > 0) {
    items.push(`<div role="listitem" style="flex-shrink:0; background:var(--theme-surface); border:2px solid var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-4); display:flex;align-items:center;gap:var(--space-2); cursor:pointer;" onclick="window.akshara.router.navigate('rewards')" aria-label="${achievements.length} badges">
      <span style="font-size:1.5rem;">🏅</span>
      <div>
        <div style="font-weight:900;font-size:var(--text-xl);color:var(--color-primary);">${achievements.length}</div>
        <div style="font-size:var(--text-xs);color:var(--theme-text-muted);font-weight:600;">Badges</div>
      </div>
    </div>`);
  }

  if (stickers.length > 0) {
    items.push(`<div role="listitem" style="flex-shrink:0; background:var(--theme-surface); border:2px solid var(--color-accent-purple); border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-4); display:flex;align-items:center;gap:var(--space-2); cursor:pointer;" onclick="window.akshara.router.navigate('rewards')" aria-label="${stickers.length} stickers">
      <span style="font-size:1.5rem;">🎨</span>
      <div>
        <div style="font-weight:900;font-size:var(--text-xl);color:var(--color-accent-purple);">${stickers.length}</div>
        <div style="font-size:var(--text-xs);color:var(--theme-text-muted);font-weight:600;">Stickers</div>
      </div>
    </div>`);
  }

  if (progress.streak >= 2) {
    items.push(`<div role="listitem" style="flex-shrink:0; background:var(--theme-surface); border:2px solid var(--color-primary); border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-4); display:flex;align-items:center;gap:var(--space-2);">
      <span style="font-size:1.5rem;">🔥</span>
      <div>
        <div style="font-weight:900;font-size:var(--text-xl);color:var(--color-primary);">${progress.streak}</div>
        <div style="font-size:var(--text-xs);color:var(--theme-text-muted);font-weight:600;">Day streak</div>
      </div>
    </div>`);
  }

  if (items.length === 1) {
    items.push(`<div role="listitem" style="flex-shrink:0; background:var(--theme-surface-alt); border:2px dashed var(--theme-border); border-radius: var(--radius-2xl); padding: var(--space-3) var(--space-4); display:flex;align-items:center;gap:var(--space-2); opacity:0.7;">
      <span style="font-size:1.5rem;">🎯</span>
      <div style="font-size:var(--text-sm);color:var(--theme-text-muted);font-weight:700;">Play to earn badges!</div>
    </div>`);
  }

  return items.join('');
}

function showAvatarPicker(currentProfile) {
  const avatars = ['🚂', '🚗', '🦁', '🐻', '🐸', '🦋', '🐬', '🦜', '🌟', '🚀', '🦊', '🐧'];
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content" style="max-width: 380px; text-align: center;">
      <h3 style="font-size: var(--text-2xl); font-weight: 900; margin-bottom: var(--space-4);">Choose Your Avatar! ✨</h3>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-3); margin-bottom: var(--space-6);">
        ${avatars.map(a => `
          <button class="press-effect hover-scale" data-avatar="${a}" aria-label="Choose ${a}" style="font-size: 2.5rem; padding: var(--space-3); border: 3px solid ${a === currentProfile.avatar ? 'var(--color-primary)' : 'var(--theme-border)'}; border-radius: var(--radius-xl); background: var(--theme-surface); cursor: pointer; min-height: var(--touch-target-xl);">
            ${a}
          </button>
        `).join('')}
      </div>
      <button class="btn btn-primary btn-lg w-full" id="save-avatar-btn">Save! ✅</button>
    </div>
  `;

  document.body.appendChild(modal);
  let selectedAvatar = currentProfile.avatar;

  modal.querySelectorAll('[data-avatar]').forEach(btn => {
    btn.addEventListener('click', () => {
      SFX.pop();
      selectedAvatar = btn.dataset.avatar;
      modal.querySelectorAll('[data-avatar]').forEach(b => {
        b.style.borderColor = b.dataset.avatar === selectedAvatar ? 'var(--color-primary)' : 'var(--theme-border)';
        b.style.transform = b.dataset.avatar === selectedAvatar ? 'scale(1.15)' : '';
      });
    });
  });

  document.getElementById('save-avatar-btn')?.addEventListener('click', () => {
    LS.setProfile({ ...currentProfile, avatar: selectedAvatar });
    SFX.celebration();
    modal.remove();
    renderHome(window.akshara.router);
  });

  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}
