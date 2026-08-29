/**
 * Akshara Theme Engine
 * Light / Dark / Auto with persistence and smooth transitions
 */

import { LS } from './storage.js';

export const ThemeEngine = {
  THEMES: { LIGHT: 'light', DARK: 'dark', AUTO: 'auto' },
  current: 'light',

  init() {
    const settings = LS.getSettings();
    this.apply(settings.theme || 'light');
    this._watchSystemTheme();
  },

  apply(theme) {
    this.current = theme;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : theme === 'auto' ? 'light dark' : 'light';

    // Update toggle UI
    document.querySelectorAll('.theme-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    document.querySelectorAll('[data-theme-indicator]').forEach(el => {
      el.textContent = theme === 'light' ? '☀️' : theme === 'dark' ? '🌙' : '⚡';
    });

    LS.updateSettings({ theme });
  },

  toggle() {
    const order = [this.THEMES.LIGHT, this.THEMES.DARK, this.THEMES.AUTO];
    const next = order[(order.indexOf(this.current) + 1) % order.length];
    this.apply(next);
    return next;
  },

  isDark() {
    if (this.current === 'dark') return true;
    if (this.current === 'auto') return window.matchMedia('(prefers-color-scheme: dark)').matches;
    return false;
  },

  _watchSystemTheme() {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', () => {
      if (this.current === 'auto') {
        // Re-apply auto to trigger CSS variable update
        document.documentElement.setAttribute('data-theme', 'auto');
      }
    });
  }
};
